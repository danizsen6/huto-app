// V6 – Amerika: amerikai, perui, brazil konyha, plusz klasszikusok a mexikói konyhából.
// Saját szöveg; a TasteAtlas toplistái alapján válogatva, magyar boltokból elkészíthető formában.
window.App = window.App || {};

App.RECIPES = (App.RECIPES || []).concat([
  // ================= AMERIKAI =================
  {
    id: 'us_smash_burger', name: 'Smash burger cheddarral', cuisine: 'amerikai', country: 'US', meal: ['ebed', 'vacsora'], time: 30, servings: 4,
    desc: 'Forró serpenyőbe nyomott vékony húspogácsák csipkésen ropogós szélekkel, olvadt cheddarral, szósszal, puha bucitól.',
    about: 'A smash burger az amerikai útszéli büfék (diner) klasszikusa, a 2010-es években lett újra divatos. A titok egyszerű: a darált húsgolyót a nagyon forró lapra nyomják, így a felülete teljesen megpirul, ez adja az intenzív, sült ízt.',
    tip: 'A húst ne fűszerezd előre, és ne gyúrd: csak formázz lazán golyót, és sózd a serpenyőben, lenyomás után.',
    ing: [{ k: 'daralthus', a: '60 dkg marha (legalább 20% zsír)' }, { k: 'kenyer', a: '4 hamburgerzsemle (briós)' }, { k: 'sajt', a: '8 szelet cheddar' }, { k: 'hagyma', a: '1 fej' },
      { k: 'uborka', a: '2 db csemegeuborka' }, { k: 'salata', a: 'néhány levél', opt: true }, { k: 'paradicsom', a: '1 db', opt: true }, { k: 'mustar', a: '3 ek majonéz + 1 tk mustár' },
      { k: 'paradicsomszosz', a: '1 ek ketchup' }, { k: 'vaj', a: '2 dkg' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A szószhoz a majonézt, a ketchupot, a mustárt és egy kevés apróra vágott csemegeuborkát összekevered.',
      'A húst 8 egyforma, laza golyóvá formázod (ne gyúrd). A hagymát nagyon vékony karikákra vágod.',
      'A zsemléket kettévágod, vágott felüket megkened vajjal, és a serpenyőben aranybarnára pirítod.',
      'Egy öntöttvas serpenyőt vagy grilllapot nagyon erősen felhevítesz (füstölnie kell). Beleteszel 2 golyót, és egy erős lapáttal (sütőpapírt téve közé) azonnal vékonyra lenyomod. Sózod, borsozod.',
      '2 perc múlva, amikor a széle csipkésen barna, egy éles lapáttal alákaparva megfordítod, ráteszed a sajtot (és ha szereted, a hagymát rá is nyomhatod sütés előtt), és még 1 percig sütöd.',
      'Két pogácsát egymásra téve a zsemlébe teszed a szósszal, uborkával, hagymával, salátával. Azonnal tálalod.'
    ]
  },
  {
    id: 'us_mac_cheese', name: 'Mac and cheese (sütőben sült sajtos makaróni)', cuisine: 'amerikai', country: 'US', meal: ['ebed', 'vacsora'], time: 45, servings: 4,
    desc: 'Krémes, többféle sajtos besamelben forgatott könyöktészta, ropogós vajas morzsával a tetején, sütőben sütve.',
    about: 'Thomas Jefferson elnök hozta haza Európából, és a fehér házi vacsorákon kínálta, de a déli államok fekete szakácsai tették igazi kényelmi étellé. Ma az amerikai ünnepi asztalok, például a hálaadás, kötelező köreté.',
    tip: 'Kétféle sajtot használj: egy jól olvadót (gouda, trappista) és egy erős ízűt (érett cheddar, parmezán).',
    ing: [{ k: 'teszta', a: '35 dkg könyöktészta vagy szarvacska' }, { k: 'sajt', a: '30 dkg (cheddar + gouda vagy trappista), reszelve' }, { k: 'tej', a: '6 dl' }, { k: 'vaj', a: '6 dkg' }, { k: 'liszt', a: '4 ek' },
      { k: 'mustar', a: '1 tk' }, { k: 'zsemlemorzsa', a: '4 ek (panko)' }, { k: 'orolt_paprika', a: '½ tk' }, { k: 'fuszerek', a: 'szerecsendió' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A tésztát sós vízben 2 perccel rövidebb ideig főzöd, mint a csomagoláson áll, és leszűröd.',
      'Egy lábasban 4 dkg vajat felolvasztasz, rászórod a lisztet, és 1 percig kevergeted.',
      'Apránként, habverővel keverve hozzáadod a meleg tejet, és sűrűre főzöd. Levéve a tűzről belekevered a mustárt, a pirospaprikát, a szerecsendiót és a sajt háromnegyedét. Sózod, borsozod.',
      'A tésztát összekevered a sajtmártással, és egy kivajazott tűzálló tálba teszed.',
      'A morzsát a maradék olvasztott vajjal összekevered, és a maradék sajttal együtt a tetejére szórod.',
      '200 °C-on 15–20 percig sütöd, amíg a teteje aranybarna és buborékos. 5 percig hagyod pihenni.'
    ]
  },
  {
    id: 'us_pulled_pork', name: 'Pulled pork (tépett BBQ sertés) káposztasalátával', cuisine: 'amerikai', country: 'US', meal: ['ebed', 'vacsora'], time: 300, servings: 8,
    desc: 'Füstös fűszerkeverékkel bedörzsölt, órákig sütött sertéslapocka, villával tépve, házi BBQ szósszal, zsemlében.',
    about: 'A déli államok barbecue-kultúrájának alapja: Észak-Karolinában ecetes, Tennessee-ben paradicsomos szósszal eszik. A sertéslapocka a lassú sütéstől lesz annyira omlós, hogy villával szálaira esik.',
    tip: 'Ha van füstölt paprikád, ne spórold ki: sütőben ez adja a „füstös” ízt.',
    ing: [{ k: 'sertes', a: '2 kg lapocka (tarja), csonttal vagy anélkül' }, { k: 'cukor', a: '4 ek barna' }, { k: 'orolt_paprika', a: '2 ek (fele füstölt)' }, { k: 'fokhagyma', a: '4 gerezd' },
      { k: 'paradicsomszosz', a: '3 dl ketchup' }, { k: 'ecet', a: '1 dl almaecet' }, { k: 'mez', a: '2 ek' }, { k: 'mustar', a: '2 ek mustár + 3 ek majonéz' }, { k: 'kaposzta', a: '40 dkg fejes' },
      { k: 'repa', a: '1 db' }, { k: 'kenyer', a: '8 zsemle' }, { k: 'fuszerek', a: '1 tk fokhagymapor, 1 tk hagymapor, 1 tk őrölt kömény, ½ tk cayenne' }, { k: 'so', a: '1 ek' }, { k: 'bors', a: '1 tk' }],
    steps: [
      'A fűszerkeverékhez összekevered a barna cukor felét, a pirospaprikát, a fokhagyma- és hagymaport, a köményt, a cayenne-t, a sót és a borsot. A húst mindenhol alaposan bedörzsölöd vele, és ha időd engedi, egy éjszakára hűtőbe teszed.',
      'A húst egy fedős tepsibe vagy jénaiba teszed, aláöntesz 2 dl vizet és 3 ek almaecetet, és lefedve 150 °C-on 4–5 órát sütöd, amíg villával könnyedén szétesik.',
      'A BBQ szószhoz a ketchupot, a maradék ecetet és cukrot, a mézet, 1 ek mustárt és a zúzott fokhagymát 10 percig főzöd.',
      'A káposztasalátához a káposztát vékonyra gyalulod, a répát lereszeled, és összekevered a majonézzel, a maradék mustárral, egy kevés ecettel, cukorral és sóval.',
      'A húst két villával szálaira tépkeded, és összekevered a sütőlé egy részével és a BBQ szósz felével.',
      'A zsemlékbe halmozod a húst, rá egy kevés szósz és káposztasaláta.'
    ]
  },
  {
    id: 'us_buffalo_wings', name: 'Buffalo csirkeszárny kéksajtos mártogatóssal', cuisine: 'amerikai', country: 'US', meal: ['ebed', 'vacsora'], time: 60, servings: 4,
    desc: 'Ropogósra sült csirkeszárnyak vajas, csípős-ecetes szószban, mellé hűs, sajtos-tejfölös mártogatós és zellerszár.',
    about: '1964-ben, a New York állambeli Buffalo városában, az Anchor Bar nevű kocsmában találták ki késő este, maradék csirkeszárnyakból. Azóta az amerikai sportközvetítések elmaradhatatlan kísérője.',
    tip: 'Sütőben is ropogós lesz, ha sütés előtt egy kevés sütőporral is beszórod a szárnyakat, és rácson sütöd.',
    ing: [{ k: 'csirkecomb', a: '1,2 kg csirkeszárny' }, { k: 'vaj', a: '6 dkg' }, { k: 'chilipaprika', a: '1 dl csípős szósz (Tabasco, sriracha vagy chilis ecetes)' }, { k: 'ecet', a: '1 ek' },
      { k: 'fokhagyma', a: '1 gerezd' }, { k: 'tejfol', a: '1,5 dl' }, { k: 'mustar', a: '2 ek majonéz' }, { k: 'sajt', a: '5 dkg kéksajt (vagy feta)' }, { k: 'citrom', a: '½ db' },
      { k: 'zeller', a: '4 szár zeller', opt: true }, { k: 'repa', a: '2 db', opt: true }, { k: 'fuszerek', a: '1 tk sütőpor, 1 tk fokhagymapor' }, { k: 'so', a: '1 tk' }],
    steps: [
      'A szárnyakat ízületeknél szétvágod (a végét kidobhatod), papírtörlővel nagyon szárazra itatod.',
      'Összeforgatod a sóval, a sütőporral és a fokhagymaporral, és egy rácsra fekteted (alá tepsit teszel).',
      '220 °C-on 45–50 percig sütöd, félidőben megfordítva, amíg aranybarna és ropogós.',
      'A mártogatóshoz a tejfölt, a majonézt, a morzsolt kéksajtot, a citromlevet és a zúzott fokhagymát összekevered.',
      'A szószhoz a vajat felolvasztod, és belekevered a csípős szószt és az ecetet.',
      'A forró szárnyakat egy tálban összeforgatod a szósszal, és azonnal tálalod a mártogatóssal, zeller- és répahasábokkal.'
    ]
  },
  {
    id: 'us_pancake', name: 'Amerikai palacsinta (pancake) juharsziruppal', cuisine: 'amerikai', country: 'US', meal: ['reggeli', 'desszert'], time: 30, servings: 4,
    desc: 'Vastag, puha, levegős kis palacsinták toronyba rakva, vajjal, juharsziruppal és bogyós gyümölccsel.',
    about: 'A pancake az amerikai hétvégi reggeli jelképe, a diner-ek reggeli menüjének alapja. Az írótól (buttermilk) lesz igazán puha és levegős; itthon a joghurtos tej jó pótlék.',
    tip: 'Ne keverd simára a tésztát: a kis csomók maradjanak benne, így lesz puha. Ha sokáig kevered, rágós lesz.',
    ing: [{ k: 'liszt', a: '25 dkg' }, { k: 'tej', a: '2 dl' }, { k: 'joghurt', a: '1,5 dl' }, { k: 'tojas', a: '2 db' }, { k: 'vaj', a: '4 dkg + sütéshez' }, { k: 'cukor', a: '2 ek' },
      { k: 'mez', a: 'juharszirup vagy méz' }, { k: 'bogyos', a: '1 marék', opt: true }, { k: 'fuszerek', a: '2 tk sütőpor, ½ tk szódabikarbóna, vanília' }, { k: 'so', a: 'csipet' }],
    steps: [
      'Egy tálban összekevered a lisztet, a cukrot, a sütőport, a szódabikarbónát és a sót.',
      'Egy másik tálban a tejet, a joghurtot, a tojásokat, a vaníliát és az olvasztott vajat habverővel összekevered.',
      'A nedves hozzávalókat a szárazakhoz öntöd, és egy spatulával csak annyira kevered össze, hogy ne legyen lisztes. Csomós maradhat. 5 percig pihenteted.',
      'Egy serpenyőt közepes lángon felhevítesz, vékonyan kivajazod, és fél merőkanálnyi tésztát öntesz bele (kb. 10 cm-es kör).',
      'Amikor a felszínén buborékok jelennek meg és kipukkadnak (kb. 2 perc), megfordítod, és még 1 percig sütöd.',
      'Toronyba rakva, vajjal, juharsziruppal és bogyós gyümölccsel tálalod.'
    ]
  },
  {
    id: 'us_fried_chicken', name: 'Déli stílusú rántott csirke (fried chicken)', cuisine: 'amerikai', country: 'US', meal: ['ebed', 'vacsora'], time: 90, servings: 4,
    desc: 'Írós-fűszeres pácban érlelt, fűszeres lisztbundában kétszer forgatott, nagyon ropogósra sült csirkecomb.',
    about: 'A déli államok vasárnapi ebédje, a skót bevándorlók és az afroamerikai szakácsok közös öröksége. A csontos comb a legjobb hozzá: szaftos marad, a bunda pedig vastag, hullámos és ropogós.',
    tip: 'A lisztes bundába csepegtess néhány kanál pácot, és morzsold el: ezek a kis csomók adják a jellegzetes, „szakadozott” kérget.',
    ing: [{ k: 'csirkecomb', a: '1,2 kg alsó és felső comb' }, { k: 'joghurt', a: '3 dl (vagy író)' }, { k: 'tej', a: '1 dl' }, { k: 'chilipaprika', a: '1 ek csípős szósz', opt: true }, { k: 'liszt', a: '25 dkg' },
      { k: 'orolt_paprika', a: '2 tk' }, { k: 'olaj', a: 'bő olaj sütéshez' }, { k: 'fuszerek', a: '1 tk fokhagymapor, 1 tk hagymapor, 1 tk oregánó, ½ tk cayenne, 1 ek kukoricakeményítő' },
      { k: 'so', a: '2 tk' }, { k: 'bors', a: '1 tk' }],
    steps: [
      'A joghurtot a tejjel, a csípős szósszal, 1 tk sóval összekevered, és a csirkét beleforgatod. Legalább 4 órára, de inkább egy éjszakára hűtőbe teszed.',
      'Egy nagy tálban összekevered a lisztet, a keményítőt, a pirospaprikát, a fűszereket, a maradék sót és a borsot. Belecsepegtetsz 3–4 ek pácot, és ujjaiddal elmorzsolod.',
      'A csirkedarabokat egyenként kiveszed a pácból, hagyod lecsöpögni, és a lisztes keverékbe nyomkodva alaposan beforgatod. Rácsra teszed 15 percre, hogy a bunda megtapadjon.',
      'Egy mély serpenyőben vagy lábasban 3–4 cm olajat 165 °C-ra hevítesz, és a darabokat adagonként 12–15 percig sütöd, néha megforgatva, amíg mélyaranyszínű és belül átsült (a csontnál tiszta a lé).',
      'Rácsra szedve, enyhén megsózva 5 percig pihenteted.',
      'Káposztasalátával, kukoricával vagy krumplipürével tálalod.'
    ]
  },

  // ================= PERUI =================
  {
    id: 'pe_pollo_brasa', name: 'Pollo a la brasa (perui grillcsirke zöld szósszal)', cuisine: 'perui', country: 'PE', meal: ['ebed', 'vacsora'], time: 90, servings: 4,
    desc: 'Szójás-köményes-fokhagymás pácban érlelt, ropogós bőrű sült csirke, hasábburgonya és csípős, korianderes-majonézes zöld szósz.',
    about: 'Az 1950-es években egy svájci bevándorló kezdte forgónyárson sütni Lima mellett, és ma Peru legtöbbet evett étele: júliusban külön nemzeti napja is van. A zöld szósz (ají verde) nélkül nem igazi.',
    tip: 'A pácban lévő szójaszósztól a bőr szép sötét és ropogós lesz: ne hagyd ki.',
    ing: [{ k: 'csirkecomb', a: '1 egész csirke (1,6 kg) vagy 4 egész comb' }, { k: 'szojaszosz', a: '3 ek' }, { k: 'citrom', a: '2 lime' }, { k: 'fokhagyma', a: '6 gerezd' }, { k: 'olaj', a: '3 ek' },
      { k: 'orolt_paprika', a: '1 ek' }, { k: 'chilipaprika', a: '2 db zöld (jalapeño)' }, { k: 'zoldfuszer', a: '1 nagy csokor koriander' }, { k: 'mustar', a: '4 ek majonéz' }, { k: 'sajt', a: '3 ek feta vagy parmezán', opt: true },
      { k: 'krumpli', a: '1 kg (hasábburgonyának)' }, { k: 'fuszerek', a: '2 tk őrölt római kömény, 1 tk oregánó, 1 tk fekete bors' }, { k: 'so', a: '1,5 tk' }],
    steps: [
      'A pácot összekevered: szójaszósz, egy lime leve, 4 zúzott gerezd fokhagyma, olaj, pirospaprika, kömény, oregánó, bors, só.',
      'A csirkét (az egészet a gerincénél kettévágva kiterítve) alaposan bedörzsölöd a páccal, a bőre alá is. Legalább 4 órára, inkább egy éjszakára hűtőbe teszed.',
      '200 °C-on rácson, alá tepsit téve, 50–60 percig sütöd, amíg a bőre mélybarna és ropogós, a húsa átsült.',
      'A zöld szószhoz a koriandert, a chilit, a maradék 2 gerezd fokhagymát, a majonézt, a sajtot, a másik lime levét és egy kevés olajat simára turmixolod. Sózod.',
      'Közben a krumplit hasábokra vágod, szárazra törlöd, és kisütöd (vagy sütőben, olajjal összeforgatva 30–35 perc alatt ropogósra sütöd).',
      'A csirkét feldarabolod, és hasábburgonyával, salátával és bőven zöld szósszal tálalod.'
    ]
  },
  {
    id: 'pe_aji_gallina', name: 'Ají de gallina (krémes csípős csirkeragu)', cuisine: 'perui', country: 'PE', meal: ['ebed', 'vacsora'], time: 70, servings: 4,
    desc: 'Szálaira tépett csirke selymes, sárga chilis, diós-sajtos-kenyeres mártásban, főtt krumplival, tojással és olívabogyóval.',
    about: 'A limai konyha egyik legszeretettebb étele, gyarmati időkből, amikor a spanyol blancmanger-t az inkák csípős ají amarillo paprikájával készítették el. A kenyérrel és dióval sűrített mártás krémes és melegítő.',
    tip: 'Ají amarillo paszta helyett keverj össze 1 sárga kaliforniai paprikát egy kis kurkumával és 1 csípős chilivel.',
    ing: [{ k: 'csirkemell', a: '60 dkg' }, { k: 'kenyer', a: '3 szelet fehér (héj nélkül)' }, { k: 'tej', a: '3 dl' }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '3 gerezd' },
      { k: 'paprika', a: '1 sárga (vagy 3 ek ají amarillo paszta)' }, { k: 'chilipaprika', a: '1–2 db' }, { k: 'magvak', a: '5 dkg dió vagy pekándió' }, { k: 'sajt', a: '5 dkg parmezán' },
      { k: 'krumpli', a: '6 kis db' }, { k: 'tojas', a: '3 db' }, { k: 'olivabogyo', a: '8 szem fekete' }, { k: 'rizs', a: '25 dkg' }, { k: 'olaj', a: '3 ek' },
      { k: 'fuszerek', a: '½ tk kurkuma, 1 tk őrölt kömény' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A csirkét 1 liter enyhén sós vízben 20 perc alatt megfőzöd, kihűlni hagyod a levében, majd szálaira tépkeded. A levét megtartod.',
      'A kenyeret beáztatod a tejbe. A krumplit és a tojásokat külön megfőzöd, a rizst is.',
      'A paprikát és a chilit felaprítod, és a kenyérrel, a tejjel, a dióval együtt simára turmixolod.',
      'Egy lábasban az olajon üvegesre párolod az apróra vágott hagymát, hozzáadod a fokhagymát, a köményt és a kurkumát, 1 percig pirítod.',
      'Hozzáadod a turmixolt keveréket és 2–3 dl csirkealaplét, és kis lángon 10 percig főzöd, amíg krémes. Belekevered a csirkét és a reszelt parmezánt, sózod, borsozod, és még 5 percig melegíted.',
      'Rizzsel, karikázott főtt krumplival, negyedelt tojással és olívabogyóval tálalod.'
    ]
  },
  {
    id: 'pe_arroz_chaufa', name: 'Arroz chaufa (perui-kínai pirított rizs)', cuisine: 'perui', country: 'PE', meal: ['ebed', 'vacsora'], time: 30, servings: 3,
    desc: 'Wokban pirított rizs csirkével, tojással, újhagymával, gyömbérrel és szójaszósszal: a „chifa” konyha alapja.',
    about: 'A 19. században Peruba érkezett kantoni bevándorlók hozták a sült rizst, a perui hozzávalókkal keveredve született meg a „chifa” konyha. Limában ma több chifa étterem van, mint bármilyen más.',
    tip: 'Előző napi hideg rizsből készítsd, és a wok legyen nagyon forró.',
    ing: [{ k: 'rizs', a: '60 dkg főtt, kihűlt (kb. 25 dkg nyersből)' }, { k: 'csirkemell', a: '30 dkg' }, { k: 'tojas', a: '3 db' }, { k: 'ujhagyma', a: '1 csokor' }, { k: 'gyomber', a: '3 cm' },
      { k: 'fokhagyma', a: '3 gerezd' }, { k: 'paprika', a: '1 piros', opt: true }, { k: 'szojaszosz', a: '4 ek' }, { k: 'olaj', a: '3 ek + 1 tk szezámolaj' }, { k: 'so', a: 'csipet' }],
    steps: [
      'A csirkét kis kockákra vágod, és 1 ek szójaszósszal összekevered.',
      'A tojásokat felvered, egy kevés olajon vékony omlettet sütsz belőle, majd felcsíkozod.',
      'A wokot füstölésig hevíted, 2 ek olajon 3–4 perc alatt megsütöd a csirkét. Kiszeded.',
      'A maradék olajon fél percig pirítod a reszelt gyömbért, a fokhagymát és az újhagyma fehér részét (és a kockázott paprikát).',
      'Hozzáadod a rizst, csomómentesre töröd, és erős lángon 3 percig forgatod, amíg kicsit megpirul. Ráöntöd a maradék szójaszószt.',
      'Visszateszed a csirkét és a tojást, beleszórod az újhagyma zöldjét, meglocsolod szezámolajjal, és még egyszer összeforgatod.'
    ]
  },
  {
    id: 'pe_causa', name: 'Causa limeña (rétegezett lime-os krumplitorta)', cuisine: 'perui', country: 'PE', meal: ['ebed', 'vacsora'], time: 60, servings: 4,
    desc: 'Hideg, lime-os, sárga chilis krumplipüré rétegek tonhalas vagy csirkés majonézes töltelékkel, avokádóval.',
    about: 'A causa a perui nyár kedvelt hideg előétele, nevét az inkák nyelvén „életet adó” krumpliról kapta. Peru több mint háromezer krumplifajtájával joggal büszke rá.',
    tip: 'Egy kerek szaggató vagy egy kivágott alj nélküli pohár segít a szép, rétegzett tornyokat kiformázni.',
    ing: [{ k: 'krumpli', a: '1 kg (sárga húsú)' }, { k: 'citrom', a: '3 lime' }, { k: 'paprika', a: '1 sárga (vagy 2 ek ají amarillo paszta)' }, { k: 'chilipaprika', a: '1 db' },
      { k: 'tonhalkonzerv', a: '2 doboz (vagy 30 dkg főtt csirke)' }, { k: 'mustar', a: '5 ek majonéz' }, { k: 'hagyma', a: '½ lilahagyma' }, { k: 'avokado', a: '2 db' },
      { k: 'tojas', a: '2 db' }, { k: 'olivabogyo', a: '6 szem fekete' }, { k: 'olaj', a: '4 ek' }, { k: 'zoldfuszer', a: 'koriander vagy petrezselyem' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A krumplit héjában puhára főzöd, meghámozod, és még melegen simára töröd (krumplinyomóval).',
      'A paprikát és a chilit pépesre turmixolod. A krumplihoz kevered 2 lime levével, az olajjal és sóval. Egyenletes, élénk sárga, gyúrható masszát kapsz. Hagyod kihűlni.',
      'A töltelékhez a tonhalat (vagy a tépett csirkét) összekevered a majonézzel, az apróra vágott lilahagymával, a korianderrel és egy kevés lime-lével.',
      'Az avokádót felszeleteled, lime-lével meglocsolod. A tojásokat keményre főzöd.',
      'Egy szaggatóban vagy egy fóliával bélelt tálban rétegezed: krumpli, tonhalas töltelék, avokádó, ismét krumpli. A tetejét elsimítod.',
      'Legalább 30 percre hűtőbe teszed. Hidegen, tojásszeletekkel, olívabogyóval és egy kevés majonézzel díszítve tálalod.'
    ]
  },

  // ================= BRAZIL =================
  {
    id: 'br_picanha', name: 'Picanha (brazil fartőszelet) farofával és vinagrete-tel', cuisine: 'brazil', country: 'BR', meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Vastag zsírréteggel sült marhafartő, durva sóval, mellé paradicsomos-hagymás salsa és vajas pirított morzsa.',
    about: 'A picanha a brazil churrascaria (grillétterem) sztárja: a pincérek nyársakon hordják körbe, és az asztalnál szeletelik. A fartő zsírsapkája sütés közben megolvad, és megöntözi a húst.',
    tip: 'A zsírréteget ne vágd le: rácsosan vagdosd be, és azzal lefelé kezdd sütni.',
    ing: [{ k: 'marha', a: '1 kg fartő (picanha) zsírsapkával' }, { k: 'paradicsom', a: '3 db' }, { k: 'hagyma', a: '1 fej' }, { k: 'paprika', a: '1 zöld' }, { k: 'ecet', a: '3 ek' },
      { k: 'olaj', a: '4 ek olívaolaj' }, { k: 'zoldfuszer', a: 'petrezselyem vagy koriander' }, { k: 'tapioka', a: '15 dkg maniókaliszt (farofához) vagy durva zsemlemorzsa' }, { k: 'vaj', a: '5 dkg' },
      { k: 'szalonna', a: '5 dkg', opt: true }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'so', a: 'durva só bőven' }, { k: 'rizs', a: '25 dkg', opt: true }],
    steps: [
      'A húst a rostokkal párhuzamosan 3 ujjnyi vastag szeletekre vágod. A zsírréteget rácsosan bevagdosod (a húsig ne érjen). Durva sóval bőven bedörzsölöd.',
      'A vinagrete-hez a paradicsomot, a hagymát és a paprikát apró kockákra vágod, összekevered az ecettel, az olívaolajjal, a zöldfűszerrel és sóval.',
      'A farofához a vajon kisütöd az apróra vágott szalonnát és a fokhagymát, hozzáadod a maniókalisztet (vagy morzsát), és 5–6 percig kevergetve aranyszínűre pirítod. Sózod.',
      'Egy forró grillserpenyőben vagy grillen a szeleteket először zsíros oldalukkal lefelé 4–5 percig sütöd, amíg a zsír aranybarna és ropogós.',
      'Megfordítod, és a két vágott oldalukat 3–4 percig sütöd (közepesen átsült). 5 percig pihenteted.',
      'A szeleteket vékonyan, rostjaikra merőlegesen felszeleteled, és vinagrete-tel, farofával és rizzsel tálalod.'
    ]
  },
  {
    id: 'br_moqueca', name: 'Moqueca (bahiai kókuszos halragu)', cuisine: 'brazil', country: 'BR', meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Lime-os pácban érlelt halszeletek kókusztejes, paprikás-paradicsomos ragulében, korianderrel, rizzsel.',
    about: 'A moqueca Bahia, Brazília afrikai gyökerű konyhájának ékköve. Hagyományosan agyagedényben, pálmaolajjal (dendê) készül, ami narancssárga színt és jellegzetes ízt ad. Espírito Santo államban pálmaolaj nélkül, könnyebben főzik.',
    tip: 'Kevés pirospaprikával és egy csipet kurkumával utánozhatod a pálmaolaj színét.',
    ing: [{ k: 'hal', a: '70 dkg tömör húsú filé (tőkehal, harcsa)' }, { k: 'garnela', a: '20 dkg', opt: true }, { k: 'kokusztej', a: '4 dl' }, { k: 'paradicsom', a: '3 db' }, { k: 'paprika', a: '2 db (piros és sárga)' },
      { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'citrom', a: '2 lime' }, { k: 'chilipaprika', a: '1 db' }, { k: 'zoldfuszer', a: '1 csokor koriander' },
      { k: 'olaj', a: '3 ek' }, { k: 'orolt_paprika', a: '1 tk' }, { k: 'rizs', a: '25 dkg' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A halat nagy darabokra vágod, és összekevered egy lime levével, 1 zúzott gerezd fokhagymával, sóval és borssal. 20 percig pácolod.',
      'A hagymát, a paprikákat és a paradicsomot karikákra vágod.',
      'Egy széles lábas aljára öntöd az olajat, és rétegezel: hagyma, paprika, paradicsom fele, rá a hal, majd a maradék zöldség. A rétegek közé szórod a maradék fokhagymát, a chilit és a koriander szárát.',
      'A kókusztejet a pirospaprikával elkevered, és ráöntöd. Lefedve, közepes lángon 15 percig főzöd (ne keverd, csak rázd meg néha).',
      'Ha garnélát is teszel bele, az utolsó 4 percben adod hozzá.',
      'Levéve a második lime levével meglocsolod, megszórod korianderrel, és rizzsel tálalod.'
    ]
  },
  {
    id: 'br_strogonoff', name: 'Strogonoff de frango (brazil csirke-sztroganov)', cuisine: 'brazil', country: 'BR', meal: ['ebed', 'vacsora'], time: 35, servings: 4,
    desc: 'Csirkecsíkok gombás, paradicsomos-tejszínes mártásban, rizzsel és ropogós krumplicsipsszel a tetején.',
    about: 'Az orosz sztroganov Brazíliában teljesen új életre kelt: csirkéből, ketchuppal és tejszínnel készül, és szinte minden családi ebédnél előkerül. A tetejére szórt ropogós krumpli (batata palha) a brazil csavar.',
    tip: 'A tejszínt a végén, alacsony lángon keverd bele, hogy ne csapódjon ki.',
    ing: [{ k: 'csirkemell', a: '60 dkg' }, { k: 'gomba', a: '25 dkg' }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'paradicsomszosz', a: '3 ek ketchup + 1 ek sűrített paradicsom' },
      { k: 'mustar', a: '1 ek' }, { k: 'tejszin', a: '2,5 dl' }, { k: 'vaj', a: '2 dkg' }, { k: 'olaj', a: '2 ek' }, { k: 'rizs', a: '30 dkg' }, { k: 'krumpli', a: '2 db (vagy bolti szalmakrumpli)', opt: true },
      { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A rizst megfőzöd. Ha házi szalmakrumplit készítesz, a krumplit gyufaszálnál is vékonyabbra vágod, átmosod, szárazra törlöd, és bő olajban ropogósra sütöd.',
      'A csirkét csíkokra vágod, sózod, borsozod, és az olajon erős lángon 4–5 perc alatt körbepirítod. Kiszeded.',
      'A vajon üvegesre párolod az apróra vágott hagymát, hozzáadod a fokhagymát és a szeletelt gombát, és addig pirítod, amíg a gomba levét elfövi és megpirul.',
      'Visszateszed a csirkét, belekevered a ketchupot, a sűrített paradicsomot és a mustárt, és 2 percig főzöd.',
      'Kis lángon belekevered a tejszínt, és 2–3 percig melegíted, amíg krémes. Sózod, borsozod.',
      'Rizzsel tálalod, a tetejére bőven szalmakrumplit szórsz.'
    ]
  },
  {
    id: 'br_parmegiana', name: 'Bife à parmegiana (sajtos-paradicsomos rántott marha)', cuisine: 'brazil', country: 'BR', meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Panírozott, kisütött marhaszelet paradicsomszósszal és olvadt mozzarellával a sütőben gratinálva, rizzsel és hasábbal.',
    about: 'Az olasz bevándorlók hozták São Paulóba a parmigiana ötletét, a brazilok marhahússal és hatalmas adagokban tették nemzeti kedvenccé. A TasteAtlas szavazóinál is a legjobb brazil ételek között van.',
    tip: 'Csirkemellből (frango à parmegiana) is ugyanígy készül, és olcsóbb.',
    ing: [{ k: 'marha', a: '4 szelet felsál (vagy csirkemell)' }, { k: 'tojas', a: '2 db' }, { k: 'liszt', a: '5 dkg' }, { k: 'zsemlemorzsa', a: '15 dkg' }, { k: 'paradicsomszosz', a: '4 dl passata' },
      { k: 'fokhagyma', a: '2 gerezd' }, { k: 'sajt', a: '20 dkg mozzarella + 3 ek reszelt parmezán' }, { k: 'olaj', a: 'sütéshez' }, { k: 'fuszerek', a: '1 tk oregánó' }, { k: 'rizs', a: '25 dkg', opt: true },
      { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A szószhoz 1 ek olajon megpárolod a fokhagymát, hozzáadod a passatát, az oregánót, sót, és 10 percig főzöd.',
      'A hússzeleteket fólia között vékonyra klopfolod, sózod, borsozod.',
      'Lisztbe, felvert tojásba és morzsába forgatod, és forró olajban oldalanként 2–3 perc alatt aranybarnára sütöd.',
      'Egy tepsibe fekteted a szeleteket, mindegyikre szószt kanalazol, rá mozzarellaszeleteket és parmezánt.',
      '220 °C-on (vagy grill fokozaton) 6–8 percig sütöd, amíg a sajt megolvad és foltosan megpirul.',
      'Rizzsel és hasábburgonyával, ahogy Brazíliában szokás, tálalod.'
    ]
  },
  {
    id: 'br_pao_queijo', name: 'Pão de queijo (brazil sajtos kenyérke)', cuisine: 'brazil', country: 'BR', meal: ['reggeli', 'ebed', 'vacsora'], time: 40, servings: 6,
    desc: 'Kívül ropogós, belül rugalmas, nyúlós, sajtos kis golyók tápióka keményítőből, gluténmentesen.',
    about: 'Minas Gerais állam reggelije és uzsonnája: a 18. századi ültetvényeken a maniókakeményítőből és a helyi sajtból sütötték, mert búzaliszt nem volt. Ma egész Brazíliában kávé mellé eszik.',
    tip: 'A formázott golyókat lefagyaszthatod, és fagyasztva, 5 perccel tovább sütheted: mindig lesz friss.',
    ing: [{ k: 'tapioka', a: '25 dkg tápióka keményítő' }, { k: 'tej', a: '1,5 dl' }, { k: 'olaj', a: '½ dl' }, { k: 'tojas', a: '2 db' }, { k: 'sajt', a: '15 dkg reszelt (parmezán és trappista fele-fele)' }, { k: 'so', a: '1 tk' }],
    steps: [
      'A tejet, az olajat, 1 dl vizet és a sót egy lábasban felforralod.',
      'A tápióka keményítőt egy tálba szórod, és a forró folyadékot ráöntve fakanállal összekevered. Ragacsos, csomós lesz; 10 percig hagyod hűlni.',
      'Egyenként hozzáadod a tojásokat, és mindegyik után alaposan összedolgozod (kézzel vagy robotgéppel), amíg sima, ragacsos tésztát kapsz.',
      'Belekevered a reszelt sajtot.',
      'Olajos kézzel diónyi golyókat formázol, és sütőpapíros tepsire teszed őket, egymástól kicsit távolabb.',
      '200 °C-on 20–25 percig sütöd, amíg felfújódnak és világos aranyszínűek. Melegen a legjobb.'
    ]
  },
  {
    id: 'br_brigadeiro', name: 'Brigadeiro (brazil csokigolyó)', cuisine: 'brazil', country: 'BR', meal: ['desszert'], time: 30, servings: 20,
    desc: 'Sűrített tejből, kakaóból és vajból főzött puha, karamelles csokoládé golyók csokireszelékben forgatva.',
    about: 'Az 1940-es években született, egy Eduardo Gomes nevű brigadéros (dandártábornok) elnökválasztási kampányának édességeként. Nem lett elnök, a golyó viszont minden brazil születésnap elmaradhatatlan édessége lett.',
    tip: 'Akkor jó a massza, ha a fakanállal kettéhúzva lassan folyik vissza, és a lábas alja látszik egy pillanatig.',
    ing: [{ k: 'suritett_tej', a: '1 doboz (39,7 dkg)' }, { k: 'kakao', a: '3 ek' }, { k: 'vaj', a: '2 dkg + a kezedhez' }, { k: 'kakao', a: 'csokireszelék vagy színes cukorszórás a forgatáshoz', opt: true }, { k: 'so', a: 'csipet' }],
    steps: [
      'Egy tapadásmentes lábasban összekevered a sűrített tejet, a kakaót, a vajat és a sót.',
      'Közepes-kis lángon, folyamatosan kevergetve 10–12 percig főzöd, amíg nagyon sűrű lesz és elválik a lábas aljától.',
      'Egy kivajazott tányérra öntöd, és szobahőmérsékletre hűlni hagyod (vagy 30 percre hűtőbe teszed).',
      'Kivajazott kézzel kis golyókat formázol belőle.',
      'Csokireszelékbe vagy cukorszórásba forgatod, és kis papírkapszlikba teszed.'
    ]
  },

  // ================= MEXIKÓI (klasszikusok) =================
  {
    id: 'mx_cochinita', name: 'Cochinita pibil (yucatáni narancsos sertés)', cuisine: 'mexikoi', country: 'MX', meal: ['ebed', 'vacsora'], time: 300, servings: 8,
    desc: 'Achiote- (annatto) és narancspácban, lassan sütött omlós sertéslapocka, tépve, lilahagyma-savanyúsággal, tortillában.',
    about: 'A Yucatán-félsziget maja eredetű ünnepi étele: a „pib” földbe ásott kemencét jelent, amiben banánlevélbe csomagolva sütötték a húst. A narancsos-citrusos pác és az achiote adja a jellegzetes narancsvörös színét.',
    tip: 'Achiote paszta helyett jó 2 ek pirospaprika, 1 tk kurkuma és egy kevés oregánó, kömény és szegfűbors keveréke.',
    ing: [{ k: 'sertes', a: '1,5 kg lapocka' }, { k: 'narancs', a: '3 db (leve)' }, { k: 'citrom', a: '2 lime' }, { k: 'fokhagyma', a: '5 gerezd' }, { k: 'ecet', a: '2 ek' }, { k: 'orolt_paprika', a: '2 ek (achiote helyett)' },
      { k: 'hagyma', a: '2 lilahagyma' }, { k: 'chilipaprika', a: '1–2 db (habanero vagy más csípős)' }, { k: 'tortilla', a: '16 kis kukorica- vagy búzatortilla' }, { k: 'zoldfuszer', a: 'koriander' },
      { k: 'fuszerek', a: '1 tk oregánó, 1 tk őrölt kömény, ½ tk szegfűbors, ½ tk fahéj, 1 tk kurkuma' }, { k: 'so', a: '2 tk' }, { k: 'bors', a: '1 tk' }],
    steps: [
      'A pácot turmixolod: narancslé, egy lime leve, fokhagyma, ecet, pirospaprika és a fűszerek, só, bors.',
      'A húst nagy darabokra vágod, bedörzsölöd a páccal, és legalább 4 órára, inkább egy éjszakára hűtőbe teszed.',
      'Egy jénaiba vagy fedős tepsibe teszed (ha van banánlevél, azzal bélelheted), ráöntöd a pácot, szorosan lefeded, és 160 °C-on 3,5–4 órát sütöd, amíg villával szétesik.',
      'Közben a lilahagymát vékony karikákra vágod, leforrázod, majd a másik lime levével, a felaprított chilivel és egy csipet sóval összekevered. Legalább 30 percig állni hagyod (élénk rózsaszín lesz).',
      'A húst szálaira tépkeded, és a sütőlével összeforgatod.',
      'Meleg tortillába teszed a húst, rá a savanyított hagymát és koriandert.'
    ]
  },
  {
    id: 'mx_carnitas', name: 'Carnitas (ropogós „kis húsok”) tacóban', cuisine: 'mexikoi', country: 'MX', meal: ['ebed', 'vacsora'], time: 210, servings: 6,
    desc: 'Narancsos-fokhagymás lében puhára főtt, majd a saját zsírjában ropogósra sütött sertéshúsdarabok, salsával, tortillában.',
    about: 'Michoacán állam specialitása: nagy rézüstökben, zsírban főzik a sertést, amíg kívül ropogós, belül omlós. Mexikóban hétvégén reggel sorban állnak érte a piacokon.',
    tip: 'A végén szedd ki a húst egy tepsire, és a grill alatt pár percig süsd: ettől lesznek ropogós szélek.',
    ing: [{ k: 'sertes', a: '1,2 kg lapocka vagy tarja' }, { k: 'narancs', a: '1 db' }, { k: 'hagyma', a: '2 fej' }, { k: 'fokhagyma', a: '5 gerezd' }, { k: 'zsir', a: '3 ek' },
      { k: 'paradicsom', a: '3 db' }, { k: 'chilipaprika', a: '1–2 db' }, { k: 'citrom', a: '2 lime' }, { k: 'zoldfuszer', a: 'koriander' }, { k: 'tortilla', a: '12 kis tortilla' },
      { k: 'avokado', a: '1 db', opt: true }, { k: 'fuszerek', a: '1 tk oregánó, 1 tk kömény, 2 babérlevél' }, { k: 'so', a: '2 tk' }],
    steps: [
      'A húst 5 cm-es kockákra vágod, és egy széles lábasba teszed a zsírral, az egyik félbevágott hagymával, a zúzott fokhagymával, a narancs levével és a kifacsart héjával, az oregánóval, a köménnyel, a babérlevéllel és a sóval.',
      'Annyi vizet öntesz rá, hogy épp ellepje, felforralod, majd fedő nélkül, kis lángon 2–2,5 órát főzöd, amíg a víz elfő, és a hús a kiolvadt zsírban kezd sütni.',
      'Ekkor erősebb lángon, forgatva 10–15 percig sütöd, amíg a darabok kívül barnák és ropogósak. Két villával durván széttépkeded.',
      'A salsához a paradicsomot, a másik hagymát és a chilit apróra vágod, összekevered a korianderrel, egy lime levével és sóval.',
      'A tortillákat száraz serpenyőben átmelegíted.',
      'A tortillába halmozod a húst, rá salsa, avokádó, koriander és lime.'
    ]
  },
  {
    id: 'mx_birria', name: 'Birria tacos (chilis marhás taco mártogatós levessel)', cuisine: 'mexikoi', country: 'MX', meal: ['ebed', 'vacsora'], time: 240, servings: 6,
    desc: 'Szárított chilis-fűszeres lében omlósra párolt marha, sajttal ropogósra sült tortillában, a gazdag levébe mártogatva.',
    about: 'Jalisco állam ünnepi étele eredetileg kecskéből készült. A quesabirria, ahol a tortillát a zsíros lébe mártva sajttal sütik ropogósra, Tijuanában született, és a közösségi médiában lett világhírű.',
    tip: 'Szárított ancho vagy guajillo chili a nagyobb boltokban és online kapható. Ha nincs, 2 ek pirospaprika, 1 tk füstölt paprika és 1 tk chilipor is jó pótlék.',
    ing: [{ k: 'marha', a: '1,5 kg lábszár vagy szegy' }, { k: 'chilipaprika', a: '5 szárított (ancho/guajillo) vagy 2 friss + 2 ek pirospaprika' }, { k: 'paradicsom', a: '3 db' }, { k: 'hagyma', a: '2 fej' },
      { k: 'fokhagyma', a: '6 gerezd' }, { k: 'ecet', a: '3 ek almaecet' }, { k: 'sajt', a: '25 dkg (mozzarella vagy trappista)' }, { k: 'tortilla', a: '16 kis tortilla' }, { k: 'zoldfuszer', a: 'koriander' },
      { k: 'citrom', a: '2 lime' }, { k: 'fuszerek', a: '1 tk kömény, 1 tk oregánó, 1 fahéjrúd, 3 szegfűszeg, 2 babérlevél' }, { k: 'olaj', a: '2 ek' }, { k: 'so', a: '2 tk' }],
    steps: [
      'A szárított chiliket kimagozod, száraz serpenyőben 30 másodpercig pirítod, majd 15 percre forró vízbe áztatod.',
      'A chiliket a paradicsommal, az egyik hagymával, a fokhagymával, az ecettel, a köménnyel, az oregánóval és 2 dl áztatóvízzel simára turmixolod.',
      'A húst nagy darabokra vágod, sózod, és az olajon egy nagy lábasban körbepirítod. Ráöntöd a chiliszószt, hozzáadod a fahéjat, a szegfűszeget, a babérlevelet és annyi vizet, hogy ellepje. Fedő alatt, kis lángon 3–3,5 órát párolod, amíg omlós.',
      'A húst kiveszed és széttépkeded. A lé tetejéről leszeded a piros zsírt egy tálba; a levét sózod, ez a mártogatós (consomé).',
      'A tortillákat a piros zsírba mártod, forró serpenyőbe teszed, az egyik felére sajtot és húst szórsz, félbehajtod, és mindkét oldalukat ropogósra sütöd.',
      'Apróra vágott hagymával, korianderrel és lime-mal, mellé egy bögre forró consomé-val tálalod, amibe mártogatva eszitek.'
    ]
  },

  // ================= DÉL-AMERIKA (bővítés) =================
  // Argentína
  {
    id: 'ar_milanesa_napolitana', name: 'Milanesa a la napolitana (sonkás-sajtos rántott hús paradicsommal)', cuisine: 'delamerikai', country: 'AR', meal: ['ebed', 'vacsora'], time: 45, servings: 4,
    desc: 'Vékonyra klopfolt, panírozott marha- vagy csirkeszelet, a tetején paradicsomszósz, sonka és olvasztott sajt, sült krumplival.',
    about: 'Az olasz bevándorlók hozták Argentínába a milánói bécsi szelet ősét. A „napolitana” változat Buenos Airesben, a Napoli nevű étteremben született az 1940-es években, amikor egy túlsütött szeletet sonkával és sajttal mentettek meg.',
    tip: 'A panírba keverj egy kevés reszelt parmezánt és apróra vágott petrezselymet, ahogy Argentínában is szokás.',
    ing: [{ k: 'marha', a: '4 vékony szelet (felsál) vagy csirkemell' }, { k: 'tojas', a: '2 db' }, { k: 'zsemlemorzsa', a: '15 dkg' }, { k: 'liszt', a: '5 dkg' },
      { k: 'paradicsomszosz', a: '2 dl passata' }, { k: 'sonka', a: '4 szelet' }, { k: 'sajt', a: '20 dkg mozzarella' }, { k: 'fokhagyma', a: '1 gerezd' },
      { k: 'zoldfuszer', a: 'petrezselyem' }, { k: 'krumpli', a: '80 dkg (köretnek)' }, { k: 'olaj', a: 'a sütéshez' }, { k: 'fuszerek', a: '1 tk oregánó' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A húst fólia között fél centi vékonyra klopfolod, sózod, borsozod.',
      'A tojást felvered a zúzott fokhagymával és az apróra vágott petrezselyemmel. A szeleteket lisztbe, tojásba, majd morzsába forgatod.',
      'A krumplit hasábokra vágod, és sütőben vagy olajban megsütöd.',
      'A szeleteket bő, forró olajban mindkét oldalukon aranybarnára sütöd, papírtörlőre szeded.',
      'Tepsibe teszed őket, mindegyikre kensz 2–3 evőkanál oregánós passatát, rá egy szelet sonkát és mozzarellát.',
      '220 fokos sütőben 6–8 percig sütöd, amíg a sajt megolvad és foltokban megpirul. Sült krumplival tálalod.'
    ]
  },
  {
    id: 'ar_carbonada', name: 'Carbonada criolla (marharagu sütőtökkel és kukoricával)', cuisine: 'delamerikai', country: 'AR', meal: ['ebed', 'vacsora'], time: 90, servings: 6,
    desc: 'Lassan főtt marharagu sütőtökkel, krumplival, édesburgonyával és kukoricával, egy marék szárított barackkal, ami édeskés mélységet ad neki.',
    about: 'Argentína nemzeti ünnepein, május 25-én és július 9-én hagyományosan locro vagy carbonada kerül az asztalra. A hús és gyümölcs párosítása a spanyol gyarmati konyha öröksége; a legünnepibb változatot magában a sütőtökben tálalják.',
    tip: 'A sütőtököt csak a főzés utolsó 20 percében tedd bele, így nem fő szét, a lé mégis besűrűsödik tőle.',
    ing: [{ k: 'marha', a: '80 dkg lapocka vagy lábszár' }, { k: 'hagyma', a: '2 fej' }, { k: 'paprika', a: '1 piros' }, { k: 'paradicsom', a: '3 db vagy 4 dl passata' },
      { k: 'tok', a: '50 dkg sütőtök' }, { k: 'krumpli', a: '40 dkg' }, { k: 'batata', a: '1 db (30 dkg)' }, { k: 'kukorica', a: '2 cső vagy 1 doboz' },
      { k: 'fokhagyma', a: '2 gerezd' }, { k: 'leveskocka', a: '1 l marhaalaplé' }, { k: 'fuszerek', a: '6–8 szárított sárgabarack, 1 tk oregánó, 1 babérlevél' },
      { k: 'olaj', a: '3 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A húst 2 centis kockákra vágod, sózod, borsozod, és nagy lábasban az olajon adagonként körbepirítod. Kiszeded.',
      'A zsiradékon megfonnyasztod az apróra vágott hagymát és paprikát, majd a fokhagymát. Hozzáadod a paradicsomot, és 5 percig főzöd.',
      'Visszateszed a húst, felöntöd az alaplével, beleteszed a babérlevelet és az oregánót. Fedő alatt kis lángon 50 percig főzöd.',
      'Hozzáadod a kockára vágott krumplit és édesburgonyát, a karikára vágott kukoricát és a felvágott barackot. 15 percig főzöd.',
      'Beleteszed a kockára vágott sütőtököt, és még 20 percig főzöd, amíg minden puha és a lé sűrű.',
      'Megkóstolod, és friss petrezselyemmel tálalod.'
    ]
  },
  {
    id: 'ar_alfajores', name: 'Alfajores de maicena (dulce de leche-s keksz)', cuisine: 'delamerikai', country: 'AR', meal: ['desszert'], time: 60, servings: 16,
    desc: 'Omlós, kukoricakeményítős vajas kekszek, közöttük vastag réteg karamellás dulce de leche, a szélükön kókuszreszelék.',
    about: 'Az alfajor arab eredetű édesség, a mórok vitték Andalúziába, onnan érkezett Dél-Amerikába. Argentína a világ legnagyobb alfajor-fogyasztója; a kukoricakeményítős, kókuszos változat minden argentin nagymama receptkönyvében benne van.',
    tip: 'A dulce de leche-t te is elkészítheted: egy bontatlan doboz cukrozott sűrített tejet vízzel ellepve 2,5–3 órán át főzöl (mindig fedje víz!), és teljesen kihűtöd, mielőtt kinyitod.',
    ing: [{ k: 'vaj', a: '10 dkg, puha' }, { k: 'cukor', a: '8 dkg porcukor' }, { k: 'tojas', a: '3 sárgája' }, { k: 'liszt', a: '10 dkg' },
      { k: 'fuszerek', a: '15 dkg kukoricakeményítő (étkezési keményítő), 1 tk sütőpor, 1 csomag vaníliás cukor' }, { k: 'citrom', a: '1 reszelt héja' },
      { k: 'suritett_tej', a: '1 doboz (dulce de leche-nek főzve) vagy kész dulce de leche' }, { k: 'magvak', a: '5 dkg kókuszreszelék' }],
    steps: [
      'A puha vajat a porcukorral habosra kevered, majd egyenként hozzáadod a tojássárgákat, a vaníliás cukrot és a citromhéjat.',
      'A lisztet, a keményítőt és a sütőport összekevered, és a vajas krémhez adod. Gyors mozdulatokkal tésztává gyúrod, fóliába csomagolod, és 30 percre hűtőbe teszed.',
      'Lisztezett felületen fél centi vastagra nyújtod, és 5 centis köröket szaggatsz.',
      '170 fokos sütőben 10–12 percig sütöd: a keksz maradjon világos, csak az alja kapjon színt. Teljesen kihűtöd, mert melegen törik.',
      'A kekszek felének aljára vastagon dulce de leche-t kensz, és rányomod a párjukat.',
      'A kilátszó krémes szélüket kókuszreszelékbe forgatod.'
    ]
  },
  // Chile
  {
    id: 'cl_cazuela', name: 'Cazuela de ave (chilei csirkeleves sütőtökkel és kukoricával)', cuisine: 'delamerikai', country: 'CL', meal: ['ebed', 'vacsora'], time: 70, servings: 4,
    desc: 'Laktató, tiszta csirkeleves: minden tányérba jut egy darab csirke, egy szelet sütőtök, egy krumpli és egy darab kukoricacső.',
    about: 'A cazuela a chilei családi konyha alapja, a spanyol ragu és a mapuche őslakos ételek találkozásából született. Chilében úgy eszik, hogy a darabokat késsel-villával, a levét kanállal fogyasztják.',
    tip: 'Rizs helyett tehetsz bele egy marék cérnametéltet is; a végén egy felvert tojást csorgatva bele még gazdagabb lesz.',
    ing: [{ k: 'csirkecomb', a: '4 alsó vagy egész comb' }, { k: 'krumpli', a: '4 közepes' }, { k: 'tok', a: '4 vastag szelet sütőtök' }, { k: 'kukorica', a: '2 cső, megfelezve' },
      { k: 'repa', a: '1 db' }, { k: 'hagyma', a: '1 fej' }, { k: 'paprika', a: '½ piros' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'rizs', a: '4 ek' },
      { k: 'zoldbab', a: 'egy marék', opt: true }, { k: 'zoldfuszer', a: 'koriander vagy petrezselyem' }, { k: 'fuszerek', a: '1 tk oregánó, ½ tk kömény' }, { k: 'olaj', a: '2 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A combokat sózod, és egy nagy fazékban az olajon körbepirítod.',
      'Hozzáadod az apróra vágott hagymát, paprikát, a csíkokra vágott répát és a fokhagymát, megszórod a köménnyel és az oregánóval, és 3 percig pirítod.',
      'Felöntöd 2 liter vízzel, felforralod, lehabozod, és kis lángon 25 percig főzöd.',
      'Beleteszed a hámozott egész krumplikat, a sütőtökszeleteket és a kukoricát, és 10 percig főzöd.',
      'Hozzáadod a rizst és a zöldbabot, és még 15 percig főzöd, amíg minden puha.',
      'Mély tányérokba szeded úgy, hogy mindenkinek jusson egy-egy darab mindenből, és bőven megszórod friss korianderrel.'
    ]
  },
  {
    id: 'cl_porotos_granados', name: 'Porotos granados (chilei bab-sütőtök-kukorica ragu)', cuisine: 'delamerikai', country: 'CL', meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Krémes nyári egytál fehér babból, sütőtökből és kukoricából, bazsalikommal és paprikás hagymaalappal. Vegán, mégis nagyon laktató.',
    about: 'A chilei nyár, a január és február étele, amikor a friss bab, a kukorica és a tök egyszerre érik. Ez a hármas az amerikai őslakosok „három nővér” kertje, amit a spanyolok hagymával és paprikával egészítettek ki.',
    tip: 'A tök egy részét főzd szét: ettől lesz krémes a ragu. A friss bazsalikomot csak a végén keverd bele.',
    ing: [{ k: 'bab', a: '2 doboz fehér bab (vagy 30 dkg főtt)' }, { k: 'tok', a: '40 dkg sütőtök' }, { k: 'kukorica', a: '1 doboz vagy 2 cső' }, { k: 'hagyma', a: '1 fej' },
      { k: 'fokhagyma', a: '2 gerezd' }, { k: 'orolt_paprika', a: '1 ek' }, { k: 'zoldfuszer', a: 'egy csokor friss bazsalikom' }, { k: 'leveskocka', a: '6 dl zöldségalaplé' },
      { k: 'olaj', a: '3 ek' }, { k: 'fuszerek', a: '½ tk oregánó, ½ tk kömény' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A hagymát apróra vágod, és az olajon üvegesre párolod. Hozzáadod a fokhagymát, a köményt és az oregánót, majd lehúzod a tűzről, és belekevered a pirospaprikát.',
      'Hozzáadod a kockára vágott sütőtököt és az alaplevet, és 10 percig főzöd.',
      'Beleteszed a lecsepegtetett babot, és még 10 percig főzöd, időnként megkeverve. A tök egy része szétfő, és besűríti.',
      'Hozzáadod a kukoricát, és 5 percig főzöd.',
      'Sózod, borsozod, és a végén belekevered a felaprított bazsalikomot. Chilében paradicsomos-hagymás salátát (ensalada chilena) esznek mellé.'
    ]
  },
  {
    id: 'cl_sopaipillas', name: 'Sopaipillas (chilei sütőtökös lepény)', cuisine: 'delamerikai', country: 'CL', meal: ['reggeli', 'desszert'], time: 45, servings: 6,
    desc: 'Puha, sütőtökös kelt lepénykék olajban sütve, pebre salsával sósan, vagy fahéjas szirupban édesen.',
    about: 'Chilében télen, esős napokon minden utcasarkon sütik. Sósan az erős, korianderes pebre salsával eszik, édesen pedig chancaca (nádcukor) szirupban áztatva, ekkor a neve „sopaipillas pasadas”.',
    tip: 'A tésztát villával szurkáld meg sütés előtt, így nem fúvódik fel túlságosan és egyenletesen átsül.',
    ing: [{ k: 'tok', a: '30 dkg sütőtök, megfőzve és pürésítve' }, { k: 'liszt', a: '45 dkg' }, { k: 'vaj', a: '5 dkg, olvasztott' }, { k: 'fuszerek', a: '1 tk sütőpor' },
      { k: 'so', a: '1 tk' }, { k: 'olaj', a: 'a sütéshez' }, { k: 'paradicsom', a: '2 db (pebre salsához)' }, { k: 'hagyma', a: '½ fej' }, { k: 'zoldfuszer', a: 'koriander' },
      { k: 'chilipaprika', a: '1 db' }, { k: 'citrom', a: '½ db', opt: true }],
    steps: [
      'A lisztet a sütőporral és a sóval összekevered. Hozzáadod a kihűlt sütőtökpürét és az olvasztott vajat, és puha, rugalmas tésztát gyúrsz. Ha ragad, egy kevés liszt, ha száraz, egy kevés langyos víz.',
      'Letakarva 15 percig pihenteted.',
      'Fél centi vastagra nyújtod, 8–10 centis köröket szaggatsz, és mindegyiket villával megszurkálod.',
      'Bő, forró olajban mindkét oldalukat aranybarnára sütöd, papírtörlőre szeded.',
      'A pebre salsához a paradicsomot, a hagymát, a chilit és a koriandert nagyon apróra vágod, sóval, egy kevés olajjal és citromlével összekevered.',
      'Melegen tálalod a pebrével. Édesen: barna cukorból, vízből és fahéjból sűrű szirupot főzöl, és a lepényeket egy percre beleforgatod.'
    ]
  },
  // Kolumbia
  {
    id: 'co_ajiaco', name: 'Ajiaco (bogotái csirkés-krumplis leves)', cuisine: 'delamerikai', country: 'CO', meal: ['ebed', 'vacsora'], time: 75, servings: 6,
    desc: 'Sűrű, krémes csirkeleves háromféle krumpliból és kukoricacsövekből, tejföllel, kapribogyóval és avokádóval tálalva.',
    about: 'Bogotá jellegzetes étele: a hűvös, 2600 méter magasan fekvő fővárosban vasárnapi ebéd. A hagyományos változathoz háromféle andoki krumpli és a guasca nevű fűszernövény kell; a krumplifajták közül az egyik szétfő, ez sűríti be a levest.',
    tip: 'Guasca helyett egy kevés szárított oregánó és kakukkfű jó pótlék. Használj lisztes és sárga húsú krumplit vegyesen, hogy legyen ami szétfő és ami egészben marad.',
    ing: [{ k: 'csirkemell', a: '2 db (vagy 4 comb)' }, { k: 'krumpli', a: '1,2 kg vegyesen (lisztes és sárga húsú)' }, { k: 'kukorica', a: '3 cső, harmadolva' }, { k: 'hagyma', a: '1 fej + 2 szál újhagyma' },
      { k: 'fokhagyma', a: '3 gerezd' }, { k: 'leveskocka', a: '2 l csirkealaplé' }, { k: 'tejszin', a: '2 dl tejföl vagy főzőtejszín' }, { k: 'avokado', a: '2 db' },
      { k: 'zoldfuszer', a: 'koriander' }, { k: 'fuszerek', a: '2 ek kapribogyó, 1 tk szárított oregánó, ½ tk kakukkfű' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'Az alaplét felforralod a csirkével, a félbevágott hagymával, a fokhagymával és az újhagymával, és kis lángon 25 percig főzöd. A csirkét kiveszed, és széttépkeded.',
      'A lisztes krumplit vékony szeletekre, a sárga húsút nagyobb kockákra vágod, és a lébe teszed a kukoricával együtt.',
      'Belekevered az oregánót és a kakukkfüvet, és kb. 30 percig főzöd. A vékony szeletek szétfőnek, a levest egy fakanállal kissé össze is törheted, hogy krémes legyen.',
      'Visszateszed a csirkét, sózod, borsozod, és még 5 percig főzöd.',
      'Tányérokba szeded, mindenkinek jut egy darab kukorica. Tejfölt, kapribogyót, avokádószeleteket és koriandert tálalsz mellé, mindenki ízlés szerint teszi bele.'
    ]
  },
  {
    id: 'co_arepas', name: 'Arepas con hogao (kolumbiai kukoricalepény paradicsomos hagymamártással)', cuisine: 'delamerikai', country: 'CO', meal: ['reggeli', 'vacsora'], time: 35, servings: 4,
    desc: 'Kívül ropogós, belül puha sajtos kukoricalepények, a tetejükön hogao, a kolumbiai konyha paradicsomos-újhagymás alapmártása.',
    about: 'Az arepát már a spanyolok előtt is sütötték az Andokban és a karibi partvidéken. Kolumbiában és Venezuelában a mindennapi kenyér szerepét tölti be; a hogao pedig szinte minden kolumbiai étel mellé kerül.',
    tip: 'Masarepa (előfőzött kukoricaliszt, pl. P.A.N.) kell hozzá, a sima kukoricaliszt vagy polenta nem áll össze. Latin-amerikai és ázsiai boltokban, illetve online kapható.',
    ing: [{ k: 'masarepa', a: '25 dkg' }, { k: 'sajt', a: '10 dkg reszelt (mozzarella vagy trappista)' }, { k: 'vaj', a: '2 dkg' }, { k: 'paradicsom', a: '4 db' },
      { k: 'ujhagyma', a: '1 csokor' }, { k: 'hagyma', a: '½ fej' }, { k: 'fokhagyma', a: '1 gerezd' }, { k: 'fuszerek', a: '½ tk kömény' }, { k: 'olaj', a: '3 ek' }, { k: 'so', a: '1 tk' }],
    steps: [
      'A masarepát a sóval összekevered, felöntöd 3,5 dl langyos vízzel, és puha tésztává gyúrod. Belegyúrod a sajtot és a vajat, majd 5 percig pihenteted.',
      'A hogaóhoz az újhagymát és a hagymát felaprítod, és 2 ek olajon 5 percig párolod. Hozzáadod a fokhagymát, a köményt és a lereszelt vagy apróra vágott paradicsomot, és 10–15 percig sűrűre főzöd. Sózod.',
      'A tésztából 8 golyót formázol, és 1 centi vastag korongokká lapítod.',
      'Egy enyhén olajozott serpenyőben közepes lángon oldalanként 5–6 percig sütöd, amíg kérget kapnak. Megkopogtatva üregesen kell szólniuk.',
      'Melegen, a hogaóval a tetejükön tálalod. Tojásrántotta vagy avokádó is illik hozzá.'
    ]
  },
  {
    id: 'co_sudado_pollo', name: 'Sudado de pollo (kolumbiai párolt csirke krumplival)', cuisine: 'delamerikai', country: 'CO', meal: ['ebed', 'vacsora'], time: 60, servings: 4,
    desc: 'Paradicsomos-hagymás lében, fedő alatt párolt csirke krumplival, sáfrányos-köményes illattal, fehér rizzsel tálalva.',
    about: 'A „sudado” szó szerint „izzasztott”-at jelent: a hús a saját gőzében, kevés folyadékban párolódik. Kolumbiában a hétköznapi családi ebéd egyik leggyakoribb étele.',
    tip: 'Kolumbiában achiote (annatto) adja a színét; ha nincs, egy csipet kurkuma és egy kevés pirospaprika is szép narancssárgára festi.',
    ing: [{ k: 'csirkecomb', a: '1 kg felső és alsó comb' }, { k: 'krumpli', a: '60 dkg' }, { k: 'paradicsom', a: '4 db' }, { k: 'hagyma', a: '1 fej' }, { k: 'ujhagyma', a: '3 szál' },
      { k: 'paprika', a: '1 piros' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'rizs', a: '30 dkg (köretnek)' }, { k: 'zoldfuszer', a: 'koriander' },
      { k: 'fuszerek', a: '1 tk kömény, ½ tk kurkuma vagy achiote, 1 babérlevél' }, { k: 'olaj', a: '2 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A csirkét sózod, borsozod, megszórod a köménnyel és a kurkumával, és 15 percig állni hagyod.',
      'Egy széles lábasban az olajon megfonnyasztod a felaprított hagymát, újhagymát és paprikát, majd a fokhagymát.',
      'Hozzáadod a kockára vágott paradicsomot, és 5 percig főzöd, amíg szószos lesz.',
      'Beleteszed a csirkét és a babérlevelet, ráöntesz 2 dl vizet, és lefedve, kis lángon 15 percig párolod.',
      'Hozzáadod a nagy darabokra vágott krumplit, és még 20–25 percig párolod fedő alatt, amíg a krumpli puha és a szósz besűrűsödik.',
      'Friss korianderrel, fehér rizzsel tálalod; avokádószelet is illik mellé.'
    ]
  },
  // Venezuela
  {
    id: 've_reina_pepiada', name: 'Arepa reina pepiada (avokádós csirkesalátával töltött arepa)', cuisine: 'delamerikai', country: 'VE', meal: ['ebed', 'vacsora'], time: 45, servings: 4,
    desc: 'Ropogós kukoricalepény, kettévágva és megtömve krémes, avokádós-majonézes tépett csirkesalátával.',
    about: 'Caracasban 1955-ben nevezték el a venezuelai Miss World győztes, Susana Duijm tiszteletére: a „reina pepiada” jelentése „csinos királynő”. Ma a legnépszerűbb arepatöltelék.',
    tip: 'Az arepák akkor jók, ha megkopogtatva üregesen szólnak: ekkor könnyű felvágni és megtölteni őket.',
    ing: [{ k: 'masarepa', a: '25 dkg' }, { k: 'csirkemell', a: '50 dkg' }, { k: 'avokado', a: '2 érett' }, { k: 'citrom', a: '1 lime' }, { k: 'hagyma', a: '½ lilahagyma' },
      { k: 'fokhagyma', a: '1 gerezd' }, { k: 'mustar', a: '3 ek majonéz' }, { k: 'zoldfuszer', a: 'koriander' }, { k: 'olaj', a: '1 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A csirkét sós vízben a fokhagymával 20 percig főzöd, kihűtöd, és vékonyra tépkeded.',
      'Az avokádót villával összetöröd a lime levével, belekevered a majonézt, a nagyon apróra vágott lilahagymát és a koriandert. Sózod, borsozod, és belekevered a csirkét.',
      'A masarepát 1 tk sóval összekevered, 3,5 dl langyos vízzel puha tésztává gyúrod, és 5 percig pihenteted.',
      '8 golyót formázol, és 1,5 centi vastag korongokká lapítod.',
      'Enyhén olajozott serpenyőben közepes lángon oldalanként 6–7 percig sütöd, majd 200 fokos sütőben még 10 percig, hogy belül is átsüljenek.',
      'Az arepákat oldalról felvágod, mint egy pitát, és bőven megtöltöd a csirkés-avokádós salátával.'
    ]
  },
  // Uruguay
  {
    id: 'uy_chivito', name: 'Chivito (uruguayi steakes szendvics)', cuisine: 'delamerikai', country: 'UY', meal: ['ebed', 'vacsora'], time: 30, servings: 4,
    desc: 'Puha zsemlébe rétegzett vékony marhaszelet, sonka, olvasztott sajt, bacon, tükörtojás, saláta, paradicsom és majonéz.',
    about: 'Uruguay nemzeti szendvicse. A legenda szerint 1946-ban Punta del Este egyik éttermében egy argentin vendég gidahúst (chivito) kért; nem volt, így marhaszeletet kapott mindenféle feltéttel, és a név rajta maradt.',
    tip: 'A marhát nagyon vékonyra klopfold és csak percekig süsd erős lángon, különben kemény lesz.',
    ing: [{ k: 'marha', a: '4 vékony szelet hátszín vagy felsál' }, { k: 'kenyer', a: '4 nagy, puha zsemle' }, { k: 'sonka', a: '4 szelet' }, { k: 'sajt', a: '4 szelet mozzarella vagy trappista' },
      { k: 'szalonna', a: '8 szelet bacon' }, { k: 'tojas', a: '4 db' }, { k: 'salata', a: '4 levél' }, { k: 'paradicsom', a: '1 db' }, { k: 'mustar', a: '4 ek majonéz' },
      { k: 'olivabogyo', a: 'néhány zöld olivabogyó', opt: true }, { k: 'olaj', a: '1 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A marhaszeleteket fólia között fél centi alá klopfolod, sózod, borsozod.',
      'A bacont egy serpenyőben ropogósra sütöd, kiszeded. A zsírján megsütöd a tükörtojásokat, a sárgájuk maradjon folyós.',
      'Egy nagyon forró serpenyőben az olajon a húsokat oldalanként 1 percig sütöd. A második oldalra rögtön ráteszed a sonkát és a sajtot, és fedővel letakarva megolvasztod.',
      'A zsemléket kettévágod és megpirítod, mindkét felüket majonézzel kened.',
      'Rétegezed: saláta, paradicsom, sajtos-sonkás hús, bacon, tükörtojás, olivabogyó, a zsemle teteje. Uruguayban sült krumpli és orosz hússaláta jár mellé.'
    ]
  },
  // Ecuador
  {
    id: 'ec_locro_papa', name: 'Locro de papa (ecuadori sajtos krumplikrémleves)', cuisine: 'delamerikai', country: 'EC', meal: ['ebed', 'vacsora'], time: 45, servings: 4,
    desc: 'Selymes, sárga krumplileves olvadó sajtdarabkákkal, avokádóval tálalva. Egyszerű, olcsó, és nagyon megnyugtató.',
    about: 'Az Andok hegyvidékének egyik legrégebbi étele, az inkák krumplikultúrájából ered. Quitóban szinte minden menü levese, általában avokádó és pirított kukoricaszem kerül mellé.',
    tip: 'A krumpli egy részét a lábasban törd össze, a többit hagyd darabosan: így lesz egyszerre krémes és tartalmas.',
    ing: [{ k: 'krumpli', a: '1 kg' }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'tej', a: '3 dl' }, { k: 'sajt', a: '15 dkg (feta és mozzarella keverve, vagy friss sajt)' },
      { k: 'avokado', a: '1 db' }, { k: 'vaj', a: '3 dkg' }, { k: 'zoldfuszer', a: 'koriander vagy újhagyma' }, { k: 'fuszerek', a: '1 tk kömény, ½ tk kurkuma vagy achiote' },
      { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A hagymát apróra vágod, és a vajon üvegesre párolod. Hozzáadod a fokhagymát, a köményt és a kurkumát, és fél percig pirítod.',
      'Beleteszed a kockára vágott krumplit, felöntöd 1 liter vízzel, sózod, és 20–25 percig főzöd, amíg nagyon puha.',
      'A krumpli kb. felét egy krumplinyomóval a lábasban összetöröd.',
      'Hozzáöntöd a tejet, és összeforralod.',
      'Lehúzod a tűzről, és belekevered a felkockázott sajtot, ami félig megolvad.',
      'Avokádószeletekkel és friss zölddel tálalod.'
    ]
  },
  // Bolívia
  {
    id: 'bo_sopa_mani', name: 'Sopa de maní (bolíviai földimogyoró-leves)', cuisine: 'delamerikai', country: 'BO', meal: ['ebed', 'vacsora'], time: 60, servings: 4,
    desc: 'Krémes, földimogyorós marhahúsleves zöldségekkel és tésztával, a tetején ropogós sült krumpli és friss petrezselyem.',
    about: 'Cochabamba városának híres levese, Bolíviában ünnepeken és vasárnap kerül az asztalra. A földimogyoró Dél-Amerikából származik, az Andokban már ezer évekkel ezelőtt termesztették.',
    tip: 'A hagyományos változat nyers mogyoróból készül; cukrozatlan, natúr mogyoróvajjal sokkal gyorsabb, és ugyanolyan krémes.',
    ing: [{ k: 'marha', a: '50 dkg leveshús (pl. lábszár)' }, { k: 'mogyorovaj', a: '15 dkg natúr, cukrozatlan' }, { k: 'krumpli', a: '50 dkg' }, { k: 'repa', a: '1 db' },
      { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'borso', a: '10 dkg' }, { k: 'teszta', a: '5 dkg rövid tészta (pl. csiga)' },
      { k: 'zoldfuszer', a: 'petrezselyem' }, { k: 'fuszerek', a: '1 tk kömény, 1 tk oregánó' }, { k: 'olaj', a: 'a sütéshez' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A húst 2 liter hideg vízben felteszed, felforralod, lehabozod, és kis lángon 40 percig főzöd. Kiveszed, felkockázod.',
      'A hagymát apróra vágod, és 2 ek olajon megpárolod a fokhagymával, a köménnyel és az oregánóval.',
      'A mogyoróvajat egy kevés forró lével csomómentesre kevered, és a hagymával együtt a levesbe teszed. Visszateszed a húst.',
      'Hozzáadod a kockára vágott répát és a krumpli felét kockázva, és 10 percig főzöd. Beleteszed a borsót és a tésztát, és még 10 percig főzöd. Sózod, borsozod.',
      'A krumpli másik felét vékony hasábokra vágod, és olajban ropogósra sütöd.',
      'A levest a sült krumplival és bőven petrezselyemmel a tetején tálalod.'
    ]
  },
  // Paraguay
  {
    id: 'py_sopa_paraguaya', name: 'Sopa paraguaya (sajtos-hagymás kukoricakenyér)', cuisine: 'delamerikai', country: 'PY', meal: ['reggeli', 'ebed', 'vacsora'], time: 60, servings: 8,
    desc: 'A neve ellenére nem leves: tömör, nedves, hagymás-sajtos kukoricalepény sütőben sütve. Grillezett hús mellé vagy magában is jó.',
    about: 'Paraguay nemzeti étele. A legenda szerint Carlos Antonio López elnök szakácsa túl sok kukoricalisztet tett a levesbe, és megsütötte a sűrű masszát; az elnöknek ízlett, és „paraguayi leves” néven maradt fenn.',
    tip: 'A hagymát lassan, puhára párold, ne pirítsd: az édes hagyma adja a sopa jellegzetes ízét.',
    ing: [{ k: 'kukoricadara', a: '30 dkg finom kukoricaliszt vagy polenta' }, { k: 'hagyma', a: '2 nagy fej' }, { k: 'sajt', a: '30 dkg (feta és trappista keverve)' }, { k: 'tojas', a: '4 db' },
      { k: 'tej', a: '4 dl' }, { k: 'joghurt', a: '1 dl', opt: true }, { k: 'kukorica', a: '1 doboz', opt: true }, { k: 'vaj', a: '10 dkg' }, { k: 'fuszerek', a: '1 tk sütőpor' }, { k: 'so', a: '1 tk' }],
    steps: [
      'A hagymát vékonyra szeleteled, és a vaj felén kis lángon 10 percig puhára párolod, majd kihűtöd.',
      'A tojásokat a maradék olvasztott vajjal, a tejjel és a joghurttal összekevered.',
      'Hozzáadod a kukoricalisztet, a sütőport és a sót, majd a morzsolt-reszelt sajtot, a hagymát és a lecsepegtetett kukoricát. Közepesen sűrű masszát kapsz.',
      '10 percig pihenteted, hogy a liszt megszívja magát.',
      'Kivajazott, kb. 20×30 cm-es tepsibe öntöd, és 190 fokos sütőben 40–45 percig sütöd, amíg a teteje aranybarna, és a közepébe szúrt tű tisztán jön ki.',
      'Langyosan, kockákra vágva tálalod.'
    ]
  }
]);

App.HARD_RECIPES = (App.HARD_RECIPES || []).concat(['us_pulled_pork', 'us_fried_chicken', 'pe_causa', 'mx_cochinita', 'mx_birria', 'br_pao_queijo', 've_reina_pepiada']);
