/* 자동 생성: node scripts/build-seo.cjs (books.js를 고치면 다시 실행). 결제 완료·구매 내역 화면 전용 경량 책 정보 */
const BOOKS = [{"id":"yt-long","cat":"SNS 수익화","title":"얼굴 없이 AI로 만드는 유튜브 정보채널","sub":"주제 고르기부터 대본·AI 음성·편집, 수익 창출 조건과 저작권까지","price":17900,"pages":70,"cover":{"lines":["얼굴 없이","AI로 만드는","정보채널"],"hook":"롱폼 유튜브, 하루 1시간 제작법","bg":"#0F0F14","ink":"#FFFFFF","ac":"#FF4D4D","motif":"play","layout":"top","mark":"롱폼"}},{"id":"place-top","cat":"창업","title":"손님이 지도에서 먼저 찾는 가게","sub":"등록·사진·리뷰·소식·예약까지, 사장님이 직접 하는 네이버 플레이스 관리","price":17900,"pages":71,"cover":{"lines":["손님이 지도에서","먼저 찾는","우리 가게"],"hook":"광고비 전에 플레이스부터","bg":"#EAF7EF","ink":"#0B3B24","ac":"#03A65A","motif":"house","layout":"top","mark":"지도"}},{"id":"cheongyak","cat":"부동산","title":"가점 낮아도 청약 당첨을 노리는 순서","sub":"통장·1순위 조건부터 특별공급·추첨제·무순위, 자금 계획까지","price":14900,"pages":71,"cover":{"lines":["가점 낮아도","청약","당첨 순서"],"hook":"무주택자의 내 집 첫 관문","bg":"#FFF4E6","ink":"#3B1F00","ac":"#E8590C","motif":"house","layout":"top","mark":"당첨"}},{"id":"benefit","cat":"재테크","title":"몰라서 못 받은 지원금 찾기","sub":"근로장려금·청년 월세·교통비 환급·출산 지원까지 내 몫을 신청하는 순서","price":12900,"pages":70,"cover":{"lines":["몰라서","못 받은","지원금 찾기"],"hook":"신청해야 들어오는 돈","bg":"#EEF3FF","ink":"#0B1F4D","ac":"#2F6BFF","motif":"stamp","layout":"top","mark":"신청"}},{"id":"pension","cat":"재테크","title":"국민연금·퇴직금, 더 받는 수령 순서","sub":"조기·연기 수령 계산부터 IRP, 연금소득세, 건강보험료까지 5060 은퇴 소득 설계","price":14900,"pages":70,"cover":{"lines":["국민연금","퇴직금","더 받는 순서"],"hook":"받는 방법이 금액을 바꾼다","bg":"#0E3B2E","ink":"#FFFFFF","ac":"#B8F35B","motif":"growth","layout":"top","mark":"평생"}},{"id":"insure-cut","cat":"재테크","title":"매달 나가는 보험료, 새는 곳 막기","sub":"내 보험 조회부터 중복 보장 찾기, 특약 삭제·감액·해지 판단까지","price":12900,"pages":71,"cover":{"lines":["보험료","새는 곳","막기"],"hook":"더 넣기 전에 먼저 정리하라","bg":"#FFF1F0","ink":"#3A0B0B","ac":"#E03131","motif":"shield","layout":"top"}},{"id":"ai-work","cat":"커리어","title":"퇴근이 빨라지는 직장인 AI 업무 자동화","sub":"보고서·엑셀·메일·회의록을 AI와 나눠 하는 요청 틀과 보안 원칙","price":14900,"pages":71,"cover":{"lines":["퇴근이 빨라지는","직장인 AI","업무 자동화"],"hook":"보고서·엑셀·메일을 AI로 30분에","bg":"#F3F0FF","ink":"#1F1147","ac":"#7048E8","motif":"sparkle","layout":"top"}},{"id":"edit-gig","cat":"부업","title":"숏폼 편집 외주로 첫 의뢰 받기","sub":"무료 도구로 익히는 편집 기본부터 포트폴리오·단가·수정·계약·세금까지","price":15900,"pages":70,"cover":{"lines":["숏폼 편집","외주로","첫 의뢰 받기"],"hook":"편집자가 모자라는 시장","bg":"#1A1B2E","ink":"#FFFFFF","ac":"#FF6B6B","motif":"phone","layout":"top"}},{"id":"global-seller","cat":"온라인 판매","title":"한국 상품 해외에 파는 첫 수출","sub":"쇼피·아마존·큐텐 고르기부터 상품 등록·가격 계산·배송·통관·세금까지","price":17900,"pages":70,"cover":{"lines":["한국 상품","해외에 파는","첫 수출"],"hook":"국내 마켓이 좁다면","bg":"#EAF2FF","ink":"#0A2350","ac":"#1C7ED6","motif":"parcel","layout":"top"}},{"id":"coin-safe","cat":"재테크","title":"코인 사기 전에, 잃지 않는 것부터","sub":"거래소, 보안, 송금부터 사기 유형과 세금까지 처음 시작하는 사람의 안전 입문서","price":12900,"pages":70,"cover":{"lines":["코인 사기 전에","잃지 않는","것부터"],"hook":"수익보다 먼저 지킬 것","bg":"#111418","ink":"#FFFFFF","ac":"#FAB005","motif":"shield","layout":"top"}},{"id":"vibe-coding","cat":"부업","title":"코딩 몰라도 AI로 앱 만들어 파는 바이브코딩","sub":"첫 웹 앱 배포부터 결제·보안·외주와 구독 서비스까지","price":19900,"pages":89,"cover":{"lines":["코딩 몰라도","AI로 앱 만들어","파는 법"],"hook":"말로 만드는 바이브코딩","bg":"#0E1A2B","ink":"#FFFFFF","ac":"#3DDC97","motif":"phone","layout":"top","mark":"AI"}},{"id":"tax-account","cat":"재테크","title":"ISA·연금저축·IRP, 세금 덜 내는 통장 순서","sub":"세액공제 계산부터 계좌별 담을 것·중도 인출·연금 수령 세금까지","price":14900,"pages":77,"cover":{"lines":["세금 덜 내는","통장","순서"],"hook":"ISA · 연금저축 · IRP 한 권 정리","bg":"#FFF8E6","ink":"#3A2600","ac":"#E8A100","motif":"jar","layout":"top","mark":"2026"}},{"id":"gov-fund","cat":"창업","title":"AI로 쓰는 정부지원사업 사업계획서","sub":"공고문 읽기부터 PSST 작성·사업비·발표 평가까지","price":19900,"pages":94,"cover":{"lines":["AI로 쓰는","정부지원사업","사업계획서"],"hook":"빈 화면에서 제출까지","bg":"#EEF3FF","ink":"#0B1F4D","ac":"#2F6BFF","motif":"stamp","layout":"top","mark":"제출"}},{"id":"threads","cat":"부업","title":"팔로워 0에서 시작하는 스레드 수익화","sub":"하루 15분 글쓰기로 사람을 모으고 내 상품·제휴·협찬으로 잇기","price":14900,"pages":97,"cover":{"lines":["팔로워 0에서","스레드","수익화"],"hook":"하루 15분, 글 한 줄부터","bg":"#111111","ink":"#FFFFFF","ac":"#F76707","motif":"bubbles","layout":"top","mark":"90일"}},{"id":"naver-blog","cat":"부업","title":"방문자 10명 블로그가 돈 되기까지","sub":"네이버 블로그 키워드·글쓰기·애드포스트·협찬 원고까지","price":14900,"pages":78,"cover":{"lines":["방문자 10명","블로그가","돈 되기까지"],"hook":"하루 한 글, 100일의 순서","bg":"#EAF7EF","ink":"#0B3B24","ac":"#0CA678","motif":"doc","layout":"top","mark":"발행"}},{"id":"adsense","cat":"부업","title":"애드센스, 거절 메일에서 첫 100달러까지","sub":"티스토리·워드프레스 승인 준비부터 지급·세금까지","price":14900,"pages":70,"cover":{"lines":["애드센스","거절 메일에서","첫 100달러"],"hook":"승인은 출발선일 뿐","bg":"#1B1F3B","ink":"#FFFFFF","ac":"#FFC53D","motif":"growth","layout":"top"}},{"id":"emoticon","cat":"부업","title":"낙서 한 장, 이모티콘 작가 데뷔까지","sub":"캐릭터 기획·제작·제안부터 승인 후 관리까지","price":14900,"pages":76,"cover":{"lines":["낙서 한 장","이모티콘 작가","데뷔까지"],"hook":"그림 실력보다 기획이 먼저다","bg":"#FFF9DB","ink":"#3D2E00","ac":"#F59F00","motif":"smile","layout":"top"}},{"id":"delivery","cat":"부업","title":"퇴근 후 배달 2시간, 진짜 남는 돈","sub":"배달·배송 긱워크 시작부터 보험·세금·안전까지","price":12900,"pages":68,"cover":{"lines":["퇴근 후 배달","2시간","진짜 남는 돈"],"hook":"번 돈 말고 남는 돈을 계산하라","bg":"#E7F5FF","ink":"#0B2545","ac":"#1C7ED6","motif":"bike","layout":"top"}},{"id":"labeling","cat":"부업","title":"집에서 클릭으로 버는 데이터 라벨링","sub":"작업 플랫폼 가입·검수 통과·작업 속도 올리기","price":12900,"pages":69,"cover":{"lines":["집에서 클릭으로","버는","데이터 라벨링"],"hook":"AI를 가르치는 사람이 되는 부업","bg":"#F3F0FF","ink":"#1F1147","ac":"#7048E8","motif":"bbox","layout":"top"}},{"id":"webnovel","cat":"부업","title":"퇴근 후 한 편, 웹소설 작가 되기","sub":"무료 연재·공모전·계약서 읽기까지","price":15900,"pages":70,"cover":{"lines":["퇴근 후 한 편","웹소설","작가 되기"],"hook":"첫 화 5천 자부터 시작하는","bg":"#1A1B2E","ink":"#FFFFFF","ac":"#FF6B6B","motif":"stamp","layout":"top","mark":"연재"}},{"id":"space-rent","cat":"부업","title":"빈 방 하나로 시작하는 공간대여","sub":"파티룸·연습실·스터디룸 입지·비용·규정","price":17900,"pages":68,"cover":{"lines":["빈 방 하나로","시작하는","공간대여"],"hook":"시간을 쪼개 파는 임대 부업","bg":"#FFF0F6","ink":"#3B0A24","ac":"#D6336C","motif":"house","layout":"top","mark":"예약"}},{"id":"unmanned","cat":"부업","title":"무인매장, 차리기 전에 계산기부터","sub":"아이스크림·밀키트·스터디카페 손익과 리스크","price":17900,"pages":68,"cover":{"lines":["무인매장","차리기 전에","계산기부터"],"hook":"사장님이 없어도 비용은 있다","bg":"#EBFBEE","ink":"#0B3B17","ac":"#2F9E44","motif":"kiosk","layout":"top"}},{"id":"online-class","cat":"부업","title":"내 취미, 온라인 클래스로 팔기","sub":"커리큘럼·촬영·플랫폼 입점·수강생 관리","price":15900,"pages":70,"cover":{"lines":["내 취미","온라인 클래스로","팔기"],"hook":"아는 것을 가르치면 상품이 된다","bg":"#FFF4E6","ink":"#3B1F00","ac":"#E8590C","motif":"play","layout":"top"}},{"id":"stock-photo","cat":"부업","title":"찍어 둔 사진이 돈이 되는 스톡 부업","sub":"스톡 사이트 등록·키워드·초상권·세금","price":12900,"pages":71,"cover":{"lines":["찍어 둔 사진이","돈이 되는","스톡 부업"],"hook":"한 번 올리고 여러 번 판다","bg":"#0B2027","ink":"#FFFFFF","ac":"#3BC9DB","motif":"camera","layout":"top"}},{"id":"ai-side","cat":"부업","title":"AI 부업, 광고 말고 진짜로 해보기","sub":"생성형 AI로 하는 글·이미지·영상 일감 7가지와 저작권","price":14900,"pages":69,"cover":{"lines":["AI 부업","광고 말고","진짜로 해보기"],"hook":"자동 수익은 없다, 일감은 있다","bg":"#F8F9FA","ink":"#141517","ac":"#5F3DC4","motif":"sparkle","layout":"top"}},{"id":"reviewer","cat":"부업","title":"체험단 선정 메일이 오는 계정 만들기","sub":"블로그·인스타 체험단 신청부터 광고 표기 규칙까지","price":12900,"pages":68,"cover":{"lines":["체험단 선정","메일이 오는","계정 만들기"],"hook":"공짜는 없다, 기준은 있다","bg":"#FFF5F5","ink":"#3B0B0B","ac":"#F03E3E","motif":"stars","layout":"top"}},{"id":"debt-cut","cat":"재테크","title":"빚 3천만 원, 이자부터 끊어내는 상환 순서","sub":"카드론·마이너스통장·대환대출 정리법","price":14900,"pages":71,"cover":{"lines":["빚 3천만 원","이자부터 끊는","상환 순서"],"hook":"갚는 순서만 바꿔도 이자가 줄어든다","bg":"#FFF1F0","ink":"#3A0B0B","ac":"#E03131","motif":"stamp","layout":"top","mark":"완납"}},{"id":"year-end","cat":"재테크","title":"연말정산, 토해내는 사람 돌려받는 사람","sub":"직장인이 놓치는 공제 30가지 점검","price":12900,"pages":69,"cover":{"lines":["연말정산","토해낼까","돌려받을까"],"hook":"13월의 월급은 준비한 사람 몫","bg":"#EDF7FF","ink":"#0B2545","ac":"#1971C2","motif":"stamp","layout":"top","mark":"환급"}},{"id":"jeonse","cat":"부동산","title":"전세 보증금, 이 서류 안 보면 날린다","sub":"계약 전·중·후 보증금 지키는 체크리스트","price":14900,"pages":73,"cover":{"lines":["전세 보증금","이 서류","안 보면 날린다"],"hook":"도장 찍기 전 30분이 수천만 원","bg":"#F4F1EA","ink":"#2A2116","ac":"#C2410C","motif":"house","layout":"top","mark":"보증금"}},{"id":"salary-up","cat":"커리어","title":"연봉, 말 한마디 차이로 달라진다","sub":"연봉 협상·이직 처우 협의 실전 대본","price":14900,"pages":71,"cover":{"lines":["연봉,","말 한마디 차이로","달라진다"],"hook":"가만히 있으면 아무도 안 올려 준다","bg":"#1B1F3B","ink":"#FFFFFF","ac":"#FFC94A","motif":"bubbles","layout":"top"}},{"id":"resell","cat":"부업","title":"집 안에 잠든 돈 100만 원 꺼내기","sub":"중고거래 시세·사진·가격·안전거래 실전","price":12900,"pages":67,"cover":{"lines":["집 안에 잠든 돈","100만 원","꺼내기"],"hook":"안 쓰는 물건은 현금이다","bg":"#FFF7E6","ink":"#3B2300","ac":"#F76707","motif":"tag","layout":"top"}},{"id":"us-etf","cat":"재테크","title":"월 30만 원 미국 ETF, 10년 뒤 계산서","sub":"S&P500·나스닥100 적립식 투자 첫걸음","price":14900,"pages":84,"cover":{"lines":["월 30만 원","미국 ETF","10년 뒤 계산서"],"hook":"매달 사 모으면 어떻게 될까","bg":"#EAF6EF","ink":"#0B3320","ac":"#2B8A3E","motif":"growth","layout":"top","mark":"10년"}},{"id":"auction","cat":"부동산","title":"시세보다 싸게? 법원 경매 첫 입찰","sub":"권리분석·입찰표·명도까지 직장인 입문","price":17900,"pages":72,"cover":{"lines":["시세보다 싸게?","법원 경매","첫 입찰"],"hook":"모르고 들어가면 비싸게 산다","bg":"#0F1E2E","ink":"#FFFFFF","ac":"#FAB005","motif":"house","layout":"top","mark":"입찰"}},{"id":"quit-money","cat":"재테크","title":"퇴사 전에 안 챙기면 사라지는 돈","sub":"퇴직금·실업급여·연차수당·건강보험 정리","price":12900,"pages":69,"cover":{"lines":["퇴사 전에","안 챙기면","사라지는 돈"],"hook":"사직서 내기 전에 먼저 읽기","bg":"#F3F0FF","ink":"#22124A","ac":"#7048E8","motif":"clock","layout":"bottom"}},{"id":"kid-gift","cat":"재테크","title":"아이 통장에 2천만 원, 증여세 0원으로","sub":"미성년 자녀 증여 신고와 장기 투자 계획","price":12900,"pages":69,"cover":{"lines":["아이 통장에","2천만 원","증여세 0원으로"],"hook":"증여는 신고까지 해야 끝난다","bg":"#FFF9DB","ink":"#2E2400","ac":"#E67700","motif":"stamp","layout":"top","mark":"0원"}},{"id":"scam-guard","cat":"재테크","title":"리딩방에 돈 보내기 전에 읽는 책","sub":"투자 사기 수법 12가지와 피해 대처법","price":9900,"pages":71,"cover":{"lines":["리딩방에","돈 보내기 전에","읽는 책"],"hook":"고수익 보장은 없다","bg":"#111418","ink":"#FFFFFF","ac":"#FF6B6B","motif":"shield","layout":"top"}},{"id":"buy-agent","cat":"부업","title":"직장인 해외구매대행 첫 판매","sub":"상품 찾기부터 통관·세금·지식재산권까지","price":19900,"pages":75,"cover":{"lines":["직장인","해외구매대행","첫 판매"],"hook":"재고 없이 퇴근 후 시작하는","bg":"#FFF4E0","ink":"#2B1A05","ac":"#E8590C","motif":"parcel","layout":"top"}},{"id":"partners","cat":"부업","title":"블로그로 시작하는 쿠팡 파트너스","sub":"글 한 편 30분, 제휴 수익 첫 정산까지","price":17900,"pages":76,"cover":{"lines":["블로그로 시작하는","쿠팡 파트너스"],"hook":"링크 하나로 시작하는 제휴 부업","bg":"#E8F7F0","ink":"#0B3B2C","ac":"#00A86B","motif":"link","layout":"top"}},{"id":"template","cat":"부업","title":"디자인 템플릿 판매 부업 첫걸음","sub":"템플릿 플랫폼 기여자 등록부터 첫 정산까지","price":15900,"pages":67,"cover":{"lines":["디자인 템플릿","판매 부업","첫걸음"],"hook":"한 번 만들어 여러 번 팔기","bg":"#F1EDFF","ink":"#24124F","ac":"#7048E8","motif":"tiles","layout":"top"}},{"id":"market-seller","cat":"온라인 판매","title":"오픈마켓 셀러 첫 매출 30일","sub":"입점·상품 등록·주문 처리·정산까지 따라 하기","price":17900,"pages":64,"cover":{"lines":["오픈마켓 셀러","첫 매출 30일"],"hook":"사업자등록부터 첫 주문까지","bg":"#EAF2FF","ink":"#0A2350","ac":"#F03E3E","motif":"boxes","layout":"top"}},{"id":"talent","cat":"부업","title":"내 재능으로 첫 의뢰 받기","sub":"재능 마켓 서비스 등록부터 단골 만들기까지","price":15900,"pages":64,"cover":{"lines":["내 재능으로","첫 의뢰 받기"],"hook":"디자인·글쓰기·번역·엑셀 무엇이든","bg":"#1F1B2E","ink":"#FFFFFF","ac":"#FFD43B","motif":"bubbles","layout":"top"}},{"id":"jjan","cat":"재테크","title":"한 달 30만 원 아끼는 짠테크 루틴","sub":"고정비·식비·교통비·지원금 찾기 실전편","price":9900,"pages":56,"cover":{"lines":["한 달 30만 원","아끼는","짠테크 루틴"],"hook":"덜 쓰는 것도 버는 것","bg":"#FFF9DB","ink":"#3D2E00","ac":"#F08C00","motif":"jar","layout":"top"}},{"id":"ipo","cat":"재테크","title":"공모주 청약 첫걸음","sub":"계좌 준비부터 상장일 매도 원칙까지","price":9900,"pages":43,"cover":{"lines":["공모주 청약","첫걸음"],"hook":"청약 일정표 보는 법부터","bg":"#0B1F3A","ink":"#FFFFFF","ac":"#4DABF7","motif":"chart","layout":"top"}},{"id":"shorts","cat":"SNS 수익화","title":"유튜브 쇼츠로 부업 시작하기","sub":"기획·촬영·편집부터 수익 조건까지","price":17900,"pages":72,"cover":{"lines":["유튜브 쇼츠로","부업","시작하기"],"hook":"얼굴 없이, 휴대폰 하나로","bg":"#FFF0F0","ink":"#3B0A0A","ac":"#E03131","motif":"phone","layout":"top"}},{"id":"dividend","cat":"재테크","title":"배당으로 받는 월 10만 원","sub":"배당주·배당 ETF로 짜는 현금 흐름 계획","price":12900,"pages":48,"cover":{"lines":["배당으로 받는","월 10만 원"],"hook":"매달 들어오는 돈을 설계하기","bg":"#E6FCF5","ink":"#073B30","ac":"#0CA678","motif":"coins12","layout":"top"}},{"id":"side-tax","cat":"부업","title":"부업 세금 한 권 정리","sub":"사업자등록·종합소득세·건강보험까지","price":12900,"pages":55,"cover":{"lines":["부업 세금","한 권 정리"],"hook":"5월이 무섭지 않은 부업러","bg":"#F8F9FA","ink":"#212529","ac":"#1C7ED6","motif":"receipt","layout":"top"}},{"id":"job-pass","cat":"취업","title":"신입 합격 자소서·면접 템플릿북","sub":"문항별 템플릿과 기출 질문 60개로 끝내는 서류·면접","price":19900,"pages":91,"cover":{"lines":["신입 합격","자소서·면접","템플릿북"],"hook":"쓰는 순서부터 답하는 순서까지","bg":"#EAF0FF","ink":"#14244F","ac":"#E2483D","motif":"doc","layout":"top"}},{"id":"ebook-7days","cat":"지식창업","title":"7일 만에 전자책 써서 첫 판매하기","sub":"주제 찾기부터 크몽 등록·상세페이지까지","price":17900,"pages":69,"cover":{"lines":["7일 만에","전자책 써서","첫 판매하기"],"hook":"하루 2시간, 일주일 완성 계획표","bg":"#14213D","ink":"#FFFFFF","ac":"#FCA311","motif":"calendar7","layout":"top"}},{"id":"insta-gonggu","cat":"SNS 수익화","title":"팔로워 3천으로 시작하는 인스타 공동구매","sub":"제안서·마진표·계약 체크리스트 수록","price":15900,"pages":59,"cover":{"lines":["팔로워 3천으로","시작하는","인스타 공동구매"],"hook":"큰 계정 아니어도 됩니다","bg":"#FFE9E3","ink":"#3A1020","ac":"#E1306C","motif":"grid9","layout":"top"}},{"id":"first-100m","cat":"재테크","title":"사회초년생 첫 1억 로드맵","sub":"월급으로 짜는 5년 저축·투자 계획","price":12900,"pages":50,"cover":{"lines":["사회초년생","첫 1억","로드맵"],"hook":"5년 뒤 통장을 미리 설계하기","bg":"#0E3B2E","ink":"#FFFFFF","ac":"#B8F35B","motif":"road","layout":"top"}},{"id":"gym-90","cat":"건강","title":"헬스장 첫 90일 몸 만들기","sub":"주 3회 전신 루틴과 단백질 식단표","price":12900,"pages":58,"cover":{"lines":["헬스장 첫 90일","몸 만들기"],"hook":"PT 없이 혼자 시작하는","bg":"#F4F1EC","ink":"#1E1E24","ac":"#FF5A1F","motif":"barbell","layout":"top"}},{"id":"us-earn","cat":"주식","title":"실적 발표 72시간, 미국주식 매매 지도와 숨은 규칙 22가지","sub":"발표일이 흘리는 신호, 옵션이 매긴 변동 폭, 갭 이후 네 갈래 시나리오까지 실적 시즌을 숫자로 읽는 법","price":2000000,"pages":147,"cover":{"lines":["실적 발표","72시간"],"hook":"좋은 실적에 왜 빠질까","bg":"#F3EEFF","ink":"#2E1065","ac":"#7C3AED","motif":"chart","layout":"top","mark":"72시간"}},{"id":"us-surge","cat":"주식","title":"미국주식 급등 직전 신호 7가지와 실전 검색식","sub":"거래량·차트·공시에 먼저 남는 흔적과 검색식 30개, 진입·손절·퇴장 규칙","price":75000,"pages":204,"cover":{"lines":["미국주식","급등 직전","신호 7가지"],"hook":"뉴스보다 먼저 오는 흔적","bg":"#0E1726","ink":"#FFFFFF","ac":"#22C55E","motif":"chart","layout":"top","mark":"7신호"}},{"id":"us-swing","cat":"주식","title":"퇴근 후 15분 미국주식 스윙 셋업 5가지와 검색식 20개","sub":"퇴근 후 15분으로 고르고, 장중엔 안 보는 미국주식 스윙 매매 규칙","price":49000,"pages":161,"cover":{"lines":["퇴근 후 15분","미국주식","스윙 셋업"],"hook":"장중엔 안 봐도 되는 매매","bg":"#EAF1FF","ink":"#0B1F4D","ac":"#2F6BFF","motif":"chart","layout":"top","mark":"15분"}},{"id":"us-value","cat":"주식","title":"재무제표 1장으로 고르는 미국 가치주, ROIC와 DCF 실전","sub":"10-K에서 숫자 몇 개만 꺼내 ROIC·DCF로 적정가를 직접 계산하는 법","price":49000,"pages":165,"cover":{"lines":["재무제표 1장","미국 가치주","고르기"],"hook":"ROIC와 DCF를 손으로","bg":"#F4EFE6","ink":"#2B1D0E","ac":"#B7791F","motif":"chart","layout":"top","mark":"DCF"}},{"id":"us-divmonth","cat":"주식","title":"매달 월급처럼 받는 미국 배당 성장주 월배당 설계","sub":"배당률 7%가 12년 뒤 3.5%에 지는 이유와 세 바구니 배당 달력, 삭감 전 7단계 신호","price":129000,"pages":207,"cover":{"lines":["매달 월급처럼","미국 배당","성장주"],"hook":"배당률만 보고 사면 12년 뒤 진다","bg":"#1F1300","ink":"#FFFFFF","ac":"#F59F00","motif":"growth","layout":"top","mark":"월배당"}},{"id":"kr-surge","cat":"주식","title":"급등주 선취매 신호 6가지와 조건검색식 25개","sub":"급등 전 흔적 6가지와 증권사 조건검색식 25개, 사기 전에 정하는 매매 규칙","price":49000,"pages":154,"cover":{"lines":["급등주","선취매","신호 6가지"],"hook":"오르기 전에 남는 흔적","bg":"#1A0F12","ink":"#FFFFFF","ac":"#F03E3E","motif":"chart","layout":"top","mark":"25식"}},{"id":"scalp-chart","cat":"주식","title":"1분봉 5분봉 단타 차트 패턴 20가지와 손절 수량 규칙","sub":"1분봉·5분봉 차트 패턴 20가지와 손절 폭으로 정하는 매수 수량","price":49000,"pages":154,"cover":{"lines":["1분봉 5분봉","단타 패턴","20가지"],"hook":"손절 먼저 정하는 단타","bg":"#FFF4E6","ink":"#3B1F00","ac":"#E8590C","motif":"chart","layout":"top","mark":"단타"}},{"id":"signal-3","cat":"주식","title":"보조지표 3개로 읽는 매수 매도 시그널과 수식","sub":"역할이 다른 지표 3개로 매수·매도 시그널을 읽고 수식으로 옮기는 법","price":49000,"pages":150,"cover":{"lines":["보조지표 3개","매수 매도","시그널"],"hook":"지표는 적게, 규칙은 분명하게","bg":"#EEF7F1","ink":"#0B3320","ac":"#2B8A3E","motif":"chart","layout":"top","mark":"3지표"}},{"id":"lev-etf","cat":"주식","title":"레버리지 ETF 분할매수, 41년 데이터의 경고","sub":"TQQQ·SOXL을 사기 전에 알아야 할 변동성 잠식, 조달 비용, 40분할 소진 확률과 깨지지 않는 비중 규칙","price":299000,"pages":183,"cover":{"lines":["레버리지 ETF","분할매수,","41년 데이터"],"hook":"지수는 +1.9%, 3배는 −18%","bg":"#140A26","ink":"#FFFFFF","ac":"#F5B700","motif":"growth","layout":"top","mark":"3배"}}];
const won = n => n.toLocaleString("ko-KR") + "원";
const off = b => b.was ? Math.round((1 - b.price / b.was) * 100) : 0;

/* ---------- 표지: 1600x2560 SVG ---------- */
function coverMotif(m, c) {
  const A = c.ac, I = c.ink;
  switch (m) {
    case "doc": { // 이력서 종이 + 합격 도장
      let s = `<g transform="rotate(-6 800 1900)"><rect x="330" y="1520" width="860" height="820" rx="20" fill="${I}"/>`;
      s += `<rect x="410" y="1600" width="170" height="210" rx="10" fill="${c.bg}" opacity=".25"/>`;
      for (let i = 0; i < 3; i++) s += `<rect x="620" y="${1620 + i * 64}" width="${[460, 380, 300][i]}" height="26" rx="13" fill="${c.bg}" opacity=".35"/>`;
      for (let i = 0; i < 6; i++) s += `<rect x="410" y="${1880 + i * 66}" width="${[700, 640, 680, 560, 660, 420][i]}" height="22" rx="11" fill="${c.bg}" opacity=".2"/>`;
      return s + `</g><g transform="rotate(14 1150 2120)"><circle cx="1150" cy="2120" r="190" fill="none" stroke="${A}" stroke-width="22"/><circle cx="1150" cy="2120" r="150" fill="none" stroke="${A}" stroke-width="6"/><text x="1150" y="2170" text-anchor="middle" font-family="Black Han Sans, Do Hyeon, sans-serif" font-size="140" fill="${A}">합격</text></g>`;
    }
    case "calendar7": { // 7일 달력, 마지막 날에 책
      let s = "";
      for (let i = 0; i < 7; i++) { const x = 170 + (i % 4) * 330, y = 1560 + Math.floor(i / 4) * 360, last = i === 6;
        s += `<rect x="${x}" y="${y}" width="290" height="320" rx="24" fill="${last ? A : I}" opacity="${last ? 1 : 0.14 + i * 0.07}"/><text x="${x + 32}" y="${y + 92}" font-family="Black Han Sans, Do Hyeon, sans-serif" font-size="86" fill="${last ? c.bg : I}" opacity="${last ? 1 : 0.9}">D${i + 1}</text>`;
        if (last) s += `<g transform="translate(${x + 80} ${y + 140})"><path d="M0 20 Q65 -10 130 20 V150 Q65 120 0 150Z" fill="${c.bg}"/><path d="M0 20 Q-65 -10 -130 20 V150 Q-65 120 0 150Z" fill="${c.bg}" opacity=".7" transform="translate(130 0) scale(-1 1) translate(-130 0)"/></g>`;
        else s += `<path d="M${x + 60} ${y + 210} l40 40 l90 -90" stroke="${c.bg}" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>`; }
      return s;
    }
    case "grid9": { // 인스타 3x3 피드 + 하트
      let s = ""; const cols = [I, A, I, A, I, I, I, A, I];
      for (let i = 0; i < 9; i++) { const x = 160 + (i % 3) * 300, y = 1500 + Math.floor(i / 3) * 280; s += `<rect x="${x}" y="${y}" width="280" height="260" rx="18" fill="${cols[i]}" opacity="${cols[i] === A ? 1 : 0.18 + (i % 4) * 0.08}"/>`; }
      return s + `<g transform="translate(1250 1700)"><path d="M0 70 C -140 -10, -80 -120, 0 -45 C 80 -120, 140 -10, 0 70Z" fill="${A}" transform="scale(1.3)"/></g><text x="1250" y="1930" text-anchor="middle" font-family="IBM Plex Sans KR, sans-serif" font-weight="700" font-size="64" fill="${I}">+3,000</text>`;
    }
    case "road": { // 5년 길과 깃발 5개
      let s = `<path d="M160 2270 C 480 2270, 420 2020, 740 2000 S 1060 1800, 1300 1690" stroke="${I}" stroke-width="16" fill="none" opacity=".35" stroke-dasharray="4 30" stroke-linecap="round"/>`;
      const pts = [[220, 2250], [500, 2140], [770, 2000], [1020, 1850], [1260, 1680]];
      pts.forEach(([x, y], i) => { const last = i === 4; s += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y - (last ? 300 : 200)}" stroke="${I}" stroke-width="12" stroke-linecap="round"/><path d="M${x} ${y - (last ? 300 : 200)} h${last ? 200 : 120} l-36 ${last ? 50 : 34} l36 ${last ? 50 : 34} h-${last ? 200 : 120}z" fill="${last ? A : I}" opacity="${last ? 1 : 0.3 + i * 0.12}"/><text x="${x}" y="${y + 80}" text-anchor="middle" font-family="IBM Plex Sans KR, sans-serif" font-weight="700" font-size="54" fill="${I}" opacity=".8">${i + 1}년</text>`; });
      return s + `<text x="1225" y="1500" font-family="Black Han Sans, Do Hyeon, sans-serif" font-size="110" fill="${A}" text-anchor="end">1억</text>`;
    }
    case "barbell": { // 바벨 + 90일 눈금
      let s = `<rect x="160" y="1683" width="1280" height="40" rx="20" fill="${I}"/>`;
      [[290, 460, A], [390, 360, I], [1310, 460, A], [1210, 360, I]].forEach(([x, h, col]) => { s += `<rect x="${x - 44}" y="${1703 - h / 2}" width="88" height="${h}" rx="20" fill="${col}"/>`; });
      for (let i = 0; i < 90; i++) { const x = 170 + i * 14.2; s += `<rect x="${x}" y="${2140 - (i % 10 === 9 ? 70 : 40)}" width="7" height="${i % 10 === 9 ? 70 : 40}" rx="3.5" fill="${i < 30 ? A : I}" opacity="${i < 30 ? 1 : 0.3}"/>`; }
      return s + `<text x="170" y="2230" font-family="IBM Plex Sans KR, sans-serif" font-weight="700" font-size="52" fill="${A}">1일</text><text x="1440" y="2230" text-anchor="end" font-family="IBM Plex Sans KR, sans-serif" font-weight="700" font-size="52" fill="${I}" opacity=".7">90일</text>`;
    }
    case "steps": { // 매달 쌓이는 적립: 12개월 계단
      let s = "";
      for (let i = 0; i < 12; i++) { const h = 120 + i * 52; s += `<rect x="${200 + i * 100}" y="${2260 - h}" width="72" height="${h}" rx="6" fill="${i === 11 ? A : I}" opacity="${i === 11 ? 1 : 0.16 + i * 0.05}"/>`; }
      return s + `<path d="M236 2120 L1336 1600" stroke="${A}" stroke-width="10" stroke-linecap="round" stroke-dasharray="2 26"/><circle cx="1336" cy="1600" r="26" fill="${A}"/>`;
    }
    case "clock": { // 2시간 = 시계의 60도
      const cx = 800, cy = 700, r = 420, a = (deg) => [cx + r * Math.sin(deg * Math.PI / 180), cy - r * Math.cos(deg * Math.PI / 180)];
      const [x1, y1] = a(180), [x2, y2] = a(240); // 6시~8시
      let t = ""; for (let i = 0; i < 12; i++) { const [x, y] = [cx + (r - 50) * Math.sin(i * Math.PI / 6), cy - (r - 50) * Math.cos(i * Math.PI / 6)]; t += `<circle cx="${x}" cy="${y}" r="${i % 3 ? 9 : 16}" fill="${I}"/>`; }
      return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${I}" stroke-width="14"/><path d="M${cx} ${cy} L${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2} Z" fill="${A}"/>${t}<line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="${I}" stroke-width="18" stroke-linecap="round"/><line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy + 240}" stroke="${I}" stroke-width="26" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="30" fill="${I}"/>`;
    }
    case "bubbles": { // 질문과 답이 오가는 대화
      const rows = [[220, 1640, 700, "q"], [560, 1800, 820, "a"], [220, 1960, 520, "q"], [380, 2120, 1000, "a2"]];
      return rows.map(([x, y, w, k]) => `<rect x="${x}" y="${y}" width="${w}" height="120" rx="60" fill="${k === "a2" ? A : I}" opacity="${k === "q" ? 0.22 : k === "a" ? 0.5 : 1}"/>`).join("") +
        `<rect x="${430}" y="${2168}" width="380" height="24" rx="12" fill="${c.bg}" opacity=".55"/><rect x="${850}" y="${2168}" width="220" height="24" rx="12" fill="${c.bg}" opacity=".55"/>`;
    }
    case "sunrise": { // 30분 = 지평선 위 30개 눈금
      let s = `<circle cx="800" cy="900" r="330" fill="${A}"/><rect x="0" y="900" width="1600" height="420" fill="${c.bg}"/>`;
      for (let i = 0; i <= 30; i++) { const ang = Math.PI * (i / 30); const x1 = 800 - Math.cos(ang) * 400, y1 = 900 - Math.sin(ang) * 400, x2 = 800 - Math.cos(ang) * (i % 5 ? 450 : 500), y2 = 900 - Math.sin(ang) * (i % 5 ? 450 : 500); s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${I}" stroke-width="${i % 5 ? 8 : 14}" stroke-linecap="round"/>`; }
      for (let i = 0; i < 5; i++) s += `<rect x="${200 + i * 60}" y="${940 + i * 56}" width="${1200 - i * 120}" height="14" rx="7" fill="${I}" opacity="${0.5 - i * 0.08}"/>`;
      return s;
    }
    case "tag": { // 가격표
      return `<g transform="rotate(-12 900 1900)"><path d="M520 1640 H1240 a40 40 0 0 1 40 40 V2120 a40 40 0 0 1 -40 40 H520 L320 1900 Z" fill="${A}"/><circle cx="470" cy="1900" r="40" fill="${c.bg}"/><text x="610" y="1975" font-family="IBM Plex Sans KR, sans-serif" font-weight="700" font-size="200" fill="${c.bg}">₩</text><rect x="940" y="1810" width="240" height="30" rx="15" fill="${c.bg}" opacity=".7"/><rect x="940" y="1880" width="170" height="30" rx="15" fill="${c.bg}" opacity=".45"/><rect x="940" y="1950" width="200" height="30" rx="15" fill="${c.bg}" opacity=".45"/></g><path d="M470 1900 C 360 1700, 260 1640, 200 1560" stroke="${I}" stroke-width="10" fill="none" stroke-linecap="round" opacity=".5"/>`;
    }
    case "accounts": { // 통장 4개
      const n = [["생활비", 0.95], ["비상금", 0.7], ["저축", 0.5], ["투자", 0.35]];
      return n.map(([t, o], i) => `<g transform="translate(${160 + i * 60} ${1640 + i * 160})"><rect width="${1120 - i * 60}" height="130" rx="24" fill="${i === 1 ? A : I}" opacity="${i === 1 ? 1 : o * 0.4}"/><text x="48" y="88" font-family="IBM Plex Sans KR, sans-serif" font-weight="700" font-size="60" fill="${i === 1 ? c.bg : I}">${t}</text></g>`).join("");
    }
    case "stickers": { // 칼선이 있는 스티커
      const st = [[430, 1820, 230, A, "star"], [1080, 1700, 190, I, "circle"], [900, 2140, 170, A, "heart"], [300, 2130, 100, I, "circle"]];
      const shape = (k, r) => k === "circle" ? `<circle r="${r}"/>` : k === "heart" ? `<path d="M0 ${r * 0.8} C ${-r * 1.4} ${-r * 0.1}, ${-r * 0.6} ${-r * 1.1}, 0 ${-r * 0.35} C ${r * 0.6} ${-r * 1.1}, ${r * 1.4} ${-r * 0.1}, 0 ${r * 0.8}Z"/>` : (() => { let p = ""; for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * 0.48 : r, a = Math.PI / 5 * i - Math.PI / 2; p += (i ? "L" : "M") + (Math.cos(a) * rr).toFixed(1) + " " + (Math.sin(a) * rr).toFixed(1); } return `<path d="${p}Z" stroke-linejoin="round"/>`; })();
      return st.map(([x, y, r, col, k], i) => `<g transform="translate(${x} ${y}) rotate(${[-10, 8, -6, 14][i]})"><g fill="#FFFFFF" stroke="#FFFFFF" stroke-width="44" stroke-linejoin="round">${shape(k, r)}</g><g fill="none" stroke="${I}" stroke-width="5" stroke-dasharray="14 12" opacity=".5" transform="scale(1.16)">${shape(k, r)}</g><g fill="${col}">${shape(k, r)}</g></g>`).join("");
    }
    case "parcel": { // 상자 + 비행 경로
      let s = `<path d="M200 1640 C 520 1520, 900 1520, 1300 1640" stroke="${I}" stroke-width="10" fill="none" stroke-dasharray="4 28" stroke-linecap="round" opacity=".5"/><circle cx="200" cy="1640" r="22" fill="${I}" opacity=".5"/>`;
      s += `<g transform="translate(1300 1640) rotate(20)"><path d="M-60 0 L60 0 M0 -50 L30 0 L0 50" stroke="${A}" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
      s += `<path d="M420 1900 L800 1760 L1180 1900 L800 2040 Z" fill="${A}"/><path d="M420 1900 L800 2040 V2330 L420 2190 Z" fill="${I}" opacity=".85"/><path d="M1180 1900 L800 2040 V2330 L1180 2190 Z" fill="${I}" opacity=".55"/><path d="M610 1830 L990 1970 V2070" stroke="${c.bg}" stroke-width="22" fill="none" opacity=".8"/>`;
      return s;
    }
    case "link": { // 연결된 고리 + 동전
      let s = "";
      [[300, 1820], [620, 1820], [940, 1820]].forEach(([x, y], i) => { s += `<rect x="${x}" y="${y}" width="380" height="200" rx="100" fill="none" stroke="${i === 1 ? A : I}" stroke-width="44" opacity="${i === 1 ? 1 : 0.8}"/>`; });
      return s + `<circle cx="1240" cy="1560" r="150" fill="${A}"/><text x="1240" y="1622" text-anchor="middle" font-family="IBM Plex Sans KR, sans-serif" font-weight="700" font-size="170" fill="${c.bg}">₩</text><rect x="300" y="2200" width="700" height="26" rx="13" fill="${I}" opacity=".25"/><rect x="300" y="2260" width="480" height="26" rx="13" fill="${I}" opacity=".18"/>`;
    }
    case "tiles": { // 템플릿 카드 모음
      const t = [[160, 1500, 520, 380, A, 1], [720, 1500, 720, 180, I, .25], [720, 1720, 340, 380, I, .55], [1100, 1720, 340, 380, A, .45], [160, 1920, 520, 380, I, .2], [720, 2140, 720, 160, I, .35]];
      return t.map(([x, y, w, h, col, o]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="${col}" opacity="${o}"/>`).join("") + `<rect x="220" y="1560" width="300" height="34" rx="17" fill="${c.bg}" opacity=".85"/><rect x="220" y="1620" width="200" height="24" rx="12" fill="${c.bg}" opacity=".6"/><circle cx="560" cy="1790" r="60" fill="${c.bg}" opacity=".7"/>`;
    }
    case "boxes": { // 쌓인 상자 + 상승 막대
      let s = "";
      [[260, 2010, 400, 300, I, .85], [700, 2010, 400, 300, I, .55], [480, 1700, 400, 300, A, 1]].forEach(([x, y, w, h, col, o]) => { s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${col}" opacity="${o}"/><rect x="${x + w / 2 - 30}" y="${y}" width="60" height="${h * 0.45}" fill="${c.bg}" opacity=".45"/>`; });
      for (let i = 0; i < 4; i++) { const h = 120 + i * 110; s += `<rect x="${1170 + i * 70}" y="${2310 - h}" width="46" height="${h}" rx="8" fill="${i === 3 ? A : I}" opacity="${i === 3 ? 1 : 0.3 + i * 0.15}"/>`; }
      return s;
    }
    case "jar": { // 동전이 쌓이는 유리병
      let s = `<rect x="560" y="1520" width="480" height="70" rx="20" fill="${I}" opacity=".8"/><path d="M500 1600 H1100 V2240 a80 80 0 0 1 -80 80 H580 a80 80 0 0 1 -80 -80 Z" fill="none" stroke="${I}" stroke-width="22"/>`;
      for (let i = 0; i < 7; i++) s += `<ellipse cx="${800 + (i % 2 ? 30 : -30)}" cy="${2250 - i * 70}" rx="210" ry="48" fill="${i === 6 ? A : I}" opacity="${i === 6 ? 1 : 0.25 + i * 0.08}"/>`;
      return s + `<g transform="translate(1260 1580)"><circle r="90" fill="${A}"/><text y="44" text-anchor="middle" font-family="IBM Plex Sans KR, sans-serif" font-weight="700" font-size="120" fill="${c.bg}">₩</text></g>`;
    }
    case "chart": { // 상장일 그래프
      let s = `<line x1="200" y1="2300" x2="1420" y2="2300" stroke="${I}" stroke-width="8" opacity=".5"/><line x1="200" y1="1500" x2="200" y2="2300" stroke="${I}" stroke-width="8" opacity=".5"/>`;
      const pts = [[200, 2150], [380, 2120], [560, 2160], [740, 2080], [860, 1700], [1000, 1820], [1160, 1760], [1400, 1880]];
      s += `<polyline points="${pts.map(p => p.join(",")).join(" ")}" fill="none" stroke="${I}" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/>`;
      s += `<line x1="860" y1="1560" x2="860" y2="2300" stroke="${A}" stroke-width="8" stroke-dasharray="20 18"/><circle cx="860" cy="1700" r="34" fill="${A}"/>`;
      return s + `<text x="890" y="1590" font-family="IBM Plex Sans KR, sans-serif" font-weight="700" font-size="60" fill="${A}">상장일</text><rect x="200" y="2150" width="540" height="150" fill="${I}" opacity=".08"/>`;
    }
    case "phone": { // 세로 화면 + 재생
      let s = `<rect x="560" y="1460" width="480" height="860" rx="60" fill="${I}"/><rect x="590" y="1530" width="420" height="720" rx="26" fill="${c.bg}" opacity=".15"/>`;
      s += `<circle cx="800" cy="1890" r="120" fill="${A}"/><path d="M760 1820 L870 1890 L760 1960 Z" fill="${c.bg}"/>`;
      for (let i = 0; i < 3; i++) s += `<circle cx="1180" cy="${1820 + i * 140}" r="44" fill="${i === 0 ? A : I}" opacity="${i === 0 ? 1 : 0.35}"/>`;
      return s + `<rect x="620" y="2180" width="260" height="20" rx="10" fill="${c.bg}" opacity=".7"/><rect x="200" y="2200" width="260" height="20" rx="10" fill="${I}" opacity=".2"/>`;
    }
    case "coins12": { // 12달 배당 동전
      let s = "";
      for (let i = 0; i < 12; i++) { const x = 230 + (i % 6) * 228, y = 1700 + Math.floor(i / 6) * 330, on = i % 3 === 2; s += `<circle cx="${x}" cy="${y}" r="92" fill="${on ? A : I}" opacity="${on ? 1 : 0.18}"/><text x="${x}" y="${y + 24}" text-anchor="middle" font-family="IBM Plex Sans KR, sans-serif" font-weight="700" font-size="62" fill="${on ? c.bg : I}" opacity="${on ? 1 : 0.7}">${i + 1}월</text>`; }
      return s + `<rect x="160" y="2270" width="1280" height="14" rx="7" fill="${I}" opacity=".2"/>`;
    }
    case "receipt": { // 영수증 + 계산
      let z = ""; for (let i = 0; i <= 16; i++) z += `L${460 + i * 42.5} ${i % 2 ? 2330 : 2290} `;
      let s = `<path d="M460 1480 H1140 V2290 ${z.replace(/L1140 \d+ $/, "")}L1140 2290 V2290 L460 2290 Z" fill="${I}"/><path d="M460 2290 ${z}" fill="${I}"/>`;
      for (let i = 0; i < 5; i++) s += `<rect x="530" y="${1580 + i * 100}" width="${[380, 300, 420, 260, 360, 320][i]}" height="26" rx="13" fill="${c.bg}" opacity=".35"/><rect x="${1000}" y="${1580 + i * 100}" width="80" height="26" rx="13" fill="${c.bg}" opacity=".35"/>`;
      return s + `<rect x="530" y="2090" width="550" height="8" fill="${A}"/><text x="1080" y="2220" text-anchor="end" font-family="IBM Plex Sans KR, sans-serif" font-weight="700" font-size="80" fill="${A}">5월 신고</text>`;
    }
    case "stamp": { // 서류 위 도장 (c.mark)
      let s = `<rect x="300" y="1540" width="820" height="760" rx="24" fill="${I}" opacity=".12"/>`;
      for (let i = 0; i < 7; i++) s += `<rect x="380" y="${1640 + i * 86}" width="${[620, 540, 660, 480, 600, 420, 560][i]}" height="26" rx="13" fill="${I}" opacity=".35"/>`;
      const m = c.mark || "", fs = m.length > 2 ? 110 : 140;
      return s + `<g transform="rotate(-12 1130 2020)"><circle cx="1130" cy="2020" r="220" fill="${c.bg}" stroke="${A}" stroke-width="24"/><circle cx="1130" cy="2020" r="176" fill="none" stroke="${A}" stroke-width="7"/><text x="1130" y="${2020 + fs * 0.36}" text-anchor="middle" font-family="Black Han Sans, Do Hyeon, sans-serif" font-size="${fs}" fill="${A}">${m}</text></g>`;
    }
    case "house": { // 집 + 열쇠 (c.mark)
      let s = `<path d="M330 1960 L800 1560 L1270 1960" fill="none" stroke="${I}" stroke-width="30" stroke-linejoin="round" stroke-linecap="round"/><rect x="430" y="1930" width="740" height="400" fill="${I}"/>`;
      s += `<rect x="720" y="2080" width="160" height="250" rx="10" fill="${c.bg}" opacity=".3"/><rect x="510" y="2010" width="130" height="110" rx="8" fill="${c.bg}" opacity=".3"/><rect x="960" y="2010" width="130" height="110" rx="8" fill="${c.bg}" opacity=".3"/>`;
      return s + `<rect x="900" y="1520" width="${120 + (c.mark || "").length * 70}" height="120" rx="60" fill="${A}"/><text x="${960 + (c.mark || "").length * 35}" y="1603" text-anchor="middle" font-family="IBM Plex Sans KR, sans-serif" font-weight="700" font-size="66" fill="${c.bg}">${c.mark || ""}</text>`;
    }
    case "shield": { // 방패 + 경고
      const s = `<path d="M800 1500 L1210 1650 V1960 C1210 2170 1030 2290 800 2360 C570 2290 390 2170 390 1960 V1650 Z" fill="${I}"/><path d="M800 1610 L1110 1720 V1960 C1110 2110 980 2200 800 2260 Z" fill="${c.bg}" opacity=".12"/>`;
      return s + `<rect x="770" y="1740" width="60" height="320" rx="30" fill="${A}"/><circle cx="800" cy="2150" r="40" fill="${A}"/>`;
    }
    case "growth": { // 10년 막대 (c.mark)
      let s = `<line x1="200" y1="2300" x2="1420" y2="2300" stroke="${I}" stroke-width="8" opacity=".5"/>`;
      for (let i = 0; i < 10; i++) { const h = 90 + i * 62 + (i % 3 === 1 ? -40 : 0); s += `<rect x="${230 + i * 118}" y="${2290 - h}" width="80" height="${h}" rx="10" fill="${i === 9 ? A : I}" opacity="${i === 9 ? 1 : 0.2 + i * 0.06}"/>`; }
      return s + `<text x="1350" y="1600" text-anchor="end" font-family="IBM Plex Sans KR, sans-serif" font-weight="700" font-size="64" fill="${A}">${c.mark || ""}</text>`;
    }
    case "smile": { // 이모티콘 4칸
      let s = ""; const fc = [[300, 1540, A], [860, 1540, I], [300, 1960, I], [860, 1960, A]];
      fc.forEach(([x, y, col], i) => { const cx = x + 190, cy = y + 190;
        s += `<rect x="${x}" y="${y}" width="380" height="380" rx="90" fill="${col}" opacity="${col === A ? 1 : 0.85}"/><circle cx="${cx - 70}" cy="${cy - 40}" r="26" fill="${c.bg}"/><circle cx="${cx + 70}" cy="${cy - 40}" r="26" fill="${c.bg}"/>`;
        const mouth = [`M${cx - 90} ${cy + 40} Q${cx} ${cy + 130} ${cx + 90} ${cy + 40}`, `M${cx - 80} ${cy + 70} H${cx + 80}`, `M${cx - 90} ${cy + 100} Q${cx} ${cy + 20} ${cx + 90} ${cy + 100}`, `M${cx - 90} ${cy + 40} Q${cx} ${cy + 150} ${cx + 90} ${cy + 40}`][i];
        s += `<path d="${mouth}" stroke="${c.bg}" stroke-width="22" fill="none" stroke-linecap="round"/>`; });
      return s;
    }
    case "bike": { // 배달 오토바이
      let s = `<circle cx="470" cy="2140" r="150" fill="none" stroke="${I}" stroke-width="40"/><circle cx="1130" cy="2140" r="150" fill="none" stroke="${I}" stroke-width="40"/>`;
      s += `<path d="M470 2140 L700 1900 H980 L1130 2140" stroke="${I}" stroke-width="40" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M980 1900 L1040 1700 H1160" stroke="${I}" stroke-width="36" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
      s += `<rect x="440" y="1560" width="380" height="300" rx="24" fill="${A}"/><rect x="440" y="1660" width="380" height="20" fill="${c.bg}" opacity=".5"/>`;
      for (let i = 0; i < 3; i++) s += `<rect x="160" y="${1620 + i * 90}" width="${220 - i * 60}" height="22" rx="11" fill="${I}" opacity=".35"/>`;
      return s;
    }
    case "bbox": { // 라벨링 박스
      let s = `<rect x="200" y="1500" width="1200" height="820" rx="30" fill="${I}" opacity=".1"/><circle cx="560" cy="1880" r="170" fill="${I}" opacity=".35"/><rect x="860" y="1720" width="360" height="400" rx="30" fill="${I}" opacity=".25"/>`;
      s += `<rect x="370" y="1690" width="380" height="380" fill="none" stroke="${A}" stroke-width="14" stroke-dasharray="40 22"/><rect x="830" y="1690" width="420" height="460" fill="none" stroke="${I}" stroke-width="10" stroke-dasharray="30 20"/>`;
      s += `<rect x="370" y="1610" width="200" height="80" fill="${A}"/><text x="470" y="1668" text-anchor="middle" font-family="IBM Plex Sans KR, sans-serif" font-weight="700" font-size="46" fill="${c.bg}">고양이</text>`;
      return s + `<path d="M1180 2080 L1180 2300 L1235 2250 L1275 2330 L1310 2312 L1270 2235 L1345 2230 Z" fill="${I}"/>`;
    }
    case "kiosk": { // 무인매장 가게
      let s = "";
      for (let i = 0; i < 6; i++) s += `<path d="M${260 + i * 180} 1600 h180 v110 a90 90 0 0 1 -180 0 Z" fill="${i % 2 ? c.bg : A}" stroke="${A}" stroke-width="8"/>`;
      s += `<rect x="260" y="1560" width="1080" height="50" rx="10" fill="${I}"/><rect x="300" y="1810" width="1000" height="520" fill="${I}" opacity=".9"/>`;
      s += `<rect x="360" y="1880" width="400" height="450" rx="8" fill="${c.bg}" opacity=".2"/><rect x="840" y="1880" width="400" height="260" rx="8" fill="${c.bg}" opacity=".2"/>`;
      return s + `<circle cx="1040" cy="2010" r="100" fill="${A}"/><text x="1040" y="2036" text-anchor="middle" font-family="IBM Plex Sans KR, sans-serif" font-weight="700" font-size="68" fill="${c.bg}">24h</text>`;
    }
    case "play": { // 노트북 강의 화면
      let s = `<rect x="300" y="1520" width="1000" height="640" rx="30" fill="${I}"/><rect x="340" y="1560" width="920" height="520" rx="12" fill="${c.bg}" opacity=".15"/><path d="M200 2180 H1400 L1330 2260 H270 Z" fill="${I}" opacity=".8"/>`;
      s += `<circle cx="800" cy="1790" r="120" fill="${A}"/><path d="M760 1720 L870 1790 L760 1860 Z" fill="${c.bg}"/>`;
      return s + `<rect x="380" y="2020" width="840" height="16" rx="8" fill="${c.bg}" opacity=".3"/><rect x="380" y="2020" width="380" height="16" rx="8" fill="${A}"/>`;
    }
    case "camera": { // 카메라 + 다운로드
      let s = `<rect x="300" y="1640" width="1000" height="640" rx="60" fill="${I}"/><rect x="440" y="1570" width="260" height="100" rx="24" fill="${I}"/>`;
      s += `<circle cx="800" cy="1960" r="230" fill="${c.bg}" opacity=".2"/><circle cx="800" cy="1960" r="170" fill="${A}"/><circle cx="800" cy="1960" r="80" fill="${I}"/><circle cx="1180" cy="1740" r="34" fill="${A}"/>`;
      for (let i = 0; i < 3; i++) { const x = 990 + i * 120; s += `<path d="M${x} 1470 v90 m-38 -38 l38 38 l38 -38" stroke="${i === 2 ? A : I}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${i === 2 ? 1 : 0.4}"/>`; }
      return s;
    }
    case "sparkle": { // AI 반짝임 + 글 줄
      const star = (x, y, r, col) => { const k = r * 0.15; return `<path d="M${x} ${y - r} C${x + k} ${y - k} ${x + k} ${y - k} ${x + r} ${y} C${x + k} ${y + k} ${x + k} ${y + k} ${x} ${y + r} C${x - k} ${y + k} ${x - k} ${y + k} ${x - r} ${y} C${x - k} ${y - k} ${x - k} ${y - k} ${x} ${y - r}Z" fill="${col}"/>`; };
      let s = star(1060, 1880, 330, A) + star(480, 1640, 120, I) + star(560, 2250, 80, I);
      for (let i = 0; i < 4; i++) s += `<rect x="200" y="${1860 + i * 70}" width="${[460, 380, 420, 300][i]}" height="28" rx="14" fill="${I}" opacity=".3"/>`;
      return s;
    }
    case "stars": { // 별점 + 협찬 표기
      const st = (x, y, r, col, o) => { let p = ""; for (let k = 0; k < 10; k++) { const rr = k % 2 ? r * 0.45 : r, a = Math.PI / 5 * k - Math.PI / 2; p += (k ? "L" : "M") + (x + rr * Math.cos(a)).toFixed(1) + " " + (y + rr * Math.sin(a)).toFixed(1) + " "; } return `<path d="${p}Z" fill="${col}" opacity="${o}"/>`; };
      let s = ""; for (let i = 0; i < 5; i++) s += st(290 + i * 255, 1690, 110, i < 4 ? A : I, i < 4 ? 1 : 0.25);
      s += `<rect x="200" y="1930" width="1200" height="360" rx="40" fill="${I}" opacity=".9"/><path d="M380 2288 v90 l90 -90 Z" fill="${I}" opacity=".9"/>`;
      for (let i = 0; i < 3; i++) s += `<rect x="280" y="${2010 + i * 80}" width="${[760, 900, 560][i]}" height="28" rx="14" fill="${c.bg}" opacity=".4"/>`;
      return s + `<rect x="1120" y="1985" width="220" height="90" rx="45" fill="${A}"/><text x="1230" y="2048" text-anchor="middle" font-family="IBM Plex Sans KR, sans-serif" font-weight="700" font-size="52" fill="${c.bg}">협찬</text>`;
    }
    case "wave": { // 60초 = 막대 60개
      let s = ""; for (let i = 0; i < 60; i++) { const h = 40 + Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.17)) * 520 * (i < 20 ? 1 : 0.55); s += `<rect x="${170 + i * 21.5}" y="${880 - h / 2}" width="11" height="${h}" rx="5.5" fill="${i < 20 ? A : I}" opacity="${i < 20 ? 1 : 0.35}"/>`; }
      return s + `<text x="170" y="1200" font-family="IBM Plex Sans KR, sans-serif" font-weight="700" font-size="56" fill="${A}" letter-spacing="4">0:20 결론</text><text x="1430" y="1200" text-anchor="end" font-family="IBM Plex Sans KR, sans-serif" font-size="56" fill="${I}" opacity=".6" letter-spacing="4">1:00</text>`;
    }
  }
  return "";
}
function wrapKo(t, n) { // n글자 넘으면 가운데에 가까운 띄어쓰기에서 두 줄로
  if (t.length <= n) return [t];
  const mid = t.length / 2; let best = -1;
  for (let i = 0; i < t.length; i++) if (t[i] === " " && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i;
  return best < 0 ? [t] : [t.slice(0, best), t.slice(best + 1)];
}
function coverSVG(b) {
  const c = b.cover, top = c.layout === "top", L = c.lines;
  const fs = Math.min(230, Math.floor(1240 / Math.max(...L.map(l => l.length)) * 1.05));
  const lh = fs * 1.18, sub = wrapKo(b.sub, 20);
  const blockH = 74 + 70 + fs + (L.length - 1) * lh + 60 + sub.length * 84; // 훅 + 제목 + 부제
  const hookY = top ? 440 : 2300 - blockH + 74;
  const ty0 = hookY + 70 + fs, subY = ty0 + (L.length - 1) * lh + 120;
  const title = L.map((l, i) => `<text x="160" y="${ty0 + i * lh}" font-family="Black Han Sans, Do Hyeon, sans-serif" font-size="${fs}" fill="${c.ink}" letter-spacing="-4">${l}</text>`).join("");
  const motif = top ? `<g>${coverMotif(c.motif, c)}</g>` : `<g>${coverMotif(c.motif, c)}</g>`;
  return `<svg viewBox="0 0 1600 2560" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${b.title} 표지"><rect width="1600" height="2560" fill="${c.bg}"/>${motif}
<text x="160" y="230" font-family="IBM Plex Sans KR, sans-serif" font-weight="700" font-size="54" fill="${c.ink}" letter-spacing="10">하루한권 · ${b.cat}</text><rect x="160" y="280" width="140" height="10" fill="${c.ac}"/>
<text x="160" y="${hookY}" font-family="Gowun Batang, serif" font-weight="700" font-size="74" fill="${c.ac}">${c.hook}</text>${title}
${sub.map((l, i) => `<text x="160" y="${subY + i * 84}" font-family="Gowun Batang, serif" font-size="62" fill="${c.ink}" opacity=".85">${l}</text>`).join("")}
<text x="160" y="2420" font-family="IBM Plex Sans KR, sans-serif" font-size="46" fill="${c.ink}" opacity=".75">하루한권 편집부</text><text x="1440" y="2420" text-anchor="end" font-family="IBM Plex Sans KR, sans-serif" font-size="46" fill="${c.ink}" opacity=".75">EPUB · PDF</text></svg>`;
}
