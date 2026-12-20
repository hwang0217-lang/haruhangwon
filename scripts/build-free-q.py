"""시험별 무료 문제 10개 페이지 /q/<id> (구글·네이버 검색 유입용).
문제는 이미 무료로 공개된 체험판(trial/<id>.html)의 문제 은행에서만 뽑는다.
다시 만들기: python3 scripts/build-free-q.py"""
import json, glob, os, re, html
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EX = {e["id"]: e for e in json.load(open(os.path.join(R, "exam/data.json"), encoding="utf-8"))}
src = open(os.path.join(R, "free.html"), encoding="utf-8").read()
FOOT = src[src.index("</main>") + 7:src.index("<script>", src.index("</main>"))]
HDR = src[src.index('<header class="hh">'):src.index("</header>") + 9]

def clean(t):
    t = re.sub(r"<br\s*/?>", "\n", str(t))
    t = re.sub(r"<[^>]+>", "", t)
    return html.escape(html.unescape(t).strip()).replace("\n", "<br>")

def pick(bank):
    qs = [q for q in bank.values()
          if q.get("o") and isinstance(q.get("a"), int) and len(q["o"]) >= 2
          and not re.search(r"그림|<img|<svg|\bfig", json.dumps(q, ensure_ascii=False))
          and len(q.get("q", "")) < 400 and len(q.get("p", "")) < 700]
    by = {}
    for q in qs: by.setdefault(q.get("t"), []).append(q)
    out, i = [], 0
    while len(out) < 10 and any(by.values()):
        for t in list(by):
            if by[t] and len(out) < 10: out.append(by[t].pop(0))
        i += 1
    return out

pages = []
for p in sorted(glob.glob(os.path.join(R, "trial/*.html"))):
    eid = os.path.basename(p)[:-5]
    s = open(p, encoding="utf-8").read()
    if "const D=" not in s or eid not in EX: continue
    d, _ = json.JSONDecoder().raw_decode(s[s.index("const D=") + 8:])
    qs = pick(d.get("bank", {}))
    if len(qs) < 5: continue
    ex = EX[eid]; name = ex["name"]
    topics = {}
    for sub in d.get("subjects", []):
        for k, v in (sub.get("topics") or {}).items(): topics[k] = v[0]
    items = []
    for n, q in enumerate(qs, 1):
        pas = f'<div class="ps">{clean(q["p"])}</div>' if q.get("p") else ""
        opts = "".join(f"<li>{clean(o)}</li>" for o in q["o"])
        tp = topics.get(q.get("t"), "")
        items.append(f'''<article class="qq"><p class="qn">{n}번{(" · " + html.escape(tp)) if tp else ""}</p>{pas}<p class="qt">{clean(q["q"])}</p><ol class="op">{opts}</ol>
<details><summary>정답과 해설 보기</summary><p><b>정답: {q["a"] + 1}번</b></p><p>{clean(q.get("e", ""))}</p></details></article>''')
    T = f"/trial/{eid}.html?utm_source=free_q"
    title = f"{name} 무료 문제 {len(qs)}개 (정답·해설 포함) | 하루한권"
    desc = f"{name} 연습 문제 {len(qs)}개를 정답과 해설까지 무료로 풀어 보세요. 실제 시험 형식으로 새로 만든 연습 문제예요."
    page = f'''<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>
<meta name="description" content="{html.escape(desc)}">
<meta property="og:title" content="{html.escape(name)} 무료 문제 {len(qs)}개">
<meta property="og:description" content="{html.escape(desc)}">
<meta property="og:url" content="https://www.haruhangwon.kr/q/{eid}">
<meta property="og:image" content="https://www.haruhangwon.kr/og/home.png">
<link rel="canonical" href="https://www.haruhangwon.kr/q/{eid}">
<link rel="stylesheet" href="/tokens.css">
<style>
*{{box-sizing:border-box}}body{{margin:0;background:var(--bg);color:var(--ink);font-family:var(--f-ui);line-height:1.75;word-break:keep-all}}
.in{{max-width:760px;margin:0 auto;padding:0 16px}}h1{{font-family:var(--f-book);font-size:clamp(26px,4.4vw,38px);line-height:1.3;margin:36px 0 10px}}
.lead{{color:var(--muted);margin:0 0 18px}}.qq{{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:18px;margin:14px 0}}
.qn{{margin:0;color:var(--muted);font-size:14px;font-weight:700}}.qt{{font-weight:700;margin:6px 0}}.ps{{background:var(--soft,#f5f2ea);border-radius:10px;padding:10px 12px;margin:8px 0;font-size:15px}}
.op{{margin:6px 0 10px;padding-left:22px}}.op li{{margin:2px 0}}details summary{{cursor:pointer;font-weight:700;color:var(--accent,#2F5DA8)}}
.cta{{border:2px solid var(--lamp,#F2B84B);border-radius:16px;padding:20px;margin:28px 0}}.cta h2{{margin:0 0 6px;font-size:20px}}
.btn{{display:inline-flex;border-radius:999px;padding:10px 18px;font-weight:700;text-decoration:none;background:var(--lamp,#F2B84B);color:var(--lamp-ink,#16202A);margin:6px 8px 0 0}}.btn.o{{background:var(--card);color:inherit;border:1.5px solid var(--line)}}
.note{{color:var(--muted);font-size:13px;margin:24px 0}}
</style>
<link rel="stylesheet" href="/hdr.css"><link rel="stylesheet" href="/ko.css">
<script src="/a.js" defer></script><script src="/hdr.js" defer></script>
</head>
<body>
{HDR}
<main class="in">
<h1>{html.escape(name)} 무료 문제 {len(qs)}개</h1>
<p class="lead">정답과 해설까지 무료로 보세요. 실제 시험처럼 시간을 재고 바로 채점하고 싶다면 무료 모의고사 1회를 풀어 보세요.</p>
<p><a class="btn" href="{T}">무료 모의고사 1회 풀기</a></p>
{"".join(items)}
<section class="cta"><h2>시간 재고 실전처럼 풀어 보기</h2><p>무료 체험판에는 실제 시험과 같은 문항 수·시간의 모의고사 1회와 교재 첫 단원이 들어 있어요. 회원가입 없이 바로 열려요.</p>
<a class="btn" href="{T}">무료 모의고사 1회 풀기</a><a class="btn o" href="/exam/{eid}?utm_source=free_q">합격플랜 자세히 보기</a></section>
<p class="note">모든 문제는 시험 범위와 형식에 맞춰 새로 만든 연습 문제예요. 실제 시험(기출) 문제가 아니고 합격을 보장하지 않아요. 시험 제도는 바뀔 수 있으니 시험 전에 공식 공고를 확인하세요.</p>
</main>
{FOOT}
</body>
</html>
'''
    open(os.path.join(R, "q", eid + ".html"), "w", encoding="utf-8").write(page)
    pages.append((eid, name, len(qs)))

# 목록 페이지
li = "".join(f'<li><a href="/q/{e}">{html.escape(n)} 무료 문제 {c}개</a></li>' for e, n, c in pages)
idx = src[:src.index('<main class="in">')]
idx = re.sub(r"<title>.*?</title>", "<title>시험별 무료 문제 모음 (정답·해설) | 하루한권</title>", idx, flags=re.S)
idx = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="검정고시·KIIP·자격증 등 시험별 연습 문제를 정답과 해설까지 무료로 풀어 보세요.">', idx)
idx = idx.replace("https://www.haruhangwon.kr/free\"", "https://www.haruhangwon.kr/q\"")
open(os.path.join(R, "q.html"), "w", encoding="utf-8").write(idx + f'<main class="in"><section class="hero"><h1>시험별 무료 문제 모음</h1><p class="lead">시험마다 연습 문제를 정답·해설과 함께 무료로 공개했어요.</p></section><ul style="line-height:2.1">{li}</ul></main>' + src[src.index("</main>") + 7:src.index("<script>", src.index("</main>"))] + "</body>\n</html>\n")

# 사이트맵
sm = os.path.join(R, "sitemap.xml"); x = open(sm, encoding="utf-8").read()
add = "".join(f"  <url><loc>https://www.haruhangwon.kr/q/{e}</loc><lastmod>2026-12-20</lastmod></url>\n" for e, _, _ in pages if f"/q/{e}<" not in x)
if "/q<" not in x: add = "  <url><loc>https://www.haruhangwon.kr/q</loc><lastmod>2026-12-20</lastmod></url>\n" + add
x = x.replace("</urlset>", add + "</urlset>"); open(sm, "w", encoding="utf-8").write(x)
print(len(pages), [p[0] for p in pages])
