// V1–V2: receptajánlás a hűtő tartalma, az ízlésprofil és a korábbi főzések alapján. Nincs benne AI, csak pontozás.
window.App = window.App || {};

(function () {
  const SOON = 3; // ennyi napon belül lejáró tétel számít "sürgősnek"

  App.scoreRecipe = function (recipe, have, daysLeftFn) {
    const req = recipe.ing.filter(function (i) { return !i.opt; });
    const opt = recipe.ing.filter(function (i) { return i.opt; });
    const missing = [], present = [], urgent = [];
    req.forEach(function (i) {
      if (have[i.k]) present.push(i.k); else missing.push(i.k);
    });
    const optPresent = opt.filter(function (i) { return have[i.k]; }).map(function (i) { return i.k; });

    // A ténylegesen hűtőben lévő (nem "alap") tételek közül melyik jár le hamar
    present.concat(optPresent).forEach(function (k) {
      const it = have[k];
      if (it && !it.staple && daysLeftFn) {
        const d = daysLeftFn(it);
        if (d !== null && d <= SOON) urgent.push({ key: k, days: d });
      }
    });
    // Hány valódi (nem alap) hűtőtételt használ fel – ez a "hűtőürítés" mértéke
    const fridgeUsed = present.concat(optPresent).filter(function (k) { return have[k] && !have[k].staple; }).length;

    return {
      recipe: recipe,
      missing: missing,
      present: present,
      optPresent: optPresent,
      urgent: urgent,
      fridgeUsed: fridgeUsed,
      coverage: req.length ? present.length / req.length : 1
    };
  };

  // V2: profil szerinti szűrés. Allergia kemény szabály, "nem szeretem" puha (másnak főzésnél kikapcsolható).
  // Visszaad: { ok, reason, warnings: [szöveg] }
  App.recipeAllowed = function (recipe, profile, opts) {
    opts = opts || {};
    profile = profile || {};
    const banned = {};
    (profile.allergies || []).forEach(function (id) {
      const a = (App.ALLERGENS || []).find(function (x) { return x.id === id; });
      if (a) a.keys.forEach(function (k) { banned[k] = a.name; });
    });
    const disliked = {};
    if (!opts.forOthers) (profile.dislikes || []).forEach(function (k) { disliked[k] = true; });

    const warnings = [];
    for (let i = 0; i < recipe.ing.length; i++) {
      const ing = recipe.ing[i];
      if (banned[ing.k]) {
        if (!ing.opt) return { ok: false, reason: 'allergia: ' + banned[ing.k], warnings: [] };
        warnings.push('hagyd ki: ' + ((App.ingredientByKey(ing.k) || {}).name || ing.k) + ' (' + banned[ing.k] + ')');
      } else if (disliked[ing.k]) {
        if (!ing.opt) return { ok: false, reason: 'nem szereted', warnings: [] };
        warnings.push('kihagyható: ' + ((App.ingredientByKey(ing.k) || {}).name || ing.k));
      }
    }
    return { ok: true, reason: null, warnings: warnings };
  };

  App.isHard = function (recipe) { return (App.HARD_RECIPES || []).indexOf(recipe.id) !== -1; };

  // opts: { meal, maxMissing, maxTime, urgentFirst, profile, forOthers }
  App.recommend = function (have, daysLeftFn, opts) {
    opts = opts || {};
    const maxMissing = opts.maxMissing === undefined ? 2 : opts.maxMissing;
    return App.RECIPES
      .filter(function (r) { return !opts.meal || opts.meal === 'mind' || r.meal.indexOf(opts.meal) !== -1; })
      .filter(function (r) { return !opts.maxTime || r.time <= opts.maxTime; })
      .filter(function (r) { return !opts.cuisine || opts.cuisine === 'mind' || r.cuisine === opts.cuisine; })
      .filter(function (r) { return !opts.profile || App.recipeAllowed(r, opts.profile, opts).ok; })
      .map(function (r) { return App.scoreRecipe(r, have, daysLeftFn); })
      // legalább egy valódi hűtőtételt használjon (különben csak "alapokból" ajánlana)
      .filter(function (s) { return s.missing.length <= maxMissing && s.fridgeUsed > 0; })
      .sort(function (a, b) {
        if (opts.urgentFirst && a.urgent.length !== b.urgent.length) return b.urgent.length - a.urgent.length;
        if (a.missing.length !== b.missing.length) return a.missing.length - b.missing.length;
        if (a.urgent.length !== b.urgent.length) return b.urgent.length - a.urgent.length;
        if (a.fridgeUsed !== b.fridgeUsed) return b.fridgeUsed - a.fridgeUsed;
        return b.coverage - a.coverage;
      });
  };

  // Determinisztikus "véletlen": ugyanazon a napon ugyanazt adja, a "Másikat" gomb lépteti a seedet
  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0) / 4294967295;
  }

  // V2: "Mit egyek ma?" – három különböző szerepű javaslat.
  // opts: { profile, stats (store.recipeStats), forOthers, quick, seed, today }
  App.mitEgyekMa = function (have, daysLeftFn, opts) {
    opts = opts || {};
    const stats = opts.stats || {};
    const seed = String(opts.today || '') + ':' + (opts.seed || 0);
    const beginner = opts.profile && opts.profile.skill === 'kezdo' && !opts.forOthers;

    const pool = App.RECIPES
      .filter(function (r) { return r.meal.indexOf('ebed') !== -1 || r.meal.indexOf('vacsora') !== -1; }) // főétkezések
      .filter(function (r) { return !opts.quick || r.time <= 30; })
      .filter(function (r) { return !beginner || !App.isHard(r); })
      .filter(function (r) { return !opts.profile || App.recipeAllowed(r, opts.profile, opts).ok; })
      .map(function (r) { return App.scoreRecipe(r, have, daysLeftFn); })
      .filter(function (s) { return s.fridgeUsed > 0 && s.missing.length <= 1; })
      // ismétlés kerülése: amit az elmúlt 3 napban főztél, kimarad
      .filter(function (s) { const st = stats[s.recipe.id]; return !st || st.daysAgo > 3; });

    const used = {};
    // a „Másik javaslatok” gomb (seed) a legjobb ~5 jelölt között lépked, így tényleg mást mutat
    const shift = Math.max(0, opts.seed || 0);
    function take(list) {
      const free = list.filter(function (x) { return !used[x.recipe.id]; });
      if (!free.length) return null;
      const pick = free[shift % Math.min(free.length, 5)];
      used[pick.recipe.id] = true;
      return pick;
    }

    // 1) Mentsd meg, ami romlik – először ezt választjuk, mert ez a legszűkebb
    const rescue = take(pool.filter(function (s) { return s.urgent.length > 0; }).sort(function (a, b) {
      return (b.urgent.length - a.urgent.length) || (a.missing.length - b.missing.length) ||
        (hash(seed + a.recipe.id) - hash(seed + b.recipe.id));
    }));

    // 2) Biztos kedvenc – jól értékelt (vagy másnak főzésnél bevált) recept, amit egy ideje nem főztél
    const favCandidates = pool.filter(function (s) { const st = stats[s.recipe.id]; return st && (st.lastRating || 0) >= 2; });
    let favorite = take(favCandidates.sort(function (a, b) {
      const sa = stats[a.recipe.id], sb = stats[b.recipe.id];
      return (a.missing.length - b.missing.length) || ((sb.lastRating || 0) - (sa.lastRating || 0)) ||
        (sb.daysAgo - sa.daysAgo) || (hash(seed + a.recipe.id) - hash(seed + b.recipe.id));
    }));
    let favoriteIsFallback = false;
    if (!favorite) {
      // nincs még előzmény: egy klasszikus, amihez minden megvan
      favorite = take(pool.filter(function (s) { return s.missing.length === 0; }).sort(function (a, b) {
        return (b.fridgeUsed - a.fridgeUsed) || (hash(seed + a.recipe.id) - hash(seed + b.recipe.id));
      }));
      favoriteIsFallback = !!favorite;
    }

    // 3) Új felfedezés – még sosem főzted
    const wished = opts.wished || {};
    const discovery = take(pool.filter(function (s) { return !stats[s.recipe.id]; }).sort(function (a, b) {
      return ((wished[b.recipe.id] ? 1 : 0) - (wished[a.recipe.id] ? 1 : 0)) || (a.missing.length - b.missing.length) || (hash(seed + 'u' + a.recipe.id) - hash(seed + 'u' + b.recipe.id));
    }));

    return { favorite: favorite, favoriteIsFallback: favoriteIsFallback, rescue: rescue, discovery: discovery };
  };
})();
