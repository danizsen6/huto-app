// Hűtő app – első indítás: chates bemutatkozás, 10 ételes ízlés-húzogatás, rövid app-bemutató (V5.7)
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

  // ---------- chates onboarding ----------
  App.runOnboarding = function (ctx) {
    const S = ctx.S, esc = ctx.esc;
    const p0 = S.get().profile;
    const draft = { name: p0.name || '', allergies: (p0.allergies || []).slice(), dislikes: (p0.dislikes || []).slice(), skill: p0.skill || 'kezdo', people: p0.people || 2,
      taste: { likes: [], dislikes: [], dish: {}, ctry: {} } };
    const STEPS = 6;
    const dlg = document.createElement('dialog');
    dlg.className = 'onb';
    dlg.setAttribute('aria-label', 'Bemutatkozás');
    dlg.innerHTML = '<div class="onb-top"><div class="onb-prog"><i style="width:0%"></i></div><button class="onb-skip" type="button">Kihagyom</button></div>' +
      '<div class="onb-log" aria-live="polite"></div><div class="onb-ans"></div>';
    document.body.appendChild(dlg);
    dlg.addEventListener('cancel', function (e) { e.preventDefault(); });
    dlg.showModal();
    const log = dlg.querySelector('.onb-log'), ans = dlg.querySelector('.onb-ans'), bar = dlg.querySelector('.onb-prog i');
    dlg.querySelector('.onb-skip').onclick = function () { finish(false); };
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    let step = 0;
    function progress(n) { bar.style.width = Math.round(n / STEPS * 100) + '%'; }
    function scroll() { log.scrollTop = log.scrollHeight; }
    // V7.2: ha a válaszpanel (chipek, névmező) nő vagy a billentyűzet felnyílik, a beszélgetés alja látszódjon
    if (window.ResizeObserver) new ResizeObserver(function () { scroll(); }).observe(log);
    // iPhone: nyitott billentyűzetnél a párbeszéd a látható részre zsugorodik (különben üres sötét lap és lebegő mező látszik)
    const vv = window.visualViewport;
    function fitVV() {
      if (!vv || !dlg.isConnected) return;
      const kb = innerHeight - vv.height > 80;
      dlg.classList.toggle('kbopen', kb);
      dlg.style.height = kb ? vv.height + 'px' : '';
      dlg.style.top = kb ? vv.offsetTop + 'px' : '';
      if (kb) { window.scrollTo(0, 0); scroll(); }
    }
    if (vv) { vv.addEventListener('resize', fitVV); vv.addEventListener('scroll', fitVV); }
    function bot(html, cb) {
      const t = document.createElement('div'); t.className = 'onb-row'; t.innerHTML = '<span class="onb-av">' + App.ico('sparkle', 16) + '</span><div class="onb-msg typing"><i></i><i></i><i></i></div>';
      log.appendChild(t); scroll();
      setTimeout(function () { t.querySelector('.onb-msg').classList.remove('typing'); t.querySelector('.onb-msg').innerHTML = html; scroll(); if (cb) cb(); }, reduce ? 50 : 520 + Math.min(500, html.length * 4));
    }
    function me(text) { const d = document.createElement('div'); d.className = 'onb-me'; d.textContent = text; log.appendChild(d); scroll(); }
    function chips(opts, multi, onDone, doneLabel) {
      const sel = {};
      (multi && multi.pre || []).forEach(function (v) { sel[v] = true; });
      ans.innerHTML = '<div class="onb-chips">' + opts.map(function (o) {
        return '<button type="button" class="chip' + (sel[o[0]] ? ' on' : '') + '" data-v="' + esc(o[0]) + '" aria-pressed="' + !!sel[o[0]] + '">' + esc(o[1]) + '</button>';
      }).join('') + '</div>' + (multi ? '<button type="button" class="btn primary block onb-go">' + (doneLabel || 'Tovább') + '</button>' : '');
      ans.querySelectorAll('[data-v]').forEach(function (b) {
        b.onclick = function () {
          const v = b.getAttribute('data-v');
          if (!multi) { ans.innerHTML = ''; me(b.textContent); onDone(v); return; }
          if (multi.none === v) { Object.keys(sel).forEach(function (k) { delete sel[k]; }); sel[v] = true; }
          else { delete sel[multi.none]; sel[v] = !sel[v]; if (!sel[v]) delete sel[v]; }
          ans.querySelectorAll('[data-v]').forEach(function (x) { const on = !!sel[x.getAttribute('data-v')]; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
        };
      });
      const go = ans.querySelector('.onb-go');
      if (go) go.onclick = function () {
        const vals = Object.keys(sel).filter(function (k) { return k !== multi.none; });
        const names = opts.filter(function (o) { return sel[o[0]]; }).map(function (o) { return o[1]; });
        ans.innerHTML = ''; me(names.length ? names.join(', ') : (multi.emptyText || 'Nincs ilyen'));
        onDone(vals);
      };
    }

    // 0) név
    progress(0);
    bot('Szia! Én leszek a konyhai segéded. Pár gyors kérdés, kb. egy perc, és utána tényleg neked szóló ételeket ajánlok.', function () {
      bot('Hogy szólíthatlak?', function () {
        ans.innerHTML = '<form class="onb-name"><input type="text" id="onb-name" maxlength="24" placeholder="A neved (nem kötelező)" autocomplete="given-name" enterkeyhint="next" value="' + esc(draft.name) + '">' +
          '<button class="btn primary" type="submit">Tovább</button></form>';
        const f = ans.querySelector('form'), inp = f.querySelector('input');
        setTimeout(function () { try { inp.focus({ preventScroll: true }); } catch (e) { /* */ } }, 50);
        f.onsubmit = function (e) {
          e.preventDefault();
          draft.name = inp.value.trim().replace(/\s+/g, ' ').slice(0, 24);
          ans.innerHTML = ''; me(draft.name || 'Inkább kihagyom');
          stepAllergy();
        };
      });
    });
    function stepAllergy() {
      step = 1; progress(1);
      bot((draft.name ? 'Örülök, ' + esc(draft.name) + '! ' : 'Rendben! ') + 'Van valami, amit <b>nem ehetsz</b>? Ezeket az ételeket egyáltalán nem fogom mutatni.', function () {
        chips(App.ALLERGENS.map(function (a) { return [a.id, a.name]; }).concat([['_none', 'Nincs ilyen']]),
          { pre: draft.allergies, none: '_none', emptyText: 'Nincs ilyen' }, function (v) { draft.allergies = v; stepDislike(); });
      });
    }
    function stepDislike() {
      step = 2; progress(2);
      bot('És mit <b>nem szeretsz</b>? Ezekkel nem ajánlok ételt, csak ha elhagyható.', function () {
        const opts = DISLIKE_KEYS.map(function (k) { const i = App.ingredientByKey ? App.ingredientByKey(k) : null; return i ? [k, i.name] : null; }).filter(Boolean);
        chips(opts.concat([['_none', 'Mindent megeszem']]), { pre: draft.dislikes, none: '_none', emptyText: 'Mindent megeszem' }, function (v) { draft.dislikes = v; stepSkill(); });
      });
    }
    function stepSkill() {
      step = 3; progress(3);
      bot('Mennyire érzed magad otthon a konyhában?', function () {
        chips([['kezdo', 'Most tanulom, magyarázz'], ['halado', 'Magabiztosan főzök']], null, function (v) { draft.skill = v; stepPeople(); });
      });
    }
    function stepPeople() {
      step = 4; progress(4);
      bot('Általában hány főre főzöl?', function () {
        chips([['1', 'Csak magamra'], ['2', 'Ketten'], ['3', '3 fő'], ['4', '4 vagy több']], null, function (v) { draft.people = parseInt(v, 10); stepDeck(); });
      });
    }
    // 5) ízlés-húzogatás
    function stepDeck() {
      step = 5; progress(5);
      const deck = pickDeck(Object.assign({}, S.get().profile, { allergies: draft.allergies, dislikes: draft.dislikes }), String(Date.now()));
      bot('Most jön a jó rész. Mutatok ' + deck.length + ' ételt: <b>húzd jobbra</b>, ha szívesen megennéd, <b>balra</b>, ha nem. Ha nem ismered, a középső gomb átugorja.', function () {
        let i = 0;
        dlg.classList.add('deckmode'); log.scrollTop = log.scrollHeight;
        ans.innerHTML = '<div class="onb-deck"><div class="onb-cards"></div><div class="onb-dbtns">' +
          '<button type="button" class="btn icon-btn onb-no" aria-label="Nem kérem">' + App.ico('x', 22) + '</button>' +
          '<button type="button" class="btn onb-pass">Nem ismerem</button>' +
          '<button type="button" class="btn icon-btn onb-yes" aria-label="Megenném">' + App.ico('heart', 22) + '</button></div>' +
          '<div class="small muted onb-count"></div></div>';
        const wrap = ans.querySelector('.onb-cards'), count = ans.querySelector('.onb-count');
        function card(r, k) {
          const c = App.WORLD && App.WORLD.c[App.recipeCountry(r)];
          return '<article class="onb-card" style="z-index:' + (20 - k) + ';--k:' + k + '" data-id="' + r.id + '">' + ctx.plate(r, 150) +
            '<div class="onb-cname">' + esc(r.name) + '</div><div class="small muted">' + (c ? c.f + ' ' + esc(c.n) + ' · ' : '') + esc(App.dishType(r).name.toLowerCase()) + '</div>' +
            (r.desc ? '<p class="small onb-cdesc">' + esc(r.desc) + '</p>' : '') +
            '<span class="onb-stamp yes">Megenném</span><span class="onb-stamp no">Nem kérem</span></article>';
        }
        function draw() {
          wrap.innerHTML = deck.slice(i, i + 3).map(function (r, k) { return card(r, k); }).reverse().join('');
          count.textContent = (i + 1) + ' / ' + deck.length;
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
          if (top) { top.classList.add(v > 0 ? 'out-r' : v < 0 ? 'out-l' : 'out-u'); }
          i++;
          setTimeout(function () { if (i >= deck.length) done(); else draw(); }, reduce ? 0 : 260);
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
            if (Math.abs(dx) > 80) { top.style.transform = ''; vote(dx > 0 ? 1 : -1); }
            else { top.style.transform = ''; top.style.setProperty('--yes', 0); top.style.setProperty('--no', 0); }
          };
        }
        ans.querySelector('.onb-yes').onclick = function () { vote(1); };
        ans.querySelector('.onb-no').onclick = function () { vote(-1); };
        ans.querySelector('.onb-pass').onclick = function () { vote(0); };
        dlg.onkeydown = function (e) { if (!ans.querySelector('.onb-deck')) return; if (e.key === 'ArrowRight') vote(1); else if (e.key === 'ArrowLeft') vote(-1); else if (e.key === 'ArrowDown') vote(0); };
        draw();
        function done() {
          dlg.onkeydown = null; ans.innerHTML = ''; dlg.classList.remove('deckmode');
          progress(6);
          const ACC = { leves: 'levest', teszta: 'tésztát', egytal: 'egytálételt', hus: 'húsos fogást', rizs: 'rizses, curry-s ételt', salata: 'salátát', wrap: 'tacót, wrapet',
            hal: 'halat', pizza: 'pizzát', tepsi: 'rakott, tepsis ételt', fozelek: 'főzeléket', burger: 'burgert', reggeli: 'tojásételt', edes: 'édességet', kence: 'krémeket', egyeb: 'különlegességet' };
          const tn = function (ids) {
            const m = []; ids.forEach(function (id) { const r = App.RECIPES.find(function (x) { return x.id === id; }); const a = r && ACC[App.dishType(r).id]; if (a && m.indexOf(a) === -1) m.push(a); });
            return m;
          };
          const and = function (a) { return a.length > 1 ? a.slice(0, -1).join(', ') + ' és ' + a[a.length - 1] : a.join(''); };
          const L = tn(draft.taste.likes).slice(0, 4), D = tn(draft.taste.dislikes).slice(0, 3);
          me(draft.taste.likes.length + ' tetszett, ' + draft.taste.dislikes.length + ' nem');
          bot((L.length ? 'Megjegyeztem: szívesen eszel <b>' + esc(and(L)) + '</b>' + (D.length ? ', ' + esc(and(D)) + ' kevésbé' : '') + '. '
            : 'Rendben, akkor nyitottan, mindenfélét ajánlok. ') + 'Ezt bármikor finomíthatod: amit főzöl és értékelsz, abból is tanulok.', function () {
            bot('Megmutassam 30 másodpercben, hol mit találsz az appban?', function () {
              ans.innerHTML = '<div class="onb-end"><button type="button" class="btn primary block" id="onb-tour">Mutasd</button><button type="button" class="btn block" id="onb-later">Inkább felfedezem magam</button></div>';
              ans.querySelector('#onb-tour').onclick = function () { finish(true, true); };
              ans.querySelector('#onb-later').onclick = function () { finish(true, false); };
            });
          });
        }
      });
    }
    function finish(save, tour) {
      if (save || step > 0) {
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
