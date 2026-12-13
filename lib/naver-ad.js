// 네이버 검색광고 API (아침 보고용 읽기 전용, /api/admin?a=report 에서 사용)
// env: NAVER_AD_API_KEY(엑세스라이선스), NAVER_AD_SECRET(비밀키), NAVER_AD_CUSTOMER(CUSTOMER_ID)
import { createHmac } from "node:crypto";

const BASE = "https://api.searchad.naver.com";
export const naverReady = () => Boolean(process.env.NAVER_AD_API_KEY && process.env.NAVER_AD_SECRET && process.env.NAVER_AD_CUSTOMER);

async function call(path, params) {
  const ts = String(Date.now());
  const sig = createHmac("sha256", process.env.NAVER_AD_SECRET).update(`${ts}.GET.${path}`).digest("base64");
  const qs = params ? "?" + new URLSearchParams(params).toString() : "";
  const r = await fetch(BASE + path + qs, { headers: {
    "X-Timestamp": ts, "X-API-KEY": process.env.NAVER_AD_API_KEY, "X-Customer": String(process.env.NAVER_AD_CUSTOMER), "X-Signature": sig,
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
