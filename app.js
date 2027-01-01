/* K-Trip Guide (K트립 가이드) · app
   Static site, no dependencies. Reads window.KAG (data.js).
   Language / airport / terminal / category are session-local (sessionStorage).
   Checklist ticks are saved per item in localStorage (one key per step). */
(function () {
  'use strict';

  var D = window.KAG;
  if (!D) return;
  /* ===== FEST-2026-12-30-start (🎪 지역 축제·행사 16곳 · 10개 언어 · 2026-12-30 확인) =====
     data.js가 미니앱 파일 한도 5,120KB(5,242,880B)에 근접해(포천 반영 후 5,242,567B) 축제 데이터는 app.js에 둔다. */
  (function (D) {
    D.fest = {"updated":"2026-12-30","order":["seoul-lantern","seoul-light","seoul-bell","pocheon","gapyeong","hwacheon","pyeongchang","hongcheon","taebaek","jecheon","cheongyang","hampyeong","yeosu","haeundae","yeongyang","seongsan"],"regions":["all","seoul","gyeonggi","gangwon","chungcheong","jeolla","gyeongsang","jeju"],"items":{"seoul-lantern":{"r":"seoul","s":"2026-12-11","e":"2027-01-31","d":"2026.12.11 – 2027.1.31","t":"18:00–23:00","mapq":"청계천 청계광장","addr":"서울특별시 중구 청계천로 (청계광장~삼일교)","u":"https://www.winterfestival.co.kr/"},"seoul-light":{"r":"seoul","s":"2026-12-11","e":"2027-01-10","d":"2026.12.11 – 2027.1.10","t":"18:00–23:00","mapq":"광화문광장","addr":"서울특별시 종로구 세종대로 175 (광화문광장)","u":"https://www.winterfestival.co.kr/program-festivals"},"seoul-bell":{"r":"seoul","s":"2026-12-31","e":"2027-01-01","d":"2026.12.31 23:15 – 2027.1.1 00:25","t":"23:15–00:25","mapq":"보신각","addr":"서울특별시 종로구 종로 54 (보신각)","u":"https://www.winterfestival.co.kr/program-festivals"},"pocheon":{"r":"gyeonggi","s":"2026-12-24","e":"2027-02-09","d":"2026.12.24 – 2027.2.9","t":"09:00–17:00","mapq":"백운계곡관광단지","addr":"경기도 포천시 이동면 포화로 259","u":"http://dongjangkun.com/index.php"},"gapyeong":{"r":"gyeonggi","s":"2026-12-04","e":"2027-03-14","d":"2026.12.4 – 2027.3.14","t":"10:00–21:00","mapq":"아침고요수목원","addr":"경기도 가평군 상면 수목원로 432","u":"https://www.morningcalm.co.kr/"},"hwacheon":{"r":"gangwon","s":"2027-01-09","e":"2027-01-31","d":"2027.1.9 – 1.31","t":"09:00–18:00","mapq":"화천천 산천어축제장","addr":"강원특별자치도 화천군 화천읍 산천어길 79","u":"https://www.narafestival.com"},"pyeongchang":{"r":"gangwon","s":"2027-01-08","e":"2027-02-09","d":"2027.1.8 – 2.9","t":"09:00–17:00","mapq":"평창송어축제장","addr":"강원특별자치도 평창군 진부면 경강로 3562","u":"https://festival700.or.kr/"},"hongcheon":{"r":"gangwon","s":"2027-01-08","e":"2027-01-24","d":"2027.1.8 – 1.24","t":"09:00–17:30","mapq":"홍천강변주차장","addr":"강원특별자치도 홍천군 홍천읍 신장대리 85","u":"https://xn--9y5b95fmvab9w.kr/Home/H60000/festival"},"taebaek":{"r":"gangwon","s":"2027-01-30","e":"2027-02-09","d":"2027.1.30 – 2.9","t":"","mapq":"태백산국립공원 당골광장","addr":"강원특별자치도 태백시 소도동 (태백산국립공원 당골광장)","u":"https://www.taebaeksnow.com/"},"jecheon":{"r":"chungcheong","s":"2026-12-23","e":"2027-01-30","d":"2026.12.23 – 2027.1.30","t":"11:00–20:00","mapq":"제천예술의전당","addr":"충청북도 제천시 동명로 77 (제천예술의전당)","u":"https://jccf.or.kr/"},"cheongyang":{"r":"chungcheong","s":"2026-12-24","e":"2027-02-14","d":"2027.1.1 – 2.14 (12.24~31 임시 개장)","t":"09:30–19:00","mapq":"청양 알프스마을","addr":"충청남도 청양군 정산면 천장호길 223-35","u":"http://www.alpsvill.com"},"hampyeong":{"r":"jeolla","s":"2026-12-18","e":"2026-12-31","d":"2026.12.18 – 12.31 (야간 경관 ~2027.1.17)","t":"16:00–21:00","mapq":"함평엑스포공원","addr":"전남광주통합특별시 함평군 함평읍 곤재로 27","u":"https://www.hpftf.or.kr/contentsView.do?pageId=www259"},"yeosu":{"r":"jeolla","s":"2026-12-31","e":"2027-01-01","d":"2026.12.31 – 2027.1.1","t":"","mapq":"향일암 일출공원","addr":"전남광주통합특별시 여수시 돌산읍 향일암로 60","u":"https://www.yeosu.go.kr/tour/culture_festa/hyangilam/information"},"haeundae":{"r":"gyeongsang","s":"2026-11-28","e":"2027-01-10","d":"2026.11.28 – 2027.1.10","t":"18:00–23:00","mapq":"해운대해수욕장","addr":"부산광역시 해운대구 구남로 · 해운대해변로 264","u":"https://www.haeundae.go.kr/tour/index.do?menuCd=DOM_000000309006000000"},"yeongyang":{"r":"gyeongsang","s":"2027-01-08","e":"2027-01-24","d":"2027.1.8 – 1.24","t":"10:00–17:00","mapq":"영양읍 현리 빙상장","addr":"경상북도 영양군 영양읍 현리 (반변천 빙상장)","u":"https://yywinter.kr/"},"seongsan":{"r":"jeju","s":"2026-12-31","e":"2027-01-01","d":"2026.12.31 – 2027.1.1","t":"","mapq":"성산일출봉","addr":"제주특별자치도 서귀포시 성산읍 일출로 284-12","u":"https://www.sunrisefestival.kr/"}}};
    var FEST_COPY = {"ko":{"title":"지금 열리는 지역 축제·행사","sub":"2026년 12월 30일 기준 — 12월 말부터 2027년 1~2월까지 전국에서 열리는 축제 16곳","asof":"2026.12.30 기준","regionLabel":"권역","regions":{"all":"전체","seoul":"서울","gyeonggi":"경기","gangwon":"강원","chungcheong":"충청","jeolla":"전라","gyeongsang":"부산·경상","jeju":"제주"},"labels":{"fee":"요금","when":"기간","hours":"운영시간","go":"가는 법","address":"주소","map":"네이버 지도","official":"공식 홈페이지","free":"무료","on":"진행 중","soon":"곧 개막 · D-{n}","ended":"종료됨"},"count":"{n}곳","empty":"이 권역에 맞는 축제가 없어요.","searchType":"축제·행사","sourceNote":"출처: 각 지자체·주최 측 공식 안내와 대한민국 구석구석(2026-12-30 확인). 날씨·결빙에 따라 일정이 바뀔 수 있어요 — 출발 전 공식 공지를 확인하세요.","items":{"seoul-lantern":{"n":"2026 서울빛초롱축제","p":"서울 중구 · 청계천 (청계광장~삼일교)","h":"‘서울의 낭만: 빛의 교향곡’ — 한지 등(燈)과 미디어아트, 포켓몬·쿠키런 빛 조형물이 청계천을 밝혀요.","g":"1호선 종각역 5번 출구·5호선 광화문역 5번 출구에서 도보 5분."},"seoul-light":{"n":"2026 서울라이트 광화문 & 광화문 마켓","p":"서울 종로구 · 광화문광장","h":"광화문 미디어파사드 ‘윤슬, 시간의 수면’과 15m 트리가 있는 ‘시간이 멈춘 산타마을’ 크리스마스 마켓(마켓 17:30~22:00).","g":"5호선 광화문역 9번 출구 바로 앞 · 3호선 경복궁역 6번 출구."},"seoul-bell":{"n":"2026 제야의 종 타종행사","p":"서울 종로구 · 보신각","h":"33번의 타종과 미디어파사드, K-퍼포먼스·뮤지컬 갈라 공연으로 맞는 새해 — 주제는 ‘모두의 빛’.","g":"1호선 종각역 4번 출구. 12/31 23시부터 종각역 무정차 — 시청역·광화문역 이용."},"pocheon":{"n":"제22회 포천 백운계곡 동장군 축제","p":"경기 포천시 · 백운계곡관광단지","h":"송어 얼음낚시·빙어 뜰채낚시, 눈썰매·회전썰매·스케이트장, 대형 얼음 트리 포토존(얼음 체험은 결빙 여부에 따라 제한).","g":"서울에서 차로 1시간. 버스 11번(일동초교)→3번 또는 138-5번(노곡사거리)→3번, 백운계곡관광지 하차.","f":"입장 ₩3,000 (₩2,000 상품권 환급) · 체험 별도"},"gapyeong":{"n":"아침고요수목원 오색별빛정원전","p":"경기 가평군 · 아침고요수목원","h":"33만 ㎡ 정원에 300만 개 LED가 켜지는 겨울 빛 정원 — 17시 점등, 토요일은 밤 11시까지.","g":"경춘선 청평역·청평터미널에서 30-6번 버스 약 25분(수목원 막차 20:00). 차로 서울 1시간.","f":"성인 ₩11,000 · 청소년 ₩8,500 · 어린이 ₩7,500"},"hwacheon":{"n":"얼음나라 화천 산천어축제","p":"강원 화천군 · 화천천 일원","h":"CNN ‘겨울의 7대 불가사의’ — 얼음낚시·맨손잡기, 세계 최대 실내 얼음조각광장, 눈썰매·얼음썰매. 밤낚시 18~21시.","g":"동서울터미널→화천 시외버스 약 1시간 40분. 예약 얼음낚시 온라인 예매 12/31 15:00.","f":"얼음낚시 ₩25,000 (₩15,000 상품권 환급) · 눈썰매 ₩5,000"},"pyeongchang":{"n":"제18회 평창송어축제","p":"강원 평창군 · 진부면 오대천","h":"오대천 얼음 위 송어 얼음낚시와 맨손잡기, 잡은 송어는 회·구이로 — 올해는 개막을 1주일 늦춰 1.8.","g":"KTX 강릉선 진부(오대산)역 하차(청량리 1시간 20분). 동서울터미널 진부행 버스.","f":"얼음낚시 ₩25,000 · 텐트낚시 ₩39,000부터"},"hongcheon":{"n":"제15회 홍천강 꽁꽁축제","p":"강원 홍천군 · 홍천강변주차장 일원","h":"인삼송어 얼음낚시·부교낚시·맨손잡기·가족 실내낚시터, 눈썰매·민속얼음썰매는 무료.","g":"동서울터미널→홍천종합버스터미널 약 1시간(하루 32회), 터미널에서 도보 14분.","f":"얼음·부교낚시 ₩20,000 (₩10,000 상품권 환급) · 눈썰매 무료"},"taebaek":{"n":"제34회 태백산 눈축제","p":"강원 태백시 · 태백산국립공원 당골광장","h":"대형 눈조각 전시, 전국 대학생 눈조각 경연(1.22~30), 눈꽃 등반대회(1.30), 눈썰매·빙어낚시.","g":"청량리역 KTX·무궁화 태백역 하차 후 버스·택시로 당골광장 약 20분.","f":"무료 (눈썰매 등 일부 유료)"},"jecheon":{"n":"제천 겨울왕국 페스티벌 시즌2","p":"충북 제천시 · 제천예술의전당·의림지 일원","h":"매일 16·17·18·19시 ‘약속된 눈’, 2층 회전목마, 의림지 얼음놀이터, 빨간오뎅 축제·원도심 빛 경관.","g":"청량리역 KTX-이음 제천역 약 1시간 5분. 동서울터미널→제천 버스 약 1시간 50분.","f":"무료 (회전목마 ₩3,000 · 얼음컵 체험 ₩2,000)"},"cheongyang":{"n":"제19회 칠갑산 얼음분수축제","p":"충남 청양군 · 알프스마을","h":"거대한 얼음분수와 눈·얼음 조각, 얼음동굴, 눈썰매·얼음봅슬레이·군밤 굽기.","g":"정산시외버스터미널에서 택시 이용. 서울 센트럴시티→정산 버스 약 1시간 50분.","f":"입장 ₩12,000 · 입장+썰매 ₩34,000 (인터넷 주중 ₩27,200)"},"hampyeong":{"n":"2026 함평 겨울빛축제","p":"전남 함평군 · 함평엑스포공원·읍 시가지","h":"이이남 작가 미디어아트, 빛의 신화동산·대형 크리스마스트리, 빛의 거리 퍼레이드, 31일 송년페스타.","g":"함평역·함평터미널에서 차나 택시로 약 10분(함평엑스포공원)."},"yeosu":{"n":"제31회 여수 향일암 일출제","p":"전남 여수시 · 향일암 일출광장","h":"해넘이와 새해 첫 일출(1.1 07:36), 제야의 종 타종·불꽃쇼, 신년 시루떡 나눔.","g":"여수종합버스터미널·엑스포역에서 111·111-1번 버스(행사 중 종점 국립공원주차장), 임시주차장 6곳 셔틀."},"haeundae":{"n":"제13회 해운대 빛축제","p":"부산 해운대구 · 해운대해수욕장·구남로","h":"‘DEEP DIVE 해운대’ — 30m 빛 터널, 12m 배 조형물, 심해 빛 조각, 11그루 크리스마스 트리 숲.","g":"지하철 2호선 해운대역 3·5번 출구에서 도보 5분."},"yeongyang":{"n":"제4회 영양 꽁꽁 겨울축제","p":"경북 영양군 · 영양읍 현리 빙상장","h":"반변천 천연 빙상장에서 스케이트·얼음썰매·얼음열차, 송어 얼음낚시, 눈썰매·회전눈썰매(결빙 상태에 따라 운영 변경).","g":"서울에서 차로 약 3시간. 영양터미널에서 택시 약 5분.","f":"송어 얼음낚시 ₩20,000 · 얼음·눈의 왕국 각 ₩5,000 · 통합 ₩27,000"},"seongsan":{"n":"제34회 성산일출축제","p":"제주 서귀포시 · 성산일출봉 일원","h":"전야 공연과 새해 불꽃놀이(강풍으로 12.31 18시로 변경), 1.1 해맞이 등반·일출, 글로벌 미식로드.","g":"제주버스터미널 201번 등 동일주 노선 → 성산일출봉입구. 셔틀 12.31 16:00~1.1 01:30, 18시부터 차량 통제."}}},"en":{"title":"Festivals & events on now","sub":"As of 30 Dec 2026 — 16 festivals across Korea from late December through January–February 2027","asof":"30 Dec 2026","regionLabel":"Region","regions":{"all":"All","seoul":"Seoul","gyeonggi":"Gyeonggi","gangwon":"Gangwon","chungcheong":"Chungcheong","jeolla":"Jeolla","gyeongsang":"Busan·Gyeongsang","jeju":"Jeju"},"labels":{"fee":"Fee","when":"Dates","hours":"Hours","go":"Getting there","address":"Address","map":"Naver Map","official":"Official site","free":"Free","on":"On now","soon":"Opens soon · D-{n}","ended":"Ended"},"count":"{n} places","empty":"No festivals in this region.","searchType":"Festival","sourceNote":"Sources: official notices from each city/county and organizer, and VisitKorea (checked 30 Dec 2026). Dates can change with weather and ice conditions — check official notices before you go.","items":{"seoul-lantern":{"n":"2026 Seoul Lantern Festival","p":"Jung-gu, Seoul · Cheonggyecheon Stream (Cheonggye Plaza–Samilgyo)","h":"“Romance of Seoul: A Symphony of Light” — hanji paper lanterns, media art and Pokémon·CookieRun light sculptures line Cheonggyecheon Stream.","g":"5 min walk from Jonggak Stn (Line 1) Exit 5 or Gwanghwamun Stn (Line 5) Exit 5."},"seoul-light":{"n":"2026 Seoul Light Gwanghwamun & Gwanghwamun Market","p":"Jongno-gu, Seoul · Gwanghwamun Square","h":"Gwanghwamun media facade “Yunseul, the Water’s Sleep” and the “Frozen-in-Time Santa Village” market with a 15 m tree (market 17:30–22:00).","g":"Right outside Gwanghwamun Stn (Line 5) Exit 9 · Gyeongbokgung Stn (Line 3) Exit 6."},"seoul-bell":{"n":"2026 New Year’s Eve Bell-Ringing Ceremony","p":"Jongno-gu, Seoul · Bosingak Pavilion","h":"33 bell rings, media facade and K-performance & musical galas welcome 2027 under the theme “Light for All”.","g":"Jonggak Stn (Line 1) Exit 4. Trains skip Jonggak from 23:00 on 12/31 — use City Hall or Gwanghwamun Stn."},"pocheon":{"n":"22nd Pocheon Baegun Valley Dongjanggun Festival","p":"Pocheon, Gyeonggi · Baegun Valley Tourist Complex","h":"Trout ice fishing, smelt dipping, snow & tube sledding, ice rink and a giant ice-tree photo zone (ice activities depend on freezing).","g":"1 h by car from Seoul. Bus 11 (Ildong Elem. School) → 3 or bus 138-5 (Nogok Sageori) → 3 to the Baegun Valley entrance.","f":"Entry ₩3,000 (₩2,000 voucher back) · rides extra"},"gapyeong":{"n":"Morning Calm Arboretum — Five-Colour Starlight Garden","p":"Gapyeong, Gyeonggi · The Garden of Morning Calm","h":"A winter garden where 3 million LEDs light 330,000 ㎡ — lights on at 17:00, Saturdays until 23:00.","g":"25 min by bus 30-6 from Cheongpyeong Stn (Gyeongchun Line) or Cheongpyeong Terminal (last bus 20:00). 1 h by car from Seoul.","f":"Adult ₩11,000 · teen ₩8,500 · child ₩7,500"},"hwacheon":{"n":"Hwacheon Sancheoneo Ice Festival","p":"Hwacheon, Gangwon · Hwacheoncheon Stream","h":"One of CNN’s “Seven Wonders of Winter” — ice fishing, bare-hand catching, the world’s largest indoor ice sculpture plaza, sledding. Night fishing 18:00–21:00.","g":"Dong Seoul Terminal → Hwacheon bus, about 1 h 40 min. Reserved ice-fishing tickets open online 12/31 15:00.","f":"Ice fishing ₩25,000 (₩15,000 voucher back) · sledding ₩5,000"},"pyeongchang":{"n":"18th Pyeongchang Trout Festival","p":"Pyeongchang, Gangwon · Odaecheon Stream, Jinbu","h":"Trout ice fishing and bare-hand catching on frozen Odaecheon; eat your catch as sashimi or grilled — opening pushed a week to Jan 8.","g":"KTX Gangneung Line to Jinbu (Odaesan) Stn — 1 h 20 min from Cheongnyangni. Dong Seoul Terminal buses to Jinbu.","f":"Ice fishing ₩25,000 · tent fishing from ₩39,000"},"hongcheon":{"n":"15th Hongcheon River Ice Festival","p":"Hongcheon, Gangwon · Hongcheon Riverside Car Park","h":"Ginseng-fed trout ice & pier fishing, bare-hand catching, family indoor fishing; snow and traditional ice sledding are free.","g":"Dong Seoul Terminal → Hongcheon Bus Terminal about 1 h (32 buses a day), then a 14-min walk.","f":"Ice/pier fishing ₩20,000 (₩10,000 voucher back) · sledding free"},"taebaek":{"n":"34th Taebaeksan Snow Festival","p":"Taebaek, Gangwon · Dangol Plaza, Taebaeksan National Park","h":"Giant snow sculptures, national university snow-carving contest (Jan 22–30), snow-flower hike (Jan 30), sledding and ice fishing.","g":"KTX/Mugunghwa to Taebaek Stn from Cheongnyangni, then 20 min by bus or taxi to Dangol Plaza.","f":"Free (some rides paid)"},"jecheon":{"n":"Jecheon Winter Kingdom Festival Season 2","p":"Jecheon, Chungbuk · Jecheon Arts Center & Uirimji","h":"“Promised Snow” at 16, 17, 18, 19:00 daily, a two-storey carousel, Uirimji ice playground, red fish-cake festival and old-town lights.","g":"KTX-Eum Cheongnyangni → Jecheon 1 h 5 min. Dong Seoul Terminal bus 1 h 50 min.","f":"Free (carousel ₩3,000 · ice-cup drink ₩2,000)"},"cheongyang":{"n":"19th Chilgapsan Ice Fountain Festival","p":"Cheongyang, Chungnam · Alps Village","h":"A giant ice fountain, snow and ice sculptures, ice cave, snow sledding, ice bobsled and roasting chestnuts.","g":"Taxi from Jeongsan Intercity Bus Terminal. Seoul Central City → Jeongsan bus about 1 h 50 min.","f":"Entry ₩12,000 · entry + sled ₩34,000 (online weekday ₩27,200)"},"hampyeong":{"n":"2026 Hampyeong Winter Light Festival","p":"Hampyeong, Jeolla · Hampyeong Expo Park & town","h":"Media art by Lee Lee-nam, the Light Myth Garden, a giant Christmas tree, light-street parades and the Dec 31 year-end festa.","g":"About 10 min by car or taxi from Hampyeong Stn / bus terminal to Hampyeong Expo Park."},"yeosu":{"n":"31st Yeosu Hyangiram Sunrise Festival","p":"Yeosu, Jeolla · Hyangiram Sunrise Plaza","h":"Sunset and the first sunrise of 2027 (Jan 1, 07:36), New Year’s Eve bell ringing, fireworks and rice-cake soup.","g":"Bus 111 or 111-1 from Yeosu Bus Terminal / Expo Stn (terminus moves to the National Park car park during the event); shuttles from 6 car parks."},"haeundae":{"n":"13th Haeundae Light Festival","p":"Haeundae, Busan · Haeundae Beach & Gunam-ro","h":"“DEEP DIVE Haeundae” — a 30 m light tunnel, 12 m ship sculpture, deep-sea light art and a forest of 11 Christmas trees.","g":"5 min walk from Haeundae Stn (Line 2) Exits 3 or 5."},"yeongyang":{"n":"4th Yeongyang Kkongkkong Winter Festival","p":"Yeongyang, Gyeongbuk · Hyeon-ri ice rink","h":"Skating, ice sleds and an ice train on a natural ice rink over the Banbyeoncheon Stream, trout ice fishing, snow and spinning sleds (weather-dependent).","g":"About 3 h by car from Seoul. About 5 min by taxi from Yeongyang Bus Terminal.","f":"Trout ice fishing ₩20,000 · Ice/Snow Kingdom ₩5,000 each · combo ₩27,000"},"seongsan":{"n":"34th Seongsan Sunrise Festival","p":"Seogwipo, Jeju · Seongsan Ilchulbong","h":"Eve performances and New Year fireworks (moved to Dec 31, 18:00 for strong winds), Jan 1 sunrise climb, global food road.","g":"Jeju Bus Terminal → bus 201 (east circular) to Seongsan Ilchulbong entrance. Shuttle Dec 31 16:00–Jan 1 01:30; road closed from 18:00.","f":"Free (sunrise climb for 600 pre-registered only)"}}},"ja":{"title":"今開催中の地域フェスティバル・イベント","sub":"2026年12月30日時点 — 12月末から2027年1〜2月、全国で開かれる祭り16か所","asof":"2026.12.30 時点","regionLabel":"地域","regions":{"all":"全体","seoul":"ソウル","gyeonggi":"京畿","gangwon":"江原","chungcheong":"忠清","jeolla":"全羅","gyeongsang":"釜山・慶尚","jeju":"済州"},"labels":{"fee":"料金","when":"期間","hours":"時間","go":"行き方","address":"住所","map":"NAVERマップ","official":"公式サイト","free":"無料","on":"開催中","soon":"まもなく開幕 · D-{n}","ended":"終了"},"count":"{n}か所","empty":"この地域の祭りはありません。","searchType":"祭り","sourceNote":"出典：各自治体・主催者の公式案内、大韓民国の隅々（2026-12-30 確認）。天候・結氷により日程が変わる場合があります — 出発前に公式告知をご確認ください。","items":{"seoul-lantern":{"n":"2026 ソウル灯籠祭り","p":"ソウル 中区・清渓川（チョンゲチョン広場〜三一橋）","h":"「ソウルのロマン：光の交響曲」— 韓紙の灯籠とメディアアート、ポケモン・クッキーランなどの光の造形が清渓川を照らします。","g":"1号線 鍾閣駅5番出口・5号線 光化門駅5番出口から徒歩5分。"},"seoul-light":{"n":"2026 ソウルライト光化門＆光化門マーケット","p":"ソウル 鍾路区・光化門広場","h":"光化門メディアファサード「ユンスル、時間の水面」と15mツリーが立つ「時が止まったサンタ村」マーケット（17:30〜22:00）。","g":"5号線 光化門駅9番出口すぐ・3号線 景福宮駅6番出口。"},"seoul-bell":{"n":"2026 除夜の鐘・打鐘行事","p":"ソウル 鍾路区・普信閣","h":"33回の打鐘とメディアファサード、Kパフォーマンス・ミュージカルガラで迎える新年 — テーマは「みんなの光」。","g":"1号線 鍾閣駅4番出口。12/31 23時から鍾閣駅は通過 — 市庁駅・光化門駅を利用。"},"pocheon":{"n":"第22回 抱川 白雲渓谷 冬将軍祭り","p":"京畿 抱川市・白雲渓谷観光団地","h":"マス氷釣り・ワカサギの網すくい、雪・チューブそり、回転そり、スケート場、巨大氷のツリーフォトゾーン（氷の体験は結氷状況により制限）。","g":"ソウルから車で1時間。バス11番（日東小）→3番、または138-5番（露谷交差点）→3番で白雲渓谷観光地下車。","f":"入場 ₩3,000（₩2,000商品券還元）・体験は別料金"},"gapyeong":{"n":"アチムゴヨ樹木園 五色星あかり庭園展","p":"京畿 加平郡・朝静かなる庭園（アチムゴヨ樹木園）","h":"33万㎡の庭園に300万個のLEDが灯る冬の光の庭 — 17時点灯、土曜は23時まで。","g":"京春線 清平駅・清平ターミナルから30-6番バス約25分（最終20:00）。車でソウルから1時間。","f":"大人 ₩11,000・中高生 ₩8,500・子ども ₩7,500"},"hwacheon":{"n":"華川 ヤマメ祭り（ファンチョン サンチョノ）","p":"江原 華川郡・華川川一帯","h":"CNN「冬の七不思議」— 氷釣り・素手つかみ、世界最大の屋内氷彫刻広場、雪そり・氷そり。夜釣り18〜21時。","g":"東ソウルターミナル→華川の市外バスで約1時間40分。予約氷釣りのオンライン販売は12/31 15:00。","f":"氷釣り ₩25,000（₩15,000商品券還元）・雪そり ₩5,000"},"pyeongchang":{"n":"第18回 平昌マス祭り","p":"江原 平昌郡・珍富 五台川","h":"五台川の氷上でのマス氷釣り・素手つかみ、釣ったマスは刺身や焼きで — 今年は開幕を1週間遅らせ1/8に。","g":"KTX江陵線 珍富（五台山）駅下車（清涼里から1時間20分）。東ソウルターミナルから珍富行きバス。","f":"氷釣り ₩25,000・テント釣り ₩39,000〜"},"hongcheon":{"n":"第15回 洪川江 氷結まつり","p":"江原 洪川郡・洪川江辺駐車場一帯","h":"高麗人参入りマスの氷釣り・桟橋釣り・素手つかみ・家族向け屋内釣り場、雪そり・伝統氷そりは無料。","g":"東ソウルターミナル→洪川総合バスターミナル約1時間（1日32便）、ターミナルから徒歩14分。","f":"氷・桟橋釣り ₩20,000（₩10,000商品券還元）・そり無料"},"taebaek":{"n":"第34回 太白山雪祭り","p":"江原 太白市・太白山国立公園 タンゴル広場","h":"大型雪像展示、全国大学生雪像コンテスト（1/22〜30）、雪景色登山大会（1/30）、雪そり・ワカサギ釣り。","g":"清涼里駅からKTX・ムグンファで太白駅下車、バスかタクシーでタンゴル広場まで約20分。","f":"無料（そりなど一部有料）"},"jecheon":{"n":"堤川 冬の王国フェスティバル シーズン2","p":"忠北 堤川市・堤川芸術の殿堂・義林池一帯","h":"毎日16・17・18・19時の「約束された雪」、2階建てメリーゴーラウンド、義林池の氷遊び場、赤いおでん祭り・旧市街の光の景観。","g":"清涼里駅 KTX-イウム 堤川駅約1時間5分。東ソウルターミナル→堤川バス約1時間50分。","f":"無料（メリーゴーラウンド ₩3,000・氷のコップ体験 ₩2,000）"},"cheongyang":{"n":"第19回 七甲山 氷噴水祭り","p":"忠南 青陽郡・アルプスマウル","h":"巨大な氷噴水と雪・氷の彫刻、氷の洞窟、雪そり・氷ボブスレー・栗焼き。","g":"定山（チョンサン）市外バスターミナルからタクシー。ソウル セントラルシティ→定山バス約1時間50分。","f":"入場 ₩12,000・入場＋そり ₩34,000（ネット平日 ₩27,200）"},"hampyeong":{"n":"2026 咸平 冬の光祭り","p":"全南 咸平郡・咸平エキスポ公園・邑市街地","h":"イ・イナム作家のメディアアート、光の神話の丘・巨大クリスマスツリー、光の通りパレード、31日の送年フェスタ。","g":"咸平駅・バスターミナルから車・タクシーで約10分（咸平エキスポ公園）。"},"yeosu":{"n":"第31回 麗水 向日庵 日の出祭り","p":"全南 麗水市・向日庵 日の出広場","h":"夕日と新年最初の日の出（1/1 07:36）、除夜の鐘・花火、新年のシルトク（餅）配布。","g":"麗水総合バスターミナル・エキスポ駅から111・111-1番バス（行事中は終点が国立公園駐車場に変更）、臨時駐車場6か所からシャトル。"},"haeundae":{"n":"第13回 海雲台 光祭り","p":"釜山 海雲台区・海雲台海水浴場・クナムロ","h":"「DEEP DIVE 海雲台」— 30mの光のトンネル、12mの船の造形、深海の光のアート、11本のクリスマスツリーの森。","g":"地下鉄2号線 海雲台駅3・5番出口から徒歩5分。"},"yeongyang":{"n":"第4回 英陽 氷結ウィンター祭り","p":"慶北 英陽郡・英陽邑 県里 氷上場","h":"反辺川の天然氷上場でスケート・氷そり・氷列車、マス氷釣り、雪そり・回転雪そり（結氷状況により変更）。","g":"ソウルから車で約3時間。英陽ターミナルからタクシー約5分。","f":"マス氷釣り ₩20,000・氷・雪の王国が各 ₩5,000・共通券 ₩27,000"},"seongsan":{"n":"第34回 城山日出祭り","p":"済州 西帰浦市・城山日出峰一帯","h":"前夜祭の公演と新年の花火（強風のため12/31 18時に変更）、1/1 日の出登山・初日の出、グローバル美食ロード。","g":"済州バスターミナルから201番など東一周路線 → 城山日出峰入口。シャトル12/31 16:00〜1/1 01:30、18時から車両通行止め。"}}},"zh":{"title":"正在举行的各地庆典·活动","sub":"截至2026年12月30日 — 12月底至2027年1~2月全国16个庆典","asof":"2026.12.30 为止","regionLabel":"地区","regions":{"all":"全部","seoul":"首尔","gyeonggi":"京畿","gangwon":"江原","chungcheong":"忠清","jeolla":"全罗","gyeongsang":"釜山·庆尚","jeju":"济州"},"labels":{"fee":"费用","when":"期间","hours":"时间","go":"怎么去","address":"地址","map":"Naver地图","official":"官方网站","free":"免费","on":"进行中","soon":"即将开幕 · D-{n}","ended":"已结束"},"count":"{n}处","empty":"该地区暂无庆典。","searchType":"庆典","sourceNote":"来源：各市郡与主办方官方公告及韩国观光公社《韩国旅游指南》（2026-12-30 确认）。天气与结冰情况可能导致日程变动，请出发前查看官方公告。","items":{"seoul-lantern":{"n":"2026 首尔灯笼节","p":"首尔 中区 · 清溪川（清溪广场~三一桥）","h":"“首尔的浪漫：光的交响曲”——韩纸灯笼、媒体艺术以及宝可梦·姜饼人灯光造型点亮清溪川。","g":"1号线钟阁站5号出口、5号线光化门站5号出口步行5分钟。"},"seoul-light":{"n":"2026 首尔之光 光化门 & 光化门集市","p":"首尔 钟路区 · 光化门广场","h":"光化门媒体立面《涟漪，时间的睡眠》和拥有15米大树、“时间静止的圣诞村”集市（集市17:30~22:00）。","g":"5号线光化门站9号出口即到 · 3号线景福宫站6号出口。"},"seoul-bell":{"n":"2026 除夕钟声敲钟仪式","p":"首尔 钟路区 · 普信阁","h":"33响钟声、媒体立面、K-POP表演与音乐剧晚会迎接2027——主题“光之大家”。","g":"1号线钟阁站4号出口。12/31 23时起钟阁站不停靠——请乘市厅站或光化门站。"},"pocheon":{"n":"第22届 抱川白云溪谷冬将军节","p":"京畿 抱川市 · 白云溪谷观光园区","h":"鳟鱼冰钓、公鱼抄网捕鱼、雪橇·旋转雪橇·滑冰场、巨型冰树拍照区（冰上项目视结冰情况可能调整）。","g":"首尔自驾1小时。公交11路（日东小学）→3路，或138-5路（老谷十字路口）→3路，白云溪谷观光地下车。","f":"入场 ₩3,000（返还₩2,000商品券）· 体验另付"},"gapyeong":{"n":"晨静树木园 五色星光庭园展","p":"京畿 加平郡 · 晨静树木园","h":"33万平方米庭园亮起300万盏LED的冬季灯光庭园——17点点灯，周六延长至23点。","g":"京春线清平站·清平客运站乘30-6路公交约25分钟（末班20:00）。首尔自驾1小时。","f":"成人 ₩11,000 · 青少年 ₩8,500 · 儿童 ₩7,500"},"hwacheon":{"n":"华川山鳟鱼冰雪节","p":"江原 华川郡 · 华川川一带","h":"CNN评选“冬季七大奇迹”——冰钓·徒手抓鱼、世界最大室内冰雕广场、雪橇·冰橇。夜间垂钓18~21点。","g":"东首尔客运站→华川城际巴士约1小时40分。预约冰钓网上售票12/31 15:00。","f":"冰钓 ₩25,000（返还₩15,000商品券）· 雪橇 ₩5,000"},"pyeongchang":{"n":"第18届 平昌鳟鱼节","p":"江原 平昌郡 · 珍富 五台川","h":"在冰封的五台川上钓鳟鱼、徒手抓鱼，钓到的鳟鱼可做生鱼片或烤鱼——今年开幕延后一周至1/8。","g":"KTX江陵线珍富（五台山）站下车（清凉里1小时20分）。东首尔客运站珍富方向巴士。","f":"冰钓 ₩25,000 · 帐篷垂钓 ₩39,000起"},"hongcheon":{"n":"第15届 洪川江冰封节","p":"江原 洪川郡 · 洪川江边停车场一带","h":"人参鳟鱼冰钓·栈桥垂钓·徒手抓鱼·家庭室内钓场，雪橇和传统冰橇免费。","g":"东首尔客运站→洪川综合客运站约1小时（每天32班），客运站步行14分钟。","f":"冰钓·栈桥垂钓 ₩20,000（返还₩10,000商品券）· 雪橇免费"},"taebaek":{"n":"第34届 太白山雪节","p":"江原 太白市 · 太白山国立公园 堂谷广场","h":"大型雪雕展、全国大学生雪雕比赛（1/22~30）、雪花登山大会（1/30）、雪橇·冰鱼垂钓。","g":"清凉里站乘KTX·木槿花号至太白站，再乘公交或出租车约20分钟到堂谷广场。","f":"免费（雪橇等部分收费）"},"jecheon":{"n":"堤川冰雪王国庆典 第2季","p":"忠北 堤川市 · 堤川艺术殿堂·义林池一带","h":"每天16·17·18·19点“约定之雪”，双层旋转木马，义林池冰雪乐园，红鱼糕节·老城区灯光景观。","g":"清凉里站乘KTX-Eum至堤川站1小时5分。东首尔客运站→堤川巴士1小时50分。","f":"免费（旋转木马 ₩3,000 · 冰杯体验 ₩2,000）"},"cheongyang":{"n":"第19届 七甲山冰喷泉节","p":"忠南 青阳郡 · 阿尔卑斯村","h":"巨大冰喷泉与雪雕、冰雕、冰洞，雪橇·冰上雪橇·烤栗子。","g":"定山城际巴士站乘出租车。首尔Central City→定山巴士约1小时50分。","f":"入场 ₩12,000 · 入场+雪橇 ₩34,000（网上平日 ₩27,200）"},"hampyeong":{"n":"2026 咸平冬之光节","p":"全南 咸平郡 · 咸平EXPO公园·邑市区","h":"李二男作家媒体艺术、光之神话山丘·巨型圣诞树、光之街游行、31日送年嘉年华。","g":"咸平站·客运站乘汽车或出租车约10分钟到咸平EXPO公园。"},"yeosu":{"n":"第31届 丽水向日庵日出节","p":"全南 丽水市 · 向日庵日出广场","h":"日落与新年第一个日出（1/1 07:36）、除夕钟声·烟花、新年年糕分食。","g":"丽水综合客运站·EXPO站乘111·111-1路公交（活动期间终点改为国立公园停车场），6处临时停车场提供班车。"},"haeundae":{"n":"第13届 海云台灯光节","p":"釜山 海云台区 · 海云台海水浴场·龟南路","h":"“DEEP DIVE 海云台”——30米灯光隧道、12米大船造型、深海灯光艺术、11棵圣诞树森林。","g":"地铁2号线海云台站3·5号出口步行5分钟。"},"yeongyang":{"n":"第4届 英阳冰封冬季节","p":"庆北 英阳郡 · 英阳邑县里滑冰场","h":"在反边川天然冰场上滑冰、冰橇、冰上列车，鳟鱼冰钓、雪橇·旋转雪橇（视结冰情况调整）。","g":"首尔自驾约3小时。英阳客运站乘出租车约5分钟。","f":"鳟鱼冰钓 ₩20,000 · 冰之王国·雪之王国各 ₩5,000 · 通票 ₩27,000"},"seongsan":{"n":"第34届 城山日出节","p":"济州 西归浦市 · 城山日出峰一带","h":"前夜演出与新年烟花（因强风改为12/31 18点）、1/1 日出登山·日出、全球美食街。","g":"济州客运站乘201路等东环线 → 城山日出峰入口。班车12/31 16:00~1/1 01:30，18点起车辆管制。"}}},"fr":{"title":"Festivals et événements en cours","sub":"Au 30 décembre 2026 — 16 festivals dans toute la Corée, de fin décembre à janvier–février 2027","asof":"30 déc. 2026","regionLabel":"Région","regions":{"all":"Tout","seoul":"Séoul","gyeonggi":"Gyeonggi","gangwon":"Gangwon","chungcheong":"Chungcheong","jeolla":"Jeolla","gyeongsang":"Busan·Gyeongsang","jeju":"Jeju"},"labels":{"fee":"Tarif","when":"Dates","hours":"Horaires","go":"Accès","address":"Adresse","map":"Carte Naver","official":"Site officiel","free":"Gratuit","on":"En cours","soon":"Bientôt · J-{n}","ended":"Terminé"},"count":"{n} lieux","empty":"Aucun festival dans cette région.","searchType":"Festival","sourceNote":"Sources : communiqués officiels des villes et des organisateurs, et VisitKorea (vérifié le 30 déc. 2026). Les dates peuvent changer selon la météo et le gel — vérifiez avant de partir.","items":{"seoul-lantern":{"n":"Festival des lanternes de Séoul 2026","p":"Jung-gu, Séoul · ruisseau Cheonggyecheon (place Cheonggye–pont Samil)","h":"« Le romantisme de Séoul : une symphonie de lumière » — lanternes en papier hanji, art numérique et sculptures lumineuses Pokémon·CookieRun.","g":"5 min à pied depuis la station Jonggak (ligne 1) sortie 5 ou Gwanghwamun (ligne 5) sortie 5."},"seoul-light":{"n":"Seoul Light Gwanghwamun & marché de Gwanghwamun 2026","p":"Jongno-gu, Séoul · place Gwanghwamun","h":"Façade multimédia « Yunseul, la surface de l’eau » et le marché « village du Père Noël figé dans le temps » avec un sapin de 15 m (marché 17 h 30–22 h).","g":"Sortie 9 de Gwanghwamun (ligne 5) juste devant · sortie 6 de Gyeongbokgung (ligne 3)."},"seoul-bell":{"n":"Cérémonie de la cloche du Nouvel An 2026","p":"Jongno-gu, Séoul · pavillon Bosingak","h":"33 coups de cloche, façade multimédia et galas de K-performance et de comédies musicales pour 2027 — thème « La lumière de tous ».","g":"Station Jonggak (ligne 1) sortie 4. À partir de 23 h le 31/12, les trains ne s’arrêtent pas à Jonggak — utilisez City Hall ou Gwanghwamun."},"pocheon":{"n":"22e festival Dongjanggun de la vallée de Baegun (Pocheon)","p":"Pocheon, Gyeonggi · complexe touristique de la vallée de Baegun","h":"Pêche blanche à la truite, épuisette à éperlans, luge sur neige et tube, patinoire, photo au grand sapin de glace (activités selon le gel).","g":"1 h en voiture depuis Séoul. Bus 11 (école Ildong) → 3 ou bus 138-5 (Nogok) → 3, arrêt vallée de Baegun.","f":"Entrée ₩3,000 (bon d’achat ₩2,000 remboursé) · activités en supplément"},"gapyeong":{"n":"Arboretum The Garden of Morning Calm — jardin aux lumières étoilées","p":"Gapyeong, Gyeonggi · jardin The Garden of Morning Calm","h":"Un jardin d’hiver où 3 millions de LED illuminent 330 000 ㎡ — allumage à 17 h, le samedi jusqu’à 23 h.","g":"25 min en bus 30-6 depuis la gare de Cheongpyeong (ligne Gyeongchun) ou le terminal (dernier bus 20 h). 1 h en voiture depuis Séoul.","f":"Adulte ₩11,000 · ado ₩8,500 · enfant ₩7,500"},"hwacheon":{"n":"Festival de la glace de Hwacheon (sancheoneo)","p":"Hwacheon, Gangwon · ruisseau Hwacheoncheon","h":"L’un des « sept prodiges de l’hiver » selon CNN — pêche blanche, capture à mains nues, plus grande galerie de sculptures de glace couverte, luges. Pêche de nuit 18–21 h.","g":"Terminal Dong Seoul → bus pour Hwacheon, environ 1 h 40. Billets de pêche réservée en ligne le 31/12 à 15 h.","f":"Pêche blanche ₩25,000 (bon ₩15,000 remboursé) · luge ₩5,000"},"pyeongchang":{"n":"18e Festival de la truite de Pyeongchang","p":"Pyeongchang, Gangwon · ruisseau Odaecheon à Jinbu","h":"Pêche blanche à la truite et capture à mains nues sur l’Odaecheon gelé ; dégustez votre prise en sashimi ou grillée — ouverture reportée au 8/1.","g":"KTX ligne Gangneung jusqu’à Jinbu (Odaesan), 1 h 20 depuis Cheongnyangni. Bus depuis le terminal Dong Seoul.","f":"Pêche blanche ₩25,000 · pêche sous tente à partir de ₩39,000"},"hongcheon":{"n":"15e festival de la glace de la rivière Hongcheon","p":"Hongcheon, Gangwon · parking de la rive du Hongcheon","h":"Truites au ginseng : pêche blanche et sur ponton, capture à mains nues, pêche couverte en famille ; luges sur neige et traditionnelles gratuites.","g":"Terminal Dong Seoul → gare routière de Hongcheon en 1 h environ (32 bus/jour), puis 14 min à pied.","f":"Pêche ₩20,000 (bon ₩10,000 remboursé) · luge gratuite"},"taebaek":{"n":"34e festival de la neige du mont Taebaek","p":"Taebaek, Gangwon · place Dangol, parc national du Taebaeksan","h":"Grandes sculptures de neige, concours national étudiant de sculpture (22–30/1), randonnée des flocons (30/1), luges et pêche blanche.","g":"KTX/Mugunghwa de Cheongnyangni à la gare de Taebaek, puis 20 min en bus ou taxi jusqu’à Dangol.","f":"Gratuit (certaines activités payantes)"},"jecheon":{"n":"Festival du Royaume d’hiver de Jecheon — saison 2","p":"Jecheon, Chungbuk · centre des arts de Jecheon et Uirimji","h":"« Neige promise » à 16, 17, 18, 19 h chaque jour, carrousel à deux étages, aire de jeux de glace d’Uirimji, festival du gâteau de poisson rouge, lumières du vieux centre.","g":"KTX-Eum Cheongnyangni → Jecheon 1 h 5. Bus du terminal Dong Seoul 1 h 50.","f":"Gratuit (carrousel ₩3,000 · verre de glace ₩2,000)"},"cheongyang":{"n":"19e festival des fontaines de glace du Chilgapsan","p":"Cheongyang, Chungnam · Alps Village","h":"Fontaine de glace géante, sculptures de neige et de glace, grotte de glace, luges, bobsleigh de glace et châtaignes grillées.","g":"Taxi depuis le terminal de Jeongsan. Bus Séoul Central City → Jeongsan environ 1 h 50.","f":"Entrée ₩12,000 · entrée + luge ₩34,000 (en ligne semaine ₩27,200)"},"hampyeong":{"n":"Festival des lumières d’hiver de Hampyeong 2026","p":"Hampyeong, Jeolla · parc Expo de Hampyeong et centre-ville","h":"Art numérique de Lee Lee-nam, colline des mythes de lumière, grand sapin de Noël, défilé de la rue des lumières et fête du 31/12.","g":"À 10 min en voiture ou taxi de la gare/terminal de Hampyeong jusqu’au parc Expo."},"yeosu":{"n":"31e festival du lever du soleil de Hyangiram (Yeosu)","p":"Yeosu, Jeolla · place du lever du soleil de Hyangiram","h":"Coucher du soleil et premier lever de 2027 (1/1 07:36), cloche du Nouvel An, feux d’artifice et soupe de gâteau de riz.","g":"Bus 111 ou 111-1 depuis le terminal de Yeosu / gare Expo (terminus au parking du parc national pendant l’événement) ; navettes depuis 6 parkings."},"haeundae":{"n":"13e festival des lumières de Haeundae","p":"Haeundae, Busan · plage de Haeundae et Gunam-ro","h":"« DEEP DIVE Haeundae » — tunnel de lumière de 30 m, bateau sculpté de 12 m, art lumineux des abysses, forêt de 11 sapins de Noël.","g":"5 min à pied depuis la station Haeundae (ligne 2) sorties 3 ou 5."},"yeongyang":{"n":"4e festival d’hiver Kkongkkong de Yeongyang","p":"Yeongyang, Gyeongbuk · patinoire de Hyeon-ri","h":"Patinage, luges à glace et train de glace sur la patinoire naturelle du Banbyeoncheon, pêche blanche à la truite, luges sur neige (selon le gel).","g":"Environ 3 h en voiture depuis Séoul. 5 min en taxi depuis le terminal de Yeongyang.","f":"Pêche blanche ₩20,000 · royaume de glace/neige ₩5,000 chacun · passe ₩27,000"},"seongsan":{"n":"34e festival du lever du soleil de Seongsan","p":"Seogwipo, Jeju · Seongsan Ilchulbong","h":"Spectacles de veille et feux d’artifice du Nouvel An (avancés au 31/12 18 h à cause du vent), ascension du lever du soleil le 1/1, route gastronomique mondiale.","g":"Terminal de Jeju → bus 201 (ligne est) jusqu’à l’entrée de Seongsan Ilchulbong. Navette 31/12 16 h–1/1 1 h 30, circulation fermée dès 18 h."}}},"th":{"title":"เทศกาลและกิจกรรมที่กำลังจัดอยู่","sub":"ณ วันที่ 30 ธ.ค. 2026 — 16 เทศกาลทั่วเกาหลี ตั้งแต่ปลาย ธ.ค. ถึง ม.ค.–ก.พ. 2027","asof":"30 ธ.ค. 2026","regionLabel":"ภูมิภาค","regions":{"all":"ทั้งหมด","seoul":"โซล","gyeonggi":"คยองกี","gangwon":"คังวอน","chungcheong":"ชุงชอง","jeolla":"ชอลลา","gyeongsang":"ปูซาน·คยองซัง","jeju":"เชจู"},"labels":{"fee":"ค่าเข้า","when":"วันที่","hours":"เวลา","go":"การเดินทาง","address":"ที่อยู่","map":"แผนที่ Naver","official":"เว็บทางการ","free":"ฟรี","on":"กำลังจัด","soon":"จะเปิดเร็ว ๆ นี้ · D-{n}","ended":"สิ้นสุดแล้ว"},"count":"{n} แห่ง","empty":"ไม่มีเทศกาลในภูมิภาคนี้","searchType":"เทศกาล","sourceNote":"ที่มา: ประกาศทางการของแต่ละจังหวัด/ผู้จัด และ VisitKorea (ตรวจสอบ 30 ธ.ค. 2026) กำหนดการอาจเปลี่ยนตามอากาศและน้ำแข็ง — โปรดตรวจสอบประกาศทางการก่อนเดินทาง","items":{"seoul-lantern":{"n":"เทศกาลโคมเมืองโซล 2026","p":"จุงกู โซล · ลำธารชองกเยชอน (จัตุรัสชองกเย–สะพานซามิล)","h":"ธีม “โรแมนซ์แห่งโซล: ซิมโฟนีแห่งแสง” — โคมกระดาษฮันจี ศิลปะสื่อ และโคมโปเกมอน·คุกกี้รันตลอดลำธาร","g":"ทางออก 5 สถานีจงกัก (สาย 1) หรือทางออก 5 สถานีควังฮามุน (สาย 5) เดิน 5 นาที"},"seoul-light":{"n":"Seoul Light Gwanghwamun & ตลาด Gwanghwamun 2026","p":"จงโน โซล · จัตุรัสควังฮามุน","h":"ภาพฉายสื่อบนประตูควังฮามุน “ยุนซึล ผิวน้ำแห่งเวลา” และตลาด “หมู่บ้านซานต้าที่เวลาหยุดนิ่ง” ต้นไม้สูง 15 ม. (ตลาด 17:30–22:00)","g":"หน้าทางออก 9 สถานีควังฮามุน (สาย 5) · ทางออก 6 สถานีคยองบกกุง (สาย 3)"},"seoul-bell":{"n":"พิธีตีระฆังส่งท้ายปี 2026","p":"จงโน โซล · ศาลาโพซินกัก","h":"ตีระฆัง 33 ครั้ง ภาพฉายสื่อ และการแสดง K-PERFORMANCE·ละครเพลงต้อนรับปี 2027 ธีม “แสงของทุกคน”","g":"ทางออก 4 สถานีจงกัก (สาย 1) วันที่ 31/12 ตั้งแต่ 23:00 รถไฟไม่จอดจงกัก — ใช้สถานีซี티ฮอลล์หรือควังฮามุน"},"pocheon":{"n":"เทศกาลตงจังกุน หุบเขาแพกอุน โพชอน ครั้งที่ 22","p":"โพชอน คยองกี · หุบเขาแพกอุน","h":"ตกปลาเทราต์บนน้ำแข็ง ช้อนปลาไข่ปลา ลากเลื่อนหิมะ/สไลเดอร์หมุน ลานสเก็ต และต้นไม้ยักษ์น้ำแข็ง (กิจกรรมน้ำแข็งขึ้นกับสภาพอากาศ)","g":"ขับรถ 1 ชม. จากโซล รถเมล์ 11 (รร.อิลดง)→3 หรือ 138-5 (โนกกก)→3 ลงปากทางหุบเขาแพกอุน","f":"ค่าเข้า ₩3,000 (คืนบัตรกำนัล ₩2,000) · กิจกรรมแยกจ่าย"},"gapyeong":{"n":"สวนพฤกษศาสตร์ The Garden of Morning Calm — สวนแสงดาวห้าสี","p":"คาพยอง คยองกี · สวน The Garden of Morning Calm","h":"สวนฤดูหนาวที่ไฟ LED 3 ล้านดวงส่องสว่าง 330,000 ตร.ม. — เปิดไฟ 17:00 วันเสาร์ถึง 23:00","g":"รถเมล์ 30-6 จากสถานีชองพยอง (สายคยองชุน) หรือสถานีขนส่งชองพยอง 25 นาที (เที่ยวสุดท้าย 20:00) ขับรถจากโซล 1 ชม.","f":"ผู้ใหญ่ ₩11,000 · เยาวชน ₩8,500 · เด็ก ₩7,500"},"hwacheon":{"n":"เทศกาลน้ำแข็งปลาซันชอนอ ฮวาชอน","p":"ฮวาชอน คังวอน · ลำธารฮวาชอนชอน","h":"1 ใน “7 สิ่งมหัศจรรย์ฤดูหนาว” ของ CNN — ตกปลาบนน้ำแข็ง จับปลาด้วยมือ ลานแกะสลักน้ำแข็งในร่มที่ใหญ่ที่สุดในโลก เลื่อนหิมะ ตกปลากลางคืน 18:00–21:00","g":"สถานีขนส่งดงโซล→รถบัสฮวาชอน ประมาณ 1 ชม. 40 น. จองตั๋วตกปลาแบบจองล่วงหน้าออนไลน์ 31/12 15:00","f":"ตกปลาน้ำแข็ง ₩25,000 (คืนบัตรกำนัล ₩15,000) · เลื่อนหิมะ ₩5,000"},"pyeongchang":{"n":"เทศกาลปลาเทราต์พย็องชัง ครั้งที่ 18","p":"พยองชัง คังวอน · ลำธารโอแดชอน จินบู","h":"ตกปลาเทราต์และจับด้วยมือบนน้ำแข็งโอแดชอน ทานปลาที่จับได้เป็นซาชิมิหรือย่าง — ปีนี้เปิดช้าไป 1 สัปดาห์เป็น 8/1","g":"KTX สายคังนึง ลงสถานีจินบู (โอแดซาน) 1 ชม. 20 น. จากชองยังนี รถบัสจากดงโซล","f":"ตกปลาน้ำแข็ง ₩25,000 · เต็นท์ ₩39,000 ขึ้นไป"},"hongcheon":{"n":"เทศกาลน้ำแข็งแม่น้ำฮงชอน ครั้งที่ 15","p":"ฮงชอน คังวอน · ลานจอดรถริมน้ำฮงชอน","h":"ปลาเทราต์โสม ตกปลาน้ำแข็ง/สะพานลอยน้ำ จับมือ อาคารตกปลาในร่มสำหรับครอบครัว เลื่อนหิมะและเลื่อนน้ำแข็งพื้นบ้านฟรี","g":"สถานีขนส่งดงโซล→สถานีขนส่งฮงชอน ประมาณ 1 ชม. (วันละ 32 เที่ยว) เดิน 14 นาที","f":"ตกปลา ₩20,000 (คืนบัตรกำนัล ₩10,000) · เลื่อนฟรี"},"taebaek":{"n":"เทศกาลหิมะแทแบกซัน ครั้งที่ 34","p":"แทแบก คังวอน · ลานดังโกล อุทยานแห่งชาติแทแบกซัน","h":"นิทรรศการแกะสลักหิมะยักษ์ การแข่งขันแกะสลักหิมะนักศึกษา (22–30/1) เดินป่าหิมะ (30/1) เลื่อนหิมะและตกปลาน้ำแข็ง","g":"KTX/มูกุงฮวาจากชองยังนีลงแทแบก แล้วนั่งรถเมล์/แท็กซี่ 20 นาทีถึงลานดังโกล","f":"ฟรี (กิจกรรมบางอย่างเสียเงิน)"},"jecheon":{"n":"เทศกาลอาณาจักรฤดูหนาวเจชอน ซีซัน 2","p":"เจชอน ชุงบุก · ศูนย์ศิลปะเจชอนและอึยริมจี","h":"“หิมะที่สัญญาไว้” ทุกวันเวลา 16·17·18·19 น. ม้าหมุน 2 ชั้น สนามน้ำแข็งอึยริมจี เทศกาลท็อกบุกสีแดงและแสงไฟเมืองเก่า","g":"KTX-Eum ชองยังนี→เจชอน 1 ชม. 5 น. รถบัสดงโซล 1 ชม. 50 น.","f":"ฟรี (ม้าหมุน ₩3,000 · แก้วน้ำแข็ง ₩2,000)"},"cheongyang":{"n":"เทศกาลน้ำพุน้ำแข็งชิลกับซัน ครั้งที่ 19","p":"ชองยัง ชุงนัม · หมู่บ้านแอลป์","h":"น้ำพุน้ำแข็งยักษ์ ประติมากรรมหิมะ/น้ำแข็ง ถ้ำน้ำแข็ง เลื่อนหิมะ บ็อบสเลห์น้ำแข็ง และปิ้งเกาลัด","g":"แท็กซี่จากสถานีขนส่งชองซาน รถบัสโซลเซ็นทรัลซิตี้→ชองซาน 1 ชม. 50 น.","f":"เข้า ₩12,000 · เข้า+เลื่อน ₩34,000 (ออนไลน์วันธรรมดา ₩27,200)"},"hampyeong":{"n":"เทศกาลแสงไฟฤดูหนาวฮัมพย็อง 2026","p":"ฮัมพย็อง ชอลลา · สวนเอ็กซ์โปฮัมพย็องและตัวเมือง","h":"ศิลปะสื่อของลีลีนัม เนินตำนานแสง ต้นคริสต์มาสยักษ์ ขบวนพาเหรดถนนแสง และงานส่งท้ายปี 31/12","g":"จากสถานี/สถานีขนส่งฮัมพย็อง ขับรถหรือแท็กซี่ประมาณ 10 นาทีถึงสวนเอ็กซ์โป"},"yeosu":{"n":"เทศกาลพระอาทิตย์ขึ้นฮยังอีรัม ยอซู ครั้งที่ 31","p":"ยอซู ชอลลา · ลานอาทิตย์ขึ้นฮยังอีรัม","h":"พระอาทิตย์ตกและอาทิตย์ขึ้นแรกของปี 2027 (1/1 07:36) ตีระฆังส่งท้ายปี พลุ และแจกต็อกกุกปีใหม่","g":"รถเมล์ 111 หรือ 111-1 จากสถานีขนส่งยอซู/สถานีเอ็กซ์โป (ช่วงงานปลายทางย้ายไปลานจอดอุทยาน) รถรับส่งจากลานจอด 6 แห่ง"},"haeundae":{"n":"เทศกาลแสงไฟแฮอุนแด ครั้งที่ 13","p":"แฮอุนแด ปูซาน · หาดแฮอุนแดและถนนกูนัมโน","h":"“DEEP DIVE แฮอุนแด” — อุโมงค์แสง 30 ม. แบบเรือ 12 ม. ศิลปะแสงใต้ทะเลลึก ป่าต้นคริสต์มาส 11 ต้น","g":"ทางออก 3 หรือ 5 สถานีแฮอุนแด (สาย 2) เดิน 5 นาที"},"yeongyang":{"n":"เทศกาลฤดูหนาวกองกอง ย็องยัง ครั้งที่ 4","p":"ย็องยัง คยองบก · ลานน้ำแข็งฮยอนรี","h":"สเก็ต เลื่อนน้ำแข็ง รถไฟน้ำแข็งบนลานน้ำแข็งธรรมชาติลำน้ำบันบยอน ตกปลาเทราต์ เลื่อนหิมะ/สไลเดอร์หมุน (ขึ้นกับน้ำแข็ง)","g":"ขับรถจากโซลประมาณ 3 ชม. แท็กซี่จากสถานีขนส่งย็องยัง 5 นาที","f":"ตกปลา ₩20,000 · อาณาจักรน้ำแข็ง/หิมะ ₩5,000 · รวม ₩27,000"},"seongsan":{"n":"เทศกาลพระอาทิตย์ขึ้นซองซาน ครั้งที่ 34","p":"ซอกวีโพ เชจู · ซองซานอิลชุลบง","h":"การแสดงคืนก่อนและพลุปีใหม่ (เลื่อนเป็น 31/12 18:00 เพราะลมแรง) ปีนขึ้นชมอาทิตย์ขึ้น 1/1 ถนนอาหารโลก","g":"สถานีขนส่งเชจู รถเมล์ 201 (สายวนตะวันออก) → ทางเข้าซองซานอิลชุลบง รถรับส่ง 31/12 16:00–1/1 01:30 ปิดถนนตั้งแต่ 18:00","f":"ฟรี (ปีนขึ้นชมเฉพาะ 600 คนที่ยืนยันแล้ว)"}}},"vi":{"title":"Lễ hội & sự kiện đang diễn ra","sub":"Tính đến 30/12/2026 — 16 lễ hội khắp Hàn Quốc từ cuối tháng 12 đến tháng 1–2/2027","asof":"30/12/2026","regionLabel":"Vùng","regions":{"all":"Tất cả","seoul":"Seoul","gyeonggi":"Gyeonggi","gangwon":"Gangwon","chungcheong":"Chungcheong","jeolla":"Jeolla","gyeongsang":"Busan·Gyeongsang","jeju":"Jeju"},"labels":{"fee":"Phí","when":"Thời gian","hours":"Giờ mở","go":"Đường đi","address":"Địa chỉ","map":"Bản đồ Naver","official":"Trang chính thức","free":"Miễn phí","on":"Đang diễn ra","soon":"Sắp khai mạc · D-{n}","ended":"Đã kết thúc"},"count":"{n} nơi","empty":"Không có lễ hội ở vùng này.","searchType":"Lễ hội","sourceNote":"Nguồn: thông báo chính thức của các địa phương/ban tổ chức và VisitKorea (kiểm tra 30/12/2026). Lịch có thể thay đổi theo thời tiết và băng — kiểm tra thông báo trước khi đi.","items":{"seoul-lantern":{"n":"Lễ hội đèn lồng Seoul 2026","p":"Jung-gu, Seoul · suối Cheonggyecheon (quảng trường Cheonggye–cầu Samil)","h":"“Lãng mạn Seoul: Bản giao hưởng ánh sáng” — đèn lồng giấy hanji, nghệ thuật số và đèn tạo hình Pokémon·CookieRun.","g":"Đi bộ 5 phút từ ga Jonggak (tuyến 1) cửa 5 hoặc ga Gwanghwamun (tuyến 5) cửa 5."},"seoul-light":{"n":"Seoul Light Gwanghwamun & chợ Gwanghwamun 2026","p":"Jongno-gu, Seoul · quảng trường Gwanghwamun","h":"Màn hình nghệ thuật “Yunseul, mặt nước thời gian” và chợ “Làng ông già Noel ngưng đọng thời gian” với cây thông 15 m (chợ 17:30–22:00).","g":"Ngay cửa 9 ga Gwanghwamun (tuyến 5) · cửa 6 ga Gyeongbokgung (tuyến 3)."},"seoul-bell":{"n":"Lễ gõ chuông đêm giao thừa 2026","p":"Jongno-gu, Seoul · gác chuông Bosingak","h":"33 hồi chuông, màn hình nghệ thuật và đêm diễn K-performance·nhạc kịch đón 2027 — chủ đề “Ánh sáng của mọi người”.","g":"Cửa 4 ga Jonggak (tuyến 1). Từ 23:00 ngày 31/12 tàu không dừng Jonggak — dùng ga City Hall hoặc Gwanghwamun."},"pocheon":{"n":"Lễ hội Dongjanggun thung lũng Baegun, Pocheon lần thứ 22","p":"Pocheon, Gyeonggi · khu du lịch thung lũng Baegun","h":"Câu cá hồi trên băng, vớt cá hương, trượt tuyết·trượt ống·sân băng, cây băng khổng lồ (hoạt động băng tùy mức đóng băng).","g":"1 giờ lái xe từ Seoul. Buýt 11 (trường Ildong)→3 hoặc 138-5 (ngã tư Nogok)→3, xuống cửa thung lũng Baegun.","f":"Vé vào ₩3,000 (hoàn phiếu ₩2,000) · trò chơi tính riêng"},"gapyeong":{"n":"Vườn The Garden of Morning Calm — Vườn ánh sao ngũ sắc","p":"Gapyeong, Gyeonggi · vườn The Garden of Morning Calm","h":"Khu vườn mùa đông với 3 triệu đèn LED thắp sáng 330.000 m² — thắp lúc 17:00, thứ Bảy đến 23:00.","g":"Buýt 30-6 từ ga Cheongpyeong (tuyến Gyeongchun) hoặc bến Cheongpyeong khoảng 25 phút (chuyến cuối 20:00). Lái xe từ Seoul 1 giờ.","f":"Người lớn ₩11,000 · thiếu niên ₩8,500 · trẻ em ₩7,500"},"hwacheon":{"n":"Lễ hội băng tuyết cá suối Hwacheon","p":"Hwacheon, Gangwon · suối Hwacheoncheon","h":"Một trong “Bảy kỳ quan mùa đông” của CNN — câu cá trên băng, bắt cá bằng tay, nhà băng khắc trong nhà lớn nhất thế giới, trượt tuyết. Câu đêm 18:00–21:00.","g":"Bến Dong Seoul → xe khách Hwacheon khoảng 1 giờ 40 phút. Vé câu cá đặt trước mở bán online 31/12 15:00.","f":"Câu băng ₩25,000 (hoàn phiếu ₩15,000) · trượt tuyết ₩5,000"},"pyeongchang":{"n":"Lễ hội cá hồi vân Pyeongchang lần thứ 18","p":"Pyeongchang, Gangwon · suối Odaecheon, Jinbu","h":"Câu cá hồi trên băng và bắt bằng tay trên Odaecheon đóng băng, ăn cá vừa bắt dạng sashimi hoặc nướng — năm nay khai mạc lùi 1 tuần đến 8/1.","g":"KTX tuyến Gangneung đến ga Jinbu (Odaesan) — 1 giờ 20 phút từ Cheongnyangni. Xe khách từ bến Dong Seoul.","f":"Câu băng ₩25,000 · câu lều từ ₩39,000"},"hongcheon":{"n":"Lễ hội băng sông Hongcheon lần thứ 15","p":"Hongcheon, Gangwon · bãi đỗ xe bờ sông Hongcheon","h":"Cá hồi nhân sâm: câu băng, câu cầu, bắt tay, nhà câu trong nhà cho gia đình; trượt tuyết, trượt băng truyền thống miễn phí.","g":"Bến Dong Seoul → bến Hongcheon khoảng 1 giờ (32 chuyến/ngày), đi bộ 14 phút.","f":"Câu băng/cầu ₩20,000 (hoàn phiếu ₩10,000) · trượt miễn phí"},"taebaek":{"n":"Lễ hội tuyết núi Taebaeksan lần thứ 34","p":"Taebaek, Gangwon · quảng trường Dangol, vườn quốc gia Taebaeksan","h":"Triển lãm tượng băng tuyết khổng lồ, thi khắc băng sinh viên (22–30/1), leo núi ngắm tuyết (30/1), trượt tuyết và câu cá băng.","g":"KTX/tàu Mugunghwa từ Cheongnyangni đến ga Taebaek, rồi 20 phút buýt/taxi tới Dangol.","f":"Miễn phí (một số trò chơi thu phí)"},"jecheon":{"n":"Lễ hội Vương quốc mùa đông Jecheon mùa 2","p":"Jecheon, Chungbuk · Trung tâm nghệ thuật Jecheon và Uirimji","h":"“Tuyết như đã hứa” lúc 16·17·18·19:00 mỗi ngày, đu quay ngựa 2 tầng, sân băng Uirimji, lễ hội chả cá đỏ, đèn phố cổ.","g":"KTX-Eum Cheongnyangni → Jecheon 1 giờ 5. Xe khách Dong Seoul 1 giờ 50.","f":"Miễn phí (đu quay ₩3,000 · ly băng ₩2,000)"},"cheongyang":{"n":"Lễ hội đài phun băng Chilgapsan lần thứ 19","p":"Cheongyang, Chungnam · Làng Alps","h":"Đài phun băng khổng lồ, tượng tuyết và băng, hang băng, trượt tuyết, trượt băng bob, nướng hạt dẻ.","g":"Taxi từ bến xe Jeongsan. Xe khách Seoul Central City → Jeongsan khoảng 1 giờ 50.","f":"Vào ₩12,000 · vào + trượt ₩34,000 (online ngày thường ₩27,200)"},"hampyeong":{"n":"Lễ hội ánh sáng mùa đông Hampyeong 2026","p":"Hampyeong, Jeolla · công viên Expo Hampyeong và phố huyện","h":"Nghệ thuật số của Lee Lee-nam, đồi thần thoại ánh sáng, cây thông Noel khổng lồ, diễu hành phố sáng, lễ hội cuối năm 31/12.","g":"Khoảng 10 phút bằng ô tô/taxi từ ga hoặc bến Hampyeong tới công viên Expo."},"yeosu":{"n":"Lễ hội đón bình minh Hyangiram, Yeosu lần thứ 31","p":"Yeosu, Jeolla · quảng trường bình minh Hyangiram","h":"Hoàng hôn và bình minh đầu tiên 2027 (1/1 07:36), gõ chuông giao thừa, pháo hoa, chia bánh canh bánh gạo.","g":"Buýt 111 hoặc 111-1 từ bến Yeosu / ga Expo (điểm cuối chuyển tới bãi đỗ công viên quốc gia trong dịp lễ); xe đưa đón từ 6 bãi đỗ."},"haeundae":{"n":"Lễ hội ánh sáng Haeundae lần thứ 13","p":"Haeundae, Busan · bãi biển Haeundae và phố Gunam-ro","h":"“DEEP DIVE Haeundae” — đường hầm ánh sáng 30 m, tàu điêu khắc 12 m, nghệ thuật ánh sáng đáy biển, rừng 11 cây thông Noel.","g":"Đi bộ 5 phút từ ga Haeundae (tuyến 2) cửa 3 hoặc 5."},"yeongyang":{"n":"Lễ hội mùa đông Kkongkkong Yeongyang lần thứ 4","p":"Yeongyang, Gyeongbuk · sân băng Hyeon-ri","h":"Trượt băng, xe trượt băng và tàu băng trên sân băng tự nhiên Banbyeoncheon, câu cá hồi trên băng, trượt tuyết (tùy băng).","g":"Khoảng 3 giờ lái xe từ Seoul. Khoảng 5 phút taxi từ bến Yeongyang.","f":"Câu cá hồi ₩20,000 · Vương quốc băng/tuyết ₩5,000 mỗi nơi · vé kết hợp ₩27,000"},"seongsan":{"n":"Lễ hội bình minh Seongsan lần thứ 34","p":"Seogwipo, Jeju · Seongsan Ilchulbong","h":"Đêm diễn giao thừa và pháo hoa năm mới (dời lên 31/12 18:00 do gió mạnh), leo đón bình minh ngày 1/1, phố ẩm thực quốc tế.","g":"Bến xe Jeju → buýt 201 (tuyến vòng phía đông) tới cổng Seongsan Ilchulbong. Xe đưa đón 31/12 16:00–1/1 01:30; cấm xe từ 18:00.","f":"Miễn phí (leo đón bình minh chỉ 600 người đã xác nhận)"}}},"de":{"title":"Festivals & Veranstaltungen gerade jetzt","sub":"Stand 30. Dez. 2026 — 16 Festivals in ganz Korea von Ende Dezember bis Januar–Februar 2027","asof":"30.12.2026","regionLabel":"Region","regions":{"all":"Alle","seoul":"Seoul","gyeonggi":"Gyeonggi","gangwon":"Gangwon","chungcheong":"Chungcheong","jeolla":"Jeolla","gyeongsang":"Busan·Gyeongsang","jeju":"Jeju"},"labels":{"fee":"Eintritt","when":"Termine","hours":"Öffnung","go":"Anfahrt","address":"Adresse","map":"Naver-Karte","official":"Offizielle Seite","free":"Kostenlos","on":"Jetzt","soon":"Bald · noch {n} Tage","ended":"Vorbei"},"count":"{n} Orte","empty":"Keine Festivals in dieser Region.","searchType":"Festival","sourceNote":"Quellen: offizielle Hinweise der Städte/Landkreise und Veranstalter sowie VisitKorea (geprüft 30.12.2026). Termine können sich mit Wetter und Eis ändern — vor der Abreise offizielle Hinweise prüfen.","items":{"seoul-lantern":{"n":"Seoul Laternenfestival 2026","p":"Jung-gu, Seoul · Cheonggyecheon (Platz Cheonggye–Samil-Brücke)","h":"„Seouls Romantik: Symphonie des Lichts“ — Hanji-Papierlaternen, Medienkunst und Lichtskulpturen von Pokémon·CookieRun.","g":"5 Min. zu Fuß von Jonggak (Linie 1) Ausgang 5 oder Gwanghwamun (Linie 5) Ausgang 5."},"seoul-light":{"n":"Seoul Light Gwanghwamun & Gwanghwamun-Markt 2026","p":"Jongno-gu, Seoul · Gwanghwamun-Platz","h":"Medienfassade „Yunseul, die Oberfläche der Zeit“ und der Markt „Weihnachtsmann-Dorf, in dem die Zeit stehen bleibt“ mit 15-m-Baum (Markt 17:30–22:00).","g":"Direkt an Gwanghwamun (Linie 5) Ausgang 9 · Gyeongbokgung (Linie 3) Ausgang 6."},"seoul-bell":{"n":"Glockenläuten in der Silvesternacht 2026","p":"Jongno-gu, Seoul · Pavillon Bosingak","h":"33 Glockenschläge, Medienfassade und K-Performance- & Musical-Galas begrüßen 2027 — Motto „Licht für alle“.","g":"Jonggak (Linie 1) Ausgang 4. Ab 23 Uhr am 31.12. halten die Züge nicht in Jonggak — City Hall oder Gwanghwamun nutzen."},"pocheon":{"n":"22. Dongjanggun-Festival im Baegun-Tal, Pocheon","p":"Pocheon, Gyeonggi · Touristenzentrum Baegun-Tal","h":"Forellen-Eisfischen, Stint-Keschern, Schnee- und Tubeschlitten, Eisbahn und riesige Eisbaum-Fotozone (Eisaktivitäten je nach Frost).","g":"1 Std. mit dem Auto von Seoul. Bus 11 (Ildong-Grundschule) → 3 oder 138-5 (Nogok) → 3 bis Baegun-Tal.","f":"Eintritt ₩3.000 (₩2.000 Gutschein zurück) · Attraktionen extra"},"gapyeong":{"n":"Baumgarten The Garden of Morning Calm — Fünf-Farben-Sternenlichtgarten","p":"Gapyeong, Gyeonggi · The Garden of Morning Calm","h":"Ein Wintergarten, in dem 3 Mio. LEDs 330.000 ㎡ beleuchten — Einschalten 17 Uhr, samstags bis 23 Uhr.","g":"25 Min. mit Bus 30-6 von Bahnhof Cheongpyeong (Gyeongchun-Linie) oder Terminal (letzter Bus 20 Uhr). 1 Std. mit dem Auto.","f":"Erwachsene ₩11.000 · Jugend ₩8.500 · Kinder ₩7.500"},"hwacheon":{"n":"Eis-Festival Hwacheon (Sancheoneo)","p":"Hwacheon, Gangwon · Hwacheoncheon","h":"Eines der „sieben Winterwunder“ von CNN — Eisfischen, Fischfang mit bloßen Händen, größte Indoor-Eisskulpturenhalle der Welt, Schlitten. Nachtangeln 18–21 Uhr.","g":"Terminal Dong Seoul → Bus Hwacheon ca. 1 Std. 40. Vorreserviertes Eisfischen online ab 31.12. 15 Uhr.","f":"Eisfischen ₩25.000 (₩15.000 Gutschein zurück) · Schlitten ₩5.000"},"pyeongchang":{"n":"18. Pyeongchang-Forellenfestival","p":"Pyeongchang, Gangwon · Odaecheon, Jinbu","h":"Forellen-Eisfischen und Fang mit bloßen Händen auf dem gefrorenen Odaecheon; Fang als Sashimi oder gegrillt — Eröffnung eine Woche auf 8.1. verschoben.","g":"KTX Gangneung-Linie bis Jinbu (Odaesan), 1 Std. 20 von Cheongnyangni. Busse vom Terminal Dong Seoul.","f":"Eisfischen ₩25.000 · Zeltfischen ab ₩39.000"},"hongcheon":{"n":"15. Hongcheon-Fluss-Eisfestival","p":"Hongcheon, Gangwon · Flussparkplatz Hongcheon","h":"Ginseng-Forellen: Eisfischen, Steg- und Handfang, Familien-Indoorfischerei; Schnee- und traditionelle Eisschlitten kostenlos.","g":"Terminal Dong Seoul → Busbahnhof Hongcheon ca. 1 Std. (32 Busse/Tag), dann 14 Min. zu Fuß.","f":"Eis-/Stegfischen ₩20.000 (₩10.000 Gutschein zurück) · Schlitten frei"},"taebaek":{"n":"34. Taebaeksan-Schneefestival","p":"Taebaek, Gangwon · Dangol-Platz, Nationalpark Taebaeksan","h":"Riesige Schneeskulpturen, nationaler Studentenwettbewerb (22.–30.1.), Schneeblüten-Wanderung (30.1.), Schlitten und Eisfischen.","g":"KTX/Mugunghwa von Cheongnyangni nach Taebaek, dann 20 Min. mit Bus/Taxi zum Dangol-Platz.","f":"Kostenlos (einige Fahrten kostenpflichtig)"},"jecheon":{"n":"Jecheon Winterkönigreich-Festival – Staffel 2","p":"Jecheon, Chungbuk · Kunstzentrum Jecheon & Uirimji","h":"„Versprochener Schnee“ täglich 16, 17, 18, 19 Uhr, zweistöckiges Karussell, Eisspielplatz Uirimji, Roter-Fischkuchen-Festival, Altstadtlichter.","g":"KTX-Eum Cheongnyangni → Jecheon 1 Std. 5. Bus vom Terminal Dong Seoul 1 Std. 50.","f":"Kostenlos (Karussell ₩3.000 · Eisbecher ₩2.000)"},"cheongyang":{"n":"19. Chilgapsan-Eisbrunnen-Festival","p":"Cheongyang, Chungnam · Alps Village","h":"Riesiger Eisbrunnen, Schnee- und Eisskulpturen, Eishöhle, Schlitten, Eisbob, geröstete Kastanien.","g":"Taxi vom Busbahnhof Jeongsan. Bus Seoul Central City → Jeongsan ca. 1 Std. 50.","f":"Eintritt ₩12.000 · Eintritt + Schlitten ₩34.000 (online werktags ₩27.200)"},"hampyeong":{"n":"Hampyeong Winterlicht-Festival 2026","p":"Hampyeong, Jeolla · Expo-Park Hampyeong & Stadt","h":"Medienkunst von Lee Lee-nam, Hügel der Lichtmythen, riesiger Weihnachtsbaum, Lichtstraßen-Parade und Silvesterfest am 31.12.","g":"Ca. 10 Min. mit Auto/Taxi vom Bahnhof oder Terminal Hampyeong zum Expo-Park."},"yeosu":{"n":"31. Hyangiram-Sonnenaufgangsfestival in Yeosu","p":"Yeosu, Jeolla · Sonnenaufgangsplatz Hyangiram","h":"Sonnenuntergang und erster Sonnenaufgang 2027 (1.1. 07:36), Silvesterglocke, Feuerwerk und Reiskuchensuppe.","g":"Bus 111/111-1 vom Terminal Yeosu/Expo-Bahnhof (Endhaltestelle während des Events am Nationalparkparkplatz); Shuttle von 6 Parkplätzen."},"haeundae":{"n":"13. Haeundae-Lichtfestival","p":"Haeundae, Busan · Strand Haeundae & Gunam-ro","h":"„DEEP DIVE Haeundae“ — 30-m-Lichttunnel, 12-m-Schiffsskulptur, Tiefsee-Lichtkunst und ein Wald aus 11 Weihnachtsbäumen.","g":"5 Min. zu Fuß von Haeundae (Linie 2) Ausgang 3 oder 5."},"yeongyang":{"n":"4. Yeongyang Kkongkkong Winterfestival","p":"Yeongyang, Gyeongbuk · Eisbahn Hyeon-ri","h":"Schlittschuh, Eisschlitten und Eis-Zug auf der Natureisbahn am Banbyeoncheon, Forellen-Eisfischen, Schneeschlitten (wetterabhängig).","g":"Ca. 3 Std. mit dem Auto von Seoul. Ca. 5 Min. mit dem Taxi vom Terminal Yeongyang.","f":"Forellen-Eisfischen ₩20.000 · Eis-/Schneereich je ₩5.000 · Kombi ₩27.000"},"seongsan":{"n":"34. Seongsan-Sonnenaufgangsfestival","p":"Seogwipo, Jeju · Seongsan Ilchulbong","h":"Vorabend-Shows und Neujahrsfeuerwerk (wegen starkem Wind auf 31.12. 18 Uhr vorverlegt), Sonnenaufgangs-Aufstieg am 1.1., globale Food-Meile.","g":"Bus 201 (Ostlinie) ab Terminal Jeju bis Eingang Seongsan Ilchulbong. Shuttle 31.12. 16–1.1. 1:30; Sperrung ab 18 Uhr.","f":"Kostenlos (Aufstieg nur für 600 Vorabregistrierte)"}}},"it":{"title":"Festival ed eventi in corso","sub":"Al 30 dic 2026 — 16 festival in tutta la Corea da fine dicembre a gennaio–febbraio 2027","asof":"30 dic 2026","regionLabel":"Regione","regions":{"all":"Tutti","seoul":"Seul","gyeonggi":"Gyeonggi","gangwon":"Gangwon","chungcheong":"Chungcheong","jeolla":"Jeolla","gyeongsang":"Busan·Gyeongsang","jeju":"Jeju"},"labels":{"fee":"Prezzo","when":"Date","hours":"Orari","go":"Come arrivare","address":"Indirizzo","map":"Mappa Naver","official":"Sito ufficiale","free":"Gratis","on":"In corso","soon":"Presto · tra {n} giorni","ended":"Concluso"},"count":"{n} luoghi","empty":"Nessun festival in questa regione.","searchType":"Festival","sourceNote":"Fonti: avvisi ufficiali di comuni e organizzatori e VisitKorea (verificato il 30 dic 2026). Le date possono cambiare con meteo e ghiaccio — controlla gli avvisi ufficiali prima di partire.","items":{"seoul-lantern":{"n":"Festival delle lanterne di Seul 2026","p":"Jung-gu, Seul · torrente Cheonggyecheon (piazza Cheonggye–ponte Samil)","h":"«Il romanticismo di Seul: sinfonia di luce» — lanterne di carta hanji, arte digitale e sculture luminose Pokémon·CookieRun.","g":"5 min a piedi da Jonggak (linea 1) uscita 5 o Gwanghwamun (linea 5) uscita 5."},"seoul-light":{"n":"Seoul Light Gwanghwamun & Mercatino di Gwanghwamun 2026","p":"Jongno-gu, Seul · piazza Gwanghwamun","h":"Media facade «Yunseul, la superficie del tempo» e il mercato «Villaggio di Babbo Natale fermo nel tempo» con albero di 15 m (mercato 17:30–22:00).","g":"Uscita 9 di Gwanghwamun (linea 5) di fronte · uscita 6 di Gyeongbokgung (linea 3)."},"seoul-bell":{"n":"Cerimonia dei rintocchi della campana di Capodanno 2026","p":"Jongno-gu, Seul · padiglione Bosingak","h":"33 rintocchi, media facade e galà di K-performance e musical per il 2027 — tema «La luce di tutti».","g":"Jonggak (linea 1) uscita 4. Dal 31/12 alle 23 i treni non fermano a Jonggak — usare City Hall o Gwanghwamun."},"pocheon":{"n":"22° Festival Dongjanggun della valle di Baegun, Pocheon","p":"Pocheon, Gyeonggi · area turistica della valle Baegun","h":"Pesca sulla neve alla trota, retino per latterini, slittini da neve e con gomme, pista di pattinaggio, albero di ghiaccio gigante (attività su ghiaccio secondo il gelo).","g":"1 h in auto da Seul. Bus 11 (scuola Ildong) → 3 o 138-5 (Nogok) → 3 fino alla valle Baegun.","f":"Ingresso ₩3.000 (buono ₩2.000 indietro) · attività a parte"},"gapyeong":{"n":"Giardino The Garden of Morning Calm — giardino delle luci stellate","p":"Gapyeong, Gyeonggi · giardino The Garden of Morning Calm","h":"Un giardino d’inverno illuminato da 3 milioni di LED su 330.000 ㎡ — accensione alle 17, il sabato fino alle 23.","g":"25 min con il bus 30-6 dalla stazione di Cheongpyeong (linea Gyeongchun) o dal terminal (ultimo bus 20). 1 h in auto da Seul.","f":"Adulti ₩11.000 · ragazzi ₩8.500 · bambini ₩7.500"},"hwacheon":{"n":"Festival del ghiaccio di Hwacheon (sancheoneo)","p":"Hwacheon, Gangwon · torrente Hwacheoncheon","h":"Una delle «sette meraviglie dell’inverno» della CNN — pesca sul ghiaccio, cattura a mani nude, la più grande galleria di sculture di ghiaccio al coperto, slittini. Pesca notturna 18–21.","g":"Terminal Dong Seoul → bus per Hwacheon circa 1 h 40. Biglietti della pesca prenotata online il 31/12 alle 15.","f":"Pesca sul ghiaccio ₩25.000 (buono ₩15.000 indietro) · slittino ₩5.000"},"pyeongchang":{"n":"18° Festival della trota di Pyeongchang","p":"Pyeongchang, Gangwon · torrente Odaecheon a Jinbu","h":"Pesca sulla neve alla trota e a mani nude sull’Odaecheon ghiacciato; il pescato si mangia in sashimi o alla griglia — apertura rinviata di una settimana all’8/1.","g":"KTX linea Gangneung fino a Jinbu (Odaesan), 1 h 20 da Cheongnyangni. Bus dal terminal Dong Seoul.","f":"Pesca sul ghiaccio ₩25.000 · pesca in tenda da ₩39.000"},"hongcheon":{"n":"15° Festival del ghiaccio del fiume Hongcheon","p":"Hongcheon, Gangwon · parcheggio sul fiume Hongcheon","h":"Trote al ginseng: pesca sul ghiaccio e dal pontile, cattura a mani nude, pesca coperta per famiglie; slittini da neve e tradizionali gratis.","g":"Terminal Dong Seoul → stazione di Hongcheon circa 1 h (32 corse/giorno), poi 14 min a piedi.","f":"Pesca ₩20.000 (buono ₩10.000 indietro) · slittini gratis"},"taebaek":{"n":"34° Festival della neve del Taebaeksan","p":"Taebaek, Gangwon · piazza Dangol, parco nazionale Taebaeksan","h":"Grandi sculture di neve, concorso nazionale universitario (22–30/1), escursione dei fiocchi (30/1), slittini e pesca sul ghiaccio.","g":"KTX/Mugunghwa da Cheongnyangni a Taebaek, poi 20 min in bus o taxi a Dangol.","f":"Gratis (alcune attività a pagamento)"},"jecheon":{"n":"Festival del Regno d’inverno di Jecheon – stagione 2","p":"Jecheon, Chungbuk · centro arti Jecheon e Uirimji","h":"«Neve promessa» alle 16, 17, 18, 19 ogni giorno, giostra a due piani, parco giochi di ghiaccio Uirimji, festa del pesce rosso fritto, luci del centro storico.","g":"KTX-Eum Cheongnyangni → Jecheon 1 h 5. Bus dal terminal Dong Seoul 1 h 50.","f":"Gratis (giostra ₩3.000 · bicchiere di ghiaccio ₩2.000)"},"cheongyang":{"n":"19° Festival delle fontane di ghiaccio del Chilgapsan","p":"Cheongyang, Chungnam · Alps Village","h":"Fontana di ghiaccio gigante, sculture di neve e ghiaccio, grotta di ghiaccio, slittini, bob su ghiaccio e castagne arrosto.","g":"Taxi dal terminal di Jeongsan. Bus Seul Central City → Jeongsan circa 1 h 50.","f":"Ingresso ₩12.000 · ingresso + slittino ₩34.000 (online feriale ₩27.200)"},"hampyeong":{"n":"Festival delle luci d’inverno di Hampyeong 2026","p":"Hampyeong, Jeolla · parco Expo Hampyeong e centro","h":"Arte digitale di Lee Lee-nam, collina dei miti di luce, grande albero di Natale, parata della via delle luci e festa del 31/12.","g":"Circa 10 min in auto o taxi dalla stazione/terminal di Hampyeong al parco Expo."},"yeosu":{"n":"31° Festival dell’alba di Hyangiram, Yeosu","p":"Yeosu, Jeolla · piazza dell’alba di Hyangiram","h":"Tramonto e prima alba del 2027 (1/1 07:36), campana di Capodanno, fuochi d’artificio e zuppa di torta di riso.","g":"Bus 111 o 111-1 dal terminal di Yeosu / stazione Expo (capolinea al parcheggio del parco nazionale durante l’evento); navette da 6 parcheggi."},"haeundae":{"n":"13° Festival delle luci di Haeundae","p":"Haeundae, Busan · spiaggia Haeundae e Gunam-ro","h":"«DEEP DIVE Haeundae» — tunnel di luce di 30 m, nave scolpita di 12 m, arte luminosa abissale, bosco di 11 alberi di Natale.","g":"5 min a piedi da Haeundae (linea 2) uscite 3 o 5."},"yeongyang":{"n":"4° Festival d’inverno Kkongkkong di Yeongyang","p":"Yeongyang, Gyeongbuk · pista di ghiaccio Hyeon-ri","h":"Pattinaggio, slittini di ghiaccio e trenino di ghiaccio sulla pista naturale del Banbyeoncheon, pesca alla trota sul ghiaccio, slittini (in base al ghiaccio).","g":"Circa 3 h in auto da Seul. Circa 5 min di taxi dal terminal di Yeongyang.","f":"Pesca trota ₩20.000 · regno ghiaccio/neve ₩5.000 ciascuno · combinato ₩27.000"},"seongsan":{"n":"34° Festival dell’alba di Seongsan","p":"Seogwipo, Jeju · Seongsan Ilchulbong","h":"Spettacoli della vigilia e fuochi d’artificio (anticipati al 31/12 ore 18 per vento forte), salita all’alba del 1/1, via del cibo globale.","g":"Bus 201 (linea est) dal terminal di Jeju fino all’ingresso di Seongsan Ilchulbong. Navetta 31/12 16–1/1 1:30; strade chiuse dalle 18.","f":"Gratis (salita solo per 600 prenotati)"}}},"ru":{"title":"Фестивали и события сейчас","sub":"На 30 декабря 2026 — 16 фестивалей по всей Корее с конца декабря по январь–февраль 2027","asof":"30.12.2026","regionLabel":"Регион","regions":{"all":"Все","seoul":"Сеул","gyeonggi":"Кёнги","gangwon":"Канвон","chungcheong":"Чхунчхон","jeolla":"Чолла","gyeongsang":"Пусан·Кёнсан","jeju":"Чеджу"},"labels":{"fee":"Цена","when":"Даты","hours":"Время","go":"Как добраться","address":"Адрес","map":"Карта Naver","official":"Официальный сайт","free":"Бесплатно","on":"Идёт сейчас","soon":"Скоро · через {n} дн.","ended":"Завершён"},"count":"{n} мест","empty":"В этом регионе нет фестивалей.","searchType":"Фестиваль","sourceNote":"Источники: официальные объявления городов и организаторов, VisitKorea (проверено 30.12.2026). Даты могут меняться из-за погоды и льда — проверяйте официальные объявления перед поездкой.","items":{"seoul-lantern":{"n":"Фестиваль фонарей Сеула 2026","p":"Чунгу, Сеул · ручей Чхонгечхон (площадь Чхонге–мост Самиль)","h":"«Романтика Сеула: симфония света» — фонари из бумаги ханджи, медиаискусство и световые скульптуры Pokémon·CookieRun.","g":"5 минут пешком от ст. Чонгак (линия 1), выход 5, или ст. Кванхвамун (линия 5), выход 5."},"seoul-light":{"n":"Seoul Light Кванхвамун и рынок Кванхвамун 2026","p":"Чонно-гу, Сеул · площадь Кванхвамун","h":"Медиафасад «Юнсыль, поверхность времени» и рынок «Деревня Санты, где остановилось время» с 15-метровой ёлкой (рынок 17:30–22:00).","g":"Прямо у выхода 9 ст. Кванхвамун (линия 5) · выход 6 ст. Кёнбоккун (линия 3)."},"seoul-bell":{"n":"Церемония новогоднего звона в колокол 2026","p":"Чонно-гу, Сеул · павильон Посингак","h":"33 удара колокола, медиафасад, K-performance и мюзикл-гала встречают 2027 год — тема «Свет для всех».","g":"Ст. Чонгак (линия 1), выход 4. С 23:00 31/12 поезда не останавливаются у Чонгак — используйте Сити-холл или Кванхвамун."},"pocheon":{"n":"22-й фестиваль Тонджангуна в долине Пэгун, Пхочхон","p":"Пхочхон, Кёнги · туркомплекс долины Пэгун","h":"Подлёдная ловля форели, сачки на ряпушку, снежные и тюбинговые горки, каток, гигантская ледяная ёлка (ледовые забавы — по погоде).","g":"1 час на машине из Сеула. Автобус 11 (нач. школа Ильдон) → 3 или 138-5 (перекрёсток Ногок) → 3 до входа в долину.","f":"Вход ₩3,000 (возврат сертификата ₩2,000) · аттракционы отдельно"},"gapyeong":{"n":"Сады The Garden of Morning Calm — разноцветный звёздный сад огней","p":"Капхён, Кёнги · сад The Garden of Morning Calm","h":"Зимний сад, где 3 млн светодиодов освещают 330 000 ㎡ — включение в 17:00, по субботам до 23:00.","g":"25 минут на автобусе 30-6 от ст. Чхонпхён (линия Кёнчхун) или терминала (последний рейс 20:00). 1 час на машине из Сеула.","f":"Взрослый ₩11,000 · юноша ₩8,500 · ребёнок ₩7,500"},"hwacheon":{"n":"Ледовый фестиваль форели Хвачхон","p":"Хвачхон, Канвон · ручей Хвачхончхон","h":"Одно из «семи чудес зимы» CNN — подлёдная рыбалка, ловля руками, крупнейший крытый зал ледяных скульптур, санки. Ночная рыбалка 18:00–21:00.","g":"Терминал Тонсоул → автобус в Хвачхон около 1 ч 40 мин. Бронирование подлёдной рыбалки онлайн 31/12 в 15:00.","f":"Подлёдная рыбалка ₩25,000 (возврат ₩15,000) · санки ₩5,000"},"pyeongchang":{"n":"18-й фестиваль форели в Пхёнчхане","p":"Пхёнчхан, Канвон · ручей Одэчхон, Чинбу","h":"Подлёдная ловля форели и ловля руками на замёрзшем Одэчхоне; улов можно съесть как сашими или на гриле — открытие перенесено на неделю, на 8/1.","g":"KTX линии Каннын до ст. Чинбу (Одэсан) — 1 ч 20 мин от Чхоннянни. Автобусы с терминала Тонсоул.","f":"Подлёдная рыбалка ₩25,000 · палаточная от ₩39,000"},"hongcheon":{"n":"15-й ледовый фестиваль на реке Хончхон","p":"Хончхон, Канвон · парковка на берегу реки Хончхон","h":"Форель на женьшене: подлёдная и с мостков, ловля руками, семейная крытая рыбалка; снежные и традиционные ледяные санки бесплатно.","g":"Терминал Тонсоул → автовокзал Хончхон около 1 ч (32 рейса в день), затем 14 минут пешком.","f":"Рыбалка ₩20,000 (возврат сертификата ₩10,000) · санки бесплатно"},"taebaek":{"n":"34-й снежный фестиваль Тхэбэксан","p":"Тхэбэк, Канвон · площадь Данголь, нацпарк Тхэбэксан","h":"Гигантские снежные скульптуры, общенациональный студенческий конкурс (22–30/1), восхождение к снежным цветам (30/1), санки и подлёдная рыбалка.","g":"KTX/поезд Мугунхва от Чхоннянни до Тхэбэка, затем 20 минут на автобусе/такси до Данголь.","f":"Бесплатно (часть аттракционов платная)"},"jecheon":{"n":"Фестиваль «Зимнее королевство» в Чечхоне, сезон 2","p":"Чечхон, Чхунбук · центр искусств Чечхон и Уиримджи","h":"«Обещанный снег» ежедневно в 16, 17, 18, 19 часов, двухэтажная карусель, ледовая площадка Уиримджи, фестиваль красных рыбных котлеток, огни старого города.","g":"KTX-Eum Чхоннянни → Чечхон 1 ч 5 мин. Автобус с терминала Тонсоул 1 ч 50 мин.","f":"Бесплатно (карусель ₩3,000 · ледяной стакан ₩2,000)"},"cheongyang":{"n":"19-й фестиваль ледяных фонтанов Чхильгапсан","p":"Чхонъян, Чхуннам · Alps Village","h":"Гигантский ледяной фонтан, снежные и ледяные скульптуры, ледяная пещера, санки, ледяной боб, жареные каштаны.","g":"Такси от автовокзала Чонсан. Автобус Сеул Central City → Чонсан около 1 ч 50 мин.","f":"Вход ₩12,000 · вход + санки ₩34,000 (онлайн в будни ₩27,200)"},"hampyeong":{"n":"Зимний фестиваль света в Хампхёне 2026","p":"Хампхён, Чолла · парк ЭКСПО Хампхён и город","h":"Медиаискусство Ли И Нама, холм мифов света, гигантская ёлка, парад светлой улицы и праздник 31/12.","g":"Около 10 минут на машине или такси от станции/автовокзала Хампхён до парка ЭКСПО."},"yeosu":{"n":"31-й фестиваль восхода солнца Хянирам в Ёсу","p":"Ёсу, Чолла · площадь восхода Хянирам","h":"Закат и первый восход 2027 года (1/1 в 07:36), новогодний колокол, фейерверк и угощение рисовым супом.","g":"Автобус 111 или 111-1 от автовокзала Ёсу / ст. ЭКСПО (конечная на время праздника — парковка нацпарка); шаттлы с 6 парковок."},"haeundae":{"n":"13-й фестиваль света в Хэундэ","p":"Хэундэ, Пусан · пляж Хэундэ и улица Кунам-ро","h":"«DEEP DIVE Хэундэ» — 30-метровый световой тоннель, 12-метровый корабль, световые арт-объекты глубин и лес из 11 ёлок.","g":"5 минут пешком от ст. Хэундэ (линия 2), выходы 3 или 5."},"yeongyang":{"n":"4-й зимний фестиваль Кконгконг в Ёняне","p":"Ёнян, Кёнбук · каток Хённи","h":"Коньки, ледяные санки и ледяной поезд на естественном катке Банбёнчхон, подлёдная ловля форели, снежные горки (по погоде).","g":"Около 3 часов на машине из Сеула. Около 5 минут на такси от автовокзала Ёнян.","f":"Ловля форели ₩20,000 · ледяное/снежное королевство по ₩5,000 · единый ₩27,000"},"seongsan":{"n":"34-й фестиваль восхода солнца Сонсан","p":"Согвипхо, Чеджу · Сонсан Ильчхульбон","h":"Концерты накануне и новогодний фейерверк (перенесён на 31/12 в 18:00 из-за ветра), восхождение к восходу 1/1, мировая гастроулица.","g":"Автобус 201 (восточное кольцо) от автовокзала Чеджу до входа Сонсан Ильчхульбон. Шаттл 31/12 16:00–1/1 01:30; проезд закрыт с 18:00.","f":"Бесплатно (восхождение — только 600 заранее подтверждённых)"}}}};
    Object.keys(FEST_COPY).forEach(function (l) {
      var c = D.copy[l]; if (!c) return;
      c.fest = FEST_COPY[l];
      if (c.search && c.search.types) c.search.types.fest = FEST_COPY[l].searchType;
    });
  })(D);
  /* ===== FEST-2026-12-30-end ===== */

  var ORDER = D.langs.map(function (l) { return l.code; });
  var AIRPORTS = ['icn', 'gmp', 'cju', 'pus', 'cjj', 'yny'];
  var TERMS = ['t1', 't2'];
  var CATS = ['all', 'exchange', 'atm', 'sim', 'convenience', 'luggage', 'restroom', 'info', 'transit'];
  var CHK_KEYS = {
    exchange: 'checklist.icn.exchange',
    sim: 'checklist.icn.sim',
    tmoney: 'checklist.icn.tmoney',
    luggage: 'checklist.icn.luggage',
    transit: 'checklist.icn.transit'
  };
  var VIEWS = ['auto', 'mobile', 'pc'];
  var TABS = ['arrival', 'seoul', 'transit', 'metro'];
  var CAR_MS = 4500;        /* airport carousel: auto-advance interval */
  var CAR_PAUSE_MS = 8000;  /* pause auto-advance this long after a touch */
  var LANG_FLAG = { en: '🇺🇸', ja: '🇯🇵', zh: '🇨🇳', ko: '🇰🇷', fr: '🇫🇷', th: '🇹🇭', vi: '🇻🇳', de: '🇩🇪', it: '🇮🇹', ru: '🇷🇺' };
  var WALKER_SVG = '<svg viewBox="0 0 36 44" aria-hidden="true" focusable="false"><ellipse cx="18" cy="41.5" rx="9" ry="2.2" fill="rgba(12,26,51,.22)"/><path d="M8.5 27h19l3.5 13H5z" fill="#F0629A"/><path d="M13 27h10l1 13H12z" fill="#FFD34E"/><rect x="12" y="20" width="12" height="9" rx="4" fill="#FFE3C2"/><path d="M9 21c1-5 6-6.5 9-6.5s8 1.5 9 6.5c-2-1.6-5-2.3-9-2.3s-7 .7-9 2.3z" fill="#FFF"/><circle cx="18" cy="12" r="7.5" fill="#FFE3C2"/><path d="M10.5 12A7.5 7.5 0 0118 4.5 7.5 7.5 0 0125.5 12c0-5-3.4-8.5-7.5-8.5S10.5 7 10.5 12z" fill="#2B2B3A"/><circle cx="15.4" cy="12.6" r="1.1" fill="#2B2B3A"/><circle cx="20.6" cy="12.6" r="1.1" fill="#2B2B3A"/><path d="M15.8 15.2c1.4 1.2 3 1.2 4.4 0" fill="none" stroke="#C9617F" stroke-width="1.1" stroke-linecap="round"/><circle cx="12" cy="9.5" r="2.2" fill="#2B2B3A"/><circle cx="24" cy="9.5" r="2.2" fill="#2B2B3A"/></svg>';
  var PC_MIN = 960;      /* auto mode: viewports at least this wide get the PC layout */
  var PC_CANVAS = 1040;  /* forced PC mode on a narrow screen is fitted to this canvas width */
  var SITE_URL = 'https://sonjinwook.github.io/KOREA/';
  var QR_SRC = 'assets/ktrip-qr.svg';
  var SISTERS = D.sisters || [];
   var SISTER_FALLBACK = {shopping:{emoji:'🛍️',no:'08',name:'K-쇼핑 가이드',short:'K-쇼핑',desc:'올리브영·다이소·면세점·쇼핑몰·텍스리펀드',cta:'열기'},convenience:{emoji:'🧳',no:'09',name:'K-편의 가이드',short:'K-편의',desc:'짐 보관·화장실·환전·와이파이',cta:'열기'},drive:{emoji:'🅿️',no:'10',name:'K-드라이브 가이드',short:'K-드라이브',desc:'공영주차장·전기차 급속충전·휴게소',cta:'열기'},cafe:{emoji:'☕',no:'11',name:'K-카페 가이드',short:'K-카페',desc:'뷰 카페·대형 베이커리·디저트·애견동반',cta:'열기'},embassy:{emoji:'🏛️',no:'12',name:'K-대사관',short:'K-대사관',desc:'주한 대사관·총영사관·여권 분실·긴급 연락처',cta:'열기'}};
  /* 8~12호 자매 가이드 10개 언어 라벨·설명 — data.js 5MB 한도 때문에 app.js에 둠 (2027-01-01) */
  var SISTER_I18N = {"ko":{"shopping":{"name":"K-쇼핑 가이드","short":"K-쇼핑","desc":"올리브영·다이소·면세점·쇼핑몰·텍스리펀드","cta":"열기"},"convenience":{"name":"K-편의 가이드","short":"K-편의","desc":"짐 보관·화장실·환전·와이파이","cta":"열기"},"drive":{"name":"K-드라이브 가이드","short":"K-드라이브","desc":"공영주차장·전기차 급속충전·휴게소","cta":"열기"},"cafe":{"name":"K-카페 가이드","short":"K-카페","desc":"뷰 카페·대형 베이커리·디저트·애견동반","cta":"열기"},"embassy":{"name":"K-대사관","short":"K-대사관","desc":"주한 대사관·총영사관·여권 분실·긴급 연락처","cta":"열기"}},"en":{"shopping":{"name":"K-Shopping Guide","short":"K-Shopping","desc":"Olive Young · Daiso · Duty-free · Shopping malls · Tax refund","cta":"Open"},"convenience":{"name":"K-Convenience Guide","short":"K-Convenience","desc":"Luggage storage · Restrooms · Currency exchange · Wi-Fi","cta":"Open"},"drive":{"name":"K-Drive Guide","short":"K-Drive","desc":"Parking · EV fast chargers · Highway rest areas","cta":"Open"},"cafe":{"name":"K-Cafe Guide","short":"K-Cafe","desc":"View cafés · Big bakeries · Desserts · Pet-friendly cafés","cta":"Open"},"embassy":{"name":"K-Embassy","short":"K-Embassy","desc":"Embassies · Consulates · Lost passport · Emergency contacts","cta":"Open"}},"ja":{"shopping":{"name":"Kショッピングガイド","short":"K-ショッピング","desc":"オリーブヤング・ダイソー・免税店・ショッピングモール・輸出免税還付","cta":"開く"},"convenience":{"name":"Kコンビニ・便利ガイド","short":"K-便利","desc":"荷物預かり・トイレ・両替・Wi-Fi","cta":"開く"},"drive":{"name":"Kドライブガイド","short":"K-ドライブ","desc":"公共駐車場・EV急速充電・高速道路の休憩所","cta":"開く"},"cafe":{"name":"Kカフェガイド","short":"K-カフェ","desc":"絶景カフェ・大型ベーカリー・デザート・ペット同伴可","cta":"開く"},"embassy":{"name":"K-大使館","short":"K-大使館","desc":"在韓大使館・総領事館・パスポート紛失・緊急連絡先","cta":"開く"}},"zh":{"shopping":{"name":"K-购物指南","short":"K-购物","desc":"Olive Young（奥利芙洋）· 大创 · 免税店 · 购物中心 · 退税","cta":"打开"},"convenience":{"name":"K-便利指南","short":"K-便利","desc":"行李寄存 · 洗手间 · 换钱 · Wi-Fi","cta":"打开"},"drive":{"name":"K-自驾指南","short":"K-自驾","desc":"公共停车场 · 电动车快充 · 高速服务区","cta":"打开"},"cafe":{"name":"K-咖啡指南","short":"K-咖啡","desc":"景观咖啡厅 · 大型面包店 · 甜品 · 宠物友好咖啡厅","cta":"打开"},"embassy":{"name":"K-大使馆","short":"K-大使馆","desc":"驻韩大使馆 · 总领事馆 · 护照遗失 · 紧急联系方式","cta":"打开"}},"fr":{"shopping":{"name":"Guide K-Shopping","short":"K-Shopping","desc":"Olive Young · Daiso · boutiques hors taxes · centres commerciaux · détaxe","cta":"Ouvrir"},"convenience":{"name":"Guide K-Confort","short":"K-Confort","desc":"Consigne à bagages · Toilettes · Change · Wi-Fi","cta":"Ouvrir"},"drive":{"name":"Guide K-Drive","short":"K-Drive","desc":"Parkings · Bornes de recharge rapide · Aires d’autoroute","cta":"Ouvrir"},"cafe":{"name":"Guide K-Café","short":"K-Café","desc":"Cafés avec vue · Grandes boulangeries · Desserts · Cafés acceptant les animaux","cta":"Ouvrir"},"embassy":{"name":"K-Ambassades","short":"K-Ambassades","desc":"Ambassades · Consulats · Passeport perdu · Urgences","cta":"Ouvrir"}},"th":{"shopping":{"name":"คู่มือ K-Shopping","short":"K-Shopping","desc":"Olive Young · Daiso · ดิวตี้ฟรี · ห้างสรรพสินค้า · คืนภาษี","cta":"เปิด"},"convenience":{"name":"คู่มือ K-Convenience","short":"K-Convenience","desc":"ฝากสัมภาระ · ห้องน้ำ · แลกเงิน · Wi-Fi","cta":"เปิด"},"drive":{"name":"คู่มือ K-Drive","short":"K-Drive","desc":"ที่จอดรถสาธารณะ · ที่ชาร์จ EV แบบเร็ว · จุดพักรถทางด่วน","cta":"เปิด"},"cafe":{"name":"คู่มือ K-Cafe","short":"K-Cafe","desc":"คาเฟ่วิวสวย · เบเกอรี่ชื่อดัง · ของหวาน · คาเฟ่รับสัตว์เลี้ยง","cta":"เปิด"},"embassy":{"name":"K-Embassy","short":"K-Embassy","desc":"สถานทูต · สถานกงสุล · พาสปอร์ตหาย · เบอร์ฉุกเฉิน","cta":"เปิด"}},"vi":{"shopping":{"name":"Cẩm nang K-Shopping","short":"K-Shopping","desc":"Olive Young · Daiso · cửa hàng miễn thuế · trung tâm thương mại · hoàn thuế","cta":"Mở"},"convenience":{"name":"Cẩm nang K-Tiện ích","short":"K-Tiện ích","desc":"Gửi hành lý · Nhà vệ sinh · Đổi tiền · Wi-Fi","cta":"Mở"},"drive":{"name":"Cẩm nang K-Drive","short":"K-Drive","desc":"Bãi đỗ xe · Trạm sạc EV nhanh · Trạm dừng nghỉ cao tốc","cta":"Mở"},"cafe":{"name":"Cẩm nang K-Cafe","short":"K-Cafe","desc":"Cà phê view đẹp · Tiệm bánh lớn · Món ngọt · Quán cho mang thú cưng","cta":"Mở"},"embassy":{"name":"K-Đại sứ quán","short":"K-Đại sứ quán","desc":"Đại sứ quán · Lãnh sự quán · Mất hộ chiếu · Liên hệ khẩn cấp","cta":"Mở"}},"de":{"shopping":{"name":"K-Shopping-Guide","short":"K-Shopping","desc":"Olive Young · Daiso · Duty-free · Einkaufszentren · Steuererstattung","cta":"Öffnen"},"convenience":{"name":"K-Convenience-Guide","short":"K-Convenience","desc":"Gepäckaufbewahrung · Toiletten · Geldwechsel · WLAN","cta":"Öffnen"},"drive":{"name":"K-Drive-Guide","short":"K-Drive","desc":"Parkplätze · EV-Schnelllader · Autobahnraststätten","cta":"Öffnen"},"cafe":{"name":"K-Café-Guide","short":"K-Café","desc":"Aussichtscafés · Große Bäckereien · Desserts · Haustierfreundliche Cafés","cta":"Öffnen"},"embassy":{"name":"K-Botschaften","short":"K-Botschaften","desc":"Botschaften · Konsulate · Pass verloren · Notfallnummern","cta":"Öffnen"}},"it":{"shopping":{"name":"Guida K-Shopping","short":"K-Shopping","desc":"Olive Young · Daiso · duty-free · centri commerciali · rimborso IVA","cta":"Apri"},"convenience":{"name":"Guida K-Convenienza","short":"K-Convenienza","desc":"Deposito bagagli · Bagni · Cambio valuta · Wi-Fi","cta":"Apri"},"drive":{"name":"Guida K-Drive","short":"K-Drive","desc":"Parcheggi · Ricarica rapida EV · Aree di servizio","cta":"Apri"},"cafe":{"name":"Guida K-Café","short":"K-Café","desc":"Caffè con vista · Grandi panetterie · Dolci · Caffè pet-friendly","cta":"Apri"},"embassy":{"name":"K-Ambasciate","short":"K-Ambasciate","desc":"Ambasciate · Consolati · Passaporto smarrito · Numeri di emergenza","cta":"Apri"}},"ru":{"shopping":{"name":"Гид K-Shopping","short":"K-Shopping","desc":"Olive Young · Daiso · дьюти-фри · торговые центры · возврат налога","cta":"Открыть"},"convenience":{"name":"Гид K-Convenience","short":"K-Convenience","desc":"Камеры хранения · Туалеты · Обмен валюты · Wi-Fi","cta":"Открыть"},"drive":{"name":"Гид K-Drive","short":"K-Drive","desc":"Парковки · Быстрые зарядки для электромобилей · Зоны отдыха на трассах","cta":"Открыть"},"cafe":{"name":"Гид K-Кафе","short":"K-Кафе","desc":"Кафе с видом · Большие пекарни · Десерты · Кафе, где можно с питомцами","cta":"Открыть"},"embassy":{"name":"K-Посольства","short":"K-Посольства","desc":"Посольства · Консульства · Утеря паспорта · Экстренные телефоны","cta":"Открыть"}}};
  var SESSION = { lang: 'kag.lang', airport: 'kag.airport', terminal: 'kag.terminal', cat: 'kag.cat', vlang: 'kag.vlang', hub: 'kag.hub', tab: 'kag.tab', view: 'kag.view', spot: 'kag.spot', railline: 'kag.railline', raildir: 'kag.raildir', busregion: 'kag.busregion', busslot: 'kag.busslot', seoularea: 'kag.seoularea', ktoregion: 'kag.ktoregion', ktocat: 'kag.ktocat', onsreg: 'kag.onsreg', festreg: 'kag.festreg' };
  var TAB_OF_ID = {
    'sec-videos': 'arrival', 'sec-checklist': 'arrival', 'sec-maps': 'arrival', 'sec-taxi': 'arrival',
    'sec-seoul': 'seoul', 'sec-hubs': 'seoul', 'sec-kto': 'seoul', 'sec-onsen': 'seoul', 'sec-stays': 'seoul',
    'sec-fest': 'seoul',
    'sec-twalk': 'transit', 'sec-rail': 'transit', 'sec-bus': 'transit', 'sec-ferry': 'transit',
    'sec-subway': 'metro', 'sec-transit': 'metro', 'sec-essentials': 'metro',
    'sec-jeju-spots': 'seoul', 'sec-jeju-course': 'seoul',
    'sec-jeju-transport': 'arrival', 'sec-jeju-extras': 'arrival'
  };
  var VLANG_CODES = D.videos.nations.filter(function (n) { return !!firstVideo(n.code); }).map(function (n) { return n.code; });
  var HUB_ORDER = D.hubs.order;
  var JEJU_ORDER = (D.jeju && D.jeju.order) || [];
  var RAIL_LINES = (D.rail && D.rail.lineOrder) || ['gyeongbu', 'honam'];
  var RAIL_DIRS = ['down', 'up'];
  var SLOT_KEYS = ['dawn', 'morning', 'afternoon', 'evening', 'night'];
  var BUS_REGIONS = ['all'].concat((D.bus && D.bus.routeOrder) || []);
  var BUS_SLOTS = ['all'].concat(SLOT_KEYS);
  var KTO_REGIONS = (D.kto && D.kto.regions) || ['all'];
  var KTO_CATS = (D.kto && D.kto.cats) || ['all'];
  var ONSEN_REGIONS = (D.onsen && D.onsen.regions) || ['all'];
  var FEST_REGIONS = (D.fest && D.fest.regions) || ['all'];
  /* which scenes of the 5-min checklist video cover each checklist step (scene index → start time) */
  var STEP_SCENES = {
    exchange: [{ i: 2, l: 'T1' }, { i: 5, l: 'T2' }],
    sim: [{ i: 3, l: 'T1' }, { i: 5, l: 'T2' }],
    tmoney: [{ i: 7, l: '' }],
    luggage: [{ i: 3, l: 'T1' }, { i: 6, l: 'T2' }],
    transit: [{ i: 8, l: '' }]
  };
  var CHECK_SM = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.8" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---------- state ---------- */
  function safeSession(key, allowed) {
    try {
      var v = sessionStorage.getItem(key);
      return allowed.indexOf(v) >= 0 ? v : null;
    } catch (e) { return null; }
  }
  function ssSet(key, val) {
    try { sessionStorage.setItem(key, val); } catch (e) { /* storage off */ }
  }
  function detectLang() {
    var ql = queryLang();
    if (ql) return ql; /* ?lang=<code> in the URL wins over the browser language and the saved session */
    var saved = safeSession(SESSION.lang, ORDER);
    if (saved) return saved;
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
    nav = String(nav).toLowerCase();
    if (nav.indexOf('ko') === 0) return 'ko';
    if (nav.indexOf('ja') === 0) return 'ja';
    if (nav.indexOf('zh') === 0) return 'zh';
    if (nav.indexOf('fr') === 0) return 'fr';
    if (nav.indexOf('th') === 0) return 'th';
    if (nav.indexOf('vi') === 0) return 'vi';
    if (nav.indexOf('de') === 0) return 'de';
    if (nav.indexOf('it') === 0) return 'it';
    if (nav.indexOf('ru') === 0) return 'ru';
    return 'en';
  }

  function firstVideo(lang) {
    for (var i = 0; i < D.videos.items.length; i++) if (D.videos.items[i].lang === lang) return D.videos.items[i];
    return null;
  }
  function defaultVlang(lang) {
    if (firstVideo(lang)) return lang;
    return D.videos.items[0] ? D.videos.items[0].lang : 'en';
  }
  function nationOf(code) {
    for (var i = 0; i < D.videos.nations.length; i++) if (D.videos.nations[i].code === code && firstVideo(code)) return D.videos.nations[i];
    for (var j = 0; j < D.videos.nations.length; j++) if (firstVideo(D.videos.nations[j].code)) return D.videos.nations[j];
    return D.videos.nations[0];
  }
  function htmlLangOf(code) {
    for (var i = 0; i < D.langs.length; i++) if (D.langs[i].code === code) return D.langs[i].htmlLang;
    return code;
  }

  var initVlang = safeSession(SESSION.vlang, VLANG_CODES) || defaultVlang(detectLang());
  /* 🏙️서울 / 🍊제주 top switch and the ⭐외국인 인기 명소 region filter are one linked choice, kept in state.ktoRegion:
     'seoul' → [서울] on, 'jeju' → [제주] on, any other region (전체·경기·인천·강원·부산·경주·전주) → top switch neutral. */
  var initKtoRegion = safeSession(SESSION.ktoregion, KTO_REGIONS);
  if (!initKtoRegion) {
    /* first visit, or a session saved before the two controls were linked */
    var initAreaSaved = safeSession(SESSION.seoularea, ['seoul', 'jeju']);
    initKtoRegion = initAreaSaved || ((safeSession(SESSION.airport, AIRPORTS) || 'icn') === 'cju' ? 'jeju' : 'seoul');
  }
  var state = {
    lang: detectLang(),
    airport: safeSession(SESSION.airport, AIRPORTS) || 'icn',
    terminal: safeSession(SESSION.terminal, TERMS) || 't1',
    cat: safeSession(SESSION.cat, CATS) || 'all',
    vlang: initVlang,
    vid: (firstVideo(initVlang) || {}).id || null,
    vstep: null,
    vt: 0,
    vplaying: false,
    skipCapture: false,
    hub: safeSession(SESSION.hub, HUB_ORDER) || HUB_ORDER[0],
    spot: safeSession(SESSION.spot, JEJU_ORDER) || JEJU_ORDER[0],
    railLine: safeSession(SESSION.railline, RAIL_LINES) || RAIL_LINES[0],
    railDir: safeSession(SESSION.raildir, RAIL_DIRS) || 'down',
    railOdFrom: 'seoul',
    railOdTo: 'busan',
    busOdFrom: 'gyeongbu',
    busOdTo: 'busan',
    busRegion: safeSession(SESSION.busregion, BUS_REGIONS) || 'all',
    busSlot: safeSession(SESSION.busslot, BUS_SLOTS) || 'all',
    busQuery: '',
    searchIdx: null,
    searchIdxLang: null,
    flashSel: null,
    view: 'auto',
    tab: safeSession(SESSION.tab, TABS) || 'arrival',
    seoulArea: initKtoRegion === 'jeju' ? 'jeju' : 'seoul',
    ktoRegion: initKtoRegion,
    ktoCat: safeSession(SESSION.ktocat, KTO_CATS) || 'all',
    onsenRegion: safeSession(SESSION.onsreg, ONSEN_REGIONS) || 'all',
    festRegion: safeSession(SESSION.festreg, FEST_REGIONS) || 'all',
    festOpen: false,
    sel: null,
    openMore: {},
    taxiAir: null,
    taxiFrom: null,
    taxiPick: 'to',
    taxiDest: null,
    taxiKm: null,
    taxiNight: false,
    carDir: 'next',
    langOpen: false,
    flowTarget: {},
    flowPaused: false,
    walk: { key: null, origin: 'arr', dest: 'rail', step: 0 },
    twalk: { key: null, origin: 'in', dest: null, step: 0 }
  };
  if (queryLang()) ssSet(SESSION.lang, state.lang);
  var carNextAt = Date.now() + CAR_MS;
  var carSwipedAt = 0;
  var carLastScroll = 0;
  var carDrag = null;
  var flowAnim = null;
  var flowTouchAt = 0;
  var flowModalKey = null;
  var flowCam = null;
  var flowDrag = null;
  var flowSuppressClickUntil = 0;
  var FLOW_HOLD_MS = 30000;

  function c() { return D.copy[state.lang]; }
  /* ?lang=<code> — valid only for the languages in D.langs (ko en ja zh fr th vi de it ru) */
  function queryLang() {
    var q = '';
    try {
      if (window.URLSearchParams) q = new URLSearchParams(location.search).get('lang') || '';
    } catch (e) { q = ''; }
    if (!q) {
      var m = String(location.search || '').match(/[?&]lang=([^&]*)/);
      if (m) {
        q = m[1];
        try { q = decodeURIComponent(q.replace(/\+/g, ' ')); } catch (e2) { /* keep raw */ }
      }
    }
    q = String(q).trim().toLowerCase();
    return ORDER.indexOf(q) >= 0 ? q : null;
  }
  /* keep the address bar in step with the language picked from the globe menu so the URL stays shareable */
  function syncLangUrl() {
    try {
      if (!window.history || !history.replaceState) return;
      var u = new URL(location.href);
      u.searchParams.set('lang', state.lang);
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    } catch (e) { /* ignore */ }
  }
  /* Klook affiliate link with a per-placement sub-ID: aff_sid=<slot>_<lang>.
     Verified 2026-12-24: Klook's own affiliate landing URLs carry aff_sid, and product pages opened
     with &aff_sid=... keep aid=149129 (plus aff_adid on the Korean links) and add the
     affiliate-alwayson utm tags — e.g. /ja/activity/104972/?aid=149129&aff_sid=arrival_walk_ja. */
  function affTag(url, slot) {
    if (!slot || !url || url === '#' || url.indexOf('klook.com') < 0) return url;
    return url + (url.indexOf('?') >= 0 ? '&' : '?') + 'aff_sid=' + encodeURIComponent(slot + '_' + state.lang);
  }
  /* Trip.com official partner (approved 2026-12-28): Alliance ID (AID) 11866681 · SID 339241309.
     Link format verified in the Trip.com affiliate dashboard:
       https://www.trip.com/hotels/list?city=<id>&display=<name>&optionId=<id>&optionType=City&optionName=<name>&Allianceid=11866681&SID=339241309&trip_sub1=<slot>_<lang>&trip_sub3=D22809572 */
  var TRIP_STAY_CITY = {
    twoheaven: { id: 253, name: 'Busan' },
    ritz: { id: 35793, name: 'Sokcho-si' }
  };
  var TRIP_PAGES = {
    tripHotels: { url: 'https://www.trip.com/hotels/list?city=274&display=Seoul&optionId=274&optionType=City&optionName=Seoul', sub3: 'D22809572' },
    tripFlights: { url: 'https://www.trip.com/flights', sub3: 'D22809572' },
    tripTrains: { url: 'https://www.trip.com/trains', sub3: 'D22809572' }
  };
  function tripTag(url, slot, sub3) {
    if (!url || url === '#') return url;
    var a = D.tripAff || {};
    var sep = url.indexOf('?') >= 0 ? '&' : '?';
    var q = 'Allianceid=' + encodeURIComponent(a.allianceid || '') + '&SID=' + encodeURIComponent(a.sid || '');
    if (slot) q += '&trip_sub1=' + encodeURIComponent(slot + '_' + state.lang);
    var s3 = sub3 || a.sub3 || 'D22809572';
    if (s3) q += '&trip_sub3=' + encodeURIComponent(s3);
    return url + sep + q;
  }
  function tripCityUrl(city, slot) {
    if (!city) return tripTag(TRIP_PAGES.tripHotels.url, slot, TRIP_PAGES.tripHotels.sub3);
    var base = 'https://www.trip.com/hotels/list?city=' + encodeURIComponent(city.id) +
      '&display=' + encodeURIComponent(city.name) + '&optionId=' + encodeURIComponent(city.id) +
      '&optionType=City&optionName=' + encodeURIComponent(city.name);
    return tripTag(base, slot, 'D22809572');
  }
  function tripPageUrl(key, slot) {
    var p = TRIP_PAGES[key];
    if (!p) return '#';
    return tripTag(p.url, slot, p.sub3);
  }
  function affUrl(key, slot) {
    if (TRIP_PAGES[key]) return tripPageUrl(key, slot);
    var a = (D.affiliate && D.affiliate[key]) || null;
    if (!a) return '#';
    return affTag(a[state.lang] || a.ko || a.en || '#', slot);
  }
  function affAttrs(key, slot) {
    return ' data-aff-key="' + esc(key) + '" data-aff-slot="' + esc(slot || '') + '" data-aff-lang="' + esc(state.lang) + '"';
  }
  function langMeta() {
    for (var i = 0; i < D.langs.length; i++) if (D.langs[i].code === state.lang) return D.langs[i];
    return D.langs[0];
  }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function fmt(tpl, vars) {
    return String(tpl).replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
  }
  function r1(n) { return Math.round(n * 10) / 10; }
  /* ---------- 🎴 compact info cards: big-number stats, hanbok tip bubble, [자세히 보기] accordion ---------- */
  var CX_TEXT = {"ko": {"more": "자세히 보기", "less": "접기", "tipTag": "한복 꿀팁", "recTag": "이런 분께 추천", "best": "가장 빠름", "cheap": "가성비", "tips": {"kto": ["사진 명당은 입구 근처! 오전 일찍 가면 사람이 확 줄어요 📸", "폐장 1시간 전엔 입장 마감 — 서두르지 말고 여유 있게 출발하세요!"], "onsen": ["수건·세안도구는 챙겨 가세요. 현장 매점에도 있어요 🧖", "노천탕은 해 질 무렵이 제일 운치 있어요 ♨️"], "stay": ["테마 객실이 있는 곳은 예약할 때 미리 문의하면 골라 잡기 좋아요 🛏️", "짐 보관 되는지 체크! 체크아웃 후에도 가볍게 다닐 수 있어요 🎒"], "hub": ["리무진은 티머니 태그가 안 돼요 — 매표소나 무인발권기에서 표를 사세요! 🎫", "AREX 일반열차는 티머니로 바로 탑승, 서울역에서 갈아타면 가장 저렴해요 💳"], "jeju": ["일출 명소는 해 뜨기 1시간 전 도착이 포인트! 🌅", "급행버스는 교통카드 거리비례 요금 — 내릴 때 꼭 태그하세요 🚌"], "station": ["큰 캐리어는 락커에 맡기고 가볍게 한 바퀴! 🎒", "승강장은 보통 출발 15~20분 전에 확정 — 전광판을 확인하세요!"], "rail": ["좌석은 출발 1개월 전 07:00 오픈! 주말 서울–부산은 조기 매진돼요 🚄", "자동발매기는 출발 10분 전에 닫혀요 — 창구나 앱을 이용하세요!"], "bus": ["T-money로 바로 타는 건 빈 좌석 있을 때만! 주말엔 미리 예매하세요 🚌", "경부·영동선은 서울고속버스터미널, 호남선은 센트럴시티 — 터미널이 달라요!"], "ferry": ["여권 실물 필수! 출항 30분~1시간 전에 터미널 도착하세요 🛳️", "겨울 동해는 결항이 잦아요 — 출항 당일 아침 운항 정보를 꼭 확인!"], "chk": ["24시간 창구부터 먼저! 낮 창구는 06:00~22:00이에요 ⏰", "줄 서지 말고 준비물 먼저 체크! 하나씩 누르면 완료 돼요 ✅"], "sub": ["AREX에서 4호선 갈아타면 명동·홍대 한 번에! 🚇", "노선 색만 기억해도 길 찾기가 쉬워져요 🎨"], "transit": ["기후동행카드는 공항에서 못 사요 — 티머니 먼저 챙기세요! 💳", "하루 2번 이상 탄다면 기후동행카드가 이득이에요!"], "gate": ["게이트 번호 큰 글씨만 따라가면 길 잃을 일 없어요! 🚪", "출발 시간 1시간 전에는 공항에 도착하세요!"], "ess": ["줄 서기 싫으면 미리 예약! 이륙 전에 바로 켜세요 ✈️", "QR 코드만 보여 주면 바로 입장이에요 📱"]}}, "en": {"more": "See more", "less": "Show less", "tipTag": "Hanbok tip", "recTag": "Best for", "best": "Fastest", "cheap": "Best value", "tips": {"kto": ["Photo spot is near the entrance — go early and you'll skip the crowd 📸", "Last entry is an hour before closing, so leave yourself some time!"], "onsen": ["Bring a towel and your own toiletries — the shop has them too 🧖", "Sunset is the most scenic soak in the open-air bath ♨️"], "stay": ["Themed rooms fill up — ask the hotel when you book 🛏️", "Check if they hold luggage so you can travel light after check-out 🎒"], "hub": ["You can't tap T-money on the limousine — buy a ticket at the counter or kiosk! 🎫", "All-stop AREX takes T-money; transfer at Seoul Station for the cheapest ride 💳"], "jeju": ["For sunrise spots, arrive an hour before the sun comes up 🌅", "Express buses are distance-based — tap on and off with your card 🚌"], "station": ["Drop the big bags in a locker and explore light! 🎒", "Platforms are usually posted 15–20 min before departure — check the board!"], "rail": ["Seats open at 07:00 one month ahead — weekend Seoul–Busan sells out fast 🚄", "Ticket machines close 10 min before departure — use the counter or app!"], "bus": ["T-money boarding only works if there's an empty seat — book ahead on weekends 🚌", "Gyeongbu/Gangwon routes leave from the Express Terminal; Honam from Central City!"], "ferry": ["Bring your actual passport! Be at the terminal 30–60 min before sailing 🛳️", "East Sea winter ferries get cancelled often — check on the morning of sailing!"], "chk": ["Hit the 24-hour counters first — daytime desks run 06:00–22:00 ⏰", "No queues needed here: tick each item as you go ✅"], "sub": ["AREX → Line 4 gets you to Myeongdong and Hongdae in one go 🚇", "Just remember the line colours and you'll find your way 🎨"], "transit": ["You can't buy the Climate Card at the airport — get T-money first! 💳", "Riding twice a day or more? The Climate Card pays off!"], "gate": ["Follow the big gate number and you can't get lost 🚪", "Be at the airport an hour before departure!"], "ess": ["Skip the queue by booking ahead — turn it on right after landing ✈️", "Just show the QR code and walk in 📱"]}}, "ja": {"more": "詳細を見る", "less": "閉じる", "tipTag": "韓服ワンポイント", "recTag": "こんな人におすすめ", "best": "最速", "cheap": "コスパ最強", "tips": {"kto": ["写真のベストスポットは入口近く！午前中なら人がぐっと少ないです 📸", "閉館1時間前に入場締切 — 余裕をもって出発しましょう！"], "onsen": ["タオルと洗面用具は持参がおすすめ。売店でも買えます 🧖", "露天風呂は夕暮れ時がいちばん風情があります ♨️"], "stay": ["テーマ別の客室は予約時にホテルへ相談すると選びやすいです 🛏️", "荷物預かりを確認！チェックアウト後も身軽に動けます 🎒"], "hub": ["リムジンはT-moneyタッチ不可 — 券売所か券売機で切符を買いましょう！ 🎫", "AREX普通列車はT-moneyで乗車OK、ソウル駅乗換が一番お得 💳"], "jeju": ["日の出スポットは日の出1時間前に到着がカギ！ 🌅", "急行バスは距離制 — 降りるときも必ずタッチしましょう 🚌"], "station": ["大きな荷物はロッカーへ預けて身軽に観光！ 🎒", "ホームは出発15〜20分前に決まるのが普通 — 発車案内板を確認！"], "rail": ["座席は1か月前の07:00から販売開始！週末のソウル–釜山は早く売り切れます 🚄", "券売機は出発10分前に販売終了 — 窓口かアプリで！"], "bus": ["T-moneyで乗れるのは空席があるときだけ！週末は事前予約を 🚌", "京釜・嶺東は高速ターミナル、湖南はセントラルシティ — ターミナルが違います！"], "ferry": ["パスポート実物必須！出港30分〜1時間前にターミナルへ 🛳️", "冬の東海は欠航が多い — 当日の朝に運航情報を確認！"], "chk": ["24時間の窓口をまずチェック — 昼の窓口は06:00〜22:00 ⏰", "並ばずに準備物をチェック！タップするだけで完了 ✅"], "sub": ["AREXから4号線に乗り換えれば明洞・弘大へ一本！ 🚇", "路線カラーを覚えるだけでも道案内がぐっと楽に 🎨"], "transit": ["気候同行カードは空港では買えません — まずT-moneyを！ 💳", "1日2回以上乗るなら気候同行カードがお得！"], "gate": ["ゲート番号の大きな表示をたどれば迷いません 🚪", "出発の1時間前には空港に到着しましょう！"], "ess": ["並びたくなければ事前予約！着陸後すぐオンに ✈️", "QRコードを見せるだけで入場OK 📱"]}}, "zh": {"more": "查看详情", "less": "收起", "tipTag": "韩服小贴士", "recTag": "推荐给这样的你", "best": "最快", "cheap": "性价比", "tips": {"kto": ["最佳机位在入口附近！早上来人会少很多 📸", "闭馆前1小时停止入场——提前出发更从容！"], "onsen": ["毛巾和洗漱用品记得带！现场小店也有卖 🧖", "露天温泉黄昏时最有氛围 ♨️"], "stay": ["主题房可选，预订时记得先问问酒店 🛏️", "确认行李寄存——退房后也能轻装出门 🎒"], "hub": ["机场大巴不能刷T-money——请到售票处或自助机买票！ 🎫", "AREX普通列车可用T-money，到首尔站换乘最省钱 💳"], "jeju": ["看日出请提前1小时到！ 🌅", "急行巴士按里程收费——下车也别忘了刷卡 🚌"], "station": ["大件行李寄存在储物柜，轻松逛街！ 🎒", "站台一般出发前15~20分钟才公布，看电子屏！"], "rail": ["座位提前1个月07:00开售！周末首尔—釜山很快售罄 🚄", "自助售票机出发前10分钟停售——用窗口或App！"], "bus": ["T-money直接上车仅限有空位时！周末请提前预订 🚌", "京釜·岭东在高速客运站，湖南在Central City——不是同一个站！"], "ferry": ["必须带护照原件！开船前30~60分钟到码头 🛳️", "冬季东海常停航——开船当天早上先查运行信息！"], "chk": ["先找24小时窗口——白天窗口06:00~22:00 ⏰", "不用排队，把东西一项项勾选就行 ✅"], "sub": ["AREX换乘4号线，明洞·弘大直达！ 🚇", "记住线路颜色，找路就轻松多了 🎨"], "transit": ["机场买不到气候同行卡——先备好T-money！ 💳", "一天坐2次以上，气候同行卡更划算！"], "gate": ["跟着大大的登机口号码走，不会迷路 🚪", "提前1小时到机场吧！"], "ess": ["不想排队就提前预订！落地就打开 ✈️", "出示QR码即可入场 📱"]}}, "fr": {"more": "Voir plus", "less": "Réduire", "tipTag": "Astuce hanbok", "recTag": "Idéal pour", "best": "Le plus rapide", "cheap": "Meilleur prix", "tips": {"kto": ["Le meilleur spot photo est près de l'entrée — venez tôt 📸", "Dernière entrée une heure avant la fermeture — partez tranquille !"], "onsen": ["Serviette et trousse de toilette : à prendre, la boutique en vend aussi 🧖", "Le coucher du soleil est le moment le plus magique pour le bain en plein air ♨️"], "stay": ["Chambres à thème : demandez à l'hôtel au moment de réserver 🛏️", "Vérifiez la consigne à bagages — on voyage léger après le check-out 🎒"], "hub": ["Pas de T-money dans le limousine — prenez un billet au guichet ou à la borne ! 🎫", "L'AREX omnibus accepte T-money ; changement à Seoul Station = le moins cher 💳"], "jeju": ["Pour le lever du soleil, arrivez une heure avant 🌅", "Bus express : tarif à la distance — tapez aussi à la descente 🚌"], "station": ["Déposez les gros sacs au casier et promenez-vous léger ! 🎒", "Le quai est annoncé 15–20 min avant — regardez les écrans !"], "rail": ["Les places ouvrent à 07:00 un mois avant — le week-end se vend vite 🚄", "Les bornes ferment 10 min avant le départ — guichet ou appli !"], "bus": ["T-money direct seulement s'il reste une place — réservez le week-end 🚌", "Gyeongbu/Gangwon : terminal Express ; Honam : Central City — deux gares différentes !"], "ferry": ["Passeport physique obligatoire ! Au terminal 30–60 min avant 🛳️", "En hiver, les traversées de la mer de l'Est sont souvent annulées — vérifiez le matin même !"], "chk": ["Commencez par les guichets 24 h — en journée, 06:00–22:00 ⏰", "Pas de file : cochez chaque étape au fur et à mesure ✅"], "sub": ["AREX → ligne 4 : Myeongdong et Hongdae d'un coup 🚇", "Retenez juste les couleurs des lignes, ça simplifie tout 🎨"], "transit": ["La Climate Card ne s'achète pas à l'aéroport — prenez d'abord T-money ! 💳", "Deux trajets ou plus par jour ? La Climate Card vaut le coup !"], "gate": ["Suivez le grand numéro de porte, impossible de se perdre 🚪", "Soyez à l'aéroport 1 h avant le départ !"], "ess": ["Évitez la file : réservez à l'avance — activez dès l'atterrissage ✈️", "Montrez le QR code et entrez 📱"]}}, "th": {"more": "ดูเพิ่มเติม", "less": "ย่อ", "tipTag": "ทริคชุดฮันบก", "recTag": "เหมาะสำหรับ", "best": "เร็วที่สุด", "cheap": "คุ้มที่สุด", "tips": {"kto": ["มุมถ่ายรูปสวยอยู่ใกล้ทางเข้า มาเช้าคนจะน้อยลง 📸", "ปิดรับเข้าชม 1 ชั่วโมงก่อนปิด — ออกเดินทางเผื่อเวลาไว้!"], "onsen": ["พกผ้าและของใช้ส่วนตัวมาด้วย ร้านในที่ก็มีขาย 🧖", "บ่อ露天ตอนพระอาทิตย์ตกบรรยากาศดีที่สุด ♨️"], "stay": ["ห้องแบบมีธีม ถามโรงแรมตอนจองจะเลือกได้ง่าย 🛏️", "เช็กว่าฝากกระเป๋าได้ไหม จะได้เที่ยวเบา ๆ หลังเช็กเอาต์ 🎒"], "hub": ["รถลีมูซีนแตะ T-money ไม่ได้ — ซื้อตั๋วที่เคาน์เตอร์หรือตู้ขายตั๋ว! 🎫", "AREX ขบวนธรรมดาใช้ T-money ได้ ต่อที่สถานีโซลประหยัดสุด 💳"], "jeju": ["จุดชมพระอาทิตย์ขึ้น มาก่อนพระอาทิตย์ขึ้น 1 ชั่วโมง! 🌅", "รถด่วนคิดตามระยะทาง — แตะบัตรทั้งขึ้นและลง 🚌"], "station": ["ฝากกระเป๋าใบใหญ่ไว้ในล็อกเกอร์ แล้วเที่ยวแบบเบา ๆ! 🎒", "ชานชาลามักประกาศก่อนออก 15–20 นาที — ดูป้ายไฟ!"], "rail": ["ที่นั่งเปิดจอง 07:00 ก่อนเดินทาง 1 เดือน — เสาร์อาทิตย์โซล–ปูซานเต็มเร็ว 🚄", "ตู้ขายตั๋วปิดก่อนออก 10 นาที — ใช้เคาน์เตอร์หรือแอป!"], "bus": ["แตะ T-money ขึ้นได้เฉพาะเมื่อมีที่นั่งว่าง — วันหยุดจองล่วงหน้า 🚌", "สายคย็องบู/ย็องดงขึ้นที่สถานี Express ส่วนโฮนัมขึ้น Central City — คนละสถานี!"], "ferry": ["ต้องพกพาสปอร์ตตัวจริง! ถึงท่าเรือก่อนออกเรือ 30–60 นาที 🛳️", "ทะเลตะวันออกหน้าหนาวยกเลิกบ่อย — เช้าวันออกเรือเช็กข้อมูลวิ่งเรือ!"], "chk": ["เริ่มที่เคาน์เตอร์ 24 ชั่วโมงก่อน — เคาน์เตอร์กลางวัน 06:00–22:00 ⏰", "ไม่ต้องต่อคิว แค่กดเช็กทีละอย่างก็เสร็จ ✅"], "sub": ["AREX ต่อสาย 4 ไปมย็องดง·ฮงแดได้ในเที่ยวเดียว 🚇", "จำสีของแต่ละสายไว้ หาทางง่ายขึ้นเยอะ 🎨"], "transit": ["การ์ด Climate ซื้อที่สนามบินไม่ได้ — เตรียม T-money ก่อน! 💳", "นั่งวันละ 2 ครั้งขึ้นไป การ์ด Climate คุ้มกว่า!"], "gate": ["เดินตามเลขประตูตัวใหญ่ ไม่มีทางหลง 🚪", "มาถึงสนามบินก่อนออก 1 ชั่วโมง!"], "ess": ["ไม่อยากต่อคิว จองล่วงหน้าเลย — เปิดใช้ได้ทันทีหลังลงเครื่อง ✈️", "โชว์ QR ก็เข้าได้เลย 📱"]}}, "vi": {"more": "Xem thêm", "less": "Thu gọn", "tipTag": "Mẹo hanbok", "recTag": "Phù hợp với", "best": "Nhanh nhất", "cheap": "Đáng tiền nhất", "tips": {"kto": ["Góc chụp đẹp ngay gần cổng vào — đi sớm sẽ vắng hẳn 📸", "Ngừng bán vé trước giờ đóng 1 tiếng — đi sớm cho thong thả!"], "onsen": ["Nhớ mang khăn và đồ vệ sinh cá nhân — cửa hàng ở đó cũng có bán 🧖", "Bồn lộ thiên đẹp nhất lúc hoàng hôn ♨️"], "stay": ["Phòng theo chủ đề có hạn — hỏi khách sạn ngay khi đặt 🛏️", "Hỏi xem có giữ hành lý không để nhẹ bước sau khi trả phòng 🎒"], "hub": ["Xe limousine không quẹt được T-money — mua vé ở quầy hoặc máy bán vé! 🎫", "Tàu AREX thường dùng được T-money, đổi ở ga Seoul là rẻ nhất 💳"], "jeju": ["Ngắm bình minh thì đến trước 1 tiếng! 🌅", "Xe buýt nhanh tính theo quãng đường — nhớ quẹt cả khi xuống 🚌"], "station": ["Gửi hành lý cồng kềnh vào tủ locker rồi đi chơi nhẹ nhõm! 🎒", "Sân ga thường công bố trước 15–20 phút — xem bảng điện tử!"], "rail": ["Ghế mở bán lúc 07:00 trước 1 tháng — cuối tuần Seoul–Busan hết rất nhanh 🚄", "Máy bán vé đóng trước 10 phút — dùng quầy hoặc ứng dụng!"], "bus": ["Quẹt T-money lên xe chỉ khi còn chỗ trống — cuối tuần nên đặt trước 🚌", "Tuyến Gyeongbu/Gangwon đi bến Express, Honam đi Central City — khác bến!"], "ferry": ["Bắt buộc mang hộ chiếu bản gốc! Có mặt trước giờ tàu chạy 30–60 phút 🛳️", "Biển Đông mùa đông hay hủy chuyến — sáng ngày đi nhớ kiểm tra lịch chạy!"], "chk": ["Ưu tiên quầy 24 giờ trước — quầy ban ngày 06:00–22:00 ⏰", "Không phải xếp hàng, chỉ tích từng mục là xong ✅"], "sub": ["AREX đổi sang tuyến 4 là tới Myeongdong, Hongdae một chuyến! 🚇", "Chỉ cần nhớ màu tuyến là tìm đường dễ hẳn 🎨"], "transit": ["Thẻ Climate không mua được ở sân bay — chuẩn bị T-money trước! 💳", "Đi từ 2 lượt/ngày trở lên thì thẻ Climate lời hơn!"], "gate": ["Đi theo số cổng thật to là không lạc 🚪", "Có mặt ở sân bay trước giờ bay 1 tiếng!"], "ess": ["Ngại xếp hàng thì đặt trước — vừa hạ cánh là bật ngay ✈️", "Chỉ cần đưa mã QR là vào được 📱"]}}, "de": {"more": "Mehr erfahren", "less": "Weniger anzeigen", "tipTag": "Hanbok-Tipp", "recTag": "Ideal für", "best": "Am schnellsten", "cheap": "Bester Preis", "tips": {"kto": ["Der Foto-Spot liegt gleich am Eingang — früh da sein lohnt sich 📸", "Letzter Einlass eine Stunde vor Schluss — lieber etwas früher los!"], "onsen": ["Handtuch und Toilettenartikel mitnehmen — im Laden gibt's auch welche 🧖", "Sonnenuntergang ist der schönste Moment im Freibad ♨️"], "stay": ["Themenzimmer sind gefragt — am besten beim Buchen nachfragen 🛏️", "Gepäckaufbewahrung checken: nach dem Check-out locker weiterreisen 🎒"], "hub": ["Im Limousine gilt kein T-money — Ticket am Schalter oder Automaten kaufen! 🎫", "AREX-Bummelzug nimmt T-money, Umstieg Seoul Station ist am günstigsten 💳"], "jeju": ["Für Sonnenaufgangs-Spots eine Stunde vorher da sein 🌅", "Expressbusse rechnen nach Distanz — beim Aussteigen auch tippen 🚌"], "station": ["Großes Gepäck ins Schließfach und leicht weiter! 🎒", "Gleise stehen meist 15–20 Min. vorher fest — auf die Anzeigetafel schauen!"], "rail": ["Plätze gibt es ab 07:00 einen Monat vorher — Wochenenden sind schnell weg 🚄", "Automaten schließen 10 Min. vor Abfahrt — Schalter oder App nutzen!"], "bus": ["T-money beim Einsteigen klappt nur bei freiem Platz — am Wochenende vorbuchen 🚌", "Gyeongbu/Gangwon: Express-Terminal, Honam: Central City — zwei verschiedene Terminals!"], "ferry": ["Reisepass im Original Pflicht! 30–60 Min. vor Abfahrt am Terminal 🛳️", "Im Winter fallen Ostsee-Fähren oft aus — am Morgen des Abfahrtstags prüfen!"], "chk": ["Erst die 24-h-Schalter abhaken — tagsüber 06:00–22:00 ⏰", "Keine Warteschlange: einfach Punkt für Punkt abhaken ✅"], "sub": ["AREX → Linie 4 bringt dich direkt nach Myeongdong und Hongdae 🚇", "Linienfarben merken — dann findest du dich leicht zurecht 🎨"], "transit": ["Die Climate Card gibt's nicht am Flughafen — zuerst T-money besorgen! 💳", "Ab zwei Fahrten am Tag lohnt sich die Climate Card!"], "gate": ["Einfach der großen Gate-Nummer folgen — so verläufst du dich nicht 🚪", "Eine Stunde vor Abflug am Flughafen sein!"], "ess": ["Keine Schlange: vorher buchen — direkt nach der Landung aktivieren ✈️", "QR-Code zeigen und reinspazieren 📱"]}}, "it": {"more": "Scopri di più", "less": "Chiudi", "tipTag": "Consiglio hanbok", "recTag": "Ideale per", "best": "Più veloce", "cheap": "Miglior prezzo", "tips": {"kto": ["Lo spot foto migliore è vicino all'ingresso — arriva presto 📸", "Ultimo ingresso un'ora prima della chiusura — parti con calma!"], "onsen": ["Porta asciugamano e cose da bagno — le vendono anche lì 🧖", "Il tramonto è il momento più bello per il bagno all'aperto ♨️"], "stay": ["Le camere a tema vanno a ruba — chiedi in hotel al momento di prenotare 🛏️", "Controlla il deposito bagagli per girare leggero dopo il check-out 🎒"], "hub": ["Sul limousine non si paga con T-money — compra il biglietto allo sportello o alla macchina! 🎫", "L'AREX ordinario accetta T-money; cambio a Seoul Station = la soluzione più economica 💳"], "jeju": ["Per l'alba arriva un'ora prima 🌅", "Bus express a tariffa chilometrica — passa la carta anche scendendo 🚌"], "station": ["Lascia le valigie grandi in armadietto e gira leggero! 🎒", "I binari si conoscono 15–20 min prima — controlla i tabelloni!"], "rail": ["I posti aprono alle 07:00 un mese prima — nel weekend Seoul–Busan va sold out 🚄", "Le macchine chiudono 10 min prima — usa sportello o app!"], "bus": ["T-money a bordo solo se c'è posto libero — prenota nel weekend 🚌", "Gyeongbu/Gangwon: terminal Express; Honam: Central City — due terminal diversi!"], "ferry": ["Passaporto cartaceo obbligatorio! Al terminal 30–60 min prima 🛳️", "D'inverno i traghetti del Mare dell'Est saltano spesso — controlla la mattina stessa!"], "chk": ["Inizia dagli sportelli 24 ore — di giorno 06:00–22:00 ⏰", "Niente code: spunta ogni voce mentre procedi ✅"], "sub": ["AREX → linea 4: Myeongdong e Hongdae in un colpo 🚇", "Basta ricordare i colori delle linee e ti orienti facile 🎨"], "transit": ["La Climate Card non si compra in aeroporto — prima prendi T-money! 💳", "Due corse o più al giorno? La Climate Card conviene!"], "gate": ["Segui il grande numero del gate e non ti perdi 🚪", "In aeroporto un'ora prima della partenza!"], "ess": ["Niente fila: prenota prima — attiva appena atterri ✈️", "Mostra il QR code ed entri 📱"]}}, "ru": {"more": "Подробнее", "less": "Свернуть", "tipTag": "Совет по ханбоку", "recTag": "Кому подходит", "best": "Самый быстрый", "cheap": "Лучшая цена", "tips": {"kto": ["Лучшее место для фото — у входа; приходите утром, и людей будет заметно меньше 📸", "Последний вход — за час до закрытия, так что выезжайте с запасом!"], "onsen": ["Возьмите полотенце и свои принадлежности — в магазине на месте тоже есть 🧖", "В открытой ванне красивее всего на закате ♨️"], "stay": ["Тематических номеров мало — спросите отель при бронировании 🛏️", "Уточните, можно ли оставить багаж, — после выезда будет легко 🎒"], "hub": ["В лимузине нельзя приложить T-money — купите билет в кассе или автомате! 🎫", "AREX all-stop принимает T-money; пересадка на станции Сеул — самый дешёвый вариант 💳"], "jeju": ["На рассветные места приезжайте за час до восхода 🌅", "Экспресс-автобусы считают по расстоянию — приложите карту и на выходе 🚌"], "station": ["Большие чемоданы — в камеру хранения, и гуляйте налегке! 🎒", "Платформу обычно объявляют за 15–20 минут до отправления — смотрите табло!"], "rail": ["Места открываются в 07:00 за месяц — в выходные Сеул–Пусан раскупают быстро 🚄", "Автоматы закрываются за 10 минут до отправления — пользуйтесь кассой или приложением!"], "bus": ["По T-money можно сесть, только если есть свободные места — в выходные бронируйте заранее 🚌", "Линии Кёнбу·Ёндон — с терминала экспресс-автобусов, Хонам — с Central City: разные терминалы!"], "ferry": ["Паспорт обязательно в оригинале! Будьте в терминале за 30–60 минут до отправления 🛳️", "Зимой на восточном побережье рейсы часто отменяют — проверяйте утром в день рейса!"], "chk": ["Сначала круглосуточные окошки — дневные работают 06:00–22:00 ⏰", "Очередей нет: отмечайте пункты по одному ✅"], "sub": ["AREX → линия 4 — и вы сразу в Мёндоне и Хондэ! 🚇", "Запомните цвета линий — и ориентироваться станет проще 🎨"], "transit": ["Climate Card в аэропорту не продают — сначала возьмите T-money! 💳", "Если ездите дважды в день или чаще, Climate Card выгоднее!"], "gate": ["Идите по крупным номерам выходов — и не заблудитесь 🚪", "Будьте в аэропорту за час до вылета!"], "ess": ["Не хотите очереди — бронируйте заранее: включите сразу после посадки ✈️", "Покажите QR-код и проходите 📱"]}}};
  function cxT() { return CX_TEXT[state.lang] || CX_TEXT.en; }
  function cxShort(s, max) {
    s = String(s == null ? '' : s).replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
    max = max || 30;
    if (!s) return '';
    var parts = s.split(/\s*[·•|]\s+|\s+\/\s+|\s+—\s+|\s+–\s+/);
    var out = (parts[0] || s).replace(/\s*\(.*$/, '').trim();
    if (out.length < 4) out = (parts[0] || s).trim();
    if (out.length > max) {
      var arrow = out.split(/\s*(?:→|->)\s*/);
      if (arrow.length > 1 && arrow[0].length >= 6 && arrow[0].length <= max) out = arrow[0].trim();
    }
    if (out.length > max) {
      var cut = out.slice(0, max - 1);
      var sp = cut.lastIndexOf(' ');
      if (sp > max * 0.55) cut = cut.slice(0, sp);
      out = cut.replace(/[\s,·.;:]+$/, '') + '…';
    }
    return out;
  }
  function cxStat(big, label, tone, ico, sub, extra) {
    if (big == null || big === '') return '';
    return '<span class="cx-stat tone-' + (tone || 'b') + (String(big).length > 13 ? ' cx-stat-long' : '') + (extra ? ' ' + extra : '') + '">' +
      (ico ? '<span class="cx-stat-ico" aria-hidden="true">' + ico + '</span>' : '') +
      '<span class="cx-stat-t"><b>' + esc(big) + '</b>' +
      (sub ? '<span class="cx-stat-sub">' + esc(sub) + '</span>' : '') +
      (label ? '<i>' + esc(label) + '</i>' : '') + '</span></span>';
  }
  function cxStats(list, cls) {
    var out = (list || []).map(function (x) { return x ? cxStat(x[0], x[1], x[2], x[3], x[4], x[5]) : ''; }).join('');
    return out ? '<div class="cx-stats' + (cls ? ' ' + cls : '') + '">' + out + '</div>' : '';
  }
  function cxTipBubble(cat, i) {
    var t = cxT(), list = (t.tips && t.tips[cat]) || [];
    if (!list.length) return '';
    var txt = list[Math.abs(i || 0) % list.length];
    return '<div class="cx-tip"><span class="cx-tip-av" aria-hidden="true">' + WALKER_SVG + '</span>' +
      '<span class="cx-tip-b"><span class="cx-tip-k">' + esc(t.tipTag) + '</span>' + esc(txt) + '</span></div>';
  }
  function cxMore(id, detailHtml) {
    if (!detailHtml) return '';
    var open = !!(state.openMore && state.openMore[id]);
    var t = cxT();
    return '<button type="button" class="cx-toggle' + (open ? ' is-open' : '') + '" data-more="' + esc(id) + '" aria-expanded="' + (open ? 'true' : 'false') + '" aria-controls="' + esc(id) + '">' +
      '<span class="cx-tg-t">' + esc(open ? t.less : t.more) + '</span><span class="cx-tg-ar" aria-hidden="true">' + (open ? '▴' : '▾') + '</span></button>' +
      '<div class="cx-more" id="' + esc(id) + '"' + (open ? '' : ' hidden') + '>' + detailHtml + '</div>';
  }
  function cxSetOpen(id, open) {
    var box = document.getElementById(id);
    if (box) box.hidden = !open;
    var btns = document.querySelectorAll('[data-more="' + id + '"]');
    var t = cxT();
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      b.classList.toggle('is-open', !!open);
      var lbl = b.querySelector('.cx-tg-t'), ar = b.querySelector('.cx-tg-ar');
      if (lbl) lbl.textContent = open ? t.less : t.more;
      if (ar) ar.textContent = open ? '▴' : '▾';
    }
    if (!state.openMore) state.openMore = {};
    if (open) state.openMore[id] = 1; else delete state.openMore[id];
  }
  function cxToggle(id) { var box = document.getElementById(id); cxSetOpen(id, !box || box.hidden); }
  function cxReveal(el) {
    if (!el) return;
    var box = null;
    if (el.classList && el.classList.contains('cx-more')) box = el;
    else if (el.closest) box = el.closest('.cx-more');
    if (!box && el.querySelector) box = el.querySelector('.cx-more[hidden]');
    if (box && box.hidden && box.id) cxSetOpen(box.id, true);
  }
  function cxMoney(s) {
    var m = String(s || '').replace(/\u00a0/g, ' ').match(/(?:₩|KRW)\s?[\d,]+/i);
    if (m) return m[0].replace(/\s+/g, ' ').replace(/^KRW\s?/i, '₩');
    var m2 = String(s || '').match(/[\d,]+\s?(?:원|won|yen|円|元|บาท|đồng|동)/i);
    return m2 ? m2[0] : '';
  }
  function cxFare(s) { var m = String(s || '').match(/₩[\d,]+(?:[~–-][₩\d,]+)?/); return m ? m[0] : cxShort(s, 16); }
  function cxMoneyNum(s) { var m = cxMoney(s); var n = m.replace(/[^\d]/g, ''); return n ? parseInt(n, 10) : null; }
  function cxMinNum(s) {
    var m = String(s || '').match(/(\d+)\s*(?:시간|분|min|分|分钟|นาที|phút|Min\.?|minut)/i);
    if (!m) return null;
    /* "1시간 30분" → 90 */
    var h = String(s || '').match(/(\d+)\s*(?:시간|hours?|hrs?|時間|小时|ชั่วโมง|giờ|Stunden?|ore)/i);
    var mm = String(s || '').match(/(\d+)\s*(?:분|min|分|分钟|นาที|phút|Min\.?|minut)/i);
    var v = 0;
    if (h) v += parseInt(h[1], 10) * 60;
    if (mm) v += parseInt(mm[1], 10);
    return v || null;
  }
  function cxDur(s) {
    var m = String(s || '').match(/(?:약\s*)?\d+(?:\s*[~–-]\s*\d+)?\s*(?:시간(?:\s*\d+\s*분)?|분|hours?|hrs?|時間|小时|ชั่วโมง|giờ|Stunden?|ore|min(?:utes?)?)/i);
    return m ? m[0].trim() : '';
  }
  function cxRouteBadges(routes) {
    var out = (routes || []).map(function () { return ''; });
    if (!routes || routes.length < 2) return out;
    var T = cxT();
    var fnums = routes.map(function (r) { return cxMoneyNum(r.fare); });
    var tnums = routes.map(function (r) { return cxMinNum((r.time || '') + ' ' + (r.fare || '')); });
    function minOf(a) { var v = a.filter(function (n) { return n != null && n > 0; }); return v.length ? Math.min.apply(null, v) : null; }
    function cnt(a, v) { return a.filter(function (n) { return n === v; }).length; }
    var fmin = minOf(fnums), tmin = minOf(tnums);
    routes.forEach(function (r, i) {
      var b = '';
      if (tmin != null && tnums[i] === tmin && cnt(tnums, tmin) === 1) b += '<span class="cx-route-badge b-fast">⚡ ' + esc(T.best) + '</span>';
      if (fmin != null && fnums[i] === fmin && cnt(fnums, fmin) === 1) b += '<span class="cx-route-badge b-cheap">💰 ' + esc(T.cheap) + '</span>';
      out[i] = b;
    });
    return out;
  }
  function cxRecList(items, cls) {
    var arr = (items || []).map(function (q) {
      var parts = String(q || '').split(/\s*(?:→|->|⇒)\s*/);
      var who = parts.length > 1 ? parts[0] : '';
      var what = parts.length > 1 ? parts.slice(1).join(' → ') : parts[0];
      if (!what) return '';
      return '<span class="cx-rec"><span class="cx-rec-ico" aria-hidden="true">👍</span>' +
        (who ? '<i>' + esc(who) + '</i>' : '') + '<b>' + esc(what) + '</b></span>';
    }).join('');
    if (!arr) return '';
    return '<div class="cx-recs' + (cls ? ' ' + cls : '') + '"><span class="cx-recs-t">' + esc(cxT().recTag) + '</span><div class="cx-recs-row">' + arr + '</div></div>';
  }
  function cxGate(g, gateWord, id) {
    return '<article class="card gate cx-gate"><div class="gate-no"><span class="gate-word">' + esc(gateWord) + '</span>' + esc(g.gate) + '</div>' +
      '<div class="gate-body"><h3>' + esc(g.title) + '</h3>' +
      cxMore(id, '<ul>' + (g.rows || []).map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>') +
      '</div></article>';
  }
  function cxKvRows(rows) {
    return '<dl class="kv">' + (rows || []).map(function (r) {
      return '<div class="kv-row"><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>';
    }).join('') + '</dl>';
  }
  function cxKvCard(rows, id) {
    rows = rows || [];
    if (rows.length <= 2) return '<div class="card cx-kvcard">' + cxKvRows(rows) + '</div>';
    return '<div class="card cx-kvcard">' + cxKvRows(rows.slice(0, 2)) + cxMore(id, cxKvRows(rows.slice(2))) + '</div>';
  }
  function cxList(items, muted, id) {
    items = items || [];
    var cls = 'cx-ul' + (muted ? ' muted' : '');
    function li(x) { return '<li>' + esc(x) + '</li>'; }
    if (items.length <= 1) return '<div class="card cx-listcard"><ul class="' + cls + '">' + items.map(li).join('') + '</ul></div>';
    return '<div class="card cx-listcard"><ul class="' + cls + '">' + items.slice(0, 1).map(li).join('') + '</ul>' +
      cxMore(id, '<ul class="' + cls + '">' + items.slice(1).map(li).join('') + '</ul>') + '</div>';
  }

  /* ---------- screen mode: 자동 / 📱 모바일 / 💻 PC ---------- */
  function layoutFor(view) {
    if (view === 'mobile') return 'mobile';
    if (view === 'pc') return 'pc';
    var w = window.innerWidth || document.documentElement.clientWidth || 1024;
    return w >= PC_MIN ? 'pc' : 'mobile';
  }
  function applyView() {
    var root = document.documentElement;
    var layout = layoutFor(state.view);
    root.setAttribute('data-mode', state.view);
    root.setAttribute('data-layout', layout);
    /* On a narrow screen, 💻 PC shows the whole desktop canvas scaled down to fit */
    var w = window.innerWidth || document.documentElement.clientWidth || 0;
    if (layout === 'pc' && w > 0 && w < PC_CANVAS) {
      root.style.setProperty('--fit-zoom', String(Math.round((w / PC_CANVAS) * 10000) / 10000));
      root.setAttribute('data-fit', '1');
    } else {
      root.style.removeProperty('--fit-zoom');
      root.removeAttribute('data-fit');
    }
  }

  /* ---------- checklist storage (one localStorage key per item) ---------- */
  function isDone(id) {
    try { return localStorage.getItem(CHK_KEYS[id]) === '1'; } catch (e) { return false; }
  }
  function setDone(id, on) {
    try {
      if (on) localStorage.setItem(CHK_KEYS[id], '1');
      else localStorage.removeItem(CHK_KEYS[id]);
    } catch (e) { /* storage off */ }
  }
  function doneCount() {
    var n = 0;
    c().chk.items.forEach(function (it) { if (isDone(it.id)) n++; });
    return n;
  }
  function toggleChk(id) {
    if (!CHK_KEYS[id]) return;
    setDone(id, !isDone(id));
    render();
  }
  function resetChk() {
    Object.keys(CHK_KEYS).forEach(function (id) { setDone(id, false); });
    state.sel = null;
    render();
  }

  /* ---------- map geometry (viewBox 360 x 250) ---------- */
  function curveTopY(t) { return 84 - 216 * t * (1 - t); }
  function curveBotY(t) { return 214 + 40 * t * (1 - t); }
  function xAt(t) { return 20 + 320 * t; }
  function yAt(t, h) { var yb = curveBotY(t), yt = curveTopY(t); return yb + (yt - yb) * h; }
  function exitT(term, n) {
    var N = D.geo[term].exits;
    return 0.045 + 0.91 * ((N - n) / (N - 1));
  }
  function hallT(term, l) {
    var hs = D.geo[term].halls;
    for (var i = 0; i < hs.length; i++) if (hs[i].l === l) return hs[i].t;
    return 0.5;
  }
  function pinXY(term, pin) {
    if (pin.k === 'exit') { var t = exitT(term, pin.n); return [xAt(t), yAt(t, pin.h)]; }
    if (pin.k === 'hall') { var ht = hallT(term, pin.l); return [xAt(ht), yAt(ht, pin.h)]; }
    return [xAt(pin.t), yAt(pin.t, pin.h)];
  }
  function placesFor(term) { return c().map.places[term] || []; }
  function findPlace(term, id) {
    var arr = placesFor(term);
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
    return null;
  }
  function pinsFor(term, id) { return (D.pins[term] && D.pins[term][id]) || []; }

  /* ---------- terminal map pins: 25px letter discs (₩ ATM SIM 24 BAG WC i BUS) + legend (PDF p.8) ---------- */
  var PIN_R = 13.2;                                  /* SVG units → ~24px disc at 390px, ~22px at 360px */
  function pinGlyph(p) {
    if (p.cat === 'exchange') return '₩';
    if (p.cat === 'atm') return 'ATM';
    if (p.cat === 'sim') return 'SIM';
    if (p.cat === 'convenience') return '24';
    if (p.cat === 'luggage') return 'BAG';
    if (p.cat === 'restroom') return 'WC';
    if (p.cat === 'info') return p.id.indexOf('bus') >= 0 ? 'BUS' : 'i';
    if (p.cat === 'transit') return 'BUS';
    return '•';
  }
  function pinTone(p) { return (p.cat === 'info' && p.id.indexOf('bus') >= 0) ? 'bus' : p.cat; }
  function glyphCls(g) { return g.length >= 3 ? ' s3' : ''; }
  /* Spread the letter pins from their real spots so no two discs overlap (deterministic; runs per render) */
  function layoutPins(aim) {
    var n = aim.length, soft = PIN_R * 2 + 2.6;
    var xmin = 20 + PIN_R + 1.2, xmax = 340 - PIN_R - 1.2, ymin = 86.5, ymax = 189.5;
    var p = aim.map(function (o) { return { x: o.x, y: o.y, x0: o.x, y0: o.y, o: o }; });
    var i, j, a, b, dx, dy, d, push, ux, uy, k;
    function repel() {
      for (i = 0; i < n; i++) {
        for (j = i + 1; j < n; j++) {
          a = p[i]; b = p[j];
          dx = b.x - a.x; dy = b.y - a.y; d = Math.sqrt(dx * dx + dy * dy);
          if (d < 1e-6) { dx = 1; dy = 0; d = 1; }
          if (d < soft) {
            push = (soft - d) / 2; ux = dx / d; uy = dy / d;
            a.x -= ux * push; a.y -= uy * push;
            b.x += ux * push; b.y += uy * push;
          }
        }
      }
    }
    for (k = 0; k < 700; k++) {
      repel();
      for (i = 0; i < n; i++) {
        a = p[i];
        a.x += (a.x0 - a.x) * 0.04; a.y += (a.y0 - a.y) * 0.04;
        a.x = a.x < xmin ? xmin : (a.x > xmax ? xmax : a.x);
        a.y = a.y < ymin ? ymin : (a.y > ymax ? ymax : a.y);
      }
    }
    for (k = 0; k < 600; k++) {
      repel();
      for (i = 0; i < n; i++) {
        a = p[i];
        a.x += (a.x0 - a.x) * 0.002; a.y += (a.y0 - a.y) * 0.002;
        a.x = a.x < xmin ? xmin : (a.x > xmax ? xmax : a.x);
        a.y = a.y < ymin ? ymin : (a.y > ymax ? ymax : a.y);
      }
    }
    return p;
  }
  function mapSVG(term, decor) {
    var g = D.geo[term];
    var tx = c();
    var out = [];
    var termLabel = term === 't1' ? 'T1' : 'T2';
    out.push('<svg class="map-svg ' + term + (decor ? ' decor' : '') + '" viewBox="0 0 360 250" ' +
      (decor ? 'aria-hidden="true" focusable="false"' :
        'role="group" aria-label="' + esc(fmt(tx.map.svgAria, { term: termLabel })) + '"') + '>');
    out.push('<path class="fan" d="M20 214 Q180 254 340 214 L340 84 Q180 -24 20 84 Z"/>');
    g.halls.forEach(function (h) {
      var x = r1(xAt(h.t)), y = r1(curveTopY(h.t));
      out.push('<g class="hall" aria-hidden="true"><rect x="' + r1(x - 12) + '" y="' + r1(y - 11) + '" width="24" height="22" rx="7"/>' +
        '<text x="' + x + '" y="' + y + '">' + esc(h.l) + '</text></g>');
    });
    for (var n = 1; n <= g.exits; n++) {
      var t = exitT(term, n), ex = r1(xAt(t)), ey = r1(curveBotY(t));
      out.push('<g class="exit" aria-hidden="true"><rect x="' + r1(ex - 10) + '" y="' + r1(ey - 11) + '" width="20" height="22" rx="6"/>' +
        '<text x="' + ex + '" y="' + ey + '">' + n + '</text></g>');
    }
    if (decor) {
      placesFor(term).forEach(function (p) {
        pinsFor(term, p.id).forEach(function (pin) {
          var xy = pinXY(term, pin), x = r1(xy[0]), y = r1(xy[1]);
          out.push('<g class="pin c-' + pinTone(p) + '"><circle class="dot" cx="' + x + '" cy="' + y + '" r="6"/></g>');
        });
      });
    } else {
      var aim = [];
      placesFor(term).forEach(function (p) {
        pinsFor(term, p.id).forEach(function (pin) {
          var xy = pinXY(term, pin);
          aim.push({ x: xy[0], y: xy[1], p: p });
        });
      });
      layoutPins(aim).forEach(function (q) {
        var p = q.o.p, x = r1(q.x), y = r1(q.y), gl = pinGlyph(p);
        var dim = state.cat !== 'all' && state.cat !== p.cat;
        var on = state.sel === p.id;
        var cls = 'pin c-' + pinTone(p) + (dim ? ' dim' : '') + (on ? ' on' : '');
        var label = p.name + (p.time ? ', ' + p.time : '') + ' — ' + p.floor + ' ' + p.where;
        out.push('<g class="' + cls + '" data-loc="' + esc(p.id) + '" role="button" tabindex="0" aria-label="' + esc(label) + '">' +
          '<circle class="halo" cx="' + x + '" cy="' + y + '" r="16"/>' +
          '<circle class="hit" cx="' + x + '" cy="' + y + '" r="15.2"/>' +
          '<circle class="dot" cx="' + x + '" cy="' + y + '" r="' + (on ? PIN_R + 1.2 : PIN_R) + '"/>' +
          '<text class="pt' + glyphCls(gl) + '" x="' + x + '" y="' + y + '">' + esc(gl) + '</text></g>');
      });
    }
    out.push('</svg>');
    return out.join('');
  }
  /* Legend right under the map — labels come from the localized map category names (10 languages) */
  function mapLegendHtml(term) {
    var tx = c().map, seen = {}, list = [];
    placesFor(term).forEach(function (p) {
      if (!pinsFor(term, p.id).length) return;
      var tone = pinTone(p);
      if (!seen[tone]) seen[tone] = { glyph: pinGlyph(p), label: tone === 'bus' ? p.name : (((tx.cats || {})[tone]) || tone) };
    });
    ['exchange', 'atm', 'sim', 'convenience', 'luggage', 'restroom', 'info', 'bus'].forEach(function (tone) {
      if (seen[tone]) list.push('<span class="lg" role="listitem"><i class="lg-dot c-' + tone + glyphCls(seen[tone].glyph) + '" aria-hidden="true">' + esc(seen[tone].glyph) + '</i>' + esc(seen[tone].label) + '</span>');
    });
    if (!list.length) return '';
    return '<div class="map-legend" role="list" aria-label="' + esc(tx.title) + '">' + list.join('') + '</div>';
  }

  /* ---------- header / tabs ---------- */
  function renderHeader() {
    var tx = c(), lm = langMeta();
    document.documentElement.lang = lm.htmlLang;
    document.documentElement.setAttribute('translate', 'no');
    document.documentElement.classList.add('notranslate');
    document.title = tx.meta.title;
    var bn = document.getElementById('brandName');
    if (bn) bn.textContent = tx.brandName || 'K-Trip Guide';
    var sub = document.getElementById('brandSub');
    if (sub) sub.textContent = tx.brandSub;
    var brand = document.querySelector && document.querySelector('.brand');
    if (brand && brand.setAttribute) brand.setAttribute('aria-label', (tx.brandName || 'K-Trip Guide') + ' — ' + tx.brandSub);
    var tb = document.getElementById('totop');
    if (tb) {
      var tl = tx.totop || 'Back to top';
      tb.setAttribute('aria-label', tl);
      tb.setAttribute('title', tl);
    }
    var fxb = document.getElementById('fxFab');
    if (fxb) {
      var fxt = FX_TEXT[state.lang] || FX_TEXT.en;
      fxb.setAttribute('aria-label', fxt.btn);
      fxb.setAttribute('title', fxt.btn);
    }
    var spb = document.getElementById('spFab');
    if (spb) {
      var spt = SP_TEXT[state.lang] || SP_TEXT.en;
      spb.setAttribute('aria-label', spt.btn);
      spb.setAttribute('title', spt.btn);
    }
    var sb = document.getElementById('searchBtn');
    if (sb) {
      var sx = tx.search || {};
      sb.setAttribute('aria-label', sx.openAria || 'Search');
      sb.setAttribute('title', sx.button || 'Search');
    }
    var nav = document.getElementById('langs');
    nav.setAttribute('aria-label', tx.langAria);
    state.langOpen = false;
    nav.innerHTML = '<button type="button" class="lang-globe" id="langBtn" data-act="lang-toggle" aria-haspopup="true" aria-expanded="false" aria-controls="langMenu" aria-label="' + esc(tx.langAria) + '">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.7 2.6 4.1 5.6 4.1 9s-1.4 6.4-4.1 9c-2.7-2.6-4.1-5.6-4.1-9S9.3 5.6 12 3z"/></svg>' +
        '<span class="lang-cur">' + esc(lm.short || lm.code.toUpperCase()) + '</span></button>' +
      '<div class="lang-menu" id="langMenu" role="menu" aria-label="' + esc(tx.langAria) + '" hidden>' +
        D.langs.map(function (l) {
          var on = l.code === state.lang;
          return '<button type="button" class="lang-item" role="menuitemradio" aria-checked="' + on + '" data-lang="' + l.code + '" lang="' + l.htmlLang + '">' +
            '<span class="lang-flag" aria-hidden="true">' + esc(LANG_FLAG[l.code] || '🌐') + '</span>' +
            '<span class="lang-name">' + esc(l.label) + '</span>' +
            (on ? '<span class="lang-check" aria-hidden="true">✓</span>' : '') + '</button>';
        }).join('') +
      '</div>';
  }

  /* ---------- K-Trip series guides (K-POP & K-Drama, Camping · Van life · Fishing) ---------- */
  function seriesUrl(u) { try { var x = new URL(u, window.location.href); x.searchParams.set('lang', state.lang); return x.toString(); } catch (e) { return u; } }
  function sisterItems() {
    var tx = c().sisters || {}, items = tx.items || {}, out = [];
    for (var i = 0; i < SISTERS.length; i++) {
      var s = SISTERS[i], fb = s && SISTER_FALLBACK[s.id], tr = s && SISTER_I18N[state.lang] && SISTER_I18N[state.lang][s.id], it = s && (items[s.id] || (fb ? {emoji: fb.emoji, no: fb.no, name: (tr && tr.name) || fb.name, short: (tr && tr.short) || fb.short, desc: (tr && tr.desc) || fb.desc, cta: (tr && tr.cta) || fb.cta} : null));
      if (!s || s.hidden || !it || !s.url) continue;
      out.push({ id: s.id, url: s.url, emoji: it.emoji || '', no: it.no || '', name: it.name || '', short: it.short || it.name || '', desc: it.desc || '', cta: it.cta || tx.visit || '' });
    }
    return out;
  }

  /* Top series row — the other K-Trip guides as compact wrapping chip rows (6 chips in 2 rows on mobile, 2026-12-24) */
  function renderSeriesNav() {
    var tx = c().sisters || {}, sx = c().series || {}, list = sisterItems();
    if (!list.length) return '';
    var nw = tx.newWin || '';
    return '<nav class="series-nav" id="seriesNav" aria-label="' + esc(sx.aria || tx.kicker || 'K-Trip series') + '">' +
      '<div class="series-head"><span class="series-kicker">' + esc(sx.kicker || tx.kicker || '') + '</span>' +
      installTopBtnHtml() + '</div>' +
      '<div class="series-chips" role="list">' +
        list.map(function (it) {
          return '<a class="series-chip" role="listitem" href="' + esc(seriesUrl(it.url)) + '" target="_blank" rel="noopener noreferrer" aria-label="' +
            esc(it.short + ' — ' + nw) + '">' +
            '<span class="series-emoji" aria-hidden="true">' + esc(it.emoji) + '</span>' +
            '<span class="series-name">' + esc(it.short) + '</span>' +
            '<span class="series-ar" aria-hidden="true">↗</span></a>';
        }).join('') +
      '</div></nav>';
  }

  function renderSister() {
    var tx = c().sisters || {}, list = sisterItems();
    if (!list.length) return '';
    return '<section class="sec" id="sec-sister">' +
      '<div class="sec-head"><h2>' + esc(tx.title || tx.kicker || '') + '</h2><p>' + esc(tx.sub || '') + '</p></div>' +
      '<div class="sister-grid">' + list.map(function (it) {
        return '<a class="sister-card" href="' + esc(seriesUrl(it.url)) + '" target="_blank" rel="noopener noreferrer">' +
          '<span class="sister-tag">' + esc((it.emoji ? it.emoji + ' ' : '') + it.no) + '</span>' +
          '<h3>' + esc(it.name) + '</h3>' +
          '<p>' + esc(it.desc) + '</p>' +
          '<span class="btn key sister-cta">' + esc(it.cta) + ' <span aria-hidden="true">↗</span></span></a>';
      }).join('') + '</div></section>';
  }

  function renderFootSisters() {
    var tx = c().sisters || {}, list = sisterItems();
    if (!list.length) return '';
    return '<nav class="foot-sisters" aria-label="' + esc(tx.aria || tx.kicker || 'K-Series') + '">' +
      '<p class="foot-sisters-t">' + esc(tx.kicker || '') + '</p><ul>' + list.map(function (it, i) {
        return '<li><a href="' + esc(seriesUrl(it.url)) + '" target="_blank" rel="noopener noreferrer">' +
          '<span class="foot-sister-no" aria-hidden="true">' + esc(it.emoji || (i + 1)) + '</span>' +
          '<span>' + esc(it.no + ' · ' + it.name) + '</span>' +
          '<span class="foot-sister-ar" aria-hidden="true">↗</span></a></li>';
      }).join('') + '</ul></nav>';
  }

  function isReduced() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function carTouch() { carNextAt = Date.now() + CAR_PAUSE_MS; }
  function syncCarPause() { carNextAt = Date.now() + 400; }

  /* Airport hero — ONE big swipeable card carousel (Incheon / Gimpo / Jeju).
     Manual only: drag/swipe the big card, or tap the ‹ › arrows or the 3 named dots.
     There is no timer, so the airport never changes by itself while reading. */
  function renderHeroCar() {
    var tx = c();
    var idx = Math.max(0, AIRPORTS.indexOf(state.airport));
    var slides = AIRPORTS.map(function (code, i) {
      var on = i === idx;
      var t = tx.tabs[code];
      var inner = code === 'icn' ? renderHero() : (code === 'cju' ? renderJejuHero() : renderOtherHero(code));
      return '<div class="hc-slide' + (on ? ' is-on' : '') + '" data-airport="' + code + '" role="group" aria-roledescription="slide" aria-label="' +
        (i + 1) + ' / ' + AIRPORTS.length + ' · ' + esc(t.full) + '"' + (on ? '' : ' aria-hidden="true"') + '>' + inner + '</div>';
    }).join('');
    var dots = AIRPORTS.map(function (code, i) {
      var t = tx.tabs[code];
      return '<button type="button" class="hc-dot' + (i === idx ? ' is-on' : '') + '" data-cardot="' + i + '" aria-label="' + esc(t.chip) +
        ' (' + (i + 1) + '/' + AIRPORTS.length + ')"' + (i === idx ? ' aria-current="true"' : '') + '>' +
        '<span class="hc-dot-pin" aria-hidden="true"></span><span class="hc-dot-lbl">' + esc(t.chip) + '</span></button>';
    }).join('');
    return '<section class="hero-car" id="heroCar" aria-roledescription="carousel" aria-label="' + esc(tx.airportLabel) + '">' +
      '<div class="hc-view" data-carview>' +
        '<div class="hc-track" style="transform:translateX(-' + (idx * 100) + '%)">' + slides + '</div>' +
      '</div>' +
      '<div class="hc-bar">' +
        '<button type="button" class="hc-arrow" data-carprev aria-label="' + esc(tx.carPrev || 'Previous') + '">‹</button>' +
        '<div class="hc-dots" role="group" aria-label="' + esc(tx.airportLabel) + '">' + dots + '</div>' +
        '<button type="button" class="hc-arrow" data-carnext aria-label="' + esc(tx.carNext || 'Next') + '">›</button>' +
        '<span class="hc-count sr-only" aria-live="polite">' + (idx + 1) + ' / ' + AIRPORTS.length + '</span>' +
      '</div></section>';
  }

  function switchAirport(code, auto) {
    if (code === state.airport || AIRPORTS.indexOf(code) < 0) return;
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    var from = AIRPORTS.indexOf(state.airport), to = AIRPORTS.indexOf(code);
    state.carDir = (to === (from + 1) % AIRPORTS.length) ? 'next' : 'prev';
    state.airport = code; ssSet(SESSION.airport, code);
    if (code === 'cju') setKtoRegion('jeju', true);
    else if (state.ktoRegion === 'jeju') setKtoRegion('seoul', true);
    state.sel = null; state.cat = 'all'; ssSet(SESSION.cat, 'all');
    state.taxiAir = null; state.taxiFrom = null;
    if (state.taxiDest && TAXI_DEST_MAP[state.taxiDest] && TAXI_DEST_MAP[state.taxiDest].grp !== ((TAXI_AIRPORTS[code] || {}).grp)) state.taxiDest = null;
    if (code === 'cju' && !(c().jeju.spots.items[state.spot])) state.spot = JEJU_ORDER[0];
    render();
    window.scrollTo(0, y);
  }

  function renderHubNav() {
    var tx = c().hubs;
    var lbl = tx.navLabel || tx.tabLabel;
    return '<nav class="hubnav" aria-label="' + esc(lbl) + '">' +
      '<span class="hubnav-lbl">' + esc(lbl) + '</span>' +
      '<div class="chips" role="group" aria-label="' + esc(lbl) + '">' + HUB_ORDER.map(function (id) {
        var on = state.airport === 'icn' && state.hub === id;
        return '<button type="button" class="chip" data-hub="' + esc(id) + '" aria-pressed="' + on + '">' +
          esc(tx.items[id].name) + '</button>';
      }).join('') + '</div></nav>';
  }

  function termSeg() {
    var tx = c().chk;
    return '<div class="term-seg" role="group" aria-label="' + esc(tx.terminal) + '">' +
      '<button type="button" data-terminal="t1" aria-pressed="' + (state.terminal === 't1') + '">T1 · ' + esc(tx.t1) + '</button>' +
      '<button type="button" data-terminal="t2" aria-pressed="' + (state.terminal === 't2') + '">T2 · ' + esc(tx.t2) + '</button>' +
      '</div>';
  }

  /* ---------- photo galleries (local files under assets/photos) ---------- */
  function photoGallery(photos, captions, cls) {
    if (!photos || !photos.length) return '';
    return '<div class="photo-gallery ' + (cls || '') + '">' + photos.map(function (p, i) {
      var cap = (captions && captions[i]) || '';
      return '<figure class="photo"><img src="' + esc(p.src) + '" alt="' + esc(cap) + '" loading="lazy" decoding="async">' +
        (cap ? '<figcaption>' + esc(cap) + '</figcaption>' : '') + '</figure>';
    }).join('') + '</div>';
  }
  function renderAirportPhotos(code) {
    var ph = D.airportPhotos && D.airportPhotos[code];
    if (!ph || !ph.length) return '';
    var caps = c().airportPhotoCaptions && c().airportPhotoCaptions[code];
    return '<div class="airport-photos">' + photoGallery(ph, caps, 'two-up') + '</div>';
  }

  /* ---------- compact info fold (10 languages) — long explanations sit behind a small ℹ️ toggle ---------- */
  var INFO_LABEL = { ko: '안내', en: 'Info', ja: '案内', zh: '说明', 'zh-tw': '說明', fr: 'Infos', th: 'ข้อมูล', vi: 'Thông tin', de: 'Infos', it: 'Info', ru: 'Справка' };
  function infoLabel() { return INFO_LABEL[state.lang] || INFO_LABEL.en; }
  /* quick facts row inside the hero (big numbers only) — the full labels live in the ℹ️ fold */
  function heroChipsHtml(stats) {
    if (!stats || !stats.length) return '';
    return '<div class="hero-chips">' + stats.map(function (s) {
      return '<span class="hero-chip" title="' + esc(s.label) + '">' + esc(s.big) + '</span>';
    }).join('') + '</div>';
  }
  function heroFoldHtml(lead, stats, extra) {
    var body = '';
    if (lead) body += '<p class="hero-fold-lead">' + esc(lead) + '</p>';
    if (stats && stats.length) body += '<ul class="hero-fold-stats">' + stats.map(function (s) {
      return '<li><b>' + esc(s.big) + '</b><span>' + esc(s.label) + '</span></li>';
    }).join('') + '</ul>';
    if (extra) body += extra;
    if (!body) return '';
    return '<details class="hero-fold"><summary><span aria-hidden="true">ℹ️</span> ' + esc(infoLabel()) + '</summary><div class="hero-fold-b">' + body + '</div></details>';
  }
  /* any section lead that runs past one line is folded into a one-tap ℹ️ 안내 toggle (measured after layout, so it works in all 10 languages) */
  function foldLongLeads(root) {
    if (!root || !root.querySelectorAll) return;
    var list = root.querySelectorAll('.sec-head > p, .sub-note, .gmp-lead');
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      if (p.classList.contains('flow-kicker')) continue;
      var cs = window.getComputedStyle(p);
      var lh = parseFloat(cs.lineHeight) || (parseFloat(cs.fontSize) * 1.5);
      var h = p.getBoundingClientRect().height;
      if (!h || h <= lh * 1.6) continue;
      var isCard = p.classList.contains('gmp-lead');
      var d = document.createElement('details');
      d.className = 'sec-fold' + (p.classList.contains('sub-note') ? ' sec-fold-note' : '') + (isCard ? ' sec-fold-card' : '');
      if (isCard && p.id) d.id = p.id;
      var s = document.createElement('summary');
      s.innerHTML = '<span aria-hidden="true">ℹ️</span> ' + esc(infoLabel());
      d.appendChild(s);
      p.parentNode.insertBefore(d, p);
      p.parentNode.removeChild(p);
      if (isCard) p.removeAttribute('class');
      d.appendChild(p);
    }
  }

  /* ---------- Incheon sections ---------- */
  function renderHero() {
    var h = c().hero;
    return '<section class="hero">' +
      '<div class="hero-text">' +
        '<p class="hero-kicker">' + esc(h.kicker) + '</p>' +
        '<h1><span>' + esc(h.h1a) + '</span><span class="h1b">' + esc(h.h1b) + '</span></h1>' +
        heroChipsHtml(h.stats) + heroFoldHtml(h.lead, h.stats) +
      '</div>' +
      '<div class="hero-map" aria-hidden="true">' + mapSVG(state.terminal, true) + '</div>' +
      '</section>';
  }

  /* ---------- nationality videos + section guide ---------- */
  function mmss(sec) {
    var s = Math.max(0, Math.round(sec));
    return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
  }
  function seeksFor(video, stepId) {
    var defs = STEP_SCENES[stepId] || [], out = [];
    defs.forEach(function (d) {
      if (video.starts && video.starts[d.i] != null) out.push({ t: video.starts[d.i], l: d.l });
    });
    return out;
  }

  function renderVideoSteps(lang, video) {
    var ck = D.copy[lang].chk;
    var ui = c().videos;
    var out = '<h3 class="vsteps-title">' + esc(ui.stepsTitle) + '</h3>' +
      (video ? '<p class="vsteps-sub">' + esc(ui.stepsSub) + '</p>' : '') + '<ol class="vsteps">';
    ck.items.forEach(function (it, idx) {
      var seeks = video ? seeksFor(video, it.id) : [];
      var on = state.vstep === it.id;
      out += '<li class="vstep' + (on ? ' on' : '') + '" data-vstep="' + esc(it.id) + '"' +
        (on ? ' aria-current="true"' : '') + '>' +
        '<div class="vstep-head"><span class="vstep-no">' + esc(it.no || (idx + 1)) + '</span>' +
        '<h4 class="vstep-t">' + esc(it.title) + '</h4>' +
        (on ? '<span class="vstep-now">' + esc(ui.nowPlaying) + '</span>' : '') + '</div>';
      if (seeks.length) {
        out += '<div class="vseeks">' + seeks.map(function (s) {
          var tm = mmss(s.t);
          return '<button type="button" class="vseek" data-seek="' + s.t + '" data-step="' + esc(it.id) + '" aria-label="' +
            esc(fmt(ui.seekAria, { t: tm }) + (s.l ? ' · ' + s.l : '')) + '">' +
            '<span class="vseek-ico" aria-hidden="true">▶</span>' +
            (s.l ? '<span class="vseek-l">' + esc(s.l) + '</span>' : '') +
            '<span class="vseek-t">' + tm + '</span></button>';
        }).join('') + '</div>';
      }
      out += '<p class="vstep-lead">' + esc(it.lead) + '</p>' +
        '<div class="vterm t1"><span class="vterm-b">' + esc(ck.t1) + '</span><ul>' +
        (it.t1 || []).map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul></div>' +
        '<div class="vterm t2"><span class="vterm-b">' + esc(ck.t2) + '</span><ul>' +
        (it.t2 || []).map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul></div>' +
        (it.tip ? '<p class="chk-tip"><b>' + esc(ck.tipLabel) + '</b> ' + esc(it.tip) + '</p>' : '') +
        (it.warn ? '<p class="chk-warn"><b>' + esc(ck.warnLabel) + '</b> ' + esc(it.warn) + '</p>' : '') +
        '</li>';
    });
    return out + '</ol>';
  }

  function videoCard(video, vtx, ui, selected) {
    return '<button type="button" class="vpick" data-video="' + esc(video.id) + '" aria-pressed="' + selected + '">' +
      '<img class="vthumb" src="' + esc(video.cover) + '" alt="" loading="lazy">' +
      '<span class="vtxt"><span class="vtitle">' + esc(vtx.videoTitle) + '</span>' +
      '<span class="vmeta">' + esc(vtx.videoMeta) + ' · ' + esc(video.duration) + '</span>' +
      '<span class="vstate">' + esc(selected ? ui.selectedTag : ui.pickHint) + '</span></span>' +
      '<span class="vplay" aria-hidden="true">▶</span></button>';
  }

  function sceneIndexAt(video, t) {
    var s = video.starts || [], idx = 0;
    for (var i = 0; i < s.length; i++) if (t >= s[i] - 0.05) idx = i;
    return idx;
  }

  /* slide + narration player: the short reel as its 10 slides with the original audio */
  function renderPlayer(video, vlang) {
    var ui = c().videos;
    var vtx = D.copy[vlang].videos;
    var total = video.total || 1;
    var t = Math.max(0, Math.min(state.vt || 0, total));
    var idx = sceneIndexAt(video, t);
    var n = (video.slides || []).length;
    var playing = !!state.vplaying;
    return '<div class="vplayer" id="kagPlayer" data-vid="' + esc(video.id) + '">' +
      '<div class="vstage">' +
        '<img id="kagSlide" class="vslide" src="' + esc(video.slides[idx] || video.cover) + '" data-scene="' + idx + '" alt="' +
          esc(fmt(vtx.sceneOf, { n: idx + 1, total: n })) + '">' +
        '<span class="vscene" id="kagScene" aria-hidden="true">' + (idx + 1) + ' / ' + n + '</span>' +
      '</div>' +
      '<audio id="kagAudio" data-vid="' + esc(video.id) + '" preload="metadata" src="' + esc(video.audio) + '"></audio>' +
      '<div class="vctrls">' +
        '<button type="button" class="vctl' + (playing ? ' playing' : '') + '" id="kagPlay" data-act="vplay" aria-label="' +
          esc(playing ? ui.pauseAria : ui.playAria) + '"><span aria-hidden="true">' + (playing ? '❚❚' : '▶') + '</span></button>' +
        '<div class="vprog" aria-hidden="true"><i id="kagProg" style="width:' + Math.round((t / total) * 100) + '%"></i></div>' +
        '<span class="vtime" id="kagTime">' + mmss(t) + ' / ' + mmss(total) + '</span>' +
      '</div>' +
      '<p class="vnote">' + esc(ui.playerNote) + '</p>' +
      '</div>';
  }

  function renderVideos() {
    var ui = c().videos;
    var nat = nationOf(state.vlang);
    var vlang = D.copy[state.vlang] ? state.vlang : state.lang;
    if (!firstVideo(vlang)) vlang = firstVideo(nat.code) ? nat.code : (D.videos.items[0] ? D.videos.items[0].lang : vlang);
    var vtx = D.copy[vlang].videos;

    var chips = '<div class="chips vlangs" role="group" aria-label="' + esc(ui.catLabel) + '">' +
      D.videos.nations.filter(function (n) { return !!firstVideo(n.code); }).map(function (n) {
        var on = n.code === vlang;
        return '<button type="button" class="chip vlang" data-vlang="' + n.code + '" aria-pressed="' + on + '" lang="' +
          (n.code === 'zh' ? 'zh-Hans' : n.code) + '"><span class="vflag" aria-hidden="true">' + n.flag + '</span>' +
          esc(n.name) + '</button>';
      }).join('') + '</div>';

    var video = firstVideo(vlang);
    var body;
    var vlangAttr = ' lang="' + esc(htmlLangOf(vlang)) + '"';
    if (video && state.vid === video.id) {
      body = '<div class="card vcard"' + vlangAttr + '>' + videoCard(video, vtx, ui, true) +
        '<div class="vlayout">' + renderPlayer(video, vlang) +
        '<div class="vguide">' + renderVideoSteps(vlang, video) + '</div></div></div>';
    } else if (video) {
      body = '<div class="card vcard"' + vlangAttr + '>' + videoCard(video, vtx, ui, false) +
        '<p class="vlocked">' + esc(ui.guideLocked) + '</p></div>';
    } else {
      body = '';
    }

    return '<section class="sec" id="sec-videos">' +
      '<div class="sec-head"><h2>' + esc(ui.title) + '</h2>' + (video ? '<p>' + esc(ui.sub) + '</p>' : '') + '</div>' +
      chips + body + '</section>';
  }

  /* ---------- Seoul districts & attractions (hubs) ---------- */
  function hubLink(kind, q) {
    if (kind === 'maps') return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
    if (kind === 'youtube') return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
    return 'https://www.instagram.com/explore/tags/' + encodeURIComponent(q) + '/';
  }
  function hubExplore(id) {
    var ex = (D.hubs.explore && D.hubs.explore[id]) || null;
    if (!ex) return '';
    var tx = c().hubs.explore;
    if (!tx) return '';
    var rows = [
      ['maps', ex.maps, tx.maps],
      ['youtube', ex.youtube, tx.youtube],
      ['instagram', ex.tag, tx.instagram]
    ].filter(function (r) { return !!r[1]; });
    if (!rows.length) return '';
    return '<div class="hub-explore"><div class="hub-explore-t">' + esc(tx.title) + '</div><div class="hub-explore-links">' +
      rows.map(function (r) {
        return '<a class="hub-link" href="' + esc(hubLink(r[0], r[1])) + '" target="_blank" rel="noopener noreferrer">' +
          esc(r[2]) + '<span class="hub-link-ar" aria-hidden="true">↗</span></a>';
      }).join('') + '</div></div>';
  }

  var HUB_AFF_KEY = { seoul: 'arex' };
  function hubAffiliate(id) {
    var key = HUB_AFF_KEY[id] || id;
    if (!D.affiliate || !D.affiliate[key]) return '';
    var tx = c().hubs.aff;
    if (!tx || !tx[id]) return '';
    return '<div class="hub-aff">' +
      '<a class="btn key" href="' + esc(affUrl(key, 'seoul_hub')) + '" target="_blank" rel="sponsored noopener noreferrer"' + affAttrs(key, 'seoul_hub') + '>' + esc(tx[id]) + '</a>' +
      '<span class="hub-aff-note">' + esc(tx.note) + '</span></div>';
  }

  function renderHubs() {
    var tx = c().hubs;
    var hid = tx.items[state.hub] ? state.hub : HUB_ORDER[0];
    var hub = tx.items[hid];
    var groups = (D.hubs.groups && D.hubs.groups.length) ? D.hubs.groups : [{ key: '', ids: HUB_ORDER }];
    var chips = groups.map(function (g) {
      var gl = (tx.groupLabels && tx.groupLabels[g.key]) || tx.tabLabel;
      return '<div class="hub-group">' +
        '<span class="hub-group-lbl">' + esc(gl) + '</span>' +
        '<div class="chips hub-chips" role="group" aria-label="' + esc(gl) + '">' +
        g.ids.map(function (id) {
          return '<button type="button" class="chip" data-hub="' + esc(id) + '" aria-pressed="' + (id === hid) + '">' +
            esc(tx.items[id].name) + '</button>';
        }).join('') + '</div></div>';
    }).join('');
    var rArr = hub.routes || [];
    var badges = cxRouteBadges(rArr);
    var notes = [];
    var routes = rArr.map(function (r, ri) {
      if (r.note) notes.push('<li><b>' + esc(r.label) + '</b> ' + esc(r.note) + '</li>');
      return '<article class="hroute cx-route">' +
        '<div class="hroute-head"><span class="hroute-mode">' + esc(r.label) + '</span>' + (badges[ri] || '') + '</div>' +
        cxStats([[cxShort(r.fare, 20), '', 'g', '💰'], [cxShort(r.time, 24), '', 'b', '⏱']]) +
        (r.where ? '<div class="hroute-where">📍 ' + esc(r.where) + '</div>' : '') +
        '</article>';
    }).join('');
    var detail = (notes.length ? '<ul class="cx-notes">' + notes.join('') + '</ul>' : '') + hubExplore(hid);

    return '<section class="sec" id="sec-hubs">' +
      '<div class="sec-head"><h2>' + esc(tx.title) + '</h2><p>' + esc(tx.sub) + '</p></div>' +
      chips +
      '<article class="card hub-card cx" id="hubCard">' +
        '<div class="hub-head"><h3>' + esc(hub.name) + '</h3></div>' +
        photoGallery(D.hubs.photos && D.hubs.photos[hid], tx.photoCaptions && tx.photoCaptions[hid], 'two-up hub-gallery') +
        '<p class="hub-lead">' + esc(hub.lead) + '</p>' +
        (hub.notice ? '<div class="banner hub-notice" role="note"><span class="bmark" aria-hidden="true">!</span><span>' + esc(hub.notice) + '</span></div>' : '') +
        '<div class="hroutes">' + routes + '</div>' +
        cxTipBubble('hub', HUB_ORDER.indexOf(hid)) +
        hubAffiliate(hid) +
        cxMore('cm-hub-' + hid, detail) +
      '</article>' +
      '<p class="route-note">' + esc(tx.sourceNote) + '</p>' +
      '</section>';
  }

  /* ---------- Seoul subway crossing network · train simulator · quick transfer (2026-12-26) ---------- */
  var SUB_WALK_DEFAULT = 360;   /* no published transfer data → assume ~6 min walk for routing/estimate */
  var SUB_WAIT = 180;           /* average wait when changing trains (routing cost only) */
  function charW(code, size) {
    if (code === 32) return size * 0.32;
    if (code >= 0x1100 && (code <= 0x11ff || (code >= 0x2e80 && code <= 0x9fff) || (code >= 0xac00 && code <= 0xd7af) || (code >= 0xf900 && code <= 0xfaff) || (code >= 0xff00 && code <= 0xffef))) return size * 1.04;
    if (code >= 0x0e00 && code <= 0x0e7f) { /* Thai: vowel & tone marks sit above/below and take no width */
      if (code === 0x0e31 || (code >= 0x0e34 && code <= 0x0e3a) || (code >= 0x0e47 && code <= 0x0e4e)) return size * 0.08;
      return size * 0.62;
    }
    var ch = String.fromCharCode(code);
    if (ch === 'i' || ch === 'l' || ch === 'I' || ch === '.' || ch === ',' || ch === '\u2019' || ch === "'" || ch === '!' || ch === ':' || ch === ';') return size * 0.3;
    if (ch === 'm' || ch === 'w' || ch === 'M' || ch === 'W') return size * 0.9;
    if (ch >= 'A' && ch <= 'Z') return size * 0.66;
    if (ch >= 'a' && ch <= 'z') return size * 0.56;
    if (ch >= '0' && ch <= '9') return size * 0.6;
    if (ch === '&' || ch === '@' || ch === '%') return size * 0.78;
    if (code > 0x7f) return size * 0.62;
    return size * 0.45;
  }
  function estW(t, size) {
    var w = 0;
    for (var i = 0; i < t.length; i++) w += charW(t.charCodeAt(i), size);
    return w * 1.05;
  }
  function badgeText(k) { var tx = c().subway; return (tx.badges && tx.badges[k]) || k; }
  var SUB_IX = null;
  function subIx() {
    if (SUB_IX) return SUB_IX;
    var S = D.subway, ix = { line: {}, serves: {}, idx: {} };
    S.lines.forEach(function (ln) {
      ix.line[ln.id] = ln;
      var pos = ix.idx[ln.id] = {};
      ln.order.forEach(function (k, i) {
        pos[k] = i;
        (ix.serves[k] = ix.serves[k] || []).push(ln.id);
      });
    });
    SUB_IX = ix;
    return ix;
  }
  function subName(k) { var tx = c().subway; return (tx.stations && tx.stations[k]) || k; }
  function subLineName(id) { var tx = c().subway; return (tx.lineNames && tx.lineNames[id]) || id; }
  function subDirName(d) { var tx = c().subway; return (tx.dirs && tx.dirs[d]) || d; }
  function subFacLabel(fac) {
    var tx = c().subway, map = { e: tx.ftEsc, s: tx.ftStairs, l: tx.ftElev }, out = [];
    for (var i = 0; i < (fac || '').length; i++) { var f = map[fac.charAt(i)]; if (f) out.push(f); }
    return out.join(' · ');
  }
  function subBadgeHtml(id, cls) {
    var ln = subIx().line[id], S = D.subway;
    if (!ln) return '';
    var light = (S.lightBadges || []).indexOf(id) >= 0;
    return '<span class="sub-leg-badge' + (cls ? ' ' + cls : '') + '" style="background:' + ln.color + ';color:' + (light ? '#1A1305' : '#fff') + '">' + esc(ln.badge) + '</span>';
  }

  /* ---------- SVG map ---------- */
  function subWrap(text, fs, maxLen, forced) {
    var name = String(text || '');
    if (forced && forced.length) {
      var fw = 0;
      forced.forEach(function (ln) { fw = Math.max(fw, estW(ln, fs)); });
      var ffs = fw > maxLen ? Math.max(9.4, fs * maxLen / fw) : fs;
      return { lines: forced, fs: ffs };
    }
    var w0 = estW(name, fs);
    if (w0 <= maxLen) return { lines: [name], fs: fs };
    var parts = name.split(' ');
    var best = null;
    if (parts.length > 1) {
      for (var i = 1; i < parts.length; i++) {
        var a = parts.slice(0, i).join(' '), b = parts.slice(i).join(' ');
        var w = Math.max(estW(a, fs), estW(b, fs));
        if (!best || w < best.w) best = { w: w, lines: [a, b] };
      }
    } else if (/[\u3000-\u9fff\uac00-\ud7af]/.test(name)) {
      var op = name.indexOf('(');
      if (op > 1) best = { lines: [name.slice(0, op), name.slice(op)], w: Math.max(estW(name.slice(0, op), fs), estW(name.slice(op), fs)) };
      else if (name.length >= 5) {
        var mid = Math.ceil(name.length / 2);
        var a2 = name.slice(0, mid), b2 = name.slice(mid);
        best = { lines: [a2, b2], w: Math.max(estW(a2, fs), estW(b2, fs)) };
      }
    }
    var lines = best ? best.lines : [name];
    var w = best ? best.w : w0;
    if (w > maxLen) {
      var nfs = Math.max(9.2, fs * maxLen / w);
      return { lines: lines, fs: nfs };
    }
    return { lines: lines, fs: fs };
  }
  function subLabelLay(st, lp, name, forced) {
    var S = D.subway, base = 13.6, gap = 8, anchor = 'middle', x = st.x, maxLen = 94;
    if (lp === 'l' || lp === 'tl' || lp === 'bl') { anchor = 'end'; x = st.x - gap; maxLen = Math.min(Math.max(st.x - 10, 34), 150); }
    else if (lp === 'r' || lp === 'tr' || lp === 'br') { anchor = 'start'; x = st.x + gap; maxLen = Math.min(Math.max(S.w - st.x - 10, 34), 150); }
    var lay = subWrap(name, base, maxLen, forced);
    var two = lay.lines.length > 1, ys;
    if (lp === 't') ys = two ? [st.y - 23, st.y - 9.6] : [st.y - 10.4];
    else if (lp === 'b') ys = two ? [st.y + 12.4, st.y + 25.8] : [st.y + 19.6];
    else if (lp === 'tl') ys = two ? [st.y - 19.5, st.y - 6.6] : [st.y - 6.8];
    else if (lp === 'bl') ys = two ? [st.y + 6.6, st.y + 19.5] : [st.y + 15.8];
    else if (lp === 'tr') ys = two ? [st.y - 14, st.y - 1] : [st.y - 6.8];
    else if (lp === 'br') ys = two ? [st.y + 13, st.y + 26] : [st.y + 19.4];
    else ys = two ? [st.y - 1.6, st.y + 11.6] : [st.y + 5];
    var w = 0;
    lay.lines.forEach(function (ln) { w = Math.max(w, estW(ln, lay.fs)); });
    return { lp: lp, anchor: anchor, x: x, ys: ys, lines: lay.lines, fs: lay.fs, base: base, w: w, box: subBox(x, anchor, w, ys, lay.fs) };
  }
  function subBox(x, anchor, w, ys, fs) {
    var x0, x1;
    if (anchor === 'end') { x0 = x - w; x1 = x; }
    else if (anchor === 'start') { x0 = x; x1 = x + w; }
    else { x0 = x - w / 2; x1 = x + w / 2; }
    return { x0: x0 - 2.5, x1: x1 + 2.5, y0: ys[0] - fs * 1.0, y1: ys[ys.length - 1] + fs * 0.38 };
  }
  function subFitLay(lay, fs) {
    var w = 0;
    lay.lines.forEach(function (ln) { w = Math.max(w, estW(ln, fs)); });
    return { lp: lay.lp, anchor: lay.anchor, x: lay.x, ys: lay.ys, lines: lay.lines, fs: fs, base: lay.base, w: w, box: subBox(lay.x, lay.anchor, w, lay.ys, fs) };
  }
  function subLabelLayouts(ix) {
    var S = D.subway, names = {}, pref = {}, chosen = {};
    var wraps = c().subway.stWraps || {};
    S.order.forEach(function (k) {
      names[k] = subName(k); pref[k] = S.stations[k].lp || 'b';
      chosen[k] = subLabelLay(S.stations[k], pref[k], names[k], wraps[k]);
    });
    var nodes = S.order.map(function (k) { return { x: S.stations[k].x, y: S.stations[k].y, r: (ix.serves[k].length >= 2 ? 7.6 : 6.4) }; });
    var cands = ['t', 'b', 'l', 'r', 'tl', 'tr', 'bl', 'br'];
    function cost(k, lay, arr) {
      var cst = lay.lp === pref[k] ? 0 : 5;
      cst += Math.max(0, 13.6 - lay.fs) * 34;
      if (lay.box.x0 < 4) cst += (4 - lay.box.x0) * 45;
      if (lay.box.x1 > S.w - 4) cst += (lay.box.x1 - (S.w - 4)) * 45;
      if (lay.box.y0 < 3) cst += (3 - lay.box.y0) * 45;
      if (lay.box.y1 > S.h - 3) cst += (lay.box.y1 - (S.h - 3)) * 45;
      for (var i = 0; i < arr.length; i++) {
        var o = arr[i];
        var ox = Math.min(lay.box.x1, o.box.x1) - Math.max(lay.box.x0, o.box.x0);
        var oy = Math.min(lay.box.y1, o.box.y1) - Math.max(lay.box.y0, o.box.y0);
        if (ox > -3 && oy > -2) cst += (ox + 3) * (oy + 2) * 4 + 40;
      }
      for (var j = 0; j < nodes.length; j++) {
        var nd = nodes[j];
        var dx = Math.max(lay.box.x0 - nd.x, 0, nd.x - lay.box.x1);
        var dy = Math.max(lay.box.y0 - nd.y, 0, nd.y - lay.box.y1);
        if (dx * dx + dy * dy < nd.r * nd.r) cst += 250;
      }
      return cst;
    }
    for (var pass = 0; pass < 6; pass++) {
      var changed = false;
      S.order.forEach(function (k) {
        if (chosen[k].lp === pref[k] && cost(k, chosen[k], []) <= 0.01) {
          var others0 = S.order.filter(function (x) { return x !== k; }).map(function (x) { return chosen[x]; });
          if (cost(k, chosen[k], others0) <= 0.01) return;
        }
        var others = S.order.filter(function (x) { return x !== k; }).map(function (x) { return chosen[x]; });
        var cur = chosen[k], best = cur, bestCost = cost(k, cur, others);
        var list = [pref[k]].concat(cands.filter(function (c) { return c !== pref[k]; }));
        list.forEach(function (lp) {
          var lay = subLabelLay(S.stations[k], lp, names[k], wraps[k]);
          var cst = cost(k, lay, others);
          if (cst < bestCost - 0.01) { bestCost = cst; best = lay; }
        });
        if (best.lp !== cur.lp || Math.abs(best.fs - cur.fs) > 0.01) { chosen[k] = best; changed = true; }
      });
      if (!changed) break;
    }
    /* final safety net: shrink whichever label still touches a neighbour */
    for (var it = 0; it < 12; it++) {
      var any = false;
      for (var i = 0; i < S.order.length; i++) {
        for (var m = i + 1; m < S.order.length; m++) {
          var A = chosen[S.order[i]], B = chosen[S.order[m]];
          var ox = Math.min(A.box.x1, B.box.x1) - Math.max(A.box.x0, B.box.x0);
          var oy = Math.min(A.box.y1, B.box.y1) - Math.max(A.box.y0, B.box.y0);
          if (ox > 1 && oy > 1) {
            any = true;
            if (A.fs > 10.2) chosen[S.order[i]] = subFitLay(A, Math.max(10.2, A.fs * 0.93));
            if (B.fs > 10.2) chosen[S.order[m]] = subFitLay(B, Math.max(10.2, B.fs * 0.93));
          }
        }
      }
      if (!any) break;
    }
    return chosen;
  }
  function subLabelSvg(k, lay) {
    var fsStyle = Math.abs(lay.fs - lay.base) > 0.05 ? ' style="font-size:' + r1(lay.fs) + 'px"' : '';
    var out = '<text class="sub-name" data-lbl="' + esc(k) + '" x="' + r1(lay.x) + '" y="' + r1(lay.ys[0]) + '" text-anchor="' + lay.anchor + '"' + fsStyle + '>';
    out += '<tspan x="' + r1(lay.x) + '" y="' + r1(lay.ys[0]) + '">' + esc(lay.lines[0]) + '</tspan>';
    if (lay.lines.length > 1) out += '<tspan x="' + r1(lay.x) + '" y="' + r1(lay.ys[1]) + '">' + esc(lay.lines[1]) + '</tspan>';
    out += '</text>';
    return out;
  }
  function subTicksSvg(line) {
    var S = D.subway, n = line.order.length, out = [];
    var edges = line.loop ? n : n - 1;
    for (var i = 0; i < edges; i++) {
      var a = S.stations[line.order[i]], b = S.stations[line.order[(i + 1) % n]];
      var stops = line.stops[i] || 0;
      for (var j = 1; j < stops; j++) {
        var f = j / stops;
        out.push('<circle class="sub-tick" cx="' + r1(a.x + (b.x - a.x) * f) + '" cy="' + r1(a.y + (b.y - a.y) * f) + '" r="1.7" fill="' + line.color + '"/>');
      }
    }
    return out.join('');
  }
  function subNodeSvg(k, ix) {
    var S = D.subway, st = S.stations[k];
    var serving = ix.serves[k] || [];
    var tf = serving.length >= 2;
    var ln = ix.line[serving[0]] || {};
    var label = subName(k) + ' — ' + serving.map(function (id) { return subLineName(id); }).join(' · ');
    return '<g class="sub-node' + (tf ? ' tf' : '') + '" data-act="subway-station" data-station="' + esc(k) + '" role="button" tabindex="0" aria-label="' + esc(label) + '">' +
      '<circle class="sub-halo" cx="' + st.x + '" cy="' + st.y + '" r="' + (tf ? 12.5 : 11) + '"/>' +
      '<circle class="sub-hit" cx="' + st.x + '" cy="' + st.y + '" r="16"/>' +
      '<circle class="sub-dot" cx="' + st.x + '" cy="' + st.y + '" r="' + (tf ? 5.4 : 4.2) + '"' + (tf ? '' : ' stroke="' + (ln.color || '#44536B') + '"') + '/>' +
      '</g>';
  }
  function subRoutePathsSvg(ix) {
    var plan = subCurrent && subCurrent.plan;
    if (!plan) return '';
    var out = [];
    plan.legs.forEach(function (leg, li) {
      var ln = ix.line[leg.line];
      var d = 'M' + leg.stations.map(function (k) { var st = D.subway.stations[k]; return st.x + ' ' + st.y; }).join(' L');
      out.push('<path class="sub-route-base" data-leg="' + li + '" d="' + d + '" stroke="' + ln.color + '"/>');
      out.push('<path class="sub-route-go" id="subGo-' + li + '" data-leg="' + li + '" d="' + d + '" stroke="' + ln.color + '"/>');
    });
    return '<g class="sub-route sub-route-paths" pointer-events="none">' + out.join('') + '</g>';
  }
  function subRouteMarksSvg(ix) {
    var S = D.subway, plan = subCurrent && subCurrent.plan;
    if (!plan) return '';
    var out = [];
    plan.transfers.forEach(function (tr, ti) {
      var st = S.stations[tr.station];
      out.push('<circle class="sub-route-tr" id="subTr-' + ti + '" cx="' + st.x + '" cy="' + st.y + '" r="11"/>');
    });
    var a = S.stations[plan.from], b = S.stations[plan.to];
    out.push('<circle class="sub-pin sub-pin-a" cx="' + a.x + '" cy="' + a.y + '" r="12"/>');
    out.push('<circle class="sub-pin sub-pin-b" cx="' + b.x + '" cy="' + b.y + '" r="12"/>');
    out.push('<g class="sub-train" id="subTrain" transform="translate(' + a.x + ',' + a.y + ')">' +
      '<circle class="tr-bg" r="11" fill="' + ix.line[plan.legs[0].line].color + '"/>' +
      '<rect class="tr-body" x="-5.6" y="-5.6" width="11.2" height="9.2" rx="2.6"/>' +
      '<rect class="tr-win" x="-3.8" y="-3.8" width="7.6" height="3.6" rx="1.1"/>' +
      '<circle class="tr-wh" cx="-3.3" cy="5.9" r="1.6"/><circle class="tr-wh" cx="3.3" cy="5.9" r="1.6"/></g>');
    return '<g class="sub-route sub-route-marks" pointer-events="none">' + out.join('') + '</g>';
  }
  function subwaySVG(zoom) {
    var S = D.subway, tx = c().subway, ix = subIx();
    subEnsurePlan();
    var hasRoute = !!(subCurrent && subCurrent.plan);
    var out = [];
    out.push('<svg class="sub-svg' + (zoom ? ' zoom' : '') + (hasRoute ? ' has-route' : '') + '" viewBox="0 0 ' + S.w + ' ' + S.h + '" role="group" aria-label="' + esc(tx.aria) + '">');
    out.push('<g class="sub-net" aria-hidden="true">');
    S.lines.forEach(function (line) {
      var pts = line.order.map(function (k) { var st = S.stations[k]; return st.x + ',' + st.y; });
      if (line.loop) pts.push(pts[0]);
      out.push('<polyline class="sub-rail" points="' + pts.join(' ') + '" stroke="' + line.color + '" fill="none"/>');
      out.push(subTicksSvg(line));
    });
    out.push('</g>');
    out.push(subRoutePathsSvg(ix));
    out.push('<g class="sub-labels" aria-hidden="true">');
    var lays = subLabelLayouts(ix);
    S.order.forEach(function (k) { out.push(subLabelSvg(k, lays[k])); });
    out.push('</g>');
    out.push('<g class="sub-nodes">');
    S.order.forEach(function (k) { out.push(subNodeSvg(k, ix)); });
    out.push('</g>');
    out.push(subRouteMarksSvg(ix));
    out.push('</svg>');
    return out.join('');
  }

  var SUB_ICON_EXPAND = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>';
  function subLegendHtml() {
    var S = D.subway, tx = c().subway;
    return S.lines.map(function (line) {
      var nm = (tx.lineNames && tx.lineNames[line.id]) || line.badge;
      return '<span class="sub-lg"><i class="sub-lg-dot" style="background:' + line.color + '" aria-hidden="true"></i>' + esc(nm) + '</span>';
    }).join('');
  }

  /* ---------- route planning (Dijkstra over station × line × direction) ---------- */
  var subCurrent = null;
  function subFtFind(k, fl, ad, tl, bd) {
    var list = (D.subway.ft && D.subway.ft[k]) || [];
    for (var i = 0; i < list.length; i++) {
      var r = list[i];
      if (r[0] === fl && r[1] === ad && r[3] === tl && r[4] === bd) return r;
    }
    return null;
  }
  function subEdgeIdx(ln, i, dir) {
    var n = ln.order.length;
    if (dir === 0) return ln.loop ? i : (i < n - 1 ? i : -1);
    return i > 0 ? i - 1 : -1;
  }
  function subNextIdx(ln, i, dir) {
    var n = ln.order.length;
    if (ln.loop) return dir === 0 ? (i + 1) % n : (i - 1 + n) % n;
    var j = dir === 0 ? i + 1 : i - 1;
    return (j >= 0 && j < n) ? j : -1;
  }
  function subPlan(from, to) {
    if (!from || !to || from === to) return null;
    var ix = subIx();
    var dist = {}, prev = {}, heap = [];
    function push(id, d) {
      heap.push([d, id]);
      var i = heap.length - 1;
      while (i > 0) {
        var p = (i - 1) >> 1;
        if (heap[p][0] <= heap[i][0]) break;
        var t = heap[p]; heap[p] = heap[i]; heap[i] = t; i = p;
      }
    }
    function pop() {
      if (!heap.length) return null;
      var top = heap[0], last = heap.pop();
      if (heap.length) {
        heap[0] = last;
        var i = 0;
        for (;;) {
          var l = i * 2 + 1, r = l + 1, m = i;
          if (l < heap.length && heap[l][0] < heap[m][0]) m = l;
          if (r < heap.length && heap[r][0] < heap[m][0]) m = r;
          if (m === i) break;
          var t = heap[m]; heap[m] = heap[i]; heap[i] = t; i = m;
        }
      }
      return top;
    }
    function sid(line, dir, k) { return line + '|' + dir + '|' + k; }
    (ix.serves[from] || []).forEach(function (line) {
      var ln = ix.line[line], i = ix.idx[line][from];
      [0, 1].forEach(function (dir) {
        if (subEdgeIdx(ln, i, dir) < 0) return;
        var id = sid(line, dir, from);
        dist[id] = 0; prev[id] = null; push(id, 0);
      });
    });
    var goal = null;
    for (;;) {
      var cur = pop();
      if (!cur) break;
      var d0 = cur[0], id0 = cur[1];
      if (d0 > (dist[id0] === undefined ? Infinity : dist[id0])) continue;
      var p = id0.split('|'), line = p[0], dir = parseInt(p[1], 10), k = p[2];
      if (k === to) { goal = id0; break; }
      var ln = ix.line[line], i = ix.idx[line][k];
      var ei = subEdgeIdx(ln, i, dir);
      if (ei >= 0) {
        var j = subNextIdx(ln, i, dir), nk = ln.order[j], nid = sid(line, dir, nk);
        var nd = d0 + ln.min[ei] * 60;
        if (dist[nid] === undefined || nd < dist[nid]) {
          dist[nid] = nd; prev[nid] = { from: id0, kind: 'm', line: line, dir: dir, edge: ei, fromKey: k, toKey: nk, stops: ln.stops[ei], min: ln.min[ei] };
          push(nid, nd);
        }
      }
      (ix.serves[k] || []).forEach(function (l2) {
        if (l2 === line) return;
        var ln2 = ix.line[l2], i2 = ix.idx[l2][k];
        [0, 1].forEach(function (dir2) {
          if (subEdgeIdx(ln2, i2, dir2) < 0) return;
          var ad = dir === 0 ? ln.fwd[i] : ln.bwd[i];
          var bd = dir2 === 0 ? ln2.fwd[i2] : ln2.bwd[i2];
          var rec = ad && bd ? subFtFind(k, line, ad, l2, bd) : null;
          var walk = rec ? rec[6] : SUB_WALK_DEFAULT;
          var nid2 = sid(l2, dir2, k);
          var nd2 = d0 + SUB_WAIT + walk;
          if (dist[nid2] === undefined || nd2 < dist[nid2]) {
            dist[nid2] = nd2;
            prev[nid2] = { from: id0, kind: 'x', station: k, fromLine: line, fromDir: dir, dir: dir2, line: l2, alightDir: ad || '', boardDir: bd || '', ft: rec, walk: walk };
            push(nid2, nd2);
          }
        });
      });
    }
    if (!goal) return null;
    /* reconstruct transitions */
    var trans = [], id = goal;
    while (prev[id]) { var t = prev[id]; trans.push(t); id = t.from; }
    trans.reverse();
    var legs = [], transfers = [], curLeg = null, totalStops = 0, travelMin = 0, walkMin = 0;
    trans.forEach(function (t) {
      if (t.kind === 'm') {
        if (!curLeg || curLeg.line !== t.line || curLeg.dir !== t.dir) {
          curLeg = { line: t.line, dir: t.dir, stations: [t.fromKey], edges: [], stops: 0, min: 0 };
          legs.push(curLeg);
        }
        curLeg.stations.push(t.toKey);
        curLeg.edges.push({ a: t.fromKey, b: t.toKey, stops: t.stops, min: t.min });
        curLeg.stops += t.stops; curLeg.min += t.min;
        totalStops += t.stops; travelMin += t.min;
      } else if (t.kind === 'x') {
        var wm = Math.max(1, Math.ceil(t.walk / 60));
        transfers.push({ station: t.station, from: t.fromLine, to: t.line, alightDir: t.alightDir, boardDir: t.boardDir, ft: t.ft, walk: t.walk, walkMin: wm });
        walkMin += wm;
        curLeg = null;
      }
    });
    legs.forEach(function (leg) {
      leg.from = leg.stations[0]; leg.to = leg.stations[leg.stations.length - 1];
      leg.min = Math.round(leg.min);
      var ln = ix.line[leg.line], si = ix.idx[leg.line][leg.from];
      leg.startDir = leg.dir === 0 ? ln.fwd[si] : ln.bwd[si];
    });
    return { from: from, to: to, legs: legs, transfers: transfers, totalStops: totalStops, travelMin: Math.round(travelMin), walkMin: walkMin, totalMin: Math.round(travelMin) + walkMin };
  }
  function subEnsurePlan() {
    var S = D.subway;
    if (!state.subFrom) state.subFrom = S.presets[0][0];
    if (!state.subTo) state.subTo = S.presets[0][1];
    if (subCurrent && subCurrent.from === state.subFrom && subCurrent.to === state.subTo) return subCurrent;
    subCurrent = { from: state.subFrom, to: state.subTo, plan: subPlan(state.subFrom, state.subTo) };
    return subCurrent;
  }
  function subSelectOrder() {
    var S = D.subway, keys = S.order.slice();
    var head = ['t2', 't1'].filter(function (k) { return keys.indexOf(k) >= 0; });
    var rest = keys.filter(function (k) { return head.indexOf(k) < 0; });
    try { rest.sort(function (a, b) { return subName(a).localeCompare(subName(b), state.lang); }); } catch (e) { rest.sort(function (a, b) { return subName(a) < subName(b) ? -1 : 1; }); }
    return head.concat(rest);
  }
  function subPlanSumText(plan) {
    var tx = c().subway;
    if (!plan) return tx.same;
    var t = plan.transfers.length ? fmt(tx.planTransfer, { k: plan.transfers.length }) : tx.planDirect;
    return fmt(tx.planSummary, { n: plan.totalStops, m: plan.totalMin, t: t });
  }
  function subTotalText(plan) {
    var tx = c().subway;
    if (plan.transfers.length) return fmt(tx.simTotal, { n: plan.totalStops, m: plan.totalMin, k: plan.transfers.length });
    return fmt(tx.simTotalDirect, { n: plan.totalStops, m: plan.totalMin });
  }
  function subDoorCol(kind, door, dirName, fac, ln) {
    var tx = c().subway, out = '<div class="sub-door-col"><span class="sub-door-k">' + esc(kind) + '</span>';
    if (door) {
      var parts = door.split('-');
      out += '<b class="sub-door-big" style="color:' + ln.color + '">' + esc(door) + '</b>' +
        '<span class="sub-door-sm">' + esc(fmt(tx.ftDoor, { c: parts[0], d: parts[1] })) + '</span>';
    } else {
      out += '<b class="sub-door-big sub-door-any" style="color:' + ln.color + '">' + esc(tx.ftAny) + '</b>';
    }
    out += '<span class="sub-door-dir">' + esc(fmt(tx.ftToward, { dir: subDirName(dirName) })) + (fac ? ' · ' + esc(subFacLabel(fac)) : '') + '</span></div>';
    return out;
  }
  function subTransferCardHtml(tr, ti) {
    var tx = c().subway, ix = subIx(), lnA = ix.line[tr.from], lnB = ix.line[tr.to], ft = tr.ft;
    var head = '<div class="sub-tr-head"><span class="sub-tr-ico" aria-hidden="true">🔁</span><b>' + esc(fmt(tx.simTransferAt, { station: subName(tr.station) })) + '</b>' +
      '<span class="sub-tr-lines">' + subBadgeHtml(tr.from) + '<span aria-hidden="true">→</span>' + subBadgeHtml(tr.to) + '</span></div>';
    var body;
    if (ft) {
      if (ft[2] || ft[5]) {
        body = '<div class="sub-tr-doors">' + subDoorCol(tx.ftAlight, ft[2], ft[1], ft[7], lnA) +
          '<span class="sub-tr-arrow" aria-hidden="true">→</span>' +
          subDoorCol(tx.ftBoard, ft[5], ft[4], ft[8], lnB) + '</div>' +
          '<div class="sub-tr-walk"><span class="sub-tr-ft-lbl">' + esc(tx.ftTitle) + '</span> · ' + esc(fmt(tx.simWalkMin, { m: tr.walkMin })) + '</div>';
      } else {
        body = '<div class="sub-tr-walk">' + esc(tx.ftAny) + ' · ' + esc(fmt(tx.ftToward, { dir: subDirName(ft[1]) })) + ' → ' + esc(fmt(tx.ftToward, { dir: subDirName(ft[4]) })) + ' · ' + esc(fmt(tx.simWalkMin, { m: tr.walkMin })) + '</div>';
      }
    } else {
      body = '<p class="sub-tr-nodata">' + esc(tx.ftNoData) + '</p>';
    }
    return '<div class="sub-step sub-tr" id="subTrCard-' + ti + '">' + head + body + '</div>';
  }
  function subStepsHtml(plan) {
    if (!plan) return '';
    var tx = c().subway, out = '';
    plan.legs.forEach(function (leg, li) {
      out += '<div class="sub-step sub-leg" id="subLeg-' + li + '">' + subBadgeHtml(leg.line) +
        '<div class="sub-leg-main"><b>' + esc(subName(leg.from)) + ' → ' + esc(subName(leg.to)) + '</b>' +
        '<span>' + esc(subLineName(leg.line)) + (leg.startDir ? ' · ' + esc(fmt(tx.ftToward, { dir: subDirName(leg.startDir) })) : '') + ' · ' + esc(fmt(tx.simLeg, { n: leg.stops, m: leg.min })) + '</span></div></div>';
      if (li < plan.transfers.length) out += subTransferCardHtml(plan.transfers[li], li);
    });
    return '<div class="sub-steps-h">' + esc(tx.simSteps) + '</div>' + out;
  }
  function subSimReadyHtml() {
    var tx = c().subway;
    return '<span class="sub-sim-ico" aria-hidden="true">🧭</span><span>' + esc(tx.simReady) + ' ' + esc(tx.pickHint || '') + '</span>';
  }
  function subPlannerHtml() {
    var tx = c().subway, S = D.subway;
    var keys = subSelectOrder();
    var opts = function (sel) {
      return keys.map(function (k) { return '<option value="' + esc(k) + '"' + (k === sel ? ' selected' : '') + '>' + esc(subName(k)) + '</option>'; }).join('');
    };
    var chips = (S.presets || []).map(function (p) {
      var on = p[0] === state.subFrom && p[1] === state.subTo;
      return '<button type="button" class="sub-chip' + (on ? ' on' : '') + '" data-act="sub-preset" data-from="' + esc(p[0]) + '" data-to="' + esc(p[1]) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + esc(subName(p[0])) + ' <span aria-hidden="true">→</span> ' + esc(subName(p[1])) + '</button>';
    }).join('');
    var plan = subCurrent && subCurrent.plan;
    return '<div class="sub-planner sub-planner-top" id="subPlanner">' +
      '<div class="sub-plan-head"><span aria-hidden="true">🚆</span><b>' + esc(tx.planner) + '</b></div>' +
      '<div class="sub-plan-row">' +
        '<label class="sub-sel-wrap sub-sel-from"><span class="sub-sel-lbl"><i class="sub-dot-a" aria-hidden="true"></i>' + esc(tx.from) + '</span>' +
          '<select id="subFrom" class="sub-sel" aria-label="' + esc(tx.from) + '">' + opts(state.subFrom) + '</select></label>' +
        '<button type="button" class="sub-swap" id="subSwap" data-act="sub-swap" aria-label="' + esc(tx.swap) + '" title="' + esc(tx.swap) + '"><span class="sub-swap-i" aria-hidden="true">⇄</span><span class="sub-swap-t">' + esc(tx.swapShort || tx.swap) + '</span></button>' +
        '<label class="sub-sel-wrap sub-sel-to"><span class="sub-sel-lbl"><i class="sub-dot-b" aria-hidden="true"></i>' + esc(tx.to) + '</span>' +
          '<select id="subTo" class="sub-sel" aria-label="' + esc(tx.to) + '">' + opts(state.subTo) + '</select></label>' +
      '</div>' +
      '<div class="sub-presets" role="group" aria-label="' + esc(tx.presets) + '"><span class="sub-presets-lbl">' + esc(tx.presets) + '</span>' + chips + '</div>' +
      '<div class="sub-plan-go">' +
        '<button type="button" class="btn key sub-run-btn" data-act="sub-run" id="subRun"><span aria-hidden="true">▶</span> ' + esc(tx.run) + '</button>' +
        '<div class="sub-plan-sum" id="subPlanSum">' + esc(subPlanSumText(plan)) + '</div>' +
      '</div>' +
      '<div class="sub-sim sub-sim-ready" id="subSim" role="status" aria-live="polite">' + subSimReadyHtml() + '</div>' +
      '</div>';
  }
  function subStepsBoxHtml() {
    var tx = c().subway, plan = subCurrent && subCurrent.plan;
    return '<div class="sub-steps-box" id="subStepsBox">' +
      '<div class="sub-steps" id="subSteps">' + subStepsHtml(plan) + '</div>' +
      '<p class="sub-ft-note">' + esc(tx.ftNote) + ' ' + esc(tx.simNote) + '</p>' +
      '</div>';
  }
  function renderSubway() {
    var tx = c().subway;
    subEnsurePlan();
    var links = (tx.links || []).map(function (l) {
      return '<a class="sub-link" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label) +
        '<span class="hub-link-ar" aria-hidden="true">↗</span></a>';
    }).join('');
    var fsLbl = tx.full || tx.zoom;
    var bars = D.subway.lines.map(function (line) { return '<i style="background:' + line.color + '"></i>'; }).join('');
    return '<section class="sec" id="sec-subway">' +
      '<div class="sec-head sub-head">' +
        '<div class="sub-head-lines" aria-hidden="true">' + bars + '</div>' +
        '<h2>' + esc(tx.title) + '</h2><p>' + esc(tx.sub) + '</p></div>' +
      '<div class="card sub-card">' +
        '<div class="sub-top">' +
          '<div class="sub-titles">' +
            '<h3 class="sub-title"><span class="sub-ico" aria-hidden="true">🚇</span>' + esc(tx.fsTitle || tx.title) + '</h3>' +
            '<p class="sub-note">' + esc(tx.note) + '</p>' +
          '</div>' +
          '<button type="button" class="btn key sub-zoom-btn sub-fs-btn" data-act="subway-zoom" aria-label="' + esc(fsLbl) + '">' + SUB_ICON_EXPAND + '<span>' + esc(fsLbl) + '</span></button>' +
        '</div>' +
        subPlannerHtml() +
        '<div class="sub-legend">' + subLegendHtml() + '</div>' +
        '<div class="sub-stage" data-act="subway-zoom" title="' + esc(tx.tap || tx.zoom) + '">' +
          '<div class="sub-mapwrap">' + subwaySVG(false) + '</div>' +
          '<span class="sub-tap-hint" aria-hidden="true">' + SUB_ICON_EXPAND + '<span>' + esc(tx.tap || tx.zoom) + '</span></span>' +
        '</div>' +
        subStepsBoxHtml() +
        cxTipBubble('sub', 0) +
      '</div>' +
      '<div class="card sub-official"><h3>' + esc(tx.officialTitle) + '</h3><div class="sub-links">' + links + '</div></div>' +
      '</section>';
  }

  /* ---------- train ride animation ---------- */
  var subAnim = null;
  function subStopAnim() { if (subAnim) { try { cancelAnimationFrame(subAnim.raf); } catch (e) { /* ignore */ } subAnim = null; } }
  function subResetUi() {
    var plan = subCurrent && subCurrent.plan;
    var tx = c().subway;
    var i, el;
    for (i = 0; i < 40; i++) {
      if ((el = document.getElementById('subLeg-' + i))) { el.classList.remove('on'); el.classList.remove('done'); }
      if ((el = document.getElementById('subTrCard-' + i))) { el.classList.remove('on'); el.classList.remove('done'); }
    }
    plan && plan.legs.forEach(function (l, li) { var p = document.getElementById('subGo-' + li); if (p) { p.style.strokeDasharray = ''; p.style.strokeDashoffset = ''; } });
    plan && plan.transfers.forEach(function (t, ti) { var c2 = document.getElementById('subTr-' + ti); if (c2) c2.classList.remove('on'); });
    var sim = document.getElementById('subSim'); if (sim) { sim.className = 'sub-sim sub-sim-ready'; sim.innerHTML = subSimReadyHtml(); }
    var train = document.getElementById('subTrain');
    if (train && plan) {
      var a = D.subway.stations[plan.from];
      train.style.display = '';
      train.setAttribute('transform', 'translate(' + a.x + ',' + a.y + ')');
    }
    var btn = document.getElementById('subRun');
    if (btn) { btn.disabled = false; btn.innerHTML = '<span aria-hidden="true">▶</span> ' + esc(tx.run); }
  }
  function subStartAnim() {
    var plan = subCurrent && subCurrent.plan;
    if (!plan) return;
    subStopAnim();
    var S = D.subway, tx = c().subway;
    var svg = document.querySelector('#sec-subway svg.sub-svg');
    if (!svg) return;
    for (var ci = 0; ci < 40; ci++) {
      var cl1 = document.getElementById('subLeg-' + ci); if (cl1) { cl1.classList.remove('done'); cl1.classList.remove('on'); }
      var cl2 = document.getElementById('subTrCard-' + ci); if (cl2) { cl2.classList.remove('done'); cl2.classList.remove('on'); }
    }
    var steps = [], stopsBefore = 0;
    plan.legs.forEach(function (leg, li) {
      leg.edges.forEach(function (e, ei) {
        steps.push({ kind: 'ride', leg: li, ei: ei, a: e.a, b: e.b, stops: e.stops, stopsBefore: stopsBefore, dur: Math.max(380, Math.round(e.stops * 230)) });
        stopsBefore += e.stops;
      });
      if (li < plan.transfers.length) steps.push({ kind: 'xfer', leg: li, tr: plan.transfers[li], stopsBefore: stopsBefore, dur: 1700 });
    });
    var total = 0; steps.forEach(function (s) { s.t0 = total; total += s.dur; });
    /* per-leg geometry for the reveal */
    var legGeo = plan.legs.map(function (leg) {
      var acc = 0, edges = leg.edges.map(function (e) {
        var A = S.stations[e.a], B = S.stations[e.b];
        var len = Math.sqrt((B.x - A.x) * (B.x - A.x) + (B.y - A.y) * (B.y - A.y));
        var g = { len: len, start: acc }; acc += len; return g;
      });
      return { edges: edges, total: acc || 1 };
    });
    var goPaths = plan.legs.map(function (leg, li) { var p = document.getElementById('subGo-' + li); return p ? { el: p, len: (p.getTotalLength ? p.getTotalLength() : 1) || 1 } : null; });
    var train = document.getElementById('subTrain');
    var trainBg = train ? train.querySelector('.tr-bg') : null;
    var simEl = document.getElementById('subSim');
    var btn = document.getElementById('subRun');
    var trEls = plan.transfers.map(function (t, ti) { return document.getElementById('subTrCard-' + ti); });
    var trRings = plan.transfers.map(function (t, ti) { return document.getElementById('subTr-' + ti); });
    var legEls = plan.legs.map(function (l, li) { return document.getElementById('subLeg-' + li); });
    if (isReduced()) { subFinishAnim(plan); return; }
    var obj = { plan: plan, steps: steps, total: total, t0: Date.now(), raf: 0 };
    subAnim = obj;
    if (btn) btn.innerHTML = '<span aria-hidden="true">■</span> ' + esc(tx.stop);
    goPaths.forEach(function (g) { if (g && g.el) { g.el.style.strokeDasharray = g.len + ' ' + g.len; g.el.style.strokeDashoffset = g.len; } });
    if (train) { var a0 = S.stations[plan.from]; train.style.display = ''; train.setAttribute('transform', 'translate(' + a0.x + ',' + a0.y + ')'); }
    var lastKey = '';
    function setLive(html, cls) { if (!simEl) return; simEl.className = 'sub-sim ' + (cls || ''); simEl.innerHTML = html; }
    function frame() {
      if (subAnim !== obj) return;
      var el = Date.now() - obj.t0;
      if (el >= total) { subFinishAnim(plan); return; }
      var si = 0;
      while (si < steps.length - 1 && el >= steps[si + 1].t0) si++;
      var st = steps[si], f = Math.min(1, (el - st.t0) / st.dur);
      if (st.kind === 'ride') {
        var leg = plan.legs[st.leg], ln = subIx().line[leg.line];
        var A = S.stations[st.a], B = S.stations[st.b];
        if (train) {
          train.style.display = '';
          train.setAttribute('transform', 'translate(' + r1(A.x + (B.x - A.x) * f) + ',' + r1(A.y + (B.y - A.y) * f) + ')');
        }
        if (trainBg && trainBg.getAttribute('fill') !== ln.color) trainBg.setAttribute('fill', ln.color);
        var geo = legGeo[st.leg];
        var frac = 0;
        if (st.ei >= 0 && geo.edges[st.ei]) frac = (geo.edges[st.ei].start + geo.edges[st.ei].len * f) / geo.total;
        goPaths.forEach(function (g, li) {
          if (!g) return;
          if (li < st.leg) g.el.style.strokeDashoffset = 0;
          else if (li === st.leg) g.el.style.strokeDashoffset = g.len * (1 - frac);
          else g.el.style.strokeDashoffset = g.len;
        });
        var key = 'r' + si;
        if (key !== lastKey) {
          lastKey = key;
          trEls.forEach(function (n) { if (n) n.classList.remove('on'); });
          trRings.forEach(function (n) { if (n) n.classList.remove('on'); });
          legEls.forEach(function (n, li) { if (n) n.classList.toggle('on', li === st.leg); });
          var html = '<div class="sub-live-row">' + subBadgeHtml(leg.line) + '<b>' + esc(fmt(tx.simRide, { line: subLineName(leg.line) })) + '</b>' +
            (leg.startDir ? '<span class="sub-live-dir">' + esc(fmt(tx.simToward, { dir: subDirName(leg.startDir) })) + '</span>' : '') + '</div>' +
            '<div class="sub-live-row2"><span>' + esc(tx.simAt) + ' <b>' + esc(subName(st.a)) + '</b></span><span aria-hidden="true">→</span><span>' + esc(tx.simNext) + ' <b>' + esc(subName(st.b)) + '</b></span></div>' +
            '<div class="sub-live-bar"><i id="subLiveBar"></i></div>' +
            '<div class="sub-live-count"><span id="subLiveCount"></span></div>';
          setLive(html, 'sub-sim-run');
        }
        var bar = document.getElementById('subLiveBar'), cnt = document.getElementById('subLiveCount');
        var doneStops = st.stopsBefore + st.stops * f;
        if (bar) bar.style.width = Math.max(2, Math.min(100, doneStops / (plan.totalStops || 1) * 100)) + '%';
        if (cnt) cnt.textContent = Math.floor(doneStops) + ' / ' + plan.totalStops;
      } else {
        if (train) train.style.display = 'none';
        var tkey = 'x' + si;
        if (tkey !== lastKey) {
          lastKey = tkey;
          legEls.forEach(function (n) { if (n) n.classList.remove('on'); });
          trEls.forEach(function (n, ti) { if (n) n.classList.toggle('on', ti === st.leg); });
          trRings.forEach(function (n, ti) { if (n) n.classList.toggle('on', ti === st.leg); });
          var tr = st.tr, ft = tr.ft;
          var sub = ft ? ((ft[2] || tx.ftAny) + ' → ' + (ft[5] || tx.ftAny) + ' · ' + fmt(tx.simWalkMin, { m: tr.walkMin })) : tx.ftNoData;
          var html2 = '<div class="sub-live-row"><span class="sub-tr-ico" aria-hidden="true">🔁</span><b>' + esc(fmt(tx.simTransferAt, { station: subName(tr.station) })) + '</b></div>' +
            '<div class="sub-live-row2"><span>' + esc(sub) + '</span></div>' +
            '<div class="sub-live-bar"><i id="subLiveBar"></i></div>' +
            '<div class="sub-live-count"><span id="subLiveCount"></span></div>';
          setLive(html2, 'sub-sim-run sub-sim-xfer');
          var bar2 = document.getElementById('subLiveBar'), cnt2 = document.getElementById('subLiveCount');
          if (bar2) bar2.style.width = Math.max(2, Math.min(100, st.stopsBefore / (plan.totalStops || 1) * 100)) + '%';
          if (cnt2) cnt2.textContent = st.stopsBefore + ' / ' + plan.totalStops;
        }
      }
      obj.raf = requestAnimationFrame(frame);
    }
    obj.raf = requestAnimationFrame(frame);
  }
  function txtStops(n, total) { return Math.floor(n) + ' / ' + total; }
  function subFinishAnim(plan) {
    subAnim = null;
    var S = D.subway, tx = c().subway;
    var i, el;
    for (i = 0; i < 40; i++) {
      if ((el = document.getElementById('subLeg-' + i))) { el.classList.remove('on'); el.classList.add('done'); }
      if ((el = document.getElementById('subTrCard-' + i))) { el.classList.remove('on'); el.classList.add('done'); }
    }
    plan.legs.forEach(function (l, li) { var p = document.getElementById('subGo-' + li); if (p) { p.style.strokeDasharray = ''; p.style.strokeDashoffset = ''; } });
    plan.transfers.forEach(function (t, ti) { var c2 = document.getElementById('subTr-' + ti); if (c2) c2.classList.remove('on'); });
    var train = document.getElementById('subTrain');
    if (train) {
      var b = S.stations[plan.to];
      train.style.display = '';
      train.setAttribute('transform', 'translate(' + b.x + ',' + b.y + ')');
    }
    var sim = document.getElementById('subSim');
    if (sim) {
      sim.className = 'sub-sim sub-sim-done';
      sim.innerHTML = '<div class="sub-done-h"><span aria-hidden="true">🎉</span> <b>' + esc(fmt(tx.simDone, { station: subName(plan.to) })) + '</b></div>' +
        '<div class="sub-done-sum">' + esc(subTotalText(plan)) + '</div>';
    }
    var btn = document.getElementById('subRun');
    if (btn) btn.innerHTML = '<span aria-hidden="true">↻</span> ' + esc(tx.replay);
  }
  function subBindPlanner() {
    var fs = document.getElementById('subFrom'), ts = document.getElementById('subTo');
    if (!fs || !ts) return;
    fs.addEventListener('change', function () {
      if (fs.value === state.subFrom) return;
      state.subFrom = fs.value; subStopAnim(); subCurrent = null; render();
      var pl = document.getElementById('subPlanner'); if (pl && pl.scrollIntoView) pl.scrollIntoView({ block: 'nearest' });
    });
    ts.addEventListener('change', function () {
      if (ts.value === state.subTo) return;
      state.subTo = ts.value; subStopAnim(); subCurrent = null; render();
      var pl = document.getElementById('subPlanner'); if (pl && pl.scrollIntoView) pl.scrollIntoView({ block: 'nearest' });
    });
    /* arriving from another tab / language switch: leave the map in a clean, finished-looking state */
    subAnim && subStopAnim();
  }

  /* ---------- Rail & Bus section (KTX, stations, express bus filter) ---------- */
  function durStr(m) {
    var rt = c().rail || {};
    m = Math.max(0, Math.round(m || 0));
    var h = Math.floor(m / 60), mm = m % 60;
    if (h && mm) return fmt(rt.durHM || '{h}h {m}m', { h: h, m: mm });
    if (h) return fmt(rt.durH || '{h}h', { h: h });
    return fmt(rt.durMin || '{m}m', { m: mm });
  }
  function durRange(pair) {
    if (!pair) return '';
    if (pair[0] === pair[1]) return durStr(pair[0]);
    return durStr(pair[0]) + '–' + durStr(pair[1]);
  }
  function gapStr(sl, tx) {
    if (!sl || !sl.n) return '';
    if (sl.n === 1) return fmt(tx.gapOne || '{n}', { n: sl.n });
    var g = sl.gap || [0, 0];
    if (!g[0] && !g[1]) return fmt(tx.gapOne || '{n}', { n: sl.n });
    if (g[0] === g[1]) return fmt(tx.gapMin || '{n}', { n: g[0] });
    return fmt(tx.gapRange || '{a}-{b}', { a: g[0], b: g[1] });
  }
  function railName(key) {
    var rt = c().rail || {};
    return (rt.stationNames && rt.stationNames[key]) || (rt.stopNames && rt.stopNames[key]) || key;
  }
  function nextDayOf(dep, arr) {
    if (!dep || !arr) return false;
    return arr < dep;
  }
  function stationDiagramSVG(key, txSt) {
    var nodes = (txSt && txSt.diagram) || [];
    var out = ['<svg class="st-svg" viewBox="0 0 360 168" role="img" aria-label="' + esc(txSt.diagramAria || txSt.name || '') + '">'];
    out.push('<rect class="st-bg" x="2" y="2" width="356" height="164" rx="16"/>');
    out.push('<line class="st-spine" x1="30" y1="24" x2="30" y2="144"/>');
    nodes.slice(0, 4).forEach(function (lbl, i) {
      var y = 24 + i * 40;
      out.push('<circle class="st-dot' + (i === 0 ? ' on' : '') + '" cx="30" cy="' + y + '" r="7"/>');
      out.push('<rect class="st-box" x="50" y="' + (y - 15) + '" width="298" height="30" rx="10"/>');
      out.push('<text class="st-txt" x="62" y="' + (y + 1) + '">' + esc(lbl) + '</text>');
    });
    out.push('</svg>');
    return out.join('');
  }

  function renderRail() {
    var tx = c().rail;
    if (!tx || !D.rail) return '';
    var lineKey = RAIL_LINES.indexOf(state.railLine) >= 0 ? state.railLine : RAIL_LINES[0];
    var line = D.rail.lines[lineKey];
    var dir = state.railDir === 'up' ? 'up' : 'down';
    var dd = line.dir[dir];
    var lineTabs = '<div class="rail-tabs" role="group" aria-label="' + esc(tx.lineTabLabel) + '">' + RAIL_LINES.map(function (k) {
      return '<button type="button" class="rail-tab' + (k === lineKey ? ' on' : '') + '" data-rail-line="' + k + '" aria-pressed="' + (k === lineKey) + '">' + esc(tx.lineNames[k]) + '</button>';
    }).join('') + '</div>';
    var dirSeg = '<div class="dir-seg" role="group" aria-label="' + esc(tx.dirLabel) + '">' + RAIL_DIRS.map(function (d) {
      return '<button type="button" data-rail-dir="' + d + '" aria-pressed="' + (d === dir) + '">' + esc(tx.dir[lineKey][d]) + '</button>';
    }).join('') + '</div>';
    var stops = line.stops.slice();
    if (dir === 'up') stops.reverse();
    var rows = stops.map(function (st) {
      var tt = st[dir];
      var tstr = (tt[0] === 0 && tt[1] === 0) ? esc(tx.originWord) : esc(durRange(tt));
      var fstr = st.fare ? '₩' + Number(st.fare).toLocaleString('en-US') : '–';
      return '<tr class="rail-stop" id="railStop-' + esc(st.key) + '"><th scope="row">' + esc(tx.stopNames[st.key] || st.key) + '</th>' +
        '<td>' + tstr + '</td><td>' + fstr + '</td></tr>';
    }).join('');
    var ndL = nextDayOf(dd.last, dd.lastArr);
    var ndF = nextDayOf(dd.first, dd.firstArr);
    var extras = [];
    if (dd.lastExtra) {
      if (lineKey === 'honam' && dd.lastExtraArr) extras.push(fmt(tx.honamExtraLast || '{t} → {a}', { t: dd.lastExtra, a: dd.lastExtraArr + ' (' + tx.nextDay + ')' }));
      else extras.push(fmt(tx.extraLast || '{t}', { t: dd.lastExtra }));
    }
    if (dd.firstExtra) extras.push(fmt(tx.extraFirst || '{t}', { t: dd.firstExtra }));
    if (lineKey === 'honam' && dir === 'up') extras.push(tx.honamExtraUp);
    var extraHtml = extras.length ? '<p class="rail-extra">' + extras.map(esc).join(' · ') + '</p>' : '';
    var slotRows = SLOT_KEYS.map(function (sk) {
      var sl = dd.slots[sk];
      if (!sl) return '';
      return '<li class="slot-row"><span class="slot-name">' + esc(tx.slotNames[sk]) + '</span><span class="slot-val">' +
        esc(fmt(tx.slotLine, { n: sl.n, gap: gapStr(sl, tx), sample: sl.sample.join(', ') })) + '</span></li>';
    }).join('');
    var srtRows = Object.keys(line.srt || {}).map(function (k) {
      var r = line.srt[k];
      return '<li>' + esc(fmt(tx.srtLine, {
        from: railName(r.from), to: railName(r.to), first: r.first, last: r.last, n: r.n, fast: durStr(r.fastest), fare: r.fare
      })) + '</li>';
    }).join('');
    var klook = affUrl('korailpass', 'transit_rail');
    var bookLinks = [
      ['url', D.links.korail, tx.bookingLinks.korail, ''],
      ['url', D.links.korailpass, tx.bookingLinks.pass, ''],
      ['aff', klook, tx.bookingLinks.klook, 'korailpass'],
      ['aff', affTag(D.links.klookrail, 'transit_rail'), tx.bookingLinks.klookRail, 'klookrail'],
      ['aff', tripPageUrl('tripTrains', 'transit_rail'), tx.bookingLinks.trip, 'tripTrains']
    ].map(function (b) {
      return '<a class="sub-link" href="' + esc(b[1]) + '" target="_blank" rel="' + (b[0] === 'aff' ? 'sponsored ' : '') + 'noopener noreferrer"' + (b[0] === 'aff' ? affAttrs(b[3], 'transit_rail') : '') + '>' +
        esc(b[2]) + '<span class="hub-link-ar" aria-hidden="true">↗</span></a>';
    }).join('');
    var railDetail = '<h4 class="rail-h">' + esc(tx.stopsTitle) + '</h4>' +
      '<div class="rail-table-wrap"><table class="rail-stops"><thead><tr><th scope="col">' + esc(tx.stopCols.station) + '</th><th scope="col">' + esc(tx.stopCols.time) + '</th><th scope="col">' + esc(tx.stopCols.fare) + '</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<p class="rail-note">' + esc(tx.stopsNote) + '</p>' +
      '<h4 class="rail-h">' + esc(tx.slotsTitle) + '</h4>' +
      '<ul class="slot-list">' + slotRows + '</ul>' +
      '<p class="rail-note">' + esc(tx.firstLastNote) + '</p>' +
      '<div class="rail-srt"><h4 class="rail-h">' + esc(tx.srtTitle) + '</h4><p class="rail-note">' + esc(tx.srtSub) + '</p><ul class="srt-list">' + srtRows + '</ul></div>';

    var tipIdx = (lineKey === 'gyeongbu') === (dir === 'down') ? 0 : 1;
    return '<section class="sec" id="sec-rail">' +
      '<div class="sec-head"><h2>' + esc(tx.title) + '</h2><p>' + esc(tx.sub) + '</p></div>' +
      railOdHtml() +
      lineTabs + dirSeg +
      '<div class="card rail-card cx" id="railLineCard">' +
        '<div class="rail-head"><h3>' + esc(tx.lineNames[lineKey]) + '</h3><span class="rail-tag">' + esc(tx.lineTags[lineKey]) + '</span></div>' +
        cxStats([
          [durRange(dd.fastest), tx.fastest, 'b', '⚡'],
          [dd.first, tx.first, 'g', '🌅'],
          [dd.last, tx.last, 'a', '🌙'],
          [cxShort(fmt(tx.dailyCount, { n: dd.daily, m: dd.total }), 15), '', 'v', '🚄']
        ]) +
        extraHtml +
        cxTipBubble('rail', tipIdx) +
        cxMore('cm-rail-' + lineKey + '-' + dir, railDetail) +
      '</div>' +
      '<div class="card rail-book cx">' +
        '<h3>' + esc(tx.bookingTitle) + '</h3><div class="sub-links">' + bookLinks + '</div>' +
        cxMore('cm-rail-book', '<h4 class="rail-h">' + esc(tx.tipsTitle) + '</h4><ul class="chk-list rail-tips">' + (tx.tips || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>') +
      '</div>' +
      '<p class="route-note">' + esc(tx.verified) + '</p>' +
      '</section>';
  }

  /* ---------- Express bus search / filter ---------- */
  function busDestAll(rk) {
    return D.langs.map(function (l) { return (D.copy[l.code].rail.bus.dest || {})[rk] || ''; }).join(' ') + ' ' + rk;
  }
  function busMatches() {
    var tx = c().rail.bus;
    var q = (state.busQuery || '').trim().toLowerCase();
    return D.bus.routeOrder.filter(function (rk) {
      var r = D.bus.routes[rk];
      if (state.busRegion !== 'all' && state.busRegion !== rk) return false;
      if (state.busSlot !== 'all' && !(r.slots[state.busSlot] && r.slots[state.busSlot].n)) return false;
      if (q) {
        var hay = (busDestAll(rk) + ' ' + tx.terminals[r.terminal] + ' ' + tx.terminalShort[r.terminal]).toLowerCase();
        if (hay.indexOf(q) < 0) return false;
      }
      return true;
    });
  }
  function busFareHtml(r, tx) {
    var parts = [];
    var map = [['std', 'std'], ['ex', 'ex'], ['pr', 'pr'], ['nightEx', 'nightEx'], ['nightPr', 'nightPr']];
    map.forEach(function (m) {
      if (r.fares[m[0]]) parts.push('<span class="fare-chip"><i>' + esc(tx.grades[m[1]]) + '</i> ₩' + esc(r.fares[m[0]]) + '</span>');
    });
    return parts.join('');
  }
  function busFareMin(r) {
    var vals = Object.keys(r.fares || {}).map(function (k) { return Number(String(r.fares[k]).replace(/,/g, '')); })
      .filter(function (n) { return isFinite(n) && n > 0; });
    if (!vals.length) return '';
    return '₩' + Math.min.apply(null, vals).toLocaleString('en-US');
  }
  function renderBusResults() {
    var tx = c().rail.bus;
    var keys = busMatches();
    if (!keys.length) return '<p class="bus-empty">' + esc(tx.noResults) + '</p>';
    return keys.map(function (rk, bi) {
      var r = D.bus.routes[rk];
      var slotKeys = state.busSlot === 'all' ? SLOT_KEYS : [state.busSlot];
      var slotHtml = slotKeys.map(function (sk) {
        var sl = r.slots[sk];
        if (!sl) return '';
        return '<div class="bus-slot"><span class="bs-name">' + esc(tx.slotNames[sk]) + '</span><span class="bs-val">' +
          esc(fmt(tx.slotLine, { n: sl.n, gap: gapStr(sl, tx), sample: sl.sample.join(', ') })) + '</span></div>';
      }).join('');
      var total = Object.keys(r.slots).reduce(function (a, k) { return a + (r.slots[k].n || 0); }, 0);
      var detail = '<div class="bus-meta">' +
          '<span><b>' + esc(tx.firstLastLabel) + '</b> ' + esc(r.first) + ' – ' + esc(r.last) + (r.extra ? ' <em>(' + esc(fmt(tx.nightExtra, { t: r.extra })) + ')</em>' : '') + '</span>' +
          '<span><b>' + esc(tx.durLabel) + '</b> ' + esc(durRange(r.dur)) + '</span>' +
          '<span>' + esc(fmt(tx.dailyLabel, { n: total })) + '</span>' +
        '</div>' +
        '<div class="bus-fares"><b>' + esc(tx.fareLabel) + '</b> ' + busFareHtml(r, tx) + '</div>' +
        '<div class="bus-slots"><div class="bus-slots-h">' + esc(tx.slotHeading) + '</div>' + slotHtml + '</div>';
      return '<article class="bus-card cx" id="busCard-' + esc(rk) + '" data-bus-card="' + esc(rk) + '">' +
        '<div class="bus-head"><h4>' + esc(tx.dest[rk]) + '</h4><span class="bus-term">' + esc(tx.terminalShort[r.terminal]) + '</span></div>' +
        cxStats([
          [busFareMin(r), tx.fareLabel, 'g', '💰'],
          [durRange(r.dur), tx.durLabel, 'b', '⏱'],
          [r.first + '–' + r.last, tx.firstLastLabel, 'a', '🕐'],
          [fmt(tx.dailyLabel, { n: total }), '', 'v', '🚌']
        ]) +
        cxTipBubble('bus', bi) +
        cxMore('cm-bus-' + rk, detail) +
        '</article>';
    }).join('');
  }
  function renderBus() {
    var tx = c().rail.bus;
    var regionChips = BUS_REGIONS.map(function (rk) {
      var lbl = rk === 'all' ? tx.regionAll : tx.dest[rk];
      return '<button type="button" class="chip" data-bus-region="' + esc(rk) + '" aria-pressed="' + (state.busRegion === rk) + '">' + esc(lbl) + '</button>';
    }).join('');
    var slotChips = BUS_SLOTS.map(function (sk) {
      var lbl = sk === 'all' ? tx.slotAll : tx.slotNames[sk];
      return '<button type="button" class="chip" data-bus-slot="' + esc(sk) + '" aria-pressed="' + (state.busSlot === sk) + '">' + esc(lbl) + '</button>';
    }).join('');
    var keys = busMatches();
    return '<section class="sec" id="sec-bus">' +
      '<div class="sec-head"><h2>' + esc(tx.title) + '</h2><p>' + esc(tx.sub) + '</p></div>' +
      busOdHtml() +
      '<div class="card bus-filter">' +
        '<label class="sr-only" for="busSearch">' + esc(tx.searchLabel) + '</label>' +
        '<div class="bus-search-row"><input id="busSearch" class="bus-input" type="search" autocomplete="off" placeholder="' + esc(tx.searchPlaceholder) + '" value="' + esc(state.busQuery) + '">' +
        (state.busRegion !== 'all' || state.busSlot !== 'all' || state.busQuery ? '<button type="button" class="linkbtn bus-clear" data-act="bus-clear">' + esc(tx.clear) + '</button>' : '') + '</div>' +
        '<div class="bus-chips-lbl">' + esc(tx.regionLabel) + '</div>' +
        '<div class="chips bus-chips" role="group" aria-label="' + esc(tx.regionLabel) + '">' + regionChips + '</div>' +
        '<div class="bus-chips-lbl">' + esc(tx.slotLabel) + '</div>' +
        '<div class="chips bus-chips" role="group" aria-label="' + esc(tx.slotLabel) + '">' + slotChips + '</div>' +
        '<div class="bus-count" id="busCount" aria-live="polite">' + esc(fmt(tx.resultsCount, { n: keys.length })) + '</div>' +
        '<div id="busResults">' + renderBusResults() + '</div>' +
      '</div>' +
      '<div class="card rail-book cx"><h3>' + esc(tx.bookTitle) + '</h3>' + cxMore('cm-bus-book', '<ol class="bus-book-list">' + tx.bookRows.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>') + '</div>' +
      '<p class="route-note">' + esc(tx.note) + '</p>' +
      '</section>';
  }
  function updateBusResults() {
    var res = document.getElementById('busResults');
    if (res) res.innerHTML = renderBusResults();
    var cnt = document.getElementById('busCount');
    if (cnt) cnt.textContent = fmt(c().rail.bus.resultsCount, { n: busMatches().length });
  }

  /* ---------- Ferries section ---------- */
  function renderFerry() {
    var tx = c().ferry;
    if (!tx || !D.ferry) return '';
    var altCards = D.ferry.jejuAltOrder.map(function (k, ai) {
      var fc = tx.altCards[k];
      var dur = cxDur(fc.tag);
      var fare = cxFare(fc.fareNote);
      var tm = String(fc.shipsNote || '').match(/\b\d{1,2}:\d{2}\b/);
      var detail = '<p class="ferry-lead">' + esc(fc.lead) + '</p>' +
        '<div class="ferry-row"><span class="fr-lbl">' + esc(tx.portLabels.dep) + '</span><span>' + esc(fc.shipsNote) + '</span></div>' +
        (fc.backNote ? '<div class="ferry-row"><span class="fr-lbl">' + esc(tx.portLabels.back) + '</span><span>' + esc(fc.backNote) + '</span></div>' : '') +
        '<div class="ferry-row"><span class="fr-lbl">' + esc(tx.portLabels.fare) + '</span><span>' + esc(fc.fareNote) + '</span></div>' +
        '<p class="ferry-tip">' + esc(fc.tip) + '</p>';
      return '<article class="card ferry-card cx" id="ferry-' + esc(k) + '">' +
        '<div class="hub-head"><h4>' + esc(fc.name) + '</h4><span class="ferry-tag">' + esc(fc.tag) + '</span></div>' +
        cxStats([[fare, tx.portLabels.fare, 'g', '🎫'], [dur, '', 'b', '⛴️'], [tm ? tm[0] : '', tx.portLabels.dep, 'a', '🕐']]) +
        cxTipBubble('ferry', ai) +
        '<a class="sub-link" href="' + esc(fc.link) + '" target="_blank" rel="noopener noreferrer">' + esc(tx.altLink) + '<span class="hub-link-ar" aria-hidden="true">↗</span></a>' +
        cxMore('cm-ferry-' + k, detail) +
        '</article>';
    }).join('');
    var portCards = D.ferry.ulleungPortOrder.map(function (k) {
      var p = tx.ports[k], st = D.ferry.ulleungPorts[k];
      var status = tx.portStatus[st.status] || '';
      var tone = st.status === 'winter-reverse' ? 't' : (st.status === 'winter-off' ? 'a' : 'r');
      var detail = (p.lead ? '<p class="ferry-lead">' + esc(p.lead) + '</p>' : '') +
        '<div class="ferry-row"><span class="fr-lbl">' + esc(tx.portLabels.status) + '</span><span class="ferry-status s-' + esc(st.status) + '">' + esc(status) + '</span></div>' +
        (st.dep ? '<div class="ferry-row"><span class="fr-lbl">' + esc(tx.portLabels.dep) + '</span><span>' + esc(st.dep + ' → ' + st.arr + ' · ' + durStr(st.dur)) + (st.back ? ' · ' + esc(tx.portLabels.back) + ' ' + esc(st.back + ' → ' + st.backArr) : '') + '</span></div>' : '') +
        '<div class="ferry-row"><span class="fr-lbl">' + esc(tx.portLabels.fare) + '</span><span>' + esc(p.fare) + '</span></div>' +
        ((p.phone && p.phone !== '—') ? '<div class="ferry-row"><span class="fr-lbl">' + esc(tx.portLabels.phone) + '</span><span>' + esc(p.phone) + '</span></div>' : '');
      return '<article class="card ferry-card cx" id="ferry-' + esc(k) + '">' +
        '<div class="hub-head"><h4>' + esc(p.name) + '</h4><span class="ferry-tag">' + esc(p.tag) + '</span></div>' +
        cxStats([[cxShort(status, 20), tx.portLabels.status, tone, '⛴️'], [cxMoney(p.fare) || cxShort(p.fare, 18), tx.portLabels.fare, 'g', '🎫'], [st.dep ? String(st.dep) : '', tx.portLabels.dep, 'b', '🕐']]) +
        '<a class="sub-link" href="' + esc(p.link) + '" target="_blank" rel="noopener noreferrer">' + esc(p.phone && p.phone !== '—' ? p.phone : tx.altLink) + '<span class="hub-link-ar" aria-hidden="true">↗</span></a>' +
        cxMore('cm-port-' + k, detail) +
        '</article>';
    }).join('');
    var dk = tx.dokdo;
    var dokdoDetail = '<p class="ferry-lead">' + esc(dk.lead) + '</p>' +
      '<div class="ferry-row"><span class="fr-lbl">' + esc(tx.portLabels.fare) + '</span><span>' + esc(dk.fare) + '</span></div>' +
      '<div class="ferry-row"><span class="fr-lbl">' + esc(tx.portLabels.phone) + '</span><span>' + esc(dk.phone) + '</span></div>' +
      '<p class="ferry-note">' + esc(dk.season) + '</p>' +
      '<h4 class="rail-h">' + esc(dk.conditionsTitle) + '</h4>' +
      '<ul class="chk-list ferry-cond">' + (dk.conditions || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
    var dokdoHtml = '<article class="card ferry-card cx" id="ferry-dokdo">' +
      '<div class="hub-head"><h4>' + esc(dk.name) + '</h4><span class="ferry-tag">' + esc(dk.tag) + '</span></div>' +
      cxStats([[cxMoney(dk.fare) || cxFare(dk.fare), tx.portLabels.fare, 'g', '🎫'], [cxDur(dk.tag), '', 'b', '⛴️'], [String(dk.phone || ''), tx.portLabels.phone, 'v', '📞']]) +
      cxTipBubble('ferry', 1) +
      '<a class="sub-link" href="' + esc(dk.link) + '" target="_blank" rel="noopener noreferrer">' + esc(dk.phone) + ' ↗</a>' +
      cxMore('cm-dokdo', dokdoDetail) +
      '</article>';
    var bookLinks = Object.keys(tx.bookLinks).map(function (k) {
      var u = D.links[k] || '#';
      return '<a class="sub-link" href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + esc(tx.bookLinks[k]) + '<span class="hub-link-ar" aria-hidden="true">↗</span></a>';
    }).join('');
    var kt = c().kto || {};
    var fph = (D.ferryPhotos || []).map(function (p, i) {
      var cap = (kt.ferryPhotos && kt.ferryPhotos[i]) || '';
      return '<button type="button" class="ferry-photo" data-card="' + esc(p.src) + '" data-card-title="' + esc(cap) + '">' +
        '<img src="' + esc(p.src) + '" alt="' + esc(cap) + '" loading="lazy" decoding="async">' +
        '<span class="ferry-photo-cap">🔍 ' + esc(cap) + '</span></button>';
    }).join('');
    var ferryPhotosHtml = fph ? '<h3 class="sub-h">' + esc(kt.ferryTitle || '') + '</h3><div class="ferry-photos" id="ferryPhotos">' + fph + '</div>' : '';
    return '<section class="sec" id="sec-ferry">' +
      '<div class="sec-head"><h2>' + esc(tx.title) + '</h2><p>' + esc(tx.sub) + '</p></div>' +
      ferryPhotosHtml +
      '<h3 class="sub-h">' + esc(tx.jejuTitle) + '</h3>' +
      '<div class="banner ferry-alert" id="ferry-busan-jeju" role="note"><span class="bmark" aria-hidden="true">!</span><span><b>' + esc(tx.busanAlertTitle) + '</b><br>' + esc(tx.busanAlert) + '</span></div>' +
      '<h4 class="rail-h">' + esc(tx.altsTitle) + '</h4>' +
      '<div class="ferry-grid">' + altCards + '</div>' +
      '<h3 class="sub-h">' + esc(tx.ulleungTitle) + '</h3>' +
      '<div class="banner ferry-alert" id="ferry-ulleung-status" role="note"><span class="bmark" aria-hidden="true">!</span><span><b>' + esc(tx.ulleungAlertTitle) + '</b><br>' + esc(tx.ulleungAlert) + '</span></div>' +
      '<h4 class="rail-h">' + esc(tx.portsTitle) + '</h4>' +
      '<div class="ferry-grid">' + portCards + '</div>' +
      '<h3 class="sub-h">' + esc(tx.dokdoTitle) + '</h3>' + dokdoHtml +
      '<div class="card rail-book cx"><h3>' + esc(tx.bookTitle) + '</h3><div class="sub-links">' + bookLinks + '</div>' +
        cxMore('cm-ferry-book', '<ul class="chk-list rail-tips">' + (tx.bookRows || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>') + '</div>' +
      '<p class="route-note">' + esc(tx.verified) + '</p>' +
      '</section>';
  }

  /* ---------- whole-site search (magnifier) ---------- */
  function buildSearchIndex() {
    if (state.searchIdx && state.searchIdxLang === state.lang) return state.searchIdx;
    var tx = c(), out = [];
    var allNames = function (getter) {
      return D.langs.map(function (l) { try { return getter(D.copy[l.code]) || ''; } catch (e) { return ''; } }).join(' ');
    };
    function add(cat, title, sub, hay, go) {
      out.push({ cat: cat, title: title || '', sub: sub || '', hay: ((title || '') + ' ' + (sub || '') + ' ' + (hay || '')).toLowerCase(), go: go || {} });
    }
    ((D.walk && D.walk.order) || ['icn', 'gmp', 'cju']).forEach(function (k) {
      var W = (D.walk && D.walk.air && D.walk.air[k]) || { airport: k };
      var t = tx.tabs[W.airport] || {};
      var wtx = ((tx.walk || {}).names || {})[k] || t.full || k;
      var wui = (tx.walk || {}).ui || {};
      add('airport', wtx, t.full || t.city || '', [wtx, t.full, t.city, W.airport, k, wui.kicker, wui.title, 'walkthrough walk first-person'].join(' ') +
        ' ' + allNames(function (x) { return ((x.tabs || {})[W.airport] || {}).full || ''; }),
        { airport: W.airport, terminal: W.terminal, scroll: '#sec-walk' });
    });
    ['pus', 'cjj', 'yny'].forEach(function (k) {
      var ak = tx[k]; if (!ak || !ak.sections) return;
      ak.sections.forEach(function (s, i) {
        add('airport', s.title, ((tx.tabs || {})[k] || {}).chip || '', [s.title].concat((s.rows || []).map(function (r) { return r.join(' '); })).concat([ak.h1, ak.lead].join(' ')).join(' '),
          { airport: k, scroll: '#' + k + 'Sec' + i });
      });
    });
    add('section', tx.videos.title, tx.videos.sub, 'video guide', { airport: 'icn', scroll: '#sec-videos' });
    add('section', tx.chk.title, tx.chk.sub, 'checklist arrival 5 minutes', { airport: 'icn', scroll: '#sec-checklist' });
    add('section', tx.map.title, tx.map.sub, 'terminal map T1 T2', { airport: 'icn', scroll: '#sec-maps' });
    add('section', tx.seoul.title, tx.seoul.sub, 'AREX airport railroad limousine bus T-money', { airport: 'icn', scroll: '#sec-seoul' });
    add('section', tx.hubs.title, tx.hubs.sub, 'Seoul districts attractions', { airport: 'icn', scroll: '#sec-hubs' });
    add('section', tx.subway.title, tx.subway.sub, 'subway metro line map', { airport: 'icn', scroll: '#sec-subway' });
    add('section', tx.rail.title, tx.rail.sub, 'KTX SRT train station rail bus', { airport: 'icn', scroll: '#sec-rail' });
    add('section', tx.ferry.title, tx.ferry.sub, 'ferry ship jeju ulleungdo dokdo busan mokpo', { airport: 'icn', scroll: '#sec-ferry' });
    add('section', tx.transit.title, tx.transit.sub, 'T-money climate card wowpass transit card', { airport: 'icn', scroll: '#sec-transit' });
    add('section', tx.cards.title, tx.cards.sub, 'essentials esim klook', { airport: 'icn', scroll: '#sec-essentials' });
    add('section', taxiTx().title, taxiTx().sub, 'taxi cab metered fare overcharge airport taxi stand 택시 택시비 タクシー 出租车 такси', { airport: 'icn', scroll: '#sec-taxi' });
    var hubHay = ORDER.map(function (l) { var x = TAXI_HUB[l]; return x ? [x.ltitle, x.lsub, x.h1_name, x.h2_name, x.h3_name, x.h4_name, x.h5_name, x.h6_name, x.c1_name, x.c2_name, x.c4_name].join(' ') : ''; }).join(' ');
    add('section', taxiHubTx().ltitle, taxiHubTx().lsub, hubHay + ' international taxi k.ride kakao uber call van airport pickup private van klook kiwitaxi 외국인 택시 외국어 택시 空港 送迎 出租车 計程車 такси', { airport: 'icn', scroll: '#sec-taxi', flash: '#taxiLinks' });
    add('section', taxiHubTx().htitle, taxiHubTx().hsub, hubHay + ' 1330 1345 1588-5644 120 112 119 interpreter interpreter please translation 통역 긴급 emergency police fire ambulance tourist complaint helpline bbb korea dasan call center', { airport: 'icn', scroll: '#sec-taxi', flash: '#taxiHelp' });
    HUB_ORDER.forEach(function (hid) {
      var h = tx.hubs.items[hid];
      if (!h) return;
      var hay = [h.name, h.tag, h.lead, (h.routes || []).map(function (r) { return [r.label, r.fare, r.time, r.where, r.note].join(' '); }).join(' '), (h.pending || []).join(' '), allNames(function (x) { return x.hubs.items[hid].name + ' ' + x.hubs.items[hid].tag; })].join(' ');
      add('hub', h.name, h.tag, hay, { airport: 'icn', hub: hid, scroll: '#sec-hubs', flash: '#hubCard' });
    });
    Object.keys(tx.subway.stations || {}).forEach(function (k) {
      var nm = tx.subway.stations[k];
      var alias = ({ hongik: 'Hongdae Hongik Univ. 홍대 홍대입구 弘大 弘益大学 ホンデ 홍대입구역' })[k] || '';
      add('subway', nm, tx.subway.title, k + ' ' + alias + ' ' + allNames(function (x) { return (x.subway.stations || {})[k]; }), { airport: 'icn', scroll: '#sec-subway', flash: '.sub-card' });
    });
    tx.chk.items.forEach(function (it) {
      add('checklist', it.title, it.lead, [it.lead, (it.t1 || []).join(' '), (it.t2 || []).join(' '), it.tip, it.warn, it.id].join(' '), { airport: 'icn', scroll: '#sec-checklist', flash: '.chk[data-chk="' + it.id + '"]' });
    });
    ['t1', 't2'].forEach(function (term) {
      (tx.map.places[term] || []).forEach(function (p) {
        add('place', p.name, tx.map.floorStrip[term] + ' · ' + p.floor + ' ' + p.where, [p.name, p.floor, p.where, p.time, p.id].join(' '), { airport: 'icn', terminal: term, cat: 'all', scroll: '#sec-maps', flash: '.place[data-loc="' + p.id + '"]' });
      });
    });
    (tx.gmp.sections || []).forEach(function (s, i) {
      add('gmp', s.title, '', (s.rows || []).map(function (r) { return r.join(' '); }).join(' '), { airport: 'gmp', scroll: '#gmpSec' + i });
    });
    (tx.cju.sections || []).forEach(function (s, i) {
      add('cju', s.title, '', (s.rows || []).map(function (r) { return r.join(' '); }).join(' '), { airport: 'cju', scroll: '#cjuSec' + i });
    });
    JEJU_ORDER.forEach(function (id) {
      var it = tx.jeju.spots.items[id];
      if (!it) return;
      add('jeju', it.name, it.area, [it.name, it.area, it.tag, it.line, it.lead, it.notice, (it.routes || []).map(function (r) { return [r.label, r.fare, r.time, r.where, r.note].join(' '); }).join(' '), allNames(function (x) { return x.jeju.spots.items[id].name + ' ' + x.jeju.spots.items[id].area; })].join(' '), { airport: 'cju', spot: id, scroll: '#sec-jeju-spots', flash: '#jspotDetail' });
    });
    tx.jeju.courses.items.forEach(function (it, i) {
      add('jeju', it.title, it.meta, [it.title, it.meta, it.body, it.tip].join(' '), { airport: 'cju', scroll: '#sec-jeju-course', flash: '#jejuCourse' + i });
    });
    if (D.kto && tx.kto && tx.kto.spots) {
      D.kto.order.forEach(function (kid) {
        var kit = tx.kto.spots[kid], kmeta = D.kto.items[kid];
        if (!kit || !kmeta) return;
        var khay = [kit.name, kit.area, kit.badge, kit.why, kit.hours, kit.fee, kit.closed, kit.go, kit.course, kmeta.addr, kmeta.mapq, kid,
          'kto foreign visitors popular attraction 한국관광공사 인기 명소',
          allNames(function (x) { return (x.kto && x.kto.spots && x.kto.spots[kid]) ? x.kto.spots[kid].name + ' ' + x.kto.spots[kid].area : ''; })].join(' ');
        add('kto', kit.name, kit.area, khay, { scroll: '#sec-kto', flash: '#kto-' + kid, kto: kid });
      });
    }
    if (D.onsen && tx.onsen && tx.onsen.spots) {
      D.onsen.order.forEach(function (oid) {
        var oit = tx.onsen.spots[oid], ometa = D.onsen.items[oid];
        if (!oit || !ometa) return;
        var ohay = [oit.name, oit.area, oit.why, oit.hours, oit.fee, oit.closed, oit.tip, ometa.addr, ometa.mapq, oid,
          'onsen hot spring spa sauna jjimjilbang 온천 사우나 温泉 温泉 桑拿',
          allNames(function (x) { return (x.onsen && x.onsen.spots && x.onsen.spots[oid]) ? x.onsen.spots[oid].name + ' ' + x.onsen.spots[oid].area : ''; })].join(' ');
        add('onsen', oit.name, oit.area, ohay, { scroll: '#sec-onsen', flash: '#onsen-' + oid, onsen: oid });
      });
    }
    if (D.fest && tx.fest && tx.fest.items) {
      D.fest.order.forEach(function (fid) {
        var fit = tx.fest.items[fid], fmeta = D.fest.items[fid];
        if (!fit || !fmeta) return;
        var fhay = [fit.n, fit.p, fit.h, fit.g, fit.f, fmeta.addr, fmeta.mapq, fid,
          'festival festivals event winter 축제 행사 祭り 庆典 fête เทศกาล lễ hội Festival festa фестиваль',
          allNames(function (x) { return (x.fest && x.fest.items && x.fest.items[fid]) ? x.fest.items[fid].n + ' ' + x.fest.items[fid].p : ''; })].join(' ');
        add('fest', fit.n, fit.p, fhay, { scroll: '#sec-fest', flash: '#fest-' + fid, fest: fid });
      });
    }
    if (D.stays && tx.stays && tx.stays.spots) {
      D.stays.order.forEach(function (sid) {
        var sit = tx.stays.spots[sid], smeta = D.stays.items[sid];
        if (!sit || !smeta) return;
        var shay = [sit.name, sit.area, sit.why, sit.hours, sit.rooms, sit.parking, sit.breakfast, sit.amenities, sit.tip, smeta.addr, smeta.mapq, sid,
          'stay hotel accommodation lodging 숙소 호텔 宿 住宿 hébergement ที่พัก chỗ ở Unterkunft alloggio',
          allNames(function (x) { return (x.stays && x.stays.spots && x.stays.spots[sid]) ? x.stays.spots[sid].name + ' ' + x.stays.spots[sid].area : ''; })].join(' ');
        add('stay', sit.name, sit.area, shay, { scroll: '#sec-stays', flash: '#stay-' + sid, stay: sid });
      });
    }
    if (D.submarine && tx.submarine && tx.submarine.items) {
      D.submarine.order.forEach(function (sid) {
        var sit = tx.submarine.items[sid], smeta = D.submarine.items[sid];
        if (!sit || !smeta) return;
        var uhay = [sit.name, sit.area, sit.lead, sit.course, sit.hours, sit.fee, sit.tip, smeta.mapq, sid,
          'submarine submersible 잠수함 潜水艦 潜水艇 sous-marin tàu ngầm เรือดำน้ำ U-Boot sottomarino подводная лодка',
          allNames(function (x) { return (x.submarine && x.submarine.items && x.submarine.items[sid]) ? x.submarine.items[sid].name + ' ' + x.submarine.items[sid].area : ''; })].join(' ');
        add('submarine', sit.name, sit.area, uhay, { airport: 'cju', submarine: sid, scroll: '#sec-jeju-submarine', flash: '#jejuSub-' + sid });
      });
    }
    tx.jeju.transport.areas.forEach(function (a, i) {
      add('jeju', a.dest, a.time, [a.dest, a.mode, a.time, a.where, a.fare].join(' '), { airport: 'cju', scroll: '#sec-jeju-transport', flash: '#jarea' + i });
    });
    D.rail.lineOrder.forEach(function (lineKey) {
      var ln = D.rail.lines[lineKey];
      ln.stops.forEach(function (st) {
        var nm = tx.rail.stopNames[st.key];
        add('rail', nm, tx.rail.lineNames[lineKey], [nm, tx.rail.lineTags[lineKey], lineKey, st.key, allNames(function (x) { return x.rail.stopNames[st.key]; })].join(' '), { airport: 'icn', railLine: lineKey, railDir: 'down', scroll: '#sec-rail', flash: '#railStop-' + st.key });
      });
    });
    if (D.twalk && D.twalk.order && tx.twalk && tx.twalk.places) {
      D.twalk.order.forEach(function (tk) {
        var tp = tx.twalk.places[tk], tpk = (D.twalk.places || {})[tk] || {};
        if (!tp || !tp.sc) return;
        if (!tp) return;
        var scs = Object.keys(tp.sc || {}).map(function (sid) { var q = tp.sc[sid]; return (q.t || '') + ' ' + (q.d || ''); }).join(' ');
        var kindLbl = cxShort((tp.more.lines || [])[0] || '', 34);
        var hay = [tx.twalk.names[tk], kindLbl, scs, (tp.more.lines || []).join(' '), (tp.more.tips || []).join(' '), tk,
          allNames(function (x) { return ((x.twalk || {}).names || {})[tk] || ''; })].join(' ');
        add('rail', tx.twalk.names[tk], kindLbl, hay, { airport: 'icn', twalk: tk, scroll: '#sec-twalk', flash: '#sec-twalk' });
      });
    }
    D.bus.routeOrder.forEach(function (rk) {
      var r = D.bus.routes[rk];
      var dest = tx.rail.bus.dest[rk];
      add('bus', dest, tx.rail.bus.title, [dest, tx.rail.bus.terminals[r.terminal], rk, 'express bus gosok', allNames(function (x) { return x.rail.bus.dest[rk] + ' ' + x.rail.bus.terminals[r.terminal]; })].join(' '), { airport: 'icn', busRegion: rk, busSlot: 'all', busQuery: '', scroll: '#sec-bus', flash: '#busCard-' + rk });
    });
    D.ferry.jejuAltOrder.forEach(function (k) {
      var fc = tx.ferry.altCards[k];
      add('ferry', fc.name, fc.tag, [fc.name, fc.tag, fc.lead, fc.shipsNote, fc.backNote, fc.fareNote, fc.tip, k, 'jeju ferry busan'].join(' '), { airport: 'icn', scroll: '#ferry-' + k, flash: '#ferry-' + k });
    });
    add('ferry', tx.ferry.busanAlertTitle, tx.ferry.jejuTitle, 'busan jeju ferry suspended 부산항 제주 배', { airport: 'icn', scroll: '#ferry-busan-jeju', flash: '#ferry-busan-jeju' });
    D.ferry.ulleungPortOrder.forEach(function (k) {
      var p = tx.ferry.ports[k];
      add('ferry', p.name, p.tag, [p.name, p.tag, p.lead, p.fare, p.phone, k, 'ulleungdo ulleung ferry'].join(' '), { airport: 'icn', scroll: '#ferry-' + k, flash: '#ferry-' + k });
    });
    add('ferry', tx.ferry.ulleungAlertTitle, tx.ferry.ulleungTitle, 'ulleungdo ulleung ferry suspended 울릉도', { airport: 'icn', scroll: '#ferry-ulleung-status', flash: '#ferry-ulleung-status' });
    add('ferry', tx.ferry.dokdo.name, tx.ferry.dokdo.tag, [tx.ferry.dokdo.lead, tx.ferry.dokdo.season, tx.ferry.dokdo.fare, (tx.ferry.dokdo.conditions || []).join(' '), 'dokdo 독도 ferry'].join(' '), { airport: 'icn', scroll: '#ferry-dokdo', flash: '#ferry-dokdo' });
    add('transit', tx.transit.title, tx.transit.sub, ['T-money', 'Climate Card', 'WOWPASS', tx.transit.warn, tx.transit.rule, (tx.transit.buyRows || []).join(' ')].join(' '), { airport: 'icn', scroll: '#sec-transit' });
    (tx.cards.items || []).forEach(function (it) {
      add('essential', it.title, it.tag, [it.title, it.tag, it.text, it.cta].join(' '), { airport: 'icn', scroll: '#sec-essentials' });
    });
    state.searchIdx = out; state.searchIdxLang = state.lang;
    return out;
  }
  function searchQuery(q) {
    var toks = String(q || '').toLowerCase().split(/\s+/).filter(function (x) { return x.length > 0; });
    if (!toks.length) return [];
    var idx = buildSearchIndex(), hits = [];
    idx.forEach(function (e, i) {
      var score = 0, ok = true;
      toks.forEach(function (t) {
        var ttl = e.title.toLowerCase();
        if (e.hay.indexOf(t) < 0) { ok = false; return; }
        score += 5;
        if (ttl.indexOf(t) === 0) score += 25; else if (ttl.indexOf(t) >= 0) score += 15;
        if ((e.sub || '').toLowerCase().indexOf(t) >= 0) score += 6;
      });
      if (ok) {
        if (e.cat === 'flow') score += 18;
        hits.push({ i: i, e: e, s: score });
      }
    });
    hits.sort(function (a, b) { return b.s - a.s; });
    return hits.slice(0, 18);
  }
  function renderSearchResults(q) {
    var sx = c().search, box = document.getElementById('searchResults'), hint = document.getElementById('searchHint');
    if (!box) return;
    var query = String(q || '').trim();
    if (!query) { box.innerHTML = ''; if (hint) { hint.hidden = false; hint.textContent = sx.prompt; } return; }
    var hits = searchQuery(query);
    if (hint) { hint.hidden = false; hint.textContent = fmt(sx.results, { n: hits.length }); }
    if (!hits.length) { box.innerHTML = '<p class="search-empty">' + esc(fmt(sx.noResults, { q: query })) + '</p>'; return; }
    box.innerHTML = hits.map(function (h) {
      var e = h.e, ty = (sx.types && sx.types[e.cat]) || e.cat;
      return '<button type="button" class="sres" role="listitem" data-sr="' + h.i + '">' +
        '<span class="sres-type">' + esc(ty) + '</span>' +
        '<span class="sres-main"><span class="sres-title">' + esc(e.title) + '</span>' +
        (e.sub ? '<span class="sres-sub">' + esc(e.sub) + '</span>' : '') + '</span>' +
        '<span class="sres-go" aria-hidden="true">›</span></button>';
    }).join('');
  }
  function openSearchModal() {
    var sx = c().search;
    openModal('<div class="modal-head"><h3>' + esc(sx.title) + '</h3>' +
      '<button type="button" class="btn ghost" data-act="search-close">' + esc(sx.close) + '</button></div>' +
      '<div class="search-box"><span class="search-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4.2-4.2"/></svg></span>' +
      '<input id="searchInput" class="search-input" type="search" autocomplete="off" enterkeyhint="search" placeholder="' + esc(sx.placeholder) + '" aria-label="' + esc(sx.title) + '"></div>' +
      '<p class="search-hint" id="searchHint">' + esc(sx.prompt) + '</p>' +
      '<p class="search-subhint">' + esc(sx.hint) + '</p>' +
      '<div class="search-results" id="searchResults" role="list"></div>');
    var panel = modal.querySelector('.modal-panel');
    if (panel) panel.classList.add('panel-search');
    var inp = document.getElementById('searchInput');
    if (inp) inp.focus();
  }
  function flashTarget(sel) {
    if (!sel) return;
    var el = document.querySelector(sel);
    if (!el) return;
    el.classList.add('flash');
    setTimeout(function () { el.classList.remove('flash'); }, 2600);
  }
  function applySearchResult(entry) {
    if (!entry) return;
    var go = entry.go || {};
    closeModal();
    if (go.airport && go.airport !== state.airport) {
      state.airport = go.airport; ssSet(SESSION.airport, go.airport);
      if (go.airport === 'cju') setKtoRegion('jeju', true);
      else if (state.ktoRegion === 'jeju') setKtoRegion('seoul', true);
      state.sel = null; if (go.airport !== 'icn') { state.cat = 'all'; ssSet(SESSION.cat, 'all'); }
    }
    if (go.spot || go.submarine || go.scroll === '#sec-jeju-spots' || go.scroll === '#sec-jeju-course' || go.scroll === '#sec-jeju-submarine') { setKtoRegion('jeju', true); }
    else if (go.kto || go.scroll === '#sec-kto') {
      /* show the searched card: open its own region and clear the theme filter */
      var ktoHit = (go.kto && D.kto && D.kto.items) ? D.kto.items[go.kto] : null;
      var ktoHitReg = (ktoHit && KTO_REGIONS.indexOf(ktoHit.region) >= 0) ? ktoHit.region : 'all';
      setKtoRegion(ktoHitReg, true);
    }
    else if (go.onsen || go.scroll === '#sec-onsen') {
      if (state.ktoRegion === 'jeju') setKtoRegion('seoul', true);
      state.onsenRegion = 'all'; ssSet(SESSION.onsreg, 'all');
    }
    else if (go.fest || go.scroll === '#sec-fest') {
      if (state.ktoRegion === 'jeju') setKtoRegion('seoul', true);
      state.festOpen = true;
      state.festRegion = 'all'; ssSet(SESSION.festreg, 'all');
    }
    else if (go.stay || go.scroll === '#sec-stays') {
      if (state.ktoRegion === 'jeju') setKtoRegion('seoul', true);
    }
    else if (go.hub || go.scroll === '#sec-seoul' || go.scroll === '#sec-hubs') { if (state.ktoRegion === 'jeju') setKtoRegion('seoul', true); }
    if (go.terminal) { state.terminal = go.terminal; ssSet(SESSION.terminal, go.terminal); }
    if (go.cat) { state.cat = go.cat; ssSet(SESSION.cat, go.cat); }
    if (go.hub) { state.hub = go.hub; ssSet(SESSION.hub, go.hub); }
    if (go.spot) { state.spot = go.spot; ssSet(SESSION.spot, go.spot); }
    if (go.railLine) { state.railLine = go.railLine; ssSet(SESSION.railline, go.railLine); }
    if (go.railDir) { state.railDir = go.railDir; ssSet(SESSION.raildir, go.railDir); }
    if (go.busRegion) { state.busRegion = go.busRegion; ssSet(SESSION.busregion, go.busRegion); }
    if (go.busSlot) { state.busSlot = go.busSlot; ssSet(SESSION.busslot, go.busSlot); }
    if (go.busQuery !== undefined) state.busQuery = go.busQuery;
    if (go.twalk) { state.twalk = { key: go.twalk, origin: 'in', dest: null, step: 0 }; }
    if (go.taxiDest) { state.taxiDest = go.taxiDest; state.taxiAir = go.taxiAir || null; state.taxiFrom = go.taxiAir || null; state.taxiPick = 'to'; state.taxiKm = null; }
    if (go.flowKey) {
      /* close the modal, switch to the map's tab and walk to the facility */
      state.flowPaused = false;
    }
    var tgTab = tabForTarget(go.scroll);
    if (go.airport === 'cju' && (go.spot || go.submarine)) tgTab = 'seoul';
    if (go.scroll === '#top') tgTab = 'arrival';
    if (tgTab && tgTab !== state.tab) { state.tab = tgTab; ssSet(SESSION.tab, tgTab); }
    render();
    setTimeout(function () {
      /* land exactly on the matched item (station / stop / card / place), not on its section top */
      var ftgt = null;
      if (go.flash) { try { ftgt = document.querySelector(go.flash); } catch (err) { ftgt = null; } }
      var tgt = ftgt || (go.scroll === '#top' ? document.getElementById('top') : (go.scroll ? (document.querySelector(go.scroll) || document.getElementById(go.scroll.slice(1))) : null));
      /* the matched item may sit inside [자세히 보기] — open that card's detail first */
      if (ftgt) cxReveal(ftgt);
      else if (tgt && tgt.querySelector) cxReveal(tgt);
      flashTarget(go.flash);
      if (tgt) tgt.scrollIntoView({ behavior: 'auto', block: 'start' });
      if (go.flowKey && go.flowSpot) setTimeout(function () { flowOpenModal(go.flowKey, go.flowSpot); }, 140);
    }, 40);
  }

  var CHK_AFF = { sim: 'esim', transit: 'arex' };
  function renderChecklist() {
    var tx = c().chk;
    var afftx = c().affCta || {};
    var done = doneCount();
    var items = tx.items.map(function (it) {
      var on = isDone(it.id);
      var lines = state.terminal === 't1' ? it.t1 : it.t2;
      var qk = CHK_AFF[it.id] || it.aff || null;
      var quick = qk ? '<div class="chk-quick-row"><a class="chk-quick" href="' + esc(affUrl(qk, 'arrival_chk')) + '" target="_blank" rel="sponsored noopener noreferrer"' + affAttrs(qk, 'arrival_chk') + '>' + esc(afftx[qk] || qk.toUpperCase()) + '<span class="hub-link-ar" aria-hidden="true">↗</span></a></div>' : '';
      var detail = '<ul class="chk-list">' + lines.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul>' +
        (it.tip ? '<p class="chk-tip"><b>' + esc(tx.tipLabel) + '</b> ' + esc(it.tip) + '</p>' : '') +
        (it.warn ? '<p class="chk-warn"><b>' + esc(tx.warnLabel) + '</b> ' + esc(it.warn) + '</p>' : '');
      return '<div class="chk cx-chk" role="checkbox" tabindex="0" aria-checked="' + on + '" data-chk="' + it.id + '">' +
        '<div class="chk-top"><span class="chk-no">' + esc(it.no) + '</span>' +
        '<span class="chk-title">' + esc(it.title) + '</span>' +
        '<span class="chk-box" aria-hidden="true">' + CHECK_SM + '</span></div>' +
        '<p class="chk-lead">' + esc(it.lead) + '</p>' +
        quick +
        cxMore('cm-chk-' + it.id, detail) +
        '</div>';
    }).join('');
    return '<section class="sec" id="sec-checklist">' +
      '<div class="sec-head"><h2>' + esc(tx.title) + '</h2><p>' + esc(tx.sub) + '</p></div>' +
      termSeg() +
      '<div class="chk-progress"><span class="chk-count">' + esc(fmt(tx.progress, { n: done })) + '</span>' +
      '<div class="bar" aria-hidden="true"><i style="width:' + (done * 20) + '%"></i></div>' +
      '<button type="button" class="linkbtn" data-act="reset">' + esc(tx.reset) + '</button></div>' +
      items +
      '<p class="chk-foot">' + esc(tx.footnote) + '</p>' +
      '</section>';
  }

  function catDot(cat) {
    return cat === 'all' ? '' : '<i class="dot" style="background:var(--c-' + cat + ')"></i>';
  }

  function renderMapSection() {
    var tx = c().map;
    var term = state.terminal;
    var visible = placesFor(term).filter(function (p) { return state.cat === 'all' || p.cat === state.cat; });

    var chips = CATS.map(function (k) {
      return '<button type="button" class="chip" data-cat="' + k + '" aria-pressed="' + (state.cat === k) + '">' +
        catDot(k) + esc(tx.cats[k]) + '</button>';
    }).join('');

    var sel = state.sel ? findPlace(term, state.sel) : null;
    var selHtml = sel ?
      '<div class="sel-panel"><i class="dot" style="background:var(--c-' + sel.cat + ')"></i>' +
      '<div class="sel-main"><div class="sel-label">' + esc(tx.selectedLabel) + '</div>' +
      '<div class="sel-name">' + esc(sel.name) + (sel.time ? ' · ' + esc(sel.time) : '') + '</div>' +
      '<div class="sel-where">' + esc(sel.floor) + ' · ' + esc(sel.where) + '</div></div>' +
      '<button type="button" class="sel-x" data-act="unselect">' + esc(tx.close) + '</button></div>' : '';

    var rows = visible.map(function (p) {
      var on = state.sel === p.id;
      return '<li><button type="button" class="place' + (on ? ' sel' : '') + '" data-loc="' + esc(p.id) + '">' +
        '<i class="dot" style="background:var(--c-' + p.cat + ')"></i>' +
        '<span class="place-txt"><span class="place-name">' + esc(p.name) +
        (p.time ? '<span class="place-time">' + esc(p.time) + '</span>' : '') + '</span>' +
        '<span class="place-where">' + esc(p.floor) + ' · ' + esc(p.where) + '</span></span>' +
        '<span class="place-go" aria-hidden="true"></span></button></li>';
    }).join('');

    var cards = D.mapCards[term];
    var termName = term === 't1' ? 'T1' : 'T2';
    function mc(src, label) {
      return '<button type="button" class="mc" data-card="' + esc(src) +
        '" data-card-title="' + esc(termName + ' · ' + label) + '">' +
        '<img src="' + esc(src) + '" alt="' + esc(termName + ' arrivals map card — ' + label) + '" loading="lazy">' +
        '<span class="mc-cap">' + esc(label) + ' · ' + esc(tx.open) + '</span></button>';
    }

    return '<section class="sec" id="sec-maps">' +
      '<div class="sec-head"><h2>' + esc(tx.title) + '</h2><p>' + esc(tx.sub) + '</p></div>' +
      termSeg() +
      '<div class="card map-card">' +
        '<div class="chips" role="group" aria-label="' + esc(tx.title) + '">' + chips + '</div>' +
        '<div class="map-layout">' +
          '<div class="map-pane">' +
            '<div class="map-stage" id="mapStage">' +
              '<div class="map-zoom" id="mapZoom">' + mapSVG(term, false) + '</div>' +
              '<button type="button" class="map-reset" data-act="map-reset" aria-label="' + esc(tx.reset || 'Reset map') + '" title="' + esc(tx.reset || 'Reset map') + '" hidden>⟲</button>' +
            '</div>' +
            mapLegendHtml(term) +
            '<p class="map-strip">' + esc(tx.floorStrip[term]) + '</p>' +
            selHtml +
          '</div>' +
          '<div class="place-pane">' +
            '<h3 class="list-title">' + esc(tx.listTitle) + '</h3>' +
            '<ul class="places">' + rows + '</ul>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="card map-cards">' +
        '<h3>' + esc(tx.cardTitle) + '</h3>' +
        '<p class="mc-sub">' + esc(tx.cardSub) + '</p>' +
        '<div class="mc-grid">' + mc(cards.en, tx.cardEn) + mc(cards.ja, tx.cardJa) + '</div>' +
      '</div>' +
      '</section>';
  }

  function cmpTable(cols, colTags, rowLabels, rows, dots) {
    var head = '<thead><tr><th></th>' + cols.map(function (n, i) {
      return '<th scope="col"><span class="th-name">' +
        (dots && dots[i] ? '<i class="th-dot" style="background:' + dots[i] + '"></i>' : '') +
        esc(n) + '</span>' +
        (colTags && colTags[i] ? '<span class="th-tag">' + esc(colTags[i]) + '</span>' : '') + '</th>';
    }).join('') + '</tr></thead>';
    var body = '<tbody>' + rowLabels.map(function (lab, i) {
      var cells = rows[i].map(function (cell, j) {
        return '<td data-label="' + esc(cols[j]) + '">' + esc(cell) + '</td>';
      }).join('');
      return '<tr><th scope="row">' + esc(lab) + '</th>' + cells + '</tr>';
    }).join('') + '</tbody>';
    return '<div class="cmp-wrap"><table class="cmp">' + head + body + '</table></div>';
  }

  /* ---------- ⭐ 외국인 인기 명소 16곳 (한국관광공사 통계) ---------- */
  function ktoMapUrl(q) { return 'https://map.naver.com/p/search/' + encodeURIComponent(q); }
  function renderKtoCard(id, tx, idx) {
    var K = D.kto, meta = K.items[id], it = tx.spots[id];
    if (!meta || !it) return '';
    var lb = tx.labels, photo = K.photos && K.photos[id];
    var accCls = meta.access === 'o' ? 'kto-acc-o' : (meta.access === 'x' ? 'kto-acc-x' : 'kto-acc-tri');
    var photoHtml = photo
      ? '<button type="button" class="kto-photo" data-card="' + esc(photo) + '" data-card-title="' + esc(it.name) + '">' +
          '<img src="' + esc(photo) + '" alt="' + esc(it.name) + '" loading="lazy" decoding="async">' +
          '<span class="kto-photo-cap">🔍 ' + esc(lb.enlarge) + '</span></button>'
      : '<div class="kto-photo kto-photo-fallback" aria-hidden="true"><span>' + esc(meta.emoji) + '</span></div>';
    var detail = '<p class="kto-why">' + esc(it.why) + '</p>' +
      '<p class="kto-access-note"><b>' + esc(tx.accessLabel) + '</b> ' + esc(it.accessNote) + '</p>' +
      '<dl class="kto-facts">' +
        '<div><dt>' + esc(lb.hours) + '</dt><dd>' + esc(it.hours) + '</dd></div>' +
        '<div><dt>' + esc(lb.fee) + '</dt><dd>' + esc(it.fee) + '</dd></div>' +
        '<div><dt>' + esc(lb.closed) + '</dt><dd>' + esc(it.closed) + '</dd></div>' +
        '<div><dt>' + esc(lb.go) + '</dt><dd>' + esc(it.go) + '</dd></div>' +
        '<div><dt>' + esc(lb.course) + '</dt><dd>' + esc(it.course) + '</dd></div>' +
      '</dl>' +
      '<div class="kto-addr-row"><span class="kto-addr-lbl">' + esc(lb.addr) + '</span>' +
        '<b class="kto-addr">' + esc(it.addr || meta.addr) + '</b></div>';
    return '<article class="card kto-card cx" id="kto-' + esc(id) + '" data-region="' + esc(meta.region) + '" data-cat="' + esc(meta.cat) + '">' +
      photoHtml +
      '<div class="kto-body">' +
        '<div class="kto-top"><span class="kto-cat">' + esc(tx.cats[meta.cat]) + '</span>' +
          '<span class="kto-access ' + accCls + '">' + esc(tx.access[meta.access]) + '</span></div>' +
        '<h3 class="kto-name">' + esc(meta.emoji) + ' ' + esc(it.name) + '</h3>' +
        '<p class="kto-area">' + esc(it.area) + '</p>' +
        '<p class="kto-badge"><span class="kto-badge-tag">' + esc(lb.stats) + '</span>' + esc(it.badge) + '</p>' +
        cxStats([[cxShort(it.hours, 24), lb.hours, 'b', '🕒'], [cxShort(it.fee, 22), lb.fee, 'g', '🎫'], [it.go, lb.go, 'v', '🚇', '', 'cx-stat-wide']]) +
        cxTipBubble('kto', idx) +
        '<a class="btn key kto-map" href="' + esc(ktoMapUrl(meta.mapq)) + '" target="_blank" rel="noopener noreferrer">🗺️ ' + esc(lb.map) + '</a>' +
        cxMore('cm-kto-' + id, detail) +
      '</div></article>';
  }
  function renderKto() {
    var K = D.kto, tx = c().kto;
    if (!K || !tx) return '';
    var reg = K.regions.indexOf(state.ktoRegion) >= 0 ? state.ktoRegion : 'all';
    var cat = K.cats.indexOf(state.ktoCat) >= 0 ? state.ktoCat : 'all';
    var shown = K.order.filter(function (id) {
      var it = K.items[id];
      return (reg === 'all' || it.region === reg) && (cat === 'all' || it.cat === cat);
    });
    var regChips = K.regions.map(function (r) {
      return '<button type="button" class="chip" data-ktoregion="' + esc(r) + '" aria-pressed="' + (r === reg) + '">' + esc(tx.regions[r]) + '</button>';
    }).join('');
    var catChips = K.cats.map(function (k) {
      return '<button type="button" class="chip" data-ktocat="' + esc(k) + '" aria-pressed="' + (k === cat) + '">' + esc(tx.cats[k]) + '</button>';
    }).join('');
    var cards = shown.map(function (id, i) { return renderKtoCard(id, tx, i); }).join('');
    return '<section class="sec kto-sec" id="sec-kto">' +
      '<div class="sec-head"><h2>' + esc(tx.title) + '</h2><p>' + esc(tx.sub) + '</p></div>' +
      '<div class="kto-filter">' +
        '<div class="kto-filter-row"><span class="kto-filter-lbl">' + esc(tx.regionLabel) + '</span>' +
          '<div class="chips" role="group" aria-label="' + esc(tx.regionLabel) + '">' + regChips + '</div></div>' +
        '<div class="kto-filter-row"><span class="kto-filter-lbl">' + esc(tx.catLabel) + '</span>' +
          '<div class="chips" role="group" aria-label="' + esc(tx.catLabel) + '">' + catChips + '</div></div>' +
        '<p class="kto-legend">' + esc(tx.accessLegend) + ' · ' + esc(fmt(tx.count, { n: shown.length })) + '</p>' +
      '</div>' +
      (shown.length ? '<div class="kto-grid" id="ktoGrid">' + cards + '</div>' : '<p class="card kto-empty" id="ktoGrid">' + esc(tx.empty) + '</p>') +
      '<p class="route-note">' + esc(tx.sourceNote) + '</p></section>';
  }

  /* ---------- ♨️ 한국 온천 — 당일치기 노천탕·사우나 (2026-12-23) ---------- */
  function onsenMapUrl(q) { return 'https://map.naver.com/p/search/' + encodeURIComponent(q); }
  function renderOnsenCard(id, tx, idx) {
    var O = D.onsen, meta = O.items[id], it = tx.spots[id];
    if (!meta || !it) return '';
    var lb = tx.labels;
    var src = (meta.src || []).map(function (s) {
      var kind = (lb.src && lb.src[s.k]) || s.k;
      return '<a href="' + esc(s.u) + '" target="_blank" rel="noopener noreferrer">' + esc(kind) + '<span aria-hidden="true">↗</span></a>';
    }).join('');
    var rows = '';
    [['hours', it.hours], ['closed', it.closed], ['fee', it.fee], ['parking', it.parking]].forEach(function (r) {
      if (!r[1]) return;
      rows += '<div><dt>' + esc(lb[r[0]]) + '</dt><dd>' + esc(r[1]) + '</dd></div>';
    });
    rows += '<div><dt>' + esc(lb.tel) + '</dt><dd><a class="onsen-tel" href="tel:' + esc(String(meta.tel).replace(/[^0-9+]/g, '')) + '">' + esc(meta.tel) + '</a></dd></div>';
    var detail = '<p class="onsen-why">' + esc(it.why) + '</p>' +
      '<dl class="onsen-facts">' + rows + '</dl>' +
      (it.tip ? '<p class="onsen-tip"><b>' + esc(lb.tip) + '</b> ' + esc(it.tip) + '</p>' : '') +
      '<div class="onsen-addr-row"><span class="onsen-addr-lbl">' + esc(lb.addr) + '</span>' +
        '<b class="onsen-addr">' + esc(meta.addr) + '</b></div>' +
      '<p class="onsen-src"><span>' + esc(lb.source) + '</span> ' + src + '</p>';
    return '<article class="card onsen-card cx" id="onsen-' + esc(id) + '" data-region="' + esc(meta.region) + '">' +
      '<div class="onsen-body">' +
        '<div class="onsen-top"><span class="onsen-region">♨️ ' + esc(tx.regions[meta.region]) + '</span>' +
          '<span class="onsen-verify">' + esc(lb.verify) + '</span></div>' +
        '<h3 class="onsen-name">' + esc(it.name) + '</h3>' +
        '<p class="onsen-area">' + esc(it.area) + '</p>' +
        cxStats([[cxShort(it.fee, 22), lb.fee, 'g', '🎫'], [cxShort(it.hours, 24), lb.hours, 'b', '🕒'], [String(meta.tel || ''), lb.tel, 'v', '📞'], [cxShort(it.parking, 12), lb.parking, 't', '🅿️']]) +
        cxTipBubble('onsen', idx) +
        '<a class="btn key onsen-map" href="' + esc(onsenMapUrl(meta.mapq)) + '" target="_blank" rel="noopener noreferrer">🗺️ ' + esc(lb.map) + '</a>' +
        cxMore('cm-onsen-' + id, detail) +
      '</div></article>';
  }
  function renderOnsen() {
    var O = D.onsen, tx = c().onsen;
    if (!O || !tx) return '';
    var reg = O.regions.indexOf(state.onsenRegion) >= 0 ? state.onsenRegion : 'all';
    var shown = O.order.filter(function (id) { return reg === 'all' || (O.items[id] && O.items[id].region === reg); });
    var chips = O.regions.map(function (r) {
      return '<button type="button" class="chip" data-onsreg="' + esc(r) + '" aria-pressed="' + (r === reg) + '">' + esc(tx.regions[r]) + '</button>';
    }).join('');
    var cards = shown.map(function (id, i) { return renderOnsenCard(id, tx, i); }).join('');
    return '<section class="sec onsen-sec" id="sec-onsen">' +
      '<div class="sec-head"><h2>' + esc(tx.title) + '</h2><p>' + esc(tx.sub) + '</p></div>' +
      '<div class="onsen-filter">' +
        '<span class="onsen-filter-lbl">' + esc(tx.regionLabel) + '</span>' +
        '<div class="chips" role="group" aria-label="' + esc(tx.regionLabel) + '">' + chips + '</div>' +
        '<p class="onsen-legend">' + esc(fmt(tx.count, { n: shown.length })) + '</p>' +
      '</div>' +
      (shown.length ? '<div class="onsen-grid" id="onsenGrid">' + cards + '</div>' : '<p class="card onsen-empty" id="onsenGrid">' + esc(tx.empty) + '</p>') +
      '<p class="route-note">' + esc(tx.sourceNote) + '</p></section>';
  }

  /* ---------- 🎪 지금 열리는 지역 축제·행사 (2026-12-30) ---------- */
  function festTodayKst() {
    var n = new Date(Date.now() + 9 * 3600000);
    return Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate());
  }
  function festDateKst(v) {
    var p = String(v || '').split('-');
    return p.length === 3 ? Date.UTC(+p[0], +p[1] - 1, +p[2]) : 0;
  }
  function renderFestCard(id, tx, idx) {
    var F = D.fest, meta = F.items ? F.items[id] : null, it = tx.items ? tx.items[id] : null;
    if (!meta || !it) return '';
    var lb = tx.labels, today = festTodayKst(), s = festDateKst(meta.s), e = festDateKst(meta.e);
    var st = 'on', stTxt = lb.on;
    if (today < s) { st = 'soon'; stTxt = fmt(lb.soon, { n: Math.round((s - today) / 86400000) }); }
    else if (today > e) { st = 'end'; stTxt = lb.ended; }
    var fee = it.f ? it.f : lb.free;
    var detail = '<dl class="fest-facts">' +
      (meta.t ? '<div><dt>' + esc(lb.hours) + '</dt><dd>' + esc(meta.t) + '</dd></div>' : '') +
      '<div><dt>' + esc(lb.go) + '</dt><dd>' + esc(it.g) + '</dd></div>' +
      '<div><dt>' + esc(lb.address) + '</dt><dd>' + esc(meta.addr) + '</dd></div>' +
      '</dl>';
    return '<article class="card fest-card cx" id="fest-' + esc(id) + '" data-fr="' + esc(meta.r) + '">' +
      '<div class="fest-top"><span class="fest-region">🎪 ' + esc(tx.regions[meta.r]) + '</span>' +
        '<span class="fest-state ' + st + '">' + esc(stTxt) + '</span></div>' +
      '<h3 class="fest-name">' + esc(it.n) + '</h3>' +
      '<p class="fest-place">📍 ' + esc(it.p) + '</p>' +
      '<div class="fest-meta"><span>📅 <em>' + esc(lb.when) + '</em> ' + esc(meta.d) + '</span>' +
        '<span>🎫 <em>' + esc(lb.fee) + '</em> ' + esc(fee) + '</span></div>' +
      '<p class="fest-hl">' + esc(it.h) + '</p>' +
      cxMore('cm-fest-' + id, detail) +
      '<div class="fest-actions">' +
        '<a class="btn key fest-map" href="' + esc(onsenMapUrl(meta.mapq)) + '" target="_blank" rel="noopener noreferrer">🗺️ ' + esc(lb.map) + '</a>' +
        '<a class="btn ghost fest-official" href="' + esc(meta.u) + '" target="_blank" rel="noopener noreferrer">🔗 ' + esc(lb.official) + '<span aria-hidden="true">↗</span></a>' +
      '</div></article>';
  }
  function renderFestivals() {
    var F = D.fest, tx = c().fest;
    if (!F || !tx) return '';
    var reg = FEST_REGIONS.indexOf(state.festRegion) >= 0 ? state.festRegion : 'all';
    var shown = F.order.filter(function (id) { return reg === 'all' || (F.items[id] && F.items[id].r === reg); });
    var chips = F.regions.map(function (r) {
      return '<button type="button" class="chip" data-festreg="' + esc(r) + '" aria-pressed="' + (r === reg) + '">' + esc(tx.regions[r]) + '</button>';
    }).join('');
    var cards = shown.map(function (id, i) { return renderFestCard(id, tx, i); }).join('');
    return '<section class="sec fest-sec" id="sec-fest">' +
      '<details class="fest-fold" id="festFold"' + (state.festOpen ? ' open' : '') + '>' +
        '<summary class="fest-summary">' +
          '<span class="fest-sum-ico" aria-hidden="true">🎪</span>' +
          '<span class="fest-sum-t"><span class="fest-sum-h" role="heading" aria-level="2">' + esc(tx.title) + '</span>' +
            '<span class="fest-sum-s">' + esc(fmt(tx.count, { n: F.order.length }) + ' · ' + tx.asof) + '</span></span>' +
          '<span class="fest-sum-ar" aria-hidden="true">▾</span>' +
        '</summary>' +
        '<div class="fest-inner">' +
          '<p class="fest-sub">' + esc(tx.sub) + '</p>' +
          '<div class="fest-filter">' +
            '<div class="chips" role="group" aria-label="' + esc(tx.regionLabel) + '">' + chips + '</div>' +
            '<p class="fest-legend">' + esc(fmt(tx.count, { n: shown.length })) + '</p>' +
          '</div>' +
          (shown.length ? '<div class="fest-grid" id="festGrid">' + cards + '</div>' : '<p class="card fest-empty" id="festGrid">' + esc(tx.empty) + '</p>') +
          '<p class="fest-source">' + esc(tx.sourceNote) + '</p>' +
        '</div>' +
      '</details></section>';
  }

  /* ---------- ⭐ 주인장 추천 숙소 (2026-12-23) ---------- */
  function stayMapUrl(q) { return 'https://map.naver.com/p/search/' + encodeURIComponent(q); }
  function renderStayCard(id, tx, idx) {
    var S = D.stays, meta = S.items[id], it = tx.spots[id];
    if (!meta || !it) return '';
    var lb = tx.labels, photo = S.photos && S.photos[id];
    var enlarge = (c().kto && c().kto.labels && c().kto.labels.enlarge) || '';
    var photoHtml = photo
      ? '<button type="button" class="stay-photo" data-card="' + esc(photo) + '" data-card-title="' + esc(it.name) + '">' +
          '<img src="' + esc(photo) + '" alt="' + esc(it.name + ' — ' + it.area) + '" loading="lazy" decoding="async">' +
          '<span class="stay-photo-cap">🔍 ' + esc(enlarge) + '</span></button>'
      : '';
    var src = (meta.src || []).map(function (s) {
      var kind = (lb.src && lb.src[s.k]) || s.k;
      return '<a href="' + esc(s.u) + '" target="_blank" rel="noopener noreferrer">' + esc(kind) + '<span aria-hidden="true">↗</span></a>';
    }).join('');
    var rows = '';
    [['checkin', it.hours], ['rooms', it.rooms], ['parking', it.parking], ['breakfast', it.breakfast], ['amenities', it.amenities]].forEach(function (r) {
      if (!r[1]) return;
      rows += '<div><dt>' + esc(lb[r[0]]) + '</dt><dd>' + esc(r[1]) + '</dd></div>';
    });
    rows += '<div><dt>' + esc(lb.tel) + '</dt><dd><a class="stay-tel" href="tel:' + esc(String(meta.tel).replace(/[^0-9+]/g, '')) + '">' + esc(meta.tel) + '</a></dd></div>';
    var detail = '<p class="stay-why">' + esc(it.why) + '</p>' +
      '<dl class="stay-facts">' + rows + '</dl>' +
      (it.tip ? '<p class="stay-tip"><b>' + esc(lb.tip) + '</b> ' + esc(it.tip) + '</p>' : '') +
      '<div class="stay-addr-row"><span class="stay-addr-lbl">' + esc(lb.addr) + '</span>' +
        '<b class="stay-addr">' + esc(meta.addr) + '</b></div>' +
      '<p class="stay-src"><span>' + esc(lb.source) + '</span> ' + src + '</p>';
    return '<article class="card stay-card cx" id="stay-' + esc(id) + '" data-region="' + esc(meta.region) + '">' +
      photoHtml +
      '<div class="stay-body">' +
        '<div class="stay-top"><span class="stay-badge">' + esc(lb.badge) + '</span>' +
          '<span class="stay-verify">' + esc(lb.verify) + '</span></div>' +
        '<h3 class="stay-name">' + esc(it.name) + '</h3>' +
        '<p class="stay-area">' + esc(it.area) + '</p>' +
        cxStats([[cxShort(it.rooms, 20), lb.rooms, 'v', '🛏️'], [cxShort(it.hours, 20), lb.checkin, 'b', '🕐'], [cxShort(it.parking, 14), lb.parking, 't', '🅿️'], [String(meta.tel || ''), lb.tel, 'g', '📞']]) +
        cxTipBubble('stay', idx) +
        '<a class="btn key stay-map" href="' + esc(stayMapUrl(meta.mapq)) + '" target="_blank" rel="noopener noreferrer">🗺️ ' + esc(lb.map) + '</a>' +
        ((TRIP_STAY_CITY[id] && lb.trip) ? '<a class="btn ghost stay-trip" href="' + esc(tripCityUrl(TRIP_STAY_CITY[id], 'stay_' + id)) + '" target="_blank" rel="sponsored noopener noreferrer"' + affAttrs('tripHotels', 'stay_' + id) + '>🛏️ ' + esc(fmt(lb.trip, { region: (tx.regions && tx.regions[meta.region]) || meta.region })) + '</a>' : '') +
        cxMore('cm-stay-' + id, detail) +
      '</div></article>';
  }
  function renderStays() {
    var S = D.stays, tx = c().stays;
    if (!S || !tx) return '';
    var cards = S.order.map(function (id, i) { return renderStayCard(id, tx, i); }).join('');
    return '<section class="sec stay-sec" id="sec-stays">' +
      '<div class="sec-head"><h2>' + esc(tx.title) + '</h2><p>' + esc(tx.sub) + '</p></div>' +
      '<div class="stay-grid" id="stayGrid">' + cards + '</div>' +
      '<p class="route-note">' + esc(tx.sourceNote) + '</p>' +
      '<p class="fine">' + esc((c().cards && c().cards.disclosure) || '') + '</p></section>';
  }

  function renderSeoul() {
    var tx = c().seoul;
    var cmpStats = tx.cols.map(function (name, i) {
      return [cxFare(tx.rows[1][i]), name, ['b', 'g', 'a'][i % 3], ['⚡', '💰', '🚌'][i % 3], cxShort(tx.rows[0][i], 18)];
    });
    return '<section class="sec" id="sec-seoul">' +
      '<div class="sec-head"><h2>' + esc(tx.title) + '</h2><p>' + esc(tx.sub) + '</p></div>' +
      cxStats(cmpStats, 'cx-stats-lg cx-compare') +
      cmpTable(tx.cols, tx.colTags, tx.rowLabels, tx.rows, ['var(--key)', 'var(--t2)', 'var(--c-exchange)']) +
      cxRecList(tx.quick) +
      hubAffiliate('seoul') +
      '<h3 class="routes-title">' + esc(tx.routesTitle) + '</h3>' +
      '<div class="routes">' + tx.routes.map(function (r) {
        return '<article class="route">' +
          '<div class="route-head"><span class="route-no">' + esc(r.no) + '</span>' +
          '<span class="route-dest">' + esc(r.dest) + '</span></div>' +
          '<div class="route-meta">' +
            '<span><em>' + esc(tx.routeCols[2]) + '</em>' + esc(r.t1) + '</span>' +
            '<span><em>' + esc(tx.routeCols[3]) + '</em>' + esc(r.t2) + '</span>' +
            '<span class="route-fare">' + esc(r.fare) + '</span></div>' +
          '<div class="route-via">' + esc(r.via) + '</div></article>';
      }).join('') + '</div>' +
      '<p class="route-note">' + esc(tx.routeNote) + '</p>' +
      '</section>';
  }

  function renderTransit() {
    var tx = c().transit;
    var ruleParts = String(tx.rule || '').split(/[.;。]\s*/).filter(function (x) { return x && x.indexOf('→') >= 0; });
    return '<section class="sec" id="sec-transit">' +
      '<div class="sec-head"><h2>' + esc(tx.title) + '</h2><p>' + esc(tx.sub) + '</p></div>' +
      '<div class="banner" role="note"><span class="bmark" aria-hidden="true">!</span><span>' + esc(tx.warn) + '</span></div>' +
      cmpTable(tx.cols, tx.colTags, tx.rowLabels, tx.rows, ['var(--key)', 'var(--green)']) +
      cxRecList(ruleParts.length ? ruleParts : [tx.rule], 'cx-recs-transit') +
      '<div class="card break cx"><h3>' + esc(tx.breakTitle) + '</h3>' +
      cxStats([[tx.breakRows[0] || '', '', 'b', '💡']]) +
      cxMore('cm-transit-break', '<ul>' + tx.breakRows.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' +
        '<p class="bnote">' + esc(tx.breakNote) + '</p>') + '</div>' +
      '<div class="card break cx"><h3>' + esc(tx.buyTitle) + '</h3>' +
      cxMore('cm-transit-buy', '<ul class="one">' + tx.buyRows.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>') + '</div>' +
      '</section>';
  }

  function renderEssentials() {
    var tx = c().cards;
    return '<section class="sec" id="sec-essentials">' +
      '<div class="sec-head"><h2>' + esc(tx.title) + '</h2><p>' + esc(tx.sub) + '</p></div>' +
      '<div class="ess-grid">' + tx.items.map(function (it, i) {
        var aslot = TRIP_PAGES[it.key] ? 'ess_' + it.key : 'metro_ess';
        return '<article class="ess">' +
          '<div class="ess-top"><span class="ess-tag">' + esc(it.tag) + '</span>' +
          '<span class="ess-badge">' + esc(tx.badge) + '</span></div>' +
          '<h3>' + esc(it.title) + '</h3><p>' + esc(it.text) + '</p>' +
          cxTipBubble('ess', i) +
          '<a class="btn key" href="' + esc(affUrl(it.key, aslot)) + '" target="_blank" rel="sponsored noopener noreferrer"' + affAttrs(it.key, aslot) + '>' + esc(it.cta) + '</a></article>';
      }).join('') + '</div>' +
      '<p class="fine">' + esc(tx.disclosure) + '</p>' +
      '</section>';
  }

  function paneIcn(tab) {
    if (tab === 'arrival') return renderAirportFlow() + renderTaxi() + renderVideos() + renderChecklist() + renderMapSection() + renderAirportPhotos('icn');
    if (tab === 'seoul') return seoulPaneBody();
    if (tab === 'transit') return renderTransitWalk() + renderRail() + renderBus() + renderFerry();
    if (tab === 'metro') return renderSubway() + renderTransit() + renderEssentials();
    return '';
  }

  /* 🏙️ Seoul ↔ 🍊 Jeju switch at the top of the 서울·제주 tab, whatever airport was showing.
     Linked with the ⭐외국인 인기 명소 region filter through state.ktoRegion (see setKtoRegion). */
  var KTO_AREA_REGIONS = ['seoul', 'jeju'];
  function areaOfKtoRegion(reg) { return reg === 'jeju' ? 'jeju' : 'seoul'; }
  function ktoAreaActive() { return KTO_AREA_REGIONS.indexOf(state.ktoRegion) >= 0 ? state.ktoRegion : ''; }
  function setKtoRegion(reg, resetCat) {
    if (KTO_REGIONS.indexOf(reg) < 0) return false;
    var changed = false;
    if (state.ktoRegion !== reg) { state.ktoRegion = reg; ssSet(SESSION.ktoregion, reg); changed = true; }
    var area = areaOfKtoRegion(reg);
    if (state.seoulArea !== area) { state.seoulArea = area; ssSet(SESSION.seoularea, area); changed = true; }
    if (resetCat && state.ktoCat !== 'all') { state.ktoCat = 'all'; ssSet(SESSION.ktocat, 'all'); changed = true; }
    return changed;
  }
  function renderSeoulAreaSwitch() {
    var tx = c().seoulArea || {};
    /* 서울/제주 highlight only while that exact region is chosen; 전체·경기·인천·강원… leave both neutral */
    var cur = ktoAreaActive();
    var opts = [['seoul', '🏙️', tx.seoul || 'Seoul'], ['jeju', '🍊', tx.jeju || 'Jeju']];
    return '<nav class="area-seg' + (cur ? '' : ' area-seg-neutral') + '" id="seoulArea" role="group" aria-label="' + esc(tx.aria || 'Seoul / Jeju') + '" data-area="' + (cur || 'none') + '">' +
      opts.map(function (o) {
        var on = cur === o[0];
        return '<button type="button" class="area-btn' + (on ? ' on' : '') + '" data-seoularea="' + o[0] + '" aria-pressed="' + on + '">' +
          '<span class="area-emoji" aria-hidden="true">' + o[1] + '</span><span>' + esc(o[2]) + '</span></button>';
      }).join('') + '</nav>';
  }
  function seoulPaneBody() {
    var sw = renderSeoulAreaSwitch();
    /* 제주 view carries the ⭐외국인 인기 명소 section too, filtered to 제주 by the linked switch */
    if (state.seoulArea === 'jeju') return sw + renderFestivals() + renderKto() + renderJejuSpots() + renderJejuSubmarine() + renderJejuCourses();
    if (state.airport === 'gmp') {
      var note = (c().gmp || {}).note || {};
      return sw + renderFestivals() + (note.seoul ? '<p class="card gmp-lead" id="gmpNote">' + esc(note.seoul) + '</p>' : '') + renderKto() + renderOnsen() + renderStays() + renderHubNav() + renderHubs();
    }
    return sw + renderFestivals() + renderKto() + renderOnsen() + renderStays() + renderHubNav() + renderSeoul() + renderHubs();
  }

  function renderOtherHero(key) {
    var tx = c()[key];
    return '<section class="hero solo">' +
      '<div class="hero-text">' +
        '<p class="hero-kicker">' + esc(tx.kicker) + '</p>' +
        '<h1><span>' + esc(tx.h1) + '</span><span class="h1b">' + esc(tx.h1b) + '</span></h1>' +
        heroChipsHtml(tx.stats) + heroFoldHtml(tx.lead, tx.stats, tx.soon ? '<p class="soon-pill">' + esc(tx.soon) + '</p>' : '') +
      '</div></section>';
  }

  function renderOtherBody(key) {
    var tx = c()[key];
    var out = (key === 'gmp' ? renderAirportFlow() + renderTaxi() : '') + renderAirportPhotos(key);
    if (key === 'gmp') {
      /* arrival-first order: 입국·수하물 → 유심·환전·교통카드 → 공항 시설 → 서울 시내로 → 터미널 사이 → 버스·택시 → 인천↔김포
         (ids keep the data index so the search index / transit cards still address gmpSec0..3) */
      var gmpOrder = [4, 5, 6, 0, 1, 2, 3].filter(function (i) { return !!tx.sections[i]; });
      out += gmpOrder.map(function (si) {
        var s = tx.sections[si];
        return '<section class="sec" id="gmpSec' + si + '"><div class="sec-head"><h2>' + esc(s.title) + '</h2></div>' +
          cxKvCard(s.rows, 'cm-kv-gmp-' + si) + '</section>';
      }).join('');
    } else {
      out += '<section class="sec"><div class="sec-head"><h2>' + esc(tx.gatesTitle) + '</h2></div>' +
        '<div class="gates">' + tx.gates.map(function (g, gi) { return cxGate(g, tx.gateWord, 'cm-gate-' + key + '-' + gi); }).join('') + '</div></section>';
      out += '<section class="sec"><div class="sec-head"><h2>' + esc(tx.goodTitle) + '</h2></div>' +
        cxList(tx.good, false, 'cm-good-' + key) + '</section>';
      if (tx.verifyTitle && tx.verifyList && tx.verifyList.length) {
        out += '<section class="sec"><div class="sec-head"><h2>' + esc(tx.verifyTitle) + '</h2></div>' +
          cxList(tx.verifyList, true, 'cm-verify-' + key) + '</section>';
      }
    }
    if (tx.soonTitle && tx.soonList && tx.soonList.length) {
      out += '<section class="sec"><div class="sec-head"><h2>' + esc(tx.soonTitle) + '</h2></div>' +
        cxList(tx.soonList, true, 'cm-soon-' + key) + '</section>';
    }
    return out;
  }

  /* ---------- Jeju guide (CJU) — separate from the Seoul guide ---------- */
  function jejuArt() {
    return '<svg class="jeju-svg" viewBox="0 0 360 200" aria-hidden="true" focusable="false">' +
      '<circle cx="284" cy="50" r="24" fill="#FFD98A" opacity=".92"/>' +
      '<path d="M-4 190 Q60 130 112 150 Q146 96 184 118 Q222 58 266 118 Q318 100 364 162 L364 204 L-4 204 Z" fill="#0A7C86" opacity=".55"/>' +
      '<path d="M108 184 Q158 106 196 138 Q242 86 316 184 Z" fill="#073B63" opacity=".62"/>' +
      '<path d="M150 152 Q196 120 240 152" fill="none" stroke="#BFEAF2" stroke-width="4" stroke-linecap="round" opacity=".6"/>' +
      '<path d="M-4 186 Q80 168 170 184 T364 180" fill="none" stroke="#A9DCEB" stroke-width="3" opacity=".75"/>' +
      '<path d="M-4 198 Q90 182 180 196 T364 192" fill="none" stroke="#A9DCEB" stroke-width="2.5" opacity=".5"/>' +
      '<circle cx="72" cy="132" r="4" fill="#FFE2A3"/><circle cx="300" cy="142" r="4" fill="#FFE2A3"/>' +
      '</svg>';
  }

  function jejuExploreSpot(id) {
    var ex = (D.jeju && D.jeju.explore && D.jeju.explore[id]) || null;
    var tx = c().jeju.spots.explore;
    if (!ex || !tx) return '';
    var rows = [['maps', ex.maps, tx.maps], ['youtube', ex.youtube, tx.youtube], ['instagram', ex.tag, tx.instagram]].filter(function (r) { return !!r[1]; });
    if (!rows.length) return '';
    return '<div class="hub-explore"><div class="hub-explore-t">' + esc(tx.title) + '</div><div class="hub-explore-links">' +
      rows.map(function (r) {
        return '<a class="hub-link" href="' + esc(hubLink(r[0], r[1])) + '" target="_blank" rel="noopener noreferrer">' + esc(r[2]) + '<span class="hub-link-ar" aria-hidden="true">↗</span></a>';
      }).join('') + '</div></div>';
  }

  function renderJejuHero() {
    var tx = c().jeju, h = tx.hero;
    return '<section class="hero jeju-hero">' +
      '<div class="hero-text">' +
        '<p class="hero-kicker">' + esc(h.kicker) + '</p>' +
        '<h1><span>' + esc(h.h1a) + '</span><span class="h1b">' + esc(h.h1b) + '</span></h1>' +
        heroChipsHtml(h.stats) + heroFoldHtml(h.lead, h.stats) +
      '</div>' +
      '<div class="hero-map jeju-art" aria-hidden="true">' + jejuArt() + '</div>' +
      '</section>';
  }

  function renderJejuSpots() {
    var tx = c().jeju.spots;
    var ids = JEJU_ORDER;
    var sel = tx.items[state.spot] ? state.spot : ids[0];
    var item = tx.items[sel];
    var picker = '<div class="jspots" role="group" aria-label="' + esc(tx.navLabel) + '">' + ids.map(function (id) {
      var it = tx.items[id], on = id === sel;
      return '<button type="button" class="jspot-btn" data-spot="' + esc(id) + '" aria-pressed="' + on + '">' +
        '<span class="jspot-area">' + esc(it.area) + '</span>' +
        '<span class="jspot-name">' + esc(it.name) + '</span>' +
        '<span class="jspot-line">' + esc(it.line) + '</span></button>';
    }).join('') + '</div>';
    var rArr = item.routes || [];
    var badges = cxRouteBadges(rArr);
    var notes = [];
    var routesHtml = rArr.map(function (r, ri) {
      if (r.note) notes.push('<li><b>' + esc(r.label) + '</b> ' + esc(r.note) + '</li>');
      return '<article class="hroute cx-route">' +
        '<div class="hroute-head"><span class="hroute-mode">' + esc(r.label) + '</span>' + (badges[ri] || '') + '</div>' +
        cxStats([[cxShort(r.fare, 24), '', 'g', '💰'], [cxShort(r.time, 30), '', 'b', '⏱']]) +
        (r.where ? '<div class="hroute-where">📍 ' + esc(r.where) + '</div>' : '') +
        '</article>';
    }).join('');
    var detail =
      (item.notice ? '<div class="banner hub-notice" role="note"><span class="bmark" aria-hidden="true">!</span><span>' + esc(item.notice) + '</span></div>' : '') +
      '<div class="hroutes">' + routesHtml + '</div>' +
      (notes.length ? '<ul class="cx-notes">' + notes.join('') + '</ul>' : '') +
      jejuExploreSpot(sel);
    var tagPills = String(item.tag || '').split(/\s+·\s+/).map(function (t, i) {
      return [t, '', ['b', 'g', 'a'][i % 3], ['🕒', '🎫', '📅'][i % 3]];
    });
    return '<section class="sec" id="sec-jeju-spots">' +
      '<div class="sec-head"><h2>' + esc(tx.title) + '</h2><p>' + esc(tx.sub) + '</p></div>' +
      picker +
      '<article class="card hub-card jspot-card cx" id="jspotDetail">' +
        '<div class="hub-head"><h3>' + esc(item.name) + '</h3><span class="hub-tag">' + esc(item.line) + '</span></div>' +
        '<p class="jspot-area-line">' + esc(item.area) + '</p>' +
        cxStats(tagPills) +
        photoGallery(D.jeju.photos && D.jeju.photos[sel], item.photos, 'two-up spot-gallery') +
        '<p class="hub-lead">' + esc(item.lead) + '</p>' +
        cxTipBubble('jeju', ids.indexOf(sel)) +
        cxMore('cm-jspot-' + sel, detail) +
      '</article>' +
      '<p class="route-note">' + esc(tx.sourceNote) + '</p>' +
      '</section>';
  }

  function renderJejuTransport() {
    var tx = c().jeju.transport;
    var gateWord = (c().cju && c().cju.gateWord) || 'GATE';
    var gates = tx.gates.map(function (g, gi) { return cxGate(g, gateWord, 'cm-jgate-' + gi); }).join('');
    var areas = tx.areas.map(function (a, ai) {
      return '<article class="jarea" id="jarea' + ai + '">' +
        '<div class="jarea-head"><h4>' + esc(a.dest) + '</h4><span class="jarea-fare">' + esc(a.fare) + '</span></div>' +
        '<div class="jarea-mode">' + esc(a.mode) + '</div>' +
        '<div class="jarea-time">' + esc(a.time) + '</div>' +
        '<div class="jarea-where">' + esc(a.where) + '</div></article>';
    }).join('');
    var notes = tx.notes.map(function (n, ni) {
      return '<article class="card jnote"><h4>' + esc(n.title) + '</h4>' +
        cxMore('cm-jnote-' + ni, '<ul>' + n.rows.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>') + '</article>';
    }).join('');
    return '<section class="sec" id="sec-jeju-transport">' +
      '<div class="sec-head"><h2>' + esc(tx.title) + '</h2><p>' + esc(tx.sub) + '</p></div>' +
      '<h3 class="jsub">' + esc(tx.gatesTitle) + '</h3><p class="jsub-p">' + esc(tx.gatesSub) + '</p>' +
      '<div class="gates">' + gates + '</div>' +
      '<h3 class="jsub">' + esc(tx.areasTitle) + '</h3><p class="jsub-p">' + esc(tx.areasSub) + '</p>' +
      '<div class="card jareas">' + areas + '</div>' +
      '<h3 class="jsub">' + esc(tx.notesTitle) + '</h3>' +
      '<div class="jnotes">' + notes + '</div>' +
      '<p class="route-note">' + esc(tx.sourceNote) + '</p>' +
      '</section>';
  }

  /* ---------- 🤿 제주 잠수함 코스 4곳 (2026-12-28) ---------- */
  function jejuSubKlook(meta) {
    if (!meta || !meta.klook) return '';
    var LOC = { ko: 'ko', en: 'en-US', ja: 'ja', zh: 'zh-CN', fr: 'fr', th: 'en-US', vi: 'vi', de: 'de', it: 'en-US', ru: 'ru' };
    var loc = LOC[state.lang] || 'en-US';
    return 'https://www.klook.com/' + loc + '/activity/' + encodeURIComponent(meta.klook.id) + '-' + meta.klook.slug + '/?aid=149129';
  }
  function renderJejuSubmarine() {
    var S = D.submarine, tx = c().submarine;
    if (!S || !tx || !tx.items) return '';
    var lb = tx.labels;
    var cards = S.order.map(function (id, i) {
      var it = tx.items[id], m = S.items[id];
      if (!it || !m) return '';
      var typeTxt = m.type === 'semi' ? lb.semi : lb.full;
      var rating = fmt(lb.rating, { score: Number(m.score).toFixed(2), count: String(m.reviews).replace(/\B(?=(\d{3})+(?!\d))/g, ',') });
      var mapUrl = 'https://map.naver.com/p/search/' + encodeURIComponent(m.mapq || it.name);
      var placeUrl = 'https://m.place.naver.com/place/' + m.naverId + '/home';
      var klookUrl = jejuSubKlook(m);
      var googleUrl = 'https://www.google.com/maps/search/?api=1&query=' + m.glat + ',' + m.glng;
      var links = '<a class="sub-link" href="' + esc(placeUrl) + '" target="_blank" rel="noopener noreferrer">📍 ' + esc(lb.naverPlace) + '<span class="hub-link-ar" aria-hidden="true">↗</span></a>' +
        (m.guide ? '<a class="sub-link" href="' + esc(m.guide) + '" target="_blank" rel="noopener noreferrer">🔗 ' + esc(lb.guide) + '<span class="hub-link-ar" aria-hidden="true">↗</span></a>' : '') +
        (klookUrl ? '<a class="sub-link" href="' + esc(affTag(klookUrl, 'jeju_sub_' + id)) + '" target="_blank" rel="sponsored noopener noreferrer" data-aff-slot="jeju_sub_' + esc(id) + '">🎫 ' + esc(lb.klook) + '<span class="hub-link-ar" aria-hidden="true">↗</span></a>' : '') +
        '<a class="sub-link" href="' + esc(googleUrl) + '" target="_blank" rel="noopener noreferrer">🗺️ ' + esc(lb.google) + '<span class="hub-link-ar" aria-hidden="true">↗</span></a>';
      var rows = '';
      [['course', it.course], ['span', it.span], ['hours', it.hours], ['fee', it.fee], ['tip', it.tip]].forEach(function (r) {
        if (r[1]) rows += '<div><dt>' + esc(lb[r[0]]) + '</dt><dd>' + esc(r[1]) + '</dd></div>';
      });
      rows += '<div><dt>' + esc(lb.tel) + '</dt><dd><a class="onsen-tel" href="tel:' + esc(String(m.tel).replace(/[^0-9+]/g, '')) + '">' + esc(m.tel) + '</a></dd></div>';
      rows += '<div><dt>' + esc(lb.addr) + '</dt><dd>' + esc(it.addr) + '</dd></div>';
      var detail = '<dl class="onsen-facts jsub-facts">' + rows + '</dl><div class="sub-links">' + links + '</div>';
      return '<article class="card onsen-card jsub-card cx" id="jejuSub-' + esc(id) + '" data-sub="' + esc(m.type) + '">' +
        '<div class="onsen-body">' +
          '<div class="onsen-top"><span class="onsen-region">' + (m.type === 'semi' ? '🤿 ' : '🛥️ ') + esc(typeTxt) + '</span><span class="onsen-verify">' + esc(rating) + '</span></div>' +
          '<h3 class="onsen-name">' + esc(it.name) + '</h3>' +
          '<p class="onsen-area">' + esc(it.area) + '</p>' +
          '<p class="onsen-why">' + esc(it.lead) + '</p>' +
          cxStats([[it.span, lb.span, 'b', '⏱'], [cxShort(it.hours, 22), lb.hours, 'v', '🕒'], [cxShort(it.fee, 22), lb.fee, 'g', '🎫']]) +
          '<a class="btn key onsen-map" href="' + esc(mapUrl) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(fmt(lb.mapAria, { name: it.name })) + '">🗺️ ' + esc(lb.naverMap) + '</a>' +
          cxMore('cm-jsub-' + id, detail) +
        '</div></article>';
    }).join('');
    return '<section class="sec jsub-sec" id="sec-jeju-submarine">' +
      '<div class="sec-head"><h2>' + esc(tx.title) + '</h2><p>' + esc(tx.sub) + '</p></div>' +
      '<div class="onsen-grid jsub-grid" id="jsubGrid">' + cards + '</div>' +
      '<p class="route-note">' + esc(tx.note) + '</p></section>';
  }

  function renderJejuCourses() {
    var tx = c().jeju.courses;
    return '<section class="sec" id="sec-jeju-course">' +
      '<div class="sec-head"><h2>' + esc(tx.title) + '</h2><p>' + esc(tx.sub) + '</p></div>' +
      '<div class="jcourses">' + tx.items.map(function (it, ci) {
        var meta = String(it.meta || '').split(/\s+·\s+/).map(function (t, i) { return [t, '', i ? 'b' : 'v', i ? '🚌' : '📅']; });
        var steps = String(it.body || '').split(/\s*(?:→|->)\s*/).filter(function (x) { return x; });
        return '<article class="card jcourse cx" id="jejuCourse' + ci + '"><h3>' + esc(it.title) + '</h3>' +
          cxStats(meta) +
          '<ol class="cx-path">' + steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
          (it.tip ? '<div class="cx-tip"><span class="cx-tip-av" aria-hidden="true">' + WALKER_SVG + '</span><span class="cx-tip-b"><span class="cx-tip-k">' + esc(cxT().tipTag) + '</span>' + esc(it.tip) + '</span></div>' : '') +
          '</article>';
      }).join('') + '</div></section>';
  }

  function renderJejuExtras() {
    var tx = c().jeju.essentials;
    return '<section class="sec" id="sec-jeju-extras">' +
      '<div class="sec-head"><h2>' + esc(tx.title) + '</h2><p>' + esc(tx.sub) + '</p></div>' +
      '<div class="ess-grid"><article class="ess">' +
        '<div class="ess-top"><span class="ess-tag">' + esc(tx.tag) + '</span><span class="ess-badge">' + esc(tx.badge) + '</span></div>' +
        '<h3>' + esc(tx.itemTitle) + '</h3><p>' + esc(tx.itemText) + '</p>' +
        '<a class="btn key" href="' + esc(affUrl('esim', 'arrival_jeju')) + '" target="_blank" rel="sponsored noopener noreferrer"' + affAttrs('esim', 'arrival_jeju') + '>' + esc(tx.cta) + '</a></article></div>' +
      '<p class="fine">' + esc(tx.disclosure) + '</p></section>';
  }

  function paneCju(tab) {
    /* the Jeju airport arrival pane carries the Jeju places + day courses too, so choosing Jeju Airport never loses them */
    if (tab === 'arrival') return renderWalk() + renderTaxi() + renderAirportSections('cju') + renderJejuSpots() + renderJejuSubmarine() + renderJejuCourses() + renderAirportPhotos('cju') + renderJejuTransport() + renderJejuExtras();
    if (tab === 'seoul') return seoulPaneBody();
    if (tab === 'transit') return renderTransitWalk() + renderJejuAirportQuick() + renderFerry();
    if (tab === 'metro') return renderTransit() + renderEssentials();
    return '';
  }

  function renderPhotoCredits() {
    /* rail-seoul-1 / rail-busan-1 photos were retired with the old station cards (2026-12-24 transit walkthrough) */
    var pc = (D.photoCredits || []).filter(function (p) { return p && p.slot !== 'rail-seoul-1' && p.slot !== 'rail-busan-1'; });
    if (!pc.length) return '';
    var tx = c().photoCredits || {};
    return '<details class="foot-src foot-credits"><summary>' + esc(tx.title || 'Photo credits') + '</summary>' +
      '<p class="credit-note">' + esc(tx.note || '') + '</p><ul>' + pc.map(function (p) {
        var label = p.slot + ' — ' + p.author + ' · ' + p.license;
        return '<li>' + (p.url ? '<a href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(label) + '</a>' : esc(label)) + '</li>';
      }).join('') + '</ul></details>';
  }

  /* ---------- 💝 support (donate): Toss Bank account copy ---------- */
  var SUPPORT_ACCT = '1000-4012-1746';
  var SUPPORT_TEXT = {"ko": {"title": "도움이 됐다면 후원해 주세요", "lede": "K트립 가이드는 광고 없이 무료로 운영됩니다. 작은 후원이 사이트를 이어 가는 데 큰 힘이 됩니다.", "kr": "국내 후원 · 토스뱅크 계좌번호 복사", "krSub": "토스뱅크 1000-4012-1746 · 예금주 손진욱", "copied": "계좌번호가 복사됐어요 — 1000-4012-1746", "fail": "복사가 안 되면 계좌번호 1000-4012-1746을 직접 입력해 주세요."}, "en": {"title": "If this guide helped you, please support us", "lede": "K-Trip Guide is free and ad-free. A small donation helps us keep this guide going.", "kr": "Support us · Copy Toss Bank account number", "krSub": "Toss Bank 1000-4012-1746 · Account holder: Son Jinwook", "copied": "Account number copied — 1000-4012-1746", "fail": "Copy failed — please enter the account number 1000-4012-1746 manually."}, "ja": {"title": "お役に立てたなら、ぜひ応援してください", "lede": "Kトリップガイドは広告なしで無料運営しています。小さなご支援がガイドを続ける大きな力になります。", "kr": "応援する · トスバンク口座番号をコピー", "krSub": "トスバンク 1000-4012-1746 · 名義：ソン・ジヌク", "copied": "口座番号をコピーしました — 1000-4012-1746", "fail": "コピーできない場合は口座番号 1000-4012-1746 を直接入力してください。"}, "zh": {"title": "如果这份指南帮到了你，欢迎支持我们", "lede": "K-Trip Guide 无广告、免费运营。小小的支持是我们继续制作这份指南的动力。", "kr": "支持我们 · 复制 Toss Bank 账号", "krSub": "Toss Bank 1000-4012-1746 · 户名：Son Jinwook", "copied": "已复制账号 — 1000-4012-1746", "fail": "复制失败时，请手动输入账号 1000-4012-1746。"}, "fr": {"title": "Si ce guide vous a aidé, soutenez-nous", "lede": "K-Trip Guide est gratuit et sans publicité. Un petit don nous aide à faire vivre ce guide.", "kr": "Nous soutenir · Copier le numéro de compte Toss Bank", "krSub": "Toss Bank 1000-4012-1746 · Titulaire : Son Jinwook", "copied": "Numéro de compte copié — 1000-4012-1746", "fail": "Échec de la copie — saisissez le numéro de compte 1000-4012-1746."}, "th": {"title": "หากคู่มือนี้เป็นประโยชน์ โปรดสนับสนุนเรา", "lede": "K-Trip Guide ใช้งานฟรีและไม่มีโฆษณา การสนับสนุนเล็ก ๆ น้อย ๆ ช่วยให้เราดูแลคู่มือนี้ต่อไปได้", "kr": "สนับสนุนเรา · คัดลอกเลขบัญชี Toss Bank", "krSub": "Toss Bank 1000-4012-1746 · ชื่อบัญชี: Son Jinwook", "copied": "คัดลอกเลขบัญชีแล้ว — 1000-4012-1746", "fail": "หากคัดลอกไม่สำเร็จ กรุณาพิมพ์เลขบัญชี 1000-4012-1746 ด้วยตนเอง"}, "vi": {"title": "Nếu hướng dẫn này hữu ích, hãy ủng hộ chúng tôi", "lede": "K-Trip Guide miễn phí và không có quảng cáo. Một khoản ủng hộ nhỏ giúp chúng tôi duy trì hướng dẫn này.", "kr": "Ủng hộ chúng tôi · Sao chép số tài khoản Toss Bank", "krSub": "Toss Bank 1000-4012-1746 · Chủ tài khoản: Son Jinwook", "copied": "Đã sao chép số tài khoản — 1000-4012-1746", "fail": "Nếu không sao chép được, vui lòng nhập số tài khoản 1000-4012-1746."}, "de": {"title": "Wenn dir dieser Guide geholfen hat, unterstütze uns", "lede": "K-Trip Guide ist kostenlos und werbefrei. Eine kleine Spende hilft uns, diesen Guide weiterzuführen.", "kr": "Uns unterstützen · Toss-Bank-Kontonummer kopieren", "krSub": "Toss Bank 1000-4012-1746 · Kontoinhaber: Son Jinwook", "copied": "Kontonummer kopiert — 1000-4012-1746", "fail": "Kopieren fehlgeschlagen – bitte die Kontonummer 1000-4012-1746 manuell eingeben."}, "it": {"title": "Se questa guida ti è stata utile, sostienici", "lede": "K-Trip Guide è gratuita e senza pubblicità. Una piccola donazione ci aiuta a portarla avanti.", "kr": "Sostienici · Copia il numero di conto Toss Bank", "krSub": "Toss Bank 1000-4012-1746 · Intestatario: Son Jinwook", "copied": "Numero di conto copiato — 1000-4012-1746", "fail": "Copia non riuscita: inserisci manualmente il numero di conto 1000-4012-1746."}, "ru": {"title": "Если этот гид вам помог, поддержите нас", "lede": "K-Trip Guide работает бесплатно и без рекламы. Небольшая поддержка помогает нам развивать этот гид.", "kr": "Поддержать нас · Скопировать номер счёта Toss Bank", "krSub": "Toss Bank 1000-4012-1746 · Владелец: Son Jinwook", "copied": "Номер счёта скопирован — 1000-4012-1746", "fail": "Не удалось скопировать — введите номер счёта 1000-4012-1746 вручную."}};
  var supportStatusTimer = null;
  function supportTx() { return SUPPORT_TEXT[state.lang] || SUPPORT_TEXT.en; }
  function renderSupport() {
    var s = supportTx();
    return '<section class="support" id="support" aria-labelledby="supportTitle">' +
      '<p class="support-title" id="supportTitle">💝 ' + esc(s.title) + '</p>' +
      '<p class="support-lede" id="supportLede">' + esc(s.lede) + '</p>' +
      '<div class="support-btns">' +
        '<button type="button" class="support-btn support-btn-kr" id="supportCopy" data-act="support-copy" data-acct="' + SUPPORT_ACCT + '" aria-label="' + esc(s.kr + ' — ' + s.krSub) + '">' +
          '<span class="support-ico" aria-hidden="true">🏦</span>' +
          '<span class="support-txt"><span class="support-main" id="supportKr">' + esc(s.kr) + '</span>' +
          '<span class="support-sub" id="supportKrSub">' + esc(s.krSub) + '</span></span></button>' +
      '</div>' +
      '<p class="support-status" id="supportStatus" role="status" aria-live="polite" hidden></p>' +
    '</section>';
  }
  function supportShowStatus(msg) {
    var el = document.getElementById('supportStatus');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    if (supportStatusTimer) clearTimeout(supportStatusTimer);
    supportStatusTimer = setTimeout(function () { el.hidden = true; }, 4200);
  }
  function supportLegacyCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '-1000px'; ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus(); ta.select(); ta.setSelectionRange(0, text.length);
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return !!ok;
    } catch (e) { return false; }
  }
  function copySupportAcct() {
    var s = supportTx();
    function done(ok) {
      supportShowStatus(ok ? ('✓ ' + s.copied) : s.fail);
      showToast(ok ? s.copied : s.fail);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(SUPPORT_ACCT).then(function () { done(true); }, function () { done(supportLegacyCopy(SUPPORT_ACCT)); });
    } else { done(supportLegacyCopy(SUPPORT_ACCT)); }
  }

  function renderFooter() {
    var tx = c().footer, sh = c().share || {};
    return renderSupport() + '<div class="foot-brand">' + esc((c().brandName || 'K-Trip Guide') + ' — ' + c().brandSub) + '</div>' +
      '<p class="foot-verified">' + esc(tx.verified) + '</p>' +
      '<div class="share-row">' +
        '<button type="button" class="btn share-btn key" data-act="share-copy">' + esc(sh.copy || 'Copy link') + '</button>' +
        '<button type="button" class="btn share-btn ghost" data-act="share-native">' + esc(sh.native || 'Share') + '</button>' +
        '<button type="button" class="btn share-btn ghost" data-act="share-qr">' + esc(sh.qr || 'QR code') + '</button>' +
        '<button type="button" class="btn share-btn ghost" data-act="install-open">📱 ' + esc(installTx().btn) + '</button>' +
      '</div>' +
      renderFootSisters() +
      '<details class="foot-src"><summary>' + esc(tx.sourcesTitle) + '</summary><ul>' +
      D.sources.map(function (s) {
        return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.name) + '</a></li>';
      }).join('') + '</ul></details>' +
      renderPhotoCredits() +
      '<p class="foot-fine">' + esc(tx.disclosure) + '</p>' +
      '<p class="foot-fine">' + esc(tx.preview) + '</p>' +
      (function () {
        var ct = c().contact;
        if (!ct) return '';
        return '<div class="foot-contact" id="footContact">' +
          '<p class="foot-contact-t">' + esc(ct.title) + '</p>' +
          '<p class="foot-contact-n">' + esc(ct.note) + '</p>' +
          '<p class="foot-contact-l"><span class="fc-lbl">' + esc(ct.phone) + '</span>' +
            '<a href="tel:+821033336147">010-3333-6147 · +82 10-3333-6147</a></p>' +
          '<p class="foot-contact-l"><span class="fc-lbl">' + esc(ct.mail) + '</span>' +
            '<a href="mailto:skoinm99@gmail.com">skoinm99@gmail.com</a></p>' +
          '</div>';
      })();
  }

  /* keep the player (time, playing state) alive across a re-render of unrelated sections */
  function capturePlayer() {
    var a = document.getElementById('kagAudio');
    if (!a) return null;
    return { vid: a.getAttribute('data-vid'), t: a.currentTime || 0, playing: !a.paused && !a.ended };
  }
  function setPlayIcon() {
    var btn = document.getElementById('kagPlay');
    if (!btn) return;
    var ui = c().videos;
    var playing = !!state.vplaying;
    btn.setAttribute('aria-label', playing ? ui.pauseAria : ui.playAria);
    btn.innerHTML = '<span aria-hidden="true">' + (playing ? '❚❚' : '▶') + '</span>';
    btn.classList.toggle('playing', playing);
  }
  function updatePlayerUI(t) {
    var a = document.getElementById('kagAudio');
    if (!a) return;
    var vid = a.getAttribute('data-vid'), video = null;
    for (var i = 0; i < D.videos.items.length; i++) if (D.videos.items[i].id === vid) video = D.videos.items[i];
    if (!video) return;
    var total = video.total || 1;
    var tt = Math.max(0, Math.min(t || 0, total));
    var idx = sceneIndexAt(video, tt);
    var img = document.getElementById('kagSlide');
    if (img && img.getAttribute('data-scene') !== String(idx)) {
      img.setAttribute('data-scene', String(idx));
      img.src = video.slides[idx];
      var vlang = D.copy[state.vlang] ? state.vlang : state.lang;
      img.alt = fmt(D.copy[vlang].videos.sceneOf, { n: idx + 1, total: (video.slides || []).length });
      var sc = document.getElementById('kagScene');
      if (sc) sc.textContent = (idx + 1) + ' / ' + (video.slides || []).length;
    }
    var pr = document.getElementById('kagProg');
    if (pr) pr.style.width = Math.round((tt / total) * 100) + '%';
    var tm = document.getElementById('kagTime');
    if (tm) tm.textContent = mmss(tt) + ' / ' + mmss(total);
  }
  function bindPlayer() {
    var a = document.getElementById('kagAudio');
    if (!a) { state.vplaying = false; state.vt = 0; return; }
    setPlayIcon();
    updatePlayerUI(state.vt || 0);
    var apply = function () {
      if (a !== document.getElementById('kagAudio')) return;
      if (state.vt > 0) { try { a.currentTime = state.vt; } catch (e) { /* metadata not ready */ } }
      updatePlayerUI(a.currentTime || state.vt || 0);
      if (state.vplaying) {
        var p = a.play();
        if (p && p.catch) p.catch(function () { state.vplaying = false; setPlayIcon(); });
      }
    };
    if (a.readyState >= 1) apply(); else a.addEventListener('loadedmetadata', apply, { once: true });
    a.addEventListener('timeupdate', function () {
      if (a !== document.getElementById('kagAudio')) return;
      state.vt = a.currentTime || 0;
      updatePlayerUI(state.vt);
    });
    a.addEventListener('play', function () {
      if (a !== document.getElementById('kagAudio')) return;
      state.vplaying = true; setPlayIcon();
    });
    a.addEventListener('pause', function () {
      if (a !== document.getElementById('kagAudio')) return;
      state.vplaying = false; setPlayIcon();
    });
    a.addEventListener('ended', function () {
      if (a !== document.getElementById('kagAudio')) return;
      state.vplaying = false; state.vt = 0; setPlayIcon(); updatePlayerUI(0);
    });
  }

  /* ---------- 3D flow illustrations: walking character + facility spots ---------- */
  var FLOW_IMG = { airport: 'assets/flow-airport.jpg', seoul: 'assets/flow-seoul-station.jpg', busan: 'assets/flow-busan-station.jpg' };
  var FLOW_ASPECT = { airport: 675 / 1200, seoul: 750 / 1000, busan: 750 / 1000 };
  var FLOW_IC = { arrival: '🛬', exchange: '💱', sim: '📱', store: '🏪', restroom: '🚻', pharmacy: '💊', escalator: '↕️', arex: '🚆', bus: '🚌',
                  concourse: '🏛️', ticket: '🎫', ktx: '🚄', subway: '🚇', platform: '🚄', hall: '🏛️' };
  function flowData(key) { return (D.flowMap || {})[key] || null; }
  function flowUi() { return (c().flow || {}).ui || {}; }
  function flowSpotName(key, id) { return (((c().flow || {}).spots || {})[key] || {})[id] || id; }
  function flowSpot(key, id) {
    var fm = flowData(key); if (!fm) return null;
    for (var i = 0; i < fm.spots.length; i++) if (fm.spots[i].id === id) return fm.spots[i];
    return null;
  }
  function flowPath(key, spotId) {
    var fm = flowData(key); if (!fm) return [[0, 0]];
    var sp = flowSpot(key, spotId), st = flowSpot(key, fm.start) || fm.spots[0];
    if (!sp) return [[st.x, st.y]];
    return [[st.x, st.y]].concat(sp.via || []).concat([[sp.x, sp.y]]);
  }
  function flowStepOf(key, spotId) {
    var fm = flowData(key); if (!fm) return null;
    var n;
    for (n in fm.steps) if (fm.steps[n] === spotId) return n;
    for (n in (fm.stepGroup || {})) if ((fm.stepGroup[n] || []).indexOf(spotId) >= 0) return n;
    return null;
  }

  /* ---------- 3D flow illustrations: walking character + facility spots ----------
     Page (#sec-flow, station cards) is a clean preview card. Every tap opens the zoomed
     simulation modal (#flowmodal): the character always walks from the map's start spot
     (1F arrival hall / station concourse / platform), the camera follows it at ~2x, the
     HUD names the place it is passing, and the airport carousel stays frozen meanwhile. */
  function flowTouched() { flowTouchAt = Date.now(); }
  function flowRoots(key) {
    return document.querySelectorAll('.flow-map[data-flowkey="' + (key || '') + '"]');
  }
  function inFlowModal(el) { return !!(el && el.closest && el.closest('#flowmodal')); }

  function flowFigureHtml(key) {
    var fx = (c().flow || {})[key];
    var fm = flowData(key);
    if (!fx || !fm || !FLOW_IMG[key]) return '';
    var ui = flowUi();
    var target = state.flowTarget[key] || fm.start;
    var tsp = flowSpot(key, target) || fm.spots[0];
    var step = flowStepOf(key, target);
    var group = (fm.stepGroup && fm.stepGroup[step]) || [target];
    var spotsHtml = fm.spots.map(function (sp) {
      var nm = flowSpotName(key, sp.id);
      var cls = 'flow-spot' + (sp.id === target ? ' is-on' : '') + (group.indexOf(sp.id) >= 0 ? ' is-hi' : '');
      return '<button type="button" class="' + cls + '" data-flowspot="' + esc(sp.id) + '" data-flowkey="' + key + '" style="left:' + sp.x + '%;top:' + sp.y + '%" aria-label="' +
        esc(fmt(ui.spotAria || '{name}', { name: nm })) + '">' +
        '<span class="fs-dot" aria-hidden="true">' + (FLOW_IC[sp.id] || '📍') + '</span><span class="fs-lbl">' + esc(nm) + '</span></button>';
    }).join('');
    return '<figure class="flow3d-fig flow-stage" data-flowfig>' +
      '<div class="flow-canvas" data-flowcanvas>' +
        '<img src="' + esc(FLOW_IMG[key]) + '" alt="' + esc(fx.alt || '') + '" loading="lazy" decoding="async">' +
        '<div class="flow-spots" role="group" aria-label="' + esc(ui.tap || '') + '">' + spotsHtml + '</div>' +
        '<div class="flow-walker' + (state.flowTarget[key] ? ' has-target' : '') + '" data-flowwalker style="left:' + tsp.x + '%;top:' + tsp.y + '%" aria-hidden="true">' +
          '<span class="fw-bob"><span class="fw-avatar">' + WALKER_SVG + '</span></span></div>' +
        '<div class="flow-bubble" data-flowbubble role="status" style="left:' + tsp.x + '%;top:' + tsp.y + '%"' + (state.flowTarget[key] ? '' : ' hidden') + '><b>' + esc(ui.here || '') + '</b> <span>' + esc(flowSpotName(key, tsp.id)) + '</span></div>' +
      '</div>' +
    '</figure>';
  }

  function flowChipsHtml(key, target, group) {
    var fm = flowData(key), ui = flowUi();
    if (!fm) return '';
    return fm.spots.map(function (sp) {
      var nm = flowSpotName(key, sp.id);
      var cls = 'flow-chip' + (sp.id === target ? ' is-on' : '') + (group.indexOf(sp.id) >= 0 ? ' is-hi' : '');
      return '<button type="button" class="' + cls + '" data-flowspot="' + esc(sp.id) + '" data-flowkey="' + key + '" aria-pressed="' + (sp.id === target) + '" aria-label="' +
        esc(fmt(ui.spotAria || '{name}', { name: nm })) + '"><span class="fc-ic" aria-hidden="true">' + (FLOW_IC[sp.id] || '📍') + '</span>' + esc(nm) + '</button>';
    }).join('');
  }

  function flowHtml(key) {
    var fx = (c().flow || {})[key];
    var fm = flowData(key);
    if (!fx || !FLOW_IMG[key] || !fm) return '';
    var ui = flowUi();
    var target = state.flowTarget[key] || fm.start;
    var step = flowStepOf(key, target);
    var group = (fm.stepGroup && fm.stepGroup[step]) || [target];
    var stepsHtml = (fx.steps || []).map(function (st, i) {
      var n = String(i + 1), on = step === n;
      return '<li class="flowstep' + (on ? ' is-on' : '') + '" data-step="' + n + '">' +
        '<button type="button" class="flowstep-btn" data-flowstep="' + n + '" data-flowkey="' + key + '" aria-pressed="' + on + '"' + (on ? ' aria-current="true"' : '') +
        ' aria-label="' + esc(fmt(ui.stepAria || '{n} — {t}', { n: n, t: st.t })) + '">' +
        '<span class="flowstep-no" aria-hidden="true">' + n + '</span>' +
        '<span class="flowstep-body"><b class="flowstep-t">' + esc(st.t) + '</b><span class="flowstep-d">' + esc(st.d) + '</span></span></button></li>';
    }).join('');
    return '<div class="flow3d flow-map' + (state.flowPaused ? ' is-paused' : '') + '" data-flowkey="' + key + '" id="flowfig-' + key + '">' +
      flowFigureHtml(key) +
      '<div class="flow-chips" role="group" aria-label="' + esc(ui.tap || '') + '">' + flowChipsHtml(key, target, group) + '</div>' +
      '<div class="flow-ctrl">' +
        '<button type="button" class="flow-btn flow-open" data-flowact="sim" data-flowkey="' + key + '"><span aria-hidden="true">🔍</span> ' + esc(ui.sim || ui.zoom || 'Zoom') + '</button>' +
        '<span class="flow-hint">' + esc(ui.tap || '') + '</span>' +
      '</div>' +
      '<ol class="flowsteps">' + stepsHtml + '</ol>' +
      (fx.note ? '<p class="flow3d-note">' + esc(fx.note) + '</p>' : '') +
      '</div>';
  }

  function flowModalHtml(key) {
    var fx = (c().flow || {})[key];
    var fm = flowData(key);
    if (!fx || !fm) return '';
    var ui = flowUi();
    var target = state.flowTarget[key] || fm.start;
    var step = flowStepOf(key, target);
    var group = (fm.stepGroup && fm.stepGroup[step]) || [target];
    return '<div class="flowm flow-map" id="flowmodal" data-flowkey="' + key + '">' +
      '<div class="flowm-head">' +
        '<div class="flow-hud" data-flowhud role="status" aria-live="polite"><span class="fh-ic" aria-hidden="true">🚶</span><span class="fh-tx"></span></div>' +
        '<button type="button" class="fm-close" data-act="modal-close" aria-label="' + esc((c().map && c().map.close) || 'Close') + '">✕</button>' +
      '</div>' +
      '<div class="flowm-wrap">' +
        flowFigureHtml(key).replace('class="flow3d-fig flow-stage"', 'class="flow3d-fig flow-stage flowm-stage"') +
        '<button type="button" class="flow-btn flow-zoom-btn" data-flowact="zoom" aria-pressed="false"><span aria-hidden="true">🔍</span> <span class="fz-lbl">' + esc(ui.zoom || '') + '</span></button>' +
      '</div>' +
      '<div class="flowm-ctrl">' +
        '<button type="button" class="flow-btn" data-flowact="toggle" aria-pressed="' + state.flowPaused + '">' + esc(state.flowPaused ? (ui.play || 'Play') : (ui.pause || 'Pause')) + '</button>' +
        '<button type="button" class="flow-btn" data-flowact="restart" data-flowkey="' + key + '">' + esc(ui.restart || 'Restart') + '</button>' +
      '</div>' +
      '<div class="flow-chips flowm-chips" role="group" aria-label="' + esc(ui.tap || '') + '">' + flowChipsHtml(key, target, group) + '</div>' +
      '<p class="flowm-hint">' + esc(ui.drag || '') + '</p>' +
      '</div>';
  }

  /* ---------- zoomed follow-cam simulation modal ---------- */
  function flowZoomScale() { return (flowCam && flowCam.W < 520) ? 2.2 : 1.9; }

  function flowApplyCam() {
    var C = flowCam; if (!C || !C.canvas) return;
    var s = C.s;
    var ax = C.W0 ? 50 * C.W / (s * C.W0) : 50, ay = C.H0 ? 50 * C.H / (s * C.H0) : 50;
    var cx = ax < 50 ? Math.max(ax, Math.min(100 - ax, C.cx)) : 50;
    var cy = ay < 50 ? Math.max(ay, Math.min(100 - ay, C.cy)) : 50;
    var tx = C.W / 2 - s * (cx / 100 * C.W0);
    var ty = C.H / 2 - s * (cy / 100 * C.H0);
    C.canvas.style.transform = 'translate3d(' + tx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px,0) scale(' + s.toFixed(4) + ')';
    var zoomed = s > 1.001;
    C.stage.classList.toggle('is-zoomed', zoomed);
    var root = document.getElementById('flowmodal');
    if (root) root.classList.toggle('is-zoomed', zoomed);
  }

  function flowCamAim(x, y) {
    var C = flowCam; if (!C) return;
    var ts = C.ts || 1;
    var ax = C.W0 ? 50 * C.W / (ts * C.W0) : 50, ay = C.H0 ? 50 * C.H / (ts * C.H0) : 50;
    C.tcx = ax < 50 ? Math.max(ax, Math.min(100 - ax, x)) : 50;
    C.tcy = ay < 50 ? Math.max(ay, Math.min(100 - ay, y)) : 50;
  }

  function flowCamFrame(now) {
    var C = flowCam; if (!C) return;
    C.raf = 0;
    var dt = C.last ? Math.min(64, now - C.last) : 16;
    C.last = now;
    var k = 1 - Math.exp(-dt / 130);
    C.s += (C.ts - C.s) * k;
    if (Math.abs(C.ts - C.s) < 0.004) C.s = C.ts;
    C.cx += (C.tcx - C.cx) * k;
    C.cy += (C.tcy - C.cy) * k;
    if (Math.abs(C.tcx - C.cx) < 0.03) C.cx = C.tcx;
    if (Math.abs(C.tcy - C.cy) < 0.03) C.cy = C.tcy;
    flowApplyCam();
    var more = Math.abs(C.ts - C.s) > 0.002 || Math.abs(C.tcx - C.cx) > 0.02 || Math.abs(C.tcy - C.cy) > 0.02;
    if (more && flowCam === C) C.raf = requestAnimationFrame(flowCamFrame);
    else C.last = 0;
  }
  function flowCamKick() {
    var C = flowCam; if (!C) return;
    if (!C.raf) { C.last = 0; C.raf = requestAnimationFrame(flowCamFrame); }
  }

  function flowCamRelayout() {
    var C = flowCam; if (!C) return;
    var root = document.getElementById('flowmodal'); if (!root) return;
    var stage = root.querySelector('.flowm-stage'); if (!stage) return;
    var W = stage.clientWidth, H = stage.clientHeight;
    if (!W || !H) return;
    var aspect = FLOW_ASPECT[C.key] || 0.6;
    var W0 = Math.min(W, H / aspect), H0 = W0 * aspect;
    C.W = W; C.H = H; C.W0 = W0; C.H0 = H0;
    C.canvas.style.width = W0.toFixed(2) + 'px';
    C.canvas.style.height = H0.toFixed(2) + 'px';
    flowApplyCam();
  }

  function flowCamInit(key) {
    var root = document.getElementById('flowmodal');
    var stage = root ? root.querySelector('.flowm-stage') : null;
    var canvas = root ? root.querySelector('[data-flowcanvas]') : null;
    if (!stage || !canvas) { flowCam = null; return; }
    flowCam = { key: key, stage: stage, canvas: canvas, W: 0, H: 0, W0: 0, H0: 0,
                s: 1, cx: 50, cy: 50, ts: 1, tcx: 50, tcy: 50,
                zoomed: false, raf: 0, last: 0, dragging: false, dragMoved: false };
    flowCamRelayout();
  }

  function flowZoomBtnSync() {
    var root = document.getElementById('flowmodal'); if (!root) return;
    var btn = root.querySelector('[data-flowact="zoom"]'); if (!btn) return;
    var ui = flowUi(), on = !!(flowCam && flowCam.zoomed);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    var lbl = btn.querySelector('.fz-lbl');
    if (lbl) lbl.textContent = on ? (ui.whole || 'Whole map') : (ui.zoom || 'Zoom');
  }

  function flowSetZoom(on) {
    var C = flowCam; if (!C) return;
    C.zoomed = !!on;
    if (on) {
      C.ts = flowZoomScale();
      var w = document.querySelector('#flowmodal [data-flowwalker]');
      var x = w ? parseFloat(w.style.left) : 50, y = w ? parseFloat(w.style.top) : 50;
      if (isNaN(x) || isNaN(y)) { x = 50; y = 50; }
      flowCamAim(x, y);
      if (isReduced()) { C.s = C.ts; C.cx = C.tcx; C.cy = C.tcy; flowApplyCam(); }
      else flowCamKick();
    } else {
      C.ts = 1; C.tcx = 50; C.tcy = 50;
      if (isReduced()) { C.s = 1; C.cx = 50; C.cy = 50; flowApplyCam(); }
      else flowCamKick();
    }
    flowZoomBtnSync();
    flowTouched();
  }
  function flowToggleZoom() { if (flowCam) flowSetZoom(!flowCam.zoomed); }

  function flowHudSet(ic, text) {
    var root = document.getElementById('flowmodal'); if (!root) return;
    var hud = root.querySelector('[data-flowhud]'); if (!hud) return;
    var icEl = hud.querySelector('.fh-ic'), tx = hud.querySelector('.fh-tx');
    if (icEl && icEl.textContent !== ic) icEl.textContent = ic;
    if (tx && tx.textContent !== text) tx.textContent = text;
    hud.hidden = false;
  }
  function flowHudFor(key, destId, p, pt) {
    var ui = flowUi(), fm = flowData(key);
    if (!fm) return;
    if (p >= 1) { flowHudSet('✅', fmt(ui.arrived || '{name}', { name: flowSpotName(key, destId) })); return; }
    var startId = fm.start || (fm.spots[0] || {}).id;
    if (p < 0.08) { flowHudSet('🚶', fmt(ui.depart || '{name}', { name: flowSpotName(key, startId) })); return; }
    var aspect = FLOW_ASPECT[key] || 0.6, near = [];
    for (var i = 0; i < fm.spots.length; i++) {
      var sp = fm.spots[i];
      if (sp.id === destId || sp.id === startId) continue;
      var dx = sp.x - pt[0], dy = (sp.y - pt[1]) * aspect;
      var d2 = dx * dx + dy * dy;
      if (Math.sqrt(d2) <= 9.5) near.push({ id: sp.id, d: d2 });
    }
    near.sort(function (a, b) { return a.d - b.d; });
    if (near.length) {
      var names = near.slice(0, 2).map(function (o) { return flowSpotName(key, o.id); }).join(' · ');
      flowHudSet('🚶', fmt(ui.passing || '{name}', { name: names }));
      return;
    }
    var step = flowStepOf(key, destId);
    var fx = (c().flow || {})[key] || {};
    var st = step && fx.steps ? fx.steps[parseInt(step, 10) - 1] : null;
    flowHudSet('🚶', st ? st.t : (ui.walking || ''));
  }

  function flowFace(key, dir) {
    var ws = document.querySelectorAll('.flow-map[data-flowkey="' + key + '"] [data-flowwalker]');
    for (var i = 0; i < ws.length; i++) ws[i].classList.toggle('face-left', dir < 0);
  }

  function flowFocus(key, targetId) {
    var fm = flowData(key); if (!fm) return;
    var step = flowStepOf(key, targetId);
    var group = (fm.stepGroup && fm.stepGroup[step]) || [targetId];
    var roots = flowRoots(key);
    for (var r = 0; r < roots.length; r++) {
      var root = roots[r];
      var spots = root.querySelectorAll('.flow-spot, .flow-chip');
      for (var i = 0; i < spots.length; i++) {
        var sid = spots[i].getAttribute('data-flowspot');
        spots[i].classList.toggle('is-on', sid === targetId);
        spots[i].classList.toggle('is-hi', group.indexOf(sid) >= 0);
        if (spots[i].classList.contains('flow-chip')) spots[i].setAttribute('aria-pressed', sid === targetId);
      }
      var steps = root.querySelectorAll('.flowstep');
      for (var j = 0; j < steps.length; j++) {
        var on = steps[j].getAttribute('data-step') === step;
        steps[j].classList.toggle('is-on', on);
        var b = steps[j].querySelector('.flowstep-btn');
        if (b) { b.setAttribute('aria-pressed', on); if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }
      }
      var w = root.querySelector('[data-flowwalker]');
      if (w) w.classList.toggle('has-target', !!state.flowTarget[key]);
    }
  }
  function flowPlace(key, x, y) {
    var ws = document.querySelectorAll('.flow-map[data-flowkey="' + key + '"] [data-flowwalker]');
    for (var i = 0; i < ws.length; i++) { ws[i].style.left = x + '%'; ws[i].style.top = y + '%'; }
  }
  function flowBubble(key, show) {
    var roots = flowRoots(key);
    var tgt = state.flowTarget[key];
    for (var r = 0; r < roots.length; r++) {
      var b = roots[r].querySelector('[data-flowbubble]');
      if (!b) continue;
      if (show && tgt) {
        var nm = b.querySelector('span');
        if (nm) nm.textContent = flowSpotName(key, tgt);
        var sp = flowSpot(key, tgt);
        if (sp) { b.style.left = Math.max(16, Math.min(84, sp.x)) + '%'; b.style.top = Math.max(22, sp.y) + '%'; }
        b.hidden = false;
        b.classList.remove('pop');
        void b.offsetWidth;
        b.classList.add('pop');
      } else b.hidden = true;
    }
  }
  function flowStop() {
    if (flowAnim) { if (flowAnim.raf) cancelAnimationFrame(flowAnim.raf); flowAnim = null; }
    var ws = document.querySelectorAll('.flow-map .flow-walker.is-walking');
    for (var i = 0; i < ws.length; i++) ws[i].classList.remove('is-walking');
  }
  function flowSyncPause() {
    var ui = flowUi();
    var btns = document.querySelectorAll('[data-flowact="toggle"]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute('aria-pressed', state.flowPaused);
      btns[i].textContent = state.flowPaused ? (ui.play || 'Play') : (ui.pause || 'Pause');
    }
    var maps = document.querySelectorAll('.flow-map');
    for (var j = 0; j < maps.length; j++) maps[j].classList.toggle('is-paused', state.flowPaused);
  }

  function flowWalk(key, spotId) {
    var fm = flowData(key), sp = flowSpot(key, spotId);
    if (!fm || !sp) return;
    if (!document.getElementById('flowmodal') || flowModalKey !== key) { flowOpenModal(key, spotId); return; }
    flowTouched();
    flowStop();
    state.flowTarget[key] = spotId;
    if (state.flowPaused) { state.flowPaused = false; flowSyncPause(); }
    flowFocus(key, spotId);
    flowBubble(key, false);
    var C = flowCam;
    var pts = flowPath(key, spotId), aspect = FLOW_ASPECT[key] || 0.6;
    var segs = [], total = 0;
    for (var i = 1; i < pts.length; i++) {
      var dx = pts[i][0] - pts[i - 1][0], dy = (pts[i][1] - pts[i - 1][1]) * aspect;
      var len = Math.sqrt(dx * dx + dy * dy);
      segs.push({ x0: pts[i - 1][0], y0: pts[i - 1][1], x1: pts[i][0], y1: pts[i][1], len: len });
      total += len;
    }
    var walkers = document.querySelectorAll('.flow-map[data-flowkey="' + key + '"] [data-flowwalker]');
    flowPlace(key, pts[0][0], pts[0][1]);
    flowFace(key, 1);
    if (isReduced() || !window.requestAnimationFrame || total < 0.01) {
      flowPlace(key, sp.x, sp.y);
      flowBubble(key, true);
      if (C) {
        C.zoomed = true; C.ts = flowZoomScale();
        flowCamAim(sp.x, sp.y);
        C.s = C.ts; C.cx = C.tcx; C.cy = C.tcy;
        flowApplyCam(); flowZoomBtnSync();
      }
      flowHudFor(key, spotId, 1, [sp.x, sp.y]);
      return;
    }
    /* every walk starts from the map's start spot: zoom in and follow the character */
    if (C) {
      C.zoomed = true; C.ts = flowZoomScale();
      flowCamAim(pts[0][0], pts[0][1]);
      flowCamKick(); flowZoomBtnSync();
    }
    flowHudFor(key, spotId, 0, pts[0]);
    for (var w = 0; w < walkers.length; w++) walkers[w].classList.add('is-walking');
    var speed = 15; /* % of the image width per second */
    var dur = Math.max(1100, (total / speed) * 1000);
    var start = null, pausedAt = 0, elapsedBefore = 0, prevX = pts[0][0];
    var anim = { key: key, spot: spotId, raf: 0 };
    flowAnim = anim;
    function frame(now) {
      if (flowAnim !== anim) return;
      if (C && flowCam !== C) return;
      if (start === null) start = now;
      if (state.flowPaused) { if (!pausedAt) pausedAt = now; anim.raf = requestAnimationFrame(frame); return; }
      if (pausedAt) { elapsedBefore += now - pausedAt; pausedAt = 0; }
      var p = Math.min(1, Math.max(0, (now - start - elapsedBefore) / dur));
      var d = p * total, acc = 0, pt = pts[pts.length - 1];
      for (var k = 0; k < segs.length; k++) {
        var sg = segs[k];
        if (d <= acc + sg.len || k === segs.length - 1) {
          var f = sg.len > 0 ? Math.min(1, (d - acc) / sg.len) : 1;
          pt = [sg.x0 + (sg.x1 - sg.x0) * f, sg.y0 + (sg.y1 - sg.y0) * f];
          break;
        }
        acc += sg.len;
      }
      flowPlace(key, pt[0], pt[1]);
      if (pt[0] < prevX - 0.03) flowFace(key, -1);
      else if (pt[0] > prevX + 0.03) flowFace(key, 1);
      prevX = pt[0];
      if (C && C.zoomed && !C.dragging) { flowCamAim(pt[0], pt[1]); flowCamKick(); }
      flowHudFor(key, spotId, p, pt);
      if (p >= 1) {
        for (var w2 = 0; w2 < walkers.length; w2++) walkers[w2].classList.remove('is-walking');
        flowAnim = null;
        flowBubble(key, true);
        if (C && !C.dragging) { flowCamAim(sp.x, sp.y); flowCamKick(); }
        flowHudFor(key, spotId, 1, pt);
        return;
      }
      anim.raf = requestAnimationFrame(frame);
    }
    anim.raf = requestAnimationFrame(frame);
  }

  function flowOpenModal(key, spotId) {
    var fm = flowData(key);
    if (!fm || !FLOW_IMG[key]) return;
    flowTouched();
    if (flowModalKey === key && modal && !modal.hidden && document.getElementById('flowmodal')) {
      flowWalk(key, spotId || state.flowTarget[key] || ((fm.steps && fm.steps['2']) || fm.start));
      return;
    }
    if (modal && !modal.hidden) closeModal();
    flowModalKey = key;
    state.flowPaused = false;
    openModal(flowModalHtml(key));
    var panel = modal.querySelector('.modal-panel');
    if (panel) panel.classList.add('panel-flow');
    modal.classList.add('modal-flow');
    modal.setAttribute('data-flowkey', key);
    flowCamInit(key);
    flowZoomBtnSync();
    var dest = spotId || state.flowTarget[key] || ((fm.steps && fm.steps['2']) || fm.start);
    flowWalk(key, dest);
  }

  function flowCloseCleanup() {
    if (flowAnim && flowAnim.raf) cancelAnimationFrame(flowAnim.raf);
    flowAnim = null;
    if (flowCam && flowCam.raf) cancelAnimationFrame(flowCam.raf);
    flowCam = null; flowDrag = null; flowModalKey = null;
    if (modal) modal.classList.remove('modal-flow');
    var ws = document.querySelectorAll('.flow-map .flow-walker.is-walking');
    for (var i = 0; i < ws.length; i++) ws[i].classList.remove('is-walking');
  }

  /* True while any 3D map is being looked at, walked on, zoomed or was just touched.
     The airport carousel must never auto-advance then. */
  function flowBusyForCarousel() {
    if (Date.now() - flowTouchAt < FLOW_HOLD_MS) return true;
    if (modal && !modal.hidden) return true;
    if (flowModalKey) return true;
    if (flowCam && (flowCam.zoomed || flowCam.raf)) return true;
    if (document.querySelector('.flow-map .flow-walker.is-walking')) return true;
    var vh = window.innerHeight || 800;
    var figs = document.querySelectorAll('#app .flow3d-fig');
    for (var i = 0; i < figs.length; i++) {
      var fr = figs[i].getBoundingClientRect();
      if (fr.width > 0 && fr.height > 0 && fr.bottom > 0 && fr.top < vh) return true;
    }
    var sec = document.getElementById('sec-flow');
    if (sec) {
      var sr = sec.getBoundingClientRect();
      var vis = Math.min(sr.bottom, vh) - Math.max(sr.top, 0);
      if (vis > 0 && (vis >= 120 || vis >= sr.height * 0.2)) return true;
    }
    return false;
  }

  /* pointer drag: look around while the modal map is zoomed in */
  document.addEventListener('pointerdown', function (e) {
    if (!flowCam || !flowCam.zoomed) return;
    var fig = e.target && e.target.closest ? e.target.closest('.flowm-stage') : null;
    if (!fig) return;
    flowCam.dragging = true; flowCam.dragMoved = false;
    flowDrag = { id: e.pointerId, x: e.clientX, y: e.clientY, cx: flowCam.cx, cy: flowCam.cy,
                 s: flowCam.s, W: flowCam.W, H: flowCam.H, W0: flowCam.W0, H0: flowCam.H0, fig: fig, captured: false };
    /* pointer capture starts only once a drag really begins, so a tap on a facility pin still clicks it */
    flowTouched();
  });
  document.addEventListener('pointermove', function (e) {
    if (!flowDrag || e.pointerId !== flowDrag.id || !flowCam) return;
    var dx = e.clientX - flowDrag.x, dy = e.clientY - flowDrag.y;
    if (!flowCam.dragMoved && Math.abs(dx) + Math.abs(dy) > 8) {
      flowCam.dragMoved = true;
      if (!flowDrag.captured && flowDrag.fig) {
        try { flowDrag.fig.setPointerCapture(e.pointerId); flowDrag.captured = true; flowDrag.fig.classList.add('is-dragging'); } catch (err) { /* ignore */ }
      }
    }
    if (!flowCam.dragMoved) return;
    var s = flowDrag.s || 1;
    var ncx = flowDrag.cx - (dx / (s * flowDrag.W0)) * 100;
    var ncy = flowDrag.cy - (dy / (s * flowDrag.H0)) * 100;
    var ax = 50 * flowDrag.W / (s * flowDrag.W0), ay = 50 * flowDrag.H / (s * flowDrag.H0);
    ncx = ax < 50 ? Math.max(ax, Math.min(100 - ax, ncx)) : 50;
    ncy = ay < 50 ? Math.max(ay, Math.min(100 - ay, ncy)) : 50;
    flowCam.cx = ncx; flowCam.cy = ncy; flowCam.tcx = ncx; flowCam.tcy = ncy;
    flowApplyCam();
  });
  function flowDragEnd(e) {
    if (!flowDrag || (e && e.pointerId !== undefined && e.pointerId !== flowDrag.id)) return;
    var moved = flowCam && flowCam.dragMoved;
    flowDrag = null;
    if (flowCam) flowCam.dragging = false;
    var fig = document.querySelector('.flowm-stage.is-dragging');
    if (fig) fig.classList.remove('is-dragging');
    if (moved) flowSuppressClickUntil = Date.now() + 150;
  }
  document.addEventListener('pointerup', flowDragEnd);
  document.addEventListener('pointercancel', flowDragEnd);
  document.addEventListener('click', function (e) {
    if (flowSuppressClickUntil && Date.now() <= flowSuppressClickUntil) {
      e.preventDefault(); e.stopPropagation();
      flowSuppressClickUntil = 0;
    }
  }, true);

  /* ---------- 1st-person photo walkthrough (T1 · T2 · GMP · CJU · PUS · CJJ · YNY) ----------
     Each airport route walks 4 steps from the arrivals OR departures hall to the rail station or
     the bus platform: real eye-level scene photo + animated floor arrow + hanbok guide bubble +
     a sign plate (gate numbers, floor, time). Prev / next / step dots / branch chips, progress bar. */
  var WALK_ORDER = (D.walk && D.walk.order) || [];
  var WALK_PREFIX = { arr: '🛬', dep: '🛫' };

  function walkAir(key) { return ((D.walk || {}).air || {})[key] || null; }
  function walkTx() { return c().walk || {}; }
  function walkKey() {
    if (state.airport === 'icn') return state.terminal === 't2' ? 't2' : 't1';
    return walkAir(state.airport) ? state.airport : 't1';
  }
  function walkMeta(key, sc) { return (((D.walk || {}).meta || {})[key] || {})[sc] || {}; }
  function walkImg(key, sc) { return (((D.walk || {}).imgs || {})[key + '_' + sc]) || ''; }
  function walkSeq(key, origin, dest) {
    var a = walkAir(key) || {};
    return [origin].concat((a.steps && a.steps[dest]) || []);
  }
  function walkState(key) {
    var a = walkAir(key) || { origins: ['arr'], dests: ['rail'] };
    var w = state.walk || (state.walk = { key: null, origin: 'arr', dest: 'rail', step: 0 });
    if (w.key !== key) { w.key = key; w.origin = 'arr'; w.dest = (a.dests || ['rail'])[0]; w.step = 0; }
    if ((a.origins || ['arr']).indexOf(w.origin) < 0) w.origin = (a.origins || ['arr'])[0];
    if ((a.dests || ['rail']).indexOf(w.dest) < 0) w.dest = (a.dests || ['rail'])[0];
    var seq = walkSeq(key, w.origin, w.dest);
    if (w.step < 0) w.step = 0;
    if (w.step > seq.length - 1) w.step = seq.length - 1;
    return w;
  }
  /* keep the active airport chip visible inside its own sideways-scrolling strip (hero dots + walkthrough chips) */
  function syncStrips() {
    var box = document.querySelector('#heroCar .hc-dots'), on = document.querySelector('#heroCar .hc-dot.is-on');
    if (box && on) {
      var r = on.getBoundingClientRect(), b = box.getBoundingClientRect();
      if (r.left < b.left || r.right > b.right) box.scrollLeft += (r.left + r.width / 2) - (b.left + b.width / 2);
    }
    ['#sec-walk .wk-airs', '#sec-twalk .wk-airs'].forEach(function (sel) {
      var wb = document.querySelector(sel), wa = document.querySelector(sel.replace(' .wk-airs', ' .wk-air.is-on'));
      if (wb && wa) {
        var r2 = wa.getBoundingClientRect(), b2 = wb.getBoundingClientRect();
        if (r2.left < b2.left || r2.right > b2.right) wb.scrollLeft += (r2.left + r2.width / 2) - (b2.left + b2.width / 2);
      }
    });
  }
  function walkAfter() {
    var sec = document.getElementById('sec-walk'); if (!sec) return;
    var r = sec.getBoundingClientRect(), vh = window.innerHeight || 800;
    if (r.top < 0 || r.bottom > vh) sec.scrollIntoView({ behavior: isReduced() ? 'auto' : 'smooth', block: 'start' });
  }
  function walkRerender() {
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    render();
    window.scrollTo(0, y);
    walkAfter();
  }
  function walkStageHtml(key, scId, sc, ui, tx, total, step) {
    var mt = walkMeta(key, scId);
    var place = (tx.names || {})[key] || key;
    var alt = fmt(ui.alt || '{place} — {t}', { place: place, t: sc.t || '' });
    return '<div class="wk-stage" data-wkscene="' + esc(key + '_' + scId) + '">' +
      '<img class="wk-img" src="' + walkImg(key, scId) + '" alt="' + esc(alt) + '" decoding="async">' +
      '<div class="wk-tl">' +
        '<span class="wk-sign">' + esc(mt.sign || '') + '</span>' +
        (mt.meta ? '<span class="wk-meta"><span aria-hidden="true">⏱</span> ' + esc(mt.meta) + '</span>' : '') +
      '</div>' +
      '<span class="wk-count" aria-live="polite">' + esc(fmt(ui.stepOf || '{n} / {total}', { n: step + 1, total: total })) + '</span>' +
      '<svg class="wk-arrow dir-' + esc(mt.dir || 'up') + '" viewBox="0 0 120 92" aria-hidden="true" focusable="false">' +
        '<path class="wa wa1" d="M26 74 L60 40 L94 74"/><path class="wa wa2" d="M26 54 L60 20 L94 54"/><path class="wa wa3" d="M26 34 L60 0 L94 34"/>' +
      '</svg>' +
      '<div class="wk-guide"><span class="wk-av" aria-hidden="true">' + WALKER_SVG + '</span>' +
        '<span class="wk-say" role="status">' + esc(sc.t || '') + '</span></div>' +
      '</div>';
  }
  function renderWalk() {
    var key = walkKey(), a = walkAir(key), tx = walkTx(), ap = (tx.ap || {})[key];
    if (!a || !ap) return '';
    var ui = tx.ui || {}, w = walkState(key), seq = walkSeq(key, w.origin, w.dest), total = seq.length, step = w.step;
    var scId = seq[step], sc = (ap.sc || {})[scId] || {}, mt = walkMeta(key, scId);
    var names = tx.names || {}, originLbl = ui.origins || {};

    var airChips = WALK_ORDER.map(function (k) {
      var on = k === key;
      return '<button type="button" class="wk-air' + (on ? ' is-on' : '') + '" data-walkair="' + esc(k) + '" aria-pressed="' + on + '">' + esc(names[k] || k) + '</button>';
    }).join('');

    var origChips = (a.origins || []).map(function (o) {
      var on = o === w.origin;
      return '<button type="button" class="wk-chip' + (on ? ' is-on' : '') + '" data-walkorigin="' + esc(o) + '" aria-pressed="' + on + '">' +
        '<span aria-hidden="true">' + (WALK_PREFIX[o] || '') + '</span> ' + esc(originLbl[o] || o) + '</button>';
    }).join('');

    var destChips = (a.dests || []).map(function (d) {
      var on = d === w.dest, dd = (ap.dests || {})[d] || {};
      return '<button type="button" class="wk-chip wk-dest' + (on ? ' is-on' : '') + '" data-walkdest="' + esc(d) + '" aria-pressed="' + on + '">' +
        '<span aria-hidden="true">' + esc(dd.em || '🚌') + '</span> ' + esc(dd.lbl || d) + '</button>';
    }).join('');

    var stepsHtml = seq.map(function (sid, i) {
      var s2 = (ap.sc || {})[sid] || {}, m2 = walkMeta(key, sid), on = i === step;
      return '<li class="wk-step' + (on ? ' is-on' : '') + '">' +
        '<button type="button" class="wk-step-btn" data-walkstep="' + (i + 1) + '" aria-pressed="' + on + '"' + (on ? ' aria-current="step"' : '') +
        ' aria-label="' + esc(fmt(ui.stepAria || '{n} — {t}', { n: i + 1, t: s2.t || '' })) + '">' +
        '<span class="wk-step-no" aria-hidden="true">' + (i + 1) + '</span>' +
        '<span class="wk-step-b"><b>' + esc(s2.t || '') + '</b><span>' + esc(m2.sign || '') + '</span></span>' +
        '</button></li>';
    }).join('');

    var dotsHtml = seq.map(function (sid, i) {
      var on = i === step;
      return '<button type="button" class="wk-dot' + (on ? ' is-on' : '') + '" data-walkstep="' + (i + 1) + '" aria-pressed="' + on + '" aria-label="' +
        esc(fmt(ui.stepAria || '{n}', { n: i + 1, t: ((ap.sc || {})[sid] || {}).t || '' })) + '">' + (i + 1) + '</button>';
    }).join('');

    var atFirst = step <= 0, atLast = step >= total - 1;
    var prevBtn = '<button type="button" class="wk-btn wk-prev" data-walknav="prev"' + (atFirst ? ' disabled' : '') + '><span aria-hidden="true">◀</span> ' + esc(ui.prev || '') + '</button>';
    var nextBtn = atLast
      ? '<button type="button" class="wk-btn wk-next key" data-walknav="restart"><span aria-hidden="true">↻</span> ' + esc(ui.restart || '') + '</button>'
      : '<button type="button" class="wk-btn wk-next key" data-walknav="next">' + esc(ui.next || '') + ' <span aria-hidden="true">▶</span></button>';
    var pct = Math.round(((step + 1) / total) * 100);
    var aff = c().affCta || {};
    /* AREX only runs to/from Incheon (T1·T2) and Gimpo — other airports show eSIM only (PDF p.9) */
    var hasArex = key === 't1' || key === 't2' || key === 'gmp';
    var ctaTag = (c().cards && c().cards.items && c().cards.items[0] && c().cards.items[0].tag) || 'eSIM';
    var bookCta = '<div class="wk-cta" id="walkBook">' +
      '<span class="wk-cta-t"><span aria-hidden="true">✈️</span> ' + esc(hasArex ? (aff.walk || 'eSIM · AREX') : ctaTag) + '</span>' +
      '<span class="wk-cta-btns">' +
        '<a class="wk-cta-btn" href="' + esc(affUrl('esim', 'arrival_walk')) + '" target="_blank" rel="sponsored noopener noreferrer"' + affAttrs('esim', 'arrival_walk') + '>' + esc(aff.esim || 'eSIM') + ' <span aria-hidden="true">↗</span></a>' +
        (hasArex ? '<a class="wk-cta-btn wk-cta-ar" href="' + esc(affUrl('arex', 'arrival_walk')) + '" target="_blank" rel="sponsored noopener noreferrer"' + affAttrs('arex', 'arrival_walk') + '>' + esc(aff.arex || 'AREX') + ' <span aria-hidden="true">↗</span></a>' : '') +
      '</span>' +
    '</div>';

    return '<section class="sec walksec" id="sec-walk" data-walkkey="' + esc(key) + '">' +
      '<div class="sec-head"><p class="flow-kicker">' + esc(ui.kicker || '') + '</p>' +
      '<h2>' + esc(ui.title || '') + '</h2><p>' + esc(ui.intro || '') + '</p></div>' +
      '<div class="wk-card">' +
        '<div class="wk-airs" role="group" aria-label="' + esc(ui.airLabel || '') + '">' + airChips + '</div>' +
        '<div class="wk-pick"><div class="wk-pick-row"><span class="wk-pick-lbl">' + esc(ui.originLabel || '') + '</span>' +
          '<div class="wk-chips" role="group" aria-label="' + esc(ui.originLabel || '') + '">' + origChips + '</div></div></div>' +
        walkStageHtml(key, scId, sc, ui, tx, total, step) +
        '<div class="wk-prog" role="progressbar" aria-valuemin="1" aria-valuemax="' + total + '" aria-valuenow="' + (step + 1) +
          '" aria-label="' + esc(fmt(ui.progressAria || '{n} / {total}', { n: step + 1, total: total })) + '"><i style="width:' + pct + '%"></i></div>' +
        '<div class="wk-nav">' + prevBtn + '<div class="wk-dots" role="group" aria-label="' + esc(fmt(ui.progressAria || '{n} / {total}', { n: step + 1, total: total })) + '">' + dotsHtml + '</div>' + nextBtn + '</div>' +
        '<div class="wk-body">' +
          '<div class="wk-info">' +
            '<p class="wk-kicker"><span class="wk-num">' + esc(fmt(ui.stepOf || '{n} / {total}', { n: step + 1, total: total })) + '</span> · ' + esc(mt.sign || '') + '</p>' +
            '<h3 class="wk-t">' + esc(sc.t || '') + '</h3>' +
            '<p class="wk-d">' + esc(sc.d || '') + '</p>' +
            '<div class="wk-branch"><span class="wk-branch-lbl">' + esc(ui.branch || ui.destLabel || '') + '</span>' +
              '<div class="wk-chips" role="group" aria-label="' + esc(ui.destLabel || '') + '">' + destChips + '</div></div>' +
          '</div>' +
          '<ol class="wk-steps">' + stepsHtml + '</ol>' +
        '</div>' +
        bookCta +
      '</div>' +
      '<p class="wk-hint">' + esc(ui.hint || '') + '</p>' +
      '</section>';
  }


  /* ---------- 1인칭 실사 동선: KTX stations & express bus terminals (walk-transit.js → D.twalk) ---------- */
  function twData() { return D.twalk || null; }
  function twCopy() { return c().twalk || {}; }
  function twOrder() { return (twData() || {}).order || []; }
  function twPlace(key) { return ((twData() || {}).places || {})[key] || null; }
  function twMeta(key, sc) { return (((twData() || {}).meta || {})[key] || {})[sc] || {}; }
  function twImg(key, sc) { return (((twData() || {}).imgs || {})[key + '_' + sc]) || ''; }
  function twDests(key, origin) { var p = twPlace(key) || {}; return ((p.dests || {})[origin]) || []; }
  function twSeq(key, origin, dest) { var p = twPlace(key) || {}; return [origin === 'in' ? 'hall' : origin].concat(((p.steps || {})[dest]) || []); }
  function twState() {
    var order = twOrder();
    var w = state.twalk || (state.twalk = { key: null, origin: 'in', dest: null, step: 0 });
    if (order.indexOf(w.key) < 0) { w.key = order[0] || 'seoul'; w.origin = 'in'; w.dest = null; w.step = 0; }
    var p = twPlace(w.key) || { origins: ['in'] };
    if ((p.origins || []).indexOf(w.origin) < 0) { w.origin = (p.origins || ['in'])[0]; w.dest = null; w.step = 0; }
    var ds = twDests(w.key, w.origin);
    if (ds.indexOf(w.dest) < 0) { w.dest = ds[0] || 'city'; w.step = 0; }
    var seq = twSeq(w.key, w.origin, w.dest);
    if (w.step < 0) w.step = 0;
    if (w.step > seq.length - 1) w.step = seq.length - 1;
    return w;
  }
  function twRerender() {
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    render();
    window.scrollTo(0, y);
  }
  function twStageHtml(key, scId, sc, ui, placeName, total, step) {
    var mt = twMeta(key, scId);
    var alt = fmt(ui.alt || '{place} — {t}', { place: placeName, t: sc.t || '' });
    var atEnd = step >= total - 1;
    return '<div class="wk-stage wk-tap" data-twscene="' + esc(key + '_' + scId) + '" data-twalknav="' + (atEnd ? 'restart' : 'next') + '" role="img" aria-label="' + esc(alt) + '">' +
      '<img class="wk-img" src="' + twImg(key, scId) + '" alt="' + esc(alt) + '" decoding="async">' +
      '<div class="wk-tl">' +
        '<span class="wk-sign">' + esc(mt.sign || '') + '</span>' +
        (mt.meta ? '<span class="wk-meta"><span aria-hidden="true">⏱</span> ' + esc(mt.meta) + '</span>' : '') +
      '</div>' +
      '<span class="wk-count" aria-live="polite">' + esc(fmt(ui.stepOf || '{n} / {total}', { n: step + 1, total: total })) + '</span>' +
      '<svg class="wk-arrow dir-' + esc(mt.dir || 'up') + '" viewBox="0 0 120 92" aria-hidden="true" focusable="false">' +
        '<path class="wa wa1" d="M26 74 L60 40 L94 74"/><path class="wa wa2" d="M26 54 L60 20 L94 54"/><path class="wa wa3" d="M26 34 L60 0 L94 34"/>' +
      '</svg>' +
      '<div class="wk-guide"><span class="wk-av" aria-hidden="true">' + WALKER_SVG + '</span>' +
        '<span class="wk-say" role="status">' + esc(sc.t || '') + '</span></div>' +
      '</div>';
  }
  function renderTransitWalk() {
    var data = twData(), tx = twCopy();
    if (!data || !tx.ui) return '';
    var order = twOrder(), w = twState(), key = w.key, p = twPlace(key) || {}, pc = (tx.places || {})[key] || {};
    var ui = tx.ui || {}, names = tx.names || {}, done = pc.sc || {};
    var seq = twSeq(key, w.origin, w.dest), total = seq.length, step = w.step, scId = seq[step], sc = done[scId] || {};
    var kind = p.kind || 'rail', originLbl = (ui.origins || {})[kind] || {};
    var placeName = names[key] || key, ord = order.indexOf(key);
    var rt = c().rail || {}, stl = ((rt.stations || {}).seoul) || {};

    var placeChips = order.map(function (k) {
      var on = k === key;
      return '<button type="button" class="wk-air' + (on ? ' is-on' : '') + '" data-twalkplace="' + esc(k) + '" aria-pressed="' + on + '">' + esc(names[k] || k) + '</button>';
    }).join('');

    var origChips = (p.origins || []).map(function (o) {
      var on = o === w.origin, em = o === 'in' ? '🚪' : (kind === 'rail' ? '🚄' : '🚌');
      return '<button type="button" class="wk-chip' + (on ? ' is-on' : '') + '" data-twalkorigin="' + esc(o) + '" aria-pressed="' + on + '">' +
        '<span aria-hidden="true">' + em + '</span> ' + esc(originLbl[o] || o) + '</button>';
    }).join('');

    var destChips = twDests(key, w.origin).map(function (d) {
      var on = d === w.dest, dd = (pc.dests || {})[d] || {};
      return '<button type="button" class="wk-chip wk-dest' + (on ? ' is-on' : '') + '" data-twalkdest="' + esc(d) + '" aria-pressed="' + on + '">' +
        '<span aria-hidden="true">' + esc(dd.em || '🚌') + '</span> ' + esc(dd.lbl || d) + '</button>';
    }).join('');

    var stepsHtml = seq.map(function (sid, i) {
      var s2 = done[sid] || {}, m2 = twMeta(key, sid), on = i === step;
      return '<li class="wk-step' + (on ? ' is-on' : '') + '">' +
        '<button type="button" class="wk-step-btn" data-twalkstep="' + (i + 1) + '" aria-pressed="' + on + '"' + (on ? ' aria-current="step"' : '') +
        ' aria-label="' + esc(fmt(ui.stepAria || '{n} — {t}', { n: i + 1, t: s2.t || '' })) + '">' +
        '<span class="wk-step-no" aria-hidden="true">' + (i + 1) + '</span>' +
        '<span class="wk-step-b"><b>' + esc(s2.t || '') + '</b><span>' + esc(m2.sign || '') + '</span></span>' +
        '</button></li>';
    }).join('');

    var dotsHtml = seq.map(function (sid, i) {
      var on = i === step;
      return '<button type="button" class="wk-dot' + (on ? ' is-on' : '') + '" data-twalkstep="' + (i + 1) + '" aria-pressed="' + on + '" aria-label="' +
        esc(fmt(ui.stepAria || '{n}', { n: i + 1, t: (done[sid] || {}).t || '' })) + '">' + (i + 1) + '</button>';
    }).join('');

    var atFirst = step <= 0, atLast = step >= total - 1;
    var prevBtn = '<button type="button" class="wk-btn wk-prev" data-twalknav="prev"' + (atFirst ? ' disabled' : '') + '><span aria-hidden="true">◀</span> ' + esc(ui.prev || '') + '</button>';
    var nextBtn = atLast
      ? '<button type="button" class="wk-btn wk-next key" data-twalknav="restart"><span aria-hidden="true">↻</span> ' + esc(ui.restart || '') + '</button>'
      : '<button type="button" class="wk-btn wk-next key" data-twalknav="next">' + esc(ui.next || '') + ' <span aria-hidden="true">▶</span></button>';
    var pct = Math.round(((step + 1) / total) * 100);

    var more = pc.more || {};
    var detail = (more.lines && more.lines.length ? '<h4 class="rail-h">' + esc(stl.linesTitle || '') + '</h4><ul class="st-list">' + more.lines.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
      (more.tips && more.tips.length ? '<div class="chk-tip st-tips"><b>' + esc(stl.tipsTitle || '') + '</b><ul class="chk-list">' + more.tips.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' : '');

    var bl = rt.bookingLinks || {}, cta;
    if (kind === 'rail') {
      cta = '<div class="wk-cta" id="twalkBook"><span class="wk-cta-t"><span aria-hidden="true">🚄</span> ' + esc(rt.bookingTitle || bl.pass || 'KORAIL PASS') + '</span><span class="wk-cta-btns">' +
        '<a class="wk-cta-btn" href="' + esc(affUrl('korailpass', 'transit_rail')) + '" target="_blank" rel="sponsored noopener noreferrer"' + affAttrs('korailpass', 'transit_rail') + '>' + esc(bl.pass || 'KORAIL PASS') + ' <span aria-hidden="true">↗</span></a>' +
        '<a class="wk-cta-btn" href="' + esc(affTag(D.links.klookrail, 'transit_rail')) + '" target="_blank" rel="sponsored noopener noreferrer"' + affAttrs('klookrail', 'transit_rail') + '>' + esc(bl.klookRail || 'Klook') + ' <span aria-hidden="true">↗</span></a>' +
        '</span></div>';
    } else {
      cta = '<div class="wk-cta" id="twalkBook"><span class="wk-cta-t"><span aria-hidden="true">🚌</span> ' + esc((rt.bus || {}).bookTitle || 'KOBUS') + '</span><span class="wk-cta-btns">' +
        '<a class="wk-cta-btn" href="' + esc(D.links.kobus || '#') + '" target="_blank" rel="noopener noreferrer">KOBUS <span aria-hidden="true">↗</span></a>' +
        '</span></div>';
    }

    return '<section class="sec walksec" id="sec-twalk" data-twalkkey="' + esc(key) + '">' +
      '<div class="sec-head"><p class="flow-kicker">' + esc(ui.kicker || '') + '</p>' +
      '<h2>' + esc(ui.title || '') + '</h2><p>' + esc(ui.intro || '') + '</p></div>' +
      '<div class="wk-card">' +
        '<div class="wk-airs" role="group" aria-label="' + esc(ui.placeLabel || '') + '">' + placeChips + '</div>' +
        '<div class="wk-pick"><div class="wk-pick-row"><span class="wk-pick-lbl">' + esc(ui.originLabel || '') + '</span>' +
          '<div class="wk-chips" role="group" aria-label="' + esc(ui.originLabel || '') + '">' + origChips + '</div></div></div>' +
        twStageHtml(key, scId, sc, ui, placeName, total, step) +
        '<div class="wk-prog" role="progressbar" aria-valuemin="1" aria-valuemax="' + total + '" aria-valuenow="' + (step + 1) +
          '" aria-label="' + esc(fmt(ui.progressAria || '{n} / {total}', { n: step + 1, total: total })) + '"><i style="width:' + pct + '%"></i></div>' +
        '<div class="wk-nav">' + prevBtn + '<div class="wk-dots" role="group" aria-label="' + esc(fmt(ui.progressAria || '{n} / {total}', { n: step + 1, total: total })) + '">' + dotsHtml + '</div>' + nextBtn + '</div>' +
        '<div class="wk-body">' +
          '<div class="wk-info">' +
            '<p class="wk-kicker"><span class="wk-num">' + esc(fmt(ui.stepOf || '{n} / {total}', { n: step + 1, total: total })) + '</span> · ' + esc(twMeta(key, scId).sign || '') + '</p>' +
            '<h3 class="wk-t">' + esc(sc.t || '') + '</h3>' +
            '<p class="wk-d">' + esc(sc.d || '') + '</p>' +
            '<div class="wk-branch"><span class="wk-branch-lbl">' + esc(ui.branch || ui.destLabel || '') + '</span>' +
              '<div class="wk-chips" role="group" aria-label="' + esc(ui.destLabel || '') + '">' + destChips + '</div></div>' +
            cxMore('cm-twalk-' + key, detail) +
            cxTipBubble(kind === 'rail' ? 'station' : 'bus', ord) +
          '</div>' +
          '<ol class="wk-steps">' + stepsHtml + '</ol>' +
        '</div>' +
        cta +
      '</div>' +
      '<p class="wk-hint">' + esc(ui.hint || '') + '</p>' +
      '</section>';
  }

  function renderAirportSections(code) {
    var tx = c()[code]; if (!tx || !tx.sections) return '';
    return tx.sections.map(function (s, si) {
      return '<section class="sec" id="' + code + 'Sec' + si + '"><div class="sec-head"><h2>' + esc(s.title) + '</h2></div>' +
        cxKvCard(s.rows, 'cm-kv-' + code + '-' + si) + '</section>';
    }).join('') +
      ((tx.soonTitle && tx.soonList && tx.soonList.length) ? '<section class="sec"><div class="sec-head"><h2>' + esc(tx.soonTitle) + '</h2></div>' +
      cxList(tx.soonList, true, 'cm-kv-' + code + '-soon') + '</section>' : '');
  }

  function paneNewAirport(code, tab) {
    var tx = c()[code], note = tx.note || {};
    if (tab === 'arrival') return renderWalk() + renderTaxi() + renderAirportSections(code);
    if (tab === 'seoul') {
      return renderSeoulAreaSwitch() + renderFestivals() + (note.seoul ? '<p class="card gmp-lead" id="gmpNote">' + esc(note.seoul) + '</p>' : '') +
        renderKto() + renderOnsen() + renderStays() + renderHubNav() + renderHubs();
    }
    if (tab === 'transit') {
      return (note.transit ? '<p class="card gmp-lead" id="gmpNote">' + esc(note.transit) + '</p>' : '') +
        renderTransitWalk() + renderRail() + renderBus() + renderFerry();
    }
    if (tab === 'metro') {
      return (note.metro ? '<p class="card gmp-lead" id="gmpNote">' + esc(note.metro) + '</p>' : '') + renderSubway() + renderTransit() + renderEssentials();
    }
    return '';
  }

  function renderAirportFlow() { return renderWalk(); }

  function renderMainTabs() {
    var tx = c().maintabs || {}, items = tx.items || {};
    return '<nav class="maintabs" id="maintabs" role="group" aria-label="' + esc(tx.aria || 'Sections') + '">' +
      TABS.map(function (t, i) {
        var it = items[t] || {}, on = state.tab === t;
        return '<button type="button" class="maintab" data-tab="' + t + '" aria-pressed="' + on + '">' +
          '<span class="mt-emoji" aria-hidden="true">' + esc(it.emoji || '') + '</span>' +
          '<span class="mt-text"><span class="mt-label">' + esc(it.label || t) + '</span>' +
          '<span class="mt-sub">' + esc(it.sub || '') + '</span></span></button>';
      }).join('') + '</nav>';
  }

  function renderEmptyPane() {
    var tx = c().maintabs || {};
    return '<section class="sec"><div class="card empty-pane">' +
      '<p class="empty-t">' + esc(tx.emptyTitle || '') + '</p>' +
      '<p class="empty-b">' + esc(tx.emptyBody || '') + '</p>' +
      '<button type="button" class="btn key" data-airport="icn">' + esc(tx.emptyCta || '') + '</button>' +
      '</div></section>';
  }

  function gmpSectionsHtml(idxs, id) {
    var g = c().gmp;
    var out = '<section class="sec" id="' + id + '">';
    idxs.forEach(function (i, k) {
      var sc = (g.sections || [])[i]; if (!sc) return;
      out += (k === 0 ? '<div class="sec-head"><h2>' + esc(sc.title) + '</h2></div>' : '<h3 class="sub-h">' + esc(sc.title) + '</h3>') +
        cxKvCard(sc.rows, 'cm-kv-' + id + '-' + i);
    });
    return out + '</section>';
  }

  function paneGmp(tab) {
    var g = c().gmp, note = (g.note || {});
    if (tab === 'arrival') return renderOtherBody('gmp');
    if (tab === 'seoul') {
      return seoulPaneBody();
    }
    if (tab === 'transit') {
      return (note.transit ? '<p class="card gmp-lead" id="gmpNote">' + esc(note.transit) + '</p>' : '') +
        renderTransitWalk() + gmpSectionsHtml([2, 3], 'gmpTransitInfo') + renderRail() + renderBus() + renderFerry();
    }
    if (tab === 'metro') {
      return (note.metro ? '<p class="card gmp-lead" id="gmpNote">' + esc(note.metro) + '</p>' : '') +
        renderSubway() + renderTransit() + renderEssentials();
    }
    return '';
  }
  function renderJejuAirportQuick() {
    var tx = c().jeju.transport, gateWord = (c().cju && c().cju.gateWord) || 'GATE';
    var keep = ['1', '3', '4', '5'];
    var gates = tx.gates.filter(function (g) { return keep.indexOf(g.gate) >= 0; }).map(function (g) {
      return cxGate(g, gateWord, 'cm-jq-' + g.gate);
    }).join('');
    return '<section class="sec" id="sec-jeju-airport">' +
      '<div class="sec-head"><h2>' + esc(tx.gatesTitle) + '</h2><p>' + esc(tx.gatesSub) + '</p></div>' +
      '<div class="gates">' + gates + '</div>' +
      '<p class="route-note">' + esc(tx.sourceNote) + '</p></section>';
  }

  function renderPane(tab) {
    var body;
    if (tab === 'sister') body = renderSister();
    else if (tab === 'seoul') body = seoulPaneBody();
    else if (state.airport === 'icn') body = paneIcn(tab);
    else if (state.airport === 'gmp') body = paneGmp(tab);
    else if (state.airport === 'cju') body = paneCju(tab);
    else body = paneNewAirport(state.airport, tab);
    return '<div class="pane" id="pane-' + tab + '">' + body + '</div>';
  }

  function revealMaintabs() {
    var el = document.getElementById('maintabs');
    if (!el) return;
    var r = el.getBoundingClientRect();
    var vh = window.innerHeight || 800;
    if (r.top < 0 || r.top > vh * 0.55) {
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }
  }

  function tabForId(id) {
    if (!id) return null;
    if (TAB_OF_ID[id]) return TAB_OF_ID[id];
    if (id.indexOf('gmpSec') === 0) return 'arrival';
    if (id.indexOf('cjuSec') === 0) return 'arrival';
    if (id === 'sec-walk' || /^(pus|cjj|yny)Sec/.test(id)) return 'arrival';
    if (id.indexOf('flowfig-') === 0) return 'transit';
    if (id.indexOf('sec-jeju') === 0) return 'seoul';
    if (id.indexOf('ferry-') === 0 || id.indexOf('station-') === 0 || id.indexOf('busCard-') === 0 || id.indexOf('railStop-') === 0) return 'transit';
    if (id.indexOf('jspot') === 0 || id.indexOf('jejuCourse') === 0 || id.indexOf('jejuSub') === 0) return 'seoul';
    if (id.indexOf('hubCard') === 0) return 'seoul';
    if (id.indexOf('kto-') === 0) return 'seoul';
    if (id.indexOf('onsen-') === 0) return 'seoul';
    if (id.indexOf('stay-') === 0) return 'seoul';
    if (id.indexOf('jarea') === 0) return 'arrival';
    return null;
  }
  function tabForTarget(sel) {
    if (!sel || String(sel).charAt(0) !== '#') return null;
    return tabForId(String(sel).slice(1));
  }

  /* the carousel is a flex row of slides — size the visible window to the active airport card only,
     so a short card (Gimpo) leaves no empty space under a tall neighbour (Incheon) */
  function syncHeroHeight() {
    var view = document.querySelector('#heroCar .hc-view');
    if (!view) return;
    var on = view.querySelector('.hc-slide.is-on');
    if (!on) return;
    view.style.height = Math.ceil(on.getBoundingClientRect().height) + 'px';
  }

  function renderMain() {
    var app = document.getElementById('app');
    var keep = state.skipCapture ? null : capturePlayer();
    state.skipCapture = false;
    if (keep) { state.vt = keep.t; state.vplaying = keep.playing; }
    var tab = TABS.indexOf(state.tab) >= 0 ? state.tab : TABS[0];
    /* The big swipeable airport hero carousel belongs to the ✈️ arrival tab only.
       On every other tab the pane must sit right under #maintabs (no airport screen left on top). */
    var head = '';
    if (tab === 'arrival') head = renderHeroCar();
    var html = renderGeoBar() + renderSeriesNav() + renderMainTabs() + head + renderPane(tab);
    app.innerHTML = html;
    foldLongLeads(app);
    syncHeroHeight();
    bindPlayer();
    initMapNav();
    subBindPlanner();
    bindOd();
  }

  function render() {
    renderHeader();
    renderMain();
    geoApplyText();
    geoMarkCards();
    document.getElementById('foot').innerHTML = renderFooter();
    if (state.focusSel) {
      var el = document.querySelector(state.focusSel);
      state.focusSel = null;
      if (el) el.focus();
    }
    syncStrips();
  }

  /* ---------- modal ---------- */
  var modal = document.getElementById('modal');
  var modalReturnFocus = null;
  function openModal(html) {
    if (modal.hidden) modalReturnFocus = document.activeElement;
    modal.innerHTML = '<div class="modal-back" data-act="modal-close"></div>' +
      '<div class="modal-panel" role="dialog" aria-modal="true">' + html + '</div>';
    modal.hidden = false;
    document.body.classList.add('modal-open');
    var f = modal.querySelector('button');
    if (f) f.focus();
  }
  /* the full-screen subway viewer owns its cleanup (listeners, history, full-screen class) */
  function teardownSubfs(fromPop) {
    if (!subfs) return;
    var st = subfs;
    subfs = null;
    if (st.cleanup) { try { st.cleanup(); } catch (err) { /* ignore */ } }
    if (st.onResize) window.removeEventListener('resize', st.onResize);
    modal.classList.remove('modal-subfs');
    if (st.hist && !fromPop) {
      try {
        if (history.state && history.state.kagSubwayFs) { subfsHistBack++; history.back(); }
      } catch (e) { /* ignore */ }
    }
  }
  function closeModal() {
    if (subfs) teardownSubfs(false);
    flowCloseCleanup();
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
    modal.hidden = true;
    modal.innerHTML = '';
    modal.removeAttribute('data-flowkey');
    document.body.classList.remove('modal-open');
    var rf = modalReturnFocus;
    modalReturnFocus = null;
    if (rf && rf !== document.body && document.contains(rf)) {
      try { rf.focus({ preventScroll: true }); } catch (e) { try { rf.focus(); } catch (e2) { /* ignore */ } }
    }
  }
  function openCardModal(src, title) {
    openModal('<div class="modal-head"><h3>' + esc(title) + '</h3>' +
      '<button type="button" class="btn ghost" data-act="modal-close">' + esc(c().map.close) + '</button></div>' +
      '<img class="modal-img" src="' + esc(src) + '" alt="' + esc(title) + '">');
    var panel = modal.querySelector('.modal-panel');
    if (panel) panel.classList.add('panel-card');
  }


  /* ---------- 💱 환율계산기 (환율 숫자: data.js FX_RATES · FX_UPDATED_AT) ---------- */
  var FX_ORDER = ['KRW', 'USD', 'JPY', 'CNY', 'TWD', 'EUR', 'THB', 'VND'];
  var FX_FLAG = { KRW: '🇰🇷', USD: '🇺🇸', JPY: '🇯🇵', CNY: '🇨🇳', TWD: '🇹🇼', EUR: '🇪🇺', THB: '🇹🇭', VND: '🇻🇳' };
  var FX_CHIPS = {
    KRW: [10000, 50000, 100000, 500000],
    USD: [10, 50, 100, 500],
    JPY: [100, 1000, 5000, 10000],
    CNY: [100, 500, 1000, 5000],
    TWD: [100, 1000, 5000, 10000],
    EUR: [10, 50, 100, 200],
    THB: [100, 1000, 5000, 10000],
    VND: [100000, 500000, 1000000, 5000000]
  };
  var FX_TEXT = {"ko": {"title": "환율 계산기", "btn": "환율 계산기 열기", "from": "보낼 금액", "to": "받을 금액", "cur": "통화 선택", "swap": "통화 바꾸기", "quick": "빠른 금액", "updated": "{at} 기준", "bank": "KB국민은행 매매기준율", "note": "실제 환전·카드 결제 시 적용 환율과 수수료가 달라질 수 있습니다.", "table": "오늘의 기준 환율 전체 보기", "close": "닫기"}, "en": {"title": "Currency Converter", "btn": "Open currency converter", "from": "Amount", "to": "Converted amount", "cur": "Currency", "swap": "Swap currencies", "quick": "Quick amount", "updated": "As of {at}", "bank": "KB Kookmin Bank mid-market rate", "note": "Actual exchange rates and card fees may differ.", "table": "All rates today", "close": "Close"}, "ja": {"title": "為替計算機", "btn": "為替計算機を開く", "from": "金額", "to": "換算額", "cur": "通貨を選択", "swap": "通貨を入れ替え", "quick": "よく使う金額", "updated": "{at} 基準", "bank": "KB国民銀行 売買基準率", "note": "実際の両替・カード決済時のレートや手数料は異なる場合があります。", "table": "本日の基準レート一覧", "close": "閉じる"}, "zh": {"title": "汇率计算器", "btn": "打开汇率计算器", "from": "金额", "to": "换算金额", "cur": "选择货币", "swap": "互换货币", "quick": "常用金额", "updated": "基准 {at}", "bank": "KB国民银行 买卖基准汇率", "note": "实际兑换或刷卡时汇率与手续费可能不同。", "table": "查看今日全部基准汇率", "close": "关闭"}, "fr": {"title": "Convertisseur de devises", "btn": "Ouvrir le convertisseur de devises", "from": "Montant", "to": "Montant converti", "cur": "Devise", "swap": "Inverser les devises", "quick": "Montants rapides", "updated": "Au {at}", "bank": "Taux de référence KB Kookmin Bank", "note": "Les taux et frais réels peuvent différer.", "table": "Tous les taux du jour", "close": "Fermer"}, "th": {"title": "เครื่องคิดเลขแลกเปลี่ยนเงิน", "btn": "เปิดเครื่องคิดเลขแลกเปลี่ยนเงิน", "from": "จำนวนเงิน", "to": "จำนวนเงินที่แปลง", "cur": "เลือกสกุลเงิน", "swap": "สลับสกุลเงิน", "quick": "จำนวนด่วน", "updated": "อัตรา ณ {at}", "bank": "อัตราอ้างอิงธนาคาร KB Kookmin", "note": "อัตราแลกเปลี่ยนและค่าธรรมเนียมจริงอาจต่างออกไป", "table": "อัตราอ้างอิงวันนี้ทั้งหมด", "close": "ปิด"}, "vi": {"title": "Máy tính tỷ giá", "btn": "Mở máy tính tỷ giá", "from": "Số tiền", "to": "Số tiền quy đổi", "cur": "Chọn tiền tệ", "swap": "Đổi chiều tiền tệ", "quick": "Số tiền nhanh", "updated": "Tỷ giá lúc {at}", "bank": "Tỷ giá tham chiếu KB Kookmin Bank", "note": "Tỷ giá và phí thực tế có thể khác.", "table": "Tất cả tỷ giá hôm nay", "close": "Đóng"}, "de": {"title": "Währungsrechner", "btn": "Währungsrechner öffnen", "from": "Betrag", "to": "Umgerechneter Betrag", "cur": "Währung", "swap": "Währungen tauschen", "quick": "Schnellbeträge", "updated": "Stand {at}", "bank": "KB Kookmin Bank Referenzkurs", "note": "Tatsächliche Kurse und Gebühren können abweichen.", "table": "Alle Kurse von heute", "close": "Schließen"}, "it": {"title": "Convertitore di valuta", "btn": "Apri il convertitore di valuta", "from": "Importo", "to": "Importo convertito", "cur": "Valuta", "swap": "Inverti valute", "quick": "Importi rapidi", "updated": "Al {at}", "bank": "Tasso di riferimento KB Kookmin Bank", "note": "I tassi e le commissioni reali di cambio o carta possono variare.", "table": "Tutti i tassi di oggi", "close": "Chiudi"}, "ru": {"title": "Конвертер валют", "btn": "Открыть конвертер валют", "from": "Сумма", "to": "Полученная сумма", "cur": "Валюта", "swap": "Поменять валюты местами", "quick": "Быстрые суммы", "updated": "На {at}", "bank": "Базовый курс KB Kookmin Bank", "note": "Фактические курсы и комиссии при обмене или оплате картой могут отличаться.", "table": "Все курсы на сегодня", "close": "Закрыть"}};
  var fxState = { a: 'KRW', b: 'USD', last: 'a', aNum: 10000 };

  function fxT() { return FX_TEXT[state.lang] || FX_TEXT.en; }
  function fxEsc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function fxPerUnit(code) {
    if (code === 'KRW') return 1;
    var r = (window.FX_RATES || {})[code];
    if (!r || !r.krw) return 0;
    return r.krw / (r.unit || 1);
  }
  function fxConvert(amount, from, to) {
    var pf = fxPerUnit(from), pt = fxPerUnit(to);
    if (!pf || !pt) return NaN;
    return amount * pf / pt;
  }
  function fxParse(v) {
    var s = String(v == null ? '' : v).replace(/,/g, '').replace(/[^0-9.]/g, '');
    var i = s.indexOf('.');
    if (i >= 0) s = s.slice(0, i + 1) + s.slice(i + 1).replace(/\./g, '');
    var n = parseFloat(s);
    return isFinite(n) ? n : 0;
  }
  function fxFmt(v, code) {
    if (!isFinite(v)) return '';
    var dec = (code === 'KRW' || code === 'JPY' || code === 'VND') ? 0 : (v > 0 && v < 0.01 ? 4 : 2);
    var s = dec === 0 ? String(Math.round(v)) : v.toFixed(dec);
    var p = s.split('.');
    p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return p.join('.');
  }
  function fxFmtRate(v) {
    var s = Number(v).toFixed(2);
    var p = s.split('.');
    p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return p.join('.');
  }
  function fxRateLine(a, b) {
    if (a === b) return '1 ' + a + ' = 1 ' + b;
    var pa = fxPerUnit(a), pb = fxPerUnit(b);
    if (!pa || !pb) return '';
    if (a === 'KRW' || b === 'KRW') {
      var f = a === 'KRW' ? b : a;
      var unit = (f === 'JPY' || f === 'VND') ? 100 : 1;
      return unit + ' ' + f + ' = ' + fxFmtRate(fxPerUnit(f) * unit) + ' KRW';
    }
    return '1 ' + a + ' = ' + fxFmtRate(pa / pb) + ' ' + b;
  }
  function fxAllRatesHtml() {
    return FX_ORDER.filter(function (c) { return c !== 'KRW'; }).map(function (c) {
      var r = (window.FX_RATES || {})[c] || {};
      var unit = r.unit || 1;
      return '<li>' + FX_FLAG[c] + ' <b>' + unit + ' ' + c + '</b> = ' + fxFmtRate(r.krw) + ' KRW</li>';
    }).join('');
  }
  function fxModalHtml(closeAttr) {
    var T = fxT();
    var at = String(window.FX_UPDATED_AT || '').replace(/\s*기준\s*$/, '');
    var opts = FX_ORDER.map(function (c) {
      return '<option value="' + c + '">' + FX_FLAG[c] + ' ' + c + '</option>';
    }).join('');
    return '<div class="fx-head"><h3 class="fx-title">💱 ' + fxEsc(T.title) + '</h3>' +
        '<button type="button" class="fx-close" ' + closeAttr + ' aria-label="' + fxEsc(T.close) + '" title="' + fxEsc(T.close) + '">✕</button></div>' +
      '<p class="fx-updated">' + fxEsc(T.updated.replace('{at}', at)) + ' · ' + fxEsc(T.bank) + '</p>' +
      '<div class="fx-row"><label class="fx-lbl" for="fxAmtA">' + fxEsc(T.from) + '</label>' +
        '<div class="fx-box"><input id="fxAmtA" class="fx-amt" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" aria-label="' + fxEsc(T.from) + '">' +
        '<select id="fxCurA" class="fx-cur" aria-label="' + fxEsc(T.cur) + '">' + opts + '</select></div></div>' +
      '<button type="button" class="fx-swap" id="fxSwap" aria-label="' + fxEsc(T.swap) + '" title="' + fxEsc(T.swap) + '">⇄</button>' +
      '<div class="fx-row"><label class="fx-lbl" for="fxAmtB">' + fxEsc(T.to) + '</label>' +
        '<div class="fx-box"><input id="fxAmtB" class="fx-amt" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" aria-label="' + fxEsc(T.to) + '">' +
        '<select id="fxCurB" class="fx-cur" aria-label="' + fxEsc(T.cur) + '">' + opts + '</select></div></div>' +
      '<p class="fx-rate" id="fxRate"></p>' +
      '<p class="fx-qlbl">' + fxEsc(T.quick) + '</p>' +
      '<div class="fx-chips" id="fxChips"></div>' +
      '<details class="fx-all"><summary>' + fxEsc(T.table) + '</summary><ul class="fx-all-list" id="fxAll">' + fxAllRatesHtml() + '</ul></details>' +
      '<p class="fx-note">' + fxEsc(T.note) + '</p>';
  }
  function fxWire(root, T) {
    var aIn = root.querySelector('#fxAmtA'), bIn = root.querySelector('#fxAmtB');
    var aSel = root.querySelector('#fxCurA'), bSel = root.querySelector('#fxCurB');
    var sw = root.querySelector('#fxSwap'), rateEl = root.querySelector('#fxRate'), chipsEl = root.querySelector('#fxChips');
    if (!aIn || !bIn || !aSel || !bSel || !sw || !rateEl || !chipsEl) return;
    function recalc(from) {
      if (from === 'b') {
        var outA = fxConvert(fxParse(bIn.value), fxState.b, fxState.a);
        aIn.value = fxFmt(outA, fxState.a);
        fxState.aNum = fxParse(aIn.value);
      } else {
        var outB = fxConvert(fxParse(aIn.value), fxState.a, fxState.b);
        bIn.value = fxFmt(outB, fxState.b);
        fxState.aNum = fxParse(aIn.value);
      }
    }
    function meta() {
      rateEl.textContent = fxRateLine(fxState.a, fxState.b);
      var list = FX_CHIPS[fxState.a] || FX_CHIPS.KRW;
      chipsEl.innerHTML = list.map(function (n) {
        return '<button type="button" class="fx-chip" data-fxamt="' + n + '">' + fxFmt(n, fxState.a) + ' ' + fxState.a + '</button>';
      }).join('');
    }
    aSel.value = fxState.a; bSel.value = fxState.b;
    aIn.value = fxFmt(fxState.aNum, fxState.a);
    meta();
    recalc('a');
    aIn.addEventListener('input', function () { fxState.last = 'a'; recalc('a'); });
    bIn.addEventListener('input', function () { fxState.last = 'b'; recalc('b'); });
    aSel.addEventListener('change', function () {
      var old = fxState.a;
      fxState.a = aSel.value;
      if (fxState.b === fxState.a) { fxState.b = old; bSel.value = fxState.b; }
      meta();
      recalc(fxState.last);
    });
    bSel.addEventListener('change', function () {
      var old = fxState.b;
      fxState.b = bSel.value;
      if (fxState.a === fxState.b) { fxState.a = old; aSel.value = fxState.a; }
      meta();
      recalc(fxState.last);
    });
    sw.addEventListener('click', function () {
      var ta = fxState.a; fxState.a = fxState.b; fxState.b = ta;
      aSel.value = fxState.a; bSel.value = fxState.b;
      var va = aIn.value, vb = bIn.value;
      aIn.value = vb; bIn.value = va;
      fxState.last = 'a';
      fxState.aNum = fxParse(aIn.value);
      meta();
      aIn.focus();
    });
    chipsEl.addEventListener('click', function (ev) {
      var b = ev.target && ev.target.closest ? ev.target.closest('.fx-chip') : null;
      if (!b) return;
      fxState.last = 'a';
      aIn.value = b.getAttribute('data-fxamt');
      recalc('a');
      aIn.focus();
    });
  }

  function openFxModal() {
    openModal(fxModalHtml('data-act="modal-close"'));
    var panel = modal.querySelector('.modal-panel');
    if (panel) panel.classList.add('fx-card');
    fxWire(modal, FX_TEXT[state.lang] || FX_TEXT.en);
  }
  var fxFabBtn = document.getElementById('fxFab');
  if (fxFabBtn) fxFabBtn.addEventListener('click', openFxModal);

  /* ---------- 🗣️ 간단 회화 팁 (상황별 한국어 12문장) ---------- */
  var SP_CATS = ['shop', 'food', 'move'];
  var SP_CAT_ICON = { all: '✨', shop: '🛍️', food: '🍽️', move: '🚕' };
  var SP_PHRASES = [{"id": "shop1", "cat": "shop", "ko": "이거 얼마예요?", "rom": "i-geo eol-ma-ye-yo?", "kana": "イゴ オルマエヨ?", "t": {"ko": "이거 얼마예요?", "en": "How much is this?", "ja": "これはいくらですか？", "zh": "这个多少钱？", "fr": "Combien ça coûte ?", "th": "อันนี้ราคาเท่าไหร่?", "vi": "Cái này bao nhiêu tiền?", "de": "Wie viel kostet das?", "it": "Quanto costa questo?", "ru": "Сколько это стоит?"}}, {"id": "shop2", "cat": "shop", "ko": "조금 비싸요, 깎아주세요", "rom": "jo-geum bi-ssa-yo, kka-kka-ju-se-yo", "kana": "チョグム ビッサヨ、カッカジュセヨ", "t": {"ko": "조금 비싸요, 깎아주세요", "en": "It's a bit expensive — please give me a discount.", "ja": "少し高いです。安くしてください。", "zh": "有点贵，便宜一点吧。", "fr": "C'est un peu cher, faites-moi un petit prix, s'il vous plaît.", "th": "แพงไปหน่อย ช่วยลดราคาหน่อยได้ไหม?", "vi": "Hơi đắt, bớt cho tôi một chút nhé.", "de": "Es ist etwas teuer. Geben Sie mir bitte einen Rabatt.", "it": "È un po' caro, mi può fare uno sconto?", "ru": "Немного дорого — сделайте скидку, пожалуйста."}}, {"id": "shop3", "cat": "shop", "ko": "이걸로 주세요", "rom": "i-geol-lo ju-se-yo", "kana": "イゴルロ ジュセヨ", "t": {"ko": "이걸로 주세요", "en": "I'll take this one, please.", "ja": "これください。", "zh": "我要这个。", "fr": "Je vais prendre celui-ci, s'il vous plaît.", "th": "ขออันนี้ครับ/คะ", "vi": "Cho tôi cái này.", "de": "Ich nehme das hier, bitte.", "it": "Prendo questo, per favore.", "ru": "Дайте мне, пожалуйста, вот это."}}, {"id": "shop4", "cat": "shop", "ko": "카드 되나요?", "rom": "ka-deu doe-na-yo?", "kana": "カドゥ ドゥェナヨ?", "t": {"ko": "카드 되나요?", "en": "Do you accept cards?", "ja": "カードは使えますか？", "zh": "可以刷卡吗？", "fr": "Vous acceptez les cartes ?", "th": "จ่ายบัตรเครดิตได้ไหม?", "vi": "Có thể quẹt thẻ không?", "de": "Kann ich mit Karte zahlen?", "it": "Posso pagare con la carta?", "ru": "Можно оплатить картой?"}}, {"id": "food1", "cat": "food", "ko": "메뉴판 주세요", "rom": "me-nyu-pan ju-se-yo", "kana": "メニュパン ジュセヨ", "t": {"ko": "메뉴판 주세요", "en": "Menu, please.", "ja": "メニューをください。", "zh": "请给我菜单。", "fr": "Le menu, s'il vous plaît.", "th": "ขอเมนูหน่อยครับ/คะ", "vi": "Cho tôi xem thực đơn.", "de": "Die Speisekarte, bitte.", "it": "Il menù, per favore.", "ru": "Меню, пожалуйста."}}, {"id": "food2", "cat": "food", "ko": "포장해 주세요", "rom": "po-jang-hae ju-se-yo", "kana": "ポジャンヘ ジュセヨ", "t": {"ko": "포장해 주세요", "en": "To go, please.", "ja": "お持ち帰りでお願いします。", "zh": "请打包。", "fr": "À emporter, s'il vous plaît.", "th": "ขอห่อกลับบ้านครับ/คะ", "vi": "Cho tôi mang về nhé.", "de": "Zum Mitnehmen, bitte.", "it": "Da portare via, per favore.", "ru": "С собой, пожалуйста."}}, {"id": "food3", "cat": "food", "ko": "물 좀 주세요", "rom": "mul jom ju-se-yo", "kana": "ムル ジョム ジュセヨ", "t": {"ko": "물 좀 주세요", "en": "Some water, please.", "ja": "お水をください。", "zh": "请给我水。", "fr": "De l'eau, s'il vous plaît.", "th": "ขอน้ำหน่อยครับ/คะ", "vi": "Cho tôi xin nước.", "de": "Wasser, bitte.", "it": "Dell'acqua, per favore.", "ru": "Воды, пожалуйста."}}, {"id": "food4", "cat": "food", "ko": "계산할게요", "rom": "gye-san-hal-ge-yo", "kana": "ケサナルケヨ", "t": {"ko": "계산할게요", "en": "I'll pay now.", "ja": "お会計お願いします。", "zh": "我要结账。", "fr": "L'addition, s'il vous plaît.", "th": "คิดเงินด้วยครับ/คะ", "vi": "Cho tôi thanh toán.", "de": "Die Rechnung, bitte.", "it": "Il conto, per favore.", "ru": "Счёт, пожалуйста."}}, {"id": "move1", "cat": "move", "ko": "여기(이 주소)로 가 주세요", "rom": "yeo-gi (i ju-so)-ro ga ju-se-yo", "kana": "ヨギ(イ ジュソ)ロ ガ ジュセヨ", "t": {"ko": "여기(이 주소)로 가 주세요", "en": "Please take me to this address.", "ja": "ここ（この住所）まで行ってください。", "zh": "请去这里（这个地址）。", "fr": "Emmenez-moi à cette adresse, s'il vous plaît.", "th": "ไปที่อยู่นี้หน่อยครับ/คะ", "vi": "Làm ơn đưa tôi đến địa chỉ này.", "de": "Bitte bringen Sie mich zu dieser Adresse.", "it": "Mi porti a questo indirizzo, per favore.", "ru": "Отвезите меня, пожалуйста, по этому адресу."}}, {"id": "move2", "cat": "move", "ko": "화장실이 어디예요?", "rom": "hwa-jang-sil-i eo-di-ye-yo?", "kana": "ファジャンシリ オディエヨ?", "t": {"ko": "화장실이 어디예요?", "en": "Where is the restroom?", "ja": "トイレはどこですか？", "zh": "洗手间在哪里？", "fr": "Où sont les toilettes ?", "th": "ห้องน้ำอยู่ที่ไหน?", "vi": "Nhà vệ sinh ở đâu?", "de": "Wo ist die Toilette?", "it": "Dov'è il bagno?", "ru": "Где туалет?"}}, {"id": "move3", "cat": "move", "ko": "천천히 말해 주세요", "rom": "cheon-cheon-hi mal-hae ju-se-yo", "kana": "チョンチョニ マレ ジュセヨ", "t": {"ko": "천천히 말해 주세요", "en": "Please speak slowly.", "ja": "ゆっくり話してください。", "zh": "请说慢一点。", "fr": "Parlez lentement, s'il vous plaît.", "th": "พูดช้าๆ หน่อยได้ไหม?", "vi": "Hãy nói chậm hơn.", "de": "Bitte sprechen Sie langsam.", "it": "Parli più lentamente, per favore.", "ru": "Говорите, пожалуйста, медленнее."}}, {"id": "move4", "cat": "move", "ko": "도와주세요!", "rom": "do-wa-ju-se-yo!", "kana": "ドワジュセヨ!", "t": {"ko": "도와주세요!", "en": "Help me, please!", "ja": "助けてください！", "zh": "请帮帮我！", "fr": "Aidez-moi, s'il vous plaît !", "th": "ช่วยด้วย!", "vi": "Giúp tôi với!", "de": "Helfen Sie mir bitte!", "it": "Aiutami, per favore!", "ru": "Помогите, пожалуйста!"}}];
  var SP_TEXT = {"ko": {"title": "간단 회화 팁", "btn": "간단 회화 팁 열기", "lede": "쇼핑·식당·길찾기에서 바로 쓰는 한국어 12문장. 🔊로 듣고, 카드를 눌러 큰 글씨로 보여 주세요.", "all": "전체", "shop": "쇼핑·흥정", "food": "식당·카페", "move": "이동·길찾기·긴급", "listen": "듣기", "big": "크게 보여주기", "back": "목록", "close": "닫기", "bigHint": "상대방에게 화면을 보여 주세요", "speakAria": "한국어로 듣기", "langLabel": "회화 언어", "langAria": "회화 표시 언어 선택", "ttsNope": "이 기기에서는 소리를 들을 수 없어요. 큰 글씨로 보여 주세요."}, "en": {"title": "Quick Korean Phrases", "btn": "Open quick Korean phrases", "lede": "12 handy Korean sentences for shopping, restaurants and getting around. Tap 🔊 to hear them, or show a card in big text to the other person.", "all": "All", "shop": "Shopping · Bargaining", "food": "Food · Café", "move": "Getting around · Emergency", "listen": "Listen", "big": "Show big", "back": "List", "close": "Close", "bigHint": "Show this screen to the other person", "speakAria": "Listen in Korean", "langLabel": "Phrase language", "langAria": "Choose the phrase language", "ttsNope": "Speech is not available on this device — show the big text instead."}, "ja": {"title": "かんたん韓国語フレーズ", "btn": "かんたん韓国語フレーズを開く", "lede": "ショッピング・食堂・道案内ですぐ使える韓国語12文。🔊で聞いたり、カードを大きく表示して相手に見せられます。", "all": "すべて", "shop": "ショッピング・値切り", "food": "食堂・カフェ", "move": "移動・道案内・緊急", "listen": "聞く", "big": "大きく表示", "back": "一覧", "close": "閉じる", "bigHint": "この画面を相手に見せてください", "speakAria": "韓国語で聞く", "langLabel": "フレーズの言語", "langAria": "フレーズの言語を選ぶ", "ttsNope": "この端末では音声を再生できません。大きな文字で見せてください。"}, "zh": {"title": "实用韩语短句", "btn": "打开实用韩语短句", "lede": "购物、餐厅、问路时马上能用的12句韩语。点🔊听发音，也可以放大字体给店员看。", "all": "全部", "shop": "购物·砍价", "food": "餐厅·咖啡", "move": "交通·问路·紧急", "listen": "听", "big": "大字显示", "back": "列表", "close": "关闭", "bigHint": "请把屏幕给对方看", "speakAria": "用韩语听", "langLabel": "短句语言", "langAria": "选择短句语言", "ttsNope": "此设备无法播放语音，请用大字显示。"}, "fr": {"title": "Phrases coréennes utiles", "btn": "Ouvrir les phrases coréennes utiles", "lede": "12 phrases coréennes à utiliser tout de suite : shopping, restaurant, déplacements. Écoutez avec 🔊, ou affichez une carte en grand pour la montrer.", "all": "Tout", "shop": "Shopping · marchandage", "food": "Restaurant · café", "move": "Déplacements · urgence", "listen": "Écouter", "big": "Afficher en grand", "back": "Liste", "close": "Fermer", "bigHint": "Montrez cet écran à votre interlocuteur", "speakAria": "Écouter en coréen", "langLabel": "Langue des phrases", "langAria": "Choisir la langue des phrases", "ttsNope": "La lecture audio n'est pas disponible sur cet appareil — affichez le grand texte."}, "th": {"title": "วลีเกาหลีใช้บ่อย", "btn": "เปิดวลีเกาหลีใช้บ่อย", "lede": "12 ประโยคเกาหลีที่ใช้ได้ทันทีเวลาช้อป กินข้าว หรือถามทาง แตะ 🔊 เพื่อฟัง หรือเปิดแบบตัวใหญ่ให้อีกฝ่ายดู", "all": "ทั้งหมด", "shop": "ช้อปปิ้ง · ต่อราคา", "food": "ร้านอาหาร · คาเฟ่", "move": "เดินทาง · ฉุกเฉิน", "listen": "ฟัง", "big": "แสดงตัวใหญ่", "back": "รายการ", "close": "ปิด", "bigHint": "โชว์หน้านี้ให้อีกฝ่ายดู", "speakAria": "ฟังเป็นภาษาเกาหลี", "langLabel": "ภาษาของวลี", "langAria": "เลือกภาษาของวลี", "ttsNope": "อุปกรณ์นี้เล่นเสียงไม่ได้ — ใช้ตัวใหญ่แสดงแทน"}, "vi": {"title": "Câu tiếng Hàn thông dụng", "btn": "Mở câu tiếng Hàn thông dụng", "lede": "12 câu tiếng Hàn dùng ngay khi mua sắm, ăn uống hay hỏi đường. Nhấn 🔊 để nghe, hoặc mở chữ lớn để đưa người kia xem.", "all": "Tất cả", "shop": "Mua sắm · trả giá", "food": "Nhà hàng · quán cà phê", "move": "Đi lại · khẩn cấp", "listen": "Nghe", "big": "Hiện chữ lớn", "back": "Danh sách", "close": "Đóng", "bigHint": "Đưa màn hình này cho người kia xem", "speakAria": "Nghe bằng tiếng Hàn", "langLabel": "Ngôn ngữ câu", "langAria": "Chọn ngôn ngữ câu", "ttsNope": "Thiết bị này không phát được âm thanh — hãy hiện chữ lớn."}, "de": {"title": "Koreanische Alltagsphrasen", "btn": "Koreanische Alltagsphrasen öffnen", "lede": "12 praktische koreanische Sätze für Shopping, Restaurant und unterwegs. Mit 🔊 anhören oder eine Karte groß anzeigen.", "all": "Alle", "shop": "Shopping · Handeln", "food": "Restaurant · Café", "move": "Unterwegs · Notfall", "listen": "Anhören", "big": "Groß anzeigen", "back": "Liste", "close": "Schließen", "bigHint": "Zeigen Sie dieses Bild der anderen Person", "speakAria": "Auf Koreanisch anhören", "langLabel": "Sprachversion", "langAria": "Sprachversion der Sätze wählen", "ttsNope": "Sprachausgabe ist auf diesem Gerät nicht verfügbar — zeigen Sie den großen Text."}, "it": {"title": "Frasi coreane utili", "btn": "Apri le frasi coreane utili", "lede": "12 frasi coreane pronte per acquisti, ristoranti e spostamenti. Ascoltale con 🔊 o mostra una scheda a caratteri grandi.", "all": "Tutte", "shop": "Shopping · contrattazione", "food": "Ristorante · bar", "move": "Spostamenti · emergenza", "listen": "Ascolta", "big": "Mostra grande", "back": "Elenco", "close": "Chiudi", "bigHint": "Mostra questo schermo all'altra persona", "speakAria": "Ascolta in coreano", "langLabel": "Lingua delle frasi", "langAria": "Scegli la lingua delle frasi", "ttsNope": "La sintesi vocale non è disponibile su questo dispositivo — mostra il testo grande."}, "ru": {"title": "Полезные корейские фразы", "btn": "Открыть полезные корейские фразы", "lede": "12 корейских фраз для покупок, ресторанов и дороги. Нажмите 🔊, чтобы услышать, или покажите карточку крупным шрифтом.", "all": "Все", "shop": "Покупки · торг", "food": "Ресторан · кафе", "move": "Транспорт · экстренное", "listen": "Слушать", "big": "Показать крупно", "back": "Список", "close": "Закрыть", "bigHint": "Покажите этот экран собеседнику", "speakAria": "Слушать на корейском", "langLabel": "Язык фраз", "langAria": "Выберите язык фраз", "ttsNope": "На этом устройстве озвучка недоступна — покажите крупный текст."}};
  var spCat = 'all';
  var spLang = null; /* language picked inside the phrase modal (defaults to the site language) */
  var SP_ORDER = ['ko', 'en', 'ja', 'zh', 'fr', 'th', 'vi', 'de', 'it', 'ru'];
  var SP_HTML_LANG = { ko: 'ko', en: 'en', ja: 'ja', zh: 'zh-Hans', fr: 'fr', th: 'th', vi: 'vi', de: 'de', it: 'it', ru: 'ru' };

  function spCur() { return (spLang && SP_TEXT[spLang]) ? spLang : state.lang; }
  function spT() { return SP_TEXT[spCur()] || SP_TEXT.en || SP_TEXT.ko; }
  function spLangList() {
    var out = [];
    for (var i = 0; i < SP_ORDER.length; i++) {
      var code = SP_ORDER[i], o = null;
      for (var j = 0; j < D.langs.length; j++) if (D.langs[j].code === code) { o = D.langs[j]; break; }
      if (!o) continue;
      out.push({ code: code, label: o.label || code, htmlLang: o.htmlLang || SP_HTML_LANG[code] || code });
    }
    return out;
  }
  function spEsc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function spHasTTS() {
    return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';
  }
  function spSpeak(text) {
    try {
      if (!spHasTTS()) return false;
      window.speechSynthesis.cancel();
      var u = new window.SpeechSynthesisUtterance(text);
      u.lang = 'ko-KR';
      u.rate = 0.9;
      var vs = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      for (var i = 0; i < vs.length; i++) { if (vs[i] && /^ko/i.test(vs[i].lang || '')) { u.voice = vs[i]; break; } }
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }
  function spPron(p) { return (spCur() === 'ja' && p.kana) ? p.kana : p.rom; }
  function spMean(p) {
    if (spCur() === 'ko') return p.t.en || '';
    return p.t[spCur()] || p.t.en || '';
  }
  function spMeanLangAttr() { return ' lang="' + (spCur() === 'ko' ? 'en' : (SP_HTML_LANG[spCur()] || 'en')) + '"'; }
  function spItemHtml(p, idx) {
    var T = spT();
    var mean = spMean(p);
    return '<article class="sp-item" data-spid="' + spEsc(p.id) + '" data-spcat="' + spEsc(p.cat) + '">' +
      '<p class="sp-ko" lang="ko">' + spEsc(p.ko) + '</p>' +
      '<p class="sp-say">' + spEsc(spPron(p)) + '</p>' +
      (mean ? '<p class="sp-mean"' + spMeanLangAttr() + '>' + spEsc(mean) + '</p>' : '') +
      '<div class="sp-btns">' +
        '<button type="button" class="sp-btn sp-speak" data-spspeak="' + idx + '" aria-label="' + spEsc(T.speakAria + ': ' + p.ko) + '">🔊 ' + spEsc(T.listen) + '</button>' +
        '<button type="button" class="sp-btn sp-bigbtn" data-spbig="' + idx + '" aria-label="' + spEsc(T.big + ': ' + p.ko) + '">🔎 ' + spEsc(T.big) + '</button>' +
      '</div></article>';
  }
  function spLangsHtml() {
    var T = spT(), cur = spCur(), list = spLangList();
    return '<div class="sp-langs">' +
        '<p class="sp-langs-lbl">🌐 ' + spEsc(T.langLabel) + '</p>' +
        '<div class="sp-langrow" role="group" aria-label="' + spEsc(T.langAria) + '">' +
          list.map(function (l) {
            var on = l.code === cur;
            return '<button type="button" class="sp-lang' + (on ? ' is-on' : '') + '" data-splang="' + l.code + '" lang="' + l.htmlLang + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
              '<span class="sp-lang-flag" aria-hidden="true">' + spEsc(LANG_FLAG[l.code] || '🌐') + '</span>' + spEsc(l.label) + '</button>';
          }).join('') +
        '</div></div>';
  }
  function spChipsHtml() {
    var T = spT();
    var keys = ['all'].concat(SP_CATS);
    return keys.map(function (k) {
      var on = spCat === k;
      var label = k === 'all' ? T.all : T[k];
      return '<button type="button" class="sp-cat' + (on ? ' is-on' : '') + '" data-spcat="' + k + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
        SP_CAT_ICON[k] + ' ' + spEsc(label) + '</button>';
    }).join('');
  }
  function speechModalHtml() {
    var T = spT();
    return '<div class="sp-head"><h3 class="sp-title">🗣️ ' + spEsc(T.title) + '</h3>' +
        '<button type="button" class="sp-close" data-act="modal-close" aria-label="' + spEsc(T.close) + '" title="' + spEsc(T.close) + '">✕</button></div>' +
      '<p class="sp-lede">' + spEsc(T.lede) + '</p>' +
      spLangsHtml() +
      '<div class="sp-cats" role="group" aria-label="' + spEsc(T.title) + '">' + spChipsHtml() + '</div>' +
      '<div class="sp-list" id="spList">' + SP_PHRASES.map(spItemHtml).join('') + '</div>';
  }
  function speechBigHtml(p, idx) {
    var T = spT();
    var mean = spMean(p);
    return '<div class="sp-bighead">' +
        '<button type="button" class="sp-back" id="spBackBtn">← ' + spEsc(T.back) + '</button>' +
        '<span class="sp-gap"></span>' +
        '<button type="button" class="sp-close" data-act="modal-close" aria-label="' + spEsc(T.close) + '" title="' + spEsc(T.close) + '">✕</button></div>' +
      '<div class="sp-bigwrap">' +
        '<p class="sp-big-ko" lang="ko">' + spEsc(p.ko) + '</p>' +
        '<p class="sp-big-say">' + spEsc(spPron(p)) + '</p>' +
        (mean ? '<p class="sp-big-mean"' + spMeanLangAttr() + '>' + spEsc(mean) + '</p>' : '') +
        '<p class="sp-big-hint">' + spEsc(T.bigHint) + '</p>' +
      '</div>' +
      '<button type="button" class="sp-btn sp-speak sp-big-speak" data-spspeak="' + idx + '" aria-label="' + spEsc(T.speakAria + ': ' + p.ko) + '">🔊 ' + spEsc(T.listen) + '</button>';
  }
  function spWire(root) {
    var cats = root.querySelector('.sp-cats');
    if (cats) {
      cats.addEventListener('click', function (ev) {
        var b = ev.target && ev.target.closest ? ev.target.closest('.sp-cat') : null;
        if (!b) return;
        spCat = b.getAttribute('data-spcat') || 'all';
        var btns = cats.querySelectorAll('.sp-cat');
        for (var i = 0; i < btns.length; i++) {
          var on = btns[i].getAttribute('data-spcat') === spCat;
          btns[i].classList.toggle('is-on', on);
          btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
        }
        var items = root.querySelectorAll('.sp-item');
        for (var j = 0; j < items.length; j++) {
          if (spCat === 'all' || items[j].getAttribute('data-spcat') === spCat) items[j].removeAttribute('hidden');
          else items[j].setAttribute('hidden', '');
        }
      });
    }
    root.addEventListener('click', function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      var lgb = t.closest('[data-splang]');
      if (lgb) { spSetLang(lgb.getAttribute('data-splang')); return; }
      var spk = t.closest('[data-spspeak]');
      if (spk) {
        var i1 = parseInt(spk.getAttribute('data-spspeak'), 10);
        if (SP_PHRASES[i1] && !spSpeak(SP_PHRASES[i1].ko)) {
          var TT = SP_TEXT[spCur()] || SP_TEXT.en || SP_TEXT.ko;
          showToast(TT.ttsNope || TT.listen || '');
        }
        return;
      }
      var big = t.closest('[data-spbig]');
      if (big) {
        var i2 = parseInt(big.getAttribute('data-spbig'), 10);
        if (SP_PHRASES[i2]) openSpeechBig(SP_PHRASES[i2], i2);
        return;
      }
      if (t.closest('#spBackBtn')) { openSpeechModal(true); return; }
    });
  }
  function spSetLang(lc) {
    if (!lc || !SP_TEXT[lc] || lc === spCur()) return;
    spLang = lc;
    var old = modal.querySelector('.modal-panel.sp-card');
    var top = old ? old.scrollTop : 0;
    openSpeechModal(true);
    var pan = modal.querySelector('.modal-panel.sp-card');
    if (pan) pan.scrollTop = top;
    var chip = modal.querySelector('.sp-lang[data-splang="' + lc + '"]');
    if (chip) { try { chip.focus({ preventScroll: true }); } catch (e) { try { chip.focus(); } catch (e2) { /* ignore */ } } }
  }
  function openSpeechModal(keepLang) {
    if (!keepLang) spLang = state.lang;
    openModal(speechModalHtml());
    var panel = modal.querySelector('.modal-panel');
    if (panel) {
      panel.classList.add('sp-card');
      panel.setAttribute('aria-label', spT().title);
      spWire(panel);
    }
  }
  function openSpeechBig(p, idx) {
    openModal(speechBigHtml(p, idx));
    var panel = modal.querySelector('.modal-panel');
    if (panel) {
      panel.classList.add('sp-card');
      panel.classList.add('sp-bigcard');
      panel.setAttribute('aria-label', p.ko);
      spWire(panel);
    }
  }
  var spFabBtn = document.getElementById('spFab');
  if (spFabBtn) spFabBtn.addEventListener('click', function () { openSpeechModal(false); });

  /* ---------- share: copy link / native share / local QR ---------- */
  var toastTimer = null;
  function showToast(msg) {
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
  }
  function shareUrl() {
    return SITE_URL + '?lang=' + encodeURIComponent(state.lang);
  }
  function selectShareUrl() {
    var el = document.getElementById('shareUrl');
    if (el && window.getSelection && document.createRange) {
      try {
        var r = document.createRange(); r.selectNodeContents(el);
        var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      } catch (e) { /* ignore */ }
    }
  }
  function legacyCopy() {
    try {
      var ta = document.createElement('textarea');
      ta.value = shareUrl();
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '-1000px'; ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select(); ta.setSelectionRange(0, ta.value.length);
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return !!ok;
    } catch (e) { return false; }
  }
  function copyLink(silent) {
    var sh = c().share || {};
    if (legacyCopy()) {
      if (!silent) showToast(sh.copied || 'Link copied');
      return;
    }
    /* copy blocked on this screen: show the link as selectable text so it can be long-pressed */
    if (modal.hidden) openShareModal();
    selectShareUrl();
    showToast(sh.copyFail || 'Copy the link');
  }
  function shareNative() {
    var sh = c().share || {};
    if (navigator.share) {
      try {
        navigator.share({ title: c().meta.title, text: sh.text || '', url: shareUrl() }).catch(function (e) {
          if (e && e.name === 'AbortError') return;
          copyLink();
        });
      } catch (e) { copyLink(); }
    } else {
      copyLink(true);
      showToast(sh.nativeUnavailable || sh.copied || 'Link copied');
    }
  }
  function openShareModal() {
    var sh = c().share || {};
    openModal('<div class="modal-head"><h3>' + esc(sh.title || 'Share') + '</h3>' +
      '<button type="button" class="btn ghost" data-act="modal-close">' + esc(sh.close || 'Close') + '</button></div>' +
      '<div class="share-modal">' +
        '<div class="qr-frame"><img class="qr-img" id="shareQr" src="' + QR_SRC + '" alt="' + esc((sh.qrTitle || 'QR code') + ' — ' + shareUrl()) + '"></div>' +
        '<p class="qr-note">' + esc(sh.qrNote || '') + '</p>' +
        '<div class="share-url"><span class="share-url-lbl">' + esc(sh.urlLabel || 'Link') + '</span>' +
        '<span class="share-url-val" id="shareUrl">' + esc(shareUrl()) + '</span></div>' +
        '<div class="share-modal-btns">' +
          '<button type="button" class="btn key" data-act="share-copy">' + esc(sh.copy || 'Copy link') + '</button>' +
          '<button type="button" class="btn ghost" data-act="share-native">' + esc(sh.native || 'Share') + '</button>' +
        '</div>' +
      '</div>');
    var panel = modal.querySelector('.modal-panel');
    if (panel) panel.classList.add('panel-share');
  }
  /* ---------- subway full-screen viewer ---------- */
  var subfs = null;
  var subfsHistBack = 0;
  function subStationInfo(key) {
    var S = D.subway, tx = c().subway, ix = subIx();
    var ids = ix.serves[key] || [];
    var lines = ids.map(function (id) { return ix.line[id]; });
    var badges = (S.extra && S.extra[key]) || [];
    var hint = (S.hints && S.hints.indexOf(key) >= 0) ? ((tx.hints && tx.hints[key]) || '') : '';
    return { key: key, name: subName(key), lines: lines, badges: badges, hint: hint };
  }
  function subSheetHtml(key) {
    var info = subStationInfo(key), tx = c().subway, S = D.subway;
    var ln = info.lines.map(function (line) {
      return '<span class="subfs-line"><i style="background:' + line.color + '" aria-hidden="true"></i>' +
        esc((tx.lineNames && tx.lineNames[line.id]) || line.badge) + '</span>';
    }).join('');
    var bx = info.badges.length ? '<div class="subfs-transfer"><span class="subfs-tr-lbl">' + esc(tx.transfer || '') + '</span>' +
      info.badges.map(function (k) {
        var lt = (S.lightBadges || []).indexOf(k) >= 0;
        return '<span class="subfs-badge' + (lt ? ' dark' : '') + '" style="background:' + ((S.badgeColors || {})[k] || '#44536B') + '">' + esc(badgeText(k)) + '</span>';
      }).join('') + '</div>' : '';
    return '<div class="subfs-sheet-head"><div class="subfs-sheet-t"><span class="subfs-sheet-k">' + esc(tx.linesLabel || '') + '</span>' +
      '<strong class="subfs-sheet-name">' + esc(info.name) + '</strong></div>' +
      '<button type="button" class="subfs-sheet-x" data-act="subfs-stclose" aria-label="' + esc(tx.stClose || tx.close || 'Close') + '">✕</button></div>' +
      '<div class="subfs-lines">' + ln + '</div>' + bx +
      (info.hint ? '<p class="subfs-nearby"><b>' + esc(tx.nearby || '') + '</b>' + esc(info.hint) + '</p>' : '') +
      '<div class="subfs-setrow">' +
        '<button type="button" class="subfs-setbtn from" data-act="subfs-setfrom" data-station="' + esc(key) + '"><i class="sub-dot-a" aria-hidden="true"></i>' + esc(tx.setFrom || '') + '</button>' +
        '<button type="button" class="subfs-setbtn to" data-act="subfs-setto" data-station="' + esc(key) + '"><i class="sub-dot-b" aria-hidden="true"></i>' + esc(tx.setTo || '') + '</button>' +
      '</div>';
  }
  function openSubwayModal(stKey) {
    var tx = c().subway, S = D.subway;
    subEnsurePlan();
    var vbW = S.w, vbH = S.h;
    var html = '<div class="subfs" id="subfs">' +
      '<div class="subfs-head">' +
        '<div class="subfs-title"><span class="subfs-ico" aria-hidden="true">🚇</span><h3>' + esc(tx.fsTitle || tx.title) + '</h3></div>' +
        '<button type="button" class="subfs-close" data-act="modal-close" aria-label="' + esc(tx.close) + '" title="' + esc(tx.close) + '">✕</button>' +
      '</div>' +
      '<div class="subfs-hint" id="subfsHint" aria-hidden="true">' + esc(tx.pan || '') + '</div>' +
      '<div class="subfs-stage" id="subfsStage">' +
        '<div class="subfs-canvas" id="subfsCanvas">' + subwaySVG(true) + '</div>' +
        '<div class="subfs-ctrls">' +
          '<button type="button" class="subfs-ctl subfs-fit" data-act="subfs-fit" aria-label="' + esc(tx.fit) + '" title="' + esc(tx.fit) + '">' + esc(tx.fit) + '</button>' +
        '</div>' +
        '<div class="subfs-pct" id="subfsPct" aria-hidden="true">100%</div>' +
      '</div>' +
      '<div class="subfs-foot"><div class="subfs-legend" id="subfsLegend">' + subLegendHtml() + '</div></div>' +
      '<div class="subfs-sheet" id="subfsSheet" role="region" hidden></div>' +
      '</div>';
    openModal(html);
    if (modalReturnFocus === document.body) modalReturnFocus = document.querySelector('#sec-subway .sub-zoom-btn') || modalReturnFocus;
    modal.classList.add('modal-subfs');
    var panel = modal.querySelector('.modal-panel');
    if (panel) { panel.classList.add('panel-subfs'); panel.setAttribute('aria-label', tx.fsTitle || tx.title); }
    var stage = document.getElementById('subfsStage');
    var canvas = document.getElementById('subfsCanvas');
    var sheet = document.getElementById('subfsSheet');
    var svg = canvas ? canvas.querySelector('svg') : null;
    if (!stage || !canvas || !svg) return;
    svg.style.width = vbW + 'px'; svg.style.height = vbH + 'px';
    var sb = { vbW: vbW, vbH: vbH, s: 1, x: 0, y: 0, fit: 1, fitW: 1, min: 0.2, max: 6, sel: null, drag: null, pinch: null, dragAt: 0, hist: false, onResize: null, anim: 0, glide: 0, lastTap: null, cleanup: null };
    subfs = sb;
    try {
      if (window.history && history.pushState) { history.pushState({ kagSubwayFs: 1 }, ''); sb.hist = true; }
    } catch (e) { /* ignore */ }
    var EDGE = 10;
    function sz() { return { w: stage.clientWidth || 1, h: stage.clientHeight || 1 }; }
    function clampXY() {
      var r = sz(), sw = sb.vbW * sb.s, sh = sb.vbH * sb.s;
      if (sw <= r.w) sb.x = (r.w - sw) / 2; else sb.x = Math.min(EDGE, Math.max(r.w - sw - EDGE, sb.x));
      if (sh <= r.h) sb.y = (r.h - sh) / 2; else sb.y = Math.min(EDGE, Math.max(r.h - sh - EDGE, sb.y));
    }
    function apply() {
      clampXY();
      canvas.style.transform = 'translate(' + sb.x.toFixed(2) + 'px,' + sb.y.toFixed(2) + 'px) scale(' + sb.s.toFixed(4) + ')';
      var pct = document.getElementById('subfsPct');
      if (pct) pct.textContent = Math.round(sb.s / sb.fit * 100) + '%';
    }
    function stopAnim() { if (sb.anim) { cancelAnimationFrame(sb.anim); sb.anim = 0; } }
    function stopGlide() { if (sb.glide) { cancelAnimationFrame(sb.glide); sb.glide = 0; } }
    /* navi-style eased zoom (double-tap, Fit, keyboard) */
    function animateTo(ns, nx, ny, dur) {
      stopAnim();
      if (isReduced()) { sb.s = ns; sb.x = nx; sb.y = ny; apply(); return; }
      var s0 = sb.s, x0 = sb.x, y0 = sb.y, t0 = Date.now();
      dur = dur || 190;
      function step() {
        if (subfs !== sb) { sb.anim = 0; return; }
        var p = Math.min(1, (Date.now() - t0) / dur);
        var e = 1 - Math.pow(1 - p, 3);
        sb.s = s0 + (ns - s0) * e;
        sb.x = x0 + (nx - x0) * e;
        sb.y = y0 + (ny - y0) * e;
        apply();
        sb.anim = p < 1 ? requestAnimationFrame(step) : 0;
      }
      sb.anim = requestAnimationFrame(step);
    }
    /* navi-style momentum after a flick drag */
    function glide(vx, vy) {
      stopGlide();
      if (isReduced()) return;
      var last = Date.now();
      function step() {
        if (subfs !== sb) { sb.glide = 0; return; }
        var t = Date.now(), dt = Math.min(32, t - last); last = t;
        sb.x += vx * dt; sb.y += vy * dt;
        apply();
        var dc = Math.pow(0.93, dt / 16.7);
        vx *= dc; vy *= dc;
        sb.glide = (Math.abs(vx) > 0.02 || Math.abs(vy) > 0.02) ? requestAnimationFrame(step) : 0;
      }
      sb.glide = requestAnimationFrame(step);
    }
    function metrics() {
      var r = sz(), pad = 14;
      var fw = (r.w - pad * 2) / sb.vbW, fh = (r.h - pad * 2) / sb.vbH;
      sb.fitW = fw;
      sb.fit = Math.min(fw, fh);
      sb.min = sb.fit * 0.98;
      sb.max = Math.max(sb.fit * 7, fw * 4);
    }
    function initialView() {
      metrics();
      var r = sz();
      var s0 = sb.fitW;
      if (s0 > sb.fit * 1.9) s0 = sb.fit * 1.9; /* wide screen: keep the diagram a comfortable size, scroll vertically */
      sb.s = Math.max(sb.min, Math.min(sb.max, s0));
      sb.base = sb.s;
      sb.x = (r.w - sb.vbW * sb.s) / 2;
      sb.y = EDGE;
      apply();
    }
    function zoomAt(factor, cx, cy, animate) {
      stopAnim(); stopGlide();
      var ns = Math.max(sb.min, Math.min(sb.max, sb.s * factor));
      if (Math.abs(ns - sb.s) < 1e-4) return;
      var k = ns / sb.s;
      var nx = cx - (cx - sb.x) * k, ny = cy - (cy - sb.y) * k;
      hideHint();
      if (animate) { animateTo(ns, nx, ny, 190); return; }
      sb.x = nx; sb.y = ny; sb.s = ns;
      apply();
    }
    function zoomCenter(f) { zoomAt(f, sz().w / 2, sz().h / 2, true); }
    function fitAll(animate) {
      stopAnim(); stopGlide();
      metrics();
      var r = sz();
      var ns = sb.fit, nx = (r.w - sb.vbW * ns) / 2, ny = (r.h - sb.vbH * ns) / 2;
      hideHint();
      if (animate !== false) { animateTo(ns, nx, ny, 200); return; }
      sb.s = ns; sb.x = nx; sb.y = ny;
      apply();
    }
    function panBy(dx, dy) { stopAnim(); stopGlide(); sb.x += dx; sb.y += dy; hideHint(); apply(); }
    function hideHint() { var h = document.getElementById('subfsHint'); if (h) h.classList.add('off'); }
    function selectStation(key) {
      sb.sel = key || null;
      Array.prototype.forEach.call(canvas.querySelectorAll('.sub-node.sel'), function (n) { n.classList.remove('sel'); });
      if (!key) { sheet.hidden = true; sheet.innerHTML = ''; return; }
      var nodes = canvas.querySelectorAll('.sub-node[data-station="' + key + '"]');
      Array.prototype.forEach.call(nodes, function (n) { n.classList.add('sel'); });
      sheet.innerHTML = subSheetHtml(key);
      sheet.hidden = false;
      var first = nodes[0] && nodes[0].querySelector('.sub-dot');
      if (first) {
        var bb = first.getBoundingClientRect(), st = stage.getBoundingClientRect();
        var lowY = st.bottom - sheet.offsetHeight - 12, topY = st.top + 56;
        var cx = bb.left + bb.width / 2, cy = bb.top + bb.height / 2;
        if (cy > lowY) sb.y -= (cy - lowY);
        else if (cy < topY) sb.y += (topY - cy);
        if (cx < st.left + 24) sb.x += (st.left + 24 - cx);
        else if (cx > st.right - 24) sb.x -= (cx - (st.right - 24));
        apply();
      }
    }
    sb.api = { zoomCenter: zoomCenter, zoomAt: zoomAt, fitAll: fitAll, pan: panBy, select: selectStation };

    /* drag pan · pinch zoom · wheel zoom · double-tap zoom */
    var pts = {};
    function pcount() { return Object.keys(pts).length; }
    stage.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (e.target && e.target.closest && e.target.closest('.subfs-ctrls')) return;
      stopAnim(); stopGlide();
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      hideHint();
      var ids = Object.keys(pts);
      if (ids.length === 1) {
        sb.drag = { x: e.clientX, y: e.clientY, sx: sb.x, sy: sb.y, moved: false, lx: e.clientX, ly: e.clientY, lt: Date.now(), vx: 0, vy: 0 };
        sb.pinch = null;
        sb.tap = { id: e.pointerId, x: e.clientX, y: e.clientY, t: Date.now(), moved: false, type: e.pointerType, node: !!(e.target && e.target.closest && e.target.closest('.sub-node')) };
      } else if (ids.length === 2) {
        sb.tap = null;
        sb.lastTap = null;
        /* capture only once a gesture really starts — capturing on pointerdown retargets the click away from station nodes */
        ids.forEach(function (id) { try { stage.setPointerCapture(Number(id)); } catch (err) { /* ignore */ } });
        var a = pts[ids[0]], b = pts[ids[1]];
        sb.pinch = { d: Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y)), s: sb.s, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2, x: sb.x, y: sb.y };
        sb.drag = null;
        sb.dragAt = Date.now();
      }
    });
    stage.addEventListener('pointermove', function (e) {
      if (!pts[e.pointerId]) return;
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (sb.pinch && pcount() >= 2) {
        var ids = Object.keys(pts), a = pts[ids[0]], b = pts[ids[1]];
        var d = Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y));
        if (sb.pinch.d > 0) {
          var ns = Math.max(sb.min, Math.min(sb.max, sb.pinch.s * d / sb.pinch.d));
          var k = ns / sb.pinch.s;
          var r = stage.getBoundingClientRect();
          var mx = (a.x + b.x) / 2 - r.left, my = (a.y + b.y) / 2 - r.top;
          var ox = sb.pinch.mx - r.left, oy = sb.pinch.my - r.top;
          sb.s = ns;
          sb.x = mx - (ox - sb.pinch.x) * k;
          sb.y = my - (oy - sb.pinch.y) * k;
          sb.dragAt = Date.now();
          apply();
        }
        return;
      }
      if (!sb.drag) return;
      var dx = e.clientX - sb.drag.x, dy = e.clientY - sb.drag.y;
      if (sb.tap && sb.tap.id === e.pointerId && Math.abs(dx) + Math.abs(dy) > 8) sb.tap.moved = true;
      if (!sb.drag.moved && Math.abs(dx) + Math.abs(dy) > 5) {
        sb.drag.moved = true;
        try { stage.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      }
      if (sb.drag.moved) {
        var dg = sb.drag, now = Date.now(), dt = now - dg.lt;
        if (dt > 4) {
          dg.vx = (e.clientX - dg.lx) / dt; dg.vy = (e.clientY - dg.ly) / dt;
          dg.lx = e.clientX; dg.ly = e.clientY; dg.lt = now;
        }
        sb.x = dg.sx + dx; sb.y = dg.sy + dy;
        sb.dragAt = now;
        apply();
      }
    });
    function endPtr(e) {
      if (!pts[e.pointerId]) return;
      delete pts[e.pointerId];
      var wasPinch = !!sb.pinch, now = Date.now();
      if (pcount() < 2) sb.pinch = null;
      if (sb.drag && sb.drag.moved) {
        sb.dragAt = now;
        var dg0 = sb.drag;
        if (!wasPinch && e.type === 'pointerup' && now - dg0.lt < 70) {
          var sp = Math.sqrt(dg0.vx * dg0.vx + dg0.vy * dg0.vy);
          if (sp > 0.12) glide(Math.max(-2.4, Math.min(2.4, dg0.vx)) * 0.9, Math.max(-2.4, Math.min(2.4, dg0.vy)) * 0.9);
        }
      }
      /* touch double-tap zoom (pointer events carry no dblclick on mobile) */
      if (e.type === 'pointerup' && sb.tap && sb.tap.id === e.pointerId) {
        var tp = sb.tap; sb.tap = null;
        if (!tp.moved && !tp.node && tp.type !== 'mouse' && now - tp.t < 300 && !wasPinch) {
          var lt = sb.lastTap;
          if (lt && now - lt.t < 330 && Math.abs(tp.x - lt.x) < 32 && Math.abs(tp.y - lt.y) < 32) {
            sb.lastTap = null;
            sb.dragAt = now;
            var rr = stage.getBoundingClientRect(), zx = tp.x - rr.left, zy = tp.y - rr.top;
            if (sb.s > (sb.base || sb.fitW) * 1.3) fitAll(true); else zoomAt(1.75, zx, zy, true);
          } else {
            sb.lastTap = { x: tp.x, y: tp.y, t: now };
          }
        }
      }
      if (pcount() === 0) sb.drag = null;
      else if (pcount() === 1) {
        var id = Object.keys(pts)[0], p = pts[id];
        sb.drag = { x: p.x, y: p.y, sx: sb.x, sy: sb.y, moved: true, lx: p.x, ly: p.y, lt: now, vx: 0, vy: 0 };
      }
    }
    stage.addEventListener('pointerup', endPtr);
    stage.addEventListener('pointercancel', endPtr);
    stage.addEventListener('wheel', function (e) {
      e.preventDefault();
      stopAnim(); stopGlide();
      var r = stage.getBoundingClientRect();
      var f = Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0015));
      zoomAt(Math.max(0.5, Math.min(2, f)), e.clientX - r.left, e.clientY - r.top);
    }, { passive: false });
    stage.addEventListener('dblclick', function (e) {
      if (e.target && e.target.closest && e.target.closest('.sub-node,.subfs-ctrls')) return;
      var r = stage.getBoundingClientRect();
      if (sb.s > (sb.base || sb.fitW) * 1.3) fitAll(true); else zoomAt(1.75, e.clientX - r.left, e.clientY - r.top, true);
    });
    stage.addEventListener('click', function (e) {
      if (Date.now() - (sb.dragAt || 0) < 350) return;
      if (e.target && e.target.closest && e.target.closest('.sub-node,.subfs-ctrls')) return;
      if (sb.sel) selectStation(null);
    });
    sb.onResize = function () {
      stopAnim(); stopGlide();
      var oldFit = sb.fit;
      metrics();
      if (oldFit > 0) { var rr = sb.fit / oldFit; sb.s = Math.max(sb.min, Math.min(sb.max, sb.s * rr)); sb.base = (sb.base || oldFit) * rr; }
      apply();
    };
    sb.cleanup = function () { stopAnim(); stopGlide(); };
    window.addEventListener('resize', sb.onResize);
    initialView();
    setTimeout(function () { hideHint(); }, 4500);
    if (stKey) {
      var hasNode = canvas.querySelector('.sub-node[data-station="' + stKey + '"]');
      if (hasNode) selectStation(stKey);
    }
  }
  function closeSubwayModal(fromPop) {
    teardownSubfs(!!fromPop);
    closeModal();
  }
  function subwayStationAct(key) {
    if (!key) return;
    if (subfs) {
      if (Date.now() - (subfs.dragAt || 0) < 350) return;
      subfs.api.select(key);
      return;
    }
    openSubwayModal(key);
  }
  window.addEventListener('popstate', function () {
    if (subfsHistBack > 0) { subfsHistBack--; return; }
    if (subfs) closeSubwayModal(true);
  });
  /* ---------- terminal map (#sec-maps): navi-style pinch / double-tap / drag zoom, no +/- buttons ----------
     At 1x a one-finger swipe still scrolls the page; a two-finger touch starts pinch zoom. Once zoomed,
     one-finger drag pans and a small ⟲ reset chip appears. Zoom survives re-renders (pin select, language). */
  var MAP_NAV = { key: '', s: 1, x: 0, y: 0, dragAt: 0, lastTap: null, lastClick: null, touchAt: 0 };
  var mapNavApi = null;
  var MAP_NAV_MAX = 5;
  function initMapNav() {
    var stage = document.getElementById('mapStage');
    mapNavApi = null;
    if (!stage) return;
    var wrap = stage.querySelector('.map-zoom');
    var svg = wrap ? wrap.querySelector('svg') : null;
    if (!wrap || !svg) return;
    var mz = MAP_NAV;
    var navKey = state.terminal + '|' + state.cat;
    if (mz.key !== navKey) { mz.key = navKey; mz.s = 1; mz.x = 0; mz.y = 0; }
    if (!(mz.s >= 1)) { mz.s = 1; mz.x = 0; mz.y = 0; }
    var resetBtn = stage.querySelector('.map-reset');
    var animT = 0, glide = 0;
    var touch = { mode: null, x: 0, y: 0, sx: 0, sy: 0, moved: false, t0: 0, pinch: null, lx: 0, ly: 0, lt: 0, vx: 0, vy: 0 };
    var mouse = { drag: null };
    function nowMs() { return Date.now(); }
    function dims() { return { w: wrap.clientWidth || 1, h: wrap.clientHeight || 1 }; }
    function direct() { wrap.classList.remove('is-anim'); if (animT) { clearTimeout(animT); animT = 0; } }
    function stopGlide() { if (glide) { cancelAnimationFrame(glide); glide = 0; } }
    function clamp() {
      if (mz.s <= 1.001) { mz.s = 1; mz.x = 0; mz.y = 0; return; }
      var d = dims(), sw = d.w * mz.s, sh = d.h * mz.s;
      mz.x = Math.min(0, Math.max(d.w - sw, mz.x));
      mz.y = Math.min(0, Math.max(d.h - sh, mz.y));
    }
    function apply() {
      clamp();
      wrap.style.transform = 'translate(' + mz.x.toFixed(2) + 'px,' + mz.y.toFixed(2) + 'px) scale(' + mz.s.toFixed(4) + ')';
      var on = mz.s > 1.001;
      stage.classList.toggle('is-zoomed', on);
      if (resetBtn) resetBtn.hidden = !on;
    }
    function local(clientX, clientY) {
      var sr = stage.getBoundingClientRect();
      return { x: clientX - sr.left - wrap.offsetLeft, y: clientY - sr.top - wrap.offsetTop };
    }
    function glideBy(vx, vy) {
      stopGlide();
      if (isReduced()) return;
      var last = nowMs();
      function step() {
        if (MAP_NAV !== mz || !document.contains(wrap)) { glide = 0; return; }
        var t = nowMs(), dt = Math.min(32, t - last); last = t;
        mz.x += vx * dt; mz.y += vy * dt;
        apply();
        var dc = Math.pow(0.93, dt / 16.7);
        vx *= dc; vy *= dc;
        glide = (Math.abs(vx) > 0.02 || Math.abs(vy) > 0.02) ? requestAnimationFrame(step) : 0;
      }
      glide = requestAnimationFrame(step);
    }
    function zoomAt(factor, cx, cy, animate) {
      stopGlide();
      var ns = Math.max(1, Math.min(MAP_NAV_MAX, mz.s * factor));
      if (Math.abs(ns - mz.s) < 0.001) return;
      var k = ns / mz.s;
      var nx = cx - (cx - mz.x) * k, ny = cy - (cy - mz.y) * k;
      direct();
      mz.s = ns; mz.x = nx; mz.y = ny;
      if (animate && !isReduced()) {
        wrap.classList.add('is-anim');
        animT = setTimeout(function () { wrap.classList.remove('is-anim'); animT = 0; }, 250);
      }
      apply();
    }
    function reset(animate) {
      stopGlide();
      direct();
      mz.s = 1; mz.x = 0; mz.y = 0;
      if (animate && !isReduced()) {
        wrap.classList.add('is-anim');
        animT = setTimeout(function () { wrap.classList.remove('is-anim'); animT = 0; }, 250);
      }
      apply();
    }
    function dblZoom(clientX, clientY) {
      var q = local(clientX, clientY);
      if (mz.s >= MAP_NAV_MAX - 0.05) reset(true);
      else zoomAt(mz.s <= 1.001 ? 2.4 : 1.9, q.x, q.y, true);
    }
    apply();

    /* ----- touch: pinch (2 fingers) always; drag-pan only while zoomed; double-tap zoom ----- */
    stage.addEventListener('touchstart', function (e) {
      mz.touchAt = nowMs();
      mz.lastClick = null;
      if (e.touches.length >= 2) {
        if (e.cancelable) { try { e.preventDefault(); } catch (err) { /* ignore */ } }
        direct(); stopGlide();
        touch.mode = 'pinch'; touch.moved = true; mz.lastTap = null;
        var a = e.touches[0], b = e.touches[1];
        var mx = (a.clientX + b.clientX) / 2, my = (a.clientY + b.clientY) / 2;
        var dx0 = a.clientX - b.clientX, dy0 = a.clientY - b.clientY;
        var p0 = local(mx, my);
        touch.pinch = { d0: Math.sqrt(dx0 * dx0 + dy0 * dy0) || 1, s0: mz.s, x0: mz.x, y0: mz.y, px: p0.x, py: p0.y };
        return;
      }
      if (e.touches.length === 1) {
        var c = e.touches[0];
        if (mz.s > 1.001) {
          direct(); stopGlide();
          mz.lastTap = null;
          touch.mode = 'drag'; touch.x = c.clientX; touch.y = c.clientY; touch.sx = mz.x; touch.sy = mz.y;
          touch.moved = false; touch.t0 = nowMs(); touch.lx = c.clientX; touch.ly = c.clientY; touch.lt = nowMs(); touch.vx = 0; touch.vy = 0;
          return;
        }
        /* 1x: let the browser scroll the page; watch for a double tap */
        touch.mode = 'idle'; touch.x = c.clientX; touch.y = c.clientY; touch.t0 = nowMs(); touch.moved = false;
        var lt = mz.lastTap;
        if (lt && nowMs() - lt.t < 320 && Math.abs(c.clientX - lt.x) < 30 && Math.abs(c.clientY - lt.y) < 30) {
          if (e.cancelable) { try { e.preventDefault(); } catch (err) { /* ignore */ } }
          mz.lastTap = null; touch.mode = 'tapzoom';
          dblZoom(c.clientX, c.clientY);
        }
      }
    }, { passive: false });
    stage.addEventListener('touchmove', function (e) {
      if (touch.mode === 'pinch' && e.touches.length >= 2) {
        if (e.cancelable) { try { e.preventDefault(); } catch (err) { /* ignore */ } }
        var a = e.touches[0], b = e.touches[1];
        var dx = a.clientX - b.clientX, dy = a.clientY - b.clientY;
        var d = Math.sqrt(dx * dx + dy * dy);
        var p = touch.pinch;
        var ns = Math.max(1, Math.min(MAP_NAV_MAX, p.s0 * d / p.d0));
        var k = ns / p.s0;
        var mx = (a.clientX + b.clientX) / 2, my = (a.clientY + b.clientY) / 2;
        var q = local(mx, my);
        mz.s = ns;
        mz.x = q.x - (p.px - p.x0) * k;
        mz.y = q.y - (p.py - p.y0) * k;
        apply();
        return;
      }
      if (touch.mode === 'drag' && e.touches.length === 1) {
        if (e.cancelable) { try { e.preventDefault(); } catch (err) { /* ignore */ } }
        var c = e.touches[0];
        var ddx = c.clientX - touch.x, ddy = c.clientY - touch.y;
        if (!touch.moved && Math.abs(ddx) + Math.abs(ddy) > 5) touch.moved = true;
        if (touch.moved) {
          var tnow = nowMs(), dt = tnow - touch.lt;
          if (dt > 4) {
            touch.vx = (c.clientX - touch.lx) / dt; touch.vy = (c.clientY - touch.ly) / dt;
            touch.lx = c.clientX; touch.ly = c.clientY; touch.lt = tnow;
          }
          mz.x = touch.sx + ddx; mz.y = touch.sy + ddy;
          mz.dragAt = tnow;
          apply();
        }
        return;
      }
      if (touch.mode === 'tapzoom' && e.cancelable) { try { e.preventDefault(); } catch (err) { /* ignore */ } return; }
      if (touch.mode === 'idle' && e.touches.length === 1) {
        var c2 = e.touches[0];
        if (Math.abs(c2.clientX - touch.x) + Math.abs(c2.clientY - touch.y) > 8) { touch.moved = true; mz.lastTap = null; }
      }
    }, { passive: false });
    function touchEnd(e) {
      if (e.touches.length === 0) {
        if (touch.mode === 'drag' && touch.moved) {
          mz.dragAt = nowMs();
          if (nowMs() - touch.lt < 70) {
            var sp = Math.sqrt(touch.vx * touch.vx + touch.vy * touch.vy);
            if (sp > 0.12) glideBy(Math.max(-2.4, Math.min(2.4, touch.vx)) * 0.9, Math.max(-2.4, Math.min(2.4, touch.vy)) * 0.9);
          }
        }
        if (touch.mode === 'idle' && !touch.moved && nowMs() - touch.t0 < 300 && e.changedTouches && e.changedTouches.length === 1) {
          var c = e.changedTouches[0];
          mz.lastTap = { x: c.clientX, y: c.clientY, t: nowMs() };
        }
        touch.mode = null; touch.pinch = null;
      } else if (e.touches.length === 1 && touch.mode === 'pinch') {
        var c2 = e.touches[0];
        touch.mode = 'drag'; touch.x = c2.clientX; touch.y = c2.clientY; touch.sx = mz.x; touch.sy = mz.y;
        touch.moved = true; touch.lt = nowMs(); touch.lx = c2.clientX; touch.ly = c2.clientY; touch.vx = 0; touch.vy = 0;
      }
    }
    stage.addEventListener('touchend', touchEnd);
    stage.addEventListener('touchcancel', function () { touch.mode = null; touch.pinch = null; mz.lastTap = null; });

    /* ----- mouse: drag-pan while zoomed, double-click zoom, wheel (ctrl or while zoomed) ----- */
    stage.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      if (e.target && e.target.closest && e.target.closest('.map-reset')) return;
      if (mz.s <= 1.001) return;
      direct(); stopGlide();
      mouse.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, sx: mz.x, sy: mz.y, moved: false };
      try { stage.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    });
    stage.addEventListener('pointermove', function (e) {
      if (!mouse.drag || e.pointerId !== mouse.drag.id) return;
      var dx = e.clientX - mouse.drag.x, dy = e.clientY - mouse.drag.y;
      if (!mouse.drag.moved && Math.abs(dx) + Math.abs(dy) > 4) mouse.drag.moved = true;
      if (mouse.drag.moved) { mz.dragAt = nowMs(); mz.x = mouse.drag.sx + dx; mz.y = mouse.drag.sy + dy; apply(); }
    });
    function mEnd(e) {
      if (mouse.drag && e.pointerId === mouse.drag.id) { if (mouse.drag.moved) mz.dragAt = nowMs(); mouse.drag = null; }
    }
    stage.addEventListener('pointerup', mEnd);
    stage.addEventListener('pointercancel', mEnd);
    stage.addEventListener('wheel', function (e) {
      if (!e.ctrlKey && mz.s <= 1.001) return; /* 1x: keep normal page scrolling */
      e.preventDefault();
      direct(); stopGlide();
      var q = local(e.clientX, e.clientY);
      var f = Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0015));
      zoomAt(Math.max(0.5, Math.min(2, f)), q.x, q.y, false);
    }, { passive: false });
    /* one capture listener: a drag/swipe never selects the pin under the finger, and a desktop
       double-click zooms (works even when the first click re-rendered the map) */
    stage.addEventListener('click', function (e) {
      if (e.target && e.target.closest && e.target.closest('.map-reset')) return;
      var n = nowMs();
      if (n - mz.dragAt < 350) { e.preventDefault(); e.stopPropagation(); return; }
      if (n - mz.touchAt < 700) return;
      if (e.detail === 0) return;
      var lc = mz.lastClick;
      if (lc && n - lc.t < 330 && Math.abs(e.clientX - lc.x) < 8 && Math.abs(e.clientY - lc.y) < 8) {
        mz.lastClick = null;
        e.preventDefault(); e.stopPropagation();
        dblZoom(e.clientX, e.clientY);
      } else {
        mz.lastClick = { x: e.clientX, y: e.clientY, t: n };
      }
    }, true);

    mapNavApi = {
      reset: function (animate) { reset(animate); },
      reapply: function () { direct(); stopGlide(); apply(); }
    };
  }
  /* ---------- events ---------- */
  function seekVideo(t, step) {
    var a = document.getElementById('kagAudio');
    if (!a) return;
    state.vstep = step || null;
    state.vt = t;
    state.vplaying = true;
    var apply = function () { try { a.currentTime = t; } catch (e) { /* ignore */ } };
    if (a.readyState >= 1) apply(); else a.addEventListener('loadedmetadata', apply, { once: true });
    var p = a.play();
    if (p && p.catch) p.catch(function () { state.vplaying = false; setPlayIcon(); });
    updatePlayerUI(t);
    setPlayIcon();
    var steps = document.querySelectorAll('.vstep');
    for (var i = 0; i < steps.length; i++) {
      var on = steps[i].getAttribute('data-vstep') === state.vstep;
      steps[i].classList.toggle('on', on);
      if (on) steps[i].setAttribute('aria-current', 'true'); else steps[i].removeAttribute('aria-current');
      var h = steps[i].querySelector('.vstep-now');
      if (h && h.parentNode) h.parentNode.removeChild(h);
    }
    if (state.vstep) {
      var cur = document.querySelector('.vstep[data-vstep="' + state.vstep + '"] .vstep-head');
      if (cur) {
        var s = document.createElement('span');
        s.className = 'vstep-now';
        s.textContent = c().videos.nowPlaying;
        cur.appendChild(s);
      }
    }
    var stage = document.getElementById('kagPlayer');
    if (stage) {
      var r = stage.getBoundingClientRect();
      if (r.bottom < 70 || r.top > (window.innerHeight || 800) - 70) stage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  var CLICK_SEL = '[data-tab],[data-seoularea],[data-lang],[data-view],[data-airport],[data-terminal],[data-cat],[data-chk],[data-loc],[data-scroll],[data-act],[data-card],[data-cta],[data-vlang],[data-video],[data-seek],[data-hub],[data-spot],[data-sr],[data-rail-line],[data-rail-dir],[data-bus-region],[data-bus-slot],[data-cardot],[data-carprev],[data-carnext],[data-ktoregion],[data-ktocat],[data-onsreg],[data-festreg],[data-flowact],[data-flowstep],[data-flowspot],[data-walkair],[data-walkorigin],[data-walkdest],[data-walknav],[data-walkstep],[data-twalkplace],[data-twalkorigin],[data-twalkdest],[data-twalknav],[data-twalkstep],[data-more],[data-taxair],[data-taxdest],[data-taxnight],[data-taxkm],[data-taxpick]';

  document.addEventListener('input', function (e) {
    var t = e.target;
    if (!t || !t.id) return;
    if (t.id === 'searchInput') { renderSearchResults(t.value); return; }
    if (t.id === 'busSearch') {
      state.busQuery = t.value;
      updateBusResults();
      var clearBtn = document.querySelector('.bus-clear');
      var showClear = state.busRegion !== 'all' || state.busSlot !== 'all' || !!state.busQuery;
      if (showClear && !clearBtn) {
        var row = t.closest ? t.closest('.bus-search-row') : null;
        if (row) {
          clearBtn = document.createElement('button');
          clearBtn.type = 'button'; clearBtn.className = 'linkbtn bus-clear';
          clearBtn.setAttribute('data-act', 'bus-clear');
          clearBtn.textContent = c().rail.bus.clear;
          row.appendChild(clearBtn);
        }
      } else if (!showClear && clearBtn) { clearBtn.remove(); }
    }
  });

  function setLangMenu(open) {
    var menu = document.getElementById('langMenu'), btn = document.getElementById('langBtn');
    if (!menu || !btn) return;
    state.langOpen = !!open;
    menu.hidden = !open;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      var cur = menu.querySelector('.lang-item[aria-checked="true"]') || menu.querySelector('.lang-item');
      if (cur) setTimeout(function () { try { cur.focus(); } catch (err) { /* ignore */ } }, 0);
    }
  }

  /* affiliate click log — in memory only, no network; QA/console can read window.KAG_AFF.clicks or listen for 'kag-aff-click' */
  var AFF_CLICKS = [];
  window.KAG_AFF = { clicks: AFF_CLICKS };
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[data-aff-key]') : null;
    if (!a) return;
    var rec = { key: a.getAttribute('data-aff-key') || '', slot: a.getAttribute('data-aff-slot') || '', lang: a.getAttribute('data-aff-lang') || state.lang, url: a.href, at: Date.now() };
    AFF_CLICKS.push(rec);
    try { window.dispatchEvent(new CustomEvent('kag-aff-click', { detail: rec })); } catch (err) { /* ignore */ }
  }, true);

  document.addEventListener('click', function (e) {
    var inLangs = e.target && e.target.closest ? e.target.closest('#langs') : null;
    if (state.langOpen && !inLangs) setLangMenu(false);
    /* outbound links open normally and never toggle a surrounding checkbox card */
    if (e.target && e.target.closest && e.target.closest('a[href]')) return;
    var el = e.target && e.target.closest ? e.target.closest(CLICK_SEL) : null;
    if (!el) return;
    var d = el.dataset || {};
    if (d.more) { cxToggle(d.more); return; }
    if (d.tab) {
      var tabChanged = false;
      if (TABS.indexOf(d.tab) >= 0 && d.tab !== state.tab) {
        state.tab = d.tab; ssSet(SESSION.tab, d.tab);
        tabChanged = true;
      }
      if (d.seoularea && KTO_AREA_REGIONS.indexOf(d.seoularea) >= 0 && setKtoRegion(d.seoularea, true)) {
        tabChanged = true;
      }
      if (tabChanged) {
        render();
        revealMaintabs();
      }
      return;
    }
    if (d.seoularea) {
      /* top [서울] / [제주] switch → the ⭐외국인 인기 명소 region filter follows (theme back to 전체) */
      if (KTO_AREA_REGIONS.indexOf(d.seoularea) >= 0 && setKtoRegion(d.seoularea, true)) render();
      return;
    }
    if (d.view) {
      if (VIEWS.indexOf(d.view) >= 0 && d.view !== state.view) {
        state.view = d.view; ssSet(SESSION.view, d.view);
        applyView(); renderHeader();
      }
      return;
    }
    if (d.lang) {
      state.langOpen = false;
      if (d.lang !== state.lang) {
        state.lang = d.lang; ssSet(SESSION.lang, d.lang);
        syncLangUrl();
        if (!safeSession(SESSION.vlang, VLANG_CODES)) {
          state.vlang = defaultVlang(d.lang);
          state.vid = (firstVideo(state.vlang) || {}).id || null;
          state.vstep = null;
          state.vt = 0; state.vplaying = false; state.skipCapture = true;
        }
        render();
      }
      return;
    }
    if (d.vlang) {
      if (d.vlang !== state.vlang) {
        state.vlang = d.vlang; ssSet(SESSION.vlang, d.vlang);
        state.vid = (firstVideo(d.vlang) || {}).id || null;
        state.vstep = null;
        state.vt = 0; state.vplaying = false; state.skipCapture = true;
        render();
      }
      return;
    }
    if (d.video) {
      state.vid = (state.vid === d.video) ? null : d.video;
      state.vstep = null;
      state.vt = 0; state.vplaying = false; state.skipCapture = true;
      render();
      return;
    }
    if (d.seek !== undefined) { seekVideo(parseFloat(d.seek), d.step); return; }
    if (d.act === 'vplay') {
      var au = document.getElementById('kagAudio');
      if (au) {
        if (au.paused || au.ended) {
          if (au.ended) { au.currentTime = 0; state.vt = 0; }
          var pp = au.play();
          if (pp && pp.catch) pp.catch(function () { state.vplaying = false; setPlayIcon(); });
        } else {
          au.pause();
        }
      }
      return;
    }
    if (d.spot) {
      if (state.spot !== d.spot) {
        state.spot = d.spot; ssSet(SESSION.spot, d.spot);
        render();
        var det = document.getElementById('jspotDetail');
        if (det) {
          var r = det.getBoundingClientRect();
          var vh = window.innerHeight || 800;
          if (r.top > vh - 120 || r.top < 60) det.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
      return;
    }
    if (d.hub) {
      var inside = el.closest && el.closest('#sec-hubs');
      var changed = (state.hub !== d.hub) || (state.airport !== 'icn');
      if (state.airport !== 'icn') {
        state.airport = 'icn'; ssSet(SESSION.airport, 'icn');
        state.sel = null; state.cat = 'all'; ssSet(SESSION.cat, 'all');
      }
      if (state.hub !== d.hub) { state.hub = d.hub; ssSet(SESSION.hub, d.hub); }
      if (changed) render();
      if (!inside) {
        var hs = document.getElementById('sec-hubs');
        if (hs) hs.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }
    if (d.airport) {
      if (Date.now() - carSwipedAt < 350) return; /* the click that follows a swipe */
      if (d.airport !== state.airport) {
        switchAirport(d.airport, false);
        window.scrollTo(0, 0);
      }
      return;
    }
    if (d.terminal) {
      if (d.terminal !== state.terminal) {
        state.terminal = d.terminal; ssSet(SESSION.terminal, d.terminal);
        state.taxiAir = null;
        if (state.taxiFrom === 'icnt1' || state.taxiFrom === 'icnt2') state.taxiFrom = null;
        state.sel = null; render();
      }
      return;
    }
    if (d.cat) {
      state.cat = d.cat; ssSet(SESSION.cat, d.cat); state.sel = null; render();
      return;
    }
    if (d.chk) { state.focusSel = '[data-chk="' + d.chk + '"]'; toggleChk(d.chk); return; }
    if (d.loc !== undefined) { state.sel = (state.sel === d.loc) ? null : d.loc; render(); return; }
    if (d.scroll) {
      var tgt = document.getElementById(d.scroll);
      if (tgt) tgt.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (d.card) { openCardModal(d.card, d.cardTitle || ''); return; }
    if (d.act === 'subway-zoom') { openSubwayModal(); return; }
    if (d.act === 'subway-station') { subwayStationAct(d.station); return; }
    if (d.act === 'sub-run') {
      if (subAnim) { subStopAnim(); subResetUi(); } else subStartAnim();
      return;
    }
    if (d.act === 'sub-swap') {
      var sf0 = state.subFrom; state.subFrom = state.subTo; state.subTo = sf0; subStopAnim(); subCurrent = null; render(); return;
    }
    if (d.act === 'sub-preset') {
      if (d.from && d.to) { state.subFrom = d.from; state.subTo = d.to; subStopAnim(); subCurrent = null; render(); }
      return;
    }
    if (d.act === 'rail-od-swap') {
      var rof = railOdFrom(), rot = railOdTo();
      state.railOdFrom = rot; state.railOdTo = rof; render(); odEnsureVisible('railOd'); return;
    }
    if (d.act === 'bus-od-swap') {
      var bof = busOdFrom(), bot = busOdTo();
      state.busOdFrom = bot; state.busOdTo = bof; render(); odEnsureVisible('busOd'); return;
    }
    if (d.act === 'rail-od-preset') {
      if (railOdId(d.rfrom) && railOdId(d.rto)) { state.railOdFrom = d.rfrom; state.railOdTo = d.rto; render(); odEnsureVisible('railOd'); }
      return;
    }
    if (d.act === 'bus-od-preset') {
      if (busOdId(d.bfrom) && busOdId(d.bto)) { state.busOdFrom = d.bfrom; state.busOdTo = d.bto; render(); odEnsureVisible('busOd'); }
      return;
    }
    if (d.act === 'map-reset') { if (mapNavApi) mapNavApi.reset(true); return; }
    if (d.act && d.act.indexOf('subfs-') === 0 && subfs) {
      if (d.act === 'subfs-fit') subfs.api.fitAll();
      else if (d.act === 'subfs-stclose') subfs.api.select(null);
      else if (d.act === 'subfs-setfrom' || d.act === 'subfs-setto') {
        var sk = d.station;
        if (!sk) return;
        if (d.act === 'subfs-setfrom') state.subFrom = sk; else state.subTo = sk;
        subStopAnim(); subCurrent = null;
        var setMsg = fmt(d.act === 'subfs-setfrom' ? c().subway.setFromDone : c().subway.setToDone, { name: subName(sk) });
        closeSubwayModal();
        render();
        showToast(setMsg);
        var pl0 = document.getElementById('subPlanner');
        if (pl0 && pl0.scrollIntoView) pl0.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      return;
    }
    if (d.act === 'share-qr') { openShareModal(); return; }
    if (d.act === 'share-copy') { copyLink(); return; }
    if (d.act === 'support-copy') { copySupportAcct(); return; }
    if (d.act === 'share-native') { shareNative(); return; }
    if (d.act === 'reset') { resetChk(); return; }
    if (d.act === 'unselect') { state.sel = null; render(); return; }
    if (d.act === 'modal-close') { if (subfs) closeSubwayModal(); else closeModal(); return; }
    if (d.act === 'search-open') { openSearchModal(); return; }
    if (d.act === 'lang-toggle') { setLangMenu(!state.langOpen); return; }
    if (d.act === 'install-open') { openInstallModal(); return; }
    if (d.act === 'install-prompt') { installRunPrompt(); return; }
    if (d.act === 'install-copy') { installCopyLink(); return; }
    if (d.act === 'taxi-km-go') {
      var kmIn = document.getElementById('taxiKmInput');
      if (kmIn) taxiPickKm(kmIn.value);
      return;
    }
    if (d.taxpick) { taxiSetPick(d.taxpick); return; }
    if (d.act === 'taxi-swap') { taxiSwapEnds(); return; }
    if (d.taxair) { if (TAXI_AIRPORTS[d.taxair]) taxiPickPlace(d.taxair); return; }
    if (d.taxdest) { taxiPickPlace(d.taxdest); return; }
    if (d.taxnight !== undefined) {
      var taxNight = d.taxnight === '1';
      if (taxNight !== !!state.taxiNight) { state.taxiNight = taxNight; render(); }
      return;
    }
    if (d.taxkm !== undefined) { taxiPickKm(d.taxkm); return; }
    if (d.act === 'search-close') { closeModal(); return; }
    if (d.act === 'bus-clear') {
      state.busRegion = 'all'; ssSet(SESSION.busregion, 'all');
      state.busSlot = 'all'; ssSet(SESSION.busslot, 'all');
      state.busQuery = '';
      render();
      var sr = document.getElementById('sec-bus');
      if (sr) sr.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (d.railLine) {
      if (RAIL_LINES.indexOf(d.railLine) >= 0 && d.railLine !== state.railLine) {
        state.railLine = d.railLine; ssSet(SESSION.railline, d.railLine); render();
      }
      return;
    }
    if (d.railDir) {
      if (RAIL_DIRS.indexOf(d.railDir) >= 0 && d.railDir !== state.railDir) {
        state.railDir = d.railDir; ssSet(SESSION.raildir, d.railDir); render();
      }
      return;
    }
    if (d.busRegion) {
      if (BUS_REGIONS.indexOf(d.busRegion) >= 0 && d.busRegion !== state.busRegion) {
        state.busRegion = d.busRegion; ssSet(SESSION.busregion, d.busRegion); render();
      }
      return;
    }
    if (d.busSlot) {
      if (BUS_SLOTS.indexOf(d.busSlot) >= 0 && d.busSlot !== state.busSlot) {
        state.busSlot = d.busSlot; ssSet(SESSION.busslot, d.busSlot); render();
      }
      return;
    }
    if (d.cardot !== undefined) {
      var ci = parseInt(d.cardot, 10);
      if (AIRPORTS[ci] && AIRPORTS[ci] !== state.airport) { switchAirport(AIRPORTS[ci], false); window.scrollTo(0, 0); }
      return;
    }
    if (d.carprev !== undefined) {
      var cp = AIRPORTS.indexOf(state.airport);
      switchAirport(AIRPORTS[(cp + AIRPORTS.length - 1) % AIRPORTS.length], false);
      return;
    }
    if (d.carnext !== undefined) {
      var cn = AIRPORTS.indexOf(state.airport);
      switchAirport(AIRPORTS[(cn + 1) % AIRPORTS.length], false);
      return;
    }
    if (d.ktoregion) {
      /* region chip → the top switch follows: 서울/제주 select that tab; whole other regions leave it neutral */
      var kReg = d.ktoregion;
      var kRegCatReset = (kReg === 'seoul' || kReg === 'jeju') && kReg !== state.ktoRegion;
      if (setKtoRegion(kReg, kRegCatReset) || kRegCatReset) render();
      return;
    }
    if (d.ktocat) {
      if (KTO_CATS.indexOf(d.ktocat) >= 0 && d.ktocat !== state.ktoCat) {
        state.ktoCat = d.ktocat; ssSet(SESSION.ktocat, d.ktocat); render();
      }
      return;
    }
    if (d.onsreg) {
      if (ONSEN_REGIONS.indexOf(d.onsreg) >= 0 && d.onsreg !== state.onsenRegion) {
        state.onsenRegion = d.onsreg; ssSet(SESSION.onsreg, d.onsreg); render();
      }
      return;
    }
    if (d.festreg) {
      if (FEST_REGIONS.indexOf(d.festreg) >= 0 && d.festreg !== state.festRegion) {
        state.festRegion = d.festreg; ssSet(SESSION.festreg, d.festreg); render();
      }
      return;
    }
    if (d.flowact === 'toggle') { state.flowPaused = !state.flowPaused; flowSyncPause(); flowTouched(); return; }
    if (d.flowact === 'zoom') { flowToggleZoom(); return; }
    if (d.flowact === 'sim') { flowOpenModal(d.flowkey || 'airport', null); return; }
    if (d.flowact === 'restart') {
      var fk = d.flowkey || 'airport', fmr = flowData(fk);
      if (fmr) {
        var dest0 = state.flowTarget[fk] || (fmr.steps && fmr.steps['2']) || fmr.start;
        if (inFlowModal(el) && flowModalKey === fk) flowWalk(fk, dest0); else flowOpenModal(fk, dest0);
      }
      return;
    }
    if (d.flowstep) {
      var fk2 = d.flowkey || 'airport', fm2 = flowData(fk2);
      if (fm2 && fm2.steps[d.flowstep]) {
        if (inFlowModal(el) && flowModalKey === fk2) flowWalk(fk2, fm2.steps[d.flowstep]); else flowOpenModal(fk2, fm2.steps[d.flowstep]);
      }
      return;
    }
    if (d.flowspot) {
      if (d.flowkey) {
        if (inFlowModal(el) && flowModalKey === d.flowkey) flowWalk(d.flowkey, d.flowspot); else flowOpenModal(d.flowkey, d.flowspot);
      }
      return;
    }
    if (d.walkair) {
      var wkA = walkAir(d.walkair); if (!wkA) return;
      var yW = window.pageYOffset || document.documentElement.scrollTop || 0;
      if (wkA.airport !== state.airport) {
        state.airport = wkA.airport; ssSet(SESSION.airport, wkA.airport);
        if (wkA.airport === 'cju') setKtoRegion('jeju', true);
        else if (state.ktoRegion === 'jeju') setKtoRegion('seoul', true);
        state.sel = null; state.cat = 'all'; ssSet(SESSION.cat, 'all');
        if (wkA.airport === 'cju' && !(c().jeju.spots.items[state.spot])) state.spot = JEJU_ORDER[0];
      }
      if (wkA.terminal) { state.terminal = wkA.terminal; ssSet(SESSION.terminal, wkA.terminal); }
      state.walk = { key: d.walkair, origin: 'arr', dest: (wkA.dests || ['rail'])[0], step: 0 };
      render();
      window.scrollTo(0, yW);
      walkAfter();
      return;
    }
    if (d.walkorigin) {
      var wO = walkState(walkKey());
      if (wO.origin !== d.walkorigin) { wO.origin = d.walkorigin; wO.step = 0; walkRerender(); }
      return;
    }
    if (d.walkdest) {
      var wD = walkState(walkKey());
      if (wD.dest !== d.walkdest) { wD.dest = d.walkdest; wD.step = 0; walkRerender(); }
      return;
    }
    if (d.walknav) {
      var wN = walkState(walkKey()), seqN = walkSeq(wN.key, wN.origin, wN.dest), chN = false;
      if (d.walknav === 'prev' && wN.step > 0) { wN.step--; chN = true; }
      else if (d.walknav === 'next' && wN.step < seqN.length - 1) { wN.step++; chN = true; }
      else if (d.walknav === 'restart') { wN.step = 0; chN = true; }
      if (chN) walkRerender();
      return;
    }
    if (d.walkstep) {
      var wS = walkState(walkKey()), nW = parseInt(d.walkstep, 10) - 1;
      if (!isNaN(nW) && nW !== wS.step) {
        wS.step = Math.max(0, Math.min(walkSeq(wS.key, wS.origin, wS.dest).length - 1, nW));
        walkRerender();
      }
      return;
    }
    if (d.twalkplace) {
      if (!twPlace(d.twalkplace)) return;
      state.twalk = { key: d.twalkplace, origin: 'in', dest: null, step: 0 };
      twRerender();
      return;
    }
    if (d.twalkorigin) {
      var twO = twState();
      if (twO.origin !== d.twalkorigin) {
        twO.origin = d.twalkorigin;
        var twOD = twDests(twO.key, twO.origin);
        if (twOD.indexOf(twO.dest) < 0) twO.dest = twOD[0] || 'city';
        twO.step = 0;
        twRerender();
      }
      return;
    }
    if (d.twalkdest) {
      var twD = twState();
      if (twD.dest !== d.twalkdest && twDests(twD.key, twD.origin).indexOf(d.twalkdest) >= 0) { twD.dest = d.twalkdest; twD.step = 0; twRerender(); }
      return;
    }
    if (d.twalknav) {
      var twN = twState(), twNS = twSeq(twN.key, twN.origin, twN.dest), twCh = false;
      if (d.twalknav === 'prev' && twN.step > 0) { twN.step--; twCh = true; }
      else if (d.twalknav === 'next' && twN.step < twNS.length - 1) { twN.step++; twCh = true; }
      else if (d.twalknav === 'restart') { twN.step = 0; twCh = true; }
      if (twCh) twRerender();
      return;
    }
    if (d.twalkstep) {
      var twW = twState(), twI = parseInt(d.twalkstep, 10) - 1;
      if (!isNaN(twI) && twI !== twW.step) {
        twW.step = Math.max(0, Math.min(twSeq(twW.key, twW.origin, twW.dest).length - 1, twI));
        twRerender();
      }
      return;
    }
    if (d.sr !== undefined) {
      var idx = buildSearchIndex();
      var hit = idx[parseInt(d.sr, 10)];
      applySearchResult(hit);
      return;
    }
  });

  document.addEventListener('keydown', function (e) {
    if (subfs) {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (subfs.sel) subfs.api.select(null); else closeSubwayModal();
        return;
      }
      if (e.key === '+' || e.key === '=') { e.preventDefault(); subfs.api.zoomCenter(1.25); return; }
      if (e.key === '-' || e.key === '_') { e.preventDefault(); subfs.api.zoomCenter(0.8); return; }
      if (e.key === '0') { e.preventDefault(); subfs.api.fitAll(); return; }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        var at = e.target;
        if (at && at.closest && at.closest('input,textarea')) return;
        e.preventDefault();
        subfs.api.pan(e.key === 'ArrowLeft' ? 80 : e.key === 'ArrowRight' ? -80 : 0,
                      e.key === 'ArrowUp' ? 80 : e.key === 'ArrowDown' ? -80 : 0);
        return;
      }
      if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.dataset && e.target.dataset.act === 'subway-station') {
        e.preventDefault();
        subwayStationAct(e.target.dataset.station);
        return;
      }
    }
    if (state.langOpen) {
      if (e.key === 'Escape') {
        e.preventDefault(); setLangMenu(false);
        var lb = document.getElementById('langBtn'); if (lb) lb.focus();
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        var items = Array.prototype.slice.call(document.querySelectorAll('#langMenu .lang-item'));
        if (items.length) {
          e.preventDefault();
          var ai = items.indexOf(document.activeElement);
          var ni = e.key === 'ArrowDown' ? (ai + 1) % items.length : (ai - 1 + items.length) % items.length;
          items[ni].focus();
        }
        return;
      }
    }
    if (e.key === 'Escape' && modal && !modal.hidden) { closeModal(); return; }
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var t = e.target;
    if (!t || !t.dataset) return;
    if (t.dataset.chk) {
      e.preventDefault();
      state.focusSel = '[data-chk="' + t.dataset.chk + '"]';
      toggleChk(t.dataset.chk);
    } else if (t.dataset.loc !== undefined) {
      e.preventDefault();
      state.focusSel = '.pin[data-loc="' + t.dataset.loc + '"]';
      state.sel = (state.sel === t.dataset.loc) ? null : t.dataset.loc;
      render();
    }
  });

  /* ---------- floating back-to-top button ---------- */
  var topBtn = document.getElementById('totop');
  var topTick = false;
  function updateTopBtn() {
    topTick = false;
    if (!topBtn) return;
    var y = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    var show = y > 420;
    if (topBtn.hidden === !show) return;
    topBtn.hidden = !show;
    document.body.classList.toggle('has-totop', show);
  }
  function onScrollTop() {
    if (topTick) return;
    topTick = true;
    (window.requestAnimationFrame || setTimeout)(updateTopBtn);
  }
  if (topBtn) {
    window.addEventListener('scroll', onScrollTop, { passive: true });
    topBtn.addEventListener('click', function () {
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
    updateTopBtn();
  }

  function syncTabFromHash() {
    var id = (location.hash || '').replace(/^#/, '');
    var changed = false;
    if (id.indexOf('sec-jeju-spots') === 0 || id.indexOf('sec-jeju-course') === 0 || id.indexOf('sec-jeju-submarine') === 0 || id.indexOf('jspot') === 0 || id.indexOf('jejuCourse') === 0 || id.indexOf('jejuSub') === 0) {
      if (state.ktoRegion !== 'jeju') { setKtoRegion('jeju', true); changed = true; }
    }
    var tab = tabForId(id);
    if (tab && tab !== state.tab) { state.tab = tab; ssSet(SESSION.tab, tab); changed = true; }
    return changed;
  }
  function gotoHash() {
    var id = (location.hash || '').replace(/^#/, '');
    if (!id) return;
    var tgt = document.getElementById(id);
    if (!tgt) return;
    tgt.scrollIntoView({ block: 'start' });
    flashTarget('#' + id);
  }
  /* ---------- airport hero carousel: manual pointer/touch swipe with live drag (no auto timer) ---------- */
  function hcDragMove(dx) {
    if (!carDrag || !carDrag.track) return;
    var idx = Math.max(0, AIRPORTS.indexOf(state.airport));
    carDrag.track.style.transition = 'none';
    carDrag.track.style.transform = 'translateX(calc(' + (-idx * 100) + '% + ' + dx + 'px))';
  }
  function hcDragReset() {
    if (!carDrag || !carDrag.track) return;
    var idx = Math.max(0, AIRPORTS.indexOf(state.airport));
    carDrag.track.style.transition = '';
    carDrag.track.style.transform = 'translateX(-' + (idx * 100) + '%)';
  }
  document.addEventListener('pointerdown', function (e) {
    var v = e.target && e.target.closest ? e.target.closest('[data-carview]') : null;
    if (!v || (e.pointerType === 'mouse' && e.button !== 0)) return;
    carDrag = { id: e.pointerId, x: e.clientX, y: e.clientY, h: false, track: v.querySelector('.hc-track') };
  });
  document.addEventListener('pointermove', function (e) {
    if (!carDrag || e.pointerId !== carDrag.id) return;
    var dx = e.clientX - carDrag.x, dy = e.clientY - carDrag.y;
    if (!carDrag.h && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) carDrag.h = true;
    if (carDrag.h) {
      if (e.cancelable) { try { e.preventDefault(); } catch (err) { /* ignore */ } }
      hcDragMove(dx);
    }
  });
  document.addEventListener('pointerup', function (e) {
    if (!carDrag || e.pointerId !== carDrag.id) return;
    var dg = carDrag;
    var dx = e.clientX - dg.x;
    if (Math.abs(dx) < 40) { hcDragReset(); carDrag = null; return; }
    carDrag = null;
    carSwipedAt = Date.now();
    var cur = AIRPORTS.indexOf(state.airport);
    var next = AIRPORTS[(cur + (dx < 0 ? 1 : AIRPORTS.length - 1)) % AIRPORTS.length];
    switchAirport(next, false);
    var el = document.getElementById('heroCar');
    if (el) {
      var r = el.getBoundingClientRect(), vh = window.innerHeight || 800;
      if (r.top < 0 || r.bottom > vh) el.scrollIntoView({ behavior: isReduced() ? 'auto' : 'smooth', block: 'center' });
    }
  });
  document.addEventListener('pointercancel', function () { if (carDrag) hcDragReset(); carDrag = null; });
  window.addEventListener('scroll', function () { carLastScroll = Date.now(); }, { passive: true });

  /* ================================================================
     📱 앱처럼 설치하기 (PWA install guide) + 🚕 공항 택시 승강장·바가지 방지 요금 계산기
     (2026-12-27) — all text in 10 languages lives here (not in data.js).
     ================================================================ */

  /* ---------- 📱 install as an app: series-head pill + guide modal + beforeinstallprompt ---------- */
  var INSTALL_TEXT = {"ko": {"btn": "앱 설치", "aria": "앱처럼 설치하기 안내 열기", "title": "📱 앱처럼 설치하기", "sub": "홈 화면에 추가하면 앱처럼 전체 화면으로 열리고, 인터넷이 없어도 열려요.", "cta": "📲 지금 바로 앱 설치하기", "installed": "✅ 이미 앱처럼 실행 중이에요", "installedSub": "홈 화면의 K트립 가이드 아이콘으로 열면 앱처럼 전체 화면으로 보여요.", "inappTitle": "인앱 브라우저로 보고 있어요", "inappNote": "카톡·인스타 등 앱 안에서 열린 화면이에요. 아래 ‘🔗 링크 복사’를 눌러 Google 앱(또는 Chrome) 주소창에 붙여넣어 여세요. 오른쪽 위 ⋮ → ‘브라우저에서 열기’를 눌러도 돼요.", "openChrome": "브라우저에서 열기", "copyLink": "링크 복사", "copied": "✅ 링크를 복사했어요 — Google 앱 주소창에 붙여넣으세요", "androidTitle": "🤖 안드로이드 (Google 앱 · Chrome)", "androidSteps": ["카톡·인스타 등 앱 안에서 열렸다면 아래 ‘🔗 링크 복사’를 눌러 Google 앱(또는 Chrome) 주소창에 붙여넣어 여세요. 또는 ⋮ → ‘브라우저에서 열기’.", "Google 앱 또는 Chrome에서 이 페이지가 열리면 오른쪽 위 점 3개(⋮) 메뉴를 누르세요.", "메뉴에서 ‘설치 및 바로가기 만들기’(또는 ‘홈 화면에 추가’ / ‘앱 설치’)를 누르세요.", "‘설치’를 누르면 홈 화면에 앱 아이콘이 생겨요."], "menuAdd": "설치 및 바로가기 만들기", "menuInstall": "앱 설치", "menuIosAdd": "홈 화면에 추가", "iphoneTitle": "🍎 아이폰 · Safari", "iphoneSteps": ["인앱 브라우저라면 공유 → 'Safari에서 열기'로 이동", "Safari 하단의 공유 버튼(□↑)을 탭", "'홈 화면에 추가'를 선택", "오른쪽 위 '추가'를 탭하면 홈 화면에 앱 아이콘이 생겨요"], "menuAddBtn": "추가", "close": "닫기", "note": "앱스토어는 필요 없어요. 지금 보는 K트립 가이드가 홈 화면에 아이콘으로 추가돼요.", "androidInApp": "지금은 인앱 브라우저예요. 오른쪽 위 ⋮ → 'Chrome에서 열기'를 먼저 눌러 주세요.", "iphoneInApp": "지금은 인앱 브라우저예요. 공유 → 'Safari에서 열기'를 먼저 눌러 주세요."}, "en": {"btn": "Install", "aria": "Open the add-to-home-screen guide", "title": "📱 Install like an app", "sub": "Add it to your home screen to open full-screen like an app — and it still works offline.", "cta": "📲 Install now", "installed": "✅ Already running like an app", "installedSub": "Open the K-Trip Guide icon on your home screen and it opens full-screen like an app.", "inappTitle": "You're viewing in an in-app browser", "inappNote": "This page was opened inside an app (KakaoTalk, Instagram, etc.). Tap ‘🔗 Copy link’ below and paste it into the address bar of the Google app (or Chrome). You can also tap ⋮ at the top right → ‘Open in browser’.", "openChrome": "Open in browser", "copyLink": "Copy link", "copied": "✅ Link copied — paste it into the Google app's address bar", "androidTitle": "🤖 Android (Google app · Chrome)", "androidSteps": ["If you opened this inside KakaoTalk, Instagram, etc., tap ‘🔗 Copy link’ below and paste it into the address bar of the Google app (or Chrome). Or tap ⋮ → ‘Open in browser’.", "Once this page is open in the Google app or Chrome, tap the three-dot menu (⋮) at the top right.", "Tap ‘Install and create shortcut’ (or ‘Add to Home screen’ / ‘Install app’).", "Tap ‘Install’ — the app icon appears on your home screen."], "menuAdd": "Install and create shortcut", "menuInstall": "Install app", "menuIosAdd": "Add to Home Screen", "iphoneTitle": "🍎 iPhone · Safari", "iphoneSteps": ["In an in-app browser: Share → 'Open in Safari'", "Tap the Share button (□↑) at the bottom of Safari", "Choose 'Add to Home Screen'", "Tap 'Add' at the top right — the app icon appears on your home screen"], "menuAddBtn": "Add", "close": "Close", "note": "No app store needed. The K-Trip Guide you're reading is added as an icon on your home screen.", "androidInApp": "You're in an in-app browser. Tap ⋮ (top right) → 'Open in Chrome' first.", "iphoneInApp": "You're in an in-app browser. Share → 'Open in Safari' first."}, "ja": {"btn": "アプリ", "aria": "アプリのようにインストールする方法を開く", "title": "📱 アプリのようにインストール", "sub": "ホーム画面に追加すると、アプリのように全画面で開けて、オフラインでも使えます。", "cta": "📲 今すぐアプリとしてインストール", "installed": "✅ すでにアプリとして実行中です", "installedSub": "ホーム画面のKトリップガイドのアイコンから開くと、アプリのように全画面で表示されます。", "inappTitle": "アプリ内ブラウザで表示中です", "inappNote": "KakaoTalk・Instagram などのアプリの中で開いた画面です。下の「🔗 リンクをコピー」を押して Google アプリ（または Chrome）のアドレスバーに貼り付けて開くか、右上の ⋮ →「ブラウザで開く」を押してください。", "openChrome": "ブラウザで開く", "copyLink": "リンクをコピー", "copied": "✅ リンクをコピーしました — Google アプリのアドレスバーに貼り付けてください", "androidTitle": "🤖 Android（Google アプリ・Chrome）", "androidSteps": ["KakaoTalk・Instagram などのアプリ内で開いた場合は、下の「🔗 リンクをコピー」を押して Google アプリ（または Chrome）のアドレスバーに貼り付けて開きます。または ⋮ →「ブラウザで開く」。", "Google アプリまたは Chrome でこのページが開いたら、右上の3点メニュー（⋮）をタップします。", "メニューで「インストールしてショートカットを作成」（または「ホーム画面に追加」/「アプリをインストール」）をタップします。", "「インストール」をタップすると、ホーム画面にアプリアイコンができます。"], "menuAdd": "インストールしてショートカットを作成", "menuInstall": "アプリをインストール", "menuIosAdd": "ホーム画面に追加", "iphoneTitle": "🍎 iPhone · Safari", "iphoneSteps": ["アプリ内ブラウザなら共有 →「Safariで開く」へ移動", "Safari下部の共有ボタン（□↑）をタップ", "「ホーム画面に追加」を選択", "右上の「追加」をタップすると、ホーム画面にアプリアイコンができます"], "menuAddBtn": "追加", "close": "閉じる", "note": "App Storeは不要です。今見ているKトリップガイドがホーム画面にアイコンとして追加されます。", "androidInApp": "今はアプリ内ブラウザです。右上の ⋮ →「Chromeで開く」を先にタップしてください。", "iphoneInApp": "今はアプリ内ブラウザです。共有 →「Safariで開く」を先にタップしてください。"}, "zh": {"btn": "安装", "aria": "打开“像应用一样安装”说明", "title": "📱 像应用一样安装", "sub": "添加到主屏幕后，可像应用一样全屏打开，离线也能使用。", "cta": "📲 立即安装应用", "installed": "✅ 已经在以应用方式运行", "installedSub": "从主屏幕上的 K-Trip Guide 图标打开，即可像应用一样全屏显示。", "inappTitle": "正在应用内浏览器中查看", "inappNote": "这是从 KakaoTalk、Instagram 等应用内打开的页面。请点下面的“🔗 复制链接”，粘贴到 Google 应用（或 Chrome）的地址栏中打开；也可以点右上角的 ⋮ →“在浏览器中打开”。", "openChrome": "在浏览器中打开", "copyLink": "复制链接", "copied": "✅ 已复制链接 — 请粘贴到 Google 应用的地址栏", "androidTitle": "🤖 安卓 (Google 应用 · Chrome)", "androidSteps": ["如果是从 KakaoTalk、Instagram 等应用内打开的，请点下面的“🔗 复制链接”，粘贴到 Google 应用（或 Chrome）的地址栏中打开。也可以点 ⋮ →“在浏览器中打开”。", "在 Google 应用或 Chrome 中打开本页面后，点右上角的三个点（⋮）菜单。", "在菜单中点“安装并创建快捷方式”（或“添加到主屏幕”/“安装应用”）。", "点“安装”，主屏幕上就会生成应用图标。"], "menuAdd": "安装并创建快捷方式", "menuInstall": "安装应用", "menuIosAdd": "添加到主屏幕", "iphoneTitle": "🍎 iPhone · Safari", "iphoneSteps": ["如在应用内浏览器：分享 →“在 Safari 中打开”", "点 Safari 底部的分享按钮（□↑）", "选择“添加到主屏幕”", "点右上角“添加”，主屏幕上就会生成应用图标"], "menuAddBtn": "添加", "close": "关闭", "note": "不需要应用商店。正在看的 K-Trip Guide 会以图标形式添加到主屏幕。", "androidInApp": "当前在应用内浏览器。请先点右上角 ⋮ →“在 Chrome 中打开”。", "iphoneInApp": "当前在应用内浏览器。请先点 分享 →“在 Safari 中打开”。"}, "fr": {"btn": "Installer", "aria": "Ouvrir le guide d'installation comme une appli", "title": "📱 Installer comme une appli", "sub": "Ajoutez-le à l'écran d'accueil pour l'ouvrir en plein écran comme une appli — et il fonctionne aussi hors ligne.", "cta": "📲 Installer maintenant", "installed": "✅ Déjà ouvert comme une appli", "installedSub": "Ouvrez l'icône K-Trip Guide sur l'écran d'accueil : elle s'affiche en plein écran comme une appli.", "inappTitle": "Vous êtes dans un navigateur intégré", "inappNote": "Cette page a été ouverte dans une application (KakaoTalk, Instagram…). Touchez « 🔗 Copier le lien » ci-dessous et collez-le dans la barre d'adresse de l'application Google (ou Chrome). Vous pouvez aussi toucher ⋮ en haut à droite → « Ouvrir dans le navigateur ».", "openChrome": "Ouvrir dans le navigateur", "copyLink": "Copier le lien", "copied": "✅ Lien copié — collez-le dans la barre d'adresse de l'application Google", "androidTitle": "🤖 Android (application Google · Chrome)", "androidSteps": ["Si la page s'est ouverte dans KakaoTalk, Instagram…, touchez « 🔗 Copier le lien » ci-dessous et collez-le dans la barre d'adresse de l'application Google (ou Chrome). Ou touchez ⋮ → « Ouvrir dans le navigateur ».", "Une fois la page ouverte dans l'application Google ou Chrome, touchez le menu à trois points (⋮) en haut à droite.", "Touchez « Installer et créer un raccourci » (ou « Ajouter à l'écran d'accueil » / « Installer l'application »).", "Touchez « Installer » : l'icône de l'appli apparaît sur l'écran d'accueil."], "menuAdd": "Installer et créer un raccourci", "menuInstall": "Installer l'application", "menuIosAdd": "Ajouter à l'écran d'accueil", "iphoneTitle": "🍎 iPhone · Safari", "iphoneSteps": ["Navigateur intégré : Partage → « Ouvrir dans Safari »", "Touchez le bouton Partager (□↑) en bas de Safari", "Choisissez « Sur l'écran d'accueil »", "Touchez « Ajouter » en haut à droite : l'icône apparaît sur l'écran d'accueil"], "menuAddBtn": "Ajouter", "close": "Fermer", "note": "Aucun magasin d'applications nécessaire. Le K-Trip Guide que vous lisez s'ajoute en icône sur votre écran d'accueil.", "androidInApp": "Vous êtes dans un navigateur intégré. Touchez ⋮ en haut à droite → « Ouvrir dans Chrome ».", "iphoneInApp": "Vous êtes dans un navigateur intégré. Partage → « Ouvrir dans Safari » d'abord."}, "th": {"btn": "ติดตั้ง", "aria": "เปิดวิธีติดตั้งเหมือนแอป", "title": "📱 ติดตั้งเหมือนแอป", "sub": "เพิ่มลงหน้าจอหลักเพื่อเปิดเต็มจอเหมือนแอป และใช้งานแบบออฟไลน์ได้", "cta": "📲 ติดตั้งเป็นแอปเลย", "installed": "✅ เปิดใช้งานเหมือนแอปอยู่แล้ว", "installedSub": "เปิดจากไอคอน K-Trip Guide บนหน้าจอหลัก จะแสดงเต็มจอเหมือนแอป", "inappTitle": "กำลังดูในเบราว์เซอร์ในแอป", "inappNote": "หน้านี้เปิดจากในแอป (KakaoTalk, Instagram ฯลฯ) แตะ ‘🔗 คัดลอกลิงก์’ ด้านล่าง แล้ววางในแถบที่อยู่ของแอป Google (หรือ Chrome) หรือแตะ ⋮ มุมขวาบน → ‘เปิดในเบราว์เซอร์’", "openChrome": "เปิดในเบราว์เซอร์", "copyLink": "คัดลอกลิงก์", "copied": "✅ คัดลอกลิงก์แล้ว — วางในแถบที่อยู่ของแอป Google", "androidTitle": "🤖 Android (แอป Google · Chrome)", "androidSteps": ["ถ้าเปิดจากในแอป (KakaoTalk, Instagram ฯลฯ) แตะ ‘🔗 คัดลอกลิงก์’ ด้านล่าง แล้ววางในแถบที่อยู่ของแอป Google (หรือ Chrome) หรือแตะ ⋮ → ‘เปิดในเบราว์เซอร์’", "เมื่อหน้านี้เปิดในแอป Google หรือ Chrome แล้ว แตะเมนูสามจุด (⋮) มุมขวาบน", "แตะ ‘ติดตั้งและสร้างทางลัด’ (หรือ ‘เพิ่มไปยังหน้าจอหลัก’ / ‘ติดตั้งแอป’)", "แตะ ‘ติดตั้ง’ ไอคอนแอปจะปรากฏบนหน้าจอหลัก"], "menuAdd": "ติดตั้งและสร้างทางลัด", "menuInstall": "ติดตั้งแอป", "menuIosAdd": "เพิ่มไปยังหน้าจอหลัก", "iphoneTitle": "🍎 iPhone · Safari", "iphoneSteps": ["ถ้าเป็นเบราว์เซอร์ในแอป: แชร์ → 'เปิดใน Safari'", "แตะปุ่มแชร์ (□↑) ด้านล่างของ Safari", "เลือก 'เพิ่มไปยังหน้าจอโฮม'", "แตะ 'เพิ่ม' มุมขวาบน ไอคอนแอปจะปรากฏบนหน้าจอหลัก"], "menuAddBtn": "เพิ่ม", "close": "ปิด", "note": "ไม่ต้องใช้ App Store คู่มือ K-Trip Guide ที่กำลังดูจะถูกเพิ่มเป็นไอคอนบนหน้าจอหลัก", "androidInApp": "ตอนนี้อยู่ในเบราว์เซอร์ในแอป แตะ ⋮ มุมขวาบน → 'เปิดใน Chrome' ก่อน", "iphoneInApp": "ตอนนี้อยู่ในเบราว์เซอร์ในแอป แตะ แชร์ → 'เปิดใน Safari' ก่อน"}, "vi": {"btn": "Cài đặt", "aria": "Mở hướng dẫn cài như ứng dụng", "title": "📱 Cài đặt như ứng dụng", "sub": "Thêm vào màn hình chính để mở toàn màn hình như ứng dụng — và vẫn dùng được khi không có mạng.", "cta": "📲 Cài ngay", "installed": "✅ Đang chạy như ứng dụng", "installedSub": "Mở biểu tượng K-Trip Guide trên màn hình chính để xem toàn màn hình như ứng dụng.", "inappTitle": "Bạn đang xem trong trình duyệt của ứng dụng", "inappNote": "Trang này được mở trong ứng dụng (KakaoTalk, Instagram…). Nhấn ‘🔗 Sao chép liên kết’ bên dưới rồi dán vào thanh địa chỉ của ứng dụng Google (hoặc Chrome). Hoặc nhấn ⋮ góc trên bên phải → ‘Mở trong trình duyệt’.", "openChrome": "Mở trong trình duyệt", "copyLink": "Sao chép liên kết", "copied": "✅ Đã sao chép liên kết — hãy dán vào thanh địa chỉ của ứng dụng Google", "androidTitle": "🤖 Android (ứng dụng Google · Chrome)", "androidSteps": ["Nếu bạn mở trang này trong ứng dụng (KakaoTalk, Instagram…), hãy nhấn ‘🔗 Sao chép liên kết’ bên dưới rồi dán vào thanh địa chỉ của ứng dụng Google (hoặc Chrome). Hoặc nhấn ⋮ → ‘Mở trong trình duyệt’.", "Khi trang này đã mở trong ứng dụng Google hoặc Chrome, nhấn menu ba chấm (⋮) ở góc trên bên phải.", "Nhấn ‘Cài đặt và tạo lối tắt’ (hoặc ‘Thêm vào màn hình chính’ / ‘Cài đặt ứng dụng’).", "Nhấn ‘Cài đặt’ — biểu tượng ứng dụng sẽ xuất hiện trên màn hình chính."], "menuAdd": "Cài đặt và tạo lối tắt", "menuInstall": "Cài đặt ứng dụng", "menuIosAdd": "Thêm vào màn hình chính", "iphoneTitle": "🍎 iPhone · Safari", "iphoneSteps": ["Nếu là trình duyệt trong ứng dụng: Chia sẻ → 'Mở trong Safari'", "Nhấn nút Chia sẻ (□↑) ở cuối Safari", "Chọn 'Thêm vào MH chính'", "Nhấn 'Thêm' ở góc trên bên phải — biểu tượng ứng dụng sẽ xuất hiện"], "menuAddBtn": "Thêm", "close": "Đóng", "note": "Không cần cửa hàng ứng dụng. K-Trip Guide bạn đang xem sẽ được thêm thành biểu tượng trên màn hình chính.", "androidInApp": "Bạn đang ở trình duyệt trong ứng dụng. Nhấn ⋮ góc trên bên phải → 'Mở trong Chrome' trước.", "iphoneInApp": "Bạn đang ở trình duyệt trong ứng dụng. Chia sẻ → 'Mở trong Safari' trước."}, "de": {"btn": "App", "aria": "Anleitung zum Installieren als App öffnen", "title": "📱 Wie eine App installieren", "sub": "Zum Home-Bildschirm hinzufügen: öffnet sich wie eine App im Vollbild – und funktioniert auch offline.", "cta": "📲 Jetzt installieren", "installed": "✅ Läuft bereits wie eine App", "installedSub": "Öffne das K-Trip-Guide-Symbol auf dem Home-Bildschirm – es startet wie eine App im Vollbild.", "inappTitle": "Du bist im In-App-Browser", "inappNote": "Diese Seite wurde in einer App geöffnet (KakaoTalk, Instagram …). Tippe unten auf „🔗 Link kopieren“ und füge ihn in die Adressleiste der Google-App (oder von Chrome) ein. Oder tippe oben rechts auf ⋮ → „Im Browser öffnen“.", "openChrome": "Im Browser öffnen", "copyLink": "Link kopieren", "copied": "✅ Link kopiert — füge ihn in die Adressleiste der Google-App ein", "androidTitle": "🤖 Android (Google-App · Chrome)", "androidSteps": ["In KakaoTalk, Instagram o. Ä. geöffnet? Tippe unten auf „🔗 Link kopieren“ und füge ihn in die Adressleiste der Google-App (oder von Chrome) ein. Oder ⋮ → „Im Browser öffnen“.", "Wenn die Seite in der Google-App oder in Chrome geöffnet ist, tippe oben rechts auf das Drei-Punkte-Menü (⋮).", "Tippe auf „Installieren und Verknüpfung erstellen“ (oder „Zum Startbildschirm hinzufügen“ / „App installieren“).", "Tippe auf „Installieren“ – das App-Symbol erscheint auf dem Home-Bildschirm."], "menuAdd": "Installieren und Verknüpfung erstellen", "menuInstall": "App installieren", "menuIosAdd": "Zum Startbildschirm hinzufügen", "iphoneTitle": "🍎 iPhone · Safari", "iphoneSteps": ["Im In-App-Browser: Teilen → „In Safari öffnen“", "Tippe unten in Safari auf Teilen (□↑)", "Wähle „Zum Home-Bildschirm“", "Tippe oben rechts auf „Hinzufügen“ – das App-Symbol erscheint auf dem Home-Bildschirm"], "menuAddBtn": "Hinzufügen", "close": "Schließen", "note": "Kein App Store nötig. Der K-Trip Guide, den du gerade liest, wird als Symbol auf dem Home-Bildschirm abgelegt.", "androidInApp": "Du bist im In-App-Browser. Tippe oben rechts auf ⋮ → „In Chrome öffnen“.", "iphoneInApp": "Du bist im In-App-Browser. Teilen → „In Safari öffnen“ antippen."}, "it": {"btn": "Installa", "aria": "Apri la guida per installare come app", "title": "📱 Installa come un'app", "sub": "Aggiungilo alla schermata Home per aprirlo a tutto schermo come un'app — e funziona anche offline.", "cta": "📲 Installa ora", "installed": "✅ Già in esecuzione come app", "installedSub": "Apri l'icona di K-Trip Guide nella schermata Home: si apre a tutto schermo come un'app.", "inappTitle": "Stai guardando in un browser integrato", "inappNote": "Questa pagina è stata aperta in un'app (KakaoTalk, Instagram…). Tocca « 🔗 Copia link » qui sotto e incollalo nella barra degli indirizzi dell'app Google (o Chrome). Oppure tocca ⋮ in alto a destra → « Apri nel browser ».", "openChrome": "Apri nel browser", "copyLink": "Copia link", "copied": "✅ Link copiato — incollalo nella barra degli indirizzi dell'app Google", "androidTitle": "🤖 Android (app Google · Chrome)", "androidSteps": ["Se l'hai aperta in KakaoTalk, Instagram, ecc., tocca « 🔗 Copia link » qui sotto e incollalo nella barra degli indirizzi dell'app Google (o Chrome). Oppure tocca ⋮ → « Apri nel browser ».", "Una volta aperta la pagina nell'app Google o in Chrome, tocca il menu con i tre puntini (⋮) in alto a destra.", "Tocca « Installa e crea collegamento » (o « Aggiungi alla schermata Home » / « Installa app »).", "Tocca « Installa »: l'icona dell'app compare nella schermata Home."], "menuAdd": "Installa e crea collegamento", "menuInstall": "Installa app", "menuIosAdd": "Aggiungi alla schermata Home", "iphoneTitle": "🍎 iPhone · Safari", "iphoneSteps": ["Se sei in un browser integrato: Condividi → «Apri in Safari»", "Tocca il pulsante Condividi (□↑) in basso in Safari", "Scegli «Aggiungi a Home»", "Tocca «Aggiungi» in alto a destra: l'icona compare nella schermata Home"], "menuAddBtn": "Aggiungi", "close": "Chiudi", "note": "Non serve alcun app store. La guida K-Trip Guide che stai leggendo viene aggiunta come icona nella schermata Home.", "androidInApp": "Sei in un browser integrato. Tocca ⋮ in alto a destra → «Apri in Chrome» prima.", "iphoneInApp": "Sei in un browser integrato. Condividi → «Apri in Safari» prima."}, "ru": {"btn": "Установка", "aria": "Открыть инструкцию по установке как приложение", "title": "📱 Установить как приложение", "sub": "Добавьте на главный экран — откроется на весь экран, как приложение, и будет работать без интернета.", "cta": "📲 Установить сейчас", "installed": "✅ Уже работает как приложение", "installedSub": "Откройте значок K-Trip Guide на главном экране — он откроется на весь экран, как приложение.", "inappTitle": "Вы просматриваете во встроенном браузере", "inappNote": "Эта страница открыта внутри приложения (KakaoTalk, Instagram и т. п.). Нажмите «🔗 Копировать ссылку» ниже и вставьте её в адресную строку приложения Google (или Chrome). Или нажмите ⋮ в правом верхнем углу → «Открыть в браузере».", "openChrome": "Открыть в браузере", "copyLink": "Копировать ссылку", "copied": "✅ Ссылка скопирована — вставьте её в адресную строку приложения Google", "androidTitle": "🤖 Android (приложение Google · Chrome)", "androidSteps": ["Если страница открыта в KakaoTalk, Instagram и т. п., нажмите «🔗 Копировать ссылку» ниже и вставьте её в адресную строку приложения Google (или Chrome). Или нажмите ⋮ → «Открыть в браузере».", "Когда страница открыта в приложении Google или Chrome, нажмите меню с тремя точками (⋮) в правом верхнем углу.", "Нажмите «Установить и создать ярлык» (или «Добавить на главный экран» / «Установить приложение»).", "Нажмите «Установить» — значок приложения появится на главном экране."], "menuAdd": "Установить и создать ярлык", "menuInstall": "Установить приложение", "menuIosAdd": "Добавить на главный экран", "iphoneTitle": "🍎 iPhone · Safari", "iphoneSteps": ["Если это встроенный браузер: «Поделиться» → «Открыть в Safari»", "Нажмите кнопку «Поделиться» (□↑) внизу Safari", "Выберите «На экран «Домой»»", "Нажмите «Добавить» вверху справа — значок появится на главном экране"], "menuAddBtn": "Добавить", "close": "Закрыть", "note": "Магазин приложений не нужен. K-Trip Guide, который вы читаете, добавится значком на главный экран.", "androidInApp": "Вы во встроенном браузере. Нажмите ⋮ в правом верхнем углу → «Открыть в Chrome».", "iphoneInApp": "Вы во встроенном браузере. «Поделиться» → «Открыть в Safari»."}};
  var installPromptEvt = null;
  var installDone = false;
  var installCopiedTimer = null;

  function installTx() { return INSTALL_TEXT[state.lang] || INSTALL_TEXT.en; }
  /* 인앱 브라우저·커스텀 탭(카톡·인스타·앱 웹뷰·android-app:// 진입) 감지 */
  function installIsInApp() {
    try {
      var ua = String((window.navigator && navigator.userAgent) || '');
      if (/;\s*wv\)/i.test(ua) || /WebView/i.test(ua)) return true;
      if (/(KAKAOTALK|Instagram|FBAN|FBAV|FB_IAB|Line\/|NAVER\(inapp|DaumApps|EverytimeApp|Threads|Twitter|TikTok|musical_ly|Snapchat|Pinterest|Telegram)/i.test(ua)) return true;
      var ref = String(document.referrer || '');
      if (/^(android-app|ios-app):\/\//i.test(ref)) return true;
    } catch (e) { /* ignore */ }
    return false;
  }
  /* 실제 설치(PWA standalone)일 때만 true — 인앱/커스텀 탭에서는 절대 오탐하지 않음 */
  function installIsStandalone() {
    try {
      if (installIsInApp()) return false;
      if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) return true;
      if (window.navigator && window.navigator.standalone === true) return true;
    } catch (e) { /* ignore */ }
    return false;
  }
  function installIsIOS() {
    var ua = String((window.navigator && navigator.userAgent) || '');
    if (/iPad|iPhone|iPod/.test(ua)) return true;
    try { if (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) return true; } catch (e) { /* ignore */ }
    return false;
  }
  function installPanelState() {
    var panel = modal && modal.querySelector ? modal.querySelector('.modal-panel.inst-card') : null;
    if (!panel) return;
    var done = installDone || installIsStandalone();
    panel.classList.toggle('is-installed', done);
    panel.classList.toggle('has-prompt', !!installPromptEvt && !done);
    /* 설치 여부와 무관하게 설명서(.inst-guide)는 항상 표시하고, 설치됨 안내는 상단 배지로만 둔다 */
  }
  function installSteps(arr, keyFirst) {
    return '<ol class="inst-steps">' + arr.map(function (s, i) {
      return '<li' + ((keyFirst && i === 0) ? ' class="is-key"' : '') + '><span class="inst-n" aria-hidden="true">' + (i + 1) + '</span><span>' + esc(s) + '</span></li>';
    }).join('') + '</ol>';
  }
  function installLink() {
    try { if (typeof SITE_URL !== 'undefined' && SITE_URL) return String(SITE_URL); return String(window.location.href); } catch (e) { return ''; }
  }
  function installHost() {
    try {
      var m = String(SITE_URL || '').match(/^https?:\/\/([^\/?#]+)/);
      if (m) return m[1] + '/KOREA';
      if (location && location.hostname) return location.hostname;
    } catch (e) { /* ignore */ }
    return 'sonjinwook.github.io/KOREA';
  }
  function installCopyFeedback() {
    var b = document.getElementById('instCopy');
    if (!b) return;
    b.textContent = installTx().copied;
    b.classList.add('copied');
    if (installCopiedTimer) clearTimeout(installCopiedTimer);
    installCopiedTimer = setTimeout(function () {
      var bb = document.getElementById('instCopy');
      if (bb) { bb.textContent = '🔗 ' + installTx().copyLink; bb.classList.remove('copied'); }
    }, 2400);
  }
  function installCopyLegacy(text, ok) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.left = '-9999px';
      document.body.appendChild(ta); ta.select();
      var done = false;
      try { done = document.execCommand('copy'); } catch (e2) { done = false; }
      document.body.removeChild(ta);
      if (done) ok();
    } catch (e) { /* ignore */ }
  }
  function installCopyLink() {
    var url = installLink();
    if (!url) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(installCopyFeedback, function () { installCopyLegacy(url, installCopyFeedback); });
      } else { installCopyLegacy(url, installCopyFeedback); }
    } catch (e) { installCopyLegacy(url, installCopyFeedback); }
  }
  function installTopBtnHtml() {
    var T = installTx();
    return '<button type="button" class="install-top" id="installBtn" data-act="install-open" aria-label="' + esc(T.aria) + '" title="' + esc(T.aria) + '">' +
      '<span class="install-top-ico" aria-hidden="true">📱</span><span class="install-top-txt">' + esc(T.btn) + '</span></button>';
  }
  function installModalHtml() {
    var T = installTx(), inApp = installIsInApp();
    var andSec = '<section class="inst-sec inst-sec-and" aria-labelledby="instAndH">' +
        '<h3 class="inst-sec-h" id="instAndH">' + esc(T.androidTitle) + '</h3>' +
        '<div class="inst-inapp" id="instInapp"' + (inApp ? '' : ' hidden') + '>' +
          '<p class="inst-inapp-t">📍 ' + esc(T.inappTitle) + '</p>' +
          '<p class="inst-inapp-n">' + esc(T.inappNote) + '</p>' +
          '<div class="inst-inapp-btns"><button type="button" class="inst-copy" id="instCopy" data-act="install-copy">🔗 ' + esc(T.copyLink) + '</button></div>' +
        '</div>' +
        (inApp ? '<div class="inst-illus inst-inapp-illus" aria-hidden="true">' +
          '<div class="inst-bar"><span class="inst-lock">🔒</span><span class="inst-url">' + esc(installHost()) + '</span><span class="inst-dots">⋮<i class="inst-tap">1</i></span></div>' +
          '<div class="inst-menu"><span class="inst-mi on">↗ <b>' + esc(T.openChrome) + '</b></span></div>' +
        '</div>' : '') +
        '<div class="inst-illus" aria-hidden="true">' +
          '<div class="inst-bar"><span class="inst-lock">🔒</span><span class="inst-url">' + esc(installHost()) + '</span><span class="inst-dots">⋮<i class="inst-tap">3</i></span></div>' +
          '<div class="inst-menu"><span class="inst-mi on">➕ <b>' + esc(T.menuAdd) + '</b></span><span class="inst-mi">⬇️ <b>' + esc(T.menuInstall) + '</b></span></div>' +
        '</div>' +
        installSteps(T.androidSteps, inApp) + '</section>';
    var iosSec = '<section class="inst-sec inst-sec-ios" aria-labelledby="instIosH">' +
        '<h3 class="inst-sec-h" id="instIosH">' + esc(T.iphoneTitle) + '</h3>' +
        '<div class="inst-illus" aria-hidden="true">' +
          '<div class="inst-iosbar"><span class="inst-iico">‹</span><span class="inst-iico">›</span><span class="inst-ispace"></span><span class="inst-share">□↑<i class="inst-tap">2</i></span></div>' +
          '<div class="inst-menu"><span class="inst-mi on">➕ <b>' + esc(T.menuIosAdd) + '</b></span><span class="inst-mi">✓ <b>' + esc(T.menuAddBtn) + '</b></span></div>' +
        '</div>' +
        installSteps(T.iphoneSteps, false) + '</section>';
    var guide = installIsIOS() ? (iosSec + andSec) : (andSec + iosSec);
    return '<div class="inst-head"><h3 class="inst-title" id="instTitle">' + esc(T.title) + '</h3>' +
        '<button type="button" class="inst-x" data-act="modal-close" aria-label="' + esc(T.close) + '" title="' + esc(T.close) + '">✕</button></div>' +
      '<p class="inst-sub">' + esc(T.sub) + '</p>' +
      '<div class="inst-done" id="instDone" role="status"><b>' + esc(T.installed) + '</b><small>' + esc(T.installedSub) + '</small></div>' +
      '<button type="button" class="inst-cta" id="instCta" data-act="install-prompt">' + esc(T.cta) + '</button>' +
      '<div class="inst-guide">' + guide + '</div>' +
      '<p class="inst-note">' + esc(T.note) + '</p>' +
      '<div class="inst-actions"><button type="button" class="inst-btn-ghost" data-act="modal-close">' + esc(T.close) + '</button></div>';
  }
  function openInstallModal() {
    openModal(installModalHtml());
    var panel = modal.querySelector('.modal-panel');
    if (panel) {
      panel.classList.add('inst-card');
      panel.setAttribute('aria-label', installTx().title);
      installPanelState();
    }
  }
  function installRunPrompt() {
    var ev = installPromptEvt;
    if (!ev || !ev.prompt) return;
    var cta = document.getElementById('instCta');
    if (cta) cta.disabled = true;
    function settle(res) {
      installPromptEvt = null;
      if (res && res.outcome === 'accepted') installDone = true;
      if (cta) cta.disabled = false;
      installPanelState();
    }
    try {
      ev.prompt();
      var ch = ev.userChoice;
      if (ch && ch.then) ch.then(settle, function () { settle(null); });
      else settle(null);
    } catch (e) { settle(null); }
  }
  window.addEventListener('beforeinstallprompt', function (ev) {
    try { if (ev && ev.preventDefault) ev.preventDefault(); } catch (e) { /* ignore */ }
    installPromptEvt = ev;
    installPanelState();
  });
  window.addEventListener('appinstalled', function () {
    installPromptEvt = null;
    installDone = true;
    installPanelState();
  });

  /* ---------- 🚕 airport taxi stands & fare calculator ---------- */
  var TAXI_TEXT = {"ko":{"kicker":"🚕 공항 택시","title":"공항 택시 승강장 · 바가지 방지 요금 계산기","sub":"공항별 공식 택시 승강장과 목적지까지 정상 예상 요금을 미리 확인해 바가지 요금을 막으세요.","warn":"터미널 안 호객꾼을 절대 따라가지 마세요! 반드시 공식 택시 승강장에서 미터기 택시를 이용하세요.","airLabel":"공항 · 터미널 선택","air":{"icnt1":"인천 T1","icnt2":"인천 T2","gmp":"김포","cju":"제주"},"standTitle":"공식 택시 승강장","standNote":"1층 입국장 밖 · 출처: 인천국제공항공사·한국공항공사 공식 안내 (2026-12 확인)","fareB":"기본 {n}원","destTitle":"목적지 검색","destPh":"목적지 이름 (예: 명동, 강남, 제주시청)","destHint":"검색하거나 아래 목적지를 고르면 정상 예상 요금이 나와요.","noHit":"일치하는 목적지가 없어요. 거리(km)로 직접 계산해 보세요.","allDests":"전체 목적지 보기 ({n}곳)","kmTitle":"거리로 직접 계산","kmPh":"km","kmBtn":"이 거리로 계산","kmNote":"프리셋에 없는 곳은 거리(km)로 계산하세요. 통행료 제외 · 기본 지역 요율","kmChip":"직접 거리","kmSuggest":"직접 거리 {n} km로 계산","nightLabel":"심야 할증","dayBtn":"☀️ 주간","nightBtn":"🌙 심야","nightOn":"심야 할증 {p}% 적용","nightNote":"심야할증 구간 — 서울·인천: 23:00~02:00 40%, 22~23시·02~04시 20% · 경기: 23:00~04:00 30% · 제주: 23:00~04:00 20%","estTag":"[추정]","resTitle":"정상 예상 총액","meter":"미터기 요금","toll":"통행료 (별도)","total":"총액","base":"기본요금","extra":"거리요금","nightFee":"심야 할증 (+{p}%)","outFee":"시계외 할증 (+{p}%)","meterSum":"미터기 합계","time":"예상 소요시간","dist":"예상 거리","aboutMin":"약 {n}분","aboutKm":"약 {n} km","tollBridge":"통행료: {name} {n}원 (승객 실비 · 편도)","tollNone":"통행료 없음","tollNote":"실제 경로에 따라 영종대교(3,200원)·인천대교(2,000원) 통행료가 달라질 수 있어요.","over":"이 금액보다 훨씬 많이 부르면 바가지예요. 120 또는 1330에 신고하세요.","rateNote":"적용 요율: {city} 중형택시 {base}원/{baseKm}km · {per}원/{perM}m · 시간 {timePer}원/{timeS}초","longNote":"20km 이상 장거리 운임(126m당 120원) 적용","outNote":"공항 공동사업구역 밖 — 시계외 할증 {p}% 반영","freeNote":"실제 요금은 미터기와 교통 상황에 따라 달라질 수 있어요. 이 계산을 정상 요금 기준선으로 쓰세요.","checkTitle":"바가지 방지 3단계 체크","checks":["승차 전: 공식 승강장에서 타세요. 호객·정액제(흥정)는 거부하고 미터기 택시만 이용","출발할 때: 미터기(요금계)가 켜지는지 확인","하차할 때: 차량번호가 적힌 영수증을 꼭 받으세요"],"reportTitle":"부당요금 · 불편 신고","reportSub":"바가지 요금을 요구하면 그 자리에서 지불하지 말고 아래 번호로 신고하세요.","report120":"다산콜센터 · 외국어 통역 지원 (서울 택시 민원)","report1330":"한국관광공사 24시간 관광통역안내 · 관광 불편 신고","report112":"경찰 · 불법 호객·협박 신고","appsTitle":"공식 호출 앱 추천","appsText":"Kakao T · Uber · TABA(서울 외국인 전용 택시 앱) — 앱에 표시된 예상 요금도 기준으로 삼아 보세요.","close":"닫기","airLong":{"icnt1":"인천공항 T1","icnt2":"인천공항 T2","gmp":"김포공항","cju":"제주공항"},"cityName":{"seoul":"서울","incheon":"인천","gyeonggi":"경기","jeju":"제주"},"gyStd":"경기 표준형","gyGa":"경기 가형","gyNa":"경기 나형","tollYj":"영종대교","tollIc":"인천대교","L":{"general":"일반택시 (서울·경기·인천)","deluxe":"모범택시","jumbo":"대형택시 (9인승)","intl":"인터내셔널·스마트택시 (외국어 서비스)","reserve":"예약택시","seoul":"일반택시 · 서울 방면","incheon":"일반택시 · 인천 방면","gyeonggi":"일반택시 · 경기 방면 (부천·광명·김포·고양)","outside":"일반택시 · 그 밖의 지역 (시계외)","deluxe2":"모범·대형택시 (9인승)","intl2":"인터내셔널·스마트택시","gmpdom":"국내선 — 1층 6·8번 게이트 → 횡단보도 건너","gmpintl":"국제선 — 1층 3번 게이트 옆","gmpres":"예약택시·카카오T·우버 — 국내선 1층 4~6번 출입문 건너편 · 국제선 2층 1번 게이트 왼쪽 20m","cjugen":"1층 3번 게이트 → 횡단보도 건너 택시 승강장","cjuline":"제주시 방면 / 서귀포·성산 방면 줄이 나뉘어 있으면 현장 안내 표지에 따르세요"},"routeTitle":"출발지 · 도착지","fromLbl":"출발지","toLbl":"도착지","swap":"바꾸기","swapAria":"출발지와 도착지 바꾸기","pickFromTitle":"출발지 선택","pickToTitle":"도착지 선택","pickFromHint":"공항이나 아래 거점을 눌러 출발지를 고르세요.","pickToHint":"공항이나 아래 거점을 눌러 도착지를 고르세요.","airQuick":"공항 바로 선택","pickPh":"출발지·도착지 검색 (예: 명동, 강남, 제주시청)","pickHint":"검색하거나 아래 거점을 누르면 예상 요금이 바로 계산돼요.","allPlaces":"전체 거점 보기 ({n}곳)","sameTitle":"출발지와 도착지가 같아요","sameBody":"서로 다른 곳을 선택하면 예상 요금이 계산돼요.","impossibleTitle":"섬·내륙 간 택시 이동은 불가능해요","impossibleBody":"제주와 육지를 오가는 택시는 없어요. 비행기나 여객선(배편)을 이용해 주세요.","departNote":"도착지가 공항이에요. 출국 시 터미널을 확인하세요 — 인천공항 T1·T2, 김포공항 국내선·국제선은 별도 건물입니다.","standFrom":"출발지 공항의 공식 택시 승강장","standTo":"도착지 공항의 택시 승강장","toAirTitle":"✈️ 공항으로 가는 길 (출국)","toAirBody":"출국 항공편이라면 터미널을 먼저 확인하세요 — 인천공항 T1과 T2, 김포공항 국내선과 국제선은 서로 다른 건물이라 잘못 내리면 공항순환버스로 다시 이동해야 해요."},"en":{"kicker":"🚕 Airport taxi","title":"Airport taxi stands & overcharge-prevention fare calculator","sub":"Check the official taxi stand at each airport and the normal estimated fare to your destination before you ride — so you don't get overcharged.","warn":"Never follow touts inside the terminal! Use the official taxi stand and a metered taxi only.","airLabel":"Choose airport · terminal","air":{"icnt1":"Incheon T1","icnt2":"Incheon T2","gmp":"Gimpo","cju":"Jeju"},"standTitle":"Official taxi stand","standNote":"Outside the 1F arrivals hall · Source: Incheon Airport & Korea Airports Corp. official guides (checked Dec 2026)","fareB":"Base {n} won","destTitle":"Find your destination","destPh":"Destination (e.g. Myeongdong, Gangnam, Jeju City Hall)","destHint":"Search or pick a destination below to see the normal estimated fare.","noHit":"No matching destination. Try calculating by distance (km).","allDests":"All destinations ({n})","kmTitle":"Calculate by distance","kmPh":"km","kmBtn":"Calculate this distance","kmNote":"For places not listed, enter the distance in km. Tolls excluded · local standard rate","kmChip":"Custom distance","kmSuggest":"Calculate for a custom {n} km","nightLabel":"Late-night surcharge","dayBtn":"☀️ Daytime","nightBtn":"🌙 Late night","nightOn":"Late-night surcharge {p}% applied","nightNote":"Late-night windows — Seoul·Incheon: 23:00–02:00 40%, 22–23 & 02–04 20% · Gyeonggi: 23:00–04:00 30% · Jeju: 23:00–04:00 20%","estTag":"[estimate]","resTitle":"Normal estimated total","meter":"Meter fare","toll":"Toll (separate)","total":"Total","base":"Base fare","extra":"Distance fare","nightFee":"Late-night surcharge (+{p}%)","outFee":"Out-of-zone surcharge (+{p}%)","meterSum":"Meter total","time":"Estimated time","dist":"Estimated distance","aboutMin":"≈ {n} min","aboutKm":"≈ {n} km","tollBridge":"Toll: {name} {n} won (passenger pays · one way)","tollNone":"No toll","tollNote":"The actual toll can differ by route: Yeongjong Bridge 3,200 won · Incheon Bridge 2,000 won.","over":"If you're quoted far more than this, it's an overcharge. Report it to 120 or 1330.","rateNote":"Rate: {city} standard taxi {base} won/{baseKm} km · {per} won/{perM} m · time {timePer} won/{timeS} s","longNote":"20 km+ long-distance rate applied (120 won per 126 m)","outNote":"Outside the airport joint zone — {p}% out-of-zone surcharge added","freeNote":"Actual fares depend on the meter, traffic and route. Use this as your normal-fare baseline.","checkTitle":"3-step overcharge-prevention check","checks":["Before riding: use the official stand. Ignore touts and fixed-price offers — take a metered taxi only","On departure: make sure the meter is running","On arrival: always get a receipt showing the vehicle number"],"reportTitle":"Report overcharging or complaints","reportSub":"Don't pay an excessive quote on the spot — report it to the numbers below.","report120":"Dasan Call Center · foreign-language support (Seoul taxi complaints)","report1330":"Korea Tourism Organization 24h tourist hotline · tourism complaints","report112":"Police · illegal solicitation or threats","appsTitle":"Recommended official ride-hailing apps","appsText":"Kakao T · Uber · TABA (Seoul's taxi app for foreign visitors) — the app's estimate is a good reference too.","close":"Close","airLong":{"icnt1":"Incheon Airport T1","icnt2":"Incheon Airport T2","gmp":"Gimpo Airport","cju":"Jeju Airport"},"cityName":{"seoul":"Seoul","incheon":"Incheon","gyeonggi":"Gyeonggi","jeju":"Jeju"},"gyStd":"Gyeonggi standard","gyGa":"Gyeonggi type A","gyNa":"Gyeonggi type B","tollYj":"Yeongjong Bridge","tollIc":"Incheon Bridge","L":{"general":"Standard taxi (Seoul · Gyeonggi · Incheon)","deluxe":"Deluxe taxi","jumbo":"Jumbo taxi (9 seats)","intl":"International · Smart taxi (foreign-language service)","reserve":"Reserved taxi","seoul":"Standard taxi · to Seoul","incheon":"Standard taxi · to Incheon","gyeonggi":"Standard taxi · to Gyeonggi (Bucheon·Gwangmyeong·Gimpo·Goyang)","outside":"Standard taxi · other regions (out of zone)","deluxe2":"Deluxe · Jumbo taxi (9 seats)","intl2":"International · Smart taxi","gmpdom":"Domestic — 1F Gates 6·8 → across the crosswalk","gmpintl":"International — 1F next to Gate 3","gmpres":"Reserved taxi · Kakao T·Uber — Domestic: 1F opposite exits 4–6 · International: 2F Gate 1, 20 m left","cjugen":"1F Gate 3 → across the crosswalk to the taxi stand","cjuline":"If separate queues for Jeju City vs Seogwipo·Seongsan are running, follow the on-site signs"},"routeTitle":"From · To","fromLbl":"From","toLbl":"To","swap":"Swap","swapAria":"Swap origin and destination","pickFromTitle":"Choose your origin","pickToTitle":"Choose your destination","pickFromHint":"Tap an airport or a place below to set your origin.","pickToHint":"Tap an airport or a place below to set your destination.","airQuick":"Quick airport pick","pickPh":"Search origin or destination (e.g. Myeongdong, Gangnam, Jeju City Hall)","pickHint":"Search or tap a place below to calculate the estimated fare right away.","allPlaces":"All places ({n})","sameTitle":"Origin and destination are the same","sameBody":"Choose two different places to calculate the estimated fare.","impossibleTitle":"Taxis can't cross between Jeju Island and the mainland","impossibleBody":"There is no taxi across the sea between Jeju and the mainland. Please take a flight or a ferry.","departNote":"Your destination is an airport. Check your departure terminal — Incheon T1 and T2 are separate terminals, and Gimpo Domestic and International are separate buildings.","standFrom":"Official taxi stand at your origin airport","standTo":"Taxi stand at your destination airport","toAirTitle":"✈️ Heading to the airport (departure)","toAirBody":"For a departing flight, check your terminal first — Incheon T1 and T2, and Gimpo Domestic and International, are in different buildings, so getting off at the wrong one means a shuttle ride back."},"ja":{"kicker":"🚕 空港タクシー","title":"空港タクシー乗り場・ぼったくり防止 運賃計算機","sub":"空港ごとの公式タクシー乗り場と目的地までの適正予想運賃を事前に確認して、ぼったくりを防ぎましょう。","warn":"ターミナル内の客引きには絶対についていかないでください！必ず公式タクシー乗り場でメータータクシーに乗りましょう。","airLabel":"空港・ターミナルを選択","air":{"icnt1":"仁川 T1","icnt2":"仁川 T2","gmp":"金浦","cju":"済州"},"standTitle":"公式タクシー乗り場","standNote":"1階到着ロビー外 · 出典: 仁川国際空港公社・韓国空港公社 公式案内（2026年12月確認）","fareB":"初乗り {n}ウォン","destTitle":"目的地を検索","destPh":"目的地名（例：明洞、江南、済州市庁）","destHint":"検索するか下の目的地を選ぶと、適正予想運賃が表示されます。","noHit":"一致する目的地がありません。距離(km)で直接計算してみてください。","allDests":"すべての目的地を見る（{n}か所）","kmTitle":"距離で直接計算","kmPh":"km","kmBtn":"この距離で計算","kmNote":"リストにない場所は距離(km)で計算。通行料別・基本地域料金","kmChip":"距離を入力","kmSuggest":"直接距離 {n} km で計算","nightLabel":"深夜割増","dayBtn":"☀️ 昼間","nightBtn":"🌙 深夜","nightOn":"深夜割増 {p}% 適用","nightNote":"深夜割増の時間帯 — ソウル・仁川: 23:00〜02:00 40%、22〜23時・02〜04時 20% · 京畿: 23:00〜04:00 30% · 済州: 23:00〜04:00 20%","estTag":"[推定]","resTitle":"適正予想合計","meter":"メーター運賃","toll":"通行料（別途）","total":"合計","base":"基本運賃","extra":"距離運賃","nightFee":"深夜割増（+{p}%）","outFee":"区域外割増（+{p}%）","meterSum":"メーター合計","time":"予想所要時間","dist":"予想距離","aboutMin":"約 {n} 分","aboutKm":"約 {n} km","tollBridge":"通行料: {name} {n}ウォン（実費・片道）","tollNone":"通行料なし","tollNote":"経路により永宗大橋（3,200ウォン）・仁川大橋（2,000ウォン）の通行料が変わることがあります。","over":"これよりずっと高い金額を言われたらぼったくりです。120 または 1330 に通報しましょう。","rateNote":"適用運賃: {city} 中型タクシー {base}ウォン/{baseKm}km · {per}ウォン/{perM}m · 時間 {timePer}ウォン/{timeS}秒","longNote":"20km以上の長距離運賃（126mあたり120ウォン）適用","outNote":"空港共同事業区域外 — 区域外割増 {p}% を反映","freeNote":"実際の運賃はメーター・交通状況・経路で変わります。適正運賃の目安として使ってください。","checkTitle":"ぼったくり防止 3ステップ","checks":["乗車前: 公式乗り場で乗る。客引き・定額の交渉は断り、メータータクシーのみ","出発時: メーターが作動しているか確認","降車時: 車両番号入りの領収書を必ずもらう"],"reportTitle":"不当運賃・トラブルの通報","reportSub":"不当な料金を請求されたら、その場で払わず下の番号へ通報しましょう。","report120":"ダサンコールセンター · 外国語通訳対応（ソウルタクシー苦情）","report1330":"韓国観光公社 24時間観光通訳案内 · 観光トラブル通報","report112":"警察 · 違法な客引き・脅迫の通報","appsTitle":"公式配車アプリのおすすめ","appsText":"Kakao T · Uber · TABA（ソウルの外国人向けタクシーアプリ）— アプリの予想運賃も目安になります。","close":"閉じる","airLong":{"icnt1":"仁川空港 T1","icnt2":"仁川空港 T2","gmp":"金浦空港","cju":"済州空港"},"cityName":{"seoul":"ソウル","incheon":"仁川","gyeonggi":"京畿","jeju":"済州"},"gyStd":"京畿（標準型）","gyGa":"京畿（A型）","gyNa":"京畿（B型）","tollYj":"永宗大橋","tollIc":"仁川大橋","L":{"general":"一般タクシー（ソウル・京畿・仁川）","deluxe":"模範タクシー","jumbo":"大型タクシー（9人乗り）","intl":"インターナショナル・スマートタクシー（外国語対応）","reserve":"予約タクシー","seoul":"一般タクシー・ソウル方面","incheon":"一般タクシー・仁川方面","gyeonggi":"一般タクシー・京畿方面（富川・光明・金浦・高陽）","outside":"一般タクシー・その他の地域（区域外）","deluxe2":"模範・大型タクシー（9人乗り）","intl2":"インターナショナル・スマートタクシー","gmpdom":"国内線 — 1階 6・8番ゲート → 横断歩道を渡って","gmpintl":"国際線 — 1階 3番ゲート横","gmpres":"予約タクシー・Kakao T・Uber — 国内線 1階 4〜6番出入口の向かい · 国際線 2階 1番ゲート左20m","cjugen":"1階 3番ゲート → 横断歩道を渡ってタクシー乗り場","cjuline":"済州市方面／西帰浦・城山方面で列が分かれている場合は、現場の案内表示に従ってください"},"routeTitle":"出発地 · 目的地","fromLbl":"出発地","toLbl":"目的地","swap":"入れ替え","swapAria":"出発地と目的地を入れ替える","pickFromTitle":"出発地を選ぶ","pickToTitle":"目的地を選ぶ","pickFromHint":"空港か下の場所を押して出発地を選んでください。","pickToHint":"空港か下の場所を押して目的地を選んでください。","airQuick":"空港から選ぶ","pickPh":"出発地・目的地を検索（例：明洞、江南、済州市庁）","pickHint":"検索するか下の場所を押すと、予想運賃がすぐに計算されます。","allPlaces":"すべての場所を見る（{n}か所）","sameTitle":"出発地と目的地が同じです","sameBody":"異なる場所を選ぶと予想運賃が計算されます。","impossibleTitle":"島と本土の間はタクシーで移動できません","impossibleBody":"済州と本土を行き来するタクシーはありません。飛行機か旅客船（フェリー）をご利用ください。","departNote":"目的地が空港です。出発ターミナルにご注意ください — 仁川空港はT1・T2、金浦空港は国内線・国際線が別の建物です。","standFrom":"出発空港の公式タクシー乗り場","standTo":"到着空港のタクシー乗り場","toAirTitle":"✈️ 空港へ向かう（出発）","toAirBody":"出発便の方はターミナルを先に確認してください — 仁川空港のT1とT2、金浦空港の国内線と国際線は別の建物で、間違えると空港循環バスで移動し直すことになります。"},"zh":{"kicker":"🚕 机场出租车","title":"机场出租车乘车点 · 防宰客车费计算器","sub":"提前查看各机场官方出租车乘车点和到目的地的正常预估价，防止被宰。","warn":"绝对不要跟随航站楼内的拉客人员！请务必在官方出租车乘车点乘坐打表出租车。","airLabel":"选择机场 · 航站楼","air":{"icnt1":"仁川 T1","icnt2":"仁川 T2","gmp":"金浦","cju":"济州"},"standTitle":"官方出租车乘车点","standNote":"1层到达厅外 · 来源：仁川国际机场公社·韩国机场公社官方指南（2026年12月确认）","fareB":"起步价 {n} 韩元","destTitle":"搜索目的地","destPh":"目的地（例：明洞、江南、济州市厅）","destHint":"搜索或选择下方目的地，即可看到正常预估价。","noHit":"没有匹配的目的地。可用距离(km)直接计算。","allDests":"查看全部目的地（{n}处）","kmTitle":"按距离直接计算","kmPh":"km","kmBtn":"按此距离计算","kmNote":"列表中没有的地点请用距离(km)计算。不含通行费 · 默认地区费率","kmChip":"输入距离","kmSuggest":"按直接距离 {n} km 计算","nightLabel":"夜间加价","dayBtn":"☀️ 白天","nightBtn":"🌙 夜间","nightOn":"夜间加价 {p}% 适用","nightNote":"夜间加价时段 — 首尔·仁川: 23:00–02:00 40%，22–23时·02–04时 20% · 京畿: 23:00–04:00 30% · 济州: 23:00–04:00 20%","estTag":"[预估]","resTitle":"正常预估总额","meter":"计价器车费","toll":"通行费（另计）","total":"总额","base":"起步价","extra":"里程费","nightFee":"夜间加价（+{p}%）","outFee":"跨区加价（+{p}%）","meterSum":"计价器合计","time":"预计用时","dist":"预计距离","aboutMin":"约 {n} 分钟","aboutKm":"约 {n} km","tollBridge":"通行费：{name} {n} 韩元（乘客实付 · 单程）","tollNone":"无通行费","tollNote":"实际通行费会因路线不同：永宗大桥 3,200韩元 · 仁川大桥 2,000韩元。","over":"如果报价远高于此，就是宰客。请拨打 120 或 1330 举报。","rateNote":"适用费率：{city} 中型出租车 {base}韩元/{baseKm}km · 每{perM}m {per}韩元 · 时间每{timeS}秒 {timePer}韩元","longNote":"20km以上适用长途运价（每126m 120韩元）","outNote":"位于机场共同运营区域外 — 已计入跨区加价 {p}%","freeNote":"实际车费会因计价器、路况和路线而不同，请以本计算作为正常车费的基准。","checkTitle":"防宰客三步检查","checks":["上车前：在官方乘车点上车，拒绝拉客和一口价，只坐打表出租车","出发时：确认计价器已启动","下车时：务必索取写有车牌号的发票"],"reportTitle":"不合理车费 · 投诉举报","reportSub":"如被索要高价，不要当场支付，请拨打以下号码举报。","report120":"茶山呼叫中心 · 提供外语翻译（首尔出租车投诉）","report1330":"韩国观光公社 24小时旅游翻译咨询 · 旅游投诉","report112":"警察 · 违法拉客·威胁举报","appsTitle":"推荐官方叫车软件","appsText":"Kakao T · Uber · TABA（首尔外国人专用出租车软件）— 软件上的预估价也可以作为参考。","close":"关闭","airLong":{"icnt1":"仁川机场 T1","icnt2":"仁川机场 T2","gmp":"金浦机场","cju":"济州机场"},"cityName":{"seoul":"首尔","incheon":"仁川","gyeonggi":"京畿","jeju":"济州"},"gyStd":"京畿（标准型）","gyGa":"京畿（A型）","gyNa":"京畿（B型）","tollYj":"永宗大桥","tollIc":"仁川大桥","L":{"general":"普通出租车（首尔·京畿·仁川）","deluxe":"模范出租车","jumbo":"大型出租车（9座）","intl":"国际·智能出租车（外语服务）","reserve":"预约出租车","seoul":"普通出租车 · 首尔方向","incheon":"普通出租车 · 仁川方向","gyeonggi":"普通出租车 · 京畿方向（富川·光明·金浦·高阳）","outside":"普通出租车 · 其他地区（跨区）","deluxe2":"模范·大型出租车（9座）","intl2":"国际·智能出租车","gmpdom":"国内线 — 1层6·8号门 → 过斑马线","gmpintl":"国际线 — 1层3号门旁","gmpres":"预约出租车·Kakao T·Uber — 国内线1层4~6号门对面 · 国际线2层1号门左侧20m","cjugen":"1层3号门 → 过斑马线即出租车乘车点","cjuline":"如济州市方向与西归浦·城山方向分队列，请按现场指示牌排队"},"routeTitle":"出发地 · 目的地","fromLbl":"出发地","toLbl":"目的地","swap":"交换","swapAria":"交换出发地和目的地","pickFromTitle":"选择出发地","pickToTitle":"选择目的地","pickFromHint":"点击机场或下方地点来设置出发地。","pickToHint":"点击机场或下方地点来设置目的地。","airQuick":"快速选择机场","pickPh":"搜索出发地·目的地（例：明洞、江南、济州市厅）","pickHint":"搜索或点击下方地点，即可马上估算车费。","allPlaces":"查看全部地点（{n}处）","sameTitle":"出发地和目的地相同","sameBody":"请选择两个不同的地点以估算车费。","impossibleTitle":"济州岛与内陆之间无法乘坐出租车","impossibleBody":"济州与内陆之间没有出租车。请乘坐飞机或客船（渡轮）。","departNote":"目的地是机场。出境时请注意航站楼 — 仁川机场T1·T2、金浦机场国内线·国际线分别在不同航站楼。","standFrom":"出发机场官方出租车乘车点","standTo":"到达机场出租车乘车点","toAirTitle":"✈️ 前往机场（出境）","toAirBody":"出境旅客请先确认航站楼 — 仁川机场T1与T2、金浦机场国内线与国际线是不同的航站楼，走错需乘机场循环巴士返回。"},"fr":{"kicker":"🚕 Taxi aéroport","title":"Stands de taxi à l'aéroport · calculateur anti-arnaque","sub":"Vérifiez le stand officiel de chaque aéroport et le prix normal estimé jusqu'à votre destination avant de monter — pour éviter les arnaques.","warn":"Ne suivez jamais les rabatteurs dans le terminal ! Prenez uniquement un taxi au compteur au stand officiel.","airLabel":"Choisir aéroport · terminal","air":{"icnt1":"Incheon T1","icnt2":"Incheon T2","gmp":"Gimpo","cju":"Jeju"},"standTitle":"Stand de taxi officiel","standNote":"À l'extérieur du hall d'arrivée (1er étage) · Source : guides officiels d'Incheon Airport et Korea Airports Corp. (vérifié déc. 2026)","fareB":"Prise en charge {n} KRW","destTitle":"Chercher une destination","destPh":"Destination (ex. Myeongdong, Gangnam, mairie de Jeju)","destHint":"Cherchez ou choisissez une destination ci-dessous pour voir le prix normal estimé.","noHit":"Aucune destination trouvée. Essayez le calcul par distance (km).","allDests":"Toutes les destinations ({n})","kmTitle":"Calculer par distance","kmPh":"km","kmBtn":"Calculer cette distance","kmNote":"Pour un lieu non listé, saisissez la distance en km. Péages exclus · tarif local standard","kmChip":"Distance personnalisée","kmSuggest":"Calculer pour une distance de {n} km","nightLabel":"Majoration de nuit","dayBtn":"☀️ Jour","nightBtn":"🌙 Nuit","nightOn":"Majoration de nuit {p}% appliquée","nightNote":"Créneaux de nuit — Séoul·Incheon : 23h–02h 40 %, 22–23h et 02–04h 20 % · Gyeonggi : 23h–04h 30 % · Jeju : 23h–04h 20 %","estTag":"[estimation]","resTitle":"Total normal estimé","meter":"Tarif compteur","toll":"Péage (en plus)","total":"Total","base":"Prise en charge","extra":"Tarif distance","nightFee":"Majoration de nuit (+{p}%)","outFee":"Majoration hors zone (+{p}%)","meterSum":"Total compteur","time":"Durée estimée","dist":"Distance estimée","aboutMin":"≈ {n} min","aboutKm":"≈ {n} km","tollBridge":"Péage : {name} {n} KRW (à la charge du passager · aller simple)","tollNone":"Pas de péage","tollNote":"Le péage réel varie selon l'itinéraire : pont Yeongjong 3 200 KRW · pont d'Incheon 2 000 KRW.","over":"Si on vous demande beaucoup plus, c'est une arnaque. Signalez-le au 120 ou au 1330.","rateNote":"Tarif : taxi standard {city} {base} KRW/{baseKm} km · {per} KRW/{perM} m · temps {timePer} KRW/{timeS} s","longNote":"Tarif longue distance 20 km+ appliqué (120 KRW/126 m)","outNote":"Hors zone commune de l'aéroport — majoration hors zone {p}% ajoutée","freeNote":"Le prix réel varie selon le compteur, la circulation et l'itinéraire. Utilisez ceci comme référence du prix normal.","checkTitle":"Contrôle anti-arnaque en 3 étapes","checks":["Avant de monter : au stand officiel. Refusez les rabatteurs et les forfaits — taxi au compteur seulement","Au départ : vérifiez que le compteur est enclenché","À l'arrivée : demandez toujours un reçu avec le numéro du véhicule"],"reportTitle":"Signaler un prix abusif ou un problème","reportSub":"Ne payez pas un prix excessif sur place — signalez-le aux numéros ci-dessous.","report120":"Dasan Call Center · assistance en langues étrangères (plaintes taxi Séoul)","report1330":"Office du tourisme de Corée, hotline 24 h · traduction et plaintes touristiques","report112":"Police · sollicitation illégale ou menaces","appsTitle":"Applications officielles recommandées","appsText":"Kakao T · Uber · TABA (l'appli taxi de Séoul pour les visiteurs étrangers) — l'estimation de l'appli est aussi une bonne référence.","close":"Fermer","airLong":{"icnt1":"Aéroport d'Incheon T1","icnt2":"Aéroport d'Incheon T2","gmp":"Aéroport de Gimpo","cju":"Aéroport de Jeju"},"cityName":{"seoul":"Séoul","incheon":"Incheon","gyeonggi":"Gyeonggi","jeju":"Jeju"},"gyStd":"Gyeonggi standard","gyGa":"Gyeonggi type A","gyNa":"Gyeonggi type B","tollYj":"pont Yeongjong","tollIc":"pont d'Incheon","L":{"general":"Taxi standard (Séoul · Gyeonggi · Incheon)","deluxe":"Taxi deluxe","jumbo":"Grand taxi (9 places)","intl":"Taxi international · smart (service en langues étrangères)","reserve":"Taxi réservé","seoul":"Taxi standard · vers Séoul","incheon":"Taxi standard · vers Incheon","gyeonggi":"Taxi standard · vers Gyeonggi (Bucheon·Gwangmyeong·Gimpo·Goyang)","outside":"Taxi standard · autres régions (hors zone)","deluxe2":"Taxi deluxe · grand (9 places)","intl2":"Taxi international · smart","gmpdom":"National — 1er étage, portes 6·8 → après le passage piéton","gmpintl":"International — 1er étage, à côté de la porte 3","gmpres":"Taxi réservé · Kakao T·Uber — National : 1er étage face aux portes 4–6 · International : 2e étage porte 1, 20 m à gauche","cjugen":"1er étage porte 3 → après le passage piéton, stand de taxis","cjuline":"Si des files séparées existent (centre de Jeju / Seogwipo·Seongsan), suivez la signalétique sur place"},"routeTitle":"Départ · Arrivée","fromLbl":"Départ","toLbl":"Arrivée","swap":"Inverser","swapAria":"Inverser le départ et l'arrivée","pickFromTitle":"Choisir le point de départ","pickToTitle":"Choisir la destination","pickFromHint":"Touchez un aéroport ou un lieu ci-dessous pour définir le départ.","pickToHint":"Touchez un aéroport ou un lieu ci-dessous pour définir la destination.","airQuick":"Choix rapide d'aéroport","pickPh":"Rechercher départ ou destination (ex. Myeongdong, Gangnam, mairie de Jeju)","pickHint":"Recherchez ou touchez un lieu ci-dessous pour calculer immédiatement le tarif estimé.","allPlaces":"Tous les lieux ({n})","sameTitle":"Le départ et l'arrivée sont identiques","sameBody":"Choisissez deux lieux différents pour calculer le tarif estimé.","impossibleTitle":"Pas de taxi entre l'île de Jeju et le continent","impossibleBody":"Aucun taxi ne relie Jeju au continent. Prenez un avion ou un ferry.","departNote":"Votre destination est un aéroport. Vérifiez le terminal de départ — à Incheon, T1 et T2 sont distincts ; à Gimpo, les terminaux national et international sont deux bâtiments séparés.","standFrom":"Stand de taxi officiel de l'aéroport de départ","standTo":"Stand de taxi de l'aéroport d'arrivée","toAirTitle":"✈️ Vers l'aéroport (départ)","toAirBody":"Pour un vol au départ, vérifiez d'abord votre terminal — à Incheon T1 et T2, à Gimpo le national et l'international sont des bâtiments distincts ; en cas d'erreur, il faut reprendre la navette."},"th":{"kicker":"🚕 แท็กซี่สนามบิน","title":"จุดขึ้นแท็กซี่สนามบิน · เครื่องคิดเลขราคาเที่ยวป้องกันโดนโก่ง","sub":"ตรวจสอบจุดขึ้นแท็กซี่ทางการของแต่ละสนามบินและราคาปกติถึงปลายทางล่วงหน้า เพื่อป้องกันการโก่งราคา","warn":"ห้ามตามคนชักชวนในอาคารผู้โดยสารเด็ดขาด! ใช้จุดขึ้นแท็กซี่ทางการและแท็กซี่มิเตอร์เท่านั้น","airLabel":"เลือกสนามบิน · อาคาร","air":{"icnt1":"อินชอน T1","icnt2":"อินชอน T2","gmp":"กิมโป","cju":"เชจู"},"standTitle":"จุดขึ้นแท็กซี่ทางการ","standNote":"ด้านนอกชั้น 1 ห้องผู้โดยสารขาเข้า · แหล่งที่มา: การท่าอากาศยานอินชอน·การท่าอากาศยานเกาหลี (ตรวจ ธ.ค. 2026)","fareB":"เริ่มต้น {n} วอน","destTitle":"ค้นหาปลายทาง","destPh":"ชื่อปลายทาง (เช่น เมียงดง, คังนัม, ศาลากลางเชจู)","destHint":"ค้นหาหรือเลือกปลายทางด้านล่างเพื่อดูราคาปกติโดยประมาณ","noHit":"ไม่พบปลายทางที่ตรงกัน ลองคำนวณตามระยะทาง (km)","allDests":"ดูปลายทางทั้งหมด ({n} แห่ง)","kmTitle":"คำนวณตามระยะทาง","kmPh":"km","kmBtn":"คำนวณระยะนี้","kmNote":"สำหรับที่ไม่อยู่ในรายการ ใส่ระยะทาง (km) · ไม่รวมค่าทาง · อัตราพื้นฐานท้องถิ่น","kmChip":"ระยะทางเอง","kmSuggest":"คำนวณระยะทาง {n} km","nightLabel":"ค่าธรรมเนียมกลางคืน","dayBtn":"☀️ กลางวัน","nightBtn":"🌙 กลางคืน","nightOn":"คิดค่าธรรมเนียมกลางคืน {p}%","nightNote":"ช่วงกลางคืน — โซล·อินชอน: 23:00–02:00 40%, 22–23 & 02–04 น. 20% · คยองกี: 23:00–04:00 30% · เชจู: 23:00–04:00 20%","estTag":"[ประมาณการ]","resTitle":"ราคารวมปกติโดยประมาณ","meter":"ค่าแท็กซี่มิเตอร์","toll":"ค่าทาง (แยก)","total":"รวม","base":"ค่าเริ่มต้น","extra":"ค่าตามระยะทาง","nightFee":"ค่าธรรมเนียมกลางคืน (+{p}%)","outFee":"ค่าธรรมเนียมนอกเขต (+{p}%)","meterSum":"รวมมิเตอร์","time":"เวลาที่ใช้โดยประมาณ","dist":"ระยะทางโดยประมาณ","aboutMin":"ประมาณ {n} นาที","aboutKm":"ประมาณ {n} km","tollBridge":"ค่าทาง: {name} {n} วอน (ผู้โดยสารจ่ายจริง · เที่ยวเดียว)","tollNone":"ไม่มีค่าทาง","tollNote":"ค่าทางจริงขึ้นอยู่กับเส้นทาง: สะพานยองจง 3,200 วอน · สะพานอินชอน 2,000 วอน","over":"ถ้าเรียกมากกว่านี้มากถือว่าโก่งราคา แจ้ง 120 หรือ 1330","rateNote":"อัตรา: แท็กซี่ขนาดกลาง {city} {base} วอน/{baseKm} km · {per} วอน/{perM} ม. · เวลา {timePer} วอน/{timeS} วิ","longNote":"คิดค่าโดยสารระยะไกล 20km+ (120 วอน/126 ม.)","outNote":"อยู่นอกเขตกิจการร่วมของสนามบิน — บวกค่าธรรมเนียมนอกเขต {p}%","freeNote":"ราคาจริงขึ้นอยู่กับมิเตอร์ การจราจร และเส้นทาง ใช้ตัวเลขนี้เป็นเกณฑ์ราคาปกติ","checkTitle":"เช็ก 3 ขั้นตอนกันโดนโก่ง","checks":["ก่อนขึ้น: ขึ้นที่จุดทางการ ปฏิเสธคนชักชวนและราคาเหมา ใช้แท็กซี่มิเตอร์เท่านั้น","ตอนออกตัว: ตรวจว่ามิเตอร์เริ่มทำงาน","ตอนลงรถ: รับใบเสร็จที่มีเลขทะเบียนรถเสมอ"],"reportTitle":"ร้องเรียนค่าโดยสารไม่เป็นธรรม","reportSub":"ถ้าถูกเรียกเงินสูงเกิน อย่าจ่ายตรงนั้น ให้แจ้งเบอร์ด้านล่าง","report120":"ดาซันคอลเซ็นเตอร์ · มีล่ามภาษาต่างประเทศ (ร้องเรียนแท็กซี่โซล)","report1330":"องค์การการท่องเที่ยวเกาหลี สายด่วน 24 ชม. · ล่ามและร้องเรียนด้านการท่องเที่ยว","report112":"ตำรวจ · คนชักชวนผิดกฎหมาย/ข่มขู่","appsTitle":"แอปเรียกรถทางการที่แนะนำ","appsText":"Kakao T · Uber · TABA (แอปแท็กซี่สำหรับชาวต่างชาติในโซล) — ราคาประมาณในแอปใช้เป็นเกณฑ์ได้เช่นกัน","close":"ปิด","airLong":{"icnt1":"สนามบินอินชอน T1","icnt2":"สนามบินอินชอน T2","gmp":"สนามบินกิมโป","cju":"สนามบินเชจู"},"cityName":{"seoul":"โซล","incheon":"อินชอน","gyeonggi":"คยองกี","jeju":"เชจู"},"gyStd":"คยองกี มาตรฐาน","gyGa":"คยองกี แบบ A","gyNa":"คยองกี แบบ B","tollYj":"สะพานยองจง","tollIc":"สะพานอินชอน","L":{"general":"แท็กซี่ทั่วไป (โซล·คยองกี·อินชอน)","deluxe":"แท็กซี่โมบอม (ระดับดี)","jumbo":"แท็กซี่ขนาดใหญ่ (9 ที่นั่ง)","intl":"แท็กซี่อินเตอร์เนชันแนล·สมาร์ท (บริการภาษาต่างประเทศ)","reserve":"แท็กซี่สำรอง","seoul":"แท็กซี่ทั่วไป · ฝั่งโซล","incheon":"แท็กซี่ทั่วไป · ฝั่งอินชอน","gyeonggi":"แท็กซี่ทั่วไป · ฝั่งคยองกี (บูชอน·ควังมยอง·กิมโป·โคยาง)","outside":"แท็กซี่ทั่วไป · ต่างเขต (นอกเขต)","deluxe2":"แท็กซี่โมบอม·ขนาดใหญ่ (9 ที่นั่ง)","intl2":"แท็กซี่อินเตอร์เนชันแนล·สมาร์ท","gmpdom":"ในประเทศ — ชั้น 1 ประตู 6·8 → ข้ามทางม้าลาย","gmpintl":"ระหว่างประเทศ — ชั้น 1 ข้างประตู 3","gmpres":"แท็กซี่สำรอง·Kakao T·Uber — ในประเทศ ชั้น 1 ตรงข้ามประตู 4–6 · ระหว่างประเทศ ชั้น 2 ประตู 1 ซ้าย 20 ม.","cjugen":"ชั้น 1 ประตู 3 → ข้ามทางม้าลายถึงจุดขึ้นแท็กซี่","cjuline":"หากมีการแยกคิว ฝั่งตัวเมืองเชจู / ซอกวีโพ·ซองซาน ให้ทำตามป้ายในสถานที่"},"routeTitle":"ต้นทาง · ปลายทาง","fromLbl":"ต้นทาง","toLbl":"ปลายทาง","swap":"สลับ","swapAria":"สลับต้นทางและปลายทาง","pickFromTitle":"เลือกต้นทาง","pickToTitle":"เลือกปลายทาง","pickFromHint":"แตะสนามบินหรือสถานที่ด้านล่างเพื่อเลือกต้นทาง","pickToHint":"แตะสนามบินหรือสถานที่ด้านล่างเพื่อเลือกปลายทาง","airQuick":"เลือกสนามบินด่วน","pickPh":"ค้นหาต้นทาง·ปลายทาง (เช่น เมียงดง, คังนัม, ศาลากลางเชจู)","pickHint":"ค้นหาหรือแตะสถานที่ด้านล่างเพื่อคำนวณราคาโดยประมาณทันที","allPlaces":"ดูสถานที่ทั้งหมด ({n} แห่ง)","sameTitle":"ต้นทางและปลายทางเดียวกัน","sameBody":"เลือกสองสถานที่ที่ต่างกันเพื่อคำนวณราคาโดยประมาณ","impossibleTitle":"แท็กซี่ไม่สามารถข้ามระหว่างเกาะเชจูกับแผ่นดินใหญ่ได้","impossibleBody":"ไม่มีแท็กซี่ข้ามทะเลระหว่างเชจูกับแผ่นดินใหญ่ กรุณาใช้เครื่องบินหรือเรือโดยสาร","departNote":"ปลายทางเป็นสนามบิน ตรวจสอบอาคารผู้โดยสารขาออก — อินชอน T1 กับ T2 และสนามบินกิมโปในประเทศกับระหว่างประเทศเป็นคนละอาคาร","standFrom":"จุดขึ้นแท็กซี่ทางการของสนามบินต้นทาง","standTo":"จุดขึ้นแท็กซี่ของสนามบินปลายทาง","toAirTitle":"✈️ ไปสนามบิน (ขาออก)","toAirBody":"หากเป็นเที่ยวบินขาออก ให้ตรวจสอบอาคารผู้โดยสารก่อน — อินชอน T1 กับ T2 และสนามบินกิมโปในประเทศกับระหว่างประเทศเป็นคนละอาคาร หากลงผิดต้องนั่งรถรับส่งกลับมา"},"vi":{"kicker":"🚕 Taxi sân bay","title":"Điểm đón taxi sân bay · Máy tính cước chống chặt chém","sub":"Xem trước điểm đón taxi chính thức của từng sân bay và mức giá bình thường tới điểm đến để tránh bị chặt chém.","warn":"Tuyệt đối không đi theo người mời chào trong nhà ga! Hãy dùng điểm đón taxi chính thức và taxi có đồng hồ.","airLabel":"Chọn sân bay · nhà ga","air":{"icnt1":"Incheon T1","icnt2":"Incheon T2","gmp":"Gimpo","cju":"Jeju"},"standTitle":"Điểm đón taxi chính thức","standNote":"Ngoài sảnh đến tầng 1 · Nguồn: hướng dẫn chính thức của Incheon Airport & Korea Airports Corp. (kiểm tra 12/2026)","fareB":"Giá mở cửa {n} won","destTitle":"Tìm điểm đến","destPh":"Tên điểm đến (vd: Myeongdong, Gangnam, Tòa thị chính Jeju)","destHint":"Tìm hoặc chọn điểm đến bên dưới để xem mức giá ước tính bình thường.","noHit":"Không tìm thấy điểm đến. Hãy thử tính theo khoảng cách (km).","allDests":"Xem tất cả điểm đến ({n} nơi)","kmTitle":"Tính theo khoảng cách","kmPh":"km","kmBtn":"Tính khoảng cách này","kmNote":"Địa điểm không có trong danh sách: nhập khoảng cách (km). Chưa gồm phí đường · giá chuẩn địa phương","kmChip":"Khoảng cách tự nhập","kmSuggest":"Tính cho khoảng cách {n} km","nightLabel":"Phụ phí ban đêm","dayBtn":"☀️ Ban ngày","nightBtn":"🌙 Ban đêm","nightOn":"Áp dụng phụ phí ban đêm {p}%","nightNote":"Khung giờ đêm — Seoul·Incheon: 23:00–02:00 40%, 22–23 & 02–04 20% · Gyeonggi: 23:00–04:00 30% · Jeju: 23:00–04:00 20%","estTag":"[ước tính]","resTitle":"Tổng giá bình thường ước tính","meter":"Tiền đồng hồ","toll":"Phí đường (riêng)","total":"Tổng cộng","base":"Giá mở cửa","extra":"Phí theo km","nightFee":"Phụ phí ban đêm (+{p}%)","outFee":"Phụ phí ngoài khu vực (+{p}%)","meterSum":"Tổng đồng hồ","time":"Thời gian ước tính","dist":"Khoảng cách ước tính","aboutMin":"≈ {n} phút","aboutKm":"≈ {n} km","tollBridge":"Phí đường: {name} {n} won (khách trả · một chiều)","tollNone":"Không có phí đường","tollNote":"Phí đường thực tế thay đổi theo lộ trình: cầu Yeongjong 3.200 won · cầu Incheon 2.000 won.","over":"Nếu bị đòi cao hơn nhiều, đó là chặt chém. Hãy báo 120 hoặc 1330.","rateNote":"Biểu giá: taxi trung {city} {base} won/{baseKm} km · {per} won/{perM} m · thời gian {timePer} won/{timeS} giây","longNote":"Áp dụng giá đường dài từ 20 km (120 won/126 m)","outNote":"Ngoài khu vực chung của sân bay — cộng phụ phí ngoài khu vực {p}%","freeNote":"Cước thực tế tùy đồng hồ, giao thông và lộ trình. Hãy dùng mức này làm mốc giá bình thường.","checkTitle":"3 bước kiểm tra chống chặt chém","checks":["Trước khi lên: dùng điểm đón chính thức. Từ chối người mời chào và giá thỏa thuận — chỉ đi taxi có đồng hồ","Khi xuất phát: kiểm tra đồng hồ đã bật","Khi xuống xe: luôn lấy hóa đơn có biển số xe"],"reportTitle":"Báo cáo cước vô lý · khiếu nại","reportSub":"Nếu bị đòi phí quá cao, đừng trả ngay — hãy báo cho các số dưới đây.","report120":"Tổng đài Dasan · hỗ trợ phiên dịch tiếng nước ngoài (khiếu nại taxi Seoul)","report1330":"Tổng cục Du lịch Hàn Quốc · hotline 24h phiên dịch & khiếu nại du lịch","report112":"Cảnh sát · mời chào trái phép hoặc đe dọa","appsTitle":"Ứng dụng gọi xe chính thức nên dùng","appsText":"Kakao T · Uber · TABA (ứng dụng taxi cho khách nước ngoài tại Seoul) — giá ước tính trên ứng dụng cũng là mốc tham khảo tốt.","close":"Đóng","airLong":{"icnt1":"Sân bay Incheon T1","icnt2":"Sân bay Incheon T2","gmp":"Sân bay Gimpo","cju":"Sân bay Jeju"},"cityName":{"seoul":"Seoul","incheon":"Incheon","gyeonggi":"Gyeonggi","jeju":"Jeju"},"gyStd":"Gyeonggi chuẩn","gyGa":"Gyeonggi loại A","gyNa":"Gyeonggi loại B","tollYj":"cầu Yeongjong","tollIc":"cầu Incheon","L":{"general":"Taxi thường (Seoul · Gyeonggi · Incheon)","deluxe":"Taxi cao cấp (mobeom)","jumbo":"Taxi cỡ lớn (9 chỗ)","intl":"Taxi quốc tế · thông minh (phục vụ ngoại ngữ)","reserve":"Taxi đặt trước","seoul":"Taxi thường · hướng Seoul","incheon":"Taxi thường · hướng Incheon","gyeonggi":"Taxi thường · hướng Gyeonggi (Bucheon·Gwangmyeong·Gimpo·Goyang)","outside":"Taxi thường · khu vực khác (ngoài khu)","deluxe2":"Taxi cao cấp · cỡ lớn (9 chỗ)","intl2":"Taxi quốc tế · thông minh","gmpdom":"Nội địa — Tầng 1 cổng 6·8 → qua vạch sang đường","gmpintl":"Quốc tế — Tầng 1 cạnh cổng 3","gmpres":"Taxi đặt trước · Kakao T·Uber — Nội địa: Tầng 1 đối diện cửa 4–6 · Quốc tế: Tầng 2 cổng 1, bên trái 20 m","cjugen":"Tầng 1 cổng 3 → qua vạch sang đường là điểm đón taxi","cjuline":"Nếu có hàng riêng cho hướng trung tâm Jeju / Seogwipo·Seongsan, hãy làm theo biển chỉ dẫn tại chỗ"},"routeTitle":"Điểm đi · Điểm đến","fromLbl":"Điểm đi","toLbl":"Điểm đến","swap":"Đổi chiều","swapAria":"Đổi điểm đi và điểm đến","pickFromTitle":"Chọn điểm đi","pickToTitle":"Chọn điểm đến","pickFromHint":"Nhấn sân bay hoặc địa điểm bên dưới để chọn điểm đi.","pickToHint":"Nhấn sân bay hoặc địa điểm bên dưới để chọn điểm đến.","airQuick":"Chọn nhanh sân bay","pickPh":"Tìm điểm đi·điểm đến (vd: Myeongdong, Gangnam, Tòa thị chính Jeju)","pickHint":"Tìm hoặc nhấn địa điểm bên dưới để tính ngay mức giá ước tính.","allPlaces":"Xem tất cả địa điểm ({n} nơi)","sameTitle":"Điểm đi và điểm đến trùng nhau","sameBody":"Hãy chọn hai địa điểm khác nhau để tính giá ước tính.","impossibleTitle":"Không thể đi taxi giữa đảo Jeju và đất liền","impossibleBody":"Không có taxi qua biển giữa Jeju và đất liền. Hãy đi máy bay hoặc tàu khách (phà).","departNote":"Điểm đến là sân bay. Hãy kiểm tra nhà ga khởi hành — Incheon T1 và T2, sân bay Gimpo nội địa và quốc tế là các nhà ga riêng biệt.","standFrom":"Điểm đón taxi chính thức tại sân bay đi","standTo":"Điểm đón taxi tại sân bay đến","toAirTitle":"✈️ Đi sân bay (khởi hành)","toAirBody":"Nếu là chuyến bay khởi hành, hãy kiểm tra nhà ga trước — Incheon T1 và T2, sân bay Gimpo nội địa và quốc tế là các nhà ga khác nhau; xuống nhầm sẽ phải đi xe buýt trung chuyển quay lại."},"de":{"kicker":"🚕 Flughafen-Taxi","title":"Taxistände am Flughafen · Preisrechner gegen Abzocke","sub":"Prüfe vor der Fahrt den offiziellen Taxistand je Flughafen und den normalen geschätzten Preis zu deinem Ziel — so wirst du nicht abgezockt.","warn":"Folge niemals Schleppern im Terminal! Nutze nur den offiziellen Taxistand und ein Taxi mit Taxameter.","airLabel":"Flughafen · Terminal wählen","air":{"icnt1":"Incheon T1","icnt2":"Incheon T2","gmp":"Gimpo","cju":"Jeju"},"standTitle":"Offizieller Taxistand","standNote":"Außerhalb der Ankunftshalle (1. OG) · Quelle: offizielle Hinweise von Incheon Airport & Korea Airports Corp. (geprüft Dez. 2026)","fareB":"Grundpreis {n} Won","destTitle":"Ziel suchen","destPh":"Zielort (z. B. Myeongdong, Gangnam, Rathaus Jeju)","destHint":"Suche oder wähle unten ein Ziel – dann erscheint der normale geschätzte Preis.","noHit":"Kein Ziel gefunden. Versuche die Berechnung nach Entfernung (km).","allDests":"Alle Ziele anzeigen ({n})","kmTitle":"Nach Entfernung berechnen","kmPh":"km","kmBtn":"Diese Entfernung berechnen","kmNote":"Für Orte nicht in der Liste: Entfernung in km eingeben. Ohne Maut · lokaler Grundtarif","kmChip":"Eigene Entfernung","kmSuggest":"Für {n} km berechnen","nightLabel":"Nachtzuschlag","dayBtn":"☀️ Tagsüber","nightBtn":"🌙 Nachts","nightOn":"Nachtzuschlag {p} % berechnet","nightNote":"Nachtzeiten — Seoul·Incheon: 23:00–02:00 40 %, 22–23 & 02–04 Uhr 20 % · Gyeonggi: 23:00–04:00 30 % · Jeju: 23:00–04:00 20 %","estTag":"[Schätzung]","resTitle":"Normaler geschätzter Gesamtpreis","meter":"Taxameter-Fahrpreis","toll":"Maut (extra)","total":"Gesamt","base":"Grundpreis","extra":"Streckenpreis","nightFee":"Nachtzuschlag (+{p} %)","outFee":"Zuschlag außerhalb des Gebiets (+{p} %)","meterSum":"Taxameter-Summe","time":"Geschätzte Dauer","dist":"Geschätzte Entfernung","aboutMin":"ca. {n} Min.","aboutKm":"ca. {n} km","tollBridge":"Maut: {name} {n} Won (zahlt der Fahrgast · einfache Fahrt)","tollNone":"Keine Maut","tollNote":"Die tatsächliche Maut hängt von der Route ab: Yeongjong-Brücke 3.200 Won · Incheon-Brücke 2.000 Won.","over":"Wird deutlich mehr verlangt, ist es Abzocke. Melde es unter 120 oder 1330.","rateNote":"Tarif: {city} Standardtaxi {base} Won/{baseKm} km · {per} Won/{perM} m · Zeit {timePer} Won/{timeS} s","longNote":"Langstreckentarif ab 20 km (120 Won/126 m) angewendet","outNote":"Außerhalb des gemeinsamen Flughafengebiets — {p} % Gebietszuschlag berechnet","freeNote":"Der echte Preis hängt von Taxameter, Verkehr und Route ab. Nutze dies als Orientierung für den Normalpreis.","checkTitle":"3-Schritte-Check gegen Abzocke","checks":["Vor der Fahrt: nur am offiziellen Stand einsteigen. Schlepper und Festpreise ablehnen – nur Taxi mit Taxameter","Bei der Abfahrt: prüfen, ob der Taxameter läuft","Bei der Ankunft: immer eine Quittung mit Fahrzeugnummer verlangen"],"reportTitle":"Überhöhte Preise melden & Beschwerden","reportSub":"Zahle einen überhöhten Preis nicht sofort – melde ihn unter den untenstehenden Nummern.","report120":"Dasan Call Center · Fremdsprachenhilfe (Taxi-Beschwerden Seoul)","report1330":"Korea Tourism Organization, 24-h-Hotline · Dolmetsch & Tourismusbeschwerden","report112":"Polizei · illegales Anwerben oder Drohungen","appsTitle":"Empfohlene offizielle Apps","appsText":"Kakao T · Uber · TABA (Seouls Taxi-App für ausländische Gäste) – auch die Schätzung der App ist eine gute Orientierung.","close":"Schließen","airLong":{"icnt1":"Flughafen Incheon T1","icnt2":"Flughafen Incheon T2","gmp":"Flughafen Gimpo","cju":"Flughafen Jeju"},"cityName":{"seoul":"Seoul","incheon":"Incheon","gyeonggi":"Gyeonggi","jeju":"Jeju"},"gyStd":"Gyeonggi Standard","gyGa":"Gyeonggi Typ A","gyNa":"Gyeonggi Typ B","tollYj":"Yeongjong-Brücke","tollIc":"Incheon-Brücke","L":{"general":"Normales Taxi (Seoul · Gyeonggi · Incheon)","deluxe":"Deluxe-Taxi","jumbo":"Großraumtaxi (9 Sitze)","intl":"Internationales · Smart-Taxi (Fremdsprachenservice)","reserve":"Vorbestelltes Taxi","seoul":"Normales Taxi · Richtung Seoul","incheon":"Normales Taxi · Richtung Incheon","gyeonggi":"Normales Taxi · Richtung Gyeonggi (Bucheon·Gwangmyeong·Gimpo·Goyang)","outside":"Normales Taxi · andere Regionen (außerhalb)","deluxe2":"Deluxe- · Großraumtaxi (9 Sitze)","intl2":"Internationales · Smart-Taxi","gmpdom":"Inland — 1. OG, Ausgänge 6·8 → über den Zebrastreifen","gmpintl":"International — 1. OG neben Ausgang 3","gmpres":"Vorbestelltes Taxi · Kakao T·Uber — Inland: 1. OG gegenüber Ausgängen 4–6 · International: 2. OG Ausgang 1, 20 m links","cjugen":"1. OG Ausgang 3 → über den Zebrastreifen zum Taxistand","cjuline":"Falls es getrennte Reihen gibt (Stadt Jeju / Seogwipo·Seongsan), folge den Schildern vor Ort"},"routeTitle":"Start · Ziel","fromLbl":"Start","toLbl":"Ziel","swap":"Tauschen","swapAria":"Start und Ziel tauschen","pickFromTitle":"Start wählen","pickToTitle":"Ziel wählen","pickFromHint":"Tippe auf einen Flughafen oder Ort unten, um den Start festzulegen.","pickToHint":"Tippe auf einen Flughafen oder Ort unten, um das Ziel festzulegen.","airQuick":"Flughafen schnell wählen","pickPh":"Start·Ziel suchen (z. B. Myeongdong, Gangnam, Rathaus Jeju)","pickHint":"Suche oder tippe unten auf einen Ort – der geschätzte Preis wird sofort berechnet.","allPlaces":"Alle Orte anzeigen ({n})","sameTitle":"Start und Ziel sind gleich","sameBody":"Wähle zwei verschiedene Orte, um den geschätzten Preis zu berechnen.","impossibleTitle":"Zwischen Jeju-Insel und Festland fährt kein Taxi","impossibleBody":"Es gibt kein Taxi über das Meer zwischen Jeju und dem Festland. Nimm bitte ein Flugzeug oder eine Fähre.","departNote":"Dein Ziel ist ein Flughafen. Prüfe das Abflugterminal — Incheon T1 und T2 sowie Gimpo Inland und International sind getrennte Terminals.","standFrom":"Offizieller Taxistand am Startflughafen","standTo":"Taxistand am Zielflughafen","toAirTitle":"✈️ Zum Flughafen (Abflug)","toAirBody":"Prüfe bei einem Abflug zuerst das Terminal — Incheon T1 und T2 sowie Gimpo Inland und International sind verschiedene Gebäude; bei falschem Ausstieg musst du mit dem Shuttle zurückfahren."},"it":{"kicker":"🚕 Taxi aeroporto","title":"Postazioni taxi in aeroporto · Calcolatore tariffe anti-truffa","sub":"Controlla in anticipo la postazione ufficiale di ogni aeroporto e il prezzo normale stimato fino alla destinazione, per evitare fregature.","warn":"Non seguire mai gli adescatori dentro il terminal! Usa solo la postazione ufficiale e un taxi con tassametro.","airLabel":"Scegli aeroporto · terminal","air":{"icnt1":"Incheon T1","icnt2":"Incheon T2","gmp":"Gimpo","cju":"Jeju"},"standTitle":"Postazione taxi ufficiale","standNote":"Fuori dalla sala arrivi al 1° piano · Fonte: guide ufficiali di Incheon Airport e Korea Airports Corp. (verificato dic. 2026)","fareB":"Corsa iniziale {n} won","destTitle":"Cerca destinazione","destPh":"Destinazione (es. Myeongdong, Gangnam, municipio di Jeju)","destHint":"Cerca o scegli una destinazione qui sotto per vedere il prezzo normale stimato.","noHit":"Nessuna destinazione trovata. Prova il calcolo per distanza (km).","allDests":"Tutte le destinazioni ({n})","kmTitle":"Calcola per distanza","kmPh":"km","kmBtn":"Calcola questa distanza","kmNote":"Per luoghi non in elenco inserisci la distanza in km. Pedaggi esclusi · tariffa locale standard","kmChip":"Distanza personale","kmSuggest":"Calcola per {n} km","nightLabel":"Maggiorazione notturna","dayBtn":"☀️ Diurno","nightBtn":"🌙 Notturno","nightOn":"Maggiorazione notturna {p}% applicata","nightNote":"Fasce notturne — Seul·Incheon: 23:00–02:00 40%, 22–23 e 02–04 20% · Gyeonggi: 23:00–04:00 30% · Jeju: 23:00–04:00 20%","estTag":"[stima]","resTitle":"Totale normale stimato","meter":"Tariffa tassametro","toll":"Pedaggio (a parte)","total":"Totale","base":"Corsa iniziale","extra":"Tariffa distanza","nightFee":"Maggiorazione notturna (+{p}%)","outFee":"Maggiorazione fuori zona (+{p}%)","meterSum":"Totale tassametro","time":"Tempo stimato","dist":"Distanza stimata","aboutMin":"≈ {n} min","aboutKm":"≈ {n} km","tollBridge":"Pedaggio: {name} {n} won (a carico del passeggero · andata)","tollNone":"Nessun pedaggio","tollNote":"Il pedaggio reale varia in base al percorso: ponte Yeongjong 3.200 won · ponte di Incheon 2.000 won.","over":"Se ti chiedono molto di più, è una truffa. Segnalalo al 120 o al 1330.","rateNote":"Tariffa: taxi standard {city} {base} won/{baseKm} km · {per} won/{perM} m · tempo {timePer} won/{timeS} s","longNote":"Applicata tariffa lunga percorrenza 20 km+ (120 won/126 m)","outNote":"Fuori dalla zona comune dell'aeroporto — aggiunta maggiorazione fuori zona {p}%","freeNote":"Il prezzo reale varia con tassametro, traffico e percorso. Usa questo come riferimento del prezzo normale.","checkTitle":"Controllo anti-truffa in 3 passi","checks":["Prima di salire: usa la postazione ufficiale. Rifiuta adescatori e prezzi fissi — solo taxi con tassametro","Alla partenza: verifica che il tassametro sia acceso","All'arrivo: chiedi sempre la ricevuta con il numero del veicolo"],"reportTitle":"Segnala prezzi ingiusti o problemi","reportSub":"Se ti chiedono un prezzo eccessivo non pagare sul posto: segnalalo ai numeri qui sotto.","report120":"Dasan Call Center · supporto in lingue straniere (reclami taxi Seul)","report1330":"Korea Tourism Organization, hotline 24h · interpretariato e segnalazioni turistiche","report112":"Polizia · adescamento illegale o minacce","appsTitle":"App ufficiali consigliate","appsText":"Kakao T · Uber · TABA (l'app taxi di Seul per visitatori stranieri) — anche la stima dell'app è un buon riferimento.","close":"Chiudi","airLong":{"icnt1":"Aeroporto di Incheon T1","icnt2":"Aeroporto di Incheon T2","gmp":"Aeroporto di Gimpo","cju":"Aeroporto di Jeju"},"cityName":{"seoul":"Seul","incheon":"Incheon","gyeonggi":"Gyeonggi","jeju":"Jeju"},"gyStd":"Gyeonggi standard","gyGa":"Gyeonggi tipo A","gyNa":"Gyeonggi tipo B","tollYj":"ponte Yeongjong","tollIc":"ponte di Incheon","L":{"general":"Taxi standard (Seul · Gyeonggi · Incheon)","deluxe":"Taxi deluxe","jumbo":"Taxi grande (9 posti)","intl":"Taxi internazionale · smart (servizio in lingue straniere)","reserve":"Taxi prenotato","seoul":"Taxi standard · direzione Seul","incheon":"Taxi standard · direzione Incheon","gyeonggi":"Taxi standard · direzione Gyeonggi (Bucheon·Gwangmyeong·Gimpo·Goyang)","outside":"Taxi standard · altre regioni (fuori zona)","deluxe2":"Taxi deluxe · grande (9 posti)","intl2":"Taxi internazionale · smart","gmpdom":"Nazionale — 1° piano, uscite 6·8 → attraversato il passaggio pedonale","gmpintl":"Internazionale — 1° piano accanto all'uscita 3","gmpres":"Taxi prenotato · Kakao T·Uber — Nazionale: 1° piano di fronte alle uscite 4–6 · Internazionale: 2° piano uscita 1, 20 m a sinistra","cjugen":"1° piano uscita 3 → attraversato il passaggio pedonale si trova la postazione taxi","cjuline":"Se ci sono code separate (centro di Jeju / Seogwipo·Seongsan), segui la segnaletica in loco"},"routeTitle":"Partenza · Arrivo","fromLbl":"Partenza","toLbl":"Arrivo","swap":"Inverti","swapAria":"Inverti partenza e arrivo","pickFromTitle":"Scegli la partenza","pickToTitle":"Scegli la destinazione","pickFromHint":"Tocca un aeroporto o un luogo qui sotto per impostare la partenza.","pickToHint":"Tocca un aeroporto o un luogo qui sotto per impostare la destinazione.","airQuick":"Scelta rapida aeroporto","pickPh":"Cerca partenza·destinazione (es. Myeongdong, Gangnam, municipio di Jeju)","pickHint":"Cerca o tocca un luogo qui sotto per calcolare subito la tariffa stimata.","allPlaces":"Tutti i luoghi ({n})","sameTitle":"Partenza e destinazione coincidono","sameBody":"Scegli due luoghi diversi per calcolare la tariffa stimata.","impossibleTitle":"Nessun taxi tra l'isola di Jeju e la terraferma","impossibleBody":"Non ci sono taxi via mare tra Jeju e la terraferma. Usa un aereo o un traghetto.","departNote":"La destinazione è un aeroporto. Controlla il terminal di partenza — a Incheon T1 e T2, a Gimpo il nazionale e l'internazionale sono edifici separati.","standFrom":"Stand taxi ufficiale dell'aeroporto di partenza","standTo":"Stand taxi dell'aeroporto di arrivo","toAirTitle":"✈️ Verso l'aeroporto (partenza)","toAirBody":"Per un volo in partenza controlla prima il terminal — a Incheon T1 e T2, a Gimpo nazionale e internazionale sono edifici diversi: se sbagli devi tornare con la navetta."},"ru":{"kicker":"🚕 Такси в аэропорту","title":"Стоянки такси в аэропортах · Калькулятор честной цены","sub":"Заранее проверьте официальную стоянку такси в аэропорту и нормальную примерную цену до пункта назначения — чтобы не переплатить.","warn":"Никогда не идите за зазывалами в терминале! Пользуйтесь только официальной стоянкой такси и машиной со счётчиком.","airLabel":"Выберите аэропорт · терминал","air":{"icnt1":"Инчхон T1","icnt2":"Инчхон T2","gmp":"Кимпхо","cju":"Чеджу"},"standTitle":"Официальная стоянка такси","standNote":"Снаружи зала прилёта, 1-й этаж · Источник: официальные данные Incheon Airport и Korea Airports Corp. (проверено декабрь 2026)","fareB":"Посадка {n} вон","destTitle":"Поиск пункта назначения","destPh":"Название места (напр. Мёндон, Каннам, мэрия Чеджу)","destHint":"Найдите или выберите пункт назначения ниже — появится нормальная примерная цена.","noHit":"Ничего не найдено. Попробуйте расчёт по расстоянию (км).","allDests":"Все направления ({n})","kmTitle":"Расчёт по расстоянию","kmPh":"км","kmBtn":"Рассчитать это расстояние","kmNote":"Для мест не из списка введите расстояние в км. Без платных дорог · базовый местный тариф","kmChip":"Своё расстояние","kmSuggest":"Расчёт на расстояние {n} км","nightLabel":"Ночная надбавка","dayBtn":"☀️ Днём","nightBtn":"🌙 Ночью","nightOn":"Ночная надбавка {p}% применена","nightNote":"Ночные интервалы — Сеул·Инчхон: 23:00–02:00 40%, 22–23 и 02–04 ч 20% · Кёнги: 23:00–04:00 30% · Чеджу: 23:00–04:00 20%","estTag":"[оценка]","resTitle":"Обычная примерная сумма","meter":"По счётчику","toll":"Платная дорога (отдельно)","total":"Итого","base":"Посадка","extra":"Оплата за расстояние","nightFee":"Ночная надбавка (+{p}%)","outFee":"Надбавка за пределами зоны (+{p}%)","meterSum":"Итого по счётчику","time":"Примерное время","dist":"Примерное расстояние","aboutMin":"≈ {n} мин","aboutKm":"≈ {n} км","tollBridge":"Платно: {name} {n} вон (платит пассажир · в одну сторону)","tollNone":"Без платных дорог","tollNote":"Фактическая плата зависит от маршрута: мост Ёнчжон 3 200 вон · мост Инчхон 2 000 вон.","over":"Если просят намного больше — это обман. Сообщите по 120 или 1330.","rateNote":"Тариф: обычное такси {city} {base} вон/{baseKm} км · {per} вон/{perM} м · время {timePer} вон/{timeS} с","longNote":"Применён тариф дальних поездок 20 км+ (120 вон/126 м)","outNote":"Вне общей зоны аэропорта — добавлена надбавка {p}%","freeNote":"Реальная цена зависит от счётчика, трафика и маршрута. Используйте это как ориентир нормальной цены.","checkTitle":"Проверка в 3 шага против обмана","checks":["До посадки: только официальная стоянка. Откажитесь от зазывал и фиксированной цены — только такси со счётчиком","При отправлении: убедитесь, что счётчик включён","По прибытии: обязательно возьмите чек с номером машины"],"reportTitle":"Жалоба на завышенную цену","reportSub":"Не платите завышенную цену на месте — сообщите по номерам ниже.","report120":"Dasan Call Center · помощь на иностранных языках (жалобы на такси Сеула)","report1330":"Организация туризма Кореи, круглосуточная линия · перевод и жалобы","report112":"Полиция · незаконное зазывание или угрозы","appsTitle":"Официальные приложения такси","appsText":"Kakao T · Uber · TABA (такси-приложение Сеула для иностранцев) — оценка в приложении тоже хороший ориентир.","close":"Закрыть","airLong":{"icnt1":"Аэропорт Инчхон T1","icnt2":"Аэропорт Инчхон T2","gmp":"Аэропорт Кимпхо","cju":"Аэропорт Чеджу"},"cityName":{"seoul":"Сеул","incheon":"Инчхон","gyeonggi":"Кёнги","jeju":"Чеджу"},"gyStd":"Кёнги стандарт","gyGa":"Кёнги тип A","gyNa":"Кёнги тип B","tollYj":"мост Ёнчжон","tollIc":"мост Инчхон","L":{"general":"Обычное такси (Сеул · Кёнги · Инчхон)","deluxe":"Такси делюкс (мобом)","jumbo":"Большое такси (9 мест)","intl":"Международное · смарт-такси (обслуживание на иностранных языках)","reserve":"Такси по предзаказу","seoul":"Обычное такси · в сторону Сеула","incheon":"Обычное такси · в сторону Инчхона","gyeonggi":"Обычное такси · в сторону Кёнги (Пучхон·Кванмён·Кимпхо·Коян)","outside":"Обычное такси · другие регионы (вне зоны)","deluxe2":"Такси делюкс · большое (9 мест)","intl2":"Международное · смарт-такси","gmpdom":"Внутренние — 1-й этаж, выходы 6·8 → через пешеходный переход","gmpintl":"Международные — 1-й этаж рядом с выходом 3","gmpres":"Такси по предзаказу · Kakao T·Uber — Внутренние: 1-й этаж напротив выходов 4–6 · Международные: 2-й этаж выход 1, 20 м налево","cjugen":"1-й этаж, выход 3 → через пешеходный переход к стоянке такси","cjuline":"Если очередь разделена (центр Чеджу / Согвипхо·Сонсан), следуйте указателям на месте"},"routeTitle":"Откуда · Куда","fromLbl":"Откуда","toLbl":"Куда","swap":"Поменять","swapAria":"Поменять местами пункты отправления и прибытия","pickFromTitle":"Выберите пункт отправления","pickToTitle":"Выберите пункт назначения","pickFromHint":"Нажмите на аэропорт или место ниже, чтобы задать пункт отправления.","pickToHint":"Нажмите на аэропорт или место ниже, чтобы задать пункт назначения.","airQuick":"Быстрый выбор аэропорта","pickPh":"Поиск откуда·куда (напр. Мёндон, Каннам, мэрия Чеджу)","pickHint":"Найдите или нажмите на место ниже — примерная стоимость рассчитается сразу.","allPlaces":"Все места ({n})","sameTitle":"Пункты отправления и назначения совпадают","sameBody":"Выберите два разных места, чтобы рассчитать примерную стоимость.","impossibleTitle":"На такси нельзя попасть с острова Чеджу на материк","impossibleBody":"Такси через море между Чеджу и материком нет. Воспользуйтесь самолётом или паромом.","departNote":"Пункт назначения — аэропорт. Проверьте терминал вылета — в Инчхоне T1 и T2, а в Кимпхо внутренний и международный терминалы — отдельные здания.","standFrom":"Официальная стоянка такси в аэропорту отправления","standTo":"Стоянка такси в аэропорту прибытия","toAirTitle":"✈️ В аэропорт (вылет)","toAirBody":"Если у вас вылет, сначала проверьте терминал — в Инчхоне T1 и T2, а в Кимпхо внутренний и международный терминалы — разные здания; при ошибке придётся вернуться на шаттле."}};
  var TAXI_DESTS = [{"id": "myeongdong", "grp": "metro", "region": "seoul", "joint": true, "toll": 3200, "lat": 37.5636, "lon": 126.985, "n": {"ko": "명동", "en": "Myeongdong", "ja": "明洞", "zh": "明洞", "fr": "Myeongdong", "th": "เมียงดง", "vi": "Myeongdong", "de": "Myeongdong", "it": "Myeongdong", "ru": "Мёндон"}}, {"id": "seoulstation", "grp": "metro", "region": "seoul", "joint": true, "toll": 3200, "lat": 37.5547, "lon": 126.9707, "n": {"ko": "서울역", "en": "Seoul Station", "ja": "ソウル駅", "zh": "首尔站", "fr": "Gare de Séoul", "th": "สถานีโซล", "vi": "Ga Seoul", "de": "Bahnhof Seoul", "it": "Stazione di Seoul", "ru": "Сеул (вокзал)"}}, {"id": "hongdae", "grp": "metro", "region": "seoul", "joint": true, "toll": 3200, "lat": 37.5573, "lon": 126.9237, "n": {"ko": "홍대입구", "en": "Hongdae", "ja": "弘大入口", "zh": "弘大入口", "fr": "Hongdae", "th": "ฮงแด", "vi": "Hongdae", "de": "Hongdae", "it": "Hongdae", "ru": "Хондэ"}}, {"id": "gangnam", "grp": "metro", "region": "seoul", "joint": true, "toll": 3200, "lat": 37.4979, "lon": 127.0276, "n": {"ko": "강남역", "en": "Gangnam Station", "ja": "江南駅", "zh": "江南站", "fr": "Station Gangnam", "th": "สถานีคังนัม", "vi": "Ga Gangnam", "de": "Bahnhof Gangnam", "it": "Stazione Gangnam", "ru": "Каннам (станция)"}}, {"id": "jamsil", "grp": "metro", "region": "seoul", "joint": true, "toll": 3200, "lat": 37.5133, "lon": 127.1001, "n": {"ko": "잠실 (롯데월드)", "en": "Jamsil (Lotte World)", "ja": "蚕室（ロッテワールド）", "zh": "蚕室（乐天世界）", "fr": "Jamsil (Lotte World)", "th": "ชัมซิล (ล็อตเต้เวิลด์)", "vi": "Jamsil (Lotte World)", "de": "Jamsil (Lotte World)", "it": "Jamsil (Lotte World)", "ru": "Чамсиль (Лотте Ворлд)"}}, {"id": "itaewon", "grp": "metro", "region": "seoul", "joint": true, "toll": 3200, "lat": 37.5345, "lon": 126.9946, "n": {"ko": "이태원", "en": "Itaewon", "ja": "梨泰院", "zh": "梨泰院", "fr": "Itaewon", "th": "อีแทวอน", "vi": "Itaewon", "de": "Itaewon", "it": "Itaewon", "ru": "Итэвон"}}, {"id": "dongdaemun", "grp": "metro", "region": "seoul", "joint": true, "toll": 3200, "lat": 37.5665, "lon": 127.0092, "n": {"ko": "동대문 (DDP)", "en": "Dongdaemun (DDP)", "ja": "東大門（DDP）", "zh": "东大门（DDP）", "fr": "Dongdaemun (DDP)", "th": "ทงแดมุน (DDP)", "vi": "Dongdaemun (DDP)", "de": "Dongdaemun (DDP)", "it": "Dongdaemun (DDP)", "ru": "Тондэмун (DDP)"}}, {"id": "songdo", "grp": "metro", "region": "incheon", "joint": true, "toll": 2000, "lat": 37.3894, "lon": 126.6432, "n": {"ko": "인천 송도", "en": "Songdo, Incheon", "ja": "仁川 松島", "zh": "仁川 松岛", "fr": "Songdo (Incheon)", "th": "ซงโด (อินชอน)", "vi": "Songdo (Incheon)", "de": "Songdo (Incheon)", "it": "Songdo (Incheon)", "ru": "Сондо (Инчхон)"}}, {"id": "gimpoair", "grp": "metro", "region": "seoul", "joint": true, "toll": 3200, "lat": 37.5586, "lon": 126.7944, "n": {"ko": "김포공항", "en": "Gimpo Airport", "ja": "金浦空港", "zh": "金浦机场", "fr": "Aéroport de Gimpo", "th": "สนามบินกิมโป", "vi": "Sân bay Gimpo", "de": "Flughafen Gimpo", "it": "Aeroporto di Gimpo", "ru": "Аэропорт Кимпхо"}}, {"id": "coex", "grp": "metro", "region": "seoul", "joint": true, "toll": 3200, "lat": 37.5115, "lon": 127.059, "n": {"ko": "코엑스 (삼성역)", "en": "COEX (Samseong)", "ja": "COEX（三成駅）", "zh": "COEX（三成站）", "fr": "COEX (Samseong)", "th": "COEX (ซัมซอง)", "vi": "COEX (Samseong)", "de": "COEX (Samseong)", "it": "COEX (Samseong)", "ru": "COEX (Самсон)"}}, {"id": "gwanghwamun", "grp": "metro", "region": "seoul", "joint": true, "toll": 3200, "lat": 37.572, "lon": 126.9769, "n": {"ko": "광화문", "en": "Gwanghwamun", "ja": "光化門", "zh": "光化门", "fr": "Gwanghwamun", "th": "ควังฮวามุน", "vi": "Gwanghwamun", "de": "Gwanghwamun", "it": "Gwanghwamun", "ru": "Кванхвамун"}}, {"id": "yongsan", "grp": "metro", "region": "seoul", "joint": true, "toll": 3200, "lat": 37.5326, "lon": 126.9906, "n": {"ko": "용산역", "en": "Yongsan Station", "ja": "龍山駅", "zh": "龙山站", "fr": "Gare de Yongsan", "th": "สถานียงซาน", "vi": "Ga Yongsan", "de": "Bahnhof Yongsan", "it": "Stazione Yongsan", "ru": "Ёнсан (вокзал)"}}, {"id": "yeouido", "grp": "metro", "region": "seoul", "joint": true, "toll": 3200, "lat": 37.5219, "lon": 126.9244, "n": {"ko": "여의도", "en": "Yeouido", "ja": "汝矣島", "zh": "汝矣岛", "fr": "Yeouido", "th": "ยออีโด", "vi": "Yeouido", "de": "Yeouido", "it": "Yeouido", "ru": "Ёыйдо"}}, {"id": "suseo", "grp": "metro", "region": "seoul", "joint": true, "toll": 3200, "lat": 37.4874, "lon": 127.101, "n": {"ko": "수서역 (SRT)", "en": "Suseo Station (SRT)", "ja": "水西駅（SRT）", "zh": "水西站（SRT）", "fr": "Gare de Suseo (SRT)", "th": "สถานีซูซอ (SRT)", "vi": "Ga Suseo (SRT)", "de": "Bahnhof Suseo (SRT)", "it": "Stazione Suseo (SRT)", "ru": "Сусо (вокзал SRT)"}}, {"id": "nowon", "grp": "metro", "region": "seoul", "joint": true, "toll": 3200, "lat": 37.6542, "lon": 127.0568, "n": {"ko": "노원역", "en": "Nowon Station", "ja": "蘆原駅", "zh": "芦原站", "fr": "Station Nowon", "th": "สถานีโนวอน", "vi": "Ga Nowon", "de": "Bahnhof Nowon", "it": "Stazione Nowon", "ru": "Новон (станция)"}}, {"id": "incheoncity", "grp": "metro", "region": "incheon", "joint": true, "toll": 2000, "lat": 37.4563, "lon": 126.7052, "n": {"ko": "인천시청 (구월동)", "en": "Incheon City Hall (Guwol-dong)", "ja": "仁川市庁（クウォル洞）", "zh": "仁川市厅（九月洞）", "fr": "Mairie d'Incheon (Guwol-dong)", "th": "ศาลากลางอินชอน (คูวอลดง)", "vi": "Tòa thị chính Incheon (Guwol-dong)", "de": "Rathaus Incheon (Guwol-dong)", "it": "Municipio di Incheon (Guwol-dong)", "ru": "Мэрия Инчхона (Куоль-дон)"}}, {"id": "ilsan", "grp": "metro", "region": "gyeonggi", "joint": true, "toll": 3200, "lat": 37.676, "lon": 126.771, "n": {"ko": "일산 (고양)", "en": "Ilsan (Goyang)", "ja": "一山（高陽）", "zh": "一山（高阳）", "fr": "Ilsan (Goyang)", "th": "อิลซาน (โคยาง)", "vi": "Ilsan (Goyang)", "de": "Ilsan (Goyang)", "it": "Ilsan (Goyang)", "ru": "Ильсан (Коян)"}, "gtype": "std"}, {"id": "bucheon", "grp": "metro", "region": "gyeonggi", "joint": true, "toll": 3200, "lat": 37.5035, "lon": 126.766, "n": {"ko": "부천", "en": "Bucheon", "ja": "富川", "zh": "富川", "fr": "Bucheon", "th": "บูชอน", "vi": "Bucheon", "de": "Bucheon", "it": "Bucheon", "ru": "Пучхон"}, "gtype": "std"}, {"id": "uijeongbu", "grp": "metro", "region": "gyeonggi", "joint": false, "toll": 3200, "lat": 37.7381, "lon": 127.0337, "n": {"ko": "의정부", "en": "Uijeongbu", "ja": "議政府", "zh": "议政府", "fr": "Uijeongbu", "th": "อึยจองบู", "vi": "Uijeongbu", "de": "Uijeongbu", "it": "Uijeongbu", "ru": "Ыйджонбу"}, "gtype": "std"}, {"id": "yangju", "grp": "metro", "region": "gyeonggi", "joint": false, "toll": 3200, "lat": 37.8028, "lon": 127.1054, "n": {"ko": "양주 (옥정)", "en": "Yangju (Okjeong)", "ja": "楊州（玉井）", "zh": "杨州（玉井）", "fr": "Yangju (Okjeong)", "th": "ยังจู (อกจอง)", "vi": "Yangju (Okjeong)", "de": "Yangju (Okjeong)", "it": "Yangju (Okjeong)", "ru": "Янъджу (Окчон)"}, "gtype": "ga"}, {"id": "suwon", "grp": "metro", "region": "gyeonggi", "joint": false, "toll": 3200, "lat": 37.2636, "lon": 127.0286, "n": {"ko": "수원 (수원역)", "en": "Suwon (Suwon Station)", "ja": "水原（水原駅）", "zh": "水原（水原站）", "fr": "Suwon (gare de Suwon)", "th": "ซูวอน (สถานีซูวอน)", "vi": "Suwon (Ga Suwon)", "de": "Suwon (Bahnhof Suwon)", "it": "Suwon (Stazione di Suwon)", "ru": "Сувон (вокзал)"}, "gtype": "std"}, {"id": "pangyo", "grp": "metro", "region": "gyeonggi", "joint": false, "toll": 3200, "lat": 37.3948, "lon": 127.1112, "n": {"ko": "판교역", "en": "Pangyo Station", "ja": "板橋駅", "zh": "板桥站", "fr": "Station Pangyo", "th": "สถานีพันเกียว", "vi": "Ga Pangyo", "de": "Bahnhof Pangyo", "it": "Stazione Pangyo", "ru": "Пханкё (станция)"}, "gtype": "std"}, {"id": "everland", "grp": "metro", "region": "gyeonggi", "joint": false, "toll": 3200, "lat": 37.3205, "lon": 127.1035, "n": {"ko": "에버랜드 (용인)", "en": "Everland (Yongin)", "ja": "エバーランド（龍仁）", "zh": "爱宝乐园（龙仁）", "fr": "Everland (Yongin)", "th": "เอเวอร์แลนด์ (ยงอิน)", "vi": "Everland (Yongin)", "de": "Everland (Yongin)", "it": "Everland (Yongin)", "ru": "Эверленд (Йонъин)"}, "gtype": "ga"}, {"id": "jejucity", "grp": "jeju", "region": "jeju", "joint": true, "toll": 0, "lat": 33.4996, "lon": 126.5312, "n": {"ko": "제주시청 (제주 시내)", "en": "Jeju City Hall (downtown)", "ja": "済州市庁（済州市街）", "zh": "济州市厅（济州市区）", "fr": "Mairie de Jeju (centre-ville)", "th": "ศาลากลางเชจู (ตัวเมือง)", "vi": "Tòa thị chính Jeju (trung tâm)", "de": "Rathaus Jeju (Innenstadt)", "it": "Municipio di Jeju (centro)", "ru": "Мэрия Чеджу (центр)"}}, {"id": "dongmun", "grp": "jeju", "region": "jeju", "joint": true, "toll": 0, "lat": 33.5115, "lon": 126.527, "n": {"ko": "동문시장", "en": "Dongmun Market", "ja": "東門市場", "zh": "东门市场", "fr": "Marché Dongmun", "th": "ตลาดทงมุน", "vi": "Chợ Dongmun", "de": "Dongmun-Markt", "it": "Mercato Dongmun", "ru": "Рынок Тондмун"}}, {"id": "yeondong", "grp": "jeju", "region": "jeju", "joint": true, "toll": 0, "lat": 33.4885, "lon": 126.485, "n": {"ko": "연동·노형", "en": "Yeondong · Nohyeong", "ja": "蓮洞・老衡", "zh": "莲洞·老衡", "fr": "Yeondong · Nohyeong", "th": "ยอนดง · โนฮย็อง", "vi": "Yeondong · Nohyeong", "de": "Yeondong · Nohyeong", "it": "Yeondong · Nohyeong", "ru": "Йондон · Нохён"}}, {"id": "aewol", "grp": "jeju", "region": "jeju", "joint": true, "toll": 0, "lat": 33.4637, "lon": 126.3099, "n": {"ko": "애월 (애월읍)", "en": "Aewol", "ja": "涯月", "zh": "涯月", "fr": "Aewol", "th": "แอวอล", "vi": "Aewol", "de": "Aewol", "it": "Aewol", "ru": "Эволь"}}, {"id": "jungmun", "grp": "jeju", "region": "jeju", "joint": true, "toll": 0, "lat": 33.2505, "lon": 126.412, "n": {"ko": "중문관광단지", "en": "Jungmun Resort", "ja": "中文観光団地", "zh": "中文旅游区", "fr": "Complexe touristique de Jungmun", "th": "ย่านรีสอร์ตชุงมุน", "vi": "Khu du lịch Jungmun", "de": "Jungmun-Resort", "it": "Complesso turistico di Jungmun", "ru": "Курорт Чунмун"}}, {"id": "seogwipo", "grp": "jeju", "region": "jeju", "joint": true, "toll": 0, "lat": 33.2522, "lon": 126.5623, "n": {"ko": "서귀포 (올레시장)", "en": "Seogwipo (Olle Market)", "ja": "西帰浦（オルレ市場）", "zh": "西归浦（偶来市场）", "fr": "Seogwipo (marché Olle)", "th": "ซอกวีโพ (ตลาดอลเล)", "vi": "Seogwipo (chợ Olle)", "de": "Seogwipo (Olle-Markt)", "it": "Seogwipo (mercato Olle)", "ru": "Согвипхо (рынок Олле)"}}, {"id": "seongsan", "grp": "jeju", "region": "jeju", "joint": true, "toll": 0, "lat": 33.4586, "lon": 126.9428, "n": {"ko": "성산일출봉", "en": "Seongsan Ilchulbong", "ja": "城山日出峰", "zh": "城山日出峰", "fr": "Seongsan Ilchulbong", "th": "ซองซานอิลชุลบง", "vi": "Seongsan Ilchulbong", "de": "Seongsan Ilchulbong", "it": "Seongsan Ilchulbong", "ru": "Сонсан Ильчульбон"}}, {"id": "hamdeok", "grp": "jeju", "region": "jeju", "joint": true, "toll": 0, "lat": 33.543, "lon": 126.669, "n": {"ko": "함덕해변", "en": "Hamdeok Beach", "ja": "咸徳海水浴場", "zh": "咸德海滩", "fr": "Plage de Hamdeok", "th": "หาดฮัมด็อก", "vi": "Bãi biển Hamdeok", "de": "Hamdeok-Strand", "it": "Spiaggia di Hamdeok", "ru": "Пляж Хамдок"}}, {"id": "hyeopjae", "grp": "jeju", "region": "jeju", "joint": true, "toll": 0, "lat": 33.3942, "lon": 126.2394, "n": {"ko": "협재해변 (한림)", "en": "Hyeopjae Beach", "ja": "挟才海水浴場", "zh": "挟才海滩", "fr": "Plage de Hyeopjae", "th": "หาดฮยอบแจ", "vi": "Bãi biển Hyeopjae", "de": "Hyeopjae-Strand", "it": "Spiaggia di Hyeopjae", "ru": "Пляж Хёпче"}}, {"id": "hallasan", "grp": "jeju", "region": "jeju", "joint": true, "toll": 0, "lat": 33.3941, "lon": 126.6187, "n": {"ko": "한라산 (성판악)", "en": "Hallasan (Seongpanak)", "ja": "漢拏山（城板岳）", "zh": "汉拿山（城板岳）", "fr": "Hallasan (Seongpanak)", "th": "ฮัลลาซาน (ซองพันอัก)", "vi": "Hallasan (Seongpanak)", "de": "Hallasan (Seongpanak)", "it": "Hallasan (Seongpanak)", "ru": "Халласан (Сонпханак)"}}, {"id": "pyoseon", "grp": "jeju", "region": "jeju", "joint": true, "toll": 0, "lat": 33.3256, "lon": 126.8348, "n": {"ko": "표선 (표선해변)", "en": "Pyoseon Beach", "ja": "表善海水浴場", "zh": "表善海滩", "fr": "Plage de Pyoseon", "th": "หาดพโยซอน", "vi": "Bãi biển Pyoseon", "de": "Pyoseon-Strand", "it": "Spiaggia di Pyoseon", "ru": "Пляж Пхёсон"}}, {"id": "woljeong", "grp": "jeju", "region": "jeju", "joint": true, "toll": 0, "lat": 33.5568, "lon": 126.7945, "n": {"ko": "월정리 (김녕)", "en": "Woljeongri", "ja": "月汀里", "zh": "月汀里", "fr": "Woljeongri", "th": "วอลจองรี", "vi": "Woljeongri", "de": "Woljeongri", "it": "Woljeongri", "ru": "Вольчжонри"}}];
  var TAXI_STANDS = {"icnt1": [["general", "5C · 6C · 6D", 4800], ["deluxe", "7C", 7000], ["jumbo", "8C", 7000], ["intl", "4C", 0], ["reserve", "1C · 14C", 0]], "icnt2": [["seoul", "7C", 4800], ["incheon", "5D", 4800], ["gyeonggi", "6D", 4800], ["outside", "5C", 4800], ["deluxe2", "7D", 7000], ["intl2", "3C", 0], ["reserve", "1C · 10C", 0]], "gmp": [["gmpdom", "", 0], ["gmpintl", "", 0], ["gmpres", "", 0]], "cju": [["cjugen", "", 0], ["cjuline", "", 0]]};
  var TAXI_AIR_ORDER = ['icnt1', 'icnt2', 'gmp', 'cju'];
  /* region = the city whose meter rate applies when the trip starts here (출발지 권역 기준 요율) */
  var TAXI_AIRPORTS = {
    icnt1: { lat: 37.4602, lon: 126.4407, grp: 'metro', region: 'incheon', factor: 1.27, addKm: 0, timeExtra: 9, timeRate: 0.9, city: 'incheon' },
    icnt2: { lat: 37.4722, lon: 126.4330, grp: 'metro', region: 'incheon', factor: 1.27, addKm: 4, timeExtra: 9, timeRate: 0.9, city: 'incheon' },
    gmp:   { lat: 37.5586, lon: 126.7944, grp: 'metro', region: 'seoul',   factor: 1.27, addKm: 0, timeExtra: 8, timeRate: 0.95, city: 'seoul' },
    cju:   { lat: 33.5104, lon: 126.4914, grp: 'jeju',  region: 'jeju',    factor: 1.28, addKm: 0, timeExtra: 8, timeRate: 1.3,  city: 'jeju' }
  };
  /* mid-size taxi meter rates (official: Seoul 2023-02, Incheon 2023-07, Gyeonggi 2023-07, Jeju 2024-07) */
  var TAXI_RATES = {
    seoul:        { base: 4800, baseKm: 1.6, per: 100, perM: 131, timePer: 100, timeS: 30, nightPct: 40, outPct: 20, cityKey: 'seoul' },
    incheon:      { base: 4800, baseKm: 1.6, per: 100, perM: 135, timePer: 100, timeS: 33, nightPct: 40, outPct: 30, cityKey: 'incheon' },
    gyeonggi_std: { base: 4800, baseKm: 1.6, per: 100, perM: 131, timePer: 100, timeS: 30, nightPct: 30, outPct: 20, cityKey: 'gyStd' },
    gyeonggi_ga:  { base: 4800, baseKm: 1.8, per: 100, perM: 104, timePer: 100, timeS: 25, nightPct: 30, outPct: 20, cityKey: 'gyGa' },
    gyeonggi_na:  { base: 4800, baseKm: 2.0, per: 100, perM: 83,  timePer: 100, timeS: 20, nightPct: 30, outPct: 20, cityKey: 'gyNa' },
    jeju:         { base: 4300, baseKm: 2.0, per: 100, perM: 126, timePer: 100, timeS: 31, nightPct: 20, outPct: 0,  cityKey: 'jeju', longKm: 20, longPerM: 126, longPer: 120 }
  };
  var TAXI_DEST_MAP = {};
  TAXI_DESTS.forEach(function (d) { TAXI_DEST_MAP[d.id] = d; });

  function taxiTx() { return TAXI_TEXT[state.lang] || TAXI_TEXT.en; }
  function taxiNum(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function taxiWon(n) { return '₩' + taxiNum(n); }
  /* the airport context (carousel / terminal toggle) — used whenever the user has not pinned an origin */
  function taxiDefaultOrigin() {
    if (state.taxiAir && TAXI_AIRPORTS[state.taxiAir]) return state.taxiAir;
    if (state.airport === 'icn') return state.terminal === 't2' ? 'icnt2' : 'icnt1';
    if (state.airport === 'gmp') return 'gmp';
    if (state.airport === 'cju') return 'cju';
    return 'icnt1';
  }
  function taxiPoint(id) {
    if (TAXI_AIRPORTS[id]) {
      var A = TAXI_AIRPORTS[id];
      return { id: id, air: true, grp: A.grp, region: A.region, gtype: 'std', joint: true, lat: A.lat, lon: A.lon,
        addKm: A.addKm || 0, timeExtra: A.timeExtra || 0, timeRate: A.timeRate || 1.15, toll: 0 };
    }
    var d = TAXI_DEST_MAP[id];
    if (!d) return null;
    return { id: d.id, air: false, grp: d.grp, region: d.region, gtype: d.gtype || 'std', joint: !!d.joint, lat: d.lat, lon: d.lon,
      toll: d.toll || 0, addKm: 0, timeExtra: 0, timeRate: d.grp === 'jeju' ? 1.3 : 1.15 };
  }
  function taxiFromId() {
    if (state.taxiFrom && taxiPoint(state.taxiFrom)) return state.taxiFrom;
    return taxiDefaultOrigin();
  }
  function taxiDestName(d) { return (d && d.n && (d.n[state.lang] || d.n.en)) || ''; }
  function taxiPointName(id) {
    if (TAXI_AIRPORTS[id]) return (taxiTx().airLong || {})[id] || taxiTx().air[id] || id;
    var d = TAXI_DEST_MAP[id];
    return d ? taxiDestName(d) : '';
  }
  /* all 35 places, ordered so the group of the other end of the route comes first */
  function taxiPlaceList(refId) {
    var P = refId ? taxiPoint(refId) : null;
    var jejuFirst = !!(P && P.grp === 'jeju');
    var metro = [], jeju = [];
    TAXI_DESTS.forEach(function (d) { (d.grp === 'jeju' ? jeju : metro).push(d.id); });
    return jejuFirst ? jeju.concat(metro) : metro.concat(jeju);
  }
  function taxiDefaultDest(fromId) {
    var list = taxiPlaceList(fromId);
    for (var i = 0; i < list.length; i++) if (list[i] !== fromId) return list[i];
    return 'myeongdong';
  }
  function taxiToId() {
    if (state.taxiDest === 'custom' && state.taxiKm > 0) return 'custom';
    if (state.taxiDest && (TAXI_AIRPORTS[state.taxiDest] || TAXI_DEST_MAP[state.taxiDest])) return state.taxiDest;
    return taxiDefaultDest(taxiFromId());
  }
  function taxiRouteInfo(fromId, toId) {
    var P = taxiPoint(fromId), Q = (toId === 'custom') ? null : taxiPoint(toId);
    if (!P || !Q) return { impossible: false, same: false };
    return { impossible: P.grp !== Q.grp, same: P.id === Q.id };
  }
  function taxiHav(lat1, lon1, lat2, lon2) {
    var R = 6371.0088, rad = Math.PI / 180;
    var dLa = (lat2 - lat1) * rad, dLo = (lon2 - lon1) * rad;
    var a = Math.sin(dLa / 2) * Math.sin(dLa / 2) + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLo / 2) * Math.sin(dLo / 2);
    return 2 * R * Math.asin(Math.sqrt(a));
  }
  /* straight-line km × road factor (+ T2 extra km) → origin-city meter fare + night / out-of-zone surcharge + bridge toll */
  function taxiFare(fromId, toId, night, customKm) {
    var T = taxiTx();
    var P = taxiPoint(fromId);
    var custom = toId === 'custom' && customKm > 0;
    var Q = custom ? null : taxiPoint(toId);
    var dist, region = P.region, gtype = P.gtype || 'std', joint = true, toll = 0;
    var timeExtra = 5, timeRate = P.grp === 'jeju' ? 1.3 : 1.15;
    if (custom) {
      dist = Math.min(200, Math.max(1, customKm));
      toll = 0;
    } else {
      dist = Math.max(1, taxiHav(P.lat, P.lon, Q.lat, Q.lon) * (P.grp === 'jeju' ? 1.28 : 1.27) + ((P.id === 'icnt2' || Q.id === 'icnt2') ? 4 : 0));
      joint = P.joint && Q.joint;
      /* Yeongjong / Incheon bridge toll applies whenever the route touches Incheon airport (T1/T2), in either direction */
      var pIcn = P.id === 'icnt1' || P.id === 'icnt2', qIcn = Q.id === 'icnt1' || Q.id === 'icnt2';
      if (pIcn && qIcn) {
        toll = 0;
      } else if (pIcn || qIcn) {
        var other = pIcn ? Q : P;
        if (other.air) toll = other.id === 'gmp' ? 3200 : (other.region === 'incheon' ? 2000 : 3200);
        else toll = other.toll || 0;
      }
      var airs = [P, Q].filter(function (x) { return x.air; });
      if (airs.length) {
        timeExtra = Math.max.apply(null, airs.map(function (x) { return x.timeExtra || 0; }));
        timeRate = airs[0].timeRate || 1.15;
      }
    }
    var rk = region === 'gyeonggi' ? ('gyeonggi_' + gtype) : region;
    var R = TAXI_RATES[rk] || TAXI_RATES.seoul;
    var extraM = Math.max(0, (dist - R.baseKm) * 1000);
    var distFare;
    if (R.longKm) {
      var shortM = Math.min(extraM, (R.longKm - R.baseKm) * 1000);
      var longM = extraM - shortM;
      distFare = Math.floor(shortM / R.perM) * R.per + Math.floor(longM / R.longPerM) * R.longPer;
    } else {
      distFare = Math.floor(extraM / R.perM) * R.per;
    }
    var meter0 = R.base + distFare;
    var outOn = !joint && R.outPct > 0;
    var nightPct = night ? R.nightPct : 0;
    var outPct = outOn ? R.outPct : 0;
    var nightAmt = Math.round(meter0 * nightPct / 100);
    var outAmt = Math.round(meter0 * outPct / 100);
    var meter = Math.round((meter0 + nightAmt + outAmt) / 10) * 10;
    var low = Math.round((meter + toll) / 100) * 100;
    var high = Math.round((meter * 1.2 + toll) / 100) * 100;
    if (high < low) high = low;
    var mins = Math.max(5, Math.round(timeExtra + dist * timeRate));
    var tollName = '';
    if (toll > 0) tollName = toll >= 3200 ? T.tollYj : T.tollIc;
    return { custom: custom, dist: dist, rk: rk, R: R, region: region, gtype: gtype, meter0: meter0, distFare: distFare,
      nightPct: nightPct, nightAmt: nightAmt, outPct: outPct, outAmt: outAmt, meter: meter, toll: toll, tollName: tollName,
      low: low, high: high, mins: mins, longOn: !!(R.longKm && dist > R.longKm) };
  }
  function taxiCityLabel(F, T) {
    if (F.region === 'gyeonggi') return F.gtype === 'ga' ? T.gyGa : (F.gtype === 'na' ? T.gyNa : T.gyStd);
    return (T.cityName || {})[F.region] || F.region;
  }
  function taxiResultHtml(fromId, toId) {
    var T = taxiTx(), custom = toId === 'custom' && state.taxiKm > 0;
    var info = taxiRouteInfo(fromId, toId);
    if (info.impossible) {
      return '<div class="taxi-blocked taxi-impossible" id="taxiImpossible" role="alert" data-blocked="impossible" data-from="' + esc(fromId) + '" data-to="' + esc(toId) + '">' +
        '<div class="taxi-blocked-ico" aria-hidden="true">🚫</div>' +
        '<strong class="taxi-blocked-t">' + esc(T.impossibleTitle) + '</strong>' +
        '<p class="taxi-blocked-b">' + esc(T.impossibleBody) + '</p>' +
        '<p class="taxi-blocked-route">' + esc(taxiPointName(fromId) + ' → ' + taxiPointName(toId)) + '</p></div>';
    }
    if (info.same) {
      return '<div class="taxi-blocked taxi-same" id="taxiSame" role="alert" data-blocked="same" data-from="' + esc(fromId) + '" data-to="' + esc(toId) + '">' +
        '<div class="taxi-blocked-ico" aria-hidden="true">📍</div>' +
        '<strong class="taxi-blocked-t">' + esc(T.sameTitle) + '</strong>' +
        '<p class="taxi-blocked-b">' + esc(T.sameBody) + '</p></div>';
    }
    var F = taxiFare(fromId, toId, !!state.taxiNight, custom ? state.taxiKm : 0);
    var toName = custom ? ('📍 ' + state.taxiKm + ' km') : taxiPointName(toId);
    var fromName = taxiPointName(fromId);
    function row(lbl, val, cls) {
      return '<div class="taxi-krow' + (cls ? ' ' + cls : '') + '"><span class="taxi-k">' + esc(lbl) + '</span><span class="taxi-v">' + esc(val) + '</span></div>';
    }
    var rows = row(T.base, taxiWon(F.R.base)) + row(T.extra, '+' + taxiWon(F.distFare));
    if (F.nightPct) rows += row(fmt(T.nightFee, { p: F.nightPct }), '+' + taxiWon(F.nightAmt), 'is-add');
    if (F.outPct) rows += row(fmt(T.outFee, { p: F.outPct }), '+' + taxiWon(F.outAmt), 'is-add');
    rows += row(T.meterSum, taxiWon(F.meter), 'is-sum');
    rows += row(T.toll + (F.tollName ? ' · ' + F.tollName : ''), F.toll ? taxiWon(F.toll) : T.tollNone, 'is-sum');
    rows += row(T.time, fmt(T.aboutMin, { n: F.mins }));
    rows += row(T.dist, fmt(T.aboutKm, { n: Math.round(F.dist) }));
    var notes = [];
    if (F.nightPct) notes.push(fmt(T.nightOn, { p: F.nightPct }));
    if (F.longOn) notes.push(T.longNote);
    if (F.outPct) notes.push(fmt(T.outNote, { p: F.outPct }));
    var city = taxiCityLabel(F, T);
    var baseKm = String(F.R.baseKm).replace(/\.0$/, '');
    var rate = fmt(T.rateNote, { city: city, base: taxiNum(F.R.base), baseKm: baseKm, per: F.R.per, perM: F.R.perM, timePer: F.R.timePer, timeS: F.R.timeS });
    return '<div class="taxi-res-head" data-from="' + esc(fromId) + '" data-to="' + esc(toId) + '" data-region="' + esc(F.region) + '" data-rk="' + esc(F.rk) + '" data-toll="' + F.toll + '" data-meter="' + F.meter + '" data-low="' + F.low + '" data-high="' + F.high + '" data-night="' + (F.nightPct || 0) + '" data-out="' + (F.outPct || 0) + '" data-dist="' + Math.round(F.dist) + '"><span class="taxi-route">' + esc(fromName + ' → ' + toName) + '</span><span class="taxi-est">' + esc(T.estTag) + '</span></div>' +
      '<div class="taxi-total">' +
        '<span class="taxi-total-lbl">' + esc(T.resTitle) + '</span>' +
        '<strong class="taxi-total-v" id="taxiTotal">' + taxiWon(F.low) + ' – ' + taxiWon(F.high) + '</strong>' +
        '<span class="taxi-total-sub">' + esc(T.meter) + ' ' + taxiWon(F.meter) + (F.toll ? ' + ' + taxiWon(F.toll) : '') + '</span>' +
      '</div>' +
      '<div class="taxi-kv">' + rows + '</div>' +
      (notes.length ? '<ul class="taxi-notes">' + notes.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
      '<p class="taxi-over"><span aria-hidden="true">⚠️</span> ' + esc(T.over) + '</p>' +
      '<p class="taxi-rate">' + esc(rate) + '</p>' +
      '<p class="taxi-fine">' + esc(T.tollNote) + ' ' + esc(T.freeNote) + '</p>';
  }
  function taxiStandRows(airKey, T) {
    var rows = TAXI_STANDS[airKey] || [], L = T.L || {};
    return rows.map(function (r) {
      var label = L[r[0]] || r[0];
      var gate = r[1] || '';
      var base = r[2] ? fmt(T.fareB, { n: taxiNum(r[2]) }) : '';
      return '<li class="taxi-st-row' + (gate ? '' : ' wide') + '">' +
        (gate ? '<span class="taxi-st-g">' + esc(gate) + '</span>' : '') +
        '<span class="taxi-st-m"><span class="taxi-st-l">' + esc(label) + '</span>' +
        (base ? '<span class="taxi-st-b">' + esc(base) + '</span>' : '') + '</span></li>';
    }).join('');
  }
  /* ===== TAXIHUB-2026-12-30-start (🚕 외국어 가능 외국인택시·콜밴·공항 픽업 + 문제 발생·통역·긴급 전화 · 10개 언어 · 2026-12-30 확인) =====
     data.js가 미니앱 파일 한도 5,120KB에 근접해 이 데이터도 app.js에 둔다. */
  var TAXI_HUB = {"ko":{"ltitle":"외국어 가능 외국인택시 · 콜밴 · 공항 픽업 바로 연결","lsub":"영어·일본어·중국어가 되는 기사, 외국인 전용 호출 앱, 확정요금 공항 픽업을 한 번에 바로 연결합니다.","tip":"호객꾼은 무시하고 공식 승강장·안내카운터만 이용하세요. 택시는 미터기, 콜밴은 출발 전에 알려 준 총액을 확인하고 영수증을 받으세요.","c1_name":"인터내셔널 택시 (서울시 공식 지정)","c1_tag":"영·일·중 기사","c1_text":"서울시가 지정·관리하는 외국인 관광택시. 영어·일본어·중국어가 되는 기사만 엄선하고 인천공항 T1 4C·T2 3C 전용 승강장과 안내데스크를 운영합니다. 인천공항↔서울 구간 정액요금, 온라인 예약은 48시간 전까지, 전화 예약은 24시간.","c1_btn1":"예약 사이트 열기","c1_os":"해외에서 +82-2-1644-2255","c2_name":"k.ride — 카카오모빌리티 외국인 전용 택시 앱","c2_tag":"외국인 전용 앱","c2_text":"한국 1위 카카오 T 택시를 외국인용으로. 영어·일본어·중국어(간체·번체) 앱, 133개 언어 목적지 검색과 기사와 자동번역 채팅, 해외 카드·알리페이+ 자동결제, 원하는 시간 예약 호출.","c2_btn1":"Google Play","c2_btn2":"App Store","c3_name":"Uber (우버 택시)","c3_tag":"익숙한 앱으로 호출","c3_text":"이미 쓰던 우버 앱으로 서울·인천에서 라이선스 택시 호출. 24시간, 도착 전 예상요금 확인, 카드 등록 후 자동결제, 앱 내 안전 기능.","c3_btn1":"우버로 택시 부르기","c4_name":"인천공항 공식 콜밴 (대형 밴)","c4_tag":"공식 안내카운터","c4_text":"T1 1층 12–13번 출입구 사이 / T2 1층 7번 출입구 앞 안내카운터에서 접수, 승차장 T1 10C·T2 8D. 08:00–21:00, 1인 20kg 짐·5명 이하. 구간요금+통행료 별도 — 타기 전에 총액 확인. 21시 이후엔 카운터가 닫혀 공식 택시 승강장을 이용하세요.","c4_btn1":"T1 032-743-0828","c4_btn2":"T2 032-743-0831","c4_btn3":"공식 안내","c5_name":"Klook 공항 픽업 · 프라이빗 밴","c5_tag":"제휴","c5_text":"인천공항↔서울 호텔 전용 차량(7~11인승 밴 포함) 예약. 상품마다 항공기 지연 추적·무료 대기 시간·미팅 방법이 적혀 있어 비교하고, 결제 전에 총액을 확인하세요.","c5_btn":"Klook 공항 픽업 보기","c6_name":"Kiwitaxi 확정요금 공항 픽업","c6_tag":"제휴","c6_text":"도착하면 이름판 들고 기사가 마중, 교통·심야와 상관없이 예약 때 확정된 차량 요금. 90분 무료 대기(항공 지연 시 30분 추가), 24시간 전까지 무료 취소.","c6_btn":"Kiwitaxi 공항 픽업 보기","htitle":"문제 발생 · 통역 · 긴급 전화 바로 연결","hsub":"말이 안 통하거나 바가지·분실·사고가 났을 때 — 버튼을 눌러 바로 전화하세요. 통역은 무료입니다.","hnote":"출처: 한국관광공사 1330 · 법무부 1345 · bbb코리아 · 120다산콜재단 · 경찰청·소방청 공식 안내(2026-12-30 확인). 국내 통화 요금만 부과되며, 해외 로밍 시에는 국제전화 요금이 붙습니다.","h1_name":"1330 관광통역안내 · 관광불편신고","h1_tag":"24시간 · 무료 통역","h1_text":"한국관광공사. 여행 정보, 통역, 관광 불편·바가지 신고(택시·쇼핑 등). 영어·일본어·중국어 24시간, 러시아어·베트남어·태국어·인도네시아어 08:00–19:00. 카카오톡·라인·왓츠앱 ‘1330관광안내’ 채팅 상담도 가능.","h1_os":"해외 +82-2-1330","h2_name":"1345 외국인종합안내센터","h2_tag":"20개 언어 · 평일 09–22시","h2_text":"법무부. 체류·비자·출입국·생활 민원 상담과 공공기관 3자 통역. 20개 언어(영·중·일·베트남·태국·몽골·인도네시아·프랑스·독일·스페인·러시아어 등). 평일 09:00–22:00, 18시 이후엔 한국어·영어·중국어만.","h2_os":"해외 +82-2-1345","h3_name":"bbb 코리아 무료 전화 통역","h3_tag":"24시간 · 20개 언어","h3_text":"자원봉사 통역사에게 바로 연결 — 병원·경찰·약국·택시·매장에서 말이 안 통할 때. 통역은 무료, 통화료만 냅니다. 20개 언어(영·일·중·프랑스·스페인·이탈리아·독일·러시아·태국·베트남어 등), ‘bbb 통역’ 앱도 있습니다.","h3_os":"해외 +82-2-818-1500","h4_name":"120 다산콜센터 (서울시)","h4_tag":"5개 언어 · 서울 행정·교통·분실물","h4_text":"서울시·25개 자치구 행정, 교통, 대중교통 분실물 안내. 02-120 → 9번 → ①영어 ②중국어 ③일본어 ④베트남어 ⑤몽골어. 외국어 상담 평일 09:00–23:00, 주말 16:00–23:00 (한국어는 24시간).","h4_os":"해외 +82-2-731-2120","h5_name":"112 경찰 (범죄·사고 신고)","h5_tag":"24시간 · 3자 통역 연결","h5_text":"폭력·위협·범죄 피해를 신고하세요. ‘Interpreter’ 또는 ‘English’라고 말하면 112 통역센터와 3자 통역으로 연결됩니다(영어·중국어 24시간, 그 밖의 언어는 통역망 연결). 1345로도 112 신고 3자 통역을 요청할 수 있습니다.","h6_name":"119 응급 · 구급 · 화재","h6_tag":"24시간 · 통역·외국어 신고","h6_text":"응급환자·구급·화재 신고. ‘Interpreter’라고 말하면 통역과 연결됩니다. 전화가 어려우면 119신고 앱·웹에서 영어·중국어·일본어 자동번역으로 신고하세요(2026.12.10부터)."},"en":{"ltitle":"English-speaking taxis for visitors · call vans · airport pick-up — book direct","lsub":"Drivers who speak English, Japanese or Chinese, visitor-only ride apps, and fixed-price airport pick-ups — one tap to book.","tip":"Ignore touts and use only official stands and counters. Check the meter (taxi) or the total quoted before departure (call van), and ask for a receipt.","c1_name":"International Taxi (Seoul's official designated taxi)","c1_tag":"EN · JA · ZH drivers","c1_text":"Seoul's official foreign-visitor taxi, with drivers vetted for English, Japanese and Chinese. Dedicated stands at Incheon T1 4C and T2 3C plus information desks. Flat fare Incheon Airport ↔ Seoul; book online at least 48 h ahead or by phone 24/7.","c1_btn1":"Open booking site","c1_os":"From abroad +82-2-1644-2255","c2_name":"k.ride — Kakao Mobility's ride app for visitors","c2_tag":"Visitor-only app","c2_text":"Korea's No.1 Kakao T taxi in a global app: English, Japanese and Chinese (simplified & traditional) menus, destination search and auto-translated chat with drivers in 133 languages, foreign cards and Alipay+, reservation rides.","c2_btn1":"Google Play","c2_btn2":"App Store","c3_name":"Uber (Uber Taxi)","c3_tag":"Use your usual app","c3_text":"Call a licensed taxi in Seoul and Incheon from the Uber app you already have. 24/7, upfront estimates, card auto-payment and in-app safety tools.","c3_btn1":"Request a taxi on Uber","c4_name":"Incheon Airport official call van (large van)","c4_tag":"Official counter","c4_text":"Apply at the Airport Call Van Information Counter — T1 1F between exits 12–13 / T2 1F near exit 7; pick-up T1 10C, T2 8D. 08:00–21:00, groups up to 5 with 20 kg of luggage per person. Distance fare + tolls — confirm the total before you board. After 21:00 the counter is closed: use the official taxi stand.","c4_btn1":"T1 032-743-0828","c4_btn2":"T2 032-743-0831","c4_btn3":"Official guide","c5_name":"Klook airport pick-up · private van","c5_tag":"Partner","c5_text":"Book a private car (including 7–11-seat vans) between Incheon Airport and your Seoul hotel. Each option lists flight tracking, free waiting time and meeting instructions — compare before you pay.","c5_btn":"See Klook airport pick-ups","c6_name":"Kiwitaxi fixed-price airport transfer","c6_tag":"Partner","c6_text":"Your driver meets you with a name sign; the car price is fixed at booking whatever the traffic or hour. 90 min free waiting (plus 30 min for delays), free cancellation up to 24 h before.","c6_btn":"See Kiwitaxi airport transfers","htitle":"Report a problem · interpretation · emergency numbers — call now","hsub":"Can't communicate, overcharged, lost something or in trouble? Tap to call. Interpretation is free.","hnote":"Sources: KTO 1330 · Ministry of Justice 1345 · bbb Korea · 120 Dasan Call Foundation · Korean National Police and Fire Agency notices (checked 30 Dec 2026). Only normal call charges apply; roaming adds international rates.","h1_name":"1330 Korea Travel Helpline · tourist complaints","h1_tag":"24 h · free interpretation","h1_text":"Korea Tourism Organization. Travel information, interpretation and tourist complaints (taxi and shopping overcharging etc.). English, Japanese and Chinese 24 h; Russian, Vietnamese, Thai and Indonesian 08:00–19:00. Chat via KakaoTalk, LINE or WhatsApp '1330관광안내'.","h1_os":"From abroad +82-2-1330","h2_name":"1345 Immigration Contact Center","h2_tag":"20 languages · weekdays 09–22","h2_text":"Ministry of Justice. Stay, visa, immigration and living advice, plus three-way interpretation with public offices. 20 languages (English, Chinese, Japanese, Vietnamese, Thai, Mongolian, Indonesian, French, German, Spanish, Russian and more). Weekdays 09:00–22:00; after 18:00 only Korean, English and Chinese.","h2_os":"From abroad +82-2-1345","h3_name":"bbb Korea free phone interpretation","h3_tag":"24 h · 20 languages","h3_text":"Connect straight to a volunteer interpreter — at a hospital, police station, pharmacy, taxi or shop. Free; you pay only the call. 20 languages (English, Japanese, Chinese, French, Spanish, Italian, German, Russian, Thai, Vietnamese and more), plus the 'bbb 통역' app.","h3_os":"From abroad +82-2-818-1500","h4_name":"120 Dasan Call Center (Seoul)","h4_tag":"5 languages · Seoul city services","h4_text":"Seoul city and 25 district services, transport and lost items on public transport. Dial 02-120 → press 9 → ① English ② Chinese ③ Japanese ④ Vietnamese ⑤ Mongolian. Foreign-language hours: weekdays 09:00–23:00, weekends 16:00–23:00 (Korean 24 h).","h4_os":"From abroad +82-2-731-2120","h5_name":"112 Police (crime · emergency)","h5_tag":"24 h · three-way interpretation","h5_text":"Report violence, threats or crime. Say 'Interpreter' or 'English' and you are connected to a three-way interpretation call with the 112 centre (English and Chinese 24 h; other languages through the interpretation network). 1345 can also connect you to 112 with interpretation.","h6_name":"119 Ambulance · fire · rescue","h6_tag":"24 h · interpretation · foreign-language reports","h6_text":"Ambulance, fire and rescue. Say 'Interpreter' to be connected to interpretation. If calling is hard, report via the 119 app or website with automatic translation in English, Chinese and Japanese (since 10 Dec 2026)."},"ja":{"ltitle":"外国語対応の外国人専用タクシー・コールバン・空港送迎 予約直通","lsub":"英語・日本語・中国語が話せるドライバー、外国人専用の配車アプリ、定額の空港送迎をワンタップで予約。","tip":"客引きは無視し、公式乗り場・案内カウンターだけを利用しましょう。メーター（タクシー）または出発前に知らされた総額（コールバン）を確認し、領収書をもらいましょう。","c1_name":"インターナショナルタクシー（ソウル市公式指定）","c1_tag":"英・日・中ドライバー","c1_text":"ソウル市が指定・管理する外国人観光タクシー。英語・日本語・中国語が話せるドライバーを厳選し、仁川空港T1 4C・T2 3Cの専用乗り場と案内デスクを運営。仁川空港↔ソウルは定額、オンライン予約は48時間前まで、電話予約は24時間受付。","c1_btn1":"予約サイトを開く","c1_os":"海外から +82-2-1644-2255","c2_name":"k.ride — カカオモビリティの外国人専用タクシーアプリ","c2_tag":"外国人専用アプリ","c2_text":"韓国No.1カカオTタクシーを外国人向けに。英語・日本語・中国語（簡体・繁体）のアプリ画面、133言語の目的地検索とドライバーとの自動翻訳チャット、海外発行カード・Alipay+の自動決済、予約配車に対応。","c2_btn1":"Google Play","c2_btn2":"App Store","c3_name":"Uber（ウーバー タクシー）","c3_tag":"いつものアプリで配車","c3_text":"普段使っているUberアプリでソウル・仁川の許可タクシーを呼べます。24時間、乗車前の料金目安、カード登録で自動決済、アプリ内の安全機能。","c3_btn1":"Uberでタクシーを呼ぶ","c4_name":"仁川空港公式コールバン（大型バン）","c4_tag":"公式案内カウンター","c4_text":"案内カウンター：T1 1階 12〜13番出口の間 / T2 1階 7番出口付近、乗り場：T1 10C・T2 8D。08:00〜21:00、1人20kgの荷物・5人以下のグループ。区間料金＋通行料別 — 乗車前に総額を確認。21時以降はカウンター閉鎖のため公式タクシー乗り場へ。","c4_btn1":"T1 032-743-0828","c4_btn2":"T2 032-743-0831","c4_btn3":"公式案内","c5_name":"Klook 空港送迎・プライベートバン","c5_tag":"提携","c5_text":"仁川空港↔ソウルのホテルを専用車（7〜11人乗りバン含む）で予約。商品ごとにフライト追跡・無料待機時間・ミーティング方法が記載されているので、比べてから支払い前に総額を確認。","c5_btn":"Klook 空港送迎を見る","c6_name":"Kiwitaxi 定額空港送迎","c6_tag":"提携","c6_text":"到着するとネームプレートを持ったドライバーが出迎え。交通事情や深夜でも予約時に確定した車両料金。90分無料待機（フライト遅延時は30分追加）、24時間前まで無料キャンセル。","c6_btn":"Kiwitaxi 空港送迎を見る","htitle":"トラブル・通訳・緊急電話 直通","hsub":"言葉が通じない、ぼったくり・紛失・事故にあったら — ボタンを押してすぐ電話。通訳は無料です。","hnote":"出典：韓国観光公社1330・法務部1345・bbbコリア・120ダサンコール財団・警察庁・消防庁の公式案内（2026-12-30確認）。国内通話料のみで、海外ローミング時は国際電話料金がかかります。","h1_name":"1330 観光通訳案内・観光不便申告","h1_tag":"24時間・無料通訳","h1_text":"韓国観光公社。観光情報・通訳・観光トラブル（タクシー・ショッピングのぼったくりなど）の申告。英語・日本語・中国語は24時間、ロシア語・ベトナム語・タイ語・インドネシア語は08:00〜19:00。KakaoTalk・LINE・WhatsApp「1330관광안내」でのチャット相談も可能。","h1_os":"海外から +82-2-1330","h2_name":"1345 外国人総合案内センター","h2_tag":"20言語・平日09〜22時","h2_text":"法務部。在留・ビザ・出入国・生活相談と公共機関との三者通訳。20言語（英・中・日・ベトナム・タイ・モンゴル・インドネシア・フランス・ドイツ・スペイン・ロシア語など）。平日09:00〜22:00、18時以降は韓国語・英語・中国語のみ。","h2_os":"海外から +82-2-1345","h3_name":"bbbコリア 無料電話通訳","h3_tag":"24時間・20言語","h3_text":"ボランティア通訳者に直接つながる電話通訳 — 病院・警察・薬局・タクシー・お店で言葉が通じないときに。通訳は無料で通話料のみ。20言語（英・日・中・フランス・スペイン・イタリア・ドイツ・ロシア・タイ・ベトナム語など）、「bbb 통역」アプリもあり。","h3_os":"海外から +82-2-818-1500","h4_name":"120 ダサンコールセンター（ソウル市）","h4_tag":"5言語・ソウル行政・交通・紛失物","h4_text":"ソウル市・25区の行政、交通、公共交通の紛失物案内。02-120 → 9番 → ①英語 ②中国語 ③日本語 ④ベトナム語 ⑤モンゴル語。外国語相談は平日09:00〜23:00、週末16:00〜23:00（韓国語は24時間）。","h4_os":"海外から +82-2-731-2120","h5_name":"112 警察（犯罪・事故通報）","h5_tag":"24時間・三者通訳接続","h5_text":"暴力・脅迫・犯罪被害の通報。'Interpreter'または'English'と言うと112通訳センターとの三者通訳につながります（英語・中国語は24時間、他の言語は通訳網で対応）。1345からも112通報の三者通訳を依頼できます。","h6_name":"119 救急・救護・火災","h6_tag":"24時間・通訳・外国語通報","h6_text":"救急患者・救護・火災の通報。'Interpreter'と言うと通訳につながります。電話が難しければ119通報アプリ・ウェブで英語・中国語・日本語の自動翻訳通報（2026.12.10から）。"},"zh":{"ltitle":"会外语的外宾专用出租车 · 呼叫厢式车 · 机场接送一键预约","lsub":"会说英语、日语、中文的司机，外宾专用打车应用，固定价机场接送——一键直达预约。","tip":"不要理会拉客的人，只使用官方乘车处和问询台。出租车确认打表，厢式车确认出发前告知的总价，并索取收据。","c1_name":"国际出租车（首尔市官方指定）","c1_tag":"英·日·中司机","c1_text":"首尔市指定管理的外国游客出租车，司机均经过英语、日语、中文能力认证。仁川机场T1 4C·T2 3C设有专用乘车处和问询台。仁川机场↔首尔固定价，网上预约须提前48小时，电话24小时预约。","c1_btn1":"打开预约网站","c1_os":"海外拨打 +82-2-1644-2255","c2_name":"k.ride — Kakao Mobility 外宾专用打车应用","c2_tag":"外宾专用应用","c2_text":"韩国第一的 Kakao T 出租车外宾版：英语、日语、中文（简体/繁体）界面，支持133种语言搜索目的地并与司机自动翻译聊天，可绑定海外银行卡、Alipay+ 自动支付，支持预约叫车。","c2_btn1":"Google Play","c2_btn2":"App Store","c3_name":"Uber（优步出租车）","c3_tag":"用熟悉的App叫车","c3_text":"用你已有的 Uber App 即可在首尔、仁川呼叫持牌出租车。24小时，上车前显示预估费用，绑定银行卡自动支付，内置安全功能。","c3_btn1":"用Uber叫出租车","c4_name":"仁川机场官方呼叫厢式车（大型面包车）","c4_tag":"官方问询台","c4_text":"在机场呼叫厢式车问询台受理——T1 1楼12–13号出口之间 / T2 1楼7号出口旁；乘车处 T1 10C、T2 8D。08:00–21:00，每人20kg行李、5人以下。区间费用+通行费另计——上车前确认总价。21点后问询台关闭，请前往官方出租车乘车处。","c4_btn1":"T1 032-743-0828","c4_btn2":"T2 032-743-0831","c4_btn3":"官方指南","c5_name":"Klook 机场接送 · 私人厢式车","c5_tag":"合作","c5_text":"预订仁川机场↔首尔酒店的专车（含7–11座厢式车）。每个选项都写明航班追踪、免费等待时间和接机方式，先比较，付款前确认总价。","c5_btn":"查看 Klook 机场接送","c6_name":"Kiwitaxi 固定价机场接送","c6_tag":"合作","c6_text":"司机举牌在到达大厅迎接，无论堵车还是深夜，车费在下单时固定。免费等待90分钟（航班延误另加30分钟），出发24小时前可免费取消。","c6_btn":"查看 Kiwitaxi 机场接送","htitle":"遇到问题 · 翻译 · 紧急电话一键拨打","hsub":"语言不通、被宰、丢东西或出事故时——按下按钮直接通话。翻译免费。","hnote":"来源：韩国旅游发展局1330 · 法务部1345 · bbb Korea · 120茶山呼叫财团 · 警察厅·消防厅官方指南（2026-12-30确认）。只收普通通话费，海外漫游按国际通话计费。","h1_name":"1330 旅游翻译咨询 · 旅游不便投诉","h1_tag":"24小时 · 免费翻译","h1_text":"韩国旅游发展局。旅游信息、翻译、旅游投诉（出租车·购物宰客等）。英语、日语、中文24小时；俄语、越南语、泰语、印尼语08:00–19:00。也可在 KakaoTalk、LINE、WhatsApp 添加“1330관광안내”聊天咨询。","h1_os":"海外拨打 +82-2-1330","h2_name":"1345 外国人综合咨询中心","h2_tag":"20种语言 · 工作日09–22时","h2_text":"法务部。居留、签证、出入境及生活咨询，并提供与公共机构的三方翻译。20种语言（英、中、日、越南、泰、蒙古、印尼、法、德、西、俄语等）。工作日09:00–22:00，18点后仅韩语·英语·中文。","h2_os":"海外拨打 +82-2-1345","h3_name":"bbb Korea 免费电话翻译","h3_tag":"24小时 · 20种语言","h3_text":"直接接通志愿翻译员——在医院、警察局、药店、出租车、商店语言不通时。翻译免费，只付通话费。20种语言（英、日、中、法、西、意、德、俄、泰、越南语等），也有“bbb 통역”应用。","h3_os":"海外拨打 +82-2-818-1500","h4_name":"120 茶山呼叫中心（首尔市）","h4_tag":"5种语言 · 首尔行政·交通·遗失物","h4_text":"首尔市及25个区行政、交通、公共交通遗失物咨询。拨02-120 → 按9 → ①英语 ②中文 ③日语 ④越南语 ⑤蒙古语。外语咨询：工作日09:00–23:00，周末16:00–23:00（韩语24小时）。","h4_os":"海外拨打 +82-2-731-2120","h5_name":"112 警察（犯罪·事故报警）","h5_tag":"24小时 · 三方翻译","h5_text":"遭遇暴力、威胁、犯罪时报警。说“Interpreter”或“English”即可接入112翻译中心三方翻译（英语、中文24小时，其他语言通过翻译网络）。也可拨打1345请求112报警三方翻译。","h6_name":"119 急救 · 救护 · 火灾","h6_tag":"24小时 · 翻译·外语报警","h6_text":"急救病人、救护、火灾报警。说“Interpreter”即可接通翻译。不方便打电话时，可在119报警App·网页用英语·中文·日语自动翻译报警（2026.12.10起）。"},"fr":{"ltitle":"Taxis pour visiteurs étrangers · vans · transfert aéroport — réservation directe","lsub":"Chauffeurs parlant anglais, japonais ou chinois, applis réservées aux visiteurs et transferts aéroport à prix fixe — un appui pour réserver.","tip":"Ignorez les rabatteurs et n'utilisez que les arrêts et comptoirs officiels. Vérifiez le compteur (taxi) ou le total annoncé avant le départ (call van) et demandez un reçu.","c1_name":"International Taxi (taxi officiel de Séoul)","c1_tag":"Chauffeurs EN · JA · ZH","c1_text":"Le taxi officiel des visiteurs étrangers désigné par la Ville de Séoul, avec des chauffeurs certifiés en anglais, japonais et chinois. Arrêts dédiés à Incheon T1 4C et T2 3C, comptoir d'information. Tarif fixe Aéroport d'Incheon ↔ Séoul ; réservation en ligne 48 h à l'avance ou par téléphone 24 h/24.","c1_btn1":"Ouvrir le site de réservation","c1_os":"Depuis l'étranger +82-2-1644-2255","c2_name":"k.ride — l’appli taxi de Kakao Mobility pour visiteurs","c2_tag":"Appli pour visiteurs","c2_text":"Le taxi n°1 de Corée, Kakao T, en version internationale : menus en anglais, japonais et chinois (simplifié et traditionnel), recherche en 133 langues, chat traduit automatiquement avec le chauffeur, cartes étrangères et Alipay+ acceptés, réservation à l'avance.","c2_btn1":"Google Play","c2_btn2":"App Store","c3_name":"Uber (Uber Taxi)","c3_tag":"Votre appli habituelle","c3_text":"Appelez un taxi agréé à Séoul et Incheon avec l'appli Uber que vous avez déjà. 24 h/24, estimation avant la course, paiement automatique par carte et outils de sécurité intégrés.","c3_btn1":"Commander un taxi sur Uber","c4_name":"Call van officiel de l'aéroport d'Incheon (grand van)","c4_tag":"Comptoir officiel","c4_text":"Faites votre demande au comptoir Airport Call Van — T1 RDC entre les sorties 12–13 / T2 RDC près de la sortie 7 ; prise en charge T1 10C, T2 8D. 08:00–21:00, groupes jusqu'à 5 personnes avec 20 kg de bagages par personne. Tarif à la distance + péages — demandez le total avant de monter. Après 21 h le comptoir ferme : utilisez l'arrêt de taxis officiel.","c4_btn1":"T1 032-743-0828","c4_btn2":"T2 032-743-0831","c4_btn3":"Guide officiel","c5_name":"Transfert aéroport · van privé Klook","c5_tag":"Partenaire","c5_text":"Réservez une voiture privée (vans 7 à 11 places compris) entre l'aéroport d'Incheon et votre hôtel à Séoul. Chaque option indique le suivi du vol, l'attente gratuite et le point de rencontre — comparez avant de payer.","c5_btn":"Voir les transferts Klook","c6_name":"Transfert aéroport à prix fixe Kiwitaxi","c6_tag":"Partenaire","c6_text":"Le chauffeur vous attend avec une pancarte ; le prix est fixé à la réservation, quels que soient la circulation ou l'heure. 90 min d'attente gratuite (+30 min en cas de retard), annulation gratuite jusqu'à 24 h avant.","c6_btn":"Voir les transferts Kiwitaxi","htitle":"Problème · interprétation · numéros d’urgence — appelez directement","hsub":"Barrière de langue, arnaque, perte ou incident ? Touchez pour appeler. L'interprétation est gratuite.","hnote":"Sources : KTO 1330 · Ministère de la Justice 1345 · bbb Korea · fondation 120 Dasan · police et pompiers (vérifié le 30 déc. 2026). Seuls les frais d'appel locaux s'appliquent ; en itinérance, tarif international.","h1_name":"1330 Korea Travel Helpline · signalements touristiques","h1_tag":"24 h · interprétation gratuite","h1_text":"Office du tourisme de Corée. Infos voyage, interprétation et signalements (arnaque au taxi ou en boutique, etc.). Anglais, japonais et chinois 24 h ; russe, vietnamien, thaï et indonésien 08:00–19:00. Chat via KakaoTalk, LINE ou WhatsApp « 1330관광안내 ».","h1_os":"Depuis l'étranger +82-2-1330","h2_name":"1345 Centre d'information pour les étrangers","h2_tag":"20 langues · lun–ven 09–22 h","h2_text":"Ministère de la Justice. Séjour, visa, immigration et vie quotidienne, interprétation à trois avec les administrations. 20 langues (anglais, chinois, japonais, vietnamien, thaï, mongol, indonésien, français, allemand, espagnol, russe…). Lun–ven 09:00–22:00 ; après 18 h seulement coréen, anglais et chinois.","h2_os":"Depuis l'étranger +82-2-1345","h3_name":"bbb Korea — interprétation téléphonique gratuite","h3_tag":"24 h · 20 langues","h3_text":"Connecté aussitôt à un interprète bénévole — hôpital, police, pharmacie, taxi, boutique. Gratuit : seuls les frais d'appel s'appliquent. 20 langues (anglais, japonais, chinois, français, espagnol, italien, allemand, russe, thaï, vietnamien…), plus l'appli « bbb 통역 ».","h3_os":"Depuis l'étranger +82-2-818-1500","h4_name":"120 Dasan Call Center (Séoul)","h4_tag":"5 langues · services de Séoul","h4_text":"Services de la ville et des 25 arrondissements, transports, objets perdus dans les transports. Composez 02-120 → 9 → ① anglais ② chinois ③ japonais ④ vietnamien ⑤ mongol. Horaires en langue étrangère : lun–ven 09:00–23:00, week-end 16:00–23:00 (coréen 24 h).","h4_os":"Depuis l'étranger +82-2-731-2120","h5_name":"112 Police (crime · urgence)","h5_tag":"24 h · interprétation à trois","h5_text":"Signalez violences, menaces ou infractions. Dites « Interpreter » ou « English » pour être mis en relation tripartite avec le centre d'interprétation du 112 (anglais et chinois 24 h, autres langues via le réseau d'interprètes). Le 1345 peut aussi relier au 112 avec interprétation.","h6_name":"119 Ambulance · pompiers · secours","h6_tag":"24 h · interprétation · signalement multilingue","h6_text":"Urgences médicales, ambulance, incendie. Dites « Interpreter » pour être connecté à un interprète. Sans pouvoir appeler : signalez via l'appli ou le site 119 avec traduction automatique en anglais, chinois et japonais (depuis le 10 déc. 2026)."},"th":{"ltitle":"แท็กซี่สำหรับชาวต่างชาติ · รถตู้รับจ้าง · รับส่งสนามบิน — จองตรง","lsub":"คนขับที่พูดอังกฤษ ญี่ปุ่น หรือจีนได้ แอปเรียกรถสำหรับชาวต่างชาติ และรถรับส่งสนามบินราคาคงที่ — แตะเดียวจองได้","tip":"อย่าสนใจคนที่เข้ามาชวนแล้วใช้เฉพาะจุดขึ้นรถและเคาน์เตอร์ทางการ ดูมิเตอร์ (แท็กซี่) หรือยอดรวมที่แจ้งก่อนออกเดินทาง (Call Van) และขอใบเสร็จ","c1_name":"International Taxi (แท็กซี่ทางการของกรุงโซล)","c1_tag":"คนขับ EN·JA·ZH","c1_text":"แท็กซี่สำหรับนักท่องเที่ยวต่างชาติที่กรุงโซลรับรองอย่างเป็นทางการ คัดคนขับที่พูดอังกฤษ ญี่ปุ่น จีนได้ มีจุดขึ้นรถเฉพาะที่อินชอน T1 4C · T2 3C และเคาน์เตอร์ประชาสัมพันธ์ คิดราคาเหมาอินชอน↔โซล จองออนไลน์ล่วงหน้าอย่างน้อย 48 ชม. หรือโทร 24 ชม.","c1_btn1":"เปิดเว็บจอง","c1_os":"จากต่างประเทศ +82-2-1644-2255","c2_name":"k.ride — แอปเรียกแท็กซี่สำหรับชาวต่างชาติของ Kakao Mobility","c2_tag":"แอปเฉพาะชาวต่างชาติ","c2_text":"แท็กซี่ Kakao T อันดับ 1 ของเกาหลีในเวอร์ชันสากล: เมนูอังกฤษ ญี่ปุ่น จีน (ตัวย่อ/ตัวเต็ม) ค้นหาจุดหมายและแชตแปลอัตโนมัติกับคนขับได้ 133 ภาษา ผูกบัตรต่างประเทศและ Alipay+ จ่ายอัตโนมัติ จองล่วงหน้าได้","c2_btn1":"Google Play","c2_btn2":"App Store","c3_name":"Uber (แท็กซี่อูเบอร์)","c3_tag":"ใช้แอปที่คุ้นเคย","c3_text":"เรียกแท็กซี่มีใบอนุญาตในโซลและอินชอนด้วยแอป Uber ที่คุณมีอยู่แล้ว 24 ชม. ดูราคาประมาณก่อนเรียก ผูกบัตรจ่ายอัตโนมัติ มีระบบความปลอดภัยในแอป","c3_btn1":"เรียกแท็กซี่ผ่าน Uber","c4_name":"รถตู้รับจ้างทางการของสนามบินอินชอน (Call Van)","c4_tag":"เคาน์เตอร์ทางการ","c4_text":"ติดต่อเคาน์เตอร์ Airport Call Van — T1 ชั้น 1 ระหว่างทางออก 12–13 / T2 ชั้น 1 ใกล้ทางออก 7 จุดขึ้นรถ T1 10C · T2 8D 08:00–21:00 กลุ่มไม่เกิน 5 คน สัมภาระ 20 กก. ต่อคน ค่าระยะทาง + ค่าทางด่วน — ถามยอดรวมก่อนขึ้นรถ หลัง 21:00 เคาน์เตอร์ปิด ใช้จุดขึ้นแท็กซี่ทางการแทน","c4_btn1":"T1 032-743-0828","c4_btn2":"T2 032-743-0831","c4_btn3":"คู่มือทางการ","c5_name":"Klook รับส่งสนามบิน · รถตู้ส่วนตัว","c5_tag":"พันธมิตร","c5_text":"จองรถส่วนตัว (รวมรถตู้ 7–11 ที่นั่ง) ระหว่างสนามบินอินชอนกับโรงแรมในโซล แต่ละตัวเลือกมีข้อมูลติดตามเที่ยวบิน เวลารอฟรี และวิธีนัดพบ — เปรียบเทียบและดูยอดรวมก่อนจ่าย","c5_btn":"ดูรับส่งสนามบิน Klook","c6_name":"Kiwitaxi รับส่งสนามบินราคาคงที่","c6_tag":"พันธมิตร","c6_text":"คนขับถือป้ายชื่อรอรับ ราคารถคงที่ตอนจอง ไม่ว่าการจราจรหรือเวลาดึกแค่ไหน รอฟรี 90 นาที (เที่ยวบินล่าช้าเพิ่ม 30 นาที) ยกเลิกฟรีก่อน 24 ชม.","c6_btn":"ดูรับส่งสนามบิน Kiwitaxi","htitle":"มีปัญหา · ล่าม · เบอร์ฉุกเฉิน — โทรตรง","hsub":"สื่อสารไม่ได้ ถูกโก่งราคา ทำของหาย หรือเกิดอุบัติเหตุ — แตะเพื่อโทร ล่ามฟรี","hnote":"ที่มา: ททท.เกาหลี 1330 · กระทรวงยุติธรรม 1345 · bbb Korea · มูลนิธิ 120 Dasan · ตำรวจและหน่วยดับเพลิง (ตรวจสอบ 30 ธ.ค. 2026) คิดเฉพาะค่าโทรปกติ หากใช้โรมมิ่งจะคิดตามอัตราระหว่างประเทศ","h1_name":"1330 สายด่วนท่องเที่ยว · ร้องเรียนนักท่องเที่ยว","h1_tag":"24 ชม. · ล่ามฟรี","h1_text":"การท่องเที่ยวแห่งเกาหลี ข้อมูลท่องเที่ยว ล่าม และร้องเรียน (แท็กซี่ ร้านค้าโก่งราคา ฯลฯ) อังกฤษ ญี่ปุ่น จีน 24 ชม. รัสเซีย เวียดนาม ไทย อินโดนีเซีย 08:00–19:00 แชตผ่าน KakaoTalk LINE WhatsApp “1330관광안내” ได้","h1_os":"จากต่างประเทศ +82-2-1330","h2_name":"1345 ศูนย์บริการข้อมูลชาวต่างชาติ","h2_tag":"20 ภาษา · จ.–ศ. 09–22 น.","h2_text":"กระทรวงยุติธรรม ให้คำปรึกษาการพำนัก วีซ่า ตรวจคนเข้าเมือง และการใช้ชีวิต พร้อมล่ามสามสายกับหน่วยงานรัฐ 20 ภาษา (อังกฤษ จีน ญี่ปุ่น เวียดนาม ไทย มองโกเลีย อินโดนีเซีย ฝรั่งเศส เยอรมัน สเปน รัสเซีย ฯลฯ) จ.–ศ. 09:00–22:00 หลัง 18:00 มีเกาหลี อังกฤษ จีน","h2_os":"จากต่างประเทศ +82-2-1345","h3_name":"bbb Korea ล่ามโทรศัพท์ฟรี","h3_tag":"24 ชม. · 20 ภาษา","h3_text":"ต่อสายตรงถึงอาสาสมัครล่าม — ที่โรงพยาบาล สถานีตำรวจ ร้านขายยา แท็กซี่ หรือร้านค้า ล่ามฟรี จ่ายแค่ค่าโทร 20 ภาษา (อังกฤษ ญี่ปุ่น จีน ฝรั่งเศส สเปน อิตาลี เยอรมัน รัสเซีย ไทย เวียดนาม ฯลฯ) มีแอป “bbb 통역” ด้วย","h3_os":"จากต่างประเทศ +82-2-818-1500","h4_name":"120 Dasan Call Center (กรุงโซล)","h4_tag":"5 ภาษา · บริการโซล","h4_text":"บริการเมืองโซลและ 25 เขต การขนส่ง ของหายในรถสาธารณะ โทร 02-120 → กด 9 → ① อังกฤษ ② จีน ③ ญี่ปุ่น ④ เวียดนาม ⑤ มองโกเลีย เวลาล่ามภาษาต่างประเทศ จ.–ศ. 09:00–23:00 เสาร์–อาทิตย์ 16:00–23:00 (เกาหลี 24 ชม.)","h4_os":"จากต่างประเทศ +82-2-731-2120","h5_name":"112 ตำรวจ (อาชญากรรม · เหตุฉุกเฉิน)","h5_tag":"24 ชม. · ล่ามสามสาย","h5_text":"แจ้งความรุนแรง ข่มขู่ อาชญากรรม พูดว่า “Interpreter” หรือ “English” เพื่อต่อสายล่ามสามสายกับศูนย์ล่าม 112 (อังกฤษ จีน 24 ชม. ภาษาอื่นผ่านเครือข่ายล่าม) หรือโทร 1345 ให้ต่อ 112 พร้อมล่ามได้","h6_name":"119 รถพยาบาล · ดับเพลิง · กู้ภัย","h6_tag":"24 ชม. · ล่าม · แจ้งเหตุภาษาต่างประเทศ","h6_text":"ผู้ป่วยฉุกเฉิน รถพยาบาล ไฟไหม้ พูดว่า “Interpreter” เพื่อต่อล่าม ถ้าโทรไม่สะดวก แจ้งผ่านแอปหรือเว็บ 119 ที่แปลอัตโนมัติเป็นอังกฤษ จีน ญี่ปุ่น (ตั้งแต่ 10 ธ.ค. 2026)"},"vi":{"ltitle":"Taxi riêng cho khách nước ngoài · xe van · đón sân bay — đặt trực tiếp","lsub":"Tài xế nói tiếng Anh, Nhật hoặc Trung, ứng dụng gọi xe dành riêng cho khách nước ngoài và xe đón sân bay giá cố định — một chạm là đặt.","tip":"Bỏ qua người chèo kéo, chỉ dùng bến và quầy chính thức. Kiểm tra đồng hồ (taxi) hoặc tổng giá báo trước khi đi (call van) và xin hóa đơn.","c1_name":"International Taxi (taxi chính thức của Seoul)","c1_tag":"Tài xế EN · JA · ZH","c1_text":"Taxi du lịch dành cho khách nước ngoài do Seoul chỉ định và quản lý, tài xế được chứng nhận tiếng Anh, Nhật, Trung. Có bến riêng tại Incheon T1 4C · T2 3C và quầy thông tin. Giá cố định Incheon ↔ Seoul; đặt online trước ít nhất 48 giờ hoặc gọi 24/7.","c1_btn1":"Mở trang đặt xe","c1_os":"Từ nước ngoài +82-2-1644-2255","c2_name":"k.ride — ứng dụng taxi cho khách nước ngoài của Kakao Mobility","c2_tag":"Ứng dụng riêng","c2_text":"Taxi Kakao T số 1 Hàn Quốc phiên bản quốc tế: giao diện tiếng Anh, Nhật, Trung (giản thể/phồn thể), tìm điểm đến và chat dịch tự động với tài xế bằng 133 ngôn ngữ, thẻ quốc tế và Alipay+ tự động thanh toán, đặt xe hẹn giờ.","c2_btn1":"Google Play","c2_btn2":"App Store","c3_name":"Uber (Uber Taxi)","c3_tag":"Dùng ứng dụng quen thuộc","c3_text":"Gọi taxi có giấy phép ở Seoul và Incheon bằng ứng dụng Uber bạn đã có. 24/7, xem giá ước tính trước khi đi, tự động thanh toán bằng thẻ và có công cụ an toàn trong ứng dụng.","c3_btn1":"Gọi taxi trên Uber","c4_name":"Xe van đón khách chính thức sân bay Incheon (Call Van)","c4_tag":"Quầy chính thức","c4_text":"Làm thủ tục tại quầy Airport Call Van — T1 tầng 1 giữa cửa 12–13 / T2 tầng 1 gần cửa 7; điểm đón T1 10C · T2 8D. 08:00–21:00, nhóm tối đa 5 người, hành lý 20 kg/người. Thêm phí quãng đường + phí cầu đường — hỏi tổng tiền trước khi lên xe. Sau 21:00 quầy đóng: dùng bến taxi chính thức.","c4_btn1":"T1 032-743-0828","c4_btn2":"T2 032-743-0831","c4_btn3":"Hướng dẫn chính thức","c5_name":"Klook đón sân bay · xe van riêng","c5_tag":"Đối tác","c5_text":"Đặt xe riêng (gồm xe van 7–11 chỗ) giữa sân bay Incheon và khách sạn ở Seoul. Mỗi lựa chọn ghi rõ theo dõi chuyến bay, thời gian chờ miễn phí và cách gặp tài xế — so sánh trước khi thanh toán.","c5_btn":"Xem đón sân bay Klook","c6_name":"Kiwitaxi đưa đón sân bay giá cố định","c6_tag":"Đối tác","c6_text":"Tài xế cầm biển tên đón bạn; giá xe cố định khi đặt, bất kể kẹt xe hay đêm khuya. Chờ miễn phí 90 phút (thêm 30 phút nếu chậm chuyến), hủy miễn phí trước 24 giờ.","c6_btn":"Xem đưa đón Kiwitaxi","htitle":"Gặp sự cố · phiên dịch · số khẩn cấp — gọi ngay","hsub":"Không nói được tiếng Hàn, bị hét giá, mất đồ hay gặp tai nạn? Bấm để gọi. Phiên dịch miễn phí.","hnote":"Nguồn: KTO 1330 · Bộ Tư pháp 1345 · bbb Korea · Quỹ 120 Dasan · Cảnh sát và Cứu hỏa (kiểm tra 30/12/2026). Chỉ tính cước gọi nội địa; chuyển vùng tính cước quốc tế.","h1_name":"1330 Đường dây du lịch · khiếu nại du lịch","h1_tag":"24 giờ · phiên dịch miễn phí","h1_text":"Tổng cục Du lịch Hàn Quốc. Thông tin du lịch, phiên dịch và khiếu nại (taxi, mua sắm hét giá…). Tiếng Anh, Nhật, Trung 24 giờ; Nga, Việt, Thái, Indonesia 08:00–19:00. Chat qua KakaoTalk, LINE, WhatsApp “1330관광안내”.","h1_os":"Từ nước ngoài +82-2-1330","h2_name":"1345 Trung tâm hỗ trợ người nước ngoài","h2_tag":"20 ngôn ngữ · thứ 2–6 09–22","h2_text":"Bộ Tư pháp. Tư vấn cư trú, visa, xuất nhập cảnh và đời sống, phiên dịch ba bên với cơ quan công. 20 ngôn ngữ (Anh, Trung, Nhật, Việt, Thái, Mông Cổ, Indonesia, Pháp, Đức, Tây Ban Nha, Nga…). Thứ 2–6 09:00–22:00; sau 18:00 chỉ tiếng Hàn, Anh, Trung.","h2_os":"Từ nước ngoài +82-2-1345","h3_name":"bbb Korea phiên dịch điện thoại miễn phí","h3_tag":"24 giờ · 20 ngôn ngữ","h3_text":"Kết nối ngay với tình nguyện viên phiên dịch — ở bệnh viện, đồn cảnh sát, nhà thuốc, taxi hay cửa hàng. Miễn phí, chỉ trả cước gọi. 20 ngôn ngữ (Anh, Nhật, Trung, Pháp, Tây Ban Nha, Ý, Đức, Nga, Thái, Việt…), có cả ứng dụng “bbb 통역”.","h3_os":"Từ nước ngoài +82-2-818-1500","h4_name":"120 Dasan Call Center (Seoul)","h4_tag":"5 ngôn ngữ · dịch vụ Seoul","h4_text":"Hành chính Seoul và 25 quận, giao thông, đồ thất lạc trên phương tiện công cộng. Quay 02-120 → bấm 9 → ① Anh ② Trung ③ Nhật ④ Việt ⑤ Mông Cổ. Giờ tiếng nước ngoài: thứ 2–6 09:00–23:00, cuối tuần 16:00–23:00 (tiếng Hàn 24 giờ).","h4_os":"Từ nước ngoài +82-2-731-2120","h5_name":"112 Cảnh sát (tội phạm · khẩn cấp)","h5_tag":"24 giờ · phiên dịch ba bên","h5_text":"Báo bạo lực, đe dọa, tội phạm. Nói “Interpreter” hoặc “English” để được nối phiên dịch ba bên với trung tâm 112 (Anh, Trung 24 giờ; ngôn ngữ khác qua mạng phiên dịch). Có thể gọi 1345 để nối 112 kèm phiên dịch.","h6_name":"119 Cấp cứu · xe cứu thương · cháy","h6_tag":"24 giờ · phiên dịch · báo bằng tiếng nước ngoài","h6_text":"Bệnh nhân cấp cứu, cứu thương, hỏa hoạn. Nói “Interpreter” để được nối phiên dịch. Nếu không gọi được, báo qua ứng dụng hoặc trang web 119 có dịch tự động tiếng Anh, Trung, Nhật (từ 10/12/2026)."},"de":{"ltitle":"Fremdsprachige Taxis für Besucher · Call-Vans · Flughafentransfer — direkt buchen","lsub":"Fahrer mit Englisch, Japanisch oder Chinesisch, Fahrapps nur für Besucher und Flughafentransfers zum Festpreis — mit einem Tipp buchen.","tip":"Anwerber ignorieren und nur offizielle Halteplätze und Schalter nutzen. Taxameter (Taxi) oder den vor Fahrtantritt genannten Gesamtpreis (Call Van) prüfen und eine Quittung verlangen.","c1_name":"International Taxi (offizielles Taxi der Stadt Seoul)","c1_tag":"FAHRER EN · JA · ZH","c1_text":"Das offizielle Besuchertaxi der Stadt Seoul mit geprüften Fahrern für Englisch, Japanisch und Chinesisch. Eigene Halteplätze an Incheon T1 4C und T2 3C sowie Infostände. Festpreis Incheon ↔ Seoul; online mindestens 48 Std. vorher oder rund um die Uhr telefonisch buchen.","c1_btn1":"Buchungsseite öffnen","c1_os":"Aus dem Ausland +82-2-1644-2255","c2_name":"k.ride — Kakao Mobilitys Taxi-App für Besucher","c2_tag":"App nur für Besucher","c2_text":"Koreas Taxi Nr. 1, Kakao T, als globale App: Menüs auf Englisch, Japanisch und Chinesisch (vereinfacht und traditionell), Zieleingabe und automatisch übersetzter Chat mit dem Fahrer in 133 Sprachen, ausländische Karten und Alipay+, Vorbestellung.","c2_btn1":"Google Play","c2_btn2":"App Store","c3_name":"Uber (Uber Taxi)","c3_tag":"Mit der gewohnten App","c3_text":"Lizenzierte Taxis in Seoul und Incheon über die Uber-App rufen, die Sie schon haben. 24/7, Preisschätzung vor der Fahrt, automatische Kartenabbuchung und Sicherheitsfunktionen in der App.","c3_btn1":"Taxi über Uber rufen","c4_name":"Offizieller Call Van am Flughafen Incheon (Großraumvan)","c4_tag":"Offizieller Schalter","c4_text":"Anmeldung am Airport Call Van Information Counter — T1 EG zwischen Ausgang 12–13 / T2 EG bei Ausgang 7; Abholung T1 10C, T2 8D. 08:00–21:00, Gruppen bis 5 Personen mit 20 kg Gepäck pro Person. Entfernungspreis + Maut — Gesamtpreis vor dem Einsteigen erfragen. Nach 21:00 ist der Schalter zu: offiziellen Taxistand nutzen.","c4_btn1":"T1 032-743-0828","c4_btn2":"T2 032-743-0831","c4_btn3":"Offizieller Guide","c5_name":"Klook Flughafenabholung · Privatvan","c5_tag":"Partner","c5_text":"Privatwagen (inkl. Vans mit 7–11 Sitzen) zwischen Flughafen Incheon und Ihrem Hotel in Seoul buchen. Jede Option nennt Flugverfolgung, kostenlose Wartezeit und Treffpunkt — vergleichen Sie, bevor Sie zahlen.","c5_btn":"Klook Flughafentransfers ansehen","c6_name":"Kiwitaxi Flughafentransfer zum Festpreis","c6_tag":"Partner","c6_text":"Der Fahrer empfängt Sie mit Namensschild; der Preis steht bei der Buchung fest — egal ob Stau oder späte Stunde. 90 Min. kostenlos warten (bei Verspätung +30 Min.), kostenlos stornierbar bis 24 Std. vorher.","c6_btn":"Kiwitaxi Transfers ansehen","htitle":"Problem · Dolmetscher · Notrufnummern — direkt anrufen","hsub":"Sprachbarriere, Abzocke, Verlust oder Unfall? Tippen zum Anrufen. Dolmetschen ist kostenlos.","hnote":"Quellen: KTO 1330 · Justizministerium 1345 · bbb Korea · 120-Dasan-Stiftung · Polizei und Feuerwehr (geprüft 30.12.2026). Es gelten nur normale Ortsgesprächsgebühren; im Roaming fallen Auslandstarife an.","h1_name":"1330 Korea Travel Helpline · Touristenbeschwerden","h1_tag":"24 Std. · kostenlos dolmetschen","h1_text":"Korea Tourism Organization. Reiseinfos, Dolmetschen und Beschwerden (Taxi- und Ladenabzocke usw.). Englisch, Japanisch, Chinesisch 24 Std.; Russisch, Vietnamesisch, Thailändisch, Indonesisch 08:00–19:00. Chat über KakaoTalk, LINE oder WhatsApp „1330관광안내“.","h1_os":"Aus dem Ausland +82-2-1330","h2_name":"1345 Ausländer-Informationszentrum","h2_tag":"20 Sprachen · Mo–Fr 09–22","h2_text":"Justizministerium. Aufenthalt, Visum, Einreise und Alltag sowie dreiseitiges Dolmetschen mit Behörden. 20 Sprachen (Englisch, Chinesisch, Japanisch, Vietnamesisch, Thailändisch, Mongolisch, Indonesisch, Französisch, Deutsch, Spanisch, Russisch u. a.). Mo–Fr 09:00–22:00; nach 18:00 nur Koreanisch, Englisch, Chinesisch.","h2_os":"Aus dem Ausland +82-2-1345","h3_name":"bbb Korea kostenloses Telefondolmetschen","h3_tag":"24 Std. · 20 Sprachen","h3_text":"Direkt zu ehrenamtlichen Dolmetschern — im Krankenhaus, bei der Polizei, in Apotheke, Taxi oder Laden. Kostenlos, nur die Telefongebühr zählt. 20 Sprachen (Englisch, Japanisch, Chinesisch, Französisch, Spanisch, Italienisch, Deutsch, Russisch, Thailändisch, Vietnamesisch u. a.), dazu die App „bbb 통역“.","h3_os":"Aus dem Ausland +82-2-818-1500","h4_name":"120 Dasan Call Center (Seoul)","h4_tag":"5 Sprachen · Seoul Service","h4_text":"Stadt und 25 Bezirke, Verkehr, Fundbüro im öffentlichen Verkehr. 02-120 wählen → 9 → ① Englisch ② Chinesisch ③ Japanisch ④ Vietnamesisch ⑤ Mongolisch. Fremdsprachen: Mo–Fr 09:00–23:00, Wochenende 16:00–23:00 (Koreanisch 24 Std.).","h4_os":"Aus dem Ausland +82-2-731-2120","h5_name":"112 Polizei (Straftat · Notfall)","h5_tag":"24 Std. · dreiseitiges Dolmetschen","h5_text":"Gewalt, Drohungen oder Straftaten melden. Sagen Sie „Interpreter“ oder „English“, und Sie werden dreiseitig mit dem 112-Dolmetschzentrum verbunden (Englisch, Chinesisch 24 Std.; andere Sprachen über das Dolmetschernetz). Auch 1345 kann mit Dolmetscher an 112 verbinden.","h6_name":"119 Rettung · Krankenwagen · Feuer","h6_tag":"24 Std. · Dolmetschen · Fremdsprachenmeldung","h6_text":"Notpatienten, Krankenwagen, Brand. Sagen Sie „Interpreter“, um mit einem Dolmetscher verbunden zu werden. Wenn Anrufen schwerfällt: Meldung über 119-App oder Website mit automatischer Übersetzung auf Englisch, Chinesisch und Japanisch (seit 10.12.2026)."},"it":{"ltitle":"Taxi per visitatori stranieri · van · transfer aeroporto — prenotazione diretta","lsub":"Autisti che parlano inglese, giapponese o cinese, app di taxi solo per visitatori e transfer aeroportuali a prezzo fisso — un tocco per prenotare.","tip":"Ignora chi ti ferma per strada e usa solo posteggi e desk ufficiali. Controlla il tassametro (taxi) o il totale annunciato prima di partire (call van) e chiedi la ricevuta.","c1_name":"International Taxi (taxi ufficiale di Seul)","c1_tag":"AUTISTI EN · JA · ZH","c1_text":"Il taxi ufficiale per visitatori stranieri designato dal Comune di Seul, con autisti certificati in inglese, giapponese e cinese. Posti dedicati a Incheon T1 4C e T2 3C e desk informativi. Tariffa fissa Incheon ↔ Seul; prenota online con almeno 48 h di anticipo o al telefono 24 ore su 24.","c1_btn1":"Apri il sito di prenotazione","c1_os":"Dall'estero +82-2-1644-2255","c2_name":"k.ride — l'app taxi di Kakao Mobility per visitatori","c2_tag":"App per visitatori","c2_text":"Il taxi n°1 in Corea, Kakao T, in versione mondiale: menu in inglese, giapponese e cinese (semplificato e tradizionale), ricerca delle destinazioni e chat con traduzione automatica con l'autista in 133 lingue, carte estere e Alipay+, corse prenotabili.","c2_btn1":"Google Play","c2_btn2":"App Store","c3_name":"Uber (Uber Taxi)","c3_tag":"Con l'app di sempre","c3_text":"Chiama un taxi autorizzato a Seul e Incheon con l'app Uber che hai già. 24 ore su 24, stima del prezzo prima della corsa, pagamento automatico con carta e funzioni di sicurezza nell'app.","c3_btn1":"Chiama un taxi con Uber","c4_name":"Call van ufficiale dell'aeroporto di Incheon (van grande)","c4_tag":"Desk ufficiale","c4_text":"Richiedi all'Airport Call Van Information Counter — T1 piano 1 tra le uscite 12–13 / T2 piano 1 vicino all'uscita 7; imbarco T1 10C, T2 8D. 08:00–21:00, gruppi fino a 5 persone con 20 kg di bagaglio a testa. Tariffa a distanza + pedaggi — chiedi il totale prima di salire. Dopo le 21 il desk chiude: usa il posteggio taxi ufficiale.","c4_btn1":"T1 032-743-0828","c4_btn2":"T2 032-743-0831","c4_btn3":"Guida ufficiale","c5_name":"Klook transfer aeroporto · van privato","c5_tag":"Partner","c5_text":"Prenota un'auto privata (incluse van da 7–11 posti) tra l'aeroporto di Incheon e il tuo hotel a Seul. Ogni opzione indica monitoraggio del volo, attesa gratuita e punto d'incontro — confronta prima di pagare.","c5_btn":"Vedi i transfer Klook","c6_name":"Kiwitaxi transfer aeroporto a prezzo fisso","c6_tag":"Partner","c6_text":"L'autista ti accoglie con il cartello del tuo nome; il prezzo è fissato alla prenotazione, qualunque sia il traffico o l'ora. 90 min di attesa gratuita (+30 min se il volo è in ritardo), cancellazione gratuita fino a 24 h prima.","c6_btn":"Vedi i transfer Kiwitaxi","htitle":"Problemi · interpretariato · numeri d’emergenza — chiama subito","hsub":"Non riesci a comunicare, ti hanno chiesto troppo, hai perso qualcosa o c'è stato un incidente? Tocca per chiamare. L'interpretariato è gratuito.","hnote":"Fonti: KTO 1330 · Ministero della Giustizia 1345 · bbb Korea · Fondazione 120 Dasan · Polizia e Vigili del fuoco (verificato 30 dic 2026). Valgono solo le tariffe locali; in roaming si applicano quelle internazionali.","h1_name":"1330 Korea Travel Helpline · reclami turistici","h1_tag":"24 h · interpretariato gratuito","h1_text":"Korea Tourism Organization. Informazioni di viaggio, interpretariato e reclami (taxi e negozi che chiedono troppo, ecc.). Inglese, giapponese e cinese 24 h; russo, vietnamita, thai e indonesiano 08:00–19:00. Chat su KakaoTalk, LINE o WhatsApp « 1330관광안내 ».","h1_os":"Dall'estero +82-2-1330","h2_name":"1345 Centro informazioni per stranieri","h2_tag":"20 lingue · lun–ven 09–22","h2_text":"Ministero della Giustizia. Soggiorno, visto, immigrazione e vita quotidiana, più interpretariato a tre con gli uffici pubblici. 20 lingue (inglese, cinese, giapponese, vietnamita, thai, mongolo, indonesiano, francese, tedesco, spagnolo, russo e altre). Lun–ven 09:00–22:00; dopo le 18 solo coreano, inglese e cinese.","h2_os":"Dall'estero +82-2-1345","h3_name":"bbb Korea interpretariato telefonico gratuito","h3_tag":"24 h · 20 lingue","h3_text":"Collegamento diretto a interpreti volontari — in ospedale, polizia, farmacia, taxi o negozio. Gratuito: paghi solo la chiamata. 20 lingue (inglese, giapponese, cinese, francese, spagnolo, italiano, tedesco, russo, thai, vietnamita e altre), più l'app « bbb 통역 ».","h3_os":"Dall'estero +82-2-818-1500","h4_name":"120 Dasan Call Center (Seul)","h4_tag":"5 lingue · servizi di Seul","h4_text":"Comune e 25 distretti, trasporti, oggetti smarriti sui mezzi pubblici. Componi 02-120 → 9 → ① inglese ② cinese ③ giapponese ④ vietnamita ⑤ mongolo. Orari in lingua straniera: lun–ven 09:00–23:00, weekend 16:00–23:00 (coreano 24 h).","h4_os":"Dall'estero +82-2-731-2120","h5_name":"112 Polizia (reati · emergenze)","h5_tag":"24 h · interpretariato a tre","h5_text":"Segnala violenze, minacce o reati. Di' « Interpreter » o « English » per essere collegato in tre con il centro interpreti del 112 (inglese e cinese 24 h; altre lingue tramite la rete di interpreti). Anche il 1345 può collegarti al 112 con interprete.","h6_name":"119 Ambulanza · vigili del fuoco · soccorso","h6_tag":"24 h · interpretariato · segnalazioni in lingua","h6_text":"Emergenze mediche, ambulanza, incendio. Di' « Interpreter » per parlare con un interprete. Se chiamare è difficile, segnala dall'app o dal sito 119 con traduzione automatica in inglese, cinese e giapponese (dal 10 dic 2026)."},"ru":{"ltitle":"Такси с иностранными языками · микроавтобусы · трансфер из аэропорта — бронирование","lsub":"Водители, говорящие по-английски, по-японски или по-китайски, приложения такси для иностранцев и трансферы из аэропорта по фиксированной цене — бронирование в одно касание.","tip":"Не обращайте внимания на зазывал, пользуйтесь только официальными стоянками и стойками. Проверьте таксометр (такси) или названную до поездки сумму (call van) и возьмите чек.","c1_name":"International Taxi (официальное такси Сеула)","c1_tag":"Водители EN · JA · ZH","c1_text":"Официальное такси для иностранных туристов, назначенное городом Сеул: водители с сертификатом английского, японского и китайского. Отдельные стоянки в Incheon T1 4C и T2 3C, стойки информации. Фиксированный тариф Incheon ↔ Сеул; бронирование онлайн минимум за 48 часов или по телефону круглосуточно.","c1_btn1":"Сайт бронирования","c1_os":"Из-за рубежа +82-2-1644-2255","c2_name":"k.ride — приложение такси Kakao Mobility для иностранцев","c2_tag":"Приложение для иностранцев","c2_text":"Такси Kakao T №1 в Корее в мировой версии: меню на английском, японском и китайском (упрощённом и традиционном), поиск адресов и чат с автопереводом с водителем на 133 языках, зарубежные карты и Alipay+, предварительный заказ.","c2_btn1":"Google Play","c2_btn2":"App Store","c3_name":"Uber (Uber Taxi)","c3_tag":"Привычным приложением","c3_text":"Вызывайте лицензированное такси в Сеуле и Инчхоне через знакомое приложение Uber. Круглосуточно, оценка стоимости до поездки, автооплата картой и функции безопасности.","c3_btn1":"Вызвать такси через Uber","c4_name":"Официальный call van аэропорта Инчхон (большой минивэн)","c4_tag":"Официальная стойка","c4_text":"Оформление на стойке Airport Call Van — T1 1 этаж между выходами 12–13 / T2 1 этаж у выхода 7; посадка T1 10C, T2 8D. 08:00–21:00, группы до 5 человек с багажом 20 кг на человека. Тариф по расстоянию + платные дороги — уточните итог до посадки. После 21:00 стойка закрыта: идите на официальную стоянку такси.","c4_btn1":"T1 032-743-0828","c4_btn2":"T2 032-743-0831","c4_btn3":"Официальная справка","c5_name":"Klook трансфер из аэропорта · частный минивэн","c5_tag":"Партнёр","c5_text":"Забронируйте частный автомобиль (включая минивэны на 7–11 мест) между аэропортом Инчхон и отелем в Сеуле. В каждом варианте указаны отслеживание рейса, бесплатное ожидание и место встречи — сравните и проверьте итог до оплаты.","c5_btn":"Трансферы Klook","c6_name":"Kiwitaxi трансфер из аэропорта по фиксированной цене","c6_tag":"Партнёр","c6_text":"Водитель встретит вас с табличкой; цена автомобиля фиксируется при бронировании — независимо от пробок и времени суток. 90 минут бесплатного ожидания (+30 минут при задержке рейса), бесплатная отмена за 24 часа.","c6_btn":"Трансферы Kiwitaxi","htitle":"Проблема · переводчик · экстренные номера — позвонить сразу","hsub":"Не понимаете по-корейски, завысили цену, потеряли вещь или попали в беду? Нажмите, чтобы позвонить. Перевод бесплатный.","hnote":"Источники: KTO 1330 · Минюст 1345 · bbb Korea · фонд 120 Dasan · полиция и пожарная служба (проверено 30.12.2026). Оплачивается только обычный звонок; в роуминге действует международный тариф.","h1_name":"1330 Горячая линия для туристов · жалобы","h1_tag":"24 ч · бесплатный перевод","h1_text":"Национальная организация туризма Кореи. Информация, перевод, жалобы (такси и магазины, завышение цен и т. п.). Английский, японский, китайский — 24 ч; русский, вьетнамский, тайский, индонезийский — 08:00–19:00. Чат в KakaoTalk, LINE или WhatsApp «1330관광안내».","h1_os":"Из-за рубежа +82-2-1330","h2_name":"1345 Центр информации для иностранцев","h2_tag":"20 языков · пн–пт 09–22","h2_text":"Министерство юстиции. Вопросы пребывания, виз, иммиграции и жизни, а также трёхсторонний перевод с госорганами. 20 языков (английский, китайский, японский, вьетнамский, тайский, монгольский, индонезийский, французский, немецкий, испанский, русский и др.). Пн–пт 09:00–22:00; после 18:00 — только корейский, английский, китайский.","h2_os":"Из-за рубежа +82-2-1345","h3_name":"bbb Korea бесплатный перевод по телефону","h3_tag":"24 ч · 20 языков","h3_text":"Прямое соединение с добровольцем-переводчиком — в больнице, полиции, аптеке, такси или магазине. Перевод бесплатный, платите только за звонок. 20 языков (английский, японский, китайский, французский, испанский, итальянский, немецкий, русский, тайский, вьетнамский и др.), есть приложение «bbb 통역».","h3_os":"Из-за рубежа +82-2-818-1500","h4_name":"120 Dasan Call Center (Сеул)","h4_tag":"5 языков · услуги Сеула","h4_text":"Городские и районные службы Сеула (25 районов), транспорт, забытые вещи в общественном транспорте. Наберите 02-120 → 9 → ① английский ② китайский ③ японский ④ вьетнамский ⑤ монгольский. Часы иностранных языков: пн–пт 09:00–23:00, выходные 16:00–23:00 (корейский — 24 ч).","h4_os":"Из-за рубежа +82-2-731-2120","h5_name":"112 Полиция (преступление · экстренно)","h5_tag":"24 ч · трёхсторонний перевод","h5_text":"Сообщите о насилии, угрозах или преступлении. Скажите «Interpreter» или «English» — вас соединят трёхсторонним переводом с центром 112 (английский, китайский — 24 ч, другие языки — через сеть переводчиков). Через 1345 тоже можно связаться со 112 с переводчиком.","h6_name":"119 Скорая · пожарная · спасение","h6_tag":"24 ч · перевод · вызов на иностранном языке","h6_text":"Скорая помощь, пожар, спасение. Скажите «Interpreter», чтобы подключить переводчика. Если звонить трудно — вызовите через приложение или сайт 119 с автопереводом на английский, китайский и японский (с 10 дек. 2026)."}};
  var TAXI_HUB_URLS = {"intl":"https://www.intltaxi.co.kr/","kride_gp":"https://play.google.com/store/apps/details?id=com.kakaomobility.kride","kride_ios":"https://apps.apple.com/kr/app/k.ride-taxi-cab-travel/id6474654222","uber":{"ko":"https://www.uber.com/kr/ko/ride/"},"uber_default":"https://www.uber.com/kr/en/ride/","airport_guide":{"ko":"https://www.airport.kr/ap_ko/988/subview.do"},"airport_guide_default":"https://business.airport.kr/ap_en/1516/subview.do","klook":{"ko":"https://www.klook.com/ko/airport-transfers/city/13-seoul-airport/","en":"https://www.klook.com/en-US/airport-transfers/city/13-seoul-airport/","ja":"https://www.klook.com/ja/airport-transfers/city/13-seoul-airport/","zh":"https://www.klook.com/zh-CN/airport-transfers/city/13-seoul-airport/","fr":"https://www.klook.com/fr/airport-transfers/city/13-seoul-airport/","th":"https://www.klook.com/en-US/airport-transfers/city/13-seoul-airport/","vi":"https://www.klook.com/vi/airport-transfers/city/13-seoul-airport/","de":"https://www.klook.com/de/airport-transfers/city/13-seoul-airport/","it":"https://www.klook.com/it/airport-transfers/city/13-seoul-airport/","ru":"https://www.klook.com/ru/airport-transfers/city/13-seoul-airport/"},"kiwitaxi":{"en":"https://kiwitaxi.com/en/south-korea/incheon-airport","de":"https://kiwitaxi.com/de/south-korea/incheon-airport","fr":"https://kiwitaxi.com/fr/south-korea/incheon-airport","it":"https://kiwitaxi.com/it/south-korea/incheon-airport"},"kiwitaxi_default":"https://kiwitaxi.com/en/south-korea/incheon-airport","tel":{"intl":"16442255","intl_os":"+82216442255","c4_t1":"0327430828","c4_t2":"0327430831","h1":"1330","h1_os":"+8221330","h2":"1345","h2_os":"+8221345","h3":"15885644","h3_os":"+8228181500","h4":"02-120","h4_os":"+8227312120","h5":"112","h6":"119"}};
  function taxiHubTx() { return TAXI_HUB[state.lang] || TAXI_HUB.en; }
  function taxiHubKlook() { var U = TAXI_HUB_URLS; return affTag((U.klook[state.lang] || U.klook.en) + "?aid=149129", "taxi_airport"); }
  function taxiHubKiwitaxi() {
    var U = TAXI_HUB_URLS, base = U.kiwitaxi[state.lang] || U.kiwitaxi_default;
    return "https://tp.media/r?campaign_id=1&marker=830808&p=647&sub_id=" + encodeURIComponent("ktrip_kiwitaxi_" + state.lang) + "&trs=626090&u=" + encodeURIComponent(base);
  }
  function taxiHubUber() { var U = TAXI_HUB_URLS; return U.uber[state.lang] || U.uber_default; }
  function taxiHubAirportGuide() { var U = TAXI_HUB_URLS; return U.airport_guide[state.lang] || U.airport_guide_default; }
  function taxiHubBtn(href, cls, label, ico, ext) {
    return '<a class="thub-btn ' + cls + '" href="' + esc(href) + '"' + (ext ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + ico + ' ' + esc(label) + (ext ? '<span aria-hidden="true">↗</span>' : '') + '</a>';
  }
  function taxiHubCard(id, ico, name, tag, text, btns, fine) {
    return '<article class="thub-card" id="thub-' + esc(id) + '">' +
      '<div class="thub-top"><span class="thub-ico" aria-hidden="true">' + ico + '</span>' +
        '<div class="thub-hd"><h4 class="thub-name">' + esc(name) + '</h4><span class="thub-tag">' + esc(tag) + '</span></div></div>' +
      '<p class="thub-txt">' + esc(text) + '</p>' +
      '<div class="thub-btns">' + btns + '</div>' +
      (fine ? '<p class="thub-fine">' + fine + '</p>' : '') +
    '</article>';
  }
  function helpCard(id, ico, name, tag, text, call, telHref, osLabel, osHref, urgent) {
    return '<article class="help-card' + (urgent ? ' is-urgent' : '') + '" id="help-' + esc(id) + '">' +
      '<div class="help-top"><span class="help-ico" aria-hidden="true">' + ico + '</span>' +
        '<div class="help-hd"><h4 class="help-name">' + esc(name) + '</h4><span class="help-tag">' + esc(tag) + '</span></div></div>' +
      '<div class="help-actions"><a class="help-call" href="tel:' + esc(telHref) + '" aria-label="' + esc(name + ' ' + call) + '">' +
        '<span class="help-call-ico" aria-hidden="true">📞</span><span class="help-call-v">' + esc(call) + '</span></a>' +
        (osLabel ? '<a class="help-os" href="tel:' + esc(osHref) + '">' + esc(osLabel) + '</a>' : '') +
      '</div>' +
      '<p class="help-txt">' + esc(text) + '</p>' +
    '</article>';
  }
  function renderTaxiHub() {
    var H = taxiHubTx(), T = TAXI_HUB_URLS.tel;
    var cards = '';
    cards += taxiHubCard("intl", "🚖", H.c1_name, H.c1_tag, H.c1_text,
      taxiHubBtn(TAXI_HUB_URLS.intl, "key", H.c1_btn1, "🌐", true) + taxiHubBtn("tel:" + T.intl, "call", "1644-2255", "📞", false),
      '<a class="thub-os" href="tel:' + esc(T.intl_os) + '">' + esc(H.c1_os) + '</a>');
    cards += taxiHubCard("kride", "📱", H.c2_name, H.c2_tag, H.c2_text,
      taxiHubBtn(TAXI_HUB_URLS.kride_gp, "key", H.c2_btn1, "▶️", true) + taxiHubBtn(TAXI_HUB_URLS.kride_ios, "ghost", H.c2_btn2, "", true), "");
    cards += taxiHubCard("uber", "🚗", H.c3_name, H.c3_tag, H.c3_text,
      taxiHubBtn(taxiHubUber(), "key", H.c3_btn1, "🌐", true), "");
    cards += taxiHubCard("callvan", "🚐", H.c4_name, H.c4_tag, H.c4_text,
      taxiHubBtn("tel:" + T.c4_t1, "call", H.c4_btn1, "📞", false) + taxiHubBtn("tel:" + T.c4_t2, "call", H.c4_btn2, "📞", false) + taxiHubBtn(taxiHubAirportGuide(), "ghost", H.c4_btn3, "🔗", true), "");
    cards += taxiHubCard("klook", "✈️", H.c5_name, H.c5_tag, H.c5_text,
      taxiHubBtn(taxiHubKlook(), "key", H.c5_btn, "🧾", true), "");
    cards += taxiHubCard("kiwitaxi", "🧳", H.c6_name, H.c6_tag, H.c6_text,
      taxiHubBtn(taxiHubKiwitaxi(), "key", H.c6_btn, "🧾", true), "");
    var helps = '';
    helps += helpCard("1330", "☎️", H.h1_name, H.h1_tag, H.h1_text, "1330", T.h1, H.h1_os, T.h1_os, false);
    helps += helpCard("1345", "🛂", H.h2_name, H.h2_tag, H.h2_text, "1345", T.h2, H.h2_os, T.h2_os, false);
    helps += helpCard("bbb", "🗣️", H.h3_name, H.h3_tag, H.h3_text, "1588-5644", T.h3, H.h3_os, T.h3_os, false);
    helps += helpCard("120", "🏙️", H.h4_name, H.h4_tag, H.h4_text, "02-120", T.h4, H.h4_os, T.h4_os, false);
    helps += helpCard("112", "🚓", H.h5_name, H.h5_tag, H.h5_text, "112", T.h5, "", "", true);
    helps += helpCard("119", "🚑", H.h6_name, H.h6_tag, H.h6_text, "119", T.h6, "", "", true);
    return '<div class="thub" id="taxiLinks">' +
        '<div class="thub-head"><h3 class="thub-h">🚕 ' + esc(H.ltitle) + '</h3><p class="thub-sub">' + esc(H.lsub) + '</p></div>' +
        '<div class="thub-grid">' + cards + '</div>' +
        '<p class="thub-tip">⚠️ ' + esc(H.tip) + '</p>' +
      '</div>' +
      '<div class="thub thub-help" id="taxiHelp" role="region" aria-label="' + esc(H.htitle) + '">' +
        '<div class="thub-head"><h3 class="thub-h">🆘 ' + esc(H.htitle) + '</h3><p class="thub-sub">' + esc(H.hsub) + '</p></div>' +
        '<div class="thub-grid">' + helps + '</div>' +
        '<p class="thub-src">' + esc(H.hnote) + '</p>' +
      '</div>';
  }
  /* ===== TAXIHUB-2026-12-30-end ===== */

  function renderTaxi() {
    var T = taxiTx();
    var fromId = taxiFromId(), toId = taxiToId();
    var pick = state.taxiPick === 'from' ? 'from' : 'to';
    var activeId = pick === 'from' ? fromId : toId;
    var airBtns = TAXI_AIR_ORDER.map(function (k) {
      var on = activeId === k;
      return '<button type="button" class="taxi-air-btn' + (on ? ' is-on' : '') + '" data-taxair="' + k + '" aria-pressed="' + on + '">' + esc(T.air[k]) + '</button>';
    }).join('');
    var refId = (pick === 'from') ? (toId === 'custom' ? fromId : toId) : fromId;
    var placeIds = taxiPlaceList(refId);
    function chip(id) {
      var on = activeId === id;
      return '<button type="button" class="taxi-dest' + (on ? ' is-on' : '') + '" data-taxdest="' + id + '" aria-pressed="' + on + '">' + esc(taxiPointName(id)) + '</button>';
    }
    var top = placeIds.slice(0, 10).map(chip).join('');
    var rest = placeIds.slice(10).map(chip).join('');
    var kmChips = [5, 10, 20, 30, 40, 50].map(function (k) {
      var on = state.taxiDest === 'custom' && state.taxiKm === k;
      return '<button type="button" class="taxi-km-chip' + (on ? ' is-on' : '') + '" data-taxkm="' + k + '">' + k + ' km</button>';
    }).join('');
    var nightOn = !!state.taxiNight;
    var checks = (T.checks || []).map(function (s, i) {
      return '<li><span class="taxi-chk-n" aria-hidden="true">' + (i + 1) + '</span><span>' + esc(s) + '</span></li>';
    }).join('');
    var rep = [['120', T.report120], ['1330', T.report1330], ['112', T.report112]].map(function (x) {
      return '<li class="taxi-rep-row"><a class="taxi-rep-tel" href="tel:' + x[0] + '">' + x[0] + '</a><span class="taxi-rep-t">' + esc(x[1]) + '</span></li>';
    }).join('');
    var pickTitle = pick === 'from' ? T.pickFromTitle : T.pickToTitle;
    var toShown = toId === 'custom' ? ('📍 ' + state.taxiKm + ' km') : taxiPointName(toId);
    var standKey = TAXI_AIRPORTS[fromId] ? fromId : (TAXI_AIRPORTS[toId] ? toId : '');
    var standSide = (standKey && standKey === fromId) ? 'from' : 'to';
    var standCard = '';
    if (standKey) {
      standCard = '<div class="card taxi-card" id="taxiStandCard" data-air="' + esc(standKey) + '" data-side="' + esc(standSide) + '">' +
        '<h3 class="taxi-h3">📍 ' + esc(standSide === 'from' ? T.standFrom : T.standTo) + '</h3>' +
        '<p class="taxi-stand-air">✈️ ' + esc((T.airLong || {})[standKey] || '') + '</p>' +
        '<ul class="taxi-stands" id="taxiStands">' + taxiStandRows(standKey, T) + '</ul>' +
        '<p class="taxi-fine">' + esc(T.standNote) + '</p>' +
        (TAXI_AIRPORTS[toId] ? '<div class="banner taxi-depart" role="note" id="taxiDepart"><span class="bmark" aria-hidden="true">✈</span><span><b>' + esc(T.toAirTitle) + '</b><br>' + esc(T.departNote) + '</span></div>' : '') +
        '</div>';
    }
    return '<section class="sec taxi" id="sec-taxi" aria-labelledby="taxiTitle">' +
      '<div class="sec-head"><h2 id="taxiTitle">' + esc(T.title) + '</h2><p>' + esc(T.sub) + '</p></div>' +
      renderTaxiHub() +
      '<div class="banner taxi-warn" role="note"><span class="bmark" aria-hidden="true">!</span><span>' + esc(T.warn) + '</span></div>' +
      '<div class="card taxi-card">' +
        '<h3 class="taxi-h3">🧭 ' + esc(T.routeTitle) + '</h3>' +
        '<div class="taxi-routebox" data-from="' + esc(fromId) + '" data-to="' + esc(toId) + '" data-pick="' + pick + '">' +
          '<button type="button" class="taxi-end' + (pick === 'from' ? ' is-active' : '') + '" data-taxpick="from" aria-pressed="' + (pick === 'from') + '">' +
            '<span class="taxi-end-k">' + esc(T.fromLbl) + '</span>' +
            '<span class="taxi-end-v" id="taxiFromName">' + esc(taxiPointName(fromId)) + '</span></button>' +
          '<button type="button" class="taxi-swap" id="taxiSwap" data-act="taxi-swap" aria-label="' + esc(T.swapAria) + '" title="' + esc(T.swapAria) + '"><span class="taxi-swap-i" aria-hidden="true">⇄</span><span class="taxi-swap-t">' + esc(T.swap) + '</span></button>' +
          '<button type="button" class="taxi-end' + (pick === 'to' ? ' is-active' : '') + '" data-taxpick="to" aria-pressed="' + (pick === 'to') + '">' +
            '<span class="taxi-end-k">' + esc(T.toLbl) + '</span>' +
            '<span class="taxi-end-v" id="taxiToName">' + esc(toShown) + '</span></button>' +
        '</div>' +
        '<div class="taxi-pick" id="taxiPick" data-pick="' + pick + '">' +
          '<h4 class="taxi-pick-t">' + esc(pickTitle) + '</h4>' +
          '<p class="taxi-fine">' + esc(pick === 'from' ? T.pickFromHint : T.pickToHint) + '</p>' +
          '<p class="taxi-pick-k">✈️ ' + esc(T.airQuick) + '</p>' +
          '<div class="taxi-airs" role="group" aria-label="' + esc(T.airQuick) + '">' + airBtns + '</div>' +
          '<div class="taxi-search"><input type="search" id="taxiSearch" class="taxi-search-in" autocomplete="off" spellcheck="false" enterkeyhint="search" placeholder="' + esc(T.pickPh) + '" aria-label="' + esc(pickTitle) + '"></div>' +
          '<div class="taxi-suggest" id="taxiSuggest" role="group" aria-live="polite" hidden></div>' +
          '<div class="taxi-dests" id="taxiDests" role="group" aria-label="' + esc(pickTitle) + '">' + top + '</div>' +
          (rest ? '<details class="taxi-all"><summary>' + esc(fmt(T.allPlaces, { n: placeIds.length })) + '</summary><div class="taxi-dests">' + rest + '</div></details>' : '') +
          (pick === 'to' ? '<div class="taxi-km-row">' +
            '<label class="taxi-km-lbl" for="taxiKmInput">📏 ' + esc(T.kmTitle) + '</label>' +
            '<div class="taxi-km-box"><input type="text" inputmode="decimal" id="taxiKmInput" class="taxi-km-in" autocomplete="off" placeholder="' + esc(T.kmPh) + '" aria-label="' + esc(T.kmTitle) + '"><button type="button" class="taxi-km-btn" data-act="taxi-km-go">' + esc(T.kmBtn) + '</button></div>' +
            '<div class="taxi-km-chips" role="group" aria-label="' + esc(T.kmChip) + '">' + kmChips + '</div>' +
            '<p class="taxi-fine">' + esc(T.kmNote) + '</p></div>' : '') +
        '</div>' +
        '<div class="taxi-night">' +
          '<span class="taxi-night-lbl">🌙 ' + esc(T.nightLabel) + '</span>' +
          '<div class="taxi-night-seg" role="group" aria-label="' + esc(T.nightLabel) + '">' +
            '<button type="button" class="taxi-night-btn' + (!nightOn ? ' is-on' : '') + '" data-taxnight="0" aria-pressed="' + (!nightOn) + '">' + esc(T.dayBtn) + '</button>' +
            '<button type="button" class="taxi-night-btn' + (nightOn ? ' is-on' : '') + '" data-taxnight="1" aria-pressed="' + nightOn + '">' + esc(T.nightBtn) + '</button>' +
          '</div>' +
          '<p class="taxi-fine">' + esc(T.nightNote) + '</p>' +
        '</div>' +
        '<div class="taxi-result" id="taxiResult" aria-live="polite">' + taxiResultHtml(fromId, toId) + '</div>' +
      '</div>' +
      standCard +
      '<div class="card taxi-card taxi-check">' +
        '<h3 class="taxi-h3">✅ ' + esc(T.checkTitle) + '</h3>' +
        '<ol class="taxi-checks">' + checks + '</ol>' +
      '</div>' +
      '<div class="card taxi-card taxi-report">' +
        '<h3 class="taxi-h3">📞 ' + esc(T.reportTitle) + '</h3>' +
        '<p class="taxi-fine">' + esc(T.reportSub) + '</p>' +
        '<ul class="taxi-reps">' + rep + '</ul>' +
        '<h3 class="taxi-h3">📱 ' + esc(T.appsTitle) + '</h3>' +
        '<p class="taxi-apps">' + esc(T.appsText) + '</p>' +
      '</div>' +
      '</section>';
  }
  function taxiAllPoints() {
    var T = taxiTx();
    var out = TAXI_AIR_ORDER.map(function (k) { return { id: k, air: true, names: [k, (T.air || {})[k] || '', (T.airLong || {})[k] || ''] }; });
    TAXI_DESTS.forEach(function (d) {
      out.push({ id: d.id, air: false, names: [d.id].concat(ORDER.map(function (l) { return d.n[l] || ''; })) });
    });
    return out;
  }
  function taxiMatch(q) {
    q = String(q || '').trim().toLowerCase();
    if (!q) return [];
    var all = taxiAllPoints(), out = [];
    for (var i = 0; i < all.length; i++) {
      if (all[i].names.join(' ').toLowerCase().indexOf(q) >= 0) out.push(all[i]);
    }
    return out;
  }
  function taxiKmFromQuery(q) {
    var m = String(q || '').trim().match(/^(\d+(?:[.,]\d+)?)\s*(?:km|킬로|キロ|公里|км)?$/i);
    if (!m) return 0;
    var n = parseFloat(m[1].replace(',', '.'));
    return (isFinite(n) && n >= 1 && n <= 200) ? n : 0;
  }
  function taxiSuggestHtml(q) {
    var T = taxiTx(), out = '';
    var km = taxiKmFromQuery(q);
    if (km && state.taxiPick !== 'from') out += '<button type="button" class="taxi-sug taxi-sug-km" data-taxkm="' + km + '">📏 ' + esc(fmt(T.kmSuggest, { n: km })) + '</button>';
    var hits = taxiMatch(q);
    hits.slice(0, 10).forEach(function (p) {
      out += '<button type="button" class="taxi-sug" data-' + (p.air ? 'taxair' : 'taxdest') + '="' + p.id + '">' + (p.air ? '✈️ ' : '📍 ') + esc(taxiPointName(p.id)) + '</button>';
    });
    if (!out) out = '<p class="taxi-nohit">' + esc(T.noHit) + '</p>';
    return out;
  }
  function taxiScrollResult() {
    setTimeout(function () {
      var el = document.getElementById('taxiResult');
      if (!el) return;
      var r = el.getBoundingClientRect();
      var vh = window.innerHeight || 800;
      if (r.top < 56 || r.bottom > vh) {
        try { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { /* ignore */ }
      }
    }, 40);
  }
  function taxiSetPick(side) {
    if (side !== 'from' && side !== 'to') side = 'to';
    if (state.taxiPick !== side) { state.taxiPick = side; render(); }
  }
  function taxiPickPlace(id) {
    if (!id || !taxiPoint(id)) return;
    if (state.taxiPick === 'from') {
      state.taxiFrom = id; state.taxiKm = null;
      if (state.taxiDest === id) state.taxiDest = null;
      state.taxiPick = 'to';
      render();
    } else {
      state.taxiDest = id; state.taxiKm = null;
      render();
      taxiScrollResult();
    }
  }
  function taxiSwapEnds() {
    var f = taxiFromId(), t = taxiToId();
    if (t === 'custom' || !taxiPoint(t)) {
      state.taxiFrom = f; state.taxiDest = taxiDefaultDest(f); state.taxiKm = null; state.taxiPick = 'from'; render(); return;
    }
    state.taxiFrom = t;
    state.taxiDest = (f === t) ? null : f;
    state.taxiKm = null;
    if (state.taxiPick === 'from') state.taxiPick = 'to';
    render();
    taxiScrollResult();
  }
  function taxiPickKm(km) {
    km = parseFloat(String(km).replace(',', '.'));
    if (!isFinite(km) || km < 1 || km > 200) return;
    state.taxiDest = 'custom'; state.taxiKm = km; state.taxiPick = 'to';
    render();
    taxiScrollResult();
  }
  document.addEventListener('input', function (e) {
    var t = e.target;
    if (!t || t.id !== 'taxiSearch') return;
    var box = document.getElementById('taxiSuggest');
    if (!box) return;
    var q = String(t.value || '').trim();
    box.innerHTML = q ? taxiSuggestHtml(q) : '';
    box.hidden = !q;
  });
  document.addEventListener('keydown', function (e) {
    var t = e.target;
    if (!t || e.key !== 'Enter') return;
    if (t.id === 'taxiSearch') {
      var q = String(t.value || '').trim();
      if (!q) return;
      e.preventDefault();
      var hits = taxiMatch(q), km = taxiKmFromQuery(q);
      if (hits.length) taxiPickPlace(hits[0].id);
      else if (km && state.taxiPick !== 'from') taxiPickKm(km);
    } else if (t.id === 'taxiKmInput') {
      var kmv = parseFloat(String(t.value || '').replace(',', '.'));
      if (isFinite(kmv) && kmv >= 1 && kmv <= 200) { e.preventDefault(); taxiPickKm(kmv); }
    }
  });
  /* ── /🚕 taxi ── */

  /* ═══════════ 🚄🚌 KTX · 고속·시외버스 출발↔도착 조회 + ⇄ 방향 전환 (OD-SWAP · 2026-12-27) ═══════════ */
  var RAIL_OD_SELECT = ['icn1', 'icn2', 'seoul', 'yongsan', 'suseo', 'gwangmyeong', 'cheonan', 'osong', 'daejeon', 'gimcheon', 'dongdaegu', 'gyeongju', 'ulsan', 'busan', 'gwangju', 'mokpo', 'iksan', 'jeonju', 'yeosu', 'gangneung'];
  var RAIL_OD_RAIL = ['seoul', 'yongsan', 'suseo', 'gwangmyeong', 'cheonan', 'osong', 'daejeon', 'gimcheon', 'dongdaegu', 'gyeongju', 'ulsan', 'busan', 'gwangju', 'mokpo', 'iksan', 'jeonju', 'yeosu', 'gangneung'];
  var RAIL_OD_PRESETS = [['seoul', 'busan'], ['suseo', 'busan'], ['seoul', 'gangneung'], ['yongsan', 'gwangju'], ['yongsan', 'yeosu'], ['icn1', 'busan']];
  var BUS_OD_ORDER = ['icn1', 'icn2', 'gyeongbu', 'central', 'dongseoul', 'busan', 'daegu', 'daejeon', 'gwangju', 'jeonju', 'gangneung', 'sokcho', 'gyeongju', 'yeosu', 'suwon', 'mokpo'];
  var BUS_OD_PRESETS = [['icn1', 'busan'], ['icn2', 'daejeon'], ['gyeongbu', 'busan'], ['central', 'gwangju'], ['dongseoul', 'sokcho'], ['icn2', 'gangneung']];

  function odT(kind) { return kind === 'bus' ? ((c().rail.bus || {}).od || {}) : ((c().rail || {}).od || {}); }
  function odWon(n) { return '₩' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function odRange(r) { return !r ? '' : (r[0] === r[1] ? odWon(r[0]) : odWon(r[0]) + ' ~ ' + odWon(r[1])); }
  function odMin(t) { var p = String(t || '0:0').split(':'); return (parseInt(p[0], 10) || 0) * 60 + (parseInt(p[1], 10) || 0); }
  function odGap(a, b, n) {
    var x = odMin(a), y = odMin(b);
    if (y <= x) y += 1440;
    if (!n || n < 2 || y <= x) return 0;
    return Math.max(1, Math.round((y - x) / (n - 1)));
  }
  function odNumStr(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  /* ---------- rail (KTX / SRT) ---------- */
  function railOdId(x) { return RAIL_OD_SELECT.indexOf(x) >= 0 ? x : null; }
  function railOdFrom() { return railOdId(state.railOdFrom) || 'seoul'; }
  function railOdTo() { return railOdId(state.railOdTo) || 'busan'; }
  function railOdIsAir(id) { return id === 'icn1' || id === 'icn2'; }
  function railStnName(id) {
    if (railOdIsAir(id)) return ((c().subway || {}).stations || {})[id === 'icn1' ? 't1' : 't2'] || id;
    return odT('rail').stn ? (odT('rail').stn[id] || id) : id;
  }
  function railOdPair(a, b) { return (D.railOd && D.railOd.pairs && D.railOd.pairs[a + '|' + b]) || null; }
  function railOdAddr(id) { return (D.railOd && D.railOd.addr && D.railOd.addr[id]) || ''; }
  function railOdVia(a, b) {
    var best = null;
    RAIL_OD_RAIL.forEach(function (h) {
      if (h === a || h === b) return;
      var p1 = railOdPair(a, h), p2 = railOdPair(h, b);
      if (!p1 || !p2) return;
      var t = p1.f + p2.f;
      if (!best || t < best.t) best = { hub: h, t: t, p1: p1, p2: p2, fare: p1.s[0] + p2.s[0] };
    });
    return best;
  }
  function railOdBookLinks() {
    var bl = (c().rail.bookingLinks || {});
    var items = [
      ['url', D.links.korail, bl.korail, ''],
      ['url', D.links.korailpass, bl.pass, ''],
      ['aff', affUrl('korailpass', 'transit_rail_od'), bl.klook, 'korailpass'],
      ['aff', affTag(D.links.klookrail, 'transit_rail_od'), bl.klookRail, 'klookrail']
    ];
    return items.map(function (b) {
      if (!b[1] || !b[2]) return '';
      return '<a class="sub-link" href="' + esc(b[1]) + '" target="_blank" rel="' + (b[0] === 'aff' ? 'sponsored ' : '') + 'noopener noreferrer"' + (b[0] === 'aff' ? affAttrs(b[3], 'transit_rail_od') : '') + '>' + esc(b[2]) + '<span class="hub-link-ar" aria-hidden="true">↗</span></a>';
    }).join('');
  }
  function railOdViaHtml(tx, a, b) {
    var via = railOdVia(a, b);
    if (!via) return '<p class="od-miss-b">' + esc(tx.viaNone || '') + '</p>';
    return '<div class="od-via" id="railOdVia" data-hub="' + esc(via.hub) + '">' +
      '<p class="od-via-t">' + esc(tx.viaTitle) + ' · ' + esc(railStnName(via.hub)) + '</p>' +
      '<p class="od-via-leg">' + esc(fmt(tx.viaLeg, { a: railStnName(a), hub: railStnName(via.hub), b: railStnName(b), m1: durStr(via.p1.f), m2: durStr(via.p2.f) })) + '</p>' +
      '<p class="od-via-sum">' + esc(fmt(tx.viaWait, { m: durStr(via.t + 15) })) + ' · ' + esc(fmt(tx.viaFare, { fare: odNumStr(via.fare) })) + '</p>' +
      '<p class="od-via-note">' + esc(tx.viaNote) + '</p>' +
      '<div class="od-via-btns">' +
        '<button type="button" class="od-chip" data-act="rail-od-preset" data-rfrom="' + esc(a) + '" data-rto="' + esc(via.hub) + '">' + esc(railStnName(a)) + ' → ' + esc(railStnName(via.hub)) + '</button>' +
        '<button type="button" class="od-chip" data-act="rail-od-preset" data-rfrom="' + esc(via.hub) + '" data-rto="' + esc(b) + '">' + esc(railStnName(via.hub)) + ' → ' + esc(railStnName(b)) + '</button>' +
      '</div></div>';
  }
  function railOdAirLeg(tx, airId, stn, legHub, p, arexName, arexMin, fareAdd, aAir) {
    var hubNm = railStnName(legHub);
    var title = aAir ? fmt(legHub === 'seoul' ? tx.airSeoulT : tx.airGmT, { dst: railStnName(stn) })
      : (railStnName(stn) + ' → ' + hubNm + ' KTX');
    var totMin = p.f + 12 + arexMin;
    var totFare = p.s[0] + fareAdd;
    var btnLbl = legHub === 'seoul' ? tx.airSetSeoul : tx.airSetGm;
    return '<div class="od-air-leg" data-hub="' + esc(legHub) + '"><b>' + esc(title) + '</b>' +
      '<span class="od-air-legline">' + esc(durStr(p.f) + ' · ' + odRange(p.s) + ' · ' + fmt(tx.dailyFmt, { n: p.d, g: odGap(p.a, p.b, p.d) }) + ' · ' + p.a + '~' + p.b) + '</span>' +
      '<span class="od-air-total">' + esc(fmt(tx.airTotal, { arex: arexName, m: durStr(totMin), fare: odNumStr(totFare) })) + '</span>' +
      (aAir ? '<button type="button" class="od-chip" data-act="rail-od-preset" data-rfrom="' + esc(legHub) + '" data-rto="' + esc(stn) + '">' + esc(btnLbl) + '</button>' : '') +
      '</div>';
  }
  function railOdAirHtml(a, b) {
    var tx = odT('rail');
    var route = esc(railStnName(a)) + ' <span aria-hidden="true">→</span> ' + esc(railStnName(b));
    var head = '<div class="od-res-head"><span class="od-badge">✈️ → 🚄</span><b class="od-route">' + route + '</b></div>';
    var aAir = railOdIsAir(a), bAir = railOdIsAir(b);
    if (aAir && bAir) {
      return '<div class="od-res od-air" id="railOdBox" data-air="1" data-direct="0" data-same="1" data-from="' + esc(a) + '" data-to="' + esc(b) + '">' + head +
        '<p class="od-miss-b">' + esc(tx.airSame || '') + '</p></div>';
    }
    var airId = aAir ? a : b, stn = aAir ? b : a;
    var t1 = airId === 'icn1';
    var arexMin = t1 ? 43 : 51, busMin = t1 ? 50 : 70;
    var opts = '<div class="od-air-opt"><b>🚄 ' + esc(tx.arexExT) + '</b><span>' + esc(tx.arexExS) + '</span></div>' +
      '<div class="od-air-opt"><b>🚄 ' + esc(tx.arexAllT) + '</b><span>' + esc(tx.arexAllS) + '</span></div>' +
      '<div class="od-air-opt"><b>🚌 ' + esc(tx.bus6770T) + '</b><span>' + esc(tx.bus6770S) + '</span></div>';
    var legs = '';
    var pSeoul = aAir ? railOdPair('seoul', stn) : railOdPair(stn, 'seoul');
    if (pSeoul) legs += railOdAirLeg(tx, airId, stn, 'seoul', pSeoul, tx.arexExT, arexMin, 13000, aAir);
    var pGm = aAir ? railOdPair('gwangmyeong', stn) : railOdPair(stn, 'gwangmyeong');
    if (pGm) legs += railOdAirLeg(tx, airId, stn, 'gwangmyeong', pGm, tx.bus6770T, busMin, 16000, aAir);
    if (!legs) legs = '<p class="od-miss-b">' + esc(fmt(tx.airNoKtx, { stn: railStnName('seoul'), dst: railStnName(stn) })) + '</p>';
    var arexLnk = '<a class="sub-link" href="https://www.airportrailroad.com/train/express/introduce" target="_blank" rel="noopener noreferrer">' + esc(tx.airBookArex) + '<span class="hub-link-ar" aria-hidden="true">↗</span></a>' +
      '<a class="sub-link" href="' + esc(affUrl('arex', 'transit_rail_od')) + '" target="_blank" rel="sponsored noopener noreferrer"' + affAttrs('arex', 'transit_rail_od') + '>AREX · Klook<span class="hub-link-ar" aria-hidden="true">↗</span></a>';
    return '<div class="od-res od-air" id="railOdBox" data-air="1" data-direct="0" data-air-id="' + esc(airId) + '" data-stn="' + esc(stn) + '" data-from="' + esc(a) + '" data-to="' + esc(b) + '">' + head +
      '<p class="od-air-lead">' + esc(tx.airLead) + '</p>' + opts +
      '<h4 class="od-h">' + esc(tx.bookTitle) + ' · KTX</h4>' + legs +
      '<div class="od-links">' + arexLnk + '</div>' +
      '<p class="od-note">' + esc(tx.airNote) + '</p>' +
      '<p class="od-note">' + esc(tx.note) + '</p></div>';
  }
  function railOdResultHtml(a, b) {
    var tx = odT('rail');
    var route = esc(railStnName(a)) + ' <span aria-hidden="true">→</span> ' + esc(railStnName(b));
    var head = '<div class="od-res-head"><span class="od-badge">KTX · SRT</span><b class="od-route">' + route + '</b></div>';
    if (a === b) {
      return '<div class="od-res od-same" id="railOdBox" data-direct="0" data-same="1" data-from="' + esc(a) + '" data-to="' + esc(b) + '">' + head +
        '<p class="od-miss-b">' + esc(tx.same) + '</p></div>';
    }
    if (railOdIsAir(a) || railOdIsAir(b)) return railOdAirHtml(a, b);
    var rec = railOdPair(a, b);
    if (!rec) {
      var via0 = railOdVia(a, b);
      return '<div class="od-res od-miss" id="railOdBox" data-direct="0" data-via="' + esc(via0 ? via0.hub : '') + '" data-from="' + esc(a) + '" data-to="' + esc(b) + '">' + head +
        '<p class="od-miss-t">' + esc(tx.noTitle) + '</p>' +
        (via0 ? '<p class="od-miss-b">' + esc(fmt(tx.noBody, { hub: railStnName(via0.hub) })) + '</p>' : '') +
        railOdViaHtml(tx, a, b) +
        '<h4 class="od-h">' + esc(tx.bookTitle) + '</h4><div class="od-links">' + railOdBookLinks() + '</div></div>';
    }
    var gap = odGap(rec.a, rec.b, rec.d);
    var stats = cxStats([
      [durStr(rec.f), tx.durLbl, 'b', '⏱', tx.typicalLbl + ' ' + durStr(rec.m)],
      [odWon(rec.s[0]), tx.stdLbl, 'g', '💰', rec.s[1] !== rec.s[0] ? '~ ' + odWon(rec.s[1]) : ''],
      [rec.a, tx.firstLbl, 'a', '🌅'],
      [rec.b, tx.lastLbl, 'a', '🌙', rec.ln ? tx.nextDay : '']
    ]);
    var typeStr = Object.keys(rec.ty || {}).map(function (k) { return k + ' ' + rec.ty[k]; }).join(' · ');
    var subline = '<p class="od-subline">' + esc(fmt(tx.dailyFmt, { n: rec.d, g: gap })) + (typeStr ? ' · ' + esc(typeStr) : '') + '</p>';
    var frows = '<div class="od-fares">' +
      '<div class="od-frow"><span class="od-fk">' + esc(tx.stdLbl) + '</span><span class="od-fv">' + esc(odRange(rec.s)) + '</span></div>' +
      (rec.c ? '<div class="od-frow"><span class="od-fk">' + esc(tx.fcLbl) + '</span><span class="od-fv">' + esc(odRange(rec.c)) + '</span></div>' : '') +
      (rec.u ? '<div class="od-frow"><span class="od-fk">' + esc(tx.upLbl) + '</span><span class="od-fv">' + esc(odRange(rec.u)) + '</span></div>' : '') +
      '</div>';
    var slots = '';
    if (rec.sl) {
      slots = '<h4 class="od-h">' + esc(tx.slotTitle) + '</h4><ul class="od-slots">' + SLOT_KEYS.map(function (sk) {
        var v = rec.sl[sk];
        if (!v) return '';
        return '<li class="od-slot" data-slot="' + esc(sk) + '"><span class="od-slot-k">' + esc((c().rail.slotNames || {})[sk] || sk) + '</span><span class="od-slot-v">' + esc(fmt(tx.slotFmt, { n: v[0], s: v[1] })) + '</span></li>';
      }).join('') + '</ul>';
    }
    var where = '<h4 class="od-h">' + esc(tx.addrLbl) + '</h4><div class="od-where">' +
      '<div class="od-wrow"><span class="od-wk">' + esc(railStnName(a)) + '</span><span class="od-wv">' + esc(railOdAddr(a)) + '</span></div>' +
      '<div class="od-wrow"><span class="od-wk">' + esc(railStnName(b)) + '</span><span class="od-wv">' + esc(railOdAddr(b)) + '</span></div></div>';
    return '<div class="od-res" id="railOdBox" data-from="' + esc(a) + '" data-to="' + esc(b) + '" data-direct="1" data-fastest="' + rec.f + '" data-typical="' + rec.m + '" data-std-min="' + rec.s[0] + '" data-std-max="' + rec.s[1] + '" data-daily="' + rec.d + '" data-first="' + esc(rec.a) + '" data-last="' + esc(rec.b) + '">' +
      head + stats + subline + frows + slots + where +
      '<h4 class="od-h">' + esc(tx.bookTitle) + '</h4><div class="od-links">' + railOdBookLinks() + '</div>' +
      '<p class="od-note">' + esc(tx.note) + '</p></div>';
  }

  /* ---------- bus (express / intercity) ---------- */
  function busOdId(x) { return BUS_OD_ORDER.indexOf(x) >= 0 ? x : null; }
  function busOdFrom() { return busOdId(state.busOdFrom) || 'gyeongbu'; }
  function busOdTo() { return busOdId(state.busOdTo) || 'busan'; }
  function busOdName(id) { return (odT('bus').hubs || {})[id] || id; }
  function busOdWhere(id) { return (odT('bus').where || {})[id] || ''; }
  function busOdPair(a, b) { return (D.busOd && D.busOd.pairs && D.busOd.pairs[a + '|' + b]) || null; }
  function busOdVia(a, b) {
    var best = null;
    BUS_OD_ORDER.forEach(function (h) {
      if (h === a || h === b) return;
      var p1 = busOdPair(a, h), p2 = busOdPair(h, b);
      if (!p1 || !p2 || p1.mir || p2.mir) return;
      var t = p1.dur + p2.dur;
      if (!best || t < best.t) best = { hub: h, t: t, p1: p1, p2: p2, fare: p1.lo + p2.lo };
    });
    return best;
  }
  function busOdViaHtml(tx, a, b) {
    var via = busOdVia(a, b);
    if (!via) return '<p class="od-miss-b">' + esc(tx.viaNone || '') + '</p>';
    return '<div class="od-via" id="busOdVia" data-hub="' + esc(via.hub) + '">' +
      '<p class="od-via-t">' + esc(tx.viaTitle) + ' · ' + esc(busOdName(via.hub)) + '</p>' +
      '<p class="od-via-leg">' + esc(fmt(tx.viaLeg, { a: busOdName(a), hub: busOdName(via.hub), b: busOdName(b), m1: durStr(via.p1.dur), m2: durStr(via.p2.dur) })) + '</p>' +
      '<p class="od-via-sum">' + esc(fmt(tx.viaWait, { m: durStr(via.t + 30) })) + ' · ' + esc(fmt(tx.viaFare, { fare: odNumStr(via.fare) })) + '</p>' +
      '<p class="od-via-note">' + esc(tx.viaNote) + '</p>' +
      '<div class="od-via-btns">' +
        '<button type="button" class="od-chip" data-act="bus-od-preset" data-bfrom="' + esc(a) + '" data-bto="' + esc(via.hub) + '">' + esc(busOdName(a)) + ' → ' + esc(busOdName(via.hub)) + '</button>' +
        '<button type="button" class="od-chip" data-act="bus-od-preset" data-bfrom="' + esc(via.hub) + '" data-bto="' + esc(b) + '">' + esc(busOdName(via.hub)) + ' → ' + esc(busOdName(b)) + '</button>' +
      '</div></div>';
  }
  function busOdBookLinks(tx) {
    var items = [
      [D.links.kobus, tx.bookKobus],
      ['https://txbus.t-money.co.kr/main.do', tx.bookTmoney],
      ['https://www.bustago.or.kr/newweb/kr/index.do', tx.bookBustago]
    ];
    return items.map(function (b) {
      return '<a class="sub-link" href="' + esc(b[0]) + '" target="_blank" rel="noopener noreferrer">' + esc(b[1]) + '<span class="hub-link-ar" aria-hidden="true">↗</span></a>';
    }).join('');
  }
  function busOdResultHtml(a, b) {
    var tx = odT('bus');
    var route = esc(busOdName(a)) + ' <span aria-hidden="true">→</span> ' + esc(busOdName(b));
    var head = '<div class="od-res-head"><span class="od-badge">🚌</span><b class="od-route">' + route + '</b></div>';
    if (a === b) {
      return '<div class="od-res od-same" id="busOdBox" data-direct="0" data-same="1" data-from="' + esc(a) + '" data-to="' + esc(b) + '">' + head +
        '<p class="od-miss-b">' + esc(tx.same) + '</p></div>';
    }
    var rec = busOdPair(a, b);
    if (!rec) {
      var bvia0 = busOdVia(a, b);
      return '<div class="od-res od-miss" id="busOdBox" data-direct="0" data-via="' + esc(bvia0 ? bvia0.hub : '') + '" data-from="' + esc(a) + '" data-to="' + esc(b) + '">' + head +
        '<p class="od-miss-t">' + esc(tx.noTitle) + '</p>' +
        (bvia0 ? '<p class="od-miss-b">' + esc(fmt(tx.noBody, { hub: busOdName(bvia0.hub) })) + '</p>' : '') +
        busOdViaHtml(tx, a, b) +
        '<h4 class="od-h">' + esc(tx.bookTitle) + '</h4><div class="od-links">' + busOdBookLinks(tx) + '</div></div>';
    }
    var gap = odGap(rec.a, rec.b, rec.d);
    var stats = cxStats([
      [durStr(rec.dur), tx.durLbl, 'b', '⏱'],
      [odWon(rec.lo), tx.fareLbl, 'g', '💰', rec.hi > rec.lo ? '~ ' + odWon(rec.hi) : ''],
      [rec.a, tx.firstLbl, 'a', '🌅'],
      [rec.b, tx.lastLbl, 'a', '🌙', rec.ln ? tx.nextDay : '']
    ]);
    var frows;
    if (rec.gr && rec.gr.length) {
      var grades = (c().rail.bus && c().rail.bus.grades) || {};
      frows = '<div class="od-fares od-grades">' + rec.gr.map(function (g) {
        var gname = g[0] === 'nightStd' ? tx.nightStd : (grades[g[0]] || g[0]);
        return '<div class="od-frow" data-grade="' + esc(g[0]) + '"><span class="od-fk">' + esc(gname) + '</span><span class="od-fv">' + odWon(g[1]) + (g[2] ? ' <em class="od-gn">×' + esc(g[2]) + '</em>' : '') + '</span></div>';
      }).join('') + '</div>';
    } else {
      frows = '<div class="od-fares"><div class="od-frow"><span class="od-fk">' + esc(tx.fareLbl) + '</span><span class="od-fv">' + esc(fmt(tx.rangeFmt, { lo: odNumStr(rec.lo), hi: odNumStr(rec.hi) })) + '</span></div></div>' +
        '<p class="od-note">' + esc(tx.rangeNote) + '</p>';
    }
    var subline = '<p class="od-subline">' + esc(fmt(tx.dailyFmt, { n: rec.d, g: gap })) + '</p>';
    var where = '<h4 class="od-h">' + esc(tx.whereLbl) + '</h4><div class="od-where">' +
      '<div class="od-wrow"><span class="od-wk">' + esc(busOdName(a)) + '</span><span class="od-wv">' + esc(busOdWhere(a)) + '</span></div>' +
      '<div class="od-wrow"><span class="od-wk">' + esc(busOdName(b)) + '</span><span class="od-wv">' + esc(busOdWhere(b)) + '</span></div></div>';
    var extra = (rec.t1 ? '<p class="od-note od-t1note">' + esc(tx.t1Note) + '</p>' : '') + (rec.mir ? '<p class="od-note od-mirnote">' + esc(tx.mirrorNote) + '</p>' : '');
    return '<div class="od-res" id="busOdBox" data-from="' + esc(a) + '" data-to="' + esc(b) + '" data-direct="1" data-mir="' + (rec.mir ? 1 : 0) + '" data-t1="' + (rec.t1 ? 1 : 0) + '" data-dur="' + rec.dur + '" data-lo="' + rec.lo + '" data-hi="' + rec.hi + '" data-daily="' + rec.d + '" data-first="' + esc(rec.a) + '" data-last="' + esc(rec.b) + '">' +
      head + stats + subline + frows + where + extra +
      '<h4 class="od-h">' + esc(tx.bookTitle) + '</h4><div class="od-links">' + busOdBookLinks(tx) + '</div>' +
      '<p class="od-note">' + esc(tx.note) + '</p></div>';
  }

  /* ---------- picker shared ---------- */
  function odSelOpts(ids, sel, nameFn) {
    return ids.map(function (id) {
      return '<option value="' + esc(id) + '"' + (id === sel ? ' selected' : '') + '>' + esc(nameFn(id)) + '</option>';
    }).join('');
  }
  function odRouteBoxHtml(kind) {
    var ra = kind === 'rail';
    var tx = odT(kind);
    var fromId = ra ? railOdFrom() : busOdFrom(), toId = ra ? railOdTo() : busOdTo();
    var ids = ra ? RAIL_OD_SELECT : BUS_OD_ORDER;
    var nameFn = ra ? railStnName : busOdName;
    var pre = ra ? 'railOd' : 'busOd';
    return '<div class="od-routebox" id="' + pre + 'Route" data-from="' + esc(fromId) + '" data-to="' + esc(toId) + '">' +
      '<label class="od-end od-end-from"><span class="od-end-k"><i class="sub-dot-a" aria-hidden="true"></i>' + esc(tx.from) + '</span>' +
        '<select id="' + pre + 'From" class="od-sel" aria-label="' + esc(tx.from) + '">' + odSelOpts(ids, fromId, nameFn) + '</select></label>' +
      '<button type="button" class="od-swap" id="' + pre + 'Swap" data-act="' + (ra ? 'rail-od-swap' : 'bus-od-swap') + '" aria-label="' + esc(tx.swap) + '" title="' + esc(tx.swap) + '"><span class="od-swap-i" aria-hidden="true">⇄</span><span class="od-swap-t">' + esc(tx.swapTxt) + '</span></button>' +
      '<label class="od-end od-end-to"><span class="od-end-k"><i class="sub-dot-b" aria-hidden="true"></i>' + esc(tx.to) + '</span>' +
        '<select id="' + pre + 'To" class="od-sel" aria-label="' + esc(tx.to) + '">' + odSelOpts(ids, toId, nameFn) + '</select></label>' +
      '</div>';
  }
  function odPresetsHtml(kind) {
    var ra = kind === 'rail';
    var tx = odT(kind);
    var list = ra ? RAIL_OD_PRESETS : BUS_OD_PRESETS;
    var fromId = ra ? railOdFrom() : busOdFrom(), toId = ra ? railOdTo() : busOdTo();
    var nameFn = ra ? railStnName : busOdName;
    var pre = ra ? 'r' : 'b';
    return '<div class="od-presets" role="group" aria-label="' + esc(tx.presets) + '"><span class="od-presets-lbl">' + esc(tx.presets) + '</span>' +
      list.map(function (p) {
        var on = p[0] === fromId && p[1] === toId;
        return '<button type="button" class="od-chip od-preset' + (on ? ' on' : '') + '" data-act="' + (ra ? 'rail-od-preset' : 'bus-od-preset') + '" data-' + pre + 'from="' + esc(p[0]) + '" data-' + pre + 'to="' + esc(p[1]) + '" aria-pressed="' + on + '">' + esc(nameFn(p[0])) + ' <span aria-hidden="true">→</span> ' + esc(nameFn(p[1])) + '</button>';
      }).join('') + '</div>';
  }
  function railOdHtml() {
    var tx = odT('rail');
    return '<div class="card od-card" id="railOd">' +
      '<div class="od-head"><div class="od-titles"><h3 class="od-title">' + esc(tx.title) + '</h3><p class="od-sub">' + esc(tx.sub) + '</p></div></div>' +
      odRouteBoxHtml('rail') + odPresetsHtml('rail') +
      '<div class="od-result" id="railOdResult" aria-live="polite">' + railOdResultHtml(railOdFrom(), railOdTo()) + '</div>' +
      '</div>';
  }
  function busOdHtml() {
    var tx = odT('bus');
    return '<div class="card od-card" id="busOd">' +
      '<div class="od-head"><div class="od-titles"><h3 class="od-title">' + esc(tx.title) + '</h3><p class="od-sub">' + esc(tx.sub) + '</p></div></div>' +
      odRouteBoxHtml('bus') + odPresetsHtml('bus') +
      '<div class="od-result" id="busOdResult" aria-live="polite">' + busOdResultHtml(busOdFrom(), busOdTo()) + '</div>' +
      '</div>';
  }
  function odEnsureVisible(id) {
    setTimeout(function () {
      var el = document.getElementById(id);
      if (!el) return;
      var r = el.getBoundingClientRect();
      var vh = window.innerHeight || 800;
      if (r.top < 8 || r.top > vh * 0.6) {
        try { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { /* ignore */ }
      }
    }, 40);
  }
  function odOnChange(kind, side, val) {
    var ra = kind === 'rail';
    var f = ra ? railOdFrom() : busOdFrom(), t = ra ? railOdTo() : busOdTo();
    if (side === 'from') { if (val === t) t = f; f = val; } else { if (val === f) f = t; t = val; }
    if (ra) { state.railOdFrom = f; state.railOdTo = t; } else { state.busOdFrom = f; state.busOdTo = t; }
    render();
    odEnsureVisible(ra ? 'railOd' : 'busOd');
  }
  function bindOd() {
    [['railOdFrom', 'rail', 'from'], ['railOdTo', 'rail', 'to'], ['busOdFrom', 'bus', 'from'], ['busOdTo', 'bus', 'to']].forEach(function (x) {
      var el = document.getElementById(x[0]);
      if (!el) return;
      el.addEventListener('change', function () { odOnChange(x[1], x[2], el.value); });
    });
  }
  /* ── /🚄🚌 OD-SWAP ── */

  /* 🎪 festival fold: keep the open state when a filter chip re-renders the pane */
  (function () {
    var host = document.getElementById('app');
    if (host) host.addEventListener('toggle', function (e) {
      if (e.target && e.target.id === 'festFold') state.festOpen = !!e.target.open;
    }, true);
  })();

  /* ══ 📍 내 위치 주변 (GEO-START 2026-12-31) ═════════════════════════════════ */
  var GEO_TEXT = {"ko":{"btn":"내 위치 주변","btnAria":"내 위치 주변 — 가까운 곳을 거리순으로 보기","quick":"네이버 지도","quickAria":"네이버 지도에서 내 주변 찾기","title":"📍 내 위치 주변","loading":"현재 위치를 찾는 중…","count":"가까운 순 {n}곳","more":"가까운 순 상위 {n}곳만 보여요 (전체 {total}곳)","naverBtn":"네이버 지도에서 내 주변 '{q}' 찾기","googleBtn":"Google Maps에서 내 주변 '{q}' 찾기","go":"길찾기","me":"내 위치","errDenied":"위치 권한이 꺼져 있어 현재 위치를 알 수 없어요. 검색 버튼(🔍)에서 지역이나 이름으로 찾아보세요.","errFailed":"현재 위치를 가져오지 못했어요. 다시 시도하거나 검색 버튼(🔍)에서 찾아보세요.","errNoGeo":"이 기기에서는 위치 기능을 사용할 수 없어요. 검색 버튼(🔍)에서 찾아보세요.","retry":"다시 시도","close":"닫기","note":"위치 정보는 이 기기에서 거리 계산에만 쓰이고 저장되지 않아요.","distAria":"내 위치에서부터 거리","m":"약 {d} m","km":"약 {d} km","empty":"좌표가 있는 장소가 없어요.","kw":"관광 명소","types":{"airport":"공항","hub":"서울 거점·명소","jeju":"제주 명소","kto":"외국인 인기 명소","onsen":"온천","stay":"숙소","fest":"축제·행사","submarine":"제주 잠수함"}},"en":{"btn":"Nearby","btnAria":"Nearby — places closest to you, sorted by distance","quick":"Naver Map","quickAria":"Open Naver Map around me","title":"📍 Nearby","loading":"Finding your location…","count":"{n} places, nearest first","more":"Showing the nearest {n} of {total}","naverBtn":"Search '{q}' nearby on Naver Map","googleBtn":"Search '{q}' nearby on Google Maps","go":"Directions","me":"My location","errDenied":"Location permission is off, so your position is unavailable. Tap the search button (🔍) to find places by area or name.","errFailed":"Couldn't get your location. Try again or tap the search button (🔍).","errNoGeo":"Location isn't available on this device. Use the search button (🔍).","retry":"Try again","close":"Close","note":"Your location is used only on this device to calculate distances and is not saved.","distAria":"Distance from you","m":"{d} m","km":"{d} km","empty":"No places with coordinates.","kw":"attractions","types":{"airport":"Airport","hub":"Seoul area & sight","jeju":"Jeju spot","kto":"Popular attraction","onsen":"Hot spring","stay":"Stay","fest":"Festival","submarine":"Jeju submarine"}},"ja":{"btn":"現在地の周辺","btnAria":"現在地の周辺 — 近い順に表示","quick":"NAVERマップ","quickAria":"NAVERマップで現在地の周辺を開く","title":"📍 現在地の周辺","loading":"現在地を確認中…","count":"近い順 {n}か所","more":"近い順に上位{n}か所のみ表示（全{total}か所）","naverBtn":"NAVERマップで近くの「{q}」を探す","googleBtn":"Googleマップで近くの「{q}」を探す","go":"経路","me":"現在地","errDenied":"位置情報の許可がないため現在地を取得できません。検索ボタン（🔍）から地域名や名前で探してください。","errFailed":"現在地を取得できませんでした。再試行するか、検索ボタン（🔍）から探してください。","errNoGeo":"この端末では位置情報を利用できません。検索ボタン（🔍）から探してください。","retry":"再試行","close":"閉じる","note":"位置情報はこの端末での距離計算にのみ使われ、保存されません。","distAria":"現在地からの距離","m":"約 {d} m","km":"約 {d} km","empty":"座標のある場所がありません。","kw":"観光スポット","types":{"airport":"空港","hub":"ソウル拠点・名所","jeju":"済州の名所","kto":"外国人に人気の名所","onsen":"温泉","stay":"宿泊","fest":"祭り・イベント","submarine":"済州潜水艦"}},"zh":{"btn":"附近","btnAria":"附近 — 按距离显示离你最近的地点","quick":"Naver地图","quickAria":"在Naver地图打开我附近","title":"📍 附近","loading":"正在获取当前位置…","count":"按距离由近到远 {n}处","more":"只显示最近的{n}处（共{total}处）","naverBtn":"在Naver地图搜索我附近的“{q}”","googleBtn":"在Google地图搜索我附近的“{q}”","go":"路线","me":"当前位置","errDenied":"未开启位置权限，无法获取当前位置。请点搜索按钮（🔍）按地区或名称查找。","errFailed":"无法获取当前位置。请重试或点搜索按钮（🔍）。","errNoGeo":"此设备无法使用定位功能。请使用搜索按钮（🔍）。","retry":"重试","close":"关闭","note":"位置信息仅在本机用于计算距离，不会保存。","distAria":"距我的距离","m":"约 {d} m","km":"约 {d} km","empty":"暂无带坐标的地点。","kw":"景点","types":{"airport":"机场","hub":"首尔据点·名胜","jeju":"济州景点","kto":"外国人热门名胜","onsen":"温泉","stay":"住宿","fest":"庆典·活动","submarine":"济州潜水艇"}},"fr":{"btn":"À proximité","btnAria":"À proximité — les lieux les plus proches, par distance","quick":"Naver Map","quickAria":"Ouvrir Naver Map autour de moi","title":"📍 À proximité","loading":"Recherche de votre position…","count":"{n} lieux, du plus proche au plus loin","more":"Les {n} lieux les plus proches sur {total}","naverBtn":"Chercher « {q} » à proximité sur Naver Map","googleBtn":"Chercher « {q} » à proximité sur Google Maps","go":"Itinéraire","me":"Ma position","errDenied":"L'autorisation de localisation est désactivée. Utilisez le bouton de recherche (🔍) par région ou par nom.","errFailed":"Impossible d'obtenir votre position. Réessayez ou utilisez le bouton de recherche (🔍).","errNoGeo":"La localisation n'est pas disponible sur cet appareil. Utilisez le bouton de recherche (🔍).","retry":"Réessayer","close":"Fermer","note":"Votre position sert uniquement à calculer les distances sur cet appareil et n'est pas enregistrée.","distAria":"Distance depuis votre position","m":"≈ {d} m","km":"≈ {d} km","empty":"Aucun lieu avec coordonnées.","kw":"à visiter","types":{"airport":"Aéroport","hub":"Quartier · site de Séoul","jeju":"Site de Jeju","kto":"Attraction populaire","onsen":"Source thermale","stay":"Hébergement","fest":"Festival","submarine":"Sous-marin de Jeju"}},"th":{"btn":"ใกล้ฉัน","btnAria":"ใกล้ฉัน — สถานที่ใกล้คุณ เรียงตามระยะทาง","quick":"Naver Map","quickAria":"เปิด Naver Map รอบตัวฉัน","title":"📍 ใกล้ฉัน","loading":"กำลังค้นหาตำแหน่งของคุณ…","count":"เรียงตามระยะใกล้สุด {n} แห่ง","more":"แสดง {n} แห่งที่ใกล้ที่สุดจากทั้งหมด {total} แห่ง","naverBtn":"ค้นหา '{q}' ใกล้ฉันบน Naver Map","googleBtn":"ค้นหา '{q}' ใกล้ฉันบน Google Maps","go":"เส้นทาง","me":"ตำแหน่งของฉัน","errDenied":"ปิดสิทธิ์ตำแหน่งอยู่ จึงไม่ทราบตำแหน่งของคุณ — ลองค้นหาด้วยชื่อพื้นที่หรือชื่อสถานที่ผ่านปุ่มค้นหา (🔍)","errFailed":"ไม่สามารถหาตำแหน่งของคุณได้ ลองอีกครั้งหรือใช้ปุ่มค้นหา (🔍)","errNoGeo":"อุปกรณ์นี้ใช้ตำแหน่งไม่ได้ — ใช้ปุ่มค้นหา (🔍) แทน","retry":"ลองอีกครั้ง","close":"ปิด","note":"ตำแหน่งใช้เพียงคำนวณระยะทางในอุปกรณ์นี้ และไม่ถูกบันทึก","distAria":"ระยะทางจากคุณ","m":"≈ {d} ม.","km":"≈ {d} กม.","empty":"ไม่มีสถานที่ที่มีพิกัด","kw":"ที่เที่ยว","types":{"airport":"สนามบิน","hub":"ย่านและที่เที่ยวโซล","jeju":"ที่เที่ยวเชจู","kto":"ที่เที่ยวยอดนิยม","onsen":"บ่อน้ำร้อน","stay":"ที่พัก","fest":"เทศกาล","submarine":"เรือดำน้ำเชจู"}},"vi":{"btn":"Gần tôi","btnAria":"Gần tôi — địa điểm gần bạn, sắp theo khoảng cách","quick":"Naver Map","quickAria":"Mở Naver Map quanh tôi","title":"📍 Gần tôi","loading":"Đang tìm vị trí của bạn…","count":"{n} địa điểm gần nhất","more":"Hiển thị {n} địa điểm gần nhất trong tổng số {total}","naverBtn":"Tìm '{q}' gần tôi trên Naver Map","googleBtn":"Tìm '{q}' gần tôi trên Google Maps","go":"Chỉ đường","me":"Vị trí của tôi","errDenied":"Quyền vị trí đang tắt nên không xác định được vị trí của bạn. Hãy tìm theo khu vực hoặc tên bằng nút tìm kiếm (🔍).","errFailed":"Không lấy được vị trí của bạn. Hãy thử lại hoặc dùng nút tìm kiếm (🔍).","errNoGeo":"Thiết bị này không dùng được vị trí. Hãy dùng nút tìm kiếm (🔍).","retry":"Thử lại","close":"Đóng","note":"Vị trí chỉ dùng trong thiết bị này để tính khoảng cách và không được lưu.","distAria":"Khoảng cách từ bạn","m":"≈ {d} m","km":"≈ {d} km","empty":"Không có địa điểm có tọa độ.","kw":"điểm tham quan","types":{"airport":"Sân bay","hub":"Khu vực · điểm đến Seoul","jeju":"Điểm đến Jeju","kto":"Điểm tham quan nổi tiếng","onsen":"Suối nước nóng","stay":"Lưu trú","fest":"Lễ hội","submarine":"Tàu ngầm Jeju"}},"de":{"btn":"In der Nähe","btnAria":"In der Nähe — Orte nach Entfernung sortiert","quick":"Naver Map","quickAria":"Naver Map rund um meinen Standort öffnen","title":"📍 In der Nähe","loading":"Standort wird gesucht…","count":"{n} Orte, nächste zuerst","more":"Die nächsten {n} von {total} Orten","naverBtn":"'{q}' in meiner Nähe auf Naver Map suchen","googleBtn":"'{q}' in meiner Nähe auf Google Maps suchen","go":"Route","me":"Mein Standort","errDenied":"Der Standortzugriff ist aus, daher ist Ihr Standort unbekannt. Nutzen Sie die Suche (🔍) nach Region oder Name.","errFailed":"Ihr Standort konnte nicht ermittelt werden. Erneut versuchen oder die Suche (🔍) nutzen.","errNoGeo":"Die Ortung ist auf diesem Gerät nicht verfügbar. Nutzen Sie die Suche (🔍).","retry":"Erneut versuchen","close":"Schließen","note":"Ihr Standort wird nur auf diesem Gerät zur Abstandsberechnung genutzt und nicht gespeichert.","distAria":"Entfernung von Ihnen","m":"≈ {d} m","km":"≈ {d} km","empty":"Keine Orte mit Koordinaten.","kw":"Sehenswürdigkeiten","types":{"airport":"Flughafen","hub":"Seoul-Viertel · Sehenswürdigkeit","jeju":"Jeju-Ziel","kto":"Beliebte Attraktion","onsen":"Thermalbad","stay":"Unterkunft","fest":"Festival","submarine":"Jeju-U-Boot"}},"it":{"btn":"Nelle vicinanze","btnAria":"Nelle vicinanze — luoghi più vicini, per distanza","quick":"Naver Map","quickAria":"Apri Naver Map intorno a me","title":"📍 Nelle vicinanze","loading":"Ricerca della posizione…","count":"{n} luoghi, dal più vicino","more":"I {n} luoghi più vicini su {total}","naverBtn":"Cerca '{q}' vicino a me su Naver Map","googleBtn":"Cerca '{q}' vicino a me su Google Maps","go":"Indicazioni","me":"La mia posizione","errDenied":"Il permesso posizione è disattivato, quindi la posizione non è disponibile. Cerca per zona o nome con il pulsante di ricerca (🔍).","errFailed":"Impossibile ottenere la posizione. Riprova o usa il pulsante di ricerca (🔍).","errNoGeo":"La geolocalizzazione non è disponibile su questo dispositivo. Usa il pulsante di ricerca (🔍).","retry":"Riprova","close":"Chiudi","note":"La posizione serve solo su questo dispositivo per calcolare le distanze e non viene salvata.","distAria":"Distanza da te","m":"≈ {d} m","km":"≈ {d} km","empty":"Nessun luogo con coordinate.","kw":"attrazioni","types":{"airport":"Aeroporto","hub":"Zona · attrazione di Seul","jeju":"Meta di Jeju","kto":"Attrazione popolare","onsen":"Terme","stay":"Alloggio","fest":"Festival","submarine":"Sottomarino di Jeju"}},"ru":{"btn":"Рядом","btnAria":"Рядом — места ближе всего к вам, по расстоянию","quick":"Naver Map","quickAria":"Открыть Naver Map вокруг меня","title":"📍 Рядом","loading":"Определяем ваше местоположение…","count":"{n} мест, ближайшие сначала","more":"Показаны {n} ближайших из {total}","naverBtn":"Найти «{q}» рядом со мной на Naver Map","googleBtn":"Найти «{q}» рядом со мной на Google Maps","go":"Маршрут","me":"Моё местоположение","errDenied":"Доступ к геолокации отключён, поэтому местоположение неизвестно. Ищите по региону или названию через кнопку поиска (🔍).","errFailed":"Не удалось определить местоположение. Попробуйте снова или используйте поиск (🔍).","errNoGeo":"Геолокация недоступна на этом устройстве. Используйте поиск (🔍).","retry":"Повторить","close":"Закрыть","note":"Местоположение используется только на этом устройстве для расчёта расстояний и не сохраняется.","distAria":"Расстояние от вас","m":"≈ {d} м","km":"≈ {d} км","empty":"Нет мест с координатами.","kw":"достопримечательности","types":{"airport":"Аэропорт","hub":"Район · место Сеула","jeju":"Место на Чеджу","kto":"Популярная достопримечательность","onsen":"Горячий источник","stay":"Проживание","fest":"Фестиваль","submarine":"Подлодка Чеджу"}}};
  var GEO_COORD = {"icn1":[37.458666,126.441968],"icn2":[37.468888,126.433359],"gmp":[37.565538,126.801328],"cju":[33.507077,126.493431],"pus":[35.172869,128.947178],"cjj":[36.721968,127.495884],"yny":[38.058812,128.662958],"myeongdong":[37.560989,126.986187],"itaewon":[37.534542,126.994596],"jongno":[37.570436,126.992148],"seoul":[37.555946,126.972317],"suseo":[37.487468,127.101325],"gyeongbokgung":[37.579617,126.977041],"b63":[37.519833,126.940072],"seoulsky":[37.512529,127.102305],"lotteworld":[37.511116,127.098167],"namsan":[37.551169,126.988227],"hangang":[37.526711,126.934711],"seongsan":[33.458056,126.9425],"udo":[33.506449,126.952985],"hallasan":[33.361667,126.529167],"saryeoni":[33.427302,126.661659],"hyeopjae":[33.394295,126.239881],"jungmun":[33.245197,126.411186],"dongmun":[33.511513,126.526256],"seopjikoji":[33.42421,126.931111],"changdeokgung":[37.579431,126.991043],"deoksugung":[37.565886,126.974902],"museum":[37.523851,126.98047],"gwangjang":[37.570039,126.999604],"ddp":[37.566526,127.009224],"hongdae":[37.554502,126.922654],"nami":[37.791712,127.525521],"everland":[37.29391,127.202566],"bulguksa":[35.78988,129.331891],"gyeongju":[35.838128,129.210821],"haeundae":[35.158698,129.160384],"gamcheon":[35.097394,129.010592],"suwon":[37.281882,127.014394],"jeonju":[35.817538,127.152042],"incheon":[37.475589,126.617885],"jeongbang":[33.244857,126.571579],"herbisland":[37.965385,127.131668],"artvalley":[37.929117,127.234882],"seoul-lantern":[37.569074,126.977592],"seoul-light":[37.572389,126.976912],"seoul-bell":[37.56976,126.98366],"pocheon":[38.073479,127.412042],"gapyeong":[37.743968,127.352486],"hwacheon":[38.108729,127.711594],"pyeongchang":[37.633122,128.55699],"hongcheon":[37.688259,127.887062],"taebaek":[37.098904,128.916322],"jecheon":[37.135835,128.208398],"cheongyang":[36.409897,126.913869],"hampyeong":[35.055588,126.522331],"yeosu":[34.593801,127.80298],"yeongyang":[36.651075,129.118873],"icn":[37.458666,126.441968]};
  var GEO_PRIMARY = 'naver';
  var GEO_MAX = 20;
  var geoPos = null, geoBusy = false, geoErrType = '', geoCacheKey = '', geoCacheMap = null, geoApprox = false, geoIpRun = false;
/* ══ 🌍 GEO2 core (2027-01-01) — 고신뢰 GPS → Wi-Fi/기지국 폴백 → IP 대략 위치 → 3km(차로 5~10분) 반경 ══ */
var GEO2_TEXT = {
  ko: { nearH: "📍 내 주변 (3km 이내 · 차로 5~10분)", none3: "📍 반경 3km (차로 5~10분) 안에 등록된 곳이 없어요.", nearest: "가장 가까운 등록지: {name} ({km})", mapNowN: "🧭 지금 내 위치 주변 네이버 지도에서 바로 찾기", mapNowG: "🗺️ 지금 내 위치 주변 Google Maps에서 바로 찾기", outside: "3km 밖 · 다른 지역 (거리순)", outsideN: "3km 밖 · 다른 지역 (가장 가까운 등록지: {name} {km})", approxBadge: "🌐 대략 위치(IP)", approxNote: "IP 기반 대략 위치(도시 수준)로 찾았어요. 위치 권한을 허용하면 더 정확해져요 (Chrome 주소창 왼쪽 아이콘 → 위치 허용, 앱은 설정 → 권한).", approxToast: "🌐 IP 기반 대략 위치로 거리를 계산했어요.", ipBtn: "🌐 IP로 대략 위치 찾기", ipBusy: "IP로 대략 위치를 찾는 중…", errDenied: "위치 권한이 꺼져 있어요. Chrome 주소창 왼쪽 아이콘 → 위치 허용, 앱은 설정 → 앱 → 권한 → 위치에서 허용해 주세요.", errFailed: "위치를 찾지 못했어요. Wi-Fi·기지국 위치로도 실패했어요. 실내·지하라면 창가로 이동하거나 기기 위치(GPS)가 켜져 있는지 확인해 주세요.", errNoGeo: "이 화면(인앱 브라우저)에서는 위치 기능을 쓸 수 없어요. Chrome 등 브라우저로 열거나 아래 지도 버튼을 눌러 주세요.", retry: "다시 시도", close: "닫기", etaWalk: "도보 약 {n}분", etaCar: "차로 약 {n}분", geoNote: "위치 정보는 이 기기에서 거리 계산에만 쓰이고 서버로 보내지 않아요. 최근 위치는 30분 동안만 이 기기에 임시 저장돼요.", etaNote: "이동시간은 직선거리 기준 어림치예요.", quickAria: "내 주변 빠른 검색" },
  en: { nearH: "📍 Near me (within 3 km · 5–10 min by car)", none3: "📍 No listed place within 3 km (about 5–10 min by car).", nearest: "Nearest listed place: {name} ({km})", mapNowN: "🧭 Find places around me now on Naver Map", mapNowG: "🗺️ Find places around me now on Google Maps", outside: "Beyond 3 km · other areas (by distance)", outsideN: "Beyond 3 km · other areas (nearest: {name} {km})", approxBadge: "🌐 Approx. location (IP)", approxNote: "Found an approximate (city-level) location by IP. Allow location permission for better accuracy (Chrome: icon left of the address bar → Allow location; app: Settings → Permissions).", approxToast: "🌐 Distances calculated from an approximate IP location.", ipBtn: "🌐 Find approx. location by IP", ipBusy: "Finding approximate location by IP…", errDenied: "Location permission is off. Allow it in Chrome (icon left of the address bar → Location) or in the app (Settings → Apps → Permissions → Location).", errFailed: "Couldn't get your location, even with Wi-Fi/cell positioning. Indoors or underground, move near a window or check that device location (GPS) is on.", errNoGeo: "This in-app browser can't use location. Open it in Chrome or tap the map button below.", retry: "Try again", close: "Close", etaWalk: "about {n} min walk", etaCar: "about {n} min drive", geoNote: "Your location is used only on this device to calculate distances and is never sent to a server. The last location is cached on this device for 30 minutes.", etaNote: "Travel time is a rough estimate from straight-line distance.", quickAria: "Quick search around me" },
  ja: { nearH: "📍 現在地周辺（3km以内・車で5〜10分）", none3: "📍 半径3km（車で約5〜10分）以内に登録された場所がありません。", nearest: "最も近い登録地：{name}（{km}）", mapNowN: "🧭 今すぐ現在地周辺をNAVERマップで探す", mapNowG: "🗺️ 今すぐ現在地周辺をGoogleマップで探す", outside: "3km圏外・他の地域（近い順）", outsideN: "3km圏外・他の地域（最も近い登録地：{name} {km}）", approxBadge: "🌐 おおよその位置（IP）", approxNote: "IPによるおおよその位置（都市レベル）で検索しました。位置情報を許可するとより正確になります（Chrome：アドレスバー左のアイコン→位置情報を許可、アプリ：設定→権限）。", approxToast: "🌐 IPのおおよその位置で距離を計算しました。", ipBtn: "🌐 IPでおおよその位置を探す", ipBusy: "IPでおおよその位置を検索中…", errDenied: "位置情報の許可がオフです。Chromeはアドレスバー左のアイコン→位置情報を許可、アプリは設定→アプリ→権限→位置情報で許可してください。", errFailed: "現在地を取得できませんでした。Wi-Fi・基地局の位置でも失敗しました。屋内・地下では窓際に移動するか、端末の位置情報（GPS）がオンか確認してください。", errNoGeo: "このアプリ内ブラウザでは位置情報を使えません。Chromeなどで開くか、下の地図ボタンを押してください。", retry: "再試行", close: "閉じる", etaWalk: "徒歩約{n}分", etaCar: "車で約{n}分", geoNote: "位置情報はこの端末での距離計算にのみ使われ、サーバーには送信されません。直近の位置は30分間だけこの端末に一時保存されます。", etaNote: "移動時間は直線距離からの目安です。", quickAria: "現在地周辺のクイック検索" },
  zh: { nearH: "📍 我附近（3公里内 · 车程约5~10分钟）", none3: "📍 半径3公里（车程约5~10分钟）内没有登记的地点。", nearest: "最近的登记地点：{name}（{km}）", mapNowN: "🧭 立即在Naver地图上查找我附近", mapNowG: "🗺️ 立即在Google地图上查找我附近", outside: "3公里外 · 其他地区（按距离）", outsideN: "3公里外 · 其他地区（最近：{name} {km}）", approxBadge: "🌐 大致位置（IP）", approxNote: "已按IP大致位置（城市级）找到。允许位置权限会更准确（Chrome：地址栏左侧图标→允许位置；应用：设置→权限）。", approxToast: "🌐 已按IP大致位置计算距离。", ipBtn: "🌐 用IP查找大致位置", ipBusy: "正在用IP查找大致位置…", errDenied: "位置权限已关闭。请在Chrome地址栏左侧图标→位置中允许，或在应用设置→应用→权限→位置中允许。", errFailed: "无法获取位置，Wi-Fi/基站定位也失败了。在室内或地下请靠近窗户，或检查设备位置（GPS）是否开启。", errNoGeo: "此应用内浏览器无法使用定位。请用Chrome等浏览器打开，或点下方地图按钮。", retry: "重试", close: "关闭", etaWalk: "步行约{n}分钟", etaCar: "车程约{n}分钟", geoNote: "位置信息仅在本机用于计算距离，不会发送到服务器。最近位置仅在本机临时保存30分钟。", etaNote: "移动时间为按直线距离的估算值。", quickAria: "我附近快速搜索" },
  fr: { nearH: "📍 À proximité (≤ 3 km · 5–10 min en voiture)", none3: "📍 Aucun lieu enregistré dans un rayon de 3 km (env. 5–10 min en voiture).", nearest: "Lieu enregistré le plus proche : {name} ({km})", mapNowN: "🧭 Trouver maintenant autour de moi sur Naver Map", mapNowG: "🗺️ Trouver maintenant autour de moi sur Google Maps", outside: "Au-delà de 3 km · autres zones (par distance)", outsideN: "Au-delà de 3 km · autres zones (le plus proche : {name} {km})", approxBadge: "🌐 Position approximative (IP)", approxNote: "Position approximative (niveau ville) trouvée par IP. Autorisez la localisation pour plus de précision (Chrome : icône à gauche de la barre d'adresse → Localisation ; application : Réglages → Autorisations).", approxToast: "🌐 Distances calculées depuis une position IP approximative.", ipBtn: "🌐 Trouver la position approximative par IP", ipBusy: "Recherche de la position approximative par IP…", errDenied: "L'autorisation de localisation est désactivée. Autorisez-la dans Chrome (icône à gauche de la barre d'adresse → Localisation) ou dans l'application (Réglages → Applications → Autorisations → Localisation).", errFailed: "Impossible d'obtenir votre position, même par Wi-Fi/antenne. En intérieur ou sous terre, rapprochez-vous d'une fenêtre ou vérifiez que la localisation (GPS) est activée.", errNoGeo: "Ce navigateur intégré ne peut pas utiliser la localisation. Ouvrez-le dans Chrome ou touchez le bouton carte ci-dessous.", retry: "Réessayer", close: "Fermer", etaWalk: "≈ {n} min à pied", etaCar: "≈ {n} min en voiture", geoNote: "Votre position sert uniquement à calculer les distances sur cet appareil et n'est jamais envoyée à un serveur. La dernière position est conservée localement pendant 30 minutes.", etaNote: "Temps de trajet estimé à partir de la distance à vol d'oiseau.", quickAria: "Recherche rapide autour de moi" },
  th: { nearH: "📍 ใกล้ฉัน (ในรัศมี 3 กม. · รถราว 5–10 นาที)", none3: "📍 ไม่มีสถานที่ที่บันทึกไว้ในรัศมี 3 กม. (รถราว 5–10 นาที)", nearest: "ที่ที่บันทึกไว้ใกล้ที่สุด: {name} ({km})", mapNowN: "🧭 ค้นหารอบตัวฉันตอนนี้บน Naver Map", mapNowG: "🗺️ ค้นหารอบตัวฉันตอนนี้บน Google Maps", outside: "เกิน 3 กม. · พื้นที่อื่น (เรียงตามระยะ)", outsideN: "เกิน 3 กม. · พื้นที่อื่น (ใกล้สุด: {name} {km})", approxBadge: "🌐 ตำแหน่งโดยประมาณ (IP)", approxNote: "พบตำแหน่งโดยประมาณ (ระดับเมือง) จาก IP อนุญาตสิทธิ์ตำแหน่งเพื่อความแม่นยำขึ้น (Chrome: ไอคอนซ้ายแถบที่อยู่ → อนุญาตตำแหน่ง; แอป: ตั้งค่า → สิทธิ์)", approxToast: "🌐 คำนวณระยะทางจากตำแหน่งโดยประมาณจาก IP", ipBtn: "🌐 หาตำแหน่งโดยประมาณด้วย IP", ipBusy: "กำลังหาตำแหน่งโดยประมาณด้วย IP…", errDenied: "ปิดสิทธิ์ตำแหน่งอยู่ เปิดได้ที่ Chrome (ไอคอนซ้ายแถบที่อยู่ → ตำแหน่ง) หรือในแอป (ตั้งค่า → แอป → สิทธิ์ → ตำแหน่ง)", errFailed: "หาตำแหน่งไม่พบ แม้ลองด้วย Wi-Fi/เสาสัญญาณแล้ว อยู่ในอาคารหรือใต้ดินลองขยับไปใกล้หน้าต่าง หรือตรวจว่าตำแหน่ง (GPS) ของอุปกรณ์เปิดอยู่", errNoGeo: "เบราว์เซอร์ในแอปนี้ใช้ตำแหน่งไม่ได้ เปิดด้วย Chrome หรือกดปุ่มแผนที่ด้านล่าง", retry: "ลองอีกครั้ง", close: "ปิด", etaWalk: "เดินราว {n} นาที", etaCar: "รถราว {n} นาที", geoNote: "ตำแหน่งใช้เพียงคำนวณระยะทางในอุปกรณ์นี้ ไม่ส่งไปยังเซิร์ฟเวอร์ และบันทึกตำแหน่งล่าสุดไว้ในอุปกรณ์ 30 นาที", etaNote: "เวลาเดินทางเป็นค่าประมาณจากระยะทางเส้นตรง", quickAria: "ค้นหารอบตัวฉันอย่างรวดเร็ว" },
  vi: { nearH: "📍 Gần tôi (trong 3 km · xe khoảng 5–10 phút)", none3: "📍 Không có địa điểm nào được đăng ký trong bán kính 3 km (khoảng 5–10 phút đi xe).", nearest: "Nơi được đăng ký gần nhất: {name} ({km})", mapNowN: "🧭 Tìm ngay quanh vị trí của tôi trên Naver Map", mapNowG: "🗺️ Tìm ngay quanh vị trí của tôi trên Google Maps", outside: "Ngoài 3 km · khu vực khác (theo khoảng cách)", outsideN: "Ngoài 3 km · khu vực khác (gần nhất: {name} {km})", approxBadge: "🌐 Vị trí gần đúng (IP)", approxNote: "Đã tìm vị trí gần đúng (cấp thành phố) theo IP. Cho phép quyền vị trí để chính xác hơn (Chrome: biểu tượng bên trái thanh địa chỉ → Cho phép vị trí; ứng dụng: Cài đặt → Quyền).", approxToast: "🌐 Đã tính khoảng cách theo vị trí gần đúng từ IP.", ipBtn: "🌐 Tìm vị trí gần đúng bằng IP", ipBusy: "Đang tìm vị trí gần đúng bằng IP…", errDenied: "Quyền vị trí đang tắt. Hãy cho phép trong Chrome (biểu tượng bên trái thanh địa chỉ → Vị trí) hoặc trong ứng dụng (Cài đặt → Ứng dụng → Quyền → Vị trí).", errFailed: "Không lấy được vị trí, kể cả bằng Wi-Fi/trạm phát sóng. Trong nhà hoặc dưới hầm hãy lại gần cửa sổ hoặc kiểm tra vị trí (GPS) của thiết bị đã bật chưa.", errNoGeo: "Trình duyệt trong ứng dụng này không dùng được vị trí. Hãy mở bằng Chrome hoặc nhấn nút bản đồ bên dưới.", retry: "Thử lại", close: "Đóng", etaWalk: "đi bộ khoảng {n} phút", etaCar: "đi xe khoảng {n} phút", geoNote: "Vị trí chỉ dùng để tính khoảng cách trên thiết bị này và không gửi lên máy chủ. Vị trí gần nhất được lưu tạm trên thiết bị 30 phút.", etaNote: "Thời gian di chuyển là ước tính theo khoảng cách đường thẳng.", quickAria: "Tìm nhanh quanh tôi" },
  de: { nearH: "📍 In der Nähe (≤ 3 km · 5–10 Min. mit dem Auto)", none3: "📍 Kein eingetragener Ort im Umkreis von 3 km (ca. 5–10 Min. mit dem Auto).", nearest: "Nächstgelegener eingetragener Ort: {name} ({km})", mapNowN: "🧭 Jetzt Umgebung auf Naver Map suchen", mapNowG: "🗺️ Jetzt Umgebung auf Google Maps suchen", outside: "Über 3 km · andere Gebiete (nach Entfernung)", outsideN: "Über 3 km · andere Gebiete (nächstgelegen: {name} {km})", approxBadge: "🌐 Ungefährer Standort (IP)", approxNote: "Ungefährer Standort (Stadtebene) per IP gefunden. Standortberechtigung erhöht die Genauigkeit (Chrome: Symbol links der Adressleiste → Standort; App: Einstellungen → Berechtigungen).", approxToast: "🌐 Entfernungen aus ungefährem IP-Standort berechnet.", ipBtn: "🌐 Ungefähren Standort per IP finden", ipBusy: "Ungefährer Standort per IP wird gesucht…", errDenied: "Der Standortzugriff ist aus. In Chrome (Symbol links der Adressleiste → Standort) oder in der App (Einstellungen → Apps → Berechtigungen → Standort) erlauben.", errFailed: "Standort konnte auch per WLAN/Mobilfunk nicht ermittelt werden. Drinnen oder im Untergeschoss ans Fenster gehen oder prüfen, ob der Gerätestandort (GPS) an ist.", errNoGeo: "Dieser In-App-Browser kann keinen Standort nutzen. In Chrome öffnen oder die Karten-Schaltfläche unten tippen.", retry: "Erneut versuchen", close: "Schließen", etaWalk: "ca. {n} Min. zu Fuß", etaCar: "ca. {n} Min. mit dem Auto", geoNote: "Ihr Standort wird nur auf diesem Gerät zur Abstandsberechnung genutzt und nie an einen Server gesendet. Die letzte Position wird 30 Minuten lang auf diesem Gerät zwischengespeichert.", etaNote: "Die Fahrzeit ist eine grobe Schätzung aus der Luftlinie.", quickAria: "Schnellsuche in meiner Nähe" },
  it: { nearH: "📍 Vicino a me (entro 3 km · 5–10 min in auto)", none3: "📍 Nessun luogo registrato entro 3 km (circa 5–10 min in auto).", nearest: "Luogo registrato più vicino: {name} ({km})", mapNowN: "🧭 Cerca subito intorno a me su Naver Map", mapNowG: "🗺️ Cerca subito intorno a me su Google Maps", outside: "Oltre 3 km · altre zone (per distanza)", outsideN: "Oltre 3 km · altre zone (più vicino: {name} {km})", approxBadge: "🌐 Posizione approssimativa (IP)", approxNote: "Trovata una posizione approssimativa (livello città) tramite IP. Consenti la posizione per maggiore precisione (Chrome: icona a sinistra della barra degli indirizzi → Posizione; app: Impostazioni → Autorizzazioni).", approxToast: "🌐 Distanze calcolate da una posizione IP approssimativa.", ipBtn: "🌐 Trova la posizione approssimativa tramite IP", ipBusy: "Ricerca della posizione approssimativa tramite IP…", errDenied: "Il permesso di posizione è disattivato. Consentilo in Chrome (icona a sinistra della barra degli indirizzi → Posizione) o nell'app (Impostazioni → App → Autorizzazioni → Posizione).", errFailed: "Impossibile ottenere la posizione, anche con Wi-Fi/celle. Al chiuso o sottoterra avvicinati a una finestra o verifica che la posizione del dispositivo (GPS) sia attiva.", errNoGeo: "Questo browser in-app non può usare la posizione. Aprilo in Chrome o tocca il pulsante mappa qui sotto.", retry: "Riprova", close: "Chiudi", etaWalk: "≈ {n} min a piedi", etaCar: "≈ {n} min in auto", geoNote: "La posizione serve solo a calcolare le distanze su questo dispositivo e non viene inviata a un server. L'ultima posizione è memorizzata sul dispositivo per 30 minuti.", etaNote: "Il tempo di viaggio è una stima dalla distanza in linea d'aria.", quickAria: "Ricerca rapida intorno a me" },
  ru: { nearH: "📍 Рядом (в пределах 3 км · 5–10 мин на машине)", none3: "📍 В радиусе 3 км (около 5–10 минут на машине) нет зарегистрированных мест.", nearest: "Ближайшее зарегистрированное место: {name} ({km})", mapNowN: "🧭 Найти сейчас поблизости на Naver Map", mapNowG: "🗺️ Найти сейчас поблизости на Google Maps", outside: "Дальше 3 км · другие районы (по расстоянию)", outsideN: "Дальше 3 км · другие районы (ближайшее: {name} {km})", approxBadge: "🌐 Примерное местоположение (IP)", approxNote: "Найдено примерное местоположение (на уровне города) по IP. Разрешите доступ к геолокации для точности (Chrome: значок слева от адресной строки → Геолокация; приложение: Настройки → Разрешения).", approxToast: "🌐 Расстояния рассчитаны по примерному IP-местоположению.", ipBtn: "🌐 Найти примерное местоположение по IP", ipBusy: "Поиск примерного местоположения по IP…", errDenied: "Доступ к геолокации отключён. Разрешите его в Chrome (значок слева от адресной строки → Геолокация) или в приложении (Настройки → Приложения → Разрешения → Геолокация).", errFailed: "Не удалось определить местоположение даже по Wi-Fi/вышкам. Внутри здания или под землёй подойдите к окну или проверьте, включена ли геолокация (GPS) устройства.", errNoGeo: "Этот встроенный браузер не может использовать геолокацию. Откройте в Chrome или нажмите кнопку карты ниже.", retry: "Повторить", close: "Закрыть", etaWalk: "около {n} мин пешком", etaCar: "около {n} мин на машине", geoNote: "Местоположение используется только на этом устройстве для расчёта расстояний и не отправляется на сервер. Последняя позиция хранится на устройстве 30 минут.", etaNote: "Время в пути — грубая оценка по расстоянию по прямой.", quickAria: "Быстрый поиск рядом" }
};
function g2Lang() { try { return (typeof state !== 'undefined' && state && state.lang) || 'ko'; } catch (e) { return 'ko'; } }
function g2Tx() { return GEO2_TEXT[g2Lang()] || GEO2_TEXT.en || GEO2_TEXT.ko; }
function g2Fmt(s, v) { return String(s == null ? '' : s).replace(/\{(\w+)\}/g, function (m, k) { return (v && v[k] != null) ? v[k] : m; }); }
function g2Esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
function g2SqX(lng) { return lng * 20037508.34 / 180; }
function g2SqY(lat) { var r = lat * Math.PI / 180; return Math.log(Math.tan(Math.PI / 4 + r / 2)) * 6378137; }
function g2KmText(km) { if (!(km >= 0)) return ''; if (km < 1) return Math.max(10, Math.round(km * 100) * 10) + ' m'; if (km < 10) return (Math.round(km * 10) / 10).toFixed(1) + ' km'; return Math.round(km) + ' km'; }
function g2Eta(km) {
  var tx = g2Tx(); if (!(km >= 0)) return '';
  if (km <= 0.5) return g2Fmt(tx.etaWalk, { n: Math.max(1, Math.round(km * 60 / 4)) });
  var mph = km <= 5 ? 20 : 40, n = Math.max(1, Math.round(km * 60 / mph));
  return g2Fmt(tx.etaCar, { n: n });
}
var G2_KEY = 'ktrip.lastGeo', G2_TTL = 30 * 60 * 1000, G2_R = 3;
function g2CacheRead() {
  try { var o = JSON.parse(window.localStorage.getItem(G2_KEY) || 'null'); if (o && o.lat != null && o.lng != null && typeof o.lat === 'number' && typeof o.lng === 'number' && (Date.now() - (o.t || 0)) >= 0 && (Date.now() - (o.t || 0)) < G2_TTL) return o; } catch (e) {}
  return null;
}
function g2CacheWrite(p) { try { window.localStorage.setItem(G2_KEY, JSON.stringify({ lat: p.lat, lng: p.lng, acc: p.acc || 0, approx: !!p.approx, t: Date.now() })); } catch (e) {} }
/* 1차 GPS(고신뢰, 캐시 2분) → 실패(권한거부 제외) 시 즉시 2차 Wi-Fi·기지국(캐시 5분) 자동 폴백 */
function g2GeoGet(ok, fail) {
  if (!navigator.geolocation) { fail('nogeo', 0); return; }
  var done = false;
  function good(pp) { if (done) return; done = true; var c = (pp && pp.coords) ? pp.coords : pp; if (!c || !isFinite(c.latitude) || !isFinite(c.longitude)) { done = false; fail('failed', 0); return; } ok({ lat: c.latitude, lng: c.longitude, acc: c.accuracy || 0, approx: false }); }
  function second(prevCode) {
    try {
      navigator.geolocation.getCurrentPosition(good, function (err) {
        if (done) return; done = true; var code = (err && err.code) || prevCode || 0; fail(code === 1 ? 'denied' : 'failed', code);
      }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 });
    } catch (e) { if (!done) { done = true; fail('failed', 0); } }
  }
  try {
    navigator.geolocation.getCurrentPosition(good, function (err) {
      if (done) return; var code = (err && err.code) || 0;
      if (code === 1) { done = true; fail('denied', 1); } else { second(code); }
    }, { enableHighAccuracy: true, timeout: 7000, maximumAge: 120000 });
  } catch (e) { second(0); }
}
/* 무료 IP 대략 위치 (get.geojs.io, CORS 허용·키 불필요). 실패 시 조용히 null */
function g2IpGeo(cb) {
  var fin = false, timer = null;
  function end(v) { if (fin) return; fin = true; if (timer) clearTimeout(timer); try { cb(v); } catch (e) {} }
  try {
    if (!window.fetch) { end(null); return; }
    timer = setTimeout(function () { end(null); }, 5000);
    window.fetch('https://get.geojs.io/v1/ip/geo.json', { method: 'GET', mode: 'cors', cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) {
      var lat = parseFloat(j && j.latitude), lng = parseFloat(j && j.longitude);
      if (isFinite(lat) && isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180) end({ lat: lat, lng: lng, acc: 0, approx: true, city: j.city || '', region: j.region || '', country: j.country || '' });
      else end(null);
    }).catch(function () { end(null); });
  } catch (e) { end(null); }
}
function g2Style() {
  try {
    if (document.getElementById('g2Style')) return;
    var st = document.createElement('style'); st.id = 'g2Style';
    st.textContent = '.g2-banner{background:#FFF4E5;border:1.5px solid #F0A63A;color:#5B3300;border-radius:14px;padding:12px 14px;margin:10px 0;line-height:1.45;font-weight:700}.g2-banner b{display:block;font-size:15px}.g2-banner-sub{display:block;font-weight:600;font-size:12.5px;opacity:.92;margin-top:4px}.g2-mapnow{display:flex;align-items:center;justify-content:center;gap:6px;background:#03C75A;color:#fff !important;border-radius:14px;padding:14px 16px;font-weight:800;font-size:15px;text-decoration:none;margin:10px 0;box-shadow:0 4px 12px rgba(3,199,90,.25);text-align:center;line-height:1.3}.g2-mapnow.g{background:#1A73E8;box-shadow:0 4px 12px rgba(26,115,232,.25)}.g2-sec{display:flex;align-items:center;gap:6px;margin:12px 0 6px;font-weight:800;font-size:13.5px;color:#0B6E7F}.g2-sep{display:flex;align-items:center;gap:8px;margin:12px 0 6px;font-weight:700;font-size:12.5px;color:#6B7280;white-space:normal}.g2-sep:before,.g2-sep:after{content:"";flex:1;height:1px;background:#D1D5DB}.g2-sep-row td{padding:6px 4px !important;background:transparent !important}.g2-approx{display:inline-flex;align-items:center;gap:4px;background:#E8F1FF;color:#1D4ED8;border-radius:999px;padding:2px 9px;font-size:11.5px;font-weight:700;vertical-align:middle;margin-right:4px}.g2-eta{font-weight:600;opacity:.85;white-space:nowrap}.g2-quick{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:10px 0}.g2-quick a{display:flex;align-items:center;justify-content:center;gap:5px;background:#03C75A;color:#fff !important;border-radius:12px;padding:11px 8px;font-weight:700;font-size:13.5px;text-decoration:none;text-align:center;line-height:1.25}.geo-ipbtn{background:#EEF4FF !important;color:#1D4ED8 !important;border:1px solid #BFDBFE !important}.g2-near-banner{margin:0 0 6px}.g2-near-banner .g2-mapnow{margin:8px 0 4px}';
    (document.head || document.documentElement).appendChild(st);
  } catch (e) {}
}
try { if (document.head) g2Style(); else document.addEventListener('DOMContentLoaded', g2Style); } catch (e) {}


  function geoTx() { return GEO_TEXT[state.lang] || GEO_TEXT.en || GEO_TEXT.ko; }
  function geoEsc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
  function geoFmt(s, v) { return String(s == null ? '' : s).replace(/\{(\w+)\}/g, function (m, k) { return (v && v[k] != null) ? v[k] : m; }); }
  function geoHav(lat1, lng1, lat2, lng2) {
    var R = 6371.0088, D2R = Math.PI / 180;
    var dLat = (lat2 - lat1) * D2R, dLng = (lng2 - lng1) * D2R;
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * D2R) * Math.cos(lat2 * D2R) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(a)));
  }
  function geoDistText(km) {
    var tx = geoTx();
    if (km < 1) return geoFmt(tx.m, { d: String(Math.max(10, Math.round(km * 100) * 10)) });
    if (km < 10) return geoFmt(tx.km, { d: (Math.round(km * 10) / 10).toFixed(1) });
    return geoFmt(tx.km, { d: String(Math.round(km)) });
  }
  /* Naver 지도 웹은 중심좌표 c= 를 EPSG:3857(Web Mercator) 미터 좌표로 받는다 */
  function geoSqX(lng) { return lng * 20037508.34 / 180; }
  function geoSqY(lat) { var r = lat * Math.PI / 180; return Math.log(Math.tan(Math.PI / 4 + r / 2)) * 6378137; }
  function geoNaverUrl(q) {
    var u = 'https://map.naver.com/p/search/' + encodeURIComponent(q);
    if (geoPos) u += '?c=' + geoSqX(geoPos.lng).toFixed(2) + ',' + geoSqY(geoPos.lat).toFixed(2) + ',14,0,0,0,dh';
    return u;
  }
  function geoGoogleUrl(q) {
    if (geoPos) return 'https://www.google.com/maps/search/' + encodeURIComponent(q) + '/@' + geoPos.lat.toFixed(6) + ',' + geoPos.lng.toFixed(6) + ',14z';
    return 'https://www.google.com/maps/search/' + encodeURIComponent(q);
  }
  function geoNaverDir(s) {
    var st = geoPos ? (geoPos.lng.toFixed(5) + ',' + geoPos.lat.toFixed(5) + ',' + encodeURIComponent(geoTx().me) + ',,') : '-';
    var dst = s.lng + ',' + s.lat + ',' + encodeURIComponent(s.naverName || s.name) + ',' + (s.naverId || '') + ',';
    return 'https://map.naver.com/p/directions/' + st + '/' + dst + '/-/car';
  }
  function geoGoogleDir(s) {
    var o = geoPos ? 'origin=' + geoPos.lat.toFixed(6) + ',' + geoPos.lng.toFixed(6) + '&' : '';
    return 'https://www.google.com/maps/dir/?api=1&' + o + 'destination=' + s.lat + ',' + s.lng + '&travelmode=transit';
  }
  function geoSpots() {
    var tx = c(), TY = geoTx().types, out = [], i, id, it, v;
    var ap = ['icn', 'gmp', 'cju', 'pus', 'cjj', 'yny'];
    for (i = 0; i < ap.length; i++) {
      id = ap[i]; it = (tx.tabs || {})[id]; v = GEO_COORD[id];
      if (!it || !v) continue;
      out.push({ id: 'ap-' + id, name: it.full, sub: TY.airport, lat: v[0], lng: v[1], go: { airport: id, scroll: '#top' }, dom: null });
    }
    var H = D.hubs.order || [];
    for (i = 0; i < H.length; i++) {
      id = H[i]; it = tx.hubs && tx.hubs.items && tx.hubs.items[id]; v = GEO_COORD[id];
      if (!it || !v) continue;
      out.push({ id: 'hub-' + id, name: it.name, sub: TY.hub, lat: v[0], lng: v[1],
        go: { airport: 'icn', hub: id, scroll: '#sec-hubs', flash: '#hubCard' },
        dom: (function (hid) { return function () { return state.hub === hid ? '#hubCard .hub-head' : null; }; })(id) });
    }
    var J = D.jeju.order || [];
    for (i = 0; i < J.length; i++) {
      id = J[i]; it = tx.jeju.spots.items[id]; v = GEO_COORD[id];
      if (!it || !v) continue;
      out.push({ id: 'jeju-' + id, name: it.name, sub: TY.jeju, lat: v[0], lng: v[1],
        go: { airport: 'cju', spot: id, scroll: '#sec-jeju-spots', flash: '#jspotDetail' },
        dom: (function (sid) { return function () { return state.spot === sid ? '#jspotDetail .hub-head' : null; }; })(id) });
    }
    var K = (D.kto && D.kto.order) || [];
    for (i = 0; i < K.length; i++) {
      id = K[i]; it = tx.kto.spots[id]; v = GEO_COORD[id];
      if (!it || !v) continue;
      out.push({ id: 'kto-' + id, name: it.name, sub: TY.kto + ' · ' + it.area, lat: v[0], lng: v[1],
        go: { scroll: '#sec-kto', flash: '#kto-' + id, kto: id }, dom: '#kto-' + id + ' .kto-top' });
    }
    var O = (D.onsen && D.onsen.order) || [];
    for (i = 0; i < O.length; i++) {
      id = O[i]; it = tx.onsen.spots[id]; v = D.onsen.items[id];
      if (!it || !v || v.glat == null) continue;
      out.push({ id: 'onsen-' + id, name: it.name, sub: TY.onsen + ' · ' + it.area, lat: v.glat, lng: v.glng,
        go: { scroll: '#sec-onsen', flash: '#onsen-' + id, onsen: id }, dom: '#onsen-' + id + ' .onsen-top' });
    }
    var S = (D.stays && D.stays.order) || [];
    for (i = 0; i < S.length; i++) {
      id = S[i]; it = tx.stays.spots[id]; v = D.stays.items[id];
      if (!it || !v || v.glat == null) continue;
      out.push({ id: 'stay-' + id, name: it.name, sub: TY.stay + ' · ' + it.area, lat: v.glat, lng: v.glng,
        go: { scroll: '#sec-stays', flash: '#stay-' + id, stay: id }, dom: '#stay-' + id + ' .stay-top' });
    }
    var F = (D.fest && D.fest.order) || [];
    for (i = 0; i < F.length; i++) {
      id = F[i]; it = tx.fest && tx.fest.items && tx.fest.items[id]; v = GEO_COORD[id];
      if (!it || !v) continue;
      out.push({ id: 'fest-' + id, name: it.n, sub: TY.fest + ' · ' + it.p, lat: v[0], lng: v[1],
        go: { scroll: '#sec-fest', flash: '#fest-' + id, fest: id }, dom: '#fest-' + id + ' .fest-top' });
    }
    var U = (D.submarine && D.submarine.order) || [];
    for (i = 0; i < U.length; i++) {
      id = U[i]; it = tx.submarine && tx.submarine.items && tx.submarine.items[id]; v = D.submarine.items[id];
      if (!it || !v || v.glat == null) continue;
      out.push({ id: 'sub-' + id, name: it.name, sub: TY.submarine + ' · ' + it.area, lat: v.glat, lng: v.glng,
        go: { airport: 'cju', submarine: id, scroll: '#sec-jeju-submarine', flash: '#jejuSub-' + id }, dom: '#jejuSub-' + id + ' .onsen-top' });
    }
    return out;
  }
  function geoKeyword() {
    return geoTx().kw;
  }
  function geoDistMap() {
    var key = (geoPos ? geoPos.lat.toFixed(5) + ',' + geoPos.lng.toFixed(5) : '') + '|' + state.lang;
    if (geoCacheKey === key && geoCacheMap) return geoCacheMap;
    var map = {};
    if (geoPos) {
      var arr = geoSpots();
      for (var i = 0; i < arr.length; i++) {
        var s = arr[i];
        if (s.lat == null || s.lng == null) continue;
        map[s.id] = geoHav(geoPos.lat, geoPos.lng, s.lat, s.lng);
      }
    }
    geoCacheKey = key; geoCacheMap = map;
    return map;
  }
  function geoBadgeText(id) {
    if (!geoPos) return '';
    var m = geoDistMap();
    if (m[id] == null) return '';
    return '📍 ' + geoDistText(m[id]) + ' · ' + g2Eta(m[id]);
  }
  function geoBadgeHtml(id) {
    var t = geoBadgeText(id);
    if (!t) return '';
    return '<span class="geo-media-badge" title="' + geoEsc(geoTx().distAria) + '">' + geoEsc(t) + '</span>';
  }
  function geoListItems() {
    var map = geoDistMap(), arr = geoSpots(), out = [];
    for (var i = 0; i < arr.length; i++) {
      var s = arr[i];
      if (s.lat == null || s.lng == null || map[s.id] == null) continue;
      out.push({ s: s, km: map[s.id] });
    }
    out.sort(function (a, b) { return a.km - b.km; });
    return out;
  }
  function geoMapLinksHtml(kw) {
    var tx = geoTx();
    var nv = geoNaverUrl(kw), gg = geoGoogleUrl(kw), a, b;
    if (GEO_PRIMARY === 'google') {
      a = '<a class="geo-primary g" data-geo-map="google" href="' + geoEsc(gg) + '" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">🗺️</span> ' + geoEsc(geoFmt(tx.googleBtn, { q: kw })) + '</a>';
      b = '<a class="geo-alt" data-geo-map="naver" href="' + geoEsc(nv) + '" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">🟢</span> ' + geoEsc(geoFmt(tx.naverBtn, { q: kw })) + '</a>';
    } else {
      a = '<a class="geo-primary" data-geo-map="naver" href="' + geoEsc(nv) + '" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">🧭</span> ' + geoEsc(geoFmt(tx.naverBtn, { q: kw })) + '</a>';
      b = '<a class="geo-alt" data-geo-map="google" href="' + geoEsc(gg) + '" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">🗺️</span> ' + geoEsc(geoFmt(tx.googleBtn, { q: kw })) + '</a>';
    }
    return a + b;
  }
  function geoRowGo(s) {
    var tx = geoTx();
    var href = GEO_PRIMARY === 'google' ? geoGoogleDir(s) : geoNaverDir(s);
    return '<a class="geo-go" href="' + geoEsc(href) + '" target="_blank" rel="noopener noreferrer" aria-label="' + geoEsc(tx.go + ' — ' + s.name) + '">' + geoEsc(tx.go) + ' <span aria-hidden="true">↗</span></a>';
  }
  function geoRender() {
    var m = document.getElementById('geoModal'), card = document.getElementById('geoCard');
    if (!m || !card) return;
    var tx = geoTx(), kw = geoKeyword(), t2 = g2Tx();
    card.setAttribute('aria-label', tx.title);
    var html = '<div class="geo-head"><h3 class="geo-title">' + geoEsc(tx.title) + '</h3>' +
      '<button type="button" class="geo-close" data-geo="close" aria-label="' + geoEsc(tx.close) + '">✕</button></div>' +
      '<div class="geo-body">';
    function mapNowBtn() {
      var isG = GEO_PRIMARY === 'google';
      return '<a class="g2-mapnow' + (isG ? ' g' : '') + '" data-geo-map="' + (isG ? 'google' : 'naver') + '" href="' + geoEsc(isG ? geoGoogleUrl(kw) : geoNaverUrl(kw)) + '" target="_blank" rel="noopener noreferrer">' + geoEsc(isG ? t2.mapNowG : t2.mapNowN) + '</a>';
    }
    if (geoBusy) {
      html += '<div class="geo-loading" role="status"><span class="geo-spin" aria-hidden="true"></span><span>' + geoEsc(geoIpRun ? t2.ipBusy : tx.loading) + '</span></div>';
    } else if (!geoPos) {
      var msg = geoErrType === 'denied' ? t2.errDenied : (geoErrType === 'nogeo' ? t2.errNoGeo : t2.errFailed);
      html += '<div class="geo-err"><p class="geo-err-b">' + geoEsc(msg) + '</p>' +
        '<div class="geo-actions"><button type="button" class="geo-retry" data-geo="retry">' + geoEsc(t2.retry) + '</button>' +
        '<button type="button" class="geo-ipbtn" data-geo="ip">' + geoEsc(t2.ipBtn) + '</button>' +
        '<button type="button" class="geo-close2" data-geo="close">' + geoEsc(t2.close) + '</button></div></div>' +
        mapNowBtn() + geoMapLinksHtml(kw);
    } else {
      var list = geoListItems(), near = [], far = [];
      for (var k = 0; k < list.length; k++) (list[k].km <= G2_R ? near : far).push(list[k]);
      var nearest = list.length ? list[0] : null;
      if (geoApprox) html += '<p class="geo-loc"><span class="g2-approx">' + geoEsc(t2.approxBadge) + '</span> ' + geoEsc(t2.approxNote) + '</p>';
      if (!nearest || nearest.km > G2_R) {
        html += '<div class="g2-banner" role="status"><b>' + geoEsc(t2.none3) + '</b>' + (nearest ? '<span class="g2-banner-sub">' + geoEsc(geoFmt(t2.nearest, { name: nearest.s.name, km: geoDistText(nearest.km) })) + '</span>' : '') + '</div>' + mapNowBtn();
      }
      html += '<p class="geo-loc">' + geoEsc(geoFmt(tx.count, { n: list.length })) + '</p>' + geoMapLinksHtml(kw);
      html += '<p class="geo-note">' + geoEsc(t2.geoNote) + ' · ' + geoEsc(t2.etaNote) + '</p>';
      if (!list.length) html += '<p class="geo-empty">' + geoEsc(tx.empty) + '</p>';
      else {
        var maxN = Math.min(list.length, GEO_MAX), rank = 0, out = '';
        function rowHtml(it, rk) {
          var s = it.s;
          return '<li class="geo-item">' +
            '<button type="button" class="geo-open" data-geo="open" data-geo-id="' + geoEsc(s.id) + '">' +
              '<span class="geo-rank" aria-hidden="true">' + rk + '</span>' +
              '<span class="geo-txt"><span class="geo-name">' + geoEsc(s.name) + '</span>' +
              (s.sub ? '<span class="geo-sub">' + geoEsc(s.sub) + '</span>' : '') + '</span>' +
              '<span class="geo-dist">' + geoEsc(geoDistText(it.km)) + ' · ' + geoEsc(g2Eta(it.km)) + '</span>' +
            '</button>' + geoRowGo(s) + '</li>';
        }
        if (near.length) {
          out += '<div class="g2-sec">' + geoEsc(t2.nearH) + ' · ' + near.length + '</div><ol class="geo-list">';
          for (var i = 0; i < near.length && rank < maxN; i++) { rank++; out += rowHtml(near[i], rank); }
          out += '</ol>';
        }
        if (far.length && rank < maxN) {
          out += '<div class="g2-sep">' + geoEsc(near.length ? t2.outside : (nearest ? geoFmt(t2.outsideN, { name: nearest.s.name, km: geoDistText(nearest.km) }) : t2.outside)) + '</div><ol class="geo-list">';
          for (var j = 0; j < far.length && rank < maxN; j++) { rank++; out += rowHtml(far[j], rank); }
          out += '</ol>';
        }
        html += out;
        if (list.length > GEO_MAX) html += '<p class="geo-more">' + geoEsc(geoFmt(tx.more, { n: GEO_MAX, total: list.length })) + '</p>';
      }
    }
    html += '</div>';
    card.innerHTML = html;
  }
  function geoSyncQuick() {
    var a = document.getElementById('geoQuick'), at = document.getElementById('geoQuickTxt'), ai = document.getElementById('geoQuickIco');
    if (!a) return;
    var tx = geoTx(), kw = geoKeyword();
    if (GEO_PRIMARY === 'google') { a.href = geoGoogleUrl(kw); a.setAttribute('aria-label', geoFmt(tx.googleBtn, { q: kw })); if (at) at.textContent = tx.quick; if (ai) ai.textContent = '🗺️'; }
    else { a.href = geoNaverUrl(kw); a.setAttribute('aria-label', geoFmt(tx.naverBtn, { q: kw })); if (at) at.textContent = tx.quick; if (ai) ai.textContent = '🧭'; }
  }
  function geoApplyText() {
    var tx = geoTx();
    var t = document.getElementById('geoBtnTxt'); if (t) t.textContent = tx.btn;
    var b = document.getElementById('geoBtn'); if (b) b.setAttribute('aria-label', tx.btnAria);
    var bar = document.getElementById('geoBar'); if (bar) bar.setAttribute('aria-label', tx.title);
    geoSyncQuick();
    var m = document.getElementById('geoModal');
    if (m && !m.hidden) geoRender();
  }
  function geoClose() {
    var m = document.getElementById('geoModal');
    if (m) m.hidden = true;
    document.body.classList.remove('geo-lock');
  }
  function geoOpen() {
    var m = document.getElementById('geoModal');
    if (!m) return;
    m.hidden = false;
    document.body.classList.add('geo-lock');
    if (!geoPos && !geoBusy) geoLocate(); else geoRender();
  }
  function geoApplyPos(p) {
    geoBusy = false; geoIpRun = false;
    geoPos = { lat: p.lat, lng: p.lng, acc: p.acc || 0 };
    geoApprox = !!p.approx; geoErrType = '';
    g2CacheWrite(p);
    geoRender();
    geoSyncQuick();
    geoMarkCards();
  }
  function geoIpTry(prev) {
    if (geoBusy) return;
    geoBusy = true; geoIpRun = true; geoErrType = ''; geoRender();
    g2IpGeo(function (r) { geoIpRun = false; if (r) geoApplyPos(r); else { geoBusy = false; geoErrType = prev || 'failed'; geoRender(); } });
  }
  function geoLocate() {
    if (geoBusy) return;
    geoErrType = ''; geoBusy = true; geoIpRun = false; geoRender();
    g2GeoGet(function (p) { geoApplyPos(p); }, function (kind) { geoBusy = false; geoIpTry(kind); });
  }
  function geoScrollToEl(el) {
    if (!el) return;
    try { el.classList.remove('geo-flash'); void el.offsetWidth; el.classList.add('geo-flash'); } catch (e) {}
    var y = el.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop || 0) - 66;
    if (y < 0) y = 0;
    try { window.scrollTo({ top: y, behavior: 'smooth' }); } catch (e2) { window.scrollTo(0, y); }
    setTimeout(function () { try { el.classList.remove('geo-flash'); } catch (e3) {} }, 2800);
  }
  function geoJump(id) {
    var arr = geoSpots(), it = null;
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) { it = arr[i]; break; }
    if (!it || !it.go) return;
    geoClose();
    applySearchResult({ go: it.go });
  }

  function renderGeoBar() {
    var tx = geoTx(), kw = geoKeyword();
    var isG = GEO_PRIMARY === 'google';
    var qh = isG ? geoGoogleUrl(kw) : geoNaverUrl(kw);
    var qt = isG ? geoFmt(tx.googleBtn, { q: kw }) : geoFmt(tx.naverBtn, { q: kw });
    return '<section class="geo-bar" id="geoBar" aria-label="' + geoEsc(tx.title) + '">' +
      '<button type="button" class="geo-btn" id="geoBtn" aria-haspopup="dialog" aria-controls="geoModal" aria-label="' + geoEsc(tx.btnAria) + '">' +
        '<span aria-hidden="true">📍</span><span id="geoBtnTxt">' + geoEsc(tx.btn) + '</span></button>' +
      '<a class="geo-link" id="geoQuick" href="' + geoEsc(qh) + '" target="_blank" rel="noopener noreferrer" aria-label="' + geoEsc(qt) + '">' +
        '<span id="geoQuickIco" aria-hidden="true">' + (isG ? '🗺️' : '🧭') + '</span><span id="geoQuickTxt">' + geoEsc(tx.quick) + '</span></a>' +
      '</section>';
  }
  function geoMarkCards() {
    if (!geoPos) return;
    var map = geoDistMap(), arr = geoSpots();
    for (var i = 0; i < arr.length; i++) {
      var it = arr[i];
      if (map[it.id] == null) continue;
      var sel = typeof it.dom === 'function' ? it.dom() : it.dom;
      if (!sel) continue;
      var host = null;
      try { host = document.querySelector(sel); } catch (e) { host = null; }
      if (!host) continue;
      var card = host.closest ? (host.closest('.card') || host) : host;
      if (card.querySelector && card.querySelector('.geo-badge')) continue;
      var b = document.createElement('span');
      b.className = 'geo-badge';
      b.textContent = '📍 ' + geoDistText(map[it.id]);
      host.insertBefore(b, host.firstChild);
    }
  }
  function geoInit() {
    document.addEventListener('click', function (ev) {
      var el = ev.target;
      if (el && el.closest && el.closest('#geoBtn')) { geoOpen(); return; }
      var c = (el && el.closest) ? el.closest('#geoModal [data-geo]') : null;
      if (!c) return;
      var act = c.getAttribute('data-geo');
      if (act === 'close') geoClose();
      else if (act === 'retry') geoLocate();
      else if (act === 'ip') geoIpTry(geoErrType || 'failed');
      else if (act === 'open') geoJump(c.getAttribute('data-geo-id'));
    });
    document.addEventListener('keydown', function (ev) {
      var m = document.getElementById('geoModal');
      if ((ev.key === 'Escape' || ev.key === 'Esc') && m && !m.hidden) geoClose();
    });
    try { var g2c = g2CacheRead(); if (g2c) { geoPos = { lat: g2c.lat, lng: g2c.lng, acc: g2c.acc || 0 }; geoApprox = !!g2c.approx; } } catch (e) {}
    geoApplyText();
  }

  geoInit();
  /* ══ 📍 내 위치 주변 끝 (GEO-END) ════════════════════════════════════════ */

  syncTabFromHash();
  applyView();
  window.addEventListener('resize', function () { applyView(); if (flowCam) flowCamRelayout(); if (mapNavApi) mapNavApi.reapply(); syncHeroHeight(); });
  window.addEventListener('orientationchange', function () { setTimeout(function () { applyView(); syncHeroHeight(); }, 50); });
  render();
  if (location.hash && location.hash.length > 1) {
    setTimeout(gotoHash, 60);
    window.addEventListener('hashchange', function () {
      if (syncTabFromHash()) render();
      setTimeout(gotoHash, 50);
    });
  }

  /* ══ 🧭 N3K (2027-01-01) — 본체 '내 위치 주변' 3km 결과만 · 0건 시 지도 검색 · 전국 결과 보기 토글 ══ */
/* ══ 🧭 N3K core (2027-01-01) — 내 위치 3km 지도 줌인 · 검색은 3km 이내만 · 전국 보기 토글 ══ */
var N3K = { r: 3, zMin: 13.05, zMax: 14.2, showAll: false };
var N3K_TEXT = {
  ko: { allBtn: "🗺️ 전국 지도 보기", nearBtn: "📍 내 위치 3km", miss: "📍 반경 3km (차로 5~10분) 안에 '{q}' 결과가 없어요.", naverNow: "🧭 내 위치에서 네이버 지도 '{q}' 바로 검색", googleNow: "🗺️ 내 위치에서 Google Maps '{q}' 바로 검색", showAll: "전국 결과 보기 ({n}곳)", nearOnly: "📍 내 주변 3km 결과만 보기", nearStrip: "📍 내 위치 3km 이내 '{q}' 결과 {n}곳", seeAllNear: "전국 {m}곳 보기", allStrip: "전국 '{q}' 결과 {n}곳 표시 중", mapNearT: "📍 내 위치 반경 3km 지도", mapAllT: "🗺️ 지도 · 결과 위치" },
  en: { allBtn: "🗺️ Nationwide map", nearBtn: "📍 My 3 km area", miss: "📍 No results for '{q}' within 3 km (about 5–10 min by car).", naverNow: "🧭 Search Naver Map for '{q}' right here", googleNow: "🗺️ Search Google Maps for '{q}' right here", showAll: "Show nationwide results ({n})", nearOnly: "📍 Show only results near me (3 km)", nearStrip: "📍 Results for '{q}' within 3 km of me: {n}", seeAllNear: "See all {m} nationwide", allStrip: "Showing nationwide results for '{q}': {n}", mapNearT: "📍 Map · 3 km around me", mapAllT: "🗺️ Map · result locations" },
  ja: { allBtn: "🗺️ 全国地図を見る", nearBtn: "📍 現在地3km", miss: "📍 半径3km（車で約5〜10分）以内に「{q}」の結果がありません。", naverNow: "🧭 現在地でNAVERマップ「{q}」をすぐ検索", googleNow: "🗺️ 現在地でGoogleマップ「{q}」をすぐ検索", showAll: "全国の結果を見る（{n}件）", nearOnly: "📍 現在地周辺3kmのみ表示", nearStrip: "📍 現在地3km以内の「{q}」の結果 {n}件", seeAllNear: "全国 {m}件を見る", allStrip: "全国の「{q}」結果 {n}件を表示中", mapNearT: "📍 現在地から半径3kmの地図", mapAllT: "🗺️ 地図・結果の位置" },
  zh: { allBtn: "🗺️ 查看全国地图", nearBtn: "📍 我的3公里范围", miss: "📍 半径3公里（车程约5~10分钟）内没有'{q}'的结果。", naverNow: "🧭 立即在我当前位置搜索Naver地图“{q}”", googleNow: "🗺️ 立即在我当前位置搜索Google地图“{q}”", showAll: "查看全国结果（{n}处）", nearOnly: "📍 只看我附近3公里结果", nearStrip: "📍 我当前位置3公里内“{q}”的结果 {n}处", seeAllNear: "查看全国 {m}处", allStrip: "正在显示全国“{q}”结果 {n}处", mapNearT: "📍 我附近3公里地图", mapAllT: "🗺️ 地图 · 结果位置" },
  fr: { allBtn: "🗺️ Carte nationale", nearBtn: "📍 Mes 3 km", miss: "📍 Aucun résultat pour « {q} » dans un rayon de 3 km (env. 5–10 min en voiture).", naverNow: "🧭 Chercher « {q} » sur Naver Map depuis ma position", googleNow: "🗺️ Chercher « {q} » sur Google Maps depuis ma position", showAll: "Voir les résultats nationaux ({n})", nearOnly: "📍 Voir seulement près de moi (3 km)", nearStrip: "📍 Résultats pour « {q} » dans 3 km : {n}", seeAllNear: "Voir les {m} au niveau national", allStrip: "Résultats nationaux pour « {q} » : {n}", mapNearT: "📍 Carte · 3 km autour de moi", mapAllT: "🗺️ Carte · positions des résultats" },
  th: { allBtn: "🗺️ ดูแผนที่ทั่วประเทศ", nearBtn: "📍 รัศมี 3 กม. ของฉัน", miss: "📍 ไม่มีผลลัพธ์ '{q}' ในรัศมี 3 กม. (รถราว 5–10 นาที)", naverNow: "🧭 ค้นหา '{q}' ใน Naver Map จากตำแหน่งของฉันทันที", googleNow: "🗺️ ค้นหา '{q}' ใน Google Maps จากตำแหน่งของฉันทันที", showAll: "ดูผลลัพธ์ทั่วประเทศ ({n})", nearOnly: "📍 ดูเฉพาะผลลัพธ์ใกล้ฉัน 3 กม.", nearStrip: "📍 ผลลัพธ์ '{q}' ในรัศมี 3 กม. {n} แห่ง", seeAllNear: "ดูทั่วประเทศ {m} แห่ง", allStrip: "กำลังแสดงผล '{q}' ทั่วประเทศ {n} แห่ง", mapNearT: "📍 แผนที่รอบตัวฉัน 3 กม.", mapAllT: "🗺️ แผนที่ · ตำแหน่งผลลัพธ์" },
  vi: { allBtn: "🗺️ Xem bản đồ toàn quốc", nearBtn: "📍 Khu vực 3 km của tôi", miss: "📍 Không có kết quả '{q}' trong bán kính 3 km (khoảng 5–10 phút đi xe).", naverNow: "🧭 Tìm '{q}' trên Naver Map ngay tại vị trí của tôi", googleNow: "🗺️ Tìm '{q}' trên Google Maps ngay tại vị trí của tôi", showAll: "Xem kết quả toàn quốc ({n})", nearOnly: "📍 Chỉ xem kết quả gần tôi (3 km)", nearStrip: "📍 Kết quả '{q}' trong 3 km: {n}", seeAllNear: "Xem toàn quốc {m} nơi", allStrip: "Đang hiển thị kết quả toàn quốc cho '{q}': {n}", mapNearT: "📍 Bản đồ bán kính 3 km quanh tôi", mapAllT: "🗺️ Bản đồ · vị trí kết quả" },
  de: { allBtn: "🗺️ Karte ganz Korea", nearBtn: "📍 Mein 3-km-Umkreis", miss: "📍 Keine Ergebnisse für „{q}“ im Umkreis von 3 km (ca. 5–10 Min. mit dem Auto).", naverNow: "🧭 „{q}“ jetzt auf Naver Map an meinem Standort suchen", googleNow: "🗺️ „{q}“ jetzt auf Google Maps an meinem Standort suchen", showAll: "Landesweite Ergebnisse anzeigen ({n})", nearOnly: "📍 Nur Ergebnisse im 3-km-Umkreis", nearStrip: "📍 Ergebnisse für „{q}“ im 3-km-Umkreis: {n}", seeAllNear: "Alle {m} landesweit ansehen", allStrip: "Landesweite Ergebnisse für „{q}“: {n}", mapNearT: "📍 Karte · 3 km um mich", mapAllT: "🗺️ Karte · Ergebnisorte" },
  it: { allBtn: "🗺️ Mappa nazionale", nearBtn: "📍 Il mio raggio di 3 km", miss: "📍 Nessun risultato per «{q}» entro 3 km (circa 5–10 min in auto).", naverNow: "🧭 Cerca «{q}» su Naver Map dalla mia posizione", googleNow: "🗺️ Cerca «{q}» su Google Maps dalla mia posizione", showAll: "Mostra risultati nazionali ({n})", nearOnly: "📍 Mostra solo i risultati vicino a me (3 km)", nearStrip: "📍 Risultati per «{q}» entro 3 km: {n}", seeAllNear: "Vedi tutti i {m} nel Paese", allStrip: "Risultati nazionali per «{q}»: {n}", mapNearT: "📍 Mappa · 3 km intorno a me", mapAllT: "🗺️ Mappa · posizioni dei risultati" },
  ru: { allBtn: "🗺️ Вся карта Кореи", nearBtn: "📍 Радиус 3 км", miss: "📍 В радиусе 3 км (около 5–10 минут на машине) нет результатов по запросу «{q}».", naverNow: "🧭 Найти «{q}» на Naver Map от моего местоположения", googleNow: "🗺️ Найти «{q}» на Google Maps от моего местоположения", showAll: "Показать результаты по всей стране ({n})", nearOnly: "📍 Показать только в радиусе 3 км", nearStrip: "📍 Результаты «{q}» в радиусе 3 км: {n}", seeAllNear: "Все {m} по стране", allStrip: "Показаны результаты «{q}» по стране: {n}", mapNearT: "📍 Карта · 3 км вокруг меня", mapAllT: "🗺️ Карта · расположение результатов" }
};
function n3kTx() { var l = (typeof state !== 'undefined' && state && state.lang) || 'ko'; return N3K_TEXT[l] || N3K_TEXT.en || N3K_TEXT.ko; }
function n3kFmt(s, v) { return String(s == null ? '' : s).replace(/\{(\w+)\}/g, function (m, k) { return (v && v[k] != null) ? v[k] : m; }); }
function n3kEsc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
function n3kStyle() {
  try {
    if (document.getElementById('n3kStyle')) return;
    var st = document.createElement('style'); st.id = 'n3kStyle';
    st.textContent = '.n3k-toggle{position:absolute;top:8px;left:8px;z-index:7;display:inline-flex;align-items:center;gap:4px;background:rgba(255,255,255,.96);color:#0B3B44;border:1.5px solid #0B6E7F;border-radius:999px;padding:6px 11px;font-weight:800;font-size:12.5px;line-height:1.2;box-shadow:0 2px 8px rgba(0,0,0,.18);cursor:pointer;font-family:inherit;touch-action:manipulation;white-space:nowrap}.n3k-toggle[aria-pressed="true"]{background:#0B6E7F;color:#fff}.n3k-toggle[hidden]{display:none}.n3k-miss{background:#FFF4E5;border:1.5px solid #F0A63A;border-radius:16px;padding:14px;margin:0 0 12px;text-align:center}.n3k-miss-t{font-weight:800;font-size:15px;color:#5B3300;line-height:1.45;margin:0 0 6px}.n3k-miss .g2-mapnow{margin:8px 0 4px}.n3k-all{display:block;width:100%;background:#EEF4FF;color:#1D4ED8;border:1.5px solid #BFDBFE;border-radius:12px;padding:12px 14px;font-weight:800;font-size:14px;margin:8px 0 0;cursor:pointer;font-family:inherit}.n3k-strip{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;background:#E8F6F8;border:1px solid #B6E0E6;border-radius:12px;padding:9px 12px;margin:0 0 10px;font-weight:700;font-size:13px;color:#0B4E57}.n3k-strip button{background:#fff;border:1.5px solid #0B6E7F;color:#0B6E7F;border-radius:999px;padding:5px 10px;font-weight:800;font-size:12px;cursor:pointer;font-family:inherit}.n3k-ring{fill:rgba(26,115,232,.06);stroke:#1A73E8;stroke-width:1.6;stroke-dasharray:6 5;opacity:.8;pointer-events:none}.n3k-me-halo{fill:#1A73E8;opacity:.18}.n3k-me-ring{fill:rgba(26,115,232,.22);stroke:#1A73E8;stroke-width:2}.n3k-me-dot{fill:#1A73E8;stroke:#fff;stroke-width:2.6}.n3k-me-text{fill:#1A73E8 !important}.n3k-mapcard{margin:0 0 14px}.n3k-maphead{display:flex;align-items:center;justify-content:space-between;margin:0 0 6px}.n3k-maptitle{font-size:15px;font-weight:900}.n3k-mapwrap{position:relative;width:100%;height:clamp(300px,46vh,420px);border-radius:14px;overflow:hidden;background:#E9F2F4;border:1px solid #CFE0E4;touch-action:none;cursor:grab}.n3k-tiles{position:absolute;inset:0;overflow:hidden;pointer-events:none}.n3k-tile{position:absolute;display:block;border:0;max-width:none;user-select:none;-webkit-user-drag:none}.n3k-svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.n3k-labels{position:absolute;inset:0;pointer-events:none}.n3k-pin{position:absolute;transform:translate(-50%,-50%);display:flex;align-items:center;gap:3px;background:rgba(255,255,255,.95);border:1.5px solid #0B6E7F;border-radius:999px;padding:2px 7px 2px 4px;font-size:11px;font-weight:800;color:#0B3B44;pointer-events:auto;cursor:pointer;font-family:inherit;white-space:nowrap;box-shadow:0 1px 4px rgba(0,0,0,.18)}.n3k-pin-d{width:8px;height:8px;border-radius:50%;background:#0B6E7F;display:inline-block}.n3k-attr{position:absolute;right:6px;bottom:5px;font-size:9px;font-weight:700;color:#33505A;background:rgba(255,255,255,.86);border-radius:6px;padding:1px 6px;text-decoration:none;z-index:6}body.n3k-geo .map-empty{display:none !important}body.n3k-geo .base-dot{fill:#1A73E8 !important;stroke:#fff !important}body.n3k-geo .base-halo{fill:#1A73E8 !important}body.n3k-geo .base-ring{stroke:#1A73E8 !important}body.n3k-geo .base-text{fill:#1A73E8 !important}body.n3k-search #g2NearBanner{display:none !important}body.n3k-miss-on .empty-note{display:none !important}.n3k-near-badge{display:inline-flex;align-items:center;gap:3px;background:#E8F1FF;color:#1D4ED8;border-radius:999px;padding:1px 8px;font-size:11px;font-weight:800;margin-left:6px;vertical-align:middle}';
    (document.head || document.documentElement).appendChild(st);
  } catch (e) {}
}
try { if (document.head) n3kStyle(); else document.addEventListener('DOMContentLoaded', n3kStyle); } catch (e) {}

var N3K_TOK = null;
function n3kTokens() {
  if (N3K_TOK) return N3K_TOK;
  var s = {};
  try {
    var arr = n3kPlaces() || [];
    for (var i = 0; i < arr.length; i++) {
      var names = n3kAreaNames(arr[i]) || [];
      for (var j = 0; j < names.length; j++) {
        var parts = String(names[j] || '').toLowerCase().split(/[\s·,\/|()\[\]–\-]+/);
        for (var k = 0; k < parts.length; k++) { var w = parts[k]; if (w.length >= 2) s[w] = 1; }
      }
    }
  } catch (e) {}
  N3K_TOK = Object.keys(s);
  return N3K_TOK;
}
/* 지역명이 검색어에 들어 있으면(부산·제주·명동·강릉·Tokyo …) 그 지역 결과를 그대로 보여 준다 */
function n3kRegionQ(q) {
  var s = String(q == null ? '' : q).trim().toLowerCase().replace(/\s+/g, ' ');
  if (s.length < 2) return false;
  var toks = n3kTokens();
  for (var i = 0; i < toks.length; i++) { var w = toks[i]; if (w === s || w.indexOf(s) === 0) return true; }
  return false;
}
function n3kHasQ() { return !!String((typeof state !== 'undefined' && state && state.q) || '').trim(); }
function n3kQText() {
  try { var el = document.getElementById('searchInput') || document.getElementById('qInput'); if (el && el.value && el.value.trim()) return el.value.trim(); } catch (e) {}
  return String((typeof state !== 'undefined' && state && state.q) || '').trim();
}
function n3kRegionPick() { return !!(typeof state !== 'undefined' && state && state.region && state.region !== 'all'); }
function n3kMapAll() { return N3K.showAll || n3kRegionQ(state.q) || n3kRegionPick(); }
function n3kNearOn() { return !!geoPos && !n3kRegionQ(state.q) && !n3kRegionPick(); }
function n3kNearMode() { return n3kNearOn() && !N3K.showAll; }
/* 목록 필터: 내 위치가 잡혀 있고 검색어가 있으면 3km 이내만 (지역명 검색·전국 보기는 예외) */
function n3kView(list) {
  if (!n3kNearMode() || !n3kHasQ()) return list;
  var out = [];
  for (var i = 0; i < list.length; i++) { if (n3kDist(list[i]) <= N3K.r) out.push(list[i]); }
  return out;
}
function n3kMissInfo(baseAll) {
  if (!n3kNearMode() || !n3kHasQ()) return null;
  var near = 0;
  for (var i = 0; i < baseAll.length; i++) { if (n3kDist(baseAll[i]) <= N3K.r) near++; }
  if (near > 0) return null;
  return { q: n3kQText(), total: baseAll.length };
}
function n3kZoomFor(lat, W, H) {
  var m = Math.min(W, H);
  var z = Math.log(156543.03392 * Math.cos(lat * Math.PI / 180) * m / (2 * N3K.r * 1000)) / Math.LN2;
  return Math.max(N3K.zMin, Math.min(N3K.zMax, z));
}
function n3kCenterMe(W, H) {
  var z = n3kZoomFor(geoPos.lat, W, H);
  state.mv = { lat: geoPos.lat, lng: geoPos.lng, z: z, custom: false };
  state.fitZ = z;
  return z;
}
function n3kRingPx(lat, z) { return (N3K.r * 1000) / (156543.03392 * Math.cos(lat * Math.PI / 180) / Math.pow(2, z)); }
function n3kMissHtml(info, url, isGoogle) {
  if (!info || !info.total) return '';
  var tx = n3kTx();
  return '<div class="n3k-miss" role="status"><p class="n3k-miss-t">' + n3kEsc(n3kFmt(tx.miss, { q: info.q })) + '</p>' +
    '<a class="g2-mapnow' + (isGoogle ? ' g' : '') + ' n3k-go" data-n3k="map" href="' + n3kEsc(url) + '" target="_blank" rel="noopener noreferrer">' + n3kEsc(n3kFmt(isGoogle ? tx.googleNow : tx.naverNow, { q: info.q })) + '</a>' +
    '<button type="button" class="n3k-all" data-n3k="all">' + n3kEsc(n3kFmt(tx.showAll, { n: info.total })) + '</button></div>';
}
function n3kStripHtml(baseAll, list) {
  if (!geoPos || !n3kHasQ() || n3kRegionQ(state.q)) return '';
  var tx = n3kTx(), q = n3kQText();
  var m = baseAll.length, n = list.length;
  if (N3K.showAll) {
    return '<div class="n3k-strip"><span>' + n3kEsc(n3kFmt(tx.allStrip, { q: q, n: n })) + '</span><button type="button" data-n3k="near">' + n3kEsc(tx.nearOnly) + '</button></div>';
  }
  if (!n) return '';
  if (m <= n) return '<div class="n3k-strip"><span>' + n3kEsc(n3kFmt(tx.nearStrip, { q: q, n: n })) + '</span></div>';
  return '<div class="n3k-strip"><span>' + n3kEsc(n3kFmt(tx.nearStrip, { q: q, n: n })) + '</span><button type="button" data-n3k="all">' + n3kEsc(n3kFmt(tx.seeAllNear, { m: m })) + '</button></div>';
}
function n3kSetShowAll(v) {
  N3K.showAll = !!v;
  try { state.mv.custom = false; } catch (e) {}
  if (typeof n3kAfterToggle === 'function') n3kAfterToggle();
}
function n3kToggle() {
  if (n3kRegionQ(state.q)) { if (typeof n3kClearQ === 'function') { n3kClearQ(); return; } }
  n3kSetShowAll(!N3K.showAll);
}
function n3kToggleSync() {
  try {
    var host = document.getElementById(typeof N3K_HOST !== 'undefined' ? N3K_HOST : 'mapWrap');
    var btn = document.getElementById('n3kToggle');
    if (!host) return;
    if (!geoPos) { if (btn) btn.hidden = true; return; }
    if (!btn) {
      btn = document.createElement('button'); btn.type = 'button'; btn.id = 'n3kToggle'; btn.className = 'n3k-toggle';
      btn.addEventListener('click', function (ev) { ev.preventDefault(); ev.stopPropagation(); n3kToggle(); });
      host.appendChild(btn);
    }
    var tx = n3kTx(), all = N3K.showAll || n3kRegionQ(state.q);
    var lab = all ? tx.nearBtn : tx.allBtn;
    if (btn.textContent !== lab) btn.textContent = lab;
    btn.setAttribute('aria-pressed', all ? 'true' : 'false');
    btn.setAttribute('aria-label', lab);
    btn.hidden = false;
  } catch (e) {}
}
function n3kChipHtml() { return geoPos ? '<span class="n3k-near-badge">📍 3km</span>' : ''; }
try { window.__N3K = { get: function () { return { lat: geoPos ? geoPos.lat : null, lng: geoPos ? geoPos.lng : null, approx: typeof geoApprox !== 'undefined' ? geoApprox : false, mv: state.mv, fitZ: state.fitZ, showAll: N3K.showAll, q: state.q, regionQ: n3kRegionQ(state.q), nearMode: n3kNearMode() }; }, toggle: n3kToggle, setShowAll: n3kSetShowAll }; } catch (e) {}

  var N3K_HOST = 'does-not-exist';
  function n3kPlaces() { return geoSpots(); }
  function n3kAreaNames(s) { return [s.sub || '']; }
  function n3kDist(s) { return geoHav(geoPos.lat, geoPos.lng, s.lat, s.lng); }
  function n3kRegionPick() { return false; }
  function n3kAfterToggle() { geoRender(); }

  geoRender = function () {
    var m = document.getElementById('geoModal'), card = document.getElementById('geoCard');
    if (!m || !card) return;
    var tx = geoTx(), kw = geoKeyword(), t2 = g2Tx(), ntx = n3kTx();
    card.setAttribute('aria-label', tx.title);
    var html = '<div class="geo-head"><h3 class="geo-title">' + geoEsc(tx.title) + '</h3>' +
      '<button type="button" class="geo-close" data-geo="close" aria-label="' + geoEsc(tx.close) + '">✕</button></div>' +
      '<div class="geo-body">';
    function mapNowBtn() {
      var isG = GEO_PRIMARY === 'google';
      return '<a class="g2-mapnow' + (isG ? ' g' : '') + '" data-geo-map="' + (isG ? 'google' : 'naver') + '" href="' + geoEsc(isG ? geoGoogleUrl(kw) : geoNaverUrl(kw)) + '" target="_blank" rel="noopener noreferrer">' + geoEsc(isG ? t2.mapNowG : t2.mapNowN) + '</a>';
    }
    if (geoBusy) {
      html += '<div class="geo-loading" role="status"><span class="geo-spin" aria-hidden="true"></span><span>' + geoEsc(geoIpRun ? t2.ipBusy : tx.loading) + '</span></div>';
    } else if (!geoPos) {
      var msg = geoErrType === 'denied' ? t2.errDenied : (geoErrType === 'nogeo' ? t2.errNoGeo : t2.errFailed);
      html += '<div class="geo-err"><p class="geo-err-b">' + geoEsc(msg) + '</p>' +
        '<div class="geo-actions"><button type="button" class="geo-retry" data-geo="retry">' + geoEsc(t2.retry) + '</button>' +
        '<button type="button" class="geo-ipbtn" data-geo="ip">' + geoEsc(t2.ipBtn) + '</button>' +
        '<button type="button" class="geo-close2" data-geo="close">' + geoEsc(t2.close) + '</button></div></div>' +
        mapNowBtn() + geoMapLinksHtml(kw);
    } else {
      var list = geoListItems(), near = [], far = [];
      for (var k = 0; k < list.length; k++) (list[k].km <= G2_R ? near : far).push(list[k]);
      var nearest = list.length ? list[0] : null;
      var showAll = !!N3K.showAll;
      if (geoApprox) html += '<p class="geo-loc"><span class="g2-approx">' + geoEsc(t2.approxBadge) + '</span> ' + geoEsc(t2.approxNote) + '</p>';
      if (!showAll && !near.length) {
        html += '<div class="g2-banner" role="status"><b>' + geoEsc(geoFmt(ntx.miss, { q: kw })) + '</b>' + (nearest ? '<span class="g2-banner-sub">' + geoEsc(geoFmt(t2.nearest, { name: nearest.s.name, km: geoDistText(nearest.km) })) + '</span>' : '') + '</div>' +
          '<a class="g2-mapnow" data-geo-map="naver" href="' + geoEsc(geoNaverUrl(kw)) + '" target="_blank" rel="noopener noreferrer">' + geoEsc(geoFmt(ntx.naverNow, { q: kw })) + '</a>' +
          (list.length ? '<button type="button" class="n3k-all" data-n3k="all">' + geoEsc(geoFmt(ntx.showAll, { n: list.length })) + '</button>' : '');
      } else if (!showAll) {
        html += '<div class="n3k-strip"><span>' + geoEsc(geoFmt(ntx.nearStrip, { q: kw, n: near.length })) + '</span>' + (far.length ? '<button type="button" data-n3k="all">' + geoEsc(geoFmt(ntx.showAll, { n: list.length })) + '</button>' : '') + '</div>';
        html += geoMapLinksHtml(kw);
      } else {
        html += '<div class="n3k-strip"><span>🗺️ ' + geoEsc(geoFmt(tx.count, { n: list.length })) + '</span><button type="button" data-n3k="near">' + geoEsc(ntx.nearOnly) + '</button></div>' + geoMapLinksHtml(kw);
      }
      html += '<p class="geo-note">' + geoEsc(t2.geoNote) + ' · ' + geoEsc(t2.etaNote) + '</p>';
      if (!list.length) html += '<p class="geo-empty">' + geoEsc(tx.empty) + '</p>';
      else {
        var maxN = Math.min(list.length, GEO_MAX), rank = 0, out = '';
        function rowHtml(it, rk) {
          var s = it.s;
          return '<li class="geo-item">' +
            '<button type="button" class="geo-open" data-geo="open" data-geo-id="' + geoEsc(s.id) + '">' +
              '<span class="geo-rank" aria-hidden="true">' + rk + '</span>' +
              '<span class="geo-txt"><span class="geo-name">' + geoEsc(s.name) + '</span>' +
              (s.sub ? '<span class="geo-sub">' + geoEsc(s.sub) + '</span>' : '') + '</span>' +
              '<span class="geo-dist">' + geoEsc(geoDistText(it.km)) + ' · ' + geoEsc(g2Eta(it.km)) + '</span>' +
            '</button>' + geoRowGo(s) + '</li>';
        }
        if (!showAll) {
          if (near.length) {
            out += '<div class="g2-sec">' + geoEsc(t2.nearH) + ' · ' + near.length + '</div><ol class="geo-list">';
            for (var i = 0; i < near.length && rank < maxN; i++) { rank++; out += rowHtml(near[i], rank); }
            out += '</ol>';
          }
        } else {
          if (near.length) {
            out += '<div class="g2-sec">' + geoEsc(t2.nearH) + ' · ' + near.length + '</div><ol class="geo-list">';
            for (var i2 = 0; i2 < near.length && rank < maxN; i2++) { rank++; out += rowHtml(near[i2], rank); }
            out += '</ol>';
          }
          if (far.length && rank < maxN) {
            out += '<div class="g2-sep">' + geoEsc(near.length ? t2.outside : (nearest ? geoFmt(t2.outsideN, { name: nearest.s.name, km: geoDistText(nearest.km) }) : t2.outside)) + '</div><ol class="geo-list">';
            for (var j = 0; j < far.length && rank < maxN; j++) { rank++; out += rowHtml(far[j], rank); }
            out += '</ol>';
          }
        }
        html += out;
        if (list.length > GEO_MAX && showAll) html += '<p class="geo-more">' + geoEsc(geoFmt(tx.more, { n: GEO_MAX, total: list.length })) + '</p>';
      }
    }
    html += '</div>';
    card.innerHTML = html;
  };
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-n3k]') : null; if (!b) return;
    var a = b.getAttribute('data-n3k'); if (a === 'all') n3kSetShowAll(true); else if (a === 'near') n3kSetShowAll(false);
  });
  var __n3kApplyMain = geoApplyPos;
  geoApplyPos = function (p) { N3K.showAll = false; return __n3kApplyMain.apply(this, arguments); };
})();
