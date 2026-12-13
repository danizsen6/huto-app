// V7.6 – Még 100 recept a TasteAtlas autentikus receptgyűjteményéből (legjobbra értékeltek), azok közül, amik
// otthon, magyar boltokból jól elkészíthetők, és még nem voltak az appban. A szövegek saját szavaink.
window.App = window.App || {};

App.RECIPES = (App.RECIPES || []).concat([
  // ================= Olasz =================
  {
    id: 'it_bigoli_anatra', name: 'Bigoli con l’anatra (vastag spagetti kacsaraguval)', cuisine: 'olasz', country: 'IT',
    meal: ['ebed', 'vacsora'], time: 120, servings: 4,
    desc: 'Vastag, érdes felületű házi spagetti fehérboros, zsályás kacsaraguval, amit a kacsa alaplevében főzött tészta még ízesebbé tesz.',
    about: 'Veneto vidéki konyhájának ünnepi tésztája, Vicenza környékéről. A bigolit régen egy kézi présen (bigolaro) nyomták ki, és hagyományosan abban a lében főzték, amiben előtte a kacsa főtt.',
    tip: 'Ha nincs bigoli, a vastag spagetti vagy a bucatini is jó. A tésztát főzd a kacsa alaplevében: egészen más lesz az íze.',
    ing: [{ k: 'kacsa', a: '2 kacsacomb + a kacsa nyaka, szárnya (ha van)' }, { k: 'teszta', a: '40 dkg bigoli vagy vastag spagetti' }, { k: 'hagyma', a: '1 fej' }, { k: 'repa', a: '1 db' },
      { k: 'zeller', a: '1 szár' }, { k: 'bor', a: '1,5 dl fehérbor' }, { k: 'vaj', a: '3 dkg' }, { k: 'sajt', a: 'grana padano' }, { k: 'olaj', a: '2 ek' },
      { k: 'fuszerek', a: '4 zsályalevél, 1 ág rozmaring, 1 babérlevél' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A kacsacombokat a nyakkal és a szárnnyal, a fél hagymával, a répa felével és a zeller felével 2 liter sós vízben 1 órán át főzöd. A húst lefejted a csontról és apróra vágod, a levet leszűröd.',
      'A maradék hagymát, répát és zellert nagyon apróra vágod, és az olajon meg a vajon 10 percig puhára párolod a zsályával és a rozmaringgal.',
      'Hozzáadod a kacsahúst, pár percig pirítod, felöntöd a borral, majd 3 dl alaplével, és 20 percig főzöd, amíg szaftos ragu lesz. Sózod, borsozod.',
      'A tésztát a maradék kacsa-alaplében (vízzel kiegészítve) kifőzöd.',
      'A tésztát a raguba forgatod egy kevés főzőlével, és reszelt sajttal tálalod.'
    ]
  },
  {
    id: 'it_focaccia_recco', name: 'Focaccia di Recco (vékony, sajttal töltött ligúriai lepény)', cuisine: 'olasz', country: 'IT',
    meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Papírvékony, kelesztés nélküli tésztarétegek között olvadt, krémes friss sajt, forró sütőben foltosra sütve.',
    about: 'Recco, a ligúriai halászfalu oltalom alatt álló különlegessége, a hagyomány szerint a 12. századig nyúlik vissza. A tészta csak liszt, víz, olaj és só, és olyan vékonyra húzzák, hogy átlátszik rajta a kéz.',
    tip: 'A stracchino (crescenza) helyett keverj össze mascarponét és mozzarellát, vagy használj sós túrót tejföllel: a lényeg, hogy krémes legyen.',
    ing: [{ k: 'liszt', a: '25 dkg (nagy sikértartalmú)' }, { k: 'olaj', a: '6 ek extra szűz olívaolaj' }, { k: 'sajt', a: '40 dkg stracchino vagy crescenza (vagy mascarpone + mozzarella)' }, { k: 'so', a: '1 tk + a tetejére' }],
    steps: [
      'A lisztet összekevered a sóval, 2 ek olajjal és kb. 1,3 dl langyos vízzel, és 10 percig sima, rugalmas tésztává gyúrod. Két részre osztod, és letakarva 30 percig pihenteted.',
      'A sütőt a lehető legmagasabb fokozatra (250–280 fok) melegíted, a tepsit is bent hagyod.',
      'Az egyik tésztát vékonyra nyújtod, majd a kézfejeden kifelé húzogatva papírvékonyra nyújtod, és egy kiolajozott, kerek tepsibe fekteted.',
      'A sajtot diónyi darabokban egyenletesen elszórod rajta.',
      'A másik tésztát is papírvékonyra húzod, ráfekteted, a széleket lenyomod, a felesleget levágod. A tetején ujjaddal kis lyukakat tépsz.',
      'Meglocsolod olajjal, megszórod sóval, és 8–12 perc alatt foltosra, aranybarnára sütöd. Forrón, szeletelve tálalod.'
    ]
  },
  {
    id: 'it_piadina', name: 'Piadina romagnola (sonkás-sajtos-rukkolás romagnai lepény)', cuisine: 'olasz', country: 'IT',
    meal: ['reggeli', 'ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Vékony, zsíros-sós, serpenyőben sütött kelesztetlen lepény, melegen összehajtva prosciuttóval, krémes sajttal és rukkolával.',
    about: 'Az Emilia-Romagna tengerpartjának, Riminitől Cesenáig, utcai étele, amit a piadinerie nevű bódékban sütnek. A régi parasztcsaládok mindennapi kenyere volt, a disznózsír adja a puha, omlós tésztáját.',
    tip: 'Zsír helyett olívaolajjal is készülhet, de a hagyományos zsíros változat a puhább. A sütés alatt villával szurkáld meg, ha nagyon felhólyagosodik.',
    ing: [{ k: 'liszt', a: '50 dkg' }, { k: 'zsir', a: '8 dkg' }, { k: 'tej', a: '1 dl' }, { k: 'eleszto', a: '1 tk sütőpor (élesztő helyett)' }, { k: 'so', a: '1 tk' },
      { k: 'sonka', a: '20 dkg prosciutto crudo' }, { k: 'sajt', a: '25 dkg squacquerone vagy stracchino (vagy mozzarella)' }, { k: 'salata', a: '5 dkg rukkola' }],
    steps: [
      'A lisztet összekevered a sütőporral és a sóval, hozzáadod a puha zsírt, a tejet és kb. 1,5 dl langyos vizet, és sima tésztává gyúrod. Letakarva 30 percig pihenteted.',
      '6–8 részre osztod, és mindegyiket 3 mm vékony, tányérnyi korongra nyújtod.',
      'Egy száraz öntöttvas serpenyőt nagyon forróra hevítesz, és a lepényeket oldalanként 1–2 percig sütöd, amíg foltosan barnul.',
      'A meleg lepény egyik felére krémes sajtot kensz, rá sonkát és rukkolát teszel, és félbehajtod.',
      'Azonnal, melegen tálalod.'
    ]
  },
  {
    id: 'it_gricia', name: 'Pasta alla gricia (guancialés-pecorinós római tészta)', cuisine: 'olasz', country: 'IT',
    meal: ['ebed', 'vacsora'], time: 25, servings: 4,
    desc: 'Ropogós, zsírjára sült guanciale, pecorino romano és bors, a tésztavízzel krémesre forgatva. Az amatriciana paradicsom nélküli őse.',
    about: 'A római tésztanégyes (cacio e pepe, gricia, amatriciana, carbonara) középső tagja, a pásztorok étele a Róma környéki hegyekből. Az ételt Grisciano falu nevével is összekötik.',
    tip: 'A guanciale (sertéspofa) zsírja adja az ízt: lassan, közepes lángon süsd ki, ne siess vele.',
    ing: [{ k: 'teszta', a: '40 dkg rigatoni vagy spagetti' }, { k: 'szalonna', a: '15 dkg guanciale (vagy pancetta)' }, { k: 'sajt', a: '8 dkg pecorino romano' }, { k: 'bors', a: '1 tk frissen tört' }, { k: 'so', a: 'a főzővízhez' }],
    steps: [
      'A guancialét 1 cm-es csíkokra vágod, és egy hideg serpenyőben közepes lángon 8–10 perc alatt lassan ropogósra sütöd. A pörcöt kiszeded, a zsírt a serpenyőben hagyod.',
      'A tésztát kevés, sós vízben kifőzöd, 1 perccel kevesebb ideig, mint a csomagoláson írt.',
      'A serpenyőbe a zsírhoz teszed a borsot, fél percig pirítod, majd hozzáadsz egy merőkanál tésztavizet.',
      'A tésztát a serpenyőbe emeled, és rázogatva 1 percig forgatod. Levéve a tűzről apránként hozzáadod a reszelt pecorinót és még egy kis főzővizet, és krémes szósszá forgatod.',
      'Visszakevered a pörc nagy részét, a többit a tetejére szórod, és borssal tálalod.'
    ]
  },
  {
    id: 'it_amatriciana', name: 'Amatriciana (paradicsomos-guancialés bucatini)', cuisine: 'olasz', country: 'IT',
    meal: ['ebed', 'vacsora'], time: 35, servings: 4,
    desc: 'Bucatini guanciale zsírjában főzött, kicsit csípős paradicsomszósszal és rengeteg pecorinóval.',
    about: 'Amatrice hegyi városkából származik, Lazio és Abruzzo határán; a római trattoriák ma is a négy nagy tészta egyikeként tartják számon. Hagyma és fokhagyma nem kerül bele, a helyiek ebben szigorúak.',
    tip: 'A pörcöt a szósz főzése alatt vedd ki, és csak a végén tedd vissza, így ropogós marad.',
    ing: [{ k: 'teszta', a: '40 dkg bucatini vagy spagetti' }, { k: 'szalonna', a: '15 dkg guanciale (vagy pancetta)' }, { k: 'paradicsomszosz', a: '40 dkg hámozott paradicsom (konzerv)' },
      { k: 'bor', a: '½ dl fehérbor', opt: true }, { k: 'sajt', a: '8 dkg pecorino romano' }, { k: 'chilipaprika', a: '1 kis szárított chili' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A guancialét csíkokra vágod, és hideg serpenyőben, közepes lángon ropogósra sütöd. A pörcöt kiszeded.',
      'A zsírban fél percig pirítod a morzsolt chilit, felöntöd a borral, majd hozzáadod a kézzel összetört paradicsomot. Sózod, és 12–15 percig főzöd.',
      'Közben a tésztát sós vízben al dentére főzöd.',
      'A tésztát a szószba emeled, visszateszed a pörc nagy részét, és egy kevés főzővízzel összeforgatod.',
      'Levéve a tűzről belekevered a pecorino felét. A maradékkal megszórva tálalod.'
    ]
  },
  {
    id: 'it_risotto_milanese', name: 'Risotto alla milanese (sáfrányos milánói rizottó)', cuisine: 'olasz', country: 'IT',
    meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Aranysárga, krémes rizottó sáfránnyal, vajjal és parmezánnal, hagyományosan velőscsonttal. Az ossobuco klasszikus kísérője.',
    about: 'A legenda szerint 1574-ben egy üvegfestő segédje színezte sáfránnyal a lakodalmi rizst Milánóban, mert a mestere is sáfránnyal festette a dóm ablakait. Ma Milánó jelképe, a vendéglőkben ossobucóval tálalják.',
    tip: 'A sáfrányt áztasd be egy kevés meleg alaplében, és csak a főzés közepén add hozzá: így marad szép a színe és az illata.',
    ing: [{ k: 'rizs', a: '32 dkg carnaroli vagy arborio' }, { k: 'hagyma', a: '1 kis fej' }, { k: 'leveskocka', a: '1,2 l marha- vagy csirkealaplé' }, { k: 'bor', a: '1 dl fehérbor' },
      { k: 'vaj', a: '8 dkg' }, { k: 'sajt', a: '6 dkg parmezán' }, { k: 'marha', a: '1 darab velőscsont (a velő)', opt: true }, { k: 'fuszerek', a: '1 g sáfrány (1 tasak)' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Az alaplevet felforralod és melegen tartod. A sáfrányt 1 dl alaplében beáztatod.',
      'Egy lábasban 3 dkg vajon (és a csontvelőn) üvegesre párolod a finomra vágott hagymát.',
      'Hozzáadod a rizst, és 2 percig pirítod, majd felöntöd a borral, és elforralod.',
      'Merőkanalanként adod hozzá a forró alaplét, folyamatosan kevergetve. Kb. 8 perc után beleöntöd a sáfrányos levet. Összesen 17–18 perc alatt al dente lesz.',
      'Levéve a tűzről belekevered a maradék hideg vajat és a parmezánt, erőteljesen krémesre dolgozod, és 2 percig fedő alatt pihenteted.'
    ]
  },
  {
    id: 'it_vongole', name: 'Spaghetti alle vongole (vénuszkagylós spagetti)', cuisine: 'olasz', country: 'IT',
    meal: ['ebed', 'vacsora'], time: 30, servings: 4,
    desc: 'Spagetti fokhagymás, boros, petrezselymes olívaolajban, frissen kinyílt vénuszkagylókkal és azok sós levével.',
    about: 'Nápoly és az egész olasz tengerpart nagy klasszikusa, a karácsonyesti halas vacsora állandó szereplője. A szósz nem más, mint a kagylók saját leve, olajjal és a tészta keményítőjével összeforgatva.',
    tip: 'A kagylókat előtte áztasd 1 órán át sós vízben, hogy kiadják a homokot, és dobd ki azokat, amelyek főzés után is zárva maradnak.',
    ing: [{ k: 'teszta', a: '40 dkg spagetti' }, { k: 'tenger', a: '1 kg vénuszkagyló' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'olaj', a: '6 ek extra szűz olívaolaj' },
      { k: 'bor', a: '1 dl fehérbor' }, { k: 'chilipaprika', a: '1 kis chili', opt: true }, { k: 'zoldfuszer', a: '1 csokor petrezselyem' }, { k: 'so', a: 'a főzővízhez' }],
    steps: [
      'A kagylókat 1 órára hideg, sós vízbe áztatod, majd átöblíted.',
      'A tésztát feltéve elkezded főzni sós vízben.',
      'Egy nagy serpenyőben az olajon fél percig pirítod a szeletelt fokhagymát és a chilit, beleteszed a kagylókat, felöntöd a borral, lefeded, és 3–4 percig főzöd, amíg kinyílnak.',
      'A tésztát 2 perccel korábban leszűröd, és a kagylók levébe emeled. 2 percig forgatva, egy kevés főzővízzel készre főzöd, amíg a szósz krémes lesz.',
      'Belekevered a bő apróra vágott petrezselymet, és egy kevés nyers olívaolajjal tálalod.'
    ]
  },
  {
    id: 'it_norma', name: 'Pasta alla Norma (szicíliai padlizsános tészta ricottával)', cuisine: 'olasz', country: 'IT',
    meal: ['ebed', 'vacsora'], time: 45, servings: 4,
    desc: 'Rövid tészta bazsalikomos paradicsomszósszal és puhára sült padlizsánkockákkal, a tetején sós, reszelt, érlelt ricottával.',
    about: 'Catania jelképe, Bellini Norma című operájáról kapta a nevét: egy 19. századi író szerint olyan tökéletes volt, mint az opera. A ricotta salata a juhtúró érlelt, reszelhető változata.',
    tip: 'Ricotta salata helyett jó a feta vagy a pecorino. A padlizsánt süsd elég olajban, aranybarnára, így lesz krémes a belseje.',
    ing: [{ k: 'teszta', a: '40 dkg penne vagy rigatoni' }, { k: 'padlizsan', a: '2 db' }, { k: 'paradicsomszosz', a: '7 dl passata vagy hámozott paradicsom' }, { k: 'fokhagyma', a: '2 gerezd' },
      { k: 'olaj', a: '1 dl olívaolaj' }, { k: 'feta', a: '10 dkg ricotta salata vagy feta' }, { k: 'zoldfuszer', a: '1 csokor bazsalikom' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A padlizsánt 2 cm-es kockákra vágod, megsózod, 20 percig állni hagyod, majd szárazra törlöd.',
      'Egy serpenyőben az olaj nagyobbik részén a padlizsánt adagonként aranybarnára sütöd, papírtörlőre szeded.',
      'Egy lábasban a maradék olajon fél percig pirítod a szeletelt fokhagymát, hozzáadod a paradicsomot, sózod, és 15 percig főzöd. A végén belekevered a bazsalikom felét.',
      'A tésztát sós vízben kifőzöd, és a szószba forgatod a padlizsán felével.',
      'Tányérra szeded, a tetejére a maradék padlizsánt, sok reszelt ricotta salatát és bazsalikomot teszel.'
    ]
  },
  {
    id: 'it_puttanesca', name: 'Spaghetti alla puttanesca (olívás-kapribogyós-szardellás spagetti)', cuisine: 'olasz', country: 'IT',
    meal: ['ebed', 'vacsora'], time: 25, servings: 4,
    desc: 'Gyors, harsány nápolyi tészta: paradicsom, fekete olívabogyó, kapribogyó, szardella, fokhagyma és chili.',
    about: 'Nápolyi kamraétel az 1950-es évekből: abból készült, ami mindig volt a polcon. A nevéről sok legenda kering, a legvalószínűbb, hogy egy ischiai vendéglős rögtönözte késő este, a „bármit, amit találsz” kérésre.',
    tip: 'A szardellát a forró olajban oldd fel teljesen: nem lesz halas íze, csak mély, sós alapot ad.',
    ing: [{ k: 'teszta', a: '40 dkg spagetti' }, { k: 'paradicsomszosz', a: '40 dkg hámozott paradicsom' }, { k: 'olivabogyo', a: '10 dkg fekete (gaeta vagy kalamata)' },
      { k: 'fuszerek', a: '2 ek kapribogyó, 1 tk oregánó' }, { k: 'halszosz', a: '4–6 filé szardella olajban (vagy 1 ek halszósz)' }, { k: 'fokhagyma', a: '3 gerezd' },
      { k: 'chilipaprika', a: '1 kis chili' }, { k: 'olaj', a: '4 ek olívaolaj' }, { k: 'zoldfuszer', a: 'petrezselyem' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A tésztát sós vízben elkezded főzni.',
      'Egy serpenyőben az olajon fél percig pirítod a szeletelt fokhagymát és a chilit, majd hozzáadod a szardellát, és kevergetve feloldod.',
      'Hozzáadod az összetört paradicsomot, a félbevágott olívabogyót és az átöblített kapribogyót, és 10 percig főzöd.',
      'A tésztát al dente a szószba emeled, egy kevés főzővízzel összeforgatod.',
      'Petrezselyemmel megszórva tálalod. Sajt nem kell hozzá.'
    ]
  },
  {
    id: 'it_caponata', name: 'Caponata (szicíliai édes-savanyú padlizsánragu)', cuisine: 'olasz', country: 'IT',
    meal: ['ebed', 'vacsora'], time: 60, servings: 6,
    desc: 'Sült padlizsán, zeller, hagyma, olívabogyó és kapribogyó édes-savanyú paradicsomos mártásban, mazsolával és fenyőmaggal. Langyosan a legjobb.',
    about: 'Szicília arab-normann múltja érződik rajta: az édes-savanyú (agrodolce) ízesítés és a mazsola-fenyőmag párosa. Előételként, köretként vagy kenyérrel önálló ételként is eszik, és másnapra még jobb.',
    tip: 'Készítsd el egy nappal előbb: az ízek összeérnek, és szobahőmérsékleten tálalva a legfinomabb.',
    ing: [{ k: 'padlizsan', a: '2 db' }, { k: 'zeller', a: '3 szár' }, { k: 'hagyma', a: '1 lila' }, { k: 'paradicsomszosz', a: '3 dl passata' }, { k: 'olivabogyo', a: '8 dkg zöld' },
      { k: 'ecet', a: '4 ek borecet' }, { k: 'cukor', a: '2 ek' }, { k: 'olaj', a: '1 dl olívaolaj' }, { k: 'magvak', a: '2 ek fenyőmag', opt: true },
      { k: 'fuszerek', a: '2 ek kapribogyó, 2 ek mazsola' }, { k: 'zoldfuszer', a: 'bazsalikom' }, { k: 'so', a: 'ízlés szerint' }, { k: 'kenyer', a: 'tálaláshoz', opt: true }],
    steps: [
      'A padlizsánt 2 cm-es kockákra vágod, megsózod, 20 percig állni hagyod, majd szárazra törlöd, és az olaj kétharmadán aranybarnára sütöd.',
      'A zellert 1 cm-es darabokra vágod, 3 percig sós vízben blansírozod.',
      'A maradék olajon a felszeletelt hagymát puhára párolod, hozzáadod a zellert, a passatát, az olívabogyót, a kapribogyót és a mazsolát, és 10 percig főzöd.',
      'Hozzáadod az ecetet és a cukrot, és még 5 percig főzöd, amíg az ecet éle elpárolog.',
      'Belekevered a padlizsánt és a pirított fenyőmagot, sózod, és hagyod langyosra hűlni. Bazsalikommal, kenyérrel tálalod.'
    ]
  },
  {
    id: 'it_vitello_tonnato', name: 'Vitello tonnato (hideg borjú tonhalas mártással)', cuisine: 'olasz', country: 'IT',
    meal: ['ebed', 'vacsora'], time: 120, servings: 6,
    desc: 'Vékonyra szeletelt, borban-zöldségben puhára főzött hideg borjúhús, selymes tonhalas-kapribogyós majonézmártással.',
    about: 'Piemont nyári ünnepi előétele, a 18. században még a mártás tonhal nélkül készült. Ma egész Észak-Olaszországban a karácsony és a nyári vacsorák klasszikusa.',
    tip: 'Pulykamellel vagy sertésszűzzel is nagyon szép. A húst a főzőlevében hűtsd ki, így marad szaftos.',
    ing: [{ k: 'marha', a: '80 dkg borjúfelsál (vagy pulykamell)' }, { k: 'bor', a: '3 dl fehérbor' }, { k: 'hagyma', a: '1 fej' }, { k: 'repa', a: '1 db' }, { k: 'zeller', a: '1 szár' },
      { k: 'tonhalkonzerv', a: '2 doboz olajos tonhal + 3 szardellafilé' }, { k: 'tojas', a: '2 db (keményre főzve) vagy 1 dl majonéz' }, { k: 'mustar', a: '1 dl majonéz' },
      { k: 'citrom', a: '1 db' }, { k: 'fuszerek', a: '2 ek kapribogyó, 1 babérlevél' }, { k: 'olaj', a: '3 ek olívaolaj' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A húst a borral, a hagymával, a répával, a zellerrel, a babérlevéllel és annyi sós vízzel, hogy ellepje, kis lángon 1 órán át főzöd. A levében hagyod kihűlni.',
      'A tonhalat, a szardellát, a főtt tojás sárgáját, a majonézt, 1 ek kapribogyót, a citrom levét és az olajat simára turmixolod, egy kevés főzőlével krémesre hígítod.',
      'A hideg húst nagyon vékony szeletekre vágod.',
      'A szeleteket tálra rendezed, bőven leöntöd a mártással, és a maradék kapribogyóval díszíted.',
      'Tálalás előtt legalább 1 órára hűtőbe teszed.'
    ]
  },
  {
    id: 'it_suppli', name: 'Supplì (római paradicsomos rizskrokett mozzarellával)', cuisine: 'olasz', country: 'IT',
    meal: ['ebed', 'vacsora'], time: 90, servings: 6,
    desc: 'Paradicsomos-húsos rizottóból formált, zsemlemorzsás, ropogósra sült krokett, olvadt mozzarella-maggal, ami húzza a szálát.',
    about: 'Róma utcai étele a pizzériák pultjáról. Becenevét, a „supplì al telefono”-t az olvadt mozzarella szálairól kapta, amik kettéharapáskor telefonzsinórként nyúlnak.',
    tip: 'A rizst előző nap főzd meg: hidegen sokkal könnyebb formázni.',
    ing: [{ k: 'rizs', a: '30 dkg arborio' }, { k: 'daralthus', a: '15 dkg marha', opt: true }, { k: 'paradicsomszosz', a: '4 dl passata' }, { k: 'hagyma', a: '½ fej' },
      { k: 'leveskocka', a: '6 dl alaplé' }, { k: 'sajt', a: '12 dkg mozzarella + 4 dkg parmezán' }, { k: 'tojas', a: '2 db' }, { k: 'zsemlemorzsa', a: '15 dkg' },
      { k: 'olaj', a: 'bő olaj + 2 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A hagymát 2 ek olajon megpárolod, hozzáadod a húst, morzsásra pirítod, majd a passatát, és 10 percig főzöd.',
      'Hozzáadod a rizst és merőkanalanként az alaplét, és 18 perc alatt sűrű, kicsit túlfőtt rizottót főzöl. Belekevered a parmezánt, sózod, és tepsire kiterítve teljesen kihűtöd.',
      'A mozzarellát kis hasábokra vágod. Nedves kézzel egy tojásnyi rizsből hosszúkás krokettet formázol, a közepébe egy darab mozzarellát nyomsz, és lezárod.',
      'A kroketteket felvert tojásba, majd zsemlemorzsába forgatod.',
      'Bő, 175 fokos olajban 4–5 perc alatt aranybarnára sütöd. Forrón tálalod.'
    ]
  },
  {
    id: 'it_tiramisu', name: 'Tiramisù', cuisine: 'olasz', country: 'IT',
    meal: ['desszert'], time: 30, servings: 8,
    desc: 'Erős kávéba mártott babapiskóta, habos mascarponés tojáskrém rétegesen, kakaóval meghintve, egy éjszaka hűtve.',
    about: 'Treviso egyik vendéglőjében, a Le Beccherie-ben vált ismertté az 1970-es évek elején; neve azt jelenti: „húzz fel”. Pár évtized alatt a világ talán legismertebb olasz desszertje lett.',
    tip: 'A piskótát csak egy pillanatra mártsd a kávéba, különben szétázik. Legalább 6 órát pihentesd a hűtőben.',
    ing: [{ k: 'tojas', a: '4 db (nagyon friss)' }, { k: 'cukor', a: '10 dkg' }, { k: 'sajt', a: '50 dkg mascarpone' }, { k: 'keksz', a: '30 dkg babapiskóta' },
      { k: 'fuszerek', a: '3 dl erős, kihűlt eszpresszó' }, { k: 'kakao', a: '2 ek' }],
    steps: [
      'A tojássárgákat a cukorral 5 percig habosra kevered, majd hozzáadod a mascarponét, és simára kevered.',
      'A fehérjéket csipet sóval kemény habbá vered, és óvatosan a krémbe forgatod.',
      'A piskótákat egyenként egy pillanatra a kávéba mártod, és egy tál aljára egy rétegben kirakod.',
      'Rásimítod a krém felét, majd újabb réteg kávés piskóta és a maradék krém következik.',
      'Letakarva legalább 6 órára, inkább egy éjszakára hűtőbe teszed. Tálalás előtt sűrűn megszórod kakaóporral.'
    ]
  },
  {
    id: 'it_panna_cotta', name: 'Panna cotta bogyós gyümölcs öntettel', cuisine: 'olasz', country: 'IT',
    meal: ['desszert'], time: 25, servings: 6,
    desc: 'Selymes, épp csak megdermedő vaníliás tejszínkrém, friss erdei gyümölcsös vagy karamellöntettel.',
    about: 'Piemont egyszerű desszertje, a „főtt tejszín”. A nevét csak a 20. század második felében kapta, mára az olasz éttermek egyik legkedveltebb édessége lett.',
    tip: 'Csak annyi zselatint használj, hogy épp megálljon: a jó panna cotta remeg, és a kanál alatt olvad.',
    ing: [{ k: 'tejszin', a: '5 dl' }, { k: 'tej', a: '1 dl' }, { k: 'cukor', a: '6 dkg + 3 ek az öntethez' }, { k: 'fuszerek', a: '1 vaníliarúd, 3 lap zselatin (6 g)' },
      { k: 'bogyos', a: '30 dkg erdei gyümölcs' }, { k: 'citrom', a: '½ db' }],
    steps: [
      'A zselatinlapokat 5 percre hideg vízbe áztatod.',
      'A tejszínt, a tejet, a cukrot és a vaníliarúd kikapart belsejét a rúddal együtt forráspontig melegíted, majd levéve 10 percig állni hagyod.',
      'A rudat kiveszed, a kinyomkodott zselatint a meleg tejszínben feloldod.',
      'Poharakba vagy kiolajozott formákba töltöd, és legalább 4 órára hűtőbe teszed.',
      'Az öntethez a gyümölcsöt a cukorral és a citromlével 5 percig főzöd, majd kihűtöd. A panna cottát kiborítod vagy a pohárban hagyod, és ráöntöd a gyümölcsöt.'
    ]
  },
  // ================= Mexikó, Dél-Amerika, Karib-térség, USA, Kanada =================
  {
    id: 'mx_al_pastor', name: 'Tacos al pastor (ananászos-chilis sertés taco)', cuisine: 'mexikoi', country: 'MX',
    meal: ['ebed', 'vacsora'], time: 60, servings: 4,
    desc: 'Achiotés-chilis pácban érlelt, vékonyra szelt sertés, ropogósra sütve, kukoricatortillán sült ananásszal, hagymával, korianderrel és salsával.',
    about: 'Mexikóváros legendás taco-ja, a libanoni bevándorlók döner-nyársának mexikói leszármazottja: a sertést függőleges nyárson (trompo) sütik, a tetejére ananászt tűznek. A taquero egy mozdulattal szeli a húst a tortillára, és rácsap egy szelet ananászt is.',
    tip: 'Otthon vékony szeletekben, nagyon forró serpenyőben süsd a húst, és a végén apróra vágva pirítsd tovább, hogy a széle megkapjon.',
    ing: [{ k: 'sertes', a: '80 dkg tarja, vékonyra szeletelve' }, { k: 'chilipaprika', a: '3 szárított guajillo vagy ancho chili (vagy 2 ek chilipor)' }, { k: 'fokhagyma', a: '3 gerezd' },
      { k: 'ecet', a: '3 ek' }, { k: 'narancs', a: '1 db' }, { k: 'tortilla', a: '12 kis kukoricatortilla' }, { k: 'hagyma', a: '1 fehér' }, { k: 'zoldfuszer', a: 'koriander' },
      { k: 'citrom', a: '2 lime' }, { k: 'olaj', a: '2 ek' }, { k: 'fuszerek', a: '2 ek achiote paszta (vagy 1 ek pirospaprika), 1 tk kömény, 1 tk oregánó; 4 szelet ananász' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A szárított chiliket kimagozod, forró vízben 15 percig áztatod, majd az achiotéval, a fokhagymával, az ecettel, a narancs levével, a köménnyel, az oregánóval és sóval simára turmixolod.',
      'A húst beleforgatod a pácba, és legalább 4 órára, inkább egy éjszakára hűtőbe teszed.',
      'Egy nagyon forró serpenyőben kevés olajon adagonként mindkét oldalán megsütöd a húst, majd apróra vágod, és még egy percig pirítod, hogy a széle ropogós legyen.',
      'Az ananászszeleteket ugyanott karamellizálod, majd kis kockákra vágod.',
      'A tortillákat száraz serpenyőben átmelegíted, kettőt egymásra téve megtöltöd hússal, ananásszal, apróra vágott hagymával és korianderrel, és lime-mal, salsával tálalod.'
    ]
  },
  {
    id: 'mx_gringas', name: 'Gringas (sajtos al pastor lisztes tortillában)', cuisine: 'mexikoi', country: 'MX',
    meal: ['ebed', 'vacsora'], time: 70, servings: 4,
    desc: 'Két lisztes tortilla közé olvasztott sajt és ananászos al pastor sertés, aranybarnára pirítva, salsával.',
    about: 'Mexikóváros taco-bódéinak „külföldi” változata: a hagyományos kukorica helyett búzalisztes tortillával készül, ami északon és az amerikaiaknál népszerűbb, innen a tréfás név.',
    tip: 'A sajt kerüljön a tortillára előbb, és csak arra a hús: így a sajt összeragasztja a két réteget.',
    ing: [{ k: 'sertes', a: '60 dkg tarja (al pastor pácban, lásd Tacos al pastor)' }, { k: 'tortilla', a: '8 lisztes tortilla' }, { k: 'sajt', a: '25 dkg oaxaca, mozzarella vagy trappista' },
      { k: 'chilipaprika', a: '2 ek chilipor vagy 3 szárított chili' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'ecet', a: '2 ek' }, { k: 'hagyma', a: '1 fehér' }, { k: 'zoldfuszer', a: 'koriander' },
      { k: 'citrom', a: '2 lime' }, { k: 'fuszerek', a: '1 ek achiote vagy pirospaprika, 1 tk kömény; 3 szelet ananász' }, { k: 'olaj', a: '2 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A chiliport (vagy áztatott chilit) a fokhagymával, az ecettel, az achiotéval, a köménnyel és sóval pasztává keversz, és a vékonyra szelt húst legalább 2 órára bepácolod.',
      'A húst forró serpenyőben megsütöd, majd apróra vágod. Az ananászt megpirítod és felkockázod.',
      'Egy tortillát a serpenyőbe teszel, megszórod sajttal, rá húst és ananászt teszel, és egy másik tortillával lefeded.',
      'Közepes lángon oldalanként 2 percig sütöd, amíg a sajt megolvad és a tortilla aranybarna.',
      'Negyedekre vágod, és apróra vágott hagymával, korianderrel, lime-mal, salsával tálalod.'
    ]
  },
  {
    id: 'mx_gobernador', name: 'Tacos gobernador (garnélás-sajtos sinaloai taco)', cuisine: 'mexikoi', country: 'MX',
    meal: ['ebed', 'vacsora'], time: 30, servings: 4,
    desc: 'Paradicsommal, hagymával és poblano paprikával pirított garnéla, olvadt sajttal, félbehajtott és ropogósra sütött tortillában.',
    about: 'Mazatlánban, Sinaloa állam tengerparti városában találták ki az 1980-as években, a hagyomány szerint egy kormányzó (gobernador) látogatására. Mára Mexikó-szerte a tenger gyümölcseis taco-k egyik kedvence.',
    tip: 'Ha nem kapsz poblanót, egy zöld kaliforniai paprika és egy kevés chili is megteszi.',
    ing: [{ k: 'garnela', a: '40 dkg pucolt, apróra vágva' }, { k: 'tortilla', a: '8 kukorica- vagy kis lisztes tortilla' }, { k: 'sajt', a: '20 dkg reszelt (chihuahua, trappista)' },
      { k: 'paradicsom', a: '2 db' }, { k: 'hagyma', a: '1 kis fej' }, { k: 'paprika', a: '1 poblano vagy zöld paprika' }, { k: 'chilipaprika', a: '1 jalapeño', opt: true },
      { k: 'vaj', a: '2 dkg' }, { k: 'olaj', a: '1 ek' }, { k: 'citrom', a: '1 lime' }, { k: 'avokado', a: '1 db', opt: true }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A hagymát, a paprikát és a paradicsomot apró kockákra vágod. A vajon és az olajon a hagymát és a paprikát 4 percig pirítod.',
      'Hozzáadod a paradicsomot és a chilit, 3 percig főzöd, majd beleteszed a garnélát, és 2 perc alatt átsütöd. Sózod, borsozod.',
      'A tortillákat száraz serpenyőben átmelegíted. Mindegyik felére sajtot, rá garnélás tölteléket és újabb kevés sajtot teszel, és félbehajtod.',
      'A serpenyőben oldalanként 1–2 percig sütöd, amíg a sajt megolvad és a tortilla ropogós.',
      'Lime-mal, avokádóval és salsával tálalod.'
    ]
  },
  {
    id: 'mx_carne_asada', name: 'Carne asada tacos (lime-os grillezett marha taco)', cuisine: 'mexikoi', country: 'MX',
    meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Lime-os, fokhagymás-korianderes pácban érlelt marhaszelet, forró grillen sütve, apróra vágva kukoricatortillán, guacamoléval és salsával.',
    about: 'Észak-Mexikó, a marhatenyésztő Sonora és Chihuahua hétvégi szertartása: a carne asada egyszerre egy étel és egy baráti grillezés neve. A hús mellé sült újhagyma és chili jár.',
    tip: 'Vékony, rostos vágást válassz (dagadó, rostélyos), és a rostokra keresztben vágd fel: így puha lesz.',
    ing: [{ k: 'marha', a: '70 dkg vékony marhaszelet (dagadó vagy rostélyos)' }, { k: 'citrom', a: '3 lime' }, { k: 'narancs', a: '1 db' }, { k: 'fokhagyma', a: '3 gerezd' },
      { k: 'zoldfuszer', a: '1 csokor koriander' }, { k: 'chilipaprika', a: '1 jalapeño' }, { k: 'olaj', a: '3 ek' }, { k: 'tortilla', a: '12 kis kukoricatortilla' },
      { k: 'avokado', a: '2 db' }, { k: 'hagyma', a: '1 fehér + 4 újhagyma' }, { k: 'fuszerek', a: '1 tk kömény' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'Két lime és a narancs levét összekevered a zúzott fokhagymával, a koriander felével, az apróra vágott jalapeñóval, a köménnyel, az olajjal, sóval és borssal.',
      'A húst beleforgatod a pácba, és 1–4 órára hűtőbe teszed.',
      'Az avokádót a maradék lime levével, sóval és a fél apróra vágott hagymával guacamoléva töröd.',
      'A húst nagyon forró grillen vagy grillserpenyőben oldalanként 3–4 percig sütöd, mellette az újhagymát is. 5 percig pihenteted, majd a rostokra keresztben vékonyra, aztán apróra vágod.',
      'Meleg tortillákon, guacamoléval, apróra vágott hagymával, korianderrel és salsával tálalod.'
    ]
  },
  {
    id: 'mx_chilaquiles', name: 'Chilaquiles verdes (tortillachips zöld salsában tükörtojással)', cuisine: 'mexikoi', country: 'MX',
    meal: ['reggeli', 'ebed'], time: 35, servings: 4,
    desc: 'Ropogós tortillacsipsz savanykás zöld paradicsomos salsába forgatva, tejföllel, friss sajttal, hagymával és tükörtojással.',
    about: 'A mexikói reggeli királya és a legjobb ellenszer egy hosszú éjszaka után. A tegnapi tortillák felhasználására született; a neve azték nyelven „chilibe mártott”-at jelent.',
    tip: 'Csak tálalás előtt forgasd a csipszet a salsába: egy kicsit puhuljon, de maradjon ropogós széle.',
    ing: [{ k: 'tortilla', a: '12 kukoricatortilla (vagy 25 dkg natúr tortillacsipsz)' }, { k: 'paradicsom', a: '50 dkg zöld paradicsom (tomatillo)' }, { k: 'chilipaprika', a: '2 jalapeño vagy serrano' },
      { k: 'hagyma', a: '1 fehér' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'zoldfuszer', a: 'koriander' }, { k: 'tojas', a: '4 db' }, { k: 'tejfol', a: '1,5 dl' },
      { k: 'feta', a: '8 dkg (queso fresco helyett)' }, { k: 'olaj', a: 'sütéshez' }, { k: 'leveskocka', a: '2 dl csirkealaplé' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A tortillákat nyolcadokra vágod, és forró olajban ropogósra sütöd (vagy bolti csipszet használsz). Megsózod.',
      'A zöld paradicsomot, a chilit, a fél hagymát és a fokhagymát vízben 10 percig főzöd, majd a korianderrel és egy kevés főzővízzel simára turmixolod.',
      'Egy széles serpenyőben kevés olajon a salsát 5 percig főzöd az alaplével, sózod.',
      'Közben tükörtojásokat sütsz.',
      'A csipszet a forró salsába forgatod, tányérokra szeded, és tejföllel, morzsolt sajttal, hagymakarikákkal, korianderrel és egy tükörtojással tálalod.'
    ]
  },
  {
    id: 'mx_tacos_pescado', name: 'Tacos de pescado (Baja-stílusú bundás hal taco)', cuisine: 'mexikoi', country: 'MX',
    meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Sörös bundában ropogósra sült fehér hal kukoricatortillán, vékony káposztával, lime-os tejfölös szósszal és pico de gallóval.',
    about: 'Baja California tengerparti városaiból, Ensenadából és San Felipéből indult az 1950-es években, valószínűleg a japán halászok tempurájának hatására. Ma Kaliforniától Mexikóvárosig mindenhol kapható.',
    tip: 'A sörös tészta legyen jéghideg, a bunda így lesz könnyű és ropogós.',
    ing: [{ k: 'hal', a: '60 dkg fehér húsú filé (tőkehal, süllő)' }, { k: 'liszt', a: '15 dkg' }, { k: 'bor', a: '2 dl hideg világos sör' }, { k: 'tortilla', a: '12 kis kukoricatortilla' },
      { k: 'kaposzta', a: '¼ fej (fehér vagy lila)' }, { k: 'tejfol', a: '2 dl' }, { k: 'mustar', a: '2 ek majonéz' }, { k: 'citrom', a: '3 lime' }, { k: 'paradicsom', a: '2 db' },
      { k: 'hagyma', a: '½ fehér' }, { k: 'chilipaprika', a: '1 jalapeño' }, { k: 'zoldfuszer', a: 'koriander' }, { k: 'olaj', a: 'bő olaj' }, { k: 'fuszerek', a: '1 tk kömény' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A pico de gallóhoz a paradicsomot, a hagymát és a chilit apró kockákra vágod, összekevered korianderrel, egy lime levével és sóval.',
      'A tejfölt a majonézzel, egy lime levével és egy csipet sóval kikevered. A káposztát hajszálvékonyra szeleteled.',
      'A halat ujjnyi csíkokra vágod, sózod. A lisztet a köménnyel és sóval összekevered, és annyi hideg sört adsz hozzá, hogy palacsintatészta sűrűségű legyen.',
      'A halcsíkokat lisztbe, majd a sörös tésztába mártod, és 180 fokos olajban 3–4 perc alatt aranybarnára sütöd.',
      'A meleg tortillára káposztát, halat, pico de gallót és szószt teszel, és lime-mal tálalod.'
    ]
  },
  {
    id: 'mx_pozole', name: 'Pozole rojo (sertéses-kukoricás piros chilis leves)', cuisine: 'mexikoi', country: 'MX', acat: 'leves',
    meal: ['ebed', 'vacsora'], time: 180, servings: 6,
    desc: 'Sűrű, mélyvörös chilis leves puha sertéshússal és nagy szemű, megpuhított kukoricával, friss retekkel, káposztával, oregánóval és lime-mal.',
    about: 'Az ősi mexikói ünnepi leves, a függetlenség napjának (szeptember 15.) és a karácsonynak elmaradhatatlan étele. A kukoricát lúgos vízben puhítják (nixtamal), ettől lesz a szeme nagy, virágszerű.',
    tip: 'Hominy (pozole-kukorica) a latin-amerikai boltokban és online kapható konzervben. A feltéteket ne hagyd ki: a ropogós retek és a lime frissíti a gazdag levest.',
    ing: [{ k: 'sertes', a: '1 kg lapocka + 50 dkg csontos (köröm vagy nyak)' }, { k: 'kukorica', a: '2 doboz hominy (pozole kukorica) vagy nagy szemű főtt kukorica' },
      { k: 'chilipaprika', a: '4 szárított guajillo + 2 ancho chili' }, { k: 'hagyma', a: '2 fehér' }, { k: 'fokhagyma', a: '6 gerezd' }, { k: 'retek', a: '10 szem' },
      { k: 'kaposzta', a: '¼ fej' }, { k: 'citrom', a: '3 lime' }, { k: 'tortilla', a: 'sült tortilla (tostada) tálaláshoz', opt: true },
      { k: 'fuszerek', a: '2 tk oregánó, 1 tk kömény, 2 babérlevél' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A húst darabokra vágod, 3 liter vízben a fél hagymával, 3 gerezd fokhagymával, a babérlevéllel és sóval kis lángon 2 órát főzöd, a habot leszedve.',
      'A chiliket kimagozod, száraz serpenyőben pár másodpercig pirítod, majd forró vízben 20 percig áztatod.',
      'A chiliket a maradék fokhagymával, a köménnyel, 1 tk oregánóval és egy kevés főzőlével simára turmixolod, és leszűröd.',
      'A húst kiveszed, kicsontozod, falatnyi darabokra tépkeded, és visszateszed. Belekevered a chiliszószt és a leöblített kukoricát, és még 30 percig főzöd.',
      'A retket vékonyra, a káposztát csíkokra, a maradék hagymát apróra vágod. A levest ezekkel, lime-mal, oregánóval és ropogós tortillával tálalod.'
    ]
  },
  {
    id: 'ar_provoleta', name: 'Provoleta (argentin grillezett sajt chimichurrival)', cuisine: 'delamerikai', country: 'AR',
    meal: ['ebed', 'vacsora'], time: 20, servings: 4,
    desc: 'Vastag szelet provolone sajt rácson vagy öntöttvasban sütve, amíg kívül kérges, belül folyós, oregánóval, chilivel és chimichurrival.',
    about: 'Az asado nyitófogása: amíg a nagy húsok sülnek, a grillmester ezzel kínálja a vendégeket. Az olasz bevándorlók provolone sajtjából született, és az 1940-es évektől lett az argentin grill része.',
    tip: 'Sütés előtt tedd 30 percre a fagyasztóba a sajtot: így kívül megkérgesedik, mielőtt a belseje szétfolyna.',
    ing: [{ k: 'sajt', a: '2 szelet provolone, 2 cm vastag (kb. 40 dkg)' }, { k: 'olaj', a: '4 ek' }, { k: 'zoldfuszer', a: 'petrezselyem' }, { k: 'fokhagyma', a: '1 gerezd' },
      { k: 'ecet', a: '1 ek' }, { k: 'chilipaprika', a: '½ tk chilipehely' }, { k: 'fuszerek', a: '1 tk szárított oregánó' }, { k: 'kenyer', a: 'tálaláshoz' }],
    steps: [
      'A sajtot 30 percre a fagyasztóba teszed.',
      'A chimichurrihez a petrezselymet és a fokhagymát apróra vágod, összekevered 3 ek olajjal, az ecettel, a chilivel és egy kevés oregánóval.',
      'A sajtot megszórod oregánóval, és egy forró öntöttvas serpenyőben (vagy olajozott grillrácson) 2–3 percig sütöd, amíg alul kérges.',
      'Óvatosan megfordítod, és még 2 percig sütöd, amíg a közepe olvadni kezd.',
      'Forrón, a chimichurrival meglocsolva, kenyérrel tálalod.'
    ]
  },
  {
    id: 've_tequenos', name: 'Tequeños (venezuelai sajtos tésztarudak)', cuisine: 'delamerikai', country: 'VE',
    meal: ['ebed', 'vacsora'], time: 60, servings: 6,
    desc: 'Vékony tésztacsíkkal spirálban körbetekert fehér sajtrudak, aranybarnára sütve, kívül ropogós, belül olvadós. Minden venezuelai buli nassolnivalója.',
    about: 'Los Teques városáról kapta a nevét, ahonnan a 20. század elején Caracasba került. Nincs venezuelai születésnap, lakodalom vagy ünnep tequeños nélkül.',
    tip: 'Kemény, nem túl olvadós sajtot használj (feta, halloumi, keményebb trappista), és a tésztát szorosan, átfedéssel tekerd, hogy ne folyjon ki.',
    ing: [{ k: 'liszt', a: '35 dkg' }, { k: 'vaj', a: '5 dkg' }, { k: 'tojas', a: '1 db' }, { k: 'cukor', a: '1 ek' }, { k: 'so', a: '1 tk' },
      { k: 'sajt', a: '40 dkg kemény, sós fehér sajt (halloumi, feta vagy trappista)' }, { k: 'olaj', a: 'bő olaj a sütéshez' }],
    steps: [
      'A lisztet összekevered a cukorral és a sóval, hozzámorzsolod a vajat, hozzáadod a tojást és kb. 1 dl hideg vizet, és sima, rugalmas tésztát gyúrsz. 20 percig pihenteted.',
      'A sajtot 1×1×7 cm-es rudakra vágod.',
      'A tésztát vékonyra nyújtod, és 1,5 cm széles, hosszú csíkokra vágod.',
      'Minden sajtrudat egy csíkkal spirálban, kicsit átfedve szorosan körbetekersz, a végeit is lezárva.',
      '175 fokos olajban 3–4 perc alatt aranybarnára sütöd, papírtörlőn lecsöpögteted, és forrón, guacamoléval vagy édes-csípős mártással tálalod.'
    ]
  },
  {
    id: 'py_chipa_guasu', name: 'Chipa guasu (paraguayi sajtos-kukoricás felfújt)', cuisine: 'delamerikai', country: 'PY',
    meal: ['ebed', 'vacsora'], time: 70, servings: 6,
    desc: 'Friss csemegekukoricából, tojásból, tejből és sajtból sütött puha, kissé morzsás, aranyló rakott étel. Köretnek és önállóan is.',
    about: 'Paraguay ünnepi asztalainak és a vasárnapi grillnek állandó kísérője, a guarani kukoricás hagyomány része. A rokon sopa paraguayától abban különbözik, hogy friss, darált kukoricából készül, nem lisztből.',
    tip: 'Fagyasztott kukoricával is jó, csak előtte engedd fel és csöpögtesd le alaposan.',
    ing: [{ k: 'kukorica', a: '80 dkg (friss vagy fagyasztott)' }, { k: 'tojas', a: '4 db' }, { k: 'tej', a: '2 dl' }, { k: 'sajt', a: '25 dkg (fele feta, fele trappista)' },
      { k: 'hagyma', a: '1 fej' }, { k: 'vaj', a: '6 dkg' }, { k: 'so', a: '1 tk' }],
    steps: [
      'A hagymát apróra vágod, és 2 dkg vajon puhára párolod.',
      'A kukorica kétharmadát a tejjel durvára turmixolod, a maradékot egészben hagyod.',
      'A tojásokat felvered, összekevered a kukoricával, a hagymával, a maradék olvasztott vajjal, a morzsolt-reszelt sajttal és a sóval.',
      'Egy kivajazott tepsibe öntöd, és 190 fokos sütőben 45–50 perc alatt aranybarnára sütöd, amíg a közepe is megszilárdul.',
      '10 percig pihenteted, majd kockákra vágva tálalod.'
    ]
  },
  {
    id: 'pe_anticuchos', name: 'Anticuchos (perui ají panca pácos marhanyárs)', cuisine: 'perui', country: 'PE',
    meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Csípős, ecetes-köményes chilipácban érlelt marhaszív- vagy marhanyárs, parázson sütve, főtt krumplival, kukoricával és zöld szósszal.',
    about: 'Lima utcáinak esti étele, inka eredetű, de a gyarmati korban a rabszolgák tették naggyá, akik a gazdáik által eldobott marhaszívből készítették. Ma a perui ünnepek és foci-esték elmaradhatatlan része.',
    tip: 'Marhaszív helyett tökéletes a marha hátszín vagy a csirkemell is. A szívet alaposan tisztítsd meg az inaktól és a zsírtól.',
    ing: [{ k: 'marha', a: '70 dkg marhaszív vagy hátszín' }, { k: 'chilipaprika', a: '3 ek ají panca paszta (vagy 2 ek pirospaprika + 1 tk chilipor)' }, { k: 'ecet', a: '4 ek vörösborecet' },
      { k: 'fokhagyma', a: '4 gerezd' }, { k: 'olaj', a: '3 ek' }, { k: 'krumpli', a: '60 dkg' }, { k: 'kukorica', a: '2 cső' }, { k: 'zoldfuszer', a: 'koriander' },
      { k: 'fuszerek', a: '1 tk kömény, 1 tk oregánó' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A húst 3 cm-es kockákra vágod. A chilipasztát összekevered az ecettel, a zúzott fokhagymával, a köménnyel, az oregánóval, az olajjal, sóval és borssal.',
      'A húst beleforgatod, és legalább 3 órára, inkább egy éjszakára hűtőbe teszed.',
      'A krumplit héjában megfőzöd, a kukoricát karikákra vágva szintén.',
      'A húst nyársakra fűzöd, és forró grillen 3–4 percig sütöd oldalanként, közben a maradék páccal kenegetve.',
      'A krumplit félbevágva megpirítod a grillen, és a nyársakat krumplival, kukoricával, korianderes-chilis zöld szósszal tálalod.'
    ]
  },
  {
    id: 'br_feijao_tropeiro', name: 'Feijão tropeiro (Minas Gerais-i babos-kolbászos manióka)', cuisine: 'brazil', country: 'BR',
    meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Főtt bab kolbásszal, szalonnával, tojással, hagymával és kelkáposztával, pirított maniókaliszttel összeforgatva. Laktató, morzsás, nagyon brazil.',
    about: 'A neve a tropeirókra, a 17–18. századi öszvérhajcsárokra utal, akik a bányavidék, Minas Gerais felé szállították az árut, és útközben ezt a tartós, száraz ételt főzték. Ma a brazil fociszurkolók stadioni kedvence is.',
    tip: 'Maniókaliszt helyett finomra darált, pirított kukoricadara vagy zsemlemorzsa is működik, de a manióka adja a jellegzetes ropogást.',
    ing: [{ k: 'bab', a: '2 doboz barna vagy tarka bab (főtt)' }, { k: 'kolbasz', a: '25 dkg füstölt' }, { k: 'szalonna', a: '15 dkg' }, { k: 'tojas', a: '3 db' },
      { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'kaposzta', a: '15 dkg kelkáposzta' }, { k: 'kukoricadara', a: '15 dkg maniókaliszt (vagy kukoricadara)' },
      { k: 'ujhagyma', a: '3 szál' }, { k: 'zoldfuszer', a: 'petrezselyem' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A szalonnát és a kolbászt kis kockákra vágod, és egy nagy serpenyőben ropogósra sütöd.',
      'Hozzáadod az apróra vágott hagymát és fokhagymát, és puhára pirítod.',
      'A tojásokat a serpenyő egyik oldalába ütöd, és rántottává kevered, majd összeforgatod a többivel.',
      'Hozzáadod a leszűrt babot, átmelegíted, majd apránként belekevered a maniókalisztet, amíg morzsás, nedves keverék lesz.',
      'A végén belekevered a vékony csíkokra vágott, külön megpirított kelkáposztát, az újhagymát és a petrezselymet. Rizzsel és sült oldalassal tálalod.'
    ]
  },
  {
    id: 'jm_jerk_chicken', name: 'Jamaicai jerk csirke (csípős szegfűborsos grillcsirke)', cuisine: 'karibi', country: 'JM',
    meal: ['ebed', 'vacsora'], time: 70, servings: 4,
    desc: 'Habanerós, szegfűborsos, kakukkfüves, újhagymás pácban érlelt csirke, grillen vagy sütőben füstösre, kicsit kormosra sütve.',
    about: 'A jerk módszert a jamaicai hegyekbe menekült rabszolgák (a maroonok) alakították ki, akik a húst a földbe ásott gödörben, szegfűborsfa ágain füstölték. Ma minden jamaicai útszélen olajos hordóból kialakított grillen sütik.',
    tip: 'A habanero nagyon erős: kesztyűben dolgozz vele, és ha félsz, csak az egyik felét használd.',
    ing: [{ k: 'csirkecomb', a: '1,3 kg (comb, felsőcomb)' }, { k: 'chilipaprika', a: '1–3 habanero (scotch bonnet)' }, { k: 'ujhagyma', a: '1 csokor' }, { k: 'fokhagyma', a: '5 gerezd' },
      { k: 'gyomber', a: '3 cm' }, { k: 'szojaszosz', a: '3 ek' }, { k: 'citrom', a: '2 lime' }, { k: 'cukor', a: '2 ek barna' }, { k: 'olaj', a: '3 ek' },
      { k: 'fuszerek', a: '1 ek őrölt szegfűbors, 1 tk kakukkfű, ½ tk fahéj, ½ tk szerecsendió' }, { k: 'rizs', a: '30 dkg (rizs vörösbabbal)', opt: true }, { k: 'so', a: '1 tk' }, { k: 'bors', a: '1 tk' }],
    steps: [
      'Az újhagymát, a habanerót, a fokhagymát, a gyömbért, a szóját, a lime-ok levét, a cukrot, az olajat és a fűszereket pépesre turmixolod.',
      'A csirkét több helyen mélyen bevagdosod, alaposan bedörzsölöd a páccal, és legalább 4 órára, inkább egy éjszakára hűtőbe teszed.',
      'Faszenes grillen indirekt hőn, fedő alatt 35–40 percig sütöd, majd a végén a parázs fölött megkormozod a bőrét. Sütőben 200 fokon 40 perc, a végén 5 perc grill.',
      'Közben a maradék pácot 5 percig főzöd mártásnak.',
      'A csirkét vörösbabos rizzsel és sült főzőbanánnal tálalod.'
    ]
  },
  {
    id: 'cu_cubano', name: 'Cubano (kubai sonkás-sült húsos préselt szendvics)', cuisine: 'karibi', country: 'CU',
    meal: ['ebed', 'vacsora'], time: 30, servings: 4,
    desc: 'Ropogósra préselt kenyérben mojós sült sertés, főtt sonka, svájci sajt, savanyú uborka és mustár.',
    about: 'A kubai bevándorló munkások ebédje volt a floridai Tampa és Havanna között, a 20. század elején. A titka a mojo, a fokhagymás-narancsos pác, és a préselés, amitől a kenyér ropogós, a sajt olvadt.',
    tip: 'Szendvicssütő nélkül nehéz serpenyővel nyomd le a szendvicset a forró serpenyőben, és fordítsd meg félidőben.',
    ing: [{ k: 'kenyer', a: '1 hosszú kubai kenyér vagy 4 ciabatta' }, { k: 'sertes', a: '40 dkg sült sertés (mojós sült, maradék is jó)' }, { k: 'sonka', a: '20 dkg főtt' },
      { k: 'sajt', a: '15 dkg ementáli' }, { k: 'uborka', a: '2 savanyú, hosszában szeletelve' }, { k: 'mustar', a: '3 ek sárga mustár' }, { k: 'vaj', a: '3 dkg' },
      { k: 'narancs', a: '1 db (a mojóhoz)', opt: true }, { k: 'fokhagyma', a: '2 gerezd (a mojóhoz)', opt: true }],
    steps: [
      'Ha frissen sütsz húst: a sertést narancslé, zúzott fokhagyma, só és kömény keverékében pácolod, majd megsütöd és vékonyra szeleteled.',
      'A kenyeret hosszában kettévágod, mindkét belső oldalát megkened mustárral.',
      'Rétegezed: sajt, sonka, sült hús, uborka, majd újra sajt, és lezárod.',
      'A kenyér külsejét vékonyan megkened vajjal.',
      'Szendvicssütőben vagy forró serpenyőben, nehéz edénnyel lenyomva oldalanként 3–4 percig préselve sütöd, amíg ropogós és a sajt megolvad. Átlósan vágva tálalod.'
    ]
  },
  {
    id: 'us_gumbo', name: 'Gumbo (louisianai sötét roux-s csirkés-kolbászos ragu)', cuisine: 'amerikai', country: 'US',
    meal: ['ebed', 'vacsora'], time: 150, servings: 6,
    desc: 'Csokoládébarnára pirított liszt-olaj alapon főzött, sűrű leves-ragu csirkével, füstölt kolbásszal, „szentháromság” zöldséggel, rizzsel.',
    about: 'Louisiana jelképe, amelyben a francia, spanyol, nyugat-afrikai és őslakos konyha keveredik. A neve a nyugat-afrikai okra szóból jön. A cajun változat inkább csirkés-kolbászos, a kreol New Orleans-i inkább tenger gyümölcseis.',
    tip: 'A roux-t kis lángon, folyamatosan kevergetve pirítsd 20–30 percig, amíg csokoládébarna: ha megég (fekete pöttyök), kezd újra.',
    ing: [{ k: 'csirkecomb', a: '80 dkg filé' }, { k: 'kolbasz', a: '30 dkg füstölt (andouille jellegű)' }, { k: 'liszt', a: '10 dkg' }, { k: 'olaj', a: '1 dl' },
      { k: 'hagyma', a: '1 nagy fej' }, { k: 'paprika', a: '1 zöld kaliforniai' }, { k: 'zeller', a: '2 szár' }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'leveskocka', a: '1,5 l csirkealaplé' },
      { k: 'zoldbab', a: '20 dkg okra (vagy zöldbab)', opt: true }, { k: 'ujhagyma', a: '3 szál' }, { k: 'rizs', a: '30 dkg' },
      { k: 'fuszerek', a: '2 babérlevél, 1 tk kakukkfű, 1 tk cayenne, 1 tk füstölt paprika' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A csirkét és a kolbászt falatnyi darabokra vágod, és egy nagy lábasban kevés olajon megpirítod, majd kiszeded.',
      'A lábasba öntöd a maradék olajat, beleszórod a lisztet, és kis lángon, folyamatos keverés mellett 20–30 percig pirítod, amíg csokoládébarna roux lesz.',
      'Hozzáadod az apróra vágott hagymát, paprikát és zellert, és 8 percig párolod, majd a fokhagymát és a fűszereket.',
      'Apránként, keverve felöntöd a forró alaplével, visszateszed a húsokat (és az okrát), és fedő nélkül 1 órán át főzöd, a zsírt a tetejéről leszedve.',
      'Sózod, borsozod, és tányéronként egy kupac rizsre mered, újhagymával megszórva.'
    ]
  },
  {
    id: 'us_jambalaya', name: 'Jambalaya (kreol kolbászos-garnélás-csirkés rizs)', cuisine: 'amerikai', country: 'US',
    meal: ['ebed', 'vacsora'], time: 60, servings: 6,
    desc: 'Egy edényben főtt, paradicsomos, cajun fűszeres rizs csirkével, füstölt kolbásszal és garnélával.',
    about: 'Louisiana „paellája”: a spanyol telepesek rizses ételét a francia és nyugat-afrikai hatás alakította. New Orleansban paradicsommal (kreol), a mocsaras cajun vidéken paradicsom nélkül, barnára pirított hússal készül.',
    tip: 'A rizst a hozzáadás után már ne keverd sokat: fedő alatt, nyugodtan főjön meg, így nem lesz ragacsos.',
    ing: [{ k: 'csirkecomb', a: '50 dkg filé' }, { k: 'kolbasz', a: '25 dkg füstölt' }, { k: 'garnela', a: '30 dkg' }, { k: 'rizs', a: '40 dkg hosszú szemű' },
      { k: 'hagyma', a: '1 fej' }, { k: 'paprika', a: '1 zöld' }, { k: 'zeller', a: '2 szár' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'paradicsomszosz', a: '40 dkg darabolt paradicsom' },
      { k: 'leveskocka', a: '8 dl csirkealaplé' }, { k: 'olaj', a: '3 ek' }, { k: 'ujhagyma', a: '3 szál' },
      { k: 'fuszerek', a: '2 tk cajun fűszer (vagy 1 tk füstölt paprika, ½ tk cayenne, 1 tk kakukkfű, 1 tk oregánó), 2 babérlevél' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Egy nagy, vastag aljú lábasban az olajon megpirítod a karikázott kolbászt és a falatnyi csirkét, majd kiszeded.',
      'A zsiradékban megpárolod az apróra vágott hagymát, paprikát és zellert, hozzáadod a fokhagymát és a fűszereket.',
      'Hozzáadod a rizst, 1 percig pirítod, majd a paradicsomot, az alaplét, a babérlevelet és a húsokat. Sózod, felforralod.',
      'Fedő alatt kis lángon 20 percig főzöd, keverés nélkül.',
      'Beleforgatod a garnélát, lefedve még 5–8 percig párolod, amíg átsül. Újhagymával megszórva tálalod.'
    ]
  },
  {
    id: 'us_cheesesteak', name: 'Philly cheesesteak (philadelphiai sajtos marhás szendvics)', cuisine: 'amerikai', country: 'US',
    meal: ['ebed', 'vacsora'], time: 30, servings: 4,
    desc: 'Hosszú, puha bagettben papírvékonyra szelt, vaslapon pirított marha, karamellizált hagyma és olvasztott sajt.',
    about: 'Philadelphia jelképe az 1930-as évekből: Pat Olivieri hotdogárus egy nap marhaszeletet sütött hagymával a saját ebédjére, és egy taxis rendelt belőle. A sajt később jött; a helyiek ma is vitatkoznak, hogy provolone vagy olvasztott sajtkrém (Cheez Whiz) a helyes.',
    tip: 'A húst fagyaszd félig, így papírvékonyra szeletelhető.',
    ing: [{ k: 'marha', a: '60 dkg rostélyos (ribeye), papírvékonyra szelve' }, { k: 'kenyer', a: '4 hosszú puha bagett vagy hot dog kifli' }, { k: 'hagyma', a: '2 fej' },
      { k: 'sajt', a: '20 dkg provolone vagy cheddar' }, { k: 'paprika', a: '1 zöld', opt: true }, { k: 'gomba', a: '15 dkg', opt: true }, { k: 'olaj', a: '3 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A hagymát vékonyra szeleteled, és egy nagy serpenyőben 2 ek olajon 12–15 percig barnára karamellizálod (ha teszel bele, a paprikával és a gombával). Kiszeded.',
      'A serpenyőt nagyon forróra hevíted a maradék olajjal, a húst beleteszed, sózod, borsozod, és két spatulával szétszedve 2–3 perc alatt megpirítod.',
      'Visszakevered a hagymát, négy kupacba rendezed, és mindegyikre sajtszeleteket teszel. Lefedve fél percig olvasztod.',
      'A kenyereket hosszában felvágod, és egy-egy kupacra borítod, majd spatulával alányúlva megfordítod.',
      'Melegen, azonnal tálalod.'
    ]
  },
  {
    id: 'us_brownie', name: 'Brownie (fudge-os csokis kocka)', cuisine: 'amerikai', country: 'US',
    meal: ['desszert'], time: 45, servings: 12,
    desc: 'Sűrű, nedves, csokoládés sütemény ropogós, fényes tetővel és fudge-szerű belsővel, dióval vagy anélkül.',
    about: 'Az első brownie a chicagói Palmer House szálloda konyhájában készült 1893-ban, egy világkiállítás hölgyvendégeinek dobozos uzsonnájához. Azóta az amerikai otthoni sütés egyik alapja.',
    tip: 'Inkább alulsütés legyen: a közepébe szúrt tűre tapadjon még néhány nedves morzsa. Hidegen vágd fel, így szép élű lesz.',
    ing: [{ k: 'kakao', a: '20 dkg étcsokoládé + 3 ek kakaópor' }, { k: 'vaj', a: '17 dkg' }, { k: 'cukor', a: '25 dkg (fele barna)' }, { k: 'tojas', a: '3 db' },
      { k: 'liszt', a: '10 dkg' }, { k: 'magvak', a: '8 dkg dió vagy pekándió', opt: true }, { k: 'so', a: '½ tk' }, { k: 'fuszerek', a: '1 tk vanília' }],
    steps: [
      'A sütőt 175 fokra melegíted, egy 20×30 cm-es tepsit sütőpapírral bélelsz.',
      'A csokoládét és a vajat gőz fölött felolvasztod, majd belekevered a cukrot.',
      'Egyenként belekevered a tojásokat, majd a vaníliát. Erősen kevered 1 percig, amíg fényes lesz (ettől lesz roppanós a teteje).',
      'Belesziteled a lisztet, a kakaót és a sót, és épp csak összekevered. Hozzáadod a durvára vágott diót.',
      'A tepsibe simítod, és 22–25 percig sütöd. Teljesen kihűlni hagyod, majd kockákra vágod.'
    ]
  },
  {
    id: 'ca_poutine', name: 'Poutine (québeci sült krumpli sajttal és barna mártással)', cuisine: 'amerikai', country: 'CA',
    meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Kétszer sült, ropogós hasábburgonya, rajta friss, „nyikorgó” sajtdarabkák, leöntve forró, sűrű barna húsmártással.',
    about: 'Québec vidéki büféiből indult az 1950-es években: a legenda szerint egy vendég kérte, hogy tegyék a sajtot a krumplira, a szakács pedig annyit mondott: „ez egy nagy zűrzavar lesz” (poutine). Ma Kanada nemzeti étele.',
    tip: 'A sajt legyen szobahőmérsékletű, a mártás forró: így épp csak olvadni kezd a sajt széle. Friss sajtdarabka (cheese curd) helyett halloumi vagy friss mozzarella darabok is jók.',
    ing: [{ k: 'krumpli', a: '1 kg (lisztes)' }, { k: 'sajt', a: '25 dkg friss sajtdarabka, mozzarella vagy halloumi' }, { k: 'vaj', a: '4 dkg' }, { k: 'liszt', a: '3 ek' },
      { k: 'leveskocka', a: '5 dl marhaalaplé' }, { k: 'szojaszosz', a: '1 ek (vagy Worcester-szósz)' }, { k: 'hagyma', a: '½ fej' }, { k: 'fokhagyma', a: '1 gerezd' },
      { k: 'olaj', a: 'bő olaj' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A krumplit hasábokra vágod, hideg vízben 30 percig áztatod, majd alaposan szárazra törlöd.',
      'A mártáshoz a vajon megpárolod az apróra vágott hagymát és fokhagymát, rászórod a lisztet, 3–4 percig barnára pirítod, majd apránként hozzáadod az alaplét és a szóját. 10 percig sűrűre főzöd, borsozod.',
      'A krumplit 150 fokos olajban 5–6 percig előfőzöd, kiszeded, majd 180 fokos olajban 3–4 perc alatt ropogósra sütöd. Megsózod.',
      'A forró krumplira teszed a sajtot.',
      'Leöntöd a forró mártással, és azonnal tálalod.'
    ]
  },
  // ================= Európa: Ausztria, Svájc, Belgium, Svédország, Írország, Anglia =================
  {
    id: 'at_schnitzel', name: 'Wiener Schnitzel (bécsi borjúszelet burgonyasalátával)', cuisine: 'europai', country: 'AT',
    meal: ['ebed', 'vacsora'], time: 45, servings: 4,
    desc: 'Vékonyra klopfolt borjúszelet, lisztben, tojásban és morzsában forgatva, bő zsiradékban hullámosra, aranybarnára sütve, citrommal és ecetes krumplisalátával.',
    about: 'Az osztrák konyha jelképe, amit a törvény is véd: Wiener Schnitzel csak borjúból lehet, a sertésből készült „Wiener Art”. A tökéletes szelet bundája felhólyagosodik és elválik a hústól, mint egy hullámos szoknya.',
    tip: 'A szeletet sütés közben rázogasd a serpenyőben, és kanalazd a tetejére a forró zsiradékot: így hólyagosodik fel a bunda.',
    ing: [{ k: 'marha', a: '4 szelet borjúfelsál (kb. 60 dkg)' }, { k: 'liszt', a: '5 dkg' }, { k: 'tojas', a: '2 db' }, { k: 'zsemlemorzsa', a: '12 dkg' },
      { k: 'zsir', a: '25 dkg (vagy olaj és vaj keveréke)' }, { k: 'citrom', a: '1 db' }, { k: 'krumpli', a: '80 dkg (salátához)' }, { k: 'hagyma', a: '1 lila' },
      { k: 'ecet', a: '4 ek' }, { k: 'leveskocka', a: '1,5 dl alaplé' }, { k: 'mustar', a: '1 tk' }, { k: 'zoldfuszer', a: 'snidling' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A krumplit héjában megfőzöd, meghámozod, és vékonyan felszeleteled. A meleg alaplét az ecettel, a mustárral, a finomra vágott hagymával, sóval, borssal összekevered, és a meleg krumplira öntöd. Legalább 30 percig állni hagyod, majd snidlinggel megszórod.',
      'A szeleteket két fólia között 4 mm vékonyra klopfolod, sózod, borsozod.',
      'Lisztbe forgatod, majd felvert tojásba, végül lazán, nyomkodás nélkül zsemlemorzsába.',
      'Egy nagy serpenyőben a zsiradékot (kb. 1,5 cm magasan) 170 fokra hevíted, és a szeleteket egyenként, a serpenyőt rázogatva és a tetejükre zsiradékot kanalazva oldalanként 2 percig sütöd.',
      'Papírtörlőn lecsöpögteted, és citromkarikával, krumplisalátával tálalod.'
    ]
  },
  {
    id: 'at_grostl', name: 'Tiroler Gröstl (tiroli pirított krumpli hússal és tükörtojással)', cuisine: 'europai', country: 'AT',
    meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Serpenyőben ropogósra pirított főtt krumpli, hagyma és szalonna vagy maradék sült hús köménnyel, majoránnával, a tetején tükörtojással.',
    about: 'A tiroli Alpok menedékházainak és családi konyháinak étele, amit eredetileg a vasárnapi sült maradékából készítettek hétfőn. A síelők kedvence a hosszú nap után.',
    tip: 'A krumplit előző nap főzd meg héjában: hidegen jobban szeletelhető, és szebben pirul.',
    ing: [{ k: 'krumpli', a: '80 dkg (előző nap héjában főzve)' }, { k: 'szalonna', a: '15 dkg' }, { k: 'sertes', a: '25 dkg maradék sült hús vagy főtt marha', opt: true },
      { k: 'hagyma', a: '2 fej' }, { k: 'tojas', a: '4 db' }, { k: 'vaj', a: '3 dkg' }, { k: 'olaj', a: '2 ek' }, { k: 'zoldfuszer', a: 'petrezselyem vagy snidling' },
      { k: 'fuszerek', a: '1 tk egész kömény, 1 tk majoránna' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A krumplit meghámozod, és vékony szeletekre vágod. A hagymát félkarikákra, a szalonnát és a húst csíkokra vágod.',
      'Egy nagy serpenyőben az olajon a krumplit közepes lángon, ritkán forgatva 12–15 perc alatt aranybarnára pirítod.',
      'Közben egy másik serpenyőben a szalonnát kisütöd, hozzáadod a hagymát és a húst, és 5 percig pirítod.',
      'Összeforgatod a krumplival, hozzáadod a vajat, a köményt és a majoránnát, sózod, borsozod, és még 3 percig pirítod.',
      'Tükörtojásokat sütsz, és a gröstlt tányéronként egy tojással és friss zöldfűszerrel, káposztasalátával tálalod.'
    ]
  },
  {
    id: 'at_apfelstrudel', name: 'Apfelstrudel (bécsi almás rétes vaníliamártással)', cuisine: 'europai', country: 'AT',
    meal: ['desszert'], time: 75, servings: 8,
    desc: 'Papírvékony rétestésztában fahéjas almás, mazsolás, vajas morzsás töltelék, ropogósra sütve, porcukorral és meleg vaníliamártással.',
    about: 'A Habsburg-birodalom desszertje, a bécsi kávéházak klasszikusa; a magyar és a török réteskészítés hagyományából jött Bécsbe. A régi mondás szerint a jó réteslapon át egy szerelmes levelet is el lehet olvasni.',
    tip: 'A zsemlemorzsát pirítsd meg vajban: ez szívja fel az alma levét, és így a rétes alja nem ázik el.',
    ing: [{ k: 'reteslap', a: '1 csomag (4–6 lap) vagy házi rétestészta' }, { k: 'alma', a: '1 kg savanykás' }, { k: 'vaj', a: '10 dkg' }, { k: 'zsemlemorzsa', a: '6 dkg' },
      { k: 'cukor', a: '10 dkg + porcukor' }, { k: 'citrom', a: '½ db' }, { k: 'magvak', a: '4 dkg dió', opt: true }, { k: 'fuszerek', a: '1 tk fahéj, 4 dkg mazsola (rumban áztatva)' },
      { k: 'tej', a: '5 dl (vaníliamártáshoz)' }, { k: 'tojas', a: '3 sárgája (vaníliamártáshoz)' }],
    steps: [
      'A zsemlemorzsát 4 dkg vajon aranybarnára pirítod.',
      'Az almát meghámozod, vékony cikkekre szeleteled, és összekevered a cukorral, a fahéjjal, a citromlével, a mazsolával és a dióval.',
      'A réteslapokat konyharuhán egymásra fekteted, mindegyiket megkenve olvasztott vajjal. Az alsó harmadára rászórod a pirított morzsát, rá az almát.',
      'A konyharuha segítségével szorosan feltekered, a végeit behajtod, és sütőpapíros tepsire fekteted. Megkened vajjal, és 190 fokon 35–40 percig aranybarnára sütöd.',
      'A vaníliamártáshoz a tejet felforralod, a sárgákat 4 ek cukorral és vaníliával habosra kevered, hozzáöntöd a forró tejet, és kis lángon, keverve sűrűsödésig melegíted (ne forrjon). A langyos rétest porcukorral, a mártással tálalod.'
    ]
  },
  {
    id: 'at_marillenknodel', name: 'Wachaui barackos gombóc (Marillenknödel)', cuisine: 'europai', country: 'AT',
    meal: ['desszert', 'ebed'], time: 60, servings: 4,
    desc: 'Puha túrós tésztába zárt egész sárgabarack, kockacukorral a magja helyén, vajas-cukros pirított morzsában forgatva.',
    about: 'A Duna menti Wachau völgyének barackszezonja júliusban van, és ilyenkor minden vendéglő ezt kínálja. Az osztrákok és a magyarok egyaránt magukénak érzik, a nagymamák receptjei pedig féltve őrzött titkok.',
    tip: 'A túrót passzírozd át, vagy nyomkodd ki egy konyharuhában: ha túl nedves, a tészta ragad és szétesik.',
    ing: [{ k: 'turo', a: '25 dkg' }, { k: 'liszt', a: '10 dkg' }, { k: 'griz', a: '3 dkg' }, { k: 'tojas', a: '1 db' }, { k: 'vaj', a: '10 dkg' },
      { k: 'bogyos', a: '8–10 db sárgabarack' }, { k: 'cukor', a: '10 kockacukor + 4 ek + porcukor' }, { k: 'zsemlemorzsa', a: '10 dkg' }, { k: 'fuszerek', a: '1 tk fahéj, vanília' }, { k: 'so', a: 'csipet' }],
    steps: [
      'A túrót a liszttel, a darával, a tojással, 3 dkg puha vajjal és egy csipet sóval tésztává gyúrod, és 30 percre hűtőbe teszed.',
      'A barackokat oldalt bevágod, kiveszed a magjukat, és helyére egy kockacukrot nyomsz.',
      'A tésztát rúddá formázod, és annyi részre vágod, ahány barackod van. Lisztezett kézzel ellapítod, a barackot beleteszed, és körbezárod.',
      'A gombócokat enyhén lobogó sós vízben 12–14 percig főzöd, amíg feljönnek a víz tetejére.',
      'Közben a maradék vajon a zsemlemorzsát a cukorral és a fahéjjal aranybarnára pirítod. A gombócokat beleforgatod, és porcukorral tálalod.'
    ]
  },
  {
    id: 'at_kaiserschmarrn', name: 'Kaiserschmarrn (császármorzsa szilvarizával)', cuisine: 'europai', country: 'AT',
    meal: ['desszert', 'reggeli', 'ebed'], time: 30, servings: 4,
    desc: 'Habos, vastag palacsintatészta vajban sütve, darabokra tépve, karamellizált cukorral és mazsolával, porcukorral, szilvalekvárral.',
    about: 'A legenda szerint Ferenc József kedvence volt; az egyik változat szerint a szakács elrontotta a császárné palacsintáját, és szétmorzsolta, a császár pedig megette. Az osztrák síházak menüjének sztárja.',
    tip: 'A tojásfehérjét verd kemény habbá, és óvatosan forgasd a tésztába: ettől lesz könnyű és pihe-puha.',
    ing: [{ k: 'tojas', a: '4 db' }, { k: 'liszt', a: '15 dkg' }, { k: 'tej', a: '3 dl' }, { k: 'cukor', a: '3 ek + porcukor' }, { k: 'vaj', a: '5 dkg' },
      { k: 'fuszerek', a: '3 dkg mazsola (rumban áztatva), vanília' }, { k: 'bogyos', a: 'szilvalekvár vagy szilvaros tálaláshoz' }, { k: 'so', a: 'csipet' }],
    steps: [
      'A tojássárgákat a tejjel, a liszttel, a vaníliával és egy csipet sóval csomómentesre kevered.',
      'A fehérjéket 2 ek cukorral kemény habbá vered, és óvatosan a tésztába forgatod.',
      'Egy nagy, sütőbe tehető serpenyőben 3 dkg vajat felolvasztasz, beleöntöd a tésztát, rászórod a mazsolát, és 3–4 percig sütöd, amíg az alja aranybarna. 180 fokos sütőben 8 percig felfújod.',
      'Két villával falatnyi darabokra tépkeded, hozzáadod a maradék vajat és 1 ek cukrot, és még 2 percig forgatva karamellizálod.',
      'Porcukorral meghintve, szilvalekvárral vagy szilvarizával tálalod.'
    ]
  },
  {
    id: 'ch_raclette', name: 'Raclette (olvasztott svájci sajt héjas krumplival)', cuisine: 'europai', country: 'CH',
    meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Megolvasztott, lekapart raclette sajt forró héjas újkrumplira, csemege uborkával, gyöngyhagymával és szárított sonkával.',
    about: 'Valais kanton pásztorainak étele: a sajtfélkorongot a tűz mellé tették, és amint a vágott felülete megolvadt, kenyérre vagy krumplira kaparták. A neve a francia racler, kaparni igéből jön.',
    tip: 'Raclette-sütő nélkül a sajtszeleteket egy sütőpapíros tálcán, grillfokozaton, 2–3 percig olvaszd, amíg bugyog.',
    ing: [{ k: 'sajt', a: '80 dkg raclette sajt (vagy gouda, fontina)' }, { k: 'krumpli', a: '1 kg kicsi, újkrumpli' }, { k: 'uborka', a: 'csemege (cornichon) uborka' },
      { k: 'hagyma', a: 'ecetes gyöngyhagyma' }, { k: 'sonka', a: '15 dkg szárított sonka', opt: true }, { k: 'orolt_paprika', a: 'pirospaprika', opt: true }, { k: 'bors', a: 'ízlés szerint' }, { k: 'so', a: 'a krumplihoz' }],
    steps: [
      'A krumplit héjában sós vízben puhára főzöd, és melegen tartod (ruhába csavarva).',
      'A sajtot 5 mm vastag szeletekre vágod.',
      'A raclette-sütő tálkáiban vagy grill alatt a sajtszeleteket bugyogásig olvasztod.',
      'A krumplit félbevágod, és rákaparod a forró sajtot.',
      'Borssal, pirospaprikával, csemege uborkával, gyöngyhagymával és szárított sonkával tálalod. Fehérbor vagy tea illik hozzá.'
    ]
  },
  {
    id: 'ch_rosti', name: 'Rösti (svájci ropogós krumplilepény)', cuisine: 'europai', country: 'CH',
    meal: ['reggeli', 'ebed', 'vacsora'], time: 45, servings: 4,
    desc: 'Durvára reszelt, előfőzött krumpliból vajban sütött, kívül aranybarna, ropogós, belül puha lepény, tükörtojással vagy köretnek.',
    about: 'Eredetileg a berni parasztok reggelije volt. Ma Svájc nemzeti étele, és a „Röstigraben”, a rösti-árok, tréfásan a német és a francia nyelvű Svájc határát jelenti.',
    tip: 'A krumplit héjában, kicsit keményre főzd előző nap, és hidegen reszeld le: így nem lesz ragacsos, és szépen összesül.',
    ing: [{ k: 'krumpli', a: '1 kg (viaszos, előző nap héjában főzve)' }, { k: 'vaj', a: '6 dkg' }, { k: 'hagyma', a: '1 kis fej', opt: true }, { k: 'szalonna', a: '10 dkg', opt: true },
      { k: 'tojas', a: '4 db (tükörtojásnak)', opt: true }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A hideg krumplit meghámozod, és nagy lyukú reszelőn lereszeled. Sózod, borsozod.',
      'Ha teszel bele, a szalonnát és a hagymát apróra vágva 3 dkg vajon megpirítod, és a krumplihoz kevered.',
      'Egy 24 cm-es serpenyőben 2 dkg vajat felhevítesz, beleteszed a krumplit, és lapos lepénnyé nyomkodod. Közepes lángon 12–15 percig sütöd, amíg az alja aranybarna.',
      'Egy tányérra borítod, a maradék vajat a serpenyőbe teszed, és a lepényt visszacsúsztatod a másik oldalára. Még 10 percig sütöd.',
      'Cikkekre vágva, tükörtojással vagy húsok mellé tálalod.'
    ]
  },
  {
    id: 'ch_cordon_bleu', name: 'Cordon bleu (sonkával-sajttal töltött rántott szelet)', cuisine: 'europai', country: 'CH',
    meal: ['ebed', 'vacsora'], time: 45, servings: 4,
    desc: 'Vékony szeletek közé zárt főtt sonka és olvadós svájci sajt, rántva, aranybarnára sütve, citrommal és krumplival.',
    about: 'A svájci konyha 20. századi klasszikusa: eredetileg borjúból, ma gyakran sertésből vagy csirkéből. A neve a francia „kék szalag”, a kiváló szakácsoknak adott kitüntetés emléke.',
    tip: 'A szeletek széleit hagyd szélesebbre, és jól nyomd össze, hogy a sajt ne folyjon ki sütéskor.',
    ing: [{ k: 'sertes', a: '8 vékony szelet karaj vagy borjú (kb. 70 dkg)' }, { k: 'sonka', a: '4 szelet főtt' }, { k: 'sajt', a: '4 szelet ementáli vagy gruyère' },
      { k: 'liszt', a: '5 dkg' }, { k: 'tojas', a: '2 db' }, { k: 'zsemlemorzsa', a: '15 dkg' }, { k: 'olaj', a: 'bő olaj (vagy zsír)' }, { k: 'citrom', a: '1 db' },
      { k: 'krumpli', a: '80 dkg (köretnek)' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A szeleteket vékonyra klopfolod, sózod, borsozod.',
      'Négy szeletre egy-egy szelet sonkát és sajtot teszel (a szélektől 1 cm-re), és befeded a másik négy szelettel. A széleket a klopfoló élével összenyomod.',
      'Lisztbe, felvert tojásba és zsemlemorzsába forgatod.',
      'Bő, 170 fokos olajban oldalanként 4–5 percig sütöd, amíg aranybarna és a sajt belül megolvad.',
      'Citromkarikával, sült krumplival vagy krumplisalátával tálalod.'
    ]
  },
  {
    id: 'ch_alplermagronen', name: 'Älplermagronen (svájci hegyi sajtos-krumplis makaróni almaszósszal)', cuisine: 'europai', country: 'CH',
    meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Makaróni és krumpli egy edényben főzve, tejszínes olvasztott sajttal, ropogós hagymával, almaszósszal mellette.',
    about: 'Az alpesi pásztorok (Älpler) egytálétele a hegyi legelőkről: amit a kunyhóban találtak, tészta, krumpli, sajt, tejszín, abból főzték. Az almaszósz édessége meglepő, de elengedhetetlen.',
    tip: 'A sült hagymát ne hagyd ki, és az almaszószt is tedd mellé: a svájciak szerint e kettő nélkül nem igazi.',
    ing: [{ k: 'teszta', a: '30 dkg makaróni' }, { k: 'krumpli', a: '40 dkg' }, { k: 'sajt', a: '15 dkg gruyère vagy ementáli' }, { k: 'tejszin', a: '2 dl' }, { k: 'tej', a: '1 dl' },
      { k: 'hagyma', a: '2 fej' }, { k: 'vaj', a: '4 dkg' }, { k: 'szalonna', a: '10 dkg', opt: true }, { k: 'alma', a: '4 db (almaszószhoz)' }, { k: 'cukor', a: '2 ek' },
      { k: 'fuszerek', a: 'szerecsendió, fahéj' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'Az almaszószhoz az almát meghámozod, felkockázod, és a cukorral, egy csipet fahéjjal és fél dl vízzel 10 percig puhára főzöd, majd összetöröd.',
      'A hagymát vékony karikákra vágod, és a vajon (a szalonnával) 15 perc alatt barnára, ropogósra pirítod.',
      'A krumplit 1,5 cm-es kockákra vágod, és bő sós vízben 5 percig főzöd, majd hozzáadod a tésztát, és együtt készre főzöd. Leszűröd.',
      'A tejszínt és a tejet felmelegíted, belekevered a reszelt sajt felét, sózod, borsozod, szerecsendiót reszelsz bele, és a tésztára öntöd.',
      'Tálba teszed, a maradék sajttal és a ropogós hagymával megszórod, és almaszósszal tálalod.'
    ]
  },
  {
    id: 'be_frites', name: 'Belga kétszer sült hasábburgonya majonézzel', cuisine: 'europai', country: 'BE',
    meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Vastag hasábburgonya, előbb alacsonyabb, majd forró zsiradékban kétszer sütve, kívül ropogós, belül krémes, papírtölcsérben, majonézzel.',
    about: 'Belgiumban a sült krumpli nemzeti büszkeség: a sarki friteries-ekben marhafaggyúban sütik, és tucatnyi mártás közül választhatsz. A belgák szerint a „francia krumpli” elnevezés tévedés: náluk született.',
    tip: 'Lisztes (pl. bintje) krumplit használj, és a két sütés között hagyd legalább 20 percig hűlni: ettől lesz igazán ropogós.',
    ing: [{ k: 'krumpli', a: '1,2 kg lisztes' }, { k: 'zsir', a: '1 l (marhafaggyú, zsír vagy olaj)' }, { k: 'so', a: 'ízlés szerint' }, { k: 'mustar', a: '1,5 dl majonéz' }],
    steps: [
      'A krumplit meghámozod, és 1 cm vastag hasábokra vágod. Hideg vízben 30 percig áztatod, majd alaposan szárazra törlöd.',
      'A zsiradékot 150 fokra hevíted, és a krumplit adagonként 5–6 percig sütöd, amíg puha, de még halvány. Kiszeded.',
      'Legalább 20 percig hűlni hagyod.',
      'A zsiradékot 180 fokra hevíted, és a krumplit adagonként 2–3 perc alatt aranybarnára, ropogósra sütöd.',
      'Papírtörlőn lecsöpögteted, egy tálban sóval összerázod, és majonézzel, papírtölcsérben tálalod.'
    ]
  },
  {
    id: 'be_moules_frites', name: 'Moules-frites (belga fehérboros kagyló sült krumplival)', cuisine: 'europai', country: 'BE',
    meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Fazékban, fehérboros-zelleres-hagymás gőzben kinyitott kékkagyló, petrezselyemmel, kétszer sült krumplival és majonézzel.',
    about: 'Belgium nemzeti étele, Brüsszelben és a tengerparton nyár végétől tavaszig eszik, amikor a kagyló a legjobb. A kagylót abból a fazékból eszik, amiben főtt, a krumplit pedig a kagyló levébe mártogatják.',
    tip: 'Egy üres kagylóhéjat használj csipeszként a többi kagyló kiszedéséhez, ahogy a belgák csinálják.',
    ing: [{ k: 'tenger', a: '2 kg kékkagyló' }, { k: 'hagyma', a: '2 mogyoróhagyma vagy 1 fej' }, { k: 'zeller', a: '2 szár' }, { k: 'fokhagyma', a: '2 gerezd' },
      { k: 'bor', a: '2 dl fehérbor (vagy belga sör)' }, { k: 'vaj', a: '4 dkg' }, { k: 'zoldfuszer', a: '1 csokor petrezselyem' }, { k: 'krumpli', a: '1 kg (hasábburgonyának)' },
      { k: 'olaj', a: 'bő olaj' }, { k: 'mustar', a: 'majonéz tálaláshoz' }, { k: 'bors', a: 'ízlés szerint' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A kagylókat hideg vízben megsikálod, a szakállukat kihúzod, a törött és a koppintásra sem záródó nyitottakat kidobod.',
      'A krumplit hasábokra vágod, és két lépésben (150, majd 180 fok) ropogósra sütöd, megsózod.',
      'Egy nagy fazékban a vajon puhára párolod az apróra vágott hagymát, zellert és fokhagymát.',
      'Beleteszed a kagylókat, felöntöd a borral, borsozod, lefeded, és erős lángon 5–6 percig főzöd, közben kétszer megrázva a fazekat, amíg kinyílnak.',
      'Megszórod bő petrezselyemmel, és a fazékban, a levével együtt, sült krumplival és majonézzel tálalod.'
    ]
  },
  {
    id: 'se_kottbullar', name: 'Köttbullar (svéd húsgolyók tejszínes mártással és vörösáfonyával)', cuisine: 'europai', country: 'SE',
    meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Kicsi, puha, szerecsendiós darált húsos golyók barna tejszínes mártással, krumplipürével, vörösáfonya-lekvárral és ecetes uborkával.',
    about: 'Svédország legismertebb otthoni étele, amit a hagyomány szerint XII. Károly király hozott haza Törökországból a 18. század elején. A karácsonyi svédasztal (julbord) elmaradhatatlan része.',
    tip: 'A zsemlemorzsát áztasd be tejbe, mielőtt a húshoz adod: ettől lesznek a golyók igazán puhák.',
    ing: [{ k: 'daralthus', a: '50 dkg (marha és sertés vegyesen)' }, { k: 'zsemlemorzsa', a: '4 dkg' }, { k: 'tej', a: '1 dl' }, { k: 'tojas', a: '1 db' }, { k: 'hagyma', a: '1 kis fej' },
      { k: 'vaj', a: '4 dkg' }, { k: 'liszt', a: '2 ek' }, { k: 'leveskocka', a: '4 dl marhaalaplé' }, { k: 'tejszin', a: '1,5 dl' }, { k: 'szojaszosz', a: '1 tk' },
      { k: 'krumpli', a: '1 kg (pürének)' }, { k: 'bogyos', a: 'vörösáfonya-lekvár' }, { k: 'uborka', a: 'ecetes uborka' },
      { k: 'fuszerek', a: '½ tk szegfűbors, szerecsendió' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A zsemlemorzsát a tejben 5 percig áztatod. A hagymát nagyon apróra vágod, és kevés vajon puhára párolod.',
      'A húst összegyúrod a beáztatott morzsával, a hagymával, a tojással, a szegfűborssal, szerecsendióval, sóval és borssal. Nedves kézzel diónyi golyókat formázol.',
      'A golyókat 2 dkg vajon, adagonként, körben aranybarnára sütöd (8–10 perc), majd kiszeded.',
      'A serpenyőben maradt zsiradékon a maradék vajjal megpirítod a lisztet, hozzáöntöd az alaplét, felforralod, majd a tejszínt és a szóját. 5 percig főzöd, sózod, borsozod. Visszateszed a golyókat, és 3 percig együtt főzöd.',
      'Vajas krumplipürével, vörösáfonya-lekvárral és ecetes uborkával tálalod.'
    ]
  },
  {
    id: 'se_hasselback', name: 'Hasselback burgonya (legyezősre vágott sült krumpli)', cuisine: 'europai', country: 'SE',
    meal: ['ebed', 'vacsora'], time: 70, servings: 4,
    desc: 'Vékony szeletekre bevágott, de egyben hagyott krumpli, vajjal és morzsával sütve, amíg a lamellák ropogósra szétnyílnak.',
    about: 'A stockholmi Hasselbacken étterem találmánya az 1950-es évekből. Egyszerű, de látványos köret, ami minden sült húshoz illik.',
    tip: 'Fektesd a krumplit két fakanál nyele közé vágáskor: a kés így megáll, és nem vágod át a krumplit.',
    ing: [{ k: 'krumpli', a: '8 közepes, ovális' }, { k: 'vaj', a: '6 dkg' }, { k: 'olaj', a: '2 ek' }, { k: 'zsemlemorzsa', a: '2 ek', opt: true },
      { k: 'sajt', a: '3 dkg parmezán', opt: true }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'fuszerek', a: '1 ág rozmaring vagy kakukkfű' }, { k: 'so', a: 'pelyhes só' }],
    steps: [
      'A sütőt 220 fokra melegíted. A krumplit meghámozod (vagy alaposan megsikálod), és két fakanál nyele közé fektetve 3 mm-enként bevágod, a végéig nem vágva át.',
      'A vajat felolvasztod az olajjal, a zúzott fokhagymával és a fűszerrel.',
      'A krumplikat tepsibe teszed, bőven megkened a fokhagymás vajjal, a réseket is, és sózod.',
      '30 percig sütöd, majd újra megkened, és még 25–30 percig sütöd, amíg a lamellák szétnyílnak és ropogósak.',
      'Az utolsó 10 percre megszórhatod a zsemlemorzsa és a sajt keverékével. Forrón tálalod.'
    ]
  },
  // ================= Európa: Közép- és Kelet-Európa, Balkán, Kaukázus, Brit-szigetek =================
  {
    id: 'se_kladdkaka', name: 'Kladdkaka (svéd ragacsos csokitorta)', cuisine: 'europai', country: 'SE',
    meal: ['desszert'], time: 35, servings: 8,
    desc: 'Lapos, kívül roppanós, belül szinte folyós, ragacsos csokoládés sütemény, tejszínhabbal és bogyós gyümölccsel.',
    about: 'A svéd fika, a kávészünet sztárja. A neve „ragacsos torta”: szándékosan alulsütik, hogy a közepe krémes maradjon. Pár hozzávalóból, egy tálban, fél óra alatt elkészül.',
    tip: 'Inkább kevesebb ideig süsd: a közepe akkor jó, ha még remeg, amikor kiveszed. Hűlés közben megdermed.',
    ing: [{ k: 'vaj', a: '15 dkg' }, { k: 'cukor', a: '25 dkg' }, { k: 'tojas', a: '2 db' }, { k: 'liszt', a: '10 dkg' }, { k: 'kakao', a: '5 ek kakaópor' },
      { k: 'tejszin', a: '2 dl (habnak)' }, { k: 'bogyos', a: 'málna vagy eper', opt: true }, { k: 'fuszerek', a: '1 tk vaníliás cukor' }, { k: 'so', a: 'csipet' }],
    steps: [
      'A sütőt 175 fokra melegíted, egy 22 cm-es kerek formát kivajazol és kikakaózol.',
      'A vajat felolvasztod, és belekevered a cukrot.',
      'Egyenként hozzáadod a tojásokat, majd belekevered a lisztet, a kakaót, a vaníliás cukrot és a sót. Csak épp összekevered.',
      'A formába simítod, és 15–18 percig sütöd: a széle szilárd, a közepe még puha legyen.',
      'A formában hagyod kihűlni, majd hűtőben is pihenteted. Porcukorral, tejszínhabbal és bogyós gyümölccsel tálalod.'
    ]
  },
  {
    id: 'sk_halusky', name: 'Bryndzové halušky (szlovák juhtúrós sztrapacska szalonnával)', cuisine: 'europai', country: 'SK',
    meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Nyers reszelt krumpliból és lisztből szaggatott galuska, sós, krémes juhtúróval összeforgatva, ropogós szalonnapörccel.',
    about: 'Szlovákia nemzeti étele, a hegyvidéki pásztorkonyhából. A brindza érlelt juhtúró eredetvédett termék; Turzovkán minden évben nemzetközi haluškyevő-versenyt rendeznek.',
    tip: 'Ha nem kapsz brindzát, keverd össze a juhtúrót egy kevés tejföllel, vagy használj fetát túróval: a sós, kicsit savanykás íz a lényeg.',
    ing: [{ k: 'krumpli', a: '60 dkg' }, { k: 'liszt', a: '25–30 dkg' }, { k: 'tojas', a: '1 db', opt: true }, { k: 'turo', a: '30 dkg juhtúró (brindza)' },
      { k: 'tejfol', a: '1 dl', opt: true }, { k: 'szalonna', a: '15 dkg' }, { k: 'zoldfuszer', a: 'snidling', opt: true }, { k: 'so', a: '1 tk' }],
    steps: [
      'A szalonnát apró kockákra vágod, és ropogósra sütöd. A zsírt megtartod.',
      'A krumplit meghámozod, és finom reszelőn lereszeled. Összekevered a sóval, a tojással és annyi liszttel, hogy sűrű, ragacsos tészta legyen.',
      'A tésztát galuskaszaggatón vagy deszkáról késsel, kis darabokban bő, forrásban lévő sós vízbe szaggatod.',
      'Amikor feljönnek a víz tetejére, még 1–2 percig főzöd, majd szűrőkanállal kiszeded.',
      'A forró galuskát összeforgatod a juhtúróval (és a tejföllel), egy kevés szalonnazsírral, és a tetejére szórod a pörcöt és a snidlinget. Aludttejjel vagy kefirrel tálalod.'
    ]
  },
  {
    id: 'sk_kapustnica', name: 'Kapustnica (szlovák savanyúkáposzta-leves kolbásszal és gombával)', cuisine: 'europai', country: 'SK', acat: 'leves',
    meal: ['ebed', 'vacsora'], time: 90, servings: 6,
    desc: 'Savanyú káposztás, füstölt húsos, kolbászos, aszalt gombás leves, aszalt szilvával és tejföllel. A szlovák karácsonyi asztal levese.',
    about: 'Szlovákiában szenteste a karácsonyi vacsora a kapustnicával kezdődik, minden családban egy kicsit másképp: van, aki aszalt szilvát, van, aki tejfölt tesz bele. Hidegben az újévi buli másnapjának is jól jön.',
    tip: 'Az aszalt gomba áztatóvizét is öntsd a levesbe: abban van a mély, erdei íz.',
    ing: [{ k: 'kaposzta', a: '60 dkg savanyú' }, { k: 'kolbasz', a: '25 dkg füstölt' }, { k: 'fustolthus', a: '30 dkg füstölt oldalas vagy csülök' }, { k: 'gomba', a: '2 dkg aszalt vargánya' },
      { k: 'hagyma', a: '1 fej' }, { k: 'krumpli', a: '2 db', opt: true }, { k: 'tejfol', a: '2 dl' }, { k: 'liszt', a: '1 ek' }, { k: 'zsir', a: '1 ek' },
      { k: 'orolt_paprika', a: '1 ek' }, { k: 'fuszerek', a: '6 szem aszalt szilva, 1 tk kömény, 2 babérlevél' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A gombát 2 dl forró vízben 20 percig áztatod. A füstölt húst 2 liter vízben a babérlevéllel 40 percig főzöd.',
      'Hozzáadod a savanyú káposztát (ha nagyon savanyú, előtte átöblíted), a köményt, a gombát az áztatóvízzel együtt és az aszalt szilvát, és 30 percig főzöd.',
      'A zsíron megpárolod az apróra vágott hagymát, rászórod a pirospaprikát, és a levesbe öntöd. Hozzáadod a karikázott kolbászt (és a felkockázott krumplit), és 15 percig főzöd.',
      'A húst kicsontozod, felkockázod, visszateszed. A tejfölt a liszttel és egy kevés forró levessel kikevered, és a levesbe öntöd. Még 5 percig forralod.',
      'Sózod, borsozod, és kenyérrel, tejföllel tálalod.'
    ]
  },
  {
    id: 'cz_cesnecka', name: 'Česnečka (cseh fokhagymaleves pirított kenyérkockával)', cuisine: 'europai', country: 'CZ', acat: 'leves',
    meal: ['ebed', 'vacsora'], time: 35, servings: 4,
    desc: 'Erősen fokhagymás, köményes-majoránnás krumplileves, a tányérban nyers fokhagymával, reszelt sajttal és ropogós kenyérkockákkal.',
    about: 'A cseh kocsmák és otthonok gyógyító levese, a megfázás és a másnaposság ellen egyaránt ajánlják. Olcsó, gyors, és a fokhagyma egy része csak a tányérban kerül bele, így marad erős.',
    tip: 'A fokhagyma felét csak a tányérba zúzd, és öntsd rá a forró levest: így megmarad a csípős, friss íze.',
    ing: [{ k: 'krumpli', a: '4 db' }, { k: 'fokhagyma', a: '8 gerezd' }, { k: 'hagyma', a: '1 fej' }, { k: 'leveskocka', a: '1,2 l alaplé' }, { k: 'zsir', a: '2 ek (vagy vaj)' },
      { k: 'kenyer', a: '4 szelet (kockázva)' }, { k: 'sajt', a: '8 dkg reszelt (ementáli vagy trappista)' }, { k: 'tojas', a: '1 db', opt: true },
      { k: 'fuszerek', a: '1 tk egész kömény, 1 tk majoránna' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A hagymát apróra vágod, és a zsíron 4 percig párolod, majd hozzáadod a köményt.',
      'Hozzáadod a kis kockára vágott krumplit, felöntöd az alaplével, és 15 percig főzöd, amíg a krumpli puha.',
      '4 gerezd zúzott fokhagymát és a majoránnát beleteszed, sózod, borsozod. Ha akarod, egy felvert tojást csurgatsz bele keverés közben.',
      'A kenyérkockákat kevés zsíron vagy sütőben ropogósra pirítod.',
      'A tányérok aljába zúzod a maradék fokhagymát, rászórod a sajtot, rámered a forró levest, és a tetejére teszed a kenyérkockákat.'
    ]
  },
  {
    id: 'ro_ciorba_radauteana', name: 'Ciorbă rădăuțeană (román tejfölös-ecetes csirkeleves)', cuisine: 'europai', country: 'RO', acat: 'leves',
    meal: ['ebed', 'vacsora'], time: 80, servings: 6,
    desc: 'Selymes, kicsit savanykás csirkeleves zöldségekkel, tejfölös-tojássárgás habarással, fokhagymával és ecettel, csípős paprikával.',
    about: 'A bukovinai Rădăuți városáról kapta a nevét, és a pacalleves (ciorbă de burtă) „könnyebb testvéreként” született az 1970-es években. A román éttermek egyik legkedveltebb levese.',
    tip: 'A habarást a forró levessel előbb langyosítsd, és már ne forrald fel utána, különben a tojás kicsapódik.',
    ing: [{ k: 'csirkecomb', a: '1 kg (comb és mell vegyesen)' }, { k: 'repa', a: '2 db' }, { k: 'petrezselyem', a: '1 gyökér' }, { k: 'zeller', a: '1 kis darab' }, { k: 'hagyma', a: '1 fej' },
      { k: 'tejfol', a: '3 dl' }, { k: 'tojas', a: '3 sárgája' }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'ecet', a: '3 ek' }, { k: 'chilipaprika', a: 'erős paprika tálaláshoz' },
      { k: 'zoldfuszer', a: 'petrezselyem és lestyán' }, { k: 'fuszerek', a: '1 babérlevél' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A csirkét 3 liter hideg vízben felforralod, a habot leszeded, hozzáadod az egész hagymát, a babérlevelet és sót, és kis lángon 40 percig főzöd.',
      'A zöldségeket meghámozod, kis kockákra vágod, és a levesbe teszed. Még 20 percig főzöd.',
      'A húst kiveszed, csontozod, felcsíkozod, és visszateszed.',
      'A tejfölt a tojássárgákkal és a zúzott fokhagymával kikevered, egy merőkanál forró levessel langyosítod, majd lassan, keverve a levesbe öntöd. Ecettel, sóval, borssal ízesíted. Forrásig már ne melegítsd.',
      'Zöldfűszerekkel, erős paprikával és kenyérrel tálalod.'
    ]
  },
  {
    id: 'bg_shopska', name: 'Sopszka saláta (bolgár paradicsom-uborka-paprika saláta reszelt sajttal)', cuisine: 'europai', country: 'BG',
    meal: ['ebed', 'vacsora'], time: 15, servings: 4,
    desc: 'Lédús paradicsom, uborka, sült vagy nyers paprika és hagyma, a tetején vastagon lereszelt sós fehér sajttal (szirene), petrezselyemmel.',
    about: 'Bulgária legismertebb salátája, amit az 1960-as években az állami turisztikai vállalat alkotott meg; színei a bolgár zászlót idézik. Rakija mellé eszik, az étkezés kezdetén.',
    tip: 'A sajtot ne morzsold, hanem reszeld rá a salátára, mint a havat: így egyenletesen fedi be.',
    ing: [{ k: 'paradicsom', a: '4 db' }, { k: 'uborka', a: '1 db' }, { k: 'paprika', a: '2 (sütve vagy nyersen)' }, { k: 'hagyma', a: '1 lila' }, { k: 'feta', a: '15 dkg (szirene)' },
      { k: 'zoldfuszer', a: 'petrezselyem' }, { k: 'olaj', a: '3 ek napraforgó- vagy olívaolaj' }, { k: 'ecet', a: '1 ek borecet' }, { k: 'chilipaprika', a: '1 erős paprika', opt: true }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Ha sütött paprikát használsz, sütőben vagy lángon megsütöd, meghámozod, és csíkokra vágod.',
      'A paradicsomot és az uborkát nagy kockákra, a hagymát vékony karikákra vágod.',
      'Egy tálban összekevered a zöldségeket, megsózod, meglocsolod az olajjal és az ecettel.',
      'A tetejére vastagon rá reszeled a sajtot.',
      'Petrezselyemmel és egy erős paprikával díszítve tálalod.'
    ]
  },
  {
    id: 'ba_burek', name: 'Burek (bosnyák húsos csigarétes)', cuisine: 'europai', country: 'BA',
    meal: ['reggeli', 'ebed', 'vacsora'], time: 75, servings: 6,
    desc: 'Vékony réteslapba tekert, fűszeres darált marhás-hagymás töltelék, csigaformában ropogósra sütve, joghurttal.',
    about: 'Szarajevóban a burek szigorúan csak a húsos pite neve, a túrós sirnica, a spenótos zeljanica. A szarajevói buregdžinicák hajnaltól sütik, és joghurttal kínálják, mert a hagyomány szerint az egyensúlyt ad a zsírosnak.',
    tip: 'A hagymát nyersen, nagyon apróra vágva tedd a húsba: sütés közben ez adja a töltelék szaftosságát.',
    ing: [{ k: 'reteslap', a: '1 csomag (10–12 lap)' }, { k: 'daralthus', a: '50 dkg marha' }, { k: 'hagyma', a: '2 fej' }, { k: 'olaj', a: '1 dl' },
      { k: 'joghurt', a: 'tálaláshoz' }, { k: 'fuszerek', a: '1 tk pirospaprika' }, { k: 'so', a: '1,5 tk' }, { k: 'bors', a: '1 tk' }],
    steps: [
      'A hagymát nagyon apróra vágod, és összegyúrod a nyers darált hússal, a sóval, a borssal, a paprikával és 3 ek vízzel.',
      'Egy kerek tepsit kiolajozol, a sütőt 200 fokra melegíted.',
      'Két réteslapot egymásra teszel, olajjal megkened, a hosszanti szélére egy csík tölteléket teszel, és laza hengerré tekered.',
      'A hengereket a tepsi közepétől indulva csigaformában egymás után tekered.',
      'A tetejét olajjal megkened, és 35–40 percig aranybarnára sütöd. Egy kevés forró vízzel meglocsolod, konyharuhával letakarod 10 percre, és joghurttal tálalod.'
    ]
  },
  {
    id: 'ge_khinkali', name: 'Hinkali (grúz leves, fűszeres húsos batyu)', cuisine: 'europai', country: 'GE',
    meal: ['ebed', 'vacsora'], time: 90, servings: 4,
    desc: 'Csavart tetejű, nagy főtt batyuk, belül fűszeres darált hússal és forró, ízes húslével. Kézből, a „fülénél” fogva eszik, borssal.',
    about: 'A grúz hegyvidék, Pszavi és Hevszureti étele, mára az egész ország kedvence. Szokás szerint a tészta csavart tetejét (kudi) nem eszik meg, hanem a tányér szélére teszik, és a végén megszámolják, ki hányat evett.',
    tip: 'Első harapás után előbb szívd ki a forró levet, csak aztán edd meg a többit. A töltelékhez adj hideg vizet: ebből lesz a leve.',
    ing: [{ k: 'liszt', a: '50 dkg' }, { k: 'daralthus', a: '50 dkg (marha és sertés)' }, { k: 'hagyma', a: '2 fej' }, { k: 'fokhagyma', a: '2 gerezd' },
      { k: 'zoldfuszer', a: 'koriander' }, { k: 'chilipaprika', a: '1 tk chilipehely' }, { k: 'fuszerek', a: '1 tk őrölt kömény' }, { k: 'so', a: '2 tk' }, { k: 'bors', a: 'bőven, frissen őrölve' }],
    steps: [
      'A lisztet 1 tk sóval és kb. 2,5 dl vízzel kemény, sima tésztává gyúrod, és 30 percig pihenteted.',
      'A hagymát nagyon apróra vágod (vagy lereszeled), összekevered a hússal, a fokhagymával, a korianderrel, a köménnyel, a chilivel, sóval, borssal, majd apránként 2 dl hideg vizet dolgozol bele, amíg lágy, szaftos lesz.',
      'A tésztát vékonyra nyújtod, és 12 cm-es köröket szúrsz ki.',
      'Mindegyik közepére egy kanál tölteléket teszel, a szélét körben ráncolva (15–20 ránc) felhúzod, és a tetején összecsavarod.',
      'Bő, sós, forrásban lévő vízben 10–12 percig főzöd. Bőven borsozva, forrón tálalod.'
    ]
  },
  {
    id: 'ge_tabaka', name: 'Csicsila tabaka (grúz lelapított fokhagymás ropogós csirke)', cuisine: 'europai', country: 'GE',
    meal: ['ebed', 'vacsora'], time: 60, servings: 4,
    desc: 'Kiterített, nehéz súllyal lenyomva serpenyőben sütött ropogós bőrű csirke, fokhagymás-sós vízzel (niortskali) leöntve.',
    about: 'A neve a lapos, nehéz fedős grúz serpenyőből (tapa) jön, amivel a csirkét a sütés alatt lenyomják. Grúz családok hétköznapi és ünnepi étele, a csípős fokhagymás mártással.',
    tip: 'Ha nincs nehéz fedőd, tegyél a csirkére egy kisebb lábast, és töltsd meg vízzel.',
    ing: [{ k: 'csirkecomb', a: '1 kis egész csirke (kb. 1,2 kg) vagy 2 csirkefél' }, { k: 'vaj', a: '4 dkg' }, { k: 'fokhagyma', a: '6 gerezd' },
      { k: 'zoldfuszer', a: 'koriander' }, { k: 'chilipaprika', a: '½ tk chilipehely' }, { k: 'fuszerek', a: '1 tk utskho suneli (görögszéna) vagy őrölt koriander' },
      { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }, { k: 'krumpli', a: 'sült krumpli tálaláshoz', opt: true }],
    steps: [
      'A csirkét a mellcsontja mentén kettévágod, kiteríted, és klopfolóval laposra nyomkodod. Sózod, borsozod, bedörzsölöd a fűszerrel.',
      'Egy nagy serpenyőben a vajat felolvasztod, és bőrrel lefelé beleteszed a csirkét. Nehéz súllyal lenyomod.',
      'Közepes lángon 15–20 percig sütöd, amíg a bőre mélybarna és ropogós, majd megfordítod, és még 15 percig sütöd súly alatt.',
      'A fokhagymát sóval pépesre töröd, és elkevered 1 dl langyos vízzel és a chilivel.',
      'A csirkét a fokhagymás vízzel meglocsolva, korianderrel és sült krumplival tálalod.'
    ]
  },
  {
    id: 'ie_guinness_stew', name: 'Ír marharagu Guinness sörrel', cuisine: 'europai', country: 'IE',
    meal: ['ebed', 'vacsora'], time: 180, servings: 6,
    desc: 'Barna sörben, zöldségekkel órákig párolt, omlós marhakockák sűrű, mély, enyhén keserű szaftban, krumplipürével.',
    about: 'Az ír kocsmák egyik legkedveltebb étele; a hagyományos ír ragu bárányból készül, a Guinness-es marha a 20. századi kocsmák találmánya. Szent Patrik napján szinte minden ír asztalon ott van.',
    tip: 'Egy kevés cukor vagy egy kanál méz kiegyensúlyozza a sör keserűségét.',
    ing: [{ k: 'marha', a: '1,2 kg lábszár vagy lapocka' }, { k: 'bor', a: '5 dl Guinness vagy más barna sör' }, { k: 'hagyma', a: '2 fej' }, { k: 'repa', a: '3 db' },
      { k: 'zeller', a: '2 szár' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'paradicsomszosz', a: '2 ek sűrített' }, { k: 'liszt', a: '3 ek' }, { k: 'leveskocka', a: '5 dl marhaalaplé' },
      { k: 'krumpli', a: '1 kg (pürének vagy a raguba)' }, { k: 'olaj', a: '3 ek' }, { k: 'cukor', a: '1 tk barna' }, { k: 'fuszerek', a: '2 babérlevél, 1 tk kakukkfű' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A húst 4 cm-es kockákra vágod, sózod, borsozod, és megforgatod a lisztben.',
      'Egy vastag aljú lábasban az olajon adagonként körben barnára pirítod, majd kiszeded.',
      'A hagymát, a répát és a zellert nagyobb darabokra vágod, és 8 percig párolod, majd hozzáadod a fokhagymát és a sűrített paradicsomot.',
      'Visszateszed a húst, felöntöd a sörrel és az alaplével, hozzáadod a babérlevelet, a kakukkfüvet és a cukrot. Fedő alatt kis lángon (vagy 160 fokos sütőben) 2,5 órán át párolod, amíg a hús omlós.',
      'Sűrű, vajas krumplipürével vagy a raguba tett krumplival tálalod.'
    ]
  },
  {
    id: 'gb_crumble', name: 'Almás crumble (angol morzsás sült alma)', cuisine: 'europai', country: 'GB',
    meal: ['desszert'], time: 50, servings: 6,
    desc: 'Fahéjas, puhára sült alma vajas-cukros, ropogós morzsa alatt, melegen vaníliafagyival vagy vaníliasodóval.',
    about: 'A második világháborús Nagy-Britanniában született, amikor a lisztet, vajat és cukrot fejadagolták, és a pite tésztájára nem jutott. A morzsa kevesebbet igényelt, és a nemzet egyik kedvenc desszertje lett.',
    tip: 'Tegyél egy marék zabpelyhet is a morzsába: ropogósabb lesz.',
    ing: [{ k: 'alma', a: '1 kg' }, { k: 'liszt', a: '15 dkg' }, { k: 'vaj', a: '10 dkg hideg' }, { k: 'cukor', a: '12 dkg (fele barna)' }, { k: 'zab', a: '4 dkg', opt: true },
      { k: 'citrom', a: '½ db' }, { k: 'fuszerek', a: '1 tk fahéj' }, { k: 'tejszin', a: 'tálaláshoz (vagy vaníliafagyi)', opt: true }],
    steps: [
      'A sütőt 190 fokra melegíted. Az almát meghámozod, felkockázod, és összekevered 3 ek cukorral, a fahéjjal és a citromlével. Egy sütőtálba teszed.',
      'A lisztet a maradék cukorral és a zabpehellyel összekevered, és a hideg, kockázott vajat ujjheggyel belemorzsolod, amíg durva morzsa lesz.',
      'A morzsát egyenletesen az almára szórod, nem nyomkodod le.',
      '35–40 percig sütöd, amíg a teteje aranybarna és az alma leve bugyog a szélén.',
      'Kicsit hűlni hagyod, és melegen, vaníliafagyival vagy tejszínnel tálalod.'
    ]
  },
  {
    id: 'gb_banoffee', name: 'Banoffee pie (banános-karamellás-tejszínhabos pite)', cuisine: 'europai', country: 'GB',
    meal: ['desszert'], time: 40, servings: 8,
    desc: 'Vajas kekszalap, rajta sűrű tejkaramella, friss banánszeletek és tejszínhab, kakaóval vagy csokireszelékkel. Sütés nélkül.',
    about: 'Egy kelet-sussexi vendéglő, a The Hungry Monk találmánya 1971-ből; a neve a banana és a toffee összevonása. Pár év alatt egész Nagy-Britannia kedvence lett.',
    tip: 'A tejkaramellát elkészítheted úgy is, hogy egy bontatlan sűrített tejes dobozt vízzel ellepve 2,5 órán át főzöl (mindig legyen víz alatt), és kihűlés után nyitod ki.',
    ing: [{ k: 'keksz', a: '25 dkg háztartási vagy digestive keksz' }, { k: 'vaj', a: '10 dkg' }, { k: 'suritett_tej', a: '1 doboz (39,7 dkg) vagy 40 dkg kész tejkaramella' },
      { k: 'banan', a: '3 db' }, { k: 'tejszin', a: '3 dl habtejszín' }, { k: 'cukor', a: '1 ek porcukor' }, { k: 'kakao', a: 'csokireszelék vagy kakaó' }],
    steps: [
      'A kekszet finomra töröd, összekevered az olvasztott vajjal, és egy 23 cm-es piteforma aljába és oldalára nyomkodod. 30 percre hűtőbe teszed.',
      'Ha nem kész tejkaramellát használsz, a sűrített tejet (lásd tipp) előre karamellizálod és kihűtöd.',
      'A karamellát a kekszalapra simítod.',
      'A banánt karikákra vágod, és egy rétegben a karamellára fekteted.',
      'A tejszínt a porcukorral habbá vered, a banánra halmozod, és csokireszelékkel megszórod. Tálalásig hűtőben tartod.'
    ]
  },
  {
    id: 'hu_langos', name: 'Lángos (tejfölös-sajtos-fokhagymás)', cuisine: 'hazai', country: 'HU',
    meal: ['ebed', 'vacsora', 'reggeli'], time: 90, servings: 6,
    desc: 'Krumplis kelt tésztából olajban sütött, kívül ropogós, belül puha lepény, fokhagymás vízzel, tejföllel és reszelt sajttal.',
    about: 'A magyar strandok és piacok étele, a kenyérsütés napjának reggelijéből született, amikor a kemence szájában sütötték ki az első tésztát. A sült változat a 20. századra lett a Balaton nyarának jelképe.',
    tip: 'Egy főtt, összetört krumpli a tésztában puhává és napokig frissé teszi. Sütés előtt olajos kézzel nyújtsd, ne sodrófával: így marad levegős.',
    ing: [{ k: 'liszt', a: '50 dkg' }, { k: 'krumpli', a: '1 közepes (főtt, áttört)' }, { k: 'eleszto', a: '2,5 dkg friss vagy 1 tasak szárított' }, { k: 'tej', a: '3 dl langyos' },
      { k: 'cukor', a: '1 tk' }, { k: 'olaj', a: 'bő olaj a sütéshez' }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'tejfol', a: '3 dl' }, { k: 'sajt', a: '20 dkg reszelt' }, { k: 'so', a: '2 tk' }],
    steps: [
      'Az élesztőt a cukorral a langyos tej felében felfuttatod.',
      'A lisztet összekevered a sóval és az áttört krumplival, hozzáadod az élesztős tejet és a maradék tejet, és 8–10 percig dagasztod, amíg sima, ragadós-puha tészta. Letakarva 1 órát kelesztsz.',
      'A fokhagymát összezúzod, és 1 dl vízzel és egy csipet sóval elkevered.',
      'Olajos kézzel 6 részre osztod a tésztát, és mindegyiket tányérnyira húzogatod (a közepe vékonyabb, a széle vastagabb).',
      'Bő, 180 fokos olajban oldalanként 1–2 perc alatt aranybarnára sütöd, papírtörlőn lecsöpögteted. Fokhagymás vízzel megkened, tejföllel és reszelt sajttal tálalod.'
    ]
  },
  // ================= Török és görög =================
  {
    id: 'tr_pilic_topkapi', name: 'Piliç Topkapı (rizzsel töltött csirke az oszmán palotakonyhából)', cuisine: 'torok', country: 'TR',
    meal: ['ebed', 'vacsora'], time: 110, servings: 4,
    desc: 'Fahéjas, ribizlis-fenyőmagos pilavval töltött, vajjal sütött csirke, a rizs a csirke levében puhul meg.',
    about: 'A Topkapı palota konyhájának régi receptje, amit a török vendéglősök a 20. században hoztak vissza. Az édeskés fűszerek (fahéj, szegfűbors) és a mazsola-fenyőmag párosa az oszmán udvari ízvilág jellemzője.',
    tip: 'A rizst csak félig főzd meg előre: a csirkében, a hús levében fő készre.',
    ing: [{ k: 'csirkecomb', a: '1 egész csirke (1,5 kg) vagy 4 nagy comb' }, { k: 'rizs', a: '25 dkg' }, { k: 'hagyma', a: '1 fej' }, { k: 'vaj', a: '6 dkg' },
      { k: 'magvak', a: '3 ek fenyőmag' }, { k: 'leveskocka', a: '5 dl csirkealaplé' }, { k: 'zoldfuszer', a: 'kapor és menta' },
      { k: 'fuszerek', a: '2 ek ribizli vagy mazsola, 1 tk fahéj, ½ tk szegfűbors' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A csirkét 1 liter sós vízben 30 percig főzöd, majd kiveszed (a levét megtartod).',
      'A rizst megmosod. 3 dkg vajon megpirítod a fenyőmagot, hozzáadod az apróra vágott hagymát, majd a rizst, és 2 percig pirítod.',
      'Hozzáadod a fűszereket, a ribizlit, és 4 dl csirkelével felöntöd. Fedő alatt 8 percig főzöd (félig kész), majd belekevered a zöldfűszereket.',
      'A csirkét megtöltöd a rizzsel (vagy combok esetén a rizst egy tepsibe teszed, rá a combokat), a maradék rizst köré teszed, 1 dl levet öntesz rá.',
      'A bőrt megkened a maradék vajjal, és 200 fokos sütőben 35–40 percig aranybarnára sütöd. A csirkét a rizzsel együtt tálalod.'
    ]
  },
  {
    id: 'tr_manti', name: 'Mantı (apró török húsos derelye joghurttal és chilis vajjal)', cuisine: 'torok', country: 'TR',
    meal: ['ebed', 'vacsora'], time: 100, servings: 4,
    desc: 'Pici, kézzel hajtogatott húsos batyuk, fokhagymás joghurttal leöntve, a tetején sistergő pirospaprikás-mentás vajjal.',
    about: 'A közép-ázsiai nomádok hozták Anatóliába, és Kayseri városa lett a hazája. Ott tartják: annál ügyesebb a menyasszony, minél több mantı fér egy kanálba. Egy jó kayseri mantıból negyven is.',
    tip: 'Minél kisebbre vágod a tésztanégyzeteket, annál finomabb. Ha nincs időd, nagyobb (3 cm-es) mantı is elfogadható.',
    ing: [{ k: 'liszt', a: '40 dkg' }, { k: 'tojas', a: '1 db' }, { k: 'daralthus', a: '25 dkg (bárány vagy marha)' }, { k: 'hagyma', a: '1 fej' }, { k: 'joghurt', a: '5 dl' },
      { k: 'fokhagyma', a: '3 gerezd' }, { k: 'vaj', a: '6 dkg' }, { k: 'paradicsomszosz', a: '1 ek sűrített', opt: true }, { k: 'chilipaprika', a: '1 tk pul biber' },
      { k: 'fuszerek', a: '1 tk szárított menta, 1 tk szumák' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A lisztet a tojással, egy csipet sóval és kb. 1,8 dl vízzel kemény tésztává gyúrod, és 30 percig pihenteted.',
      'A hagymát lereszeled, kinyomkodod, és összegyúrod a hússal, sóval, borssal.',
      'A tésztát nagyon vékonyra nyújtod, és 2–3 cm-es négyzetekre vágod. Mindegyik közepére egy borsónyi tölteléket teszel, és a négy sarkát a közepén összecsípve batyut formázol.',
      'A mantıkat sós vízben 8–10 percig főzöd (vagy 180 fokos sütőben 15 percig előbb megpirítod, majd alaplével felöntve főzöd).',
      'A joghurtot kikevered a zúzott fokhagymával. A vajat felolvasztod, belekevered a sűrített paradicsomot, a pul bibert és a mentát.',
      'A mantıt tányérra szeded, leöntöd a joghurttal, a tetejére csorgatod a chilis vajat, és szumákkal megszórod.'
    ]
  },
  {
    id: 'tr_gozleme', name: 'Gözleme (sajtos-spenótos török vékony lepény)', cuisine: 'torok', country: 'TR',
    meal: ['reggeli', 'ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Papírvékonyra nyújtott, félbehajtott lepény fetás-spenótos vagy húsos töltelékkel, vajjal kenve, sacon (domború vaslapon) sütve.',
    about: 'Az anatóliai falusi asszonyok kézműves étele: a falvak útszéli kis bódéiban ma is a szemed előtt nyújtják és sütik. Reggel ayrannal, joghurtitallal eszik.',
    tip: 'A tésztát nyújtsd olyan vékonyra, amennyire csak tudod; a töltelék legyen száraz, hogy ne ázzon át.',
    ing: [{ k: 'liszt', a: '40 dkg' }, { k: 'joghurt', a: '1 dl' }, { k: 'eleszto', a: '½ tasak szárított', opt: true }, { k: 'olaj', a: '2 ek' }, { k: 'feta', a: '20 dkg' },
      { k: 'spenot', a: '20 dkg friss' }, { k: 'hagyma', a: '1 kis fej' }, { k: 'vaj', a: '4 dkg' }, { k: 'chilipaprika', a: '1 tk pul biber' }, { k: 'zoldfuszer', a: 'petrezselyem' }, { k: 'so', a: '1 tk' }],
    steps: [
      'A lisztet a joghurttal, az olajjal, a sóval (és az élesztővel) és kb. 1,5 dl langyos vízzel puha tésztává gyúrod, és 30 percig pihenteted.',
      'A spenótot apróra vágod, sóval összenyomkodod, és kinyomod a levét. Összekevered a morzsolt fetával, az apróra vágott hagymával, petrezselyemmel és a pul biberrel.',
      'A tésztát 4 részre osztod, mindegyiket papírvékony, nagy körré nyújtod.',
      'A kör egyik felére tölteléket szórsz, ráhajtod a másik felét, és a szélét lenyomod.',
      'Egy nagy száraz serpenyőben vagy palacsintasütőn oldalanként 2–3 percig sütöd, közben a tetejét olvasztott vajjal kened. Szeletelve, citrommal tálalod.'
    ]
  },
  {
    id: 'tr_kisir', name: 'Kısır (csípős paradicsomos bulgursaláta gránátalmasziruppal)', cuisine: 'torok', country: 'TR',
    meal: ['ebed', 'vacsora'], time: 30, servings: 4,
    desc: 'Finom bulgur paradicsom- és paprikakrémmel, gránátalmasziruppal, rengeteg petrezselyemmel, mentával és újhagymával, salátalevélbe kanalazva.',
    about: 'Délkelet-Törökország, főleg Gaziantep asszonyainak kedvence: a délutáni teázások, a „altın günü” (arany napok) állandó kínálata. A libanoni tabulé rokona, de pikánsabb és több benne a bulgur.',
    tip: 'A bulgurt csak forró vízzel áztasd, ne főzd: így marad kellemesen szemcsés.',
    ing: [{ k: 'kuszkusz', a: '25 dkg finom bulgur' }, { k: 'paradicsomszosz', a: '1 ek sűrített paradicsom + 1 ek paprikakrém' }, { k: 'paradicsom', a: '2 db' },
      { k: 'ujhagyma', a: '1 csokor' }, { k: 'zoldfuszer', a: '1 nagy csokor petrezselyem, ½ csokor menta' }, { k: 'citrom', a: '1 db' }, { k: 'olaj', a: '4 ek olívaolaj' },
      { k: 'fuszerek', a: '2 ek gránátalmaszirup, 1 tk kömény' }, { k: 'chilipaprika', a: '1 tk pul biber' }, { k: 'salata', a: 'római saláta levelei' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A bulgurt egy tálba teszed, felöntöd 3 dl forró vízzel, lefeded, és 15 percig állni hagyod.',
      'Belekevered a sűrített paradicsomot és a paprikakrémet, és kézzel jól összedolgozod, amíg egyenletesen piros lesz.',
      'Hozzáadod az olajat, a citromlevet, a gránátalmaszirupot, a köményt, a pul bibert és sót.',
      'Belekevered a nagyon apróra vágott paradicsomot, újhagymát, petrezselymet és mentát.',
      'Salátalevelekkel, hidegen tálalod: a levelekbe kanalazva eszik.'
    ]
  },
  {
    id: 'tr_tepsi_boregi', name: 'Tepsi böreği (tepsis sajtos-petrezselymes börek)', cuisine: 'torok', country: 'TR',
    meal: ['reggeli', 'ebed', 'vacsora'], time: 60, servings: 8,
    desc: 'Tejes-tojásos-joghurtos keverékkel megkent yufka rétegek fetás-petrezselymes töltelékkel, puhára és ropogós tetejűre sütve.',
    about: 'A török otthonok mindennapi süteménye: reggelire, vendégeknek, uzsonnára. Minden család máshogy csinálja, de a tejes-tojásos „szósz” mindegyikben ott van, ez teszi puhává a rétegeket.',
    tip: 'A sütés után takard le 10 percre egy konyharuhával: így a felső réteg kicsit megpuhul, és szebben szeletelhető.',
    ing: [{ k: 'reteslap', a: '3 nagy yufka vagy 12 réteslap' }, { k: 'feta', a: '30 dkg' }, { k: 'zoldfuszer', a: '1 csokor petrezselyem' }, { k: 'tojas', a: '3 db' },
      { k: 'tej', a: '2 dl' }, { k: 'joghurt', a: '1 dl' }, { k: 'olaj', a: '1 dl' }, { k: 'magvak', a: '1 ek szezám és fekete kömény (çörek otu)' }],
    steps: [
      'A tojásból 2 db-ot felversz a tejjel, a joghurttal és az olajjal.',
      'A fetát összemorzsolod az apróra vágott petrezselyemmel.',
      'Egy tepsit kiolajozol, beleteszel egy (vagy 3 réteslapnyi) lapot, megkened a tejes keverékkel, és a következő lapot hullámosan, gyűrve ráteszed, ezt is megkened.',
      'A rétegek felénél elszórod a tölteléket, majd folytatod a lapokkal. A tetejét a maradék tojással kened, és megszórod a magokkal.',
      'Szeletekre vágod, és 180 fokos sütőben 35–40 perc alatt aranybarnára sütöd. 10 percig konyharuhával letakarva pihenteted.'
    ]
  },
  {
    id: 'tr_kuru_fasulye', name: 'Kuru fasulye (paradicsomos török fehérbab-ragu rizzsel)', cuisine: 'torok', country: 'TR',
    meal: ['ebed', 'vacsora'], time: 120, servings: 6,
    desc: 'Puhára főtt fehérbab sűrű, paprikakrémes-paradicsomos szaftban, kevés marhahússal vagy szudzsukkal, vajas pilavval és savanyúsággal.',
    about: 'Törökország nemzeti étele, a „kuru fasulye pilav” a katonaság, a lokanták és a családi asztal mindennapi párosa. A legenda szerint a legjobbat Erzincanban és Isztambul régi kifőzdéiben főzik.',
    tip: 'A babot előző este áztasd be, és főzés előtt öntsd le az áztatóvizet: így könnyebben emészthető.',
    ing: [{ k: 'bab', a: '40 dkg szárított fehérbab' }, { k: 'marha', a: '25 dkg (kis kockákra) vagy szudzsuk kolbász', opt: true }, { k: 'hagyma', a: '2 fej' },
      { k: 'paradicsomszosz', a: '2 ek paprikakrém + 1 ek sűrített paradicsom' }, { k: 'paradicsom', a: '2 db' }, { k: 'vaj', a: '3 dkg' }, { k: 'olaj', a: '3 ek' },
      { k: 'rizs', a: '30 dkg (pilavnak)' }, { k: 'chilipaprika', a: '1 tk pul biber' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A babot egy éjszakára beáztatod, másnap leöntöd, és friss vízben 40–50 percig félpuhára főzöd. Leszűröd.',
      'Egy lábasban az olajon megpirítod a húst, hozzáadod az apróra vágott hagymát, és puhára párolod.',
      'Belekevered a paprikakrémet, a sűrített paradicsomot és a reszelt paradicsomot, majd a babot, és annyi forró vizet öntesz rá, hogy ellepje.',
      'Fedő alatt kis lángon 45–60 percig főzöd, amíg a bab krémes és a szaft sűrű. Sózod, borsozod, pul biberrel ízesíted.',
      'A rizst a vajon megpirítod, és 1,5-szeres sós vízzel pilavvá főzöd. A babot pilavval, savanyúsággal és nyers hagymával tálalod.'
    ]
  },
  {
    id: 'tr_izmir_kofte', name: 'İzmir köfte (sütőben sült fasírt krumplival, paprikával, paradicsomszószban)', cuisine: 'torok', country: 'TR',
    meal: ['ebed', 'vacsora'], time: 70, servings: 4,
    desc: 'Hosszúkás, köményes fasírtok krumplicikkekkel és zöldpaprikával egy tepsiben, paradicsomos szószban puhára sütve.',
    about: 'Az égei-tengeri İzmir családi étele, a vasárnapi ebéd klasszikusa. A köftéket és a krumplit előbb külön megsütik, majd együtt sülnek tovább a paradicsomszószban.',
    tip: 'A köfte és a krumpli előzetes megsütése (vagy sütőben pirítása) adja a szaftos, de nem szétfőtt állagot.',
    ing: [{ k: 'daralthus', a: '50 dkg marha' }, { k: 'kenyer', a: '2 szelet (beáztatva)' }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'tojas', a: '1 db' },
      { k: 'krumpli', a: '60 dkg' }, { k: 'paprika', a: '4 hegyes zöld' }, { k: 'paradicsom', a: '2 db' }, { k: 'paradicsomszosz', a: '2 ek sűrített' }, { k: 'olaj', a: '5 ek' },
      { k: 'zoldfuszer', a: 'petrezselyem' }, { k: 'fuszerek', a: '1 tk kömény, 1 tk pirospaprika' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A húst összegyúrod a kinyomkodott kenyérrel, a reszelt hagymával, a fokhagymával, a tojással, a petrezselyemmel, a köménnyel, sóval és borssal. Hosszúkás köftéket formázol.',
      'A köftéket 2 ek olajon körben megpirítod. A krumplit cikkekre vágva olajjal megforgatod, és 200 fokos sütőben 15 percig előresütöd.',
      'A sűrített paradicsomot 3 dl forró vízzel, a pirospaprikával, sóval elkevered.',
      'Egy tepsibe felváltva rakod a köftéket, a krumplit, a paprikát és a paradicsomkarikákat, és leöntöd a szósszal.',
      '200 fokon 30–35 percig sütöd, amíg a krumpli puha és a szósz besűrűsödik. Rizzsel és kenyérrel tálalod.'
    ]
  },
  {
    id: 'tr_baklava', name: 'Baklava (diós-pisztáciás szirupos réteges sütemény)', cuisine: 'torok', country: 'TR',
    meal: ['desszert'], time: 90, servings: 20,
    desc: 'Vajjal kent, papírvékony tésztarétegek darált pisztáciával vagy dióval, aranybarnára sütve, és citromos cukorsziruppal átitatva.',
    about: 'Az oszmán szultánok konyhájának desszertje; a ramadán idején a palota a janicsároknak tálcaszámra küldött belőle. Gaziantep pisztáciás baklavája ma eredetvédett termék.',
    tip: 'A forró baklavára hideg szirupot (vagy a kihűlt baklavára forró szirupot) önts: így szívja be, de ropogós marad.',
    ing: [{ k: 'reteslap', a: '2 csomag (kb. 20 lap)' }, { k: 'vaj', a: '25 dkg (tisztítva)' }, { k: 'magvak', a: '30 dkg dió vagy pisztácia' }, { k: 'cukor', a: '40 dkg' },
      { k: 'citrom', a: '½ db' }, { k: 'fuszerek', a: '½ tk fahéj (a dióhoz)', opt: true }],
    steps: [
      'A szirupot előre elkészíted: a cukrot 3 dl vízzel 10 percig főzöd, a végén hozzáadod a citrom levét, és teljesen kihűtöd.',
      'A diót (pisztáciát) durvára darálod, és összekevered a fahéjjal és 2 ek cukorral.',
      'Egy tepsibe egyenként 10 lapot teszel, mindegyiket megkenve olvasztott vajjal. Rászórod a diót, majd a maradék lapokat is kenegetve ráteszed.',
      'Éles késsel (a tészta aljáig) rombuszokra vagy négyzetekre vágod, és a tetejét bőven megkened a maradék vajjal.',
      '170 fokos sütőben 45–50 perc alatt aranybarnára sütöd.',
      'A forró baklavára egyenletesen ráöntöd a hideg szirupot, és legalább 4 órát (vagy egy éjszakát) állni hagyod, hogy beszívja.'
    ]
  },
  {
    id: 'tr_kunefe', name: 'Künefe (forró sajtos kadayıf szirupban, pisztáciával)', cuisine: 'torok', country: 'TR',
    meal: ['desszert'], time: 40, servings: 4,
    desc: 'Vajjal átitatott, cérnavékony kadayıf tésztaszálak között olvadó, sós sajt, ropogósra sütve, cukorsziruppal leöntve, pisztáciával.',
    about: 'Hatay (Antakya) tartomány specialitása, a Közel-Kelet kunafa-hagyományának török ága. A helyi, sózatlan sajt húzódik, a tészta ropog, a szirup pedig az egészet összefogja: forrón kell enni.',
    tip: 'A kadayıf tésztát török boltban kapod, fagyasztva. Sajtnak sótlanított mozzarella és egy kevés túró keveréke a legjobb.',
    ing: [{ k: 'reteslap', a: '25 dkg kadayıf (cérnatészta)' }, { k: 'vaj', a: '10 dkg' }, { k: 'sajt', a: '20 dkg mozzarella (sótlan) + 5 dkg túró' }, { k: 'cukor', a: '20 dkg' },
      { k: 'citrom', a: '½ db' }, { k: 'magvak', a: '3 ek darált pisztácia' }],
    steps: [
      'A szirupot előre elkészíted: a cukrot 2 dl vízzel 8 percig főzöd, citromlevet adsz hozzá, és kihűtöd.',
      'A kadayıf szálait kézzel szétszeded, rövidebbre tépkeded, és összedolgozod az olvasztott vajjal.',
      'Egy kis, kerek serpenyő vagy tepsi aljára nyomkodod a tészta felét, rá teszed a reszelt sajtot és a túrót, és befeded a maradék tésztával, lenyomkodva.',
      'Tűzhelyen közepes lángon 6–8 percig sütöd, amíg az alja aranybarna, majd egy tányér segítségével megfordítod, és a másik oldalát is megsütöd (vagy 200 fokos sütőben 20 percig sütöd).',
      'Forrón leöntöd a hideg sziruppal, megszórod pisztáciával, és azonnal tálalod.'
    ]
  },
  {
    id: 'gr_saganaki', name: 'Szaganaki (görög serpenyőben sütött sajt citrommal)', cuisine: 'gorog', country: 'GR',
    meal: ['ebed', 'vacsora'], time: 15, servings: 4,
    desc: 'Lisztbe forgatott vastag sajtszelet, forró olívaolajban kívül aranybarnára, belül olvadósra sütve, citrommal.',
    about: 'A neve a kis kétfülű serpenyőből (sagani) jön, amiben készül. A görög tavernák egyik legnépszerűbb mezéje; az amerikai görög éttermekben az asztalnál, „Opa!” kiáltással konyakkal flambírozzák.',
    tip: 'Kemény, nem túl olvadós sajtot válassz (kefalograviera, halloumi, kasseri), és a serpenyő legyen nagyon forró.',
    ing: [{ k: 'sajt', a: '30 dkg kefalograviera, kasseri vagy halloumi, 1,5 cm vastagon' }, { k: 'liszt', a: '3 ek' }, { k: 'olaj', a: '4 ek olívaolaj' }, { k: 'citrom', a: '1 db' },
      { k: 'fuszerek', a: 'szárított oregánó' }, { k: 'bors', a: 'ízlés szerint' }, { k: 'kenyer', a: 'tálaláshoz' }],
    steps: [
      'A sajtszeleteket hideg vízbe mártod, majd lisztbe forgatod, a felesleget lerázod.',
      'Egy kis serpenyőben az olajat nagyon forróra hevíted.',
      'A sajtot beleteszed, és oldalanként 1–2 percig sütöd, amíg aranybarna kérget kap.',
      'Tányérra teszed, és azonnal bőven rácsavarod a citrom levét.',
      'Oregánóval és borssal megszórva, friss kenyérrel, forrón tálalod.'
    ]
  },
  {
    id: 'gr_bougatsa', name: 'Bougatsa (thesszaloniki krémes leveles pite)', cuisine: 'gorog', country: 'GR',
    meal: ['reggeli', 'desszert'], time: 70, servings: 8,
    desc: 'Ropogós, vajas filolapok között vaníliás grízkrém, a tetején porcukorral és fahéjjal. Melegen, reggelire.',
    about: 'Thesszaloniki reggelije, amit a kis-ázsiai görög menekültek hoztak magukkal 1922 után. A bougatsa-sütők hajnalban nyitnak, és a pult mögött a mester késsel aprítja a pitét falatnyi darabokra.',
    tip: 'A krémet langyosan töltsd a lapok közé; ha forró, a filo elázik, ha hideg, összeugrik.',
    ing: [{ k: 'reteslap', a: '1 csomag (10–12 lap)' }, { k: 'vaj', a: '15 dkg' }, { k: 'tej', a: '1 l' }, { k: 'griz', a: '15 dkg' }, { k: 'cukor', a: '15 dkg + porcukor' },
      { k: 'tojas', a: '3 db' }, { k: 'fuszerek', a: '1 rúd vanília vagy 2 tk vaníliás cukor, fahéj a tetejére' }, { k: 'citrom', a: '1 db héja' }],
    steps: [
      'A tejet a cukorral, a vaníliával és a citromhéjjal felforralod, majd folyamatos keverés mellett beleszórod a darát, és 5 percig sűrűre főzöd.',
      'Levéve kicsit hűlni hagyod, majd belekevered a felvert tojásokat és 3 dkg vajat. Langyosra hűtöd.',
      'Egy tepsibe 5–6 lapot teszel, mindegyiket olvasztott vajjal megkenve, és a széleiket lelógatva.',
      'Rásimítod a krémet, ráhajtod a lelógó széleket, és befeded a maradék vajjal kent lapokkal.',
      '180 fokos sütőben 35–40 perc alatt aranybarnára sütöd. Langyosan, porcukorral és fahéjjal megszórva, kockára vágva tálalod.'
    ]
  },
  {
    id: 'gr_dakos', name: 'Dakosz (krétai árpakétszersült paradicsommal és fetával)', cuisine: 'gorog', country: 'GR',
    meal: ['reggeli', 'ebed', 'vacsora'], time: 15, servings: 4,
    desc: 'Ropogós árpakenyér (paximadi) olívaolajjal, reszelt paradicsommal, morzsolt friss sajttal, oregánóval és kapribogyóval.',
    about: 'Kréta szigetének egyszerű előétele vagy könnyű ebédje. A kemény, kétszer sült árpakenyér hónapokig eláll, a pásztorok ezt vitték magukkal a hegyekbe, és a paradicsom leve puhítja meg.',
    tip: 'Paximadi helyett jó a rozsos vagy teljes kiőrlésű kétszersült, illetve egy szikkadt kenyér, sütőben ropogósra szárítva.',
    ing: [{ k: 'kenyer', a: '4 nagy árpakétszersült (paximadi) vagy kétszersült' }, { k: 'paradicsom', a: '3 nagyon érett' }, { k: 'feta', a: '15 dkg (vagy mizithra, ricotta)' },
      { k: 'olaj', a: '6 ek extra szűz olívaolaj' }, { k: 'olivabogyo', a: '8 szem kalamata' }, { k: 'fuszerek', a: '1 tk szárított oregánó, 1 ek kapribogyó' }, { k: 'so', a: 'csipet' }],
    steps: [
      'A kétszersültet gyorsan hideg vízbe mártod (vagy meglocsolod), hogy kicsit megpuhuljon.',
      'Bőven meglocsolod olívaolajjal.',
      'A paradicsomot lereszeled (a héja a kezedben marad), sózod, és a kétszersültre kanalazod a levével együtt.',
      'A tetejére morzsolod a sajtot, rászórod az olívabogyót és a kapribogyót.',
      'Meglocsolod a maradék olajjal, megszórod oregánóval, és 5 percig állni hagyod, mielőtt tálalod.'
    ]
  },
  {
    id: 'gr_kleftiko', name: 'Kleftiko (sütőpapírban lassan sült citromos bárány)', cuisine: 'gorog', country: 'GR',
    meal: ['ebed', 'vacsora'], time: 240, servings: 6,
    desc: 'Fokhagymás, citromos, oregánós báránycomb krumplival, paradicsommal és fetával, sütőpapírba zárva órákig sütve, amíg leomlik a csontról.',
    about: 'A neve a klephtekre, a török uralom alatt a hegyekbe menekült görög szabadcsapatokra utal, akik az elcsent bárányt földbe ásott gödörben, lezárva sütötték, hogy a füst ne árulja el őket.',
    tip: 'A papírcsomagot zárd le nagyon szorosan, hogy a gőz bent maradjon; az utolsó félórában nyisd ki, hogy a teteje megpiruljon.',
    ing: [{ k: 'barany', a: '1,8 kg comb vagy lapocka, nagy darabokban' }, { k: 'krumpli', a: '1 kg' }, { k: 'hagyma', a: '2 fej' }, { k: 'fokhagyma', a: '1 fej' },
      { k: 'paprika', a: '2 db' }, { k: 'paradicsom', a: '3 db' }, { k: 'feta', a: '15 dkg' }, { k: 'citrom', a: '2 db' }, { k: 'olaj', a: '1 dl olívaolaj' },
      { k: 'bor', a: '1 dl fehérbor' }, { k: 'fuszerek', a: '2 ek szárított oregánó, 2 ág rozmaring, 2 babérlevél' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A húst a citromok levével, az olajjal, a zúzott fokhagymával, az oregánóval, sóval és borssal bedörzsölöd, és legalább 2 órára (vagy egy éjszakára) pácolod.',
      'A krumplit nagy cikkekre, a hagymát, a paprikát és a paradicsomot cikkekre vágod.',
      'Egy nagy tepsibe két réteg sütőpapírt teszel keresztben, rá a zöldségeket, a húst, a pácot, a rozmaringot és a babérlevelet, és ráöntöd a bort.',
      'A papírt a tetején szorosan összehajtod (köré alufóliát is tehetsz), és 160 fokon 3 órán át sütöd.',
      'Kinyitod, rámorzsolod a fetát, és 200 fokon 20–30 percig sütöd, amíg a teteje megpirul. A szaftjával együtt tálalod.'
    ]
  },
  // ================= Lengyel, portugál, francia, spanyol =================
  {
    id: 'pl_zurek', name: 'Żurek (lengyel savanyú rozsleves kolbásszal és tojással)', cuisine: 'lengyel', country: 'PL', acat: 'leves',
    meal: ['ebed', 'vacsora'], time: 60, servings: 4,
    desc: 'Erjesztett rozsliszt-kovásszal savanyított, majorannás, krémes leves fehér kolbásszal, krumplival és főtt tojással.',
    about: 'Lengyelország húsvéti levese, amit sokszor kenyérből kivájt „tálban” szolgálnak fel. A savanykás alapot (zakwas) régen otthon erjesztették rozslisztből; ma üvegben kapható.',
    tip: 'Ha nem kapsz zakwast, 2 ek tejföl, 1 ek torma és egy kis ecet keveréke a rozsliszttel jó közelítés.',
    ing: [{ k: 'kolbasz', a: '30 dkg fehér kolbász (biała kiełbasa) vagy füstölt' }, { k: 'szalonna', a: '10 dkg füstölt' }, { k: 'krumpli', a: '40 dkg' }, { k: 'hagyma', a: '1 fej' },
      { k: 'fokhagyma', a: '3 gerezd' }, { k: 'tojas', a: '4 db' }, { k: 'liszt', a: '5 dl żurek-kovász (zakwas) vagy 3 ek rozsliszt' }, { k: 'tejfol', a: '1 dl' },
      { k: 'mustar', a: '1 ek torma', opt: true }, { k: 'leveskocka', a: '1 l alaplé' }, { k: 'fuszerek', a: '1 ek majoránna, 2 babérlevél, 4 szem szegfűbors' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A kolbászt az alaplében a babérlevéllel és a szegfűborssal 15 percig főzöd, majd kiveszed és felkarikázod.',
      'A szalonnát kockára vágod, kisüted, és a zsírján megpárolod az apróra vágott hagymát.',
      'A levesbe teszed a hagymát, a szalonnát és a kockára vágott krumplit, és 15 percig főzöd.',
      'Hozzáöntöd a kovászt (vagy a vízzel csomómentesre kevert rozslisztet), beleteszed a zúzott fokhagymát és a majoránnát, és 5 percig forralod.',
      'A tejfölt kevés levessel elkevered, belekevered, visszateszed a kolbászt. Sózod, borsozod, tormával ízesíted.',
      'Félbevágott főtt tojással a tányérban, rozskenyérrel tálalod.'
    ]
  },
  {
    id: 'pl_nalesniki', name: 'Naleśniki z serem (lengyel túrós palacsinta)', cuisine: 'lengyel', country: 'PL',
    meal: ['reggeli', 'desszert'], time: 40, servings: 4,
    desc: 'Vékony palacsinta vaníliás-citromos édes túróval megtöltve, borítékba hajtva és vajban ropogósra sütve, tejföllel.',
    about: 'Lengyel otthonok vasárnapi uzsonnája és a tejbárok (bar mleczny) klasszikusa. A különlegessége, hogy a megtöltött, összehajtott palacsintát még egyszer kisütik vajban.',
    tip: 'A túrót törd át szitán, vagy villával nyomkodd simára: így krémes lesz a töltelék.',
    ing: [{ k: 'liszt', a: '20 dkg' }, { k: 'tej', a: '3 dl' }, { k: 'tojas', a: '3 db' }, { k: 'turo', a: '50 dkg' }, { k: 'cukor', a: '6 dkg' },
      { k: 'vaj', a: '4 dkg' }, { k: 'citrom', a: '1 db héja' }, { k: 'tejfol', a: 'tálaláshoz' }, { k: 'fuszerek', a: '1 csomag vaníliás cukor, mazsola' }, { k: 'olaj', a: 'sütéshez' }, { k: 'so', a: 'csipet' }],
    steps: [
      'A lisztet a tejjel, 2 tojással, 1,5 dl szódával vagy vízzel és egy csipet sóval csomómentes, híg tésztává kevered, és 15 percig pihenteted.',
      'Forró, kiolajozott serpenyőben vékony palacsintákat sütsz.',
      'A túrót összekevered a cukorral, a vaníliás cukorral, 1 tojással, a citromhéjjal és a mazsolával.',
      'Minden palacsinta közepére 2 ek tölteléket teszel, és borítékszerűen összehajtod.',
      'A borítékokat vajon oldalanként 1–2 percig aranybarnára sütöd. Tejföllel vagy porcukorral, melegen tálalod.'
    ]
  },
  {
    id: 'pl_sernik', name: 'Sernik (lengyel túrótorta)', cuisine: 'lengyel', country: 'PL',
    meal: ['desszert'], time: 100, servings: 12,
    desc: 'Krémes, magas, vaníliás túrótorta vékony omlós alappal, lassan sütve és a sütőben hűtve, hogy ne repedjen meg.',
    about: 'Lengyelország legkedveltebb süteménye, minden családi ünnep elmaradhatatlan darabja. A krakkói változat tetején rácsos tésztacsíkok, a varsói sima tetejű, gyakran mazsolával.',
    tip: 'A sütés végén hagyd résnyire nyitott ajtóval a sütőben kihűlni: így nem esik össze és nem reped meg.',
    ing: [{ k: 'turo', a: '1 kg (zsíros, kétszer átdarálva)' }, { k: 'tojas', a: '6 db' }, { k: 'cukor', a: '25 dkg' }, { k: 'vaj', a: '15 dkg' }, { k: 'tejfol', a: '2 dl' },
      { k: 'liszt', a: '3 ek pudingpor vagy keményítő + 20 dkg az alaphoz' }, { k: 'citrom', a: '1 db héja' }, { k: 'fuszerek', a: '2 csomag vaníliás cukor' }],
    steps: [
      'Az alaphoz 20 dkg lisztet 8 dkg vajjal, 5 dkg cukorral és 1 tojássárgájával omlós tésztává gyúrsz, és egy 24 cm-es csatos forma aljába nyomkodod. 180 fokon 12 percig előresütöd.',
      'A túrót simára kevered a megpuhult vajjal és a maradék cukorral, a vaníliás cukorral és a citromhéjjal.',
      'Egyenként beledolgozod a tojássárgákat, majd a tejfölt és a pudingport.',
      'A tojásfehérjéket kemény habbá vered, és óvatosan beleforgatod a túrós masszába.',
      'Az alapra simítod, és 160 fokon 60–70 percig sütöd. A sütőben, résnyire nyitott ajtóval hagyod kihűlni, majd egy éjszakára hűtőbe teszed.'
    ]
  },
  {
    id: 'pl_zapiekanka', name: 'Zapiekanka (lengyel gombás-sajtos melegszendvics)', cuisine: 'lengyel', country: 'PL',
    meal: ['ebed', 'vacsora'], time: 25, servings: 4,
    desc: 'Hosszában félbevágott bagett, rajta vajon pirított gomba és olvadt sajt, a tetején ketchup és metélőhagyma.',
    about: 'A szocialista Lengyelország utcai étele a hetvenes évekből, amikor a hamburger még elérhetetlen volt. Krakkó régi zsidónegyedének (Kazimierz) piaccsarnokában ma is hosszú sorok állnak érte éjszaka.',
    tip: 'A gombát pirítsd addig, amíg a leve teljesen elfő: így nem ázik el a kenyér.',
    ing: [{ k: 'kenyer', a: '2 bagett' }, { k: 'gomba', a: '40 dkg csiperke' }, { k: 'hagyma', a: '1 fej' }, { k: 'vaj', a: '4 dkg' }, { k: 'sajt', a: '20 dkg reszelt' },
      { k: 'paradicsomszosz', a: 'ketchup a tetejére' }, { k: 'zoldfuszer', a: 'metélőhagyma' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A gombát és a hagymát apróra vágod, és a vajon közepes lángon 10 percig pirítod, amíg a leve elfő. Sózod, borsozod.',
      'A bagetteket félbevágod, majd hosszában is kettévágod.',
      'A kenyerekre halmozod a gombát, és bőven megszórod sajttal.',
      '220 fokos sütőben 8–10 percig sütöd, amíg a sajt megolvad és a kenyér széle ropogós.',
      'Ketchuppal csíkozva, metélőhagymával megszórva, forrón tálalod.'
    ]
  },
  {
    id: 'pt_espetada', name: 'Espetada (madeirai babérnyársas marha fokhagymás vajjal)', cuisine: 'portugal', country: 'PT',
    meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Nagy kockás, sós-fokhagymás marhahús babérágra (vagy nyársra) fűzve, parázson sütve, fokhagymás vajjal és kukoricás bolo do caco kenyérrel.',
    about: 'Madeira szigetének ünnepi étele: a falusi búcsúkon a húst babérágra húzták és a tűz fölé lógatták. Ma az éttermekben egy kampóról lógó nyársról szolgálják fel, az asztal fölött.',
    tip: 'A babérlevelet tűzd a húsdarabok közé: a sütés közben átadja az illatát.',
    ing: [{ k: 'marha', a: '80 dkg hátszín vagy felsál, 4 cm-es kockákra' }, { k: 'fokhagyma', a: '6 gerezd' }, { k: 'vaj', a: '6 dkg' }, { k: 'olaj', a: '2 ek' },
      { k: 'kenyer', a: 'tálaláshoz' }, { k: 'fuszerek', a: '12 babérlevél, durva tengeri só' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A húskockákat összekevered 4 gerezd zúzott fokhagymával, durva sóval, borssal, olajjal és 6 összetört babérlevéllel, és 1 órát pácolod.',
      'Nyársakra fűzöd, minden 2 húsdarab közé egy babérlevelet téve.',
      'Forró grillen vagy grillserpenyőben, forgatva 8–10 percig sütöd, közepesre.',
      'Közben a vajat felolvasztod a maradék zúzott fokhagymával.',
      'A nyársakat leöntöd a fokhagymás vajjal, és pirított, fokhagymás vajjal kent kenyérrel tálalod.'
    ]
  },
  {
    id: 'pt_ameijoas', name: 'Amêijoas à Bulhão Pato (fokhagymás-koriánderes kagyló)', cuisine: 'portugal', country: 'PT',
    meal: ['ebed', 'vacsora'], time: 25, servings: 4,
    desc: 'Vénuszkagyló olívaolajon, rengeteg fokhagymával, fehérborral és friss koriánderrel, citrommal. A levét kenyérrel törlik ki.',
    about: 'Lisszabon kedvenc petisco-ja, amit egy 19. századi költőről, Raimundo Bulhão Patóról neveztek el. A koriánder a portugál konyhában ritka Európában: ez a gyarmati múlt öröksége.',
    tip: 'A kagylót főzés előtt 1 órán át áztasd sós vízben, hogy kiadja a homokot. A nyitva maradtakat dobd ki.',
    ing: [{ k: 'tenger', a: '1 kg vénuszkagyló' }, { k: 'fokhagyma', a: '6 gerezd' }, { k: 'olaj', a: '6 ek olívaolaj' }, { k: 'bor', a: '1 dl fehérbor' },
      { k: 'zoldfuszer', a: '1 nagy csokor koriánder' }, { k: 'citrom', a: '1 db' }, { k: 'kenyer', a: 'tálaláshoz' }, { k: 'so', a: 'ha kell' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A kagylót sós vízben áztatod, majd hideg vízben alaposan átmosod.',
      'Egy széles lábasban az olívaolajon közepes lángon megfuttatod a felszeletelt fokhagymát, de nem pirítod barnára.',
      'Beleteszed a kagylót, ráöntöd a bort, lefeded, és 3–5 percig főzöd, amíg kinyílnak.',
      'Rászórod az apróra vágott koriándert, borsozod, megrázod a lábast, és ráfacsarod a citromot.',
      'Azonnal tálalod, kenyérrel a lé kitörléséhez.'
    ]
  },
  {
    id: 'fr_aligot', name: 'Aligot (sajtos-fokhagymás nyúlós krumplipüré)', cuisine: 'francia', country: 'FR',
    meal: ['ebed', 'vacsora'], time: 45, servings: 4,
    desc: 'Vajas, tejszínes krumplipüré, amibe annyi friss sajtot kevernek, hogy méteres, selymes szálakban húzódik. Kolbász mellé.',
    about: 'Az Aubrac-fennsík zarándokszállásainak étele: a szerzetesek kenyérből és sajtból főzték az átutazóknak, a krumpli csak később került bele. Ma az Aveyron megye büszkesége, és a felszolgáló látványosan, magasra húzva teszi a tányérra.',
    tip: 'Fiatal, rugalmas sajt kell (tomme fraîche, ennek híján mozzarella és gruyère fele-fele), és keverd erősen, egy irányba.',
    ing: [{ k: 'krumpli', a: '1 kg lisztes' }, { k: 'sajt', a: '40 dkg (mozzarella és gruyère/cantal)' }, { k: 'vaj', a: '6 dkg' }, { k: 'tejszin', a: '2 dl' },
      { k: 'fokhagyma', a: '2 gerezd' }, { k: 'kolbasz', a: '4 db grillkolbász (tálaláshoz)', opt: true }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A krumplit meghámozod, és a fokhagymával együtt sós vízben puhára főzöd. Leszűröd.',
      'Áttöröd krumplinyomón, visszateszed a lábasba kis lángra, és belekevered a vajat és a forró tejszínt.',
      'A sajtot apróra vágod vagy lereszeled, és kis adagokban, folyamatos, erős keveréssel (fakanállal, egy irányba) beledolgozod.',
      'Addig kevered, amíg sima, fényes és rugalmas lesz, és a kanálról hosszú szálakban húzódik (5–8 perc).',
      'Azonnal tálalod, sült kolbásszal.'
    ]
  },
  {
    id: 'fr_steak_poivre', name: 'Steak au poivre (borsos bélszín konyakos-tejszínes mártással)', cuisine: 'francia', country: 'FR',
    meal: ['ebed', 'vacsora'], time: 30, servings: 2,
    desc: 'Durvára tört fekete borsba nyomkodott steak, serpenyőben sütve, a pecsenyelével, konyakkal és tejszínnel készült mártással.',
    about: 'A francia bisztrók klasszikusa, amit a 20. század elején Párizs és Normandia vendéglői tettek ismertté. Hasábburgonyával steak frites lesz belőle.',
    tip: 'A borsot mozsárban vagy serpenyő aljával törd durvára: a darált bors túl csípős és kesernyés lenne.',
    ing: [{ k: 'marha', a: '2 szelet bélszín vagy hátszín (kb. 4 cm vastag)' }, { k: 'bors', a: '2 ek fekete bors, durvára törve' }, { k: 'vaj', a: '3 dkg' }, { k: 'olaj', a: '1 ek' },
      { k: 'hagyma', a: '1 kis fej (salotta)' }, { k: 'bor', a: '4 ek konyak vagy brandy' }, { k: 'tejszin', a: '1,5 dl' }, { k: 'mustar', a: '1 tk dijoni', opt: true }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A húst 30 perccel előbb kiveszed a hűtőből, sózod, majd mindkét oldalát a tört borsba nyomkodod.',
      'Egy nehéz serpenyőben az olajat és a felét a vajnak nagyon forróra hevíted, és a steaket oldalanként 3–4 percig sütöd (közepesen átsült). Alufólia alatt pihenteted.',
      'A serpenyőbe teszed a maradék vajat és a finomra vágott salottát, és 1 percig párolod.',
      'Ráöntöd a konyakot (óvatosan, lánggal is meggyújthatod), és felkapargatod a pecsenyelét.',
      'Hozzáadod a tejszínt és a mustárt, és 2–3 percig sűrűre forralod. A húsra öntöd, hasábburgonyával tálalod.'
    ]
  },
  {
    id: 'fr_flammkuchen', name: 'Flammkuchen (elzászi lepény tejföllel, szalonnával, hagymával)', cuisine: 'francia', country: 'FR',
    meal: ['ebed', 'vacsora'], time: 35, servings: 4,
    desc: 'Papírvékony, élesztő nélküli tészta, crème fraîche-sel kenve, vékony hagymakarikákkal és szalonnacsíkokkal, nagyon forró sütőben ropogósra sütve.',
    about: 'Elzász és a német határvidék paraszti étele (tarte flambée): kenyérsütéskor a kemence hőfokát egy vékony tésztadarabbal próbálták ki. A lángok érintették, innen a neve.',
    tip: 'A sütőt a lehető legmagasabb fokra állítsd, és a tepsit is előre melegítsd fel benne.',
    ing: [{ k: 'liszt', a: '25 dkg' }, { k: 'olaj', a: '2 ek' }, { k: 'tejfol', a: '2,5 dl (vagy crème fraîche)' }, { k: 'szalonna', a: '15 dkg' }, { k: 'hagyma', a: '2 fej' },
      { k: 'fuszerek', a: 'szerecsendió' }, { k: 'so', a: '½ tk' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A lisztet az olajjal, a sóval és kb. 1,3 dl vízzel sima tésztává gyúrod, és 20 percig pihenteted.',
      'A sütőt egy tepsivel együtt a legmagasabb fokozatra (250–275 fok) előmelegíted.',
      'A tejfölt sóval, borssal és egy csipet szerecsendióval elkevered. A hagymát papírvékony karikákra, a szalonnát csíkokra vágod.',
      'A tésztát két részre osztod, és sütőpapíron nagyon vékonyra nyújtod. Megkened a tejföllel, rászórod a hagymát és a szalonnát.',
      'A sütőpapírral együtt a forró tepsire húzod, és 8–10 percig sütöd, amíg a széle megpirul. Szeletelve, azonnal tálalod.'
    ]
  },
  {
    id: 'fr_vichyssoise', name: 'Vichyssoise (hideg póréhagymás krumplikrémleves)', cuisine: 'francia', country: 'FR', acat: 'leves',
    meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Selymes, tejszínes póréhagyma–krumpli krémleves, hidegen tálalva, metélőhagymával.',
    about: 'Bár francia ételként ismert, egy francia szakács, Louis Diat találta fel a New York-i Ritz-Carlton hotelben 1917-ben, a gyerekkori, vichy-környéki anyai levest hűtve tálalva a nyári hőségben.',
    tip: 'Csak a póréhagyma fehér és halványzöld részét használd: így marad szép krémszínű a leves.',
    ing: [{ k: 'hagyma', a: '3 szál póréhagyma (fehér rész) + 1 fej vöröshagyma' }, { k: 'krumpli', a: '40 dkg' }, { k: 'vaj', a: '4 dkg' }, { k: 'leveskocka', a: '1 l csirkealaplé' },
      { k: 'tejszin', a: '2 dl' }, { k: 'zoldfuszer', a: 'metélőhagyma' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'fehér bors' }],
    steps: [
      'A póréhagymát és a vöröshagymát felszeleteled, és a vajon fedő alatt, kis lángon 10 percig puhára párolod, barnulás nélkül.',
      'Hozzáadod a kockára vágott krumplit és az alaplét, és 20 percig főzöd.',
      'Botmixerrel teljesen simára pürésíted (ha kell, szitán is átpasszírozod).',
      'Belekevered a tejszínt, sózod, fehér borssal ízesíted.',
      'Legalább 3 órára hűtőbe teszed. Jól behűtve, metélőhagymával megszórva tálalod (télen melegen is finom).'
    ]
  },
  {
    id: 'fr_creme_brulee', name: 'Crème brûlée (vaníliás krém karamellkéreggel)', cuisine: 'francia', country: 'FR',
    meal: ['desszert'], time: 60, servings: 6,
    desc: 'Selymes, vaníliás tejszínes tojáskrém, a tetején üvegszerűen ropogós, égetett cukorréteggel, amit kanállal kell feltörni.',
    about: 'Angol, spanyol (crema catalana) és francia konyha egyaránt magáénak vallja; a francia név a 17. század végén tűnt fel egy versailles-i szakácskönyvben.',
    tip: 'A krémet alacsony hőfokon, vízfürdőben süsd: akkor jó, ha a közepe még enyhén remeg.',
    ing: [{ k: 'tejszin', a: '5 dl' }, { k: 'tojas', a: '5 tojássárgája' }, { k: 'cukor', a: '8 dkg + 6 ek a tetejére' }, { k: 'fuszerek', a: '1 rúd vanília vagy 2 tk vaníliakivonat' }],
    steps: [
      'A tejszínt a kikapart vaníliával felforrósítod (nem forralod), majd 10 percig állni hagyod.',
      'A tojássárgákat a cukorral habosra kevered, majd vékony sugárban, folyamatosan keverve hozzáöntöd a meleg tejszínt.',
      'Szitán átszűröd, és 6 kis tűzálló tálkába osztod.',
      'A tálkákat egy tepsibe teszed, és annyi forró vizet öntesz köréjük, hogy félig érjen. 150 fokon 30–35 percig sütöd, amíg a széle megszilárdul, de a közepe még remeg.',
      'Kihűtöd, majd legalább 4 órára hűtőbe teszed.',
      'Tálalás előtt mindegyik tetejére vékony réteg cukrot szórsz, és konyhai gázégővel (vagy a sütő grilljének legfelső fokán) karamellizálod. 2 percig keményedni hagyod.'
    ]
  },
  {
    id: 'fr_mousse', name: 'Mousse au chocolat (francia csokoládéhab)', cuisine: 'francia', country: 'FR',
    meal: ['desszert'], time: 25, servings: 6,
    desc: 'Légies, mégis intenzív étcsokoládéhab, mindössze csokoládéból, tojásból, kevés vajból és cukorból.',
    about: 'A francia családi asztal egyszerű desszertje, amit állítólag Toulouse-Lautrec festő is szívesen készített barátainak. Az igazi változatban nincs tejszín: a levegőt a felvert tojásfehérje adja.',
    tip: 'A csokoládé legyen langyos (kb. 40 fok), amikor a habbal összeforgatod, különben megdermed vagy a hab összeesik.',
    ing: [{ k: 'kakao', a: '20 dkg étcsokoládé (60–70%)' }, { k: 'tojas', a: '6 db' }, { k: 'vaj', a: '3 dkg' }, { k: 'cukor', a: '4 dkg' }, { k: 'so', a: 'csipet' }],
    steps: [
      'A csokoládét a vajjal gőz fölött felolvasztod, majd langyosra hűtöd.',
      'A tojásokat szétválasztod. A sárgákat egyenként belekevered a csokoládéba.',
      'A fehérjéket egy csipet sóval habbá vered, majd a cukrot hozzáadva kemény, fényes habbá.',
      'A hab egyharmadát erősebben belekevered a csokoládéba, hogy lazítsa, majd a többit óvatosan, alulról felfelé forgatva.',
      'Poharakba vagy tálba töltöd, és legalább 4 órára hűtőbe teszed.'
    ]
  },
  {
    id: 'fr_tarte_tatin', name: 'Tarte Tatin (fordított karamellás almatorta)', cuisine: 'francia', country: 'FR',
    meal: ['desszert'], time: 80, servings: 8,
    desc: 'Vajas karamellben puhára sült, félbevágott almák vajastésztával letakarva, sütés után megfordítva, hogy az almák kerüljenek felülre.',
    about: 'A legenda szerint a Tatin nővérek szállodájában, a Loire-völgyi Lamotte-Beuvronban született a 19. század végén, egy elrontott almatortából: a tészta a sütő aljára került, ők pedig a tetejére tették.',
    tip: 'Olyan almát válassz, ami nem esik szét (pl. Golden, Jonagold), és tömörítsd szorosan a formába, mert sütés közben összeesik.',
    ing: [{ k: 'alma', a: '1,2 kg (kb. 7 db)' }, { k: 'cukor', a: '15 dkg' }, { k: 'vaj', a: '8 dkg' }, { k: 'leveles', a: '1 csomag leveles tészta' }, { k: 'citrom', a: '½ db' },
      { k: 'tejszin', a: 'tejföl vagy vaníliafagylalt tálaláshoz', opt: true }],
    steps: [
      'Az almákat meghámozod, négybe vágod, kimagozod, és meglocsolod citromlével.',
      'Egy 24 cm-es, sütőben is használható serpenyőben a cukrot karamellizálod, majd levéve belekevered a vajat.',
      'Az almákat szorosan, élükre állítva körbe rakod a karamellben. Közepes lángon 15 percig főzöd, amíg a karamell sűrű és az alma alja megpuhul.',
      'A leveles tésztát a serpenyőnél kicsit nagyobb körre vágod, ráteszed, a szélét az almák mellé betűröd, és a tetejét megszurkálod.',
      '200 fokos sütőben 25–30 percig sütöd, amíg a tészta aranybarna.',
      '5 percig hűlni hagyod, majd egy nagy tányérra egy mozdulattal kiborítod. Langyosan, tejföllel vagy fagylalttal tálalod.'
    ]
  },
  {
    id: 'es_huevos_rotos', name: 'Huevos rotos (tört tojás hasábburgonyán sonkával)', cuisine: 'spanyol', country: 'ES',
    meal: ['reggeli', 'ebed', 'vacsora'], time: 35, servings: 2,
    desc: 'Olívaolajban sült, puha krumpli, rajta sonka vagy chorizo és két tükörtojás, amit tálaláskor összetörnek, hogy a sárgája a krumplira folyjon.',
    about: 'A madridi tapasbárok egyszerű kedvence, amit a Casa Lucio étterem tett híressé, ahová királyok és filmsztárok jártak érte. A lényeg a tálaláskori „széttörés”.',
    tip: 'A tojást bőséges forró olajban süsd, a szélét kanalazással locsolva: így csipkés, ropogós lesz a széle, a sárgája folyós marad.',
    ing: [{ k: 'krumpli', a: '50 dkg' }, { k: 'olaj', a: '3 dl olívaolaj' }, { k: 'tojas', a: '4 db' }, { k: 'sonka', a: '8 szelet serrano sonka (vagy chorizo)' },
      { k: 'fokhagyma', a: '1 gerezd', opt: true }, { k: 'orolt_paprika', a: 'csipet füstölt paprika' }, { k: 'so', a: 'durva só' }],
    steps: [
      'A krumplit vékony hasábokra vagy karikákra vágod, és bő, közepesen forró olívaolajban 15 percig lassan, puhára sütöd, majd a végén nagy lángon megpirítod. Lecsepegteted, sózod.',
      'Egy tálra halmozod, rá teszed a sonkaszeleteket.',
      'Az olaj egy részében, nagyon forrón egyenként kisütöd a tojásokat, a fehérjét kanalazással locsolva, a sárgáját folyósan hagyva.',
      'A tojásokat a krumplira és a sonkára csúsztatod, megszórod durva sóval és egy csipet paprikával.',
      'Az asztalnál villával és késsel „összetöröd” a tojásokat, és mindent összekeversz.'
    ]
  },
  {
    id: 'es_arros_negre', name: 'Arròs negre (fekete tintahalas rizs aiolival)', cuisine: 'spanyol', country: 'ES',
    meal: ['ebed', 'vacsora'], time: 60, servings: 4,
    desc: 'Széles serpenyőben főtt, tintahaltintától koromfekete, tengeri ízű rizs tintahaldarabokkal, fokhagymás aiolival.',
    about: 'A katalán és valenciai partvidék paella-rokona. A tintától fekete szín elsőre meglepő, de az íze mély, sós-tengeri. Az aioli nélkül nem az igazi.',
    tip: 'A tintát halboltban vagy jobb szupermarketben kis tasakban kapod. Paella után ne keverd a rizst: a ropogós alja (socarrat) a legjobb rész.',
    ing: [{ k: 'tenger', a: '50 dkg tintahal (megtisztítva) + 2 tasak tintahaltinta' }, { k: 'rizs', a: '30 dkg kerek szemű (bomba vagy arborio)' }, { k: 'hagyma', a: '1 fej' }, { k: 'paprika', a: '1 zöld' },
      { k: 'paradicsom', a: '2 db' }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'olaj', a: '6 ek olívaolaj + az aiolihoz' },
      { k: 'leveskocka', a: '1 l halalaplé' }, { k: 'tojas', a: '1 tojássárgája (aiolihoz)' }, { k: 'orolt_paprika', a: '1 tk' }, { k: 'citrom', a: '1 db' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A tintahalat kis kockákra vágod, és egy széles serpenyőben az olajon 3 percig pirítod.',
      'Hozzáadod az apróra vágott hagymát, paprikát és 2 gerezd fokhagymát, és 8 percig párolod. Belekevered a reszelt paradicsomot és a paprikát, és sűrűre főzöd.',
      'Beleszórod a rizst, 2 percig forgatod, majd ráöntöd a forró alaplét, amibe előbb belekevered a tintát. Sózod.',
      'Erős lángon 10 percig, majd kis lángon további 8 percig főzöd, keverés nélkül. A végén 1 percre erősebb lángra teszed, hogy az alja megpiruljon.',
      'Az aiolihoz a sárgát a 2 gerezd zúzott fokhagymával és egy csipet sóval elkevered, majd cseppenként, keverve 1,5 dl olajat adsz hozzá, végül citromlével ízesíted.',
      'A rizst 5 percig konyharuha alatt pihenteted, aiolival és citromcikkekkel tálalod.'
    ]
  },
  {
    id: 'es_tarta_santiago', name: 'Tarta de Santiago (galíciai lisztmentes mandulatorta)', cuisine: 'spanyol', country: 'ES',
    meal: ['desszert'], time: 50, servings: 8,
    desc: 'Nedves, illatos mandulatorta citromhéjjal és fahéjjal, liszt nélkül, a tetején porcukorral kirajzolt Szent Jakab-kereszt.',
    about: 'Santiago de Compostela, a zarándokút végállomásának desszertje a középkor óta. A kereszt alakú sablon, amit a porcukor alá tesznek, Szent Jakab rendjének jelképe.',
    tip: 'Hogy szép legyen a kereszt, papírból vágj sablont, és csak a teljesen kihűlt tortát szórd meg porcukorral.',
    ing: [{ k: 'magvak', a: '25 dkg darált mandula' }, { k: 'cukor', a: '25 dkg + porcukor a tetejére' }, { k: 'tojas', a: '5 db' }, { k: 'citrom', a: '1 db héja' },
      { k: 'fuszerek', a: '½ tk fahéj' }, { k: 'vaj', a: 'a formához' }],
    steps: [
      'A tojásokat a cukorral 5 percig habosra kevered.',
      'Hozzáadod a darált mandulát, a reszelt citromhéjat és a fahéjat, és óvatosan összekevered.',
      'Egy 24 cm-es kivajazott, sütőpapírral bélelt formába öntöd.',
      '180 fokos sütőben 35–40 percig sütöd, amíg a teteje aranybarna és a közepébe szúrt tű tisztán jön ki.',
      'Teljesen kihűtöd, a közepére teszed a kereszt alakú sablont, és bőven megszórod porcukorral, majd óvatosan leemeled a sablont.'
    ]
  },
  {
    id: 'es_churros', name: 'Churros con chocolate (fánkrudak sűrű forró csokoládéval)', cuisine: 'spanyol', country: 'ES',
    meal: ['reggeli', 'desszert'], time: 40, servings: 4,
    desc: 'Csillagcsőrön kinyomott, ropogósra sütött fánkrudak cukorral, sűrű, kanalazható forró csokoládéba mártva.',
    about: 'A spanyol hajnal és vasárnap reggel klasszikusa: a madridi San Ginés kávézóban 1894 óta éjjel-nappal sütik, az éjszakából hazatérők és a korán kelők egyaránt itt állnak sorba.',
    tip: 'A tésztát erős, csillag alakú nyomózsákcsőrrel nyomd: a bordák miatt ropogós lesz, és nem reped szét sütés közben.',
    ing: [{ k: 'liszt', a: '20 dkg + 1 ek keményítő a csokoládéhoz' }, { k: 'olaj', a: 'sütéshez + 1 ek' }, { k: 'cukor', a: '2 ek + a forgatáshoz' }, { k: 'so', a: 'csipet' }, { k: 'kakao', a: '15 dkg étcsokoládé' },
      { k: 'tej', a: '5 dl' }, { k: 'fuszerek', a: 'fahéj a cukorhoz' }],
    steps: [
      'A csokoládéhoz a tej egy részében elkevered a keményítőt. A többi tejet a csokoládéval és 2 ek cukorral felmelegíted, majd hozzáadod a keményítős tejet, és keverve sűrűre főzöd.',
      '2,5 dl vizet 1 ek olajjal, sóval és 1 ek cukorral felforralsz, és egyszerre beleöntöd a lisztet. Erősen kevered, amíg sima golyóvá áll össze. Kicsit hűlni hagyod.',
      'A tésztát csillagcsőrös nyomózsákba töltöd.',
      'Bő, 180 fokos olajba 12–15 cm-es csíkokat nyomsz, ollóval levágva, és 2–3 perc alatt aranybarnára sütöd.',
      'Lecsepegteted, és fahéjas cukorban megforgatod. A forró csokoládéval, mártogatva tálalod.'
    ]
  },
  // ================= Ázsia =================
  {
    id: 'my_roti_canai', name: 'Roti canai (malajziai leveles lepény dal curryvel)', cuisine: 'azsiai', country: 'MY',
    meal: ['reggeli', 'ebed', 'vacsora'], time: 150, servings: 6,
    desc: 'Vékonyra húzott, vajjal hajtogatott, serpenyőben ropogósra sütött, majd összecsapkodott leveles lepény, lencsés dal curryvel mártogatva.',
    about: 'Az indiai bevándorlók hozták a Maláj-félszigetre, és ma a mamak (indiai-muszlim) kifőzdék éjjel-nappali alapétele. A mesterek a tésztát a levegőben pörgetve húzzák papírvékonyra.',
    tip: 'A tésztagolyókat bőven olajozd meg és pihentesd hosszan (akár egy éjszakát): csak így nyújtható szakadás nélkül hártyavékonyra.',
    ing: [{ k: 'liszt', a: '50 dkg' }, { k: 'tojas', a: '1 db' }, { k: 'tej', a: '1 dl' }, { k: 'vaj', a: '8 dkg (ghí)' }, { k: 'olaj', a: '1 dl' }, { k: 'cukor', a: '1 ek' },
      { k: 'lencse', a: '20 dkg vörös lencse (a dalhoz)' }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'paradicsom', a: '1 db' },
      { k: 'fuszerek', a: '2 tk curry por, 1 tk kurkuma, 1 tk mustármag, néhány curry levél' }, { k: 'so', a: '1,5 tk' }],
    steps: [
      'A lisztet a tojással, a tejjel, a cukorral, a sóval és kb. 1,5 dl vízzel 10 percig puha, rugalmas tésztává gyúrod.',
      '6 golyóra osztod, bőven bekened olajjal, és lefedve legalább 2 órára (vagy egy éjszakára) pihenteted.',
      'A dalhoz a lencsét 6 dl vízben a kurkumával 15 percig főzöd. Kevés olajon megpirítod a mustármagot és a curry levelet, hozzáadod a hagymát, fokhagymát, paradicsomot és a curry port, majd a lencséhez kevered, és sózod.',
      'Az olajozott munkalapon egy golyót kézzel, széthúzva papírvékonyra nyújtasz. Megkened olvasztott vajjal, és összehajtogatod négyzetté (vagy hosszú kötéllé sodrod, és csigává tekered, majd lelapítod).',
      'Közepesen forró, olajozott serpenyőben oldalanként 2 percig foltosra, aranybarnára sütöd.',
      'Kiveszed, és két tenyered között „összecsapkodod”, hogy a rétegek szétnyíljanak. A dallal tálalod.'
    ]
  },
  {
    id: 'my_laksa', name: 'Curry laksa (kókusztejes, fűszeres malajziai tésztaleves)', cuisine: 'azsiai', country: 'MY', acat: 'leves',
    meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Csípős, aromás curry-kókusz leves rizstésztával, csirkével vagy garnélával, tofuval, főtt tojással, babcsírával és lime-mal.',
    about: 'A peranakan (kínai–maláj) konyha egyik csúcsa, amelynek Malajziában és Szingapúrban szinte minden városnak saját változata van. A curry laksa a leggazdagabb, kókusztejes változat.',
    tip: 'Ha nem kapsz kész laksa pasztát, egy jó vörös curry paszta egy kis halszósszal és garnélapasztával nagyon közel jár hozzá.',
    ing: [{ k: 'rizsteszta', a: '30 dkg' }, { k: 'kokusztej', a: '4 dl' }, { k: 'leveskocka', a: '6 dl csirkealaplé' }, { k: 'csirkemell', a: '30 dkg' },
      { k: 'garnela', a: '20 dkg', opt: true }, { k: 'tofu', a: '15 dkg (sült tofu puffs, ha kapsz)' }, { k: 'tojas', a: '2 db (főtt)' }, { k: 'babcsira', a: '15 dkg' },
      { k: 'fuszerek', a: '4 ek laksa paszta (vagy vörös curry paszta), 1 szál citromfű' }, { k: 'halszosz', a: '1 ek' }, { k: 'cukor', a: '1 tk' }, { k: 'zoldfuszer', a: 'koriander, menta' },
      { k: 'citrom', a: '2 lime' }, { k: 'olaj', a: '2 ek' }],
    steps: [
      'Egy lábasban az olajon 2–3 percig pirítod a laksa pasztát és a megtört citromfüvet, amíg illatos.',
      'Hozzáöntöd az alaplét és a kókusztejet, beleteszed a vékonyra szeletelt csirkét, és 8 percig főzöd. A végén beleteszed a garnélát és a tofut 2 percre.',
      'Halszósszal és cukorral ízesíted.',
      'A rizstésztát a csomagolás szerint megfőzöd vagy beáztatod, és tálakba osztod. A babcsírát leforrázod.',
      'A tésztára mered a levest a hússal, és megrakod félbevágott tojással, babcsírával, korianderrel, mentával és lime-cikkekkel.'
    ]
  },
  {
    id: 'id_bubur_ayam', name: 'Bubur ayam (indonéz csirkés rizskása)', cuisine: 'indonez', country: 'ID',
    meal: ['reggeli', 'ebed'], time: 70, servings: 4,
    desc: 'Krémes, gyömbéres rizskása tépett csirkével, szójaszósszal, pirított hagymával, újhagymával és ropogós feltétekkel.',
    about: 'Jakarta és Bandung utcai reggelije: a kiskocsis árusok hajnalban járják a lakótelepeket. Állandó vita tárgya, hogy keverni kell-e a feltéteket a kásába, vagy rétegesen kell-e enni.',
    tip: 'A rizst több vízben főzd, mint gondolnád (1:8 arány), és gyakran keverd: a szemek szétfőnek, és bársonyos lesz a kása.',
    ing: [{ k: 'rizs', a: '20 dkg' }, { k: 'csirkecomb', a: '50 dkg' }, { k: 'gyomber', a: '3 cm' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'hagyma', a: '2 db salotta (piruláshoz)' },
      { k: 'szojaszosz', a: '3 ek édes (kecap manis) + 1 ek sós' }, { k: 'ujhagyma', a: '3 szál' }, { k: 'zeller', a: 'néhány levél', opt: true }, { k: 'tojas', a: '2 db (főtt)', opt: true },
      { k: 'chilipaprika', a: 'sambal tálaláshoz' }, { k: 'olaj', a: '4 ek' }, { k: 'fuszerek', a: '1 babérlevél (salam), ½ tk kurkuma' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'fehér bors' }],
    steps: [
      'A csirkét 1,6 l vízben a gyömbérrel, a babérlevéllel és sóval 30 percig főzöd. Kiveszed, és a húst lefejted, széttépkeded.',
      'A megmosott rizst a csirkelében (kb. 1,5 l) kis lángon, gyakran keverve 40 percig főzöd, amíg sűrű, krémes kásává esik szét. Sózod, fehér borssal ízesíted.',
      'A tépett csirkét a zúzott fokhagymával és a kurkumával kevés olajon 3 percig pirítod.',
      'A salottát vékonyra szeleteled, és a maradék olajon ropogósra sütöd.',
      'A kását tálakba szeded, megrakod a csirkével, meglocsolod szójaszósszal, és megszórod újhagymával, pirított hagymával, zellerlevéllel. Főtt tojással és samballal tálalod.'
    ]
  },
  {
    id: 'jp_karaage', name: 'Karaage (japán szójás-gyömbéres rántott csirke)', cuisine: 'japan', country: 'JP',
    meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Szójaszószos-gyömbéres-fokhagymás pácban érlelt csirkecomb-falatok keményítőben forgatva, kétszer sütve kívül ropogósra, belül szaftosra.',
    about: 'Japánban az iskolai bentó, az izakaya söröző és a kombinik (éjjel-nappalik) egyaránt kínálja. A kétszeri sütés titka egy japán háziasszonyoktól ismert fogás: így lesz igazán ropogós.',
    tip: 'Burgonyakeményítőt használj liszt helyett: a karaage jellegzetes, hólyagos, könnyű kérgét ez adja.',
    ing: [{ k: 'csirkecomb', a: '70 dkg filézett, bőrös' }, { k: 'szojaszosz', a: '3 ek' }, { k: 'gyomber', a: '2 cm (reszelve)' }, { k: 'fokhagyma', a: '2 gerezd' },
      { k: 'bor', a: '1 ek szaké vagy száraz sherry' }, { k: 'liszt', a: '8 ek burgonyakeményítő' }, { k: 'olaj', a: 'sütéshez' }, { k: 'citrom', a: '1 db' },
      { k: 'mustar', a: 'japán majonéz tálaláshoz', opt: true }, { k: 'salata', a: 'káposzta, finomra gyalulva', opt: true }],
    steps: [
      'A csirkét nagy falatnyi darabokra vágod.',
      'Összekevered a szójaszósszal, a reszelt gyömbérrel, a zúzott fokhagymával és a szakéval, és legalább 30 percig pácolod.',
      'A darabokat kicsit lecsepegteted, és alaposan megforgatod a keményítőben.',
      '170 fokos olajban 3 percig sütöd, majd kiveszed, és 4 percig pihenteted (közben belül tovább sül).',
      'Az olajat 190 fokra hevíted, és a csirkét még 1 percig ropogósra sütöd.',
      'Lecsepegteted, és citromcikkel, majonézzel és gyalult káposztával tálalod.'
    ]
  },
  {
    id: 'jp_gyudon', name: 'Gyūdon (édes-sós párolt marhaszelet rizsen)', cuisine: 'japan', country: 'JP',
    meal: ['ebed', 'vacsora'], time: 25, servings: 2,
    desc: 'Papírvékony marhaszeletek és hagyma szójás-mirines-dashis lében puhára főzve, gőzölgő rizs tetején, savanyított gyömbérrel.',
    about: 'Japán legnépszerűbb gyorsétele: a Yoshinoya lánc 1899 óta kínálja, és a dolgozók pár perc alatt eszik meg a pultnál. Gyakran nyers vagy buggyantott tojással kerül a tetejére.',
    tip: 'A húst félig fagyasztva szeleteld: így tudod papírvékonyra vágni. Vagy kérj a hentestől shabu-shabu szeletet.',
    ing: [{ k: 'marha', a: '30 dkg zsírosabb (pl. tarja, rostélyos), papírvékonyra szeletelve' }, { k: 'hagyma', a: '1 nagy fej' }, { k: 'rizs', a: '20 dkg (japán, rövid szemű)' },
      { k: 'szojaszosz', a: '3 ek' }, { k: 'cukor', a: '1 ek' }, { k: 'bor', a: '2 ek mirin + 2 ek szaké' }, { k: 'leveskocka', a: '2 dl dashi (vagy híg alaplé)' },
      { k: 'gyomber', a: 'savanyított gyömbér tálaláshoz' }, { k: 'tojas', a: '2 db', opt: true }, { k: 'ujhagyma', a: '2 szál' }],
    steps: [
      'A rizst megfőzöd.',
      'Egy serpenyőben összekevered a dashit, a szójaszószt, a mirint, a szakét és a cukrot, és felforralod.',
      'Beleteszed a félholdakra vágott hagymát, és 5 percig puhára főzöd.',
      'Hozzáadod a hússzeleteket, szétszeded őket, és 2–3 percig főzöd, amíg épp átsülnek. A habot leszeded.',
      'A rizst tálakba szeded, rámered a húst a lével együtt, és tetejére teszel egy tojássárgát (vagy buggyantott tojást), újhagymát és savanyított gyömbért.'
    ]
  },
  {
    id: 'jp_onigiri', name: 'Onigiri (japán rizsgombóc tonhallal és algával)', cuisine: 'japan', country: 'JP',
    meal: ['reggeli', 'ebed'], time: 40, servings: 4,
    desc: 'Háromszögletű, kézzel formázott rizsgombócok majonézes tonhal vagy lazac töltelékkel, nori algacsíkba fogva.',
    about: 'A japán uzsonnás doboz alapja ezer éve: már a szamurájok is ezt vitték magukkal. Ma a kombinik legkelendőbb terméke, a háromszög alak a hegyeket idézi és megvéd a gonosz szellemektől.',
    tip: 'Nedves, sós kézzel formázd, ne nyomd túl erősen: kívül tartson össze, belül maradjon laza.',
    ing: [{ k: 'rizs', a: '40 dkg japán, rövid szemű' }, { k: 'tonhalkonzerv', a: '1 doboz' }, { k: 'mustar', a: '2 ek majonéz' }, { k: 'nori', a: '2 lap' },
      { k: 'szojaszosz', a: '1 tk' }, { k: 'magvak', a: '1 ek pirított szezámmag', opt: true }, { k: 'so', a: '1 tk' }],
    steps: [
      'A rizst többször átmosod, majd 4,8 dl vízben fedő alatt 12 percig főzöd, és 10 percig fedő alatt pihenteted.',
      'A tonhalat lecsepegteted, és összekevered a majonézzel és a szójaszósszal.',
      'A kezedet megnedvesíted, és egy kevés sót dörzsölsz bele.',
      'Egy maréknyi meleg rizst a tenyeredbe teszel, a közepébe mélyedést nyomsz, belekanalazol egy kis tonhalat, és befeded rizzsel.',
      'Két kezeddel háromszög alakúra formázod, minden oldalát kicsit megnyomva.',
      'Az alját egy nori csíkkal körbefogod, és szezámmaggal megszórod. Frissen vagy fóliába csomagolva, a napon belül fogyasztod.'
    ]
  },
  {
    id: 'jp_omurice', name: 'Omurice (ketchupos csirkés rizs omlettbe zárva)', cuisine: 'japan', country: 'JP',
    meal: ['ebed', 'vacsora'], time: 35, servings: 2,
    desc: 'Csirkés, ketchupos pirított rizs puha, krémes omlettbe csomagolva, a tetején ketchup vagy demi-glace mártás.',
    about: 'A yōshoku, a nyugati hatású japán konyha jellegzetes étele a 20. század elejéről, Tokió Ginza negyedéből. A gyerekek kedvence, de a felnőttek kávézóiban is művészet a tökéletes, kettévágva szétnyíló omlett.',
    tip: 'A tojást ne süsd át: a közepe maradjon enyhén folyós, és a serpenyőt rázva, pálcikával kevergetve készítsd.',
    ing: [{ k: 'rizs', a: '30 dkg főtt (előző napi)' }, { k: 'csirkemell', a: '15 dkg' }, { k: 'hagyma', a: '½ fej' }, { k: 'borso', a: '3 ek', opt: true },
      { k: 'paradicsomszosz', a: '5 ek ketchup + a tetejére' }, { k: 'tojas', a: '5 db' }, { k: 'tej', a: '2 ek' }, { k: 'vaj', a: '3 dkg' }, { k: 'olaj', a: '1 ek' },
      { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A csirkét kis kockákra vágod, és az olajon a felaprított hagymával 5 percig pirítod.',
      'Hozzáadod a borsót és a rizst, szétszeded, majd belekevered a ketchupot, sózod, borsozod, és 3 percig pirítod. Két tányérra halmozol belőle egy-egy ovális dombot.',
      'Fejenként 2,5 tojást a tejjel és egy csipet sóval felversz.',
      'Egy kis serpenyőben vajat hevítesz, beleöntöd a tojás felét, és pálcikával, a serpenyőt rázva kevergeted, amíg az alja megköt, de a teteje még krémes.',
      'A rizsdombra csúsztatod (vagy ráhajtod), és ha kell, papírtörlővel szép formára igazítod. A másikat is elkészíted.',
      'A tetejét ketchuppal díszíted, és azonnal tálalod.'
    ]
  },
  {
    id: 'kr_sundubu', name: 'Sundubu-jjigae (csípős koreai selyemtofu-ragu)', cuisine: 'koreai', country: 'KR', acat: 'leves',
    meal: ['ebed', 'vacsora'], time: 30, servings: 2,
    desc: 'Forrón bugyogó, chilis-fokhagymás egytálleves puha selyemtofuval, kagylóval vagy sertéssel, a tetejébe ütött nyers tojással.',
    about: 'Koreai otthoni étel, amit kőedényben (ttukbaegi) forrón, bugyogva hoznak az asztalra. A tojást az asztalnál ütik bele, és a forró lében főzik meg.',
    tip: 'A selyemtofut ne vágd fel, hanem kanállal nagy darabokban tedd bele: így marad krémes.',
    ing: [{ k: 'tofu', a: '30 dkg selyemtofu' }, { k: 'sertes', a: '10 dkg (vékony csíkokra)' }, { k: 'tenger', a: '15 dkg kagyló vagy garnéla', opt: true },
      { k: 'kimchi', a: '10 dkg', opt: true }, { k: 'hagyma', a: '½ fej' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'chilipaprika', a: '2 ek gochugaru (koreai chilipehely)' },
      { k: 'szojaszosz', a: '1 ek' }, { k: 'halszosz', a: '1 tk' }, { k: 'leveskocka', a: '4 dl alaplé' }, { k: 'tojas', a: '2 db' }, { k: 'ujhagyma', a: '2 szál' },
      { k: 'olaj', a: '1 ek szezámolaj + 1 ek olaj' }, { k: 'rizs', a: 'tálaláshoz' }],
    steps: [
      'Egy kis lábasban az olajon kis lángon 1 percig pirítod a gochugarut és a zúzott fokhagymát, hogy piros chiliolaj legyen.',
      'Hozzáadod a húst és a hagymát (és a kimchit), és 3 percig pirítod.',
      'Ráöntöd az alaplét, beleteszed a szójaszószt és a halszószt, és felforralod.',
      'Kanállal nagy darabokban beleteszed a tofut és a kagylót, és 4–5 percig főzöd.',
      'A tetejébe ütöd a tojásokat, megszórod újhagymával, meglocsolod szezámolajjal, és bugyogva, rizzsel tálalod.'
    ]
  },
  {
    id: 'kr_gimbap', name: 'Gimbap (koreai algás rizstekercs)', cuisine: 'koreai', country: 'KR',
    meal: ['reggeli', 'ebed'], time: 60, servings: 4,
    desc: 'Szezámolajas rizs nori lapba tekerve, a közepén omlettcsík, spenót, répa, uborka, sonka vagy bulgogi, szeletelve.',
    about: 'A koreai iskolai kirándulások és piknikek elengedhetetlen uzsonnája. A japán maki rokona, de a rizst nem ecettel, hanem szezámolajjal és sóval ízesítik, és gazdagabb a töltelék.',
    tip: 'A tekercset éles, vizes késsel szeleteld, és a kés pengéjét törölgesd át szeletenként.',
    ing: [{ k: 'rizs', a: '40 dkg rövid szemű' }, { k: 'nori', a: '5 lap' }, { k: 'tojas', a: '3 db' }, { k: 'spenot', a: '20 dkg' }, { k: 'repa', a: '2 db' },
      { k: 'uborka', a: '1 db' }, { k: 'sonka', a: '10 dkg (vagy surimi, bulgogi)' }, { k: 'olaj', a: '3 ek szezámolaj + 1 ek olaj' }, { k: 'magvak', a: '1 ek szezámmag' },
      { k: 'szojaszosz', a: '1 ek' }, { k: 'fokhagyma', a: '1 gerezd' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A rizst megfőzöd, majd összekevered 2 ek szezámolajjal, a szezámmaggal és 1 tk sóval. Langyosra hűtöd.',
      'A tojásokat felvered, sózod, és vékony omlettet sütsz, amit hosszú csíkokra vágsz.',
      'A spenótot leforrázod, kinyomkodod, és összekevered a szójaszósszal, a fokhagymával és 1 ek szezámolajjal.',
      'A répát gyufaszálnyira vágod, és kevés olajon sózva 2 percig pirítod. Az uborkát és a sonkát hosszú csíkokra vágod.',
      'Egy nori lapot a fényes felével lefelé bambuszgyékényre teszel, a felső 3 cm-t kivéve vékonyan elteríted rajta a rizst. Az alsó harmadára sorban ráfekteted a tölteléket.',
      'Szorosan feltekered, a végét egy szem rizzsel ragasztod. Megkened szezámolajjal, és 1,5 cm-es szeletekre vágod.'
    ]
  },
  {
    id: 'in_tandoori', name: 'Tandoori csirke (joghurtos-fűszeres sütőben sült csirke)', cuisine: 'indiai', country: 'IN',
    meal: ['ebed', 'vacsora'], time: 60, servings: 4,
    desc: 'Joghurtos, gyömbéres-fokhagymás, garam masalás pácban érlelt csirkecomb, nagy hőn sütve, hogy kívül szenes-füstös, belül szaftos legyen.',
    about: 'Az 1940-es évek Pesavarjából és Delhi Moti Mahal étterméből indult, ahol a punjabi agyagkemencét (tandoor) húsokra is használni kezdték. A butter chicken is a maradék tandoori csirkéből született.',
    tip: 'Pácold egy éjszakán át, és a sütés végén tedd a grill alá, hogy a széle megperzselődjön.',
    ing: [{ k: 'csirkecomb', a: '1 kg (alsó és felső comb, bőr nélkül)' }, { k: 'joghurt', a: '2 dl görög' }, { k: 'gyomber', a: '3 cm' }, { k: 'fokhagyma', a: '4 gerezd' },
      { k: 'citrom', a: '1 db' }, { k: 'chilipaprika', a: '2 tk kashmiri chili (vagy pirospaprika + csipet cayenne)' }, { k: 'fuszerek', a: '2 tk garam masala, 1 tk kömény, ½ tk kurkuma' },
      { k: 'olaj', a: '2 ek' }, { k: 'vaj', a: '2 dkg', opt: true }, { k: 'hagyma', a: '1 lilahagyma tálaláshoz' }, { k: 'so', a: '1,5 tk' }],
    steps: [
      'A combokat néhány helyen mélyen bevagdosod. Bedörzsölöd a citrom levével, sóval és a chili felével, és 20 percig állni hagyod.',
      'A joghurtot összekevered a reszelt gyömbérrel, a zúzott fokhagymával, a maradék chilivel, a fűszerekkel és az olajjal.',
      'A csirkét alaposan beleforgatod, és legalább 4 órára (vagy egy éjszakára) hűtőbe teszed.',
      'Rácsra, alatta egy tepsire helyezed, és 230 fokos sütőben 25–30 percig sütöd, félidőben megfordítva.',
      'A végén olvasztott vajjal megkened, és 3–4 percre a grill alá teszed, hogy a széle megpiruljon.',
      'Lilahagyma-karikákkal, citromcikkel és mentás joghurtszósszal, naannal tálalod.'
    ]
  },
]);

App.HARD_RECIPES = (App.HARD_RECIPES || []).concat(['it_suppli', 'at_apfelstrudel', 'ge_khinkali', 'tr_manti', 'tr_baklava', 'tr_kunefe', 'my_roti_canai', 'fr_tarte_tatin', 'fr_creme_brulee', 'pl_sernik', 'gr_kleftiko', 'tr_pilic_topkapi', 'es_churros', 'it_bigoli_anatra', 'at_marillenknodel']);

App.SIDE_IDS_EXTRA = (App.SIDE_IDS_EXTRA || []).concat(['be_frites', 'se_hasselback', 'ar_provoleta', 'gr_saganaki', 'bg_shopska', 've_tequenos', 'py_chipa_guasu', 'it_caponata', 'gr_dakos', 'tr_kisir', 'ch_rosti', 'fr_aligot']);

// V7.8: fotók a TasteAtlas-receptekhez (img/recipes, forrás: img/recipes/CREDITS.md). Csak az ellenőrzött, az adott ételt mutató képek; ahol nincs jó szabad fotó, marad a rajzolt tányér.
(function () {
  const IDS = ['py_vori_vori', 'it_tajarin', 'id_sate_kambing', 'tr_cag_kebab', 'it_pappardelle_cinghiale', 'us_texas_brisket', 'lk_rice_curry', 'tr_beyran', 'cn_char_siu', 'in_kulcha', 'it_bistecca', 'jp_ramen', 'jp_nigiri', 'cl_cordero_palo', 'th_panang', 'th_khao_soi', 'es_arroz_bogavante', 'it_tagliata', 'pe_bistec_pobre', 'ph_inasal', 'id_sate_padang', 'ar_asado', 'us_lobster_roll', 'tr_iskender', 'fi_lohikeitto', 'gr_strapatsada', 'tr_adana', 'gr_giouvetsi', 'es_cordero_asado', 'tr_alinazik', 'tw_hot_pot', 'pk_karahi', 'jp_kare', 'kr_galbi', 'pr_pernil', 'us_burnt_ends', 'ir_kabab_torsh', 'vn_bun_bo_nam_bo', 'cn_peking_duck', 'in_shahi_paneer', 'ge_mtsvadi', 'us_memphis_ribs', 'pt_polvo_lagareiro', 'gr_chtapodi', 'es_gambas_plancha', 'kr_samgyeopsal', 'it_piadina', 'it_amatriciana', 'it_vongole', 'it_norma', 'it_puttanesca', 'it_caponata', 'it_vitello_tonnato', 'it_tiramisu', 'it_panna_cotta', 'mx_al_pastor', 'mx_gringas', 'mx_gobernador', 'mx_carne_asada', 'mx_chilaquiles', 'mx_tacos_pescado', 'mx_pozole', 'ar_provoleta', 've_tequenos', 'pe_anticuchos', 'br_feijao_tropeiro', 'cu_cubano', 'us_gumbo', 'us_jambalaya', 'us_cheesesteak', 'us_brownie', 'ca_poutine', 'at_schnitzel', 'at_apfelstrudel', 'at_kaiserschmarrn', 'ch_raclette', 'ch_rosti', 'be_frites', 'be_moules_frites', 'se_hasselback', 'se_kladdkaka', 'sk_halusky', 'sk_kapustnica', 'ro_ciorba_radauteana', 'bg_shopska', 'ba_burek', 'ge_khinkali', 'ge_tabaka', 'ie_guinness_stew', 'gb_crumble', 'gb_banoffee', 'hu_langos', 'tr_manti', 'tr_gozleme', 'tr_kisir', 'tr_baklava', 'tr_kunefe', 'gr_saganaki', 'gr_bougatsa', 'gr_dakos', 'pl_zurek', 'pl_sernik', 'pl_zapiekanka', 'pt_ameijoas', 'fr_aligot', 'fr_steak_poivre', 'fr_flammkuchen', 'fr_vichyssoise', 'fr_creme_brulee', 'fr_mousse', 'fr_tarte_tatin', 'es_huevos_rotos', 'es_tarta_santiago', 'es_churros', 'my_roti_canai', 'my_laksa', 'id_bubur_ayam', 'jp_karaage', 'jp_gyudon', 'jp_onigiri', 'jp_omurice', 'kr_sundubu', 'in_tandoori'];
  const set = {}; IDS.forEach(function (id) { set[id] = true; });
  App.RECIPES.forEach(function (r) { if (!r.photo && set[r.id]) r.photo = 'img/recipes/' + r.id + '.jpg'; });
})();
