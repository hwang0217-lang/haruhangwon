/* 결제 완료·구매 내역 공통: 책 목록과 내려받기 버튼, 이 기기에 주문 기억 */
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fileUrl=(o,id,f)=>`/api/pay/file?${o.ticket?"t="+encodeURIComponent(o.ticket):"order="+encodeURIComponent(o.orderId)}&id=${encodeURIComponent(id)}&f=${f}`;
const FILE_LABEL={pdf:"PDF 받기",epub:"EPUB 받기",zip:"파일(zip) 받기"};
const FILE_HINT={pdf:"PDF는 폰·컴퓨터 어디서나",epub:"EPUB는 전자책 리더기·리더 앱",zip:"컴퓨터·안드로이드는 zip을 풀고 HTML 파일을 여세요. 아이폰·아이패드는 '아이폰·아이패드로 열기'를 누르세요"};
function coverOf(x){if(x.exam)return `<img src="/exam/img/${encodeURIComponent(x.img||x.exam)}-0.webp" alt="" width="44" height="33">`;const b=typeof BOOKS!=="undefined"?BOOKS.find(y=>y.id===x.id):null;return b?coverSVG(b):""}
// 가상계좌 입금 대기: 입금 계좌 안내 + 입금 후 확인 버튼 (파일 버튼은 입금 확인 뒤에)
function vaHtml(o){
  const v=o.pending||{},due=v.due?new Date(v.due).toLocaleString("ko-KR"):"";
  return `<div class="va"><p><b>입금을 기다리고 있어요</b></p><dl class="meta"><dt>은행</dt><dd>${esc(v.bank)}</dd><dt>계좌번호</dt><dd>${esc(v.account)}</dd><dt>입금액</dt><dd>${Number(v.amount||o.amount).toLocaleString("ko-KR")}원</dd>${due?`<dt>입금 기한</dt><dd>${esc(due)}</dd>`:""}</dl>
  <p class="note">입금이 확인되면 이 화면이나 구매 내역에서 바로 내려받을 수 있어요. 아래 책은 입금 뒤에 열려요: ${o.books.map(b=>esc(b.title)).join(", ")}</p>
  <p><a class="btn primary" href="/pay/success?t=${encodeURIComponent(o.ticket||"")}">입금했어요, 확인하기</a></p></div>`;
}
function booksHtml(order){
  if(order.pending)return vaHtml(order);
  RV_ORDERS[order.orderId]=order;
  return `<div>${order.books.map(x=>`<div class="row"><span class="cv">${coverOf(x)}</span><span><b>${esc(x.title)}</b><span class="dl">${(x.files||["pdf","epub"]).map((f,i)=>`<a class="btn${i?"":" primary"}" href="${fileUrl(order,x.id,f)}">${FILE_LABEL[f]||f}</a>`).join("")}${x.app?`<a class="btn" href="${x.app}" target="_blank" rel="noopener">${/^fire[12]$/.test(x.exam)?"휴대폰으로 바로 열기":"아이폰·아이패드로 열기"}</a>`:""}<button type="button" class="btn rv-open" data-rvo="${esc(order.orderId)}" data-rvid="${esc(x.id)}">후기 쓰기</button></span><span class="note">${(x.files||["pdf","epub"]).map(f=>FILE_HINT[f]).filter(Boolean).join(" · ")}</span></span></div>`).join("")}</div>`;
}
function orderMeta(o){
  const t=o.approvedAt?new Date(o.approvedAt).toLocaleString("ko-KR"):"";
  return `<dl class="meta"><dt>주문번호</dt><dd>${esc(o.orderId)}</dd><dt>결제 금액</dt><dd>${Number(o.amount).toLocaleString("ko-KR")}원</dd>${t?`<dt>결제 시각</dt><dd>${esc(t)}</dd>`:""}</dl>`;
}
const ORDERS={
  all(){try{return JSON.parse(localStorage.getItem("hr-orders")||"[]")}catch(e){return []}},
  add(o){try{const a=this.all().filter(x=>x.orderId!==o.orderId);a.unshift({orderId:o.orderId,ticket:o.ticket||"",amount:o.amount,approvedAt:o.approvedAt,books:o.books,pending:o.pending||null});localStorage.setItem("hr-orders",JSON.stringify(a.slice(0,50)))}catch(e){}}
};

/* 구매 확인 후기: 산 상품에만 별점·한 줄 후기. 상품 페이지에 닉네임 첫 글자만 보이게 공개 */
const RV_ORDERS={};
document.addEventListener("click",async e=>{
  const op=e.target.closest&&e.target.closest(".rv-open");
  if(op){
    const row=op.closest(".row");let f=row.nextElementSibling;
    if(f&&f.classList.contains("rvf")){f.remove();return}
    f=document.createElement("form");f.className="rvf";f.dataset.o=op.dataset.rvo;f.dataset.id=op.dataset.rvid;
    f.innerHTML=`<b>후기 쓰기</b><div class="rvs" role="radiogroup" aria-label="별점">${[1,2,3,4,5].map(n=>`<label><input type="radio" name="s" value="${n}" required><span>★</span></label>`).join("")}</div>
<textarea name="txt" rows="3" minlength="10" maxlength="300" required placeholder="써 보니 어땠나요? (10~300자, 링크·연락처는 넣을 수 없어요)"></textarea>
<input name="nick" maxlength="10" placeholder="닉네임 (선택, 첫 글자만 공개)" autocomplete="off">
<p class="note">후기는 상품 페이지에 '구매 확인' 표시와 함께 공개돼요. 이름은 첫 글자만 보여요(예: 김**). 다시 쓰면 새 내용으로 바뀌어요.</p>
<button class="btn primary" type="submit">후기 올리기</button><span class="rvmsg note" role="status"></span>`;
    row.after(f);f.querySelector("input[name=s]").focus();return;
  }
});
document.addEventListener("change",e=>{const g=e.target.closest&&e.target.closest(".rvs");if(!g)return;const v=+e.target.value;g.querySelectorAll("label").forEach((l,i)=>l.classList.toggle("on",i<v))});
document.addEventListener("submit",async e=>{
  const f=e.target;if(!f.classList||!f.classList.contains("rvf"))return;e.preventDefault();
  const o=RV_ORDERS[f.dataset.o]||{orderId:f.dataset.o},m=f.querySelector(".rvmsg"),btn=f.querySelector("button[type=submit]");
  const fd=new FormData(f);btn.disabled=true;m.textContent="올리는 중…";m.classList.remove("err");
  try{const r=await fetch("/api/review",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({t:o.ticket||"",order:o.orderId,id:f.dataset.id,s:+fd.get("s"),txt:fd.get("txt"),nick:fd.get("nick")})});
    const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.message||"올리지 못했어요.");
    m.textContent="고마워요! 후기가 올라갔어요.";if(window.hrTrack)hrTrack("review",{items:[f.dataset.id]});
  }catch(err){m.textContent=err.message;m.classList.add("err")}finally{btn.disabled=false}
});
