// /free 로 들어온 utm(예: 네이버 블로그)을 체험판·정식판 링크까지 이어 줌
(function(){var q=new URLSearchParams(location.search),s=q.get("utm_source");if(!s)return;var c=q.get("utm_campaign")||"";
document.querySelectorAll('a[href^="/trial/"],a[href^="/exam/"]').forEach(function(a){var u=new URL(a.getAttribute("href"),location.origin);u.searchParams.set("utm_source",s);u.searchParams.set("utm_medium","free");if(c)u.searchParams.set("utm_campaign",c);a.setAttribute("href",u.pathname+u.search)})})();
