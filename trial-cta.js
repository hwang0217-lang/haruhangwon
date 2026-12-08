/* 합격플랜 무료 체험판 → 정식판 안내 + 시험 알림 신청 (사이트에서 열 때만 동작) */
(function () {
  try {
    var me = document.currentScript, id = me && me.dataset.id;
    if (!id || !/^https?:$/.test(location.protocol)) return;
    var name = me.dataset.name || "합격플랜", price = Number(me.dataset.krw || 0), mocks = me.dataset.mocks || "10회";
    var buyUrl = "/checkout?item=x-" + id + "&utm_source=trial", pageUrl = "/exam/" + id;
    var won = function (n) { return n.toLocaleString("ko-KR") + "원"; };
    var track = function (e) { try { window.hrTrack && window.hrTrack(e); } catch (x) {} };
    var css = document.createElement("style");
    css.textContent =
      "#hrBar{position:fixed;left:0;right:0;bottom:0;z-index:50;background:#16202A;color:#fff;padding:10px max(14px,env(safe-area-inset-left)) calc(10px + env(safe-area-inset-bottom));display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap;font-size:.92rem;box-shadow:0 -4px 16px rgba(0,0,0,.15)}" +
      "#hrBar a,#hrBar button,.hrCta a.hrBuy{background:#FFD84D;color:#16202A;font-weight:700;border:0;border-radius:10px;padding:8px 14px;text-decoration:none;cursor:pointer;font:inherit;font-weight:700}" +
      "#hrBar button.hrGhost{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.5)}" +
      "body.in-exam #hrBar{display:none}body{padding-bottom:76px}" +
      ".hrCta{margin:16px auto;padding:18px;border:2px solid #FFD84D;border-radius:14px;background:rgba(255,216,77,.12)}.hrCta h2{margin:0 0 6px;font-size:1.15rem}.hrCta p{margin:6px 0}" +
      ".hrCta .hrRow{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px}.hrCta a.hrLink{font-weight:700}" +
      ".hrLead{margin-top:14px;padding-top:12px;border-top:1px dashed rgba(127,127,127,.4)}.hrLead input[type=email]{flex:1 1 200px;min-width:0;padding:9px 10px;border:1px solid #999;border-radius:8px;font:inherit}" +
      ".hrLead button{padding:9px 14px;border-radius:8px;border:0;background:#16202A;color:#fff;font:inherit;font-weight:700;cursor:pointer}.hrLead label.hrAgree{display:flex;gap:6px;align-items:flex-start;font-size:.85rem;margin-top:8px;line-height:1.5}.hrLead .hrMsg{font-size:.9rem;margin-top:6px;font-weight:700}" +
      "#hrDlg{position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center}#hrDlg .hrCta{background:var(--paper,#fff);color:inherit;max-width:560px;width:calc(100% - 24px);margin:0 0 90px}";
    document.head.appendChild(css);

    function leadForm() {
      return '<div class="hrLead"><b>시험 일정·접수 알림 받기 (선택)</b><p class="small">접수가 시작되거나 시험이 30일 남았을 때 이메일로 한 번씩 알려 드려요.</p>' +
        '<form class="hrRow" novalidate><input type="email" name="em" placeholder="이메일 주소" autocomplete="email" required><button type="submit">알림 받기</button>' +
        '<label class="hrAgree"><input type="checkbox" name="ok"> <span>[선택] 개인정보 수집·이용에 동의해요. 항목: 이메일 · 목적: ' + name + ' 시험 일정·접수 알림 · 보관: 1년(또는 삭제 요청 시까지). 동의하지 않아도 체험판은 그대로 쓸 수 있어요. <a href="/privacy#p1" target="_blank" rel="noopener">자세히</a></span></label></form><div class="hrMsg" role="status"></div></div>';
    }
    function bindLead(root) {
      var f = root.querySelector(".hrLead form"); if (!f || f.dataset.b) return; f.dataset.b = "1";
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var msg = root.querySelector(".hrMsg"), em = f.em.value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) { msg.textContent = "이메일 주소를 다시 확인해 주세요."; return; }
        if (!f.ok.checked) { msg.textContent = "알림을 받으려면 동의에 체크해 주세요."; return; }
        f.querySelector("button").disabled = true;
        fetch("/api/a", { method: "POST", body: JSON.stringify({ t: "lead", em: em, x: id, ok: 1 }) })
          .then(function (r) { return r.json(); })
          .then(function (j) { if (j && j.ok) { msg.textContent = "신청됐어요. 알림은 이 이메일로 보내 드려요."; f.hidden = true; track("lead"); } else { msg.textContent = "지금은 신청이 안 돼요. 잠시 뒤 다시 해 주세요."; f.querySelector("button").disabled = false; } })
          .catch(function () { msg.textContent = "연결이 불안정해요. 잠시 뒤 다시 해 주세요."; f.querySelector("button").disabled = false; });
      });
    }
    function cta(title, body) {
      return '<section class="hrCta"><h2>' + title + "</h2><p>" + body + '</p><div class="hrRow"><a class="hrBuy" href="' + buyUrl + '">정식판 구매하기' + (price ? " · " + won(price) : "") + '</a><a class="hrLink" href="' + pageUrl + '">무엇이 들어 있나 보기</a></div>' + leadForm() + "</section>";
    }

    var bar = document.createElement("div");
    bar.id = "hrBar";
    bar.innerHTML = "<span>정식판: 모의고사 " + mocks + " + 교재 전체" + (price ? " · " + won(price) : "") + '</span><a href="' + buyUrl + '">구매하기</a><button type="button" class="hrGhost">시험 알림 받기</button>';
    document.body.appendChild(bar);
    bar.querySelector("a").addEventListener("click", function () { track("tbuy"); });
    bar.querySelector("button").addEventListener("click", function () {
      var d = document.createElement("div"); d.id = "hrDlg";
      d.innerHTML = cta(name + " 시험 알림", "체험판을 풀어 본 뒤 천천히 정해도 괜찮아요. 접수 시기를 놓치지 않게 알려 드릴게요.");
      d.addEventListener("click", function (e) { if (e.target === d) d.remove(); });
      document.body.appendChild(d); bindLead(d);
      d.querySelector("a.hrBuy").addEventListener("click", function () { track("tbuy"); });
    });

    var done = {}, roots = ["app", "mk"].map(function (x) { return document.getElementById(x); }).filter(Boolean);
    function check(app) {
      if (app.querySelector(".hrCta")) return;
      var eb = app.querySelector(".hero .eyebrow"), ebt = eb ? eb.textContent : "";
      var isResult = !/Unit Check/.test(ebt) && (!!app.querySelector(".score") && !!eb || /\d+회 결과/.test(ebt));
      var isLock = [].some.call(app.querySelectorAll("h1,h2"), function (h) { return /정식판에서 열려요/.test(h.textContent); });
      if (!isResult && !isLock) return;
      var html = isResult
        ? cta("체험판 모의고사 1회를 끝냈어요", "위 결과에서 약한 단원을 확인했다면, 정식판에서 그 단원 교재와 단원 문제, 남은 모의고사로 이어서 공부할 수 있어요. 정식판에는 모의고사 " + mocks + "와 교재 전체가 들어 있어요.")
        : cta("정식판에서 이어서 공부해요", "정식판에는 모의고사 " + mocks + "와 교재 전체가 들어 있어요.");
      var wrap = document.createElement("div"); wrap.innerHTML = html;
      wrap.style.cssText = "max-width:760px;margin:0 auto;padding:0 16px";
      var main = app.querySelector("main.wrap"), first = main && main.querySelector("section.panel, .actions"), hero = app.querySelector(".hero");
      if (first) first.parentNode.insertBefore(wrap, first.nextSibling);
      else if (hero) hero.parentNode.insertBefore(wrap, hero.nextSibling);
      else app.appendChild(wrap);
      bindLead(wrap);
      wrap.querySelector("a.hrBuy").addEventListener("click", function () { track("tbuy"); });
      if (isResult) { var key = location.hash + ebt; if (!done[key]) { done[key] = 1; track("tdone"); } }
    }
    roots.forEach(function (r) { new MutationObserver(function () { check(r); }).observe(r, { childList: true }); check(r); });
  } catch (e) {}
})();
