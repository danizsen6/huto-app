// V4: költségbecslés, heti terv és bevásárlólista a tervből. Nincs benne AI és fizetős szolgáltatás:
// egy beépített (becsült) bolti ártábla, amit a beolvasott blokkok árai felülírnak.
window.App = window.App || {};

(function () {
  // ---------- Ártábla ----------
  // [alapegység, Ft / alapegység, szokásos kiszerelés alapegységben, 1 db súlya kg-ban (ha kg-ban mérjük)]
  // Alapegység: 'kg' (folyadéknál liter ≈ kg) vagy 'db'. Magyar bolti árak, 2026 ősz–tél:
  // KSH fogyasztói átlagárak (2026. aug.–okt.: tej, tojás, csirkemell/comb, sertés, trappista, tejföl, túró, olaj,
  // liszt, cukor, burgonya, méz, narancs, zsír), a többi a Lidl/Aldi/Spar polc- és akciós árai alapján kerekítve.
  const P = {
    tojas: ['db', 85, 10], tej: ['kg', 380, 1], vaj: ['kg', 4200, 0.2], sajt: ['kg', 3300, 0.25], feta: ['kg', 4500, 0.2],
    turo: ['kg', 2000, 0.25], tejfol: ['kg', 1400, 0.33], tejszin: ['kg', 2600, 0.2], joghurt: ['kg', 1200, 0.4],
    csirkemell: ['kg', 2500, 0.5], csirkecomb: ['kg', 1300, 1, 0.3], daralthus: ['kg', 2400, 0.5], sertes: ['kg', 2200, 0.6],
    marha: ['kg', 4800, 0.5], kolbasz: ['kg', 4000, 0.3, 0.1], szalonna: ['kg', 4200, 0.2], sonka: ['kg', 4500, 0.15],
    hal: ['kg', 4500, 0.4, 0.3], garnela: ['kg', 7000, 0.4],
    krumpli: ['kg', 400, 2, 0.2], hagyma: ['kg', 450, 1, 0.15], fokhagyma: ['db', 200, 3], paprika: ['kg', 1400, 0.5, 0.15],
    paradicsom: ['kg', 1300, 0.5, 0.12], paradicsomszosz: ['kg', 900, 0.5, 0.4], uborka: ['kg', 1000, 0.35, 0.35],
    salata: ['db', 500, 1], repa: ['kg', 450, 1, 0.1], petrezselyem: ['kg', 1200, 0.5, 0.08], zeller: ['kg', 900, 0.5, 0.4],
    gomba: ['kg', 1800, 0.5, 0.02], kaposzta: ['kg', 400, 1.5, 1.5], cukkini: ['kg', 900, 0.3, 0.3], tok: ['kg', 700, 1, 1],
    spenot: ['kg', 1800, 0.45], borso: ['kg', 1500, 0.45, 0.4], kukorica: ['kg', 1300, 0.34, 0.34], zoldbab: ['kg', 1500, 0.45],
    padlizsan: ['kg', 1200, 0.35, 0.35], gyomber: ['kg', 3000, 0.1, 0.05], chilipaprika: ['db', 60, 3], brokkoli: ['kg', 1600, 0.4, 0.4],
    zoldfuszer: ['db', 300, 1], alma: ['kg', 600, 1, 0.18], banan: ['kg', 700, 1, 0.18], citrom: ['db', 150, 3],
    bogyos: ['kg', 4000, 0.25], avokado: ['db', 400, 1], narancs: ['kg', 900, 1, 0.2],
    kenyer: ['kg', 1300, 1, 0.5], zsemlemorzsa: ['kg', 1200, 0.5], tortilla: ['db', 100, 6], teszta: ['kg', 1000, 0.5],
    rizs: ['kg', 900, 1], griz: ['kg', 700, 0.5], zab: ['kg', 900, 0.5], lencse: ['kg', 1600, 0.5], bab: ['kg', 1200, 0.5, 0.4],
    olivabogyo: ['kg', 3000, 0.2, 0.004], mez: ['kg', 5500, 0.5], kakao: ['kg', 4000, 0.2], rizsteszta: ['kg', 3000, 0.25],
    kokusztej: ['kg', 2000, 0.4, 0.4], szojaszosz: ['kg', 3000, 0.15], csicseri: ['kg', 1400, 0.4, 0.4], kuszkusz: ['kg', 2000, 0.5],
    magvak: ['kg', 5000, 0.2], tofu: ['kg', 4000, 0.2, 0.2], eleszto: ['kg', 4800, 0.025, 0.025], tonhalkonzerv: ['db', 700, 1],
    so: ['kg', 250, 1], bors: ['kg', 8000, 0.05], olaj: ['kg', 700, 1], cukor: ['kg', 400, 1], liszt: ['kg', 250, 1],
    orolt_paprika: ['kg', 8000, 0.1], fuszerek: ['kg', 10000, 0.03], ecet: ['kg', 400, 1], mustar: ['kg', 2500, 0.3],
    leveskocka: ['db', 80, 6],
    // Anya receptjeinek alapanyagai
    cekla: ['kg', 600, 1, 0.2], karalabe: ['db', 250, 1], ujhagyma: ['db', 300, 1], soska: ['kg', 3000, 0.2],
    kelbimbo: ['kg', 2000, 0.5], retek: ['db', 350, 1], csirkemaj: ['kg', 1600, 0.5], fustolthus: ['kg', 4500, 0.5],
    bor: ['kg', 1800, 0.75], zsir: ['kg', 1200, 0.45], kukoricadara: ['kg', 800, 0.5], gersli: ['kg', 900, 0.5],
    koles: ['kg', 1200, 0.5], quinoa: ['kg', 4500, 0.25], tahini: ['kg', 6000, 0.25], pesto: ['kg', 6000, 0.19],
    tortellini: ['kg', 3500, 0.25], halszosz: ['kg', 5000, 0.15], nori: ['db', 150, 10], tejolto: ['kg', 20000, 0.05]
  };
  Object.assign(P, App.EXTRA_PRICES || {}); // V6: az új konyhák alapanyagai (cuisines-world.js)
  App.PRICES = P;
  // Ugyanazon alapanyag drágább / olcsóbb fajtái: a hozzávaló szövege (pl. „40 dkg lazacfilé”) vagy a recept neve alapján
  const VARIANTS = {
    hal: [[/füstölt lazac|fustolt lazac/i, 16000], [/lazac/i, 9000], [/tonhal(?!konzerv)/i, 9000], [/pisztráng|pisztrang/i, 5500],
      [/tőkehal|tokehal|sügér|suger|dorad|branzin/i, 6500], [/harcsa/i, 4500], [/hekk|ponty/i, 3200]],
    marha: [[/felsál|felsal|lapocka|lábszár|labszar|szegy|pofa|fartő|farto|darált|daralt/i, 0], [/bélszín|belszin/i, 14000], [/hátszín|hatszin|steak|rostélyos|rostelyos/i, 9000]],
    sajt: [[/parmez|pecorino|grana/i, 9000], [/mozzarella/i, 3200], [/camembert|brie|kecske/i, 5500], [/cheddar|gouda|ementáli|ementali/i, 3800]],
    sonka: [[/pármai|parmai|prosciutto|serrano/i, 12000]],
    sertes: [[/szűz|szuz/i, 3200], [/tarja/i, 2400], [/oldalas/i, 2100], [/csülök|csulok|köröm|korom|kocsonya/i, 1400]]
  };
  function variantPrice(key, text) {
    const v = VARIANTS[key];
    if (!v || !text) return null;
    // a 0 ár azt jelenti: az alapár (pl. „bélszín vagy felsál” → az olcsóbbal számolunk)
    for (let j = 0; j < v.length; j++) if (v[j][0].test(text)) return v[j][1] || null;
    return null;
  }
  App.variantPrice = variantPrice;
  const FALLBACK = ['db', 400, 1];
  function info(key) { return P[key] || FALLBACK; }

  // Ft / alapegység: ha van saját (blokkból tanult vagy beírt) ár, az nyer
  App.unitPrice = function (key, prices) {
    const own = prices && prices[key];
    // blokkról tanult ár csak akkor, ha nem nagyon tér el a becsléstől (OCR-hiba, rossz kiszerelés ellen)
    const ratio = own && own.perUnit > 0 ? own.perUnit / info(key)[1] : 0;
    if (own && (own.src === 'kezi' ? ratio > 0 : ratio > 0.2 && ratio < 5)) return { ft: own.perUnit, src: own.src || 'blokk' };
    return { ft: info(key)[1], src: 'becsles' };
  };
  App.packInfo = function (key, prices) {
    const i = info(key);
    const u = App.unitPrice(key, prices);
    return { unit: i[0], size: i[2], price: Math.round(u.ft * i[2]), src: u.src };
  };

  // ---------- Mennyiség értelmezése ----------
  // Mértékegység → [alapegység-típus, szorzó]; 'kg' tömeg/térfogat, 'db' darab, 'pack' kiszerelés
  const UNITS = {
    kg: ['kg', 1], dkg: ['kg', 0.01], g: ['kg', 0.001], gramm: ['kg', 0.001], l: ['kg', 1], liter: ['kg', 1], dl: ['kg', 0.1],
    cl: ['kg', 0.01], ml: ['kg', 0.001], ek: ['kg', 0.015], evokanal: ['kg', 0.015], tk: ['kg', 0.005], kavaskanal: ['kg', 0.005],
    csipet: ['kg', 0.001], bogre: ['kg', 0.25], marek: ['kg', 0.05], cm: ['kg', 0.01],
    db: ['db', 1], fej: ['db', 1], szal: ['db', 1], csokor: ['db', 1], gumo: ['db', 1], egesz: ['db', 1], lap: ['db', 1],
    gerezd: ['gerezd', 1], szelet: ['szelet', 1],
    konzerv: ['pack', 1], doboz: ['pack', 1], uveg: ['pack', 1], csomag: ['pack', 1], tasak: ['pack', 1], kocka: ['db', 1]
  };
  const FRAC = { '½': 0.5, '¼': 0.25, '¾': 0.75, '⅓': 1 / 3, '⅔': 2 / 3 };
  const NUM_RE = /(\d+(?:[.,]\d+)?|[½¼¾⅓⅔])(?:\s*[–-]\s*(\d+(?:[.,]\d+)?|[½¼¾⅓⅔]))?\s*(?:(?:kis|nagy|kozepes|közepes|bő|bo|csapott|teli|tele)\s+)?([a-záéíóöőúüű]*)/i;
  function toNum(t) { return FRAC[t] !== undefined ? FRAC[t] : parseFloat(String(t).replace(',', '.')); }
  function deaccent(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

  // Visszaad: mennyiség az alapanyag alapegységében, vagy null, ha nem értelmezhető ('ízlés szerint')
  // pontos tömeg bárhol a szövegben, pl. „1 egész lazacfilé (kb. 1–1,2 kg)”
  const WEIGHT_RE = /(\d+(?:[.,]\d+)?)(?:\s*[–-]\s*(\d+(?:[.,]\d+)?))?\s*(kg|dkg|g|gramm|l|dl|ml)\b/i;
  const ADJ = /^(kis|nagy|nagyobb|kisebb|kozepes|vastag|vekony|apro|egesz|fel|friss|teli|tele|bo|csapott|pupos|kb|jo|szep|erett|reszelt|apritott|szeletelt|kockazott)$/;
  App.parseAmount = function (text, key) {
    text = String(text || '');
    const m = text.match(NUM_RE);
    if (!m) return null;
    let n = toNum(m[1]);
    if (m[2]) n = (n + toNum(m[2])) / 2; // '1–2 db' → 1,5
    if (!(n > 0)) return null;
    const i = info(key);
    const ing = App.ingredientByKey ? App.ingredientByKey(key) : null;
    // a szám utáni első pár szóban keressük a mértékegységet („4 vastag szelet” → szelet)
    const after = deaccent(text.slice(m.index + m[0].length - (m[3] || '').length)).split(/[^a-z]+/).filter(Boolean);
    let word = deaccent(m[3] || '');
    for (let w = 0; w < Math.min(3, after.length); w++) {
      if (UNITS[after[w]] || after[w] === 'ag' || after[w] === 'szem') { word = after[w]; break; }
      if (/level$/.test(after[w])) { word = 'level'; break; } // „zsályalevél”, „babérlevél”
      if (!ADJ.test(after[w])) break;
    }
    let u = UNITS[word];
    if (!u && word.indexOf('pupos') === 0) u = ['kg', 0.02];
    // kg-ban mért alapanyagnál, ha darabot írt, de zárójelben ott a tömeg, az pontosabb
    if (i[0] === 'kg' && (!u || u[0] !== 'kg')) {
      const wm = text.match(WEIGHT_RE);
      if (wm) {
        let wn = toNum(wm[1]); if (wm[2]) wn = (wn + toNum(wm[2])) / 2;
        const wu = UNITS[deaccent(wm[3])];
        if (wn > 0 && wu && wu[0] === 'kg') return wn * wu[1];
      }
    }
    // zöldfűszer, saláta levele / ága: egy csokor (fej) töredéke
    if (word === 'level') return i[0] === 'db' ? n * 0.04 : n * 0.002;
    if (word === 'ag' || (word === 'szal' && (key === 'zoldfuszer' || key === 'ujhagyma'))) return i[0] === 'db' ? n * 0.25 : n * 0.01;
    // szárított fűszer darabban („4 szegfűszeg”, „2 babérlevél”): grammok
    if (!u && ing && ing.cat === 'fuszer' && i[0] === 'kg') return n * 0.001;
    // egész csirke („2 csirke feldarabolva”): kb. 1,6 kg darabja
    if (key === 'csirkecomb' && /csirke/.test(deaccent(text)) && !/comb|szarny|mell|felso|also/.test(deaccent(text))) return n * 1.6;
    if (!u) u = ['db', 1]; // '2 lime', '3 tojássárgája' → darab
    const kind = u[0];
    if (kind === 'pack') return n * i[2];
    if (kind === 'gerezd') return i[0] === 'db' ? n * 0.1 : n * 0.005; // fokhagyma: 1 gerezd ≈ 1/10 fej
    if (kind === 'szelet') {
      // egy szelet: hús / hal ~18 dkg, sajt / sonka ~2 dkg, kenyér ~3,5 dkg
      const cat = ing ? ing.cat : '';
      const sw = key === 'hal' ? 0.15 : cat === 'hus' && key !== 'sonka' && key !== 'szalonna' ? 0.18 : key === 'sajt' || key === 'sonka' || key === 'szalonna' ? 0.02 : 0.035;
      return i[0] === 'kg' ? n * sw : n * 0.1;
    }
    if (kind === i[0]) return n * u[1];
    if (kind === 'kg' && i[0] === 'db') return n * u[1] / (i[3] || 0.1); // 20 dkg tonhal → konzerv darab
    if (kind === 'db' && i[0] === 'kg') return n * (i[3] || 0.1);
    return null;
  };

  // Egy hozzávaló ára (felhasznált mennyiség aránya, nem a teljes csomag)
  // Ha a mennyiség nem értelmezhető: fűszer/alap ~15 Ft, más egy negyed csomag
  function ingCost(i, factor, prices, recipeName) {
    let q = App.parseAmount(i.a, i.k);
    const ing = App.ingredientByKey ? App.ingredientByKey(i.k) : null;
    const pinfo = info(i.k);
    if (q === null) {
      if (ing && ing.cat === 'fuszer') return { ft: 15, qty: null };
      // „mellé”, „tálaláshoz”: egy csomag kis része, legfeljebb ~300 Ft
      q = Math.min(pinfo[2] * 0.15, 300 / App.unitPrice(i.k, prices).ft);
    } else q *= factor;
    const up = App.unitPrice(i.k, prices);
    const vp = up.src === 'becsles' ? variantPrice(i.k, i.a) || variantPrice(i.k, recipeName) : null;
    return { ft: q * (vp || up.ft), qty: q };
  }

  // Recept költsége adott adagszámra. opts: { prices, withOptional }
  // total: a felhasznált hozzávalók értéke (a kamrában maradó rész nélkül)
  App.recipeCost = function (recipe, servings, opts) {
    opts = opts || {};
    const srv = servings || recipe.servings || 2;
    const factor = srv / (recipe.servings || srv);
    let total = 0, own = 0, n = 0;
    recipe.ing.forEach(function (i) {
      if (i.opt && !opts.withOptional) return;
      const c = ingCost(i, factor, opts.prices, recipe.name);
      total += c.ft; n++;
      if (opts.prices && opts.prices[i.k]) own++;
    });
    return { total: Math.round(total), perServing: Math.round(total / srv), servings: srv, ownPrices: own, items: n };
  };

  App.fmtFt = function (n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' Ft';
  };
  // kerekítés: kis összeg 10-esre, nagyobb 50-esre (becslés, ne tűnjön pontosnak)
  App.roundFt = function (n) { return n < 1000 ? Math.round(n / 10) * 10 : Math.round(n / 50) * 50; };

  // ---------- Blokkból tanult ár ----------
  // A blokksor végén lévő számot (sor ára) a mennyiséggel osztva egy kiszerelés árát kapjuk.
  App.priceFromReceiptLine = function (line) {
    const raw = String(line.raw || '');
    const kg = raw.match(/([\d.,]+)\s*kg\s*[x×*]\s*([\d\s.,]+)\s*(?:ft)?\s*\/\s*kg/i);
    if (kg) {
      const per = parseFloat(kg[2].replace(/\s/g, '').replace(',', '.'));
      if (per > 0) return { perKg: per };
    }
    const m = raw.match(/(\d{1,3}(?:[ .]\d{3})+|\d{2,6})(?:[.,]\d{2})?\s*(?:ft|huf)?\s*[a-e]?\s*$/i);
    if (!m) return null;
    const total = parseInt(m[1].replace(/[ .]/g, ''), 10);
    if (!(total >= 20 && total <= 60000)) return null;
    const res = { pack: total / Math.max(1, line.qty || 1) };
    // kiszerelés a terméknévben: "1L", "500G", "1,2KG", "250 ML", "10 DB" → Ft / alapegység
    const body = raw.slice(0, m.index);
    const sz = body.match(/(\d+(?:[.,]\d+)?)\s*(kg|g|gr|l|ml|dl|db)\b/i);
    if (sz) {
      const v = parseFloat(sz[1].replace(',', '.'));
      const u = sz[2].toLowerCase();
      const base = { kg: 1, g: 0.001, gr: 0.001, l: 1, ml: 0.001, dl: 0.1 }[u];
      if (base && v > 0) res.perKgSized = res.pack / (v * base);
      if (u === 'db' && v > 0) res.perDb = res.pack / v;
    }
    return res;
  };
  // Egy kiszerelés ára → Ft / alapegység
  App.perUnitFromPack = function (key, packPrice) { return packPrice / info(key)[2]; };

  // ---------- Heti terv ----------
  const DAY = 24 * 60 * 60 * 1000;
  function iso(d) { const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000); return z.toISOString().slice(0, 10); }
  function addDays(isoStr, n) { const d = new Date(isoStr + 'T12:00:00'); return iso(new Date(d.getTime() + n * DAY)); }
  App.addDays = addDays;
  const DAYNAMES = ['vasárnap', 'hétfő', 'kedd', 'szerda', 'csütörtök', 'péntek', 'szombat'];
  App.dayName = function (isoStr) { return DAYNAMES[new Date(isoStr + 'T12:00:00').getDay()]; };

  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0) / 4294967295;
  }
  // a recept „fő” fehérjéje a változatossághoz (ne legyen háromszor csirke egymás után)
  const PROTEIN = ['csirkemell', 'csirkecomb', 'daralthus', 'sertes', 'marha', 'kolbasz', 'hal', 'garnela', 'tonhalkonzerv', 'tofu', 'lencse', 'bab', 'csicseri', 'tojas', 'turo'];
  function mainProtein(r) {
    const k = r.ing.filter(function (i) { return !i.opt && PROTEIN.indexOf(i.k) !== -1; }).map(function (i) { return i.k; })[0];
    return k === 'csirkecomb' ? 'csirkemell' : (k || null);
  }
  App.mainProtein = mainProtein;

  // ---------- Táplálkozási cél (heti terv) ----------
  // Fehérje g / alapegység (kg vagy db), nyers / száraz állapotban, kerekítve (élelmiszer-táblázatok alapján)
  const PROT = {
    csirkemell: 230, csirkecomb: 170, daralthus: 180, sertes: 200, marha: 200, hal: 200, garnela: 180, csirkemaj: 200,
    sonka: 180, kolbasz: 140, szalonna: 90, fustolthus: 200, tojas: 7, turo: 120, sajt: 250, feta: 150, joghurt: 40,
    tej: 33, tejfol: 30, tejszin: 25, lencse: 240, bab: 210, csicseri: 200, borso: 55, tofu: 130, tonhalkonzerv: 30,
    quinoa: 140, magvak: 200, teszta: 120, tortellini: 110, rizs: 70, kenyer: 90, zab: 130, liszt: 100, kuszkusz: 120,
    griz: 110, kukoricadara: 80, gomba: 30, spenot: 30, brokkoli: 30
  };
  const MEAT = ['csirkemell', 'csirkecomb', 'daralthus', 'sertes', 'marha', 'kolbasz', 'szalonna', 'sonka', 'hal', 'garnela', 'csirkemaj', 'fustolthus', 'tonhalkonzerv', 'zsir', 'halszosz'];
  App.recipeProtein = function (r) {
    let g = 0;
    r.ing.forEach(function (i) {
      if (i.opt || !PROT[i.k]) return;
      const q = App.parseAmount(i.a, i.k);
      if (q !== null) g += q * PROT[i.k];
    });
    return Math.round(g / (r.servings || 2));
  };
  App.isVega = function (r) {
    return !/csirk|sonk|kolbász|kolbasz|szalonn|bacon|marha|sertés|sertes|lazac|tonhal|garnél|garnel|rák|hús|hus\b|pulyk|kacsa|oldalas|tarja|virsli/i.test(r.name) &&
      !r.ing.some(function (i) { return !i.opt && MEAT.indexOf(i.k) !== -1; });
  };
  // egészség-pont: sok zöldség, hal, hüvelyes +; zsíros hús, tejszín, bő olajban sütés −
  App.healthScore = function (r) {
    let h = 0;
    r.ing.forEach(function (i) {
      if (i.opt) return;
      const ing = App.ingredientByKey(i.k);
      if (ing && (ing.cat === 'zoldseg' || ing.cat === 'gyumolcs')) h += 0.8;
      if (i.k === 'hal' || i.k === 'lencse' || i.k === 'bab' || i.k === 'csicseri' || i.k === 'quinoa') h += 1;
      if (['szalonna', 'kolbasz', 'zsir', 'tejszin', 'fustolthus'].indexOf(i.k) !== -1) h -= 1.5;
      if (i.k === 'cukor' && /\d/.test(i.a) && App.parseAmount(i.a, 'cukor') > 0.05) h -= 1;
    });
    if (/rántott|rantott|bundás|bundas|panír|panir|hasáb|rántva|olajban sült|tócsni|lángos/i.test(r.name)) h -= 2.5;
    return h;
  };
  App.PLAN_GOALS = [
    { id: 'mind', icon: '⚖️', name: 'Kiegyensúlyozott', desc: 'változatos, a hűtődhöz igazítva' },
    { id: 'protein', icon: '💪', name: 'Fehérjedús', desc: 'legalább ~30 g fehérje adagonként' },
    { id: 'egeszseges', icon: '🥗', name: 'Egészséges', desc: 'sok zöldség, kevés zsíros és rántott' },
    { id: 'vega', icon: '🌱', name: 'Vegetáriánus', desc: 'hús és hal nélkül' },
    { id: 'sporolos', icon: '💰', name: 'Spórolós', desc: 'a legolcsóbb adagok előre' }
  ];
  function goalScore(r, goal, cost) {
    if (goal === 'protein') { const p = App.recipeProtein(r); return (Math.min(p, 50) - 25) / 4 - (p < 18 ? 3 : 0); }
    if (goal === 'egeszseges') { const p = App.recipeProtein(r); return App.healthScore(r) * 0.8 + (p >= 20 ? 1 : -2) - (/lasagn|rakott|töltött/i.test(r.name) ? 1.5 : 0); }
    if (goal === 'sporolos') return -cost.perServing / 250;
    return 0;
  }
  App.goalScore = goalScore;
  // a változatossághoz: magyar, olasz, vagy a recept országának kontinense (V6)
  function region(c, r) {
    if (c === 'hazai' || c === 'anya' || c === 'radnoti') return 'hu';
    if (c === 'olasz') return 'it';
    const code = r && App.recipeCountry ? App.recipeCountry(r) : null;
    const w = code && App.WORLD && App.WORLD.c[code];
    if (w && w.k) return code === 'HU' ? 'hu' : code === 'IT' ? 'it' : w.k;
    return c === 'thai' || c === 'kinai' ? 'AS' : c === 'mexikoi' ? 'NA' : c === 'delamerikai' ? 'SA' : 'EU';
  }

  // köretek, krémek, házi tartósítás: nem önálló főétel a tervben
  const NOT_MAIN = ['anya_rizs', 'anya_zellerpure', 'anya_grizgaluska', 'rizibizi', 'anya_bruschetta'];
  const NOT_MAIN_CAT = ['kence', 'hazi'];
  App.NOT_MAIN = NOT_MAIN;
  // Jelöltek a tervhez: főétel, nem tiltott, kezdőnek nem nehéz, időkorlát
  App.planCandidates = function (opts) {
    const all = planBase(opts);
    // V5.5: választható országok; ha túl kevés étel maradna, inkább az összesből válogatunk
    if (opts.countries && opts.countries.length && App.recipeCountry) {
      const set = {}; opts.countries.forEach(function (c) { set[c] = true; });
      const sel = all.filter(function (r) { return set[App.recipeCountry(r)]; });
      if (sel.length >= Math.max(5, Math.ceil((opts.days || 7) * 0.8))) return sel;
    }
    return all;
  };
  function planBase(opts) {
    const beginner = opts.profile && opts.profile.skill === 'kezdo';
    return App.RECIPES.filter(function (r) {
      return !r.noSuggest && (r.meal.indexOf('ebed') !== -1 || r.meal.indexOf('vacsora') !== -1) && r.meal.indexOf('desszert') === -1 &&
        NOT_MAIN.indexOf(r.id) === -1 && (App.SIDE_IDS_EXTRA || []).indexOf(r.id) === -1 && NOT_MAIN_CAT.indexOf(r.acat) === -1 &&
        (!opts.quick || r.time <= 40) && r.time <= 240 && (!beginner || !App.isHard(r)) &&
        (opts.goal !== 'vega' || App.isVega(r)) &&
        (!opts.profile || App.recipeAllowed(r, opts.profile).ok);
    });
  }
  App.planBase = planBase;

  // Hozzávalók szükséglete egy főzéshez (alapegységben); null mennyiség = nem értelmezhető
  function needsOf(r, servings) {
    const f = servings / (r.servings || servings);
    return r.ing.filter(function (i) { return !i.opt; }).map(function (i) {
      const q = App.parseAmount(i.a, i.k);
      return { k: i.k, q: q === null ? null : q * f };
    });
  }

  // Egy jelölt pontozása a terv aktuális állapotában (szimulált hűtő + már megvett csomagok maradéka)
  function scorePlanRecipe(r, sim, ctx) {
    const servings = ctx.cookServings;
    const needs = needsOf(r, servings);
    let score = 0, missing = 0, fridgeUsed = 0, urgent = 0, reuse = 0, buyFt = 0;
    needs.forEach(function (n) {
      const ing = App.ingredientByKey(n.k);
      if (sim.staples[n.k]) return;
      const f = sim.fridge[n.k];
      if (f && f.left > 0) {
        fridgeUsed++;
        if (f.days !== null && f.days <= ctx.dayIndex + 3) urgent += Math.max(1, 5 - Math.max(0, f.days));
        return;
      }
      const rest = sim.bought[n.k];
      if (rest && rest > (n.q || 0) * 0.5) { reuse++; return; } // a korábban vett csomag maradéka elfogy
      missing++;
      const p = App.packInfo(n.k, ctx.prices);
      buyFt += n.q === null ? p.price : Math.ceil(Math.max(n.q, 1e-9) / p.size) * p.price;
      if (ing && ing.cat === 'fuszer') missing -= 0.5; // fűszer hiánya kisebb gond
    });
    const cost = App.recipeCost(r, servings, { prices: ctx.prices });
    // a hiány csak mérsékelten számít (különben az üres hűtőnél a 3 hozzávalós „melegszendvics” nyerne)
    score += urgent * 3 + fridgeUsed * 2 + reuse * 1.5 - Math.min(missing, 5) * 0.7;
    // főétel legyen: a reggeli-jellegű és nagyon kevés fehérjés fogások hátrébb
    if (r.meal.indexOf('reggeli') !== -1) score -= 1.5;
    if (App.recipeProtein(r) < 12) score -= 1.5;
    const st = ctx.stats[r.id];
    if (st) {
      if (st.lastRating === 3) score += 2; else if (st.lastRating === 2) score += 0.5; else if (st.lastRating === 1) score -= 4;
      if (st.daysAgo <= 7) score -= 3;
    }
    if (ctx.wished[r.id]) score += 1;
    if (ctx.goal) score += goalScore(r, ctx.goal, cost);
    // pénz: kerettel a heti keret egy főzésre jutó része a cél, keret nélkül enyhe olcsóság-preferencia
    if (ctx.targetPerCook) {
      const over = (cost.total - ctx.targetPerCook) / ctx.targetPerCook;
      if (over > 0) score -= over * 6; else score += Math.min(1, -over * 2);
    } else score -= cost.perServing / 900;
    // változatosság
    const prot = mainProtein(r);
    if (prot && ctx.proteins[prot]) score -= 1.5 * ctx.proteins[prot];
    // változatosság tájegységenként (a hazai ételek ismétlődhetnek, a thai + kínai együtt „ázsiai”)
    const reg = region(r.cuisine, r);
    if (ctx.lastCuisine && reg === ctx.lastCuisine && reg !== 'hu') score -= 1;
    const nReg = ctx.cuisines[reg] || 0;
    if (reg !== 'hu' && nReg >= 1) score -= nReg >= 2 ? 4 : 1.5;
    if (reg === 'hu' && nReg >= 5) score -= 1;
    score += hash(ctx.seed + ':' + r.id) * 1.2; // kis véletlen, hogy az „Újratervezés” mást adjon
    return { recipe: r, score: score, cost: cost, buyFt: buyFt, missing: missing, urgent: urgent, needs: needs };
  }

  function applyToSim(pick, sim, ctx) {
    pick.needs.forEach(function (n) {
      if (sim.staples[n.k]) return;
      const f = sim.fridge[n.k];
      if (f && f.left > 0) { f.left -= 1; return; } // egy hűtőtétel egy főzésre elég (darabszám = csomag)
      const p = App.packInfo(n.k, ctx.prices);
      const need = n.q === null ? p.size * 0.5 : n.q;
      const rest = sim.bought[n.k] || 0;
      if (rest >= need) sim.bought[n.k] = rest - need;
      else {
        const packs = Math.ceil((need - rest) / p.size - 1e-9);
        sim.bought[n.k] = rest + packs * p.size - need;
      }
    });
    const prot = mainProtein(pick.recipe);
    if (prot) ctx.proteins[prot] = (ctx.proteins[prot] || 0) + 1;
    const reg = region(pick.recipe.cuisine, pick.recipe);
    ctx.cuisines[reg] = (ctx.cuisines[reg] || 0) + 1;
    ctx.lastCuisine = reg;
  }

  // A heti terv elkészítése.
  // opts: { start (iso), days (1–7), people, budget (Ft/hét, 0 = nincs), leftovers (bool), quick,
  //         have, daysLeft, profile, stats, wished, prices, seed, keep: { iso: slot } (rögzített napok) }
  // Visszaad: [{ date, recipeId, servings, leftoverOf }]
  App.planWeek = function (opts) {
    opts = opts || {};
    const days = Math.max(1, Math.min(7, opts.days || 7));
    const people = Math.max(1, opts.people || 2);
    const start = opts.start || iso(new Date());
    const keep = opts.keep || {};
    let pool = App.planCandidates(opts);
    // V7.4: a jövő heti terv ne ismételje a mostani hét ételeit (ha marad elég jelölt)
    if (opts.avoid && opts.avoid.length) { const av = pool.filter(function (r) { return opts.avoid.indexOf(r.id) === -1; }); if (av.length >= 6) pool = av; }

    // szimulált hűtő
    const sim = { fridge: {}, staples: {}, bought: {} };
    Object.keys(opts.have || {}).forEach(function (k) {
      const it = opts.have[k];
      if (it.staple) sim.staples[k] = true;
      else sim.fridge[k] = { left: Math.max(1, App.itemPacks ? Math.round(App.itemPacks(it, opts.prices)) : (it.qty || 1)), days: opts.daysLeft ? opts.daysLeft(it) : null };
    });

    // napok kiosztása: maradékkal minden második nap a tegnapi ételt eszed
    const slots = [];
    for (let d = 0; d < days; d++) slots.push({ date: addDays(start, d), recipeId: null, servings: people, leftoverOf: null });
    const cookCount = slots.filter(function (s, i) { return !opts.leftovers || i % 2 === 0; }).length;
    const ctx = {
      prices: opts.prices || {}, stats: opts.stats || {}, wished: opts.wished || {}, proteins: {}, cuisines: {},
      lastCuisine: null, seed: String(opts.seed || 0), dayIndex: 0, goal: opts.goal && opts.goal !== 'mind' ? opts.goal : null,
      cookServings: people * (opts.leftovers ? 2 : 1),
      targetPerCook: opts.budget ? opts.budget / cookCount : 0
    };
    const used = {};
    for (let d = 0; d < days; d++) {
      const slot = slots[d];
      ctx.dayIndex = d;
      if (opts.leftovers && d % 2 === 1) {
        const prev = slots[d - 1];
        if (prev.recipeId && !prev.leftoverOf) { slot.recipeId = prev.recipeId; slot.leftoverOf = prev.date; continue; }
      }
      const isLast = opts.leftovers && d === days - 1; // utolsó nap maradék nélkül: csak egy adagnyit főzöl
      ctx.cookServings = people * (opts.leftovers && !isLast ? 2 : 1);
      const kept = keep[slot.date];
      let pick = null;
      if (kept && kept.recipeId) {
        const r = App.RECIPES.find(function (x) { return x.id === kept.recipeId; });
        if (r) pick = scorePlanRecipe(r, sim, ctx);
      }
      if (!pick) {
        let best = null;
        pool.forEach(function (r) {
          if (used[r.id]) return;
          const sc = scorePlanRecipe(r, sim, ctx);
          if (!best || sc.score > best.score) best = sc;
        });
        pick = best;
      }
      if (!pick) continue;
      used[pick.recipe.id] = true;
      slot.recipeId = pick.recipe.id;
      slot.servings = ctx.cookServings;
      applyToSim(pick, sim, ctx);
    }
    return slots;
  };

  // Olcsóbb vagy egyszerűen más recept egy napra (Csere gomb). exclude: a tervben már szereplő id-k
  App.planAlternatives = function (opts, servings, exclude, limit) {
    const prices = opts.prices || {};
    const have = opts.have || {};
    return App.planCandidates(opts).filter(function (r) { return exclude.indexOf(r.id) === -1; })
      .map(function (r) {
        const s = App.scoreRecipe(r, have, opts.daysLeft);
        const c = App.recipeCost(r, servings, { prices: prices });
        const st = (opts.stats || {})[r.id];
        const score = s.urgent.length * 3 + s.fridgeUsed * 2 - s.missing.length * 1.2 - c.perServing / 900 +
          (st && st.lastRating === 3 ? 2 : 0) - (st && st.lastRating === 1 ? 4 : 0) - (st && st.daysAgo <= 7 ? 3 : 0) +
          hash(String(opts.seed || 0) + r.id) * 1.2 + (opts.goal && opts.goal !== 'mind' ? goalScore(r, opts.goal, c) : 0);
        return { recipe: r, cost: c, missing: s.missing, score: score };
      })
      .sort(function (a, b) { return b.score - a.score; }).slice(0, limit || 6);
  };

  // ---------- Bevásárlólista a tervből ----------
  // terv − hűtő, kiszerelésre kerekítve, becsült árral. cooked: { iso: true } a már megfőzött napok
  App.planShopping = function (slots, have, prices, cooked) {
    have = have || {}; cooked = cooked || {};
    const need = {}; // key → { q, unknown, recipes }
    slots.forEach(function (s) {
      if (!s.recipeId || s.leftoverOf || cooked[s.date]) return;
      const r = App.RECIPES.find(function (x) { return x.id === s.recipeId; });
      if (!r) return;
      needsOf(r, s.servings).forEach(function (n) {
        const e = need[n.k] || (need[n.k] = { q: 0, unknown: false, recipes: [] });
        if (n.q === null) e.unknown = true; else e.q += n.q;
        if (e.recipes.indexOf(r.name) === -1) e.recipes.push(r.name);
      });
    });
    const out = [];
    Object.keys(need).forEach(function (k) {
      const e = need[k];
      const h = have[k];
      if (h && h.staple) return;
      const p = App.packInfo(k, prices);
      let q = e.q;
      if (h) {
        // a hűtőben lévő darabszámot kiszerelésnek vesszük
        q -= (App.itemPacks ? App.itemPacks(h, prices) : (h.qty || 1)) * p.size;
        if (q <= p.size * 0.15) return; // ami otthon van, nagyjából elég
      }
      if (q <= 0 && !e.unknown) return;
      const packs = Math.max(1, Math.ceil((q > 0 ? q : p.size * 0.5) / p.size - 0.05));
      const ing = App.ingredientByKey(k);
      out.push({
        key: k, name: ing ? ing.name : k, cat: ing ? ing.cat : 'egyeb', need: q > 0 ? q : null, packs: packs,
        packSize: p.size, unit: p.unit, price: packs * p.price, src: p.src, recipes: e.recipes, partial: !!h
      });
    });
    const order = (App.CATEGORIES || []).map(function (c) { return c.id; });
    out.sort(function (a, b) { return (order.indexOf(a.cat) - order.indexOf(b.cat)) || a.name.localeCompare(b.name, 'hu'); });
    return out;
  };

  // Ember számára olvasható mennyiség: 0,35 kg → 35 dkg; 1,5 → 1,5 kg; db → 3 db
  App.fmtQty = function (q, unit) {
    if (q === null || q === undefined) return '';
    if (unit === 'db') return (q < 1 ? Math.max(1, Math.round(q * 10)) / 10 : Math.round(q * 2) / 2).toString().replace('.', ',') + ' db';
    if (q < 0.1) return Math.max(1, Math.round(q * 1000 / 5) * 5) + ' g';
    if (q < 1) return Math.round(q * 100) + ' dkg';
    return (Math.round(q * 10) / 10).toString().replace('.', ',') + ' kg';
  };
  App.fmtPack = function (it) {
    const size = App.fmtQty(it.packSize, it.unit);
    if (it.unit === 'db' && it.packSize === 1) return it.packs + ' db';
    return it.packs + ' × ' + size;
  };
})();
