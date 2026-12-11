// V3–V4: konyhai segéd chat – AI nélkül, a saját receptbázis, a hűtő, a heti terv és az árak fölött.
// Szándékok: link mentése, listára írás, "ezt akarom főzni", helyettesítés, eltarthatóság, fogások, "mit főzzek X-ből".
// A válasz egy objektum: { text, recipes?: [id], actions?: [...] } – a felület rajzolja ki.
window.App = window.App || {};

(function () {
  const N = function (s) { return App.normalize(s); };

  // Helyettesítések (kulcs: alapanyag)
  App.SUBSTITUTES = {
    tejfol: ['görög joghurt (1:1, főzésnél a végén keverd bele)', 'főzőtejszín (hígabb lesz)'],
    tejszin: ['tejföl + kevés tej (főzéshez)', 'tej + 1 ek vaj (sűrítéshez kevés liszttel)'],
    vaj: ['olaj (sütéshez 3/4 annyi)', 'margarin (1:1)'],
    tej: ['víz + kevés tejszín vagy tejföl', 'növényi ital (zab, szója)'],
    tojas: ['panírozáshoz: tej + liszt keveréke', 'süteménybe: 1 érett banán vagy 3 ek joghurt / tojás'],
    zsemlemorzsa: ['darált zabpehely', 'összetört kukoricapehely (ropogósabb)', 'pirított, ledarált kenyér'],
    liszt: ['sűrítéshez: kukoricakeményítő (fele annyi, hideg vízzel elkeverve)'],
    paradicsomszosz: ['friss paradicsom lereszelve, kicsit beforralva', 'sűrített paradicsom vízzel hígítva (1 ek : 1 dl)'],
    paradicsom: ['passata vagy darabolt konzervparadicsom'],
    csirkemell: ['csirkecomb filé (szaftosabb, pár perccel tovább süsd)', 'pulykamell'],
    csirkecomb: ['csirkemell (rövidebb ideig süsd, hogy ne száradjon ki)'],
    daralthus: ['vöröslencse (vegán, 1/3 annyi száraz lencse)', 'apróra vágott gomba'],
    sajt: ['bármilyen félkemény sajt (trappista, gouda, edami egymás helyett mehet)'],
    feta: ['juhtúró', 'sózott túró'],
    turo: ['ricotta', 'krémtúró'],
    citrom: ['egy kevés ecet (savanyításra, fele annyi)', 'lime'],
    rizs: ['bulgur', 'kuszkusz (csak le kell forrázni)'],
    teszta: ['bármilyen más száraztészta – a főzési időt a csomagolásról nézd'],
    kolbasz: ['füstölt szalonna', 'virsli'],
    szalonna: ['kolbász', 'bacon', 'kevés füstölt paprika vegán változathoz'],
    hagyma: ['lilahagyma', 'póréhagyma', 'kevés hagymapor'],
    fokhagyma: ['fokhagymapor (1 gerezd ≈ 1/4 tk)'],
    paprika: ['kaliforniai paprika', 'kápia', 'közepesen erős: kevés chili'],
    zab: ['búzadara (gríz) – kásának'],
    griz: ['zabpehely (kásának)', 'kukoricadara'],
    tortilla: ['vékony palacsinta', 'pita']
  };

  // Alapanyag-felismerés szabad szövegben (ragozott alakokkal: "csirkéből", "tejfölt")
  const ALIAS_WORDS = [];
  App.INGREDIENTS.forEach(function (i) {
    i.aliases.concat([i.name]).forEach(function (a) {
      if (a.charAt(0) === '*') return;
      const n = N(a);
      if (n.indexOf(' ') !== -1 || n.length < 3) return; // csak egyszavas alias
      ALIAS_WORDS.push({ w: n, key: i.key });
    });
  });
  // gyakori köznyelvi szavak
  [['csirke', 'csirkemell'], ['csirke', 'csirkecomb'], ['hus', 'daralthus'], ['krumpli', 'krumpli'], ['tejfol', 'tejfol']]
    .forEach(function (p) { ALIAS_WORDS.push({ w: p[0], key: p[1] }); });

  const SUFFIX = /^(t|at|et|ot|ja|je|jat|jet|jal|jel|val|vel|bol|ben|ban|ba|be|ra|re|rol|tol|hoz|hez|nak|nek|ak|ek|ok|as|es|os)?$/;
  function wordMatches(word, alias) {
    // magánhangzó-változás a tő végén: csirke → csirkéből (ékezet nélkül csirkebol), alma → almát
    if (word === alias) return true;
    // rövid szó (tej, vaj, hal, bab): csak tipikus raggal ("tejet", "vajjal", "halból")
    if (alias.length <= 3) return word.indexOf(alias) === 0 && SUFFIX.test(word.slice(alias.length));
    const stem = alias.slice(0, Math.max(4, alias.length - 1));
    if (word.indexOf(stem) === 0 && word.length <= alias.length + 6) return true;
    // V4: elgépelés-tűrés hosszabb szavaknál (csirkemel, paradicsm, tejfolt → tejföl): a szó eleje legfeljebb 1 betűben tér el
    if (alias.length >= 7 && word.length >= alias.length - 1) return lev1(word.slice(0, alias.length), alias) || lev1(word.slice(0, alias.length - 1), alias) || lev1(word.slice(0, alias.length + 1), alias);
    return false;
  }
  // pontosan 0 vagy 1 szerkesztési lépés (csere, kihagyás, betoldás)
  function lev1(a, b) {
    if (a === b) return true;
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0, j = 0, d = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++d > 1) return false;
      if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; }
    }
    return d + (a.length - i) + (b.length - j) <= 1;
  }

  // Szavanként csoportosítva: "csirke" → [csirkemell, csirkecomb] – a receptben ezek közül bármelyik elég
  App.findIngredientGroups = function (text) {
    const groups = [];
    N(text).split(' ').filter(Boolean).forEach(function (w) {
      // csak a leghosszabb egyező alias számít ("tejfolt" → tejföl, nem tej)
      let best = 0;
      const g = {};
      ALIAS_WORDS.forEach(function (a) {
        if (!wordMatches(w, a.w)) return;
        if (a.w.length > best) { best = a.w.length; Object.keys(g).forEach(function (k) { delete g[k]; }); }
        if (a.w.length === best) g[a.key] = true;
      });
      const keys = Object.keys(g);
      if (keys.length) groups.push(keys);
    });
    return groups;
  };
  App.findIngredients = function (text) {
    const found = {};
    App.findIngredientGroups(text).forEach(function (g) { g.forEach(function (k) { found[k] = true; }); });
    return Object.keys(found);
  };

  // Recept keresése név alapján. V4: ragozott és összetett szavak is ("gulyáshoz" → gulyásleves,
  // "paprikás csirkét" → csirkepaprikás). Elöl az a recept, amelyik a kérdés több tartalmas szavát lefedi,
  // azon belül a nagyobb névlefedettség; legalább a név felét le kell fednie.
  const RECIPE_FILLER = /^(szeretnek|szeretnem|akarok|akarom|fozni|fozzek|fozok|csinalni|keszitenek|kesziteni|recept|receptet|receptje|ezt|azt|egy|valami|ma|holnap|este|nekem|neki|kellene|kene|hogyan|hogy|kell|lesz|van|mai)$/;
  function stemOf(w) { return w.replace(/(hoz|hez|bol|ben|ban|nak|nek|val|vel|rol|tol|kat|ket|ot|et|at|t)$/, ''); }
  App.findRecipe = function (text) {
    const words = N(text).split(' ').filter(function (w) { return w.length >= 3 && !RECIPE_FILLER.test(w); });
    if (!words.length) return null;
    let best = null, bestKey = [0, 0];
    App.findRecipe.last = { ratio: 0, norm: 0 };
    App.RECIPES.forEach(function (r) {
      const nameWords = N(r.name).split(' ').filter(function (w) { return w.length >= 3; });
      const total = nameWords.reduce(function (s, w) { return s + w.length; }, 0);
      const used = {};
      let score = 0;
      nameWords.forEach(function (nw) {
        let exact = false, cov = 0;
        words.forEach(function (w, i) {
          if (wordMatches(w, nw) || wordMatches(nw, w)) { exact = true; used[i] = true; return; }
          const s = stemOf(w);
          if (s.length < 5) return;
          const at = nw.indexOf(s);
          if (at === -1) return;
          used[i] = true;
          // összetett szó eleje (az étel „feje”): ha a név felét adja, majdnem teljes egyezés
          cov += at === 0 && s.length * 2 >= nw.length ? nw.length * 0.9 : s.length * 0.9;
        });
        score += exact ? nw.length : Math.min(nw.length, cov);
      });
      const norm = score / total;
      if (norm < 0.5) return;
      const key = [Object.keys(used).length / words.length, norm];
      if (key[0] > bestKey[0] || (key[0] === bestKey[0] && key[1] > bestKey[1])) { bestKey = key; best = r; }
      App.findRecipe.last = { ratio: bestKey[0], norm: bestKey[1] };
    });
    return best;
  };

  const URL_RE = /(https?:\/\/[^\s]+)/i;
  function has(t, list) { return list.some(function (x) { return t.indexOf(x) !== -1; }); }
  function names(keys) { return keys.map(function (k) { return (App.ingredientByKey(k) || {}).name || k; }); }
  function lc(s) { return String(s).toLowerCase(); }
  function ft(n) { return App.fmtFt ? App.fmtFt(App.roundFt(n)) : Math.round(n) + ' Ft'; }
  function byId(id) { return App.RECIPES.find(function (r) { return r.id === id; }); }
  // szó eleji egyezés a normalizált szövegben (pl. "leves" ne találjon a "levesebb"-re félúton)
  function hasWord(t, re) { return re.test(' ' + t + ' '); }

  // ---------- V4: szűrők kiolvasása a kérdésből ----------
  const CUISINE_WORDS = [
    [/ (olasz|olaszos|pasta|pizza)/, 'olasz'], [/ thai/, 'thai'], [/ kinai/, 'kinai'], [/ mexikoi/, 'mexikoi'], [/ spanyol/, 'spanyol'],
    // V6: országos konyhák (a szűrés a recept országa szerint megy, így a régi „mediterrán” görög receptek is jönnek)
    [/ gorog/, 'gorog'], [/ perui/, 'perui'], [/ portugal/, 'portugal'], [/ japan/, 'japan'], [/ torok/, 'torok'], [/ francia/, 'francia'],
    [/ indonez/, 'indonez'], [/ szerb/, 'szerb'], [/ indiai/, 'indiai'], [/ lengyel/, 'lengyel'], [/ amerikai/, 'amerikai'], [/ vietnami/, 'vietnami'],
    [/ brazil/, 'brazil'], [/ horvat/, 'horvat'], [/ koreai/, 'koreai'], [/ libanoni/, 'libanoni'],
    [/ mediterran/, 'mediterran'], [/ (del amerikai|delamerikai|argentin)/, 'delamerikai'],
    [/ (magyar|hazai|hagyomanyos)/, 'hazai'], [/ (anya|anyu|anyukam|anyam)/, 'anya'], [/ (radnoti|nagy adag|sok embernek|tomeg|bulira|vendegseg)/, 'radnoti']
  ];
  const DISH_WORDS = [
    [/ (leves|levest|levesek|levesre)/, 'leves'], [/ (fozelek|fozeleket)/, 'fozelek'], [/ (teszta|tesztat|spagetti|pasta|makaroni)/, 'teszta'],
    [/ (salata|salatat|konnyu)/, 'salata'], [/ (porkolt|paprikas|ragu|egytal|egytalat)/, 'egytal'], [/ (rizs|rizses|rizottó|rizotto|curry|wok)/, 'rizs'],
    [/ (tepsis|tepsiben|rakott|sutoben)/, 'tepsi'], [/ (taco|tacot|wrap|burrito|tortilla|kezbol)/, 'wrap'], [/ (burger|hamburger|szendvics|szendvicset)/, 'burger'], [/ (pizza|pizzat|lepeny)/, 'pizza']
  ];
  const DISH_NAME = { leves: /leves|kha|tom yum|gazpacho|minestrone|chlodnik/, fozelek: /fozelek/, teszta: /teszta|spagetti|penne|lasagne|makaroni|tagliatelle|carbonara|bolognai|csusza|pad thai|gnocchi|tortellini|noodle|pasta/,
    salata: /salata|tabbouleh|caprese/, egytal: /porkolt|paprikas|gulyas|ragu|chili|curry|lecso|tokany|rakott|egytal|stifado|tagine/, rizs: /rizs|rizotto|paella|risotto/ };
  const MEAT = ((App.ALLERGENS || []).find(function (a) { return a.id === 'hus'; }) || { keys: [] }).keys.concat(['csirkemaj', 'fustolthus', 'halszosz']);

  function parseNumberFt(raw) {
    const r = lc(raw).replace(/\u00a0/g, ' ');
    let m = r.match(/(\d+(?:[ .]\d{3})*(?:[.,]\d+)?)\s*(ezer|e)\s*(ft|forint|huf)?/);
    if (m && (m[2] === 'ezer' || m[3])) return Math.round(parseFloat(m[1].replace(/[ .]/g, '').replace(',', '.')) * 1000);
    m = r.match(/(\d+(?:[ .]\d{3})*)\s*(ft|forint|huf|-?b[oó]l|ft-?b[oó]l)/);
    if (m) return parseInt(m[1].replace(/[ .]/g, ''), 10);
    if (/(egy ?ezer|ezer forint|ezerb[oő]l)/.test(r)) return 1000;
    return 0;
  }
  function parsePeople(t) {
    const m = t.match(/(\d+)\s*(fo|fore|fonek|ember|embernek|szemely|szemelyre|adag)\b/);
    if (m) return Math.min(30, parseInt(m[1], 10));
    const w = { ket: 2, harom: 3, negy: 4, ot: 5, hat: 6, het: 7, nyolc: 8, tiz: 10 };
    const m2 = t.match(/\b(ket|harom|negy|ot|hat|nyolc|tiz)\s*(fo|fore|ember|embernek|szemely)/);
    if (m2) return w[m2[1]];
    if (/\b(egyedul|magamnak|egy fore)\b/.test(t)) return 1;
    if (/\b(kettesben|parommal|parunknak|ketten)\b/.test(t)) return 2;
    return 0;
  }
  function parseFilters(raw, t) {
    const f = {};
    const T = ' ' + t + ' ';
    if (/ (gyors|gyorsan|hamar|sietek|keves idom|nincs idom|30 perc|20 perc|15 perc|fel ora|villam)/.test(T)) f.quick = true;
    if (/ (olcso|olcson|sporol|sporolos|keves penz|filleres|penztarca|nem draga|budget)/.test(T)) f.cheap = true;
    f.budget = parseNumberFt(raw);
    f.people = parsePeople(t);
    if (/ (vega|vegetarian|hus nelkul|husmentes|nem eszem hust|hustalan|vegan)/.test(T)) f.vega = true;
    if (/ (feherjedus|sok feherje|feherjes|proteines|protein|edzes utan|izomepites)/.test(T)) f.protein = true;
    CUISINE_WORDS.forEach(function (c) { if (c[0].test(T) && !f.cuisine) f.cuisine = c[1]; });
    DISH_WORDS.forEach(function (d) { if (d[0].test(T) && !f.dish) f.dish = d[1]; });
    if (/ (reggeli|reggelire|reggel)/.test(T)) f.meal = 'reggeli';
    else if (/ (ebed|ebedre)/.test(T)) f.meal = 'ebed';
    else if (/ (vacsora|vacsorara|vacsi|vacsira|este)/.test(T)) f.meal = 'vacsora';
    else if (/ (desszert|edesseg|edes|suti|sutemeny)/.test(T)) f.meal = 'desszert';
    // "X nélkül" → kizárt alapanyagok
    const ex = t.match(/(\S+)\s+nelkul/g) || [];
    f.exclude = [];
    ex.forEach(function (p) { App.findIngredientGroups(p.replace(/\s+nelkul$/, '')).forEach(function (g) { f.exclude = f.exclude.concat(g); }); });
    return f;
  }
  function anyFilter(f) { return f.protein || f.quick || f.cheap || f.budget || f.vega || f.cuisine || f.dish || f.meal || f.exclude.length; }
  function describeFilters(f, keys) {
    const parts = [];
    if (keys && keys.length) parts.push(lc(names(keys).join(', ')));
    if (f.dish && !(f.dish === 'teszta' && keys && keys.indexOf('teszta') !== -1)) parts.push({ leves: 'leves', fozelek: 'főzelék', teszta: 'tészta', salata: 'saláta', egytal: 'egytál', rizs: 'rizses' , tepsi: 'tepsis', wrap: 'taco, wrap', burger: 'burger, szendvics', pizza: 'pizza' }[f.dish]);
    if (f.cuisine) parts.push(lc(((App.CUISINES || []).find(function (c) { return c.id === f.cuisine; }) || { name: f.cuisine }).name));
    if (f.meal) parts.push({ reggeli: 'reggeli', ebed: 'ebéd', vacsora: 'vacsora', desszert: 'édesség' }[f.meal]);
    if (f.vega) parts.push('hús nélkül');
    if (f.protein) parts.push('fehérjedús');
    if (f.quick) parts.push('gyors');
    if (f.cheap) parts.push('olcsó');
    if (f.budget) parts.push(ft(f.budget) + '-ból' + (f.people ? ', ' + f.people + ' főre' : ''));
    if (f.exclude.length) parts.push(lc(names(f.exclude).join(', ')) + ' nélkül');
    return parts.join(', ');
  }

  // Receptjavaslat szűrőkkel és alapanyagokkal. Visszaad: rangsorolt lista [{ recipe, missing, urgent, cost }]
  function suggest(groups, f, ctx) {
    const people = f.people || 2;
    const have = ctx.have || {};
    const prices = ctx.prices || {};
    const stats = ctx.stats || {};
    return App.RECIPES.filter(function (r) {
      if (r.noSuggest) return false;
      if (!groups.length && f.cuisine !== 'anya' && (r.acat === 'kence' || r.acat === 'hazi')) return false; // krémek, tartósítás: nem „étel”
      if (ctx.profile && !App.recipeAllowed(r, ctx.profile).ok) return false;
      if (groups.length && !groups.every(function (g) { return r.ing.some(function (i) { return g.indexOf(i.k) !== -1; }); })) return false;
      if (f.exclude.length && r.ing.some(function (i) { return !i.opt && f.exclude.indexOf(i.k) !== -1; })) return false;
      if (f.vega && r.ing.some(function (i) { return !i.opt && MEAT.indexOf(i.k) !== -1; })) return false;
      if (f.quick && r.time > 30) return false;
      if (f.protein && App.recipeProtein && App.recipeProtein(r) < 28) return false;
      if (f.cuisine && r.cuisine !== f.cuisine) {
        // országos konyhánál az adott ország minden receptje (pl. görög: a régi „mediterrán” görög ételek is)
        const cc = (App.CUISINE_COUNTRY || {})[f.cuisine];
        if (!cc || f.cuisine === 'anya' || f.cuisine === 'radnoti' || !App.recipeCountry || App.recipeCountry(r) !== cc) return false;
      }
      if (f.dish && !(App.dishType && App.dishType(r).id === f.dish) && !(DISH_NAME[f.dish] && DISH_NAME[f.dish].test(N(r.name))) && !(f.dish === 'egytal' && r.acat === 'egytal') && !(f.dish === 'leves' && r.acat === 'leves') && !(f.dish === 'fozelek' && r.acat === 'fozelek')) return false;
      if (f.meal && r.meal.indexOf(f.meal) === -1) return false;
      if (!f.meal && !groups.length && !f.dish && r.meal.indexOf('ebed') === -1 && r.meal.indexOf('vacsora') === -1) return false; // alapból főétel
      if (!groups.length && !f.dish && (App.NOT_MAIN || []).indexOf(r.id) !== -1) return false; // köret magában nem vacsora
      return true;
    }).map(function (r) {
      const s = App.scoreRecipe(r, have, ctx.daysLeft);
      const c = App.recipeCost ? App.recipeCost(r, people, { prices: prices }) : { total: 0, perServing: 0 };
      const st = stats[r.id];
      return { recipe: r, missing: s.missing, urgent: s.urgent, fridgeUsed: s.fridgeUsed, cost: c,
        fav: st && st.lastRating === 3 ? 1 : 0, recent: st && st.daysAgo <= 3 ? 1 : 0 };
    }).filter(function (x) {
      if (f.cheap && x.cost.perServing > 500) return false;
      if (f.budget && x.cost.total > f.budget) return false;
      return true;
    }).sort(function (a, b) {
      return (a.recent - b.recent) || (a.missing.length - b.missing.length) || (b.urgent.length - a.urgent.length) || (b.fav - a.fav) ||
        ((f.cheap || f.budget) ? a.cost.total - b.cost.total : (b.fridgeUsed - a.fridgeUsed) || (a.cost.total - b.cost.total));
    });
  }
  function reasonLine(x) {
    const bits = [];
    bits.push(x.missing.length ? 'hiányzik: ' + lc(names(x.missing).join(', ')) : 'minden megvan');
    if (x.urgent.length) bits.push('elhasználja: ' + lc(names(x.urgent.map(function (u) { return u.key; })).join(', ')));
    bits.push(x.recipe.time + ' perc');
    if (x.cost.total) bits.push('~' + ft(x.cost.perServing) + '/adag');
    return '• ' + x.recipe.name + ' – ' + bits.join(', ');
  }
  const PAGE = 4;
  function suggestionReply(list, intro, offset) {
    const page = list.slice(offset, offset + PAGE);
    const more = list.length > offset + PAGE;
    return {
      text: intro + '\n' + page.map(reasonLine).join('\n') + (more ? '\n(Írd, hogy „mást”, és mutatok még.)' : ''),
      recipes: page.map(function (x) { return x.recipe.id; }),
      pool: list.map(function (x) { return x.recipe.id; }), shown: offset + page.length, poolIntro: intro, query: suggestionReply.query
    };
  }

  // ---------- V4: hűtő, terv, költség ----------
  function fridgeReply(ctx) {
    const items = (ctx.items || []).filter(function (it) { return it.qty > 0; });
    if (!items.length) return { text: 'A hűtőd most üres az app szerint. Olvass be egy blokkot, vagy vedd fel kézzel, ami otthon van (Hűtő fül).' };
    const cats = {};
    items.forEach(function (it) { (cats[it.cat] = cats[it.cat] || []).push(it.name + (it.unit && it.unit !== 'db' && App.fmtAmount ? ' (' + App.fmtAmount(it.qty, it.unit) + ')' : it.qty > 1 ? ' (' + it.qty + ')' : '')); });
    const lines = (App.CATEGORIES || []).filter(function (c) { return cats[c.id]; }).map(function (c) { return c.name + ': ' + cats[c.id].join(', '); });
    return { text: items.length + ' tétel van a hűtőben:\n' + lines.join('\n') + '\nÍrd, hogy „mit főzzek”, és ezekből ajánlok.' };
  }
  function expiringReply(ctx) {
    const items = (ctx.items || []).filter(function (it) { const d = ctx.daysLeft ? ctx.daysLeft(it) : null; return it.key && d !== null && d <= 3; })
      .sort(function (a, b) { return ctx.daysLeft(a) - ctx.daysLeft(b); });
    if (!items.length) return { text: 'Most semmi nem jár le a következő 3 napban.' };
    const text = 'Hamarosan lejár:\n' + items.map(function (it) {
      const d = ctx.daysLeft(it);
      return '• ' + it.name + ' – ' + (d < 0 ? 'már lejárt, nézd meg, jó-e még' : d === 0 ? 'ma' : d === 1 ? 'holnap' : d + ' nap múlva');
    }).join('\n');
    const keys = items.map(function (it) { return it.key; });
    const list = suggest([], { exclude: [] }, ctx).filter(function (x) { return x.urgent.length; })
      .sort(function (a, b) { return (b.urgent.length - a.urgent.length) || (a.missing.length - b.missing.length); });
    if (!list.length) return { text: text };
    const r = suggestionReply(list, text + '\n\nEzekkel elhasználhatod:', 0);
    r.keys = keys;
    return r;
  }
  function planReadReply(t, ctx) {
    const plan = ctx.plan;
    if (!plan || !plan.slots || !plan.slots.length || plan.slots[plan.slots.length - 1].date < ctx.today) {
      return { text: 'Még nincs heti terved. Írd, hogy „tervezd meg a hetet” (pl. „tervezd meg a hetet 2 főre 12 000 Ft-ból”), vagy nyisd meg a Lista fül Heti terv részét.' };
    }
    let day = ctx.today;
    if (/holnaputan/.test(t)) day = App.addDays(ctx.today, 2);
    else if (/holnap/.test(t)) day = App.addDays(ctx.today, 1);
    const one = /\b(ma|mara|holnap|holnapra|holnaputan|vacsora|ebed|mai)\b/.test(t) && !/het|egesz/.test(t);
    const line = function (s) {
      const r = byId(s.recipeId);
      return App.dayName(s.date) + ': ' + (r ? r.name + (s.leftoverOf ? ' (maradék)' : '') : 'szabad nap');
    };
    if (one) {
      const s = plan.slots.find(function (x) { return x.date === day; });
      if (!s) return { text: 'Arra a napra nincs terv.' };
      const r = byId(s.recipeId);
      return { text: (day === ctx.today ? 'Ma' : day === App.addDays(ctx.today, 1) ? 'Holnap' : 'Holnapután') + ' ' + (r ? 'ez van a tervben: ' + r.name + (s.leftoverOf ? ' (maradék, csak melegíteni kell)' : '') + '.' : 'szabad nap van a tervben.'), recipes: r ? [r.id] : [] };
    }
    return { text: 'A heti terved:\n' + plan.slots.filter(function (s) { return s.date >= ctx.today; }).map(line).join('\n'),
      recipes: plan.slots.filter(function (s) { return s.date >= ctx.today && s.recipeId && !s.leftoverOf; }).map(function (s) { return s.recipeId; }) };
  }
  function planMakeReply(raw, t, ctx) {
    if (!App.planWeek) return null;
    const set = Object.assign({ days: 7, people: 2, budget: 0, leftovers: true, quick: false }, ctx.planSettings || {});
    const dm = t.match(/(\d)\s*nap/);
    if (dm) set.days = Math.max(1, Math.min(7, parseInt(dm[1], 10)));
    if (/hetkoznap|munkanap/.test(t)) set.days = 5;
    const p = parsePeople(t); if (p) set.people = p;
    const b = parseNumberFt(raw); if (b) set.budget = b;
    if (/gyors/.test(t)) set.quick = true;
    if (/maradek nelkul|nincs maradek|minden nap fozok|mindennap fozok/.test(t)) set.leftovers = false;
    else if (/maradek/.test(t)) set.leftovers = true;
    const slots = App.planWeek(Object.assign({}, set, {
      have: ctx.have, daysLeft: ctx.daysLeft, profile: ctx.profile, stats: ctx.stats, prices: ctx.prices,
      wished: ctx.wished, seed: Date.now() % 1000, start: ctx.today
    }));
    let total = 0;
    slots.forEach(function (s) { if (s.recipeId && !s.leftoverOf) total += App.recipeCost(byId(s.recipeId), s.servings, { prices: ctx.prices }).total; });
    const lines = slots.map(function (s) { const r = byId(s.recipeId); return App.dayName(s.date) + ': ' + (r ? r.name + (s.leftoverOf ? ' (maradék)' : '') : 'szabad nap'); });
    return {
      text: 'Megterveztem ' + set.days + ' napot ' + set.people + ' főre' + (set.budget ? ', ' + ft(set.budget) + ' kerettel' : '') + (set.leftovers ? ', maradékkal' : '') + ':\n' +
        lines.join('\n') + '\nBecsült költség: ~' + ft(total) + (set.budget && total > set.budget ? ' (a keret fölött, a tervben a „Csere” gombbal olcsóbbat választhatsz)' : '') +
        '.\nA Lista fül Heti terv részén cserélhetsz, és egy gombbal kész a bevásárlólista.',
      recipes: slots.filter(function (s) { return s.recipeId && !s.leftoverOf; }).map(function (s) { return s.recipeId; }),
      actions: [{ type: 'setplan', slots: slots, settings: set }]
    };
  }
  function costReply(r, t, ctx) {
    const people = parsePeople(t) || App.defaultServings(r, {});
    const c = App.recipeCost(r, people, { prices: ctx.prices });
    const s = ctx.have ? App.scoreRecipe(r, ctx.have, ctx.daysLeft) : null;
    let buy = 0;
    if (s && s.missing.length) buy = s.missing.reduce(function (a, k) { return a + App.packInfo(k, ctx.prices).price; }, 0);
    return {
      text: r.name + ' ' + people + ' főre nagyjából ' + ft(c.total) + ' (~' + ft(c.perServing) + '/adag)' +
        (c.ownPrices ? ', részben a blokkjaid áraival.' : ', becsült bolti árakkal.') +
        (s ? (s.missing.length ? ' Amit meg kell venni hozzá (' + lc(names(s.missing).join(', ')) + '), az egész csomagban kb. ' + ft(buy) + '.' : ' Minden megvan hozzá, most nem kell vásárolni.') : ''),
      recipes: [r.id]
    };
  }
  function ingredientsReply(r, ctx) {
    const have = ctx.have || {};
    return {
      text: r.name + ' hozzávalói (' + r.servings + ' adag):\n' + r.ing.map(function (i) {
        return (have[i.k] ? '✓ ' : i.opt ? '○ ' : '✗ ') + names([i.k])[0] + ' – ' + i.a + (i.opt ? ' (elhagyható)' : '');
      }).join('\n'),
      recipes: [r.id]
    };
  }
  function listReadReply(ctx) {
    const open = (ctx.shopping || []).filter(function (s) { return !s.done; });
    if (!open.length) return { text: 'Üres a bevásárlólistád. Írd, hogy „írd a listára: tej, kenyér”, vagy készíts heti tervet, és abból összeírom.' };
    return { text: 'A listádon ' + open.length + ' tétel van:\n' + open.map(function (s) { return '• ' + s.name + (s.amount ? ' (' + s.amount + ')' : ''); }).join('\n') };
  }

  // ctx: { have, daysLeft, profile, recipeId (ha főzés közben kérdez), items, shopping, plan, planSettings, prices, stats, wished, today, last }
  //   last: az előző javaslatlista { pool: [id], shown, intro } a „mást” kéréshez
  function fmtDur(sec) {
    if (sec >= 3600) { const h = Math.floor(sec / 3600), m = Math.round((sec % 3600) / 60); return h + ' óra' + (m ? ' ' + m + ' perc' : ''); }
    if (sec >= 60) { const m = Math.floor(sec / 60), s2 = sec % 60; return m + ' perc' + (s2 ? ' ' + s2 + ' mp' : ''); }
    return sec + ' másodperc';
  }
  App.fmtDur = fmtDur;
  // bögre és evőkanál grammban (közelítő)
  const CONV = [
    { k: ['liszt', 'teljeskiorlesu_liszt'], cup: 140, ek: 9 }, { k: ['cukor'], cup: 200, ek: 13 }, { k: ['porcukor'], cup: 130, ek: 8 },
    { k: ['rizs'], cup: 200, ek: 13 }, { k: ['zabpehely'], cup: 90, ek: 6 }, { k: ['dara', 'griz'], cup: 170, ek: 11 }, { k: ['kakao'], cup: 100, ek: 7 },
    { k: ['tej', 'tejszin', 'viz'], cup: 250, ek: 15 }, { k: ['olaj', 'olivaolaj'], cup: 220, ek: 14 }, { k: ['vaj'], cup: 225, ek: 14 },
    { k: ['tejfol', 'joghurt', 'gorog_joghurt'], cup: 240, ek: 15 }, { k: ['mez'], cup: 340, ek: 21 }, { k: ['so'], cup: 290, ek: 18 },
    { k: ['lencse', 'csicseriborso'], cup: 190, ek: 12 }, { k: ['reszelt_sajt', 'sajt', 'parmezan'], cup: 100, ek: 6 }
  ];
  // ital és köret ajánlás ételtípus és ország szerint
  function pairing(r) {
    const d = App.dishType ? App.dishType(r).id : '';
    const c = App.recipeCountry ? App.recipeCountry(r) : 'HU';
    const n = N(r.name);
    if (c === 'JP' || c === 'KR' || c === 'CN' || c === 'VN' || c === 'TH') return 'hideg zöld tea, gyömbéres limonádé vagy egy könnyű lager. Bornál száraz rizling vagy gewürztraminer.';
    if (c === 'IN') return 'mangó lassi vagy hideg citromos víz; ha bor, akkor illatos, kicsit édeskés fehér (pl. Irsai Olivér).';
    if (c === 'MX' || c === 'PE' || c === 'BR' || c === 'US') return 'limés szódás víz, jeges tea vagy egy hideg világos sör.';
    if (d === 'hal' || /lazac|hal|garnela|rak/.test(n)) return 'száraz fehérbor (olaszrizling, sauvignon blanc) vagy citromos ásványvíz.';
    if (d === 'leves') return 'nem kell mellé ital, de egy szelet friss kenyér vagy pirítós sokat dob rajta.';
    if (d === 'edes') return 'egy kávé vagy tej, ünnepibb alkalomra desszertbor (pl. tokaji szamorodni).';
    if (/porkolt|paprikas|gulyas|marha|kolbasz|csulok|oldalas|steak/.test(n)) return 'testes vörösbor (kékfrankos, egri bikavér) vagy sör; alkoholmentesen meggylé.';
    if (d === 'pizza' || d === 'teszta' || c === 'IT') return 'könnyű vörös (pl. kadarka vagy chianti) vagy szénsavas víz citrommal.';
    if (d === 'salata' || d === 'fozelek') return 'frissítő fröccs vagy citromos-mentás víz.';
    if (d === 'hus' || /csirke|pulyka|sertes/.test(n)) return 'rozé vagy könnyű vörös (pinot noir), alkoholmentesen almalé szódával.';
    return 'egy pohár fröccs vagy citromos víz; ha vendégek jönnek, egy száraz rozé szinte mindenhez jó.';
  }

  // V7.3: a recept chat gombjára: honnan származik az étel, és miért jó most neked
  // ctx: { have, daysLeft, profile, prices, stats }
  App.recipeIntro = function (r, ctx) {
    ctx = ctx || {};
    const code = App.recipeCountry ? App.recipeCountry(r) : 'HU';
    const ctry = App.WORLD && App.WORLD.c[code] ? App.WORLD.c[code].n : '';
    const cu = (App.CUISINES || []).find(function (c) { return c.id === r.cuisine; });
    const dt = App.dishType ? App.dishType(r) : null;
    // 1) eredet
    let origin;
    if (r.cuisine === 'anya') origin = 'Ez anya receptje, a családi gyűjteményből.' + (r.anya ? ' Ő így ajánlja: „' + r.anya + '”' : '');
    else if (r.cuisine === 'radnoti') origin = 'Ez a Radnóti-gyűjtemény nagy adagos receptje, közös főzéshez vagy egész hétre.';
    else if (r.about) origin = r.about;
    else origin = 'Ez egy ' + (cu && !/hazai/.test(cu.id) ? lc(cu.name) : 'hazai') + ' ' + (dt && dt.id === 'leves' ? 'leves' : dt && dt.id === 'edes' ? 'édesség' : 'étel') + (ctry && code !== 'HU' && cu && !cu.country ? ' (' + ctry + ')' : '') + '.';
    // 2) miért jó (a hűtőd, az idő, az ár, a fehérje és a korábbi értékelésed alapján)
    const why = [];
    const s = ctx.have ? App.scoreRecipe(r, ctx.have, ctx.daysLeft) : null;
    if (s) {
      if (s.urgent.length) why.push('felhasználja, ami hamarosan lejár: ' + lc(names(s.urgent.map(function (u) { return u.key; })).join(', ')));
      if (!s.missing.length) why.push('minden hozzávalója itthon van');
      else if (s.missing.length <= 2) why.push('csak ' + lc(names(s.missing).join(' és ')) + ' kell hozzá');
    }
    if (r.time <= 30) why.push('gyors, kb. ' + r.time + ' perc');
    const cost = App.recipeCost ? App.recipeCost(r, r.servings, { prices: ctx.prices }).perServing : 0;
    if (cost && cost <= 700) why.push('olcsó, adagonként ~' + ft(cost));
    const prot = App.recipeProtein ? Math.round(App.recipeProtein(r)) : 0;
    if (prot >= 25) why.push('fehérjedús, ~' + prot + ' g adagonként');
    if (ctx.profile && ctx.profile.skill === 'kezdo' && App.isHard && !App.isHard(r)) why.push('kezdőként is könnyen sikerül');
    const st = ctx.stats && ctx.stats[r.id];
    if (st && st.lastStars >= 4) why.push('legutóbb ' + st.lastStars + ' csillagra értékelted');
    let text = origin + (r.desc && !r.about ? '\n' + r.desc : '');
    if (why.length) text += '\nMiért jó most: ' + why.slice(0, 4).join(', ') + '.';
    if (st) text += '\n' + st.count + '× főzted már' + (st.notes.length ? ', legutóbb ezt jegyezted fel: „' + st.notes[st.notes.length - 1].note + '”' : '') + '.';
    text += '\nKérdezz bátran róla: miből mennyi kell, mivel helyettesítheted, mit igyál mellé.';
    const facts = [{ icon: 'clock', val: r.time + ' perc', lab: 'idő' }];
    if (cost) facts.push({ icon: 'coins', val: '~' + ft(cost).replace(/\s*Ft$/, ''), lab: 'Ft / adag' });
    if (prot) facts.push({ icon: 'dumbbell', val: prot + ' g', lab: 'fehérje / adag' });
    const quick = [];
    if (s && s.missing.length) quick.push('Mivel helyettesíthetem?');
    quick.push('Mit igyak mellé?', 'Mennyibe kerül?', 'Mi kell hozzá?');
    return { text: text, facts: facts, quick: quick };
  };

  App.chatReply = function (input, ctx) {
    ctx = ctx || {};
    let raw = String(input || '').trim();
    // V7.2: a gyors finomítás (pl. „Valami gyorsat”, „Vega”) az előző kérdést szűkíti (olasz → gyors olasz)
    if (ctx.last && ctx.last.query && /^(valami )?(gyorsat|gyorsabbat|gyorsabb|olcsobbat|olcsobb|olcsot|vega|vegat|vegetarianus|husosat|husos)\??$/.test(N(raw))) raw = ctx.last.query + ' ' + raw;
    const t = N(raw);
    if (!t) return { text: 'Írj valamit, például: „ezt akarom főzni: lecsó”.' };
    if (!ctx.today) ctx.today = App.store ? App.store.isoDate(new Date()) : new Date().toISOString().slice(0, 10);
    const current = ctx.recipeId ? App.RECIPES.find(function (r) { return r.id === ctx.recipeId; }) : null;
    const words = t.split(' ');
    const T = ' ' + t + ' ';

    // 1) videó- vagy receptlink → kívánságlista
    const um = raw.match(URL_RE);
    if (um) {
      const rest = raw.replace(URL_RE, ' ');
      const r = App.findRecipe(rest);
      return {
        text: r ? 'Elmentem a linket. Ez nálunk a(z) „' + r.name + '” receptre hasonlít, azt is a kívánságlistára teszem.'
          : 'Elmentem a linket a kívánságlistára. Ha leírod, mi az étel neve, megkeresem a mi receptünket is.',
        actions: [{ type: 'wish', url: um[1], recipeId: r ? r.id : null, title: rest.trim() }],
        recipes: r ? [r.id] : []
      };
    }

    // 2) köszönés, köszönet (rövid üzenet)
    if (words.length <= 4 && /^(szia|sziasztok|hello|hallo|helo|hali|hey|hi|csa|cso|jo napot|jo reggelt|jo estet|udv|szevasz|szervusz)\b/.test(t)) {
      return { text: 'Szia! Miben segíthetek? Kérdezhetsz arról, mit főzz, mi van a hűtőben, mi jár le, vagy írd, hogy „tervezd meg a hetet”.' };
    }
    if (words.length <= 5 && /^(koszi|koszonom|kosz|koszke|koszonet|thx|thanks|kosz szepen|nagyon koszonom|szuper|kiraly|tok jo|ok|oke|rendben)\b/.test(t)) {
      return { text: 'Szívesen! Jó főzést!' };
    }

    // 3) bevásárlólista: olvasás, majd felírás
    if (/(mi van|mi minden van|mit irtam|mi maradt) a (bevasarlo)?listan|^(a )?lista$|mit kell (meg)?venn?(em|unk)?\b(?!.*:)/.test(t) && !/listara/.test(t)) {
      return listReadReply(ctx);
    }
    if (has(t, ['listara', 'listahoz', 'bevasarlo', 'vegyel', 'vennem kell', 'meg kell venni', 'irj fel', 'ird fel', 'tedd fel', 'jegyezd fel'])) {
      let part = raw.indexOf(':') !== -1 ? raw.slice(raw.indexOf(':') + 1) : raw;
      const keys = App.findIngredients(part);
      const free = raw.indexOf(':') !== -1
        ? part.split(/,|\bés\b|\bmeg\b/).map(function (s) { return s.trim(); }).filter(Boolean) : [];
      const items = free.length ? free : names(keys);
      if (!items.length) {
        // „tedd a listára a hiányzókat” főzés közben
        if (current && ctx.have) {
          const miss = App.scoreRecipe(current, ctx.have, ctx.daysLeft).missing;
          if (miss.length) return { text: 'Felírtam a(z) ' + current.name + ' hiányzó hozzávalóit: ' + names(miss).join(', ') + '.', actions: [{ type: 'list', items: names(miss) }] };
        }
        return { text: 'Mit írjak fel? Például: „írd a listára: tej, kenyér, tojás”.' };
      }
      return { text: 'Felírtam a listára: ' + items.join(', ') + '.', actions: [{ type: 'list', items: items }] };
    }

    // 4) heti terv: készítés vagy olvasás
    if (/(tervezd|tervezz|tervezzuk|keszits|csinalj|allits ossze|osszeallit|rakj ossze).*(het|tervet|etrend|menu|napot)|heti (menut|etrendet|tervet) (kerek|keszits|csinalj)|uj (heti )?terv/.test(t)) {
      const mk = planMakeReply(raw, t, ctx);
      if (mk) return mk;
    }
    if ((/\bterv(ben|em|unk|et|e)?\b/.test(t) || /(mit fozok|mit eszunk|mit eszek|mi lesz) (ma|holnap|holnaputan|a heten|heten|ebedre|vacsorara)/.test(t) ||
      /^(holnap|holnapra|holnaputan)\b.*\b(mi|mit)\b/.test(t)) && !has(t, ['mit fozzek', 'mibol'])) {
      if (/(mennyibe|kerul|koltseg|mennyit koltok|mennyi penz)/.test(t) && ctx.plan && App.recipeCost) {
        let total = 0;
        ctx.plan.slots.forEach(function (s) { if (s.recipeId && !s.leftoverOf) total += App.recipeCost(byId(s.recipeId), s.servings, { prices: ctx.prices }).total; });
        return { text: 'A heti terved becsült költsége ~' + ft(total) + '. Hogy mennyit kell még megvenni hozzá, azt a Lista fül Heti terv részén látod.' };
      }
      return planReadReply(t, ctx);
    }

    // 5) helyettesítés
    if (has(t, ['helyett', 'helyettesit', 'nincs itthon', 'nincs otthon', 'mivel potol', 'potolhat', 'kivalt', 'cserelhet', 'mire cserel', 'mi mehet a'])) {
      let keys = App.findIngredients(raw);
      if (!keys.length && current) keys = current.ing.filter(function (i) { return !ctx.have || !ctx.have[i.k]; }).map(function (i) { return i.k; });
      const lines = keys.filter(function (k) { return App.SUBSTITUTES[k]; }).map(function (k) {
        return names([k])[0] + ' helyett: ' + App.SUBSTITUTES[k].join('; ') + '.';
      });
      if (!lines.length) return { text: keys.length ? 'Erre nincs bevált helyettesítőm (' + names(keys).join(', ') + '). Ha elhagyható a receptben, nyugodtan kihagyhatod.' : 'Melyik hozzávalót cserélnéd? Például: „mivel helyettesíthetem a tejfölt?”' };
      return { text: lines.join('\n') };
    }

    // 6) eltarthatóság
    if (has(t, ['meddig all el', 'meddig jo', 'meddig tart el', 'meddig ehet', 'eltarthato', 'romlik meg', 'meddig bir', 'mennyi ideig jo', 'meddig lehet'])) {
      const keys = App.findIngredients(raw);
      if (!keys.length) return { text: 'Melyik alapanyagra gondolsz? Például: „meddig áll el a darált hús?”' };
      return {
        text: keys.map(function (k) {
          const i = App.ingredientByKey(k);
          const it = (ctx.items || []).find(function (x) { return x.key === k; });
          const left = it && ctx.daysLeft ? ctx.daysLeft(it) : null;
          return i.name + ': hűtőben nagyjából ' + (i.days >= 365 ? 'hónapokig' : i.days + ' napig') + ' jó (bontatlanul, a csomagoláson lévő dátum az irányadó).' +
            (left !== null ? ' A tiéd ' + (left < 0 ? 'már lejárt, nézd meg, jó-e még.' : left === 0 ? 'ma jár le.' : left + ' nap múlva jár le.') : '');
        }).join('\n')
      };
    }

    // 7) mi van a hűtőben / mi jár le
    if (/(mi jar le|mi fog lejarni|lejaro|mi romlik|mi fog megromlani|mit kell elhasznal|mit kene elhasznal|mi megy tonkre|mit dobjak ki|mentsd meg|ami romlik)/.test(t)) {
      return expiringReply(ctx);
    }
    if (/(mi van (a |itthon|otthon|bent)|mim van|mink van|mi van meg|mi talalhato).*(hutoben|itthon|otthon|kamraban|hutomben)?/.test(t) && /(huto|itthon|otthon|kamra|mim van|mink van)/.test(t)) {
      return fridgeReply(ctx);
    }

    // 8) V5.5: időzítő ("tegyél fel 10 perces időzítőt", "szólj 5 perc múlva")
    const tm = t.match(/(\d+(?:[.,]\d+)?)\s*(perc|p\b|perces|mp|masodperc|ora|oras)/);
    if (/(idozito|timer|szolj|jelezz|ebressz|figyelmeztess|tegyel fel|inditsd|stopper)/.test(t) && (tm || /fel ora|negyed ora/.test(t))) {
      let sec = 0;
      if (tm) { const v = parseFloat(tm[1].replace(',', '.')); sec = /^(mp|masodperc)/.test(tm[2]) ? v : /^ora/.test(tm[2]) ? v * 3600 : v * 60; }
      else sec = /fel ora/.test(t) ? 1800 : 900;
      sec = Math.max(5, Math.min(6 * 3600, Math.round(sec)));
      const label = current ? current.name : (/(tojas)/.test(t) ? 'Tojás' : /(teszta)/.test(t) ? 'Tészta' : /(rizs)/.test(t) ? 'Rizs' : 'Időzítő');
      return { text: 'Elindítottam: ' + fmtDur(sec) + '. Szólok, ha lejár (ha az app nyitva van).', timer: { sec: sec, label: label } };
    }

    // 9a) V5.5: mértékegységek ("hány gramm egy bögre liszt", "1 ek olaj hány ml")
    if (/(hany|mennyi) (gramm|g|ml|dkg|deci|dl|kanal|ek|tk|bogre)|(bogre|evokanal|ek|teaskanal|tk|csipet|dl|deci|csesze|pohar) .*(hany|mennyi|az mennyi)|mennyi az a|atvaltas|atvaltani|hany gramm/.test(t)) {
      const ing = App.findIngredients(raw)[0];
      const row = CONV.find(function (c) { return ing && c.k.indexOf(ing) !== -1; });
      const lines = ['1 evőkanál (ek) ≈ 15 ml, 1 teáskanál (tk) ≈ 5 ml', '1 bögre ≈ 2,5 dl (250 ml), 1 csésze ≈ 2,4 dl', '1 dl = 100 ml, 1 dkg = 10 g, 1 csipet ≈ 0,5 g'];
      if (row) lines.unshift(names([ing])[0] + ': 1 bögre ≈ ' + row.cup + ' g, 1 ek ≈ ' + row.ek + ' g');
      return { text: lines.join('\n') + (row ? '' : '\nHa megírod, miről van szó (pl. „1 bögre liszt”), grammban is megmondom.') };
    }

    // 9b) V5.5: tápérték – fehérje és becsült kalória egy receptre
    if (/(kaloria|kcal|feherje|tapertek|szenhidrat|makro|hizlal|egeszseges)/.test(t) && !/(feherjedus|sok feherje|feherjes etel|valami feherjes)/.test(t)) {
      const r0 = App.findRecipe(raw) || current;
      if (r0 && App.recipeProtein) {
        const p = Math.round(App.recipeProtein(r0));
        const hs = App.healthScore ? App.healthScore(r0) : null;
        return {
          text: r0.name + ': kb. ' + p + ' g fehérje adagonként' + (hs !== null ? ', ' + (hs >= 2 ? 'könnyű, zöldségben gazdag' : hs >= 1 ? 'kiegyensúlyozott' : 'kiadósabb') + ' fogás' : '') +
            '. Kalóriát nem számolok pontosan, mert a mennyiségek receptenként nagyon eltérnek.',
          recipes: [r0.id], facts: [{ icon: 'dumbbell', val: p + ' g', lab: 'fehérje / adag' }, { icon: 'clock', val: r0.time + ' perc', lab: 'idő' }]
        };
      }
      return { text: 'Melyik ételre vagy kíváncsi? Például: „mennyi fehérje van a csirkepaprikásban?” Ha fehérjedús ételt keresel, írd: „valami fehérjedús vacsora”.' };
    }

    // 9c) V5.5: meglepetés – egy véletlen étel, ami illik a hűtőhöz
    if (/(lepj meg|meglepetes|meglep|dobj (egy|valamit)|random|veletlen|sorsolj|barmit mondj|dontsd el helyettem|dontsd el te)/.test(t)) {
      const f0 = parseFilters(raw, t);
      const pool = suggest([], f0, ctx).filter(function (x) { return x.missing.length <= 2 && !x.recent; }).slice(0, 30);
      if (!pool.length) return { text: 'Most nem találtam olyat, amihez nem kellene sokat venni. Írd, mi van itthon, és abból sorsolok.' };
      const pick = pool[Math.floor(Math.random() * pool.length)];
      const dt = App.dishType ? App.dishType(pick.recipe) : null;
      return { text: 'A sorsolás eredménye: ' + pick.recipe.name + (dt ? ' (' + lc(dt.name) + ')' : '') + '. ' + (pick.missing.length ? 'Ehhez csak ennyi kell még: ' + lc(names(pick.missing).join(', ')) + '.' : 'Minden megvan hozzá.'),
        recipes: [pick.recipe.id], quick: ['Sorsolj újra', 'Valami gyorsat', 'Vega'],
        actions: pick.missing.length ? [{ type: 'offer-list', recipeId: pick.recipe.id, items: names(pick.missing) }] : [] };
    }

    // 9d) V5.5: mit igyak hozzá?
    if (/(mit igy|milyen bor|bort|sort|italt|ital|mit iszunk|mi illik hozza|koretnek mit|mit adjak melle)/.test(t)) {
      const r0 = App.findRecipe(raw) || App.findRecipe(raw.split(/\s+az?\s+/).pop().replace(/(hoz|hez|höz|ban|ben)\b/gi, '')) || current || (ctx.last && ctx.last.pool && byId(ctx.last.pool[0]));
      const stem = N(raw.split(/\s+az?\s+/).pop().replace(/(hoz|hez|höz|ban|ben)\b/gi, '')).trim();
      const r1 = r0 || (stem.length >= 4 ? App.RECIPES.find(function (r) { return N(r.name).indexOf(stem) !== -1; }) : null);
      if (!r1) return { text: 'Melyik ételhez? Például: „mit igyak a csirkepaprikáshoz?”' };
      if (!r0) return { text: r1.name + ' mellé: ' + pairing(r1), recipes: [r1.id] };
      return { text: r0.name + ' mellé: ' + pairing(r0), recipes: [r0.id] };
    }

    // 9) „mást”, „még” → az előző javaslatlista folytatása
    if (ctx.last && ctx.last.pool && words.length <= 4 && /^(mast|masikat|masik|mas|meg|meg mast|tovabbi|tobbet|tobb|kovetkezo|nem ez|egyik sem|nem tetszik|meg valamit|meg egyet|mutass meg)\b/.test(t)) {
      const list = ctx.last.pool.map(byId).filter(Boolean).map(function (r) {
        const s = App.scoreRecipe(r, ctx.have || {}, ctx.daysLeft);
        return { recipe: r, missing: s.missing, urgent: s.urgent, cost: App.recipeCost(r, 2, { prices: ctx.prices }) };
      });
      if (ctx.last.shown >= list.length) return { text: 'Több találatom nincs erre. Próbáld más szavakkal, vagy kevesebb feltétellel.' };
      suggestionReply.query = ctx.last.query || null;
      const more = suggestionReply(list, 'Még ezek jöhetnek szóba:', ctx.last.shown); suggestionReply.query = null;
      return more;
    }

    // 10) fogások, "hogyan", "mi az a"
    const tip = App.COOKING_TIPS.find(function (x) { return x.re.test(raw); });
    if (tip || has(t, ['hogyan', 'hogy kell', 'mi az a', 'mit jelent', 'hogy csinal', 'hogy keszit'])) {
      if (tip) return { text: tip.tip };
      const r0 = App.findRecipe(raw) || current;
      if (r0) {
        const steps = r0.steps.map(function (s, i) { return (i + 1) + '. ' + s; }).join('\n');
        return { text: 'A(z) ' + r0.name + ' lépései:\n' + steps, recipes: [r0.id] };
      }
    }

    // 11) egy recept ára, hozzávalói, ideje
    const askCost = / (mennyibe|mibe kerul|mennyi(be)? kerul|mennyi penz|ara|araban|koltseg|koltsege|mennyiert) /.test(T) || /mennyibe|mibe kerul/.test(t);
    const askIng = /(mi kell hozza|mi kell bele|mik kellenek|hozzavalo|mi van benne|mi kell a |mi kell az |mibol all|mibol keszul)/.test(t);
    const askTime = /(mennyi ideig|mennyi ido|hany perc|meddig tart|mennyi idobe|mikorra kesz)/.test(t);
    if (askCost || askIng || askTime) {
      const r0 = App.findRecipe(raw) || current;
      if (r0) {
        if (askCost && App.recipeCost) return costReply(r0, t, ctx);
        if (askIng) return ingredientsReply(r0, ctx);
        if (askTime) return { text: r0.name + ': kb. ' + r0.time + ' perc' + (r0.time >= 120 ? ' (ebből sok a várakozás, sütés vagy főzés magától)' : '') + '.', recipes: [r0.id] };
      }
      if (askCost && /(het|terv)/.test(t) && ctx.plan) {
        let total = 0;
        ctx.plan.slots.forEach(function (s) { if (s.recipeId && !s.leftoverOf) total += App.recipeCost(byId(s.recipeId), s.servings, { prices: ctx.prices }).total; });
        return { text: 'A heti terved becsült költsége ~' + ft(total) + '. A részleteket a Lista fül Heti terv részén látod.' };
      }
    }

    // 12) "ezt akarom főzni" / receptnév (a „mit főzzek X-ből” kérdést a 13. pont kezeli)
    const f = parseFilters(raw, t);
    const askSuggest = /(mit fozzek|mibol|mit csinaljak|mit keszitsek|mit lehet|mit egyek|mit egyunk|mit kajal|mit eszunk|mi legyen|mit ajanl|ajanl|otlet|javasol|javasl|ehes|kaja|kajat|fozzek valamit|mit fozzunk|valami|inspir|dobj|mutass)/.test(t);
    // csak alapanyagnevek (+ „recept”, „valami”): „csirkemell recept”, „tojás, sajt” → javaslatlista, nem egyetlen recept
    const FILLER = /^(recept|receptek|receptet|recepteket|valami|valamit|egy|es|meg|is|a|az|kellene|kene|ha|van|itthon|otthon)$/;
    const onlyIng = words.every(function (w) { return FILLER.test(w) || App.findIngredientGroups(w).length > 0; }) &&
      App.findIngredientGroups(raw).length > 0;
    let r = (askSuggest || onlyIng || anyFilter(f) && !/akarom|szeretnem|fozni/.test(t)) ? null : App.findRecipe(raw);
    // szűrőszó van benne, de egy recept neve pontosan erre szól ("pad thai", "olasz tészta" nem): a recept nyer
    if (!r && !askSuggest && !onlyIng && anyFilter(f)) {
      const rr = App.findRecipe(raw);
      if (rr && App.findRecipe.last.ratio === 1 && App.findRecipe.last.norm >= 0.8) r = rr;
    }
    if (r) {
      const s = ctx.have ? App.scoreRecipe(r, ctx.have, ctx.daysLeft) : null;
      const allow = ctx.profile ? App.recipeAllowed(r, ctx.profile) : { ok: true, warnings: [] };
      let text = r.name + ' (' + r.time + ' perc' + (App.recipeCost ? ', ~' + ft(App.recipeCost(r, r.servings, { prices: ctx.prices }).perServing) + '/adag' : '') + '). ';
      if (!allow.ok) text += 'Figyelem: a profilod szerint ez nem neked való (' + allow.reason + '). ';
      if (s) text += s.missing.length ? 'Hiányzik hozzá: ' + names(s.missing).join(', ') + '.' : 'Minden megvan hozzá!';
      return {
        text: text, recipes: [r.id],
        actions: s && s.missing.length ? [{ type: 'offer-list', recipeId: r.id, items: names(s.missing) }] : []
      };
    }

    // 13) javaslat: alapanyagokból és/vagy szűrőkkel ("mit főzzek csirkéből", "valami gyors vega", "olcsó vacsora 3000 Ft-ból")
    const groups = App.findIngredientGroups(raw.replace(/\S+\s+nélkül/gi, ' ')).filter(function (g) {
      return !g.some(function (k) { return f.exclude.indexOf(k) !== -1; });
    });
    const keys = [];
    groups.forEach(function (g) { g.forEach(function (k) { if (keys.indexOf(k) === -1) keys.push(k); }); });
    if (groups.length || anyFilter(f) || askSuggest) {
      const list = suggest(groups, f, ctx);
      const desc = describeFilters(f, keys);
      if (list.length) {
        let intro = groups.length || anyFilter(f) ? 'Ezeket ajánlom (' + desc + '):' : 'A hűtőd alapján ezeket ajánlom:';
        // ha a heti tervben van mai étel, azt is megemlítjük
        const todaySlot = !groups.length && !anyFilter(f) && !ctx.planSaid && ctx.plan && ctx.plan.slots ? ctx.plan.slots.find(function (s) { return s.date === ctx.today && s.recipeId; }) : null;
        if (todaySlot && byId(todaySlot.recipeId)) intro = 'A heti tervedben ma ' + byId(todaySlot.recipeId).name + (todaySlot.leftoverOf ? ' (maradék)' : '') + ' van. Ha mást ennél:\n' + intro;
        suggestionReply.query = raw;
        const out = suggestionReply(list, intro, 0); suggestionReply.query = null;
        return out;
      }
      if (groups.length) return { text: 'Nincs olyan receptem, amiben ezek mind benne vannak (' + desc + '). Próbáld kevesebbel.' };
      return { text: 'Erre nem találtam receptet (' + desc + '). Próbáld kevesebb feltétellel.' };
    }

    return {
      text: 'Ezt nem értettem. Ebben tudok segíteni:\n• „mit főzzek ma?” vagy „valami gyors vega vacsora”\n• „mit főzzek csirkéből?”, „olcsó leves 2000 Ft-ból”\n• „mi jár le?”, „mi van a hűtőben?”\n• „tervezd meg a hetet 2 főre 12 000 Ft-ból”, „mi lesz holnap?”\n• „mennyibe kerül a lecsó?”, „mi kell a gulyáshoz?”\n• „mivel helyettesíthetem a tejfölt?”, „meddig áll el a darált hús?”\n• „írd a listára: tej, kenyér”, „mi van a listán?”\n• vagy illessz be egy TikTok / Insta / YouTube receptlinket\n\nEbben tudok segíteni.'
    };
  };
})();
