/* K-Trip Guide (K트립 가이드) · app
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
  var VIEWS = ['auto', 'mobile', 'pc'];
  var PC_MIN = 960;      /* auto mode: viewports at least this wide get the PC layout */
  var PC_CANVAS = 1040;  /* forced PC mode on a narrow screen is fitted to this canvas width */
  var SITE_URL = 'https://sonjinwook.github.io/KOREA/';
  var QR_SRC = 'assets/ktrip-qr.svg';
  var SESSION = { lang: 'kag.lang', airport: 'kag.airport', terminal: 'kag.terminal', cat: 'kag.cat', vlang: 'kag.vlang', hub: 'kag.hub', view: 'kag.view', spot: 'kag.spot' };
  var JUMP_IDS = ['sec-videos', 'sec-checklist', 'sec-maps', 'sec-seoul', 'sec-hubs', 'sec-subway', 'sec-transit', 'sec-essentials'];
  var VLANG_CODES = D.videos.nations.map(function (n) { return n.code; });
  var HUB_ORDER = D.hubs.order;
  var JEJU_ORDER = (D.jeju && D.jeju.order) || [];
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
    var saved = safeSession(SESSION.lang, ORDER);
    if (saved) return saved;
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
    nav = String(nav).toLowerCase();
    if (nav.indexOf('ko') === 0) return 'ko';
    if (nav.indexOf('ja') === 0) return 'ja';
    if (nav.indexOf('zh') === 0) return 'zh';
    if (nav.indexOf('fr') === 0) return 'fr';
    return 'en';
  }

  function firstVideo(lang) {
    for (var i = 0; i < D.videos.items.length; i++) if (D.videos.items[i].lang === lang) return D.videos.items[i];
    return null;
  }
  function defaultVlang(lang) {
    if (firstVideo(lang)) return lang;
    /* no video yet, but the section guide is already translated for this language */
    for (var i = 0; i < D.videos.nations.length; i++) {
      var n = D.videos.nations[i];
      if (n.code === lang && n.ready && D.copy[lang]) return lang;
    }
    return D.videos.items[0] ? D.videos.items[0].lang : 'en';
  }
  function nationOf(code) {
    for (var i = 0; i < D.videos.nations.length; i++) if (D.videos.nations[i].code === code) return D.videos.nations[i];
    return D.videos.nations[0];
  }
  function htmlLangOf(code) {
    for (var i = 0; i < D.langs.length; i++) if (D.langs[i].code === code) return D.langs[i].htmlLang;
    return code;
  }

  var initVlang = safeSession(SESSION.vlang, VLANG_CODES) || defaultVlang(detectLang());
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
    view: safeSession(SESSION.view, VIEWS) || 'auto',
    sel: null
  };

  function c() { return D.copy[state.lang]; }
  function affUrl(key) {
    var a = (D.affiliate && D.affiliate[key]) || null;
    if (!a) return '#';
    return a[state.lang] || a.ko || a.en || '#';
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
    var bn = document.getElementById('brandName');
    if (bn) bn.textContent = tx.brandName || 'K-Trip Guide';
    var sub = document.getElementById('brandSub');
    if (sub) sub.textContent = tx.brandSub;
    var brand = document.querySelector && document.querySelector('.brand');
    if (brand && brand.setAttribute) brand.setAttribute('aria-label', (tx.brandName || 'K-Trip Guide') + ' — ' + tx.brandSub);
    var nav = document.getElementById('langs');
    nav.setAttribute('aria-label', tx.langAria);
    nav.innerHTML = D.langs.map(function (l) {
      return '<button type="button" data-lang="' + l.code + '" lang="' + l.htmlLang + '" aria-pressed="' +
        (l.code === state.lang) + '">' + esc(l.label) + '</button>';
    }).join('');
    var vb = document.getElementById('viewbar');
    if (vb) {
      var vw = tx.view || {}, sh = tx.share || {};
      vb.setAttribute('role', 'group');
      vb.setAttribute('aria-label', vw.aria || 'Screen mode');
      vb.innerHTML = '<span class="viewbar-lbl">' + esc(vw.label || '') + '</span>' +
        '<div class="viewseg" role="group" aria-label="' + esc(vw.aria || 'Screen mode') + '">' +
        [['auto', vw.auto || 'Auto'], ['mobile', vw.mobile || 'Mobile'], ['pc', vw.pc || 'PC']].map(function (o) {
          return '<button type="button" data-view="' + o[0] + '" aria-pressed="' + (state.view === o[0]) + '">' + esc(o[1]) + '</button>';
        }).join('') + '</div>' +
        '<button type="button" class="viewbar-share" data-act="share-qr">🔗 ' + esc(sh.button || 'Share') + '</button>';
    }
  }

  function tabBtn(code, tx) {
    var t = tx.tabs[code], on = state.airport === code;
    return '<button type="button" class="tab" data-airport="' + code + '" aria-pressed="' + on +
      '" aria-label="' + esc(code.toUpperCase() + ' — ' + t.full) + '">' +
      '<span class="tab-code">' + code.toUpperCase() + '</span>' +
      '<span class="tab-city">' + esc(t.city) + '</span></button>';
  }

  function renderTabs() {
    var tx = c(), grp = tx.tabGroups || { seoul: '', jeju: '' };
    return '<nav class="tabs" aria-label="' + esc(tx.airportLabel) + '">' +
      '<div class="tab-group">' +
        (grp.seoul ? '<span class="tab-group-lbl">' + esc(grp.seoul) + '</span>' : '') +
        '<div class="tab-row two">' + tabBtn('icn', tx) + tabBtn('gmp', tx) + '</div>' +
      '</div>' +
      '<div class="tab-group jeju">' +
        (grp.jeju ? '<span class="tab-group-lbl">' + esc(grp.jeju) + '</span>' : '') +
        '<div class="tab-row one">' + tabBtn('cju', tx) + '</div>' +
      '</div>' +
      '</nav>';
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

  /* ---------- Incheon sections ---------- */
  function renderHero() {
    var h = c().hero;
    return '<section class="hero">' +
      '<div class="hero-text">' +
        '<p class="hero-kicker">' + esc(h.kicker) + '</p>' +
        '<h1><span>' + esc(h.h1a) + '</span><span class="h1b">' + esc(h.h1b) + '</span></h1>' +
        '<p class="hero-lead">' + esc(h.lead) + '</p>' +
        '<div class="hero-cta">' +
          '<button type="button" class="btn hero-btn primary" data-scroll="sec-videos">' + esc(c().cta.primary) + '</button>' +
          '<button type="button" class="btn hero-btn ghost2" data-scroll="sec-subway">' + esc(c().cta.secondary) + '</button>' +
        '</div>' +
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
      '<p class="vsteps-sub">' + esc(ui.stepsSub) + '</p><ol class="vsteps">';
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
    var vtx = D.copy[vlang].videos;

    var chips = '<div class="chips vlangs" role="group" aria-label="' + esc(ui.catLabel) + '">' +
      D.videos.nations.map(function (n) {
        var on = n.code === state.vlang;
        return '<button type="button" class="chip vlang" data-vlang="' + n.code + '" aria-pressed="' + on + '" lang="' +
          (n.code === 'zh' ? 'zh-Hans' : n.code) + '"><span class="vflag" aria-hidden="true">' + n.flag + '</span>' +
          esc(n.name) + (n.ready ? '' : '<span class="vsoon">' + esc(ui.soonBadge) + '</span>') + '</button>';
      }).join('') + '</div>';

    var video = nat.ready ? firstVideo(state.vlang) : null;
    var body;
    var vlangAttr = ' lang="' + esc(htmlLangOf(vlang)) + '"';
    if (video && state.vid === video.id) {
      body = '<div class="card vcard"' + vlangAttr + '>' + videoCard(video, vtx, ui, true) +
        '<div class="vlayout">' + renderPlayer(video, vlang) +
        '<div class="vguide">' + renderVideoSteps(vlang, video) + '</div></div></div>';
    } else if (video) {
      body = '<div class="card vcard"' + vlangAttr + '>' + videoCard(video, vtx, ui, false) +
        '<p class="vlocked">' + esc(ui.guideLocked) + '</p></div>';
    } else if (nat.ready) {
      body = '<div class="card vcard"' + vlangAttr + '><div class="vsoonpanel" role="note">' +
        '<h3>' + esc(fmt(ui.inProductionTitle, { name: nat.name })) + '</h3>' +
        '<p>' + esc(fmt(ui.inProductionBody, { name: nat.name })) + '</p>' +
        '<div class="vsooncard"><span class="vplay" aria-hidden="true">▶</span><span class="vtxt">' +
        '<span class="vtitle">' + esc(vtx.videoTitle) + '</span><span class="vmeta">' + esc(vtx.videoMeta) + '</span></span>' +
        '<span class="vsoon">' + esc(ui.soonBadge) + '</span></div></div>' +
        renderVideoSteps(vlang, null) + '</div>';
    } else {
      body = '<div class="card vcard"><div class="vsoonpanel" role="note">' +
        '<h3>' + esc(fmt(ui.upcomingTitle, { name: nat.name })) + '</h3>' +
        '<p>' + esc(fmt(ui.upcomingBody, { name: nat.name })) + '</p>' +
        '<button type="button" class="btn key" data-vlang="en">' + esc(ui.upcomingCta) + '</button></div></div>';
    }

    var next = '<div class="vnext card"><h3>' + esc(ui.nextTitle) + '</h3><ul>' +
      ui.nextList.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';

    return '<section class="sec" id="sec-videos">' +
      '<div class="sec-head"><h2>' + esc(ui.title) + '</h2><p>' + esc(ui.sub) + '</p></div>' +
      chips + body + next + '</section>';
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
      '<a class="btn key" href="' + esc(affUrl(key)) + '" target="_blank" rel="sponsored noopener noreferrer">' + esc(tx[id]) + '</a>' +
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
    var routes = (hub.routes || []).map(function (r) {
      return '<article class="hroute">' +
        '<div class="hroute-head"><span class="hroute-mode">' + esc(r.label) + '</span>' +
        (r.fare ? '<span class="hroute-fare">' + esc(r.fare) + '</span>' : '') + '</div>' +
        (r.time ? '<div class="hroute-time">' + esc(r.time) + '</div>' : '') +
        (r.where ? '<div class="hroute-where">' + esc(r.where) + '</div>' : '') +
        (r.note ? '<p class="hroute-note">' + esc(r.note) + '</p>' : '') + '</article>';
    }).join('');
    var pending = (hub.pending && hub.pending.length) ?
      '<div class="hub-pending"><h4>' + esc(tx.soonTitle) + '</h4><ul>' +
      hub.pending.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul></div>' : '';

    return '<section class="sec" id="sec-hubs">' +
      '<div class="sec-head"><h2>' + esc(tx.title) + '</h2><p>' + esc(tx.sub) + '</p></div>' +
      chips +
      '<article class="card hub-card">' +
        '<div class="hub-head"><h3>' + esc(hub.name) + '</h3><span class="hub-tag">' + esc(hub.tag) + '</span></div>' +
        photoGallery(D.hubs.photos && D.hubs.photos[hid], tx.photoCaptions && tx.photoCaptions[hid], 'two-up hub-gallery') +
        '<p class="hub-lead">' + esc(hub.lead) + '</p>' +
        (hub.notice ? '<div class="banner hub-notice" role="note"><span class="bmark" aria-hidden="true">!</span><span>' + esc(hub.notice) + '</span></div>' : '') +
        '<div class="hroutes">' + routes + '</div>' + pending +
        hubAffiliate(hid) +
        hubExplore(hid) +
      '</article>' +
      '<p class="route-note">' + esc(tx.sourceNote) + '</p>' +
      '</section>';
  }

  /* ---------- Seoul subway transfer diagram ---------- */
  var SUBW = { w: 420, padTop: 12, rowH: 108, x0: 84, x1: 396, lineOff: 48 };
  function subName(k) { var tx = c().subway; return (tx.stations && tx.stations[k]) || k; }
  function estW(t, size) {
    var w = 0;
    for (var i = 0; i < t.length; i++) {
      var ch = t.charCodeAt(i);
      if (ch === 32) w += size * 0.3;
      else if (ch >= 0x1100 && (ch <= 0x11ff || (ch >= 0x2e80 && ch <= 0x9fff) || (ch >= 0xac00 && ch <= 0xd7af) || (ch >= 0xf900 && ch <= 0xfaff) || (ch >= 0xff00 && ch <= 0xffef))) w += size;
      else w += size * 0.56;
    }
    return w;
  }
  function clampTextX(x, text, size) {
    var hw = estW(text, size) / 2;
    var min = 6 + hw, max = SUBW.w - 6 - hw;
    if (min > max) return SUBW.w / 2;
    return Math.max(min, Math.min(max, x));
  }
  function badgeText(k) { var tx = c().subway; return (tx.badges && tx.badges[k]) || k; }
  function badgeW(t) {
    var w = 0;
    for (var i = 0; i < t.length; i++) w += t.charCodeAt(i) > 0x2e80 ? 9.2 : 6.1;
    return Math.max(15, w + 8);
  }
  function badgeRow(keys, cx, cy) {
    var S = D.subway;
    var items = keys.map(function (k) {
      var t = badgeText(k);
      return { k: k, t: t, w: badgeW(t) };
    });
    var total = items.reduce(function (a, b) { return a + b.w; }, 0) + 4 * Math.max(0, items.length - 1);
    var x = cx - total / 2;
    if (x < 6) x = 6;
    if (x + total > SUBW.w - 6) x = SUBW.w - 6 - total;
    var out = [];
    items.forEach(function (it) {
      var fill = (S.badgeColors && S.badgeColors[it.k]) || '#44536B';
      var light = (S.lightBadges || []).indexOf(it.k) >= 0;
      out.push('<g class="sub-badge">' +
        '<rect x="' + r1(x) + '" y="' + r1(cy - 5) + '" width="' + r1(it.w) + '" height="10" rx="5" fill="' + fill + '"/>' +
        '<text x="' + r1(x + it.w / 2) + '" y="' + r1(cy + 3.2) + '" text-anchor="middle" class="sub-bt' + (light ? ' dark' : '') + '">' + esc(it.t) + '</text></g>');
      x += it.w + 4;
    });
    return out.join('');
  }
  function subwaySVG(zoom) {
    var S = D.subway, tx = c().subway;
    var rows = S.lines;
    var h = SUBW.padTop + rows.length * SUBW.rowH + 10;
    var out = [];
    out.push('<svg class="sub-svg' + (zoom ? ' zoom' : '') + '" viewBox="0 0 ' + SUBW.w + ' ' + h + '" role="img" aria-label="' + esc(tx.aria) + '">');
    rows.forEach(function (line, ri) {
      var rowTop = SUBW.padTop + ri * SUBW.rowH;
      var ly = rowTop + SUBW.lineOff;
      var n = line.stations.length;
      var xs = line.stations.map(function (st, j) {
        return n === 1 ? (SUBW.x0 + SUBW.x1) / 2 : SUBW.x0 + (SUBW.x1 - SUBW.x0) * (j / (n - 1));
      });
      out.push('<rect class="sub-band" x="4" y="' + r1(rowTop + 2) + '" width="' + (SUBW.w - 8) + '" height="' + (SUBW.rowH - 6) + '" rx="14"/>');
      var isArex = line.badge === 'AREX';
      out.push('<g class="sub-line-badge"><title>' + esc((tx.lineNames && tx.lineNames[line.id]) || line.badge) + '</title>');
      if (isArex) {
        out.push('<rect x="10" y="' + r1(ly - 12) + '" width="58" height="24" rx="8" fill="' + line.color + '"/>' +
          '<text x="39" y="' + r1(ly + 3.6) + '" text-anchor="middle" class="sub-lb arex">AREX</text>');
      } else {
        var darkNum = line.id === '9';
        out.push('<circle cx="26" cy="' + r1(ly) + '" r="12.5" fill="' + line.color + '"/>' +
          '<text x="26" y="' + r1(ly + 4.6) + '" text-anchor="middle" class="sub-lb' + (darkNum ? ' dark' : '') + '">' + esc(line.badge) + '</text>');
      }
      out.push('</g>');
      out.push('<line x1="' + r1(xs[0]) + '" y1="' + r1(ly) + '" x2="' + r1(xs[n - 1]) + '" y2="' + r1(ly) + '" stroke="' + line.color + '" stroke-width="7" stroke-linecap="round"/>');
      line.stations.forEach(function (st, j) {
        var x = xs[j], up = j % 2 === 0;
        var name = subName(st.s);
        var hint = st.hint ? ((tx.hints && tx.hints[st.hint]) || '') : '';
        var nx = clampTextX(x, name, 11.5);
        var hx = hint ? clampTextX(x, hint, 8.6) : x;
        out.push('<circle class="sub-dot" cx="' + r1(x) + '" cy="' + r1(ly) + '" r="' + (st.x ? 6 : 5) + '" stroke="' + line.color + '"/>');
        if (up) {
          out.push('<text x="' + r1(nx) + '" y="' + r1(ly - 34) + '" text-anchor="middle" class="sub-name">' + esc(name) + '</text>');
          if (hint) out.push('<text x="' + r1(hx) + '" y="' + r1(ly - 23) + '" text-anchor="middle" class="sub-hint">' + esc(hint) + '</text>');
          if (st.x) out.push(badgeRow(st.x, x, ly - 12));
        } else {
          out.push('<text x="' + r1(nx) + '" y="' + r1(ly + 22) + '" text-anchor="middle" class="sub-name">' + esc(name) + '</text>');
          if (hint) out.push('<text x="' + r1(hx) + '" y="' + r1(ly + 33) + '" text-anchor="middle" class="sub-hint">' + esc(hint) + '</text>');
          if (st.x) out.push(badgeRow(st.x, x, ly + 43));
        }
      });
    });
    out.push('</svg>');
    return out.join('');
  }

  function renderSubway() {
    var tx = c().subway;
    var links = (tx.links || []).map(function (l) {
      return '<a class="sub-link" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label) +
        '<span class="hub-link-ar" aria-hidden="true">↗</span></a>';
    }).join('');
    return '<section class="sec" id="sec-subway">' +
      '<div class="sec-head"><h2>' + esc(tx.title) + '</h2><p>' + esc(tx.sub) + '</p></div>' +
      '<div class="card sub-card">' +
        '<div class="sub-top"><span class="sub-note">' + esc(tx.note) + '</span>' +
        '<button type="button" class="btn key sub-zoom-btn" data-act="subway-zoom">' + esc(tx.zoom) + '</button></div>' +
        '<div class="sub-stage">' + subwaySVG(false) + '</div>' +
      '</div>' +
      '<div class="card sub-official"><h3>' + esc(tx.officialTitle) + '</h3><div class="sub-links">' + links + '</div></div>' +
      '</section>';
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
        (it.aff ? '<div class="chk-aff"><a class="hub-link" href="' + esc(affUrl(it.aff)) + '" target="_blank" rel="sponsored noopener noreferrer">' + esc(tx.affLabel) + '<span class="hub-link-ar" aria-hidden="true">↗</span></a></div>' : '') +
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
            '<div class="map-stage">' + mapSVG(term, false) + '</div>' +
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

  function renderSeoul() {
    var tx = c().seoul;
    return '<section class="sec" id="sec-seoul">' +
      '<div class="sec-head"><h2>' + esc(tx.title) + '</h2><p>' + esc(tx.sub) + '</p></div>' +
      cmpTable(tx.cols, tx.colTags, tx.rowLabels, tx.rows, ['var(--key)', 'var(--t2)', 'var(--c-exchange)']) +
      '<div class="quick"><h3>' + esc(tx.quickTitle) + '</h3><ul>' + tx.quick.map(function (q) {
        return '<li>' + esc(q) + '</li>';
      }).join('') + '</ul></div>' +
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
      '<div class="ess-grid">' + tx.items.map(function (it) {
        return '<article class="ess">' +
          '<div class="ess-top"><span class="ess-tag">' + esc(it.tag) + '</span>' +
          '<span class="ess-badge">' + esc(tx.badge) + '</span></div>' +
          '<h3>' + esc(it.title) + '</h3><p>' + esc(it.text) + '</p>' +
          '<a class="btn key" href="' + esc(affUrl(it.key)) + '" target="_blank" rel="sponsored noopener noreferrer">' + esc(it.cta) + '</a></article>';
      }).join('') + '</div>' +
      '<p class="fine">' + esc(tx.disclosure) + '</p>' +
      '</section>';
  }

  function renderIcn() {
    return renderHero() + renderAirportPhotos('icn') + renderJump() + renderVideos() + renderChecklist() + renderMapSection() + renderSeoul() + renderHubs() + renderSubway() + renderTransit() + renderEssentials();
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
    out += renderAirportPhotos(key);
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
        '<p class="hero-lead">' + esc(h.lead) + '</p>' +
        '<div class="hero-cta">' +
          '<button type="button" class="btn hero-btn primary" data-scroll="sec-jeju-spots">' + esc(tx.jump.items[0]) + '</button>' +
          '<button type="button" class="btn hero-btn ghost2" data-scroll="sec-jeju-transport">' + esc(tx.jump.items[1]) + '</button>' +
        '</div>' +
        '<div class="hero-stats">' + h.stats.map(function (s) {
          return '<div class="stat"><div class="stat-big">' + esc(s.big) + '</div><div class="stat-lbl">' + esc(s.label) + '</div></div>';
        }).join('') + '</div>' +
        '<p class="hero-verified">' + CHECK_SM + '<span>' + esc(h.verified) + '</span></p>' +
      '</div>' +
      '<div class="hero-map jeju-art" aria-hidden="true">' + jejuArt() + '</div>' +
      '</section>';
  }

  function renderJejuJump() {
    var j = c().jeju.jump;
    var ids = ['sec-jeju-spots', 'sec-jeju-transport', 'sec-jeju-course', 'sec-jeju-extras'];
    return '<nav class="jump" aria-label="' + esc(j.aria) + '">' + j.items.map(function (label, i) {
      return '<button type="button" class="jump-item" data-scroll="' + ids[i] + '">' + esc(label) + '</button>';
    }).join('') + '</nav>';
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
    var routes = (item.routes || []).map(function (r) {
      return '<article class="hroute">' +
        '<div class="hroute-head"><span class="hroute-mode">' + esc(r.label) + '</span>' +
        (r.fare ? '<span class="hroute-fare">' + esc(r.fare) + '</span>' : '') + '</div>' +
        (r.time ? '<div class="hroute-time">' + esc(r.time) + '</div>' : '') +
        (r.where ? '<div class="hroute-where">' + esc(r.where) + '</div>' : '') +
        (r.note ? '<p class="hroute-note">' + esc(r.note) + '</p>' : '') + '</article>';
    }).join('');
    return '<section class="sec" id="sec-jeju-spots">' +
      '<div class="sec-head"><h2>' + esc(tx.title) + '</h2><p>' + esc(tx.sub) + '</p></div>' +
      picker +
      '<article class="card hub-card jspot-card" id="jspotDetail">' +
        '<div class="hub-head"><h3>' + esc(item.name) + '</h3><span class="hub-tag">' + esc(item.tag) + '</span></div>' +
        '<p class="jspot-area-line">' + esc(item.area) + '</p>' +
        photoGallery(D.jeju.photos && D.jeju.photos[sel], item.photos, 'two-up spot-gallery') +
        '<p class="hub-lead">' + esc(item.lead) + '</p>' +
        (item.notice ? '<div class="banner hub-notice" role="note"><span class="bmark" aria-hidden="true">!</span><span>' + esc(item.notice) + '</span></div>' : '') +
        '<div class="hroutes">' + routes + '</div>' +
        jejuExploreSpot(sel) +
      '</article>' +
      '<p class="route-note">' + esc(tx.sourceNote) + '</p>' +
      '</section>';
  }

  function renderJejuTransport() {
    var tx = c().jeju.transport;
    var gateWord = (c().cju && c().cju.gateWord) || 'GATE';
    var gates = tx.gates.map(function (g) {
      return '<article class="card gate"><div class="gate-no"><span class="gate-word">' + esc(gateWord) + '</span>' + esc(g.gate) + '</div>' +
        '<div class="gate-body"><h3>' + esc(g.title) + '</h3><ul>' + g.rows.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul></div></article>';
    }).join('');
    var areas = tx.areas.map(function (a) {
      return '<article class="jarea">' +
        '<div class="jarea-head"><h4>' + esc(a.dest) + '</h4><span class="jarea-fare">' + esc(a.fare) + '</span></div>' +
        '<div class="jarea-mode">' + esc(a.mode) + '</div>' +
        '<div class="jarea-time">' + esc(a.time) + '</div>' +
        '<div class="jarea-where">' + esc(a.where) + '</div></article>';
    }).join('');
    var notes = tx.notes.map(function (n) {
      return '<article class="card jnote"><h4>' + esc(n.title) + '</h4><ul>' + n.rows.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul></article>';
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

  function renderJejuCourses() {
    var tx = c().jeju.courses;
    return '<section class="sec" id="sec-jeju-course">' +
      '<div class="sec-head"><h2>' + esc(tx.title) + '</h2><p>' + esc(tx.sub) + '</p></div>' +
      '<div class="jcourses">' + tx.items.map(function (it) {
        return '<article class="card jcourse"><h3>' + esc(it.title) + '</h3>' +
          '<div class="jcourse-meta">' + esc(it.meta) + '</div>' +
          '<p class="jcourse-body">' + esc(it.body) + '</p>' +
          '<p class="jcourse-tip">' + esc(it.tip) + '</p></article>';
      }).join('') + '</div></section>';
  }

  function renderJejuExtras() {
    var tx = c().jeju.essentials;
    return '<section class="sec" id="sec-jeju-extras">' +
      '<div class="sec-head"><h2>' + esc(tx.title) + '</h2><p>' + esc(tx.sub) + '</p></div>' +
      '<div class="ess-grid"><article class="ess">' +
        '<div class="ess-top"><span class="ess-tag">' + esc(tx.tag) + '</span><span class="ess-badge">' + esc(tx.badge) + '</span></div>' +
        '<h3>' + esc(tx.itemTitle) + '</h3><p>' + esc(tx.itemText) + '</p>' +
        '<a class="btn key" href="' + esc(affUrl('esim')) + '" target="_blank" rel="sponsored noopener noreferrer">' + esc(tx.cta) + '</a></article></div>' +
      '<p class="fine">' + esc(tx.disclosure) + '</p></section>';
  }

  function renderJeju() {
    return renderJejuHero() + renderAirportPhotos('cju') + renderJejuJump() + renderJejuSpots() + renderJejuTransport() + renderJejuCourses() + renderJejuExtras();
  }

  function renderPhotoCredits() {
    var pc = D.photoCredits || [];
    if (!pc.length) return '';
    var tx = c().photoCredits || {};
    return '<details class="foot-src foot-credits"><summary>' + esc(tx.title || 'Photo credits') + '</summary>' +
      '<p class="credit-note">' + esc(tx.note || '') + '</p><ul>' + pc.map(function (p) {
        var label = p.slot + ' — ' + p.author + ' · ' + p.license;
        return '<li>' + (p.url ? '<a href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(label) + '</a>' : esc(label)) + '</li>';
      }).join('') + '</ul></details>';
  }

  function renderFooter() {
    var tx = c().footer, sh = c().share || {};
    return '<div class="foot-brand">' + esc((c().brandName || 'K-Trip Guide') + ' — ' + c().brandSub) + '</div>' +
      '<p class="foot-verified">' + esc(tx.verified) + '</p>' +
      '<div class="share-row">' +
        '<button type="button" class="btn share-btn key" data-act="share-copy">' + esc(sh.copy || 'Copy link') + '</button>' +
        '<button type="button" class="btn share-btn ghost" data-act="share-native">' + esc(sh.native || 'Share') + '</button>' +
        '<button type="button" class="btn share-btn ghost" data-act="share-qr">' + esc(sh.qr || 'QR code') + '</button>' +
      '</div>' +
      '<details class="foot-src"><summary>' + esc(tx.sourcesTitle) + '</summary><ul>' +
      D.sources.map(function (s) {
        return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.name) + '</a></li>';
      }).join('') + '</ul></details>' +
      renderPhotoCredits() +
      '<p class="foot-fine">' + esc(tx.disclosure) + '</p>' +
      '<p class="foot-fine">' + esc(tx.preview) + '</p>';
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

  function renderMain() {
    var app = document.getElementById('app');
    var keep = state.skipCapture ? null : capturePlayer();
    state.skipCapture = false;
    if (keep) { state.vt = keep.t; state.vplaying = keep.playing; }
    var html = renderTabs();
    if (state.airport !== 'cju') html += renderHubNav();
    html += state.airport === 'icn' ? renderIcn() : (state.airport === 'gmp' ? renderOther('gmp') : renderJeju());
    app.innerHTML = html;
    bindPlayer();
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
    var panel = modal.querySelector('.modal-panel');
    if (panel) panel.classList.add('panel-card');
  }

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
      ta.value = SITE_URL;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '-1000px'; ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select(); ta.setSelectionRange(0, SITE_URL.length);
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
        navigator.share({ title: c().meta.title, text: sh.text || '', url: SITE_URL }).catch(function (e) {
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
        '<div class="qr-frame"><img class="qr-img" id="shareQr" src="' + QR_SRC + '" alt="' + esc((sh.qrTitle || 'QR code') + ' — ' + SITE_URL) + '"></div>' +
        '<p class="qr-note">' + esc(sh.qrNote || '') + '</p>' +
        '<div class="share-url"><span class="share-url-lbl">' + esc(sh.urlLabel || 'Link') + '</span>' +
        '<span class="share-url-val" id="shareUrl">' + esc(SITE_URL) + '</span></div>' +
        '<div class="share-modal-btns">' +
          '<button type="button" class="btn key" data-act="share-copy">' + esc(sh.copy || 'Copy link') + '</button>' +
          '<button type="button" class="btn ghost" data-act="share-native">' + esc(sh.native || 'Share') + '</button>' +
        '</div>' +
      '</div>');
    var panel = modal.querySelector('.modal-panel');
    if (panel) panel.classList.add('panel-share');
  }
  function openSubwayModal() {
    var tx = c().subway;
    openModal('<div class="modal-head"><h3>' + esc(tx.title) + '</h3>' +
      '<button type="button" class="btn ghost" data-act="modal-close">' + esc(tx.close) + '</button></div>' +
      '<div class="sub-zoom">' + subwaySVG(true) + '</div>');
    var panel = modal.querySelector('.modal-panel');
    if (panel) panel.classList.add('panel-wide');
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

  var CLICK_SEL = '[data-lang],[data-view],[data-airport],[data-terminal],[data-cat],[data-chk],[data-loc],[data-scroll],[data-act],[data-card],[data-cta],[data-vlang],[data-video],[data-seek],[data-hub],[data-spot]';

  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest(CLICK_SEL) : null;
    if (!el) return;
    var d = el.dataset || {};
    if (d.view) {
      if (VIEWS.indexOf(d.view) >= 0 && d.view !== state.view) {
        state.view = d.view; ssSet(SESSION.view, d.view);
        applyView(); renderHeader();
      }
      return;
    }
    if (d.lang) {
      if (d.lang !== state.lang) {
        state.lang = d.lang; ssSet(SESSION.lang, d.lang);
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
      if (d.airport !== state.airport) {
        state.airport = d.airport; ssSet(SESSION.airport, d.airport);
        state.sel = null; state.cat = 'all'; ssSet(SESSION.cat, 'all');
        if (state.airport === 'cju' && !(c().jeju.spots.items[state.spot])) state.spot = JEJU_ORDER[0];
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
    if (d.act === 'subway-zoom') { openSubwayModal(); return; }
    if (d.act === 'share-qr') { openShareModal(); return; }
    if (d.act === 'share-copy') { copyLink(); return; }
    if (d.act === 'share-native') { shareNative(); return; }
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

  applyView();
  window.addEventListener('resize', function () { applyView(); });
  window.addEventListener('orientationchange', function () { setTimeout(applyView, 50); });
  render();
})();
