# Hűtő app

Magyar hűtő- és receptapp. A hűtő tartalmát blokkokból (Lidl, Aldi, Spar) vagy kézzel töltöd fel, és az app abból ajánl receptet, ami otthon van.

## Indítás

1. Dupla kattintás az **Inditas.bat** fájlra. Megnyílik a böngésző a `http://localhost:8080` címen.
2. Leállítás: zárd be a fekete PowerShell-ablakot.

Nem kell hozzá semmit telepíteni (nincs Node, nincs build). A fotós blokkolvasáshoz internet kell, mert az OCR modul első használatkor CDN-ről töltődik le.

Tesztek: `http://localhost:8080/tests.html` (36 teszt az adatokra, a blokk-értelmezőre és az ajánlóra).

## Mi van benne

**V0 – Hűtő**
- Kézi felvétel automatikus kiegészítéssel; az alapanyag kategóriát és becsült lejáratot kap.
- Darabszám +/−, lejárat szerkesztése, „Hamarosan lejár” doboz.
- Blokk: fotó (Tesseract.js OCR a böngészőben, nem AI) vagy beillesztett szöveg → soronkénti felismerés → ellenőrzés → hűtőbe.
- A nasi (chips, csoki, keksz, Túró Rudi…) és a nem élelmiszer (betétdíj, mosógél, összesen…) automatikusan kimarad.
- Tanul: ha egy ismeretlen sort alapanyaghoz rendelsz (vagy kihagysz), legközelebb magától tudja.

**V1 – Receptajánló**
- 113 recept 8 konyhából: hazai kedvencek, olasz, mediterrán, spanyol, thai, kínai, mexikói, dél-amerikai. Minden receptnek rövid leírása és részletes lépései vannak. A Receptek fül „Összes” nézete szűrés nélkül, konyhák szerint mutat mindent, kereséssel.
- Rangsor: legkevesebb hiányzó hozzávaló → a hamarosan lejáró tételek felhasználása → a legtöbb hűtőtétel felhasználása.
- Szűrők: étkezés, max. hiányzó (0/1/2), 30 perc alatt, „Lejárók előre”.
- „Elkészítettem” gomb: levonja a felhasznált alapanyagokat a hűtőből.
- „Mindig van otthon” lista (só, olaj, liszt, fűszerek…) a Beállításokban.

**V2 – Preferenciák és értékelés**
- Első indításkor rövid beállítás: mit nem szeretsz, allergia/étrend (kemény szűrő), tudásszint, alapkészlet. A Profil fülön bármikor módosítható.
- **Ma** fül, „Mit egyek ma?”: három javaslat – *Biztos kedvenc* (jól értékelt, egy ideje nem főzött), *Mentsd meg, ami romlik*, *Új felfedezés*. Az elmúlt 3 napban főzött étel nem jön újra. Gyors (30 perc) szűrő, „Másik javaslatok”.
- „Másnak főzök” mód: a saját „nem szeretem” lista nem számít (az allergia igen), adagszorzó a vendégek számához.
- Főzés után értékelés (👎 / 👍 / ❤️) és „mit csináltál másképp” megjegyzés; **Korábbi receptjeim** a Receptek fülön.
- Bizonyossági szintek: a régóta bent lévő vagy főzésnél megbontott tételekre a Ma fülön és főzés előtt rákérdez (Megvan / Elfogyott / Kidobtam). A kidobott tételeket havonta számolja.
- Kezdő szinten a trükkösebb lépéseknél (rántás, nokedli, panírozás…) magyarázat jelenik meg, és a haladó receptek nem kerülnek a napi javaslatok közé.

**V3 – Chat és egyszerű lista**
- **Kérdezz** fül: konyhai segéd, AI nélkül, a saját receptek és szótár fölött. Érti: „ezt akarom főzni: …”, „mit főzzek csirkéből?”, „mivel helyettesíthetem a tejfölt?”, „meddig áll el a darált hús?”, „hogyan kell rántást csinálni?”, „írd a listára: tej, kenyér”. Receptből a „💬 Kérdezek” gombbal főzés közben is: ilyenkor a recept hiányzó hozzávalóira ad helyettesítést.
- **Videólink**: TikTok / Insta / YouTube receptlink beillesztve a kívánságlistára kerül, és ha felismeri az étel nevét, a mi receptünket is mellé teszi. Androidon a telepített app megjelenik a Megosztás menüben.
- **Kívánságlista** a Receptek fülön; az „Új felfedezés” javaslat innen válogat először.
- **Lista** fül: kézi felvétel (vesszővel több is), „🛒 Hiányzók listára” a receptből, bepipálás, „Bepipáltak a hűtőbe”, megosztás.
- A Blokk a Hűtő fülről, a Profil a fejléc ⚙️ gombjáról nyílik.

## A design módosítása

Minden szín, betűtípus és lekerekítés a `css/theme.css` fájlban van, világos és sötét módra külön. Ezt átírva az egész app kinézete változik; a `css/style.css` csak az elrendezést tartalmazza.

## Felépítés

```
index.html            app váz, PWA
css/style.css         stílus (világos/sötét mód)
js/data/ingredients.js  alapanyag-szótár, blokk-aliasok, nasi- és nem-élelmiszer listák
js/data/recipes.js    hazai receptek
js/data/recipes-world.js  nemzetközi receptek (konyhánként 10)
js/data/recipe-details.js konyhák listája, leírások és részletes lépések a hazai receptekhez
js/store.js           adattárolás (most localStorage; később Supabase ugyanazzal a felülettel)
js/receipt.js         blokk-értelmező + OCR
js/recommend.js       receptajánló pontozás
js/app.js             felület
sw.js, manifest.webmanifest, icons/   offline működés, telepíthetőség
serve.ps1, Inditas.bat                helyi szerver
```

## Következő lépések

- Supabase: fiók, szinkron több eszköz között (V6 háztartás alapja).
- Telefonon használat: GitHubra feltöltés + ingyenes tárhely (pl. GitHub Pages), hogy https-en, telefonra telepíthetően fusson.
- V4: heti terv és bevásárlólista a hiányzó hozzávalókból.
