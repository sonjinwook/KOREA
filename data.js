/* K-Trip Guide (K트립 가이드) · content & facts
   Facts verified against official airport / railway / Seoul Metro pages, Dec 2026.
   Sources: handoffs/✈️-인천공항-외국인-가이드-초안/drafts.md, handoffs/🌐-1편-7개국어-캡션-대본/captions_7langs.md
   Edit copy per language under "copy". Keep numbers identical across languages. */
window.KAG = {
  "langs": [
    {
      "code": "en",
      "label": "EN",
      "htmlLang": "en"
    },
    {
      "code": "ja",
      "label": "日本語",
      "htmlLang": "ja"
    },
    {
      "code": "zh",
      "label": "中文",
      "htmlLang": "zh-Hans"
    },
    {
      "code": "ko",
      "label": "한국어",
      "htmlLang": "ko"
    },
    {
      "code": "fr",
      "label": "Français",
      "htmlLang": "fr"
    }
  ],
  "geo": {
    "t1": {
      "exits": 14,
      "halls": [
        {
          "l": "F",
          "t": 0.12
        },
        {
          "l": "E",
          "t": 0.272
        },
        {
          "l": "D",
          "t": 0.424
        },
        {
          "l": "C",
          "t": 0.576
        },
        {
          "l": "B",
          "t": 0.728
        },
        {
          "l": "A",
          "t": 0.88
        }
      ]
    },
    "t2": {
      "exits": 10,
      "halls": [
        {
          "l": "B",
          "t": 0.26
        },
        {
          "l": "A",
          "t": 0.74
        }
      ]
    }
  },
  "pins": {
    "t1": {
      "t1-ex-woori": [
        {
          "k": "exit",
          "n": 6,
          "h": 0.2
        },
        {
          "k": "exit",
          "n": 11,
          "h": 0.2
        }
      ],
      "t1-ex-hana": [
        {
          "k": "exit",
          "n": 4,
          "h": 0.2
        },
        {
          "k": "hall",
          "l": "E",
          "h": 0.46
        }
      ],
      "t1-ex-kb": [
        {
          "k": "exit",
          "n": 9,
          "h": 0.2
        }
      ],
      "t1-ex-kb-duty": [
        {
          "k": "hall",
          "l": "B",
          "h": 0.5
        }
      ],
      "t1-atm-public": [
        {
          "k": "exit",
          "n": 4,
          "h": 0.38
        },
        {
          "k": "exit",
          "n": 6,
          "h": 0.38
        },
        {
          "k": "exit",
          "n": 9,
          "h": 0.38
        },
        {
          "k": "exit",
          "n": 11,
          "h": 0.38
        }
      ],
      "t1-atm-b1": [],
      "t1-sim-a": [
        {
          "k": "hall",
          "l": "A",
          "h": 0.62
        }
      ],
      "t1-sim-f": [
        {
          "k": "hall",
          "l": "F",
          "h": 0.62
        }
      ],
      "t1-cv-b": [
        {
          "k": "hall",
          "l": "B",
          "h": 0.28
        }
      ],
      "t1-cv-e": [
        {
          "k": "hall",
          "l": "E",
          "h": 0.28
        }
      ],
      "t1-cv-2": [
        {
          "k": "exit",
          "n": 2,
          "h": 0.3
        }
      ],
      "t1-cv-13": [
        {
          "k": "exit",
          "n": 13,
          "h": 0.3
        }
      ],
      "t1-lug-b": [],
      "t1-lug-n": [],
      "t1-wc-1f": [
        {
          "k": "hall",
          "l": "D",
          "h": 0.45
        }
      ],
      "t1-wc-b1": [],
      "t1-info-5": [
        {
          "k": "exit",
          "n": 5,
          "h": 0.5
        }
      ],
      "t1-info-10": [
        {
          "k": "exit",
          "n": 10,
          "h": 0.5
        }
      ],
      "t1-businfo": [
        {
          "k": "exit",
          "n": 11,
          "h": 0.56
        },
        {
          "k": "exit",
          "n": 9,
          "h": 0.56
        }
      ],
      "t1-arex": [],
      "t1-bus": []
    },
    "t2": {
      "t2-ex-woori": [
        {
          "k": "exit",
          "n": 7,
          "h": 0.18
        }
      ],
      "t2-ex-kb": [
        {
          "k": "t",
          "t": 0.905,
          "h": 0.18
        }
      ],
      "t2-ex-hana4": [
        {
          "k": "exit",
          "n": 4,
          "h": 0.18
        }
      ],
      "t2-ex-hana10": [
        {
          "k": "exit",
          "n": 10,
          "h": 0.18
        }
      ],
      "t2-atm-37": [
        {
          "k": "exit",
          "n": 3,
          "h": 0.38
        },
        {
          "k": "exit",
          "n": 7,
          "h": 0.38
        }
      ],
      "t2-atm-b1": [],
      "t2-sim-4": [
        {
          "k": "exit",
          "n": 4,
          "h": 0.4
        }
      ],
      "t2-sim-7": [
        {
          "k": "exit",
          "n": 7,
          "h": 0.58
        }
      ],
      "t2-cv-a": [
        {
          "k": "hall",
          "l": "A",
          "h": 0.3
        }
      ],
      "t2-cv-10": [
        {
          "k": "exit",
          "n": 10,
          "h": 0.38
        }
      ],
      "t2-cv-center": [
        {
          "k": "t",
          "t": 0.5,
          "h": 0.3
        }
      ],
      "t2-cv-b1": [],
      "t2-lug-g1-1f": [
        {
          "k": "exit",
          "n": 1,
          "h": 0.4
        }
      ],
      "t2-lug-10": [
        {
          "k": "exit",
          "n": 10,
          "h": 0.58
        }
      ],
      "t2-lug-g1-3f": [],
      "t2-wc-1f": [
        {
          "k": "t",
          "t": 0.42,
          "h": 0.5
        }
      ],
      "t2-wc-b1": [],
      "t2-info": [
        {
          "k": "t",
          "t": 0.3,
          "h": 0.58
        },
        {
          "k": "t",
          "t": 0.7,
          "h": 0.58
        }
      ],
      "t2-arex": [],
      "t2-bus": []
    }
  },
  "mapCards": {
    "t1": {
      "en": "assets/map-t1-en.png",
      "ja": "assets/map-t1-ja.png"
    },
    "t2": {
      "en": "assets/map-t2-en.png",
      "ja": "assets/map-t2-ja.png"
    }
  },
  "sources": [
    {
      "name": "Incheon Airport — Public transport (airport.kr)",
      "url": "https://www.airport.kr/ap_ko/971/subview.do"
    },
    {
      "name": "Incheon Airport — Bus search (airport.kr)",
      "url": "https://www.airport.kr/ap_ko/976/subview.do"
    },
    {
      "name": "Incheon Airport — Facilities: exchange, ATM, SIM, luggage, stores (airport.kr)",
      "url": "https://www.airport.kr/ap_ko/1008/subview.do"
    },
    {
      "name": "AREX — Express train (airportrailroad.com)",
      "url": "https://www.airportrailroad.com/train/express/introduce"
    },
    {
      "name": "AREX — All-stop train fares (airportrailroad.com)",
      "url": "https://www.airportrailroad.com/train/normal/fare"
    },
    {
      "name": "Seoul Metropolitan Government — Climate Card, short-term (news.seoul.go.kr)",
      "url": "https://news.seoul.go.kr/traffic/archives/510651"
    },
    {
      "name": "Gimpo Airport — official site (airport.co.kr)",
      "url": "https://www.airport.co.kr/gimpo/index.do"
    },
    {
      "name": "Jeju Airport — official site (airport.co.kr)",
      "url": "https://www.airport.co.kr/jeju/index.do"
    },
    {
      "name": "Cultural Heritage Administration — Gyeongbokgung visitor information (royal.khs.go.kr)",
      "url": "https://royal.khs.go.kr/ROYAL/contents/R702000000.do/"
    },
    {
      "name": "Gyeongbokgung — directions (royal.khs.go.kr)",
      "url": "https://royal.khs.go.kr/ROYAL/contents/R707000000.do"
    },
    {
      "name": "Pompidou Center Hanwha — visitor information (centrepompidou-hanwha.kr)",
      "url": "https://www.centrepompidou-hanwha.kr/visit/info"
    },
    {
      "name": "63 SkyPicnic — official site (63skypicnic.com)",
      "url": "https://63skypicnic.com/"
    },
    {
      "name": "Seoul Sky — Visit Seoul (visitseoul.net)",
      "url": "https://korean.visitseoul.net/attractions/SeoulSky/KOPowtoyc"
    },
    {
      "name": "Lotte World Adventure — Visit Seoul (visitseoul.net)",
      "url": "https://korean.visitseoul.net/entertainment/%EB%A1%AF%EB%8D%B0%EC%9B%94%EB%93%9C-%EC%96%B4%EB%93%9C%EB%B2%A4%EC%B2%98/KOP002192"
    },
    {
      "name": "N Seoul Tower — official site (nseoultower.co.kr)",
      "url": "https://www.nseoultower.co.kr/visit/traffic.asp"
    },
    {
      "name": "Namsan Cable Car — official site (namsancablecar.com)",
      "url": "https://www.namsancablecar.com/"
    },
    {
      "name": "YTN Seoul Tower — renovation notice, 3 Dec 2026 (inside.ytn.co.kr)",
      "url": "https://inside.ytn.co.kr/news/view.php?id=1082&page=1&sort=3"
    },
    {
      "name": "K Airport Limousine — route 6705A (klimousine.com)",
      "url": "https://klimousine.com/bus/limousine.php?bus_no=6705A"
    },
    {
      "name": "Seoul Future Hangang Headquarters — Hangang parks & delivery zones (hangang.seoul.go.kr)",
      "url": "https://hangang.seoul.go.kr/www/bbsPost/17/665/detail.do?mid=604"
    },
    {
      "name": "Visit Seoul — Banpo Moonlight Rainbow Fountain (visitseoul.net)",
      "url": "https://korean.visitseoul.net/attractions/%EB%B0%98%ED%8F%AC%EB%8C%80%EA%B5%90-%EB%8B%AC%EB%B9%9B%EB%AC%B4%EC%A7%80%EA%B0%9C%EB%B6%84%EC%88%98/KOP002220"
    },
    {
      "name": "Seoul — public water features operation changes 2026 (news.seoul.go.kr)",
      "url": "https://news.seoul.go.kr/env/archives/568591"
    },
    {
      "name": "Seoul Metro — metropolitan subway maps in 4 languages (data.go.kr)",
      "url": "https://www.data.go.kr/data/15120713/fileData.do"
    },
    {
      "name": "Jeju Bus Information System (bus.jeju.go.kr)",
      "url": "https://bus.jeju.go.kr/"
    },
    {
      "name": "Hallasan National Park — Trail reservation (visithalla.jeju.go.kr)",
      "url": "https://visithalla.jeju.go.kr/main/main.do"
    },
    {
      "name": "Udo Marine Provincial Park — Ferry timetable (jeju.go.kr)",
      "url": "https://www.jeju.go.kr/dorip/udo.htm"
    },
    {
      "name": "Visit Jeju — Seongsan Ilchulbong",
      "url": "https://www.visitjeju.net/kr/detail/view?contentsid=CONT_000000000500349"
    },
    {
      "name": "Visit Jeju — Udo",
      "url": "https://www.visitjeju.net/kr/detail/view?contentsid=CONT_000000000500477"
    },
    {
      "name": "Visit Jeju — Saryeoni Forest Path",
      "url": "https://www.visitjeju.net/kr/detail/view?contentsid=CONT_000000000500281"
    },
    {
      "name": "Visit Jeju — Dongmun Market",
      "url": "https://www.visitjeju.net/kr/detail/view?contentsid=CONT_000000000500745"
    },
    {
      "name": "Seogwipo E-Ticket — Cheonjiyeon Falls",
      "url": "https://eticket.seogwipo.go.kr/contents?bmcode=cheonjiyeon"
    },
    {
      "name": "Korail — KTX timetable & fare table (korail.com)",
      "url": "https://www.korail.com/global/eng"
    },
    {
      "name": "Korail — KORAIL PASS for foreign visitors (korail.com)",
      "url": "https://www.korail.com/global/eng/passengerGuide/ticketTypes/korailpass"
    },
    {
      "name": "KOBUS — Express bus integrated booking (kobus.co.kr)",
      "url": "https://www.kobus.co.kr/"
    },
    {
      "name": "Busan Port Authority — Coastal ferry sailing info (busanpa.com)",
      "url": "https://www.busanpa.com/bpt/index.bpa?menuCd=DOM_000000403002000000"
    },
    {
      "name": "KSA — Ferry booking, formerly 'Gasigo Sip-eun Seom' (island.theksa.co.kr)",
      "url": "https://island.theksa.co.kr/"
    },
    {
      "name": "KOMSA — Live passenger ferry status (komsa.or.kr)",
      "url": "https://www.komsa.or.kr/"
    },
    {
      "name": "Ulleung Cruise — Ulleungdo & Dokdo ferries (ulcruise.co.kr)",
      "url": "https://www.ulcruise.co.kr/"
    },
    {
      "name": "Daejeo Ferry — El Dorado Express (daezer.com)",
      "url": "https://daezer.com/main/main.html"
    }
  ],
  "copy": {
    "en": {
      "meta": {
        "title": "K-Trip Guide — Korea Airport & Seoul Guide"
      },
      "brandSub": "Korea Airport & Seoul Guide",
      "langAria": "Language",
      "airportLabel": "Airport",
      "tabs": {
        "icn": {
          "city": "Incheon",
          "full": "Incheon International Airport",
          "chip": "Incheon"
        },
        "gmp": {
          "city": "Gimpo",
          "full": "Gimpo International Airport",
          "chip": "Gimpo"
        },
        "cju": {
          "city": "Jeju",
          "full": "Jeju International Airport",
          "chip": "Jeju"
        }
      },
      "jump": {
        "aria": "On this page",
        "items": [
          "Videos",
          "Checklist",
          "Terminal maps",
          "To Seoul",
          "Seoul districts",
          "Subway map",
          "Rail & Bus",
          "Ferries",
          "Transit cards",
          "Essentials",
          "K-Trip series"
        ]
      },
      "verifiedChip": "Verified against official airport & rail pages · Dec 2026",
      "hero": {
        "kicker": "Incheon International Airport · ICN",
        "h1a": "Just landed at Incheon?",
        "h1b": "Your first 5 minutes, sorted.",
        "lead": "Cash, a SIM, a T-money card and the train to Seoul — where to go in Terminal 1 and Terminal 2, at a glance.",
        "stats": [
          {
            "big": "43 / 51 min",
            "label": "AREX Express to Seoul Station — T1 / T2"
          },
          {
            "big": "₩13,000",
            "label": "Express adult ticket"
          },
          {
            "big": "5 steps",
            "label": "from the gate to the train"
          }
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
              "Woori Bank — 24h, near Exit 7",
              "24h ATMs — near Exits 3 & 7; also B1 east, inside Woori Bank",
              "Daytime (06:00–22:00): KB between Exits 1–2 · Hana near Exit 4 · Hana near Exit 10"
            ]
          },
          {
            "id": "sim",
            "no": "2",
            "title": "Get online — SIM & eSIM",
            "lead": "Carrier booths are on 1F. Have your passport ready.",
            "t1": [
              "Near Hall A — KT · SKT · LG U+ (06:00–22:00)",
              "Near Hall F — KT · SKT · LG U+ (24h)"
            ],
            "t2": [
              "Near Exit 4 — KT (24h) · LG U+ (24h)",
              "Near Exit 7 — SKT (24h) · LG U+ (06:00–22:00)"
            ],
            "aff": "esim"
          },
          {
            "id": "tmoney",
            "no": "3",
            "title": "Get a T-money card — 24h convenience stores",
            "lead": "Cards cost about ₩3,000–5,000 and you top up separately (mostly cash).",
            "t1": [
              "CU — near Halls B & E, and near Exits 2 & 13 (all 24h)"
            ],
            "t2": [
              "GS25 — near Hall A (24h)",
              "CU — near Exit 10, 1F center, and B1 Transportation Center (all 24h)"
            ],
            "tip": "No cash? B1 AREX station vending machines sell a preloaded T-money card for ₩15,000 (₩5,000 card + ₩10,000 credit) — pay by cash or credit card.",
            "warn": "Climate Card (short-term) is NOT sold or topped up at Incheon Airport — start with T-money."
          },
          {
            "id": "luggage",
            "no": "4",
            "title": "Store your luggage",
            "lead": "Left-luggage counters are on the departures level (3F) or by Gate 1.",
            "t1": [
              "Jimcari — 3F near Check-in B (07:00–21:00)",
              "Jimcari — 3F near Check-in N (24h)"
            ],
            "t2": [
              "Hanjin Express — 1F near Gate 1, west end (07:00–21:00)",
              "Left luggage — 1F near Exit 10 (07:00–21:00)",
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
        ],
        "affLabel": "See Korea eSIM on Klook"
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
            {
              "id": "t1-ex-woori",
              "cat": "exchange",
              "floor": "1F",
              "time": "24h",
              "name": "Woori Bank",
              "where": "near Exits 6 & 11"
            },
            {
              "id": "t1-ex-hana",
              "cat": "exchange",
              "floor": "1F",
              "time": "06:00–22:00",
              "name": "Hana Bank",
              "where": "near Exit 4 · also inside baggage claim at Hall E"
            },
            {
              "id": "t1-ex-kb",
              "cat": "exchange",
              "floor": "1F",
              "time": "06:00–22:00",
              "name": "KB Kookmin Bank",
              "where": "near Exit 9"
            },
            {
              "id": "t1-ex-kb-duty",
              "cat": "exchange",
              "floor": "1F",
              "time": "24h",
              "name": "KB Kookmin Bank (duty-free)",
              "where": "duty-free area near Hall B"
            },
            {
              "id": "t1-atm-public",
              "cat": "atm",
              "floor": "1F",
              "time": "24h",
              "name": "Public ATMs",
              "where": "near Exits 4, 6, 9, 11"
            },
            {
              "id": "t1-atm-b1",
              "cat": "atm",
              "floor": "B1",
              "time": "24h",
              "name": "Public ATM",
              "where": "near the AREX all-stop ticket machines"
            },
            {
              "id": "t1-sim-a",
              "cat": "sim",
              "floor": "1F",
              "time": "06:00–22:00",
              "name": "KT · SKT · LG U+",
              "where": "near Hall A"
            },
            {
              "id": "t1-sim-f",
              "cat": "sim",
              "floor": "1F",
              "time": "24h",
              "name": "KT · SKT · LG U+",
              "where": "near Hall F"
            },
            {
              "id": "t1-cv-b",
              "cat": "convenience",
              "floor": "1F",
              "time": "24h",
              "name": "CU",
              "where": "near Hall B"
            },
            {
              "id": "t1-cv-e",
              "cat": "convenience",
              "floor": "1F",
              "time": "24h",
              "name": "CU",
              "where": "near Hall E"
            },
            {
              "id": "t1-cv-2",
              "cat": "convenience",
              "floor": "1F",
              "time": "24h",
              "name": "CU",
              "where": "near Exit 2"
            },
            {
              "id": "t1-cv-13",
              "cat": "convenience",
              "floor": "1F",
              "time": "24h",
              "name": "CU",
              "where": "near Exit 13"
            },
            {
              "id": "t1-lug-b",
              "cat": "luggage",
              "floor": "3F",
              "time": "07:00–21:00",
              "name": "Jimcari left luggage",
              "where": "near Check-in B"
            },
            {
              "id": "t1-lug-n",
              "cat": "luggage",
              "floor": "3F",
              "time": "24h",
              "name": "Jimcari left luggage",
              "where": "near Check-in N"
            },
            {
              "id": "t1-wc-1f",
              "cat": "restroom",
              "floor": "1F",
              "time": "",
              "name": "Restrooms",
              "where": "near every arrival hall (A–F)"
            },
            {
              "id": "t1-wc-b1",
              "cat": "restroom",
              "floor": "B1",
              "time": "",
              "name": "Restrooms",
              "where": "B1 Transportation Center"
            },
            {
              "id": "t1-info-5",
              "cat": "info",
              "floor": "1F",
              "time": "24h",
              "name": "Information desk",
              "where": "near Exit 5"
            },
            {
              "id": "t1-info-10",
              "cat": "info",
              "floor": "1F",
              "time": "24h",
              "name": "Information desk",
              "where": "near Exit 10"
            },
            {
              "id": "t1-businfo",
              "cat": "info",
              "floor": "1F",
              "time": "06:00–22:00 · 24h",
              "name": "Airport bus information",
              "where": "Exit 11 (06:00–22:00) · Exit 9 (24h)"
            },
            {
              "id": "t1-arex",
              "cat": "transit",
              "floor": "B1",
              "time": "",
              "name": "AREX — Express & All-stop",
              "where": "B1 Transportation Center"
            },
            {
              "id": "t1-bus",
              "cat": "transit",
              "floor": "1F",
              "time": "",
              "name": "Airport buses",
              "where": "1F bus bays 3–13 · ticket counters & 24h kiosks on 1F"
            }
          ],
          "t2": [
            {
              "id": "t2-ex-woori",
              "cat": "exchange",
              "floor": "1F",
              "time": "24h",
              "name": "Woori Bank",
              "where": "near Exit 7"
            },
            {
              "id": "t2-ex-kb",
              "cat": "exchange",
              "floor": "1F",
              "time": "06:00–22:00",
              "name": "KB Kookmin Bank",
              "where": "between Exits 1 & 2"
            },
            {
              "id": "t2-ex-hana4",
              "cat": "exchange",
              "floor": "1F",
              "time": "06:00–22:00",
              "name": "Hana Bank",
              "where": "near Exit 4"
            },
            {
              "id": "t2-ex-hana10",
              "cat": "exchange",
              "floor": "1F",
              "time": "06:00–22:00",
              "name": "Hana Bank",
              "where": "near Exit 10"
            },
            {
              "id": "t2-atm-37",
              "cat": "atm",
              "floor": "1F",
              "time": "24h",
              "name": "Public ATMs",
              "where": "near Exits 3 & 7"
            },
            {
              "id": "t2-atm-b1",
              "cat": "atm",
              "floor": "B1",
              "time": "24h",
              "name": "Public ATM",
              "where": "B1 east, inside Woori Bank branch"
            },
            {
              "id": "t2-sim-4",
              "cat": "sim",
              "floor": "1F",
              "time": "24h",
              "name": "KT · LG U+",
              "where": "near Exit 4"
            },
            {
              "id": "t2-sim-7",
              "cat": "sim",
              "floor": "1F",
              "time": "24h · LG U+ 06:00–22:00",
              "name": "SKT · LG U+",
              "where": "near Exit 7"
            },
            {
              "id": "t2-cv-a",
              "cat": "convenience",
              "floor": "1F",
              "time": "24h",
              "name": "GS25",
              "where": "near Hall A"
            },
            {
              "id": "t2-cv-10",
              "cat": "convenience",
              "floor": "1F",
              "time": "24h",
              "name": "CU",
              "where": "near Exit 10"
            },
            {
              "id": "t2-cv-center",
              "cat": "convenience",
              "floor": "1F",
              "time": "24h",
              "name": "CU",
              "where": "1F center"
            },
            {
              "id": "t2-cv-b1",
              "cat": "convenience",
              "floor": "B1",
              "time": "24h",
              "name": "CU",
              "where": "B1 Transportation Center (center)"
            },
            {
              "id": "t2-lug-g1-1f",
              "cat": "luggage",
              "floor": "1F",
              "time": "07:00–21:00",
              "name": "Hanjin Express left luggage",
              "where": "near Gate 1 (west end)"
            },
            {
              "id": "t2-lug-10",
              "cat": "luggage",
              "floor": "1F",
              "time": "07:00–21:00",
              "name": "Left luggage",
              "where": "near Exit 10"
            },
            {
              "id": "t2-lug-g1-3f",
              "cat": "luggage",
              "floor": "3F",
              "time": "24h",
              "name": "Hanjin Express left luggage",
              "where": "near Gate 1 (west end)"
            },
            {
              "id": "t2-wc-1f",
              "cat": "restroom",
              "floor": "1F",
              "time": "",
              "name": "Restrooms",
              "where": "1F arrivals area"
            },
            {
              "id": "t2-wc-b1",
              "cat": "restroom",
              "floor": "B1",
              "time": "24h",
              "name": "Restrooms",
              "where": "B1 Transportation Center"
            },
            {
              "id": "t2-info",
              "cat": "info",
              "floor": "1F",
              "time": "",
              "name": "Information desks (2)",
              "where": "1F arrivals hall"
            },
            {
              "id": "t2-arex",
              "cat": "transit",
              "floor": "B1",
              "time": "",
              "name": "AREX — Express & All-stop",
              "where": "B1 Transportation Center"
            },
            {
              "id": "t2-bus",
              "cat": "transit",
              "floor": "B1",
              "time": "",
              "name": "Airport bus terminal",
              "where": "B1 bays 6–44 · ticket counter 04:00–24:00 · 24h kiosks"
            }
          ]
        }
      },
      "seoul": {
        "title": "Getting to Seoul — AREX vs limousine",
        "sub": "Three ways out of Incheon. Pick by where you’re staying and how much luggage you have.",
        "cols": [
          "AREX Express",
          "AREX All-stop",
          "Airport limousine"
        ],
        "colTags": [
          "Fastest",
          "Cheapest",
          "Near your hotel"
        ],
        "rowLabels": [
          "To Seoul Station",
          "Adult fare",
          "Seat & ticket",
          "Stops",
          "Board at",
          "First / last train",
          "Frequency",
          "Best for"
        ],
        "rows": [
          [
            "T1 43 min · T2 51 min",
            "T1 59 min · T2 66 min (some trains +2–6 min)",
            "Depends on traffic — check your route"
          ],
          [
            "₩13,000 (child ₩9,500)",
            "T1 ₩4,750 · T2 ₩5,350 with T-money (one-way ticket +₩100; ₩500 deposit refunded at destination)",
            "₩17,000–18,000 (varies by route)"
          ],
          [
            "Reserved seat. Separate ticket — T-money not accepted.",
            "Free seating. Tap T-money.",
            "Buy a ticket at a counter or kiosk — don’t just tap T-money."
          ],
          [
            "Non-stop",
            "Gimpo Airport · Magongnaru · DMC · Hongdae · Gongdeok · Seoul Station",
            "A stop near your hotel — see the routes below"
          ],
          [
            "B1 Transportation Center — Express customer centre",
            "B1 Transportation Center — all-stop gates",
            "T1: 1F bays 3–13 · T2: B1 bays 6–44"
          ],
          [
            "From the airport: first T2 05:16 · T1 05:24 / last T2 22:40 · T1 22:48",
            "Check the timetable for your station",
            "Varies by route — check airport.kr Bus Search"
          ],
          [
            "56 trains a day · about every 35 min on average, 11:00–18:00",
            "More frequent than the Express",
            "Varies by route"
          ],
          [
            "Fastest to Seoul Station; easiest with luggage",
            "Cheapest; best for Hongdae & Gongdeok (get off at Hongdae)",
            "When a stop is near your hotel"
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
        "routeCols": [
          "Destination",
          "Route",
          "T1 bay",
          "T2 bay",
          "Adult"
        ],
        "routeNote": "T1 bay numbers are bus bays, not exit numbers. Operator and airport.kr route pages, Dec 2026 — re-check on the day at airport.kr → Bus Search.",
        "routes": [
          {
            "dest": "Myeongdong",
            "no": "6015",
            "t1": "5 (5B-2)",
            "t2": "28",
            "fare": "₩17,000",
            "via": "Myeongdong Stn terminus · via Chungjeongno, Gongdeok, Mapo"
          },
          {
            "dest": "Gangnam · COEX · Samsung Stn",
            "no": "6703",
            "t1": "3 (3B)",
            "t2": "19",
            "fare": "₩18,000",
            "via": "via Sinnonhyeon, Bongeunsa, Samsung Stn, Yeoksam, Nonhyeon"
          },
          {
            "dest": "Yeoksam · Gangnam Stn · Express Bus Terminal",
            "no": "6020",
            "t1": "4 (4A/4B)",
            "t2": "16",
            "fare": "₩17,000",
            "via": "Yeoksam Stn terminus · via Gangnam, Gyodae, Express Bus Terminal"
          },
          {
            "dest": "Jamsil Stn",
            "no": "6200",
            "t1": "4 (4A/4B)",
            "t2": "14",
            "fare": "₩17,000",
            "via": "Jamsil Stn terminus · via Cheonho, Gangdong-gu Office"
          },
          {
            "dest": "Samsung Stn (City Airport)",
            "no": "6103",
            "t1": "7",
            "t2": "21",
            "fare": "₩18,000",
            "via": "direct to Samsung Stn · COEX (City Airport)"
          },
          {
            "dest": "Wangsimni Stn",
            "no": "6010",
            "t1": "5",
            "t2": "32",
            "fare": "₩17,000",
            "via": "via Hannam, Dongbuichon"
          },
          {
            "dest": "Cheongnyangni Stn",
            "no": "6002",
            "t1": "6",
            "t2": "30",
            "fare": "₩17,000",
            "via": "via Dongdaemun, Jongno, Sinchon, Hapjeong"
          },
          {
            "dest": "Sindorim · Mokdong",
            "no": "6018",
            "t1": "5",
            "t2": "32",
            "fare": "₩17,000",
            "via": "via Omokgyo, Mokdong"
          }
        ]
      },
      "transit": {
        "title": "T-money vs Climate Card",
        "sub": "Which transit card to buy at the airport — and the one you can’t buy here.",
        "cols": [
          "T-money",
          "Climate Card · short-term"
        ],
        "colTags": [
          "Buy at the airport",
          "Seoul only"
        ],
        "rowLabels": [
          "What it is",
          "Price",
          "At Incheon Airport",
          "Board AREX at the airport?",
          "Where it works",
          "Paying as a visitor",
          "When it starts",
          "Best for"
        ],
        "rows": [
          [
            "Stored-value card — pay per ride",
            "Unlimited Seoul subway & city buses for 1–7 days"
          ],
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
          [
            "From the moment you top up",
            "The day you top up is Day 1 — no advance top-up"
          ],
          [
            "1–2 days in Seoul, or taking the airport bus or a taxi",
            "3+ days in Seoul, riding 2+ times a day"
          ]
        ],
        "warn": "At Incheon Airport you cannot buy or top up a Climate Card — and you can’t board the AREX with one. Start with T-money.",
        "buyTitle": "Where to buy T-money at the airport",
        "buyRows": [
          "24h CU / GS25 — T1: Halls B & E, Exits 2 & 13 · T2: Hall A, Exit 10, 1F centre, B1 centre",
          "B1 AREX station vending machines — preloaded card ₩15,000 (₩5,000 card + ₩10,000 credit) · cash or credit card"
        ],
        "breakTitle": "Break-even at a ₩1,550 subway fare",
        "breakRows": [
          "1 day ₩5,000 ≈ 3.2 rides",
          "3 days ₩10,000 ≈ 6.5 rides (≈ 2.2 a day)",
          "5 days ₩15,000 ≈ 9.7 rides (≈ 1.9 a day)",
          "7 days ₩20,000 ≈ 12.9 rides (≈ 1.8 a day)"
        ],
        "breakNote": "Card price (₩3,000) not included. Seoul subway base fare about ₩1,550 (2026).",
        "rule": "Rule of thumb: 1–2 days in Seoul, or an airport bus/taxi → T-money. 3+ days riding twice a day → Climate Card."
      },
      "cards": {
        "title": "Travel essentials",
        "sub": "The few things worth booking before you land.",
        "badge": "Klook affiliate links",
        "items": [
          {
            "tag": "eSIM",
            "title": "Korea eSIM — online the moment you land",
            "text": "Install it before you fly and switch it on when the wheels touch down. No queue at the carrier booth.",
            "cta": "See eSIM plans",
            "key": "esim"
          },
          {
            "tag": "AREX",
            "title": "AREX Express ticket — Seoul Station in 43 min",
            "text": "Reserved seat, no stops. It needs its own ticket (T-money doesn’t work). Book ahead for the early morning trains.",
            "cta": "Book Express ticket",
            "key": "arex"
          },
          {
            "tag": "Theme park",
            "title": "Lotte World Adventure tickets — Jamsil indoor park",
            "text": "1-Day and After4 passes on Klook. Underground walkway straight from Jamsil Station Exit 4 (Lines 2 & 8).",
            "cta": "See Lotte World tickets",
            "key": "lotteworld"
          },
          {
            "tag": "Observatory",
            "title": "Lotte World Tower Seoul Sky — floors 117–123",
            "text": "360° views of Seoul from 555 m. Entrance at Lotte World Mall B1, Jamsil Station Exits 1–2.",
            "cta": "See Seoul Sky tickets",
            "key": "seoulsky"
          }
        ],
        "disclosure": "This page contains affiliate links. If you book through them, we may earn a small commission at no extra cost to you."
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
              [
                "Express train",
                "AREX Express does not stop at Gimpo Airport."
              ],
              [
                "Line 5",
                "Yeouido · Gwanghwamun · Jongno 3-ga · Dongdaemun History & Culture Park · Olympic Park"
              ],
              [
                "Line 9",
                "Dangsan · Yeouido · Express Bus Terminal · Sinnonhyeon · Sports Complex · Olympic Park"
              ]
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
              [
                "Intercity buses",
                "11-1 · 11-2 · 11-3 · 11-4 — Domestic 1F west, near Gate 1"
              ],
              [
                "City buses",
                "Domestic 1F east stops 2–6 (terminus & Seoul-bound) · west stops 9–10 (Ilsan & Incheon-bound)"
              ],
              [
                "Limousine",
                "Across the crosswalk, stops 12–15"
              ],
              [
                "Taxi",
                "Domestic Gates 6 & 8 → cross the crosswalk to the taxi stand"
              ]
            ]
          },
          {
            "title": "Incheon (ICN) ↔ Gimpo (GMP)",
            "rows": [
              [
                "AREX all-stop train",
                "T1 → Gimpo Airport ₩4,350 · T2 → Gimpo Airport ₩4,950 (adult, T-money). Travel time isn’t shown on the official page — check on the day."
              ],
              [
                "Express train",
                "Does not stop at Gimpo Airport."
              ]
            ]
          }
        ],
        "soonTitle": "Coming in the full guide",
        "soonList": [
          "Gimpo 5-minute checklist",
          "Terminal map & bus stop map",
          "Limousine routes & fares",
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
          "Rental-car shuttle bays by company (ask the rental company)",
          "Where to buy and top up a transit card at CJU",
          "Luggage storage rates",
          "Limousine 600 · 601 first and last times",
          "Walk between the International and Domestic 1F arrivals"
        ],
        "soonTitle": "Coming in the full guide",
        "soonList": [
          "Jeju 5-minute checklist",
          "Luggage storage rates & exact locations",
          "Limousine 600 · 601 timetable",
          "Rental-car shuttle bays by company",
          "Transit card top-up at CJU"
        ]
      },
      "footer": {
        "verified": "Verified against official airport, AREX & Seoul Metro pages — December 2026. Hours, fares and stops can change; check the signs on the day.",
        "sourcesTitle": "Official sources",
        "disclosure": "This page contains affiliate links. If you book through them, we may earn a small commission at no extra cost to you.",
        "preview": "Preview build · Dec 2026 · K-Trip Guide"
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
          "Gimpo (GMP) and Jeju (CJU) airport videos, by nationality",
          "German · Italian · Russian versions",
          "New Seoul districts, added one by one as they are verified"
        ],
        "playerNote": "Slide edition of the short — 10 scenes with the original narration. Tap a time chip to jump to that scene.",
        "playAria": "Play narration",
        "pauseAria": "Pause narration",
        "sceneOf": "Scene {n} of {total}"
      },
      "hubs": {
        "title": "Getting to Seoul districts & attractions — Myeongdong · Itaewon · Jongno · Seoul Station · Suseo · Gyeongbokgung · 63 Building · Lotte World Tower · Lotte World · Namsan Tower · Hangang Park",
        "sub": "From Incheon Airport (ICN). Only routes and operating details checked on official or public pages are listed; items still being checked are marked.",
        "tabLabel": "Seoul districts",
        "fromLabel": "From ICN",
        "soonTitle": "Being verified · coming in an update",
        "sourceNote": "Routes, fares and times checked against airport.kr, AREX, Seoul Metro and the bus operators; attraction details against the Cultural Heritage Administration, Pompidou Center Hanwha, 63 SkyPicnic, Lotte World, N Seoul Tower and the Seoul Future Hangang Headquarters, Dec 2026. Re-check on-site notices on the day.",
        "items": {
          "myeongdong": {
            "name": "Myeongdong",
            "tag": "Limousine 6015 · AREX + Line 4",
            "lead": "Limousine 6015 ends at Myeongdong Station. By train, take AREX to Seoul Station and change to Line 4.",
            "routes": [
              {
                "label": "Airport limousine 6015",
                "time": "Depends on traffic — check your route",
                "fare": "₩17,000",
                "where": "T1: 1F bay 5 (5B-2) · T2: B1 bay 28",
                "note": "Myeongdong Stn terminus · via Chungjeongno, Gongdeok, Mapo · buy a ticket at a counter or kiosk (don't just tap T-money)."
              },
              {
                "label": "AREX + Line 4",
                "time": "AREX to Seoul Station → Line 4 to Myeongdong",
                "fare": "All-stop T1 ₩4,750 · T2 ₩5,350 · Express ₩13,000",
                "where": "AREX: B1 Transportation Center → Seoul Station",
                "note": "Get off at Seoul Station and transfer to Line 4 toward Myeongdong."
              }
            ],
            "pending": [
              "Route 6015 first / last bus times and stop position — being checked"
            ]
          },
          "itaewon": {
            "name": "Itaewon",
            "tag": "AREX + Line 6 · Limousine 6702",
            "lead": "The direct Itaewon limousine (6030) is suspended. Take AREX all-stop to Gongdeok and change to Line 6 — or limousine 6702 to the Itaewon 2-dong stop.",
            "notice": "Limousine 6030 (Hannam-dong · Itaewon · Yongsan) is suspended — the operator extended the suspension to March 3, 2027 (notice of Aug 27, 2026). Don't wait for it.",
            "routes": [
              {
                "label": "AREX All-stop + Line 6",
                "time": "AREX to Gongdeok → Line 6 to Itaewon",
                "fare": "T1 ₩4,750 · T2 ₩5,350 with T-money",
                "where": "B1 Transportation Center — all-stop gates",
                "note": "All-stop only: the Express train runs non-stop to Seoul Station. Gongdeok Station connects to Lines 5 & 6 — change to Line 6 toward Itaewon."
              },
              {
                "label": "Airport limousine 6702 (Namsan / Dongdaemun)",
                "time": "From the airport: T1 06:05–23:05 · T2 05:45–22:45 · every 35–45 min",
                "fare": "₩18,000 (child ₩12,000)",
                "where": "T1: 1F bay 3B · T2: B1 bay 18",
                "note": "Korea Airport Limousine. Stops include 'Itaewon 2-dong Community Service Center' and 'Namsan (Grand Hyatt Seoul Hotel)' — up the hill from Itaewon Station. Bay numbers from airport.kr bus data, Dec 2026 — check the sign on the day."
              }
            ],
            "pending": [
              "Walking route from the 6702 stop to Itaewon Station — being added"
            ]
          },
          "jongno": {
            "name": "Jongno",
            "tag": "Limousine 6002 · AREX + Line 1",
            "lead": "Limousine 6002 runs through Jongno to Cheongnyangni Station. By train, take AREX to Seoul Station and change to Line 1.",
            "routes": [
              {
                "label": "Airport limousine 6002",
                "time": "",
                "fare": "₩17,000",
                "where": "T1: 1F bay 6 · T2: B1 bay 30",
                "note": "To Cheongnyangni Stn · via Dongdaemun, Jongno, Sinchon, Hapjeong · buy a ticket at a counter or kiosk. Bay numbers and fare from airport.kr route pages (Dec 2026) — re-check on the day."
              },
              {
                "label": "AREX + Line 1",
                "time": "AREX to Seoul Station → Line 1 toward Jonggak / Jongno 3-ga",
                "fare": "All-stop T1 ₩4,750 · T2 ₩5,350 · Express ₩13,000",
                "where": "AREX: B1 Transportation Center → Seoul Station",
                "note": "Get off at Seoul Station and transfer to Line 1."
              }
            ],
            "pending": [
              "Exact 6002 stop names in the Jongno area — being added"
            ]
          },
          "seoul": {
            "name": "Seoul Station",
            "tag": "AREX terminus · Lines 1 & 4 · KTX",
            "lead": "The Airport Railroad ends at Seoul Station — the fastest, most predictable way into central Seoul. Lines 1 & 4 and the KTX continue from here.",
            "routes": [
              {
                "label": "AREX Express",
                "time": "T1 43 min · T2 51 min",
                "fare": "₩13,000 (child ₩9,500)",
                "where": "B1 Transportation Center — Express customer centre",
                "note": "Reserved seat · separate ticket (T-money not accepted) · from the airport first T2 05:16 / T1 05:24, last T2 22:40 / T1 22:48 · 56 trains a day, about every 35 min on average 11:00–18:00."
              },
              {
                "label": "AREX All-stop",
                "time": "T1 59 min · T2 66 min (some trains +2–6 min)",
                "fare": "T1 ₩4,750 · T2 ₩5,350 with T-money",
                "where": "B1 Transportation Center — all-stop gates",
                "note": "Cheapest · stops at Gimpo Airport, Magongnaru, DMC, Hongdae, Gongdeok, Seoul Station · one-way ticket +₩100, ₩500 deposit refunded at the destination."
              },
              {
                "label": "Transfer at Seoul Station",
                "time": "",
                "fare": "",
                "where": "Line 1 · Line 4 · KTX · Gyeongui line",
                "note": "For City Hall, Myeongdong and Dongdaemun, transfer here to Line 1 or Line 4."
              }
            ],
            "pending": [
              "Taxi and late-night options after the last train — being added"
            ]
          },
          "suseo": {
            "name": "Suseo Station",
            "tag": "SRT · Line 3 · Suin–Bundang line",
            "lead": "Suseo is the SRT high-speed rail terminal in Gangnam. Limousine 6300 runs from Incheon Airport; by train, take AREX and continue on the subway.",
            "routes": [
              {
                "label": "Airport limousine 6300",
                "time": "From the airport: first 05:50 · last 23:07 · 42 runs a day, every 15–60 min",
                "fare": "₩17,000 (child ₩11,000)",
                "where": "T1: 1F bays 4A–4B · T2: B1 bays 14–16",
                "note": "Seoul Airport Limousine (to Gangil Riverpark 10-danji / Misagangbyeon) · stops at Suseo Station (Hyundai Venture-Ville) · buy a ticket at a counter or kiosk."
              },
              {
                "label": "AREX + Line 3",
                "time": "AREX to Seoul Station → Line 4 to Chungmuro → Line 3 to Suseo",
                "fare": "All-stop T1 ₩4,750 · T2 ₩5,350 with T-money",
                "where": "AREX: B1 Transportation Center → Seoul Station",
                "note": "SRT, Line 3 and the Suin–Bundang line meet at Suseo Station (SR official). Subway travel time and fare — being checked."
              }
            ],
            "pending": [
              "Walking route between the 6300 stop and the SRT / subway entrance — being added",
              "Subway-only time and fare from Incheon — being checked"
            ]
          },
          "gyeongbokgung": {
            "name": "Gyeongbokgung Palace",
            "tag": "Line 3 Gyeongbokgung Stn Exit 5 · Limousine 6011 · closed Tuesdays",
            "lead": "The main royal palace of the Joseon dynasty. Line 3 Gyeongbokgung Station Exit 5 is a 2-minute walk away. In winter (Nov–Feb) it is open 09:00–17:00 with last entry at 16:00, and it is closed every Tuesday.",
            "notice": "Closed every Tuesday (if that Tuesday is a public holiday, the palace opens that day and closes on the next non-holiday instead).",
            "routes": [
              {
                "label": "Airport limousine 6011",
                "time": "From airport T1 05:44–23:14 · T2 05:24–22:54 · every 20–30 min · about 65–80 min from the airport",
                "fare": "Adult ₩17,000 · Child ₩12,000",
                "where": "T1: 1F bay 5B-3 · T2: B1 bay 31",
                "note": "Airport Limousine. Get off at 'Gyeongbokgung Station' (Exit 7 side) → about a 10-minute walk (620 m) to the Hyeopsaengmun ticket office."
              },
              {
                "label": "AREX + Line 3",
                "time": "AREX to Seoul Station → Line 4 to Chungmuro → Line 3 to Gyeongbokgung",
                "fare": "With T-money T1 ₩4,750 · T2 ₩5,350 (AREX all-stop)",
                "where": "AREX: B1 Transportation Center → Seoul Station",
                "note": "Exit 5 of Gyeongbokgung Station puts you in front of the National Palace Museum — a 2-minute walk. You can also take Line 1 from Seoul Station to Jongno 3-ga, then Line 3."
              },
              {
                "label": "Visitor information",
                "time": "Winter (Nov–Feb) 09:00–17:00 · last entry 16:00 · closed every Tuesday",
                "fare": "Adult ₩3,000 · Foreign visitors aged 7–18 ₩1,500 · Free: hanbok wearers, under 6, 65+",
                "where": "Ticket office: beside Hyeopsaengmun (161 Sajik-ro, Jongno-gu) · Line 3 Gyeongbokgung Stn Exit 5 (2 min) / Line 5 Gwanghwamun Stn Exit 2 (6 min)",
                "note": "Free for all ages on the last Wednesday of each month ('Culture Day'). Foreign adults (19–64) ₩3,000. Hanbok must be worn as a complete top and bottom and must not be overly revealing."
              },
              {
                "label": "Royal Guard changing · Gwanghwamun",
                "time": "Guard changing 10:00 & 14:00 (about 20 min) · Gwanghwamun gate guard ceremony 11:00 & 13:00 (about 10 min) · Guard open training 09:35 & 13:35 (about 15 min)",
                "fare": "Free (palace admission ticket separate)",
                "where": "Heungnyemun gate area · Gwanghwamun · in front of Hyeopsaengmun",
                "note": "Not held on Tuesdays or other palace closure days. Times may change with weather or operator conditions. No reservation — just watch."
              }
            ],
            "pending": [
              "2027 night-opening (spring/autumn season) schedule — being checked"
            ]
          },
          "b63": {
            "name": "63 Building (63 Square)",
            "tag": "Line 5 Yeouinaru Stn · 63 SkyPicnic · Pompidou Center Hanwha",
            "lead": "The 63 Building on Yeouido reopened in June 2026 as a mixed cultural complex. The new observatory '63 SkyPicnic' (60F & 63F) and the art museum 'Pompidou Center Hanwha' are open, with Yeouido Hangang Park right behind the restaurant floors. The former 63 Art observatory and Aqua Planet 63 closed on 30 June 2024.",
            "notice": "The former observatory '63 Art' and aquarium 'Aqua Planet 63' closed on 30 June 2024. As of December 2026 the visitor attractions operating in the 63 Building are 63 SkyPicnic (60F & 63F) and Pompidou Center Hanwha (annex museum); the rest of the building is restaurants, cafés and lifestyle shops.",
            "routes": [
              {
                "label": "Airport limousine 6007",
                "time": "From airport T1 06:59–22:54 · T2 06:39–22:34 · every 20–30 min (27 trips a day)",
                "fare": "Adult ₩17,000 · Child ₩12,000",
                "where": "T1: 1F bay 6B · T2: B1 bay 27",
                "note": "Airport Limousine. Get off at 'Yeouinaru Station' (Exit 2) or 'Kensington Hotel' → about a 20-minute walk (1.1 km) to the 63 Building, or buses 261, 5633, 5634 or Yeongdeungpo 11 to the building. Via Yeongdeungpo Station and Dangsan Station."
              },
              {
                "label": "AREX all-stop + Line 5",
                "time": "AREX to Gongdeok → Line 5 to Yeouinaru (2 stops via Mapo)",
                "fare": "With T-money T1 ₩4,750 · T2 ₩5,350 (AREX all-stop)",
                "where": "AREX: B1 Transportation Center — all-stop gates",
                "note": "Change at Gongdeok Station to Line 5 (toward Yeouinaru) and leave by Yeouinaru Station Exit 1. From there take bus 261, 5633, 5634 or Yeongdeungpo 11, or walk about 20 minutes (1.1 km)."
              },
              {
                "label": "63 SkyPicnic (60F & 63F observatory)",
                "time": "Daily 10:00–22:00 · tickets 09:50–21:30 · no regular closing day (except private-event days)",
                "fare": "Adult (13–64) ₩27,000 · Child (36 mo–12) & senior (65+) ₩23,000 · under 36 mo free",
                "where": "63 Building 1F ticket booth → 60F observatory · 63F rooftop",
                "note": "New observatory opened on 4 June 2026. 60F Sky Infinity, immersive theatre and Starbucks; 63F helipad rooftop (closed in rain, strong wind or lightning). 30% off for same-day Pompidou Center Hanwha ticket holders (one person)."
              },
              {
                "label": "Pompidou Center Hanwha (annex museum)",
                "time": "Mon/Tue/Thu/Fri/Sun 10:00–18:00 (last entry 17:30) · Wed/Sat 10:00–21:00 (last entry 20:30) · closed the 2nd and 4th Monday of each month",
                "fare": "Adult ₩25,000 (Chagall) / ₩20,000 (Refik Anadol) / combined ₩35,000 · Child (4–12) ₩15,000 / ₩12,000 / ₩21,000",
                "where": "50 63-ro, Yeongdeungpo-gu, annex of the 63 Building · bus or 20-min walk from Yeouinaru Stn Exit 1",
                "note": "Contemporary art museum opened on 4 June 2026. On view in December 2026: 'Chagall, A Journey Beyond' (Gallery 1) and 'Refik Anadol, Machine Memory: Space' (Gallery 2) — both until 28 March 2027. Online tickets for the next month open on the 15th at 10:00; on-site tickets available. No re-entry."
              },
              {
                "label": "Restaurants · Yeouido Hangang Park",
                "time": "Building restaurants and cafés open year-round (hours vary by shop) · Yeouido Hangang Park open 24 hours",
                "fare": "Free (park)",
                "where": "63 Building B1 to street-level restaurants · Yeouido Hangang Park behind the building (toward Yeouinaru Stn Exit 2)",
                "note": "25 tenants including Michelin-listed Pavilion, Baekrihyang, Shuchiku and Walking on the Cloud, plus cafés and lifestyle shops. 20% off 63 SkyPicnic with a same-day 63 Building restaurant receipt (up to 4 people, until 31 December 2026)."
              }
            ],
            "pending": [
              "Schedule for further sections of the 63 Building to open — being checked"
            ]
          },
          "seoulsky": {
            "name": "Lotte World Tower · Seoul Sky",
            "tag": "Line 2·8 Jamsil Stn · Limousine 6705A · 117–123F observatory",
            "lead": "The observatory on floors 117–123 of the 555 m Lotte World Tower. It connects to the underground concourse from Jamsil Station (Lines 2 & 8; Line 2 Exits 1–2 / Line 8 Exits 10–11) via Lotte World Mall.",
            "routes": [
              {
                "label": "Airport limousine 6705A",
                "time": "From airport T1 05:20–23:15 · T2 05:00–22:55 · every 25–45 min (33 trips a day)",
                "fare": "Adult ₩18,000 · Child ₩12,000",
                "where": "T1: 1F bay 4A · T2: B1 bay 19",
                "note": "K Airport Limousine. Get off at 'Jamsil Lotte World (direct)' — roadside stop 24620 behind Lotte Hotel World (beside Charlotte Theater). Walk to Lotte World Mall and the tower."
              },
              {
                "label": "AREX + Line 2",
                "time": "AREX to Seoul Station → Line 4 to Dongdaemun H&C Park → Line 2 to Jamsil",
                "fare": "With T-money T1 ₩4,750 · T2 ₩5,350 (AREX all-stop)",
                "where": "AREX: B1 Transportation Center → Seoul Station",
                "note": "From Seoul Station take Line 4 four stops to Dongdaemun History & Culture Park, then change to Line 2 (toward Jamsil). Seoul Sky's ticket office and entrance are on Lotte World Mall B1 on the Jamsil Station Exits 1–2 side."
              },
              {
                "label": "Seoul Sky visitor information",
                "time": "Sun–Thu 10:30–22:00 · Fri–Sat 10:30–23:00 (tickets & entry close 1 h before closing) · 24, 25 & 31 Dec extended to 00:30",
                "fare": "Adult (13+) ₩33,000 · Child (36 mo–12) ₩29,000 · Fast Pass ₩62,000",
                "where": "Lotte World Tower 117–123F · ticket office: Lotte World Mall B1",
                "note": "Open year-round. 118F Sky Deck (glass floor), 121–123F observatory and cafés. The Sky Bridge Tour is closed for winter from 30 November 2026 to 28 February 2027."
              },
              {
                "label": "From Jamsil Station",
                "time": "Line 2 & 8 Jamsil Station · connected to Lotte World Mall by underground walkway",
                "fare": "",
                "where": "Line 2 Exits 1–2 / Line 8 Exits 10–11 → Lotte World Mall B1",
                "note": "About 311 m from Line 2 Exit 2 to the tower. The station's underground walkway leads to the Seoul Sky ticket office on Lotte World Mall B1."
              }
            ],
            "pending": [
              "Extended hours on 24, 25, 31 Dec (to 00:30) — per Lotte World announcement (18 Dec 2026); check the official site on the day"
            ]
          },
          "lotteworld": {
            "name": "Lotte World Adventure",
            "tag": "Line 2·8 Jamsil Stn Exit 4 · Limousine 6705A · indoor theme park",
            "lead": "A theme park split between the indoor 'Adventure' and the outdoor 'Magic Island' on Seokchon Lake. Connected by an underground walkway on the Jamsil Station Exit 4 side, so the indoor rides work in rain or snow.",
            "routes": [
              {
                "label": "Airport limousine 6705A",
                "time": "From airport T1 05:20–23:15 · T2 05:00–22:55 · every 25–45 min (33 trips a day)",
                "fare": "Adult ₩18,000 · Child ₩12,000",
                "where": "T1: 1F bay 4A · T2: B1 bay 19",
                "note": "K Airport Limousine. Get off at 'Jamsil Lotte World (direct)' — roadside stop 24620 behind Lotte Hotel World (beside Charlotte Theater)."
              },
              {
                "label": "AREX + Line 2",
                "time": "AREX to Seoul Station → Line 4 to Dongdaemun H&C Park → Line 2 to Jamsil",
                "fare": "With T-money T1 ₩4,750 · T2 ₩5,350 (AREX all-stop)",
                "where": "AREX: B1 Transportation Center → Seoul Station",
                "note": "From Seoul Station take Line 4 to Dongdaemun History & Culture Park, then change to Line 2 (toward Jamsil). The underground walkway on Jamsil Station Exit 4 leads to the Adventure entrance."
              },
              {
                "label": "Visitor information",
                "time": "Sun–Thu 10:00–21:00 · Fri–Sat 10:00–22:00 (incl. 25 Dec) · 31 Dec 10:00–23:59 · tickets & entry close 1 h before closing",
                "fare": "Comprehensive pass 1Day adult ₩67,000 · After4 (after 16:00) ₩55,000 / teen ₩58,000·₩47,000 / child ₩50,000·₩39,000",
                "where": "Jamsil Station Exit 4 → underground walkway → Lotte World Adventure",
                "note": "Open year-round. Comprehensive pass includes the Folk Museum (last entry 18:00); Park pass (adult ₩64,000 · After4 ₩52,000) excludes it. Magic Pass is sold separately in the Lotte World app only. Adult 19+ · teen 13–18 · child 36 months–12."
              },
              {
                "label": "Winter ride closures",
                "time": "Outdoor Magic Island rides may close in cold, strong wind or rain",
                "fare": "",
                "where": "Indoor Adventure · outdoor Magic Island",
                "note": "Outdoor rides can stop below freezing, in strong wind or with precipitation. 14–20 December 2026 'Sinbad's Adventure' is closed for scheduled inspection — check the daily 'operating / closure' calendar on the official site for each ride."
              }
            ],
            "pending": [
              "Ride closures by date — check the official calendar on the day"
            ]
          },
          "namsan": {
            "name": "N Seoul Tower (Namsan Tower)",
            "tag": "Line 4 Myeongdong Stn · Chungmuro Stn · shuttle 01A/01B · Namsan Cable Car",
            "lead": "The observatory on top of Namsan. Private cars cannot drive up, so choose the Namsan circular bus (01A·01B), the Namsan Cable Car or a walk. Start from Line 4 Myeongdong Station (cable car) or Lines 3·4 Chungmuro Station (circular bus).",
            "notice": "N Seoul Tower's observatory will close from January to March 2027 for a major renovation (YTN announcement, 3 December 2026). Restaurants and cafés in Seoul Tower Plaza at the base will stay open during the works, and as of December 2026 the tower is operating normally. The reopening date is not yet set.",
            "routes": [
              {
                "label": "Airport limousine 6702 (Namsan)",
                "time": "From airport T1 06:05–23:05 · T2 05:45–22:45 · every 35–45 min",
                "fare": "Adult ₩18,000 · Child ₩12,000",
                "where": "T1: 1F bay 3B · T2: B1 bay 18",
                "note": "K Airport Limousine. Get off at 'Namsan (Grand Hyatt Seoul)' → about a 10–15 minute walk to the Namsan Cable Car station. You can also change to circular buses 01A·01B."
              },
              {
                "label": "AREX + Line 4 (Myeongdong)",
                "time": "AREX to Seoul Station → Line 4 to Myeongdong",
                "fare": "With T-money T1 ₩4,750 · T2 ₩5,350 (AREX all-stop)",
                "where": "AREX: B1 Transportation Center → Seoul Station",
                "note": "From Myeongdong Station Exit 3, walk about 10 minutes up the road on the right of Pacific Hotel to the Namsan Cable Car station. For the circular bus, use Chungmuro Station Exit 2."
              },
              {
                "label": "Namsan Cable Car",
                "time": "Daily 10:00–23:00 · ticket sales until 22:30 (round trip) / 22:45 (one way) · about 3 minutes each way",
                "fare": "Adult round trip ₩15,000 · one way ₩12,000 / Child (36 mo–12) round trip ₩11,500 · one way ₩9,000",
                "where": "Station: 83 Sopa-ro, Jung-gu · about 10 min on foot from Line 4 Myeongdong Stn Exit 3",
                "note": "Tickets on site only (no reservation). A free inclined elevator, Namsan Orumi (09:00–23:00; maintenance Mon 09:00–14:00), climbs to the station. Suspended in strong wind, heavy rain or for maintenance."
              },
              {
                "label": "Namsan circular bus 01A · 01B",
                "time": "Daily 06:30–23:00 · 01A every ~9 min · 01B every ~14 min",
                "fare": "₩1,500 (transportation card only · transfers allowed)",
                "where": "Chungmuro Stn (Lines 3·4) Exit 2 · Dongguk Univ. Stn (Line 3) Exit 6",
                "note": "Get off at 'Namsan Seoul Tower' → about a 5-minute walk. 01A is the longer loop via Gyeongbokgung, Anguk, Insadong, Myeongdong and Namdaemun Market; 01B is the shorter loop linking Chungmuro, Dongguk Univ. and the Namsan Cable Car."
              },
              {
                "label": "N Seoul Tower observatory",
                "time": "Weekdays 10:00–22:30 · weekends & holidays 10:00–23:00 (last entry 30 min before closing) · open 365 days",
                "fare": "Adult (13+) ₩29,000 · Child (3–12) & senior (65+) ₩23,000 · under 36 months free (one per guardian)",
                "where": "105 Namsangongwon-gil, Yongsan-gu · observatory on the tower's 5F",
                "note": "No reservation — same-day tickets at the counter. Seoul Tower Plaza restaurants, cafés and Starbucks The Namsan Seoul Tower are separate. Observatory closed January–March 2027 for renovation."
              }
            ],
            "pending": [
              "Cable car and circular bus operation during the Jan–Mar 2027 renovation — being checked"
            ]
          },
          "hangang": {
            "name": "Hangang Park (Banpo · Yeouido)",
            "tag": "Banpo Moonlight Rainbow Fountain · Yeouinaru Stn · Hangang ramen · delivery zones",
            "lead": "Seoul's classic picnic spot — spread a mat, eat fried chicken and Hangang ramen, and catch the river breeze. Banpo Hangang Park (Moonlight Rainbow Fountain · Sebitseom) and Yeouido Hangang Park (Mulbit Square · 63 Building) are both free and open 24 hours.",
            "notice": "The Banpo Moonlight Rainbow Fountain does not run in winter. Its 2026 season ended on 31 October (season 15 March–October) — in December enjoy the Banpo Bridge and Sebitseom night lights and a riverside picnic instead of the fountain show.",
            "routes": [
              {
                "label": "Banpo Hangang Park · Moonlight Rainbow Fountain",
                "time": "Season 15 March–October (2026 season ended 31 Oct) · 2026 night shows at 19:30, 20:00, 20:30 — 3 shows × 20 min",
                "fare": "Free",
                "where": "Lines 3·7·9 Express Bus Terminal Stn Exits 8-1·8-2 (about 15 min on foot) · Line 9 Sinbanpo Stn Exit 1 · Line 4 Dongjak Stn Exits 1·2",
                "note": "Off in winter (November–mid March) to protect the equipment. From 1 June 2026 Seoul cut the nightly shows for energy saving (5 → 3 shows). Stops in rain forecasts, wind ≥ 7 m/s or turbidity ≥ 15 NTU. 1,140 m along Banpo Bridge — the world's longest bridge fountain."
              },
              {
                "label": "Banpo picnic · Hangang ramen · delivery zones",
                "time": "Park open 24 h · convenience stores, ramen cookers and rental shops have their own hours",
                "fare": "Park free · Hangang ramen (pack ramen + dedicated bowl) about ₩4,000–4,500 · mat set rental separate",
                "where": "Banpo underpass (Express Bus Terminal Stn Exit 8-1 side) · CU Hangang Renaissance Banpo 1 · 7-Eleven Seoraenaru · GS25 Hangang Renaissance Banpo 2",
                "note": "Buy pack ramen and a dedicated bowl at the convenience store and cook it on the outdoor ramen cooker (scan the bowl's barcode → start; add the egg with 1 minute left). For delivery, set the address to 'Banpo Delivery Zone 1' (Dalbit Square under Banpo Bridge) or 'Banpo Delivery Zone 2' (Banpo Car Park 2) — delivery motorbikes cannot enter the park."
              },
              {
                "label": "Yeouido Hangang Park · Mulbit Square · 63 Building",
                "time": "Open 24 h · year-round",
                "fare": "Free",
                "where": "Line 5 Yeouinaru Stn Exits 2·3 (about 3 min on foot) → Mulbit Square and lawns · Line 9 National Assembly Stn Exit 1 (about 12 min)",
                "note": "Exit 2 of Yeouinaru Station opens straight onto the lawn and convenience stores. Sunset and night views from the Mulbit Square waterside steps; the 63 Building view from the lawn at the south end of Mapo Bridge. The riverside path continues to the 63 Building (63 SkyPicnic · Pompidou Center Hanwha)."
              },
              {
                "label": "Yeouido Hangang ramen · delivery zones · mats",
                "time": "Convenience stores and rental shops have their own hours (queues on weekend evenings)",
                "fare": "Hangang ramen about ₩4,000–4,500 · mat + mini-table set about ₩10,000–15,000 for 4 h (varies by shop)",
                "where": "CU Hangang Yeouido 1·3·4 · Emart24 Hangang Paradise · CU Yeouido Ferry 1·2 and others — 8 stores · rental shops by Yeouinaru Stn Exit 2",
                "note": "Four delivery zones: ① Yeouido underpass in front, Yeouinaru Stn Exit 3 ② Yeouido Kiosk 2, near Exit 2 ③ steps in front of Yeouido Kiosk 3 beside Mulbit Square ④ temporary zone in the Sogang Bridge south public car park. Enter 'Yeouido Delivery Zone + number' as the delivery address and meet the rider there. Shade tents only in marked zones March–November (not December–February); mats are allowed year-round."
              },
              {
                "label": "Airport limousine 6007 (Yeouido)",
                "time": "From airport T1 06:59–22:54 · T2 06:39–22:34 · every 20–30 min (27 trips a day)",
                "fare": "Adult ₩17,000 · Child ₩12,000",
                "where": "T1: 1F bay 6B · T2: B1 bay 27",
                "note": "Airport Limousine. Get off at 'Yeouinaru Station' (Exit 2) → about a 3-minute walk to Yeouido Hangang Park. For Banpo, take a bus or taxi from Yeouinaru Station (or the subway option below)."
              },
              {
                "label": "AREX + subway (Yeouido · Banpo)",
                "time": "AREX to Gongdeok (Yeouido) or Seoul Station (Banpo) → transfer to subway",
                "fare": "With T-money T1 ₩4,750 · T2 ₩5,350 (AREX all-stop)",
                "where": "AREX: B1 Transportation Center — all-stop gates",
                "note": "Yeouido: AREX all-stop to Gongdeok → Line 5 to Yeouinaru (via Mapo). Banpo: from Seoul Station Line 4 to Dongjak (Exits 1–2, about 15 min on foot), or Line 4 to Chungmuro then Line 3 to Express Bus Terminal (Exits 8-1·8-2)."
              }
            ],
            "pending": [
              "2027 fountain season opening date and show times — being checked",
              "Which restaurants deliver to each park on each app, and how to pay — being checked"
            ]
          }
        },
        "navLabel": "Seoul districts & attractions",
        "groupLabels": {
          "districts": "Seoul districts",
          "attractions": "Seoul attractions"
        },
        "explore": {
          "title": "See photos & videos from the spot",
          "maps": "Visitor photos & reviews (Google Maps)",
          "youtube": "On-site videos (YouTube)",
          "instagram": "Live visitor photos (Instagram)"
        },
        "aff": {
          "seoulsky": "See Seoul Sky tickets",
          "lotteworld": "See Lotte World tickets",
          "seoul": "Book AREX Express",
          "note": "Klook affiliate link — we may earn a small commission at no extra cost to you."
        },
        "photoCaptions": {
          "myeongdong": [
            "Myeongdong shopping street",
            "Myeongdong night market food stalls"
          ],
          "itaewon": [
            "Itaewon street and shops",
            "Itaewon-ro street scene"
          ],
          "jongno": [
            "Bukchon Hanok Village alley",
            "Ikseon-dong hanok alley"
          ],
          "seoul": [
            "Seoul Station square",
            "AREX airport railway office at Seoul Station"
          ],
          "suseo": [
            "Suseo SRT station entrance"
          ],
          "gyeongbokgung": [
            "Geunjeongjeon Hall, Gyeongbokgung",
            "Royal Guard changing ceremony at Gyeongbokgung"
          ],
          "b63": [
            "63 Building",
            "63 Building at night from Hangang Park"
          ],
          "seoulsky": [
            "Lotte World Tower",
            "Seokchon Lake seen from Seoul Sky"
          ],
          "lotteworld": [
            "Lotte World Adventure indoor",
            "Magic Island castle and Seokchon Lake"
          ],
          "namsan": [
            "N Seoul Tower at sunset",
            "Namsan Cable Car"
          ],
          "hangang": [
            "Yeouido Hangang Park and 63 Building",
            "Banpo Bridge Moonlight Rainbow Fountain"
          ]
        }
      },
      "subway": {
        "title": "Seoul subway transfer map — from AREX to the attractions",
        "sub": "One diagram for AREX from Incheon Airport, the main transfer stations on Seoul subway Lines 1, 2, 3, 4, 5, 6 and 9, and the stations that lead to each district and attraction.",
        "aria": "Seoul subway transfer diagram",
        "zoom": "Enlarge",
        "close": "Close",
        "note": "Line colours follow Seoul Metro and AREX official line colours. Lines show only the main transfer stations in a simplified form — the real lines pass more stations.",
        "officialTitle": "Official subway maps",
        "links": [
          {
            "label": "Visit Seoul — Subway guide & map (English)",
            "url": "https://english.visitseoul.net/getting-around-seoul"
          },
          {
            "label": "Seoul Metro — Seoul metropolitan subway map in 4 languages (data.go.kr)",
            "url": "https://www.data.go.kr/data/15120713/fileData.do"
          },
          {
            "label": "Seoul Metro Cyber Station",
            "url": "https://www.seoulmetro.co.kr/kr/cyberStation.do"
          }
        ],
        "badges": {
          "suin": "Suin–Bundang",
          "KTX": "KTX",
          "SRT": "SRT"
        },
        "stations": {
          "t2": "Incheon Airport T2",
          "t1": "Incheon Airport T1",
          "gimpo": "Gimpo Int'l Airport",
          "hongik": "Hongik Univ.",
          "gongdeok": "Gongdeok",
          "seoul": "Seoul Station",
          "jonggak": "Jonggak",
          "jongno3": "Jongno 3-ga",
          "dghcp": "Dongdaemun H&C Park",
          "jamsil": "Jamsil",
          "gyeongbokgung": "Gyeongbokgung",
          "chungmuro": "Chungmuro",
          "express": "Express Bus Terminal",
          "suseo": "Suseo",
          "myeongdong": "Myeongdong",
          "yeouido": "Yeouido",
          "yeouinaru": "Yeouinaru",
          "gwanghwamun": "Gwanghwamun",
          "itaewon": "Itaewon"
        },
        "hints": {
          "jamsil": "Lotte Tower · Lotte World",
          "chungmuro": "N Seoul Tower (bus)",
          "express": "Banpo Hangang Park",
          "suseo": "SRT",
          "yeouinaru": "Yeouido Hangang · 63 Bldg",
          "myeongdong": "Namsan Cable Car",
          "yeouido": "Yeouido Hangang Park"
        },
        "lineNames": {
          "arex": "AREX Airport Railroad",
          "1": "Line 1",
          "2": "Line 2",
          "3": "Line 3",
          "4": "Line 4",
          "5": "Line 5",
          "6": "Line 6",
          "9": "Line 9"
        }
      },
      "brandName": "K-Trip Guide",
      "view": {
        "label": "Screen",
        "auto": "Auto",
        "mobile": "📱 Mobile",
        "pc": "💻 PC",
        "aria": "Screen mode"
      },
      "cta": {
        "primary": "▶ Watch the guide",
        "secondary": "🚇 Subway map"
      },
      "share": {
        "button": "Share",
        "title": "Share K-Trip Guide",
        "urlLabel": "Link",
        "copy": "🔗 Copy link",
        "copied": "Link copied!",
        "copyFail": "Press and hold the link below to copy it",
        "native": "📤 Share…",
        "nativeUnavailable": "Link copied — paste it anywhere",
        "qr": "📱 QR code",
        "qrTitle": "Scan to open K-Trip Guide",
        "qrNote": "Point your phone camera at the code.",
        "close": "Close",
        "text": "K-Trip Guide — Incheon Airport to Seoul: 5-minute checklist, terminal maps and subway map."
      },
      "tabGroups": {
        "seoul": "Seoul & Capital Area",
        "jeju": "Jeju"
      },
      "jeju": {
        "hero": {
          "kicker": "Jeju International Airport · CJU",
          "h1a": "Jeju is not a stopover.",
          "h1b": "It's a trip of its own.",
          "lead": "Seongsan and Udo to the east, Hallasan in the centre, Jungmun and Seogwipo to the south, Aewol and Hyeopjae to the west. Eight places worth a day, with 2026 hours, fees and the exact bus or ferry from Jeju Airport.",
          "stats": [
            {
              "big": "₩1,150",
              "label": "City bus fare with a T-money card — cash is not accepted"
            },
            {
              "big": "101 · 111 · 181",
              "label": "Express buses from the airport to Jeju's four corners"
            },
            {
              "big": "₩11,000",
              "label": "Udo ferry round trip (adult, park fee included)"
            }
          ],
          "verified": "Checked against official Jeju sources · December 2026"
        },
        "jump": {
          "aria": "Jeju guide shortcuts",
          "items": [
            "Places to go",
            "Airport transport",
            "Day courses",
            "Essentials"
          ]
        },
        "spots": {
          "title": "Places to visit in Jeju",
          "sub": "Eight places to build a day around — 2026 opening hours, fees and how to reach each from Jeju Airport. Tap a place for the details.",
          "navLabel": "Choose a Jeju place",
          "explore": {
            "title": "Photos & videos from the spot",
            "maps": "Visitor photos & reviews (Google Maps)",
            "youtube": "On-site videos (YouTube)",
            "instagram": "Latest tagged photos (Instagram)"
          },
          "sourceNote": "Hours, fees and ferry times are from Visit Jeju, Jeju Special Self-Governing Province, Hallasan National Park, Seogwipo E-Ticket, Jeju Bus Information System and Korea Airports Corporation (checked December 2026). Weather closures and timetable changes are possible — check on the day.",
          "items": {
            "seongsan": {
              "name": "Seongsan Ilchulbong",
              "area": "East · Seongsan, Seogwipo",
              "line": "UNESCO World Natural Heritage · sunrise peak",
              "tag": "Winter 06:00–18:00 · adult ₩5,000 · closed first Monday",
              "lead": "A huge volcanic tuff cone rising straight out of the sea. About 30–40 minutes up by stairway, with Udo island across the water.",
              "notice": "November–February 06:00–18:00, last tickets 17:00. Closed the first Monday of every month (next day if it's a holiday). Adult ₩5,000 · youth & child ₩2,500, free parking. No outside food.",
              "routes": [
                {
                  "label": "Airport express 111",
                  "time": "Airport 07:20–21:30 · every 35–70 min · about 75–85 min to the entrance",
                  "fare": "T-money ₩2,000–3,000 (by distance)",
                  "where": "Airport Gate 1, stop ① (Pyoseon · Seongsan · Namwon) → Seongsan Ilchulbong Entrance",
                  "note": "About 10 min on foot from the stop to the ticket office. Bus 101 (Iljudong-ro) also serves Seongsan."
                },
                {
                  "label": "Rental car · taxi",
                  "time": "About 70 min by car from the airport",
                  "fare": "Rental drivers need an International Driving Permit (IDP)",
                  "where": "Rental car shuttle at Gates 3 and 5",
                  "note": "Free parking. For sunrise, arrive an hour before."
                }
              ],
              "photos": [
                "Seongsan Ilchulbong from the air",
                "Hydrangeas in front of Seongsan Ilchulbong"
              ]
            },
            "udo": {
              "name": "Udo Island",
              "area": "East · Udo-myeon, Jeju City",
              "line": "10–15 min by ferry from Seongsan Port",
              "tag": "Adult round trip ₩11,000 · last ferry back 17:00 (Nov–Feb) · rental car limit",
              "lead": "A 10–15 minute ferry ride from Seongsan Port to an island shaped like a lying cow. Udo-bong lookout, Geommeolle Beach, Sanho Beach and peanut ice cream are the classic loop.",
              "notice": "From Seongsan Port 08:00–17:00 every 30 min; from Udo 07:30–17:00 (Nov–Feb). Adult round trip ₩11,000 (includes ₩1,000 provincial park fee). Outside rental cars are restricted on Udo from Aug 2026 to Jul 2029 (exception for staying overnight on Udo, etc.).",
              "routes": [
                {
                  "label": "Airport express 111 → Seongsan Port",
                  "time": "Airport 07:20–21:30 · about 85–90 min",
                  "fare": "T-money ₩2,000–3,000",
                  "where": "Airport Gate 1, stop ① → Seongsan Port (Seongsan Harbor)",
                  "note": "About 5 min on foot to the ferry terminal. Same direction as Seongsan Ilchulbong, so pair the two."
                },
                {
                  "label": "Udo ferry",
                  "time": "Seongsan 08:00–17:00 · every 30 min · 10–15 min crossing",
                  "fare": "Adult round trip ₩11,000 (₩6,000 in + ₩5,000 out)",
                  "where": "Seongsanpo Port Passenger Terminal (112-7 Seongsan-deungyong-ro, Seongsan-eup)",
                  "note": "Photo ID such as your passport and a boarding form are required. Ferries stop in strong wind or fog — call Seongsan waiting room (064-782-5671) on the day."
                },
                {
                  "label": "Getting around Udo",
                  "time": "Electric cart · bike rental or walking (about 17 km around)",
                  "fare": "Local rates",
                  "where": "Cheonjin Port · Haumokdong Port",
                  "note": "Outside rental cars are not allowed here except for overnight stays etc. Village buses 921 and 922 also run."
                }
              ],
              "photos": [
                "Udo Island coast",
                "Udo beach and lighthouse cliff"
              ]
            },
            "hallasan": {
              "name": "Hallasan",
              "area": "Centre · Hallasan National Park",
              "line": "1,950 m · Yeongsil & Eorimok need no reservation",
              "tag": "Free admission · Baengnokdam needs a reservation · winter gate closes 11:30–12:00",
              "lead": "The Yeongsil and Eorimok trails reach Witseoreum (1,700 m) without a reservation. The summit crater, Baengnokdam (Seongpanak · Gwaneumsa), requires a hiking reservation.",
              "notice": "Winter (Oct–Mar): entry from 05:00, Eorimok/Yeongsil entrance closes 12:00, Seongpanak/Gwaneumsa 11:30. Summit reservations open at 09:00 on the first working day of each month for the next month (max 4 people per booking, once a week). QR code and photo ID checked on the day.",
              "routes": [
                {
                  "label": "Airport express 181 → Seongpanak",
                  "time": "Airport 06:05–22:30 · about 50–60 min",
                  "fare": "T-money ₩2,000–3,000",
                  "where": "Airport Gate 1, stop ② (5·16-ro · Iljudong-ro) → Seongpanak",
                  "note": "Get off right at the Seongpanak trailhead. Route 181 is a loop via Jungmun and Seogwipo back to the airport."
                },
                {
                  "label": "Jeju Bus Terminal 240 → Eorimok · Yeongsil",
                  "time": "About 35 min to Eorimok · 50 min to Yeongsil from the terminal",
                  "fare": "T-money ₩1,150",
                  "where": "Jeju Bus Terminal (about 15–20 min from the airport by 315 · 332 etc.)",
                  "note": "About 10 min on foot from Eorimok entrance to the trail; about 40 min from the Yeongsil ticket office."
                },
                {
                  "label": "Visitor info",
                  "time": "Winter entry from 05:00 · Eorimok/Yeongsil closes 12:00 / Seongpanak/Gwaneumsa 11:30",
                  "fare": "Free (no national park entrance fee)",
                  "where": "Seongpanak · Gwaneumsa · Eorimok · Yeongsil trails",
                  "note": "Book at visithalla.jeju.go.kr. Trails may close in bad weather. Start down from Witseoreum by 15:00 and from the summit by 13:30."
                }
              ],
              "photos": [
                "Baengnokdam crater in snow",
                "Yeongsil Trail and Hallasan"
              ]
            },
            "saryeoni": {
              "name": "Saryeoni Forest Path",
              "area": "Mid-mountain · Jocheon-eup, Jeju City",
              "line": "Hallasan Dulle-gil · 10 km forest trail",
              "tag": "09:00–17:00 · free · open year-round",
              "lead": "The best-known stretch of the Hallasan Dulle-gil: a 10 km cedar forest path. The Red Oreum entrance side is flatter and easier for a walk.",
              "notice": "09:00–17:00 (leave by 17:00), free admission and parking. The Bijarim-ro entrance has no car park — use the Red Oreum entrance lot on Namjo-ro. No outside food (water is fine). Sections may close in rain or heavy snow.",
              "routes": [
                {
                  "label": "Airport express 101 · 111 · 112 · 132",
                  "time": "About 25–35 min",
                  "fare": "T-money ₩2,000–3,000",
                  "where": "Airport Gate 1, stop ① (111·112·132) or ② (101) → Gyorae junction · Red Oreum entrance",
                  "note": "The Saryeoni Forest Path stop on Namjo-ro is close to the entrance."
                },
                {
                  "label": "Rental car · taxi",
                  "time": "About 30–40 min from the airport",
                  "fare": "Rental drivers need an International Driving Permit (IDP)",
                  "where": "Rental car shuttle at Gates 3 and 5",
                  "note": "Use the free Red Oreum entrance car park on Namjo-ro. Allow about 2–2.5 hours round trip."
                }
              ],
              "photos": [
                "Saryeoni Forest Path",
                "Saryeoni Forest Path trail"
              ]
            },
            "hyeopjae": {
              "name": "Hyeopjae & Aewol Beaches",
              "area": "West · Hallim-eup · Aewol-eup, Jeju City",
              "line": "White sand facing Biyangdo and a coastal drive",
              "tag": "Beach open all day · free · Hallim Park tickets 09:00–16:30 (Nov–Jan)",
              "lead": "Shallow emerald water with Biyangdo island offshore. Pair it with Hallim Park (Hyeopjae and Ssangyong caves) and the Aewol Handam coastal walk.",
              "notice": "Hyeopjae Beach is open all day and free; lifeguard season is June–September. Hallim Park sells tickets 09:00–16:30 in Nov–Jan: adult ₩15,000 · teen ₩10,000 · child ₩9,000. Hyeopjae public parking is free in December.",
              "routes": [
                {
                  "label": "Airport express 102",
                  "time": "Aewol about 32–37 min · Hyeopjae about 50–60 min",
                  "fare": "T-money ₩2,000–3,000",
                  "where": "Airport Gate 4, stop ④ (Daejeong · Hwasun · Iljuseo-ro) → Aewol or Hallim transfer stop",
                  "note": "Get off at Aewol for the coastal road and Handam walk, at Hallim for Hyeopjae Beach and Hallim Park."
                },
                {
                  "label": "Rental car · taxi",
                  "time": "About 50 min from the airport to Hyeopjae",
                  "fare": "Rental drivers need an International Driving Permit (IDP)",
                  "where": "Rental car shuttle at Gates 3 and 5",
                  "note": "Drive the Aewol–Hyeopjae coastal road. December sunsets are early — go in the early afternoon."
                }
              ],
              "photos": [
                "Hyeopjae Beach from the air",
                "Gwakji Beach in Aewol"
              ]
            },
            "jungmun": {
              "name": "Jungmun Jusangjeolli Cliff · Cheonjiyeon Falls",
              "area": "South · Jungmun & Seogwipo city",
              "line": "Hexagonal basalt cliffs and a waterfall open till 22:00",
              "tag": "Cliff 09:00–17:50 · Cheonjiyeon 09:00–22:00 · ₩2,000 each (adult)",
              "lead": "Two South Jeju essentials: the hexagonal basalt columns at Jungmun, formed where lava met the sea, and Cheonjiyeon Falls in central Seogwipo, open late into the evening.",
              "notice": "Jusangjeolli 09:00–17:50 (tickets until 17:30) · Cheonjiyeon 09:00–22:00 (last entry 21:20). Adult ₩2,000, youth & child ₩1,000 each. Jusangjeolli parking ₩2,000.",
              "routes": [
                {
                  "label": "Airport limousine 600 · 601",
                  "time": "Jungmun about 50–70 min · Seogwipo KAL Hotel about 100–110 min",
                  "fare": "Jungmun ₩4,500 · Seogwipo ₩5,500 (by distance)",
                  "where": "Airport Gate 5 limousine stop",
                  "note": "601 ends at the Jungmun Convention Center; 600 continues to Seogwipo KAL Hotel. Jusangjeolli is about 15 min on foot from the Convention Center stop."
                },
                {
                  "label": "Airport express 181 · 182",
                  "time": "Jungmun about 50–60 min · Seogwipo about 65–75 min",
                  "fare": "T-money ₩2,000–3,000",
                  "where": "Gate 1 stop ② (181) or Gate 4 stop ⑤ (182)",
                  "note": "Get off at Jungmun transfer stop or Seogwipo Bus Terminal and continue by city bus."
                }
              ],
              "photos": [
                "Daepo Jusangjeolli Cliff",
                "Cheonjiyeon Falls at night"
              ]
            },
            "dongmun": {
              "name": "Dongmun Market · Night Market",
              "area": "Jeju City centre · 20 Gwandeok-ro 14-gil",
              "line": "The old town's main market and evening food alley",
              "tag": "Market 07:00–21:00 · night market 18:00–24:00 (Nov–Apr) · free",
              "lead": "Jeju City's classic market for tangerines, dried fish and gifts, with the night market by Gate 8 and the food alley between Gates 8 and 10.",
              "notice": "Market roughly 07:00–21:00 (each shop differs), open every day including holidays. Night market 18:00–24:00 in Nov–Apr (19:00– in May–Oct); stalls may close early when sold out. Public parking free for the first 30 min.",
              "routes": [
                {
                  "label": "Airport city bus 315 · 332",
                  "time": "About 15–20 min (about 10 stops)",
                  "fare": "T-money ₩1,150",
                  "where": "Airport Gate 2 stop ③ or Gate 5 stop ⑥ → Jungang-ro (Dongmun Market)",
                  "note": "Check the bus is heading into the city centre. A taxi from the airport takes about 10–15 min."
                },
                {
                  "label": "Airport taxi",
                  "time": "About 10–15 min",
                  "fare": "Metered fare",
                  "where": "Airport Gate 3 → cross the crosswalk to the taxi stand",
                  "note": "After the night market, check the last bus from Dongmun Rotary."
                }
              ],
              "photos": [
                "Dongmun Market entrance",
                "Dongmun Market food alley"
              ]
            },
            "seopjikoji": {
              "name": "Seopjikoji · Gwangchigi Beach",
              "area": "East · Seongsan-eup, Seogwipo",
              "line": "Coastal walk facing Seongsan Ilchulbong",
              "tag": "Free · open all day · year-round",
              "lead": "A coastal walk with Seongsan Ilchulbong right in front of you, plus Gwangchigi Beach. Easy to combine with Seongsan and Udo.",
              "notice": "Both Seopjikoji and Gwangchigi Beach are free and open all day. Check parking fees and any access restrictions on site. Winter wind is strong — bring a windproof layer.",
              "routes": [
                {
                  "label": "Airport express 111",
                  "time": "About 75–85 min",
                  "fare": "T-money ₩2,000–3,000",
                  "where": "Airport Gate 1 stop ① → Seongsan Ilchulbong Entrance · Goseong-ri",
                  "note": "From the stop, walk or take a short taxi/bus ride to Seopjikoji and Gwangchigi Beach."
                },
                {
                  "label": "Visitor info",
                  "time": "Open all day · year-round",
                  "fare": "Free",
                  "where": "Goseong-ri, Seongsan-eup, Seogwipo",
                  "note": "A sunrise and sunset spot, close to the Seongsan Ilchulbong ticket office."
                }
              ],
              "photos": [
                "Seopjikoji coast",
                "Gwangchigi Beach and Seongsan Ilchulbong"
              ]
            }
          }
        },
        "transport": {
          "title": "From Jeju Airport to every corner of the island",
          "sub": "Which gate, which bus, which fare — one page for getting out of the airport and across Jeju without a car (or with a rental).",
          "gatesTitle": "Airport 1F bus stops by gate",
          "gatesSub": "Pick the stop before you walk out: express buses leave from Gates 1 and 4, limousines from Gate 5.",
          "gates": [
            {
              "gate": "1",
              "title": "Express buses · city buses (old town)",
              "rows": [
                "① Express (Pyoseon · Seongsan · Namwon): 111 · 112 · 121 · 122 · 131 · 132",
                "② Express (5·16-ro · Iljudong-ro): 101 · 181",
                "City buses (old Jeju town): 90 · 100 · 500 series",
                "Express adult T-money ₩2,000–3,000 · city bus ₩1,150"
              ]
            },
            {
              "gate": "2",
              "title": "City & night buses · city buses (new town)",
              "rows": [
                "③ City/night (Yongdam · City Hall): 315 · 325 · 331 · 343 · 365 etc., night 3003 · 3004",
                "City buses (new Jeju town): 200 · 36 · 37 series",
                "For Dongmun Market and City Hall, try 315 · 332"
              ]
            },
            {
              "gate": "3",
              "title": "Taxi · rental car shuttle",
              "rows": [
                "Cross the crosswalk outside the gate to the taxi stand",
                "Rental car shuttle: Gate 3 or 5 → crosswalk → follow the 'Rental Car House' sign → find your company's bay"
              ]
            },
            {
              "gate": "4",
              "title": "Express buses (Daejeong · Hwasun · Pyeonghwa-ro)",
              "rows": [
                "④ Express (Daejeong · Hwasun · Iljuseo-ro): 102 · 151 · 152",
                "⑤ Express (Pyeonghwa-ro): 182 · 800 · 800-1 — 800 series for Seogwipo Terminal and the Innovation City"
              ]
            },
            {
              "gate": "5",
              "title": "Limousine 600 · 601 · city/night buses",
              "rows": [
                "10 m to the right outside the gate → limousine stop",
                "600 → Jungmun → Seogwipo KAL Hotel (06:30–22:20, ₩1,300–5,500)",
                "601 → Jungmun Convention Center (06:00–21:02, ₩1,300–4,500)",
                "⑥ City/night (Nohyeong · Yeondong): 315 · 325 · 453 · 454 etc., night 3001"
              ]
            }
          ],
          "areasTitle": "Pick your direction",
          "areasSub": "Times and fares are adult T-money or published rates; late-night and holiday schedules can differ.",
          "areas": [
            {
              "dest": "Seongsan · Udo",
              "mode": "Gate 1 ① Express 111 · 112",
              "time": "About 80–90 min",
              "fare": "₩2,000–3,000",
              "where": "Get off at Seongsan Ilchulbong Entrance or Seongsan Port → ferry to Udo"
            },
            {
              "dest": "Jungmun · Seogwipo",
              "mode": "Gate 5 limousine 600 · 601 / express 181 · 182 · 800",
              "time": "Jungmun 50–70 min · Seogwipo 65–110 min",
              "fare": "Limousine ₩4,500–5,500 · express ₩2,000–3,000",
              "where": "Jusangjeolli Cliff · Cheonjiyeon Falls · Jungmun hotels · Seogwipo"
            },
            {
              "dest": "Hallasan · Saryeoni",
              "mode": "① 111·112·132 → Gyorae / ② 181 → Seongpanak / terminal 240 → Eorimok·Yeongsil",
              "time": "Gyorae 25–35 min · Seongpanak 50–60 min",
              "fare": "Express ₩2,000–3,000 · 240 ₩1,150",
              "where": "Saryeoni Forest Path · Seongpanak · Eorimok · Yeongsil"
            },
            {
              "dest": "Aewol · Hyeopjae",
              "mode": "Gate 4 ④ Express 102",
              "time": "Aewol 32–37 min · Hyeopjae 50–60 min",
              "fare": "₩2,000–3,000",
              "where": "Aewol transfer stop · Hallim transfer stop"
            },
            {
              "dest": "Jeju City · Dongmun Market",
              "mode": "Gate 2 ③ / Gate 5 ⑥ city bus 315 · 332 etc.",
              "time": "About 15–20 min",
              "fare": "T-money ₩1,150",
              "where": "Jungang-ro (Dongmun Market) · Dongmun Rotary"
            }
          ],
          "notesTitle": "Transport rules to know",
          "notes": [
            {
              "title": "Transit cards · fares · transfers",
              "rows": [
                "Since 1 October 2024 Jeju route buses take no cash. Use a nationwide T-money or Cashbee prepaid card (a Seoul T-money card works here) or a Korean credit/debit card with post-paid transit.",
                "City, village and tourist-loop buses: adult ₩1,150 with a card. Express: ₩2,000 for the first 20 km, up to ₩3,000 beyond 40 km — tap off to settle the distance fare.",
                "Tap off, then transfer within 40 minutes for up to 2 free/discounted transfers. The same route number (either direction) is not a transfer.",
                "No card? Scan the QR inside the bus to pay with Alipay or WeChat Pay. Foreign contactless Visa cards work on some city buses, but not every bus has the reader — keep T-money as backup.",
                "The Seoul-only Climate Card (Gihudonghaeng) does not work in Jeju."
              ]
            },
            {
              "title": "Rental cars · International Driving Permit (IDP)",
              "rows": [
                "Foreign drivers need their home licence + International Driving Permit (IDP) + passport. Only an IDP issued by an authorised body under the 1949 Geneva or 1968 Vienna Convention (or a country with mutual recognition) is accepted, and it is valid for one year from entry.",
                "Lookalike documents marked 'INTERNATIONAL DRIVING LICENSE' or translations are not accepted and can count as driving without a licence.",
                "Companies may require age 21+ (some 26+), a licence held for 1+ year, a reachable phone number and full insurance — check before booking.",
                "Outside rental cars are restricted on Udo from Aug 2026 to Jul 2029 (exception for staying overnight on Udo, etc.)."
              ]
            },
            {
              "title": "Night buses · taxis · luggage",
              "rows": [
                "Night buses 3001 · 3003 · 3004 stop at Gates 2 and 5 (3003 weekdays only).",
                "Taxi stand: across the crosswalk from Gate 3. Rental car shuttles: Gates 3 and 5.",
                "Luggage storage: International 1F 06:00–22:00 · International 3F 06:00–21:20 (airport facilities info). The operator's notice differs — confirm on site.",
                "Udo ferries require photo ID (passport) and a boarding form, and stop in strong wind or fog."
              ]
            }
          ],
          "sourceNote": "Sources: Jeju International Airport (airport.co.kr), Jeju Bus Information System (bus.jeju.go.kr), Korea Airports Corporation bus data, Jeju Udo Marine Provincial Park notice (checked Dec 2026). First/last buses and fares can change — check real-time info before riding."
        },
        "courses": {
          "title": "Jeju day-course ideas",
          "sub": "Four loops from the airport, each doable in a day by bus or with a rental car.",
          "items": [
            {
              "title": "East — Seongsan Ilchulbong & Udo",
              "meta": "1 day · about 80 min from the airport",
              "body": "Jeju Airport → express 111 → Seongsan Ilchulbong → Seongsan Port → Udo → Dongmun Market",
              "tip": "Route 111's first bus is 07:20, so start early. Udo's last ferry is 17:00 in Nov–Feb."
            },
            {
              "title": "South — Jungmun & Seogwipo",
              "meta": "1 day · 50–70 min from the airport",
              "body": "Jeju Airport → limousine 600 · 601 → Jungmun Jusangjeolli Cliff → Cheonjiyeon Falls → Seogwipo",
              "tip": "Cheonjiyeon Falls is open until 22:00 — good for an evening stop."
            },
            {
              "title": "West — Aewol & Hyeopjae",
              "meta": "1 day · 30–60 min from the airport",
              "body": "Jeju Airport → express 102 → Aewol Handam coastal walk → Hyeopjae Beach → Hallim Park",
              "tip": "Hallim Park's ticket window closes at 16:30 from Nov to Jan."
            },
            {
              "title": "Mid-mountain — Hallasan & Saryeoni Forest Path",
              "meta": "1 day · winter entry closes 11:30–12:00",
              "body": "Jeju Airport → 181 → Seongpanak (or terminal 240 to Eorimok/Yeongsil) → Saryeoni Forest Path → Dongmun Market",
              "tip": "Baengnokdam needs a reservation; Yeongsil and Eorimok don't. Leave early."
            }
          ]
        },
        "essentials": {
          "title": "Essentials",
          "sub": "A Korea-wide eSIM works across Jeju too.",
          "badge": "Klook partner link",
          "tag": "Korea-wide",
          "itemTitle": "Korea eSIM · instant QR activation",
          "itemText": "A 4G/5G eSIM that activates by QR as soon as you land. It works all over Jeju and is a handy backup for the bus QR payment before you get a T-money card.",
          "cta": "See Korea eSIM",
          "disclosure": "Klook partner link — booking costs you nothing extra and we may earn a small commission."
        }
      },
      "airportPhotoCaptions": {
        "icn": [
          "Incheon Airport T1 departure hall",
          "Incheon Airport T2 check-in"
        ],
        "gmp": [
          "Gimpo Airport from the air",
          "Gimpo Airport international concourse"
        ],
        "cju": [
          "Jeju Airport passenger terminal",
          "Jeju Airport departure hall"
        ]
      },
      "photoCredits": {
        "title": "Photo credits",
        "note": "Airport and attraction photos come from Wikimedia Commons under free licences (CC, public domain, KOGL), plus one AI-generated image. Each entry links to the original file page and its licence."
      },
      "rail": {
        "title": "Train Stations · Express Buses (Rail & Bus)",
        "sub": "KTX Gyeongbu and Honam line timetables and fares in both directions, Seoul Station and Busan Station guides, and express bus search by region and time slot.",
        "verified": "Checked 21 Dec 2026 · Korail KTX timetable and fare table (in effect 1 Sep 2026) and Ministry of Land, Infrastructure and Transport express bus data. Confirm live times and seats on the booking site.",
        "lineTabLabel": "Choose line",
        "lineNames": {
          "gyeongbu": "Gyeongbu Line (KTX)",
          "honam": "Honam Line (KTX)"
        },
        "lineTags": {
          "gyeongbu": "Seoul Station ↔ Busan Station",
          "honam": "Yongsan ↔ Mokpo · GwangjuSongjeong"
        },
        "dirLabel": "Direction",
        "dir": {
          "gyeongbu": {
            "down": "Southbound · Seoul → Busan",
            "up": "Northbound · Busan → Seoul"
          },
          "honam": {
            "down": "Southbound · Yongsan → Mokpo",
            "up": "Northbound · Mokpo → Yongsan"
          }
        },
        "stopsTitle": "Key stops · Travel time · Fare",
        "stopsNote": "Travel time is from the departure station of the selected direction to each stop (fastest–typical). Fares are adult standard class, one way (Seoul/Yongsan ↔ station, same in both directions).",
        "stopCols": {
          "station": "Station",
          "time": "From departure station",
          "fare": "Adult standard, one way"
        },
        "originWord": "Departure",
        "first": "First train",
        "last": "Last train",
        "fastest": "Fastest",
        "nextDay": "+1 day",
        "dailyCount": "{n} daily · {m} incl. weekday-specific",
        "firstLastNote": "First and last times are for daily trains. Check the booking screen for your exact date for extra weekend and Monday trains.",
        "extraLast": "Fri–Sun extra last train {t}",
        "extraFirst": "Monday extra first train {t}",
        "honamExtraLast": "Last train to GwangjuSongjeong {t} → {a}",
        "honamExtraUp": "GwangjuSongjeong 22:25 (KTX to Suseo) → Suseo 00:54",
        "slotsTitle": "Departures by time slot · Headway (daily trains)",
        "slotNames": {
          "dawn": "Dawn 05–08",
          "morning": "Morning 08–12",
          "afternoon": "Afternoon 12–17",
          "evening": "Evening 17–21",
          "night": "Late 21+"
        },
        "slotLine": "{n} trains · {gap} · e.g. {sample}",
        "gapMin": "about every {n} min",
        "gapRange": "about every {a}–{b} min",
        "gapOne": "{n} per day",
        "srtTitle": "From Suseo Station (former SRT · KTX-Sancheon)",
        "srtSub": "Since the KTX–SRT merger on 1 Sep 2026, Suseo departures also run as KTX (KTX-Sancheon) and are booked on Korail+ together with all other trains.",
        "srtLine": "{from} → {to} · {first}–{last} · {n} per day · fastest {fast} · adult standard ₩{fare}",
        "bookingTitle": "Where to book trains",
        "bookingLinks": {
          "korail": "Korail global booking (English)",
          "pass": "KORAIL PASS reservation",
          "klook": "KORAIL PASS on Klook (affiliate)",
          "klookRail": "Klook train times & tickets (affiliate)"
        },
        "tipsTitle": "Booking & boarding tips",
        "tips": [
          "Buy KTX tickets on the Korail+ app or Korail's English site (korail.com/global/eng) with an email and password (overseas cards accepted), or at station counters and ticket machines. Ticket machines stop selling 10 minutes before departure.",
          "Seats open at 07:00 one month before departure. Seoul–Busan, Gyeongju and Jeonju trains sell out early on weekends and holidays — book ahead.",
          "Since 1 Sep 2026 KTX and SRT are one service: trains from Seoul, Yongsan and Suseo are all searched and booked on Korail+. Suseo departures are sometimes a little cheaper than Seoul Station.",
          "The visitor-only KORAIL PASS (select 2/3/4/5 days within 10 days; adult ₩131,000 / ₩186,000 / ₩234,000 / ₩275,000) gives unlimited rides on KTX, ITX and Mugunghwa trains. Seat reservations are free up to 2 per day; subway and AREX are not included.",
          "The platform (boarding track) is usually announced 15–20 minutes before departure. Check the station board and app, and be on the platform 10 minutes early.",
          "Large suitcases fit in the luggage racks at the end of each car or on the overhead racks. KTX First Class costs about 1.4× the standard fare."
        ],
        "stationCardsTitle": "Seoul Station & Busan Station at a glance",
        "stations": {
          "seoul": {
            "name": "Seoul Station",
            "tag": "KTX Gyeongbu Line · AREX airport rail · Lines 1 & 4 · GTX-A",
            "lead": "Seoul's main gateway. Most KTX Gyeongbu trains start here, and the AREX airport railroad connects directly to Incheon Airport T1 and T2.",
            "photoCaptions": [
              "Seoul Station exterior (Seoullo 7017 side)"
            ],
            "diagramTitle": "Seoul Station layout (diagram)",
            "diagramAria": "Seoul Station layout diagram",
            "linesTitle": "Key connections",
            "lines": [
              "KTX Gyeongbu Line — Busan, Dongdaegu, Daejeon (platforms on B2–B3)",
              "AREX airport railroad, express & all-stop — Incheon Airport T1/T2 (B2)",
              "Subway Line 1 & Line 4 · GTX-A — downtown Seoul, Myeongdong, Dongdaemun",
              "Seoullo 7017 · Lotte Outlets · Seoul Station bus transfer center"
            ],
            "tipsTitle": "Transfer, luggage & ticket tips",
            "tips": [
              "KTX tickets: Korail+ app, Korail's English site, station counters or ticket machines. Ticket machines close 10 minutes before departure.",
              "From AREX to KTX, go down from B2 to the B3 platforms. An AREX express ticket is separate from your KTX ticket.",
              "Luggage: paid lockers on B1–B2 and in the concourse. Put large suitcases on the rack between KTX cars or the overhead rack.",
              "The boarding track is usually fixed 15–20 minutes before departure and shown on the boards. Arriving 10 minutes early is comfortable.",
              "The ground-floor concourse has convenience stores, cafés and restaurants; the Seoullo 7017 walkway starts on the 2nd floor.",
              "Busan, Gyeongju and Jeonju trains sell out on weekends and holidays; seats open at 07:00 one month ahead."
            ],
            "maps": "Open Seoul Station in Google Maps",
            "diagram": [
              "KTX Gyeongbu (B3)",
              "AREX airport rail (B2)",
              "1F concourse · tickets & shops",
              "Seoullo 7017 · Lines 1 & 4"
            ]
          },
          "busan": {
            "name": "Busan Station",
            "tag": "KTX Gyeongbu Line terminus · Subway Line 1 · near Busan Port International Passenger Terminal",
            "lead": "Where a Busan trip begins. KTX Gyeongbu and Suseo trains arrive here, with Subway Line 1 and the Busan Port International Passenger Terminal close by.",
            "photoCaptions": [
              "Busan Station concourse"
            ],
            "diagramTitle": "Busan Station layout (diagram)",
            "diagramAria": "Busan Station layout diagram",
            "linesTitle": "Key connections",
            "lines": [
              "All KTX trains — Seoul, Daejeon, Dongdaegu, Suseo (track confirmed 15–20 min before arrival)",
              "Subway Line 1 Busan Station — Nampo, Jagalchi, Seomyeon, Dongnae (underground link)",
              "Busan Port International Passenger Terminal — about 10–15 min by taxi or bus (international cruises)",
              "Busan Station bus transfer center — city buses to Haeundae, Gwangalli, Taejongdae"
            ],
            "tipsTitle": "Transfer, luggage & ticket tips",
            "tips": [
              "Return KTX tickets to Seoul: concourse counter, ticket machines or Korail+ app. Ticket machines close 10 minutes before departure.",
              "Paid lockers are in the concourse and basement — handy for leaving suitcases on your last day while you look around.",
              "First KTX to Seoul is 05:09 (extra 04:38 on Mondays), last 22:10. If you arrive late, check last bus and subway times.",
              "For Haeundae or Gwangalli, take Line 1 to Seomyeon and change to Line 2.",
              "Line 1 platforms are underground; KTX platforms are above ground. Use the lifts or escalators.",
              "Buses to the international passenger terminal leave from stops in front of Busan Station; take a taxi on cruise days."
            ],
            "maps": "Open Busan Station in Google Maps",
            "diagram": [
              "KTX platforms (ground)",
              "1F concourse · tickets & lockers",
              "Line 1 Busan Station (B1)",
              "Busan Port Int'l Terminal"
            ]
          }
        },
        "bus": {
          "title": "Express Buses — search by region & time slot",
          "sub": "Search departures, fares and travel times from Seoul Express Bus Terminal (Gyeongbu·Yeongdong lines) and Central City Terminal (Honam line) to major cities across Korea.",
          "searchLabel": "Search express bus destinations",
          "searchPlaceholder": "Search a region or city (e.g. Busan, Gangneung, Jeonju)",
          "regionLabel": "Region",
          "regionAll": "All",
          "slotLabel": "Departure time slot",
          "slotAll": "All time slots",
          "resultsCount": "{n} routes",
          "noResults": "No routes match. Try another region name or reset the filters.",
          "clear": "Reset filters",
          "dest": {
            "busan": "Busan",
            "daegu": "Daegu (Dongdaegu)",
            "daejeon": "Daejeon",
            "gwangju": "Gwangju",
            "jeonju": "Jeonju",
            "gangneung": "Gangneung",
            "sokcho": "Sokcho",
            "gyeongju": "Gyeongju",
            "mokpo": "Mokpo"
          },
          "terminals": {
            "gyeongbu": "Seoul Express Bus Terminal (Gyeongbu·Yeongdong)",
            "central": "Central City Terminal (Honam line)"
          },
          "terminalShort": {
            "gyeongbu": "Gyeongbu·Yeongdong terminal",
            "central": "Central City (Honam line)"
          },
          "grades": {
            "std": "Standard",
            "ex": "Excellent",
            "pr": "Premium",
            "nightEx": "Night Excellent",
            "nightPr": "Night Premium"
          },
          "fareLabel": "Fares",
          "firstLastLabel": "First / last",
          "durLabel": "Journey",
          "dailyLabel": "{n} per day",
          "nightExtra": "Night/dawn {t}",
          "slotHeading": "Departures by time slot",
          "slotNames": {
            "dawn": "Dawn 05–08",
            "morning": "Morning 08–12",
            "afternoon": "Afternoon 12–17",
            "evening": "Evening 17–21",
            "night": "Late 21+"
          },
          "slotLine": "{n} buses · {gap} · departs {sample}",
          "gapMin": "about every {n} min",
          "gapRange": "about every {a}–{b} min",
          "gapOne": "{n} per day",
          "note": "Ministry of Land, Infrastructure and Transport (TAGO) express bus schedule for 21 Dec 2026. First/last are from Seoul; fares are adult one way in won. Buses leaving 22:00–04:00 charge a late-night fare. Times and fares vary on weekends, holidays and with fuel prices.",
          "bookTitle": "How to book an express bus",
          "bookRows": [
            "KOBUS (integrated express bus booking) — at kobus.co.kr, switch the language at top right to English, then pick departure (Seoul Gyeongbu / Seoul Honam etc.), destination and date. Non-member booking and overseas cards work, and a mobile ticket lets you board directly.",
            "Terminal counter & kiosk — counters and ticket machines have English guidance. Terminal counters accept overseas cards on the day of travel.",
            "Tap a transit card — if seats are free, tap a T-money or credit card on board as on a city bus (no seat choice; book ahead on weekends and peak seasons).",
            "Which terminal — Gyeongbu·Yeongdong lines (Busan, Daegu, Daejeon, Gangneung, Sokcho, Gyeongju) leave from Seoul Express Bus Terminal; Honam line (Gwangju, Jeonju, Mokpo) from Central City Terminal. Both are linked to Express Bus Terminal subway station (Lines 3·7·9) through the Goto Mall underground arcade.",
            "Getting there — take Subway Line 3, 7 or 9 to Express Bus Terminal station, then follow signs to exits 1·8 (Gyeongbu) or Honam (Central City). Both terminals are 5–8 minutes on foot."
          ]
        },
        "durH": "{h} h",
        "durHM": "{h} h {m} min",
        "durMin": "{m} min",
        "stopNames": {
          "seoul": "Seoul",
          "cheonan": "Cheonan-Asan",
          "osong": "Osong",
          "daejeon": "Daejeon",
          "gimcheon": "Gimcheon-Gumi",
          "dongdaegu": "Dongdaegu",
          "gyeongju": "Gyeongju",
          "ulsan": "Ulsan",
          "busan": "Busan",
          "yongsan": "Yongsan",
          "gongju": "Gongju",
          "iksan": "Iksan",
          "jeongeup": "Jeongeup",
          "gwangju": "GwangjuSongjeong",
          "naju": "Naju",
          "mokpo": "Mokpo",
          "suseo": "Suseo"
        },
        "stationNames": {
          "seoul": "Seoul",
          "cheonan": "Cheonan-Asan",
          "osong": "Osong",
          "daejeon": "Daejeon",
          "gimcheon": "Gimcheon-Gumi",
          "dongdaegu": "Dongdaegu",
          "gyeongju": "Gyeongju",
          "ulsan": "Ulsan",
          "busan": "Busan",
          "yongsan": "Yongsan",
          "gongju": "Gongju",
          "iksan": "Iksan",
          "jeongeup": "Jeongeup",
          "gwangju": "GwangjuSongjeong",
          "naju": "Naju",
          "mokpo": "Mokpo",
          "suseo": "Suseo"
        }
      },
      "ferry": {
        "title": "Ferries — Jeju · Ulleungdo · Dokdo",
        "sub": "Car ferries to Jeju from Busan, Mokpo, Wando and Yeosu; passenger ships to Ulleungdo from Pohang, Mukho, Gangneung and Hupo; and the Ulleungdo–Dokdo route, with the operating status as of 21 Dec 2026.",
        "verified": "Operating information as of 21 Dec 2026 (Busan Port Authority, operator notices, KOMSA status data). Winter seas off the east coast cancel sailings often — confirm with the operator before you leave.",
        "jejuTitle": "Ferries to Jeju",
        "busanAlertTitle": "Busan ↔ Jeju direct ferry is currently suspended",
        "busanAlert": "Busan Port Authority notice (Dec 2026): the Busan–Jeju coastal passenger ferry is temporarily suspended for operator reasons and no restart date is set. Do not go to Busan Port based on old Newsstar timetables. Use ferries from Mokpo, Wando, Yeosu, Nokdong, Samcheonpo or Jindo instead.",
        "altsTitle": "Alternative routes to Jeju (Mokpo · Wando · Yeosu · Nokdong · Samcheonpo · Jindo)",
        "altLink": "Official booking site",
        "altCards": {
          "mokpo": {
            "name": "Mokpo International Passenger Terminal → Jeju Port",
            "tag": "Large car ferry · vehicles allowed",
            "lead": "Seaworld Queen Jenuvia, Queen Jenuvia 2 and Queen Mary, leaving from Mokpo International Passenger Terminal (14 Haean-ro 148beon-gil).",
            "shipsNote": "Queen Jenuvia 01:00 (Tue–Sat) · Queen Jenuvia 2 08:30 (no sailing 1st·3rd·5th Mon) · Queen Mary 14:00",
            "backNote": "Jeju → Mokpo 13:40 · 16:45",
            "fareNote": "Economy adult one way ₩35,400 (Mon–Fri) · ₩38,800 (Sat–Sun), fuel surcharge extra. Vehicle from ₩108,740 (light car).",
            "tip": "The biggest car ferry among the alternatives — a good choice if you are bringing a car. Take a city bus or taxi from Jeju Port.",
            "link": "https://www.jejudoferry.co.kr/"
          },
          "wando": {
            "name": "Wando Port → Jeju Port",
            "tag": "Fast car ferry · about 2 h 40 min",
            "lead": "Silver Cloud and Hanil Gold Stella — the shortest crossing to Jeju.",
            "shipsNote": "Wando departures 02:30 · 09:20 · 15:00",
            "backNote": "Jeju → Wando 08:40 · 16:00 · 19:30",
            "fareNote": "Check fares and vehicle loading on the operator's booking screen.",
            "tip": "Wando is about 3 hours by road from Busan; good when you want the shortest time at sea.",
            "link": "https://island.theksa.co.kr/"
          },
          "yeosu": {
            "name": "Yeosu Expo Port → Jeju Port",
            "tag": "Car ferry · about 5 h 50 min",
            "lead": "Gold Stella, leaving from Yeosu Expo passenger terminal; no sailing on Sundays.",
            "shipsNote": "Yeosu departure 01:20",
            "backNote": "Jeju → Yeosu overnight",
            "fareNote": "Check fares on the operator's booking screen.",
            "tip": "Yeosu Expo KTX station is close to the terminal.",
            "link": "https://island.theksa.co.kr/"
          },
          "nokdong": {
            "name": "Nokdong Port (Goheung) → Jeju Port",
            "tag": "Car ferry · about 3 h 30 min–4 h",
            "lead": "Arion Jeju, leaving Nokdong Port every morning.",
            "shipsNote": "Nokdong departure 09:00",
            "backNote": "Jeju → Nokdong afternoon",
            "fareNote": "3rd-class shared cabin, adult ₩33,200 (Oct 2026).",
            "tip": "A useful route when comparing options for bringing a car.",
            "link": "https://island.theksa.co.kr/"
          },
          "samcheonpo": {
            "name": "Samcheonpo Port (Sacheon) → Jeju Port",
            "tag": "Overnight car ferry · about 6 h 30 min · closest Jeju port to Busan",
            "lead": "Ocean Vista Jeju leaves Samcheonpo at 23:30 and reaches Jeju at 06:00. Runs Sunday–Friday (no Saturday sailing).",
            "shipsNote": "Samcheonpo 23:30 → Jeju 06:00",
            "backNote": "Jeju → Samcheonpo 14:30",
            "fareNote": "Economy adult ₩48,000 (terminal fee and fuel surcharge extra). Light car from ₩130,000.",
            "tip": "About 2 hours by road from Busan — the least overall travel if you travel with a car.",
            "link": "https://island.theksa.co.kr/"
          },
          "jindo": {
            "name": "Jindo Port → Jeju Port",
            "tag": "Fast ferry · about 1 h 30 min–2 h · service ending",
            "lead": "Santa Monica (Seaworld) — the shortest crossing, but Seaworld has notified that service ends on 31 Dec 2026.",
            "shipsNote": "Jindo departures 08:00 · 13:30",
            "backNote": "Jeju → Jindo 15:00",
            "fareNote": "Check fares on the operator's booking screen.",
            "tip": "Do not plan a Jindo departure after 31 Dec 2026; check Mokpo or Wando instead.",
            "link": "https://island.theksa.co.kr/"
          }
        },
        "ulleungTitle": "Ulleungdo · Dokdo ferries",
        "ulleungAlertTitle": "As of 21 Dec 2026 — both large ships from Pohang are out of service",
        "ulleungAlert": "New Sea Dao Pearl was damaged when it hit the pier at Pohang Yeongilman Port on 14 Dec and is under repair (target restart 31 Dec); El Dorado Express has been in scheduled maintenance since 9 Dec. The substitute Dokdo Dream ran once on 16 Dec, stopped on 17 Dec due to high waves, and is due to resume on 22 Dec (22 Dec is sold out). Mukho, Gangneung and Hupo routes are not running either (see below). Confirm with the operator or KSA ferry booking before travelling.",
        "portsTitle": "Ulleungdo departure ports (winter)",
        "portStatus": {
          "winter-reverse": "Operating (winter timetable)",
          "repair": "Suspended for ship repair (restart targeted 31 Dec)",
          "winter-off": "Winter suspension (spring restart expected)",
          "stopped": "Suspended (no restart date)",
          "closed": "Service ended (business closed)"
        },
        "ports": {
          "pohang-daejeo": {
            "name": "Pohang Old Port · Pohang Passenger Terminal → Ulleung Dodong (Sadong on some days)",
            "tag": "Daejeo Ferry El Dorado Express · fast ferry · no vehicles",
            "lead": "A 3,158-tonne catamaran (970 passengers), about 2 h 50 min one way. In winter (1 Dec–3 Jan) it runs in reverse: Ulleung 09:00 → Pohang 11:50, Pohang 13:30 → Ulleung 16:20.",
            "fare": "Economy ₩81,000 (fuel surcharge ₩14,300 extra) · Business ₩121,500 · First ₩171,500. Winter 70% discount for visitors staying at least one night (foreigners included) until 28 Feb 2027 — phone booking 1899-8114.",
            "phone": "Daejeo Ferry 1899-8114",
            "link": "https://daezer.com/main/main.html"
          },
          "pohang-cruise": {
            "name": "Pohang Yeongilman Port → Ulleung Sadong Port",
            "tag": "Ulleung Cruise New Sea Dao Pearl · 19,988-tonne car ferry · vehicles allowed",
            "lead": "1,170 passengers. Leaves at 23:00 and reaches Sadong Port around 06:00 next morning. Return: Sadong 12:00 → Pohang 18:30. Overnight sailing, so you sleep in a cabin and wake up at Ulleungdo.",
            "fare": "6-berth cabin (In) ₩81,500 (fuel surcharge ₩14,400 extra) · 6-berth (Sea) ₩87,500 · 4-berth (In) ₩108,500 · 4-berth (Sea) ₩119,500.",
            "phone": "Ulleung Cruise 1533-3370",
            "link": "https://www.ulcruise.co.kr/"
          },
          "mukho": {
            "name": "Mukho Port (Donghae) → Ulleung Dodong Port",
            "tag": "Seaspovill Sea Star 1 · fast ferry · no vehicles",
            "lead": "442 passengers, about 2 h 40 min one way. Every winter (November to late March) the route rests and restarts in spring; the 2026–27 winter restart date has not been announced.",
            "fare": "When running: adult one way ₩65,500 (terminal fee included, fuel surcharge extra).",
            "phone": "Seaspovill 1577-8665",
            "link": "https://seaspovill.co.kr/"
          },
          "gangneung": {
            "name": "Gangneung Port → Ulleung Jeodong Port",
            "tag": "Seaspovill Sea Star 5 · fast ferry · suspended",
            "lead": "About 3 hours one way. Service stopped in November 2025 over the port facility permit; the court ruled on 25 Nov 2026 that Gangneung's order should be cancelled, but no restart date has been given.",
            "fare": "When restarted: adult standard ₩66,500.",
            "phone": "Seaspovill 1577-8665",
            "link": "https://seaspovill.co.kr/"
          },
          "hupo": {
            "name": "Hupo Port (Uljin) → Ulleung Sadong Port",
            "tag": "H Coastal Ferry Ulleung Sunflower Cruise · service ended",
            "lead": "Stopped in September 2025; the operator's coastal passenger licence was formally closed in February 2026. No regular ferry runs now.",
            "fare": "—",
            "phone": "—",
            "link": "https://island.theksa.co.kr/"
          }
        },
        "portLabels": {
          "dep": "Departs",
          "back": "Return",
          "dur": "Journey",
          "fare": "Fare",
          "phone": "Booking",
          "status": "Current status"
        },
        "dokdoTitle": "Ulleungdo ↔ Dokdo passenger ferry",
        "dokdo": {
          "name": "Dokdo Cruise (from Sadong Port)",
          "tag": "Ulleung Cruise Queen Star 2 · about 4 h round trip · 30 min on Dokdo",
          "lead": "Dokdo can only be reached via Ulleungdo, on a same-day round-trip ship from Sadong, Jeodong or Dodong. Ulleung Cruise's Dokdo Cruise (Queen Star 2, 444 passengers) leaves Sadong at 06:40 (1st) and 14:45 (2nd) — times shift with season and ship scheduling; in December 2026 it runs at 08:00.",
          "season": "Season: usually around 15 March–15 November (each operator decides). As of December 2026 the Dokdo Cruise from Sadong is running; Sunrise (Jeodong) and Seaspovill (Dodong) sail according to their seasonal schedules.",
          "fare": "Adult ₩63,500 (terminal fee included, fuel surcharge extra) · Child ₩31,750 · Senior ₩51,100",
          "conditionsTitle": "Landing rules & notes",
          "conditions": [
            "No separate landing permit: buying the ticket lets the operator file the landing report for you. Landing is capped at 470 people at a time.",
            "Visitors may only walk the Dongdo wharf area (20–30 minutes); Seodo and the lighthouse stairs are off limits.",
            "In high waves the ship may not dock and the tour turns into a cruise around the island without landing.",
            "A physical photo ID — your passport for foreign visitors — is required to board. No ID, no boarding. No pets allowed.",
            "If you get seasick easily, bring medication and pick the morning sailing, when the sea is usually calmer.",
            "Book the morning trip on your first day at Ulleungdo, so you have another chance if the ship cannot dock.",
            "Foreign visitors book with the name, date of birth and passport number exactly as in the passport. KSA ferry booking (island.theksa.co.kr) is mainly in Korean — call the operator (1533-3370) or use a KTX-combined booking as well."
          ],
          "phone": "Ulleung Cruise 1533-3370",
          "link": "https://www.ulcruise.co.kr/www/ulleungdo/tourism/dokdo"
        },
        "bookTitle": "Ferry booking & notes",
        "bookLinks": {
          "ksa": "KSA ferry booking (former 'Gasigo Sip-eun Seom')",
          "jejudoferry": "Jeju ferries (Mokpo · Jindo)",
          "seaferry": "Seaworld High-speed Ferry",
          "ulcruise": "Ulleung Cruise",
          "daejeo": "Daejeo Ferry",
          "seaspovill": "Seaspovill",
          "busanport": "Busan Port Authority sailing info",
          "komsa": "KOMSA live sailing status"
        },
        "bookRows": [
          "KSA ferry booking — island.theksa.co.kr (formerly 'Gasigo Sip-eun Seom'; the old island.haewoon.co.kr now merges here) or the KSA Passenger Ferry Booking app. It searches and books about 100 island routes. Non-member booking needs phone verification and the English interface may be incomplete, so use the operator's phone line or terminal counter alongside it.",
          "Jeju (Mokpo·Wando·Jindo) — book with Seaworld High-speed Ferry (seaferry.co.kr; Jeju ferries at jejudoferry.co.kr). Wando·Yeosu·Nokdong·Samcheonpo routes via KSA or the operator.",
          "Ulleungdo·Dokdo — Daejeo Ferry (daezer.com), Ulleung Cruise (ulcruise.co.kr) and Seaspovill (seaspovill.co.kr) websites, phone or terminal counters. KTX-combined booking is available from Pohang Station.",
          "Carry your physical photo ID (passport for foreigners) with your ticket. Be at the terminal 30–60 minutes before departure to collect your ticket.",
          "The east coast (Ulleungdo·Dokdo) has frequent weather cancellations in winter. Check the operator and KOMSA live status (komsa.or.kr) the day before and on the morning of sailing, and leave a spare day after your return date.",
          "To bring a car to Jeju, book vehicle loading separately from your passenger ticket. Vehicle cut-off times differ by ship — arrive 1–1.5 hours before departure."
        ]
      },
      "search": {
        "button": "Search",
        "title": "Search the whole site",
        "placeholder": "Search airports, sights, stations, buses, ferries (e.g. Hongdae, Busan Station, Gyeongbokgung)",
        "hint": "Find airports, Seoul districts & sights, subway stations, KTX stations & lines, express buses, ferries and the arrival checklist in one place.",
        "results": "{n} results",
        "noResults": "Nothing matches \"{q}\". Try another keyword.",
        "prompt": "Type a keyword and results appear instantly.",
        "close": "Close",
        "openAria": "Open site search",
        "types": {
          "airport": "Airport",
          "section": "Guide",
          "hub": "Seoul district · sight",
          "subway": "Subway station",
          "rail": "Train",
          "bus": "Express bus",
          "ferry": "Ferry",
          "jeju": "Jeju",
          "checklist": "Checklist",
          "place": "Terminal map",
          "transit": "Transit card",
          "essential": "Essentials",
          "gmp": "Gimpo Airport"
        }
      },
      "sisters": {
        "kicker": "K-Trip Series",
        "aria": "K-Trip series guides",
        "title": "K-Trip Series",
        "sub": "More guides from the K-Trip family — each opens in a new tab.",
        "newWin": "Opens in a new tab",
        "visit": "Visit",
        "items": {
          "kculture": {
            "emoji": "🎬",
            "no": "K-Culture",
            "name": "K-POP & K-Drama Spots Guide",
            "short": "K-POP & Drama",
            "desc": "16 pilgrimage spots for K-POP and K-Drama fans — agency buildings, TV stations and filming sets, with real addresses, nearest stations, opening hours and map directions.",
            "cta": "Open the K-culture guide"
          },
          "camping": {
            "emoji": "🏕️",
            "no": "Outdoors",
            "name": "Korea Camping · Van Life · Fishing Map",
            "short": "Camping & Fishing",
            "desc": "45 camping, van-life, wild-camping and fishing spots across Korea, mapped by region with real photos — a Korean-language guide for domestic trips.",
            "cta": "Open the camping map"
          }
        }
      },
      "maintabs": {
        "aria": "Guide sections",
        "items": {
          "arrival": {
            "emoji": "✈️",
            "label": "Airport arrival",
            "sub": "Video · checklist · maps"
          },
          "seoul": {
            "emoji": "🏙️",
            "label": "Seoul · Jeju",
            "sub": "Places · areas · getting there"
          },
          "transit": {
            "emoji": "🚄",
            "label": "KTX · Bus · Ferry",
            "sub": "Trains · express buses · ships"
          },
          "metro": {
            "emoji": "🚇",
            "label": "Metro & tips",
            "sub": "Map · transit cards · essentials"
          },
          "sister": {
            "emoji": "🌐",
            "label": "More K-Guides",
            "sub": "K-Trip series"
          }
        },
        "emptyTitle": "This section isn't ready for Gimpo Airport yet",
        "emptyBody": "You can find it in the full Incheon (ICN) guide.",
        "emptyCta": "Open the Incheon guide"
      },
      "flow": {
        "badge": "3D guide",
        "airport": {
          "title": "From the plane to the train in 4 steps",
          "intro": "Arrival hall to the airport railroad and buses — four simple steps.",
          "alt": "3D airport flow — 1F arrival hall, currency exchange, SIM card, convenience store, restroom, escalator, B1 airport railroad and bus stop",
          "steps": [
            {
              "t": "Step out into the 1F arrival hall",
              "d": "After immigration and baggage claim, you're in the Arrivals hall (Arrival Gate 1F)."
            },
            {
              "t": "Cash, SIM, convenience store, restroom",
              "d": "Along the hall you'll find currency exchange, a SIM card counter, a convenience store and restrooms side by side."
            },
            {
              "t": "Take the escalator down to B1",
              "d": "The central escalator leads to the airport railroad and bus level. Buy tickets and transit cards at the machines on B1."
            },
            {
              "t": "Airport Railroad (AREX) or bus",
              "d": "Go through the gates for the AREX train, or walk out to the bus stop for limousine and city buses."
            }
          ],
          "note": "Same flow at Gimpo Airport — from the 1F arrival hall, the escalator goes down to Line 5, Line 9 and AREX Gimpo Airport Station."
        },
        "seoul": {
          "title": "Seoul Station in 3D — 2F concourse → 1F KTX → B1 subway",
          "alt": "3D guide of Seoul Station — 2F main concourse with ticket office, convenience store and restroom, 1F KTX platform, B1 subway lines 1 and 4 and AREX",
          "steps": [
            {
              "t": "Start in the 2F main concourse",
              "d": "When you arrive at Seoul Station, the main concourse on floor 2 (Main Concourse 2F) is your reference point."
            },
            {
              "t": "Tickets, convenience store, restroom on 2F",
              "d": "Buy your KTX ticket at the ticket office, stop by the convenience store or restroom, then take the escalator down."
            },
            {
              "t": "Ride the escalator down to the 1F KTX platform",
              "d": "On floor 1, check your train and car number on the platform, then board."
            },
            {
              "t": "To transfer, go down to B1 (Lines 1·4, AREX)",
              "d": "Take the escalator to the B1 subway level, pass the gates and transfer to Line 1, Line 4 or the Airport Railroad (AREX)."
            }
          ],
          "note": "Escalators link 2F, 1F and B1 directly — you don't need a ticket to change floors."
        },
        "busan": {
          "title": "Busan Station in 3D — KTX platform → 2F hall → Line 1 subway & city buses",
          "alt": "3D guide of Busan Station — KTX platform, 2F main hall with ticket counter, convenience store and restrooms, 1F subway Line 1 and city bus stop",
          "steps": [
            {
              "t": "Get off the KTX at the platform",
              "d": "Step out of the KTX at Busan Station and the escalator is right in front of you."
            },
            {
              "t": "Take the escalator up to the 2F main hall",
              "d": "On floor 2 (Main Hall 2F) you'll find the ticket counter, a convenience store, restrooms and seating."
            },
            {
              "t": "Do your errands on 2F, then head back down",
              "d": "Exchange tickets or visit the convenience store and restrooms, then take the escalator down to floor 1."
            },
            {
              "t": "1F: subway Line 1 or city bus",
              "d": "Follow the Subway Line 1 signs down, or walk out to the City Bus Stop in front of the station."
            }
          ],
          "note": "At Busan Station the KTX platforms are on 1F and the main hall is on 2F — the reverse of Seoul Station."
        }
      },
      "totop": "Back to top",
      "series": {
        "aria": "K-Trip series guides",
        "kicker": "K-Trip Series",
        "home": {
          "emoji": "✈️",
          "name": "Airport & Transit"
        }
      }
    },
    "ja": {
      "meta": {
        "title": "Kトリップガイド (K-Trip Guide) — 仁川空港・ソウルガイド"
      },
      "brandSub": "K-Trip Guide",
      "langAria": "言語",
      "airportLabel": "空港",
      "tabs": {
        "icn": {
          "city": "仁川",
          "full": "仁川国際空港",
          "chip": "仁川空港"
        },
        "gmp": {
          "city": "金浦",
          "full": "金浦国際空港",
          "chip": "金浦空港"
        },
        "cju": {
          "city": "済州",
          "full": "済州国際空港",
          "chip": "済州"
        }
      },
      "jump": {
        "aria": "このページ内",
        "items": [
          "動画",
          "チェックリスト",
          "ターミナルマップ",
          "ソウルへ",
          "ソウル主要エリア",
          "地下鉄路線図",
          "列車・高速バス",
          "船便",
          "交通カード",
          "お役立ち",
          "Kトリップ シリーズ"
        ]
      },
      "verifiedChip": "空港・鉄道の公式ページで確認 · 2026年12月",
      "hero": {
        "kicker": "仁川国際空港 · ICN",
        "h1a": "仁川空港に着いたら？",
        "h1b": "最初の5分をこれで解決。",
        "lead": "両替、SIM、T-money カード、ソウル行きの電車——T1・T2 のどこで何をするかを一目で。",
        "stats": [
          {
            "big": "43 / 51分",
            "label": "空港鉄道 直通列車でソウル駅まで — T1 / T2"
          },
          {
            "big": "₩13,000",
            "label": "直通列車 大人運賃"
          },
          {
            "big": "5ステップ",
            "label": "到着から乗車までのチェック"
          }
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
              "ウリ銀行 — 24時間、6・11番出口付近",
              "24時間ATM — 4・6・9・11番出口付近、地下1階の空港鉄道券売機の近くにも",
              "昼間（06:00〜22:00）：ハナ 4番出口付近 · KB 9番出口付近"
            ],
            "t2": [
              "ウリ銀行 — 24時間、7番出口付近",
              "24時間ATM — 3・7番出口付近、地下1階東側のウリ銀行内にも",
              "昼間（06:00〜22:00）：KB 1〜2番出口の間 · ハナ 4番出口付近 · ハナ 10番出口付近"
            ]
          },
          {
            "id": "sim",
            "no": "2",
            "title": "ネットにつなぐ — SIM・eSIM",
            "lead": "通信キャリアのブースは1階。パスポートを用意して。",
            "t1": [
              "Aロビー付近 — KT · SKT · LG U+（06:00〜22:00）",
              "Fロビー付近 — KT · SKT · LG U+（24時間）"
            ],
            "t2": [
              "4番出口付近 — KT（24時間）· LG U+（24時間）",
              "7番出口付近 — SKT（24時間）· LG U+（06:00〜22:00）"
            ],
            "aff": "esim"
          },
          {
            "id": "tmoney",
            "no": "3",
            "title": "T-money カードを買う — 24時間コンビニ",
            "lead": "カード代は約3,000〜5,000ウォン、チャージは別（ほぼ現金）。",
            "t1": [
              "CU — B・Eロビー付近、2・13番出口付近（すべて24時間）"
            ],
            "t2": [
              "GS25 — Aロビー付近（24時間）",
              "CU — 10番出口付近・1階中央・地下1階交通センター（すべて24時間）"
            ],
            "tip": "現金がない？地下1階の空港鉄道駅の自販機で、チャージ済み T-money カードが 15,000 ウォン（カード 5,000＋チャージ 10,000）。現金またはクレジットカードで買えます。",
            "warn": "気候同行カード（短期券）は仁川空港では販売・チャージできません。まずは T-money を。"
          },
          {
            "id": "luggage",
            "no": "4",
            "title": "荷物を預ける",
            "lead": "荷物預かりは3階（出発階）または1番ゲート付近。",
            "t1": [
              "ジムキャリー — 3階 B チェックインカウンター付近（07:00〜21:00）",
              "ジムキャリー — 3階 N チェックインカウンター付近（24時間）"
            ],
            "t2": [
              "ハジン宅配（Hanjin Express）— 1階 1番ゲート付近・西端（07:00〜21:00）",
              "荷物預かり — 1階 10番出口付近（07:00〜21:00）",
              "ハジン宅配（Hanjin Express）— 3階 1番ゲート付近・西端（24時間）"
            ]
          },
          {
            "id": "transit",
            "no": "5",
            "title": "電車・バスへ — 地下1階 交通センター",
            "lead": "空港鉄道は両ターミナルとも地下1階から。",
            "t1": [
              "空港鉄道 直通・一般列車 — 地下1階 交通センター",
              "空港バス — 1階 バス乗り場 3〜13 · 1階に券売所と24時間券売機"
            ],
            "t2": [
              "空港鉄道 直通・一般列車 — 地下1階 交通センター",
              "空港バス — 地下1階 バスターミナル 6〜44番のりば · 有人窓口 04:00〜24:00、24時間券売機は地下1階"
            ]
          }
        ],
        "affLabel": "Klook で韓国 eSIM を見る"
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
        "floorStrip": {
          "t1": "地下1階：空港鉄道 · 1階屋外：空港バス乗り場 3〜13 · 3階：チェックイン・荷物預かり",
          "t2": "地下1階：空港鉄道 · 空港バス乗り場 6〜44 · CU（中央）· 3階：チェックイン・荷物預かり"
        },
        "places": {
          "t1": [
            {
              "id": "t1-ex-woori",
              "cat": "exchange",
              "floor": "1F",
              "time": "24時間",
              "name": "ウリ銀行",
              "where": "6・11番出口付近"
            },
            {
              "id": "t1-ex-hana",
              "cat": "exchange",
              "floor": "1F",
              "time": "06:00–22:00",
              "name": "ハナ銀行",
              "where": "4番出口付近 · Eロビー手荷物受取所内にも"
            },
            {
              "id": "t1-ex-kb",
              "cat": "exchange",
              "floor": "1F",
              "time": "06:00–22:00",
              "name": "KB国民銀行",
              "where": "9番出口付近"
            },
            {
              "id": "t1-ex-kb-duty",
              "cat": "exchange",
              "floor": "1F",
              "time": "24時間",
              "name": "KB国民銀行（免税エリア）",
              "where": "Bロビー付近の免税エリア"
            },
            {
              "id": "t1-atm-public",
              "cat": "atm",
              "floor": "1F",
              "time": "24時間",
              "name": "公共ATM",
              "where": "4・6・9・11番出口付近"
            },
            {
              "id": "t1-atm-b1",
              "cat": "atm",
              "floor": "B1",
              "time": "24時間",
              "name": "公共ATM",
              "where": "空港鉄道 一般列車券売機の近く"
            },
            {
              "id": "t1-sim-a",
              "cat": "sim",
              "floor": "1F",
              "time": "06:00–22:00",
              "name": "KT · SKT · LG U+",
              "where": "Aロビー付近"
            },
            {
              "id": "t1-sim-f",
              "cat": "sim",
              "floor": "1F",
              "time": "24時間",
              "name": "KT · SKT · LG U+",
              "where": "Fロビー付近"
            },
            {
              "id": "t1-cv-b",
              "cat": "convenience",
              "floor": "1F",
              "time": "24時間",
              "name": "CU",
              "where": "Bロビー付近"
            },
            {
              "id": "t1-cv-e",
              "cat": "convenience",
              "floor": "1F",
              "time": "24時間",
              "name": "CU",
              "where": "Eロビー付近"
            },
            {
              "id": "t1-cv-2",
              "cat": "convenience",
              "floor": "1F",
              "time": "24時間",
              "name": "CU",
              "where": "2番出口付近"
            },
            {
              "id": "t1-cv-13",
              "cat": "convenience",
              "floor": "1F",
              "time": "24時間",
              "name": "CU",
              "where": "13番出口付近"
            },
            {
              "id": "t1-lug-b",
              "cat": "luggage",
              "floor": "3F",
              "time": "07:00–21:00",
              "name": "ジムキャリー（荷物預かり）",
              "where": "B チェックインカウンター付近"
            },
            {
              "id": "t1-lug-n",
              "cat": "luggage",
              "floor": "3F",
              "time": "24時間",
              "name": "ジムキャリー（荷物預かり）",
              "where": "N チェックインカウンター付近"
            },
            {
              "id": "t1-wc-1f",
              "cat": "restroom",
              "floor": "1F",
              "time": "",
              "name": "トイレ",
              "where": "各到着ロビー（A〜F）付近"
            },
            {
              "id": "t1-wc-b1",
              "cat": "restroom",
              "floor": "B1",
              "time": "",
              "name": "トイレ",
              "where": "地下1階 交通センター"
            },
            {
              "id": "t1-info-5",
              "cat": "info",
              "floor": "1F",
              "time": "24時間",
              "name": "案内カウンター",
              "where": "5番出口付近"
            },
            {
              "id": "t1-info-10",
              "cat": "info",
              "floor": "1F",
              "time": "24時間",
              "name": "案内カウンター",
              "where": "10番出口付近"
            },
            {
              "id": "t1-businfo",
              "cat": "info",
              "floor": "1F",
              "time": "06:00–22:00 · 24時間",
              "name": "空港バス案内",
              "where": "11番出口（06:00〜22:00）· 9番出口（24時間）"
            },
            {
              "id": "t1-arex",
              "cat": "transit",
              "floor": "B1",
              "time": "",
              "name": "空港鉄道（AREX）直通・一般列車",
              "where": "地下1階 交通センター"
            },
            {
              "id": "t1-bus",
              "cat": "transit",
              "floor": "1F",
              "time": "",
              "name": "空港バス",
              "where": "1階 バス乗り場 3〜13 · 1階に券売所と24時間券売機"
            }
          ],
          "t2": [
            {
              "id": "t2-ex-woori",
              "cat": "exchange",
              "floor": "1F",
              "time": "24時間",
              "name": "ウリ銀行",
              "where": "7番出口付近"
            },
            {
              "id": "t2-ex-kb",
              "cat": "exchange",
              "floor": "1F",
              "time": "06:00–22:00",
              "name": "KB国民銀行",
              "where": "1・2番出口の間"
            },
            {
              "id": "t2-ex-hana4",
              "cat": "exchange",
              "floor": "1F",
              "time": "06:00–22:00",
              "name": "ハナ銀行",
              "where": "4番出口付近"
            },
            {
              "id": "t2-ex-hana10",
              "cat": "exchange",
              "floor": "1F",
              "time": "06:00–22:00",
              "name": "ハナ銀行",
              "where": "10番出口付近"
            },
            {
              "id": "t2-atm-37",
              "cat": "atm",
              "floor": "1F",
              "time": "24時間",
              "name": "公共ATM",
              "where": "3・7番出口付近"
            },
            {
              "id": "t2-atm-b1",
              "cat": "atm",
              "floor": "B1",
              "time": "24時間",
              "name": "公共ATM",
              "where": "地下1階 東側 ウリ銀行支店内"
            },
            {
              "id": "t2-sim-4",
              "cat": "sim",
              "floor": "1F",
              "time": "24時間",
              "name": "KT · LG U+",
              "where": "4番出口付近"
            },
            {
              "id": "t2-sim-7",
              "cat": "sim",
              "floor": "1F",
              "time": "24時間 · LG U+ 06:00–22:00",
              "name": "SKT · LG U+",
              "where": "7番出口付近"
            },
            {
              "id": "t2-cv-a",
              "cat": "convenience",
              "floor": "1F",
              "time": "24時間",
              "name": "GS25",
              "where": "Aロビー付近"
            },
            {
              "id": "t2-cv-10",
              "cat": "convenience",
              "floor": "1F",
              "time": "24時間",
              "name": "CU",
              "where": "10番出口付近"
            },
            {
              "id": "t2-cv-center",
              "cat": "convenience",
              "floor": "1F",
              "time": "24時間",
              "name": "CU",
              "where": "1階中央"
            },
            {
              "id": "t2-cv-b1",
              "cat": "convenience",
              "floor": "B1",
              "time": "24時間",
              "name": "CU",
              "where": "地下1階 交通センター（中央）"
            },
            {
              "id": "t2-lug-g1-1f",
              "cat": "luggage",
              "floor": "1F",
              "time": "07:00–21:00",
              "name": "ハジン宅配（荷物預かり）",
              "where": "1番ゲート付近（西端）"
            },
            {
              "id": "t2-lug-10",
              "cat": "luggage",
              "floor": "1F",
              "time": "07:00–21:00",
              "name": "荷物預かり",
              "where": "10番出口付近"
            },
            {
              "id": "t2-lug-g1-3f",
              "cat": "luggage",
              "floor": "3F",
              "time": "24時間",
              "name": "ハジン宅配（荷物預かり）",
              "where": "1番ゲート付近（西端）"
            },
            {
              "id": "t2-wc-1f",
              "cat": "restroom",
              "floor": "1F",
              "time": "",
              "name": "トイレ",
              "where": "1階 到着エリア"
            },
            {
              "id": "t2-wc-b1",
              "cat": "restroom",
              "floor": "B1",
              "time": "24時間",
              "name": "トイレ",
              "where": "地下1階 交通センター"
            },
            {
              "id": "t2-info",
              "cat": "info",
              "floor": "1F",
              "time": "",
              "name": "案内カウンター（2か所）",
              "where": "1階 到着ロビー"
            },
            {
              "id": "t2-arex",
              "cat": "transit",
              "floor": "B1",
              "time": "",
              "name": "空港鉄道（AREX）直通・一般列車",
              "where": "地下1階 交通センター"
            },
            {
              "id": "t2-bus",
              "cat": "transit",
              "floor": "B1",
              "time": "",
              "name": "空港バスターミナル",
              "where": "地下1階 6〜44番のりば · 有人窓口 04:00〜24:00 · 24時間券売機"
            }
          ]
        }
      },
      "seoul": {
        "title": "ソウルへ — 空港鉄道 vs リムジンバス",
        "sub": "仁川からソウルへの3つの方法。滞在場所と荷物の量で選びましょう。",
        "cols": [
          "AREX 直通列車",
          "AREX 一般列車",
          "空港リムジンバス"
        ],
        "colTags": [
          "最速",
          "最安",
          "ホテル近くに停車"
        ],
        "rowLabels": [
          "ソウル駅まで",
          "大人運賃",
          "座席・切符",
          "停車駅",
          "乗り場",
          "始発・終電",
          "運行間隔",
          "おすすめ"
        ],
        "rows": [
          [
            "T1 43分 · T2 51分",
            "T1 59分 · T2 66分（列車により+2〜6分）",
            "道路状況による — 利用路線を確認"
          ],
          [
            "₩13,000（子ども ₩9,500）",
            "T-money で T1 ₩4,750 · T2 ₩5,350（1回券は+₩100、₩500 の保証金は降車駅で返金）",
            "₩17,000〜18,000（路線により異なる）"
          ],
          [
            "指定席。専用切符が必要 — T-money 不可",
            "自由席。T-money をタッチ",
            "窓口・券売機で切符を購入。T-money での直接乗車はできません"
          ],
          [
            "無停車",
            "金浦空港 · マゴンナル · DMC · 弘大入口 · 孔徳 · ソウル駅",
            "ホテル近くの停留所 — 下の路線一覧を確認"
          ],
          [
            "地下1階 交通センター — 直通列車案内センター",
            "地下1階 交通センター — 一般列車改札",
            "T1：1階 バス乗り場 3〜13 · T2：地下1階 バス乗り場 6〜44"
          ],
          [
            "空港発：始発 T2 05:16 · T1 05:24 ／ 終電 T2 22:40 · T1 22:48",
            "駅・曜日ごとの時刻表を確認",
            "路線による — airport.kr バス検索で確認"
          ],
          [
            "1日56本 · 11:00〜18:00 は平均約35分間隔",
            "直通列車より本数が多い",
            "路線による"
          ],
          [
            "ソウル駅まで最速。荷物が多い人に",
            "最安。弘大・孔徳に便利（弘大で降車）",
            "ホテルの近くに停留所があるとき"
          ]
        ],
        "quickTitle": "早見表",
        "quick": [
          "ソウル駅まで安く行くなら → 一般列車（T1 から ₩4,750）",
          "最速・座席確約なら → 直通列車（T1 から43分）",
          "弘大・孔徳に泊まるなら → 一般列車でそのまま降車",
          "ホテルの近くにリムジン停留所があれば → 下の路線を見る"
        ],
        "routesTitle": "空港リムジンの路線・乗り場",
        "routeCols": [
          "目的地",
          "路線",
          "T1乗り場",
          "T2乗り場",
          "大人"
        ],
        "routeNote": "T1 の乗り場番号はバスのりばの番号で、出口番号ではありません。運行会社と airport.kr の路線ページ（2026年12月）に基づく情報です。当日は airport.kr → バス検索で再確認してください。",
        "routes": [
          {
            "dest": "明洞",
            "no": "6015",
            "t1": "5 (5B-2)",
            "t2": "28",
            "fare": "₩17,000",
            "via": "明洞駅終点 · 忠正路・孔徳・麻浦経由"
          },
          {
            "dest": "江南・COEX・三成駅",
            "no": "6703",
            "t1": "3 (3B)",
            "t2": "19",
            "fare": "₩18,000",
            "via": "新論峴・ボネサ・三成駅・駅三・論峴経由"
          },
          {
            "dest": "駅三・江南駅・高速ターミナル",
            "no": "6020",
            "t1": "4 (4A/4B)",
            "t2": "16",
            "fare": "₩17,000",
            "via": "駅三駅終点 · 江南・教大・高速ターミナル経由"
          },
          {
            "dest": "蚕室駅",
            "no": "6200",
            "t1": "4 (4A/4B)",
            "t2": "14",
            "fare": "₩17,000",
            "via": "蚕室駅終点 · 千戸・江東区庁経由"
          },
          {
            "dest": "三成駅（都心空港）",
            "no": "6103",
            "t1": "7",
            "t2": "21",
            "fare": "₩18,000",
            "via": "三成駅・COEX（都心空港）へ直行"
          },
          {
            "dest": "往十里駅",
            "no": "6010",
            "t1": "5",
            "t2": "32",
            "fare": "₩17,000",
            "via": "漢南・東部二村経由"
          },
          {
            "dest": "清凉里駅",
            "no": "6002",
            "t1": "6",
            "t2": "30",
            "fare": "₩17,000",
            "via": "東大門・鍾路・新村・合井経由"
          },
          {
            "dest": "新道林・木洞",
            "no": "6018",
            "t1": "5",
            "t2": "32",
            "fare": "₩17,000",
            "via": "梧木橋・木洞経由"
          }
        ]
      },
      "transit": {
        "title": "T-money vs 気候同行カード",
        "sub": "空港で買うべき交通カードと、ここでは買えないカード。",
        "cols": [
          "T-money",
          "気候同行カード（短期券）"
        ],
        "colTags": [
          "空港で買える",
          "ソウル市内のみ"
        ],
        "rowLabels": [
          "種類",
          "料金",
          "仁川空港で買える？",
          "空港で空港鉄道に乗れる？",
          "使える範囲",
          "海外からの支払い",
          "利用開始日",
          "おすすめ"
        ],
        "rows": [
          [
            "プリペイド式 — 乗るたびに運賃を差し引く",
            "ソウルの地下鉄・市内バスが1〜7日間乗り放題"
          ],
          [
            "カード約 ₩3,000〜5,000 ＋ チャージ",
            "カード ₩3,000 ＋ 1日 ₩5,000 · 2日 ₩8,000 · 3日 ₩10,000 · 5日 ₩15,000 · 7日 ₩20,000"
          ],
          [
            "24時間の CU・GS25 で販売。地下1階の空港鉄道駅の自販機でチャージ済みカード ₩15,000（カード ₩5,000＋チャージ ₩10,000）— 現金・クレジットカード可",
            "仁川空港では販売もチャージもできません。ソウル交通公社 1〜8号線の駅の券売機、またはソウル市内のコンビニで購入。"
          ],
          [
            "乗れる — 一般列車（直通列車は専用切符が必要）",
            "乗れない — 空港からは乗車できません。ソウルから空港へ向かって T1・T2 で降りる形のみ。直通列車・リムジンバス・広域バスは対象外。"
          ],
          [
            "全国の地下鉄・バス・タクシー・コンビニ",
            "ソウルの地下鉄とソウル市の市内・マウルバスのみ。新盆唐線・GTX・ソウル以外の地下鉄・空港/広域バスは対象外。"
          ],
          [
            "チャージはほぼ現金。空港のチャージ済みカードはクレジットカード可",
            "2026年3月から 1〜8号線の券売機で海外発行の Visa/Master が利用可（手数料約3.7%）。Android 12以上はモバイルカード、iPhone は実物カードのみ。"
          ],
          [
            "チャージした瞬間から",
            "チャージした日が1日目 — 事前チャージ不可"
          ],
          [
            "ソウルに1〜2日、または空港バス・タクシーを使う",
            "ソウルに3日以上、1日2回以上乗る"
          ]
        ],
        "warn": "仁川空港では気候同行カードの購入・チャージができず、空港鉄道にも乗れません。まずは T-money を。",
        "buyTitle": "空港での T-money 購入場所",
        "buyRows": [
          "24時間の CU・GS25 — T1：B・Eロビー、2・13番出口 · T2：Aロビー、10番出口、1階中央、地下1階中央",
          "地下1階 空港鉄道駅の自販機 — チャージ済みカード ₩15,000（カード ₩5,000＋チャージ ₩10,000）· 現金・クレジットカード可"
        ],
        "breakTitle": "地下鉄基本運賃 ₩1,550 での損益分岐",
        "breakRows": [
          "1日 ₩5,000 ≈ 3.2回",
          "3日 ₩10,000 ≈ 6.5回（1日約2.2回）",
          "5日 ₩15,000 ≈ 9.7回（1日約1.9回）",
          "7日 ₩20,000 ≈ 12.9回（1日約1.8回）"
        ],
        "breakNote": "カード代（₩3,000）は含みません。ソウル地下鉄の基本運賃は約 ₩1,550（2026年）。",
        "rule": "目安：ソウル1〜2日、または空港バス・タクシー利用なら T-money。3日以上・1日2回以上乗るなら気候同行カード。"
      },
      "cards": {
        "title": "旅の準備（お役立ち）",
        "sub": "着く前に予約しておくと便利なもの。",
        "badge": "Klook 提携リンク",
        "items": [
          {
            "tag": "eSIM",
            "title": "韓国 eSIM — 着陸した瞬間にオンライン",
            "text": "出国前にインストールして、着陸したらオンにするだけ。通信キャリアのブースに並ばずに済みます。",
            "cta": "eSIM プランを見る",
            "key": "esim"
          },
          {
            "tag": "AREX",
            "title": "AREX 直通列車チケット — ソウル駅まで43分",
            "text": "指定席・無停車。専用切符が必要です（T-money 不可）。早朝の列車は事前予約がおすすめ。",
            "cta": "直通列車を予約",
            "key": "arex"
          },
          {
            "tag": "テーマパーク",
            "title": "ロッテワールド アドベンチャー入場券 — 蚕室の屋内テーマパーク",
            "text": "1デーパス・After4 総合利用券を Klook で事前に。2・8号線 蚕室駅4番出口の地下通路から直結。",
            "cta": "ロッテワールド入場券を見る",
            "key": "lotteworld"
          },
          {
            "tag": "展望台",
            "title": "ロッテワールドタワー ソウルスカイ展望台 — 117〜123階",
            "text": "高さ555mのロッテワールドタワーからソウルを360度一望。蚕室駅1・2番出口、ロッテワールドモール地下1階が入口。",
            "cta": "ソウルスカイ入場券を見る",
            "key": "seoulsky"
          }
        ],
        "disclosure": "このページには提携リンクが含まれています。リンクから予約すると、お客様の追加負担なしに当サイトが所定の手数料を受け取る場合があります。"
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
              [
                "地下鉄・空港鉄道",
                "国内線1階の西側エスカレーターで地下へ。金浦空港駅 — 5号線・9号線・AREX（金浦ゴールドライン・西海線も）"
              ],
              [
                "金浦空港からの AREX 一般列車運賃（大人・交通カード）",
                "ソウル駅 ₩1,750 · 孔徳 ₩1,750 · 弘大入口 ₩1,650 · DMC ₩1,650 · マゴンナル ₩1,550"
              ],
              [
                "直通列車",
                "AREX 直通列車は金浦空港に停まりません。"
              ],
              [
                "5号線",
                "汝矣島 · 光化門 · 鍾路3街 · 東大門歴史文化公園 · オリンピック公園"
              ],
              [
                "9号線",
                "堂山 · 汝矣島 · 高速ターミナル · 新論峴 · 総合運動場 · オリンピック公園"
              ]
            ]
          },
          {
            "title": "ターミナル間の移動",
            "rows": [
              [
                "無料シャトルバス",
                "国内線と国際線は別の建物です。旅客＋貨物 06:00〜23:00 · 旅客専用 08:00〜23:00。"
              ],
              [
                "間隔",
                "旅客専用 12〜15分間隔 · 旅客＋貨物 07:00〜20:00 は 15〜20分間隔（それ以外は25分）。"
              ],
              [
                "乗り場",
                "国際線1階：1番ゲートを出て右 → 5番のりば · 国内線1階：4番ゲートを出て左 → 8番のりば"
              ]
            ]
          },
          {
            "title": "バス・タクシー",
            "rows": [
              [
                "市外バス",
                "11-1 · 11-2 · 11-3 · 11-4 — 国内線1階 西側、1番ゲート付近"
              ],
              [
                "市内バス",
                "国内線1階 東側 2〜6番のりば（終点・ソウル行き）· 西側 9〜10番のりば（一山・仁川行き）"
              ],
              [
                "リムジン",
                "横断歩道を渡った向かい側、12〜15番のりば"
              ],
              [
                "タクシー",
                "国内線 6・8番ゲート → 横断歩道を渡ってタクシー乗り場へ"
              ]
            ]
          },
          {
            "title": "仁川（ICN）↔ 金浦（GMP）",
            "rows": [
              [
                "AREX 一般列車",
                "T1 → 金浦空港 ₩4,350 · T2 → 金浦空港 ₩4,950（大人・交通カード）。所要時間は公式ページに記載なし — 当日確認してください。"
              ],
              [
                "直通列車",
                "金浦空港には停まりません。"
              ]
            ]
          }
        ],
        "soonTitle": "完全版ガイドで追加予定",
        "soonList": [
          "金浦の5分チェックリスト",
          "ターミナルマップ・バス乗り場マップ",
          "リムジン路線・運賃",
          "ICN ↔ GMP 乗り継ぎガイド"
        ]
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
              "出てすぐ目の前が市内・市外バスのりば。",
              "深夜バス 3001 · 3003 · 3004 も 2・5番ゲート前に停車（3003 は平日のみ）。",
              "2番ゲート前から市内観光バス 1111 — 1日券 ₩12,000 · 1回 ₩5,000 · 月曜は運休。"
            ]
          },
          {
            "gate": "3",
            "title": "タクシー・レンタカー送迎",
            "rows": [
              "目の前の横断歩道を渡るとタクシー乗り場。",
              "レンタカー送迎：3番または5番ゲート → 横断歩道 → 「レンタカーハウスへ」の表示に従い、予約会社の乗り場番号を確認。"
            ]
          },
          {
            "gate": "4",
            "title": "急行バス 800 · 800-1 · 801",
            "rows": [
              "4番ゲート前 ⑤ 急行バス（平和路）のりば → 西帰浦バスターミナルなど。",
              "運賃 ₩1,300〜5,000 · 800番は 06:50〜20:15、40〜80分間隔。"
            ]
          },
          {
            "gate": "5",
            "title": "リムジン 600 · 601・レンタカー送迎",
            "rows": [
              "ゲートを出て右へ10m → リムジンのりば。",
              "600 → 西帰浦 KAL ホテル · 50分間隔 — 運賃 ₩1,300〜5,500。",
              "601 → 済州国際コンベンションセンター（ICC）· 20〜60分間隔 — 運賃 ₩1,300〜5,500。",
              "レンタカー送迎も 3・5番ゲートから出ます。"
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
          "会社別レンタカー送迎のりば（予約会社に確認）",
          "済州空港で交通カードを買える・チャージできる場所",
          "荷物預かりの料金",
          "リムジン 600 · 601 の始発・終電",
          "国際線1階と国内線1階の徒歩動線"
        ],
        "soonTitle": "完全版ガイドで追加予定",
        "soonList": [
          "済州の5分チェックリスト",
          "荷物預かりの料金と詳しい場所",
          "リムジン 600 · 601 の時刻表",
          "会社別レンタカー送迎のりば",
          "済州空港での交通カード購入・チャージ"
        ]
      },
      "footer": {
        "verified": "空港・AREX・ソウル交通公社の公式ページで確認（2026年12月）。営業時間・運賃・乗り場は変わる場合があります。当日は現地の表示をご確認ください。",
        "sourcesTitle": "公式ソース",
        "disclosure": "このページには提携リンクが含まれています。リンクから予約すると、お客様の追加負担なしに当サイトが所定の手数料を受け取る場合があります。",
        "preview": "プレビュー版 · 2026年12月 · Kトリップガイド (K-Trip Guide)"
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
        "nextList": [
          "国籍別の金浦（GMP）・済州（CJU）空港動画",
          "ドイツ語・イタリア語・ロシア語版",
          "新しいソウル主要エリアを、確認でき次第追加"
        ],
        "playerNote": "ショート動画のスライド版 — 全10シーン＋元のナレーション。時間チップでその場面へ飛べます。",
        "playAria": "ナレーションを再生",
        "pauseAria": "ナレーションを一時停止",
        "sceneOf": "{total} シーン中 {n} 番目"
      },
      "hubs": {
        "title": "ソウル主要エリア・名所への行き方 — 明洞・梨泰院・鍾路・ソウル駅・水西駅・景福宮・63ビル・ロッテワールドタワー・ロッテワールド・南山タワー・漢江公園",
        "sub": "仁川空港（ICN）から。公式サイト・公共案内で確認した路線と運営情報だけを載せ、確認中の項目はそのまま表示しています。",
        "tabLabel": "ソウル主要エリア",
        "fromLabel": "ICN発",
        "soonTitle": "確認中・追記予定",
        "sourceNote": "路線・運賃・時間は airport.kr・AREX・ソウル交通公社・各バス会社、名所の運営情報は国家遺産庁・ポンピドゥーセンター ハンファ・63スカイピクニック・ロッテワールド・Nソウルタワー・ソウル市未来漢江本部の公式案内（2026年12月）で確認。当日は現地の案内を再確認してください。",
        "items": {
          "myeongdong": {
            "name": "明洞",
            "tag": "リムジン6015 · AREX＋4号線",
            "lead": "リムジン6015は明洞駅が終点。電車ならAREXでソウル駅へ出て4号線に乗り換えます。",
            "routes": [
              {
                "label": "空港リムジン6015",
                "time": "所要時間は交通状況により変動 — 路線で確認",
                "fare": "₩17,000",
                "where": "T1: 1階 5番のりば（5B-2）· T2: 地下1階 28番のりば",
                "note": "明洞駅終点 · 忠正路・孔徳・麻浦経由 · 券売所か券売機で切符を購入（T-moneyタッチ不可）。"
              },
              {
                "label": "AREX＋4号線",
                "time": "AREXでソウル駅 → 4号線で明洞",
                "fare": "一般列車 T1 ₩4,750 · T2 ₩5,350 · 直通 ₩13,000",
                "where": "AREX：地下1階 交通センター → ソウル駅",
                "note": "ソウル駅で降りて4号線（明洞方面）に乗り換え。"
              }
            ],
            "pending": [
              "6015番の始発・終電時刻と停留所の位置 — 確認中"
            ]
          },
          "itaewon": {
            "name": "梨泰院",
            "tag": "AREX＋6号線 · リムジン6702",
            "lead": "直行リムジン6030は運休中。AREX一般列車で孔徳へ出て6号線に乗り換えるか、リムジン6702で梨泰院2洞の停留所へ向かいます。",
            "notice": "リムジン6030（漢南洞・梨泰院・龍山）は運休中 — 運行会社が2027年3月3日まで運休延長を告知しています（2026年8月27日付）。待っても来ないので注意。",
            "routes": [
              {
                "label": "AREX一般列車＋6号線",
                "time": "AREXで孔徳 → 6号線で梨泰院",
                "fare": "T-money利用で T1 ₩4,750 · T2 ₩5,350",
                "where": "地下1階 交通センター — 一般列車改札",
                "note": "一般列車のみ：直通列車はソウル駅まで無停車。孔徳駅は5・6号線が乗り換え可能 — 6号線（梨泰院方面）に乗り換え。"
              },
              {
                "label": "空港リムジン6702（南山／東大門）",
                "time": "空港発 T1 06:05〜23:05 · T2 05:45〜22:45 · 35〜45分間隔",
                "fare": "₩18,000（子ども ₩12,000）",
                "where": "T1: 1階 3B · T2: 地下1階 18番のりば",
                "note": "K空港リムジン。空港→市内の停車地に「梨泰院2洞住民センター」「南山（グランドハイアットソウルホテル）」あり — 梨泰院駅から坂を上った場所。のりば番号は airport.kr バス情報（2026年12月）基準 — 当日は現地表示を確認。"
              }
            ],
            "pending": [
              "6702の停留所から梨泰院駅までの道順 — 追記予定"
            ]
          },
          "jongno": {
            "name": "鍾路",
            "tag": "リムジン6002 · AREX＋1号線",
            "lead": "リムジン6002は鍾路を通って清凉里駅へ。電車ならAREXでソウル駅へ出て1号線に乗り換えます。",
            "routes": [
              {
                "label": "空港リムジン6002",
                "time": "",
                "fare": "₩17,000",
                "where": "T1: 1階 6番のりば · T2: 地下1階 30番のりば",
                "note": "清凉里駅行き · 東大門・鍾路・新村・合井経由 · 券売所か券売機で切符を購入。のりば番号・運賃は airport.kr 路線ページ（2026年12月）基準 — 当日再確認。"
              },
              {
                "label": "AREX＋1号線",
                "time": "AREXでソウル駅 → 1号線で鐘閣・鍾路3街方面",
                "fare": "一般列車 T1 ₩4,750 · T2 ₩5,350 · 直通 ₩13,000",
                "where": "AREX：地下1階 交通センター → ソウル駅",
                "note": "ソウル駅で降りて1号線に乗り換え。"
              }
            ],
            "pending": [
              "鍾路エリアの6002番の停留所名 — 追記予定"
            ]
          },
          "seoul": {
            "name": "ソウル駅",
            "tag": "AREX終点 · 1・4号線 · KTX",
            "lead": "空港鉄道はソウル駅が終点。都心へ最も速く確実なルートです。ここから1・4号線とKTXに乗り換えられます。",
            "routes": [
              {
                "label": "AREX 直通列車",
                "time": "T1 43分 · T2 51分",
                "fare": "₩13,000（子ども ₩9,500）",
                "where": "地下1階 交通センター — 直通列車案内センター",
                "note": "指定席 · 別途乗車券（T-money不可）· 空港発 始発 T2 05:16 / T1 05:24、終電 T2 22:40 / T1 22:48 · 1日56本、11:00〜18:00は平均約35分間隔。"
              },
              {
                "label": "AREX 一般列車",
                "time": "T1 59分 · T2 66分（一部列車は+2〜6分）",
                "fare": "T-money利用で T1 ₩4,750 · T2 ₩5,350",
                "where": "地下1階 交通センター — 一般列車改札",
                "note": "最安 · 金浦空港・麻谷ナル・デジタルメディアシティ・弘大入口・孔徳・ソウル駅に停車 · 1回券は+₩100、₩500の保証金は降車駅で返金。"
              },
              {
                "label": "ソウル駅での乗り換え",
                "time": "",
                "fare": "",
                "where": "1号線 · 4号線 · KTX · 京義線",
                "note": "市庁・明洞・東大門方面へはここで1号線か4号線に乗り換え。"
              }
            ],
            "pending": [
              "終電後のタクシー・深夜の移動手段 — 追記予定"
            ]
          },
          "suseo": {
            "name": "水西駅",
            "tag": "SRT · 3号線 · 水仁盆唐線",
            "lead": "水西は江南のSRT高速鉄道ターミナル駅。仁川空港からはリムジン6300、またはAREXと地下鉄を乗り継ぎます。",
            "routes": [
              {
                "label": "空港リムジン6300",
                "time": "空港発 始発 05:50 · 終電 23:07 · 1日42本、15〜60分間隔",
                "fare": "₩17,000（子ども ₩11,000）",
                "where": "T1: 1階 4A〜4B · T2: 地下1階 14〜16番のりば",
                "note": "ソウル空港リムジン（江一リバーパーク10団地・渼沙江辺行き）· 水西駅（現代ベンチャービル）に停車 · 券売所か券売機で切符を購入。"
              },
              {
                "label": "AREX＋3号線",
                "time": "AREXでソウル駅 → 4号線で忠武路 → 3号線で水西",
                "fare": "T-money利用で T1 ₩4,750 · T2 ₩5,350",
                "where": "AREX：地下1階 交通センター → ソウル駅",
                "note": "SRT・3号線・水仁盆唐線は水西駅でつながっています（SR公式）。地下鉄の所要時間と運賃 — 確認中。"
              }
            ],
            "pending": [
              "6300番の停留所とSRT・地下鉄入口の道順 — 追記予定",
              "仁川発の地下鉄のみの所要時間・運賃 — 確認中"
            ]
          },
          "gyeongbokgung": {
            "name": "景福宮",
            "tag": "3号線 景福宮駅5番出口 · リムジン6011 · 火曜休宮",
            "lead": "朝鮮王朝の正宮。3号線景福宮駅5番出口から徒歩2分です。冬期（11〜2月）は09:00〜17:00、入場締切16:00で、毎週火曜日は休宮です。",
            "notice": "毎週火曜日は休宮日です（火曜が祝日・振替休日に当たる場合はその日は開宮し、次の平日が休宮日になります）。",
            "routes": [
              {
                "label": "空港リムジン6011",
                "time": "空港発 T1 05:44〜23:14 · T2 05:24〜22:54 · 20〜30分間隔 · 空港から約65〜80分",
                "fare": "大人 ₩17,000 · 子ども ₩12,000",
                "where": "T1: 1階 5B-3 · T2: 地下1階 31番のりば",
                "note": "空港リムジン。「景福宮駅」（7番出口側）停留所で下車 → 協生門の窓口まで徒歩約10分（約620m）。"
              },
              {
                "label": "AREX＋3号線",
                "time": "AREXでソウル駅 → 4号線で忠武路 → 3号線で景福宮駅",
                "fare": "T-money利用 T1 ₩4,750 · T2 ₩5,350（AREX一般列車）",
                "where": "AREX：地下1階 交通センター → ソウル駅",
                "note": "3号線景福宮駅5番出口を出ると国立古宮博物館の前 — 徒歩2分。ソウル駅から1号線で鍾路3街 → 3号線でも行けます。"
              },
              {
                "label": "観覧情報",
                "time": "冬期（11〜2月）09:00〜17:00 · 入場締切16:00 · 毎週火曜休宮",
                "fare": "大人 ₩3,000 · 外国人7〜18歳 ₩1,500 · 韓服着用者・6歳以下・65歳以上 無料",
                "where": "窓口：協生門の横（ソウル特別市チョンノ区サジクロ161）· 3号線景福宮駅5番出口 徒歩2分 / 5号線光化門駅2番出口 徒歩6分",
                "note": "毎月最後の水曜日「文化がある日」は全年代無料。外国人大人（満19〜64歳）₩3,000。韓服は上下とも揃えて着る必要があり、過度な露出は認められません。"
              },
              {
                "label": "守門将交代式 · 光化門",
                "time": "守門将交代式 10:00・14:00（約20分）· 光化門把守儀式 11:00・13:00（約10分）· 守門軍公開訓練 09:35・13:35（約15分）",
                "fare": "無料（景福宮入場券は別）",
                "where": "興礼門一帯 · 光化門 · 協生門前",
                "note": "毎週火曜日・休宮日を除く。天候や運営状況により変更あり。予約不要で自由に観覧できます。"
              }
            ],
            "pending": [
              "夜間観覧（春・秋シーズン）の2027年日程 — 確認中"
            ]
          },
          "b63": {
            "name": "63ビル（63スクエア）",
            "tag": "5号線 汝矣ナル駅 · 63スカイピクニック · ポンピドゥーセンター ハンファ",
            "lead": "汝矣島の63ビルは2026年6月に複合文化空間として生まれ変わりました。新しい展望台「63スカイピクニック」（60・63階）と美術館「ポンピドゥーセンター ハンファ」が開館し、レストラン街の裏手には汝矣島漢江公園が広がります。かつての63アート・アクアプラネット63は2024年6月30日に営業を終了しました。",
            "notice": "かつての展望台「63アート」と水族館「アクアプラネット63」は2024年6月30日に営業終了。2026年12月現在、63ビルで運営している観覧施設は63スカイピクニック（60・63階）とポンピドゥーセンター ハンファ（別館美術館）です。その他の区画はレストラン・カフェ・ライフスタイルショップです。",
            "routes": [
              {
                "label": "空港リムジン6007",
                "time": "空港発 T1 06:59〜22:54 · T2 06:39〜22:34 · 20〜30分間隔（1日27便）",
                "fare": "大人 ₩17,000 · 子ども ₩12,000",
                "where": "T1: 1階 6B · T2: 地下1階 27番のりば",
                "note": "空港リムジン。「汝矣ナル駅」（2番出口）・「ケンシントンホテル」停留所で下車 → 63ビルまで徒歩約20分（約1.1km）。261・5633・5634・ヨンドゥンポ11番バスで63ビル前まで。永登浦駅・堂山駅経由。"
              },
              {
                "label": "AREX一般列車＋5号線",
                "time": "AREXで孔徳 → 5号線で汝矣ナル（麻浦経由、約2駅）",
                "fare": "T-money利用 T1 ₩4,750 · T2 ₩5,350（AREX一般列車）",
                "where": "AREX：地下1階 交通センター — 一般列車改札",
                "note": "孔徳駅で5号線（汝矣ナル方面）に乗り換え、汝矣ナル駅1番出口へ。出口から261・5633・5634・ヨンドゥンポ11番バス、または徒歩約20分（1.1km）。"
              },
              {
                "label": "63スカイピクニック（60・63階 展望台）",
                "time": "毎日 10:00〜22:00 · 発券 09:50〜21:30 · 定期休館なし（貸切イベント日を除く）",
                "fare": "大人（満13〜64歳）₩27,000 · 子ども（36ヶ月〜満12歳）・敬老（満65歳以上）₩23,000 · 36ヶ月未満 無料",
                "where": "63ビル1階チケットブース → 60階展望台 · 63階ルーフトップ",
                "note": "2026年6月4日開館の新展望台。60階スカイインフィニティ・没入型映像館・スターバックス、63階ヘリパッドルーフトップ（雨・強風・落雷時は運営停止）。ポンピドゥーセンター ハンファの当日チケット提示で30%割引（本人1名）。"
              },
              {
                "label": "ポンピドゥーセンター ハンファ（別館美術館）",
                "time": "月・火・木・金・日 10:00〜18:00（入場締切17:30）· 水・土 10:00〜21:00（入場締切20:30）· 毎月第2・第4月曜休館",
                "fare": "大人 ₩25,000（シャガール）/ ₩20,000（レフィク・アナドル）/ 共通券 ₩35,000 · 子ども（満4〜12歳）₩15,000 / ₩12,000 / ₩21,000",
                "where": "ソウル特別市ヨンドゥンポ区63路50、63ビル別館 · 5号線汝矣ナル駅1番出口からバスまたは徒歩",
                "note": "2026年6月4日開館の現代美術館。2026年12月現在の展覧会：「シャガール、彼方への旅」（第1展示室）、「レフィク・アナドル 機械の記憶：宇宙」（第2展示室）— いずれも2027年3月28日まで。オンライン予約は毎月15日10時に翌月分オープン、当日窓口販売もあり。再入場不可。"
              },
              {
                "label": "レストラン街 · 汝矣島漢江公園",
                "time": "ビルのレストラン・カフェは年中無休（店舗により異なる）· 汝矣島漢江公園は24時間開放",
                "fare": "無料（公園）",
                "where": "63ビル地下1階〜地上のレストラン街 · 建物裏手の汝矣島漢江公園（汝矣ナル駅2番出口側）",
                "note": "パビリオン・ペクリャン・シュチク・ウォーキングオンザクラウドなどミシュラン掲載店とカフェ・ライフスタイルショップ計25店舗。63ビルのレストラン当日レシート提示で63スカイピクニック20%割引（最大4名、2026年12月31日まで）。"
              }
            ],
            "pending": [
              "63ビル内の追加開館施設の日程 — 確認中"
            ]
          },
          "seoulsky": {
            "name": "ロッテワールドタワー ソウルスカイ",
            "tag": "2・8号線 蚕室駅 · リムジン6705A · 117〜123階 展望台",
            "lead": "555mのロッテワールドタワー117〜123階にある展望台。2・8号線蚕室駅（2号線1・2番出口 / 8号線10・11番出口）からロッテワールドモールの地下通路でつながっています。",
            "routes": [
              {
                "label": "空港リムジン6705A",
                "time": "空港発 T1 05:20〜23:15 · T2 05:00〜22:55 · 25〜45分間隔（1日33便）",
                "fare": "大人 ₩18,000 · 小人 ₩12,000",
                "where": "T1: 1階 4A · T2: 地下1階 19番のりば",
                "note": "K空港リムジン。「蚕室ロッテワールド（直通）」下車 — ロッテホテルワールド裏口（シャルロッテ劇場横）の道路上停留所（24620）。ロッテワールドモール・タワーまで徒歩。"
              },
              {
                "label": "AREX＋2号線",
                "time": "AREXでソウル駅 → 4号線で東大門歴史文化公園 → 2号線で蚕室",
                "fare": "T-money利用 T1 ₩4,750 · T2 ₩5,350（AREX一般列車）",
                "where": "AREX：地下1階 交通センター → ソウル駅",
                "note": "ソウル駅から4号線で東大門歴史文化公園（4駅）→ 2号線（蚕室方面）に乗り換え。蚕室駅1・2番出口側のロッテワールドモール地下1階がソウルスカイの窓口・入口です。"
              },
              {
                "label": "ソウルスカイ 観覧情報",
                "time": "日〜木 10:30〜22:00 · 金・土 10:30〜23:00（発券・入場は終了1時間前まで）· 12月24・25・31日は00:30まで延長",
                "fare": "大人（満13歳以上）₩33,000 · 子ども（36ヶ月〜満12歳）₩29,000 · ファストパス ₩62,000",
                "where": "ロッテワールドタワー117〜123階 · 窓口：ロッテワールドモール地下1階",
                "note": "年中無休。118階スカイデッキ（ガラス床展望台）、121〜123階展望台・カフェ。「スカイブリッジツアー」は2026年11月30日〜2027年2月28日 冬季運休。"
              },
              {
                "label": "蚕室駅から",
                "time": "2・8号線 蚕室駅 · 地下通路でロッテワールドモールに直結",
                "fare": "",
                "where": "2号線1・2番出口 / 8号線10・11番出口 → ロッテワールドモール地下1階",
                "note": "2号線2番出口からタワーまで約311m。駅の地下通路がロッテワールドモール地下1階ソウルスカイ窓口へつながります。"
              }
            ],
            "pending": [
              "12月24・25・31日の延長運営（00:30）— ロッテワールド発表（2026.12.18）基準、当日公式サイトで確認"
            ]
          },
          "lotteworld": {
            "name": "ロッテワールド アドベンチャー",
            "tag": "2・8号線 蚕室駅4番出口 · リムジン6705A · 屋内テーマパーク",
            "lead": "屋内「アドベンチャー」と石村湖の上の屋外「マジックアイランド」に分かれるテーマパーク。2・8号線蚕室駅4番出口側の地下通路とつながっており、雨や雪でも屋内施設を楽しめます。",
            "routes": [
              {
                "label": "空港リムジン6705A",
                "time": "空港発 T1 05:20〜23:15 · T2 05:00〜22:55 · 25〜45分間隔（1日33便）",
                "fare": "大人 ₩18,000 · 小人 ₩12,000",
                "where": "T1: 1階 4A · T2: 地下1階 19番のりば",
                "note": "K空港リムジン。「蚕室ロッテワールド（直通）」下車 — ロッテホテルワールド裏口（シャルロッテ劇場横）の道路上停留所（24620）。"
              },
              {
                "label": "AREX＋2号線",
                "time": "AREXでソウル駅 → 4号線で東大門歴史文化公園 → 2号線で蚕室",
                "fare": "T-money利用 T1 ₩4,750 · T2 ₩5,350（AREX一般列車）",
                "where": "AREX：地下1階 交通センター → ソウル駅",
                "note": "ソウル駅から4号線で東大門歴史文化公園 → 2号線（蚕室方面）に乗り換え。蚕室駅4番出口側の地下通路がアドベンチャー入口へつながります。"
              },
              {
                "label": "利用情報",
                "time": "日〜木 10:00〜21:00 · 金・土 10:00〜22:00（12月25日を含む）· 12月31日 10:00〜23:59 · 発券・入場は終了1時間前まで",
                "fare": "総合利用券 1Day 大人 ₩67,000 · After4（16時以降）₩55,000 / 青少年 ₩58,000・₩47,000 / 子ども ₩50,000・₩39,000",
                "where": "蚕室駅4番出口 → 地下連絡通路 → ロッテワールド アドベンチャー",
                "note": "年中無休。総合利用券は民俗博物館込み（入場締切18:00）、パーク利用券（大人 ₩64,000・After4 ₩52,000）は民俗博物館なし。マジックパスはロッテワールドアプリ限定で別売。大人満19歳以上・青少年満13〜18歳・子ども36ヶ月〜満12歳。"
              },
              {
                "label": "冬の安全運休",
                "time": "屋外マジックアイランドは気温・強風・降水により一部運休",
                "fare": "",
                "where": "屋内アドベンチャー · 屋外マジックアイランド",
                "note": "氷点下・強風・降水時は屋外アトラクションが停止することがあります。2026年12月14〜20日は「シンドバッドの冒険」が定期点検で運休 — アトラクション別の点検は当日公式サイトの「運営/運休」カレンダーで確認を。"
              }
            ],
            "pending": [
              "日付別のアトラクション運休 — 当日公式カレンダーで確認"
            ]
          },
          "namsan": {
            "name": "Nソウルタワー（南山タワー）",
            "tag": "4号線 明洞駅 · 忠武路駅 · 循環バス01A/01B · 南山ケーブルカー",
            "lead": "南山頂上の展望台。一般車は上がれないため、南山循環バス（01A・01B）、南山ケーブルカー、徒歩のいずれかで向かいます。4号線明洞駅（ケーブルカー）または3・4号線忠武路駅（循環バス）から出発しましょう。",
            "notice": "Nソウルタワーは2027年1〜3月、リニューアル工事のため展望台が休館予定です（YTN発表、2026年12月3日）。工事期間中もタワー下のソウルタワープラザのレストラン・カフェは通常営業し、2026年12月現在は通常観覧できます。再開日は未定です。",
            "routes": [
              {
                "label": "空港リムジン6702（南山）",
                "time": "空港発 T1 06:05〜23:05 · T2 05:45〜22:45 · 35〜45分間隔",
                "fare": "大人 ₩18,000 · 小人 ₩12,000",
                "where": "T1: 1階 3B · T2: 地下1階 18番のりば",
                "note": "K空港リムジン。「南山（グランドハイアットソウルホテル）」下車 → 南山ケーブルカー乗り場まで徒歩約10〜15分。南山循環バス01A・01Bに乗り換えてもOK。"
              },
              {
                "label": "AREX＋4号線（明洞駅）",
                "time": "AREXでソウル駅 → 4号線で明洞駅",
                "fare": "T-money利用 T1 ₩4,750 · T2 ₩5,350（AREX一般列車）",
                "where": "AREX：地下1階 交通センター → ソウル駅",
                "note": "明洞駅3番出口からパシフィックホテル右側の道を徒歩約10分 → 南山ケーブルカー乗り場。循環バスは忠武路駅2番出口から。"
              },
              {
                "label": "南山ケーブルカー",
                "time": "毎日 10:00〜23:00 · 発券締切 往復22:30 / 片道22:45 · 片道約3分",
                "fare": "大人 往復 ₩15,000 · 片道 ₩12,000 / 小人（36ヶ月〜12歳）往復 ₩11,500 · 片道 ₩9,000",
                "where": "乗り場：ソウル特別市中区ソパ路83 · 4号線明洞駅3番出口 徒歩約10分",
                "note": "現地販売のみ（予約不可）。無料の斜行エレベーター「南山オルミ」（09:00〜23:00、毎週月曜09:00〜14:00点検）で乗り場へ。強風・大雨・点検時は運休。"
              },
              {
                "label": "南山循環バス 01A · 01B",
                "time": "毎日 06:30〜23:00 · 01A 約9分間隔 · 01B 約14分間隔",
                "fare": "₩1,500（交通カードのみ · 乗り換え可）",
                "where": "忠武路駅（3・4号線）2番出口 · 東国大駅（3号線）6番出口",
                "note": "「南山ソウルタワー」停留所下車 → 徒歩約5分。01Aは景福宮・安国・仁寺洞・明洞・南大門市場を通る長い循環線、01Bは忠武路・東国大・南山ケーブルカーを結ぶ短い循環線。"
              },
              {
                "label": "Nソウルタワー展望台",
                "time": "平日 10:00〜22:30 · 週末・祝日 10:00〜23:00（入場締切は終了30分前）· 年中無休",
                "fare": "大人（満13歳以上）₩29,000 · 小人（満3〜12歳）・敬老（満65歳以上）₩23,000 · 36ヶ月未満 無料（保護者1名につき1名）",
                "where": "ソウル特別市龍山区南山公園路105 · タワー5階展望台",
                "note": "予約不要で当日窓口販売あり。タワー下のソウルタワープラザのレストラン・カフェ・スターバックス ザ南山ソウルタワー店は別。2027年1〜3月は展望台休館予定。"
              }
            ],
            "pending": [
              "2027年1〜3月リニューアル期間のケーブルカー・循環バス運行 — 確認中"
            ]
          },
          "hangang": {
            "name": "漢江公園（盤浦・汝矣島）",
            "tag": "盤浦 月光虹噴水 · 汝矣ナル駅 · 漢江ラーメン · 配達ゾーン",
            "lead": "レジャーシートを広げ、チキンと漢江ラーメンを食べながら川風に吹かれるソウル定番のピクニック名所。盤浦漢江公園（月光虹噴水・セビッソム）と汝矣島漢江公園（ムルビッ広場・63ビル）はどちらも24時間無料開放です。",
            "notice": "冬は盤浦の月光虹噴水が稼働しません。2026年の稼働は10月31日で終了（稼働シーズン3月15日〜10月）— 12月は噴水ショーの代わりに盤浦大橋・セビッソムの夜景と漢江ピクニックを楽しみましょう。",
            "routes": [
              {
                "label": "盤浦漢江公園 · 月光虹噴水",
                "time": "稼働シーズン 3月15日〜10月（2026シーズンは10月31日終了）· 2026年夜間 19:30・20:00・20:30 の3回、各20分",
                "fare": "無料",
                "where": "3・7・9号線高速ターミナル駅 8-1・8-2番出口 徒歩約15分 · 9号線新盤浦駅1番出口 · 4号線銅雀駅1・2番出口",
                "note": "冬期（11月〜3月中旬）は施設保護のため稼働停止。ソウル市は2026年6月1日から省エネのため回数を削減（5回→3回）。雨予報・風速7m/s以上・濁度15NTU以上で中止。盤浦大橋の上下流1,140m、世界最長の橋梁噴水。"
              },
              {
                "label": "盤浦ピクニック · 漢江ラーメン · 配達ゾーン",
                "time": "公園24時間開放 · コンビニ・ラーメン調理器・レンタル店は店舗ごとに営業時間確認",
                "fare": "公園無料 · 漢江ラーメン（袋麺＋専用容器）約₩4,000〜4,500 · レジャーシートセットのレンタル別途",
                "where": "盤浦ナドゥルモク（高速ターミナル駅8-1番出口側）· CU ハンガンルネサンス盤浦1号店 · セブン-イレブン ソレナル店 · GS25 ハンガンルネサンス盤浦2号店",
                "note": "コンビニで袋麺と専用容器を買い、店外の即席ラーメン調理器で調理します（容器のバーコードをスキャン → スタート、卵は残り1分で投入）。配達は「盤浦配達ゾーン1」（盤浦大橋下の月明かり広場内）または「盤浦配達ゾーン2」（盤浦第2駐車場内）を住所に指定 — バイクは公園内に入れません。"
              },
              {
                "label": "汝矣島漢江公園 · ムルビッ広場・63ビル",
                "time": "公園24時間開放 · 年中無休",
                "fare": "無料",
                "where": "5号線汝矣ナル駅2・3番出口 徒歩約3分 → ムルビッ広場・芝生広場 · 9号線国会議事堂駅1番出口 徒歩約12分",
                "note": "汝矣ナル駅2番出口を出るとすぐ芝生広場とコンビニ。ムルビッ広場の水辺の階段から夕焼け・夜景、麻浦大橋南端の芝生広場から63ビルの眺め。63ビル（63スカイピクニック・ポンピドゥーセンター ハンファ）まで川沿いでつながります。"
              },
              {
                "label": "汝矣島 漢江ラーメン · 配達ゾーン · レジャーシート",
                "time": "コンビニ・レンタル店は店舗ごとに営業時間確認（週末夜は待ちあり）",
                "fare": "漢江ラーメン 約₩4,000〜4,500 · レジャーシート・ミニテーブルセット 約₩10,000〜15,000（4時間、店舗により異なる）",
                "where": "CU ハンガン汝矣島1・3・4号店 · Emart24 ハンガン楽園店 · CU 汝矣島船着場1・2号店 など8店舗 · 汝矣ナル駅2番出口前のレンタル店",
                "note": "配達ゾーンは4ヶ所：①汝矣ナル駅3番出口 汝矣島ナドゥルモク前 ②汝矣ナル駅2番出口 汝矣島2号売店前 ③ムルビッ広場横 汝矣島3号売店前の階段上 ④臨時配達ゾーン — 西江大橋南端の公営駐車場内。配達アプリで「汝矣島配達ゾーン＋番号」を住所に指定し、ライダー到着に合わせて受け取りましょう。日除けテントは3〜11月の指定区域のみ（12〜2月は設置禁止）、レジャーシートは年中OK。"
              },
              {
                "label": "空港リムジン6007（汝矣島）",
                "time": "空港発 T1 06:59〜22:54 · T2 06:39〜22:34 · 20〜30分間隔（1日27便）",
                "fare": "大人 ₩17,000 · 子ども ₩12,000",
                "where": "T1: 1階 6B · T2: 地下1階 27番のりば",
                "note": "空港リムジン。「汝矣ナル駅」（2番出口）停留所で下車 → 徒歩約3分で汝矣島漢江公園。盤浦へは汝矣ナル駅からバス・タクシー（または下記の地下鉄）。"
              },
              {
                "label": "AREX＋地下鉄（汝矣島・盤浦）",
                "time": "AREXで孔徳（汝矣島）またはソウル駅（盤浦）→ 地下鉄に乗り換え",
                "fare": "T-money利用 T1 ₩4,750 · T2 ₩5,350（AREX一般列車）",
                "where": "AREX：地下1階 交通センター — 一般列車改札",
                "note": "汝矣島：AREX一般列車で孔徳駅 → 5号線で汝矣ナル駅（麻浦経由）。盤浦：ソウル駅から4号線で銅雀駅（1・2番出口、徒歩約15分）、または4号線忠武路駅から3号線で高速ターミナル駅（8-1・8-2番出口）。"
              }
            ],
            "pending": [
              "2027年 月光虹噴水シーズンの開幕日・運営回数 — 確認中",
              "配達アプリごとの漢江公園配達可能店舗・決済方法 — 確認中"
            ]
          }
        },
        "navLabel": "ソウル主要エリア・名所",
        "groupLabels": {
          "districts": "ソウル主要エリア",
          "attractions": "ソウル主要名所"
        },
        "explore": {
          "title": "現地の写真・動画を見る",
          "maps": "訪問者の写真・レビュー（Google Maps）",
          "youtube": "現地動画（YouTube）",
          "instagram": "リアルタイムの写真（Instagram）"
        },
        "aff": {
          "seoulsky": "ソウルスカイ入場券を見る",
          "lotteworld": "ロッテワールド入場券を見る",
          "seoul": "AREX 直通列車を予約",
          "note": "Klook 提携リンク — お客様の追加負担なしに当サイトが手数料を受け取る場合があります。"
        },
        "photoCaptions": {
          "myeongdong": [
            "明洞のショッピング通り",
            "明洞夜市の屋台"
          ],
          "itaewon": [
            "梨泰院の街とお店",
            "梨泰院路の街並み"
          ],
          "jongno": [
            "北村韓屋村の路地",
            "益善洞の韓屋路地"
          ],
          "seoul": [
            "ソウル駅前広場",
            "ソウル駅AREX乗車券売り場"
          ],
          "suseo": [
            "水西駅SRT駅舎"
          ],
          "gyeongbokgung": [
            "景福宮 勤政殿の正面",
            "景福宮 守門将交代式"
          ],
          "b63": [
            "63ビル",
            "漢江公園から見た63ビルの夜景"
          ],
          "seoulsky": [
            "ロッテワールドタワー",
            "ソウルスカイから見下ろす石村湖"
          ],
          "lotteworld": [
            "ロッテワールドアドベンチャー館内",
            "マジックアイランドの城と石村湖"
          ],
          "namsan": [
            "夕焼けのNソウルタワー",
            "南山ケーブルカー（ゴンドラ）"
          ],
          "hangang": [
            "汝矣島漢江公園と63ビル",
            "盤浦大橋 月光虹噴水"
          ]
        }
      },
      "subway": {
        "title": "ソウル地下鉄 乗り換え路線図 — 空港鉄道から名所まで",
        "sub": "仁川空港から乗るAREXとソウル地下鉄1・2・3・4・5・6・9号線の主な乗り換え駅、各エリア・名所へつながる駅を一枚にまとめました。",
        "aria": "ソウル地下鉄乗り換え路線図",
        "zoom": "拡大表示",
        "close": "閉じる",
        "note": "路線色はソウル交通公社・空港鉄道の公式路線色に基づきます。駅間は主な乗り換え駅だけの簡略表示で、実際の路線はもっと多くの駅を通ります。",
        "officialTitle": "公式の地下鉄路線図をもっと見る",
        "links": [
          {
            "label": "Visit Seoul — 地下鉄案内・路線図（日本語）",
            "url": "https://japanese.visitseoul.net/transportation"
          },
          {
            "label": "ソウル交通公社 — 首都圏地下鉄路線図 4言語ダウンロード（data.go.kr）",
            "url": "https://www.data.go.kr/data/15120713/fileData.do"
          },
          {
            "label": "ソウル交通公社サイバーステーション",
            "url": "https://www.seoulmetro.co.kr/kr/cyberStation.do"
          }
        ],
        "badges": {
          "suin": "水仁盆唐",
          "KTX": "KTX",
          "SRT": "SRT"
        },
        "stations": {
          "t2": "仁川空港 T2",
          "t1": "仁川空港 T1",
          "gimpo": "金浦国際空港",
          "hongik": "弘大入口",
          "gongdeok": "孔徳",
          "seoul": "ソウル駅",
          "jonggak": "鐘閣",
          "jongno3": "鍾路3街",
          "dghcp": "東大門歴史文化公園",
          "jamsil": "蚕室",
          "gyeongbokgung": "景福宮",
          "chungmuro": "忠武路",
          "express": "高速ターミナル",
          "suseo": "水西",
          "myeongdong": "明洞",
          "yeouido": "汝矣島",
          "yeouinaru": "汝矣ナル",
          "gwanghwamun": "光化門",
          "itaewon": "梨泰院"
        },
        "hints": {
          "jamsil": "ロッテタワー・ロッテワールド",
          "chungmuro": "南山タワー（循環バス）",
          "express": "盤浦漢江公園",
          "suseo": "SRT",
          "yeouinaru": "汝矣島漢江・63ビル",
          "myeongdong": "南山ケーブルカー",
          "yeouido": "汝矣島漢江公園"
        },
        "lineNames": {
          "arex": "AREX 空港鉄道",
          "1": "1号線",
          "2": "2号線",
          "3": "3号線",
          "4": "4号線",
          "5": "5号線",
          "6": "6号線",
          "9": "9号線"
        }
      },
      "brandName": "Kトリップガイド",
      "view": {
        "label": "表示",
        "auto": "自動",
        "mobile": "📱 モバイル",
        "pc": "💻 PC",
        "aria": "表示モード"
      },
      "cta": {
        "primary": "▶ ガイドを見る",
        "secondary": "🚇 地下鉄路線図"
      },
      "share": {
        "button": "シェア",
        "title": "Kトリップガイドをシェア",
        "urlLabel": "リンク",
        "copy": "🔗 リンクをコピー",
        "copied": "リンクをコピーしました",
        "copyFail": "下のリンクを長押ししてコピーしてください",
        "native": "📤 シェア…",
        "nativeUnavailable": "リンクをコピーしました — 貼り付けてシェアしてください",
        "qr": "📱 QRコード",
        "qrTitle": "スキャンしてKトリップガイドを開く",
        "qrNote": "スマホのカメラをコードに向けてください。",
        "close": "閉じる",
        "text": "Kトリップガイド — 仁川空港からソウルへ：5分チェックリスト・ターミナルマップ・地下鉄路線図。"
      },
      "tabGroups": {
        "seoul": "ソウル・首都圏",
        "jeju": "済州"
      },
      "jeju": {
        "hero": {
          "kicker": "済州国際空港 · CJU",
          "h1a": "済州は、通過点じゃない。",
          "h1b": "済州だけの旅へ。",
          "lead": "東の城山と牛島、中央の漢拏山、南の中門と西帰浦、西の涯月と挟才。済州空港からそのまま行ける8か所を、2026年の営業時間・料金・バスとフェリーの乗り方つきでまとめました。",
          "stats": [
            {
              "big": "₩1,150",
              "label": "T-moneyカードでの市内バス運賃（現金不可）"
            },
            {
              "big": "101 · 111 · 181",
              "label": "空港から済州の四方面へ出る急行バス"
            },
            {
              "big": "₩11,000",
              "label": "牛島フェリー往復（大人・公園入場料込み）"
            }
          ],
          "verified": "済州公式情報で確認 · 2026年12月"
        },
        "jump": {
          "aria": "済州ガイドへのショートカット",
          "items": [
            "見どころ",
            "空港交通",
            "1日コース",
            "準備物"
          ]
        },
        "spots": {
          "title": "済州の見どころ",
          "sub": "1日かけてまわりたい8か所。2026年の営業時間・料金と済州空港からの行き方をまとめています。場所を押すと詳細が見られます。",
          "navLabel": "済州の見どころを選ぶ",
          "explore": {
            "title": "現地の写真・動画を見る",
            "maps": "訪問者の写真・レビュー (Google Maps)",
            "youtube": "現地の動画 (YouTube)",
            "instagram": "最新のタグ付き写真 (Instagram)"
          },
          "sourceNote": "営業時間・料金・フェリー時刻はビジット済州、済州特別自治道、漢拏山国立公園、西帰浦Eチケット、済州バス情報システム、韓国空港公社の案内（2026年12月確認）によるものです。天候による運休や時刻変更があるため、当日に現地で確認してください。",
          "items": {
            "seongsan": {
              "name": "城山日出峰",
              "area": "東部 · 西帰浦市城山邑",
              "line": "ユネスコ世界自然遺産 · 日の出の名所",
              "tag": "冬季 06:00~18:00 · 大人 ₩5,000 · 第1月曜休み",
              "lead": "海からそびえる巨大な火山噴火口。階段で山頂まで約30~40分、向かいの海には牛島が見えます。",
              "notice": "11~2月は06:00~18:00、券売は17:00まで。毎月第1月曜休み（祝日の場合は翌日）。入場料は大人₩5,000・青少年・子ども₩2,500、駐車場無料。食べ物の持ち込み不可。",
              "routes": [
                {
                  "label": "空港急行111",
                  "time": "空港07:20~21:30 · 35~70分間隔 · 城山日出峰入口まで約75~85分",
                  "fare": "T-money ₩2,000~3,000（距離制）",
                  "where": "空港1番ゲート前 ①急行（表善・城山・南元）乗り場 → 城山日出峰入口で下車",
                  "note": "下車後、券売所まで徒歩約10分。101番（一周東路）も城山方面を通ります。"
                },
                {
                  "label": "レンタカー · タクシー",
                  "time": "空港から車で約70分",
                  "fare": "国際運転免許証（IDP）必須",
                  "where": "空港3・5番ゲート前のレンタカー送迎バス",
                  "note": "駐車場無料。日の出を見るなら1時間前到着を。"
                }
              ],
              "photos": [
                "城山日出峰の航空写真",
                "紫陽花と城山日出峰"
              ]
            },
            "udo": {
              "name": "牛島",
              "area": "東部 · 済州市牛島面",
              "line": "城山浦港からフェリーで10~15分",
              "tag": "大人往復 ₩11,000 · 11~2月の最終便17:00 · 外部レンタカー乗り入れ制限",
              "lead": "城山浦港からフェリーで10~15分、牛が横たわる形の島。牛島峰展望台・コメルレ海岸・サンホ海岸とピーナッツアイスが定番です。",
              "notice": "城山港発08:00~17:00（30分間隔）、牛島発07:30~17:00（11~2月）。大人往復₩11,000（道立公園入場料₩1,000込み）。2026年8月~2029年7月、外部レンタカーの島内乗り入れ制限（牛島で1泊以上など例外あり）。",
              "routes": [
                {
                  "label": "空港急行111 → 城山浦港",
                  "time": "空港07:20~21:30 · 約85~90分",
                  "fare": "T-money ₩2,000~3,000",
                  "where": "空港1番ゲート前 ①急行乗り場 → 城山港（城山浦港）下車",
                  "note": "ターミナルまで徒歩約5分。城山日出峰と同じ方面なのでセットで回れます。"
                },
                {
                  "label": "牛島渡船",
                  "time": "城山港08:00~17:00 · 30分間隔 · 約10~15分",
                  "fare": "大人往復₩11,000（入島₩6,000＋出島₩5,000）",
                  "where": "城山浦港総合旅客ターミナル（西帰浦市城山邑城山登用路112-7）",
                  "note": "パスポートなど顔写真付き身分証と乗船申告書が必要。強風・霧で欠航することがあるため当日は城山待合室（064-782-5671）へ。"
                },
                {
                  "label": "牛島内の移動",
                  "time": "電動カート・自転車レンタルまたは徒歩（一周約17km）",
                  "fare": "現地料金",
                  "where": "チョンジン港 · ハウムクドン港",
                  "note": "外部レンタカーは宿泊などの例外以外乗り入れ不可。村バス921・922番も運行。"
                }
              ],
              "photos": [
                "牛島の海岸",
                "牛島のビーチと灯台の崖"
              ]
            },
            "hallasan": {
              "name": "漢拏山",
              "area": "中央 · 漢拏山国立公園",
              "line": "標高1,950m · 霊室・御里牧は予約不要",
              "tag": "入場無料 · 白鹿潭は予約制 · 冬季入山締切11:30~12:00",
              "lead": "霊室・御里牧コースは予約なしで標高1,700mのウィッセオルムまで登れます。白鹿潭頂上（城板岳・観音寺）は探訪予約が必須です。",
              "notice": "冬季（10~3月）は05:00から入山可。御里牧・霊室入口は12:00、城板岳・観音寺は11:30締切。城板岳・観音寺頂上区間の予約は毎月最初の平日09:00に翌月分が開放（1人最大4名・週1回）。当日はQRコードと身分証を確認。",
              "routes": [
                {
                  "label": "空港急行181 → 城板岳",
                  "time": "空港06:05~22:30 · 約50~60分",
                  "fare": "T-money ₩2,000~3,000",
                  "where": "空港1番ゲート前 ②急行（5・16路・一周東路）乗り場 → 城板岳下車",
                  "note": "城板岳入口すぐ。181番は中文・西帰浦を回って空港へ戻る循環路線です。"
                },
                {
                  "label": "済州バスターミナル240 → 御里牧・霊室",
                  "time": "ターミナルから御里牧約35分 · 霊室約50分",
                  "fare": "T-money ₩1,150",
                  "where": "済州バスターミナル（空港から315・332番などで約15~20分）",
                  "note": "御里牧入口から登山口まで徒歩約10分、霊室は券売所から約40分。"
                },
                {
                  "label": "利用案内",
                  "time": "冬季入山05:00~ · 御里牧・霊室12:00 / 城板岳・観音寺11:30締切",
                  "fare": "無料（国立公園入場料なし）",
                  "where": "城板岳・観音寺・御里牧・霊室コース",
                  "note": "予約はvisithalla.jeju.go.kr。気象特報時は一部・全面閉鎖。ウィッセオルム15:00、東稜頂上13:30までに下山。"
                }
              ],
              "photos": [
                "雪の白鹿潭",
                "霊室コースと漢拏山"
              ]
            },
            "saryeoni": {
              "name": "サリョニ森の道",
              "area": "中山間 · 済州市朝天邑",
              "line": "漢拏山周回路 · 10kmの森の道",
              "tag": "09:00~17:00 · 無料 · 年中無休",
              "lead": "漢拏山周回路で最も有名な10kmの森の道。杉林と赤岳入口側のゆるやかなコースが散策にいいです。",
              "notice": "09:00~17:00（17:00までに退出）、入場料・駐車料無料。ピジャリム路入口は専用駐車場がないため南祖路沿い赤岳入口の駐車場を利用。食べ物の持ち込み不可（水は可）。雨・大雪で閉鎖される場合があります。",
              "routes": [
                {
                  "label": "空港急行101・111・112・132",
                  "time": "約25~35分",
                  "fare": "T-money ₩2,000~3,000",
                  "where": "空港1番ゲート前 ①（111・112・132）または②（101）急行乗り場 → 橋来三叉路・赤岳入口",
                  "note": "南祖路沿いのサリョニ森の道バス停で下車すると入口が近いです。"
                },
                {
                  "label": "レンタカー · タクシー",
                  "time": "空港から約30~40分",
                  "fare": "国際運転免許証（IDP）必須",
                  "where": "空港3・5番ゲート前のレンタカー送迎バス",
                  "note": "南祖路沿い赤岳入口駐車場（無料）がおすすめ。往復約2~2時間30分。"
                }
              ],
              "photos": [
                "サリョニ森の道",
                "サリョニ森の道の遊歩道"
              ]
            },
            "hyeopjae": {
              "name": "挟才・涯月の海",
              "area": "西部 · 済州市翰林邑・涯月邑",
              "line": "飛揚島を望む白砂浜と海岸道路",
              "tag": "海岸は終日開放 · 無料 · 翰林公園は11~1月券売09:00~16:30",
              "lead": "エメラルド色の浅い海と沖の飛揚島。すぐ隣の翰林公園（挟才窟・双龍窟）と涯月ハンダム海岸遊歩道をあわせて回れます。",
              "notice": "挟才海水浴場は終日開放・無料、遊泳安全期間は6~9月。翰林公園は11~1月の券売09:00~16:30、大人₩15,000・青少年₩10,000・子ども₩9,000。12月の挟才公営駐車場は無料。",
              "routes": [
                {
                  "label": "空港急行102",
                  "time": "涯月約32~37分 · 挟才約50~60分",
                  "fare": "T-money ₩2,000~3,000",
                  "where": "空港4番ゲート前 ④急行（大静・和順・一周西路）乗り場 → 涯月・翰林乗換停留所",
                  "note": "涯月海岸道路・ハンダム遊歩道は涯月で、挟才海岸・翰林公園は翰林で下車。"
                },
                {
                  "label": "レンタカー · タクシー",
                  "time": "空港から挟才まで約50分",
                  "fare": "国際運転免許証（IDP）必須",
                  "where": "空港3・5番ゲート前のレンタカー送迎バス",
                  "note": "涯月~挟才の海岸道路ドライブ。12月は日没が早いので午後早めに。"
                }
              ],
              "photos": [
                "挟才海水浴場の航空写真",
                "涯月・郭支海水浴場"
              ]
            },
            "jungmun": {
              "name": "中文柱状節理帯 · 天地淵瀑布",
              "area": "南部 · 西帰浦市中文・西帰浦市内",
              "line": "六角形の岩柱の海岸崖と22時まで開く滝",
              "tag": "柱状節理帯09:00~17:50 · 天地淵09:00~22:00 · 大人各₩2,000",
              "lead": "南済州の代表2か所。中文海岸の柱状節理帯は溶岩が海水に触れてできた六角柱が屏風のように並び、西帰浦市内の天地淵瀑布は夜遅くまで開いています。",
              "notice": "柱状節理帯09:00~17:50（券売17:30まで） · 天地淵09:00~22:00（入場締切21:20）。大人各₩2,000、青少年・子ども₩1,000。柱状節理帯の駐車場₩2,000。",
              "routes": [
                {
                  "label": "空港リムジン600・601",
                  "time": "中文約50~70分 · 西帰浦カルホテル約100~110分",
                  "fare": "中文₩4,500 · 西帰浦₩5,500（距離制）",
                  "where": "空港5番ゲート前リムジン乗り場",
                  "note": "601は中文コンベンションセンター終点、600は西帰浦カルホテルまで。柱状節理帯はコンベンションセンター下車後徒歩約15分。"
                },
                {
                  "label": "空港急行181・182",
                  "time": "中文約50~60分 · 西帰浦約65~75分",
                  "fare": "T-money ₩2,000~3,000",
                  "where": "1番ゲート②（181）または4番ゲート⑤（182）急行乗り場",
                  "note": "中文乗換停留所・西帰浦バスターミナル下車後、市内バスで移動。"
                }
              ],
              "photos": [
                "大浦柱状節理帯",
                "夜の天地淵瀑布"
              ]
            },
            "dongmun": {
              "name": "東門市場 · 夜市",
              "area": "済州市中心 · 済州市観徳路14ギル20",
              "line": "済州旧市街の代表市場と夜の食べ歩き通り",
              "tag": "市場07:00~21:00 · 夜市11~4月18:00~24:00 · 無料",
              "lead": "済州市旧市街の代表市場。みかん・干物・お土産と8番ゲート周辺の夜市、8~10番ゲートの間の食べ歩き通りが中心です。",
              "notice": "市場は平均07:00~21:00（店舗により異なる）、年中無休。夜市は11~4月18:00~24:00（5~10月19:00~）、売り切れ次第早めに終了。公営駐車場は最初の30分無料。",
              "routes": [
                {
                  "label": "空港市内バス315・332",
                  "time": "約15~20分（約10停留所）",
                  "fare": "T-money ₩1,150",
                  "where": "空港2番ゲート前 ③または5番ゲート前 ⑥乗り場 → 中央路（東門市場）下車",
                  "note": "市内方面か行き先を確認。空港からタクシーで約10~15分。"
                },
                {
                  "label": "空港タクシー",
                  "time": "約10~15分",
                  "fare": "メーター料金",
                  "where": "空港3番ゲート → 横断歩道を渡ってタクシー乗り場",
                  "note": "夜市の後の帰りは東門ロータリー停留所の最終バスを確認。"
                }
              ],
              "photos": [
                "東門市場の入口",
                "東門市場の食べ歩き通り"
              ]
            },
            "seopjikoji": {
              "name": "ソプチコジ · 広峙海岸",
              "area": "東部 · 西帰浦市城山邑",
              "line": "城山日出峰を正面に望む海岸遊歩道",
              "tag": "無料 · 終日開放 · 年中無休",
              "lead": "城山日出峰を正面に見る海岸遊歩道と広峙海岸。城山日出峰・牛島の日程とあわせやすいです。",
              "notice": "ソプチコジ・広峙海岸とも無料・終日開放。駐車料金や立入規制は現地案内を確認。冬は風が強いので防風の上着を。",
              "routes": [
                {
                  "label": "空港急行111",
                  "time": "約75~85分",
                  "fare": "T-money ₩2,000~3,000",
                  "where": "空港1番ゲート前 ①急行乗り場 → 城山日出峰入口・古城里下車",
                  "note": "下車後、ソプチコジ・広峙海岸まで徒歩または短いタクシー・バス移動。"
                },
                {
                  "label": "利用案内",
                  "time": "終日開放 · 年中無休",
                  "fare": "無料",
                  "where": "西帰浦市城山邑古城里一帯",
                  "note": "日の出・夕日の名所。城山日出峰の券売所から近く、セットで回れます。"
                }
              ],
              "photos": [
                "ソプチコジの海岸",
                "広峙海岸と城山日出峰"
              ]
            }
          }
        },
        "transport": {
          "title": "済州空港から各方面へ",
          "sub": "何番ゲート、何番バス、いくらか。車なしでもレンタカーでも済州を回れるようにまとめました。",
          "gatesTitle": "空港1階のゲート別乗り場",
          "gatesSub": "外に出る前に乗り場を確認。急行は1・4番ゲート、リムジンは5番ゲートです。",
          "gates": [
            {
              "gate": "1",
              "title": "急行バス · 市内バス（旧市街）",
              "rows": [
                "①急行（表善・城山・南元）：111・112・121・122・131・132",
                "②急行（5・16路・一周東路）：101・181",
                "市内バス（旧済州市方面）：90・100・500番台など",
                "急行大人 T-money ₩2,000~3,000 · 一般 ₩1,150"
              ]
            },
            {
              "gate": "2",
              "title": "一般・深夜バス · 市内バス（新市街）",
              "rows": [
                "③一般・深夜（龍潭・済州市庁方面）：315・325・331・343・365など、深夜3003・3004",
                "市内バス（新済州市方面）：200・36・37番台など",
                "東門市場・済州市庁方面は315・332など"
              ]
            },
            {
              "gate": "3",
              "title": "タクシー · レンタカー送迎",
              "rows": [
                "ゲート外の横断歩道を渡るとタクシー乗り場",
                "レンタカー送迎：3番または5番ゲート → 横断歩道 →「レンタカーハウスへ行く道」看板 → 予約会社の乗り場確認"
              ]
            },
            {
              "gate": "4",
              "title": "急行バス（大静・和順 · 平和路）",
              "rows": [
                "④急行（大静・和順・一周西路）：102・151・152",
                "⑤急行（平和路）：182・800・800-1 — 800番台は西帰浦ターミナル・革新都市方面"
              ]
            },
            {
              "gate": "5",
              "title": "リムジン600・601 · 一般・深夜",
              "rows": [
                "ゲートから右へ10m → リムジン乗り場",
                "600 → 中文経由 西帰浦カルホテル（06:30~22:20、₩1,300~5,500）",
                "601 → 中文 済州国際コンベンションセンター（06:00~21:02、₩1,300~4,500）",
                "⑥一般・深夜（老衡・連洞）：315・325・453・454など、深夜3001"
              ]
            }
          ],
          "areasTitle": "行き先から選ぶ",
          "areasSub": "時間・料金は大人のT-moneyまたは公示運賃。深夜・休日のダイヤは異なる場合があります。",
          "areas": [
            {
              "dest": "城山・牛島",
              "mode": "1番ゲート ①急行111・112",
              "time": "約80~90分",
              "fare": "₩2,000~3,000",
              "where": "城山日出峰入口・城山港下車 → 牛島は城山浦港から渡船"
            },
            {
              "dest": "中文・西帰浦",
              "mode": "5番ゲート リムジン600・601 / 急行181・182・800",
              "time": "中文50~70分 · 西帰浦65~110分",
              "fare": "リムジン₩4,500~5,500 · 急行₩2,000~3,000",
              "where": "柱状節理帯・天地淵瀑布・中文ホテル・西帰浦市内"
            },
            {
              "dest": "漢拏山・サリョニ",
              "mode": "①111・112・132 → 橋来 / ②181 → 城板岳 / ターミナル240 → 御里牧・霊室",
              "time": "橋来25~35分 · 城板岳50~60分",
              "fare": "急行₩2,000~3,000 · 240番₩1,150",
              "where": "サリョニ森の道・城板岳・御里牧・霊室"
            },
            {
              "dest": "涯月・挟才",
              "mode": "4番ゲート ④急行102",
              "time": "涯月32~37分 · 挟才50~60分",
              "fare": "₩2,000~3,000",
              "where": "涯月乗換停留所・翰林乗換停留所"
            },
            {
              "dest": "済州市内・東門市場",
              "mode": "2番ゲート ③ / 5番ゲート ⑥ 市内バス315・332など",
              "time": "約15~20分",
              "fare": "T-money ₩1,150",
              "where": "中央路（東門市場）・東門ロータリー下車"
            }
          ],
          "notesTitle": "覚えておきたい交通ルール",
          "notes": [
            {
              "title": "交通カード · 運賃 · 乗換",
              "rows": [
                "2024年10月1日から済州の路線バスは現金不可。ソウルで使った全国互換のT-money・Cashbeeプリペイドカードや後払い交通機能付きの韓国製カードをそのまま使えます。",
                "幹線・支線・村・観光地循環は大人₩1,150。急行は20kmまで₩2,000、40km超で最大₩3,000。降りるときに必ず下車タッチをして距離運賃を精算します。",
                "下車タッチから40分以内に別路線へ乗り換えると最大2回まで乗換割引。同じ路線番号（往復含む）は乗換と認められません。",
                "カードがない場合は車内のQRでAlipay・WeChat Pay払いが可能。海外発行のVisaコンタクトレスは一部の市内バスで使えますが、端末のない車両もあるのでT-moneyを予備に。",
                "ソウル専用の気候同行カード（Gihudonghaeng）は済州では使えません。"
              ]
            },
            {
              "title": "レンタカー · 国際運転免許証（IDP）",
              "rows": [
                "外国人ドライバーは自国の運転免許証原本＋国際運転免許証（IDP, International Driving Permit）原本＋パスポートが必要。1949年ジュネーブ条約・1968年ウィーン条約または相互認定国の正規発行機関が発行したIDPのみ有効で、入国日から1年間使えます。",
                "表紙に「INTERNATIONAL DRIVING LICENSE」と書かれた類似書類や翻訳文は認められず、無免許運転になるおそれがあります。",
                "会社により21歳以上・免許取得1年以上、連絡可能な電話番号、完全免責加入を求める場合があります。予約前に確認を。",
                "牛島は2026年8月~2029年7月、外部レンタカーの乗り入れ制限（牛島で1泊以上など例外あり）。"
              ]
            },
            {
              "title": "深夜バス · タクシー · 荷物預かり",
              "rows": [
                "深夜バス3001・3003・3004は2番・5番ゲート前に停車（3003は平日のみ）。",
                "タクシー乗り場は3番ゲート外の横断歩道の向かい、レンタカー送迎は3番・5番ゲート前。",
                "荷物預かり：国際線1階06:00~22:00 · 国際線3階06:00~21:20（空港施設案内基準）。運営会社の案内と異なるため現地確認が必要です。",
                "牛島渡船はパスポートなど顔写真付き身分証と乗船申告書が必要で、強風・霧で欠航します。"
              ]
            }
          ],
          "sourceNote": "出典：済州国際空港（airport.co.kr）、済州バス情報システム（bus.jeju.go.kr）、韓国空港公社バスデータ、済州特別自治道牛島海洋道立公園案内（2026年12月確認）。始発・終発・運賃は当日変更されることがあるため、乗車前にリアルタイム案内を確認してください。"
        },
        "courses": {
          "title": "済州1日コース案",
          "sub": "空港発の4コース。バスでもレンタカーでも1日で回れます。",
          "items": [
            {
              "title": "東部コース — 城山日出峰・牛島",
              "meta": "1日 · 空港から約80分",
              "body": "済州空港 → 急行111 → 城山日出峰 → 城山浦港 → 牛島 → 東門市場",
              "tip": "111番の始発は07:20なので早めの出発を。牛島の最終便は11~2月17:00。"
            },
            {
              "title": "南部コース — 中文・西帰浦",
              "meta": "1日 · 空港から50~70分",
              "body": "済州空港 → リムジン600・601 → 中文柱状節理帯 → 天地淵瀑布 → 西帰浦市内",
              "tip": "天地淵瀑布は22:00まで開いているので夜の予定にも。"
            },
            {
              "title": "西部コース — 涯月・挟才",
              "meta": "1日 · 空港から30~60分",
              "body": "済州空港 → 急行102 → 涯月ハンダム遊歩道 → 挟才海岸 → 翰林公園",
              "tip": "翰林公園は11~1月の券売が16:30で早めに終わります。"
            },
            {
              "title": "中山間コース — 漢拏山・サリョニ森の道",
              "meta": "1日 · 冬季入山締切11:30~12:00",
              "body": "済州空港 → 181 → 城板岳（またはターミナル240で御里牧・霊室）→ サリョニ森の道 → 東門市場",
              "tip": "白鹿潭は予約必須、霊室・御里牧は予約不要。午前早めに出発を。"
            }
          ]
        },
        "essentials": {
          "title": "旅の準備物",
          "sub": "済州でも全国共通の韓国eSIMが使えます。",
          "badge": "Klook提携リンク",
          "tag": "全国利用可",
          "itemTitle": "韓国eSIM · QRですぐ開通",
          "itemText": "空港到着後、QRで開通する4G/5G eSIM。済州全域で使え、T-moneyを買う前のバスQR決済の予備にも便利です。",
          "cta": "韓国eSIMを見る",
          "disclosure": "Klook提携リンク — 予約時の追加料金はなく、少額の手数料を受け取ることがあります。"
        }
      },
      "airportPhotoCaptions": {
        "icn": [
          "仁川空港T1出発ロビー",
          "仁川空港T2チェックイン"
        ],
        "gmp": [
          "金浦空港の航空写真",
          "金浦空港国際線コンコース"
        ],
        "cju": [
          "済州空港旅客ターミナル",
          "済州空港出発ロビー"
        ]
      },
      "photoCredits": {
        "title": "写真クレジット",
        "note": "空港・観光地の写真はWikimedia Commonsの自由利用ライセンス（CC・パブリックドメイン・KOGL）の写真と、1枚のAI生成画像を使用しています。各写真の元ファイルとライセンスはリンク先で確認できます。"
      },
      "rail": {
        "title": "駅・高速バス（Rail & Bus）",
        "sub": "KTX京釜線・湖南線の上り・下り時刻表と運賃、ソウル駅・釜山駅の案内、地域・時間帯別の高速バス検索。",
        "verified": "2026年12月21日確認・コレイルKTX時刻表・運賃表（2026年9月1日施行）と国土交通部の高速バス情報に基づきます。実際の運行・座席は予約画面でご確認ください。",
        "lineTabLabel": "路線を選ぶ",
        "lineNames": {
          "gyeongbu": "京釜線（KTX）",
          "honam": "湖南線（KTX）"
        },
        "lineTags": {
          "gyeongbu": "ソウル駅 ↔ 釜山駅",
          "honam": "龍山駅 ↔ 木浦・光州松汀"
        },
        "dirLabel": "方向",
        "dir": {
          "gyeongbu": {
            "down": "下り・ソウル → 釜山",
            "up": "上り・釜山 → ソウル"
          },
          "honam": {
            "down": "下り・龍山 → 木浦",
            "up": "上り・木浦 → 龍山"
          }
        },
        "stopsTitle": "主な停車駅・所要時間・運賃",
        "stopsNote": "所要時間は乗車方向の出発駅からその駅までの時間（最短〜標準）です。運賃は大人普通席片道（ソウル駅・龍山駅 ↔ 各駅、双方向同額）です。",
        "stopCols": {
          "station": "停車駅",
          "time": "出発駅から",
          "fare": "大人普通席片道"
        },
        "originWord": "出発",
        "first": "始発",
        "last": "終電",
        "fastest": "最短時間",
        "nextDay": "+1日",
        "dailyCount": "毎日{n}本・曜日限定含む計{m}本",
        "firstLastNote": "始発・終電は毎日運行の列車基準です。曜日限定の増発便と時刻は予約画面でその日の日付を指定して確認してください。",
        "extraLast": "金・土・日 追加終電 {t}",
        "extraFirst": "月曜 追加始発 {t}",
        "honamExtraLast": "光州松汀行き終電 {t} → {a}",
        "honamExtraUp": "光州松汀 22:25発（水西行きKTX）→ 水西 00:54",
        "slotsTitle": "時間帯別の出発本数・運転間隔（毎日運行基準）",
        "slotNames": {
          "dawn": "早朝 05–08",
          "morning": "午前 08–12",
          "afternoon": "午後 12–17",
          "evening": "夕方 17–21",
          "night": "夜間 21+"
        },
        "slotLine": "{n}本・{gap}・例：{sample}",
        "gapMin": "約{n}分間隔",
        "gapRange": "約{a}–{b}分間隔",
        "gapOne": "1日{n}本",
        "srtTitle": "水西駅発（旧SRT・KTX-山川）",
        "srtSub": "2026年9月1日のKTX・SRT統合後、水西発の列車もKTX（KTX-山川）として運行し、コレイル+でまとめて予約できます。",
        "srtLine": "{from} → {to}・{first}–{last}・1日{n}本・最短{fast}・大人普通席 ₩{fare}",
        "bookingTitle": "列車の予約先",
        "bookingLinks": {
          "korail": "コレイル英語サイト（予約）",
          "pass": "KORAIL PASS 座席予約",
          "klook": "Klook KORAIL PASS（提携）",
          "klookRail": "Klook 列車時刻表・乗車券（提携）"
        },
        "tipsTitle": "予約・乗車のヒント",
        "tips": [
          "KTX乗車券はコレイル+アプリ、コレイル英語サイト（korail.com/global/eng）でメールアドレスとパスワードだけで予約（海外カード決済可）、または駅窓口・券売機で購入できます。券売機は出発10分前に販売終了。",
          "座席は出発1か月前の07:00から開放されます。週末・連休のソウル–釜山・慶州・全州は早く売り切れるため、早めの予約を。",
          "2026年9月1日からKTX・SRTはKTXに統合され、ソウル駅・龍山駅・水西駅発の列車はすべてコレイル+で検索・予約します。水西発がソウル駅より少し安い場合があります。",
          "外国人専用KORAIL PASS（2・3・4・5日選択型、大人 ₩131,000 / ₩186,000 / ₩234,000 / ₩275,000）はKTX・ITX・ムグンファ号が乗り放題。座席予約は1日2回まで無料で、地下鉄・AREXは対象外です。",
          "乗り場（ホーム）は通常出発15〜20分前に確定します。駅の電光掲示板とアプリで確認し、10分前までにホームへ。",
          "大きなスーツケースは各車両の端の荷物棚か座席上の棚に置けます。KTX特別室は普通席運賃の約1.4倍です。"
        ],
        "stationCardsTitle": "ソウル駅・釜山駅まとめ",
        "stations": {
          "seoul": {
            "name": "ソウル駅",
            "tag": "KTX京釜線・空港鉄道AREX・1・4号線・GTX-A",
            "lead": "ソウルの玄関口。KTX京釜線の多くがここを出発し、空港鉄道（AREX）が仁川空港T1・T2と直結しています。",
            "photoCaptions": [
              "ソウル駅の外観（ソウル路7017側）"
            ],
            "diagramTitle": "ソウル駅構内の動線（図）",
            "diagramAria": "ソウル駅構内の動線案内図",
            "linesTitle": "主な接続",
            "lines": [
              "KTX京釜線 — 釜山・東大邱・大田方面（地下2〜3階ホーム）",
              "空港鉄道AREX 直通・一般 — 仁川空港T1・T2（地下2階）",
              "地下鉄1号線・4号線・GTX-A — ソウル都心・明洞・東大門方面",
              "ソウル路7017・ロッテアウトレット・ソウル駅バス乗換センター"
            ],
            "tipsTitle": "乗換・手荷物・切符のヒント",
            "tips": [
              "KTX乗車券はコレイル+アプリ・英語サイト・駅窓口・券売機で。券売機は出発10分前に販売終了。",
              "空港鉄道からKTXへは地下2階から地下3階ホームへ下ります。AREX直通列車の乗車券は別途必要です。",
              "手荷物：地下1〜2階とコンコースに有料ロッカー。大きなスーツケースはKTX車両間の荷物棚か座席上の棚へ。",
              "乗り場は通常出発15〜20分前に確定し電光掲示板に表示。10分前に着いていれば余裕です。",
              "1階コンコースにコンビニ・カフェ・飲食店があり、2階からソウル路7017の遊歩道に出られます。",
              "釜山・慶州・全州方面は週末・連休に売り切れやすいので早めに予約。座席は1か月前07:00から。"
            ],
            "maps": "Googleマップでソウル駅を開く",
            "diagram": [
              "KTX京釜線（地下3階）",
              "AREX空港鉄道（地下2階）",
              "1階コンコース・切符・売店",
              "ソウル路7017・1・4号線"
            ]
          },
          "busan": {
            "name": "釜山駅",
            "tag": "KTX京釜線終点・地下鉄1号線・釜山港国際旅客ターミナル至近",
            "lead": "釜山旅行の出発点。KTX京釜線と水西発の列車が到着し、地下鉄1号線と釜山港国際旅客ターミナルにつながっています。",
            "photoCaptions": [
              "釜山駅コンコース"
            ],
            "diagramTitle": "釜山駅構内の動線（図）",
            "diagramAria": "釜山駅構内の動線案内図",
            "linesTitle": "主な接続",
            "lines": [
              "KTX全列車 — ソウル・大田・東大邱・水西方面（到着15〜20分前にホーム確定）",
              "地下鉄1号線 釜山駅 — 南浦洞・チャガルチ・西面・東莱方面（駅舎地下直結）",
              "釜山港国際旅客ターミナル — タクシー・バスで約10〜15分（国際クルーズ）",
              "釜山駅バス乗換センター — 海雲台・広安里・太宗台方面の市内バス"
            ],
            "tipsTitle": "乗換・手荷物・切符のヒント",
            "tips": [
              "ソウルへ戻るKTX乗車券は釜山駅コンコース窓口・券売機・コレイル+アプリで。券売機は出発10分前終了。",
              "コンコース・地下に有料ロッカーがあり、最終日にスーツケースを預けて散策するのに便利です。",
              "ソウル行きKTX始発は05:09（月曜04:38増発）、終電22:10。夜遅く着いたら市内バス・地下鉄の終電を確認しましょう。",
              "海雲台・広安里へは地下鉄1号線で西面まで行き、2号線に乗り換えると便利です。",
              "1号線ホームは地下、KTXホームは地上です。エレベーターかエスカレーターで移動してください。",
              "釜山港国際旅客ターミナル行きのバスは釜山駅前の停留所から。クルーズ運行日はタクシーがおすすめです。"
            ],
            "maps": "Googleマップで釜山駅を開く",
            "diagram": [
              "KTXホーム（地上）",
              "1階コンコース・切符・ロッカー",
              "地下鉄1号線 釜山駅",
              "釜山港国際旅客ターミナル"
            ]
          }
        },
        "bus": {
          "title": "高速バス — 地域・時間帯別検索",
          "sub": "ソウル高速バスターミナル（京釜・嶺東線）とセントラルシティターミナル（湖南線）から全国主要都市へ向かう高速バスの便・運賃・所要時間を検索できます。",
          "searchLabel": "高速バスの行き先を検索",
          "searchPlaceholder": "地域・都市を検索（例：釜山、江陵、全州）",
          "regionLabel": "地域",
          "regionAll": "すべて",
          "slotLabel": "出発時間帯",
          "slotAll": "すべての時間帯",
          "resultsCount": "{n}路線",
          "noResults": "条件に合う路線がありません。別の地域名を入力するか、フィルターをリセットしてください。",
          "clear": "フィルターをリセット",
          "dest": {
            "busan": "釜山",
            "daegu": "大邱（東大邱）",
            "daejeon": "大田",
            "gwangju": "光州",
            "jeonju": "全州",
            "gangneung": "江陵",
            "sokcho": "束草",
            "gyeongju": "慶州",
            "mokpo": "木浦"
          },
          "terminals": {
            "gyeongbu": "ソウル高速バスターミナル（京釜・嶺東線）",
            "central": "セントラルシティターミナル（湖南線）"
          },
          "terminalShort": {
            "gyeongbu": "京釜・嶺東線ターミナル",
            "central": "セントラルシティ（湖南線）"
          },
          "grades": {
            "std": "一般（高速）",
            "ex": "優等",
            "pr": "プレミアム",
            "nightEx": "深夜優等",
            "nightPr": "深夜プレミアム"
          },
          "fareLabel": "運賃",
          "firstLastLabel": "始発 / 終発",
          "durLabel": "所要",
          "dailyLabel": "1日{n}本",
          "nightExtra": "深夜・早朝 {t}",
          "slotHeading": "時間帯別の便",
          "slotNames": {
            "dawn": "早朝 05–08",
            "morning": "午前 08–12",
            "afternoon": "午後 12–17",
            "evening": "夕方 17–21",
            "night": "夜間 21+"
          },
          "slotLine": "{n}本・{gap}・出発 {sample}",
          "gapMin": "約{n}分間隔",
          "gapRange": "約{a}–{b}分間隔",
          "gapOne": "1日{n}本",
          "note": "2026年12月21日 国土交通部（TAGO）高速バス時刻基準。始発・終発はソウル発、運賃は大人片道（ウォン）です。22:00〜04:00発は深夜割増運賃がかかります。便・運賃は週末・祝日・燃料価格により変わることがあります。",
          "bookTitle": "高速バスの予約方法",
          "bookRows": [
            "KOBUS（高速バス統合予約）— kobus.co.krで右上の言語をEnglishに切り替え、出発地（Seoul Gyeongbu / Seoul Honam など）・到着地・日付を選びます。非会員予約と海外カード決済が可能で、モバイルチケットでそのまま乗車できます。",
            "窓口・券売機 — ターミナル窓口と券売機は英語案内に対応。当日の窓口でも海外カードが使えます。",
            "交通カード乗車 — 空席があればT-moneyなどの交通カードで乗車時に決済できます（座席指定なし。週末・繁忙期は予約推奨）。",
            "ターミナルの区別 — 京釜・嶺東線（釜山・大邱・大田・江陵・束草・慶州）はソウル高速バスターミナル、湖南線（光州・全州・木浦）はセントラルシティターミナルです。両建物は地下鉄3・7・9号線高速ターミナル駅と地下街（Goto Mall）でつながっています。",
            "行き方 — 地下鉄3・7・9号線 高速ターミナル駅下車 → 1・8番出口方面（京釜線）または湖南線（セントラルシティ）の案内表示に従って移動。どちらも徒歩5〜8分です。"
          ]
        },
        "durH": "{h}時間",
        "durHM": "{h}時間{m}分",
        "durMin": "{m}分",
        "stopNames": {
          "seoul": "ソウル",
          "cheonan": "天安牙山",
          "osong": "五松",
          "daejeon": "大田",
          "gimcheon": "金泉亀尾",
          "dongdaegu": "東大邱",
          "gyeongju": "慶州",
          "ulsan": "蔚山",
          "busan": "釜山",
          "yongsan": "龍山",
          "gongju": "公州",
          "iksan": "益山",
          "jeongeup": "井邑",
          "gwangju": "光州松汀",
          "naju": "羅州",
          "mokpo": "木浦",
          "suseo": "水西"
        },
        "stationNames": {
          "seoul": "ソウル",
          "cheonan": "天安牙山",
          "osong": "五松",
          "daejeon": "大田",
          "gimcheon": "金泉亀尾",
          "dongdaegu": "東大邱",
          "gyeongju": "慶州",
          "ulsan": "蔚山",
          "busan": "釜山",
          "yongsan": "龍山",
          "gongju": "公州",
          "iksan": "益山",
          "jeongeup": "井邑",
          "gwangju": "光州松汀",
          "naju": "羅州",
          "mokpo": "木浦",
          "suseo": "水西"
        }
      },
      "ferry": {
        "title": "船便 — 済州・鬱陵島・独島",
        "sub": "釜山・木浦・莞島・麗水から済州へ向かうカーフェリー、浦項・墨湖・江陵・厚浦から鬱陵島へ向かう旅客船、鬱陵島→独島航路を2026年12月21日の運航状況とともに案内します。",
        "verified": "運航情報は2026年12月21日時点（釜山港湾公社・船会社のお知らせ・韓国海洋交通安全公団の運航情報）。冬の東海は悪天候による欠航が多いため、出航前に船会社へ確認してください。",
        "jejuTitle": "済州行きの船便",
        "busanAlertTitle": "釜山港 ↔ 済州 直行便は現在運航していません",
        "busanAlert": "釜山港湾公社のお知らせ（2026年12月）：釜山↔済州の沿岸旅客船は船会社の事情で一時運休中で、再開日は未定です。過去のニュースター号の時刻表を見て釜山港へ行かないでください。代わりに木浦・莞島・麗水・鹿洞・三千浦・珍島発の船便をご利用ください。",
        "altsTitle": "済州への代替航路（木浦・莞島・麗水・鹿洞・三千浦・珍島）",
        "altLink": "公式予約サイト",
        "altCards": {
          "mokpo": {
            "name": "木浦港国際旅客ターミナル → 済州港",
            "tag": "大型カーフェリー・車両積載可",
            "lead": "シーワールド高速フェリーのクイーンジェヌビア・クイーンジェヌビア2・クイーンメアリー。木浦港国際旅客ターミナル（海安路148番街14）発。",
            "shipsNote": "クイーンジェヌビア 01:00（火〜土）・クイーンジェヌビア2 08:30（第1・3・5月曜休航）・クイーンメアリー 14:00",
            "backNote": "済州 → 木浦 13:40・16:45",
            "fareNote": "エコノミー大人片道 ₩35,400（月〜金）・₩38,800（土日）、燃料サーチャージ別。車両積載は軽自動車 ₩108,740から。",
            "tip": "釜山からの代替航路で最も大きなカーフェリー。済州港到着後は市内バスかタクシーを利用します。",
            "link": "https://www.jejudoferry.co.kr/"
          },
          "wando": {
            "name": "莞島港 → 済州港",
            "tag": "高速カーフェリー・約2時間40分",
            "lead": "シルバークラウド・ハンイルゴールドステラ。莞島から済州まで最も短い航路です。",
            "shipsNote": "莞島発 02:30・09:20・15:00",
            "backNote": "済州 → 莞島 08:40・16:00・19:30",
            "fareNote": "運賃・車両積載は船会社の予約画面でご確認ください。",
            "tip": "釜山から莞島まで車で約3時間。海の時間を短くしたいときに。",
            "link": "https://island.theksa.co.kr/"
          },
          "yeosu": {
            "name": "麗水エキスポ港 → 済州港",
            "tag": "カーフェリー・約5時間50分",
            "lead": "ゴールドステラ。麗水エキスポ旅客ターミナル発で、日曜日は運航しません。",
            "shipsNote": "麗水発 01:20",
            "backNote": "済州 → 麗水 夜間運航",
            "fareNote": "運賃は船会社の予約画面でご確認ください。",
            "tip": "KTX麗水エキスポ駅とターミナルが近いです。",
            "link": "https://island.theksa.co.kr/"
          },
          "nokdong": {
            "name": "鹿洞港（高興）→ 済州港",
            "tag": "カーフェリー・約3時間30分〜4時間",
            "lead": "アリオン済州。高興・鹿洞港から毎朝出航します。",
            "shipsNote": "鹿洞発 09:00",
            "backNote": "済州 → 鹿洞 午後出航",
            "fareNote": "3等客室（多人数室）大人 ₩33,200（2026年10月基準）。",
            "tip": "車で済州へ行くとき比較したい航路です。",
            "link": "https://island.theksa.co.kr/"
          },
          "samcheonpo": {
            "name": "三千浦港（泗川）→ 済州港",
            "tag": "夜間カーフェリー・約6時間30分・釜山から最も近い済州行きの港",
            "lead": "オーシャンビスタ済州。三千浦を23:30に出航し翌朝06:00に済州へ。日〜金運航（土曜休航）。",
            "shipsNote": "三千浦発 23:30 → 済州 06:00",
            "backNote": "済州 → 三千浦 14:30",
            "fareNote": "エコノミー大人 ₩48,000（ターミナル利用料・燃料サーチャージ別）。軽自動車積載 ₩130,000から。",
            "tip": "釜山から車で約2時間。車旅行なら全体の移動が最も楽です。",
            "link": "https://island.theksa.co.kr/"
          },
          "jindo": {
            "name": "珍島港 → 済州港",
            "tag": "高速船・約1時間30分〜2時間・運航終了予定",
            "lead": "サンタモニカ（シーワールド）。最短の航路ですが、シーワールドが2026年12月31日での運航終了を通知しました。",
            "shipsNote": "珍島発 08:00・13:30",
            "backNote": "済州 → 珍島 15:00",
            "fareNote": "運賃は船会社の予約画面でご確認ください。",
            "tip": "2026年12月31日以降の珍島発は計画しないでください。木浦・莞島発を確認しましょう。",
            "link": "https://island.theksa.co.kr/"
          }
        },
        "ulleungTitle": "鬱陵島・独島の船便",
        "ulleungAlertTitle": "2026年12月21日現在 — 浦項発の大型船2隻がともに運休中",
        "ulleungAlert": "ニューシーダオパール号は12月14日、浦項迎日湾港に停泊中に岸壁と衝突して船体が損傷し修理中（12月31日再開目標）、エルドラドエクスプレス号は12月9日から定期点検・修理中です。代替投入された独島ドリーム号は12月17日から高波で止まっていましたが、12月22日に運航再開予定（22日分は完売）です。墨湖・江陵・厚浦の航路も下記のとおり運航していません。出航前に船会社またはKSA旅客船予約で必ずご確認ください。",
        "portsTitle": "鬱陵島行きの出航港（冬）",
        "portStatus": {
          "winter-reverse": "運航中（冬季時刻表）",
          "repair": "船舶修理のため運休（12月31日再開目標）",
          "winter-off": "冬季運休（春再開予定）",
          "stopped": "運航停止（再開日未定）",
          "closed": "運航終了（事業廃業）"
        },
        "ports": {
          "pohang-daejeo": {
            "name": "浦項旧港・浦項旅客船ターミナル → 鬱陵 道洞港（日により沙洞港）",
            "tag": "大低フェリー エルドラドエクスプレス号・高速船・車両不可",
            "lead": "3,158トン級双胴高速船（定員970名）。片道約2時間50分。冬（12月1日〜1月3日）は逆運航で鬱陵09:00 → 浦項11:50、浦項13:30 → 鬱陵16:20の運航です。",
            "fare": "エコノミー ₩81,000（燃料サーチャージ ₩14,300別）・ビジネス ₩121,500・ファースト ₩171,500。冬季に1泊以上する観光客（外国人含む）は70%割引（2027年2月28日まで、電話予約1899-8114）。",
            "phone": "大低フェリー 1899-8114",
            "link": "https://daezer.com/main/main.html"
          },
          "pohang-cruise": {
            "name": "浦項迎日湾港 → 鬱陵 沙洞港",
            "tag": "鬱陵クルーズ ニューシーダオパール号・19,988トン カーフェリー・車両積載可",
            "lead": "定員1,170名。23:00出航、翌朝06:00ごろ鬱陵沙洞港着。復路は沙洞12:00 → 浦項18:30。夜行なのでベッド客室で眠って朝に到着します。",
            "fare": "6人室（In）₩81,500（燃料サーチャージ ₩14,400別）・6人室（Sea）₩87,500・4人室（In）₩108,500・4人室（Sea）₩119,500。",
            "phone": "鬱陵クルーズ 1533-3370",
            "link": "https://www.ulcruise.co.kr/"
          },
          "mukho": {
            "name": "墨湖港（東海）→ 鬱陵 道洞港",
            "tag": "シースポビル シースター1号・高速船・車両不可",
            "lead": "定員442名。片道約2時間40分。毎年冬（11月〜翌年3月末）運休し春に再開します。2026〜27年冬の再開日はまだ発表されていません。",
            "fare": "運航時：大人片道 ₩65,500（ターミナル利用料込、燃料サーチャージ別）。",
            "phone": "シースポビル 1577-8665",
            "link": "https://seaspovill.co.kr/"
          },
          "gangneung": {
            "name": "江陵港 → 鬱陵 苧洞港",
            "tag": "シースポビル シースター5号・高速船・運航停止中",
            "lead": "片道約3時間。2025年11月に漁港施設の使用問題で運航が止まり、2026年11月25日に裁判所が江陵市の処分を取り消す判決を出しましたが、再開日はまだ示されていません。",
            "fare": "再開時：大人一般席 ₩66,500。",
            "phone": "シースポビル 1577-8665",
            "link": "https://seaspovill.co.kr/"
          },
          "hupo": {
            "name": "厚浦港（蔚珍）→ 鬱陵 沙洞港",
            "tag": "H海運 鬱陵サンフラワークルーズ号・運航終了",
            "lead": "2025年9月から運航が止まり、2026年2月に海上旅客運送事業の廃業届が受理されました。現在定期旅客船はありません。",
            "fare": "—",
            "phone": "—",
            "link": "https://island.theksa.co.kr/"
          }
        },
        "portLabels": {
          "dep": "出航",
          "back": "復路出航",
          "dur": "所要",
          "fare": "運賃",
          "phone": "予約",
          "status": "現在の状況"
        },
        "dokdoTitle": "鬱陵島 ↔ 独島 旅客船",
        "dokdo": {
          "name": "独島クルーズ（沙洞港発）",
          "tag": "鬱陵クルーズ クイーンスター2号・往復約4時間・独島滞在30分",
          "lead": "独島は鬱陵島を経由しなければ行けず、鬱陵島（沙洞港・苧洞港・道洞港）発の日帰り往復船のみ運航します。鬱陵クルーズの独島クルーズ（クイーンスター2号、定員444名）は沙洞港から1便06:40、2便14:45に出航します（季節・運航調整で変更され、2026年12月は08:00出航で運航）。",
          "season": "運航期間：通常3月15日〜11月15日ごろ（船会社ごとに決定）。2026年12月現在、独島クルーズ（沙洞港）が運航中で、サンライズ号（苧洞）・シースポビル（道洞）は季節日程に従って運航します。",
          "fare": "大人 ₩63,500（ターミナル利用料込、燃料サーチャージ別）・小人 ₩31,750・敬老 ₩51,100",
          "conditionsTitle": "入島条件・注意事項",
          "conditions": [
            "別途の入島許可は不要で、乗車券を買えば船会社が入島届を代行提出します。1回の入島は470名まで。",
            "観光客は独島の東島接岸場の区域内のみ見学でき（滞在20〜30分）、西島や灯台の上には上がれません。",
            "波が高いと接岸できず、島に降りられず周囲を回る周遊観覧に変わる場合があります。",
            "乗船時に旅券（外国人）など実物の身分証明書が必須です。なければ乗船を断られます。ペットは乗船不可。",
            "船酔いしやすい方は酔い止めを用意し、海が比較的穏やかな午前便を選びましょう。",
            "鬱陵島に着いた初日か天気の良い日の午前便を予約しておくと、接岸できなかった場合に再挑戦の余地があります。",
            "外国人は予約時に旅券のローマ字氏名・生年月日・旅券番号をそのまま記入します。KSA旅客船予約（island.theksa.co.kr）は韓国語中心なので、船会社の電話（1533-3370）やKTX連携予約も併用しましょう。"
          ],
          "phone": "鬱陵クルーズ 1533-3370",
          "link": "https://www.ulcruise.co.kr/www/ulleungdo/tourism/dokdo"
        },
        "bookTitle": "船便の予約先・注意事項",
        "bookLinks": {
          "ksa": "KSA旅客船予約（旧・行ってみたい島）",
          "jejudoferry": "済州島の船便（木浦・珍島）",
          "seaferry": "シーワールド高速フェリー",
          "ulcruise": "鬱陵クルーズ",
          "daejeo": "大低フェリー",
          "seaspovill": "シースポビル",
          "busanport": "釜山港湾公社 運航情報",
          "komsa": "海洋交通安全公団 リアルタイム運航状況"
        },
        "bookRows": [
          "KSA旅客船予約 — island.theksa.co.kr（旧・行ってみたい島。旧 island.haewoon.co.kr は統合）またはKSA旅客船予約アプリ。全国100余りの島の航路をまとめて検索・予約できます。非会員予約は携帯電話の本人認証が必要で、英語画面の切替は不完全な場合があるため、船会社の電話やターミナル窓口も併用してください。",
          "済州（木浦・莞島・珍島）— シーワールド高速フェリー（seaferry.co.kr、済州島の船便 jejudoferry.co.kr）で予約。莞島・麗水・鹿洞・三千浦の航路はKSA旅客船予約または船会社で。",
          "鬱陵島・独島 — 大低フェリー（daezer.com）、鬱陵クルーズ（ulcruise.co.kr）、シースポビル（seaspovill.co.kr）の公式サイト・電話・ターミナル窓口。KTX連携予約もあり、浦項駅から船まで直接つなげられます。",
          "乗船券とともに実物の身分証明書（外国人は旅券）を必ず携帯してください。出航30分〜1時間前までにターミナルに着き、発券を済ませます。",
          "冬の東海（鬱陵島・独島）は高波で欠航が多いです。出航前日と当日朝に船会社・海洋交通安全公団のリアルタイム運航状況（komsa.or.kr）で確認し、帰る日の後ろに予定を詰めないようにしましょう。",
          "車を積んで済州へ行くには、旅客乗船券とは別に車両積載の予約が必要です。船ごとに受付締切が違うので出航1〜1時間30分前に到着してください。"
        ]
      },
      "search": {
        "button": "検索",
        "title": "サイト全体を検索",
        "placeholder": "空港・名所・駅・バス・船便を検索（例：弘大、釜山駅、景福宮）",
        "hint": "空港、ソウルの拠点・名所、地下鉄駅、KTX駅・路線、高速バス、船便、入国チェックリストをまとめて検索します。",
        "results": "{n}件の結果",
        "noResults": "「{q}」に一致する項目はありません。別のキーワードで検索してください。",
        "prompt": "キーワードを入力すると結果が表示されます。",
        "close": "閉じる",
        "openAria": "サイト検索を開く",
        "types": {
          "airport": "空港",
          "section": "案内",
          "hub": "ソウル拠点・名所",
          "subway": "地下鉄駅",
          "rail": "列車",
          "bus": "高速バス",
          "ferry": "船便",
          "jeju": "済州",
          "checklist": "チェックリスト",
          "place": "ターミナル地図",
          "transit": "交通カード",
          "essential": "お役立ち",
          "gmp": "金浦空港"
        }
      },
      "sisters": {
        "kicker": "Kトリップ シリーズ",
        "aria": "Kトリップ シリーズのガイド",
        "title": "Kトリップ シリーズ",
        "sub": "Kトリップガイドと一緒に作った他のKガイドです。新しいタブで開きます。",
        "newWin": "新しいタブで開く",
        "visit": "見る",
        "items": {
          "kculture": {
            "emoji": "🎬",
            "no": "Kカルチャー",
            "name": "K-POP＆Kドラマ 聖地ガイド",
            "short": "K-POP・Kドラマ",
            "desc": "事務所ビル・放送局・ドラマ撮影セット16か所を、実際の住所・最寄り駅・営業時間・地図ルートつきで紹介するK-POP・Kドラマファンの聖地マップ。",
            "cta": "聖地ガイドを見る"
          },
          "camping": {
            "emoji": "🏕️",
            "no": "アウトドア",
            "name": "韓国キャンプ・車中泊・釣りマップ",
            "short": "キャンプ・釣り",
            "desc": "韓国全国45か所のキャンプ場・車中泊・野営・釣り・潮干狩り・日の出スポットを地域地図と現地写真で探せる国内旅行マップ（韓国語）。",
            "cta": "キャンプマップを見る"
          }
        }
      },
      "maintabs": {
        "aria": "ガイドのタブ",
        "items": {
          "arrival": {
            "emoji": "✈️",
            "label": "空港到着",
            "sub": "動画・チェック・マップ"
          },
          "seoul": {
            "emoji": "🏙️",
            "label": "ソウル・済州",
            "sub": "名所・エリア・行き方"
          },
          "transit": {
            "emoji": "🚄",
            "label": "KTX・バス・船",
            "sub": "列車・高速バス・船便"
          },
          "metro": {
            "emoji": "🚇",
            "label": "地下鉄・ヒント",
            "sub": "路線図・交通カード・持ち物"
          },
          "sister": {
            "emoji": "🌐",
            "label": "Kシリーズ",
            "sub": "他のKガイド"
          }
        },
        "emptyTitle": "金浦空港のページにはまだこの項目がありません",
        "emptyBody": "仁川(ICN)のガイドで確認できます。",
        "emptyCta": "仁川ガイドを見る"
      },
      "flow": {
        "badge": "3D案内",
        "airport": {
          "title": "空港到着から乗車まで、この順番だけ",
          "intro": "到着ロビーから空港鉄道・バスまで、4ステップで案内します。",
          "alt": "空港の3D案内図 — 1F 到着ロビー、両替・SIM・コンビニ・トイレ、エスカレーター、地下の空港鉄道・バス停",
          "steps": [
            {
              "t": "1F 到着ロビーに出ます",
              "d": "入国審査と荷物受け取りを終えると、1F の到着ロビー（Arrival Gate）に出ます。"
            },
            {
              "t": "両替・SIM・コンビニ・トイレはここで",
              "d": "ロビー奥に両替所（Currency Exchange）、SIMカードカウンター、コンビニ、トイレが並んでいます。"
            },
            {
              "t": "エスカレーターで地下1階（B1）へ",
              "d": "ロビー中央のエスカレーターを下りると空港鉄道・バスのフロア。切符や交通カードはB1の発券機で買います。"
            },
            {
              "t": "空港鉄道（AREX）かバス",
              "d": "改札を抜けて空港鉄道（AREX）に乗るか、バス停（Bus Stop）からリムジンバス・市内バスに乗ります。"
            }
          ],
          "note": "金浦空港も同じ順番です — 1F 到着ロビーからエスカレーターで下りると、5号線・9号線・AREX金浦空港駅です。"
        },
        "seoul": {
          "title": "ソウル駅 3D案内 — 2F 待合ホール → 1F KTX → B1 地下鉄",
          "alt": "ソウル駅の3D案内図 — 2F メインコンコース・切符売り場・コンビニ・トイレ、1F KTX ホーム、B1 地下鉄1・4号線・AREX",
          "steps": [
            {
              "t": "2F 待合ホール（Main Concourse）へ",
              "d": "ソウル駅に着いたら、2F のメインコンコースが基準の場所です。"
            },
            {
              "t": "2F で切符・コンビニ・トイレ",
              "d": "切符売り場（Ticket Office）で KTX の切符を買い、コンビニやトイレに寄ってからエスカレーターで下りましょう。"
            },
            {
              "t": "エスカレーターで 1F KTX ホームへ",
              "d": "1F の KTX ホームに下り、列車と号車を確認して乗ります。"
            },
            {
              "t": "乗り換えは B1 地下鉄1・4号線・AREX",
              "d": "B1 の地下鉄乗り換えフロアへ下り、改札を抜けて地下鉄1・4号線か空港鉄道（AREX）に乗り換えます。"
            }
          ],
          "note": "2F・1F・B1 はエスカレーターで直接つながっています。"
        },
        "busan": {
          "title": "釜山駅 3D案内 — KTX ホーム → 2F 待合ホール → 1F 地下鉄1号線・市内バス",
          "alt": "釜山駅の3D案内図 — KTX ホーム、2F メインホール・切符売り場・コンビニ・トイレ、1F 地下鉄1号線・市内バス停",
          "steps": [
            {
              "t": "KTX を降りてホームへ",
              "d": "釜山駅の KTX ホームに降りると、目の前にエスカレーターがあります。"
            },
            {
              "t": "エスカレーターで 2F メインホールへ",
              "d": "2F メインホール（Main Hall 2F）には切符売り場、コンビニ、トイレ、待合席があります。"
            },
            {
              "t": "2F で用事を済ませたら下へ",
              "d": "切符の変更やコンビニ・トイレに寄ったら、エスカレーターで 1F に下ります。"
            },
            {
              "t": "1F は地下鉄1号線・市内バス",
              "d": "地下鉄1号線（Subway Line 1）の表示に従って下りるか、駅前の市内バス停（City Bus Stop）からバスに乗ります。"
            }
          ],
          "note": "釜山駅は KTX が 1F、メインホールが 2F です — ソウル駅とは逆の順番なのでご注意ください。"
        }
      },
      "totop": "ページの先頭へ",
      "series": {
        "aria": "Kトリップ シリーズのガイド",
        "kicker": "Kトリップ シリーズ",
        "home": {
          "emoji": "✈️",
          "name": "空港・交通"
        }
      }
    },
    "zh": {
      "meta": {
        "title": "K-Trip 韩国旅行指南 (K-Trip Guide) — 仁川机场·首尔指南"
      },
      "brandSub": "K-Trip Guide",
      "langAria": "语言",
      "airportLabel": "机场",
      "tabs": {
        "icn": {
          "city": "仁川",
          "full": "仁川国际机场",
          "chip": "仁川机场"
        },
        "gmp": {
          "city": "金浦",
          "full": "金浦国际机场",
          "chip": "金浦机场"
        },
        "cju": {
          "city": "济州",
          "full": "济州国际机场",
          "chip": "济州"
        }
      },
      "jump": {
        "aria": "本页内容",
        "items": [
          "视频",
          "清单",
          "航站楼地图",
          "去首尔",
          "首尔主要地区",
          "地铁线路",
          "火车·高速巴士",
          "轮渡",
          "交通卡",
          "实用推荐",
          "K-Trip 系列"
        ]
      },
      "verifiedChip": "已对照航空与铁路官方页面核对 · 2026年12月",
      "hero": {
        "kicker": "仁川国际机场 · ICN",
        "h1a": "刚落地仁川？",
        "h1b": "「落地5分钟」清单帮你搞定。",
        "lead": "换钱、SIM 卡、T-money 交通卡、去首尔的列车——T1、T2 去哪里办，一目了然。",
        "stats": [
          {
            "big": "43 / 51分钟",
            "label": "机场铁路直通车到首尔站 — T1 / T2"
          },
          {
            "big": "₩13,000",
            "label": "直通车成人票"
          },
          {
            "big": "5步",
            "label": "从入境到上车的清单"
          }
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
              "友利银行 — 24 小时，6号、11号出口附近",
              "24 小时 ATM — 4、6、9、11号出口附近；地下1层机场铁路售票机旁也有",
              "白天（06:00–22:00）：韩亚 4号出口附近 · KB 9号出口附近"
            ],
            "t2": [
              "友利银行 — 24 小时，7号出口附近",
              "24 小时 ATM — 3、7号出口附近；地下1层东侧友利银行内也有",
              "白天（06:00–22:00）：KB 1–2号出口之间 · 韩亚 4号出口附近 · 韩亚 10号出口附近"
            ]
          },
          {
            "id": "sim",
            "no": "2",
            "title": "联网 — SIM 卡与 eSIM",
            "lead": "运营商柜台在 1 层，备好护照。",
            "t1": [
              "A大厅附近 — KT · SKT · LG U+（06:00–22:00）",
              "F大厅附近 — KT · SKT · LG U+（24 小时）"
            ],
            "t2": [
              "4号出口附近 — KT（24 小时）· LG U+（24 小时）",
              "7号出口附近 — SKT（24 小时）· LG U+（06:00–22:00）"
            ],
            "aff": "esim"
          },
          {
            "id": "tmoney",
            "no": "3",
            "title": "买 T-money 交通卡 — 24 小时便利店",
            "lead": "卡费约 3,000–5,000 韩元，需另行充值（多用现金）。",
            "t1": [
              "CU — B、E大厅附近，2号、13号出口附近（均 24 小时）"
            ],
            "t2": [
              "GS25 — A大厅附近（24 小时）",
              "CU — 10号出口附近、1层中央、地下1层交通中心（均 24 小时）"
            ],
            "tip": "没现金？地下1层机场铁路站的自助售货机有预充值 T-money 卡 15,000 韩元（卡费 5,000 + 余额 10,000），可用现金或信用卡付款。",
            "warn": "气候同行卡（短期券）在仁川机场不卖也不能充值——先买 T-money。"
          },
          {
            "id": "luggage",
            "no": "4",
            "title": "寄存行李",
            "lead": "行李寄存柜台在 3 层（出发层）或 1 号门附近。",
            "t1": [
              "Jimcari — 3 层 B 值机柜台附近（07:00–21:00）",
              "Jimcari — 3 层 N 值机柜台附近（24 小时）"
            ],
            "t2": [
              "韩进快递（Hanjin Express）— 1 层 1 号门附近，西端（07:00–21:00）",
              "行李寄存 — 1 层 10 号出口附近（07:00–21:00）",
              "韩进快递（Hanjin Express）— 3 层 1 号门附近，西端（24 小时）"
            ]
          },
          {
            "id": "transit",
            "no": "5",
            "title": "去坐车 — 地下1层交通中心",
            "lead": "两个航站楼的机场铁路都在地下 1 层。",
            "t1": [
              "机场铁路直通·普通列车 — 地下1层交通中心",
              "机场巴士 — 1层 3–13 号站台 · 1层有售票柜台和 24 小时售票机"
            ],
            "t2": [
              "机场铁路直通·普通列车 — 地下1层交通中心",
              "机场巴士 — 地下1层巴士客运站 6–44 号站台 · 售票柜台 04:00–24:00，地下1层有 24 小时售票机"
            ]
          }
        ],
        "affLabel": "在 Klook 查看韩国 eSIM"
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
        "floorStrip": {
          "t1": "地下1层：机场铁路 · 1层门外：机场巴士 3–13 号站台 · 3层：值机与行李寄存",
          "t2": "地下1层：机场铁路 · 机场巴士 6–44 号站台 · CU（中央）· 3层：值机与行李寄存"
        },
        "places": {
          "t1": [
            {
              "id": "t1-ex-woori",
              "cat": "exchange",
              "floor": "1F",
              "time": "24小时",
              "name": "友利银行",
              "where": "6号、11号出口附近"
            },
            {
              "id": "t1-ex-hana",
              "cat": "exchange",
              "floor": "1F",
              "time": "06:00–22:00",
              "name": "韩亚银行",
              "where": "4号出口附近 · E 大厅行李提取处内也有"
            },
            {
              "id": "t1-ex-kb",
              "cat": "exchange",
              "floor": "1F",
              "time": "06:00–22:00",
              "name": "KB国民银行",
              "where": "9号出口附近"
            },
            {
              "id": "t1-ex-kb-duty",
              "cat": "exchange",
              "floor": "1F",
              "time": "24小时",
              "name": "KB国民银行（免税区）",
              "where": "B 大厅附近免税区"
            },
            {
              "id": "t1-atm-public",
              "cat": "atm",
              "floor": "1F",
              "time": "24小时",
              "name": "公共 ATM",
              "where": "4、6、9、11号出口附近"
            },
            {
              "id": "t1-atm-b1",
              "cat": "atm",
              "floor": "B1",
              "time": "24小时",
              "name": "公共 ATM",
              "where": "机场铁路普通列车售票机旁"
            },
            {
              "id": "t1-sim-a",
              "cat": "sim",
              "floor": "1F",
              "time": "06:00–22:00",
              "name": "KT · SKT · LG U+",
              "where": "A 大厅附近"
            },
            {
              "id": "t1-sim-f",
              "cat": "sim",
              "floor": "1F",
              "time": "24小时",
              "name": "KT · SKT · LG U+",
              "where": "F 大厅附近"
            },
            {
              "id": "t1-cv-b",
              "cat": "convenience",
              "floor": "1F",
              "time": "24小时",
              "name": "CU",
              "where": "B 大厅附近"
            },
            {
              "id": "t1-cv-e",
              "cat": "convenience",
              "floor": "1F",
              "time": "24小时",
              "name": "CU",
              "where": "E 大厅附近"
            },
            {
              "id": "t1-cv-2",
              "cat": "convenience",
              "floor": "1F",
              "time": "24小时",
              "name": "CU",
              "where": "2号出口附近"
            },
            {
              "id": "t1-cv-13",
              "cat": "convenience",
              "floor": "1F",
              "time": "24小时",
              "name": "CU",
              "where": "13号出口附近"
            },
            {
              "id": "t1-lug-b",
              "cat": "luggage",
              "floor": "3F",
              "time": "07:00–21:00",
              "name": "Jimcari 行李寄存",
              "where": "B 值机柜台附近"
            },
            {
              "id": "t1-lug-n",
              "cat": "luggage",
              "floor": "3F",
              "time": "24小时",
              "name": "Jimcari 行李寄存",
              "where": "N 值机柜台附近"
            },
            {
              "id": "t1-wc-1f",
              "cat": "restroom",
              "floor": "1F",
              "time": "",
              "name": "洗手间",
              "where": "每个到达大厅（A–F）附近"
            },
            {
              "id": "t1-wc-b1",
              "cat": "restroom",
              "floor": "B1",
              "time": "",
              "name": "洗手间",
              "where": "地下1层交通中心"
            },
            {
              "id": "t1-info-5",
              "cat": "info",
              "floor": "1F",
              "time": "24小时",
              "name": "问询处",
              "where": "5号出口附近"
            },
            {
              "id": "t1-info-10",
              "cat": "info",
              "floor": "1F",
              "time": "24小时",
              "name": "问询处",
              "where": "10号出口附近"
            },
            {
              "id": "t1-businfo",
              "cat": "info",
              "floor": "1F",
              "time": "06:00–22:00 · 24小时",
              "name": "机场巴士问询",
              "where": "11号出口（06:00–22:00）· 9号出口（24 小时）"
            },
            {
              "id": "t1-arex",
              "cat": "transit",
              "floor": "B1",
              "time": "",
              "name": "机场铁路（AREX）直通·普通列车",
              "where": "地下1层交通中心"
            },
            {
              "id": "t1-bus",
              "cat": "transit",
              "floor": "1F",
              "time": "",
              "name": "机场巴士",
              "where": "1 层 3–13 号站台 · 1 层有售票柜台和 24 小时售票机"
            }
          ],
          "t2": [
            {
              "id": "t2-ex-woori",
              "cat": "exchange",
              "floor": "1F",
              "time": "24小时",
              "name": "友利银行",
              "where": "7号出口附近"
            },
            {
              "id": "t2-ex-kb",
              "cat": "exchange",
              "floor": "1F",
              "time": "06:00–22:00",
              "name": "KB国民银行",
              "where": "1、2 号出口之间"
            },
            {
              "id": "t2-ex-hana4",
              "cat": "exchange",
              "floor": "1F",
              "time": "06:00–22:00",
              "name": "韩亚银行",
              "where": "4号出口附近"
            },
            {
              "id": "t2-ex-hana10",
              "cat": "exchange",
              "floor": "1F",
              "time": "06:00–22:00",
              "name": "韩亚银行",
              "where": "10号出口附近"
            },
            {
              "id": "t2-atm-37",
              "cat": "atm",
              "floor": "1F",
              "time": "24小时",
              "name": "公共 ATM",
              "where": "3、7号出口附近"
            },
            {
              "id": "t2-atm-b1",
              "cat": "atm",
              "floor": "B1",
              "time": "24小时",
              "name": "公共 ATM",
              "where": "地下1层东侧 友利银行网点内"
            },
            {
              "id": "t2-sim-4",
              "cat": "sim",
              "floor": "1F",
              "time": "24小时",
              "name": "KT · LG U+",
              "where": "4号出口附近"
            },
            {
              "id": "t2-sim-7",
              "cat": "sim",
              "floor": "1F",
              "time": "24小时 · LG U+ 06:00–22:00",
              "name": "SKT · LG U+",
              "where": "7号出口附近"
            },
            {
              "id": "t2-cv-a",
              "cat": "convenience",
              "floor": "1F",
              "time": "24小时",
              "name": "GS25",
              "where": "A 大厅附近"
            },
            {
              "id": "t2-cv-10",
              "cat": "convenience",
              "floor": "1F",
              "time": "24小时",
              "name": "CU",
              "where": "10号出口附近"
            },
            {
              "id": "t2-cv-center",
              "cat": "convenience",
              "floor": "1F",
              "time": "24小时",
              "name": "CU",
              "where": "1 层中央"
            },
            {
              "id": "t2-cv-b1",
              "cat": "convenience",
              "floor": "B1",
              "time": "24小时",
              "name": "CU",
              "where": "地下1层交通中心（中央）"
            },
            {
              "id": "t2-lug-g1-1f",
              "cat": "luggage",
              "floor": "1F",
              "time": "07:00–21:00",
              "name": "韩进快递行李寄存",
              "where": "1 号门附近（西端）"
            },
            {
              "id": "t2-lug-10",
              "cat": "luggage",
              "floor": "1F",
              "time": "07:00–21:00",
              "name": "行李寄存",
              "where": "10 号出口附近"
            },
            {
              "id": "t2-lug-g1-3f",
              "cat": "luggage",
              "floor": "3F",
              "time": "24小时",
              "name": "韩进快递行李寄存",
              "where": "1 号门附近（西端）"
            },
            {
              "id": "t2-wc-1f",
              "cat": "restroom",
              "floor": "1F",
              "time": "",
              "name": "洗手间",
              "where": "1 层到达区"
            },
            {
              "id": "t2-wc-b1",
              "cat": "restroom",
              "floor": "B1",
              "time": "24小时",
              "name": "洗手间",
              "where": "地下1层交通中心"
            },
            {
              "id": "t2-info",
              "cat": "info",
              "floor": "1F",
              "time": "",
              "name": "问询处（2 处）",
              "where": "1 层到达大厅"
            },
            {
              "id": "t2-arex",
              "cat": "transit",
              "floor": "B1",
              "time": "",
              "name": "机场铁路（AREX）直通·普通列车",
              "where": "地下1层交通中心"
            },
            {
              "id": "t2-bus",
              "cat": "transit",
              "floor": "B1",
              "time": "",
              "name": "机场巴士客运站",
              "where": "地下1层 6–44 号站台 · 售票柜台 04:00–24:00 · 24 小时售票机"
            }
          ]
        }
      },
      "seoul": {
        "title": "去首尔 — 机场铁路 vs 机场大巴",
        "sub": "从仁川进首尔的三条路。按住宿位置和行李多少来选。",
        "cols": [
          "AREX 直通车",
          "AREX 普通列车",
          "机场大巴"
        ],
        "colTags": [
          "最快",
          "最便宜",
          "离酒店近"
        ],
        "rowLabels": [
          "到首尔站",
          "成人票价",
          "座位与车票",
          "停靠站",
          "上车地点",
          "首班 / 末班",
          "班次",
          "适合"
        ],
        "rows": [
          [
            "T1 43 分钟 · T2 51 分钟",
            "T1 59 分钟 · T2 66 分钟（部分车次 +2–6 分钟）",
            "看路况 — 查一下你的线路"
          ],
          [
            "₩13,000（儿童 ₩9,500）",
            "用 T-money：T1 ₩4,750 · T2 ₩5,350（单程票 +₩100，₩500 押金到站退还）",
            "₩17,000–18,000（因线路而异）"
          ],
          [
            "指定座位。需单独购票 — 不能用 T-money",
            "自由座位。刷 T-money 即可",
            "在柜台或自助售票机买票 — 不能直接刷 T-money 上车"
          ],
          [
            "直达不停",
            "金浦机场 · 麻谷渡口（Magongnaru）· DMC · 弘大入口 · 孔德 · 首尔站",
            "离酒店近的站点 — 见下方线路"
          ],
          [
            "地下1层交通中心 — 直通车服务台",
            "地下1层交通中心 — 普通列车闸口",
            "T1：1层 3–13 号站台 · T2：地下1层 6–44 号站台"
          ],
          [
            "机场出发：首班 T2 05:16 · T1 05:24 / 末班 T2 22:40 · T1 22:48",
            "查看所在车站的时刻表",
            "因线路而异 — 在 airport.kr 巴士搜索查看"
          ],
          [
            "每天56班 · 11:00–18:00 平均约35分钟一班",
            "比直通车更密",
            "因线路而异"
          ],
          [
            "到首尔站最快；行李多最省心",
            "最便宜；去弘大、孔德很方便（在弘大下车）",
            "酒店附近有停靠站的时候"
          ]
        ],
        "quickTitle": "快速选择",
        "quick": [
          "到首尔站最省钱 → 普通列车（T1 ₩4,750）",
          "最快、保证有座 → 直通车（T1 43 分钟）",
          "住弘大或孔德 → 普通列车，直接在那下车",
          "酒店附近有大巴站 → 看下方线路"
        ],
        "routesTitle": "机场大巴线路与乘车点",
        "routeCols": [
          "目的地",
          "线路",
          "T1 站台",
          "T2 站台",
          "成人"
        ],
        "routeNote": "T1 的站台号是巴士站台号，不是出口号。依据运营公司与 airport.kr 线路页面（2026年12月）——当天请在 airport.kr → 巴士搜索再次确认。",
        "routes": [
          {
            "dest": "明洞",
            "no": "6015",
            "t1": "5 (5B-2)",
            "t2": "28",
            "fare": "₩17,000",
            "via": "明洞站终点 · 经忠正路、孔德、麻浦"
          },
          {
            "dest": "江南 · COEX · 三成站",
            "no": "6703",
            "t1": "3 (3B)",
            "t2": "19",
            "fare": "₩18,000",
            "via": "经新论岘、奉恩寺、三成站、驿三、论岘"
          },
          {
            "dest": "驿三 · 江南站 · 高速巴士客运站",
            "no": "6020",
            "t1": "4 (4A/4B)",
            "t2": "16",
            "fare": "₩17,000",
            "via": "驿三站终点 · 经江南、教大、高速巴士客运站"
          },
          {
            "dest": "蚕室站",
            "no": "6200",
            "t1": "4 (4A/4B)",
            "t2": "14",
            "fare": "₩17,000",
            "via": "蚕室站终点 · 经千户、江东区厅"
          },
          {
            "dest": "三成站（城市机场）",
            "no": "6103",
            "t1": "7",
            "t2": "21",
            "fare": "₩18,000",
            "via": "直达三成站 · COEX（城市机场）"
          },
          {
            "dest": "往十里站",
            "no": "6010",
            "t1": "5",
            "t2": "32",
            "fare": "₩17,000",
            "via": "经汉南、东部二村"
          },
          {
            "dest": "清凉里站",
            "no": "6002",
            "t1": "6",
            "t2": "30",
            "fare": "₩17,000",
            "via": "经东大门、钟路、新村、合井"
          },
          {
            "dest": "新道林 · 木洞",
            "no": "6018",
            "t1": "5",
            "t2": "32",
            "fare": "₩17,000",
            "via": "经梧木桥、木洞"
          }
        ]
      },
      "transit": {
        "title": "T-money vs 气候同行卡",
        "sub": "在机场该买哪张交通卡——以及那张在机场买不到的卡。",
        "cols": [
          "T-money",
          "气候同行卡（短期券）"
        ],
        "colTags": [
          "机场能买到",
          "仅限首尔"
        ],
        "rowLabels": [
          "是什么",
          "价格",
          "在仁川机场能买吗？",
          "在机场能坐机场铁路吗？",
          "使用范围",
          "外国游客怎么付",
          "何时开始",
          "适合"
        ],
        "rows": [
          [
            "储值卡 — 按次扣费",
            "1–7 天内首尔地铁、市内公交不限次乘坐"
          ],
          [
            "卡费约 ₩3,000–5,000 + 充值",
            "卡费 ₩3,000 + 1天 ₩5,000 · 2天 ₩8,000 · 3天 ₩10,000 · 5天 ₩15,000 · 7天 ₩20,000"
          ],
          [
            "在 24 小时 CU / GS25 有售。地下1层机场铁路站自助售货机有预充值卡 ₩15,000（卡费 ₩5,000 + 余额 ₩10,000），可用现金或信用卡。",
            "仁川机场不卖也不能充值。要到首尔地铁 1–8 号线车站的自助机器，或首尔市内便利店购买。"
          ],
          [
            "可以 — 普通列车（直通车需另购车票）",
            "不可以 — 不能在机场上车。只能从首尔方向乘车、在 T1/T2 下车。直通车、大巴、广域巴士都不适用。"
          ],
          [
            "全国的地铁、公交、出租车、便利店",
            "仅限首尔地铁和首尔市内·社区公交。新盆唐线、GTX、首尔以外的地铁、机场/广域巴士不适用。"
          ],
          [
            "充值多用现金。机场的预充值卡可用信用卡。",
            "2026 年 3 月起，1–8 号线自助机器接受海外发行的 Visa/Master（约 3.7% 手续费）。安卓 12 以上可用手机卡，iPhone 只能实体卡。"
          ],
          [
            "充值后立刻生效",
            "充值当天就是第 1 天 — 不能提前充值"
          ],
          [
            "在首尔 1–2 天，或要坐机场大巴、出租车",
            "在首尔 3 天以上，每天坐 2 次以上"
          ]
        ],
        "warn": "在仁川机场买不到、也充不了气候同行卡，而且不能刷卡坐机场铁路。先买 T-money。",
        "buyTitle": "在机场哪里买 T-money",
        "buyRows": [
          "24 小时 CU / GS25 — T1：B、E 大厅，2、13 号出口 · T2：A 大厅，10 号出口，1 层中央，地下 1 层中央",
          "地下 1 层机场铁路站自助售货机 — 预充值卡 ₩15,000（卡费 ₩5,000 + 余额 ₩10,000）· 现金或信用卡"
        ],
        "breakTitle": "按地铁基本票价 ₩1,550 算回本点",
        "breakRows": [
          "1天 ₩5,000 ≈ 3.2 次",
          "3天 ₩10,000 ≈ 6.5 次（每天约 2.2 次）",
          "5天 ₩15,000 ≈ 9.7 次（每天约 1.9 次）",
          "7天 ₩20,000 ≈ 12.9 次（每天约 1.8 次）"
        ],
        "breakNote": "不含卡费（₩3,000）。首尔地铁基本票价约 ₩1,550（2026 年）。",
        "rule": "简单判断：在首尔 1–2 天，或要坐机场大巴、出租车 → T-money。3 天以上、每天坐 2 次以上 → 气候同行卡。"
      },
      "cards": {
        "title": "旅行实用推荐",
        "sub": "落地前值得先订好的几样东西。",
        "badge": "Klook 合作链接",
        "items": [
          {
            "tag": "eSIM",
            "title": "韩国 eSIM — 落地那一刻就上线",
            "text": "出发前安装，落地后打开即可。不用在运营商柜台排队。",
            "cta": "查看 eSIM 套餐",
            "key": "esim"
          },
          {
            "tag": "AREX",
            "title": "AREX 直通车票 — 43 分钟到首尔站",
            "text": "指定座位，直达不停。需要单独购票（不能用 T-money）。早班车建议提前订。",
            "cta": "预订直通车票",
            "key": "arex"
          },
          {
            "tag": "主题乐园",
            "title": "乐天世界探险乐园门票 — 蚕室室内主题乐园",
            "text": "在 Klook 预订一日通票·After4 综合票。2·8号线蚕室站4号出口地下通道直达。",
            "cta": "查看乐天世界门票",
            "key": "lotteworld"
          },
          {
            "tag": "观景台",
            "title": "乐天世界塔 Seoul Sky 观景台 — 117~123层",
            "text": "在555米的乐天世界塔360度俯瞰首尔。蚕室站1·2号出口，乐天世界购物中心地下1层入口。",
            "cta": "查看 Seoul Sky 门票",
            "key": "seoulsky"
          }
        ],
        "disclosure": "本页面包含合作链接。通过链接预订时，我们可能会在不增加您任何费用的情况下收取少量佣金。"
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
              [
                "地铁与机场铁路",
                "从国内线 1 层西侧乘扶梯下去就是金浦机场站 — 5 号线 · 9 号线 · AREX（金浦黄金线、西海线也在此）"
              ],
              [
                "从金浦机场出发的 AREX 普通列车票价（成人·交通卡）",
                "首尔站 ₩1,750 · 孔德 ₩1,750 · 弘大入口 ₩1,650 · DMC ₩1,650 · 麻谷渡口（Magongnaru）₩1,550"
              ],
              [
                "直通车",
                "AREX 直通车不在金浦机场停靠。"
              ],
              [
                "5 号线",
                "汝矣岛 · 光化门 · 钟路3街 · 东大门历史文化公园 · 奥林匹克公园"
              ],
              [
                "9 号线",
                "堂山 · 汝矣岛 · 高速巴士客运站 · 新论岘 · 综合运动场 · 奥林匹克公园"
              ]
            ]
          },
          {
            "title": "两个航站楼之间",
            "rows": [
              [
                "免费循环巴士",
                "国内线和国际线是两栋楼。旅客+货运 06:00–23:00 · 旅客专用 08:00–23:00。"
              ],
              [
                "班次",
                "旅客专用 12–15 分钟一班 · 旅客+货运 07:00–20:00 每 15–20 分钟（其余时段 25 分钟）。"
              ],
              [
                "在哪里上车",
                "国际线 1 层：出 1 号门右转 → 5 号站台 · 国内线 1 层：出 4 号门左转 → 8 号站台"
              ]
            ]
          },
          {
            "title": "巴士与出租车",
            "rows": [
              [
                "长途巴士",
                "11-1 · 11-2 · 11-3 · 11-4 — 国内线 1 层西侧，1 号门附近"
              ],
              [
                "市内巴士",
                "国内线 1 层东侧 2–6 号站台（终点·开往首尔）· 西侧 9–10 号站台（开往一山·仁川）"
              ],
              [
                "机场大巴",
                "过人行横道对面，12–15 号站台"
              ],
              [
                "出租车",
                "国内线 6、8 号门 → 过人行横道到出租车候车点"
              ]
            ]
          },
          {
            "title": "仁川（ICN）↔ 金浦（GMP）",
            "rows": [
              [
                "AREX 普通列车",
                "T1 → 金浦机场 ₩4,350 · T2 → 金浦机场 ₩4,950（成人·交通卡）。官方页面没有写用时——当天请现场确认。"
              ],
              [
                "直通车",
                "不在金浦机场停靠。"
              ]
            ]
          }
        ],
        "soonTitle": "完整版将加入",
        "soonList": [
          "金浦 5 分钟清单",
          "航站楼地图与巴士站台图",
          "机场大巴线路与票价",
          "ICN ↔ GMP 换乘指南"
        ]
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
              "出门正对面就是市内和市际巴士站台。",
              "夜班巴士 3001 · 3003 · 3004 也停 2、5 号门（3003 仅工作日运行）。",
              "2 号门前有城市观光巴士 1111 — 一日券 ₩12,000 · 单程 ₩5,000 · 周一停运。"
            ]
          },
          {
            "gate": "3",
            "title": "出租车与租车接驳",
            "rows": [
              "过门前的人行横道就是出租车候车点。",
              "租车接驳：从 3 号或 5 号门出去 → 过人行横道 → 跟着「去租车中心」的指示牌 → 确认你所租公司的站台号。"
            ]
          },
          {
            "gate": "4",
            "title": "急行巴士 800 · 800-1 · 801",
            "rows": [
              "4 号门前 ⑤ 急行巴士（和平路）站台 → 西归浦巴士客运站等。",
              "票价 ₩1,300–5,000 · 800 路 06:50–20:15，每 40–80 分钟一班。"
            ]
          },
          {
            "gate": "5",
            "title": "机场大巴 600 · 601 与租车接驳",
            "rows": [
              "出门右转 10 米 → 大巴站台。",
              "600 → 西归浦 KAL 酒店 · 每 50 分钟一班 — 票价 ₩1,300–5,500。",
              "601 → 济州国际会议中心（ICC）· 每 20–60 分钟一班 — 票价 ₩1,300–5,500。",
              "租车接驳也从 3 号或 5 号门出发。"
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
        "verifyList": [
          "各租车公司的接驳站台（问租车公司）",
          "在济州机场哪里买、哪里充值交通卡",
          "行李寄存价格",
          "机场大巴 600 · 601 首末班时间",
          "国际线 1 层与国内线 1 层之间的步行路线"
        ],
        "soonTitle": "完整版将加入",
        "soonList": [
          "济州 5 分钟清单",
          "行李寄存价格与具体位置",
          "机场大巴 600 · 601 时刻表",
          "各租车公司接驳站台",
          "济州机场交通卡购买与充值"
        ]
      },
      "footer": {
        "verified": "已对照机场、AREX 与首尔交通公社官方页面核对（2026 年 12 月）。运营时间、票价和站台可能变动——当天请以现场指示为准。",
        "sourcesTitle": "官方来源",
        "disclosure": "本页面包含合作链接。通过链接预订时，我们可能会在不增加您任何费用的情况下收取少量佣金。",
        "preview": "预览版 · 2026年12月 · K-Trip 韩国旅行指南 (K-Trip Guide)"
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
        "nextList": [
          "按国籍的金浦（GMP）· 济州（CJU）机场视频",
          "德语 · 意大利语 · 俄语版本",
          "新的首尔主要地区，核实一个补充一个"
        ],
        "playerNote": "短视频的图文版 — 10 个画面 + 原声旁白。点时间标记即可跳到对应画面。",
        "playAria": "播放旁白",
        "pauseAria": "暂停旁白",
        "sceneOf": "第 {n} 幅 / 共 {total} 幅"
      },
      "hubs": {
        "title": "去首尔主要地区与景点 — 明洞 · 梨泰院 · 钟路 · 首尔站 · 水西站 · 景福宫 · 63大厦 · 乐天世界塔 · 乐天世界 · 南山塔 · 汉江公园",
        "sub": "从仁川机场（ICN）出发。只列出在官网及公共指南核实过的路线和运营信息，仍在核实中的项目会如实标注。",
        "tabLabel": "首尔主要地区",
        "fromLabel": "ICN 出发",
        "soonTitle": "核实中 · 即将补充",
        "sourceNote": "路线、票价、时间已对照 airport.kr、AREX、首尔交通公社及各巴士公司，景点运营信息已对照国家遗产厅、蓬皮杜中心 韩华、63 SkyPicnic、乐天世界、N首尔塔、首尔市未来汉江本部的官方页面（2026年12月）核实。当天请以现场指示为准。",
        "items": {
          "myeongdong": {
            "name": "明洞",
            "tag": "机场大巴 6015 · AREX＋4 号线",
            "lead": "机场大巴 6015 的终点是明洞站。坐地铁的话，乘 AREX 到首尔站换乘 4 号线。",
            "routes": [
              {
                "label": "机场大巴 6015",
                "time": "视路况而定 — 请查你的线路",
                "fare": "₩17,000",
                "where": "T1：1层 5 号站台（5B-2）· T2：地下1层 28 号站台",
                "note": "明洞站终点 · 经忠正路、孔德、麻浦 · 在售票柜台或自动售票机买票（不能只刷 T-money）。"
              },
              {
                "label": "AREX＋4 号线",
                "time": "AREX 到首尔站 → 4 号线到明洞",
                "fare": "普通列车 T1 ₩4,750 · T2 ₩5,350 · 直通 ₩13,000",
                "where": "AREX：地下1层交通中心 → 首尔站",
                "note": "在首尔站下车，换乘 4 号线（明洞方向）。"
              }
            ],
            "pending": [
              "6015 路首末班时间和站点位置 — 核实中"
            ]
          },
          "itaewon": {
            "name": "梨泰院",
            "tag": "AREX＋6 号线 · 机场大巴 6702",
            "lead": "直达梨泰院的机场大巴 6030 停运中。请乘 AREX 普通列车到孔德换乘 6 号线，或乘 6702 路大巴到梨泰院2洞站。",
            "notice": "机场大巴 6030（汉南洞·梨泰院·龙山）停运中 — 运营公司已公告延长停运至 2027 年 3 月 3 日（2026 年 8 月 27 日通知）。不要在站台等待。",
            "routes": [
              {
                "label": "AREX 普通列车＋6 号线",
                "time": "AREX 到孔德 → 6 号线到梨泰院",
                "fare": "用 T-money T1 ₩4,750 · T2 ₩5,350",
                "where": "地下1层 交通中心 — 普通列车闸口",
                "note": "只坐普通列车：直通列车直达首尔站不停车。孔德站可换乘 5、6 号线 — 换 6 号线（梨泰院方向）。"
              },
              {
                "label": "机场大巴 6702（南山 / 东大门）",
                "time": "机场出发 T1 06:05–23:05 · T2 05:45–22:45 · 每 35–45 分钟",
                "fare": "₩18,000（儿童 ₩12,000）",
                "where": "T1：1层 3B · T2：地下1层 18 号站台",
                "note": "K 机场大巴。机场→市区停靠“梨泰院2洞居民中心”和“南山（首尔君悦酒店）”— 在梨泰院站上坡处。站台号依据 airport.kr 巴士信息（2026年12月）— 当天请看现场指示。"
              }
            ],
            "pending": [
              "从 6702 车站到梨泰院站的步行路线 — 即将补充"
            ]
          },
          "jongno": {
            "name": "钟路",
            "tag": "机场大巴 6002 · AREX＋1 号线",
            "lead": "机场大巴 6002 经钟路开往清凉里站。坐地铁的话，乘 AREX 到首尔站换乘 1 号线。",
            "routes": [
              {
                "label": "机场大巴 6002",
                "time": "",
                "fare": "₩17,000",
                "where": "T1：1层 6 号站台 · T2：地下1层 30 号站台",
                "note": "开往清凉里站 · 经东大门、钟路、新村、合井 · 在售票柜台或自动售票机买票。站台号与票价依据 airport.kr 线路页面（2026年12月）— 当天请再确认。"
              },
              {
                "label": "AREX＋1 号线",
                "time": "AREX 到首尔站 → 1 号线往钟阁·钟路3街方向",
                "fare": "普通列车 T1 ₩4,750 · T2 ₩5,350 · 直通 ₩13,000",
                "where": "AREX：地下1层交通中心 → 首尔站",
                "note": "在首尔站下车，换乘 1 号线。"
              }
            ],
            "pending": [
              "钟路一带 6002 路的具体站名 — 即将补充"
            ]
          },
          "seoul": {
            "name": "首尔站",
            "tag": "AREX 终点 · 1、4 号线 · KTX",
            "lead": "机场铁路的终点就是首尔站，是进入市中心最快、最稳妥的方式。从这里可换乘 1、4 号线和 KTX。",
            "routes": [
              {
                "label": "AREX 直通列车",
                "time": "T1 43 分钟 · T2 51 分钟",
                "fare": "₩13,000（儿童 ₩9,500）",
                "where": "地下1层 交通中心 — 直通列车服务中心",
                "note": "指定座席 · 需另购车票（不可用 T-money）· 机场出发首班 T2 05:16 / T1 05:24，末班 T2 22:40 / T1 22:48 · 每天 56 班，11:00–18:00 平均约 35 分钟一班。"
              },
              {
                "label": "AREX 普通列车",
                "time": "T1 59 分钟 · T2 66 分钟（部分列车 +2–6 分钟）",
                "fare": "用 T-money T1 ₩4,750 · T2 ₩5,350",
                "where": "地下1层 交通中心 — 普通列车闸口",
                "note": "最便宜 · 停靠金浦机场、麻谷渡口、数码媒体城、弘大入口、孔德、首尔站 · 单程票 +₩100，₩500 押金在到达站退还。"
              },
              {
                "label": "首尔站换乘",
                "time": "",
                "fare": "",
                "where": "1 号线 · 4 号线 · KTX · 京义线",
                "note": "去市厅、明洞、东大门方向，在这里换乘 1 号线或 4 号线。"
              }
            ],
            "pending": [
              "末班车后的出租车·深夜出行方式 — 即将补充"
            ]
          },
          "suseo": {
            "name": "水西站",
            "tag": "SRT · 3 号线 · 水仁盆唐线",
            "lead": "水西是位于江南的 SRT 高铁终点站。从仁川机场可乘 6300 路大巴，或乘 AREX 再换地铁。",
            "routes": [
              {
                "label": "机场大巴 6300",
                "time": "机场出发 首班 05:50 · 末班 23:07 · 每天 42 班，15–60 分钟一班",
                "fare": "₩17,000（儿童 ₩11,000）",
                "where": "T1：1层 4A–4B · T2：地下1层 14–16 号站台",
                "note": "首尔机场大巴（开往江一 Riverpark 10 园区 / 渼沙江边）· 停靠水西站（现代 Venture 大厦）· 在售票柜台或自动售票机买票。"
              },
              {
                "label": "AREX＋3 号线",
                "time": "AREX 到首尔站 → 4 号线到忠武路 → 3 号线到水西",
                "fare": "用 T-money T1 ₩4,750 · T2 ₩5,350",
                "where": "AREX：地下1层交通中心 → 首尔站",
                "note": "SRT、3 号线与水仁盆唐线在水西站交汇（SR 官方）。地铁所需时间和票价 — 核实中。"
              }
            ],
            "pending": [
              "6300 车站与 SRT·地铁入口之间的步行路线 — 即将补充",
              "从仁川出发只坐地铁的时间和票价 — 核实中"
            ]
          },
          "gyeongbokgung": {
            "name": "景福宫",
            "tag": "3号线景福宫站5号出口 · 机场大巴6011 · 周二休宫",
            "lead": "朝鲜王朝的正宫。从3号线景福宫站5号出口步行2分钟。冬季（11月–2月）09:00–17:00开放，最晚入场16:00，每周二休宫。",
            "notice": "每周二为休宫日（若周二适逢公休日或替代公休日，则当日开放，下一个非公休日休宫）。",
            "routes": [
              {
                "label": "机场大巴 6011",
                "time": "机场出发 T1 05:44–23:14 · T2 05:24–22:54 · 每20–30分钟一班 · 机场至景福宫约65–80分钟",
                "fare": "成人 ₩17,000 · 儿童 ₩12,000",
                "where": "T1：1层 5B-3 · T2：地下1层 31号站台",
                "note": "机场大巴。在“景福宫站”（7号出口侧）站下车 → 步行约10分钟（约620米）至协生门售票处。"
              },
              {
                "label": "AREX＋3号线",
                "time": "乘AREX到首尔站 → 4号线到忠武路 → 3号线到景福宫站",
                "fare": "T-money 基准 T1 ₩4,750 · T2 ₩5,350（AREX普通列车）",
                "where": "AREX：地下1层交通中心 → 首尔站",
                "note": "3号线景福宫站5号出口出来就是国立古宫博物馆前 — 步行2分钟。也可从首尔站乘1号线到钟路3街再换3号线。"
              },
              {
                "label": "参观信息",
                "time": "冬季（11–2月）09:00–17:00 · 最晚入场16:00 · 每周二休宫",
                "fare": "成人 ₩3,000 · 外国游客7–18岁 ₩1,500 · 穿韩服者、6岁以下、65岁以上免费",
                "where": "售票处：协生门旁（首尔钟路区社稷路161）· 3号线景福宫站5号出口步行2分钟 / 5号线光化门站2号出口步行6分钟",
                "note": "每月最后一个星期三“文化日”全年龄免费。外国成人（19–64岁）₩3,000。韩服须上下齐全，过度暴露不予认可。"
              },
              {
                "label": "守门将换岗仪式 · 光化门",
                "time": "守门将换岗仪式 10:00·14:00（约20分钟）· 光化门把守仪式 11:00·13:00（约10分钟）· 守门军公开训练 09:35·13:35（约15分钟）",
                "fare": "免费（景福宫门票另购）",
                "where": "兴礼门一带 · 光化门 · 协生门前",
                "note": "每周二及休宫日除外。可能因天气或运营情况调整。无需预约，自由观看。"
              }
            ],
            "pending": [
              "夜间特别参观（春秋季）2027年日程 — 核实中"
            ]
          },
          "b63": {
            "name": "63大厦（63广场）",
            "tag": "5号线汝矣渡口站 · 63 SkyPicnic · 蓬皮杜中心 韩华",
            "lead": "汝矣岛63大厦于2026年6月以复合文化空间的新面貌重新开放。新观景台“63 SkyPicnic”（60、63层）与美术馆“蓬皮杜中心 韩华”已开放，餐厅区后方就是汝矣岛汉江公园。原63艺术观景台与水族馆Aqua Planet 63已于2024年6月30日停止营业。",
            "notice": "原观景台“63艺术”和水族馆“Aqua Planet 63”已于2024年6月30日结束营业 — 截至2026年12月，63大厦在运营的参观设施为63 SkyPicnic（60、63层）和蓬皮杜中心 韩华（别馆美术馆），其余区域为餐厅、咖啡厅和生活方式商店。",
            "routes": [
              {
                "label": "机场大巴 6007",
                "time": "机场出发 T1 06:59–22:54 · T2 06:39–22:34 · 每20–30分钟一班（每日27班）",
                "fare": "成人 ₩17,000 · 儿童 ₩12,000",
                "where": "T1：1层 6B · T2：地下1层 27号站台",
                "note": "机场大巴。在“汝矣渡口站”（2号出口）、“肯辛顿酒店”站下车 → 步行约20分钟（约1.1公里）到63大厦，或乘261、5633、5634、永登浦11路公交到63大厦前。经永登浦站、堂山站。"
              },
              {
                "label": "AREX普通列车＋5号线",
                "time": "乘AREX到孔德 → 5号线到汝矣渡口（经麻浦，约2站）",
                "fare": "T-money 基准 T1 ₩4,750 · T2 ₩5,350（AREX普通列车）",
                "where": "AREX：地下1层交通中心 — 普通列车闸口",
                "note": "在孔德站换乘5号线（汝矣渡口方向），从汝矣渡口站1号出口出站。可换乘261、5633、5634、永登浦11路公交，或步行约20分钟（1.1公里）。"
              },
              {
                "label": "63 SkyPicnic（60、63层观景台）",
                "time": "每天 10:00–22:00 · 售票 09:50–21:30 · 无固定休馆日（包场活动日除外）",
                "fare": "成人（13–64岁）₩27,000 · 儿童（36个月–12岁）及65岁以上 ₩23,000 · 36个月以下免费",
                "where": "63大厦1层售票处 → 60层观景台 · 63层天台",
                "note": "2026年6月4日开放的新观景台。60层Sky Infinity、沉浸式影像馆、星巴克；63层直升机坪天台（雨、强风、雷电时暂停开放）。持蓬皮杜中心 韩华当日门票可享30%折扣（本人1人）。"
              },
              {
                "label": "蓬皮杜中心 韩华（别馆美术馆）",
                "time": "周一、二、四、五、日 10:00–18:00（最晚入场17:30）· 周三、六 10:00–21:00（最晚入场20:30）· 每月第2、第4个周一闭馆",
                "fare": "成人 ₩25,000（夏加尔）/ ₩20,000（列菲克·阿纳多尔）/ 通票 ₩35,000 · 儿童（4–12岁）₩15,000 / ₩12,000 / ₩21,000",
                "where": "首尔永登浦区63路50，63大厦别馆 · 5号线汝矣渡口站1号出口乘公交或步行",
                "note": "2026年6月4日开馆的当代美术馆。2026年12月正在展出：“夏加尔，超越之旅”（第1展厅）、“列菲克·阿纳多尔 机械记忆：宇宙”（第2展厅）— 均展至2027年3月28日。线上预售每月15日10点开放下月门票，也可现场购票。不可重新入场。"
              },
              {
                "label": "餐厅区 · 汝矣岛汉江公园",
                "time": "大厦内餐厅、咖啡厅全年无休（各店时间不同）· 汝矣岛汉江公园24小时开放",
                "fare": "免费（公园）",
                "where": "63大厦地下1层至地上餐厅区 · 大厦后方汝矣岛汉江公园（汝矣渡口站2号出口侧）",
                "note": "Pavilion、百梨香、Shuchiku、Walking on the Cloud等米其林餐厅及咖啡厅、生活方式商店共25家。持63大厦餐厅当日小票可享63 SkyPicnic 20%折扣（最多4人，至2026年12月31日）。"
              }
            ],
            "pending": [
              "63大厦内更多设施开放日程 — 核实中"
            ]
          },
          "seoulsky": {
            "name": "乐天世界塔 首尔天空",
            "tag": "2、8号线蚕室站 · 机场大巴6705A · 117–123层观景台",
            "lead": "位于555米乐天世界塔117–123层的观景台。从2、8号线蚕室站（2号线1、2号出口 / 8号线10、11号出口）可经乐天世界购物中心地下通道直达。",
            "routes": [
              {
                "label": "机场大巴 6705A",
                "time": "机场出发 T1 05:20–23:15 · T2 05:00–22:55 · 每25–45分钟一班（每日33班）",
                "fare": "成人 ₩18,000 · 儿童 ₩12,000",
                "where": "T1：1层 4A · T2：地下1层 19号站台",
                "note": "K机场大巴。在“蚕室乐天世界（直达）”下车 — 乐天酒店世界后门（夏洛特剧场旁）路边站点（24620）。步行至乐天世界购物中心与塔。"
              },
              {
                "label": "AREX＋2号线",
                "time": "乘AREX到首尔站 → 4号线到东大门历史文化公园 → 2号线到蚕室",
                "fare": "T-money 基准 T1 ₩4,750 · T2 ₩5,350（AREX普通列车）",
                "where": "AREX：地下1层交通中心 → 首尔站",
                "note": "从首尔站乘4号线4站到东大门历史文化公园，换乘2号线（蚕室方向）。首尔天空售票处及入口位于蚕室站1、2号出口侧的乐天世界购物中心地下1层。"
              },
              {
                "label": "首尔天空参观信息",
                "time": "周日–周四 10:30–22:00 · 周五、六 10:30–23:00（售票及入场于闭馆前1小时截止）· 12月24、25、31日延长至次日00:30",
                "fare": "成人（13岁以上）₩33,000 · 儿童（36个月–12岁）₩29,000 · 快速通道 ₩62,000",
                "where": "乐天世界塔117–123层 · 售票处：乐天世界购物中心地下1层",
                "note": "全年无休。118层Sky Deck（玻璃地板）、121–123层观景台与咖啡厅。“Sky Bridge Tour”因冬季停运：2026年11月30日–2027年2月28日。"
              },
              {
                "label": "从蚕室站出发",
                "time": "2、8号线蚕室站 · 地下通道连接乐天世界购物中心",
                "fare": "",
                "where": "2号线1、2号出口 / 8号线10、11号出口 → 乐天世界购物中心地下1层",
                "note": "2号线2号出口至塔约311米。车站地下通道直通乐天世界购物中心地下1层首尔天空售票处。"
              }
            ],
            "pending": [
              "12月24、25、31日延长营业（至00:30）— 据乐天世界公告（2026.12.18），当日请查官网"
            ]
          },
          "lotteworld": {
            "name": "乐天世界冒险乐园",
            "tag": "2、8号线蚕室站4号出口 · 机场大巴6705A · 室内主题乐园",
            "lead": "分为室内“冒险”与石村湖上室外“魔幻岛”的主题乐园。与2、8号线蚕室站4号出口侧地下通道相连，雨雪天也可畅玩室内设施。",
            "routes": [
              {
                "label": "机场大巴 6705A",
                "time": "机场出发 T1 05:20–23:15 · T2 05:00–22:55 · 每25–45分钟一班（每日33班）",
                "fare": "成人 ₩18,000 · 儿童 ₩12,000",
                "where": "T1：1层 4A · T2：地下1层 19号站台",
                "note": "K机场大巴。在“蚕室乐天世界（直达）”下车 — 乐天酒店世界后门（夏洛特剧场旁）路边站点（24620）。"
              },
              {
                "label": "AREX＋2号线",
                "time": "乘AREX到首尔站 → 4号线到东大门历史文化公园 → 2号线到蚕室",
                "fare": "T-money 基准 T1 ₩4,750 · T2 ₩5,350（AREX普通列车）",
                "where": "AREX：地下1层交通中心 → 首尔站",
                "note": "从首尔站乘4号线到东大门历史文化公园，换乘2号线（蚕室方向）。从蚕室站4号出口侧地下通道直通冒险乐园入口。"
              },
              {
                "label": "使用信息",
                "time": "周日–周四 10:00–21:00 · 周五、六 10:00–22:00（含12月25日）· 12月31日 10:00–23:59 · 售票及入场于闭园前1小时截止",
                "fare": "综合通票 1Day 成人 ₩67,000 · After4（16点后入场）₩55,000 / 青少年 ₩58,000·₩47,000 / 儿童 ₩50,000·₩39,000",
                "where": "蚕室站4号出口 → 地下通道 → 乐天世界冒险乐园",
                "note": "全年无休。综合通票含民俗博物馆（最晚入场18:00），公园通票（成人 ₩64,000·After4 ₩52,000）不含。Magic Pass仅在乐天世界App单独销售。成人19岁以上、青少年13–18岁、儿童36个月–12岁。"
              },
              {
                "label": "冬季安全停运",
                "time": "室外魔幻岛部分设施可能因气温、强风、降水停运",
                "fare": "",
                "where": "室内冒险乐园 · 室外魔幻岛",
                "note": "零下、强风、降水时室外设施可能停止运行。2026年12月14–20日“辛巴达冒险”因定期检修停运 — 各设施每日检修请查当日官网“运营/停运”日历。"
              }
            ],
            "pending": [
              "各日期的设施停运 — 当日查官网日历"
            ]
          },
          "namsan": {
            "name": "N首尔塔（南山塔）",
            "tag": "4号线明洞站 · 忠武路站 · 循环巴士01A/01B · 南山缆车",
            "lead": "南山顶上的观景台。普通私家车不能上山，需乘南山循环巴士（01A·01B）、南山缆车或步行前往。可从4号线明洞站（缆车）或3、4号线忠武路站（循环巴士）出发。",
            "notice": "N首尔塔将于2027年1–3月因大规模翻新工程暂停观景台营业（YTN公告，2026年12月3日）。施工期间塔下首尔塔广场的餐厅、咖啡厅仍正常营业，2026年12月目前正常开放。重新开放日期未定。",
            "routes": [
              {
                "label": "机场大巴 6702（南山）",
                "time": "机场出发 T1 06:05–23:05 · T2 05:45–22:45 · 每35–45分钟一班",
                "fare": "成人 ₩18,000 · 儿童 ₩12,000",
                "where": "T1：1层 3B · T2：地下1层 18号站台",
                "note": "K机场大巴。在“南山（首尔君悦酒店）”下车 → 步行约10–15分钟到南山缆车站。也可换乘南山循环巴士01A·01B。"
              },
              {
                "label": "AREX＋4号线（明洞站）",
                "time": "乘AREX到首尔站 → 4号线到明洞站",
                "fare": "T-money 基准 T1 ₩4,750 · T2 ₩5,350（AREX普通列车）",
                "where": "AREX：地下1层交通中心 → 首尔站",
                "note": "从明洞站3号出口沿太平洋酒店右侧道路步行约10分钟到南山缆车站。循环巴士在忠武路站2号出口乘坐。"
              },
              {
                "label": "南山缆车",
                "time": "每天 10:00–23:00 · 售票截止 往返22:30 / 单程22:45 · 单程约3分钟",
                "fare": "成人 往返 ₩15,000 · 单程 ₩12,000 / 儿童（36个月–12岁）往返 ₩11,500 · 单程 ₩9,000",
                "where": "乘车站：首尔中区小波路83 · 4号线明洞站3号出口步行约10分钟",
                "note": "仅现场售票（不可预约）。可乘免费斜行电梯“南山Orumi”（09:00–23:00，每周一09:00–14:00检修）到乘车站。强风、暴雨、检修时停运。"
              },
              {
                "label": "南山循环巴士 01A · 01B",
                "time": "每天 06:30–23:00 · 01A 约每9分钟 · 01B 约每14分钟",
                "fare": "₩1,500（仅交通卡 · 可换乘）",
                "where": "忠武路站（3、4号线）2号出口 · 东国大学站（3号线）6号出口",
                "note": "在“南山首尔塔”站下车 → 步行约5分钟。01A为经景福宫、安国、仁寺洞、明洞、南大门市场的长线循环；01B为连接忠武路、东国大学、南山缆车的短线循环。"
              },
              {
                "label": "N首尔塔观景台",
                "time": "平日 10:00–22:30 · 周末及公休日 10:00–23:00（最晚入场为闭馆前30分钟）· 全年无休",
                "fare": "成人（13岁以上）₩29,000 · 儿童（3–12岁）及65岁以上 ₩23,000 · 36个月以下免费（每位监护人1名）",
                "where": "首尔龙山区南山公园路105 · 塔5层观景台",
                "note": "无需预约，可当日现场购票。塔下首尔塔广场的餐厅、咖啡厅、星巴克The南山首尔塔店另行营业。2027年1–3月观景台暂停营业。"
              }
            ],
            "pending": [
              "2027年1–3月翻新期间缆车、循环巴士是否运行 — 核实中"
            ]
          },
          "hangang": {
            "name": "汉江公园（盘浦·汝矣岛）",
            "tag": "盘浦月光彩虹喷泉 · 汝矣渡口站 · 汉江拉面 · 外卖领取区",
            "lead": "铺开野餐垫，吃炸鸡和汉江拉面，吹江风的韩国首尔经典野餐胜地。盘浦汉江公园（月光彩虹喷泉·三岛）和汝矣岛汉江公园（光之广场·63大厦）都24小时免费开放。",
            "notice": "冬季盘浦月光彩虹喷泉不运行。2026年运行已于10月31日结束（运行季3月15日–10月）— 12月请以盘浦大桥、三岛的夜景和汉江野餐代替喷泉秀。",
            "routes": [
              {
                "label": "盘浦汉江公园 · 月光彩虹喷泉",
                "time": "运行季 3月15日–10月（2026季10月31日结束）· 2026年夜间 19:30、20:00、20:30 共3场，每场20分钟",
                "fare": "免费",
                "where": "3、7、9号线高速巴士客运站 8-1、8-2号出口步行约15分钟 · 9号线新盘浦站1号出口 · 4号线铜雀站1、2号出口",
                "note": "冬季（11月–3月中旬）为保护设备停止运行。首尔市自2026年6月1日起为节能减少场次（5场→3场）。有雨预报、风速7m/s以上、浊度15NTU以上时停止。盘浦大桥上下流1,140米，世界最长桥梁喷泉。"
              },
              {
                "label": "盘浦野餐 · 汉江拉面 · 外卖领取区",
                "time": "公园24小时开放 · 便利店、拉面烹饪机、租赁店营业时间各店不同",
                "fare": "公园免费 · 汉江拉面（袋装面+专用碗）约₩4,000–4,500 · 野餐垫套装租赁另计",
                "where": "盘浦出入口（高速巴士客运站8-1号出口侧）· CU Hangang Renaissance盘浦1号店 · 7-Eleven 西来渡口店 · GS25 Hangang Renaissance盘浦2号店",
                "note": "在便利店买袋装拉面和专用碗，用店外的即食拉面烹饪机煮面（扫碗上条码 → 按开始，鸡蛋在剩1分钟时放入）。外卖请把地址设为“盘浦外卖领取区1”（盘浦大桥下方月光广场内）或“盘浦外卖领取区2”（盘浦第2停车场内）— 外卖摩托车不能进入公园。"
              },
              {
                "label": "汝矣岛汉江公园 · 光之广场·63大厦",
                "time": "公园24小时开放 · 全年无休",
                "fare": "免费",
                "where": "5号线汝矣渡口站2、3号出口步行约3分钟 → 光之广场·草坪广场 · 9号线国会议事堂站1号出口步行约12分钟",
                "note": "从汝矣渡口站2号出口出来就是草坪广场和便利店。在光之广场水边台阶看日落和夜景，在麻浦大桥南端草坪看63大厦。沿江步道一直通向63大厦（63 SkyPicnic·蓬皮杜中心 韩华）。"
              },
              {
                "label": "汝矣岛 汉江拉面 · 外卖领取区 · 野餐垫",
                "time": "便利店、租赁店营业时间各店不同（周末傍晚可能排队）",
                "fare": "汉江拉面约₩4,000–4,500 · 野餐垫+小桌套装约₩10,000–15,000（4小时，各店不同）",
                "where": "CU 汉江汝矣岛1·3·4号店 · Emart24 汉江乐园店 · CU 汝矣岛渡口1·2号店等8家 · 汝矣渡口站2号出口前租赁店",
                "note": "外卖领取区共4处：①汝矣渡口站3号出口 汝矣岛出入口前 ②汝矣渡口站2号出口 汝矣岛2号小卖部前 ③光之广场旁 汝矣岛3号小卖部前台阶上 ④临时领取区 — 西江大桥南端公营停车场内。在外卖App将“汝矣岛外卖领取区+编号”设为地址，等骑手到达后领取。遮阳棚仅3–11月在指定区域允许（12–2月禁止），野餐垫全年可用。"
              },
              {
                "label": "机场大巴 6007（汝矣岛）",
                "time": "机场出发 T1 06:59–22:54 · T2 06:39–22:34 · 每20–30分钟一班（每日27班）",
                "fare": "成人 ₩17,000 · 儿童 ₩12,000",
                "where": "T1：1层 6B · T2：地下1层 27号站台",
                "note": "机场大巴。在“汝矣渡口站”（2号出口）下车 → 步行约3分钟即到汝矣岛汉江公园。去盘浦请在汝矣渡口站换乘公交或出租车（或参考下面的地铁方案）。"
              },
              {
                "label": "AREX＋地铁（汝矣岛·盘浦）",
                "time": "乘AREX到孔德（汝矣岛）或首尔站（盘浦）→ 换乘地铁",
                "fare": "T-money 基准 T1 ₩4,750 · T2 ₩5,350（AREX普通列车）",
                "where": "AREX：地下1层交通中心 — 普通列车闸口",
                "note": "汝矣岛：乘AREX普通列车到孔德站 → 5号线到汝矣渡口站（经麻浦）。盘浦：首尔站乘4号线到铜雀站（1、2号出口，步行约15分钟），或4号线忠武路站换3号线到高速巴士客运站（8-1、8-2号出口）。"
              }
            ],
            "pending": [
              "2027年月光彩虹喷泉开季日及场次 — 核实中",
              "各外卖App在汉江公园可配送的餐厅及支付方式 — 核实中"
            ]
          }
        },
        "navLabel": "首尔主要地区与景点",
        "groupLabels": {
          "districts": "首尔主要地区",
          "attractions": "首尔主要景点"
        },
        "explore": {
          "title": "查看现场照片与视频",
          "maps": "游客照片与评价（Google Maps）",
          "youtube": "现场视频（YouTube）",
          "instagram": "实时评价照片（Instagram）"
        },
        "aff": {
          "seoulsky": "查看 Seoul Sky 门票",
          "lotteworld": "查看乐天世界门票",
          "seoul": "预订 AREX 直通车票",
          "note": "Klook 合作链接 — 我们可能会在没有额外费用的情况下获得少量佣金。"
        },
        "photoCaptions": {
          "myeongdong": [
            "明洞购物街",
            "明洞夜市小吃摊"
          ],
          "itaewon": [
            "梨泰院街景与店铺",
            "梨泰院路街景"
          ],
          "jongno": [
            "北村韩屋村小巷",
            "益善洞韩屋小巷"
          ],
          "seoul": [
            "首尔站广场",
            "首尔站AREX机场铁路售票处"
          ],
          "suseo": [
            "水西站SRT站房"
          ],
          "gyeongbokgung": [
            "景福宫勤政殿正面",
            "景福宫守门将换岗仪式"
          ],
          "b63": [
            "63大厦",
            "汉江公园看63大厦夜景"
          ],
          "seoulsky": [
            "乐天世界塔",
            "从首尔天空俯瞰石村湖"
          ],
          "lotteworld": [
            "乐天世界冒险世界室内",
            "魔幻岛城堡与石村湖"
          ],
          "namsan": [
            "夕阳下的N首尔塔",
            "南山缆车（吊厢）"
          ],
          "hangang": [
            "汝矣岛汉江公园与63大厦",
            "盘浦大桥月光彩虹喷泉"
          ]
        }
      },
      "subway": {
        "title": "首尔地铁换乘线路图 — 从机场铁道到景点",
        "sub": "一张图看清从仁川机场出发的AREX与首尔地铁1、2、3、4、5、6、9号线的主要换乘站，以及通往各地区和景点的车站。",
        "aria": "首尔地铁换乘线路图",
        "zoom": "放大查看",
        "close": "关闭",
        "note": "线路颜色依据首尔交通公社与机场铁道官方线路色。图中只简化标出主要换乘站，实际线路经过更多车站。",
        "officialTitle": "查看更多官方地铁线路图",
        "links": [
          {
            "label": "Visit Seoul — 地铁指南·线路图（中文）",
            "url": "https://chinese.visitseoul.net/getting-around-seoul"
          },
          {
            "label": "首尔交通公社 — 首都圈地铁线路图 4种语言下载（data.go.kr）",
            "url": "https://www.data.go.kr/data/15120713/fileData.do"
          },
          {
            "label": "首尔交通公社 Cyber Station",
            "url": "https://www.seoulmetro.co.kr/kr/cyberStation.do"
          }
        ],
        "badges": {
          "suin": "水仁盆唐",
          "KTX": "KTX",
          "SRT": "SRT"
        },
        "stations": {
          "t2": "仁川机场 T2",
          "t1": "仁川机场 T1",
          "gimpo": "金浦国际机场",
          "hongik": "弘大入口",
          "gongdeok": "孔德",
          "seoul": "首尔站",
          "jonggak": "钟阁",
          "jongno3": "钟路3街",
          "dghcp": "东大门历史文化公园",
          "jamsil": "蚕室",
          "gyeongbokgung": "景福宫",
          "chungmuro": "忠武路",
          "express": "高速巴士客运站",
          "suseo": "水西",
          "myeongdong": "明洞",
          "yeouido": "汝矣岛",
          "yeouinaru": "汝矣渡口",
          "gwanghwamun": "光化门",
          "itaewon": "梨泰院"
        },
        "hints": {
          "jamsil": "乐天世界塔·乐天世界",
          "chungmuro": "南山塔（循环巴士）",
          "express": "盘浦汉江公园",
          "suseo": "SRT",
          "yeouinaru": "汝矣岛汉江·63大厦",
          "myeongdong": "南山缆车",
          "yeouido": "汝矣岛汉江公园"
        },
        "lineNames": {
          "arex": "AREX 机场铁道",
          "1": "1号线",
          "2": "2号线",
          "3": "3号线",
          "4": "4号线",
          "5": "5号线",
          "6": "6号线",
          "9": "9号线"
        }
      },
      "brandName": "K-Trip 韩国旅行指南",
      "view": {
        "label": "显示",
        "auto": "自动",
        "mobile": "📱 手机版",
        "pc": "💻 电脑版",
        "aria": "显示模式"
      },
      "cta": {
        "primary": "▶ 观看指南",
        "secondary": "🚇 地铁线路图"
      },
      "share": {
        "button": "分享",
        "title": "分享 K-Trip 韩国旅行指南",
        "urlLabel": "链接",
        "copy": "🔗 复制链接",
        "copied": "已复制链接",
        "copyFail": "请长按下方链接复制",
        "native": "📤 分享…",
        "nativeUnavailable": "已复制链接 — 粘贴到任意位置即可分享",
        "qr": "📱 二维码",
        "qrTitle": "扫码打开 K-Trip 韩国旅行指南",
        "qrNote": "用手机相机对准二维码即可打开。",
        "close": "关闭",
        "text": "K-Trip 韩国旅行指南 — 仁川机场到首尔：5分钟清单、航站楼地图、地铁路线图。"
      },
      "tabGroups": {
        "seoul": "首尔·首都圈",
        "jeju": "济州"
      },
      "jeju": {
        "hero": {
          "kicker": "济州国际机场 · CJU",
          "h1a": "济州不是中转站。",
          "h1b": "它本身就是一趟旅行。",
          "lead": "东边的城山和牛岛、中央的汉拿山、南边的中文与西归浦、西边的涯月和挟才。这份济州指南整理了8个值得一去的地方，附2026年开放时间、门票以及从济州机场出发的公交和渡轮方式。",
          "stats": [
            {
              "big": "₩1,150",
              "label": "使用T-money卡的市内公交票价（不收现金）"
            },
            {
              "big": "101 · 111 · 181",
              "label": "从机场开往济州四面八方的急行巴士"
            },
            {
              "big": "₩11,000",
              "label": "牛岛渡轮往返（成人，含公园门票）"
            }
          ],
          "verified": "已核对济州官方信息 · 2026年12月"
        },
        "jump": {
          "aria": "济州指南快捷入口",
          "items": [
            "必去景点",
            "机场交通",
            "一日路线",
            "行前准备"
          ]
        },
        "spots": {
          "title": "济州必去景点",
          "sub": "8个适合安排一整天的地方——2026年开放时间、门票和济州机场出发的到达方式。点一下地点查看详情。",
          "navLabel": "选择济州景点",
          "explore": {
            "title": "查看现场照片·视频",
            "maps": "游客照片与评价 (Google Maps)",
            "youtube": "现场视频 (YouTube)",
            "instagram": "最新打卡照片 (Instagram)"
          },
          "sourceNote": "开放时间、门票和渡轮时刻来自 Visit Jeju、济州特别自治道、汉拿山国立公园、西归浦电子票、济州公交信息系统和韩国机场公社的说明（2026年12月确认）。天气可能导致停运或时刻变更，请当天再确认。",
          "items": {
            "seongsan": {
              "name": "城山日出峰",
              "area": "东部 · 西归浦市城山邑",
              "line": "联合国教科文组织世界自然遗产 · 日出胜地",
              "tag": "冬季 06:00~18:00 · 成人 ₩5,000 · 每月第一个周一休",
              "lead": "从海面升起的巨大火山口。沿台阶到山顶约30~40分钟，对面海上是牛岛。",
              "notice": "11~2月 06:00~18:00，售票截止17:00。每月第一个周一休（遇公休日顺延一天）。门票成人₩5,000·青少年及儿童₩2,500，停车免费。禁止携带食物。",
              "routes": [
                {
                  "label": "机场急行111",
                  "time": "机场07:20~21:30 · 35~70分钟一班 · 到城山日出峰入口约75~85分钟",
                  "fare": "T-money ₩2,000~3,000（按里程）",
                  "where": "机场1号门 ①急行（表善·城山·南元）站台 → 城山日出峰入口下车",
                  "note": "下车后到售票处步行约10分钟。101路（一周东路）也经过城山方向。"
                },
                {
                  "label": "租车 · 出租车",
                  "time": "从机场驾车约70分钟",
                  "fare": "租车必须持国际驾照（IDP）",
                  "where": "机场3号、5号门前租车接驳车",
                  "note": "停车免费。看日出请提前1小时到。"
                }
              ],
              "photos": [
                "城山日出峰航拍",
                "绣球花与城山日出峰"
              ]
            },
            "udo": {
              "name": "牛岛",
              "area": "东部 · 济州市牛岛面",
              "line": "从城山浦港乘船10~15分钟",
              "tag": "成人往返 ₩11,000 · 11~2月末班17:00 · 外部租车限制入岛",
              "lead": "从城山浦港坐船10~15分钟，一座形似卧牛的岛。牛岛峰观景台、黑沙海滩、珊瑚海滩和花生冰淇淋是经典路线。",
              "notice": "城山港出发08:00~17:00（每30分钟），牛岛出发07:30~17:00（11~2月）。成人往返₩11,000（含道立公园门票₩1,000）。2026年8月~2029年7月限制外部租车入岛（在牛岛住一晚以上等例外）。",
              "routes": [
                {
                  "label": "机场急行111 → 城山浦港",
                  "time": "机场07:20~21:30 · 约85~90分钟",
                  "fare": "T-money ₩2,000~3,000",
                  "where": "机场1号门 ①急行站台 → 城山港（城山浦港）下车",
                  "note": "到客运站步行约5分钟。与城山日出峰同一方向，适合放在一起。"
                },
                {
                  "label": "牛岛渡轮",
                  "time": "城山港08:00~17:00 · 每30分钟 · 约10~15分钟",
                  "fare": "成人往返₩11,000（入岛₩6,000＋出岛₩5,000）",
                  "where": "城山浦港综合客运站（西归浦市城山邑城山登用路112-7）",
                  "note": "需要护照等带照片的身份证件并填写乘船申报单。风大或起雾可能停航，当天可致电城山候船室（064-782-5671）。"
                },
                {
                  "label": "牛岛内交通",
                  "time": "租电动车·自行车或步行（环岛约17km）",
                  "fare": "现场价格",
                  "where": "Cheonjin港 · Haumokdong港",
                  "note": "外部租车除住宿等例外不得入岛。村巴921、922路运行。"
                }
              ],
              "photos": [
                "牛岛海岸",
                "牛岛海滩与灯塔悬崖"
              ]
            },
            "hallasan": {
              "name": "汉拿山",
              "area": "中央 · 汉拿山国立公园",
              "line": "海拔1,950m · 灵室·御里牧无需预约",
              "tag": "免费 · 白鹿潭需预约 · 冬季入山截止11:30~12:00",
              "lead": "灵室、御里牧路线无需预约即可到达海拔1,700m的威势岳。登顶白鹿潭（城板岳·观音寺）必须提前预约。",
              "notice": "冬季（10~3月）05:00开始入山。御里牧·灵室入口12:00截止，城板岳·观音寺11:30截止。城板岳·观音寺登顶段每月第一个工作日09:00开放下月预约（每人最多4人·每周1次）。当天核对二维码和身份证件。",
              "routes": [
                {
                  "label": "机场急行181 → 城板岳",
                  "time": "机场06:05~22:30 · 约50~60分钟",
                  "fare": "T-money ₩2,000~3,000",
                  "where": "机场1号门 ②急行（5·16路·一周东路）站台 → 城板岳下车",
                  "note": "在城板岳入口下车。181路经中文、西归浦回到机场的环线。"
                },
                {
                  "label": "济州客运站240 → 御里牧·灵室",
                  "time": "客运站到御里牧约35分钟 · 灵室约50分钟",
                  "fare": "T-money ₩1,150",
                  "where": "济州客运站（从机场乘315·332路约15~20分钟）",
                  "note": "御里牧入口到登山口步行约10分钟，灵室从售票处约40分钟。"
                },
                {
                  "label": "参观信息",
                  "time": "冬季入山05:00~ · 御里牧·灵室12:00 / 城板岳·观音寺11:30截止",
                  "fare": "免费（国立公园不收门票）",
                  "where": "城板岳·观音寺·御里牧·灵室路线",
                  "note": "预约网址 visithalla.jeju.go.kr。气象特报时部分或全面封闭。威势岳15:00、东棱顶13:30前须下山。"
                }
              ],
              "photos": [
                "白雪覆盖的白鹿潭",
                "灵室路线与汉拿山"
              ]
            },
            "saryeoni": {
              "name": "思连伊林道",
              "area": "中山间 · 济州市朝天邑",
              "line": "汉拿山环林道 · 10km林间小路",
              "tag": "09:00~17:00 · 免费 · 全年无休",
              "lead": "汉拿山环林道中最有名的10km林间小路。杉树林和赤岳入口一侧坡度平缓，适合散步。",
              "notice": "09:00~17:00（17:00前离场），门票和停车免费。榧子林路入口没有专用停车场，请用南朝路赤岳入口停车场。禁止携带食物（水可以）。下雨或大雪可能封闭。",
              "routes": [
                {
                  "label": "机场急行101·111·112·132",
                  "time": "约25~35分钟",
                  "fare": "T-money ₩2,000~3,000",
                  "where": "机场1号门 ①（111·112·132）或②（101）急行站台 → 桥来三叉路口·赤岳入口",
                  "note": "在南朝路思连伊林道站下车离入口较近。"
                },
                {
                  "label": "租车 · 出租车",
                  "time": "从机场约30~40分钟",
                  "fare": "租车必须持国际驾照（IDP）",
                  "where": "机场3号、5号门前租车接驳车",
                  "note": "推荐南朝路赤岳入口停车场（免费）。往返约2~2.5小时。"
                }
              ],
              "photos": [
                "思连伊林道",
                "思连伊林道步道"
              ]
            },
            "hyeopjae": {
              "name": "挟才·涯月海滩",
              "area": "西部 · 济州市翰林邑·涯月邑",
              "line": "可望见飞扬岛的白沙滩与海岸公路",
              "tag": "海滩全天开放 · 免费 · 翰林公园11~1月售票09:00~16:30",
              "lead": "碧绿浅海与海上的飞扬岛。可顺路游览紧邻的翰林公园（挟才窟·双龙窟）和涯月汉潭海岸步道。",
              "notice": "挟才海水浴场全天开放、免费，安全管理期为6~9月。翰林公园11~1月售票09:00~16:30，成人₩15,000·青少年₩10,000·儿童₩9,000。12月挟才公营停车场免费。",
              "routes": [
                {
                  "label": "机场急行102",
                  "time": "涯月约32~37分钟 · 挟才约50~60分钟",
                  "fare": "T-money ₩2,000~3,000",
                  "where": "机场4号门 ④急行（大静·和顺·一周西路）站台 → 涯月换乘站·翰林换乘站",
                  "note": "涯月海岸公路、汉潭步道在涯月下车；挟才海滩、翰林公园在翰林下车。"
                },
                {
                  "label": "租车 · 出租车",
                  "time": "机场到挟才约50分钟",
                  "fare": "租车必须持国际驾照（IDP）",
                  "where": "机场3号、5号门前租车接驳车",
                  "note": "沿涯月~挟才海岸公路自驾。12月日落早，建议下午早点去。"
                }
              ],
              "photos": [
                "挟才海水浴场航拍",
                "涯月郭支海滩"
              ]
            },
            "jungmun": {
              "name": "中文柱状节理带 · 天地渊瀑布",
              "area": "南部 · 西归浦市中文·西归浦市区",
              "line": "六角石柱海岸峭壁与开到晚上10点的瀑布",
              "tag": "柱状节理带09:00~17:50 · 天地渊09:00~22:00 · 成人各₩2,000",
              "lead": "南济州两大代表：中文海岸的柱状节理带由熔岩遇海水形成的六角石柱像屏风一样展开；西归浦市区的天地渊瀑布开放到很晚。",
              "notice": "柱状节理带09:00~17:50（售票至17:30） · 天地渊09:00~22:00（入场截止21:20）。成人各₩2,000，青少年·儿童₩1,000。柱状节理带停车₩2,000。",
              "routes": [
                {
                  "label": "机场豪华巴士600·601",
                  "time": "中文约50~70分钟 · 西归浦KAL酒店约100~110分钟",
                  "fare": "中文₩4,500 · 西归浦₩5,500（按里程）",
                  "where": "机场5号门前豪华巴士站台",
                  "note": "601终点为中文国际会议中心，600到西归浦KAL酒店。柱状节理带从会议中心站步行约15分钟。"
                },
                {
                  "label": "机场急行181·182",
                  "time": "中文约50~60分钟 · 西归浦约65~75分钟",
                  "fare": "T-money ₩2,000~3,000",
                  "where": "1号门②（181）或4号门⑤（182）急行站台",
                  "note": "在中文换乘站或西归浦客运站下车后换乘市内公交。"
                }
              ],
              "photos": [
                "大浦柱状节理带",
                "夜晚的天地渊瀑布"
              ]
            },
            "dongmun": {
              "name": "东门市场 · 夜市",
              "area": "济州市区 · 济州市观德路14街20",
              "line": "济州老城代表市场与夜晚美食街",
              "tag": "市场07:00~21:00 · 夜市11~4月18:00~24:00 · 免费",
              "lead": "济州市老城的代表市场。柑橘、干货、纪念品，8号门附近的夜市和8~10号门之间的美食街是重点。",
              "notice": "市场平均07:00~21:00（各店不同），全年无休。夜市11~4月18:00~24:00（5~10月19:00起），售完会提前收摊。公营停车场前30分钟免费。",
              "routes": [
                {
                  "label": "机场市内公交315·332",
                  "time": "约15~20分钟（约10站）",
                  "fare": "T-money ₩1,150",
                  "where": "机场2号门 ③或5号门 ⑥站台 → 中央路（东门市场）下车",
                  "note": "确认是往市区方向。从机场乘出租车约10~15分钟。"
                },
                {
                  "label": "机场出租车",
                  "time": "约10~15分钟",
                  "fare": "打表计费",
                  "where": "机场3号门 → 过人行横道到出租车乘车点",
                  "note": "逛完夜市后回程请确认东门转盘站的末班车。"
                }
              ],
              "photos": [
                "东门市场入口",
                "东门市场美食街"
              ]
            },
            "seopjikoji": {
              "name": "涉地可支 · 广峙其海滩",
              "area": "东部 · 西归浦市城山邑",
              "line": "面朝城山日出峰的海岸步道",
              "tag": "免费 · 全天开放 · 全年无休",
              "lead": "正面眺望城山日出峰的海岸步道和广峙其海滩。很适合与城山日出峰、牛岛安排在一起。",
              "notice": "涉地可支和广峙其海滩都免费、全天开放。停车费和入场管制以现场为准。冬季风大，请准备防风外套。",
              "routes": [
                {
                  "label": "机场急行111",
                  "time": "约75~85分钟",
                  "fare": "T-money ₩2,000~3,000",
                  "where": "机场1号门 ①急行站台 → 城山日出峰入口·古城里下车",
                  "note": "下车后步行或乘短途出租车/公交前往涉地可支和广峙其海滩。"
                },
                {
                  "label": "参观信息",
                  "time": "全天开放 · 全年无休",
                  "fare": "免费",
                  "where": "西归浦市城山邑古城里一带",
                  "note": "日出、日落胜地，离城山日出峰售票处近，适合一起游览。"
                }
              ],
              "photos": [
                "涉地可支海岸",
                "广峙其海滩与城山日出峰"
              ]
            }
          }
        },
        "transport": {
          "title": "从济州机场前往各区域",
          "sub": "哪个门、哪路车、多少钱——没有车或租车都能看懂这一页。",
          "gatesTitle": "机场1层按门分布的乘车点",
          "gatesSub": "出门前先看站台：急行巴士在1、4号门，豪华巴士在5号门。",
          "gates": [
            {
              "gate": "1",
              "title": "急行巴士 · 市内公交（旧济州）",
              "rows": [
                "①急行（表善·城山·南元）：111·112·121·122·131·132",
                "②急行（5·16路·一周东路）：101·181",
                "市内公交（旧济州市方向）：90·100·500路等",
                "急行成人 T-money ₩2,000~3,000 · 一般 ₩1,150"
              ]
            },
            {
              "gate": "2",
              "title": "一般·深夜巴士 · 市内公交（新济州）",
              "rows": [
                "③一般·深夜（龙潭·市厅方向）：315·325·331·343·365等，深夜3003·3004",
                "市内公交（新济州市方向）：200·36·37路等",
                "去东门市场、济州市厅可乘315·332等"
              ]
            },
            {
              "gate": "3",
              "title": "出租车 · 租车接驳",
              "rows": [
                "出闸口过人行横道就是出租车乘车点",
                "租车接驳：3号或5号门 → 人行横道 → 按“去租车之家”指示牌 → 找预订公司的站台"
              ]
            },
            {
              "gate": "4",
              "title": "急行巴士（大静·和顺 · 和平路）",
              "rows": [
                "④急行（大静·和顺·一周西路）：102·151·152",
                "⑤急行（和平路）：182·800·800-1 — 800系列往西归浦客运站·革新城市"
              ]
            },
            {
              "gate": "5",
              "title": "豪华巴士600·601 · 一般·深夜",
              "rows": [
                "出门向右10m → 豪华巴士站台",
                "600 → 经中文到西归浦KAL酒店（06:30~22:20，₩1,300~5,500）",
                "601 → 中文 济州国际会议中心（06:00~21:02，₩1,300~4,500）",
                "⑥一般·深夜（老衡·莲洞）：315·325·453·454等，深夜3001"
              ]
            }
          ],
          "areasTitle": "按目的地选择",
          "areasSub": "时间和票价为成人T-money价或公示价，深夜和节假日时刻可能不同。",
          "areas": [
            {
              "dest": "城山·牛岛",
              "mode": "1号门 ①急行111·112",
              "time": "约80~90分钟",
              "fare": "₩2,000~3,000",
              "where": "城山日出峰入口·城山港下车 → 牛岛在城山浦港乘渡轮"
            },
            {
              "dest": "中文·西归浦",
              "mode": "5号门 豪华巴士600·601 / 急行181·182·800",
              "time": "中文50~70分钟 · 西归浦65~110分钟",
              "fare": "豪华巴士₩4,500~5,500 · 急行₩2,000~3,000",
              "where": "柱状节理带·天地渊瀑布·中文酒店·西归浦市区"
            },
            {
              "dest": "汉拿山·思连伊",
              "mode": "①111·112·132 → 桥来 / ②181 → 城板岳 / 客运站240 → 御里牧·灵室",
              "time": "桥来25~35分钟 · 城板岳50~60分钟",
              "fare": "急行₩2,000~3,000 · 240路₩1,150",
              "where": "思连伊林道·城板岳·御里牧·灵室"
            },
            {
              "dest": "涯月·挟才",
              "mode": "4号门 ④急行102",
              "time": "涯月32~37分钟 · 挟才50~60分钟",
              "fare": "₩2,000~3,000",
              "where": "涯月换乘站·翰林换乘站"
            },
            {
              "dest": "济州市区·东门市场",
              "mode": "2号门 ③ / 5号门 ⑥ 市内公交315·332等",
              "time": "约15~20分钟",
              "fare": "T-money ₩1,150",
              "where": "中央路（东门市场）·东门转盘下车"
            }
          ],
          "notesTitle": "一定要知道的交通规则",
          "notes": [
            {
              "title": "交通卡 · 票价 · 换乘",
              "rows": [
                "2024年10月1日起济州路线巴士不收现金。在首尔用过的全国通用T-money·Cashbee预付卡或韩国后付费交通银行卡都可以直接用。",
                "干线·支线·村巴·景区循环成人₩1,150。急行20km以内₩2,000，超过40km最高₩3,000——下车时一定要刷卡结算里程费用。",
                "下车刷卡后40分钟内换乘其他路线最多可优惠2次。相同路线编号（包括往返）不算换乘。",
                "没有交通卡可用车内二维码通过支付宝、微信支付。海外Visa非接触卡部分市内公交可用，但有车辆没装终端，建议备好T-money。",
                "首尔专用气候同行卡（Gihudonghaeng）在济州不能使用。"
              ]
            },
            {
              "title": "租车 · 国际驾照（IDP）",
              "rows": [
                "外国驾驶人需携带本国驾照原件＋国际驾照（IDP, International Driving Permit）原件＋护照。只认可1949年日内瓦公约、1968年维也纳公约或互相承认国家的正规机构签发的IDP，自入境日起1年内有效。",
                "封面写着“INTERNATIONAL DRIVING LICENSE”的仿制证件或翻译件不被认可，可能构成无证驾驶。",
                "各家租车公司可能要求满21岁（部分26岁）、持照满1年、可联系手机号和购买全险，预订前请确认。",
                "牛岛在2026年8月~2029年7月限制外部租车入岛（在牛岛住一晚以上等例外）。"
              ]
            },
            {
              "title": "深夜巴士 · 出租车 · 行李寄存",
              "rows": [
                "深夜巴士3001·3003·3004在2号、5号门前停靠（3003仅工作日）。",
                "出租车乘车站位于3号门外人行横道对面，租车接驳在3号、5号门前。",
                "行李寄存：国际线1层06:00~22:00 · 国际线3层06:00~21:20（机场设施指南）。运营公司说明不同，需现场确认。",
                "牛岛渡轮需护照等带照片的身份证件和乘船申报单，强风或起雾会停航。"
              ]
            }
          ],
          "sourceNote": "来源：济州国际机场（airport.co.kr）、济州公交信息系统（bus.jeju.go.kr）、韩国机场公社公交数据、济州特别自治道牛岛海洋道立公园公告（2026年12月确认）。首末班和票价可能当天变更，乘车前请查实时信息。"
        },
        "courses": {
          "title": "济州一日路线推荐",
          "sub": "从机场出发4条路线，坐公交或租车一天都能走完。",
          "items": [
            {
              "title": "东部路线 — 城山日出峰·牛岛",
              "meta": "1天 · 从机场约80分钟",
              "body": "济州机场 → 急行111 → 城山日出峰 → 城山浦港 → 牛岛 → 东门市场",
              "tip": "111路首班07:20，要早点出发。牛岛末班11~2月17:00。"
            },
            {
              "title": "南部路线 — 中文·西归浦",
              "meta": "1天 · 从机场50~70分钟",
              "body": "济州机场 → 豪华巴士600·601 → 中文柱状节理带 → 天地渊瀑布 → 西归浦市区",
              "tip": "天地渊瀑布开到22:00，适合安排傍晚。"
            },
            {
              "title": "西部路线 — 涯月·挟才",
              "meta": "1天 · 从机场30~60分钟",
              "body": "济州机场 → 急行102 → 涯月汉潭步道 → 挟才海滩 → 翰林公园",
              "tip": "翰林公园11~1月售票16:30结束，比较早。"
            },
            {
              "title": "中山间路线 — 汉拿山·思连伊林道",
              "meta": "1天 · 冬季入山截止11:30~12:00",
              "body": "济州机场 → 181 → 城板岳（或客运站240到御里牧·灵室）→ 思连伊林道 → 东门市场",
              "tip": "白鹿潭必须预约，灵室·御里牧无需预约。早点出发。"
            }
          ]
        },
        "essentials": {
          "title": "行前准备",
          "sub": "在济州也能用全国通用的韩国eSIM。",
          "badge": "Klook合作链接",
          "tag": "全国可用",
          "itemTitle": "韩国eSIM · 扫码即用",
          "itemText": "落地后扫二维码即可开通的4G/5G eSIM，济州全境可用，也是买T-money之前用公交二维码支付的备用方式。",
          "cta": "查看韩国eSIM",
          "disclosure": "Klook合作链接——预订不会增加费用，我们可能获得少量佣金。"
        }
      },
      "airportPhotoCaptions": {
        "icn": [
          "仁川机场T1出发大厅",
          "仁川机场T2值机区"
        ],
        "gmp": [
          "金浦机场航拍",
          "金浦机场国际线候机厅"
        ],
        "cju": [
          "济州机场客运大楼",
          "济州机场出发大厅"
        ]
      },
      "photoCredits": {
        "title": "图片出处",
        "note": "机场和景点照片使用Wikimedia Commons的自由许可图片（CC、公有领域、KOGL）及1张AI生成图片，点击可查看原文件与许可信息。"
      },
      "rail": {
        "title": "火车站 · 高速巴士（Rail & Bus）",
        "sub": "KTX京釜线、湖南线上下行时刻表与票价，首尔站、釜山站指南，以及按地区和时段筛选的高速巴士搜索。",
        "verified": "2026年12月21日核实 · 依据韩国铁道公社KTX时刻表、票价表（2026年9月1日施行）和国土交通部高速巴士信息。实际运行与余票请以订票页面为准。",
        "lineTabLabel": "选择线路",
        "lineNames": {
          "gyeongbu": "京釜线（KTX）",
          "honam": "湖南线（KTX）"
        },
        "lineTags": {
          "gyeongbu": "首尔站 ↔ 釜山站",
          "honam": "龙山站 ↔ 木浦·光州松汀"
        },
        "dirLabel": "方向",
        "dir": {
          "gyeongbu": {
            "down": "下行 · 首尔 → 釜山",
            "up": "上行 · 釜山 → 首尔"
          },
          "honam": {
            "down": "下行 · 龙山 → 木浦",
            "up": "上行 · 木浦 → 龙山"
          }
        },
        "stopsTitle": "主要停靠站 · 所需时间 · 票价",
        "stopsNote": "所需时间是从所选方向出发站到该站的时间（最快～一般）。票价为成人普通座单程（首尔站·龙山站 ↔ 该站，双向同价）。",
        "stopCols": {
          "station": "停靠站",
          "time": "从出发站",
          "fare": "成人普通座单程"
        },
        "originWord": "出发",
        "first": "首班",
        "last": "末班",
        "fastest": "最快",
        "nextDay": "+1天",
        "dailyCount": "每日{n}班 · 含特定日期共{m}班",
        "firstLastNote": "首末班以每日运行的列车为准。特定日期增开的班次与时刻请在订票页面选择当日日期确认。",
        "extraLast": "周五至周日加开末班 {t}",
        "extraFirst": "周一加开首班 {t}",
        "honamExtraLast": "光州松汀方向末班 {t} → {a}",
        "honamExtraUp": "光州松汀 22:25 出发（水西方向KTX）→ 水西 00:54",
        "slotsTitle": "各时段出发班次 · 发车间隔（每日运行）",
        "slotNames": {
          "dawn": "清晨 05–08",
          "morning": "上午 08–12",
          "afternoon": "下午 12–17",
          "evening": "傍晚 17–21",
          "night": "夜间 21+"
        },
        "slotLine": "{n}班 · {gap} · 例如 {sample}",
        "gapMin": "约每{n}分钟一班",
        "gapRange": "约每{a}–{b}分钟一班",
        "gapOne": "每日{n}班",
        "srtTitle": "水西站出发（原SRT · KTX-山川）",
        "srtSub": "2026年9月1日KTX与SRT合并后，水西出发的列车也以KTX（KTX-山川）运行，可在Korail+统一查询预订。",
        "srtLine": "{from} → {to} · {first}–{last} · 每日{n}班 · 最快{fast} · 成人普通座 ₩{fare}",
        "bookingTitle": "火车订票渠道",
        "bookingLinks": {
          "korail": "Korail英文官网订票",
          "pass": "KORAIL PASS 座位预约",
          "klook": "Klook KORAIL PASS（合作链接）",
          "klookRail": "Klook 列车时刻与车票（合作链接）"
        },
        "tipsTitle": "订票 · 乘车提示",
        "tips": [
          "KTX车票可在Korail+ App、Korail英文官网（korail.com/global/eng）用邮箱和密码预订（支持海外信用卡），也可在车站窗口或自动售票机购买。自动售票机在发车前10分钟停止售票。",
          "座位在发车前1个月07:00开放。周末、节假日的首尔–釜山、庆州、全州线路容易售罄，请提前预订。",
          "2026年9月1日起KTX与SRT合并为KTX，首尔站、龙山站、水西站出发的列车都在Korail+查询预订。水西出发有时比首尔站稍便宜。",
          "外国人专用KORAIL PASS（2/3/4/5日任选，成人 ₩131,000 / ₩186,000 / ₩234,000 / ₩275,000）可无限乘坐KTX、ITX、无穷花号。每日可免费预约座位2次，不含地铁与AREX。",
          "站台（乘车处）通常在发车前15～20分钟确定，请看站内显示屏和App，提前10分钟到站台。",
          "大行李箱可放在车厢两端的行李架或座位上方的行李架。KTX特等座票价约为普通座的1.4倍。"
        ],
        "stationCardsTitle": "首尔站 · 釜山站一览",
        "stations": {
          "seoul": {
            "name": "首尔站",
            "tag": "KTX京釜线 · 机场铁路AREX · 1·4号线 · GTX-A",
            "lead": "首尔的大门。大部分KTX京釜线列车从这里出发，机场铁路（AREX）直通仁川机场T1、T2。",
            "photoCaptions": [
              "首尔站外观（首尔路7017方向）"
            ],
            "diagramTitle": "首尔站站内动线（示意图）",
            "diagramAria": "首尔站站内动线示意图",
            "linesTitle": "主要换乘",
            "lines": [
              "KTX京釜线 — 釜山、东大邱、大田方向（地下2～3层站台）",
              "机场铁路AREX 直达·普通 — 仁川机场T1·T2（地下2层）",
              "地铁1号线·4号线 · GTX-A — 首尔市中心、明洞、东大门方向",
              "首尔路7017 · 乐天奥特莱斯 · 首尔站公交换乘中心"
            ],
            "tipsTitle": "换乘·行李寄存·购票提示",
            "tips": [
              "KTX车票：Korail+ App、Korail英文官网、车站窗口或自动售票机。自动售票机在发车前10分钟停止售票。",
              "从机场铁路换乘KTX时，从地下2层下到地下3层站台。AREX直达列车车票需另行购买。",
              "行李寄存：地下1～2层和大厅有收费储物柜。大行李箱可放在KTX车厢之间的行李架或座位上方的行李架。",
              "站台通常在发车前15～20分钟确定并显示在屏幕上，提前10分钟到达比较从容。",
              "一层大厅有便利店、咖啡厅和餐饮区；二层可直接走到首尔路7017步道。",
              "釜山、庆州、全州方向在周末和节假日容易售罄，请提前订票；座位在发车前1个月07:00开放。"
            ],
            "maps": "在Google地图中打开首尔站",
            "diagram": [
              "KTX京釜线（地下3层）",
              "AREX机场铁路（地下2层）",
              "一层大厅 · 售票·商店",
              "首尔路7017 · 1·4号线"
            ]
          },
          "busan": {
            "name": "釜山站",
            "tag": "KTX京釜线终点 · 地铁1号线 · 近釜山港国际客运码头",
            "lead": "釜山之旅的起点。KTX京釜线和来自水西的列车在此到达，连接地铁1号线和釜山港国际客运码头。",
            "photoCaptions": [
              "釜山站大厅"
            ],
            "diagramTitle": "釜山站站内动线（示意图）",
            "diagramAria": "釜山站站内动线示意图",
            "linesTitle": "主要换乘",
            "lines": [
              "全部KTX列车 — 首尔、大田、东大邱、水西方向（到达前15～20分钟确定站台）",
              "地铁1号线 釜山站 — 南浦洞、札嘎其、西面、东莱方向（站内地下连接）",
              "釜山港国际客运码头 — 出租车/公交约10～15分钟（国际邮轮）",
              "釜山站公交换乘中心 — 海云台、广安里、太宗台方向市内公交"
            ],
            "tipsTitle": "换乘·行李寄存·购票提示",
            "tips": [
              "回首尔的KTX车票可在釜山站大厅窗口、自动售票机或Korail+ App购买。自动售票机发车前10分钟停止售票。",
              "大厅和地下有收费储物柜，最后一天寄存行李箱再去周边游玩很方便。",
              "首尔方向KTX首班05:09（周一加开04:38），末班22:10。深夜到达请确认公交和地铁末班时间。",
              "去海云台、广安里可乘地铁1号线到西面，再换乘2号线。",
              "1号线站台在地下，KTX站台在地面，请乘电梯或自动扶梯换乘。",
              "去釜山港国际客运码头的公交在釜山站前乘车，邮轮日建议乘出租车。"
            ],
            "maps": "在Google地图中打开釜山站",
            "diagram": [
              "KTX站台（地面）",
              "一层大厅 · 售票·储物柜",
              "地铁1号线 釜山站",
              "釜山港国际客运码头"
            ]
          }
        },
        "bus": {
          "title": "高速巴士 — 按地区·时段搜索",
          "sub": "查询从首尔高速巴士客运站（京釜·岭东线）和Central City客运站（湖南线）前往全国主要城市的高速巴士班次、票价和所需时间。",
          "searchLabel": "搜索高速巴士目的地",
          "searchPlaceholder": "搜索地区或城市（例：釜山、江陵、全州）",
          "regionLabel": "地区",
          "regionAll": "全部",
          "slotLabel": "出发时段",
          "slotAll": "全部时段",
          "resultsCount": "{n} 条线路",
          "noResults": "没有符合条件的线路。请输入其他地区名或重置筛选。",
          "clear": "重置筛选",
          "dest": {
            "busan": "釜山",
            "daegu": "大邱（东大邱）",
            "daejeon": "大田",
            "gwangju": "光州",
            "jeonju": "全州",
            "gangneung": "江陵",
            "sokcho": "束草",
            "gyeongju": "庆州",
            "mokpo": "木浦"
          },
          "terminals": {
            "gyeongbu": "首尔高速巴士客运站（京釜·岭东线）",
            "central": "Central City客运站（湖南线）"
          },
          "terminalShort": {
            "gyeongbu": "京釜·岭东线客运站",
            "central": "Central City（湖南线）"
          },
          "grades": {
            "std": "一般（高速）",
            "ex": "优等",
            "pr": "豪华",
            "nightEx": "深夜优等",
            "nightPr": "深夜豪华"
          },
          "fareLabel": "票价",
          "firstLastLabel": "首班 / 末班",
          "durLabel": "车程",
          "dailyLabel": "每日{n}班",
          "nightExtra": "深夜·凌晨 {t}",
          "slotHeading": "各时段班次",
          "slotNames": {
            "dawn": "清晨 05–08",
            "morning": "上午 08–12",
            "afternoon": "下午 12–17",
            "evening": "傍晚 17–21",
            "night": "夜间 21+"
          },
          "slotLine": "{n}班 · {gap} · 出发 {sample}",
          "gapMin": "约每{n}分钟一班",
          "gapRange": "约每{a}–{b}分钟一班",
          "gapOne": "每日{n}班",
          "note": "2026年12月21日国土交通部（TAGO）高速巴士班次。首末班为首尔出发，票价为成人单程（韩元）。22:00～04:00出发加收深夜附加费。班次和票价会因周末、节假日和油价调整。",
          "bookTitle": "高速巴士订票方法",
          "bookRows": [
            "KOBUS（高速巴士统合预订）— 在 kobus.co.kr 右上角把语言切换为 English，选择出发地（Seoul Gyeongbu / Seoul Honam 等）、目的地和日期。支持非会员预订和海外信用卡，可用手机票直接乘车。",
            "窗口·自助售票机 — 客运站窗口和自助售票机提供英文指引。乘车当日在窗口也可使用海外信用卡。",
            "刷交通卡 — 有空座时可直接刷 T-money 等交通卡上车付款（不可选座，周末和旺季建议提前订票）。",
            "区分客运站 — 京釜·岭东线（釜山、大邱、大田、江陵、束草、庆州）在首尔高速巴士客运站；湖南线（光州、全州、木浦）在Central City客运站。两栋楼由地铁3·7·9号线高速巴士客运站和地下商街（Goto Mall）相连。",
            "怎么走 — 乘地铁3·7·9号线到高速巴士客运站，按 1·8号出口（京釜线）或湖南线（Central City）指示牌步行。两站均步行5～8分钟。"
          ]
        },
        "durH": "{h}小时",
        "durHM": "{h}小时{m}分",
        "durMin": "{m}分钟",
        "stopNames": {
          "seoul": "首尔",
          "cheonan": "天安牙山",
          "osong": "五松",
          "daejeon": "大田",
          "gimcheon": "金泉龟尾",
          "dongdaegu": "东大邱",
          "gyeongju": "庆州",
          "ulsan": "蔚山",
          "busan": "釜山",
          "yongsan": "龙山",
          "gongju": "公州",
          "iksan": "益山",
          "jeongeup": "井邑",
          "gwangju": "光州松汀",
          "naju": "罗州",
          "mokpo": "木浦",
          "suseo": "水西"
        },
        "stationNames": {
          "seoul": "首尔",
          "cheonan": "天安牙山",
          "osong": "五松",
          "daejeon": "大田",
          "gimcheon": "金泉龟尾",
          "dongdaegu": "东大邱",
          "gyeongju": "庆州",
          "ulsan": "蔚山",
          "busan": "釜山",
          "yongsan": "龙山",
          "gongju": "公州",
          "iksan": "益山",
          "jeongeup": "井邑",
          "gwangju": "光州松汀",
          "naju": "罗州",
          "mokpo": "木浦",
          "suseo": "水西"
        }
      },
      "ferry": {
        "title": "轮渡 — 济州 · 郁陵岛 · 独岛",
        "sub": "从釜山、木浦、莞岛、丽水前往济州的汽车渡轮，从浦项、墨湖、江陵、厚浦前往郁陵岛的客船，以及郁陵岛→独岛航线，并附2026年12月21日运行状况。",
        "verified": "运行信息截至2026年12月21日（釜山港湾公社、船公司公告、韩国海洋交通安全公团运行信息）。冬季东海恶劣天气常致停航，出发前请向船公司确认。",
        "jejuTitle": "前往济州的轮渡",
        "busanAlertTitle": "釜山港 ↔ 济州直达航线目前停航",
        "busanAlert": "釜山港湾公社公告（2026年12月）：釜山↔济州沿岸客船因船公司原因临时停运，复航日期未定。请不要按照旧新闻的 Newsstar 号时刻表前往釜山港。请改乘从木浦、莞岛、丽水、鹿洞、三千浦、珍岛出发的轮渡。",
        "altsTitle": "济州替代航线（木浦 · 莞岛 · 丽水 · 鹿洞 · 三千浦 · 珍岛）",
        "altLink": "官方订票网站",
        "altCards": {
          "mokpo": {
            "name": "木浦港国际客运码头 → 济州港",
            "tag": "大型汽车渡轮 · 可载车辆",
            "lead": "Seaworld高速渡轮 Queen Jenuvia、Queen Jenuvia 2、Queen Mary，从木浦港国际客运码头（해안로148번길 14）出发。",
            "shipsNote": "Queen Jenuvia 01:00（周二～周六）· Queen Jenuvia 2 08:30（第1·3·5个周一休航）· Queen Mary 14:00",
            "backNote": "济州 → 木浦 13:40 · 16:45",
            "fareNote": "经济舱成人单程 ₩35,400（周一～周五）· ₩38,800（周六·周日），燃油附加费另计。车辆载运从轻型车 ₩108,740 起。",
            "tip": "替代航线中船最大的汽车渡轮。抵达济州港后可乘市内公交或出租车。",
            "link": "https://www.jejudoferry.co.kr/"
          },
          "wando": {
            "name": "莞岛港 → 济州港",
            "tag": "高速汽车渡轮 · 约2小时40分",
            "lead": "Silver Cloud · Hanil Gold Stella，是莞岛到济州最短的航线。",
            "shipsNote": "莞岛出发 02:30 · 09:20 · 15:00",
            "backNote": "济州 → 莞岛 08:40 · 16:00 · 19:30",
            "fareNote": "票价和车辆载运请在船公司订票页面确认。",
            "tip": "从釜山到莞岛车程约3小时，适合想缩短海上时间的旅客。",
            "link": "https://island.theksa.co.kr/"
          },
          "yeosu": {
            "name": "丽水EXPO港 → 济州港",
            "tag": "汽车渡轮 · 约5小时50分",
            "lead": "Gold Stella，从丽水EXPO客运码头出发，周日停航。",
            "shipsNote": "丽水出发 01:20",
            "backNote": "济州 → 丽水 夜间航行",
            "fareNote": "票价请在船公司订票页面确认。",
            "tip": "KTX丽水EXPO站离码头很近。",
            "link": "https://island.theksa.co.kr/"
          },
          "nokdong": {
            "name": "鹿洞港（高兴）→ 济州港",
            "tag": "汽车渡轮 · 约3小时30分～4小时",
            "lead": "Arion济州，每天上午从高兴鹿洞港出发。",
            "shipsNote": "鹿洞出发 09:00",
            "backNote": "济州 → 鹿洞 下午出发",
            "fareNote": "三等舱（多人间）成人 ₩33,200（2026年10月）。",
            "tip": "带车上济州时值得比较的航线。",
            "link": "https://island.theksa.co.kr/"
          },
          "samcheonpo": {
            "name": "三千浦港（泗川）→ 济州港",
            "tag": "夜间汽车渡轮 · 约6小时30分 · 距釜山最近的济州航线港口",
            "lead": "Ocean Vista济州，23:30从三千浦出发，次日06:00抵达济州。周日～周五运行（周六休航）。",
            "shipsNote": "三千浦 23:30 → 济州 06:00",
            "backNote": "济州 → 三千浦 14:30",
            "fareNote": "经济舱成人 ₩48,000（码头使用费和燃油附加费另计）。轻型车载运从 ₩130,000 起。",
            "tip": "从釜山车程约2小时，带车旅行时整体路程最省力。",
            "link": "https://island.theksa.co.kr/"
          },
          "jindo": {
            "name": "珍岛港 → 济州港",
            "tag": "高速船 · 约1小时30分～2小时 · 即将停航",
            "lead": "Santa Monica（Seaworld）。最短的航线，但Seaworld已通知2026年12月31日结束运营。",
            "shipsNote": "珍岛出发 08:00 · 13:30",
            "backNote": "济州 → 珍岛 15:00",
            "fareNote": "票价请在船公司订票页面确认。",
            "tip": "2026年12月31日之后不要安排珍岛出发，请改查木浦或莞岛。",
            "link": "https://island.theksa.co.kr/"
          }
        },
        "ulleungTitle": "郁陵岛 · 独岛轮渡",
        "ulleungAlertTitle": "截至2026年12月21日 — 浦项两艘大型客船全部停航",
        "ulleungAlert": "New Sea Dao Pearl 号于12月14日在浦项迎日湾港停泊时撞上码头导致船体受损，正在维修（目标12月31日复航）；El Dorado Express 号自12月9日起定期检修。替代投入的 Dokdo Dream 号自12月17日因风浪停航，计划12月22日复航（22日票已售罄）。墨湖、江陵、厚浦航线也按下述停航。出发前请务必向船公司或KSA客船预订确认。",
        "portsTitle": "郁陵岛出发港口（冬季）",
        "portStatus": {
          "winter-reverse": "运行中（冬季时刻表）",
          "repair": "船舶维修停航（目标12月31日复航）",
          "winter-off": "冬季休航（春季复航）",
          "stopped": "停航（复航日期未定）",
          "closed": "运营结束（事业注销）"
        },
        "ports": {
          "pohang-daejeo": {
            "name": "浦项旧港 · 浦项客运码头 → 郁陵 道洞港（部分日期沙洞港）",
            "tag": "Daejeo Ferry El Dorado Express 号 · 高速船 · 不可载车",
            "lead": "3,158吨双体高速船（定员970人），单程约2小时50分。冬季（12月1日～1月3日）反向运行：郁陵 09:00 → 浦项 11:50，浦项 13:30 → 郁陵 16:20。",
            "fare": "经济舱 ₩81,000（燃油附加费 ₩14,300 另计）· 商务舱 ₩121,500 · 头等舱 ₩171,500。冬季住宿1晚以上游客（含外国人）可享70%优惠（至2027年2月28日，电话预订 1899-8114）。",
            "phone": "Daejeo Ferry 1899-8114",
            "link": "https://daezer.com/main/main.html"
          },
          "pohang-cruise": {
            "name": "浦项迎日湾港 → 郁陵 沙洞港",
            "tag": "Ulleung Cruise New Sea Dao Pearl 号 · 19,988吨汽车渡轮 · 可载车",
            "lead": "定员1,170人。23:00出发，次日清晨06:00左右抵达沙洞港。返程沙洞 12:00 → 浦项 18:30。夜航可在卧铺客舱睡到天亮抵达郁陵岛。",
            "fare": "6人舱（In）₩81,500（燃油附加费 ₩14,400 另计）· 6人舱（Sea）₩87,500 · 4人舱（In）₩108,500 · 4人舱（Sea）₩119,500。",
            "phone": "Ulleung Cruise 1533-3370",
            "link": "https://www.ulcruise.co.kr/"
          },
          "mukho": {
            "name": "墨湖港（东海）→ 郁陵 道洞港",
            "tag": "Seaspovill Sea Star 1号 · 高速船 · 不可载车",
            "lead": "定员442人，单程约2小时40分。每年冬季（11月～次年3月底）休航，春季复航；2026～27年冬季复航日期尚未公布。",
            "fare": "运行时成人单程 ₩65,500（含码头使用费，燃油附加费另计）。",
            "phone": "Seaspovill 1577-8665",
            "link": "https://seaspovill.co.kr/"
          },
          "gangneung": {
            "name": "江陵港 → 郁陵 苧洞港",
            "tag": "Seaspovill Sea Star 5号 · 高速船 · 停航中",
            "lead": "单程约3小时。2025年11月因渔港设施使用问题停航；2026年11月25日法院判决撤销江陵市的处分，但尚未公布复航日期。",
            "fare": "复航后成人普通座 ₩66,500。",
            "phone": "Seaspovill 1577-8665",
            "link": "https://seaspovill.co.kr/"
          },
          "hupo": {
            "name": "厚浦港（蔚珍）→ 郁陵 沙洞港",
            "tag": "H海运 Ulleung Sunflower Cruise 号 · 运营结束",
            "lead": "2025年9月停航，2026年2月海上客运事业注销申报获受理。目前没有定期客船。",
            "fare": "—",
            "phone": "—",
            "link": "https://island.theksa.co.kr/"
          }
        },
        "portLabels": {
          "dep": "出发",
          "back": "返程出发",
          "dur": "所需",
          "fare": "票价",
          "phone": "预订",
          "status": "当前状态"
        },
        "dokdoTitle": "郁陵岛 ↔ 独岛客船",
        "dokdo": {
          "name": "独岛邮轮（沙洞港出发）",
          "tag": "Ulleung Cruise Queen Star 2号 · 往返约4小时 · 独岛停留30分钟",
          "lead": "独岛必须经由郁陵岛前往，只能乘坐从郁陵岛（沙洞港·苧洞港·道洞港）出发的当天往返船。Ulleung Cruise 独岛邮轮（Queen Star 2号，定员444人）从沙洞港第1班06:40、第2班14:45出发（会随季节和船期调整，2026年12月按08:00出发运行）。",
          "season": "运行期间：通常约3月15日～11月15日（各船公司决定）。2026年12月独岛邮轮（沙洞港）正在运行；Sunrise号（苧洞）和Seaspovill（道洞）按季节日程运行。",
          "fare": "成人 ₩63,500（含码头使用费，燃油附加费另计）· 儿童 ₩31,750 · 敬老 ₩51,100",
          "conditionsTitle": "登岛条件 · 注意事项",
          "conditions": [
            "无需另行办理登岛许可，购买船票后船公司会代为申报登岛。每次登岛限470人。",
            "游客只能在独岛东岛码头区域内参观（停留20～30分钟），不能上西岛或灯塔。",
            "风浪大时船无法靠岸，改为绕岛游览（不登岛）。",
            "登船必须携带护照（外国人）等实体身份证件，没有证件将被拒绝登船。不可携带宠物。",
            "容易晕船的旅客请备好晕船药，并尽量选择海面较平静的上午班次。",
            "把独岛行安排在到达郁陵岛的第一天或天气好的上午，即使未能靠岸也还有再试的机会。",
            "外国人预订时按护照上的英文姓名、出生日期和护照号码填写。KSA客船预订（island.theksa.co.kr）以韩语为主，请同时使用船公司电话（1533-3370）或KTX联动预订。"
          ],
          "phone": "Ulleung Cruise 1533-3370",
          "link": "https://www.ulcruise.co.kr/www/ulleungdo/tourism/dokdo"
        },
        "bookTitle": "轮渡订票渠道 · 注意事项",
        "bookLinks": {
          "ksa": "KSA客船预订（原“想去看看的岛”）",
          "jejudoferry": "济州岛轮渡（木浦·珍岛）",
          "seaferry": "Seaworld高速渡轮",
          "ulcruise": "Ulleung Cruise",
          "daejeo": "Daejeo Ferry",
          "seaspovill": "Seaspovill",
          "busanport": "釜山港湾公社运行信息",
          "komsa": "海洋交通安全公团实时运行状况"
        },
        "bookRows": [
          "KSA客船预订 — island.theksa.co.kr（原“想去看看的岛”，旧地址 island.haewoon.co.kr 已合并）或 KSA客船预订 App。可一次查询预订全国100多条岛屿航线。非会员预订需要手机本人认证，英文界面可能不完整，请同时使用船公司电话或码头窗口。",
          "济州（木浦·莞岛·珍岛）— 通过 Seaworld高速渡轮（seaferry.co.kr、济州岛轮渡 jejudoferry.co.kr）预订。莞岛·丽水·鹿洞·三千浦航线通过KSA客船预订或船公司。",
          "郁陵岛·独岛 — Daejeo Ferry（daezer.com）、Ulleung Cruise（ulcruise.co.kr）、Seaspovill（seaspovill.co.kr）官网、电话或码头窗口。也有KTX联动预订，可从浦项站直接衔接客船。",
          "请务必随身携带与船票一致的实体身份证件（外国人为护照）。至少在开船前30分钟～1小时到达码头完成取票。",
          "冬季东海（郁陵岛·独岛）常因风浪停航。出发前一天和当天早上请在船公司和海洋交通安全公团实时运行状况（komsa.or.kr）确认，返程日之后不要紧接行程。",
          "带车去济州除乘客船票外还需单独预约车辆载运。各船截止时间不同，请提前1～1.5小时到达。"
        ]
      },
      "search": {
        "button": "搜索",
        "title": "全站搜索",
        "placeholder": "搜索机场、景点、车站、巴士、轮渡（例：弘大、釜山站、景福宫）",
        "hint": "一次找到机场、首尔片区与景点、地铁站、KTX车站与线路、高速巴士、轮渡和入境清单。",
        "results": "{n} 条结果",
        "noResults": "没有与“{q}”匹配的内容。请换个关键词试试。",
        "prompt": "输入关键词后立即显示结果。",
        "close": "关闭",
        "openAria": "打开全站搜索",
        "types": {
          "airport": "机场",
          "section": "指南",
          "hub": "首尔片区·景点",
          "subway": "地铁站",
          "rail": "火车",
          "bus": "高速巴士",
          "ferry": "轮渡",
          "jeju": "济州",
          "checklist": "清单",
          "place": "航站楼地图",
          "transit": "交通卡",
          "essential": "实用推荐",
          "gmp": "金浦机场"
        }
      },
      "sisters": {
        "kicker": "K-Trip 系列",
        "aria": "K-Trip 系列指南",
        "title": "K-Trip 系列",
        "sub": "与 K-Trip 指南一起制作的其他 K 指南，点击后在新窗口打开。",
        "newWin": "在新窗口打开",
        "visit": "前往",
        "items": {
          "kculture": {
            "emoji": "🎬",
            "no": "K文化",
            "name": "K-POP & K-韩剧 圣地指南",
            "short": "K-POP·韩剧",
            "desc": "收录经纪公司大楼、电视台、韩剧拍摄地共16处，附真实地址、最近车站、营业时间与地图导航的 K-POP·韩剧粉丝圣地地图。",
            "cta": "查看圣地指南"
          },
          "camping": {
            "emoji": "🏕️",
            "no": "户外",
            "name": "韩国露营·车宿·钓鱼地图",
            "short": "露营·钓鱼",
            "desc": "用韩国分区地图和实景照片查找全国45处露营、车宿、野营、钓鱼、赶海和日出胜地（韩语国内旅行指南）。",
            "cta": "查看露营地图"
          }
        }
      },
      "maintabs": {
        "aria": "指南栏目",
        "items": {
          "arrival": {
            "emoji": "✈️",
            "label": "到达机场",
            "sub": "视频·清单·地图"
          },
          "seoul": {
            "emoji": "🏙️",
            "label": "首尔·济州",
            "sub": "景点·地区·前往方式"
          },
          "transit": {
            "emoji": "🚄",
            "label": "KTX·巴士·轮渡",
            "sub": "火车·高速巴士·船班"
          },
          "metro": {
            "emoji": "🚇",
            "label": "地铁·贴士",
            "sub": "线路图·交通卡·必备"
          },
          "sister": {
            "emoji": "🌐",
            "label": "K系列",
            "sub": "更多K指南"
          }
        },
        "emptyTitle": "金浦机场页面还没有这一部分",
        "emptyBody": "可以在仁川(ICN)完整指南中查看。",
        "emptyCta": "查看仁川指南"
      },
      "flow": {
        "badge": "3D指引",
        "airport": {
          "title": "到达机场后，照着这4步走就行",
          "intro": "从到达大厅到机场铁路和巴士，4步就够。",
          "alt": "机场3D指引图 — 1楼到达大厅、货币兑换、SIM卡、便利店、洗手间、扶梯、地下机场铁路与巴士站",
          "steps": [
            {
              "t": "走到1楼到达大厅",
              "d": "下飞机办完入境审查、取好行李，就到1楼到达大厅（Arrival Gate）。"
            },
            {
              "t": "换钱·SIM卡·便利店·洗手间",
              "d": "大厅里一排是货币兑换（Currency Exchange）、SIM卡柜台、便利店和洗手间。"
            },
            {
              "t": "坐扶梯下到地下1层（B1）",
              "d": "大厅中央的扶梯下去就是机场铁路·巴士层，车票和交通卡在B1售票机买。"
            },
            {
              "t": "机场铁路AREX或巴士",
              "d": "过闸机乘机场铁路（AREX），或走到巴士站（Bus Stop）乘机场大巴、市内巴士。"
            }
          ],
          "note": "金浦机场也完全一样 — 从1楼到达大厅坐扶梯下去，就是5号线、9号线和AREX金浦机场站。"
        },
        "seoul": {
          "title": "首尔站3D指引 — 2楼大厅 → 1楼KTX → 地下1层地铁",
          "alt": "首尔站3D指引图 — 2楼大厅·售票处·便利店·洗手间，1楼KTX站台，地下1层地铁1·4号线·AREX",
          "steps": [
            {
              "t": "先到2楼大厅",
              "d": "到首尔站，就以2楼大厅（Main Concourse 2F）为参照。"
            },
            {
              "t": "在2楼买票·便利店·洗手间",
              "d": "在售票处（Ticket Office）买KTX车票，逛一下便利店或洗手间，再乘扶梯下楼。"
            },
            {
              "t": "乘扶梯下到1楼KTX站台",
              "d": "到1楼KTX站台，确认车次和车厢号后上车。"
            },
            {
              "t": "换乘就下到地下1层（1·4号线·AREX）",
              "d": "下到地下1层换乘层，过闸机换乘地铁1号线、4号线或机场铁路（AREX）。"
            }
          ],
          "note": "2楼、1楼、地下1层之间坐扶梯可直达。"
        },
        "busan": {
          "title": "釜山站3D指引 — KTX站台 → 2楼大厅 → 1楼地铁1号线·市内巴士",
          "alt": "釜山站3D指引图 — KTX站台、2楼大厅·售票处·便利店·洗手间、1楼地铁1号线·市内巴士站",
          "steps": [
            {
              "t": "下KTX到站台",
              "d": "在釜山站KTX站台下车，扶梯就在眼前。"
            },
            {
              "t": "坐扶梯上到2楼大厅",
              "d": "2楼大厅（Main Hall 2F）有售票处、便利店、洗手间和候车座位。"
            },
            {
              "t": "在2楼办完事再下楼",
              "d": "改签或去过便利店、洗手间后，坐扶梯下到1楼。"
            },
            {
              "t": "1楼地铁1号线·市内巴士",
              "d": "跟着地铁1号线（Subway Line 1）指示牌下去，或走到站前的市内巴士站（City Bus Stop）乘车。"
            }
          ],
          "note": "釜山站KTX在1楼、大厅在2楼——和首尔站楼层顺序相反，别搞混。"
        }
      },
      "totop": "回到顶部",
      "series": {
        "aria": "K-Trip 系列指南",
        "kicker": "K-Trip 系列",
        "home": {
          "emoji": "✈️",
          "name": "机场·交通"
        }
      }
    },
    "ko": {
      "meta": {
        "title": "K트립 가이드 — K-Trip Guide"
      },
      "brandSub": "K-Trip Guide",
      "langAria": "언어",
      "airportLabel": "공항",
      "tabs": {
        "icn": {
          "city": "인천",
          "full": "인천국제공항",
          "chip": "인천공항"
        },
        "gmp": {
          "city": "김포",
          "full": "김포국제공항",
          "chip": "김포공항"
        },
        "cju": {
          "city": "제주",
          "full": "제주국제공항",
          "chip": "제주"
        }
      },
      "jump": {
        "aria": "이 페이지에서",
        "items": [
          "영상",
          "체크리스트",
          "터미널 지도",
          "서울 가는 법",
          "서울 주요 거점",
          "지하철 노선",
          "기차·고속버스",
          "배편",
          "교통카드",
          "여행 준비물",
          "K-트립 시리즈"
        ]
      },
      "verifiedChip": "공항·철도 공식 페이지 대조 · 2026년 12월",
      "hero": {
        "kicker": "인천국제공항 · ICN",
        "h1a": "인천공항에 막 내렸다면?",
        "h1b": "첫 5분, 이걸로 끝.",
        "lead": "환전, 유심, 티머니 카드, 서울로 가는 열차까지 — T1·T2에서 어디로 가야 하는지 한눈에.",
        "stats": [
          {
            "big": "43 / 51분",
            "label": "공항철도 직통열차로 서울역까지 — T1 / T2"
          },
          {
            "big": "₩13,000",
            "label": "직통열차 성인 운임"
          },
          {
            "big": "5단계",
            "label": "도착부터 승차까지 체크리스트"
          }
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
              "우리은행 — 24시간, 6·11번 출입구 부근",
              "24시간 ATM — 4·6·9·11번 출입구 부근, 지하1층 공항철도 승차권 발매기 인근에도",
              "낮(06:00~22:00): 하나 4번 출입구 부근 · KB 9번 출입구 부근"
            ],
            "t2": [
              "우리은행 — 24시간, 7번 출입구 부근",
              "24시간 ATM — 3·7번 출입구 부근, 지하1층 동편 우리은행 영업점 내에도",
              "낮(06:00~22:00): KB 1·2번 출입구 사이 · 하나 4번 출입구 부근 · 하나 10번 출입구 부근"
            ]
          },
          {
            "id": "sim",
            "no": "2",
            "title": "인터넷 연결 — 유심·eSIM",
            "lead": "통신사 부스는 1층에 있습니다. 여권을 준비하세요.",
            "t1": [
              "A입국장 부근 — KT · SKT · LG U+ (06:00~22:00)",
              "F입국장 부근 — KT · SKT · LG U+ (24시간)"
            ],
            "t2": [
              "4번 출입구 부근 — KT(24시간) · LG U+(24시간)",
              "7번 출입구 부근 — SKT(24시간) · LG U+(06:00~22:00)"
            ],
            "aff": "esim"
          },
          {
            "id": "tmoney",
            "no": "3",
            "title": "티머니 카드 구매 — 24시간 편의점",
            "lead": "카드값은 약 3,000~5,000원, 충전은 별도(대부분 현금).",
            "t1": [
              "CU — B·E 입국장 부근, 2·13번 출입구 부근 (모두 24시간)"
            ],
            "t2": [
              "GS25 — A입국장 부근 (24시간)",
              "CU — 10번 출입구 부근 · 1층 중앙 · 지하1층 교통센터 (모두 24시간)"
            ],
            "tip": "현금이 없다면? 지하1층 공항철도역 자판기에서 선충전 티머니 카드 15,000원(카드 5,000 + 충전금 10,000). 현금이나 신용카드로 결제할 수 있습니다.",
            "warn": "기후동행카드(단기권)는 인천공항에서 판매·충전 불가 — 먼저 티머니를 준비하세요."
          },
          {
            "id": "luggage",
            "no": "4",
            "title": "짐 보관",
            "lead": "짐 보관 카운터는 3층(출발 층) 또는 1번 게이트 부근에 있습니다.",
            "t1": [
              "짐캐리 — 3층 B 체크인 카운터 부근 (07:00~21:00)",
              "짐캐리 — 3층 N 체크인 카운터 부근 (24시간)"
            ],
            "t2": [
              "한진택배 — 1층 1번 게이트 부근, 서편 끝 (07:00~21:00)",
              "짐 보관 — 1층 10번 출입구 부근 (07:00~21:00)",
              "한진택배 — 3층 1번 게이트 부근, 서편 끝 (24시간)"
            ]
          },
          {
            "id": "transit",
            "no": "5",
            "title": "열차·버스 타러 가기 — 지하1층 교통센터",
            "lead": "공항철도는 두 터미널 모두 지하1층에서 출발합니다.",
            "t1": [
              "공항철도 직통·일반열차 — 지하1층 교통센터",
              "공항버스 — 1층 버스 베이 3~13 · 1층 매표소와 24시간 무인발권기"
            ],
            "t2": [
              "공항철도 직통·일반열차 — 지하1층 교통센터",
              "공항버스 — 지하1층 버스터미널 6~44번 홈 · 유인 매표소 04:00~24:00, 24시간 무인발권기는 지하1층"
            ]
          }
        ],
        "affLabel": "클룩에서 eSIM 미리 보기"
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
        "floorStrip": {
          "t1": "지하1층: 공항철도 · 1층 밖: 공항버스 3~13번 홈 · 3층: 체크인·짐 보관",
          "t2": "지하1층: 공항철도 · 공항버스 6~44번 홈 · CU(중앙) · 3층: 체크인·짐 보관"
        },
        "places": {
          "t1": [
            {
              "id": "t1-ex-woori",
              "cat": "exchange",
              "floor": "1F",
              "time": "24시간",
              "name": "우리은행",
              "where": "6·11번 출입구 부근"
            },
            {
              "id": "t1-ex-hana",
              "cat": "exchange",
              "floor": "1F",
              "time": "06:00–22:00",
              "name": "하나은행",
              "where": "4번 출입구 부근 · E입국장 수하물수취지역 안에도"
            },
            {
              "id": "t1-ex-kb",
              "cat": "exchange",
              "floor": "1F",
              "time": "06:00–22:00",
              "name": "KB국민은행",
              "where": "9번 출입구 부근"
            },
            {
              "id": "t1-ex-kb-duty",
              "cat": "exchange",
              "floor": "1F",
              "time": "24시간",
              "name": "KB국민은행 (면세지역)",
              "where": "B입국장 부근 면세지역"
            },
            {
              "id": "t1-atm-public",
              "cat": "atm",
              "floor": "1F",
              "time": "24시간",
              "name": "공용 ATM",
              "where": "4·6·9·11번 출입구 부근"
            },
            {
              "id": "t1-atm-b1",
              "cat": "atm",
              "floor": "B1",
              "time": "24시간",
              "name": "공용 ATM",
              "where": "공항철도 일반열차 승차권 발매기 인근"
            },
            {
              "id": "t1-sim-a",
              "cat": "sim",
              "floor": "1F",
              "time": "06:00–22:00",
              "name": "KT · SKT · LG U+",
              "where": "A입국장 부근"
            },
            {
              "id": "t1-sim-f",
              "cat": "sim",
              "floor": "1F",
              "time": "24시간",
              "name": "KT · SKT · LG U+",
              "where": "F입국장 부근"
            },
            {
              "id": "t1-cv-b",
              "cat": "convenience",
              "floor": "1F",
              "time": "24시간",
              "name": "CU",
              "where": "B입국장 부근"
            },
            {
              "id": "t1-cv-e",
              "cat": "convenience",
              "floor": "1F",
              "time": "24시간",
              "name": "CU",
              "where": "E입국장 부근"
            },
            {
              "id": "t1-cv-2",
              "cat": "convenience",
              "floor": "1F",
              "time": "24시간",
              "name": "CU",
              "where": "2번 출입구 부근"
            },
            {
              "id": "t1-cv-13",
              "cat": "convenience",
              "floor": "1F",
              "time": "24시간",
              "name": "CU",
              "where": "13번 출입구 부근"
            },
            {
              "id": "t1-lug-b",
              "cat": "luggage",
              "floor": "3F",
              "time": "07:00–21:00",
              "name": "짐캐리 짐 보관",
              "where": "B 체크인 카운터 부근"
            },
            {
              "id": "t1-lug-n",
              "cat": "luggage",
              "floor": "3F",
              "time": "24시간",
              "name": "짐캐리 짐 보관",
              "where": "N 체크인 카운터 부근"
            },
            {
              "id": "t1-wc-1f",
              "cat": "restroom",
              "floor": "1F",
              "time": "",
              "name": "화장실",
              "where": "각 입국장(A~F) 주변"
            },
            {
              "id": "t1-wc-b1",
              "cat": "restroom",
              "floor": "B1",
              "time": "",
              "name": "화장실",
              "where": "지하1층 교통센터"
            },
            {
              "id": "t1-info-5",
              "cat": "info",
              "floor": "1F",
              "time": "24시간",
              "name": "안내데스크",
              "where": "5번 출입구 부근"
            },
            {
              "id": "t1-info-10",
              "cat": "info",
              "floor": "1F",
              "time": "24시간",
              "name": "안내데스크",
              "where": "10번 출입구 부근"
            },
            {
              "id": "t1-businfo",
              "cat": "info",
              "floor": "1F",
              "time": "06:00–22:00 · 24시간",
              "name": "공항버스 안내",
              "where": "11번 출입구(06:00~22:00) · 9번 출입구(24시간)"
            },
            {
              "id": "t1-arex",
              "cat": "transit",
              "floor": "B1",
              "time": "",
              "name": "공항철도(AREX) 직통·일반열차",
              "where": "지하1층 교통센터"
            },
            {
              "id": "t1-bus",
              "cat": "transit",
              "floor": "1F",
              "time": "",
              "name": "공항버스",
              "where": "1층 버스 베이 3~13 · 1층 매표소와 24시간 무인발권기"
            }
          ],
          "t2": [
            {
              "id": "t2-ex-woori",
              "cat": "exchange",
              "floor": "1F",
              "time": "24시간",
              "name": "우리은행",
              "where": "7번 출입구 부근"
            },
            {
              "id": "t2-ex-kb",
              "cat": "exchange",
              "floor": "1F",
              "time": "06:00–22:00",
              "name": "KB국민은행",
              "where": "1·2번 출입구 사이"
            },
            {
              "id": "t2-ex-hana4",
              "cat": "exchange",
              "floor": "1F",
              "time": "06:00–22:00",
              "name": "하나은행",
              "where": "4번 출입구 부근"
            },
            {
              "id": "t2-ex-hana10",
              "cat": "exchange",
              "floor": "1F",
              "time": "06:00–22:00",
              "name": "하나은행",
              "where": "10번 출입구 부근"
            },
            {
              "id": "t2-atm-37",
              "cat": "atm",
              "floor": "1F",
              "time": "24시간",
              "name": "공용 ATM",
              "where": "3·7번 출입구 부근"
            },
            {
              "id": "t2-atm-b1",
              "cat": "atm",
              "floor": "B1",
              "time": "24시간",
              "name": "공용 ATM",
              "where": "지하1층 동편 우리은행 영업점 내"
            },
            {
              "id": "t2-sim-4",
              "cat": "sim",
              "floor": "1F",
              "time": "24시간",
              "name": "KT · LG U+",
              "where": "4번 출입구 부근"
            },
            {
              "id": "t2-sim-7",
              "cat": "sim",
              "floor": "1F",
              "time": "24시간 · LG U+ 06:00–22:00",
              "name": "SKT · LG U+",
              "where": "7번 출입구 부근"
            },
            {
              "id": "t2-cv-a",
              "cat": "convenience",
              "floor": "1F",
              "time": "24시간",
              "name": "GS25",
              "where": "A입국장 부근"
            },
            {
              "id": "t2-cv-10",
              "cat": "convenience",
              "floor": "1F",
              "time": "24시간",
              "name": "CU",
              "where": "10번 출입구 부근"
            },
            {
              "id": "t2-cv-center",
              "cat": "convenience",
              "floor": "1F",
              "time": "24시간",
              "name": "CU",
              "where": "1층 중앙"
            },
            {
              "id": "t2-cv-b1",
              "cat": "convenience",
              "floor": "B1",
              "time": "24시간",
              "name": "CU",
              "where": "지하1층 교통센터 (중앙)"
            },
            {
              "id": "t2-lug-g1-1f",
              "cat": "luggage",
              "floor": "1F",
              "time": "07:00–21:00",
              "name": "한진택배 짐 보관",
              "where": "1번 게이트 부근 (서편 끝)"
            },
            {
              "id": "t2-lug-10",
              "cat": "luggage",
              "floor": "1F",
              "time": "07:00–21:00",
              "name": "짐 보관",
              "where": "10번 출입구 부근"
            },
            {
              "id": "t2-lug-g1-3f",
              "cat": "luggage",
              "floor": "3F",
              "time": "24시간",
              "name": "한진택배 짐 보관",
              "where": "1번 게이트 부근 (서편 끝)"
            },
            {
              "id": "t2-wc-1f",
              "cat": "restroom",
              "floor": "1F",
              "time": "",
              "name": "화장실",
              "where": "1층 입국장"
            },
            {
              "id": "t2-wc-b1",
              "cat": "restroom",
              "floor": "B1",
              "time": "24시간",
              "name": "화장실",
              "where": "지하1층 교통센터"
            },
            {
              "id": "t2-info",
              "cat": "info",
              "floor": "1F",
              "time": "",
              "name": "안내데스크 (2곳)",
              "where": "1층 입국장"
            },
            {
              "id": "t2-arex",
              "cat": "transit",
              "floor": "B1",
              "time": "",
              "name": "공항철도(AREX) 직통·일반열차",
              "where": "지하1층 교통센터"
            },
            {
              "id": "t2-bus",
              "cat": "transit",
              "floor": "B1",
              "time": "",
              "name": "공항버스 터미널",
              "where": "지하1층 6~44번 홈 · 유인 매표소 04:00~24:00 · 24시간 무인발권기"
            }
          ]
        }
      },
      "seoul": {
        "title": "서울 가는 법 — 공항철도 vs 리무진",
        "sub": "인천에서 서울로 가는 세 가지 방법. 머무는 곳과 짐의 양으로 고르세요.",
        "cols": [
          "AREX 직통열차",
          "AREX 일반열차",
          "공항 리무진"
        ],
        "colTags": [
          "가장 빠름",
          "가장 저렴",
          "호텔 근처 정차"
        ],
        "rowLabels": [
          "서울역까지",
          "성인 운임",
          "좌석·승차권",
          "정차역",
          "타는 곳",
          "첫차·막차",
          "배차",
          "추천"
        ],
        "rows": [
          [
            "T1 43분 · T2 51분",
            "T1 59분 · T2 66분 (일부 열차 +2~6분)",
            "교통 상황에 따라 다름 — 노선 확인"
          ],
          [
            "₩13,000 (어린이 ₩9,500)",
            "티머니로 T1 ₩4,750 · T2 ₩5,350 (1회권 +₩100, ₩500 보증금은 도착역 환급)",
            "₩17,000~18,000 (노선마다 다름)"
          ],
          [
            "지정좌석. 별도 승차권 — 티머니 불가",
            "자유석. 티머니 태그",
            "매표소·키오스크에서 승차권 발권 — 티머니로 바로 탈 수 없습니다"
          ],
          [
            "무정차",
            "김포공항 · 마곡나루 · 디지털미디어시티 · 홍대입구 · 공덕 · 서울역",
            "호텔 근처 정류장 — 아래 노선 참고"
          ],
          [
            "지하1층 교통센터 — 직통열차 고객안내센터",
            "지하1층 교통센터 — 일반열차 개찰구",
            "T1: 1층 버스 베이 3~13 · T2: 지하1층 버스 베이 6~44"
          ],
          [
            "공항발: 첫차 T2 05:16 · T1 05:24 / 막차 T2 22:40 · T1 22:48",
            "역별·요일별 시각표 확인",
            "노선에 따라 다름 — airport.kr 버스 검색에서 확인"
          ],
          [
            "1일 56회 · 11:00~18:00 평균 약 35분 간격",
            "직통열차보다 자주 다님",
            "노선에 따라 다름"
          ],
          [
            "서울역까지 가장 빠름, 짐 많을 때",
            "가장 저렴, 홍대·공덕에 편함 (홍대입구에서 하차)",
            "호텔 근처에 정류장이 있을 때"
          ]
        ],
        "quickTitle": "한 줄 선택",
        "quick": [
          "서울역까지 가장 저렴하게 → 일반열차 (T1 ₩4,750)",
          "가장 빠르고 좌석 보장 → 직통열차 (T1 43분)",
          "홍대·공덕에 머문다면 → 일반열차 타고 그대로 하차",
          "호텔 근처에 리무진 정류장이 있다면 → 아래 노선 확인"
        ],
        "routesTitle": "공항 리무진 노선·승차장",
        "routeCols": [
          "목적지",
          "노선",
          "T1 승차장",
          "T2 승차장",
          "성인"
        ],
        "routeNote": "T1 승차장 번호는 버스 베이 번호로, 출입구 번호와 다릅니다. 운수사 및 airport.kr 노선 상세(2026년 12월) 기준 — 당일 airport.kr → 버스 검색에서 다시 확인하세요.",
        "routes": [
          {
            "dest": "명동",
            "no": "6015",
            "t1": "5 (5B-2)",
            "t2": "28",
            "fare": "₩17,000",
            "via": "명동역 종점 · 충정로·공덕·마포 경유"
          },
          {
            "dest": "강남·코엑스·삼성역",
            "no": "6703",
            "t1": "3 (3B)",
            "t2": "19",
            "fare": "₩18,000",
            "via": "신논현·봉은사·삼성역·역삼·논현 경유"
          },
          {
            "dest": "역삼·강남역·고속터미널",
            "no": "6020",
            "t1": "4 (4A/4B)",
            "t2": "16",
            "fare": "₩17,000",
            "via": "역삼역 종점 · 강남·교대·고속터미널 경유"
          },
          {
            "dest": "잠실역",
            "no": "6200",
            "t1": "4 (4A/4B)",
            "t2": "14",
            "fare": "₩17,000",
            "via": "잠실역 종점 · 천호·강동구청 경유"
          },
          {
            "dest": "삼성역(도심공항)",
            "no": "6103",
            "t1": "7",
            "t2": "21",
            "fare": "₩18,000",
            "via": "삼성역·코엑스(도심공항) 직통"
          },
          {
            "dest": "왕십리역",
            "no": "6010",
            "t1": "5",
            "t2": "32",
            "fare": "₩17,000",
            "via": "한남·동부이촌 경유"
          },
          {
            "dest": "청량리역",
            "no": "6002",
            "t1": "6",
            "t2": "30",
            "fare": "₩17,000",
            "via": "동대문·종로·신촌·합정 경유"
          },
          {
            "dest": "신도림·목동",
            "no": "6018",
            "t1": "5",
            "t2": "32",
            "fare": "₩17,000",
            "via": "오목교·목동 경유"
          }
        ]
      },
      "transit": {
        "title": "티머니 vs 기후동행카드",
        "sub": "공항에서 사야 할 교통카드, 그리고 여기서는 살 수 없는 카드.",
        "cols": [
          "티머니 (T-money)",
          "기후동행카드 단기권"
        ],
        "colTags": [
          "공항에서 구매 가능",
          "서울 시내 전용"
        ],
        "rowLabels": [
          "성격",
          "가격",
          "인천공항에서 살 수 있나",
          "공항에서 공항철도 탈 수 있나",
          "사용 범위",
          "해외카드 결제",
          "사용 시작일",
          "추천"
        ],
        "rows": [
          [
            "선불 충전식 — 탈 때마다 요금 차감",
            "서울 지하철·시내버스 1~7일 무제한"
          ],
          [
            "카드 약 ₩3,000~5,000 + 충전",
            "카드 ₩3,000 + 1일 ₩5,000 · 2일 ₩8,000 · 3일 ₩10,000 · 5일 ₩15,000 · 7일 ₩20,000"
          ],
          [
            "24시간 CU/GS25에서 판매. 지하1층 공항철도역 자판기의 선충전 카드 ₩15,000(카드 ₩5,000 + 충전금 ₩10,000) — 현금·신용카드 결제 가능",
            "인천공항에서는 판매·충전 불가. 서울교통공사 1~8호선 역 발매기 또는 서울 시내 편의점에서 구매."
          ],
          [
            "가능 — 일반열차 (직통열차는 별도 승차권 필요)",
            "불가 — 공항에서는 승차할 수 없습니다. 서울에서 공항 방향으로 타서 T1·T2에서 하차만 가능. 직통열차·리무진·광역버스는 제외."
          ],
          [
            "전국 지하철·버스·택시·편의점",
            "서울 지하철 + 서울시 내·마을버스만. 신분당선·GTX·서울 밖 지하철·공항/광역버스는 제외."
          ],
          [
            "충전은 사실상 현금. 공항 선충전 카드는 신용카드 가능",
            "2026년 3월부터 1~8호선 발매기에서 해외 발급 Visa/Master 가능(수수료 약 3.7%). 안드로이드 12 이상 모바일카드, 아이폰은 실물카드만."
          ],
          [
            "충전 즉시",
            "충전한 날이 1일째 — 사전 충전 불가"
          ],
          [
            "서울 1~2일, 또는 공항버스·택시 이용",
            "서울 3일 이상, 하루 2회 이상 탑승"
          ]
        ],
        "warn": "인천공항에서는 기후동행카드를 살 수도, 충전할 수도 없고, 공항철도도 탈 수 없습니다. 먼저 티머니를 준비하세요.",
        "buyTitle": "공항에서 티머니 사는 곳",
        "buyRows": [
          "24시간 CU / GS25 — T1: B·E 입국장, 2·13번 출입구 · T2: A입국장, 10번 출입구, 1층 중앙, 지하1층 중앙",
          "지하1층 공항철도역 자판기 — 선충전 카드 ₩15,000 (카드 ₩5,000 + 충전금 ₩10,000) · 현금·신용카드 결제"
        ],
        "breakTitle": "지하철 기본요금 ₩1,550 기준 손익분기",
        "breakRows": [
          "1일 ₩5,000 ≈ 3.2회",
          "3일 ₩10,000 ≈ 6.5회 (하루 약 2.2회)",
          "5일 ₩15,000 ≈ 9.7회 (하루 약 1.9회)",
          "7일 ₩20,000 ≈ 12.9회 (하루 약 1.8회)"
        ],
        "breakNote": "카드값(₩3,000) 제외. 서울 지하철 기본요금 약 ₩1,550 (2026년).",
        "rule": "한 줄 요약: 서울 1~2일, 또는 공항버스·택시를 쓴다면 → 티머니. 3일 이상 하루 2회 이상 탄다면 → 기후동행카드."
      },
      "cards": {
        "title": "여행 준비물",
        "sub": "내리기 전에 미리 예약해 두면 좋은 것들.",
        "badge": "클룩 제휴 링크",
        "items": [
          {
            "tag": "eSIM",
            "title": "한국 eSIM — 내리는 순간 바로 연결",
            "text": "출국 전에 설치하고 비행기에서 내리면 켜기만 하면 됩니다. 통신사 부스 줄을 설 필요 없어요.",
            "cta": "eSIM 요금 보기",
            "key": "esim"
          },
          {
            "tag": "AREX",
            "title": "AREX 직통열차 티켓 — 서울역까지 43분",
            "text": "지정좌석, 무정차. 별도 승차권이 필요합니다(티머니 불가). 이른 아침 열차는 미리 예약하세요.",
            "cta": "직통열차 예약",
            "key": "arex"
          },
          {
            "tag": "롯데월드",
            "title": "롯데월드 어드벤처 입장권 — 잠실 실내 테마파크",
            "text": "종일권·After4 종합이용권을 클룩에서 미리. 2·8호선 잠실역 4번 출구 지하 통로로 바로 연결됩니다.",
            "cta": "롯데월드 입장권 보기",
            "key": "lotteworld"
          },
          {
            "tag": "서울스카이",
            "title": "롯데타워 서울스카이 전망대 — 117~123층",
            "text": "555m 롯데월드타워에서 서울을 360도로 내려다봅니다. 잠실역 1·2번 출구, 롯데월드몰 지하 1층 입장.",
            "cta": "서울스카이 입장권 보기",
            "key": "seoulsky"
          }
        ],
        "disclosure": "이 페이지에는 제휴 링크가 포함되어 있으며, 링크를 통해 예약하시면 추가 비용 없이 소정의 수수료를 받을 수 있습니다."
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
              [
                "지하철·공항철도",
                "국내선 1층 서편 에스컬레이터로 내려가면 김포공항역 — 5호선 · 9호선 · AREX (김포골드라인·서해선도 함께)"
              ],
              [
                "김포공항 승차 AREX 일반열차 운임(성인·교통카드)",
                "서울역 ₩1,750 · 공덕 ₩1,750 · 홍대입구 ₩1,650 · 디지털미디어시티 ₩1,650 · 마곡나루 ₩1,550"
              ],
              [
                "직통열차",
                "AREX 직통열차는 김포공항에 서지 않습니다."
              ],
              [
                "5호선",
                "여의도 · 광화문 · 종로3가 · 동대문역사문화공원 · 올림픽공원"
              ],
              [
                "9호선",
                "당산 · 여의도 · 고속터미널 · 신논현 · 종합운동장 · 올림픽공원"
              ]
            ]
          },
          {
            "title": "터미널 사이 이동",
            "rows": [
              [
                "무료 공항순환버스",
                "국내선과 국제선은 별도 건물입니다. 여객+화물 06:00~23:00 · 여객 전용 08:00~23:00."
              ],
              [
                "배차",
                "여객 전용 12~15분 · 여객+화물 07:00~20:00은 15~20분(그 외 25분)."
              ],
              [
                "타는 곳",
                "국제선 1층: 1번 게이트 나가서 오른쪽 → 5번 정류장 · 국내선 1층: 4번 게이트 나가서 왼쪽 → 8번 정류장"
              ]
            ]
          },
          {
            "title": "버스·택시",
            "rows": [
              [
                "시외버스",
                "11-1 · 11-2 · 11-3 · 11-4 — 국내선 1층 서편, 1번 게이트 부근"
              ],
              [
                "시내버스",
                "국내선 1층 동편 2~6번(종점·서울 방면) · 서편 9~10번(일산·인천 방면)"
              ],
              [
                "리무진",
                "횡단보도 건너 맞은편, 12~15번"
              ],
              [
                "택시",
                "국내선 6·8번 게이트 → 횡단보도 건너 택시 승강장"
              ]
            ]
          },
          {
            "title": "인천(ICN) ↔ 김포(GMP)",
            "rows": [
              [
                "AREX 일반열차",
                "T1 → 김포공항 ₩4,350 · T2 → 김포공항 ₩4,950 (성인·교통카드). 공식 페이지에 소요시간은 표기돼 있지 않습니다 — 당일 확인하세요."
              ],
              [
                "직통열차",
                "김포공항에는 서지 않습니다."
              ]
            ]
          }
        ],
        "soonTitle": "전체 가이드에 추가 예정",
        "soonList": [
          "김포 5분 체크리스트",
          "터미널·버스 승차장 지도",
          "리무진 노선·운임",
          "ICN ↔ GMP 환승 안내"
        ]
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
              "나가자마자 바로 앞이 시내·시외버스 승차장.",
              "심야버스 3001 · 3003 · 3004도 2·5번 게이트 앞 정차 (3003은 평일만).",
              "2번 게이트 앞 시티투어 1111 — 1일권 ₩12,000 · 1회 ₩5,000 · 월요일 미운행."
            ]
          },
          {
            "gate": "3",
            "title": "택시·렌터카 셔틀",
            "rows": [
              "나가서 횡단보도를 건너면 택시 승강장.",
              "렌터카 셔틀: 3번 또는 5번 게이트 → 횡단보도 → “렌터카하우스 가는 길” 표지 → 예약한 업체의 승강장 번호 확인."
            ]
          },
          {
            "gate": "4",
            "title": "급행버스 800 · 800-1 · 801",
            "rows": [
              "4번 게이트 앞 ⑤ 급행버스(평화로) 정류장 → 서귀포버스터미널 등.",
              "요금 ₩1,300~5,000 · 800번은 06:50~20:15, 40~80분 간격."
            ]
          },
          {
            "gate": "5",
            "title": "리무진 600 · 601 & 렌터카 셔틀",
            "rows": [
              "문에서 오른쪽으로 10m → 리무진 승강장.",
              "600 → 서귀포칼호텔 · 50분 간격 — 요금 ₩1,300~5,500.",
              "601 → 제주국제컨벤션센터(ICC) · 20~60분 간격 — 요금 ₩1,300~5,500.",
              "렌터카 셔틀도 3번 또는 5번 게이트에서."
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
          "업체별 렌터카 셔틀 승차 구역 (예약 업체 문의)",
          "제주공항 내 교통카드 구매·충전 장소",
          "짐 보관 요금",
          "리무진 600 · 601 첫차·막차 시간",
          "국제선 1층과 국내선 1층 사이 도보 동선"
        ],
        "soonTitle": "전체 가이드에 추가 예정",
        "soonList": [
          "제주 5분 체크리스트",
          "짐 보관 요금과 정확한 위치",
          "리무진 600 · 601 시각표",
          "업체별 렌터카 셔틀 승강장",
          "제주공항 교통카드 구매·충전"
        ]
      },
      "footer": {
        "verified": "공항·AREX·서울교통공사 공식 페이지 대조 (2026년 12월). 운영시간·요금·승차장은 바뀔 수 있으니 당일 현장 표지판을 확인하세요.",
        "sourcesTitle": "공식 출처",
        "disclosure": "이 페이지에는 제휴 링크가 포함되어 있으며, 링크를 통해 예약하시면 추가 비용 없이 소정의 수수료를 받을 수 있습니다.",
        "preview": "시안(미리보기) · 2026년 12월 · K트립 가이드 — K-Trip Guide"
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
        "nextList": [
          "국적별 김포(GMP)·제주(CJU) 공항 영상",
          "독일어·이탈리아어·러시아어 버전",
          "새로운 서울 주요 거점을 확인하는 대로 순차 추가"
        ],
        "playerNote": "쇼츠의 슬라이드 판 — 10개 장면 + 원본 나레이션. 시간 표시를 탭하면 그 장면으로 이동합니다.",
        "playAria": "나레이션 재생",
        "pauseAria": "나레이션 일시정지",
        "sceneOf": "전체 {total}개 장면 중 {n}번째"
      },
      "hubs": {
        "title": "서울 주요 거점·명소 가는 법 — 명동 · 이태원 · 종로 · 서울역 · 수서역 · 경복궁 · 63빌딩 · 롯데타워 · 롯데월드 · 남산타워 · 한강공원",
        "sub": "인천공항(ICN) 기준. 공식 홈페이지·공공 안내에서 확인한 노선과 운영 정보만 실었고, 확인 중인 항목은 그대로 표시합니다.",
        "tabLabel": "서울 주요 거점",
        "fromLabel": "ICN 출발",
        "soonTitle": "확인 중 · 업데이트 예정",
        "sourceNote": "노선·요금·시간은 airport.kr·AREX·서울교통공사·각 버스 운수사, 명소 운영 정보는 국가유산청·퐁피두센터 한화·63 스카이피크닉·롯데월드·N서울타워·서울시 미래한강본부 공식 안내(2026년 12월) 기준. 당일 현장 안내를 다시 확인하세요.",
        "items": {
          "myeongdong": {
            "name": "명동",
            "tag": "리무진 6015 · AREX＋4호선",
            "lead": "리무진 6015는 명동역이 종점. 열차로는 AREX로 서울역까지 간 뒤 4호선으로 갈아탑니다.",
            "routes": [
              {
                "label": "공항 리무진 6015",
                "time": "소요 시간은 교통 상황에 따라 달라짐 — 노선에서 확인",
                "fare": "₩17,000",
                "where": "T1: 1층 5번 홈(5B-2) · T2: 지하1층 28번 홈",
                "note": "명동역 종점 · 충정로·공덕·마포 경유 · 매표소나 무인발권기에서 승차권 구매(티머니 태그 바로 탑승 불가)."
              },
              {
                "label": "AREX＋4호선",
                "time": "AREX로 서울역 → 4호선으로 명동",
                "fare": "일반열차 T1 ₩4,750 · T2 ₩5,350 · 직통 ₩13,000",
                "where": "AREX: 지하1층 교통센터 → 서울역",
                "note": "서울역에서 내려 4호선(명동 방면)으로 환승."
              }
            ],
            "pending": [
              "6015번 첫차·막차 시각과 정류소 위치 — 확인 중"
            ]
          },
          "itaewon": {
            "name": "이태원",
            "tag": "AREX＋6호선 · 리무진 6702",
            "lead": "이태원 직행 리무진(6030)은 운행 중단 중. AREX 일반열차로 공덕까지 간 뒤 6호선으로 갈아타거나, 리무진 6702로 이태원2동 정류소까지 가세요.",
            "notice": "리무진 6030(한남동·이태원·용산)은 운행 중단 중 — 운수사가 2027년 3월 3일까지 중단 연장을 공지했습니다(2026년 8월 27일). 정류소에서 기다리지 마세요.",
            "routes": [
              {
                "label": "AREX 일반열차＋6호선",
                "time": "AREX로 공덕 → 6호선으로 이태원",
                "fare": "T-money 기준 T1 ₩4,750 · T2 ₩5,350",
                "where": "지하1층 교통센터 — 일반열차 개찰구",
                "note": "일반열차만: 직통열차는 서울역까지 무정차. 공덕역에서 5·6호선 환승 — 6호선(이태원 방면)으로 갈아탑니다."
              },
              {
                "label": "공항 리무진 6702 (남산/동대문)",
                "time": "공항 출발 T1 06:05~23:05 · T2 05:45~22:45 · 35~45분 간격",
                "fare": "₩18,000 (어린이 ₩12,000)",
                "where": "T1: 1층 3B · T2: 지하1층 18번 홈",
                "note": "K공항리무진. 공항→시내 정류소에 '이태원2동 주민센터'와 '남산(그랜드하얏트서울호텔)' — 이태원역에서 오르막 쪽에 있습니다. 홈 번호는 airport.kr 버스 정보(2026년 12월) 기준 — 당일 현장 표지판 확인."
              }
            ],
            "pending": [
              "6702 정류소에서 이태원역까지 도보 경로 — 업데이트 예정"
            ]
          },
          "jongno": {
            "name": "종로",
            "tag": "리무진 6002 · AREX＋1호선",
            "lead": "리무진 6002는 종로를 지나 청량리역까지 갑니다. 열차로는 AREX로 서울역까지 간 뒤 1호선으로 갈아탑니다.",
            "routes": [
              {
                "label": "공항 리무진 6002",
                "time": "",
                "fare": "₩17,000",
                "where": "T1: 1층 6번 홈 · T2: 지하1층 30번 홈",
                "note": "청량리역행 · 동대문·종로·신촌·합정 경유 · 매표소나 무인발권기에서 승차권 구매. 홈 번호·요금은 airport.kr 노선 상세(2026년 12월) 기준 — 당일 재확인."
              },
              {
                "label": "AREX＋1호선",
                "time": "AREX로 서울역 → 1호선으로 종각·종로3가 방면",
                "fare": "일반열차 T1 ₩4,750 · T2 ₩5,350 · 직통 ₩13,000",
                "where": "AREX: 지하1층 교통센터 → 서울역",
                "note": "서울역에서 내려 1호선으로 환승."
              }
            ],
            "pending": [
              "종로 일대 6002번 정류소 이름 — 업데이트 예정"
            ]
          },
          "seoul": {
            "name": "서울역",
            "tag": "AREX 종점 · 1·4호선 · KTX",
            "lead": "공항철도 종점이 서울역 — 도심으로 가장 빠르고 확실한 방법입니다. 여기서 1·4호선과 KTX로 갈아탑니다.",
            "routes": [
              {
                "label": "AREX 직통열차",
                "time": "T1 43분 · T2 51분",
                "fare": "₩13,000 (어린이 ₩9,500)",
                "where": "지하1층 교통센터 — 직통열차 고객안내센터",
                "note": "지정좌석 · 별도 승차권(T-money 불가) · 공항 출발 첫차 T2 05:16 / T1 05:24, 막차 T2 22:40 / T1 22:48 · 하루 56회, 11:00~18:00 평균 약 35분 간격."
              },
              {
                "label": "AREX 일반열차",
                "time": "T1 59분 · T2 66분 (일부 열차 +2~6분)",
                "fare": "T-money 기준 T1 ₩4,750 · T2 ₩5,350",
                "where": "지하1층 교통센터 — 일반열차 개찰구",
                "note": "가장 저렴 · 김포공항·마곡나루·디지털미디어시티·홍대입구·공덕·서울역 정차 · 1회용 승차권 +₩100, ₩500 보증금은 도착역에서 환급."
              },
              {
                "label": "서울역에서 환승",
                "time": "",
                "fare": "",
                "where": "1호선 · 4호선 · KTX · 경의선",
                "note": "시청·명동·동대문 방면은 여기서 1호선이나 4호선으로 환승."
              }
            ],
            "pending": [
              "막차 이후 택시·심야 이동편 — 업데이트 예정"
            ]
          },
          "suseo": {
            "name": "수서역",
            "tag": "SRT · 3호선 · 수인분당선",
            "lead": "수서역은 강남의 SRT 고속철도 종착역. 인천공항에서는 리무진 6300, 또는 AREX와 지하철을 갈아타고 갑니다.",
            "routes": [
              {
                "label": "공항 리무진 6300",
                "time": "공항 출발 첫차 05:50 · 막차 23:07 · 하루 42회, 15~60분 간격",
                "fare": "₩17,000 (어린이 ₩11,000)",
                "where": "T1: 1층 4A~4B · T2: 지하1층 14~16번 홈",
                "note": "서울공항리무진(강일리버10단지·미사강변 방면) · 수서역(현대벤쳐빌) 정차 · 매표소나 무인발권기에서 승차권 구매."
              },
              {
                "label": "AREX＋3호선",
                "time": "AREX로 서울역 → 4호선으로 충무로 → 3호선으로 수서",
                "fare": "T-money 기준 T1 ₩4,750 · T2 ₩5,350",
                "where": "AREX: 지하1층 교통센터 → 서울역",
                "note": "SRT·3호선·수인분당선이 수서역에서 만납니다(SR 공식). 지하철 소요 시간·요금 — 확인 중."
              }
            ],
            "pending": [
              "6300 정류소와 SRT·지하철 입구 사이 도보 경로 — 업데이트 예정",
              "인천발 지하철만 이용할 때 소요 시간·요금 — 확인 중"
            ]
          },
          "gyeongbokgung": {
            "name": "경복궁",
            "tag": "3호선 경복궁역 5번 출구 · 리무진 6011 · 화요일 휴궁",
            "lead": "조선 왕조의 법궁. 3호선 경복궁역 5번 출구에서 도보 2분입니다. 동절기(11~2월)는 09:00~17:00, 입장 마감은 16:00이고 매주 화요일은 휴궁입니다.",
            "notice": "매주 화요일은 휴궁일입니다(공휴일·대체공휴일과 겹치면 그날은 개방하고, 다음 첫 비공휴일이 휴궁일).",
            "routes": [
              {
                "label": "공항 리무진 6011",
                "time": "공항 출발 T1 05:44~23:14 · T2 05:24~22:54 · 20~30분 간격 · 공항에서 약 65~80분",
                "fare": "성인 ₩17,000 · 어린이 ₩12,000",
                "where": "T1: 1층 5B-3 · T2: 지하1층 31번 홈",
                "note": "공항리무진. '경복궁역'(7번 출구 쪽) 정류소 하차 → 협생문 매표소까지 도보 약 10분(약 620m)."
              },
              {
                "label": "AREX＋3호선",
                "time": "AREX로 서울역 → 4호선으로 충무로 → 3호선으로 경복궁역",
                "fare": "T-money 기준 T1 ₩4,750 · T2 ₩5,350 (AREX 일반열차)",
                "where": "AREX: 지하1층 교통센터 → 서울역",
                "note": "3호선 경복궁역 5번 출구로 나오면 국립고궁박물관 앞 — 도보 2분. 서울역에서 1호선으로 종로3가 → 3호선으로 와도 됩니다."
              },
              {
                "label": "관람 정보",
                "time": "동절기(11~2월) 09:00~17:00 · 입장 마감 16:00 · 매주 화요일 휴궁",
                "fare": "성인 ₩3,000 · 외국인 만 7~18세 ₩1,500 · 한복 착용자·만 6세 이하·만 65세 이상 무료",
                "where": "매표소: 협생문 옆 (서울 종로구 사직로 161) · 3호선 경복궁역 5번 출구 도보 2분 / 5호선 광화문역 2번 출구 도보 6분",
                "note": "매월 마지막 수요일 '문화가 있는 날'은 전 연령 무료. 외국인 성인(만 19~64세) ₩3,000. 한복은 상·하의를 모두 갖춰 입어야 무료이며 과도한 노출은 인정되지 않습니다."
              },
              {
                "label": "수문장 교대의식 · 광화문",
                "time": "수문장 교대의식 10:00·14:00(약 20분) · 광화문 파수의식 11:00·13:00(약 10분) · 수문군 공개훈련 09:35·13:35(약 15분)",
                "fare": "무료 (경복궁 입장권 별도)",
                "where": "흥례문 일원 · 광화문 · 협생문 앞",
                "note": "매주 화요일·휴궁일 제외. 기상 상황이나 기관 사정에 따라 일정이 바뀔 수 있습니다. 별도 예약 없이 자유 관람."
              }
            ],
            "pending": [
              "야간관람(봄·가을 시즌) 2027년 일정 — 확인 중"
            ]
          },
          "b63": {
            "name": "63빌딩 (63스퀘어)",
            "tag": "5호선 여의나루역 · 63 스카이피크닉 · 퐁피두센터 한화",
            "lead": "여의도 63빌딩은 2026년 6월 복합문화공간으로 다시 태어났습니다. 새 전망대 '63 스카이피크닉'(60·63층)과 미술관 '퐁피두센터 한화'가 문을 열었고, 식당가 뒤로 여의도한강공원이 이어집니다. 옛 63아트·아쿠아플라넷63은 2024년 6월 30일 운영을 종료했습니다.",
            "notice": "옛 전망대 '63아트'와 수족관 '아쿠아플라넷63'은 2024년 6월 30일 영업 종료 — 2026년 12월 현재 63빌딩에서 운영하는 관람 시설은 63 스카이피크닉(60·63층)과 퐁피두센터 한화(별관 미술관)입니다. 나머지 구역은 식당·카페·라이프스타일 매장입니다.",
            "routes": [
              {
                "label": "공항 리무진 6007",
                "time": "공항 출발 T1 06:59~22:54 · T2 06:39~22:34 · 20~30분 간격 (하루 27회)",
                "fare": "성인 ₩17,000 · 어린이 ₩12,000",
                "where": "T1: 1층 6B · T2: 지하1층 27번 홈",
                "note": "공항리무진. '여의나루역'(2번 출구)·'켄싱턴호텔' 정류소에서 하차 → 63빌딩까지 도보 약 20분(약 1.1km). 261·5633·5634·영등포11번 버스로 63빌딩 앞까지. 영등포역·당산역 경유."
              },
              {
                "label": "AREX 일반열차＋5호선",
                "time": "AREX로 공덕 → 5호선으로 여의나루 (마포 경유, 약 2정거장)",
                "fare": "T-money 기준 T1 ₩4,750 · T2 ₩5,350 (AREX 일반열차)",
                "where": "AREX: 지하1층 교통센터 — 일반열차 개찰구",
                "note": "공덕역에서 5호선(여의나루 방면)으로 갈아타 여의나루역 1번 출구로. 출구에서 261·5633·5634·영등포11번 버스 또는 도보 약 20분(1.1km)."
              },
              {
                "label": "63 스카이피크닉 (60·63층 전망대)",
                "time": "매일 10:00~22:00 · 매표 09:50~21:30 · 정기 휴무 없음(대관 행사일 제외)",
                "fare": "성인(만 13~64세) ₩27,000 · 어린이(36개월~만 12세)·경로(만 65세 이상) ₩23,000 · 36개월 미만 무료",
                "where": "63빌딩 1층 티켓 부스 → 60층 전망대 · 63층 루프탑",
                "note": "2026년 6월 4일 개장한 새 전망대. 60층 스카이 인피니티·몰입형 영상관·스타벅스, 63층 헬리패드 루프탑(비·강풍·낙뢰 시 운영 중단). 퐁피두센터 한화 당일 티켓 소지 시 30% 할인(본인 1인)."
              },
              {
                "label": "퐁피두센터 한화 (별관 미술관)",
                "time": "월·화·목·금·일 10:00~18:00(입장 마감 17:30) · 수·토 10:00~21:00(입장 마감 20:30) · 매월 둘째·넷째 주 월요일 휴관",
                "fare": "성인 ₩25,000(샤갈) / ₩20,000(레픽 아나돌) / 통합권 ₩35,000 · 어린이(만 4~12세) ₩15,000 / ₩12,000 / ₩21,000",
                "where": "서울 영등포구 63로 50, 63빌딩 별관 · 5호선 여의나루역 1번 출구에서 버스 또는 도보",
                "note": "2026년 6월 4일 개관한 현대미술관. 2026년 12월 현재 전시: '샤갈, 너머의 여정'(1전시실), '레픽 아나돌, 기계 기억: 우주'(2전시실) — 모두 2027년 3월 28일까지. 온라인 예매는 매월 15일 10시에 익월분 오픈, 현장 발권도 가능. 재입장 불가."
              },
              {
                "label": "식당가 · 여의도한강공원",
                "time": "건물 식당가·카페 연중무휴(매장별 운영 시간 상이) · 여의도한강공원 24시간 개방",
                "fare": "무료 (공원)",
                "where": "63빌딩 지하 1층~지상 식당가 · 건물 뒤 여의도한강공원(여의나루역 2번 출구 쪽)",
                "note": "파빌리온·백리향·슈치쿠·워킹온더클라우드 등 미쉐린 맛집과 카페·라이프스타일 숍 25개 매장. 63빌딩 식당 당일 영수증 제시 시 63 스카이피크닉 20% 할인(최대 4명, 2026년 12월 31일까지)."
              }
            ],
            "pending": [
              "63빌딩 내 추가 개관 시설 일정 — 확인 중"
            ]
          },
          "seoulsky": {
            "name": "롯데타워 서울스카이",
            "tag": "2·8호선 잠실역 · 리무진 6705A · 117~123층 전망대",
            "lead": "555m 롯데월드타워 117~123층의 전망대. 2·8호선 잠실역(2호선 1·2번 출구 / 8호선 10·11번 출구)에서 롯데월드몰 지하 통로로 이어집니다.",
            "routes": [
              {
                "label": "공항 리무진 6705A",
                "time": "공항 출발 T1 05:20~23:15 · T2 05:00~22:55 · 25~45분 간격 (하루 33회)",
                "fare": "성인 ₩18,000 · 소아 ₩12,000",
                "where": "T1: 1층 4A · T2: 지하1층 19번 홈",
                "note": "K공항리무진. '잠실 롯데월드(직통)' 하차 — 롯데호텔월드 후문(샤롯데극장 옆) 도로변 정류소(24620). 롯데월드몰·타워까지 도보."
              },
              {
                "label": "AREX＋2호선",
                "time": "AREX로 서울역 → 4호선으로 동대문역사문화공원 → 2호선으로 잠실",
                "fare": "T-money 기준 T1 ₩4,750 · T2 ₩5,350 (AREX 일반열차)",
                "where": "AREX: 지하1층 교통센터 → 서울역",
                "note": "서울역에서 4호선으로 동대문역사문화공원(4정거장) → 2호선(잠실 방면)으로 환승. 잠실역 1·2번 출구 쪽 롯데월드몰 지하 1층이 서울스카이 매표소·입장구입니다."
              },
              {
                "label": "서울스카이 관람 정보",
                "time": "일~목 10:30~22:00 · 금·토 10:30~23:00 (매표·입장 마감 1시간 전) · 12월 24·25·31일은 00:30까지 연장",
                "fare": "성인(만 13세 이상) ₩33,000 · 어린이(36개월~만 12세) ₩29,000 · 패스트패스 ₩62,000",
                "where": "롯데월드타워 117~123층 · 매표소: 롯데월드몰 지하 1층",
                "note": "연중무휴. 118층 스카이데크(유리 바닥 전망대), 121~123층 전망대·카페. '스카이브릿지 투어'는 2026년 11월 30일~2027년 2월 28일 겨울 운휴."
              },
              {
                "label": "잠실역에서",
                "time": "2·8호선 잠실역 · 지하 통로로 롯데월드몰 연결",
                "fare": "",
                "where": "2호선 1·2번 출구 / 8호선 10·11번 출구 → 롯데월드몰 지하 1층",
                "note": "2호선 2번 출구에서 타워까지 약 311m. 역 지하 통로가 롯데월드몰 지하 1층 서울스카이 매표소로 이어집니다."
              }
            ],
            "pending": [
              "12월 24·25·31일 연장 운영(00:30) — 롯데월드 발표(2026.12.18) 기준, 당일 공식 홈페이지 확인"
            ]
          },
          "lotteworld": {
            "name": "롯데월드 어드벤처",
            "tag": "2·8호선 잠실역 4번 출구 · 리무진 6705A · 실내 테마파크",
            "lead": "실내 '어드벤처'와 석촌호수 위 야외 '매직아일랜드'로 나뉜 테마파크. 2·8호선 잠실역 4번 출구 쪽 지하 통로로 연결되어 비·눈에도 실내 시설을 이용할 수 있습니다.",
            "routes": [
              {
                "label": "공항 리무진 6705A",
                "time": "공항 출발 T1 05:20~23:15 · T2 05:00~22:55 · 25~45분 간격 (하루 33회)",
                "fare": "성인 ₩18,000 · 소아 ₩12,000",
                "where": "T1: 1층 4A · T2: 지하1층 19번 홈",
                "note": "K공항리무진. '잠실 롯데월드(직통)' 하차 — 롯데호텔월드 후문(샤롯데극장 옆) 도로변 정류소(24620)."
              },
              {
                "label": "AREX＋2호선",
                "time": "AREX로 서울역 → 4호선으로 동대문역사문화공원 → 2호선으로 잠실",
                "fare": "T-money 기준 T1 ₩4,750 · T2 ₩5,350 (AREX 일반열차)",
                "where": "AREX: 지하1층 교통센터 → 서울역",
                "note": "서울역에서 4호선으로 동대문역사문화공원 → 2호선(잠실 방면)으로 환승. 잠실역 4번 출구 쪽 지하 통로가 어드벤처 입구로 이어집니다."
              },
              {
                "label": "이용 정보",
                "time": "일~목 10:00~21:00 · 금·토 10:00~22:00(12월 25일 포함) · 12월 31일 10:00~23:59 · 매표·입장은 종료 1시간 전 마감",
                "fare": "종합이용권 1Day 성인 ₩67,000 · After4(16시 이후) ₩55,000 / 청소년 ₩58,000·₩47,000 / 어린이 ₩50,000·₩39,000",
                "where": "잠실역 4번 출구 → 지하 연결 통로 → 롯데월드 어드벤처",
                "note": "연중무휴. 종합이용권은 민속박물관 포함(입장 마감 18:00), 파크이용권(성인 ₩64,000·After4 ₩52,000)은 민속박물관 제외. 매직패스는 롯데월드 앱에서만 별도 판매. 어른 만 19세 이상·청소년 만 13~18세·어린이 36개월~만 12세."
              },
              {
                "label": "겨울 안전 운휴",
                "time": "야외 매직아일랜드는 기온·강풍·강수에 따라 일부 운휴",
                "fare": "",
                "where": "실내 어드벤처 · 야외 매직아일랜드",
                "note": "영하권·강풍·강수 시 야외 놀이시설이 멈출 수 있습니다. 2026년 12월 14~20일에는 '신밧드의 모험'이 정기점검으로 운휴 — 어트랙션별 일일 점검은 당일 공식 홈페이지 '운영/운휴' 달력에서 확인하세요."
              }
            ],
            "pending": [
              "날짜별 어트랙션 운휴 일정 — 당일 공식 달력 확인"
            ]
          },
          "namsan": {
            "name": "N서울타워 (남산타워)",
            "tag": "4호선 명동역 · 충무로역 · 순환버스 01A/01B · 남산케이블카",
            "lead": "남산 정상의 전망대. 일반 승용차는 올라갈 수 없어 남산순환버스(01A·01B), 남산케이블카, 도보 중 하나로 오릅니다. 4호선 명동역(케이블카) 또는 3·4호선 충무로역(순환버스)에서 출발하세요.",
            "notice": "N서울타워는 2027년 1~3월 리뉴얼 공사로 전망대 휴장 예정입니다(YTN 발표, 2026년 12월 3일). 공사 기간에도 타워 아래 서울타워플라자 식당·카페는 정상 운영하며, 2026년 12월 현재는 정상 관람 가능합니다. 재개장일은 미정.",
            "routes": [
              {
                "label": "공항 리무진 6702 (남산)",
                "time": "공항 출발 T1 06:05~23:05 · T2 05:45~22:45 · 35~45분 간격",
                "fare": "성인 ₩18,000 · 소아 ₩12,000",
                "where": "T1: 1층 3B · T2: 지하1층 18번 홈",
                "note": "K공항리무진. '남산(그랜드하얏트서울호텔)' 정류소 하차 → 남산케이블카 승강장까지 도보 약 10~15분. 남산순환버스 01A·01B로 갈아타도 됩니다."
              },
              {
                "label": "AREX＋4호선 (명동역)",
                "time": "AREX로 서울역 → 4호선으로 명동역",
                "fare": "T-money 기준 T1 ₩4,750 · T2 ₩5,350 (AREX 일반열차)",
                "where": "AREX: 지하1층 교통센터 → 서울역",
                "note": "명동역 3번 출구로 나와 퍼시픽호텔 오른쪽 길로 도보 약 10분 → 남산케이블카 승강장. 순환버스는 충무로역 2번 출구에서."
              },
              {
                "label": "남산케이블카",
                "time": "매일 10:00~23:00 · 매표 마감 왕복 22:30 / 편도 22:45 · 편도 약 3분",
                "fare": "대인 왕복 ₩15,000 · 편도 ₩12,000 / 소인(36개월~12세) 왕복 ₩11,500 · 편도 ₩9,000",
                "where": "승강장: 서울 중구 소파로 83 · 4호선 명동역 3번 출구 도보 약 10분",
                "note": "현장 매표만 가능(예약 불가). 무료 경사 엘리베이터 '남산 오르미'(09:00~23:00, 매주 월요일 09:00~14:00 점검)로 승강장 이동. 강풍·호우·점검 시 운휴."
              },
              {
                "label": "남산순환버스 01A · 01B",
                "time": "매일 06:30~23:00 · 01A 약 9분 간격 · 01B 약 14분 간격",
                "fare": "₩1,500 (교통카드만 · 환승 가능)",
                "where": "충무로역(3·4호선) 2번 출구 · 동대입구역(3호선) 6번 출구",
                "note": "'남산서울타워' 정류소 하차 → 도보 약 5분. 01A는 경복궁·안국·인사동·명동·남대문시장을 경유하는 긴 순환선, 01B는 충무로·동대입구·남산케이블카를 잇는 짧은 순환선."
              },
              {
                "label": "N서울타워 전망대",
                "time": "평일 10:00~22:30 · 주말·공휴일 10:00~23:00 (입장 마감 운영 종료 30분 전) · 연중무휴",
                "fare": "대인(만 13세 이상) ₩29,000 · 소인(만 3~12세)·경로(만 65세 이상) ₩23,000 · 36개월 미만 무료(보호자 1인당 1명)",
                "where": "서울 용산구 남산공원길 105 · 타워 5층 전망대",
                "note": "예약 없이 당일 현장 발권 가능. 타워 아래 서울타워플라자 식당·카페·스타벅스 더남산서울타워점은 별도. 2027년 1~3월 전망대 휴장 예정."
              }
            ],
            "pending": [
              "2027년 1~3월 리뉴얼 기간 케이블카·순환버스 운행 여부 — 확인 중"
            ]
          },
          "hangang": {
            "name": "한강공원 (반포·여의도)",
            "tag": "반포 달빛무지개분수 · 여의도 여의나루역 · 한강라면 · 배달존",
            "lead": "돗자리 펴고 치킨과 한강라면을 먹으며 강바람을 맞는 서울 대표 피크닉 명소. 반포한강공원(달빛무지개분수·세빛섬)과 여의도한강공원(물빛광장·63빌딩) 모두 24시간 무료 개방입니다.",
            "notice": "겨울에는 반포 달빛무지개분수가 가동하지 않습니다. 2026년 가동은 10월 31일 종료(가동 시즌 3월 15일~10월) — 12월에는 분수쇼 대신 반포대교·세빛섬 야경과 한강 피크닉을 즐기세요.",
            "routes": [
              {
                "label": "반포한강공원 · 달빛무지개분수",
                "time": "가동 시즌 3월 15일~10월 (2026 시즌은 10월 31일 종료) · 2026년 야간 19:30·20:00·20:30 3회, 매회 20분",
                "fare": "무료",
                "where": "3·7·9호선 고속터미널역 8-1·8-2번 출구 도보 약 15분 · 9호선 신반포역 1번 출구 · 4호선 동작역 1·2번 출구",
                "note": "동절기(11월~3월 중순)는 시설 보호로 가동 중단. 서울시는 2026년 6월 1일부터 에너지 절감을 위해 회차를 줄여 운영했습니다(기존 5회 → 3회). 우천 예보·풍속 7m/s 이상·탁도 15NTU 이상이면 중지. 반포대교 상·하류 1,140m, 세계 최장 교량분수."
              },
              {
                "label": "반포 피크닉 · 한강라면 · 배달존",
                "time": "공원 24시간 개방 · 편의점·라면 조리기·대여소는 매장별 운영 시간 확인",
                "fare": "공원 무료 · 한강라면(봉지라면+전용 용기) 약 ₩4,000~4,500 · 돗자리 세트 대여 별도",
                "where": "반포나들목(고속터미널역 8-1번 출구 쪽) · CU 한강르네상스 반포1호점 · 세븐일레븐 서래나루점 · GS25 한강르네상스 반포2호점",
                "note": "편의점에서 봉지라면과 전용 용기를 사서 매장 밖 즉석 라면 조리기에 끓여 먹습니다(용기 바코드 스캔 → 시작 버튼, 계란은 1분 남았을 때). 배달은 '반포 배달존1'(반포대교 하부 달빛광장 내) 또는 '반포 배달존2'(반포 제2주차장 내)를 주소로 지정 — 배달 이륜차는 공원 안으로 들어오지 못합니다."
              },
              {
                "label": "여의도한강공원 · 물빛광장·63빌딩",
                "time": "공원 24시간 개방 · 연중무휴",
                "fare": "무료",
                "where": "5호선 여의나루역 2·3번 출구 도보 약 3분 → 물빛광장·잔디광장 · 9호선 국회의사당역 1번 출구 도보 약 12분",
                "note": "여의나루역 2번 출구로 나오면 바로 잔디광장과 편의점. 물빛광장 수변 계단에서 노을·야경, 마포대교 남단 잔디광장에서 63빌딩 뷰. 63빌딩(63 스카이피크닉·퐁피두센터 한화)까지 강변 따라 이어집니다."
              },
              {
                "label": "여의도 한강라면 · 배달존 · 돗자리",
                "time": "편의점·대여소 매장별 운영 시간 확인 (주말 저녁 대기 가능)",
                "fare": "한강라면 약 ₩4,000~4,500 · 돗자리·미니테이블 세트 약 ₩10,000~15,000(4시간, 업체별 상이)",
                "where": "CU 한강여의도1·3·4호점 · 이마트24 한강파라다이스점 · CU 여의도선착장1·2호점 등 8곳 · 여의나루역 2번 출구 앞 대여소",
                "note": "배달존 4곳: ① 여의나루역 3번 출구 여의도나들목 앞 ② 여의나루역 2번 출구 여의도2호매점 앞 ③ 물빛광장 옆 여의도3호매점 앞 계단 위 ④ 임시배달존 — 서강대교 남단 공영주차장 내. 배달앱에서 '여의도 배달존+번호'를 주소로 지정하고 라이더 도착에 맞춰 수령하세요. 그늘막·텐트는 3~11월 지정 구역에서만 허용(12~2월 설치 금지), 돗자리는 연중 가능."
              },
              {
                "label": "공항 리무진 6007 (여의도)",
                "time": "공항 출발 T1 06:59~22:54 · T2 06:39~22:34 · 20~30분 간격 (하루 27회)",
                "fare": "성인 ₩17,000 · 어린이 ₩12,000",
                "where": "T1: 1층 6B · T2: 지하1층 27번 홈",
                "note": "공항리무진. '여의나루역'(2번 출구) 정류소 하차 → 도보 약 3분이면 여의도한강공원. 반포로는 여의나루역에서 버스·택시(또는 아래 지하철 편)."
              },
              {
                "label": "AREX＋지하철 (여의도·반포)",
                "time": "AREX로 공덕(여의도) 또는 서울역(반포) → 지하철 환승",
                "fare": "T-money 기준 T1 ₩4,750 · T2 ₩5,350 (AREX 일반열차)",
                "where": "AREX: 지하1층 교통센터 — 일반열차 개찰구",
                "note": "여의도: AREX 일반열차로 공덕역 → 5호선으로 여의나루역(마포 경유). 반포: 서울역에서 4호선으로 동작역(1·2번 출구, 도보 약 15분) 또는 4호선 충무로역에서 3호선으로 고속터미널역(8-1·8-2번 출구)."
              }
            ],
            "pending": [
              "2027년 달빛무지개분수 시즌 개막일·운영 회차 — 확인 중",
              "배달앱별 한강공원 배달 가능 매장·결제 방법 — 확인 중"
            ]
          }
        },
        "navLabel": "서울 주요 거점 · 명소",
        "groupLabels": {
          "districts": "서울 주요 거점",
          "attractions": "서울 주요 명소"
        },
        "explore": {
          "title": "현장 사진·영상 보기",
          "maps": "방문자 사진·리뷰 (Google Maps)",
          "youtube": "현장 영상 (YouTube)",
          "instagram": "실시간 후기 사진 (Instagram)"
        },
        "aff": {
          "seoulsky": "서울스카이 입장권 보기",
          "lotteworld": "롯데월드 입장권 보기",
          "seoul": "AREX 직통열차 예약",
          "note": "클룩 제휴 링크 — 예약 시 추가 비용 없이 소정의 수수료를 받을 수 있습니다."
        },
        "photoCaptions": {
          "myeongdong": [
            "명동 쇼핑 거리",
            "명동 야시장 길거리 음식"
          ],
          "itaewon": [
            "이태원 거리와 상점",
            "이태원로 거리 풍경"
          ],
          "jongno": [
            "북촌 한옥마을 골목",
            "익선동 한옥 골목"
          ],
          "seoul": [
            "서울역 광장",
            "서울역 AREX 공항철도 매표소"
          ],
          "suseo": [
            "수서역 SRT 승강장 외관"
          ],
          "gyeongbokgung": [
            "경복궁 근정전 정면",
            "경복궁 수문장 교대의식"
          ],
          "b63": [
            "63빌딩 전경",
            "한강공원에서 본 63빌딩 야경"
          ],
          "seoulsky": [
            "롯데월드타워 전경",
            "서울스카이에서 내려다본 석촌호수"
          ],
          "lotteworld": [
            "롯데월드 어드벤처 실내",
            "매직아일랜드 성과 석촌호수"
          ],
          "namsan": [
            "남산 N서울타워 노을",
            "남산 케이블카(곤돌라)"
          ],
          "hangang": [
            "여의도 한강공원과 63빌딩",
            "반포대교 달빛무지개분수"
          ]
        }
      },
      "subway": {
        "title": "서울 지하철 환승 노선도 — 공항철도에서 명소까지",
        "sub": "인천공항에서 타는 AREX와 서울 지하철 1·2·3·4·5·6·9호선의 주요 환승역, 그리고 각 거점·명소로 이어지는 역을 한 장에 정리했습니다.",
        "aria": "서울 지하철 환승 노선도",
        "zoom": "확대 보기",
        "close": "닫기",
        "note": "노선 색은 서울교통공사·공항철도 공식 노선 색 기준. 역 사이 구간은 주요 환승역만 간단히 나타낸 것이며 실제 노선은 더 많은 역을 경유합니다.",
        "officialTitle": "공식 지하철 노선도 더 보기",
        "links": [
          {
            "label": "Visit Seoul — 서울 지하철 안내·노선도",
            "url": "https://korean.visitseoul.net/getting-around-seoul"
          },
          {
            "label": "서울교통공사 — 수도권 지하철 노선도 4개 언어 다운로드 (공공데이터포털)",
            "url": "https://www.data.go.kr/data/15120713/fileData.do"
          },
          {
            "label": "서울교통공사 사이버 스테이션",
            "url": "https://www.seoulmetro.co.kr/kr/cyberStation.do"
          }
        ],
        "badges": {
          "suin": "수인분당",
          "KTX": "KTX",
          "SRT": "SRT"
        },
        "stations": {
          "t2": "인천공항 T2",
          "t1": "인천공항 T1",
          "gimpo": "김포공항",
          "hongik": "홍대입구",
          "gongdeok": "공덕",
          "seoul": "서울역",
          "jonggak": "종각",
          "jongno3": "종로3가",
          "dghcp": "동대문역사문화공원",
          "jamsil": "잠실",
          "gyeongbokgung": "경복궁",
          "chungmuro": "충무로",
          "express": "고속터미널",
          "suseo": "수서",
          "myeongdong": "명동",
          "yeouido": "여의도",
          "yeouinaru": "여의나루",
          "gwanghwamun": "광화문",
          "itaewon": "이태원"
        },
        "hints": {
          "jamsil": "롯데타워·롯데월드",
          "chungmuro": "남산타워 (순환버스)",
          "express": "반포한강공원",
          "suseo": "SRT",
          "yeouinaru": "여의도한강·63빌딩",
          "myeongdong": "남산케이블카",
          "yeouido": "여의도한강공원"
        },
        "lineNames": {
          "arex": "AREX 공항철도",
          "1": "1호선",
          "2": "2호선",
          "3": "3호선",
          "4": "4호선",
          "5": "5호선",
          "6": "6호선",
          "9": "9호선"
        }
      },
      "brandName": "K트립 가이드",
      "view": {
        "label": "화면",
        "auto": "자동",
        "mobile": "📱 모바일",
        "pc": "💻 PC",
        "aria": "화면 모드"
      },
      "cta": {
        "primary": "▶ 가이드 보기",
        "secondary": "🚇 지하철 노선도"
      },
      "share": {
        "button": "공유",
        "title": "K트립 가이드 공유",
        "urlLabel": "링크",
        "copy": "🔗 링크 복사",
        "copied": "링크를 복사했어요",
        "copyFail": "아래 링크를 길게 눌러 복사해 주세요",
        "native": "📤 공유하기",
        "nativeUnavailable": "링크를 복사했어요 — 원하는 곳에 붙여넣으세요",
        "qr": "📱 QR 코드",
        "qrTitle": "QR 코드로 K트립 가이드 열기",
        "qrNote": "휴대폰 카메라를 코드에 비춰 주세요.",
        "close": "닫기",
        "text": "K트립 가이드 — 인천공항에서 서울까지: 5분 체크리스트, 터미널 지도, 지하철 노선도."
      },
      "tabGroups": {
        "seoul": "서울·수도권",
        "jeju": "제주"
      },
      "jeju": {
        "hero": {
          "kicker": "제주국제공항 · CJU",
          "h1a": "제주는 환승지가 아니라",
          "h1b": "여행의 목적지.",
          "lead": "동쪽의 성산과 우도, 중앙의 한라산, 남쪽의 중문과 서귀포, 서쪽의 애월과 협재. 제주공항에서 바로 갈 수 있는 가볼 만한 곳 8곳을 2026년 운영시간·입장료·버스와 배편까지 한 번에 정리했어요.",
          "stats": [
            {
              "big": "₩1,150",
              "label": "T-money 카드 기준 시내버스 성인 요금 (현금 승차 불가)"
            },
            {
              "big": "101 · 111 · 181",
              "label": "공항에서 제주 네 방향으로 나가는 급행버스"
            },
            {
              "big": "₩11,000",
              "label": "우도 도항선 성인 왕복 (도립공원 입장료 포함)"
            }
          ],
          "verified": "제주 공식 안내로 확인 · 2026년 12월"
        },
        "jump": {
          "aria": "제주 가이드 바로가기",
          "items": [
            "가볼 만한 곳",
            "공항 교통",
            "1일 코스",
            "준비물"
          ]
        },
        "spots": {
          "title": "제주 가볼 만한 곳",
          "sub": "하루를 통째로 쓸 만한 8곳. 2026년 운영시간·입장료와 제주공항에서 가는 방법을 담았어요. 곳을 누르면 자세히 보여요.",
          "navLabel": "제주 명소 선택",
          "explore": {
            "title": "현장 사진·영상 보기",
            "maps": "방문자 사진·리뷰 (Google Maps)",
            "youtube": "현장 영상 (YouTube)",
            "instagram": "실시간 후기 사진 (Instagram)"
          },
          "sourceNote": "운영시간·입장료·배편은 비짓제주, 제주특별자치도, 한라산국립공원, 서귀포 E-Ticket, 제주버스정보시스템, 한국공항공사 안내(2026년 12월 확인) 기준입니다. 날씨에 따라 통제되거나 시간표가 바뀔 수 있으니 방문 당일 다시 확인하세요.",
          "items": {
            "seongsan": {
              "name": "성산일출봉",
              "area": "동쪽 · 서귀포시 성산읍",
              "line": "유네스코 세계자연유산 · 일출 명소",
              "tag": "동절기 06:00~18:00 · 성인 ₩5,000 · 첫째 월요일 휴무",
              "lead": "바다 위로 솟은 거대한 화산 분화구. 정상까지 계단으로 약 30~40분, 맞은편 바다에는 우도가 한눈에 들어옵니다.",
              "notice": "동절기(11~2월) 06:00~18:00, 매표 마감 17:00. 매월 첫째 월요일 휴무(공휴일이면 다음 날). 입장료 성인 ₩5,000 · 청소년·어린이 ₩2,500, 주차 무료. 음식물 반입 금지.",
              "routes": [
                {
                  "label": "공항 급행 111",
                  "time": "공항 07:20~21:30 · 35~70분 간격 · 성산일출봉입구까지 약 75~85분",
                  "fare": "교통카드 ₩2,000~3,000 (거리비례)",
                  "where": "공항 1번 게이트 앞 ① 급행(표선·성산·남원) 승강장 → 성산일출봉입구 하차",
                  "note": "하차 후 매표소까지 도보 약 10분. 101번(일주동로)도 성산 방면을 지납니다."
                },
                {
                  "label": "렌터카 · 택시",
                  "time": "공항에서 차로 약 70분",
                  "fare": "렌터카는 국제운전면허증(IDP) 필수",
                  "where": "공항 3·5번 게이트 앞 렌터카 셔틀",
                  "note": "주차장 무료. 일출을 보려면 일출 1시간 전에 도착하세요."
                }
              ],
              "photos": [
                "성산일출봉 항공 전경",
                "수국과 성산일출봉"
              ]
            },
            "udo": {
              "name": "우도",
              "area": "동쪽 · 제주시 우도면",
              "line": "성산포항에서 배로 10~15분",
              "tag": "성인 왕복 ₩11,000 · 11~2월 막배 17:00 · 외부 렌터카 반입 제한",
              "lead": "성산포항에서 배로 10~15분, 소가 누운 모양의 섬. 우도봉 전망대·검멀레해변·산호해변과 땅콩 아이스크림이 대표 코스입니다.",
              "notice": "성산항 출발 08:00~17:00(30분 간격), 우도 출발 07:30~17:00 (11~2월). 성인 왕복 ₩11,000(도립공원 입장료 ₩1,000 포함). 2026년 8월~2029년 7월 외부 렌터카 반입 제한(우도 1박 이상 숙박 등 예외).",
              "routes": [
                {
                  "label": "공항 급행 111 → 성산포항",
                  "time": "공항 07:20~21:30 · 약 85~90분",
                  "fare": "교통카드 ₩2,000~3,000",
                  "where": "공항 1번 게이트 앞 ① 급행 승강장 → 성산항(성산포항) 하차",
                  "note": "터미널까지 도보 약 5분. 성산일출봉과 같은 방향이라 함께 묶기 좋습니다."
                },
                {
                  "label": "우도 도항선",
                  "time": "성산항 08:00~17:00 · 30분 간격 · 약 10~15분",
                  "fare": "성인 왕복 ₩11,000 (입도 ₩6,000 + 출도 ₩5,000)",
                  "where": "성산포항종합여객터미널 (서귀포시 성산읍 성산등용로 112-7)",
                  "note": "여권 등 사진이 붙은 신분증과 승선신고서 필요. 풍랑·안개 시 결항하니 당일 성산대합실(064-782-5671) 확인."
                },
                {
                  "label": "우도 안 이동",
                  "time": "전기차·자전거 대여 또는 도보(섬 둘레 약 17km)",
                  "fare": "현장 요금",
                  "where": "천진항 · 하우목동항",
                  "note": "외부 렌터카는 숙박 등 예외 아니면 반입 불가. 마을버스 921·922번도 운행."
                }
              ],
              "photos": [
                "우도 해안 전경",
                "우도 해변과 등대 절벽"
              ]
            },
            "hallasan": {
              "name": "한라산",
              "area": "중앙 · 한라산국립공원",
              "line": "해발 1,950m · 영실·어리목은 예약 없이",
              "tag": "입장료 무료 · 백록담은 예약제 · 동절기 입산 마감 11:30~12:00",
              "lead": "영실·어리목 탐방로는 예약 없이 해발 1,700m 윗세오름까지 오를 수 있습니다. 백록담 정상(성판악·관음사)은 탐방예약이 필수입니다.",
              "notice": "동절기(10~3월) 입산 05:00 시작. 어리목·영실 입구 12:00, 성판악·관음사 11:30 마감. 성판악·관음사 정상 구간 예약은 매월 첫 업무일 09:00 다음 달분 오픈(1인 최대 4명·주 1회). 당일 QR코드와 신분증 확인.",
              "routes": [
                {
                  "label": "공항 급행 181 → 성판악",
                  "time": "공항 06:05~22:30 · 약 50~60분",
                  "fare": "교통카드 ₩2,000~3,000",
                  "where": "공항 1번 게이트 앞 ② 급행(5·16로·일주동로) 승강장 → 성판악 하차",
                  "note": "성판악 입구 바로 하차. 181은 서귀포·중문을 돌아 공항으로 돌아오는 순환 노선입니다."
                },
                {
                  "label": "제주버스터미널 240 → 어리목·영실",
                  "time": "터미널에서 어리목 약 35분 · 영실 약 50분",
                  "fare": "교통카드 ₩1,150",
                  "where": "제주버스터미널 (공항에서 315·332 등으로 약 15~20분)",
                  "note": "어리목 입구에서 탐방로까지 도보 약 10분, 영실은 매표소에서 약 40분."
                },
                {
                  "label": "관람 정보",
                  "time": "동절기 입산 05:00~ · 어리목·영실 12:00 / 성판악·관음사 11:30 마감",
                  "fare": "무료 (국립공원 입장료 없음)",
                  "where": "성판악·관음사·어리목·영실 탐방로 (제주시·서귀포시)",
                  "note": "예약: visithalla.jeju.go.kr. 기상특보 시 부분·전면 통제. 윗세오름 15:00, 동능정상 13:30까지 하산."
                }
              ],
              "photos": [
                "백록담 설경",
                "영실탐방로와 한라산"
              ]
            },
            "saryeoni": {
              "name": "사려니숲길",
              "area": "중산간 · 제주시 조천읍",
              "line": "한라산 둘레길 · 10km 숲길",
              "tag": "09:00~17:00 · 무료 · 연중무휴",
              "lead": "한라산 둘레길 가운데 가장 유명한 10km 숲길. 삼나무 숲과 붉은오름 입구 쪽 완만한 코스가 산책하기 좋습니다.",
              "notice": "09:00~17:00(17:00까지 퇴장), 입장료·주차료 무료. 비자림로 입구는 별도 주차장이 없어 남조로변 붉은오름 입구 주차장 이용. 음식물 반입 금지(물은 가능). 우천·폭설 시 통제될 수 있습니다.",
              "routes": [
                {
                  "label": "공항 급행 101·111·112·132",
                  "time": "약 25~35분",
                  "fare": "교통카드 ₩2,000~3,000",
                  "where": "공항 1번 게이트 앞 ①(111·112·132) 또는 ②(101) 급행 승강장 → 교래사거리·붉은오름 입구",
                  "note": "남조로변 사려니숲길 정류장에서 하차하면 입구가 가깝습니다."
                },
                {
                  "label": "렌터카 · 택시",
                  "time": "공항에서 약 30~40분",
                  "fare": "렌터카는 국제운전면허증(IDP) 필수",
                  "where": "공항 3·5번 게이트 앞 렌터카 셔틀",
                  "note": "남조로변 붉은오름 입구 주차장(무료) 권장. 왕복 약 2~2시간 30분."
                }
              ],
              "photos": [
                "사려니숲길 전경",
                "사려니숲길 산책로"
              ]
            },
            "hyeopjae": {
              "name": "협재 · 애월 해변",
              "area": "서쪽 · 제주시 한림읍·애월읍",
              "line": "비양도가 보이는 백사장과 해안도로",
              "tag": "해변 상시 개방 · 무료 · 한림공원 11~1월 매표 09:00~16:30",
              "lead": "에메랄드빛 얕은 바다와 앞바다 비양도. 바로 옆 한림공원(협재굴·쌍용굴)과 애월 한담해안산책로를 함께 묶기 좋습니다.",
              "notice": "협재해수욕장은 상시 개방·무료, 물놀이 안전관리 기간은 6~9월. 한림공원은 11~1월 매표 09:00~16:30, 성인 ₩15,000·청소년 ₩10,000·어린이 ₩9,000. 12월 협재 공영주차장 무료.",
              "routes": [
                {
                  "label": "공항 급행 102",
                  "time": "애월 약 32~37분 · 협재 약 50~60분",
                  "fare": "교통카드 ₩2,000~3,000",
                  "where": "공항 4번 게이트 앞 ④ 급행(대정·화순·일주서로) 승강장 → 애월환승정류장·한림환승정류장",
                  "note": "애월해안도로·한담산책로는 애월에서, 협재해변·한림공원은 한림에서 하차."
                },
                {
                  "label": "렌터카 · 택시",
                  "time": "공항에서 협재 약 50분",
                  "fare": "렌터카는 국제운전면허증(IDP) 필수",
                  "where": "공항 3·5번 게이트 앞 렌터카 셔틀",
                  "note": "애월~협재 해안도로 드라이브. 12월은 일몰이 빨라 오후 일찍 방문하세요."
                }
              ],
              "photos": [
                "협재해수욕장 항공 전경",
                "애월 곽지해변"
              ]
            },
            "jungmun": {
              "name": "중문 주상절리대 · 천지연폭포",
              "area": "남쪽 · 서귀포시 중문·서귀포시내",
              "line": "육각 돌기둥 해안 절벽과 밤 10시까지 여는 폭포",
              "tag": "주상절리대 09:00~17:50 · 천지연폭포 09:00~22:00 · 성인 각 ₩2,000",
              "lead": "남쪽 핵심 2곳. 중문 해안의 주상절리대는 용암이 바닷물과 만나 만든 육각 돌기둥이 병풍처럼 펼쳐지고, 서귀포 시내 천지연폭포는 늦은 밤까지 열려 있습니다.",
              "notice": "주상절리대 09:00~17:50(매표 마감 17:30) · 천지연폭포 09:00~22:00(입장 마감 21:20). 성인 각 ₩2,000, 청소년·어린이 ₩1,000. 주상절리대 주차 ₩2,000.",
              "routes": [
                {
                  "label": "공항 리무진 600 · 601",
                  "time": "중문 약 50~70분 · 서귀포칼호텔 약 100~110분",
                  "fare": "중문 ₩4,500 · 서귀포 ₩5,500 (거리비례)",
                  "where": "공항 5번 게이트 앞 리무진 승강장",
                  "note": "601은 중문 컨벤션센터 종점, 600은 서귀포칼호텔까지. 주상절리대는 컨벤션센터 하차 후 도보 약 15분."
                },
                {
                  "label": "공항 급행 181 · 182",
                  "time": "중문 약 50~60분 · 서귀포 약 65~75분",
                  "fare": "교통카드 ₩2,000~3,000",
                  "where": "1번 게이트 ②(181) 또는 4번 게이트 ⑤(182) 급행 승강장",
                  "note": "중문환승정류장·서귀포버스터미널 하차 후 시내버스로 이동."
                }
              ],
              "photos": [
                "대포 주상절리대",
                "야간의 천지연폭포"
              ]
            },
            "dongmun": {
              "name": "동문시장 · 야시장",
              "area": "제주시내 · 제주시 관덕로14길 20",
              "line": "제주 원도심 대표 시장과 저녁 먹자골목",
              "tag": "시장 07:00~21:00 · 야시장 11~4월 18:00~24:00 · 무료",
              "lead": "제주시 원도심의 대표 시장. 감귤·건어물·기념품과 8번 게이트 주변 야시장, 8~10번 게이트 사이 먹자골목이 핵심입니다.",
              "notice": "시장 평균 07:00~21:00(점포별 상이), 연중무휴. 야시장은 11~4월 18:00~24:00(5~10월 19:00~), 재료 소진 시 조기 마감. 공영주차장 최초 30분 무료.",
              "routes": [
                {
                  "label": "공항 시내버스 315 · 332",
                  "time": "약 15~20분 (약 10개 정류장)",
                  "fare": "교통카드 ₩1,150",
                  "where": "공항 2번 게이트 앞 ③ 또는 5번 게이트 앞 ⑥ 일반 승강장 → 중앙로(동문시장) 하차",
                  "note": "시내 방면인지 행선지 확인. 공항에서 택시로 약 10~15분."
                },
                {
                  "label": "공항 택시",
                  "time": "약 10~15분",
                  "fare": "미터기 요금",
                  "where": "공항 3번 게이트 → 횡단보도 건너 택시 승강장",
                  "note": "야시장 후 귀가는 동문로터리 정류장 막차 시간 확인."
                }
              ],
              "photos": [
                "동문시장 입구",
                "동문시장 먹자골목"
              ]
            },
            "seopjikoji": {
              "name": "섭지코지 · 광치기해변",
              "area": "동쪽 · 서귀포시 성산읍",
              "line": "성산일출봉을 마주 보는 해안 산책로",
              "tag": "무료 · 상시 개방 · 연중무휴",
              "lead": "성산일출봉을 정면으로 바라보는 해안 산책로와 광치기해변. 성산일출봉·우도 일정과 함께 묶기 좋습니다.",
              "notice": "섭지코지·광치기해변 모두 무료·상시 개방. 주차 요금과 입장 통제는 현장 안내 확인. 겨울 바람이 강해 방풍옷을 준비하세요.",
              "routes": [
                {
                  "label": "공항 급행 111",
                  "time": "약 75~85분",
                  "fare": "교통카드 ₩2,000~3,000",
                  "where": "공항 1번 게이트 앞 ① 급행 승강장 → 성산일출봉입구·고성리 하차",
                  "note": "하차 후 섭지코지·광치기해변까지 도보 또는 짧은 택시·버스 이동."
                },
                {
                  "label": "관람 정보",
                  "time": "상시 개방 · 연중무휴",
                  "fare": "무료",
                  "where": "서귀포시 성산읍 고성리 일대",
                  "note": "일출·일몰 명소. 성산일출봉 매표소와 가까워 함께 도는 코스로 좋습니다."
                }
              ],
              "photos": [
                "섭지코지 해안",
                "광치기해변과 성산일출봉"
              ]
            }
          }
        },
        "transport": {
          "title": "제주공항에서 주요 권역 가는 법",
          "sub": "몇 번 게이트에서 어떤 버스를 타고 얼마인지 — 차 없이도, 렌터카가 있어도 한눈에 볼 수 있게 정리했어요.",
          "gatesTitle": "공항 1층 게이트별 승강장",
          "gatesSub": "나가기 전에 승강장부터 확인하세요. 급행은 1·4번 게이트, 리무진은 5번 게이트입니다.",
          "gates": [
            {
              "gate": "1",
              "title": "급행버스 · 시내버스(구제주)",
              "rows": [
                "① 급행(표선·성산·남원): 111·112·121·122·131·132",
                "② 급행(5·16로·일주동로): 101·181",
                "시내버스(구제주 방면): 90·100·500번대 등",
                "급행 성인 교통카드 ₩2,000~3,000 · 일반 ₩1,150"
              ]
            },
            {
              "gate": "2",
              "title": "일반·심야버스 · 시내버스(신제주)",
              "rows": [
                "③ 일반·심야(용담·시청 방면): 315·325·331·343·365 등, 심야 3003·3004",
                "시내버스(신제주 방면): 200·36·37번대 등",
                "동문시장·제주시청 방면은 315·332 등"
              ]
            },
            {
              "gate": "3",
              "title": "택시 · 렌터카 셔틀",
              "rows": [
                "게이트 밖 횡단보도를 건너면 택시 승강장",
                "렌터카 셔틀: 3번 또는 5번 게이트 → 횡단보도 → '렌터카하우스 가는 길' 표지 → 예약 업체 승강장 확인"
              ]
            },
            {
              "gate": "4",
              "title": "급행버스(대정·화순 · 평화로)",
              "rows": [
                "④ 급행(대정·화순·일주서로): 102·151·152",
                "⑤ 급행(평화로): 182·800·800-1 · 800번대는 서귀포터미널·혁신도시 방면"
              ]
            },
            {
              "gate": "5",
              "title": "리무진 600·601 · 일반·심야",
              "rows": [
                "게이트에서 오른쪽 10m → 리무진 승강장",
                "600 → 중문 경유 서귀포칼호텔 (06:30~22:20, ₩1,300~5,500)",
                "601 → 중문 제주국제컨벤션센터 (06:00~21:02, ₩1,300~4,500)",
                "⑥ 일반·심야(노형·연동): 315·325·453·454 등, 심야 3001"
              ]
            }
          ],
          "areasTitle": "행선지로 빠르게 고르기",
          "areasSub": "시간·요금은 성인 교통카드 또는 공시 운임 기준. 심야·휴일 시간표는 달라질 수 있습니다.",
          "areas": [
            {
              "dest": "성산·우도",
              "mode": "1번 게이트 ① 급행 111·112",
              "time": "약 80~90분",
              "fare": "₩2,000~3,000",
              "where": "성산일출봉입구·성산항 하차 → 우도는 성산포항 도항선"
            },
            {
              "dest": "중문·서귀포",
              "mode": "5번 게이트 리무진 600·601 / 급행 181·182·800",
              "time": "중문 50~70분 · 서귀포 65~110분",
              "fare": "리무진 ₩4,500~5,500 · 급행 ₩2,000~3,000",
              "where": "주상절리대·천지연폭포·중문 호텔·서귀포시내"
            },
            {
              "dest": "한라산·사려니",
              "mode": "① 111·112·132 → 교래 / ② 181 → 성판악 / 터미널 240 → 어리목·영실",
              "time": "교래 25~35분 · 성판악 50~60분",
              "fare": "급행 ₩2,000~3,000 · 240번 ₩1,150",
              "where": "사려니숲길·성판악·어리목·영실"
            },
            {
              "dest": "애월·협재",
              "mode": "4번 게이트 ④ 급행 102",
              "time": "애월 32~37분 · 협재 50~60분",
              "fare": "₩2,000~3,000",
              "where": "애월환승정류장·한림환승정류장"
            },
            {
              "dest": "제주시내·동문시장",
              "mode": "2번 게이트 ③ / 5번 게이트 ⑥ 시내버스 315·332 등",
              "time": "약 15~20분",
              "fare": "교통카드 ₩1,150",
              "where": "중앙로(동문시장)·동문로터리 하차"
            }
          ],
          "notesTitle": "꼭 알아둘 교통 규칙",
          "notes": [
            {
              "title": "교통카드 · 요금 · 환승",
              "rows": [
                "2024년 10월 1일부터 제주 노선버스는 현금 승차가 안 됩니다. 서울에서 쓰던 전국호환 티머니·캐시비 선불카드나 후불교통 신용·체크카드를 그대로 쓰세요.",
                "간선·지선·마을·관광지순환 성인 교통카드 ₩1,150. 급행은 20km까지 ₩2,000, 40km 초과 최대 ₩3,000이며 내릴 때 반드시 하차 태그를 해야 거리 요금이 정산됩니다.",
                "하차 태그 후 40분 안에 다른 노선으로 갈아타면 최대 2회까지 환승 할인. 같은 노선 번호(왕복 포함)는 환승 인정되지 않습니다.",
                "교통카드가 없으면 버스 안 QR로 알리페이·위챗페이 결제 가능. 해외 Visa 컨택리스 카드는 일부 시내버스에서 되지만 단말기가 없는 차량도 있어 티머니를 예비로 준비하세요.",
                "서울 전용 기후동행카드는 제주에서 쓸 수 없습니다."
              ]
            },
            {
              "title": "렌터카 · 국제운전면허증(IDP)",
              "rows": [
                "외국인 운전자는 자국 운전면허증 원본 + 국제운전면허증(IDP, International Driving Permit) 원본 + 여권이 필요합니다. 제네바(1949)·비엔나(1968) 협약 또는 상호인정 국가의 정식 발급기관이 발급한 IDP만 인정되며, 입국일부터 1년 동안 유효합니다.",
                "표지에 'INTERNATIONAL DRIVING LICENSE'라고 적힌 유사 문서나 번역본은 인정되지 않습니다. 무면허 운전에 해당할 수 있습니다.",
                "업체별로 만 21세 이상 · 면허 취득 1년 이상, 상시 연락 가능한 전화번호, 완전면책 가입을 요구할 수 있어 예약 전 확인이 필요합니다.",
                "우도에는 2026년 8월~2029년 7월 외부 렌터카 반입 제한(우도 1박 이상 숙박 등 예외)."
              ]
            },
            {
              "title": "심야버스 · 택시 · 짐 보관",
              "rows": [
                "심야버스 3001·3003·3004는 2번·5번 게이트 앞 정차(3003은 평일만).",
                "택시 승강장은 3번 게이트 밖 횡단보도 건너편, 렌터카 셔틀은 3번·5번 게이트 앞.",
                "짐 보관: 국제선 1층 06:00~22:00 · 국제선 3층 06:00~21:20(공항 시설 안내 기준). 운영사 안내는 달라 현장 확인이 필요합니다.",
                "우도 도항선은 여권 등 사진이 붙은 신분증과 승선신고서가 필요하고, 풍랑·안개 시 결항합니다."
              ]
            }
          ],
          "sourceNote": "출처: 제주국제공항(airport.co.kr), 제주버스정보시스템(bus.jeju.go.kr), 한국공항공사 공항버스 데이터, 제주특별자치도 우도해양도립공원 안내 (2026년 12월 확인). 첫차·막차·요금은 당일 변경될 수 있어 탑승 전 실시간 안내를 확인하세요."
        },
        "courses": {
          "title": "제주 1일 코스 제안",
          "sub": "공항에서 출발하는 네 갈래 코스. 버스로도 렌터카로도 하루에 돌 수 있어요.",
          "items": [
            {
              "title": "동쪽 코스 — 성산일출봉 · 우도",
              "meta": "1일 · 공항에서 약 80분",
              "body": "제주공항 → 111번 급행 → 성산일출봉 → 성산포항 → 우도 → 동문시장",
              "tip": "111번 첫차가 07:20이라 이른 일정이 필요해요. 우도 막배는 11~2월 17:00."
            },
            {
              "title": "남쪽 코스 — 중문 · 서귀포",
              "meta": "1일 · 공항에서 50~70분",
              "body": "제주공항 → 600·601 리무진 → 중문 주상절리대 → 천지연폭포 → 서귀포시내",
              "tip": "천지연폭포는 22:00까지 열려 저녁 일정에 좋아요."
            },
            {
              "title": "서쪽 코스 — 애월 · 협재",
              "meta": "1일 · 공항에서 30~60분",
              "body": "제주공항 → 102번 급행 → 애월 한담산책로 → 협재해변 → 한림공원",
              "tip": "한림공원은 11~1월 매표 마감이 16:30으로 빨라요."
            },
            {
              "title": "중산간 코스 — 한라산 · 사려니숲길",
              "meta": "1일 · 동절기 입산 마감 11:30~12:00",
              "body": "제주공항 → 181번 → 성판악(또는 터미널 240번 어리목·영실) → 사려니숲길 → 동문시장",
              "tip": "백록담은 예약 필수, 영실·어리목은 예약 없이. 오전 일찍 출발하세요."
            }
          ]
        },
        "essentials": {
          "title": "여행 준비물",
          "sub": "제주에서도 전국에서 쓰는 한국 eSIM을 그대로 쓸 수 있어요.",
          "badge": "클룩 제휴 링크",
          "tag": "전국 사용",
          "itemTitle": "한국 eSIM · QR 즉시 사용",
          "itemText": "공항 도착 후 QR로 바로 개통하는 4G/5G eSIM. 제주 전역에서 사용할 수 있고, 티머니를 준비하기 전 버스 QR 결제의 예비 수단으로도 좋아요.",
          "cta": "한국 eSIM 보기",
          "disclosure": "클룩 제휴 링크 — 예약 시 추가 비용 없이 소정의 수수료를 받을 수 있습니다."
        }
      },
      "airportPhotoCaptions": {
        "icn": [
          "인천공항 T1 출국장",
          "인천공항 T2 체크인 구역"
        ],
        "gmp": [
          "김포공항 항공 전경",
          "김포공항 국제선 대합실"
        ],
        "cju": [
          "제주공항 여객터미널",
          "제주공항 출국 대합실"
        ]
      },
      "photoCredits": {
        "title": "사진 출처 · Photo credits",
        "note": "명소·공항 사진은 Wikimedia Commons의 자유 이용 허가(CC·퍼블릭 도메인·KOGL) 사진과 AI 생성 이미지를 사용했습니다. 각 사진의 원문과 라이선스는 파일 페이지에서 확인할 수 있습니다."
      },
      "rail": {
        "title": "기차역 · 고속버스 (Rail & Bus)",
        "sub": "KTX 경부선·호남선 상·하행 시간표와 요금, 서울역·부산역 안내, 그리고 지역·시간대별 고속버스 검색.",
        "verified": "2026년 12월 21일 확인 · 코레일 KTX 시간표·운임표(2026년 9월 1일 시행)와 국토교통부 고속버스 정보 기준. 실제 운행·좌석은 예매 화면에서 확인하세요.",
        "lineTabLabel": "노선 선택",
        "lineNames": {
          "gyeongbu": "경부선 (KTX)",
          "honam": "호남선 (KTX)"
        },
        "lineTags": {
          "gyeongbu": "서울역 ↔ 부산역",
          "honam": "용산역 ↔ 목포·광주송정"
        },
        "dirLabel": "방향",
        "dir": {
          "gyeongbu": {
            "down": "하행 · 서울 → 부산",
            "up": "상행 · 부산 → 서울"
          },
          "honam": {
            "down": "하행 · 용산 → 목포",
            "up": "상행 · 목포 → 용산"
          }
        },
        "stopsTitle": "주요 정차역 · 소요시간 · 요금",
        "stopsNote": "소요시간은 탑승 방향의 출발역에서 그 역까지 걸리는 시간(최단~보통)입니다. 운임은 성인 일반실 편도(서울역·용산역 ↔ 해당 역, 양방향 동일) 기준.",
        "stopCols": {
          "station": "정차역",
          "time": "출발역에서",
          "fare": "성인 일반실 편도"
        },
        "originWord": "출발",
        "first": "첫차",
        "last": "막차",
        "fastest": "최단 소요",
        "nextDay": "+1일",
        "dailyCount": "매일 {n}편 · 요일별 포함 {m}편",
        "firstLastNote": "첫차·막차는 매일 운행 편 기준입니다. 요일별 추가 편과 시각은 예매 화면에서 그날 날짜로 확인하세요.",
        "extraLast": "금·토·일 추가 막차 {t}",
        "extraFirst": "월요일 추가 첫차 {t}",
        "honamExtraLast": "광주송정행 막차 {t} → {a}",
        "honamExtraUp": "광주송정 22:25 출발(수서행 KTX) → 수서 00:54",
        "slotsTitle": "시간대별 출발 편수 · 배차 간격 (매일 운행 기준)",
        "slotNames": {
          "dawn": "새벽 05–08",
          "morning": "오전 08–12",
          "afternoon": "오후 12–17",
          "evening": "저녁 17–21",
          "night": "심야 21+"
        },
        "slotLine": "{n}편 · {gap} · 예: {sample}",
        "gapMin": "약 {n}분 간격",
        "gapRange": "약 {a}–{b}분 간격",
        "gapOne": "하루 {n}편",
        "srtTitle": "수서역 출발 (옛 SRT · KTX-산천)",
        "srtSub": "2026년 9월 1일 KTX·SRT 통합 이후 수서발 열차도 KTX(KTX-산천)로 운행하며 코레일+에서 함께 예매합니다.",
        "srtLine": "{from} → {to} · {first}–{last} · 하루 {n}편 · 최단 {fast} · 성인 일반실 ₩{fare}",
        "bookingTitle": "기차 예매처",
        "bookingLinks": {
          "korail": "코레일 글로벌 예매 (English)",
          "pass": "KORAIL PASS 예약",
          "klook": "클룩 KORAIL PASS (제휴)",
          "klookRail": "클룩 기차 시간표·승차권 (제휴)"
        },
        "tipsTitle": "예매 · 승차 팁",
        "tips": [
          "KTX 승차권은 코레일+ 앱과 코레일 영문 홈페이지(korail.com/global/eng)에서 이메일·비밀번호만으로 예매(해외카드 결제)하거나, 역 창구·자동발매기에서 살 수 있습니다. 자동발매기는 출발 10분 전에 판매가 끝납니다.",
          "좌석은 출발 1개월 전 07:00부터 열립니다. 주말·연휴의 서울–부산·경주·전주 노선은 일찍 매진되니 미리 예약하세요.",
          "KTX·SRT는 2026년 9월 1일부터 KTX로 통합돼 서울역·용산역·수서역 출발 열차를 모두 코레일+에서 조회·예매합니다. 수서 출발이 서울역보다 조금 저렴한 경우가 있습니다.",
          "외국인 전용 KORAIL PASS(2·3·4·5일 선택형, 성인 ₩131,000 / ₩186,000 / ₩234,000 / ₩275,000)는 KTX·ITX·무궁화호를 자유롭게 탈 수 있습니다. 좌석 예약은 하루 2회까지 무료이며, 지하철·AREX는 포함되지 않습니다.",
          "승강장(타는 곳)은 보통 출발 15~20분 전에 확정됩니다. 역사 전광판과 앱의 승차홈을 확인하고 10분 전까지 승강장에 도착하세요.",
          "큰 캐리어는 각 차량 끝 수하물 선반이나 좌석 위 선반에 둘 수 있습니다. KTX 특실은 일반실 운임의 약 1.4배입니다."
        ],
        "stationCardsTitle": "서울역 · 부산역 한눈에 보기",
        "stations": {
          "seoul": {
            "name": "서울역",
            "tag": "KTX 경부선 · 공항철도 AREX · 1·4호선 · GTX-A",
            "lead": "서울의 관문. KTX 경부선 대부분이 여기서 출발하고, 공항철도(AREX)가 인천공항 T1·T2와 직결로 이어집니다.",
            "photoCaptions": [
              "서울역 외관 (서울로7017 방면)"
            ],
            "diagramTitle": "서울역 구내 동선 (도식)",
            "diagramAria": "서울역 구내 동선 안내 도식",
            "linesTitle": "주요 연결",
            "lines": [
              "KTX 경부선 — 부산·동대구·대전 방면 (지하 2~3층 승강장)",
              "공항철도 AREX 직통·일반 — 인천공항 T1·T2 (지하 2층)",
              "지하철 1호선·4호선 · GTX-A — 서울 도심·명동·동대문 방면",
              "서울로7017 · 롯데아울렛 · 서울역 버스환승센터"
            ],
            "tipsTitle": "환승·짐보관·매표 팁",
            "tips": [
              "KTX 승차권은 코레일+ 앱·코레일 영문 홈페이지·역 창구·자동발매기에서. 자동발매기는 출발 10분 전 판매 마감.",
              "공항철도에서 KTX로 갈 때는 지하 2층에서 지하 3층 승강장으로 내려갑니다. AREX 직통열차 탑승권은 따로 필요합니다.",
              "짐 보관: 지하 1~2층과 대합실의 유료 짐 보관함(락커). 큰 캐리어는 KTX 차량 사이 수하물 선반 또는 좌석 위 선반에.",
              "승강장(타는 곳)은 보통 출발 15~20분 전에 확정돼 전광판에 표시됩니다. 10분 전까지 도착해 두면 여유롭습니다.",
              "1층 대합실에 편의점·카페·식당가가 있고, 2층 서울로7017 산책로로 바로 나갈 수 있습니다.",
              "부산·경주·전주행은 주말·연휴에 매진되기 쉬워 미리 예약하고, 좌석은 출발 1개월 전 07:00부터 열립니다."
            ],
            "maps": "구글 지도에서 서울역 열기",
            "diagram": [
              "KTX 경부선 (지하 3층)",
              "AREX 공항철도 (지하 2층)",
              "1층 대합실 · 매표·상점",
              "서울로7017 · 1·4호선"
            ]
          },
          "busan": {
            "name": "부산역",
            "tag": "KTX 경부선 종착 · 지하철 1호선 · 부산항 국제여객터미널 인근",
            "lead": "부산 여행의 출발점. KTX 경부선과 수서발 열차가 도착하며, 지하철 1호선과 부산항 국제여객터미널로 이어집니다.",
            "photoCaptions": [
              "부산역 대합실"
            ],
            "diagramTitle": "부산역 구내 동선 (도식)",
            "diagramAria": "부산역 구내 동선 안내 도식",
            "linesTitle": "주요 연결",
            "lines": [
              "KTX 전 열차 — 서울·대전·동대구·수서 방면 (도착 15~20분 전 승강장 확정)",
              "지하철 1호선 부산역 — 남포동·자갈치·서면·동래 방면 (역사 지하 연결)",
              "부산항 국제여객터미널 — 택시·버스로 약 10~15분 (국제 크루즈)",
              "부산역 버스환승센터 — 해운대·광안리·태종대 방면 시내버스"
            ],
            "tipsTitle": "환승·짐보관·매표 팁",
            "tips": [
              "서울로 돌아가는 KTX 표는 부산역 대합실 창구·자동발매기·코레일+ 앱에서. 자동발매기는 출발 10분 전 마감.",
              "대합실·지하에 유료 물품보관함(락커)이 있어 여행 마지막 날 캐리어를 맡기고 주변을 둘러보기 좋습니다.",
              "서울행 KTX 첫차는 05:09(월요일 04:38 추가), 막차 22:10. 밤늦게 도착하면 시내버스·지하철 막차 시간을 확인하세요.",
              "해운대·광안리로 갈 때는 지하철 1호선으로 서면까지 간 뒤 2호선으로 갈아타면 편합니다.",
              "부산역 1호선 승강장은 지하, KTX 승강장은 지상입니다. 엘리베이터나 에스컬레이터로 이동하세요.",
              "부산항 국제여객터미널로 가는 버스는 부산역 앞 정류소에서 타며, 크루즈 일정이 있는 날에는 택시를 권합니다."
            ],
            "maps": "구글 지도에서 부산역 열기",
            "diagram": [
              "KTX 승강장 (지상)",
              "1층 대합실 · 매표·락커",
              "지하 1호선 부산역",
              "부산항 국제여객터미널"
            ]
          }
        },
        "bus": {
          "title": "고속버스 — 지역 · 시간대별 검색",
          "sub": "서울고속버스터미널(경부·영동선)과 센트럴시티터미널(호남선)에서 전국 주요 도시로 가는 고속버스 배차·요금·소요시간을 검색하세요.",
          "searchLabel": "고속버스 도착지 검색",
          "searchPlaceholder": "지역·도시 검색 (예: 부산, 강릉, 전주)",
          "regionLabel": "지역",
          "regionAll": "전체",
          "slotLabel": "출발 시간대",
          "slotAll": "전체 시간대",
          "resultsCount": "{n}개 노선",
          "noResults": "조건에 맞는 노선이 없습니다. 다른 지역명을 입력하거나 필터를 초기화하세요.",
          "clear": "필터 초기화",
          "dest": {
            "busan": "부산",
            "daegu": "대구 (동대구)",
            "daejeon": "대전",
            "gwangju": "광주",
            "jeonju": "전주",
            "gangneung": "강릉",
            "sokcho": "속초",
            "gyeongju": "경주",
            "mokpo": "목포"
          },
          "terminals": {
            "gyeongbu": "서울고속버스터미널 (경부·영동선)",
            "central": "센트럴시티터미널 (호남선)"
          },
          "terminalShort": {
            "gyeongbu": "경부·영동선 터미널",
            "central": "센트럴시티 (호남선)"
          },
          "grades": {
            "std": "일반(고속)",
            "ex": "우등",
            "pr": "프리미엄",
            "nightEx": "심야우등",
            "nightPr": "심야프리미엄"
          },
          "fareLabel": "요금",
          "firstLastLabel": "첫차 / 막차",
          "durLabel": "소요",
          "dailyLabel": "하루 {n}편",
          "nightExtra": "심야·새벽 {t}",
          "slotHeading": "시간대별 배차",
          "slotNames": {
            "dawn": "새벽 05–08",
            "morning": "오전 08–12",
            "afternoon": "오후 12–17",
            "evening": "저녁 17–21",
            "night": "심야 21+"
          },
          "slotLine": "{n}편 · {gap} · 출발 {sample}",
          "gapMin": "약 {n}분 간격",
          "gapRange": "약 {a}–{b}분 간격",
          "gapOne": "하루 {n}편",
          "note": "2026년 12월 21일 국토교통부(TAGO) 고속버스 배차 기준. 첫차·막차는 서울 출발 기준이며, 요금은 어른 편도(원)입니다. 22:00~04:00 출발 편은 심야 할증 요금이 붙습니다. 배차·요금은 주말·명절·유가에 따라 달라질 수 있습니다.",
          "bookTitle": "고속버스 예매 방법",
          "bookRows": [
            "KOBUS(고속버스통합예매) — kobus.co.kr에서 우측 상단 언어를 English로 바꾸고 출발지(Seoul Gyeongbu·Seoul Honam 등)·도착지·날짜를 고릅니다. 비회원 예매와 해외카드 결제가 가능하며, 모바일 티켓으로 바로 탑승할 수 있습니다.",
            "현장 매표소 · 키오스크 — 터미널 매표소와 자동발매기에서 영어 안내를 지원합니다. 승차 당일 터미널 창구에서도 해외카드를 받습니다.",
            "교통카드 탑승 — 빈 좌석이 있으면 T-money 등 교통카드로 버스에 바로 타서 결제할 수 있습니다(좌석 지정 불가, 주말·성수기에는 예매 권장).",
            "터미널 구분 — 경부·영동선(부산·대구·대전·강릉·속초·경주)은 서울고속버스터미널, 호남선(광주·전주·목포)은 센트럴시티터미널입니다. 두 건물은 지하철 3·7·9호선 고속터미널역과 지하상가(고투몰)로 연결됩니다.",
            "터미널 가는 법 — 지하철 3·7·9호선 고속터미널역 하차 → 1·8번 출구 방향(경부선) 또는 호남선(센트럴시티) 표지판을 따라 이동. 두 터미널 모두 도보 5~8분 거리입니다."
          ]
        },
        "durH": "{h}시간",
        "durHM": "{h}시간 {m}분",
        "durMin": "{m}분",
        "stopNames": {
          "seoul": "서울역",
          "cheonan": "천안아산",
          "osong": "오송",
          "daejeon": "대전",
          "gimcheon": "김천구미",
          "dongdaegu": "동대구",
          "gyeongju": "경주",
          "ulsan": "울산",
          "busan": "부산역",
          "yongsan": "용산역",
          "gongju": "공주",
          "iksan": "익산",
          "jeongeup": "정읍",
          "gwangju": "광주송정",
          "naju": "나주",
          "mokpo": "목포역",
          "suseo": "수서역"
        },
        "stationNames": {
          "seoul": "서울역",
          "cheonan": "천안아산",
          "osong": "오송",
          "daejeon": "대전",
          "gimcheon": "김천구미",
          "dongdaegu": "동대구",
          "gyeongju": "경주",
          "ulsan": "울산",
          "busan": "부산역",
          "yongsan": "용산역",
          "gongju": "공주",
          "iksan": "익산",
          "jeongeup": "정읍",
          "gwangju": "광주송정",
          "naju": "나주",
          "mokpo": "목포역",
          "suseo": "수서역"
        }
      },
      "ferry": {
        "title": "배편 — 제주 · 울릉도 · 독도",
        "sub": "부산·목포·완도·여수에서 제주로 가는 카페리, 포항·묵호·강릉·후포에서 울릉도로 가는 여객선, 울릉도→독도 항로를 2026년 12월 21일 운항 상황과 함께 안내합니다.",
        "verified": "운항 정보는 2026년 12월 21일 기준(부산항만공사·선사 공지·한국해양교통안전공단 운항정보)입니다. 겨울철 동해는 기상 악화로 결항이 잦으니 출항 전 선사에 확인하세요.",
        "jejuTitle": "제주 가는 배편",
        "busanAlertTitle": "부산항 ↔ 제주 직항은 현재 운항하지 않습니다",
        "busanAlert": "부산항만공사 공식 안내(2026년 12월): 부산↔제주 연안여객선은 선사 사정으로 임시 중단 상태이며 재개일이 정해지지 않았습니다. 과거 뉴스타호 시간표를 보고 부산항으로 가지 마세요. 대신 목포·완도·여수·녹동·삼천포·진도에서 출발하는 배편을 이용하세요.",
        "altsTitle": "제주 대체 항로 (목포 · 완도 · 여수 · 녹동 · 삼천포 · 진도)",
        "altLink": "공식 예매 사이트",
        "altCards": {
          "mokpo": {
            "name": "목포항 국제여객터미널 → 제주항",
            "tag": "대형 카페리 · 차량 선적 가능",
            "lead": "씨월드고속훼리 퀸제누비아·퀸제누비아2·퀸메리. 목포항 국제여객터미널(해안로148번길 14)에서 출발합니다.",
            "shipsNote": "퀸제누비아 01:00(화~토) · 퀸제누비아2 08:30(첫째·셋째·다섯째 월요일 휴항) · 퀸메리 14:00",
            "backNote": "제주 → 목포 13:40 · 16:45",
            "fareNote": "이코노미 성인 편도 ₩35,400(월~금) · ₩38,800(토·일), 유류할증료 별도. 차량 선적은 경차 ₩108,740부터.",
            "tip": "부산에서 대체 항로 중 가장 큰 카페리를 타는 코스. 제주항 도착 후 시내버스·택시를 이용하세요.",
            "link": "https://www.jejudoferry.co.kr/"
          },
          "wando": {
            "name": "완도항 → 제주항",
            "tag": "쾌속 카페리 · 약 2시간 40분",
            "lead": "실버클라우드·한일골드스텔라. 완도에서 제주까지 가장 짧게 걸리는 항로입니다.",
            "shipsNote": "완도 출발 02:30 · 09:20 · 15:00",
            "backNote": "제주 → 완도 08:40 · 16:00 · 19:30",
            "fareNote": "요금·차량 선적은 선사 예매 화면에서 확인하세요.",
            "tip": "부산에서 완도까지는 차로 3시간 안팎. 짧은 뱃길을 원할 때 좋습니다.",
            "link": "https://island.theksa.co.kr/"
          },
          "yeosu": {
            "name": "여수엑스포항 → 제주항",
            "tag": "카페리 · 약 5시간 50분",
            "lead": "골드스텔라. 여수엑스포 여객선터미널에서 출발하며 일요일은 운항하지 않습니다.",
            "shipsNote": "여수 출발 01:20",
            "backNote": "제주 → 여수 밤 시간대 운항",
            "fareNote": "요금은 선사 예매 화면에서 확인하세요.",
            "tip": "KTX 여수엑스포역과 터미널이 가깝습니다.",
            "link": "https://island.theksa.co.kr/"
          },
          "nokdong": {
            "name": "녹동항(고흥) → 제주항",
            "tag": "카페리 · 약 3시간 30분~4시간",
            "lead": "아리온제주. 고흥 녹동항에서 매일 오전 출발합니다.",
            "shipsNote": "녹동 출발 09:00",
            "backNote": "제주 → 녹동 오후 출항",
            "fareNote": "3등객실(다인실) 성인 ₩33,200 (2026년 10월 기준).",
            "tip": "차량을 싣고 제주로 갈 때 비교하기 좋은 항로.",
            "link": "https://island.theksa.co.kr/"
          },
          "samcheonpo": {
            "name": "삼천포항(사천) → 제주항",
            "tag": "야간 카페리 · 약 6시간 30분 · 부산에서 가장 가까운 제주행 항구",
            "lead": "오션비스타제주. 삼천포에서 밤 23:30에 출발해 아침 06:00에 제주에 닿습니다. 일요일~금요일 운항(토요일 휴항).",
            "shipsNote": "삼천포 출발 23:30 → 제주 06:00",
            "backNote": "제주 → 삼천포 14:30",
            "fareNote": "이코노미 성인 ₩48,000(터미널 이용료·유류할증료 별도). 경차 선적 ₩130,000부터.",
            "tip": "부산에서 차로 2시간이면 닿아, 차량 동반 여행이라면 전체 이동 부담이 가장 적습니다.",
            "link": "https://island.theksa.co.kr/"
          },
          "jindo": {
            "name": "진도항 → 제주항",
            "tag": "쾌속선 · 약 1시간 30분~2시간 · 운항 종료 예정",
            "lead": "산타모니카(씨월드). 가장 짧은 뱃길이지만 씨월드가 2026년 12월 31일 운항 종료를 통보했습니다.",
            "shipsNote": "진도 출발 08:00 · 13:30",
            "backNote": "제주 → 진도 15:00",
            "fareNote": "요금은 선사 예매 화면에서 확인하세요.",
            "tip": "2026년 12월 31일 이후 진도 출발 일정은 계획하지 마세요. 대신 목포·완도 출발을 확인하세요.",
            "link": "https://island.theksa.co.kr/"
          }
        },
        "ulleungTitle": "울릉도 · 독도 배편",
        "ulleungAlertTitle": "2026년 12월 21일 현재 — 포항발 두 대형선 모두 운항 중단",
        "ulleungAlert": "뉴씨다오펄호는 12월 14일 포항 영일만항 정박 중 부두 충돌로 선체가 손상돼 수리 중(재운항 목표 12월 31일), 엘도라도익스프레스호는 12월 9일부터 정기 점검·수리 중입니다. 대체 투입된 독도드림호는 12월 17일부터 풍랑으로 멈춰 있다가 12월 22일 운항 재개 예정(22일 표는 매진)입니다. 묵호·강릉·후포 노선도 아래와 같이 운항하지 않습니다. 출항 전 반드시 선사·KSA 여객선예매에서 확인하세요.",
        "portsTitle": "울릉도행 출항 항구 (겨울 기준)",
        "portStatus": {
          "winter-reverse": "운항 중 (동절기 시간표)",
          "repair": "선박 수리로 운항 중단 (12월 31일 재개 목표)",
          "winter-off": "동절기 휴항 (봄 재개 예정)",
          "stopped": "운항 중단 (재개 미확정)",
          "closed": "운항 종료 (사업 폐업)"
        },
        "ports": {
          "pohang-daejeo": {
            "name": "포항 구항 · 포항여객선터미널 → 울릉 도동항(날에 따라 사동항)",
            "tag": "대저페리 엘도라도익스프레스호 · 쾌속선 · 차량 불가",
            "lead": "3,158톤급 쌍동 쾌속선(정원 970명). 편도 약 2시간 50분. 겨울(12월 1일~1월 3일)은 역운항으로 울릉 09:00 → 포항 11:50, 포항 13:30 → 울릉 16:20에 운항합니다.",
            "fare": "이코노미 ₩81,000(유류할증료 ₩14,300 별도) · 비즈니스 ₩121,500 · 퍼스트 ₩171,500. 동절기 1박 이상 관광객(외국인 포함) 70% 할인(2027년 2월 28일까지, 전화 예약 1899-8114).",
            "phone": "대저페리 1899-8114",
            "link": "https://daezer.com/main/main.html"
          },
          "pohang-cruise": {
            "name": "포항 영일만항 → 울릉 사동항",
            "tag": "울릉크루즈 뉴씨다오펄호 · 1만 9,988톤 카페리 · 차량 선적 가능",
            "lead": "정원 1,170명. 밤 23:00에 출항해 다음 날 아침 06:00 무렵 울릉 사동항에 도착합니다. 복귀는 사동항 12:00 → 포항 18:30. 야간 운항이라 침대 객실에서 자고 아침에 도착합니다.",
            "fare": "6인실(In) ₩81,500(유류할증료 ₩14,400 별도) · 6인실(Sea) ₩87,500 · 4인실(In) ₩108,500 · 4인실(Sea) ₩119,500.",
            "phone": "울릉크루즈 1533-3370",
            "link": "https://www.ulcruise.co.kr/"
          },
          "mukho": {
            "name": "묵호항(동해) → 울릉 도동항",
            "tag": "씨스포빌 씨스타1호 · 쾌속선 · 차량 불가",
            "lead": "정원 442명. 편도 약 2시간 40분. 매년 겨울(11월~다음 해 3월 말) 휴항하고 봄에 재개합니다. 2026~2027년 겨울 재개일은 아직 공지되지 않았습니다.",
            "fare": "운항 시 성인 편도 ₩65,500(터미널 이용료 포함, 유류할증료 별도).",
            "phone": "씨스포빌 1577-8665",
            "link": "https://seaspovill.co.kr/"
          },
          "gangneung": {
            "name": "강릉항 → 울릉 저동항",
            "tag": "씨스포빌 씨스타5호 · 쾌속선 · 운항 중단",
            "lead": "편도 약 3시간. 2025년 11월 어항시설 사용 문제로 운항이 멈췄고, 2026년 11월 25일 법원이 강릉시 처분을 취소하라고 판결했지만 재운항 날짜는 아직 나오지 않았습니다.",
            "fare": "운항 재개 시 성인 일반석 ₩66,500.",
            "phone": "씨스포빌 1577-8665",
            "link": "https://seaspovill.co.kr/"
          },
          "hupo": {
            "name": "후포항(울진) → 울릉 사동항",
            "tag": "에이치해운 울릉썬플라워크루즈호 · 운항 종료",
            "lead": "2025년 9월부터 운항이 멈췄고 2026년 2월 해상여객운송사업 폐업 신고가 수리됐습니다. 현재 정기 여객선이 없습니다.",
            "fare": "—",
            "phone": "—",
            "link": "https://island.theksa.co.kr/"
          }
        },
        "portLabels": {
          "dep": "출항",
          "back": "복귀 출항",
          "dur": "소요",
          "fare": "요금",
          "phone": "예약",
          "status": "현재 상태"
        },
        "dokdoTitle": "울릉도 ↔ 독도 여객선",
        "dokdo": {
          "name": "독도크루즈 (사동항 출발)",
          "tag": "울릉크루즈 퀸스타2호 · 왕복 약 4시간 · 독도 체류 30분",
          "lead": "독도는 울릉도를 거쳐야만 갈 수 있으며, 울릉도(사동항·저동항·도동항)에서 출발하는 당일 왕복 배만 운항합니다. 울릉크루즈 독도크루즈(퀸스타2호, 정원 444명)는 사동항에서 1항차 06:40, 2항차 14:45에 출항합니다(계절·시정 조정에 따라 변경되며, 2026년 12월에는 08:00 출항으로 운영).",
          "season": "운항 시기: 보통 3월 15일~11월 15일 전후(선사별 결정). 2026년 12월 현재 독도크루즈(사동항)가 운항 중이며, 썬라이즈호(저동)·씨스포빌(도동)은 계절 일정에 따라 운항합니다.",
          "fare": "성인 ₩63,500(터미널 이용료 포함, 유류할증료 별도) · 소아 ₩31,750 · 경로 ₩51,100",
          "conditionsTitle": "입도 조건 · 주의사항",
          "conditions": [
            "별도 입도 허가 없이 승선권만 사면 선사가 입도 신고를 대신 접수합니다. 1회 입도 인원은 470명으로 제한됩니다.",
            "관광객은 독도 동도 선착장 안에서만 관람할 수 있으며(체류 20~30분), 서도·등대 위로는 올라갈 수 없습니다.",
            "파도가 높으면 선착장에 대지 못해 섬에 내리지 못하고 주변을 도는 선회 관람으로 바뀔 수 있습니다.",
            "승선 시 여권(외국인) 등 실물 신분증이 필수입니다. 신분증이 없으면 승선이 거부됩니다. 반려동물은 탑승할 수 없습니다.",
            "멀미를 잘하는 분은 멀미약을 준비하고, 바다가 비교적 잔잔한 오전 편을 고르세요.",
            "울릉도에 도착한 첫날이나 날씨가 좋은 날 오전 편으로 예약해 두면, 접안 실패 시 다시 시도할 여지가 있습니다.",
            "외국인도 예약 시 여권 영문 이름·생년월일·여권번호를 그대로 적으면 됩니다. KSA 여객선예매(island.theksa.co.kr)는 한국어 위주이므로 선사 전화(1533-3370) 또는 KTX 연계 예매를 함께 이용하세요."
          ],
          "phone": "울릉크루즈 1533-3370",
          "link": "https://www.ulcruise.co.kr/"
        },
        "bookTitle": "배편 예매처 · 유의사항",
        "bookLinks": {
          "ksa": "KSA 여객선예매 (구 가보고싶은섬)",
          "jejudoferry": "제주도 배편 (목포·진도)",
          "seaferry": "씨월드고속훼리",
          "ulcruise": "울릉크루즈",
          "daejeo": "대저페리",
          "seaspovill": "씨스포빌",
          "busanport": "부산항만공사 운항정보",
          "komsa": "해양교통안전공단 실시간 운항현황"
        },
        "bookRows": [
          "KSA 여객선예매 — island.theksa.co.kr(구 가보고싶은섬, 옛 island.haewoon.co.kr 주소는 통합됨) 또는 KSA여객선예매 앱. 전국 100여 개 도서 노선을 한 번에 조회·예매합니다. 비회원 예매는 휴대폰 본인인증이 필요하고 영문 화면 전환이 완전하지 않을 수 있으니, 선사 전화나 터미널 매표소를 함께 이용하세요.",
          "제주(목포·완도·진도) — 씨월드고속훼리(seaferry.co.kr, 제주도 배편 jejudoferry.co.kr)에서 예매. 완도·여수·녹동·삼천포 노선은 KSA 여객선예매 또는 선사에서.",
          "울릉도·독도 — 대저페리(daezer.com), 울릉크루즈(ulcruise.co.kr), 씨스포빌(seaspovill.co.kr) 공식 홈페이지·전화·터미널 매표소. KTX 연계 예매도 있어 포항역에서 배까지 바로 연결할 수 있습니다.",
          "승선권과 함께 실물 신분증(외국인은 여권)을 반드시 지참하세요. 출항 30분~1시간 전까지 터미널에 도착해 발권을 마쳐야 합니다.",
          "겨울철 동해(울릉도·독도)는 풍랑으로 결항이 잦습니다. 출항 전날과 당일 아침에 선사·해양교통안전공단 실시간 운항현황(komsa.or.kr)에서 운항 여부를 확인하고, 돌아오는 날 뒤에 일정을 바로 붙이지 마세요.",
          "차량을 싣고 제주로 가려면 여객 승선권과 별도로 차량 선적 예약이 필요합니다. 배마다 접수 마감 시각이 다르므로 출항 1~1시간 30분 전에 도착하세요."
        ]
      },
      "search": {
        "button": "검색",
        "title": "사이트 전체 검색",
        "placeholder": "공항·명소·기차역·버스·배편 검색 (예: 홍대, 부산역, 경복궁)",
        "hint": "공항, 서울 거점·명소, 지하철역, 기차역·노선, 고속버스, 배편, 체크리스트를 한 번에 찾습니다.",
        "results": "{n}개 결과",
        "noResults": "\"{q}\"와 일치하는 항목이 없습니다. 다른 키워드로 검색해 보세요.",
        "prompt": "검색어를 입력하면 결과가 바로 나타납니다.",
        "close": "닫기",
        "openAria": "사이트 검색 열기",
        "types": {
          "airport": "공항",
          "section": "안내",
          "hub": "서울 거점·명소",
          "subway": "지하철역",
          "rail": "기차",
          "bus": "고속버스",
          "ferry": "배편",
          "jeju": "제주",
          "checklist": "체크리스트",
          "place": "터미널 지도",
          "transit": "교통카드",
          "essential": "준비물",
          "gmp": "김포공항"
        }
      },
      "sisters": {
        "kicker": "K-트립 시리즈",
        "aria": "K-트립 시리즈",
        "title": "K-트립 시리즈",
        "sub": "K트립 가이드와 함께 만든 다른 K-가이드예요. 누르면 새 창에서 열립니다.",
        "newWin": "새 창에서 열림",
        "visit": "바로가기",
        "items": {
          "kculture": {
            "emoji": "🎬",
            "no": "K-컬처",
            "name": "K-POP & K-드라마 성지 가이드",
            "short": "K-POP·드라마",
            "desc": "기획사 사옥·방송국·드라마 세트장 16곳을 실제 주소, 가까운 역, 운영시간, 지도 길찾기까지 한 번에 담은 K-POP·K-드라마 성지 지도.",
            "cta": "성지 가이드 보기"
          },
          "camping": {
            "emoji": "🏕️",
            "no": "아웃도어",
            "name": "한국 캠핑·차박·낚시 지도",
            "short": "캠핑·낚시",
            "desc": "전국 45곳 캠핑·차박·노지·낚시·해루질·일출 명소를 남한 권역 지도와 실제 사진으로 찾아보는 국내 여행 지도.",
            "cta": "캠핑 지도 보기"
          }
        }
      },
      "maintabs": {
        "aria": "가이드 탭",
        "items": {
          "arrival": {
            "emoji": "✈️",
            "label": "공항 도착",
            "sub": "영상·체크리스트·지도"
          },
          "seoul": {
            "emoji": "🏙️",
            "label": "서울·제주",
            "sub": "명소·거점·가는 법"
          },
          "transit": {
            "emoji": "🚄",
            "label": "KTX·버스·배편",
            "sub": "기차·고속버스·배"
          },
          "metro": {
            "emoji": "🚇",
            "label": "지하철·팁",
            "sub": "노선도·교통카드·준비물"
          },
          "sister": {
            "emoji": "🌐",
            "label": "K-시리즈",
            "sub": "다른 K-가이드"
          }
        },
        "emptyTitle": "김포공항 안내에는 아직 이 항목이 없어요",
        "emptyBody": "인천공항(ICN) 전체 안내에서 확인할 수 있어요.",
        "emptyCta": "인천공항 안내 보기"
      },
      "flow": {
        "badge": "3D 길안내",
        "airport": {
          "title": "공항 도착, 이 순서대로만 움직이면 돼요",
          "intro": "입국장에서 공항철도·버스 타는 곳까지 — 4단계면 충분해요.",
          "alt": "공항 3D 안내 그림 — 1층 입국장, 환전·유심·편의점·화장실, 에스컬레이터, 지하 공항철도·버스 정류장",
          "steps": [
            {
              "t": "1층 입국장으로 나와요",
              "d": "비행기에서 내려 여권 심사와 짐 찾기를 마치면 1층 입국장(Arrival Gate)이에요."
            },
            {
              "t": "환전·유심·편의점·화장실 한 번에",
              "d": "입국장 안쪽에 환전소(Currency Exchange), 유심 카운터(SIM Card), 편의점, 화장실이 나란히 있어요."
            },
            {
              "t": "에스컬레이터로 지하 1층(B1)으로",
              "d": "홀 가운데 에스컬레이터를 타고 내려가면 공항철도·버스 타는 층. 표와 교통카드는 B1 발매기에서 사요."
            },
            {
              "t": "공항철도(AREX) 아니면 버스",
              "d": "개찰구를 지나 왼쪽 공항철도(AREX)를 타거나, 버스 정류장(Bus Stop)으로 나가 리무진·시내버스를 타요."
            }
          ],
          "note": "김포공항도 똑같아요 — 1층 입국장에서 에스컬레이터로 내려가면 5호선·9호선·AREX 김포공항역이에요."
        },
        "seoul": {
          "title": "서울역 3D 길안내 — 2F 대합실 → 1F KTX → B1 지하철",
          "alt": "서울역 3D 안내 그림 — 2층 대합실·매표소·편의점·화장실, 1층 KTX 승강장, 지하 1층 지하철 1·4호선·AREX",
          "steps": [
            {
              "t": "2F 대합실로 들어와요",
              "d": "서울역에 도착하면 기준이 되는 곳은 2층 대합실(Main Concourse 2F)이에요."
            },
            {
              "t": "2F에서 표 사기 · 편의점 · 화장실",
              "d": "매표소(Ticket Office)에서 KTX 표를 사고, 편의점·화장실을 들른 뒤 에스컬레이터로 내려가요."
            },
            {
              "t": "에스컬레이터로 1F KTX 승강장",
              "d": "1층 KTX 승강장으로 내려가 타는 열차와 호차를 확인하고 타요."
            },
            {
              "t": "갈아타면 B1 지하철 1·4호선 · AREX",
              "d": "B1 지하철 환승층으로 내려가 개찰구를 지나 지하철 1·4호선이나 공항철도(AREX)로 갈아타요."
            }
          ],
          "note": "2F·1F·B1은 에스컬레이터로 바로 이어져요."
        },
        "busan": {
          "title": "부산역 3D 길안내 — KTX 승강장 → 2F 대합실 → 1F 지하철 1호선·시내버스",
          "alt": "부산역 3D 안내 그림 — KTX 승강장, 2층 대합실·매표·편의점·화장실, 1층 지하철 1호선·시내버스 정류장",
          "steps": [
            {
              "t": "KTX에서 내려 승강장으로",
              "d": "부산역 KTX 승강장에 내리면 에스컬레이터가 바로 보여요."
            },
            {
              "t": "에스컬레이터로 2F 대합실",
              "d": "2층 대합실(Main Hall 2F)으로 올라가면 매표소(Ticket Counter), 편의점, 화장실, 대기 좌석이 있어요."
            },
            {
              "t": "2F에서 볼일 보고 다시 내려가요",
              "d": "표를 바꾸거나 편의점·화장실을 들른 뒤, 에스컬레이터로 1층으로 내려가요."
            },
            {
              "t": "1F 지하철 1호선 · 시내버스",
              "d": "지하철 1호선(Subway Line 1) 표지를 따라 내려가거나, 건물 앞 시내버스 정류장(City Bus Stop)에서 버스를 타요."
            }
          ],
          "note": "부산역은 KTX가 1층, 대합실이 2층이에요 — 서울역과 층 순서가 반대라 헷갈리지 마세요."
        }
      },
      "totop": "맨 위로",
      "series": {
        "aria": "K-트립 시리즈",
        "kicker": "K-트립 시리즈",
        "home": {
          "emoji": "✈️",
          "name": "공항·교통"
        }
      }
    },
    "fr": {
      "meta": {
        "title": "K-Trip Guide — Aéroports de Corée & Séoul"
      },
      "brandSub": "Aéroports de Corée & Séoul",
      "langAria": "Langue",
      "airportLabel": "Aéroport",
      "tabs": {
        "icn": {
          "city": "Incheon",
          "full": "Aéroport international d'Incheon",
          "chip": "Incheon"
        },
        "gmp": {
          "city": "Gimpo",
          "full": "Aéroport international de Gimpo",
          "chip": "Gimpo"
        },
        "cju": {
          "city": "Jeju",
          "full": "Aéroport international de Jeju",
          "chip": "Jeju"
        }
      },
      "jump": {
        "aria": "Sur cette page",
        "items": [
          "Vidéos",
          "Check-list",
          "Plans des terminaux",
          "Vers Séoul",
          "Quartiers de Séoul",
          "Plan du métro",
          "Train & bus",
          "Ferries",
          "Cartes de transport",
          "Essentiels",
          "Série K-Trip"
        ]
      },
      "verifiedChip": "Vérifié sur les pages officielles des aéroports et du rail · déc. 2026",
      "hero": {
        "kicker": "Aéroport international d'Incheon · ICN",
        "h1a": "Vous venez d'atterrir à Incheon ?",
        "h1b": "Vos 5 premières minutes, réglées.",
        "lead": "Espèces, SIM, carte T-money et train pour Séoul — où aller aux terminaux 1 et 2, en un coup d'œil.",
        "stats": [
          {
            "big": "43 / 51 min",
            "label": "AREX Express vers la gare de Séoul — T1 / T2"
          },
          {
            "big": "₩13 000",
            "label": "Billet adulte Express"
          },
          {
            "big": "5 étapes",
            "label": "de la porte d'arrivée au train"
          }
        ],
        "t1line": "T1 · Halls A–F · Sorties 1–14",
        "t2line": "T2 · Halls A–B · Sorties 1–10"
      },
      "chk": {
        "title": "Votre check-list d'arrivée en 5 minutes",
        "sub": "Touchez une étape une fois terminée — vos coches sont enregistrées sur cet appareil.",
        "progress": "{n} sur 5 terminées",
        "reset": "Réinitialiser",
        "terminal": "Terminal",
        "t1": "Terminal 1",
        "t2": "Terminal 2",
        "footnote": "Toilettes : zone d'arrivée au 1F et centre de transport au B1 — suivez les panneaux.",
        "tipLabel": "Astuce",
        "warnLabel": "À savoir",
        "items": [
          {
            "id": "exchange",
            "no": "1",
            "title": "Retirer des wons — change et DAB",
            "lead": "D'abord les options 24h/24 ; les guichets de jour ouvrent de 06h00 à 22h00.",
            "t1": [
              "Woori Bank — 24h/24, près des sorties 6 et 11",
              "DAB 24h/24 — près des sorties 4, 6, 9 et 11 ; aussi au B1 près des distributeurs de billets AREX",
              "De jour (06h00–22h00) : Hana près de la sortie 4 · KB près de la sortie 9"
            ],
            "t2": [
              "Woori Bank — 24h/24, près de la sortie 7",
              "DAB 24h/24 — près des sorties 3 et 7 ; aussi au B1 côté est, dans Woori Bank",
              "De jour (06h00–22h00) : KB entre les sorties 1 et 2 · Hana près de la sortie 4 · Hana près de la sortie 10"
            ]
          },
          {
            "id": "sim",
            "no": "2",
            "title": "Se connecter — SIM et eSIM",
            "lead": "Les comptoirs des opérateurs sont au 1F. Ayez votre passeport prêt.",
            "t1": [
              "Près du hall A — KT · SKT · LG U+ (06h00–22h00)",
              "Près du hall F — KT · SKT · LG U+ (24h/24)"
            ],
            "t2": [
              "Près de la sortie 4 — KT (24h/24) · LG U+ (24h/24)",
              "Près de la sortie 7 — SKT (24h/24) · LG U+ (06h00–22h00)"
            ],
            "aff": "esim"
          },
          {
            "id": "tmoney",
            "no": "3",
            "title": "Acheter une carte T-money — supérettes 24h/24",
            "lead": "La carte coûte environ ₩3 000–5 000 et se recharge à part (surtout en espèces).",
            "t1": [
              "CU — près des halls B et E, et près des sorties 2 et 13 (toutes 24h/24)"
            ],
            "t2": [
              "GS25 — près du hall A (24h/24)",
              "CU — près de la sortie 10, au centre du 1F et au centre de transport B1 (toutes 24h/24)"
            ],
            "tip": "Pas d'espèces ? Les distributeurs de la station AREX au B1 vendent une carte T-money préchargée à ₩15 000 (carte ₩5 000 + crédit ₩10 000) — payable en espèces ou par carte bancaire.",
            "warn": "La Climate Card (courte durée) n'est NI vendue NI rechargeable à l'aéroport d'Incheon — commencez par une T-money."
          },
          {
            "id": "luggage",
            "no": "4",
            "title": "Déposer vos bagages",
            "lead": "Les comptoirs de consigne sont au niveau des départs (3F) ou près de la porte 1.",
            "t1": [
              "Jimcari — 3F près de l'enregistrement B (07h00–21h00)",
              "Jimcari — 3F près de l'enregistrement N (24h/24)"
            ],
            "t2": [
              "Hanjin Express — 1F près de la porte 1, extrémité ouest (07h00–21h00)",
              "Consigne — 1F près de la sortie 10 (07h00–21h00)",
              "Hanjin Express — 3F près de la porte 1, extrémité ouest (24h/24)"
            ]
          },
          {
            "id": "transit",
            "no": "5",
            "title": "Rejoindre le train ou le bus — centre de transport B1",
            "lead": "Les trains AREX partent du B1 dans les deux terminaux.",
            "t1": [
              "AREX Express et omnibus — centre de transport B1",
              "Bus aéroport — quais 3–13 au 1F · guichets et bornes 24h/24 au 1F"
            ],
            "t2": [
              "AREX Express et omnibus — centre de transport B1",
              "Bus aéroport — gare routière B1, quais 6–44 · guichet 04h00–24h00, bornes 24h/24"
            ]
          }
        ],
        "affLabel": "Voir l'eSIM Corée sur Klook"
      },
      "map": {
        "title": "Plans des terminaux",
        "sub": "Les arrivées du 1F en un coup d'œil. Choisissez une catégorie ou un lieu — son repère s'allume sur le plan.",
        "cats": {
          "all": "Tout",
          "exchange": "Change",
          "atm": "DAB",
          "sim": "SIM & eSIM",
          "convenience": "Supérette 24h",
          "luggage": "Bagages",
          "restroom": "Toilettes",
          "info": "Infos",
          "transit": "Train & bus"
        },
        "floorNote": "Le plan montre les arrivées du 1F (zone publique). Les lieux du B1 et du 3F figurent dans la liste ci-dessous.",
        "selectedLabel": "Sélectionné",
        "listTitle": "Lieux sur ce plan",
        "cardTitle": "Plan en grand format",
        "cardSub": "Le même plan du terminal en carte à partager — en anglais et en japonais.",
        "cardEn": "English",
        "cardJa": "日本語",
        "open": "Ouvrir en grand",
        "close": "Fermer",
        "svgAria": "Plan des arrivées du {term} — sorties et principaux services",
        "floorStrip": {
          "t1": "B1 : trains AREX · 1F trottoir : quais de bus 3–13 · 3F : enregistrement et bagages",
          "t2": "B1 : trains AREX · quais de bus 6–44 · CU (centre) · 3F : enregistrement et bagages"
        },
        "places": {
          "t1": [
            {
              "id": "t1-ex-woori",
              "cat": "exchange",
              "floor": "1F",
              "time": "24h/24",
              "name": "Woori Bank",
              "where": "près des sorties 6 et 11"
            },
            {
              "id": "t1-ex-hana",
              "cat": "exchange",
              "floor": "1F",
              "time": "06h00–22h00",
              "name": "Hana Bank",
              "where": "près de la sortie 4 · aussi dans la livraison bagages du hall E"
            },
            {
              "id": "t1-ex-kb",
              "cat": "exchange",
              "floor": "1F",
              "time": "06h00–22h00",
              "name": "KB Kookmin Bank",
              "where": "près de la sortie 9"
            },
            {
              "id": "t1-ex-kb-duty",
              "cat": "exchange",
              "floor": "1F",
              "time": "24h/24",
              "name": "KB Kookmin Bank (duty-free)",
              "where": "zone duty-free près du hall B"
            },
            {
              "id": "t1-atm-public",
              "cat": "atm",
              "floor": "1F",
              "time": "24h/24",
              "name": "DAB publics",
              "where": "près des sorties 4, 6, 9 et 11"
            },
            {
              "id": "t1-atm-b1",
              "cat": "atm",
              "floor": "B1",
              "time": "24h/24",
              "name": "DAB public",
              "where": "près des distributeurs AREX omnibus"
            },
            {
              "id": "t1-sim-a",
              "cat": "sim",
              "floor": "1F",
              "time": "06h00–22h00",
              "name": "KT · SKT · LG U+",
              "where": "près du hall A"
            },
            {
              "id": "t1-sim-f",
              "cat": "sim",
              "floor": "1F",
              "time": "24h/24",
              "name": "KT · SKT · LG U+",
              "where": "près du hall F"
            },
            {
              "id": "t1-cv-b",
              "cat": "convenience",
              "floor": "1F",
              "time": "24h/24",
              "name": "CU",
              "where": "près du hall B"
            },
            {
              "id": "t1-cv-e",
              "cat": "convenience",
              "floor": "1F",
              "time": "24h/24",
              "name": "CU",
              "where": "près du hall E"
            },
            {
              "id": "t1-cv-2",
              "cat": "convenience",
              "floor": "1F",
              "time": "24h/24",
              "name": "CU",
              "where": "près de la sortie 2"
            },
            {
              "id": "t1-cv-13",
              "cat": "convenience",
              "floor": "1F",
              "time": "24h/24",
              "name": "CU",
              "where": "près de la sortie 13"
            },
            {
              "id": "t1-lug-b",
              "cat": "luggage",
              "floor": "3F",
              "time": "07h00–21h00",
              "name": "Consigne Jimcari",
              "where": "près de l'enregistrement B"
            },
            {
              "id": "t1-lug-n",
              "cat": "luggage",
              "floor": "3F",
              "time": "24h/24",
              "name": "Consigne Jimcari",
              "where": "près de l'enregistrement N"
            },
            {
              "id": "t1-wc-1f",
              "cat": "restroom",
              "floor": "1F",
              "time": "",
              "name": "Toilettes",
              "where": "près de chaque hall d'arrivée (A–F)"
            },
            {
              "id": "t1-wc-b1",
              "cat": "restroom",
              "floor": "B1",
              "time": "",
              "name": "Toilettes",
              "where": "centre de transport B1"
            },
            {
              "id": "t1-info-5",
              "cat": "info",
              "floor": "1F",
              "time": "24h/24",
              "name": "Point d'information",
              "where": "près de la sortie 5"
            },
            {
              "id": "t1-info-10",
              "cat": "info",
              "floor": "1F",
              "time": "24h/24",
              "name": "Point d'information",
              "where": "près de la sortie 10"
            },
            {
              "id": "t1-businfo",
              "cat": "info",
              "floor": "1F",
              "time": "06h00–22h00 · 24h/24",
              "name": "Informations bus aéroport",
              "where": "sortie 11 (06h00–22h00) · sortie 9 (24h/24)"
            },
            {
              "id": "t1-arex",
              "cat": "transit",
              "floor": "B1",
              "time": "",
              "name": "AREX — Express et omnibus",
              "where": "centre de transport B1"
            },
            {
              "id": "t1-bus",
              "cat": "transit",
              "floor": "1F",
              "time": "",
              "name": "Bus aéroport",
              "where": "quais de bus 3–13 au 1F · guichets et bornes 24h/24 au 1F"
            }
          ],
          "t2": [
            {
              "id": "t2-ex-woori",
              "cat": "exchange",
              "floor": "1F",
              "time": "24h/24",
              "name": "Woori Bank",
              "where": "près de la sortie 7"
            },
            {
              "id": "t2-ex-kb",
              "cat": "exchange",
              "floor": "1F",
              "time": "06h00–22h00",
              "name": "KB Kookmin Bank",
              "where": "entre les sorties 1 et 2"
            },
            {
              "id": "t2-ex-hana4",
              "cat": "exchange",
              "floor": "1F",
              "time": "06h00–22h00",
              "name": "Hana Bank",
              "where": "près de la sortie 4"
            },
            {
              "id": "t2-ex-hana10",
              "cat": "exchange",
              "floor": "1F",
              "time": "06h00–22h00",
              "name": "Hana Bank",
              "where": "près de la sortie 10"
            },
            {
              "id": "t2-atm-37",
              "cat": "atm",
              "floor": "1F",
              "time": "24h/24",
              "name": "DAB publics",
              "where": "près des sorties 3 et 7"
            },
            {
              "id": "t2-atm-b1",
              "cat": "atm",
              "floor": "B1",
              "time": "24h/24",
              "name": "DAB public",
              "where": "B1 côté est, dans l'agence Woori Bank"
            },
            {
              "id": "t2-sim-4",
              "cat": "sim",
              "floor": "1F",
              "time": "24h/24",
              "name": "KT · LG U+",
              "where": "près de la sortie 4"
            },
            {
              "id": "t2-sim-7",
              "cat": "sim",
              "floor": "1F",
              "time": "24h/24 · LG U+ 06h00–22h00",
              "name": "SKT · LG U+",
              "where": "près de la sortie 7"
            },
            {
              "id": "t2-cv-a",
              "cat": "convenience",
              "floor": "1F",
              "time": "24h/24",
              "name": "GS25",
              "where": "près du hall A"
            },
            {
              "id": "t2-cv-10",
              "cat": "convenience",
              "floor": "1F",
              "time": "24h/24",
              "name": "CU",
              "where": "près de la sortie 10"
            },
            {
              "id": "t2-cv-center",
              "cat": "convenience",
              "floor": "1F",
              "time": "24h/24",
              "name": "CU",
              "where": "centre du 1F"
            },
            {
              "id": "t2-cv-b1",
              "cat": "convenience",
              "floor": "B1",
              "time": "24h/24",
              "name": "CU",
              "where": "centre de transport B1 (centre)"
            },
            {
              "id": "t2-lug-g1-1f",
              "cat": "luggage",
              "floor": "1F",
              "time": "07h00–21h00",
              "name": "Consigne Hanjin Express",
              "where": "près de la porte 1 (extrémité ouest)"
            },
            {
              "id": "t2-lug-10",
              "cat": "luggage",
              "floor": "1F",
              "time": "07h00–21h00",
              "name": "Consigne",
              "where": "près de la sortie 10"
            },
            {
              "id": "t2-lug-g1-3f",
              "cat": "luggage",
              "floor": "3F",
              "time": "24h/24",
              "name": "Consigne Hanjin Express",
              "where": "près de la porte 1 (extrémité ouest)"
            },
            {
              "id": "t2-wc-1f",
              "cat": "restroom",
              "floor": "1F",
              "time": "",
              "name": "Toilettes",
              "where": "zone d'arrivée du 1F"
            },
            {
              "id": "t2-wc-b1",
              "cat": "restroom",
              "floor": "B1",
              "time": "24h/24",
              "name": "Toilettes",
              "where": "centre de transport B1"
            },
            {
              "id": "t2-info",
              "cat": "info",
              "floor": "1F",
              "time": "",
              "name": "Points d'information (2)",
              "where": "hall d'arrivée du 1F"
            },
            {
              "id": "t2-arex",
              "cat": "transit",
              "floor": "B1",
              "time": "",
              "name": "AREX — Express et omnibus",
              "where": "centre de transport B1"
            },
            {
              "id": "t2-bus",
              "cat": "transit",
              "floor": "B1",
              "time": "",
              "name": "Gare routière de l'aéroport",
              "where": "B1 quais 6–44 · guichet 04h00–24h00 · bornes 24h/24"
            }
          ]
        }
      },
      "seoul": {
        "title": "Aller à Séoul — AREX ou limousine",
        "sub": "Trois façons de quitter Incheon. Choisissez selon votre logement et la quantité de bagages.",
        "cols": [
          "AREX Express",
          "AREX omnibus",
          "Limousine aéroport"
        ],
        "colTags": [
          "Le plus rapide",
          "Le moins cher",
          "Près de votre hôtel"
        ],
        "rowLabels": [
          "Vers la gare de Séoul",
          "Tarif adulte",
          "Siège et billet",
          "Arrêts",
          "Embarquement",
          "Premier / dernier train",
          "Fréquence",
          "Idéal pour"
        ],
        "rows": [
          [
            "T1 43 min · T2 51 min",
            "T1 59 min · T2 66 min (certains trains +2 à 6 min)",
            "Selon le trafic — vérifiez votre trajet"
          ],
          [
            "₩13 000 (enfant ₩9 500)",
            "T1 ₩4 750 · T2 ₩5 350 avec T-money (billet aller simple +₩100 ; caution de ₩500 remboursée à l'arrivée)",
            "₩17 000–18 000 (variable selon la ligne)"
          ],
          [
            "Siège réservé. Billet à part — T-money non acceptée.",
            "Sièges libres. Validez avec T-money.",
            "Achetez un billet au guichet ou à la borne — ne validez pas simplement votre T-money."
          ],
          [
            "Sans arrêt",
            "Aéroport de Gimpo · Magongnaru · DMC · Hongdae · Gongdeok · Gare de Séoul",
            "Un arrêt près de votre hôtel — voir les lignes ci-dessous"
          ],
          [
            "Centre de transport B1 — centre clientèle Express",
            "Centre de transport B1 — portiques omnibus",
            "T1 : quais 3–13 au 1F · T2 : quais 6–44 au B1"
          ],
          [
            "Depuis l'aéroport : premier T2 05h16 · T1 05h24 / dernier T2 22h40 · T1 22h48",
            "Consultez les horaires de votre station",
            "Variable selon la ligne — voir la recherche de bus sur airport.kr"
          ],
          [
            "56 trains par jour · en moyenne toutes les 35 min, de 11h00 à 18h00",
            "Plus fréquent que l'Express",
            "Variable selon la ligne"
          ],
          [
            "Le plus rapide pour la gare de Séoul ; le plus simple avec des bagages",
            "Le moins cher ; idéal pour Hongdae et Gongdeok (descendez à Hongdae)",
            "Quand un arrêt est près de votre hôtel"
          ]
        ],
        "quickTitle": "Choix rapide",
        "quick": [
          "Le moins cher pour la gare de Séoul → omnibus (₩4 750 depuis le T1)",
          "Le plus rapide, avec siège garanti → Express (43 min depuis le T1)",
          "Logement à Hongdae ou Gongdeok → omnibus, descendez-y",
          "Hôtel près d'un arrêt de limousine → voir les lignes ci-dessous"
        ],
        "routesTitle": "Lignes de limousine et quais",
        "routeCols": [
          "Destination",
          "Ligne",
          "Quai T1",
          "Quai T2",
          "Adulte"
        ],
        "routeNote": "Les numéros de quai du T1 sont des quais de bus, pas des numéros de sortie. Pages des lignes de l'opérateur et d'airport.kr, déc. 2026 — à revérifier le jour même sur airport.kr → Bus Search.",
        "routes": [
          {
            "dest": "Myeongdong",
            "no": "6015",
            "t1": "5 (5B-2)",
            "t2": "28",
            "fare": "₩17 000",
            "via": "Terminus station Myeongdong · via Chungjeongno, Gongdeok, Mapo"
          },
          {
            "dest": "Gangnam · COEX · station Samsung",
            "no": "6703",
            "t1": "3 (3B)",
            "t2": "19",
            "fare": "₩18 000",
            "via": "via Sinnonhyeon, Bongeunsa, station Samsung, Yeoksam, Nonhyeon"
          },
          {
            "dest": "Yeoksam · station Gangnam · Express Bus Terminal",
            "no": "6020",
            "t1": "4 (4A/4B)",
            "t2": "16",
            "fare": "₩17 000",
            "via": "Terminus station Yeoksam · via Gangnam, Gyodae, Express Bus Terminal"
          },
          {
            "dest": "Station Jamsil",
            "no": "6200",
            "t1": "4 (4A/4B)",
            "t2": "14",
            "fare": "₩17 000",
            "via": "Terminus station Jamsil · via Cheonho, Gangdong-gu Office"
          },
          {
            "dest": "Station Samsung (City Airport)",
            "no": "6103",
            "t1": "7",
            "t2": "21",
            "fare": "₩18 000",
            "via": "direct vers la station Samsung · COEX (City Airport)"
          },
          {
            "dest": "Station Wangsimni",
            "no": "6010",
            "t1": "5",
            "t2": "32",
            "fare": "₩17 000",
            "via": "via Hannam, Dongbuichon"
          },
          {
            "dest": "Station Cheongnyangni",
            "no": "6002",
            "t1": "6",
            "t2": "30",
            "fare": "₩17 000",
            "via": "via Dongdaemun, Jongno, Sinchon, Hapjeong"
          },
          {
            "dest": "Sindorim · Mokdong",
            "no": "6018",
            "t1": "5",
            "t2": "32",
            "fare": "₩17 000",
            "via": "via Omokgyo, Mokdong"
          }
        ]
      },
      "transit": {
        "title": "T-money ou Climate Card",
        "sub": "Quelle carte de transport acheter à l'aéroport — et celle qu'on ne peut pas y acheter.",
        "cols": [
          "T-money",
          "Climate Card · courte durée"
        ],
        "colTags": [
          "Achat à l'aéroport",
          "Séoul uniquement"
        ],
        "rowLabels": [
          "Ce que c'est",
          "Prix",
          "À l'aéroport d'Incheon",
          "Monter dans l'AREX à l'aéroport ?",
          "Où elle fonctionne",
          "Paiement pour un visiteur",
          "Début de validité",
          "Idéal pour"
        ],
        "rows": [
          [
            "Carte prépayée — on paie à chaque trajet",
            "Métro et bus urbains de Séoul en illimité pendant 1 à 7 jours"
          ],
          [
            "Carte ≈ ₩3 000–5 000 + recharge",
            "Carte ₩3 000 + 1 jour ₩5 000 · 2 jours ₩8 000 · 3 jours ₩10 000 · 5 jours ₩15 000 · 7 jours ₩20 000"
          ],
          [
            "En vente dans les CU/GS25 24h/24. Carte préchargée à ₩15 000 (carte ₩5 000 + crédit ₩10 000) aux distributeurs de la station AREX au B1 — espèces ou carte bancaire.",
            "NI vendue NI rechargeable à l'aéroport d'Incheon. À acheter aux bornes des stations des lignes 1 à 8 du métro de Séoul, ou dans les supérettes proches à Séoul."
          ],
          [
            "Oui — trains omnibus (l'Express demande son propre billet)",
            "Non — impossible de monter à l'aéroport. On ne peut que partir de Séoul vers l'aéroport et descendre à T1/T2. Non valable dans l'Express, les limousines ni les bus interurbains."
          ],
          [
            "Métros, bus, taxis et supérettes partout en Corée",
            "Métro de Séoul + bus urbains et de quartier de Séoul uniquement. Pas le Shinbundang, le GTX, le métro hors de Séoul ni les bus aéroport/interurbains."
          ],
          [
            "La recharge se fait surtout en espèces. La carte préchargée de l'aéroport accepte les cartes bancaires.",
            "Visa/Master international acceptés aux bornes des lignes 1 à 8 depuis mars 2026 (frais env. 3,7 %). Android 12+ peut utiliser la carte mobile ; iPhone a besoin de la carte physique."
          ],
          [
            "Dès la recharge effectuée",
            "Le jour de la recharge est le jour 1 — pas de recharge à l'avance"
          ],
          [
            "1–2 jours à Séoul, ou bus aéroport / taxi",
            "3 jours et plus à Séoul, en prenant les transports 2 fois par jour ou plus"
          ]
        ],
        "warn": "À l'aéroport d'Incheon, impossible d'acheter ou de recharger une Climate Card — et impossible de monter dans l'AREX avec. Commencez par une T-money.",
        "buyTitle": "Où acheter une T-money à l'aéroport",
        "buyRows": [
          "CU / GS25 24h/24 — T1 : halls B et E, sorties 2 et 13 · T2 : hall A, sortie 10, centre du 1F, centre du B1",
          "Distributeurs de la station AREX au B1 — carte préchargée ₩15 000 (carte ₩5 000 + crédit ₩10 000) · espèces ou carte bancaire"
        ],
        "breakTitle": "Seuil de rentabilité avec un trajet de métro à ₩1 550",
        "breakRows": [
          "1 jour ₩5 000 ≈ 3,2 trajets",
          "3 jours ₩10 000 ≈ 6,5 trajets (≈ 2,2 par jour)",
          "5 jours ₩15 000 ≈ 9,7 trajets (≈ 1,9 par jour)",
          "7 jours ₩20 000 ≈ 12,9 trajets (≈ 1,8 par jour)"
        ],
        "breakNote": "Prix de la carte (₩3 000) non compris. Tarif de base du métro de Séoul environ ₩1 550 (2026).",
        "rule": "Règle simple : 1–2 jours à Séoul, ou bus aéroport/taxi → T-money. 3 jours et plus à raison de deux trajets par jour → Climate Card."
      },
      "cards": {
        "title": "Essentiels de voyage",
        "sub": "Les quelques choses qui valent d'être réservées avant d'atterrir.",
        "badge": "Liens d'affiliation Klook",
        "items": [
          {
            "tag": "eSIM",
            "title": "eSIM Corée — en ligne dès votre arrivée",
            "text": "Installez-la avant de partir et activez-la au moment de l'atterrissage. Pas de file au comptoir des opérateurs.",
            "cta": "Voir les forfaits eSIM",
            "key": "esim"
          },
          {
            "tag": "AREX",
            "title": "Billet AREX Express — gare de Séoul en 43 min",
            "text": "Siège réservé, sans arrêt. Il faut son propre billet (la T-money ne fonctionne pas). Réservez à l'avance pour les trains du petit matin.",
            "cta": "Réserver le billet Express",
            "key": "arex"
          },
          {
            "tag": "Parc à thèmes",
            "title": "Billets Lotte World Adventure — parc couvert de Jamsil",
            "text": "Pass 1 jour et After4 sur Klook. Passerelle souterraine directe depuis la sortie 4 de la station Jamsil (lignes 2 et 8).",
            "cta": "Voir les billets Lotte World",
            "key": "lotteworld"
          },
          {
            "tag": "Observatoire",
            "title": "Lotte World Tower Seoul Sky — étages 117 à 123",
            "text": "Vue à 360° sur Séoul depuis 555 m. Entrée au B1 du Lotte World Mall, sorties 1–2 de la station Jamsil.",
            "cta": "Voir les billets Seoul Sky",
            "key": "seoulsky"
          }
        ],
        "disclosure": "Cette page contient des liens d'affiliation. Si vous réservez par leur intermédiaire, nous pouvons percevoir une petite commission, sans surcoût pour vous."
      },
      "gmp": {
        "kicker": "Aéroport international de Gimpo · GMP",
        "h1": "Aéroport de Gimpo (GMP)",
        "h1b": "L'aéroport proche de Séoul.",
        "lead": "Gimpo est en bordure de Séoul — les lignes 5, 9 et l'AREX partent du terminal domestique, et une navette gratuite relie les deux terminaux.",
        "soon": "Guide en préparation — l'essentiel ci-dessous",
        "sections": [
          {
            "title": "Entrer dans Séoul",
            "rows": [
              [
                "Métro et AREX",
                "Descendez l'escalator depuis le côté ouest du 1F domestique jusqu'à la station Aéroport de Gimpo — ligne 5 · ligne 9 · AREX (aussi Gimpo Goldline et ligne Seohae)."
              ],
              [
                "Tarifs AREX omnibus depuis l'aéroport de Gimpo (adulte, T-money)",
                "Gare de Séoul ₩1 750 · Gongdeok ₩1 750 · Hongdae ₩1 650 · DMC ₩1 650 · Magongnaru ₩1 550"
              ],
              [
                "Train Express",
                "L'AREX Express ne s'arrête pas à l'aéroport de Gimpo."
              ],
              [
                "Ligne 5",
                "Yeouido · Gwanghwamun · Jongno 3-ga · Dongdaemun History & Culture Park · Olympic Park"
              ],
              [
                "Ligne 9",
                "Dangsan · Yeouido · Express Bus Terminal · Sinnonhyeon · Sports Complex · Olympic Park"
              ]
            ]
          },
          {
            "title": "Entre les terminaux",
            "rows": [
              [
                "Navette aéroport gratuite",
                "Les terminaux domestique et international sont des bâtiments séparés. Navette passagers + bagages 06h00–23h00 · navette passagers uniquement 08h00–23h00."
              ],
              [
                "Fréquence",
                "Passagers uniquement toutes les 12–15 min · passagers + bagages toutes les 15–20 min de 07h00 à 20h00 (toutes les 25 min en dehors de ces heures)."
              ],
              [
                "Où l'emprunter",
                "International 1F : par la porte 1, à droite → arrêt 5 · Domestique 1F : par la porte 4, à gauche → arrêt 8"
              ]
            ]
          },
          {
            "title": "Bus et taxis",
            "rows": [
              [
                "Bus interurbains",
                "11-1 · 11-2 · 11-3 · 11-4 — 1F domestique côté ouest, près de la porte 1"
              ],
              [
                "Bus urbains",
                "1F domestique côté est arrêts 2–6 (terminus et vers Séoul) · côté ouest arrêts 9–10 (vers Ilsan et Incheon)"
              ],
              [
                "Limousine",
                "Après le passage piéton, arrêts 12–15"
              ],
              [
                "Taxi",
                "Portes 6 et 8 du terminal domestique → traversez le passage piéton jusqu'à la station de taxis"
              ]
            ]
          },
          {
            "title": "Incheon (ICN) ↔ Gimpo (GMP)",
            "rows": [
              [
                "Train AREX omnibus",
                "T1 → Aéroport de Gimpo ₩4 350 · T2 → Aéroport de Gimpo ₩4 950 (adulte, T-money). La durée de trajet n'est pas indiquée sur la page officielle — à vérifier le jour même."
              ],
              [
                "Train Express",
                "Ne s'arrête pas à l'aéroport de Gimpo."
              ]
            ]
          }
        ],
        "soonTitle": "À venir dans le guide complet",
        "soonList": [
          "Check-list 5 minutes de Gimpo",
          "Plan du terminal et des arrêts de bus",
          "Lignes de limousine et tarifs",
          "Parcours de correspondance ICN ↔ GMP"
        ]
      },
      "cju": {
        "kicker": "Aéroport international de Jeju · CJU",
        "h1": "Aéroport de Jeju (CJU)",
        "h1b": "Cinq portes, cinq façons de partir.",
        "lead": "La porte par laquelle vous sortez détermine votre bus, taxi, limousine ou navette de location. Un coup d'œil suffit.",
        "soon": "Guide en préparation — l'essentiel ci-dessous",
        "gateWord": "Porte",
        "gatesTitle": "Porte par porte (1F)",
        "gates": [
          {
            "gate": "2",
            "title": "Bus urbains et interurbains",
            "rows": [
              "Les arrêts de bus urbains et interurbains sont juste devant la porte.",
              "Les bus de nuit 3001 · 3003 · 3004 s'arrêtent aussi aux portes 2 et 5 (le 3003 circule en semaine uniquement).",
              "Bus touristique urbain 1111 depuis la porte 2 — pass journée ₩12 000 · trajet simple ₩5 000 · pas de service le lundi."
            ]
          },
          {
            "gate": "3",
            "title": "Taxi et navette de location",
            "rows": [
              "Traversez le passage piéton en face → station de taxis.",
              "Navette de location : sortez par la porte 3 ou 5 → passage piéton → suivez les panneaux « Way to Rental Car House » → vérifiez le numéro de quai de votre loueur."
            ]
          },
          {
            "gate": "4",
            "title": "Bus express 800 · 800-1 · 801",
            "rows": [
              "Arrêt ⑤ (Pyeonghwa-ro) devant la porte 4 → gare routière de Seogwipo, etc.",
              "Tarifs ₩1 300–5 000 · la ligne 800 circule de 06h50 à 20h15, toutes les 40–80 min."
            ]
          },
          {
            "gate": "5",
            "title": "Limousine 600 · 601 et navette de location",
            "rows": [
              "À droite à 10 m de la porte → arrêt de limousine.",
              "600 → Seogwipo KAL Hotel · toutes les 50 min — tarifs ₩1 300–5 500.",
              "601 → ICC Jeju · toutes les 20–60 min — tarifs ₩1 300–5 500.",
              "La navette de location part aussi de la porte 3 ou 5."
            ]
          }
        ],
        "goodTitle": "Bon à savoir",
        "good": [
          "Pas d'espèces dans la plupart des bus de Jeju depuis juillet 2024 — munissez-vous d'une carte de transport (T-money ou autre carte prépayée nationale).",
          "Consigne : international 1F 06h00–22h00 · international 3F 06h00–21h20 (liste des services de l'aéroport). L'exploitant Jimcari indique 1F porte 5, 06h00–21h30 — à vérifier sur place.",
          "Les bus de nuit 3001 · 3003 · 3004 s'arrêtent aux portes 2 et 5 — le 3003 circule en semaine uniquement."
        ],
        "verifyTitle": "En cours de vérification — à contrôler le jour même",
        "verifyList": [
          "Quais de navette de location par loueur (demandez à votre loueur)",
          "Où acheter et recharger une carte de transport à CJU",
          "Tarifs de la consigne",
          "Premiers et derniers horaires des limousines 600 · 601",
          "Trajet à pied entre les arrivées des terminaux international et domestique au 1F"
        ],
        "soonTitle": "À venir dans le guide complet",
        "soonList": [
          "Check-list 5 minutes de Jeju",
          "Tarifs et emplacements exacts de la consigne",
          "Horaires des limousines 600 · 601",
          "Quais de navette de location par loueur",
          "Recharge de carte de transport à CJU"
        ]
      },
      "footer": {
        "verified": "Vérifié sur les pages officielles des aéroports, de l'AREX et du métro de Séoul — décembre 2026. Horaires, tarifs et arrêts peuvent changer ; vérifiez les panneaux le jour même.",
        "sourcesTitle": "Sources officielles",
        "disclosure": "Cette page contient des liens d'affiliation. Si vous réservez par leur intermédiaire, nous pouvons percevoir une petite commission, sans surcoût pour vous.",
        "preview": "Version d'aperçu · déc. 2026 · K-Trip Guide"
      },
      "videos": {
        "title": "Vidéos par nationalité — choisissez-en une, lisez chaque étape",
        "sub": "Choisissez votre langue, puis touchez la vidéo. Son guide section par section s'ouvre ci-dessous, et chaque étape saute à la scène correspondante.",
        "catLabel": "Nationalité / langue",
        "soonBadge": "Bientôt",
        "videoTitle": "Arrivée à l'aéroport d'Incheon — check-list en 5 minutes (édition plan)",
        "videoMeta": "Incheon (ICN) · T1 et T2 · 10 scènes",
        "pickHint": "Touchez pour ouvrir son guide",
        "selectedTag": "Sélectionnée",
        "stepsTitle": "Section par section",
        "stepsSub": "Touchez une pastille de temps — la vidéo saute à cette scène et se lance.",
        "seekAria": "Lire la vidéo à partir de {t}",
        "nowPlaying": "Lecture en cours",
        "guideLocked": "Touchez la carte vidéo ci-dessus pour ouvrir son guide par sections.",
        "inProductionTitle": "La vidéo en {name} arrive bientôt",
        "inProductionBody": "La version en {name} est en cours d'enregistrement. Son guide par sections est déjà disponible ci-dessous en {name}.",
        "upcomingTitle": "{name} — à venir dans une mise à jour",
        "upcomingBody": "La vidéo et le guide par sections en {name} sont en cours de préparation. Les versions anglaise et japonaise sont déjà disponibles.",
        "upcomingCta": "Voir la vidéo en anglais",
        "nextTitle": "Prochaines mises à jour",
        "nextList": [
          "Vidéos des aéroports de Gimpo (GMP) et Jeju (CJU), par nationalité",
          "Versions allemande · italienne · russe",
          "Nouveaux quartiers de Séoul, ajoutés un par un au fil des vérifications"
        ],
        "playerNote": "Édition diaporama du short — 10 scènes avec la narration d'origine. Touchez une pastille de temps pour sauter à cette scène.",
        "playAria": "Lire la narration",
        "pauseAria": "Mettre la narration en pause",
        "sceneOf": "Scène {n} sur {total}"
      },
      "hubs": {
        "title": "Aller dans les quartiers et les sites de Séoul — Myeongdong · Itaewon · Jongno · gare de Séoul · Suseo · Gyeongbokgung · 63 Building · Lotte World Tower · Lotte World · tour Namsan · parc Hangang",
        "sub": "Depuis l'aéroport d'Incheon (ICN). Seuls les itinéraires et détails de fonctionnement vérifiés sur des pages officielles ou publiques sont indiqués ; les éléments en cours de vérification sont signalés.",
        "tabLabel": "Quartiers de Séoul",
        "fromLabel": "Depuis ICN",
        "soonTitle": "En cours de vérification · à venir dans une mise à jour",
        "sourceNote": "Itinéraires, tarifs et durées vérifiés sur airport.kr, AREX, le métro de Séoul et les opérateurs de bus ; détails des sites vérifiés auprès de l'Administration du patrimoine culturel, du Pompidou Center Hanwha, du 63 SkyPicnic, de Lotte World, de la tour N Seoul et du quartier général du futur Hangang de Séoul, déc. 2026. Revérifiez les panneaux sur place le jour même.",
        "items": {
          "myeongdong": {
            "name": "Myeongdong",
            "tag": "Limousine 6015 · AREX + ligne 4",
            "lead": "La limousine 6015 termine à la station Myeongdong. En train, prenez l'AREX jusqu'à la gare de Séoul puis la ligne 4.",
            "routes": [
              {
                "label": "Limousine aéroport 6015",
                "time": "Selon le trafic — vérifiez votre trajet",
                "fare": "₩17 000",
                "where": "T1 : quai 5 au 1F (5B-2) · T2 : quai 28 au B1",
                "note": "Terminus station Myeongdong · via Chungjeongno, Gongdeok, Mapo · achetez un billet au guichet ou à la borne (ne validez pas simplement une T-money)."
              },
              {
                "label": "AREX + ligne 4",
                "time": "AREX jusqu'à la gare de Séoul → ligne 4 jusqu'à Myeongdong",
                "fare": "Omnibus T1 ₩4 750 · T2 ₩5 350 · Express ₩13 000",
                "where": "AREX : centre de transport B1 → gare de Séoul",
                "note": "Descendez à la gare de Séoul et prenez la ligne 4 en direction de Myeongdong."
              }
            ],
            "pending": [
              "Premiers / derniers horaires de la ligne 6015 et emplacement de l'arrêt — en cours de vérification"
            ]
          },
          "itaewon": {
            "name": "Itaewon",
            "tag": "AREX + ligne 6 · Limousine 6702",
            "lead": "La limousine directe pour Itaewon (6030) est suspendue. Prenez l'AREX omnibus jusqu'à Gongdeok puis la ligne 6 — ou la limousine 6702 jusqu'à l'arrêt Itaewon 2-dong.",
            "notice": "La limousine 6030 (Hannam-dong · Itaewon · Yongsan) est suspendue — l'opérateur a prolongé la suspension jusqu'au 3 mars 2027 (avis du 27 août 2026). Ne l'attendez pas.",
            "routes": [
              {
                "label": "AREX omnibus + ligne 6",
                "time": "AREX jusqu'à Gongdeok → ligne 6 jusqu'à Itaewon",
                "fare": "T1 ₩4 750 · T2 ₩5 350 avec T-money",
                "where": "Centre de transport B1 — portiques omnibus",
                "note": "Omnibus uniquement : l'Express roule sans arrêt jusqu'à la gare de Séoul. La station Gongdeok relie les lignes 5 et 6 — prenez la ligne 6 en direction d'Itaewon."
              },
              {
                "label": "Limousine aéroport 6702 (Namsan / Dongdaemun)",
                "time": "Depuis l'aéroport : T1 06h05–23h05 · T2 05h45–22h45 · toutes les 35–45 min",
                "fare": "₩18 000 (enfant ₩12 000)",
                "where": "T1 : quai 3B au 1F · T2 : quai 18 au B1",
                "note": "Korea Airport Limousine. Arrêts notamment « Itaewon 2-dong Community Service Center » et « Namsan (Grand Hyatt Seoul Hotel) » — en haut de la côte depuis la station Itaewon. Numéros de quai issus des données de bus d'airport.kr, déc. 2026 — vérifiez le panneau le jour même."
              }
            ],
            "pending": [
              "Itinéraire à pied de l'arrêt 6702 à la station Itaewon — en cours d'ajout"
            ]
          },
          "jongno": {
            "name": "Jongno",
            "tag": "Limousine 6002 · AREX + ligne 1",
            "lead": "La limousine 6002 traverse Jongno jusqu'à la station Cheongnyangni. En train, prenez l'AREX jusqu'à la gare de Séoul puis la ligne 1.",
            "routes": [
              {
                "label": "Limousine aéroport 6002",
                "time": "",
                "fare": "₩17 000",
                "where": "T1 : quai 6 au 1F · T2 : quai 30 au B1",
                "note": "Vers la station Cheongnyangni · via Dongdaemun, Jongno, Sinchon, Hapjeong · achetez un billet au guichet ou à la borne. Numéros de quai et tarif issus des pages de lignes d'airport.kr (déc. 2026) — à revérifier le jour même."
              },
              {
                "label": "AREX + ligne 1",
                "time": "AREX jusqu'à la gare de Séoul → ligne 1 vers Jonggak / Jongno 3-ga",
                "fare": "Omnibus T1 ₩4 750 · T2 ₩5 350 · Express ₩13 000",
                "where": "AREX : centre de transport B1 → gare de Séoul",
                "note": "Descendez à la gare de Séoul et prenez la ligne 1."
              }
            ],
            "pending": [
              "Noms exacts des arrêts de la 6002 dans le secteur de Jongno — en cours d'ajout"
            ]
          },
          "seoul": {
            "name": "Gare de Séoul",
            "tag": "Terminus AREX · lignes 1 et 4 · KTX",
            "lead": "L'Airport Railroad se termine à la gare de Séoul — le moyen le plus rapide et le plus prévisible de rejoindre le centre de Séoul. Les lignes 1 et 4 et le KTX continuent à partir d'ici.",
            "routes": [
              {
                "label": "AREX Express",
                "time": "T1 43 min · T2 51 min",
                "fare": "₩13 000 (enfant ₩9 500)",
                "where": "Centre de transport B1 — centre clientèle Express",
                "note": "Siège réservé · billet à part (T-money non acceptée) · depuis l'aéroport premier T2 05h16 / T1 05h24, dernier T2 22h40 / T1 22h48 · 56 trains par jour, en moyenne toutes les 35 min de 11h00 à 18h00."
              },
              {
                "label": "AREX omnibus",
                "time": "T1 59 min · T2 66 min (certains trains +2 à 6 min)",
                "fare": "T1 ₩4 750 · T2 ₩5 350 avec T-money",
                "where": "Centre de transport B1 — portiques omnibus",
                "note": "Le moins cher · arrêts à Gimpo Airport, Magongnaru, DMC, Hongdae, Gongdeok, gare de Séoul · billet aller simple +₩100, caution de ₩500 remboursée à destination."
              },
              {
                "label": "Correspondance à la gare de Séoul",
                "time": "",
                "fare": "",
                "where": "Ligne 1 · ligne 4 · KTX · ligne Gyeongui",
                "note": "Pour City Hall, Myeongdong et Dongdaemun, changez ici pour la ligne 1 ou la ligne 4."
              }
            ],
            "pending": [
              "Options taxi et fin de soirée après le dernier train — en cours d'ajout"
            ]
          },
          "suseo": {
            "name": "Station Suseo",
            "tag": "SRT · ligne 3 · ligne Suin–Bundang",
            "lead": "Suseo est le terminal du train à grande vitesse SRT à Gangnam. La limousine 6300 part de l'aéroport d'Incheon ; en train, prenez l'AREX puis continuez en métro.",
            "routes": [
              {
                "label": "Limousine aéroport 6300",
                "time": "Depuis l'aéroport : premier 05h50 · dernier 23h07 · 42 trajets par jour, toutes les 15–60 min",
                "fare": "₩17 000 (enfant ₩11 000)",
                "where": "T1 : quais 4A–4B au 1F · T2 : quais 14–16 au B1",
                "note": "Seoul Airport Limousine (vers Gangil Riverpark 10-danji / Misagangbyeon) · arrêt à la station Suseo (Hyundai Venture-Ville) · achetez un billet au guichet ou à la borne."
              },
              {
                "label": "AREX + ligne 3",
                "time": "AREX jusqu'à la gare de Séoul → ligne 4 jusqu'à Chungmuro → ligne 3 jusqu'à Suseo",
                "fare": "Omnibus T1 ₩4 750 · T2 ₩5 350 avec T-money",
                "where": "AREX : centre de transport B1 → gare de Séoul",
                "note": "Le SRT, la ligne 3 et la ligne Suin–Bundang se rejoignent à la station Suseo (source officielle SR). Durée et tarif en métro — en cours de vérification."
              }
            ],
            "pending": [
              "Itinéraire à pied entre l'arrêt 6300 et l'entrée SRT / métro — en cours d'ajout",
              "Durée et tarif en métro seul depuis Incheon — en cours de vérification"
            ]
          },
          "gyeongbokgung": {
            "name": "Palais de Gyeongbokgung",
            "tag": "Ligne 3, station Gyeongbokgung, sortie 5 · Limousine 6011 · fermé le mardi",
            "lead": "Le principal palais royal de la dynastie Joseon. La sortie 5 de la station Gyeongbokgung (ligne 3) est à 2 minutes à pied. En hiver (nov.–fév.), il est ouvert de 09h00 à 17h00, dernière entrée à 16h00, et fermé tous les mardis.",
            "notice": "Fermé chaque mardi (si ce mardi est un jour férié, le palais ouvre ce jour-là et ferme le premier jour non férié suivant à la place).",
            "routes": [
              {
                "label": "Limousine aéroport 6011",
                "time": "Depuis l'aéroport T1 05h44–23h14 · T2 05h24–22h54 · toutes les 20–30 min · environ 65–80 min depuis l'aéroport",
                "fare": "Adulte ₩17 000 · Enfant ₩12 000",
                "where": "T1 : quai 5B-3 au 1F · T2 : quai 31 au B1",
                "note": "Airport Limousine. Descendez à « Gyeongbokgung Station » (côté sortie 7) → environ 10 minutes à pied (620 m) jusqu'au guichet Hyeopsaengmun."
              },
              {
                "label": "AREX + ligne 3",
                "time": "AREX jusqu'à la gare de Séoul → ligne 4 jusqu'à Chungmuro → ligne 3 jusqu'à Gyeongbokgung",
                "fare": "Avec T-money T1 ₩4 750 · T2 ₩5 350 (AREX omnibus)",
                "where": "AREX : centre de transport B1 → gare de Séoul",
                "note": "La sortie 5 de la station Gyeongbokgung vous dépose devant le Musée national du palais — 2 minutes à pied. Vous pouvez aussi prendre la ligne 1 de la gare de Séoul jusqu'à Jongno 3-ga, puis la ligne 3."
              },
              {
                "label": "Informations visiteurs",
                "time": "Hiver (nov.–fév.) 09h00–17h00 · dernière entrée 16h00 · fermé chaque mardi",
                "fare": "Adulte ₩3 000 · Visiteurs étrangers de 7 à 18 ans ₩1 500 · Gratuit : personnes en hanbok, moins de 6 ans, 65 ans et plus",
                "where": "Guichet : à côté de Hyeopsaengmun (161 Sajik-ro, Jongno-gu) · ligne 3 station Gyeongbokgung sortie 5 (2 min) / ligne 5 station Gwanghwamun sortie 2 (6 min)",
                "note": "Gratuit pour tous les âges le dernier mercredi de chaque mois (« Culture Day »). Adultes étrangers (19–64 ans) ₩3 000. Le hanbok doit être porté en ensemble complet haut et bas et ne doit pas être trop révélateur."
              },
              {
                "label": "Relève de la garde royale · Gwanghwamun",
                "time": "Relève de la garde 10h00 et 14h00 (environ 20 min) · cérémonie des gardes de la porte Gwanghwamun 11h00 et 13h00 (environ 10 min) · entraînement ouvert des gardes 09h35 et 13h35 (environ 15 min)",
                "fare": "Gratuit (billet d'entrée au palais à part)",
                "where": "Zone de la porte Heungnyemun · Gwanghwamun · devant Hyeopsaengmun",
                "note": "N'a pas lieu les mardis ni les autres jours de fermeture du palais. Les horaires peuvent changer selon la météo ou les conditions de l'opérateur. Sans réservation — il suffit de regarder."
              }
            ],
            "pending": [
              "Calendrier des ouvertures nocturnes 2027 (saison printemps/automne) — en cours de vérification"
            ]
          },
          "b63": {
            "name": "63 Building (63 Square)",
            "tag": "Ligne 5, station Yeouinaru · 63 SkyPicnic · Pompidou Center Hanwha",
            "lead": "Le 63 Building de Yeouido a rouvert en juin 2026 comme complexe culturel mixte. Le nouvel observatoire « 63 SkyPicnic » (60F et 63F) et le musée d'art « Pompidou Center Hanwha » sont ouverts, avec le parc Hangang de Yeouido juste derrière les étages de restaurants. L'ancien observatoire 63 Art et l'aquarium Aqua Planet 63 ont fermé le 30 juin 2024.",
            "notice": "L'ancien observatoire « 63 Art » et l'aquarium « Aqua Planet 63 » ont fermé le 30 juin 2024. En décembre 2026, les attractions ouvertes au public dans le 63 Building sont le 63 SkyPicnic (60F et 63F) et le Pompidou Center Hanwha (musée annexe) ; le reste du bâtiment accueille restaurants, cafés et boutiques de mode.",
            "routes": [
              {
                "label": "Limousine aéroport 6007",
                "time": "Depuis l'aéroport T1 06h59–22h54 · T2 06h39–22h34 · toutes les 20–30 min (27 trajets par jour)",
                "fare": "Adulte ₩17 000 · Enfant ₩12 000",
                "where": "T1 : quai 6B au 1F · T2 : quai 27 au B1",
                "note": "Airport Limousine. Descendez à « Yeouinaru Station » (sortie 2) ou « Kensington Hotel » → environ 20 minutes à pied (1,1 km) jusqu'au 63 Building, ou bus 261, 5633, 5634 ou Yeongdeungpo 11 jusqu'au bâtiment. Via la gare de Yeongdeungpo et la station Dangsan."
              },
              {
                "label": "AREX omnibus + ligne 5",
                "time": "AREX jusqu'à Gongdeok → ligne 5 jusqu'à Yeouinaru (2 arrêts via Mapo)",
                "fare": "Avec T-money T1 ₩4 750 · T2 ₩5 350 (AREX omnibus)",
                "where": "AREX : centre de transport B1 — portiques omnibus",
                "note": "Changez à la station Gongdeok pour la ligne 5 (direction Yeouinaru) et sortez par la sortie 1 de la station Yeouinaru. De là, prenez le bus 261, 5633, 5634 ou Yeongdeungpo 11, ou marchez environ 20 minutes (1,1 km)."
              },
              {
                "label": "63 SkyPicnic (observatoire 60F et 63F)",
                "time": "Tous les jours 10h00–22h00 · billets 09h50–21h30 · pas de jour de fermeture régulier (sauf jours d'événements privés)",
                "fare": "Adulte (13–64) ₩27 000 · Enfant (36 mois–12 ans) et senior (65+) ₩23 000 · moins de 36 mois gratuit",
                "where": "Guichet au 1F du 63 Building → observatoire du 60F · toit-terrasse du 63F",
                "note": "Nouvel observatoire ouvert le 4 juin 2026. 60F : Sky Infinity, théâtre immersif et Starbucks ; 63F : toit-terrasse de l'héliport (fermé par pluie, vent fort ou orage). 30 % de réduction pour les titulaires d'un billet Pompidou Center Hanwha du jour même (une personne)."
              },
              {
                "label": "Pompidou Center Hanwha (musée annexe)",
                "time": "Lun/mar/jeu/ven/dim 10h00–18h00 (dernière entrée 17h30) · mer/sam 10h00–21h00 (dernière entrée 20h30) · fermé les 2e et 4e lundis de chaque mois",
                "fare": "Adulte ₩25 000 (Chagall) / ₩20 000 (Refik Anadol) / combiné ₩35 000 · Enfant (4–12 ans) ₩15 000 / ₩12 000 / ₩21 000",
                "where": "50, 63-ro, Yeongdeungpo-gu, annexe du 63 Building · en bus ou 20 min à pied depuis la sortie 1 de la station Yeouinaru",
                "note": "Musée d'art contemporain ouvert le 4 juin 2026. À l'affiche en décembre 2026 : « Chagall, A Journey Beyond » (galerie 1) et « Refik Anadol, Machine Memory: Space » (galerie 2) — tous deux jusqu'au 28 mars 2027. Les billets en ligne pour le mois suivant ouvrent le 15 à 10h00 ; billets sur place disponibles. Pas de réentrée."
              },
              {
                "label": "Restaurants · parc Hangang de Yeouido",
                "time": "Restaurants et cafés du bâtiment ouverts toute l'année (horaires variables selon l'établissement) · parc Hangang de Yeouido ouvert 24h/24",
                "fare": "Gratuit (parc)",
                "where": "Restaurants du B1 au rez-de-chaussée du 63 Building · parc Hangang de Yeouido derrière le bâtiment (vers la sortie 2 de la station Yeouinaru)",
                "note": "25 enseignes dont Pavilion, Baekrihyang, Shuchiku et Walking on the Cloud, cités au Michelin, plus cafés et boutiques de mode. 20 % de réduction au 63 SkyPicnic avec un reçu de restaurant du 63 Building du jour même (jusqu'à 4 personnes, jusqu'au 31 décembre 2026)."
              }
            ],
            "pending": [
              "Calendrier d'ouverture des autres sections du 63 Building — en cours de vérification"
            ]
          },
          "seoulsky": {
            "name": "Lotte World Tower · Seoul Sky",
            "tag": "Ligne 2·8, station Jamsil · Limousine 6705A · observatoire 117–123F",
            "lead": "L'observatoire des étages 117 à 123 de la Lotte World Tower (555 m). Il est relié par un passage souterrain depuis la station Jamsil (lignes 2 et 8 ; ligne 2 sorties 1–2 / ligne 8 sorties 10–11) via le Lotte World Mall.",
            "routes": [
              {
                "label": "Limousine aéroport 6705A",
                "time": "Depuis l'aéroport T1 05h20–23h15 · T2 05h00–22h55 · toutes les 25–45 min (33 trajets par jour)",
                "fare": "Adulte ₩18 000 · Enfant ₩12 000",
                "where": "T1 : quai 4A au 1F · T2 : quai 19 au B1",
                "note": "K Airport Limousine. Descendez à « Jamsil Lotte World (direct) » — arrêt en bord de route 24620 derrière le Lotte Hotel World (à côté du Charlotte Theater). Rejoignez le Lotte World Mall et la tour à pied."
              },
              {
                "label": "AREX + ligne 2",
                "time": "AREX jusqu'à la gare de Séoul → ligne 4 jusqu'à Dongdaemun H&C Park → ligne 2 jusqu'à Jamsil",
                "fare": "Avec T-money T1 ₩4 750 · T2 ₩5 350 (AREX omnibus)",
                "where": "AREX : centre de transport B1 → gare de Séoul",
                "note": "Depuis la gare de Séoul, prenez la ligne 4 sur quatre arrêts jusqu'à Dongdaemun History & Culture Park, puis la ligne 2 (direction Jamsil). Le guichet et l'entrée du Seoul Sky sont au B1 du Lotte World Mall, côté sorties 1–2 de la station Jamsil."
              },
              {
                "label": "Informations visiteurs Seoul Sky",
                "time": "Dim–jeu 10h30–22h00 · ven–sam 10h30–23h00 (billets et entrée ferment 1 h avant la fermeture) · 24, 25 et 31 déc. prolongé jusqu'à 00h30",
                "fare": "Adulte (13+) ₩33 000 · Enfant (36 mois–12 ans) ₩29 000 · Fast Pass ₩62 000",
                "where": "Lotte World Tower 117–123F · guichet : Lotte World Mall B1",
                "note": "Ouvert toute l'année. 118F : Sky Deck (plancher de verre), observatoire et cafés aux 121–123F. Le Sky Bridge Tour est fermé pour l'hiver du 30 novembre 2026 au 28 février 2027."
              },
              {
                "label": "Depuis la station Jamsil",
                "time": "Lignes 2 et 8, station Jamsil · reliée au Lotte World Mall par une passerelle souterraine",
                "fare": "",
                "where": "Ligne 2 sorties 1–2 / ligne 8 sorties 10–11 → Lotte World Mall B1",
                "note": "Environ 311 m de la sortie 2 de la ligne 2 jusqu'à la tour. Le passage souterrain de la station mène au guichet Seoul Sky du Lotte World Mall B1."
              }
            ],
            "pending": [
              "Horaires prolongés les 24, 25 et 31 déc. (jusqu'à 00h30) — selon l'annonce de Lotte World (18 déc. 2026) ; à vérifier sur le site officiel le jour même"
            ]
          },
          "lotteworld": {
            "name": "Lotte World Adventure",
            "tag": "Ligne 2·8, station Jamsil, sortie 4 · Limousine 6705A · parc à thèmes couvert",
            "lead": "Un parc à thèmes partagé entre « Adventure » en intérieur et « Magic Island » en extérieur sur le lac Seokchon. Relié par une passerelle souterraine côté sortie 4 de la station Jamsil : les attractions couvertes fonctionnent sous la pluie ou la neige.",
            "routes": [
              {
                "label": "Limousine aéroport 6705A",
                "time": "Depuis l'aéroport T1 05h20–23h15 · T2 05h00–22h55 · toutes les 25–45 min (33 trajets par jour)",
                "fare": "Adulte ₩18 000 · Enfant ₩12 000",
                "where": "T1 : quai 4A au 1F · T2 : quai 19 au B1",
                "note": "K Airport Limousine. Descendez à « Jamsil Lotte World (direct) » — arrêt en bord de route 24620 derrière le Lotte Hotel World (à côté du Charlotte Theater)."
              },
              {
                "label": "AREX + ligne 2",
                "time": "AREX jusqu'à la gare de Séoul → ligne 4 jusqu'à Dongdaemun H&C Park → ligne 2 jusqu'à Jamsil",
                "fare": "Avec T-money T1 ₩4 750 · T2 ₩5 350 (AREX omnibus)",
                "where": "AREX : centre de transport B1 → gare de Séoul",
                "note": "Depuis la gare de Séoul, prenez la ligne 4 jusqu'à Dongdaemun History & Culture Park, puis la ligne 2 (direction Jamsil). La passerelle souterraine de la sortie 4 de la station Jamsil mène à l'entrée d'Adventure."
              },
              {
                "label": "Informations visiteurs",
                "time": "Dim–jeu 10h00–21h00 · ven–sam 10h00–22h00 (dont le 25 déc.) · 31 déc. 10h00–23h59 · billets et entrée ferment 1 h avant la fermeture",
                "fare": "Pass complet 1Day adulte ₩67 000 · After4 (après 16h00) ₩55 000 / ado ₩58 000·₩47 000 / enfant ₩50 000·₩39 000",
                "where": "Station Jamsil sortie 4 → passerelle souterraine → Lotte World Adventure",
                "note": "Ouvert toute l'année. Le pass complet inclut le Musée folklorique (dernière entrée 18h00) ; le pass Parc (adulte ₩64 000 · After4 ₩52 000) ne l'inclut pas. Le Magic Pass est vendu séparément, uniquement dans l'application Lotte World. Adulte 19+ · ado 13–18 · enfant 36 mois–12 ans."
              },
              {
                "label": "Fermetures d'attractions en hiver",
                "time": "Les attractions extérieures de Magic Island peuvent fermer par froid, vent fort ou pluie",
                "fare": "",
                "where": "Adventure (couvert) · Magic Island (extérieur)",
                "note": "Les attractions extérieures peuvent s'arrêter sous zéro, par vent fort ou avec des précipitations. Du 14 au 20 décembre 2026, « Sinbad's Adventure » est fermée pour inspection programmée — consultez le calendrier quotidien « fonctionnement / fermeture » du site officiel pour chaque attraction."
              }
            ],
            "pending": [
              "Fermetures d'attractions par date — consultez le calendrier officiel le jour même"
            ]
          },
          "namsan": {
            "name": "Tour N Seoul (tour Namsan)",
            "tag": "Ligne 4, station Myeongdong · station Chungmuro · navette 01A/01B · téléphérique Namsan",
            "lead": "L'observatoire au sommet du Namsan. Les voitures particulières ne peuvent pas y monter : choisissez le bus circulaire Namsan (01A·01B), le téléphérique Namsan ou la marche. Départ depuis la station Myeongdong (ligne 4) pour le téléphérique ou la station Chungmuro (lignes 3·4) pour le bus circulaire.",
            "notice": "L'observatoire de la tour N Seoul fermera de janvier à mars 2027 pour une rénovation majeure (annonce YTN, 3 décembre 2026). Les restaurants et cafés du Seoul Tower Plaza au pied de la tour resteront ouverts pendant les travaux, et en décembre 2026 la tour fonctionne normalement. La date de réouverture n'est pas encore fixée.",
            "routes": [
              {
                "label": "Limousine aéroport 6702 (Namsan)",
                "time": "Depuis l'aéroport T1 06h05–23h05 · T2 05h45–22h45 · toutes les 35–45 min",
                "fare": "Adulte ₩18 000 · Enfant ₩12 000",
                "where": "T1 : quai 3B au 1F · T2 : quai 18 au B1",
                "note": "K Airport Limousine. Descendez à « Namsan (Grand Hyatt Seoul) » → environ 10–15 minutes à pied jusqu'à la station du téléphérique Namsan. Vous pouvez aussi prendre les bus circulaires 01A·01B."
              },
              {
                "label": "AREX + ligne 4 (Myeongdong)",
                "time": "AREX jusqu'à la gare de Séoul → ligne 4 jusqu'à Myeongdong",
                "fare": "Avec T-money T1 ₩4 750 · T2 ₩5 350 (AREX omnibus)",
                "where": "AREX : centre de transport B1 → gare de Séoul",
                "note": "Depuis la sortie 3 de la station Myeongdong, montez environ 10 minutes par la route à droite du Pacific Hotel jusqu'à la station du téléphérique Namsan. Pour le bus circulaire, utilisez la sortie 2 de la station Chungmuro."
              },
              {
                "label": "Téléphérique Namsan",
                "time": "Tous les jours 10h00–23h00 · vente des billets jusqu'à 22h30 (aller-retour) / 22h45 (aller simple) · environ 3 minutes par trajet",
                "fare": "Adulte aller-retour ₩15 000 · aller simple ₩12 000 / Enfant (36 mois–12 ans) aller-retour ₩11 500 · aller simple ₩9 000",
                "where": "Station : 83 Sopa-ro, Jung-gu · environ 10 min à pied depuis la sortie 3 de la station Myeongdong (ligne 4)",
                "note": "Billets sur place uniquement (pas de réservation). Un ascenseur incliné gratuit, Namsan Orumi (09h00–23h00 ; entretien le lundi 09h00–14h00), monte jusqu'à la station. Suspendu par vent fort, forte pluie ou pour entretien."
              },
              {
                "label": "Bus circulaire Namsan 01A · 01B",
                "time": "Tous les jours 06h30–23h00 · 01A toutes les ~9 min · 01B toutes les ~14 min",
                "fare": "₩1 500 (carte de transport uniquement · correspondances autorisées)",
                "where": "Station Chungmuro (lignes 3·4) sortie 2 · station Dongguk Univ. (ligne 3) sortie 6",
                "note": "Descendez à « Namsan Seoul Tower » → environ 5 minutes à pied. Le 01A est la boucle longue via Gyeongbokgung, Anguk, Insadong, Myeongdong et le marché de Namdaemun ; le 01B est la boucle courte reliant Chungmuro, Dongguk Univ. et le téléphérique Namsan."
              },
              {
                "label": "Observatoire de la tour N Seoul",
                "time": "En semaine 10h00–22h30 · week-ends et jours fériés 10h00–23h00 (dernière entrée 30 min avant la fermeture) · ouvert 365 jours",
                "fare": "Adulte (13+) ₩29 000 · Enfant (3–12 ans) et senior (65+) ₩23 000 · moins de 36 mois gratuit (un par accompagnateur)",
                "where": "105 Namsangongwon-gil, Yongsan-gu · observatoire au 5F de la tour",
                "note": "Pas de réservation — billets du jour au guichet. Les restaurants, cafés et le Starbucks The Namsan Seoul Tower du Seoul Tower Plaza sont à part. Observatoire fermé de janvier à mars 2027 pour rénovation."
              }
            ],
            "pending": [
              "Fonctionnement du téléphérique et du bus circulaire pendant la rénovation de jan.–mars 2027 — en cours de vérification"
            ]
          },
          "hangang": {
            "name": "Parc Hangang (Banpo · Yeouido)",
            "tag": "Fontaine Moonlight Rainbow de Banpo · station Yeouinaru · ramen du Hangang · zones de livraison",
            "lead": "Le pique-nique classique de Séoul — étalez une natte, mangez du poulet frit et des ramen du Hangang, et profitez de la brise du fleuve. Le parc Hangang de Banpo (fontaine Moonlight Rainbow · Sebitseom) et le parc Hangang de Yeouido (Mulbit Square · 63 Building) sont tous deux gratuits et ouverts 24h/24.",
            "notice": "La fontaine Moonlight Rainbow de Banpo ne fonctionne pas en hiver. Sa saison 2026 s'est terminée le 31 octobre (saison du 15 mars à octobre) — en décembre, profitez des lumières nocturnes du pont de Banpo et de Sebitseom et d'un pique-nique au bord du fleuve plutôt que du spectacle de la fontaine.",
            "routes": [
              {
                "label": "Parc Hangang de Banpo · fontaine Moonlight Rainbow",
                "time": "Saison du 15 mars à octobre (saison 2026 terminée le 31 oct.) · spectacles nocturnes 2026 à 19h30, 20h00, 20h30 — 3 spectacles × 20 min",
                "fare": "Gratuit",
                "where": "Lignes 3·7·9, station Express Bus Terminal sorties 8-1·8-2 (environ 15 min à pied) · ligne 9, station Sinbanpo sortie 1 · ligne 4, station Dongjak sorties 1·2",
                "note": "Éteinte en hiver (novembre–mi-mars) pour protéger le matériel. Depuis le 1er juin 2026, Séoul a réduit les spectacles nocturnes pour économiser l'énergie (5 → 3 spectacles). Arrêt en cas de prévision de pluie, vent ≥ 7 m/s ou turbidité ≥ 15 NTU. 1 140 m le long du pont de Banpo — la plus longue fontaine de pont au monde."
              },
              {
                "label": "Pique-nique à Banpo · ramen du Hangang · zones de livraison",
                "time": "Parc ouvert 24h/24 · supérettes, cuiseurs à ramen et boutiques de location ont leurs propres horaires",
                "fare": "Parc gratuit · ramen du Hangang (ramen en sachet + bol dédié) environ ₩4 000–4 500 · location de kit natte à part",
                "where": "Passage souterrain de Banpo (côté sortie 8-1 de la station Express Bus Terminal) · CU Hangang Renaissance Banpo 1 · 7-Eleven Seoraenaru · GS25 Hangang Renaissance Banpo 2",
                "note": "Achetez des ramen en sachet et un bol dédié à la supérette et faites-les cuire sur le cuiseur à ramen en plein air (scannez le code-barres du bol → démarrage ; ajoutez l'œuf à 1 minute de la fin). Pour la livraison, indiquez comme adresse « Banpo Delivery Zone 1 » (Dalbit Square sous le pont de Banpo) ou « Banpo Delivery Zone 2 » (Banpo Car Park 2) — les motos de livraison ne peuvent pas entrer dans le parc."
              },
              {
                "label": "Parc Hangang de Yeouido · Mulbit Square · 63 Building",
                "time": "Ouvert 24h/24 · toute l'année",
                "fare": "Gratuit",
                "where": "Ligne 5, station Yeouinaru sorties 2·3 (environ 3 min à pied) → Mulbit Square et pelouses · ligne 9, station National Assembly sortie 1 (environ 12 min)",
                "note": "La sortie 2 de la station Yeouinaru débouche directement sur la pelouse et les supérettes. Coucher de soleil et vue nocturne depuis les marches au bord de l'eau de Mulbit Square ; vue du 63 Building depuis la pelouse à l'extrémité sud du pont de Mapo. Le sentier du fleuve continue jusqu'au 63 Building (63 SkyPicnic · Pompidou Center Hanwha)."
              },
              {
                "label": "Ramen du Hangang de Yeouido · zones de livraison · nattes",
                "time": "Supérettes et boutiques de location ont leurs propres horaires (files d'attente certains soirs de week-end)",
                "fare": "Ramen du Hangang environ ₩4 000–4 500 · kit natte + mini-table environ ₩10 000–15 000 pour 4 h (variable selon l'établissement)",
                "where": "CU Hangang Yeouido 1·3·4 · Emart24 Hangang Paradise · CU Yeouido Ferry 1·2 et autres — 8 boutiques · boutiques de location près de la sortie 2 de la station Yeouinaru",
                "note": "Quatre zones de livraison : ① passage souterrain de Yeouido devant, sortie 3 de la station Yeouinaru ② Yeouido Kiosk 2, près de la sortie 2 ③ marches devant Yeouido Kiosk 3 à côté de Mulbit Square ④ zone temporaire du parking public sud du pont de Sogang. Indiquez « Yeouido Delivery Zone + numéro » comme adresse de livraison et rejoignez le livreur sur place. Tentes d'ombrage uniquement dans les zones balisées de mars à novembre (pas de décembre à février) ; les nattes sont autorisées toute l'année."
              },
              {
                "label": "Limousine aéroport 6007 (Yeouido)",
                "time": "Depuis l'aéroport T1 06h59–22h54 · T2 06h39–22h34 · toutes les 20–30 min (27 trajets par jour)",
                "fare": "Adulte ₩17 000 · Enfant ₩12 000",
                "where": "T1 : quai 6B au 1F · T2 : quai 27 au B1",
                "note": "Airport Limousine. Descendez à « Yeouinaru Station » (sortie 2) → environ 3 minutes à pied jusqu'au parc Hangang de Yeouido. Pour Banpo, prenez un bus ou un taxi depuis la station Yeouinaru (ou l'option métro ci-dessous)."
              },
              {
                "label": "AREX + métro (Yeouido · Banpo)",
                "time": "AREX jusqu'à Gongdeok (Yeouido) ou la gare de Séoul (Banpo) → correspondance métro",
                "fare": "Avec T-money T1 ₩4 750 · T2 ₩5 350 (AREX omnibus)",
                "where": "AREX : centre de transport B1 — portiques omnibus",
                "note": "Yeouido : AREX omnibus jusqu'à Gongdeok → ligne 5 jusqu'à Yeouinaru (via Mapo). Banpo : depuis la gare de Séoul, ligne 4 jusqu'à Dongjak (sorties 1–2, environ 15 min à pied), ou ligne 4 jusqu'à Chungmuro puis ligne 3 jusqu'à Express Bus Terminal (sorties 8-1·8-2)."
              }
            ],
            "pending": [
              "Date d'ouverture de la saison 2027 de la fontaine et horaires des spectacles — en cours de vérification",
              "Quels restaurants livrent dans chaque parc sur chaque application, et comment payer — en cours de vérification"
            ]
          }
        },
        "navLabel": "Quartiers et sites de Séoul",
        "groupLabels": {
          "districts": "Quartiers de Séoul",
          "attractions": "Sites de Séoul"
        },
        "explore": {
          "title": "Voir photos et vidéos du lieu",
          "maps": "Photos et avis des visiteurs (Google Maps)",
          "youtube": "Vidéos sur place (YouTube)",
          "instagram": "Photos en direct des visiteurs (Instagram)"
        },
        "aff": {
          "seoulsky": "Voir les billets Seoul Sky",
          "lotteworld": "Voir les billets Lotte World",
          "seoul": "Réserver AREX Express",
          "note": "Lien d'affiliation Klook — nous pouvons percevoir une petite commission, sans surcoût pour vous."
        },
        "photoCaptions": {
          "myeongdong": [
            "Rue commerçante de Myeongdong",
            "Stands de nourriture du marché de nuit de Myeongdong"
          ],
          "itaewon": [
            "Rue et boutiques d'Itaewon",
            "Scène de rue d'Itaewon-ro"
          ],
          "jongno": [
            "Ruelle du village hanok de Bukchon",
            "Ruelle hanok d'Ikseon-dong"
          ],
          "seoul": [
            "Place de la gare de Séoul",
            "Agence de l'Airport Railroad AREX à la gare de Séoul"
          ],
          "suseo": [
            "Entrée de la gare Suseo SRT"
          ],
          "gyeongbokgung": [
            "Pavillon Geunjeongjeon, Gyeongbokgung",
            "Cérémonie de relève de la garde royale à Gyeongbokgung"
          ],
          "b63": [
            "63 Building",
            "Le 63 Building de nuit depuis le parc Hangang"
          ],
          "seoulsky": [
            "Lotte World Tower",
            "Lac Seokchon vu depuis Seoul Sky"
          ],
          "lotteworld": [
            "Lotte World Adventure en intérieur",
            "Château de Magic Island et lac Seokchon"
          ],
          "namsan": [
            "Tour N Seoul au coucher du soleil",
            "Téléphérique Namsan"
          ],
          "hangang": [
            "Parc Hangang de Yeouido et 63 Building",
            "Fontaine Moonlight Rainbow du pont de Banpo"
          ]
        }
      },
      "subway": {
        "title": "Plan des correspondances du métro de Séoul — de l'AREX aux sites",
        "sub": "Un seul schéma pour l'AREX depuis l'aéroport d'Incheon, les principales stations de correspondance des lignes 1, 2, 3, 4, 5, 6 et 9 du métro de Séoul, et les stations qui desservent chaque quartier et chaque site.",
        "aria": "Schéma des correspondances du métro de Séoul",
        "zoom": "Agrandir",
        "close": "Fermer",
        "note": "Les couleurs des lignes suivent les couleurs officielles du métro de Séoul et de l'AREX. Les lignes ne montrent que les principales stations de correspondance, de façon simplifiée — les vraies lignes desservent plus de stations.",
        "officialTitle": "Plans officiels du métro",
        "links": [
          {
            "label": "Visit Seoul — Guide et plan du métro (anglais)",
            "url": "https://english.visitseoul.net/getting-around-seoul"
          },
          {
            "label": "Seoul Metro — Plan du métro métropolitain de Séoul en 4 langues (data.go.kr)",
            "url": "https://www.data.go.kr/data/15120713/fileData.do"
          },
          {
            "label": "Seoul Metro Cyber Station",
            "url": "https://www.seoulmetro.co.kr/kr/cyberStation.do"
          }
        ],
        "badges": {
          "suin": "Suin–Bundang",
          "KTX": "KTX",
          "SRT": "SRT"
        },
        "stations": {
          "t2": "Incheon Aéroport T2",
          "t1": "Incheon Aéroport T1",
          "gimpo": "Aéroport int. de Gimpo",
          "hongik": "Hongik Univ.",
          "gongdeok": "Gongdeok",
          "seoul": "Gare de Séoul",
          "jonggak": "Jonggak",
          "jongno3": "Jongno 3-ga",
          "dghcp": "Dongdaemun H&C Park",
          "jamsil": "Jamsil",
          "gyeongbokgung": "Gyeongbokgung",
          "chungmuro": "Chungmuro",
          "express": "Express Bus Terminal",
          "suseo": "Suseo",
          "myeongdong": "Myeongdong",
          "yeouido": "Yeouido",
          "yeouinaru": "Yeouinaru",
          "gwanghwamun": "Gwanghwamun",
          "itaewon": "Itaewon"
        },
        "hints": {
          "jamsil": "Lotte Tower · Lotte World",
          "chungmuro": "Tour N Seoul (bus)",
          "express": "Parc Hangang de Banpo",
          "suseo": "SRT",
          "yeouinaru": "Hangang Yeouido · 63 Bldg",
          "myeongdong": "Téléphérique Namsan",
          "yeouido": "Parc Hangang de Yeouido"
        },
        "lineNames": {
          "arex": "AREX Airport Railroad",
          "1": "Ligne 1",
          "2": "Ligne 2",
          "3": "Ligne 3",
          "4": "Ligne 4",
          "5": "Ligne 5",
          "6": "Ligne 6",
          "9": "Ligne 9"
        }
      },
      "brandName": "K-Trip Guide",
      "view": {
        "label": "Écran",
        "auto": "Auto",
        "mobile": "📱 Mobile",
        "pc": "💻 PC",
        "aria": "Mode d'affichage"
      },
      "cta": {
        "primary": "▶ Voir le guide",
        "secondary": "🚇 Plan du métro"
      },
      "share": {
        "button": "Partager",
        "title": "Partager K-Trip Guide",
        "urlLabel": "Lien",
        "copy": "🔗 Copier le lien",
        "copied": "Lien copié !",
        "copyFail": "Appuyez longuement sur le lien ci-dessous pour le copier",
        "native": "📤 Partager…",
        "nativeUnavailable": "Lien copié — collez-le où vous voulez",
        "qr": "📱 Code QR",
        "qrTitle": "Scannez pour ouvrir K-Trip Guide",
        "qrNote": "Pointez l'appareil photo de votre téléphone vers le code.",
        "close": "Fermer",
        "text": "K-Trip Guide — de l'aéroport d'Incheon à Séoul : check-list en 5 minutes, plans des terminaux et plan du métro."
      },
      "tabGroups": {
        "seoul": "Séoul et région capitale",
        "jeju": "Jeju"
      },
      "jeju": {
        "hero": {
          "kicker": "Aéroport international de Jeju · CJU",
          "h1a": "Jeju n'est pas une simple escale.",
          "h1b": "C'est un voyage à part entière.",
          "lead": "Seongsan et Udo à l'est, Hallasan au centre, Jungmun et Seogwipo au sud, Aewol et Hyeopjae à l'ouest. Huit lieux qui méritent une journée, avec les horaires 2026, les tarifs et le bus ou le ferry exact depuis l'aéroport de Jeju.",
          "stats": [
            {
              "big": "₩1 150",
              "label": "Tarif du bus urbain avec carte T-money — espèces non acceptées"
            },
            {
              "big": "101 · 111 · 181",
              "label": "Bus express de l'aéroport vers les quatre coins de Jeju"
            },
            {
              "big": "₩11 000",
              "label": "Ferry pour Udo aller-retour (adulte, entrée du parc comprise)"
            }
          ],
          "verified": "Vérifié auprès des sources officielles de Jeju · décembre 2026"
        },
        "jump": {
          "aria": "Raccourcis du guide de Jeju",
          "items": [
            "Lieux à voir",
            "Transport depuis l'aéroport",
            "Idées de journée",
            "Essentiels"
          ]
        },
        "spots": {
          "title": "Lieux à visiter à Jeju",
          "sub": "Huit lieux autour desquels construire une journée — horaires 2026, tarifs et comment rejoindre chacun depuis l'aéroport de Jeju. Touchez un lieu pour les détails.",
          "navLabel": "Choisir un lieu de Jeju",
          "explore": {
            "title": "Photos et vidéos du lieu",
            "maps": "Photos et avis des visiteurs (Google Maps)",
            "youtube": "Vidéos sur place (YouTube)",
            "instagram": "Dernières photos taguées (Instagram)"
          },
          "sourceNote": "Horaires, tarifs et horaires de ferry proviennent de Visit Jeju, de la province autonome spéciale de Jeju, du parc national de Hallasan, de Seogwipo E-Ticket, du système d'information des bus de Jeju et de Korea Airports Corporation (vérifié en décembre 2026). Fermetures météo et changements d'horaires possibles — vérifiez le jour même.",
          "items": {
            "seongsan": {
              "name": "Seongsan Ilchulbong",
              "area": "Est · Seongsan, Seogwipo",
              "line": "Patrimoine naturel mondial UNESCO · pic du lever de soleil",
              "tag": "Hiver 06h00–18h00 · adulte ₩5 000 · fermé le premier lundi",
              "lead": "Un immense cône volcanique de tuf qui sort droit de la mer. Environ 30–40 minutes de montée par escalier, avec l'île d'Udo de l'autre côté de l'eau.",
              "notice": "Novembre–février 06h00–18h00, derniers billets 17h00. Fermé le premier lundi de chaque mois (le lendemain si c'est un jour férié). Adulte ₩5 000 · jeune et enfant ₩2 500, parking gratuit. Pas de nourriture extérieure.",
              "routes": [
                {
                  "label": "Bus express de l'aéroport 111",
                  "time": "Aéroport 07h20–21h30 · toutes les 35–70 min · environ 75–85 min jusqu'à l'entrée",
                  "fare": "T-money ₩2 000–3 000 (selon la distance)",
                  "where": "Aéroport porte 1, arrêt ① (Pyoseon · Seongsan · Namwon) → entrée de Seongsan Ilchulbong",
                  "note": "Environ 10 min à pied de l'arrêt au guichet. Le bus 101 (Iljudong-ro) dessert aussi Seongsan."
                },
                {
                  "label": "Voiture de location · taxi",
                  "time": "Environ 70 min en voiture depuis l'aéroport",
                  "fare": "Les conducteurs en location ont besoin d'un permis de conduire international (IDP)",
                  "where": "Navette de location aux portes 3 et 5",
                  "note": "Parking gratuit. Pour le lever du soleil, arrivez une heure avant."
                }
              ],
              "photos": [
                "Seongsan Ilchulbong vu du ciel",
                "Hortensias devant Seongsan Ilchulbong"
              ]
            },
            "udo": {
              "name": "Île d'Udo",
              "area": "Est · Udo-myeon, ville de Jeju",
              "line": "10–15 min de ferry depuis le port de Seongsan",
              "tag": "Adulte aller-retour ₩11 000 · dernier ferry retour 17h00 (nov.–fév.) · limitation des voitures de location",
              "lead": "Une traversée de 10–15 minutes depuis le port de Seongsan jusqu'à une île en forme de vache couchée. Le belvédère d'Udo-bong, la plage de Geommeolle, la plage de Sanho et la glace aux cacahuètes forment la boucle classique.",
              "notice": "Depuis le port de Seongsan 08h00–17h00 toutes les 30 min ; depuis Udo 07h30–17h00 (nov.–fév.). Adulte aller-retour ₩11 000 (entrée du parc provincial de ₩1 000 comprise). Les voitures de location venues de l'extérieur sont interdites sur Udo d'août 2026 à juillet 2029 (exception pour les nuitées sur Udo, etc.).",
              "routes": [
                {
                  "label": "Bus express de l'aéroport 111 → port de Seongsan",
                  "time": "Aéroport 07h20–21h30 · environ 85–90 min",
                  "fare": "T-money ₩2 000–3 000",
                  "where": "Aéroport porte 1, arrêt ① → port de Seongsan (Seongsan Harbor)",
                  "note": "Environ 5 min à pied jusqu'au terminal des ferries. Même direction que Seongsan Ilchulbong : combinez les deux."
                },
                {
                  "label": "Ferry pour Udo",
                  "time": "Seongsan 08h00–17h00 · toutes les 30 min · traversée 10–15 min",
                  "fare": "Adulte aller-retour ₩11 000 (₩6 000 à l'aller + ₩5 000 au retour)",
                  "where": "Terminal passagers du port de Seongsanpo (112-7 Seongsan-deungyong-ro, Seongsan-eup)",
                  "note": "Une pièce d'identité avec photo, comme votre passeport, et un formulaire d'embarquement sont demandés. Les ferries s'arrêtent par vent fort ou brouillard — appelez la salle d'attente de Seongsan (064-782-5671) le jour même."
                },
                {
                  "label": "Se déplacer sur Udo",
                  "time": "Chariot électrique · location de vélo ou marche (environ 17 km de tour)",
                  "fare": "Tarifs locaux",
                  "where": "Port de Cheonjin · port de Haumokdong",
                  "note": "Les voitures de location venues de l'extérieur ne sont pas autorisées ici, sauf pour les nuitées etc. Les bus de village 921 et 922 circulent aussi."
                }
              ],
              "photos": [
                "Côte de l'île d'Udo",
                "Plage et falaise du phare d'Udo"
              ]
            },
            "hallasan": {
              "name": "Hallasan",
              "area": "Centre · parc national de Hallasan",
              "line": "1 950 m · Yeongsil et Eorimok sans réservation",
              "tag": "Entrée gratuite · Baengnokdam sur réservation · en hiver, fermeture des sentiers à 11h30–12h00",
              "lead": "Les sentiers de Yeongsil et d'Eorimok mènent à Witseoreum (1 700 m) sans réservation. Le cratère du sommet, Baengnokdam (Seongpanak · Gwaneumsa), exige une réservation de randonnée.",
              "notice": "Hiver (oct.–mars) : entrée à partir de 05h00, fermeture de l'entrée d'Eorimok/Yeongsil à 12h00, Seongpanak/Gwaneumsa à 11h30. Les réservations pour le sommet ouvrent à 09h00 le premier jour ouvré de chaque mois pour le mois suivant (max. 4 personnes par réservation, une fois par semaine). Code QR et pièce d'identité vérifiés le jour même.",
              "routes": [
                {
                  "label": "Bus express de l'aéroport 181 → Seongpanak",
                  "time": "Aéroport 06h05–22h30 · environ 50–60 min",
                  "fare": "T-money ₩2 000–3 000",
                  "where": "Aéroport porte 1, arrêt ② (5·16-ro · Iljudong-ro) → Seongpanak",
                  "note": "Descendez juste au départ du sentier de Seongpanak. La ligne 181 est une boucle via Jungmun et Seogwipo qui revient à l'aéroport."
                },
                {
                  "label": "Gare routière de Jeju, bus 240 → Eorimok · Yeongsil",
                  "time": "Environ 35 min jusqu'à Eorimok · 50 min jusqu'à Yeongsil depuis la gare routière",
                  "fare": "T-money ₩1 150",
                  "where": "Gare routière de Jeju (environ 15–20 min depuis l'aéroport par 315 · 332 etc.)",
                  "note": "Environ 10 min à pied de l'entrée d'Eorimok au sentier ; environ 40 min depuis le guichet de Yeongsil."
                },
                {
                  "label": "Infos visiteurs",
                  "time": "En hiver, entrée à partir de 05h00 · fermeture d'Eorimok/Yeongsil à 12h00 / Seongpanak/Gwaneumsa à 11h30",
                  "fare": "Gratuit (pas de droit d'entrée au parc national)",
                  "where": "Sentiers de Seongpanak · Gwaneumsa · Eorimok · Yeongsil",
                  "note": "Réservez sur visithalla.jeju.go.kr. Les sentiers peuvent fermer en cas de mauvais temps. Commencez la descente de Witseoreum avant 15h00 et du sommet avant 13h30."
                }
              ],
              "photos": [
                "Cratère de Baengnokdam sous la neige",
                "Sentier de Yeongsil et Hallasan"
              ]
            },
            "saryeoni": {
              "name": "Sentier forestier de Saryeoni",
              "area": "Mi-montagne · Jocheon-eup, ville de Jeju",
              "line": "Hallasan Dulle-gil · sentier forestier de 10 km",
              "tag": "09h00–17h00 · gratuit · ouvert toute l'année",
              "lead": "Le tronçon le plus connu du Hallasan Dulle-gil : un sentier forestier de cèdres de 10 km. Le côté de l'entrée Red Oreum est plus plat et plus facile pour une balade.",
              "notice": "09h00–17h00 (sortie avant 17h00), entrée et parking gratuits. L'entrée de Bijarim-ro n'a pas de parking — utilisez le parking de l'entrée Red Oreum sur Namjo-ro. Pas de nourriture extérieure (l'eau est autorisée). Certaines sections peuvent fermer par pluie ou forte neige.",
              "routes": [
                {
                  "label": "Bus express de l'aéroport 101 · 111 · 112 · 132",
                  "time": "Environ 25–35 min",
                  "fare": "T-money ₩2 000–3 000",
                  "where": "Aéroport porte 1, arrêt ① (111·112·132) ou ② (101) → carrefour de Gyorae · entrée Red Oreum",
                  "note": "L'arrêt Saryeoni Forest Path sur Namjo-ro est proche de l'entrée."
                },
                {
                  "label": "Voiture de location · taxi",
                  "time": "Environ 30–40 min depuis l'aéroport",
                  "fare": "Les conducteurs en location ont besoin d'un permis de conduire international (IDP)",
                  "where": "Navette de location aux portes 3 et 5",
                  "note": "Utilisez le parking gratuit de l'entrée Red Oreum sur Namjo-ro. Comptez environ 2–2,5 heures aller-retour."
                }
              ],
              "photos": [
                "Sentier forestier de Saryeoni",
                "Le sentier de Saryeoni à travers les cèdres"
              ]
            },
            "hyeopjae": {
              "name": "Plages de Hyeopjae et d'Aewol",
              "area": "Ouest · Hallim-eup · Aewol-eup, ville de Jeju",
              "line": "Sable blanc face à Biyangdo et route côtière",
              "tag": "Plage ouverte toute la journée · gratuite · billets Hallim Park 09h00–16h30 (nov.–jan.)",
              "lead": "Une eau émeraude peu profonde avec l'île de Biyangdo au large. À combiner avec Hallim Park (grottes de Hyeopjae et de Ssangyong) et la promenade côtière d'Aewol Handam.",
              "notice": "La plage de Hyeopjae est ouverte toute la journée et gratuite ; la saison des maîtres-nageurs va de juin à septembre. Hallim Park vend ses billets de 09h00 à 16h30 en nov.–jan. : adulte ₩15 000 · ado ₩10 000 · enfant ₩9 000. Le parking public de Hyeopjae est gratuit en décembre.",
              "routes": [
                {
                  "label": "Bus express de l'aéroport 102",
                  "time": "Aewol environ 32–37 min · Hyeopjae environ 50–60 min",
                  "fare": "T-money ₩2 000–3 000",
                  "where": "Aéroport porte 4, arrêt ④ (Daejeong · Hwasun · Iljuseo-ro) → arrêt de correspondance d'Aewol ou de Hallim",
                  "note": "Descendez à Aewol pour la route côtière et la promenade Handam, à Hallim pour la plage de Hyeopjae et Hallim Park."
                },
                {
                  "label": "Voiture de location · taxi",
                  "time": "Environ 50 min de l'aéroport à Hyeopjae",
                  "fare": "Les conducteurs en location ont besoin d'un permis de conduire international (IDP)",
                  "where": "Navette de location aux portes 3 et 5",
                  "note": "Empruntez la route côtière Aewol–Hyeopjae. En décembre, le coucher du soleil est tôt — partez en début d'après-midi."
                }
              ],
              "photos": [
                "Plage de Hyeopjae vue du ciel",
                "Plage de Gwakji à Aewol"
              ]
            },
            "jungmun": {
              "name": "Falaises de Jusangjeolli à Jungmun · cascades de Cheonjiyeon",
              "area": "Sud · Jungmun et centre de Seogwipo",
              "line": "Falaises de basalte hexagonales et cascade ouverte jusqu'à 22h00",
              "tag": "Falaises 09h00–17h50 · Cheonjiyeon 09h00–22h00 · ₩2 000 chacun (adulte)",
              "lead": "Deux incontournables du sud de Jeju : les colonnes de basalte hexagonales de Jungmun, formées là où la lave a rencontré la mer, et les cascades de Cheonjiyeon au centre de Seogwipo, ouvertes tard le soir.",
              "notice": "Jusangjeolli 09h00–17h50 (billets jusqu'à 17h30) · Cheonjiyeon 09h00–22h00 (dernière entrée 21h20). Adulte ₩2 000, jeune et enfant ₩1 000 chacun. Parking de Jusangjeolli ₩2 000.",
              "routes": [
                {
                  "label": "Limousine aéroport 600 · 601",
                  "time": "Jungmun environ 50–70 min · Seogwipo KAL Hotel environ 100–110 min",
                  "fare": "Jungmun ₩4 500 · Seogwipo ₩5 500 (selon la distance)",
                  "where": "Arrêt de limousine à la porte 5 de l'aéroport",
                  "note": "Le 601 termine au Jungmun Convention Center ; le 600 continue jusqu'au Seogwipo KAL Hotel. Jusangjeolli est à environ 15 min à pied de l'arrêt Convention Center."
                },
                {
                  "label": "Bus express de l'aéroport 181 · 182",
                  "time": "Jungmun environ 50–60 min · Seogwipo environ 65–75 min",
                  "fare": "T-money ₩2 000–3 000",
                  "where": "Porte 1 arrêt ② (181) ou porte 4 arrêt ⑤ (182)",
                  "note": "Descendez à l'arrêt de correspondance de Jungmun ou à la gare routière de Seogwipo et continuez en bus urbain."
                }
              ],
              "photos": [
                "Falaises de Daepo Jusangjeolli",
                "Cascades de Cheonjiyeon illuminées la nuit"
              ]
            },
            "dongmun": {
              "name": "Marché de Dongmun · marché de nuit",
              "area": "Centre-ville de Jeju · 20 Gwandeok-ro 14-gil",
              "line": "Le grand marché de la vieille ville et sa ruelle gourmande du soir",
              "tag": "Marché 07h00–21h00 · marché de nuit 18h00–24h00 (nov.–avr.) · gratuit",
              "lead": "Le marché classique de la ville de Jeju pour les mandarines, le poisson séché et les souvenirs, avec le marché de nuit près de la porte 8 et la ruelle gourmande entre les portes 8 et 10.",
              "notice": "Marché environ 07h00–21h00 (variable selon les boutiques), ouvert tous les jours, y compris les jours fériés. Marché de nuit 18h00–24h00 en nov.–avr. (19h00– en mai–oct.) ; les stands peuvent fermer plus tôt une fois épuisés. Parking public gratuit les 30 premières minutes.",
              "routes": [
                {
                  "label": "Bus urbain de l'aéroport 315 · 332",
                  "time": "Environ 15–20 min (environ 10 arrêts)",
                  "fare": "T-money ₩1 150",
                  "where": "Aéroport porte 2 arrêt ③ ou porte 5 arrêt ⑥ → Jungang-ro (marché de Dongmun)",
                  "note": "Vérifiez que le bus va vers le centre-ville. Un taxi depuis l'aéroport prend environ 10–15 min."
                },
                {
                  "label": "Taxi depuis l'aéroport",
                  "time": "Environ 10–15 min",
                  "fare": "Tarif au compteur",
                  "where": "Aéroport porte 3 → traversez le passage piéton jusqu'à la station de taxis",
                  "note": "Après le marché de nuit, vérifiez le dernier bus depuis Dongmun Rotary."
                }
              ],
              "photos": [
                "Entrée du marché de Dongmun",
                "Ruelle gourmande du marché de Dongmun"
              ]
            },
            "seopjikoji": {
              "name": "Seopjikoji · plage de Gwangchigi",
              "area": "Est · Seongsan-eup, Seogwipo",
              "line": "Promenade côtière face à Seongsan Ilchulbong",
              "tag": "Gratuit · ouvert toute la journée · toute l'année",
              "lead": "Une promenade côtière avec Seongsan Ilchulbong juste en face, plus la plage de Gwangchigi. Facile à combiner avec Seongsan et Udo.",
              "notice": "Seopjikoji et la plage de Gwangchigi sont gratuits et ouverts toute la journée. Vérifiez les frais de parking et d'éventuelles restrictions d'accès sur place. Le vent d'hiver est fort — prévoyez une couche coupe-vent.",
              "routes": [
                {
                  "label": "Bus express de l'aéroport 111",
                  "time": "Environ 75–85 min",
                  "fare": "T-money ₩2 000–3 000",
                  "where": "Aéroport porte 1 arrêt ① → entrée de Seongsan Ilchulbong · Goseong-ri",
                  "note": "Depuis l'arrêt, marchez ou prenez un court trajet en taxi/bus jusqu'à Seopjikoji et la plage de Gwangchigi."
                },
                {
                  "label": "Infos visiteurs",
                  "time": "Ouvert toute la journée · toute l'année",
                  "fare": "Gratuit",
                  "where": "Goseong-ri, Seongsan-eup, Seogwipo",
                  "note": "Un spot pour le lever et le coucher du soleil, proche du guichet de Seongsan Ilchulbong."
                }
              ],
              "photos": [
                "Côte de Seopjikoji",
                "Plage de Gwangchigi et Seongsan Ilchulbong"
              ]
            }
          }
        },
        "transport": {
          "title": "De l'aéroport de Jeju aux quatre coins de l'île",
          "sub": "Quelle porte, quel bus, quel tarif — une seule page pour sortir de l'aéroport et parcourir Jeju sans voiture (ou avec une location).",
          "gatesTitle": "Arrêts de bus au 1F de l'aéroport, porte par porte",
          "gatesSub": "Choisissez l'arrêt avant de sortir : les bus express partent des portes 1 et 4, les limousines de la porte 5.",
          "gates": [
            {
              "gate": "1",
              "title": "Bus express · bus urbains (vieille ville)",
              "rows": [
                "① Express (Pyoseon · Seongsan · Namwon) : 111 · 112 · 121 · 122 · 131 · 132",
                "② Express (5·16-ro · Iljudong-ro) : 101 · 181",
                "Bus urbains (vieille ville de Jeju) : séries 90 · 100 · 500",
                "Express adulte T-money ₩2 000–3 000 · bus urbain ₩1 150"
              ]
            },
            {
              "gate": "2",
              "title": "Bus urbains et de nuit · bus urbains (nouvelle ville)",
              "rows": [
                "③ Urbain/nuit (Yongdam · City Hall) : 315 · 325 · 331 · 343 · 365 etc., nuit 3003 · 3004",
                "Bus urbains (nouvelle ville de Jeju) : séries 200 · 36 · 37",
                "Pour le marché de Dongmun et City Hall, essayez 315 · 332"
              ]
            },
            {
              "gate": "3",
              "title": "Taxi · navette de location",
              "rows": [
                "Traversez le passage piéton devant la porte jusqu'à la station de taxis",
                "Navette de location : porte 3 ou 5 → passage piéton → suivez le panneau « Rental Car House » → trouvez le quai de votre loueur"
              ]
            },
            {
              "gate": "4",
              "title": "Bus express (Daejeong · Hwasun · Pyeonghwa-ro)",
              "rows": [
                "④ Express (Daejeong · Hwasun · Iljuseo-ro) : 102 · 151 · 152",
                "⑤ Express (Pyeonghwa-ro) : 182 · 800 · 800-1 — série 800 vers la gare routière de Seogwipo et l'Innovation City"
              ]
            },
            {
              "gate": "5",
              "title": "Limousine 600 · 601 · bus urbains/nuit",
              "rows": [
                "À 10 m à droite en sortant de la porte → arrêt de limousine",
                "600 → Jungmun → Seogwipo KAL Hotel (06h30–22h20, ₩1 300–5 500)",
                "601 → Jungmun Convention Center (06h00–21h02, ₩1 300–4 500)",
                "⑥ Urbain/nuit (Nohyeong · Yeondong) : 315 · 325 · 453 · 454 etc., nuit 3001"
              ]
            }
          ],
          "areasTitle": "Choisissez votre direction",
          "areasSub": "Durées et tarifs sont ceux d'un adulte avec T-money ou les tarifs publiés ; les horaires de nuit et de jours fériés peuvent différer.",
          "areas": [
            {
              "dest": "Seongsan · Udo",
              "mode": "Porte 1 ① Express 111 · 112",
              "time": "Environ 80–90 min",
              "fare": "₩2 000–3 000",
              "where": "Descendez à l'entrée de Seongsan Ilchulbong ou au port de Seongsan → ferry pour Udo"
            },
            {
              "dest": "Jungmun · Seogwipo",
              "mode": "Porte 5 limousine 600 · 601 / express 181 · 182 · 800",
              "time": "Jungmun 50–70 min · Seogwipo 65–110 min",
              "fare": "Limousine ₩4 500–5 500 · express ₩2 000–3 000",
              "where": "Falaises de Jusangjeolli · cascades de Cheonjiyeon · hôtels de Jungmun · Seogwipo"
            },
            {
              "dest": "Hallasan · Saryeoni",
              "mode": "① 111·112·132 → Gyorae / ② 181 → Seongpanak / gare routière 240 → Eorimok·Yeongsil",
              "time": "Gyorae 25–35 min · Seongpanak 50–60 min",
              "fare": "Express ₩2 000–3 000 · 240 ₩1 150",
              "where": "Sentier forestier de Saryeoni · Seongpanak · Eorimok · Yeongsil"
            },
            {
              "dest": "Aewol · Hyeopjae",
              "mode": "Porte 4 ④ Express 102",
              "time": "Aewol 32–37 min · Hyeopjae 50–60 min",
              "fare": "₩2 000–3 000",
              "where": "Arrêt de correspondance d'Aewol · arrêt de correspondance de Hallim"
            },
            {
              "dest": "Ville de Jeju · marché de Dongmun",
              "mode": "Porte 2 ③ / porte 5 ⑥ bus urbain 315 · 332 etc.",
              "time": "Environ 15–20 min",
              "fare": "T-money ₩1 150",
              "where": "Jungang-ro (marché de Dongmun) · Dongmun Rotary"
            }
          ],
          "notesTitle": "Règles de transport à connaître",
          "notes": [
            {
              "title": "Cartes de transport · tarifs · correspondances",
              "rows": [
                "Depuis le 1er octobre 2024, les bus de ligne de Jeju n'acceptent plus les espèces. Utilisez une carte prépayée nationale T-money ou Cashbee (une carte T-money de Séoul fonctionne ici) ou une carte bancaire coréenne avec paiement différé des transports.",
                "Bus urbains, de village et touristiques en boucle : adulte ₩1 150 avec carte. Express : ₩2 000 pour les 20 premiers km, jusqu'à ₩3 000 au-delà de 40 km — validez à la descente pour régler le tarif selon la distance.",
                "Validez à la descente, puis correspondance dans les 40 minutes pour jusqu'à 2 correspondances gratuites ou réduites. Le même numéro de ligne (dans un sens ou dans l'autre) n'est pas une correspondance.",
                "Pas de carte ? Scannez le QR code à l'intérieur du bus pour payer avec Alipay ou WeChat Pay. Les cartes Visa sans contact étrangères fonctionnent dans certains bus urbains, mais pas tous les bus n'ont le lecteur — gardez une T-money en secours.",
                "La Climate Card (Gihudonghaeng), réservée à Séoul, ne fonctionne pas à Jeju."
              ]
            },
            {
              "title": "Voitures de location · permis de conduire international (IDP)",
              "rows": [
                "Les conducteurs étrangers ont besoin de leur permis national + d'un permis de conduire international (IDP) + de leur passeport. Seul un IDP délivré par un organisme autorisé au titre des conventions de Genève 1949 ou de Vienne 1968 (ou d'un pays à reconnaissance mutuelle) est accepté, et il est valable un an à compter de l'entrée.",
                "Les documents qui ressemblent à un permis mais portent la mention « INTERNATIONAL DRIVING LICENSE » ou les simples traductions ne sont pas acceptés et peuvent être assimilés à une conduite sans permis.",
                "Les loueurs peuvent exiger 21 ans et plus (certains 26 ans et plus), un permis détenu depuis 1 an ou plus, un numéro de téléphone joignable et une assurance complète — vérifiez avant de réserver.",
                "Les voitures de location venues de l'extérieur sont interdites sur Udo d'août 2026 à juillet 2029 (exception pour les nuitées sur Udo, etc.)."
              ]
            },
            {
              "title": "Bus de nuit · taxis · bagages",
              "rows": [
                "Les bus de nuit 3001 · 3003 · 3004 s'arrêtent aux portes 2 et 5 (le 3003 en semaine uniquement).",
                "Station de taxis : en face de la porte 3, après le passage piéton. Navettes de location : portes 3 et 5.",
                "Consigne : international 1F 06h00–22h00 · international 3F 06h00–21h20 (infos services de l'aéroport). L'avis de l'exploitant diffère — confirmez sur place.",
                "Les ferries pour Udo demandent une pièce d'identité avec photo (passeport) et un formulaire d'embarquement, et s'arrêtent par vent fort ou brouillard."
              ]
            }
          ],
          "sourceNote": "Sources : aéroport international de Jeju (airport.co.kr), système d'information des bus de Jeju (bus.jeju.go.kr), données de bus de Korea Airports Corporation, avis du parc marin provincial d'Udo à Jeju (vérifié déc. 2026). Premiers/derniers bus et tarifs peuvent changer — vérifiez les infos en temps réel avant de monter."
        },
        "courses": {
          "title": "Idées de journées à Jeju",
          "sub": "Quatre boucles depuis l'aéroport, chacune faisable en une journée en bus ou avec une voiture de location.",
          "items": [
            {
              "title": "Est — Seongsan Ilchulbong et Udo",
              "meta": "1 jour · environ 80 min depuis l'aéroport",
              "body": "Aéroport de Jeju → express 111 → Seongsan Ilchulbong → port de Seongsan → Udo → marché de Dongmun",
              "tip": "Le premier bus de la ligne 111 est à 07h20, partez tôt. Le dernier ferry d'Udo est à 17h00 en nov.–fév."
            },
            {
              "title": "Sud — Jungmun et Seogwipo",
              "meta": "1 jour · 50–70 min depuis l'aéroport",
              "body": "Aéroport de Jeju → limousine 600 · 601 → falaises de Jusangjeolli à Jungmun → cascades de Cheonjiyeon → Seogwipo",
              "tip": "Les cascades de Cheonjiyeon sont ouvertes jusqu'à 22h00 — pratique pour une étape en soirée."
            },
            {
              "title": "Ouest — Aewol et Hyeopjae",
              "meta": "1 jour · 30–60 min depuis l'aéroport",
              "body": "Aéroport de Jeju → express 102 → promenade côtière d'Aewol Handam → plage de Hyeopjae → Hallim Park",
              "tip": "Le guichet de Hallim Park ferme à 16h30 de novembre à janvier."
            },
            {
              "title": "Mi-montagne — Hallasan et sentier forestier de Saryeoni",
              "meta": "1 jour · en hiver, fermeture des entrées à 11h30–12h00",
              "body": "Aéroport de Jeju → 181 → Seongpanak (ou gare routière 240 jusqu'à Eorimok/Yeongsil) → sentier forestier de Saryeoni → marché de Dongmun",
              "tip": "Baengnokdam demande une réservation ; Yeongsil et Eorimok non. Partez tôt."
            }
          ]
        },
        "essentials": {
          "title": "Essentiels",
          "sub": "Une eSIM valable dans toute la Corée fonctionne aussi à Jeju.",
          "badge": "Lien partenaire Klook",
          "tag": "Toute la Corée",
          "itemTitle": "eSIM Corée · activation immédiate par QR code",
          "itemText": "Une eSIM 4G/5G qui s'active par QR code dès l'atterrissage. Elle fonctionne partout à Jeju et sert de solution de secours pratique pour le paiement par QR dans le bus avant d'avoir une carte T-money.",
          "cta": "Voir l'eSIM Corée",
          "disclosure": "Lien partenaire Klook — la réservation ne vous coûte rien de plus et nous pouvons percevoir une petite commission."
        }
      },
      "airportPhotoCaptions": {
        "icn": [
          "Hall des départs du terminal 1 de l'aéroport d'Incheon",
          "Enregistrement au terminal 2 de l'aéroport d'Incheon"
        ],
        "gmp": [
          "L'aéroport de Gimpo vu du ciel",
          "Hall international de l'aéroport de Gimpo"
        ],
        "cju": [
          "Terminal passagers de l'aéroport de Jeju",
          "Hall des départs de l'aéroport de Jeju"
        ]
      },
      "photoCredits": {
        "title": "Crédits photo",
        "note": "Les photos des aéroports et des sites viennent de Wikimedia Commons sous licences libres (CC, domaine public, KOGL), plus une image générée par IA. Chaque entrée renvoie à la page du fichier d'origine et à sa licence."
      },
      "rail": {
        "title": "Gares · Bus express (Rail & Bus)",
        "sub": "Horaires et tarifs KTX des lignes Gyeongbu et Honam dans les deux sens, guides des gares de Séoul et de Busan, et recherche de bus express par région et par plage horaire.",
        "verified": "Vérifié le 21 décembre 2026 · horaires et grille tarifaire KTX de Korail (en vigueur le 1er septembre 2026) et données de bus express du ministère des Transports. Confirmez horaires et places sur le site de réservation.",
        "lineTabLabel": "Choisir la ligne",
        "lineNames": {
          "gyeongbu": "Ligne Gyeongbu (KTX)",
          "honam": "Ligne Honam (KTX)"
        },
        "lineTags": {
          "gyeongbu": "Gare de Séoul ↔ gare de Busan",
          "honam": "Yongsan ↔ Mokpo · GwangjuSongjeong"
        },
        "dirLabel": "Sens",
        "dir": {
          "gyeongbu": {
            "down": "Aller · Séoul → Busan",
            "up": "Retour · Busan → Séoul"
          },
          "honam": {
            "down": "Aller · Yongsan → Mokpo",
            "up": "Retour · Mokpo → Yongsan"
          }
        },
        "stopsTitle": "Principaux arrêts · Durée · Tarif",
        "stopsNote": "La durée est comptée depuis la gare de départ du sens choisi jusqu'à chaque arrêt (le plus rapide–typique). Tarifs adulte classe standard, aller simple (Séoul/Yongsan ↔ gare, même prix dans les deux sens).",
        "stopCols": {
          "station": "Arrêt",
          "time": "Depuis la gare de départ",
          "fare": "Adulte standard, aller simple"
        },
        "originWord": "Départ",
        "first": "Premier train",
        "last": "Dernier train",
        "fastest": "Le plus rapide",
        "nextDay": "+1 jour",
        "dailyCount": "{n} par jour · {m} avec jours spécifiques",
        "firstLastNote": "Premier et dernier train correspondent aux trains quotidiens. Vérifiez les trains supplémentaires (week-end, lundi) à la date choisie sur l'écran de réservation.",
        "extraLast": "Vendredi–dimanche dernier train supplémentaire {t}",
        "extraFirst": "Lundi premier train supplémentaire {t}",
        "honamExtraLast": "Dernier train pour GwangjuSongjeong {t} → {a}",
        "honamExtraUp": "GwangjuSongjeong 22:25 (KTX vers Suseo) → Suseo 00:54",
        "slotsTitle": "Départs par plage horaire · Fréquence (trains quotidiens)",
        "slotNames": {
          "dawn": "Aube 05–08",
          "morning": "Matin 08–12",
          "afternoon": "Après-midi 12–17",
          "evening": "Soir 17–21",
          "night": "Nuit 21+"
        },
        "slotLine": "{n} trains · {gap} · ex. {sample}",
        "gapMin": "environ toutes les {n} min",
        "gapRange": "environ toutes les {a}–{b} min",
        "gapOne": "{n} par jour",
        "srtTitle": "Au départ de Suseo (ex-SRT · KTX-Sancheon)",
        "srtSub": "Depuis la fusion KTX–SRT du 1er septembre 2026, les trains de Suseo circulent aussi en KTX (KTX-Sancheon) et se réservent sur Korail+ avec tous les autres trains.",
        "srtLine": "{from} → {to} · {first}–{last} · {n} par jour · plus rapide {fast} · adulte standard ₩{fare}",
        "bookingTitle": "Où réserver les trains",
        "bookingLinks": {
          "korail": "Réservation Korail en anglais",
          "pass": "Réservation KORAIL PASS",
          "klook": "KORAIL PASS sur Klook (lien affilié)",
          "klookRail": "Horaires et billets de train sur Klook (lien affilié)"
        },
        "tipsTitle": "Conseils réservation et montée",
        "tips": [
          "Achetez vos billets KTX sur l'appli Korail+ ou le site anglais de Korail (korail.com/global/eng) avec un e-mail et un mot de passe (cartes étrangères acceptées), ou au guichet et aux bornes de la gare. Les bornes ferment 10 minutes avant le départ.",
          "Les places ouvrent à 07:00 un mois avant le départ. Les trains Séoul–Busan, Gyeongju et Jeonju partent vite le week-end et les jours fériés : réservez à l'avance.",
          "Depuis le 1er septembre 2026, KTX et SRT ne forment plus qu'un service : les trains de Séoul, Yongsan et Suseo se cherchent et se réservent sur Korail+. Le départ de Suseo est parfois un peu moins cher que Séoul.",
          "Le KORAIL PASS, réservé aux visiteurs étrangers (choix de 2/3/4/5 jours sur 10 ; adulte ₩131,000 / ₩186,000 / ₩234,000 / ₩275,000), permet de voyager librement sur KTX, ITX et Mugunghwa. Réservation de place gratuite jusqu'à 2 par jour ; métro et AREX exclus.",
          "La voie (quai) est généralement annoncée 15–20 minutes avant le départ. Vérifiez le tableau de la gare et l'appli, et soyez sur le quai 10 minutes avant.",
          "Les grandes valises vont dans les porte-bagages en bout de voiture ou au-dessus des sièges. La 1re classe KTX coûte environ 1,4 fois le tarif standard."
        ],
        "stationCardsTitle": "Gares de Séoul et de Busan en un coup d'œil",
        "stations": {
          "seoul": {
            "name": "Gare de Séoul",
            "tag": "KTX ligne Gyeongbu · AREX airport rail · lignes 1 et 4 · GTX-A",
            "lead": "La porte d'entrée de Séoul. La plupart des KTX Gyeongbu partent d'ici, et l'AREX relie directement les terminaux T1 et T2 d'Incheon.",
            "photoCaptions": [
              "Façade de la gare de Séoul (côté Seoullo 7017)"
            ],
            "diagramTitle": "Circulation dans la gare de Séoul (schéma)",
            "diagramAria": "Schéma de circulation de la gare de Séoul",
            "linesTitle": "Correspondances principales",
            "lines": [
              "KTX ligne Gyeongbu — Busan, Dongdaegu, Daejeon (quais aux niveaux -2 et -3)",
              "AREX direct et omnibus — aéroport d'Incheon T1/T2 (niveau -2)",
              "Métro lignes 1 et 4 · GTX-A — centre de Séoul, Myeongdong, Dongdaemun",
              "Seoullo 7017 · Lotte Outlets · pôle bus de la gare de Séoul"
            ],
            "tipsTitle": "Conseils correspondance, bagages et billets",
            "tips": [
              "Billets KTX : appli Korail+, site anglais de Korail, guichets ou bornes. Les bornes s'arrêtent 10 minutes avant le départ.",
              "De l'AREX vers le KTX, descendez du niveau -2 au quai du niveau -3. Le billet du direct AREX est distinct de celui du KTX.",
              "Bagages : consignes payantes aux niveaux -1/-2 et dans le hall. Grandes valises sur le porte-bagages entre les voitures ou au-dessus des sièges.",
              "La voie est généralement fixée 15–20 minutes avant le départ et affichée sur les écrans. Arriver 10 minutes avant suffit.",
              "Le hall du rez-de-chaussée a supérettes, cafés et restaurants ; la promenade Seoullo 7017 part du 2e étage.",
              "Busan, Gyeongju et Jeonju sont souvent complets le week-end et les jours fériés ; les places ouvrent à 07:00 un mois avant."
            ],
            "maps": "Ouvrir la gare de Séoul dans Google Maps",
            "diagram": [
              "KTX Gyeongbu (niv. -3)",
              "AREX aéroport (niv. -2)",
              "Hall niveau 0 · billets, boutiques",
              "Seoullo 7017 · lignes 1 et 4"
            ]
          },
          "busan": {
            "name": "Gare de Busan",
            "tag": "Terminus KTX ligne Gyeongbu · métro ligne 1 · près du terminal international de Busan",
            "lead": "Le point de départ d'un séjour à Busan. Les KTX Gyeongbu et de Suseo arrivent ici, près du métro ligne 1 et du terminal international de passagers de Busan.",
            "photoCaptions": [
              "Hall de la gare de Busan"
            ],
            "diagramTitle": "Circulation dans la gare de Busan (schéma)",
            "diagramAria": "Schéma de circulation de la gare de Busan",
            "linesTitle": "Correspondances principales",
            "lines": [
              "Tous les KTX — Séoul, Daejeon, Dongdaegu, Suseo (voie confirmée 15–20 min avant l'arrivée)",
              "Métro ligne 1 gare de Busan — Nampo, Jagalchi, Seomyeon, Dongnae (lien souterrain)",
              "Terminal international de Busan — 10–15 min en taxi ou bus (croisières internationales)",
              "Pôle bus de la gare de Busan — bus urbains vers Haeundae, Gwangalli, Taejongdae"
            ],
            "tipsTitle": "Conseils correspondance, bagages et billets",
            "tips": [
              "Billets retour vers Séoul : guichet du hall, bornes ou appli Korail+. Les bornes ferment 10 minutes avant le départ.",
              "Des consignes payantes sont dans le hall et au sous-sol : pratique pour laisser les valises le dernier jour.",
              "Premier KTX vers Séoul à 05:09 (04:38 en plus le lundi), dernier à 22:10. En arrivant tard, vérifiez les derniers bus et métros.",
              "Pour Haeundae ou Gwangalli, prenez la ligne 1 jusqu'à Seomyeon puis la ligne 2.",
              "Les quais de la ligne 1 sont souterrains, ceux du KTX en surface. Utilisez ascenseurs ou escalators.",
              "Les bus pour le terminal international partent devant la gare ; le taxi est conseillé les jours de croisière."
            ],
            "maps": "Ouvrir la gare de Busan dans Google Maps",
            "diagram": [
              "Quais KTX (surface)",
              "Hall · billets & consignes",
              "Métro ligne 1 Busan (sous-sol)",
              "Terminal international de Busan"
            ]
          }
        },
        "bus": {
          "title": "Bus express — recherche par région et plage horaire",
          "sub": "Recherchez départs, tarifs et durées depuis le terminal express de Séoul (lignes Gyeongbu·Yeongdong) et Central City (ligne Honam) vers les grandes villes de Corée.",
          "searchLabel": "Rechercher une destination de bus express",
          "searchPlaceholder": "Rechercher une région ou une ville (ex. Busan, Gangneung, Jeonju)",
          "regionLabel": "Région",
          "regionAll": "Toutes",
          "slotLabel": "Plage horaire de départ",
          "slotAll": "Toutes les plages",
          "resultsCount": "{n} lignes",
          "noResults": "Aucune ligne ne correspond. Essayez une autre région ou réinitialisez les filtres.",
          "clear": "Réinitialiser",
          "dest": {
            "busan": "Busan",
            "daegu": "Daegu (Dongdaegu)",
            "daejeon": "Daejeon",
            "gwangju": "Gwangju",
            "jeonju": "Jeonju",
            "gangneung": "Gangneung",
            "sokcho": "Sokcho",
            "gyeongju": "Gyeongju",
            "mokpo": "Mokpo"
          },
          "terminals": {
            "gyeongbu": "Terminal express de Séoul (Gyeongbu·Yeongdong)",
            "central": "Terminal Central City (ligne Honam)"
          },
          "terminalShort": {
            "gyeongbu": "Terminal Gyeongbu·Yeongdong",
            "central": "Central City (Honam)"
          },
          "grades": {
            "std": "Standard",
            "ex": "Excellent",
            "pr": "Premium",
            "nightEx": "Nuit Excellent",
            "nightPr": "Nuit Premium"
          },
          "fareLabel": "Tarifs",
          "firstLastLabel": "Premier / dernier",
          "durLabel": "Durée",
          "dailyLabel": "{n} par jour",
          "nightExtra": "Nuit/aube {t}",
          "slotHeading": "Départs par plage horaire",
          "slotNames": {
            "dawn": "Aube 05–08",
            "morning": "Matin 08–12",
            "afternoon": "Après-midi 12–17",
            "evening": "Soir 17–21",
            "night": "Nuit 21+"
          },
          "slotLine": "{n} bus · {gap} · départ {sample}",
          "gapMin": "environ toutes les {n} min",
          "gapRange": "environ toutes les {a}–{b} min",
          "gapOne": "{n} par jour",
          "note": "Horaires des bus express du ministère des Transports (TAGO) au 21 décembre 2026. Premier/dernier au départ de Séoul ; tarifs adulte aller simple en wons. Les départs entre 22:00 et 04:00 appliquent un supplément de nuit. Horaires et tarifs varient le week-end, les jours fériés et selon le carburant.",
          "bookTitle": "Comment réserver un bus express",
          "bookRows": [
            "KOBUS (réservation intégrée) — sur kobus.co.kr, passez la langue en haut à droite sur English, puis choisissez le départ (Seoul Gyeongbu / Seoul Honam, etc.), la destination et la date. Réservation sans compte et cartes étrangères acceptées ; un billet mobile permet de monter directement.",
            "Guichet et borne — les guichets et bornes des terminaux proposent des indications en anglais. Les guichets acceptent les cartes étrangères le jour du départ.",
            "Carte de transport — s'il reste des places, passez une carte T-money ou une carte bancaire à la montée, comme dans un bus urbain (sans choix de place ; réservez le week-end et en haute saison).",
            "Quel terminal — lignes Gyeongbu·Yeongdong (Busan, Daegu, Daejeon, Gangneung, Sokcho, Gyeongju) : terminal express de Séoul ; ligne Honam (Gwangju, Jeonju, Mokpo) : Central City. Les deux bâtiments sont reliés à la station de métro Express Bus Terminal (lignes 3·7·9) par la galerie souterraine Goto Mall.",
            "Comment y aller — métro lignes 3, 7 ou 9 jusqu'à Express Bus Terminal, puis suivez les panneaux sorties 1·8 (Gyeongbu) ou Honam (Central City). Les deux terminaux sont à 5–8 minutes à pied."
          ]
        },
        "durH": "{h} h",
        "durHM": "{h} h {m} min",
        "durMin": "{m} min",
        "stopNames": {
          "seoul": "Séoul",
          "cheonan": "Cheonan-Asan",
          "osong": "Osong",
          "daejeon": "Daejeon",
          "gimcheon": "Gimcheon-Gumi",
          "dongdaegu": "Dongdaegu",
          "gyeongju": "Gyeongju",
          "ulsan": "Ulsan",
          "busan": "Busan",
          "yongsan": "Yongsan",
          "gongju": "Gongju",
          "iksan": "Iksan",
          "jeongeup": "Jeongeup",
          "gwangju": "GwangjuSongjeong",
          "naju": "Naju",
          "mokpo": "Mokpo",
          "suseo": "Suseo"
        },
        "stationNames": {
          "seoul": "Séoul",
          "cheonan": "Cheonan-Asan",
          "osong": "Osong",
          "daejeon": "Daejeon",
          "gimcheon": "Gimcheon-Gumi",
          "dongdaegu": "Dongdaegu",
          "gyeongju": "Gyeongju",
          "ulsan": "Ulsan",
          "busan": "Busan",
          "yongsan": "Yongsan",
          "gongju": "Gongju",
          "iksan": "Iksan",
          "jeongeup": "Jeongeup",
          "gwangju": "GwangjuSongjeong",
          "naju": "Naju",
          "mokpo": "Mokpo",
          "suseo": "Suseo"
        }
      },
      "ferry": {
        "title": "Ferries — Jeju · Ulleungdo · Dokdo",
        "sub": "Ferries pour Jeju depuis Busan, Mokpo, Wando et Yeosu ; navires pour Ulleungdo depuis Pohang, Mukho, Gangneung et Hupo ; et la liaison Ulleungdo–Dokdo, avec la situation au 21 décembre 2026.",
        "verified": "Informations au 21 décembre 2026 (autorité portuaire de Busan, avis des compagnies, statut KOMSA). En hiver, la mer de l'Est est souvent agitée et annule des traversées — confirmez auprès de la compagnie avant de partir.",
        "jejuTitle": "Ferries pour Jeju",
        "busanAlertTitle": "La liaison directe Busan ↔ Jeju est actuellement suspendue",
        "busanAlert": "Avis de l'autorité portuaire de Busan (déc. 2026) : le ferry côtier Busan–Jeju est suspendu temporairement pour raisons de compagnie, sans date de reprise. Ne vous rendez pas au port de Busan avec les anciens horaires du Newsstar. Utilisez plutôt les ferries de Mokpo, Wando, Yeosu, Nokdong, Samcheonpo ou Jindo.",
        "altsTitle": "Itinéraires alternatifs vers Jeju (Mokpo · Wando · Yeosu · Nokdong · Samcheonpo · Jindo)",
        "altLink": "Site de réservation officiel",
        "altCards": {
          "mokpo": {
            "name": "Terminal international de Mokpo → port de Jeju",
            "tag": "Grand ferry à voitures · véhicules acceptés",
            "lead": "Seaworld Queen Jenuvia, Queen Jenuvia 2 et Queen Mary, au départ du terminal international de Mokpo (14 Haean-ro 148beon-gil).",
            "shipsNote": "Queen Jenuvia 01:00 (mar–sam) · Queen Jenuvia 2 08:30 (pas de traversée les 1er·3e·5e lundis) · Queen Mary 14:00",
            "backNote": "Jeju → Mokpo 13:40 · 16:45",
            "fareNote": "Économie adulte aller simple ₩35,400 (lun–ven) · ₩38,800 (sam–dim), supplément carburant en plus. Voiture dès ₩108,740 (citadine).",
            "tip": "Le plus grand ferry pour voitures des alternatives — utile en voiture. Depuis le port de Jeju, prenez bus urbain ou taxi.",
            "link": "https://www.jejudoferry.co.kr/"
          },
          "wando": {
            "name": "Port de Wando → port de Jeju",
            "tag": "Ferry rapide · environ 2 h 40",
            "lead": "Silver Cloud et Hanil Gold Stella — la traversée la plus courte vers Jeju.",
            "shipsNote": "Départs de Wando 02:30 · 09:20 · 15:00",
            "backNote": "Jeju → Wando 08:40 · 16:00 · 19:30",
            "fareNote": "Tarifs et embarquement des véhicules : voir l'écran de réservation de la compagnie.",
            "tip": "Wando est à environ 3 h de route de Busan ; bon choix pour réduire le temps en mer.",
            "link": "https://island.theksa.co.kr/"
          },
          "yeosu": {
            "name": "Port de Yeosu Expo → port de Jeju",
            "tag": "Ferry à voitures · environ 5 h 50",
            "lead": "Gold Stella, au départ du terminal de Yeosu Expo ; pas de traversée le dimanche.",
            "shipsNote": "Départ de Yeosu 01:20",
            "backNote": "Jeju → Yeosu de nuit",
            "fareNote": "Tarifs : voir l'écran de réservation de la compagnie.",
            "tip": "La gare KTX Yeosu Expo est proche du terminal.",
            "link": "https://island.theksa.co.kr/"
          },
          "nokdong": {
            "name": "Port de Nokdong (Goheung) → port de Jeju",
            "tag": "Ferry à voitures · environ 3 h 30–4 h",
            "lead": "Arion Jeju, au départ du port de Nokdong chaque matin.",
            "shipsNote": "Départ de Nokdong 09:00",
            "backNote": "Jeju → Nokdong l'après-midi",
            "fareNote": "Cabine 3e classe partagée, adulte ₩33,200 (oct. 2026).",
            "tip": "Une option intéressante si vous comparez pour venir avec une voiture.",
            "link": "https://island.theksa.co.kr/"
          },
          "samcheonpo": {
            "name": "Port de Samcheonpo (Sacheon) → port de Jeju",
            "tag": "Ferry de nuit à voitures · environ 6 h 30 · port de Jeju le plus proche de Busan",
            "lead": "Ocean Vista Jeju quitte Samcheonpo à 23:30 et arrive à Jeju à 06:00. Circule du dimanche au vendredi (pas le samedi).",
            "shipsNote": "Samcheonpo 23:30 → Jeju 06:00",
            "backNote": "Jeju → Samcheonpo 14:30",
            "fareNote": "Économie adulte ₩48,000 (frais de terminal et supplément carburant en plus). Citadine dès ₩130,000.",
            "tip": "À environ 2 h de route de Busan : le trajet global le plus léger si vous voyagez en voiture.",
            "link": "https://island.theksa.co.kr/"
          },
          "jindo": {
            "name": "Port de Jindo → port de Jeju",
            "tag": "Navire rapide · environ 1 h 30–2 h · service bientôt terminé",
            "lead": "Santa Monica (Seaworld) — la traversée la plus courte, mais Seaworld a annoncé la fin du service le 31 décembre 2026.",
            "shipsNote": "Départs de Jindo 08:00 · 13:30",
            "backNote": "Jeju → Jindo 15:00",
            "fareNote": "Tarifs : voir l'écran de réservation de la compagnie.",
            "tip": "Ne prévoyez pas de départ de Jindo après le 31 décembre 2026 ; vérifiez Mokpo ou Wando.",
            "link": "https://island.theksa.co.kr/"
          }
        },
        "ulleungTitle": "Ferries Ulleungdo · Dokdo",
        "ulleungAlertTitle": "Au 21 décembre 2026 — les deux grands navires de Pohang sont à l'arrêt",
        "ulleungAlert": "Le New Sea Dao Pearl s'est endommagé en heurtant le quai de Pohang Yeongilman le 14 décembre et est en réparation (reprise visée le 31 décembre) ; l'El Dorado Express est en maintenance depuis le 9 décembre. Le Dokdo Dream, mis en remplacement, n'a navigué qu'une fois le 16 décembre, s'est arrêté le 17 pour forte mer et doit reprendre le 22 décembre (complet le 22). Les lignes de Mukho, Gangneung et Hupo ne circulent pas non plus (ci-dessous). Confirmez auprès de la compagnie ou de KSA avant de partir.",
        "portsTitle": "Ports de départ pour Ulleungdo (hiver)",
        "portStatus": {
          "winter-reverse": "En service (horaires d'hiver)",
          "repair": "Suspendu pour réparation (reprise visée le 31 déc.)",
          "winter-off": "Arrêt hivernal (reprise au printemps)",
          "stopped": "Suspendu (reprise non fixée)",
          "closed": "Service terminé (licence fermée)"
        },
        "ports": {
          "pohang-daejeo": {
            "name": "Vieux port de Pohang · terminal de Pohang → Ulleung Dodong (Sadong selon les jours)",
            "tag": "Daejeo Ferry El Dorado Express · navire rapide · sans voitures",
            "lead": "Catamaran de 3 158 t (970 passagers), environ 2 h 50 aller. En hiver (1er déc.–3 janv.) il circule en sens inverse : Ulleung 09:00 → Pohang 11:50, Pohang 13:30 → Ulleung 16:20.",
            "fare": "Économie ₩81,000 (supplément carburant ₩14,300 en plus) · Business ₩121,500 · First ₩171,500. Réduction hiver de 70 % pour les visiteurs dormant au moins une nuit (étrangers inclus) jusqu'au 28 février 2027 — réservation par téléphone 1899-8114.",
            "phone": "Daejeo Ferry 1899-8114",
            "link": "https://daezer.com/main/main.html"
          },
          "pohang-cruise": {
            "name": "Port de Pohang Yeongilman → port d'Ulleung Sadong",
            "tag": "Ulleung Cruise New Sea Dao Pearl · ferry de 19 988 t · voitures acceptées",
            "lead": "1 170 passagers. Départ à 23:00, arrivée à Sadong vers 06:00 le lendemain. Retour : Sadong 12:00 → Pohang 18:30. Traversée de nuit : on dort en cabine et on se réveille à Ulleungdo.",
            "fare": "Cabine 6 places (In) ₩81,500 (supplément carburant ₩14,400 en plus) · 6 places (Sea) ₩87,500 · 4 places (In) ₩108,500 · 4 places (Sea) ₩119,500.",
            "phone": "Ulleung Cruise 1533-3370",
            "link": "https://www.ulcruise.co.kr/"
          },
          "mukho": {
            "name": "Port de Mukho (Donghae) → port d'Ulleung Dodong",
            "tag": "Seaspovill Sea Star 1 · navire rapide · sans voitures",
            "lead": "442 passagers, environ 2 h 40 aller. La ligne s'arrête chaque hiver (novembre à fin mars) et reprend au printemps ; la date de reprise 2026–27 n'est pas encore annoncée.",
            "fare": "En service : adulte aller ₩65,500 (frais de terminal inclus, supplément carburant en plus).",
            "phone": "Seaspovill 1577-8665",
            "link": "https://seaspovill.co.kr/"
          },
          "gangneung": {
            "name": "Port de Gangneung → port d'Ulleung Jeodong",
            "tag": "Seaspovill Sea Star 5 · navire rapide · suspendu",
            "lead": "Environ 3 h aller. Service arrêté en novembre 2025 à cause du permis d'usage du port ; le tribunal a annulé l'arrêté de Gangneung le 25 novembre 2026, mais aucune date de reprise n'est donnée.",
            "fare": "À la reprise : adulte standard ₩66,500.",
            "phone": "Seaspovill 1577-8665",
            "link": "https://seaspovill.co.kr/"
          },
          "hupo": {
            "name": "Port de Hupo (Uljin) → port d'Ulleung Sadong",
            "tag": "H Coastal Ferry Ulleung Sunflower Cruise · service terminé",
            "lead": "Arrêté en septembre 2025 ; la licence de transport maritime de passagers a été fermée en février 2026. Aucun ferry régulier ne circule aujourd'hui.",
            "fare": "—",
            "phone": "—",
            "link": "https://island.theksa.co.kr/"
          }
        },
        "portLabels": {
          "dep": "Départ",
          "back": "Retour",
          "dur": "Durée",
          "fare": "Tarif",
          "phone": "Réservation",
          "status": "Situation"
        },
        "dokdoTitle": "Ferry Ulleungdo ↔ Dokdo",
        "dokdo": {
          "name": "Dokdo Cruise (départ de Sadong)",
          "tag": "Ulleung Cruise Queen Star 2 · aller-retour environ 4 h · 30 min à Dokdo",
          "lead": "Dokdo n'est accessible que via Ulleungdo, par un navire aller-retour de la journée au départ de Sadong, Jeodong ou Dodong. Le Dokdo Cruise d'Ulleung Cruise (Queen Star 2, 444 passagers) quitte Sadong à 06:40 (1er) et 14:45 (2e) — horaires modifiés selon la saison et la flotte ; en décembre 2026, départ à 08:00.",
          "season": "Saison : généralement du 15 mars au 15 novembre environ (chaque compagnie décide). En décembre 2026, le Dokdo Cruise de Sadong circule ; Sunrise (Jeodong) et Seaspovill (Dodong) naviguent selon leur calendrier saisonnier.",
          "fare": "Adulte ₩63,500 (frais de terminal inclus, supplément carburant en plus) · Enfant ₩31,750 · Senior ₩51,100",
          "conditionsTitle": "Conditions de débarquement et remarques",
          "conditions": [
            "Aucun permis spécial : en achetant le billet, la compagnie déclare votre débarquement. 470 personnes maximum à la fois.",
            "Les visiteurs ne peuvent parcourir que le quai de Dongdo (20–30 minutes) ; Seodo et l'escalier du phare sont interdits.",
            "Par forte mer, le navire peut ne pas accoster et la sortie devient une croisière autour de l'île, sans débarquement.",
            "Une pièce d'identité physique — le passeport pour les étrangers — est obligatoire pour monter. Pas de pièce, pas d'embarquement. Animaux interdits.",
            "Si vous avez le mal de mer, prenez un médicament et choisissez la sortie du matin, quand la mer est plus calme.",
            "Réservez le matin de votre premier jour à Ulleungdo pour garder une seconde chance si le navire ne peut pas accoster.",
            "Les étrangers réservent avec le nom en lettres latines, la date de naissance et le numéro de passeport exactement comme sur le passeport. KSA ferry (island.theksa.co.kr) est surtout en coréen — appelez la compagnie (1533-3370) ou utilisez une réservation combinée avec le KTX."
          ],
          "phone": "Ulleung Cruise 1533-3370",
          "link": "https://www.ulcruise.co.kr/www/ulleungdo/tourism/dokdo"
        },
        "bookTitle": "Réservation des ferries et remarques",
        "bookLinks": {
          "ksa": "KSA ferry (ancien « Gasigo Sip-eun Seom »)",
          "jejudoferry": "Ferries de Jeju (Mokpo · Jindo)",
          "seaferry": "Seaworld High-speed Ferry",
          "ulcruise": "Ulleung Cruise",
          "daejeo": "Daejeo Ferry",
          "seaspovill": "Seaspovill",
          "busanport": "Infos de traversée — autorité portuaire de Busan",
          "komsa": "Statut des traversées en direct — KOMSA"
        },
        "bookRows": [
          "KSA ferry — island.theksa.co.kr (ancien « Gasigo Sip-eun Seom » ; l'ancienne adresse island.haewoon.co.kr redirige ici) ou l'appli KSA Passenger Ferry Booking. Plus de 100 lignes d'îles s'y cherchent et se réservent. La réservation sans compte demande une vérification par téléphone et la version anglaise peut être incomplète : utilisez aussi le téléphone de la compagnie ou le guichet du terminal.",
          "Jeju (Mokpo·Wando·Jindo) — réservez auprès de Seaworld High-speed Ferry (seaferry.co.kr ; ferries de Jeju sur jejudoferry.co.kr). Lignes Wando·Yeosu·Nokdong·Samcheonpo : KSA ou la compagnie.",
          "Ulleungdo·Dokdo — sites, téléphone ou guichets de Daejeo Ferry (daezer.com), Ulleung Cruise (ulcruise.co.kr) et Seaspovill (seaspovill.co.kr). Des réservations combinées avec le KTX existent depuis la gare de Pohang.",
          "Emportez une pièce d'identité physique (passeport pour les étrangers) avec votre billet. Arrivez au terminal 30 à 60 minutes avant le départ pour retirer le billet.",
          "La côte est (Ulleungdo·Dokdo) annule souvent pour météo en hiver. Vérifiez la veille et le matin auprès de la compagnie et sur komsa.or.kr, et ne collez pas d'étape juste après votre jour de retour.",
          "Pour venir en voiture à Jeju, réservez l'embarquement du véhicule séparément du billet passager. Les heures limites varient selon le navire : arrivez 1 à 1 h 30 avant le départ."
        ]
      },
      "search": {
        "button": "Rechercher",
        "title": "Rechercher sur tout le site",
        "placeholder": "Aéroports, sites, gares, bus, ferries (ex. Hongdae, gare de Busan, Gyeongbokgung)",
        "hint": "Trouvez en un seul endroit les aéroports, les quartiers et sites de Séoul, les stations de métro, les gares et lignes KTX, les bus express, les ferries et la check-list d'arrivée.",
        "results": "{n} résultats",
        "noResults": "Aucun résultat pour « {q} ». Essayez un autre mot-clé.",
        "prompt": "Tapez un mot-clé pour afficher les résultats.",
        "close": "Fermer",
        "openAria": "Ouvrir la recherche du site",
        "types": {
          "airport": "Aéroport",
          "section": "Guide",
          "hub": "Quartier · site de Séoul",
          "subway": "Station de métro",
          "rail": "Train",
          "bus": "Bus express",
          "ferry": "Ferry",
          "jeju": "Jeju",
          "checklist": "Check-list",
          "place": "Plan du terminal",
          "transit": "Carte de transport",
          "essential": "Essentiels",
          "gmp": "Aéroport de Gimpo"
        }
      },
      "sisters": {
        "kicker": "Série K-Trip",
        "aria": "Guides de la série K-Trip",
        "title": "Série K-Trip",
        "sub": "Les autres guides de la famille K-Trip — chacun s'ouvre dans un nouvel onglet.",
        "newWin": "S'ouvre dans un nouvel onglet",
        "visit": "Ouvrir",
        "items": {
          "kculture": {
            "emoji": "🎬",
            "no": "K-Culture",
            "name": "K-POP & K-Drama : guide des lieux cultes",
            "short": "K-POP & K-Drama",
            "desc": "16 lieux cultes pour les fans de K-POP et de K-drama — agences, chaînes de télévision et décors de tournage, avec adresse réelle, station la plus proche, horaires et itinéraire sur carte.",
            "cta": "Voir le guide K-culture"
          },
          "camping": {
            "emoji": "🏕️",
            "no": "Plein air",
            "name": "Carte camping, van life et pêche en Corée",
            "short": "Camping & Pêche",
            "desc": "45 spots de camping, de van life, de bivouac, de pêche et de lever de soleil, classés par région avec de vraies photos — guide en coréen pour les voyages en Corée.",
            "cta": "Voir la carte camping"
          }
        }
      },
      "maintabs": {
        "aria": "Sections du guide",
        "items": {
          "arrival": {
            "emoji": "✈️",
            "label": "Arrivée à l'aéroport",
            "sub": "Vidéo · check-list · plans"
          },
          "seoul": {
            "emoji": "🏙️",
            "label": "Séoul · Jeju",
            "sub": "Lieux · quartiers · y aller"
          },
          "transit": {
            "emoji": "🚄",
            "label": "KTX · Bus · Ferries",
            "sub": "Trains · cars · bateaux"
          },
          "metro": {
            "emoji": "🚇",
            "label": "Métro & astuces",
            "sub": "Plan · cartes · essentiels"
          },
          "sister": {
            "emoji": "🌐",
            "label": "Série K",
            "sub": "Autres guides K"
          }
        },
        "emptyTitle": "Cette rubrique n'est pas encore disponible pour l'aéroport de Gimpo",
        "emptyBody": "Retrouvez-la dans le guide complet d'Incheon (ICN).",
        "emptyCta": "Ouvrir le guide d'Incheon"
      },
      "flow": {
        "badge": "Guide 3D",
        "airport": {
          "title": "De l'avion au train en 4 étapes",
          "intro": "Du hall d'arrivée à l'Airport Railroad et aux bus — quatre étapes simples.",
          "alt": "Schéma 3D de l'aéroport — hall d'arrivée 1F, change, carte SIM, supérette, toilettes, escalator, gare AREX et arrêt de bus au B1",
          "steps": [
            {
              "t": "Sortez dans le hall d'arrivée (1F)",
              "d": "Après l'immigration et la livraison des bagages, vous êtes dans le hall d'arrivée (Arrival Gate 1F)."
            },
            {
              "t": "Change, SIM, supérette, toilettes",
              "d": "Le long du hall : bureau de change, comptoir SIM, supérette et toilettes, côte à côte."
            },
            {
              "t": "Prenez l'escalator jusqu'au B1",
              "d": "L'escalator central mène au niveau du train et des bus. Achetez billets et cartes de transport aux distributeurs du B1."
            },
            {
              "t": "Airport Railroad (AREX) ou bus",
              "d": "Passez les portiques pour le train AREX, ou sortez à l'arrêt de bus pour les navettes et les bus urbains."
            }
          ],
          "note": "Même parcours à Gimpo : depuis le hall 1F, l'escalator descend vers les lignes 5, 9 et la gare AREX de Gimpo."
        },
        "seoul": {
          "title": "Gare de Séoul en 3D — hall 2F → KTX 1F → métro B1",
          "alt": "Schéma 3D de la gare de Séoul — hall 2F avec guichets, supérette et toilettes, quais KTX 1F, métro lignes 1 et 4 et AREX au B1",
          "steps": [
            {
              "t": "Commencez par le hall du 2F",
              "d": "En arrivant à la gare de Séoul, repérez le grand hall du 2e étage (Main Concourse 2F)."
            },
            {
              "t": "Billets, supérette, toilettes au 2F",
              "d": "Achetez votre billet KTX au guichet, passez à la supérette ou aux toilettes, puis prenez l'escalator."
            },
            {
              "t": "Descendez aux quais KTX du 1F",
              "d": "Au 1er étage, vérifiez le train et le numéro de voiture sur le quai, puis montez."
            },
            {
              "t": "Pour changer, descendez au B1 (lignes 1·4, AREX)",
              "d": "Prenez l'escalator jusqu'au niveau métro du B1, passez les portiques et prenez la ligne 1, la ligne 4 ou l'Airport Railroad (AREX)."
            }
          ],
          "note": "Les escalators relient directement les niveaux 2F, 1F et B1."
        },
        "busan": {
          "title": "Gare de Busan en 3D — quai KTX → hall 2F → métro ligne 1 et bus",
          "alt": "Schéma 3D de la gare de Busan — quai KTX, hall 2F avec guichets, supérette et toilettes, métro ligne 1 et arrêt de bus au 1F",
          "steps": [
            {
              "t": "Descendez du KTX sur le quai",
              "d": "En sortant du KTX à la gare de Busan, l'escalator est juste devant vous."
            },
            {
              "t": "Montez au hall du 2F par l'escalator",
              "d": "Au 2e étage (Main Hall 2F) : guichets, supérette, toilettes et sièges d'attente."
            },
            {
              "t": "Faites vos courses au 2F, puis redescendez",
              "d": "Échange de billets, supérette ou toilettes, puis reprenez l'escalator pour le 1er étage."
            },
            {
              "t": "1F : métro ligne 1 ou bus urbains",
              "d": "Suivez les panneaux de la ligne 1 du métro, ou sortez à l'arrêt de bus (City Bus Stop) devant la gare."
            }
          ],
          "note": "À Busan, les quais KTX sont au 1F et le hall au 2F — l'inverse de la gare de Séoul."
        }
      },
      "totop": "Haut de page",
      "series": {
        "aria": "Guides de la série K-Trip",
        "kicker": "Série K-Trip",
        "home": {
          "emoji": "✈️",
          "name": "Aéroport & Transport"
        }
      }
    }
  },
  "videos": {
    "nations": [
      {
        "code": "en",
        "flag": "🇺🇸",
        "name": "English",
        "ready": true
      },
      {
        "code": "ja",
        "flag": "🇯🇵",
        "name": "日本語",
        "ready": true
      },
      {
        "code": "zh",
        "flag": "🇨🇳",
        "name": "中文",
        "ready": true
      },
      {
        "code": "ko",
        "flag": "🇰🇷",
        "name": "한국어",
        "ready": true
      },
      {
        "code": "fr",
        "flag": "🇫🇷",
        "name": "Français",
        "ready": true
      },
      {
        "code": "de",
        "flag": "🇩🇪",
        "name": "Deutsch",
        "ready": false
      },
      {
        "code": "it",
        "flag": "🇮🇹",
        "name": "Italiano",
        "ready": false
      },
      {
        "code": "ru",
        "flag": "🇷🇺",
        "name": "Русский",
        "ready": false
      }
    ],
    "items": [
      {
        "id": "icn-en",
        "lang": "en",
        "airport": "icn",
        "audio": "assets/icn-en-narration.m4a",
        "cover": "assets/icn-en-01.jpg",
        "slides": [
          "assets/icn-en-01.jpg",
          "assets/icn-en-02.jpg",
          "assets/icn-en-03.jpg",
          "assets/icn-en-04.jpg",
          "assets/icn-en-05.jpg",
          "assets/icn-en-06.jpg",
          "assets/icn-en-07.jpg",
          "assets/icn-en-08.jpg",
          "assets/icn-en-09.jpg",
          "assets/icn-en-10.jpg"
        ],
        "duration": "0:58",
        "total": 58.35,
        "starts": [
          0,
          4.28,
          9.19,
          16.77,
          21.88,
          27.9,
          33.64,
          39.08,
          45.17,
          52.05
        ]
      },
      {
        "id": "icn-ja",
        "lang": "ja",
        "airport": "icn",
        "audio": "assets/icn-ja-narration.m4a",
        "cover": "assets/icn-ja-01.jpg",
        "slides": [
          "assets/icn-ja-01.jpg",
          "assets/icn-ja-02.jpg",
          "assets/icn-ja-03.jpg",
          "assets/icn-ja-04.jpg",
          "assets/icn-ja-05.jpg",
          "assets/icn-ja-06.jpg",
          "assets/icn-ja-07.jpg",
          "assets/icn-ja-08.jpg",
          "assets/icn-ja-09.jpg",
          "assets/icn-ja-10.jpg"
        ],
        "duration": "0:56",
        "total": 55.62,
        "starts": [
          0,
          5.22,
          9.75,
          15.3,
          22.13,
          25.75,
          30.47,
          36.3,
          41.38,
          48.96
        ]
      }
    ]
  },
  "hubs": {
    "order": [
      "myeongdong",
      "itaewon",
      "jongno",
      "seoul",
      "suseo",
      "gyeongbokgung",
      "b63",
      "seoulsky",
      "lotteworld",
      "namsan",
      "hangang"
    ],
    "groups": [
      {
        "key": "districts",
        "ids": [
          "myeongdong",
          "itaewon",
          "jongno",
          "seoul",
          "suseo"
        ]
      },
      {
        "key": "attractions",
        "ids": [
          "gyeongbokgung",
          "b63",
          "seoulsky",
          "lotteworld",
          "namsan",
          "hangang"
        ]
      }
    ],
    "explore": {
      "myeongdong": {
        "maps": "Myeongdong Shopping Street, Seoul",
        "youtube": "Myeongdong Seoul walking tour",
        "tag": "myeongdong"
      },
      "itaewon": {
        "maps": "Itaewon, Seoul",
        "youtube": "Itaewon Seoul walking tour",
        "tag": "itaewon"
      },
      "jongno": {
        "maps": "Jongno, Seoul",
        "youtube": "Jongno Seoul walking",
        "tag": "jongno"
      },
      "seoul": {
        "maps": "Seoul Station",
        "youtube": "Seoul Station AREX guide",
        "tag": "seoulstation"
      },
      "suseo": {
        "maps": "Suseo Station, Seoul",
        "youtube": "Suseo Station Seoul",
        "tag": "suseo"
      },
      "gyeongbokgung": {
        "maps": "Gyeongbokgung Palace, Seoul",
        "youtube": "Gyeongbokgung Royal Guard Changing Ceremony",
        "tag": "gyeongbokgung"
      },
      "b63": {
        "maps": "63 Building, Seoul",
        "youtube": "63 SkyPicnic Seoul",
        "tag": "63building"
      },
      "seoulsky": {
        "maps": "Seoul Sky, Lotte World Tower",
        "youtube": "Seoul Sky Lotte World Tower night view",
        "tag": "seoulsky"
      },
      "lotteworld": {
        "maps": "Lotte World Adventure, Seoul",
        "youtube": "Lotte World Adventure Seoul",
        "tag": "lotteworld"
      },
      "namsan": {
        "maps": "N Seoul Tower",
        "youtube": "N Seoul Tower Namsan night view",
        "tag": "namsantower"
      },
      "hangang": {
        "maps": "Banpo Hangang Park, Seoul",
        "youtube": "Hangang Park Seoul picnic ramen chicken Banpo rainbow fountain",
        "tag": "hangangpark"
      }
    },
    "photos": {
      "myeongdong": [
        {
          "src": "assets/photos/myeongdong-1.jpg",
          "credit": {
            "slot": "myeongdong-1",
            "author": "lumoplank",
            "license": "CC0",
            "url": "https://commons.wikimedia.org/wiki/File:Myeongdong,_Seoul_-_Myeongdong3165.jpg",
            "source": "Wikimedia Commons"
          }
        },
        {
          "src": "assets/photos/myeongdong-2.jpg",
          "credit": {
            "slot": "myeongdong-2",
            "author": "Sgroey",
            "license": "CC BY-SA 4.0",
            "url": "https://commons.wikimedia.org/wiki/File:Myeongdong_night_market_seoul_4.jpg",
            "source": "Wikimedia Commons"
          }
        }
      ],
      "itaewon": [
        {
          "src": "assets/photos/itaewon-1.jpg",
          "credit": {
            "slot": "itaewon-1",
            "author": "Aatu Dorochenko",
            "license": "CC BY-SA 4.0",
            "url": "https://commons.wikimedia.org/wiki/File:Itaewon_summer.jpg",
            "source": "Wikimedia Commons"
          }
        },
        {
          "src": "assets/photos/itaewon-2.jpg",
          "credit": {
            "slot": "itaewon-2",
            "author": "서울연구원",
            "license": "CC BY 4.0",
            "url": "https://commons.wikimedia.org/wiki/File:Itaewon-ro_in_2019.jpg",
            "source": "Wikimedia Commons"
          }
        }
      ],
      "jongno": [
        {
          "src": "assets/photos/jongno-1.jpg",
          "credit": {
            "slot": "jongno-1",
            "author": "Basile Morin",
            "license": "CC BY-SA 4.0",
            "url": "https://commons.wikimedia.org/wiki/File:Bukchon-ro_11-gil_street_with_hanok_houses_at_blue_hour_in_Bukchon_Hanok_Village_Seoul.jpg",
            "source": "Wikimedia Commons"
          }
        },
        {
          "src": "assets/photos/jongno-2.jpg",
          "credit": {
            "slot": "jongno-2",
            "author": "S h y numis",
            "license": "CC BY-SA 4.0",
            "url": "https://commons.wikimedia.org/wiki/File:Ikseon-dong_%EC%9D%B5%EC%84%A0%EB%8F%99_October_1_2020_3.jpg",
            "source": "Wikimedia Commons"
          }
        }
      ],
      "seoul": [
        {
          "src": "assets/photos/seoul-1.jpg",
          "credit": {
            "slot": "seoul-1",
            "author": "Sean Young (@assanges)",
            "license": "CC BY 4.0",
            "url": "https://commons.wikimedia.org/wiki/File:Seoul_Station_Square_20240219_02.jpg",
            "source": "Wikimedia Commons"
          }
        }
      ],
      "suseo": [
        {
          "src": "assets/photos/suseo-1.jpg",
          "credit": {
            "slot": "suseo-1",
            "author": "Minseong Kim",
            "license": "CC BY-SA 4.0",
            "url": "https://commons.wikimedia.org/wiki/File:Suseo_SRT_station.jpg",
            "source": "Wikimedia Commons"
          }
        }
      ],
      "gyeongbokgung": [
        {
          "src": "assets/photos/gyeongbokgung-1.jpg",
          "credit": {
            "slot": "gyeongbokgung-1",
            "author": "Basile Morin",
            "license": "CC BY-SA 4.0",
            "url": "https://commons.wikimedia.org/wiki/File:Front_view_of_the_Imperial_Throne_Hall_Geunjeongjeon_at_Gyeongbokgung_Palace_with_blue_sky_in_Seoul.jpg",
            "source": "Wikimedia Commons"
          }
        },
        {
          "src": "assets/photos/gyeongbokgung-2.jpg",
          "credit": {
            "slot": "gyeongbokgung-2",
            "author": "Ethan Doyle White",
            "license": "CC BY-SA 4.0",
            "url": "https://commons.wikimedia.org/wiki/File:Gyeongbokgung_Palace_Changing_of_the_Guard_Ceremony_2019_(4).jpg",
            "source": "Wikimedia Commons"
          }
        }
      ],
      "b63": [
        {
          "src": "assets/photos/b63-1.jpg",
          "credit": {
            "slot": "b63-1",
            "author": "Sebastian Hoering",
            "license": "CC BY-SA 4.0",
            "url": "https://commons.wikimedia.org/wiki/File:63_Building.jpg",
            "source": "Wikimedia Commons"
          }
        },
        {
          "src": "assets/photos/b63-2.jpg",
          "credit": {
            "slot": "b63-2",
            "author": "Patrick Park",
            "license": "CC BY 2.0",
            "url": "https://commons.wikimedia.org/wiki/File:63_Building_and_Yeouido_Han_River_Park_at_Night.jpg",
            "source": "Wikimedia Commons"
          }
        }
      ],
      "seoulsky": [
        {
          "src": "assets/photos/seoulsky-1.jpg",
          "credit": {
            "slot": "seoulsky-1",
            "author": "dlducks123",
            "license": "CC0",
            "url": "https://commons.wikimedia.org/wiki/File:Purple_sky_of_Seoul_and_Lotte_World_Tower.jpg",
            "source": "Wikimedia Commons"
          }
        },
        {
          "src": "assets/photos/seoulsky-2.jpg",
          "credit": {
            "slot": "seoulsky-2",
            "author": "Tristan Surtel",
            "license": "CC BY-SA 4.0",
            "url": "https://commons.wikimedia.org/wiki/File:Southward_view_from_Lotte_World_Tower.jpg",
            "source": "Wikimedia Commons"
          }
        }
      ],
      "lotteworld": [
        {
          "src": "assets/photos/lotteworld-1.jpg",
          "credit": {
            "slot": "lotteworld-1",
            "author": "InSapphoWeTrust from Los Angeles, California, USA",
            "license": "CC BY-SA 2.0",
            "url": "https://commons.wikimedia.org/wiki/File:Lotte_World_Adventure_(5587583207).jpg",
            "source": "Wikimedia Commons"
          }
        },
        {
          "src": "assets/photos/lotteworld-2.jpg",
          "credit": {
            "slot": "lotteworld-2",
            "author": "한기애",
            "license": "CC BY 4.0",
            "url": "https://commons.wikimedia.org/wiki/File:Lotte_World_Scenery.jpg",
            "source": "Wikimedia Commons"
          }
        }
      ],
      "namsan": [
        {
          "src": "assets/photos/namsan-1.jpg",
          "credit": {
            "slot": "namsan-1",
            "author": "Rtflakfizer",
            "license": "CC BY-SA 4.0",
            "url": "https://commons.wikimedia.org/wiki/File:Namsan_Tower_sunset,_Seoul.jpg",
            "source": "Wikimedia Commons"
          }
        },
        {
          "src": "assets/photos/namsan-2.jpg",
          "credit": {
            "slot": "namsan-2",
            "author": "Jean &amp; Nathalie",
            "license": "CC BY 2.0",
            "url": "https://commons.wikimedia.org/wiki/File:Seoul_-_Namsan_Cable_Car.jpg",
            "source": "Wikimedia Commons"
          }
        }
      ],
      "hangang": [
        {
          "src": "assets/photos/hangang-1.jpg",
          "credit": {
            "slot": "hangang-1",
            "author": "kallerna",
            "license": "CC BY-SA 4.0",
            "url": "https://commons.wikimedia.org/wiki/File:Yeouido_Hangang_Park_from_Mapo_Bridge_1.jpg",
            "source": "Wikimedia Commons"
          }
        },
        {
          "src": "assets/photos/hangang-2.jpg",
          "credit": {
            "slot": "hangang-2",
            "author": "Cookinu",
            "license": "CC BY-SA 4.0",
            "url": "https://commons.wikimedia.org/wiki/File:Banpo_Moonlight_Rainbow_Fountain.jpg",
            "source": "Wikimedia Commons"
          }
        }
      ]
    }
  },
  "subway": {
    "lines": [
      {
        "id": "arex",
        "badge": "AREX",
        "color": "#0090D2",
        "stations": [
          {
            "s": "t2"
          },
          {
            "s": "t1"
          },
          {
            "s": "gimpo",
            "x": [
              "5",
              "9"
            ]
          },
          {
            "s": "hongik",
            "x": [
              "2"
            ]
          },
          {
            "s": "gongdeok",
            "x": [
              "5",
              "6"
            ]
          },
          {
            "s": "seoul",
            "x": [
              "1",
              "4",
              "KTX"
            ]
          }
        ]
      },
      {
        "id": "1",
        "badge": "1",
        "color": "#0052A4",
        "stations": [
          {
            "s": "seoul",
            "x": [
              "AREX",
              "4",
              "KTX"
            ]
          },
          {
            "s": "jonggak"
          },
          {
            "s": "jongno3",
            "x": [
              "3",
              "5"
            ]
          }
        ]
      },
      {
        "id": "2",
        "badge": "2",
        "color": "#00A84D",
        "stations": [
          {
            "s": "hongik",
            "x": [
              "AREX"
            ]
          },
          {
            "s": "dghcp",
            "x": [
              "4",
              "5"
            ]
          },
          {
            "s": "jamsil",
            "x": [
              "8"
            ],
            "hint": "jamsil"
          }
        ]
      },
      {
        "id": "3",
        "badge": "3",
        "color": "#EF7C1C",
        "stations": [
          {
            "s": "gyeongbokgung"
          },
          {
            "s": "jongno3",
            "x": [
              "1",
              "5"
            ]
          },
          {
            "s": "chungmuro",
            "x": [
              "4"
            ],
            "hint": "chungmuro"
          },
          {
            "s": "express",
            "x": [
              "7",
              "9"
            ],
            "hint": "express"
          },
          {
            "s": "suseo",
            "x": [
              "suin"
            ],
            "hint": "suseo"
          }
        ]
      },
      {
        "id": "4",
        "badge": "4",
        "color": "#00A5DE",
        "stations": [
          {
            "s": "seoul",
            "x": [
              "AREX",
              "1",
              "KTX"
            ]
          },
          {
            "s": "myeongdong",
            "hint": "myeongdong"
          },
          {
            "s": "chungmuro",
            "x": [
              "3"
            ],
            "hint": "chungmuro"
          },
          {
            "s": "dghcp",
            "x": [
              "2",
              "5"
            ]
          }
        ]
      },
      {
        "id": "5",
        "badge": "5",
        "color": "#996CAC",
        "stations": [
          {
            "s": "gimpo",
            "x": [
              "AREX",
              "9"
            ]
          },
          {
            "s": "yeouido",
            "x": [
              "9"
            ],
            "hint": "yeouido"
          },
          {
            "s": "yeouinaru",
            "hint": "yeouinaru"
          },
          {
            "s": "gongdeok",
            "x": [
              "AREX",
              "6"
            ]
          },
          {
            "s": "gwanghwamun"
          },
          {
            "s": "jongno3",
            "x": [
              "1",
              "3"
            ]
          }
        ]
      },
      {
        "id": "6",
        "badge": "6",
        "color": "#CD7C2F",
        "stations": [
          {
            "s": "gongdeok",
            "x": [
              "AREX",
              "5"
            ]
          },
          {
            "s": "itaewon"
          }
        ]
      },
      {
        "id": "9",
        "badge": "9",
        "color": "#B89B5E",
        "stations": [
          {
            "s": "gimpo",
            "x": [
              "AREX",
              "5"
            ]
          },
          {
            "s": "yeouido",
            "x": [
              "5"
            ],
            "hint": "yeouido"
          },
          {
            "s": "express",
            "x": [
              "3",
              "7"
            ],
            "hint": "express"
          }
        ]
      }
    ],
    "badgeColors": {
      "AREX": "#0090D2",
      "1": "#0052A4",
      "2": "#00A84D",
      "3": "#EF7C1C",
      "4": "#00A5DE",
      "5": "#996CAC",
      "6": "#CD7C2F",
      "7": "#747F00",
      "8": "#E6186C",
      "9": "#B89B5E",
      "suin": "#F5A200",
      "KTX": "#2B3A55",
      "SRT": "#2B3A55"
    },
    "lightBadges": [
      "9",
      "suin"
    ]
  },
  "affiliate": {
    "esim": {
      "ko": "https://www.klook.com/ko/activity/104972-xplori-4g-5g-esim-korea/?aid=149129&aff_adid=1685026",
      "en": "https://www.klook.com/en-US/activity/104972-xplori-4g-5g-esim-korea/?aid=149129",
      "ja": "https://www.klook.com/ja/activity/104972/?aid=149129",
      "zh": "https://www.klook.com/zh-CN/activity/104972/?aid=149129",
      "fr": "https://www.klook.com/fr/activity/104972-xplori-4g-5g-esim-korea/?aid=149129"
    },
    "arex": {
      "ko": "https://www.klook.com/ko/activity/1163-airport-to-seoul-city-center-arex-train-incheon/?aid=149129&aff_adid=1685025",
      "en": "https://www.klook.com/en-US/activity/1163-airport-to-seoul-city-center-arex-train-incheon/?aid=149129",
      "ja": "https://www.klook.com/ja/activity/1163-airport-to-seoul-city-center-arex-train-incheon/?aid=149129",
      "zh": "https://www.klook.com/zh-CN/activity/1163/?aid=149129",
      "fr": "https://www.klook.com/fr/activity/1163-airport-to-seoul-city-center-arex-train-incheon/?aid=149129"
    },
    "lotteworld": {
      "ko": "https://www.klook.com/ko/activity/45338-lotte-world-ticket-seoul/?aid=149129&aff_adid=1685033",
      "en": "https://www.klook.com/en-US/activity/251-lotte-world-seoul/?aid=149129",
      "ja": "https://www.klook.com/ja/activity/251-lotte-world-seoul/?aid=149129",
      "zh": "https://www.klook.com/zh-CN/activity/251-lotte-world-seoul/?aid=149129",
      "fr": "https://www.klook.com/fr/activity/251-lotte-world-seoul/?aid=149129"
    },
    "seoulsky": {
      "ko": "https://www.klook.com/en-US/activity/17678-lotte-world-sky-admission/?aid=149129&aff_adid=1685034",
      "en": "https://www.klook.com/en-US/activity/17678-lotte-world-sky-admission/?aid=149129",
      "ja": "https://www.klook.com/ja/activity/17678-lotte-world-sky-admission/?aid=149129",
      "zh": "https://www.klook.com/zh-CN/activity/17678-lotte-world-sky-admission/?aid=149129",
      "fr": "https://www.klook.com/fr/activity/17678-lotte-world-sky-admission/?aid=149129"
    },
    "korailpass": {
      "ko": "https://www.klook.com/ko/activity/2847-korea-rail-pass-seoul/?aid=149129",
      "en": "https://www.klook.com/en-US/activity/2847-korea-rail-pass-seoul/?aid=149129",
      "ja": "https://www.klook.com/ja/activity/2847-korea-rail-pass-seoul/?aid=149129",
      "zh": "https://www.klook.com/zh-CN/activity/2847-korea-rail-pass-seoul/?aid=149129",
      "fr": "https://www.klook.com/fr/activity/2847-korea-rail-pass-seoul/?aid=149129"
    }
  },
  "jeju": {
    "order": [
      "seongsan",
      "udo",
      "hallasan",
      "saryeoni",
      "hyeopjae",
      "jungmun",
      "dongmun",
      "seopjikoji"
    ],
    "explore": {
      "seongsan": {
        "maps": "Seongsan Ilchulbong, Jeju, Korea",
        "youtube": "Seongsan Ilchulbong Jeju",
        "tag": "seongsanilchulbong"
      },
      "udo": {
        "maps": "Udo Island, Jeju, Korea",
        "youtube": "Udo Island Jeju",
        "tag": "우도여행"
      },
      "hallasan": {
        "maps": "Hallasan National Park, Jeju",
        "youtube": "Hallasan Yeongsil Trail Jeju",
        "tag": "한라산"
      },
      "saryeoni": {
        "maps": "Saryeoni Forest Path, Jeju",
        "youtube": "Saryeoni Forest Trail Jeju",
        "tag": "사려니숲길"
      },
      "hyeopjae": {
        "maps": "Hyeopjae Beach, Jeju",
        "youtube": "Hyeopjae Beach Jeju",
        "tag": "협재해수욕장"
      },
      "jungmun": {
        "maps": "Jusangjeolli Cliff, Jeju",
        "youtube": "Jusangjeolli Cliff Jeju",
        "tag": "주상절리대"
      },
      "dongmun": {
        "maps": "Dongmun Market, Jeju",
        "youtube": "Dongmun Night Market Jeju",
        "tag": "동문시장"
      },
      "seopjikoji": {
        "maps": "Seopjikoji, Jeju",
        "youtube": "Seopjikoji Gwangchigi Beach",
        "tag": "섭지코지"
      }
    },
    "photos": {
      "seongsan": [
        {
          "src": "assets/photos/seongsan-1.jpg",
          "credit": {
            "slot": "seongsan-1",
            "author": "Korea.net / Korean Culture and Information Service",
            "license": "CC BY-SA 2.0",
            "url": "https://commons.wikimedia.org/wiki/File:Seongsan_Ilchulbong_from_the_air.jpg",
            "source": "Wikimedia Commons"
          }
        },
        {
          "src": "assets/photos/seongsan-2.jpg",
          "credit": {
            "slot": "seongsan-2",
            "author": "Basile Morin",
            "license": "CC BY-SA 4.0",
            "url": "https://commons.wikimedia.org/wiki/File:Hydrangea_macrophylla_in_front_of_Seongsan_Ilchulbong_volcano_at_blue_hour_in_Jeju_Island_South_Korea.jpg",
            "source": "Wikimedia Commons"
          }
        }
      ],
      "udo": [
        {
          "src": "assets/photos/udo-1.jpg",
          "credit": {
            "slot": "udo-1",
            "author": "제주영상문화산업진흥원-공공누리 제1유형",
            "license": "KOGL Type 1",
            "url": "https://commons.wikimedia.org/wiki/File:Udo,_Jeju_Province,_South_Korea_02.jpg",
            "source": "Wikimedia Commons"
          }
        },
        {
          "src": "assets/photos/udo-2.jpg",
          "credit": {
            "slot": "udo-2",
            "author": "Morales9199",
            "license": "CC BY-SA 3.0",
            "url": "https://commons.wikimedia.org/wiki/File:Udo_Beach_and_Lighthouse.jpg",
            "source": "Wikimedia Commons"
          }
        }
      ],
      "hallasan": [
        {
          "src": "assets/photos/hallasan-1.jpg",
          "credit": {
            "slot": "hallasan-1",
            "author": "Sadopaul",
            "license": "CC BY 4.0",
            "url": "https://commons.wikimedia.org/wiki/File:Baengnokdam_(2025-01)_3.jpg",
            "source": "Wikimedia Commons"
          }
        },
        {
          "src": "assets/photos/hallasan-2.jpg",
          "credit": {
            "slot": "hallasan-2",
            "author": "Basile Morin",
            "license": "CC BY-SA 4.0",
            "url": "https://commons.wikimedia.org/wiki/File:Wooden_staircase_along_Yeongsil_Trail_with_the_mountains_of_Hallasan_Park_Jeju_Island_South_Korea.jpg",
            "source": "Wikimedia Commons"
          }
        }
      ],
      "saryeoni": [
        {
          "src": "assets/photos/saryeoni-1.jpg",
          "credit": {
            "slot": "saryeoni-1",
            "author": "기나ㅏㄴ",
            "license": "CC BY-SA 4.0",
            "url": "https://commons.wikimedia.org/wiki/File:%EC%82%AC%EB%A0%A4%EB%8B%88%EC%88%B2%EA%B8%B8_%EC%99%B8%EB%B6%80_%EB%AA%A8%EC%8A%B5.jpg",
            "source": "Wikimedia Commons"
          }
        },
        {
          "src": "assets/photos/saryeoni-2.jpg",
          "credit": {
            "slot": "saryeoni-2",
            "author": "Pickle (AI-generated)",
            "license": "Generated image",
            "url": "",
            "source": "Generated"
          }
        }
      ],
      "hyeopjae": [
        {
          "src": "assets/photos/hyeopjae-1.jpg",
          "credit": {
            "slot": "hyeopjae-1",
            "author": "Naturehead",
            "license": "CC BY-SA 3.0",
            "url": "https://commons.wikimedia.org/wiki/File:Hyeopjae_Beach.jpg",
            "source": "Wikimedia Commons"
          }
        },
        {
          "src": "assets/photos/hyeopjae-2.jpg",
          "credit": {
            "slot": "hyeopjae-2",
            "author": "Jeong seolah",
            "license": "CC0",
            "url": "https://commons.wikimedia.org/wiki/File:Gwakji_Beach_in_Jeju_Island,_2022.jpg",
            "source": "Wikimedia Commons"
          }
        }
      ],
      "jungmun": [
        {
          "src": "assets/photos/jungmun-1.jpg",
          "credit": {
            "slot": "jungmun-1",
            "author": "Bernard Gagnon",
            "license": "CC0",
            "url": "https://commons.wikimedia.org/wiki/File:Daepo_Jusangjeolli_Cliff_01.jpg",
            "source": "Wikimedia Commons"
          }
        },
        {
          "src": "assets/photos/jungmun-2.jpg",
          "credit": {
            "slot": "jungmun-2",
            "author": "Yoo Chung",
            "license": "CC BY-SA 3.0",
            "url": "https://commons.wikimedia.org/wiki/File:Cheonjiyeon_Waterfall_at_night.jpg",
            "source": "Wikimedia Commons"
          }
        }
      ],
      "dongmun": [
        {
          "src": "assets/photos/dongmun-1.jpg",
          "credit": {
            "slot": "dongmun-1",
            "author": "thddbwnd",
            "license": "CC BY 3.0",
            "url": "https://commons.wikimedia.org/wiki/File:Jeju_dongmun_market_1.JPG",
            "source": "Wikimedia Commons"
          }
        },
        {
          "src": "assets/photos/dongmun-2.jpg",
          "credit": {
            "slot": "dongmun-2",
            "author": "thddbwnd",
            "license": "CC BY 3.0",
            "url": "https://commons.wikimedia.org/wiki/File:Jeju_dongmun_market_2.JPG",
            "source": "Wikimedia Commons"
          }
        }
      ],
      "seopjikoji": [
        {
          "src": "assets/photos/seopjikoji-1.jpg",
          "credit": {
            "slot": "seopjikoji-1",
            "author": "song songroov",
            "license": "CC BY 3.0",
            "url": "https://commons.wikimedia.org/wiki/File:Seopjikoji-ro,_Seongsan-eup,_Seogwipo-si,_Jeju-do,_South_Korea_-_panoramio.jpg",
            "source": "Wikimedia Commons"
          }
        },
        {
          "src": "assets/photos/seopjikoji-2.jpg",
          "credit": {
            "slot": "seopjikoji-2",
            "author": "Republic of Korea from Seoul, Republic of Korea",
            "license": "CC BY-SA 2.0",
            "url": "https://commons.wikimedia.org/wiki/File:Jeju_Island_20141127_25_(15892738751).jpg",
            "source": "Wikimedia Commons"
          }
        }
      ]
    }
  },
  "airportPhotos": {
    "icn": [
      {
        "src": "assets/photos/icn-1.jpg",
        "credit": {
          "slot": "icn-1",
          "author": "Arne Müseler",
          "license": "CC BY-SA 3.0 de",
          "url": "https://commons.wikimedia.org/wiki/File:Incheon_International_Airport_Terminal_1_Departure.jpg",
          "source": "Wikimedia Commons"
        }
      },
      {
        "src": "assets/photos/icn-2.jpg",
        "credit": {
          "slot": "icn-2",
          "author": "Narubaru7",
          "license": "CC BY 4.0",
          "url": "https://commons.wikimedia.org/wiki/File:%EC%9D%B8%EC%B2%9C%EA%B3%B5%ED%95%ADT2_%EC%B2%B4%ED%81%AC%EC%9D%B8E_2024_01.jpg",
          "source": "Wikimedia Commons"
        }
      }
    ],
    "gmp": [
      {
        "src": "assets/photos/gmp-1.jpg",
        "credit": {
          "slot": "gmp-1",
          "author": "Brücke-Osteuropa",
          "license": "CC0",
          "url": "https://commons.wikimedia.org/wiki/File:Gimpo_International_Airport.jpg",
          "source": "Wikimedia Commons"
        }
      }
    ],
    "cju": [
      {
        "src": "assets/photos/cju-1.jpg",
        "credit": {
          "slot": "cju-1",
          "author": "Kimhs5400",
          "license": "CC BY 4.0",
          "url": "https://commons.wikimedia.org/wiki/File:Jejuairport2024.jpg",
          "source": "Wikimedia Commons"
        }
      },
      {
        "src": "assets/photos/cju-2.jpg",
        "credit": {
          "slot": "cju-2",
          "author": "Sharon Hahn Darlin",
          "license": "CC BY 2.0",
          "url": "https://commons.wikimedia.org/wiki/File:Jeju_International_Airport_(CJU),_Jeju_Island,_South_Korea_1_December_2021.jpg",
          "source": "Wikimedia Commons"
        }
      }
    ]
  },
  "photoCredits": [
    {
      "slot": "icn-1",
      "author": "Arne Müseler",
      "license": "CC BY-SA 3.0 de",
      "url": "https://commons.wikimedia.org/wiki/File:Incheon_International_Airport_Terminal_1_Departure.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "icn-2",
      "author": "Narubaru7",
      "license": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:%EC%9D%B8%EC%B2%9C%EA%B3%B5%ED%95%ADT2_%EC%B2%B4%ED%81%AC%EC%9D%B8E_2024_01.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "gmp-1",
      "author": "Brücke-Osteuropa",
      "license": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Gimpo_International_Airport.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "cju-1",
      "author": "Kimhs5400",
      "license": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Jejuairport2024.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "cju-2",
      "author": "Sharon Hahn Darlin",
      "license": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Jeju_International_Airport_(CJU),_Jeju_Island,_South_Korea_1_December_2021.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "myeongdong-1",
      "author": "lumoplank",
      "license": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Myeongdong,_Seoul_-_Myeongdong3165.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "myeongdong-2",
      "author": "Sgroey",
      "license": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Myeongdong_night_market_seoul_4.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "itaewon-1",
      "author": "Aatu Dorochenko",
      "license": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Itaewon_summer.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "itaewon-2",
      "author": "서울연구원",
      "license": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Itaewon-ro_in_2019.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "jongno-1",
      "author": "Basile Morin",
      "license": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bukchon-ro_11-gil_street_with_hanok_houses_at_blue_hour_in_Bukchon_Hanok_Village_Seoul.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "jongno-2",
      "author": "S h y numis",
      "license": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ikseon-dong_%EC%9D%B5%EC%84%A0%EB%8F%99_October_1_2020_3.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "seoul-1",
      "author": "Sean Young (@assanges)",
      "license": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Seoul_Station_Square_20240219_02.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "suseo-1",
      "author": "Minseong Kim",
      "license": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Suseo_SRT_station.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "gyeongbokgung-1",
      "author": "Basile Morin",
      "license": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Front_view_of_the_Imperial_Throne_Hall_Geunjeongjeon_at_Gyeongbokgung_Palace_with_blue_sky_in_Seoul.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "gyeongbokgung-2",
      "author": "Ethan Doyle White",
      "license": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Gyeongbokgung_Palace_Changing_of_the_Guard_Ceremony_2019_(4).jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "b63-1",
      "author": "Sebastian Hoering",
      "license": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:63_Building.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "b63-2",
      "author": "Patrick Park",
      "license": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:63_Building_and_Yeouido_Han_River_Park_at_Night.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "seoulsky-1",
      "author": "dlducks123",
      "license": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Purple_sky_of_Seoul_and_Lotte_World_Tower.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "seoulsky-2",
      "author": "Tristan Surtel",
      "license": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Southward_view_from_Lotte_World_Tower.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "lotteworld-1",
      "author": "InSapphoWeTrust from Los Angeles, California, USA",
      "license": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lotte_World_Adventure_(5587583207).jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "lotteworld-2",
      "author": "한기애",
      "license": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lotte_World_Scenery.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "namsan-1",
      "author": "Rtflakfizer",
      "license": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Namsan_Tower_sunset,_Seoul.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "namsan-2",
      "author": "Jean &amp; Nathalie",
      "license": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Seoul_-_Namsan_Cable_Car.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "hangang-1",
      "author": "kallerna",
      "license": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Yeouido_Hangang_Park_from_Mapo_Bridge_1.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "hangang-2",
      "author": "Cookinu",
      "license": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Banpo_Moonlight_Rainbow_Fountain.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "seongsan-1",
      "author": "Korea.net / Korean Culture and Information Service",
      "license": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Seongsan_Ilchulbong_from_the_air.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "seongsan-2",
      "author": "Basile Morin",
      "license": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Hydrangea_macrophylla_in_front_of_Seongsan_Ilchulbong_volcano_at_blue_hour_in_Jeju_Island_South_Korea.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "udo-1",
      "author": "제주영상문화산업진흥원-공공누리 제1유형",
      "license": "KOGL Type 1",
      "url": "https://commons.wikimedia.org/wiki/File:Udo,_Jeju_Province,_South_Korea_02.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "udo-2",
      "author": "Morales9199",
      "license": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Udo_Beach_and_Lighthouse.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "hallasan-1",
      "author": "Sadopaul",
      "license": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Baengnokdam_(2025-01)_3.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "hallasan-2",
      "author": "Basile Morin",
      "license": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Wooden_staircase_along_Yeongsil_Trail_with_the_mountains_of_Hallasan_Park_Jeju_Island_South_Korea.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "saryeoni-1",
      "author": "기나ㅏㄴ",
      "license": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:%EC%82%AC%EB%A0%A4%EB%8B%88%EC%88%B2%EA%B8%B8_%EC%99%B8%EB%B6%80_%EB%AA%A8%EC%8A%B5.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "saryeoni-2",
      "author": "Pickle (AI-generated)",
      "license": "Generated image",
      "url": "",
      "source": "Generated"
    },
    {
      "slot": "hyeopjae-1",
      "author": "Naturehead",
      "license": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Hyeopjae_Beach.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "hyeopjae-2",
      "author": "Jeong seolah",
      "license": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Gwakji_Beach_in_Jeju_Island,_2022.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "jungmun-1",
      "author": "Bernard Gagnon",
      "license": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Daepo_Jusangjeolli_Cliff_01.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "jungmun-2",
      "author": "Yoo Chung",
      "license": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Cheonjiyeon_Waterfall_at_night.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "dongmun-1",
      "author": "thddbwnd",
      "license": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Jeju_dongmun_market_1.JPG",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "dongmun-2",
      "author": "thddbwnd",
      "license": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Jeju_dongmun_market_2.JPG",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "seopjikoji-1",
      "author": "song songroov",
      "license": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Seopjikoji-ro,_Seongsan-eup,_Seogwipo-si,_Jeju-do,_South_Korea_-_panoramio.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "seopjikoji-2",
      "author": "Republic of Korea from Seoul, Republic of Korea",
      "license": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Jeju_Island_20141127_25_(15892738751).jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "rail-seoul-1",
      "author": "LERK",
      "license": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Seoul-station-20181122-072342.jpg",
      "source": "Wikimedia Commons"
    },
    {
      "slot": "rail-busan-1",
      "author": "bryan...",
      "license": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Busan_Station_Busan_(31885854218).jpg",
      "source": "Wikimedia Commons"
    }
  ],
  "rail": {
    "stationOrder": [
      "seoul",
      "busan"
    ],
    "stationMedia": {
      "seoul": {
        "photos": [
          "assets/photos/rail-seoul-1.jpg"
        ],
        "maps": "https://www.google.com/maps/search/?api=1&query=Seoul+Station+Seoul"
      },
      "busan": {
        "photos": [
          "assets/photos/rail-busan-1.jpg"
        ],
        "maps": "https://www.google.com/maps/search/?api=1&query=Busan+Station+Busan"
      }
    },
    "lineOrder": [
      "gyeongbu",
      "honam"
    ],
    "lines": {
      "gyeongbu": {
        "color": "#1F5CFF",
        "stops": [
          {
            "key": "seoul",
            "fare": 0,
            "down": [
              0,
              0
            ],
            "up": [
              146,
              166
            ]
          },
          {
            "key": "cheonan",
            "fare": 12800,
            "down": [
              36,
              40
            ],
            "up": [
              114,
              126
            ]
          },
          {
            "key": "osong",
            "fare": 16900,
            "down": [
              46,
              53
            ],
            "up": [
              100,
              115
            ]
          },
          {
            "key": "daejeon",
            "fare": 21600,
            "down": [
              54,
              65
            ],
            "up": [
              90,
              102
            ]
          },
          {
            "key": "gimcheon",
            "fare": 31900,
            "down": [
              82,
              96
            ],
            "up": [
              55,
              72
            ]
          },
          {
            "key": "dongdaegu",
            "fare": 39000,
            "down": [
              98,
              116
            ],
            "up": [
              48,
              58
            ]
          },
          {
            "key": "gyeongju",
            "fare": 44500,
            "down": [
              118,
              134
            ],
            "up": [
              33,
              40
            ]
          },
          {
            "key": "ulsan",
            "fare": 48400,
            "down": [
              129,
              147
            ],
            "up": [
              21,
              27
            ]
          },
          {
            "key": "busan",
            "fare": 54400,
            "down": [
              138,
              168
            ],
            "up": [
              0,
              0
            ]
          }
        ],
        "dir": {
          "down": {
            "first": "05:13",
            "firstArr": "07:50",
            "last": "22:28",
            "lastArr": "01:04",
            "lastExtra": "22:49",
            "fastest": [
              138,
              138
            ],
            "daily": 52,
            "total": 67,
            "slots": {
              "dawn": {
                "n": 9,
                "gap": [
                  20,
                  40
                ],
                "sample": [
                  "05:13",
                  "05:27",
                  "05:58"
                ]
              },
              "morning": {
                "n": 10,
                "gap": [
                  25,
                  40
                ],
                "sample": [
                  "08:12",
                  "08:35",
                  "08:58"
                ]
              },
              "afternoon": {
                "n": 15,
                "gap": [
                  20,
                  40
                ],
                "sample": [
                  "12:16",
                  "12:58",
                  "13:18"
                ]
              },
              "evening": {
                "n": 13,
                "gap": [
                  20,
                  40
                ],
                "sample": [
                  "17:14",
                  "17:23",
                  "17:58"
                ]
              },
              "night": {
                "n": 5,
                "gap": [
                  25,
                  35
                ],
                "sample": [
                  "21:28",
                  "21:33",
                  "22:28"
                ]
              }
            }
          },
          "up": {
            "first": "05:09",
            "firstArr": "07:53",
            "last": "22:10",
            "lastArr": "00:42",
            "firstExtra": "04:38",
            "fastest": [
              146,
              166
            ],
            "daily": 52,
            "total": 68,
            "slots": {
              "dawn": {
                "n": 9,
                "gap": [
                  20,
                  40
                ],
                "sample": [
                  "05:09",
                  "05:19",
                  "05:39"
                ]
              },
              "morning": {
                "n": 10,
                "gap": [
                  25,
                  40
                ],
                "sample": [
                  "08:01",
                  "08:20",
                  "08:39"
                ]
              },
              "afternoon": {
                "n": 15,
                "gap": [
                  20,
                  40
                ],
                "sample": [
                  "12:00",
                  "12:34",
                  "13:03"
                ]
              },
              "evening": {
                "n": 13,
                "gap": [
                  20,
                  40
                ],
                "sample": [
                  "17:00",
                  "17:20",
                  "17:50"
                ]
              },
              "night": {
                "n": 5,
                "gap": [
                  25,
                  35
                ],
                "sample": [
                  "21:00",
                  "21:28",
                  "22:10"
                ]
              }
            }
          }
        },
        "srt": {
          "down": {
            "from": "suseo",
            "to": "busan",
            "first": "05:30",
            "last": "22:40",
            "n": 35,
            "fastest": 131,
            "fare": 52900
          },
          "up": {
            "from": "busan",
            "to": "suseo",
            "first": "05:00",
            "last": "23:00",
            "n": 34,
            "fastest": 137,
            "fare": 52900
          }
        }
      },
      "honam": {
        "color": "#0B7676",
        "stops": [
          {
            "key": "yongsan",
            "fare": 0,
            "down": [
              0,
              0
            ],
            "up": [
              143,
              217
            ]
          },
          {
            "key": "cheonan",
            "fare": 12500,
            "down": [
              35,
              40
            ],
            "up": [
              108,
              174
            ]
          },
          {
            "key": "osong",
            "fare": 16600,
            "down": [
              42,
              53
            ],
            "up": [
              96,
              161
            ]
          },
          {
            "key": "gongju",
            "fare": 22800,
            "down": [
              60,
              68
            ],
            "up": [
              91,
              117
            ]
          },
          {
            "key": "iksan",
            "fare": 29300,
            "down": [
              67,
              131
            ],
            "up": [
              65,
              105
            ]
          },
          {
            "key": "jeongeup",
            "fare": 35200,
            "down": [
              90,
              148
            ],
            "up": [
              72,
              115
            ]
          },
          {
            "key": "gwangju",
            "fare": 42000,
            "down": [
              96,
              167
            ],
            "up": [
              34,
              38
            ]
          },
          {
            "key": "naju",
            "fare": 43500,
            "down": [
              120,
              140
            ],
            "up": [
              18,
              25
            ]
          },
          {
            "key": "mokpo",
            "fare": 48000,
            "down": [
              142,
              166
            ],
            "up": [
              0,
              0
            ]
          }
        ],
        "dir": {
          "down": {
            "first": "05:08",
            "firstArr": "07:41",
            "last": "21:18",
            "lastArr": "23:46",
            "lastExtra": "22:23",
            "lastExtraArr": "00:21",
            "fastest": [
              96,
              96
            ],
            "daily": 27,
            "total": 27,
            "slots": {
              "dawn": {
                "n": 8,
                "gap": [
                  20,
                  40
                ],
                "sample": [
                  "05:08",
                  "05:48",
                  "06:29"
                ]
              },
              "morning": {
                "n": 4,
                "gap": [
                  20,
                  85
                ],
                "sample": [
                  "07:13",
                  "07:37",
                  "08:20"
                ]
              },
              "afternoon": {
                "n": 7,
                "gap": [
                  20,
                  70
                ],
                "sample": [
                  "12:45",
                  "12:50",
                  "14:08"
                ]
              },
              "evening": {
                "n": 5,
                "gap": [
                  25,
                  60
                ],
                "sample": [
                  "17:44",
                  "18:31",
                  "19:42"
                ]
              },
              "night": {
                "n": 3,
                "gap": [
                  20,
                  70
                ],
                "sample": [
                  "20:09",
                  "21:18",
                  "22:23"
                ]
              }
            }
          },
          "up": {
            "first": "05:23",
            "firstArr": "08:16",
            "last": "21:46",
            "lastArr": "00:19",
            "lastExtra": "22:25",
            "lastExtraArr": "00:54",
            "fastest": [
              143,
              166
            ],
            "daily": 26,
            "total": 36,
            "slots": {
              "dawn": {
                "n": 6,
                "gap": [
                  10,
                  40
                ],
                "sample": [
                  "05:12",
                  "05:23",
                  "05:37"
                ]
              },
              "morning": {
                "n": 7,
                "gap": [
                  15,
                  60
                ],
                "sample": [
                  "07:03",
                  "07:56",
                  "08:10"
                ]
              },
              "afternoon": {
                "n": 7,
                "gap": [
                  15,
                  90
                ],
                "sample": [
                  "12:12",
                  "13:02",
                  "13:31"
                ]
              },
              "evening": {
                "n": 11,
                "gap": [
                  10,
                  45
                ],
                "sample": [
                  "17:05",
                  "17:43",
                  "18:03"
                ]
              },
              "night": {
                "n": 1,
                "gap": [
                  0,
                  0
                ],
                "sample": [
                  "21:46"
                ]
              }
            }
          }
        },
        "srt": {
          "down": {
            "from": "suseo",
            "to": "gwangju",
            "first": "05:08",
            "last": "22:55",
            "n": 23,
            "fastest": 96,
            "fare": 40900
          },
          "down2": {
            "from": "suseo",
            "to": "mokpo",
            "first": "05:08",
            "last": "21:08",
            "n": 10,
            "fastest": 140,
            "fare": 46800
          },
          "up": {
            "from": "gwangju",
            "to": "suseo",
            "first": "05:12",
            "last": "22:20",
            "n": 20,
            "fastest": 96,
            "fare": 40900
          },
          "up2": {
            "from": "mokpo",
            "to": "suseo",
            "first": "05:23",
            "last": "22:25",
            "n": 8,
            "fastest": 140,
            "fare": 46800
          }
        }
      }
    }
  },
  "bus": {
    "routeOrder": [
      "busan",
      "daegu",
      "daejeon",
      "gwangju",
      "jeonju",
      "gangneung",
      "sokcho",
      "gyeongju",
      "mokpo"
    ],
    "routes": {
      "busan": {
        "terminal": "gyeongbu",
        "dur": [
          240,
          240
        ],
        "first": "06:00",
        "last": "24:00",
        "extra": "01:00 · 02:00",
        "fares": {
          "std": "29,100",
          "ex": "43,300",
          "pr": "45,000",
          "nightEx": "51,900",
          "nightPr": "53,900"
        },
        "slots": {
          "dawn": {
            "n": 3,
            "gap": [
              40,
              40
            ],
            "sample": [
              "06:00",
              "06:40",
              "07:20"
            ]
          },
          "morning": {
            "n": 6,
            "gap": [
              40,
              40
            ],
            "sample": [
              "08:00",
              "08:40",
              "09:20"
            ]
          },
          "afternoon": {
            "n": 10,
            "gap": [
              30,
              40
            ],
            "sample": [
              "12:00",
              "12:40",
              "13:20"
            ]
          },
          "evening": {
            "n": 7,
            "gap": [
              30,
              40
            ],
            "sample": [
              "17:20",
              "17:50",
              "18:20"
            ]
          },
          "night": {
            "n": 6,
            "gap": [
              40,
              60
            ],
            "sample": [
              "21:20",
              "22:00",
              "23:00",
              "24:00"
            ]
          }
        }
      },
      "daegu": {
        "terminal": "gyeongbu",
        "dur": [
          210,
          210
        ],
        "first": "06:00",
        "last": "23:10",
        "extra": "00:30 · 01:30",
        "fares": {
          "std": "22,100",
          "ex": "32,700",
          "pr": "34,000",
          "nightEx": "39,200",
          "nightPr": "40,800"
        },
        "slots": {
          "dawn": {
            "n": 3,
            "gap": [
              40,
              40
            ],
            "sample": [
              "06:00",
              "06:40",
              "07:20"
            ]
          },
          "morning": {
            "n": 6,
            "gap": [
              40,
              40
            ],
            "sample": [
              "08:00",
              "08:40",
              "09:20"
            ]
          },
          "afternoon": {
            "n": 10,
            "gap": [
              30,
              30
            ],
            "sample": [
              "12:00",
              "12:30",
              "13:00"
            ]
          },
          "evening": {
            "n": 8,
            "gap": [
              30,
              40
            ],
            "sample": [
              "17:00",
              "17:30",
              "18:00"
            ]
          },
          "night": {
            "n": 5,
            "gap": [
              40,
              80
            ],
            "sample": [
              "21:20",
              "22:00",
              "23:10"
            ]
          }
        }
      },
      "daejeon": {
        "terminal": "gyeongbu",
        "dur": [
          120,
          120
        ],
        "first": "06:00",
        "last": "24:00",
        "extra": "",
        "fares": {
          "std": "12,400",
          "ex": "18,100",
          "pr": "18,800",
          "nightEx": "21,700",
          "nightPr": "22,600"
        },
        "slots": {
          "dawn": {
            "n": 6,
            "gap": [
              20,
              20
            ],
            "sample": [
              "06:00",
              "06:20",
              "06:40"
            ]
          },
          "morning": {
            "n": 15,
            "gap": [
              15,
              20
            ],
            "sample": [
              "08:00",
              "08:20",
              "08:40"
            ]
          },
          "afternoon": {
            "n": 20,
            "gap": [
              15,
              15
            ],
            "sample": [
              "12:10",
              "12:25",
              "12:40"
            ]
          },
          "evening": {
            "n": 13,
            "gap": [
              15,
              20
            ],
            "sample": [
              "17:10",
              "17:25",
              "17:40"
            ]
          },
          "night": {
            "n": 9,
            "gap": [
              20,
              35
            ],
            "sample": [
              "21:00",
              "21:20",
              "22:00"
            ]
          }
        }
      },
      "gwangju": {
        "terminal": "central",
        "dur": [
          200,
          221
        ],
        "first": "05:30",
        "last": "24:00",
        "extra": "01:00 · 01:30 · 02:00",
        "fares": {
          "std": "22,700",
          "ex": "33,500",
          "pr": "43,500",
          "nightEx": "40,200",
          "nightPr": "52,200"
        },
        "slots": {
          "dawn": {
            "n": 10,
            "gap": [
              5,
              35
            ],
            "sample": [
              "05:30",
              "05:35",
              "06:05"
            ]
          },
          "morning": {
            "n": 17,
            "gap": [
              5,
              30
            ],
            "sample": [
              "08:35",
              "08:40",
              "08:50"
            ]
          },
          "afternoon": {
            "n": 32,
            "gap": [
              5,
              30
            ],
            "sample": [
              "12:00",
              "12:10",
              "12:20"
            ]
          },
          "evening": {
            "n": 37,
            "gap": [
              2,
              10
            ],
            "sample": [
              "17:00",
              "17:05",
              "17:10"
            ]
          },
          "night": {
            "n": 16,
            "gap": [
              10,
              60
            ],
            "sample": [
              "21:00",
              "21:10",
              "22:00"
            ]
          }
        }
      },
      "jeonju": {
        "terminal": "central",
        "dur": [
          160,
          176
        ],
        "first": "05:30",
        "last": "24:00",
        "extra": "",
        "fares": {
          "std": "16,400",
          "ex": "23,900",
          "pr": "31,000",
          "nightEx": "28,600",
          "nightPr": "37,200"
        },
        "slots": {
          "dawn": {
            "n": 12,
            "gap": [
              10,
              20
            ],
            "sample": [
              "05:30",
              "05:50",
              "06:00"
            ]
          },
          "morning": {
            "n": 21,
            "gap": [
              10,
              15
            ],
            "sample": [
              "08:05",
              "08:15",
              "08:30"
            ]
          },
          "afternoon": {
            "n": 32,
            "gap": [
              5,
              15
            ],
            "sample": [
              "12:10",
              "12:20",
              "12:30"
            ]
          },
          "evening": {
            "n": 31,
            "gap": [
              5,
              15
            ],
            "sample": [
              "17:00",
              "17:10",
              "17:25"
            ]
          },
          "night": {
            "n": 18,
            "gap": [
              2,
              20
            ],
            "sample": [
              "21:00",
              "21:10",
              "22:00"
            ]
          }
        }
      },
      "gangneung": {
        "terminal": "gyeongbu",
        "dur": [
          170,
          170
        ],
        "first": "06:00",
        "last": "23:00",
        "extra": "",
        "fares": {
          "std": "",
          "ex": "26,800",
          "pr": "29,600",
          "nightEx": "",
          "nightPr": "35,500"
        },
        "slots": {
          "dawn": {
            "n": 3,
            "gap": [
              40,
              40
            ],
            "sample": [
              "06:00",
              "06:40",
              "07:20"
            ]
          },
          "morning": {
            "n": 7,
            "gap": [
              20,
              60
            ],
            "sample": [
              "08:00",
              "08:20",
              "08:40"
            ]
          },
          "afternoon": {
            "n": 6,
            "gap": [
              40,
              60
            ],
            "sample": [
              "12:00",
              "13:00",
              "14:00"
            ]
          },
          "evening": {
            "n": 5,
            "gap": [
              40,
              40
            ],
            "sample": [
              "17:20",
              "18:00",
              "18:40"
            ]
          },
          "night": {
            "n": 2,
            "gap": [
              120,
              120
            ],
            "sample": [
              "21:00",
              "23:00"
            ]
          }
        }
      },
      "sokcho": {
        "terminal": "gyeongbu",
        "dur": [
          140,
          140
        ],
        "first": "06:00",
        "last": "23:30",
        "extra": "",
        "fares": {
          "std": "18,700",
          "ex": "24,300",
          "pr": "31,500",
          "nightEx": "29,100",
          "nightPr": ""
        },
        "slots": {
          "dawn": {
            "n": 4,
            "gap": [
              30,
              30
            ],
            "sample": [
              "06:00",
              "06:30",
              "07:00"
            ]
          },
          "morning": {
            "n": 12,
            "gap": [
              15,
              30
            ],
            "sample": [
              "08:00",
              "08:20",
              "08:40"
            ]
          },
          "afternoon": {
            "n": 13,
            "gap": [
              15,
              40
            ],
            "sample": [
              "12:00",
              "12:30",
              "13:00"
            ]
          },
          "evening": {
            "n": 10,
            "gap": [
              15,
              50
            ],
            "sample": [
              "17:00",
              "17:30",
              "18:20"
            ]
          },
          "night": {
            "n": 5,
            "gap": [
              20,
              50
            ],
            "sample": [
              "21:00",
              "21:20",
              "22:00"
            ]
          }
        }
      },
      "gyeongju": {
        "terminal": "gyeongbu",
        "dur": [
          210,
          210
        ],
        "first": "06:50",
        "last": "22:00",
        "extra": "",
        "fares": {
          "std": "24,700",
          "ex": "36,700",
          "pr": "38,200",
          "nightEx": "",
          "nightPr": "45,800"
        },
        "slots": {
          "dawn": {
            "n": 1,
            "gap": [
              0,
              0
            ],
            "sample": [
              "06:50"
            ]
          },
          "morning": {
            "n": 3,
            "gap": [
              50,
              70
            ],
            "sample": [
              "08:10",
              "09:00",
              "10:10"
            ]
          },
          "afternoon": {
            "n": 4,
            "gap": [
              65,
              75
            ],
            "sample": [
              "12:05",
              "13:20",
              "14:30"
            ]
          },
          "evening": {
            "n": 2,
            "gap": [
              175,
              175
            ],
            "sample": [
              "17:10",
              "20:05"
            ]
          },
          "night": {
            "n": 1,
            "gap": [
              0,
              0
            ],
            "sample": [
              "22:00"
            ]
          }
        }
      },
      "mokpo": {
        "terminal": "central",
        "dur": [
          235,
          244
        ],
        "first": "06:00",
        "last": "23:55",
        "extra": "",
        "fares": {
          "std": "",
          "ex": "36,700",
          "pr": "47,700",
          "nightEx": "44,000",
          "nightPr": "57,200"
        },
        "slots": {
          "dawn": {
            "n": 2,
            "gap": [
              60,
              60
            ],
            "sample": [
              "06:00",
              "07:00"
            ]
          },
          "morning": {
            "n": 3,
            "gap": [
              90,
              90
            ],
            "sample": [
              "08:30",
              "10:00",
              "11:30"
            ]
          },
          "afternoon": {
            "n": 6,
            "gap": [
              15,
              60
            ],
            "sample": [
              "13:00",
              "14:00",
              "15:00"
            ]
          },
          "evening": {
            "n": 5,
            "gap": [
              10,
              90
            ],
            "sample": [
              "17:00",
              "18:30",
              "19:30"
            ]
          },
          "night": {
            "n": 3,
            "gap": [
              85,
              90
            ],
            "sample": [
              "21:00",
              "22:30",
              "23:55"
            ]
          }
        }
      }
    }
  },
  "ferry": {
    "jejuAltOrder": [
      "mokpo",
      "wando",
      "yeosu",
      "nokdong",
      "samcheonpo",
      "jindo"
    ],
    "jejuAlt": {
      "mokpo": {
        "ships": [
          {
            "name": "퀸제누비아",
            "dep": "01:00",
            "arr": "05:30",
            "dur": 270
          },
          {
            "name": "퀸제누비아2",
            "dep": "08:30",
            "arr": "12:45",
            "dur": 270
          },
          {
            "name": "퀸메리",
            "dep": "14:00",
            "arr": "18:50",
            "dur": 290
          }
        ],
        "back": "13:40 / 16:45",
        "fare": "35,400",
        "link": "https://www.jejudoferry.co.kr/"
      },
      "wando": {
        "ships": [
          {
            "name": "실버클라우드",
            "dep": "02:30",
            "arr": "05:10",
            "dur": 160
          },
          {
            "name": "한일골드스텔라",
            "dep": "09:20",
            "arr": "12:00",
            "dur": 160
          },
          {
            "name": "실버클라우드",
            "dep": "15:00",
            "arr": "17:40",
            "dur": 160
          }
        ],
        "back": "16:00 · 19:30",
        "fare": "",
        "link": "https://island.theksa.co.kr/"
      },
      "yeosu": {
        "ships": [
          {
            "name": "골드스텔라",
            "dep": "01:20",
            "arr": "07:10",
            "dur": 350
          }
        ],
        "back": "",
        "fare": "",
        "link": "https://island.theksa.co.kr/"
      },
      "nokdong": {
        "ships": [
          {
            "name": "아리온제주",
            "dep": "09:00",
            "arr": "12:40",
            "dur": 220
          }
        ],
        "back": "",
        "fare": "33,200",
        "link": "https://island.theksa.co.kr/"
      },
      "samcheonpo": {
        "ships": [
          {
            "name": "오션비스타제주",
            "dep": "23:30",
            "arr": "06:00",
            "dur": 390
          }
        ],
        "back": "14:30",
        "fare": "48,000",
        "link": "https://island.theksa.co.kr/"
      },
      "jindo": {
        "ships": [
          {
            "name": "산타모니카",
            "dep": "08:00 · 13:30",
            "arr": "~09:40 · ~15:10",
            "dur": 100
          }
        ],
        "back": "",
        "fare": "",
        "link": "https://island.theksa.co.kr/"
      }
    },
    "ulleungPortOrder": [
      "pohang-daejeo",
      "pohang-cruise",
      "mukho",
      "gangneung",
      "hupo"
    ],
    "ulleungPorts": {
      "pohang-daejeo": {
        "ship": "엘도라도익스프레스호",
        "dep": "13:30",
        "arr": "16:20",
        "back": "09:00",
        "backArr": "11:50",
        "dur": 170,
        "phone": "1899-8114",
        "fare": "81,000",
        "fuel": "14,300",
        "status": "winter-reverse",
        "link": "https://daezer.com/main/main.html"
      },
      "pohang-cruise": {
        "ship": "뉴씨다오펄호",
        "dep": "23:00",
        "arr": "06:00",
        "back": "12:00",
        "backArr": "18:30",
        "dur": 390,
        "phone": "1533-3370",
        "fare": "81,500",
        "fuel": "14,400",
        "status": "repair",
        "link": "https://www.ulcruise.co.kr/"
      },
      "mukho": {
        "ship": "씨스타1호",
        "dep": "08:20",
        "arr": "11:00",
        "back": "",
        "backArr": "",
        "dur": 160,
        "phone": "1577-8665",
        "fare": "65,500",
        "fuel": "",
        "status": "winter-off",
        "link": "https://seaspovill.co.kr/"
      },
      "gangneung": {
        "ship": "씨스타5호",
        "dep": "08:00",
        "arr": "11:00",
        "back": "",
        "backArr": "",
        "dur": 180,
        "phone": "1577-8665",
        "fare": "66,500",
        "fuel": "",
        "status": "stopped",
        "link": "https://seaspovill.co.kr/"
      },
      "hupo": {
        "ship": "울릉썬플라워크루즈호",
        "dep": "",
        "arr": "",
        "back": "",
        "backArr": "",
        "dur": 180,
        "phone": "",
        "fare": "",
        "fuel": "",
        "status": "closed",
        "link": "https://island.theksa.co.kr/"
      }
    },
    "dokdo": {
      "ship": "퀸스타2호 · 독도크루즈",
      "dep": "06:40 / 14:45",
      "dur": 240,
      "stay": 30,
      "fare": "63,500",
      "child": "31,750",
      "senior": "51,100",
      "phone": "1533-3370",
      "link": "https://www.ulcruise.co.kr/www/ulleungdo/tourism/dokdo"
    }
  },
  "links": {
    "korail": "https://www.korail.com/global/eng",
    "korailpass": "https://www.korail.com/global/eng/korailpass/reservation",
    "ktx": "https://www.korail.com/global/eng/ticket/reservation",
    "klookrail": "https://www.klook.com/korea-rail/?aid=149129",
    "kobus": "https://www.kobus.co.kr/",
    "ksa": "https://island.theksa.co.kr/",
    "jejudoferry": "https://www.jejudoferry.co.kr/",
    "seaferry": "https://seaferry.co.kr/",
    "ulcruise": "https://www.ulcruise.co.kr/",
    "daejeo": "https://daezer.com/main/main.html",
    "seaspovill": "https://seaspovill.co.kr/",
    "busanport": "https://www.busanpa.com/bpt/index.bpa?menuCd=DOM_000000403002000000",
    "komsa": "https://www.komsa.or.kr/"
  },
  "sisters": [
    {
      "id": "kculture",
      "url": "https://korea-kculture-guide.vercel.app/"
    },
    {
      "id": "camping",
      "url": "https://korea-camping-guide.vercel.app/"
    }
  ]
};
