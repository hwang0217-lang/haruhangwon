/* 구매 확인 후기 보여 주기: [data-rv="상품id"] 자리에 실제 구매자 후기를 채움. 후기가 없으면 원래 내용 그대로(시험 페이지는 숨김 유지) */
(function () {
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var css = ".rvl{display:grid;gap:12px;text-align:left}.rvl-hd{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}.rvl-hd b{font-size:22px}.rvl-st{color:#e0a100;letter-spacing:1px}.rvl-ok{font-size:13px;color:#2f7d4f;font-weight:600}" +
    ".rvl-it{border:1px solid rgba(0,0,0,.1);border-radius:12px;padding:14px 16px;background:#fff}.rvl-it p{margin:6px 0 0;line-height:1.6;white-space:pre-wrap;word-break:keep-all}.rvl-me{font-size:13px;color:#6b6b6b;display:flex;gap:8px;flex-wrap:wrap;align-items:center}" +
    ".rvx{max-width:880px;margin:32px auto;padding:0 20px}.rvx h2{margin:0 0 12px}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  var stars = function (n) { return "★★★★★".slice(0, n) + "☆☆☆☆☆".slice(0, 5 - n); };
  function fill(el) {
    var id = el.getAttribute("data-rv"); if (!id || el.getAttribute("data-rv-done") === id) return;
    el.setAttribute("data-rv-done", id);
    fetch("/api/review?id=" + encodeURIComponent(id)).then(function (r) { return r.json(); }).then(function (d) {
      if (!d || !d.n || el.getAttribute("data-rv") !== id) return;
      var html = '<div class="rvl"><div class="rvl-hd"><span class="rvl-st" aria-hidden="true">' + stars(Math.round(d.avg)) + "</span><b>" + d.avg.toFixed(1) + "</b><span>후기 " + d.n + '개</span><span class="rvl-ok">✓ 모두 실제 구매자가 쓴 후기</span></div>' +
        d.list.map(function (x) { return '<div class="rvl-it"><div class="rvl-me"><span class="rvl-st" aria-label="별점 ' + x.s + '점">' + stars(x.s) + "</span><span>" + esc(x.n) + "</span><span>" + esc(x.d) + '</span><span class="rvl-ok">구매 확인</span></div><p>' + esc(x.t) + "</p></div>"; }).join("") + "</div>";
      if (el.classList.contains("rvx")) { el.innerHTML = '<h2>구매자 후기</h2>' + html; el.hidden = false; }
      else { el.className = "rvl-wrap"; el.innerHTML = html; }
    }).catch(function () {});
  }
  function scan() { var a = document.querySelectorAll("[data-rv]"); for (var i = 0; i < a.length; i++) fill(a[i]); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", scan); else scan();
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
})();
