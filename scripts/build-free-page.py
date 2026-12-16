#!/usr/bin/env python3
"""무료 모의고사 체험 안내 페이지(/free) 만들기. exam/data.json이 바뀌면 다시 실행: python3 scripts/build-free-page.py"""
import json, html, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = json.load(open(os.path.join(R, "exam/data.json"), encoding="utf-8"))
E = html.escape
GROUPS = [
    ("검정고시", "학교 밖 청소년, 다시 공부하는 어른, 어르신", ["ged-high", "ged-mid", "ged-elem"]),
    ("이민·체류", "영주·귀화, 시민권, 한국 운전면허", ["kiip", "us-citizen", "ca-citizen", "drive"]),
    ("미국 진학·취업", "영어 시험을 한국어 해설로", ["ged-us", "act", "nclex"]),
    ("자격증", "직장인·중장년 자격증 필기", ["care", "fire1", "fire2", "survey2", "sonhae", "kor-teach", "haengjeong", "youth3", "tour", "nongpum", "bose", "kita"]),
]
by = {x["id"]: x for x in D}
assert sorted(sum((g[2] for g in GROUPS), [])) == sorted(by), "data.json 시험이 GROUPS에 다 있어야 해요"

def card(x):
    return f'''<div class="card"><b>{E(x["name"])}</b><span class="d">무료: 모의고사 1회 + 교재 첫 단원</span>
<div class="acts"><a class="btn go" href="/trial/{x["id"]}.html?utm_source=free&amp;utm_medium=page" target="_blank" rel="noopener" data-t="{x["id"]}">바로 풀어 보기</a><a class="btn" href="/exam/{x["id"]}">정식판 보기</a></div></div>'''

secs = "".join(f'<section><h2>{E(g)}</h2><p class="gs">{E(s)}</p><div class="grid">{"".join(card(by[i]) for i in ids)}</div></section>' for g, s, ids in GROUPS)
opts = "".join(f'<option value="{x["id"]}">{E(x["name"])}</option>' for g in GROUPS for x in (by[i] for i in g[2]))

page = f'''<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>무료 모의고사 1회 체험 · 검정고시·KIIP·시민권·자격증 | 하루한권</title>
<meta name="description" content="회원가입 없이 모의고사 1회와 교재 첫 단원을 무료로 풀어 보세요. 실제 시험 시간 타이머, 바로 채점, 약한 단원 안내까지 정식판과 같은 화면이에요.">
<meta property="og:title" content="무료 모의고사 1회 체험 · 하루한권 합격플랜">
<meta property="og:description" content="회원가입 없이 모의고사 1회와 교재 첫 단원을 무료로. 시험 22종.">
<meta property="og:url" content="https://www.haruhangwon.kr/free">
<meta property="og:image" content="https://www.haruhangwon.kr/og/home.png">
<link rel="canonical" href="https://www.haruhangwon.kr/free">
<style>
:root{{--bg:#F7F7F4;--card:#fff;--ink:#18202B;--muted:#5C6672;--line:#E0E2DD;--soft:#EFEFEA;--lamp:#F2B84B;--lamp-ink:#1D1606;--accent:#2D4FC4;--ok:#2F7D4F;--f-book:"Gowun Batang",serif;--f-ui:"IBM Plex Sans KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif}}
*{{box-sizing:border-box}}body{{margin:0;background:var(--bg);color:var(--ink);font-family:var(--f-ui);line-height:1.7;word-break:keep-all}}
.in{{max-width:1120px;margin:0 auto;padding:0 16px}}
.hero{{padding:44px 0 8px}}h1{{font-family:var(--f-book);font-size:clamp(28px,4.6vw,44px);margin:0 0 12px;line-height:1.25;text-wrap:balance}}
.lead{{color:var(--muted);margin:0 0 14px;max-width:62ch}}
.pts{{display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none}}.pts li{{background:var(--card);border:1px solid var(--line);border-radius:999px;padding:6px 14px;font-weight:600;font-size:14px}}
h2{{font-size:20px;margin:36px 0 2px}}.gs{{color:var(--muted);margin:0 0 12px;font-size:14px}}
.grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}}
.card{{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:6px}}.card b{{font-size:17px}}.d{{color:var(--muted);font-size:14px}}
.acts{{display:flex;gap:8px;flex-wrap:wrap;margin-top:4px}}
.btn{{display:inline-flex;align-items:center;justify-content:center;border-radius:999px;padding:9px 16px;font-weight:700;font-size:14px;text-decoration:none;border:1.5px solid var(--line);color:inherit;background:var(--card);cursor:pointer;font-family:inherit}}
.btn.go{{background:var(--lamp);color:var(--lamp-ink);border-color:var(--lamp)}}
.how{{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-top:12px;counter-reset:s}}.how div{{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px}}.how div::before{{counter-increment:s;content:counter(s);display:inline-grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--ink);color:var(--bg);font-weight:700;margin:0 8px 6px 0}}
.alert{{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:20px;margin-top:36px}}.alert h2{{margin-top:0}}
.alert form{{display:flex;flex-wrap:wrap;gap:8px;align-items:center}}.alert input[type=email],.alert select{{font:inherit;padding:9px 12px;border:1px solid var(--line);border-radius:10px;background:#fff;color:var(--ink);min-width:200px}}
.alert label.ck{{flex-basis:100%;font-size:13px;color:var(--muted)}}.msg{{font-size:14px;margin:8px 0 0}}
.note{{color:var(--muted);font-size:13px;margin:36px 0;border-top:1px solid var(--line);padding-top:16px}}
:focus-visible{{outline:3px solid var(--accent);outline-offset:3px}}
</style>
<link rel="stylesheet" href="/hdr.css"><link rel="stylesheet" href="/ko.css">
<script src="/a.js" defer></script>
<script src="/hdr.js" defer></script>
<script src="/free-utm.js" defer></script>
</head>
<body>
<header class="hh"><div class="hh-in"><a class="hh-logo" href="/">하루<b>한권</b></a><nav class="hh-nav" aria-label="주요 메뉴"><a href="/exams">합격플랜</a><a href="/#books">전자책</a><a href="/orders" class="hh-more">구매 내역</a><a class="hh-cart" href="/#cart"><span class="t">장바구니</span><span class="hh-c" data-cc>0</span></a></nav></div></header>
<main class="in">
<section class="hero">
<h1>모의고사 1회, 무료로 먼저 풀어 보세요</h1>
<p class="lead">사기 전에 직접 풀어 보고 결정하세요. 시험 22종 모두 모의고사 1회와 교재 첫 단원을 무료로 드려요. 정식판과 같은 화면이라 타이머, 채점, 약한 단원 안내를 그대로 써 볼 수 있어요.</p>
<ul class="pts"><li>회원가입 없음</li><li>체험에 이메일 필요 없음</li><li>설치 없음</li><li>휴대폰·컴퓨터 모두 가능</li></ul>
</section>
<section><h2>이렇게 해요</h2><div class="how"><div><b>시험을 골라요</b><br>아래에서 준비하는 시험의 "바로 풀어 보기"를 눌러요.</div><div><b>실전처럼 풀어요</b><br>실제 시험 시간에 맞춘 타이머로 1회를 풀어요.</div><div><b>바로 채점돼요</b><br>점수, 합격선, 약한 단원을 바로 보여 줘요.</div><div><b>마음에 들면 정식판</b><br>모의고사 10회와 교재 전체가 들어 있어요. 안 사도 괜찮아요.</div></div></section>
{secs}
<section class="alert" id="alert"><h2>시험 일정 알림 받기 (선택)</h2><p class="gs">접수 시작이나 시험 30일 전처럼 꼭 필요한 때만, 시험마다 최대 2번 보내요. 체험은 신청 없이도 할 수 있어요.</p>
<form id="lf"><select id="lx" required aria-label="시험"><option value="">시험 고르기</option>{opts}</select><input id="le" type="email" required placeholder="이메일" aria-label="이메일" autocomplete="email"><button class="btn go" type="submit">알림 신청</button>
<label class="ck"><input type="checkbox" id="lok" required> [선택] 시험 일정 알림을 위해 이메일과 시험 이름을 1년 동안 보관하는 데 동의해요. 언제든 삭제를 요청할 수 있어요. <a href="/privacy#lead">자세히</a></label></form><p class="msg" id="lm" role="status"></p></section>
<p class="note">체험판과 정식판의 문제는 각 시험의 공개된 출제 범위에 맞춰 새로 만든 연습 문제예요. 실제 기출 문제가 아니고, 시험 주관 기관과 관계가 없으며, 합격을 보장하지 않아요. 아이폰·아이패드의 파일 앱에서는 체험판이 열리지 않을 수 있어요. 사파리로 이 페이지에서 바로 눌러 주세요.</p>
</main>
<footer class="hf"><div class="hf-in"><div><b>하루한권</b><br>상호 하루한권 · 대표 황대식<br>사업자등록번호 693-63-00898 <a href="https://www.ftc.go.kr/bizCommPop.do?wrkr_no=6936300898" target="_blank" rel="noopener">사업자정보확인</a><br>통신판매업신고 제2026-인천연수구-2991호<br><!--BIZ_ADDR-->주소 인천광역시 연수구 센트럴로 194<!--/BIZ_ADDR--><br>고객센터 <!--BIZ_CS--><a href="mailto:haruhangwon1@gmail.com">haruhangwon1@gmail.com</a><!--/BIZ_CS--></div><div><b>환불 안내</b><br>내려받기 전이면 결제일부터 7일 안에 전액 환불됩니다. 내려받은 뒤에는 전자상거래법 제17조 제2항에 따라 청약철회가 제한됩니다. 파일에 문제가 있으면 교환 또는 환불해 드립니다.</div><div class="hf-l">© 2026 하루한권 · <a href="/terms">이용약관</a> · <a href="/privacy"><b>개인정보처리방침</b></a> · <a href="/terms#refund">환불정책</a></div></div></footer>
<script>
document.addEventListener("click",function(e){{var a=e.target.closest&&e.target.closest("[data-t]");if(a&&window.hrTrack)try{{hrTrack("trial",{{items:["x-"+a.dataset.t]}})}}catch(x){{}}}});
document.getElementById("lf").onsubmit=function(e){{e.preventDefault();var m=document.getElementById("lm"),b=this.querySelector("button");b.disabled=true;m.textContent="신청하는 중…";
fetch("/api/a",{{method:"POST",body:JSON.stringify({{t:"lead",em:document.getElementById("le").value.trim(),x:document.getElementById("lx").value,ok:document.getElementById("lok").checked?1:0}})}}).then(function(r){{return r.json()}})
.then(function(j){{if(j&&j.ok){{m.textContent="신청됐어요. 알림은 이 이메일로 보내 드려요.";document.getElementById("lf").hidden=true;try{{hrTrack&&hrTrack("lead")}}catch(x){{}}}}else{{m.textContent="신청이 안 됐어요. 이메일을 확인하고 다시 해 주세요.";b.disabled=false}}}})
.catch(function(){{m.textContent="지금은 신청이 안 돼요. 잠시 뒤 다시 해 주세요.";b.disabled=false}})}};
</script>
</body>
</html>
'''
open(os.path.join(R, "free.html"), "w", encoding="utf-8").write(page)
print("free.html")
