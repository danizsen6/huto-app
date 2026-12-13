// Adattárolás. Most a böngésző localStorage-ában él (offline, fiók nélkül).
// Később ugyanez a felület kap egy Supabase-alapú megvalósítást, a UI-hoz nem kell nyúlni.
window.App = window.App || {};

(function () {
  const KEY = 'hutoapp.v1';
  const DAY = 24 * 60 * 60 * 1000;

  const byKey = {};
  App.INGREDIENTS.forEach(function (i) { byKey[i.key] = i; });
  App.ingredientByKey = function (k) { return byKey[k] || null; };

  function defaultState() {
    const staples = {};
    App.INGREDIENTS.forEach(function (i) { if (i.staple) staples[i.key] = true; });
    return {
      version: 2, items: [], staples: staples, aliases: {}, receipts: [],
      // V2
      profile: { onboarded: false, dislikes: [], allergies: [], skill: 'kezdo', name: '', people: 2, toured: false, taste: { likes: [], dislikes: [], dish: {}, ctry: {} } },
      history: [],   // [{ id, recipeId, date, rating: 1|2|3, stars: 1–5 (V7.3), note, forOthers }]
      waste: [],     // [{ key, name, date }]
      // V3
      shopping: [],  // [{ id, name, key, done, recipeId }]
      wishlist: [],  // [{ id, recipeId, title, url, addedAt }]
      chat: [],      // [{ from: 'me'|'bot', text, recipes, actions, at }]
      // V4
      prices: {},    // { key: { perUnit (Ft / alapegység), src: 'blokk'|'kezi', date } }
      plan: null,    // { createdAt, slots: [{ date, recipeId, servings, leftoverOf }] } – az aktuális hét (ma → vasárnap)
      planNext: null, // V7.4: előre megtervezett jövő hét (hétfő → vasárnap), legfeljebb egy
      planSettings: { days: 7, people: 2, budget: 0, leftovers: true, quick: false, goal: 'mind' },
      // V4.2: Fűszereim ({ id: true }); null = még nem nyitotta meg
      spices: null,
      // V5.1: mit mutatott már a Ma oldal ({ id: { d: utolsó nap, n: hányszor } }) és a választott alkalom
      seen: {},
      todayPrefs: { filter: 'mind', occasion: 'csaladi' },
      // V6: fiók – Egyedül vagy Háztartás (max 5 fő, közös hűtő, lista, blokkok)
      household: { mode: 'egyedul', size: 2, name: '', me: null, code: null, members: [] }
    };
  }
  // V6: a háztartásban közös mezők (a többi – ízlés, napló, chat – mindenkinek saját)
  const SHARED_KEYS = ['items', 'shopping', 'receipts', 'staples', 'prices', 'plan', 'planNext'];

  function safeRead() {
    try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; }
  }

  let state = safeRead() || defaultState();
  // hiányzó mezők pótlása régebbi mentésnél
  const def = defaultState();
  Object.keys(def).forEach(function (k) { if (state[k] === undefined) state[k] = def[k]; });
  Object.keys(def.profile).forEach(function (k) { if (state.profile[k] === undefined) state.profile[k] = def.profile[k]; });
  Object.keys(def.planSettings).forEach(function (k) { if (state.planSettings[k] === undefined) state.planSettings[k] = def.planSettings[k]; });

  Object.keys(def.household).forEach(function (k) { if (state.household[k] === undefined) state.household[k] = def.household[k]; });

  const listeners = [];
  // source: 'remote' ha a változás a háztartás többi tagjától jött (a szinkron ezt nem küldi vissza)
  function persist(source) {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { console.warn('Mentés nem sikerült', e); }
    listeners.forEach(function (fn) { fn(state, source || 'local'); });
  }
  // ki vette fel (csak háztartásban jelenik meg)
  function by() { const h = state.household; return h && h.mode === 'haztartas' && h.code && h.me ? h.me.name : undefined; }

  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function today() { const d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function isoDate(d) { const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000); return z.toISOString().slice(0, 10); }

  App.store = {
    get: function () { return state; },
    onChange: function (fn) { listeners.push(fn); },
    isoDate: isoDate,

    // Lejárati dátum becslése az alapanyag eltarthatósága alapján
    estimateExpiry: function (key) {
      const ing = byKey[key];
      const days = ing ? ing.days : 7;
      return isoDate(new Date(today().getTime() + days * DAY));
    },

    daysLeft: function (item) {
      if (!item.expiresAt) return null;
      const exp = new Date(item.expiresAt + 'T00:00:00');
      return Math.round((exp - today()) / DAY);
    },

    // Tétel hozzáadása. Ha ugyanaz az alapanyag már bent van, a darabszám nő, és a korábbi lejárat marad.
    // opts: { key | name, qty, unit, productId, expiresAt, source }
    // V5.2: egység (db, csomag, g, kg, ml, l) és termék (pl. „Mozzarella” a „Sajt” alapanyagon belül)
    addItem: function (opts) {
      const prod = opts.productId && App.productById ? App.productById(opts.productId) : null;
      const key = opts.key || (prod ? prod.key : null);
      const ing = key ? byKey[key] : null;
      if (ing && ing.staple && !prod) {
        // fűszer/alap: csak bekapcsoljuk, hogy van otthon
        state.staples[ing.key] = true;
        persist();
        return null;
      }
      const unit = opts.unit || (prod ? prod.unit : 'db');
      let qty = Number(opts.qty);
      if (!(qty > 0)) qty = prod && !opts.qty ? prod.amount : 1;
      const name = opts.name || (prod ? prod.name : ing ? ing.name : 'Ismeretlen');
      const existing = state.items.find(function (it) {
        if (prod) return it.productId === prod.id;
        if (key) return it.key === key && !it.productId;
        return !it.key && it.name.toLowerCase() === String(name).toLowerCase();
      });
      if (existing) {
        const conv = App.convertQty ? App.convertQty(qty, unit, existing.unit || 'db') : (unit === (existing.unit || 'db') ? qty : null);
        let add = conv;
        if (conv === null) {
          // nem átváltható egységek (pl. darabos hagyma + 350 g): darabosnál egy csomagnyit adunk hozzá
          const exCount = !existing.unit || existing.unit === 'db' || existing.unit === 'csomag';
          if (exCount) add = unit === 'db' || unit === 'csomag' ? qty : 1;
          else { const d = App.defaultUnit ? App.defaultUnit(key) : null; const c2 = d && App.convertQty ? App.convertQty(d.amount * qty, d.unit, existing.unit) : null; add = c2 === null ? 0 : c2; }
        }
        existing.qty = Math.round((existing.qty + add) * 1000) / 1000;
        existing.confirmedAt = isoDate(new Date());
        delete existing.used;
        if (opts.expiresAt && (!existing.expiresAt || opts.expiresAt < existing.expiresAt)) existing.expiresAt = opts.expiresAt;
        persist();
        return existing;
      }
      const item = {
        id: uid(),
        key: ing ? ing.key : null,
        name: name,
        cat: prod ? prod.cat : ing ? ing.cat : (opts.cat || 'egyeb'),
        qty: qty,
        unit: unit,
        addedAt: isoDate(new Date()),
        expiresAt: opts.expiresAt || (ing ? App.store.estimateExpiry(ing.key) : null),
        source: opts.source || 'kezi'
      };
      if (prod) item.productId = prod.id;
      if (by()) item.by = by();
      state.items.push(item);
      persist();
      return item;
    },
    // „Mi van itthon?” oldal: termék be/ki pipálása
    setProduct: function (productId, on) {
      if (on) return App.store.addItem({ productId: productId, source: 'lista-pipa' });
      state.items = state.items.filter(function (x) { return x.productId !== productId; });
      persist();
      return null;
    },

    updateItem: function (id, patch) {
      const it = state.items.find(function (x) { return x.id === id; });
      if (!it) return;
      Object.assign(it, patch);
      if (it.qty <= 0) state.items = state.items.filter(function (x) { return x.id !== id; });
      persist();
    },

    removeItem: function (id) {
      state.items = state.items.filter(function (x) { return x.id !== id; });
      persist();
    },

    // Főzés után: a megjelölt alapanyagokból 1-et levon (0-nál törli).
    // usedKeys: amit a recept használt, de nem fogyott el → "bizonytalan" lesz, legközelebb rákérdezünk.
    consume: function (keys, usedKeys) {
      keys.forEach(function (k) {
        const it = state.items.find(function (x) { return x.key === k; });
        if (!it) return;
        if (!it.unit || it.unit === 'db' || it.unit === 'csomag') it.qty -= 1; else it.qty = 0; // mért tétel: elfogyott
      });
      (usedKeys || []).forEach(function (k) {
        const it = state.items.find(function (x) { return x.key === k; });
        if (it && keys.indexOf(k) === -1) it.used = true;
      });
      state.items = state.items.filter(function (x) { return x.qty > 0; });
      persist();
    },

    // --- V2: bizonyosság ---
    // biztos: friss vagy nemrég megerősített; valoszinu: egy ideje nem néztük; bizonytalan: rákérdezünk
    certainty: function (item) {
      if (item.used) return 'bizonytalan';
      const left = App.store.daysLeft(item);
      if (left !== null && left < 0) return 'bizonytalan';
      const since = new Date(item.confirmedAt || item.addedAt || isoDate(new Date()));
      const age = Math.round((today() - new Date(isoDate(since) + 'T00:00:00')) / DAY);
      const ing = byKey[item.key];
      const limit = Math.min(ing ? ing.days : 14, 30);
      if (age <= 3) return 'biztos';
      if (age > limit) return 'bizonytalan';
      return 'valoszinu';
    },
    confirmItem: function (id) {
      const it = state.items.find(function (x) { return x.id === id; });
      if (!it) return;
      it.confirmedAt = isoDate(new Date());
      delete it.used;
      persist();
    },
    // "Kidobtam": törlés + pazarlás naplózása
    throwAway: function (id) {
      const it = state.items.find(function (x) { return x.id === id; });
      if (!it) return;
      // V5: a kidobott tétel becsült értéke (egy csomag ára) a pazarlás-statisztikához
      const ft = it.key && App.packInfo ? App.packInfo(it.key, state.prices).price : 0;
      state.waste.push({ key: it.key, name: it.name, date: isoDate(new Date()), ft: ft });
      if (state.waste.length > 500) state.waste.shift();
      state.items = state.items.filter(function (x) { return x.id !== id; });
      persist();
    },
    wasteThisMonth: function () {
      const m = isoDate(new Date()).slice(0, 7);
      return state.waste.filter(function (w) { return w.date.slice(0, 7) === m; });
    },

    // --- V3: bevásárlólista ---
    // names: szövegek vagy { name, key, q, unit } (V6: recept-mennyiséggel); ugyanaz a tétel összeadódik
    addToList: function (names, recipeId) {
      let added = 0;
      names.forEach(function (n) {
        const o = typeof n === 'object' && n ? n : { name: n };
        const name = String(o.name || '').trim();
        if (!name) return;
        let key = o.key || null;
        if (!key) { const c = App.classifyLine ? App.classifyLine(name, state.aliases) : { kind: 'unknown' }; key = c.kind === 'item' ? c.key : null; }
        const ing = key ? byKey[key] : null;
        const label = o.label ? o.label : ing && (o.key || App.normalize(ing.name) === App.normalize(name)) ? ing.name : name.charAt(0).toUpperCase() + name.slice(1);
        const fmt = function (q, u) { return App.fmtQty ? App.fmtQty(q, u === 'kg' ? 'kg' : 'db') : String(q); };
        const dup = state.shopping.find(function (s) { return !s.done && ((key && s.key === key) || App.normalize(s.name) === App.normalize(label)); });
        if (dup) {
          if (o.q && (dup.need || dup.need === 0) && dup.unit === o.unit && !dup.fromPlan) { dup.need += o.q; dup.amount = fmt(dup.need, dup.unit); }
          else if (!o.q && !dup.need && !dup.fromPlan) dup.qty = (dup.qty || 1) + 1;
          else if (o.q && !dup.need && !dup.fromPlan) { dup.need = o.q; dup.unit = o.unit; dup.amount = fmt(o.q, o.unit); }
          if (recipeId) { dup.recipes = dup.recipes || (dup.recipeId ? [dup.recipeId] : []); if (dup.recipes.indexOf(recipeId) === -1) dup.recipes.push(recipeId); }
          added++;
          return;
        }
        const it = { id: uid(), name: label, key: key, done: false, recipeId: recipeId || null, qty: 1 };
        if (recipeId) it.recipes = [recipeId];
        if (o.q) { it.need = o.q; it.unit = o.unit; it.amount = fmt(o.q, o.unit); }
        if (by()) it.by = by();
        state.shopping.push(it);
        added++;
      });
      persist();
      return added;
    },
    toggleListItem: function (id) {
      const s = state.shopping.find(function (x) { return x.id === id; });
      if (s) { s.done = !s.done; persist(); }
    },
    removeListItem: function (id) { state.shopping = state.shopping.filter(function (x) { return x.id !== id; }); persist(); },
    // V7.7: visszavonás – a recepthez felírt (még nem megvett) tételek lekerülnek; amit más recept is kért, csak a hivatkozás törlődik
    removeRecipeFromList: function (recipeId, entries) {
      let removed = 0;
      const sub = {}; (entries || []).forEach(function (e) { if (e && e.key && e.q) sub[e.key] = e.q; });
      state.shopping = state.shopping.filter(function (s) {
        if (s.done || s.fromPlan) return true;
        const rs = s.recipes || (s.recipeId ? [s.recipeId] : []);
        if (rs.indexOf(recipeId) === -1) return true;
        removed++;
        if (rs.length <= 1) return false;
        s.recipes = rs.filter(function (x) { return x !== recipeId; });
        if (s.recipeId === recipeId) s.recipeId = s.recipes[0];
        if (sub[s.key] && s.need) { s.need = Math.max(0, s.need - sub[s.key]); s.amount = App.fmtQty ? App.fmtQty(s.need, s.unit === 'kg' ? 'kg' : 'db') : String(s.need); }
        return true;
      });
      persist();
      return removed;
    },
    // A bepipált tételek: ami alapanyag (és nem nasi), a hűtőbe kerül; a lista ezekből kiürül
    boughtToFridge: function () {
      const done = state.shopping.filter(function (s) { return s.done; });
      let moved = 0;
      done.forEach(function (s) {
        if (!s.key) return;
        if (s.need && s.unit === 'kg' && !s.fromPlan) App.store.addItem(s.need < 1 ? { key: s.key, qty: Math.round(s.need * 1000), unit: 'g', source: 'lista' } : { key: s.key, qty: Math.round(s.need * 100) / 100, unit: 'kg', source: 'lista' });
        else if (s.need && s.unit === 'db' && !s.fromPlan) App.store.addItem({ key: s.key, qty: Math.ceil(s.need), unit: 'db', source: 'lista' });
        else App.store.addItem({ key: s.key, qty: s.qty || 1, source: 'lista' });
        moved++;
      });
      state.shopping = state.shopping.filter(function (s) { return !s.done; });
      persist();
      return { moved: moved, cleared: done.length };
    },

    // --- V4: árak, heti terv, lista a tervből ---
    setPrice: function (key, perUnit, src) {
      if (!key || !(perUnit > 0)) return;
      state.prices[key] = { perUnit: Math.round(perUnit), src: src || 'blokk', date: isoDate(new Date()) };
      persist();
    },
    clearPrice: function (key) { delete state.prices[key]; persist(); },
    setPlanSettings: function (patch) { Object.assign(state.planSettings, patch); persist(); },
    setPlan: function (slots, which) { state[which === 'next' ? 'planNext' : 'plan'] = slots ? { createdAt: which === 'next' && slots.length ? slots[0].date : isoDate(new Date()), slots: slots } : null; persist(); },
    // V7.4: ha elérkezett a jövő heti terv első napja, az lesz az aktuális terv
    rollPlans: function () {
      const t = isoDate(new Date());
      if (state.planNext && state.planNext.slots.length && state.planNext.slots[0].date <= t) { state.plan = state.planNext; state.plan.createdAt = state.planNext.slots[0].date; state.planNext = null; persist(); return true; }
      if (state.planNext && state.planNext.slots.length && state.planNext.slots[state.planNext.slots.length - 1].date < t) { state.planNext = null; persist(); }
      return false;
    },
    setPlanSlot: function (date, patch) {
      const p = [state.plan, state.planNext].find(function (pl) { return pl && pl.slots.some(function (x) { return x.date === date; }); });
      if (!p) return;
      const s = p.slots.find(function (x) { return x.date === date; });
      if (s) { Object.assign(s, patch); persist(); }
    },
    // A tervből számolt tételek a listára: a korábbi, még meg nem vett „tervből” tételeket lecseréli
    // V7.4: tag = 'next' a jövő heti tervhez; a két hét tételei külön sorok, és csak a saját hetük tételeit cserélik
    setPlanList: function (items, tag) {
      const nx = tag === 'next';
      const mine = function (s) { return s.fromPlan && (s.fromPlan === 'next') === nx; };
      state.shopping = state.shopping.filter(function (s) { return s.done || !mine(s); });
      let added = 0;
      items.forEach(function (it) {
        const dup = state.shopping.find(function (s) { return !s.done && s.key && s.key === it.key && (!s.fromPlan || mine(s)); });
        if (dup) { dup.amount = it.amount; dup.price = it.price; dup.qty = it.packs || 1; return; }
        state.shopping.push({ id: uid(), name: it.name, key: it.key, done: false, recipeId: null, fromPlan: nx ? 'next' : true, amount: it.amount, price: it.price, qty: it.packs || 1 });
        added++;
      });
      persist();
      return added;
    },

    // --- V3: kívánságlista ---
    addWish: function (w) {
      if (w.recipeId && state.wishlist.some(function (x) { return x.recipeId === w.recipeId && !w.url; })) return null;
      if (w.url && state.wishlist.some(function (x) { return x.url === w.url; })) return null;
      const item = { id: uid(), recipeId: w.recipeId || null, title: w.title || '', url: w.url || '', addedAt: isoDate(new Date()) };
      state.wishlist.unshift(item);
      persist();
      return item;
    },
    removeWish: function (id) { state.wishlist = state.wishlist.filter(function (x) { return x.id !== id; }); persist(); },
    isWished: function (recipeId) { return state.wishlist.some(function (x) { return x.recipeId === recipeId; }); },

    // --- V3: chat napló ---
    touch: function () { persist(); },
    addChat: function (m) {
      state.chat.push(Object.assign({ at: Date.now() }, m));
      if (state.chat.length > 60) state.chat = state.chat.slice(-60);
      persist();
    },
    clearChat: function () { state.chat = []; persist(); },

    // --- V2: profil és előzmények ---
    setProfile: function (patch) { Object.assign(state.profile, patch); persist(); },
    addHistory: function (entry) {
      const h = Object.assign({ id: uid(), date: isoDate(new Date()) }, entry);
      state.history.push(h);
      persist();
      return h;
    },
    removeHistory: function (id) { state.history = state.history.filter(function (x) { return x.id !== id; }); persist(); },
    updateHistory: function (id, patch) {
      const h = state.history.find(function (x) { return x.id === id; });
      if (h) { Object.assign(h, patch); persist(); }
    },
    // Receptenként összesítve: hányszor, mikor utoljára, átlagos értékelés, megjegyzések
    recipeStats: function () {
      const out = {};
      state.history.forEach(function (h) {
        if (!h.recipeId) return; // V6: saját, receptnélküli naplóbejegyzés
        const s = out[h.recipeId] || (out[h.recipeId] = { count: 0, last: null, ratings: [], stars: [], notes: [] });
        s.count++;
        if (!s.last || h.date > s.last) s.last = h.date;
        if (h.rating) s.ratings.push(h.rating);
        // V7.3: 1–5 csillag; a régi, háromfokú értékelést átszámoljuk (1 → 1, 2 → 3, 3 → 5)
        const st5 = h.stars || (h.rating ? [0, 1, 3, 5][h.rating] : 0); if (st5) s.stars.push(st5);
        if (h.note) s.notes.push({ date: h.date, note: h.note });
      });
      Object.keys(out).forEach(function (k) {
        const r = out[k].ratings;
        out[k].avg = r.length ? r.reduce(function (a, b) { return a + b; }, 0) / r.length : null;
        out[k].lastRating = r.length ? r[r.length - 1] : null;
        const sv = out[k].stars;
        out[k].lastStars = sv.length ? sv[sv.length - 1] : null;
        out[k].avgStars = sv.length ? Math.round(sv.reduce(function (a, b) { return a + b; }, 0) / sv.length * 10) / 10 : null;
        out[k].daysAgo = Math.round((today() - new Date(out[k].last + 'T00:00:00')) / DAY);
      });
      return out;
    },

    // V5.1: a Ma oldalon megmutatott étel naplózása (naponta egyszer számít)
    markSeen: function (id) {
      const d = isoDate(new Date());
      const x = state.seen[id] || (state.seen[id] = { d: null, n: 0 });
      if (x.d === d) return;
      x.d = d; x.n = Math.min((x.n || 0) + 1, 50);
      persist();
    },
    setTodayPrefs: function (p) { state.todayPrefs = Object.assign({}, state.todayPrefs, p); persist(); },

    setStaple: function (key, on) { state.staples[key] = !!on; persist(); },
    // Fűszereim: a bepipált fűszer a hozzá tartozó alapanyagot is „mindig van otthon”-ná teszi
    setSpice: function (id, on) {
      if (!state.spices) state.spices = {};
      if (on) state.spices[id] = true; else delete state.spices[id];
      const sp = (App.SPICES || []).find(function (x) { return x.id === id; });
      if (sp && sp.staple) {
        state.staples[sp.staple] = (App.SPICES || []).some(function (x) { return x.staple === sp.staple && state.spices[x.id]; });
      }
      persist();
    },
    initSpices: function () {
      if (state.spices) return;
      // első megnyitáskor a „Mindig van otthon” beállításból indulunk
      state.spices = {};
      const first = { so: 'so', bors: 'feketebors', orolt_paprika: 'edesnemes', fuszerek: 'majoranna', leveskocka: 'vegeta' };
      Object.keys(first).forEach(function (k) { if (state.staples[k]) state.spices[first[k]] = true; });
      if (state.staples.fuszerek) ['komeny', 'baberlevel', 'oregano', 'bazsalikom'].forEach(function (id) { state.spices[id] = true; });
      persist();
    },

    // Tanulás: ha a felhasználó egy ismeretlen blokksort alapanyaghoz rendel, megjegyezzük
    learnAlias: function (normLine, key) {
      if (!normLine) return;
      state.aliases[normLine] = key; // key lehet 'skip' is
      persist();
    },

    logReceipt: function (store, count, spend) {
      const rc = { id: uid(), date: isoDate(new Date()), store: store, items: count, spend: spend || null };
      if (by()) rc.by = by();
      state.receipts.push(rc);
      if (state.receipts.length > 50) state.receipts.shift();
      persist();
    },

    // Ami biztosan "van otthon": hűtő tételek + bekapcsolt alapok
    haveKeys: function () {
      const have = {};
      state.items.forEach(function (it) { if (it.key && it.qty > 0) have[it.key] = it; });
      Object.keys(state.staples).forEach(function (k) { if (state.staples[k]) have[k] = have[k] || { key: k, staple: true }; });
      return have;
    },

    exportJson: function () { return JSON.stringify(state, null, 2); },
    importJson: function (text) {
      const parsed = JSON.parse(text);
      if (!parsed || !Array.isArray(parsed.items)) throw new Error('Nem Hűtő app mentés');
      const d = defaultState();
      const hh = state.household; // V6: a háztartás-tagság nem a mentésfájlból jön
      state = Object.assign(d, parsed);
      state.household = hh || d.household;
      state.profile = Object.assign(defaultState().profile, parsed.profile || {});
      Object.keys(defaultState()).forEach(function (k) {
        if (Array.isArray(defaultState()[k]) && !Array.isArray(state[k])) state[k] = [];
      });
      persist();
    },
    reset: function () { state = defaultState(); persist(); },

    // --- V6: háztartás ---
    uid: uid,
    SHARED_KEYS: SHARED_KEYS,
    setHousehold: function (patch) { Object.assign(state.household, patch); persist('household'); },
    // a közös rész másolata (a szinkron ezt hasonlítja össze és küldi fel)
    sharedDoc: function () {
      const d = {};
      SHARED_KEYS.forEach(function (k) { d[k] = state[k] === undefined ? null : JSON.parse(JSON.stringify(state[k])); });
      return d;
    },
    // a többiek változásainak beírása (nem indít újabb feltöltést)
    applyShared: function (doc) {
      SHARED_KEYS.forEach(function (k) {
        if (!(k in doc)) return;
        const v = doc[k];
        if (k === 'plan' || k === 'planNext') state[k] = v || null;
        else if (Array.isArray(def[k])) state[k] = Array.isArray(v) ? v : [];
        else state[k] = v && typeof v === 'object' ? v : {};
      });
      persist('remote');
    },

    // csak tesztekhez
    _setState: function (s) { state = Object.assign(defaultState(), s); }
  };
})();
