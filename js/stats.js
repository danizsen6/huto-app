// V5: elemzések – költés a blokkokból (a nasit is), pazarlás, főzési statisztika, éves összefoglaló.
// Csak számol, nem rajzol; a megjelenítés az app.js-ben (Statisztika oldal). Ingyenes, nincs benne AI.
window.App = window.App || {};
(function () {
  // Költési kategóriák fix sorrendben (a színek is ehhez a sorrendhez tartoznak, sosem cserélődnek)
  App.SPEND_CATS = [
    { id: 'tejtermek', name: 'Tejtermék, tojás' },
    { id: 'hus', name: 'Hús, hal' },
    { id: 'zoldseg', name: 'Zöldség, gyümölcs' },
    { id: 'kamra', name: 'Pékáru, kamra, fűszer' },
    { id: 'nasi', name: 'Nasi, édesség' },
    { id: 'egyeb', name: 'Egyéb élelmiszer' },
    { id: 'nonfood', name: 'Nem élelmiszer' }
  ];
  const CAT_MAP = { tejtermek: 'tejtermek', hus: 'hus', zoldseg: 'zoldseg', gyumolcs: 'zoldseg', pekaru: 'kamra', kamra: 'kamra', fuszer: 'kamra', egyeb: 'egyeb' };
  // összesítő / fizetési sorok: nem számítanak bele a költésbe
  const SUMMARY = /osszesen|osszeg|fizetendo|bankkartya|kartya|keszpenz|visszajaro|afa|kerekites|betetdij|reszosszeg|nyugta|adoszam/;

  // A blokksor végösszege Ft-ban (az utolsó szám a sor végén), vagy null
  App.receiptLineFt = function (raw) {
    const m = String(raw || '').match(/(\d{1,3}(?:[ .]\d{3})+|\d{2,6})(?:[.,]\d{2})?\s*(?:ft|huf)?\s*[a-e]?\s*$/i);
    if (!m) return null;
    const n = parseInt(m[1].replace(/[ .]/g, ''), 10);
    return n >= 10 && n <= 60000 ? n : null;
  };

  // Egy beolvasott blokk költése kategóriánként. lines: a feldolgozott sorok, chosen: { idx: kulcs } a felhasználó választása
  App.receiptSpend = function (lines, chosen) {
    const cats = {}; let total = 0;
    lines.forEach(function (l, i) {
      const norm = App.normalize(l.raw);
      if (l.kind === 'noise' || SUMMARY.test(norm)) return;
      const ft = App.receiptLineFt(l.raw);
      if (!ft) return;
      let c = null;
      const key = chosen && chosen[i] !== undefined ? chosen[i] : l.key;
      if (l.kind === 'snack') c = 'nasi';
      else if (l.kind === 'nonfood') c = 'nonfood';
      else if (key && key !== 'skip') { const ing = App.ingredientByKey(key); c = CAT_MAP[ing && ing.cat] || 'egyeb'; }
      else if (l.kind === 'item' || l.kind === 'unknown' || l.kind === 'skip') c = 'egyeb';
      if (!c) return;
      cats[c] = (cats[c] || 0) + ft; total += ft;
    });
    return { total: total, cats: cats };
  };

  function inPeriod(date, period, now) {
    return period === 'ev' ? date.slice(0, 4) === now.slice(0, 4) : date.slice(0, 7) === now.slice(0, 7);
  }

  // Összesítés egy időszakra: period 'honap' | 'ev'
  App.statsFor = function (st, period, today) {
    const now = today;
    const rec = st.receipts.filter(function (r) { return r.spend && inPeriod(r.date, period, now); });
    const cats = {}; let spend = 0;
    rec.forEach(function (r) { Object.keys(r.spend.cats).forEach(function (k) { cats[k] = (cats[k] || 0) + r.spend.cats[k]; }); spend += r.spend.total; });
    const waste = st.waste.filter(function (w) { return inPeriod(w.date, period, now); });
    const wasteFt = waste.reduce(function (a, w) {
      if (w.ft) return a + w.ft;
      return a + (w.key && App.packInfo ? App.packInfo(w.key, st.prices).price : 0);
    }, 0);
    const hist = st.history.filter(function (h) { return inPeriod(h.date, period, now); });
    const byRecipe = {}; const cuis = {}; let ratingSum = 0, ratingN = 0, prot = 0, cost = 0, n = 0;
    hist.forEach(function (h) {
      const r = App.RECIPES.find(function (x) { return x.id === h.recipeId; });
      if (!r) return;
      n++;
      byRecipe[r.id] = (byRecipe[r.id] || 0) + 1;
      cuis[r.cuisine] = (cuis[r.cuisine] || 0) + 1;
      if (h.rating) { ratingSum += h.rating; ratingN++; }
      if (App.recipeProtein) prot += App.recipeProtein(r);
      if (App.recipeCost) cost += App.recipeCost(r, r.servings, { prices: st.prices }).perServing;
    });
    // első alkalommal főzött receptek ebben az időszakban
    const before = {};
    st.history.forEach(function (h) { if (!inPeriod(h.date, period, now) && h.date < (period === 'ev' ? now.slice(0, 4) : now.slice(0, 7))) before[h.recipeId] = true; });
    const newOnes = Object.keys(byRecipe).filter(function (id) { return !before[id]; }).length;
    const top = Object.keys(byRecipe).sort(function (a, b) { return byRecipe[b] - byRecipe[a]; }).slice(0, 3)
      .map(function (id) { return { id: id, count: byRecipe[id] }; });
    // egymást követő hetek, amikben főztél (a mostanitól visszafelé)
    const weeks = {};
    st.history.forEach(function (h) { weeks[weekKey(h.date)] = true; });
    let streak = 0; let d = new Date(today + 'T12:00:00');
    while (weeks[weekKey(iso(d))]) { streak++; d.setDate(d.getDate() - 7); }
    return {
      receipts: rec.length, spend: spend, cats: cats,
      waste: waste.length, wasteFt: wasteFt,
      cooked: n, newOnes: newOnes, top: top, cuisines: cuis,
      avgRating: ratingN ? ratingSum / ratingN : 0, avgProtein: n ? Math.round(prot / n) : 0, avgCost: n ? Math.round(cost / n) : 0,
      streak: streak
    };
  };
  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function weekKey(isoDate) {
    const d = new Date(isoDate + 'T12:00:00');
    const day = (d.getDay() + 6) % 7; d.setDate(d.getDate() - day); // hétfő
    return iso(d);
  }
})();
