// Service worker: az app offline is elindul. Verzióemeléskor a régi cache törlődik.
const CACHE = 'hutoapp-v7.13';
const SHELL = [
  './', 'index.html', 'css/theme.css', 'css/style.css', 'css/cookart.css', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png',
  'js/data/ingredients.js', 'js/data/recipes.js', 'js/data/profile-data.js', 'js/data/recipes-world.js', 'js/data/recipe-details.js', 'js/data/recipes-radnoti.js', 'js/data/recipes-anya.js', 'js/data/cuisines-world.js', 'js/data/recipes-europa.js', 'js/data/recipes-azsia.js', 'js/data/recipes-amerika.js', 'js/data/recipes-kozelkelet.js', 'js/data/recipes-top100.js', 'js/data/recipes-atlas.js', 'js/data/recipes-detailed-hazai.js', 'js/data/spices.js', 'js/store.js', 'js/config.js', 'js/sync.js', 'js/receipt.js', 'js/recommend.js', 'js/budget.js', 'js/chat.js', 'js/stats.js', 'js/today.js', 'js/data/worldmap.js', 'js/data/worldmap-extra.js', 'js/data/cuisine-info.js', 'js/data/products.js', 'js/icons.js', 'js/dishart.js', 'js/onboard.js', 'js/cookart.js', 'js/cookhelp.js', 'js/cook.js', 'js/app.js'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL.map(function (u) { return new Request(u, { cache: 'reload' }); })); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

// Saját fájlok: hálózat először (friss kód), offline esetén cache. Külső (OCR CDN): böngészőre bízzuk.
self.addEventListener('fetch', function (e) {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // cache: 'no-cache' → a böngésző HTTP-cache-e helyett mindig a szervertől kérdezi meg, van-e újabb fájl
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' }).then(function (res) {
      const copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      return res;
    }).catch(function () { return caches.match(e.request).then(function (r) { return r || caches.match('index.html'); }); })
  );
});
