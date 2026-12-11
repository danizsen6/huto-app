// V6: új konyhák a TasteAtlas „legjobb konyhái” top 20-as listája alapján (2026), országonként.
// A receptek a recipes-europa.js, recipes-azsia.js, recipes-amerika.js és recipes-kozelkelet.js fájlokban vannak.
// Plusz mezők a receptekben: country (ország kódja a térképhez), about (az étel háttere, eredete), tip (fogás, amitől jobb lesz).
// A leírások és lépések saját szövegek; a TasteAtlas csak abban segített, mely ételek a legismertebbek.
window.App = window.App || {};

(function () {
  // ---------- Konyhák (a meglévők után) ----------
  const NEW = [
    { id: 'gorog', name: 'Görög', icon: '🇬🇷', country: 'GR' },
    { id: 'perui', name: 'Perui', icon: '🇵🇪', country: 'PE' },
    { id: 'portugal', name: 'Portugál', icon: '🇵🇹', country: 'PT' },
    { id: 'japan', name: 'Japán', icon: '🇯🇵', country: 'JP' },
    { id: 'torok', name: 'Török', icon: '🇹🇷', country: 'TR' },
    { id: 'francia', name: 'Francia', icon: '🇫🇷', country: 'FR' },
    { id: 'indonez', name: 'Indonéz', icon: '🇮🇩', country: 'ID' },
    { id: 'szerb', name: 'Szerb', icon: '🇷🇸', country: 'RS' },
    { id: 'indiai', name: 'Indiai', icon: '🇮🇳', country: 'IN' },
    { id: 'lengyel', name: 'Lengyel', icon: '🇵🇱', country: 'PL' },
    { id: 'amerikai', name: 'Amerikai', icon: '🇺🇸', country: 'US' },
    { id: 'vietnami', name: 'Vietnámi', icon: '🇻🇳', country: 'VN' },
    { id: 'brazil', name: 'Brazil', icon: '🇧🇷', country: 'BR' },
    { id: 'horvat', name: 'Horvát', icon: '🇭🇷', country: 'HR' },
    { id: 'koreai', name: 'Koreai', icon: '🇰🇷', country: 'KR' },
    { id: 'libanoni', name: 'Libanoni', icon: '🇱🇧', country: 'LB' },
    { id: 'afrikai', name: 'Afrikai', icon: '🌍', country: 'NG' }
  ];
  App.CUISINES = App.CUISINES || [];
  NEW.forEach(function (c) { if (!App.CUISINES.some(function (x) { return x.id === c.id; })) App.CUISINES.push(c); });
  // konyha → ország (a térképhez és a Ma oldalhoz)
  App.CUISINE_COUNTRY = { hazai: 'HU', radnoti: 'HU', anya: 'HU', olasz: 'IT', spanyol: 'ES', thai: 'TH', kinai: 'CN', mexikoi: 'MX', mediterran: 'GR', delamerikai: 'AR' };
  NEW.forEach(function (c) { App.CUISINE_COUNTRY[c.id] = c.country; });

  // ---------- Új alapanyagok ----------
  const ING = [
    { key: 'miso', name: 'Miso paszta', cat: 'kamra', days: 365, aliases: ['miso', 'misopaszta', 'miso paszta'] },
    { key: 'gochujang', name: 'Gochujang (koreai chilikrém)', cat: 'kamra', days: 365, aliases: ['gochujang', 'gochu jang', 'koreai chili paszta'] },
    { key: 'kimchi', name: 'Kimchi', cat: 'zoldseg', days: 60, aliases: ['kimchi'] },
    { key: 'rizspapir', name: 'Rizspapír', cat: 'kamra', days: 365, aliases: ['rizspapir', 'rizs papir', 'rice paper'] },
    { key: 'leveles', name: 'Leveles tészta', cat: 'pekaru', days: 30, aliases: ['leveles teszta', 'levelesteszta', 'vajas leveles'] },
    { key: 'reteslap', name: 'Réteslap / filo', cat: 'pekaru', days: 30, aliases: ['reteslap', 'retes lap', 'filo', 'yufka', 'phyllo'] },
    { key: 'tapioka', name: 'Tápióka keményítő', cat: 'kamra', days: 365, aliases: ['tapioka', 'tapiokakemenyito', 'tapioka liszt', 'manioka'] },
    { key: 'suritett_tej', name: 'Sűrített tej (cukrozott)', cat: 'kamra', days: 365, aliases: ['suritett tej', 'suritett', 'tejsuritmeny', 'gloria'] },
    { key: 'babcsira', name: 'Babcsíra', cat: 'zoldseg', days: 4, aliases: ['babcsira', 'szojacsira', 'mungobab csira'] },
    { key: 'mogyorovaj', name: 'Mogyoróvaj (földimogyoró)', cat: 'kamra', days: 180, aliases: ['mogyorovaj', 'foldimogyoro vaj', 'peanut butter', 'mogyoro vaj'] },
    { key: 'batata', name: 'Édesburgonya (batáta)', cat: 'zoldseg', days: 21, aliases: ['batata', 'edesburgonya', 'edes burgonya'] },
    { key: 'masarepa', name: 'Előfőzött kukoricaliszt (masarepa)', cat: 'kamra', days: 365, aliases: ['masarepa', 'pan kukoricaliszt', 'harina pan', 'elofozott kukoricaliszt'] }
  ];
  ING.forEach(function (i) { if (!App.INGREDIENTS.some(function (x) { return x.key === i.key; })) App.INGREDIENTS.push(i); });

  // Árak (budget.js veszi át): [alapegység, Ft / alapegység, szokásos kiszerelés, 1 db súlya kg-ban]
  // Bolti polcárak 2026 tél (Spar, Tesco, Lidl ázsiai polc, Kifli), kerekítve.
  App.EXTRA_PRICES = {
    miso: ['kg', 6500, 0.3], gochujang: ['kg', 8000, 0.25], kimchi: ['kg', 4500, 0.3], rizspapir: ['kg', 6000, 0.2],
    leveles: ['kg', 2300, 0.275], reteslap: ['kg', 2600, 0.4], tapioka: ['kg', 3200, 0.4], suritett_tej: ['kg', 2600, 0.397, 0.397],
    babcsira: ['kg', 2600, 0.2], mogyorovaj: ['kg', 3800, 0.35], batata: ['kg', 1300, 1], masarepa: ['kg', 2400, 1]
  };

  // Allergének az új alapanyagokra
  (App.ALLERGENS || []).forEach(function (a) {
    const add = { laktoz: ['suritett_tej'], gluten: ['leveles', 'reteslap', 'miso', 'gochujang'], hal: ['halszosz'], dio: ['mogyorovaj'] }[a.id];
    if (add) add.forEach(function (k) { if (a.keys.indexOf(k) === -1) a.keys.push(k); });
  });

  // A régi „mediterrán” és „dél-amerikai” receptek is a saját országukhoz kerülnek a térképen (today.js BY_ID).
  App.CONTINENT_ORDER = ['EU', 'AS', 'AF', 'NA', 'SA'];
  App.CONTINENT_ICON = { EU: '🏰', AS: '🏯', AF: '🌍', NA: '🗽', SA: '🌴' };
})();
