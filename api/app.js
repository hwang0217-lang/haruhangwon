import crypto from "node:crypto";
import { appCode, readApp, catalog } from "../lib/pay.js";
import { fixChapterNav } from "../lib/chapter-nav.js";
// 합격플랜 웹 버전: 아이폰·아이패드는 파일(zip/html)로 프로그램을 실행할 수 없어서
// 산 사람이 받은 주소(/app/<시험>?k=<접속 코드>)로 사파리에서 바로 열게 함
const HEAD = { "content-type": "text/html; charset=utf-8", "cache-control": "private, no-store", "x-robots-tag": "noindex, nofollow", "referrer-policy": "no-referrer" };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const same = (a, b) => a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));

function codePage(exam, title, wrong) {
  return `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>${esc(title)} · 접속 코드</title>
<style>body{margin:0;font:17px/1.6 -apple-system,'Apple SD Gothic Neo','Malgun Gothic',sans-serif;background:#f6f4ef;color:#141c2b}
main{max-width:440px;margin:0 auto;padding:40px 20px}h1{font-size:22px;margin:0 0 8px}p{margin:0 0 16px;color:#4a5263}
input{width:100%;box-sizing:border-box;font:inherit;font-size:22px;letter-spacing:.15em;padding:12px 14px;border:2px solid #c9c3b6;border-radius:10px;text-transform:lowercase}
button{width:100%;margin-top:12px;font:inherit;font-weight:700;padding:14px;border:0;border-radius:10px;background:#141c2b;color:#fff}
.err{color:#b3261e;font-weight:600}ol{padding-left:20px;color:#4a5263}</style></head><body><main>
<h1>${esc(title)}</h1>
<p>${wrong ? '<span class="err">접속 코드가 맞지 않아요.</span> ' : ""}받은 파일의 <b>00_먼저읽기.txt</b>에 적힌 8자리 접속 코드를 넣어 주세요.</p>
<form id="f"><input id="k" inputmode="latin" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="8" placeholder="예: a1b2c3d4" required><button>열기</button></form>
<ol><li>한 번 열면 이 기기의 사파리가 코드를 기억해요.</li><li>공유 버튼 → <b>홈 화면에 추가</b>를 누르면 앱처럼 열 수 있어요.</li></ol>
</main><script>
var K='hr-app-k:${exam}',w=${wrong ? 1 : 0};
try{if(w)localStorage.removeItem(K);var s=localStorage.getItem(K);if(s&&!w)location.replace('/app/${exam}?k='+encodeURIComponent(s))}catch(e){}
document.getElementById('f').onsubmit=function(e){e.preventDefault();var v=document.getElementById('k').value.trim().toLowerCase();if(v)location.href='/app/${exam}?k='+encodeURIComponent(v)};
</script></body></html>`;
}

export async function GET(request) {
  const q = new URL(request.url).searchParams;
  const exam = String(q.get("id") || ""), k = String(q.get("k") || "").trim().toLowerCase();
  const item = catalog().byId.get("x-" + exam);
  if (!/^[a-z0-9-]{2,30}$/.test(exam) || !item) return new Response("없는 상품이에요.", { status: 404, headers: { ...HEAD, "content-type": "text/plain; charset=utf-8" } });
  const want = appCode(exam);
  if (!want) return new Response("준비 중이에요. 고객센터로 알려 주세요.", { status: 500, headers: { ...HEAD, "content-type": "text/plain; charset=utf-8" } });
  if (!k || !same(k, want)) return new Response(codePage(exam, item.title, !!k), { status: k ? 403 : 200, headers: HEAD });
  let html;
  try { html = readApp(exam); } catch (e) { return new Response("파일을 준비하지 못했어요. 고객센터로 알려 주세요.", { status: 500, headers: { ...HEAD, "content-type": "text/plain; charset=utf-8" } }); }
  // 코드를 기억해 두면 홈 화면 아이콘·북마크(코드 없는 주소)로도 바로 열림
  const inject = `<meta name="robots" content="noindex,nofollow"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="${esc(item.title.replace(/ 합격플랜$/, ""))}">` +
    `<script>try{localStorage.setItem('hr-app-k:${exam}','${want}')}catch(e){}</script>`;
  html = fixChapterNav(html).replace(/<head>/i, "<head>" + inject);
  return new Response(html, { status: 200, headers: HEAD });
}
