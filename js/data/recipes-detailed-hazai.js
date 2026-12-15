// Részletes receptleírások – hazai konyha, 1. kör (V7.13): a 25 leggyakrabban főzött hazai recept.
// Szabályok (a tests.html ellenőrzi):
//  - receptazonosító szerint; pontosan annyi lépés, ahány az egyszerű változatban van
//  - a lépésben ugyanazok az időtartamok (ugyanabban a sorrendben) és ugyanazok a mennyiségek, mint az egyszerűben,
//    mert a főzés mód ezekből indít időzítőt és számol adagot; új időt vagy mennyiséget ne írj bele
//  - mondatrend: művelet → jel (mit látsz, érzel, miről tudod, hogy kész) → mire figyelj; hétköznapi szavakkal
//  - eszkoz / lang / kesz: a lépés alatti kis sor (Ehhez kell · Láng · Mikor kész?); ha nincs megadva, a becslés jön
// Ha egy receptnél hiányzik vagy nem stimmel a lépésszám, az app az egyszerű szöveget mutatja.
window.App = window.App || {};
App.RECIPE_DETAILED = App.RECIPE_DETAILED || {};
Object.assign(App.RECIPE_DETAILED, {
  rantotta: [
    { t: 'Ha teszel bele hagymát, apróra vágod, és a serpenyőben felolvasztott vajon 3–4 perc alatt üvegesre párolod. Akkor jó, amikor áttetsző és puha, de még nem barnult meg. Ha sercegni kezd és barnul a széle, vedd lejjebb a lángot.',
      eszkoz: 'Serpenyő, fakanál, vágódeszka.', lang: 'Közepes, kb. 5–6 a 9-ből.', kesz: 'Ha a hagyma áttetsző és puha.' },
    { t: 'A tojásokat egy tálba töröd, és villával addig vered, amíg a sárgája és a fehérje teljesen összekeveredik, és nem látsz benne csíkokat. Csak most sózod meg, közvetlenül sütés előtt. Ha héjdarab esik bele, egy nagyobb tojáshéjjal könnyen kihalászod.',
      eszkoz: 'Tál, villa.', kesz: 'Ha egyöntetűen sárga, csíkok nélkül.' },
    { t: 'Közepes lángon a serpenyőbe öntöd a tojást, és fakanállal folyamatosan, az aljáról és a széléről tolva kevergeted. Pár pillanat múlva nagy, puha pelyhekben kezd összeállni. Ne hagyd magára, és ne vedd erősre a lángot, mert az alja gyorsan megkeményedik és megbarnul.',
      eszkoz: 'Fakanál vagy szilikon spatula.', lang: 'Közepes, kb. 5–6 a 9-ből.' },
    { t: 'Akkor húzod le a tűzről, amikor a tojás már összeállt, de még fényes, kicsit krémes és nedves. A forró serpenyőben még tovább sül, ezért ha a tűzön teljesen száraznak látod, már túlsült. Rögtön tányérra szeded, és kenyérrel tálalod.',
      lang: 'Le a tűzről.', kesz: 'Ha összeállt, de még fényes és krémes.' }
  ],
  palacsinta: [
    { t: 'Egy nagy tálba teszed a lisztet, a tojásokat, a cukrot, egy csipet sót és a tej felét, és habverővel csomómentesre kevered. Ilyenkor a tészta még sűrű, így könnyebb eloszlatni a csomókat. Ha mégis marad benne csomó, a habverővel a tál falához nyomva szétnyomod.',
      eszkoz: 'Nagy tál, habverő.', kesz: 'Ha sima, és nem látsz benne lisztcsomót.' },
    { t: 'Apránként, folyamatos keverés mellett hozzáöntöd a maradék tejet és az olajat, amíg a tészta tejszín sűrűségű lesz: a kanálról vékony, egyenletes sugárban folyik le. Ha lehet, 15 percig pihenteted, így a liszt megszívja magát, és a palacsinta nem szakad. Ha túl sűrű, egy kevés tejjel hígítod.',
      eszkoz: 'Habverő.', kesz: 'Ha vékony sugárban, egyenletesen folyik le a kanálról.' },
    { t: 'Egy palacsintasütőt vagy serpenyőt közepesen erős lángon jól felforrósítasz, majd egy papírtörlővel vékonyan kiolajozod. Egy merőkanálnyi tésztát öntesz a közepére, és a serpenyőt azonnal körbeforgatod, hogy vékonyan elterüljön. Ha a tészta sistereg, amikor beleöntöd, jó a hőfok; ha nem, várj még vele.',
      eszkoz: 'Palacsintasütő vagy serpenyő, merőkanál, papírtörlő.', lang: 'Közepesen erős, kb. 6–7 a 9-ből.' },
    { t: 'Amikor a széle elválik a serpenyőtől, és az alja aranyszínű (kb. 1 perc), egy lapos lapáttal megfordítod. A másik oldalát fél percig sütöd, ez már csak foltosan pirul. Az első palacsinta gyakran nem lesz szép, ez teljesen rendben van: a serpenyő csak utána lesz egyenletesen forró.',
      eszkoz: 'Lapos lapát.', lang: 'Közepesen erős, kb. 6–7 a 9-ből.', kesz: 'Ha a széle felpöndörödik, és az alja aranyszínű.' },
    { t: 'Lekvárral vagy kakaós cukorral megkened az egyik felét, és szorosan feltekered. A kész palacsintákat egy tányéron egymásra rakod, és letakarod, így melegek és puhák maradnak. Ne töltsd túl, mert feltekerésnél kifolyik a töltelék.',
      eszkoz: 'Tányér, kés vagy kanál a kenéshez.' }
  ],
  turogomboc: [
    { t: 'A túrót egy tálban villával apróra összetöröd, hogy ne maradjanak benne nagy darabok. Összekevered a tojással, a grízzel és egy csipet sóval, amíg egynemű, ragacsos masszát kapsz. Letakarva 30 percig hűtőben pihenteted, hogy a gríz megszívja magát: enélkül a gombóc főzéskor szétesik.',
      eszkoz: 'Tál, villa, fedő vagy fólia.', kesz: 'Ha egynemű, ragacsos massza.' },
    { t: 'Közben egy serpenyőben felolvasztod a vajat, és rászórod a morzsát. Folyamatosan kevergetve pirítod, amíg egyenletesen aranybarna és pirítósillatú lesz. Ne menj el mellőle, mert a morzsa pár pillanat alatt megég; ha kész, azonnal szedd át egy tányérra.',
      eszkoz: 'Serpenyő, fakanál.', lang: 'Közepes, kb. 5–6 a 9-ből.', kesz: 'Ha aranybarna és pirítósillatú.' },
    { t: 'Egy nagy lábasban bő vizet forralsz, és megsózod. Megnedvesíted a kezed, a masszából diónyi darabokat veszel, és két tenyered között sima gombóccá görgeted. Ha ragad a kezed, mártsd újra vízbe; a repedezett gombóc főzés közben szétnyílhat.',
      eszkoz: 'Nagy lábas, tálca a gombócoknak.', lang: 'Erős, amíg felforr.', kesz: 'Ha a gombóc felülete sima, repedés nélkül.' },
    { t: 'A gombócokat egyesével a lobogó vízbe teszed, majd a lángot annyira veszed le, hogy a víz csak gyöngyözzön, és 10–12 percig főzöd. Az elején leülnek az aljára, később feljönnek a víz tetejére. Akkor jók, ha feljöttek, és még pár percig ott gyöngyöztek.',
      eszkoz: 'Nagy lábas, szűrőkanál.', lang: 'Előbb erős, utána közepes: csak gyöngyözzön.', kesz: 'Ha a víz tetején úsznak, és már pár perce ott gyöngyöznek.' },
    { t: 'Szűrőkanállal kiszeded őket, hagyod lecsöpögni, és a pirított morzsában óvatosan megforgatod, amíg mindenhol bevonja őket. Tejföllel és porcukorral tálalod. Ha a morzsa közben kihűlt, röviden melegítsd át a serpenyőben.',
      eszkoz: 'Szűrőkanál, serpenyő a morzsával.' }
  ],
  paprikas_krumpli: [
    { t: 'A hagymát apróra vágod, és egy lábasban az olajon, közepes lángon 4–5 perc alatt üvegesre párolod, közben néha megkevered. Akkor jó, amikor áttetsző, puha és illatos. Ha barnulni kezd, vedd lejjebb a lángot, mert a megpirult hagyma kesernyés lesz.',
      eszkoz: 'Lábas, fakanál, vágódeszka.', lang: 'Közepes, kb. 5–6 a 9-ből.', kesz: 'Ha a hagyma áttetsző és illatos.' },
    { t: 'Lehúzod a lábast a tűzről, megszórod a pirospaprikával, és gyorsan elkevered, hogy az olaj szép piros legyen. Ezt mindig tűz nélkül csináld: a forró lábasban a pirospaprika pár pillanat alatt megég, barna és keserű lesz. Azonnal haladj tovább a következő lépéssel.',
      lang: 'Tűz nélkül.', kesz: 'Ha az olaj élénkpiros, barna szemcsék nélkül.' },
    { t: 'Hozzáadod a karikára vágott kolbászt, a nagyjából egyforma kockákra vágott krumplit, valamint a felvágott paprikát és paradicsomot, és visszateszed a tűzre. Egyszer jól átkevered, hogy a krumplit mindenhol bevonja a piros olaj. Az egyforma kockák azért fontosak, hogy egyszerre puhuljanak meg.',
      eszkoz: 'Vágódeszka, fakanál.', lang: 'Közepes, kb. 5–6 a 9-ből.' },
    { t: 'Annyi vizet öntesz alá, hogy épp ellepje a krumplit, és megsózod. Ne öntsd túl, mert akkor leves lesz belőle, nem paprikás krumpli. Ha bizonytalan vagy, inkább kevesebb víz legyen, később pótolni tudod.',
      kesz: 'Ha a víz épp ellepi a krumplit.' },
    { t: 'Fedő alatt, közepes lángon kb. 25 percig főzöd, időnként óvatosan megkevered, hogy le ne kapjon. Akkor kész, ha a krumpliba villát szúrva könnyen, ellenállás nélkül belecsúszik. A végén kicsit összetörhetsz pár krumplit a lábas falán, ettől sűrűbb lesz a szaft.',
      eszkoz: 'Lábas fedővel, villa.', lang: 'Közepes, kb. 5–6 a 9-ből.', kesz: 'Ha a villa ellenállás nélkül belecsúszik a krumpliba.' }
  ],
  lecso: [
    { t: 'A hagymát félkarikákra vágod, és egy széles lábasban az olajon, közepes lángon 5 percig üvegesre párolod. Akkor jó, amikor áttetsző és puha, de nem barna. Ha teszel bele kolbászt, karikára vágva most jöhet, és 2 percig vele pirítod, amíg kiengedi a piros zsírját.',
      eszkoz: 'Széles lábas, fakanál, vágódeszka.', lang: 'Közepes, kb. 5–6 a 9-ből.', kesz: 'Ha a hagyma áttetsző, a kolbász zsírja pirosra festette az olajat.' },
    { t: 'Hozzáadod a felcsíkozott paprikát, összekevered, és 10 percig párolod, amíg kicsit megpuhul és összeesik. Közben néha átkevered, hogy egyenletesen puhuljon. A paprika maradjon kicsit roppanós, ne főzd pépesre.',
      lang: 'Közepes, kb. 5–6 a 9-ből.', kesz: 'Ha a paprika összeesett, de még tartása van.' },
    { t: 'Beleteszed a feldarabolt paradicsomot, megsózod, és a pirospaprikával ízesíted. 10–15 percig főzöd, amíg a paradicsom szétesik, és szaftos, sűrű lé lesz a paprika körül. Kóstold meg, és ha kell, sózd utána.',
      lang: 'Közepes, kb. 5–6 a 9-ből.', kesz: 'Ha a paradicsom szétesett, és szaftos lett.' },
    { t: 'Ha tojásosan szereted, a végén a tojásokat egy tálban felvered, a lecsóhoz öntöd, és lassan kevergetve addig főzöd, amíg a tojás megszilárdul, de még puha. Ne keverd túl gyorsan, különben apró morzsákra esik szét. Kenyérrel vagy rizzsel tálalod.',
      eszkoz: 'Tál, villa, fakanál.', lang: 'Kis, kb. 3–4 a 9-ből.', kesz: 'Ha a tojás összeállt, de még puha.' }
  ],
  csirkepaprikas: [
    { t: 'A hagymát apróra vágod, és egy nagy lábasban az olajon, közepes lángon 5 percig üvegesre párolod. Akkor jó, amikor áttetsző, puha és illatos. Ha barnulni kezd, vedd lejjebb a lángot.',
      eszkoz: 'Nagy lábas, fakanál, vágódeszka.', lang: 'Közepes, kb. 5–6 a 9-ből.', kesz: 'Ha a hagyma áttetsző és illatos.' },
    { t: 'Lehúzod a lábast a tűzről, megszórod a pirospaprikával, és gyorsan elkevered. Tűz nélkül csináld, mert a forró edényben a pirospaprika pillanatok alatt megég és megkeseredik. Akkor jó, amikor az olaj élénkpiros, és nem látsz barna szemcséket.',
      lang: 'Tűz nélkül.', kesz: 'Ha az olaj élénkpiros.' },
    { t: 'Visszateszed a tűzre, hozzáadod a csirkedarabokat, a felkockázott paprikát és paradicsomot, és egy kevés vizet öntesz alá, épp annyit, hogy az edény alját ellepje. Megsózod, és jól átkevered, hogy a hús mindenhol piros legyen. Ne öntsd fel bő vízzel, a csirke a saját levét is kiengedi.',
      eszkoz: 'Fakanál.', lang: 'Közepes, kb. 5–6 a 9-ből.' },
    { t: 'Fedő alatt, kis lángon 35–40 percig párolod, néha megkevered. Ha elfőné a levét, kevés vizet pótolsz, hogy le ne kapjon. Akkor kész, ha a hús könnyen elválik a csonttól, és a villa ellenállás nélkül belecsúszik.',
      eszkoz: 'Lábas fedővel, villa.', lang: 'Kis, kb. 2–3 a 9-ből.', kesz: 'Ha a hús könnyen elválik a csonttól.' },
    { t: 'Közben nokedlit főzöl: a lisztet, a 2 tojást, sót és kb. 2 dl vizet fakanállal sűrű, ragacsos tésztává kevered. Egy nagy lábas sós vizet felforralsz, és a tésztát nokedliszaggatón a lobogó vízbe szaggatod. Amikor a nokedli feljön a víz tetejére, szűrőkanállal kiszeded, és langyos vízzel leöblíted, hogy ne ragadjon össze.',
      eszkoz: 'Tál, fakanál, nagy lábas, nokedliszaggató, szűrőkanál.', lang: 'Erős: a víz lobogjon.', kesz: 'Ha a nokedli feljött a víz tetejére.' },
    { t: 'A tejfölt egy kevés liszttel és egy merőkanálnyi forró szafttal simára kevered: így a tejföl nem csapódik ki, vagyis nem lesz túrós, darabos. Ezt a paprikáshoz öntöd, óvatosan elkevered, és egyszer összeforralod, amíg a szaft kicsit besűrűsödik. Nokedlivel tálalod.',
      eszkoz: 'Bögre vagy kis tál, kanál, merőkanál.', lang: 'Közepes, amíg egyszer felforr.', kesz: 'Ha a szaft egyszer felforrt, és kicsit sűrűbb lett.' }
  ],
  rantott_csirke: [
    { t: 'A krumplit meghámozod, nagyjából egyforma kockákra vágod, és egy lábasban sós vízzel felöntöd, hogy ellepje. Felforralod, és 15–20 perc alatt puhára főzöd. Akkor kész, ha a villát könnyen beleszúrod, és a kocka magától visszacsúszik róla.',
      eszkoz: 'Lábas, hámozó, vágódeszka, villa.', lang: 'Erős, amíg felforr, utána közepes.', kesz: 'Ha a krumplikocka magától lecsúszik a villáról.' },
    { t: 'Leszűröd, hozzáadod a vajat és a meleg tejet, és krumplinyomóval vagy villával simára pürésíted. Sóval ízesíted, és megkóstolod. A tejet előtte melegítsd meg, mert a hidegtől a püré langyos és ragacsos lesz; botmixert ne használj, mert attól nyúlós lesz.',
      eszkoz: 'Szűrő, krumplinyomó vagy villa.', kesz: 'Ha sima, csomómentes és krémes.' },
    { t: 'A csirkemellet kb. 1 cm vastag szeletekre vágod, két fólia közé teszed, és húsklopfolóval vagy egy lábas aljával egyenletesen vékonyra ütögeted. Mindkét oldalát megsózod. Az egyforma vastagság azért fontos, hogy minden szelet egyszerre süljön át.',
      eszkoz: 'Vágódeszka, éles kés, folpack, húsklopfoló.', kesz: 'Ha a szeletek egyforma vékonyak.' },
    { t: 'Három lapos tányérba előkészíted a lisztet, a felvert tojást és a morzsát. A szeleteket előbb lisztbe forgatod, a felesleget leütögeted, utána a tojásba mártod, végül a morzsába nyomod mindkét oldalukat. Akkor jó a bunda, ha a tojás lecsöpögött, és a morzsa mindenhol egyenletesen tapad.',
      eszkoz: 'Három lapos tányér, villa.', kesz: 'Ha a morzsa mindenhol egyenletesen tapad.' },
    { t: 'Egy serpenyőben ujjnyi olajat közepesen erős lángon felforrósítasz: akkor jó, ha egy morzsát beledobva azonnal pezsegni kezd. Beleteszed a szeleteket, és oldalanként 3–4 perc alatt aranybarnára sütöd; ne zsúfold tele a serpenyőt, mert lehűl az olaj. Papírtörlőre szeded, hogy lecsöpögjön, és a pürével tálalod.',
      eszkoz: 'Serpenyő, villa vagy csipesz, papírtörlő.', lang: 'Közepesen erős, kb. 6–7 a 9-ből.', kesz: 'Ha mindkét oldala aranybarna.' }
  ],
  sult_csirkecomb: [
    { t: 'A sütőt 200 °C-ra melegíted, alsó-felső sütésre. Kapcsold be most, mert a sütőnek kell egy kis idő, amíg felmelegszik, és hideg sütőben a krumpli nem pirul meg. Légkeveréses sütőnél 180 fok is elég.',
      lang: 'Sütő: 200 fok, alsó-felső sütés.', kesz: 'Ha a sütő jelzőfénye kialszik.' },
    { t: 'A krumplit héjastul vagy hámozva nagyjából egyforma cikkekre vágod, így egyszerre puhulnak meg. A hagymát negyedekre vágod, a fokhagymagerezdeket egészben hagyod. Ha héjastul sütöd a krumplit, előtte alaposan dörzsöld meg folyó víz alatt.',
      eszkoz: 'Vágódeszka, kés.' },
    { t: 'A combokat papírtörlővel szárazra törlöd, és mindenhol bedörzsölöd sóval, pirospaprikával, rozmaringgal és kakukkfűvel, kicsit a bőr alá is. A száraz bőr sütéskor ropogósabb lesz. Fűszerezés után alaposan mosd meg a kezed, mielőtt bármi máshoz nyúlsz.',
      eszkoz: 'Papírtörlő, kis tál a fűszereknek.' },
    { t: 'A tepsibe teszed a krumplit, a hagymát és a fokhagymát, megsózod, meglocsolod olajjal, és kézzel átforgatod, hogy mindenhol olajos legyen. Ráfekteted a combokat, bőrös felükkel felfelé. Ne fedd le, és ne halmozd egymásra a darabokat, mert akkor párolódnak, nem sülnek.',
      eszkoz: 'Tepsi.' },
    { t: 'Kb. 50 percig sütöd, amíg a bőr ropogós és aranybarna, a krumpli pedig puha. A comb akkor kész, ha a csontnál megszúrva tiszta lé folyik ki belőle; ha rózsaszínes, süsd tovább. Félidőben átforgathatod a krumplit, hogy egyenletesen piruljon.',
      eszkoz: 'Sütőkesztyű, kés vagy villa a próbához.', lang: 'Sütő: 200 fok.', kesz: 'Ha a csontnál megszúrva tiszta lé folyik ki.' }
  ],
  gulyasleves: [
    { t: 'A hagymát apróra vágod, és egy nagy lábasban az olajon, közepes lángon 5 percig üvegesre párolod. Rádobod a nagyjából 2 cm-es kockákra vágott húst, és kevergetve addig pirítod, amíg minden oldala kifehéredik. Ha a hús sok levet enged, hagyd fedő nélkül, amíg elfő, csak utána menj tovább.',
      eszkoz: 'Nagy lábas, fakanál, vágódeszka.', lang: 'Közepes, kb. 5–6 a 9-ből.', kesz: 'Ha a hús minden oldala kifehéredett.' },
    { t: 'Lehúzod a lábast a tűzről, megszórod a pirospaprikával, és hozzáadod a köményt és a zúzott fokhagymát. Gyorsan átkevered, hogy a hús mindenhol piros legyen. Tűz nélkül csináld, mert a pirospaprika a forró edényben pillanatok alatt megég és megkeseredik.',
      eszkoz: 'Fokhagymanyomó, fakanál.', lang: 'Tűz nélkül.', kesz: 'Ha a hús mindenhol piros.' },
    { t: 'Visszateszed a tűzre, felöntöd kevés vízzel, épp hogy ellepje a húst, megsózod, és fedő alatt, kis lángon kb. 1 órát párolod. Időnként megnézed, és pótolod az elfőtt vizet, hogy le ne kapjon. Akkor jó, ha a hús már majdnem puha: a villa nehezen, de belemegy.',
      eszkoz: 'Lábas fedővel.', lang: 'Kis, kb. 2–3 a 9-ből.', kesz: 'Ha a hús majdnem puha.' },
    { t: 'Hozzáadod a felkarikázott répát és petrezselyemgyökeret, a felvágott paprikát, a paradicsomot és a felkockázott krumplit, majd felöntöd kb. 2 liter vízzel. Felforralod, utána visszaveszed a lángot, hogy csak lassan gyöngyözzön. Ha erősen forr, a krumpli széle szétfő, és a leves zavaros lesz.',
      eszkoz: 'Vágódeszka, kés.', lang: 'Erős, amíg felforr, utána kis.' },
    { t: 'Addig főzöd, amíg a hús és a zöldségek is megpuhulnak (kb. 30 perc). Kóstold meg, és ha kell, sózd utána. Ha szereted, csipetkét is főzhetsz bele: a tésztát a főzés vége felé dobod a levesbe.',
      lang: 'Kis, csak gyöngyözzön.', kesz: 'Ha a hús és a krumpli is villával könnyen átszúrható.' }
  ],
  husleves: [
    { t: 'A húst egy nagy lábasba teszed, bőven felöntöd hideg vízzel, és közepes lángon lassan forrásig melegíted. Forrás előtt szürke hab gyűlik a tetejére: ezt szűrőkanállal leszeded, amíg már alig jön fel új. Azért hideg vízbe kerül a hús, mert így több íz jut a levesbe.',
      eszkoz: 'Nagy lábas, szűrőkanál.', lang: 'Közepes, lassan forrásig.', kesz: 'Ha már alig jön fel új hab.' },
    { t: 'Hozzáadod a megtisztított, egészben hagyott zöldségeket, a hagymát héjastul, a szemes borsot és a babérlevelet. A hagyma héja szép aranysárgára festi a levest. Megsózod, de csak módjával, mert főzés közben a víz egy része elfő, és a leves sósabb lesz.',
      eszkoz: 'Zöldséghámozó, kés.' },
    { t: 'Kis lángon, fedő nélkül vagy résnyire nyitott fedővel 2 órán át gyöngyözteted: a felszínen csak egy-egy apró buborék jön fel. Ha erősen forr, a leves zavaros lesz, ezért inkább vedd lejjebb a lángot. Akkor jó, ha a hús puha, és könnyen leválik a csontról.',
      eszkoz: 'Lábas, fedő résnyire nyitva.', lang: 'Kis, kb. 2–3 a 9-ből: csak gyöngyözzön.', kesz: 'Ha a hús könnyen leválik a csontról.' },
    { t: 'Közben egy külön lábasban sós vizet forralsz, és a csomagoláson írt ideig kifőzöd benne a cérnametéltet, majd leszűröd. Azért külön, mert a levesben főzve a tészta zavarossá tenné a levet. Ha előbb elkészül, langyos vízzel leöblíted, hogy ne ragadjon össze.',
      eszkoz: 'Kis lábas, szűrő.', lang: 'Erős, amíg forr.' },
    { t: 'A levest egy szűrőn át leszűröd, a zöldséget és a húst kiszeded, és falatnyira felszeleteled. A tésztát a tányérokba osztod, ráteszed a húst és a zöldséget, és rámered a forró levest. Ha a leves tetején sok a zsír, egy merőkanállal óvatosan leszedheted.',
      eszkoz: 'Szűrő, merőkanál, vágódeszka.' }
  ],
  zoldsegleves: [
    { t: 'A répát, a petrezselymet, a zellert és a krumplit megtisztítod, és nagyjából egyforma, apró kockákra vágod, a hagymát apróra vágod. Az egyforma méret azért fontos, hogy egyszerre puhuljanak meg. A krumplit tedd félre egy tál hideg vízbe, mert csak később kerül a levesbe.',
      eszkoz: 'Zöldséghámozó, vágódeszka, kés.' },
    { t: 'Egy lábasban az olajon, közepes lángon 5 percig párolod a zöldségeket (a krumpli nélkül), közben néha megkevered. Akkor jó, amikor a hagyma áttetsző, és a zöldségek illatosak, kicsit fényesek. Ne pirítsd barnára őket, csak puhuljanak.',
      eszkoz: 'Lábas, fakanál.', lang: 'Közepes, kb. 5–6 a 9-ből.', kesz: 'Ha a hagyma áttetsző, a zöldségek fényesek.' },
    { t: 'Rászórod a lisztet, és 1 percig kevergetve átpirítod, ez a rántás: a liszt bevonja a zöldségeket, és már nem látsz száraz fehér foltokat. Utána fokozatosan, folyamatos keverés mellett felöntöd 1,5 liter vízzel. Ha egyszerre öntöd rá az egészet, a liszt csomós lesz.',
      eszkoz: 'Fakanál vagy habverő.', lang: 'Közepes, kb. 5–6 a 9-ből.', kesz: 'Ha nem látsz száraz lisztet.' },
    { t: 'Hozzáadod a lecsöpögtetett krumplit, a borsót és a leveskockát, megsózod, és felforralod. Utána kisebb lángon 20 percig főzöd, amíg minden puha. Akkor kész, ha egy krumplikocka a kanál élével könnyen kettévágható.',
      lang: 'Erős, amíg felforr, utána kis.', kesz: 'Ha a krumpli a kanál élével kettévágható.' },
    { t: 'Tálaláskor friss, apróra vágott petrezselyemzölddel megszórhatod. Kóstold meg tálalás előtt, és ha kell, sózd utána. A leves hűlés közben besűrűsödik, ezért melegítésnél egy kevés vizet önthetsz hozzá.',
      eszkoz: 'Merőkanál.' }
  ],
  paradicsomleves: [
    { t: 'Egy lábasban közepes lángon felolvasztod a vajat, rászórod a lisztet, és fakanállal folyamatosan kevergetve világosra pirítod, ez a rántás. Akkor jó, amikor sima, krémszerű, és enyhén pirított illata van, de a színe még halvány. Ha barnulni kezd, vedd le a tűzről, mert a sötét rántástól kesernyés lesz a leves.',
      eszkoz: 'Lábas, fakanál.', lang: 'Közepes, kb. 5–6 a 9-ből.', kesz: 'Ha sima, illatos, de még világos.' },
    { t: 'Folyamatos keverés mellett, apránként felöntöd a passatával, majd 5 dl vízzel. Az első kis adagot alaposan elkevered a rántással, csak utána öntöd hozzá a többit, így nem lesz csomós. Ha mégis marad benne csomó, habverővel eloszlatod.',
      eszkoz: 'Habverő.', kesz: 'Ha sima, csomómentes.' },
    { t: 'Cukorral, sóval és bazsalikommal ízesíted, felforralod, és kis lángon 10 percig főzöd, néha megkevered, hogy le ne kapjon. Kóstold meg: legyen édeskés, de ne túl édes, és ne érezd rajta a nyers liszt ízét. Ha savanyú, egy kevés cukrot még adhatsz hozzá.',
      lang: 'Kis, kb. 3–4 a 9-ből.', kesz: 'Ha nem érzed rajta a nyers liszt ízét.' },
    { t: 'Közben külön lábasban, sós vízben kifőzöd a betűtésztát vagy a rizst, és leszűröd. Tálaláskor a tányérba teszed, és rámered a forró levest. Ha a tésztát a levesben főznéd, megszívná magát, és a leves ragacsos lenne.',
      eszkoz: 'Kis lábas, szűrő.' }
  ],
  rakott_krumpli: [
    { t: 'A krumplit héjában, sós vízben 20–25 perc alatt megfőzöd: akkor jó, ha a villa könnyen belemegy, de a krumpli még nem reped szét. A tojásokat egy másik lábasban, forrástól számítva 10 perc alatt keményre főzöd, majd hideg vízbe teszed. Mindkettőt hagyod kihűlni, mert melegen szétesnek a szeleteléskor.',
      eszkoz: 'Két lábas, villa.', lang: 'Közepes, csak gyöngyözzön.', kesz: 'Ha a villa könnyen belemegy a krumpliba.' },
    { t: 'A kihűlt krumplit és tojást meghámozod, és nagyjából fél centis karikákra vágod. A kolbászt vékony karikákra szeleteled. Éles késsel dolgozz, és a tojást vizes pengével vágd, így nem morzsolódik.',
      eszkoz: 'Vágódeszka, éles kés.' },
    { t: 'A sütőt 180 °C-ra melegíted, és egy tűzálló tálat vékonyan kivajazol, az oldalát is. Kapcsold be most, hogy mire összerakod, átmelegedjen. A vajtól nem ragad le az alja, és szépen pirul.',
      eszkoz: 'Tűzálló tál.', lang: 'Sütő: 180 fok.' },
    { t: 'Rétegezed: krumpli (enyhén sózva), tojás, kolbász, tejföl, majd újra ugyanígy. A tetejére krumpli és bőven tejföl kerül, hogy ne száradjon ki. Minden krumplisort sózz meg kicsit, mert a tojás és a tejföl sótlan.',
      eszkoz: 'Kanál a tejfölhöz.' },
    { t: 'Megszórod a reszelt sajttal, és a sütő középső polcán 30–35 percig sütöd, amíg a teteje aranybarna, és a szélén bugyog a tejföl. 10 perc pihentetés után szeleteled. Ha azonnal vágod, a rétegek szétcsúsznak.',
      eszkoz: 'Reszelő, sütőkesztyű.', lang: 'Sütő: 180 fok.', kesz: 'Ha a teteje aranybarna, és a szélén bugyog.' }
  ],
  turos_csusza: [
    { t: 'A tésztát bő, sós vízben a csomagoláson írt ideig kifőzöd, majd leszűröd. A végén kóstold meg: akkor jó, ha puha, de a közepe még kicsit tartást ad. Ne öblítsd le hideg vízzel, mert forrón kell majd a zsírral összeforgatni.',
      eszkoz: 'Nagy lábas, szűrő.', lang: 'Erős: a víz lobogjon.', kesz: 'Ha puha, de a közepe még tartást ad.' },
    { t: 'A szalonnát apró kockákra vágod, és egy serpenyőben kis lángon, néha megkeverve ropogósra sütöd, ez a pörc. A szalonna először kiengedi a zsírját, aztán a kockák aranybarnák és ropogósak lesznek. Ha erős a láng, kívül megég, belül rágós marad; a kisült zsírt ne öntsd ki.',
      eszkoz: 'Serpenyő, fakanál, vágódeszka.', lang: 'Kis, kb. 3–4 a 9-ből.', kesz: 'Ha a kockák aranybarnák és ropogósak.' },
    { t: 'A pörcöt szűrőkanállal kiszeded, hogy ropogós maradjon, és a forró tésztát a serpenyőben a szalonnazsírral összeforgatod. Addig forgatod, amíg a tészta mindenhol fényes lesz. Ha a tészta közben kihűlt, a serpenyőben pár mozdulattal átmelegíted.',
      eszkoz: 'Szűrőkanál, fakanál vagy csipesz.', lang: 'Kis, csak melegen tartáshoz.', kesz: 'Ha a tészta mindenhol fényes.' },
    { t: 'Tányérra szeded, rámorzsolod a túrót, rákanalazod a tejfölt, és megszórod a pörccel. Ha szereted, borsozd meg. Rögtön tálald, amíg a tészta forró, mert a túró és a tejföl gyorsan lehűti.' }
  ],
  kaposztas_teszta: [
    { t: 'A káposztát lereszeled vagy vékonyra gyalulod, egy tálban megsózod, és kézzel átforgatod. 15 percig állni hagyod: ezalatt a só kihúzza belőle a levét. Utána marokkal jól kinyomkodod, mert a vizes káposzta nem pirul, hanem párolódik.',
      eszkoz: 'Reszelő vagy gyalu, nagy tál.', kesz: 'Ha kinyomkodva már alig csöpög.' },
    { t: 'Egy nagy serpenyőben az olajon szétszórod a cukrot, és kevergetés nélkül karamellizálod, amíg aranybarna. Csak a serpenyőt mozgasd meg néha, hogy egyenletesen olvadjon. Ne várd meg, hogy sötétbarna legyen, mert akkor keserű lesz.',
      eszkoz: 'Nagy serpenyő.', lang: 'Közepes, kb. 5–6 a 9-ből.', kesz: 'Ha a cukor aranybarna.' },
    { t: 'Rádobod az apróra vágott hagymát és a káposztát, és közepes lángon, gyakran kevergetve 20–25 percig barnára pirítod. A káposzta előbb összeesik, aztán lassan aranybarna, édeskés illatú lesz. Ha leragad, egy kanál vizet önthetsz alá, és felkapargatod az alját.',
      eszkoz: 'Fakanál.', lang: 'Közepes, kb. 5–6 a 9-ből.', kesz: 'Ha aranybarna és édeskés illatú.' },
    { t: 'Közben a tésztát bő, sós vízben a csomagoláson írt ideig kifőzöd, és leszűröd. Ne főzd túl puhára, mert a káposztával még összeforgatod. Ha előbb elkészül, ne öblítsd le, csak hagyd a szűrőben.',
      eszkoz: 'Nagy lábas, szűrő.', lang: 'Erős: a víz lobogjon.' },
    { t: 'A tésztát a serpenyőben összeforgatod a káposztával, amíg egyenletesen elkeveredik. Bőven megborsozod, és megkóstolod, kell-e még só. Ha kicsi a serpenyő, egy nagy lábasban keverd össze a kettőt.',
      eszkoz: 'Fakanál vagy csipesz.' }
  ],
  rakott_teszta: [
    { t: 'A hagymát apróra vágod, és az olajon, közepes lángon 5 percig párolod, amíg áttetsző. Hozzáadod a darált húst, és fakanállal folyamatosan szétnyomkodva morzsásra pirítod. Akkor jó, amikor már nem látsz rózsaszín, nyers részt, és nincsenek benne nagy csomók.',
      eszkoz: 'Serpenyő vagy lábas, fakanál.', lang: 'Közepes, kb. 5–6 a 9-ből.', kesz: 'Ha nincs benne rózsaszín rész.' },
    { t: 'Felöntöd a paradicsomszósszal, megsózod, oregánóval fűszerezed, és 10 percig főzöd, néha megkevered. A ragú közben kicsit besűrűsödik. Kóstold meg, és ha kell, sózd utána.',
      lang: 'Kis, kb. 3–4 a 9-ből.', kesz: 'Ha kicsit besűrűsödött.' },
    { t: 'Közben a tésztát bő, sós vízben főzöd, és a csomagoláson írt idő felénél leszűröd. Ilyenkor még kemény a közepe, de ez így jó: a sütőben a szósztól még tovább puhul. Ha teljesen megfőzöd, a sütés végére szétfő.',
      eszkoz: 'Nagy lábas, szűrő.', lang: 'Erős: a víz lobogjon.', kesz: 'Ha a közepe még kemény.' },
    { t: 'A sütőt 200 °C-ra melegíted. A tésztát összekevered a ragúval, és egy tűzálló tálba teszed, egyenletesen elsimítva. Ha a tál alját kicsit kiolajozod, nem ragad le.',
      eszkoz: 'Tűzálló tál, kanál.', lang: 'Sütő: 200 fok.' },
    { t: 'A tetejét megkened a tejföllel, bőven megszórod a reszelt sajttal, és 20 percig sütöd, amíg a sajt megolvad és aranybarna. Ha a széle bugyog, a belseje is átmelegedett. Pár percig hagyd pihenni, mielőtt kiszeded.',
      eszkoz: 'Reszelő, sütőkesztyű.', lang: 'Sütő: 200 fok.', kesz: 'Ha a sajt aranybarna, és a széle bugyog.' }
  ],
  toltott_paprika: [
    { t: 'A rizst lobogó, sós vízben 5 percig előfőzöd, leszűröd, és hideg vízzel leöblítve kihűtöd. Csak félig puhul meg, a többit a paprikában főve kapja meg. Fontos, hogy kihűljön, mert meleg rizzsel a töltelék ragacsos lesz.',
      eszkoz: 'Kis lábas, szűrő.', lang: 'Erős: a víz lobogjon.', kesz: 'Ha a rizs kívül puha, belül még kemény.' },
    { t: 'Egy tálban a darált húst összegyúrod a rizzsel, a tojással, a lereszelt hagymával, sóval, borssal és pirospaprikával. Kézzel dolgozod össze, amíg a fűszer egyenletesen eloszlik, és a massza összeáll. Ne gyúrd túl sokáig, mert a töltelék kemény lesz.',
      eszkoz: 'Nagy tál, reszelő.', kesz: 'Ha a massza egyenletes és összeáll.' },
    { t: 'A paprikák tetejét körben kivágod, a magházat és az erezetet kikaparod, és kiöblíted. A töltelékkel lazán megtöltöd őket, csak finoman nyomkodd le. Ne tömd túl, mert a rizs még megdagad, és szétrepeszti a paprikát; a maradékból gombócot formálhatsz.',
      eszkoz: 'Kis kés, kanál.' },
    { t: 'A paradicsomszószt egy nagy lábasban 5 dl vízzel, a cukorral és sóval felforralod, és belefekteted a paprikákat, nyílásukkal felfelé. Fedő alatt, kis lángon kb. 1 órát főzöd, csak lassan gyöngyözzön. Akkor kész, ha a paprika puha, és a töltelék közepe is átfőtt.',
      eszkoz: 'Nagy lábas fedővel.', lang: 'Kis, kb. 2–3 a 9-ből.', kesz: 'Ha a paprika puha, és a töltelék közepe átfőtt.' },
    { t: 'A végén a lisztből kevés olajon világos rántást készítesz, hideg vízzel csomómentesre kevered, és a szószhoz adva besűríted. Utána még egyszer összeforralod, amíg a szósz krémes lesz. Főtt krumplival tálalod.',
      eszkoz: 'Kis serpenyő, habverő.', lang: 'Közepes, kb. 5–6 a 9-ből.', kesz: 'Ha a szósz krémes.' }
  ],
  rizibizi: [
    { t: 'A hagymát apróra vágod, és egy lábasban az olajon, közepes lángon 3–4 percig üvegesre párolod. Akkor jó, amikor áttetsző és puha. Ha barnul, vedd lejjebb a lángot.',
      eszkoz: 'Lábas fedővel, fakanál, vágódeszka.', lang: 'Közepes, kb. 5–6 a 9-ből.', kesz: 'Ha a hagyma áttetsző.' },
    { t: 'Rádobod a rizst, és 1–2 percig folyamatosan kevergetve pirítod, amíg a szemek kicsit áttetszők lesznek, és mindet bevonja az olaj. Ettől lesz a rizs szemenként pergős. Ne hagyd megbarnulni.',
      eszkoz: 'Fakanál.', lang: 'Közepes, kb. 5–6 a 9-ből.', kesz: 'Ha a szemek áttetszők és fényesek.' },
    { t: 'Felöntöd a rizs kétszeresének megfelelő sós vízzel, és hozzáadod a borsót. A legegyszerűbb, ha a rizst egy bögrével méred, és ugyanazzal a bögrével kétszer annyi vizet öntesz rá. Egyszer kevered át, utána már nem kell.',
      eszkoz: 'Bögre a méréshez.' },
    { t: 'Felforralod, majd fedő alatt, a lehető legkisebb lángon 15–18 percig főzöd. Közben ne emeld fel a fedőt, mert a gőz kell ahhoz, hogy a rizs megpuhuljon. Akkor kész, ha a víz teljesen elfőtt, és a rizs tetején apró lyukakat látsz.',
      eszkoz: 'Lábas fedővel.', lang: 'A lehető legkisebb, kb. 1–2 a 9-ből.', kesz: 'Ha a víz elfőtt, és apró lyukak vannak a tetején.' },
    { t: 'Villával óvatosan fellazítod, és belekevered a vajat. Ha van időd, tűz nélkül még pár percre lefedve hagyod, így a szemek még szebben szétválnak. Ne keverd kanállal, mert összetöri a szemeket.',
      eszkoz: 'Villa.' }
  ],
  gombapaprikas: [
    { t: 'A hagymát apróra vágod, és egy lábasban az olajon, közepes lángon 4–5 percig üvegesre párolod. Akkor jó, amikor áttetsző, puha és illatos. Ha barnulni kezd, vedd lejjebb a lángot.',
      eszkoz: 'Lábas, fakanál, vágódeszka.', lang: 'Közepes, kb. 5–6 a 9-ből.', kesz: 'Ha a hagyma áttetsző és illatos.' },
    { t: 'Lehúzod a lábast a tűzről, megszórod a pirospaprikával, és elkevered. Tűz nélkül csináld, mert a forró edényben a pirospaprika pillanatok alatt megég és keserű lesz. Akkor jó, amikor az olaj élénkpiros.',
      lang: 'Tűz nélkül.', kesz: 'Ha az olaj élénkpiros.' },
    { t: 'Hozzáadod a felszeletelt gombát, megsózod, visszateszed a tűzre, és a saját levében 10 percig párolod. A gomba előbb sok levet enged, aztán összeesik, és a lé kicsit elfő. A gombát ne áztasd vízben, csak töröld le vagy öblítsd le gyorsan, különben vizes lesz.',
      eszkoz: 'Vágódeszka, kés.', lang: 'Közepes, kb. 5–6 a 9-ből.', kesz: 'Ha a gomba összeesett, és a leve kicsit elfőtt.' },
    { t: 'A tejfölt a liszttel és egy kevés forró szafttal simára kevered, így nem csapódik ki, vagyis nem lesz túrós. A gombához adod, elkevered, és egyszer összeforralod, amíg a szaft krémesre sűrűsödik. Kóstold meg, és ha kell, sózd utána.',
      eszkoz: 'Bögre vagy kis tál, kanál.', lang: 'Közepes, amíg egyszer felforr.', kesz: 'Ha a szaft krémes.' },
    { t: 'Nokedlivel vagy tésztával tálalod. Ha a szaft állás közben túl sűrű lett, egy kevés vízzel hígítod, és átmelegíted.' }
  ],
  borsofozelek: [
    { t: 'A borsót egy lábasba teszed, épp csak annyi vizet öntesz rá, hogy ellepje, és hozzáadod a sót és a cukrot. Fedő alatt, közepes lángon 10 percig puhára párolod. Akkor jó, ha egy szemet az ujjaid között könnyen szétnyomsz.',
      eszkoz: 'Lábas fedővel.', lang: 'Közepes, kb. 5–6 a 9-ből.', kesz: 'Ha a borsószem ujjal könnyen szétnyomható.' },
    { t: 'A lisztet egy bögrében a hideg tejjel csomómentesen elkevered. Előbb csak egy kevés tejjel keverd sima péppé, aztán öntsd hozzá a többit. Fontos, hogy a tej hideg legyen, mert a langyosban a liszt csomósodik.',
      eszkoz: 'Bögre, villa vagy kis habverő.', kesz: 'Ha sima, csomómentes.' },
    { t: 'A borsóhoz öntöd, és folyamatos keverés mellett összeforralod, amíg besűrűsödik. Az alját is kaparva keverd, mert a tejes főzelék könnyen leég. Akkor jó, ha krémes, és a kanálról lassan csorog le.',
      eszkoz: 'Fakanál.', lang: 'Közepes, kb. 5–6 a 9-ből.', kesz: 'Ha krémes, és lassan csorog le a kanálról.' },
    { t: 'A végén, tűzről levéve belekevered a vajat és az apróra vágott petrezselyemzöldet. Kóstold meg, és ha kell, sózd utána. A főzelék hűlés közben még sűrűsödik, melegítéskor egy kevés tejjel hígíthatod.',
      lang: 'Tűz nélkül.' }
  ],
  tokfozelek: [
    { t: 'A hagymát apróra vágod, és egy lábasban az olajon, közepes lángon üvegesre párolod. Akkor jó, amikor áttetsző és illatos, de nem barna. Ha barnulni kezd, vedd lejjebb a lángot.',
      eszkoz: 'Lábas fedővel, fakanál, vágódeszka.', lang: 'Közepes, kb. 5–6 a 9-ből.', kesz: 'Ha a hagyma áttetsző és illatos.' },
    { t: 'Rádobod a reszelt tököt, megsózod, és fedő alatt, a saját levében 10–15 percig puhára párolod, néha megkevered. A tök előbb sok levet enged, aztán összeesik és áttetsző lesz. Ha a lé teljesen elfőne, egy kevés vizet önthetsz alá.',
      lang: 'Közepes, kb. 5–6 a 9-ből.', kesz: 'Ha a tök összeesett és áttetsző.' },
    { t: 'A tejfölt a liszttel és egy kevés főzőlével simára kevered, így nem csapódik ki. A tökhöz adod, elkevered, és összeforralod, amíg krémesre sűrűsödik. Az alját is kaparva keverd, mert könnyen leég.',
      eszkoz: 'Bögre vagy kis tál, kanál.', lang: 'Közepes, amíg felforr.', kesz: 'Ha krémesre sűrűsödött.' },
    { t: 'Ecettel és kaporral ízesíted, és még egyszer átforralod. Kóstold meg: kellemesen savanykás legyen. Az ecetet apránként add hozzá, mert visszavenni nem lehet.' }
  ],
  krumplifozelek: [
    { t: 'A krumplit meghámozod, kis kockákra vágod, és babérlevéllel, sós vízben 15 percig főzöd. A víz épp ellepje, ne legyen több, mert ez lesz a főzelék leve. Akkor jó, ha a kockák puhák, de még nem esnek szét.',
      eszkoz: 'Lábas, hámozó, vágódeszka.', lang: 'Közepes, csak gyöngyözzön.', kesz: 'Ha a kockák puhák, de egyben vannak.' },
    { t: 'Egy kis serpenyőben az olajon az apróra vágott hagymát közepes lángon megpárolod, rászórod a lisztet, és kevergetve világos rántást készítesz. Akkor jó, amikor a liszt összeállt az olajjal, és enyhén pirított illata van, de még halvány a színe. Ha barnul, vedd le a tűzről.',
      eszkoz: 'Kis serpenyő, fakanál.', lang: 'Közepes, kb. 5–6 a 9-ből.', kesz: 'Ha illatos, de még világos.' },
    { t: 'A rántást hideg vízzel csomómentesre kevered, és a krumplihoz öntöd. Óvatosan öntsd a vizet a forró rántásra, mert sistereg. Folyamatos keverés mellett összeforralod, amíg a lé besűrűsödik.',
      eszkoz: 'Habverő vagy fakanál.', lang: 'Közepes, amíg felforr.', kesz: 'Ha a lé besűrűsödött.' },
    { t: 'Tejföllel és ecettel ízesíted, és még egyszer felforralod. Kóstold meg: legyen kicsit savanykás. Mellé virslit vagy kolbászt sütsz egy serpenyőben, amíg a héja megpirul.',
      eszkoz: 'Serpenyő a virslihez.' }
  ],
  spenotfozelek: [
    { t: 'Egy lábasban felmelegíted az olajat, és a zúzott fokhagymát fél percig futtatod rajta, amíg illatos lesz. Ne hagyd megbarnulni, mert keserű lesz. Utána hozzáadod a spenótot (a fagyasztottat nem kell kiolvasztani), és kevergetve felolvasztod.',
      eszkoz: 'Lábas, fokhagymanyomó, fakanál.', lang: 'Közepes, kb. 5–6 a 9-ből.', kesz: 'Ha a fokhagyma illatos, de nem barna.' },
    { t: 'A lisztet egy bögrében a hideg tejjel csomómentesen elkevered: előbb kevés tejjel sima péppé, aztán a többivel. A spenóthoz öntöd, és jól elkevered. Hideg tejjel dolgozz, mert a langyosban a liszt csomósodik.',
      eszkoz: 'Bögre, villa vagy kis habverő.', kesz: 'Ha sima, csomómentes.' },
    { t: 'Kevergetve sűrűre főzöd (3–5 perc), és megsózod. Az alját is kaparva keverd, mert a tejes főzelék gyorsan leég. Akkor jó, ha krémes, és a kanálról lassan csorog le.',
      eszkoz: 'Fakanál.', lang: 'Közepes, kb. 5–6 a 9-ből.', kesz: 'Ha krémes, és lassan csorog le a kanálról.' },
    { t: 'Közben egy serpenyőben kevés olajon tükörtojást sütsz, és a főzelék tetejére csúsztatod. Közepes lángon sütöd, amíg a fehérje teljesen megfehéredik, de a sárgája még folyós. Ha erős a láng, a széle megég, mielőtt a fehérje átsül.',
      eszkoz: 'Serpenyő, lapát.', lang: 'Közepes, kb. 5–6 a 9-ből.', kesz: 'Ha a fehérje teljesen fehér, a sárgája folyós.' }
  ],
  lencsefozelek: [
    { t: 'A lencsét egy tálcára szórva átválogatod, a kavicsokat és a sérült szemeket kiszeded, majd hideg vízben átmosod. Ha nem vörös lencse, 2–3 órára (vagy egy éjszakára) bő vízben beáztatod. Áztatás után gyorsabban puhul, és könnyebben emészthető.',
      eszkoz: 'Tálca, szűrő, tál.' },
    { t: 'Leszűröd, friss vízzel felöntöd, hogy bőven ellepje, és babérlevéllel 30–40 perc alatt puhára főzöd. Sót csak a végén adj hozzá, mert sós vízben lassabban puhul. Akkor kész, ha egy szemet a nyelveddel könnyen szétnyomsz.',
      eszkoz: 'Lábas, szűrő.', lang: 'Kis, kb. 3–4 a 9-ből: csak gyöngyözzön.', kesz: 'Ha a lencse puha, de nem esett szét.' },
    { t: 'Egy serpenyőben az olajon az apróra vágott hagymát megpárolod, rászórod a lisztet, és kevergetve rántást készítesz. Óvatosan hideg vizet öntesz rá, mert sistereg, és csomómentesre kevered, majd a lencséhez adod. Összeforralod, amíg a lé besűrűsödik.',
      eszkoz: 'Kis serpenyő, habverő vagy fakanál.', lang: 'Közepes, kb. 5–6 a 9-ből.', kesz: 'Ha a lé besűrűsödött.' },
    { t: 'Ecettel, sóval ízesíted, és ha szereted, tejfölt keversz bele. Kóstold meg: legyen kicsit savanykás. Mellé kolbászt sütsz egy serpenyőben, amíg a héja megpirul.',
      eszkoz: 'Serpenyő a kolbászhoz.' }
  ],
  babgulyas: [
    { t: 'Ha száraz babot használsz, előző este bő vízben beáztatod, másnap leszűröd, és külön lábasban, sós vízben puhára főzöd. Akkor jó, ha egy szemet villával könnyen szétnyomsz. Konzervvel ez a lépés kimarad: csak öblítsd le és csepegtesd le a babot.',
      eszkoz: 'Tál, lábas, szűrő.', lang: 'Kis, csak gyöngyözzön.', kesz: 'Ha a babszem villával könnyen szétnyomható.' },
    { t: 'A hagymát apróra vágod, és egy nagy lábasban az olajon, közepes lángon üvegesre párolod. Hozzáadod a kockázott húst, és kevergetve körbepirítod, amíg minden oldala kifehéredik. Ha a hús sok levet enged, hagyd elfőni, mielőtt továbblépsz.',
      eszkoz: 'Nagy lábas, fakanál, vágódeszka.', lang: 'Közepes, kb. 5–6 a 9-ből.', kesz: 'Ha a hús minden oldala kifehéredett.' },
    { t: 'Lehúzod a tűzről, pirospaprikát és köményt szórsz rá, és gyorsan elkevered, mert a pirospaprika a forró edényben megég. Kevés vízzel felöntöd, megsózod, visszateszed a tűzre, és fedő alatt, kis lángon 40 percig párolod. Időnként megnézed, és pótolod az elfőtt vizet.',
      eszkoz: 'Lábas fedővel.', lang: 'Előbb tűz nélkül, utána kis.', kesz: 'Ha a hús majdnem puha.' },
    { t: 'Hozzáadod a felkarikázott répát, a felvágott paprikát, a paradicsomot és a kockázott krumplit, és annyi vízzel öntöd fel, hogy leves sűrűségű legyen. Addig főzöd, amíg a hús és a krumpli puha. Akkor jó, ha a villa ellenállás nélkül belecsúszik a krumpliba.',
      eszkoz: 'Vágódeszka, kés.', lang: 'Kis, csak gyöngyözzön.', kesz: 'Ha a villa ellenállás nélkül belecsúszik a krumpliba.' },
    { t: 'A végén beleteszed a babot, és még 5 percig együtt főzöd, hogy átvegye az ízeket. Kóstold meg, és ha kell, sózd utána. A babgulyás másnapra még finomabb, hűtőben pár napig eláll.',
      lang: 'Kis, csak gyöngyözzön.' }
  ]
});
