// V6 – Közel-Kelet: török és libanoni konyha; 2026-12: afrikai konyhák (Marokkó, Tunézia, Egyiptom, Etiópia, Nigéria, Ghána, Szenegál, Dél-Afrika, Kenya, Mozambik).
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
  },

  // ================= AFRIKA =================
  // Marokkó
  {
    id: 'ma_harira', name: 'Harira (marokkói paradicsomos-lencsés leves)', cuisine: 'afrikai', country: 'MA', meal: ['ebed', 'vacsora'], time: 70, servings: 6,
    desc: 'Sűrű, fűszeres paradicsomleves lencsével, csicseriborsóval és egy kevés bárány- vagy marhahússal, citrommal és friss korianderrel.',
    about: 'Marokkóban a ramadán alatt ezzel a levessel törik meg a napi böjtöt, datolya és mézes sütemény kíséretében. Minden család másképp főzi, de a gyömbér, a kurkuma, a fahéj és a rengeteg friss zöldfűszer mindig benne van.',
    tip: 'A végén lisztes vízzel sűrítik be: ettől lesz selymes. Csomómentes, ha a lisztet előbb hideg vízzel simára kevered.',
    ing: [{ k: 'marha', a: '25 dkg, apró kockákra vágva' }, { k: 'lencse', a: '15 dkg barna vagy zöld' }, { k: 'csicseri', a: '1 doboz' }, { k: 'paradicsomszosz', a: '5 dl passata + 2 ek sűrített paradicsom' },
      { k: 'hagyma', a: '1 fej' }, { k: 'zeller', a: '2 szár' }, { k: 'zoldfuszer', a: '1 csokor koriander + 1 csokor petrezselyem' }, { k: 'liszt', a: '3 ek' }, { k: 'citrom', a: '1 db' },
      { k: 'rizs', a: '3 ek vagy egy marék cérnametélt' }, { k: 'fuszerek', a: '1 tk őrölt gyömbér, 1 tk kurkuma, ½ tk fahéj, 1 tk bors' }, { k: 'olaj', a: '2 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Egy nagy fazékban az olajon megpirítod a húst, majd hozzáadod az apróra vágott hagymát, zellert és a zöldfűszerek felét. A fűszereket rászórod, és 3 percig kevergeted.',
      'Hozzáadod a passatát, a sűrített paradicsomot és a megmosott lencsét, felöntöd 1,8 liter vízzel, és fedő alatt 40 percig főzöd.',
      'Beleteszed a lecsepegtetett csicseriborsót és a rizst (vagy a tésztát), és még 15 percig főzöd.',
      'A lisztet 2 dl hideg vízzel csomómentesre kevered, és folyamatos keverés mellett a levesbe csorgatod. 5 percig főzöd, amíg selymesen besűrűsödik.',
      'Belekevered a maradék friss zöldfűszert, megsózod, és citromgerezdekkel tálalod.'
    ]
  },
  {
    id: 'ma_kefta_tajine', name: 'Kefta tajine (fűszeres húsgolyók paradicsomban, tojással)', cuisine: 'afrikai', country: 'MA', meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Köményes-paprikás darált húsgolyók fűszeres paradicsomszószban főzve, a végén beleütött tojásokkal, kenyérrel mártogatva.',
    about: 'A marokkói háztartások egyik leggyakoribb tajinja. A kúp alakú cseréptálban a gőz visszacsepeg az ételre, így minden szaft benne marad; otthon egy fedős, széles serpenyő is tökéletes.',
    tip: 'A tojások sárgája maradjon folyós: amint a fehérje megszilárdult, vedd le a tűzről, a forró szósz még tovább főzi.',
    ing: [{ k: 'daralthus', a: '50 dkg (marha vagy marha-bárány)' }, { k: 'hagyma', a: '1 fej (fele a húsba)' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'paradicsom', a: '6 db vagy 2 doboz hámozott' },
      { k: 'tojas', a: '4 db' }, { k: 'zoldfuszer', a: 'petrezselyem és koriander' }, { k: 'kenyer', a: 'tálaláshoz' },
      { k: 'fuszerek', a: '2 tk kömény, 2 tk pirospaprika, ½ tk fahéj, ½ tk chilipehely' }, { k: 'olaj', a: '3 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A darált húst összegyúrod a hagyma felének reszelékével, a zöldfűszerek felével, 1 tk köménnyel, 1 tk paprikával, a fahéjjal, sóval és borssal. Diónyi golyókat formázol.',
      'Széles serpenyőben az olajon megpárolod a maradék apróra vágott hagymát és a fokhagymát.',
      'Hozzáadod a felaprított paradicsomot, a maradék köményt, paprikát és a chilit, sózod, és 10 percig főzöd.',
      'Beleteszed a húsgolyókat, lefeded, és 15 percig főzöd, félidőben megforgatva őket.',
      'A szószba 4 mélyedést csinálsz, beléjük ütöd a tojásokat, lefeded, és 5–7 percig főzöd, amíg a fehérjük megszilárdul.',
      'Friss zöldfűszerrel megszórod, és ropogós kenyérrel tálalod, a serpenyőből közösen eszitek.'
    ]
  },
  {
    id: 'ma_kuszkusz', name: 'Marokkói zöldséges kuszkusz csicseriborsóval', cuisine: 'afrikai', country: 'MA', meal: ['ebed', 'vacsora'], time: 60, servings: 6,
    desc: 'Párolt kuszkusz bőséges, fűszeres zöldséglében főtt sárgarépával, cukkinivel, sütőtökkel és csicseriborsóval, mazsolás-hagymás feltéttel.',
    about: 'Marokkóban pénteken, a közös ima után a kuszkusz a családi ebéd. A hét zöldséges változat a legismertebb: a nagy tál közepére halmozzák a zöldségeket, és mindenki a maga oldaláról eszik.',
    tip: 'A kuszkuszt forrázás után villával lazítsd fel és keverj bele egy kevés vajat: szemenként pergős lesz.',
    ing: [{ k: 'kuszkusz', a: '40 dkg' }, { k: 'csicseri', a: '1 doboz' }, { k: 'repa', a: '3 db' }, { k: 'cukkini', a: '2 db' }, { k: 'tok', a: '40 dkg sütőtök' },
      { k: 'hagyma', a: '2 fej' }, { k: 'paradicsom', a: '2 db' }, { k: 'kaposzta', a: '¼ fej', opt: true }, { k: 'zoldfuszer', a: 'koriander, petrezselyem' }, { k: 'vaj', a: '4 dkg' },
      { k: 'fuszerek', a: '1 tk gyömbér, 1 tk kurkuma, 1 tk ras el hanout, 1 fahéjrúd, 5 dkg mazsola' }, { k: 'mez', a: '1 ek' }, { k: 'olaj', a: '3 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Nagy fazékban az olajon megpárolod az egyik felszeletelt hagymát, beleteszed a gyömbért, a kurkumát, a fahéjat és a felkockázott paradicsomot.',
      'Felöntöd 1,5 liter vízzel, beleteszed a hosszában negyedelt répákat és a káposztát, és 20 percig főzöd.',
      'Hozzáadod a nagy darabokra vágott sütőtököt, a cukkinit és a csicseriborsót, sózod, és még 15 percig főzöd.',
      'A feltéthez a másik hagymát vékonyra szeleteled, és 1 ek vajon a mazsolával, a mézzel és a ras el hanouttal 15 percig karamellizálod.',
      'A kuszkuszt egy tálban elkevered 1 ek olajjal és sóval, felöntöd ugyanannyi forró zöldséglével, lefeded, 5 perc múlva villával fellazítod, és belekevered a maradék vajat.',
      'Tálra halmozod a kuszkuszt, a közepére teszed a zöldségeket, rá a hagymás mazsolát, és külön tálban kínálod a levet.'
    ]
  },
  // Tunézia
  {
    id: 'tn_lablabi', name: 'Lablabi (tunéziai csicseriborsó-leves kenyérrel és tojással)', cuisine: 'afrikai', country: 'TN', meal: ['reggeli', 'ebed', 'vacsora'], time: 30, servings: 4,
    desc: 'Köményes, fokhagymás csicseriborsó-leves, amit tányérba tört szikkadt kenyérre szednek, a tetejére harissa, olívaolaj és lágy tojás kerül.',
    about: 'Tuniszban a munkások reggelije, olcsó kifőzdékben kanalazzák. Mindenki maga tépi a kenyeret a tányérjába, a pultos pedig rámeri a levest és a hozzávalókat.',
    tip: 'Tegnapi kenyérrel a legjobb: megszívja magát, de nem esik szét.',
    ing: [{ k: 'csicseri', a: '2 doboz' }, { k: 'fokhagyma', a: '5 gerezd' }, { k: 'kenyer', a: '4 szelet szikkadt kenyér' }, { k: 'tojas', a: '4 db' }, { k: 'citrom', a: '1 db' },
      { k: 'leveskocka', a: '1 l zöldségalaplé' }, { k: 'olaj', a: '4 ek olívaolaj' }, { k: 'tonhalkonzerv', a: '1 doboz', opt: true }, { k: 'olivabogyo', a: 'egy marék', opt: true },
      { k: 'fuszerek', a: '2 tk kömény, 2 tk harissa' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Az alaplét felforralod a lecsepegtetett csicseriborsóval, 3 gerezd egészben hagyott fokhagymával és 1 tk köménnyel, és 15 percig főzöd.',
      'A tojásokat 6 és fél percig főzöd, hideg vízben lehűtöd és meghámozod.',
      'A maradék fokhagymát összezúzod egy kevés sóval, és összekevered a harissával és 2 ek olajjal.',
      'A kenyeret a tányérokba téped, és rámered a forró levest a csicseriborsóval.',
      'Mindegyik tetejére kerül egy kevés harissás fokhagyma, egy félbevágott tojás, egy csipet kömény, olívaolaj és citromlé, ha szereted, tonhal és olivabogyó is. Tálalás előtt mindent összekevertek.'
    ]
  },
  {
    id: 'tn_brik', name: 'Brik à l\'œuf (ropogós tunéziai tojásos-tonhalas tészta)', cuisine: 'afrikai', country: 'TN', meal: ['reggeli', 'vacsora'], time: 25, servings: 4,
    desc: 'Vékony tésztalapba hajtott tonhal, petrezselyem, kapribogyó és egy egész tojás, forró olajban ropogósra sütve, a sárgája folyós marad.',
    about: 'Tunézia legismertebb utcai étele és a ramadáni vacsorák állandó előétele. Az eredeti tésztalap, a malsouka helyett réteslap is tökéletes, ha kettőt teszel egymásra.',
    tip: 'Úgy edd, hogy a két csúcsánál fogod, és a közepébe harapsz: a folyós sárgája így nem csöppen le.',
    ing: [{ k: 'reteslap', a: '8 lap (2-2 egymásra)' }, { k: 'tojas', a: '4 db' }, { k: 'tonhalkonzerv', a: '1 doboz' }, { k: 'krumpli', a: '1 kis, főtt', opt: true },
      { k: 'zoldfuszer', a: 'petrezselyem' }, { k: 'hagyma', a: '½ fej' }, { k: 'citrom', a: '1 db' }, { k: 'fuszerek', a: '1 ek kapribogyó, 1 tk harissa' }, { k: 'olaj', a: 'a sütéshez' }, { k: 'so', a: 'csipet' }],
    steps: [
      'A tonhalat lecsepegteted, és összekevered az apróra vágott hagymával, petrezselyemmel, kapribogyóval, harissával és az áttört krumplival.',
      'Egy serpenyőben 2 ujjnyi olajat hevítesz.',
      'Két réteslapot egymásra teszel, és négyzet alakúra hajtod. A közepére kupacot teszel a tölteléke negyedéből, a közepébe mélyedést nyomsz, és beleütöd a tojást.',
      'Óvatosan háromszöggé hajtod, és rögtön a forró olajba csúsztatod.',
      'Oldalanként kb. 1 percig sütöd, amíg aranybarna. A tojás belül félig kész marad. A többit ugyanígy.',
      'Papírtörlőn lecsepegteted, és citromgerezddel azonnal tálalod.'
    ]
  },
  // Egyiptom
  {
    id: 'eg_koshari', name: 'Koshari (egyiptomi lencsés rizs tésztával és paradicsomszósszal)', cuisine: 'afrikai', country: 'EG', meal: ['ebed', 'vacsora'], time: 60, servings: 6,
    desc: 'Rizs, lencse és tészta egy tálban, fűszeres, ecetes paradicsomszósszal, csicseriborsóval és ropogósra sült hagymával a tetején.',
    about: 'Egyiptom nemzeti étele, Kairóban külön koshari-éttermek vannak. A 19. században alakult ki az indiai khichdi (lencsés rizs) és az olasz tészta keveredéséből, és olcsó, laktató munkásétel lett belőle.',
    tip: 'A ropogós hagyma a lényeg: süss belőle sokat, és a sütőolajával főzd a rizst, attól lesz igazán koshari íze.',
    ing: [{ k: 'rizs', a: '25 dkg' }, { k: 'lencse', a: '20 dkg barna' }, { k: 'teszta', a: '20 dkg könyöktészta vagy szarvacska' }, { k: 'csicseri', a: '1 doboz' },
      { k: 'hagyma', a: '3 nagy fej' }, { k: 'paradicsomszosz', a: '5 dl passata + 2 ek sűrített paradicsom' }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'ecet', a: '3 ek' },
      { k: 'fuszerek', a: '2 tk kömény, 1 tk koriandermag, ½ tk fahéj, ½ tk chilipehely' }, { k: 'olaj', a: '2 dl' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A hagymát vékony karikákra vágod, és a 2 dl olajban, közepes lángon, időnként megkeverve 15–20 percig mélybarnára, ropogósra sütöd. Papírtörlőre szeded, megsózod. Az olajat félreteszed.',
      'A lencsét bő vízben 15 percig előfőzöd (még kemény legyen), leszűröd.',
      'Egy lábasban 2 ek hagymás olajon átforgatod a rizst a lencsével és 1 tk köménnyel, felöntöd 7 dl vízzel, sózod, és fedő alatt kis lángon 18 percig főzöd.',
      'A tésztát sós vízben megfőzöd. A csicseriborsót leöblíted és felmelegíted.',
      'A szószhoz 2 ek hagymás olajon megpirítod a zúzott fokhagymát, hozzáadod a többi fűszert, a passatát és a sűrített paradicsomot, 10 percig főzöd, majd belekevered az ecetet és sózod.',
      'Tálban rétegezed: lencsés rizs, tészta, csicseriborsó, paradicsomszósz, és a tetejére bőven ropogós hagyma.'
    ]
  },
  {
    id: 'eg_ful_medames', name: 'Ful medames (egyiptomi fokhagymás-köményes babkrém)', cuisine: 'afrikai', country: 'EG', meal: ['reggeli', 'vacsora'], time: 20, servings: 4,
    desc: 'Lassan főtt, durvára tört bab citrommal, fokhagymával, köménnyel és sok olívaolajjal, friss zöldséggel és pitával.',
    about: 'Egyiptomban a fáraók kora óta eszik, ma is a legtöbb ember reggelije. Kairóban hajnalban nagy rézkondérokban, kocsikról árulják, pitába töltve.',
    tip: 'Az eredeti egyiptomi lóbabbal (fava) készül, de konzerv barna vagy tarka babbal is nagyon jó. Melegen törd össze, úgy jobban magába szívja az ízeket.',
    ing: [{ k: 'bab', a: '2 doboz (lóbab, barna vagy tarka)' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'citrom', a: '1 db' }, { k: 'paradicsom', a: '2 db' }, { k: 'uborka', a: '1 db' },
      { k: 'hagyma', a: '½ lilahagyma' }, { k: 'zoldfuszer', a: 'petrezselyem' }, { k: 'tojas', a: '4 db, főtt', opt: true }, { k: 'tortilla', a: '4 pita' },
      { k: 'fuszerek', a: '1 tk kömény, csipet chilipehely' }, { k: 'olaj', a: '4 ek olívaolaj' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A babot a levével együtt egy lábasba teszed, és 10 percig főzöd.',
      'A fokhagymát összezúzod egy csipet sóval, és összekevered a citrom levével és a köménnyel.',
      'A bab levének nagy részét leöntöd, és a babot krumplinyomóval durvára töröd. Belekevered a fokhagymás citromot és 2 ek olívaolajat, sózod.',
      'A paradicsomot, az uborkát és a lilahagymát apróra kockázod.',
      'Tányérra szeded a babot, a tetejére zöldséget, petrezselymet, chilit és bőven olívaolajat teszel. Főtt tojással és meleg pitával tálalod.'
    ]
  },
  // Etiópia
  {
    id: 'et_misir_wot', name: 'Misir wot (etióp fűszeres vöröslencse-ragu)', cuisine: 'afrikai', country: 'ET', meal: ['ebed', 'vacsora'], time: 45, servings: 4,
    desc: 'Sok hagymával, gyömbérrel és berbere fűszerkeverékkel sűrűre főzött vöröslencse. Csípős, mélyvörös és teljesen vegán.',
    about: 'Az etióp ortodox egyház böjtnapjain, szerdán és pénteken húst nem esznek, ilyenkor ez a lencse kerül a savanykás injera lepényre. Etiópiában evőeszköz helyett a lepénnyel csipegetik fel.',
    tip: 'A hagymát olaj nélkül, szárazon kezdd párolni: ez az etióp technika édes, mély alapot ad. A berbere helyettesíthető: 2 ek pirospaprika, 1 tk chili, ½ tk gyömbér, ½ tk koriander, ¼ tk fahéj, ¼ tk szegfűbors, csipet kardamom.',
    ing: [{ k: 'lencse', a: '25 dkg vöröslencse' }, { k: 'hagyma', a: '2 nagy fej' }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'gyomber', a: '3 cm' }, { k: 'paradicsomszosz', a: '2 ek sűrített paradicsom' },
      { k: 'fuszerek', a: '2–3 ek berbere (vagy a tippben leírt keverék)' }, { k: 'olaj', a: '4 ek' }, { k: 'tortilla', a: 'lepény vagy injera tálaláshoz' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A hagymát nagyon apróra vágod (vagy aprítóban pépesíted), és száraz lábasban közepes lángon, gyakran kevergetve 8–10 percig párolod, amíg összeesik és színt kap.',
      'Hozzáadod az olajat, a reszelt fokhagymát és gyömbért, és 2 percig pirítod.',
      'Belekevered a berberét és a sűrített paradicsomot, és 2 percig kevergeted, hogy az illata kijöjjön. Ha leragadna, tegyél hozzá egy kevés vizet.',
      'Hozzáadod a megmosott lencsét és 8 dl vizet, és kis lángon, gyakran megkeverve 25 percig főzöd, amíg krémes, sűrű ragu lesz.',
      'Sózod, és lepénnyel tálalod. Jól illik mellé a doro wat és egy egyszerű káposztás-répás köret.'
    ]
  },
  {
    id: 'et_doro_wat', name: 'Doro wat (etióp csípős csirkeragu főtt tojással)', cuisine: 'afrikai', country: 'ET', meal: ['ebed', 'vacsora'], time: 100, servings: 4,
    desc: 'Rengeteg lassan párolt hagymából és berberéből készült sűrű, sötétvörös csirkeragu, benne egész főtt tojásokkal.',
    about: 'Etiópia nemzeti étele és az ünnepek, különösen a karácsony (Genna) és a húsvét fogása, amikor a hosszú böjt után végre húst esznek. Az etióp családokban sokszor egy egész napig készül.',
    tip: 'A tojásokat hámozás után vágd be néhány helyen, így a szósz beleissza magát.',
    ing: [{ k: 'csirkecomb', a: '1,2 kg alsó és felső comb, bőr nélkül' }, { k: 'tojas', a: '4 db' }, { k: 'hagyma', a: '1 kg (kb. 5 fej)' }, { k: 'fokhagyma', a: '5 gerezd' }, { k: 'gyomber', a: '4 cm' },
      { k: 'vaj', a: '8 dkg' }, { k: 'citrom', a: '1 db' }, { k: 'paradicsomszosz', a: '2 ek sűrített paradicsom' },
      { k: 'fuszerek', a: '3–4 ek berbere, ½ tk kardamom, ½ tk görögszéna (ha van)' }, { k: 'tortilla', a: 'lepény vagy injera tálaláshoz' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A csirkét megsózod, ráfacsarod a citrom levét, és 20 percig állni hagyod.',
      'A hagymát nagyon apróra vágod, és száraz lábasban közepes-kis lángon, gyakran kevergetve 20–25 percig párolod, amíg mély aranybarna, lekvárszerű lesz. Ha leragad, adj hozzá egy kanál vizet.',
      'Hozzáadod a vajat, a reszelt fokhagymát és gyömbért, a berberét, a kardamomot és a sűrített paradicsomot, és 5 percig kevergeted.',
      'Beleteszed a csirkét, felöntöd 4 dl vízzel, és fedő alatt kis lángon 45 percig főzöd, amíg a hús omlós és a szósz sűrű.',
      'Közben a tojásokat keményre főzöd, meghámozod, és mindegyiket körben bevagdosod.',
      'A tojásokat a ragubba teszed, és még 10 percig főzöd. Lepénnyel tálalod.'
    ]
  },
  // Nigéria
  {
    id: 'ng_jollof', name: 'Jollof rizs (nyugat-afrikai paradicsomos-paprikás rizs)', cuisine: 'afrikai', country: 'NG', meal: ['ebed', 'vacsora'], time: 60, servings: 6,
    desc: 'Pirospaprikás-paradicsomos, enyhén füstös, csípős rizs egy lábasban főzve, sült csirkével vagy sült banánnal tálalva.',
    about: 'Nyugat-Afrika legnépszerűbb étele, amelynek eredetét a szenegáli wolof néphez kötik. Nigéria és Ghána között évtizedek óta tartó, barátságos „jollof-háború” folyik arról, hogy kié a jobb.',
    tip: 'A „party jollof” titka a lábas aljára kissé odakapó, füstös réteg: az utolsó percekben ne keverd meg.',
    ing: [{ k: 'rizs', a: '50 dkg hosszú szemű (pl. parboiled)' }, { k: 'paprika', a: '3 piros kaliforniai' }, { k: 'paradicsom', a: '4 db' }, { k: 'paradicsomszosz', a: '3 ek sűrített paradicsom' },
      { k: 'hagyma', a: '2 fej' }, { k: 'chilipaprika', a: '1–2 db (habanero vagy erős chili)' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'gyomber', a: '2 cm' },
      { k: 'leveskocka', a: '7 dl csirkealaplé' }, { k: 'csirkecomb', a: '6 db, sütve (köretnek)', opt: true },
      { k: 'fuszerek', a: '2 tk curry, 1 tk szárított kakukkfű, 2 babérlevél, ½ tk füstölt paprika' }, { k: 'olaj', a: '1 dl' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A paprikát, a paradicsomot, az egyik hagymát, a chilit, a fokhagymát és a gyömbért simára turmixolod. Egy lábasban 15 percig főzöd, amíg a fele elfő.',
      'Egy nagy, vastag aljú lábasban az olajon megpárolod a másik felszeletelt hagymát, majd hozzáadod a sűrített paradicsomot, és 5 percig pirítod, amíg sötétebb lesz.',
      'Hozzáöntöd a besűrített paprikás szószt, a curryt, a kakukkfüvet, a babérlevelet és a füstölt paprikát, és 5 percig főzöd.',
      'Belekevered a megmosott rizst, felöntöd az alaplével, sózod. Szorosan lefeded (alufóliát tehetsz a fedő alá), és nagyon kis lángon 25–30 percig főzöd.',
      'Ha a rizs még kemény, egy kevés vizet locsolsz rá, és tovább párolod. A végén 3–4 percre feljebb veszed a lángot, hogy az alja kissé megpiruljon.',
      'Villával fellazítod, és sült csirkével, sült édesburgonyával vagy salátával tálalod.'
    ]
  },
  {
    id: 'ng_suya', name: 'Suya (nigériai földimogyorós-fűszeres marhanyárs)', cuisine: 'afrikai', country: 'NG', meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Vékony marhacsíkok csípős, pörkölt földimogyorós fűszerkeverékben, nyárson grillezve, nyers hagymával és paradicsommal.',
    about: 'Nigéria északi részén, a hausza nép körében született utcai étel. Este nyílt tűz fölött sütik a piacokon és az utcasarkokon, és újságpapírba csomagolva adják, sok nyers hagymával.',
    tip: 'A yaji fűszerkeverék lelke a pörkölt földimogyoró: ha mogyoróvajat használsz, keverd el egy kevés olajjal, és vastagon kend a húsra.',
    ing: [{ k: 'marha', a: '60 dkg (hátszín vagy felsál), vékony csíkokra vágva' }, { k: 'magvak', a: '8 dkg pörkölt, sózatlan földimogyoró (vagy 4 ek mogyoróvaj)' }, { k: 'hagyma', a: '1 lilahagyma' },
      { k: 'paradicsom', a: '2 db' }, { k: 'uborka', a: '1 db', opt: true }, { k: 'gyomber', a: '1 tk őrölt' },
      { k: 'fuszerek', a: '2 tk pirospaprika, 1 tk cayenne vagy chili, 1 tk fokhagymapor, 1 tk hagymapor, 1 leveskocka morzsolva' }, { k: 'olaj', a: '3 ek' }, { k: 'so', a: '½ tk' }],
    steps: [
      'A földimogyorót aprítóban finom morzsává darálod (ne legyen vaj belőle), és összekevered a fűszerekkel, a gyömbérrel, a leveskockával és a sóval. Ez a yaji.',
      'A húscsíkokat bekened olajjal, és a yaji kétharmadával alaposan beforgatod. Legalább 20 percig (vagy egy éjszakán át a hűtőben) pácolod.',
      'Beáztatott fa- vagy fémnyársakra hullámosan felfűzöd.',
      'Forró grillen, grillserpenyőben vagy a sütő grillfokozatán oldalanként 3–4 percig sütöd.',
      'A kész nyársakat megszórod a maradék yajival.',
      'Vékonyra szelt lilahagymával, paradicsommal és uborkával tálalod.'
    ]
  },
  // Ghána
  {
    id: 'gh_groundnut_soup', name: 'Ghánai földimogyorós csirkeleves', cuisine: 'afrikai', country: 'GH', meal: ['ebed', 'vacsora'], time: 70, servings: 6,
    desc: 'Selymes, paradicsomos-mogyorós csirkeleves gyömbérrel és chilivel. Ghánában rizsgombóccal eszik, nálunk fehér rizzsel is jó.',
    about: 'A ghánai „nkate nkwan” vasárnapi családi étel. Hagyományosan omo tuo-val, puhára főtt és gombóccá formált rizzsel tálalják, amit a levesbe mártva esznek.',
    tip: 'A mogyoróvajat külön, egy kevés forró lével keverd simára, mielőtt a levesbe teszed, különben csomós marad.',
    ing: [{ k: 'csirkecomb', a: '1 kg' }, { k: 'mogyorovaj', a: '20 dkg natúr, cukrozatlan' }, { k: 'paradicsom', a: '4 db vagy 4 dl passata' }, { k: 'hagyma', a: '2 fej' },
      { k: 'gyomber', a: '4 cm' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'chilipaprika', a: '1–2 db' }, { k: 'paradicsomszosz', a: '2 ek sűrített paradicsom' },
      { k: 'rizs', a: '30 dkg (tálaláshoz)' }, { k: 'leveskocka', a: '1 db' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A csirkét egy fazékba teszed az egyik hagymával (felkarikázva), a reszelt gyömbér és fokhagyma felével, sóval, lefeded, és 10 percig a saját levében párolod.',
      'A paradicsomot, a másik hagymát, a chilit és a maradék gyömbért-fokhagymát simára turmixolod, és a csirkéhez adod a sűrített paradicsommal. 10 percig főzöd.',
      'A mogyoróvajat 3 dl forró vízzel csomómentesre kevered, és a fazékba öntöd.',
      'Felöntöd 1,2 liter vízzel, beleteszed a leveskockát, és kis lángon, időnként megkeverve 40 percig főzöd. A tetején ilyenkor a mogyoró piros olaja gyűlik össze.',
      'Megkóstolod, és rizzsel vagy rizsgombóccal tálalod.'
    ]
  },
  // Szenegál
  {
    id: 'sn_yassa', name: 'Poulet yassa (szenegáli citromos-hagymás csirke)', cuisine: 'afrikai', country: 'SN', meal: ['ebed', 'vacsora'], time: 90, servings: 4,
    desc: 'Citromos-mustáros pácban érlelt, megpirított csirke, sok puhára párolt hagymával, olivabogyóval, fehér rizzsel.',
    about: 'Dél-Szenegál, Casamance vidékének étele, amely mára egész Nyugat-Afrikában elterjedt. A hagyma itt nem fűszer, hanem a fő szereplő: a citromtól savanykás, a párolástól édes.',
    tip: 'Pácold legalább 2 órát, de legjobb egy éjszakán át: a citrom megpuhítja a csirkét, és a hagyma is átveszi az ízét.',
    ing: [{ k: 'csirkecomb', a: '1,2 kg' }, { k: 'hagyma', a: '1 kg (kb. 5 fej)' }, { k: 'citrom', a: '4 db' }, { k: 'mustar', a: '3 ek dijoni mustár' }, { k: 'fokhagyma', a: '4 gerezd' },
      { k: 'chilipaprika', a: '1 db' }, { k: 'olivabogyo', a: 'egy marék zöld' }, { k: 'rizs', a: '30 dkg (köretnek)' }, { k: 'leveskocka', a: '1 db' },
      { k: 'fuszerek', a: '2 babérlevél' }, { k: 'olaj', a: '5 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A hagymát vékony félkarikákra vágod. Egy tálban összekevered a citromok levével, a mustárral, a zúzott fokhagymával, 3 ek olajjal, sóval és borssal. Beleforgatod a csirkét, és legalább 2 órára hűtőbe teszed.',
      'A csirkét kiszeded a pácból, lecsepegteted, és forró serpenyőben vagy grillen mindkét oldalán pirosra sütöd.',
      'Egy nagy lábasban 2 ek olajon a pácból kiszedett hagymát 15–20 percig párolod, amíg puha és enyhén karamellizált.',
      'Hozzáöntöd a maradék pácot, 2 dl vizet, a leveskockát, a babérlevelet és az egész chilit.',
      'Beleteszed a csirkét és az olivabogyót, lefeded, és kis lángon 25–30 percig főzöd.',
      'Fehér rizzsel tálalod, bőven merve rá a hagymás szószból.'
    ]
  },
  {
    id: 'sn_mafe', name: 'Mafé (nyugat-afrikai mogyorós marharagu)', cuisine: 'afrikai', country: 'SN', meal: ['ebed', 'vacsora'], time: 100, servings: 6,
    desc: 'Krémes, mogyoróvajas-paradicsomos marharagu édesburgonyával és sárgarépával, fehér rizzsel.',
    about: 'A mali bambara nép ételeként született, Szenegálban és egész Nyugat-Afrikában közkedvelt. A gyarmati időkben, amikor a franciák nagy mennyiségben termesztették a földimogyorót, lett mindennapi étel.',
    tip: 'Az olaj, ami a főzés végén a tetejére ül, jelzi, hogy kész: ilyenkor a mogyoró már nem nyers ízű.',
    ing: [{ k: 'marha', a: '80 dkg lapocka' }, { k: 'mogyorovaj', a: '20 dkg natúr' }, { k: 'paradicsomszosz', a: '3 ek sűrített paradicsom' }, { k: 'hagyma', a: '2 fej' },
      { k: 'fokhagyma', a: '3 gerezd' }, { k: 'batata', a: '1 nagy (40 dkg)' }, { k: 'repa', a: '2 db' }, { k: 'kaposzta', a: '¼ fej', opt: true }, { k: 'chilipaprika', a: '1 db' },
      { k: 'rizs', a: '40 dkg (köretnek)' }, { k: 'leveskocka', a: '1 db' }, { k: 'fuszerek', a: '1 babérlevél' }, { k: 'olaj', a: '3 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A húst kockákra vágod, sózod, és egy nagy lábasban az olajon körbepirítod.',
      'Hozzáadod az apróra vágott hagymát és a fokhagymát, majd a sűrített paradicsomot, és 3 percig pirítod.',
      'A mogyoróvajat 5 dl forró vízzel simára kevered, és ráöntöd a húsra. Felöntöd még 5 dl vízzel, beleteszed a leveskockát, a babérlevelet és az egész chilit.',
      'Fedő alatt kis lángon, időnként megkeverve 50 percig főzöd. Ha nagyon besűrűsödik, egy kevés vizet adsz hozzá.',
      'Hozzáadod a nagy kockára vágott édesburgonyát, répát és káposztát, és még 25 percig főzöd, amíg a zöldség puha.',
      'Fehér rizzsel tálalod.'
    ]
  },
  // Dél-afrikai Köztársaság
  {
    id: 'za_bobotie', name: 'Bobotie (dél-afrikai fűszeres darált hús tojáskrémmel sütve)', cuisine: 'afrikai', country: 'ZA', meal: ['ebed', 'vacsora'], time: 70, servings: 6,
    desc: 'Enyhén curry-s, édes-savanyú darált hús mazsolával és lekvárral, a tetején tojásos tejkrém, sütőben sütve, sárga rizzsel.',
    about: 'Dél-Afrika nemzeti étele a fokvárosi maláj közösségtől származik, akiket a holland gyarmatosítók hoztak Délkelet-Ázsiából a 17. században. Az ázsiai fűszerek és a holland rakott ételek találkozásából született.',
    tip: 'A tojáskrémbe tegyél néhány babérlevelet: sütés közben adják a jellegzetes illatot, és szépen is mutatnak a tetején.',
    ing: [{ k: 'daralthus', a: '80 dkg marha' }, { k: 'hagyma', a: '2 fej' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'kenyer', a: '2 szelet' }, { k: 'tej', a: '3,5 dl' },
      { k: 'tojas', a: '3 db' }, { k: 'citrom', a: '1 db' }, { k: 'rizs', a: '30 dkg (köretnek, kurkumával főzve)' },
      { k: 'fuszerek', a: '2 ek curry, 1 tk kurkuma, 3 ek baracklekvár vagy chutney, 5 dkg mazsola, 4 babérlevél' }, { k: 'olaj', a: '2 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A kenyeret 1,5 dl tejbe áztatod.',
      'Az olajon megpárolod az apróra vágott hagymát és a fokhagymát, hozzáadod a curryt és a kurkumát, és fél percig pirítod.',
      'Hozzáadod a darált húst, és morzsásra pirítod. Belekevered a lekvárt, a mazsolát, a citrom levét, sózod, borsozod.',
      'Lehúzod a tűzről, belekevered a kinyomkodott kenyeret és 1 felvert tojást. Kivajazott tűzálló tálba simítod.',
      'A maradék 2 tojást a maradék 2 dl tejjel és egy csipet sóval felvered, ráöntöd a húsra, és a tetejébe szúrod a babérleveleket.',
      '180 fokos sütőben 35–40 percig sütöd, amíg a krém megszilárdul és aranybarna. Kurkumás rizzsel és chutney-val tálalod.'
    ]
  },
  {
    id: 'za_chakalaka', name: 'Chakalaka (dél-afrikai csípős zöldség-babragu)', cuisine: 'afrikai', country: 'ZA', meal: ['ebed', 'vacsora'], time: 35, servings: 4,
    desc: 'Csípős, curry-s paprikás-répás zöldségragu sült babbal. Grillezett hús mellé köretként vagy kenyérrel önálló ételként.',
    about: 'Johannesburg környéki aranybányák munkásai főzték konzervekből és olcsó zöldségekből. Ma a dél-afrikai grillezés, a braai elmaradhatatlan kísérője.',
    tip: 'Másnapra még jobb, és hidegen is finom.',
    ing: [{ k: 'bab', a: '1 doboz sült bab paradicsomszószban' }, { k: 'repa', a: '3 db' }, { k: 'paprika', a: '2 db (piros és zöld)' }, { k: 'hagyma', a: '1 fej' },
      { k: 'paradicsom', a: '2 db' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'gyomber', a: '2 cm' }, { k: 'chilipaprika', a: '1–2 db' },
      { k: 'fuszerek', a: '2 tk curry, 1 tk pirospaprika' }, { k: 'olaj', a: '3 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Az olajon megpárolod az apróra vágott hagymát, majd hozzáadod a fokhagymát, a reszelt gyömbért és a chilit.',
      'Beleteszed a curryt és a pirospaprikát, és fél percig kevergeted.',
      'Hozzáadod a kockára vágott paprikát és a durvára reszelt répát, és 8 percig párolod.',
      'Belekevered a kockára vágott paradicsomot, és 5 percig főzöd.',
      'Hozzáadod a sült babot a szószával, sózod, és még 5 percig főzöd. Melegen vagy hidegen, grillhús vagy kenyér mellé tálalod.'
    ]
  },
  // Kenya
  {
    id: 'ke_kuku_paka', name: 'Kuku paka (kenyai kókuszos csirkecurry)', cuisine: 'afrikai', country: 'KE', meal: ['ebed', 'vacsora'], time: 60, servings: 4,
    desc: 'Grillezett csirke krémes, kókusztejes-kurkumás curryszószban, főtt tojással, a kenyai partvidék ízeivel.',
    about: 'Kenya tengerparti, szuahéli konyhájából, Mombasa környékéről származik, ahol évszázadok óta keveredik az afrikai, az arab és az indiai főzés. A csirkét előbb grillezik, ettől lesz füstös íze.',
    tip: 'A csirkét először grillezd vagy süsd meg erős tűzön, csak utána tedd a szószba: ez adja a kuku paka füstös jellegét.',
    ing: [{ k: 'csirkecomb', a: '1 kg' }, { k: 'kokusztej', a: '2 doboz (8 dl)' }, { k: 'hagyma', a: '2 fej' }, { k: 'paradicsom', a: '2 db' }, { k: 'fokhagyma', a: '4 gerezd' },
      { k: 'gyomber', a: '3 cm' }, { k: 'chilipaprika', a: '1–2 db' }, { k: 'tojas', a: '4 db, főtt', opt: true }, { k: 'citrom', a: '1 db' }, { k: 'zoldfuszer', a: 'koriander' },
      { k: 'rizs', a: '30 dkg (köretnek)' }, { k: 'fuszerek', a: '1 tk kurkuma, 1 tk kömény, 1 tk koriandermag, ½ tk garam masala' }, { k: 'olaj', a: '2 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A reszelt fokhagyma és gyömbér felét összekevered a citrom levével, a kurkuma felével és sóval, és bekened vele a csirkét. 20 percig pácolod.',
      'A combokat forró grillen, grillserpenyőben vagy a sütő grillfokozatán mindkét oldalukon színesre sütöd.',
      'Egy lábasban az olajon megpárolod az apróra vágott hagymát, a maradék fokhagymát, gyömbért és chilit, majd a fűszereket.',
      'Hozzáadod a felkockázott paradicsomot, és 5 percig főzöd, majd ráöntöd a kókusztejet.',
      'Beleteszed a csirkét és a félbevágott főtt tojásokat, és kis lángon 25 percig főzöd, amíg a szósz besűrűsödik.',
      'Friss korianderrel, rizzsel vagy lepénnyel tálalod.'
    ]
  },
  // Mozambik
  {
    id: 'mz_piri_piri', name: 'Frango piri-piri (mozambiki csípős grillcsirke)', cuisine: 'afrikai', country: 'MZ', meal: ['ebed', 'vacsora'], time: 60, servings: 4,
    desc: 'Csípős, citromos-fokhagymás chilipácban érlelt, ropogósra sütött csirke, a pác maradékából főzött szósszal, sült krumplival.',
    about: 'A piri-piri egy apró, erős afrikai chili szuahéli neve. A portugál telepesek Mozambikban ismerték meg, és az ő révükön lett az ételből világszerte ismert grillcsirke.',
    tip: 'Ha kiterítve, a gerincét kivágva sütöd az egész csirkét, egyenletesen és gyorsan átsül, a bőre pedig ropogós lesz.',
    ing: [{ k: 'csirkecomb', a: '1,2 kg (vagy egy egész, kiterített csirke)' }, { k: 'chilipaprika', a: '3–6 db piros chili' }, { k: 'paprika', a: '1 piros, sütve vagy közvetlenül' }, { k: 'fokhagyma', a: '5 gerezd' },
      { k: 'citrom', a: '2 db' }, { k: 'ecet', a: '2 ek' }, { k: 'krumpli', a: '1 kg (köretnek)' }, { k: 'salata', a: 'tálaláshoz', opt: true },
      { k: 'fuszerek', a: '2 tk pirospaprika, 1 tk szárított oregánó, 1 babérlevél' }, { k: 'olaj', a: '1 dl' }, { k: 'so', a: '2 tk' }],
    steps: [
      'A chilit, a paprikát, a fokhagymát, a citromok levét és reszelt héját, az ecetet, a pirospaprikát, az oregánót, az olajat és a sót simára turmixolod.',
      'A csirkét több helyen bevagdosod, a szósz felével alaposan bedörzsölöd, és legalább 1 órára (vagy egy éjszakára) hűtőbe teszed. A szósz másik felét félreteszed.',
      'A krumplit cikkekre vágod, olajjal, sóval megforgatod, és tepsibe teszed.',
      'A csirkét a krumplira teszed, és 220 fokos sütőben 40–45 percig sütöd, félidőben a pác maradékával megkenve. A végén pár percre grillfokozatra kapcsolhatod.',
      'A félretett szószt egy kis lábasban a babérlevéllel 5 percig főzöd.',
      'A csirkét a krumplival, salátával és a csípős szósszal tálalod.'
    ]
  }
]);

// a toum köret / mártás: a Ma oldalon és a heti tervben nem főétel
App.SIDE_IDS_EXTRA = (App.SIDE_IDS_EXTRA || []).concat(['za_chakalaka', 'ar_alfajores', 'cl_sopaipillas', 'lb_toum', 'br_brigadeiro', 'br_pao_queijo', 'in_naan', 'fr_gratin', 'lb_fattoush', 'jp_miso_leves']);
App.HARD_RECIPES = (App.HARD_RECIPES || []).concat(['tr_lahmacun']);

// Levesek jelölése (a Ma oldal „Leves” szűrőjéhez és ahhoz, hogy a „Bármi” ne levest dobjon fel)
(function () {
  const SOUPS = ['gr_fasolada', 'pt_caldo_verde', 'fr_hagymaleves', 'pl_barszcz', 'id_soto_ayam', 'vn_pho_ga', 'jp_miso_leves', 'kr_kimchi_jjigae', 'tr_mercimek'];
  App.RECIPES.forEach(function (r) { if (SOUPS.indexOf(r.id) !== -1 && !r.acat) r.acat = 'leves'; });
})();

// Receptfotók (img/recipes, forrás: img/recipes/CREDITS.md): csak az itt felsorolt, ellenőrzött fotók jelennek meg.
// Mindegyik az adott ételt mutatja; ahol nem volt biztosan jó kép, ott inkább nincs fotó.
(function () {
  const IDS = ['aglio_olio', 'albondigas', 'almas_pite_gyors', 'ar_alfajores', 'ar_milanesa_napolitana', 'arrabbiata', 'arroz_con_pollo', 'arroz_rojo', 'babgulyas', 'bananos_palacsinta', 'bo_sopa_mani', 'bolognai', 'br_brigadeiro', 'br_moqueca', 'br_pao_queijo', 'br_parmegiana', 'br_picanha', 'bundas_kenyer', 'burrito_bowl', 'cacciatore', 'caprese', 'carbonara', 'ceviche', 'chili', 'chimichurri_steak', 'choripan', 'chorizos_csicseri', 'chow_mein', 'citromos_csirke', 'cl_cazuela', 'cl_porotos_granados', 'cl_sopaipillas', 'cn_dan_dan', 'cn_hong_shao_rou', 'cn_jiaozi', 'cn_yuxiang_qiezi', 'co_ajiaco', 'co_arepas', 'crema_catalana', 'csirkepaprikas', 'csirkes_rizotto', 'csirkes_wrap', 'ec_locro_papa', 'edes_savanyu', 'eg_ful_medames', 'eg_koshari', 'elote_salata', 'empanada', 'enchiladas', 'es_croquetas', 'es_fabada', 'es_pisto', 'et_doro_wat', 'fajitas', 'falafel', 'feijoada', 'fr_coq_au_vin', 'fr_crepe', 'fr_croque', 'fr_gratin', 'fr_hagymaleves', 'fr_quiche', 'gambas_ajillo', 'gazpacho', 'gh_groundnut_soup', 'gnocchi', 'gorog_salata', 'gr_fasolada', 'gr_gemista', 'gr_keftedes', 'gr_muszaka', 'gr_pastitsio', 'gr_spanakopita', 'gr_stifado', 'guacamole', 'gulyasleves', 'hr_brudet', 'hr_pasticada', 'hr_strukli', 'huancaina', 'huevos_rancheros', 'hummusz', 'husleves', 'id_gado_gado', 'id_mie_goreng', 'id_nasi_goreng', 'id_rendang', 'id_sate_ayam', 'id_soto_ayam', 'in_aloo_gobi', 'in_biryani', 'in_butter_chicken', 'in_chana_masala', 'in_dal_tadka', 'in_naan', 'in_palak_paneer', 'it_cacio_pepe', 'it_ossobuco', 'it_parmigiana', 'it_saltimbocca', 'jp_gyoza', 'jp_miso_leves', 'jp_okonomiyaki', 'jp_oyakodon', 'jp_teriyaki', 'jp_tonkatsu', 'jp_yakisoba', 'khao_pad', 'kinai_sult_rizs', 'kinai_uborkasalata', 'kr_bibimbap', 'kr_bulgogi', 'kr_japchae', 'kr_kimchi_jjigae', 'kr_pajeon', 'kr_yangnyeom', 'kung_pao', 'larb', 'lasagne', 'lb_fattoush', 'lb_mujaddara', 'lb_shawarma', 'lb_shish_tawook', 'lb_toum', 'lecso', 'lencsefozelek', 'lomo_saltado', 'ma_harira', 'ma_kefta_tajine', 'ma_kuszkusz', 'mapo_tofu', 'marha_brokkoli', 'massaman', 'melegszendvics', 'mezes_csirke', 'minestrone', 'mx_birria', 'mx_carnitas', 'mx_cochinita', 'mz_piri_piri', 'ng_jollof', 'ng_suya', 'omlett', 'pabellon', 'pad_kra_pao', 'pad_thai', 'padlizsankrem', 'paella', 'palacsinta', 'pan_con_tomate', 'panzanella', 'paradicsomleves', 'paradicsomos_tojas', 'parolt_hal_gyomber', 'pastel_choclo', 'patatas_bravas', 'pe_aji_gallina', 'pe_arroz_chaufa', 'pe_causa', 'pe_pollo_brasa', 'pesto_teszta', 'pizza_margherita', 'pl_barszcz', 'pl_bigos', 'pl_pierogi', 'pl_placki', 'pl_schabowy', 'pl_zrazy', 'pollo_ajillo', 'pt_arroz_marisco', 'pt_bacalhau_bras', 'pt_bifana', 'pt_caldo_verde', 'pt_frango_piri', 'pt_pastel_nata', 'py_sopa_paraguaya', 'quesadilla', 'r_brassoi', 'r_jokai', 'r_krumplis_teszta', 'r_lasagne', 'r_lecsos_tarhonya', 'r_pasztorpite', 'r_rakott_kaposzta', 'r_sertesporkolt', 'r_stefania', 'r_szekelykaposzta', 'r_tikka', 'rakott_brokkoli', 'rakott_krumpli', 'rakott_teszta', 'rantott_csirke', 'rantotta', 'ratatouille', 'rizibizi', 'rs_cevapi', 'rs_karadjordjeva', 'rs_pasulj', 'rs_pljeskavica', 'sajtos_teszta', 'sate_csirke', 'shakshuka', 'sn_mafe', 'sn_yassa', 'souvlaki', 'spenotfozelek', 'sult_csirkecomb', 'sult_hal', 'tabule', 'tacos', 'tejbegriz', 'thai_tokleves', 'thai_zold_curry', 'tn_brik', 'tn_lablabi', 'toltott_paprika', 'tom_kha', 'tom_yum', 'tonhalas_salata', 'tortilla_espanola', 'tortilla_leves', 'tr_cilbir', 'tr_karniyarik', 'tr_kofte', 'tr_lahmacun', 'tr_menemen', 'tr_mercimek', 'tr_tavuk_sis', 'turogomboc', 'turos_csusza', 'tzatziki', 'us_buffalo_wings', 'us_fried_chicken', 'us_mac_cheese', 'us_pancake', 'us_pulled_pork', 'us_smash_burger', 'uy_chivito', 've_reina_pepiada', 'vn_banh_mi', 'vn_bo_luc_lac', 'vn_bun_cha', 'vn_goi_cuon', 'vn_pho_ga', 'vn_thit_kho', 'za_bobotie', 'za_chakalaka', 'zabkasa', 'zoldsegleves'];
  const set = {}; IDS.forEach(function (id) { set[id] = true; });
  App.RECIPES.forEach(function (r) { if (!r.photo && set[r.id]) r.photo = 'img/recipes/' + r.id + '.jpg'; });
})();
