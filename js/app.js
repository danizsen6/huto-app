// Felület: Ma / Mit egyek ma? (V2), Hűtő (V0), Blokk (V0), Receptek (V1–V2), Beállítások
(function () {
  const S = App.store;
  const view = document.getElementById('view');
  const titleEl = document.getElementById('title');
  const modal = document.getElementById('modal');
  const modalBody = document.getElementById('modal-body');

  const ui = {
    tab: 'ma',
    recipeMeal: 'mind',
    recipeMaxMissing: 1,
    recipeMaxTime: 0,
    recipeView: 'ajanlott', // ajanlott | korabbi
    todayQuick: false,
    forOthers: false,
    guests: 4,
    todaySeed: 0,
    receipt: null // { store, text, lines }
  };
  const RATINGS = { 1: { icon: '👎', text: 'Nem ízlett' }, 2: { icon: '👍', text: 'Rendben volt' }, 3: { icon: '❤️', text: 'Újra főzném' } };
  function profileOpts() { return { profile: S.get().profile, forOthers: ui.forOthers }; }
  try { const t = localStorage.getItem('hutoapp.tab'); if (t) ui.tab = t; } catch (e) {}

  function esc(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function ingName(k) { const i = App.ingredientByKey(k); return i ? i.name : k; }

  function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg; t.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.hidden = true; }, 2600);
  }

  function openModal(html) { modalBody.innerHTML = html; modal.showModal(); }
  function closeModal() { modal.close(); }
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });

  function expiryBadge(item) {
    const d = S.daysLeft(item);
    if (d === null) return '';
    if (d < 0) return '<span class="badge expired">lejárt</span>';
    if (d === 0) return '<span class="badge expired">ma jár le</span>';
    if (d <= 3) return '<span class="badge soon">' + d + ' nap</span>';
    if (d > 60) return '';
    return '<span class="badge">' + d + ' nap</span>';
  }

  function certaintyBadge(item) {
    const c = S.certainty(item);
    if (c === 'bizonytalan') return ' <span class="badge soon" title="Rég nem néztük, vagy főzésnél használtad">megvan még?</span>';
    return '';
  }

  // Bizonytalan tételek gyors ellenőrzése (Ma fül és főzés előtt is)
  function uncertainHtml(items, title) {
    return '<div class="card"><h3>' + title + '</h3>' + items.map(function (it) {
      return '<div class="row wrap" style="padding:6px 0;border-bottom:1px solid var(--border)" data-chk="' + it.id + '">' +
        '<span style="flex-basis:100%"><b>' + esc(it.name) + '</b></span>' +
        '<button class="btn icon" data-ans="van">Megvan</button>' +
        '<button class="btn icon" data-ans="elfogyott">Elfogyott</button>' +
        '<button class="btn icon danger" data-ans="kidobtam">Kidobtam</button></div>';
    }).join('') + '</div>';
  }
  function bindUncertain(root, after) {
    root.querySelectorAll('[data-chk]').forEach(function (row) {
      row.querySelectorAll('[data-ans]').forEach(function (b) {
        b.onclick = function () {
          const id = row.getAttribute('data-chk'), a = b.getAttribute('data-ans');
          if (a === 'van') S.confirmItem(id);
          if (a === 'elfogyott') S.removeItem(id);
          if (a === 'kidobtam') S.throwAway(id);
          row.remove();
          if (after) after(a);
        };
      });
    });
  }

  // ---------- Ma: Mit egyek ma? (V2) ----------
  function renderToday() {
    const st = S.get();
    const have = S.haveKeys();
    const stats = S.recipeStats();
    const hasFridge = st.items.some(function (it) { return it.key; });
    let html = '<div class="chips">' +
      '<button class="chip' + (ui.todayQuick ? ' on' : '') + '" id="t-quick">⏱ Gyors (30 perc)</button>' +
      '<button class="chip' + (ui.forOthers ? ' on' : '') + '" id="t-others">👥 Másnak főzök</button>' +
      (ui.forOthers ? '<select id="t-guests" style="width:auto;padding:6px 10px">' + [2, 3, 4, 5, 6, 8].map(function (n) {
        return '<option value="' + n + '"' + (ui.guests === n ? ' selected' : '') + '>' + n + ' főre</option>';
      }).join('') + '</select>' : '') +
      '</div>';
    if (ui.forOthers) html += '<p class="small muted" style="margin:-4px 0 12px">Másnak főzésnél nem számít, mit nem szeretsz, az allergiák viszont igen. Bevált, jól értékelt ételeket hozok előre.</p>';

    if (!hasFridge) {
      view.innerHTML = html + '<div class="empty"><div class="big">🍽️</div><p>Ha tudom, mi van otthon, megmondom, mit egyél ma.</p>' +
        '<div class="row" style="justify-content:center;gap:8px"><button class="btn primary" data-goto="blokk">Blokk beolvasása</button><button class="btn" data-goto="huto">Kézi felvétel</button></div></div>';
      bindToday();
      return;
    }

    const uncertain = st.items.filter(function (it) { return it.key && S.certainty(it) === 'bizonytalan'; }).slice(0, 3);
    if (uncertain.length) html += uncertainHtml(uncertain, '🤔 Megvan még?');

    const picks = App.mitEgyekMa(have, S.daysLeft, {
      profile: st.profile, stats: stats, forOthers: ui.forOthers, quick: ui.todayQuick,
      seed: ui.todaySeed, today: S.isoDate(new Date())
    });
    const cards = [
      { s: picks.favorite, role: picks.favoriteIsFallback ? 'Biztos választás' : 'Biztos kedvenc', icon: '⭐',
        why: function (s) {
          const x = stats[s.recipe.id];
          if (!x) return 'Mindened megvan hozzá.';
          return (x.lastRating ? RATINGS[x.lastRating].icon + ' ' : '') + 'legutóbb ' + (x.daysAgo === 0 ? 'ma' : x.daysAgo + ' napja') + ' főzted';
        } },
      { s: picks.rescue, role: 'Mentsd meg, ami romlik', icon: '⏰',
        why: function (s) { return s.urgent.map(function (u) { return ingName(u.key).toLowerCase() + (u.days < 0 ? ' (lejárt)' : u.days === 0 ? ' (ma)' : ' (' + u.days + ' nap)'); }).join(', '); } },
      { s: picks.discovery, role: 'Új felfedezés', icon: '✨',
        why: function (s) { return 'Még nem főzted · ' + s.recipe.time + ' perc'; } }
    ];
    const shown = cards.filter(function (c) { return c.s; });
    if (!shown.length) {
      html += '<div class="empty"><div class="big">🤔</div><p>Most nem találtam olyat, amihez legfeljebb egy dolog hiányzik.</p>' +
        '<button class="btn" data-goto="receptek">Összes ajánlás</button></div>';
    }
    shown.forEach(function (c) {
      const s = c.s, r = s.recipe;
      const allow = App.recipeAllowed(r, st.profile, { forOthers: ui.forOthers });
      html += '<div class="card recipe today" data-id="' + r.id + '">' +
        '<div class="kicker">' + c.icon + ' ' + c.role + '</div>' +
        '<div class="row"><h3 class="grow" style="margin:2px 0 0">' + esc(r.name) + '</h3>' +
        (s.missing.length ? '<span class="badge soon">' + s.missing.length + ' hiányzik</span>' : '<span class="badge ok">megvan minden</span>') + '</div>' +
        '<div class="small muted" style="margin-top:4px">' + esc(c.why(s)) + '</div>' +
        (s.missing.length ? '<div class="small" style="margin-top:4px">Hiányzik: <b>' + s.missing.map(function (k) { return esc(ingName(k)); }).join(', ') + '</b></div>' : '') +
        (allow.warnings.length ? '<div class="small" style="margin-top:4px;color:var(--warn)">' + esc(allow.warnings.join(' · ')) + '</div>' : '') +
        '</div>';
    });
    if (shown.length) html += '<button class="btn block" id="t-reroll">🔄 Másik javaslatok</button>';
    view.innerHTML = html;
    bindToday();
    bindUncertain(view, function () { if (!view.querySelector('[data-chk]')) render(); });
  }

  function bindToday() {
    const q = document.getElementById('t-quick'); if (q) q.onclick = function () { ui.todayQuick = !ui.todayQuick; render(); };
    const o = document.getElementById('t-others'); if (o) o.onclick = function () { ui.forOthers = !ui.forOthers; render(); };
    const g = document.getElementById('t-guests'); if (g) g.onchange = function () { ui.guests = parseInt(g.value, 10); };
    const rr = document.getElementById('t-reroll'); if (rr) rr.onclick = function () { ui.todaySeed++; render(); };
    view.querySelectorAll('.recipe').forEach(function (c) { c.onclick = function () { showRecipe(c.getAttribute('data-id')); }; });
  }

  // ---------- Első indítás / ízlésprofil (V2) ----------
  function onboarding(step) {
    step = step || 0;
    const p = S.get().profile;
    const draft = onboarding.draft || (onboarding.draft = {
      dislikes: p.dislikes.slice(), allergies: p.allergies.slice(), skill: p.skill || 'kezdo',
      staples: Object.assign({}, S.get().staples)
    });
    const total = 4;
    let body = '';
    if (step === 0) {
      body = '<h2>Mit nem szeretsz?</h2><p class="small muted">Ezeket a recepteket nem ajánlom (elhagyható hozzávalónál csak szólok). Később bármikor módosíthatod.</p>' +
        App.CATEGORIES.filter(function (c) { return c.id !== 'fuszer'; }).map(function (c) {
          const list = App.INGREDIENTS.filter(function (i) { return i.cat === c.id; });
          if (!list.length) return '';
          return '<div class="cat-title">' + c.icon + ' ' + esc(c.name) + '</div><div class="chips">' + list.map(function (i) {
            return '<button class="chip' + (draft.dislikes.indexOf(i.key) !== -1 ? ' on' : '') + '" data-dis="' + i.key + '">' + esc(i.name) + '</button>';
          }).join('') + '</div>';
        }).join('');
    } else if (step === 1) {
      body = '<h2>Allergia, étrend</h2><p class="small muted">Ez kemény szabály: az érintett receptek egyáltalán nem jelennek meg.</p><div class="chips">' +
        App.ALLERGENS.map(function (a) {
          return '<button class="chip' + (draft.allergies.indexOf(a.id) !== -1 ? ' on' : '') + '" data-all="' + a.id + '">' + esc(a.name) + '</button>';
        }).join('') + '</div>';
    } else if (step === 2) {
      body = '<h2>Mennyire főzöl magabiztosan?</h2><div class="stack">' +
        [['kezdo', '🌱 Kezdő', 'Egyszerűbb ételeket ajánlok, és a lépéseknél elmagyarázom a trükkösebb részeket (rántás, nokedli…).'],
         ['halado', '👩‍🍳 Haladó', 'Minden receptet ajánlok, magyarázatok nélkül.']].map(function (o) {
          return '<button class="btn block choice' + (draft.skill === o[0] ? ' on' : '') + '" data-skill="' + o[0] + '"><b>' + o[1] + '</b><br><span class="small muted">' + o[2] + '</span></button>';
        }).join('') + '</div>';
    } else {
      const staples = App.INGREDIENTS.filter(function (i) { return i.cat === 'fuszer'; });
      body = '<h2>Mi van mindig otthon?</h2><p class="small muted">Ezeket nem kell a hűtőbe felvenned, a receptajánló meglévőnek veszi őket.</p>' +
        staples.map(function (i) {
          return '<label class="check"><input type="checkbox" data-st="' + i.key + '"' + (draft.staples[i.key] ? ' checked' : '') + '>' + esc(i.name) + '</label>';
        }).join('');
    }
    openModal('<div class="small muted">' + (step + 1) + ' / ' + total + '</div>' + body +
      '<div class="row" style="margin-top:16px">' +
      (step > 0 ? '<button class="btn" id="ob-back">Vissza</button>' : '<button class="btn" id="ob-skip">Kihagyom</button>') +
      '<span class="grow"></span><button class="btn primary" id="ob-next">' + (step === total - 1 ? 'Kész' : 'Tovább') + '</button></div>');

    modalBody.querySelectorAll('[data-dis]').forEach(function (b) {
      b.onclick = function () { toggleIn(draft.dislikes, b.getAttribute('data-dis')); b.classList.toggle('on'); };
    });
    modalBody.querySelectorAll('[data-all]').forEach(function (b) {
      b.onclick = function () { toggleIn(draft.allergies, b.getAttribute('data-all')); b.classList.toggle('on'); };
    });
    modalBody.querySelectorAll('[data-skill]').forEach(function (b) {
      b.onclick = function () { draft.skill = b.getAttribute('data-skill'); onboarding(step); };
    });
    modalBody.querySelectorAll('[data-st]').forEach(function (cb) {
      cb.onchange = function () { draft.staples[cb.getAttribute('data-st')] = cb.checked; };
    });
    const back = document.getElementById('ob-back'); if (back) back.onclick = function () { onboarding(step - 1); };
    const skip = document.getElementById('ob-skip'); if (skip) skip.onclick = function () { finish(false); };
    document.getElementById('ob-next').onclick = function () { if (step < total - 1) onboarding(step + 1); else finish(true); };

    function finish(save) {
      if (save) {
        Object.keys(draft.staples).forEach(function (k) { S.get().staples[k] = !!draft.staples[k]; });
        S.setProfile({ dislikes: draft.dislikes, allergies: draft.allergies, skill: draft.skill, onboarded: true });
      } else {
        S.setProfile({ onboarded: true });
      }
      onboarding.draft = null;
      closeModal();
      render();
    }
  }
  function toggleIn(arr, v) { const i = arr.indexOf(v); if (i === -1) arr.push(v); else arr.splice(i, 1); }

  // ---------- Hűtő ----------
  function renderFridge() {
    const st = S.get();
    const opts = App.INGREDIENTS.filter(function (i) { return !i.staple; })
      .map(function (i) { return '<option value="' + esc(i.name) + '">'; }).join('');
    let html = '' +
      '<div class="card">' +
      '  <form id="add-form" class="row" autocomplete="off">' +
      '    <input class="grow" type="text" id="add-name" list="ing-list" placeholder="Mit tettél be? (pl. tojás)" required>' +
      '    <input type="number" id="add-qty" value="1" min="1" style="width:64px" aria-label="darab">' +
      '    <button class="btn primary" type="submit">Hozzáad</button>' +
      '  </form>' +
      '  <datalist id="ing-list">' + opts + '</datalist>' +
      '</div>';

    if (!st.items.length) {
      html += '<div class="empty"><div class="big">🧊</div><p>Üres a hűtő.</p>' +
        '<p class="small">Adj hozzá tételeket fent, vagy olvass be egy blokkot a <b>Blokk</b> fülön.</p>' +
        '<button class="btn" id="demo-fill">Kipróbálom mintaadatokkal</button></div>';
      view.innerHTML = html;
      bindFridge();
      return;
    }

    // Sürgős tételek felül
    const urgent = st.items.filter(function (it) { const d = S.daysLeft(it); return d !== null && d <= 3; })
      .sort(function (a, b) { return S.daysLeft(a) - S.daysLeft(b); });
    if (urgent.length) {
      html += '<div class="card" style="border-color:var(--warn)"><h3>⏰ Hamarosan lejár</h3><p class="small muted" style="margin:0 0 8px">' +
        urgent.map(function (it) { return esc(it.name) + ' (' + (S.daysLeft(it) < 0 ? 'lejárt' : S.daysLeft(it) + ' nap') + ')'; }).join(', ') +
        '</p><button class="btn block" id="use-urgent">Mit főzzek ezekből?</button></div>';
    }

    App.CATEGORIES.forEach(function (cat) {
      const items = st.items.filter(function (it) { return it.cat === cat.id; })
        .sort(function (a, b) { return (a.expiresAt || '9').localeCompare(b.expiresAt || '9'); });
      if (!items.length) return;
      html += '<div class="cat-title">' + cat.icon + ' ' + esc(cat.name) + '</div>';
      items.forEach(function (it) {
        html += '<div class="item" data-id="' + it.id + '">' +
          '<div class="grow"><div class="name">' + esc(it.name) + '</div>' +
          '<div class="small muted">' + expiryBadge(it) + certaintyBadge(it) + (it.key ? '' : ' <span class="badge">receptekben nem szerepel</span>') + '</div></div>' +
          '<div class="qty"><button class="btn icon" data-act="minus" aria-label="kevesebb">−</button><b>' + it.qty + '</b>' +
          '<button class="btn icon" data-act="plus" aria-label="több">+</button></div>' +
          '<button class="btn icon" data-act="edit" aria-label="szerkesztés">✎</button>' +
          '</div>';
      });
    });
    const waste = S.wasteThisMonth();
    if (waste.length) html += '<p class="small muted" style="text-align:center;margin-top:16px">Ebben a hónapban kidobva: ' + waste.length + ' tétel</p>';
    view.innerHTML = html;
    bindFridge();
  }

  function findIngByName(name) {
    const n = App.normalize(name);
    let ing = App.INGREDIENTS.find(function (i) { return App.normalize(i.name) === n; });
    if (!ing) {
      const c = App.classifyLine(name, S.get().aliases);
      if (c.kind === 'snack') return { snack: true };
      if (c.kind === 'item') ing = App.ingredientByKey(c.key);
    }
    return ing || null;
  }

  function bindFridge() {
    const form = document.getElementById('add-form');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('add-name').value.trim();
      const qty = parseInt(document.getElementById('add-qty').value, 10) || 1;
      if (!name) return;
      const ing = findIngByName(name);
      if (ing && ing.snack) { toast('Nasi nem kerül a hűtőbe 🙂'); return; }
      if (ing && ing.staple) { S.setStaple(ing.key, true); toast(ing.name + ': alapanyagként megjelölve'); render(); return; }
      S.addItem(ing ? { key: ing.key, qty: qty } : { name: name, qty: qty });
      toast((ing ? ing.name : name) + ' hozzáadva');
      render();
      document.getElementById('add-name').focus();
    });
    const useUrgent = document.getElementById('use-urgent');
    if (useUrgent) useUrgent.onclick = function () { ui.urgentFirst = true; ui.recipeMaxMissing = 2; ui.recipeMeal = 'mind'; go('receptek'); };
    const demo = document.getElementById('demo-fill');
    if (demo) demo.addEventListener('click', function () {
      [['tojas', 6], ['tej', 1], ['krumpli', 1], ['hagyma', 2], ['kolbasz', 1], ['sajt', 1], ['tejfol', 1], ['paprika', 3], ['teszta', 1], ['csirkemell', 1]]
        .forEach(function (p) { S.addItem({ key: p[0], qty: p[1] }); });
      // pár tétel hamarabb lejár, hogy látszódjon a priorizálás
      S.get().items.forEach(function (it) {
        if (it.key === 'csirkemell') S.updateItem(it.id, { expiresAt: S.isoDate(new Date(Date.now() + 86400000)) });
        if (it.key === 'tejfol') S.updateItem(it.id, { expiresAt: S.isoDate(new Date(Date.now() + 2 * 86400000)) });
      });
      render();
    });
    view.querySelectorAll('.item').forEach(function (row) {
      const id = row.getAttribute('data-id');
      row.addEventListener('click', function (e) {
        const act = e.target.getAttribute && e.target.getAttribute('data-act');
        const it = S.get().items.find(function (x) { return x.id === id; });
        if (!it || !act) return;
        if (act === 'plus') S.updateItem(id, { qty: it.qty + 1 });
        if (act === 'minus') S.updateItem(id, { qty: it.qty - 1 });
        if (act === 'edit') return editItem(it);
        render();
      });
    });
  }

  function editItem(it) {
    openModal('<h2>' + esc(it.name) + '</h2>' +
      '<div class="stack">' +
      '<label class="small muted">Lejárat</label><input type="date" id="ed-exp" value="' + esc(it.expiresAt || '') + '">' +
      '<label class="small muted">Darab / csomag</label><input type="number" id="ed-qty" min="0" value="' + it.qty + '">' +
      '<div class="row wrap" style="margin-top:14px">' +
      '<button class="btn" id="ed-ok">✓ Megvan</button><button class="btn" id="ed-del">Elfogyott</button><button class="btn danger" id="ed-waste">🗑 Kidobtam</button></div>' +
      '<div class="row" style="margin-top:8px"><span class="grow"></span>' +
      '<button class="btn" id="ed-cancel">Mégse</button><button class="btn primary" id="ed-save">Mentés</button></div></div>');
    document.getElementById('ed-cancel').onclick = closeModal;
    document.getElementById('ed-ok').onclick = function () { S.confirmItem(it.id); closeModal(); toast('Megerősítve'); render(); };
    document.getElementById('ed-del').onclick = function () { S.removeItem(it.id); closeModal(); render(); };
    document.getElementById('ed-waste').onclick = function () { S.throwAway(it.id); closeModal(); toast('Feljegyeztem: kidobva'); render(); };
    document.getElementById('ed-save').onclick = function () {
      S.updateItem(it.id, { expiresAt: document.getElementById('ed-exp').value || null, qty: parseInt(document.getElementById('ed-qty').value, 10) || 0 });
      closeModal(); render();
    };
  }

  // ---------- Blokk ----------
  const SAMPLE = 'LIDL Magyarország Bt.\nTEJ UHT 2,8% 1L        329 A\n2 x 329\nTOJÁS M 10DB           899 A\nBURGONYA 2KG           649 A\nCSIRKEMELL FILÉ        1 899 A\nPILOS TEJFÖL 20%       399 A\nTEJCSOKOLÁDÉ 100G      449 C\nCHIPS SÓS 150G         599 C\nVÖRÖSHAGYMA            299 A\nBETÉTDÍJ               50 E\nMOSÓGÉL 1L             1 999 C\nCSEMEGE UBORKA ÜV      499 A\nÖSSZESEN              9 120\nBANKKÁRTYA            9 120';

  function renderReceipt() {
    const r = ui.receipt;
    let html = '<div class="card stack">' +
      '<h2>Blokk beolvasása</h2>' +
      '<p class="small muted" style="margin:0">Fotózd le a blokkot (Lidl, Aldi, Spar…), vagy másold be a szövegét. A nasit és a nem élelmiszert automatikusan kihagyom.</p>' +
      '<div class="row wrap">' +
      '<select id="rc-store" style="width:auto"><option>Lidl</option><option>Aldi</option><option>Spar</option><option>Egyéb</option></select>' +
      '<label class="btn primary" style="display:inline-block">📷 Fotó<input type="file" id="rc-photo" accept="image/*" capture="environment" hidden></label>' +
      '<button class="btn" id="rc-sample">Minta blokk</button>' +
      '</div>' +
      '<div id="rc-progress" class="progress"></div>' +
      '<textarea id="rc-text" placeholder="Ide jön a blokk szövege (fotóból automatikusan, vagy beillesztve)…">' + esc(r ? r.text : '') + '</textarea>' +
      '<button class="btn primary block" id="rc-parse">Feldolgozás</button>' +
      '</div>';

    if (r && r.lines) html += reviewHtml(r.lines);
    view.innerHTML = html;
    if (r && r.store) document.getElementById('rc-store').value = r.store;
    bindReceipt();
  }

  function ingSelect(sel) {
    let o = '<option value="skip"' + (sel ? '' : ' selected') + '>— kihagyom —</option>';
    App.CATEGORIES.forEach(function (c) {
      const list = App.INGREDIENTS.filter(function (i) { return i.cat === c.id; });
      if (!list.length) return;
      o += '<optgroup label="' + esc(c.name) + '">' + list.map(function (i) {
        return '<option value="' + i.key + '"' + (sel === i.key ? ' selected' : '') + '>' + esc(i.name) + '</option>';
      }).join('') + '</optgroup>';
    });
    return '<select data-role="key">' + o + '</select>';
  }

  function reviewHtml(lines) {
    const keep = lines.map(function (l, i) { return [l, i]; }).filter(function (p) { return p[0].kind === 'item' || p[0].kind === 'unknown'; });
    const skipped = lines.filter(function (l) { return l.kind !== 'item' && l.kind !== 'unknown'; });
    const label = { snack: 'nasi', nonfood: 'nem élelmiszer / összesítő', noise: 'fejléc / egyéb', skip: 'korábban kihagytad' };
    let h = '<div class="card"><h2>Ellenőrzés</h2>' +
      '<p class="small muted" style="margin:0 0 4px">' + keep.filter(function (p) { return p[0].kind === 'item'; }).length + ' tételt felismertem' +
      (keep.some(function (p) { return p[0].kind === 'unknown'; }) ? ', az ismeretleneknél válaszd ki, mi az (megjegyzem legközelebbre).' : '.') + '</p>';
    if (!keep.length) h += '<p class="muted">Nem találtam élelmiszer-tételt.</p>';
    keep.forEach(function (p) {
      const l = p[0];
      h += '<div class="rline" data-idx="' + p[1] + '">' +
        '<div class="raw">' + esc(l.raw) + (l.kind === 'unknown' ? ' <span class="badge soon">ismeretlen</span>' : '') + (l.learned ? ' <span class="badge ok">tanult</span>' : '') + '</div>' +
        '<div class="ctrl">' + ingSelect(l.key) + '<input type="number" min="1" data-role="qty" value="' + l.qty + '" aria-label="darab"></div>' +
        '</div>';
    });
    if (skipped.length) {
      h += '<details><summary>Kihagyott sorok (' + skipped.length + ')</summary><ul class="small muted">' +
        skipped.map(function (l) { return '<li>' + esc(l.raw) + ' — <i>' + label[l.kind] + '</i></li>'; }).join('') + '</ul></details>';
    }
    h += '<button class="btn primary block" id="rc-commit" style="margin-top:10px"' + (keep.length ? '' : ' disabled') + '>Hűtőbe teszem</button></div>';
    return h;
  }

  function bindReceipt() {
    const text = document.getElementById('rc-text');
    const store = document.getElementById('rc-store');
    const prog = document.getElementById('rc-progress');
    const STATUS = { 'loading tesseract core': 'OCR betöltése', 'initializing tesseract': 'OCR indítása', 'loading language traineddata': 'Magyar nyelvi adatok letöltése', 'initializing api': 'Előkészítés', 'recognizing text': 'Szöveg felismerése' };

    document.getElementById('rc-sample').onclick = function () { text.value = SAMPLE; store.value = 'Lidl'; };
    document.getElementById('rc-photo').onchange = function (e) {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      prog.textContent = 'Kép feldolgozása…';
      App.ocrImage(f, function (status, p) {
        prog.textContent = (STATUS[status] || status) + (p ? ' ' + Math.round(p * 100) + '%' : '');
      }).then(function (t) {
        text.value = t;
        prog.textContent = 'Kész. Nézd át a szöveget, majd nyomd meg a Feldolgozást.';
        parse();
      }).catch(function (err) {
        prog.textContent = '⚠️ ' + err.message + ' A blokk szövegét be is másolhatod kézzel.';
      });
    };
    function parse() {
      ui.receipt = { store: store.value, text: text.value, lines: App.parseReceipt(text.value, S.get().aliases) };
      renderReceipt();
      const rv = view.querySelector('.card:nth-of-type(2)');
      if (rv) rv.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    document.getElementById('rc-parse').onclick = parse;

    const commit = document.getElementById('rc-commit');
    if (commit) commit.onclick = function () {
      const lines = ui.receipt.lines;
      let added = 0;
      view.querySelectorAll('.rline').forEach(function (row) {
        const l = lines[parseInt(row.getAttribute('data-idx'), 10)];
        const key = row.querySelector('[data-role=key]').value;
        const qty = parseInt(row.querySelector('[data-role=qty]').value, 10) || 1;
        // tanulás: ha a felismerés eltér attól, amit a felhasználó választott
        if (l.lk && (l.kind === 'unknown' || key !== (l.key || 'skip'))) S.learnAlias(l.lk, key);
        if (key !== 'skip') { S.addItem({ key: key, qty: qty, source: 'blokk' }); added++; }
      });
      S.logReceipt(ui.receipt.store, added);
      ui.receipt = null;
      toast(added + ' tétel a hűtőben');
      go('huto');
    };
  }

  // ---------- Receptek (V1) ----------
  const MEALS = [['mind', 'Mind'], ['reggeli', 'Reggeli'], ['ebed', 'Ebéd'], ['vacsora', 'Vacsora'], ['desszert', 'Desszert']];

  function renderRecipes() {
    const have = S.haveKeys();
    const fridgeCount = S.get().items.filter(function (it) { return it.key; }).length;
    const seg = '<div class="seg"><button data-rview="ajanlott" class="' + (ui.recipeView === 'ajanlott' ? 'on' : '') + '">Ajánlott</button>' +
      '<button data-rview="korabbi" class="' + (ui.recipeView === 'korabbi' ? 'on' : '') + '">Korábbi receptjeim</button></div>';
    if (ui.recipeView === 'korabbi') {
      view.innerHTML = seg + historyHtml();
      bindRecipes();
      return;
    }
    let html = seg + '<div class="chips">' + MEALS.map(function (m) {
      return '<button class="chip' + (ui.recipeMeal === m[0] ? ' on' : '') + '" data-meal="' + m[0] + '">' + m[1] + '</button>';
    }).join('') + '</div>' +
      '<div class="chips">' +
      [[0, 'Csak ami megvan'], [1, 'Max 1 hiányzik'], [2, 'Max 2 hiányzik']].map(function (m) {
        return '<button class="chip' + (ui.recipeMaxMissing === m[0] ? ' on' : '') + '" data-miss="' + m[0] + '">' + m[1] + '</button>';
      }).join('') +
      '<button class="chip' + (ui.recipeMaxTime === 30 ? ' on' : '') + '" data-time="30">⏱ 30 perc alatt</button>' +
      '<button class="chip' + (ui.urgentFirst ? ' on' : '') + '" data-urgent="1">⏰ Lejárók előre</button>' +
      '</div>';

    if (!fridgeCount) {
      view.innerHTML = html + '<div class="empty"><div class="big">🍳</div><p>Előbb tegyél valamit a hűtőbe, és ajánlok belőle receptet.</p>' +
        '<button class="btn primary" data-goto="huto">Hűtő megnyitása</button></div>';
      bindRecipes();
      return;
    }

    const list = App.recommend(have, S.daysLeft, { meal: ui.recipeMeal, maxMissing: ui.recipeMaxMissing, maxTime: ui.recipeMaxTime, urgentFirst: ui.urgentFirst, profile: S.get().profile });
    if (!list.length) {
      html += '<div class="empty"><div class="big">🤔</div><p>Ezekkel a szűrőkkel nincs találat.</p><p class="small">Próbáld a „Max 2 hiányzik” szűrőt, vagy tölts fel több alapanyagot.</p></div>';
    }
    list.forEach(function (s) {
      const r = s.recipe;
      const pct = Math.round(s.coverage * 100);
      html += '<div class="card recipe" data-id="' + r.id + '">' +
        '<div class="row"><h3 class="grow" style="margin:0">' + esc(r.name) + '</h3>' +
        (s.missing.length ? '<span class="badge soon">' + s.missing.length + ' hiányzik</span>' : '<span class="badge ok">mindened megvan</span>') + '</div>' +
        '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
        '<div class="meta small muted"><span>⏱ ' + r.time + ' perc</span><span>👥 ' + r.servings + ' adag</span>' +
        (App.isHard(r) ? '<span class="badge">haladó</span>' : '') +
        (s.urgent.length ? '<span class="badge expired">felhasználja: ' + s.urgent.map(function (u) { return esc(ingName(u.key)).toLowerCase(); }).join(', ') + '</span>' : '') + '</div>' +
        (s.missing.length ? '<div class="small" style="margin-top:6px">Hiányzik: <b>' + s.missing.map(function (k) { return esc(ingName(k)); }).join(', ') + '</b></div>' : '') +
        '</div>';
    });
    view.innerHTML = html;
    bindRecipes();
  }

  function bindRecipes() {
    view.querySelectorAll('[data-rview]').forEach(function (b) { b.onclick = function () { ui.recipeView = b.getAttribute('data-rview'); render(); }; });
    view.querySelectorAll('[data-meal]').forEach(function (b) { b.onclick = function () { ui.recipeMeal = b.getAttribute('data-meal'); render(); }; });
    view.querySelectorAll('[data-miss]').forEach(function (b) { b.onclick = function () { ui.recipeMaxMissing = parseInt(b.getAttribute('data-miss'), 10); render(); }; });
    view.querySelectorAll('[data-time]').forEach(function (b) { b.onclick = function () { ui.recipeMaxTime = ui.recipeMaxTime ? 0 : 30; render(); }; });
    view.querySelectorAll('[data-urgent]').forEach(function (b) { b.onclick = function () { ui.urgentFirst = !ui.urgentFirst; render(); }; });
    view.querySelectorAll('.recipe').forEach(function (c) { c.onclick = function () { showRecipe(c.getAttribute('data-id')); }; });
  }


  // ---------- Recept részletei ----------
  function showRecipe(id) {
    const st = S.get();
    const r = App.RECIPES.find(function (x) { return x.id === id; });
    const have = S.haveKeys();
    const s = App.scoreRecipe(r, have, S.daysLeft);
    const allow = App.recipeAllowed(r, st.profile, { forOthers: ui.forOthers });
    const stat = S.recipeStats()[r.id];
    const beginner = st.profile.skill === 'kezdo';
    const ings = r.ing.map(function (i) {
      const ok = !!have[i.k];
      const cls = ok ? 'ok' : (i.opt ? 'opt' : 'no');
      const it = st.items.find(function (x) { return x.key === i.k; });
      const unsure = it && S.certainty(it) === 'bizonytalan';
      return '<li><span class="' + cls + '">' + (ok ? '✓' : (i.opt ? '○' : '✗')) + '</span><span class="grow">' + esc(ingName(i.k)) +
        (i.opt ? ' <span class="small muted">(elhagyható)</span>' : '') + (unsure ? ' <span class="badge soon">megvan még?</span>' : '') +
        '</span><span class="small muted">' + esc(i.a) + '</span></li>';
    }).join('');
    const steps = r.steps.map(function (txt) {
      const tips = beginner ? App.COOKING_TIPS.filter(function (t) { return t.re.test(txt); }) : [];
      return '<li>' + esc(txt) + tips.map(function (t) { return '<div class="tip">💡 ' + esc(t.tip) + '</div>'; }).join('') + '</li>';
    }).join('');
    let statHtml = '';
    if (stat) {
      statHtml = '<div class="card" style="background:var(--surface-2)"><b>Korábban</b><div class="small">' + stat.count + '× főzted, utoljára ' +
        (stat.daysAgo === 0 ? 'ma' : stat.daysAgo + ' napja') + (stat.lastRating ? ' · ' + RATINGS[stat.lastRating].icon + ' ' + RATINGS[stat.lastRating].text : '') + '</div>' +
        stat.notes.slice(-3).map(function (n) { return '<div class="small muted">„' + esc(n.note) + '” <span>(' + esc(n.date) + ')</span></div>'; }).join('') + '</div>';
    }
    const scale = ui.forOthers && ui.guests !== r.servings
      ? '<p class="small" style="color:var(--accent)">👥 ' + ui.guests + ' főre: a mennyiségeket szorozd ' + (Math.round(ui.guests / r.servings * 10) / 10).toString().replace('.', ',') + '-del.</p>' : '';
    openModal('<h2>' + esc(r.name) + '</h2>' +
      '<p class="small muted">⏱ ' + r.time + ' perc · 👥 ' + r.servings + ' adag' + (App.isHard(r) ? ' · <span class="badge">haladó</span>' : '') + '</p>' +
      scale + statHtml +
      (allow.warnings.length ? '<p class="small" style="color:var(--warn)">⚠️ ' + esc(allow.warnings.join(' · ')) + '</p>' : '') +
      '<h3>Hozzávalók</h3><ul class="ing-list">' + ings + '</ul>' +
      (s.missing.length ? '<p class="small">🛒 Vásárolni kell: <b>' + s.missing.map(ingName).map(esc).join(', ') + '</b></p>' : '') +
      '<h3>Elkészítés</h3><ol class="steps">' + steps + '</ol>' +
      '<div class="row" style="margin-top:14px"><button class="btn" id="rv-close">Bezár</button><span class="grow"></span>' +
      '<button class="btn primary" id="rv-cook">Ezt főzöm</button></div>');
    document.getElementById('rv-close').onclick = closeModal;
    document.getElementById('rv-cook').onclick = function () { beforeCooking(r); };
  }

  // Főzés előtt: a bizonytalan tételekre rákérdezünk
  function beforeCooking(r) {
    const st = S.get();
    const unsure = r.ing.map(function (i) { return st.items.find(function (x) { return x.key === i.k; }); })
      .filter(function (it) { return it && S.certainty(it) === 'bizonytalan'; });
    if (!unsure.length) return cooked(r);
    let changed = false;
    openModal('<h2>Mielőtt nekiállsz</h2><p class="small muted">Ezekben nem vagyok biztos. Megvannak még?</p>' + uncertainHtml(unsure, '') +
      '<div class="row" style="margin-top:12px"><span class="grow"></span><button class="btn primary" id="bc-go">Tovább</button></div>');
    bindUncertain(modalBody, function (a) { if (a !== 'van') changed = true; });
    document.getElementById('bc-go').onclick = function () {
      // ha valami elfogyott, visszamutatjuk a receptet a frissített hiánylistával
      if (changed) { toast('Hűtő frissítve, nézd meg, mi hiányzik'); showRecipe(r.id); render(); } else cooked(r);
    };
  }

  // Főzés után: értékelés, eltérés, levonás egy lépésben
  function cooked(r) {
    const have = S.haveKeys();
    const s = App.scoreRecipe(r, have, S.daysLeft);
    const usedKeys = s.present.concat(s.optPresent).filter(function (k) { return S.get().items.some(function (x) { return x.key === k; }); });
    let rating = 0;
    openModal('<h2>Jó étvágyat! 🍽️</h2>' +
      '<h3>Milyen lett?</h3><div class="row wrap" id="ck-rate">' +
      [1, 2, 3].map(function (n) { return '<button class="btn grow" data-rate="' + n + '">' + RATINGS[n].icon + ' ' + RATINGS[n].text + '</button>'; }).join('') + '</div>' +
      '<h3 style="margin-top:14px">Csináltál valamit másképp? <span class="small muted">(nem kötelező)</span></h3>' +
      '<input type="text" id="ck-note" placeholder="pl. dupla fokhagyma, tejföl helyett joghurt">' +
      (usedKeys.length ? '<h3 style="margin-top:14px">Mi fogyott el?</h3><p class="small muted" style="margin-top:0">A bejelöltekből egy csomagot levonok. A többire legközelebb rákérdezek.</p>' +
        usedKeys.map(function (k) {
          const it = S.get().items.find(function (x) { return x.key === k; });
          return '<label class="check"><input type="checkbox" value="' + k + '"' + (it.qty <= 1 ? ' checked' : '') + '>' + esc(it.name) + ' <span class="small muted">(' + it.qty + ' van)</span></label>';
        }).join('') : '') +
      '<div class="row" style="margin-top:14px"><button class="btn" id="ck-cancel">Mégse</button><span class="grow"></span><button class="btn primary" id="ck-ok">Mentés</button></div>');
    modalBody.querySelectorAll('[data-rate]').forEach(function (b) {
      b.onclick = function () {
        rating = parseInt(b.getAttribute('data-rate'), 10);
        modalBody.querySelectorAll('[data-rate]').forEach(function (x) { x.classList.toggle('primary', x === b); });
      };
    });
    document.getElementById('ck-cancel').onclick = closeModal;
    document.getElementById('ck-ok').onclick = function () {
      const keys = Array.prototype.map.call(modalBody.querySelectorAll('input[type=checkbox]:checked'), function (i) { return i.value; });
      S.consume(keys, usedKeys);
      S.addHistory({ recipeId: r.id, rating: rating || null, note: document.getElementById('ck-note').value.trim(), forOthers: ui.forOthers });
      closeModal(); toast('Elmentve a korábbi receptjeid közé'); render();
    };
  }

  // ---------- Korábbi receptjeim (V2) ----------
  function historyHtml() {
    const stats = S.recipeStats();
    const ids = Object.keys(stats).sort(function (a, b) { return stats[b].last.localeCompare(stats[a].last); });
    if (!ids.length) return '<div class="empty"><div class="big">📖</div><p>Még nem főztél semmit az appból.</p><p class="small">Ha egy receptnél az „Ezt főzöm” gombot nyomod, itt gyűlnek a kedvenceid.</p></div>';
    const total = S.get().history.length;
    return '<p class="small muted">' + total + ' főzés, ' + ids.length + ' különböző étel</p>' + ids.map(function (id) {
      const r = App.RECIPES.find(function (x) { return x.id === id; });
      if (!r) return '';
      const x = stats[id];
      const lastNote = x.notes.length ? x.notes[x.notes.length - 1].note : '';
      return '<div class="card recipe" data-id="' + id + '"><div class="row"><h3 class="grow" style="margin:0">' + esc(r.name) + '</h3>' +
        (x.lastRating ? '<span title="' + RATINGS[x.lastRating].text + '">' + RATINGS[x.lastRating].icon + '</span>' : '') + '</div>' +
        '<div class="small muted">' + x.count + '× · utoljára ' + (x.daysAgo === 0 ? 'ma' : x.daysAgo + ' napja') + '</div>' +
        (lastNote ? '<div class="small" style="margin-top:4px">„' + esc(lastNote) + '”</div>' : '') + '</div>';
    }).join('');
  }

  // ---------- Beállítások ----------
  function renderSettings() {
    const st = S.get();
    const p = st.profile;
    const staples = App.INGREDIENTS.filter(function (i) { return i.cat === 'fuszer'; });
    const allergyNames = p.allergies.map(function (id) { const a = App.ALLERGENS.find(function (x) { return x.id === id; }); return a ? a.name : id; });
    const waste = S.wasteThisMonth();
    view.innerHTML = '<div class="card stack"><h2>Ízlésprofil</h2>' +
      '<div class="small"><b>Nem szeretem:</b> ' + (p.dislikes.length ? esc(p.dislikes.map(ingName).join(', ')) : '<span class="muted">semmi</span>') + '</div>' +
      '<div class="small"><b>Allergia, étrend:</b> ' + (allergyNames.length ? esc(allergyNames.join(', ')) : '<span class="muted">nincs</span>') + '</div>' +
      '<div class="small"><b>Tudásszint:</b> ' + (p.skill === 'halado' ? 'haladó' : 'kezdő (magyarázatokkal)') + '</div>' +
      '<button class="btn" id="st-profile">Módosítás</button></div>' +
      '<div class="card"><h2>Mindig van otthon</h2><p class="small muted" style="margin-top:0">Ezeket nem kell a hűtőbe felvenni, a receptajánló meglévőnek veszi őket.</p>' +
      staples.map(function (i) {
        return '<label class="check"><input type="checkbox" data-staple="' + i.key + '"' + (st.staples[i.key] ? ' checked' : '') + '>' + esc(i.name) + '</label>';
      }).join('') + '</div>' +
      '<div class="card stack"><h2>Adatok</h2>' +
      '<p class="small muted" style="margin:0">Minden adat most ezen az eszközön, a böngészőben van. Beolvasott blokkok: ' + st.receipts.length +
      ', megtanult blokksorok: ' + Object.keys(st.aliases).length + ', főzések: ' + st.history.length +
      ', ebben a hónapban kidobva: ' + waste.length + '.</p>' +
      '<div class="row wrap"><button class="btn" id="st-export">Mentés fájlba</button>' +
      '<label class="btn">Visszatöltés fájlból<input type="file" id="st-import" accept="application/json" hidden></label>' +
      '<button class="btn danger" id="st-reset">Minden törlése</button></div></div>' +
      '<p class="small muted" style="text-align:center">Hűtő app · V2 · ' + App.RECIPES.length + ' recept, ' + App.INGREDIENTS.length + ' alapanyag</p>';

    document.getElementById('st-profile').onclick = function () { onboarding(0); };
    view.querySelectorAll('[data-staple]').forEach(function (cb) {
      cb.onchange = function () { S.setStaple(cb.getAttribute('data-staple'), cb.checked); };
    });
    document.getElementById('st-export').onclick = function () {
      const blob = new Blob([S.exportJson()], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'huto-app-mentes-' + S.isoDate(new Date()) + '.json';
      a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    };
    document.getElementById('st-import').onchange = function (e) {
      const f = e.target.files[0]; if (!f) return;
      f.text().then(function (t) { S.importJson(t); toast('Visszatöltve'); render(); })
        .catch(function (err) { toast('Hiba: ' + err.message); });
    };
    document.getElementById('st-reset').onclick = function () {
      if (confirm('Biztosan törlöd a hűtő tartalmát és minden beállítást? Ez nem vonható vissza.')) { S.reset(); toast('Törölve'); render(); }
    };
  }

  // ---------- Navigáció ----------
  const TITLES = { ma: 'Mit egyek ma?', huto: 'Hűtő', blokk: 'Blokk beolvasása', receptek: 'Receptek', beallitasok: 'Beállítások' };
  function render() {
    if (!TITLES[ui.tab]) ui.tab = 'ma';
    titleEl.textContent = TITLES[ui.tab];
    document.querySelectorAll('.tabbar button').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-tab') === ui.tab); });
    if (ui.tab === 'ma') renderToday();
    else if (ui.tab === 'huto') renderFridge();
    else if (ui.tab === 'blokk') renderReceipt();
    else if (ui.tab === 'receptek') renderRecipes();
    else renderSettings();
    view.querySelectorAll('[data-goto]').forEach(function (b) { b.onclick = function () { go(b.getAttribute('data-goto')); }; });
  }
  function go(tab) {
    ui.tab = tab;
    try { localStorage.setItem('hutoapp.tab', tab); } catch (e) {}
    render();
    window.scrollTo(0, 0);
  }
  document.querySelectorAll('.tabbar button').forEach(function (b) { b.onclick = function () { go(b.getAttribute('data-tab')); }; });

  render();
  if (!S.get().profile.onboarded) onboarding(0);
})();
