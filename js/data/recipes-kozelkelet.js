// V6 – Közel-Kelet: török és libanoni konyha.
// Saját szöveg; a TasteAtlas toplistái alapján válogatva, magyar boltokból elkészíthető formában.
window.App = window.App || {};

App.RECIPES = (App.RECIPES || []).concat([
  // ================= TÖRÖK =================
  {
    id: 'tr_menemen', name: 'Menemen (török paradicsomos-paprikás tojás)', cuisine: 'torok', country: 'TR', meal: ['reggeli', 'ebed', 'vacsora'], time: 20, servings: 2,
    desc: 'Olívaolajon puhára párolt zöldpaprika és érett paradicsom, beleütött, lágyan kevert tojással, pirított kenyérrel.',
    about: 'A török reggeli (kahvaltı) egyik főszereplője, a lecsós rántotta rokona. Örök vita tárgya Törökországban, hogy kell-e bele hagyma; Isztambulban általában nem teszik bele.',
    tip: 'A tojást csak néhányszor keverd át, hogy krémes, szaftos maradjon: kenyérrel tunkolva eszik.',
    ing: [{ k: 'tojas', a: '4 db' }, { k: 'paprika', a: '2 db zöld (hegyes vagy TV)' }, { k: 'paradicsom', a: '3 db érett' }, { k: 'hagyma', a: '½ fej', opt: true }, { k: 'chilipaprika', a: 'pul biber (chilipehely)', opt: true },
      { k: 'feta', a: '5 dkg', opt: true }, { k: 'olaj', a: '3 ek olívaolaj (vagy vaj)' }, { k: 'kenyer', a: 'tálaláshoz' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A paprikát vékony karikákra vágod (ha teszel bele, a hagymát is apróra). A paradicsomot meghámozod és apróra kockázod vagy lereszeled.',
      'Egy kisebb serpenyőben (török módra kétfülű sahan) az olajon 5 percig párolod a paprikát (és a hagymát), amíg megpuhul.',
      'Hozzáadod a paradicsomot, sózod, és 5–7 percig főzöd, amíg a leve nagy része elpárolog és szaftos szósz lesz.',
      'Beleütöd a tojásokat, és egy fakanállal csak 2–3-szor, lazán átkevered, hogy sárga-fehér csíkos maradjon.',
      'Levéve a tűzről, amikor a tojás még épp krémes, megszórod pul biberrel és morzsolt fetával. A serpenyőben, friss kenyérrel tálalod.'
    ]
  },
  {
    id: 'tr_mercimek', name: 'Mercimek çorbası (török vöröslencse-krémleves)', cuisine: 'torok', country: 'TR', meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Selymes, narancssárga vöröslencse-krémleves kömény- és mentás-paprikás vajjal, citromcikkel.',
    about: 'Törökországban minden lokanta (kifőzde) ezzel kezdi a napot, és a ramadán böjt megtörésekor is gyakran ez az első fogás. Olcsó, laktató és gyorsan elkészül.',
    tip: 'A tálaláshoz öntött pirospaprikás-mentás vaj és a frissen facsart citrom teszi különlegessé: ne hagyd ki.',
    ing: [{ k: 'lencse', a: '25 dkg vörös' }, { k: 'hagyma', a: '1 fej' }, { k: 'repa', a: '1 db' }, { k: 'krumpli', a: '1 kis db' }, { k: 'paradicsomszosz', a: '1 ek sűrített paradicsom' },
      { k: 'leveskocka', a: '1,2 l alaplé' }, { k: 'vaj', a: '3 dkg' }, { k: 'olaj', a: '2 ek' }, { k: 'citrom', a: '1 db' }, { k: 'orolt_paprika', a: '1 tk' },
      { k: 'fuszerek', a: '1 tk őrölt kömény, 1 tk szárított menta, chilipehely' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A lencsét addig mosod, amíg a víz tiszta lesz.',
      'Egy lábasban az olajon megpárolod az apróra vágott hagymát, hozzáadod a reszelt répát és a kockázott krumplit, 3 percig párolod, majd belekevered a sűrített paradicsomot és a köményt.',
      'Hozzáadod a lencsét és az alaplét, felforralod, és fedő alatt 20–25 percig főzöd, amíg minden teljesen szétfő.',
      'Botmixerrel selymesre turmixolod, sózod, borsozod. Ha túl sűrű, egy kevés forró vízzel hígítod.',
      'Egy kis serpenyőben felolvasztod a vajat, belekevered a pirospaprikát, a szárított mentát és a chilipelyhet, és fél percig sercegteted.',
      'A levest tányérokba mered, meglocsolod a fűszeres vajjal, és bő citromcikkel, pirított kenyérrel tálalod.'
    ]
  },
  {
    id: 'tr_karniyarik', name: 'Karnıyarık (darált húsos töltött padlizsán)', cuisine: 'torok', country: 'TR', meal: ['ebed', 'vacsora'], time: 75, servings: 4,
    desc: 'Puhára sült, középen felhasított padlizsánok fűszeres darált húsos-paradicsomos töltelékkel, sütőben sütve.',
    about: 'A neve „felhasított has”: a puhára sült padlizsán közepét felvágják és megtöltik. Az oszmán palotakonyhából került a török otthonokba, és nyáron hetente előkerül, rizspiláffal és joghurttal.',
    tip: 'A padlizsánt csíkosan hámozd meg (egy csík héj, egy csík hámozott): így nem esik szét, mégis puha lesz.',
    ing: [{ k: 'padlizsan', a: '4 közepes db' }, { k: 'daralthus', a: '35 dkg (marha vagy bárány)' }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'paprika', a: '2 db zöld (hegyes)' },
      { k: 'paradicsom', a: '3 db' }, { k: 'paradicsomszosz', a: '1 ek sűrített paradicsom' }, { k: 'zoldfuszer', a: 'petrezselyem' }, { k: 'olaj', a: '6 ek' }, { k: 'joghurt', a: 'tálaláshoz' },
      { k: 'rizs', a: '20 dkg (piláfhoz)', opt: true }, { k: 'fuszerek', a: '1 tk pul biber vagy pirospaprika, ½ tk kömény' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A padlizsánokat csíkosan meghámozod, megsózod, és 15 percig állni hagyod. Szárazra törlöd.',
      'Olajjal megkened, és egy tepsiben 200 °C-on 25 percig sütöd, félidőben megforgatva, amíg teljesen megpuhul (vagy serpenyőben körbesütöd).',
      'A töltelékhez az olajon megpárolod az apróra vágott hagymát, hozzáadod a darált húst, morzsásra pirítod, majd a fokhagymát, az apróra vágott paprika felét és 2 kockázott paradicsomot. Belekevered a fűszereket, a sűrített paradicsom felét, sót, borsot, és 8–10 percig főzöd. A végén petrezselymet keversz bele.',
      'A padlizsánokat egy tepsibe fekteted, egy kanállal a közepüket hosszában felhasítod, és kicsit szétnyomod, hogy legyen helye a töltelékre.',
      'Megtöltöd a húsos raguval, mindegyik tetejére egy paradicsomkarikát és egy darab zöldpaprikát teszel. A maradék sűrített paradicsomot 2 dl forró vízzel elkevered, és a tepsibe öntöd.',
      '180 °C-on 25–30 percig sütöd. Joghurttal és rizspiláffal tálalod.'
    ]
  },
  {
    id: 'tr_kofte', name: 'Izgara köfte (török grillezett fasírt) piyazzal', cuisine: 'torok', country: 'TR', meal: ['ebed', 'vacsora'], time: 45, servings: 4,
    desc: 'Köményes-fokhagymás grillezett kis húspogácsák, mellé szumákos hagymasaláta, sült paprika és lepény.',
    about: 'Törökországban szinte minden városnak megvan a maga köftéje (İnegöl, Tekirdağ, Akçaabat), a köftecik pedig külön étteremtípus. A hagymasaláta (piyaz) szumáktól lesz pirosas és savanykás.',
    tip: 'A húshoz tegyél egy kevés szikkadt kenyérmorzsát és jégkockás vizet: szaftos marad a grillen is.',
    ing: [{ k: 'daralthus', a: '60 dkg (marha vagy marha-bárány)' }, { k: 'hagyma', a: '2 fej (1 a húsba, 1 lilahagyma a salátába)' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'kenyer', a: '1 szelet (morzsának)' },
      { k: 'zoldfuszer', a: 'petrezselyem' }, { k: 'paprika', a: '4 db zöld hegyes' }, { k: 'paradicsom', a: '2 db' }, { k: 'citrom', a: '½ db' }, { k: 'olaj', a: '2 ek' },
      { k: 'fuszerek', a: '1 tk kömény, 1 tk pul biber, 1 tk szumák' }, { k: 'joghurt', a: 'tálaláshoz', opt: true }, { k: 'so', a: '1,5 tk' }, { k: 'bors', a: '1 tk' }],
    steps: [
      'A húst összegyúrod a nagyon finomra reszelt hagymával (a levét kinyomkodva), a zúzott fokhagymával, a kenyérmorzsával, a köménnyel, a pul biber felével, sóval, borssal és 2 ek jeges vízzel. Legalább 3 percig gyúrod, majd 30 percre hűtőbe teszed.',
      'A piyazhoz a lilahagymát vékony félkarikákra vágod, besózod, megnyomkodod, majd összekevered a szumákkal, apróra vágott petrezselyemmel, citromlével és olajjal.',
      'Vizes kézzel ujjnyi vastag, ovális pogácsákat formázol a húsból.',
      'Forró grillen vagy grillserpenyőben oldalanként 3–4 percig sütöd. Ugyanott a paprikát és a félbevágott paradicsomot is megpirítod.',
      'A köftét a sült zöldségekkel, a piyazzal, lepénnyel és joghurttal tálalod.'
    ]
  },
  {
    id: 'tr_lahmacun', name: 'Lahmacun (vékony, fűszeres húsos lepény)', cuisine: 'torok', country: 'TR', meal: ['ebed', 'vacsora'], time: 90, servings: 4,
    desc: 'Papírvékony, ropogós tészta fűszeres darált húsos-paprikás-paradicsomos réteggel, citrommal, petrezselyemmel feltekerve.',
    about: 'A „török pizza” Délkelet-Anatólia (Gaziantep, Urfa) kemencéiből indult. Forrón, frissen kenik meg citrommal, petrezselyemmel és hagymával, majd feltekerve, kézből eszik.',
    tip: 'A húsos réteget nyersen kend a tésztára, nagyon vékonyan: a forró sütőben 6–8 perc alatt átsül.',
    ing: [{ k: 'liszt', a: '40 dkg' }, { k: 'eleszto', a: '1 tasak szárított' }, { k: 'cukor', a: '1 tk' }, { k: 'daralthus', a: '30 dkg (marha vagy bárány)' }, { k: 'hagyma', a: '1 fej + 1 lilahagyma tálaláshoz' },
      { k: 'paprika', a: '1 db piros' }, { k: 'paradicsom', a: '2 db' }, { k: 'paradicsomszosz', a: '2 ek sűrített paradicsom (vagy paprikakrém)' }, { k: 'fokhagyma', a: '2 gerezd' },
      { k: 'zoldfuszer', a: '1 nagy csokor petrezselyem' }, { k: 'citrom', a: '2 db' }, { k: 'olaj', a: '3 ek' }, { k: 'fuszerek', a: '1 tk pul biber, 1 tk kömény, ½ tk szumák' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A tésztához a lisztet az élesztővel, a cukorral, 1 tk sóval, 2 ek olajjal és kb. 2,4 dl langyos vízzel sima, puha tésztává dagasztod. 1 órát kelesztesz.',
      'A feltéthez a hagymát, a paprikát, a paradicsomot, a fokhagymát és egy marék petrezselymet aprítóban nagyon apróra (de nem pépesre) vágod. Lecsepegteted, majd összegyúrod a darált hússal, a sűrített paradicsommal, a fűszerekkel és sóval.',
      'A sütőt a legmagasabb fokozatra (250 °C+) előmelegíted, benne egy üres tepsivel.',
      'A tésztát 8 részre osztod, és mindegyiket nagyon vékony (2 mm), ovális lappá nyújtod. Sütőpapírra teszed, és vékonyan, egészen a széléig rákened a húsos keveréket.',
      'A sütőpapírral együtt a forró tepsire csúsztatod, és 6–8 percig sütöd, amíg a széle ropogós és a hús átsül.',
      'Forrón meglocsolod citromlével, megszórod petrezselyemmel és vékony lilahagymával, feltekered, és kézből eszitek.'
    ]
  },
  {
    id: 'tr_tavuk_sis', name: 'Tavuk şiş (joghurtos csirkenyárs)', cuisine: 'torok', country: 'TR', meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Joghurtos-paprikás pácban puhított csirkefalatok nyárson sütve, bulgurpiláffal és fokhagymás joghurttal.',
    about: 'A török grillházak (ocakbaşı) klasszikusa: a joghurtos pác teszi a csirkemellet is omlóssá és szaftossá. Bulgurpiláffal és sült paprikával kerül az asztalra.',
    tip: 'A pácba tett paprikakrém (biber salçası) adja a mély, piros színt: pótolhatod sűrített paradicsom és pirospaprika keverékével.',
    ing: [{ k: 'csirkemell', a: '70 dkg (vagy felső comb)' }, { k: 'joghurt', a: '3 dl (1 dl pácba, 2 dl tálaláshoz)' }, { k: 'paradicsomszosz', a: '1 ek sűrített paradicsom' }, { k: 'orolt_paprika', a: '1 ek' },
      { k: 'fokhagyma', a: '3 gerezd' }, { k: 'citrom', a: '1 db' }, { k: 'olaj', a: '3 ek' }, { k: 'paprika', a: '2 db', opt: true }, { k: 'hagyma', a: '1 lilahagyma', opt: true },
      { k: 'kuszkusz', a: '25 dkg bulgur' }, { k: 'leveskocka', a: '5 dl alaplé' }, { k: 'vaj', a: '2 dkg' }, { k: 'fuszerek', a: '1 tk kömény, 1 tk oregánó, ½ tk pul biber' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A csirkét 3 cm-es kockákra vágod, és összekevered 1 dl joghurttal, a sűrített paradicsommal, a pirospaprikával, 2 zúzott gerezd fokhagymával, fél citrom levével, 2 ek olajjal, a fűszerekkel és sóval. Legalább 1 órát pácolod.',
      'A bulgurpiláfhoz a vajon 1 percig pirítod a bulgurt (ha szeretnéd, egy kevés hagymával és sűrített paradicsommal), felöntöd az alaplével, és fedő alatt, kis lángon 12 percig főzöd. 10 percig pihenteted.',
      'A húst a paprika- és hagymadarabokkal váltogatva nyársakra húzod.',
      'Forró grillen vagy grillserpenyőben 10–12 percig sütöd, forgatva, amíg mindenhol szép barna és átsült.',
      'A maradék joghurtot a maradék fokhagymával és sóval elkevered.',
      'A nyársakat a piláffal, a fokhagymás joghurttal és citromcikkel tálalod.'
    ]
  },
  {
    id: 'tr_cilbir', name: 'Çılbır (buggyantott tojás fokhagymás joghurton)', cuisine: 'torok', country: 'TR', meal: ['reggeli', 'vacsora'], time: 20, servings: 2,
    desc: 'Buggyantott tojás hideg fokhagymás joghurton, a tetején csípős, paprikás olvasztott vaj, friss kenyérrel.',
    about: 'Az oszmán szultánok konyhájában már a 15. században ismert volt. A hideg joghurt, a folyós tojássárgája és a forró, paprikás vaj ellentéte adja a varázsát.',
    tip: 'A joghurt legyen szobahőmérsékletű, ne hűtőhideg: így nem hűti ki a tojást.',
    ing: [{ k: 'tojas', a: '4 db' }, { k: 'joghurt', a: '3 dl görög' }, { k: 'fokhagyma', a: '1 gerezd' }, { k: 'vaj', a: '3 dkg' }, { k: 'orolt_paprika', a: '1 tk' }, { k: 'ecet', a: '1 ek' },
      { k: 'zoldfuszer', a: 'kapor vagy menta', opt: true }, { k: 'kenyer', a: 'tálaláshoz' }, { k: 'fuszerek', a: '½ tk pul biber (chilipehely)' }, { k: 'so', a: 'csipet' }],
    steps: [
      'A joghurtot a zúzott fokhagymával és egy csipet sóval összekevered, és két tányérra kened.',
      'Egy lábasban vizet forralsz az ecettel, majd gyöngyözésre veszed a lángot.',
      'A tojásokat egyenként egy csészébe ütöd, a vízben kis örvényt kavarsz, és a közepébe csúsztatod. 3 perc alatt megbuggyantod, hogy a sárgája folyós maradjon. Szűrőkanállal kiszeded, és papírtörlőn lecsepegteted.',
      'A tojásokat a joghurtra teszed.',
      'A vajat felolvasztod, és amikor habzik, belekevered a pirospaprikát és a pul bibert. Azonnal a tojásokra csorgatod.',
      'Kaporral vagy mentával megszórod, és friss, ropogós kenyérrel tálalod.'
    ]
  },

  // ================= LIBANONI =================
  {
    id: 'lb_shawarma', name: 'Csirke shawarma fokhagymás toummal', cuisine: 'libanoni', country: 'LB', meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Fűszeres, citromos-joghurtos pácban sült, vékonyra szeletelt csirke lepénybe tekerve, fokhagymakrémmel, savanyúsággal.',
    about: 'A shawarma az oszmán döner kebab közel-keleti rokona: Bejrút utcáin függőleges nyárson forog. Libanonban csirkéhez mindig a habos, erős fokhagymakrém, a toum jár.',
    tip: 'Otthon sütőben, magas hőfokon, majd a végén serpenyőben megpirítva lesz igazán shawarmás a csirke.',
    ing: [{ k: 'csirkecomb', a: '80 dkg felső comb, csont és bőr nélkül' }, { k: 'joghurt', a: '1 dl' }, { k: 'citrom', a: '2 db' }, { k: 'fokhagyma', a: '1 fej (toumhoz) + 3 gerezd' }, { k: 'olaj', a: '2 dl semleges + 2 ek' },
      { k: 'tortilla', a: '4 nagy lepény (pita, lavas vagy tortilla)' }, { k: 'uborka', a: '2 db csemegeuborka' }, { k: 'paradicsom', a: '2 db' }, { k: 'hagyma', a: '1 lilahagyma' }, { k: 'zoldfuszer', a: 'petrezselyem' },
      { k: 'fuszerek', a: '1 tk kömény, 1 tk koriander, 1 tk füstölt paprika, ½ tk fahéj, ½ tk kurkuma, ¼ tk szegfűbors' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A pácot összekevered: joghurt, egy citrom leve, 3 zúzott gerezd fokhagyma, 2 ek olaj, a fűszerek, só, bors. A csirkét beleforgatod, és legalább 2 órára hűtőbe teszed.',
      'A toumhoz a meghámozott fokhagymagerezdeket (a közepéből a csírát kiveszed) egy csipet sóval aprítóban pépesíted. Robogó géppel, cseppenként adagolva hozzáadod az olajat, közben egy-egy kanál citromlével lazítod, amíg fehér, habos, majonézszerű krémet kapsz.',
      'A csirkét tepsire teríted, és 220 °C-on 25 percig sütöd, amíg a szélei megbarnulnak. Kicsit hagyod pihenni, majd vékony csíkokra szeleteled, és egy forró serpenyőben a szaftjával 2 percig ropogósra pirítod.',
      'A lepényeket a serpenyőben átmelegíted.',
      'Megkened toummal, rá a csirke, csemegeuborka, paradicsom, lilahagyma és petrezselyem.',
      'Szorosan feltekered, és a serpenyőben a záró oldalával lefelé fél percig pirítod, hogy egyben maradjon.'
    ]
  },
  {
    id: 'lb_fattoush', name: 'Fattoush (pirított pitás saláta szumákkal)', cuisine: 'libanoni', country: 'LB', meal: ['ebed', 'vacsora'], time: 25, servings: 4,
    desc: 'Ropogós vegyes saláta paradicsommal, uborkával, retekkel, mentával és pirított pitaforgácsokkal, szumákos-citromos öntettel.',
    about: 'A fattoush a libanoni falvak „maradékmentő” salátája: a szikkadt kenyeret megpirították és a kertből szedett zöldségekhez keverték. A citromos ízű szumák adja a jellegzetes savanykás karakterét.',
    tip: 'A pitaforgácsot csak közvetlenül tálalás előtt keverd bele, hogy ropogós maradjon.',
    ing: [{ k: 'tortilla', a: '2 pita vagy tortilla' }, { k: 'salata', a: '1 fej római saláta' }, { k: 'paradicsom', a: '3 db' }, { k: 'uborka', a: '1 db' }, { k: 'retek', a: '1 csokor' },
      { k: 'ujhagyma', a: '3 szál' }, { k: 'paprika', a: '1 db zöld', opt: true }, { k: 'zoldfuszer', a: 'menta és petrezselyem, 1–1 csokor' }, { k: 'citrom', a: '1 db' }, { k: 'olaj', a: '6 ek olívaolaj' },
      { k: 'fokhagyma', a: '1 gerezd' }, { k: 'fuszerek', a: '2 tk szumák' }, { k: 'mez', a: '1 tk gránátalmaszirup vagy méz', opt: true }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A pitát kis négyzetekre tépkeded, 2 ek olívaolajjal és 1 tk szumákkal összeforgatod, és 200 °C-on 8–10 perc alatt ropogósra sütöd.',
      'Az öntethez összekevered a citromlevet, a maradék olívaolajat, a zúzott fokhagymát, a maradék szumákot, a gránátalmaszirupot (vagy mézet) és sót.',
      'A salátát falatnyira tépkeded, a paradicsomot és az uborkát kockákra, a retket vékony karikákra, az újhagymát felkarikázod.',
      'Egy nagy tálban összekevered a zöldségeket és a durvára vágott mentát, petrezselymet.',
      'Közvetlenül tálalás előtt ráöntöd az öntetet, hozzáadod a pitaforgácsot, összeforgatod, és megszórod még egy kevés szumákkal.'
    ]
  },
  {
    id: 'lb_kafta', name: 'Kafta (petrezselymes-hagymás darált hús nyárson) tahiniszósszal', cuisine: 'libanoni', country: 'LB', meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Petrezselyemmel és hagymával gyúrt, hét fűszeres darált húsos rudak grillezve, citromos tahiniszósszal.',
    about: 'A kafta a libanoni grillezés alapja: a vasárnapi családi kirándulásokon és az utcai grillsütőkön is ez sül leggyakrabban. A rengeteg petrezselyem teszi frissé és zöldes színűvé.',
    tip: 'A petrezselymet és a hagymát aprítóban vágd nagyon apróra, és nyomkodd ki a levét: így nem esik szét a nyárson.',
    ing: [{ k: 'daralthus', a: '60 dkg (marha vagy bárány)' }, { k: 'hagyma', a: '1 fej' }, { k: 'zoldfuszer', a: '1 nagy csokor petrezselyem' }, { k: 'tahini', a: '4 ek' }, { k: 'citrom', a: '1,5 db' },
      { k: 'fokhagyma', a: '2 gerezd' }, { k: 'paradicsom', a: '2 db', opt: true }, { k: 'tortilla', a: '4 pita', opt: true }, { k: 'olaj', a: '1 ek' },
      { k: 'fuszerek', a: '1 tk libanoni hétfűszer (vagy ½ tk szegfűbors, ½ tk fahéj, ½ tk kömény)' }, { k: 'so', a: '1,5 tk' }, { k: 'bors', a: '1 tk' }],
    steps: [
      'A hagymát és a petrezselymet aprítóban nagyon apróra vágod, majd egy konyharuhában kinyomkodod.',
      'Összegyúrod a darált hússal, a fűszerekkel, sóval és borssal, amíg ragacsos. 30 percre hűtőbe teszed.',
      'A tahiniszószhoz a tahinit összekevered a citromlével, egy zúzott gerezd fokhagymával, sóval és annyi hideg vízzel (kb. 4–6 ek), hogy sűrűn folyós, világos krém legyen. Először besűrűsödik, aztán kifehéredik.',
      'Vizes kézzel a húst lapos nyársakra vagy hosszúkás rudakká formázod.',
      'Forró grillen vagy grillserpenyőben 8–10 percig sütöd, forgatva. A paradicsomot félbevágva mellette megpirítod.',
      'A kaftát a tahiniszósszal, sült paradicsommal, pitával és petrezselyemmel tálalod.'
    ]
  },
  {
    id: 'lb_mujaddara', name: 'Mujaddara (lencsés rizs karamellizált hagymával)', cuisine: 'libanoni', country: 'LB', meal: ['ebed', 'vacsora'], time: 60, servings: 4,
    desc: 'Barna lencse és rizs együtt főzve, a tetején rengeteg mélybarnára, ropogósra sütött hagymával, joghurttal.',
    about: 'A „szegények ételének” tartott mujaddara a középkor óta ismert a Közel-Keleten; egy 13. századi bagdadi szakácskönyvben is szerepel. Olcsó, vegán és meglepően gazdag ízű, a hagyma a lényeg.',
    tip: 'A hagymát lassan süsd, és ne sajnáld: a fele ropogósan a tetejére kerül, a másik fele és az olaja a rizsbe ízesít.',
    ing: [{ k: 'lencse', a: '20 dkg barna vagy zöld' }, { k: 'rizs', a: '20 dkg (basmati vagy hosszú szemű)' }, { k: 'hagyma', a: '4 nagy fej' }, { k: 'olaj', a: '1,2 dl olívaolaj' },
      { k: 'joghurt', a: 'tálaláshoz' }, { k: 'uborka', a: '1 db', opt: true }, { k: 'fuszerek', a: '1,5 tk őrölt kömény, ½ tk fahéj, ½ tk szegfűbors' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A lencsét 7 dl vízben 15 percig főzöd, amíg félpuha (még nem esik szét).',
      'Közben a hagymát vékony félkarikákra vágod. Az olajon közepes lángon 25–30 percig sütöd, gyakran megkeverve, amíg mélybarna és a fele ropogós. A ropogós felét papírtörlőre szeded és sózod.',
      'A lábasban maradt (hagymás olajú) hagymához hozzáadod a megmosott rizst és a fűszereket, és 1 percig pirítod.',
      'Hozzáadod a lencsét a főzővizével együtt, és ha kell, annyi vizet, hogy a rizs és a lencse fölött 1 ujjnyi folyadék legyen. Sózod, borsozod.',
      'Fedő alatt, kis lángon 18–20 percig főzöd, amíg a rizs puha és elfőtte a levet. 10 percig pihenteted, majd villával fellazítod.',
      'A tetejére halmozod a ropogós hagymát, és joghurttal, uborkás salátával tálalod.'
    ]
  },
  {
    id: 'lb_shish_tawook', name: 'Shish taouk (fokhagymás-citromos csirkenyárs)', cuisine: 'libanoni', country: 'LB', meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Citromos-fokhagymás-joghurtos pácban érlelt csirkemell-kockák grillezve, toummal, sült zöldségekkel és hasábburgonyával.',
    about: 'A török tavuk şiş libanoni változata, de itt a citrom és a fokhagyma a főszereplő. Libanoni éttermekben toummal, hasábburgonyával és csípős pirospaprikás mártással tálalják.',
    tip: 'A pácban ne hagyd túl sokáig (max. 12 óra), mert a citromtól a hús textúrája puhává, kásássá válhat.',
    ing: [{ k: 'csirkemell', a: '70 dkg' }, { k: 'joghurt', a: '1 dl' }, { k: 'citrom', a: '2 db' }, { k: 'fokhagyma', a: '5 gerezd' }, { k: 'paradicsomszosz', a: '1 ek sűrített paradicsom' },
      { k: 'olaj', a: '4 ek olívaolaj' }, { k: 'paprika', a: '2 db', opt: true }, { k: 'hagyma', a: '1 fej', opt: true }, { k: 'krumpli', a: '80 dkg (hasábburgonya)', opt: true },
      { k: 'fuszerek', a: '1 tk oregánó, 1 tk pirospaprika, ½ tk fahéj' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A pácot összekevered: joghurt, egy citrom leve és reszelt héja, 4 zúzott gerezd fokhagyma, sűrített paradicsom, olívaolaj, oregánó, pirospaprika, fahéj, só, bors.',
      'A csirkemellet 3 cm-es kockákra vágod, beleforgatod, és 2–12 órára hűtőbe teszed.',
      'A csirkét a paprika- és hagymadarabokkal váltogatva nyársakra húzod.',
      'Forró grillen vagy grillserpenyőben 10–12 percig sütöd, forgatva, amíg kívül szép barna, belül szaftos.',
      'Közben a krumplit hasábokra vágva kisütöd vagy sütőben megsütöd.',
      'A nyársakat toummal (lásd a shawarma receptjét) vagy fokhagymás joghurttal, citrommal, hasábburgonyával és pitával tálalod.'
    ]
  },
  {
    id: 'lb_toum', name: 'Toum (libanoni fokhagymakrém)', cuisine: 'libanoni', country: 'LB', meal: ['ebed', 'vacsora'], time: 15, servings: 8,
    desc: 'Hófehér, habos, nagyon fokhagymás emulziós krém olajból és citromból, tojás nélkül. Grillhúsokhoz, szendvicsbe.',
    about: 'A toum (fokhagyma arabul) a libanoni grillezés elmaradhatatlan kísérője. Tojás nélkül, csak a fokhagyma emulgeáló erejével lesz majonézszerűen sűrű és habos.',
    tip: 'Ha összeesik, kezdd újra egy új gerezd fokhagymával és egy kevés citrommal, és cseppenként add hozzá az elrontott krémet.',
    ing: [{ k: 'fokhagyma', a: '1 egész fej (kb. 10 gerezd)' }, { k: 'olaj', a: '3 dl semleges (napraforgó)' }, { k: 'citrom', a: '1 db' }, { k: 'so', a: '1 tk' }],
    steps: [
      'A fokhagymagerezdeket meghámozod, hosszában félbevágod, és kiveszed a zöld csírát a közepükből.',
      'Aprítóban a sóval addig dolgozod, amíg pépes lesz, közben a falát lekaparod.',
      'A gép járása közben nagyon lassan, cseppenként kezded adagolni az olajat. Kb. fél dl után egy evőkanál citromlevet adsz hozzá.',
      'Ezt váltogatod: olaj vékony sugárban, majd egy kevés citromlé, egészen addig, amíg az összes olaj és citrom elfogy, és fehér, habos, sűrű krém lesz.',
      'Hűtőben, zárt üvegben 2–3 hétig eláll.'
    ]
  }
]);

// a toum köret / mártás: a Ma oldalon és a heti tervben nem főétel
App.SIDE_IDS_EXTRA = (App.SIDE_IDS_EXTRA || []).concat(['lb_toum', 'br_brigadeiro', 'br_pao_queijo', 'in_naan', 'fr_gratin', 'lb_fattoush', 'jp_miso_leves']);
App.HARD_RECIPES = (App.HARD_RECIPES || []).concat(['tr_lahmacun']);

// Levesek jelölése (a Ma oldal „Leves” szűrőjéhez és ahhoz, hogy a „Bármi” ne levest dobjon fel)
(function () {
  const SOUPS = ['gr_fasolada', 'pt_caldo_verde', 'fr_hagymaleves', 'pl_barszcz', 'id_soto_ayam', 'vn_pho_ga', 'jp_miso_leves', 'kr_kimchi_jjigae', 'tr_mercimek'];
  App.RECIPES.forEach(function (r) { if (SOUPS.indexOf(r.id) !== -1 && !r.acat) r.acat = 'leves'; });
})();
