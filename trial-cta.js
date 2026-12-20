/* 합격플랜 무료 체험판 → 정식판 안내 + 시험 알림 신청 (사이트에서 열 때만 동작) */
(function () {
  try {
    var me = document.currentScript, id = me && me.dataset.id;
    if (!id || !/^https?:$/.test(location.protocol)) return;
    var name = me.dataset.name || "합격플랜", price = Number(me.dataset.krw || 0), mocks = me.dataset.mocks || "10회";
    var buyUrl = "/checkout?item=x-" + id + "&utm_source=trial", pageUrl = "/exam/" + id;
    /* 싼 선택지(교재 없이 모의고사만)가 있는 시험은 data-lite-krw */
    var liteKrw = Number(me.dataset.liteKrw || 0), liteUrl = "/checkout?item=x-" + id + "-lite&utm_source=trial";
    var won = function (n) { return n.toLocaleString("ko-KR") + "원"; };
    var track = function (e) { try { window.hrTrack && window.hrTrack(e); } catch (x) {} };
    var css = document.createElement("style");
    css.textContent =
      "#hrBar{position:fixed;left:0;right:0;bottom:0;z-index:50;background:#16202A;color:#fff;padding:10px max(14px,env(safe-area-inset-left)) calc(10px + env(safe-area-inset-bottom));display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap;font-size:.92rem;box-shadow:0 -4px 16px rgba(0,0,0,.15)}" +
      "#hrBar a,#hrBar button,.hrCta a.hrBuy{background:#F2B84B;color:#16202A;font-weight:700;border:0;border-radius:10px;padding:8px 14px;text-decoration:none;cursor:pointer;font:inherit;font-weight:700}" +
      "#hrBar button.hrGhost{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.5)}" +
      "body.in-exam #hrBar{display:none}body{padding-bottom:76px}" +
      ".hrCta{margin:16px auto;padding:18px;border:2px solid #F2B84B;border-radius:14px;background:rgba(255,216,77,.12)}.hrCta h2{margin:0 0 6px;font-size:1.15rem}.hrCta p{margin:6px 0}" +
      ".hrCta .hrRow{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px}.hrCta a.hrLink{font-weight:700}" +
      ".hrLead{margin-top:14px;padding-top:12px;border-top:1px dashed rgba(127,127,127,.4)}.hrLead input[type=email]{flex:1 1 200px;min-width:0;padding:9px 10px;border:1px solid #999;border-radius:8px;font:inherit}" +
      ".hrLead button{padding:9px 14px;border-radius:8px;border:0;background:#16202A;color:#fff;font:inherit;font-weight:700;cursor:pointer}.hrLead label.hrAgree{display:flex;gap:6px;align-items:flex-start;font-size:.85rem;margin-top:8px;line-height:1.5}.hrLead .hrMsg{font-size:.9rem;margin-top:6px;font-weight:700}" +
      ".hrCta a.hrLite{display:block;text-align:center;font-weight:700;padding:12px 16px;margin:8px 0 4px;border:1.5px solid currentColor;border-radius:10px;text-decoration:none;color:inherit}#hrBar a.hrLiteBar{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.5)}@media (max-width:480px){#hrBar.hasLite button.hrGhost{display:none}}" +
      ".hrRes .hrInc{margin:10px 0;padding-left:20px}.hrRes .hrInc li{margin:4px 0}.hrCta a.hrBig{display:block;text-align:center;font-size:1.05rem;padding:14px 16px;margin:12px 0 4px}.hrRes .hrNote{opacity:.75;margin:4px 0 0;font-size:.85rem}.hrMore{margin-top:12px}.hrMore summary{cursor:pointer;font-size:.9rem;opacity:.8}" +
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
    function liteBtn() { return liteKrw ? '<a class="hrLite" href="' + liteUrl + '">교재 없이 모의고사만 · ' + won(liteKrw) + "</a>" : ""; }
    function cta(title, body) {
      return '<section class="hrCta"><h2>' + title + "</h2><p>" + body + '</p><div class="hrRow"><a class="hrBuy" href="' + buyUrl + '">정식판 구매하기' + (price ? " · " + won(price) : "") + '</a><a class="hrLink" href="' + pageUrl + '">무엇이 들어 있나 보기</a></div>' + liteBtn() + leadForm() + "</section>";
    }

    function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
    /* 채점 화면: 내 점수·약한 단원을 읽어 맞춤 안내 + 큰 구매 버튼 (가격은 그대로) */
    function resultCta(app) {
      var big = app.querySelector(".score .big"), vd = app.querySelector(".score .verdict");
      var scoreT = big ? big.textContent.trim() : "", pass = !!(vd && vd.classList.contains("pass"));
      var weak = [].map.call(app.querySelectorAll(".tips li > b"), function (b) { return b.textContent.trim(); }).filter(Boolean).slice(0, 3);
      var n = parseInt(mocks, 10), left = n > 1 ? (n - 1) + "회" : mocks;
      var head = pass ? "합격선을 넘었어요" + (scoreT ? " (" + esc(scoreT) + ")" : "") : "아직 합격선 아래예요" + (scoreT ? " (" + esc(scoreT) + ")" : "");
      var lines = [];
      if (weak.length) lines.push("약한 단원: <b>" + weak.map(esc).join(", ") + "</b>");
      lines.push(pass
        ? "한 번 통과는 운일 수도 있어요. 남은 모의고사 " + left + "로 매번 합격선을 넘는지 확인하세요."
        : (weak.length ? "정식판 교재에서 이 단원부터 다시 공부하고, " : "정식판 교재로 약한 단원을 다시 공부하고, ") + "남은 모의고사 " + left + "로 합격선까지 올려요.");
      return '<section class="hrCta hrRes"><h2>' + head + "</h2><p>" + lines.join("</p><p>") + "</p>" +
        '<ul class="hrInc"><li>모의고사 ' + esc(mocks) + " (체험판과 안 겹치는 " + esc(left) + " 더)</li><li>교재 전체 + 단원 문제</li><li>회차마다 자동 채점과 약한 단원 안내</li></ul>" +
        /* 싼 선택지가 있으면 그걸 큰 버튼으로: 처음 사는 사람에게 79,000원은 문턱이 높음 */
        (liteKrw
          ? '<a class="hrBuy hrBig" href="' + liteUrl + '">모의고사만 먼저 · ' + won(liteKrw) + "</a>" +
            '<a class="hrLite" href="' + buyUrl + '">교재까지 전부 · ' + won(price) + "</a>"
          : '<a class="hrBuy hrBig" href="' + buyUrl + '">정식판으로 이어서 공부하기' + (price ? " · " + won(price) : "") + "</a>") +
        '<p class="small hrNote">결제하면 바로 받아요. 받기 전이면 7일 안에 전액 환불돼요.</p>' +
        '<div class="hrRow"><a class="hrLink" href="' + pageUrl + '">무엇이 들어 있나 보기</a></div>' +
        leadForm() + "</section>";
    }

    var bar = document.createElement("div");
    bar.id = "hrBar";
    if (liteKrw) bar.className = "hasLite";
    bar.innerHTML = "<span>정식판: 모의고사 " + mocks + " + 교재 전체" + (price ? " · " + won(price) : "") + '</span><a href="' + buyUrl + '">구매하기</a>' + (liteKrw ? '<a class="hrLiteBar" href="' + liteUrl + '">모의고사만 ' + won(liteKrw) + "</a>" : "") + '<button type="button" class="hrGhost">시험 알림 받기</button>';
    document.body.appendChild(bar);
    [].forEach.call(bar.querySelectorAll("a"), function (a) { a.addEventListener("click", function () { track("tbuy"); }); });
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
      var html = isResult ? resultCta(app) : cta("정식판에서 이어서 공부해요", "정식판에는 모의고사 " + mocks + "와 교재 전체가 들어 있어요.");
      var wrap = document.createElement("div"); wrap.innerHTML = html;
      wrap.style.cssText = "max-width:760px;margin:0 auto;padding:0 16px";
      var main = app.querySelector("main.wrap"), first = main && main.querySelector("section.panel, .actions"), hero = app.querySelector(".hero");
      if (first) first.parentNode.insertBefore(wrap, first.nextSibling);
      else if (hero) hero.parentNode.insertBefore(wrap, hero.nextSibling);
      else app.appendChild(wrap);
      bindLead(wrap);
      [].forEach.call(wrap.querySelectorAll("a.hrBuy, a.hrLite"), function (a) { a.addEventListener("click", function () { track("tbuy"); }); });
      if (isResult) { var key = location.hash + ebt; if (!done[key]) { done[key] = 1; track("tdone"); } }
    }
    roots.forEach(function (r) { new MutationObserver(function () { check(r); }).observe(r, { childList: true }); check(r); });
  } catch (e) {}
})();
