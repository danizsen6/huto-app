// Nemzetközi receptek (V3.1): thai, kínai, mediterrán, olasz, spanyol, dél-amerikai, mexikói.
// Ugyanaz a szerkezet, mint a recipes.js-ben, plusz: cuisine (konyha) és desc (rövid leírás).
window.App = window.App || {};

App.RECIPES = (App.RECIPES || []).concat([
  // ---------- Thai ----------
  {
    id: 'pad_thai', name: 'Pad thai', cuisine: 'thai', meal: ['ebed', 'vacsora'], time: 30, servings: 2,
    desc: 'Thaiföld legismertebb utcai étele: édes-savanykás-sós pirított rizstészta tojással és mogyoróval.',
    ing: [{ k: 'rizsteszta', a: '20 dkg' }, { k: 'csirkemell', a: '25 dkg (vagy garnéla)' }, { k: 'garnela', a: 'csirke helyett 20 dkg', opt: true }, { k: 'tojas', a: '2 db' }, { k: 'szojaszosz', a: '3 ek' }, { k: 'citrom', a: '1 lime vagy ½ citrom' }, { k: 'cukor', a: '1 ek (barna)' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'magvak', a: 'földimogyoró 3 ek', opt: true }, { k: 'zoldfuszer', a: 'újhagyma, koriander', opt: true }, { k: 'olaj', a: '2 ek' }],
    steps: [
      'A rizstésztát langyos vízbe áztatod 10–15 percre, amíg hajlékony, de még nem puha, majd leszűröd.',
      'Kikevered a szószt: szójaszósz, a lime leve, a cukor és 2 ek víz. Kóstold meg: édes, savanyú és sós is legyen egyszerre.',
      'Wokban vagy nagy serpenyőben, erős lángon az olajon 30 másodpercig pirítod a zúzott fokhagymát, majd hozzáadod a vékony csíkokra vágott csirkét, és 4–5 perc alatt átsütöd.',
      'A húst a serpenyő szélére tolod, a közepére ráütöd a tojásokat, és pár másodperc után összekavarod, mint a rántottát.',
      'Hozzáadod a tésztát és a szószt, 2–3 percig forgatod, amíg a tészta beissza a szószt és puha lesz. Ha túl száraz, egy kevés vizet adsz hozzá.',
      'Durvára vágott földimogyoróval, újhagymával és egy cikk lime-mal tálalod.'
    ]
  },
  {
    id: 'thai_zold_curry', name: 'Zöld curry csirkével', cuisine: 'thai', meal: ['ebed', 'vacsora'], time: 35, servings: 4,
    desc: 'Krémes, csípős kókusztejes curry zöldségekkel, jázmin rizzsel. A csípősséget a chilivel szabályozod.',
    ing: [{ k: 'csirkemell', a: '50 dkg' }, { k: 'kokusztej', a: '4 dl (1 doboz)' }, { k: 'chilipaprika', a: '1–2 db zöld chili' }, { k: 'gyomber', a: '3 cm' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'cukkini', a: '1 db', opt: true }, { k: 'padlizsan', a: '1 kicsi', opt: true }, { k: 'paprika', a: '1 db', opt: true }, { k: 'szojaszosz', a: '2 ek' }, { k: 'citrom', a: '½ lime' }, { k: 'zoldfuszer', a: 'bazsalikom vagy koriander' }, { k: 'rizs', a: 'jázmin rizs 30 dkg' }, { k: 'olaj', a: '2 ek' }, { k: 'cukor', a: '1 tk' }],
    steps: [
      'Feltöröd a rizst: alaposan átmosod, kétszeres mennyiségű sós vízben felforralod, majd fedő alatt, kis lángon 12 percig főzöd, és 5 percig pihenteted.',
      'A chilit, a gyömbért és a fokhagymát nagyon apróra vágod (vagy mozsárban pépesíted). Ha van bolti zöld curry paszta, 2 evőkanál helyettesíti ezt a lépést.',
      'Az olajon 1 percig pirítod a fűszerpépet, majd ráöntöd a kókusztej egyharmadát, és addig főzöd, amíg a tetején kicsit kiválik az olaj (2–3 perc).',
      'Hozzáadod a falatnyi csirkét, 3 percig forgatod, majd a többi kókusztejet és a felkockázott zöldségeket.',
      'Kis lángon 10–12 percig főzöd, amíg a csirke átfő, a zöldség épp puha.',
      'Szójaszósszal, lime-lével és csipet cukorral ízesíted, a végén rászórod a bazsalikomot. Rizzsel tálalod.'
    ]
  },
  {
    id: 'tom_kha', name: 'Tom kha gai (kókuszos csirkeleves)', cuisine: 'thai', meal: ['ebed', 'vacsora'], time: 30, servings: 4,
    desc: 'Selymes, savanykás kókuszleves csirkével és gombával, gyömbérrel és lime-mal.',
    ing: [{ k: 'kokusztej', a: '4 dl' }, { k: 'csirkemell', a: '30 dkg' }, { k: 'gomba', a: '20 dkg' }, { k: 'gyomber', a: '4 cm' }, { k: 'citrom', a: '1 lime' }, { k: 'chilipaprika', a: '1 db', opt: true }, { k: 'szojaszosz', a: '2 ek' }, { k: 'leveskocka', a: '6 dl csirkealaplé', opt: true }, { k: 'zoldfuszer', a: 'koriander', opt: true }, { k: 'cukor', a: '1 tk' }],
    steps: [
      'Az alaplét (vagy ugyanennyi vizet egy leveskockával) felforralod a vékonyra szelt gyömbérrel és a kettévágott chilivel, és 5 percig főzöd, hogy átvegye az ízüket.',
      'Hozzáöntöd a kókusztejet, és csak gyöngyözve melegíted, nem forralod erősen, különben kicsapódhat.',
      'Beleteszed a vékony szeletekre vágott csirkét és a felszeletelt gombát, 8–10 percig főzöd, amíg a csirke átfő.',
      'Lehúzod a tűzről, szójaszósszal, a lime levével és egy csipet cukorral ízesíted. Kóstold: savanykás-sós legyen.',
      'Korianderrel megszórva tálalod. A gyömbérszeleteket nem kell megenni.'
    ]
  },
  {
    id: 'pad_kra_pao', name: 'Pad kra pao (bazsalikomos darált hús)', cuisine: 'thai', meal: ['ebed', 'vacsora'], time: 20, servings: 2,
    desc: 'Gyors, csípős thai pirítás darált húsból, rizzsel és tükörtojással. Hétköznapi kedvenc Bangkokban.',
    ing: [{ k: 'daralthus', a: '40 dkg' }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'chilipaprika', a: '2 db' }, { k: 'szojaszosz', a: '2 ek' }, { k: 'cukor', a: '1 tk' }, { k: 'zoldfuszer', a: 'egy nagy marék bazsalikom' }, { k: 'paprika', a: '½ db', opt: true }, { k: 'tojas', a: '2 db (tükörtojásnak)', opt: true }, { k: 'rizs', a: '20 dkg' }, { k: 'olaj', a: '3 ek' }],
    steps: [
      'Megfőzöd a rizst (kétszeres mennyiségű sós víz, fedő alatt 12 perc, majd 5 perc pihentetés).',
      'A fokhagymát és a chilit apróra vágod. Erős lángon 2 ek olajon fél percig pirítod őket, vigyázva, hogy a fokhagyma ne barnuljon meg.',
      'Hozzáadod a darált húst, és fakanállal morzsásra törve 5–6 percig sütöd, amíg megpirul. Mehet bele a csíkokra vágott paprika is.',
      'Szójaszószt, cukrot és 2 ek vizet adsz hozzá, 1 percig forgatod, majd lehúzod a tűzről, és belekevered a bazsalikomleveleket.',
      'Külön serpenyőben a maradék olajon ropogós szélű tükörtojást sütsz. A rizsre szeded a húst, a tetejére teszed a tojást.'
    ]
  },
  {
    id: 'thai_tokleves', name: 'Thai kókuszos sütőtökleves', cuisine: 'thai', meal: ['ebed', 'vacsora'], time: 35, servings: 4,
    desc: 'Bársonyos krémleves sütőtökből kókusztejjel, gyömbérrel és egy kis csípősséggel.',
    ing: [{ k: 'tok', a: '1 kg sütőtök' }, { k: 'kokusztej', a: '4 dl' }, { k: 'hagyma', a: '1 fej' }, { k: 'gyomber', a: '3 cm' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'chilipaprika', a: '½ db', opt: true }, { k: 'leveskocka', a: '1 db', opt: true }, { k: 'citrom', a: '½ lime', opt: true }, { k: 'magvak', a: 'pirított tökmag a tetejére', opt: true }, { k: 'olaj', a: '2 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A tököt meghámozod, kimagozod és 2 cm-es kockákra vágod.',
      'Az olajon a felaprított hagymát 4–5 perc alatt üvegesre párolod, majd 1 percre hozzáadod a reszelt gyömbért, a fokhagymát és a chilit.',
      'Rádobod a tököt, felöntöd 8 dl vízzel (és a leveskockával), és fedő alatt 15–20 percig főzöd, amíg a tök villával könnyen szétnyomható.',
      'Hozzáöntöd a kókusztej nagyobb részét, botmixerrel simára turmixolod. Ha túl sűrű, vízzel hígítod.',
      'Sóval és lime-lével ízesíted. Tálaláskor a maradék kókusztejjel és pirított magokkal díszíted.'
    ]
  },

  // ---------- Kínai ----------
  {
    id: 'kung_pao', name: 'Kung pao csirke', cuisine: 'kinai', meal: ['ebed', 'vacsora'], time: 30, servings: 3,
    desc: 'Szecsuáni klasszikus: ropogós mogyorós, csípős-édeskés csirke paprikával, rizzsel.',
    ing: [{ k: 'csirkemell', a: '50 dkg' }, { k: 'magvak', a: 'földimogyoró 5 dkg' }, { k: 'paprika', a: '1 db' }, { k: 'chilipaprika', a: '2–4 db (szárított is jó)' }, { k: 'szojaszosz', a: '4 ek' }, { k: 'ecet', a: '1 ek' }, { k: 'cukor', a: '1 ek' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'gyomber', a: '2 cm' }, { k: 'liszt', a: '1 ek (keményítő helyett)' }, { k: 'rizs', a: '25 dkg' }, { k: 'olaj', a: '3 ek' }],
    steps: [
      'A rizst megfőzöd. A csirkét 2 cm-es kockákra vágod, és összeforgatod 1 ek szójaszósszal és a liszttel (ettől marad szaftos).',
      'Kikevered a szószt: 3 ek szójaszósz, ecet, cukor és 3 ek víz.',
      'Erős lángon, a forró olajon a csirkét 4–5 perc alatt körbepirítod, majd kiszeded.',
      'Ugyanabban az olajban 30 másodpercig pirítod a chilit, a fokhagymát és a gyömbért, majd hozzáadod a kockázott paprikát, 2 percig sütöd.',
      'Visszateszed a csirkét, ráöntöd a szószt, és addig forgatod, amíg besűrűsödik és fényes bevonatot ad (1–2 perc).',
      'A végén belekevered a mogyorót, hogy ropogós maradjon. Rizzsel tálalod.'
    ]
  },
  {
    id: 'edes_savanyu', name: 'Édes-savanyú sertés', cuisine: 'kinai', meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Ropogósra sütött sertéskockák fényes édes-savanyú mártásban, paprikával és hagymával.',
    ing: [{ k: 'sertes', a: '50 dkg (karaj vagy tarja)' }, { k: 'paprika', a: '2 db (lehetőleg színes)' }, { k: 'hagyma', a: '1 fej' }, { k: 'paradicsomszosz', a: 'ketchup 4 ek' }, { k: 'ecet', a: '3 ek' }, { k: 'cukor', a: '3 ek' }, { k: 'szojaszosz', a: '2 ek' }, { k: 'tojas', a: '1 db' }, { k: 'liszt', a: '6 ek' }, { k: 'rizs', a: '30 dkg' }, { k: 'olaj', a: 'sütéshez' }],
    steps: [
      'Megfőzöd a rizst. A húst 2–3 cm-es kockákra vágod, és 1 ek szójaszósszal összeforgatod.',
      'A tojást felvered, beleforgatod a húst, majd liszttel alaposan megszórod, hogy minden darabot bevonjon.',
      'Bő, forró olajban (egy kis tészta-darab azonnal sistereg) adagokban 4–5 perc alatt aranybarnára és ropogósra sütöd, majd papírtörlőre szeded.',
      'A mártáshoz összekevered a ketchupot, ecetet, cukrot, a maradék szójaszószt, 1 dl vizet és 1 tk lisztet.',
      'Egy kevés olajon 3 percig pirítod a nagy kockákra vágott paprikát és hagymát (maradjanak roppanósak), ráöntöd a mártást, és kevergetve 1–2 perc alatt besűríted.',
      'Az utolsó pillanatban beleforgatod a húst, hogy ne ázzon el, és azonnal tálalod rizzsel.'
    ]
  },
  {
    id: 'kinai_sult_rizs', name: 'Tojásos sült rizs', cuisine: 'kinai', meal: ['ebed', 'vacsora'], time: 20, servings: 2,
    desc: 'A maradék rizs legjobb felhasználása: pirított rizs tojással, borsóval, répával és szójaszósszal.',
    ing: [{ k: 'rizs', a: '3 bögre főtt (lehetőleg előző napi)' }, { k: 'tojas', a: '3 db' }, { k: 'borso', a: '10 dkg' }, { k: 'repa', a: '1 db' }, { k: 'hagyma', a: '½ fej vagy újhagyma' }, { k: 'szojaszosz', a: '3 ek' }, { k: 'sonka', a: '10 dkg', opt: true }, { k: 'fokhagyma', a: '1 gerezd', opt: true }, { k: 'olaj', a: '3 ek' }],
    steps: [
      'Ha nincs maradék rizsed, főzz frisset, terítsd szét egy tálcán, és hagyd legalább 30 percig hűlni. A meleg, friss rizs összeragad.',
      'A répát apró kockákra vágod. Erős lángon 1 ek olajon a felvert tojásból gyors rántottát sütsz, majd kiszeded.',
      'A maradék olajon 2–3 percig pirítod a hagymát, fokhagymát, répát és a borsót (és a kockázott sonkát).',
      'Hozzáadod a rizst, a csomókat szétnyomkodod, és 3–4 percig pirítod, közben ritkán keverd, hogy kicsit megpiruljon.',
      'Rálocsolod a szójaszószt, visszateszed a tojást, és 1 percig forgatod. Újhagymával tálalod.'
    ]
  },
  {
    id: 'chow_mein', name: 'Zöldséges pirított tészta (chow mein)', cuisine: 'kinai', meal: ['ebed', 'vacsora'], time: 25, servings: 2,
    desc: 'Wokban pirított tészta káposztával, répával és gombával. Hússal vagy anélkül is jó.',
    ing: [{ k: 'rizsteszta', a: 'tojásos wok tészta 20 dkg' }, { k: 'kaposzta', a: '¼ fej' }, { k: 'repa', a: '1 db' }, { k: 'gomba', a: '15 dkg' }, { k: 'hagyma', a: '1 fej' }, { k: 'szojaszosz', a: '4 ek' }, { k: 'gyomber', a: '2 cm' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'csirkemell', a: '25 dkg', opt: true }, { k: 'cukor', a: '1 tk' }, { k: 'olaj', a: '3 ek' }],
    steps: [
      'A tésztát a csomagoláson írt ideig főzöd vagy áztatod, leszűröd, és kevés olajjal összeforgatod, hogy ne ragadjon.',
      'A káposztát vékony csíkokra, a répát gyufaszálnyira, a gombát szeletekre, a hagymát félkarikákra vágod.',
      'Ha teszel bele csirkét, csíkokra vágva erős lángon 4 perc alatt átsütöd, majd kiszeded.',
      'A forró olajon 30 másodpercig pirítod a gyömbért és a fokhagymát, majd jön a hagyma, répa, gomba és káposzta. 3–4 percig pirítod, a zöldség maradjon roppanós.',
      'Hozzáadod a tésztát, a csirkét, a szójaszószt és a cukrot, és 2 percig erős lángon forgatod, amíg minden átmelegszik és kicsit megpirul.'
    ]
  },
  {
    id: 'marha_brokkoli', name: 'Marhahús brokkolival', cuisine: 'kinai', meal: ['ebed', 'vacsora'], time: 30, servings: 3,
    desc: 'Vékony marhacsíkok és ropogós brokkoli fényes, fokhagymás-gyömbéres szójaszószban.',
    ing: [{ k: 'marha', a: '40 dkg (bélszín, felsál)' }, { k: 'brokkoli', a: '1 fej' }, { k: 'szojaszosz', a: '4 ek' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'gyomber', a: '3 cm' }, { k: 'cukor', a: '1 ek' }, { k: 'liszt', a: '1 ek (keményítő helyett)' }, { k: 'rizs', a: '25 dkg' }, { k: 'olaj', a: '3 ek' }],
    steps: [
      'Megfőzöd a rizst. A húst a rostjaira keresztben nagyon vékony csíkokra vágod (ha 15 percre a fagyasztóba teszed, könnyebb), és 1 ek szójaszósszal és a liszttel összeforgatod.',
      'A brokkolit rózsáira szeded, és 2 percig sós vízben előfőzöd, majd hideg vízzel leöblíted, hogy zöld és roppanós maradjon.',
      'Kikevered a szószt: 3 ek szójaszósz, cukor, 1 dl víz.',
      'Nagyon forró olajon a húst két adagban 1–2 perc alatt körbepirítod, majd kiszeded. Ha egyszerre teszed bele az egészet, a hús főni fog, nem sülni.',
      'A maradék olajon 30 másodpercig pirítod a fokhagymát és a gyömbért, hozzáadod a brokkolit és a szószt, majd 1 perc után visszateszed a húst, és fényesre forgatod. Rizzsel tálalod.'
    ]
  },

  // ---------- Mediterrán ----------
  {
    id: 'shakshuka', name: 'Shakshuka', cuisine: 'mediterran', meal: ['reggeli', 'ebed', 'vacsora'], time: 30, servings: 2,
    desc: 'Fűszeres paradicsomos-paprikás szószban buggyantott tojás, egy serpenyőben. Friss kenyérrel mártogatva az igazi.',
    ing: [{ k: 'tojas', a: '4 db' }, { k: 'paradicsomszosz', a: '4 dl (darabolt paradicsom)' }, { k: 'paprika', a: '1 db' }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'orolt_paprika', a: '1 tk' }, { k: 'fuszerek', a: 'őrölt kömény ½ tk' }, { k: 'chilipaprika', a: 'egy csipet', opt: true }, { k: 'feta', a: '5 dkg', opt: true }, { k: 'zoldfuszer', a: 'petrezselyem vagy koriander', opt: true }, { k: 'kenyer', a: 'mellé', opt: true }, { k: 'olaj', a: '2 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Egy fedős serpenyőben az olajon 5 perc alatt megpárolod a felaprított hagymát és a csíkokra vágott paprikát.',
      'Hozzáadod a fokhagymát, a köményt, a pirospaprikát és a chilit, 30 másodpercig kevergeted, hogy illatos legyen.',
      'Ráöntöd a paradicsomot, sózod, és 10 percig főzöd, amíg kicsit besűrűsödik.',
      'Kanállal 4 mélyedést nyomsz a szószba, mindegyikbe beleütsz egy tojást, és kicsit megsózod.',
      'Lefeded, és kis lángon 5–7 percig főzöd, amíg a fehérje megszilárdul, de a sárgája még folyós.',
      'Rámorzsolod a fetát, megszórod zöldfűszerrel, és a serpenyőből, kenyérrel tálalod.'
    ]
  },
  {
    id: 'hummusz', name: 'Hummusz zöldséghasábokkal', cuisine: 'mediterran', meal: ['vacsora'], time: 15, servings: 4,
    desc: 'Krémes csicseriborsó-krém citrommal és fokhagymával. Kenyérre, zöldségre, szendvicsbe.',
    ing: [{ k: 'csicseri', a: '1 konzerv (40 dkg)' }, { k: 'citrom', a: '1 db' }, { k: 'fokhagyma', a: '1 gerezd' }, { k: 'olaj', a: 'olívaolaj 4 ek' }, { k: 'magvak', a: 'tahini vagy 2 ek szezámmag', opt: true }, { k: 'fuszerek', a: 'őrölt kömény ½ tk' }, { k: 'repa', a: '2 db mártogatáshoz', opt: true }, { k: 'uborka', a: '1 db mártogatáshoz', opt: true }, { k: 'kenyer', a: 'pita vagy pirítós', opt: true }, { k: 'orolt_paprika', a: 'szóráshoz' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A csicseriborsót leszűröd, de a levéből félreteszel egy fél bögrével. Ha van időd, a borsókat 2 percig megfőzöd, így selymesebb lesz a krém.',
      'Aprítógépben (vagy botmixerrel) pépesíted a csicserit a citrom levével, a fokhagymával, a köménnyel, sóval és a tahinivel.',
      'Járó géppel apránként hozzáadod a félretett lé 3–5 evőkanalát és 2 ek olívaolajat, amíg sima és krémes lesz. Legalább 2 percig turmixold.',
      'Kóstold meg, és ha kell, adj hozzá még sót vagy citromot.',
      'Tálba simítod, a közepébe mélyedést húzol, meglocsolod a maradék olívaolajjal, és megszórod pirospaprikával. Zöldséghasábokkal és kenyérrel tálalod.'
    ]
  },
  {
    id: 'ratatouille', name: 'Ratatouille', cuisine: 'mediterran', meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Provence-i zöldségragu padlizsánból, cukkiniből, paprikából és paradicsomból. Köretként vagy önálló ételként is.',
    ing: [{ k: 'padlizsan', a: '1 db' }, { k: 'cukkini', a: '1 db' }, { k: 'paprika', a: '2 db' }, { k: 'paradicsom', a: '4 db' }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'fuszerek', a: 'kakukkfű, oregánó, babérlevél' }, { k: 'zoldfuszer', a: 'friss bazsalikom', opt: true }, { k: 'kenyer', a: 'mellé', opt: true }, { k: 'olaj', a: 'olívaolaj 5 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A padlizsánt és a cukkinit 2 cm-es kockákra vágod. A padlizsánt megsózod, és 15 percig állni hagyod, majd papírtörlővel szárazra itatod (így kevesebb olajat szív).',
      'Egy nagy lábasban 2 ek olajon aranybarnára pirítod a padlizsánt, majd kiszeded. Ugyanígy megpirítod a cukkinit is.',
      'A maradék olajon 5 percig párolod a hagymát és a kockázott paprikát, majd hozzáadod a fokhagymát.',
      'Beleteszed a feldarabolt paradicsomot és a fűszereket, és 10 percig főzöd, amíg szószos lesz.',
      'Visszateszed a padlizsánt és a cukkinit, megsózod, és fedő alatt, kis lángon 15–20 percig rotyogtatod, amíg minden puha, de nem esik szét.',
      'Bazsalikommal megszórva, melegen vagy langyosan, kenyérrel tálalod.'
    ]
  },
  {
    id: 'citromos_csirke', name: 'Görög citromos csirke sült burgonyával', cuisine: 'mediterran', meal: ['ebed', 'vacsora'], time: 70, servings: 4,
    desc: 'Egytepsis görög sült: oregánós-citromos csirkecomb és a szaftban puhára sült krumpli.',
    ing: [{ k: 'csirkecomb', a: '4 db' }, { k: 'krumpli', a: '1 kg' }, { k: 'citrom', a: '2 db' }, { k: 'fokhagyma', a: '5 gerezd' }, { k: 'fuszerek', a: 'oregánó 2 tk' }, { k: 'leveskocka', a: '2 dl alaplé', opt: true }, { k: 'olivabogyo', a: 'egy marék', opt: true }, { k: 'olaj', a: 'olívaolaj 5 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A sütőt 200 °C-ra melegíted. Kikevered a pácot: olívaolaj, az egyik citrom leve, zúzott fokhagyma, oregánó, só, bors.',
      'A krumplit meghámozod, és hosszában vastag cikkekre vágod. A tepsiben összeforgatod a pác felével.',
      'A csirkecombokat bedörzsölöd a maradék páccal, és bőrös felükkel felfelé a krumplik közé fekteted. A második citromot cikkekre vágva közé teszed.',
      'Aláöntesz 2 dl alaplét vagy vizet. Ettől lesz a krumpli belül krémes, kívül pedig megpirul.',
      'Fedő nélkül 50–60 percig sütöd, közben egyszer megforgatod a krumplikat. Akkor kész, ha a csirke bőre aranybarna és a krumpli villával könnyen átszúrható.',
      'Olívabogyóval megszórva, a tepsi aljáról a szafttal meglocsolva tálalod.'
    ]
  },
  {
    id: 'tabule', name: 'Tabulé (petrezselymes bulgursaláta)', cuisine: 'mediterran', meal: ['ebed', 'vacsora'], time: 20, servings: 3,
    desc: 'Friss libanoni saláta rengeteg petrezselyemmel, paradicsommal, uborkával és citrommal.',
    ing: [{ k: 'kuszkusz', a: 'bulgur vagy kuszkusz 10 dkg' }, { k: 'zoldfuszer', a: '2 nagy csokor petrezselyem, pár levél menta' }, { k: 'paradicsom', a: '3 db' }, { k: 'uborka', a: '1 db' }, { k: 'hagyma', a: '½ lilahagyma vagy újhagyma' }, { k: 'citrom', a: '1 db' }, { k: 'olaj', a: 'olívaolaj 4 ek' }, { k: 'feta', a: '10 dkg', opt: true }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A bulgurt (vagy kuszkuszt) leforrázod ugyanannyi sós forró vízzel, lefeded, és 10 percig állni hagyod. Utána villával fellazítod és kihűtöd.',
      'A petrezselymet és a mentát alaposan megmosod, szárazra rázod, és nagyon apróra vágod. Ebben a salátában a zöld a főszereplő, nem a gabona.',
      'A paradicsomot és az uborkát apró kockákra, a hagymát vékonyra vágod.',
      'Mindent összekeversz, meglocsolod a citrom levével és az olívaolajjal, megsózod.',
      'Ha teheted, 15 percig hagyod összeérni. Fetával megszórva önálló vacsora is lehet.'
    ]
  },

  // ---------- Olasz ----------
  {
    id: 'aglio_olio', name: 'Spaghetti aglio e olio', cuisine: 'olasz', meal: ['ebed', 'vacsora'], time: 15, servings: 2,
    desc: 'A legegyszerűbb olasz tészta: fokhagymás olívaolaj, chili és petrezselyem. Éjféli tészta Rómából.',
    ing: [{ k: 'teszta', a: 'spagetti 20 dkg' }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'olaj', a: 'olívaolaj 5 ek' }, { k: 'chilipaprika', a: '1 db (vagy csipet chilipehely)' }, { k: 'zoldfuszer', a: 'petrezselyemzöld', opt: true }, { k: 'sajt', a: 'parmezán a tetejére', opt: true }, { k: 'so', a: 'a tésztavízbe' }],
    steps: [
      'Bő, erősen sózott vízben a tésztát a csomagoláson írt idő előtt 1 perccel kifőzöd (al dente). Leszűrés előtt egy bögre főzővizet félreteszel.',
      'Közben a fokhagymát vékony szeletekre, a chilit karikákra vágod.',
      'Egy nagy serpenyőben az olívaolajat kis lángon felmelegíted, beleteszed a fokhagymát és a chilit, és lassan, 2–3 percig sütöd, amíg a fokhagyma halvány aranyszínű. Ha megbarnul, keserű lesz.',
      'A tésztát a serpenyőbe emeled, hozzáöntesz egy fél bögre főzővizet, és erőteljesen forgatod 1 percig, amíg az olaj és a víz krémes szósszá áll össze.',
      'Rászórod az apróra vágott petrezselymet, és ha kell, még egy kevés főzővízzel lazítod. Azonnal tálalod.'
    ]
  },
  {
    id: 'arrabbiata', name: 'Penne all’arrabbiata', cuisine: 'olasz', meal: ['ebed', 'vacsora'], time: 25, servings: 3,
    desc: 'A „mérges” tészta: csípős, fokhagymás paradicsomszósz pennével. Húsmentes, gyors és laktató.',
    ing: [{ k: 'teszta', a: 'penne 35 dkg' }, { k: 'paradicsomszosz', a: '5 dl (passata vagy hámozott paradicsom)' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'chilipaprika', a: '1–2 db' }, { k: 'zoldfuszer', a: 'petrezselyem vagy bazsalikom', opt: true }, { k: 'sajt', a: 'pecorino vagy parmezán', opt: true }, { k: 'olaj', a: 'olívaolaj 4 ek' }, { k: 'cukor', a: 'csipet' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Feltöltöd a tésztavizet, és bőven megsózod.',
      'Az olívaolajon kis lángon 2 percig pirítod a szeletelt fokhagymát és a felaprított chilit.',
      'Ráöntöd a paradicsomot, csipet sóval és cukorral ízesíted, és 12–15 percig rotyogtatod, amíg sűrű, fényes szósz lesz.',
      'Közben a tésztát al dente kifőzöd, és fél bögre főzővizet félreteszel.',
      'A tésztát a szószba forgatod, egy kevés főzővízzel krémesre lazítod, és 1 percig együtt főzöd, hogy a tészta átvegye az ízeket.',
      'Petrezselyemmel és reszelt sajttal tálalod.'
    ]
  },
  {
    id: 'lasagne', name: 'Lasagne', cuisine: 'olasz', meal: ['ebed'], time: 120, servings: 6,
    desc: 'Rétegezett tésztaétel ragúval és besamellel, aranybarna sajtos tetővel. Hétvégi, ünnepi fogás.',
    ing: [{ k: 'teszta', a: 'lasagnelap 25 dkg' }, { k: 'daralthus', a: '60 dkg' }, { k: 'paradicsomszosz', a: '7 dl' }, { k: 'hagyma', a: '1 fej' }, { k: 'repa', a: '1 db' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'tej', a: '8 dl' }, { k: 'vaj', a: '6 dkg' }, { k: 'liszt', a: '6 dkg' }, { k: 'sajt', a: '20 dkg (mozzarella + parmezán)' }, { k: 'fuszerek', a: 'oregánó, bazsalikom, szerecsendió' }, { k: 'olaj', a: '2 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Ragú: az olajon 5 percig párolod az apróra vágott hagymát, reszelt répát és fokhagymát, majd hozzáadod a darált húst, és morzsásra pirítod.',
      'Felöntöd a paradicsomszósszal és 1 dl vízzel, sózod, fűszerezed, és fedő alatt, kis lángon legalább 30 percig főzöd. A ragú legyen szaftos, mert a tészta a sütés közben beissza a levet.',
      'Besamel: a vajat felolvasztod, rászórod a lisztet, és 1–2 percig kevergetve pirítod, de nem hagyod megbarnulni. Apránként, folyamatos keverés mellett hozzáöntöd a hideg tejet, és sűrűre főzöd. Sóval és szerecsendióval ízesíted.',
      'A sütőt 180 °C-ra melegíted. Egy tepsi aljára vékony réteg ragút kensz, majd rétegezed: tésztalap, ragú, besamel, egy kevés sajt. Ezt 3–4-szer ismétled.',
      'A tetejére besamel és bőven reszelt sajt kerül. Fóliával lefedve 25 percig, majd fólia nélkül még 20 percig sütöd, amíg a teteje aranybarna.',
      'Sütés után legalább 15 percig pihenteted, így szeleteléskor nem folyik szét.'
    ]
  },
  {
    id: 'caprese', name: 'Caprese saláta', cuisine: 'olasz', meal: ['vacsora', 'ebed'], time: 10, servings: 2,
    desc: 'Paradicsom, mozzarella és bazsalikom olívaolajjal. Az olasz zászló színei egy tányéron.',
    ing: [{ k: 'paradicsom', a: '3 nagy, érett' }, { k: 'sajt', a: 'mozzarella 25 dkg' }, { k: 'zoldfuszer', a: 'friss bazsalikom' }, { k: 'olaj', a: 'olívaolaj 3 ek' }, { k: 'ecet', a: 'balzsamecet 1 ek', opt: true }, { k: 'kenyer', a: 'ciabatta mellé', opt: true }, { k: 'so', a: 'pehelysó' }, { k: 'bors', a: 'frissen őrölt' }],
    steps: [
      'A paradicsomot és a mozzarellát kb. fél centis karikákra vágod. Szobahőmérsékleten sokkal ízletesebb, mint hűtőhidegen.',
      'Egy tányéron felváltva, kicsit egymásra csúsztatva sorba rakod a paradicsomot és a mozzarellát, közéjük bazsalikomleveleket teszel.',
      'Közvetlenül tálalás előtt sózod és borsozod, majd meglocsolod olívaolajjal (és ha szereted, pár csepp balzsamecettel).',
      'Friss kenyérrel tálalod, hogy a leve se vesszen kárba.'
    ]
  },
  {
    id: 'minestrone', name: 'Minestrone', cuisine: 'olasz', meal: ['ebed', 'vacsora'], time: 50, servings: 6,
    desc: 'Sűrű olasz zöldségleves babbal és apró tésztával. Hűtőürítő leves: bármilyen zöldség mehet bele.',
    ing: [{ k: 'repa', a: '2 db' }, { k: 'zeller', a: '1 kis darab', opt: true }, { k: 'hagyma', a: '1 fej' }, { k: 'cukkini', a: '1 db', opt: true }, { k: 'krumpli', a: '2 db' }, { k: 'zoldbab', a: '10 dkg', opt: true }, { k: 'bab', a: '1 konzerv fehérbab' }, { k: 'paradicsomszosz', a: '3 dl' }, { k: 'teszta', a: 'apró tészta 10 dkg' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'leveskocka', a: '1 db', opt: true }, { k: 'sajt', a: 'parmezán a tetejére', opt: true }, { k: 'fuszerek', a: 'babérlevél, oregánó' }, { k: 'olaj', a: 'olívaolaj 3 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Egy nagy lábasban az olívaolajon 8–10 perc alatt lassan megpárolod a kis kockákra vágott hagymát, répát és zellert. Ez az olasz soffritto, ez adja a leves alapízét.',
      'Hozzáadod a fokhagymát, a kockázott krumplit, a cukkinit és a zöldbabot, és 2 percig forgatod.',
      'Felöntöd a paradicsommal és 1,5 liter vízzel, beleteszed a leveskockát és a babérlevelet, és 20 percig főzöd.',
      'Hozzáadod a leöblített babot és a tésztát, és addig főzöd, amíg a tészta megpuhul (kb. 8–10 perc).',
      'Sóval, borssal ízesíted. Egy csepp olívaolajjal és reszelt parmezánnal tálalod. Másnap még finomabb.'
    ]
  },

  // ---------- Spanyol ----------
  {
    id: 'paella', name: 'Csirkés-garnélás paella', cuisine: 'spanyol', meal: ['ebed'], time: 60, servings: 4,
    desc: 'Valenciai serpenyős rizsétel sáfrányos-paprikás alaplében csirkével, garnélával, borsóval.',
    ing: [{ k: 'rizs', a: '30 dkg (kerekszemű)' }, { k: 'csirkecomb', a: '50 dkg filé' }, { k: 'garnela', a: '20 dkg', opt: true }, { k: 'paprika', a: '1 db' }, { k: 'paradicsom', a: '2 db' }, { k: 'borso', a: '10 dkg' }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'leveskocka', a: '1 liter csirkealaplé' }, { k: 'orolt_paprika', a: '1 tk (füstölt, ha van)' }, { k: 'fuszerek', a: 'sáfrány vagy kurkuma' }, { k: 'citrom', a: '1 db tálaláshoz' }, { k: 'olaj', a: 'olívaolaj 4 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Egy széles, lapos serpenyőben az olívaolajon körbepirítod a falatnyi csirkét (6–8 perc), majd a serpenyő szélére tolod.',
      'A közepén 5 percig párolod a hagymát, paprikát és fokhagymát, majd hozzáadod a lereszelt paradicsomot, és 3 percig főzöd, amíg besűrűsödik.',
      'Megszórod a pirospaprikával, beleszórod a rizst, és 1 percig átforgatod, hogy minden szemet bevonjon az olaj.',
      'Felöntöd a forró, sáfrányos (vagy kurkumás) alaplével, megsózod, egyszer elkevered, és ettől kezdve NEM kevered. Így alakul ki az alján a pirult, ropogós réteg (socarrat).',
      'Közepes lángon 15 percig főzöd, majd a tetejére szórod a borsót, és belenyomkodod a garnélákat. Még 5–8 percig főzöd, amíg a rizs felszívja a levet.',
      'Lehúzod a tűzről, konyharuhával letakarva 5 percig pihenteted, és citromgerezdekkel tálalod.'
    ]
  },
  {
    id: 'tortilla_espanola', name: 'Spanyol tortilla (krumplis omlett)', cuisine: 'spanyol', meal: ['reggeli', 'ebed', 'vacsora'], time: 45, servings: 4,
    desc: 'Vastag, puha krumplis-hagymás omlett. Melegen, langyosan és hidegen is finom, akár szendvicsbe is.',
    ing: [{ k: 'krumpli', a: '60 dkg' }, { k: 'tojas', a: '6 db' }, { k: 'hagyma', a: '1 fej' }, { k: 'olaj', a: 'olívaolaj 2 dl' }, { k: 'salata', a: 'mellé', opt: true }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A krumplit meghámozod, negyedekre vágod, majd vékonyan felszeleteled. A hagymát vékony félkarikákra vágod.',
      'Egy kb. 24 cm-es serpenyőben az olajat közepesen felmelegíted, beleteszed a krumplit és a hagymát, megsózod, és 15–20 percig lassan, időnként megforgatva puhára sütöd. Nem kell megpirulnia, inkább az olajban párolódjon.',
      'Szűrőn lecsöpögteted (az olajat máshoz még felhasználhatod), és a még meleg krumplit belekevered a felvert, megsózott tojásokba. 10 percig állni hagyod.',
      'A serpenyőben 1 ek olajat felforrósítasz, beleöntöd a keveréket, és közepes-kis lángon 5–6 percig sütöd, amíg az alja megszilárdul.',
      'Egy lapos tányért teszel a serpenyőre, és egy határozott mozdulattal megfordítod a tortillát, majd visszacsúsztatod a serpenyőbe, és a másik oldalát is 3–4 percig sütöd.',
      'Pár perc pihentetés után cikkekre vágod. Belül maradhat kicsit krémes.'
    ]
  },
  {
    id: 'gazpacho', name: 'Gazpacho (hideg paradicsomleves)', cuisine: 'spanyol', meal: ['ebed', 'vacsora'], time: 15, servings: 4,
    desc: 'Andalúz hideg nyári leves nyers paradicsomból, uborkából és paprikából. Főzni sem kell hozzá.',
    ing: [{ k: 'paradicsom', a: '1 kg, nagyon érett' }, { k: 'uborka', a: '½ db' }, { k: 'paprika', a: '1 db' }, { k: 'fokhagyma', a: '1 gerezd' }, { k: 'kenyer', a: '1 szelet (szikkadt)', opt: true }, { k: 'ecet', a: '2 ek (sherry- vagy borecet)' }, { k: 'olaj', a: 'olívaolaj 1 dl' }, { k: 'hagyma', a: '¼ fej', opt: true }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A paradicsomot, uborkát és paprikát nagyobb darabokra vágod, a kenyeret pár percre vízbe áztatod és kinyomkodod.',
      'Mindent turmixgépbe teszel a fokhagymával, ecettel és sóval, és simára turmixolod.',
      'Járó géppel vékony sugárban hozzáöntöd az olívaolajat, ettől lesz krémes és narancsos színű.',
      'Ha nagyon selymeset szeretnél, szitán átpasszírozod. Kóstold, és ha kell, ecettel vagy sóval igazítasz rajta.',
      'Legalább 1 órára hűtőbe teszed. Jéghidegen, apró kockára vágott uborkával, paprikával és egy csepp olívaolajjal tálalod.'
    ]
  },
  {
    id: 'patatas_bravas', name: 'Patatas bravas', cuisine: 'spanyol', meal: ['vacsora'], time: 45, servings: 3,
    desc: 'Ropogós sült krumplikockák csípős paradicsomos szósszal. A tapasbárok sztárja.',
    ing: [{ k: 'krumpli', a: '80 dkg' }, { k: 'paradicsomszosz', a: '2 dl' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'orolt_paprika', a: '1 tk (füstölt, ha van)' }, { k: 'chilipaprika', a: 'csipet vagy ½ db' }, { k: 'mustar', a: 'majonéz 3 ek (aiolihoz)', opt: true }, { k: 'ecet', a: '1 tk' }, { k: 'olaj', a: 'olívaolaj 5 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A sütőt 220 °C-ra melegíted. A krumplit 2–3 cm-es kockákra vágod, 5 percig sós vízben előfőzöd, majd leszűröd, és pár percig gőzölögni hagyod. Ettől lesz kívül igazán ropogós.',
      'A tepsiben 3 ek olajjal és sóval összeforgatod, és egy rétegben elterítve 30–35 percig sütöd, közben egyszer megforgatod.',
      'Közben a bravas szószhoz a maradék olajon 1 percig pirítod a fokhagymát, a pirospaprikát és a chilit, ráöntöd a paradicsomot, és 8–10 percig sűrűre főzöd. Ecettel és sóval ízesíted.',
      'Ha szeretnéd, aiolit is keversz: majonéz egy kevés zúzott fokhagymával és citromlével.',
      'A forró krumplira kanalazod a szószt és az aiolit, és azonnal tálalod.'
    ]
  },
  {
    id: 'gambas_ajillo', name: 'Gambas al ajillo (fokhagymás garnéla)', cuisine: 'spanyol', meal: ['vacsora'], time: 15, servings: 2,
    desc: 'Sercegő olívaolajban sült garnéla rengeteg fokhagymával és chilivel. Kenyérrel mártogatós tapas.',
    ing: [{ k: 'garnela', a: '30 dkg (pucolt)' }, { k: 'fokhagyma', a: '6 gerezd' }, { k: 'chilipaprika', a: '1 db' }, { k: 'olaj', a: 'olívaolaj 1 dl' }, { k: 'zoldfuszer', a: 'petrezselyemzöld' }, { k: 'citrom', a: '½ db', opt: true }, { k: 'kenyer', a: 'bagett mellé' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A garnélát papírtörlővel szárazra itatod és megsózod. A fokhagymát vékony szeletekre, a chilit karikákra vágod.',
      'Egy kis serpenyőben vagy agyagtálban az olívaolajat kis lángon felmelegíted, beleteszed a fokhagymát és a chilit, és 2–3 percig lassan sütöd, amíg a fokhagyma épp elkezd színt kapni.',
      'Feljebb veszed a lángot, beleteszed a garnélát, és 1–2 percig sütöd oldalanként, amíg rózsaszín és kunkorodik. Ha túlsütöd, gumis lesz.',
      'Megszórod petrezselyemmel, rácsavarsz egy kis citromlét, és sercegve, a serpenyőben tálalod, sok kenyérrel az olaj kitunkolásához.'
    ]
  },

  // ---------- Dél-amerikai ----------
  {
    id: 'lomo_saltado', name: 'Lomo saltado (perui marhapirítás)', cuisine: 'delamerikai', meal: ['ebed', 'vacsora'], time: 35, servings: 3,
    desc: 'Perui-kínai fúziós étel: szójaszószos marhacsíkok paradicsommal, hagymával, sült krumplival és rizzsel.',
    ing: [{ k: 'marha', a: '40 dkg (bélszín, felsál)' }, { k: 'krumpli', a: '50 dkg' }, { k: 'hagyma', a: '1 lilahagyma' }, { k: 'paradicsom', a: '2 db' }, { k: 'szojaszosz', a: '3 ek' }, { k: 'ecet', a: '2 ek' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'chilipaprika', a: '1 db', opt: true }, { k: 'zoldfuszer', a: 'koriander vagy petrezselyem', opt: true }, { k: 'rizs', a: '20 dkg' }, { k: 'olaj', a: 'sütéshez' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Megfőzöd a rizst. A krumplit hasábokra vágod, és bő olajban vagy 220 °C-os sütőben ropogósra sütöd, majd megsózod.',
      'A marhát vékony csíkokra, a hagymát vastag cikkekre, a paradicsomot nyolcadokra vágod.',
      'Nagyon forró serpenyőben, kevés olajon a húst két adagban 1–2 perc alatt erősen megpirítod, sózod, és kiszeded.',
      'Ugyanott 1 percig pirítod a hagymát, a fokhagymát és a chilit, majd hozzáadod a paradicsomot, és még 1 percig forgatod. A paradicsom ne főjön szét.',
      'Visszateszed a húst, ráöntöd a szójaszószt és az ecetet, és 30 másodpercig forgatod, amíg szaftos lesz.',
      'Belekevered a sült krumplit (vagy mellé teszed), megszórod korianderrel, és rizzsel tálalod.'
    ]
  },
  {
    id: 'chimichurri_steak', name: 'Argentin steak chimichurrival', cuisine: 'delamerikai', meal: ['vacsora', 'ebed'], time: 30, servings: 2,
    desc: 'Serpenyőben sült szaftos hús friss, ecetes-fokhagymás zöldfűszeres chimichurri szósszal.',
    ing: [{ k: 'marha', a: '2 szelet steak (vagy sertéstarja)' }, { k: 'sertes', a: 'marha helyett tarja', opt: true }, { k: 'zoldfuszer', a: 'egy nagy csokor petrezselyem' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'ecet', a: '2 ek (vörösborecet)' }, { k: 'olaj', a: 'olívaolaj 1 dl' }, { k: 'chilipaprika', a: '½ db vagy csipet chilipehely' }, { k: 'fuszerek', a: 'oregánó 1 tk' }, { k: 'krumpli', a: 'mellé', opt: true }, { k: 'salata', a: 'mellé', opt: true }, { k: 'so', a: 'durva só' }, { k: 'bors', a: 'frissen őrölt' }],
    steps: [
      'A húst sütés előtt 30 perccel kiveszed a hűtőből, hogy szobahőmérsékletű legyen.',
      'Chimichurri: a petrezselymet, fokhagymát és chilit nagyon apróra vágod, összekevered az ecettel, oregánóval, sóval és az olívaolajjal. Legalább 15 percig állni hagyod, hogy összeérjenek az ízek.',
      'A húst szárazra itatod, és bőven megsózod, megborsozod.',
      'Egy vastag aljú serpenyőt füstölésig forrósítasz, kevés olajat öntesz bele, és a húst 2 cm vastagságnál oldalanként 3 percig sütöd (közepesen átsütött). Közben ne mozgasd, hogy szép kérge legyen.',
      'Sütés után 5 percig pihenteted egy deszkán, hogy a szaft visszahúzódjon, majd a rostokra keresztben felszeleteled.',
      'Bőven meglocsolod chimichurrival, és sült krumplival vagy salátával tálalod.'
    ]
  },
  {
    id: 'feijoada', name: 'Feijoada (brazil feketebab-ragu)', cuisine: 'delamerikai', meal: ['ebed'], time: 70, servings: 6,
    desc: 'Brazília nemzeti étele egyszerűsítve: füstös feketebab kolbásszal és szalonnával, rizzsel és naranccsal.',
    ing: [{ k: 'bab', a: '2 konzerv feketebab (vagy 40 dkg száraz, beáztatva)' }, { k: 'kolbasz', a: '30 dkg (füstölt)' }, { k: 'szalonna', a: '15 dkg' }, { k: 'sertes', a: '30 dkg', opt: true }, { k: 'hagyma', a: '2 fej' }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'fuszerek', a: 'babérlevél 2 db, kömény' }, { k: 'rizs', a: '30 dkg' }, { k: 'narancs', a: '1 db tálaláshoz', opt: true }, { k: 'olaj', a: '1 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Egy nagy lábasban az olajon kisütöd a kockázott szalonnát, majd a kockázott sertéshúst is körbepirítod benne.',
      'Hozzáadod az apróra vágott hagymát és fokhagymát, és 5 percig párolod.',
      'Beleteszed a karikázott kolbászt, a babot a levével együtt, a babérlevelet és a köményt, és annyi vizet öntesz alá, hogy épp ellepje.',
      'Fedő alatt, kis lángon 40–50 percig főzöd, időnként megkevered. A végén egy merőkanálnyi babot összetörsz és visszakeversz, ettől lesz sűrű és krémes.',
      'Közben megfőzöd a rizst. Sóval ízesíted a raguját (a kolbász és a szalonna miatt csak a végén!).',
      'Rizzsel és narancsszeletekkel tálalod. A narancs frissessége ellensúlyozza a laktató babot.'
    ]
  },
  {
    id: 'ceviche', name: 'Ceviche (lime-os pácolt hal)', cuisine: 'delamerikai', meal: ['vacsora'], time: 30, servings: 2,
    desc: 'Perui hideg előétel: friss halkockák, amiket a lime savja „megfőz”, lilahagymával, chilivel, korianderrel.',
    ing: [{ k: 'hal', a: '30 dkg nagyon friss, fehér húsú (pl. tengeri sügér)' }, { k: 'citrom', a: '4–5 lime' }, { k: 'hagyma', a: '½ lilahagyma' }, { k: 'chilipaprika', a: '1 db' }, { k: 'zoldfuszer', a: 'koriander' }, { k: 'kukorica', a: 'főtt kukorica mellé', opt: true }, { k: 'avokado', a: '1 db', opt: true }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Csak nagyon friss, nyers fogyasztásra alkalmas halat használj (a halas pultnál kérdezz rá, vagy előtte fagyaszd le legalább 24 órára).',
      'A halat 1,5 cm-es kockákra vágod, a lilahagymát nagyon vékony félkarikákra, és a hagymát 5 percre hideg vízbe teszed, hogy elveszítse az élét.',
      'A halat megsózod, ráfacsarod a lime levét (lepje el), hozzáadod a felaprított chilit, és összekevered.',
      'Hűtőben 10–15 percig pácolod. Akkor jó, ha a hal kívül fehér és átlátszatlan, belül még kicsit üveges.',
      'Hozzákevered a lecsöpögtetett hagymát és a koriandert. Azonnal tálalod, kukoricával vagy avokádóval.'
    ]
  },
  {
    id: 'empanada', name: 'Húsos empanada', cuisine: 'delamerikai', meal: ['ebed', 'vacsora'], time: 90, servings: 4,
    desc: 'Argentin töltött táska: omlós tészta fűszeres darált hússal, tojással és olívabogyóval.',
    ing: [{ k: 'liszt', a: '50 dkg' }, { k: 'vaj', a: '12 dkg' }, { k: 'tojas', a: '3 db' }, { k: 'daralthus', a: '40 dkg (marha)' }, { k: 'hagyma', a: '2 fej' }, { k: 'paprika', a: '1 db', opt: true }, { k: 'olivabogyo', a: '10 db', opt: true }, { k: 'orolt_paprika', a: '1 tk' }, { k: 'fuszerek', a: 'őrölt kömény 1 tk' }, { k: 'olaj', a: '2 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Tészta: a lisztet 1 tk sóval elkevered, hozzámorzsolod a hideg vajat, majd 1 tojással és kb. 1,5 dl langyos vízzel sima tésztát gyúrsz. Fóliába csomagolva 30 percig hűtőben pihenteted.',
      'Töltelék: az olajon 6–8 percig párolod a hagymát és a paprikát, majd hozzáadod a húst, és morzsásra pirítod. Pirospaprikával, köménnyel és sóval ízesíted, majd teljesen kihűtöd. Meleg töltelékkel a tészta szétszakad.',
      'Közben 1 tojást keményre főzöl, és felkockázod. A hideg töltelékhez kevered a tojást és a felszeletelt olívabogyót.',
      'A sütőt 200 °C-ra melegíted. A tésztát 3 mm vékonyra nyújtod, és 12–14 cm-es köröket szaggatsz.',
      'Mindegyik kör közepére 1,5–2 evőkanál tölteléket teszel, a széleit vízzel megkened, félbehajtod, és a szélét villával vagy csavarva lezárod.',
      'A maradék tojással megkened a tetejüket, és 20–25 percig sütöd, amíg aranybarnák.'
    ]
  },

  // ---------- Mexikói ----------
  {
    id: 'tacos', name: 'Darált húsos taco', cuisine: 'mexikoi', meal: ['vacsora', 'ebed'], time: 25, servings: 3,
    desc: 'Fűszeres darált hús puha tortillában friss salátával, paradicsommal, sajttal és tejföllel.',
    ing: [{ k: 'tortilla', a: '8 kis db' }, { k: 'daralthus', a: '40 dkg' }, { k: 'hagyma', a: '1 fej' }, { k: 'paradicsom', a: '2 db' }, { k: 'salata', a: 'pár levél' }, { k: 'sajt', a: '10 dkg', opt: true }, { k: 'tejfol', a: '1 dl', opt: true }, { k: 'avokado', a: '1 db', opt: true }, { k: 'chilipaprika', a: '1 db', opt: true }, { k: 'citrom', a: '1 lime', opt: true }, { k: 'fuszerek', a: 'őrölt kömény, oregánó' }, { k: 'orolt_paprika', a: '1 tk' }, { k: 'olaj', a: '1 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Az olajon 4 percig párolod a hagyma felét, majd hozzáadod a darált húst, és morzsásra pirítod (6–8 perc).',
      'Megszórod köménnyel, pirospaprikával, oregánóval és sóval, öntesz alá 3 ek vizet, és 2 percig főzöd, hogy szaftos legyen.',
      'Közben előkészíted a feltéteket: a paradicsomot és a maradék hagymát apróra vágod (ha van lime, lével és sóval összekevered, így lesz egy gyors salsa), a salátát csíkokra vágod, a sajtot lereszeled.',
      'A tortillákat száraz serpenyőben oldalanként 20–30 másodpercig melegíted, és konyharuhába csavarva melegen tartod.',
      'Mindenki maga állítja össze: tortilla, hús, salsa, saláta, sajt, tejföl, chili.'
    ]
  },
  {
    id: 'quesadilla', name: 'Csirkés quesadilla', cuisine: 'mexikoi', meal: ['vacsora', 'ebed'], time: 20, servings: 2,
    desc: 'Serpenyőben ropogósra sütött tortilla olvadt sajttal, csirkével, paprikával és kukoricával.',
    ing: [{ k: 'tortilla', a: '4 nagy db' }, { k: 'sajt', a: '15 dkg' }, { k: 'csirkemell', a: '20 dkg', opt: true }, { k: 'paprika', a: '1 db', opt: true }, { k: 'kukorica', a: '4 ek', opt: true }, { k: 'bab', a: '4 ek', opt: true }, { k: 'tejfol', a: 'mártogatáshoz', opt: true }, { k: 'fuszerek', a: 'őrölt kömény' }, { k: 'olaj', a: '1 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A csirkét vékony csíkokra vágod, köménnyel és sóval fűszerezed, és az olajon 5 perc alatt átsütöd. A paprikát vékony csíkokra vágod, és 2 percig vele pirítod.',
      'Kiszeded a tölteléket, és a serpenyőt papírtörlővel kitörlöd.',
      'Egy tortilla felére reszelt sajtot szórsz, rá jön a csirke, paprika, kukorica, bab, majd még egy kevés sajt. A tortillát félbehajtod.',
      'Száraz serpenyőben, közepes lángon oldalanként 2–3 percig sütöd, amíg a tortilla aranybarna és ropogós, a sajt pedig megolvad. Egy lapáttal kicsit lenyomhatod.',
      'Háromszögekre vágod, és tejföllel vagy salsával tálalod.'
    ]
  },
  {
    id: 'guacamole', name: 'Guacamole tortillachipsszel', cuisine: 'mexikoi', meal: ['vacsora'], time: 15, servings: 3,
    desc: 'Krémes avokádókrém lime-mal, hagymával, paradicsommal és korianderrel. Mártogatósnak vagy tacóra.',
    ing: [{ k: 'avokado', a: '3 érett db' }, { k: 'citrom', a: '1 lime' }, { k: 'hagyma', a: '¼ lilahagyma' }, { k: 'paradicsom', a: '1 db' }, { k: 'chilipaprika', a: '½ db', opt: true }, { k: 'zoldfuszer', a: 'koriander', opt: true }, { k: 'tortilla', a: '4 db (chipsnek sütve)', opt: true }, { k: 'olaj', a: '1 ek (a chipshez)', opt: true }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Ha chipset is készítesz: a tortillákat cikkekre vágod, vékonyan megkened olajjal, megsózod, és 200 °C-on 8–10 perc alatt ropogósra sütöd.',
      'Az avokádókat félbevágod, kiveszed a magjukat, a húsukat kikanalazod, és villával durvára töröd. Nem baj, ha marad benne kisebb darab.',
      'Azonnal ráfacsarod a lime levét, így nem barnul meg, és megsózod.',
      'Belekevered a nagyon apróra vágott hagymát, a kimagozott, kockázott paradicsomot, a chilit és a koriandert.',
      'Kóstold meg, és ha kell, adj hozzá még sót vagy lime-ot. Frissen tálalod. Ha állnia kell, a magot tedd bele, és fóliával fedd le közvetlenül a felszínén.'
    ]
  },
  {
    id: 'burrito_bowl', name: 'Burrito tál', cuisine: 'mexikoi', meal: ['ebed', 'vacsora'], time: 35, servings: 3,
    desc: 'Minden, ami egy burritóban van, csak tálban: lime-os rizs, bab, fűszeres csirke, kukorica, salsa.',
    ing: [{ k: 'rizs', a: '20 dkg' }, { k: 'csirkemell', a: '40 dkg' }, { k: 'bab', a: '1 konzerv (fekete vagy vörös)' }, { k: 'kukorica', a: '1 kis konzerv' }, { k: 'paradicsom', a: '2 db' }, { k: 'hagyma', a: '½ lilahagyma' }, { k: 'citrom', a: '1 lime' }, { k: 'avokado', a: '1 db', opt: true }, { k: 'tejfol', a: '1 dl', opt: true }, { k: 'sajt', a: '5 dkg', opt: true }, { k: 'zoldfuszer', a: 'koriander', opt: true }, { k: 'fuszerek', a: 'őrölt kömény, oregánó' }, { k: 'orolt_paprika', a: '1 tk' }, { k: 'olaj', a: '2 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Megfőzöd a rizst, majd belefacsarod a lime felét, és ha van, apróra vágott koriandert keversz bele.',
      'A csirkét bedörzsölöd köménnyel, pirospaprikával, oregánóval, sóval és 1 ek olajjal, majd serpenyőben oldalanként 5–6 percig sütöd. Pihentetés után csíkokra vágod.',
      'A babot leöblíted, és egy kevés sóval, köménnyel 3–4 perc alatt átmelegíted. A kukoricát lecsöpögteted (ha van időd, száraz serpenyőben kicsit megpirítod).',
      'Salsa: a kockázott paradicsomot és a nagyon apróra vágott lilahagymát összekevered a maradék lime levével és sóval.',
      'Tálanként rizst teszel az aljára, és mellé, csoportokba rendezve: csirke, bab, kukorica, salsa, avokádószeletek, egy kanál tejföl és reszelt sajt.'
    ]
  },
  {
    id: 'huevos_rancheros', name: 'Huevos rancheros', cuisine: 'mexikoi', meal: ['reggeli', 'ebed'], time: 25, servings: 2,
    desc: 'Mexikói tanyasi reggeli: tükörtojás pirított tortillán, babbal és csípős paradicsomszósszal.',
    ing: [{ k: 'tojas', a: '4 db' }, { k: 'tortilla', a: '4 kis db' }, { k: 'paradicsomszosz', a: '3 dl' }, { k: 'bab', a: '1 kis konzerv' }, { k: 'hagyma', a: '½ fej' }, { k: 'chilipaprika', a: '1 db' }, { k: 'fokhagyma', a: '1 gerezd' }, { k: 'avokado', a: '1 db', opt: true }, { k: 'feta', a: '5 dkg (morzsolt sajtnak)', opt: true }, { k: 'zoldfuszer', a: 'koriander', opt: true }, { k: 'fuszerek', a: 'őrölt kömény' }, { k: 'olaj', a: '3 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Ranchero szósz: 1 ek olajon 3 percig párolod a hagymát, a chilit és a fokhagymát, ráöntöd a paradicsomot, sózod, és 8–10 percig sűrűre főzöd.',
      'A babot a levével, egy kevés köménnyel átmelegíted, és villával durván összetöröd.',
      'A tortillákat kevés olajon oldalanként fél percig sütöd, hogy kicsit ropogósak legyenek, majd tányérra teszed.',
      'A maradék olajon tükörtojásokat sütsz, úgy, hogy a sárgájuk folyós maradjon.',
      'A tortillákra babot kensz, rá jön a tojás, majd bőven a ranchero szósz. Avokádóval, morzsolt sajttal és korianderrel tálalod.'
    ]
  },

  // =====================================================================
  // V3.2: második kör, konyhánként +5 recept
  // =====================================================================

  // ---------- Thai ----------
  {
    id: 'massaman', name: 'Massaman curry burgonyával', cuisine: 'thai', meal: ['ebed', 'vacsora'], time: 60, servings: 4,
    desc: 'A legenyhébb thai curry: fahéjas-köményes, kókusztejes szaft, puhára főtt hús, krumpli és pörkölt mogyoró.',
    ing: [{ k: 'csirkecomb', a: '60 dkg filé (vagy marha)' }, { k: 'marha', a: 'csirke helyett 50 dkg', opt: true }, { k: 'krumpli', a: '50 dkg' }, { k: 'kokusztej', a: '4 dl' }, { k: 'hagyma', a: '1 fej' }, { k: 'magvak', a: 'földimogyoró 4 ek' }, { k: 'gyomber', a: '2 cm' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'fuszerek', a: 'curry, fahéj, őrölt kömény' }, { k: 'szojaszosz', a: '2 ek' }, { k: 'cukor', a: '1 ek (barna)' }, { k: 'citrom', a: '½ lime' }, { k: 'rizs', a: 'mellé 25 dkg' }, { k: 'olaj', a: '2 ek' }],
    steps: [
      'A húst nagy kockákra, a krumplit 3 cm-es darabokra, a hagymát cikkekre vágod.',
      'Az olajon 1 percig pirítod a reszelt gyömbért, a fokhagymát és 2 tk curryt egy csipet fahéjjal és köménnyel. Ha van bolti massaman paszta, 3 evőkanál kiváltja.',
      'Ráöntöd a kókusztej harmadát, és 2–3 percig főzöd, amíg illatos lesz, majd hozzáadod a húst, és körbeforgatod.',
      'Felöntöd a többi kókusztejjel és 2 dl vízzel, hozzáadod a krumplit és a hagymát, és fedő alatt, kis lángon 35–40 percig főzöd (marhával 1 óra), amíg a hús puha és a krumpli villával szétnyomható.',
      'Szójaszósszal, cukorral és lime-lével ízesíted: legyen sós, édes és savanykás egyszerre. Belekevered a mogyoró felét.',
      'Rizzsel tálalod, a tetejére szórod a maradék mogyorót.'
    ]
  },
  {
    id: 'larb', name: 'Larb (csípős darált húsos saláta)', cuisine: 'thai', meal: ['vacsora', 'ebed'], time: 20, servings: 2,
    desc: 'Északkelet-thai langyos saláta: lime-os, mentás-korianderes darált hús salátalevélben.',
    ing: [{ k: 'daralthus', a: '40 dkg (csirke vagy sertés)' }, { k: 'citrom', a: '2 lime' }, { k: 'hagyma', a: '½ lilahagyma' }, { k: 'chilipaprika', a: '1–2 db' }, { k: 'zoldfuszer', a: 'menta és koriander, 1-1 marék' }, { k: 'szojaszosz', a: '2 ek' }, { k: 'rizs', a: '2 ek (pirítva, darálva)' }, { k: 'salata', a: 'fejes saláta levelei' }, { k: 'cukor', a: '1 tk' }, { k: 'uborka', a: 'mellé', opt: true }],
    steps: [
      'Egy száraz serpenyőben a 2 ek nyers rizst kevergetve aranybarnára pirítod (4–5 perc), majd mozsárban vagy darálóban durva porrá töröd. Ez adja a jellegzetes ropogós, pirított ízt.',
      'A darált húst 3 ek vízzel, olaj nélkül, közepes lángon morzsásra főzöd-pirítod (5–6 perc), amíg átfő.',
      'Lehúzod a tűzről, és amíg langyos, belekevered a lime levét, a szójaszószt, a cukrot és az apróra vágott chilit.',
      'Hozzáadod a vékonyra szelt lilahagymát, a durvára vágott mentát és koriandert, és a pirított rizsport.',
      'Kóstold meg: savanyú, sós és csípős legyen. Salátalevelekbe kanalazva, uborkával tálalod.'
    ]
  },
  {
    id: 'khao_pad', name: 'Khao pad (thai sült rizs garnélával)', cuisine: 'thai', meal: ['ebed', 'vacsora'], time: 20, servings: 2,
    desc: 'A thai sült rizs: paradicsommal, tojással, garnélával vagy csirkével, lime-mal és friss uborkával.',
    ing: [{ k: 'rizs', a: '3 bögre főtt (előző napi)' }, { k: 'garnela', a: '20 dkg' }, { k: 'csirkemell', a: 'garnéla helyett 20 dkg', opt: true }, { k: 'tojas', a: '2 db' }, { k: 'hagyma', a: '1 fej' }, { k: 'paradicsom', a: '1 db' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'szojaszosz', a: '3 ek' }, { k: 'cukor', a: '1 tk' }, { k: 'citrom', a: '1 lime' }, { k: 'uborka', a: 'mellé', opt: true }, { k: 'olaj', a: '3 ek' }],
    steps: [
      'A hagymát cikkekre, a paradicsomot nyolcadokra vágod, a fokhagymát összezúzod.',
      'Wokban vagy nagy serpenyőben, erős lángon az olajon fél percig pirítod a fokhagymát, majd hozzáadod a garnélát (vagy csirkecsíkokat), és 2–3 percig sütöd.',
      'Mindent a serpenyő szélére tolsz, a közepére ráütöd a tojásokat, és amikor félig megszilárdult, összekavarod.',
      'Hozzáadod a hideg rizst és a hagymát, a csomókat szétnyomkodod, és 3 percig pirítod.',
      'Rálocsolod a szójaszószt és a cukrot, beleteszed a paradicsomot, és még 1 percig forgatod.',
      'Lime-cikkekkel és uborkaszeletekkel tálalod. A lime-ot evés előtt facsard rá.'
    ]
  },
  {
    id: 'tom_yum', name: 'Tom yum garnélaleves', cuisine: 'thai', meal: ['ebed', 'vacsora'], time: 25, servings: 4,
    desc: 'Csípős-savanyú, illatos thai leves garnélával, gombával és paradicsommal. Könnyű, de nagyon ízes.',
    ing: [{ k: 'garnela', a: '30 dkg' }, { k: 'gomba', a: '20 dkg' }, { k: 'paradicsom', a: '2 db' }, { k: 'gyomber', a: '4 cm' }, { k: 'chilipaprika', a: '2 db' }, { k: 'citrom', a: '2 lime' }, { k: 'hagyma', a: '½ fej' }, { k: 'szojaszosz', a: '3 ek' }, { k: 'leveskocka', a: '1 liter alaplé', opt: true }, { k: 'kokusztej', a: '1 dl (krémesebb változathoz)', opt: true }, { k: 'zoldfuszer', a: 'koriander' }, { k: 'cukor', a: '1 tk' }],
    steps: [
      'Az alaplét (vagy 1 liter vizet egy leveskockával) felforralod a vékonyra szelt gyömbérrel és a kettévágott chilivel, és 5 percig főzöd, hogy átvegye az ízüket.',
      'Hozzáadod a cikkekre vágott hagymát, a negyedelt gombát és a paradicsomot, és 5 percig főzöd.',
      'Beleteszed a garnélát, és csak 2 percig főzöd, amíg rózsaszín lesz. Tovább ne, mert megkeményedik.',
      'Lehúzod a tűzről, és szójaszósszal, cukorral és a lime levével ízesíted. Kóstold meg: határozottan savanyú és csípős legyen. Ha krémesebben szereted, most keverd bele a kókusztejet.',
      'Korianderrel tálalod. A gyömbért és a chilit nem kell megenni.'
    ]
  },
  {
    id: 'sate_csirke', name: 'Csirke saté mogyorószósszal', cuisine: 'thai', meal: ['vacsora', 'ebed'], time: 40, servings: 3,
    desc: 'Currys-kókuszos pácban sült csirkenyárs krémes, édes-sós mogyorószósszal és rizzsel.',
    ing: [{ k: 'csirkemell', a: '50 dkg' }, { k: 'kokusztej', a: '3 dl' }, { k: 'magvak', a: 'földimogyoró 10 dkg (vagy mogyoróvaj 4 ek)' }, { k: 'szojaszosz', a: '3 ek' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'citrom', a: '1 lime' }, { k: 'fuszerek', a: 'curry 2 tk' }, { k: 'cukor', a: '2 ek' }, { k: 'chilipaprika', a: 'csipet', opt: true }, { k: 'uborka', a: 'mellé', opt: true }, { k: 'rizs', a: '20 dkg' }, { k: 'olaj', a: '1 ek' }],
    steps: [
      'A csirkét hosszú, vékony csíkokra vágod. A pác: 1 dl kókusztej, 1 ek szójaszósz, 1 tk curry, 1 ek cukor, zúzott fokhagyma. Legalább 20 percig (vagy egy éjszakán át) pácolod.',
      'Ha fa nyársat használsz, 20 percre vízbe áztatod, hogy ne égjen meg. A húscsíkokat hullámosan felfűzöd.',
      'Mogyorószósz: a mogyorót finomra őrlöd (vagy mogyoróvajat használsz), egy kis lábasban összekevered a maradék kókusztejjel, 2 ek szójaszósszal, 1 tk curryvel, 1 ek cukorral és a chilivel, és kevergetve 3–4 percig főzöd, amíg sűrű és fényes. Lime-lével ízesíted.',
      'Grillserpenyőben vagy serpenyőben kevés olajon a nyársakat oldalanként 3–4 percig sütöd, amíg szépen megpirulnak és átsülnek.',
      'Rizzsel, uborkaszeletekkel és a mogyorószósszal tálalod.'
    ]
  },

  // ---------- Kínai ----------
  {
    id: 'mapo_tofu', name: 'Mapo tofu', cuisine: 'kinai', meal: ['ebed', 'vacsora'], time: 25, servings: 3,
    desc: 'Szecsuáni klasszikus: selymes tofu csípős, darált húsos, fokhagymás-gyömbéres szószban, rizzsel.',
    ing: [{ k: 'tofu', a: '40 dkg (selyem- vagy natúr tofu)' }, { k: 'daralthus', a: '20 dkg' }, { k: 'chilipaprika', a: '2 db (vagy chilipehely)' }, { k: 'szojaszosz', a: '3 ek' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'gyomber', a: '3 cm' }, { k: 'hagyma', a: 'újhagyma 2 szál' }, { k: 'liszt', a: '1 tk (keményítő helyett)' }, { k: 'fuszerek', a: 'szecsuáni bors vagy fekete bors' }, { k: 'cukor', a: '1 tk' }, { k: 'rizs', a: '25 dkg' }, { k: 'olaj', a: '3 ek' }],
    steps: [
      'Megfőzöd a rizst. A tofut 2 cm-es kockákra vágod, és sós, forró vízben 2 percig áztatod. Ettől kicsit szilárdabb lesz, és nem esik szét.',
      'Az olajon erős lángon morzsásra és kicsit ropogósra pirítod a darált húst (5 perc).',
      'Hozzáadod az apróra vágott chilit, fokhagymát és gyömbért, és 1 percig pirítod, amíg az olaj pirosas lesz.',
      'Felöntöd 2 dl vízzel, hozzáadod a szójaszószt és a cukrot, és felforralod. Óvatosan belecsúsztatod a lecsöpögtetett tofut, és kevergetés helyett a serpenyő rázogatásával forgatod, 3–4 percig főzöd.',
      'A lisztet 2 ek hideg vízzel elkevered, hozzáöntöd, és 1 perc alatt besűríted.',
      'Megszórod borssal és felkarikázott újhagymával, és rizzsel tálalod.'
    ]
  },
  {
    id: 'paradicsomos_tojas', name: 'Paradicsomos tojás (fan qie chao dan)', cuisine: 'kinai', meal: ['ebed', 'vacsora', 'reggeli'], time: 15, servings: 2,
    desc: 'Kína egyik leggyakoribb házi étele: puha tojás édes-savanykás paradicsomszaftban, rizzsel.',
    ing: [{ k: 'tojas', a: '4 db' }, { k: 'paradicsom', a: '3 db (érett)' }, { k: 'hagyma', a: 'újhagyma 2 szál', opt: true }, { k: 'cukor', a: '1–2 tk' }, { k: 'szojaszosz', a: '1 ek', opt: true }, { k: 'rizs', a: '20 dkg' }, { k: 'olaj', a: '3 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Megfőzöd a rizst. A paradicsomot cikkekre vágod, a tojásokat egy csipet sóval felvered.',
      'Egy serpenyőben 2 ek olajat erősen felforrósítasz, beleöntöd a tojást, és pár másodperc után nagy mozdulatokkal összetolod. Amikor még kicsit folyós, kiszeded egy tányérra.',
      'A maradék olajon 3–4 percig sütöd a paradicsomot, amíg megpuhul és levet enged. Ha kell, adj hozzá 2–3 ek vizet.',
      'Cukorral, sóval (és ha szereted, szójaszósszal) ízesíted: legyen édeskés-savanykás.',
      'Visszateszed a tojást, és csak összeforgatod, hogy darabos maradjon. Újhagymával megszórva, rizzsel tálalod.'
    ]
  },
  {
    id: 'mezes_csirke', name: 'Mézes-szezámos csirke', cuisine: 'kinai', meal: ['ebed', 'vacsora'], time: 30, servings: 3,
    desc: 'Ropogósra sütött csirkefalatok ragacsos mézes-fokhagymás szójaszószban, szezámmaggal.',
    ing: [{ k: 'csirkemell', a: '50 dkg' }, { k: 'mez', a: '4 ek méz' }, { k: 'szojaszosz', a: '4 ek' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'gyomber', a: '2 cm', opt: true }, { k: 'tojas', a: '1 db' }, { k: 'liszt', a: '6 ek (vagy keményítő)' }, { k: 'magvak', a: 'szezámmag 1 ek', opt: true }, { k: 'ecet', a: '1 ek' }, { k: 'rizs', a: '25 dkg' }, { k: 'brokkoli', a: 'mellé', opt: true }, { k: 'olaj', a: 'sütéshez' }],
    steps: [
      'Megfőzöd a rizst. A csirkét 2–3 cm-es kockákra vágod, beleforgatod a felvert tojásba, majd a lisztbe.',
      'Egy serpenyőben ujjnyi olajat felforrósítasz, és a csirkét adagokban oldalanként 2–3 perc alatt aranybarnára és ropogósra sütöd. Papírtörlőre szeded.',
      'A szószhoz összekevered a mézet, a szójaszószt, az ecetet, 3 ek vizet, a zúzott fokhagymát és a reszelt gyömbért.',
      'Egy tiszta serpenyőben a szószt felforralod, és 2–3 percig főzöd, amíg sűrű, ragacsos lesz.',
      'Beleforgatod a csirkét, megszórod szezámmaggal, és azonnal tálalod rizzsel (és párolt brokkolival).'
    ]
  },
  {
    id: 'parolt_hal_gyomber', name: 'Gyömbéres-újhagymás párolt hal', cuisine: 'kinai', meal: ['vacsora', 'ebed'], time: 25, servings: 2,
    desc: 'Kantoni módon gőzölt halfilé, a tetejére forró olajjal leöntött gyömbér és újhagyma. Könnyű és illatos.',
    ing: [{ k: 'hal', a: '2 szelet fehér húsú halfilé (40 dkg)' }, { k: 'gyomber', a: '4 cm' }, { k: 'hagyma', a: 'újhagyma 3 szál' }, { k: 'szojaszosz', a: '3 ek' }, { k: 'cukor', a: '1 tk' }, { k: 'olaj', a: '3 ek' }, { k: 'rizs', a: '20 dkg' }, { k: 'zoldfuszer', a: 'koriander', opt: true }, { k: 'so', a: 'csipet' }],
    steps: [
      'Megfőzöd a rizst. A gyömbért és az újhagymát nagyon vékony, hajszálvékony csíkokra vágod.',
      'A halat enyhén megsózod, egy hőálló tányérra teszed, és a tetejére szórod a gyömbér felét.',
      'Egy nagy lábasban kevés vizet forralsz, ráteszel egy szűrőt vagy rácsot, arra a tányért, lefeded, és 8–10 percig gőzölöd, amíg a hal könnyen szétválik. (Mikróban fóliával letakarva 4–5 perc is jó.)',
      'A tányéron összegyűlt levet leöntöd, a halra szórod a maradék gyömbért és az újhagymát.',
      'A szójaszószt a cukorral és 2 ek vízzel összemelegíted, és a hal köré öntöd.',
      'Az olajat egy kis lábasban füstölésig hevíted, és óvatosan a hagymás-gyömbéres tetejére öntöd: sercegni fog, és ettől lesz illatos. Rizzsel tálalod.'
    ]
  },
  {
    id: 'kinai_uborkasalata', name: 'Fokhagymás kínai uborkasaláta', cuisine: 'kinai', meal: ['vacsora', 'ebed'], time: 15, servings: 3,
    desc: 'Megtört, roppanós uborka fokhagymás-ecetes-szójás öntetben, egy kis csípősséggel. Gyors köret vagy előétel.',
    ing: [{ k: 'uborka', a: '2 db kígyóuborka' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'ecet', a: '2 ek' }, { k: 'szojaszosz', a: '2 ek' }, { k: 'cukor', a: '1 tk' }, { k: 'chilipaprika', a: 'csipet chilipehely', opt: true }, { k: 'magvak', a: 'szezámmag', opt: true }, { k: 'olaj', a: '1 ek' }, { k: 'so', a: '½ tk' }],
    steps: [
      'Az uborkát egy deszkán egy nagy kés lapjával vagy sodrófával megütögeted, amíg megreped, majd falatnyi darabokra vágod. A repedésekbe jobban beszívódik az öntet.',
      'Megsózod, és 10 percig állni hagyod, majd a kiengedett levet leöntöd.',
      'Az öntethez összekevered az apróra vágott fokhagymát, az ecetet, a szójaszószt, a cukrot, a chilit és az olajat.',
      'Az uborkát összeforgatod az öntettel, és megszórod szezámmaggal. Hidegen, akár azonnal tálalhatod.'
    ]
  },

  // ---------- Mediterrán ----------
  {
    id: 'tzatziki', name: 'Tzatziki pitával', cuisine: 'mediterran', meal: ['vacsora'], time: 15, servings: 4,
    desc: 'Hűsítő görög joghurtos-uborkás-fokhagymás mártogatós. Grillhús mellé, kenyérre vagy zöldséghez.',
    ing: [{ k: 'joghurt', a: '4 dl (görög)' }, { k: 'uborka', a: '1 db' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'citrom', a: '½ db', opt: true }, { k: 'zoldfuszer', a: 'kapor vagy menta' }, { k: 'olaj', a: 'olívaolaj 2 ek' }, { k: 'kenyer', a: 'pita vagy pirítós', opt: true }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Az uborkát héjastul lereszeled, megsózod, és 10 percig állni hagyod.',
      'A reszelt uborkát egy tiszta konyharuhában vagy a kezeddel alaposan kinyomkodod. Ez a legfontosabb lépés: különben vizes lesz a tzatziki.',
      'A joghurtot összekevered az uborkával, a nagyon apróra vágott vagy zúzott fokhagymával, az olívaolajjal és a felaprított kaporral.',
      'Sóval és egy kevés citromlével ízesíted, és ha teheted, 30 percre hűtőbe teszed, hogy összeérjenek az ízek.',
      'Egy csepp olívaolajjal meglocsolva, pitával vagy pirítóssal tálalod.'
    ]
  },
  {
    id: 'souvlaki', name: 'Sertés souvlaki pitában', cuisine: 'mediterran', meal: ['vacsora', 'ebed'], time: 40, servings: 3,
    desc: 'Citromos-oregánós pácban sült sertésnyárs pitában, paradicsommal, hagymával és tzatzikivel.',
    ing: [{ k: 'sertes', a: '50 dkg (tarja vagy karaj)' }, { k: 'citrom', a: '1 db' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'fuszerek', a: 'oregánó 2 tk' }, { k: 'tortilla', a: '3 pita vagy tortilla' }, { k: 'paradicsom', a: '2 db' }, { k: 'hagyma', a: '1 lilahagyma' }, { k: 'joghurt', a: '2 dl (tzatzikihez)' }, { k: 'uborka', a: '½ db (tzatzikihez)', opt: true }, { k: 'krumpli', a: 'hasábburgonya mellé', opt: true }, { k: 'olaj', a: 'olívaolaj 4 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A húst 3 cm-es kockákra vágod. A pác: olívaolaj, a citrom leve, zúzott fokhagyma, oregánó, só, bors. Legalább 30 percig pácolod (vagy reggeltől estig a hűtőben).',
      'Közben gyors tzatzikit készítesz: a reszelt, kinyomkodott uborkát a joghurttal, egy kevés fokhagymával és sóval kevered.',
      'A húst nyársakra fűzöd, és grillserpenyőben vagy forró serpenyőben, forgatva 8–10 percig sütöd, amíg minden oldala megpirul és átsül.',
      'A pitákat száraz serpenyőben vagy a sütőben átmelegíted.',
      'A pitára tzatzikit kensz, rá jön a hús, paradicsomszeletek és vékony lilahagyma. Ha görög módra szeretnéd, pár szál hasábburgonya is mehet bele. Feltekerve tálalod.'
    ]
  },
  {
    id: 'falafel', name: 'Falafel', cuisine: 'mediterran', meal: ['vacsora', 'ebed'], time: 40, servings: 4,
    desc: 'Ropogós, fűszeres csicseriborsó-golyók, belül zöldek és puhák. Pitában salátával és joghurtos szósszal.',
    ing: [{ k: 'csicseri', a: '2 konzerv (jól lecsöpögtetve)' }, { k: 'hagyma', a: '1 kis fej' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'zoldfuszer', a: 'petrezselyem és koriander, 1-1 csokor' }, { k: 'liszt', a: '3–4 ek' }, { k: 'fuszerek', a: 'őrölt kömény 2 tk, koriandermag' }, { k: 'joghurt', a: 'szószhoz 2 dl', opt: true }, { k: 'tortilla', a: 'pita vagy tortilla', opt: true }, { k: 'paradicsom', a: 'mellé', opt: true }, { k: 'olaj', a: 'sütéshez' }, { k: 'so', a: '1 tk' }],
    steps: [
      'A csicseriborsót leszűröd, és papírtörlőn alaposan szárazra itatod. A nedves massza szétesik sütéskor.',
      'Aprítógépben pulzálva összedarálod a csicserit, a hagymát, a fokhagymát, a zöldfűszereket, a köményt és a sót. Ne legyen pépes, inkább durva morzsás, ami összenyomva összeáll.',
      'Belekevered a lisztet, és 20 percre hűtőbe teszed, hogy összeálljon.',
      'Vizes kézzel diónyi golyókat formázol, és kicsit ellapítod őket.',
      'Bő, forró olajban (180 °C, egy kenyérdarab azonnal sistereg) adagokban 3–4 perc alatt mélybarnára sütöd. Papírtörlőre szeded. Sütőben is mehet: kiolajozva 200 °C-on 20–25 perc, félidőben megfordítva.',
      'Pitában salátával, paradicsommal és sós-fokhagymás joghurttal tálalod.'
    ]
  },
  {
    id: 'padlizsankrem', name: 'Sült padlizsánkrém (baba ganoush)', cuisine: 'mediterran', meal: ['vacsora'], time: 50, servings: 4,
    desc: 'Füstös ízű krém egészben sült padlizsánból citrommal, fokhagymával és olívaolajjal.',
    ing: [{ k: 'padlizsan', a: '2 db' }, { k: 'citrom', a: '1 db' }, { k: 'fokhagyma', a: '1 gerezd' }, { k: 'olaj', a: 'olívaolaj 3 ek' }, { k: 'joghurt', a: '2 ek', opt: true }, { k: 'magvak', a: 'tahini 2 ek vagy pirított szezám', opt: true }, { k: 'zoldfuszer', a: 'petrezselyem', opt: true }, { k: 'kenyer', a: 'mellé' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A padlizsánokat villával néhány helyen megszurkálod. A legfüstösebb íz gázláng fölött forgatva (10–15 perc) lesz, amíg a héja teljesen megfeketedik és a belseje összeesik. Sütőben 220 °C-on 40 perc alatt is megsül.',
      'Egy tálba teszed, letakarod, és 10 percig hagyod gőzölődni, így könnyebben elválik a héja.',
      'Hosszában felvágod, és kanállal kikaparod a puha belsejét. A héját eldobod. A húsát egy szűrőben 5 percig csöpögteted.',
      'Villával vagy késsel pépesre töröd, és összekevered a zúzott fokhagymával, a citrom levével, az olívaolajjal, a tahinival vagy joghurttal és sóval.',
      'Tálba simítod, olívaolajjal meglocsolod, petrezselyemmel megszórod, és kenyérrel tálalod.'
    ]
  },
  {
    id: 'csicseri_ragu', name: 'Spenótos-paradicsomos csicseriborsó-ragu', cuisine: 'mediterran', meal: ['ebed', 'vacsora'], time: 30, servings: 3,
    desc: 'Laktató húsmentes egytálétel: csicseriborsó fűszeres paradicsomban spenóttal és fetával.',
    ing: [{ k: 'csicseri', a: '2 konzerv' }, { k: 'paradicsomszosz', a: '4 dl' }, { k: 'spenot', a: '20 dkg' }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'fuszerek', a: 'őrölt kömény, oregánó' }, { k: 'orolt_paprika', a: '1 tk' }, { k: 'feta', a: '10 dkg', opt: true }, { k: 'citrom', a: '½ db', opt: true }, { k: 'kenyer', a: 'mellé', opt: true }, { k: 'olaj', a: 'olívaolaj 3 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Az olívaolajon 5 percig párolod az apróra vágott hagymát, majd hozzáadod a fokhagymát, a köményt és a pirospaprikát, és fél percig pirítod.',
      'Ráöntöd a paradicsomot, hozzáadod a leöblített csicserit és 1 dl vizet, megsózod, és 15 percig főzöd. Néhány csicserit nyomj szét a kanállal, ettől sűrűbb lesz.',
      'Belekevered a spenótot, és addig főzöd, amíg összeesik (2–3 perc).',
      'Egy kis citromlével ízesíted, és tálaláskor rámorzsolod a fetát. Kenyérrel vagy rizzsel tálalod.'
    ]
  },

  // ---------- Olasz ----------
  {
    id: 'pizza_margherita', name: 'Házi pizza margherita', cuisine: 'olasz', meal: ['vacsora', 'ebed'], time: 120, servings: 3,
    desc: 'Élesztős pizzatészta paradicsomszósszal, mozzarellával és bazsalikommal, a legforróbb sütőben sütve.',
    ing: [{ k: 'liszt', a: '50 dkg' }, { k: 'eleszto', a: '7 g szárított (vagy 15 g friss)' }, { k: 'paradicsomszosz', a: '3 dl passata' }, { k: 'sajt', a: 'mozzarella 25 dkg' }, { k: 'zoldfuszer', a: 'friss bazsalikom' }, { k: 'olaj', a: 'olívaolaj 3 ek' }, { k: 'fuszerek', a: 'oregánó' }, { k: 'cukor', a: '1 tk' }, { k: 'so', a: '2 tk' }],
    steps: [
      'Tészta: 3 dl langyos vízben elkevered az élesztőt és a cukrot, 5 percig állni hagyod, amíg habos. A lisztet a sóval összekevered, hozzáöntöd az élesztős vizet és 1 ek olívaolajat, és 8–10 percig sima, rugalmas tésztává dagasztod.',
      'Letakarva, meleg helyen 1 órát keleszted, amíg a duplájára nő.',
      'Szósz: a passatát egy csipet sóval, oregánóval és 1 ek olívaolajjal összekevered. Nem kell megfőzni.',
      'A sütőt a legmagasabb fokozatra (250 °C vagy több) melegíted, a tepsit is benne hagyod, hogy forró legyen.',
      'A tésztát 3 részre osztod, és lisztezett felületen kézzel vékony korongokra nyújtod. Sütőpapírra teszed, vékonyan megkened szósszal, és rátépkeded a lecsöpögtetett mozzarellát.',
      'A papírral együtt a forró tepsire csúsztatod, és 8–10 percig sütöd, amíg a széle megbarnul és a sajt bugyog. Friss bazsalikommal és egy csepp olívaolajjal tálalod.'
    ]
  },
  {
    id: 'pesto_teszta', name: 'Pesto alla genovese tésztával', cuisine: 'olasz', meal: ['ebed', 'vacsora'], time: 20, servings: 3,
    desc: 'Friss bazsalikomos pesto fenyőmaggal (vagy dióval), parmezánnal és olívaolajjal, tésztára forgatva.',
    ing: [{ k: 'teszta', a: '35 dkg (trofie, linguine vagy penne)' }, { k: 'zoldfuszer', a: '2 nagy csokor bazsalikom' }, { k: 'magvak', a: 'fenyőmag vagy dió 4 ek' }, { k: 'sajt', a: 'parmezán 6 dkg' }, { k: 'fokhagyma', a: '1 gerezd' }, { k: 'olaj', a: 'olívaolaj 1 dl' }, { k: 'krumpli', a: '1 db (liguriai módon)', opt: true }, { k: 'zoldbab', a: 'egy marék', opt: true }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A magvakat száraz serpenyőben, kevergetve 2–3 perc alatt halványan megpirítod, majd hagyod kihűlni.',
      'A bazsalikomleveleket a fokhagymával, a magvakkal és egy csipet sóval aprítógépben vagy mozsárban pépesíted, közben apránként hozzáöntöd az olívaolajat. Végül belekevered a reszelt parmezánt.',
      'Liguriai módon a tésztával egy edényben megfőzöd a kis kockákra vágott krumplit és a zöldbabot is.',
      'A tésztát al dente kifőzöd, és leszűrés előtt egy bögre főzővizet félreteszel.',
      'A pestót NEM melegíted: egy tálban 2–3 ek főzővízzel kicsit hígítod, és beleforgatod a forró tésztát. Ha túl sűrű, még egy kevés főzővizet adsz hozzá.',
      'Extra parmezánnal tálalod. A maradék pesto olajjal lefedve pár napig eláll a hűtőben.'
    ]
  },
  {
    id: 'gnocchi', name: 'Házi gnocchi paradicsomszósszal', cuisine: 'olasz', meal: ['ebed', 'vacsora'], time: 70, servings: 4,
    desc: 'Puha krumpligaluskák egyszerű paradicsomos-bazsalikomos szószban, parmezánnal.',
    ing: [{ k: 'krumpli', a: '1 kg (lisztes)' }, { k: 'liszt', a: '25–30 dkg' }, { k: 'tojas', a: '1 db' }, { k: 'paradicsomszosz', a: '5 dl' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'sajt', a: 'parmezán vagy mozzarella' }, { k: 'zoldfuszer', a: 'bazsalikom', opt: true }, { k: 'olaj', a: 'olívaolaj 3 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A krumplit héjában puhára főzöd (25–30 perc), majd még melegen meghámozod, és krumplinyomón átnyomod. Hagyod langyosra hűlni, hogy a gőz távozzon.',
      'Hozzáadod a tojást, egy csipet sót és a liszt nagyobb részét, és épp csak annyira gyúrod össze, hogy puha, enyhén ragadós tészta legyen. Ha túl sokat gyúrod vagy túl sok lisztet teszel bele, rágós lesz.',
      'A tésztát hüvelykujjnyi rudakká sodrod, és 2 cm-es darabokra vágod. Ha szeretnéd, villa hátán végiggörgeted őket, így bordázottak lesznek, és jobban megtartják a szószt.',
      'Szósz: az olívaolajon fél percig pirítod a fokhagymát, ráöntöd a paradicsomot, sózod, és 10 percig főzöd.',
      'A gnocchit bő, sós, lobogó vízbe szórod adagonként. Amikor feljönnek a víz tetejére, még 30 másodperc, és szűrőkanállal kiszeded.',
      'Beleforgatod a szószba, és bazsalikommal és reszelt sajttal tálalod.'
    ]
  },
  {
    id: 'panzanella', name: 'Panzanella (toszkán kenyérsaláta)', cuisine: 'olasz', meal: ['ebed', 'vacsora'], time: 20, servings: 3,
    desc: 'Nyári saláta szikkadt kenyérből, érett paradicsomból, uborkából, lilahagymából és bazsalikomból.',
    ing: [{ k: 'kenyer', a: '4 vastag szelet (szikkadt)' }, { k: 'paradicsom', a: '5 db, nagyon érett' }, { k: 'uborka', a: '1 db' }, { k: 'hagyma', a: '½ lilahagyma' }, { k: 'zoldfuszer', a: 'bazsalikom' }, { k: 'ecet', a: '2 ek (vörösbor- vagy balzsamecet)' }, { k: 'olaj', a: 'olívaolaj 5 ek' }, { k: 'olivabogyo', a: 'egy marék', opt: true }, { k: 'sajt', a: 'mozzarella', opt: true }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A kenyeret nagy kockákra tépkeded, 2 ek olívaolajjal összeforgatod, és sütőben (200 °C, 8–10 perc) vagy serpenyőben kissé megpirítod.',
      'A paradicsomot nagyobb darabokra vágod, megsózod, és egy tálban 10 percig állni hagyod, hogy levet engedjen.',
      'A paradicsomléhez kevered az ecetet és a maradék olívaolajat, ez lesz az öntet.',
      'Hozzáadod a kenyeret, a félkarikára vágott uborkát, a vékonyra szelt lilahagymát és a bazsalikomot, és összeforgatod.',
      '15–20 percig állni hagyod, hogy a kenyér beszívja a paradicsomlevet, de még ne ázzon szét. Olívabogyóval és mozzarellával gazdagíthatod.'
    ]
  },
  {
    id: 'cacciatore', name: 'Pollo alla cacciatora (vadász csirke)', cuisine: 'olasz', meal: ['ebed', 'vacsora'], time: 60, servings: 4,
    desc: 'Paradicsomos-paprikás, gombás, olívabogyós szaftban párolt csirkecomb. Rusztikus olasz egytálétel.',
    ing: [{ k: 'csirkecomb', a: '4 db' }, { k: 'paradicsomszosz', a: '4 dl' }, { k: 'paprika', a: '1 db' }, { k: 'hagyma', a: '1 fej' }, { k: 'gomba', a: '20 dkg' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'olivabogyo', a: 'egy marék', opt: true }, { k: 'fuszerek', a: 'rozmaring, oregánó, babérlevél' }, { k: 'liszt', a: '2 ek' }, { k: 'kenyer', a: 'mellé (vagy polenta, tészta)', opt: true }, { k: 'olaj', a: 'olívaolaj 3 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A csirkecombokat megsózod, és vékonyan lisztbe forgatod.',
      'Egy nagy, fedős serpenyőben az olívaolajon a combokat bőrös felükkel lefelé 5–6 perc alatt aranybarnára sütöd, megfordítod, még 3 percig sütöd, majd kiszeded.',
      'Ugyanabban a zsiradékban 5 percig párolod a hagymát, a paprikacsíkokat és a gombát, majd hozzáadod a fokhagymát és a fűszereket.',
      'Ráöntöd a paradicsomot és 1 dl vizet, sózod, és visszateszed a combokat, bőrrel felfelé.',
      'Fedő alatt, kis lángon 35–40 percig párolod, amíg a hús a csontról könnyen elválik. Az utolsó 5 percben beleteszed az olívabogyót.',
      'Kenyérrel, polentával vagy tésztával tálalod, hogy a szaft se vesszen kárba.'
    ]
  },

  // ---------- Spanyol ----------
  {
    id: 'chorizos_csicseri', name: 'Chorizós csicseriborsó-ragu', cuisine: 'spanyol', meal: ['ebed', 'vacsora'], time: 30, servings: 3,
    desc: 'Füstös spanyol kolbászos csicseri paprikával és spenóttal. Egyszerű, laktató, egy lábasban kész.',
    ing: [{ k: 'kolbasz', a: 'chorizo vagy csípős kolbász 15 dkg' }, { k: 'csicseri', a: '2 konzerv' }, { k: 'paprika', a: '1 db' }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'paradicsomszosz', a: '2 dl' }, { k: 'spenot', a: '10 dkg', opt: true }, { k: 'orolt_paprika', a: '1 tk (füstölt, ha van)' }, { k: 'kenyer', a: 'mellé', opt: true }, { k: 'olaj', a: 'olívaolaj 2 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A kolbászt karikákra vágod, és az olívaolajon 3 percig sütöd, amíg kiengedi a piros zsírját.',
      'Hozzáadod az apróra vágott hagymát és a kockázott paprikát, és 5 percig párolod.',
      'Belekevered a fokhagymát és a pirospaprikát, fél perc után ráöntöd a paradicsomot, a leöblített csicserit és 1 dl vizet.',
      '15 percig főzöd, amíg kicsit besűrűsödik. A végén belekevered a spenótot, és összeesésig főzöd.',
      'Sóval ízesíted (a kolbász miatt óvatosan), és kenyérrel tálalod.'
    ]
  },
  {
    id: 'pollo_ajillo', name: 'Pollo al ajillo (fokhagymás csirke)', cuisine: 'spanyol', meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    desc: 'Aranybarnára sült csirkedarabok egész fokhagymagerezdekkel, olívaolajban és egy kevés borecetes szaftban.',
    ing: [{ k: 'csirkecomb', a: '1 kg (darabolva)' }, { k: 'fokhagyma', a: '1 egész fej' }, { k: 'olaj', a: 'olívaolaj 5 ek' }, { k: 'ecet', a: '1 ek (sherry- vagy borecet)' }, { k: 'leveskocka', a: '1,5 dl alaplé', opt: true }, { k: 'fuszerek', a: 'babérlevél, kakukkfű' }, { k: 'zoldfuszer', a: 'petrezselyem' }, { k: 'krumpli', a: 'sült krumpli mellé', opt: true }, { k: 'kenyer', a: 'mellé', opt: true }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A csirkedarabokat szárazra itatod, és bőven megsózod.',
      'Egy széles serpenyőben az olívaolajon a csirkét közepes lángon, időnként megfordítva 15–20 perc alatt minden oldalán aranybarnára sütöd.',
      'Hozzáadod a meghámozott, enyhén megnyomott egész fokhagymagerezdeket és a babérlevelet, és 5 percig sütöd, amíg a fokhagyma aranyszínű és puha.',
      'Felöntöd az ecettel és az alaplével (vagy vízzel), fedő alatt még 10 percig párolod, amíg a hús átsül és a szaft kicsit besűrűsödik.',
      'Petrezselyemmel megszórva, krumplival vagy kenyérrel tálalod. A puha fokhagymát kenyérre lehet kenni.'
    ]
  },
  {
    id: 'albondigas', name: 'Albóndigas (húsgombóc paradicsomszószban)', cuisine: 'spanyol', meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Fűszeres spanyol húsgolyók sűrű, paprikás paradicsomszószban. Tapasnak és főételnek is.',
    ing: [{ k: 'daralthus', a: '50 dkg' }, { k: 'tojas', a: '1 db' }, { k: 'zsemlemorzsa', a: '4 ek' }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'paradicsomszosz', a: '5 dl' }, { k: 'orolt_paprika', a: '1 tk (füstölt, ha van)' }, { k: 'zoldfuszer', a: 'petrezselyem' }, { k: 'liszt', a: 'a forgatáshoz' }, { k: 'rizs', a: 'vagy kenyér mellé', opt: true }, { k: 'olaj', a: 'olívaolaj 4 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A darált húst összegyúrod a tojással, a morzsával, a hagyma felével (nagyon apróra vágva), 1 gerezd zúzott fokhagymával, a petrezselyem felével, sóval és borssal.',
      'Vizes kézzel diónyi golyókat formázol, és vékonyan lisztbe forgatod őket.',
      'Az olívaolajon a golyókat adagokban 5–6 perc alatt körbepirítod (belül még nem kell átsülniük), és kiszeded.',
      'Ugyanabban az olajban 5 percig párolod a maradék hagymát és fokhagymát, megszórod pirospaprikával, és ráöntöd a paradicsomot és 1 dl vizet.',
      'Belecsúsztatod a húsgolyókat, és fedő alatt, kis lángon 20 percig főzöd, amíg átfőnek és a szósz besűrűsödik.',
      'Petrezselyemmel megszórva, kenyérrel vagy rizzsel tálalod.'
    ]
  },
  {
    id: 'pan_con_tomate', name: 'Pan con tomate (paradicsomos pirítós)', cuisine: 'spanyol', meal: ['reggeli', 'vacsora'], time: 10, servings: 2,
    desc: 'Katalán reggeli: ropogós pirítós fokhagymával bedörzsölve, érett paradicsommal és olívaolajjal, sonkával.',
    ing: [{ k: 'kenyer', a: '4 nagy szelet (bagett vagy cipó)' }, { k: 'paradicsom', a: '2 db, nagyon érett' }, { k: 'fokhagyma', a: '1 gerezd' }, { k: 'olaj', a: 'olívaolaj 3 ek' }, { k: 'sonka', a: 'serrano vagy más sonka', opt: true }, { k: 'sajt', a: 'manchego vagy más kemény sajt', opt: true }, { k: 'so', a: 'pehelysó' }],
    steps: [
      'A kenyérszeleteket kenyérpirítóban, grillserpenyőben vagy a sütőben ropogósra pirítod.',
      'A még meleg kenyér felületét bedörzsölöd egy kettévágott fokhagymagerezddel. A ropogós felület reszelőként működik.',
      'A paradicsomot félbevágod, és a vágott felével egy reszelő nagy lyukú oldalán lereszeled. A héja a kezedben marad.',
      'A paradicsompépet bőven a kenyerekre kened, meglocsolod olívaolajjal, és megszórod sóval.',
      'Magában, vagy egy szelet sonkával és sajttal tálalod.'
    ]
  },
  {
    id: 'crema_catalana', name: 'Crema catalana', cuisine: 'spanyol', meal: ['desszert'], time: 30, servings: 4,
    desc: 'Citromos-fahéjas vaníliakrém ropogós, megégetett cukorréteggel. A crème brûlée spanyol rokona.',
    ing: [{ k: 'tej', a: '5 dl' }, { k: 'tojas', a: '4 sárgája' }, { k: 'cukor', a: '10 dkg + 4 ek a tetejére' }, { k: 'citrom', a: '1 db (a héja)' }, { k: 'liszt', a: '2 ek (vagy keményítő)' }, { k: 'fuszerek', a: 'fahéjrúd vagy őrölt fahéj' }],
    steps: [
      'A tejet a citrom lehámozott héjával és a fahéjjal felforralod, lehúzod a tűzről, és 10 percig állni hagyod, hogy átvegye az illatukat. Utána a héjat és a fahéjat kiveszed.',
      'Egy tálban a tojássárgákat a 10 dkg cukorral és a liszttel simára kevered.',
      'Állandó keverés mellett, vékony sugárban hozzáöntöd a meleg tejet, majd az egészet visszaöntöd a lábasba.',
      'Kis lángon, folyamatosan kevergetve főzöd, amíg besűrűsödik (5–6 perc), de nem forralod fel erősen, különben kicsapódik.',
      'Lapos tálkákba öntöd, kihűtöd, majd legalább 2 órára hűtőbe teszed.',
      'Tálalás előtt a tetejét egyenletesen megszórod cukorral, és konyhai gázlánggal (vagy a sütő grillje alatt 2–3 percig) karamellizálod. A cukorréteg kihűlve üvegszerűen ropog.'
    ]
  },

  // ---------- Dél-amerikai ----------
  {
    id: 'arroz_con_pollo', name: 'Arroz con pollo (csirkés rizs)', cuisine: 'delamerikai', meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Latin-amerikai egytálétel: paprikás-paradicsomos rizs csirkével, borsóval és kukoricával.',
    ing: [{ k: 'csirkecomb', a: '60 dkg filé' }, { k: 'rizs', a: '30 dkg' }, { k: 'paprika', a: '1 db' }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'paradicsomszosz', a: '2 dl' }, { k: 'borso', a: '10 dkg' }, { k: 'kukorica', a: '1 kis konzerv', opt: true }, { k: 'leveskocka', a: '6 dl alaplé' }, { k: 'fuszerek', a: 'őrölt kömény, oregánó, kurkuma' }, { k: 'zoldfuszer', a: 'koriander vagy petrezselyem', opt: true }, { k: 'citrom', a: '1 lime tálaláshoz', opt: true }, { k: 'olaj', a: '3 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A csirkét nagyobb falatokra vágod, sóval, köménnyel és oregánóval fűszerezed, és egy széles, fedős lábasban az olajon körbepirítod (6–8 perc). Kiszeded.',
      'Ugyanott 5 percig párolod a hagymát és a kockázott paprikát, majd hozzáadod a fokhagymát.',
      'Beleszórod a rizst és egy csipet kurkumát, és 1–2 percig átforgatod, amíg a rizs üveges lesz.',
      'Felöntöd a paradicsommal és a forró alaplével, visszateszed a csirkét, megsózod, és egyszer elkevered.',
      'Fedő alatt, kis lángon 18 percig főzöd, amíg a rizs felszívja a levet. Az utolsó 5 percben a tetejére szórod a borsót és a kukoricát, és visszateszed a fedőt.',
      'Villával fellazítod, és zöldfűszerrel, lime-cikkekkel tálalod.'
    ]
  },
  {
    id: 'choripan', name: 'Choripán (argentin kolbászos szendvics)', cuisine: 'delamerikai', meal: ['vacsora', 'ebed'], time: 25, servings: 2,
    desc: 'Grillezett kolbász ropogós kenyérben, bőven meglocsolva friss chimichurrival. Argentin utcai klasszikus.',
    ing: [{ k: 'kolbasz', a: '2 szál (friss grillkolbász vagy chorizo)' }, { k: 'kenyer', a: '2 bagett vagy zsemle' }, { k: 'zoldfuszer', a: 'egy csokor petrezselyem' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'ecet', a: '1 ek' }, { k: 'olaj', a: 'olívaolaj 5 ek' }, { k: 'chilipaprika', a: 'csipet chilipehely' }, { k: 'fuszerek', a: 'oregánó' }, { k: 'paradicsom', a: '1 db', opt: true }, { k: 'hagyma', a: '½ lilahagyma', opt: true }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Chimichurri: a petrezselymet és a fokhagymát nagyon apróra vágod, összekevered az ecettel, olívaolajjal, oregánóval, chilivel és sóval. Pár percig állni hagyod.',
      'A kolbászokat hosszában félbevágod (de nem teljesen ketté), és szétnyitod, mint egy pillangót.',
      'Grillserpenyőben vagy serpenyőben közepes lángon oldalanként 4–5 percig sütöd, amíg szépen megpirul és átsül.',
      'Közben a kenyereket felvágod, és a vágott felükkel a serpenyőben vagy a grillen megpirítod.',
      'A kenyérbe teszed a kolbászt, bőven rákanalazod a chimichurrit, és ha szeretnéd, paradicsom- és hagymaszeleteket is teszel bele.'
    ]
  },
  {
    id: 'huancaina', name: 'Papa a la huancaína', cuisine: 'delamerikai', meal: ['vacsora', 'ebed'], time: 30, servings: 4,
    desc: 'Perui hideg krumplitál krémes, enyhén csípős sárga sajtszósszal, főtt tojással és olívabogyóval.',
    ing: [{ k: 'krumpli', a: '1 kg (lehetőleg sárga húsú)' }, { k: 'feta', a: '15 dkg (vagy más friss sajt)' }, { k: 'tej', a: '1,5 dl' }, { k: 'chilipaprika', a: '1–2 db sárga vagy enyhe chili' }, { k: 'kenyer', a: '1 szelet vagy 3 db sós keksz' }, { k: 'tojas', a: '3 db' }, { k: 'olivabogyo', a: 'fekete olívabogyó', opt: true }, { k: 'salata', a: 'pár levél tálaláshoz', opt: true }, { k: 'fuszerek', a: 'kurkuma csipet (a színhez)' }, { k: 'olaj', a: '3 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A krumplit héjában sós vízben puhára főzöd, a tojásokat 10 perc alatt keményre főzöd. Mindkettőt kihűtöd és meghámozod.',
      'A chiliből kiszeded a magot (ettől enyhébb), és egy kevés olajon 2 percig megpárolod.',
      'Turmixgépben simára turmixolod a sajtot, a chilit, a tejet, a kenyeret, az olajat és egy csipet kurkumát. Sűrű, de folyós, sárga szószt kapsz. Ha kell, tejjel hígítod, sóval ízesíted.',
      'A krumplit vastag karikákra vágod, és salátaleveleken egy tálra rendezed.',
      'Bőven leöntöd a szósszal, és negyedelt tojással és olívabogyóval díszíted. Hidegen vagy szobahőmérsékleten tálalod.'
    ]
  },
  {
    id: 'pastel_choclo', name: 'Pastel de choclo (chilei kukoricás rakott hús)', cuisine: 'delamerikai', meal: ['ebed'], time: 75, servings: 6,
    desc: 'Fűszeres darált húsos ragu kukoricakrém alatt, aranybarnára sütve. Chile nyári kedvence.',
    ing: [{ k: 'daralthus', a: '50 dkg (marha)' }, { k: 'kukorica', a: '3 konzerv (vagy 70 dkg fagyasztott)' }, { k: 'hagyma', a: '2 fej' }, { k: 'tej', a: '2 dl' }, { k: 'vaj', a: '3 dkg' }, { k: 'tojas', a: '2 db' }, { k: 'olivabogyo', a: '10 db', opt: true }, { k: 'csirkemell', a: 'főtt csirke csíkok', opt: true }, { k: 'orolt_paprika', a: '1 tk' }, { k: 'fuszerek', a: 'őrölt kömény, oregánó' }, { k: 'cukor', a: '1 ek a tetejére' }, { k: 'olaj', a: '2 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'Ragu: az olajon 8 percig párolod az apróra vágott hagymát, majd hozzáadod a darált húst, és morzsásra pirítod. Pirospaprikával, köménnyel, oregánóval és sóval fűszerezed, és 10 percig főzöd.',
      'A tojásokat keményre főzöd, és cikkekre vágod.',
      'Kukoricakrém: a lecsöpögtetett kukoricát a tejjel botmixerrel durvára pürésíted, majd a vajon, folyamatos keverés mellett 8–10 percig sűrűre főzöd. Megsózod.',
      'A sütőt 200 °C-ra melegíted. Egy tűzálló tál aljára teríted a ragut, ráteszed a tojásokat, az olívabogyót (és a csirkét).',
      'A tetejére simítod a kukoricakrémet, és vékonyan megszórod cukorral, ettől lesz karamellás, pirult a teteje.',
      '30–35 percig sütöd, amíg a teteje aranybarna. 10 percig pihenteted, mielőtt szeleteled.'
    ]
  },
  {
    id: 'pabellon', name: 'Pabellón criollo (venezuelai tál)', cuisine: 'delamerikai', meal: ['ebed'], time: 60, servings: 4,
    desc: 'Venezuela nemzeti étele: tépett marhahús paradicsomos szaftban, feketebab, rizs és sült banán egy tányéron.',
    ing: [{ k: 'marha', a: '60 dkg (lapocka vagy szegy)' }, { k: 'bab', a: '1 konzerv feketebab' }, { k: 'rizs', a: '25 dkg' }, { k: 'banan', a: '2 db (lehetőleg nem túl érett)', opt: true }, { k: 'paradicsom', a: '2 db' }, { k: 'paprika', a: '1 db' }, { k: 'hagyma', a: '2 fej' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'fuszerek', a: 'őrölt kömény, babérlevél' }, { k: 'cukor', a: '1 tk' }, { k: 'olaj', a: '4 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A húst egy fél hagymával, babérlevéllel és sóval annyi vízben, hogy ellepje, 1–1,5 órán át (kuktában 35 perc) puhára főzöd. Kihűtöd, és két villával vékony szálakra tépkeded. A főzőlé egy részét megtartod.',
      'Egy serpenyőben 2 ek olajon 5 percig párolod a maradék hagymát, a paprikát és a fokhagymát, hozzáadod a kockázott paradicsomot és a köményt, és 5 percig főzöd.',
      'Belekevered a tépett húst és egy kevés főzőlevet, és 10 percig főzöd, amíg szaftos, de nem leves.',
      'Közben megfőzöd a rizst, a babot pedig a levével, egy kevés köménnyel, sóval és csipet cukorral 10 percig főzöd.',
      'A banánt ferdén szeletekre vágod, és a maradék olajon oldalanként 2 perc alatt karamellásra sütöd.',
      'Egy tányéron egymás mellé teszed a rizst, a babot, a húst és a sült banánt.'
    ]
  },

  // ---------- Mexikói ----------
  {
    id: 'enchiladas', name: 'Csirkés enchiladas', cuisine: 'mexikoi', meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Csirkével töltött tortillák csípős paradicsomszószban, olvadt sajttal sütőben sütve.',
    ing: [{ k: 'tortilla', a: '8 db' }, { k: 'csirkemell', a: '50 dkg' }, { k: 'paradicsomszosz', a: '5 dl' }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'chilipaprika', a: '1–2 db' }, { k: 'sajt', a: '20 dkg' }, { k: 'bab', a: '1 kis konzerv', opt: true }, { k: 'tejfol', a: 'tálaláshoz', opt: true }, { k: 'zoldfuszer', a: 'koriander', opt: true }, { k: 'fuszerek', a: 'őrölt kömény, oregánó' }, { k: 'orolt_paprika', a: '1 tk' }, { k: 'olaj', a: '2 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A csirkét sós vízben 15–20 percig főzöd, majd két villával szálakra tépkeded.',
      'Szósz: az olajon 4 percig párolod a hagymát, a fokhagymát és a chilit, megszórod köménnyel, pirospaprikával és oregánóval, ráöntöd a paradicsomot, sózod, és 10 percig főzöd.',
      'A tépett csirkét összekevered a szósz harmadával, a babbal és a sajt harmadával.',
      'A sütőt 190 °C-ra melegíted. Egy tepsi aljára vékony réteg szószt kensz.',
      'A tortillákat a töltelékkel szorosan feltekered, és egymás mellé, illesztéssel lefelé a tepsibe fekteted.',
      'Leöntöd a maradék szósszal, megszórod a maradék sajttal, és 20 percig sütöd, amíg a sajt bugyog. Tejföllel és korianderrel tálalod.'
    ]
  },
  {
    id: 'fajitas', name: 'Csirkés fajitas', cuisine: 'mexikoi', meal: ['vacsora', 'ebed'], time: 30, servings: 3,
    desc: 'Sercegő serpenyőben sült fűszeres csirkecsíkok színes paprikával és hagymával, tortillába tekerve.',
    ing: [{ k: 'csirkemell', a: '50 dkg' }, { k: 'paprika', a: '2–3 db (színes)' }, { k: 'hagyma', a: '1 fej (lila)' }, { k: 'tortilla', a: '6 db' }, { k: 'citrom', a: '1 lime' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'fuszerek', a: 'őrölt kömény, oregánó, chili' }, { k: 'orolt_paprika', a: '1 tk (füstölt, ha van)' }, { k: 'tejfol', a: '1 dl', opt: true }, { k: 'avokado', a: '1 db (vagy guacamole)', opt: true }, { k: 'sajt', a: 'reszelve', opt: true }, { k: 'olaj', a: '3 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A csirkét vékony csíkokra vágod, és összeforgatod a lime levének felével, a zúzott fokhagymával, a fűszerekkel, sóval és 1 ek olajjal. 15 percig pácolod.',
      'A paprikát és a hagymát vékony csíkokra vágod.',
      'Egy nagy serpenyőt (öntöttvas a legjobb) nagyon forróra hevítesz, 1 ek olajon a csirkét két adagban 4–5 perc alatt megpirítod, és kiszeded.',
      'Ugyanott a maradék olajon erős lángon 4–5 percig sütöd a paprikát és a hagymát, hogy kicsit megpiruljanak, de roppanósak maradjanak.',
      'Visszateszed a csirkét, ráfacsarod a maradék lime-ot, és még 1 percig forgatod.',
      'A tortillákat átmelegíted, és a serpenyőből, sercegve tálalod tejföllel, avokádóval és sajttal. Mindenki maga tekeri fel.'
    ]
  },
  {
    id: 'elote_salata', name: 'Esquites (mexikói kukoricasaláta)', cuisine: 'mexikoi', meal: ['vacsora', 'ebed'], time: 15, servings: 3,
    desc: 'Pirított kukorica krémes, lime-os, chilis öntettel és morzsolt sajttal. A mexikói utcai csemegekukorica tálban.',
    ing: [{ k: 'kukorica', a: '2 konzerv (vagy 4 cső)' }, { k: 'mustar', a: 'majonéz 2 ek' }, { k: 'tejfol', a: '2 ek' }, { k: 'feta', a: '8 dkg (morzsolt sajtnak)' }, { k: 'citrom', a: '1 lime' }, { k: 'chilipaprika', a: '½ db vagy chilipor' }, { k: 'hagyma', a: '¼ lilahagyma', opt: true }, { k: 'zoldfuszer', a: 'koriander', opt: true }, { k: 'orolt_paprika', a: 'szóráshoz' }, { k: 'vaj', a: '1 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A kukoricát lecsöpögteted és papírtörlőn szárazra itatod (friss csőről késsel levágod a szemeket).',
      'Egy serpenyőben a vajat erősen felforrósítod, és a kukoricát 5–6 percig sütöd, közben ritkán kevered, hogy néhány szem megbarnuljon és pattogjon.',
      'Egy tálban összekevered a majonézt, a tejfölt, a lime levét, az apróra vágott chilit és egy csipet sót.',
      'A langyos kukoricát beleforgatod az öntetbe, hozzáadod az apróra vágott lilahagymát és a koriandert.',
      'Rámorzsolod a sajtot, és pirospaprikával vagy chiliporral megszórva tálalod.'
    ]
  },
  {
    id: 'tortilla_leves', name: 'Sopa de tortilla (tortillaleves)', cuisine: 'mexikoi', meal: ['ebed', 'vacsora'], time: 35, servings: 4,
    desc: 'Fűszeres paradicsomos csirkeleves ropogós tortillacsíkokkal, avokádóval, sajttal és lime-mal.',
    ing: [{ k: 'tortilla', a: '3 db' }, { k: 'paradicsomszosz', a: '4 dl' }, { k: 'csirkemell', a: '30 dkg' }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'chilipaprika', a: '1 db' }, { k: 'leveskocka', a: '1 liter alaplé' }, { k: 'avokado', a: '1 db', opt: true }, { k: 'sajt', a: 'reszelve', opt: true }, { k: 'tejfol', a: 'tálaláshoz', opt: true }, { k: 'citrom', a: '1 lime' }, { k: 'zoldfuszer', a: 'koriander', opt: true }, { k: 'fuszerek', a: 'őrölt kömény, oregánó' }, { k: 'olaj', a: '3 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A tortillákat vékony csíkokra vágod, és 2 ek olajon (vagy 200 °C-os sütőben) ropogósra sütöd. Megsózod és félreteszed.',
      'Egy lábasban a maradék olajon 5 percig párolod a hagymát, a fokhagymát és a chilit, megszórod köménnyel és oregánóval.',
      'Ráöntöd a paradicsomot és az alaplét, beleteszed az egész csirkemellet, és 15–20 percig főzöd, amíg átfő.',
      'A csirkét kiveszed, villával szálakra tépkeded, és visszateszed. Ha simább levest szeretnél, előtte botmixerrel összeturmixolhatod a levet.',
      'Sóval és lime-lével ízesíted.',
      'Tálaláskor a tányérba merített leves tetejére teszed a ropogós tortillacsíkokat, az avokádókockákat, a sajtot, egy kanál tejfölt és a koriandert.'
    ]
  },
  {
    id: 'arroz_rojo', name: 'Arroz rojo (mexikói paradicsomos rizs)', cuisine: 'mexikoi', meal: ['ebed', 'vacsora'], time: 35, servings: 4,
    desc: 'Pirított rizs paradicsomos alaplében főzve, répával és borsóval. Minden mexikói étel mellé passzol.',
    ing: [{ k: 'rizs', a: '30 dkg' }, { k: 'paradicsomszosz', a: '2 dl' }, { k: 'hagyma', a: '½ fej' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'repa', a: '1 db' }, { k: 'borso', a: '10 dkg' }, { k: 'leveskocka', a: '5 dl alaplé' }, { k: 'chilipaprika', a: '½ db', opt: true }, { k: 'zoldfuszer', a: 'koriander', opt: true }, { k: 'citrom', a: '1 lime', opt: true }, { k: 'olaj', a: '3 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A rizst alaposan átmosod, amíg a víz tiszta nem lesz, és hagyod lecsöpögni.',
      'Az olajon közepes lángon, folyamatosan kevergetve 5–6 percig pirítod a rizst, amíg halvány aranyszínű és illatos lesz. Ettől marad szemenként omlós.',
      'Hozzáadod az apróra vágott hagymát, fokhagymát és chilit, és 2 percig pirítod.',
      'Ráöntöd a paradicsomot és a forró alaplét, beleteszed a kockázott répát, megsózod, és felforralod.',
      'Lefeded, és a legkisebb lángon 15 percig főzöd. Ezután rászórod a borsót, visszateszed a fedőt, és lehúzva a tűzről még 10 percig pihenteted.',
      'Villával fellazítod, és korianderrel, lime-cikkekkel tálalod.'
    ]
  }
]);

App.HARD_RECIPES = (App.HARD_RECIPES || []).concat(['lasagne', 'paella', 'empanada', 'edes_savanyu']);
