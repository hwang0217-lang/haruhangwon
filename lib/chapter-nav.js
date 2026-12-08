// 합격플랜 교재 화면 맨 아래: "다 읽었어요" 버튼 대신 다음 단계(다음 단원·모의고사)를 크게 보여 주고,
// 넘어갈 때 그 단원을 자동으로 '읽음'으로 표시함 (추천 학습 순서가 이 기록을 씀).
// 체험판(trial/*.html)은 scripts/fix-chapter-nav.mjs로 파일을 고치고,
// 정식판(/app, 암호화 파일)은 api/app.js가 보낼 때 같은 변환을 적용함.
const OLD_NAV = ` <section class="panel"><div class="actions" style="margin-top:0"><button class="\${chDone(k,t)||hasUnit(k,t)?'btn':'primary'}" id="doneBtn" data-k="\${k}" data-t="\${t}">\${chDone(k,t)?'✓ 다 읽었어요 (취소하려면 누르기)':'다 읽었어요'}</button><a class="btn" href="#tests-\${k}">\${esc(s.ko)} 모의고사 →</a></div></section>
 <nav class="chnav">\${i>0?\`<a class="btn" href="\${chHref(k,chs[i-1].id)}">← \${esc(chs[i-1].ko)}</a>\`:'<span></span>'}\${i<chs.length-1?\`<a class="btn" href="\${chHref(k,chs[i+1].id)}">\${esc(chs[i+1].ko)} →</a>\`:\`<a class="btn" href="#book">교재 목록</a>\`}</nav>`;

const NEW_NAV = ` \${(()=>{const nx=chs[i+1],mk=\`data-mark="\${k}-\${t}"\`;return \`<section class="panel" id="nextStep" style="border:2px solid var(--accent)"><h2 style="margin-top:0">\${nx?'다음 단계':'교재 끝'}</h2><p class="muted small" style="margin-top:0">\${nx?'다 읽었으면 다음 단원으로 넘어가요.':'이 과목 교재를 다 읽었어요. 모의고사로 실력을 확인해요.'} 넘어가면 이 단원은 자동으로 읽음으로 표시돼요.</p><div class="actions">\${nx?\`<a class="primary" href="\${chHref(k,nx.id)}" \${mk}>\${i+2}단원 「\${esc(nx.ko)}」 →</a>\`:''}<a class="\${nx?'btn':'primary'}" href="#tests-\${k}" \${mk}>\${esc(s.ko)} 모의고사 →</a></div><p class="small muted" style="margin:14px 0 0">\${i>0?\`<a href="\${chHref(k,chs[i-1].id)}">← 이전 단원</a> · \`:''}<a href="#book">교재 목록</a>\${chDone(k,t)?\` · ✓ 읽음 <button id="doneBtn" data-k="\${k}" data-t="\${t}" style="background:none;border:0;padding:0;font:inherit;color:inherit;text-decoration:underline;cursor:pointer">표시 취소</button>\`:''}</p></section>\`;})()}`;

const PAIRS = [
  [OLD_NAV, NEW_NAV],
  ["document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;", "document.addEventListener('click',e=>{const mk=e.target.closest('[data-mark]');if(mk&&!DB.done[mk.dataset.mark]){DB.done[mk.dataset.mark]=Date.now();save();}const t=e.target.closest('button');if(!t)return;"],
  ["다 읽으면 맨 아래 \\'다 읽었어요\\'를 눌러 주세요.", "다 읽고 맨 아래 다음 단원 버튼을 누르면 읽음으로 표시돼요."],
  ["단원을 읽고 '다 읽었어요'를 눌러 주세요.", "단원을 읽고 맨 아래 다음 단계로 넘어가요."],
];


// GED(미국 검정고시)는 화면 구조가 달라서 따로 바꿈
const GED_PAIRS = [
  [` <div class="done-bar"><div><b>\${dn?'이 단원을 완료했어요.':'다 읽었나요?'}</b><div class="muted" style="font-size:.88rem">모의고사는 언제든 <a href="#tests-\${k}">\${s.ko} 모의고사</a>에서 풀 수 있어요. <a href="#home">대시보드</a>에서 다음 할 일을 보세요.</div></div><button class="btn" id="markdone">\${dn?'완료 취소':'다 읽었어요'}</button></div>
 <div class="pager">\${prev?\`<a class="btn" href="#\${key(k,prev.id)}">← \${prev.ko}</a>\`:\`<a class="btn" href="#\${k}">← \${s.ko} 목차</a>\`}\${next?\`<a class="btn" href="#\${key(k,next.id)}">\${next.ko} →</a>\`:\`<a class="btn" href="#book">교재 홈으로 →</a>\`}</div>`, ` <div class="done-bar" id="nextStep" style="border:2px solid var(--accent)"><div><b>\${next?'다음 단계':'교재 끝'}</b><div class="muted" style="font-size:.88rem">\${next?'다 읽었으면 다음 단원으로 넘어가요.':'이 과목 교재를 다 읽었어요.'} 넘어가면 이 단원은 자동으로 완료로 표시돼요.</div><div class="muted" style="font-size:.85rem;margin-top:6px">\${prev?\`<a href="#\${key(k,prev.id)}">← 이전 단원</a>\`:\`<a href="#\${k}">← \${s.ko} 목차</a>\`}\${dn?\` · ✓ 완료 <button id="markdone" style="background:none;border:0;padding:0;font:inherit;color:inherit;text-decoration:underline;cursor:pointer">완료 취소</button>\`:''}</div></div><div class="pager">\${next?\`<a class="btn primary" href="#\${key(k,next.id)}" data-mark="\${key(k,c.id)}">\${next.ko} →</a>\`:''}<a class="btn\${next?'':' primary'}" href="#tests-\${k}" data-mark="\${key(k,c.id)}">\${s.ko} 모의고사 →</a></div></div>`],
  [` if(e.target.closest('#markdone')){const h=location.hash.slice(1).toLowerCase();if(DONE[h])delete DONE[h];else DONE[h]=Date.now();saveDone();const y=window.scrollY;render();window.scrollTo(0,y);}`, `const mk=e.target.closest('[data-mark]');if(mk&&!DONE[mk.dataset.mark]){DONE[mk.dataset.mark]=Date.now();saveDone();}
 if(e.target.closest('#markdone')){const h=location.hash.slice(1).toLowerCase();if(DONE[h])delete DONE[h];else DONE[h]=Date.now();saveDone();const y=window.scrollY;render();window.scrollTo(0,y);}`],
  [`단원을 읽고, 예제와 확인 문제까지 푼 뒤 "다 읽었어요"를 누르세요.`, `단원을 읽고, 예제와 확인 문제까지 푼 뒤 맨 아래 다음 단원으로 넘어가세요.`],
];

export function fixChapterNav(html) {
  const pairs = html.includes('id="doneBtn" data-k="${k}" data-t="${t}">${chDone(k,t)?') ? PAIRS
    : html.includes(`<button class="btn" id="markdone">`) ? GED_PAIRS : null;
  if (!pairs) return html; // 이미 고쳤거나 다른 화면
  for (const [a, b] of pairs) html = html.split(a).join(b);
  return html;
}
