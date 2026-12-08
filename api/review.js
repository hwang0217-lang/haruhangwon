// 구매 확인 후기
//   GET  ?id=<상품id>                       → 공개 후기 {n, avg, list}
//   POST {t 또는 order, id, s, txt, nick}    → 결제 완료 주문의 상품이면 저장
import { json, paidOrder, ticketOrder, catalog, testMode } from "../lib/pay.js";
import { kvReady } from "../lib/kv.js";
import { checkReview, rateOk, saveReview, publicReviews } from "../lib/review.js";

export async function GET(request) {
  const id = new URL(request.url).searchParams.get("id") || "";
  let r = { n: 0, avg: 0, list: [] };
  try { r = await publicReviews(id); } catch (e) { console.error("review list", e.message); }
  return new Response(JSON.stringify(r), { status: 200, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=0, s-maxage=60, stale-while-revalidate=300" } });
}

export async function POST(request) {
  if (!kvReady()) return json(503, { message: "지금은 후기를 받을 수 없어요." });
  let b = {}; try { b = await request.json(); } catch {}
  const r = checkReview(b);
  if (r.error) return json(400, { message: r.error });
  if (!catalog().byId.has(r.id)) return json(400, { message: "없는 상품이에요." });
  if (!(await rateOk(request))) return json(429, { message: "잠시 뒤에 다시 시도해 주세요." });
  const o = b.t ? await ticketOrder(b.t) : await paidOrder(String(b.order || ""));
  if (o.error) return json(o.status || 403, { message: o.error });
  if (!o.items.includes(r.id)) return json(403, { message: "이 주문에서 산 상품에만 후기를 쓸 수 있어요." });
  if (testMode()) return json(403, { message: "테스트 결제 주문에는 후기를 쓸 수 없어요." });
  const orderId = o.orderId || o.payment?.orderId;
  await saveReview(r, orderId);
  return json(200, { ok: true });
}
