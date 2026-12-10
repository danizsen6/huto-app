// Anya receptjei (V3.4): Daniel édesanyjának receptjei a blogjáról
// (anyareceptjei597451133.wordpress.com), az app formátumára igazítva, édességek nélkül.
// Plusz mezők a többi recepthez képest: acat (kategória az Anya fülön), anya (az ő megjegyzése),
// photo (az ő fotója, ha van), src (az eredeti bejegyzés).
window.App = window.App || {};

App.CUISINES = App.CUISINES || [];
if (!App.CUISINES.some(function (c) { return c.id === 'anya'; })) {
  // a hazai konyhák (Hazai, Radnóti) után jön
  const after = App.CUISINES.findIndex(function (c) { return c.id === 'radnoti'; });
  App.CUISINES.splice(after === -1 ? App.CUISINES.length : after + 1, 0, { id: 'anya', name: 'Anya receptjei', icon: '❤️' });
}

App.ANYA_CATS = [
  { id: 'leves', name: 'Levesek', icon: '🍲' },
  { id: 'fozelek', name: 'Főzelékek', icon: '🥕' },
  { id: 'egytal', name: 'Egytálételek', icon: '🥘' },
  { id: 'hus', name: 'Húsok', icon: '🍗' },
  { id: 'hal', name: 'Hal, rák', icon: '🦐' },
  { id: 'teszta', name: 'Tészta, rizs, köret', icon: '🍝' },
  { id: 'salata', name: 'Saláták, könnyű', icon: '🥗' },
  { id: 'kence', name: 'Krémek, mártások', icon: '🥣' },
  { id: 'grill', name: 'Bogrács, grill', icon: '🔥' },
  { id: 'hazi', name: 'Házi készítés', icon: '🫙' }
];

// Új alapanyagok, amik csak anya receptjeiben fordulnak elő
(function () {
  const add = [
    { key: 'cekla', name: 'Cékla', cat: 'zoldseg', days: 21, aliases: ['cekla'] },
    { key: 'karalabe', name: 'Karalábé', cat: 'zoldseg', days: 14, aliases: ['karalabe'] },
    { key: 'ujhagyma', name: 'Újhagyma / póréhagyma', cat: 'zoldseg', days: 7, aliases: ['ujhagyma', 'zoldhagyma', 'porehagyma', 'pore'] },
    { key: 'soska', name: 'Sóska', cat: 'zoldseg', days: 4, aliases: ['soska'] },
    { key: 'kelbimbo', name: 'Kelbimbó', cat: 'zoldseg', days: 10, aliases: ['kelbimbo'] },
    { key: 'retek', name: 'Retek', cat: 'zoldseg', days: 7, aliases: ['retek', 'honapos retek'] },
    { key: 'csirkemaj', name: 'Csirkemáj', cat: 'hus', days: 2, aliases: ['csirkemaj', 'csirke maj', 'majak'] },
    { key: 'fustolthus', name: 'Füstölt hús (tarja, csülök, libamell)', cat: 'hus', days: 30, aliases: ['fustolt tarja', 'fustolt csulok', 'fustolt libamell', 'fustolt hus', 'csulok'] },
    { key: 'bor', name: 'Bor', cat: 'egyeb', days: 365, aliases: ['bor', 'feherbor', 'voros bor', 'vorosbor', 'rozebor'] },
    { key: 'zsir', name: 'Zsír / libazsír', cat: 'fuszer', days: 180, aliases: ['zsir', 'libazsir', 'sertes zsir', 'disznozsir'] },
    { key: 'kukoricadara', name: 'Kukoricadara (puliszka)', cat: 'kamra', days: 365, aliases: ['kukoricadara', 'puliszka', 'polenta'] },
    { key: 'gersli', name: 'Gersli (árpagyöngy)', cat: 'kamra', days: 365, aliases: ['gersli', 'arpagyongy'] },
    { key: 'koles', name: 'Köles', cat: 'kamra', days: 365, aliases: ['koles'] },
    { key: 'quinoa', name: 'Quinoa', cat: 'kamra', days: 365, aliases: ['quinoa'] },
    { key: 'tahini', name: 'Tahini (szezámkrém)', cat: 'kamra', days: 180, aliases: ['tahini', 'szezamkrem', 'szezam krem'] },
    { key: 'pesto', name: 'Pesto', cat: 'kamra', days: 60, aliases: ['pesto'] },
    { key: 'tortellini', name: 'Tortellini / töltött tészta', cat: 'tejtermek', days: 21, aliases: ['tortellini', 'ravioli', 'toltott teszta'] },
    { key: 'halszosz', name: 'Halszósz', cat: 'kamra', days: 365, aliases: ['halszosz', 'hal szosz', 'fish sauce'] },
    { key: 'nori', name: 'Nori alga', cat: 'kamra', days: 365, aliases: ['nori', 'sushi nori'] },
    { key: 'tejolto', name: 'Tejoltó', cat: 'egyeb', days: 365, aliases: ['tejolto', 'oltoenzim'] }
  ];
  add.forEach(function (i) {
    if (!App.INGREDIENTS.some(function (x) { return x.key === i.key; })) App.INGREDIENTS.push(i);
  });
})();


App.RECIPES = (App.RECIPES || []).concat([
  // ---------- Levesek ----------
  {
    id: 'anya_gulyas', name: 'Gulyás rendesen', acat: 'leves', meal: ['ebed', 'vacsora'], time: 180, servings: 8,
    desc: 'Sűrű, szaftos marhagulyás lábszárból, sok zöldséggel. Van színe, lelke, ereje. Bográcsban a legjobb.',
    anya: 'A lényeg, hogy sűrű, szaftos gulyás legyen, aminek van színe, lelke, ereje.',
    ing: [{ k: 'marha', a: '1,5 kg lábszár' }, { k: 'hagyma', a: '4 fej' }, { k: 'orolt_paprika', a: '3 ek (a legjobb fajtából)' }, { k: 'paprika', a: '1 db' }, { k: 'paradicsom', a: '1 db' }, { k: 'bor', a: '1,5 dl vörösbor', opt: true }, { k: 'repa', a: '2 db' }, { k: 'petrezselyem', a: '1 db fehérrépa' }, { k: 'zeller', a: '¼ gumó' }, { k: 'krumpli', a: '60 dkg', opt: true }, { k: 'zoldfuszer', a: 'petrezselyemzöld vagy zellerzöld' }, { k: 'zsir', a: '3 ek' }, { k: 'chilipaprika', a: 'friss erős paprika tálaláshoz', opt: true }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A lábszárat apró (2 cm-es) kockákra vágod. A zsíron kis adagokban, erős lángon körbepirítod, és minden adagot kiszedsz egy tálba. Ha egyszerre túl sokat teszel bele, nem pirul, hanem a saját levében fő.',
      'A visszamaradt zsíron az apróra vágott hagymát üvegesre párolod, lehúzod a tűzről, belekevered a pirospaprikát, és azonnal visszateszed a húst.',
      'Hozzáadod a felkockázott paprikát és paradicsomot, felöntöd a vörösborral (vagy ugyanennyi vízzel), és fedő alatt, kis lángon pároltatod, amíg a hús majdnem puha. Ez a hústól függően 2–2,5 óra; közben apránként vizet vagy bort pótolsz.',
      'Hozzáadod az apró kockára vágott répát, fehérrépát, zellert (és ha teszel bele, a krumplit), annyi vizet, hogy bő leves legyen, és megsózod.',
      'Addig főzöd, amíg a zöldségek megpuhulnak (kb. 25 perc). A végén beleszórod az apróra vágott petrezselyem- vagy zellerzöldet.',
      'Friss erős paprikával tálalod. Ragyogó piros, sűrű gulyás a cél.'
    ]
  },
  {
    id: 'anya_tejfolos_csirkeleves', name: 'Csilla mama tejfölös csirkelevese', acat: 'leves', meal: ['ebed', 'vacsora'], time: 90, servings: 6,
    desc: 'Selymes, fokhagymás-paprikás tejfölös csirkeleves egy egész házi csirkéből, citrommal kerekítve.',
    anya: 'Citrommal, sóval, esetleg pici cukorral próbálj eljutni ahhoz az ízhez, amit mama levesén érzel. Legyen balansz. MINDIG.',
    photo: 'img/anya/tejfolos_csirkeleves.jpg',
    ing: [{ k: 'csirkecomb', a: '1 házi csirke darabolva (kb. 1,5 kg)' }, { k: 'repa', a: '2 db' }, { k: 'fuszerek', a: '3 babérlevél, őrölt bors' }, { k: 'liszt', a: '1 ek' }, { k: 'zsir', a: '1 ek libazsír' }, { k: 'fokhagyma', a: '2–3 gerezd' }, { k: 'orolt_paprika', a: '1 tk' }, { k: 'tejfol', a: '3 dl' }, { k: 'citrom', a: '½ db' }, { k: 'olaj', a: '2 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Kevés olajon körbepirítod a csirkedarabokat, majd hozzáadod a kockára vágott répát, és azt is pirítod pár percig. Megsózod.',
      'Felöntöd kb. 2 liter vízzel, beleteszed a babérleveleket és az őrölt borsot, és kis lángon, gyöngyözve puhára főzöd (kb. 1 óra). Közben a habot leszeded.',
      'Rántást készítesz: egy kis lábasban 1 ek zsíron 1 ek lisztet kevergetve sárgásra pirítasz (könnyen odaég!). Belenyomsz 1 gerezd fokhagymát, lehúzod a tűzről, és belekevered a pirospaprikát.',
      'Belekevered a tejfölt, majd apránként kb. 2 dl forró levest, folyamatos keveréssel, hogy csomómentes legyen.',
      'A babérleveleket kiveszed a levesből. A tejfölös habarást szűrőn át a levesbe engeded, és lassan forráspontig melegíted, hogy össze ne ugorjon. Belenyomod a maradék fokhagymát.',
      'Citromlével, sóval és egy csipet cukorral addig ízesíted, amíg az ízek egyensúlyban vannak.'
    ]
  },
  {
    id: 'anya_gombaleves', name: 'Gombaleves', acat: 'leves', meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Dani kedvenc levese: egyszerű, paprikás gombaleves répával, sok petrezselyemzölddel és tejföllel.',
    anya: 'Jó kaja, Dani kedvenc levese. Megérdemli a tejfelt és plusz borsot.',
    ing: [{ k: 'gomba', a: '6–8 nagyobb fej (kb. 40 dkg)' }, { k: 'hagyma', a: '1 közepes fej' }, { k: 'repa', a: '3 db' }, { k: 'petrezselyem', a: '1 db fehérrépa' }, { k: 'zoldfuszer', a: '2 csokor petrezselyemzöld' }, { k: 'orolt_paprika', a: '1 tk' }, { k: 'zsir', a: '2 ek zsír vagy vaj' }, { k: 'tejfol', a: 'tálaláshoz 2 dl', opt: true }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'bőven' }],
    steps: [
      'Az apróra vágott hagymát a zsíron vagy vajon 4–5 perc alatt megfonnyasztod.',
      'Lehúzod a tűzről, megszórod a pirospaprikával, majd rádobod a vékonyan szeletelt gombát, és 2–3 percig forgatod.',
      'Hozzáadod a vékonyan szeletelt répát és fehérrépát, felöntöd kb. 1,5 liter vízzel, sózod, borsozod.',
      'Kis lángon kb. 20–25 perc alatt puhára főzöd a zöldségeket.',
      'Az apróra vágott petrezselyemzöldet csak a legvégén szórod bele. Tejföllel és még egy kis frissen őrölt borssal tálalod.'
    ]
  },
  {
    id: 'anya_thai_csirkeleves', name: 'Thai csirkeleves', acat: 'leves', meal: ['ebed', 'vacsora'], time: 45, servings: 4,
    desc: 'Kókusztejes csirkeleves friss korianderrel, gyömbérrel és zöldcitrommal, ropogósra hagyott zöldségekkel.',
    anya: 'Imádjuk, mert imádjuk a friss koriandert, gyömbért és zöld citromot így együtt.',
    ing: [{ k: 'csirkemell', a: '1 db (kb. 40 dkg), a csontja is' }, { k: 'kokusztej', a: '1 l (2,5 doboz)' }, { k: 'kaposzta', a: '¼ fej kínai kel vagy káposzta' }, { k: 'karalabe', a: '1 db', opt: true }, { k: 'ujhagyma', a: '1 szál póréhagyma' }, { k: 'hagyma', a: '1 fej' }, { k: 'gomba', a: '15 dkg' }, { k: 'gyomber', a: '4 cm, nagy szeletekben' }, { k: 'citrom', a: '1 lime' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'zoldfuszer', a: '1 csokor koriander, citromfű' }, { k: 'chilipaprika', a: '1 db', opt: true }, { k: 'vaj', a: '1 ek vaj vagy kókuszzsír' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A csirkemellet vékony csíkokra vágod, megsózod, és a vajon vagy kókuszzsíron 2–3 percig pirítod.',
      'Felöntöd a kókusztej egyharmadával, beleteszed a mellcsontot is (bőröstől), és 10 percig gyöngyözve főzöd, hogy a leves teltebb ízű legyen. Ha sűrű, 3–4 dl vizet adsz hozzá.',
      'Hozzáadod a csíkokra vágott zöldségeket, a gyömbérszeleteket, 2 karika lime-ot (többet ne, mert keserű lesz) és a maradék kókusztejet.',
      'Addig főzöd, amíg a zöldségek épp megpuhulnak, de még roppannak (8–10 perc). A csontot kiveszed.',
      'Belenyomod a fokhagymát, és sóval, lime-lével gondosan kiegyensúlyozod az ízeket.',
      'Friss korianderrel és aki szereti, friss chilivel tálalod. A gyömbérszeleteket nem kell megenni.'
    ]
  },
  {
    id: 'anya_minestrone', name: 'Minestrone', acat: 'leves', meal: ['ebed', 'vacsora'], time: 45, servings: 6,
    desc: 'Sok olívás, fokhagymás olasz zöldségleves rozmaringgal és friss bazsalikommal. Minden évszakban jó.',
    anya: 'Ne főzd túl. Senki nem szereti, ha szétfő a zöldség.',
    ing: [{ k: 'cukkini', a: '1 db' }, { k: 'repa', a: '2 db' }, { k: 'petrezselyem', a: '1 db fehérrépa vagy paszternák' }, { k: 'zoldbab', a: '15 dkg', opt: true }, { k: 'karalabe', a: '1 db', opt: true }, { k: 'paprika', a: '1 db' }, { k: 'kaposzta', a: '¼ fej', opt: true }, { k: 'bab', a: '1 konzerv', opt: true }, { k: 'paradicsomszosz', a: '1 doboz darabolt paradicsom (2–3 dl)' }, { k: 'fokhagyma', a: '8 gerezd' }, { k: 'olaj', a: '1 dl olívaolaj' }, { k: 'fuszerek', a: '1 ág rozmaring' }, { k: 'zoldfuszer', a: 'friss bazsalikom' }, { k: 'sajt', a: 'parmezán tálaláshoz', opt: true }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Kb. 1 kg vegyes zöldséget apró kockákra vágsz (cukkini, répa, fehérrépa, zöldbab, karalábé, paprika, káposzta, ami van).',
      'Egy nagy fazékban legalább 1 dl olívaolajon alaposan átforgatod a zöldségeket, 5–6 percig pirulni hagyod őket.',
      'Rányomod a fokhagyma felét, fél percig illatozni hagyod, majd hozzáadod a paradicsomot, és 1–2 percig ezzel is pirítod.',
      'Felöntöd kb. 1,5 liter vízzel, sózod, borsozod, és beleteszel egy nagyobb ág rozmaringot. Ha van bab, most mehet bele leöblítve.',
      '20–25 percig főzöd, nem tovább. A végén a maradék fokhagymával, olívaolajjal, sóval, borssal addig ízesíted, amíg egyszerre friss és telt ízű.',
      'Friss bazsalikommal megszórva, forrón tálalod, a tetejére reszelt parmezánnal.'
    ]
  },
  {
    id: 'anya_pho', name: 'Pho leves', acat: 'leves', meal: ['ebed', 'vacsora'], time: 660, servings: 8,
    desc: 'Vietnámi marhahúsleves hosszan főtt, fűszeres alaplével, rizstésztával, friss zöldfűszerekkel és lime-mal.',
    anya: 'Egy kolléganőm vietnámi anyukája vásárolt be nekünk és mondta el a tutit. Elképesztő jó lett.',
    photo: 'img/anya/pho.jpg',
    ing: [{ k: 'marha', a: '1,5 kg lábszár + 2–3 kg velős és sima marhacsont' }, { k: 'hagyma', a: '1 nagy fej' }, { k: 'gyomber', a: '1 nagyobb darab (8–10 cm)' }, { k: 'fuszerek', a: '1 ek koriandermag, 1 ek édesköménymag, 2 rúd fahéj, 3–4 csillagánizs' }, { k: 'halszosz', a: '1–2 ek' }, { k: 'rizsteszta', a: '50 dkg széles rizstészta' }, { k: 'zoldfuszer', a: 'koriander, menta, hagymazöld' }, { k: 'kaposzta', a: '2–3 fej pak choi (szezámolajon pirítva)', opt: true }, { k: 'chilipaprika', a: '2 db', opt: true }, { k: 'citrom', a: '2 lime' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A csontokat hideg vízben felforralod, 5 percig főzöd, majd az első vizet leöntöd (így megszabadulsz a habtól), és a csontokat leöblíted.',
      'Közben a félbevágott hagymát, a gyömbért és a fűszereket 220 °C-os sütőben szinte feketére pirítod, amíg illatoznak.',
      'A csontokat egy nagy fazékban felöntöd annyi hideg vízzel, hogy épp ellepje, és lassan felforralod. Hozzáadod a pirított hagymát, gyömbért, fűszereket, majd a lábszárat egyben.',
      'Alacsony lángon, épp csak zümmögve kb. 10 órán át főzöd. A húst kiveszed, amint megpuhult (2–3 óra után). A végén sózod, és egy kevés halszósszal ízesíted, majd leszűröd.',
      'A főtt húst fél órára a fagyasztóba teszed, így hajszálvékonyra tudod szeletelni. A rizstésztát hideg vízben beáztatod, és tálalás előtt csak röviden leforrázod, így nem lesz ragacsos.',
      'A tálba tésztát, vékony húsokat teszel, ráöntöd a forró levet, és mindenki ízlés szerint szór rá koriandert, mentát, hagymazöldet, chilit, pirított pak choit és lime-ot facsar rá.'
    ]
  },
  {
    id: 'anya_brokkolikremleves', name: 'Brokkolikrémleves', acat: 'leves', meal: ['ebed', 'vacsora'], time: 30, servings: 4,
    desc: 'Élénkzöld, bársonyos krémleves húslevesalappal, ropogós szalonnával, pirított mandulával és brokkoliszárral.',
    photo: 'img/anya/brokkolikremleves.jpg',
    ing: [{ k: 'brokkoli', a: '60 dkg (2 közepes fej, szárastul)' }, { k: 'leveskocka', a: '1 l tyúkhúsleves vagy alaplé' }, { k: 'ujhagyma', a: '1 csokor (fehér része)' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'vaj', a: '3 dkg' }, { k: 'szalonna', a: '8 dkg húsos szalonna', opt: true }, { k: 'magvak', a: '4 dkg mandula', opt: true }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'fehérbors' }],
    steps: [
      'A brokkolit kis, egyforma rózsákra szeded, hogy egyszerre puhuljanak. A szár felét meghámozod és nagyon apróra kockázod, a másik felét is felkockázod, és félreteszed a feltéthez.',
      'A vajon, fedő alatt, egy csipet sóval üvegesre párolod a felkarikázott újhagymát és a fokhagymát.',
      'Felöntöd a húslevessel, felforralod, beleteszed a brokkolirózsákat és a szár első felét. Fedő alatt kb. 6 percig főzöd, amíg megpuhul, de még szép zöld.',
      'Botmixerrel vagy turmixgépben simára pürésíted. Ha botmixerrel nem lesz elég sima, szűrőn átpasszírozod. Sóval, fehérborssal ízesíted.',
      'Közben serpenyőben külön-külön megpirítod a mandulát, a kockára vágott szalonnát és a félretett brokkoliszár-kockákat.',
      'A levest a ropogós feltétekkel megszórva tálalod.'
    ]
  },
  {
    id: 'anya_soskas_karalabe_leves', name: 'Sóskás karalábékrémleves', acat: 'leves', meal: ['ebed', 'vacsora'], time: 35, servings: 4,
    desc: 'Pikáns, édes-savanykás tavaszi krémleves karalábéból és friss sóskából, joghurttal. Hidegen is frissítő.',
    photo: 'img/anya/soskas_karalabe_leves.jpg',
    ing: [{ k: 'karalabe', a: '2 közepes db' }, { k: 'soska', a: '25 dkg (pucolva 20 dkg)' }, { k: 'ujhagyma', a: '2 szál' }, { k: 'leveskocka', a: '1 l alaplé vagy víz' }, { k: 'joghurt', a: '1,5 dl (lehet kecskejoghurt)' }, { k: 'citrom', a: '½ db' }, { k: 'mez', a: '1 ek méz' }, { k: 'vaj', a: '1 tk vaj vagy olívaolaj' }, { k: 'tojas', a: '2 db főtt tojás tálaláshoz', opt: true }, { k: 'zoldfuszer', a: 'kapor, tárkony vagy menta', opt: true }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A vajon üvegesre párolod a vékonyra karikázott újhagymát.',
      'Hozzáadod a meghámozott, apróra kockázott karalábét (minél kisebb, annál gyorsabban puhul), felöntöd az alaplével, és közepes lángon kb. 20 perc alatt teljesen puhára főzöd. Sózod, borsozod.',
      'Közben megpucolod a sóskát (a szárakat lecsípöd), és átöblíted.',
      'A puha karalábéhoz adod a sóskát, 1–2 percig főzöd, amíg összeesik, majd botmixerrel teljesen simára pürésíted.',
      'Belekevered a joghurtot, és citromlével meg mézzel pikáns, édes-savanykás ízűre állítod.',
      'Melegen, apróra vágott főtt tojással és friss zöldfűszerrel tálalod. Behűtve is nagyon finom.'
    ]
  },
  {
    id: 'anya_ceklaleves', name: 'Kókusztejes édes-savanyú céklaleves', acat: 'leves', meal: ['ebed', 'vacsora'], time: 30, servings: 2,
    desc: 'Rózsaszín, ázsiai ízű krémleves céklából gyömbérrel, citromfűvel és kókusztejjel, ropogósra sült üvegtésztával.',
    photo: 'img/anya/ceklaleves.jpg',
    ing: [{ k: 'cekla', a: '20 dkg (2 kicsi)' }, { k: 'ujhagyma', a: '2 szál' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'gyomber', a: 'ujjnyi darab' }, { k: 'zoldfuszer', a: '1 szál thai citromfű, koriander' }, { k: 'leveskocka', a: '5 dl zöldség- vagy húsleves' }, { k: 'kokusztej', a: '1 dl' }, { k: 'citrom', a: '½ lime' }, { k: 'halszosz', a: '1 tk', opt: true }, { k: 'cukor', a: '1 tk' }, { k: 'rizsteszta', a: 'egy marék üvegtészta a tetejére', opt: true }, { k: 'magvak', a: 'hámozott pisztácia', opt: true }, { k: 'olaj', a: '2 ek + a tésztához' }],
    steps: [
      'Két evőkanál olajon üvegesre párolod a felkarikázott újhagymát, a finomra vágott fokhagymát és gyömbért.',
      'A citromfüvet húsklopfolóval kissé összezúzod, hogy kiengedje az illatát, és a hagymához adod.',
      'Hozzáadod a meghámozott, lereszelt céklát, felöntöd a levessel, és fedő alatt 8–10 percig főzöd, amíg a cékla megpuhul.',
      'A citromfüvet kiveszed, a levest simára pürésíted, majd belekevered a kókusztejet.',
      'Lime-lével, halszósszal és egy csipet cukorral kerekíted az ízeket.',
      'Forró olajban pár másodperc alatt ropogósra sütöd az üvegtésztát. Tálaláskor a levesre teszed, újhagymazölddel, korianderrel és pisztáciával megszórod.'
    ]
  },
  {
    id: 'anya_chlodnik', name: 'Chłodnik (lengyel hideg céklaleves)', acat: 'leves', meal: ['ebed', 'vacsora'], time: 25, servings: 4,
    desc: 'Jéghidegen tálalt, élénk rózsaszín leves főtt céklából, reszelt uborkával, újhagymával, joghurttal és sok kaporral.',
    photo: 'img/anya/chlodnik.jpg',
    ing: [{ k: 'cekla', a: '50 dkg főtt cékla' }, { k: 'uborka', a: '1 nagy kígyóuborka' }, { k: 'ujhagyma', a: '1 csokor' }, { k: 'joghurt', a: '2 dl (lehet kecskejoghurt)' }, { k: 'zoldfuszer', a: '1 nagy csokor kapor' }, { k: 'fuszerek', a: '4 szegfűszeg, 4 szegfűbors, 1 tk római kömény, 1 tk koriandermag' }, { k: 'gyomber', a: '2 cm', opt: true }, { k: 'citrom', a: '½ lime', opt: true }, { k: 'tojas', a: '2 főtt tojás', opt: true }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Fél liter vizet felforralsz, beleteszed a felkockázott céklát, sózod, borsozod.',
      'A fűszereket (szegfűszeg, szegfűbors, kömény, koriander, gyömbér) egy teatojásba vagy gézbe teszed, mert később ki kell venni, és a vízbe lógatod. Erős lángon kb. 5 percig főzöd.',
      'A fűszereket kiveszed, a céklás levet szobahőmérsékletűre hűtöd.',
      'Egy nagy tálba teszed a vékonyra karikázott újhagymát és a héjastul lereszelt uborkát, ráöntöd a joghurtot, majd a céklás levet, és összekevered.',
      'Belekevered a finomra vágott kaprot, és ízlés szerint pár csepp lime-lével savanyítod.',
      'Legalább 1 órára hűtőbe teszed, és jéghidegen tálalod, ha szeretnéd, főtt tojással.'
    ]
  },

  // ---------- Főzelékek ----------
  {
    id: 'anya_borsofozelek', name: 'Borsófőzelék tükörtojással', acat: 'fozelek', meal: ['ebed', 'vacsora'], time: 20, servings: 2,
    desc: 'Gyors, krémes zöldborsófőzelék rántás nélkül: a borsó egyharmadát pürésíted, tükörtojással a tetején.',
    ing: [{ k: 'borso', a: '50 dkg' }, { k: 'tejszin', a: '1–2 dl (vagy növényi tej)' }, { k: 'vaj', a: '1 dkg' }, { k: 'zoldfuszer', a: '1 csokor petrezselyemzöld' }, { k: 'tojas', a: '2 db' }, { k: 'cukor', a: '1 csipet' }, { k: 'olaj', a: '1 ek a tojáshoz' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A borsót annyi sós, egy csipet cukorral ízesített vízben, hogy épp ellepje, 8–10 perc alatt puhára főzöd.',
      'A borsó egyharmadát kiszeded egy kevés főzővízzel, és a tejszínnel simára turmixolod.',
      'A krémet visszaöntöd a fazékba az egész szemekhez, hozzáadod a vajat, és egyet rottyantasz rajta.',
      'Közben tükörtojást sütsz.',
      'A főzeléket apróra vágott petrezselyemzölddel ízesíted, és a tükörtojással a tetején tálalod.'
    ]
  },
  {
    id: 'anya_narancsos_repafozelek', name: 'Narancsos sárgarépafőzelék kelbimbóval', acat: 'fozelek', meal: ['ebed', 'vacsora'], time: 35, servings: 4,
    desc: 'Selymes, sáfrányos-narancsos répafőzelék rántás nélkül, ropogósra sült kelbimbóval.',
    photo: 'img/anya/narancsos_repafozelek.jpg',
    ing: [{ k: 'repa', a: '1 kg új, zsenge sárgarépa' }, { k: 'narancs', a: '1 db (a leve)' }, { k: 'citrom', a: '½–1 db (a leve)' }, { k: 'leveskocka', a: '5 dl alaplé vagy víz' }, { k: 'vaj', a: '5 dkg hideg vaj' }, { k: 'cukor', a: '1 ek nádcukor' }, { k: 'fuszerek', a: 'csipet sáfrány', opt: true }, { k: 'kelbimbo', a: '40 dkg' }, { k: 'olaj', a: '2 ek olívaolaj' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A sütőt 200 °C-ra (légkeverés) melegíted. A sárgarépát meghámozod és vékonyan felkarikázod.',
      'A répát feltöltöd az alaplével, hozzáadod a forró vízben kioldott sáfrányt, a narancs levét, a nádcukrot, sózod, borsozod, és kb. 15 percig főzöd, amíg teljesen megpuhul.',
      'Közben a kelbimbókat félbevágod (az apróbbakat egészben hagyod), összeforgatod az olívaolajjal, sóval, borssal, és 15 perc alatt ropogósra sütöd.',
      'A répa egyharmadát a főzővízzel együtt kiszeded, simára pürésíted, a végén belekevered a hideg vajat.',
      'A krémet visszaöntöd a lábasba, ezzel sűríted a főzeléket, és citromlével ízesíted.',
      'A sült kelbimbóval a tetején tálalod.'
    ]
  },
  {
    id: 'anya_lencsefozelek', name: 'Indiai lencsefőzelék sütőben (dal makhani)', acat: 'fozelek', meal: ['ebed', 'vacsora'], time: 540, servings: 8,
    desc: 'Krémes, fűszeres indiai lencse, ami egy éjszakán át lassan készül a sütőben. Másnap még jobb.',
    anya: 'Reggelre illatos, krémes, fűszeres lencsefőzelék vár. Újramelegítve egyre jobb.',
    photo: 'img/anya/lencsefozelek.jpg',
    ing: [{ k: 'lencse', a: '50 dkg (fekete vagy kis barna lencse)' }, { k: 'vaj', a: '5 dkg' }, { k: 'hagyma', a: '1 nagy fej' }, { k: 'gyomber', a: '8 cm' }, { k: 'fokhagyma', a: '1 fej' }, { k: 'fuszerek', a: '1-1 ek őrölt koriander, római kömény, kurkuma; 1-1 tk kardamom, cayenne bors' }, { k: 'paradicsomszosz', a: '2 ek sűrített + 1 doboz darabolt paradicsom' }, { k: 'kokusztej', a: '5 dl (+ 2–3 ek tálaláshoz)' }, { k: 'rizs', a: 'köretnek 40 dkg', opt: true }, { k: 'joghurt', a: 'tálaláshoz', opt: true }, { k: 'zoldfuszer', a: 'friss koriander', opt: true }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A lencsét előző este (vagy reggel) háromszoros mennyiségű vízbe áztatod.',
      'Leöntöd róla a vizet, friss vízzel felöntöd, és sózás nélkül kb. 40 perc alatt majdnem puhára főzöd.',
      'Közben egy sütőbe tehető, vastag falú lábasban (pl. öntöttvas) felolvasztod a vajat, és a finomra vágott hagymát, gyömbért, fokhagymát egy kis sóval üvegesre párolod.',
      'Hozzáadod a fűszereket, 2–3 percig pirítod, majd belekevered a sűrített és a darabolt paradicsomot.',
      'A leszűrt lencsét hozzáadod, felöntöd a kókusztejjel és annyi vízzel (kb. 5–6 dl), hogy sűrű, leveses állagú legyen. Sózod, borsozod.',
      'Lefedve (fedővel vagy dupla alufóliával) 100 °C-os sütőben 8 órán át készíted. Nem tud túlfőni. Rizzsel vagy naannal, egy kanál kókusztejjel vagy joghurttal és korianderrel tálalod.'
    ]
  },
  {
    id: 'anya_toltott_karalabe', name: 'Kölessel töltött karalábé sóskamártással', acat: 'fozelek', meal: ['ebed', 'vacsora'], time: 80, servings: 4,
    desc: 'Zöldfűszeres-citromos kölessel töltött, sütőben puhára párolt karalábé, a kivájt belsejéből készült sóskamártással.',
    photo: 'img/anya/toltott_karalabe.jpg',
    ing: [{ k: 'karalabe', a: '4 db' }, { k: 'koles', a: '12 dkg' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'ujhagyma', a: '2 szál' }, { k: 'zoldfuszer', a: '1-1 csokor kapor és petrezselyem' }, { k: 'citrom', a: '1 kis kezeletlen (héja + pár csepp leve)' }, { k: 'tojas', a: '1 db' }, { k: 'olaj', a: '2 ek olívaolaj' }, { k: 'leveskocka', a: '8 dl alaplé vagy víz' }, { k: 'soska', a: '10 dkg' }, { k: 'tejfol', a: '2 dl (lehet kecsketejföl)' }, { k: 'liszt', a: '1 ek keményítő vagy liszt', opt: true }, { k: 'mez', a: '1 tk méz vagy nádcukor' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A kölest alaposan átöblíted (forró vízzel is), majd kétszeres mennyiségű sós vízben 15 perc alatt megfőzöd, és 10 percig fedő alatt pihenteted.',
      'Összekevered a reszelt fokhagymával, a karikázott újhagymával, a finomra vágott kaporral és petrezselyemmel, a citromhéjjal, az olívaolajjal és a tojással. Sózod, borsozod.',
      'A karalábékat meghámozod, vízszintesen félbevágod, a közepüket kivájod (a kivájt részt félreteszed). Ha kell, a talpukból levágsz egy vékony szeletet, hogy megálljanak. A belsejüket sózod, borsozod.',
      'Púpozva megtöltöd őket, egy mélyebb tepsibe állítod, melléjük teszed a kivájt darabokat, és aláöntöd az alaplét úgy, hogy a karalábé pereméig érjen.',
      '200 °C-os sütőben 55–60 percig sütöd, amíg a karalábé megpuhul, de még megtartja a formáját.',
      'A levet a puha karalábédarabokkal egy kis lábasba öntöd, beleteszed az aprított sóskát, pár percig főzöd, majd simára pürésíted. Belekevered a tejfölt (ha kell, egy kevés vízzel elkevert keményítővel sűríted), és pár csepp citromlével, mézzel ízesíted. A töltött karalábé mellé adod, langyosan vagy hidegen.'
    ]
  },

  // ---------- Egytálételek ----------
  {
    id: 'anya_toltott_kaposzta', name: 'Töltött káposzta Mamikám módra', acat: 'egytal', meal: ['ebed', 'vacsora'], time: 300, servings: 15,
    desc: 'Ünnepi, nagy fazék töltött káposzta gerslivel, füstölt hússal, rétegezve és lassan, sütőben párolva.',
    anya: 'Itt jön be a képbe a stílus, életszemlélet, ízlés. Itt teszed bele magad.',
    photo: 'img/anya/toltott_kaposzta.jpg',
    ing: [{ k: 'daralthus', a: '3 kg darált sertéslapocka' }, { k: 'gersli', a: '1 kg' }, { k: 'kaposzta', a: '1 nagy fej savanyított káposztafej a levelekhez + 4 kg savanyú káposzta' }, { k: 'fokhagyma', a: '2 fej (10 a töltelékbe + 12 gerezd a rétegekbe)' }, { k: 'hagyma', a: '4 nagy fej' }, { k: 'orolt_paprika', a: '5 púpos ek' }, { k: 'fustolthus', a: '1 kg füstölt tarja vagy húsos szalonna' }, { k: 'szalonna', a: '25 dkg füstölt szalonna vékonyra szeletelve' }, { k: 'fuszerek', a: '12 babérlevél, kömény, szemes bors, borsikafű' }, { k: 'paradicsomszosz', a: '1 doboz, turmixolva' }, { k: 'zsir', a: '3 ek libazsír' }, { k: 'liszt', a: '2 ek a rántáshoz' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'frissen őrölve, sok' }],
    steps: [
      'A gerslit alaposan átöblíted, és sós vízben félig megfőzöd.',
      'A töltelékhez összegyúrod a darált húst a félig főtt gersli kb. 60%-ával, 10 gerezd zúzott fokhagymával, sok frissen őrölt borssal, 3 púpos ek pirospaprikával és sóval, amíg egynemű lesz.',
      'A káposztaleveleket megtöltöd és szorosan betekered. A nagy leveleket kettévágod, a kemény ereket kivágod. A savanyú káposztát alaposan kifacsarod.',
      'Rétegezel egy nagy fazékba: alulra vékony szalonnaszeletek (a bőrük is), majd káposzta, két marék gersli, 1 apróra vágott hagyma, 3–4 gerezd zúzott fokhagyma, borsikafű, bors, kömény, babér, a füstölt hús, és szorosan a töltelékek. Ezt ismétled, amíg el nem fogy, a tetejére káposzta és a maradék levelek kerülnek.',
      '2 ek zsíron 2 ek pirospaprikát futtatsz, felengeded a turmixolt paradicsommal és vízzel, és a fazékba öntöd. Annyi vizet pótolsz, hogy teljesen ellepje. Lefedve, 150 °C-os sütőben legalább 3–4 órán át párolod, közben vizet töltögetsz utána.',
      'Ha minden puha, kicsit hagyod hűlni, a töltelékeket kiszeded egy tepsire. A maradék káposztát a fűszerekkel, csipet cukorral, paradicsommal ízlés szerint beállítod, és zsíron futtatott lisztes rántással laza, lötyögős állagúra sűríted. A töltelékeket visszateszed, és tejföllel tálalod.'
    ]
  },
  {
    id: 'anya_toltott_paprika', name: 'Töltött paprika rendesen', acat: 'egytal', meal: ['ebed', 'vacsora'], time: 90, servings: 6,
    desc: 'Klasszikus töltött paprika darált lapockával, rizzsel, paradicsomos szószban főzve. A család hidegen is imádja.',
    anya: 'Hidegen imádjuk. Télen-nyáron.',
    photo: 'img/anya/toltott_paprika.jpg',
    ing: [{ k: 'daralthus', a: '1 kg darált sertéslapocka' }, { k: 'rizs', a: '25 dkg' }, { k: 'paprika', a: '10 db TV paprika' }, { k: 'hagyma', a: '2 fej' }, { k: 'tojas', a: '2 tojássárgája' }, { k: 'paradicsomszosz', a: '1 l paradicsomlé + 1 doboz paradicsomkonzerv turmixolva' }, { k: 'zsir', a: '2 ek libazsír' }, { k: 'zoldfuszer', a: 'friss zeller- vagy petrezselyemzöld' }, { k: 'cukor', a: '1–2 tk' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A rizst háromnegyedig megfőzöd (ne legyen teljesen puha), és lehűtöd.',
      'A zsíron aranyszínűre pirítod az apróra vágott hagymát.',
      'Alaposan összekevered a húst, a rizst, a hagymát, a tojássárgáját, sót és borsot.',
      'A paprikák tetejét kivágod, a magházat kiszeded, és kézzel megtöltöd őket. A maradék töltelékből gombócokat formázol.',
      'Egy nagy fazékba öntöd a paradicsomlevet és a turmixolt konzervet, sózod, borsozod, egy kis cukorral ízesíted, és beleállítod a paprikákat meg a gombócokat. A szósz teljesen lepje el őket; ha kell, vizet adsz hozzá.',
      'Kis lángon kb. 45 percig főzöd, a végén egy kevés friss zeller- vagy petrezselyemzöldet teszel bele. Melegen vagy, ahogy a családban szokás, hidegen tálalod.'
    ]
  },
  {
    id: 'anya_lasagna', name: 'Lasagna rendesen', acat: 'egytal', meal: ['ebed', 'vacsora'], time: 180, servings: 12,
    desc: 'Házi tojásos tésztából, lassan párolt húsragúval és sajtos besamellel rétegzett, nagy tepsi lasagna.',
    anya: 'Csak friss tésztával az igazi. A friss tészta pedig baromi gyorsan megvan.',
    photo: 'img/anya/lasagna.jpg',
    ing: [{ k: 'liszt', a: '50 dkg (+ amennyit felvesz) + 2 ek a mártáshoz' }, { k: 'tojas', a: '8 db' }, { k: 'daralthus', a: '1,5–2 kg darált marha' }, { k: 'hagyma', a: '2–3 fej' }, { k: 'repa', a: '3 db' }, { k: 'petrezselyem', a: '1 db fehérrépa' }, { k: 'fokhagyma', a: '5 gerezd' }, { k: 'paradicsomszosz', a: '3 doboz paradicsomkonzerv' }, { k: 'paradicsom', a: '2 db' }, { k: 'fuszerek', a: 'babérlevél, csipet fahéj, oregánó, bazsalikom, szerecsendió' }, { k: 'tej', a: '6 dl' }, { k: 'vaj', a: '3 dkg' }, { k: 'tejfol', a: '2 dl' }, { k: 'sajt', a: '20 dkg jó sajt (pl. parmezán, mozzarella)' }, { k: 'olaj', a: '3 ek olívaolaj' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A ragúhoz olívaolajon üvegesre párolod az apróra vágott hagymát, majd a darált húst kisebb adagokban morzsásra pirítod. Hozzáadod a reszelt répát, fehérrépát és a zúzott fokhagymát.',
      'Fűszerezed (babér, csipet fahéj, oregánó, bazsalikom, bors, szerecsendió, só), hozzáadod a konzerveket és a kockázott friss paradicsomot, és kis lángon legalább 1 órán át párolod, amíg sűrű.',
      'A tésztához a lisztet a tojásokkal és egy csipet sóval legalább 5–6 percig gyúrod, amíg sima és rugalmas. 10 percig pihenteted, majd részletekben hajszálvékonyra nyújtod, és a tepsi méretére vágod.',
      'A besamelhez a vajon 2 ek lisztet 1 percig pirítasz, apránként, folyamatos keveréssel hozzáöntöd a tejet, és sűrűre főzöd. Sóval, szerecsendióval ízesíted, belekevered a tejfölt és a sajt felét.',
      'Egy kivajazott tepsibe rétegezel: tészta, ragú, besamel, és ezt ismétled; legfelül tészta, besamel és a maradék sajt.',
      '180 °C-os sütőben kb. 40–45 percig sütöd, amíg a teteje aranybarna. 10 percig pihenteted, mielőtt felszeleteled. Adagonként jól fagyasztható.'
    ]
  },
  {
    id: 'anya_solet', name: 'Sólet apám nyomán', acat: 'egytal', meal: ['ebed'], time: 360, servings: 15,
    desc: 'Nagy fazék, sütőben órákig párolt sólet gyöngybabbal, gerslivel, füstölt libával és barnára főtt héjas tojással.',
    anya: 'Apám imádta és nagyon jól készítette el. Nagy kaja.',
    photo: 'img/anya/solet.jpg',
    ing: [{ k: 'bab', a: '2 kg gyöngybab (lehet benne 50 dkg tarkabab)' }, { k: 'gersli', a: '60 dkg' }, { k: 'fustolthus', a: '2 kg füstölt libamell, -comb, csülök vagy tarja' }, { k: 'csirkecomb', a: '1 kg libaaprólék az alaplébe' }, { k: 'marha', a: '2 velőscsont', opt: true }, { k: 'hagyma', a: '60 dkg' }, { k: 'fokhagyma', a: '6 gerezd' }, { k: 'tojas', a: '10 db' }, { k: 'zsir', a: '10 dkg libazsír' }, { k: 'orolt_paprika', a: '2 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A füstölt húst előző este beáztatod. A babot főzés napján pár órára vízbe áztatod.',
      'A libaaprólékból 3–4 liter vízzel, sóval kb. 1,5 óra alatt alaplevet főzöl, és leszűröd.',
      'A hagymát és a fokhagymát nagyon apróra vágod, és a libazsíron megfonnyasztod. Megszórod a pirospaprikával.',
      'Egy nagy, sütőbe tehető fazékba teszel mindent: a lecsöpögtetett babot, a gerslit, a hagymát, a füstölt húsokat, a velőscsontot és a nyers tojásokat héjastul. Borsozod, és felöntöd az alaplével, hogy teljesen ellepje.',
      'Felforralod, alufóliával szorosan lefeded, és 130 °C-os sütőben legalább 4–5 órán át párolod. Óránként megnézed, van-e elég lé (ha kell, pótolod), és kavarás nélkül, a fazék rázogatásával forgatod, hogy ne égjen le.',
      'A húsokat kiveszed, felszeleteled, és a sólet tetején tálalod, mellé a meghámozott, barnára főtt tojásokat.'
    ]
  },
  {
    id: 'anya_brassoi', name: 'Brassói', acat: 'egytal', meal: ['ebed', 'vacsora'], time: 70, servings: 4,
    desc: 'Peti kedvence: fehérboros, fokhagymás-majoránnás szűzpecsenye-csíkok szalonnazsíron ropogósra pirított krumplival.',
    anya: 'Peti kedvence. Ha Peti jön, jön a brassói is.',
    photo: 'img/anya/brassoi.jpg',
    ing: [{ k: 'sertes', a: '1 kg szűzpecsenye vagy karaj' }, { k: 'szalonna', a: '25 dkg bacon + 10 dkg füstölt szalonna' }, { k: 'fokhagyma', a: '2 fej' }, { k: 'hagyma', a: '2 nagy fej' }, { k: 'bor', a: '2 dl fehérbor' }, { k: 'krumpli', a: '1 kg' }, { k: 'fuszerek', a: '1 ek majoránna' }, { k: 'borso', a: '20 dkg párolt borsó', opt: true }, { k: 'olaj', a: '2 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A szalonnát és a bacont felkockázod és kisütöd. A pörcöt és a zsír egy részét félreteszed a krumplihoz.',
      'A húst vékony csíkokra vágod, besózod, és a forró zsiradékon (ha kell, egy kis olajjal) erős lángon pár perc alatt körbepirítod. Kiszeded.',
      'A maradék zsíron sárgára pirítod a felszeletelt hagymát (ha kevés a zsír, pótolod), majd visszateszed a húst és a pörc egy részét.',
      'Hozzáadod az apróra vágott fokhagymát, a majoránnát, borsot, felöntöd a fehérborral, és fedő alatt kis lángon vajpuhára párolod (legalább 30 perc).',
      'Közben a kockára vágott krumplit sós vízben félig megfőzöd, leszűröd, és a félretett szalonnazsíron ropogósra pirítod.',
      'Tálalás előtt frissen összekevered a húst a ropogós krumplival, és ha szereted, a párolt borsóval is.'
    ]
  },
  {
    id: 'anya_tazsin', name: 'Marokkói csirketazsin', acat: 'egytal', meal: ['ebed', 'vacsora'], time: 240, servings: 8,
    desc: 'Órákig rotyogó, komplex ízű marokkói csirke fahéjjal, köménnyel, gyömbérrel, sózott citrommal és aranymazsolával.',
    anya: 'A lényeg a komplex, gazdag íz, a hosszú főzési idő és persze az alapanyag.',
    photo: 'img/anya/tazsin.jpg',
    ing: [{ k: 'csirkecomb', a: '2 jó minőségű csirke feldarabolva' }, { k: 'hagyma', a: '4 fej' }, { k: 'fokhagyma', a: '6–8 gerezd' }, { k: 'gyomber', a: '5 cm' }, { k: 'fuszerek', a: '2 tk római kömény, 2 tk koriandermag, 2 tk fahéj' }, { k: 'citrom', a: '1 sózott citrom + 1 citrom leve' }, { k: 'magvak', a: '10 dkg aranymazsola', opt: true }, { k: 'vaj', a: '3 dkg' }, { k: 'olaj', a: '3 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A csirkéket minél kisebb darabokra vágod (a mellet is hatfelé), és besózod. A két farhátból kb. 1,5 liter sós vízzel alaplevet főzöl.',
      'Az olaj és vaj keverékén egy serpenyőben kisebb adagokban, főleg a bőrös oldalukon aranybarnára pirítod a csirkedarabokat.',
      'Közben egy öntöttvas fazékban, olajos vajon üvegesre párolod az apróra vágott hagymát.',
      'A koriandermagot és a köményt szárazon 1 percig pirítod, amíg illatozni kezd, majd mozsárban megőrlöd (őrölt fűszer is jó).',
      'A hagymához adod az összes fűszert, a reszelt gyömbért, a zúzott fokhagymát és az apróra vágott sózott citromot, majd a csirkét és a mazsolát, és mindent összekeversz.',
      'Felöntöd annyi alaplével, hogy háromnegyedig ellepje, felforralod, és kis lángon legalább 3 órán át főzöd, amíg minden összeér. A végén citromlével, sóval ízesíted. Kuszkusszal vagy kenyérrel tálalod.'
    ]
  },
  {
    id: 'anya_provence_csirke', name: 'Provence-i csirke almával', acat: 'egytal', meal: ['ebed', 'vacsora'], time: 75, servings: 4,
    desc: 'Egy tálban sült csontos csirke almával, hagymával, fokhagymával és provence-i fűszerekkel. Hús és köret egyben.',
    anya: 'Imádom az egy tálban sült hús+köret kajákat. 2in1.',
    photo: 'img/anya/provence_csirke.jpg',
    ing: [{ k: 'csirkecomb', a: '1 kg csontos csirke (inkább comb)' }, { k: 'alma', a: '5 db' }, { k: 'hagyma', a: '3 fej' }, { k: 'fokhagyma', a: '8 gerezd' }, { k: 'vaj', a: '10 dkg' }, { k: 'olaj', a: '2 ek olívaolaj' }, { k: 'fuszerek', a: '2 tk provence-i fűszerkeverék' }, { k: 'bor', a: '1 dl fehérbor', opt: true }, { k: 'kenyer', a: 'bagett a szafthoz', opt: true }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A sütőt 200 °C-ra melegíted.',
      'A csirkét nagyobb darabokra vágod, a csontot benne hagyod. Az almát és a hagymát nagy cikkekre vágod, a fokhagymagerezdeket egészben hagyod.',
      'Mindent egy nagy üvegtálba borítasz, meglocsolod olívaolajjal, sózod, borsozod, és bőven megszórod a provence-i fűszerrel.',
      'A húsokat bőrös oldalukkal felfelé rendezed el, a tetejükre teszed a vajat darabokban, és alá öntöd a bort (vagy egy kis vizet).',
      'Letakarás nélkül kb. 1 órán át sütöd, amíg a hús puha és a bőre ropogós.',
      'Bagettel tálalod, hogy a levét ki lehessen tunkolni.'
    ]
  },
  {
    id: 'anya_breconi_paprikas', name: 'Peti breconi csirkepaprikása', acat: 'egytal', meal: ['ebed', 'vacsora'], time: 70, servings: 6,
    desc: 'Újragondolt csirkepaprikás baconnel, sok kaliforniai paprikával és római köménnyel. A walesiek odavoltak érte.',
    anya: 'Nem egyszerű, de nagyszerű receptke. Petis.',
    photo: 'img/anya/breconi_paprikas.jpg',
    ing: [{ k: 'csirkecomb', a: '2 kg' }, { k: 'szalonna', a: '10 dkg bacon' }, { k: 'hagyma', a: '2 nagy fej' }, { k: 'paprika', a: '6 db kaliforniai' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'orolt_paprika', a: '2 ek' }, { k: 'fuszerek', a: '1 tk római kömény' }, { k: 'zoldfuszer', a: '1 csokor petrezselyemzöld' }, { k: 'leveskocka', a: '1 l csirkealaplé' }, { k: 'liszt', a: '1 ek' }, { k: 'tejfol', a: '2 dl' }, { k: 'citrom', a: '1 szelet' }, { k: 'olaj', a: '2 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A felkockázott baconon üvegesre pirítod az apróra vágott hagymát, majd hozzáadod a kockázott kaliforniai paprikát, borsot, köményt és az aprított petrezselyemzöld felét.',
      'Ha lepirult, hozzáadod a zúzott fokhagymát és a pirospaprikát, gyorsan elkevered, és rögtön felöntöd az alaplével.',
      'Közben egy serpenyőben kevés olajon körbepirítod a besózott csirkecombokat, és beleteszed az alapba.',
      'Kis lángon főzöd, amíg a húson megjelenik az első repedés (kb. 35–40 perc). Ekkor kiveszed, és a húst lefejted a csontról.',
      'Az alapot a liszttel simára kevert tejföllel behabarod, 2–3 percig forralod, és sóval, citrommal ízesíted.',
      'Visszateszed a húst, a maradék petrezselyemmel megszórod. Nokedlivel vagy rizzsel tálalod.'
    ]
  },
  {
    id: 'anya_boeuf_bourguignon', name: 'Boeuf bourguignon', acat: 'egytal', meal: ['ebed', 'vacsora'], time: 240, servings: 6,
    desc: 'Vörösborban, sütőben órákig párolt bársonyos marhahús szalonnával, gombával és kakukkfűvel.',
    anya: 'A bortól lesz jó, tehát valami normálisat használj, amit meg is innál.',
    ing: [{ k: 'marha', a: '2 kg pofa, lábszár vagy fartő' }, { k: 'szalonna', a: '20 dkg füstölt császár' }, { k: 'hagyma', a: '1 nagy fej' }, { k: 'repa', a: '1 nagy db' }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'bor', a: '1 palack (7,5 dl) vörösbor' }, { k: 'paradicsomszosz', a: '2 ek sűrített paradicsom' }, { k: 'zoldfuszer', a: 'friss kakukkfű' }, { k: 'leveskocka', a: '5 dl húsalaplé' }, { k: 'gomba', a: '30 dkg' }, { k: 'vaj', a: '4 dkg' }, { k: 'olaj', a: '3 ek olívaolaj' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A húst nagy, 5 cm-es kockákra vágod. Olívaolajon kisütöd az apró kockára vágott szalonnát, és kiszeded.',
      'A zsiradékon kis adagokban, magas hőfokon körbepirítod a húst. Fontos, hogy ne főjön a saját levében, csak piruljon. Egy nagy, lefedhető sütőtálba teszed.',
      'A nagy darabokra vágott hagymát, répát és a fokhagymát az olívaolajon megpirítod, majd a vörösborral kiöblíted a serpenyőt, és mindent a húsra öntesz.',
      'Hozzáadod a szalonnát, a paradicsomot, a kakukkfüvet, az alaplét, sót, borsot.',
      'Lefedve, 160 °C-os sütőben legalább 3 órán át párolod, amíg a hús omlós.',
      'A gombát vajon megpirítod, és a végén a húshoz kevered. Krumplipürével vagy bagettel tálalod.'
    ]
  },
  {
    id: 'anya_rakott_puliszka', name: 'Rakott puliszka', acat: 'egytal', meal: ['ebed', 'vacsora'], time: 45, servings: 2,
    desc: 'Krémes puliszka rétegezve kolbásszal, szalonnával, tejföllel és sajttal, sütőben megpirítva.',
    ing: [{ k: 'kukoricadara', a: '20 dkg' }, { k: 'tejfol', a: '4,5 dl (1 nagy doboz)' }, { k: 'szalonna', a: '10 dkg' }, { k: 'kolbasz', a: '15 dkg' }, { k: 'sajt', a: '10 dkg reszelve' }, { k: 'vaj', a: '3 dkg' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A sütőt 200 °C-ra melegíted. A szalonnát felkockázod és kisütöd, a kolbászt felkarikázod.',
      'Kb. 8 dl sós vizet felforralsz, és folyamatos keverés mellett beleszórod a kukoricadarát. 5–6 perc alatt kenhető állagúra főzöd; ha túl sűrű, apránként vizet adsz hozzá. A végén belekevered a vaj felét.',
      'Egy kivajazott tálba rétegezel: puliszka, kolbászkarikák, szalonna, tejföl, és ezt ismétled.',
      'A tetejére reszelt sajtot szórsz, és kb. 20 perc alatt megpirítod.',
      'Ha sietsz, sütés nélkül, tányéron is összerakhatod a forró puliszkát a feltétekkel.'
    ]
  },

  // ---------- Húsok ----------
  {
    id: 'anya_rantott_csirke', name: 'Szuperropogós rántott csirke', acat: 'hus', meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Fűszeres lisztben, kefírben, majd újra lisztben forgatott vékony csirkeszeletek. Extra ropogós bunda.',
    photo: 'img/anya/rantott_csirke.jpg',
    ing: [{ k: 'csirkemell', a: '50 dkg, szobahőmérsékletű' }, { k: 'liszt', a: '25 dkg' }, { k: 'joghurt', a: '3 dl kefír' }, { k: 'orolt_paprika', a: '1 tk' }, { k: 'fuszerek', a: '1 ek fűszerkeverék (pl. curry), 1 ek sütőpor' }, { k: 'olaj', a: '4 dl a sütéshez' }, { k: 'so', a: 'ízlés szerint, a végén pelyhes só' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A csirkemellet papírtörlővel leitatod, és ferdén vékony szeletekre vágod (fél mellből kb. 12 szelet). Alaposan sózod, borsozod.',
      'Három tálat készítesz elő. A lisztet összekevered a sütőporral, pirospaprikával, fűszerkeverékkel és sóval. Ennek egyharmada megy az első tálba, a kefír a másodikba, a liszt kétharmada a harmadikba.',
      'Egy nagy serpenyőben elkezded hevíteni az olajat.',
      'A húst lazán összeforgatod az első tál lisztjével, majd a kefírben, végül a harmadik tálban. Ragacsos, galuskaszerű bunda lesz rajta, ettől lesz extra ropogós.',
      'Egyesével a forró olajba teszed, és oldalanként kb. 4 percig sütöd, amíg aranyszínű és ropogós. Papírtörlőre szeded.',
      'Tálaláskor durva szemű tengeri sóval megszórod.'
    ]
  },
  {
    id: 'anya_boren_sult_comb', name: 'Bőrén sült csirkecomb', acat: 'hus', meal: ['ebed', 'vacsora'], time: 35, servings: 3,
    desc: 'Lesúlyozva, lassan, a bőrén ropogósra sült kicsontozott felső comb, sok durvára tört borssal.',
    anya: 'Saját találmány: teáskannával súlyozd le, így egyenletesen sül ropogósra a bőr.',
    ing: [{ k: 'csirkecomb', a: '6 kicsontozott felső comb, bőrrel' }, { k: 'bors', a: '2 ek vegyes, durvára törve' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'olaj', a: '2 ek olívaolaj' }, { k: 'vaj', a: '2 dkg' }, { k: 'alma', a: '2 db karamellizálva, köretnek', opt: true }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A combokat besózod, és a forró olívaolajra teszed, bőrös oldalukkal lefelé.',
      'A tetejüket vastagon megszórod a durvára tört borssal és a szeletelt fokhagymával.',
      'Letakarod alufóliával, és egy vízzel töltött teáskannával (vagy lábassal) lesúlyozod, így szépen kiterülnek, és a bőr egyenletesen ropogósra sül.',
      'Közepes-alacsony lángon, lassan legalább 20 percig sütöd, amíg a bőr aranybarna és ropogós.',
      'Megfordítod, alá teszed a vajat, és még 4–5 percig sütöd. Karamellizált almadarabokkal a legjobb.'
    ]
  },
  {
    id: 'anya_hiperoldalas', name: 'Hiperoldalas', acat: 'hus', meal: ['ebed', 'vacsora'], time: 180, servings: 4,
    desc: 'Sütőben puhára párolt oldalas, utána mézes-ketchupos-füstös kencével a tűzön (vagy grillen) karamellizálva.',
    anya: 'Akkor csináltam, mikor Zita végre hazajött Dániából. Elégedett volt.',
    ing: [{ k: 'sertes', a: '1–1,5 kg oldalas' }, { k: 'hagyma', a: '2 fej' }, { k: 'fokhagyma', a: '1 fej' }, { k: 'zsir', a: '5 ek' }, { k: 'fuszerek', a: '2 babérlevél' }, { k: 'paradicsomszosz', a: '4 ek ketchup' }, { k: 'mez', a: '2 ek méz' }, { k: 'ecet', a: '1 ek balzsamecet' }, { k: 'orolt_paprika', a: '1 tk füstölt' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'Az oldalast darabokra vágod, sózod, borsozod.',
      'Egy sütőbe tehető fémedényben felforrósítod a zsírt, és pár perc alatt körbepirítod rajta a húst.',
      'Hozzáadod a félbevágott, pucolatlan hagymákat és a fokhagymát, a babérleveleket, és annyi vizet öntesz alá, hogy a hús felét ellepje.',
      'Lefedve, 150 °C-os sütőben legalább 2 órán át párolod, amíg teljesen puha.',
      'Kicsit hűlni hagyod, hogy kiemeléskor ne essen szét. A kencéhez összekevered a ketchupot, mézet, balzsamecetet, füstölt paprikát és a megsült hagymák pépesre nyomott belsejét.',
      'Alaposan bekened vele a húst, és forró grillen vagy 250 °C-os sütőben pár perc alatt rákaramellizálod. Sült paprikakrémmel vagy chiliszósszal, a sütőlébe tunkolt kenyérrel tálalod.'
    ]
  },
  {
    id: 'anya_porchetta', name: 'Pancetta Peti-féle (töltött, tekert oldalas)', acat: 'hus', meal: ['ebed'], time: 330, servings: 12,
    desc: 'Édesköményes-fokhagymás-rozmaringos fűszerpasztával tekert, hólyagos bőrűre sült kicsontozott oldalas.',
    anya: 'A hentessel jóban kell lenned, és időben előre kell rendelned.',
    photo: 'img/anya/porchetta.jpg',
    ing: [{ k: 'sertes', a: 'kb. 3 kg kicsontozott oldalas bőrével' }, { k: 'fokhagyma', a: '2 fej' }, { k: 'fuszerek', a: '4 ek édesköménymag, 1 ek oregánó, 3 ág rozmaring' }, { k: 'bors', a: '1 ek frissen őrölt' }, { k: 'so', a: '2 ek + 1 tk szódabikarbóna a bőrre' }, { k: 'kaposzta', a: 'párolt savanyú káposzta köretnek', opt: true }],
    steps: [
      'A fűszereket (édeskömény, oregánó, rozmaring, fokhagyma, bors, 1 ek só) aprítóban pasztává darálod.',
      'Az oldalast bőrével lefelé kiteríted, a belsejét vastagon bekened a fűszerpasztával.',
      'Szorosan feltekered, konyhai zsineggel sűrűn átkötözöd, a bőrét bedörzsölöd a szódabikarbónás sóval.',
      'Hűtőben, letakarás nélkül 2 napig állni hagyod, hogy a bőre kiszáradjon és átjárják a fűszerek.',
      'Alufóliával letakarva 130 °C-os sütőben 4–5 órán át lassan sütöd.',
      'A fóliát leveszed, és a hőfokot 240 °C-ra emeled, 20–30 percig sütöd, amíg a bőre hólyagosra, ropogósra sül. Párolt savanyú káposztával tálalod.'
    ]
  },
  {
    id: 'anya_edeskomenyes_kolbasz', name: 'Édesköményes olasz kolbász', acat: 'hus', meal: ['ebed', 'vacsora'], time: 90, servings: 6,
    desc: 'Házi olasz salsiccia lapockából és szalonnából, édesköménnyel és borral. Sütve vagy fagyasztva.',
    ing: [{ k: 'sertes', a: '80 dkg lapocka' }, { k: 'szalonna', a: '40 dkg nyers szalonna' }, { k: 'fuszerek', a: '2 ek édesköménymag' }, { k: 'bor', a: '1 dl jó bor' }, { k: 'bors', a: '1 ek frissen őrölt' }, { k: 'so', a: '1 ek (kb. 18 g)' }],
    steps: [
      'A húst és a szalonnát jól lehűtve, durva (fél centis) tárcsán ledarálod.',
      'Hozzáadod a sót, borsot, édesköménymagot és a bort, és alaposan átgyúrod, amíg ragacsos, összeálló masszát kapsz.',
      'Beáztatott sertésbélbe töltöd, és kb. 15 cm-enként elcsavarod. (Bél nélkül kolbászpogácsának is formázhatod.)',
      'Hűtőben pár órát pihenteted, hogy összeérjenek az ízek.',
      'Közepes lángon, kevés olajon forgatva 15–20 perc alatt átsütöd, vagy nyersen lefagyasztod.'
    ]
  },
  {
    id: 'anya_citromos_kolbasz', name: 'Citromos-kakukkfüves kolbász', acat: 'hus', meal: ['ebed', 'vacsora'], time: 90, servings: 6,
    desc: 'Házi kolbász sertéslapockából marokkói sózott citrommal, kakukkfűvel és szegfűborssal.',
    anya: 'Barátainkkal töltöttük, és jó volt.',
    ing: [{ k: 'sertes', a: '1 kg darált lapocka' }, { k: 'szalonna', a: '25 dkg darált zsírszalonna' }, { k: 'citrom', a: '1 sózott (marokkói) citrom' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'fuszerek', a: '1 ek kakukkfű, ½ tk őrölt szegfűbors' }, { k: 'chilipaprika', a: '1 db', opt: true }, { k: 'so', a: '2 dkg' }],
    steps: [
      'A sózott citromot vízben lemosod, és nagyon apró kockákra vágod.',
      'A darált húst és szalonnát összekevered a citrommal, a zúzott fokhagymával, kakukkfűvel, szegfűborssal, sóval (és ha szereted, apróra vágott chilivel).',
      'Alaposan átgyúrod, és 1 órán át hűtőben pihenteted.',
      'Sertésbélbe töltöd, és elcsavarod. Közepes lángon 15–20 percig sütöd.',
      'Ha nincs kész sózott citrom: 5 citromot keresztben bevágsz, sót tömsz beléjük, egy üvegbe rétegezed fahéjjal, koriandermaggal, köménnyel, borssal, babérral, felöntöd 3 citrom levével, és kb. 2 hónapig szobahőn érleled.'
    ]
  },

  // ---------- Hal, rák ----------
  {
    id: 'anya_paella', name: 'Autentikus rákos paella', acat: 'hal', meal: ['ebed', 'vacsora'], time: 80, servings: 6,
    desc: 'Rákalaplével főzött, sáfrányos-füstölt paprikás paella, az alján pirult socarrat-kéreggel.',
    anya: 'Innentől ne kevergesd, mert akkor rizottós állaga lesz.',
    photo: 'img/anya/paella.jpg',
    ing: [{ k: 'rizs', a: '50 dkg paella rizs (pl. bomba)' }, { k: 'garnela', a: '75 dkg apró + 9 nagyobb rák, héjában' }, { k: 'paprika', a: '1 nagy kaliforniai' }, { k: 'paradicsom', a: '3 db' }, { k: 'fokhagyma', a: '6 gerezd' }, { k: 'bor', a: '1 dl fehérbor' }, { k: 'orolt_paprika', a: '1 tk füstölt' }, { k: 'fuszerek', a: 'csipet sáfrány vagy 1 tk paella fűszer' }, { k: 'olaj', a: '5 ek olívaolaj' }, { k: 'citrom', a: '1 db cikkekre vágva' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Egy serpenyőben olívaolajon oldalanként 1–1,5 percig sütöd a rákokat, majd kiveszed őket.',
      'Megpucolod a rákokat (a nagyokat díszítésnek egészben hagyhatod). A fejekből és páncélokból kb. 1,5 liter vízzel, csipet sóval 30 perc alatt alaplevet főzöl.',
      'Ugyanabban az olajban megpirítod a nagyon vékony csíkokra vágott paprikát, hozzáadod az apróra vágott fokhagymát, majd a kockázott paradicsomot. Pár percig főzöd, amíg sűrű alap lesz, aztán felöntöd a borral, és elforralod.',
      'Hozzáadod a füstölt paprikát és a sáfrányt, majd rögtön a mosatlan rizst, és fél percig forgatod.',
      'A nagy paella serpenyőben egyenletesen elteríted, felöntöd kb. 1,2 liter forró alaplével (a leszűrt páncélokat még facsard ki bele), és megsózod. Innentől nem kevered.',
      'Közepesen erős lángon kezded, 8 perc után mérsékled. Ha gyorsan elfogy a lé, csak kevés forró alaplét pótolsz. Az utolsó 4–5 percre visszateszed a rákokat a tetejére.',
      'A végén 1–2 percre feljebb veszed a lángot, hogy alul pirult kéreg (socarrat) képződjön. Levéve 5 percig pihenteted, és citromcikkekkel tálalod.'
    ]
  },
  {
    id: 'anya_fokhagymas_garnela', name: 'Fokhagymás garnélarák', acat: 'hal', meal: ['ebed', 'vacsora'], time: 15, servings: 4,
    desc: 'A legnagyobb családi kedvenc: rengeteg fokhagymás olívaolajban párolt rák, bagettel kitunkolva.',
    anya: 'Készíts az asztalra rengeteg bagettet, és kézzel ess neki. Szalvéta!',
    photo: 'img/anya/fokhagymas_garnela.jpg',
    ing: [{ k: 'garnela', a: '1 kg, héjában' }, { k: 'fokhagyma', a: '3 fej' }, { k: 'olaj', a: '2 dl jó olívaolaj' }, { k: 'kenyer', a: '2 bagett' }, { k: 'chilipaprika', a: '1 db', opt: true }, { k: 'zoldfuszer', a: 'petrezselyemzöld', opt: true }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A fokhagymát nagyon apróra vágod (aprítógéppel a leggyorsabb).',
      'Egy nagy serpenyőben vagy lábasban közepes lángon felmelegíted az olívaolajat, és beleteszed a fokhagymát. Kb. 20 másodpercig hagyod, hogy kiengedje az ízét, de ne barnuljon meg.',
      'Rászórod a rákokat, megsózod, és lefeded.',
      'Kb. 5 percig párolod, közben párszor átforgatod, amíg a rákok rózsaszínűek lesznek.',
      'Azonnal tálalod, sok bagettel a fokhagymás olaj kitunkolásához.'
    ]
  },
  {
    id: 'anya_sushi', name: 'Sushi (maki tekercs)', acat: 'hal', meal: ['ebed', 'vacsora'], time: 90, servings: 4,
    desc: 'Házi maki tekercsek ecetes sushirizzsel, lazaccal, garnélával és ropogós zöldséggel.',
    anya: 'Ezt is szeretitek készíteni, mert szép és jó.',
    photo: 'img/anya/sushi.jpg',
    ing: [{ k: 'rizs', a: '20 dkg sushirizs' }, { k: 'ecet', a: '0,6 dl rizsecet' }, { k: 'cukor', a: '2,5 dkg' }, { k: 'nori', a: '4–5 lap' }, { k: 'hal', a: '20 dkg lazac (füstölt vagy friss, sushi minőségű)' }, { k: 'garnela', a: '10 dkg főtt', opt: true }, { k: 'uborka', a: '½ kígyóuborka' }, { k: 'paprika', a: '1 hosszú paprika', opt: true }, { k: 'ujhagyma', a: '2 szál', opt: true }, { k: 'szojaszosz', a: 'tálaláshoz' }, { k: 'gyomber', a: 'tálaláshoz', opt: true }, { k: 'so', a: '2 tk' }],
    steps: [
      'A rizst nagyon alaposan, legalább 5–6-szor átmosod, amíg a víz teljesen tiszta marad, majd lecsöpögteted.',
      'Felöntöd 3,5 dl vízzel, erős lángon felforralod, 1–2 percig forralod, majd fedő alatt, takaréklángon kb. 15 perc alatt puhára főzöd.',
      'Közben egy kis lábasban összemelegíted a rizsecetet, a cukrot és a sót, amíg feloldódnak. A kész rizshez keverd, és fedő alatt 15 percig pihenteted, majd langyosra hűtöd.',
      'A halat, az uborkát, a paprikát és az újhagymát hosszú, vékony csíkokra vágod.',
      'A bambuszgyékényre egy nori lapot teszel, vizes kézzel vékonyan elteríted rajta a rizst úgy, hogy az egyik végén 1,5 cm szabadon maradjon. A közepére csíkokban halat és zöldséget fektetsz (bátran többet), és szorosan feltekered. A szabad szélt egy kis vízzel ragasztod le.',
      'Éles, vizes késsel 6–8 darabra vágod. Szójaszósszal, friss gyömbérrel és wasabival tálalod.'
    ]
  },
  {
    id: 'anya_pisztrang', name: 'Pisztráng Szalajka módra', acat: 'hal', meal: ['ebed', 'vacsora'], time: 75, servings: 4,
    desc: 'Vajas, hajszálvékony krumpliágyon, vajgőzben párolt egész pisztráng. Igazi családi kedvenc.',
    anya: 'Akkor jó, ha tocsog a vajban, alul kissé lepirult, és szép a húsa.',
    ing: [{ k: 'hal', a: '4 egész pisztráng, megtisztítva' }, { k: 'krumpli', a: '2 kg' }, { k: 'vaj', a: '30 dkg' }, { k: 'orolt_paprika', a: '1 tk' }, { k: 'so', a: 'bőven' }, { k: 'bors', a: 'frissen őrölve' }],
    steps: [
      'A pisztrángokat sütés előtt 1–2 órával kívül-belül besózod, így a húsuk feszesebb lesz.',
      'A sütőt 200 °C-ra melegíted. A krumplit hajszálvékony karikákra szeleted, összekevered sóval és frissen őrölt borssal.',
      'Egy nagy tepsit vastagon kivajazol, beleteríted a krumplit, a tetejére 20 dkg vajat teszel darabokban. Alufóliával letakarva kb. 40 percig sütöd.',
      'Közben a halakat kívül-belül borsozod, és megszórod pirospaprikával.',
      'A fóliát óvatosan leveszed (vigyázz, forró gőz csap ki), a halakat a krumplira fekteted, a hasukba és a tetejükre teszed a maradék vajat.',
      'Visszatakarva még kb. 15 percig sütöd, amíg a hal húsa a vajgőzben átpárolódik és a krumpli alja kissé lepirul.'
    ]
  },
  {
    id: 'anya_pacolt_lazac', name: 'Karácsonyi pácolt lazac', acat: 'hal', meal: ['reggeli', 'vacsora'], time: 30, servings: 10,
    desc: 'Egy éjszakán át sóban, citromon és kaporban pácolt lazacfilé, hajszálvékonyra szeletelve. Kizárólag karácsonykor.',
    anya: 'Másnap szeld hajszálvékonyra a húst. Mind el fog fogyni.',
    photo: 'img/anya/pacolt_lazac.jpg',
    ing: [{ k: 'hal', a: '1 egész lazacfilé (kb. 1–1,2 kg)' }, { k: 'so', a: 'kb. 10 dkg nagyszemű tengeri só' }, { k: 'cukor', a: '5 dkg', opt: true }, { k: 'zoldfuszer', a: '2 nagy csokor kapor' }, { k: 'citrom', a: '2 db' }, { k: 'olaj', a: '3 ek olívaolaj' }],
    steps: [
      'A lazacból csipesszel kiszeded az ujjbegyeddel kitapintható szálkákat, a bőrét óvatosan lenyúzod, és a nem tetszetős részeket levágod.',
      'Egy tálban mindkét oldalát egyenletesen beszórod a sóval (ha szereted, a cukorral összekeverve), és megszórod a felaprított kaporral.',
      'A tetejére teszed a vékonyra szeletelt citromot, és meglocsolod olívaolajjal.',
      'Fóliával nagyon alaposan, légmentesen lezárod, és hűtőben legalább 24 órán át pácolod.',
      'Másnap a sót és a citromot lekaparod, és éles késsel hajszálvékony szeletekre vágod. Pirítóssal, friss kaporral tálalod.'
    ]
  },

  // ---------- Tészta, rizs, köret ----------
  {
    id: 'anya_gnocchi', name: 'Gnocchi gorgonzolás szósszal', acat: 'teszta', meal: ['ebed', 'vacsora'], time: 75, servings: 4,
    desc: 'Habkönnyű házi krumpligaluska selymes, vajas-tejszínes gorgonzola- (vagy márványsajt-) szószban.',
    anya: 'Nem, nem macerás. A végén a habkönnyű galuskák ebben az isteni szószban.',
    photo: 'img/anya/gnocchi.jpg',
    ing: [{ k: 'krumpli', a: '1 kg lisztes' }, { k: 'liszt', a: '20 dkg (+ a nyújtáshoz)' }, { k: 'tojas', a: '2 tojássárgája' }, { k: 'tejszin', a: '2 dl' }, { k: 'sajt', a: '15 dkg gorgonzola vagy márványsajt' }, { k: 'vaj', a: '5–6 dkg' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A krumplit héjában puhára főzöd, meghámozod, és még melegen áttöröd krumplinyomón.',
      'Hozzáadod a lisztet, a 2 tojássárgáját és egy csipet sót, és gyors mozdulatokkal lágy tésztává állítod össze. Ne gyúrd sokáig, mert ragacsos lesz.',
      'Lisztezett felületen ujjnyi vastag rudakat sodorsz belőle, 3 cm-es darabokra vágod, és villával kicsit megnyomkodod őket. Közben mindig lisztezel.',
      'A szószhoz egy nagy serpenyőben a tejszínt, a sajtot és a vajat simára összeforralod.',
      'A gnocchikat adagonként lobogó sós vízbe teszed. Amikor feljönnek a víz tetejére (2–3 perc), szűrőkanállal egyenesen a szószba szeded.',
      'Óvatosan átforgatod, és azonnal tálalod.'
    ]
  },
  {
    id: 'anya_rizotto', name: 'Rizottó', acat: 'teszta', meal: ['ebed', 'vacsora'], time: 35, servings: 3,
    desc: 'Krémes, borral és sok alaplével főzött alaprizottó vajjal és parmezánnal. Bármivel gazdagítható.',
    anya: 'Brutálisan sok alaplé, vaj és sajt kell bele!',
    photo: 'img/anya/rizotto.jpg',
    ing: [{ k: 'rizs', a: '30 dkg rizottó rizs (pl. arborio)' }, { k: 'leveskocka', a: '1 l forró alaplé' }, { k: 'bor', a: '2 dl száraz fehérbor' }, { k: 'vaj', a: '10 dkg' }, { k: 'sajt', a: '8 dkg parmezán' }, { k: 'olaj', a: '2 ek olívaolaj' }, { k: 'hagyma', a: '1 kis fej (vagy 1 salottahagyma)', opt: true }, { k: 'gomba', a: '25 dkg (vagy spenót, spárga)', opt: true }, { k: 'tejfol', a: '2 ek', opt: true }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Az alaplét egy lábasban forrón tartod. Egy nagy serpenyőben felforrósítod az olívaolajat és egy kis vajat (ha teszel bele, itt párolod üvegesre az apróra vágott hagymát).',
      'Rádobod a rizst (nem mosod meg, mert a keményítője adja a krémességet), és 1 percig forgatod, amíg üveges lesz.',
      'Felöntöd a borral, hagyod sisteregni, és elforralod az alkoholt.',
      'Kb. 18–20 percen át folyamatosan kevered, és merőkanalanként adagolod hozzá a forró alaplét, mindig csak akkor a következőt, ha az előzőt beitta. Ha gombát vagy más feltétet teszel bele, félidőben add hozzá.',
      'Amikor a rizs puha és krémes, de a közepe még éppen harapható, leveszed a tűzről, és belekeversz 5 dkg vajat, egy kis olívaolajat, a reszelt parmezánt (és ha szereted, a tejfölt).',
      'Lefedve 2 percig pihenteted, hogy magába szívja az ízeket, és azonnal tálalod.'
    ]
  },
  {
    id: 'anya_rizs', name: 'Pergős rizs (már végre)', acat: 'teszta', meal: ['ebed', 'vacsora'], time: 20, servings: 4,
    desc: 'A tökéletes laza, pergős párolt rizs alaprecept, indiai és kínai variációval.',
    anya: 'Tanuld meg már végre!',
    ing: [{ k: 'rizs', a: '25 dkg' }, { k: 'olaj', a: '1 ek olívaolaj vagy vaj' }, { k: 'so', a: '1 tk' }, { k: 'fuszerek', a: '1–2 szegfűszeg vagy egy darab fahéj (indiaihoz)', opt: true }],
    steps: [
      'Kevesebb rizst mérsz ki, mint gondolnád: főzés közben a többszörösére duzzad.',
      'A rizst a zsiradékon 1 percig forgatod, amíg üveges lesz.',
      'Felöntöd a rizs térfogatának kétszeres-háromszoros mennyiségű forró vízzel, megsózod, egyszer átkavarod, és lefeded.',
      'Takaréklángon 10–12 percig párolod, majd elzárod a lángot, és fedő alatt további 10 percig hagyod, hogy magába szívja a párát.',
      'Indiaihoz főzés közben 1–2 szegfűszeget vagy egy darab fahéjat teszel bele. Kínaihoz a kész rizst egy serpenyőben rántottával és szójaszósszal összepirítod.'
    ]
  },
  {
    id: 'anya_zellerpure', name: 'Márványsajtos zellerpüré', acat: 'teszta', meal: ['ebed', 'vacsora'], time: 30, servings: 4,
    desc: 'Hihetetlenül egyszerű, mégis különleges köret: vajas zellerpüré márványsajttal. Sült húsok mellé tökéletes.',
    photo: 'img/anya/zellerpure.jpg',
    ing: [{ k: 'zeller', a: '1 óriás gumó (kb. 1 kg)' }, { k: 'vaj', a: '5 dkg' }, { k: 'sajt', a: '15 dkg márványsajt' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A zellert meghámozod, és kis kockákra vágod.',
      'Sós vízben kb. 20 perc alatt teljesen puhára főzöd.',
      'A vizet leöntöd, és a zellert a vajjal és a felmorzsolt márványsajttal botmixerrel krémesre pürésíted.',
      'Sóval, borssal ízesíted. Sült hús, pl. borskéregben sült szűzpecsenye mellé adod.'
    ]
  },
  {
    id: 'anya_grizgaluska', name: 'Grízgaluska Csilla mama módra', acat: 'teszta', meal: ['ebed'], time: 80, servings: 4,
    desc: 'Puha, szerecsendiós grízgaluska a húslevesbe, ahogy Csilla mama csinálja.',
    anya: 'Ez Csilla mama receptje. Pusza a mamának érte.',
    photo: 'img/anya/grizgaluska.jpg',
    ing: [{ k: 'griz', a: '5 dkg' }, { k: 'vaj', a: '5 dkg, puha' }, { k: 'tojas', a: '1 db' }, { k: 'fuszerek', a: 'csipet szerecsendió' }, { k: 'leveskocka', a: '1,5 l húsleves a főzéshez' }, { k: 'so', a: 'csipet' }, { k: 'bors', a: 'csipet' }],
    steps: [
      'A puha vajat habosra kevered.',
      'Belekevered a tojást, majd a grízt, egy csipet sót, borsot és szerecsendiót.',
      'Letakarva 1 órán át pihenteted (hűtőben), hogy a gríz megszívja magát.',
      'Két vizes evőkanállal kb. 18 kis galuskát szaggatsz a gyöngyözve forró húslevesbe (vagy sós vízbe).',
      'Lassan, 5–6 percig főzöd, majd lefeded, levéve a tűzről 10 percig állni hagyod, hogy a galuskák megszívják magukat és szépen megdagadjanak.'
    ]
  },
  {
    id: 'anya_turos_csusza', name: 'Túrós csusza', acat: 'teszta', meal: ['ebed', 'vacsora'], time: 25, servings: 2,
    desc: 'Klasszikus: csuszatészta szalonnazsírral, túróval, tejföllel és ropogós pörccel.',
    ing: [{ k: 'teszta', a: '25 dkg csuszatészta (fél csomag)' }, { k: 'turo', a: '25 dkg' }, { k: 'tejfol', a: '3–4 dl' }, { k: 'szalonna', a: '25 dkg (zsír- vagy húsos szalonna)' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A szalonnát apró kockákra vágod, és egy nagy serpenyőben ropogósra kisütöd. A pörcöt kiszeded, a zsírt benne hagyod.',
      'Közben a tésztát bő, sós vízben kifőzöd, és leszűröd.',
      'A forró tésztát a szalonnazsírba szeded, átforgatod, majd belekevered a túró nagy részét és egy kevés tejfölt.',
      'Tányérra szeded, a tetejére még tejfölt, túrót és sok pörcöt halmozol.'
    ]
  },
  {
    id: 'anya_paradicsomos_penne', name: 'Paradicsomos penne', acat: 'teszta', meal: ['ebed', 'vacsora'], time: 20, servings: 2,
    desc: 'Gyors, egyszerű paradicsomos tészta olívaolajjal, fokhagymával és friss zöldfűszerrel.',
    ing: [{ k: 'teszta', a: '25 dkg penne' }, { k: 'paradicsomszosz', a: '1 doboz paradicsomkonzerv' }, { k: 'paradicsom', a: '2 db friss', opt: true }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'olaj', a: '3 ek olívaolaj' }, { k: 'zoldfuszer', a: 'bazsalikom, oregánó vagy rozmaring' }, { k: 'sajt', a: 'reszelt parmezán', opt: true }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A pennét bő, sós vízben al dente kifőzöd.',
      'Közben az olívaolajon megfonnyasztod az apróra vágott hagymát, majd hozzáadod a fokhagymát, a konzervet és a kockázott friss paradicsomot. Szárított fűszert most teszel bele.',
      'Kb. 5 percig rotyogtatod, amíg már nem vizes, és jól rátapad majd a tésztára. Sózod, borsozod.',
      'Belekevered a lecsöpögtetett tésztát, egyet rottyantasz rajta, és a friss zöldfűszert a végén szórod rá. Sajttal tálalod.'
    ]
  },
  {
    id: 'anya_pestos_spagetti', name: 'Pestós spagetti', acat: 'teszta', meal: ['ebed', 'vacsora'], time: 15, servings: 2,
    desc: 'A leggyorsabb vacsora: al dente spagetti olívaolajjal, pestóval és sajttal.',
    anya: 'Harapd ketté, és ha már nincs száraz közepe, akkor al dente, és jó.',
    ing: [{ k: 'teszta', a: '20–25 dkg spagetti' }, { k: 'pesto', a: '1 üveg (kb. 19 dkg)' }, { k: 'olaj', a: '2 ek olívaolaj' }, { k: 'sajt', a: '5 dkg parmezán' }, { k: 'so', a: 'a főzővízbe' }],
    steps: [
      'A spagettit bő, sós vízben kifőzöd. Figyeled: kettéharapod, és ha már nincs száraz közepe, kész.',
      'Leszűröd (egy kevés főzővizet félreteszel), és azonnal egy tálba öntöd.',
      'Ráöntöd az olívaolajat és a pestót, és összeforgatod. Ha túl sűrű, egy kevés főzővízzel lazítod.',
      'Reszelt sajttal tálalod.'
    ]
  },
  {
    id: 'anya_tejfolos_makaroni', name: 'Sajtos-tejfölös spagetti pancettával', acat: 'teszta', meal: ['ebed', 'vacsora'], time: 20, servings: 2,
    desc: 'Pirított füstölt szalonnával átforgatott tészta, tányéron tejföllel és reszelt sajttal.',
    ing: [{ k: 'teszta', a: '25 dkg spagetti vagy makaróni' }, { k: 'szalonna', a: '15 dkg füstölt-főtt húsos szalonna' }, { k: 'tejfol', a: '4,5 dl (1 nagy doboz)' }, { k: 'sajt', a: '10 dkg reszelve', opt: true }, { k: 'so', a: 'a főzővízbe' }],
    steps: [
      'A tésztát bő, sós vízben kifőzöd.',
      'Közben a kockára vágott szalonnát egy serpenyőben 4–5 percig pirítod.',
      'A lecsöpögtetett tésztát a szalonnához forgatod.',
      'Tányérra szeded, és bőven teszel rá tejfölt és reszelt sajtot.'
    ]
  },
  {
    id: 'anya_tortellini', name: 'Tortellini turbózva', acat: 'teszta', meal: ['ebed', 'vacsora'], time: 15, servings: 2,
    desc: 'Bolti tortellini pár perc alatt feldobva: vajjal és zsályával, pestóval vagy cukkinis-fokhagymás olívával.',
    ing: [{ k: 'tortellini', a: '1 csomag (25 dkg)' }, { k: 'vaj', a: '3 dkg' }, { k: 'zoldfuszer', a: '6–8 zsályalevél vagy bazsalikom' }, { k: 'cukkini', a: '1 kicsi, lereszelve', opt: true }, { k: 'fokhagyma', a: '1 gerezd', opt: true }, { k: 'pesto', a: '3 ek (a vaj helyett)', opt: true }, { k: 'sajt', a: 'reszelt parmezán' }, { k: 'so', a: 'a főzővízbe' }],
    steps: [
      'A tortellinit bő, sós vízben a csomagoláson írt ideig (általában 3–4 perc) kifőzöd.',
      'Közben egy serpenyőben felolvasztod a vajat, és a zsályaleveleket 1 percig pirítod benne, amíg ropogósak.',
      'Ha teszel bele cukkinit: a reszelt cukkinit a fokhagymával olívaolajon 2–3 percig pirítod.',
      'A lecsöpögtetett tésztát a serpenyőbe szeded, egy kevés főzővízzel átforgatod.',
      'Reszelt sajttal tálalod. Másik változat: vaj helyett pestóval, vagy paradicsompürével és bazsalikommal forgatod össze.'
    ]
  },
  {
    id: 'anya_jack_potato', name: 'Jack potato (töltött sült krumpli)', acat: 'teszta', meal: ['ebed', 'vacsora'], time: 75, servings: 2,
    desc: 'Ropogós héjúra sült nagy krumpli, a krémes belsejét tejföllel, sajttal, zöldfűszerrel keverve visszatöltve.',
    ing: [{ k: 'krumpli', a: '2–4 nagy db' }, { k: 'tejfol', a: '2 dl' }, { k: 'sajt', a: '10 dkg reszelve' }, { k: 'zoldfuszer', a: 'snidling vagy újhagyma' }, { k: 'szalonna', a: '5 dkg pirítva', opt: true }, { k: 'olaj', a: '1 ek olívaolaj' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A sütőt 200 °C-ra melegíted. A krumplikat megsikálod, bekened olívaolajjal, megsózod, és villával néhol megszurkálod.',
      'Kb. 50–60 percig sütöd, amíg a héja ropogós és a belseje puha. (Gyors változat: letakarva mikróban 8–10 perc.)',
      'Kettévágod, a belsejük nagy részét egy kanállal kiszeded, és összekevered a tejföllel, a sajt felével, a zöldfűszerrel (és ha van, a pörccel). Sózod, borsozod.',
      'Púposan visszatöltöd a krumplihéjakba, a tetejükre szórod a maradék sajtot.',
      'Még 5–8 percig sütöd, amíg a sajt megolvad.'
    ]
  },

  // ---------- Egytálételek (gyorsak) ----------
  {
    id: 'anya_gyors_kinai', name: 'Gyors kínai pirított csirke', acat: 'egytal', meal: ['ebed', 'vacsora'], time: 25, servings: 2,
    desc: 'Szójaszószos, gyömbéres csirke vékonyra vágott, roppanós zöldségekkel, iszonyú forró olajon pirítva.',
    anya: 'A lényeg, hogy minden nagyon apró legyen, hogy pár perc alatt átsüljön.',
    ing: [{ k: 'csirkemell', a: '30 dkg' }, { k: 'repa', a: '1 db' }, { k: 'hagyma', a: '1 fej' }, { k: 'paprika', a: '1 db' }, { k: 'brokkoli', a: '15 dkg', opt: true }, { k: 'ujhagyma', a: '1 szál póréhagyma', opt: true }, { k: 'szojaszosz', a: '3–4 ek' }, { k: 'gyomber', a: '3 cm' }, { k: 'fuszerek', a: '1 tk ötfűszerkeverék', opt: true }, { k: 'olaj', a: '3 ek (lehet szezámolaj)' }, { k: 'rizs', a: '20 dkg, köretnek', opt: true }],
    steps: [
      'A csirkét vékony csíkokra vágod, összekevered 2 ek szójaszósszal, a reszelt gyömbérrel és a fűszerekkel, és pár percig állni hagyod.',
      'A zöldségeket nagyon vékony csíkokra vágod, hogy pár perc alatt átsüljenek.',
      'Wokban vagy nagy serpenyőben nagyon forró olajon 3–4 perc alatt átsütöd a húst, majd kiszeded egy tányérra.',
      'Ugyanabban az olajban 1 percig pirítod a hagymát, majd hozzáadod a többi zöldséget, és csak addig pirítod (2–3 perc), hogy roppanós maradjon.',
      'Visszateszed a húst, átforgatod, és ha száraz, még egy kevés szójaszószt adsz hozzá. Rizzsel vagy üvegtésztával, vagy magában tálalod.'
    ]
  },
  {
    id: 'anya_ratatouille', name: 'Ratatouille', acat: 'fozelek', meal: ['ebed', 'vacsora'], time: 40, servings: 2,
    desc: 'Provence-i zöldségragu padlizsánnal, cukkinivel, paradicsommal és kakukkfűvel, olívaolajon.',
    ing: [{ k: 'padlizsan', a: '1 db' }, { k: 'cukkini', a: '1 db' }, { k: 'paradicsom', a: '3 db' }, { k: 'paprika', a: '1 db', opt: true }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'olaj', a: '4 ek olívaolaj' }, { k: 'fuszerek', a: '1 tk kakukkfű' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'Minden zöldséget kb. 1,5 cm-es kockákra vágsz.',
      'Az olívaolajon 3–4 percig pirítod a hagymát, majd hozzáadod a padlizsánt, és addig pirítod, amíg kicsit megbarnul (5 perc).',
      'Hozzáadod a cukkinit, a paprikát, a fokhagymát, majd a paradicsomot és a kakukkfüvet. Sózod, borsozod.',
      'Közepes lángon kb. 15–20 percig főzöd, amíg a zöldségek puhák, de még harapósak, és a leve kissé besűrűsödik. Kenyérrel vagy köretként tálalod.'
    ]
  },
  {
    id: 'anya_lecso', name: 'Lecsó', acat: 'fozelek', meal: ['ebed', 'vacsora'], time: 35, servings: 2,
    desc: 'Szalonnás-kolbászos nyári lecsó vékony karikákra vágott paprikából és paradicsomból, fedő nélkül sűrítve.',
    anya: 'Van, aki tojással eszi. Messzemenőkig nem értek egyet ezzel.',
    ing: [{ k: 'paprika', a: '3–4 nagy db' }, { k: 'paradicsom', a: '3 nagy db' }, { k: 'hagyma', a: '2 nagy fej' }, { k: 'szalonna', a: '10 dkg füstölt' }, { k: 'kolbasz', a: '10 dkg' }, { k: 'orolt_paprika', a: '1 tk' }, { k: 'kenyer', a: 'tálaláshoz' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Mindent vékony karikákra szeletelsz. Végig fedő nélkül dolgozol.',
      'A szalonnát felkockázod, kiolvasztod a zsírját, és a pörcöt kiszeded.',
      'A zsíron üvegesre párolod a hagymát, majd hozzáadod a szeletelt paprikát és egy kevés pirospaprikát, és pár percig pirítva párolod.',
      'A végén mehet bele a paradicsom és a karikázott kolbász. Addig főzöd, amíg a leve kissé besűrűsödik (10–15 perc). Sózod.',
      'A pörcöt visszaszórod, és friss kenyérrel tálalod.'
    ]
  },

  // ---------- Saláták, könnyű ----------
  {
    id: 'anya_quinoa_salata', name: 'Quinoa saláta', acat: 'salata', meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Friss, zöldfűszeres quinoa saláta hajszálvékony retekkel, sült spárgával és pirított dióval.',
    ing: [{ k: 'quinoa', a: '12 dkg' }, { k: 'retek', a: '1 csokor' }, { k: 'zoldfuszer', a: '1-1 csokor petrezselyem és kapor' }, { k: 'magvak', a: '6 dkg pirított dió' }, { k: 'zoldbab', a: '25 dkg zöldspárga (vagy zöldbab)', opt: true }, { k: 'olaj', a: '3 ek olívaolaj' }, { k: 'citrom', a: '½ db', opt: true }, { k: 'so', a: '1 tk' }],
    steps: [
      'A quinoát alaposan, legalább 3–4-szer átöblíted, különben keserű lesz.',
      'Kétszeres mennyiségű vízzel felforralod, hozzáadod a sót, és takaréklángon 15 percig főzöd, amíg beissza a vizet. Konyharuhával letakarva 10 percig állni hagyod, majd szobahőmérsékletűre hűtöd.',
      'Közben a spárgát megpucolod, karikákra vágod, sütőpapíros tepsin meglocsolod olívaolajjal, sózod, és grillfokozaton 4 percig sütöd.',
      'A quinoát összeforgatod 2 ek olívaolajjal, majd hozzákevered a sült spárgát, a hajszálvékonyra gyalult retket és a finomra aprított zöldfűszereket.',
      'A durvára vágott, pirított dióval megszórod, és ha szereted, egy kevés citromlével meglocsolod.'
    ]
  },
  {
    id: 'anya_cezar_salata', name: 'Cézár saláta lazán', acat: 'salata', meal: ['ebed', 'vacsora'], time: 20, servings: 2,
    desc: 'Jégsaláta friss zöldséggel, maradék sült hússal, tojással és pirított kenyérkockával, mustáros-mézes öntettel.',
    ing: [{ k: 'salata', a: '½ fej jégsaláta' }, { k: 'paradicsom', a: '1–2 db' }, { k: 'repa', a: '1 db', opt: true }, { k: 'paprika', a: '1 db', opt: true }, { k: 'tojas', a: '3–4 db' }, { k: 'csirkemell', a: '20 dkg sült hús (maradék is jó)', opt: true }, { k: 'kenyer', a: '2 szelet, kockázva és pirítva', opt: true }, { k: 'mustar', a: '1 ek mustár' }, { k: 'olaj', a: '3–4 ek olívaolaj' }, { k: 'mez', a: '1 tk méz' }, { k: 'citrom', a: '½ db (vagy balzsamecet)' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A tojásokat 8 perc alatt keményre főzöd, vagy ha van időd, buggyantott tojást készítesz.',
      'Az öntethez a mustárhoz lassan, folyamatos keveréssel hozzácsorgatod az olajat, amíg habos lesz, majd mézzel, citromlével, sóval, borssal ízesíted.',
      'A salátát és a zöldségeket felvágod, egy tálra teszed.',
      'A tetejére halmozod a csíkokra vágott húst, a negyedelt tojást és a pirított kenyérkockákat.',
      'Frissen, közvetlenül tálalás előtt csorgatod rá az öntetet.'
    ]
  },
  {
    id: 'anya_gyros_salata', name: 'Gyros saláta', acat: 'salata', meal: ['ebed', 'vacsora'], time: 15, servings: 2,
    desc: 'Maradék sült hús friss zöldségekkel, olívabogyóval és fokhagymás-citromos görög joghurtos öntettel.',
    ing: [{ k: 'csirkemell', a: '25 dkg sült hús (maradék is jó)' }, { k: 'salata', a: '½ fej jégsaláta' }, { k: 'paradicsom', a: '2 db' }, { k: 'uborka', a: '1 db' }, { k: 'hagyma', a: '½ lilahagyma' }, { k: 'olivabogyo', a: '10 szem', opt: true }, { k: 'joghurt', a: '1 pohár görög joghurt' }, { k: 'citrom', a: '½ db' }, { k: 'olaj', a: '2 ek olívaolaj' }, { k: 'fuszerek', a: '1 tk oregánó (görög fűszerek)' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A joghurtot összekevered az olívaolajjal, citromlével, oregánóval, sóval, borssal.',
      'A salátát, paradicsomot, uborkát és lilahagymát felvágod.',
      'A húst csíkokra vágod, és ha hideg, serpenyőben átmelegíted.',
      'Mindent egymásra halmozol egy tálon, a tetejére olívabogyót teszel, és nyakon öntöd a joghurtos öntettel. Tortillába is tekerheted.'
    ]
  },
  {
    id: 'anya_tortilla', name: 'Tortilla bármivel töltve', acat: 'salata', meal: ['ebed', 'vacsora'], time: 15, servings: 2,
    desc: 'Maradékmentő vacsora: meleg tortillalapok, maradék hús, friss zöldség, bab vagy kukorica és joghurtos öntet.',
    ing: [{ k: 'tortilla', a: '4 lap' }, { k: 'csirkemell', a: '20 dkg maradék hús csíkokra vágva', opt: true }, { k: 'salata', a: 'pár levél' }, { k: 'repa', a: '1 db reszelve', opt: true }, { k: 'kukorica', a: '½ konzerv', opt: true }, { k: 'bab', a: '½ konzerv', opt: true }, { k: 'joghurt', a: '2 dl' }, { k: 'citrom', a: '½ db' }, { k: 'chilipaprika', a: '1 db', opt: true }, { k: 'olaj', a: '1 ek olívaolaj' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A joghurtot összekevered olívaolajjal, citromlével, sóval és ha van, zöldfűszerrel.',
      'Minden tölteléket tálkákba készítesz egy tálcára: hús, saláta, reszelt zöldség, kukorica, bab, chili.',
      'A tortillalapokat száraz serpenyőben oldalanként 20–30 másodpercig, vagy mikróban melegíted.',
      'Mindenki maga tölti meg és tekeri fel a sajátját.'
    ]
  },
  {
    id: 'anya_bruschetta', name: 'Bruschetta', acat: 'salata', meal: ['reggeli', 'vacsora'], time: 15, servings: 2,
    desc: 'Olívaolajon pirított bagett friss, bazsalikomos-citromos paradicsomsalsával.',
    ing: [{ k: 'kenyer', a: '1 bagett vagy 4 szelet kenyér' }, { k: 'paradicsom', a: '3 nagyobb db' }, { k: 'zoldfuszer', a: 'egy marék bazsalikom' }, { k: 'fokhagyma', a: '1 gerezd', opt: true }, { k: 'olaj', a: '4 ek olívaolaj' }, { k: 'citrom', a: 'pár csepp' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A paradicsomot apró kockákra vágod, és szűrőben 5 percig csöpögteted, hogy ne áztassa el a kenyeret.',
      'Összekevered 2 ek olívaolajjal, pár csepp citromlével, a felaprított bazsalikommal, sóval, borssal.',
      'A kenyérszeleteket a maradék olívaolajon serpenyőben (vagy grillen) mindkét oldalukon ropogósra pirítod. Ha szereted, a forró szeleteket megdörzsölöd fokhagymával.',
      'A paradicsomsalsát a pirítósokra halmozod, és azonnal tálalod.'
    ]
  },

  // ---------- Krémek, mártások ----------
  {
    id: 'anya_medvehagymas_tojaskrem', name: 'Medvehagymás tojáskrém', acat: 'kence', meal: ['reggeli', 'vacsora'], time: 25, servings: 6,
    desc: 'Krémes tojáskrém szabályos fehérjekockákkal és friss medvehagymával. Pirítósra, rozskenyérre.',
    photo: 'img/anya/medvehagymas_tojaskrem.jpg',
    ing: [{ k: 'tojas', a: '10 db' }, { k: 'mustar', a: '2 tk majonéz' }, { k: 'tejfol', a: '1 dl (vagy görög joghurt)' }, { k: 'zoldfuszer', a: '1 kis csokor medvehagyma' }, { k: 'chilipaprika', a: '1 tk csípős paprikakrém', opt: true }, { k: 'kenyer', a: 'pirítós vagy rozskenyér', opt: true }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A tojásokat 8 perc alatt keményre főzöd (jó, ha a sárgája egy kicsit még krémes), hideg vízben lehűtöd és meghámozod.',
      'A sárgájukat kiemeled, és a majonézzel és tejföllel teljesen krémesre kevered.',
      'A fehérjéket egyforma kis kockákra vágod (tojásvágóval a legkönnyebb), és a sárgájához kevered.',
      'Sóval, borssal, és ha nem gyerekeknek készül, csípős paprikakrémmel ízesíted, majd belekevered a finomra vágott medvehagymát.',
      'Pirítóssal, rozskenyérrel, friss zöldségekkel tálalod.'
    ]
  },
  {
    id: 'anya_hummusz', name: 'Hummusz', acat: 'kence', meal: ['reggeli', 'vacsora'], time: 20, servings: 6,
    desc: 'Selymesen sima hummusz konzerv csicseriborsóból, házi tahinivel, citrommal és sok olívaolajjal.',
    anya: 'Ehhez kivételesen jobb a konzerv, mert sokkal simábbra lehet pürésíteni.',
    photo: 'img/anya/hummusz.jpg',
    ing: [{ k: 'csicseri', a: '2 doboz konzerv' }, { k: 'tahini', a: '2 ek (vagy 10 dkg pirított szezámmagból házilag)' }, { k: 'citrom', a: '1 db (a leve)' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'olaj', a: '3–4 ek olívaolaj + a tetejére' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Ha házi tahinit készítesz: 10 dkg szezámmagot szárazon megpirítasz, és turmixgépben egy kevés olívaolajjal és vízzel krémmé pürésíted.',
      'A csicseriborsót lecsöpögteted, de a levét félreteszed.',
      'Az összes hozzávalót robotgépbe teszed, és krémesen simára pürésíted. Ha túl sűrű, a csicseriborsó levéből adsz hozzá.',
      'Sóval, citromlével beállítod, tálba simítod, és bőven meglocsolod jó olívaolajjal. Pitával, mártogatósnak vagy szendvicsbe.'
    ]
  },
  {
    id: 'anya_babaganoush', name: 'Babaganoush (padlizsánkrém)', acat: 'kence', meal: ['reggeli', 'vacsora'], time: 50, servings: 4,
    desc: 'Füstös ízű sült padlizsánkrém tahinivel, fokhagymával, citrommal, köménnyel és friss zöldfűszerrel.',
    ing: [{ k: 'padlizsan', a: '75 dkg (2–3 db)' }, { k: 'tahini', a: '5 ek' }, { k: 'fokhagyma', a: '1 gerezd' }, { k: 'olaj', a: '2 ek extra szűz olívaolaj' }, { k: 'citrom', a: 'pár csepp' }, { k: 'fuszerek', a: '2 csipet őrölt római kömény' }, { k: 'zoldfuszer', a: '½ tk petrezselyem, 3 levél koriander' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A padlizsánokat villával megszurkálod, és 220 °C-os sütőben (vagy gázláng, grill fölött forgatva) kb. 40 percig sütöd, amíg a héjuk megfeketedik és teljesen összeesnek. Így lesz füstös íze.',
      'Kicsit hűlni hagyod, félbevágod, a húsát kikanalazod, és szűrőben 10 percig csöpögteted.',
      'Villával vagy késsel pépesre zúzod (nem kell teljesen simára), és összekevered a tahinivel, a reszelt fokhagymával és az olívaolajjal.',
      'Sóval, citromlével és köménnyel ízesíted, és a finomra vágott petrezselyemmel és korianderrel megszórod. Pitával, friss zöldséggel tálalod.'
    ]
  },
  {
    id: 'anya_zold_martas', name: 'Tavaszi zöldfűszermártás', acat: 'kence', meal: ['ebed', 'vacsora'], time: 20, servings: 6,
    desc: 'Frankfurti stílusú zöld mártás tejfölből, sok friss zöldfűszerrel, medvehagymával és főtt tojással.',
    photo: 'img/anya/zold_martas.jpg',
    ing: [{ k: 'tejfol', a: '3 dl (vagy joghurt)' }, { k: 'mustar', a: '3 ek majonéz' }, { k: 'zoldfuszer', a: '2 csokor petrezselyem, 1-1 csokor kapor és snidling, pár szál tárkony, néhány levél medvehagyma' }, { k: 'tojas', a: '2 db' }, { k: 'uborka', a: '2 kicsi csemegeuborka' }, { k: 'fokhagyma', a: '1 kis gerezd' }, { k: 'citrom', a: '1 db (héja és leve)' }, { k: 'cukor', a: '1 tk porcukor' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A tojásokat 8 perc alatt keményre főzöd, lehűtöd, és apró kockákra vágod.',
      'A zöldfűszereket megmosod, alaposan leszárítod és finomra aprítod (a petrezselyem felét a tejföllel simára is turmixolhatod a szép zöld színért).',
      'A tejfölt összekevered a majonézzel, a reszelt fokhagymával, a citrom reszelt héjával és levével, a porcukorral, sóval, borssal.',
      'Belekevered a zöldfűszereket, a tojást és a felkockázott csemegeuborkát.',
      'Legalább fél órára hűtőbe teszed. Főtt tojással, újkrumplival, sült hússal vagy friss zöldségekkel tálalod.'
    ]
  },
  {
    id: 'anya_azsiai_vinaigrette', name: 'Csípős-édes ázsiai vinaigrette', acat: 'kence', meal: ['ebed', 'vacsora'], time: 5, servings: 2,
    desc: 'Lime-os, gyömbéres, szójás öntet szezámolajjal. Salátára, grillezett húsra, hideg tésztára.',
    photo: 'img/anya/azsiai_vinaigrette.jpg',
    ing: [{ k: 'szojaszosz', a: '2 ek világos' }, { k: 'citrom', a: '2 lime (leve és héja)' }, { k: 'cukor', a: '1 ek nádcukor' }, { k: 'fokhagyma', a: '1 gerezd' }, { k: 'gyomber', a: '2 cm' }, { k: 'chilipaprika', a: '1 tk csípős paprikakrém vagy 1 friss chili' }, { k: 'olaj', a: '1 ek szezámolaj' }],
    steps: [
      'A lime héját lereszeled, a levét kifacsarod.',
      'Egy kis tálban összekevered a szójaszósszal és a nádcukorral, amíg a cukor feloldódik.',
      'Hozzáadod a reszelt fokhagymát és gyömbért, a csípős paprikakrémet vagy apróra vágott chilit.',
      'Végül belekevered a szezámolajat. Közvetlenül tálalás előtt locsolod a salátára vagy a húsra (képen: ázsiai csirkesaláta).'
    ]
  },
  {
    id: 'anya_baconlekvar', name: 'Baconlekvár', acat: 'kence', meal: ['reggeli', 'vacsora'], time: 80, servings: 10,
    desc: 'Édes-sós-füstös, hosszan főzött bacon „lekvár” kávéval, mézzel és almaecettel. Sokáig eláll a hűtőben.',
    photo: 'img/anya/baconlekvar.jpg',
    ing: [{ k: 'szalonna', a: '50 dkg füstölt bacon' }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'cukor', a: '5 dkg barnacukor' }, { k: 'mez', a: '8 dkg virágméz' }, { k: 'ecet', a: '0,6 dl almaecet' }, { k: 'chilipaprika', a: '1 ek chiliszósz' }, { k: 'olaj', a: '1 ek olívaolaj' }],
    steps: [
      'A bacont apró kockákra vágod, és egy kevés olajon ropogósra sütöd. Kiszeded.',
      'A zsiradékon (ha sok, egy részét leöntöd) üvegesre párolod az apróra vágott hagymát és fokhagymát.',
      'Visszateszed a bacont, és hozzáadod a barnacukrot, a chiliszószt, 1 dl lefőzött kávét, az almaecetet, a mézet és 1,2 dl vizet.',
      'Kis lángon kb. 1 órán át forralod, időnként megkavarva. Akkor kész, ha már nem tudod megkülönböztetni a hagymát a bacontől.',
      'Hagyod hűlni, és ízlés szerint pürésíted. Tiszta üvegben, hűtőben sokáig eláll. Pirítósra, hamburgerbe, sajtok mellé.'
    ]
  },
  {
    id: 'anya_csirkemajkrem', name: 'Toulouse-Lautrec csirkemájkrém', acat: 'kence', meal: ['reggeli', 'vacsora'], time: 30, servings: 6,
    desc: 'Fűszeresen párolt, simára turmixolt csirkemájkrém egy csipet fahéjjal és szegfűszeggel. Pirítósra, kalácsra.',
    anya: 'Sitty-sutty és isteni. Reggelire pirítósra, kalácsra.',
    ing: [{ k: 'csirkemaj', a: '25 dkg' }, { k: 'hagyma', a: '1 közepes fej' }, { k: 'fokhagyma', a: '1 gerezd' }, { k: 'vaj', a: '10 dkg vaj vagy libazsír' }, { k: 'fuszerek', a: '1 babérlevél, 1 szegfűszeg, csipet fahéj, kakukkfű' }, { k: 'tejfol', a: '2 ek', opt: true }, { k: 'so', a: 'a végén' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A csirkemájat megtisztítod (az ereket, hártyákat levágod).',
      'Egy lábasba teszed a májat, a szeletelt hagymát, a fokhagymát, a vajat és az összes fűszert, és fedő alatt, kis lángon 12–15 percig párolod, amíg a máj átfő.',
      'A babérlevelet és a szegfűszeget kiszeded, és csak most sózod meg (korábban a sótól kemény lenne a máj).',
      'Simára turmixolod, ha szereted, egy kevés tejföllel.',
      'Tálkába simítod, és legalább 2 órára hűtőbe teszed, hogy megdermedjen.'
    ]
  },

  // ---------- Bogrács, grill ----------
  {
    id: 'anya_csirkepaprikas_kert', name: 'Csirkepaprikás a kertben', acat: 'grill', meal: ['ebed'], time: 100, servings: 8,
    desc: 'Bográcsos csirkepaprikás, ahol mindent külön pirítasz: nincs megégett hagyma, és a bőr pirult íze is belekerül.',
    anya: 'Külön-külön pirítunk mindent, és akkor nincs kompromisszum.',
    photo: 'img/anya/csirkepaprikas_kert.jpg',
    ing: [{ k: 'csirkecomb', a: '1 egész csirke + 2 comb darabolva (+ 1 csontos mell, ha van)' }, { k: 'szalonna', a: '20 dkg füstölt zsírszalonna' }, { k: 'hagyma', a: '5 közepes fej' }, { k: 'orolt_paprika', a: '3 púpos ek, jó minőségű' }, { k: 'paprika', a: '1 db' }, { k: 'paradicsom', a: '5–6 koktélparadicsom' }, { k: 'tejfol', a: 'tálaláshoz', opt: true }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A csirkedarabokat besózod. Erős tüzet raksz, és egy széles aljú bográcsban kisütöd a kockára vágott szalonnát, amíg jól kiengedi a zsírját. A pörcöt kiszeded.',
      'A húst két részletben, a bőrös oldalán aranybarnára pirítod, és mindig kiszeded egy tálba.',
      'A zsírba beleteszed az apróra vágott hagymát, és lassan aranyszínűre pirítod.',
      'A bográcsot elhúzod a tűz fölül, beleszórod a pirospaprikát, és elkevered (így nem ég meg és nem lesz keserű).',
      'Visszateszed a pörcöt és a pirított húst, hozzáadod a felvágott paprikát, a paradicsomot, és annyi vizet, ami épp ellepi. Beállítod a sósságot.',
      'Visszaakasztod a tűzre, és kb. 1 órán át főzöd, amíg a hús puha és a lé besűrűsödik. Nokedlivel, tejfölös, fokhagymás-ecetes fejes salátával tálalod.'
    ]
  },
  {
    id: 'anya_paprikas_csirke_bogracs', name: 'Paprikás csirke bográcsban', acat: 'grill', meal: ['ebed'], time: 110, servings: 10,
    desc: 'Libazsíron pirított, szaftos bográcsos paprikás csirke jó hentestől vett, ízes csirkéből.',
    anya: 'Tényleg finom csirkét vegyél, aminek van íze, jó hentestől.',
    photo: 'img/anya/paprikas_csirke_bogracs.jpg',
    ing: [{ k: 'csirkecomb', a: '2 egész csirke darabolva + 2 comb vagy mell' }, { k: 'hagyma', a: '6 nagy fej' }, { k: 'zsir', a: '2 nagy fakanálnyi libazsír' }, { k: 'szalonna', a: '5 dkg füstölt szalonna' }, { k: 'orolt_paprika', a: '3 púpos ek' }, { k: 'paprika', a: '1 db' }, { k: 'paradicsom', a: '10 koktélparadicsom' }, { k: 'tejfol', a: 'tálaláshoz', opt: true }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'Lobogó tüzet raksz. A széles aljú bográcsban felforrósítod a zsírt, és több részletben, főleg a bőrös oldalán megpirítod a csirkedarabokat. Mindig kiszeded egy tálba.',
      'Ha a végére nagyon megégett a zsír, kidobod, és újat forrósítasz.',
      'Az apróra vágott hagymát a kockázott szalonnával együtt szép sárgára fonnyasztod.',
      'A bográcsot leveszed a tűzről, belekevered a pirospaprikát (ha megég, keserű lesz), és beleforgatod a pirított csirkét.',
      'Visszateszed a tűzre, felöntöd annyi vízzel, hogy ellepje, megsózod, beleteszed a paradicsomot és a felvágott paprikát.',
      'Kb. 1–1,5 órán át rotyogtatod, amíg puhára fő. Nokedlivel vagy kenyérrel, fokhagymás öntetes tejfölös salátával tálalod.'
    ]
  },
  {
    id: 'anya_lecso_bogracs', name: 'Lecsó bográcsban', acat: 'grill', meal: ['ebed'], time: 60, servings: 10,
    desc: 'Nagy bogrács augusztusi lecsó lilahagymával, húsos paradicsommal, sárga és kápia paprikával, pörccel és kolbásszal.',
    anya: 'Egyszerű kaja, de csak akkor nagyszerű, ha figyelsz.',
    photo: 'img/anya/lecso_bogracs.jpg',
    ing: [{ k: 'paprika', a: '3 kg sárga és kápia paprika' }, { k: 'paradicsom', a: '2 kg húsos paradicsom + 30 dkg koktélparadicsom' }, { k: 'hagyma', a: '1 kg lilahagyma' }, { k: 'szalonna', a: '25 dkg füstölt szalonna' }, { k: 'kolbasz', a: '1–1,5 szál (kb. 40 dkg)' }, { k: 'orolt_paprika', a: '2 ek' }, { k: 'kenyer', a: 'kovászos kenyér tálaláshoz' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A paradicsomot leforrázod, meghámozod és felkockázod. A hagymát csónakokra, a paprikát tetszés szerint vágod.',
      'Nagy lángon a bográcsban pár perc alatt kicsit megpirítod a kockázott szalonnát, hozzáadod a karikázott kolbászt, és jó pörcösre sütöd. Kiszeded egy tálba.',
      'A maradék zsíron sárgára pirítod a hagymát, és hozzáadod a paradicsom negyedét. Kevergetve krémesre sütöd.',
      'Leveszed a tűzről, belekevered a pirospaprikát, majd a többi paradicsomot és a paprikát (ha nagyon sűrű, egy kevés vizet is).',
      'Visszateszed a tűzre, rotyogtatod, és megsózod. Amikor a paprika már puha, de még harapni kell, beledobod a koktélparadicsomot, és még egyet rottyantasz rajta.',
      'A végén visszakevered a pörcöt és a kolbászt, és kovászos kenyérrel tálalod.'
    ]
  },
  {
    id: 'anya_pacolt_csirke_grill', name: 'Joghurtos pácolt csirke a grillre', acat: 'grill', meal: ['ebed', 'vacsora'], time: 150, servings: 2,
    desc: 'Joghurtos-citromos-curryes pácban érlelt csirkecomb filé és mell, grillen vagy nyárson zöldségekkel.',
    ing: [{ k: 'csirkecomb', a: '2 filézett felső comb' }, { k: 'csirkemell', a: '1 filézett, bőrös mell' }, { k: 'joghurt', a: '1 pohár (1,5 dl)' }, { k: 'citrom', a: '½ db' }, { k: 'fuszerek', a: '2 tk curry (vagy bármilyen fűszerkeverék)' }, { k: 'fokhagyma', a: '2–3 gerezd' }, { k: 'olaj', a: '2 ek olívaolaj' }, { k: 'paprika', a: '1 db nyársra', opt: true }, { k: 'cukkini', a: '1 db nyársra', opt: true }, { k: 'so', a: '1 tk' }],
    steps: [
      'A húsokat süthető darabokra vágod: a combfilé maradhat egyben, a mellet hosszában legalább kétfelé vágod.',
      'A joghurtot összekevered a citromlével, curryvel, zúzott fokhagymával, olívaolajjal és sóval.',
      'A húsokat beleforgatod, és minél tovább, legalább 2 órán, de akár egy éjszakán át hűtőben pácolod.',
      'Sütés előtt a felesleges pácot kicsit letörölgeted, hogy ne égjen meg.',
      'Közepesen forró grillen oldalanként 6–8 percig sütöd, amíg átsül. Zöldségekkel nyársra húzva is finom.'
    ]
  },
  {
    id: 'anya_pacolt_tarja', name: 'Mustáros pácolt tarja a grillre', acat: 'grill', meal: ['ebed', 'vacsora'], time: 90, servings: 2,
    desc: 'Mustáros, fokhagymás, zöldfűszeres pácban érlelt vékony tarjaszeletek, egyenletes parázson szép pörkösre sütve.',
    anya: 'A pörk a lényeg.',
    ing: [{ k: 'sertes', a: '4 szelet tarja (csontos vagy csont nélküli, vékonyra vágva)' }, { k: 'mustar', a: '3 ek mustár' }, { k: 'olaj', a: '1 dl' }, { k: 'citrom', a: '½ db' }, { k: 'fokhagyma', a: '3–4 gerezd' }, { k: 'fuszerek', a: 'kakukkfű, majoránna, oregánó' }, { k: 'hagyma', a: '1 fej a szeletek közé', opt: true }, { k: 'salata', a: 'köretnek', opt: true }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A húst óvatosan kiklopfolod vagy megnyomkodod, hogy egyforma vastag legyen (a csont mellett vastagabb marad, az nem baj).',
      'Összekevered a mustárt, az olajat, a citromlevet, a zúzott fokhagymát, a fűszereket, sót és borsot.',
      'Minden szeletet szépen bekensz vele, és egymásra rétegezed őket, közéjük hagymaszeleteket is tehetsz.',
      'Legjobb, ha egy éjszakát áll a hűtőben, de 1 óra is elég.',
      'Egyenletes parázson (a tűz már ne lobogjon) a rácson oldalanként 4–5 percig sütöd, amíg szép pörkös. Salátával tálalod.'
    ]
  },
  {
    id: 'anya_grill_zoldseg', name: 'Zöldségek a grillre', acat: 'grill', meal: ['ebed', 'vacsora'], time: 30, servings: 4,
    desc: 'Nagy szeletekre vágott cukkini, padlizsán, kápia, hagyma és paradicsom fűszeres olívaolajjal kenegetve.',
    ing: [{ k: 'cukkini', a: '2 db' }, { k: 'padlizsan', a: '1 db' }, { k: 'paprika', a: '2 kápia' }, { k: 'hagyma', a: '2 nagy fej' }, { k: 'paradicsom', a: '2 nagy db félbevágva' }, { k: 'tok', a: '1 szelet sütőtök', opt: true }, { k: 'olaj', a: '1 dl olívaolaj' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'fuszerek', a: 'rozmaring, kakukkfű, oregánó' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Az olívaolajat összekevered a zúzott fokhagymával, a fűszerekkel, sóval és borssal.',
      'A zöldségeket nagy, kb. 1 cm vastag szeletekre vágod (a hagymát vastag karikákra, a paradicsomot félbe).',
      'Mindegyiket megkened a fűszeres olajjal.',
      'Forró grillen oldalanként 3–5 percig sütöd, amíg szép csíkos és puha lesz, közben még kenegeted. A paradicsom a vágott felével lefelé kezdjen.'
    ]
  },

  // ---------- Házi készítés ----------
  {
    id: 'anya_koviubi', name: 'Kovászos uborka', acat: 'hazi', meal: ['ebed', 'vacsora'], time: 4320, servings: 10,
    desc: 'Harsogós nyári kovászos uborka kenyérrel, kaporral, sós meleg vízben, 3 nap alatt a napfényes konyhában.',
    anya: 'Ne nagyot válassz, hanem kicsit és egyeneset. Ha ruganyos, menj tovább.',
    photo: 'img/anya/koviubi.jpg',
    ing: [{ k: 'uborka', a: '2 kg kicsi, egyenes, kemény fürtös uborka' }, { k: 'zoldfuszer', a: '1 nagy csokor virágos, száras kapor' }, { k: 'kenyer', a: '2–3 szelet kovászos kenyér (a héja)' }, { k: 'fokhagyma', a: '4 gerezd', opt: true }, { k: 'so', a: 'kb. 2 ek literenként (húsleves-sósra)' }],
    steps: [
      'Friss, kemény uborkát választasz: ha megnyomva enged, nem jó. A jó uborka nem hajlik, hanem pattanva törik.',
      'Egy nagy, tiszta üveg aljára teszed a kaprot. Az uborkákat alaposan megmosod, mindkét végüket levágod (ha nagyok, hosszában be is vágod), és az üvegbe állítod őket.',
      'Meleg csapvízet húsleves-sósra sózol, és felöntöd vele, hogy ellepje az uborkákat.',
      'A tetejére teszed a kovászos kenyér héját (gézbe csomagolva is lehet), és egy tányérral lefeded.',
      'Meleg, árnyékos helyre teszed (ne tűző napra). 2 napig kenyérrel, egy napig nélküle érleled. Közben nyomogatod, kóstolgatod; nagy melegben hamarabb kész.',
      'Ha kész, a levét leszűröd (ha zavaros, az jó). Az uborkákat megmosod, zárható edénybe teszed, felöntöd a kovászlével, és hűtőbe teszed.'
    ]
  },
  {
    id: 'anya_kocsonya', name: 'Kocsonya', acat: 'hazi', meal: ['ebed', 'vacsora'], time: 300, servings: 10,
    desc: 'Tiszta, áttetsző kocsonya csak fokhagymával, sóval és egész borssal, hosszan gyöngyözve főzve.',
    anya: 'A kulcs a hentes. Enni citrommal, borssal, tormával jó.',
    ing: [{ k: 'sertes', a: '3 kg kocsonyahús (köröm, fül, bőr, csülök)' }, { k: 'fustolthus', a: '50 dkg füstölt hús', opt: true }, { k: 'fokhagyma', a: '2–3 fej' }, { k: 'fuszerek', a: '1 ek egész bors' }, { k: 'orolt_paprika', a: 'a tetejére', opt: true }, { k: 'citrom', a: 'tálaláshoz', opt: true }, { k: 'so', a: 'kb. 2 ek' }],
    steps: [
      'A húsokat nagyon alaposan megtisztítod és leöblíted (ezt a hentes is megteheti).',
      'A legnagyobb fazékba teszed, felöntöd annyi hideg vízzel, hogy bőven ellepje, és lassan felforralod. A habot gondosan leszeded.',
      'Hozzáadod a megtisztított fokhagymát, a sót és az egész borsot.',
      'Fedő nélkül, épp csak gyöngyözve 3–4 órán át főzöd, amíg a hús leválik a csontról. Ne forrald erősen, mert zavaros lesz.',
      'A levét óvatosan leszűröd, és megkóstolod. A húst lefejted, mélytányérokba vagy tálkákba adagolod, ráöntöd a levet, és hideg helyen (hűtőben) egy éjszakán át dermeszted.',
      'Citromlével, frissen őrölt borssal, reszelt tormával tálalod.'
    ]
  },
  {
    id: 'anya_hazi_pancetta', name: 'Házi pancetta', acat: 'hazi', meal: ['reggeli', 'vacsora'], time: 60, servings: 20,
    desc: 'Sóban és fűszerekben hat hétig érlelt, majd fellógatva szárított házi hasaalja szalonna.',
    anya: 'Megelégelte apa a rossz szalonnákat, és együtt bepácoltuk.',
    photo: 'img/anya/hazi_pancetta.jpg',
    ing: [{ k: 'szalonna', a: '3 kg bőrös hasaalja vagy császár' }, { k: 'so', a: '50 dkg jó minőségű só' }, { k: 'fuszerek', a: '2-2 púpos ek édeskömény és koriandermag' }, { k: 'bors', a: '2 púpos ek' }],
    steps: [
      'A fűszereket durvára őrlöd (ne porrá), és három részre osztod.',
      'Egy nedves üvegtálba (fémmel ne érintkezzen) szórod a só felét és a fűszerkeverék egyharmadát.',
      'Ráteszed a húst bőrével lefelé, rászórod a fűszer második harmadát, és alaposan bedörzsölöd. A tetejére a maradék sót szórod.',
      'Fóliával lezárod, és 6 hétre hűtőbe teszed. Közben rendszeresen megforgatod; nem baj, ha levet ereszt.',
      'Ha letelt az idő, a sót lemosod, leszárítod, megszórod a maradék fűszerrel, és hűvös, szellős helyen fellógatod száradni.',
      'Hajszálvékonyra szeletelve tálalod, vagy főzéshez (pl. carbonara) használod.'
    ]
  },
  {
    id: 'anya_hazi_gomolya', name: 'Házi gomolya', acat: 'hazi', meal: ['reggeli', 'vacsora'], time: 180, servings: 10,
    desc: 'Friss házi gomolyasajt pasztőrözetlen tejből, tejoltóval, fűszerekkel, sófürdőben és egyhetes érleléssel.',
    anya: 'Vettem házitejet, tejoltót, formát, és megcsináltuk Danival. Tök finom lett az első is.',
    photo: 'img/anya/hazi_gomolya.jpg',
    ing: [{ k: 'tej', a: '10 l pasztőrözetlen házi tej' }, { k: 'tejolto', a: '3,5–4 ml' }, { k: 'zoldfuszer', a: 'snidling, medvehagyma vagy más fűszer', opt: true }, { k: 'so', a: '20 dkg nem jódozott só (literenként) a sófürdőhöz' }],
    steps: [
      'A tejet 38 °C-ra melegíted, és alaposan elkevered benne a tejoltót. 20–25 percig pihenteted, közben végig 38 °C-on tartod.',
      'Az alvadékot 2×2 cm-es kockákra vágod, amíg egyenletes rögöket kapsz, majd 10–15 percig ülepíted.',
      'A savót szűrővel és merőkanállal leszeded, majd az alvadékot átszeded, és tenyérrel lassan kinyomkodod belőle a savót. Belekevered az apróra vágott fűszert.',
      'Sajtformába teszed, megfordítod, és a sajt súlyával megegyező súllyal lepréseled. 24 órán át szobahőmérsékleten egyre ritkábban (10-20-30-60-120-240 perc) forgatod.',
      '20%-os sófürdőt készítesz (20 dkg só, 15 °C-os vízzel 1 literre feltöltve), és a sajtot 8–10 órára beleúsztatod, közben egyszer megfordítod.',
      '17–19 °C-on, párás helyen, kezeletlen fadeszkán 1 hétig érleled, és minden nap megforgatod.'
    ]
  }
]);

// Az eredeti blogbejegyzések (a recept alján „Anya blogján” linkként jelenik meg)
(function () {
  const POSTS = {
    anya_gulyas: '2020/04/25/gulyas-rendesen/', anya_tejfolos_csirkeleves: '2018/11/15/csilla-mama-tejfolos-csirkelevese/',
    anya_gombaleves: '2019/02/12/gombaleves/', anya_thai_csirkeleves: '2018/11/05/thai-csirkeleves/', anya_minestrone: '2018/11/05/minestrone/',
    anya_pho: '2023/02/05/pho-leves/', anya_brokkolikremleves: '2026/02/16/brokkolikremleves/', anya_soskas_karalabe_leves: '2026/02/16/soskas-karalabekremleves/',
    anya_ceklaleves: '2026/02/16/kokusztejes-edes-savanyu-ceklaleves/', anya_chlodnik: '2026/02/16/chlodnik-lengyel-hideg-ceklaleves/',
    anya_borsofozelek: '2021/06/15/borsofozelek-tuktojjal/', anya_narancsos_repafozelek: '2023/04/05/narancsos-sargarepafozelek-kelbimboval/',
    anya_lencsefozelek: '2024/01/10/indiai-lencsefozelek-sutoben/', anya_toltott_karalabe: '2026/02/16/zoldfuszeres-kolessel-toltott-karalabe-soskamartassal/',
    anya_toltott_kaposzta: '2018/12/30/toltott-kaposzta-mamikam-modra/', anya_toltott_paprika: '2019/03/08/toltott-paprika-rendesen/',
    anya_lasagna: '2019/11/11/lasagna-rendesen/', anya_solet: '2019/01/27/solet-apam-nyoman/', anya_brassoi: '2019/11/11/brassoi/',
    anya_tazsin: '2025/01/20/marokkoi-csirketazsin/', anya_provence_csirke: '2019/01/11/provence-i-csirke/',
    anya_breconi_paprikas: '2019/11/11/peti-breconi-csirkepaprikasa/', anya_boeuf_bourguignon: '2018/11/06/boeuf-bourguignon/',
    anya_rakott_puliszka: '2021/06/15/rakott-puliszka/', anya_rantott_csirke: '2019/01/12/szuperropogos-rantott-csirke/',
    anya_boren_sult_comb: '2018/11/07/boren-sult-csirkecomb/', anya_hiperoldalas: '2020/05/28/hiperoldalas/',
    anya_porchetta: '2022/03/29/pancetta-peti-fele/', anya_edeskomenyes_kolbasz: '2019/06/18/edeskomenyes-olasz-kolbasz/',
    anya_citromos_kolbasz: '2019/06/17/citromos-kakukkfuves-kolbasz/', anya_paella: '2026/08/31/autentikus-rakos-paella/',
    anya_fokhagymas_garnela: '2019/01/21/garnerarak/', anya_sushi: '2019/01/10/sushi/', anya_pisztrang: '2018/11/05/pisztrang-szalajka-modra/',
    anya_pacolt_lazac: '2018/11/04/karacsonyi-pacolt-lazac/', anya_gnocchi: '2019/01/13/gnocchi/', anya_rizotto: '2019/01/26/rizotto/',
    anya_rizs: '2018/11/06/rizs-mar-vegre/', anya_zellerpure: '2019/01/24/marvanysajtos-zellerpure/',
    anya_grizgaluska: '2019/01/26/grizgaluska-csilla-mama-modra/', anya_turos_csusza: '2021/06/15/turos-csusza/',
    anya_paradicsomos_penne: '2021/06/15/paradicsomos-penne/', anya_pestos_spagetti: '2021/06/14/pestos-spagetti/',
    anya_tejfolos_makaroni: '2021/06/14/sajtos-tejfolos-makaroni-pancettaval/', anya_tortellini: '2021/06/14/tortellini-turbozva/',
    anya_jack_potato: '2021/06/15/jack-potato/', anya_gyors_kinai: '2021/06/14/gyors-kinai/', anya_ratatouille: '2021/06/17/ratatouille/',
    anya_lecso: '2021/06/17/lecso/', anya_quinoa_salata: '2026/02/17/quinoa-salata/', anya_cezar_salata: '2021/06/14/cezar-salata-lazan/',
    anya_gyros_salata: '2021/06/15/gyros-salata/', anya_tortilla: '2021/06/14/tortilla-barmivel-toltve/', anya_bruschetta: '2021/06/14/bruscetta/',
    anya_medvehagymas_tojaskrem: '2023/04/05/medvehagymas-tojaskrem/', anya_hummusz: '2023/03/07/hummusz/', anya_babaganoush: '2023/03/07/babaganouch/',
    anya_zold_martas: '2023/04/07/zold-martas/', anya_azsiai_vinaigrette: '2023/04/05/csipos-edes-azsiai-vinaigrette/', anya_baconlekvar: '2022/07/11/677/',
    anya_csirkemajkrem: '2018/11/04/toulouse-lautrec-csirkemajkrem/', anya_csirkepaprikas_kert: '2024/05/10/csirkepaprikas-a-kertben/',
    anya_paprikas_csirke_bogracs: '2022/03/29/paprikas-csirke-bogracsban/', anya_lecso_bogracs: '2023/08/23/lecso-bogracsban/',
    anya_pacolt_csirke_grill: '2021/06/14/pacolt-csirkecomb-file-es-mell-a-grillre/', anya_pacolt_tarja: '2021/06/14/pacolt-tarja-a-grillre/',
    anya_grill_zoldseg: '2021/06/14/zoldsegek-a-grillre/', anya_koviubi: '2024/07/11/koviubi/', anya_kocsonya: '2018/11/05/kocsonya/',
    anya_hazi_pancetta: '2019/08/25/hazi-pancetta/', anya_hazi_gomolya: '2019/08/25/hazi-gomolya/'
  };
  App.RECIPES.forEach(function (r) {
    if (r.id.indexOf('anya_') !== 0) return;
    r.cuisine = 'anya';
    // a házi készítésű (napokig-hetekig érlelt) dolgok nem kerülnek a napi ajánlatok közé
    if (r.acat === 'hazi') r.noSuggest = true;
    if (POSTS[r.id]) r.src = 'https://anyareceptjei597451133.wordpress.com/' + POSTS[r.id];
  });
})();

App.HARD_RECIPES = (App.HARD_RECIPES || []).concat(['anya_toltott_kaposzta', 'anya_lasagna', 'anya_solet', 'anya_pho', 'anya_porchetta', 'anya_sushi', 'anya_hazi_gomolya', 'anya_hazi_pancetta', 'anya_gnocchi', 'anya_paella']);
