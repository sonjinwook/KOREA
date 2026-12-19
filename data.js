/* ICN Landing — Korea Airport Guide · content & facts
   Facts verified against official airport / railway / Seoul Metro pages, Dec 2026.
   Sources: handoffs/✈️-인천공항-외국인-가이드-초안/drafts.md, handoffs/🌐-1편-7개국어-캡션-대본/captions_7langs.md
   Edit copy per language under "copy". Keep numbers identical across languages. */
window.KAG = {
  "langs": [
    { "code": "en", "label": "EN", "htmlLang": "en" }, { "code": "ja", "label": "日本語", "htmlLang": "ja" },
    { "code": "zh", "label": "中文", "htmlLang": "zh-Hans" }, { "code": "ko", "label": "한국어", "htmlLang": "ko" }
  ],
  "geo": {
    "t1": {
      "exits": 14,
      "halls": [
        { "l": "F", "t": 0.12 }, { "l": "E", "t": 0.272 }, { "l": "D", "t": 0.424 }, { "l": "C", "t": 0.576 },
        { "l": "B", "t": 0.728 }, { "l": "A", "t": 0.88 }
      ]
    },
    "t2": {
      "exits": 10,
      "halls": [
        { "l": "B", "t": 0.26 }, { "l": "A", "t": 0.74 }
      ]
    }
  },
  "pins": {
    "t1": {
      "t1-ex-woori": [
        { "k": "exit", "n": 6, "h": 0.2 }, { "k": "exit", "n": 11, "h": 0.2 }
      ],
      "t1-ex-hana": [
        { "k": "exit", "n": 4, "h": 0.2 }, { "k": "hall", "l": "E", "h": 0.46 }
      ],
      "t1-ex-kb": [
        { "k": "exit", "n": 9, "h": 0.2 }
      ],
      "t1-ex-kb-duty": [
        { "k": "hall", "l": "B", "h": 0.5 }
      ],
      "t1-atm-public": [
        { "k": "exit", "n": 4, "h": 0.38 }, { "k": "exit", "n": 6, "h": 0.38 }, { "k": "exit", "n": 9, "h": 0.38 },
        { "k": "exit", "n": 11, "h": 0.38 }
      ],
      "t1-atm-b1": [],
      "t1-sim-a": [
        { "k": "hall", "l": "A", "h": 0.62 }
      ],
      "t1-sim-f": [
        { "k": "hall", "l": "F", "h": 0.62 }
      ],
      "t1-cv-b": [
        { "k": "hall", "l": "B", "h": 0.28 }
      ],
      "t1-cv-e": [
        { "k": "hall", "l": "E", "h": 0.28 }
      ],
      "t1-cv-2": [
        { "k": "exit", "n": 2, "h": 0.3 }
      ],
      "t1-cv-13": [
        { "k": "exit", "n": 13, "h": 0.3 }
      ],
      "t1-lug-b": [],
      "t1-lug-n": [],
      "t1-wc-1f": [
        { "k": "hall", "l": "D", "h": 0.45 }
      ],
      "t1-wc-b1": [],
      "t1-info-5": [
        { "k": "exit", "n": 5, "h": 0.5 }
      ],
      "t1-info-10": [
        { "k": "exit", "n": 10, "h": 0.5 }
      ],
      "t1-businfo": [
        { "k": "exit", "n": 11, "h": 0.56 }, { "k": "exit", "n": 9, "h": 0.56 }
      ],
      "t1-arex": [],
      "t1-bus": []
    },
    "t2": {
      "t2-ex-woori": [
        { "k": "exit", "n": 7, "h": 0.18 }
      ],
      "t2-ex-kb": [
        { "k": "t", "t": 0.905, "h": 0.18 }
      ],
      "t2-ex-hana4": [
        { "k": "exit", "n": 4, "h": 0.18 }
      ],
      "t2-ex-hana10": [
        { "k": "exit", "n": 10, "h": 0.18 }
      ],
      "t2-atm-37": [
        { "k": "exit", "n": 3, "h": 0.38 }, { "k": "exit", "n": 7, "h": 0.38 }
      ],
      "t2-atm-b1": [],
      "t2-sim-4": [
        { "k": "exit", "n": 4, "h": 0.4 }
      ],
      "t2-sim-7": [
        { "k": "exit", "n": 7, "h": 0.58 }
      ],
      "t2-cv-a": [
        { "k": "hall", "l": "A", "h": 0.3 }
      ],
      "t2-cv-10": [
        { "k": "exit", "n": 10, "h": 0.38 }
      ],
      "t2-cv-center": [
        { "k": "t", "t": 0.5, "h": 0.3 }
      ],
      "t2-cv-b1": [],
      "t2-lug-g1-1f": [
        { "k": "exit", "n": 1, "h": 0.4 }
      ],
      "t2-lug-10": [
        { "k": "exit", "n": 10, "h": 0.58 }
      ],
      "t2-lug-g1-3f": [],
      "t2-wc-1f": [
        { "k": "t", "t": 0.42, "h": 0.5 }
      ],
      "t2-wc-b1": [],
      "t2-info": [
        { "k": "t", "t": 0.3, "h": 0.58 }, { "k": "t", "t": 0.7, "h": 0.58 }
      ],
      "t2-arex": [],
      "t2-bus": []
    }
  },
  "mapCards": {
    "t1": { "en": "assets/map-t1-en.png", "ja": "assets/map-t1-ja.png" },
    "t2": { "en": "assets/map-t2-en.png", "ja": "assets/map-t2-ja.png" }
  },
  "sources": [
    { "name": "Incheon Airport — Public transport (airport.kr)", "url": "https://www.airport.kr/ap_ko/971/subview.do" },
    { "name": "Incheon Airport — Bus search (airport.kr)", "url": "https://www.airport.kr/ap_ko/976/subview.do" },
    { "name": "Incheon Airport — Facilities: exchange, ATM, SIM, luggage, stores (airport.kr)", "url": "https://www.airport.kr/ap_ko/1008/subview.do" },
    { "name": "AREX — Express train (airportrailroad.com)", "url": "https://www.airportrailroad.com/train/express/introduce" },
    { "name": "AREX — All-stop train fares (airportrailroad.com)", "url": "https://www.airportrailroad.com/train/normal/fare" },
    { "name": "Seoul Metropolitan Government — Climate Card, short-term (news.seoul.go.kr)", "url": "https://news.seoul.go.kr/traffic/archives/510651" },
    { "name": "Gimpo Airport — official site (airport.co.kr)", "url": "https://www.airport.co.kr/gimpo/index.do" },
    { "name": "Jeju Airport — official site (airport.co.kr)", "url": "https://www.airport.co.kr/jeju/index.do" }
  ],
  "copy": {
    "en": {
      "meta": { "title": "ICN Landing — Korea Airport Guide" },
      "brandSub": "Korea Airport Guide",
      "langAria": "Language",
      "airportLabel": "Airport",
      "tabs": {
        "icn": { "city": "Incheon", "full": "Incheon International Airport" },
        "gmp": { "city": "Gimpo", "full": "Gimpo International Airport" },
        "cju": { "city": "Jeju", "full": "Jeju International Airport" }
      },
      "jump": {
        "aria": "On this page",
        "items": ["Videos", "Checklist", "Terminal maps", "To Seoul", "Seoul districts", "Transit cards", "Essentials"]
      },
      "verifiedChip": "Verified against official airport & rail pages · Dec 2026",
      "hero": {
        "kicker": "Incheon International Airport · ICN",
        "h1a": "Just landed at Incheon?",
        "h1b": "Your first 5 minutes, sorted.",
        "lead": "Cash, a SIM, a T-money card and the train to Seoul — where to go in Terminal 1 and Terminal 2, at a glance.",
        "stats": [
          { "big": "43 / 51 min", "label": "AREX Express to Seoul Station — T1 / T2" },
          { "big": "₩13,000", "label": "Express adult ticket" },
          { "big": "5 steps", "label": "from the gate to the train" }
        ],
        "t1line": "T1 · Halls A–F · Exits 1–14",
        "t2line": "T2 · Halls A–B · Exits 1–10"
      },
      "chk": {
        "title": "Your 5-minute arrival checklist",
        "sub": "Tap a step when it’s done — your ticks are saved on this device.",
        "progress": "{n} of 5 done",
        "reset": "Reset",
        "terminal": "Terminal",
        "t1": "Terminal 1",
        "t2": "Terminal 2",
        "footnote": "Restrooms: 1F arrivals area and B1 Transportation Center — follow the signs.",
        "tipLabel": "Tip",
        "warnLabel": "Heads-up",
        "items": [
          {
            "id": "exchange",
            "no": "1",
            "title": "Get won — exchange & ATM",
            "lead": "24h options first; daytime counters run 06:00–22:00.",
            "t1": [
              "Woori Bank — 24h, near Exits 6 & 11",
              "24h ATMs — near Exits 4, 6, 9, 11; also B1 by the AREX ticket machines",
              "Daytime (06:00–22:00): Hana near Exit 4 · KB near Exit 9"
            ],
            "t2": [
              "Woori Bank — 24h, near Exit 7", "24h ATMs — near Exits 3 & 7; also B1 east, inside Woori Bank",
              "Daytime (06:00–22:00): KB between Exits 1–2 · Hana near Exit 4 · Hana near Exit 10"
            ]
          },
          {
            "id": "sim",
            "no": "2",
            "title": "Get online — SIM & eSIM",
            "lead": "Carrier booths are on 1F. Have your passport ready.",
            "t1": ["Near Hall A — KT · SKT · LG U+ (06:00–22:00)", "Near Hall F — KT · SKT · LG U+ (24h)"],
            "t2": ["Near Exit 4 — KT (24h) · LG U+ (24h)", "Near Exit 7 — SKT (24h) · LG U+ (06:00–22:00)"]
          },
          {
            "id": "tmoney",
            "no": "3",
            "title": "Get a T-money card — 24h convenience stores",
            "lead": "Cards cost about ₩3,000–5,000 and you top up separately (mostly cash).",
            "t1": ["CU — near Halls B & E, and near Exits 2 & 13 (all 24h)"],
            "t2": ["GS25 — near Hall A (24h)", "CU — near Exit 10, 1F center, and B1 Transportation Center (all 24h)"],
            "tip": "No cash? B1 AREX station vending machines sell a preloaded T-money card for ₩15,000 (₩5,000 card + ₩10,000 credit) — pay by cash or credit card.",
            "warn": "Climate Card (short-term) is NOT sold or topped up at Incheon Airport — start with T-money."
          },
          {
            "id": "luggage",
            "no": "4",
            "title": "Store your luggage",
            "lead": "Left-luggage counters are on the departures level (3F) or by Gate 1.",
            "t1": ["Jimcari — 3F near Check-in B (07:00–21:00)", "Jimcari — 3F near Check-in N (24h)"],
            "t2": [
              "Hanjin Express — 1F near Gate 1, west end (07:00–21:00)", "Left luggage — 1F near Exit 10 (07:00–21:00)",
              "Hanjin Express — 3F near Gate 1, west end (24h)"
            ]
          },
          {
            "id": "transit",
            "no": "5",
            "title": "Head to the train or bus — B1 Transportation Center",
            "lead": "AREX trains leave from B1 in both terminals.",
            "t1": [
              "AREX Express & All-stop — B1 Transportation Center",
              "Airport buses — 1F bays 3–13 · ticket counters & 24h kiosks on 1F"
            ],
            "t2": [
              "AREX Express & All-stop — B1 Transportation Center",
              "Airport buses — B1 bus terminal, bays 6–44 · ticket counter 04:00–24:00, 24h kiosks"
            ]
          }
        ]
      },
      "map": {
        "title": "Terminal maps",
        "sub": "1F arrivals at a glance. Pick a category or a place — its pin lights up on the map.",
        "cats": {
          "all": "All",
          "exchange": "Exchange",
          "atm": "ATM",
          "sim": "SIM & eSIM",
          "convenience": "24h store",
          "luggage": "Luggage",
          "restroom": "Restrooms",
          "info": "Info",
          "transit": "Train & bus"
        },
        "floorNote": "The map shows 1F arrivals (public area). B1 and 3F places are in the list below.",
        "selectedLabel": "Selected",
        "listTitle": "Places on this map",
        "cardTitle": "Full-size map card",
        "cardSub": "The same terminal map as a shareable card — English and Japanese.",
        "cardEn": "English",
        "cardJa": "日本語",
        "open": "Open full size",
        "close": "Close",
        "svgAria": "{term} arrivals map — exits and key facilities",
        "floorStrip": {
          "t1": "B1: AREX trains · 1F curbside: airport bus bays 3–13 · 3F: check-in & luggage",
          "t2": "B1: AREX trains · airport bus bays 6–44 · CU (center) · 3F: check-in & luggage"
        },
        "places": {
          "t1": [
            { "id": "t1-ex-woori", "cat": "exchange", "floor": "1F", "time": "24h", "name": "Woori Bank", "where": "near Exits 6 & 11" },
            { "id": "t1-ex-hana", "cat": "exchange", "floor": "1F", "time": "06:00–22:00", "name": "Hana Bank", "where": "near Exit 4 · also inside baggage claim at Hall E" },
            { "id": "t1-ex-kb", "cat": "exchange", "floor": "1F", "time": "06:00–22:00", "name": "KB Kookmin Bank", "where": "near Exit 9" },
            { "id": "t1-ex-kb-duty", "cat": "exchange", "floor": "1F", "time": "24h", "name": "KB Kookmin Bank (duty-free)", "where": "duty-free area near Hall B" },
            { "id": "t1-atm-public", "cat": "atm", "floor": "1F", "time": "24h", "name": "Public ATMs", "where": "near Exits 4, 6, 9, 11" },
            { "id": "t1-atm-b1", "cat": "atm", "floor": "B1", "time": "24h", "name": "Public ATM", "where": "near the AREX all-stop ticket machines" },
            { "id": "t1-sim-a", "cat": "sim", "floor": "1F", "time": "06:00–22:00", "name": "KT · SKT · LG U+", "where": "near Hall A" },
            { "id": "t1-sim-f", "cat": "sim", "floor": "1F", "time": "24h", "name": "KT · SKT · LG U+", "where": "near Hall F" },
            { "id": "t1-cv-b", "cat": "convenience", "floor": "1F", "time": "24h", "name": "CU", "where": "near Hall B" },
            { "id": "t1-cv-e", "cat": "convenience", "floor": "1F", "time": "24h", "name": "CU", "where": "near Hall E" },
            { "id": "t1-cv-2", "cat": "convenience", "floor": "1F", "time": "24h", "name": "CU", "where": "near Exit 2" },
            { "id": "t1-cv-13", "cat": "convenience", "floor": "1F", "time": "24h", "name": "CU", "where": "near Exit 13" },
            { "id": "t1-lug-b", "cat": "luggage", "floor": "3F", "time": "07:00–21:00", "name": "Jimcari left luggage", "where": "near Check-in B" },
            { "id": "t1-lug-n", "cat": "luggage", "floor": "3F", "time": "24h", "name": "Jimcari left luggage", "where": "near Check-in N" },
            { "id": "t1-wc-1f", "cat": "restroom", "floor": "1F", "time": "", "name": "Restrooms", "where": "near every arrival hall (A–F)" },
            { "id": "t1-wc-b1", "cat": "restroom", "floor": "B1", "time": "", "name": "Restrooms", "where": "B1 Transportation Center" },
            { "id": "t1-info-5", "cat": "info", "floor": "1F", "time": "24h", "name": "Information desk", "where": "near Exit 5" },
            { "id": "t1-info-10", "cat": "info", "floor": "1F", "time": "24h", "name": "Information desk", "where": "near Exit 10" },
            { "id": "t1-businfo", "cat": "info", "floor": "1F", "time": "06:00–22:00 · 24h", "name": "Airport bus information", "where": "Exit 11 (06:00–22:00) · Exit 9 (24h)" },
            { "id": "t1-arex", "cat": "transit", "floor": "B1", "time": "", "name": "AREX — Express & All-stop", "where": "B1 Transportation Center" },
            { "id": "t1-bus", "cat": "transit", "floor": "1F", "time": "", "name": "Airport buses", "where": "1F bus bays 3–13 · ticket counters & 24h kiosks on 1F" }
          ],
          "t2": [
            { "id": "t2-ex-woori", "cat": "exchange", "floor": "1F", "time": "24h", "name": "Woori Bank", "where": "near Exit 7" },
            { "id": "t2-ex-kb", "cat": "exchange", "floor": "1F", "time": "06:00–22:00", "name": "KB Kookmin Bank", "where": "between Exits 1 & 2" },
            { "id": "t2-ex-hana4", "cat": "exchange", "floor": "1F", "time": "06:00–22:00", "name": "Hana Bank", "where": "near Exit 4" },
            { "id": "t2-ex-hana10", "cat": "exchange", "floor": "1F", "time": "06:00–22:00", "name": "Hana Bank", "where": "near Exit 10" },
            { "id": "t2-atm-37", "cat": "atm", "floor": "1F", "time": "24h", "name": "Public ATMs", "where": "near Exits 3 & 7" },
            { "id": "t2-atm-b1", "cat": "atm", "floor": "B1", "time": "24h", "name": "Public ATM", "where": "B1 east, inside Woori Bank branch" },
            { "id": "t2-sim-4", "cat": "sim", "floor": "1F", "time": "24h", "name": "KT · LG U+", "where": "near Exit 4" },
            { "id": "t2-sim-7", "cat": "sim", "floor": "1F", "time": "24h · LG U+ 06:00–22:00", "name": "SKT · LG U+", "where": "near Exit 7" },
            { "id": "t2-cv-a", "cat": "convenience", "floor": "1F", "time": "24h", "name": "GS25", "where": "near Hall A" },
            { "id": "t2-cv-10", "cat": "convenience", "floor": "1F", "time": "24h", "name": "CU", "where": "near Exit 10" },
            { "id": "t2-cv-center", "cat": "convenience", "floor": "1F", "time": "24h", "name": "CU", "where": "1F center" },
            { "id": "t2-cv-b1", "cat": "convenience", "floor": "B1", "time": "24h", "name": "CU", "where": "B1 Transportation Center (center)" },
            { "id": "t2-lug-g1-1f", "cat": "luggage", "floor": "1F", "time": "07:00–21:00", "name": "Hanjin Express left luggage", "where": "near Gate 1 (west end)" },
            { "id": "t2-lug-10", "cat": "luggage", "floor": "1F", "time": "07:00–21:00", "name": "Left luggage", "where": "near Exit 10" },
            { "id": "t2-lug-g1-3f", "cat": "luggage", "floor": "3F", "time": "24h", "name": "Hanjin Express left luggage", "where": "near Gate 1 (west end)" },
            { "id": "t2-wc-1f", "cat": "restroom", "floor": "1F", "time": "", "name": "Restrooms", "where": "1F arrivals area" },
            { "id": "t2-wc-b1", "cat": "restroom", "floor": "B1", "time": "24h", "name": "Restrooms", "where": "B1 Transportation Center" },
            { "id": "t2-info", "cat": "info", "floor": "1F", "time": "", "name": "Information desks (2)", "where": "1F arrivals hall" },
            { "id": "t2-arex", "cat": "transit", "floor": "B1", "time": "", "name": "AREX — Express & All-stop", "where": "B1 Transportation Center" },
            { "id": "t2-bus", "cat": "transit", "floor": "B1", "time": "", "name": "Airport bus terminal", "where": "B1 bays 6–44 · ticket counter 04:00–24:00 · 24h kiosks" }
          ]
        }
      },
      "seoul": {
        "title": "Getting to Seoul — AREX vs limousine",
        "sub": "Three ways out of Incheon. Pick by where you’re staying and how much luggage you have.",
        "cols": ["AREX Express", "AREX All-stop", "Airport limousine"],
        "colTags": ["Fastest", "Cheapest", "Near your hotel"],
        "rowLabels": [
          "To Seoul Station", "Adult fare", "Seat & ticket", "Stops", "Board at", "First / last train", "Frequency",
          "Best for"
        ],
        "rows": [
          [
            "T1 43 min · T2 51 min", "T1 59 min · T2 66 min (some trains +2–6 min)",
            "Depends on traffic — check your route"
          ],
          [
            "₩13,000 (child ₩9,500)",
            "T1 ₩4,750 · T2 ₩5,350 with T-money (one-way ticket +₩100; ₩500 deposit refunded at destination)",
            "₩17,000–18,000 (varies by route)"
          ],
          [
            "Reserved seat. Separate ticket — T-money not accepted.", "Free seating. Tap T-money.",
            "Buy a ticket at a counter or kiosk — don’t just tap T-money."
          ],
          [
            "Non-stop", "Gimpo Airport · Magongnaru · DMC · Hongdae · Gongdeok · Seoul Station",
            "A stop near your hotel — see the routes below"
          ],
          [
            "B1 Transportation Center — Express customer centre", "B1 Transportation Center — all-stop gates",
            "T1: 1F bays 3–13 · T2: B1 bays 6–44"
          ],
          [
            "From the airport: first T2 05:16 · T1 05:24 / last T2 22:40 · T1 22:48",
            "Check the timetable for your station", "Varies by route — check airport.kr Bus Search"
          ],
          [
            "56 trains a day · about every 35 min on average, 11:00–18:00", "More frequent than the Express",
            "Varies by route"
          ],
          [
            "Fastest to Seoul Station; easiest with luggage",
            "Cheapest; best for Hongdae & Gongdeok (get off at Hongdae)", "When a stop is near your hotel"
          ]
        ],
        "quickTitle": "Quick pick",
        "quick": [
          "Cheapest to Seoul Station → All-stop (₩4,750 from T1)",
          "Fastest, with a guaranteed seat → Express (43 min from T1)",
          "Staying in Hongdae or Gongdeok → All-stop, get off there",
          "Hotel near a limousine stop → check the routes below"
        ],
        "routesTitle": "Airport limousine routes & bays",
        "routeCols": ["Destination", "Route", "T1 bay", "T2 bay", "Adult"],
        "routeNote": "T1 bay numbers are bus bays, not exit numbers. Operator and airport.kr route pages, Dec 2026 — re-check on the day at airport.kr → Bus Search.",
        "routes": [
          { "dest": "Myeongdong", "no": "6015", "t1": "5 (5B-2)", "t2": "28", "fare": "₩17,000", "via": "Myeongdong Stn terminus · via Chungjeongno, Gongdeok, Mapo" },
          { "dest": "Gangnam · COEX · Samsung Stn", "no": "6703", "t1": "3 (3B)", "t2": "19", "fare": "₩18,000", "via": "via Sinnonhyeon, Bongeunsa, Samsung Stn, Yeoksam, Nonhyeon" },
          { "dest": "Yeoksam · Gangnam Stn · Express Bus Terminal", "no": "6020", "t1": "4 (4A/4B)", "t2": "16", "fare": "₩17,000", "via": "Yeoksam Stn terminus · via Gangnam, Gyodae, Express Bus Terminal" },
          { "dest": "Jamsil Stn", "no": "6200", "t1": "4 (4A/4B)", "t2": "14", "fare": "₩17,000", "via": "Jamsil Stn terminus · via Cheonho, Gangdong-gu Office" },
          { "dest": "Samsung Stn (City Airport)", "no": "6103", "t1": "7", "t2": "21", "fare": "₩18,000", "via": "direct to Samsung Stn · COEX (City Airport)" },
          { "dest": "Wangsimni Stn", "no": "6010", "t1": "5", "t2": "32", "fare": "₩17,000", "via": "via Hannam, Dongbuichon" },
          { "dest": "Cheongnyangni Stn", "no": "6002", "t1": "6", "t2": "30", "fare": "₩17,000", "via": "via Dongdaemun, Jongno, Sinchon, Hapjeong" },
          { "dest": "Sindorim · Mokdong", "no": "6018", "t1": "5", "t2": "32", "fare": "₩17,000", "via": "via Omokgyo, Mokdong" }
        ]
      },
      "transit": {
        "title": "T-money vs Climate Card",
        "sub": "Which transit card to buy at the airport — and the one you can’t buy here.",
        "cols": ["T-money", "Climate Card · short-term"],
        "colTags": ["Buy at the airport", "Seoul only"],
        "rowLabels": [
          "What it is", "Price", "At Incheon Airport", "Board AREX at the airport?", "Where it works",
          "Paying as a visitor", "When it starts", "Best for"
        ],
        "rows": [
          ["Stored-value card — pay per ride", "Unlimited Seoul subway & city buses for 1–7 days"],
          [
            "Card ≈ ₩3,000–5,000 + top-up",
            "Card ₩3,000 + 1 day ₩5,000 · 2 days ₩8,000 · 3 days ₩10,000 · 5 days ₩15,000 · 7 days ₩20,000"
          ],
          [
            "Sold at 24h CU/GS25. Preloaded card ₩15,000 (₩5,000 card + ₩10,000 credit) at B1 AREX station vending machines — cash or credit card.",
            "NOT sold and NOT topped up at Incheon Airport. Buy at Seoul Metro Line 1–8 station machines, or nearby convenience stores in Seoul."
          ],
          [
            "Yes — all-stop trains (the Express train needs its own ticket)",
            "No — you can’t board at the airport. Only ride from Seoul toward the airport and exit at T1/T2. Not valid on the Express, limousine or wide-area buses."
          ],
          [
            "Subways, buses, taxis and convenience stores across Korea",
            "Seoul Metro + Seoul city & village buses only. Not Shinbundang, GTX, subway outside Seoul, or airport/wide-area buses."
          ],
          [
            "Top-up is mostly cash. The preloaded airport card accepts credit cards.",
            "Overseas Visa/Master accepted at Line 1–8 machines since Mar 2026 (~3.7% fee). Android 12+ can use the mobile card; iPhone needs the physical card."
          ],
          ["From the moment you top up", "The day you top up is Day 1 — no advance top-up"],
          ["1–2 days in Seoul, or taking the airport bus or a taxi", "3+ days in Seoul, riding 2+ times a day"]
        ],
        "warn": "At Incheon Airport you cannot buy or top up a Climate Card — and you can’t board the AREX with one. Start with T-money.",
        "buyTitle": "Where to buy T-money at the airport",
        "buyRows": [
          "24h CU / GS25 — T1: Halls B & E, Exits 2 & 13 · T2: Hall A, Exit 10, 1F centre, B1 centre",
          "B1 AREX station vending machines — preloaded card ₩15,000 (₩5,000 card + ₩10,000 credit) · cash or credit card"
        ],
        "breakTitle": "Break-even at a ₩1,550 subway fare",
        "breakRows": [
          "1 day ₩5,000 ≈ 3.2 rides", "3 days ₩10,000 ≈ 6.5 rides (≈ 2.2 a day)",
          "5 days ₩15,000 ≈ 9.7 rides (≈ 1.9 a day)", "7 days ₩20,000 ≈ 12.9 rides (≈ 1.8 a day)"
        ],
        "breakNote": "Card price (₩3,000) not included. Seoul subway base fare about ₩1,550 (2026).",
        "rule": "Rule of thumb: 1–2 days in Seoul, or an airport bus/taxi → T-money. 3+ days riding twice a day → Climate Card."
      },
      "cards": {
        "title": "Travel essentials",
        "sub": "The few things worth booking before you land.",
        "badge": "Partner link · coming soon",
        "items": [
          { "tag": "eSIM", "title": "Korea eSIM — online the moment you land", "text": "Install it before you fly and switch it on when the wheels touch down. No queue at the carrier booth.", "cta": "See eSIM plans", "service": "Korea eSIM plans" },
          { "tag": "AREX", "title": "AREX Express ticket — Seoul Station in 43 min", "text": "Reserved seat, no stops. It needs its own ticket (T-money doesn’t work). Book ahead for the early morning trains.", "cta": "Book Express ticket", "service": "AREX Express tickets" },
          { "tag": "Limousine", "title": "Airport limousine — a stop near your hotel", "text": "Route 6015 Myeongdong, 6703 Gangnam · COEX, 6200 Jamsil and more. Check which bay your route uses — T1 1F, T2 B1.", "cta": "See limousine routes", "service": "airport limousine tickets" },
          { "tag": "Pickup", "title": "Private pickup — a driver waiting at arrivals", "text": "For late-night arrivals or a lot of luggage. Meet in the 1F arrivals hall.", "cta": "Compare pickups", "service": "private airport pickups" }
        ],
        "disclosure": "When partner links go live we may earn a commission, at no extra cost to you. It never changes what we recommend.",
        "modalTitle": "Partner link not connected yet",
        "modalText": "This is a preview build. Once the site goes live, this button will open our booking partner’s page for “{service}” — an affiliate link.",
        "modalClose": "Got it"
      },
      "gmp": {
        "kicker": "Gimpo International Airport · GMP",
        "h1": "Gimpo Airport (GMP)",
        "h1b": "Seoul’s close-in airport.",
        "lead": "Gimpo sits at the edge of Seoul — Line 5, Line 9 and AREX leave from the domestic terminal, and a free shuttle links the two terminals.",
        "soon": "Guide in preparation — core facts below",
        "sections": [
          {
            "title": "Getting into Seoul",
            "rows": [
              [
                "Subway & AREX",
                "Take the escalator down from the west side of Domestic 1F to Gimpo Airport station — Line 5 · Line 9 · AREX (also Gimpo Goldline & Seohae line)."
              ],
              [
                "AREX all-stop fares from Gimpo Airport (adult, T-money)",
                "Seoul Station ₩1,750 · Gongdeok ₩1,750 · Hongdae ₩1,650 · DMC ₩1,650 · Magongnaru ₩1,550"
              ],
              ["Express train", "AREX Express does not stop at Gimpo Airport."],
              ["Line 5", "Yeouido · Gwanghwamun · Jongno 3-ga · Dongdaemun History & Culture Park · Olympic Park"],
              ["Line 9", "Dangsan · Yeouido · Express Bus Terminal · Sinnonhyeon · Sports Complex · Olympic Park"]
            ]
          },
          {
            "title": "Between the terminals",
            "rows": [
              [
                "Free airport shuttle",
                "Domestic and International terminals are separate buildings. Passenger + cargo shuttle 06:00–23:00 · passenger-only shuttle 08:00–23:00."
              ],
              [
                "Frequency",
                "Passenger-only every 12–15 min · passenger + cargo every 15–20 min 07:00–20:00 (every 25 min outside those hours)."
              ],
              [
                "Where to catch it",
                "International 1F: out of Gate 1, turn right → stop 5 · Domestic 1F: out of Gate 4, turn left → stop 8"
              ]
            ]
          },
          {
            "title": "Buses & taxis",
            "rows": [
              ["Intercity buses", "11-1 · 11-2 · 11-3 · 11-4 — Domestic 1F west, near Gate 1"],
              [
                "City buses",
                "Domestic 1F east stops 2–6 (terminus & Seoul-bound) · west stops 9–10 (Ilsan & Incheon-bound)"
              ],
              ["Limousine", "Across the crosswalk, stops 12–15"],
              ["Taxi", "Domestic Gates 6 & 8 → cross the crosswalk to the taxi stand"]
            ]
          },
          {
            "title": "Incheon (ICN) ↔ Gimpo (GMP)",
            "rows": [
              [
                "AREX all-stop train",
                "T1 → Gimpo Airport ₩4,350 · T2 → Gimpo Airport ₩4,950 (adult, T-money). Travel time isn’t shown on the official page — check on the day."
              ],
              ["Express train", "Does not stop at Gimpo Airport."]
            ]
          }
        ],
        "soonTitle": "Coming in the full guide",
        "soonList": [
          "Gimpo 5-minute checklist", "Terminal map & bus stop map", "Limousine routes & fares",
          "ICN ↔ GMP transfer walk-through"
        ]
      },
      "cju": {
        "kicker": "Jeju International Airport · CJU",
        "h1": "Jeju Airport (CJU)",
        "h1b": "Five gates, five ways out.",
        "lead": "Which gate you leave by decides your bus, taxi, limousine or rental-car shuttle. One glance is enough.",
        "soon": "Guide in preparation — core facts below",
        "gateWord": "Gate",
        "gatesTitle": "Gate by gate (1F)",
        "gates": [
          {
            "gate": "2",
            "title": "City & intercity buses",
            "rows": [
              "City and intercity bus stops are right outside the door.",
              "Night buses 3001 · 3003 · 3004 also stop at Gates 2 & 5 (3003 runs weekdays only).",
              "City tour bus 1111 from Gate 2 — day pass ₩12,000 · single ₩5,000 · no service on Mondays."
            ]
          },
          {
            "gate": "3",
            "title": "Taxi & rental-car shuttle",
            "rows": [
              "Cross the crosswalk in front → taxi stand.",
              "Rental-car shuttle: exit Gate 3 or 5 → crosswalk → follow the “Way to Rental Car House” signs → check your rental company’s bay number."
            ]
          },
          {
            "gate": "4",
            "title": "Express buses 800 · 800-1 · 801",
            "rows": [
              "Stop ⑤ (Pyeonghwa-ro) in front of Gate 4 → Seogwipo Bus Terminal etc.",
              "Fares ₩1,300–5,000 · route 800 runs 06:50–20:15, every 40–80 min."
            ]
          },
          {
            "gate": "5",
            "title": "Limousine 600 · 601 & rental-car shuttle",
            "rows": [
              "Turn right 10 m from the door → limousine stop.",
              "600 → Seogwipo KAL Hotel · every 50 min — fares ₩1,300–5,500.",
              "601 → ICC Jeju · every 20–60 min — fares ₩1,300–5,500.",
              "Rental-car shuttle also leaves from Gate 3 or 5."
            ]
          }
        ],
        "goodTitle": "Good to know",
        "good": [
          "No cash on most Jeju buses since July 2024 — bring a transit card (T-money or another nationwide prepaid card).",
          "Luggage storage: International 1F 06:00–22:00 · International 3F 06:00–21:20 (airport facility list). The Jimcari operator lists 1F Gate 5, 06:00–21:30 — check on site.",
          "Night buses 3001 · 3003 · 3004 stop at Gates 2 & 5 — 3003 runs weekdays only."
        ],
        "verifyTitle": "Still being verified — check on the day",
        "verifyList": [
          "Rental-car shuttle bays by company (ask the rental company)", "Where to buy and top up a transit card at CJU",
          "Luggage storage rates", "Limousine 600 · 601 first and last times",
          "Walk between the International and Domestic 1F arrivals"
        ],
        "soonTitle": "Coming in the full guide",
        "soonList": [
          "Jeju 5-minute checklist", "Luggage storage rates & exact locations", "Limousine 600 · 601 timetable",
          "Rental-car shuttle bays by company", "Transit card top-up at CJU"
        ]
      },
      "footer": {
        "verified": "Verified against official airport, AREX & Seoul Metro pages — December 2026. Hours, fares and stops can change; check the signs on the day.",
        "sourcesTitle": "Official sources",
        "disclosure": "When partner links go live we may earn a commission, at no extra cost to you. It never changes what we recommend.",
        "preview": "Preview build · Dec 2026 · ICN Landing — Korea Airport Guide"
      },
      "videos": {
        "title": "Videos by nationality — pick one, read every step",
        "sub": "Choose your language, then tap the video. Its section-by-section guide opens below, and every step jumps to that scene in the video.",
        "catLabel": "Nationality / language",
        "soonBadge": "Soon",
        "videoTitle": "Incheon Airport arrival — 5-minute checklist (map edition)",
        "videoMeta": "Incheon (ICN) · T1 & T2 · 10 scenes",
        "pickHint": "Tap to open its guide",
        "selectedTag": "Selected",
        "stepsTitle": "Section by section",
        "stepsSub": "Tap a time chip — the video jumps to that scene and plays.",
        "seekAria": "Play the video from {t}",
        "nowPlaying": "Now playing",
        "guideLocked": "Tap the video card above to open its section guide.",
        "inProductionTitle": "The {name} video is coming soon",
        "inProductionBody": "The {name} version is being recorded. Its section guide is already available below in {name}.",
        "upcomingTitle": "{name} — coming in an update",
        "upcomingBody": "The {name} video and section guide are being prepared. English and Japanese are ready to watch now.",
        "upcomingCta": "Watch the English video",
        "nextTitle": "Next updates",
        "nextList": [
          "Gimpo (GMP) and Jeju (CJU) airport videos, by nationality", "French · German · Italian · Russian versions",
          "New Seoul districts, added one by one as they are verified"
        ],
        "playerNote": "Slide edition of the short — 10 scenes with the original narration. Tap a time chip to jump to that scene.",
        "playAria": "Play narration",
        "pauseAria": "Pause narration",
        "sceneOf": "Scene {n} of {total}"
      },
      "hubs": {
        "title": "Getting to Seoul districts — Myeongdong · Itaewon · Jongno · Seoul Station · Suseo",
        "sub": "From Incheon Airport (ICN). Only verified routes are listed — new districts and details are added as we check them.",
        "tabLabel": "Seoul districts",
        "fromLabel": "From ICN",
        "soonTitle": "Being verified · coming in an update",
        "sourceNote": "Routes, fares and times checked against airport.kr, AREX, Seoul Metro and the bus operators, Dec 2026. Stops and times can change — re-check on the day.",
        "items": {
          "myeongdong": {
            "name": "Myeongdong",
            "tag": "Limousine 6015 · AREX + Line 4",
            "lead": "Limousine 6015 ends at Myeongdong Station. By train, take AREX to Seoul Station and change to Line 4.",
            "routes": [
              { "label": "Airport limousine 6015", "time": "Depends on traffic — check your route", "fare": "₩17,000", "where": "T1: 1F bay 5 (5B-2) · T2: B1 bay 28", "note": "Myeongdong Stn terminus · via Chungjeongno, Gongdeok, Mapo · buy a ticket at a counter or kiosk (don't just tap T-money)." },
              { "label": "AREX + Line 4", "time": "AREX to Seoul Station → Line 4 to Myeongdong", "fare": "All-stop T1 ₩4,750 · T2 ₩5,350 · Express ₩13,000", "where": "AREX: B1 Transportation Center → Seoul Station", "note": "Get off at Seoul Station and transfer to Line 4 toward Myeongdong." }
            ],
            "pending": ["Route 6015 first / last bus times and stop position — being checked"]
          },
          "itaewon": {
            "name": "Itaewon",
            "tag": "AREX + Line 6 · Limousine 6702",
            "lead": "The direct Itaewon limousine (6030) is suspended. Take AREX all-stop to Gongdeok and change to Line 6 — or limousine 6702 to the Itaewon 2-dong stop.",
            "notice": "Limousine 6030 (Hannam-dong · Itaewon · Yongsan) is suspended — the operator extended the suspension to March 3, 2027 (notice of Aug 27, 2026). Don't wait for it.",
            "routes": [
              { "label": "AREX All-stop + Line 6", "time": "AREX to Gongdeok → Line 6 to Itaewon", "fare": "T1 ₩4,750 · T2 ₩5,350 with T-money", "where": "B1 Transportation Center — all-stop gates", "note": "All-stop only: the Express train runs non-stop to Seoul Station. Gongdeok Station connects to Lines 5 & 6 — change to Line 6 toward Itaewon." },
              { "label": "Airport limousine 6702 (Namsan / Dongdaemun)", "time": "From the airport: T1 06:05–23:05 · T2 05:45–22:45 · every 35–45 min", "fare": "₩18,000 (child ₩12,000)", "where": "T1: 1F bay 3B · T2: B1 bay 18", "note": "Korea Airport Limousine. Stops include 'Itaewon 2-dong Community Service Center' and 'Namsan (Grand Hyatt Seoul Hotel)' — up the hill from Itaewon Station. Bay numbers from airport.kr bus data, Dec 2026 — check the sign on the day." }
            ],
            "pending": ["Walking route from the 6702 stop to Itaewon Station — being added"]
          },
          "jongno": {
            "name": "Jongno",
            "tag": "Limousine 6002 · AREX + Line 1",
            "lead": "Limousine 6002 runs through Jongno to Cheongnyangni Station. By train, take AREX to Seoul Station and change to Line 1.",
            "routes": [
              { "label": "Airport limousine 6002", "time": "", "fare": "₩17,000", "where": "T1: 1F bay 6 · T2: B1 bay 30", "note": "To Cheongnyangni Stn · via Dongdaemun, Jongno, Sinchon, Hapjeong · buy a ticket at a counter or kiosk. Bay numbers and fare from airport.kr route pages (Dec 2026) — re-check on the day." },
              { "label": "AREX + Line 1", "time": "AREX to Seoul Station → Line 1 toward Jonggak / Jongno 3-ga", "fare": "All-stop T1 ₩4,750 · T2 ₩5,350 · Express ₩13,000", "where": "AREX: B1 Transportation Center → Seoul Station", "note": "Get off at Seoul Station and transfer to Line 1." }
            ],
            "pending": ["Exact 6002 stop names in the Jongno area — being added"]
          },
          "seoul": {
            "name": "Seoul Station",
            "tag": "AREX terminus · Lines 1 & 4 · KTX",
            "lead": "The Airport Railroad ends at Seoul Station — the fastest, most predictable way into central Seoul. Lines 1 & 4 and the KTX continue from here.",
            "routes": [
              { "label": "AREX Express", "time": "T1 43 min · T2 51 min", "fare": "₩13,000 (child ₩9,500)", "where": "B1 Transportation Center — Express customer centre", "note": "Reserved seat · separate ticket (T-money not accepted) · from the airport first T2 05:16 / T1 05:24, last T2 22:40 / T1 22:48 · 56 trains a day, about every 35 min on average 11:00–18:00." },
              { "label": "AREX All-stop", "time": "T1 59 min · T2 66 min (some trains +2–6 min)", "fare": "T1 ₩4,750 · T2 ₩5,350 with T-money", "where": "B1 Transportation Center — all-stop gates", "note": "Cheapest · stops at Gimpo Airport, Magongnaru, DMC, Hongdae, Gongdeok, Seoul Station · one-way ticket +₩100, ₩500 deposit refunded at the destination." },
              { "label": "Transfer at Seoul Station", "time": "", "fare": "", "where": "Line 1 · Line 4 · KTX · Gyeongui line", "note": "For City Hall, Myeongdong and Dongdaemun, transfer here to Line 1 or Line 4." }
            ],
            "pending": ["Taxi and late-night options after the last train — being added"]
          },
          "suseo": {
            "name": "Suseo Station",
            "tag": "SRT · Line 3 · Suin–Bundang line",
            "lead": "Suseo is the SRT high-speed rail terminal in Gangnam. Limousine 6300 runs from Incheon Airport; by train, take AREX and continue on the subway.",
            "routes": [
              { "label": "Airport limousine 6300", "time": "From the airport: first 05:50 · last 23:07 · 42 runs a day, every 15–60 min", "fare": "₩17,000 (child ₩11,000)", "where": "T1: 1F bays 4A–4B · T2: B1 bays 14–16", "note": "Seoul Airport Limousine (to Gangil Riverpark 10-danji / Misagangbyeon) · stops at Suseo Station (Hyundai Venture-Ville) · buy a ticket at a counter or kiosk." },
              { "label": "AREX + Line 3", "time": "AREX to Seoul Station → Line 4 to Chungmuro → Line 3 to Suseo", "fare": "All-stop T1 ₩4,750 · T2 ₩5,350 with T-money", "where": "AREX: B1 Transportation Center → Seoul Station", "note": "SRT, Line 3 and the Suin–Bundang line meet at Suseo Station (SR official). Subway travel time and fare — being checked." }
            ],
            "pending": [
              "Walking route between the 6300 stop and the SRT / subway entrance — being added",
              "Subway-only time and fare from Incheon — being checked"
            ]
          }
        }
      }
    },
    "ja": {
      "meta": { "title": "ICN Landing — 韓国 空港ガイド" },
      "brandSub": "韓国 空港ガイド",
      "langAria": "言語",
      "airportLabel": "空港",
      "tabs": {
        "icn": { "city": "仁川", "full": "仁川国際空港" },
        "gmp": { "city": "金浦", "full": "金浦国際空港" },
        "cju": { "city": "済州", "full": "済州国際空港" }
      },
      "jump": {
        "aria": "このページ内",
        "items": ["動画", "チェックリスト", "ターミナルマップ", "ソウルへ", "ソウル主要エリア", "交通カード", "お役立ち"]
      },
      "verifiedChip": "空港・鉄道の公式ページで確認 · 2026年12月",
      "hero": {
        "kicker": "仁川国際空港 · ICN",
        "h1a": "仁川空港に着いたら？",
        "h1b": "最初の5分をこれで解決。",
        "lead": "両替、SIM、T-money カード、ソウル行きの電車——T1・T2 のどこで何をするかを一目で。",
        "stats": [
          { "big": "43 / 51分", "label": "空港鉄道 直通列車でソウル駅まで — T1 / T2" }, { "big": "₩13,000", "label": "直通列車 大人運賃" },
          { "big": "5ステップ", "label": "到着から乗車までのチェック" }
        ],
        "t1line": "T1 · 到着ロビー A〜F · 出口 1〜14",
        "t2line": "T2 · 到着ロビー A〜B · 出口 1〜10"
      },
      "chk": {
        "title": "到着後5分チェックリスト",
        "sub": "終わったステップをタップ。チェックはこの端末に保存されます。",
        "progress": "{n} / 5 完了",
        "reset": "リセット",
        "terminal": "ターミナル",
        "t1": "第1ターミナル",
        "t2": "第2ターミナル",
        "footnote": "トイレ：1階到着エリアと地下1階交通センター。案内表示に従ってください。",
        "tipLabel": "ヒント",
        "warnLabel": "注意",
        "items": [
          {
            "id": "exchange",
            "no": "1",
            "title": "現金（ウォン）を用意 — 両替・ATM",
            "lead": "まずは24時間の場所から。昼間営業の窓口は 06:00〜22:00。",
            "t1": [
              "ウリ銀行 — 24時間、6・11番出口付近", "24時間ATM — 4・6・9・11番出口付近、地下1階の空港鉄道券売機の近くにも",
              "昼間（06:00〜22:00）：ハナ 4番出口付近 · KB 9番出口付近"
            ],
            "t2": [
              "ウリ銀行 — 24時間、7番出口付近", "24時間ATM — 3・7番出口付近、地下1階東側のウリ銀行内にも",
              "昼間（06:00〜22:00）：KB 1〜2番出口の間 · ハナ 4番出口付近 · ハナ 10番出口付近"
            ]
          },
          {
            "id": "sim",
            "no": "2",
            "title": "ネットにつなぐ — SIM・eSIM",
            "lead": "通信キャリアのブースは1階。パスポートを用意して。",
            "t1": ["Aロビー付近 — KT · SKT · LG U+（06:00〜22:00）", "Fロビー付近 — KT · SKT · LG U+（24時間）"],
            "t2": ["4番出口付近 — KT（24時間）· LG U+（24時間）", "7番出口付近 — SKT（24時間）· LG U+（06:00〜22:00）"]
          },
          {
            "id": "tmoney",
            "no": "3",
            "title": "T-money カードを買う — 24時間コンビニ",
            "lead": "カード代は約3,000〜5,000ウォン、チャージは別（ほぼ現金）。",
            "t1": ["CU — B・Eロビー付近、2・13番出口付近（すべて24時間）"],
            "t2": ["GS25 — Aロビー付近（24時間）", "CU — 10番出口付近・1階中央・地下1階交通センター（すべて24時間）"],
            "tip": "現金がない？地下1階の空港鉄道駅の自販機で、チャージ済み T-money カードが 15,000 ウォン（カード 5,000＋チャージ 10,000）。現金またはクレジットカードで買えます。",
            "warn": "気候同行カード（短期券）は仁川空港では販売・チャージできません。まずは T-money を。"
          },
          {
            "id": "luggage",
            "no": "4",
            "title": "荷物を預ける",
            "lead": "荷物預かりは3階（出発階）または1番ゲート付近。",
            "t1": ["ジムキャリー — 3階 B チェックインカウンター付近（07:00〜21:00）", "ジムキャリー — 3階 N チェックインカウンター付近（24時間）"],
            "t2": [
              "ハジン宅配（Hanjin Express）— 1階 1番ゲート付近・西端（07:00〜21:00）", "荷物預かり — 1階 10番出口付近（07:00〜21:00）",
              "ハジン宅配（Hanjin Express）— 3階 1番ゲート付近・西端（24時間）"
            ]
          },
          {
            "id": "transit",
            "no": "5",
            "title": "電車・バスへ — 地下1階 交通センター",
            "lead": "空港鉄道は両ターミナルとも地下1階から。",
            "t1": ["空港鉄道 直通・一般列車 — 地下1階 交通センター", "空港バス — 1階 バス乗り場 3〜13 · 1階に券売所と24時間券売機"],
            "t2": ["空港鉄道 直通・一般列車 — 地下1階 交通センター", "空港バス — 地下1階 バスターミナル 6〜44番のりば · 有人窓口 04:00〜24:00、24時間券売機は地下1階"]
          }
        ]
      },
      "map": {
        "title": "ターミナルマップ",
        "sub": "1階到着ロビーを一目で。カテゴリか場所を選ぶと、ピンがマップ上で光ります。",
        "cats": {
          "all": "すべて",
          "exchange": "両替",
          "atm": "ATM",
          "sim": "SIM・eSIM",
          "convenience": "24時間コンビニ",
          "luggage": "荷物預かり",
          "restroom": "トイレ",
          "info": "案内",
          "transit": "電車・バス"
        },
        "floorNote": "マップは1階到着ロビー（一般エリア）です。地下1階・3階の場所は下のリストに表示しています。",
        "selectedLabel": "選択中",
        "listTitle": "このマップの場所",
        "cardTitle": "大判マップカード",
        "cardSub": "同じターミナルマップをカード画像で — 英語・日本語版。",
        "cardEn": "English",
        "cardJa": "日本語",
        "open": "拡大して見る",
        "close": "閉じる",
        "svgAria": "{term} 到着ロビーマップ — 出口と主な施設",
        "floorStrip": { "t1": "地下1階：空港鉄道 · 1階屋外：空港バス乗り場 3〜13 · 3階：チェックイン・荷物預かり", "t2": "地下1階：空港鉄道 · 空港バス乗り場 6〜44 · CU（中央）· 3階：チェックイン・荷物預かり" },
        "places": {
          "t1": [
            { "id": "t1-ex-woori", "cat": "exchange", "floor": "1F", "time": "24時間", "name": "ウリ銀行", "where": "6・11番出口付近" },
            { "id": "t1-ex-hana", "cat": "exchange", "floor": "1F", "time": "06:00–22:00", "name": "ハナ銀行", "where": "4番出口付近 · Eロビー手荷物受取所内にも" },
            { "id": "t1-ex-kb", "cat": "exchange", "floor": "1F", "time": "06:00–22:00", "name": "KB国民銀行", "where": "9番出口付近" },
            { "id": "t1-ex-kb-duty", "cat": "exchange", "floor": "1F", "time": "24時間", "name": "KB国民銀行（免税エリア）", "where": "Bロビー付近の免税エリア" },
            { "id": "t1-atm-public", "cat": "atm", "floor": "1F", "time": "24時間", "name": "公共ATM", "where": "4・6・9・11番出口付近" },
            { "id": "t1-atm-b1", "cat": "atm", "floor": "B1", "time": "24時間", "name": "公共ATM", "where": "空港鉄道 一般列車券売機の近く" },
            { "id": "t1-sim-a", "cat": "sim", "floor": "1F", "time": "06:00–22:00", "name": "KT · SKT · LG U+", "where": "Aロビー付近" },
            { "id": "t1-sim-f", "cat": "sim", "floor": "1F", "time": "24時間", "name": "KT · SKT · LG U+", "where": "Fロビー付近" },
            { "id": "t1-cv-b", "cat": "convenience", "floor": "1F", "time": "24時間", "name": "CU", "where": "Bロビー付近" },
            { "id": "t1-cv-e", "cat": "convenience", "floor": "1F", "time": "24時間", "name": "CU", "where": "Eロビー付近" },
            { "id": "t1-cv-2", "cat": "convenience", "floor": "1F", "time": "24時間", "name": "CU", "where": "2番出口付近" },
            { "id": "t1-cv-13", "cat": "convenience", "floor": "1F", "time": "24時間", "name": "CU", "where": "13番出口付近" },
            { "id": "t1-lug-b", "cat": "luggage", "floor": "3F", "time": "07:00–21:00", "name": "ジムキャリー（荷物預かり）", "where": "B チェックインカウンター付近" },
            { "id": "t1-lug-n", "cat": "luggage", "floor": "3F", "time": "24時間", "name": "ジムキャリー（荷物預かり）", "where": "N チェックインカウンター付近" },
            { "id": "t1-wc-1f", "cat": "restroom", "floor": "1F", "time": "", "name": "トイレ", "where": "各到着ロビー（A〜F）付近" },
            { "id": "t1-wc-b1", "cat": "restroom", "floor": "B1", "time": "", "name": "トイレ", "where": "地下1階 交通センター" },
            { "id": "t1-info-5", "cat": "info", "floor": "1F", "time": "24時間", "name": "案内カウンター", "where": "5番出口付近" },
            { "id": "t1-info-10", "cat": "info", "floor": "1F", "time": "24時間", "name": "案内カウンター", "where": "10番出口付近" },
            { "id": "t1-businfo", "cat": "info", "floor": "1F", "time": "06:00–22:00 · 24時間", "name": "空港バス案内", "where": "11番出口（06:00〜22:00）· 9番出口（24時間）" },
            { "id": "t1-arex", "cat": "transit", "floor": "B1", "time": "", "name": "空港鉄道（AREX）直通・一般列車", "where": "地下1階 交通センター" },
            { "id": "t1-bus", "cat": "transit", "floor": "1F", "time": "", "name": "空港バス", "where": "1階 バス乗り場 3〜13 · 1階に券売所と24時間券売機" }
          ],
          "t2": [
            { "id": "t2-ex-woori", "cat": "exchange", "floor": "1F", "time": "24時間", "name": "ウリ銀行", "where": "7番出口付近" },
            { "id": "t2-ex-kb", "cat": "exchange", "floor": "1F", "time": "06:00–22:00", "name": "KB国民銀行", "where": "1・2番出口の間" },
            { "id": "t2-ex-hana4", "cat": "exchange", "floor": "1F", "time": "06:00–22:00", "name": "ハナ銀行", "where": "4番出口付近" },
            { "id": "t2-ex-hana10", "cat": "exchange", "floor": "1F", "time": "06:00–22:00", "name": "ハナ銀行", "where": "10番出口付近" },
            { "id": "t2-atm-37", "cat": "atm", "floor": "1F", "time": "24時間", "name": "公共ATM", "where": "3・7番出口付近" },
            { "id": "t2-atm-b1", "cat": "atm", "floor": "B1", "time": "24時間", "name": "公共ATM", "where": "地下1階 東側 ウリ銀行支店内" },
            { "id": "t2-sim-4", "cat": "sim", "floor": "1F", "time": "24時間", "name": "KT · LG U+", "where": "4番出口付近" },
            { "id": "t2-sim-7", "cat": "sim", "floor": "1F", "time": "24時間 · LG U+ 06:00–22:00", "name": "SKT · LG U+", "where": "7番出口付近" },
            { "id": "t2-cv-a", "cat": "convenience", "floor": "1F", "time": "24時間", "name": "GS25", "where": "Aロビー付近" },
            { "id": "t2-cv-10", "cat": "convenience", "floor": "1F", "time": "24時間", "name": "CU", "where": "10番出口付近" },
            { "id": "t2-cv-center", "cat": "convenience", "floor": "1F", "time": "24時間", "name": "CU", "where": "1階中央" },
            { "id": "t2-cv-b1", "cat": "convenience", "floor": "B1", "time": "24時間", "name": "CU", "where": "地下1階 交通センター（中央）" },
            { "id": "t2-lug-g1-1f", "cat": "luggage", "floor": "1F", "time": "07:00–21:00", "name": "ハジン宅配（荷物預かり）", "where": "1番ゲート付近（西端）" },
            { "id": "t2-lug-10", "cat": "luggage", "floor": "1F", "time": "07:00–21:00", "name": "荷物預かり", "where": "10番出口付近" },
            { "id": "t2-lug-g1-3f", "cat": "luggage", "floor": "3F", "time": "24時間", "name": "ハジン宅配（荷物預かり）", "where": "1番ゲート付近（西端）" },
            { "id": "t2-wc-1f", "cat": "restroom", "floor": "1F", "time": "", "name": "トイレ", "where": "1階 到着エリア" },
            { "id": "t2-wc-b1", "cat": "restroom", "floor": "B1", "time": "24時間", "name": "トイレ", "where": "地下1階 交通センター" },
            { "id": "t2-info", "cat": "info", "floor": "1F", "time": "", "name": "案内カウンター（2か所）", "where": "1階 到着ロビー" },
            { "id": "t2-arex", "cat": "transit", "floor": "B1", "time": "", "name": "空港鉄道（AREX）直通・一般列車", "where": "地下1階 交通センター" },
            { "id": "t2-bus", "cat": "transit", "floor": "B1", "time": "", "name": "空港バスターミナル", "where": "地下1階 6〜44番のりば · 有人窓口 04:00〜24:00 · 24時間券売機" }
          ]
        }
      },
      "seoul": {
        "title": "ソウルへ — 空港鉄道 vs リムジンバス",
        "sub": "仁川からソウルへの3つの方法。滞在場所と荷物の量で選びましょう。",
        "cols": ["AREX 直通列車", "AREX 一般列車", "空港リムジンバス"],
        "colTags": ["最速", "最安", "ホテル近くに停車"],
        "rowLabels": ["ソウル駅まで", "大人運賃", "座席・切符", "停車駅", "乗り場", "始発・終電", "運行間隔", "おすすめ"],
        "rows": [
          ["T1 43分 · T2 51分", "T1 59分 · T2 66分（列車により+2〜6分）", "道路状況による — 利用路線を確認"],
          [
            "₩13,000（子ども ₩9,500）", "T-money で T1 ₩4,750 · T2 ₩5,350（1回券は+₩100、₩500 の保証金は降車駅で返金）",
            "₩17,000〜18,000（路線により異なる）"
          ],
          ["指定席。専用切符が必要 — T-money 不可", "自由席。T-money をタッチ", "窓口・券売機で切符を購入。T-money での直接乗車はできません"],
          ["無停車", "金浦空港 · マゴンナル · DMC · 弘大入口 · 孔徳 · ソウル駅", "ホテル近くの停留所 — 下の路線一覧を確認"],
          ["地下1階 交通センター — 直通列車案内センター", "地下1階 交通センター — 一般列車改札", "T1：1階 バス乗り場 3〜13 · T2：地下1階 バス乗り場 6〜44"],
          ["空港発：始発 T2 05:16 · T1 05:24 ／ 終電 T2 22:40 · T1 22:48", "駅・曜日ごとの時刻表を確認", "路線による — airport.kr バス検索で確認"],
          ["1日56本 · 11:00〜18:00 は平均約35分間隔", "直通列車より本数が多い", "路線による"],
          ["ソウル駅まで最速。荷物が多い人に", "最安。弘大・孔徳に便利（弘大で降車）", "ホテルの近くに停留所があるとき"]
        ],
        "quickTitle": "早見表",
        "quick": [
          "ソウル駅まで安く行くなら → 一般列車（T1 から ₩4,750）", "最速・座席確約なら → 直通列車（T1 から43分）", "弘大・孔徳に泊まるなら → 一般列車でそのまま降車",
          "ホテルの近くにリムジン停留所があれば → 下の路線を見る"
        ],
        "routesTitle": "空港リムジンの路線・乗り場",
        "routeCols": ["目的地", "路線", "T1乗り場", "T2乗り場", "大人"],
        "routeNote": "T1 の乗り場番号はバスのりばの番号で、出口番号ではありません。運行会社と airport.kr の路線ページ（2026年12月）に基づく情報です。当日は airport.kr → バス検索で再確認してください。",
        "routes": [
          { "dest": "明洞", "no": "6015", "t1": "5 (5B-2)", "t2": "28", "fare": "₩17,000", "via": "明洞駅終点 · 忠正路・孔徳・麻浦経由" },
          { "dest": "江南・COEX・三成駅", "no": "6703", "t1": "3 (3B)", "t2": "19", "fare": "₩18,000", "via": "新論峴・ボネサ・三成駅・駅三・論峴経由" },
          { "dest": "駅三・江南駅・高速ターミナル", "no": "6020", "t1": "4 (4A/4B)", "t2": "16", "fare": "₩17,000", "via": "駅三駅終点 · 江南・教大・高速ターミナル経由" },
          { "dest": "蚕室駅", "no": "6200", "t1": "4 (4A/4B)", "t2": "14", "fare": "₩17,000", "via": "蚕室駅終点 · 千戸・江東区庁経由" },
          { "dest": "三成駅（都心空港）", "no": "6103", "t1": "7", "t2": "21", "fare": "₩18,000", "via": "三成駅・COEX（都心空港）へ直行" },
          { "dest": "往十里駅", "no": "6010", "t1": "5", "t2": "32", "fare": "₩17,000", "via": "漢南・東部二村経由" },
          { "dest": "清凉里駅", "no": "6002", "t1": "6", "t2": "30", "fare": "₩17,000", "via": "東大門・鍾路・新村・合井経由" },
          { "dest": "新道林・木洞", "no": "6018", "t1": "5", "t2": "32", "fare": "₩17,000", "via": "梧木橋・木洞経由" }
        ]
      },
      "transit": {
        "title": "T-money vs 気候同行カード",
        "sub": "空港で買うべき交通カードと、ここでは買えないカード。",
        "cols": ["T-money", "気候同行カード（短期券）"],
        "colTags": ["空港で買える", "ソウル市内のみ"],
        "rowLabels": ["種類", "料金", "仁川空港で買える？", "空港で空港鉄道に乗れる？", "使える範囲", "海外からの支払い", "利用開始日", "おすすめ"],
        "rows": [
          ["プリペイド式 — 乗るたびに運賃を差し引く", "ソウルの地下鉄・市内バスが1〜7日間乗り放題"],
          ["カード約 ₩3,000〜5,000 ＋ チャージ", "カード ₩3,000 ＋ 1日 ₩5,000 · 2日 ₩8,000 · 3日 ₩10,000 · 5日 ₩15,000 · 7日 ₩20,000"],
          [
            "24時間の CU・GS25 で販売。地下1階の空港鉄道駅の自販機でチャージ済みカード ₩15,000（カード ₩5,000＋チャージ ₩10,000）— 現金・クレジットカード可",
            "仁川空港では販売もチャージもできません。ソウル交通公社 1〜8号線の駅の券売機、またはソウル市内のコンビニで購入。"
          ],
          ["乗れる — 一般列車（直通列車は専用切符が必要）", "乗れない — 空港からは乗車できません。ソウルから空港へ向かって T1・T2 で降りる形のみ。直通列車・リムジンバス・広域バスは対象外。"],
          ["全国の地下鉄・バス・タクシー・コンビニ", "ソウルの地下鉄とソウル市の市内・マウルバスのみ。新盆唐線・GTX・ソウル以外の地下鉄・空港/広域バスは対象外。"],
          [
            "チャージはほぼ現金。空港のチャージ済みカードはクレジットカード可",
            "2026年3月から 1〜8号線の券売機で海外発行の Visa/Master が利用可（手数料約3.7%）。Android 12以上はモバイルカード、iPhone は実物カードのみ。"
          ],
          ["チャージした瞬間から", "チャージした日が1日目 — 事前チャージ不可"],
          ["ソウルに1〜2日、または空港バス・タクシーを使う", "ソウルに3日以上、1日2回以上乗る"]
        ],
        "warn": "仁川空港では気候同行カードの購入・チャージができず、空港鉄道にも乗れません。まずは T-money を。",
        "buyTitle": "空港での T-money 購入場所",
        "buyRows": [
          "24時間の CU・GS25 — T1：B・Eロビー、2・13番出口 · T2：Aロビー、10番出口、1階中央、地下1階中央",
          "地下1階 空港鉄道駅の自販機 — チャージ済みカード ₩15,000（カード ₩5,000＋チャージ ₩10,000）· 現金・クレジットカード可"
        ],
        "breakTitle": "地下鉄基本運賃 ₩1,550 での損益分岐",
        "breakRows": [
          "1日 ₩5,000 ≈ 3.2回", "3日 ₩10,000 ≈ 6.5回（1日約2.2回）", "5日 ₩15,000 ≈ 9.7回（1日約1.9回）", "7日 ₩20,000 ≈ 12.9回（1日約1.8回）"
        ],
        "breakNote": "カード代（₩3,000）は含みません。ソウル地下鉄の基本運賃は約 ₩1,550（2026年）。",
        "rule": "目安：ソウル1〜2日、または空港バス・タクシー利用なら T-money。3日以上・1日2回以上乗るなら気候同行カード。"
      },
      "cards": {
        "title": "旅の準備（お役立ち）",
        "sub": "着く前に予約しておくと便利なもの。",
        "badge": "提携リンク · 準備中",
        "items": [
          { "tag": "eSIM", "title": "韓国 eSIM — 着陸した瞬間にオンライン", "text": "出国前にインストールして、着陸したらオンにするだけ。通信キャリアのブースに並ばずに済みます。", "cta": "eSIM プランを見る", "service": "韓国 eSIM プラン" },
          { "tag": "AREX", "title": "AREX 直通列車チケット — ソウル駅まで43分", "text": "指定席・無停車。専用切符が必要です（T-money 不可）。早朝の列車は事前予約がおすすめ。", "cta": "直通列車を予約", "service": "AREX 直通列車チケット" },
          { "tag": "リムジン", "title": "空港リムジン — ホテル近くの停留所へ", "text": "6015 明洞、6703 江南・COEX、6200 蚕室など。乗り場は T1 は1階、T2 は地下1階 — 路線ののりばを確認。", "cta": "リムジン路線を見る", "service": "空港リムジンチケット" },
          { "tag": "送迎", "title": "プライベート送迎 — 到着ロビーでドライバーがお出迎え", "text": "深夜便や荷物が多いときに。1階到着ロビーで合流。", "cta": "送迎サービスを比較", "service": "プライベート送迎" }
        ],
        "disclosure": "提携リンクが公開されると、予約時に当サイトが手数料を受け取る場合があります（お客様の追加負担はありません）。おすすめの内容は変わりません。",
        "modalTitle": "提携リンクはまだ接続されていません",
        "modalText": "これはプレビュー版です。公開後、このボタンは「{service}」の予約パートナーのページ（アフィリエイトリンク）を開きます。",
        "modalClose": "わかりました"
      },
      "gmp": {
        "kicker": "金浦国際空港 · GMP",
        "h1": "金浦空港（GMP）",
        "h1b": "ソウルに一番近い空港。",
        "lead": "金浦はソウルのすぐ外。国内線ターミナルの1階から5号線・9号線・空港鉄道（AREX）に乗れ、無料シャトルバスが2つのターミナルを結びます。",
        "soon": "ガイド準備中 — 主要情報のみ掲載",
        "sections": [
          {
            "title": "ソウル市内へ",
            "rows": [
              ["地下鉄・空港鉄道", "国内線1階の西側エスカレーターで地下へ。金浦空港駅 — 5号線・9号線・AREX（金浦ゴールドライン・西海線も）"],
              ["金浦空港からの AREX 一般列車運賃（大人・交通カード）", "ソウル駅 ₩1,750 · 孔徳 ₩1,750 · 弘大入口 ₩1,650 · DMC ₩1,650 · マゴンナル ₩1,550"],
              ["直通列車", "AREX 直通列車は金浦空港に停まりません。"],
              ["5号線", "汝矣島 · 光化門 · 鍾路3街 · 東大門歴史文化公園 · オリンピック公園"],
              ["9号線", "堂山 · 汝矣島 · 高速ターミナル · 新論峴 · 総合運動場 · オリンピック公園"]
            ]
          },
          {
            "title": "ターミナル間の移動",
            "rows": [
              ["無料シャトルバス", "国内線と国際線は別の建物です。旅客＋貨物 06:00〜23:00 · 旅客専用 08:00〜23:00。"],
              ["間隔", "旅客専用 12〜15分間隔 · 旅客＋貨物 07:00〜20:00 は 15〜20分間隔（それ以外は25分）。"],
              ["乗り場", "国際線1階：1番ゲートを出て右 → 5番のりば · 国内線1階：4番ゲートを出て左 → 8番のりば"]
            ]
          },
          {
            "title": "バス・タクシー",
            "rows": [
              ["市外バス", "11-1 · 11-2 · 11-3 · 11-4 — 国内線1階 西側、1番ゲート付近"],
              ["市内バス", "国内線1階 東側 2〜6番のりば（終点・ソウル行き）· 西側 9〜10番のりば（一山・仁川行き）"],
              ["リムジン", "横断歩道を渡った向かい側、12〜15番のりば"],
              ["タクシー", "国内線 6・8番ゲート → 横断歩道を渡ってタクシー乗り場へ"]
            ]
          },
          {
            "title": "仁川（ICN）↔ 金浦（GMP）",
            "rows": [
              ["AREX 一般列車", "T1 → 金浦空港 ₩4,350 · T2 → 金浦空港 ₩4,950（大人・交通カード）。所要時間は公式ページに記載なし — 当日確認してください。"],
              ["直通列車", "金浦空港には停まりません。"]
            ]
          }
        ],
        "soonTitle": "完全版ガイドで追加予定",
        "soonList": ["金浦の5分チェックリスト", "ターミナルマップ・バス乗り場マップ", "リムジン路線・運賃", "ICN ↔ GMP 乗り継ぎガイド"]
      },
      "cju": {
        "kicker": "済州国際空港 · CJU",
        "h1": "済州空港（CJU）",
        "h1b": "5つのゲート、5つの出口。",
        "lead": "どのゲートから出るかで、バス・タクシー・リムジン・レンタカーの送迎が決まります。ひと目でわかる早見表。",
        "soon": "ガイド準備中 — 主要情報のみ掲載",
        "gateWord": "ゲート",
        "gatesTitle": "ゲート別（1階）",
        "gates": [
          {
            "gate": "2",
            "title": "市内・市外バス",
            "rows": [
              "出てすぐ目の前が市内・市外バスのりば。", "深夜バス 3001 · 3003 · 3004 も 2・5番ゲート前に停車（3003 は平日のみ）。",
              "2番ゲート前から市内観光バス 1111 — 1日券 ₩12,000 · 1回 ₩5,000 · 月曜は運休。"
            ]
          },
          {
            "gate": "3",
            "title": "タクシー・レンタカー送迎",
            "rows": ["目の前の横断歩道を渡るとタクシー乗り場。", "レンタカー送迎：3番または5番ゲート → 横断歩道 → 「レンタカーハウスへ」の表示に従い、予約会社の乗り場番号を確認。"]
          },
          {
            "gate": "4",
            "title": "急行バス 800 · 800-1 · 801",
            "rows": ["4番ゲート前 ⑤ 急行バス（平和路）のりば → 西帰浦バスターミナルなど。", "運賃 ₩1,300〜5,000 · 800番は 06:50〜20:15、40〜80分間隔。"]
          },
          {
            "gate": "5",
            "title": "リムジン 600 · 601・レンタカー送迎",
            "rows": [
              "ゲートを出て右へ10m → リムジンのりば。", "600 → 西帰浦 KAL ホテル · 50分間隔 — 運賃 ₩1,300〜5,500。",
              "601 → 済州国際コンベンションセンター（ICC）· 20〜60分間隔 — 運賃 ₩1,300〜5,500。", "レンタカー送迎も 3・5番ゲートから出ます。"
            ]
          }
        ],
        "goodTitle": "知っておきたいこと",
        "good": [
          "2024年7月以降、済州のバスの多くは現金不可 — 交通カード（T-money などの全国共通プリペイドカード）を用意。",
          "荷物預かり：国際線1階 06:00〜22:00 · 国際線3階 06:00〜21:20（空港施設一覧）。運営会社（ジムキャリー）は「1階 5番ゲート、06:00〜21:30」と表記 — 現地で確認してください。",
          "深夜バス 3001 · 3003 · 3004 は 2・5番ゲート前に停車 — 3003 は平日のみ。"
        ],
        "verifyTitle": "確認中 — 当日は現地で",
        "verifyList": [
          "会社別レンタカー送迎のりば（予約会社に確認）", "済州空港で交通カードを買える・チャージできる場所", "荷物預かりの料金", "リムジン 600 · 601 の始発・終電", "国際線1階と国内線1階の徒歩動線"
        ],
        "soonTitle": "完全版ガイドで追加予定",
        "soonList": ["済州の5分チェックリスト", "荷物預かりの料金と詳しい場所", "リムジン 600 · 601 の時刻表", "会社別レンタカー送迎のりば", "済州空港での交通カード購入・チャージ"]
      },
      "footer": {
        "verified": "空港・AREX・ソウル交通公社の公式ページで確認（2026年12月）。営業時間・運賃・乗り場は変わる場合があります。当日は現地の表示をご確認ください。",
        "sourcesTitle": "公式ソース",
        "disclosure": "提携リンクが公開されると、予約時に当サイトが手数料を受け取る場合があります（お客様の追加負担はありません）。おすすめの内容は変わりません。",
        "preview": "プレビュー版 · 2026年12月 · ICN Landing — 韓国 空港ガイド"
      },
      "videos": {
        "title": "国籍別の動画 — 選ぶとステップ解説が開きます",
        "sub": "言語を選んで、動画をタップしてください。下にセクションごとの解説が開き、各ステップからその場面へ飛べます。",
        "catLabel": "国籍・言語",
        "soonBadge": "準備中",
        "videoTitle": "仁川空港 到着後5分チェックリスト（地図版）",
        "videoMeta": "仁川（ICN）· T1・T2 · 全10シーン",
        "pickHint": "タップで解説を開く",
        "selectedTag": "選択中",
        "stepsTitle": "セクション別の解説",
        "stepsSub": "時間チップをタップすると、動画のその場面へ飛んで再生します。",
        "seekAria": "{t} から動画を再生",
        "nowPlaying": "再生中",
        "guideLocked": "上の動画カードをタップすると、セクション別の解説が開きます。",
        "inProductionTitle": "{name}版の動画は準備中です",
        "inProductionBody": "{name}版の動画は制作中です。下のセクション別解説は {name} で先に公開しています。",
        "upcomingTitle": "{name} — 今後のアップデートで追加",
        "upcomingBody": "{name}版の動画と解説を準備中です。今は英語と日本語の動画をご覧いただけます。",
        "upcomingCta": "英語の動画を見る",
        "nextTitle": "次のアップデート",
        "nextList": ["国籍別の金浦（GMP）・済州（CJU）空港動画", "フランス語・ドイツ語・イタリア語・ロシア語版", "新しいソウル主要エリアを、確認でき次第追加"],
        "playerNote": "ショート動画のスライド版 — 全10シーン＋元のナレーション。時間チップでその場面へ飛べます。",
        "playAria": "ナレーションを再生",
        "pauseAria": "ナレーションを一時停止",
        "sceneOf": "{total} シーン中 {n} 番目"
      },
      "hubs": {
        "title": "ソウル主要エリアへの行き方 — 明洞・梨泰院・鍾路・ソウル駅・水西駅",
        "sub": "仁川空港（ICN）から。公式に確認した路線だけを載せています。新しいエリアと詳細は確認でき次第追加します。",
        "tabLabel": "ソウル主要エリア",
        "fromLabel": "ICN発",
        "soonTitle": "確認中・追記予定",
        "sourceNote": "路線・運賃・時間は airport.kr・AREX・ソウル交通公社・各バス会社の公式案内（2026年12月）で確認。当日は現地の表示で再確認してください。",
        "items": {
          "myeongdong": {
            "name": "明洞",
            "tag": "リムジン6015 · AREX＋4号線",
            "lead": "リムジン6015は明洞駅が終点。電車ならAREXでソウル駅へ出て4号線に乗り換えます。",
            "routes": [
              { "label": "空港リムジン6015", "time": "所要時間は交通状況により変動 — 路線で確認", "fare": "₩17,000", "where": "T1: 1階 5番のりば（5B-2）· T2: 地下1階 28番のりば", "note": "明洞駅終点 · 忠正路・孔徳・麻浦経由 · 券売所か券売機で切符を購入（T-moneyタッチ不可）。" },
              { "label": "AREX＋4号線", "time": "AREXでソウル駅 → 4号線で明洞", "fare": "一般列車 T1 ₩4,750 · T2 ₩5,350 · 直通 ₩13,000", "where": "AREX：地下1階 交通センター → ソウル駅", "note": "ソウル駅で降りて4号線（明洞方面）に乗り換え。" }
            ],
            "pending": ["6015番の始発・終電時刻と停留所の位置 — 確認中"]
          },
          "itaewon": {
            "name": "梨泰院",
            "tag": "AREX＋6号線 · リムジン6702",
            "lead": "直行リムジン6030は運休中。AREX一般列車で孔徳へ出て6号線に乗り換えるか、リムジン6702で梨泰院2洞の停留所へ向かいます。",
            "notice": "リムジン6030（漢南洞・梨泰院・龍山）は運休中 — 運行会社が2027年3月3日まで運休延長を告知しています（2026年8月27日付）。待っても来ないので注意。",
            "routes": [
              { "label": "AREX一般列車＋6号線", "time": "AREXで孔徳 → 6号線で梨泰院", "fare": "T-money利用で T1 ₩4,750 · T2 ₩5,350", "where": "地下1階 交通センター — 一般列車改札", "note": "一般列車のみ：直通列車はソウル駅まで無停車。孔徳駅は5・6号線が乗り換え可能 — 6号線（梨泰院方面）に乗り換え。" },
              { "label": "空港リムジン6702（南山／東大門）", "time": "空港発 T1 06:05〜23:05 · T2 05:45〜22:45 · 35〜45分間隔", "fare": "₩18,000（子ども ₩12,000）", "where": "T1: 1階 3B · T2: 地下1階 18番のりば", "note": "K空港リムジン。空港→市内の停車地に「梨泰院2洞住民センター」「南山（グランドハイアットソウルホテル）」あり — 梨泰院駅から坂を上った場所。のりば番号は airport.kr バス情報（2026年12月）基準 — 当日は現地表示を確認。" }
            ],
            "pending": ["6702の停留所から梨泰院駅までの道順 — 追記予定"]
          },
          "jongno": {
            "name": "鍾路",
            "tag": "リムジン6002 · AREX＋1号線",
            "lead": "リムジン6002は鍾路を通って清凉里駅へ。電車ならAREXでソウル駅へ出て1号線に乗り換えます。",
            "routes": [
              { "label": "空港リムジン6002", "time": "", "fare": "₩17,000", "where": "T1: 1階 6番のりば · T2: 地下1階 30番のりば", "note": "清凉里駅行き · 東大門・鍾路・新村・合井経由 · 券売所か券売機で切符を購入。のりば番号・運賃は airport.kr 路線ページ（2026年12月）基準 — 当日再確認。" },
              { "label": "AREX＋1号線", "time": "AREXでソウル駅 → 1号線で鐘閣・鍾路3街方面", "fare": "一般列車 T1 ₩4,750 · T2 ₩5,350 · 直通 ₩13,000", "where": "AREX：地下1階 交通センター → ソウル駅", "note": "ソウル駅で降りて1号線に乗り換え。" }
            ],
            "pending": ["鍾路エリアの6002番の停留所名 — 追記予定"]
          },
          "seoul": {
            "name": "ソウル駅",
            "tag": "AREX終点 · 1・4号線 · KTX",
            "lead": "空港鉄道はソウル駅が終点。都心へ最も速く確実なルートです。ここから1・4号線とKTXに乗り換えられます。",
            "routes": [
              { "label": "AREX 直通列車", "time": "T1 43分 · T2 51分", "fare": "₩13,000（子ども ₩9,500）", "where": "地下1階 交通センター — 直通列車案内センター", "note": "指定席 · 別途乗車券（T-money不可）· 空港発 始発 T2 05:16 / T1 05:24、終電 T2 22:40 / T1 22:48 · 1日56本、11:00〜18:00は平均約35分間隔。" },
              { "label": "AREX 一般列車", "time": "T1 59分 · T2 66分（一部列車は+2〜6分）", "fare": "T-money利用で T1 ₩4,750 · T2 ₩5,350", "where": "地下1階 交通センター — 一般列車改札", "note": "最安 · 金浦空港・麻谷ナル・デジタルメディアシティ・弘大入口・孔徳・ソウル駅に停車 · 1回券は+₩100、₩500の保証金は降車駅で返金。" },
              { "label": "ソウル駅での乗り換え", "time": "", "fare": "", "where": "1号線 · 4号線 · KTX · 京義線", "note": "市庁・明洞・東大門方面へはここで1号線か4号線に乗り換え。" }
            ],
            "pending": ["終電後のタクシー・深夜の移動手段 — 追記予定"]
          },
          "suseo": {
            "name": "水西駅",
            "tag": "SRT · 3号線 · 水仁盆唐線",
            "lead": "水西は江南のSRT高速鉄道ターミナル駅。仁川空港からはリムジン6300、またはAREXと地下鉄を乗り継ぎます。",
            "routes": [
              { "label": "空港リムジン6300", "time": "空港発 始発 05:50 · 終電 23:07 · 1日42本、15〜60分間隔", "fare": "₩17,000（子ども ₩11,000）", "where": "T1: 1階 4A〜4B · T2: 地下1階 14〜16番のりば", "note": "ソウル空港リムジン（江一リバーパーク10団地・渼沙江辺行き）· 水西駅（現代ベンチャービル）に停車 · 券売所か券売機で切符を購入。" },
              { "label": "AREX＋3号線", "time": "AREXでソウル駅 → 4号線で忠武路 → 3号線で水西", "fare": "T-money利用で T1 ₩4,750 · T2 ₩5,350", "where": "AREX：地下1階 交通センター → ソウル駅", "note": "SRT・3号線・水仁盆唐線は水西駅でつながっています（SR公式）。地下鉄の所要時間と運賃 — 確認中。" }
            ],
            "pending": ["6300番の停留所とSRT・地下鉄入口の道順 — 追記予定", "仁川発の地下鉄のみの所要時間・運賃 — 確認中"]
          }
        }
      }
    },
    "zh": {
      "meta": { "title": "ICN Landing — 韩国机场指南" },
      "brandSub": "韩国机场指南",
      "langAria": "语言",
      "airportLabel": "机场",
      "tabs": {
        "icn": { "city": "仁川", "full": "仁川国际机场" },
        "gmp": { "city": "金浦", "full": "金浦国际机场" },
        "cju": { "city": "济州", "full": "济州国际机场" }
      },
      "jump": {
        "aria": "本页内容",
        "items": ["视频", "清单", "航站楼地图", "去首尔", "首尔主要地区", "交通卡", "实用推荐"]
      },
      "verifiedChip": "已对照航空与铁路官方页面核对 · 2026年12月",
      "hero": {
        "kicker": "仁川国际机场 · ICN",
        "h1a": "刚落地仁川？",
        "h1b": "「落地5分钟」清单帮你搞定。",
        "lead": "换钱、SIM 卡、T-money 交通卡、去首尔的列车——T1、T2 去哪里办，一目了然。",
        "stats": [
          { "big": "43 / 51分钟", "label": "机场铁路直通车到首尔站 — T1 / T2" }, { "big": "₩13,000", "label": "直通车成人票" },
          { "big": "5步", "label": "从入境到上车的清单" }
        ],
        "t1line": "T1 · 到达大厅 A–F · 出口 1–14",
        "t2line": "T2 · 到达大厅 A–B · 出口 1–10"
      },
      "chk": {
        "title": "落地5分钟清单",
        "sub": "做完一步就点一下，勾选会保存在这台设备上。",
        "progress": "已完成 {n} / 5",
        "reset": "重置",
        "terminal": "航站楼",
        "t1": "第1航站楼",
        "t2": "第2航站楼",
        "footnote": "洗手间：1层到达区、地下1层交通中心——跟着指示牌走。",
        "tipLabel": "提示",
        "warnLabel": "注意",
        "items": [
          {
            "id": "exchange",
            "no": "1",
            "title": "换韩元 — 换钱与 ATM",
            "lead": "先用 24 小时的；白天柜台营业时间 06:00–22:00。",
            "t1": [
              "友利银行 — 24 小时，6号、11号出口附近", "24 小时 ATM — 4、6、9、11号出口附近；地下1层机场铁路售票机旁也有",
              "白天（06:00–22:00）：韩亚 4号出口附近 · KB 9号出口附近"
            ],
            "t2": [
              "友利银行 — 24 小时，7号出口附近", "24 小时 ATM — 3、7号出口附近；地下1层东侧友利银行内也有",
              "白天（06:00–22:00）：KB 1–2号出口之间 · 韩亚 4号出口附近 · 韩亚 10号出口附近"
            ]
          },
          {
            "id": "sim",
            "no": "2",
            "title": "联网 — SIM 卡与 eSIM",
            "lead": "运营商柜台在 1 层，备好护照。",
            "t1": ["A大厅附近 — KT · SKT · LG U+（06:00–22:00）", "F大厅附近 — KT · SKT · LG U+（24 小时）"],
            "t2": ["4号出口附近 — KT（24 小时）· LG U+（24 小时）", "7号出口附近 — SKT（24 小时）· LG U+（06:00–22:00）"]
          },
          {
            "id": "tmoney",
            "no": "3",
            "title": "买 T-money 交通卡 — 24 小时便利店",
            "lead": "卡费约 3,000–5,000 韩元，需另行充值（多用现金）。",
            "t1": ["CU — B、E大厅附近，2号、13号出口附近（均 24 小时）"],
            "t2": ["GS25 — A大厅附近（24 小时）", "CU — 10号出口附近、1层中央、地下1层交通中心（均 24 小时）"],
            "tip": "没现金？地下1层机场铁路站的自助售货机有预充值 T-money 卡 15,000 韩元（卡费 5,000 + 余额 10,000），可用现金或信用卡付款。",
            "warn": "气候同行卡（短期券）在仁川机场不卖也不能充值——先买 T-money。"
          },
          {
            "id": "luggage",
            "no": "4",
            "title": "寄存行李",
            "lead": "行李寄存柜台在 3 层（出发层）或 1 号门附近。",
            "t1": ["Jimcari — 3 层 B 值机柜台附近（07:00–21:00）", "Jimcari — 3 层 N 值机柜台附近（24 小时）"],
            "t2": [
              "韩进快递（Hanjin Express）— 1 层 1 号门附近，西端（07:00–21:00）", "行李寄存 — 1 层 10 号出口附近（07:00–21:00）",
              "韩进快递（Hanjin Express）— 3 层 1 号门附近，西端（24 小时）"
            ]
          },
          {
            "id": "transit",
            "no": "5",
            "title": "去坐车 — 地下1层交通中心",
            "lead": "两个航站楼的机场铁路都在地下 1 层。",
            "t1": ["机场铁路直通·普通列车 — 地下1层交通中心", "机场巴士 — 1层 3–13 号站台 · 1层有售票柜台和 24 小时售票机"],
            "t2": ["机场铁路直通·普通列车 — 地下1层交通中心", "机场巴士 — 地下1层巴士客运站 6–44 号站台 · 售票柜台 04:00–24:00，地下1层有 24 小时售票机"]
          }
        ]
      },
      "map": {
        "title": "航站楼地图",
        "sub": "1层到达大厅一目了然。选一个类别或地点，地图上的图钉就会亮起来。",
        "cats": {
          "all": "全部",
          "exchange": "换钱",
          "atm": "ATM",
          "sim": "SIM / eSIM",
          "convenience": "24小时便利店",
          "luggage": "行李寄存",
          "restroom": "洗手间",
          "info": "问询",
          "transit": "铁路 · 巴士"
        },
        "floorNote": "地图为1层到达大厅（公共区）。地下1层和3层的地点在下方清单里。",
        "selectedLabel": "已选中",
        "listTitle": "地图上的地点",
        "cardTitle": "大图地图卡片",
        "cardSub": "同一张航站楼地图的分享卡片 — 英文版和日文版。",
        "cardEn": "English",
        "cardJa": "日本語",
        "open": "查看大图",
        "close": "关闭",
        "svgAria": "{term} 到达大厅地图 — 出口与主要设施",
        "floorStrip": { "t1": "地下1层：机场铁路 · 1层门外：机场巴士 3–13 号站台 · 3层：值机与行李寄存", "t2": "地下1层：机场铁路 · 机场巴士 6–44 号站台 · CU（中央）· 3层：值机与行李寄存" },
        "places": {
          "t1": [
            { "id": "t1-ex-woori", "cat": "exchange", "floor": "1F", "time": "24小时", "name": "友利银行", "where": "6号、11号出口附近" },
            { "id": "t1-ex-hana", "cat": "exchange", "floor": "1F", "time": "06:00–22:00", "name": "韩亚银行", "where": "4号出口附近 · E 大厅行李提取处内也有" },
            { "id": "t1-ex-kb", "cat": "exchange", "floor": "1F", "time": "06:00–22:00", "name": "KB国民银行", "where": "9号出口附近" },
            { "id": "t1-ex-kb-duty", "cat": "exchange", "floor": "1F", "time": "24小时", "name": "KB国民银行（免税区）", "where": "B 大厅附近免税区" },
            { "id": "t1-atm-public", "cat": "atm", "floor": "1F", "time": "24小时", "name": "公共 ATM", "where": "4、6、9、11号出口附近" },
            { "id": "t1-atm-b1", "cat": "atm", "floor": "B1", "time": "24小时", "name": "公共 ATM", "where": "机场铁路普通列车售票机旁" },
            { "id": "t1-sim-a", "cat": "sim", "floor": "1F", "time": "06:00–22:00", "name": "KT · SKT · LG U+", "where": "A 大厅附近" },
            { "id": "t1-sim-f", "cat": "sim", "floor": "1F", "time": "24小时", "name": "KT · SKT · LG U+", "where": "F 大厅附近" },
            { "id": "t1-cv-b", "cat": "convenience", "floor": "1F", "time": "24小时", "name": "CU", "where": "B 大厅附近" },
            { "id": "t1-cv-e", "cat": "convenience", "floor": "1F", "time": "24小时", "name": "CU", "where": "E 大厅附近" },
            { "id": "t1-cv-2", "cat": "convenience", "floor": "1F", "time": "24小时", "name": "CU", "where": "2号出口附近" },
            { "id": "t1-cv-13", "cat": "convenience", "floor": "1F", "time": "24小时", "name": "CU", "where": "13号出口附近" },
            { "id": "t1-lug-b", "cat": "luggage", "floor": "3F", "time": "07:00–21:00", "name": "Jimcari 行李寄存", "where": "B 值机柜台附近" },
            { "id": "t1-lug-n", "cat": "luggage", "floor": "3F", "time": "24小时", "name": "Jimcari 行李寄存", "where": "N 值机柜台附近" },
            { "id": "t1-wc-1f", "cat": "restroom", "floor": "1F", "time": "", "name": "洗手间", "where": "每个到达大厅（A–F）附近" },
            { "id": "t1-wc-b1", "cat": "restroom", "floor": "B1", "time": "", "name": "洗手间", "where": "地下1层交通中心" },
            { "id": "t1-info-5", "cat": "info", "floor": "1F", "time": "24小时", "name": "问询处", "where": "5号出口附近" },
            { "id": "t1-info-10", "cat": "info", "floor": "1F", "time": "24小时", "name": "问询处", "where": "10号出口附近" },
            { "id": "t1-businfo", "cat": "info", "floor": "1F", "time": "06:00–22:00 · 24小时", "name": "机场巴士问询", "where": "11号出口（06:00–22:00）· 9号出口（24 小时）" },
            { "id": "t1-arex", "cat": "transit", "floor": "B1", "time": "", "name": "机场铁路（AREX）直通·普通列车", "where": "地下1层交通中心" },
            { "id": "t1-bus", "cat": "transit", "floor": "1F", "time": "", "name": "机场巴士", "where": "1 层 3–13 号站台 · 1 层有售票柜台和 24 小时售票机" }
          ],
          "t2": [
            { "id": "t2-ex-woori", "cat": "exchange", "floor": "1F", "time": "24小时", "name": "友利银行", "where": "7号出口附近" },
            { "id": "t2-ex-kb", "cat": "exchange", "floor": "1F", "time": "06:00–22:00", "name": "KB国民银行", "where": "1、2 号出口之间" },
            { "id": "t2-ex-hana4", "cat": "exchange", "floor": "1F", "time": "06:00–22:00", "name": "韩亚银行", "where": "4号出口附近" },
            { "id": "t2-ex-hana10", "cat": "exchange", "floor": "1F", "time": "06:00–22:00", "name": "韩亚银行", "where": "10号出口附近" },
            { "id": "t2-atm-37", "cat": "atm", "floor": "1F", "time": "24小时", "name": "公共 ATM", "where": "3、7号出口附近" },
            { "id": "t2-atm-b1", "cat": "atm", "floor": "B1", "time": "24小时", "name": "公共 ATM", "where": "地下1层东侧 友利银行网点内" },
            { "id": "t2-sim-4", "cat": "sim", "floor": "1F", "time": "24小时", "name": "KT · LG U+", "where": "4号出口附近" },
            { "id": "t2-sim-7", "cat": "sim", "floor": "1F", "time": "24小时 · LG U+ 06:00–22:00", "name": "SKT · LG U+", "where": "7号出口附近" },
            { "id": "t2-cv-a", "cat": "convenience", "floor": "1F", "time": "24小时", "name": "GS25", "where": "A 大厅附近" },
            { "id": "t2-cv-10", "cat": "convenience", "floor": "1F", "time": "24小时", "name": "CU", "where": "10号出口附近" },
            { "id": "t2-cv-center", "cat": "convenience", "floor": "1F", "time": "24小时", "name": "CU", "where": "1 层中央" },
            { "id": "t2-cv-b1", "cat": "convenience", "floor": "B1", "time": "24小时", "name": "CU", "where": "地下1层交通中心（中央）" },
            { "id": "t2-lug-g1-1f", "cat": "luggage", "floor": "1F", "time": "07:00–21:00", "name": "韩进快递行李寄存", "where": "1 号门附近（西端）" },
            { "id": "t2-lug-10", "cat": "luggage", "floor": "1F", "time": "07:00–21:00", "name": "行李寄存", "where": "10 号出口附近" },
            { "id": "t2-lug-g1-3f", "cat": "luggage", "floor": "3F", "time": "24小时", "name": "韩进快递行李寄存", "where": "1 号门附近（西端）" },
            { "id": "t2-wc-1f", "cat": "restroom", "floor": "1F", "time": "", "name": "洗手间", "where": "1 层到达区" },
            { "id": "t2-wc-b1", "cat": "restroom", "floor": "B1", "time": "24小时", "name": "洗手间", "where": "地下1层交通中心" },
            { "id": "t2-info", "cat": "info", "floor": "1F", "time": "", "name": "问询处（2 处）", "where": "1 层到达大厅" },
            { "id": "t2-arex", "cat": "transit", "floor": "B1", "time": "", "name": "机场铁路（AREX）直通·普通列车", "where": "地下1层交通中心" },
            { "id": "t2-bus", "cat": "transit", "floor": "B1", "time": "", "name": "机场巴士客运站", "where": "地下1层 6–44 号站台 · 售票柜台 04:00–24:00 · 24 小时售票机" }
          ]
        }
      },
      "seoul": {
        "title": "去首尔 — 机场铁路 vs 机场大巴",
        "sub": "从仁川进首尔的三条路。按住宿位置和行李多少来选。",
        "cols": ["AREX 直通车", "AREX 普通列车", "机场大巴"],
        "colTags": ["最快", "最便宜", "离酒店近"],
        "rowLabels": ["到首尔站", "成人票价", "座位与车票", "停靠站", "上车地点", "首班 / 末班", "班次", "适合"],
        "rows": [
          ["T1 43 分钟 · T2 51 分钟", "T1 59 分钟 · T2 66 分钟（部分车次 +2–6 分钟）", "看路况 — 查一下你的线路"],
          ["₩13,000（儿童 ₩9,500）", "用 T-money：T1 ₩4,750 · T2 ₩5,350（单程票 +₩100，₩500 押金到站退还）", "₩17,000–18,000（因线路而异）"],
          ["指定座位。需单独购票 — 不能用 T-money", "自由座位。刷 T-money 即可", "在柜台或自助售票机买票 — 不能直接刷 T-money 上车"],
          ["直达不停", "金浦机场 · 麻谷渡口（Magongnaru）· DMC · 弘大入口 · 孔德 · 首尔站", "离酒店近的站点 — 见下方线路"],
          ["地下1层交通中心 — 直通车服务台", "地下1层交通中心 — 普通列车闸口", "T1：1层 3–13 号站台 · T2：地下1层 6–44 号站台"],
          ["机场出发：首班 T2 05:16 · T1 05:24 / 末班 T2 22:40 · T1 22:48", "查看所在车站的时刻表", "因线路而异 — 在 airport.kr 巴士搜索查看"],
          ["每天56班 · 11:00–18:00 平均约35分钟一班", "比直通车更密", "因线路而异"],
          ["到首尔站最快；行李多最省心", "最便宜；去弘大、孔德很方便（在弘大下车）", "酒店附近有停靠站的时候"]
        ],
        "quickTitle": "快速选择",
        "quick": ["到首尔站最省钱 → 普通列车（T1 ₩4,750）", "最快、保证有座 → 直通车（T1 43 分钟）", "住弘大或孔德 → 普通列车，直接在那下车", "酒店附近有大巴站 → 看下方线路"],
        "routesTitle": "机场大巴线路与乘车点",
        "routeCols": ["目的地", "线路", "T1 站台", "T2 站台", "成人"],
        "routeNote": "T1 的站台号是巴士站台号，不是出口号。依据运营公司与 airport.kr 线路页面（2026年12月）——当天请在 airport.kr → 巴士搜索再次确认。",
        "routes": [
          { "dest": "明洞", "no": "6015", "t1": "5 (5B-2)", "t2": "28", "fare": "₩17,000", "via": "明洞站终点 · 经忠正路、孔德、麻浦" },
          { "dest": "江南 · COEX · 三成站", "no": "6703", "t1": "3 (3B)", "t2": "19", "fare": "₩18,000", "via": "经新论岘、奉恩寺、三成站、驿三、论岘" },
          { "dest": "驿三 · 江南站 · 高速巴士客运站", "no": "6020", "t1": "4 (4A/4B)", "t2": "16", "fare": "₩17,000", "via": "驿三站终点 · 经江南、教大、高速巴士客运站" },
          { "dest": "蚕室站", "no": "6200", "t1": "4 (4A/4B)", "t2": "14", "fare": "₩17,000", "via": "蚕室站终点 · 经千户、江东区厅" },
          { "dest": "三成站（城市机场）", "no": "6103", "t1": "7", "t2": "21", "fare": "₩18,000", "via": "直达三成站 · COEX（城市机场）" },
          { "dest": "往十里站", "no": "6010", "t1": "5", "t2": "32", "fare": "₩17,000", "via": "经汉南、东部二村" },
          { "dest": "清凉里站", "no": "6002", "t1": "6", "t2": "30", "fare": "₩17,000", "via": "经东大门、钟路、新村、合井" },
          { "dest": "新道林 · 木洞", "no": "6018", "t1": "5", "t2": "32", "fare": "₩17,000", "via": "经梧木桥、木洞" }
        ]
      },
      "transit": {
        "title": "T-money vs 气候同行卡",
        "sub": "在机场该买哪张交通卡——以及那张在机场买不到的卡。",
        "cols": ["T-money", "气候同行卡（短期券）"],
        "colTags": ["机场能买到", "仅限首尔"],
        "rowLabels": ["是什么", "价格", "在仁川机场能买吗？", "在机场能坐机场铁路吗？", "使用范围", "外国游客怎么付", "何时开始", "适合"],
        "rows": [
          ["储值卡 — 按次扣费", "1–7 天内首尔地铁、市内公交不限次乘坐"],
          ["卡费约 ₩3,000–5,000 + 充值", "卡费 ₩3,000 + 1天 ₩5,000 · 2天 ₩8,000 · 3天 ₩10,000 · 5天 ₩15,000 · 7天 ₩20,000"],
          [
            "在 24 小时 CU / GS25 有售。地下1层机场铁路站自助售货机有预充值卡 ₩15,000（卡费 ₩5,000 + 余额 ₩10,000），可用现金或信用卡。",
            "仁川机场不卖也不能充值。要到首尔地铁 1–8 号线车站的自助机器，或首尔市内便利店购买。"
          ],
          ["可以 — 普通列车（直通车需另购车票）", "不可以 — 不能在机场上车。只能从首尔方向乘车、在 T1/T2 下车。直通车、大巴、广域巴士都不适用。"],
          ["全国的地铁、公交、出租车、便利店", "仅限首尔地铁和首尔市内·社区公交。新盆唐线、GTX、首尔以外的地铁、机场/广域巴士不适用。"],
          [
            "充值多用现金。机场的预充值卡可用信用卡。", "2026 年 3 月起，1–8 号线自助机器接受海外发行的 Visa/Master（约 3.7% 手续费）。安卓 12 以上可用手机卡，iPhone 只能实体卡。"
          ],
          ["充值后立刻生效", "充值当天就是第 1 天 — 不能提前充值"],
          ["在首尔 1–2 天，或要坐机场大巴、出租车", "在首尔 3 天以上，每天坐 2 次以上"]
        ],
        "warn": "在仁川机场买不到、也充不了气候同行卡，而且不能刷卡坐机场铁路。先买 T-money。",
        "buyTitle": "在机场哪里买 T-money",
        "buyRows": [
          "24 小时 CU / GS25 — T1：B、E 大厅，2、13 号出口 · T2：A 大厅，10 号出口，1 层中央，地下 1 层中央",
          "地下 1 层机场铁路站自助售货机 — 预充值卡 ₩15,000（卡费 ₩5,000 + 余额 ₩10,000）· 现金或信用卡"
        ],
        "breakTitle": "按地铁基本票价 ₩1,550 算回本点",
        "breakRows": [
          "1天 ₩5,000 ≈ 3.2 次", "3天 ₩10,000 ≈ 6.5 次（每天约 2.2 次）", "5天 ₩15,000 ≈ 9.7 次（每天约 1.9 次）",
          "7天 ₩20,000 ≈ 12.9 次（每天约 1.8 次）"
        ],
        "breakNote": "不含卡费（₩3,000）。首尔地铁基本票价约 ₩1,550（2026 年）。",
        "rule": "简单判断：在首尔 1–2 天，或要坐机场大巴、出租车 → T-money。3 天以上、每天坐 2 次以上 → 气候同行卡。"
      },
      "cards": {
        "title": "旅行实用推荐",
        "sub": "落地前值得先订好的几样东西。",
        "badge": "合作链接 · 即将上线",
        "items": [
          { "tag": "eSIM", "title": "韩国 eSIM — 落地那一刻就上线", "text": "出发前安装，落地后打开即可。不用在运营商柜台排队。", "cta": "查看 eSIM 套餐", "service": "韩国 eSIM 套餐" },
          { "tag": "AREX", "title": "AREX 直通车票 — 43 分钟到首尔站", "text": "指定座位，直达不停。需要单独购票（不能用 T-money）。早班车建议提前订。", "cta": "预订直通车票", "service": "AREX 直通车票" },
          { "tag": "机场大巴", "title": "机场大巴 — 在酒店附近下车", "text": "6015 明洞、6703 江南 · COEX、6200 蚕室等。确认线路站台 — T1 在1层，T2 在地下1层。", "cta": "查看大巴线路", "service": "机场大巴车票" },
          { "tag": "接送", "title": "私人接送 — 司机在到达大厅等你", "text": "深夜到达或行李多时最省心。1层到达大厅会合。", "cta": "比较接送服务", "service": "私人机场接送" }
        ],
        "disclosure": "合作链接上线后，您通过链接预订我们可能会获得佣金，不会增加您的费用，也不影响我们的推荐。",
        "modalTitle": "合作链接尚未接入",
        "modalText": "这是预览版。网站正式上线后，这个按钮会打开「{service}」的预订合作方页面——属于推广链接。",
        "modalClose": "知道了"
      },
      "gmp": {
        "kicker": "金浦国际机场 · GMP",
        "h1": "金浦机场（GMP）",
        "h1b": "离首尔最近的机场。",
        "lead": "金浦就在首尔边上——国内航站楼 1 层可以直接搭 5 号线、9 号线和机场铁路（AREX），免费循环巴士连接两个航站楼。",
        "soon": "指南整理中 — 先看核心信息",
        "sections": [
          {
            "title": "进首尔",
            "rows": [
              ["地铁与机场铁路", "从国内线 1 层西侧乘扶梯下去就是金浦机场站 — 5 号线 · 9 号线 · AREX（金浦黄金线、西海线也在此）"],
              [
                "从金浦机场出发的 AREX 普通列车票价（成人·交通卡）",
                "首尔站 ₩1,750 · 孔德 ₩1,750 · 弘大入口 ₩1,650 · DMC ₩1,650 · 麻谷渡口（Magongnaru）₩1,550"
              ],
              ["直通车", "AREX 直通车不在金浦机场停靠。"],
              ["5 号线", "汝矣岛 · 光化门 · 钟路3街 · 东大门历史文化公园 · 奥林匹克公园"],
              ["9 号线", "堂山 · 汝矣岛 · 高速巴士客运站 · 新论岘 · 综合运动场 · 奥林匹克公园"]
            ]
          },
          {
            "title": "两个航站楼之间",
            "rows": [
              ["免费循环巴士", "国内线和国际线是两栋楼。旅客+货运 06:00–23:00 · 旅客专用 08:00–23:00。"],
              ["班次", "旅客专用 12–15 分钟一班 · 旅客+货运 07:00–20:00 每 15–20 分钟（其余时段 25 分钟）。"],
              ["在哪里上车", "国际线 1 层：出 1 号门右转 → 5 号站台 · 国内线 1 层：出 4 号门左转 → 8 号站台"]
            ]
          },
          {
            "title": "巴士与出租车",
            "rows": [
              ["长途巴士", "11-1 · 11-2 · 11-3 · 11-4 — 国内线 1 层西侧，1 号门附近"],
              ["市内巴士", "国内线 1 层东侧 2–6 号站台（终点·开往首尔）· 西侧 9–10 号站台（开往一山·仁川）"],
              ["机场大巴", "过人行横道对面，12–15 号站台"],
              ["出租车", "国内线 6、8 号门 → 过人行横道到出租车候车点"]
            ]
          },
          {
            "title": "仁川（ICN）↔ 金浦（GMP）",
            "rows": [
              ["AREX 普通列车", "T1 → 金浦机场 ₩4,350 · T2 → 金浦机场 ₩4,950（成人·交通卡）。官方页面没有写用时——当天请现场确认。"],
              ["直通车", "不在金浦机场停靠。"]
            ]
          }
        ],
        "soonTitle": "完整版将加入",
        "soonList": ["金浦 5 分钟清单", "航站楼地图与巴士站台图", "机场大巴线路与票价", "ICN ↔ GMP 换乘指南"]
      },
      "cju": {
        "kicker": "济州国际机场 · CJU",
        "h1": "济州机场（CJU）",
        "h1b": "五个门，五种走法。",
        "lead": "从哪个门出去，决定你坐巴士、出租车、大巴还是租车接驳。看这一眼就够了。",
        "soon": "指南整理中 — 先看核心信息",
        "gateWord": "号门",
        "gatesTitle": "按门看（1 层）",
        "gates": [
          {
            "gate": "2",
            "title": "市内·市际巴士",
            "rows": [
              "出门正对面就是市内和市际巴士站台。", "夜班巴士 3001 · 3003 · 3004 也停 2、5 号门（3003 仅工作日运行）。",
              "2 号门前有城市观光巴士 1111 — 一日券 ₩12,000 · 单程 ₩5,000 · 周一停运。"
            ]
          },
          {
            "gate": "3",
            "title": "出租车与租车接驳",
            "rows": ["过门前的人行横道就是出租车候车点。", "租车接驳：从 3 号或 5 号门出去 → 过人行横道 → 跟着「去租车中心」的指示牌 → 确认你所租公司的站台号。"]
          },
          {
            "gate": "4",
            "title": "急行巴士 800 · 800-1 · 801",
            "rows": ["4 号门前 ⑤ 急行巴士（和平路）站台 → 西归浦巴士客运站等。", "票价 ₩1,300–5,000 · 800 路 06:50–20:15，每 40–80 分钟一班。"]
          },
          {
            "gate": "5",
            "title": "机场大巴 600 · 601 与租车接驳",
            "rows": [
              "出门右转 10 米 → 大巴站台。", "600 → 西归浦 KAL 酒店 · 每 50 分钟一班 — 票价 ₩1,300–5,500。",
              "601 → 济州国际会议中心（ICC）· 每 20–60 分钟一班 — 票价 ₩1,300–5,500。", "租车接驳也从 3 号或 5 号门出发。"
            ]
          }
        ],
        "goodTitle": "实用提示",
        "good": [
          "2024 年 7 月以后，济州大部分巴士不收现金 — 请准备交通卡（T-money 等全国通用预付卡）。",
          "行李寄存：国际线 1 层 06:00–22:00 · 国际线 3 层 06:00–21:20（机场设施清单）。运营方 Jimcari 写的是「1 层 5 号门，06:00–21:30」— 请现场确认。",
          "夜班巴士 3001 · 3003 · 3004 停 2、5 号门 — 3003 仅工作日运行。"
        ],
        "verifyTitle": "仍在核实 — 当天请现场确认",
        "verifyList": ["各租车公司的接驳站台（问租车公司）", "在济州机场哪里买、哪里充值交通卡", "行李寄存价格", "机场大巴 600 · 601 首末班时间", "国际线 1 层与国内线 1 层之间的步行路线"],
        "soonTitle": "完整版将加入",
        "soonList": ["济州 5 分钟清单", "行李寄存价格与具体位置", "机场大巴 600 · 601 时刻表", "各租车公司接驳站台", "济州机场交通卡购买与充值"]
      },
      "footer": {
        "verified": "已对照机场、AREX 与首尔交通公社官方页面核对（2026 年 12 月）。运营时间、票价和站台可能变动——当天请以现场指示为准。",
        "sourcesTitle": "官方来源",
        "disclosure": "合作链接上线后，您通过链接预订我们可能会获得佣金，不会增加您的费用，也不影响我们的推荐。",
        "preview": "预览版 · 2026年12月 · ICN Landing — 韩国机场指南"
      },
      "videos": {
        "title": "按国籍看视频 — 选一个，展开每一步解说",
        "sub": "先选语言，再点选视频。下方会展开按章节的详细解说，每一步都能跳到视频里的对应画面。",
        "catLabel": "国籍 / 语言",
        "soonBadge": "即将上线",
        "videoTitle": "仁川机场入境 5 分钟清单（地图版）",
        "videoMeta": "仁川（ICN）· T1 与 T2 · 10 个画面",
        "pickHint": "点击展开解说",
        "selectedTag": "已选择",
        "stepsTitle": "分节解说",
        "stepsSub": "点时间标记，视频会跳到那个画面并播放。",
        "seekAria": "从 {t} 开始播放视频",
        "nowPlaying": "正在播放",
        "guideLocked": "点击上方的视频卡即可展开分节解说。",
        "inProductionTitle": "{name} 版视频即将上线",
        "inProductionBody": "{name} 版视频正在制作中。下方的分节解说已先行以 {name} 发布。",
        "upcomingTitle": "{name} — 将在后续更新中加入",
        "upcomingBody": "我们正在准备 {name} 版视频和解说。目前可以先看英语和日语视频。",
        "upcomingCta": "观看英语视频",
        "nextTitle": "后续更新",
        "nextList": ["按国籍的金浦（GMP）· 济州（CJU）机场视频", "法语 · 德语 · 意大利语 · 俄语版", "新的首尔主要地区，核实一个补充一个"],
        "playerNote": "短视频的图文版 — 10 个画面 + 原声旁白。点时间标记即可跳到对应画面。",
        "playAria": "播放旁白",
        "pauseAria": "暂停旁白",
        "sceneOf": "第 {n} 幅 / 共 {total} 幅"
      },
      "hubs": {
        "title": "去首尔主要地区 — 明洞 · 梨泰院 · 钟路 · 首尔站 · 水西站",
        "sub": "从仁川机场（ICN）出发。只列出官方核实过的路线；新地区和细节会在核实后陆续补充。",
        "tabLabel": "首尔主要地区",
        "fromLabel": "ICN 出发",
        "soonTitle": "核实中 · 即将补充",
        "sourceNote": "路线、票价、时间已对照 airport.kr、AREX、首尔交通公社与各巴士公司官方页面（2026年12月）核实。当天请以现场指示为准。",
        "items": {
          "myeongdong": {
            "name": "明洞",
            "tag": "机场大巴 6015 · AREX＋4 号线",
            "lead": "机场大巴 6015 的终点是明洞站。坐地铁的话，乘 AREX 到首尔站换乘 4 号线。",
            "routes": [
              { "label": "机场大巴 6015", "time": "视路况而定 — 请查你的线路", "fare": "₩17,000", "where": "T1：1层 5 号站台（5B-2）· T2：地下1层 28 号站台", "note": "明洞站终点 · 经忠正路、孔德、麻浦 · 在售票柜台或自动售票机买票（不能只刷 T-money）。" },
              { "label": "AREX＋4 号线", "time": "AREX 到首尔站 → 4 号线到明洞", "fare": "普通列车 T1 ₩4,750 · T2 ₩5,350 · 直通 ₩13,000", "where": "AREX：地下1层交通中心 → 首尔站", "note": "在首尔站下车，换乘 4 号线（明洞方向）。" }
            ],
            "pending": ["6015 路首末班时间和站点位置 — 核实中"]
          },
          "itaewon": {
            "name": "梨泰院",
            "tag": "AREX＋6 号线 · 机场大巴 6702",
            "lead": "直达梨泰院的机场大巴 6030 停运中。请乘 AREX 普通列车到孔德换乘 6 号线，或乘 6702 路大巴到梨泰院2洞站。",
            "notice": "机场大巴 6030（汉南洞·梨泰院·龙山）停运中 — 运营公司已公告延长停运至 2027 年 3 月 3 日（2026 年 8 月 27 日通知）。不要在站台等待。",
            "routes": [
              { "label": "AREX 普通列车＋6 号线", "time": "AREX 到孔德 → 6 号线到梨泰院", "fare": "用 T-money T1 ₩4,750 · T2 ₩5,350", "where": "地下1层 交通中心 — 普通列车闸口", "note": "只坐普通列车：直通列车直达首尔站不停车。孔德站可换乘 5、6 号线 — 换 6 号线（梨泰院方向）。" },
              { "label": "机场大巴 6702（南山 / 东大门）", "time": "机场出发 T1 06:05–23:05 · T2 05:45–22:45 · 每 35–45 分钟", "fare": "₩18,000（儿童 ₩12,000）", "where": "T1：1层 3B · T2：地下1层 18 号站台", "note": "K 机场大巴。机场→市区停靠“梨泰院2洞居民中心”和“南山（首尔君悦酒店）”— 在梨泰院站上坡处。站台号依据 airport.kr 巴士信息（2026年12月）— 当天请看现场指示。" }
            ],
            "pending": ["从 6702 车站到梨泰院站的步行路线 — 即将补充"]
          },
          "jongno": {
            "name": "钟路",
            "tag": "机场大巴 6002 · AREX＋1 号线",
            "lead": "机场大巴 6002 经钟路开往清凉里站。坐地铁的话，乘 AREX 到首尔站换乘 1 号线。",
            "routes": [
              { "label": "机场大巴 6002", "time": "", "fare": "₩17,000", "where": "T1：1层 6 号站台 · T2：地下1层 30 号站台", "note": "开往清凉里站 · 经东大门、钟路、新村、合井 · 在售票柜台或自动售票机买票。站台号与票价依据 airport.kr 线路页面（2026年12月）— 当天请再确认。" },
              { "label": "AREX＋1 号线", "time": "AREX 到首尔站 → 1 号线往钟阁·钟路3街方向", "fare": "普通列车 T1 ₩4,750 · T2 ₩5,350 · 直通 ₩13,000", "where": "AREX：地下1层交通中心 → 首尔站", "note": "在首尔站下车，换乘 1 号线。" }
            ],
            "pending": ["钟路一带 6002 路的具体站名 — 即将补充"]
          },
          "seoul": {
            "name": "首尔站",
            "tag": "AREX 终点 · 1、4 号线 · KTX",
            "lead": "机场铁路的终点就是首尔站，是进入市中心最快、最稳妥的方式。从这里可换乘 1、4 号线和 KTX。",
            "routes": [
              { "label": "AREX 直通列车", "time": "T1 43 分钟 · T2 51 分钟", "fare": "₩13,000（儿童 ₩9,500）", "where": "地下1层 交通中心 — 直通列车服务中心", "note": "指定座席 · 需另购车票（不可用 T-money）· 机场出发首班 T2 05:16 / T1 05:24，末班 T2 22:40 / T1 22:48 · 每天 56 班，11:00–18:00 平均约 35 分钟一班。" },
              { "label": "AREX 普通列车", "time": "T1 59 分钟 · T2 66 分钟（部分列车 +2–6 分钟）", "fare": "用 T-money T1 ₩4,750 · T2 ₩5,350", "where": "地下1层 交通中心 — 普通列车闸口", "note": "最便宜 · 停靠金浦机场、麻谷渡口、数码媒体城、弘大入口、孔德、首尔站 · 单程票 +₩100，₩500 押金在到达站退还。" },
              { "label": "首尔站换乘", "time": "", "fare": "", "where": "1 号线 · 4 号线 · KTX · 京义线", "note": "去市厅、明洞、东大门方向，在这里换乘 1 号线或 4 号线。" }
            ],
            "pending": ["末班车后的出租车·深夜出行方式 — 即将补充"]
          },
          "suseo": {
            "name": "水西站",
            "tag": "SRT · 3 号线 · 水仁盆唐线",
            "lead": "水西是位于江南的 SRT 高铁终点站。从仁川机场可乘 6300 路大巴，或乘 AREX 再换地铁。",
            "routes": [
              { "label": "机场大巴 6300", "time": "机场出发 首班 05:50 · 末班 23:07 · 每天 42 班，15–60 分钟一班", "fare": "₩17,000（儿童 ₩11,000）", "where": "T1：1层 4A–4B · T2：地下1层 14–16 号站台", "note": "首尔机场大巴（开往江一 Riverpark 10 园区 / 渼沙江边）· 停靠水西站（现代 Venture 大厦）· 在售票柜台或自动售票机买票。" },
              { "label": "AREX＋3 号线", "time": "AREX 到首尔站 → 4 号线到忠武路 → 3 号线到水西", "fare": "用 T-money T1 ₩4,750 · T2 ₩5,350", "where": "AREX：地下1层交通中心 → 首尔站", "note": "SRT、3 号线与水仁盆唐线在水西站交汇（SR 官方）。地铁所需时间和票价 — 核实中。" }
            ],
            "pending": ["6300 车站与 SRT·地铁入口之间的步行路线 — 即将补充", "从仁川出发只坐地铁的时间和票价 — 核实中"]
          }
        }
      }
    },
    "ko": {
      "meta": { "title": "ICN Landing — 한국 공항 가이드" },
      "brandSub": "한국 공항 가이드",
      "langAria": "언어",
      "airportLabel": "공항",
      "tabs": {
        "icn": { "city": "인천", "full": "인천국제공항" },
        "gmp": { "city": "김포", "full": "김포국제공항" },
        "cju": { "city": "제주", "full": "제주국제공항" }
      },
      "jump": {
        "aria": "이 페이지에서",
        "items": ["영상", "체크리스트", "터미널 지도", "서울 가는 법", "서울 주요 거점", "교통카드", "여행 준비물"]
      },
      "verifiedChip": "공항·철도 공식 페이지 대조 · 2026년 12월",
      "hero": {
        "kicker": "인천국제공항 · ICN",
        "h1a": "인천공항에 막 내렸다면?",
        "h1b": "첫 5분, 이걸로 끝.",
        "lead": "환전, 유심, 티머니 카드, 서울로 가는 열차까지 — T1·T2에서 어디로 가야 하는지 한눈에.",
        "stats": [
          { "big": "43 / 51분", "label": "공항철도 직통열차로 서울역까지 — T1 / T2" }, { "big": "₩13,000", "label": "직통열차 성인 운임" },
          { "big": "5단계", "label": "도착부터 승차까지 체크리스트" }
        ],
        "t1line": "T1 · 입국장 A~F · 출입구 1~14",
        "t2line": "T2 · 입국장 A~B · 출입구 1~10"
      },
      "chk": {
        "title": "도착 후 5분 체크리스트",
        "sub": "끝낸 단계를 탭하세요. 체크는 이 기기에 저장됩니다.",
        "progress": "{n} / 5 완료",
        "reset": "초기화",
        "terminal": "터미널",
        "t1": "제1터미널",
        "t2": "제2터미널",
        "footnote": "화장실: 1층 입국장 주변과 지하1층 교통센터 — 표지판을 따라가세요.",
        "tipLabel": "팁",
        "warnLabel": "주의",
        "items": [
          {
            "id": "exchange",
            "no": "1",
            "title": "현금(원) 마련 — 환전·ATM",
            "lead": "24시간 되는 곳부터 먼저. 낮 창구는 06:00~22:00.",
            "t1": [
              "우리은행 — 24시간, 6·11번 출입구 부근", "24시간 ATM — 4·6·9·11번 출입구 부근, 지하1층 공항철도 승차권 발매기 인근에도",
              "낮(06:00~22:00): 하나 4번 출입구 부근 · KB 9번 출입구 부근"
            ],
            "t2": [
              "우리은행 — 24시간, 7번 출입구 부근", "24시간 ATM — 3·7번 출입구 부근, 지하1층 동편 우리은행 영업점 내에도",
              "낮(06:00~22:00): KB 1·2번 출입구 사이 · 하나 4번 출입구 부근 · 하나 10번 출입구 부근"
            ]
          },
          {
            "id": "sim",
            "no": "2",
            "title": "인터넷 연결 — 유심·eSIM",
            "lead": "통신사 부스는 1층에 있습니다. 여권을 준비하세요.",
            "t1": ["A입국장 부근 — KT · SKT · LG U+ (06:00~22:00)", "F입국장 부근 — KT · SKT · LG U+ (24시간)"],
            "t2": ["4번 출입구 부근 — KT(24시간) · LG U+(24시간)", "7번 출입구 부근 — SKT(24시간) · LG U+(06:00~22:00)"]
          },
          {
            "id": "tmoney",
            "no": "3",
            "title": "티머니 카드 구매 — 24시간 편의점",
            "lead": "카드값은 약 3,000~5,000원, 충전은 별도(대부분 현금).",
            "t1": ["CU — B·E 입국장 부근, 2·13번 출입구 부근 (모두 24시간)"],
            "t2": ["GS25 — A입국장 부근 (24시간)", "CU — 10번 출입구 부근 · 1층 중앙 · 지하1층 교통센터 (모두 24시간)"],
            "tip": "현금이 없다면? 지하1층 공항철도역 자판기에서 선충전 티머니 카드 15,000원(카드 5,000 + 충전금 10,000). 현금이나 신용카드로 결제할 수 있습니다.",
            "warn": "기후동행카드(단기권)는 인천공항에서 판매·충전 불가 — 먼저 티머니를 준비하세요."
          },
          {
            "id": "luggage",
            "no": "4",
            "title": "짐 보관",
            "lead": "짐 보관 카운터는 3층(출발 층) 또는 1번 게이트 부근에 있습니다.",
            "t1": ["짐캐리 — 3층 B 체크인 카운터 부근 (07:00~21:00)", "짐캐리 — 3층 N 체크인 카운터 부근 (24시간)"],
            "t2": [
              "한진택배 — 1층 1번 게이트 부근, 서편 끝 (07:00~21:00)", "짐 보관 — 1층 10번 출입구 부근 (07:00~21:00)",
              "한진택배 — 3층 1번 게이트 부근, 서편 끝 (24시간)"
            ]
          },
          {
            "id": "transit",
            "no": "5",
            "title": "열차·버스 타러 가기 — 지하1층 교통센터",
            "lead": "공항철도는 두 터미널 모두 지하1층에서 출발합니다.",
            "t1": ["공항철도 직통·일반열차 — 지하1층 교통센터", "공항버스 — 1층 버스 베이 3~13 · 1층 매표소와 24시간 무인발권기"],
            "t2": ["공항철도 직통·일반열차 — 지하1층 교통센터", "공항버스 — 지하1층 버스터미널 6~44번 홈 · 유인 매표소 04:00~24:00, 24시간 무인발권기는 지하1층"]
          }
        ]
      },
      "map": {
        "title": "터미널 지도",
        "sub": "1층 입국장을 한눈에. 카테고리나 장소를 고르면 지도 위 핀이 켜집니다.",
        "cats": {
          "all": "전체",
          "exchange": "환전",
          "atm": "ATM",
          "sim": "유심·eSIM",
          "convenience": "24시간 편의점",
          "luggage": "짐 보관",
          "restroom": "화장실",
          "info": "안내",
          "transit": "철도·버스"
        },
        "floorNote": "지도는 1층 입국장(일반지역) 기준입니다. 지하1층·3층 장소는 아래 목록에 있습니다.",
        "selectedLabel": "선택됨",
        "listTitle": "이 지도의 장소",
        "cardTitle": "전체 크기 지도 카드",
        "cardSub": "같은 터미널 지도를 공유 카드 이미지로 — 영어·일본어 버전.",
        "cardEn": "English",
        "cardJa": "日本語",
        "open": "크게 보기",
        "close": "닫기",
        "svgAria": "{term} 입국장 지도 — 출입구와 주요 시설",
        "floorStrip": { "t1": "지하1층: 공항철도 · 1층 밖: 공항버스 3~13번 홈 · 3층: 체크인·짐 보관", "t2": "지하1층: 공항철도 · 공항버스 6~44번 홈 · CU(중앙) · 3층: 체크인·짐 보관" },
        "places": {
          "t1": [
            { "id": "t1-ex-woori", "cat": "exchange", "floor": "1F", "time": "24시간", "name": "우리은행", "where": "6·11번 출입구 부근" },
            { "id": "t1-ex-hana", "cat": "exchange", "floor": "1F", "time": "06:00–22:00", "name": "하나은행", "where": "4번 출입구 부근 · E입국장 수하물수취지역 안에도" },
            { "id": "t1-ex-kb", "cat": "exchange", "floor": "1F", "time": "06:00–22:00", "name": "KB국민은행", "where": "9번 출입구 부근" },
            { "id": "t1-ex-kb-duty", "cat": "exchange", "floor": "1F", "time": "24시간", "name": "KB국민은행 (면세지역)", "where": "B입국장 부근 면세지역" },
            { "id": "t1-atm-public", "cat": "atm", "floor": "1F", "time": "24시간", "name": "공용 ATM", "where": "4·6·9·11번 출입구 부근" },
            { "id": "t1-atm-b1", "cat": "atm", "floor": "B1", "time": "24시간", "name": "공용 ATM", "where": "공항철도 일반열차 승차권 발매기 인근" },
            { "id": "t1-sim-a", "cat": "sim", "floor": "1F", "time": "06:00–22:00", "name": "KT · SKT · LG U+", "where": "A입국장 부근" },
            { "id": "t1-sim-f", "cat": "sim", "floor": "1F", "time": "24시간", "name": "KT · SKT · LG U+", "where": "F입국장 부근" },
            { "id": "t1-cv-b", "cat": "convenience", "floor": "1F", "time": "24시간", "name": "CU", "where": "B입국장 부근" },
            { "id": "t1-cv-e", "cat": "convenience", "floor": "1F", "time": "24시간", "name": "CU", "where": "E입국장 부근" },
            { "id": "t1-cv-2", "cat": "convenience", "floor": "1F", "time": "24시간", "name": "CU", "where": "2번 출입구 부근" },
            { "id": "t1-cv-13", "cat": "convenience", "floor": "1F", "time": "24시간", "name": "CU", "where": "13번 출입구 부근" },
            { "id": "t1-lug-b", "cat": "luggage", "floor": "3F", "time": "07:00–21:00", "name": "짐캐리 짐 보관", "where": "B 체크인 카운터 부근" },
            { "id": "t1-lug-n", "cat": "luggage", "floor": "3F", "time": "24시간", "name": "짐캐리 짐 보관", "where": "N 체크인 카운터 부근" },
            { "id": "t1-wc-1f", "cat": "restroom", "floor": "1F", "time": "", "name": "화장실", "where": "각 입국장(A~F) 주변" },
            { "id": "t1-wc-b1", "cat": "restroom", "floor": "B1", "time": "", "name": "화장실", "where": "지하1층 교통센터" },
            { "id": "t1-info-5", "cat": "info", "floor": "1F", "time": "24시간", "name": "안내데스크", "where": "5번 출입구 부근" },
            { "id": "t1-info-10", "cat": "info", "floor": "1F", "time": "24시간", "name": "안내데스크", "where": "10번 출입구 부근" },
            { "id": "t1-businfo", "cat": "info", "floor": "1F", "time": "06:00–22:00 · 24시간", "name": "공항버스 안내", "where": "11번 출입구(06:00~22:00) · 9번 출입구(24시간)" },
            { "id": "t1-arex", "cat": "transit", "floor": "B1", "time": "", "name": "공항철도(AREX) 직통·일반열차", "where": "지하1층 교통센터" },
            { "id": "t1-bus", "cat": "transit", "floor": "1F", "time": "", "name": "공항버스", "where": "1층 버스 베이 3~13 · 1층 매표소와 24시간 무인발권기" }
          ],
          "t2": [
            { "id": "t2-ex-woori", "cat": "exchange", "floor": "1F", "time": "24시간", "name": "우리은행", "where": "7번 출입구 부근" },
            { "id": "t2-ex-kb", "cat": "exchange", "floor": "1F", "time": "06:00–22:00", "name": "KB국민은행", "where": "1·2번 출입구 사이" },
            { "id": "t2-ex-hana4", "cat": "exchange", "floor": "1F", "time": "06:00–22:00", "name": "하나은행", "where": "4번 출입구 부근" },
            { "id": "t2-ex-hana10", "cat": "exchange", "floor": "1F", "time": "06:00–22:00", "name": "하나은행", "where": "10번 출입구 부근" },
            { "id": "t2-atm-37", "cat": "atm", "floor": "1F", "time": "24시간", "name": "공용 ATM", "where": "3·7번 출입구 부근" },
            { "id": "t2-atm-b1", "cat": "atm", "floor": "B1", "time": "24시간", "name": "공용 ATM", "where": "지하1층 동편 우리은행 영업점 내" },
            { "id": "t2-sim-4", "cat": "sim", "floor": "1F", "time": "24시간", "name": "KT · LG U+", "where": "4번 출입구 부근" },
            { "id": "t2-sim-7", "cat": "sim", "floor": "1F", "time": "24시간 · LG U+ 06:00–22:00", "name": "SKT · LG U+", "where": "7번 출입구 부근" },
            { "id": "t2-cv-a", "cat": "convenience", "floor": "1F", "time": "24시간", "name": "GS25", "where": "A입국장 부근" },
            { "id": "t2-cv-10", "cat": "convenience", "floor": "1F", "time": "24시간", "name": "CU", "where": "10번 출입구 부근" },
            { "id": "t2-cv-center", "cat": "convenience", "floor": "1F", "time": "24시간", "name": "CU", "where": "1층 중앙" },
            { "id": "t2-cv-b1", "cat": "convenience", "floor": "B1", "time": "24시간", "name": "CU", "where": "지하1층 교통센터 (중앙)" },
            { "id": "t2-lug-g1-1f", "cat": "luggage", "floor": "1F", "time": "07:00–21:00", "name": "한진택배 짐 보관", "where": "1번 게이트 부근 (서편 끝)" },
            { "id": "t2-lug-10", "cat": "luggage", "floor": "1F", "time": "07:00–21:00", "name": "짐 보관", "where": "10번 출입구 부근" },
            { "id": "t2-lug-g1-3f", "cat": "luggage", "floor": "3F", "time": "24시간", "name": "한진택배 짐 보관", "where": "1번 게이트 부근 (서편 끝)" },
            { "id": "t2-wc-1f", "cat": "restroom", "floor": "1F", "time": "", "name": "화장실", "where": "1층 입국장" },
            { "id": "t2-wc-b1", "cat": "restroom", "floor": "B1", "time": "24시간", "name": "화장실", "where": "지하1층 교통센터" },
            { "id": "t2-info", "cat": "info", "floor": "1F", "time": "", "name": "안내데스크 (2곳)", "where": "1층 입국장" },
            { "id": "t2-arex", "cat": "transit", "floor": "B1", "time": "", "name": "공항철도(AREX) 직통·일반열차", "where": "지하1층 교통센터" },
            { "id": "t2-bus", "cat": "transit", "floor": "B1", "time": "", "name": "공항버스 터미널", "where": "지하1층 6~44번 홈 · 유인 매표소 04:00~24:00 · 24시간 무인발권기" }
          ]
        }
      },
      "seoul": {
        "title": "서울 가는 법 — 공항철도 vs 리무진",
        "sub": "인천에서 서울로 가는 세 가지 방법. 머무는 곳과 짐의 양으로 고르세요.",
        "cols": ["AREX 직통열차", "AREX 일반열차", "공항 리무진"],
        "colTags": ["가장 빠름", "가장 저렴", "호텔 근처 정차"],
        "rowLabels": ["서울역까지", "성인 운임", "좌석·승차권", "정차역", "타는 곳", "첫차·막차", "배차", "추천"],
        "rows": [
          ["T1 43분 · T2 51분", "T1 59분 · T2 66분 (일부 열차 +2~6분)", "교통 상황에 따라 다름 — 노선 확인"],
          [
            "₩13,000 (어린이 ₩9,500)", "티머니로 T1 ₩4,750 · T2 ₩5,350 (1회권 +₩100, ₩500 보증금은 도착역 환급)",
            "₩17,000~18,000 (노선마다 다름)"
          ],
          ["지정좌석. 별도 승차권 — 티머니 불가", "자유석. 티머니 태그", "매표소·키오스크에서 승차권 발권 — 티머니로 바로 탈 수 없습니다"],
          ["무정차", "김포공항 · 마곡나루 · 디지털미디어시티 · 홍대입구 · 공덕 · 서울역", "호텔 근처 정류장 — 아래 노선 참고"],
          ["지하1층 교통센터 — 직통열차 고객안내센터", "지하1층 교통센터 — 일반열차 개찰구", "T1: 1층 버스 베이 3~13 · T2: 지하1층 버스 베이 6~44"],
          [
            "공항발: 첫차 T2 05:16 · T1 05:24 / 막차 T2 22:40 · T1 22:48", "역별·요일별 시각표 확인", "노선에 따라 다름 — airport.kr 버스 검색에서 확인"
          ],
          ["1일 56회 · 11:00~18:00 평균 약 35분 간격", "직통열차보다 자주 다님", "노선에 따라 다름"],
          ["서울역까지 가장 빠름, 짐 많을 때", "가장 저렴, 홍대·공덕에 편함 (홍대입구에서 하차)", "호텔 근처에 정류장이 있을 때"]
        ],
        "quickTitle": "한 줄 선택",
        "quick": [
          "서울역까지 가장 저렴하게 → 일반열차 (T1 ₩4,750)", "가장 빠르고 좌석 보장 → 직통열차 (T1 43분)", "홍대·공덕에 머문다면 → 일반열차 타고 그대로 하차",
          "호텔 근처에 리무진 정류장이 있다면 → 아래 노선 확인"
        ],
        "routesTitle": "공항 리무진 노선·승차장",
        "routeCols": ["목적지", "노선", "T1 승차장", "T2 승차장", "성인"],
        "routeNote": "T1 승차장 번호는 버스 베이 번호로, 출입구 번호와 다릅니다. 운수사 및 airport.kr 노선 상세(2026년 12월) 기준 — 당일 airport.kr → 버스 검색에서 다시 확인하세요.",
        "routes": [
          { "dest": "명동", "no": "6015", "t1": "5 (5B-2)", "t2": "28", "fare": "₩17,000", "via": "명동역 종점 · 충정로·공덕·마포 경유" },
          { "dest": "강남·코엑스·삼성역", "no": "6703", "t1": "3 (3B)", "t2": "19", "fare": "₩18,000", "via": "신논현·봉은사·삼성역·역삼·논현 경유" },
          { "dest": "역삼·강남역·고속터미널", "no": "6020", "t1": "4 (4A/4B)", "t2": "16", "fare": "₩17,000", "via": "역삼역 종점 · 강남·교대·고속터미널 경유" },
          { "dest": "잠실역", "no": "6200", "t1": "4 (4A/4B)", "t2": "14", "fare": "₩17,000", "via": "잠실역 종점 · 천호·강동구청 경유" },
          { "dest": "삼성역(도심공항)", "no": "6103", "t1": "7", "t2": "21", "fare": "₩18,000", "via": "삼성역·코엑스(도심공항) 직통" },
          { "dest": "왕십리역", "no": "6010", "t1": "5", "t2": "32", "fare": "₩17,000", "via": "한남·동부이촌 경유" },
          { "dest": "청량리역", "no": "6002", "t1": "6", "t2": "30", "fare": "₩17,000", "via": "동대문·종로·신촌·합정 경유" },
          { "dest": "신도림·목동", "no": "6018", "t1": "5", "t2": "32", "fare": "₩17,000", "via": "오목교·목동 경유" }
        ]
      },
      "transit": {
        "title": "티머니 vs 기후동행카드",
        "sub": "공항에서 사야 할 교통카드, 그리고 여기서는 살 수 없는 카드.",
        "cols": ["티머니 (T-money)", "기후동행카드 단기권"],
        "colTags": ["공항에서 구매 가능", "서울 시내 전용"],
        "rowLabels": ["성격", "가격", "인천공항에서 살 수 있나", "공항에서 공항철도 탈 수 있나", "사용 범위", "해외카드 결제", "사용 시작일", "추천"],
        "rows": [
          ["선불 충전식 — 탈 때마다 요금 차감", "서울 지하철·시내버스 1~7일 무제한"],
          ["카드 약 ₩3,000~5,000 + 충전", "카드 ₩3,000 + 1일 ₩5,000 · 2일 ₩8,000 · 3일 ₩10,000 · 5일 ₩15,000 · 7일 ₩20,000"],
          [
            "24시간 CU/GS25에서 판매. 지하1층 공항철도역 자판기의 선충전 카드 ₩15,000(카드 ₩5,000 + 충전금 ₩10,000) — 현금·신용카드 결제 가능",
            "인천공항에서는 판매·충전 불가. 서울교통공사 1~8호선 역 발매기 또는 서울 시내 편의점에서 구매."
          ],
          ["가능 — 일반열차 (직통열차는 별도 승차권 필요)", "불가 — 공항에서는 승차할 수 없습니다. 서울에서 공항 방향으로 타서 T1·T2에서 하차만 가능. 직통열차·리무진·광역버스는 제외."],
          ["전국 지하철·버스·택시·편의점", "서울 지하철 + 서울시 내·마을버스만. 신분당선·GTX·서울 밖 지하철·공항/광역버스는 제외."],
          [
            "충전은 사실상 현금. 공항 선충전 카드는 신용카드 가능",
            "2026년 3월부터 1~8호선 발매기에서 해외 발급 Visa/Master 가능(수수료 약 3.7%). 안드로이드 12 이상 모바일카드, 아이폰은 실물카드만."
          ],
          ["충전 즉시", "충전한 날이 1일째 — 사전 충전 불가"],
          ["서울 1~2일, 또는 공항버스·택시 이용", "서울 3일 이상, 하루 2회 이상 탑승"]
        ],
        "warn": "인천공항에서는 기후동행카드를 살 수도, 충전할 수도 없고, 공항철도도 탈 수 없습니다. 먼저 티머니를 준비하세요.",
        "buyTitle": "공항에서 티머니 사는 곳",
        "buyRows": [
          "24시간 CU / GS25 — T1: B·E 입국장, 2·13번 출입구 · T2: A입국장, 10번 출입구, 1층 중앙, 지하1층 중앙",
          "지하1층 공항철도역 자판기 — 선충전 카드 ₩15,000 (카드 ₩5,000 + 충전금 ₩10,000) · 현금·신용카드 결제"
        ],
        "breakTitle": "지하철 기본요금 ₩1,550 기준 손익분기",
        "breakRows": [
          "1일 ₩5,000 ≈ 3.2회", "3일 ₩10,000 ≈ 6.5회 (하루 약 2.2회)", "5일 ₩15,000 ≈ 9.7회 (하루 약 1.9회)",
          "7일 ₩20,000 ≈ 12.9회 (하루 약 1.8회)"
        ],
        "breakNote": "카드값(₩3,000) 제외. 서울 지하철 기본요금 약 ₩1,550 (2026년).",
        "rule": "한 줄 요약: 서울 1~2일, 또는 공항버스·택시를 쓴다면 → 티머니. 3일 이상 하루 2회 이상 탄다면 → 기후동행카드."
      },
      "cards": {
        "title": "여행 준비물",
        "sub": "내리기 전에 미리 예약해 두면 좋은 것들.",
        "badge": "제휴 링크 · 준비 중",
        "items": [
          { "tag": "eSIM", "title": "한국 eSIM — 내리는 순간 바로 연결", "text": "출국 전에 설치하고 비행기에서 내리면 켜기만 하면 됩니다. 통신사 부스 줄을 설 필요 없어요.", "cta": "eSIM 요금 보기", "service": "한국 eSIM 요금제" },
          { "tag": "AREX", "title": "AREX 직통열차 티켓 — 서울역까지 43분", "text": "지정좌석, 무정차. 별도 승차권이 필요합니다(티머니 불가). 이른 아침 열차는 미리 예약하세요.", "cta": "직통열차 예약", "service": "AREX 직통열차 티켓" },
          { "tag": "리무진", "title": "공항 리무진 — 호텔 근처 정류장까지", "text": "6015 명동, 6703 강남·코엑스, 6200 잠실 등. 노선별 승차장을 확인하세요 — T1은 1층, T2는 지하1층.", "cta": "리무진 노선 보기", "service": "공항 리무진 티켓" },
          { "tag": "픽업", "title": "프라이빗 픽업 — 도착장에서 기사님이 대기", "text": "심야 도착이나 짐이 많을 때. 1층 입국장에서 만납니다.", "cta": "픽업 서비스 비교", "service": "프라이빗 공항 픽업" }
        ],
        "disclosure": "제휴 링크가 공개되면 예약 시 수수료를 받을 수 있으며, 추가 비용은 없습니다. 추천 내용은 달라지지 않습니다.",
        "modalTitle": "제휴 링크가 아직 연결되지 않았습니다",
        "modalText": "지금은 시안(미리보기)입니다. 사이트가 공개되면 이 버튼은 ‘{service}’ 예약 제휴 페이지로 연결됩니다 — 제휴(어필리에이트) 링크입니다.",
        "modalClose": "확인"
      },
      "gmp": {
        "kicker": "김포국제공항 · GMP",
        "h1": "김포공항 (GMP)",
        "h1b": "서울에서 가장 가까운 공항.",
        "lead": "김포는 서울 바로 옆에 있습니다. 국내선 1층 서편 에스컬레이터로 내려가면 5호선·9호선·공항철도(AREX) 김포공항역, 두 터미널 사이는 무료 순환버스가 연결합니다.",
        "soon": "가이드 준비 중 — 핵심 정보만 먼저",
        "sections": [
          {
            "title": "서울 시내로",
            "rows": [
              ["지하철·공항철도", "국내선 1층 서편 에스컬레이터로 내려가면 김포공항역 — 5호선 · 9호선 · AREX (김포골드라인·서해선도 함께)"],
              [
                "김포공항 승차 AREX 일반열차 운임(성인·교통카드)", "서울역 ₩1,750 · 공덕 ₩1,750 · 홍대입구 ₩1,650 · 디지털미디어시티 ₩1,650 · 마곡나루 ₩1,550"
              ],
              ["직통열차", "AREX 직통열차는 김포공항에 서지 않습니다."],
              ["5호선", "여의도 · 광화문 · 종로3가 · 동대문역사문화공원 · 올림픽공원"],
              ["9호선", "당산 · 여의도 · 고속터미널 · 신논현 · 종합운동장 · 올림픽공원"]
            ]
          },
          {
            "title": "터미널 사이 이동",
            "rows": [
              ["무료 공항순환버스", "국내선과 국제선은 별도 건물입니다. 여객+화물 06:00~23:00 · 여객 전용 08:00~23:00."],
              ["배차", "여객 전용 12~15분 · 여객+화물 07:00~20:00은 15~20분(그 외 25분)."],
              ["타는 곳", "국제선 1층: 1번 게이트 나가서 오른쪽 → 5번 정류장 · 국내선 1층: 4번 게이트 나가서 왼쪽 → 8번 정류장"]
            ]
          },
          {
            "title": "버스·택시",
            "rows": [
              ["시외버스", "11-1 · 11-2 · 11-3 · 11-4 — 국내선 1층 서편, 1번 게이트 부근"],
              ["시내버스", "국내선 1층 동편 2~6번(종점·서울 방면) · 서편 9~10번(일산·인천 방면)"],
              ["리무진", "횡단보도 건너 맞은편, 12~15번"],
              ["택시", "국내선 6·8번 게이트 → 횡단보도 건너 택시 승강장"]
            ]
          },
          {
            "title": "인천(ICN) ↔ 김포(GMP)",
            "rows": [
              ["AREX 일반열차", "T1 → 김포공항 ₩4,350 · T2 → 김포공항 ₩4,950 (성인·교통카드). 공식 페이지에 소요시간은 표기돼 있지 않습니다 — 당일 확인하세요."],
              ["직통열차", "김포공항에는 서지 않습니다."]
            ]
          }
        ],
        "soonTitle": "전체 가이드에 추가 예정",
        "soonList": ["김포 5분 체크리스트", "터미널·버스 승차장 지도", "리무진 노선·운임", "ICN ↔ GMP 환승 안내"]
      },
      "cju": {
        "kicker": "제주국제공항 · CJU",
        "h1": "제주공항 (CJU)",
        "h1b": "다섯 개 게이트, 다섯 가지 출구.",
        "lead": "어느 게이트로 나가느냐에 따라 버스·택시·리무진·렌터카 셔틀이 갈립니다. 한눈에 정리했어요.",
        "soon": "가이드 준비 중 — 핵심 정보만 먼저",
        "gateWord": "게이트",
        "gatesTitle": "게이트별 (1층)",
        "gates": [
          {
            "gate": "2",
            "title": "시내·시외버스",
            "rows": [
              "나가자마자 바로 앞이 시내·시외버스 승차장.", "심야버스 3001 · 3003 · 3004도 2·5번 게이트 앞 정차 (3003은 평일만).",
              "2번 게이트 앞 시티투어 1111 — 1일권 ₩12,000 · 1회 ₩5,000 · 월요일 미운행."
            ]
          },
          {
            "gate": "3",
            "title": "택시·렌터카 셔틀",
            "rows": ["나가서 횡단보도를 건너면 택시 승강장.", "렌터카 셔틀: 3번 또는 5번 게이트 → 횡단보도 → “렌터카하우스 가는 길” 표지 → 예약한 업체의 승강장 번호 확인."]
          },
          {
            "gate": "4",
            "title": "급행버스 800 · 800-1 · 801",
            "rows": ["4번 게이트 앞 ⑤ 급행버스(평화로) 정류장 → 서귀포버스터미널 등.", "요금 ₩1,300~5,000 · 800번은 06:50~20:15, 40~80분 간격."]
          },
          {
            "gate": "5",
            "title": "리무진 600 · 601 & 렌터카 셔틀",
            "rows": [
              "문에서 오른쪽으로 10m → 리무진 승강장.", "600 → 서귀포칼호텔 · 50분 간격 — 요금 ₩1,300~5,500.",
              "601 → 제주국제컨벤션센터(ICC) · 20~60분 간격 — 요금 ₩1,300~5,500.", "렌터카 셔틀도 3번 또는 5번 게이트에서."
            ]
          }
        ],
        "goodTitle": "알아두면 좋은 것",
        "good": [
          "2024년 7월 이후 제주 버스 대부분은 현금 불가 — 교통카드(티머니 등 전국호환 선불카드)를 준비하세요.",
          "짐 보관: 국제선 1층 06:00~22:00 · 국제선 3층 06:00~21:20 (공항 시설 안내). 운영사(짐캐리) 안내는 “1층 5번 게이트, 06:00~21:30”으로 달라 현장 확인이 필요합니다.",
          "심야버스 3001 · 3003 · 3004는 2·5번 게이트 앞 정차 — 3003은 평일만."
        ],
        "verifyTitle": "확인 중 — 당일 현장에서",
        "verifyList": [
          "업체별 렌터카 셔틀 승차 구역 (예약 업체 문의)", "제주공항 내 교통카드 구매·충전 장소", "짐 보관 요금", "리무진 600 · 601 첫차·막차 시간",
          "국제선 1층과 국내선 1층 사이 도보 동선"
        ],
        "soonTitle": "전체 가이드에 추가 예정",
        "soonList": ["제주 5분 체크리스트", "짐 보관 요금과 정확한 위치", "리무진 600 · 601 시각표", "업체별 렌터카 셔틀 승강장", "제주공항 교통카드 구매·충전"]
      },
      "footer": {
        "verified": "공항·AREX·서울교통공사 공식 페이지 대조 (2026년 12월). 운영시간·요금·승차장은 바뀔 수 있으니 당일 현장 표지판을 확인하세요.",
        "sourcesTitle": "공식 출처",
        "disclosure": "제휴 링크가 공개되면 예약 시 수수료를 받을 수 있으며, 추가 비용은 없습니다. 추천 내용은 달라지지 않습니다.",
        "preview": "시안(미리보기) · 2026년 12월 · ICN Landing — 한국 공항 가이드"
      },
      "videos": {
        "title": "국적별 영상 — 하나를 고르면 섹션별 설명이 열립니다",
        "sub": "언어를 고르고 영상 카드를 탭하세요. 아래에 섹션별 상세 설명이 열리고, 각 단계에서 영상의 그 장면으로 바로 이동합니다.",
        "catLabel": "국적 / 언어",
        "soonBadge": "준비 중",
        "videoTitle": "인천공항 입국 5분 체크리스트 (지도판)",
        "videoMeta": "인천(ICN) · T1·T2 · 10개 장면",
        "pickHint": "탭하면 설명이 열려요",
        "selectedTag": "선택됨",
        "stepsTitle": "섹션별 상세 설명",
        "stepsSub": "시간 표시를 탭하면 영상이 그 장면으로 점프해 재생됩니다.",
        "seekAria": "{t}부터 영상 재생",
        "nowPlaying": "재생 중",
        "guideLocked": "위 영상 카드를 탭하면 섹션별 설명이 열립니다.",
        "inProductionTitle": "{name} 버전 영상은 준비 중입니다",
        "inProductionBody": "{name} 버전 영상은 제작 중입니다. 아래 섹션별 설명은 {name}(으)로 먼저 볼 수 있어요.",
        "upcomingTitle": "{name} — 다음 업데이트에서 추가",
        "upcomingBody": "{name} 버전 영상과 설명을 준비하고 있습니다. 지금은 영어·일본어 영상을 볼 수 있어요.",
        "upcomingCta": "영어 영상 보기",
        "nextTitle": "다음 업데이트",
        "nextList": ["국적별 김포(GMP)·제주(CJU) 공항 영상", "프랑스어·독일어·이탈리아어·러시아어 버전", "새로운 서울 주요 거점을 확인하는 대로 순차 추가"],
        "playerNote": "쇼츠의 슬라이드 판 — 10개 장면 + 원본 나레이션. 시간 표시를 탭하면 그 장면으로 이동합니다.",
        "playAria": "나레이션 재생",
        "pauseAria": "나레이션 일시정지",
        "sceneOf": "전체 {total}개 장면 중 {n}번째"
      },
      "hubs": {
        "title": "서울 주요 거점 가는 법 — 명동 · 이태원 · 종로 · 서울역 · 수서역",
        "sub": "인천공항(ICN) 기준. 공식으로 확인된 노선만 실었고, 새 거점과 세부 정보는 확인하는 대로 업데이트합니다.",
        "tabLabel": "서울 주요 거점",
        "fromLabel": "ICN 출발",
        "soonTitle": "확인 중 · 업데이트 예정",
        "sourceNote": "노선·요금·시간은 airport.kr·AREX·서울교통공사·각 버스 운수사 공식 안내(2026년 12월) 기준. 당일 현장 표지판을 다시 확인하세요.",
        "items": {
          "myeongdong": {
            "name": "명동",
            "tag": "리무진 6015 · AREX＋4호선",
            "lead": "리무진 6015는 명동역이 종점. 열차로는 AREX로 서울역까지 간 뒤 4호선으로 갈아탑니다.",
            "routes": [
              { "label": "공항 리무진 6015", "time": "소요 시간은 교통 상황에 따라 달라짐 — 노선에서 확인", "fare": "₩17,000", "where": "T1: 1층 5번 홈(5B-2) · T2: 지하1층 28번 홈", "note": "명동역 종점 · 충정로·공덕·마포 경유 · 매표소나 무인발권기에서 승차권 구매(티머니 태그 바로 탑승 불가)." },
              { "label": "AREX＋4호선", "time": "AREX로 서울역 → 4호선으로 명동", "fare": "일반열차 T1 ₩4,750 · T2 ₩5,350 · 직통 ₩13,000", "where": "AREX: 지하1층 교통센터 → 서울역", "note": "서울역에서 내려 4호선(명동 방면)으로 환승." }
            ],
            "pending": ["6015번 첫차·막차 시각과 정류소 위치 — 확인 중"]
          },
          "itaewon": {
            "name": "이태원",
            "tag": "AREX＋6호선 · 리무진 6702",
            "lead": "이태원 직행 리무진(6030)은 운행 중단 중. AREX 일반열차로 공덕까지 간 뒤 6호선으로 갈아타거나, 리무진 6702로 이태원2동 정류소까지 가세요.",
            "notice": "리무진 6030(한남동·이태원·용산)은 운행 중단 중 — 운수사가 2027년 3월 3일까지 중단 연장을 공지했습니다(2026년 8월 27일). 정류소에서 기다리지 마세요.",
            "routes": [
              { "label": "AREX 일반열차＋6호선", "time": "AREX로 공덕 → 6호선으로 이태원", "fare": "T-money 기준 T1 ₩4,750 · T2 ₩5,350", "where": "지하1층 교통센터 — 일반열차 개찰구", "note": "일반열차만: 직통열차는 서울역까지 무정차. 공덕역에서 5·6호선 환승 — 6호선(이태원 방면)으로 갈아탑니다." },
              { "label": "공항 리무진 6702 (남산/동대문)", "time": "공항 출발 T1 06:05~23:05 · T2 05:45~22:45 · 35~45분 간격", "fare": "₩18,000 (어린이 ₩12,000)", "where": "T1: 1층 3B · T2: 지하1층 18번 홈", "note": "K공항리무진. 공항→시내 정류소에 '이태원2동 주민센터'와 '남산(그랜드하얏트서울호텔)' — 이태원역에서 오르막 쪽에 있습니다. 홈 번호는 airport.kr 버스 정보(2026년 12월) 기준 — 당일 현장 표지판 확인." }
            ],
            "pending": ["6702 정류소에서 이태원역까지 도보 경로 — 업데이트 예정"]
          },
          "jongno": {
            "name": "종로",
            "tag": "리무진 6002 · AREX＋1호선",
            "lead": "리무진 6002는 종로를 지나 청량리역까지 갑니다. 열차로는 AREX로 서울역까지 간 뒤 1호선으로 갈아탑니다.",
            "routes": [
              { "label": "공항 리무진 6002", "time": "", "fare": "₩17,000", "where": "T1: 1층 6번 홈 · T2: 지하1층 30번 홈", "note": "청량리역행 · 동대문·종로·신촌·합정 경유 · 매표소나 무인발권기에서 승차권 구매. 홈 번호·요금은 airport.kr 노선 상세(2026년 12월) 기준 — 당일 재확인." },
              { "label": "AREX＋1호선", "time": "AREX로 서울역 → 1호선으로 종각·종로3가 방면", "fare": "일반열차 T1 ₩4,750 · T2 ₩5,350 · 직통 ₩13,000", "where": "AREX: 지하1층 교통센터 → 서울역", "note": "서울역에서 내려 1호선으로 환승." }
            ],
            "pending": ["종로 일대 6002번 정류소 이름 — 업데이트 예정"]
          },
          "seoul": {
            "name": "서울역",
            "tag": "AREX 종점 · 1·4호선 · KTX",
            "lead": "공항철도 종점이 서울역 — 도심으로 가장 빠르고 확실한 방법입니다. 여기서 1·4호선과 KTX로 갈아탑니다.",
            "routes": [
              { "label": "AREX 직통열차", "time": "T1 43분 · T2 51분", "fare": "₩13,000 (어린이 ₩9,500)", "where": "지하1층 교통센터 — 직통열차 고객안내센터", "note": "지정좌석 · 별도 승차권(T-money 불가) · 공항 출발 첫차 T2 05:16 / T1 05:24, 막차 T2 22:40 / T1 22:48 · 하루 56회, 11:00~18:00 평균 약 35분 간격." },
              { "label": "AREX 일반열차", "time": "T1 59분 · T2 66분 (일부 열차 +2~6분)", "fare": "T-money 기준 T1 ₩4,750 · T2 ₩5,350", "where": "지하1층 교통센터 — 일반열차 개찰구", "note": "가장 저렴 · 김포공항·마곡나루·디지털미디어시티·홍대입구·공덕·서울역 정차 · 1회용 승차권 +₩100, ₩500 보증금은 도착역에서 환급." },
              { "label": "서울역에서 환승", "time": "", "fare": "", "where": "1호선 · 4호선 · KTX · 경의선", "note": "시청·명동·동대문 방면은 여기서 1호선이나 4호선으로 환승." }
            ],
            "pending": ["막차 이후 택시·심야 이동편 — 업데이트 예정"]
          },
          "suseo": {
            "name": "수서역",
            "tag": "SRT · 3호선 · 수인분당선",
            "lead": "수서역은 강남의 SRT 고속철도 종착역. 인천공항에서는 리무진 6300, 또는 AREX와 지하철을 갈아타고 갑니다.",
            "routes": [
              { "label": "공항 리무진 6300", "time": "공항 출발 첫차 05:50 · 막차 23:07 · 하루 42회, 15~60분 간격", "fare": "₩17,000 (어린이 ₩11,000)", "where": "T1: 1층 4A~4B · T2: 지하1층 14~16번 홈", "note": "서울공항리무진(강일리버10단지·미사강변 방면) · 수서역(현대벤쳐빌) 정차 · 매표소나 무인발권기에서 승차권 구매." },
              { "label": "AREX＋3호선", "time": "AREX로 서울역 → 4호선으로 충무로 → 3호선으로 수서", "fare": "T-money 기준 T1 ₩4,750 · T2 ₩5,350", "where": "AREX: 지하1층 교통센터 → 서울역", "note": "SRT·3호선·수인분당선이 수서역에서 만납니다(SR 공식). 지하철 소요 시간·요금 — 확인 중." }
            ],
            "pending": ["6300 정류소와 SRT·지하철 입구 사이 도보 경로 — 업데이트 예정", "인천발 지하철만 이용할 때 소요 시간·요금 — 확인 중"]
          }
        }
      }
    }
  },
  "videos": {
    "nations": [
      { "code": "en", "flag": "🇺🇸", "name": "English", "ready": true },
      { "code": "ja", "flag": "🇯🇵", "name": "日本語", "ready": true },
      { "code": "zh", "flag": "🇨🇳", "name": "中文", "ready": true },
      { "code": "ko", "flag": "🇰🇷", "name": "한국어", "ready": true },
      { "code": "fr", "flag": "🇫🇷", "name": "Français", "ready": false },
      { "code": "de", "flag": "🇩🇪", "name": "Deutsch", "ready": false },
      { "code": "it", "flag": "🇮🇹", "name": "Italiano", "ready": false },
      { "code": "ru", "flag": "🇷🇺", "name": "Русский", "ready": false }
    ],
    "items": [
      {
        "id": "icn-en",
        "lang": "en",
        "airport": "icn",
        "audio": "assets/icn-en-narration.m4a",
        "cover": "assets/icn-en-01.jpg",
        "slides": [
          "assets/icn-en-01.jpg", "assets/icn-en-02.jpg", "assets/icn-en-03.jpg", "assets/icn-en-04.jpg",
          "assets/icn-en-05.jpg", "assets/icn-en-06.jpg", "assets/icn-en-07.jpg", "assets/icn-en-08.jpg",
          "assets/icn-en-09.jpg", "assets/icn-en-10.jpg"
        ],
        "duration": "0:58",
        "total": 58.35,
        "starts": [0, 4.28, 9.19, 16.77, 21.88, 27.9, 33.64, 39.08, 45.17, 52.05]
      },
      {
        "id": "icn-ja",
        "lang": "ja",
        "airport": "icn",
        "audio": "assets/icn-ja-narration.m4a",
        "cover": "assets/icn-ja-01.jpg",
        "slides": [
          "assets/icn-ja-01.jpg", "assets/icn-ja-02.jpg", "assets/icn-ja-03.jpg", "assets/icn-ja-04.jpg",
          "assets/icn-ja-05.jpg", "assets/icn-ja-06.jpg", "assets/icn-ja-07.jpg", "assets/icn-ja-08.jpg",
          "assets/icn-ja-09.jpg", "assets/icn-ja-10.jpg"
        ],
        "duration": "0:56",
        "total": 55.62,
        "starts": [0, 5.22, 9.75, 15.3, 22.13, 25.75, 30.47, 36.3, 41.38, 48.96]
      }
    ]
  },
  "hubs": {
    "order": ["myeongdong", "itaewon", "jongno", "seoul", "suseo"]
  }
};
