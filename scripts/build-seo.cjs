// 검색·공유용 파일 만들기: 책마다 /b/<id> 페이지, 공유 미리보기 이미지(og/), sitemap.xml, robots.txt
// 사용법: node scripts/build-seo.cjs   (books.js나 book.html을 고친 뒤 다시 실행)
const fs = require("fs"), path = require("path"), vm = require("vm");
const R = path.join(__dirname, ".."), SITE = "https://www.haruhangwon.kr";
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(R, "books.js"), "utf8") + ";this.BOOKS=BOOKS;this.coverSVG=coverSVG;this.won=won;", ctx);
const { BOOKS, coverSVG, won } = ctx;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const today = new Date().toISOString().slice(0, 10);

// 책 본문 미리 그리기: 검색엔진·JS 꺼진 브라우저도 제목·가격·소개·목차·FAQ를 읽음. 화면에서는 render()가 같은 자리에 인터랙션(찜·탭·후기·미리보기)까지 붙여 다시 그림
function staticBody(b) {
  const buy = `/checkout?item=${b.id}`;
  return `<section class="top"><div class="intro"><h1>${esc(b.title)}</h1><p class="subtitle">${esc(b.sub)}</p><ul class="metaline"><li>${b.chapters}장 · ${b.pages}쪽</li><li>EPUB · PDF</li></ul></div></section>`
    + `<aside class="side"><div class="buy"><div class="price"><span class="now">${esc(won(b.price))}</span></div><a class="btn primary" href="${buy}">${esc(won(b.price))} 바로 받기</a></div></aside>`
    + `<article class="main"><ul class="summary">${b.summary.map(t => `<li>${esc(t)}</li>`).join("")}</ul>`
    + `<section><h2>이런 고민, 해 보셨나요?</h2><ul class="pains">${b.pains.map(t => `<li>${esc(t)}</li>`).join("")}</ul></section>`
    + `<section><h2>이런 분께 추천합니다</h2><ul class="who">${b.who.map(t => `<li>${esc(t)}</li>`).join("")}</ul></section>`
    + `<section id="s-toc"><h2>목차</h2><div class="toc">${b.toc.map((c, i) => `<div class="ch"><div class="no">${String(i + 1).padStart(2, "0")}</div><div><b>${esc(c[0])}</b><ul>${c.slice(1).map(t => `<li>${esc(t)}</li>`).join("")}</ul></div></div>`).join("")}</div></section>`
    + `<section><h2>읽고 나면 이렇게 됩니다</h2><ul class="outcomes">${b.outcomes.map(t => `<li>${esc(t)}</li>`).join("")}</ul></section>`
    + `<section id="faq"><h2>자주 묻는 질문</h2><div class="faqbox">${b.faq.map(q => `<details><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join("")}</div></section></article>`;
}

// 1) 책별 페이지
const tpl = fs.readFileSync(path.join(R, "book.html"), "utf8");
fs.mkdirSync(path.join(R, "b"), { recursive: true });
for (const b of BOOKS) {
  const url = `${SITE}/b/${b.id}`, title = `${b.title} | 하루한권`;
  const desc = `${b.sub}. ${b.pages}쪽 실전 전자책(EPUB·PDF), ${won(b.price)}. ${b.summary[0]}`.slice(0, 155);
  const ld = { "@context": "https://schema.org", "@type": "Product", name: b.title, description: b.summary.join(" "), image: `${SITE}/og/${b.id}.png`, category: b.cat, brand: { "@type": "Brand", name: "하루한권" },
    offers: { "@type": "Offer", url, priceCurrency: "KRW", price: b.price, availability: "https://schema.org/InStock" } };
  let s = tpl
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(desc)}">`)
    .replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(b.title)}">`)
    .replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(desc)}">`)
    .replace(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}">\n<meta property="og:type" content="product">\n<meta property="og:image" content="${SITE}/og/${b.id}.png">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta name="twitter:card" content="summary_large_image">\n<link rel="canonical" href="${url}">\n<script type="application/ld+json">${JSON.stringify(ld)}</script>`)
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    // 검색엔진·JS 꺼진 브라우저용: 제목·소개·목차를 HTML에 미리 넣어 둠 (화면에서는 render()가 곧바로 덮어씀)
    .replace('<div class="layout" id="app"></div>', `<div class="layout" id="app">${staticBody(b)}</div>`)
    .replace('<script src="/books.js"></script>', `<script>window.BOOK_ID=${JSON.stringify(b.id)}</script>\n<script src="/books.js"></script>`);
  fs.writeFileSync(path.join(R, "b", `${b.id}.html`), s);
}

// 2) 홈·스토어에 공유 이미지/캐노니컬 넣기 (한 번만)
for (const [f, u] of [["index.html", "/"], ["store.html", "/store"]]) {
  let s = fs.readFileSync(path.join(R, f), "utf8");
  if (!s.includes('property="og:image"')) {
    s = s.replace(/(<meta property="og:url"[^>]*>)/, `$1\n<meta property="og:type" content="website">\n<meta property="og:site_name" content="하루한권">\n<meta property="og:image" content="${SITE}/og/home.png">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta name="twitter:card" content="summary_large_image">\n<link rel="canonical" href="${SITE}${u}">`);
    fs.writeFileSync(path.join(R, f), s);
  }
}

// 2-1) 홈 첫 화면 책 수 (JS가 늦게 떠도 맞는 숫자)
{ const f = path.join(R, "index.html"); fs.writeFileSync(f, fs.readFileSync(f, "utf8").replace(/<span id="nbooks2">\d+<\/span>/, `<span id="nbooks2">${BOOKS.length}</span>`)); }

// 2-2) 결제 완료·구매 내역용 경량 책 정보 books-meta.js (표지 그리기에 필요한 값 + 표지 함수만)
{
  const src = fs.readFileSync(path.join(R, "books.js"), "utf8");
  const fnStart = src.indexOf("const won = "), fnEnd = src.indexOf("/* 첫 방문 목표");
  if (fnStart < 0 || fnEnd < 0) throw new Error("books.js에서 표지 함수 구간을 찾지 못했어요");
  const meta = BOOKS.map(b => ({ id: b.id, cat: b.cat, title: b.title, sub: b.sub, price: b.price, pages: b.pages, cover: b.cover }));
  fs.writeFileSync(path.join(R, "books-meta.js"), `/* 자동 생성: node scripts/build-seo.cjs (books.js를 고치면 다시 실행). 결제 완료·구매 내역 화면 전용 경량 책 정보 */\nconst BOOKS = ${JSON.stringify(meta)};\n${src.slice(fnStart, fnEnd).trim()}\n`);
}

// 3) sitemap.xml, robots.txt
const EXAMS = JSON.parse(fs.readFileSync(path.join(R, "exam/data.json"), "utf8"));
const urls = ["/", "/store", "/exams", "/free", ...EXAMS.map(x => `/exam/${x.id}`), ...BOOKS.map(b => `/b/${b.id}`), "/terms", "/privacy"];
fs.writeFileSync(path.join(R, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(R, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /factory\nDisallow: /admin\nDisallow: /api/\nDisallow: /app/\n\nSitemap: ${SITE}/sitemap.xml\n`);

// 4) 공유 미리보기 이미지 1200x630 (Playwright 필요)
(async () => {
  let chromium; try { ({ chromium } = require("playwright")); } catch { console.log("playwright 없음: og 이미지는 건너뜀"); return; }
  fs.mkdirSync(path.join(R, "og"), { recursive: true });
  const browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  const font = `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&family=IBM+Plex+Sans+KR:wght@500;700&display=swap">`;
  const shell = (bg, ink, inner) => `<!doctype html><html><head><meta charset="utf-8">${font}<style>*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;background:${bg};color:${ink};font-family:'IBM Plex Sans KR',sans-serif;display:flex;align-items:center;gap:56px;padding:0 72px;overflow:hidden}.c{flex:none;width:330px;height:528px;border-radius:10px;overflow:hidden;box-shadow:0 18px 40px rgba(0,0,0,.25)}.c svg{width:100%;height:100%;display:block}h1{word-break:keep-all;font-family:'Gowun Batang',serif;font-size:56px;line-height:1.25;letter-spacing:-1px}p{font-size:28px;margin-top:22px;opacity:.85;line-height:1.45}.m{margin-top:34px;font-size:26px;font-weight:700;display:flex;gap:18px;align-items:center}.m span{padding:8px 18px;border-radius:999px}.u{position:absolute;right:72px;bottom:36px;font-size:22px;opacity:.7}</style></head><body>${inner}</body></html>`;
  for (const b of BOOKS) {
    const c = b.cover;
    await page.setContent(shell(c.bg, c.ink, `<div class="c">${coverSVG(b)}</div><div><h1>${esc(b.title)}</h1><p>${esc(b.sub)}</p><div class="m"><span style="background:${c.ac};color:#fff">${won(b.price)}</span><span style="border:2px solid ${c.ink}">${b.pages}쪽 · EPUB·PDF</span></div></div><div class="u">하루한권 · haruhangwon.kr</div>`), { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(R, "og", `${b.id}.png`) });
  }
  const picks = ["buy-agent", "us-surge", "job-pass"].map(id => BOOKS.find(b => b.id === id));
  await page.setContent(shell("#141C2B", "#F7F3EA", `<div><h1 style="font-size:52px;word-break:keep-all">하루 저녁에 읽고<br>다음 날 써먹는 전자책</h1><p>부업·재테크·주식·취업 실전서 ${BOOKS.length}권 · 시험 합격플랜 20종<br>${won(Math.min(...BOOKS.map(b=>b.price)))}부터, 결제 즉시 EPUB·PDF</p><div class="m"><span style="background:#F2B84B;color:#141C2B">haruhangwon.kr</span></div></div><div style="display:flex;gap:-40px;margin-left:auto">${picks.map((b, i) => `<div class="c" style="width:200px;height:320px;margin-left:${i ? -60 : 0}px;transform:rotate(${(i - 1) * 5}deg)">${coverSVG(b)}</div>`).join("")}</div>`), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(R, "og", "home.png") });
  await browser.close();
  console.log(`done: ${BOOKS.length} pages + og images`);
})();
