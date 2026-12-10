// V5.2: részletes termékkatalógus a Hűtőhöz ("Mi van itthon?" oldal + gépelés közbeni javaslat).
// Minden termék egy recept-alapanyaghoz (key) kötődik, így a receptajánló továbbra is működik;
// a név és a mennyiség (egység) viszont pontos: „Mozzarella, 125 g” a puszta „Sajt” helyett.
// Formátum: [név, alapanyag-kulcs vagy null, egység, szokásos kiszerelés]
window.App = window.App || {};
(function () {
  App.UNITS = [
    { id: 'db', name: 'db' }, { id: 'csomag', name: 'csomag' },
    { id: 'g', name: 'g' }, { id: 'kg', name: 'kg' },
    { id: 'ml', name: 'ml' }, { id: 'l', name: 'l' }
  ];
  const G = [
    { id: 'sajt', icon: '🧀', name: 'Sajtok', cat: 'tejtermek', items: [
      ['Trappista', 'sajt', 'g', 250], ['Gouda', 'sajt', 'g', 250], ['Edami', 'sajt', 'g', 250], ['Pannónia', 'sajt', 'g', 250],
      ['Füstölt sajt', 'sajt', 'g', 200], ['Reszelt sajt', 'sajt', 'g', 200], ['Mozzarella', 'sajt', 'g', 125], ['Bivalymozzarella', 'sajt', 'g', 125],
      ['Parmezán', 'sajt', 'g', 100], ['Grana Padano', 'sajt', 'g', 150], ['Cheddar', 'sajt', 'g', 200], ['Camembert', 'sajt', 'g', 120],
      ['Brie', 'sajt', 'g', 125], ['Gorgonzola / kéksajt', 'sajt', 'g', 100], ['Feta', 'feta', 'g', 200], ['Halloumi', 'sajt', 'g', 200],
      ['Krémsajt', 'sajt', 'g', 150], ['Ömlesztett sajt', 'sajt', 'g', 140], ['Mascarpone', 'sajt', 'g', 250], ['Ricotta', 'turo', 'g', 250],
      ['Cottage cheese', 'turo', 'g', 200], ['Gomolya', 'sajt', 'g', 250], ['Juhtúró', 'turo', 'g', 200]] },
    { id: 'tej', icon: '🥛', name: 'Tej, tejtermék, tojás', cat: 'tejtermek', items: [
      ['Tojás', 'tojas', 'db', 10], ['Tej 2,8%', 'tej', 'l', 1], ['Tej 1,5%', 'tej', 'l', 1], ['Laktózmentes tej', 'tej', 'l', 1],
      ['Növényi ital (zab, szója)', 'tej', 'l', 1], ['Tejföl 20%', 'tejfol', 'g', 330], ['Tejföl 12%', 'tejfol', 'g', 330],
      ['Főzőtejszín', 'tejszin', 'ml', 200], ['Habtejszín', 'tejszin', 'ml', 200], ['Natúr joghurt', 'joghurt', 'g', 150],
      ['Görög joghurt', 'joghurt', 'g', 400], ['Kefir', 'joghurt', 'ml', 450], ['Túró', 'turo', 'g', 250], ['Vaj', 'vaj', 'g', 200],
      ['Margarin', 'vaj', 'g', 250], ['Tortellini (hűtött)', 'tortellini', 'g', 250]] },
    { id: 'hus', icon: '🍗', name: 'Hús', cat: 'hus', items: [
      ['Csirkemellfilé', 'csirkemell', 'g', 500], ['Csirkecomb', 'csirkecomb', 'kg', 1], ['Csirkeszárny', 'csirkecomb', 'kg', 1],
      ['Egész csirke', 'csirkecomb', 'kg', 1.6], ['Pulykamell', 'csirkemell', 'g', 500], ['Csirkemáj', 'csirkemaj', 'g', 500],
      ['Darált sertés', 'daralthus', 'g', 500], ['Darált marha', 'daralthus', 'g', 500], ['Darált pulyka', 'daralthus', 'g', 500],
      ['Sertéskaraj', 'sertes', 'g', 500], ['Sertéstarja', 'sertes', 'g', 500], ['Sertéscomb', 'sertes', 'g', 500], ['Sertésszűz', 'sertes', 'g', 500],
      ['Sertésoldalas', 'sertes', 'kg', 1], ['Marhalábszár', 'marha', 'g', 500], ['Marhafelsál', 'marha', 'g', 500], ['Marha steak', 'marha', 'g', 300]] },
    { id: 'felvagott', icon: '🥓', name: 'Felvágott, kolbász, szalonna', cat: 'hus', items: [
      ['Főtt sonka', 'sonka', 'g', 100], ['Pármai sonka', 'sonka', 'g', 80], ['Szalámi', null, 'g', 100], ['Parasztkolbász', 'kolbasz', 'g', 300],
      ['Csabai / szárazkolbász', 'kolbasz', 'g', 250], ['Chorizo', 'kolbasz', 'g', 200], ['Virsli', 'kolbasz', 'g', 400], ['Bacon', 'szalonna', 'g', 150],
      ['Kolozsvári szalonna', 'szalonna', 'g', 250], ['Füstölt tarja', 'fustolthus', 'g', 400], ['Füstölt csülök', 'fustolthus', 'kg', 1]] },
    { id: 'hal', icon: '🐟', name: 'Hal, tenger gyümölcsei', cat: 'hus', items: [
      ['Lazacfilé', 'hal', 'g', 300], ['Füstölt lazac', 'hal', 'g', 100], ['Tőkehalfilé', 'hal', 'g', 400], ['Pisztráng', 'hal', 'g', 400],
      ['Hekk', 'hal', 'g', 500], ['Harcsafilé', 'hal', 'g', 400], ['Garnéla', 'garnela', 'g', 250], ['Tonhalkonzerv', 'tonhalkonzerv', 'db', 1]] },
    { id: 'zoldseg', icon: '🥕', name: 'Zöldség', cat: 'zoldseg', items: [
      ['Burgonya', 'krumpli', 'kg', 2], ['Édesburgonya', 'krumpli', 'kg', 1], ['Vöröshagyma', 'hagyma', 'kg', 1], ['Lilahagyma', 'hagyma', 'db', 2],
      ['Fokhagyma', 'fokhagyma', 'db', 1], ['Újhagyma', 'ujhagyma', 'csomag', 1], ['Póréhagyma', 'ujhagyma', 'db', 1],
      ['Kaliforniai paprika', 'paprika', 'db', 3], ['TV paprika', 'paprika', 'db', 4], ['Paradicsom', 'paradicsom', 'g', 500],
      ['Koktélparadicsom', 'paradicsom', 'g', 250], ['Uborka', 'uborka', 'db', 1], ['Jégsaláta', 'salata', 'db', 1], ['Rukkola', 'salata', 'g', 100],
      ['Bébispenót', 'spenot', 'g', 125], ['Sárgarépa', 'repa', 'kg', 1], ['Petrezselyemgyökér', 'petrezselyem', 'db', 2], ['Zeller', 'zeller', 'db', 1],
      ['Csiperkegomba', 'gomba', 'g', 250], ['Cukkini', 'cukkini', 'db', 1], ['Padlizsán', 'padlizsan', 'db', 1], ['Brokkoli', 'brokkoli', 'db', 1],
      ['Karfiol', 'brokkoli', 'db', 1], ['Fejes káposzta', 'kaposzta', 'db', 1], ['Lilakáposzta', 'kaposzta', 'db', 1], ['Kelkáposzta', 'kaposzta', 'db', 1],
      ['Savanyú káposzta', 'kaposzta', 'g', 500], ['Sütőtök', 'tok', 'kg', 1], ['Zöldborsó (fagyasztott)', 'borso', 'g', 450], ['Zöldbab', 'zoldbab', 'g', 450],
      ['Cékla', 'cekla', 'db', 3], ['Karalábé', 'karalabe', 'db', 1], ['Retek', 'retek', 'csomag', 1], ['Kelbimbó', 'kelbimbo', 'g', 400],
      ['Sóska', 'soska', 'csomag', 1], ['Gyömbér', 'gyomber', 'g', 50], ['Chilipaprika', 'chilipaprika', 'db', 2]] },
    { id: 'zoldfuszer', icon: '🌿', name: 'Friss zöldfűszer', cat: 'zoldseg', items: [
      ['Petrezselyemzöld', 'zoldfuszer', 'csomag', 1], ['Bazsalikom', 'zoldfuszer', 'csomag', 1], ['Koriander', 'zoldfuszer', 'csomag', 1],
      ['Kapor', 'zoldfuszer', 'csomag', 1], ['Snidling', 'zoldfuszer', 'csomag', 1], ['Menta', 'zoldfuszer', 'csomag', 1], ['Rozmaring', 'zoldfuszer', 'csomag', 1]] },
    { id: 'gyumolcs', icon: '🍎', name: 'Gyümölcs', cat: 'gyumolcs', items: [
      ['Alma', 'alma', 'kg', 1], ['Banán', 'banan', 'kg', 1], ['Citrom', 'citrom', 'db', 2], ['Lime', 'citrom', 'db', 2], ['Narancs', 'narancs', 'kg', 1],
      ['Mandarin', 'narancs', 'kg', 1], ['Avokádó', 'avokado', 'db', 2], ['Eper', 'bogyos', 'g', 500], ['Málna / áfonya', 'bogyos', 'g', 125],
      ['Fagyasztott bogyós gyümölcs', 'bogyos', 'g', 450], ['Körte', null, 'kg', 1], ['Szőlő', null, 'g', 500], ['Kiwi', null, 'db', 4]] },
    { id: 'pekaru', icon: '🍞', name: 'Pékáru', cat: 'pekaru', items: [
      ['Fehér kenyér', 'kenyer', 'db', 1], ['Teljes kiőrlésű kenyér', 'kenyer', 'db', 1], ['Toastkenyér', 'kenyer', 'csomag', 1],
      ['Zsemle', 'kenyer', 'db', 4], ['Kifli', 'kenyer', 'db', 4], ['Bagett', 'kenyer', 'db', 1], ['Pita', 'kenyer', 'csomag', 1], ['Tortilla lap', 'tortilla', 'csomag', 1]] },
    { id: 'teszta', icon: '🍝', name: 'Tészta, rizs, gabona', cat: 'kamra', items: [
      ['Spagetti', 'teszta', 'g', 500], ['Penne', 'teszta', 'g', 500], ['Fusilli', 'teszta', 'g', 500], ['Szélesmetélt', 'teszta', 'g', 250],
      ['Kagyló / szarvacska', 'teszta', 'g', 500], ['Lasagne lap', 'teszta', 'g', 500], ['Rizstészta', 'rizsteszta', 'g', 250], ['Fehér rizs', 'rizs', 'kg', 1],
      ['Basmati / jázmin rizs', 'rizs', 'kg', 1], ['Rizottó rizs (arborio)', 'rizs', 'g', 500], ['Zabpehely', 'zab', 'g', 500], ['Búzadara', 'griz', 'g', 500],
      ['Kuszkusz', 'kuszkusz', 'g', 500], ['Bulgur', 'kuszkusz', 'g', 500], ['Quinoa', 'quinoa', 'g', 500], ['Köles', 'koles', 'g', 500],
      ['Kukoricadara', 'kukoricadara', 'g', 500], ['Gersli', 'gersli', 'g', 500], ['Zsemlemorzsa', 'zsemlemorzsa', 'g', 500]] },
    { id: 'konzerv', icon: '🥫', name: 'Konzerv, hüvelyes, szósz', cat: 'kamra', items: [
      ['Passata', 'paradicsomszosz', 'g', 500], ['Hámozott paradicsom (konzerv)', 'paradicsomszosz', 'db', 1], ['Paradicsompüré', 'paradicsomszosz', 'g', 70],
      ['Kukorica konzerv', 'kukorica', 'db', 1], ['Vörösbab konzerv', 'bab', 'db', 1], ['Fehérbab', 'bab', 'g', 500], ['Lencse', 'lencse', 'g', 500],
      ['Vöröslencse', 'lencse', 'g', 500], ['Csicseriborsó', 'csicseri', 'db', 1], ['Kókusztej', 'kokusztej', 'ml', 400], ['Olívabogyó', 'olivabogyo', 'g', 200],
      ['Pesto', 'pesto', 'g', 190], ['Szójaszósz', 'szojaszosz', 'ml', 150], ['Halszósz', 'halszosz', 'ml', 200], ['Tahini', 'tahini', 'g', 300],
      ['Mustár', 'mustar', 'g', 200], ['Majonéz', 'mustar', 'g', 400], ['Ketchup', null, 'g', 500], ['Alaplé / leveskocka', 'leveskocka', 'csomag', 1]] },
    { id: 'edes', icon: '🍯', name: 'Méz, magvak, sütés', cat: 'kamra', items: [
      ['Méz', 'mez', 'g', 500], ['Lekvár', 'mez', 'g', 350], ['Dió', 'magvak', 'g', 200], ['Mandula', 'magvak', 'g', 200], ['Földimogyoró', 'magvak', 'g', 200],
      ['Mogyoróvaj', 'magvak', 'g', 350], ['Kakaópor', 'kakao', 'g', 200], ['Élesztő', 'eleszto', 'db', 1], ['Nori lap', 'nori', 'csomag', 1]] },
    { id: 'egyeb', icon: '📦', name: 'Egyéb', cat: 'egyeb', items: [
      ['Tofu', 'tofu', 'g', 200], ['Fehérbor', 'bor', 'l', 0.75], ['Vörösbor', 'bor', 'l', 0.75], ['Zsír / libazsír', 'zsir', 'g', 500]] }
  ];
  App.PRODUCT_GROUPS = G.map(function (g) { return { id: g.id, icon: g.icon, name: g.name, cat: g.cat }; });
  App.PRODUCTS = [];
  G.forEach(function (g) {
    g.items.forEach(function (x) {
      const id = g.id + ':' + x[0].toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      App.PRODUCTS.push({ id: id, g: g.id, name: x[0], key: x[1], unit: x[2], amount: x[3], cat: g.cat });
    });
  });
  App.productById = function (id) { return App.PRODUCTS.find(function (p) { return p.id === id; }) || null; };
  App.productByName = function (name) {
    const n = App.normalize ? App.normalize(name).trim() : String(name).toLowerCase();
    return App.PRODUCTS.find(function (p) { return (App.normalize ? App.normalize(p.name) : p.name.toLowerCase()) === n; }) || null;
  };
  // alapanyag szokásos egysége: az első hozzá tartozó termékből (pl. tojás → 10 db, csirkemell → 500 g)
  App.defaultUnit = function (key) {
    const p = App.PRODUCTS.find(function (x) { return x.key === key; });
    return p ? { unit: p.unit, amount: p.amount } : { unit: 'db', amount: 1 };
  };
  // egységek közti átváltás (g↔kg, ml↔l); null, ha nem átváltható
  const BASE = { g: ['g', 1], kg: ['g', 1000], ml: ['ml', 1], l: ['ml', 1000] };
  App.convertQty = function (q, from, to) {
    from = from || 'db'; to = to || 'db';
    if (from === to) return q;
    const a = BASE[from], b = BASE[to];
    if (!a || !b || a[0] !== b[0]) return null;
    return q * a[1] / b[1];
  };
  App.fmtAmount = function (q, unit) {
    unit = unit || 'db';
    let n = Math.round(q * 100) / 100;
    if (unit === 'g' && n >= 1000) { n = Math.round(n / 10) / 100; unit = 'kg'; }
    if (unit === 'ml' && n >= 1000) { n = Math.round(n / 10) / 100; unit = 'l'; }
    return String(n).replace('.', ',') + ' ' + unit;
  };
  // a hűtőben lévő mennyiség kiszerelésben (a heti terv / bevásárlólista számolásához)
  App.itemPacks = function (it, prices) {
    const u = it.unit || 'db';
    if (u === 'db' || u === 'csomag') return it.qty || 1;
    const p = App.packInfo ? App.packInfo(it.key, prices) : null;
    if (!p || p.unit !== 'kg' || !p.size) return 1;
    const kg = App.convertQty(it.qty, u, u === 'g' || u === 'kg' ? 'kg' : 'l'); // 1 l ≈ 1 kg
    return Math.max(0.05, kg / p.size);
  };
  // +/− lépésköz egységenként
  App.qtyStep = function (q, unit) {
    switch (unit) {
      case 'g': return q > 500 ? 100 : 50;
      case 'kg': return 0.25;
      case 'ml': return 100;
      case 'l': return 0.25;
      default: return 1;
    }
  };
})();
