/* ICN Landing — Korea Airport Guide · app
   Static site, no dependencies. Reads window.KAG (data.js).
   Language / airport / terminal / category are session-local (sessionStorage).
   Checklist ticks are saved per item in localStorage (one key per step). */
(function () {
  'use strict';

  var D = window.KAG;
  if (!D) return;

  var ORDER = D.langs.map(function (l) { return l.code; });
  var AIRPORTS = ['icn', 'gmp', 'cju'];
  var TERMS = ['t1', 't2'];
  var CATS = ['all', 'exchange', 'atm', 'sim', 'convenience', 'luggage', 'restroom', 'info', 'transit'];
  var CHK_KEYS = {
    exchange: 'checklist.icn.exchange',
    sim: 'checklist.icn.sim',
    tmoney: 'checklist.icn.tmoney',
    luggage: 'checklist.icn.luggage',
    transit: 'checklist.icn.transit'
  };
  var SESSION = { lang: 'kag.lang', airport: 'kag.airport', terminal: 'kag.terminal', cat: 'kag.cat' };
  var JUMP_IDS = ['sec-checklist', 'sec-maps', 'sec-seoul', 'sec-transit', 'sec-essentials'];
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
    var saved = safeSession(SESSION.lang, ORDER);
    if (saved) return saved;
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
    nav = String(nav).toLowerCase();
    if (nav.indexOf('ko') === 0) return 'ko';
    if (nav.indexOf('ja') === 0) return 'ja';
    if (nav.indexOf('zh') === 0) return 'zh';
    return 'en';
  }

  var state = {
    lang: detectLang(),
    airport: safeSession(SESSION.airport, AIRPORTS) || 'icn',
    terminal: safeSession(SESSION.terminal, TERMS) || 't1',
    cat: safeSession(SESSION.cat, CATS) || 'all',
    sel: null
  };

  function c() { return D.copy[state.lang]; }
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
      out.push('<g class="hall" aria-hidden="true"><rect x="' + r1(x - 13) + '" y="' + r1(y - 11) + '" width="26" height="22" rx="7"/>' +
        '<text x="' + x + '" y="' + y + '">' + esc(h.l) + '</text></g>');
    });
    for (var n = 1; n <= g.exits; n++) {
      var t = exitT(term, n), ex = r1(xAt(t)), ey = r1(curveBotY(t));
      out.push('<g class="exit" aria-hidden="true"><rect x="' + r1(ex - 13) + '" y="' + r1(ey - 11) + '" width="26" height="22" rx="7"/>' +
        '<text x="' + ex + '" y="' + ey + '">' + n + '</text></g>');
    }
    placesFor(term).forEach(function (p) {
      pinsFor(term, p.id).forEach(function (pin) {
        var xy = pinXY(term, pin), x = r1(xy[0]), y = r1(xy[1]);
        var dim = !decor && state.cat !== 'all' && state.cat !== p.cat;
        var on = !decor && state.sel === p.id;
        var cls = 'pin c-' + p.cat + (dim ? ' dim' : '') + (on ? ' on' : '');
        var label = p.name + (p.time ? ', ' + p.time : '') + ' — ' + p.floor + ' ' + p.where;
        if (decor) {
          out.push('<g class="' + cls + '"><circle class="dot" cx="' + x + '" cy="' + y + '" r="6"/></g>');
        } else {
          out.push('<g class="' + cls + '" data-loc="' + esc(p.id) + '" role="button" tabindex="0" aria-label="' + esc(label) + '">' +
            '<circle class="halo" cx="' + x + '" cy="' + y + '" r="15"/>' +
            '<circle class="hit" cx="' + x + '" cy="' + y + '" r="14.5"/>' +
            '<circle class="dot" cx="' + x + '" cy="' + y + '" r="' + (on ? 8 : 6.5) + '"/></g>');
        }
      });
    });
    out.push('</svg>');
    return out.join('');
  }

  /* ---------- header / tabs ---------- */
  function renderHeader() {
    var tx = c(), lm = langMeta();
    document.documentElement.lang = lm.htmlLang;
    document.title = tx.meta.title;
    var sub = document.getElementById('brandSub');
    if (sub) sub.textContent = tx.brandSub;
    var nav = document.getElementById('langs');
    nav.setAttribute('aria-label', tx.langAria);
    nav.innerHTML = D.langs.map(function (l) {
      return '<button type="button" data-lang="' + l.code + '" lang="' + l.htmlLang + '" aria-pressed="' +
        (l.code === state.lang) + '">' + esc(l.label) + '</button>';
    }).join('');
  }

  function renderTabs() {
    var tx = c();
    return '<nav class="tabs" aria-label="' + esc(tx.airportLabel) + '">' + AIRPORTS.map(function (code) {
      var t = tx.tabs[code], on = state.airport === code;
      return '<button type="button" class="tab" data-airport="' + code + '" aria-pressed="' + on +
        '" aria-label="' + esc(code.toUpperCase() + ' — ' + t.full) + '">' +
        '<span class="tab-code">' + code.toUpperCase() + '</span>' +
        '<span class="tab-city">' + esc(t.city) + '</span></button>';
    }).join('') + '</nav>';
  }

  function termSeg() {
    var tx = c().chk;
    return '<div class="term-seg" role="group" aria-label="' + esc(tx.terminal) + '">' +
      '<button type="button" data-terminal="t1" aria-pressed="' + (state.terminal === 't1') + '">T1 · ' + esc(tx.t1) + '</button>' +
      '<button type="button" data-terminal="t2" aria-pressed="' + (state.terminal === 't2') + '">T2 · ' + esc(tx.t2) + '</button>' +
      '</div>';
  }

  /* ---------- Incheon sections ---------- */
  function renderHero() {
    var h = c().hero;
    return '<section class="hero">' +
      '<div class="hero-text">' +
        '<p class="hero-kicker">' + esc(h.kicker) + '</p>' +
        '<h1><span>' + esc(h.h1a) + '</span><span class="h1b">' + esc(h.h1b) + '</span></h1>' +
        '<p class="hero-lead">' + esc(h.lead) + '</p>' +
        '<div class="hero-stats">' + h.stats.map(function (s) {
          return '<div class="stat"><div class="stat-big">' + esc(s.big) + '</div><div class="stat-lbl">' + esc(s.label) + '</div></div>';
        }).join('') + '</div>' +
        '<div class="hero-lines"><span>' + esc(h.t1line) + '</span><span>' + esc(h.t2line) + '</span></div>' +
        '<p class="hero-verified">' + CHECK_SM + '<span>' + esc(c().verifiedChip) + '</span></p>' +
      '</div>' +
      '<div class="hero-map" aria-hidden="true">' + mapSVG(state.terminal, true) + '</div>' +
      '</section>';
  }

  function renderJump() {
    var j = c().jump;
    return '<nav class="jump" aria-label="' + esc(j.aria) + '">' + j.items.map(function (label, i) {
      return '<button type="button" class="jump-item" data-scroll="' + JUMP_IDS[i] + '">' + esc(label) + '</button>';
    }).join('') + '</nav>';
  }

  function renderChecklist() {
    var tx = c().chk;
    var done = doneCount();
    var items = tx.items.map(function (it) {
      var on = isDone(it.id);
      var lines = state.terminal === 't1' ? it.t1 : it.t2;
      return '<div class="chk" role="checkbox" tabindex="0" aria-checked="' + on + '" data-chk="' + it.id + '">' +
        '<div class="chk-top"><span class="chk-no">' + esc(it.no) + '</span>' +
        '<span class="chk-title">' + esc(it.title) + '</span>' +
        '<span class="chk-box" aria-hidden="true">' + CHECK_SM + '</span></div>' +
        '<p class="chk-lead">' + esc(it.lead) + '</p>' +
        '<ul class="chk-list">' + lines.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul>' +
        (it.tip ? '<p class="chk-tip"><b>' + esc(tx.tipLabel) + '</b> ' + esc(it.tip) + '</p>' : '') +
        (it.warn ? '<p class="chk-warn"><b>' + esc(tx.warnLabel) + '</b> ' + esc(it.warn) + '</p>' : '') +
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
        '<div class="map-stage">' + mapSVG(term, false) + '</div>' +
        '<p class="map-strip">' + esc(tx.floorStrip[term]) + '</p>' +
        selHtml +
        '<h3 class="list-title">' + esc(tx.listTitle) + '</h3>' +
        '<ul class="places">' + rows + '</ul>' +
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

  function renderSeoul() {
    var tx = c().seoul;
    return '<section class="sec" id="sec-seoul">' +
      '<div class="sec-head"><h2>' + esc(tx.title) + '</h2><p>' + esc(tx.sub) + '</p></div>' +
      cmpTable(tx.cols, tx.colTags, tx.rowLabels, tx.rows, ['var(--key)', 'var(--t2)', 'var(--c-exchange)']) +
      '<div class="quick"><h3>' + esc(tx.quickTitle) + '</h3><ul>' + tx.quick.map(function (q) {
        return '<li>' + esc(q) + '</li>';
      }).join('') + '</ul></div>' +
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
    return '<section class="sec" id="sec-transit">' +
      '<div class="sec-head"><h2>' + esc(tx.title) + '</h2><p>' + esc(tx.sub) + '</p></div>' +
      '<div class="banner" role="note"><span class="bmark" aria-hidden="true">!</span><span>' + esc(tx.warn) + '</span></div>' +
      cmpTable(tx.cols, tx.colTags, tx.rowLabels, tx.rows, ['var(--key)', 'var(--green)']) +
      '<div class="break"><h3>' + esc(tx.breakTitle) + '</h3>' +
      '<ul>' + tx.breakRows.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' +
      '<p class="bnote">' + esc(tx.breakNote) + '</p>' +
      '<p class="rule">' + esc(tx.rule) + '</p></div>' +
      '<div class="card break"><h3>' + esc(tx.buyTitle) + '</h3>' +
      '<ul class="one">' + tx.buyRows.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul></div>' +
      '</section>';
  }

  function renderEssentials() {
    var tx = c().cards;
    return '<section class="sec" id="sec-essentials">' +
      '<div class="sec-head"><h2>' + esc(tx.title) + '</h2><p>' + esc(tx.sub) + '</p></div>' +
      '<div class="ess-grid">' + tx.items.map(function (it, i) {
        return '<article class="ess">' +
          '<div class="ess-top"><span class="ess-tag">' + esc(it.tag) + '</span>' +
          '<span class="ess-badge">' + esc(tx.badge) + '</span></div>' +
          '<h3>' + esc(it.title) + '</h3><p>' + esc(it.text) + '</p>' +
          '<button type="button" class="btn key" data-cta="' + i + '">' + esc(it.cta) + '</button></article>';
      }).join('') + '</div>' +
      '<p class="fine">' + esc(tx.disclosure) + '</p>' +
      '</section>';
  }

  function renderIcn() {
    return renderHero() + renderJump() + renderChecklist() + renderMapSection() + renderSeoul() + renderTransit() + renderEssentials();
  }

  function renderOther(key) {
    var tx = c()[key];
    var out = '<section class="hero solo">' +
      '<div class="hero-text">' +
        '<p class="hero-kicker">' + esc(tx.kicker) + '</p>' +
        '<h1><span>' + esc(tx.h1) + '</span><span class="h1b">' + esc(tx.h1b) + '</span></h1>' +
        '<p class="hero-lead">' + esc(tx.lead) + '</p>' +
        '<p class="soon-pill">' + esc(tx.soon) + '</p>' +
      '</div></section>';
    if (key === 'gmp') {
      out += tx.sections.map(function (s) {
        return '<section class="sec"><div class="sec-head"><h2>' + esc(s.title) + '</h2></div>' +
          '<div class="card"><dl class="kv">' + s.rows.map(function (r) {
            return '<div class="kv-row"><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>';
          }).join('') + '</dl></div></section>';
      }).join('');
    } else {
      out += '<section class="sec"><div class="sec-head"><h2>' + esc(tx.gatesTitle) + '</h2></div>' +
        '<div class="gates">' + tx.gates.map(function (g) {
          return '<article class="card gate"><div class="gate-no"><span class="gate-word">' + esc(tx.gateWord) + '</span>' + esc(g.gate) + '</div>' +
            '<div class="gate-body"><h3>' + esc(g.title) + '</h3><ul>' + g.rows.map(function (r) {
              return '<li>' + esc(r) + '</li>';
            }).join('') + '</ul></div></article>';
        }).join('') + '</div></section>';
      out += '<section class="sec"><div class="sec-head"><h2>' + esc(tx.goodTitle) + '</h2></div>' +
        '<ul class="card list-card">' + tx.good.map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ul></section>';
      out += '<section class="sec"><div class="sec-head"><h2>' + esc(tx.verifyTitle) + '</h2></div>' +
        '<ul class="card list-card muted">' + tx.verifyList.map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ul></section>';
    }
    out += '<section class="sec"><div class="sec-head"><h2>' + esc(tx.soonTitle) + '</h2></div>' +
      '<ul class="card list-card muted">' + tx.soonList.map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ul></section>';
    return out;
  }

  function renderFooter() {
    var tx = c().footer;
    return '<div class="foot-brand">' + esc('ICN Landing — ' + c().brandSub) + '</div>' +
      '<p class="foot-verified">' + esc(tx.verified) + '</p>' +
      '<details class="foot-src"><summary>' + esc(tx.sourcesTitle) + '</summary><ul>' +
      D.sources.map(function (s) {
        return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.name) + '</a></li>';
      }).join('') + '</ul></details>' +
      '<p class="foot-fine">' + esc(tx.disclosure) + '</p>' +
      '<p class="foot-fine">' + esc(tx.preview) + '</p>';
  }

  function renderMain() {
    var app = document.getElementById('app');
    var html = renderTabs();
    html += state.airport === 'icn' ? renderIcn() : renderOther(state.airport);
    app.innerHTML = html;
  }

  function render() {
    renderHeader();
    renderMain();
    document.getElementById('foot').innerHTML = renderFooter();
    if (state.focusSel) {
      var el = document.querySelector(state.focusSel);
      state.focusSel = null;
      if (el) el.focus();
    }
  }

  /* ---------- modal ---------- */
  var modal = document.getElementById('modal');
  function openModal(html) {
    modal.innerHTML = '<div class="modal-back" data-act="modal-close"></div>' +
      '<div class="modal-panel" role="dialog" aria-modal="true">' + html + '</div>';
    modal.hidden = false;
    document.body.classList.add('modal-open');
    var f = modal.querySelector('button');
    if (f) f.focus();
  }
  function closeModal() {
    modal.hidden = true;
    modal.innerHTML = '';
    document.body.classList.remove('modal-open');
  }
  function openCardModal(src, title) {
    openModal('<div class="modal-head"><h3>' + esc(title) + '</h3>' +
      '<button type="button" class="btn ghost" data-act="modal-close">' + esc(c().map.close) + '</button></div>' +
      '<img class="modal-img" src="' + esc(src) + '" alt="' + esc(title) + '">');
  }
  function openCtaModal(i) {
    var tx = c().cards;
    var it = tx.items[i];
    if (!it) return;
    openModal('<h3 class="m-title">' + esc(tx.modalTitle) + '</h3>' +
      '<p>' + esc(fmt(tx.modalText, { service: it.service })) + '</p>' +
      '<button type="button" class="btn key" data-act="modal-close">' + esc(tx.modalClose) + '</button>');
  }

  /* ---------- events ---------- */
  var CLICK_SEL = '[data-lang],[data-airport],[data-terminal],[data-cat],[data-chk],[data-loc],[data-scroll],[data-act],[data-card],[data-cta]';

  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest(CLICK_SEL) : null;
    if (!el) return;
    var d = el.dataset || {};
    if (d.lang) {
      if (d.lang !== state.lang) { state.lang = d.lang; ssSet(SESSION.lang, d.lang); render(); }
      return;
    }
    if (d.airport) {
      if (d.airport !== state.airport) {
        state.airport = d.airport; ssSet(SESSION.airport, d.airport);
        state.sel = null; state.cat = 'all'; ssSet(SESSION.cat, 'all');
        render();
        window.scrollTo(0, 0);
      }
      return;
    }
    if (d.terminal) {
      if (d.terminal !== state.terminal) {
        state.terminal = d.terminal; ssSet(SESSION.terminal, d.terminal);
        state.sel = null; render();
      }
      return;
    }
    if (d.cat) {
      state.cat = d.cat; ssSet(SESSION.cat, d.cat); state.sel = null; render();
      return;
    }
    if (d.chk) { toggleChk(d.chk); return; }
    if (d.loc !== undefined) { state.sel = (state.sel === d.loc) ? null : d.loc; render(); return; }
    if (d.scroll) {
      var tgt = document.getElementById(d.scroll);
      if (tgt) tgt.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (d.card) { openCardModal(d.card, d.cardTitle || ''); return; }
    if (d.cta !== undefined) { openCtaModal(parseInt(d.cta, 10)); return; }
    if (d.act === 'reset') { resetChk(); return; }
    if (d.act === 'unselect') { state.sel = null; render(); return; }
    if (d.act === 'modal-close') { closeModal(); return; }
  });

  document.addEventListener('keydown', function (e) {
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

  render();
})();
