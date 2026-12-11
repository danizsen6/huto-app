// V6 – Ázsia: japán, indonéz, indiai, vietnámi, koreai konyha, plusz klasszikusok a kínai konyhából.
// Saját szöveg; a TasteAtlas toplistái alapján válogatva, magyar boltokból (ázsiai polc) elkészíthető formában.
window.App = window.App || {};

App.RECIPES = (App.RECIPES || []).concat([
  // ================= JAPÁN =================
  {
    id: 'jp_gyoza', name: 'Gyoza (sült-párolt japán derelye)', cuisine: 'japan', country: 'JP', meal: ['ebed', 'vacsora'], time: 70, servings: 4,
    desc: 'Vékony tésztában darált húsos-káposztás-gyömbéres töltelék, alul ropogósra sütve, felül puhára párolva.',
    about: 'A gyoza a kínai jiaozi japán változata, amit a második világháború után hazatérő katonák hoztak magukkal. Hamamacu és Ucunomija városok egymással versengenek, hol eszik a legtöbbet; Hamamacuban körbe rakva, közepén babcsírával tálalják.',
    tip: 'Sütéskor a „sütés–párolás–sütés” sorrend a lényeg: így lesz az alja aranybarna ropogós, a teteje puha.',
    ing: [{ k: 'daralthus', a: '30 dkg sertés' }, { k: 'kaposzta', a: '20 dkg (vagy kínai kel)' }, { k: 'ujhagyma', a: '3 szál' }, { k: 'gyomber', a: '2 cm' }, { k: 'fokhagyma', a: '2 gerezd' },
      { k: 'szojaszosz', a: '3 ek + mártáshoz' }, { k: 'liszt', a: '25 dkg (vagy 30 db bolti gyoza lap)' }, { k: 'ecet', a: '2 ek rizsecet' }, { k: 'olaj', a: '2 ek + 1 tk szezámolaj' },
      { k: 'chilipaprika', a: 'chiliolaj a mártásba', opt: true }, { k: 'so', a: '½ tk' }],
    steps: [
      'Ha a tésztát magad készíted: a lisztet egy csipet sóval és kb. 1,3 dl forró vízzel összegyúrod, 30 percig letakarva pihenteted, majd vékonyra nyújtva 8 cm-es korongokat szaggatsz.',
      'A káposztát nagyon apróra vágod, megsózod, 10 perc múlva alaposan kinyomkodod.',
      'A darált húst összekevered a káposztával, a finomra vágott újhagymával, a reszelt gyömbérrel és fokhagymával, 1 ek szójaszósszal és 1 tk szezámolajjal. Addig kevered, amíg ragacsos lesz.',
      'Minden korong közepére egy teáskanálnyi tölteléket teszel, a szélét megnedvesíted, félbehajtod, és az egyik oldalát 4–5 kis redőbe hajtogatva összezárod.',
      'Egy fedős serpenyőben az olajat felhevíted, a gyozákat talpukra állítva sorba rakod, és 2 percig sütöd, amíg az aljuk aranyszínű. Ráöntesz 1 dl vizet, azonnal lefeded, és 5–6 percig párolod.',
      'Levéve a fedőt addig sütöd, amíg a víz elpárolog és az alja újra ropogós. A mártáshoz 3 ek szójaszószt, 2 ek rizsecetet és pár csepp chiliolajat keversz.'
    ]
  },
  {
    id: 'jp_oyakodon', name: 'Oyakodon (csirkés-tojásos rizstál)', cuisine: 'japan', country: 'JP', meal: ['ebed', 'vacsora'], time: 25, servings: 2,
    desc: 'Édeskés szójás alaplében párolt csirke és hagyma, rá épphogy megdermedt tojás, gőzölgő rizs tetején.',
    about: 'Az oyakodon jelentése „szülő és gyermek tál”, mert a csirke és a tojás is benne van. Tokióban a 19. század végén egy csirkéző étteremben született, ma minden japán otthon gyors vacsorája.',
    tip: 'A tojást csak felületesen verd fel (fehérje és sárgája legyen külön csíkokban), és ne süsd teljesen keményre.',
    ing: [{ k: 'csirkecomb', a: '30 dkg felső comb, csont és bőr nélkül' }, { k: 'tojas', a: '4 db' }, { k: 'hagyma', a: '1 fej' }, { k: 'rizs', a: '20 dkg (rövid szemű)' }, { k: 'szojaszosz', a: '3 ek' },
      { k: 'cukor', a: '1,5 ek' }, { k: 'leveskocka', a: '1,5 dl dashi vagy enyhe alaplé' }, { k: 'bor', a: '2 ek mirin vagy édes fehérbor', opt: true }, { k: 'ujhagyma', a: '2 szál' }],
    steps: [
      'A rizst háromszor átmosod, majd 2,4 dl vízzel felforralod, fedő alatt kis lángon 12 percig főzöd, és 10 percig pihenteted.',
      'A csirkét falatnyi darabokra, a hagymát vékony szeletekre vágod.',
      'Egy kis serpenyőben összekevered az alaplét, a szójaszószt, a cukrot és a mirint, és felforralod. Beleteszed a hagymát, 2 percig főzöd, majd a csirkét, és 5–6 percig párolod, amíg átfő.',
      'A tojásokat egy tálban csak néhányszor átkevered villával.',
      'A tojás kétharmadát körkörösen a csirkére öntöd, lefeded, és 1 percig főzöd. Ráöntöd a maradékot, és még 30 másodpercig párolod; legyen még kicsit folyós.',
      'A rizst két mély tálba szeded, és a serpenyő tartalmát a szaftjával együtt rácsúsztatod. Újhagymával szórod meg.'
    ]
  },
  {
    id: 'jp_teriyaki', name: 'Teriyaki csirke rizzsel', cuisine: 'japan', country: 'JP', meal: ['ebed', 'vacsora'], time: 30, servings: 2,
    desc: 'Ropogós bőrű csirkecomb fényes, édes-sós szójás mázban, rizzsel és pirított szezámmal.',
    about: 'A teriyaki a „teri” (fény) és „yaki” (grillezés) szavakból áll: a máz fényéről kapta a nevét. Japánban leginkább halból készül, a csirkés változat Amerikában vált világhírűvé.',
    tip: 'A bőrös felét kezdd lassan sütni, rá se nézz 7–8 percig: kiolvad a zsírja és üvegszerűen ropogós lesz.',
    ing: [{ k: 'csirkecomb', a: '2 nagy felső comb, csont nélkül, bőrrel' }, { k: 'szojaszosz', a: '3 ek' }, { k: 'mez', a: '1 ek méz' }, { k: 'cukor', a: '1 ek' }, { k: 'bor', a: '2 ek mirin vagy fehérbor', opt: true },
      { k: 'gyomber', a: '1 cm', opt: true }, { k: 'rizs', a: '20 dkg' }, { k: 'brokkoli', a: '1 kis fej', opt: true }, { k: 'olaj', a: '1 ek' }, { k: 'fuszerek', a: '1 tk szezámmag' }, { k: 'ujhagyma', a: '1 szál', opt: true }],
    steps: [
      'A rizst megmosod, és kétszeres vízben puhára főzöd. A brokkolit rózsáira szedve 3 percig gőzölöd.',
      'A szószhoz összekevered a szójaszószt, a mézet, a cukrot, a mirint és a reszelt gyömbért.',
      'A combok húsos oldalát néhány helyen bevagdosod, hogy egyenletesen süljön. Enyhén sózod.',
      'Hideg serpenyőbe teszed bőrrel lefelé egy kevés olajjal, és közepes lángon 7–8 percig sütöd, amíg a bőr aranybarna és ropogós. Papírtörlővel kiitatod a kisült zsírt.',
      'Megfordítod, és 4 percig sütöd a másik oldalát. Ráöntöd a szószt, és 2–3 percig forgatod, amíg a szósz sűrű, fényes mázzá fő.',
      'Csíkokra vágod, a rizsre teszed, rácsorgatod a maradék mázat, és szezámmal, újhagymával szórod meg.'
    ]
  },
  {
    id: 'jp_tonkatsu', name: 'Tonkatsu (panko bundás sertésszelet káposztával)', cuisine: 'japan', country: 'JP', meal: ['ebed', 'vacsora'], time: 40, servings: 2,
    desc: 'Vastag, szaftos sertéskaraj ropogós panko morzsában kisütve, nyers káposztasalátával és sűrű, gyümölcsös szósszal.',
    about: 'A tonkatsu a 19. század végén született Tokióban, amikor a nyugati ételek divatba jöttek. A rántott szelet japán változata vastagabb, a bundája levegős panko, és mindig hajszálvékonyra gyalult nyers káposzta jár mellé.',
    tip: 'A tonkatsu szószt házilag is kikeverheted ketchupból, Worcester-szószból, szójaszószból és kevés cukorból.',
    ing: [{ k: 'sertes', a: '2 vastag (2 cm) szelet karaj' }, { k: 'zsemlemorzsa', a: '10 dkg panko (vagy durva zsemlemorzsa)' }, { k: 'tojas', a: '1 db' }, { k: 'liszt', a: '3 ek' }, { k: 'kaposzta', a: '20 dkg' },
      { k: 'paradicsomszosz', a: '3 ek ketchup' }, { k: 'szojaszosz', a: '1 ek' }, { k: 'mustar', a: '1 tk', opt: true }, { k: 'cukor', a: '1 tk' }, { k: 'rizs', a: '15 dkg' }, { k: 'citrom', a: '½ db' },
      { k: 'olaj', a: 'bő olaj sütéshez' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A rizst megfőzöd. A káposztát hajszálvékonyra gyalulod, és jeges vízbe teszed 10 percre, hogy ropogós legyen; utána lecsepegteted.',
      'A szószhoz összekevered a ketchupot, a szójaszószt, a cukrot, 1 ek Worcester-szószt (ha van) és a mustárt.',
      'A karajszeletek szélén a zsíros hártyát 3–4 helyen bevágod, hogy ne görbüljön fel. A húst egy klopfolóval kicsit megütögeted, de vastag marad. Sózod, borsozod.',
      'Lisztbe, felvert tojásba, majd pankóba forgatod, a morzsát jól rányomkodod.',
      'Bő, 170 °C-os olajban 5–6 perc alatt aranybarnára sütöd, félidőben megfordítva. Rácson 3 percig pihenteted.',
      'Ujjnyi csíkokra vágod, és a káposztával, rizzsel, citrommal és a szósszal tálalod.'
    ]
  },
  {
    id: 'jp_okonomiyaki', name: 'Okonomiyaki (oszakai káposztás lepény)', cuisine: 'japan', country: 'JP', meal: ['ebed', 'vacsora'], time: 35, servings: 2,
    desc: 'Vastag, káposztás lepény szalonnával, a tetején édes-sós szósz, majonéz és újhagyma.',
    about: 'Az okonomiyaki jelentése „amit szeretsz, sütve”: bármi belekerülhet. Oszakában és Hirosimában is a saját változatukra esküsznek; Oszakában minden összekeverve, vastag lepényként sül, sokszor az asztalba épített sütőlapon.',
    tip: 'Ne nyomkodd a lepényt sütés közben, hogy belül levegős maradjon.',
    ing: [{ k: 'kaposzta', a: '30 dkg' }, { k: 'liszt', a: '12 dkg' }, { k: 'tojas', a: '3 db' }, { k: 'szalonna', a: '10 dkg vékony szeletek' }, { k: 'ujhagyma', a: '4 szál' },
      { k: 'leveskocka', a: '1,5 dl dashi vagy enyhe alaplé' }, { k: 'paradicsomszosz', a: '2 ek ketchup' }, { k: 'szojaszosz', a: '1 ek' }, { k: 'mez', a: '1 tk' }, { k: 'mustar', a: '3 ek majonéz' },
      { k: 'garnela', a: '10 dkg', opt: true }, { k: 'olaj', a: '2 ek' }],
    steps: [
      'A káposztát apróra (kb. 1 cm-es darabokra) vágod, az újhagymát felkarikázod.',
      'A lisztet az alaplével csomómentesre kevered, hozzáadod a tojásokat, majd a káposztát, az újhagyma kétharmadát (és a garnélát). Csak épp összeforgatod, hogy levegős maradjon.',
      'Egy serpenyőben kevés olajat felhevítesz, a massza felét kb. 2 cm vastag lepénnyé simítod benne, a tetejére fekteted a szalonna felét.',
      'Közepes lángon 5 percig sütöd, majd egy tányér segítségével megfordítod (szalonnás oldal lefelé), és fedő alatt további 5–6 percig sütöd, amíg átsül. Ugyanígy sütöd a másikat is.',
      'A szószhoz a ketchupot, a szójaszószt és a mézet összekevered.',
      'A lepényt megkened a szósszal, rácsíkozod a majonézt, és megszórod a maradék újhagymával (és ha van, bonitopehellyel vagy pirított szezámmal).'
    ]
  },
  {
    id: 'jp_yakisoba', name: 'Yakisoba (pirított japán tészta)', cuisine: 'japan', country: 'JP', meal: ['ebed', 'vacsora'], time: 25, servings: 2,
    desc: 'Serpenyőben pirított tojásos tészta sertéshússal, káposztával, répával, sűrű, édeskés szósszal.',
    about: 'A yakisoba a japán nyári fesztiválok és iskolai büfék étele: hatalmas vaslapokon sütik, és gyakran hot dog kiflibe töltve árulják (yakisoba-pan).',
    tip: 'A tésztát ne főzd túl, és sütéskor hagyd egy percig háborítatlanul, hogy egy kicsit megpiruljon.',
    ing: [{ k: 'rizsteszta', a: '30 dkg wok tészta (tojásos vagy udon)' }, { k: 'sertes', a: '15 dkg vékony csíkokra vágva (vagy bacon)' }, { k: 'kaposzta', a: '15 dkg' }, { k: 'repa', a: '1 db' },
      { k: 'hagyma', a: '½ fej' }, { k: 'szojaszosz', a: '2 ek' }, { k: 'paradicsomszosz', a: '2 ek ketchup' }, { k: 'cukor', a: '1 tk' }, { k: 'olaj', a: '2 ek' }, { k: 'ujhagyma', a: '2 szál', opt: true }],
    steps: [
      'A tésztát a csomagolás szerint előfőzöd vagy beáztatod, leszűröd, és egy kevés olajjal összeforgatod.',
      'A szószhoz a szójaszószt, a ketchupot, a cukrot és 1 ek Worcester-szószt (ha van) összekevered.',
      'Egy wokban vagy nagy serpenyőben erős lángon az olajon megpirítod a húst, hozzáadod a vékonyra vágott hagymát és a gyufaszálra vágott répát, 2 percig pirítod.',
      'Hozzáadod a falatnyira vágott káposztát, és még 2 percig pirítod, hogy roppanós maradjon.',
      'Beleteszed a tésztát, 1 percig hagyod piródni, majd ráöntöd a szószt, és 2 percig forgatod, amíg mindent bevon.',
      'Újhagymával (és ha van, pirított szezámmal, savanyított gyömbérrel) tálalod.'
    ]
  },
  {
    id: 'jp_miso_leves', name: 'Miso leves tofuval és wakaméval', cuisine: 'japan', country: 'JP', meal: ['reggeli', 'ebed', 'vacsora'], time: 15, servings: 4,
    desc: 'Könnyű, umamis japán leves miso pasztából, puha tofukockákkal, hínárral és újhagymával.',
    about: 'Japánban szinte minden étkezéshez, a reggelihez is jár egy tál miso leves. A miso erjesztett szójabab-paszta; a fehér (shiro) enyhe és édeskés, a vörös (aka) erősebb, sósabb.',
    tip: 'A misót soha ne forrald: a tűzről levéve keverd bele, így megmarad az íze és a jótékony baktériumai.',
    ing: [{ k: 'miso', a: '3–4 ek' }, { k: 'tofu', a: '20 dkg selyem- vagy natúr tofu' }, { k: 'nori', a: '1 lap (vagy 1 ek szárított wakame)' }, { k: 'ujhagyma', a: '2 szál' },
      { k: 'leveskocka', a: '8 dl dashi vagy enyhe zöldségalaplé' }, { k: 'gomba', a: '5 dkg', opt: true }],
    steps: [
      'Az alaplét egy lábasban épp forrásig melegíted. Ha van, a vékonyra szeletelt gombát 2 percig benne főzöd.',
      'A tofut 1 cm-es kockákra vágod, és óvatosan a levesbe csúsztatod. 1 percig melegíted.',
      'A wakamét (vagy a csíkokra tépett nori lapot) a levesbe teszed.',
      'Levéve a tűzről a misót egy szűrőben, a leves egy kevés levével feloldva belekevered.',
      'Felkarikázott újhagymával azonnal tálalod.'
    ]
  },

  // ================= INDONÉZ =================
  {
    id: 'id_nasi_goreng', name: 'Nasi goreng (indonéz sült rizs) tükörtojással', cuisine: 'indonez', country: 'ID', meal: ['ebed', 'vacsora', 'reggeli'], time: 25, servings: 2,
    desc: 'Édes szójaszószos, chilis-fokhagymás pirított rizs csirkével, a tetején tükörtojás, mellé uborka és paradicsom.',
    about: 'Indonézia nemhivatalos nemzeti étele: a tegnapi rizsből reggelire készül, de az utcai árusok éjjel is sütik. Sötét, karamelles ízét az édes szójaszósz (kecap manis) adja.',
    tip: 'Hideg, előző napi rizsből készítsd: a frissen főtt összeragad. Kecap manis helyett keverj össze 2 ek szójaszószt 1 ek mézzel.',
    ing: [{ k: 'rizs', a: '50 dkg főtt, kihűlt (kb. 20 dkg nyersből)' }, { k: 'csirkemell', a: '20 dkg', opt: true }, { k: 'tojas', a: '2 db + 1 a rizsbe' }, { k: 'hagyma', a: '1 kis fej (vagy 3 salottahagyma)' },
      { k: 'fokhagyma', a: '3 gerezd' }, { k: 'chilipaprika', a: '1–2 db' }, { k: 'szojaszosz', a: '3 ek (kecap manis vagy szójaszósz + méz)' }, { k: 'mez', a: '1 ek' }, { k: 'paradicsomszosz', a: '1 ek ketchup', opt: true },
      { k: 'uborka', a: '½ db' }, { k: 'paradicsom', a: '1 db' }, { k: 'olaj', a: '3 ek' }, { k: 'so', a: 'csipet' }],
    steps: [
      'A hagymát, a fokhagymát és a chilit mozsárban vagy aprítóban pépesíted (ez a bumbu fűszerpaszta).',
      'A szószhoz a szójaszószt és a mézet (és a ketchupot) összekevered.',
      'Egy wokban 2 ek olajon 1 percig pirítod a fűszerpasztát, amíg illatos. Hozzáadod a vékony csíkokra vágott csirkét, és 3–4 perc alatt átsütöd.',
      'A csirkét a wok szélére tolod, beleütsz egy tojást, és rántottának kevered.',
      'Hozzáadod a rizst, csomómentesre töröd, ráöntöd a szószt, és erős lángon 3–4 percig forgatod, amíg a rizs egyenletesen barna és kicsit megpirul.',
      'Közben a maradék olajon két tükörtojást sütsz. A rizst tányérra szeded, a tetejére teszed a tojást, mellé uborka- és paradicsomszeleteket.'
    ]
  },
  {
    id: 'id_mie_goreng', name: 'Mie goreng (indonéz pirított tészta)', cuisine: 'indonez', country: 'ID', meal: ['ebed', 'vacsora'], time: 25, servings: 2,
    desc: 'Édes-sós, kicsit csípős pirított tojásos tészta garnélával vagy csirkével, káposztával és újhagymával.',
    about: 'A mie goreng a kínai bevándorlók hatására lett az indonéz utcai konyha alapja. Minden sarkon kapható a kocsiról árult változattól (mie tek-tek) a családi vacsoráig.',
    tip: 'Készíts elő mindent, mielőtt nekiállsz: a wokban minden 1–2 perc alatt történik.',
    ing: [{ k: 'rizsteszta', a: '20 dkg tojásos wok tészta' }, { k: 'garnela', a: '15 dkg (vagy csirkemell)' }, { k: 'kaposzta', a: '10 dkg (vagy pak choi)' }, { k: 'tojas', a: '2 db' }, { k: 'fokhagyma', a: '3 gerezd' },
      { k: 'hagyma', a: '½ fej' }, { k: 'chilipaprika', a: '1 db' }, { k: 'szojaszosz', a: '3 ek' }, { k: 'mez', a: '1 ek' }, { k: 'ujhagyma', a: '2 szál' }, { k: 'olaj', a: '3 ek' }, { k: 'citrom', a: '1 lime', opt: true }],
    steps: [
      'A tésztát a csomagolás szerint megfőzöd, leszűröd, hideg vízzel leöblíted.',
      'Egy wokban az olajon 30 másodpercig pirítod a vékonyra vágott fokhagymát, hagymát és chilit.',
      'Hozzáadod a garnélát, 1–2 perc alatt rózsaszínre sütöd, majd a wok szélére tolod, és a tojásokat a közepébe ütve összekevered.',
      'Hozzáadod a felcsíkozott káposztát, 1 percig pirítod.',
      'Beleteszed a tésztát, ráöntöd a szójaszósz és a méz keverékét, és erős lángon 2 percig forgatod.',
      'Újhagymával, lime-cikkel és (ha van) pirított hagymával tálalod.'
    ]
  },
  {
    id: 'id_rendang', name: 'Rendang (szárazra főtt kókuszos marhacurry)', cuisine: 'indonez', country: 'ID', meal: ['ebed', 'vacsora'], time: 210, servings: 6,
    desc: 'Órákig kókusztejben főtt marhahús, amíg a lé teljesen el nem fő, és a hús sötét, karamellizált fűszerpasztát kap.',
    about: 'A rendang Nyugat-Szumátrán, a minangkabau nép konyhájában született, ahol ünnepeken és lakodalmakon szolgálják fel. A lassú, szárazra főzés eredetileg tartósításra szolgált; a TasteAtlas és sok nemzetközi szavazás a világ egyik legjobb ételének tartja.',
    tip: 'Az utolsó órában maradj mellette és kevergesd, mert ekkor könnyen leég, ahogy a kókuszolaj kiválik és a hús sütni kezd benne.',
    ing: [{ k: 'marha', a: '1 kg lapocka vagy lábszár' }, { k: 'kokusztej', a: '8 dl (2 doboz)' }, { k: 'hagyma', a: '2 fej (vagy 8 salottahagyma)' }, { k: 'fokhagyma', a: '5 gerezd' }, { k: 'gyomber', a: '5 cm' },
      { k: 'chilipaprika', a: '4–8 db (ízlés szerint)' }, { k: 'citrom', a: '1 lime' }, { k: 'cukor', a: '1 ek (barna)' }, { k: 'olaj', a: '3 ek' },
      { k: 'fuszerek', a: '2 szár citromfű, 1 tk kurkuma, 1 tk koriandermag, 1 fahéjrúd, 3 kaffirlime-levél, 2 szegfűszeg' }, { k: 'so', a: '1,5 tk' }, { k: 'rizs', a: 'tálaláshoz 30 dkg' }],
    steps: [
      'A fűszerpasztához a hagymát, a fokhagymát, a gyömbért, a chilit, a citromfű alsó részét, a kurkumát és a koriandert kevés vízzel pépesre turmixolod.',
      'A húst 4–5 cm-es kockákra vágod.',
      'Egy vastag aljú lábasban az olajon a pasztát 5 percig kevergetve pirítod, amíg illatos és az olaj elválik tőle.',
      'Hozzáadod a húst, a kókusztejet, a fahéjat, a szegfűszeget, a kaffirlime-leveleket és a sót. Felforralod, majd fedő nélkül, kis lángon főzöd, időnként megkeverve.',
      'Kb. 2 óra után a lé nagyon besűrűsödik, és kiválik belőle az olaj. Ettől kezdve gyakran kevergeted, és a hús a saját zsiradékában sül tovább, amíg sötétbarna, szinte száraz lesz (még 45–60 perc).',
      'A végén belekevered a cukrot és a lime levét. Jázmin rizzsel tálalod. Másnapra még finomabb.'
    ]
  },
  {
    id: 'id_gado_gado', name: 'Gado-gado (zöldségsaláta mogyorószósszal)', cuisine: 'indonez', country: 'ID', meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Párolt és nyers zöldségek, főtt tojás, krumpli és sült tofu, bőven leöntve sűrű, édes-csípős mogyorószósszal.',
    about: 'A gado-gado jelentése „keverék”: Jakarta utcáin minden árus a saját mogyorószószára büszke, amit mozsárban, a vevő szeme előtt kever ki. Vegetáriánusként is teljes, laktató étel.',
    tip: 'A mogyorószósz bármilyen pirított zöldséghez, grillcsirkéhez vagy saté nyárshoz is jó, érdemes dupla adagot készíteni.',
    ing: [{ k: 'magvak', a: '15 dkg pirított földimogyoró (vagy 4 ek mogyoróvaj)' }, { k: 'kokusztej', a: '2 dl' }, { k: 'szojaszosz', a: '2 ek' }, { k: 'mez', a: '1 ek' }, { k: 'citrom', a: '1 lime' },
      { k: 'fokhagyma', a: '1 gerezd' }, { k: 'chilipaprika', a: '1 db' }, { k: 'krumpli', a: '4 kis db' }, { k: 'tojas', a: '4 db' }, { k: 'tofu', a: '20 dkg' }, { k: 'zoldbab', a: '20 dkg' },
      { k: 'kaposzta', a: '15 dkg' }, { k: 'babcsira', a: '10 dkg', opt: true }, { k: 'uborka', a: '1 db' }, { k: 'olaj', a: '3 ek' }],
    steps: [
      'A szószhoz a mogyorót, a fokhagymát és a chilit aprítóban finomra őrlöd, majd a kókusztejjel, szójaszósszal, mézzel és a lime levével egy kis lábasban 3–4 perc alatt sűrűre főzöd. Ha túl sűrű, vízzel hígítod.',
      'A krumplit héjában puhára főzöd, meghámozod, karikázod. A tojásokat 9 perc alatt keményre főzöd, negyedeled.',
      'A zöldbabot és a csíkozott káposztát sós vízben 2–3 percig blansírozod (roppanós maradjon), hideg vízbe teszed. A babcsírát 30 másodpercre forrázod.',
      'A tofut kockákra vágod, szárazra itatod, és az olajon minden oldalán aranybarnára sütöd.',
      'Egy tálon elrendezed a krumplit, a zöldségeket, a szeletelt uborkát, a tofut és a tojást.',
      'Bőven leöntöd a langyos mogyorószósszal, és (ha van) pirított hagymával, garnélás chipsszel tálalod.'
    ]
  },
  {
    id: 'id_soto_ayam', name: 'Soto ayam (kurkumás csirkeleves)', cuisine: 'indonez', country: 'ID', meal: ['ebed', 'vacsora'], time: 70, servings: 4,
    desc: 'Aranysárga, citromfüves-gyömbéres csirkeleves rizstésztával, főtt tojással, babcsírával és lime-mal.',
    about: 'A soto ayam Jáva szigetének gyógyító levese, a betegeknek és a fáradt utazóknak egyaránt főzik. Minden tartománynak megvan a saját változata; a kurkuma adja a jellegzetes napsárga színét.',
    tip: 'A tálban rakd össze: tészta, csirke, tojás, csíra, és csak a végén öntsd rá a forró levest.',
    ing: [{ k: 'csirkecomb', a: '80 dkg (vagy fél csirke)' }, { k: 'rizsteszta', a: '15 dkg vékony rizstészta' }, { k: 'tojas', a: '4 db' }, { k: 'babcsira', a: '15 dkg' }, { k: 'hagyma', a: '1 fej' },
      { k: 'fokhagyma', a: '4 gerezd' }, { k: 'gyomber', a: '4 cm' }, { k: 'citrom', a: '2 lime' }, { k: 'ujhagyma', a: '2 szál' }, { k: 'zoldfuszer', a: 'koriander', opt: true },
      { k: 'fuszerek', a: '1,5 tk kurkuma, 2 szár citromfű, 3 kaffirlime-levél, 1 tk koriandermag' }, { k: 'olaj', a: '2 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A csirkét 2 liter vízben felforralod, a habját leszeded, és kis lángon 30 percig főzöd.',
      'Közben a hagymát, fokhagymát, gyömbért, kurkumát és koriandermagot kevés vízzel pasztává turmixolod, és az olajon 3–4 percig pirítod, amíg illatos.',
      'A pasztát a levesbe kevered a kettévágott, megtört citromfűvel és a kaffirlime-levelekkel. Még 20 percig főzöd. Sózod, borsozod.',
      'A csirkét kiveszed, lecsontozod, és a húsát szálaira tépkeded. A tojásokat keményre főzöd, a rizstésztát beáztatod vagy megfőzöd.',
      'Minden tálba teszel tésztát, csirkét, babcsírát és egy fél tojást, majd ráöntöd a forró, leszűrt levest.',
      'Újhagymával, korianderrel és lime-cikkel tálalod; aki szereti, chilivel csípősíti.'
    ]
  },
  {
    id: 'id_sate_ayam', name: 'Sate ayam (indonéz csirkenyárs édes szójás pácban)', cuisine: 'indonez', country: 'ID', meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Édes szójás-fokhagymás pácban érlelt, faszénen vagy grillserpenyőben sütött kis csirkenyársak mogyorószósszal.',
    about: 'Az indonéz saté a jávai utcai árusok füstös grillkocsijairól ismert; hosszú, keskeny parázstartón, legyezővel szítva sütik. A thai változattal ellentétben itt az édes szójaszósz (kecap manis) adja a fő ízt.',
    tip: 'A fa nyársakat sütés előtt fél órára áztasd vízbe, hogy ne égjenek meg.',
    ing: [{ k: 'csirkecomb', a: '60 dkg felső comb, csont nélkül' }, { k: 'szojaszosz', a: '4 ek' }, { k: 'mez', a: '2 ek' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'citrom', a: '1 lime' },
      { k: 'magvak', a: '10 dkg pirított földimogyoró (a szószhoz)' }, { k: 'kokusztej', a: '1,5 dl' }, { k: 'chilipaprika', a: '1 db' }, { k: 'uborka', a: '1 db' }, { k: 'hagyma', a: '1 lilahagyma' },
      { k: 'rizs', a: '25 dkg' }, { k: 'olaj', a: '2 ek' }, { k: 'fuszerek', a: '1 tk koriandermag' }],
    steps: [
      'A csirkét 2 cm-es kockákra vágod. A pácot összekevered: 3 ek szójaszósz, 1,5 ek méz, zúzott fokhagyma, őrölt koriander, 1 ek olaj, fél lime leve. A húst legalább 30 percig pácolod.',
      'A mogyorószószhoz a mogyorót a chilivel finomra őrlöd, és a kókusztejjel, a maradék szójaszósszal, mézzel és lime-lével 3 perc alatt sűrűre főzöd.',
      'A húst beáztatott fa nyársakra húzod.',
      'Forró grillen vagy grillserpenyőben 8–10 percig sütöd, forgatva és a maradék páccal kenegetve, amíg szép karamellizált.',
      'Az uborkát és a lilahagymát kockázva, kevés ecettel és cukorral savanyúságnak kevered.',
      'A nyársakat rizzsel, a mogyorószósszal és a savanyúsággal tálalod.'
    ]
  },

  // ================= INDIAI =================
  {
    id: 'in_butter_chicken', name: 'Butter chicken (vajas csirke)', cuisine: 'indiai', country: 'IN', meal: ['ebed', 'vacsora'], time: 60, servings: 4,
    desc: 'Joghurtos-fűszeres pácban sült csirke selymes, vajas-tejszínes, enyhén édes paradicsomszószban.',
    about: 'A murgh makhani az 1950-es években Delhiben, a Moti Mahal étteremben született, ahol a tandoori sütőben maradt csirkét paradicsomos vajszószban melegítették fel. Ma a világ egyik legkedveltebb indiai étele.',
    tip: 'A végén morzsolj bele egy kevés szárított görögszéna-levelet (kasuri methi): ez adja az éttermi ízt.',
    ing: [{ k: 'csirkecomb', a: '70 dkg felső comb, csont nélkül' }, { k: 'joghurt', a: '1,5 dl' }, { k: 'paradicsomszosz', a: '4 dl passata' }, { k: 'vaj', a: '5 dkg' }, { k: 'tejszin', a: '1,5 dl' },
      { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'gyomber', a: '3 cm' }, { k: 'magvak', a: '3 ek kesudió', opt: true }, { k: 'citrom', a: '½ db' }, { k: 'cukor', a: '1 tk' },
      { k: 'fuszerek', a: '2 tk garam masala, 1 tk kurkuma, 1 tk őrölt kömény, 1 tk kasmíri chili vagy pirospaprika, 1 tk kasuri methi' }, { k: 'rizs', a: '30 dkg basmati' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A csirkét falatnyi darabokra vágod, és összekevered a joghurttal, a fokhagyma és a gyömbér felével (reszelve), 1 tk garam masalával, a kurkumával, a chilivel, a citromlével és sóval. Legalább 1 órát pácolod.',
      'A csirkét tepsire teríted, és a sütő grill fokozatán (vagy forró serpenyőben) 10–12 percig sütöd, amíg foltosan megpirul.',
      'Közben egy lábasban a vaj felén megpárolod az apróra vágott hagymát, hozzáadod a maradék fokhagymát és gyömbért, a köményt és a maradék garam masalát, 1 percig pirítod.',
      'Hozzáadod a passatát, a kesudiót, a cukrot, és 15 percig főzöd. Botmixerrel selymesre turmixolod.',
      'Belekevered a tejszínt és a maradék vajat, majd a csirkét, és 5–10 percig a szószban főzöd. A végén ujjaid között szétmorzsolva belekevered a kasuri methit, és sóval ízesíted.',
      'Basmati rizzsel és naan kenyérrel tálalod.'
    ]
  },
  {
    id: 'in_chana_masala', name: 'Chana masala (fűszeres csicseriborsó-curry)', cuisine: 'indiai', country: 'IN', meal: ['ebed', 'vacsora'], time: 45, servings: 4,
    desc: 'Sűrű, savanykás-fűszeres paradicsomos csicseriborsó-curry gyömbérrel és korianderrel, hús nélkül.',
    about: 'Észak-India és Pakisztán népszerű utcai és otthoni étele; Pandzsábban sült kenyérrel (bhature) reggeliznek vele. Laktató, olcsó és teljesen vegán.',
    tip: 'Törj össze egy merőkanálnyi csicseriborsót a szószban: krémesebb és sűrűbb lesz.',
    ing: [{ k: 'csicseri', a: '2 konzerv (kb. 50 dkg lecsepegtetve)' }, { k: 'hagyma', a: '2 fej' }, { k: 'paradicsom', a: '3 db (vagy 3 dl passata)' }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'gyomber', a: '3 cm' },
      { k: 'chilipaprika', a: '1 db zöld' }, { k: 'citrom', a: '½ db' }, { k: 'zoldfuszer', a: 'friss koriander' }, { k: 'olaj', a: '3 ek' },
      { k: 'fuszerek', a: '1 tk római kömény (egész), 2 tk őrölt koriander, 1 tk kurkuma, 1 tk garam masala, 1 tk amchur vagy citromlé' }, { k: 'rizs', a: '25 dkg basmati', opt: true }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Az olajat felhevíted, és a római köménymagot 30 másodpercig pirítod, amíg sercegni kezd és illatos.',
      'Hozzáadod az apróra vágott hagymát, és 10 perc alatt aranybarnára pirítod (ez adja a szósz mélységét).',
      'Beleteszed a reszelt fokhagymát, gyömbért és a felaprított chilit, 1 percig pirítod, majd a koriandert, a kurkumát és a garam masala felét.',
      'Hozzáadod a felkockázott paradicsomot, és 8–10 percig főzöd, amíg szétesik és az olaj elválik tőle.',
      'Beleteszed a csicseriborsót és 2 dl vizet, sózod, és 15 percig főzöd. Egy kanálnyit összetörsz belőle, hogy sűrűbb legyen.',
      'A végén belekevered a maradék garam masalát és a citromlevet (vagy amchurt). Korianderrel, rizzsel vagy naannal tálalod.'
    ]
  },
  {
    id: 'in_dal_tadka', name: 'Dal tadka (vöröslencse fűszeres vajjal)', cuisine: 'indiai', country: 'IN', meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Krémesre főtt sárga- vagy vöröslencse, a tetejére forró, fűszeres-fokhagymás ghível (tadka) leöntve.',
    about: 'A dal az indiai konyha mindennapi alapja, szinte minden ebédnél ott van. A „tadka” a forró zsiradékban felpirított fűszerek, amit a végén sercegve öntenek a lencsére; ettől lesz az egész illatos.',
    tip: 'A tadkát a tálalás pillanatában öntsd rá, hogy hallani lehessen a sercegését.',
    ing: [{ k: 'lencse', a: '25 dkg vörös (vagy sárga hasított)' }, { k: 'hagyma', a: '1 fej' }, { k: 'paradicsom', a: '2 db' }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'gyomber', a: '2 cm' },
      { k: 'chilipaprika', a: '1–2 db szárított' }, { k: 'vaj', a: '3 dkg (vagy ghí)' }, { k: 'citrom', a: '½ db' }, { k: 'zoldfuszer', a: 'koriander' },
      { k: 'fuszerek', a: '1 tk kurkuma, 1 tk római kömény, ½ tk mustármag, 1 csipet asafoetida, ½ tk garam masala' }, { k: 'rizs', a: '25 dkg basmati' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A lencsét addig mosod, amíg a víz tiszta lesz, majd 8 dl vízzel, a kurkumával és egy kevés sóval felforralod. A habot leszeded, és 20 percig főzöd, amíg teljesen szétesik. Habverővel krémesre kevered.',
      'Egy serpenyőben a vaj felén megpárolod az apróra vágott hagymát, hozzáadod a reszelt gyömbért és a fokhagyma felét, majd a kockázott paradicsomot, és 5 percig főzöd. A lencséhez kevered.',
      'Sózod, belekevered a garam masalát és a citromlevet. Ha túl sűrű, forró vízzel lazítod: legyen levesesen krémes.',
      'A tadkához a maradék vajat egy kis serpenyőben erősen felhevíted, beleszórod a mustármagot és a köményt; amikor pattogni kezdenek, jön a szeletelt fokhagyma, a szárított chili és az asafoetida. Ha a fokhagyma aranyszínű, azonnal a lencsére öntöd.',
      'Korianderrel megszórod, és basmati rizzsel tálalod.'
    ]
  },
  {
    id: 'in_palak_paneer', name: 'Palak paneer (spenótos curry házi sajttal)', cuisine: 'indiai', country: 'IN', meal: ['ebed', 'vacsora'], time: 60, servings: 4,
    desc: 'Élénkzöld, krémes, fűszeres spenótszósz pirított friss sajtkockákkal. Házi paneerrel készül, tejből és citromból.',
    about: 'Az észak-indiai vegetáriánus konyha egyik legismertebb fogása. A paneer egy nem érlelt friss sajt, amit otthon is könnyű elkészíteni: forró tejet citrommal kicsapnak, és a túrót kinyomkodják.',
    tip: 'A spenótot csak 1 percre forrázd le, és azonnal hűtsd le jeges vízben: így marad szép zöld.',
    ing: [{ k: 'tej', a: '2 l (a paneerhez; vagy 25 dkg bolti paneer/halloumi)' }, { k: 'citrom', a: '2 db' }, { k: 'spenot', a: '50 dkg friss' }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '3 gerezd' },
      { k: 'gyomber', a: '2 cm' }, { k: 'chilipaprika', a: '1 zöld' }, { k: 'paradicsom', a: '1 db' }, { k: 'tejszin', a: '½ dl' }, { k: 'vaj', a: '3 dkg' },
      { k: 'fuszerek', a: '1 tk római kömény, 1 tk garam masala, ½ tk kurkuma, 1 tk kasuri methi' }, { k: 'olaj', a: '2 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A paneerhez a tejet felforralod, levéve a tűzről hozzáadod 2 citrom levét, és addig kevered, amíg a tej kicsapódik (sárgás savó és fehér túró). Egy konyharuhával bélelt szűrőn leszűröd, hideg vízzel átöblíted, a ruhát összecsavarva kinyomkodod, és egy lapos formában nehezékkel 30 percig préseled. Kockákra vágod.',
      'A spenótot forrásban lévő vízben 1 percig forrázod, jeges vízbe teszed, majd kinyomkodod, és a zöld chilivel és kevés vízzel simára turmixolod.',
      'A paneerkockákat olajon minden oldalukon aranybarnára sütöd, kiveszed.',
      'Ugyanabban a serpenyőben a vajon megpirítod a köményt, hozzáadod az apróra vágott hagymát, és puhára párolod. Jön a reszelt fokhagyma és gyömbér, a kurkuma, a garam masala és a kockázott paradicsom, 5 percig főzöd.',
      'Hozzáadod a spenótpürét, sózod, és 3–4 percig főzöd (ne tovább, hogy zöld maradjon). Belekevered a tejszínt és a kasuri methit.',
      'Beleforgatod a paneert, 2 percig melegíted. Naannal vagy rizzsel tálalod.'
    ]
  },
  {
    id: 'in_biryani', name: 'Csirke biryani (rétegezett fűszeres rizs)', cuisine: 'indiai', country: 'IN', meal: ['ebed', 'vacsora'], time: 110, servings: 6,
    desc: 'Fűszeres, joghurtos csirke és illatos basmati rizs rétegekben, pirított hagymával, mentával, fedő alatt párolva.',
    about: 'A biryani a mogul császárok udvari konyhájából származik, és Indiában szinte minden város saját változatot büszkélkedik (Haidarábád, Lakhnau, Kolkata). Ünnepi étel, amit lezárt fazékban, gőzben készre párolnak (dum).',
    tip: 'A rizst csak 70%-ig főzd elő: a gőzölés alatt fejeződik be, és szemenként külön marad.',
    ing: [{ k: 'csirkecomb', a: '1 kg comb, darabolva' }, { k: 'rizs', a: '50 dkg basmati' }, { k: 'joghurt', a: '2,5 dl' }, { k: 'hagyma', a: '3 fej' }, { k: 'fokhagyma', a: '5 gerezd' }, { k: 'gyomber', a: '4 cm' },
      { k: 'chilipaprika', a: '2 zöld' }, { k: 'zoldfuszer', a: '1–1 csokor menta és koriander' }, { k: 'citrom', a: '1 db' }, { k: 'vaj', a: '5 dkg (vagy ghí)' }, { k: 'tej', a: '½ dl', opt: true }, { k: 'olaj', a: '1 dl' },
      { k: 'fuszerek', a: '2 tk biryani vagy garam masala, 1 tk kurkuma, 1 tk chili, 4 kardamom, 4 szegfűszeg, 1 fahéjrúd, 2 babérlevél, egy csipet sáfrány' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A hagymát vékony félkarikákra vágod, és az olajon 15–20 perc alatt mélybarnára és ropogósra sütöd. Kiszeded, az olajat megtartod.',
      'A csirkét összekevered a joghurttal, a reszelt fokhagymával és gyömbérrel, a chilivel, a biryani masalával, a kurkumával, a citrom levével, a sült hagyma felével, egy marék apróra vágott mentával és korianderrel, sóval. Legalább 1 órát pácolod.',
      'A rizst 30 percre beáztatod. Bő, sós vízben a kardamommal, szegfűszeggel, fahéjjal és babérlevéllel 5–6 percig főzöd (még kemény a közepe), majd leszűröd.',
      'Egy vastag aljú lábasban 3 ek sült hagymás olajat felhevítesz, beleteszed a pácolt csirkét, és 10 percig közepes lángon főzöd.',
      'A csirkére teríted a rizst, megszórod a maradék sült hagymával, mentával és korianderrel, a langyos tejben feloldott sáfránnyal meglocsolod, és vajdarabkákat szórsz rá.',
      'Szorosan lefeded (fólia a fedő alá), 5 percig közepes, majd 25 percig nagyon kis lángon párolod. 10 percig pihenteted, és óvatosan, alulról felforgatva szeded. Raitával (joghurt, uborka, menta) tálalod.'
    ]
  },
  {
    id: 'in_aloo_gobi', name: 'Aloo gobi (fűszeres krumplis karfiol)', cuisine: 'indiai', country: 'IN', meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Kurkumás, köményes, gyömbéres serpenyős krumpli és karfiol, száraz curry formában, friss korianderrel.',
    about: 'Pandzsáb egyszerű, otthoni étele, amit chapati lepénnyel, kézzel esznek. Nevét a két fő hozzávalóról kapta: aloo (krumpli) és gobi (karfiol).',
    tip: 'Ne kevergesd túl sokat, hagyd a zöldségeket a serpenyő alján piródni: a pirult szélek adják az ízét.',
    ing: [{ k: 'krumpli', a: '50 dkg' }, { k: 'brokkoli', a: '1 fej karfiol' }, { k: 'hagyma', a: '1 fej' }, { k: 'paradicsom', a: '2 db' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'gyomber', a: '3 cm' },
      { k: 'chilipaprika', a: '1 zöld' }, { k: 'zoldfuszer', a: 'koriander' }, { k: 'olaj', a: '4 ek' }, { k: 'citrom', a: '½ db' },
      { k: 'fuszerek', a: '1 tk római kömény, 1 tk kurkuma, 2 tk őrölt koriander, 1 tk garam masala, ½ tk chili' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A krumplit meghámozod és 2 cm-es kockákra vágod, a karfiolt kisebb rózsákra szeded.',
      'Egy széles serpenyőben az olajon 30 másodpercig pirítod a köményt, majd hozzáadod az apróra vágott hagymát, és aranyszínűre pirítod.',
      'Beleteszed a reszelt gyömbért, fokhagymát és a chilit, majd a kurkumát, a koriandert és a chiliport, és fél percig kevergeted.',
      'Hozzáadod a krumplit, sózod, és 5 percig pirítod. Jön a karfiol és a kockázott paradicsom, összeforgatod.',
      'Lefeded, és kis-közepes lángon 15–20 percig párolod, néha óvatosan megforgatva, amíg a krumpli puha. Ha leragadna, egy kevés vizet adsz hozzá.',
      'Levéve a fedőt még 3–4 percig pirítod, megszórod garam masalával, csavarsz rá citromot, és korianderrel tálalod.'
    ]
  },
  {
    id: 'in_naan', name: 'Fokhagymás vajas naan', cuisine: 'indiai', country: 'IN', meal: ['ebed', 'vacsora'], time: 120, servings: 6,
    desc: 'Puha, buborékos joghurtos lepénykenyér serpenyőben sütve, fokhagymás-korianderes vajjal megkenve.',
    about: 'A naant Indiában a forró, agyagból készült tandoor kemence falára tapasztva sütik, ahol pillanatok alatt felhólyagosodik. Otthon egy nagyon forró öntöttvas serpenyő a legjobb pótlék.',
    tip: 'A serpenyő legyen nagyon forró, és sütéskor fedd le egy pillanatra: a gőztől fújódik fel a tészta.',
    ing: [{ k: 'liszt', a: '50 dkg' }, { k: 'joghurt', a: '1,5 dl' }, { k: 'tej', a: '1,5 dl langyos' }, { k: 'eleszto', a: '1 tasak szárított (7 g)' }, { k: 'cukor', a: '1 tk' },
      { k: 'olaj', a: '2 ek' }, { k: 'vaj', a: '6 dkg' }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'zoldfuszer', a: 'koriander', opt: true }, { k: 'so', a: '1 tk' }],
    steps: [
      'A langyos tejben elkevered az élesztőt és a cukrot, 10 percig állni hagyod, amíg habos.',
      'A lisztet a sóval összekevered, hozzáadod a joghurtot, az olajat és az élesztős tejet, és 8–10 percig sima, puha, kicsit ragadós tésztává dagasztod.',
      'Letakarva meleg helyen 1–1,5 órát kelesztesz, amíg a duplájára nő.',
      'A fokhagymát nagyon apróra vágod, és az olvasztott vajba kevered a korianderrel.',
      'A tésztát 8–10 részre osztod, mindegyiket kézzel vagy sodrófával könnycsepp alakú, fél centis lepénnyé nyújtod.',
      'Egy száraz öntöttvas serpenyőt nagyon forróra hevítesz, beleteszed a lepényt, és 1–2 percig sütöd, amíg felhólyagosodik és az alja foltos. Megfordítod, és még 1 percig sütöd. Azonnal megkened a fokhagymás vajjal, és ruhába csavarva melegen tartod.'
    ]
  },

  // ================= VIETNÁMI =================
  {
    id: 'vn_banh_mi', name: 'Bánh mì (vietnámi bagettszendvics)', cuisine: 'vietnami', country: 'VN', meal: ['ebed', 'vacsora', 'reggeli'], time: 45, servings: 4,
    desc: 'Ropogós bagett karamellizált citromfüves sertéshússal, gyorsan savanyított répával, uborkával, korianderrel és chilivel.',
    about: 'A francia gyarmati idők bagettje és a vietnámi ízek házassága; Saigon utcáin az 1950-es években vált népszerűvé. Ma a világ egyik legjobb szendvicsének tartják, és sokan a TasteAtlason is az elsők között szavazzák meg.',
    tip: 'A savanyított répát akár egy héttel előre is elkészítheted, a hűtőben eláll.',
    ing: [{ k: 'kenyer', a: '4 kis bagett (vagy 2 nagy)' }, { k: 'sertes', a: '40 dkg tarja vagy karaj' }, { k: 'repa', a: '2 db' }, { k: 'retek', a: '1 db jégcsapretek vagy 5 db hónapos', opt: true },
      { k: 'uborka', a: '1 db' }, { k: 'ecet', a: '1 dl rizsecet' }, { k: 'cukor', a: '3 ek' }, { k: 'halszosz', a: '2 ek' }, { k: 'szojaszosz', a: '1 ek' }, { k: 'fokhagyma', a: '3 gerezd' },
      { k: 'chilipaprika', a: '1–2 db' }, { k: 'zoldfuszer', a: '1 csokor koriander' }, { k: 'mustar', a: '4 ek majonéz' }, { k: 'olaj', a: '2 ek' }, { k: 'fuszerek', a: '1 szár citromfű (vagy citromhéj)' }],
    steps: [
      'A gyorssavanyúsághoz a répát (és a retket) gyufaszálra vágod, és 1 dl ecet, 1 dl víz, 2 ek cukor és 1 tk só keverékébe teszed. Legalább 30 percig állni hagyod.',
      'A húst nagyon vékony szeletekre vágod (félig fagyasztva könnyebb). A pácot összekevered: halszósz, szójaszósz, 1 ek cukor, zúzott fokhagyma, finomra vágott citromfű. A húst beleforgatod, 20 percig pácolod.',
      'Egy serpenyőt erősen felhevítesz, és az olajon a húst adagonként 2–3 perc alatt karamellizáltra sütöd.',
      'A bagetteket a sütőben 3–4 percig ropogósra melegíted, majd hosszában bevágod.',
      'A belsejüket megkened majonézzel, beleteszed a húst, a lecsepegtetett savanyú répát, az uborkacsíkokat, a koriandert és a vékonyra vágott chilit.',
      'Néhány csepp szójaszósszal meglocsolod, és azonnal tálalod.'
    ]
  },
  {
    id: 'vn_bun_cha', name: 'Bún chả (grillezett sertés rizstésztával)', cuisine: 'vietnami', country: 'VN', meal: ['ebed', 'vacsora'], time: 60, servings: 4,
    desc: 'Karamellizált húspogácsák és tarjaszeletek langyos, édes-savanykás halszószos mártásban, mellé rizstészta és sok friss zöld.',
    about: 'Hanoi déli étele: az utcákon délben mindenhonnan a faszénen sülő hús füstje száll. Világhírűvé akkor vált, amikor Anthony Bourdain és Barack Obama egy hanoi kifőzdében együtt ették.',
    tip: 'A mártogatósba tegyél vékony répa- és papayaszeleteket (papaya helyett jó a karalábé): azoktól lesz igazi.',
    ing: [{ k: 'daralthus', a: '40 dkg sertés' }, { k: 'sertes', a: '30 dkg tarja, vékony szeletek' }, { k: 'rizsteszta', a: '30 dkg vékony (vermicelli)' }, { k: 'halszosz', a: '6 ek' }, { k: 'cukor', a: '5 ek' },
      { k: 'ecet', a: '3 ek rizsecet' }, { k: 'citrom', a: '2 lime' }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'hagyma', a: '1 kis fej (vagy 2 salottahagyma)' }, { k: 'chilipaprika', a: '1–2 db' },
      { k: 'salata', a: '1 fej' }, { k: 'zoldfuszer', a: 'menta, koriander, thai bazsalikom' }, { k: 'repa', a: '1 db' }, { k: 'mez', a: '1 ek' }, { k: 'olaj', a: '1 ek' }],
    steps: [
      'A páchoz összekevered: 3 ek halszósz, 2 ek cukor, a méz, 2 gerezd zúzott fokhagyma, a reszelt hagyma, bors és 1 ek olaj. A felét a darált húshoz, a másik felét a tarjához keverd, és 30 percig pácolod.',
      'A darált húsból kis, lapos pogácsákat formázol.',
      'A mártáshoz 3 ek halszószt, 3 ek cukrot, az ecetet és 3 dl meleg vizet összekeversz, majd hozzáadod a lime levét, a maradék fokhagymát és a chilit. Beleteszed a vékonyra szeletelt répát. Legyen egyszerre édes, savanyú, sós.',
      'A rizstésztát a csomagolás szerint megfőzöd, hideg vízzel leöblíted, lecsepegteted.',
      'A húspogácsákat és a tarjaszeleteket forró grillen vagy grillserpenyőben mindkét oldalukon karamellizáltra sütöd (oldalanként 3–4 perc).',
      'Mindenki kap egy tál langyos mártást, beleteszi a forró húsokat, mellé egy tányér tésztát és egy tál salátát, friss fűszernövényeket. Tésztát és zöldet mártogatva eszik.'
    ]
  },
  {
    id: 'vn_goi_cuon', name: 'Gỏi cuốn (friss tavaszi tekercs garnélával)', cuisine: 'vietnami', country: 'VN', meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Áttetsző rizspapírba tekert garnéla, rizstészta, saláta és friss fűszernövények, mogyorós hoisin mártással.',
    about: 'A „saláta tekercs” Dél-Vietnam könnyű, nyers étele, nem sütik. A rizspapíron átlátszanak a rózsaszín garnélák és a zöld levelek: a szemnek is szól.',
    tip: 'A rizspapírt csak 2–3 másodpercig mártsd a langyos vízbe: a deszkán tovább puhul.',
    ing: [{ k: 'rizspapir', a: '12 lap' }, { k: 'garnela', a: '25 dkg főtt' }, { k: 'rizsteszta', a: '10 dkg vékony' }, { k: 'salata', a: '1 kis fej' }, { k: 'uborka', a: '1 db' }, { k: 'repa', a: '1 db', opt: true },
      { k: 'zoldfuszer', a: 'menta, koriander, thai bazsalikom' }, { k: 'magvak', a: '4 ek mogyoróvaj vagy pirított mogyoró' }, { k: 'szojaszosz', a: '2 ek (vagy hoisin)' }, { k: 'mez', a: '1 ek' },
      { k: 'citrom', a: '1 lime' }, { k: 'chilipaprika', a: '1 db', opt: true }, { k: 'fokhagyma', a: '1 gerezd' }],
    steps: [
      'A rizstésztát megfőzöd, hideg vízzel leöblíted. A garnélákat hosszában félbevágod. Az uborkát és a répát gyufaszálra vágod, a saláta leveleit megmosod.',
      'A mártáshoz a mogyoróvajat a szójaszósszal (vagy hoisinnal), mézzel, lime-lével, zúzott fokhagymával és annyi meleg vízzel kevered, hogy sűrűn folyós legyen. Szórd meg tört mogyoróval és chilivel.',
      'Egy széles tálba langyos vizet öntesz. Egy rizspapírt 2–3 másodpercig belemártasz, és nedves deszkára fekteted.',
      'Az alsó harmadára salátalevelet, egy kevés tésztát, zöldséget és fűszernövényt teszel. A közepére 3 fél garnélát fektetsz vágott felükkel lefelé.',
      'Az alját ráhajtod a töltelékre, behajtod az oldalait, és szorosan feltekered (a garnélák így kívülről átlátszanak).',
      'Nedves ruha alatt tartod tálalásig, és a mártással kínálod.'
    ]
  },
  {
    id: 'vn_thit_kho', name: 'Thịt kho tàu (karamellizált sertés tojással)', cuisine: 'vietnami', country: 'VN', meal: ['ebed', 'vacsora'], time: 100, servings: 4,
    desc: 'Kókuszvízben és halszószos karamellben lassan párolt sertéscomb vagy oldalas, főtt tojásokkal, sötét, fényes szaftban.',
    about: 'A vietnámi újév (Tết) ünnepi étele: nagy fazékban főzik, és napokig eszik. A karamell, a halszósz és a kókuszvíz édes-sós íze tipikusan dél-vietnámi.',
    tip: 'Ha nincs kókuszvíz, használj sima vizet egy evőkanál cukorral, vagy hígított kókusztejet.',
    ing: [{ k: 'sertes', a: '80 dkg oldalas vagy dagadó' }, { k: 'tojas', a: '6 db' }, { k: 'cukor', a: '3 ek' }, { k: 'halszosz', a: '4 ek' }, { k: 'szojaszosz', a: '1 ek' },
      { k: 'kokusztej', a: '5 dl kókuszvíz (vagy 1 dl kókusztej + 4 dl víz)' }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'hagyma', a: '2 salottahagyma' }, { k: 'chilipaprika', a: '1 db', opt: true },
      { k: 'rizs', a: '30 dkg' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A húst 4 cm-es kockákra vágod. Forrásban lévő vízben 3 percig főzöd, leszűröd és átöblíted (így tiszta lesz a szaft).',
      'A tojásokat keményre főzöd, meghámozod.',
      'Egy vastag aljú lábasban a cukrot 2 ek vízzel keverés nélkül mélybarna karamellé olvasztod.',
      'Azonnal beleteszed a húst, az apróra vágott hagymát és fokhagymát, és 3 percig forgatod, amíg a hús bevonódik a karamellel.',
      'Hozzáadod a halszószt, a szójaszószt, a kókuszvizet és annyi vizet, hogy épp ellepje. Beleteszed a tojásokat. Felforralod, a habot leszeded, majd fedő alatt kis lángon 1–1,5 órát párolod.',
      'A végén fedő nélkül sűrűsíted, amíg a szaft sötét és fényes. Borsozod, és rizzsel, savanyú zöldséggel tálalod.'
    ]
  },
  {
    id: 'vn_bo_luc_lac', name: 'Bò lúc lắc („rázott” marhahús)', cuisine: 'vietnami', country: 'VN', meal: ['ebed', 'vacsora'], time: 35, servings: 3,
    desc: 'Erős lángon, wokban rázva pirított marhakockák fokhagymás-szójás mázban, vízitorma- vagy rukkolaágyon, lime-os sós-borsos mártással.',
    about: 'A „rázott marha” a francia befolyás alatt született Dél-Vietnamban: steakhús, vaj és bors, de vietnámi pácban. A nevét a wok rázogatásáról kapta.',
    tip: 'Ne zsúfold túl a wokot: a hús süljön, ne főjön. Inkább két adagban dolgozz.',
    ing: [{ k: 'marha', a: '50 dkg hátszín vagy bélszín' }, { k: 'szojaszosz', a: '2 ek' }, { k: 'halszosz', a: '1 ek', opt: true }, { k: 'cukor', a: '1 tk' }, { k: 'fokhagyma', a: '4 gerezd' },
      { k: 'hagyma', a: '1 lilahagyma' }, { k: 'paprika', a: '1 db', opt: true }, { k: 'salata', a: '1 csomag rukkola vagy vízitorma' }, { k: 'paradicsom', a: '2 db' }, { k: 'vaj', a: '2 dkg' },
      { k: 'citrom', a: '2 lime' }, { k: 'olaj', a: '2 ek' }, { k: 'rizs', a: '25 dkg' }, { k: 'bors', a: '1 tk frissen tört' }, { k: 'so', a: '½ tk' }],
    steps: [
      'A húst 2,5 cm-es kockákra vágod, és összekevered a szójaszósszal, a halszósszal, a cukorral, 2 zúzott gerezd fokhagymával, borssal és 1 ek olajjal. 20 percig pácolod.',
      'A hagymát és a paprikát nagyobb darabokra vágod. A salátát egy tálra teríted, a paradicsomot karikázva rá.',
      'A mártáshoz egy kis tálban összekevered a sót, a frissen tört borsot és 2 lime levét.',
      'Egy wokot füstölésig hevítesz, beleteszed a maradék olajat és a hús felét egy rétegben. 1 percig hagyod piródni, majd a wokot rázva még 1–2 percig sütöd (közepesen átsült legyen). Kiszeded, és megismétled a többivel.',
      'A wokban a vajon 1 percig pirítod a hagymát, a paprikát és a maradék fokhagymát, majd visszateszed a húst, és még egyszer összerázod.',
      'A salátaágyra halmozod, és rizzsel, a lime-os sós-borsos mártással tálalod.'
    ]
  },
  {
    id: 'vn_pho_ga', name: 'Phở gà (vietnámi csirkés tésztaleves)', cuisine: 'vietnami', country: 'VN', meal: ['ebed', 'vacsora', 'reggeli'], time: 100, servings: 4,
    desc: 'Pirított hagymás-gyömbéres, csillagánizsos tiszta csirkeleves lapos rizstésztával, friss fűszerekkel és lime-mal.',
    about: 'A phở Észak-Vietnamban, Hanoi környékén született a 20. század elején, és ma a vietnámiak reggeli levese. A csirkés változat (phở gà) könnyebb, gyorsabban elkészül, mint a marhahúsos, mégis ugyanaz a jellegzetes, illatos alaplé.',
    tip: 'A hagymát és a gyömbért nyílt lángon vagy száraz serpenyőben égesd feketére kívülről: ez adja a leves mély, kicsit füstös ízét.',
    ing: [{ k: 'csirkecomb', a: '1 kg (vagy egy fél csirke)' }, { k: 'rizsteszta', a: '30 dkg lapos (pho) rizstészta' }, { k: 'hagyma', a: '2 fej' }, { k: 'gyomber', a: '6 cm' }, { k: 'halszosz', a: '3 ek' },
      { k: 'cukor', a: '1 ek' }, { k: 'babcsira', a: '15 dkg' }, { k: 'zoldfuszer', a: 'koriander, thai bazsalikom, menta' }, { k: 'ujhagyma', a: '3 szál' }, { k: 'citrom', a: '2 lime' }, { k: 'chilipaprika', a: '1–2 db' },
      { k: 'fuszerek', a: '3 csillagánizs, 1 fahéjrúd, 4 szegfűszeg, 1 tk koriandermag' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A hagymát félbevágod, a gyömbért hosszában kettévágod, és száraz serpenyőben vagy gázláng fölött mindegyiket kívül feketére égeted. A fűszereket száraz serpenyőben 1 percig pirítod.',
      'A csirkét 2,5 liter hideg vízben felforralod, a habját alaposan leszeded. Hozzáadod a hagymát, a gyömbért és a fűszereket (egy teafilterben vagy gézben), és kis lángon, gyöngyöztetve 1 órát főzöd.',
      'A csirkét kiveszed, a húsát szálaira tépkeded. A levest leszűröd, és halszósszal, cukorral, sóval ízesíted.',
      'A rizstésztát a csomagolás szerint beáztatod vagy megfőzöd, majd a tálakba osztod.',
      'A tésztára teszed a csirkét és a vékonyra szeletelt újhagymát, majd ráöntöd a forró levest.',
      'Külön tányéron kínálod a babcsírát, a friss fűszernövényeket, a lime-cikkeket és a chilit, mindenki maga teszi bele.'
    ]
  },

  // ================= KOREAI =================
  {
    id: 'kr_bibimbap', name: 'Bibimbap (koreai vegyes rizstál)', cuisine: 'koreai', country: 'KR', meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Rizs tetején külön-külön elkészített zöldségek, pirított darált hús, tükörtojás és csípős gochujang szósz, evés előtt összekeverve.',
    about: 'A bibimbap jelentése „kevert rizs”. Régen az újév előtti estén a maradékokból készítették, hogy ne vigyék át őket az új évbe. Ma Jeonju városa a fővárosa, ahol forró kőtálban (dolsot) szolgálják fel, ropogós rizskéreggel.',
    tip: 'A szép tálaláshoz a feltéteket színek szerint, körben rakd a rizsre, középre a tojással.',
    ing: [{ k: 'rizs', a: '35 dkg (rövid szemű)' }, { k: 'daralthus', a: '25 dkg marha' }, { k: 'spenot', a: '20 dkg friss' }, { k: 'repa', a: '2 db' }, { k: 'cukkini', a: '1 db' }, { k: 'gomba', a: '15 dkg' },
      { k: 'babcsira', a: '15 dkg' }, { k: 'tojas', a: '4 db' }, { k: 'gochujang', a: '3 ek' }, { k: 'szojaszosz', a: '3 ek' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'mez', a: '1 ek' },
      { k: 'olaj', a: '3 ek + 2 ek szezámolaj' }, { k: 'ecet', a: '1 ek' }, { k: 'fuszerek', a: '1 ek szezámmag' }, { k: 'kimchi', a: 'tálaláshoz', opt: true }],
    steps: [
      'A rizst megmosod, és kétszeres vízben puhára főzöd.',
      'A szószhoz a gochujangot összekevered 1 ek szezámolajjal, 1 tk mézzel, az ecettel, 1 ek vízzel és egy kevés szezámmaggal.',
      'A darált húst 1 ek szójaszósszal, 1 zúzott gerezd fokhagymával és a méz többi részével összekevered, és forró serpenyőben morzsásra, kicsit karamellesre sütöd.',
      'A zöldségeket külön-külön készíted: a spenótot és a babcsírát 1 percre leforrázod, kinyomkodod, egy kevés szezámolajjal, sóval, fokhagymával összekevered. A répát, a cukkinit és a gombát gyufaszálra vágod, és egyenként, kevés olajon, sóval 2–3 perc alatt megpirítod.',
      'Négy tükörtojást sütsz, folyós sárgájával.',
      'A rizst tálakba szeded, rá körben a zöldségeket és a húst, középre a tojást. Szezámmal szórod, a gochujang szósszal és kimchivel tálalod. Evés előtt mindenki alaposan összekeveri a sajátját.'
    ]
  },
  {
    id: 'kr_bulgogi', name: 'Bulgogi (édes-szójás pácolt marhahús)', cuisine: 'koreai', country: 'KR', meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Papírvékony marhaszeletek körtés-szójás-szezámos pácban, erős lángon karamellizálva, salátalevélbe tekerve.',
    about: 'A bulgogi („tüzes hús”) Korea egyik legrégebbi étele, már a Goguryeo-korban grillezték. A páclében lévő reszelt körte nemcsak édesít, hanem puhítja is a húst.',
    tip: 'A húst fél órára tedd a fagyasztóba: így sokkal könnyebb papírvékonyra szeletelni.',
    ing: [{ k: 'marha', a: '60 dkg hátszín vagy felsál' }, { k: 'alma', a: '1 db körte vagy alma' }, { k: 'szojaszosz', a: '5 ek' }, { k: 'cukor', a: '2 ek (barna)' }, { k: 'fokhagyma', a: '4 gerezd' },
      { k: 'gyomber', a: '2 cm' }, { k: 'hagyma', a: '1 fej' }, { k: 'ujhagyma', a: '3 szál' }, { k: 'salata', a: '1 fej (tekeréshez)' }, { k: 'gochujang', a: '2 ek (ssamjang mártáshoz)', opt: true },
      { k: 'olaj', a: '1 ek + 2 ek szezámolaj' }, { k: 'fuszerek', a: '1 ek szezámmag' }, { k: 'rizs', a: '30 dkg' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A húst rostjaira merőlegesen papírvékonyra szeleteled.',
      'A pácot turmixolod: a hámozott körte, a szójaszósz, a cukor, a fokhagyma, a gyömbér, a szezámolaj és a bors. A húst a vékonyra szeletelt hagymával és az újhagyma felével együtt beleforgatod, és legalább 30 percig (vagy egy éjszakát) pácolod.',
      'A rizst megfőzöd.',
      'Egy nagy serpenyőt vagy grillserpenyőt füstölésig hevítesz, egy kevés olajat teszel bele, és a húst adagonként, egy rétegben 2–3 percig sütöd, amíg a szélei karamellizálódnak.',
      'A ssamjang mártáshoz a gochujangot egy kevés szójaszósszal, mézzel és szezámolajjal kevered.',
      'A húst szezámmal és a maradék újhagymával megszórod. Salátalevélbe tekerve, egy kanál rizzsel és mártással, kimchivel eszitek.'
    ]
  },
  {
    id: 'kr_yangnyeom', name: 'Koreai sült csirke (yangnyeom chikin)', cuisine: 'koreai', country: 'KR', meal: ['ebed', 'vacsora'], time: 60, servings: 4,
    desc: 'Kétszer sütött, üvegesen ropogós csirkeszárnyak és combfalatok ragacsos, édes-csípős gochujang mázban.',
    about: 'A koreai „chikin” a 70-es években, az amerikai sült csirke hatására született, és ma a koreai esti élet része: sörrel együtt eszik („chimaek”). A titka a dupla sütés és a burgonyakeményítős bunda.',
    tip: 'A második, rövidebb sütés forróbb olajban történjen: ettől lesz napokig ropogós a bunda, még a máz alatt is.',
    ing: [{ k: 'csirkecomb', a: '1 kg szárny és/vagy felső comb falatok' }, { k: 'liszt', a: '5 dkg + 5 dkg burgonya- vagy kukoricakeményítő' }, { k: 'gochujang', a: '3 ek' }, { k: 'paradicsomszosz', a: '2 ek ketchup' },
      { k: 'mez', a: '3 ek' }, { k: 'szojaszosz', a: '1 ek' }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'gyomber', a: '2 cm' }, { k: 'olaj', a: 'bő olaj sütéshez' }, { k: 'fuszerek', a: '1 ek szezámmag' },
      { k: 'ujhagyma', a: '2 szál' }, { k: 'so', a: '1 tk' }, { k: 'bors', a: '½ tk' }],
    steps: [
      'A csirkét sóval, borssal és a reszelt gyömbér felével összeforgatod, 20 percig állni hagyod.',
      'A lisztet és a keményítőt összekevered, és annyi hideg vízzel, hogy sűrű palacsintatészta-állagú legyen, bundát keversz. A csirkét beleforgatod.',
      'Bő, 165 °C-os olajban adagonként 8–10 percig sütöd, amíg átsül. Rácsra szeded, 5 percig pihenteted.',
      'Az olajat 185 °C-ra hevíted, és a csirkét másodszor is kisütöd, 2–3 percig, amíg üvegesen ropogós és mélyaranyszínű.',
      'A mázhoz egy nagy serpenyőben 1 ek olajon 30 másodpercig pirítod a zúzott fokhagymát és a maradék gyömbért, majd hozzáadod a gochujangot, a ketchupot, a mézet és a szójaszószt, és 1–2 percig főzöd, amíg buborékos és fényes.',
      'Levéve a tűzről beleforgatod a csirkét, megszórod szezámmal és újhagymával. Savanyított retekkel vagy káposztasalátával tálalod.'
    ]
  },
  {
    id: 'kr_kimchi_jjigae', name: 'Kimchi jjigae (kimchis raguleves)', cuisine: 'koreai', country: 'KR', meal: ['ebed', 'vacsora'], time: 35, servings: 3,
    desc: 'Csípős, savanykás, gőzölgő leves érett kimchivel, sertéshússal és puha tofuval, rizzsel.',
    about: 'A koreai háztartások leggyakoribb levese: akkor főzik, amikor a kimchi már túl savanyú ahhoz, hogy magában egyék. Az érettebb kimchi jobb levest ad.',
    tip: 'A kimchi levét is öntsd bele: abban van a legtöbb íz.',
    ing: [{ k: 'kimchi', a: '30 dkg érett + 1 dl leve' }, { k: 'sertes', a: '20 dkg tarja vagy dagadó (vagy bacon)' }, { k: 'tofu', a: '30 dkg' }, { k: 'hagyma', a: '½ fej' }, { k: 'fokhagyma', a: '2 gerezd' },
      { k: 'gochujang', a: '1 ek' }, { k: 'szojaszosz', a: '1 ek' }, { k: 'cukor', a: '1 tk' }, { k: 'ujhagyma', a: '2 szál' }, { k: 'olaj', a: '1 ek szezámolaj' }, { k: 'leveskocka', a: '5 dl alaplé vagy víz' },
      { k: 'rizs', a: '20 dkg' }, { k: 'orolt_paprika', a: '1 tk csípős (gochugaru)', opt: true }],
    steps: [
      'A húst vékony, falatnyi szeletekre, a kimchit és a hagymát nagyobb darabokra vágod.',
      'Egy lábasban a szezámolajon 3 percig pirítod a húst, majd hozzáadod a kimchit, és még 3–4 percig pirítod, amíg kicsit megpuhul és illatos.',
      'Hozzáadod a hagymát, a fokhagymát, a gochujangot, a cukrot és a pirospaprikát, és 1 percig keverd.',
      'Felöntöd a kimchi levével és az alaplével, és fedő alatt 15 percig főzöd.',
      'A tofut vastag szeletekre vágva a levesbe csúsztatod, és még 5 percig főzöd. Szójaszósszal ízesíted.',
      'Felkarikázott újhagymával megszórva, forrón, a lábasban viszed az asztalra, külön tál rizzsel.'
    ]
  },
  {
    id: 'kr_japchae', name: 'Japchae (pirított üvegtészta zöldségekkel)', cuisine: 'koreai', country: 'KR', meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Rugalmas édesburgonya-üvegtészta színes zöldségekkel, marhacsíkokkal, édes szójás-szezámos szósszal összeforgatva.',
    about: 'A japchae eredetileg a királyi udvar ünnepi étele volt, a 17. században egy király kedvéért készítették el először. Ma minden koreai ünnepi asztalon ott van, melegen és hidegen is eszik.',
    tip: 'Ha nem kapsz édesburgonya-üvegtésztát (dangmyeon), a vékony rizstészta vagy üvegtészta is jó, csak rövidebb ideig főzd.',
    ing: [{ k: 'rizsteszta', a: '25 dkg üvegtészta (dangmyeon)' }, { k: 'marha', a: '20 dkg vékony csíkok', opt: true }, { k: 'spenot', a: '15 dkg' }, { k: 'repa', a: '1 db' }, { k: 'paprika', a: '1 db' },
      { k: 'hagyma', a: '1 fej' }, { k: 'gomba', a: '15 dkg' }, { k: 'tojas', a: '1 db', opt: true }, { k: 'szojaszosz', a: '5 ek' }, { k: 'cukor', a: '2 ek' }, { k: 'fokhagyma', a: '3 gerezd' },
      { k: 'olaj', a: '2 ek + 3 ek szezámolaj' }, { k: 'fuszerek', a: '1 ek szezámmag' }],
    steps: [
      'A szószhoz összekevered a szójaszószt, a cukrot, 2 ek szezámolajat és a zúzott fokhagymát. A marhacsíkokat 2 ek szósszal bepácolod.',
      'A tésztát a csomagolás szerint (kb. 6 perc) megfőzöd, leszűröd, hideg vízzel leöblíted, és ollóval kétszer-háromszor átvágod. 1 ek szezámolajjal összeforgatod.',
      'A spenótot 30 másodpercre leforrázod, kinyomkodod.',
      'A répát, a paprikát, a hagymát és a gombát vékony csíkokra vágod, és egyenként, kevés olajon, enyhén sózva 1–2 perc alatt roppanósra pirítod. A húst is megpirítod. Ha teszel bele tojást, vékony omlettet sütsz, és csíkokra vágod.',
      'Egy nagy serpenyőben vagy tálban mindent összeforgatsz a tésztával és a maradék szósszal, kézzel vagy fogóval, amíg a tészta egyenletesen fényes és barnás.',
      'Szezámmaggal megszórva melegen vagy szobahőmérsékleten tálalod.'
    ]
  },
  {
    id: 'kr_pajeon', name: 'Pajeon (újhagymás koreai palacsinta)', cuisine: 'koreai', country: 'KR', meal: ['ebed', 'vacsora'], time: 30, servings: 3,
    desc: 'Ropogós szélű, vékony palacsinta egész szál újhagymával (és garnélával), szójás-ecetes mártással.',
    about: 'Koreában esős napokon hagyomány pajeont sütni: azt mondják, a sistergő olaj hangja az eső kopogására emlékeztet. Rizsborral (makgeolli) isszák mellé.',
    tip: 'A tészta jéghideg vízzel készüljön, és ne keverd sokáig: így lesz ropogós.',
    ing: [{ k: 'ujhagyma', a: '2 csokor (kb. 12 szál)' }, { k: 'liszt', a: '15 dkg' }, { k: 'tojas', a: '1 db' }, { k: 'garnela', a: '15 dkg', opt: true }, { k: 'chilipaprika', a: '1 db', opt: true },
      { k: 'szojaszosz', a: '3 ek' }, { k: 'ecet', a: '2 ek' }, { k: 'cukor', a: '1 tk' }, { k: 'olaj', a: '5 ek' }, { k: 'fuszerek', a: '1 tk szezámmag' }, { k: 'so', a: '½ tk' }],
    steps: [
      'Az újhagymát a serpenyő átmérőjének megfelelő hosszúságúra vágod, a vastagabb fehér részeket hosszában félbe.',
      'A lisztet a sóval, a tojással és 2,2 dl jéghideg vízzel épp csak csomómentesre kevered.',
      'A mártáshoz a szójaszószt, az ecetet, a cukrot, a szezámmagot és egy kevés chilit összekevered.',
      'Egy nagy serpenyőben 2 ek olajat felhevítesz, belefekteted az újhagyma felét egy rétegben, rá a garnélát és a chilikarikákat, majd ráöntöd a tészta felét, hogy épp összefogja.',
      'Közepes-erős lángon 4 percig sütöd, amíg az alja aranybarna és ropogós, majd megfordítod, a széle mellé még 1 ek olajat öntesz, és még 3–4 percig sütöd, közben a lapáttal kicsit lenyomod.',
      'Ugyanígy sütöd a másodikat is. Négyzetekre vágva, a mártással azonnal tálalod.'
    ]
  },

  // ================= KÍNAI (klasszikusok) =================
  {
    id: 'cn_jiaozi', name: 'Jiaozi (kínai főtt húsos gombóc)', cuisine: 'kinai', country: 'CN', meal: ['ebed', 'vacsora'], time: 90, servings: 4,
    desc: 'Vékony tésztájú, sertéshúsos-káposztás-gyömbéres gombócok vízben főzve, ecetes-szójás mártással.',
    about: 'Kínában a holdújév éjszakáján az egész család együtt hajtogatja a jiaozit, mert az alakjuk a régi aranyrudakra emlékeztet, és szerencsét hoz. Észak-Kínában hétköznap is főétel.',
    tip: 'Főzéskor háromszor öntsd le egy pohár hideg vízzel a lobogó vizet: így a tészta nem reped szét, a töltelék viszont átfő.',
    ing: [{ k: 'liszt', a: '30 dkg' }, { k: 'daralthus', a: '35 dkg sertés' }, { k: 'kaposzta', a: '25 dkg kínai kel' }, { k: 'ujhagyma', a: '3 szál' }, { k: 'gyomber', a: '3 cm' }, { k: 'fokhagyma', a: '2 gerezd' },
      { k: 'szojaszosz', a: '3 ek + mártáshoz' }, { k: 'ecet', a: '3 ek (kínai fekete vagy balzsamecet)' }, { k: 'olaj', a: '1 ek szezámolaj' }, { k: 'chilipaprika', a: 'chiliolaj', opt: true }, { k: 'so', a: '½ tk' }, { k: 'bors', a: '¼ tk fehér' }],
    steps: [
      'A lisztet egy csipet sóval és kb. 1,5 dl hideg vízzel sima tésztává gyúrod, és letakarva 30 percig pihenteted.',
      'A kínai kelt nagyon apróra vágod, megsózod, 10 perc múlva alaposan kinyomkodod.',
      'A darált húshoz a szójaszószt, a reszelt gyömbért és fokhagymát, a fehér borsot és 3 ek vizet keversz, és egy irányba addig kevered, amíg ragacsos. Hozzáadod a kelt, az apróra vágott újhagymát és a szezámolajat.',
      'A tésztát hengerré sodrod, 30–35 kis darabra vágod, és mindegyiket vékony, 8 cm-es koronggá nyújtod (a széle vékonyabb, mint a közepe).',
      'A korong közepére egy teáskanál tölteléket teszel, félbehajtod, és a széleket szorosan összenyomod, félholdat vagy kis tasakot formázva.',
      'Lobogó vízben főzöd; amikor újra felforr, öntesz bele egy pohár hideg vizet, és ezt kétszer megismétled. Ha harmadszor is feljönnek, kész. Ecetes-szójás-chiliolajos mártással tálalod.'
    ]
  },
  {
    id: 'cn_yuxiang_qiezi', name: 'Yúxiāng qiézi („halillatú” padlizsán)', cuisine: 'kinai', country: 'CN', meal: ['ebed', 'vacsora'], time: 35, servings: 3,
    desc: 'Selymesre sült padlizsán édes-savanyú-csípős, fokhagymás-gyömbéres szecsuáni szószban, opcionálisan darált hússal.',
    about: 'A szecsuáni „yúxiāng” (halillatú) ízesítésben nincs hal: a nevét azért kapta, mert a halak főzésénél használt fűszereket (fokhagyma, gyömbér, chili, ecet, cukor) használja. Szecsuán egyik legismertebb ízvilága.',
    tip: 'A padlizsánt kevés olajon, előbb sütőben vagy mikróban elősütve is elkészítheted, így sokkal kevesebb olajat szív be.',
    ing: [{ k: 'padlizsan', a: '2 db (kb. 60 dkg)' }, { k: 'daralthus', a: '10 dkg sertés', opt: true }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'gyomber', a: '3 cm' }, { k: 'ujhagyma', a: '3 szál' },
      { k: 'chilipaprika', a: '1–2 db (vagy 1 ek chilibab-paszta)' }, { k: 'szojaszosz', a: '2 ek' }, { k: 'ecet', a: '2 ek (kínai fekete vagy balzsam)' }, { k: 'cukor', a: '1,5 ek' },
      { k: 'liszt', a: '1 tk keményítő' }, { k: 'olaj', a: '5 ek' }, { k: 'rizs', a: '20 dkg' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A padlizsánt ujjnyi vastag, 7–8 cm hosszú hasábokra vágod, megsózod, és 15 percig állni hagyod. Utána szárazra törlöd.',
      'A szószhoz összekevered a szójaszószt, az ecetet, a cukrot, a keményítőt és 4 ek vizet.',
      'Egy wokban 4 ek olajat felhevítesz, és a padlizsánt 6–8 perc alatt, forgatva puhára és aranybarnára sütöd. Kiszeded.',
      'A maradék olajon 1 percig pirítod a darált húst (ha teszel bele), majd az apróra vágott fokhagymát, gyömbért, az újhagyma fehér részét és a chilit (vagy chilibab-pasztát), amíg illatos.',
      'Visszateszed a padlizsánt, ráöntöd a szószt, és 1–2 percig forgatod, amíg a szósz besűrűsödik és fényesen bevonja.',
      'Az újhagyma zöldjével megszórva, rizzsel tálalod.'
    ]
  },
  {
    id: 'cn_hong_shao_rou', name: 'Hóng shāo ròu (vörösen párolt sertéshas)', cuisine: 'kinai', country: 'CN', meal: ['ebed', 'vacsora'], time: 120, servings: 4,
    desc: 'Karamellizált cukorban, szójaszószban és rizsborban lassan párolt, omlós sertésdagadó fényes, mahagóni színű mázzal.',
    about: 'Hunan és Sanghaj is a sajátjának vallja; Mao Ce-tung kedvenc ételeként is emlegetik. A „vörösre párolás” a kínai konyha alaptechnikája: a karamell és a sötét szójaszósz adja a csillogó, vörösesbarna színt.',
    tip: 'Ha nem találsz rizsbort, jó a száraz sherry vagy egy száraz fehérbor is.',
    ing: [{ k: 'sertes', a: '80 dkg bőrös dagadó (sertéshas)' }, { k: 'cukor', a: '3 ek' }, { k: 'szojaszosz', a: '4 ek (fele sötét, ha van)' }, { k: 'bor', a: '1 dl rizsbor vagy száraz sherry' },
      { k: 'gyomber', a: '4 cm' }, { k: 'ujhagyma', a: '4 szál' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'fuszerek', a: '2 csillagánizs, 1 fahéjrúd, 2 babérlevél' }, { k: 'olaj', a: '1 ek' },
      { k: 'rizs', a: '25 dkg' }, { k: 'brokkoli', a: 'pak choi vagy brokkoli tálaláshoz', opt: true }],
    steps: [
      'A húst 3 cm-es kockákra vágod, hideg vízben felforralod, 3 percig főzöd, majd leszűröd és átöblíted.',
      'Egy wokban vagy lábasban az olajon a cukrot kis lángon, keverés nélkül sötét borostyánszínű karamellé olvasztod.',
      'Beleteszed a húst, és 2–3 percig forgatod, amíg minden oldala bevonódik a karamellel.',
      'Hozzáadod a gyömbérszeleteket, az újhagymát, a fokhagymát, a csillagánizst, a fahéjat és a babérlevelet. Felöntöd a rizsborral, a szójaszósszal és annyi forró vízzel, hogy épp ellepje.',
      'Felforralod, majd fedő alatt, nagyon kis lángon 1,5 órát párolod, amíg a hús omlós.',
      'A végén fedő nélkül, erős lángon, folyamatosan forgatva sűrű, ragacsos mázzá forralod a szaftot. Rizzsel és párolt zöldséggel tálalod.'
    ]
  },
  {
    id: 'cn_dan_dan', name: 'Dan dan tészta (csípős szecsuáni tészta)', cuisine: 'kinai', country: 'CN', meal: ['ebed', 'vacsora'], time: 25, servings: 2,
    desc: 'Tészta szezámos-chiliolajos, szecsuáni borsos szószban, ropogósra pirított darált hússal és zöldséggel.',
    about: 'Csengtu utcai étele: régen a vállukon hordozott rúddal (dan) járták az árusok az utcákat, erről kapta a nevét. Kis tálban, falatnyi adagban árulták, a szecsuáni bors zsibbasztó csípősségével.',
    tip: 'A szecsuáni borsot szárazon pirítsd meg, és törd össze frissen: ettől lesz a jellegzetes, zsibbasztó íz.',
    ing: [{ k: 'teszta', a: '20 dkg vékony búzatészta (vagy spagetti)' }, { k: 'daralthus', a: '15 dkg sertés' }, { k: 'tahini', a: '2 ek (vagy mogyoróvaj)' }, { k: 'szojaszosz', a: '3 ek' }, { k: 'ecet', a: '1 ek fekete vagy balzsam' },
      { k: 'chilipaprika', a: '2 ek chiliolaj' }, { k: 'cukor', a: '1 tk' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'spenot', a: '1 marék (vagy pak choi)' }, { k: 'ujhagyma', a: '2 szál' },
      { k: 'magvak', a: '2 ek pirított mogyoró', opt: true }, { k: 'olaj', a: '1 ek' }, { k: 'fuszerek', a: '1 tk szecsuáni bors' }],
    steps: [
      'A szecsuáni borsot száraz serpenyőben 1 percig pirítod, majd mozsárban finomra töröd.',
      'A szószhoz tálanként elosztva összekevered a tahinit, 2 ek szójaszószt, az ecetet, a chiliolajat, a cukrot, a zúzott fokhagymát, a szecsuáni bors felét és 2 ek forró vizet.',
      'Egy serpenyőben az olajon erős lángon a darált húst morzsásra és ropogósra pirítod, a végén 1 ek szójaszósszal meglocsolod.',
      'A tésztát a csomagolás szerint megfőzöd, az utolsó percben a zöldséget is beledobod.',
      'A tésztát és a zöldséget leszűröd, és a szószos tálakba osztod. A tetejére teszed a húst, az apróra vágott újhagymát, a tört mogyorót és a maradék szecsuáni borsot.',
      'Evés előtt alaposan összekevered.'
    ]
  }
]);

App.HARD_RECIPES = (App.HARD_RECIPES || []).concat(['jp_gyoza', 'id_rendang', 'in_biryani', 'in_palak_paneer', 'in_naan', 'kr_yangnyeom', 'cn_jiaozi', 'vn_goi_cuon', 'vn_pho_ga']);
