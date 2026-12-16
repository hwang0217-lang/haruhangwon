import { json as jsonRes, paidOrder, ticketOrder, readPaid, catalog, testMode } from "../../lib/pay.js";
// 책 파일 내려받기: 토스에 결제 완료를 확인한 주문의 책만 풀어서 보냄
// 버튼을 눌러 브라우저 화면으로 들어온 경우엔 JSON 대신 읽을 수 있는 안내 화면을 보여 줌
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const page = (status, msg) => new Response(`<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>파일을 받지 못했어요 | 하루한권</title><link rel="stylesheet" href="/tokens.css"><link rel="stylesheet" href="/pay/pay.css"><link rel="stylesheet" href="/hdr.css"><link rel="stylesheet" href="/ko.css"></head><body><header class="hh"><div class="hh-in"><a class="hh-logo" href="/">하루<b>한권</b></a><nav class="hh-nav" aria-label="주요 메뉴"><a href="/exams">합격플랜</a><a href="/store">전자책</a><a href="/orders" aria-current="page">구매 내역</a></nav></div></header><main><div class="wrap"><h1>파일을 받지 못했어요</h1><p class="sub err">${esc(msg)}</p><p class="note">결제한 기기의 구매 내역에서 다시 받거나, 주문번호와 함께 고객센터(<a href="mailto:haruhangwon1@gmail.com">haruhangwon1@gmail.com</a>)로 알려 주세요. 바로 도와드릴게요.</p><p><a class="btn primary" href="/orders">구매 내역으로 가기</a></p></div></main></body></html>`,
  { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" } });

export async function GET(request) {
  const wantsPage = (request.headers.get("accept") || "").includes("text/html");
  const json = (status, body) => wantsPage ? page(status, body.message) : jsonRes(status, body);
  const u = new URL(request.url), orderId = u.searchParams.get("order"), id = u.searchParams.get("id"), ext = u.searchParams.get("f");
  const t = u.searchParams.get("t");
  const o = t ? await ticketOrder(t) : await paidOrder(orderId);
  if (o.error) return json(o.status, { message: o.error });
  const b = catalog().byId.get(id);
  if (!b || !o.items.includes(id)) return json(403, { message: "이 주문에 없는 상품이에요." });
  if (!b.files.includes(ext)) return json(400, { message: "파일 형식이 올바르지 않아요." });
  // 테스트 키로 결제한 주문은 진짜 돈이 오가지 않으므로 실제 파일 대신 안내 파일만 줌
  if (testMode()) return new Response(`하루한권 테스트 결제 확인용 파일\n\n상품: ${b.title} (${ext})\n주문번호: ${orderId}\n\n테스트 결제라서 실제 파일 대신 이 안내 파일을 드려요. 라이브 키로 바꾸면 실제 파일이 내려받아집니다.\n`, {
    status: 200, headers: { "content-type": "text/plain; charset=utf-8", "content-disposition": `attachment; filename="test-${id}.txt"`, "cache-control": "no-store" } });
  let data; try { data = readPaid(id, ext); } catch (e) { return json(500, { message: "파일을 준비하지 못했어요. 고객센터로 알려 주세요." }); }
  const name = `${b.title.replace(/[\\/:*?"<>|]/g, "")}.${ext}`;
  return new Response(data, { status: 200, headers: {
    "content-type": { pdf: "application/pdf", epub: "application/epub+zip", zip: "application/zip" }[ext],
    "content-disposition": `attachment; filename="${id}.${ext}"; filename*=UTF-8''${encodeURIComponent(name)}`,
    "cache-control": "private, no-store", "x-robots-tag": "noindex" } });
}
