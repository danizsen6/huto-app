// Hűtő app – első indítás: lépésenkénti bemutatkozás, 10 ételes ízlés-húzogatás, rövid app-bemutató (V5.7, V7.5 új kinézet)
// Bevált minták: rövid (kb. 1 perc), haladásjelző, minden lépés átugorható, az első érték gyorsan jön
// (a végén már személyre szabott ajánlás), a bemutató a valódi felületen mutat, nem külön képernyőkön.
// Az app.js adja a környezetet: App.runOnboarding(ctx), App.runTour(ctx), ctx = { S, plate, esc, go, render, toast, onDone }.
(function () {
  'use strict';
  const DISLIKE_KEYS = ['gomba', 'hagyma', 'fokhagyma', 'padlizsan', 'cukkini', 'brokkoli', 'kaposzta', 'spenot', 'paprika', 'paradicsom', 'hal', 'garnela',
    'tejfol', 'turo', 'kokusztej', 'lencse', 'bab', 'avokado', 'zeller', 'gyomber', 'mustar'];
  const DECK_TYPES = ['teszta', 'leves', 'egytal', 'hus', 'rizs', 'salata', 'wrap', 'hal', 'pizza', 'tepsi', 'fozelek', 'burger', 'reggeli'];

  // ---------- ízlésprofil → pontszám az ajánláshoz ----------
  App.tasteScore = function (r, profile) {
    const t = profile && profile.taste; if (!t || !r) return 0;
    let s = 0;
    const d = App.dishType ? App.dishType(r).id : null, c = App.recipeCountry ? App.recipeCountry(r) : null;
    if (d && t.dish && t.dish[d]) s += Math.max(-2, Math.min(2, t.dish[d] * 0.9));
    if (c && t.ctry && t.ctry[c]) s += Math.max(-1.5, Math.min(1.5, t.ctry[c] * 0.6));
    if (t.likes && t.likes.indexOf(r.id) !== -1) s += 1.5;
    if (t.dislikes && t.dislikes.indexOf(r.id) !== -1) s -= 3;
    return s;
  };

  function h32(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  // 10 változatos étel: típusonként egy, lehetőleg különböző országokból, ami az allergiák szerint ehető
  function pickDeck(profile, seed) {
    const used = {}, out = [];
    const ok = function (r) {
      return !r.noSuggest && r.meal && (r.meal.indexOf('ebed') !== -1 || r.meal.indexOf('vacsora') !== -1 || r.meal.indexOf('reggeli') !== -1) &&
        (!App.recipeAllowed || App.recipeAllowed(r, profile, {}).ok) && (!App.isSide || !App.isSide(r));
    };
    DECK_TYPES.forEach(function (type) {
      if (out.length >= 10) return;
      const cands = App.RECIPES.filter(function (r) { return ok(r) && App.dishType(r).id === type; })
        .sort(function (a, b) {
          const ca = App.recipeCountry(a), cb = App.recipeCountry(b);
          return ((used[ca] ? 1 : 0) - (used[cb] ? 1 : 0)) || (h32(seed + a.id) - h32(seed + b.id));
        });
      if (cands.length) { out.push(cands[0]); used[App.recipeCountry(cands[0])] = true; }
    });
    return out;
  }

  // ---------- V7.5: lépésenkénti bemutatkozás (egy kérdés egy képernyőn) ----------
  // Üdvözlő kép → név → nem eheti → nem szereti → tudás → hány fő → ízlés-húzogatás → összefoglaló.
  App.runOnboarding = function (ctx) {
    const S = ctx.S, esc = ctx.esc, ico = function (n, s) { return App.ico ? App.ico(n, s || 20) : ''; };
    const p0 = S.get().profile;
    const draft = { name: p0.name || '', allergies: (p0.allergies || []).slice(), dislikes: (p0.dislikes || []).slice(), skill: p0.skill || 'kezdo', people: p0.people || 2,
      taste: { likes: [], dislikes: [], dish: {}, ctry: {} } };
    const SEQ = ['hello', 'name', 'allergy', 'dislike', 'skill', 'people', 'deck', 'result'];
    const dlg = document.createElement('dialog');
    dlg.className = 'onb onb2';
    dlg.setAttribute('aria-label', 'Bemutatkozás');
    dlg.innerHTML = '<div class="onb-top"><button class="onb-back" type="button" aria-label="Vissza">' + ico('chevLeft', 22) + '</button>' +
      '<div class="onb-segs">' + SEQ.slice(1, -1).map(function () { return '<i></i>'; }).join('') + '</div>' +
      '<button class="onb-skip" type="button">Kihagyom</button></div><div class="onb-stage"></div>';
    document.body.appendChild(dlg);
    dlg.addEventListener('cancel', function (e) { e.preventDefault(); });
    dlg.showModal();
    const stage = dlg.querySelector('.onb-stage'), back = dlg.querySelector('.onb-back'), segs = dlg.querySelectorAll('.onb-segs i');
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cur = 0, maxStep = 0;
    dlg.querySelector('.onb-skip').onclick = function () { finish(maxStep > 1, false); };
    back.onclick = function () { if (cur > 0 && SEQ[cur] !== 'result') show(cur - 1, -1); };
    // iPhone: nyitott billentyűzetnél a párbeszéd a látható részre zsugorodik
    const vv = window.visualViewport;
    function fitVV() {
      if (!vv || !dlg.isConnected) return;
      const kb = innerHeight - vv.height > 80;
      dlg.classList.toggle('kbopen', kb);
      dlg.style.height = kb ? vv.height + 'px' : '';
      dlg.style.top = kb ? vv.offsetTop + 'px' : '';
      if (kb) window.scrollTo(0, 0);
    }
    if (vv) { vv.addEventListener('resize', fitVV); vv.addEventListener('scroll', fitVV); }

    function head(icon, title, sub) {
      return '<div class="onb-head"><span class="onb-hico">' + ico(icon, 26) + '</span><h2>' + title + '</h2>' + (sub ? '<p>' + sub + '</p>' : '') + '</div>';
    }
    function foot(label, extra) {
      return '<div class="onb-foot">' + (extra || '') + '<button type="button" class="btn primary block onb-next">' + (label || 'Tovább') + ico('arrowR', 18) + '</button></div>';
    }
    function show(n, dir) {
      cur = n; maxStep = Math.max(maxStep, n);
      const id = SEQ[n];
      dlg.classList.toggle('hello', id === 'hello');
      dlg.classList.toggle('deckmode', id === 'deck');
      dlg.classList.toggle('last', id === 'result');
      back.style.visibility = n > 0 && id !== 'result' ? 'visible' : 'hidden';
      segs.forEach(function (s, k) { s.className = k < n - 1 ? 'done' : k === n - 1 ? 'on' : ''; });
      const pane = document.createElement('div');
      pane.className = 'onb-pane' + (reduce ? '' : dir < 0 ? ' in-l' : ' in-r');
      const old = stage.firstChild;
      stage.innerHTML = ''; stage.appendChild(pane);
      if (old && !reduce) { old.classList.add(dir < 0 ? 'out-r' : 'out-l'); stage.appendChild(old); setTimeout(function () { old.remove(); }, 320); }
      STEPS[id](pane);
    }
    function next() { show(cur + 1, 1); }

    // többválasztós csempék ("Nincs ilyen" kizárja a többit)
    function tiles(pane, opts, pre, noneLabel, done) {
      const sel = {}; pre.forEach(function (v) { sel[v] = true; });
      const wrap = pane.querySelector('.onb-tiles');
      wrap.innerHTML = '<button type="button" class="onb-tile none' + (pre.length ? '' : ' on') + '" data-v="_none">' + ico('check', 16) + '<span>' + noneLabel + '</span></button>' +
        opts.map(function (o) { return '<button type="button" class="onb-tile' + (sel[o[0]] ? ' on' : '') + '" data-v="' + esc(o[0]) + '">' + ico('check', 16) + '<span>' + esc(o[1]) + '</span></button>'; }).join('');
      function paint() {
        const any = Object.keys(sel).length > 0;
        wrap.querySelectorAll('[data-v]').forEach(function (b) {
          const v = b.getAttribute('data-v'), on = v === '_none' ? !any : !!sel[v];
          b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
        });
        const n = Object.keys(sel).length;
        pane.querySelector('.onb-next').firstChild.textContent = n ? 'Tovább · ' + n + ' kiválasztva' : 'Tovább';
      }
      wrap.onclick = function (e) {
        const b = e.target.closest('[data-v]'); if (!b) return;
        const v = b.getAttribute('data-v');
        if (v === '_none') Object.keys(sel).forEach(function (k) { delete sel[k]; });
        else if (sel[v]) delete sel[v]; else sel[v] = true;
        paint();
      };
      pane.querySelector('.onb-next').onclick = function () { done(Object.keys(sel)); next(); };
      paint();
    }
    // egyválasztós nagy kártyák
    function choice(pane, opts, val, done) {
      const wrap = pane.querySelector('.onb-choices');
      wrap.innerHTML = opts.map(function (o) {
        return '<button type="button" class="onb-choice' + (String(val) === o[0] ? ' on' : '') + '" data-v="' + o[0] + '">' +
          (o[3] ? '<span class="onb-num">' + o[3] + '</span>' : '<span class="onb-cico">' + ico(o[2], 24) + '</span>') +
          '<span class="onb-ct"><b>' + esc(o[1]) + '</b>' + (o[4] ? '<small>' + esc(o[4]) + '</small>' : '') + '</span>' + ico('check', 18) + '</button>';
      }).join('');
      wrap.onclick = function (e) {
        const b = e.target.closest('[data-v]'); if (!b) return;
        wrap.querySelectorAll('.onb-choice').forEach(function (x) { x.classList.toggle('on', x === b); });
        done(b.getAttribute('data-v'));
        setTimeout(next, reduce ? 0 : 280);
      };
    }

    const STEPS = {
      hello: function (pane) {
        const picks = App.RECIPES.filter(function (r) { return !r.noSuggest && App.dishArt && App.dishArt(r, 10); });
        const seed = Date.now() % 997, sample = [];
        for (let k = 0; sample.length < 6 && k < 40; k++) { const r = picks[(seed + k * 53) % picks.length]; if (sample.indexOf(r) === -1) sample.push(r); }
        pane.innerHTML = '<div class="onb-hero">' + sample.map(function (r, k) { return '<span class="onb-fl f' + k + '">' + ctx.plate(r, [92, 64, 74, 58, 70, 60][k]) + '</span>'; }).join('') +
          '</div>' +
          '<div class="onb-hello"><h1>Mit főzzek ma?<br><span>Megmondom.</span></h1>' +
          '<p>Abból ajánlok, ami otthon van, és amit szeretsz. Lépésről lépésre végigvezetlek a főzésen.</p>' +
          '<ul class="onb-pts"><li>' + ico('box', 18) + 'Hűtőből főz, kevesebb a kidobott étel</li><li>' + ico('sparkle', 18) + 'Az ízlésedhez igazodik</li><li>' + ico('timer', 18) + 'Főzés mód időzítőkkel</li></ul></div>' +
          foot('Kezdjük', '<div class="onb-small">Kb. egy perc, bármelyik lépés kihagyható.</div>');
        pane.querySelector('.onb-next').onclick = next;
      },
      name: function (pane) {
        pane.innerHTML = head('smile', 'Hogy szólíthatlak?', 'Csak arra kell, hogy néven szólíthassalak. Nem kötelező.') +
          '<form class="onb-name"><input type="text" id="onb-name" maxlength="24" placeholder="A neved" autocomplete="given-name" enterkeyhint="next" value="' + esc(draft.name) + '"></form>' +
          '<div class="grow"></div>' + foot('Tovább');
        const inp = pane.querySelector('input'), go = function () { draft.name = inp.value.trim().replace(/\s+/g, ' ').slice(0, 24); next(); };
        pane.querySelector('form').onsubmit = function (e) { e.preventDefault(); go(); };
        pane.querySelector('.onb-next').onclick = go;
        setTimeout(function () { try { inp.focus({ preventScroll: true }); } catch (e) { /* */ } }, 350);
      },
      allergy: function (pane) {
        pane.innerHTML = head('alert', (draft.name ? esc(draft.name) + ', van' : 'Van') + ' valami, amit <em>nem ehetsz</em>?', 'Ezeket az ételeket nem mutatom. Tej / laktóz esetén laktózmentes alternatívát javaslok.') +
          '<div class="onb-tiles"></div>' + foot('Tovább');
        tiles(pane, App.ALLERGENS.map(function (a) { return [a.id, a.name]; }), draft.allergies, 'Nincs ilyen', function (v) { draft.allergies = v; });
      },
      dislike: function (pane) {
        pane.innerHTML = head('x', 'És mit <em>nem szeretsz</em>?', 'Ilyennel csak akkor ajánlok ételt, ha elhagyható belőle.') +
          '<div class="onb-tiles"></div>' + foot('Tovább');
        const opts = DISLIKE_KEYS.map(function (k) { const i = App.ingredientByKey ? App.ingredientByKey(k) : null; return i ? [k, i.name] : null; }).filter(Boolean);
        tiles(pane, opts, draft.dislikes, 'Mindent megeszem', function (v) { draft.dislikes = v; });
      },
      skill: function (pane) {
        pane.innerHTML = head('chef', 'Mennyire vagy otthon a konyhában?', 'Ehhez igazítom, mennyit magyarázok a lépéseknél.') + '<div class="onb-choices"></div>';
        choice(pane, [['kezdo', 'Most tanulom', 'leaf', 0, 'Részletes lépések, tippek, mit hogyan'], ['halado', 'Magabiztosan főzök', 'flame', 0, 'Tömör lépések, a lényeg']], draft.skill, function (v) { draft.skill = v; });
      },
      people: function (pane) {
        pane.innerHTML = head('users', 'Hány főre főzöl általában?', 'A receptek mennyiségeit és a bevásárlólistát ehhez méretezem.') + '<div class="onb-choices two"></div>';
        choice(pane, [['1', 'Csak magamra', '', '1'], ['2', 'Ketten', '', '2'], ['3', 'Hárman', '', '3'], ['4', 'Négyen vagy többen', '', '4+']], draft.people, function (v) { draft.people = parseInt(v, 10); });
      },
      deck: function (pane) {
        const deck = pickDeck(Object.assign({}, S.get().profile, { allergies: draft.allergies, dislikes: draft.dislikes }), String(Date.now()));
        draft.taste = { likes: [], dislikes: [], dish: {}, ctry: {} };
        pane.innerHTML = head('heart', 'Mit ennél szívesen?', '<b>Jobbra</b> húzd, ha megennéd, <b>balra</b>, ha nem.') +
          '<div class="onb-deck"><div class="onb-cards"></div><div class="onb-dbtns">' +
          '<button type="button" class="btn icon-btn onb-no" aria-label="Nem kérem">' + ico('x', 24) + '</button>' +
          '<button type="button" class="btn onb-pass">Nem ismerem</button>' +
          '<button type="button" class="btn icon-btn onb-yes" aria-label="Megenném">' + ico('heart', 24) + '</button></div>' +
          '<div class="small muted onb-count"></div></div>';
        let i = 0;
        const wrap = pane.querySelector('.onb-cards'), count = pane.querySelector('.onb-count');
        function card(r, k) {
          const c = App.WORLD && App.WORLD.c[App.recipeCountry(r)];
          return '<article class="onb-card" style="z-index:' + (20 - k) + ';--k:' + k + '" data-id="' + r.id + '">' + ctx.plate(r, 150) +
            '<div class="onb-cname">' + esc(r.name) + '</div><div class="small muted">' + (c ? c.f + ' ' + esc(c.n) + ' · ' : '') + esc(App.dishType(r).name.toLowerCase()) + '</div>' +
            (r.desc ? '<p class="small onb-cdesc">' + esc(r.desc) + '</p>' : '') +
            '<span class="onb-stamp yes">Megenném</span><span class="onb-stamp no">Nem kérem</span></article>';
        }
        function draw() {
          wrap.innerHTML = deck.slice(i, i + 3).map(function (r, k) { return card(r, k); }).reverse().join('');
          count.innerHTML = deck.map(function (_, k) { return '<i class="' + (k < i ? 'done' : k === i ? 'on' : '') + '"></i>'; }).join('');
          bindTop();
        }
        function vote(v) {
          const r = deck[i]; if (!r) return;
          const t = App.dishType(r).id, c = App.recipeCountry(r);
          if (v) {
            draft.taste[v > 0 ? 'likes' : 'dislikes'].push(r.id);
            draft.taste.dish[t] = (draft.taste.dish[t] || 0) + v;
            draft.taste.ctry[c] = (draft.taste.ctry[c] || 0) + v;
          }
          const top = wrap.querySelector('.onb-card[data-id="' + r.id + '"]');
          if (top) top.classList.add(v > 0 ? 'out-r' : v < 0 ? 'out-l' : 'out-u');
          i++;
          setTimeout(function () { if (i >= deck.length) { dlg.onkeydown = null; next(); } else draw(); }, reduce ? 0 : 260);
        }
        function bindTop() {
          const top = wrap.querySelector('.onb-card[data-id="' + (deck[i] && deck[i].id) + '"]'); if (!top) return;
          let sx = null, dx = 0, id = null;
          top.onpointerdown = function (e) { sx = e.clientX; dx = 0; id = e.pointerId; try { top.setPointerCapture(id); } catch (er) { /* */ } top.classList.add('drag'); };
          top.onpointermove = function (e) {
            if (sx === null) return; dx = e.clientX - sx;
            top.style.transform = 'translateX(' + dx + 'px) rotate(' + (dx / 14) + 'deg)';
            top.style.setProperty('--yes', Math.max(0, Math.min(1, dx / 90))); top.style.setProperty('--no', Math.max(0, Math.min(1, -dx / 90)));
          };
          top.onpointerup = top.onpointercancel = function () {
            if (sx === null) return; sx = null; top.classList.remove('drag');
            top.style.transform = '';
            if (Math.abs(dx) > 80) vote(dx > 0 ? 1 : -1);
            else { top.style.setProperty('--yes', 0); top.style.setProperty('--no', 0); }
          };
        }
        pane.querySelector('.onb-yes').onclick = function () { vote(1); };
        pane.querySelector('.onb-no').onclick = function () { vote(-1); };
        pane.querySelector('.onb-pass').onclick = function () { vote(0); };
        dlg.onkeydown = function (e) { if (e.key === 'ArrowRight') vote(1); else if (e.key === 'ArrowLeft') vote(-1); else if (e.key === 'ArrowDown') vote(0); };
        draw();
      },
      result: function (pane) {
        const ACC = { leves: 'levest', teszta: 'tésztát', egytal: 'egytálételt', hus: 'húsos fogást', rizs: 'rizses, curry-s ételt', salata: 'salátát', wrap: 'tacót, wrapet',
          hal: 'halat', pizza: 'pizzát', tepsi: 'rakott, tepsis ételt', fozelek: 'főzeléket', burger: 'burgert', reggeli: 'tojásételt', edes: 'édességet', kence: 'krémeket', egyeb: 'különlegességet' };
        const byId = function (id) { return App.RECIPES.find(function (x) { return x.id === id; }); };
        const tn = function (ids) { const m = []; ids.forEach(function (id) { const r = byId(id), a = r && ACC[App.dishType(r).id]; if (a && m.indexOf(a) === -1) m.push(a); }); return m; };
        const and = function (a) { return a.length > 1 ? a.slice(0, -1).join(', ') + ' és ' + a[a.length - 1] : a.join(''); };
        const L = tn(draft.taste.likes).slice(0, 4), liked = draft.taste.likes.map(byId).filter(Boolean).slice(0, 5);
        const facts = [
          [draft.allergies.length ? draft.allergies.length + ' dolgot kihagyok' : 'Nincs tiltott alapanyag', 'alert'],
          [draft.skill === 'kezdo' ? 'Részletes lépések' : 'Tömör lépések', 'chef'],
          [(draft.people >= 4 ? '4+' : draft.people) + ' főre méretezek', 'users']
        ];
        pane.innerHTML = '<div class="onb-done">' +
          (liked.length ? '<div class="onb-liked">' + liked.map(function (r, k) { return '<span style="--k:' + k + '">' + ctx.plate(r, 64) + '</span>'; }).join('') + '</div>' : '<span class="onb-hico big">' + ico('check', 34) + '</span>') +
          '<h2>' + (draft.name ? 'Kész is, ' + esc(draft.name) + '!' : 'Kész is!') + '</h2>' +
          '<p>' + (L.length ? 'Megjegyeztem, hogy szívesen eszel <b>' + esc(and(L)) + '</b>. ' : 'Akkor nyitottan, mindenfélét ajánlok. ') + 'Amit főzöl és értékelsz, abból is tanulok.</p>' +
          '<ul class="onb-facts">' + facts.map(function (x) { return '<li>' + ico(x[1], 16) + esc(x[0]) + '</li>'; }).join('') + '</ul></div>' +
          '<div class="grow"></div><div class="onb-foot"><button type="button" class="btn primary block" id="onb-tour">Mutasd meg az appot · 30 mp</button>' +
          '<button type="button" class="btn block onb-ghost" id="onb-later">Inkább felfedezem magam</button></div>';
        pane.querySelector('#onb-tour').onclick = function () { finish(true, true); };
        pane.querySelector('#onb-later').onclick = function () { finish(true, false); };
      }
    };
    show(0, 1);

    function finish(save, tour) {
      if (save) {
        const t0 = S.get().profile.taste || {};
        const taste = draft.taste.likes.length || draft.taste.dislikes.length ? draft.taste : t0;
        S.setProfile({ name: draft.name, allergies: draft.allergies, dislikes: draft.dislikes, skill: draft.skill, people: draft.people, taste: taste, onboarded: true });
        if (S.setPlanSettings) S.setPlanSettings({ people: Math.min(6, draft.people || 2) });
      } else S.setProfile({ onboarded: true });
      if (vv) { vv.removeEventListener('resize', fitVV); vv.removeEventListener('scroll', fitVV); }
      dlg.close(); dlg.remove();
      if (ctx.onDone) ctx.onDone();
      if (tour) setTimeout(function () { App.runTour(ctx); }, 250);
      else if (!S.get().profile.toured) S.setProfile({ toured: true });
    }
  };

  // ---------- app-bemutató: a valódi fülsávon, kiemeléssel ----------
  const TOUR = [
    { tab: 'ma', title: 'Mit egyek ma?', text: 'Minden nap új ötletek, rád szabva. Húzd balra a kártyát a következőért, koppints rá a receptért.' },
    { tab: 'huto', title: 'Hűtő', text: 'Itt tartod nyilván, mi van otthon: pipáld ki a listán, vagy olvasd be a bolti blokkot. Szólok, mi jár le hamarosan.' },
    { tab: 'lista', title: 'Terv és lista', text: 'Egy gombbal heti tervet készítek, a hiányzókból bevásárlólista lesz, a Naplóban pedig követed, mit ettél.' },
    { tab: 'receptek', title: 'Receptek', text: 'Több száz recept a világ konyháiból: szűrhetsz ételtípusra, országra, és lépésenként is főzhetsz.' },
    { tab: 'chat', title: 'Kérdezz', text: 'Kérdezz bármit: mit főzz, mivel helyettesíts valamit, vagy kérj időzítőt főzés közben.' },
    { sel: '#go-settings', title: 'Profil', text: 'Itt módosíthatod, mit nem eszel, és itt indíthatod újra ezt a bemutatót.' }
  ];
  App.runTour = function (ctx) {
    const S = ctx.S, esc = ctx.esc;
    let i = 0;
    const ov = document.createElement('div');
    ov.className = 'tour'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Az app bemutatása');
    ov.innerHTML = '<svg class="tour-dim" aria-hidden="true"><path fill-rule="evenodd"/></svg><div class="tour-hole"></div><div class="tour-tip"></div>';
    document.body.appendChild(ov);
    const hole = ov.querySelector('.tour-hole'), tip = ov.querySelector('.tour-tip'), dim = ov.querySelector('.tour-dim path');
    // sötétítés kivágással (SVG evenodd: a kiemelt elem világos marad)
    function cut(x, y, w, h) {
      const W = innerWidth, H = innerHeight, r = Math.min(18, w / 2, h / 2);
      let d = 'M0 0H' + W + 'V' + H + 'H0Z';
      if (w > 0) d += 'M' + (x + r) + ' ' + y + 'H' + (x + w - r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (x + w) + ' ' + (y + r) + 'V' + (y + h - r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (x + w - r) + ' ' + (y + h) +
        'H' + (x + r) + 'A' + r + ' ' + r + ' 0 0 1 ' + x + ' ' + (y + h - r) + 'V' + (y + r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (x + r) + ' ' + y + 'Z';
      dim.setAttribute('d', d);
    }
    function target(s) {
      if (s.tab) return document.querySelector('.tabbar [data-tab=' + s.tab + ']');
      const list = s.sel.split(',');
      for (let k = 0; k < list.length; k++) { const el = document.querySelector(list[k].trim()); if (el && el.getBoundingClientRect().width) return el; }
      return null;
    }
    function show() {
      const s = TOUR[i];
      if (s.tab && ctx.go) ctx.go(s.tab);
      setTimeout(function () {
        const el = target(s);
        if (el) {
          const r = el.getBoundingClientRect(), pad = 6;
          hole.style.cssText = 'left:' + (r.left - pad) + 'px;top:' + (r.top - pad) + 'px;width:' + (r.width + pad * 2) + 'px;height:' + (r.height + pad * 2) + 'px';
          cut(r.left - pad, r.top - pad, r.width + pad * 2, r.height + pad * 2);
          // V7.2: a buborék a kiemelt elem mellé kerül, de az oldal tetejét szabadon hagyja (látszódjon a valódi oldal)
          const below = r.top < innerHeight / 2;
          tip.style.cssText = below ? 'top:' + (r.bottom + 12) + 'px' : 'bottom:' + (innerHeight - r.top + 12) + 'px';
        } else { hole.style.cssText = 'left:50%;top:50%;width:0;height:0'; tip.style.cssText = 'top:40%'; cut(0, 0, 0, 0); }
        tip.innerHTML = '<div class="tour-step small">' + (i + 1) + ' / ' + TOUR.length + '</div><b>' + esc(s.title) + '</b><p>' + esc(s.text) + '</p>' +
          '<div class="tour-dots">' + TOUR.map(function (_, k) { return '<i class="' + (k === i ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
          '<div class="row"><button type="button" class="btn" data-t="skip">' + (i < TOUR.length - 1 ? 'Kihagyom' : 'Bezár') + '</button><span class="grow"></span>' +
          '<button type="button" class="btn primary" data-t="next">' + (i < TOUR.length - 1 ? 'Tovább' : 'Kezdjük') + '</button></div>';
        const nb = tip.querySelector('[data-t=next]'); if (nb) try { nb.focus({ preventScroll: true }); } catch (e) { /* */ }
      }, s.tab ? 120 : 0);
    }
    function end() {
      ov.remove(); document.removeEventListener('keydown', key); window.removeEventListener('resize', show);
      S.setProfile({ toured: true });
      if (ctx.go) ctx.go('ma');
      if (ctx.toast) ctx.toast(S.get().profile.name ? 'Jó főzést, ' + S.get().profile.name + '!' : 'Jó főzést!');
    }
    function key(e) { if (e.key === 'Escape') end(); else if (e.key === 'ArrowRight' || e.key === 'Enter') next(); }
    function next() { if (i < TOUR.length - 1) { i++; show(); } else end(); }
    ov.onclick = function (e) {
      const b = e.target.closest('[data-t]'); if (!b) return;
      if (b.getAttribute('data-t') === 'next') next(); else end();
    };
    document.addEventListener('keydown', key);
    window.addEventListener('resize', show);
    show();
  };
})();
