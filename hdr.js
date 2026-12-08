/* 공통 헤더 장바구니 개수: 브라우저에 저장된 장바구니(hr-cart)를 읽어 표시해요. */
(function(){var n=0;try{n=JSON.parse(localStorage.getItem("hr-cart")||"[]").length}catch(e){}
document.querySelectorAll("[data-cc]").forEach(function(el){el.textContent=n})})();
