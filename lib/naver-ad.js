// 네이버 검색광고 API (아침 보고용 읽기 전용, /api/admin?a=report 에서 사용)
// env: NAVER_AD_API_KEY(엑세스라이선스), NAVER_AD_SECRET(비밀키), NAVER_AD_CUSTOMER(CUSTOMER_ID)
import { createHmac } from "node:crypto";

const BASE = "https://api.searchad.naver.com";
export const naverReady = () => Boolean(process.env.NAVER_AD_API_KEY && process.env.NAVER_AD_SECRET && process.env.NAVER_AD_CUSTOMER);

async function call(path, params, body) {
  const ts = String(Date.now()), method = body ? "POST" : "GET";
  const sig = createHmac("sha256", process.env.NAVER_AD_SECRET).update(`${ts}.${method}.${path}`).digest("base64");
  const qs = params ? "?" + new URLSearchParams(params).toString() : "";
  const r = await fetch(BASE + path + qs, { method, body: body ? JSON.stringify(body) : undefined, headers: {
    "X-Timestamp": ts, "X-API-KEY": process.env.NAVER_AD_API_KEY, "X-Customer": String(process.env.NAVER_AD_CUSTOMER), "X-Signature": sig,
    ...(body ? { "Content-Type": "application/json; charset=UTF-8" } : {}),
  } });
  const data = await r.json().catch(() => null);
  if (!r.ok) throw new Error(`네이버 ${path} ${r.status} ${data?.title || data?.message || ""}`.trim());
  return data;
}

const FIELDS = JSON.stringify(["impCnt", "clkCnt", "salesAmt", "ctr", "cpc", "ccnt", "avgRnk"]);
async function statOf(id, day) {
  const d = await call("/stats", { id, fields: FIELDS, timeRange: JSON.stringify({ since: day, until: day }) });
  const x = (d?.data || [])[0] || {};
  const imp = x.impCnt || 0, clk = x.clkCnt || 0, cost = x.salesAmt || 0;
  return { imp, clk, cost, cpc: clk ? Math.round(cost / clk) : 0, conv: x.ccnt || 0, rank: x.avgRnk || 0 };
}

// 하루치: 캠페인 → 광고그룹별 노출·클릭·광고비(VAT 포함)·CPC, 비즈머니 잔액
export async function naverDay(day) {
  if (!naverReady()) return { ok: false, message: "네이버 API 키가 아직 Vercel에 없어요 (NAVER_AD_API_KEY, NAVER_AD_SECRET, NAVER_AD_CUSTOMER)." };
  try {
    const [camps, biz] = await Promise.all([call("/ncc/campaigns"), call("/billing/bizmoney").catch(e => ({ error: e.message }))]);
    const campaigns = [];
    for (const c of camps || []) {
      const groups = await call("/ncc/adgroups", { nccCampaignId: c.nccCampaignId }).catch(() => []);
      const gs = await Promise.all((groups || []).map(async g => ({ name: g.name, on: g.userLock === false, ...(await statOf(g.nccAdgroupId, day)) })));
      const tot = await statOf(c.nccCampaignId, day);
      campaigns.push({ name: c.name, on: c.userLock === false, dailyBudget: c.dailyBudget || 0, ...tot, groups: gs.filter(g => g.imp || g.clk || g.cost || g.on) });
    }
    return { ok: true, day, campaigns, bizmoney: typeof biz?.bizmoney === "number" ? biz.bizmoney : null, bizmoneyError: biz?.error };
  } catch (e) { return { ok: false, message: String(e.message || e) }; }
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

// 순위별 예상 입찰가(모바일, 읽기 전용): { 키워드: { 1: 원, 3: 원, 5: 원 } }
async function bids(kws) {
  const out = {};
  for (let i = 0; i < kws.length; i += 10) {
    const items = kws.slice(i, i + 10).flatMap(key => [1, 3, 5].map(position => ({ key, position })));
    const d = await call("/estimate/average-position-bid/keyword", null, { device: "MOBILE", items });
    for (const e of d?.estimate || []) (out[e.keyword] ||= {})[e.position] = e.bid;
  }
  return out;
}

// 키워드 월간 검색량 (네이버 키워드도구, 읽기 전용): 한 번에 5개까지, 공백 없이
// bid=1 이면 모바일 1·3·5위 예상 입찰가도 붙임. depth = 월평균 노출 광고 수, moClk = 모바일 월평균 클릭수
export async function naverKeywords(list, withBid = false) {
  if (!naverReady()) return { ok: false, message: "네이버 API 키가 없어요." };
  const kws = [...new Set(list.map(k => k.replace(/\s+/g, "")).filter(Boolean))].slice(0, 30);
  const want = new Set(kws.map(k => k.toUpperCase()));
  const rows = [], related = [];
  try {
    for (let i = 0; i < kws.length; i += 5) {
      if (i) await sleep(1100); // 429 방지
      const d = await call("/keywordstool", { hintKeywords: kws.slice(i, i + 5).join(","), showDetail: "1" });
      for (const x of d?.keywordList || []) {
        const n = v => (typeof v === "number" ? v : 5); // "< 10" 은 5로
        const r = { kw: x.relKeyword, pc: n(x.monthlyPcQcCnt), mo: n(x.monthlyMobileQcCnt), comp: x.compIdx, depth: x.plAvgDepth, moClk: x.monthlyAveMobileClkCnt };
        r.total = r.pc + r.mo;
        (want.has(String(x.relKeyword).toUpperCase()) ? rows : related).push(r);
      }
    }
    related.sort((a, b) => b.total - a.total);
    if (withBid && rows.length) {
      const b = await bids(rows.map(r => r.kw)).catch(e => ({ _error: e.message }));
      if (b._error) return { ok: true, rows, related: related.slice(0, 60), bidError: b._error };
      for (const r of rows) r.bid = b[r.kw] || null;
    }
    return { ok: true, rows, related: related.slice(0, 60) };
  } catch (e) { return { ok: false, message: String(e.message || e) }; }
}
