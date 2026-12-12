// V7.6 – A világ 100 legjobb étele (TasteAtlas Awards 2025/26 toplista) és ami ebből még hiányzott az appból.
// A receptszövegek saját szavaink; a TasteAtlas csak abban segített, mely ételek kerüljenek be.
// r.rank: helyezés a toplistán („#x a világon” jelölés a receptnézetben). A már meglévő receptek helyezése a fájl végén.
window.App = window.App || {};

(function () {
  // ---------- Új gyűjtő-konyhák (országonként kevés recept) ----------
  const NEW = [
    { id: 'europai', name: 'Európai', icon: '🇪🇺' },
    { id: 'azsiai', name: 'Ázsiai', icon: '🌏' },
    { id: 'karibi', name: 'Karibi', icon: '🌴' }
  ];
  App.CUISINES = App.CUISINES || [];
  NEW.forEach(function (c) { if (!App.CUISINES.some(function (x) { return x.id === c.id; })) App.CUISINES.push(c); });
  App.CUISINE_COUNTRY = App.CUISINE_COUNTRY || {};
  App.CUISINE_COUNTRY.europai = 'AT'; App.CUISINE_COUNTRY.azsiai = 'PH'; App.CUISINE_COUNTRY.karibi = 'PR';

  // ---------- Új alapanyagok ----------
  const ING = [
    { key: 'barany', name: 'Bárányhús', cat: 'hus', days: 3, aliases: ['barany', 'baranyhus', 'baranycomb', 'baranylapocka', 'baranyborda', 'gida', 'kecske'] },
    { key: 'kacsa', name: 'Kacsa', cat: 'hus', days: 3, aliases: ['kacsa', 'kacsacomb', 'kacsamell', 'egesz kacsa'] },
    { key: 'keksz', name: 'Keksz, babapiskóta', cat: 'kamra', days: 180, aliases: ['keksz', 'babapiskota', 'habcsok', 'zabkeksz', 'hazi keksz', 'digestive', 'pottyos'] },
    { key: 'tenger', name: 'Tenger gyümölcsei (kagyló, tintahal, polip)', cat: 'hus', days: 2, aliases: ['kagylo', 'kekkagylo', 'vongoli', 'vongole', 'tintahal', 'kalmar', 'polip', 'tenger gyumolcsei', 'fesukagylo', 'homar'] }
  ];
  ING.forEach(function (i) { if (!App.INGREDIENTS.some(function (x) { return x.key === i.key; })) App.INGREDIENTS.push(i); });
  App.EXTRA_PRICES = Object.assign(App.EXTRA_PRICES || {}, { barany: ['kg', 6500, 1], kacsa: ['kg', 3600, 1.8], tenger: ['kg', 6500, 0.5], keksz: ['kg', 1800, 0.2] });
  (App.ALLERGENS || []).forEach(function (a) {
    const add = { hal: ['tenger'], gluten: ['keksz'], hus: ['barany', 'kacsa', 'tenger'] }[a.id];
    if (add) add.forEach(function (k) { if (a.keys.indexOf(k) === -1) a.keys.push(k); });
  });
})();

App.RECIPES = (App.RECIPES || []).concat([
  // ================= 1–14 =================
  {
    id: 'py_vori_vori', name: 'Vori-vori (paraguayi csirkeleves sajtos kukoricagombóccal)', cuisine: 'delamerikai', country: 'PY', acat: 'leves', rank: 1,
    meal: ['ebed', 'vacsora'], time: 80, servings: 4,
    desc: 'Sűrű, sárgás csirkeleves zöldségekkel, benne puha, sajtos kukoricadara-golyókkal. Laktató, mint egy egytálétel.',
    about: 'A neve a guarani nyelvből jön, és a leves gombócait jelenti. Paraguayban télen, esős napokon főzik, és családonként más a gombóc: van, aki csak sajtot, van, aki tojást is tesz bele. A guarani kukoricás konyha és a spanyol levesek találkozásából született.',
    tip: 'A gombócokat kis lángon, épp gyöngyöző levesben főzd: erős forrásban szétesnek, és a leves zavaros, ragacsos lesz.',
    ing: [{ k: 'csirkecomb', a: '80 dkg (felsőcomb vagy egész comb)' }, { k: 'kukoricadara', a: '20 dkg finom' }, { k: 'sajt', a: '15 dkg friss, sós sajt (pl. feta és trappista fele-fele)' },
      { k: 'hagyma', a: '1 nagy fej' }, { k: 'paprika', a: '1 piros' }, { k: 'repa', a: '1 db' }, { k: 'paradicsom', a: '1 db' }, { k: 'fokhagyma', a: '2 gerezd' },
      { k: 'tojas', a: '1 db' }, { k: 'tej', a: '1 dl' }, { k: 'zsir', a: '2 ek (vagy olaj)' }, { k: 'zoldfuszer', a: '1 csokor petrezselyem' },
      { k: 'fuszerek', a: '1 tk oregánó, ½ tk kurkuma, 1 babérlevél' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A hagymát, a paprikát és a paradicsomot apróra, a répát kis kockákra vágod. Egy nagy lábasban a zsíron 8 percig puhára párolod a hagymát és a paprikát, majd hozzáadod a fokhagymát, a paradicsomot és a kurkumát.',
      'Beleteszed a csirkecombokat és a répát, felöntöd 2 liter vízzel, hozzáadod a babérlevelet, az oregánót és sót, és kis lángon 40 percig főzöd, amíg a hús puha.',
      'A gombócokhoz a kukoricadarát egy tálban összekevered a reszelt sajttal, a tojással és egy csipet sóval, majd annyi forró levest merítesz hozzá, hogy gyúrható, nedves massza legyen. 10 percig pihenteted.',
      'A csirkét kiveszed, a húst lefejted a csontról, felaprítod, és visszateszed a levesbe.',
      'Nedves kézzel diónyi golyókat formázol a masszából, és a gyöngyöző levesbe teszed őket. Hozzáöntöd a tejet, és 15–20 percig főzöd, amíg a gombócok megpuhulnak és a leves kicsit besűrűsödik.',
      'Megsózod, borsozod, és bő apróra vágott petrezselyemmel tálalod.'
    ]
  },
  {
    id: 'it_tajarin', name: 'Tajarin vajjal és szarvasgombával (piemonti tojásos metélt)', cuisine: 'olasz', country: 'IT', rank: 3,
    meal: ['ebed', 'vacsora'], time: 60, servings: 4,
    desc: 'Hajszálvékony, sok tojássárgájával gyúrt házi metélt, csak habzó vajjal, parmezánnal és a tetejére gyalult vagy kevert szarvasgombával.',
    about: 'Piemont, Alba környéke az ősszel szedett fehér szarvasgomba hazája. A tajarin ott a vasárnapi tészta: a háziasszonyok egy kiló lisztre akár harminc tojássárgáját is tesznek. A szarvasgomba-szezonban a vendéglőkben egyszerűen vajjal tálalják, és az asztalnál gyalulják rá a gombát.',
    tip: 'Ha nincs friss szarvasgomba, egy kanál szarvasgombás krém vagy pár csepp jó szarvasgombás olaj a vajban is szép illatot ad. A szarvasgombát sose főzd: csak a kész tésztára kerüljön.',
    ing: [{ k: 'liszt', a: '30 dkg (finomliszt, vagy fele-fele durumdarával)' }, { k: 'tojas', a: '12 sárgája + 1 egész' }, { k: 'vaj', a: '10 dkg' },
      { k: 'sajt', a: '6 dkg parmezán' }, { k: 'gomba', a: '1 kis szarvasgomba vagy 2 ek szarvasgombás krém' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'frissen őrölve' }],
    steps: [
      'A lisztet a deszkára halmozod, közepébe mélyedést nyomsz, beleteszed a tojássárgákat és az egész tojást, és villával a közepétől kifelé haladva összedolgozod.',
      'Kézzel 8–10 percig gyúrod, amíg sima, kemény és rugalmas tésztát kapsz. Fóliába csomagolod, és 30 percig szobahőmérsékleten pihenteted.',
      'Negyedenként nagyon vékonyra (kb. 1 mm) nyújtod, a lapokat lisztezve feltekered, és éles késsel 2–3 mm-es csíkokra vágod. A szálakat szétrázod, és enyhén meglisztezed.',
      'Egy nagy serpenyőben a vajat felolvasztod (ha krémet használsz, most keverd bele). Közben bő sós vízben a tésztát 1–2 perc alatt kifőzöd.',
      'A tésztát szűrőkanállal a vajba emeled egy kevés főzővízzel, és erősen rázogatva 30 másodperc alatt krémesre forgatod. Levéve a tűzről hozzáadod a reszelt parmezánt.',
      'Meleg tányérokra szeded, borsozod, és a tetejére vékonyan gyalulod a szarvasgombát.'
    ]
  },
  {
    id: 'id_sate_kambing', name: 'Sate kambing (indonéz báránynyárs édes szójás mártással)', cuisine: 'indonez', country: 'ID', rank: 4,
    meal: ['ebed', 'vacsora'], time: 60, servings: 4,
    desc: 'Kis kockákra vágott, fokhagymás-édes szójás pácban érlelt bárány, faszénen vagy serpenyőben ropogósra sütve, csípős-édes szójás-hagymás mártással.',
    about: 'Jáva szigetén a kecske- és báránysaté utcai étel és ünnepi fogás egyszerre: az áldozati ünnep (Eid al-Adha) idején szinte minden udvarban ezt sütik. A pácot és a mártást a kecap manis, a sűrű, édes indonéz szójaszósz adja.',
    tip: 'Kecap manis helyett 3 ek szójaszószt főzz össze 2 ek barna cukorral, amíg szirupos lesz. A húskockák közé tűzz egy-egy kis darab zsírt: attól lesz szaftos.',
    ing: [{ k: 'barany', a: '70 dkg comb vagy lapocka (lehet kecske is)' }, { k: 'szojaszosz', a: '6 ek édes (kecap manis) + 2 ek sima' }, { k: 'fokhagyma', a: '4 gerezd' },
      { k: 'hagyma', a: '4 db mogyoróhagyma vagy 1 kis lilahagyma' }, { k: 'chilipaprika', a: '2–3 db madárszem chili' }, { k: 'paradicsom', a: '1 db', opt: true },
      { k: 'citrom', a: '1 lime vagy ½ citrom' }, { k: 'cukor', a: '1 ek barna' }, { k: 'olaj', a: '2 ek' }, { k: 'fuszerek', a: '1 tk őrölt koriander, ½ tk fehérbors' }, { k: 'so', a: 'csipet' }, { k: 'rizs', a: 'tálaláshoz', opt: true }],
    steps: [
      'A húst 2 cm-es kockákra vágod. A fokhagymát és a hagyma felét összezúzod, összekevered a koriánderrel, a borssal, 3 ek édes szójaszósszal és az olajjal, majd beleforgatod a húst. Legalább 30 percig pácolod.',
      'Ha fa nyársat használsz, 20 percre vízbe áztatod. A húst nyársakra tűzöd, nyársanként 5–6 kockát.',
      'A mártáshoz a maradék hagymát vékony karikákra, a chilit és a paradicsomot apró kockákra vágod, és összekevered a maradék édes és sima szójaszósszal és a lime levével.',
      'A nyársakat forró grillen vagy erősen felhevített grillserpenyőben 8–10 perc alatt körbe pirosra sütöd, közben 1–2-szer megkenve a maradék páccal.',
      'Forrón, a mártással leöntve, rizzsel vagy préselt rizskockákkal (lontong) tálalod.'
    ]
  },
  {
    id: 'tr_cag_kebab', name: 'Cağ kebabı (erzurumi vízszintes nyárson sült bárány)', cuisine: 'torok', country: 'TR', rank: 5,
    meal: ['ebed', 'vacsora'], time: 90, servings: 4,
    desc: 'Hagymás-borsos pácban érlelt, vékony báránylapok, nyársra fűzve és szeletenként lefaragva, lavassal és hagymasalátával.',
    about: 'Kelet-Anatóliából, Erzurum és Oltu vidékéről származik. A dönerrel ellentétben vízszintes nyárson, fatűz mellett sül, és a mester a külső, ropogós réteget egy hosszú karcsú nyársra szúrva szeleteli le. Fűszer alig kerül bele: a hús, a só, a bors és a hagyma a lényeg.',
    tip: 'Otthon a hús nagy részét vékony szeletekben, forró serpenyőben adagonként süsd: a lényeg, hogy minden falat széle ropogós legyen, a közepe szaftos.',
    ing: [{ k: 'barany', a: '80 dkg comb, kicsontozva' }, { k: 'hagyma', a: '3 fej (1 a páchoz, 2 a salátához)' }, { k: 'tortilla', a: '4 nagy lavas vagy tortilla' },
      { k: 'paradicsom', a: '2 db' }, { k: 'paprika', a: '2 hegyes zöld' }, { k: 'zoldfuszer', a: 'petrezselyem' }, { k: 'citrom', a: '½ db' },
      { k: 'olaj', a: '3 ek' }, { k: 'fuszerek', a: '1 tk szumák (vagy citromhéj)' }, { k: 'so', a: '2 tk' }, { k: 'bors', a: '2 tk frissen őrölt' }],
    steps: [
      'A húst a rostokra keresztben 5 mm vékony, tenyérnyi szeletekre vágod, és két fólia között húsklopfolóval még vékonyabbra lapítod.',
      'Egy hagymát lereszelsz, a levét kinyomod (a rostot kidobod), összekevered a sóval, a borssal és 2 ek olajjal, és beleforgatod a húst. Legalább 2 órára, de inkább egy éjszakára hűtőbe teszed.',
      'A salátához a maradék hagymát vékony félkarikákra vágod, összegyúrod a szumákkal, az apróra vágott petrezselyemmel és egy kevés citromlével.',
      'A szeleteket fém nyársra szorosan egymásra fűzöd, és 230 fokos sütő legfelső részén, grillfokozaton, forgatva 20–25 percig sütöd. A kész külső réteget éles késsel lefaragod, és a nyársat visszateszed még pár percre. (Nyárs nélkül: a szeleteket forró serpenyőben adagonként 1–1 percig sütöd oldalanként.)',
      'A paprikát és a paradicsomot közben megsütöd a sütőben vagy a serpenyőben.',
      'A húst a felmelegített lavasra teszed, mellé a hagymasalátát és a sült zöldségeket, és azonnal tálalod.'
    ]
  },
  {
    id: 'gr_kontosouvli', name: 'Kontosouvli (görög nagy húsdarabos sertésnyárs)', cuisine: 'gorog', country: 'GR', rank: 6,
    meal: ['ebed', 'vacsora'], time: 150, servings: 6,
    desc: 'Nagy kockákban, citromos-oregánós pácban érlelt sertéstarja, lassan, forgatva sütve, amíg kívül kérges, belül omlós.',
    about: 'A görög húsvét és a nyári családi ünnepek grillje: hosszú nyárson, lassan forgatva sütik faszén fölött, és órákig tart, amíg elkészül. A neve a hosszú nyársra utal, a kis souvlaki nagy testvére.',
    tip: 'A tarja zsírja a titok: ne vágd le, mert a lassú sütés alatt végig locsolja a húst. Sütőben a hús legyen rácson, alatta egy tepsi vízzel.',
    ing: [{ k: 'sertes', a: '1,5 kg tarja' }, { k: 'hagyma', a: '2 fej' }, { k: 'fokhagyma', a: '5 gerezd' }, { k: 'citrom', a: '2 db' }, { k: 'olaj', a: '1 dl olívaolaj' },
      { k: 'bor', a: '1 dl fehérbor', opt: true }, { k: 'fuszerek', a: '2 ek szárított oregánó, 1 tk kakukkfű, 1 tk pirospaprika' }, { k: 'so', a: '1 ek' }, { k: 'bors', a: '2 tk' },
      { k: 'kenyer', a: 'pita tálaláshoz' }, { k: 'krumpli', a: '1 kg hasábburgonyának', opt: true }],
    steps: [
      'A tarját 5 cm-es kockákra vágod, a hagymát nagy cikkekre szeded.',
      'A pácot az olajból, a citromok levéből, a zúzott fokhagymából, a borból, az oregánóból, a kakukkfűből, a paprikából, a sóból és a borsból kevered össze, beleforgatod a húst és a hagymát, és legalább 4 órára, inkább egy éjszakára hűtőbe teszed.',
      'A húst a hagymával felváltva hosszú fém nyársakra vagy több rövidebbre fűzöd.',
      'Faszén fölött, nem túl közel a parázshoz, lassan forgatva 1,5–2 órán át sütöd, közben a páccal kenegetve. Sütőben: rácson, alatta vizes tepsivel, 160 fokon 1,5 órát, majd 220 fokon 15–20 percet sütöd, félidőben megfordítva.',
      'Ha a hús kívül kérges és barna, belül omlós, 10 percig pihenteted, falatnyi darabokra vágod, citromlével meglocsolod, és pitával, sült krumplival tálalod.'
    ]
  },
  {
    id: 'pe_arroz_tapado', name: 'Arroz tapado (perui darált húsos töltött rizs)', cuisine: 'perui', country: 'PE', rank: 7,
    meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Csészébe nyomott fokhagymás rizs, közepén mazsolás-olívás, tojásos darált hús, tányérra borítva, mint egy kis torta.',
    about: 'Lima kifőzdéinek és családi ebédjeinek klasszikusa. Az „eltakart rizs” a spanyol picadillo perui változata: a fűszeres hústölteléket rizs takarja, és borításkor kis kupolaként kerül a tányérra.',
    tip: 'A csészét olajozd ki, és a rizst erősen nyomkodd bele, különben borításkor szétesik.',
    ing: [{ k: 'rizs', a: '30 dkg' }, { k: 'daralthus', a: '40 dkg marha' }, { k: 'hagyma', a: '1 lila' }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'paradicsom', a: '2 db' },
      { k: 'chilipaprika', a: '1 sárga chili (ají amarillo) vagy ½ tk chilipehely' }, { k: 'tojas', a: '2 db (keményre főzve)' }, { k: 'olivabogyo', a: '8 szem fekete' },
      { k: 'olaj', a: '4 ek' }, { k: 'zoldfuszer', a: 'petrezselyem' }, { k: 'fuszerek', a: '1 tk őrölt kömény, ½ tk oregánó, 2 ek mazsola' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A rizshez 2 gerezd zúzott fokhagymát 1 ek olajon fél percig pirítasz, hozzáadod a megmosott rizst, átforgatod, majd felöntöd 6 dl sós vízzel, és fedő alatt kis lángon 18 percig főzöd.',
      'A hagymát apróra vágod, 3 ek olajon üvegesre párolod, hozzáadod a maradék fokhagymát, a chilit, a köményt, majd a darált húst, és morzsásra pirítod.',
      'Hozzáadod a kockázott paradicsomot, az oregánót, a mazsolát, sózod, borsozod, és 10 percig főzöd, amíg szaftos, de nem leveses.',
      'Belekevered a felkockázott főtt tojást, a felszeletelt olívabogyót és az apróra vágott petrezselymet.',
      'Egy kiolajozott csésze aljára és oldalára rizst nyomkodsz, a közepébe 2–3 kanál húst teszel, a tetejét rizzsel lezárod és lenyomkodod.',
      'Tányérra borítod, és sült főzőbanánnal vagy tükörtojással tálalod.'
    ]
  },
  {
    id: 'rs_komplet_lepinja', name: 'Komplet lepinja (užicei tojásos-kajmakos lepény)', cuisine: 'szerb', country: 'RS', rank: 8,
    meal: ['reggeli', 'ebed'], time: 40, servings: 2,
    desc: 'Kivájt, puha lepény kajmakkal és felvert tojással töltve, forró sütőben megsütve, és a sült hús zsírjával meglocsolva.',
    about: 'A nyugat-szerbiai Užice kiadós paraszti reggelije: a lepényt a kemencében sütött hús lecsöpögő zsírjával, a pretoppal öntik le. Annyira laktató, hogy a helyiek szerint ebédig kitart.',
    tip: 'Kajmak helyett keverj össze tejfölt és vajat, egy kis fetával. A zsírhoz a sült hús vagy szalonna pecsenyelevét használd.',
    ing: [{ k: 'kenyer', a: '2 db lepény (pogácsa forma, lepinja vagy kisebb pita)' }, { k: 'tojas', a: '2 db' }, { k: 'tejfol', a: '10 dkg (kajmak helyett) + 2 dkg vaj' },
      { k: 'feta', a: '3 dkg', opt: true }, { k: 'zsir', a: '4 ek sült hús zsírja (vagy olvasztott zsír)' }, { k: 'szalonna', a: '5 dkg', opt: true }, { k: 'so', a: 'csipet' }],
    steps: [
      'A sütőt 230 fokra előmelegíted. Ha nincs sült hús zsírod, a szalonnát apró kockákra vágod, és a zsírján kisütöd, a pörcöt félreteszed.',
      'A lepények tetejét körben levágod (mint egy kalapot), és a belükből kivájsz egy keveset, hogy üreg keletkezzen.',
      'Az üreg aljára és oldalára vastagon kajmakot (vagy vajas tejfölt) kensz, és rámorzsolod a fetát.',
      'A tojásokat sóval felvered, és beleöntöd a lepényekbe. Tepsibe teszed, és 8–10 percig sütöd, amíg a tojás épp megdermed.',
      'A kalapot is beteszed az utolsó 2 percre, hogy átmelegedjen.',
      'A lepényeket forró zsírral bőven meglocsolod, a pörcöt rászórod, visszahelyezed a kalapot, és azonnal tálalod, savanyú joghurttal.'
    ]
  },
  {
    id: 'it_pappardelle_cinghiale', name: 'Pappardelle vaddisznóraguval', cuisine: 'olasz', country: 'IT', rank: 10,
    meal: ['ebed', 'vacsora'], time: 240, servings: 6,
    desc: 'Széles szalagtészta vörösboros, borókás-rozmaringos, órákig párolt vaddisznóraguval, a toszkán erdők ízével.',
    about: 'Toszkána dombjain a vaddisznó a leggyakoribb vad, és a vadászszezonban szinte minden trattoria ezt főzi. A húst egy éjszakán át borban pácolják, hogy a vad íze lágyabb legyen, majd lassan, sok órán át párolják.',
    tip: 'A pác után a húst nagyon szárazra töröld, és kis adagokban pirítsd: ha egyszerre túl sok kerül a lábasba, főni kezd, és nem kap barna kérget.',
    ing: [{ k: 'marha', a: '1 kg vaddisznólapocka vagy -comb (helyette sertéstarja)' }, { k: 'bor', a: '7 dl vörösbor (Chianti jellegű)' }, { k: 'hagyma', a: '1 fej' }, { k: 'repa', a: '1 db' },
      { k: 'zeller', a: '1 szár' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'paradicsomszosz', a: '4 dl passata + 1 ek sűrített' }, { k: 'teszta', a: '50 dkg pappardelle' },
      { k: 'olaj', a: '4 ek olívaolaj' }, { k: 'sajt', a: 'parmezán tálaláshoz' }, { k: 'fuszerek', a: '6 borókabogyó, 2 babérlevél, 1 ág rozmaring, 2 szegfűszeg' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A húst 2 cm-es kockákra vágod, és a bor felével, a borókával, a babérlevéllel és a szegfűszeggel egy éjszakára hűtőbe teszed.',
      'Másnap a húst leszűröd (a pácot eldobod, a fűszereket megtartod), papírtörlővel alaposan szárazra törlöd.',
      'Egy vastag aljú lábasban az olajon adagonként, erős lángon körben megpirítod a húst, majd kiszeded.',
      'Ugyanabban a zsiradékban a finomra vágott hagymát, répát és zellert 10 percig puhára párolod, hozzáadod a fokhagymát és a sűrített paradicsomot, és 1 percig pirítod.',
      'Visszateszed a húst, felöntöd a maradék borral, és elforralod a felét. Hozzáadod a passatát, a rozmaringot, a félretett fűszereket és 2 dl vizet, sózod, borsozod, és fedő alatt kis lángon 2,5–3 órán át párolod, amíg a hús villával szétnyomható. Közben, ha kell, vizet pótolsz.',
      'A húst a lábasban két villával kisebb darabokra tépkeded. A tésztát sós vízben kifőzöd, és egy merőkanál főzővízzel a raguba forgatod. Parmezánnal tálalod.'
    ]
  },
  {
    id: 'us_texas_brisket', name: 'Texasi füstölt marhaszegy (brisket) sütőben', cuisine: 'amerikai', country: 'US', rank: 11,
    meal: ['ebed', 'vacsora'], time: 600, servings: 8,
    desc: 'Csak sóval és durva borssal bedörzsölt egész marhaszegy, nagyon lassan, alacsony hőfokon sütve, amíg vajpuha lesz, és vastag, fekete kérget kap.',
    about: 'Közép-Texas barbecue-ja a cseh és német hentesek boltjaiból indult a 19. században, akik a megmaradt húsokat füstölték. A stílus lényege a puritánság: só, bors, tölgyfafüst és sok óra türelem. Szósz nincs, mert nincs mit elfedni.',
    tip: 'Ha nincs füstölőd, a sütőben is jól elkészül: tegyél a tepsibe egy tálka vizet, és a pác mellé keverj fél teáskanál füstölt paprikát. A pihentetést ne hagyd ki, az legalább olyan fontos, mint a sütés.',
    ing: [{ k: 'marha', a: '3–4 kg egész marhaszegy (zsírréteggel)' }, { k: 'so', a: '3 ek durva' }, { k: 'bors', a: '3 ek durvára tört fekete' },
      { k: 'orolt_paprika', a: '1 tk füstölt', opt: true }, { k: 'fuszerek', a: '1 tk fokhagymapor', opt: true }, { k: 'kenyer', a: 'fehér kenyér tálaláshoz' },
      { k: 'hagyma', a: '1 fej (nyers, karikázva)' }, { k: 'uborka', a: 'savanyú uborka tálaláshoz' }],
    steps: [
      'A szegy tetején a zsírt kb. 5 mm vastagra vágod vissza, a kemény, vastag zsírdarabokat eltávolítod.',
      'A sót, a borsot (és ha használod, a paprikát és a fokhagymaport) összekevered, és a húst minden oldalán vastagon bedörzsölöd vele. Legalább 1 órát, de akár egy éjszakát is állni hagyod.',
      'Füstölőben 110–120 fokon, tölgy- vagy bükkfával füstölöd, zsíros oldalával felfelé. Sütőben: rácsra teszed 120 fokon, alá egy tepsi vízzel. Kb. 5–6 óra után, amikor a belseje 70 fokos és a kéreg sötét, szoros, vastag sütőpapírba vagy alufóliába csomagolod.',
      'Becsomagolva tovább sütöd, amíg a legvastagabb részén 93–95 fok lesz a belseje, és egy hústű vajként csúszik bele (még 3–4 óra).',
      'A csomagot egy hűtőtáskába vagy kikapcsolt, langyos sütőbe téve legalább 1 órát, de akár 3 órát is pihenteted.',
      'A rostokra keresztben ceruzavastag szeletekre vágod, és fehér kenyérrel, nyers hagymával és savanyú uborkával tálalod.'
    ]
  },
  {
    id: 'lk_rice_curry', name: 'Srí Lanka-i rizs és curry (bath kulu badhu)', cuisine: 'indiai', country: 'LK', rank: 12,
    meal: ['ebed', 'vacsora'], time: 75, servings: 4,
    desc: 'Párolt rizs körül több kis tálban: kókuszos csirkecurry, sárga lencse dhal és friss kókuszos chilis sambol. Minden falat más.',
    about: 'Srí Lankán a „rizs és curry” a mindennapi ebéd: egy nagy halom rizs, körülötte három-tíz különféle curry húsból, zöldségből és hüvelyesből. A sziget fűszerei közül a pirított curryporé és a fahéjé a legjellegzetesebb.',
    tip: 'A fűszereket szárazon pirítsd meg, mielőtt megőrlöd: a pirított, sötét curry por (badapu thuna paha) adja a Srí Lanka-i curry mély ízét.',
    ing: [{ k: 'csirkecomb', a: '70 dkg filé' }, { k: 'rizs', a: '30 dkg' }, { k: 'lencse', a: '20 dkg vörös' }, { k: 'kokusztej', a: '2 doboz (8 dl)' }, { k: 'hagyma', a: '2 fej (lehetőleg lila)' },
      { k: 'fokhagyma', a: '5 gerezd' }, { k: 'gyomber', a: '3 cm' }, { k: 'paradicsom', a: '1 db' }, { k: 'chilipaprika', a: '2 zöld + 1 tk chilipor' }, { k: 'citrom', a: '1 lime' },
      { k: 'olaj', a: '4 ek (kókuszolaj)' }, { k: 'magvak', a: '5 dkg kókuszreszelék' }, { k: 'fuszerek', a: '2 ek curry por, 1 tk kurkuma, 1 rúd fahéj, 4 kardamom, 1 tk mustármag, curry levél, ha van' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A curry port egy száraz serpenyőben 2–3 percig, kevergetve sötétbarnára pirítod, majd félreteszed.',
      'A csirkecurryhez az egyik hagymát, 3 gerezd fokhagymát és a gyömbért apróra vágod, 2 ek olajon a fahéjjal és a kardamommal megpirítod. Hozzáadod a falatnyi csirkét, a pirított curry por felét, a chiliport, sót, és 5 percig pirítod.',
      'Felöntöd a kókusztej felével és 1 dl vízzel, és 25 percig főzöd, amíg a csirke puha és a szósz sűrű.',
      'A dhalhoz a lencsét megmosod, 6 dl vízzel és a kurkumával puhára főzöd (15 perc), majd hozzáadod a maradék kókusztejet, sózod. Külön 2 ek olajon megpirítod a mustármagot, a fél felszeletelt hagymát, a maradék fokhagymát és a curry levelet, és a lencsébe öntöd.',
      'A rizst sós vízben megfőzöd. A sambolhoz a kókuszreszeléket 3 ek forró vízzel beáztatod, összekevered a maradék finomra vágott hagymával, az apróra vágott zöld chilivel, a lime levével és sóval.',
      'A rizst tányér közepére halmozod, köré teszed a csirkecurryt, a dhalt és a sambolt, és mindenki maga keveri a falatjait.'
    ]
  },
  {
    id: 'pe_seco_cabrito', name: 'Seco de cabrito (perui korianderes báránypörkölt)', cuisine: 'perui', country: 'PE', rank: 13,
    meal: ['ebed', 'vacsora'], time: 150, servings: 6,
    desc: 'Zöld, korianderes-sörös szaftban puhára párolt bárány vagy gida, babbal és fehér rizzsel, a perui észak ünnepi étele.',
    about: 'Peru északi partvidékén, Lambayeque és Piura környékén a kecskegidát ünnepekre ezzel a zöld szósszal készítik. A színe és friss íze a koriandertől jön, savanyúságát a chicha de jora (kukoricasör) vagy világos sör adja.',
    tip: 'A koriander felét csak a főzés utolsó negyedórájában add hozzá, így a szósz zöld marad és friss illatú.',
    ing: [{ k: 'barany', a: '1,5 kg lapocka vagy comb, csontosan' }, { k: 'zoldfuszer', a: '2 nagy csokor koriander' }, { k: 'hagyma', a: '2 lila' }, { k: 'fokhagyma', a: '6 gerezd' },
      { k: 'chilipaprika', a: '2 sárga chili (ají amarillo) vagy 1 jalapeño' }, { k: 'bor', a: '3 dl világos sör (vagy fehérbor)' }, { k: 'ecet', a: '2 ek' }, { k: 'krumpli', a: '50 dkg (sárga)' },
      { k: 'bab', a: '1 doboz fehérbab vagy canario bab' }, { k: 'rizs', a: '30 dkg' }, { k: 'olaj', a: '4 ek' }, { k: 'fuszerek', a: '1 tk őrölt kömény' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A húst nagyobb darabokra vágod, besózod, borsozod, az ecettel és a zúzott fokhagyma felével meglocsolod, és 1 órát pácolod.',
      'A korianderleveleket a chilivel és 1 dl vízzel simára turmixolod.',
      'Egy lábasban az olajon a húst körben megpirítod, kiszeded. A finomra vágott hagymát, a maradék fokhagymát és a köményt 8 percig párolod, majd hozzáadod a zöld krém felét.',
      'Visszateszed a húst, felöntöd a sörrel és 3 dl vízzel, és fedő alatt kis lángon 1,5 órát párolod.',
      'Hozzáadod a meghámozott, nagy kockákra vágott krumplit és a maradék korianderkrémet, és további 20–25 percig főzöd, amíg a krumpli és a hús is puha.',
      'Közben megfőzöd a rizst, a babot felmelegíted. A pörköltet rizzsel és babbal tálalod.'
    ]
  },
  {
    id: 'tr_beyran', name: 'Beyran (gaziantepi csípős bárányleves rizzsel)', cuisine: 'torok', country: 'TR', acat: 'leves', rank: 14,
    meal: ['reggeli', 'ebed', 'vacsora'], time: 180, servings: 4,
    desc: 'Tépett bárányhús és rizs forró, fokhagymás, csípős alaplében, a tetején sistergő chilis vajjal. Gaziantepben reggelire eszik.',
    about: 'Gaziantep a török gasztronómia fővárosa, és a beyran a város reggeli kultusza: hajnalban rézedényben, lángon forralják fel adagonként. Erős, csípős és fokhagymás, azt tartják, hogy felébreszt és egész napra erőt ad.',
    tip: 'A tálban lévő nyers fokhagymát a forró leves „főzi meg”: ne pirítsd előtte, attól lesz igazán erőteljes.',
    ing: [{ k: 'barany', a: '1 kg lapocka vagy nyak, csontosan' }, { k: 'rizs', a: '10 dkg' }, { k: 'fokhagyma', a: '6 gerezd' }, { k: 'vaj', a: '4 dkg' },
      { k: 'chilipaprika', a: '2 ek isot vagy pul biber (chilipehely)' }, { k: 'orolt_paprika', a: '1 tk' }, { k: 'citrom', a: '1 db' }, { k: 'paradicsomszosz', a: '1 ek paprikakrém vagy sűrített paradicsom' },
      { k: 'fuszerek', a: '1 babérlevél, ½ tk szárított menta' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A húst 2,5 liter hideg vízben feltéve felforralod, a habot leszeded, hozzáadod a babérlevelet és sót, és kis lángon 2–2,5 órán át főzöd, amíg a hús leválik a csontról.',
      'A húst kiveszed, a csontokat kidobod, a húst vékony szálakra tépkeded. Az alaplevet leszűröd.',
      'A rizst megmosod, és 1 liter alaplében puhára főzöd (kb. 15 perc).',
      'Tálanként egy gerezd fokhagymát zúzol a tál aljára, rá egy adag tépett húst és rizst.',
      'A maradék alaplevet felforralod, és tálanként forrón a húsra mered.',
      'A vajat felolvasztod, belekevered a chilipelyhet, a paprikát, a paprikakrémet és a mentát, és sistergősre hevíted. A levesekre öntöd, és citrommal, lepénnyel tálalod.'
    ]
  },
  // ================= 16–31 =================
  {
    id: 'cn_char_siu', name: 'Char siu (kantoni mézes-szójás sült sertés, a siu mei családból)', cuisine: 'kinai', country: 'CN', rank: 16,
    meal: ['ebed', 'vacsora'], time: 90, servings: 4,
    desc: 'Édes-sós, ötfűszeres pácban érlelt sertéstarja, mézes mázzal sütve, amíg ragacsos, karamellizált széle lesz. Rizzsel és párolt zölddel.',
    about: 'A siu mei a kantoni sült húsok gyűjtőneve: a hongkongi és kantoni boltok kirakatában lógó ropogós malac, kacsa és a vöröses char siu. Ez utóbbi a legkönnyebben elkészíthető otthon; a neve „villán sütöttet” jelent, mert régen hosszú villára tűzve, tűz fölött sütötték.',
    tip: 'A mázat a sütés utolsó negyedórájában kend fel többször, különben a méz megég, mielőtt a hús átsül.',
    ing: [{ k: 'sertes', a: '80 dkg tarja, 4 hosszú csíkra vágva' }, { k: 'szojaszosz', a: '3 ek világos + 1 ek sötét' }, { k: 'mez', a: '3 ek' }, { k: 'cukor', a: '2 ek barna' },
      { k: 'fokhagyma', a: '3 gerezd' }, { k: 'bor', a: '2 ek rizsbor vagy száraz sherry', opt: true }, { k: 'paradicsomszosz', a: '1 ek hoisin szósz (vagy ketchup)' },
      { k: 'fuszerek', a: '1 tk ötfűszer-keverék, ½ tk fehérbors' }, { k: 'rizs', a: '30 dkg tálaláshoz' }, { k: 'kaposzta', a: 'kínai kel vagy pak choi', opt: true }],
    steps: [
      'A szójaszószokat, 2 ek mézet, a cukrot, a zúzott fokhagymát, a rizsbort, a hoisint, az ötfűszert és a borsot összekevered.',
      'A húscsíkokat beleforgatod, és legalább 4 órára, inkább egy éjszakára hűtőbe teszed. A pác egy részét félreteszed a mázhoz.',
      'A sütőt 200 fokra előmelegíted. A húst rácsra teszed, alá egy vízzel félig töltött tepsit, és 25 percig sütöd.',
      'A félretett pácot a maradék mézzel 2–3 percig sűrűre forralod.',
      'A húst megfordítod, megkened a mázzal, és további 15–20 percig sütöd, közben még kétszer kenve. A végén 2–3 percre grillfokozaton megkapatod a szélét.',
      '10 percig pihenteted, majd vékonyan felszeleteled, és rizzsel, párolt kínai kellel tálalod, a tepsiben maradt szafttal meglocsolva.'
    ]
  },
  {
    id: 'in_kulcha', name: 'Amritsari kulcha (krumplival töltött pandzsábi lepény)', cuisine: 'indiai', country: 'IN', rank: 17,
    meal: ['reggeli', 'ebed', 'vacsora'], time: 90, servings: 4,
    desc: 'Leveles, vajas, ropogós lepény fűszeres krumplis töltelékkel, csicseriborsó-curryvel és vajjal tálalva.',
    about: 'Amritsar, a szikhek szent városa Pandzsábban, ennek a lepénynek a hazája. Agyagkemencében (tandoorban) sütik, és a város kifőzdéiben reggel sorban állnak érte. A tetejére vajat tesznek, mellé csicseriborsót (chole) és savanyú hagymát adnak.',
    tip: 'Tandoor helyett nagyon forró öntöttvas serpenyőben süsd, fedővel: a gőz megemeli a lepényt, a vas pedig ropogósra pirítja az alját.',
    ing: [{ k: 'liszt', a: '40 dkg' }, { k: 'joghurt', a: '1 dl' }, { k: 'krumpli', a: '50 dkg' }, { k: 'hagyma', a: '1 fej' }, { k: 'chilipaprika', a: '1 zöld' },
      { k: 'zoldfuszer', a: '½ csokor koriander' }, { k: 'vaj', a: '8 dkg (ghí)' }, { k: 'cukor', a: '1 tk' }, { k: 'eleszto', a: '½ tk szódabikarbóna + 1 tk sütőpor (élesztő helyett)' },
      { k: 'csicseri', a: '1 doboz (a chole-hoz, opcionális)', opt: true }, { k: 'fuszerek', a: '1 tk garam masala, 1 tk őrölt koriander, ½ tk amchur vagy citromlé, 1 tk ajwain vagy kömény' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A lisztet összekevered 1 tk sóval, a cukorral, a szódabikarbónával és a sütőporral, hozzáadod a joghurtot, 2 ek olvasztott vajat és annyi langyos vizet (kb. 1,5 dl), hogy puha tésztát kapj. 10 percig dagasztod, és letakarva 1 órát pihenteted.',
      'A krumplit héjában megfőzöd, meghámozod, és összetöröd. Hozzákevered a finomra vágott hagymát, a chilit, a koriandert, a fűszereket és sót.',
      'A tésztát 8 részre osztod. Mindegyiket tenyérnyire lapítod, közepére egy gombóc tölteléket teszel, összecsípkeded a szélét, és a varrattal lefelé óvatosan 15 cm-esre nyújtod. A tetejét vízzel megnedvesíted, és ajwainnal, korianderrel megszórod.',
      'Egy öntöttvas serpenyőt nagyon forróra hevítesz. A lepényt nedves aljával lefelé beleteszed, fedővel 2 percig sütöd, amíg felhólyagosodik.',
      'Megfordítod, és a másik oldalát is 1–2 perc alatt foltosra, ropogósra sütöd. Kicsit összenyomod, hogy a rétegek elváljanak.',
      'Forrón, a tetején egy szelet vajjal tálalod, csicseriborsó-curryvel (chana masala) és lila hagymával.'
    ]
  },
  {
    id: 'it_bistecca', name: 'Bistecca alla fiorentina (firenzei T-bone steak)', cuisine: 'olasz', country: 'IT', rank: 18,
    meal: ['ebed', 'vacsora'], time: 60, servings: 3,
    desc: 'Vastag, csontos marha-T-bone, izzó parázson kívül kéregre sütve, belül véresen. Csak só, bors és olívaolaj.',
    about: 'Firenze büszkesége: a hagyományos változat a toszkán chianina marha bélszínes-hátszínes T-bone szelete, három ujjnyi vastagon. A firenzeiek csak „al sangue”, véresen fogadják el, és ketten-hárman esznek meg egy szeletet.',
    tip: 'A húst sütés előtt legalább egy órával vedd ki a hűtőből. A szeletet a csontjára állítva is süsd pár percig: így a csont melletti rész is átmelegszik.',
    ing: [{ k: 'marha', a: '1 db T-bone, 5 cm vastag (kb. 1,2–1,5 kg)' }, { k: 'olaj', a: '3 ek extra szűz olívaolaj' }, { k: 'so', a: 'durva tengeri só' }, { k: 'bors', a: 'frissen őrölt' },
      { k: 'fuszerek', a: '1 ág rozmaring', opt: true }, { k: 'citrom', a: '½ db', opt: true }, { k: 'salata', a: 'rukkola tálaláshoz', opt: true }, { k: 'bab', a: 'fehérbab olívaolajjal köretnek', opt: true }],
    steps: [
      'A húst sütés előtt 1–2 órával kiveszed a hűtőből, és papírtörlővel szárazra törlöd. Nem sózod előre.',
      'Faszenes grillen erős, izzó parazsat készítesz (vagy egy öntöttvas grillserpenyőt 10 percig hevítesz). A rács legyen nagyon forró.',
      'A húst a rácsra teszed, és 5 percig nem mozdítod, amíg mély, barna kérget kap. Megfordítod, és a másik oldalát is 5 percig sütöd.',
      'Ezután a csontjára állítod, és még 5–6 percig sütöd, hogy a csont melletti rész is átmelegedjen. Belül 50–52 fokos legyen.',
      'Deszkára teszed, bőven sózod, borsozod, és 5 percig pihenteted.',
      'Leválasztod a csontról a bélszínt és a hátszínt, vastag szeletekre vágod, visszarendezed a csont mellé, és olívaolajjal meglocsolva, rukkolával, fehérbabbal tálalod.'
    ]
  },
  {
    id: 'pt_leitao', name: 'Leitão à Bairrada (ropogós bőrű sült malac borsos-fokhagymás páccal)', cuisine: 'portugal', country: 'PT', rank: 21,
    meal: ['ebed', 'vacsora'], time: 240, servings: 6,
    desc: 'Fokhagymás-borsos zsírral bedörzsölt malachús, órákig sütve, amíg a bőre üvegesen ropogós, a hús pedig szaftos. Narancsszeletekkel és chipsszel.',
    about: 'A Bairrada borvidék Coimbra mellett a sült malac szentélye: az út mentén vendéglők tucatjai sütik fatüzelésű kemencében az egész malacot. Pezsgővel és egyszerű salátával eszik, a borsos pecsenyelevet pedig külön kiöntőben adják.',
    tip: 'A bőrt a sütés előtt szárítsd egy éjszakán át a hűtőben, letakaratlanul: minél szárazabb, annál ropogósabb lesz.',
    ing: [{ k: 'sertes', a: '2 kg malaccomb vagy bőrös sertéshas (oldalas)' }, { k: 'zsir', a: '10 dkg' }, { k: 'fokhagyma', a: '1 egész fej' }, { k: 'bors', a: '1 ek frissen tört fekete' },
      { k: 'so', a: '1 ek durva + a bőrre' }, { k: 'citrom', a: '1 db' }, { k: 'narancs', a: '2 db tálaláshoz' }, { k: 'bor', a: '1 dl fehérbor', opt: true },
      { k: 'krumpli', a: '1 kg (chipsnek vagy sült krumplinak)' }, { k: 'salata', a: 'fejes saláta' }, { k: 'fuszerek', a: '2 babérlevél, 1 ek petrezselyem' }],
    steps: [
      'A bőrt éles késsel sűrűn bevagdosod úgy, hogy a húst ne vágd meg. A bőrt sóval bedörzsölöd, és letakaratlanul egy éjszakára a hűtőbe teszed.',
      'A fokhagymát a sóval, a borssal, a babérlevéllel, a petrezselyemmel és a citrom levével pépesre töröd, és összekevered a puha zsírral.',
      'A húst a bőr alatti részen és a hús oldalán vastagon bekened a pasztával (a bőrt nem), majd bőrrel felfelé tepsibe teszed. A tepsi aljára öntöd a bort és 2 dl vizet.',
      'A bőrt szárazra törlöd, és 160 fokos sütőben 2,5–3 órán át sütöd, amíg a hús puha. Ha kell, vizet pótolsz a tepsiben.',
      'A végén a sütőt 240 fokra (vagy grillfokozatra) kapcsolod, és 15–25 perc alatt, figyelve, ropogósra, hólyagosra sütöd a bőrt.',
      'A pecsenyelevet leszűröd. A húst darabolva narancsszeletekkel, salátával, vékony krumplichipsszel és a borsos szafttal tálalod.'
    ]
  },
  {
    id: 'jp_ramen', name: 'Tonkotsu ramen (krémes sertéscsontleves, yokohamai iekei stílusban)', cuisine: 'japan', country: 'JP', acat: 'leves', rank: 22,
    meal: ['ebed', 'vacsora'], time: 720, servings: 4,
    desc: 'Órákig forralt, tejfehér sertéscsont-alaplé, szójás ízesítővel, vastag tésztával, pácolt tojással, sült hassal, spenóttal és nori lapokkal.',
    about: 'A tonkotsu ramen Kjúsú szigetéről (Fukuoka) indult; Yokohamában az 1970-es években alakult ki belőle az iekei („házi”) változat, ahol a krémes leveshez szójás ízesítő, csirkezsír, vastag egyenes tészta, spenót és három lap nori jár. A toplistán az iekei és a tonkotsu ramen is helyet kapott.',
    tip: 'A tejfehér, krémes leveshez a csontokat végig erős forrásban kell tartani: a zsír és a kollagén így keveredik el. Ha csak gyöngyözik, tiszta, de vékony levest kapsz.',
    ing: [{ k: 'sertes', a: '2 kg sertéscsont (köröm, gerinc, csülök) + 60 dkg sertéshas' }, { k: 'teszta', a: '4 adag friss vagy szárított ramentészta' }, { k: 'tojas', a: '4 db' },
      { k: 'szojaszosz', a: '1,5 dl + 4 ek a tojáshoz' }, { k: 'fokhagyma', a: '1 fej' }, { k: 'gyomber', a: '5 cm' }, { k: 'ujhagyma', a: '1 csokor' }, { k: 'spenot', a: '20 dkg' },
      { k: 'nori', a: '6 lap' }, { k: 'cukor', a: '2 ek' }, { k: 'bor', a: '1 dl mirin vagy rizsbor' }, { k: 'zsir', a: '2 ek (csirke- vagy sertészsír)' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A csontokat hideg vízben feltéve felforralod, 10 percig főzöd, majd leöntöd, a csontokat és a fazekat alaposan megmosod (így nem lesz szürke a leves).',
      'A csontokat 4 liter friss vízzel, a félbevágott fokhagymával, a gyömbérrel és az újhagyma zöldjének felével erős lángon, fedő nélkül 8–10 órán át forralod, időnként vizet pótolva, amíg a lé tejfehér és krémes.',
      'A sertéshast feltekered, zsineggel átkötöd, és a szójaszósszal, a mirinnel, a cukorral és 3 dl vízzel fedő alatt 2 órát párolod, időnként megforgatva. A párolólé fele lesz a leves ízesítője (tare).',
      'A tojásokat 6 és fél percig főzöd, jeges vízbe teszed, meghámozod, és a hűtött párolólé másik felében legalább 4 órát pácolod.',
      'A levest leszűröd. Tálanként 3–4 ek tarét és fél ek zsírt teszel a tál aljára, és 4 dl forró levest mersz rá. A spenótot 30 másodpercig blansírozod, a tésztát a csomagolás szerint kifőzöd.',
      'A tésztát a levesbe teszed, a tetejére felszeletelt hast, félbevágott tojást, spenótot, karikázott újhagymát és a tál szélébe állítva 1–2 lap norit teszel.'
    ]
  },
  {
    id: 'jp_nigiri', name: 'Nigiri sushi és gunkanmaki (lazac, tonhal, fésűkagyló)', cuisine: 'japan', country: 'JP', rank: 24,
    meal: ['ebed', 'vacsora'], time: 90, servings: 4,
    desc: 'Kézzel formált, langyos ecetes rizsgombócok friss tonhal-, lazac- és fésűkagyló-szelettel, plusz nori szalaggal körbetekert „hajócskák” halikrával.',
    about: 'A nigiri az Edo-kori Tokió (Edomae) utcai étele volt: a halat az öbölből fogták, és pácolva, gyorsan, kézből ették. A toplistán négy változata is szerepel: a tonhalas maguro (#24), a fésűkagylós hotate (#47), a lazacos sake (#69) és a gunkanmaki (#76).',
    tip: 'Csak „sushi minőségű”, előzőleg mélyhűtött halat használj, és a rizst ne nyomkodd keményre: a jó nigiri a szájban esik szét.',
    ing: [{ k: 'rizs', a: '40 dkg sushirizs' }, { k: 'ecet', a: '6 ek rizsecet' }, { k: 'cukor', a: '2 ek' }, { k: 'so', a: '1 tk' }, { k: 'hal', a: '30 dkg sushi minőségű tonhal és lazac' },
      { k: 'tenger', a: '8 db nagy fésűkagyló (sushi minőség)', opt: true }, { k: 'nori', a: '2 lap' }, { k: 'szojaszosz', a: 'tálaláshoz' },
      { k: 'fuszerek', a: 'vasabi, savanyított gyömbér; lazackaviár a gunkanhoz' }],
    steps: [
      'A rizst addig mosod hideg vízben, amíg a víz tiszta lesz, 30 percig lecsöpögteted, majd 4,4 dl vízzel fedő alatt felforralod, kis lángon 12 percig főzöd, és lezárva 10 percig pihenteted.',
      'Az ecetet a cukorral és a sóval melegítve feloldod. A forró rizst széles tálba teszed, meglocsolod az ecetes lével, és fakanállal vágó mozdulatokkal, legyezve testhőmérsékletűre hűtöd. Nedves ruhával letakarod.',
      'A halat éles, nedves késsel, a rostokra kicsit ferdén, 5 mm vastag, kb. 3×7 cm-es szeletekre vágod. A fésűkagylót vízszintesen kettévágod.',
      'Ecetes vízbe mártott kézzel diónyi (kb. 20 g) rizsből hosszúkás gombócot formálsz, kevés vasabit kensz a halszelet aljára, ráteszed a rizsre, és két ujjal finoman rányomod.',
      'A gunkanmakihoz a norit 3 cm széles csíkokra vágod, egy rizsgombócot körbetekersz vele (a végét egy rizsszem ragasztja), és a tetejét halikrával vagy apróra vágott tonhallal töltöd.',
      'Azonnal tálalod szójaszósszal, vasabival és savanyított gyömbérrel. A nigirit hallal lefelé mártsd a szójába, ne a rizzsel.'
    ]
  },
  {
    id: 'gr_paidakia', name: 'Paidakia (citromos-oregánós grillezett bárányborda)', cuisine: 'gorog', country: 'GR', rank: 25,
    meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Vékony bárány-hátszínborda, faszénen vagy serpenyőben ropogósra sütve, citrommal, oregánóval és olívaolajjal, kézből enni.',
    about: 'A paidakia Görögország tavernáinak kedvence, különösen Árkádiában és Messzéniában, ahol egész utcák élnek a grillezett bárányból. A bordákat kilóra rendelik, és a csontot fogva, kézzel eszik.',
    tip: 'A sót csak közvetlenül sütés előtt szórd a húsra, a citromot pedig csak a kész bordára csavard: a pácban a citrom „megfőzi” és szürkévé teszi a húst.',
    ing: [{ k: 'barany', a: '1,2 kg bárányborda (hátszín), szeletekre vágva' }, { k: 'citrom', a: '2 db' }, { k: 'olaj', a: '6 ek olívaolaj' }, { k: 'fokhagyma', a: '2 gerezd' },
      { k: 'fuszerek', a: '2 tk szárított oregánó, 1 tk kakukkfű' }, { k: 'so', a: 'durva tengeri só' }, { k: 'bors', a: 'ízlés szerint' },
      { k: 'krumpli', a: '80 dkg (sült krumplinak)', opt: true }],
    steps: [
      'A bordákat papírtörlővel szárazra törlöd. Összekevered az olaj felét, a zúzott fokhagymát, az oregánót, a kakukkfüvet és a borsot, és bekened vele a húst. 30 percig szobahőmérsékleten pihenteted.',
      'A grillt vagy egy grillserpenyőt nagyon forróra hevíted.',
      'Közvetlenül sütés előtt a bordákat bőven megsózod.',
      'Oldalanként 2–3 percig sütöd, amíg a széle ropogós és barna, a belseje rózsaszín. A zsíros szélét a csontjára állítva is megpirítod.',
      'Tálra halmozod, meglocsolod a maradék olajjal és bő citromlével, megszórod még egy csipet oregánóval, és sült krumplival, citromcikkekkel tálalod.'
    ]
  },
  {
    id: 'tr_beyti', name: 'Beyti kebab (lavasba tekert kebab paradicsomszósszal és joghurttal)', cuisine: 'torok', country: 'TR', rank: 26,
    meal: ['ebed', 'vacsora'], time: 60, servings: 4,
    desc: 'Fűszeres darált bárány-marha kebab vékony lavasba tekerve, felszeletelve, forró paradicsomszósszal, joghurttal és barnított vajjal.',
    about: 'Az ételt Beyti Güler isztambuli vendéglős alkotta meg 1961-ben, és a neve azóta az egész országban a lepénybe tekert, felszeletelt kebabot jelenti. Az eredeti étteremben bárányfiléből, máshol darált húsból készül.',
    tip: 'A darált húst gyúrd legalább 5 percig, amíg ragacsos lesz: így a nyárson vagy a serpenyőben nem esik szét.',
    ing: [{ k: 'daralthus', a: '60 dkg bárány és marha keveréke' }, { k: 'tortilla', a: '4 nagy lavas vagy vékony tortilla' }, { k: 'hagyma', a: '1 kis fej' }, { k: 'fokhagyma', a: '3 gerezd' },
      { k: 'paprika', a: '1 piros kaliforniai' }, { k: 'paradicsomszosz', a: '3 dl passata + 1 ek paprikakrém' }, { k: 'joghurt', a: '3 dl sűrű (görög)' }, { k: 'vaj', a: '5 dkg' },
      { k: 'chilipaprika', a: '1 tk pul biber' }, { k: 'zoldfuszer', a: 'petrezselyem' }, { k: 'fuszerek', a: '1 tk őrölt kömény, 1 tk pirospaprika' }, { k: 'so', a: '1,5 tk' }, { k: 'bors', a: '1 tk' }],
    steps: [
      'A hagymát lereszeled és kinyomod a levét. A hagymát, 2 gerezd zúzott fokhagymát, a nagyon apróra vágott paprikát és petrezselymet, a köményt, a pirospaprikát, a sót és a borsot a húshoz adod, és 5 percig gyúrod.',
      'Nedves kézzel 4 hosszú, kolbász formájú kebabot formázol (nyársra is húzhatod), és 30 percre hűtőbe teszed.',
      'A kebabokat grillen vagy forró grillserpenyőben 10–12 perc alatt körbe megsütöd.',
      'A passatát a paprikakrémmel, egy csipet sóval 5 percig főzöd. A joghurtot kikevered a maradék zúzott fokhagymával.',
      'Mindegyik kebabot egy lavas szélére teszed, szorosan feltekered, és a varrattal lefelé serpenyőben 1–1 percig pirítod. Éles késsel 3 cm-es darabokra vágod.',
      'A darabokat tányérra állítod, meglocsolod a paradicsomszósszal, mellé teszed a joghurtot, és a pul biberrel barnára olvasztott vajat a tetejére csorgatod.'
    ]
  },
  {
    id: 'et_tibs', name: 'Tibs (etióp pirított marha rozmaringos fűszervajjal)', cuisine: 'afrikai', country: 'ET', rank: 27,
    meal: ['ebed', 'vacsora'], time: 35, servings: 4,
    desc: 'Erős lángon gyorsan pirított marhakockák hagymával, chilivel, rozmaringgal és fűszeres vajjal, injera lepénnyel vagy rizzsel.',
    about: 'Etiópiában a tibs ünnepi és vendégváró étel: a házigazda ezzel tiszteli meg a vendégeit. Számtalan változata van, a sima pirított hústól a cserépedényben sistergősen tálalt shekla tibsig; a jellegzetes íze a fűszerezett tisztított vajtól, a niter kibbehtől jön.',
    tip: 'Fűszervaj helyett olvaszd fel a vajat egy csipet kardamommal, fenugreekkel (görögszéna), köménnyel és fokhagymával, és szűrd le.',
    ing: [{ k: 'marha', a: '70 dkg bélszín vagy hátszín' }, { k: 'hagyma', a: '2 lila' }, { k: 'paprika', a: '1 hegyes zöld' }, { k: 'chilipaprika', a: '2 zöld chili' }, { k: 'paradicsom', a: '1 db' },
      { k: 'fokhagyma', a: '3 gerezd' }, { k: 'vaj', a: '5 dkg' }, { k: 'fuszerek', a: '2 ág rozmaring, ½ tk kardamom, ½ tk kömény, 1 tk berbere vagy pirospaprika' },
      { k: 'olaj', a: '2 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'kenyer', a: 'injera, lepény vagy rizs tálaláshoz' }],
    steps: [
      'A vajat kis lángon felolvasztod a kardamommal, a köménnyel és egy gerezd zúzott fokhagymával, 5 percig fűszerezed, majd leszűröd.',
      'A húst 2 cm-es kockákra vágod. A hagymát vastag félkarikákra, a paprikát csíkokra, a chilit hosszában, a paradicsomot cikkekre vágod.',
      'Egy nagy serpenyőt vagy wokot nagyon forróra hevítesz az olajjal, és a húst adagonként, 2 perc alatt körbe megpirítod. Kiszeded.',
      'Ugyanott a hagymát 3–4 percig pirítod, majd hozzáadod a paprikát, a chilit, a maradék fokhagymát és a rozmaringot.',
      'Visszateszed a húst, hozzáadod a fűszervajat, a berberét és a paradicsomot, sózod, és erős lángon 1–2 percig forgatod. A hús belül maradjon rózsaszín.',
      'Forrón, a serpenyőben, injerával vagy lepénnyel tálalod.'
    ]
  },
  {
    id: 'cl_cordero_palo', name: 'Cordero al palo (patagóniai lassan sült bárány)', cuisine: 'delamerikai', country: 'CL', rank: 28,
    meal: ['ebed', 'vacsora'], time: 300, servings: 8,
    desc: 'Sós, fokhagymás-ecetes salmuerával locsolt bárány, órákig, tűz mellett vagy alacsony hőfokon sütve, ropogós bőrrel, chimichurrival.',
    about: 'Patagónia birkapásztorainak ünnepi étele Chile és Argentína határán: a kiterített bárányt keresztalakú vasnyársra feszítik, és a tűz mellé állítva 4–5 órán át sütik. A titok a só, a türelem és a parázs távolsága.',
    tip: 'Otthon egy bárányláb vagy lapocka is szépen elkészül így: a lényeg az alacsony hő és a gyakori locsolás a sós-fokhagymás lével.',
    ing: [{ k: 'barany', a: '2,5 kg comb és lapocka, csontosan' }, { k: 'fokhagyma', a: '1 fej' }, { k: 'ecet', a: '1 dl' }, { k: 'so', a: '2 ek' }, { k: 'olaj', a: '4 ek' },
      { k: 'zoldfuszer', a: '1 csokor petrezselyem' }, { k: 'chilipaprika', a: '1 tk chilipehely' }, { k: 'fuszerek', a: '2 tk oregánó, 1 ág rozmaring' }, { k: 'krumpli', a: '1 kg', opt: true }],
    steps: [
      'A salmuerához 3 dl langyos vízben feloldod a sót, hozzáadod a zúzott fokhagyma felét és az ecet felét.',
      'A húst a salmuera felével bedörzsölöd, és szobahőmérsékleten 1 órát állni hagyod.',
      'Faszénnél: a húst a parázstól kb. 60 cm-re, ferdén állított nyárson vagy nagy rácson 4–5 órán át sütöd, félóránként locsolva és forgatva. Sütőben: rácson, alatta vizes tepsivel 150 fokon 3,5–4 órát, majd 220 fokon 20 percet sütöd, félóránként locsolva.',
      'Közben a chimichurrihez az apróra vágott petrezselymet összekevered a maradék fokhagymával, ecettel, az olajjal, az oregánóval, a chilivel és egy csipet sóval.',
      'Ha a hús szinte leesik a csontról és a bőre ropogós, 15 percig pihenteted, majd darabolod. Chimichurrival, sült krumplival és paradicsomsalátával tálalod.'
    ]
  },
  {
    id: 'id_soto_betawi', name: 'Soto Betawi (jakartai kókusztejes marhaleves)', cuisine: 'indonez', country: 'ID', acat: 'leves', rank: 29,
    meal: ['ebed', 'vacsora'], time: 150, servings: 4,
    desc: 'Krémes, fűszeres kókusztejes-tejes leves puha marhahússal, krumplival, paradicsommal, sült hagymával és lime-mal.',
    about: 'A betawik Jakarta őslakosai, és ez a leves a város jelképe. A többi indonéz sotótól a gazdag, kókusztejes és tejes alap különbözteti meg; a jakartai utcai árusok fémfazekakból merik, rizzsel és krupukkal.',
    tip: 'A kókusztejet már ne forrald erősen, csak gyöngyöztesd, különben kicsapódik, és a leves szemcsés lesz.',
    ing: [{ k: 'marha', a: '60 dkg szegy vagy lábszár' }, { k: 'kokusztej', a: '4 dl' }, { k: 'tej', a: '2 dl' }, { k: 'hagyma', a: '6 mogyoróhagyma vagy 2 kis fej' }, { k: 'fokhagyma', a: '4 gerezd' },
      { k: 'gyomber', a: '3 cm (lehetőleg galangal is)' }, { k: 'krumpli', a: '2 db' }, { k: 'paradicsom', a: '2 db' }, { k: 'citrom', a: '2 lime' }, { k: 'ujhagyma', a: '2 szál' },
      { k: 'olaj', a: '4 ek' }, { k: 'fuszerek', a: '1 tk kurkuma, 1 tk őrölt koriander, ½ tk kömény, 3 kaffir lime levél, 1 citromfű, 1 babérlevél' }, { k: 'so', a: 'ízlés szerint' }, { k: 'rizs', a: 'tálaláshoz' }],
    steps: [
      'A húst 2 liter vízben felforralod, a habot leszeded, és kis lángon 1,5 órán át puhára főzöd. Kiveszed, falatnyi darabokra vágod, a levét megtartod.',
      'A hagyma felét, a fokhagymát, a gyömbért, a kurkumát, a koriandert és a köményt pasztává turmixolod. 2 ek olajon 5 percig illatosra pirítod a megtört citromfűvel, a lime levelekkel és a babérlevéllel.',
      'A fűszerpasztát a húslébe kevered, visszateszed a húst, és 10 percig főzöd.',
      'Hozzáadod a kókusztejet és a tejet, sózod, és kis lángon, épp gyöngyözve 10 percig melegíted.',
      'Közben a krumplit vékony szeletekre vágva olajban megsütöd, a maradék hagymát vékonyra szeletelve ropogósra pirítod.',
      'Tálanként húst, sült krumplit, paradicsomcikket teszel, rámered a levest, és sült hagymával, újhagymával, lime-mal, rizzsel tálalod.'
    ]
  },
  {
    id: 'th_panang', name: 'Phanaeng curry (sűrű, mogyorós thai vörös curry marhával)', cuisine: 'thai', country: 'TH', rank: 30,
    meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Sűrű, krémes, enyhén édes kókuszos curry földimogyoróval, vékony marhaszeletekkel és vékonyra vágott kaffir lime levéllel.',
    about: 'A phanaeng a thai curryk közül a legsűrűbb és legkevésbé leveses: a kókuszkrémet addig főzik, amíg kiválik belőle az olaj, és abban pirítják a curry pasztát. A neve valószínűleg a régi thai „keresztbe tett lábú” csirke sütésmódjára utal.',
    tip: 'A kókusztej sűrű tetejét főzd elő külön, amíg a zsírja kiválik és sercegni kezd: ebben pirítsd a pasztát, ettől lesz igazi a curry illata.',
    ing: [{ k: 'marha', a: '50 dkg hátszín vagy bélszín' }, { k: 'kokusztej', a: '2 doboz (8 dl)' }, { k: 'paradicsomszosz', a: '3 ek vörös vagy phanaeng curry paszta' },
      { k: 'mogyorovaj', a: '1 ek (vagy 2 ek darált pirított földimogyoró)' }, { k: 'halszosz', a: '2 ek' }, { k: 'cukor', a: '1 ek pálmacukor vagy barna' }, { k: 'chilipaprika', a: '1 piros', opt: true },
      { k: 'zoldfuszer', a: 'thai bazsalikom' }, { k: 'fuszerek', a: '5 kaffir lime levél' }, { k: 'rizs', a: '30 dkg jázmin' }],
    steps: [
      'A húst a rostokra keresztben nagyon vékony, falatnyi szeletekre vágod.',
      'A kókusztejes dobozok tetejéről lekanalazod a sűrű krémet, és egy wokban közepes lángon 5–6 percig főzöd, amíg a zsírja kiválik.',
      'Hozzáadod a curry pasztát és a mogyoróvajat, és 2 percig kevergetve pirítod, amíg illatos.',
      'Beleteszed a húst, átforgatod, majd hozzáöntöd a maradék kókusztejet. A halszósszal és a cukorral ízesíted, és 5 percig főzöd, amíg sűrű, krémes lesz.',
      'A lime leveleket a középső erüktől megfosztva hajszálvékonyra vágod, a felét belekevered.',
      'Jázminrizzsel tálalod, a tetején a maradék lime levéllel, bazsalikommal és vékony chilicsíkokkal.'
    ]
  },
  {
    id: 'th_khao_soi', name: 'Khao soi (csiangmaji curry tésztaleves ropogós tésztával)', cuisine: 'thai', country: 'TH', acat: 'leves', rank: 31,
    meal: ['ebed', 'vacsora'], time: 60, servings: 4,
    desc: 'Selymes, kókusztejes sárga curryleves csirkecombbal és tojásos tésztával, a tetején ropogósra sütött tésztafészekkel, savanyú mustárlevéllel és lime-mal.',
    about: 'Észak-Thaiföld, Csiang Maj jellegzetes étele, amely a burmai és jünnani muszlim kereskedők útján került ide. A krémes, curryfűszeres leves és a kétféle (főtt és ropogós) tészta a déli thai ételektől egészen eltérő.',
    tip: 'A ropogós tésztát az utolsó pillanatban süsd ki, és csak tálaláskor tedd a leves tetejére, hogy ne ázzon el.',
    ing: [{ k: 'csirkecomb', a: '8 db felsőcomb, csontosan' }, { k: 'kokusztej', a: '2 doboz (8 dl)' }, { k: 'teszta', a: '40 dkg tojásos tészta (lehet széles)' },
      { k: 'paradicsomszosz', a: '3 ek vörös curry paszta' }, { k: 'hagyma', a: '3 mogyoróhagyma' }, { k: 'leveskocka', a: '5 dl csirkealaplé' }, { k: 'halszosz', a: '2 ek' },
      { k: 'szojaszosz', a: '1 ek' }, { k: 'cukor', a: '1 ek' }, { k: 'citrom', a: '2 lime' }, { k: 'kaposzta', a: 'savanyú mustárlevél vagy savanyú káposzta', opt: true },
      { k: 'olaj', a: 'bő olaj a sütéshez' }, { k: 'fuszerek', a: '2 tk curry por, 1 tk kurkuma, ½ tk kardamom' }, { k: 'zoldfuszer', a: 'koriander' }],
    steps: [
      'A curry pasztát egy lábasban a kókusztej sűrű tetején 3–4 percig pirítod, hozzáadod a curry port, a kurkumát és a kardamomot, és még 1 percig kevered.',
      'Hozzáadod a csirkecombokat, átforgatod, majd felöntöd a maradék kókusztejjel és az alaplével. A halszósszal, a szójával és a cukorral ízesíted, és kis lángon 35–40 percig főzöd, amíg a hús puha.',
      'A tészta egynegyedét bő, forró olajban fél perc alatt ropogósra sütöd, papírtörlőn lecsöpögteted.',
      'A maradék tésztát a csomagolás szerint kifőzöd, és tálakba osztod.',
      'A tálakba teszel egy-egy csirkecombot, rámered a forró levest, és a tetejére egy fészek ropogós tésztát teszel.',
      'Mellé apróra vágott mogyoróhagymát, savanyú mustárlevelet (vagy savanyú káposztát), lime cikkeket, chiliolajat és koriandert adsz, ezekkel mindenki maga ízesít.'
    ]
  },
  // ================= 32–46 =================
  {
    id: 'fr_chateaubriand', name: 'Châteaubriand béarnaise mártással', cuisine: 'francia', country: 'FR', rank: 32,
    meal: ['ebed', 'vacsora'], time: 60, servings: 2,
    desc: 'A bélszín vastag közepe egyben sütve, rózsaszínre, tárkonyos-vajas béarnaise mártással és vékony sült burgonyával.',
    about: 'A fogást Chateaubriand vicomte, a 19. század eleji író és diplomata szakácsa nevezte el gazdájáról. A bélszín legvastagabb, középső darabja két személyre: egyben sütik, és az asztalnál szeletelik fel.',
    tip: 'A béarnaise-t vízgőz fölött, nagyon lassan, kis darab vajakkal kösd fel: ha a tojás túl meleg lesz, kicsapódik. Ha mégis, egy kanál hideg vízzel és erős keveréssel még megmenthető.',
    ing: [{ k: 'marha', a: '50 dkg bélszín (a vastag közepe)' }, { k: 'vaj', a: '17 dkg (15 a mártáshoz)' }, { k: 'tojas', a: '2 sárgája' }, { k: 'hagyma', a: '1 mogyoróhagyma' },
      { k: 'ecet', a: '3 ek fehérborecet' }, { k: 'bor', a: '3 ek fehérbor' }, { k: 'zoldfuszer', a: 'friss tárkony és petrezselyem' }, { k: 'krumpli', a: '50 dkg' },
      { k: 'olaj', a: 'sütéshez' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A húst sütés előtt 1 órával kiveszed a hűtőből, zsinórral átkötöd, hogy szép henger maradjon. A sütőt 200 fokra melegíted.',
      'A mártás alapjához a finomra vágott mogyoróhagymát az ecettel, a borral és a tárkonyszárakkal a felére forralod, majd leszűröd és hűlni hagyod.',
      'A húst sózod, borsozod, és egy sütőbe tehető serpenyőben olajon és 2 dkg vajon minden oldalán 2–2 percig barnára sütöd. Sütőbe teszed 12–15 percre, amíg a belseje 52 fokos. 10 percig fóliával lazán letakarva pihenteted.',
      'Közben a krumplit hasábokra vágod, és olajban megsütöd.',
      'A mártáshoz a sárgákat a hűtött alaplével egy tálban, gőz fölött habosra vered, majd kis darabonként hozzáadod a 15 dkg puha vajat, folyamatos keverés mellett, amíg sűrű, fényes lesz. Sózod, belekevered az apróra vágott tárkonyt és petrezselymet.',
      'A húst ujjnyi szeletekre vágod, és a mártással és a krumplival azonnal tálalod.'
    ]
  },
  {
    id: 'tr_cokertme', name: 'Çökertme kebabı (borjúcsíkok gyufaszál-krumplin, fokhagymás joghurttal)', cuisine: 'torok', country: 'TR', rank: 33,
    meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Vékony, ropogósra sült gyufaszál-krumpli, rajta fokhagymás joghurt és pirított borjú- vagy marhacsíkok, paradicsomos-vajas öntettel.',
    about: 'Az égei-tengeri Bodrum vidékének étele, amit a hagyomány szerint egy helyi gazdag család szakácsa talált ki. Melegen-hidegen, ropogósan-krémesen: a forró hús és a hűvös joghurt kontrasztja a lényege.',
    tip: 'A krumplit nagyon vékonyra vágd, és két lépésben süsd (előbb közepes, majd forró olajban), így a joghurt alatt is ropogós marad.',
    ing: [{ k: 'marha', a: '50 dkg borjú- vagy marhabélszín/hátszín' }, { k: 'krumpli', a: '60 dkg' }, { k: 'joghurt', a: '4 dl sűrű' }, { k: 'fokhagyma', a: '3 gerezd' },
      { k: 'hagyma', a: '1 fej' }, { k: 'paprika', a: '2 hegyes zöld' }, { k: 'paradicsom', a: '2 db' }, { k: 'paradicsomszosz', a: '1 ek sűrített' }, { k: 'vaj', a: '3 dkg' },
      { k: 'olaj', a: 'bő olaj + 2 ek' }, { k: 'chilipaprika', a: '1 tk pul biber' }, { k: 'fuszerek', a: '½ tk kakukkfű, ½ tk kömény' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A húst vékony csíkokra vágod, és a lereszelt hagyma levével, kakukkfűvel, köménnyel, borssal 30 percig pácolod.',
      'A krumplit gyufaszál vékonyra vágod, hideg vízben átmosod, és alaposan szárazra törlöd. Bő olajban 150 fokon 4 percig, majd kiszedve és 180 fokra hevítve még 2–3 percig aranybarnára, ropogósra sütöd. Megsózod.',
      'A joghurtot összekevered a zúzott fokhagymával és egy csipet sóval.',
      'A húst 2 ek forró olajon erős lángon 3–4 perc alatt megpirítod, hozzáadod a felcsíkozott paprikát, a kockázott paradicsomot és a sűrített paradicsomot, sózod, és 5 percig főzöd.',
      'Egy tál aljára halmozod a krumplit, ráöntöd a fokhagymás joghurtot, a tetejére teszed a húst.',
      'A vajat a pul biberrel felolvasztod, és a tetejére csorgatod. Azonnal tálalod.'
    ]
  },
  {
    id: 'br_costela', name: 'Costela (brazil lassan sült marhaoldalas)', cuisine: 'brazil', country: 'BR', rank: 34,
    meal: ['ebed', 'vacsora'], time: 420, servings: 6,
    desc: 'Csak sóval bedörzsölt, vastag marhaoldalas, órákig, nagyon lassan sütve, amíg a hús leomlik a csontról. Farofával és vinagrete-tel.',
    about: 'A dél-brazil gaúchók, a pampák marhapásztorainak churrasco-hagyományából való. Az egész oldalast tűz mellé állítva, sóval, akár 8–12 órán át sütik. A churrascariákban a picanha mellett ez a legkeresettebb hús.',
    tip: 'Durva sót használj, és sütés előtt ne vágd szét az oldalast: egyben sokkal szaftosabb marad.',
    ing: [{ k: 'marha', a: '2,5 kg marhaoldalas (egyben, csontosan)' }, { k: 'so', a: '2 ek durva' }, { k: 'fokhagyma', a: '4 gerezd', opt: true },
      { k: 'paradicsom', a: '3 db (vinagrete)' }, { k: 'hagyma', a: '1 fej (vinagrete)' }, { k: 'paprika', a: '1 zöld (vinagrete)' }, { k: 'ecet', a: '3 ek' }, { k: 'olaj', a: '4 ek' },
      { k: 'kukoricadara', a: '15 dkg manióka- vagy kukoricaliszt (farofa)' }, { k: 'vaj', a: '4 dkg' }, { k: 'szalonna', a: '8 dkg' }, { k: 'zoldfuszer', a: 'petrezselyem' }],
    steps: [
      'Az oldalast papírtörlővel szárazra törlöd, minden oldalán bedörzsölöd a durva sóval (és a zúzott fokhagymával), és 1 órát állni hagyod.',
      'Kettős alufóliába vagy sütőpapírba csomagolod, és 140 fokos sütőben (vagy füstölőben, lefedett grillen) 5–6 órán át sütöd.',
      'Kicsomagolod, a sütőt 220 fokra kapcsolod, és a húst még 20–30 percig sütöd, amíg kívül barna, ropogós kérget kap.',
      'A vinagrete-hez a paradicsomot, a hagymát és a paprikát apró kockákra vágod, összekevered az ecettel, az olajjal, sóval és petrezselyemmel.',
      'A farofához a szalonnát apró kockákra vágva kisütöd, hozzáadod a vajat, majd a lisztet, és kevergetve 4–5 percig aranyszínűre pirítod.',
      'Az oldalast a csontok között szétvágod, és farofával, vinagrete-tel, rizzsel tálalod.'
    ]
  },
  {
    id: 'es_arroz_bogavante', name: 'Arroz con bogavante (szaftos homáros rizs)', cuisine: 'spanyol', country: 'ES', rank: 35,
    meal: ['ebed', 'vacsora'], time: 70, servings: 4,
    desc: 'Szaftos, kanállal ehető spanyol rizs homárral, paradicsomos-paprikás sofritóban és erős halalaplében főzve.',
    about: 'Az „arroz meloso” és „arroz caldoso” a spanyol tengerpart kedvencei: a paellánál levesebb, krémesebb rizsek. A homáros változat Asztúriától Alicantéig ünnepi vasárnapi ebéd, amit egyenesen a lábasból kanalaznak.',
    tip: 'A homár fejét és páncélját ne dobd ki: a sofritóban megpirítva adják a rizs mély, édes, tengeri ízét. Homár helyett nagy királyrákkal is kiváló.',
    ing: [{ k: 'tenger', a: '1–2 homár (kb. 1 kg, lehet fagyasztott) vagy 8 nagy királyrák' }, { k: 'rizs', a: '32 dkg kerek szemű (bomba vagy rizottórizs)' }, { k: 'hagyma', a: '1 fej' },
      { k: 'paprika', a: '1 piros' }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'paradicsom', a: '2 db érett (reszelve)' }, { k: 'leveskocka', a: '1,5 l hal- vagy rákalaplé' },
      { k: 'bor', a: '1 dl fehérbor vagy brandy' }, { k: 'olaj', a: '1 dl olívaolaj' }, { k: 'fuszerek', a: 'csipet sáfrány, 1 tk füstölt pirospaprika' }, { k: 'zoldfuszer', a: 'petrezselyem' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A homárt hosszában kettévágod, a fejét levágod, az ollóit megtöröd. A testet nagyobb darabokra vágod. Az alaplevet felforrósítod, beleteszed a sáfrányt.',
      'Egy széles, lapos lábasban az olajon erős lángon 2–3 percig pirítod a homár darabjait, majd kiszeded. A fejeket a lábasban hagyod, és fakanállal kinyomkodod belőlük a levet.',
      'Ugyanabban az olajban a finomra vágott hagymát és paprikát 10 percig puhára párolod, hozzáadod a fokhagymát, majd a reszelt paradicsomot és a pirospaprikát, és sűrűre főzöd (10 perc).',
      'Felöntöd a borral, elforralod, majd hozzáadod a rizst, és 1 percig átforgatod. Ráöntöd az alaplé kétharmadát, sózod.',
      'Közepes lángon 12 percig főzöd, időnként megrázva a lábast, és ha kell, alaplét pótolsz: a rizs maradjon szaftos.',
      'Visszateszed a homárt, még 5–6 percig főzöd, amíg a rizs épp puha. Levéve 3 percig pihenteted, petrezselyemmel megszórva, a lábasban tálalod.'
    ]
  },
  {
    id: 'it_tagliata', name: 'Tagliata di manzo rukkolával és parmezánnal', cuisine: 'olasz', country: 'IT', rank: 36,
    meal: ['ebed', 'vacsora'], time: 30, servings: 2,
    desc: 'Egyben sütött, pihentetett, majd vastagon felszeletelt rózsaszín marhaszelet rukkolán, parmezánforgáccsal és balzsamecettel.',
    about: 'A neve „felvágott”-at jelent: a steaket nem egészben, hanem szeletelve, salátaágyon tálalják. Toszkánából indult a nagy T-bone olcsóbb, könnyebb testvéreként, ma egész Olaszország éttermeinek kedvence.',
    tip: 'Vágás előtt legalább 5 percig pihentesd a húst: ha rögtön szeleteled, a leve a deszkára folyik, nem a húsban marad.',
    ing: [{ k: 'marha', a: '50 dkg rostélyos vagy hátszín (3 cm vastag)' }, { k: 'salata', a: '10 dkg rukkola' }, { k: 'sajt', a: '4 dkg parmezán' }, { k: 'paradicsom', a: '10 koktélparadicsom', opt: true },
      { k: 'ecet', a: '1 ek balzsamecet' }, { k: 'olaj', a: '4 ek extra szűz olívaolaj' }, { k: 'fuszerek', a: '1 ág rozmaring' }, { k: 'fokhagyma', a: '1 gerezd' }, { k: 'so', a: 'durva tengeri só' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A húst 30 perccel sütés előtt kiveszed a hűtőből, és szárazra törlöd.',
      'Egy grillserpenyőt vagy öntöttvas serpenyőt nagyon forróra hevítesz, a húst 1 ek olajjal bekened, és oldalanként 3–4 percig sütöd. Az utolsó percben a serpenyőbe teszed a rozmaringot és a megnyomott fokhagymát, és rákanalazod a zsiradékot a húsra.',
      'Deszkára teszed, és 5–8 percig pihenteted.',
      'Közben a rukkolát és a félbevágott paradicsomot tálra teszed, meglocsolod 2 ek olajjal.',
      'A húst a rostokra keresztben 1 cm vastag, ferde szeletekre vágod, és a salátára fekteted.',
      'Durva sóval, borssal megszórod, a tetejére parmezánt gyalulsz, és a balzsamecettel meg a maradék olajjal meglocsolod.'
    ]
  },
  {
    id: 'tr_hunkar_begendi', name: 'Hünkar beğendi (báránypörkölt füstös padlizsánkrémen)', cuisine: 'torok', country: 'TR', rank: 38,
    meal: ['ebed', 'vacsora'], time: 120, servings: 4,
    desc: 'Puha, paradicsomos báránypörkölt krémes, sajtos, lángon sütött padlizsánpüré ágyon. Az oszmán palotakonyha klasszikusa.',
    about: 'A név jelentése „a szultánnak tetszett”. A legenda szerint Eugénia francia császárné isztambuli látogatására készült, aki annyira megszerette, hogy a receptet is elkérte. A padlizsánkrém (beğendi) besamelhez hasonló, csak a füstös padlizsán ad neki különleges ízt.',
    tip: 'A padlizsánt közvetlenül gázlángon vagy grillen süsd, amíg a héja teljesen megszenesedik: ettől lesz füstös a krém. Sütőben is jó, de kevésbé karakteres.',
    ing: [{ k: 'barany', a: '70 dkg lapocka vagy comb (vagy borjú)' }, { k: 'padlizsan', a: '4 db (kb. 1,2 kg)' }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '2 gerezd' },
      { k: 'paradicsom', a: '2 db' }, { k: 'paprika', a: '2 hegyes zöld' }, { k: 'paradicsomszosz', a: '1 ek sűrített' }, { k: 'vaj', a: '6 dkg' }, { k: 'liszt', a: '3 ek' },
      { k: 'tej', a: '4 dl' }, { k: 'sajt', a: '8 dkg reszelt kasseri vagy trappista' }, { k: 'citrom', a: '½ db' }, { k: 'olaj', a: '2 ek' }, { k: 'fuszerek', a: '½ tk kakukkfű, szerecsendió' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A húst 3 cm-es kockákra vágod. Egy lábasban az olajon és 2 dkg vajon körben megpirítod, hozzáadod az apróra vágott hagymát, és puhára párolod.',
      'Hozzáadod a fokhagymát, a sűrített paradicsomot, a kockázott paradicsomot és a paprikát, sózod, borsozod, megszórod kakukkfűvel, felöntöd 4 dl forró vízzel, és fedő alatt 1–1,5 órán át puhára párolod. A végére sűrű szaftja legyen.',
      'A padlizsánokat villával megszurkálod, és gázlángon, grillen vagy 230 fokos sütőben forgatva addig sütöd, amíg a héjuk megszenesedik, a belsejük teljesen puha (15–40 perc).',
      'Kicsit hűlni hagyod, lehúzod a héjukat, a húsukat citromos vízbe teszed, majd kinyomkodod és apróra vágod.',
      'A maradék vajon megpirítod a lisztet, hozzáadod a padlizsánt, 2 percig keverve pirítod, majd apránként hozzáöntöd a meleg tejet, és sűrű, krémes püré lesz belőle. Belekevered a sajtot, sózod, szerecsendiót reszelsz rá.',
      'A tányérra krémet kanalazol, a közepébe mélyedést formálsz, és beleteszed a pörköltet a szaftjával.'
    ]
  },
  {
    id: 'pe_bistec_pobre', name: 'Bistec a lo pobre (marhaszelet sült banánnal, tükörtojással és krumplival)', cuisine: 'perui', country: 'PE', rank: 39,
    meal: ['ebed', 'vacsora'], time: 40, servings: 2,
    desc: 'Hatalmas tányér: vékony marhaszelet, tükörtojás, sült főzőbanán, hasábburgonya és fehér rizs. A „szegény ember” étele, ami egyáltalán nem szerény.',
    about: 'A név ironikus: a „szegény módra” készült steak valójában a legbőségesebb tányér Peruban és Chilében. A limai kifőzdék klasszikusa, a sós és édes íz (a sült banán) találkozása miatt különleges.',
    tip: 'Főzőbanán helyett egy nem túl érett, kemény sima banán is jó, csak rövidebb ideig süsd.',
    ing: [{ k: 'marha', a: '2 vékony szelet hátszín vagy felsál (kb. 40 dkg)' }, { k: 'tojas', a: '2 db' }, { k: 'banan', a: '1 főzőbanán vagy 2 nem túl érett banán' }, { k: 'krumpli', a: '50 dkg' },
      { k: 'rizs', a: '15 dkg' }, { k: 'hagyma', a: '1 lila (salátának)' }, { k: 'citrom', a: '1 lime' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'ecet', a: '1 ek' },
      { k: 'olaj', a: 'sütéshez' }, { k: 'fuszerek', a: '½ tk őrölt kömény' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A húst a zúzott fokhagymával, az ecettel, a köménnyel, sóval, borssal bedörzsölöd, és 15 percig pácolod.',
      'A rizst sós vízben megfőzöd. A krumplit hasábokra vágod, és olajban aranybarnára sütöd.',
      'A hagymát vékony félkarikákra vágod, a lime levével és egy csipet sóval összekevered (salsa criolla).',
      'A banánt hosszában szeletekre vágod, és kevés olajon mindkét oldalán karamellizáltra sütöd.',
      'Egy nagyon forró serpenyőben a húst oldalanként 1–2 percig sütöd. Ugyanott két tükörtojást sütsz folyós sárgájával.',
      'A tányérra rizst, krumplit, sült banánt és húst teszel, a hús tetejére a tükörtojást, és mellé a hagymasalátát.'
    ]
  },
  {
    id: 'ph_inasal', name: 'Inasal na manok (citromfüves-lime-os grillcsirke annatto vajjal)', cuisine: 'azsiai', country: 'PH', rank: 40,
    meal: ['ebed', 'vacsora'], time: 60, servings: 4,
    desc: 'Citromfüves, gyömbéres, ecetes pácban érlelt csirke, grillen sütve és narancsszínű annatto-olajjal kenegetve, fokhagymás rizzsel.',
    about: 'A Fülöp-szigeteki Negros sziget, Bacolod városának grillcsirkéje. Az utcai árusok bambusznyárson sütik, és a sült csirkét jellegzetes, ecetes-szójás-chilis mártogatóval és bőséges rizzsel kínálják.',
    tip: 'Annatto (achiote) mag helyett egy kanál édes pirospaprikát és egy csipet kurkumát pirított olajba keverve is megkapod a jellegzetes narancsos színt.',
    ing: [{ k: 'csirkecomb', a: '1,2 kg (comb és felsőcomb)' }, { k: 'ecet', a: '1 dl (lehetőleg kókusz- vagy almaecet)' }, { k: 'citrom', a: '3 lime (vagy kalamansi)' },
      { k: 'fokhagyma', a: '1 fej' }, { k: 'gyomber', a: '5 cm' }, { k: 'cukor', a: '2 ek barna' }, { k: 'vaj', a: '4 dkg' }, { k: 'olaj', a: '4 ek' }, { k: 'rizs', a: '30 dkg' },
      { k: 'szojaszosz', a: '3 ek (a mártogatóhoz)' }, { k: 'chilipaprika', a: '2 madárszem chili' },
      { k: 'fuszerek', a: '2 szál citromfű, 1 ek annatto mag (vagy 1 ek pirospaprika + csipet kurkuma)' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A citromfű alsó részét, a fokhagyma felét és a gyömbért finomra aprítod, és összekevered az ecet kétharmadával, a lime-ok levével, a cukorral, 2 tk sóval és borssal.',
      'A csirkét több helyen bevagdosod, beleforgatod a pácba, és legalább 3 órára, inkább egy éjszakára hűtőbe teszed.',
      'Az annatto magot az olajban kis lángon 3 percig melegíted, amíg az olaj narancsvörös lesz, majd leszűröd, és összekevered az olvasztott vajjal és egy kanál páccal.',
      'A csirkét grillen vagy 220 fokos sütőben (rácson) 35–40 percig sütöd, forgatva és közben többször megkenve az annatto vajjal, amíg a bőre pirosra pirul.',
      'A rizst megfőzöd, majd a maradék zúzott fokhagymát kevés olajon aranybarnára pirítod, és a rizsbe forgatod.',
      'A mártogatóhoz a maradék ecetet összekevered a szójaszósszal és a felvágott chilivel. A csirkét fokhagymás rizzsel és mártogatóval tálalod.'
    ]
  },
  {
    id: 'id_sate_padang', name: 'Sate Padang (marhanyárs sűrű, fűszeres sárga mártással)', cuisine: 'indonez', country: 'ID', rank: 42,
    meal: ['ebed', 'vacsora'], time: 120, servings: 4,
    desc: 'Fűszeres lében előfőzött, majd grillezett marhanyársak, sűrű, kurkumás-gyömbéres, rizslisztes mártással leöntve, préselt rizzsel.',
    about: 'Nyugat-Szumátra, a minangkabau nép konyhájából való, ahonnan a rendang is. A többi indonéz satétól eltérően itt a hús előbb fűszeres alaplében puhára fő, és a nyársakat nem mogyorós, hanem sárga, curryszerű, rizsliszttel sűrített mártással eszik.',
    tip: 'A mártás sűrítéséhez a rizslisztet hideg vízben keverd el, és csak lassan, folyamatos keverés mellett öntsd a forró lébe.',
    ing: [{ k: 'marha', a: '70 dkg nyelv vagy szegy (vagy lábszár)' }, { k: 'liszt', a: '5 ek rizsliszt' }, { k: 'hagyma', a: '6 mogyoróhagyma' }, { k: 'fokhagyma', a: '5 gerezd' },
      { k: 'gyomber', a: '4 cm (+ 3 cm galangal, ha van)' }, { k: 'chilipaprika', a: '4 piros chili' }, { k: 'olaj', a: '3 ek' }, { k: 'rizs', a: '30 dkg (préselt rizs vagy sima)' },
      { k: 'fuszerek', a: '1 ek kurkuma, 1 tk őrölt koriander, ½ tk kömény, 3 kaffir lime levél, 1 citromfű, 1 babérlevél' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A hagymát, a fokhagymát, a gyömbért, a chilit, a kurkumát, a koriandert és a köményt pépesre turmixolod.',
      'A paszta felét 1,5 liter vízbe kevered a lime levelekkel, a citromfűvel és a babérlevéllel, hozzáadod a húst, sózod, és 1,5 órán át puhára főzöd.',
      'A húst kiveszed, 2 cm-es, vékony falatokra vágod, és fa nyársakra tűzöd. A főzőlevet megtartod.',
      'A maradék pasztát az olajon 3 percig pirítod, felöntöd 1 liter főzőlével, és felforralod. A rizslisztet 2 dl hideg vízzel csomómentesre kevered, és folyamatos keverés mellett a lébe öntöd. 5 percig főzöd, amíg sűrű, fényes mártás lesz. Sózod.',
      'A nyársakat forró grillen vagy grillserpenyőben oldalanként 2 percig pirítod.',
      'A nyársakat préselt rizskockákra vagy rizsre teszed, és bőven leöntöd a forró sárga mártással. Sült hagymával tálalod.'
    ]
  },
  {
    id: 'ar_asado', name: 'Asado (argentin vegyes grill chimichurrival)', cuisine: 'delamerikai', country: 'AR', rank: 43,
    meal: ['ebed', 'vacsora'], time: 180, servings: 6,
    desc: 'Lassan, parázs fölött sült marhaoldalas, kolbász, csirke és hátszín, csak sóval, friss chimichurrival és paradicsomsalátával.',
    about: 'Az asado Argentínában több egy ételnél: vasárnapi szertartás a családdal és barátokkal, ahol az asador, a grillmester órákon át gondozza a parazsat. A sorrend is kötött: először a kolbász és a belsőségek, aztán a nagy húsok.',
    tip: 'Ne lángon süss: az asadóhoz izzó, hamuval fedett parazsat kell a rács alá húzni, és a hús csak lassan, közepes hőn sülhet.',
    ing: [{ k: 'marha', a: '1,5 kg marhaoldalas (asado de tira) + 60 dkg hátszín' }, { k: 'kolbasz', a: '6 db friss, nyers kolbász (chorizo)' }, { k: 'csirkecomb', a: '6 db', opt: true },
      { k: 'so', a: 'durva só (sal parrillera)' }, { k: 'zoldfuszer', a: '1 nagy csokor petrezselyem' }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'ecet', a: '4 ek borecet' },
      { k: 'olaj', a: '1,5 dl' }, { k: 'chilipaprika', a: '1 tk chilipehely' }, { k: 'fuszerek', a: '2 tk oregánó' }, { k: 'paradicsom', a: '4 db' }, { k: 'hagyma', a: '1 lila' }, { k: 'kenyer', a: 'tálaláshoz' }],
    steps: [
      'A chimichurrihez a nagyon apróra vágott petrezselymet, a zúzott fokhagymát, az oregánót és a chilit összekevered az ecettel, az olajjal és sóval. Legalább 1 órát állni hagyod.',
      'Faszénből vagy fából bő parazsat készítesz, és a rács alá húzva egyenletes, közepes hőt alakítasz ki (a tenyered 5–6 másodpercig bírja a rács fölött).',
      'Az oldalast csontos oldalával lefelé a rácsra teszed, durva sóval megszórod, és 1–1,5 órán át lassan sütöd, majd megfordítod, és még 30–40 percig sütöd.',
      'A kolbászokat és a csirkét az oldalas mellé teszed, és forgatva 30–40 perc alatt átsütöd. A kolbász kerül elsőként az asztalra, kenyérben (choripán).',
      'A végén a hátszínt sózod, és a melegebb részen oldalanként 4–5 percig sütöd.',
      'A paradicsomot cikkekre, a hagymát karikákra vágod, sóval, olajjal salátává kevered. A húsokat felszeletelve chimichurrival és salátával tálalod.'
    ]
  },
  {
    id: 'pe_jalea', name: 'Jalea (perui ropogósra sült tenger gyümölcsei hagymasalátával)', cuisine: 'perui', country: 'PE', rank: 45,
    meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Lisztbe forgatott, aranybarnára sült hal, garnéla és tintahal hatalmas tálon, lime-os lilahagyma-salátával és sült manióka- vagy krumplihasábokkal.',
    about: 'Peru tengerparti cevicheriáinak „közös tál” étele, amit gyakran a ceviche mellé rendelnek. A ropogós sült tenger gyümölcsei és a savanykás, friss salsa criolla együtt adja a lényegét.',
    tip: 'A halat és a tenger gyümölcseit nagyon szárazra töröld, és kis adagokban süsd forró olajban: így nem szívják meg magukat, és ropogósak maradnak.',
    ing: [{ k: 'hal', a: '40 dkg fehér húsú halfilé' }, { k: 'garnela', a: '25 dkg' }, { k: 'tenger', a: '30 dkg tintahal és kagyló' }, { k: 'liszt', a: '10 dkg' },
      { k: 'tojas', a: '1 db' }, { k: 'krumpli', a: '50 dkg (vagy manióka)' }, { k: 'hagyma', a: '2 lila' }, { k: 'citrom', a: '4 lime' }, { k: 'chilipaprika', a: '1 sárga vagy piros chili' },
      { k: 'zoldfuszer', a: 'koriander' }, { k: 'olaj', a: 'bő olaj a sütéshez' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A hagymát vékony félkarikákra vágod, 10 percre jeges vízbe teszed, majd lecsöpögteted, és összekevered a 2 lime levével, a vékonyra vágott chilivel, sóval és korianderrel.',
      'A krumplit (maniókát) hasábokra vágod, és olajban aranybarnára sütöd, sózod.',
      'A halat nagy kockákra, a tintahalat karikákra vágod. Mindent szárazra törölsz, sózod, borsozod, és felvert tojásba, majd lisztbe forgatod.',
      'Bő, 180 fokos olajban kis adagokban, 2–3 perc alatt aranybarnára, ropogósra sütöd. Papírtörlőn lecsepegteted.',
      'Nagy tálra halmozod a krumplival együtt, a tetejére teszed a hagymasalátát, és lime cikkekkel, chilis majonézzel tálalod.'
    ]
  },
  {
    id: 'us_lobster_roll', name: 'Maine-i homáros szendvics (lobster roll)', cuisine: 'amerikai', country: 'US', rank: 46,
    meal: ['ebed', 'vacsora'], time: 45, servings: 4,
    desc: 'Vajban pirított, puha kifli, tele nagy darabokban hagyott, hideg, majonézes-zelleres homárhússal, citrommal és snidlinggel.',
    about: 'Az USA északkeleti partján, Maine államban a nyári útszéli bódék kínálják. A maine-i változat hideg, majonézes; a szomszédos Connecticutban melegen, olvasztott vajjal adják. A toplistán a maine-i a magasabb.',
    tip: 'A homárhúst ne darabold túl apróra, és csak épp annyi majonéz kerüljön rá, hogy összefogja: a homár íze a főszereplő. Homár helyett fagyasztott, főtt királyrák-farkakkal is jó.',
    ing: [{ k: 'tenger', a: '2 homár (kb. 50 dkg tiszta hús) vagy 50 dkg főtt királyrák' }, { k: 'kenyer', a: '4 db hosszú, puha kifli vagy hot dog kifli' }, { k: 'vaj', a: '4 dkg' },
      { k: 'mustar', a: '4 ek majonéz' }, { k: 'zeller', a: '1 szár' }, { k: 'citrom', a: '1 db' }, { k: 'zoldfuszer', a: 'snidling' },
      { k: 'salata', a: '4 levél fejes saláta', opt: true }, { k: 'so', a: 'csipet' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'Ha élő vagy egész fagyasztott homárt használsz, bő, erősen sós, forrásban lévő vízben 8–10 percig főzöd, majd jeges vízbe teszed. A farokból, az ollókból és az ízületekből kifejted a húst.',
      'A húst 2–3 cm-es darabokra vágod, és a hűtőben jól lehűtöd.',
      'A zellert nagyon apró kockákra vágod. Összekevered a majonézzel, 1 ek citromlével, egy kevés reszelt citromhéjjal, sóval és borssal, majd óvatosan beleforgatod a homárhúst.',
      'A kifliket felülről bevágod, a két külső oldalukat vékonyan megkened vajjal, és serpenyőben mindkét oldalukon aranybarnára pirítod.',
      'A meleg kiflikbe salátalevelet teszel, bőven töltöd a hideg homársalátával, és megszórod apróra vágott snidlinggel. Chipsszel és citromcikkel tálalod.'
    ]
  },
  // ================= 48–62 =================
  {
    id: 'tr_iskender', name: 'İskender kebap (döner pitán, paradicsomszósszal, vajjal és joghurttal)', cuisine: 'torok', country: 'TR', rank: 48,
    meal: ['ebed', 'vacsora'], time: 60, servings: 4,
    desc: 'Vékonyra szelt, pirított bárány- vagy marhahús kockára vágott pitán, forró paradicsomszósszal, sistergő vajjal és hideg joghurttal.',
    about: 'Bursa városában, a 19. század végén İskender Efendi vendéglőjében alkották meg, és a család ma is őrzi a nevét és az eredeti receptet. A hússzeleteket az asztalnál öntik le olvasztott vajjal, amit hagyományosan juhtejből készítenek.',
    tip: 'Döner nélkül vékonyra szeletelt, erős lángon gyorsan pirított bárány- vagy marhahússal is szép: a lényeg a vékony szelet és a forró vaj.',
    ing: [{ k: 'barany', a: '60 dkg comb vagy marha hátszín' }, { k: 'kenyer', a: '2 pita vagy pide' }, { k: 'paradicsomszosz', a: '3 dl passata + 1 ek sűrített' }, { k: 'joghurt', a: '4 dl sűrű' },
      { k: 'vaj', a: '8 dkg' }, { k: 'hagyma', a: '1 fej' }, { k: 'paprika', a: '2 hegyes zöld' }, { k: 'paradicsom', a: '2 db (sütve)', opt: true }, { k: 'olaj', a: '3 ek' },
      { k: 'fuszerek', a: '1 tk kömény, 1 tk oregánó, 1 tk pirospaprika' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A húst részben lefagyasztod (30 perc), hogy könnyen szeletelhető legyen, majd nagyon vékony, tenyérnyi lapokra vágod. A lereszelt hagyma levével, az olajjal, a fűszerekkel, sóval, borssal legalább 1 órát pácolod.',
      'A passatát a sűrített paradicsommal, 2 dkg vajjal, egy csipet sóval és 1 dl vízzel 10 percig főzöd.',
      'A pitát 3 cm-es kockákra vágod, serpenyőben vagy sütőben kicsit megpirítod, és tányérokra osztod.',
      'A húst nagyon forró serpenyőben, kis adagokban, 1–2 perc alatt pirosra sütöd. A paprikát és a paradicsomot mellette megsütöd.',
      'A pitakockákra mered a paradicsomszósz felét, rá teszed a húst, majd a maradék szószt is. Mellé egy nagy kanál joghurtot és a sült zöldségeket teszed.',
      'A maradék vajat habosra, sistergősre olvasztod, és az asztalnál a húsra öntöd.'
    ]
  },
  {
    id: 'pt_porco_alentejana', name: 'Carne de porco à alentejana (sertés kagylóval és sült krumplival)', cuisine: 'portugal', country: 'PT', rank: 50,
    meal: ['ebed', 'vacsora'], time: 90, servings: 4,
    desc: 'Paprikakrémes-boros pácban érlelt sertéskockák vénuszkagylóval, ropogós krumplikockákkal és korianderrel, egy serpenyőben.',
    about: 'A neve ellenére valószínűleg a déli Algarve tengerpartján született, ahol a szárazföldi Alentejo híres sertését a tenger kagylóival párosították. A hús és a kagyló meglepő, de nagyon portugál párosítás.',
    tip: 'A kagylót előtte áztasd sós vízben egy órát, hogy kiengedje a homokot, és dobd ki azokat, amelyek főzés után sem nyílnak ki.',
    ing: [{ k: 'sertes', a: '70 dkg tarja vagy karaj' }, { k: 'tenger', a: '50 dkg vénuszkagyló' }, { k: 'krumpli', a: '60 dkg' }, { k: 'bor', a: '2 dl fehérbor' },
      { k: 'paradicsomszosz', a: '2 ek piros paprikakrém (massa de pimentão) vagy ajvár' }, { k: 'fokhagyma', a: '6 gerezd' }, { k: 'zsir', a: '3 ek' }, { k: 'olaj', a: 'bő olaj + 2 ek' },
      { k: 'citrom', a: '1 db' }, { k: 'zoldfuszer', a: '1 csokor koriander' }, { k: 'fuszerek', a: '2 babérlevél, 1 tk pirospaprika' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A húst 3 cm-es kockákra vágod, és a borral, a paprikakrémmel, 4 gerezd zúzott fokhagymával, a babérlevéllel, a pirospaprikával, sóval, borssal legalább 4 órára, inkább egy éjszakára hűtőbe teszed.',
      'A kagylót hideg, sós vízben 1 órát áztatod, majd átöblíted.',
      'A krumplit 2 cm-es kockákra vágod, és bő olajban aranybarnára, ropogósra sütöd. Sózod.',
      'A húst leszűröd (a pácot megtartod), és egy széles lábasban a zsíron erős lángon körben megpirítod. Hozzáadod a maradék fokhagymát és a pácot, és fedő alatt 20–25 percig főzöd.',
      'Beleteszed a kagylókat, lefeded, és 4–5 percig főzöd, amíg kinyílnak.',
      'Belekevered a sült krumplit és a bő, durvára vágott koriandert, citromlevet csavarsz rá, és a lábasban tálalod.'
    ]
  },
  {
    id: 'fi_lohikeitto', name: 'Lohikeitto (finn tejszínes lazacleves kaporral)', cuisine: 'europai', country: 'FI', acat: 'leves', rank: 51,
    meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Selymes, tejszínes leves krumplival, póréhagymával, puha lazackockákkal és sok friss kaporral, rozskenyérrel.',
    about: 'Finnország egyik legkedveltebb otthoni étele, a hosszú telek meleg vacsorája. A rokon kalakeitto (#80 a toplistán) bármilyen halból, gyakran tejszín nélkül készül; a lohikeitto a tejszínes, ünnepibb változat.',
    tip: 'A lazacot csak a legvégén tedd a levesbe, és ne forrald: lassan, a forró levesben 4–5 perc alatt épp átfő, és szaftos marad.',
    ing: [{ k: 'hal', a: '50 dkg bőr nélküli lazacfilé' }, { k: 'krumpli', a: '60 dkg' }, { k: 'hagyma', a: '1 póréhagyma vagy 1 fej vöröshagyma' }, { k: 'repa', a: '1 db', opt: true },
      { k: 'tejszin', a: '2 dl főző' }, { k: 'vaj', a: '3 dkg' }, { k: 'leveskocka', a: '1 l hal- vagy zöldségalaplé' }, { k: 'zoldfuszer', a: '1 nagy csokor kapor' },
      { k: 'fuszerek', a: '1 babérlevél, 5 szem szegfűbors' }, { k: 'kenyer', a: 'rozskenyér tálaláshoz' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'fehér' }],
    steps: [
      'A póréhagymát karikákra, a krumplit 2 cm-es kockákra, a répát vékony karikákra vágod.',
      'Egy lábasban a vajon 5 percig puhára párolod a póréhagymát, hozzáadod a krumplit és a répát, felöntöd az alaplével, beleteszed a babérlevelet és a szegfűborsot.',
      'Felforralod, és 15 percig főzöd, amíg a krumpli puha.',
      'Hozzáöntöd a tejszínt, sózod, fehérborsozod, és ismét forrásig melegíted.',
      'A lazacot 3 cm-es kockákra vágva a levesbe teszed, lefeded, és lekapcsolt vagy minimális lángon 5 percig állni hagyod.',
      'Bő apróra vágott kaporral megszórod, és vajas rozskenyérrel tálalod.'
    ]
  },
  {
    id: 'ph_sinigang', name: 'Sinigang na baboy (savanyú tamarindos sertésleves zöldségekkel)', cuisine: 'azsiai', country: 'PH', acat: 'leves', rank: 52,
    meal: ['ebed', 'vacsora'], time: 90, servings: 4,
    desc: 'Tamarindtól kellemesen savanyú, tiszta leves puha sertésoldalassal, retekkel, zöldbabbal, padlizsánnal és spenóttal, rizzsel.',
    about: 'A Fülöp-szigetek nemzeti levese: minden háznál főzik, és családonként más zöldség kerül bele. A savanyú alapot a tamarind adja, de készül zöld mangóval, guavával vagy kalamansival is. A toplistán a sertéses változat (#52) és a sinigang általában (#60) is szerepel.',
    tip: 'Ha nem kapsz tamarindot, a bolti sinigang leveskocka vagy 4–5 ek lime-lé és egy kis paradicsom is megadja a jellegzetes savanyúságot.',
    ing: [{ k: 'sertes', a: '80 dkg oldalas vagy tarja' }, { k: 'paradicsom', a: '2 db' }, { k: 'hagyma', a: '1 fej' }, { k: 'retek', a: '1 db jégcsapretek (vagy 10 szem retek)' },
      { k: 'zoldbab', a: '15 dkg' }, { k: 'padlizsan', a: '1 kicsi' }, { k: 'spenot', a: '10 dkg' }, { k: 'chilipaprika', a: '2 hosszú zöld chili' }, { k: 'halszosz', a: '2–3 ek' },
      { k: 'fuszerek', a: '4 ek tamarindpaszta (vagy 1 csomag sinigang leveskocka)' }, { k: 'rizs', a: 'tálaláshoz' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A húst darabokra vágod, 2 liter vízben felforralod, a habot leszeded.',
      'Hozzáadod a cikkekre vágott hagymát és paradicsomot, és kis lángon 1 órát főzöd, amíg a hús puha.',
      'Belekevered a tamarindpasztát (vagy a leveskockát) és a halszószt, és megkóstolod: legyen határozottan savanyú.',
      'Hozzáadod a karikázott retket és a chiliket, 5 percig főzöd, majd jön a zöldbab és a felkockázott padlizsán, még 5 percig.',
      'A végén beleteszed a spenótot, és 1 perc múlva levéve a tűzről, forrón, főtt rizzsel tálalod.'
    ]
  },
  {
    id: 'tr_kuzu_sis', name: 'Kuzu şiş (joghurtos pácban érlelt báránynyárs)', cuisine: 'torok', country: 'TR', rank: 53,
    meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Joghurtos, hagymás pácban puhított bárányfalatok nyárson, faszénen vagy grillserpenyőben sütve, sült paprikával, bulgurral és lepénnyel.',
    about: 'A şiş kebap a nyárson sült húsok ősi formája Anatóliában: a nomád pásztorok kardjukra tűzve sütötték a húst. A bárányos változat ma is a török grillezők alapja.',
    tip: 'A hagyma levét a hús puhítja: a hagymát reszeld le, és csak a levét használd a pácba, a rost könnyen megég a nyárson.',
    ing: [{ k: 'barany', a: '80 dkg comb vagy hátszín' }, { k: 'joghurt', a: '1,5 dl' }, { k: 'hagyma', a: '2 fej' }, { k: 'paprika', a: '3 hegyes zöld' }, { k: 'paradicsom', a: '4 db' },
      { k: 'olaj', a: '3 ek olívaolaj' }, { k: 'paradicsomszosz', a: '1 ek paprikakrém' }, { k: 'kenyer', a: 'lavas vagy pide' }, { k: 'zoldfuszer', a: 'petrezselyem' },
      { k: 'fuszerek', a: '1 tk kömény, 1 tk kakukkfű, 1 tk pul biber' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A húst 3 cm-es kockákra vágod. Az egyik hagymát lereszeled, a levét kinyomod.',
      'A joghurtot összekevered a hagymalével, az olajjal, a paprikakrémmel, a fűszerekkel és borssal, beleforgatod a húst, és legalább 4 órára hűtőbe teszed.',
      'Fém nyársakra fűzöd a húst (só csak most kerül rá), külön nyársakra a paprikát és a paradicsomot.',
      'Faszénen vagy forró grillserpenyőben a húst forgatva 8–10 percig sütöd, a zöldségeket mellette megpuhítod.',
      'A maradék hagymát vékonyra szeleteled, és petrezselyemmel összekevered. A nyársakat lepényen, sült zöldségekkel és hagymasalátával tálalod.'
    ]
  },
  {
    id: 'gr_strapatsada', name: 'Strapatsada (görög paradicsomos-fetás tojás)', cuisine: 'gorog', country: 'GR', rank: 54,
    meal: ['reggeli', 'ebed', 'vacsora'], time: 20, servings: 2,
    desc: 'Olívaolajon sűrűre főzött friss paradicsom, belekevert tojással és morzsolt fetával, ropogós kenyérrel. Nyári, gyors, nagyon görög.',
    about: 'A görög nyár egyszerű reggelije és vacsorája, a török menemen és a magyar lecsós tojás rokona. A neve az olasz „strapazzare”, összekeverni szóból jön. A titka a nagyon érett paradicsom.',
    tip: 'A paradicsomot főzd addig, amíg szinte szósz lesz: ha leves marad, a tojás vizes lesz.',
    ing: [{ k: 'tojas', a: '4 db' }, { k: 'paradicsom', a: '4 db nagyon érett' }, { k: 'feta', a: '10 dkg' }, { k: 'olaj', a: '4 ek extra szűz olívaolaj' },
      { k: 'fuszerek', a: '1 tk szárított oregánó' }, { k: 'cukor', a: 'csipet', opt: true }, { k: 'kenyer', a: 'tálaláshoz' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A paradicsomokat lereszeled egy tálba, a héjuk a kezedben marad.',
      'Egy serpenyőben felhevíted az olajat, hozzáadod a paradicsomot, egy csipet sót és cukrot, és közepes lángon 8–10 percig főzöd, amíg sűrű lesz és az olaj kiválik.',
      'A tojásokat egy villával lazán felvered, és a paradicsomra öntöd.',
      'Fakanállal lassan, nagy mozdulatokkal kevered 1–2 percig, amíg a tojás krémesen összeáll.',
      'Levéve rámorzsolod a fetát, megszórod oregánóval és borssal, és a serpenyőben, friss kenyérrel tálalod.'
    ]
  },
  {
    id: 'mx_camarones_mojo', name: 'Camarones al mojo de ajo (fokhagymás-vajas garnéla mexikói módra)', cuisine: 'mexikoi', country: 'MX', rank: 55,
    meal: ['ebed', 'vacsora'], time: 30, servings: 4,
    desc: 'Rengeteg, lassan aranyszínűre pirított fokhagyma vajban és olajban, benne gyorsan sült garnéla, lime-mal, chilivel és rizzsel.',
    about: 'A mexikói tengerpart, Veracruztól Baja Californiáig, minden halas étterem alapétele. A mojo de ajo maga a fokhagymás olaj: a fokhagymát lassan, sok olajban pirítják édesre, ez önmagában is mártogatóként szolgál.',
    tip: 'A fokhagymát alacsony lángon pirítsd: ha megég, keserű lesz az egész.',
    ing: [{ k: 'garnela', a: '60 dkg nagy, héjas vagy pucolt' }, { k: 'fokhagyma', a: '1 egész fej' }, { k: 'vaj', a: '5 dkg' }, { k: 'olaj', a: '6 ek' },
      { k: 'chilipaprika', a: '1–2 szárított guajillo vagy 1 friss chili' }, { k: 'citrom', a: '2 lime' }, { k: 'zoldfuszer', a: 'petrezselyem vagy koriander' },
      { k: 'rizs', a: '30 dkg (arroz rojo vagy fehér)' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A fokhagymát vékony szeletekre vagy apróra vágod, a chilit vékony karikákra.',
      'A vajat és az olajat egy serpenyőben kis lángon felmelegíted, beleteszed a fokhagymát, és lassan, kevergetve 8–10 perc alatt halvány aranyszínűre pirítod. Hozzáadod a chilit.',
      'A garnélát sózod, borsozod, a serpenyőbe teszed, és közepes-erős lángon oldalanként 1–2 percig sütöd, amíg rózsaszín.',
      'Meglocsolod az egyik lime levével, megszórod petrezselyemmel.',
      'Rizzsel, lime cikkekkel és avokádóval tálalod, a fokhagymás olajat rákanalazva.'
    ]
  },
  {
    id: 'tr_adana', name: 'Adana kebap (csípős darált báránykebab)', cuisine: 'torok', country: 'TR', rank: 57,
    meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Pirospaprikás, chilis darált bárány széles nyárson, faszénen sütve, lavassal, sumakos hagymával, sült paradicsommal és paprikával.',
    about: 'Dél-Törökország, Adana városának büszkesége, oltalom alatt álló eredetvédett étel: a hagyomány szerint bárányhúsból és farokzsírból, késsel aprítva, sóval és pirospaprikával készül. Az urfai rokona ugyanez, csak nem csípős.',
    tip: 'A húst a zsírral együtt nagyon hidegen gyúrd: ha felmelegszik, a massza nem tapad meg a nyárson.',
    ing: [{ k: 'daralthus', a: '70 dkg bárány (20% zsírral) vagy bárány-marha' }, { k: 'paprika', a: '1 piros kaliforniai' }, { k: 'chilipaprika', a: '1–2 ek pul biber' },
      { k: 'orolt_paprika', a: '2 tk' }, { k: 'hagyma', a: '2 fej (1 a salátához)' }, { k: 'tortilla', a: '4 lavas' }, { k: 'paradicsom', a: '4 db' }, { k: 'zoldfuszer', a: 'petrezselyem' },
      { k: 'fuszerek', a: '2 tk szumák' }, { k: 'so', a: '1,5 tk' }, { k: 'bors', a: '1 tk' }],
    steps: [
      'A piros paprikát nagyon apróra vágod, kinyomkodod a levét. Hozzáadod a darált húshoz a pul biberrel, a pirospaprikával, sóval és borssal.',
      'Egy hideg tálban 5–8 percig gyúrod, amíg ragacsos, egységes masszát kapsz. 30 percre hűtőbe teszed.',
      'Nedves kézzel 4 adagra osztod, és széles, lapos fém nyársakra hosszú hengereket formázol, ujjaiddal benyomkodva. (Nyárs nélkül: hosszúkás rudakat formázol.)',
      'Forró grillen vagy grillserpenyőben forgatva 10–12 percig sütöd. Mellette megsütöd a paradicsomot és egy-két zöldpaprikát.',
      'A maradék hagymát vékonyra szeleteled, és a szumákkal és petrezselyemmel összegyúrod.',
      'A kebabot lavasra teszed, és a hagymasalátával, sült zöldségekkel tálalod.'
    ]
  },
  {
    id: 'gr_giouvetsi', name: 'Giouvetsi (görög sütőben sült marha orzo tésztával)', cuisine: 'gorog', country: 'GR', rank: 58,
    meal: ['ebed', 'vacsora'], time: 150, servings: 6,
    desc: 'Fahéjas-paradicsomos lében puhára párolt marha- vagy borjúhús, ugyanabban a cserépedényben sütött rizsszem formájú tésztával és sajttal.',
    about: 'A neve a mázas cserépedényről (giouvetsi) jön, amiben készül. Vasárnapi és ünnepi étel, a görög családok a pék kemencéjébe vitték megsütni. A hús levét a tészta szívja magába, ettől olyan ízes.',
    tip: 'Az orzót a forró, sűrű levesbe keverd, és ne mozgasd többet: így nem lesz ragacsos.',
    ing: [{ k: 'marha', a: '1 kg lábszár vagy borjú' }, { k: 'teszta', a: '50 dkg orzo (rizsszem tészta)' }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '3 gerezd' },
      { k: 'paradicsomszosz', a: '4 dl passata + 1 ek sűrített' }, { k: 'bor', a: '1,5 dl vörösbor' }, { k: 'sajt', a: '10 dkg reszelt kefalotiri vagy parmezán' }, { k: 'olaj', a: '5 ek olívaolaj' },
      { k: 'fuszerek', a: '1 rúd fahéj, 3 szegfűbors, 2 babérlevél' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A húst nagy kockákra vágod, és egy lábasban az olajon körben megpirítod. Hozzáadod az apróra vágott hagymát és a fokhagymát, és puhára párolod.',
      'Felöntöd a borral, elforralod, majd hozzáadod a passatát, a sűrített paradicsomot, a fűszereket és 6 dl vizet, sózod, borsozod. Fedő alatt kis lángon 1,5 órán át puhára párolod.',
      'A húst a levével együtt egy nagy cserép- vagy üvegtálba teszed, és 1 liter forró vizet öntesz hozzá.',
      'Belekevered az orzót, és 180 fokos sütőben 30–35 percig sütöd, amíg a tészta megpuhul és a lé nagy részét felszívja. Egyszer óvatosan átkevered.',
      'A tetejét megszórod a sajttal, és még 5 percig sütöd. 10 percig pihenteted tálalás előtt.'
    ]
  },
  {
    id: 'es_cordero_asado', name: 'Cordero asado (kasztíliai sütőben sült bárány)', cuisine: 'spanyol', country: 'ES', rank: 59,
    meal: ['ebed', 'vacsora'], time: 180, servings: 6,
    desc: 'Csak sóval, vízzel és zsírral, cserépedényben, lassan sült báránycomb vagy -lapocka, amíg a bőre ropogós, a hús omlós. Salátával.',
    about: 'Kasztília, Segovia és Burgos vidékén a tejes bárány (lechazo) kemencében sütése több száz éves mesterség. A kemencés mesterek esküsznek rá, hogy semmi más nem kell, csak só, víz és idő.',
    tip: 'A sütés felénél fordítsd meg a húst, és az utolsó félórában ne locsold: így lesz ropogós a teteje.',
    ing: [{ k: 'barany', a: '2 kg comb vagy lapocka (csontosan)' }, { k: 'zsir', a: '4 ek' }, { k: 'fokhagyma', a: '4 gerezd', opt: true }, { k: 'bor', a: '1 dl fehérbor', opt: true },
      { k: 'so', a: '1 ek durva' }, { k: 'salata', a: 'fejes saláta' }, { k: 'hagyma', a: '1 fej (salátához)' }, { k: 'paradicsom', a: '2 db' }, { k: 'ecet', a: '2 ek' }, { k: 'olaj', a: '4 ek' },
      { k: 'krumpli', a: '1 kg', opt: true }],
    steps: [
      'A sütőt 160 fokra melegíted. A húst bedörzsölöd sóval és a zsírral, és bőrös oldalával lefelé egy cserép- vagy üvegtálba teszed.',
      'A tál aljára 3 dl vizet (és a bort, a fokhagymát) öntesz, és a sütő közepén 1 órán át sütöd.',
      'Megfordítod, meglocsolod a saját levével, és ha akarsz, a hús köré teszed a vastag szeletekre vágott krumplit. Még 1 órát sütöd, félóránként locsolva.',
      'A sütőt 210 fokra kapcsolod, és locsolás nélkül 20–30 percig sütöd, amíg a bőre aranybarna és ropogós.',
      'A salátát, a hagymát és a paradicsomot ecettel, olajjal, sóval összekevered. A húst darabolva, a szaftjával és a salátával tálalod.'
    ]
  },
  {
    id: 'tr_alinazik', name: 'Alinazik (bárány füstös padlizsános joghurton)', cuisine: 'torok', country: 'TR', rank: 61,
    meal: ['ebed', 'vacsora'], time: 70, servings: 4,
    desc: 'Lángon sült, füstös padlizsán fokhagymás joghurtba keverve, rajta vajban pirított, paradicsomos báránykockákkal vagy köftével.',
    about: 'Gaziantep konyhájából származik. A hagyomány szerint egy szultán kérte, hogy ne csak hús, hanem valami könnyű is legyen a tányérján, és így kerül a forró, fűszeres bárány a hűvös, füstös joghurtra.',
    tip: 'A joghurtos padlizsánt langyosan kend a tányérra, a húst forrón tedd rá: a hőkülönbség a lényeg.',
    ing: [{ k: 'barany', a: '50 dkg comb, kis kockákra vágva (vagy darált)' }, { k: 'padlizsan', a: '3 db' }, { k: 'joghurt', a: '4 dl sűrű' }, { k: 'fokhagyma', a: '3 gerezd' },
      { k: 'vaj', a: '5 dkg' }, { k: 'hagyma', a: '1 fej' }, { k: 'paradicsom', a: '2 db' }, { k: 'paprika', a: '2 hegyes zöld' }, { k: 'paradicsomszosz', a: '1 ek paprikakrém' },
      { k: 'chilipaprika', a: '1 tk pul biber' }, { k: 'fuszerek', a: '1 tk kömény' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A padlizsánokat gázlángon, grillen vagy forró sütőben forgatva addig sütöd, amíg a héjuk megszenesedik és a belsejük puha. Meghámozod, a húsukat lecsöpögteted, és apróra vágod.',
      'A padlizsánt összekevered a joghurttal, a zúzott fokhagymával és sóval.',
      'Egy serpenyőben 3 dkg vajon a húst erős lángon pirosra sütöd, hozzáadod az apróra vágott hagymát, majd a paprikakrémet, a kockázott paradicsomot és a köményt. Sózod, borsozod, és 15–20 percig főzöd, amíg a hús puha és a szósz sűrű.',
      'A paprikákat egészben megsütöd.',
      'A padlizsános joghurtot tányérra kened, a közepére teszed a húst. A maradék vajat a pul biberrel felolvasztod, és ráöntöd. Sült paprikával tálalod.'
    ]
  },
  {
    id: 'ba_sirnica', name: 'Sirnica (bosnyák túrós-sajtos csigarétes)', cuisine: 'europai', country: 'BA', rank: 62,
    meal: ['reggeli', 'ebed', 'vacsora'], time: 70, servings: 6,
    desc: 'Vékony réteslapba tekert, csigaformában tepsibe tett, sós túrós-tojásos-tejfölös töltelékkel sütött pite, joghurttal.',
    about: 'A bosnyák pite (pita) családjának sajtos tagja. Szarajevóban szigorúan csak a húsos változatot hívják bureknek, a többi pita: sirnica (sajtos), zeljanica (spenótos), krompiruša (krumplis). A háziasszonyok a tésztát asztalnyira nyújtják, otthon a bolti réteslap is jól működik.',
    tip: 'Sütés után a forró pitére locsolj egy kevés forró vizet vagy tejfölös vizet, és takard le egy konyharuhával 10 percre: a teteje puha, az alja ropogós marad.',
    ing: [{ k: 'reteslap', a: '1 csomag (10–12 lap)' }, { k: 'turo', a: '50 dkg' }, { k: 'feta', a: '10 dkg', opt: true }, { k: 'tojas', a: '3 db' }, { k: 'tejfol', a: '2 dl' },
      { k: 'olaj', a: '1 dl (vagy olvasztott vaj)' }, { k: 'joghurt', a: 'tálaláshoz' }, { k: 'so', a: '1 tk' }],
    steps: [
      'A túrót villával összetöröd, hozzáadod a morzsolt fetát, a tojásokat, a tejföl felét és a sót, és összekevered.',
      'A sütőt 200 fokra melegíted, egy kerek tepsit kiolajozol.',
      'Két réteslapot egymásra teszel, a felsőt megkened olajjal. A hosszabbik szélére csíkban tölteléket kanalazol, és laza hengerré tekered.',
      'A hengert a tepsi közepétől indulva csigaformában feltekered. A többi lapból ugyanígy hengereket készítesz, és folytatod velük a csigát.',
      'A tetejét megkened a maradék tejföl és olaj keverékével, és 35–40 perc alatt aranybarnára sütöd.',
      'Kivéve meglocsolod 1 dl forró vízzel, letakarod egy konyharuhával, és 10 percig pihenteted. Joghurttal tálalod.'
    ]
  },
  // ================= 63–81 =================
  {
    id: 'tw_hot_pot', name: 'Tajvani hot pot (asztalon főzött fondü-leves)', cuisine: 'kinai', country: 'TW', acat: 'leves', rank: 63,
    meal: ['ebed', 'vacsora'], time: 60, servings: 4,
    desc: 'Az asztal közepén gyöngyöző, fűszeres alaplé, amibe mindenki maga mártja a vékony húsokat, zöldségeket, tofut és tésztát, szezámos-szójás mártással.',
    about: 'Tajvanon a hot pot (huo guo) egész évben népszerű közösségi étkezés, télen pedig szinte nemzeti sport. A kontinentális kínai változatokhoz képest a tajvani alaplé gyakran enyhébb és sokféle, a csípős málától a savanyú káposztásig.',
    tip: 'A húst félig fagyasztva szeleteld papírvékonyra: így 10–15 másodperc alatt átfő a levesben.',
    ing: [{ k: 'marha', a: '40 dkg hátszín vagy tarja, papírvékonyra szeletelve' }, { k: 'csirkemell', a: '30 dkg', opt: true }, { k: 'garnela', a: '20 dkg', opt: true }, { k: 'tofu', a: '30 dkg' },
      { k: 'kaposzta', a: '½ kínai kel' }, { k: 'gomba', a: '25 dkg (shiitake, enoki vagy csiperke)' }, { k: 'spenot', a: '15 dkg' }, { k: 'rizsteszta', a: '20 dkg üvegtészta vagy rizstészta' },
      { k: 'leveskocka', a: '2 l csirke- vagy sertésalaplé' }, { k: 'gyomber', a: '4 cm' }, { k: 'ujhagyma', a: '4 szál' }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'szojaszosz', a: '6 ek' },
      { k: 'tahini', a: '3 ek (szezámpaszta)' }, { k: 'tojas', a: '4 db (mártogatóhoz, nyersen)', opt: true }, { k: 'fuszerek', a: '2 csillagánizs, 1 tk szecsuáni bors, chiliolaj' }],
    steps: [
      'Az alaplevet egy széles lábasban felforralod a szeletelt gyömbérrel, az újhagyma fehér részével, a csillagánizzsal és a szecsuáni borssal, és 20 percig főzöd.',
      'A húsokat (félig fagyasztva) papírvékonyra szeleteled, a zöldségeket, gombát és tofut falatnyi darabokra vágod, a tésztát beáztatod. Mindent tálakra rendezel.',
      'A mártáshoz a szójaszószt összekevered a tahinivel, a zúzott fokhagymával, az újhagyma zöldjével, chiliolajjal és egy kevés vízzel. Mindenki saját kis tálat kap (ha szeretitek, egy nyers tojással).',
      'Az alaplevet egy asztali rezsóra vagy elektromos főzőlapra teszed, és enyhe forrásban tartod.',
      'Először a kel, a gomba és a tofu kerül bele, hogy ízt adjanak. A húsokat mindenki pálcikával 10–20 másodpercig mártja a lébe, majd a mártásba.',
      'A végén a tésztát és a spenótot a már nagyon ízes lében főzöd meg, és levesként eszitek.'
    ]
  },
  {
    id: 'pk_karahi', name: 'Murgh karahi (pakisztáni paradicsomos-gyömbéres csirke wokban)', cuisine: 'indiai', country: 'PK', rank: 64,
    meal: ['ebed', 'vacsora'], time: 45, servings: 4,
    desc: 'Csontos csirke sok paradicsommal, gyömbérrel, zöld chilivel és fekete borssal, a karahi nevű vas wokban sűrűre főzve, naannal.',
    about: 'A karahi az indiai szubkontinens mély, kétfülű vas serpenyője, és az étel nevét is ez adja. Pakisztánban, főleg Lahore és Peshawar útszéli éttermeiben a vendég szeme láttára, erős lángon, rendelésre készül.',
    tip: 'Nem kell hozzá hagyma: a szósz csak paradicsomból sűrűsödik. Főzd addig, amíg az olaj kiválik a szélén, ez jelzi, hogy kész.',
    ing: [{ k: 'csirkecomb', a: '1 kg csontos, kis darabokra vágva' }, { k: 'paradicsom', a: '6 db érett' }, { k: 'gyomber', a: '5 cm' }, { k: 'fokhagyma', a: '6 gerezd' },
      { k: 'chilipaprika', a: '4 zöld chili' }, { k: 'joghurt', a: '1 dl', opt: true }, { k: 'olaj', a: '1 dl' }, { k: 'vaj', a: '2 dkg (ghí)' }, { k: 'zoldfuszer', a: 'koriander' },
      { k: 'fuszerek', a: '1 tk tört fekete bors, 1 tk tört koriandermag, 1 tk köménymag, ½ tk kurkuma, 1 tk garam masala, 1 tk chilipor' }, { k: 'so', a: 'ízlés szerint' }, { k: 'kenyer', a: 'naan tálaláshoz' }],
    steps: [
      'A gyömbér felét és a fokhagymát pépesre töröd, a gyömbér másik felét gyufaszálakra vágod. A paradicsomot cikkekre vágod.',
      'Egy wokban vagy széles serpenyőben az olajat erősen felhevíted, beleteszed a csirkét, és 5 percig, folyamatosan forgatva megpirítod.',
      'Hozzáadod a gyömbér-fokhagyma pépet, 1 percig pirítod, majd beleteszed a paradicsomot, a kurkumát, a chiliport és sót. Fedő alatt 10 percig főzöd, amíg a paradicsom szétesik.',
      'A paradicsomhéjat kiszeded, majd fedő nélkül, erős lángon, kevergetve 10–12 percig főzöd, amíg a szósz besűrűsödik és az olaj kiválik.',
      'Belekevered a joghurtot, a tört borsot, a koriandermagot, a köményt és a hosszában bevágott chiliket, és még 3 percig főzöd.',
      'A tetejére a garam masalát, a ghít, a gyömbércsíkokat és a koriandert szórod, és forrón, naannal tálalod.'
    ]
  },
  {
    id: 'ma_tanjia', name: 'Tanjia (marrakeshi agyagkorsóban párolt borjú sáfránnyal és citrommal)', cuisine: 'afrikai', country: 'MA', rank: 65,
    meal: ['ebed', 'vacsora'], time: 300, servings: 4,
    desc: 'Sós citrommal, sáfránnyal, köménnyel és sok fokhagymával órákig párolt, omlós borjú- vagy bárányhús, kenyérrel.',
    about: 'Marrakesh agglegényeinek étele: a férfiak a piacon vett húst fűszerekkel egy agyagkorsóba (tanjia) teszik, és elviszik a hammam fűtőjéhez, ahol egész nap a parázs között párolódik. Este ott veszik fel, és a barátokkal közösen eszik.',
    tip: 'Sós citrom helyett egy bio citrom héját reszeld bele, és egy kiskanál sóval keverd össze a citromlevet: más, de nagyon szép.',
    ing: [{ k: 'marha', a: '1,2 kg borjúlábszár vagy bárány (lehet csontos)' }, { k: 'citrom', a: '1 sós citrom (vagy 1 bio citrom)' }, { k: 'fokhagyma', a: '1 egész fej' },
      { k: 'vaj', a: '4 dkg (smen vagy vaj)' }, { k: 'olaj', a: '4 ek olívaolaj' }, { k: 'zoldfuszer', a: 'koriander és petrezselyem', opt: true },
      { k: 'fuszerek', a: '1 tk őrölt kömény, csipet sáfrány, ½ tk kurkuma, ½ tk ras el hanout' }, { k: 'so', a: '1 tk' }, { k: 'bors', a: '1 tk' }, { k: 'kenyer', a: 'tálaláshoz' }],
    steps: [
      'A húst nagyobb darabokra vágod, és egy agyag- vagy öntöttvas fazékba teszed.',
      'Hozzáadod a gerezdekre szedett, meghámozott fokhagymát, a negyedekre vágott sós citromot, az olajat, a vajat, a fűszereket, sót és borsot, és jól összeforgatod.',
      '2 dl vízzel felöntöd, a fazekat szorosan lezárod (lehet sütőpapír a fedő alá).',
      '130 fokos sütőben 4–5 órán át párolod, egyszer-kétszer átrázva. A hús akkor jó, ha egy villával szétválik.',
      'Ha a lé túl híg, tűzhelyen fedő nélkül kicsit besűríted. Kenyérrel tálalod, a szaftjával együtt.'
    ]
  },
  {
    id: 'jp_kare', name: 'Japán curry rizzsel (karē raisu, rántott szelettel is)', cuisine: 'japan', country: 'JP', rank: 67,
    meal: ['ebed', 'vacsora'], time: 60, servings: 4,
    desc: 'Sűrű, enyhén édes, barna japán curryszósz puha hússal, krumplival, répával és hagymával, rizzsel. Rántott sertésszelettel katsu karē lesz belőle.',
    about: 'A curryt a 19. század végén a brit haditengerészet hozta Japánba, és mára a japán családok legkedveltebb hétköznapi ételévé vált. A toplistán a karē (#67) és a tonkatsuval tálalt katsu karē (#74) is szerepel.',
    tip: 'A sűrű barna alaphoz a lisztet a vajban türelmesen, 8–10 percig pirítsd mogyoróbarnára: ez a curry roux adja az ízét. A végén egy reszelt alma és egy kanál méz a jellegzetes édességét.',
    ing: [{ k: 'csirkecomb', a: '60 dkg (vagy marha / sertés)' }, { k: 'hagyma', a: '2 fej' }, { k: 'repa', a: '2 db' }, { k: 'krumpli', a: '3 db' }, { k: 'alma', a: '1 db' },
      { k: 'vaj', a: '5 dkg' }, { k: 'liszt', a: '5 ek' }, { k: 'leveskocka', a: '8 dl alaplé' }, { k: 'szojaszosz', a: '1 ek' }, { k: 'mez', a: '1 ek' },
      { k: 'paradicsomszosz', a: '1 ek ketchup vagy sűrített paradicsom' }, { k: 'olaj', a: '2 ek' }, { k: 'rizs', a: '35 dkg rövid szemű' },
      { k: 'fuszerek', a: '2 ek curry por, 1 tk garam masala (vagy 1 doboz japán curry roux tömb)' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A húst falatnyi darabokra, a hagymát vékony szeletekre, a répát és a krumplit nagy kockákra vágod.',
      'Egy lábasban az olajon a hagymát 10–15 percig, lassan, kevergetve barnára karamellizálod. Hozzáadod a húst, és körben megpirítod.',
      'Hozzáadod a répát, a krumplit, felöntöd az alaplével, és 20 percig főzöd, amíg a zöldségek puhák.',
      'Közben a roux-hoz egy kis serpenyőben a vajon a lisztet kis lángon 8–10 percig mogyoróbarnára pirítod, majd belekevered a curry port és a garam masalát, és fél percig pirítod.',
      'A roux-t egy merőkanál levesben csomómentesre kevered, majd a lábasba öntöd. Hozzáadod a reszelt almát, a szóját, a mézet és a ketchupot, és 10 percig, kevergetve sűrűre főzöd.',
      'Rizzsel tálalod. Katsu karéhoz a tonkatsut (rántott sertésszeletet) felszeletelve a rizs mellé teszed, és a curryvel leöntöd.'
    ]
  },
  {
    id: 'it_risotto_porcini', name: 'Risotto ai funghi porcini (vargányás rizottó)', cuisine: 'olasz', country: 'IT', rank: 70,
    meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Krémes rizottó szárított és friss vargányával, a gomba áztatóvizével, vajjal és parmezánnal mantecato módon összedolgozva.',
    about: 'Az észak-olasz erdős vidékek, Piemont, Lombardia és Trentino őszi klasszikusa, amikor a vargánya (porcino) szezonja tart. A szárított gomba áztatóleve olyan intenzív, hogy egész évben elkészíthető.',
    tip: 'A végén, levéve a tűzről, erőteljesen keverd bele a hideg vajat és a parmezánt (mantecatura): ettől lesz a rizottó hullámzó, krémes.',
    ing: [{ k: 'rizs', a: '32 dkg arborio vagy carnaroli' }, { k: 'gomba', a: '3 dkg szárított vargánya + 25 dkg friss gomba' }, { k: 'hagyma', a: '1 kis fej vagy 2 mogyoróhagyma' },
      { k: 'bor', a: '1 dl száraz fehérbor' }, { k: 'leveskocka', a: '1 l zöldség- vagy csirkealaplé' }, { k: 'vaj', a: '6 dkg' }, { k: 'sajt', a: '6 dkg parmezán' },
      { k: 'fokhagyma', a: '1 gerezd' }, { k: 'olaj', a: '2 ek' }, { k: 'zoldfuszer', a: 'petrezselyem' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A szárított gombát 3 dl forró vízben 20 percig áztatod, majd kinyomkodod és felaprítod. Az áztatóvizet egy papírtörlőn átszűröd, és az alaplébe öntöd. Az alaplevet melegen tartod.',
      'A friss gombát felszeleteled, és egy serpenyőben 1 ek olajon a fokhagymával erős lángon megpirítod. Sózod, petrezselyemmel megszórod.',
      'Egy lábasban 1 ek olajon és 1 dkg vajon üvegesre párolod a finomra vágott hagymát, hozzáadod a rizst, és 2 percig pirítod, amíg a szemek áttetszőek.',
      'Felöntöd a borral, elforralod, majd hozzáadod a szárított gombát, és merőkanalanként, folyamatos keverés mellett öntöd hozzá a forró alaplét, mindig csak akkor újat, ha az előzőt felszívta. 17–18 perc alatt al dente lesz.',
      'Belekevered a pirított gomba nagyobbik részét, levéve a tűzről hozzáadod a hideg, kockázott vajat és a reszelt parmezánt, és erőteljesen keverve krémesre dolgozod. Fedő alatt 2 percig pihenteted.',
      'A tetejére a maradék pirított gombát teszed, és borssal tálalod.'
    ]
  },
  {
    id: 'it_linguine_scoglio', name: 'Linguine allo scoglio (tenger gyümölcseis linguine)', cuisine: 'olasz', country: 'IT', rank: 71,
    meal: ['ebed', 'vacsora'], time: 45, servings: 4,
    desc: 'Linguine kagylóval, vénuszkagylóval, tintahallal és garnélával, fokhagymás, boros, kicsit paradicsomos szószban, petrezselyemmel.',
    about: 'A „szikla” (scoglio) tésztája Dél-Olaszország tengerpartjának klasszikusa, a nápolyi öböltől Szicíliáig. Azokat a tenger gyümölcseit használja, amik a sziklák körül élnek, és a kagylók leve adja a szósz alapját.',
    tip: 'A tésztát 2 perccel a csomagoláson írtnál korábban szűrd le, és a serpenyőben, a kagylók levében főzd készre: így szívja magába a tenger ízét.',
    ing: [{ k: 'teszta', a: '40 dkg linguine vagy spagetti' }, { k: 'tenger', a: '1 kg kagylókeverék (kék- és vénuszkagyló) + 20 dkg tintahal' }, { k: 'garnela', a: '20 dkg' },
      { k: 'paradicsom', a: '20 dkg koktélparadicsom' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'bor', a: '1,5 dl fehérbor' }, { k: 'olaj', a: '6 ek olívaolaj' },
      { k: 'chilipaprika', a: '1 kis piros chili' }, { k: 'zoldfuszer', a: '1 csokor petrezselyem' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A kagylókat hideg vízben megsikálod, a nyitottakat (amelyek koppintásra sem zárulnak) kidobod. A tintahalat karikákra vágod.',
      'Egy nagy serpenyőben 3 ek olajon fél percig pirítod 1 gerezd zúzott fokhagymát, beleteszed a kagylókat, felöntöd a borral, lefeded, és 3–4 percig főzöd, amíg kinyílnak. A kagylókat kiszeded, a levüket leszűröd. A felét kifejted, a többit héjában hagyod.',
      'A tésztát bő sós vízben feltéve elkezded főzni.',
      'A serpenyőben a maradék olajon a maradék szeletelt fokhagymát és a chilit fél percig pirítod, hozzáadod a tintahalat és a garnélát, 2 percig sütöd, majd a félbevágott paradicsomot és a kagylólevet, és 3 percig főzöd.',
      'A félkész tésztát a serpenyőbe emeled, és a kagylólében, kevés főzővízzel 2 percig forgatva készre főzöd.',
      'Visszateszed a kagylókat, bő apróra vágott petrezselymet szórsz rá, meglocsolod egy kevés olívaolajjal, és azonnal tálalod.'
    ]
  },
  {
    id: 'kr_galbi', name: 'Galbi (koreai körtés-szójás pácolt grillezett marhaoldalas)', cuisine: 'koreai', country: 'KR', rank: 73,
    meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Vékony, keresztben vágott marhaoldalas édes-sós körtés-szójás pácban, forró grillen karamellizálva, salátalevélbe tekerve.',
    about: 'A galbi a koreai barbecue (gogi-gui) egyik királya; ünnepeken és családi vacsorákon az asztal közepén, faszénen sütik. A körte vagy ázsiai nashi gyümölcs nemcsak édesít, hanem enzimeivel a húst is puhítja.',
    tip: 'Keresztben, 1 cm vastagon, csonttal együtt vágott (LA galbi) oldalast kérj a hentestől: így pár perc alatt átsül.',
    ing: [{ k: 'marha', a: '1,2 kg marhaoldalas, keresztben vékonyra vágva' }, { k: 'szojaszosz', a: '1,5 dl' }, { k: 'alma', a: '1 körte vagy nashi (helyette alma)' },
      { k: 'hagyma', a: '½ fej' }, { k: 'fokhagyma', a: '6 gerezd' }, { k: 'gyomber', a: '2 cm' }, { k: 'cukor', a: '3 ek barna' }, { k: 'mez', a: '1 ek' }, { k: 'olaj', a: '2 ek szezámolaj' },
      { k: 'ujhagyma', a: '3 szál' }, { k: 'salata', a: 'fejes saláta levelei' }, { k: 'gochujang', a: '2 ek (a ssamjanghoz)', opt: true }, { k: 'rizs', a: 'tálaláshoz' }, { k: 'magvak', a: '1 ek szezámmag' }],
    steps: [
      'A húst 20 percre hideg vízbe áztatod (kioldja a vért), majd szárazra törlöd.',
      'A körtét, a hagymát, a fokhagymát és a gyömbért simára turmixolod, és összekevered a szójaszósszal, a cukorral, a mézzel, a szezámolajjal és 1 dl vízzel.',
      'A húst beleforgatod a pácba, hozzáadod a felkarikázott újhagymát, és legalább 4 órára, inkább egy éjszakára hűtőbe teszed.',
      'Faszenes grillen vagy forró grillserpenyőben oldalanként 2–3 percig sütöd, amíg karamellizálódik.',
      'Ollóval falatnyi darabokra vágod, megszórod szezámmaggal.',
      'Salátalevélbe tekerve, rizzsel, kimchivel és gochujanggal kevert szójaszósszal (ssamjang) tálalod.'
    ]
  },
  {
    id: 'pr_pernil', name: 'Pernil (Puerto Ricó-i fokhagymás-oregánós sült sertéslapocka)', cuisine: 'karibi', country: 'PR', rank: 75,
    meal: ['ebed', 'vacsora'], time: 330, servings: 8,
    desc: 'Fokhagymás, oregánós, citrusos pácban egy éjszakát érlelt sertéslapocka, lassan sütve, amíg a hús omlós és a bőre (cuerito) ropogós.',
    about: 'Puerto Rico karácsonyi és ünnepi étele, a pernil nélkül nincs Nochebuena. A hús alá a pácot mélyen bevágott zsebekbe dörzsölik, és órákig sütik; a ropogós bőrért valósággal verekszik a család.',
    tip: 'A pácot a bőr alá és a húsba vágott zsebekbe is dörzsöld bele, ne csak kívülre: így minden falat ízes lesz.',
    ing: [{ k: 'sertes', a: '3 kg bőrös sertéslapocka vagy comb' }, { k: 'fokhagyma', a: '2 fej' }, { k: 'narancs', a: '1 db' }, { k: 'citrom', a: '2 lime' },
      { k: 'olaj', a: '4 ek' }, { k: 'ecet', a: '2 ek' }, { k: 'fuszerek', a: '2 ek szárított oregánó, 1 tk kömény, 1 tk pirospaprika' }, { k: 'so', a: '2 ek' }, { k: 'bors', a: '1 ek' },
      { k: 'rizs', a: '50 dkg (arroz con gandules: rizs borsóval)', opt: true }, { k: 'borso', a: '30 dkg', opt: true }],
    steps: [
      'A fokhagymát a sóval, a borssal, az oregánóval, a köménnyel és a paprikával mozsárban pépesre töröd, majd hozzákevered az olajat, az ecetet, a narancs és a lime-ok levét.',
      'A bőrt óvatosan leválasztod a hús egyik széléről, mint egy fedelet (nem teljesen). A húsba éles késsel mély bevágásokat ejtesz.',
      'A pácot a vágásokba, a bőr alá és a hús minden részére alaposan bedörzsölöd, a bőrt visszahajtod, és a bőrt csak sóval dörzsölöd be. Lefedve egy éjszakára, de akár két napra hűtőbe teszed.',
      'Egy tepsibe teszed bőrrel felfelé, 2 dl vizet öntesz alá, fóliával lefeded, és 160 fokon 4 órát sütöd.',
      'A fóliát leveszed, a sütőt 220 fokra kapcsolod, és 30–45 percig sütöd, amíg a bőr ropogós és hólyagos.',
      '20 percig pihenteted, majd a húst tépve-szeletelve, a ropogós bőrrel és a szafttal, borsós rizzsel tálalod.'
    ]
  },
  {
    id: 'it_fritto_misto', name: 'Fritto misto di pesce (olasz vegyes sült hal és tenger gyümölcsei)', cuisine: 'olasz', country: 'IT', rank: 77,
    meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Lisztbe, darába forgatott, könnyű, ropogósra sült tintahal, garnéla, kis halak és cukkini, citrommal és sóval, papírtölcsérben.',
    about: 'A tengerparti Olaszország, Velencétől Nápolyig, mindenütt máshogy készíti, de a lényeg közös: a nap fogása, nagyon friss olajban, egyszerű lisztbundában. Ligúriában és Velencében papírtölcsérben árulják az utcán.',
    tip: 'Ne használj tojást: csak liszt és egy kevés durumdara kell. A tenger gyümölcseit sütés előtt közvetlenül forgasd bele, hogy ne nedvesedjen át a bunda.',
    ing: [{ k: 'tenger', a: '40 dkg tintahal' }, { k: 'garnela', a: '30 dkg' }, { k: 'hal', a: '30 dkg kis halak (szardella, keszeg) vagy fehér filé' }, { k: 'cukkini', a: '1 db', opt: true },
      { k: 'liszt', a: '10 dkg' }, { k: 'griz', a: '5 dkg (durumdara)' }, { k: 'olaj', a: 'bő olaj (napraforgó vagy földimogyoró)' }, { k: 'citrom', a: '2 db' },
      { k: 'so', a: 'pelyhes tengeri só' }, { k: 'zoldfuszer', a: 'zsálya- vagy petrezselyemlevél', opt: true }],
    steps: [
      'A tintahalat 1 cm-es karikákra, a csápjait kis csokrokra vágod. A garnélát (ha akarod) a farkánál meghagyva megtisztítod. A halakat megtisztítod, a filét csíkokra vágod. A cukkinit vékony hasábokra vágod.',
      'Mindent papírtörlővel alaposan szárazra törölsz.',
      'Az olajat egy mély lábasban 180 fokra hevíted. A lisztet és a darát egy tálban összekevered.',
      'Adagonként beleforgatod a tenger gyümölcseit és a zöldséget a lisztbe, lerázod a felesleget, és 1,5–2 perc alatt halvány aranyszínűre sütöd. Ne süss egyszerre túl sokat.',
      'Papírtörlőre szeded, azonnal megsózod, és forrón, citromcikkekkel tálalod.'
    ]
  },
  {
    id: 'us_burnt_ends', name: 'Burnt ends (karamellizált BBQ marhaszegy-kockák Kansas City módra)', cuisine: 'amerikai', country: 'US', rank: 78,
    meal: ['ebed', 'vacsora'], time: 540, servings: 6,
    desc: 'A marhaszegy zsírosabb, vastag végéből vágott kockák, lassan sütve, majd BBQ szósszal és barna cukorral ragacsosra karamellizálva.',
    about: 'Kansas City barbecue-boltjaiban a brisket kemény, kérges végeit eredetileg ingyen adták a sorban állóknak. Az 1970-es évektől lett belőlük keresett különlegesség: „húscukorka”, ahogy az amerikaiak hívják.',
    tip: 'A szegy vastagabb, zsírosabb végét (point) kérd a hentestől: a sovány rész kiszárad, a zsíros rész viszont vajpuha marad a második sütésben is.',
    ing: [{ k: 'marha', a: '2 kg marhaszegy (a vastag, zsíros vége)' }, { k: 'so', a: '2 ek durva' }, { k: 'bors', a: '2 ek durvára tört' }, { k: 'cukor', a: '4 ek barna' },
      { k: 'paradicsomszosz', a: '2,5 dl BBQ szósz (vagy ketchup + 1 ek almaecet + 1 ek méz)' }, { k: 'vaj', a: '4 dkg' }, { k: 'mez', a: '2 ek' },
      { k: 'orolt_paprika', a: '1 ek füstölt' }, { k: 'fuszerek', a: '1 tk fokhagymapor, 1 tk hagymapor' }, { k: 'kenyer', a: 'fehér kenyér tálaláshoz' }, { k: 'uborka', a: 'savanyú uborka' }],
    steps: [
      'A sót, a borsot, a paprikát, a fokhagyma- és hagymaport és 1 ek barna cukrot összekevered, és a húst minden oldalán vastagon bedörzsölöd vele.',
      'Füstölőben 120 fokon, vagy sütőben rácson, vizes tepsi fölött 120 fokon 5–6 órán át sütöd, amíg a belseje 85 fokos és a kérge sötét.',
      'Kicsit hűlni hagyod, majd 3 cm-es kockákra vágod.',
      'A kockákat egy alufólia tálcába vagy tepsibe teszed, rászórod a maradék barna cukrot, hozzáadod a vajat darabokban, a mézet és a BBQ szósz kétharmadát, és jól összeforgatod.',
      'Fedő nélkül, 130 fokon még 1,5–2 órán át sütöd, félóránként átforgatva, amíg ragacsos, fényes és vajpuha. Az utolsó 15 percben a maradék szósszal kened.',
      'Fehér kenyérrel, savanyú uborkával és nyers hagymával tálalod.'
    ]
  },
  {
    id: 'ir_kabab_torsh', name: 'Kabab torsh (savanyú gránátalmás-diós pácolt marhanyárs)', cuisine: 'azsiai', country: 'IR', rank: 79,
    meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Gránátalmaszirupos, darált diós, fokhagymás-zöldfűszeres pácban érlelt marhakockák, grillen sütve, sáfrányos rizzsel.',
    about: 'Észak-Irán, a Kaszpi-tenger menti Gilán tartomány kebabja, ahol a gránátalma és a dió terem. A neve „savanyú kebabot” jelent: a pác édes-savanyú, mély ízét a gránátalma-melasz és a dió adja.',
    tip: 'A gránátalmaszirup (melasz) jól elzárva hónapokig eláll, és salátaöntetbe is tökéletes. Ha nincs, sűrűre forralt gránátalmalé és kevés citromlé is megteszi.',
    ing: [{ k: 'marha', a: '80 dkg bélszín vagy hátszín' }, { k: 'magvak', a: '10 dkg dió' }, { k: 'fuszerek', a: '4 ek gránátalmaszirup (melasz), 1 csipet sáfrány' }, { k: 'fokhagyma', a: '4 gerezd' },
      { k: 'zoldfuszer', a: 'petrezselyem, menta, koriander' }, { k: 'olaj', a: '3 ek olívaolaj' }, { k: 'rizs', a: '35 dkg basmati' }, { k: 'vaj', a: '3 dkg' },
      { k: 'paradicsom', a: '4 db (nyársra)' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A diót egy száraz serpenyőben megpirítod, majd a fokhagymával, a zöldfűszerekkel, a gránátalmasziruppal és az olajjal durva pasztává turmixolod. Sózod, borsozod.',
      'A húst 3–4 cm-es kockákra vágod, beleforgatod a pácba, és legalább 4 órára, inkább egy éjszakára hűtőbe teszed.',
      'A rizst megmosod, 30 percig áztatod, majd sós vízben 6 percig főzöd, és leszűröd. A lábas aljára vajat teszel, visszateszed a rizst, és fedő alatt (a fedőt konyharuhába csavarva) kis lángon 30 percig gőzölöd. A tetejére sáfrányos vizet csorgatsz.',
      'A húst nyársakra fűzöd, a paradicsomot külön nyársra.',
      'Faszénen vagy forró grillserpenyőben a húst oldalanként 2–3 percig sütöd, hogy belül rózsaszín maradjon.',
      'A sáfrányos rizzsel, sült paradicsommal és friss zöldfűszerekkel tálalod.'
    ]
  },
  {
    id: 'vn_bun_bo_nam_bo', name: 'Bún bò Nam Bộ (dél-vietnámi marhás rizstészta-saláta)', cuisine: 'vietnami', country: 'VN', rank: 81,
    meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Langyos rizstészta tálban, rajta citromfüves pirított marhahús, friss saláta, zöldfűszerek, babcsíra, pörkölt mogyoró, sült hagyma és édes-savanyú halszószos öntet.',
    about: 'Nevével ellentétben nem délen, hanem Hanoiban született, a déli (Nam Bộ) ételek iránti rajongásból. A tészta, a meleg hús és a friss, hideg zöldek keveréke a vietnámi konyha egyensúlyáról szól.',
    tip: 'A húst nagyon forró wokban, kis adagokban süsd, hogy megpiruljon, és ne főjön a saját levében.',
    ing: [{ k: 'marha', a: '40 dkg hátszín vagy bélszín' }, { k: 'rizsteszta', a: '30 dkg vékony (bún)' }, { k: 'salata', a: '1 fej' }, { k: 'babcsira', a: '15 dkg' },
      { k: 'uborka', a: '1 db' }, { k: 'zoldfuszer', a: 'menta, thai bazsalikom, koriander' }, { k: 'magvak', a: '5 dkg pörkölt földimogyoró' }, { k: 'hagyma', a: '4 mogyoróhagyma' },
      { k: 'fokhagyma', a: '3 gerezd' }, { k: 'halszosz', a: '5 ek' }, { k: 'citrom', a: '2 lime' }, { k: 'cukor', a: '3 ek' }, { k: 'chilipaprika', a: '1 piros' },
      { k: 'olaj', a: '4 ek' }, { k: 'fuszerek', a: '2 szál citromfű' }],
    steps: [
      'A húst vékony, falatnyi szeletekre vágod, és összekevered a nagyon apróra vágott citromfűvel, 1 gerezd zúzott fokhagymával, 1 ek halszósszal és 1 tk cukorral. 20 percig pácolod.',
      'Az öntethez 2 ek cukrot 1 dl langyos vízben feloldasz, hozzáadod a maradék halszószt, a lime-ok levét, a maradék zúzott fokhagymát és a felaprított chilit.',
      'A mogyoróhagymát vékonyra szeleteled, és 3 ek olajon ropogósra sütöd. A mogyorót durvára vágod.',
      'A rizstésztát a csomagolás szerint kifőzöd, hideg vízzel leöblíted, és lecsöpögteted.',
      'Egy wokban 1 ek olajat nagyon forróra hevítesz, a húst kis adagokban 1–2 perc alatt megpirítod.',
      'A tálak aljára salátát, uborkacsíkot, babcsírát és zöldfűszereket teszel, rá a tésztát, majd a meleg húst. Megszórod mogyoróval és sült hagymával, és az öntettel bőven meglocsolod.'
    ]
  },
  // ================= 82–100 =================
  {
    id: 'cn_peking_duck', name: 'Pekingi kacsa (otthoni változat palacsintával és hoisinnal)', cuisine: 'kinai', country: 'CN', rank: 82,
    meal: ['ebed', 'vacsora'], time: 240, servings: 4,
    desc: 'Mézes-ecetes mázzal kezelt, szárított bőrű, ropogósra sült kacsa, vékony palacsintában, uborkával, újhagymával és hoisin szósszal.',
    about: 'A császári Peking konyhájából való, a Ming-dinasztia idejéből; a híres pekingi éttermekben a szakács az asztal mellett szeleteli a lakkszerűen fénylő bőrt. Hagyományosan előbb a bőrt eszik cukorba mártva, aztán a húst palacsintában.',
    tip: 'A titok a száraz bőr: forrázás és mázolás után legalább 24 órán át szárítsd a kacsát a hűtőben, letakaratlanul, rácson.',
    ing: [{ k: 'kacsa', a: '1 egész kacsa (2–2,5 kg)' }, { k: 'mez', a: '3 ek' }, { k: 'ecet', a: '2 ek rizsecet' }, { k: 'szojaszosz', a: '2 ek' }, { k: 'liszt', a: '25 dkg (palacsintához)' },
      { k: 'olaj', a: '2 ek szezámolaj' }, { k: 'uborka', a: '1 db' }, { k: 'ujhagyma', a: '1 csokor' }, { k: 'paradicsomszosz', a: '1 dl hoisin szósz' },
      { k: 'fuszerek', a: '1 tk ötfűszer-keverék, 2 csillagánizs' }, { k: 'gyomber', a: '3 cm' }, { k: 'so', a: '1 ek' }],
    steps: [
      'A kacsát kívül-belül megtörlöd. A belsejét bedörzsölöd a sóval, az ötfűszerrel, és beleteszed a csillagánizst, a szeletelt gyömbért és 2 szál újhagymát.',
      'A kacsát rácsra teszed, és lassan, kanalanként forrásban lévő vízzel leöntöd minden oldalán, hogy a bőre megfeszüljön. A mézet, az ecetet és a szóját 1 dl forró vízzel elkevered, és a bőrt többször bekened vele.',
      'Letakaratlanul, rácson 24 órára (de legalább egy éjszakára) a hűtőbe teszed, hogy a bőr teljesen kiszáradjon.',
      'Mellével felfelé rácsra teszed, alá vizes tepsi kerül. 160 fokon 1,5 órát sütöd, majd 220 fokon még 15–20 percig, amíg a bőre mélybarna, ropogós.',
      'A palacsintához a lisztet 1,5 dl forró vízzel tésztává gyúrod, 30 percig pihenteted. 20 kis golyót formázol, kettőt egymásra teszel szezámolajjal megkenve közöttük, vékonyra nyújtod, száraz serpenyőben mindkét oldalukat 30 mp-ig sütöd, majd szétválasztod.',
      'A bőrt és a húst vékony szeletekre vágod. A palacsintára hoisint kensz, ráteszed a kacsát, uborka- és újhagymacsíkot, és feltekered.'
    ]
  },
  {
    id: 'in_shahi_paneer', name: 'Shahi paneer (krémes, kesudiós-paradicsomos paneer curry)', cuisine: 'indiai', country: 'IN', rank: 85,
    meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Selymes, enyhén édes, kesudiós-tejszínes paradicsomszósz puha paneerkockákkal, kardamommal és garam masalával. Naannal.',
    about: 'A „királyi paneer” a mogul udvari konyhából ered, ahol a gazdag, diós-tejszínes szószok jelezték a vendéglátó rangját. Észak-Indiában lakodalmak és ünnepek kedvelt vegetáriánus fogása.',
    tip: 'A paneert sütés után áztasd 10 percig meleg sós vízben: így puha, szivacsos marad, és jobban magába szívja a szószt.',
    ing: [{ k: 'sajt', a: '40 dkg paneer (vagy halloumi)' }, { k: 'paradicsom', a: '4 db érett' }, { k: 'hagyma', a: '1 fej' }, { k: 'magvak', a: '5 dkg kesudió' },
      { k: 'gyomber', a: '3 cm' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'tejszin', a: '1,5 dl' }, { k: 'joghurt', a: '1 dl', opt: true }, { k: 'vaj', a: '4 dkg (ghí)' },
      { k: 'cukor', a: '1 tk' }, { k: 'fuszerek', a: '4 zöld kardamom, 1 tk garam masala, 1 tk kashmiri chilipor, 1 tk szárított görögszéna-levél (kasuri methi)' },
      { k: 'so', a: 'ízlés szerint' }, { k: 'kenyer', a: 'naan tálaláshoz' }],
    steps: [
      'A kesudiót 15 percre forró vízbe áztatod.',
      'A hagymát, a paradicsomot, a gyömbért és a fokhagymát durvára vágod, és 2 dl vízzel 15 percig puhára főzöd. A kesudióval együtt nagyon simára turmixolod.',
      'Egy lábasban a ghín fél percig pirítod a megtört kardamomot, hozzáadod a chiliport, majd a turmixolt szószt. 10 percig főzöd kis lángon, amíg a zsír kiválik a szélén.',
      'A paneert kockákra vágod, kevés ghín körben megpirítod, majd meleg sós vízbe teszed.',
      'A szószba kevered a tejszínt (és a joghurtot), a cukrot, a garam masalát és a tenyereid között morzsolt görögszéna-levelet. Sózod.',
      'Belekevered a lecsöpögtetett paneert, 3 percig együtt főzöd, és naannal vagy rizzsel tálalod.'
    ]
  },
  {
    id: 'ge_mtsvadi', name: 'Mtsvadi (grúz szőlővenyigén sült sertésnyárs)', cuisine: 'europai', country: 'GE', rank: 86,
    meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Nagy darabokban, csak sóval, borssal és hagymával érlelt sertés- vagy borjúnyárs, parázson sütve, gránátalmalével, lila hagymával és tkemali szilvaszósszal.',
    about: 'A grúz supra, az ünnepi lakoma elmaradhatatlan húsa. Kahetiában szőlővenyige parazsán sütik, ami finom, gyümölcsös füstöt ad. A grúzok szerint a jó mtsvadihoz nem kell pác, csak jó hús.',
    tip: 'Szilvaszósz (tkemali) helyett aszalt szilvát főzz össze fokhagymával, korianderrel és egy kis ecettel, és turmixold le.',
    ing: [{ k: 'sertes', a: '1 kg tarja' }, { k: 'hagyma', a: '3 lila' }, { k: 'bor', a: '1 dl száraz fehér- vagy vörösbor', opt: true }, { k: 'citrom', a: '½ db (vagy gránátalmalé)' },
      { k: 'zoldfuszer', a: 'koriander és kapor' }, { k: 'fuszerek', a: 'tkemali szilvaszósz (vagy szilvalekvár + fokhagyma + ecet)' }, { k: 'kenyer', a: 'lepény tálaláshoz' },
      { k: 'so', a: '2 tk' }, { k: 'bors', a: '2 tk frissen őrölt' }],
    steps: [
      'A húst 5 cm-es kockákra vágod. Egy hagymát vastag karikákra vágsz, a húshoz adod a sóval, a borssal és a borral, összegyúrod, és legalább 2 órát (vagy egy éjszakát) érleled.',
      'A húst a hagyma nélkül nyársakra fűzöd, a darabok szorosan egymás mellett legyenek.',
      'Erős, de lánghoz nem érő parázs fölött (vagy forró grillserpenyőben) forgatva 15–20 percig sütöd, amíg kívül pirult, belül szaftos.',
      'A maradék lila hagymát vékony karikákra vágod, és citromlével vagy gránátalmalével meglocsolod.',
      'A húst tálra teszed, rászórod a hagymát és a zöldfűszereket, és lepénnyel, szilvaszósszal tálalod.'
    ]
  },
  {
    id: 'tr_pacanga', name: 'Paçanga böreği (pasztramis-sajtos ropogós yufka tekercs)', cuisine: 'torok', country: 'TR', rank: 87,
    meal: ['reggeli', 'ebed', 'vacsora'], time: 35, servings: 4,
    desc: 'Vékony yufka- vagy réteslapba csavart pasztrami, kaşar sajt, paprika és paradicsom, aranybarnára sütve. Meze és gyors vacsora.',
    about: 'Az isztambuli meyhanék (borozók) meze-asztalának forró fogása, a város egykori örmény és görög közösségeinek konyhájából. A pasztırma, a fűszerkéreggel érlelt marhahús, adja a karakteres ízét.',
    tip: 'Pasztırma helyett jó minőségű pastrami vagy bresaola is megteszi. A tekercseket sütés előtt egy órával akár el is készítheted.',
    ing: [{ k: 'reteslap', a: '4 lap yufka vagy 8 réteslap' }, { k: 'sonka', a: '15 dkg pasztırma vagy pastrami' }, { k: 'sajt', a: '15 dkg kaşar vagy trappista' },
      { k: 'paprika', a: '2 hegyes zöld' }, { k: 'paradicsom', a: '1 db' }, { k: 'tojas', a: '1 db' }, { k: 'tej', a: '½ dl' }, { k: 'olaj', a: 'bő olaj a sütéshez' }],
    steps: [
      'A paprikát és a paradicsomot (magjától megtisztítva) apró kockákra, a pasztırmát vékony csíkokra vágod, a sajtot lereszeled. Összekevered.',
      'A yufka lapokat negyedekre (réteslapot kettéhajtva) háromszögekre vágod. A tojást a tejjel felvered.',
      'A lapokat megkened a tojásos tejjel, a széles szélükre egy csík tölteléket teszel, behajtod az oldalát, és szorosan, szivarformára feltekered. A végét tojással ragasztod.',
      'Bő, forró olajban 2–3 perc alatt aranybarnára sütöd (vagy olajjal megkenve 200 fokos sütőben 15 percig).',
      'Papírtörlőn lecsöpögteted, és forrón, zöld salátával, savanyúsággal tálalod.'
    ]
  },
  {
    id: 'us_memphis_ribs', name: 'Memphisi száraz fűszeres sertésoldalas (dry rub ribs)', cuisine: 'amerikai', country: 'US', rank: 88,
    meal: ['ebed', 'vacsora'], time: 300, servings: 4,
    desc: 'Paprikás, fokhagymás, barna cukros fűszerkeverékkel bedörzsölt sertésoldalas, órákig lassan sütve, almaecetes locsolóval, szósz nélkül.',
    about: 'Memphis, Tennessee a sertés-barbecue városa: itt a bordát tradicionálisan „szárazon”, csak fűszerkéreggel tálalják, a szósz legfeljebb mellé jár. A Memphis in May grillversenyét a világ legnagyobb barbecue-fesztiváljaként tartják számon.',
    tip: 'A borda belső oldaláról húzd le a vékony hártyát egy papírtörlővel megfogva: így a fűszer átjárja a húst, és puhább lesz.',
    ing: [{ k: 'sertes', a: '2 kg sertésoldalas (2 egész borda)' }, { k: 'orolt_paprika', a: '3 ek (fele füstölt)' }, { k: 'cukor', a: '3 ek barna' }, { k: 'ecet', a: '1 dl almaecet' },
      { k: 'mustar', a: '2 ek sárga mustár' }, { k: 'fuszerek', a: '1 ek fokhagymapor, 1 ek hagymapor, 1 tk kömény, 1 tk oregánó, 1 tk cayenne' }, { k: 'so', a: '1 ek' }, { k: 'bors', a: '1 ek' },
      { k: 'kaposzta', a: '½ fej (káposztasalátához)', opt: true }],
    steps: [
      'A bordák belső oldaláról lehúzod a hártyát. Vékonyan megkened mustárral (ez ragasztja meg a fűszert).',
      'A paprikát, a cukrot, a sót, a borsot és a többi fűszert összekevered. Kétharmadával a bordákat mindenhol vastagon bedörzsölöd, a maradékot félreteszed.',
      'Füstölőben vagy fedett grillen indirekt hővel, vagy sütőben rácson 120 fokon 4–4,5 órát sütöd. Az almaecetet 1 dl vízzel összekevered, és óránként meglocsolod vele a húst.',
      'Akkor jó, ha a borda felemelve meghajlik, és a kéreg megreped rajta.',
      'Sütés végén a félretett fűszerkeverékkel még egyszer megszórod, 10 percig pihenteted, és csontonként szétvágod. Káposztasalátával tálalod.'
    ]
  },
  {
    id: 'ge_khachapuri', name: 'Adzsari hacsapuri (csónak alakú sajtos lepény tojással)', cuisine: 'europai', country: 'GE', rank: 91,
    meal: ['reggeli', 'ebed', 'vacsora'], time: 120, servings: 4,
    desc: 'Csónak formájú, puha kelt tészta olvadt, sós sajttal töltve, a közepén sütés végén beleütött tojással és egy darab vajjal. Kézzel, tunkolva eszik.',
    about: 'Grúzia nemzeti étele, minden régiónak saját változata van. A Fekete-tenger menti Adzsária csónak alakú hacsapurija a tengert és a napot jelképezi: a sajt a tenger, a tojássárgája a nap.',
    tip: 'A grúz imeruli és szulguni sajt helyett keverj össze mozzarellát és fetát (vagy trappistát és túrót): így lesz egyszerre olvadós és sós.',
    ing: [{ k: 'liszt', a: '50 dkg' }, { k: 'eleszto', a: '1 tasak szárított' }, { k: 'tej', a: '3 dl langyos' }, { k: 'cukor', a: '1 tk' }, { k: 'olaj', a: '2 ek' },
      { k: 'sajt', a: '40 dkg mozzarella' }, { k: 'feta', a: '20 dkg' }, { k: 'tojas', a: '5 db (4 + 1 a kenéshez)' }, { k: 'vaj', a: '8 dkg' }, { k: 'so', a: '1 tk' }],
    steps: [
      'A lisztet összekevered az élesztővel, a cukorral és a sóval, hozzáadod a langyos tejet és az olajat, és sima, puha tésztává dagasztod. Letakarva 1 órát kelesztsz.',
      'A sajtokat lereszeled és összemorzsolod, egy kevés vízzel vagy tejjel krémesebbé kevered.',
      'A tésztát 4 részre osztod, mindegyiket ovális lappá nyújtod. A két hosszanti szélét befelé tekered, a végeit összecsípve csónakot formázol.',
      'A csónakokat sütőpapíros tepsire teszed, megtöltöd a sajttal, a széleket felvert tojással megkened.',
      '230 fokos sütőben 12–15 percig sütöd, amíg a tészta aranybarna és a sajt bugyog.',
      'Kiveszed, a sajt közepébe mélyedést nyomsz, beleütsz egy-egy tojást, és még 2–3 percig sütöd, amíg a fehérje épp megdermed. Egy-egy darab vajjal tálalod, és az asztalnál összekevered a sajtot a tojással.'
    ]
  },
  {
    id: 'pt_polvo_lagareiro', name: 'Polvo à lagareiro (sült polip sok olívaolajjal és ütött krumplival)', cuisine: 'portugal', country: 'PT', rank: 93,
    meal: ['ebed', 'vacsora'], time: 120, servings: 4,
    desc: 'Puhára főzött, majd sütőben megsütött polipkarok, bőséges fokhagymás olívaolajjal leöntve, héjában sült, „megütött” kisburgonyával.',
    about: 'A „présház mestere” módra: a lagareiro az olajütő malom mestere, aki az első, legjobb olajat kapta. A portugál karácsonyeste és a tengerparti vendéglők kedvence, ahol az olívaolaj nem fűszer, hanem a szósz maga.',
    tip: 'A polipot puhítja, ha előtte egy éjszakára lefagyasztod. Főzés közben ne sózd: a saját sója bőven elég.',
    ing: [{ k: 'tenger', a: '1,5 kg polip (lehet fagyasztott)' }, { k: 'krumpli', a: '1 kg apró, újkrumpli' }, { k: 'fokhagyma', a: '8 gerezd' }, { k: 'olaj', a: '2 dl extra szűz olívaolaj' },
      { k: 'hagyma', a: '1 fej' }, { k: 'zoldfuszer', a: 'petrezselyem' }, { k: 'fuszerek', a: '1 babérlevél' }, { k: 'so', a: 'durva só' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A felengedett polipot egy nagy fazékban a félbevágott hagymával és a babérlevéllel, víz nélkül (a saját levében), fedő alatt 50–60 percig párolod, amíg egy villa könnyen beleszalad.',
      'Közben a krumplit héjában durva sóval megszórva 200 fokos sütőben 35–40 percig sütöd.',
      'A polipot kiveszed, karjaira vágod, és sütőtálba teszed.',
      'A krumplikat tenyérrel (egy konyharuhán át) kicsit szétnyomod, és a polip köré teszed.',
      'A fokhagymát vékonyra szeleteled, és az olajjal együtt kis lángon 3–4 percig melegíted, amíg illatos, de nem barna. A polipra és a krumplira öntöd.',
      '220 fokos sütőben 15 percig sütöd, amíg a polip széle megpirul. Petrezselyemmel, borssal tálalod.'
    ]
  },
  {
    id: 'gr_chtapodi', name: 'Chtapodi sti schara (görög grillezett polip)', cuisine: 'gorog', country: 'GR', rank: 94,
    meal: ['ebed', 'vacsora'], time: 100, servings: 4,
    desc: 'Puhára előfőzött polipkarok parázson ropogósra pirítva, olívaolajjal, vörösborecettel, oregánóval és citrommal. Ouzo mellé.',
    about: 'A görög szigetek tavernáinak jelképe: nyáron a halászok a kikötőben szárítják a polipot kötélen, mielőtt a grillre teszik. Ouzóval vagy tsipouróval eszik, meze-ként.',
    tip: 'A grillen csak 2–3 percig süsd oldalanként: a polip már puha, a cél csak a füstös, ropogós felület.',
    ing: [{ k: 'tenger', a: '1,2 kg polip' }, { k: 'olaj', a: '1 dl extra szűz olívaolaj' }, { k: 'ecet', a: '3 ek vörösborecet' }, { k: 'citrom', a: '1 db' },
      { k: 'fokhagyma', a: '1 gerezd' }, { k: 'fuszerek', a: '2 tk szárított oregánó, 1 babérlevél, 5 szem bors' }, { k: 'bor', a: '1 dl vörösbor', opt: true }, { k: 'so', a: 'csipet' }],
    steps: [
      'A polipot (előzőleg fagyasztva és felengedve) egy fazékba teszed a borral, a babérlevéllel és a borssal, víz nélkül, és fedő alatt kis lángon 45–60 percig párolod, amíg puha.',
      'Hagyod a levében kihűlni, majd karjaira vágod, és papírtörlővel szárazra törlöd.',
      'Az olaj felét összekevered az ecettel, a zúzott fokhagymával és az oregánóval. A karokat a pác felével bekened.',
      'Nagyon forró grillen vagy grillserpenyőben oldalanként 2–3 percig sütöd, amíg megpirul.',
      'Falatnyi darabokra vágod, meglocsolod a maradék páccal és citromlével, megszórod oregánóval, és azonnal tálalod.'
    ]
  },
  {
    id: 'es_gambas_plancha', name: 'Gambas a la plancha (sóval vaslapon sült garnéla)', cuisine: 'spanyol', country: 'ES', rank: 95,
    meal: ['ebed', 'vacsora'], time: 15, servings: 4,
    desc: 'Egész, héjas nagy garnéla forró vaslapon durva sóval sütve, olívaolajjal, fokhagymás-petrezselymes olajjal és citrommal.',
    about: 'A spanyol tapasbárok egyik legegyszerűbb és legkedveltebb fogása, Andalúziától Katalóniáig. A plancha, a nagyon forró vaslap néhány perc alatt megsüti a garnélát, a héj pedig megvédi a szaftos húst.',
    tip: 'Hagyd rajta a fejét és a héját: a fejben lévő levet szívd ki evés közben, a spanyolok szerint az a legjobb rész.',
    ing: [{ k: 'garnela', a: '80 dkg nagy, egész, héjas (fejjel)' }, { k: 'olaj', a: '6 ek olívaolaj' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'zoldfuszer', a: 'petrezselyem' },
      { k: 'citrom', a: '1 db' }, { k: 'so', a: 'durva tengeri só' }, { k: 'kenyer', a: 'tálaláshoz' }],
    steps: [
      'A fokhagymát és a petrezselymet nagyon apróra vágod, és 4 ek olívaolajjal összekevered.',
      'A garnélát szárazra törlöd, és a maradék olajjal megforgatod.',
      'Egy vaslapot, grillserpenyőt vagy öntöttvas serpenyőt nagyon forróra hevítesz, és bőven megszórod durva sóval.',
      'A garnélákat egy rétegben ráteszed, és oldalanként 1,5–2 percig sütöd, amíg a héj rózsaszín és helyenként megpirul.',
      'Tálra teszed, meglocsolod a fokhagymás-petrezselymes olajjal, és citrommal, kenyérrel tálalod.'
    ]
  },
  {
    id: 'kr_samgyeopsal', name: 'Samgyeopsal (koreai asztali grillezett sertéshas)', cuisine: 'koreai', country: 'KR', rank: 96,
    meal: ['ebed', 'vacsora'], time: 30, servings: 4,
    desc: 'Vastag sertéshas-szeletek az asztalon, rácson vagy serpenyőben sütve, salátalevélbe tekerve fokhagymával, szezámolajos sóval, ssamjanggal és kimchivel.',
    about: 'Dél-Korea péntek esti étele, amit barátokkal, sojuval együtt az asztalra épített grillen sütnek. A neve „háromrétegű húst” jelent, a zsír és a hús váltakozó rétegeire utalva.',
    tip: 'A hús végét a serpenyőben sült kimchi is szeresse: tedd a kimchit a sertéshas zsírjába az utolsó percekben.',
    ing: [{ k: 'sertes', a: '80 dkg bőr nélküli sertéshas, 1 cm vastag szeletekben' }, { k: 'salata', a: '1 fej fejes vagy római saláta' }, { k: 'fokhagyma', a: '1 fej' },
      { k: 'kimchi', a: '30 dkg' }, { k: 'gochujang', a: '2 ek' }, { k: 'paradicsomszosz', a: '1 ek doenjang (szójababpaszta) vagy miso' }, { k: 'olaj', a: '3 ek szezámolaj' },
      { k: 'ujhagyma', a: '3 szál' }, { k: 'chilipaprika', a: '1 zöld', opt: true }, { k: 'rizs', a: 'tálaláshoz' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A ssamjanghoz a gochujangot összekevered a doenjanggal (misóval), 1 ek szezámolajjal és egy zúzott fokhagymával.',
      'Egy kis tálban a maradék szezámolajat összekevered sóval és borssal (gireumjang).',
      'A salátaleveleket megmosod, a maradék fokhagymát szeletekre vágod, az újhagymát vékony csíkokra.',
      'Egy grillserpenyőt vagy asztali grillt felhevítesz, és a hússzeleteket mindkét oldalukon aranybarnára, ropogósra sütöd. Ollóval falatnyi darabokra vágod. A hús zsírjában megpirítod a fokhagymát és a kimchit.',
      'Egy salátalevélbe teszel egy darab húst (amit előtte a sós szezámolajba mártottál), egy kis ssamjangot, pirított fokhagymát, kimchit, újhagymát, összehajtod, és egy falatban megeszed.'
    ]
  },
  {
    id: 'cn_youpo_mian', name: 'Yóupō miàn (forró chiliolajjal leöntött széles tészta)', cuisine: 'kinai', country: 'CN', rank: 97,
    meal: ['ebed', 'vacsora'], time: 30, servings: 2,
    desc: 'Széles, kézzel húzott vagy bolti búzatészta, rajta chilipehely, fokhagyma és újhagyma, amit sistergő forró olajjal leöntenek, majd szójás-ecetes szósszal összeforgatnak.',
    about: 'Shaanxi tartomány, Xi’an jellegzetes tésztaétele; a neve „olajjal leöntött tészta”. Amikor a forró olaj a chilire és a fokhagymára ömlik, a konyhát egyetlen pillanat alatt betölti az illata.',
    tip: 'Az olajat addig hevítsd, amíg épp füstölni kezd: ez kell ahhoz, hogy a chili és a fokhagyma egy szempillantás alatt megpiruljon, de ne égjen meg.',
    ing: [{ k: 'teszta', a: '25 dkg széles búzatészta (vagy pappardelle)' }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'ujhagyma', a: '3 szál' }, { k: 'chilipaprika', a: '2 ek chilipehely' },
      { k: 'szojaszosz', a: '3 ek világos' }, { k: 'ecet', a: '2 ek fekete rizsecet (vagy balzsamecet)' }, { k: 'olaj', a: '6 ek' }, { k: 'babcsira', a: '10 dkg', opt: true },
      { k: 'kaposzta', a: 'pár levél pak choi', opt: true }, { k: 'fuszerek', a: '1 tk őrölt szecsuáni bors, ½ tk kömény' }, { k: 'cukor', a: '½ tk' }, { k: 'so', a: 'csipet' }],
    steps: [
      'A fokhagymát apróra vágod, az újhagymát karikázod. A szóját, az ecetet és a cukrot összekevered.',
      'A tésztát bő sós vízben kifőzöd, az utolsó percben a zöldeket is beleteszed. Leszűröd, és mély tálba teszed.',
      'A tészta tetejére halmozod a fokhagymát, az újhagymát, a chilipelyhet, a szecsuáni borsot, a köményt és egy csipet sót.',
      'Az olajat egy kis lábasban addig hevíted, amíg épp füstölni kezd, majd óvatosan, egyszerre ráöntöd a fűszerekre. Sisteregni fog.',
      'Ráöntöd a szójás-ecetes szószt, és alaposan összeforgatod. Azonnal tálalod.'
    ]
  },
  {
    id: 'mx_sopa_lima', name: 'Sopa de lima (yucatáni lime-os csirkeleves)', cuisine: 'mexikoi', country: 'MX', acat: 'leves', rank: 99,
    meal: ['ebed', 'vacsora'], time: 70, servings: 4,
    desc: 'Tiszta, illatos csirkeleves tépett hússal, paradicsommal, fahéjas-szegfűszeges fűszerezéssel és sok lime-mal, ropogós tortillacsíkokkal.',
    about: 'Yucatán, a maja félsziget leveséről van szó, amit a helyi, keserédes illatú lima agria citrusfélével főznek. A régió fűszerezése (fahéj, szegfűszeg, oregánó) a spanyol és a libanoni bevándorlók hatását is őrzi.',
    tip: 'A lime héját is főzd bele néhány percre, de ne tovább, különben keserű lesz.',
    ing: [{ k: 'csirkecomb', a: '80 dkg' }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'paradicsom', a: '2 db' }, { k: 'paprika', a: '1 zöld' },
      { k: 'citrom', a: '4 lime (1 a levesbe, 3 tálaláshoz)' }, { k: 'tortilla', a: '4 db kukoricatortilla' }, { k: 'chilipaprika', a: '1 habanero vagy jalapeño', opt: true },
      { k: 'zoldfuszer', a: 'koriander' }, { k: 'olaj', a: 'sütéshez' }, { k: 'fuszerek', a: '1 rúd fahéj, 3 szegfűszeg, 1 tk oregánó, 4 szem szegfűbors' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A csirkét 2 liter vízben a fél hagymával, 2 gerezd fokhagymával, a fahéjjal, a szegfűszeggel, a szegfűborssal és sóval 40 percig főzöd. A húst kiveszed, tépkeded, a levét leszűröd.',
      'A maradék hagymát, fokhagymát, paprikát és paradicsomot apróra vágod, és egy lábasban kevés olajon 8 percig párolod.',
      'Felöntöd az alaplével, hozzáadod az oregánót és a tépett csirkét, és 10 percig főzöd.',
      'Belefacsarsz egy lime-ot, és pár szelet lime-héjat is beleteszel 3 percre, majd kiveszed.',
      'A tortillákat vékony csíkokra vágod, és forró olajban ropogósra sütöd.',
      'A levest tányérokba mered, a tetejére tortillacsíkot, koriandert, lime-szeletet és, ha szereted, apróra vágott chilit teszel.'
    ]
  },
  {
    id: 'pt_sopa_pedra', name: 'Sopa da pedra (almeirimi „kőleves” babbal és füstölt húsokkal)', cuisine: 'portugal', country: 'PT', acat: 'leves', rank: 100,
    meal: ['ebed', 'vacsora'], time: 150, servings: 6,
    desc: 'Sűrű, laktató leves vörösbabbal, krumplival, chouriço kolbásszal, füstölt hassal, sertésfüllel vagy oldalassal és korianderrel. A tányérba egy tiszta kő kerül.',
    about: 'A Lisszabon melletti Almeirim levese a kőleves ismert népmeséjéből született: a vándor szerzetes egy kővel kezdett „levest főzni”, és a kíváncsi háziasszonytól apránként mindent megkapott hozzá. A kő ma is ott van a tányér alján.',
    tip: 'A babot előző este áztasd be. A füstölt húsokat egyben főzd, és csak a végén vágd fel, így nem esnek szét.',
    ing: [{ k: 'bab', a: '40 dkg vörösbab (szárított)' }, { k: 'kolbasz', a: '1 chouriço vagy 25 dkg csípős kolbász' }, { k: 'fustolthus', a: '30 dkg füstölt oldalas vagy hasaalja' },
      { k: 'szalonna', a: '15 dkg' }, { k: 'krumpli', a: '50 dkg' }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'repa', a: '1 db' },
      { k: 'zoldfuszer', a: '1 csokor koriander' }, { k: 'fuszerek', a: '2 babérlevél, 1 tk pirospaprika' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A babot egy éjszakára beáztatod, majd leszűröd.',
      'Egy nagy fazékba teszed a babot, a füstölt húst, a szalonnát, a kolbászt, a babérlevelet és 3 liter vizet, és kis lángon 1,5 órán át főzöd, amíg a bab puha. A habot közben leszeded.',
      'A húsokat kiveszed, és falatnyi darabokra vágod.',
      'A fazékba teszed a kockázott krumplit, a karikázott répát, az apróra vágott hagymát és fokhagymát, a pirospaprikát, és 20 percig főzöd.',
      'Visszateszed a húsokat, sózod, borsozod, és bő apróra vágott korianderrel megszórod.',
      'Tálaláskor (a hagyomány kedvéért) egy alaposan megmosott, kifőzött kis követ tehetsz a tányér aljára.'
    ]
  },
]);

App.HARD_RECIPES = (App.HARD_RECIPES || []).concat(['it_tajarin', 'us_texas_brisket', 'jp_ramen', 'jp_nigiri', 'pt_leitao', 'cn_peking_duck', 'us_burnt_ends',
  'es_arroz_bogavante', 'it_pappardelle_cinghiale', 'cl_cordero_palo', 'fr_chateaubriand', 'pr_pernil', 'ge_khachapuri', 'in_kulcha']);
App.SIDE_IDS_EXTRA = (App.SIDE_IDS_EXTRA || []).concat(['tr_pacanga']);

// A világ 100 legjobb étele (TasteAtlas Awards 2025/26). Ami már korábban is bent volt, itt kapja meg a helyezését;
// ahol több toplistás étel egy receptbe került (pl. nigiri, ramen), a recept a legjobb helyezést mutatja.
App.WORLD_RANK_SOURCE = 'TasteAtlas Awards 2025/26 · 100 legjobb étel';
(function () {
  const RANK = {
    pizza_margherita: 2, mx_birria: 9, br_picanha: 15, pe_pollo_brasa: 19, empanada: 20, mx_cochinita: 23, tom_kha: 44,
    it_parmigiana: 49, bolognai: 56, in_butter_chicken: 66, gambas_ajillo: 68, in_biryani: 72, anya_pho: 83, lomo_saltado: 84,
    carbonara: 89, lasagne: 90, r_lasagne: 90, anya_lasagna: 90, pad_kra_pao: 92, br_moqueca: 98
  };
  App.RECIPES.forEach(function (r) { if (!r.rank && RANK[r.id]) r.rank = RANK[r.id]; });
})();
