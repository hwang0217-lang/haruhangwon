// 구매 확인 후기: 결제가 끝난(환불 안 된) 주문의 상품에만 후기를 받음. 주문·상품마다 1개(다시 쓰면 고쳐짐).
// 저장: HSET rv:<상품id> <주문번호> {s 별점, t 내용, n 닉네임, d 작성일, h 숨김}, ZADD rv:all <시각> "<상품id>|<주문번호>"
import { pipe, kvReady } from "./kv.js";
import { ipOf } from "./ratelimit.js";

const ID_RE = /^[a-z0-9-]{1,40}$/;
// 연락처·링크는 받지 않음(개인정보 노출·광고 글 방지)
const BLOCK_RE = /(https?:\/\/|www\.|\.com|\.kr|@|01[016789][-\s.]?\d{3,4}[-\s.]?\d{4}|카톡|오픈채팅)/i;

export const maskNick = n => {
  const s = String(n || "").trim();
  if (!s) return "구매자";
  const a = [...s];
  return a[0] + "*".repeat(Math.min(Math.max(a.length - 1, 2), 4));
};

export function checkReview(b) {
  const s = Number(b.s), t = String(b.txt || "").replace(/\s+/g, " ").trim(), n = String(b.nick || "").replace(/\s+/g, "").slice(0, 10);
  if (!ID_RE.test(String(b.id || ""))) return { error: "상품이 올바르지 않아요." };
  if (!Number.isInteger(s) || s < 1 || s > 5) return { error: "별점을 골라 주세요." };
  if ([...t].length < 10) return { error: "후기는 10자 이상 써 주세요." };
  if ([...t].length > 300) return { error: "후기는 300자까지 쓸 수 있어요." };
  if (BLOCK_RE.test(t) || BLOCK_RE.test(n)) return { error: "링크·연락처는 후기에 넣을 수 없어요." };
  return { id: b.id, s, t, n };
}

export async function rateOk(req) {
  const k = `rl:review:${ipOf(req)}`;
  const [n] = await pipe([["INCR", k], ["EXPIRE", k, 3600, "NX"]]);
  return Number(n) <= 10;
}

export async function saveReview(r, orderId) {
  const now = Date.now();
  const [old] = await pipe([["HGET", `rv:${r.id}`, orderId]]);
  let prev = null; try { prev = JSON.parse(old); } catch {}
  const v = { s: r.s, t: r.t, n: r.n, d: prev?.d || new Date(now).toISOString(), e: prev ? new Date(now).toISOString() : undefined, h: prev?.h || 0 };
  await pipe([["HSET", `rv:${r.id}`, orderId, JSON.stringify(v)], ["ZADD", "rv:all", now, `${r.id}|${orderId}`]]);
  return v;
}

// 공개 목록: 숨김 제외, 최신순. 별점 평균은 공개된 후기 기준.
export async function publicReviews(id) {
  if (!kvReady() || !ID_RE.test(id)) return { n: 0, avg: 0, list: [] };
  const [h] = await pipe([["HGETALL", `rv:${id}`]]);
  const list = [];
  const arr = Array.isArray(h) ? h : [];
  for (let i = 0; i < arr.length; i += 2) {
    let v; try { v = JSON.parse(arr[i + 1]); } catch { continue; }
    if (!v || v.h) continue;
    list.push({ s: v.s, t: v.t, n: maskNick(v.n), d: String(v.d || "").slice(0, 10) });
  }
  list.sort((a, b) => b.d.localeCompare(a.d));
  const avg = list.length ? Math.round(list.reduce((x, y) => x + y.s, 0) / list.length * 10) / 10 : 0;
  return { n: list.length, avg, list: list.slice(0, 50) };
}

export async function allReviews() {
  const [ids] = await pipe([["ZREVRANGE", "rv:all", 0, 999]]);
  if (!ids || !ids.length) return [];
  const vals = await pipe(ids.map(x => { const [id, o] = x.split("|"); return ["HGET", `rv:${id}`, o]; }));
  return ids.map((x, i) => { const [id, o] = x.split("|"); let v = null; try { v = JSON.parse(vals[i]); } catch {} return v && { id, o, ...v }; }).filter(Boolean);
}

export async function setHidden(id, o, h) {
  const [old] = await pipe([["HGET", `rv:${id}`, o]]);
  let v; try { v = JSON.parse(old); } catch { return false; }
  if (!v) return false;
  v.h = h ? 1 : 0;
  await pipe([["HSET", `rv:${id}`, o, JSON.stringify(v)]]);
  return true;
}
