// Radnóti (V3.4): egyszerű, könnyen főzhető, nagy adagos ételek (legalább 6 adag).
// Ugyanaz a szerkezet, mint a recipes-world.js-ben. A mennyiségek a megadott adagszámra vonatkoznak,
// a receptnézet adagszám-állítója ebből számol át.
window.App = window.App || {};

(function () {
  // a Radnóti fül a Hazai kedvencek után jön
  const cat = { id: 'radnoti', name: 'Radnóti', icon: '🍲' };
  if (!App.CUISINES.some(function (c) { return c.id === cat.id; })) {
    const i = App.CUISINES.findIndex(function (c) { return c.id === 'hazai'; });
    App.CUISINES.splice(i + 1, 0, cat);
  }
})();

App.RECIPES = (App.RECIPES || []).concat([
  {
    id: 'r_lasagne', name: 'Nagy tepsis lasagne', cuisine: 'radnoti', meal: ['ebed', 'vacsora'], time: 90, servings: 8,
    desc: 'Egy nagy tepsi darált húsos-paradicsomos lasagne besamellel. Másnap melegítve még jobb.',
    ing: [{ k: 'teszta', a: '50 dkg lasagnelap' }, { k: 'daralthus', a: '1 kg' }, { k: 'paradicsomszosz', a: '1,4 l (2 üveg passata)' }, { k: 'hagyma', a: '2 fej' }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'repa', a: '2 db', opt: true }, { k: 'tej', a: '1 l' }, { k: 'vaj', a: '8 dkg' }, { k: 'liszt', a: '8 dkg' }, { k: 'sajt', a: '30 dkg reszelt' }, { k: 'fuszerek', a: '2 tk oregánó, 1 tk bazsalikom' }, { k: 'olaj', a: '3 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A hagymát, a fokhagymát és (ha teszel bele) a répát apróra vágod vagy lereszeled. Egy nagy lábasban az olajon 5 perc alatt üvegesre párolod a hagymát és a répát, a végén hozzáadod a fokhagymát.',
      'Rádobod a darált húst, és fakanállal morzsásra törve 8–10 percig pirítod, amíg kifehéredik és a leve elfő.',
      'Ráöntöd a passatát és 2 dl vizet, megsózod, borsozod, beleszórod az oregánót és a bazsalikomot. Fedő nélkül, kis lángon 20–25 percig főzöd, időnként megkevered. Sűrű, de még szaftos raguszerű legyen.',
      'Közben elkészíted a besamelt: egy másik lábasban felolvasztod a vajat, beleszórod a lisztet, és 1–2 percig kevergetve pirítod (ne barnuljon). Apránként, folyamatos keveréssel hozzáöntöd a tejet, és 5 perc alatt sűrű krémmé főzöd. Sóval, borssal (ha van, egy csipet szerecsendióval) ízesíted.',
      'A sütőt 180 °C-ra melegíted. Egy nagy (kb. 25×35 cm-es) tepsi aljára egy merőkanál ragut kensz, erre egy réteg tésztalap jön, majd ragu, besamel és egy marék sajt. Így rétegezed, amíg el nem fogy; a teteje besamel és sok sajt legyen.',
      'Alufóliával letakarva 30 percig sütöd, majd a fóliát levéve még 15–20 percig, amíg a teteje aranybarna.',
      'Szeletelés előtt 15 percig pihenteted, így nem folyik szét. Dobozokba adagolva 3 napig áll el a hűtőben, és jól fagyasztható.'
    ]
  },
  {
    id: 'r_brassoi', name: 'Brassói aprópecsenye', cuisine: 'radnoti', meal: ['ebed', 'vacsora'], time: 60, servings: 6,
    desc: 'Fokhagymás, majoránnás pirított sertéshús kockára vágott sült krumplival. Klasszikus menzás kedvenc, csak jobb.',
    ing: [{ k: 'sertes', a: '1 kg (tarja vagy lapocka)' }, { k: 'krumpli', a: '1,5 kg' }, { k: 'hagyma', a: '2 fej' }, { k: 'fokhagyma', a: '6 gerezd' }, { k: 'szalonna', a: '15 dkg', opt: true }, { k: 'orolt_paprika', a: '1 ek' }, { k: 'fuszerek', a: '2 tk majoránna, 1 tk őrölt kömény' }, { k: 'olaj', a: 'sütéshez (kb. 1 dl)' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A húst ujjnyi vastag csíkokra, majd kisebb kockákra vágod. A hagymát apróra vágod, a fokhagymát összezúzod.',
      'Ha van szalonna, kis kockákra vágva egy nagy lábasban kisütöd a zsírját. Ha nincs, 3 ek olajat hevítesz. Rádobod a hagymát, és 5 perc alatt üvegesre párolod.',
      'Hozzáadod a húst, és erős lángon, kevergetve 8–10 percig pirítod, amíg minden oldala kifehéredik és kicsit megpirul.',
      'Lehúzod a tűzről, rászórod a pirospaprikát, a köményt és a majoránnát, megsózod, borsozod. Felöntöd 3 dl vízzel, és fedő alatt kis lángon kb. 30 percig párold, amíg a hús puha lesz. Ha elfőné a levét, egy kevés vizet pótolsz.',
      'Közben a krumplit meghámozod, kis kockákra vágod, alaposan leöblíted és lecsöpögteted. Bő, forró olajban adagonként aranybarnára sütöd (vagy sütőpapíros tepsin, kevés olajjal megforgatva 200 °C-on 30–35 perc alatt megsütöd). Papírtörlőre szeded és megsózod.',
      'A hús végére belekevered a zúzott fokhagymát, 2 percig még együtt főzöd. Rövid, sűrű szaftja legyen.',
      'Tálaláskor a krumplit összeforgatod a hússal, vagy mellé szeded. Savanyúsággal az igazi.'
    ]
  },
  {
    id: 'r_sertesporkolt', name: 'Sertéspörkölt tésztával', cuisine: 'radnoti', meal: ['ebed', 'vacsora'], time: 100, servings: 8,
    desc: 'Lassan rotyogó, paprikás sertéspörkölt egy nagy fazékban. Tésztával, nokedlivel vagy krumplival is megy.',
    ing: [{ k: 'sertes', a: '1,5 kg (lapocka vagy comb)' }, { k: 'hagyma', a: '4 fej' }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'paprika', a: '2 db', opt: true }, { k: 'paradicsom', a: '2 db', opt: true }, { k: 'orolt_paprika', a: '2 ek' }, { k: 'fuszerek', a: '1 tk őrölt kömény' }, { k: 'teszta', a: '80 dkg (szarvacska vagy orsó)' }, { k: 'olaj', a: '4 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A húst 2–3 cm-es kockákra vágod. A hagymát apróra vágod (minél apróbb, annál sűrűbb lesz a szaft), a fokhagymát összezúzod, a paprikát és a paradicsomot felkockázod.',
      'Egy nagy fazékban az olajon a hagymát közepes lángon 8–10 percig pirítod, amíg üveges és kicsit aranyszínű lesz.',
      'Lehúzod a tűzről, belekevered a pirospaprikát (forró zsírban azonnal megég és megkeseredik, ezért kell levenni), majd azonnal rádobod a húst, és visszateszed a tűzre.',
      'Erős lángon 5 percig forgatod, hogy a hús minden oldala kifehéredjen. Megsózod, borsozod, hozzáadod a köményt, a fokhagymát, a paprikát és a paradicsomot.',
      'Annyi vizet öntesz alá, hogy épp ellepje a húst, és fedő alatt, kis lángon 60–70 percig főzöd. Időnként megkevered, és ha kell, kevés vizet pótolsz. Akkor jó, ha a hús villával könnyen szétnyomható.',
      'A végén fedő nélkül 10 percig sűríted a szaftot, és utánaízesítesz.',
      'Közben bő, sós vízben a csomagoláson írt ideig kifőzöd a tésztát, és leszűröd. A pörköltet a tésztával és savanyúsággal tálalod. Hűtőben 3–4 napig eláll, fagyasztható.'
    ]
  },
  {
    id: 'r_rakott_kaposzta', name: 'Rakott káposzta', cuisine: 'radnoti', meal: ['ebed', 'vacsora'], time: 100, servings: 8,
    desc: 'Savanyú káposzta, darált hús és rizs rétegezve, bő tejföllel sütve. Egy tepsi egy hétre.',
    ing: [{ k: 'kaposzta', a: '1,5 kg savanyú káposzta' }, { k: 'daralthus', a: '80 dkg' }, { k: 'rizs', a: '25 dkg' }, { k: 'kolbasz', a: '20 dkg (füstölt)', opt: true }, { k: 'hagyma', a: '2 fej' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'tejfol', a: '8 dl' }, { k: 'orolt_paprika', a: '1 ek' }, { k: 'olaj', a: '3 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A savanyú káposztát megkóstolod: ha nagyon savanyú, hideg vízben átöblíted és kinyomkodod. Egy lábasban kevés vízzel 15 percig párolod.',
      'A rizst átmosod, kétszeres mennyiségű sós vízben 10 percig főzöd (félig puha maradjon, a sütőben készre fő), majd leszűröd.',
      'A hagymát apróra vágod, az olajon üvegesre párolod, hozzáadod a zúzott fokhagymát és a darált húst. Morzsásra törve 10 percig pirítod, majd lehúzod a tűzről, belekevered a pirospaprikát, megsózod, borsozod.',
      'A húst összekevered a rizzsel. A kolbászt (ha van) vékony karikákra vágod.',
      'A sütőt 180 °C-ra melegíted. Egy nagy tepsit kiolajozol, az aljára a káposzta harmadát teríted, erre a húsos rizs fele és a kolbász fele jön, majd 2 dl tejföl. Megismétled, és a tetejére a maradék káposzta kerül.',
      'A maradék tejfölt 1 dl vízzel kikevered, és egyenletesen a tetejére kened.',
      'Fóliával letakarva 40 percig, majd fólia nélkül még 20 percig sütöd, amíg a teteje megpirul. 10 perc pihentetés után szeleteled. Melegítve még finomabb.'
    ]
  },
  {
    id: 'r_szekelykaposzta', name: 'Székelykáposzta', cuisine: 'radnoti', meal: ['ebed', 'vacsora'], time: 100, servings: 8,
    desc: 'Sertéspörkölt savanyú káposztával összefőzve, tejföllel. Ahogy telik a nap, egyre jobb.',
    ing: [{ k: 'sertes', a: '1,2 kg (lapocka)' }, { k: 'kaposzta', a: '1,5 kg savanyú káposzta' }, { k: 'hagyma', a: '3 fej' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'orolt_paprika', a: '2 ek' }, { k: 'fuszerek', a: '1 tk kömény, 2 babérlevél' }, { k: 'tejfol', a: '5 dl' }, { k: 'liszt', a: '2 ek' }, { k: 'olaj', a: '4 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A húst kisebb kockákra vágod, a hagymát apróra vágod. A káposztát megkóstolod, és ha túl savanyú, átöblíted.',
      'Egy nagy fazékban az olajon üvegesre párolod a hagymát, lehúzod a tűzről, belekevered a pirospaprikát, majd rádobod a húst.',
      'Visszateszed a tűzre, megsózod, borsozod, hozzáadod a köményt és a zúzott fokhagymát, és 5 percig forgatod. Annyi vizet öntesz rá, hogy ellepje, és fedő alatt 30 percig főzöd.',
      'Hozzáadod a káposztát és a babérlevelet, és annyi vizet, hogy épp ellepje. Fedő alatt még 40–45 percig főzöd, amíg a hús és a káposzta is puha.',
      'A tejföl felét kikevered a liszttel és egy merőkanál forró lével, majd belekevered az ételbe, és 5 percig forralod, hogy besűrűsödjön.',
      'A babérlevelet kiveszed. Tálaláskor a maradék tejföllel a tetején, friss kenyérrel adod. Hűtőben 4 napig eláll.'
    ]
  },
  {
    id: 'r_jokai', name: 'Jókai bableves', cuisine: 'radnoti', meal: ['ebed', 'vacsora'], time: 90, servings: 8,
    desc: 'Laktató füstölt kolbászos bableves zöldségekkel és csipetkével vagy tésztával. Egy tányér egy ebéd.',
    ing: [{ k: 'bab', a: '50 dkg szárazbab (vagy 4 doboz konzerv)' }, { k: 'kolbasz', a: '40 dkg füstölt kolbász' }, { k: 'repa', a: '3 db' }, { k: 'petrezselyem', a: '2 db' }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'orolt_paprika', a: '1 ek' }, { k: 'liszt', a: '2 ek' }, { k: 'teszta', a: '20 dkg (csipetke vagy kiskocka)', opt: true }, { k: 'tejfol', a: '3 dl', opt: true }, { k: 'fuszerek', a: '2 babérlevél, 1 tk majoránna' }, { k: 'olaj', a: '3 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'ecet', a: '1–2 ek', opt: true }],
    steps: [
      'Ha szárazbabot használsz, előző este bő hideg vízbe áztatod. Másnap leszűröd, friss vízzel felteszed, és 40–50 percig főzöd, amíg majdnem puha. Konzervbabnál ezt kihagyod.',
      'A répát és a petrezselymet karikákra vágod, a hagymát apróra, a kolbászt karikákra.',
      'Egy nagy fazékban 1 ek olajon a kolbászt 3–4 percig pirítod, majd hozzáadod a hagymát és a zöldségeket, és még 3 percig forgatod.',
      'Felöntöd 3 liter vízzel, hozzáadod a babot (a főzőlevével együtt), a babérlevelet és a majoránnát, megsózod, és 20 percig főzöd, amíg a zöldség puha.',
      'Rántást készítesz: 2 ek olajon a lisztet 2 percig világosra pirítod, lehúzod a tűzről, belekevered a pirospaprikát és a zúzott fokhagymát, majd egy kevés hideg vízzel csomómentesre kevered. A levesbe öntöd, és 5 percig forralod.',
      'Ha teszel bele tésztát, most adod hozzá, és 6–8 percig még főzöd. Ecettel enyhén savanykásra ízesítheted.',
      'Tejföllel tálalod. Másnapra besűrűsödik, ilyenkor egy kevés vízzel lazítod.'
    ]
  },
  {
    id: 'r_rizses_hus', name: 'Rizses hús', cuisine: 'radnoti', meal: ['ebed', 'vacsora'], time: 70, servings: 6,
    desc: 'Pörköltalapon a rizzsel együtt főtt sertéshús. Egy fazék, kevés mosogatás, mindenki szereti.',
    ing: [{ k: 'sertes', a: '1 kg (comb vagy lapocka)' }, { k: 'rizs', a: '50 dkg' }, { k: 'hagyma', a: '2 fej' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'paprika', a: '1 db', opt: true }, { k: 'borso', a: '20 dkg', opt: true }, { k: 'orolt_paprika', a: '1 ek' }, { k: 'olaj', a: '3 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }, { k: 'zoldfuszer', a: 'petrezselyem', opt: true }],
    steps: [
      'A húst apró kockákra vágod, a hagymát apróra, a paprikát kis kockákra.',
      'Egy nagy, vastag aljú lábasban az olajon üvegesre párolod a hagymát, lehúzod a tűzről, belekevered a pirospaprikát, és rádobod a húst.',
      'Megsózod, borsozod, hozzáadod a fokhagymát és a paprikát, és kevés vízzel fedő alatt 35–40 percig pörköltnek főzöd, amíg a hús puha.',
      'A rizst átmosod, és a húshoz adod. 2 percig együtt forgatod, hogy a rizs átvegye a zsiradékot.',
      'Felöntöd 1 liter forró vízzel (a rizs kétszerese), megsózod, beleszórod a borsót, és felforralod. Ezután fedő alatt, a legkisebb lángon 18–20 percig főzöd. Közben ne kavard!',
      'Lezárod a lángot, és fedő alatt még 10 percig pihenteted, majd villával fellazítod. Petrezselyemmel és csemegeuborkával tálalod.'
    ]
  },
  {
    id: 'r_tikka', name: 'Csirke tikka masala rizzsel', cuisine: 'radnoti', meal: ['ebed', 'vacsora'], time: 50, servings: 6,
    desc: 'Krémes, enyhén fűszeres paradicsomos-tejszínes csirke. Nagy fazékban ugyanannyi munka, mint kicsiben.',
    ing: [{ k: 'csirkemell', a: '1,2 kg' }, { k: 'joghurt', a: '3 dl' }, { k: 'paradicsomszosz', a: '7 dl passata' }, { k: 'tejszin', a: '3 dl' }, { k: 'hagyma', a: '2 fej' }, { k: 'fokhagyma', a: '5 gerezd' }, { k: 'gyomber', a: '4 cm', opt: true }, { k: 'fuszerek', a: '3 ek garam masala vagy curry por, 1 tk kömény' }, { k: 'orolt_paprika', a: '1 ek' }, { k: 'rizs', a: '60 dkg (basmati)' }, { k: 'olaj', a: '4 ek' }, { k: 'zoldfuszer', a: 'koriander', opt: true }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A csirkét falatnyi kockákra vágod, összekevered a joghurttal, a fűszerkeverék felével, a pirospaprikával és 1 tk sóval. Legalább 20 percig (vagy egy éjszakán át a hűtőben) pácolod.',
      'Egy nagy serpenyőben vagy lábasban 2 ek olajon, erős lángon adagonként 4–5 perc alatt megpirítod a csirkét (a pác nagy része maradhat rajta). Kiszeded.',
      'Ugyanabban az edényben a maradék olajon 6–8 percig puhára párolod az apróra vágott hagymát, majd hozzáadod a zúzott fokhagymát, a reszelt gyömbért és a többi fűszert, és 1 percig pirítod.',
      'Ráöntöd a passatát, és 10 percig főzöd, amíg kicsit besűrűsödik. Belekevered a tejszínt, visszateszed a csirkét, és még 8–10 percig főzöd, amíg a hús teljesen átfő. Sóval ízesíted.',
      'Közben a rizst átmosod, kétszeres mennyiségű sós vízben felforralod, majd fedő alatt, kis lángon 12 percig főzöd, és 5 percig pihenteted.',
      'Rizzsel és korianderrel tálalod. A szósz dobozolva 3 napig eláll, fagyasztva hetekig.'
    ]
  },
  {
    id: 'r_pasztorpite', name: 'Pásztorpite (darált hús krumplipürével sütve)', cuisine: 'radnoti', meal: ['ebed', 'vacsora'], time: 80, servings: 8,
    desc: 'Zöldséges darált hús egy tepsiben, tetején vastag krumplipüré-takaróval, ropogósra sütve.',
    ing: [{ k: 'daralthus', a: '1 kg' }, { k: 'krumpli', a: '2 kg' }, { k: 'hagyma', a: '2 fej' }, { k: 'repa', a: '3 db' }, { k: 'borso', a: '30 dkg' }, { k: 'paradicsomszosz', a: '3 ek sűrített paradicsom vagy 3 dl passata' }, { k: 'leveskocka', a: '1 db', opt: true }, { k: 'tej', a: '3 dl' }, { k: 'vaj', a: '8 dkg' }, { k: 'sajt', a: '15 dkg reszelt', opt: true }, { k: 'fuszerek', a: '1 tk kakukkfű vagy majoránna' }, { k: 'olaj', a: '3 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A krumplit meghámozod, nagyobb darabokra vágod, és sós vízben 20 perc alatt puhára főzöd.',
      'Közben a hagymát apróra vágod, a répát kis kockákra. Egy nagy serpenyőben az olajon 5 percig párolod őket, majd hozzáadod a darált húst, és morzsásra törve 10 percig pirítod.',
      'Hozzáadod a paradicsomot, a borsót, a fűszert és 3 dl vizet (vagy a leveskockával készült alaplét). Megsózod, borsozod, és 15 percig főzöd, amíg szaftos, de nem leveses.',
      'A krumplit leszűröd, a forró tejjel és a vaj nagy részével krumplinyomóval pürésíted, és megsózod.',
      'A sütőt 200 °C-ra melegíted. A húst egy nagy tepsibe teríted, a tetejére egyenletesen rákened a pürét, villával barázdákat húzol bele, és a maradék vajat apró darabokban (és a sajtot) a tetejére szórod.',
      '25–30 percig sütöd, amíg a teteje aranybarna és ropogós. 10 percig hagyod pihenni, mielőtt szeleteled.'
    ]
  },
  {
    id: 'r_brokkolis_rakott', name: 'Brokkolis-csirkés rakott tészta', cuisine: 'radnoti', meal: ['ebed', 'vacsora'], time: 50, servings: 8,
    desc: 'Tejszínes-sajtos tészta csirkével és brokkolival, egy nagy tepsiben összesütve.',
    ing: [{ k: 'teszta', a: '60 dkg (penne)' }, { k: 'csirkemell', a: '80 dkg' }, { k: 'brokkoli', a: '2 fej' }, { k: 'tejszin', a: '5 dl' }, { k: 'tej', a: '3 dl' }, { k: 'sajt', a: '30 dkg reszelt' }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'fuszerek', a: '1 tk oregánó' }, { k: 'olaj', a: '3 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A tésztát bő, sós vízben a csomagoláson írtnál 2 perccel rövidebb ideig főzöd (a sütőben még puhul). Az utolsó 3 percben a rózsáira szedett brokkolit is beledobod, majd együtt leszűröd.',
      'A csirkét kis kockákra vágod, megsózod, borsozod. Egy nagy serpenyőben az olajon 6–8 perc alatt körbepirítod, a végén hozzáadod a zúzott fokhagymát.',
      'A tejszínt a tejjel és a sajt felével összekevered, megsózod, borsozod, és beleszórod az oregánót.',
      'A sütőt 200 °C-ra melegíted. Egy nagy tepsiben összeforgatod a tésztát, a brokkolit, a csirkét és a tejszínes keveréket.',
      'A tetejére szórod a maradék sajtot, és 20–25 percig sütöd, amíg a teteje aranybarna és a szósz bugyog.',
      '5 percig hagyod pihenni, utána szeded. Dobozban 3 napig eláll, melegítéskor egy kevés tejjel lazítsd.'
    ]
  },
  {
    id: 'r_gyros_tal', name: 'Tepsis gyros tál', cuisine: 'radnoti', meal: ['ebed', 'vacsora'], time: 60, servings: 6,
    desc: 'Fűszeres csirke és hasábburgonya egy tepsiben sütve, mellé fokhagymás joghurtszósz és saláta.',
    ing: [{ k: 'csirkecomb', a: '1,2 kg filézett comb (vagy csirkemell)' }, { k: 'krumpli', a: '1,5 kg' }, { k: 'joghurt', a: '5 dl' }, { k: 'uborka', a: '1 db' }, { k: 'fokhagyma', a: '5 gerezd' }, { k: 'hagyma', a: '1 fej (lila)' }, { k: 'paradicsom', a: '3 db' }, { k: 'salata', a: '1 fej', opt: true }, { k: 'citrom', a: '1 db' }, { k: 'fuszerek', a: '2 ek gyros fűszer (vagy 1 ek oregánó + 1 tk kömény + 1 tk fokhagymapor)' }, { k: 'orolt_paprika', a: '1 ek' }, { k: 'olaj', a: '6 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A csirkét vékony csíkokra vágod, és összekevered 3 ek olajjal, a gyros fűszerrel, a pirospaprikával, a fél citrom levével és 1 tk sóval. Amíg a krumplit előkészíted, pácolódik.',
      'A sütőt 220 °C-ra melegíted. A krumplit héjában jól megmosod, hasábokra vágod, a maradék olajjal és sóval összeforgatod, és sütőpapíros tepsin 20 percig sütöd.',
      'A krumplit félretolod (vagy egy második tepsit használsz), a csirkét egy rétegben mellé teríted, és még 20–25 percig sütöd, félidőben megforgatva, amíg a hús széle megpirul.',
      'Közben a szószt keversz: az uborkát lereszeled, kinyomkodod, és a joghurthoz adod a zúzott fokhagymával, sóval és egy kevés citromlével.',
      'A paradicsomot felkockázod, a lila hagymát vékonyra szeleteled, a salátát felcsíkozod.',
      'Tányéronként krumpli, csirke, zöldség és bőven szósz. Pitával is tálalhatod.'
    ]
  },
  {
    id: 'r_gombas_csirke', name: 'Tejszínes-gombás csirkeragu rizzsel', cuisine: 'radnoti', meal: ['ebed', 'vacsora'], time: 45, servings: 6,
    desc: 'Puha csirkefalatok selymes gombás-tejszínes mártásban. Gyors, nagy adagban is egyszerű.',
    ing: [{ k: 'csirkemell', a: '1 kg' }, { k: 'gomba', a: '60 dkg' }, { k: 'tejszin', a: '4 dl' }, { k: 'hagyma', a: '2 fej' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'liszt', a: '2 ek' }, { k: 'rizs', a: '60 dkg' }, { k: 'zoldfuszer', a: 'petrezselyem', opt: true }, { k: 'fuszerek', a: '1 tk kakukkfű vagy majoránna' }, { k: 'olaj', a: '3 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'Feltöröd a rizst: átmosod, kétszeres mennyiségű sós vízben felforralod, majd fedő alatt, kis lángon 15 percig főzöd, és 5 percig pihenteted.',
      'A csirkét falatnyi darabokra vágod, megsózod, borsozod. Egy nagy serpenyőben 2 ek olajon erős lángon 5–6 perc alatt körbepirítod, majd kiszeded.',
      'A maradék olajon 5 percig párolod az apróra vágott hagymát, hozzáadod a szeletelt gombát, és addig pirítod, amíg a leve elfő és kicsit megbarnul (kb. 8–10 perc). A végén mehet bele a fokhagyma és a kakukkfű.',
      'Rászórod a lisztet, 1 percig kevergeted, majd felöntöd 3 dl vízzel, és csomómentesre kevered.',
      'Hozzáöntöd a tejszínt, visszateszed a csirkét, és 6–8 percig főzöd, amíg a hús átfő és a mártás besűrűsödik. Sóval, borssal ízesíted.',
      'Petrezselyemmel megszórva, rizzsel tálalod. Tésztával vagy krumplipürével is jó.'
    ]
  },
  {
    id: 'r_tokany', name: 'Sertés tokány', cuisine: 'radnoti', meal: ['ebed', 'vacsora'], time: 80, servings: 6,
    desc: 'Csíkokra vágott, fehérboros-paradicsomos szaftban puhult sertéshús, tejföllel. Pörköltnél kevésbé paprikás.',
    ing: [{ k: 'sertes', a: '1,2 kg (comb)' }, { k: 'hagyma', a: '3 fej' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'paradicsomszosz', a: '2 ek sűrített paradicsom' }, { k: 'szalonna', a: '10 dkg', opt: true }, { k: 'gomba', a: '30 dkg', opt: true }, { k: 'tejfol', a: '3 dl' }, { k: 'liszt', a: '1 ek' }, { k: 'fuszerek', a: '1 tk majoránna' }, { k: 'olaj', a: '3 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'bőven' }, { k: 'krumpli', a: '1,5 kg (köretnek)', opt: true }],
    steps: [
      'A húst ujjnyi vastag, 4–5 cm hosszú csíkokra vágod. A hagymát félkarikákra szeleteled, a szalonnát (ha van) apró kockákra.',
      'Egy nagy lábasban kisütöd a szalonnát (vagy az olajat hevíted), rádobod a hagymát, és 6–8 percig puhára párolod.',
      'Hozzáadod a húst, és erős lángon 5 percig forgatod, amíg kifehéredik. Megsózod, bőven borsozod, hozzáadod a majoránnát, a zúzott fokhagymát és a sűrített paradicsomot.',
      'Kevés vizet (kb. 2 dl) öntesz alá, és fedő alatt, kis lángon 45–50 percig pároltan főzöd. A tokány rövid levű, ezért csak annyi vizet pótolj, amennyi elfő.',
      'Ha teszel bele gombát, szeletelve az utolsó 15 percben adod hozzá.',
      'A tejfölt elkevered a liszttel és egy kevés forró szafttal, beleöntöd, és 3–4 percig forralod. Sós vízben főtt vagy petrezselymes krumplival tálalod.'
    ]
  },
  {
    id: 'r_stefania', name: 'Stefánia vagdalt', cuisine: 'radnoti', meal: ['ebed', 'vacsora'], time: 90, servings: 8,
    desc: 'Tepsiben sült fasírtrúd főtt tojással a közepén. Melegen krumplipürével, hidegen szendvicsbe.',
    ing: [{ k: 'daralthus', a: '1,2 kg' }, { k: 'tojas', a: '6 db (ebből 4 keményre főzve)' }, { k: 'kenyer', a: '3 szelet (vagy 2 zsemle)' }, { k: 'tej', a: '2 dl' }, { k: 'hagyma', a: '2 fej' }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'zsemlemorzsa', a: '5 dkg', opt: true }, { k: 'orolt_paprika', a: '1 tk' }, { k: 'fuszerek', a: '1 tk majoránna' }, { k: 'krumpli', a: '2 kg (pürének)', opt: true }, { k: 'olaj', a: '3 ek' }, { k: 'so', a: '2 tk' }, { k: 'bors', a: '1 tk' }],
    steps: [
      '4 tojást 10 perc alatt keményre főzöl, hideg vízben lehűtöd és megpucolod.',
      'A kenyeret a tejbe áztatod, majd kinyomkodod. A hagymát nagyon apróra vágod (vagy lereszeled), és kevés olajon 5 perc alatt megpárolod.',
      'Egy nagy tálban összegyúrod a darált húst, a kinyomkodott kenyeret, a hagymát, a zúzott fokhagymát, a 2 nyers tojást, a sót, a borsot, a pirospaprikát és a majoránnát. Ha túl lágy, zsemlemorzsával sűríted.',
      'A sütőt 180 °C-ra melegíted, egy nagy tepsit sütőpapírral bélelsz. A hús felét téglalap alakúra lapítod a tepsiben, a közepére sorban egymás után lerakod a főtt tojásokat, és a maradék hússal betakarod, hogy egy zárt rudat kapj.',
      'Megkened olajjal, és 50–60 percig sütöd. Félidőben a kisült lével meglocsolod. Akkor kész, ha a közepébe szúrt kés tiszta, átlátszó levet enged.',
      '10 percig pihenteted, majd vastag szeletekre vágod. Krumplipürével és savanyúsággal tálalod. Hidegen is finom.'
    ]
  },
  {
    id: 'r_milanoi', name: 'Milánói makaróni', cuisine: 'radnoti', meal: ['ebed', 'vacsora'], time: 40, servings: 8,
    desc: 'Sonkás-gombás paradicsomszósz spagettivel és sok reszelt sajttal. Olcsó, gyors, mindenki megeszi.',
    ing: [{ k: 'teszta', a: '80 dkg (spagetti vagy makaróni)' }, { k: 'sonka', a: '40 dkg' }, { k: 'gomba', a: '50 dkg' }, { k: 'paradicsomszosz', a: '1,4 l passata' }, { k: 'hagyma', a: '2 fej' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'sajt', a: '25 dkg reszelt' }, { k: 'cukor', a: '1 tk' }, { k: 'fuszerek', a: '2 tk oregánó, 1 tk bazsalikom' }, { k: 'olaj', a: '3 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A hagymát apróra vágod, a gombát felszeleteled, a sonkát vékony csíkokra vágod.',
      'Egy nagy lábasban az olajon 5 percig párolod a hagymát, majd hozzáadod a gombát, és addig pirítod, amíg a leve elfő (8–10 perc).',
      'Hozzáadod a sonkát és a zúzott fokhagymát, 2 percig forgatod, majd ráöntöd a passatát. Beleszórod a cukrot, az oregánót és a bazsalikomot, megsózod, borsozod.',
      'Kis lángon 15 percig főzöd, amíg a szósz kicsit besűrűsödik.',
      'Közben bő, sós vízben kifőzöd a tésztát a csomagoláson írt ideig, és leszűröd.',
      'A tésztát összekevered a szósszal (vagy külön tálalod), és bőven megszórod reszelt sajttal. A szósz külön dobozolva 4 napig eláll.'
    ]
  },
  {
    id: 'r_krumplis_teszta', name: 'Krumplis tészta', cuisine: 'radnoti', meal: ['ebed', 'vacsora'], time: 45, servings: 6,
    desc: 'Paprikás, hagymás krumpli tésztával összeforgatva. Az egyik legolcsóbb és legegyszerűbb nagy adag.',
    ing: [{ k: 'krumpli', a: '1,5 kg' }, { k: 'teszta', a: '50 dkg (nagykocka)' }, { k: 'hagyma', a: '2 fej' }, { k: 'kolbasz', a: '20 dkg', opt: true }, { k: 'orolt_paprika', a: '1 ek' }, { k: 'fuszerek', a: '1 tk őrölt kömény' }, { k: 'olaj', a: '4 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A krumplit meghámozod, kis kockákra vágod. A hagymát apróra vágod, a kolbászt (ha van) karikákra.',
      'Egy nagy lábasban az olajon üvegesre párolod a hagymát (a kolbászt is ilyenkor pirítod meg vele).',
      'Lehúzod a tűzről, belekevered a pirospaprikát, és azonnal rádobod a krumplit. Megsózod, borsozod, hozzáadod a köményt.',
      'Kb. 2 dl vizet öntesz alá, és fedő alatt, kis lángon 20–25 percig párolod, időnként óvatosan megkeverve, amíg a krumpli puha, és a széle kicsit szétfő.',
      'Közben bő, sós vízben kifőzöd a tésztát, és leszűröd.',
      'A tésztát összeforgatod a krumplival, és még 2–3 percig együtt melegíted. Csemegeuborkával vagy savanyú káposztával tálalod.'
    ]
  },
  {
    id: 'r_tepsis_tarja', name: 'Mézes-mustáros tepsis tarja', cuisine: 'radnoti', meal: ['ebed', 'vacsora'], time: 90, servings: 6,
    desc: 'Mézes-mustáros pácban sült tarjaszeletek egy tepsiben a krumplival és hagymával. Alig kell hozzá dolgozni.',
    ing: [{ k: 'sertes', a: '1,2 kg tarja (6 szelet)' }, { k: 'krumpli', a: '1,5 kg' }, { k: 'hagyma', a: '3 fej' }, { k: 'fokhagyma', a: '6 gerezd' }, { k: 'mustar', a: '4 ek' }, { k: 'mez', a: '3 ek méz' }, { k: 'fuszerek', a: '1 tk kakukkfű vagy rozmaring' }, { k: 'orolt_paprika', a: '1 tk' }, { k: 'olaj', a: '5 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A mustárt, a mézet, 2 ek olajat, a zúzott fokhagyma felét, sót és borsot összekeversz. A tarjaszeleteket megkened vele (akár előző este, és letakarva a hűtőben pihenteted).',
      'A sütőt 200 °C-ra melegíted. A krumplit héjában megmosod, cikkekre vágod, a hagymát vastag gerezdekre.',
      'Egy nagy tepsiben a krumplit és a hagymát összeforgatod a maradék olajjal, fokhagymával, a pirospaprikával, a kakukkfűvel és sóval.',
      'A hússzeleteket a krumplira fekteted, a maradék pácot rájuk kened. Felöntöd 1 dl vízzel, és fóliával letakarva 40 percig sütöd.',
      'A fóliát leveszed, a húst megfordítod, és még 25–30 percig sütöd, amíg a hús puha és a krumpli széle megpirul. Közben egyszer meglocsolod a tepsi levével.',
      'Savanyúsággal vagy salátával tálalod.'
    ]
  },
  {
    id: 'r_tepsis_csirke', name: 'Tepsis csirkecomb zöldségekkel', cuisine: 'radnoti', meal: ['ebed', 'vacsora'], time: 70, servings: 6,
    desc: 'Ropogós bőrű csirkecombok egy tepsiben a krumplival és a zöldségekkel. Bekapcsolod a sütőt, és kész.',
    ing: [{ k: 'csirkecomb', a: '6 egész comb (kb. 2 kg)' }, { k: 'krumpli', a: '1,5 kg' }, { k: 'repa', a: '4 db' }, { k: 'hagyma', a: '2 fej' }, { k: 'paprika', a: '2 db', opt: true }, { k: 'cukkini', a: '1 db', opt: true }, { k: 'fokhagyma', a: '1 fej' }, { k: 'orolt_paprika', a: '1 ek' }, { k: 'fuszerek', a: '1 tk rozmaring vagy majoránna' }, { k: 'olaj', a: '6 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A sütőt 200 °C-ra melegíted. A combokat papírtörlővel szárazra itatod, és bedörzsölöd 2 ek olajjal, sóval, borssal és a pirospaprikával.',
      'A krumplit cikkekre vágod, a répát vastag karikákra, a hagymát gerezdekre, a paprikát és a cukkinit nagy darabokra. A fokhagymagerezdeket héjastul hagyod.',
      'Egy nagy tepsiben (vagy kettőben) összeforgatod a zöldségeket a maradék olajjal, sóval és a fűszerrel. Ha túl zsúfolt, párolódik és nem sül, ezért inkább két tepsit használj.',
      'A combokat bőrös oldalukkal felfelé a zöldségekre fekteted.',
      '50–60 percig sütöd, amíg a bőr ropogós és aranybarna, a zöldség puha. Akkor kész, ha a comb legvastagabb részébe szúrva tiszta lé folyik ki.',
      'A sült fokhagymát kinyomhatod a héjából, és a krumplira kenheted. Salátával vagy savanyúsággal tálalod.'
    ]
  },
  {
    id: 'r_tortilla_rakott', name: 'Mexikói rakott tortilla', cuisine: 'radnoti', meal: ['ebed', 'vacsora'], time: 60, servings: 8,
    desc: 'Babos-darált húsos ragu tortillalapokkal rétegezve és sajttal sütve, mint egy mexikói lasagne.',
    ing: [{ k: 'tortilla', a: '8 db (nagy)' }, { k: 'daralthus', a: '80 dkg' }, { k: 'bab', a: '2 doboz (vörösbab)' }, { k: 'kukorica', a: '1 doboz' }, { k: 'paradicsomszosz', a: '7 dl passata' }, { k: 'hagyma', a: '2 fej' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'paprika', a: '2 db', opt: true }, { k: 'chilipaprika', a: '1 db', opt: true }, { k: 'sajt', a: '30 dkg reszelt' }, { k: 'tejfol', a: '4 dl' }, { k: 'fuszerek', a: '2 tk őrölt kömény, 1 tk oregánó' }, { k: 'orolt_paprika', a: '1 ek' }, { k: 'olaj', a: '3 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A hagymát és a paprikát apróra vágod. Egy nagy serpenyőben az olajon 5 percig párolod őket, majd hozzáadod a darált húst, és morzsásra törve 8–10 percig pirítod.',
      'Hozzáadod a zúzott fokhagymát, az apróra vágott chilit, a köményt, az oregánót és a pirospaprikát, 1 percig forgatod, majd ráöntöd a passatát.',
      'Belekevered a leöblített babot és a lecsepegtetett kukoricát, megsózod, és 10 percig főzöd, amíg sűrű ragut kapsz.',
      'A sütőt 190 °C-ra melegíted. Egy nagy tepsi aljára egy kevés ragut kensz, és lefeded tortillalapokkal (vághatod, hogy kitöltsék a tepsit). Erre ragu, egy kevés tejföl és egy marék sajt jön. Három-négy réteget raksz így.',
      'A tetejére tortilla, a maradék tejföl és sok sajt kerül. 25 percig sütöd, amíg a sajt aranybarna.',
      '10 percig hagyod pihenni, majd szeletekre vágod. Avokádóval vagy salátával tálalhatod.'
    ]
  },
  {
    id: 'r_lecsos_tarhonya', name: 'Lecsós kolbászos tarhonya', cuisine: 'radnoti', meal: ['ebed', 'vacsora'], time: 45, servings: 6,
    desc: 'Pirított tarhonya lecsóval és kolbásszal egy lábasban főzve. Bográcsízű, de konyhában is gyors.',
    ing: [{ k: 'teszta', a: '50 dkg tarhonya' }, { k: 'kolbasz', a: '40 dkg' }, { k: 'paprika', a: '6 db' }, { k: 'paradicsom', a: '4 db' }, { k: 'hagyma', a: '2 fej' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'orolt_paprika', a: '1 ek' }, { k: 'leveskocka', a: '1 db', opt: true }, { k: 'olaj', a: '4 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A hagymát apróra vágod, a paprikát csíkokra, a paradicsomot kockákra, a kolbászt karikákra.',
      'Egy nagy, vastag aljú lábasban az olajon a kolbászt 3–4 percig pirítod, majd kiszeded, a zsírja az edényben marad.',
      'Ebben a zsírban a tarhonyát folyamatosan kevergetve 5–6 percig pirítod, amíg aranybarna lesz és dióillata van. Hozzáadod a hagymát, és még 2 percig forgatod.',
      'Belekevered a paprikát, 5 percig együtt párolod, majd hozzáadod a paradicsomot, a fokhagymát és a kolbászt. Lehúzod a tűzről, és rászórod a pirospaprikát.',
      'Felöntöd 1,2 liter forró vízzel (vagy a leveskockával készült alaplével), megsózod, borsozod. Fedő alatt, kis lángon 15–18 percig főzöd, amíg a tarhonya puha és a levet beitta. Közben néha óvatosan megkevered, hogy le ne égjen.',
      'Fedő alatt 5 percig pihenteted, és savanyúsággal tálalod.'
    ]
  }
]);
