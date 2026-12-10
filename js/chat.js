// V3: konyhai segéd chat – AI nélkül, a saját receptbázis és szótár fölött.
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
    return word.indexOf(stem) === 0 && word.length <= alias.length + 6;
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

  // Recept keresése név alapján (pontozás a névszavak egyezésére)
  App.findRecipe = function (text) {
    const words = N(text).split(' ').filter(function (w) { return w.length >= 3; });
    let best = null, bestScore = 0;
    App.RECIPES.forEach(function (r) {
      const nameWords = N(r.name).split(' ').filter(function (w) { return w.length >= 3; });
      let score = 0;
      nameWords.forEach(function (nw) {
        if (words.some(function (w) { return wordMatches(w, nw) || wordMatches(nw, w); })) score += nw.length;
      });
      const norm = score / nameWords.reduce(function (s, w) { return s + w.length; }, 0);
      if (norm > bestScore) { bestScore = norm; best = r; }
    });
    return bestScore >= 0.5 ? best : null;
  };

  const URL_RE = /(https?:\/\/[^\s]+)/i;
  function has(t, list) { return list.some(function (x) { return t.indexOf(x) !== -1; }); }
  function names(keys) { return keys.map(function (k) { return (App.ingredientByKey(k) || {}).name || k; }); }

  // ctx: { have, daysLeft, profile, recipeId (ha főzés közben kérdez) }
  App.chatReply = function (input, ctx) {
    ctx = ctx || {};
    const raw = String(input || '').trim();
    const t = N(raw);
    if (!t) return { text: 'Írj valamit, például: „ezt akarom főzni: lecsó”.' };
    const current = ctx.recipeId ? App.RECIPES.find(function (r) { return r.id === ctx.recipeId; }) : null;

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

    // 2) bevásárlólista
    if (has(t, ['listara', 'listahoz', 'bevasarlo', 'vegyel', 'vennem kell', 'meg kell venni', 'irj fel', 'ird fel'])) {
      let part = raw.indexOf(':') !== -1 ? raw.slice(raw.indexOf(':') + 1) : raw;
      const keys = App.findIngredients(part);
      const free = raw.indexOf(':') !== -1
        ? part.split(/,|\bés\b/).map(function (s) { return s.trim(); }).filter(Boolean) : [];
      const items = free.length ? free : names(keys);
      if (!items.length) return { text: 'Mit írjak fel? Például: „írd a listára: tej, kenyér, tojás”.' };
      return { text: 'Felírtam a listára: ' + items.join(', ') + '.', actions: [{ type: 'list', items: items }] };
    }

    // 3) helyettesítés
    if (has(t, ['helyett', 'helyettesit', 'nincs itthon', 'nincs otthon', 'mivel potol', 'potolhat', 'kivalt'])) {
      let keys = App.findIngredients(raw);
      if (!keys.length && current) keys = current.ing.filter(function (i) { return !ctx.have || !ctx.have[i.k]; }).map(function (i) { return i.k; });
      const lines = keys.filter(function (k) { return App.SUBSTITUTES[k]; }).map(function (k) {
        return names([k])[0] + ' helyett: ' + App.SUBSTITUTES[k].join('; ') + '.';
      });
      if (!lines.length) return { text: keys.length ? 'Erre nincs bevált helyettesítőm (' + names(keys).join(', ') + '). Ha elhagyható a receptben, nyugodtan kihagyhatod.' : 'Melyik hozzávalót cserélnéd? Például: „mivel helyettesíthetem a tejfölt?”' };
      return { text: lines.join('\n') };
    }

    // 4) eltarthatóság
    if (has(t, ['meddig all el', 'meddig jo', 'meddig tart', 'eltarthato', 'romlik', 'lejar'])) {
      const keys = App.findIngredients(raw);
      if (!keys.length) return { text: 'Melyik alapanyagra gondolsz? Például: „meddig áll el a darált hús?”' };
      return {
        text: keys.map(function (k) {
          const i = App.ingredientByKey(k);
          return i.name + ': hűtőben nagyjából ' + (i.days >= 365 ? 'hónapokig' : i.days + ' napig') + ' jó (bontatlanul, a csomagoláson lévő dátum az irányadó).';
        }).join('\n')
      };
    }

    // 5) fogások, "hogyan", "mi az a"
    const tip = App.COOKING_TIPS.find(function (x) { return x.re.test(raw); });
    if (tip || has(t, ['hogyan', 'hogy kell', 'mi az a', 'mit jelent'])) {
      if (tip) return { text: tip.tip };
      if (current) {
        const steps = current.steps.map(function (s, i) { return (i + 1) + '. ' + s; }).join('\n');
        return { text: 'A(z) ' + current.name + ' lépései:\n' + steps };
      }
    }

    // 6) "ezt akarom főzni" / receptnév (a "mit főzzek X-ből" kérdést a 7. pont kezeli)
    const askByIngredient = has(t, ['mit fozzek', 'mibol', 'mit csinaljak', 'mit keszitsek', 'mit lehet']);
    const r = askByIngredient ? null : App.findRecipe(raw);
    if (r) {
      const s = ctx.have ? App.scoreRecipe(r, ctx.have, ctx.daysLeft) : null;
      const allow = ctx.profile ? App.recipeAllowed(r, ctx.profile) : { ok: true, warnings: [] };
      let text = r.name + ' (' + r.time + ' perc). ';
      if (!allow.ok) text += 'Figyelem: a profilod szerint ez nem neked való (' + allow.reason + '). ';
      if (s) text += s.missing.length ? 'Hiányzik hozzá: ' + names(s.missing).join(', ') + '.' : 'Minden megvan hozzá!';
      return {
        text: text, recipes: [r.id],
        actions: s && s.missing.length ? [{ type: 'offer-list', recipeId: r.id, items: names(s.missing) }] : []
      };
    }

    // 7) mit főzzek X-ből
    const groups = App.findIngredientGroups(raw);
    const keys = App.findIngredients(raw);
    if (groups.length) {
      const list = App.RECIPES.filter(function (rc) {
        return groups.every(function (g) { return rc.ing.some(function (i) { return g.indexOf(i.k) !== -1; }); }) &&
          (!ctx.profile || App.recipeAllowed(rc, ctx.profile).ok);
      }).map(function (rc) { return ctx.have ? App.scoreRecipe(rc, ctx.have, ctx.daysLeft) : { recipe: rc, missing: [] }; })
        .sort(function (a, b) { return a.missing.length - b.missing.length; }).slice(0, 4);
      if (list.length) {
        return { text: 'Ezeket ajánlom (' + names(keys).join(', ').toLowerCase() + '):', recipes: list.map(function (s) { return s.recipe.id; }) };
      }
      return { text: 'Nincs olyan receptem, amiben ezek mind benne vannak (' + names(keys).join(', ').toLowerCase() + '). Próbáld kevesebbel.' };
    }

    return {
      text: 'Ebben tudok segíteni:\n• „ezt akarom főzni: rakott krumpli”\n• „mit főzzek csirkéből?”\n• „mivel helyettesíthetem a tejfölt?”\n• „meddig áll el a darált hús?”\n• „hogyan kell rántást csinálni?”\n• „írd a listára: tej, kenyér”\n• vagy illessz be egy TikTok / Insta / YouTube receptlinket'
    };
  };
})();
