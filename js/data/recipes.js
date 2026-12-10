// Receptek. Hozzávaló: { k: alapanyag-kulcs, a: mennyiség szövegesen, opt: true ha elhagyható }
// meal: reggeli | ebed | vacsora | desszert (több is lehet)
window.App = window.App || {};

App.RECIPES = [
  {
    id: 'rantotta', name: 'Rántotta', meal: ['reggeli', 'vacsora'], time: 10, servings: 2,
    ing: [{ k: 'tojas', a: '4 db' }, { k: 'vaj', a: '1 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'hagyma', a: '½ fej', opt: true }, { k: 'kenyer', a: 'tálaláshoz', opt: true }],
    steps: ['A hagymát (ha van) apróra vágva a vajon üvegesre pirítod.', 'A tojásokat felvered, megsózod, a serpenyőbe öntöd.', 'Közepes lángon folyamatosan kevergetve addig sütöd, amíg krémes marad.']
  },
  {
    id: 'omlett', name: 'Sajtos-sonkás omlett', meal: ['reggeli', 'vacsora'], time: 15, servings: 1,
    ing: [{ k: 'tojas', a: '3 db' }, { k: 'sajt', a: '5 dkg' }, { k: 'sonka', a: '5 dkg', opt: true }, { k: 'tej', a: '2 ek', opt: true }, { k: 'vaj', a: '1 tk' }, { k: 'so', a: 'csipet' }],
    steps: ['A tojást a tejjel és sóval habosra vered.', 'Vajon a serpenyőbe öntöd, lassú tűzön hagyod megszilárdulni.', 'Az egyik felére sajtot és sonkát szórsz, ráhajtod a másik felét.']
  },
  {
    id: 'bundas_kenyer', name: 'Bundás kenyér', meal: ['reggeli', 'vacsora'], time: 15, servings: 2,
    ing: [{ k: 'kenyer', a: '4 szelet' }, { k: 'tojas', a: '3 db' }, { k: 'tej', a: '1 dl', opt: true }, { k: 'olaj', a: 'sütéshez' }, { k: 'so', a: 'csipet' }],
    steps: ['A tojást a tejjel és sóval felvered.', 'A kenyérszeleteket megforgatod benne.', 'Forró olajban mindkét oldalát aranybarnára sütöd.']
  },
  {
    id: 'melegszendvics', name: 'Melegszendvics', meal: ['reggeli', 'vacsora'], time: 15, servings: 2,
    ing: [{ k: 'kenyer', a: '4 szelet' }, { k: 'sajt', a: '10 dkg' }, { k: 'sonka', a: '10 dkg', opt: true }, { k: 'vaj', a: 'kenéshez', opt: true }, { k: 'paradicsom', a: '1 db', opt: true }],
    steps: ['A kenyereket megkened vajjal.', 'Sonkát, paradicsomkarikát teszel rá, megszórod sajttal.', '200 °C-os sütőben 8–10 perc alatt megsütöd.']
  },
  {
    id: 'zabkasa', name: 'Gyümölcsös zabkása', meal: ['reggeli'], time: 10, servings: 1,
    ing: [{ k: 'zab', a: '5 dkg' }, { k: 'tej', a: '2,5 dl' }, { k: 'banan', a: '1 db', opt: true }, { k: 'bogyos', a: 'egy marék', opt: true }, { k: 'mez', a: '1 tk', opt: true }],
    steps: ['A zabpelyhet a tejjel felforralod, 3–4 percig kevergetve főzöd.', 'Tálba szeded, gyümölccsel és mézzel megszórod.']
  },
  {
    id: 'palacsinta', name: 'Palacsinta', meal: ['desszert', 'reggeli'], time: 30, servings: 4,
    ing: [{ k: 'liszt', a: '20 dkg' }, { k: 'tojas', a: '2 db' }, { k: 'tej', a: '3 dl' }, { k: 'olaj', a: '2 ek' }, { k: 'cukor', a: '1 ek' }, { k: 'mez', a: 'töltelékhez (lekvár)', opt: true }, { k: 'kakao', a: 'töltelékhez', opt: true }],
    steps: ['A lisztet, tojást, cukrot és a tej felét csomómentesre kevered, majd hozzáöntöd a maradék tejet és az olajat.', 'Ha lehet, 15 percet pihenteted.', 'Forró serpenyőben vékony palacsintákat sütsz.', 'Lekvárral vagy kakaóval töltöd.']
  },
  {
    id: 'tejbegriz', name: 'Tejbegríz', meal: ['desszert', 'reggeli'], time: 15, servings: 2,
    ing: [{ k: 'tej', a: '5 dl' }, { k: 'griz', a: '6 dkg' }, { k: 'cukor', a: '2 ek' }, { k: 'vaj', a: '1 dió nyi', opt: true }, { k: 'kakao', a: 'szóráshoz', opt: true }],
    steps: ['A tejet a cukorral felforralod.', 'Folyamatos keverés mellett beleszórod a grízt, 3–4 percig főzöd.', 'Vajat keversz bele, kakaóval megszórva tálalod.']
  },
  {
    id: 'turogomboc', name: 'Túrógombóc', meal: ['desszert', 'ebed'], time: 40, servings: 3,
    ing: [{ k: 'turo', a: '50 dkg' }, { k: 'tojas', a: '2 db' }, { k: 'griz', a: '8 dkg' }, { k: 'zsemlemorzsa', a: '10 dkg' }, { k: 'vaj', a: '3 dkg' }, { k: 'tejfol', a: 'tálaláshoz', opt: true }, { k: 'cukor', a: 'ízlés szerint' }],
    steps: ['A túrót a tojással, grízzel és egy csipet sóval összekevered, 30 percig hűtőben pihenteted.', 'A morzsát vajon aranybarnára pirítod.', 'Vizes kézzel gombócokat formázol, lobogó vízben 10–12 percig főzöd.', 'Morzsában megforgatod, tejföllel, porcukorral tálalod.']
  },
  {
    id: 'paprikas_krumpli', name: 'Paprikás krumpli', meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    ing: [{ k: 'krumpli', a: '1 kg' }, { k: 'hagyma', a: '1 fej' }, { k: 'kolbasz', a: '20 dkg', opt: true }, { k: 'paprika', a: '1 db', opt: true }, { k: 'paradicsom', a: '1 db', opt: true }, { k: 'orolt_paprika', a: '1 ek' }, { k: 'olaj', a: '2 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: ['A hagymát olajon megfonnyasztod, lehúzod a tűzről és megszórod pirospaprikával.', 'Hozzáadod a karikára vágott kolbászt és a felkockázott krumplit, paprikát, paradicsomot.', 'Annyi vizet öntesz alá, hogy épp ellepje, megsózod.', 'Fedő alatt kb. 25 percig főzöd, amíg a krumpli puha.']
  },
  {
    id: 'lecso', name: 'Lecsó', meal: ['ebed', 'vacsora'], time: 35, servings: 4,
    ing: [{ k: 'paprika', a: '1 kg' }, { k: 'paradicsom', a: '50 dkg' }, { k: 'hagyma', a: '2 fej' }, { k: 'kolbasz', a: '15 dkg', opt: true }, { k: 'tojas', a: '2 db', opt: true }, { k: 'orolt_paprika', a: '1 tk' }, { k: 'olaj', a: '3 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: ['A hagymát olajon üvegesre párolod, mehet rá a kolbász.', 'Hozzáadod a felcsíkozott paprikát, 10 percig párolod.', 'Beleteszed a feldarabolt paradicsomot, sózod, pirospaprikázod, 10–15 percig főzöd.', 'A végén tojást is keverhetsz bele.']
  },
  {
    id: 'tojasos_nokedli', name: 'Tojásos nokedli', meal: ['ebed', 'vacsora'], time: 30, servings: 3,
    ing: [{ k: 'liszt', a: '40 dkg' }, { k: 'tojas', a: '6 db' }, { k: 'olaj', a: '2 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'salata', a: 'mellé', opt: true }],
    steps: ['A lisztet 2 tojással, sóval és kb. 2,5 dl vízzel sűrű galuskatésztává kevered.', 'Lobogó sós vízbe szaggatod, feljövés után leszűröd.', 'A nokedlit olajon átforgatod, ráöntöd a maradék felvert tojást, és rántottaszerűen összesütöd.', 'Salátával tálalod.']
  },
  {
    id: 'csirkepaprikas', name: 'Csirkepaprikás nokedlivel', meal: ['ebed'], time: 60, servings: 4,
    ing: [{ k: 'csirkecomb', a: '1 kg' }, { k: 'hagyma', a: '2 fej' }, { k: 'tejfol', a: '2 dl' }, { k: 'paprika', a: '1 db', opt: true }, { k: 'paradicsom', a: '1 db', opt: true }, { k: 'orolt_paprika', a: '1 ek' }, { k: 'liszt', a: 'nokedlihez 30 dkg' }, { k: 'tojas', a: '2 db (nokedlihez)' }, { k: 'olaj', a: '2 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: ['A hagymát olajon megpárolod, lehúzod a tűzről, pirospaprikát szórsz rá.', 'Hozzáadod a csirkét, paprikát, paradicsomot, kevés vizet, sózod, fedő alatt 35–40 percig párolod.', 'Közben nokedlit főzöl.', 'A tejfölt kevés liszttel elkevered, a szaftba kevered, összeforralod.']
  },
  {
    id: 'rantott_csirke', name: 'Rántott csirkemell krumplipürével', meal: ['ebed', 'vacsora'], time: 45, servings: 4,
    ing: [{ k: 'csirkemell', a: '60 dkg' }, { k: 'tojas', a: '2 db' }, { k: 'liszt', a: '10 dkg' }, { k: 'zsemlemorzsa', a: '15 dkg' }, { k: 'krumpli', a: '1 kg' }, { k: 'tej', a: '1,5 dl' }, { k: 'vaj', a: '3 dkg' }, { k: 'olaj', a: 'sütéshez' }, { k: 'so', a: 'ízlés szerint' }],
    steps: ['A krumplit meghámozod, sós vízben puhára főzöd, majd tejjel és vajjal pürésíted.', 'A csirkemellet szeletekre vágod, kiklopfolod, sózod.', 'Lisztbe, felvert tojásba, majd morzsába forgatod.', 'Bő forró olajban mindkét oldalát aranybarnára sütöd.']
  },
  {
    id: 'sult_csirkecomb', name: 'Sült csirkecomb burgonyával', meal: ['ebed', 'vacsora'], time: 60, servings: 4,
    ing: [{ k: 'csirkecomb', a: '4 db' }, { k: 'krumpli', a: '1 kg' }, { k: 'hagyma', a: '1 fej', opt: true }, { k: 'fokhagyma', a: '3 gerezd', opt: true }, { k: 'orolt_paprika', a: '1 tk' }, { k: 'fuszerek', a: 'rozmaring, kakukkfű' }, { k: 'olaj', a: '3 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: ['A krumplit cikkekre vágod, a combokat befűszerezed.', 'Tepsibe teszed a krumplit, hagymát, fokhagymát, ráfekteted a combokat, meglocsolod olajjal.', '200 °C-on kb. 50 percig sütöd, amíg a bőr ropogós.']
  },
  {
    id: 'gulyasleves', name: 'Gulyásleves', meal: ['ebed'], time: 120, servings: 6,
    ing: [{ k: 'marha', a: '60 dkg' }, { k: 'krumpli', a: '60 dkg' }, { k: 'hagyma', a: '2 fej' }, { k: 'repa', a: '2 db' }, { k: 'petrezselyem', a: '1 db', opt: true }, { k: 'paprika', a: '1 db', opt: true }, { k: 'paradicsom', a: '1 db', opt: true }, { k: 'fokhagyma', a: '2 gerezd', opt: true }, { k: 'orolt_paprika', a: '1 ek' }, { k: 'fuszerek', a: 'kömény, babérlevél' }, { k: 'olaj', a: '2 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: ['A hagymát olajon megpárolod, rádobod a kockázott húst, fehéredésig pirítod.', 'Pirospaprikát, köményt, fokhagymát adsz hozzá, felöntöd kevés vízzel, 1 órát párolod.', 'Hozzáadod a zöldségeket és a krumplit, felöntöd 2 liter vízzel.', 'Addig főzöd, amíg minden megpuhul.']
  },
  {
    id: 'husleves', name: 'Húsleves', meal: ['ebed'], time: 150, servings: 6,
    ing: [{ k: 'csirkecomb', a: '1 kg' }, { k: 'repa', a: '3 db' }, { k: 'petrezselyem', a: '2 db' }, { k: 'zeller', a: '¼ gumó', opt: true }, { k: 'hagyma', a: '1 fej' }, { k: 'teszta', a: 'cérnametélt 15 dkg', opt: true }, { k: 'fuszerek', a: 'szemes bors, babérlevél' }, { k: 'so', a: 'ízlés szerint' }],
    steps: ['A húst hideg vízben feltéve lassan forrásig melegíted, a habját leszeded.', 'Hozzáadod a zöldségeket, hagymát, fűszereket.', '2 órán át gyöngyöztetve főzöd.', 'Leszűröd, külön főtt tésztával tálalod.']
  },
  {
    id: 'zoldsegleves', name: 'Zöldségleves', meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    ing: [{ k: 'repa', a: '2 db' }, { k: 'petrezselyem', a: '1 db' }, { k: 'krumpli', a: '2 db' }, { k: 'borso', a: '10 dkg', opt: true }, { k: 'zeller', a: 'egy darab', opt: true }, { k: 'hagyma', a: '½ fej', opt: true }, { k: 'leveskocka', a: '1 db', opt: true }, { k: 'liszt', a: '1 ek (rántáshoz)' }, { k: 'olaj', a: '1 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: ['A felkockázott zöldségeket kevés olajon megpárolod.', 'Lisztet szórsz rá, átforgatod, majd felöntöd 1,5 liter vízzel.', 'Sózod, mehet bele leveskocka, és puhára főzöd.']
  },
  {
    id: 'paradicsomleves', name: 'Paradicsomleves', meal: ['ebed'], time: 25, servings: 4,
    ing: [{ k: 'paradicsomszosz', a: '7 dl passata' }, { k: 'cukor', a: '2 ek' }, { k: 'liszt', a: '2 ek' }, { k: 'vaj', a: '2 dkg', opt: true }, { k: 'teszta', a: 'betűtészta 10 dkg', opt: true }, { k: 'rizs', a: 'tészta helyett 5 dkg', opt: true }, { k: 'fuszerek', a: 'bazsalikom' }, { k: 'so', a: 'ízlés szerint' }],
    steps: ['A lisztet vajon világosra pirítod, felöntöd a passatával és 5 dl vízzel.', 'Cukorral, sóval, bazsalikommal ízesíted, 10 percig főzöd.', 'Külön főtt tésztával vagy rizzsel tálalod.']
  },
  {
    id: 'rakott_krumpli', name: 'Rakott krumpli', meal: ['ebed', 'vacsora'], time: 70, servings: 4,
    ing: [{ k: 'krumpli', a: '1 kg' }, { k: 'tojas', a: '6 db' }, { k: 'kolbasz', a: '20 dkg' }, { k: 'tejfol', a: '4 dl' }, { k: 'vaj', a: 'a tepsi kenéséhez' }, { k: 'sajt', a: '10 dkg', opt: true }, { k: 'so', a: 'ízlés szerint' }],
    steps: ['A krumplit héjában, a tojást keményre főzöd, majd mindkettőt meghámozod és felkarikázod.', 'Kivajazott tepsibe rétegezed: krumpli, tojás, kolbász, tejföl, és így tovább, a tetejére krumpli és tejföl.', 'Megszórod sajttal, 180 °C-on 30–35 percig sütöd.']
  },
  {
    id: 'turos_csusza', name: 'Túrós csusza', meal: ['ebed', 'vacsora'], time: 25, servings: 3,
    ing: [{ k: 'teszta', a: 'széles metélt 40 dkg' }, { k: 'turo', a: '25 dkg' }, { k: 'tejfol', a: '2 dl' }, { k: 'szalonna', a: '15 dkg' }, { k: 'so', a: 'ízlés szerint' }],
    steps: ['A tésztát sós vízben kifőzöd.', 'A felkockázott szalonnát ropogósra sütöd.', 'A tésztát a szalonnazsírral összeforgatod, rászórod a túrót, a tejfölt és a pörcöt.']
  },
  {
    id: 'kaposztas_teszta', name: 'Káposztás tészta', meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    ing: [{ k: 'kaposzta', a: '1 kis fej' }, { k: 'teszta', a: 'kocka tészta 40 dkg' }, { k: 'hagyma', a: '1 fej', opt: true }, { k: 'cukor', a: '1 ek' }, { k: 'olaj', a: '4 ek' }, { k: 'bors', a: 'bőven' }, { k: 'so', a: 'ízlés szerint' }],
    steps: ['A káposztát lereszeled, megsózod, 15 perc után kinyomkodod.', 'Olajon a cukrot karamellizálod, rádobod a hagymát és a káposztát, barnára pirítod.', 'A kifőtt tésztával összeforgatod, bőven borsozod.']
  },
  {
    id: 'bolognai', name: 'Bolognai spagetti', meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    ing: [{ k: 'teszta', a: 'spagetti 50 dkg' }, { k: 'daralthus', a: '50 dkg' }, { k: 'paradicsomszosz', a: '5 dl' }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '2 gerezd', opt: true }, { k: 'repa', a: '1 db', opt: true }, { k: 'sajt', a: 'reszelve a tetejére', opt: true }, { k: 'fuszerek', a: 'oregánó, bazsalikom' }, { k: 'olaj', a: '2 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: ['A hagymát, fokhagymát és reszelt répát olajon megpárolod.', 'Hozzáadod a darált húst, morzsásra pirítod.', 'Felöntöd a paradicsomszósszal, fűszerezed, 20 percig főzöd.', 'Al dente spagettivel, reszelt sajttal tálalod.']
  },
  {
    id: 'carbonara', name: 'Carbonara', meal: ['ebed', 'vacsora'], time: 20, servings: 3,
    ing: [{ k: 'teszta', a: 'spagetti 40 dkg' }, { k: 'szalonna', a: '15 dkg' }, { k: 'tojas', a: '3 db' }, { k: 'sajt', a: 'parmezán 8 dkg' }, { k: 'bors', a: 'bőven' }, { k: 'so', a: 'a tésztavízbe' }],
    steps: ['A tésztát sós vízben kifőzöd, egy bögre főzővizet félreteszel.', 'A szalonnát ropogósra sütöd.', 'A tojást a reszelt sajttal és borssal elkevered.', 'A tűzről lehúzott tésztát a szalonnával, majd a tojásos keverékkel és kevés főzővízzel krémesre forgatod.']
  },
  {
    id: 'sajtos_teszta', name: 'Sajtos-tejfölös tészta', meal: ['ebed', 'vacsora'], time: 15, servings: 2,
    ing: [{ k: 'teszta', a: '25 dkg' }, { k: 'sajt', a: '10 dkg' }, { k: 'tejfol', a: '1 dl', opt: true }, { k: 'sonka', a: '10 dkg', opt: true }, { k: 'so', a: 'a tésztavízbe' }],
    steps: ['A tésztát kifőzöd.', 'Forrón összekevered a tejföllel, a felkockázott sonkával és a reszelt sajt felével.', 'A maradék sajttal megszórva tálalod.']
  },
  {
    id: 'rakott_teszta', name: 'Rakott tészta (darált hússal)', meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    ing: [{ k: 'teszta', a: 'penne 40 dkg' }, { k: 'daralthus', a: '40 dkg' }, { k: 'paradicsomszosz', a: '3 dl' }, { k: 'tejfol', a: '2 dl' }, { k: 'sajt', a: '15 dkg' }, { k: 'hagyma', a: '1 fej' }, { k: 'fuszerek', a: 'oregánó' }, { k: 'olaj', a: '1 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: ['A hagymát és a darált húst olajon megpirítod, felöntöd a paradicsomszósszal, fűszerezed.', 'A félpuhára főzött tésztát összekevered a ragúval.', 'Tűzálló tálba teszed, a tetejét megkened tejföllel, megszórod sajttal.', '200 °C-on 20 percig sütöd.']
  },
  {
    id: 'toltott_paprika', name: 'Töltött paprika', meal: ['ebed'], time: 90, servings: 4,
    ing: [{ k: 'paprika', a: '8 db' }, { k: 'daralthus', a: '50 dkg' }, { k: 'rizs', a: '10 dkg' }, { k: 'tojas', a: '1 db' }, { k: 'hagyma', a: '1 fej' }, { k: 'paradicsomszosz', a: '1 liter' }, { k: 'cukor', a: '2 ek' }, { k: 'liszt', a: '2 ek' }, { k: 'orolt_paprika', a: '1 tk' }, { k: 'so', a: 'ízlés szerint' }],
    steps: ['A húst összegyúrod a félig főtt rizzsel, tojással, reszelt hagymával és fűszerekkel.', 'A kicsumázott paprikákat megtöltöd.', 'A paradicsomszószt vízzel, cukorral, sóval felforralod, belefekteted a paprikákat, 1 órát főzöd.', 'A végén világos rántással besűríted.']
  },
  {
    id: 'rizibizi', name: 'Rizibizi', meal: ['ebed', 'vacsora'], time: 25, servings: 4,
    ing: [{ k: 'rizs', a: '25 dkg' }, { k: 'borso', a: '20 dkg' }, { k: 'hagyma', a: '½ fej', opt: true }, { k: 'vaj', a: '2 dkg', opt: true }, { k: 'olaj', a: '1 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: ['A hagymát olajon megpárolod, rádobod a rizst, üvegesre pirítod.', 'Kétszeres mennyiségű sós vízzel felöntöd, hozzáadod a borsót.', 'Fedő alatt, kis lángon 15–18 percig főzöd, a végén vajat keversz bele.']
  },
  {
    id: 'csirkes_rizotto', name: 'Gombás csirkés rizottó', meal: ['ebed', 'vacsora'], time: 40, servings: 4,
    ing: [{ k: 'rizs', a: '30 dkg' }, { k: 'csirkemell', a: '40 dkg' }, { k: 'gomba', a: '25 dkg' }, { k: 'hagyma', a: '1 fej' }, { k: 'leveskocka', a: '1 liter alaplé', opt: true }, { k: 'sajt', a: 'parmezán 5 dkg', opt: true }, { k: 'vaj', a: '2 dkg', opt: true }, { k: 'olaj', a: '2 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: ['A csirkecsíkokat olajon kisütöd, félreteszed.', 'Hagymát, majd gombát párolsz, rádobod a rizst és átforgatod.', 'Merőkanalanként adagolod a forró alaplét, folyamatosan kevergetve főzöd kb. 18 percig.', 'Visszateszed a csirkét, vajjal és sajttal krémesre kevered.']
  },
  {
    id: 'gombapaprikas', name: 'Gombapaprikás', meal: ['ebed', 'vacsora'], time: 30, servings: 3,
    ing: [{ k: 'gomba', a: '50 dkg' }, { k: 'hagyma', a: '1 fej' }, { k: 'tejfol', a: '2 dl' }, { k: 'orolt_paprika', a: '1 tk' }, { k: 'liszt', a: '1 ek' }, { k: 'olaj', a: '2 ek' }, { k: 'teszta', a: 'mellé nokedli vagy tészta', opt: true }, { k: 'so', a: 'ízlés szerint' }],
    steps: ['A hagymát olajon megpárolod, megszórod pirospaprikával.', 'Hozzáadod a felszeletelt gombát, sózod, levében puhára párolod.', 'A tejfölt a liszttel elkevered, hozzáadod, összeforralod.']
  },
  {
    id: 'borsofozelek', name: 'Borsófőzelék', meal: ['ebed'], time: 25, servings: 3,
    ing: [{ k: 'borso', a: '50 dkg' }, { k: 'liszt', a: '2 ek' }, { k: 'tej', a: '2 dl' }, { k: 'cukor', a: '1 tk' }, { k: 'vaj', a: '2 dkg', opt: true }, { k: 'zoldfuszer', a: 'petrezselyemzöld', opt: true }, { k: 'so', a: 'ízlés szerint' }],
    steps: ['A borsót kevés vízben sóval, cukorral puhára párolod.', 'A lisztet a hideg tejjel csomómentesen elkevered, a borsóhoz adod.', 'Összeforralod, vajjal és petrezselyemmel ízesíted.']
  },
  {
    id: 'tokfozelek', name: 'Tökfőzelék', meal: ['ebed'], time: 30, servings: 3,
    ing: [{ k: 'tok', a: '1 kg reszelt' }, { k: 'tejfol', a: '2 dl' }, { k: 'liszt', a: '2 ek' }, { k: 'hagyma', a: '½ fej', opt: true }, { k: 'ecet', a: '1 ek' }, { k: 'fuszerek', a: 'kapor' }, { k: 'olaj', a: '1 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: ['A hagymát olajon megpárolod, rádobod a reszelt tököt, sózod, saját levében puhára párolod.', 'A tejfölt a liszttel elkevered, hozzáadod, összeforralod.', 'Ecettel és kaporral ízesíted.']
  },
  {
    id: 'krumplifozelek', name: 'Krumplifőzelék', meal: ['ebed'], time: 30, servings: 4,
    ing: [{ k: 'krumpli', a: '1 kg' }, { k: 'tejfol', a: '2 dl' }, { k: 'hagyma', a: '½ fej' }, { k: 'liszt', a: '2 ek' }, { k: 'fuszerek', a: 'babérlevél' }, { k: 'ecet', a: '1 ek' }, { k: 'olaj', a: '2 ek' }, { k: 'kolbasz', a: 'virsli vagy kolbász mellé', opt: true }, { k: 'so', a: 'ízlés szerint' }],
    steps: ['A felkockázott krumplit babérlevéllel, sós vízben megfőzöd.', 'Olajon a lisztből és hagymából rántást készítesz, a krumplihoz adod.', 'Tejföllel, ecettel ízesíted, összeforralod.']
  },
  {
    id: 'spenotfozelek', name: 'Spenótfőzelék tükörtojással', meal: ['ebed', 'vacsora'], time: 20, servings: 3,
    ing: [{ k: 'spenot', a: '45 dkg' }, { k: 'tej', a: '3 dl' }, { k: 'liszt', a: '2 ek' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'tojas', a: '3 db' }, { k: 'olaj', a: '1 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: ['Olajon megfuttatod a fokhagymát, hozzáadod a spenótot.', 'A lisztet a tejjel elkevered, a spenóthoz öntöd, sűrűre főzöd, sózod.', 'Mellé tükörtojást sütsz.']
  },
  {
    id: 'lencsefozelek', name: 'Lencsefőzelék', meal: ['ebed'], time: 50, servings: 4,
    ing: [{ k: 'lencse', a: '40 dkg' }, { k: 'hagyma', a: '1 fej' }, { k: 'liszt', a: '2 ek' }, { k: 'tejfol', a: '1 dl', opt: true }, { k: 'kolbasz', a: '20 dkg', opt: true }, { k: 'ecet', a: '1 ek' }, { k: 'fuszerek', a: 'babérlevél' }, { k: 'olaj', a: '2 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: ['A beáztatott lencsét babérlevéllel puhára főzöd.', 'Olajon hagymás rántást készítesz, a lencséhez adod.', 'Ecettel, sóval ízesíted, mellé kolbászt sütsz.']
  },
  {
    id: 'babgulyas', name: 'Babgulyás', meal: ['ebed'], time: 90, servings: 6,
    ing: [{ k: 'bab', a: '30 dkg' }, { k: 'sertes', a: '50 dkg' }, { k: 'krumpli', a: '40 dkg' }, { k: 'repa', a: '2 db' }, { k: 'hagyma', a: '1 fej' }, { k: 'paprika', a: '1 db', opt: true }, { k: 'paradicsom', a: '1 db', opt: true }, { k: 'orolt_paprika', a: '1 ek' }, { k: 'fuszerek', a: 'kömény, babérlevél' }, { k: 'olaj', a: '2 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: ['A beáztatott babot külön puhára főzöd (konzervvel ez kimarad).', 'Hagymán megpirítod a húst, fűszerezed, kevés vízzel 40 percig párolod.', 'Hozzáadod a zöldségeket és a krumplit, felöntöd vízzel, puhára főzöd.', 'A végén beleteszed a babot.']
  },
  {
    id: 'chili', name: 'Chili con carne', meal: ['ebed', 'vacsora'], time: 45, servings: 4,
    ing: [{ k: 'daralthus', a: '50 dkg' }, { k: 'bab', a: '1 konzerv vörösbab' }, { k: 'paradicsomszosz', a: '4 dl' }, { k: 'hagyma', a: '1 fej' }, { k: 'kukorica', a: '1 konzerv', opt: true }, { k: 'paprika', a: '1 db', opt: true }, { k: 'rizs', a: 'mellé', opt: true }, { k: 'fuszerek', a: 'kömény, chili' }, { k: 'olaj', a: '2 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: ['A hagymát és a húst olajon megpirítod.', 'Hozzáadod a paradicsomszószt, fűszereket, 20 percig főzöd.', 'Beleteszed a babot és a kukoricát, még 10 percig főzöd. Rizzsel tálalod.']
  },
  {
    id: 'gorog_salata', name: 'Görög saláta', meal: ['vacsora', 'ebed'], time: 10, servings: 2,
    ing: [{ k: 'paradicsom', a: '3 db' }, { k: 'uborka', a: '1 db' }, { k: 'feta', a: '15 dkg' }, { k: 'hagyma', a: '½ lilahagyma', opt: true }, { k: 'paprika', a: '1 db', opt: true }, { k: 'olivabogyo', a: 'egy marék', opt: true }, { k: 'olaj', a: 'olívaolaj 3 ek' }, { k: 'fuszerek', a: 'oregánó' }, { k: 'so', a: 'ízlés szerint' }],
    steps: ['A zöldségeket nagyobb darabokra vágod.', 'Rámorzsolod a fetát, hozzáadod az olívabogyót.', 'Olívaolajjal, sóval és oregánóval meglocsolod.']
  },
  {
    id: 'tonhalas_salata', name: 'Tonhalas tésztasaláta', meal: ['vacsora', 'ebed'], time: 20, servings: 3,
    ing: [{ k: 'teszta', a: '25 dkg' }, { k: 'tonhalkonzerv', a: '1 doboz' }, { k: 'kukorica', a: '1 kis konzerv' }, { k: 'mustar', a: 'majonéz 2 ek' }, { k: 'joghurt', a: '1 dl', opt: true }, { k: 'uborka', a: '1 db', opt: true }, { k: 'so', a: 'ízlés szerint' }],
    steps: ['A tésztát kifőzöd, lehűtöd.', 'Összekevered a tonhallal, kukoricával, felkockázott uborkával.', 'Majonézes-joghurtos öntettel összeforgatod.']
  },
  {
    id: 'csirkes_wrap', name: 'Csirkés wrap', meal: ['vacsora', 'ebed'], time: 20, servings: 2,
    ing: [{ k: 'tortilla', a: '4 db' }, { k: 'csirkemell', a: '30 dkg' }, { k: 'salata', a: 'pár levél' }, { k: 'paradicsom', a: '1 db', opt: true }, { k: 'sajt', a: '5 dkg', opt: true }, { k: 'tejfol', a: '2 ek', opt: true }, { k: 'fuszerek', a: 'grillfűszer' }, { k: 'olaj', a: '1 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: ['A csirkemellet csíkokra vágod, fűszerezed, olajon kisütöd.', 'A tortillát száraz serpenyőben átmelegíted.', 'Megkened tejföllel, rárakod a salátát, paradicsomot, csirkét, sajtot, feltekered.']
  },
  {
    id: 'rakott_brokkoli', name: 'Sajtos sült brokkoli / karfiol', meal: ['vacsora', 'ebed'], time: 35, servings: 3,
    ing: [{ k: 'brokkoli', a: '1 fej' }, { k: 'sajt', a: '10 dkg' }, { k: 'tejfol', a: '2 dl' }, { k: 'tojas', a: '1 db', opt: true }, { k: 'sonka', a: '10 dkg', opt: true }, { k: 'so', a: 'ízlés szerint' }],
    steps: ['A rózsáira szedett brokkolit sós vízben 5 percig előfőzöd.', 'Tűzálló tálba teszed, a sonkát közé szórod.', 'A tejfölt a tojással elkevered, ráöntöd, megszórod sajttal.', '200 °C-on 20 percig sütöd.']
  },
  {
    id: 'sult_hal', name: 'Sült hal citromos rizzsel', meal: ['ebed', 'vacsora'], time: 30, servings: 2,
    ing: [{ k: 'hal', a: '40 dkg' }, { k: 'rizs', a: '15 dkg' }, { k: 'citrom', a: '1 db' }, { k: 'vaj', a: '2 dkg', opt: true }, { k: 'zoldfuszer', a: 'petrezselyem', opt: true }, { k: 'liszt', a: '2 ek' }, { k: 'olaj', a: '2 ek' }, { k: 'so', a: 'ízlés szerint' }],
    steps: ['A rizst kétszeres sós vízben megfőzöd.', 'A halat sózod, lisztbe forgatod, olajon mindkét oldalát 3–4 percig sütöd.', 'Citromlével, vajjal, petrezselyemmel tálalod.']
  },
  {
    id: 'almas_pite_gyors', name: 'Bögrés almás süti', meal: ['desszert'], time: 45, servings: 6,
    ing: [{ k: 'alma', a: '4 db' }, { k: 'liszt', a: '2 bögre' }, { k: 'cukor', a: '1 bögre' }, { k: 'tojas', a: '2 db' }, { k: 'tej', a: '1 bögre' }, { k: 'olaj', a: '½ bögre' }, { k: 'fuszerek', a: 'fahéj, sütőpor' }],
    steps: ['A tojást a cukorral kikevered, hozzáadod a tejet, olajat, majd a sütőporos lisztet.', 'Belekevered a reszelt, fahéjas almát.', 'Sütőpapíros tepsiben 180 °C-on kb. 30 percig sütöd.']
  },
  {
    id: 'bananos_palacsinta', name: 'Banános zabpalacsinta', meal: ['reggeli', 'desszert'], time: 15, servings: 1,
    ing: [{ k: 'banan', a: '1 db' }, { k: 'tojas', a: '2 db' }, { k: 'zab', a: '3 ek', opt: true }, { k: 'olaj', a: 'sütéshez' }, { k: 'mez', a: 'tálaláshoz', opt: true }],
    steps: ['A banánt villával összetöröd, belekevered a tojást és a zabpelyhet.', 'Kevés olajon kis lepényeket sütsz, mindkét oldalukat 1–2 percig.']
  }
];
