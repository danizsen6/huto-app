// V5.1: a „Mit egyek ma?” oldal logikája – recept → ország (térkép), szűrők, alkalmak, ismétlés nélküli sor.
// Nincs benne AI, csak pontozás. A megjelenítés az app.js-ben (renderToday).
window.App = window.App || {};
(function () {
  // ---------- Honnan jön az étel? ----------
  const CUISINE_COUNTRY = { hazai: 'HU', radnoti: 'HU', anya: 'HU', olasz: 'IT', spanyol: 'ES', thai: 'TH', kinai: 'CN', mexikoi: 'MX', mediterran: 'GR', delamerikai: 'AR' };
  const BY_ID = {
    // mediterrán
    shakshuka: 'TN', hummusz: 'LB', tabule: 'LB', padlizsankrem: 'LB', falafel: 'EG', ratatouille: 'FR',
    // dél-amerikai
    lomo_saltado: 'PE', ceviche: 'PE', huancaina: 'PE', feijoada: 'BR', pastel_choclo: 'CL', pabellon: 'VE', arroz_con_pollo: 'CO',
    // Radnóti és hazai, ami máshonnan jön
    r_lasagne: 'IT', r_milanoi: 'IT', r_tikka: 'IN', r_pasztorpite: 'GB', r_gyros_tal: 'GR', r_tortilla_rakott: 'MX',
    // anya receptjei
    anya_minestrone: 'IT', anya_lasagna: 'IT', anya_gnocchi: 'IT', anya_rizotto: 'IT', anya_paradicsomos_penne: 'IT', anya_pestos_spagetti: 'IT',
    anya_tortellini: 'IT', anya_edeskomenyes_kolbasz: 'IT', anya_porchetta: 'IT', anya_bruschetta: 'IT',
    anya_thai_csirkeleves: 'TH', anya_pho: 'VN', anya_chlodnik: 'PL', anya_lencsefozelek: 'IN', anya_tazsin: 'MA',
    anya_provence_csirke: 'FR', anya_boeuf_bourguignon: 'FR', anya_csirkemajkrem: 'FR', anya_ratatouille: 'FR',
    anya_paella: 'ES', anya_fokhagymas_garnela: 'ES', anya_sushi: 'JP', anya_gyors_kinai: 'CN', anya_gyros_salata: 'GR',
    anya_cezar_salata: 'MX', anya_jack_potato: 'US', anya_quinoa_salata: 'PE', anya_hummusz: 'LB', anya_babaganoush: 'LB', anya_tortilla: 'MX'
  };
  App.recipeCountry = function (r) {
    const k = r.country || BY_ID[r.id] || CUISINE_COUNTRY[r.cuisine] || (App.CUISINE_COUNTRY || {})[r.cuisine] || 'HU';
    return App.WORLD && App.WORLD.c[k] ? k : 'HU';
  };

  // ---------- Milyen étel? ----------
  const SOUP = /leves|gulyás rendesen|gazpacho|minestrone|tom kha|tom yum|chłodnik|pho\b/i;
  App.isSoup = function (r) { return r.acat === 'leves' || SOUP.test(r.name); };
  // köret, mártás, előétel, desszert: a Ma oldalon nem főétel
  const SIDE_IDS = ['crema_catalana', 'guacamole', 'tzatziki', 'pan_con_tomate', 'kinai_uborkasalata', 'padlizsankrem', 'hummusz', 'elote_salata',
    'arroz_rojo', 'anya_rizs', 'anya_zellerpure', 'anya_grizgaluska', 'anya_bruschetta', 'anya_grill_zoldseg', 'almas_pite_gyors', 'caprese', 'rizibizi'];
  // V7.1: „nagy étkezés”: nem reggeli jellegű, nem krém, nem édesség, nem szendvics
  App.isBigMeal = function (r) {
    const t = App.dishType ? App.dishType(r).id : '';
    if (r.meal.indexOf('desszert') !== -1 || t === 'kence' || t === 'edes') return false;
    // reggeli jellegű könnyű étel (rántotta, melegszendvics, pirítós): csak ha nem rendes főétel
    if (r.meal.indexOf('reggeli') !== -1 && ['reggeli', 'burger', 'egyeb', 'salata', 'pizza'].indexOf(t) !== -1) return false;
    if ((t === 'reggeli' || t === 'burger') && r.time <= 15) return false;
    return true;
  };
  App.isSide = function (r) { return r.acat === 'kence' || r.acat === 'hazi' || SIDE_IDS.indexOf(r.id) !== -1 || (App.SIDE_IDS_EXTRA || []).indexOf(r.id) !== -1; };
  const ONEPOT = /ragu|pörkölt|porkolt|paprikás|rakott|lecsó|curry|chili|paella|rizottó|rizotto|tokány|tál\b|tál |pirított|sült rizs|feijoada|tazsin|bourguignon|ratatouille|shakshuka|székelykáposzta|sólet|brassói|aprópecsenye|rizses hús|lasagn|tarhonya|csusza|nokedli|khao pad|chow mein|pad thai|massaman|pabellón|arroz con pollo|lomo saltado|cacciatora|töltött/i;
  App.isOnePot = function (r) { return !App.isSoup(r) && (r.acat === 'egytal' || ONEPOT.test(r.name)); };

  App.TODAY_FILTERS = [
    { id: 'mind', icon: '✨', name: 'Bármi' },
    { id: 'itthon', icon: '🏠', name: 'Legkevesebb hiányzik' },
    { id: 'gyors', icon: '⏱', name: 'Gyors' },
    { id: 'konnyu', icon: '🥗', name: 'Könnyű' },
    { id: 'feherje', icon: '💪', name: 'Fehérjés' },
    { id: 'egytal', icon: '🥘', name: 'Egytál' },
    { id: 'vega', icon: '🌱', name: 'Vega' },
    { id: 'leves', icon: '🍲', name: 'Leves' }
  ];
  function passFilter(r, f) {
    switch (f) {
      case 'gyors': return r.time <= 30 && !App.isSoup(r);
      case 'konnyu': return !App.isSoup(r) && App.healthScore(r) >= 1.5 && !/rakott|lasagn|töltött|rántott/i.test(r.name);
      case 'feherje': return !App.isSoup(r) && App.recipeProtein(r) >= 28;
      case 'egytal': return App.isOnePot(r);
      case 'vega': return !App.isSoup(r) && App.isVega(r);
      case 'leves': return App.isSoup(r);
      case 'itthon': return !App.isSoup(r);
      default: return !App.isSoup(r); // „Bármi”: leves csak, ha kifejezetten kéred
    }
  }

  // ---------- Alkalom (másnak főzök) ----------
  App.OCCASIONS = [
    { id: 'csaladi', icon: '🏡', name: 'Családi', desc: 'kiadós, ismerős ízek, amit mindenki szeret' },
    { id: 'barati', icon: '🍻', name: 'Baráti, laza', desc: 'közösből szedős, kézzel is ehető, nem kell nagy felhajtás' },
    { id: 'elegans', icon: '🥂', name: 'Elegáns este', desc: 'kicsit ünnepibb fogás, ami jól mutat a tányéron' },
    { id: 'randi', icon: '🕯️', name: 'Randi', desc: 'kettőre, nem túl nehéz, nem tart egész estig' }
  ];
  const OCC = {
    csaladi: { plus: /rakott|pörkölt|porkolt|paprikás|töltött|sült csirke|csirkecomb|rántott|lasagn|tepsis|vagdalt|brassói|tokány|székely|bolognai|rizses hús|sólet|gulyás/i, minus: /ceviche|tom yum|larb|mapo|sushi|curry|ajillo|rántotta|omlett|melegszendvics|bundás/i, prefHome: 1 },
    barati: { plus: /taco|burrito|fajitas|chili|pizza|quesadilla|enchilada|gyros|souvlaki|choripán|empanada|paella|tepsis|lasagn|bogrács|grill|wrap|tortilla|saté|bravas|albóndigas|hiperoldalas|nachos|feijoada|curry/i, minus: /főzelék|fozelek|rántotta|omlett|melegszendvics|csusza|grízgaluska/i },
    elegans: { plus: /bourguignon|lazac|pisztráng|rizottó|rizotto|gnocchi|steak|chimichurri|cacciatora|porchetta|pancetta peti|paella|tazsin|provence|massaman|ceviche|gambas|garnéla|sült hal|párolt hal|lasagn|bélszín|kacsa|souvlaki/i, minus: /főzelék|fozelek|melegszendvics|rántotta|omlett|wrap|quesadilla|choripán|sajtos-tejfölös|krumplis tészta|káposztás tészta|paprikás krumpli|rizibizi|virsli|bundás|tarhonya/i, hard: 1 },
    randi: { plus: /rizottó|rizotto|gnocchi|carbonara|pesto|steak|chimichurri|lazac|pisztráng|garnéla|gambas|ceviche|pad thai|curry|tortellini|penne|cacciatora|provence|sült hal/i, minus: /főzelék|fozelek|melegszendvics|rántotta|bab|lencse|csülök|sólet|fokhagymás|chili|tepsis|bogrács|hiperoldalas|kolbász/i, maxTime: 75 }
  };
  function occasionScore(r, occ) {
    const o = OCC[occ]; if (!o) return 0;
    let s = 0;
    if (o.plus.test(r.name)) s += 3;
    if (o.minus.test(r.name)) s -= 4;
    if (o.prefHome && /hazai|radnoti|anya/.test(r.cuisine)) s += 1;
    if (o.hard && App.isHard(r)) s += 1;
    if (o.maxTime && r.time > o.maxTime) s -= 3;
    if (occ !== 'csaladi' && App.isOnePot(r) && /főzelék|krumpli/i.test(r.name)) s -= 1;
    return s;
  }
  App.occasionOk = function (r, occ) { return occasionScore(r, occ) > -3; };

  function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967295; }
  function daysBetween(a, b) { return Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 86400000); }

  // A mai sor: legfeljebb `size` különböző étel, szerepekkel.
  // opts: { profile, stats, forOthers, occasion, filter, today, round, seen: {id: {d, n}}, wished, skip: [id] }
  App.todayLineup = function (have, daysLeftFn, opts) {
    opts = opts || {};
    const stats = opts.stats || {}, seen = opts.seen || {}, today = opts.today || '';
    const filter = opts.filter || 'mind';
    const beginner = opts.profile && opts.profile.skill === 'kezdo' && !opts.forOthers;
    const nameKey = function (r) { return App.normalize(r.name).replace(/\(.*\)/, '').trim(); };
    const skip = {}; (opts.skip || []).forEach(function (id) { skip[id] = true; const r = App.RECIPES.find(function (q) { return q.id === id; }); if (r) skip['n:' + nameKey(r)] = true; });
    const size = opts.size || 6;

    let wide = false; // V7.3: egy konyhára szűrve, ha kevés a jelölt, a hiányzók száma nem számít
    function base(strict) {
      return App.RECIPES
        .filter(function (r) { return !opts.country || App.recipeCountry(r) === opts.country; }) // V7.3: a pörgetett konyha
        .filter(function (r) { return !r.noSuggest && !App.isSide(r) && !skip[r.id] && !skip['n:' + nameKey(r)]; })
        .filter(function (r) { return r.meal.indexOf('ebed') !== -1 || r.meal.indexOf('vacsora') !== -1; })
        .filter(function (r) { return App.isBigMeal(r); }) // V7.1: a Ma oldalon csak rendes főétkezés
        .filter(function (r) { return passFilter(r, opts.forOthers ? 'mind' : filter); })
        .filter(function (r) { return !beginner || wide || !App.isHard(r); }) // V7.4: egy konyhára szűrve kezdőnek is jöhet a nehezebb, ha kevés a jelölt
        // másnak főzésnél az alkalom a kategória: először csak ami tényleg illik hozzá
        .filter(function (r) { return !opts.forOthers || !opts.occasion || (strict ? occasionScore(r, opts.occasion) >= 1 : App.occasionOk(r, opts.occasion)); })
        .filter(function (r) { return !opts.profile || App.recipeAllowed(r, opts.profile, opts.forOthers && opts.ownTaste ? Object.assign({}, opts, { forOthers: false }) : opts).ok; })
        .map(function (r) { return App.scoreRecipe(r, have, daysLeftFn); })
        .filter(function (s) { return wide || (strict ? (s.fridgeUsed > 0 && s.missing.length <= 1) : s.missing.length <= (opts.forOthers ? 9 : creative ? 5 : 3)); })
        .filter(function (s) { const st = stats[s.recipe.id]; return wide || !st || st.daysAgo > 3; });
    }
    // V5.6: alapból kreatív – nem csak abból, ami itthon van; a „Legkevesebb hiányzik” szűrő adja a régi, hűtőközeli sorrendet
    const creative = filter !== 'itthon' || opts.forOthers; // V7.4: másnak főzésnél a minél jobb recept számít, nem a hűtő
    let pool = creative ? base(false) : base(true), relaxed = false;
    if (!creative && pool.length < (opts.forOthers ? 5 : 3)) { pool = pool.concat(base(false).filter(function (s) { return pool.indexOf(s) === -1 && !pool.some(function (p) { return p.recipe.id === s.recipe.id; }); })); relaxed = true; }
    if (opts.country && pool.length < 8) { wide = true; const more = base(false).filter(function (s) { return !pool.some(function (p) { return p.recipe.id === s.recipe.id; }); }); if (more.length) { pool = pool.concat(more); relaxed = true; } }

    // pontszám: kevés hiány, hűtőürítés, sürgős tételek, alkalom; levonás, ha mostanában már láttad
    const seedStr = today + ':' + (opts.round || 0) + ':' + filter + ':' + (opts.occasion || '') + ':' + (opts.country || '');
    pool.forEach(function (s) {
      const r = s.recipe, st = stats[r.id], sn = seen[r.id];
      let sc = creative
        ? 4 - s.missing.length * 0.55 + Math.min(s.fridgeUsed, 4) * 0.25 + s.urgent.length * 0.8 + (st ? 0 : 1.4) + (sn ? 0 : 1.2)
        : 4 - s.missing.length * 1.6 + Math.min(s.fridgeUsed, 4) * 0.5 + s.urgent.length * 1.2;
      if (opts.forOthers) {
        // V7.4: vendégnek a legjobb: alkalomhoz illik, nálad bevált (csillag), ne legyen túl egyszerű; a hiány alig számít
        sc += 0.35 * s.missing.length + occasionScore(r, opts.occasion) * 1.8 + (st && st.avgStars ? (st.avgStars - 3) * 1.2 : st && (st.avg || 0) >= 2 ? 1.5 : 0) + (App.isHard(r) ? 0.3 : 0) + (r.time >= 40 ? 0.4 : 0);
        if (opts.ownTaste && App.tasteScore) sc += App.tasteScore(r, opts.profile);
      } else if (App.tasteScore && opts.profile) sc += App.tasteScore(r, opts.profile) * 0.8;
      if (sn && sn.d !== today) {
        const ago = daysBetween(sn.d, today);
        if (ago <= 2) sc -= 5; else if (ago <= 6) sc -= 2;
        sc -= Math.min(sn.n || 0, 6) * 0.35; // amit sokszor mutattam, hátrébb kerül (pl. falafel)
      }
      if (opts.wished && opts.wished[r.id]) sc += 1;
      sc += hash(seedStr + r.id) * (creative ? 3.6 : 2.2); // napi változatosság
      s.score = sc;
    });
    pool.sort(function (a, b) { return b.score - a.score; });

    const used = {}, names = {}, out = [];
    const countryN = {};
    function push(s, role) {
      if (!s || used[s.recipe.id] || out.length >= size) return;
      const nm = nameKey(s.recipe);
      if (names[nm]) return; // ugyanaz az étel két receptből (pl. két ratatouille): csak egyszer
      used[s.recipe.id] = true; names[nm] = true; out.push({ s: s, role: role });
      const c = App.recipeCountry(s.recipe); countryN[c] = (countryN[c] || 0) + 1;
    }
    // 1) ami romlik
    if (!opts.forOthers) push(pool.filter(function (s) { return s.urgent.length; }).sort(function (a, b) { return b.urgent.length - a.urgent.length || b.score - a.score; })[0], 'rescue');
    // 2) bevált kedvenc
    push(pool.filter(function (s) { const st = stats[s.recipe.id]; return st && (st.lastRating || 0) >= 2 && !used[s.recipe.id]; })[0], 'favorite');
    // 3) új felfedezés
    push(pool.filter(function (s) { return !stats[s.recipe.id] && !used[s.recipe.id]; })[0], 'discovery');
    // 4) a többi: változatos konyhák (egy országból legfeljebb 2)
    pool.forEach(function (s) { if (!used[s.recipe.id] && (countryN[App.recipeCountry(s.recipe)] || 0) < 2) push(s, 'more'); });
    pool.forEach(function (s) { push(s, 'more'); });
    return { list: out, relaxed: relaxed, total: pool.length };
  };

  // V7.3: a konyha-pörgető országai – ahol legalább `min` (5) rendes főétel van; minden receptfrissítéssel magától bővül
  App.wheelCountries = function (min) {
    min = min || 5;
    const n = {};
    App.RECIPES.forEach(function (r) {
      if (r.noSuggest || App.isSide(r) || !App.isBigMeal(r) || App.isSoup(r) || (r.meal.indexOf('ebed') === -1 && r.meal.indexOf('vacsora') === -1)) return; // ugyanaz, amit a Ma pakli mutathat
      const c = App.recipeCountry(r); n[c] = (n[c] || 0) + 1;
    });
    const SHORT = { US: 'USA', KR: 'Korea', GB: 'Anglia', ZA: 'Dél-Afrika', AE: 'Emírségek', CZ: 'Csehország' };
    return Object.keys(n).filter(function (c) { return n[c] >= min && App.WORLD && App.WORLD.c[c]; })
      .map(function (c) { const w = App.WORLD.c[c]; return { code: c, n: SHORT[c] || w.n, f: w.f, count: n[c] }; })
      .sort(function (a, b) { return a.n.localeCompare(b.n, 'hu'); });
  };

  // V6: végtelen húzás – a következő étel véletlenszerűen a legjobb jelöltek közül, ismétlés nélkül
  // exclude: az eddig mutatott receptek; first: az első kártyánál a szerep-sorrend számít (romló → kedvenc → új)
  App.todayNext = function (have, daysLeftFn, opts, exclude, first) {
    let lu = App.todayLineup(have, daysLeftFn, Object.assign({}, opts, { skip: exclude, size: 40 }));
    if (!lu.list.length && exclude.length) lu = App.todayLineup(have, daysLeftFn, Object.assign({}, opts, { skip: exclude.slice(-3), size: 40 }));
    const list = lu.list;
    if (!list.length) return null;
    if (first) return Object.assign({ relaxed: lu.relaxed }, list[0]);
    // súlyozott véletlen a legjobb 8 közül (a jobbak gyakrabban jönnek, de nem mindig ugyanaz)
    const top = list.slice(0, 8);
    const w = top.map(function (x, i) { return 1 / (1 + i * 0.45); });
    let r = Math.random() * w.reduce(function (a, b) { return a + b; }, 0), k = 0;
    while (k < top.length - 1 && (r -= w[k]) > 0) k++;
    return Object.assign({ relaxed: lu.relaxed }, top[k]);
  };
})();
