// 결제 공통: 책 가격·할인 계산(books.js 그대로 사용), 토스페이먼츠 API 호출, 잠긴 파일 풀기
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import crypto from "node:crypto";

const ROOT = process.cwd();
let CAT = null;
export function catalog() {
  if (CAT) return CAT;
  const ctx = { localStorage: { getItem: () => null, setItem() {} } };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, "books.js"), "utf8") +
    ";this.BOOKS=BOOKS;this.cartDeals=cartDeals;this.bumpPick=bumpPick;", ctx);
  // 합격플랜(exam/data.json)은 'x-<id>'로, zip 파일 하나
  const exams = JSON.parse(fs.readFileSync(path.join(ROOT, "exam/data.json"), "utf8"))
    .flatMap(x => [{ id: "x-" + x.id, title: `${x.name} 합격플랜`, price: x.krw, files: ["zip"], exam: x.id },
      // 싼 선택지(교재 없이 모의고사만): 'x-<id>-lite', 웹 버전은 /app/<id>-lite
      ...(x.lite ? [{ id: `x-${x.id}-lite`, title: x.lite.name, price: x.lite.krw, files: ["zip"], exam: `${x.id}-lite`, img: x.id }] : [])]);
  const books = ctx.BOOKS.map(b => ({ id: b.id, title: b.title, price: b.price, files: ["pdf", "epub"] }));
  CAT = { BOOKS: ctx.BOOKS, cartDeals: ctx.cartDeals, bumpPick: ctx.bumpPick, byId: new Map([...books, ...exams].map(b => [b.id, b])) };
  return CAT;
}

// 장바구니 → 결제 금액. 화면과 똑같은 계산을 서버에서 다시 해서 금액 조작을 막음.
export function priceOrder(items, bump) {
  const { byId, cartDeals, bumpPick } = catalog();
  if (!Array.isArray(items) || !items.length || items.length > 100) return { error: "담긴 책이 없어요." };
  if (new Set(items).size !== items.length || items.some(id => !byId.has(id))) return { error: "없는 책이 섞여 있어요." };
  // '함께 사기' 할인은 화면이 권한 그 책일 때만 (권하기 전 장바구니가 6권 미만)
  if (bump) {
    const before = items.filter(id => id !== bump);
    const beforeBooks = before.filter(id => !id.startsWith("x-"));
    if (!items.includes(bump) || bump.startsWith("x-") || beforeBooks.length >= 6 || bumpPick(beforeBooks) !== bump) bump = null;
  }
  const books = items.filter(id => !id.startsWith("x-"));
  const d = cartDeals(books, bump || null);
  const total = d.total + items.filter(id => id.startsWith("x-")).reduce((s, id) => s + byId.get(id).price, 0);
  const first = byId.get(items[0]).title;
  const orderName = (items.length > 1 ? `${first.slice(0, 80)} 외 ${items.length - 1}권` : first).slice(0, 100);
  return { amount: total, orderName, bump: bump || "" };
}

export const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

const secret = () => process.env.TOSS_SECRET_KEY || "";
export async function toss(pathname, body) {
  const r = await fetch("https://api.tosspayments.com" + pathname, {
    method: body ? "POST" : "GET",
    headers: { Authorization: "Basic " + Buffer.from(secret() + ":").toString("base64"), "content-type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  let data = {}; try { data = await r.json(); } catch {}
  return { ok: r.ok, status: r.status, data };
}

export const ORDER_RE = /^[A-Za-z0-9_=-]{6,64}$/;
export const itemsOf = p => String(p?.metadata?.items || "").split(",").filter(Boolean);

// 결제가 끝났고 취소되지 않은 주문인지 토스에 직접 물어봄
export async function paidOrder(orderId) {
  if (!secret()) return { error: "결제 설정이 아직 안 됐어요.", status: 503 };
  if (!ORDER_RE.test(orderId || "")) return { error: "주문번호가 올바르지 않아요.", status: 400 };
  const r = await toss(`/v1/payments/orders/${encodeURIComponent(orderId)}`);
  if (!r.ok) return { error: "주문을 찾지 못했어요." + (r.data?.code ? ` (${r.data.code})` : ` (${r.status})`), status: 404 };
  if (r.data.status !== "DONE") return { error: r.data.status === "CANCELED" || r.data.status === "PARTIAL_CANCELED" ? "환불된 주문이에요." : "결제가 끝나지 않은 주문이에요.", status: 403 };
  return { payment: r.data, items: itemsOf(r.data) };
}

// 다운로드 증표: 승인 직후 서버가 서명한 {주문번호, paymentKey, 상품목록}. FILE_KEY로 서명해서 위조 불가.
const macKey = () => crypto.createHmac("sha256", Buffer.from(process.env.FILE_KEY || "", "base64url")).update("hr-download-v1").digest();
export function signTicket(o) {
  const body = Buffer.from(JSON.stringify(o)).toString("base64url");
  return body + "." + crypto.createHmac("sha256", macKey()).update(body).digest("base64url");
}
export function readTicket(t) {
  // FILE_KEY가 없거나 틀린 길이면 증표를 아예 믿지 않음 (빈 키로 서명한 가짜 증표 차단)
  if (Buffer.from(process.env.FILE_KEY || "", "base64url").length !== 32) return null;
  const [body, mac] = String(t || "").split(".");
  if (!body || !mac) return null;
  const want = crypto.createHmac("sha256", macKey()).update(body).digest();
  const got = Buffer.from(mac, "base64url");
  if (got.length !== want.length || !crypto.timingSafeEqual(got, want)) return null;
  try { return JSON.parse(Buffer.from(body, "base64url").toString()); } catch { return null; }
}
// 가상계좌 입금 안내 (입금 대기 주문)
const BANKS = { "39": "경남", "34": "광주", "12": "단위농협", "32": "부산", "45": "새마을금고", "64": "산림조합", "88": "신한", "48": "신협", "27": "씨티", "20": "우리", "71": "우체국", "50": "저축은행", "37": "전북", "35": "제주", "90": "카카오뱅크", "89": "케이뱅크", "92": "토스뱅크", "81": "하나", "54": "HSBC", "03": "IBK기업", "06": "KB국민", "31": "iM뱅크(대구)", "02": "산업", "11": "NH농협", "23": "SC제일", "07": "수협" };
export function vaInfo(p) {
  const v = p?.virtualAccount || {};
  return { bank: BANKS[v.bankCode] || v.bankCode || "", account: v.accountNumber || "", holder: v.customerName || "", due: v.dueDate || "", amount: p?.totalAmount || 0 };
}
// 증표가 있는 주문: 토스에 환불 여부만 확인(조회가 안 되면 증표를 믿음)
export async function ticketOrder(t) {
  const tk = readTicket(t);
  if (!tk || !ORDER_RE.test(tk.o || "") || !Array.isArray(tk.i)) return { error: "내려받기 링크가 올바르지 않아요.", status: 403 };
  const r = await toss(`/v1/payments/${encodeURIComponent(tk.k)}`);
  if (r.ok && r.data.status === "WAITING_FOR_DEPOSIT") return { error: "입금을 기다리고 있어요. 입금이 확인되면 바로 받을 수 있어요.", status: 402, pending: vaInfo(r.data) };
  if (r.ok && r.data.status !== "DONE") return { error: r.data.status === "CANCELED" || r.data.status === "PARTIAL_CANCELED" ? "환불된 주문이에요." : "결제가 끝나지 않은 주문이에요.", status: 403 };
  return { orderId: tk.o, items: tk.i, amount: tk.a, approvedAt: tk.d, payment: r.ok ? r.data : null };
}

export function readPaid(id, ext) {
  const key = Buffer.from(process.env.FILE_KEY || "", "base64url");
  if (key.length !== 32) throw new Error("FILE_KEY");
  const buf = fs.readFileSync(path.join(ROOT, "paid", `${id}.${ext}.enc`));
  const d = crypto.createDecipheriv("aes-256-gcm", key, buf.subarray(0, 12));
  d.setAuthTag(buf.subarray(12, 28));
  return Buffer.concat([d.update(buf.subarray(28)), d.final()]);
}

// 아이폰·아이패드용 웹 버전 주소: 상품마다 정해진 접속 코드(FILE_KEY로 만들어서 추측 불가)
export function appCode(exam) {
  const key = Buffer.from(process.env.FILE_KEY || "", "base64url");
  if (key.length !== 32) return "";
  const k = crypto.createHmac("sha256", key).update("hr-app-v1").digest();
  return crypto.createHmac("sha256", k).update(String(exam)).digest("hex").slice(0, 8);
}
export const appUrl = exam => { const c = appCode(exam); return c ? `/app/${exam}?k=${c}` : ""; };
export function readApp(exam) {
  const key = Buffer.from(process.env.FILE_KEY || "", "base64url");
  if (key.length !== 32) throw new Error("FILE_KEY");
  const buf = fs.readFileSync(path.join(ROOT, "paid", "app", `${exam}.html.enc`));
  const d = crypto.createDecipheriv("aes-256-gcm", key, buf.subarray(0, 12));
  d.setAuthTag(buf.subarray(12, 28));
  return Buffer.concat([d.update(buf.subarray(28)), d.final()]).toString("utf8");
}
export const publicBook = b => ({ id: b.id, title: b.title, files: b.files, exam: b.exam || "", img: b.img || b.exam || "", app: b.exam ? appUrl(b.exam) : "" });
export const testMode = () => /^test_/.test(process.env.TOSS_SECRET_KEY || "");
