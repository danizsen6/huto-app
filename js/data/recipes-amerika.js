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
  }
]);

App.HARD_RECIPES = (App.HARD_RECIPES || []).concat(['us_pulled_pork', 'us_fried_chicken', 'pe_causa', 'mx_cochinita', 'mx_birria', 'br_pao_queijo']);
