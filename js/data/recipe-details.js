// Konyhák, és a recipes.js-ben lévő receptek részletesebb leírása (V3.1).
// Minden recept kap: cuisine (konyha), desc (rövid leírás), és ahol van, részletesebb lépéseket.
window.App = window.App || {};

App.CUISINES = [
  { id: 'hazai', name: 'Hazai kedvencek', icon: '🏠' },
  { id: 'olasz', name: 'Olasz', icon: '🍝' },
  { id: 'mediterran', name: 'Mediterrán', icon: '🫒' },
  { id: 'spanyol', name: 'Spanyol', icon: '🥘' },
  { id: 'thai', name: 'Thai', icon: '🍜' },
  { id: 'kinai', name: 'Kínai', icon: '🥢' },
  { id: 'mexikoi', name: 'Mexikói', icon: '🌮' },
  { id: 'delamerikai', name: 'Dél-amerikai', icon: '🌎' }
];

App.RECIPE_DETAILS = {
  rantotta: { desc: 'Krémes, puha rántotta pár perc alatt. A titka a közepes láng és a folyamatos kevergetés.', steps: [
    'Ha teszel bele hagymát, apróra vágva a vajon 3–4 perc alatt üvegesre párolod.',
    'A tojásokat egy tálban villával felvered, és megsózod.',
    'Közepes lángon a serpenyőbe öntöd, és fakanállal folyamatosan, a serpenyő aljáról tolva kevergeted.',
    'Akkor húzod le a tűzről, amikor még kicsit krémes, nedves. A forró serpenyőben még tovább sül. Kenyérrel tálalod.'] },
  omlett: { desc: 'Puha, összehajtott omlett olvadt sajttal és sonkával. Gyors reggeli vagy vacsora.', steps: [
    'A tojást a tejjel és egy csipet sóval villával habosra vered.',
    'Egy tapadásmentes serpenyőben a vajat közepes lángon felolvasztod, és ráöntöd a tojást.',
    'Kis lángon hagyod megszilárdulni. Közben a széleket egy lapáttal a közepe felé húzhatod, hogy a nyers rész kifollyon alá.',
    'Amikor a teteje már csak kicsit folyós, az egyik felére szórod a sajtot és a sonkát, a másik felét ráhajtod, és 1 percig még sütöd, hogy a sajt megolvadjon.'] },
  bundas_kenyer: { desc: 'Tojásos bundában aranybarnára sült kenyér. Sósan fokhagymával, édesen fahéjas cukorral is jó.', steps: [
    'A tojást a tejjel és egy csipet sóval egy lapos tányérban felvered.',
    'A kenyérszeleteket mindkét oldalukon megforgatod benne, hogy kicsit beigyák a tojást, de ne ázzanak szét.',
    'Egy serpenyőben ujjnyi olajat felforrósítasz, és a szeleteket oldalanként 2–3 perc alatt aranybarnára sütöd.',
    'Papírtörlőre szeded, hogy a felesleges olaj lecsepegjen. Sósan fokhagymával, édesen fahéjas cukorral tálalod.'] },
  melegszendvics: { desc: 'Sütőben sült sajtos-sonkás szendvics. Ami a hűtőben maradt, nagyjából mind ráfér.', steps: [
    'A sütőt 200 °C-ra melegíted, egy tepsit sütőpapírral bélelsz.',
    'A kenyérszeleteket vékonyan megkened vajjal, és a tepsire teszed.',
    'Mindegyikre sonkát és paradicsomkarikát teszel, majd bőven megszórod reszelt sajttal.',
    '8–10 percig sütöd, amíg a sajt megolvad és kicsit megpirul.'] },
  zabkasa: { desc: 'Meleg, laktató reggeli zabpehelyből és tejből, friss gyümölccsel.', steps: [
    'Egy kis lábasban a zabpelyhet a tejjel és egy csipet sóval közepes lángon felforralod.',
    'Folyamatos kevergetés mellett 3–4 percig főzöd, amíg krémesre sűrűsödik. Ha túl sűrű, egy kevés tejjel lazítod.',
    'Tálba szeded, karikázott banánnal, bogyós gyümölccsel és mézzel tálalod.'] },
  palacsinta: { desc: 'Vékony, hajlékony magyar palacsinta lekvárral vagy kakaóval töltve.', steps: [
    'Egy tálban a lisztet, a tojásokat, a cukrot, egy csipet sót és a tej felét habverővel csomómentesre kevered.',
    'Apránként hozzáöntöd a maradék tejet és az olajat, amíg a tészta tejszín sűrűségű lesz. Ha lehet, 15 percig pihenteted.',
    'Egy palacsintasütőt vagy serpenyőt jól felforrósítasz, vékonyan kiolajozod, és egy merőkanálnyi tésztát öntesz bele, körbeforgatva, hogy vékonyan elterüljön.',
    'Amikor a széle elválik és az alja aranyszínű (kb. 1 perc), megfordítod, és a másik oldalát fél percig sütöd.',
    'Lekvárral vagy kakaós cukorral töltöd és feltekered.'] },
  tejbegriz: { desc: 'Gyerekkori kedvenc: tejben főtt, krémes búzadara kakaóval vagy fahéjjal.', steps: [
    'A tejet a cukorral és egy csipet sóval egy lábasban felforralod. Figyelj, mert könnyen kifut.',
    'Folyamatos keverés mellett, vékony sugárban beleszórod a grízt, így nem lesz csomós.',
    'Kis lángon, kevergetve 3–4 percig főzöd, amíg besűrűsödik.',
    'Lehúzod a tűzről, belekevered a vajat, és kakaóval vagy fahéjas cukorral megszórva tálalod.'] },
  turogomboc: { desc: 'Puha túrógombóc vajas-pirított morzsában, tejföllel és porcukorral.', steps: [
    'A túrót villával összetöröd, és összekevered a tojással, a grízzel és egy csipet sóval. Letakarva 30 percig hűtőben pihenteted, hogy a gríz megszívja magát.',
    'Közben a morzsát a vajon, folyamatosan kevergetve aranybarnára pirítod.',
    'Egy nagy lábasban vizet forralsz, és megsózod. Vizes kézzel diónyi gombócokat formázol.',
    'A gombócokat a lobogó vízbe teszed, és 10–12 percig főzöd. Akkor jók, ha feljöttek a víz tetejére, és még pár percig ott gyöngyöztek.',
    'Szűrőkanállal kiszeded, és a pirított morzsában megforgatod. Tejföllel és porcukorral tálalod.'] },
  paprikas_krumpli: { desc: 'Kiadós, egyszerű egytálétel kolbásszal. Olcsó, laktató és mindenki szereti.', steps: [
    'A hagymát apróra vágod, és az olajon 4–5 perc alatt üvegesre párolod.',
    'Lehúzod a tűzről, megszórod pirospaprikával, és gyorsan elkevered.',
    'Hozzáadod a karikára vágott kolbászt, a felkockázott krumplit, valamint a paprikát és a paradicsomot, és visszateszed a tűzre.',
    'Annyi vizet öntesz alá, hogy épp ellepje, és megsózod.',
    'Fedő alatt, közepes lángon kb. 25 percig főzöd, amíg a krumpli puha. A végén kicsit összetörhetsz pár krumplit, ettől sűrűbb lesz a szaft.'] },
  lecso: { desc: 'Nyári klasszikus paprikából és paradicsomból, kolbásszal vagy tojással.', steps: [
    'A hagymát félkarikákra vágod, és az olajon 5 percig üvegesre párolod. Ha teszel bele kolbászt, karikára vágva most jöhet, és 2 percig vele pirítod.',
    'Hozzáadod a felcsíkozott paprikát, és 10 percig párolod, amíg kicsit megpuhul.',
    'Beleteszed a feldarabolt paradicsomot, megsózod, és a pirospaprikával ízesíted. 10–15 percig főzöd, amíg a paradicsom szétesik és szaftos lesz.',
    'Ha tojásosan szereted, a végén felvert tojást keversz bele, és addig főzöd, amíg megszilárdul. Kenyérrel vagy rizzsel tálalod.'] },
  tojasos_nokedli: { desc: 'Pirított nokedli tojással összesütve, ecetes salátával. Hétköznapi gyors ebéd.', steps: [
    'A lisztet 2 tojással, egy kis sóval és kb. 2,5 dl vízzel sűrű galuskatésztává kevered. Fakanállal addig dolgozd, amíg hólyagos lesz.',
    'Egy nagy lábasban sós vizet forralsz, és a tésztát nokedliszaggatóval beleszaggatod. Ha feljöttek a víz tetejére, szűrőkanállal kiszeded, és hideg vízzel leöblíted.',
    'Egy serpenyőben az olajon a nokedlit 2–3 percig forgatod, hogy átmelegedjen.',
    'Ráöntöd a maradék 4 felvert, megsózott tojást, és rántottaszerűen addig sütöd, amíg a tojás megszilárdul.',
    'Ecetes salátával vagy uborkasalátával tálalod.'] },
  csirkepaprikas: { desc: 'A magyar konyha egyik ikonja: tejfölös paprikás szaftban párolt csirke nokedlivel.', steps: [
    'A hagymát apróra vágod, és az olajon 5 percig üvegesre párolod.',
    'Lehúzod a tűzről a lábast, pirospaprikát szórsz rá, és gyorsan elkevered.',
    'Visszateszed a tűzre, hozzáadod a csirkedarabokat, a felkockázott paprikát és paradicsomot, és egy kevés vizet öntesz alá. Megsózod.',
    'Fedő alatt, kis lángon 35–40 percig párolod. Ha elfőné a levét, kevés vizet pótolsz.',
    'Közben nokedlit főzöl a lisztből, 2 tojásból, sóból és kb. 2 dl vízből.',
    'A tejfölt egy kevés liszttel és egy merőkanálnyi forró szafttal elkevered (így nem csapódik ki), majd a paprikáshoz öntöd, és egyszer összeforralod. Nokedlivel tálalod.'] },
  rantott_csirke: { desc: 'Ropogós panírban sült csirkemell selymes krumplipürével. Vasárnapi klasszikus.', steps: [
    'A krumplit meghámozod, felkockázod, és sós vízben 15–20 perc alatt puhára főzöd.',
    'Leszűröd, hozzáadod a vajat és a meleg tejet, és krumplinyomóval vagy villával simára pürésíted. Sóval ízesíted.',
    'A csirkemellet kb. 1 cm vastag szeletekre vágod, fóliák között kiklopfolod, és mindkét oldalát megsózod.',
    'Három tányérba előkészíted a lisztet, a felvert tojást és a morzsát. A szeleteket lisztbe, felvert tojásba, majd morzsába forgatod.',
    'Egy serpenyőben ujjnyi olajat felforrósítasz, és a szeleteket oldalanként 3–4 perc alatt aranybarnára sütöd. Papírtörlőre szeded, és a pürével tálalod.'] },
  sult_csirkecomb: { desc: 'Egytepsis sült csirkecomb ropogós bőrrel és fűszeres krumplival.', steps: [
    'A sütőt 200 °C-ra melegíted.',
    'A krumplit héjastul vagy hámozva cikkekre vágod. A hagymát negyedekre vágod, a fokhagymagerezdeket egészben hagyod.',
    'A combokat bedörzsölöd sóval, pirospaprikával, rozmaringgal és kakukkfűvel.',
    'A tepsibe teszed a krumplit, a hagymát és a fokhagymát, megsózod, és meglocsolod olajjal. Ráfekteted a combokat, bőrös felükkel felfelé.',
    'Kb. 50 percig sütöd, amíg a bőr ropogós és a krumpli puha. A comb akkor kész, ha a csontnál megszúrva tiszta lé folyik ki belőle.'] },
  gulyasleves: { desc: 'Sűrű, paprikás marhahúsleves zöldséggel és krumplival. A magyar konyha zászlóshajója.', steps: [
    'A hagymát apróra vágod, és az olajon 5 percig üvegesre párolod. Rádobod a 2 cm-es kockákra vágott húst, és addig pirítod, amíg minden oldala kifehéredik.',
    'Lehúzod a tűzről, pirospaprikát szórsz rá, és hozzáadod a köményt és a zúzott fokhagymát.',
    'Visszateszed a tűzre, felöntöd kevés vízzel, megsózod, és fedő alatt kb. 1 órát párolod. Időnként pótolod az elfőtt vizet.',
    'Hozzáadod a felkarikázott répát és petrezselyemgyökeret, a paprikát, a paradicsomot és a felkockázott krumplit, majd felöntöd kb. 2 liter vízzel.',
    'Addig főzöd, amíg a hús és a zöldségek is megpuhulnak (kb. 30 perc). Ha szereted, csipetkét is főzhetsz bele.'] },
  husleves: { desc: 'Tiszta, aranyszínű vasárnapi húsleves zöldségekkel és cérnametélttel.', steps: [
    'A húst egy nagy lábasban hideg vízzel felöntöd, és lassan forrásig melegíted. A felgyűlő szürke habját szűrőkanállal leszeded.',
    'Hozzáadod a megtisztított egész zöldségeket, a hagymát (héjastul, ettől szép a színe), a szemes borsot és a babérlevelet. Megsózod.',
    'Kis lángon, fedő nélkül vagy résnyire nyitott fedővel 2 órán át gyöngyözteted. Ha erősen forr, zavaros lesz.',
    'Közben külön lábasban kifőzöd a cérnametéltet.',
    'A levest leszűröd, a zöldséget és a húst felszeleteled, és a tésztával együtt tálalod.'] },
  zoldsegleves: { desc: 'Könnyű, gyors zöldségleves rántással besűrítve. Jó hűtőürítő.', steps: [
    'A répát, petrezselymet, zellert és krumplit apró kockákra vágod, a hagymát apróra vágod.',
    'Egy lábasban az olajon 5 percig párolod a zöldségeket (a krumpli nélkül).',
    'Rászórod a lisztet, és 1 percig kevergetve átpirítod, ez a rántás. Utána fokozatosan, keverés mellett felöntöd 1,5 liter vízzel.',
    'Hozzáadod a krumplit, a borsót és a leveskockát, megsózod, és 20 percig főzöd, amíg minden puha.',
    'Tálaláskor friss petrezselyemmel megszórhatod.'] },
  paradicsomleves: { desc: 'Édeskés, bazsalikomos paradicsomleves betűtésztával vagy rizzsel.', steps: [
    'A vajat egy lábasban felolvasztod, rászórod a lisztet, és világosra pirítod (rántás).',
    'Folyamatos keverés mellett felöntöd a passatával, majd 5 dl vízzel.',
    'Cukorral, sóval és bazsalikommal ízesíted, és 10 percig főzöd. Kóstold meg: legyen édeskés, de ne túl édes.',
    'Közben külön kifőzöd a tésztát vagy a rizst, és a leveshez adod tálaláskor.'] },
  rakott_krumpli: { desc: 'Rétegezett krumpli tojással, kolbásszal és sok tejföllel, aranybarnára sütve.', steps: [
    'A krumplit héjában sós vízben 20–25 perc alatt megfőzöd. A tojásokat 10 perc alatt keményre főzöd. Hagyod kihűlni.',
    'A krumplit és a tojást meghámozod és felkarikázod. A kolbászt vékony karikákra vágod.',
    'A sütőt 180 °C-ra melegíted, egy tűzálló tálat kivajazol.',
    'Rétegezed: krumpli (enyhén sózva), tojás, kolbász, tejföl, majd újra. A tetejére krumpli és bőven tejföl kerül.',
    'Megszórod sajttal, és 30–35 percig sütöd, amíg a teteje aranybarna. 10 perc pihentetés után szeleteled.'] },
  turos_csusza: { desc: 'Tészta túróval, tejföllel és ropogós szalonnapörccel. Igazi magyar komfortétel.', steps: [
    'A tésztát bő, sós vízben a csomagoláson írt ideig kifőzöd, majd leszűröd.',
    'A szalonnát apró kockákra vágod, és egy serpenyőben kis lángon ropogósra sütöd (pörc). A kisült zsírt nem öntöd ki.',
    'A forró tésztát a szalonnazsírral összeforgatod.',
    'Tányérra szeded, rámorzsolod a túrót, rákanalazod a tejfölt, és megszórod a pörccel. Ha szereted, borsozd meg.'] },
  kaposztas_teszta: { desc: 'Édeskésre pirított káposzta tésztával és sok borssal. Édesen és sósan is eszik.', steps: [
    'A káposztát lereszeled vagy vékonyra gyalulod, megsózod, és 15 percig állni hagyod, majd a levét kinyomkodod.',
    'Egy nagy serpenyőben az olajon a cukrot kevergetés nélkül karamellizálod, amíg aranybarna.',
    'Rádobod az apróra vágott hagymát és a káposztát, és közepes lángon, gyakran kevergetve 20–25 percig barnára pirítod.',
    'Közben a tésztát sós vízben kifőzöd és leszűröd.',
    'A tésztát összeforgatod a káposztával, és bőven megborsozod.'] },
  bolognai: { cuisine: 'olasz', desc: 'Darált húsos paradicsomos ragú spagettivel. A világ egyik legkedveltebb tésztája.', steps: [
    'A hagymát és a fokhagymát apróra vágod, a répát lereszeled, és az olajon 5 percig párolod.',
    'Hozzáadod a darált húst, és fakanállal morzsásra törve addig pirítod, amíg elfő a leve és kicsit megpirul.',
    'Felöntöd a paradicsomszósszal, sózod, és oregánóval, bazsalikommal fűszerezed. Kis lángon legalább 20 percig főzöd. Minél tovább főzöd, annál finomabb.',
    'Közben a spagettit bő, sós vízben al dente kifőzöd.',
    'A tésztát a ragúval összeforgatod, és reszelt sajttal tálalod.'] },
  carbonara: { cuisine: 'olasz', desc: 'Római klasszikus: tojásos-sajtos krémes szósz ropogós szalonnával, tejszín nélkül.', steps: [
    'A tésztát bő, sós vízben al dente kifőzöd. Leszűrés előtt egy bögre főzővizet félreteszel.',
    'Közben a szalonnát csíkokra vágod, és egy nagy serpenyőben ropogósra sütöd.',
    'Egy tálban a tojást a reszelt sajttal és bőven borssal sűrű krémmé kevered.',
    'A leszűrt tésztát a szalonnás serpenyőbe teszed, és lehúzod a tűzről. Ez fontos, különben a tojás rántottává sül.',
    'Ráöntöd a tojásos keveréket és egy kevés főzővizet, és gyorsan forgatod, amíg krémes szósszá áll össze. Azonnal tálalod.'] },
  sajtos_teszta: { desc: 'Gyors diákétel: forró tészta tejföllel, sonkával és olvadó sajttal.', steps: [
    'A tésztát sós vízben kifőzöd és leszűröd.',
    'Amíg forró, összekevered a tejföllel, a felkockázott sonkával és a reszelt sajt felével, hogy a sajt megolvadjon.',
    'Tányérra szeded, és a maradék sajttal megszórva tálalod.'] },
  rakott_teszta: { desc: 'Paradicsomos darált húsos tészta tejfölös-sajtos tetővel, sütőben sütve.', steps: [
    'A hagymát apróra vágod, és az olajon 5 percig párolod. Hozzáadod a darált húst, és morzsásra pirítod.',
    'Felöntöd a paradicsomszósszal, sózod, oregánóval fűszerezed, és 10 percig főzöd.',
    'Közben a tésztát a csomagoláson írt idő felénél leszűröd. A sütőben még tovább puhul.',
    'A sütőt 200 °C-ra melegíted. A tésztát összekevered a ragúval, és tűzálló tálba teszed.',
    'A tetejét megkened tejföllel, bőven megszórod reszelt sajttal, és 20 percig sütöd, amíg a sajt aranybarna.'] },
  toltott_paprika: { desc: 'Darált hússal és rizzsel töltött paprika édeskés paradicsomszószban.', steps: [
    'A rizst 5 percig előfőzöd, leszűröd és kihűtöd.',
    'A darált húst összegyúrod a rizzsel, a tojással, a lereszelt hagymával, sóval, borssal és pirospaprikával.',
    'A paprikák tetejét kivágod, a magházat kikaparod, és a töltelékkel lazán megtöltöd őket. Ne tömd túl, mert a rizs még megdagad.',
    'A paradicsomszószt egy nagy lábasban 5 dl vízzel, a cukorral és sóval felforralod, és belefekteted a paprikákat. Fedő alatt, kis lángon kb. 1 órát főzöd.',
    'A végén a lisztből kevés olajon világos rántást készítesz, hideg vízzel csomómentesre kevered, és a szószhoz adva besűríted. Főtt krumplival tálalod.'] },
  rizibizi: { desc: 'Borsós rizs, népszerű köret húsok mellé, de magában is finom.', steps: [
    'A hagymát apróra vágod, és az olajon 3–4 percig üvegesre párolod.',
    'Rádobod a rizst, és 1–2 percig kevergetve pirítod, amíg üveges lesz.',
    'Felöntöd a rizs kétszeresének megfelelő sós vízzel, és hozzáadod a borsót.',
    'Felforralod, majd fedő alatt, a lehető legkisebb lángon 15–18 percig főzöd. Közben ne emeld fel a fedőt.',
    'Villával fellazítod, és belekevered a vajat.'] },
  csirkes_rizotto: { cuisine: 'olasz', desc: 'Krémes olasz rizsétel gombával és csirkével, vajjal és parmezánnal.', steps: [
    'Az alaplét egy kis lábasban felforralod, és melegen tartod.',
    'A csirkét csíkokra vágod, megsózod, és 2 ek olajon 5 perc alatt átsütöd, majd félreteszed.',
    'Ugyanabban a lábasban a hagymát üvegesre párolod, hozzáadod a felszeletelt gombát, és 5 percig pirítod.',
    'Rádobod a rizst, és 1 percig forgatod, amíg minden szemet bevon az olaj.',
    'Merőkanalanként adagolod hozzá a forró alaplét, folyamatosan kevergetve, és csak akkor öntesz újabbat, ha az előzőt felszívta. Kb. 18 perc alatt lesz krémes, de még harapható.',
    'Visszateszed a csirkét, lehúzod a tűzről, és belekevered a vajat és a reszelt sajtot. 2 percig pihenteted.'] },
  gombapaprikas: { desc: 'Húsmentes paprikás tejfölös gombából, nokedlivel vagy tésztával.', steps: [
    'A hagymát apróra vágod, és az olajon 4–5 percig üvegesre párolod.',
    'Lehúzod a tűzről, megszórod pirospaprikával, és elkevered.',
    'Hozzáadod a felszeletelt gombát, megsózod, és a saját levében 10 percig párolod.',
    'A tejfölt a liszttel és egy kevés forró szafttal simára kevered, a gombához adod, és egyszer összeforralod.',
    'Nokedlivel vagy tésztával tálalod.'] },
  borsofozelek: { desc: 'Édeskés, selymes zöldborsófőzelék. Fasírttal vagy tükörtojással is jó.', steps: [
    'A borsót egy lábasban kevés vízzel, sóval és a cukorral 10 percig puhára párolod.',
    'A lisztet a hideg tejjel csomómentesen elkevered.',
    'A borsóhoz öntöd, és folyamatos keverés mellett összeforralod, amíg besűrűsödik.',
    'A végén belekevered a vajat és az apróra vágott petrezselyemzöldet.'] },
  tokfozelek: { desc: 'Kapros-tejfölös tökfőzelék enyhe ecetes savanykássággal.', steps: [
    'A hagymát apróra vágod, és az olajon üvegesre párolod.',
    'Rádobod a reszelt tököt, megsózod, és a saját levében, fedő alatt 10–15 percig puhára párolod.',
    'A tejfölt a liszttel és egy kevés főzőlével simára kevered, a tökhöz adod, és összeforralod.',
    'Ecettel és kaporral ízesíted. Kóstold meg: kellemesen savanykás legyen.'] },
  krumplifozelek: { desc: 'Babérleveles, tejfölös krumplifőzelék, mellé virslivel vagy kolbásszal.', steps: [
    'A krumplit meghámozod, felkockázod, és babérlevéllel, sós vízben 15 percig főzöd. A víz épp ellepje.',
    'Egy kis serpenyőben az olajon az apróra vágott hagymát megpárolod, rászórod a lisztet, és világos rántást készítesz.',
    'A rántást hideg vízzel csomómentesre kevered, és a krumplihoz öntöd. Összeforralod.',
    'Tejföllel és ecettel ízesíted, és még egyszer felforralod. Mellé virslit vagy kolbászt sütsz.'] },
  spenotfozelek: { desc: 'Fokhagymás spenótfőzelék ropogós szélű tükörtojással.', steps: [
    'Egy lábasban az olajon fél percig futtatod a zúzott fokhagymát, majd hozzáadod a spenótot (a fagyasztottat nem kell kiolvasztani).',
    'A lisztet a hideg tejjel csomómentesen elkevered, és a spenóthoz öntöd.',
    'Kevergetve sűrűre főzöd (3–5 perc), és megsózod.',
    'Közben egy serpenyőben tükörtojást sütsz, és a főzelék tetejére csúsztatod.'] },
  lencsefozelek: { desc: 'Szerencsehozó lencsefőzelék ecettel és babérlevéllel, sült kolbásszal.', steps: [
    'A lencsét átválogatod, és ha nem vörös lencse, 2–3 órára (vagy egy éjszakára) beáztatod.',
    'Leszűröd, friss vízzel felöntöd, babérlevéllel 30–40 perc alatt puhára főzöd.',
    'Az olajon az apróra vágott hagymát megpárolod, rászórod a lisztet, és rántást készítesz. Hideg vízzel elkevered, és a lencséhez adod.',
    'Ecettel, sóval ízesíted, és ha szereted, tejfölt keversz bele. Mellé kolbászt sütsz.'] },
  babgulyas: { desc: 'Tartalmas babos-húsos gulyás, egy tál ételnek is elég.', steps: [
    'Ha száraz babot használsz, előző este beáztatod, majd külön, sós vízben puhára főzöd. Konzervvel ez a lépés kimarad.',
    'A hagymát apróra vágod, és az olajon üvegesre párolod. Hozzáadod a kockázott húst, és körbepirítod.',
    'Lehúzod a tűzről, pirospaprikát és köményt szórsz rá, majd kevés vízzel felöntöd, megsózod, és fedő alatt 40 percig párolod.',
    'Hozzáadod a felkarikázott répát, a paprikát, a paradicsomot és a kockázott krumplit, felöntöd vízzel, és puhára főzöd.',
    'A végén beleteszed a babot, és még 5 percig együtt főzöd.'] },
  chili: { cuisine: 'mexikoi', desc: 'Tex-mex klasszikus: fűszeres darált hús babbal és kukoricával, rizzsel vagy tortillával.', steps: [
    'A hagymát apróra vágod, és az olajon 5 percig párolod. Hozzáadod a darált húst, és morzsásra pirítod.',
    'Megszórod köménnyel és chilivel, és 1 percig együtt pirítod, hogy a fűszerek kiengedjék az ízüket.',
    'Felöntöd a paradicsomszósszal, sózod, hozzáadod a kockázott paprikát, és 20 percig főzöd.',
    'Beleteszed a leöblített babot és a kukoricát, és még 10 percig főzöd.',
    'Rizzsel, tejföllel vagy tortillachipsszel tálalod.'] },
  gorog_salata: { cuisine: 'mediterran', desc: 'Friss paradicsom, uborka, feta és olívabogyó olívaolajjal, oregánóval.', steps: [
    'A paradicsomot cikkekre, az uborkát vastag félkarikákra, a paprikát csíkokra, a lilahagymát vékony karikákra vágod.',
    'Egy tálba teszed, és hozzáadod az olívabogyót.',
    'A fetát egy nagy darabban vagy durván morzsolva a tetejére teszed.',
    'Meglocsolod olívaolajjal, megszórod sóval és oregánóval. Tálaláskor forgatod össze.'] },
  tonhalas_salata: { desc: 'Krémes tészta saláta tonhallal és kukoricával. Hidegen, másnapi ebédnek is.', steps: [
    'A tésztát sós vízben kifőzöd, hideg vízzel leöblíted, és hagyod lecsöpögni.',
    'A tonhalat lecsöpögteted és szétmorzsolod, az uborkát apró kockákra vágod.',
    'A majonézt a joghurttal, sóval és borssal öntetté kevered.',
    'Mindent összeforgatsz, és ha teheted, 30 percig hűtőben hagyod összeérni.'] },
  csirkes_wrap: { cuisine: 'mexikoi', desc: 'Grillfűszeres csirke friss zöldséggel tortillába tekerve. Kézből ehető vacsora.', steps: [
    'A csirkemellet vékony csíkokra vágod, megsózod, grillfűszerrel befűszerezed, és az olajon 5–6 perc alatt átsütöd.',
    'A tortillákat száraz serpenyőben oldalanként 20 másodpercig melegíted, így nem törnek.',
    'Megkened tejföllel, és a közepére salátát, paradicsomszeleteket, csirkét és sajtot teszel.',
    'Az alját felhajtod, majd az oldalait is, és szorosan feltekered. Félbe vágva tálalod.'] },
  rakott_brokkoli: { desc: 'Sajtos-tejfölös tetővel sült brokkoli vagy karfiol. Könnyű vacsora vagy köret.', steps: [
    'A brokkolit rózsáira szeded, és sós vízben 5 percig előfőzöd, majd leszűröd.',
    'A sütőt 200 °C-ra melegíted. A brokkolit tűzálló tálba teszed, a felkockázott sonkát közé szórod.',
    'A tejfölt a tojással és egy csipet sóval elkevered, és ráöntöd.',
    'Bőven megszórod reszelt sajttal, és 20 percig sütöd, amíg a teteje aranybarna.'] },
  sult_hal: { cuisine: 'mediterran', desc: 'Vajas-citromos serpenyős halfilé könnyű rizzsel. Gyors és könnyű.', steps: [
    'A rizst átmosod, kétszeres mennyiségű sós vízzel felforralod, majd fedő alatt, kis lángon 15 percig főzöd. Belereszelheted a citrom héját is.',
    'A halat papírtörlővel szárazra itatod, megsózod, és vékonyan lisztbe forgatod.',
    'Egy serpenyőben az olajat jól felforrósítasz, és a halat oldalanként 3–4 percig sütöd. Csak egyszer fordítsd meg, különben szétesik.',
    'A végén a vajat a serpenyőbe teszed, és a habzó vajjal meglocsolod a halat.',
    'Citromlével és petrezselyemmel tálalod a rizzsel.'] },
  almas_pite_gyors: { desc: 'Mérleg nélkül, bögrével kimérhető fahéjas almás süti.', steps: [
    'A sütőt 180 °C-ra melegíted, egy tepsit sütőpapírral bélelsz.',
    'A tojást a cukorral habosra kevered, majd hozzáadod a tejet és az olajat.',
    'Belekevered a sütőporral elkevert lisztet, amíg sima tésztát kapsz.',
    'Az almát meghámozod, lereszeled, összekevered a fahéjjal, és a tésztába forgatod.',
    'A tepsibe simítod, és kb. 30 percig sütöd. Akkor kész, ha a közepébe szúrt fogpiszkáló tisztán jön ki.'] },
  bananos_palacsinta: { desc: 'Liszt nélküli mini palacsinta banánból, tojásból és zabpehelyből.', steps: [
    'A banánt villával pépesre töröd.',
    'Belekevered a tojást és a zabpelyhet, és 5 percig állni hagyod.',
    'Egy serpenyőt kevés olajjal felforrósítasz, és evőkanálnyi kis lepényeket sütsz belőle.',
    'Közepes lángon oldalanként 1–2 percig sütöd. Óvatosan fordítsd meg, mert puhák. Mézzel vagy gyümölccsel tálalod.'] }
};

// Alkalmazás: a meglévő receptek megkapják a konyhát, a leírást és a részletesebb lépéseket.
(function () {
  App.RECIPES.forEach(function (r) {
    const d = App.RECIPE_DETAILS[r.id];
    if (d) {
      if (d.desc) r.desc = d.desc;
      if (d.steps) r.steps = d.steps;
      if (d.cuisine) r.cuisine = d.cuisine;
    }
    if (!r.cuisine) r.cuisine = 'hazai';
  });
})();
