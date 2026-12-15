// Hűtő app – V7 Főzés mód
// Teljes képernyős, lépésenkénti főzés:
//  - Előkészítés (mise en place): adagállító + pipálható hozzávalólista a hűtő állapotával
//  - Lépésenként: a lépésben említett hozzávalók mennyisége az adagra átszámolva, a szövegben lévő
//    mennyiségek is átszámolva, az időtartamokból egy koppintással induló időzítő
//  - Több párhuzamos időzítő, a kijelző lezárása / az ablak bezárása után is pontos (záró időpontot tárolunk)
//  - V7.3: a felolvasás és a hangvezérlés kikerült (iPhone-on lefagyasztotta az appot); helyette „Részletes” kapcsoló
//  - Ébren tartott kijelző, folytatás ott, ahol abbahagytad, lépéslista, betűméret
// Belépési pont: App.cookMode(recept, ctx). A ctx-et az app.js adja (esc, ingName, toast, have, onFinish…).
(function () {
  'use strict';
  const KEY = 'hutoapp.cook';
  const MAXAGE = 12 * 3600 * 1000; // ennél régebbi félbehagyott főzést nem folytatunk
  let sess = load();               // { id, step, srv, prep, checked, timers, at }
  let ctxLast = null;              // az utolsó ctx (a lebegő időzítőből újranyitáshoz)
  let open = null;                 // a nyitott főzés mód vezérlője (draw, tick)
  let ticker = null;
  let pref = loadPref();           // { fs, detail }

  function load() { try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && Date.now() - (s.at || 0) < MAXAGE) return s; } catch (e) { /* */ } return null; }
  function save() { try { if (sess) { sess.at = Date.now(); localStorage.setItem(KEY, JSON.stringify(sess)); } else localStorage.removeItem(KEY); } catch (e) { /* */ } }
  function loadPref() { try { return JSON.parse(localStorage.getItem(KEY + '.pref') || '{}') || {}; } catch (e) { return {}; } }
  function savePref() { try { localStorage.setItem(KEY + '.pref', JSON.stringify(pref)); } catch (e) { /* */ } }

  // ---------- Szövegelemzés ----------
  // karakterenként ékezet nélküli kisbetű (a hossz megmarad, így a pozíciók az eredeti szövegre is jók)
  function fold(s) {
    let o = '';
    for (let k = 0; k < s.length; k++) { const c = s[k].normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); o += c.length === 1 ? c : s[k].toLowerCase(); }
    return o;
  }
  const LETTER = /[a-z0-9áéíóöőúüű]/i;
  const STOP = ['friss', 'fott', 'sult', 'feher', 'piros', 'zold', 'sarga', 'edes', 'csipos', 'szaraz', 'fustolt', 'reszelt', 'apro', 'nagy', 'kis', 'fagyasztott',
    'konzerv', 'teljes', 'kiorlesu', 'extra', 'szuz', 'hazi', 'oras', 'darabolt', 'szeletelt', 'morzsolt', 'tartos', 'zsiros', 'fele', 'uht', 'sovany', 'egesz'];
  // egy hozzávaló keresőtövei: a név szavai (és a 4+ betűs bolti nevek) az utolsó betű nélkül (hagyma → hagym: hagymát, hagymával);
  // összetett szónál az eleje (csirkecomb → csirk) és az ismert utótag (comb) is; a nagyon rövid neveket (só, tej, vaj) ékezettel keressük
  const TAILS = ['comb', 'mell', 'hus', 'repa', 'gyoker', 'tok', 'konzerv', 'pehely', 'kolbasz', 'sajt', 'liszt', 'olaj', 'paprika', 'hagyma', 'teszta', 'rizs', 'bab', 'lencse'];
  function stemsFor(k, name) {
    const ing = App.ingredientByKey ? App.ingredientByKey(k) : null;
    const raw = String(name).replace(/\(.*?\)/g, ' ').toLowerCase().split(/[^a-záéíóöőúüű]+/)
      .concat(ing && ing.aliases ? ing.aliases.map(function (a) { return a.replace(/^\*/, '').toLowerCase(); }).filter(function (a) { return a.length >= 4 && a.indexOf(' ') === -1; }) : []);
    const out = [];
    function add(st, acc) { if (!out.some(function (o) { return o.st === st; })) out.push({ st: st, acc: acc }); }
    raw.forEach(function (w0) {
      const w = fold(w0);
      if (!w || STOP.indexOf(w) !== -1 || w.length < 2) return;
      if (w.length <= 3) { add(w0, true); return; }
      add(w.length <= 4 ? w : w.slice(0, w.length - 1), false);
      if (w.length >= 8) {
        add(w.slice(0, 5), false);
        TAILS.forEach(function (t) { if (w.length > t.length + 2 && w.slice(-t.length) === t) add(t, false); });
      }
    });
    if (fold(String(name)).trim() === 'so') add('sóz', 'mid');
    return out;
  }
  // a lépésben említett hozzávalók: [{ s, e, idx }] (a szó végéig), átfedésnél a hosszabb/konkrétabb tő nyer
  function findIngs(text, r, names) {
    const f = fold(text), lo = text.toLowerCase();
    const hits = [];
    r.ing.forEach(function (i, idx) {
      stemsFor(i.k, names[idx]).forEach(function (o) {
        const st = o.st, hay = o.acc ? lo : f;
        let p = hay.indexOf(st);
        while (p !== -1) {
          const before = p ? hay[p - 1] : ' ';
          // szó elején kezdődjön (a „sóz” bárhol: megsózod); a rövid tövek után ne jöjjön más szó (sok, sor, tejföl)
          if ((o.acc === 'mid' || !LETTER.test(before)) && !(st.length <= 3 && /^(sok|sor|sót[eé]t|tejf|tejsz|rákerül|rárak|húsz|babér|tokaj)/.test(lo.slice(p, p + 7)))) {
            let s = p; while (o.acc === 'mid' && s > 0 && LETTER.test(text[s - 1])) s--;
            let e = p + st.length; while (e < f.length && LETTER.test(text[e])) e++;
            hits.push({ s: s, e: e, idx: idx, len: st.length });
          }
          p = hay.indexOf(st, p + 1);
        }
      });
    });
    hits.sort(function (a, b) { return a.s - b.s || b.len - a.len; });
    const keep = [];
    hits.forEach(function (h) { const last = keep[keep.length - 1]; if (last && h.s < last.e) return; keep.push(h); });
    return keep;
  }
  // időtartamok: „8–10 percig”, „fél órát”, „1,5 óra”, „egy-két perc”
  const WNUM = { egy: 1, ket: 2, ketto: 2, harom: 3, negy: 4, ot: 5, hat: 6, het: 7, nyolc: 8, kilenc: 9, tiz: 10, tizenot: 15, husz: 20, huszonot: 25, harminc: 30, negyven: 40, negyvenot: 45, otven: 50, hatvan: 60, fel: 0.5, negyed: 0.25, haromnegyed: 0.75 };
  const NUMP = '(\\d+(?:[.,]\\d+)?|tizenot|huszonot|negyvenot|haromnegyed|egy|ketto|ket|harom|negy|ot|hat|het|nyolc|kilenc|tiz|husz|harminc|negyven|otven|hatvan|fel|negyed)';
  const TIME_RE = new RegExp('(^|[^a-z0-9])' + NUMP + '(?:\\s*[–-]\\s*' + NUMP + ')?\\s*(?:-\\s*)?(masodperc|perc|ora)(?![a-z]*(?:szor|nyi\\b))', 'g');
  function toN(t) { return WNUM[t] !== undefined ? WNUM[t] : parseFloat(t.replace(',', '.')); }
  function findTimes(text) {
    const f = fold(text);
    const out = [];
    let m;
    TIME_RE.lastIndex = 0;
    while ((m = TIME_RE.exec(f))) {
      const lo = toN(m[2]), unit = m[4];
      if (!(lo > 0)) continue;
      const mul = unit === 'ora' ? 3600 : unit === 'perc' ? 60 : 1;
      const sec = Math.round(lo * mul);
      if (sec < 20 || sec > 12 * 3600) continue;
      const s = m.index + m[1].length;
      let e = TIME_RE.lastIndex; while (e < f.length && LETTER.test(text[e])) e++;
      // címke: a tagmondat, amiben az idő szerepel (pl. „3–4 percig kevergetve főzöd”)
      // elsősorban az időtől a tagmondat végéig („3–4 perc alatt üvegesre párolod”), ha az túl rövid, a tagmondat eleje is
      let a = Math.max(text.lastIndexOf(',', s), text.lastIndexOf('.', s - 1), text.lastIndexOf(';', s), text.lastIndexOf('(', s), text.lastIndexOf(')', s)) + 1;
      let b = text.slice(e).search(/[,.;()]/); b = b === -1 ? text.length : e + b;
      let label = text.slice(s, b).trim();
      if (label.split(/\s+/).length < 3) label = text.slice(a, b).trim();
      label = label.replace(/^(és|majd|aztán|végül|utána)\s+/i, '');
      if (label.length > 48) label = label.slice(0, 46).replace(/\s+\S*$/, '') + '…';
      out.push({ s: s, e: e, sec: sec, txt: text.slice(s, e), label: label.charAt(0).toUpperCase() + label.slice(1) });
    }
    return out;
  }
  // a lépés szövegében lévő mennyiségek átszámolása (időt, hőfokot nem)
  const AMT_RE = /(\d+(?:[.,]\d+)?|[½¼¾])(?:\s*[–-]\s*(\d+(?:[.,]\d+)?))?\s*(dkg|kg|g|dl|ml|l|ek|tk|db|gerezd|csésze|bögre|szelet|fej|marék)(?![a-záéíóöőúüű])/g;

  // lépés → { html, plain, ings:[idx], times:[...] }
  function analyse(r, i, factor, ctx, names, alt) {
    const text = alt || r.steps[i];
    const ings = findIngs(text, r, names);
    const times = findTimes(text);
    const marks = ings.map(function (h) { return { s: h.s, e: h.e, t: 'i', idx: h.idx }; })
      .concat(times.map(function (t, k) { return { s: t.s, e: t.e, t: 't', k: k }; }))
      .sort(function (a, b) { return a.s - b.s; });
    let html = '', plain = '', pos = 0;
    function plainSeg(seg) {
      if (Math.abs(factor - 1) < 1e-9) { html += ctx.esc(seg); plain += seg; return; }
      let last = 0;
      seg.replace(AMT_RE, function (m, a, b, unit, off) {
        const sc = App.scaleAmount(m, factor);
        html += ctx.esc(seg.slice(last, off)) + '<b class="cm-amt" title="Eredetileg: ' + ctx.esc(m) + '">' + ctx.esc(sc) + '</b>';
        plain += seg.slice(last, off) + sc; last = off + m.length; return m;
      });
      html += ctx.esc(seg.slice(last)); plain += seg.slice(last);
    }
    marks.forEach(function (mk) {
      if (mk.s < pos) return;
      plainSeg(text.slice(pos, mk.s));
      const w = text.slice(mk.s, mk.e);
      html += mk.t === 'i' ? '<mark class="cm-ing">' + ctx.esc(w) + '</mark>' : '<button class="cm-tlink" data-ct="' + mk.k + '" aria-label="Időzítő: ' + ctx.esc(w) + '">' + ctx.esc(w) + '<i class="cm-tl-ico" aria-hidden="true">' + App.ico('timer', 13) + '</i></button>';
      plain += w; pos = mk.e;
    });
    plainSeg(text.slice(pos));
    const idxs = [];
    ings.forEach(function (h) { if (idxs.indexOf(h.idx) === -1) idxs.push(h.idx); });
    return { html: html, plain: plain, ings: idxs, times: times };
  }
  App.cookAnalyse = function (r, i, factor, ctx) { // tesztekhez
    ctx = ctx || { esc: function (s) { return s; } };
    const names = r.ing.map(function (x) { const g = App.ingredientByKey(x.k); return g ? g.name : x.k; });
    return analyse(r, i, factor || 1, ctx, names);
  };
  App.cookFindTimes = findTimes;

  // ---------- V7.13: részletes lépésleírások (js/data/recipes-detailed-*.js) ----------
  // A részletes változat csak akkor él, ha pontosan annyi lépése van, mint az egyszerűnek; különben az egyszerű szöveg jön.
  App.detailedSteps = function (r) {
    const d = r && App.RECIPE_DETAILED && App.RECIPE_DETAILED[r.id];
    if (!d || !r.steps || d.length !== r.steps.length) return null;
    return d.every(function (x) { return x && typeof x.t === 'string' && x.t.trim(); }) ? d : null;
  };
  App.hasDetailed = function (r) { return !!App.detailedSteps(r); };
  // a Részletes kapcsoló állása közös a főzés módban és a receptablakban; ha még nem állítottad, kezdő szinten be van kapcsolva
  App.cookDetailOn = function (beginner) { return pref.detail === undefined ? !!beginner : !!pref.detail; };
  App.setCookDetail = function (on) { pref.detail = !!on; savePref(); };
  // az „Ehhez kell · Láng · Mikor kész?” sor a részletes adatból (ahol nincs megadva, a becslés marad)
  function coachFrom(d, est) {
    const out = [];
    const pick = function (k) { return est.filter(function (x) { return x.k === k; })[0]; };
    if (d.eszkoz) out.push({ k: 'tool', t: 'Ehhez kell', x: d.eszkoz }); else if (pick('tool')) out.push(pick('tool'));
    if (d.lang) out.push({ k: 'heat', t: /^Sütő/.test(d.lang) ? 'Sütő' : 'Láng', x: d.lang.replace(/^Sütő:\s*/, '') }); else if (pick('heat')) out.push(pick('heat'));
    if (d.kesz) out.push({ k: 'until', t: 'Mikor kész?', x: d.kesz }); else if (pick('until')) out.push(pick('until'));
    return out;
  }

  // ---------- Időzítők ----------
  function fmtClock(sec) { const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s2 = sec % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s2).padStart(2, '0'); }
  function fmtDur(sec) { return App.fmtDur ? App.fmtDur(sec) : Math.round(sec / 60) + ' perc'; }
  function left(t) { return t.paused !== undefined && t.paused !== null ? t.paused : Math.max(0, Math.round((t.end - Date.now()) / 1000)); }
  function running() { return sess && sess.timers ? sess.timers.filter(function (t) { return !t.done; }) : []; }
  function startTimer(step, sec, label, k) {
    if (!sess) return;
    sess.timers = sess.timers || [];
    const id = 't' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    sess.timers.push({ id: id, step: step, k: k, sec: sec, end: Date.now() + sec * 1000, label: label });
    save(); ensureTicker(); askNotify();
    if (ctxLast) ctxLast.toast('Időzítő indult: ' + fmtDur(sec));
    return id;
  }
  function ensureTicker() { if (!ticker && running().length) ticker = setInterval(tick, 1000); pill(); }
  function tick() {
    const run = running();
    run.forEach(function (t) {
      if (t.paused !== undefined && t.paused !== null) return;
      if (Date.now() >= t.end) { t.done = true; t.rang = t.last = Date.now(); save(); ring(t); }
    });
    // V7.5: finom jelzés – egy halk hang és rövid rezgés; ha nem nyugtázod, 45 mp múlva még egyszer, aztán csend. 10 perc után magától eltűnik
    if (sess && sess.timers) sess.timers = sess.timers.filter(function (t) { return !(t.done && Date.now() - (t.rang || 0) > 600000); });
    (sess && sess.timers || []).forEach(function (t) {
      if (t.done && !t.ack && !t.rem && Date.now() - t.rang > 45000) { t.rem = true; beep(1); if (navigator.vibrate) navigator.vibrate(120); }
    });
    if (open) open.tick(); else pill();
    if (!running().length && !(sess && sess.timers || []).some(function (t) { return t.done && !t.ack; })) { clearInterval(ticker); ticker = null; pill(); }
  }
  let ac = null;
  function beep(times) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      ac = ac || new AC(); if (ac.state === 'suspended') ac.resume();
      for (let k = 0; k < (times || 3); k++) {
        [0, 0.18].forEach(function (d) {
          const t0 = ac.currentTime + k * 0.9 + d;
          const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = d ? 988 : 659; o.connect(g); g.connect(ac.destination);
          g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.12, t0 + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.5);
          o.start(t0); o.stop(t0 + 0.55);
        });
      }
    } catch (e) { /* hang nélkül is jó */ }
  }
  function ring(t) {
    beep(1);
    if (navigator.vibrate) navigator.vibrate(180);
    const r = recipeOf(sess && sess.id);
    const msg = (t.step >= 0 ? (t.step + 1) + '. lépés: ' : '') + t.label;
    if (ctxLast && !open) ctxLast.toast('Lejárt az időzítő · ' + msg);
    if (document.hidden && 'Notification' in window && Notification.permission === 'granted' && navigator.serviceWorker) {
      navigator.serviceWorker.ready.then(function (reg) {
        reg.showNotification('Lejárt az időzítő', { body: (r ? r.name + ' · ' : '') + msg, tag: 'cook-' + t.id, renotify: true, vibrate: [180], icon: 'icons/icon-192.png' });
      }).catch(function () { /* */ });
    }
  }
  function askNotify() {
    try { if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission(); } catch (e) { /* */ }
  }
  function recipeOf(id) { return id ? (App.RECIPES || []).find(function (x) { return x.id === id; }) : null; }

  // Lebegő időzítő-pirula, ha a főzés mód zárva van, de fut (vagy csörög) időzítő
  function pill() {
    let el = document.getElementById('cook-pill');
    const run = running();
    const ringing = sess && (sess.timers || []).filter(function (t) { return t.done && !t.ack; });
    if (open || !sess || (!run.length && !(ringing && ringing.length))) { if (el) el.remove(); return; }
    if (!el) {
      el = document.createElement('button'); el.id = 'cook-pill'; el.className = 'cook-pill';
      el.onclick = function () { const r = recipeOf(sess && sess.id); if (r && ctxLast) App.cookMode(r, ctxLast); };
      document.body.appendChild(el);
    }
    const next = run.slice().sort(function (a, b) { return left(a) - left(b); })[0];
    const r = recipeOf(sess.id);
    el.classList.toggle('ringing', !!(ringing && ringing.length));
    el.innerHTML = App.ico('timer', 18) + '<b>' + (ringing && ringing.length ? 'Lejárt' : fmtClock(left(next))) + '</b><span>' + (r ? escTxt(r.name) : 'Főzés') + (run.length > 1 ? ' · ' + run.length + ' időzítő' : '') + '</span>';
  }
  function escTxt(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }


  // ---------- A főzés mód ----------
  App.cookMode = function (r, ctx) {
    if (open) open.close(true);
    ctxLast = ctx;
    const names = r.ing.map(function (x) { return ctx.ingName(x.k); });
    // folytatás, ha ugyanezt a receptet főzted (12 órán belül); másik receptnél az új főzés kezdődik
    if (!sess || sess.id !== r.id) {
      const prevRun = running().length;
      sess = { id: r.id, step: 0, srv: ctx.servings || r.servings, prep: true, checked: [], timers: prevRun ? sess.timers.filter(function (t) { return !t.done; }) : [] };
      save();
    }
    let lock = null, drawer = false;
    const ov = document.createElement('dialog');
    ov.className = 'cookmode'; ov.setAttribute('aria-label', r.name + ' – főzés mód');
    document.body.appendChild(ov);
    ov.addEventListener('cancel', function (e) { e.preventDefault(); if (drawer) { drawer = false; draw(0); } else close(); });
    ov.showModal();
    requestLock();
    document.addEventListener('visibilitychange', onVis);
    document.addEventListener('keydown', key);

    function requestLock() { try { if (navigator.wakeLock && !lock) navigator.wakeLock.request('screen').then(function (l) { lock = l; l.addEventListener('release', function () { lock = null; }); }).catch(function () {}); } catch (e) { /* nem támogatott */ } }
    function onVis() { if (!document.hidden) { requestLock(); tick(); } }
    function close(silent) {
      try { if (lock) lock.release(); } catch (e) { /* */ }
      document.removeEventListener('visibilitychange', onVis); document.removeEventListener('keydown', key);
      const tt = document.getElementById('toast'); if (tt && ov.contains(tt)) document.body.appendChild(tt); // a közös értesítősáv ne vesszen el az ablakkal
      if (ov.open) ov.close(); ov.remove(); open = null;
      save(); ensureTicker(); pill();
      if (!silent && running().length && ctx.toast) ctx.toast('Az időzítők tovább futnak, lent látod őket');
    }
    function finish() {
      const srv = sess.srv;
      sess = null; save();
      close(true);
      if (ticker) { clearInterval(ticker); ticker = null; }
      pill();
      ctx.onFinish(r, srv);
    }
    function key(e) {
      if (drawer || e.target.closest && e.target.closest('input, textarea')) return;
      if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1);
    }
    const n = r.steps.length;
    function factor() { return sess.srv / r.servings; }
    function go(d) {
      if (sess.prep) { if (d > 0) { sess.prep = false; sess.step = 0; save(); draw(1); } return; }
      const j = sess.step + d;
      if (j < 0) { sess.prep = true; save(); draw(-1); return; }
      if (j > n - 1) return;
      sess.step = j; save(); draw(d);
    }

    // --- rajzolás ---
    function timersHtml() {
      // V7.5: felül csak a futó időzítők; a lejártak finom jelzésként alul jelennek meg (doneHtml)
      const ts = (sess.timers || []).filter(function (t) { return !t.ack && !t.done; });
      if (!ts.length) return '';
      return '<div class="cm-timers" role="list">' + ts.map(function (t) {
        const l = left(t), done = t.done, paused = t.paused !== undefined && t.paused !== null;
        const p = done ? 100 : Math.round((1 - l / t.sec) * 100);
        return '<div class="cm-timer' + (done ? ' done' : '') + (paused ? ' paused' : '') + '" role="listitem" data-tid="' + t.id + '">' +
          '<button class="cm-t-main" data-ta="jump" aria-label="Ugrás a lépéshez"><span class="ct-ring" style="--p:' + p + '">' + App.ico('timer', 16) + '</span>' +
          '<span class="cm-t-txt"><b class="cm-t-left">' + (done ? 'Lejárt' : fmtClock(l)) + '</b><small>' + (t.step >= 0 ? (t.step + 1) + '. lépés · ' : '') + ctx.esc(t.label) + '</small></span></button>' +
          (done ? '<button class="btn primary cm-t-btn" data-ta="ack">Rendben</button>' :
            '<button class="cm-t-act" data-ta="pause" aria-label="' + (paused ? 'Folytatás' : 'Szünet') + '">' + (paused ? App.ico('play', 16) : App.ico('pause', 16)) + '</button>' +
            '<button class="cm-t-act" data-ta="plus" aria-label="Plusz egy perc">+1</button>' +
            '<button class="cm-t-act" data-ta="stop" aria-label="Leállítás">' + App.ico('x', 16) + '</button>') + '</div>';
      }).join('') + '</div>';
    }
    // lejárt időzítő: halk, alul megjelenő sáv; koppintásra a lépéshez ugrik, az x elrejti
    function doneHtml() {
      const ts = (sess.timers || []).filter(function (t) { return !t.ack && t.done; });
      return ts.map(function (t) {
        return '<div class="cm-dn" data-tid="' + t.id + '" role="status"><button class="cm-dn-main" data-ta="jumpack"><span class="cm-dn-ico">' + App.ico('timer', 16) + '</span>' +
          '<span class="grow"><b>Lejárt az idő</b><small>' + (t.step >= 0 ? (t.step + 1) + '. lépés · ' : '') + ctx.esc(t.label) + '</small></span>' +
          (t.step >= 0 && t.step !== sess.step ? '<span class="cm-dn-go">Ugrás ' + App.ico('arrowR', 13) + '</span>' : '') + '</button>' +
          '<button class="cm-dn-x" data-ta="ack" aria-label="Rendben">' + App.ico('check', 16) + '</button></div>';
      }).join('');
    }
    function ingChip(idx, have) {
      const i = r.ing[idx];
      const ok = have[i.k];
      return '<span class="cm-chip' + (ok ? '' : i.opt ? ' opt' : ' miss') + '"><b>' + ctx.esc(names[idx].replace(/\s*\(.*?\)/g, '')) + '</b>' + ctx.esc(App.scaleAmount(i.a, factor())) + '</span>';
    }
    function prepHtml() {
      const have = ctx.have();
      const missing = r.ing.filter(function (i) { return !i.opt && !have[i.k]; }).length;
      const allTimes = r.steps.reduce(function (a, s) { return a + findTimes(s).length; }, 0);
      const checked = sess.checked || [];
      return '<div class="cm-card cm-prep">' +
        '<div class="cm-num">Előkészítés</div>' +
        '<h2 class="cm-h">Készítsd ki, ami kell</h2>' +
        // V7.3: az adagállító sora mindig ugyanakkora (nincs „eredeti N adagos” megjegyzés)
        '<div class="cm-srv"><span class="grow">Adag</span>' +
        '<button class="btn" data-cm="srv-" aria-label="Kevesebb adag"' + (sess.srv <= 1 ? ' disabled' : '') + '>−</button><b class="cm-srv-n">' + sess.srv + ' fő</b>' +
        '<button class="btn" data-cm="srv+" aria-label="Több adag"' + (sess.srv >= 30 ? ' disabled' : '') + '>+</button></div>' +
        '<ul class="cm-mise">' + r.ing.map(function (i, idx) {
          const on = checked.indexOf(idx) !== -1, ok = have[i.k];
          const amt = App.scaleAmount(i.a, factor()), cls = [!ok && !i.opt ? 'cm-nohave' : '', String(amt).length > 14 ? 'long' : ''].filter(Boolean).join(' ');
          return '<li' + (cls ? ' class="' + cls + '"' : '') + '><label><input type="checkbox" data-chk="' + idx + '"' + (on ? ' checked' : '') + '><span class="grow">' + ctx.esc(names[idx]) +
            (i.opt ? ' <small>elhagyható</small>' : '') + '</span><b data-amt="' + idx + '">' + ctx.esc(App.scaleAmount(i.a, factor())) + '</b></label></li>';
        }).join('') + '</ul>' +
        '<div class="cm-meta">' + App.ico('clock', 15) + ' kb. ' + ctx.esc(ctx.fmtTime ? ctx.fmtTime(r.time) : r.time + ' perc') + ' · ' + n + ' lépés' + (allTimes ? ' · ' + allTimes + ' időzítő' : '') +
        (missing ? ' · <span class="cm-miss">' + missing + ' hozzávaló hiányzik</span>' : '') + '</div>' +
        '<button class="cm-link" data-cm="log">Már megfőztem, csak rögzítem</button>' +
        '</div>';
    }
    function stepHtml(d) {
      const i = sess.step;
      // V7.13: ha van részletes leírás, bekapcsolt Részletesnél az jön (ugyanazok az idők és mennyiségek, így az időzítők is ugyanazok)
      const dd = detailOn() && App.detailedSteps(r) ? App.detailedSteps(r)[i] : null;
      const a = analyse(r, i, factor(), ctx, names, dd ? dd.t : null);
      const have = ctx.have();
      const tips = (ctx.tips || []).filter(function (t) { return t.re.test(r.steps[i]); });
      const nextTxt = i < n - 1 ? r.steps[i + 1] : '';
      const tm = a.times.map(function (t, k) { return tbtnHtml(i, k, t); }).join('');
      // V7.2: a lépés műveletét mutató kis mozgó rajz (vágás, főzés, pirítás, sütés…)
      const art = App.cookArt ? App.cookArt(r.steps[i], r) : null;
      // V7.3: „Részletes” mód – a lépésben előforduló fogások kezdőknek is érthető magyarázata
      // (a részletes szöveg már elmondja, ezért mellette nem ismételjük a szószedetet)
      const det = !dd && detailOn() && App.cookDetails ? App.cookDetails(r.steps[i], r) : [];
      // V7.7: kezdőknek bővebben: eszközök, láng, mikor kész, és a hosszú lépés részekre bontva
      const est = detailOn() && App.cookCoach ? App.cookCoach(r.steps[i], r) : [];
      const coach = dd ? coachFrom(dd, est) : est;
      const parts = !dd && detailOn() && App.cookSentences ? App.cookSentences(a.html) : [];
      return '<div class="cm-card' + (d > 0 ? ' in-r' : d < 0 ? ' in-l' : '') + '">' +
        (art ? '<div class="cm-art" aria-hidden="true">' + art.svg + '<span class="ca-cap">' + art.name + '</span>' + (art.alsoName ? '<span class="ca-also">+ ' + art.alsoName + '</span>' : '') + '</div>' : '') +
        '<div class="cm-num">' + (i + 1) + '. lépés <span>/ ' + n + '</span></div>' +
        (parts.length > 1 ? '<ol class="cm-txt cm-sub">' + parts.map(function (p) { return '<li data-sub role="checkbox" aria-checked="false" tabindex="0"><i>' + App.ico('check', 13) + '</i><span>' + p + '</span></li>'; }).join('') + '</ol>' : '<p class="cm-txt' + (dd ? ' cm-long' : '') + '">' + a.html + '</p>') +
        // V7.3: az időzítő közvetlenül a szöveg alatt, nagy gombként (eddig a hozzávalók alá csúszott)
        (tm ? '<div class="cm-tbtns">' + tm + '</div>' : '') +
        (coach.length ? '<div class="cm-coach">' + coach.map(function (x) { return '<div class="cm-co cm-co-' + x.k + '">' + App.ico({ tool: 'cutlery', heat: 'flame', until: 'check' }[x.k], 16) + '<span><b>' + ctx.esc(x.t) + '</b>' + ctx.esc(x.x) + '</span></div>'; }).join('') + '</div>' : '') +
        (det.length ? '<div class="cm-detail-box"><div class="cm-lab">' + App.ico('bulb', 14) + ' Hogyan csináld?</div>' + det.map(function (x) {
          return '<p>' + (x.t ? '<b>' + ctx.esc(x.t) + ':</b> ' : '') + ctx.esc(x.x) + '</p>';
        }).join('') + '</div>' : '') +
        (a.ings.length ? '<div class="cm-need"><div class="cm-lab">Kell hozzá</div><div class="cm-chips">' + a.ings.map(function (idx) { return ingChip(idx, have); }).join('') + '</div></div>' : '') +
        (det.length || dd ? '' : tips.map(function (t) { return '<div class="tip">' + App.ico('bulb', 14) + ' ' + ctx.esc(t.tip) + '</div>'; }).join('')) +
        (i === n - 1 && r.tip ? '<div class="tip">' + App.ico('bulb', 14) + ' <b>Tipp:</b> ' + ctx.esc(r.tip) + '</div>' : '') +
        '</div>' +
        (nextTxt ? '<button class="cm-next" data-cm="next"><span>Utána</span>' + ctx.esc(nextTxt) + '</button>' : '');
    }
    function drawerHtml() {
      return '<div class="cm-drawer" role="dialog" aria-label="Lépések"><div class="cm-top"><b class="grow">Lépések</b><button class="btn icon-btn" data-cm="drawer" aria-label="Bezár">' + App.ico('x', 20) + '</button></div>' +
        '<ol class="cm-list"><li class="' + (sess.prep ? 'cur' : 'past') + '"><button data-goto="-1"><i>' + (sess.prep ? '' : App.ico('check', 14)) + '</i><span>Előkészítés: hozzávalók kikészítése</span></button></li>' +
        r.steps.map(function (s, k) {
          const st = sess.prep ? '' : k < sess.step ? 'past' : k === sess.step ? 'cur' : '';
          const hasT = findTimes(s).length;
          return '<li class="' + st + '"><button data-goto="' + k + '"><i>' + (st === 'past' ? App.ico('check', 14) : k + 1) + '</i><span>' + ctx.esc(s) + (hasT ? ' ' + App.ico('timer', 14) : '') + '</span></button></li>';
        }).join('') + '</ol></div>';
    }
    function tbtnHtml(i, k, t) {
      const on = (sess.timers || []).some(function (x) { return x.step === i && x.k === k && !x.done; });
      return '<button class="btn cm-tbtn' + (on ? ' on' : '') + '" data-ct="' + k + '">' + App.ico('timer', 18) + '<span>' + (on ? 'Fut az időzítő' : 'Időzítő indítása') + '</span><b>' + ctx.esc(fmtDur(t.sec)) + '</b></button>';
    }
    function detailOn() { return App.cookDetailOn(ctx.beginner); }
    function fsIdx() { return pref.fs === undefined || pref.fs === null ? 1 : pref.fs; }
    function draw(d) {
      // V7.3: három betűméret (a 0-s méret eddig az 1-esre esett vissza, ezért csak kettő látszott)
      const fs = fsIdx();
      ov.style.setProperty('--cm-fs', [0.86, 1, 1.2][fs] || 1);
      const prog = sess.prep ? 0 : sess.step + 1;
      ov.innerHTML = '<div class="cm-top"><button class="btn icon-btn" data-cm="x" aria-label="Bezár">' + App.ico('x', 20) + '</button>' +
        '<button class="cm-title grow" data-cm="drawer" aria-label="Lépések listája"><b>' + ctx.esc(r.name) + '</b><small>' + (sess.prep ? 'Előkészítés' : prog + ' / ' + n + ' lépés') + ' ' + App.ico('chevDown', 12) + '</small></button>' +
        '<button class="btn icon-btn cm-fs" data-cm="fs" aria-label="Betűméret: ' + ['kicsi', 'közepes', 'nagy'][fs] + '">' + App.ico('textSize', 20) + '<i class="cm-fs-dots" aria-hidden="true">' + [0, 1, 2].map(function (k) { return '<b' + (k <= fs ? ' class="on"' : '') + '></b>'; }).join('') + '</i></button>' +
        '<button class="cm-detail' + (detailOn() ? ' on' : '') + '" data-cm="detail" role="switch" aria-checked="' + detailOn() + '">' + App.ico('bulb', 16) + 'Részletes</button>' +
        '</div>' +
        '<div class="cm-dots"><i class="' + (sess.prep ? 'cur' : 'past') + '"></i>' + r.steps.map(function (_, k) { return '<i class="' + (sess.prep ? '' : k < sess.step ? 'past' : k === sess.step ? 'cur' : '') + '"></i>'; }).join('') + '</div>' +
        '<div class="cm-tslot">' + timersHtml() + '</div>' +
        (sess.prep ? prepHtml() : stepHtml(d)) +
        '<div class="cm-dslot" data-sig="' + (sess.timers || []).filter(function (t) { return !t.ack && t.done; }).map(function (t) { return t.id; }).join() + '">' + doneHtml() + '</div>' +
        '<div class="cm-nav"><button class="btn" data-cm="prev"' + (sess.prep ? ' disabled' : '') + '>' + (sess.step === 0 && !sess.prep ? 'Előkészítés' : 'Előző') + '</button>' +
        (sess.prep ? '<button class="btn primary grow" data-cm="next">Kezdjük</button>' :
          sess.step < n - 1 ? '<button class="btn primary grow" data-cm="next">Következő</button>' : '<button class="btn primary grow" data-cm="done">' + App.ico('check', 18) + ' Kész, jó étvágyat</button>') + '</div>' +
        (drawer ? drawerHtml() : '');
    }
    function tickView() {
      const slot = ov.querySelector('.cm-tslot');
      if (!slot) return;
      const ts = (sess && sess.timers || []).filter(function (t) { return !t.ack && !t.done; });
      const dn = (sess && sess.timers || []).filter(function (t) { return !t.ack && t.done; }).map(function (t) { return t.id; }).join();
      const ds = ov.querySelector('.cm-dslot');
      if (ds && ds.getAttribute('data-sig') !== dn) { ds.innerHTML = doneHtml(); ds.setAttribute('data-sig', dn); }
      const els = slot.querySelectorAll('.cm-timer');
      // csak a számlálók frissülnek; ha változott a lista (lejárt, új), újrarajzoljuk a sávot
      const sig = ts.map(function (t) { return t.id + (t.done ? 'd' : '') + (t.paused != null ? 'p' : ''); }).join();
      if (slot.getAttribute('data-sig') !== sig || els.length !== ts.length) {
        slot.innerHTML = timersHtml(); slot.setAttribute('data-sig', sig);
        // a lépés időzítőgombjai is frissüljenek (Fut / Időzítő)
        ov.querySelectorAll('.cm-tbtn').forEach(function (b) {
          const k = +b.getAttribute('data-ct');
          const t = findTimes(r.steps[sess.step])[k];
          if (t) b.outerHTML = tbtnHtml(sess.step, k, t);
        });
        return;
      }
      ts.forEach(function (t, k) {
        const el = els[k]; const l = left(t);
        el.querySelector('.cm-t-left').textContent = t.done ? 'Lejárt' : fmtClock(l);
        el.querySelector('.ct-ring').style.setProperty('--p', t.done ? 100 : Math.round((1 - l / t.sec) * 100));
      });
    }

    function startStepTimer(k) {
      const i = sess.step;
      const t = findTimes(r.steps[i])[k]; if (!t) return;
      const ex = (sess.timers || []).find(function (x) { return x.step === i && x.k === k && !x.done; });
      if (ex) { ctx.toast('Ez az időzítő már fut'); return; }
      startTimer(i, t.sec, t.label, k);
      save(); tickView();
    }
    function timerAct(id, a) {
      const t = (sess.timers || []).find(function (x) { return x.id === id; }); if (!t) return;
      if (a === 'jumpack') { t.ack = true; sess.timers = sess.timers.filter(function (x) { return !(x.ack && x.done); }); if (t.step < 0 || t.step === sess.step) { save(); tickView(); return; } a = 'jump'; }
      if (a === 'jump') { if (t.step >= 0) { sess.prep = false; const d = t.step - sess.step; sess.step = t.step; save(); draw(d > 0 ? 1 : d < 0 ? -1 : 0); } return; }
      if (a === 'ack' || a === 'stop') { if (a === 'stop') t.done = true; t.ack = true; if (navigator.vibrate) navigator.vibrate(0); }
      if (a === 'plus') { if (t.paused != null) t.paused += 60; else t.end += 60000; t.sec += 60; }
      if (a === 'pause') { if (t.paused != null) { t.end = Date.now() + t.paused * 1000; t.paused = null; } else t.paused = left(t); }
      sess.timers = sess.timers.filter(function (x) { return !(x.ack && x.done); });
      save(); tickView();
    }

    // --- események ---
    ov.addEventListener('click', function (e) {
      const ta = e.target.closest('[data-ta]');
      if (ta) { timerAct(ta.closest('[data-tid]').getAttribute('data-tid'), ta.getAttribute('data-ta')); return; }
      const ct = e.target.closest('[data-ct]');
      if (ct) { startStepTimer(+ct.getAttribute('data-ct')); return; }
      const sb = e.target.closest('[data-sub]');
      if (sb) { sb.classList.toggle('done'); sb.setAttribute('aria-checked', sb.classList.contains('done')); return; }
      const gt = e.target.closest('[data-goto]');
      if (gt) { const k = +gt.getAttribute('data-goto'); drawer = false; if (k < 0) { sess.prep = true; } else { sess.prep = false; sess.step = k; } save(); draw(1); return; }
      const b = e.target.closest('[data-cm]'); if (!b) return;
      const a = b.getAttribute('data-cm');
      if (a === 'x') close();
      else if (a === 'prev') go(-1);
      else if (a === 'next') go(1);
      else if (a === 'done') finish();
      else if (a === 'log') finish();
      else if (a === 'drawer') { drawer = !drawer; draw(0); const c = ov.querySelector('.cm-list .cur'); if (c) c.scrollIntoView({ block: 'center' }); }
      else if (a === 'fs') { pref.fs = (fsIdx() + 1) % 3; savePref(); draw(0); ctx.toast('Betűméret: ' + ['kicsi', 'közepes', 'nagy'][pref.fs]); }
      else if (a === 'detail') { pref.detail = !detailOn(); savePref(); draw(0); ctx.toast(pref.detail ? 'Részletes leírás bekapcsolva' : 'Részletes leírás kikapcsolva'); }
      else if (a === 'srv-' || a === 'srv+') {
        sess.srv = Math.max(1, Math.min(30, sess.srv + (a === 'srv+' ? 1 : -1))); save();
        if (ctx.setServings) ctx.setServings(sess.srv);
        // V7.3: csak a számok cserélődnek, a lista nem rajzolódik újra (nem ugrál, nem villan)
        const box = ov.querySelector('.cm-prep');
        if (box) {
          box.querySelector('.cm-srv-n').textContent = sess.srv + ' fő';
          box.querySelector('[data-cm="srv-"]').disabled = sess.srv <= 1; box.querySelector('[data-cm="srv+"]').disabled = sess.srv >= 30;
          box.querySelectorAll('[data-amt]').forEach(function (el) { el.textContent = App.scaleAmount(r.ing[+el.getAttribute('data-amt')].a, factor()); });
        } else draw(0);
      }
    });
    ov.addEventListener('change', function (e) {
      const c = e.target.closest('[data-chk]'); if (!c) return;
      const idx = +c.getAttribute('data-chk');
      sess.checked = (sess.checked || []).filter(function (x) { return x !== idx; });
      if (c.checked) sess.checked.push(idx);
      save();
    });
    // lapozás húzással (a kártyán; az időzítősávot és a gombokat nem zavarja)
    let sx = null, sy = null;
    ov.addEventListener('pointerdown', function (e) { if (drawer || e.target.closest('.cm-timers, .cm-mise, button, input, label')) { sx = null; return; } sx = e.clientX; sy = e.clientY; });
    ov.addEventListener('pointerup', function (e) { if (sx === null) return; const dx = e.clientX - sx, dy = e.clientY - sy; sx = null; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.3) go(dx < 0 ? 1 : -1); });

    open = { close: close, tick: tickView };
    draw(0);
    ensureTicker();
  };

  // Futó főzés: az app indulásakor a lebegő időzítő visszajön (ha az app.js átadta a ctx-et)
  App.cookResume = function (ctx) { ctxLast = ctx; if (sess) { ensureTicker(); pill(); } };
  App.cookActive = function () { return sess ? { id: sess.id, step: sess.step, prep: sess.prep } : null; };
})();
