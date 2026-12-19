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
          "full": "Incheon International Airport"
        },
        "gmp": {
          "city": "Gimpo",
          "full": "Gimpo International Airport"
        },
        "cju": {
          "city": "Jeju",
          "full": "Jeju International Airport"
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
          "Transit cards",
          "Essentials"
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
          "French · German · Italian · Russian versions",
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
          "full": "仁川国際空港"
        },
        "gmp": {
          "city": "金浦",
          "full": "金浦国際空港"
        },
        "cju": {
          "city": "済州",
          "full": "済州国際空港"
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
          "交通カード",
          "お役立ち"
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
          "フランス語・ドイツ語・イタリア語・ロシア語版",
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
          "full": "仁川国际机场"
        },
        "gmp": {
          "city": "金浦",
          "full": "金浦国际机场"
        },
        "cju": {
          "city": "济州",
          "full": "济州国际机场"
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
          "交通卡",
          "实用推荐"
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
          "法语 · 德语 · 意大利语 · 俄语版",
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
          "full": "인천국제공항"
        },
        "gmp": {
          "city": "김포",
          "full": "김포국제공항"
        },
        "cju": {
          "city": "제주",
          "full": "제주국제공항"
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
          "교통카드",
          "여행 준비물"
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
          "프랑스어·독일어·이탈리아어·러시아어 버전",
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
        "ready": false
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
      "ko": "https://affiliate.klook.com/redirect?aid=149129&aff_adid=1685026&k_site=https%3A%2F%2Fwww.klook.com%2Fko%2Factivity%2F104972-xplori-4g-5g-esim-korea%2F",
      "en": "https://www.klook.com/en-US/activity/104972-xplori-4g-5g-esim-korea/?aid=149129",
      "ja": "https://www.klook.com/ja/activity/104972/?aid=149129",
      "zh": "https://www.klook.com/zh-CN/activity/104972/?aid=149129"
    },
    "arex": {
      "ko": "https://affiliate.klook.com/redirect?aid=149129&aff_adid=1685025&k_site=https%3A%2F%2Fwww.klook.com%2Fko%2Factivity%2F1163-airport-to-seoul-city-center-arex-train-incheon%2F",
      "en": "https://www.klook.com/en-US/activity/1163-airport-to-seoul-city-center-arex-train-incheon/?aid=149129",
      "ja": "https://www.klook.com/ja/activity/1163-airport-to-seoul-city-center-arex-train-incheon/?aid=149129",
      "zh": "https://www.klook.com/zh-CN/activity/1163/?aid=149129"
    },
    "lotteworld": {
      "ko": "https://affiliate.klook.com/redirect?aid=149129&aff_adid=1685033&k_site=https%3A%2F%2Fwww.klook.com%2Fko%2Factivity%2F45338-lotte-world-ticket-seoul%2F",
      "en": "https://www.klook.com/en-US/activity/251-lotte-world-seoul/?aid=149129",
      "ja": "https://www.klook.com/ja/activity/251-lotte-world-seoul/?aid=149129",
      "zh": "https://www.klook.com/zh-CN/activity/251-lotte-world-seoul/?aid=149129"
    },
    "seoulsky": {
      "ko": "https://affiliate.klook.com/redirect?aid=149129&aff_adid=1685034&k_site=https%3A%2F%2Fwww.klook.com%2Fen-US%2Factivity%2F17678-lotte-world-sky-admission%2F",
      "en": "https://www.klook.com/en-US/activity/17678-lotte-world-sky-admission/?aid=149129",
      "ja": "https://www.klook.com/ja/activity/17678-lotte-world-sky-admission/?aid=149129",
      "zh": "https://www.klook.com/zh-CN/activity/17678-lotte-world-sky-admission/?aid=149129"
    }
  }
};
