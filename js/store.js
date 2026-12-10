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
      profile: { onboarded: false, dislikes: [], allergies: [], skill: 'kezdo' },
      history: [],   // [{ id, recipeId, date, rating: 1|2|3, note, forOthers }]
      waste: []      // [{ key, name, date }]
    };
  }

  function safeRead() {
    try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; }
  }

  let state = safeRead() || defaultState();
  // hiányzó mezők pótlása régebbi mentésnél
  const def = defaultState();
  Object.keys(def).forEach(function (k) { if (state[k] === undefined) state[k] = def[k]; });
  Object.keys(def.profile).forEach(function (k) { if (state.profile[k] === undefined) state.profile[k] = def.profile[k]; });

  const listeners = [];
  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { console.warn('Mentés nem sikerült', e); }
    listeners.forEach(function (fn) { fn(state); });
  }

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
    addItem: function (opts) {
      const ing = opts.key ? byKey[opts.key] : null;
      if (ing && ing.staple) {
        // fűszer/alap: csak bekapcsoljuk, hogy van otthon
        state.staples[ing.key] = true;
        persist();
        return null;
      }
      const qty = Math.max(1, Number(opts.qty) || 1);
      const existing = state.items.find(function (it) {
        return opts.key ? it.key === opts.key : (!it.key && it.name.toLowerCase() === String(opts.name).toLowerCase());
      });
      if (existing) {
        existing.qty += qty;
        existing.confirmedAt = isoDate(new Date());
        delete existing.used;
        if (opts.expiresAt && (!existing.expiresAt || opts.expiresAt < existing.expiresAt)) existing.expiresAt = opts.expiresAt;
        persist();
        return existing;
      }
      const item = {
        id: uid(),
        key: ing ? ing.key : null,
        name: opts.name || (ing ? ing.name : 'Ismeretlen'),
        cat: ing ? ing.cat : (opts.cat || 'egyeb'),
        qty: qty,
        addedAt: isoDate(new Date()),
        expiresAt: opts.expiresAt || (ing ? App.store.estimateExpiry(ing.key) : null),
        source: opts.source || 'kezi'
      };
      state.items.push(item);
      persist();
      return item;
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
        if (it) it.qty -= 1;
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
      state.waste.push({ key: it.key, name: it.name, date: isoDate(new Date()) });
      if (state.waste.length > 500) state.waste.shift();
      state.items = state.items.filter(function (x) { return x.id !== id; });
      persist();
    },
    wasteThisMonth: function () {
      const m = isoDate(new Date()).slice(0, 7);
      return state.waste.filter(function (w) { return w.date.slice(0, 7) === m; });
    },

    // --- V2: profil és előzmények ---
    setProfile: function (patch) { Object.assign(state.profile, patch); persist(); },
    addHistory: function (entry) {
      const h = Object.assign({ id: uid(), date: isoDate(new Date()) }, entry);
      state.history.push(h);
      persist();
      return h;
    },
    updateHistory: function (id, patch) {
      const h = state.history.find(function (x) { return x.id === id; });
      if (h) { Object.assign(h, patch); persist(); }
    },
    // Receptenként összesítve: hányszor, mikor utoljára, átlagos értékelés, megjegyzések
    recipeStats: function () {
      const out = {};
      state.history.forEach(function (h) {
        const s = out[h.recipeId] || (out[h.recipeId] = { count: 0, last: null, ratings: [], notes: [] });
        s.count++;
        if (!s.last || h.date > s.last) s.last = h.date;
        if (h.rating) s.ratings.push(h.rating);
        if (h.note) s.notes.push({ date: h.date, note: h.note });
      });
      Object.keys(out).forEach(function (k) {
        const r = out[k].ratings;
        out[k].avg = r.length ? r.reduce(function (a, b) { return a + b; }, 0) / r.length : null;
        out[k].lastRating = r.length ? r[r.length - 1] : null;
        out[k].daysAgo = Math.round((today() - new Date(out[k].last + 'T00:00:00')) / DAY);
      });
      return out;
    },

    setStaple: function (key, on) { state.staples[key] = !!on; persist(); },

    // Tanulás: ha a felhasználó egy ismeretlen blokksort alapanyaghoz rendel, megjegyezzük
    learnAlias: function (normLine, key) {
      if (!normLine) return;
      state.aliases[normLine] = key; // key lehet 'skip' is
      persist();
    },

    logReceipt: function (store, count) {
      state.receipts.push({ id: uid(), date: isoDate(new Date()), store: store, items: count });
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
      state = Object.assign(defaultState(), parsed);
      persist();
    },
    reset: function () { state = defaultState(); persist(); },

    // csak tesztekhez
    _setState: function (s) { state = Object.assign(defaultState(), s); }
  };
})();
