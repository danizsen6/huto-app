// V6 – Európa: görög, portugál, francia, szerb, lengyel, horvát konyha, plusz klasszikusok az olasz és a spanyol konyhából.
// Saját szöveg; a TasteAtlas toplistái alapján válogatva, otthon, magyar boltokból elkészíthető formában.
window.App = window.App || {};

App.RECIPES = (App.RECIPES || []).concat([
  // ================= GÖRÖG =================
  {
    id: 'gr_muszaka', name: 'Muszaka', cuisine: 'gorog', country: 'GR', meal: ['ebed', 'vacsora'], time: 120, servings: 6,
    desc: 'Rétegezett padlizsános-darált húsos rakott étel fahéjas paradicsomos raguval és vastag besamellel a tetején.',
    about: 'A ma ismert muszakát az 1920-as években Nikolaosz Cselementesz görög séf tette a francia besamellel teljessé. Azóta a görög vasárnapi ebéd egyik főszereplője; a titka a kicsit fahéjas, borral főzött hús és a krémes, aranybarna tető.',
    tip: 'Sütés után legalább 30 percig hagyd pihenni, különben szétfolyik szeleteléskor. Másnap még finomabb.',
    ing: [{ k: 'padlizsan', a: '3 db (kb. 1 kg)' }, { k: 'krumpli', a: '50 dkg' }, { k: 'daralthus', a: '60 dkg (marha vagy vegyes)' }, { k: 'hagyma', a: '1 nagy fej' }, { k: 'fokhagyma', a: '3 gerezd' },
      { k: 'paradicsomszosz', a: '4 dl passata' }, { k: 'bor', a: '1 dl vörösbor', opt: true }, { k: 'tej', a: '7 dl' }, { k: 'vaj', a: '8 dkg' }, { k: 'liszt', a: '8 dkg' },
      { k: 'tojas', a: '2 db (a sárgája)' }, { k: 'sajt', a: '8 dkg reszelt parmezán vagy kefalotiri' }, { k: 'olaj', a: '1 dl olívaolaj' }, { k: 'fuszerek', a: '1 tk fahéj, 1 tk oregánó, 2 babérlevél, szerecsendió' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A padlizsánt 1 cm-es hosszanti szeletekre vágod, megsózod, és 20 percig állni hagyod, hogy kiengedje a kesernyés levét. Utána papírtörlővel szárazra itatod.',
      'A krumplit meghámozod, fél centis karikákra vágod. A padlizsán- és krumpliszeleteket olívaolajjal megkened, tepsin, 200 °C-on 20–25 perc alatt puhára és kicsit pirosra sütöd (így kevesebb olajat iszik, mint sütve).',
      'A raguhoz a hagymát apróra vágod, olajon üvegesre párolod, hozzáadod a fokhagymát és a darált húst, és erős lángon morzsásra pirítod. Felöntöd a borral, elforralod, majd jön a passata, a fahéj, az oregánó, a babérlevél, só, bors. Fedő nélkül 25–30 percig sűrűre főzöd.',
      'A besamelhez a vajat felolvasztod, rászórod a lisztet, és 1–2 percig kevergetve pirítod. Apránként, folyamatos keverés mellett hozzáöntöd a meleg tejet, és sűrűre főzöd. Levéve a tűzről sózod, szerecsendiót reszelsz bele, belekevered a tojássárgákat és a sajt felét.',
      'Egy nagy tepsi aljára a krumplit fekteted, rá a padlizsán felét, majd az összes ragut, és a maradék padlizsánt. A tetejére simítod a besamelt, és megszórod a maradék sajttal.',
      '180 °C-os sütőben 45–50 perc alatt aranybarnára sütöd. Kiveszed, és legalább fél órát pihenteted, mielőtt felszeleteled.'
    ]
  },
  {
    id: 'gr_pastitsio', name: 'Pasztício (görög rakott tészta)', cuisine: 'gorog', country: 'GR', meal: ['ebed', 'vacsora'], time: 90, servings: 6,
    desc: 'Csőtészta, fűszeres darált húsos ragu és vastag, sajtos besamel rétegekben, a görög családi asztal kedvence.',
    about: 'A pasztícionak velencei gyökerei vannak (pasticcio = egyveleg), a görögök a muszakához hasonló fahéjas raguval és krémes tetővel tették a sajátjukká. Ünnepekre és vasárnapra készül, nagy tepsiben.',
    tip: 'A tésztához keverj egy felvert tojásfehérjét és kevés sajtot: így a rakott tészta szeletelve is szépen egyben marad.',
    ing: [{ k: 'teszta', a: '50 dkg hosszú csőtészta (ziti, penne)' }, { k: 'daralthus', a: '60 dkg' }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'paradicsomszosz', a: '3 dl passata' },
      { k: 'bor', a: '1 dl vörösbor', opt: true }, { k: 'tej', a: '8 dl' }, { k: 'vaj', a: '9 dkg' }, { k: 'liszt', a: '9 dkg' }, { k: 'tojas', a: '3 db' }, { k: 'sajt', a: '15 dkg reszelt kemény sajt' },
      { k: 'olaj', a: '3 ek' }, { k: 'fuszerek', a: '1 tk fahéj, ½ tk szegfűbors, 1 babérlevél, szerecsendió' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A hagymát apróra vágod, olajon üvegesre párolod, hozzáadod a fokhagymát és a húst, morzsásra pirítod. Felöntöd a borral, majd hozzáadod a passatát, a fahéjat, a szegfűborsot, a babérlevelet, sót, borsot, és fedő nélkül 25 percig főzöd, amíg sűrű lesz.',
      'A tésztát sós vízben a csomagoláson írtnál 2 perccel rövidebb ideig főzöd, leszűröd, és a vaj egy kis részével összeforgatod. Hozzákeversz egy felvert tojásfehérjét és a sajt egyharmadát.',
      'A besamelhez a maradék vajat felolvasztod, a lisztet 1–2 percig benne pirítod, majd apránként a meleg tejjel csomómentesre, sűrűre főzöd. Levéve sózod, szerecsendiót reszelsz bele, és belekevered a 2 tojást, valamint a sajt felét.',
      'Kivajazott tepsibe teszed a tészta felét, rá a ragut, majd a maradék tésztát. A tetejére öntöd a besamelt, elsimítod, és megszórod a maradék sajttal.',
      '180 °C-on 40–45 percig sütöd, amíg a teteje aranybarna. 20 percig pihenteted, és kockákra vágva tálalod.'
    ]
  },
  {
    id: 'gr_spanakopita', name: 'Szpanakopita (spenótos-fetás pite)', cuisine: 'gorog', country: 'GR', meal: ['ebed', 'vacsora', 'reggeli'], time: 75, servings: 6,
    desc: 'Ropogós réteslapok között spenótos, fetás, kapros-újhagymás töltelék. Melegen és hidegen is jó.',
    about: 'A görög „pita” nem a lepényt jelenti, hanem a vékony tésztalapok közé töltött sós süteményeket. A szpanakopita minden pékség pultján ott van reggelente, otthon pedig böjti időszakban sajt nélkül is készül.',
    tip: 'A spenótot nagyon alaposan nyomkodd ki, különben a pite alja nem lesz ropogós.',
    ing: [{ k: 'reteslap', a: '1 csomag (10–12 lap)' }, { k: 'spenot', a: '1 kg friss vagy 60 dkg fagyasztott' }, { k: 'feta', a: '30 dkg' }, { k: 'tojas', a: '3 db' }, { k: 'ujhagyma', a: '1 csokor' },
      { k: 'hagyma', a: '1 fej' }, { k: 'zoldfuszer', a: '1 csokor kapor és petrezselyem' }, { k: 'olaj', a: '1,5 dl olívaolaj' }, { k: 'vaj', a: '3 dkg', opt: true }, { k: 'fuszerek', a: 'szerecsendió' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A spenótot (a fagyasztottat felengedve) apróra vágod, és egy konyharuhában alaposan kinyomkodod a levét.',
      'A hagymát és az újhagymát vékonyra vágod, 3 ek olajon 5 perc alatt puhára párolod, majd hozzáadod a spenótot, és még 3–4 percig kevergetve szárazra pirítod. Hagyod kihűlni.',
      'Egy tálban összekevered a spenótot a morzsolt fetával, a felvert tojásokkal, az apróra vágott kaporral és petrezselyemmel, szerecsendióval és borssal. Sózni általában nem kell, a feta elég sós.',
      'Egy közepes tepsit kiolajozol. A réteslapok felét egyenként fekteted bele, mindegyiket vékonyan megkenve olajjal (vagy olaj és olvasztott vaj keverékével); a széleik lelóghatnak.',
      'Rásimítod a tölteléket, ráhajtod a lelógó széleket, majd a maradék lapokat is egyenként, kenegetve ráteszed. A tetejét bőven megkened, és éles késsel előre bevágod szeletekre.',
      '180 °C-on 45–50 perc alatt aranybarnára sütöd. 15 percig hagyod hűlni, mielőtt felvágod.'
    ]
  },
  {
    id: 'gr_gemista', name: 'Gemisztá (rizzsel töltött paradicsom és paprika)', cuisine: 'gorog', country: 'GR', meal: ['ebed', 'vacsora'], time: 100, servings: 4,
    desc: 'Nyári zöldségek fűszeres, mentás-petrezselymes rizzsel töltve, sült krumplival együtt a tepsiben.',
    about: 'A gemisztá (töltöttek) a görög nyár étele, amikor a paradicsom a legédesebb. A hús nélküli változat a hagyományos; a zöldségek levét is a töltelékbe főzik, ettől lesz olyan intenzív.',
    tip: 'A kikapart paradicsombelsőt ne dobd ki: ez lesz a töltelék és a tepsi szaftjának alapja.',
    ing: [{ k: 'paradicsom', a: '6 nagy, kemény db' }, { k: 'paprika', a: '2 db' }, { k: 'rizs', a: '20 dkg' }, { k: 'krumpli', a: '50 dkg' }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '2 gerezd' },
      { k: 'zoldfuszer', a: 'petrezselyem és menta, 1–1 csokor' }, { k: 'paradicsomszosz', a: '1 ek sűrített paradicsom' }, { k: 'olaj', a: '1,5 dl olívaolaj' }, { k: 'cukor', a: '1 tk' }, { k: 'fuszerek', a: '1 tk oregánó' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A paradicsomok tetejét levágod (megtartod kalapnak), a belsejüket kikanalazod egy tálba. A paprikák tetejét is levágod, a magházat kiveszed. A zöldségek belsejét enyhén megsózod, és a cukorral meghintve fejjel lefelé állni hagyod.',
      'A kikapart paradicsombelsőt botmixerrel pépesíted.',
      'A hagymát apróra vágod, 4 ek olajon megpárolod, hozzáadod a fokhagymát és a megmosott rizst, 2 percig pirítod. Hozzáöntöd a paradicsompép felét, beleteszed a sűrített paradicsomot, az oregánót, sót, borsot, és 5–6 percig főzöd, amíg a rizs félig puha. Levéve belekevered az apróra vágott petrezselymet és mentát.',
      'A zöldségeket háromnegyedig megtöltöd (a rizs még dagad), rájuk teszed a kalapjukat, és szorosan egy tepsibe állítod őket.',
      'A krumplit cikkekre vágod, sózod, borsozod, és a zöldségek közé teszed. Ráöntöd a maradék paradicsompépet, a maradék olajat és 1 dl vizet.',
      '190 °C-on, az első 40 percben fóliával letakarva, majd fólia nélkül még 30–40 percig sütöd, amíg a rizs puha, a zöldségek teteje pedig megpirul. Langyosan, fetával a legjobb.'
    ]
  },
  {
    id: 'gr_keftedes', name: 'Keftédesz (görög fasírtgolyó) tzatzikivel', cuisine: 'gorog', country: 'GR', meal: ['ebed', 'vacsora'], time: 45, servings: 4,
    desc: 'Mentás, oregánós, ropogósra sült húsgolyók hideg, fokhagymás joghurtos mártással.',
    about: 'A keftédesz minden görög taverna meze-tálján ott van. A friss menta és a reszelt hagyma adja az illatát, a vízbe áztatott kenyér pedig a puhaságát.',
    tip: 'A hagymát reszeld le, ne vágd: így nem esik szét a golyó, és a leve is szaftosabbá teszi.',
    ing: [{ k: 'daralthus', a: '50 dkg' }, { k: 'kenyer', a: '2 szelet szikkadt' }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'tojas', a: '1 db' },
      { k: 'zoldfuszer', a: 'menta és petrezselyem, 1–1 csokor' }, { k: 'joghurt', a: '3 dl görög joghurt' }, { k: 'uborka', a: '½ db' }, { k: 'citrom', a: '½ db' },
      { k: 'liszt', a: 'forgatáshoz' }, { k: 'olaj', a: 'sütéshez' }, { k: 'fuszerek', a: '1 tk oregánó' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A tzatzikihez az uborkát lereszeled, megsózod, 10 perc múlva alaposan kinyomkodod. Összekevered a joghurttal, 1 zúzott gerezd fokhagymával, egy kevés olívaolajjal, citromlével és apróra vágott mentával. Hűtőbe teszed.',
      'A kenyeret vízbe áztatod, majd kinyomkodod és szétmorzsolod.',
      'A darált húshoz hozzáadod a lereszelt hagymát, 2 zúzott gerezd fokhagymát, a kenyeret, a tojást, az apróra vágott mentát és petrezselymet, az oregánót, sót, borsot. Alaposan, legalább 2 percig összegyúrod, és 15 percig hűtőben pihenteted.',
      'Vizes kézzel diónyi golyókat formázol, kicsit lelapítod őket, és lisztbe forgatod.',
      'Bő olajban, közepesen forró serpenyőben adagonként, oldalanként 3–4 perc alatt ropogósra sütöd őket. Papírtörlőre szeded.',
      'Melegen, a tzatzikivel, citromcikkel és görög salátával vagy pitával tálalod.'
    ]
  },
  {
    id: 'gr_fasolada', name: 'Fászoláda (görög bableves)', cuisine: 'gorog', country: 'GR', meal: ['ebed', 'vacsora'], time: 110, servings: 6,
    desc: 'Sűrű, paradicsomos fehérbableves zöldségekkel és bő olívaolajjal, hús nélkül.',
    about: 'A fászoládát sokan a görögök nemzeti ételének tartják: olcsó, laktató, és a böjti napokon is ehető. Igazi ízét a végén belekevert jó olívaolaj adja.',
    tip: 'Egy merőkanálnyi babot törj össze a leves végén: magától krémes lesz, liszt nélkül.',
    ing: [{ k: 'bab', a: '50 dkg száraz fehérbab' }, { k: 'repa', a: '2 db' }, { k: 'zeller', a: '½ gumó vagy 2 szár' }, { k: 'hagyma', a: '2 fej' }, { k: 'fokhagyma', a: '2 gerezd' },
      { k: 'paradicsomszosz', a: '2 ek sűrített paradicsom + 2 dl passata' }, { k: 'olaj', a: '1 dl olívaolaj' }, { k: 'citrom', a: '½ db', opt: true }, { k: 'zoldfuszer', a: 'petrezselyem', opt: true },
      { k: 'fuszerek', a: '2 babérlevél, 1 tk oregánó' }, { k: 'chilipaprika', a: '1 db szárított', opt: true }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A babot előző este bő vízbe áztatod. Másnap leszűröd, friss vízben felforralod, 5 percig főzöd, majd leöntöd a vizét (így könnyebben emészthető).',
      'Egy nagy lábasban az olaj felén üvegesre párolod az apróra vágott hagymát, hozzáadod a karikára vágott répát, a kockázott zellert és a fokhagymát, és 5 percig együtt párolod.',
      'Hozzáadod a sűrített paradicsomot, 1 percig pirítod, majd jön a bab, a passata, a babérlevél, és annyi víz, hogy bőven ellepje (kb. 2 liter).',
      'Fedő alatt, kis lángon 1–1,5 óráig főzöd, amíg a bab teljesen puha. A végén sózod, borsozod, beleteszed az oregánót és a chilit.',
      'Egy merőkanálnyi babot villával összetörsz, visszakevered, és belekevered a maradék olívaolajat. További 5 percig rotyogtatod.',
      'Petrezselyemmel, egy csepp citromlével, mellé olívabogyóval, fetával és kenyérrel tálalod.'
    ]
  },
  {
    id: 'gr_stifado', name: 'Sztifádo (fahéjas-hagymás marharagu)', cuisine: 'gorog', country: 'GR', meal: ['ebed', 'vacsora'], time: 150, servings: 4,
    desc: 'Lassan párolt marhahús rengeteg kis hagymával, borban, fahéjjal és szegfűborssal. Téli ünnepi egytál.',
    about: 'A sztifádo a görög szigetek téli étele, eredetileg nyúlból készült. A sok, egészben párolt gyöngyhagyma édesre karamellizálódik, és a fűszerekkel együtt mély, kicsit édes szaftot ad.',
    tip: 'Ha nincs gyöngyhagyma, használj kis fej lilahagymát negyedelve. Rizzsel, krumplipürével vagy orzóval tálald.',
    ing: [{ k: 'marha', a: '1 kg lábszár vagy lapocka' }, { k: 'hagyma', a: '1 kg kis fejű (gyöngyhagyma vagy salottahagyma)' }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'bor', a: '2 dl vörösbor' },
      { k: 'paradicsomszosz', a: '2 ek sűrített paradicsom + 3 dl passata' }, { k: 'ecet', a: '2 ek borecet' }, { k: 'olaj', a: '1 dl olívaolaj' },
      { k: 'fuszerek', a: '1 fahéjrúd, 5 szegfűbors, 3 szegfűszeg, 2 babérlevél' }, { k: 'cukor', a: '1 tk' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A húst 4–5 cm-es kockákra vágod, papírtörlővel szárazra itatod. A hagymákat 1 percre forró vízbe teszed, így könnyen meghámozhatók; egészben hagyod őket.',
      'Egy vastag aljú lábasban az olaj felét felforrósítod, és a húst adagonként, minden oldalán barnára sütöd. Kiszeded.',
      'A maradék olajon a hagymákat 8–10 percig, rázogatva aranybarnára pirítod, majd hozzáadod a fokhagymát és a sűrített paradicsomot, és 1 percig együtt pirítod.',
      'Visszateszed a húst, felöntöd a borral és az ecettel, 2 percig forralod. Hozzáadod a passatát, a fűszereket, a cukrot, sót, borsot és annyi vizet, hogy épp ellepje.',
      'Fedő alatt, nagyon kis lángon (vagy 160 °C-os sütőben) 2 órát párolod, amíg a hús omlós és a szaft sűrű, fényes. Közben ne kevergesd, inkább rázd meg a lábast, hogy a hagymák egyben maradjanak.'
    ]
  },

  // ================= PORTUGÁL =================
  {
    id: 'pt_caldo_verde', name: 'Caldo verde (krumplis kelkáposztaleves kolbásszal)', cuisine: 'portugal', country: 'PT', meal: ['ebed', 'vacsora'], time: 45, servings: 4,
    desc: 'Selymes krumplikrémleves hajszálvékonyra vágott kelkáposztával és pirított füstölt kolbásszal.',
    about: 'Portugália legnépszerűbb levese Minho tartományból indult, ma minden lakodalom és szentivánéji ünnep elmaradhatatlan fogása. A piacokon kifejezetten erre a levesre szeletelt káposztát árulnak.',
    tip: 'A kelkáposztát tekerd szoros rolóba, és a lehető legvékonyabbra csíkozd: csak 3–4 percig főzd, hogy élénkzöld maradjon.',
    ing: [{ k: 'krumpli', a: '80 dkg (lisztes)' }, { k: 'kaposzta', a: '30 dkg kelkáposzta vagy fodros kel' }, { k: 'kolbasz', a: '20 dkg füstölt (chouriço vagy csabai)' }, { k: 'hagyma', a: '1 fej' },
      { k: 'fokhagyma', a: '2 gerezd' }, { k: 'olaj', a: '6 ek olívaolaj' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A hagymát és a fokhagymát felaprítod, 3 ek olívaolajon üvegesre párolod.',
      'Hozzáadod a meghámozott, felkockázott krumplit, felöntöd 1,5 liter vízzel, sózod, és 20 perc alatt puhára főzöd.',
      'Közben a kolbászt vékony karikákra vágod, és száraz serpenyőben ropogósra pirítod.',
      'A kelkáposzta leveleit kimagozod (a vastag ereket kivágod), szoros rolóba tekered, és hajszálvékonyra csíkozod.',
      'A krumplit a levével együtt botmixerrel selymesre turmixolod. Felforralod, beleszórod a káposztát, és 3–4 percig főzöd.',
      'Sózod, borsozod, beleöntöd a maradék olívaolajat. Tányéronként néhány kolbászkarikával és egy csepp olajjal tálalod, mellé kukoricakenyeret vagy rozskenyeret.'
    ]
  },
  {
    id: 'pt_frango_piri', name: 'Frango piri-piri (csípős grillcsirke)', cuisine: 'portugal', country: 'PT', meal: ['ebed', 'vacsora'], time: 70, servings: 4,
    desc: 'Kiterített, csípős-citromos-fokhagymás páclében érlelt csirke, ropogós bőrrel sütve.',
    about: 'A piri-piri chili a portugál gyarmatokról, Mozambikból és Angolából került Portugáliába, ahol az Algarve-i grillezők tették híressé a pácot. Ma az egész ország „churrasqueira”-iban faszénen sül.',
    tip: 'A csirke gerincét vágd ki, és nyomd laposra: így egyenletesen és gyorsan sül, a bőre pedig mindenhol ropogós lesz.',
    ing: [{ k: 'csirkecomb', a: '1 egész csirke (kb. 1,6 kg) vagy 4 egész comb' }, { k: 'chilipaprika', a: '3–5 db piros chili' }, { k: 'fokhagyma', a: '5 gerezd' }, { k: 'citrom', a: '2 db' },
      { k: 'olaj', a: '6 ek olívaolaj' }, { k: 'ecet', a: '2 ek borecet' }, { k: 'orolt_paprika', a: '1 ek (fele füstölt)' }, { k: 'fuszerek', a: '1 tk oregánó, 1 babérlevél morzsolva' },
      { k: 'so', a: '1,5 tk' }, { k: 'krumpli', a: '80 dkg hasábburgonyának', opt: true }],
    steps: [
      'A pácot turmixolod: chili, fokhagyma, egy citrom leve és reszelt héja, olaj, ecet, pirospaprika, oregánó, babérlevél, só. Kóstold meg: legyen csípős, savanykás és sós.',
      'A csirke gerincét konyhai ollóval kivágod, a csirkét mellel felfelé fordítod, és a tenyereddel laposra nyomod. A bőrét és a húsát néhány helyen bevagdosod.',
      'A pác kétharmadával alaposan bedörzsölöd (a bőr alá is), és legalább 2 órára, de inkább egy éjszakára hűtőbe teszed.',
      'Sütés előtt fél órával kiveszed a hűtőből. 220 °C-os sütőben, rácson (alatta tepsi) bőrrel felfelé 40–50 percig sütöd, a felénél megkened a maradék pác felével. Akkor kész, ha a comb legvastagabb részénél tiszta lé folyik ki.',
      'A maradék pácot egy kis lábasban 2 percig forralod, és mártásként a csirkére locsolod. Hasábburgonyával, salátával és citromcikkel tálalod.'
    ]
  },
  {
    id: 'pt_bacalhau_bras', name: 'Bacalhau à Brás (tőkehalas-krumplis tojásos)', cuisine: 'portugal', country: 'PT', meal: ['ebed', 'vacsora', 'reggeli'], time: 40, servings: 3,
    desc: 'Szálas tőkehal hajszálvékony sült krumplival, hagymával és krémesre kevert tojással, olívabogyóval.',
    about: 'Lisszabon Bairro Alto negyedéből, egy Brás nevű kocsmárostól ered. Portugáliában a sózott-szárított tőkehal (bacalhau) nemzeti kincs: azt tartják, 365 féleképpen lehet elkészíteni, az év minden napjára egyet.',
    tip: 'Sózott tőkehal helyett jó a fagyasztott tőkehalfilé is: enyhén sózva párold meg, és szálazd szét. A tojást csak épp hogy dermedésig süsd, krémes maradjon.',
    ing: [{ k: 'hal', a: '40 dkg tőkehalfilé' }, { k: 'krumpli', a: '50 dkg' }, { k: 'hagyma', a: '2 fej' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'tojas', a: '6 db' },
      { k: 'olivabogyo', a: '1 marék fekete' }, { k: 'zoldfuszer', a: '1 csokor petrezselyem' }, { k: 'olaj', a: 'sütéshez + 4 ek olívaolaj' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A tőkehalat enyhén sós, gyöngyöző vízben 5–6 perc alatt megpárolod, lecsepegteted, és a bőrt meg a szálkákat eltávolítva szálaira tépkeded.',
      'A krumplit meghámozod, és hajszálvékony gyufaszálakra vágod (gyalun vagy reszelő nagy lyukán). Hideg vízben átmosod, alaposan szárazra törlöd.',
      'Bő, forró olajban adagonként aranysárgára és ropogósra sütöd, papírtörlőre szeded, enyhén sózod.',
      'Egy nagy serpenyőben az olívaolajon a vékony félkarikára vágott hagymát 8–10 perc alatt puhára, enyhén aranyszínűre párolod, a végén hozzáadod a fokhagymát.',
      'Hozzáadod a halat, 2 percig átforgatod, majd a krumpli kétharmadát.',
      'A tojásokat felvered, borsozod, ráöntöd, és kis lángon, folyamatosan kevergetve addig sütöd, amíg krémes, de nem száraz. Levéve belekevered a petrezselymet, a tetejére szórod az olívabogyót és a maradék ropogós krumplit.'
    ]
  },
  {
    id: 'pt_bifana', name: 'Bifana (fokhagymás-boros sertéses szendvics)', cuisine: 'portugal', country: 'PT', meal: ['ebed', 'vacsora'], time: 35, servings: 4,
    desc: 'Vékony, boros-fokhagymás szaftban párolt sertésszeletek ropogós zsemlében, mustárral.',
    about: 'A bifana a portugál utcai étel királya: focimeccs előtt, búcsúkon és éjjel nyitva tartó kifőzdékben eszik, egy pohár hideg sörrel. Minden város esküszik a saját szaftjára.',
    tip: 'A szaftot ne öntsd ki: mártsd bele a zsemle belsejét, mielőtt a húst ráteszed.',
    ing: [{ k: 'sertes', a: '50 dkg karaj vagy comb, vékony szeletek' }, { k: 'fokhagyma', a: '6 gerezd' }, { k: 'bor', a: '2 dl fehérbor' }, { k: 'kenyer', a: '4 db ropogós zsemle' },
      { k: 'orolt_paprika', a: '1 ek' }, { k: 'chilipaprika', a: '1 db', opt: true }, { k: 'zsir', a: '2 ek (vagy olaj)' }, { k: 'mustar', a: 'tálaláshoz' }, { k: 'fuszerek', a: '1 babérlevél' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A hússzeleteket fólia között vékonyra (3–4 mm) kiklopfolod.',
      'A pácot összekevered: bor, zúzott fokhagyma, pirospaprika, apróra vágott chili, morzsolt babérlevél, só. A húst beleforgatod, és legalább 1 órára (vagy egy éjszakára) hűtőbe teszed.',
      'Egy serpenyőben a zsírt felforrósítod, a húst a pácból kivéve, erős lángon oldalanként 1 percig sütöd, majd kiszeded.',
      'A pácot a serpenyőbe öntöd, és 3–4 perc alatt kicsit besűríted. Visszateszed a húst, és 2–3 percig a szaftban forgatod.',
      'A zsemléket kettévágod, a belsejüket a szaftba mártod, rájuk halmozod a húst, és mustárral tálalod.'
    ]
  },
  {
    id: 'pt_arroz_marisco', name: 'Arroz de marisco (szaftos tenger gyümölcsei rizs)', cuisine: 'portugal', country: 'PT', meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Laza, leveses paradicsomos rizs garnélával és tenger gyümölcseivel, korianderrel.',
    about: 'A portugálok rizses ételei a spanyol paellával ellentétben szaftosak, kanállal eszik őket. Az arroz de marisco a tengerparti vasárnapi ebéd fénypontja, amit a lábasban hoznak az asztalra.',
    tip: 'A garnélák fejéből és héjából 10 perc alatt főzz alaplét: ettől lesz igazán tengeres az íze.',
    ing: [{ k: 'garnela', a: '50 dkg héjas (vagy 30 dkg tisztított + 30 dkg fagyasztott tenger gyümölcsei mix)' }, { k: 'rizs', a: '30 dkg (kerek szemű)' }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '3 gerezd' },
      { k: 'paprika', a: '1 db piros' }, { k: 'paradicsom', a: '3 db érett' }, { k: 'bor', a: '1 dl fehérbor' }, { k: 'zoldfuszer', a: 'koriander vagy petrezselyem' }, { k: 'chilipaprika', a: '1 db', opt: true },
      { k: 'olaj', a: '5 ek olívaolaj' }, { k: 'fuszerek', a: '1 babérlevél' }, { k: 'so', a: 'ízlés szerint' }, { k: 'citrom', a: '½ db' }],
    steps: [
      'A garnélákat megtisztítod; a fejét és a héját 1,2 liter vízben a babérlevéllel 10 percig főzöd, majd leszűröd. Ez az alaplé.',
      'Egy széles lábasban az olajon megpárolod az apróra vágott hagymát, a fokhagymát és a kockázott paprikát, majd hozzáadod a lereszelt paradicsomot, és 5 percig sűrűre főzöd.',
      'Hozzáadod a rizst, 1 percig forgatod, felöntöd a borral, és ha elpárolgott, a forró alaplével. Sózod, beleteszed a chilit.',
      'Közepes lángon, időnként megkeverve 15 percig főzöd. Legyen leveses: ha túl sűrű, adj hozzá forró vizet.',
      'Belekevered a garnélát (és a tenger gyümölcseit), és még 3–4 percig főzöd, amíg rózsaszín lesz.',
      'Levéve a tűzről rászórod a koriandert, csavarsz rá egy kevés citromot, és azonnal, a lábasban tálalod.'
    ]
  },
  {
    id: 'pt_pastel_nata', name: 'Pastel de nata (portugál krémes kosárka)', cuisine: 'portugal', country: 'PT', meal: ['desszert'], time: 60, servings: 12,
    desc: 'Ropogós leveles tészta kosárkában vaníliás-citromos tojáskrém, karamellizált, foltos tetővel.',
    about: 'Lisszaboni szerzetesek találták ki a 18. században: a ruhák keményítéséhez sok tojásfehérjét használtak, a megmaradt sárgájából sütöttek. A belémi pékség 1837 óta titkos recept szerint süti, de egész Portugáliában reggelente kávé mellé eszik.',
    tip: 'A sütő legyen a lehető legforróbb (250–270 °C, felső sütéssel a végén): ettől lesznek meg a jellegzetes égett foltok a tetején.',
    ing: [{ k: 'leveles', a: '1 tekercs (27,5 dkg)' }, { k: 'tej', a: '3 dl' }, { k: 'tejszin', a: '1 dl', opt: true }, { k: 'tojas', a: '5 db (a sárgája)' }, { k: 'cukor', a: '15 dkg' },
      { k: 'liszt', a: '2 ek' }, { k: 'citrom', a: '1 db (a héja)' }, { k: 'fuszerek', a: '1 fahéjrúd, vanília' }, { k: 'vaj', a: 'a formához' }],
    steps: [
      'A cukrot 1 dl vízzel, a citromhéjjal és a fahéjrúddal 3 percig forralod, hogy szirup legyen.',
      'A lisztet kevés hideg tejjel csomómentesre kevered, a maradék tejet (és a tejszínt) a vaníliával felforralod, belekevered a lisztes tejet, és 1–2 perc alatt sűrűre főzöd.',
      'A szirupot (a héj és a fahéj nélkül) vékony sugárban a krémbe kevered, kicsit hagyod hűlni, majd belekevered a tojássárgákat. Szűrőn átszűröd.',
      'A leveles tésztát a hosszabb oldalánál fogva szoros rolóba tekered, 12 egyforma korongra vágod. Egy kivajazott muffinformába tesz mindegyiket vágott felével felfelé, és vizes hüvelykujjal a közepétől kifelé vékony kosárkává nyomkodod.',
      'A kosárkákat háromnegyedig töltöd a krémmel.',
      'A sütőt a legmagasabb fokozatra (250–270 °C) előmelegíted, és 12–15 percig sütöd, amíg a teteje foltosan megbarnul. Langyosan, fahéjjal és porcukorral megszórva a legjobb.'
    ]
  },

  // ================= FRANCIA =================
  {
    id: 'fr_coq_au_vin', name: 'Coq au vin (vörösboros csirke)', cuisine: 'francia', country: 'FR', meal: ['ebed', 'vacsora'], time: 120, servings: 4,
    desc: 'Burgundi vörösborban lassan párolt csirke szalonnával, gombával és gyöngyhagymával.',
    about: 'A „borban főtt kakas” Burgundia paraszti étele: az öreg, kemény kakast órákig párolták a vidék borában. Ma csirkecombból készül, de a mély, fényes boros szaft a régi.',
    tip: 'Ha van időd, a csirkét egy éjszakára áztasd a borban a fűszerekkel: sokkal mélyebb lesz az íze.',
    ing: [{ k: 'csirkecomb', a: '1,2 kg (egész comb, bőrrel)' }, { k: 'bor', a: '5 dl száraz vörösbor' }, { k: 'szalonna', a: '15 dkg füstölt' }, { k: 'gomba', a: '25 dkg' }, { k: 'hagyma', a: '20 dkg gyöngyhagyma vagy 2 fej' },
      { k: 'repa', a: '2 db' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'liszt', a: '2 ek' }, { k: 'vaj', a: '3 dkg' }, { k: 'paradicsomszosz', a: '1 ek sűrített paradicsom' }, { k: 'leveskocka', a: '2 dl alaplé' },
      { k: 'fuszerek', a: '2 babérlevél, 4 ág kakukkfű' }, { k: 'zoldfuszer', a: 'petrezselyem' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A csirkecombokat ízületnél kettévágod, sózod, borsozod, papírtörlővel szárazra itatod. A szalonnát csíkokra vágod.',
      'Egy vastag aljú lábasban a szalonnát ropogósra sütöd, kiszeded. A kisült zsírban a csirkedarabokat bőrös felükkel lefelé kezdve aranybarnára sütöd, majd kiveszed.',
      'A zsiradékban a karikára vágott répát és az egész (vagy negyedelt) hagymákat 5 percig pirítod, hozzáadod a fokhagymát és a sűrített paradicsomot, megszórod a liszttel, és 1 percig kevergeted.',
      'Felöntöd a borral és az alaplével, a fakanállal felkaparod az alján lévő pirult részeket. Visszateszed a csirkét és a szalonna felét, beleteszed a babérlevelet és a kakukkfüvet.',
      'Fedő alatt, kis lángon 1 óra 15 percig párolod, amíg a hús könnyen elválik a csonttól.',
      'Közben a gombát negyedelve a vajon erős lángon pirosra sütöd, és az utolsó 10 percben a csirkéhez adod a maradék szalonnával. Ha a szaft híg, fedő nélkül beforralod. Petrezselyemmel, krumplipürével vagy bagettel tálalod.'
    ]
  },
  {
    id: 'fr_hagymaleves', name: 'Francia hagymaleves sajtos pirítóssal', cuisine: 'francia', country: 'FR', meal: ['ebed', 'vacsora'], time: 90, servings: 4,
    desc: 'Mélybarnára karamellizált hagymából főtt leves, a tetején olvadt sajtos bagettel, sütő alatt pirítva.',
    about: 'A párizsi nagybani piac, a Les Halles éjszakai munkásainak hajnali étele volt, ma minden bisztró kínálatában ott van. Az egész titka a türelem: a hagymát közel egy órán át kell lassan barnítani.',
    tip: 'Ne siettesd a hagymát nagy lánggal: ha megég, keserű lesz. A lassan karamellizált hagyma adja a leves teljes ízét.',
    ing: [{ k: 'hagyma', a: '1 kg' }, { k: 'vaj', a: '5 dkg' }, { k: 'liszt', a: '1 ek' }, { k: 'bor', a: '1,5 dl száraz fehérbor' }, { k: 'leveskocka', a: '1,2 l marha- vagy csontlé' },
      { k: 'kenyer', a: '½ bagett' }, { k: 'sajt', a: '15 dkg reszelt ementáli vagy gruyère' }, { k: 'fuszerek', a: '2 ág kakukkfű, 1 babérlevél' }, { k: 'cukor', a: '1 tk' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A hagymát félbevágod és vékony szeletekre vágod.',
      'Egy vastag aljú lábasban felolvasztod a vajat, hozzáadod a hagymát, egy csipet sót és a cukrot. Közepes lángon 10 percig fedő alatt összeesni hagyod.',
      'Levéve a fedőt, kis-közepes lángon 40–50 percig pirítod, 5 percenként megkeverve, amíg mély mahagóni színű és ragacsos. Ha leragad, egy kevés vízzel felkaparod.',
      'Megszórod a liszttel, 1 percig kevergeted, felöntöd a borral, 2 percig forralod, majd hozzáadod az alaplét, a kakukkfüvet és a babérlevelet. 20 percig gyöngyözteted, sózod, borsozod.',
      'A bagettet szeletekre vágod, és a sütőben megpirítod.',
      'A levest hőálló tálakba mered, mindegyikre 1–2 pirítóst teszel, bőven megszórod sajttal, és a sütő grill fokozatán 3–5 percig sütöd, amíg a sajt buborékos és barna.'
    ]
  },
  {
    id: 'fr_quiche', name: 'Quiche lorraine (szalonnás pite)', cuisine: 'francia', country: 'FR', meal: ['ebed', 'vacsora', 'reggeli'], time: 90, servings: 6,
    desc: 'Omlós vajas tésztában krémes, tojásos-tejszínes töltelék füstölt szalonnával.',
    about: 'Lotaringia (Lorraine) a francia–német határvidék, a quiche neve is a német Kuchen szóból ered. Az eredeti csak tojást, tejszínt és szalonnát tartalmaz; a sajtot később tették bele, de ma már szinte mindenhol így eszik.',
    tip: 'Sütsd elő a tésztát szárazon (vakon): így nem ázik át alul.',
    ing: [{ k: 'liszt', a: '25 dkg' }, { k: 'vaj', a: '12,5 dkg hideg' }, { k: 'tojas', a: '4 db (1 a tésztába)' }, { k: 'szalonna', a: '20 dkg füstölt' }, { k: 'tejszin', a: '3 dl' },
      { k: 'tej', a: '1 dl' }, { k: 'sajt', a: '8 dkg reszelt (ementáli)', opt: true }, { k: 'hagyma', a: '1 kis fej', opt: true }, { k: 'fuszerek', a: 'szerecsendió' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A lisztet egy csipet sóval és a kockára vágott hideg vajjal ujjbeggyel morzsásra dörzsölöd, hozzáadsz 1 tojást és 2–3 ek hideg vizet, és gyorsan összegyúrod. Fóliába csomagolva 30 percre hűtőbe teszed.',
      'A tésztát kinyújtod, és egy 26 cm-es pite- vagy tortaformába fekteted, az alját villával megszurkálod. Sütőpapírt teszel rá, megtöltöd száraz babbal, és 200 °C-on 15 percig sütöd. Leveszed a papírt, és még 5 percig sütöd.',
      'A szalonnát csíkokra vágod, száraz serpenyőben kisütöd (ha teszel bele hagymát, a végén megpárolod vele), és lecsepegteted.',
      'A 3 tojást a tejszínnel és a tejjel összekevered, sóval (óvatosan, a szalonna sós), borssal és szerecsendióval fűszerezed.',
      'Az elősütött tésztára szórod a szalonnát és a sajtot, ráöntöd a tojásos krémet.',
      '180 °C-on 30–35 percig sütöd, amíg a közepe épp megdermed, de még remeg. 15 percig hagyod hűlni, langyosan, zöldsalátával tálalod.'
    ]
  },
  {
    id: 'fr_croque', name: 'Croque monsieur (sonkás-sajtos melegszendvics besamellel)', cuisine: 'francia', country: 'FR', meal: ['reggeli', 'ebed', 'vacsora'], time: 30, servings: 2,
    desc: 'Sonkás-sajtos szendvics, a tetején besamel és gratinált sajt. Ha tükörtojást teszel rá, croque madame.',
    about: '1910-ben jelent meg egy párizsi kávéház étlapján, és azóta a bisztrók gyors ebédjeinek alapja. A neve játékos: „ropogós úr”.',
    tip: 'Kend meg a kenyér belső oldalát egy kevés mustárral: ez adja a szendvics karakterét.',
    ing: [{ k: 'kenyer', a: '4 szelet (bagett helyett szögletes, puha)' }, { k: 'sonka', a: '4 szelet főtt sonka' }, { k: 'sajt', a: '15 dkg reszelt (ementáli vagy gruyère)' }, { k: 'vaj', a: '3 dkg' },
      { k: 'liszt', a: '1 ek' }, { k: 'tej', a: '2 dl' }, { k: 'mustar', a: '1 tk dijoni' }, { k: 'tojas', a: '2 db (madame-hoz)', opt: true }, { k: 'fuszerek', a: 'szerecsendió' }, { k: 'so', a: 'csipet' }],
    steps: [
      'Gyors besamelt főzöl: 1,5 dkg vajat felolvasztasz, rászórod a lisztet, 1 percig pirítod, majd a tejjel sűrűre főzöd. Sózod, szerecsendiót reszelsz bele, és belekeversz egy marék sajtot.',
      'A kenyérszeletek egyik oldalát vékonyan megkened mustárral, két szeletre sonkát és sajtot teszel, rájuk a másik kettőt.',
      'A szendvicsek külsejét megkened a maradék vajjal, és serpenyőben, közepes lángon mindkét oldalukat aranybarnára sütöd.',
      'Tepsire teszed őket, a tetejükre simítod a besamelt, megszórod a maradék sajttal, és a sütő grill fokozatán 4–5 percig sütöd, amíg a teteje buborékos és barna.',
      'Croque madame-hoz közben tükörtojást sütsz, és a tetejére csúsztatod. Zöldsalátával tálalod.'
    ]
  },
  {
    id: 'fr_gratin', name: 'Gratin dauphinois (tejszínes-fokhagymás rakott krumpli)', cuisine: 'francia', country: 'FR', meal: ['ebed', 'vacsora'], time: 90, servings: 6,
    desc: 'Vékony krumpliszeletek fokhagymás tejszínes tejben, lassan, krémesre és aranybarnára sütve.',
    about: 'Az Alpok lábánál fekvő Dauphiné tartomány étele. Az eredeti recept szigorú: sajt és tojás nélkül, csak krumpliból, tejből és tejszínből készül; a krumpli keményítője sűríti be.',
    tip: 'Ne mosd meg a felszeletelt krumplit: a keményítő teszi krémessé. Steak, sült csirke vagy bárány mellé tökéletes köret.',
    ing: [{ k: 'krumpli', a: '1,2 kg (sárga húsú)' }, { k: 'tej', a: '5 dl' }, { k: 'tejszin', a: '3 dl' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'vaj', a: '2 dkg' },
      { k: 'fuszerek', a: 'szerecsendió, 2 ág kakukkfű' }, { k: 'so', a: '1,5 tk' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A krumplit meghámozod, és 3 mm vékony karikákra szeleteled (gyalun a legegyszerűbb). Nem mosod meg.',
      'Egy lábasban a tejet és a tejszínt a zúzott fokhagymával, kakukkfűvel, sóval, borssal és szerecsendióval felforralod.',
      'Beleteszed a krumplit, és kis lángon, óvatosan kevergetve 10 percig főzöd, amíg a lé kicsit besűrűsödik.',
      'Egy tűzálló tálat fokhagymával bedörzsölsz és kivajazol, beleteríted a krumplit a lével, a tetejét elsimítod, és vajdarabkákat szórsz rá.',
      '160 °C-on 60–70 percig sütöd, amíg a krumpli késsel szúrva vajpuha, a teteje pedig aranybarna. Tálalás előtt 10 percig pihenteted.'
    ]
  },
  {
    id: 'fr_crepe', name: 'Crêpe (francia palacsinta) vajas-cukros-citromosan', cuisine: 'francia', country: 'FR', meal: ['desszert', 'reggeli'], time: 40, servings: 4,
    desc: 'Csipkevékony, barna vajas francia palacsinta, egyszerűen cukorral és citrommal, vagy nutellával.',
    about: 'A crêpe Bretagne-ból indult hódító útjára; a sós változata hajdinalisztből készül (galette), az édes búzalisztből. Párizsban az utcai standokon frissen sütik, és összehajtva papírba csomagolják.',
    tip: 'A tésztát pihentesd legalább egy órát (vagy egy éjszakát): a liszt megszívja magát, és sokkal vékonyabbra süthető.',
    ing: [{ k: 'liszt', a: '25 dkg' }, { k: 'tej', a: '5 dl' }, { k: 'tojas', a: '3 db' }, { k: 'vaj', a: '5 dkg + sütéshez' }, { k: 'cukor', a: '1 ek + szóráshoz' }, { k: 'citrom', a: '1 db' }, { k: 'so', a: 'csipet' }],
    steps: [
      'A vajat felolvasztod, és addig hevíted, amíg mogyoróbarna és diós illatú lesz (beurre noisette). Hagyod kicsit hűlni.',
      'A lisztet a cukorral és a sóval egy tálba szórod, a közepébe ütöd a tojásokat, és a tej egy részével sűrű, csomómentes tésztát keversz. Apránként hozzáadod a maradék tejet, végül a barna vajat.',
      'Letakarva legalább 1 órára hűtőbe teszed. Sütés előtt átkevered; ha túl sűrű, egy kevés vízzel hígítod (tejszín sűrűségű legyen).',
      'Egy palacsintasütőt erősen felforrósítasz, vajjal vékonyan kikenve egy kis merőkanálnyi tésztát öntesz bele, és gyorsan körbeforgatva vékonyan eloszlatod.',
      'Kb. 1 perc múlva, amikor a széle csipkésen megpirul, megfordítod, és még 20–30 másodpercig sütöd.',
      'A forró palacsintát megszórod cukorral, rácsavarsz egy kevés citromlevet, és negyedekbe hajtva azonnal tálalod.'
    ]
  },

  // ================= SZERB =================
  {
    id: 'rs_cevapi', name: 'Csevapi lepénnyel, ajvárral és hagymával', cuisine: 'szerb', country: 'RS', meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Grillezett, fokhagymás darált húsos rudacskák puha lepényben, nyers hagymával és sült paprikakrémmel.',
    about: 'A csevapi a Balkán közös büszkesége: Boszniában, Szerbiában és Horvátországban is mindenki a sajátját tartja a legjobbnak. A titok a háromféle hús és a szódabikarbóna, amitől a rudacskák szaftosak és ruganyosak maradnak.',
    tip: 'A húst egy éjszakára pihentesd a hűtőben a fűszerekkel: így lesz igazán ruganyos és szaftos.',
    ing: [{ k: 'daralthus', a: '70 dkg (fele marha, fele sertés)' }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'hagyma', a: '2 fej (1 a húsba, 1 tálaláshoz)' }, { k: 'kenyer', a: '4 db lepény (lepinja vagy pita)' },
      { k: 'paprika', a: 'ajvárhoz 2 db, vagy 1 üveg kész ajvár' }, { k: 'tejfol', a: '1 dl (vagy kajmak)', opt: true }, { k: 'orolt_paprika', a: '1 tk' }, { k: 'leveskocka', a: '1 dl alaplé' },
      { k: 'so', a: '1,5 tk' }, { k: 'bors', a: '1 tk' }, { k: 'olaj', a: 'sütéshez' }],
    steps: [
      'A darált húst egy tálban összedolgozod a nagyon finomra reszelt hagymával, a zúzott fokhagymával, a pirospaprikával, sóval, borssal, ½ tk szódabikarbónával (ha van) és apránként az alaplével. Legalább 3 percig gyúrod, amíg ragacsos lesz.',
      'Letakarva legalább 2 órára, de inkább egy éjszakára hűtőbe teszed.',
      'Vizes kézzel ujjnyi vastag, 8–9 cm hosszú rudacskákat formázol (kb. 30 darab).',
      'Grillen vagy forró, kiolajozott grillserpenyőben 8–10 percig sütöd, néha forgatva, amíg minden oldaluk szép barna.',
      'A lepényeket a serpenyőben a hús zsiradékában pár másodpercig átmelegíted.',
      'Lepényenként 5–6 csevapit teszel, mellé bőven apróra vágott nyers hagymát, ajvárt és egy kanál tejfölt.'
    ]
  },
  {
    id: 'rs_pljeskavica', name: 'Pljeszkavica (szerb hamburger) kajmakkal', cuisine: 'szerb', country: 'RS', meal: ['ebed', 'vacsora'], time: 45, servings: 4,
    desc: 'Tányérnyi, fokhagymás-paprikás grillezett húspogácsa krémes sajttal töltve, lepényben.',
    about: 'Leskovac városa a pljeszkavica hazája, ahol minden ősszel grillfesztivált tartanak. A hatalmas, vékony húspogácsát kajmakkal (érlelt tejföles vajkrém) vagy sajttal töltik, és lepényben eszik.',
    tip: 'A pogácsát nyomd vékonyra és nagyra (20 cm), mert sütéskor sokat zsugorodik.',
    ing: [{ k: 'daralthus', a: '70 dkg (marha + sertés)' }, { k: 'hagyma', a: '2 fej' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'chilipaprika', a: '1 db', opt: true }, { k: 'sajt', a: '10 dkg (trappista vagy feta)' },
      { k: 'tejfol', a: '1 dl' }, { k: 'vaj', a: '2 dkg' }, { k: 'kenyer', a: '4 db lepény vagy nagy zsemle' }, { k: 'paradicsom', a: '2 db' }, { k: 'orolt_paprika', a: '1 tk' }, { k: 'so', a: '1,5 tk' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A „kajmakot” utánzod: a tejfölt, a puha vajat és a morzsolt fetát (vagy reszelt sajtot) összekevered, és hűtőbe teszed.',
      'A húst összegyúrod az egyik apróra vágott hagymával, fokhagymával, chilivel, pirospaprikával, sóval és borssal. 30 percig hűtőben pihenteted.',
      'Négy részre osztod, és mindegyiket sütőpapír között kb. 1 cm vastag, nagy korongra nyomod. Ha töltött változatot készítesz, két vékonyabb korong közé teszel egy kanál sajtkrémet, és a széleit összenyomod.',
      'Forró grillen vagy grillserpenyőben oldalanként 4–5 percig sütöd.',
      'A lepényt megmelegíted, beleteszed a húst, a tetejére kanalazod a kajmakot, és nyers hagymával, paradicsommal tálalod.'
    ]
  },
  {
    id: 'rs_karadjordjeva', name: 'Karagyorgye-szelet (töltött, rántott sertésroló)', cuisine: 'szerb', country: 'RS', meal: ['ebed', 'vacsora'], time: 60, servings: 4,
    desc: 'Krémsajttal töltött, felcsavart, panírozott és ropogósra sütött sertésszelet tartármártással.',
    about: 'Belgrádban találta ki 1959-ben Mića Stojanović séf, a szerb királyi dinasztia alapítójáról nevezte el. A szerb vendéglők klasszikusa, a „lányok álma” becenevet is kapta.',
    tip: 'Sütés előtt fél órára tedd hűtőbe a bepanírozott rolókat: így sütéskor nem folyik ki a töltelék.',
    ing: [{ k: 'sertes', a: '4 szelet karaj (kb. 15 dkg-os)' }, { k: 'tejfol', a: '1,5 dl (vagy kajmak/krémsajt)' }, { k: 'vaj', a: '3 dkg' }, { k: 'sajt', a: '5 dkg reszelt' },
      { k: 'liszt', a: 'panírozáshoz' }, { k: 'tojas', a: '2 db' }, { k: 'zsemlemorzsa', a: '15 dkg' }, { k: 'olaj', a: 'sütéshez' }, { k: 'mustar', a: 'tartármártáshoz majonéz', opt: true },
      { k: 'citrom', a: '1 db' }, { k: 'krumpli', a: '80 dkg (hasábburgonya)', opt: true }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A karajszeleteket fólia között vékonyra és szélesre (kb. 3 mm) kiklopfolod, sózod, borsozod.',
      'A tejfölt sűrűre összekevered a puha vajjal és a reszelt sajttal. A hússzeletek közepére hosszában egy-egy csíkot kenesz belőle.',
      'A szeleteket feltekered, a széleket kicsit behajtva, hogy a töltelék ne folyjon ki.',
      'Lisztbe, felvert tojásba, majd morzsába forgatod, és a panírozást (tojás, morzsa) még egyszer megismétled. 30 percre hűtőbe teszed.',
      'Bő, 160–170 °C-os olajban 10–12 perc alatt, forgatva aranybarnára sütöd, hogy a belseje is átsüljön.',
      'Papírtörlőn lecsepegteted, és citromkarikával, hasábburgonyával, tartármártással tálalod.'
    ]
  },
  {
    id: 'rs_pasulj', name: 'Prebranac / pasulj (szerb füstölt húsos bab)', cuisine: 'szerb', country: 'RS', meal: ['ebed', 'vacsora'], time: 150, servings: 6,
    desc: 'Sűrű, pirospaprikás babétel füstölt oldalassal vagy kolbásszal, sok hagymával.',
    about: 'A pasulj a szerb konyha alapétele: péntekenként és a hadsereg menzáin mindenhol ez van. Füstölt hússal készül, és a végén pirospaprikás rántás teszi bársonyossá.',
    tip: 'Másnapra még jobb: a bab beszívja a füstölt hús ízét.',
    ing: [{ k: 'bab', a: '50 dkg száraz fehérbab' }, { k: 'fustolthus', a: '50 dkg füstölt oldalas vagy csülök' }, { k: 'kolbasz', a: '20 dkg füstölt', opt: true }, { k: 'hagyma', a: '3 fej' },
      { k: 'fokhagyma', a: '3 gerezd' }, { k: 'repa', a: '1 db' }, { k: 'paprika', a: '1 db' }, { k: 'liszt', a: '2 ek' }, { k: 'orolt_paprika', a: '1 ek' }, { k: 'olaj', a: '4 ek' },
      { k: 'fuszerek', a: '3 babérlevél, 1 tk szárított borsikafű' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A babot előző este beáztatod. Másnap friss vízben felforralod, 5 perc után leöntöd a vizét.',
      'Egy nagy lábasban a babot a füstölt hússal, egy egész hagymával, a répával, a paprikával és a babérlevéllel felöntöd 2,5 liter vízzel, és lassú tűzön 1,5–2 óra alatt puhára főzöd.',
      'A húst kiveszed, kicsontozod, falatnyira vágod, és visszateszed. A kolbászt karikázva hozzáadod.',
      'A maradék hagymát apróra vágod, az olajon aranysárgára pirítod, hozzáadod a fokhagymát és a lisztet, 1 percig pirítod. Levéve a tűzről belekevered a pirospaprikát, majd egy merőkanálnyi hideg vízzel csomómentesre kevered.',
      'A rántást a babhoz keverd, hozzáadod a borsikafüvet, sózod, borsozod, és még 15 percig főzöd. Sűrű, kanállal ehető legyen. Savanyúsággal és kenyérrel tálalod.'
    ]
  },
  {
    id: 'rs_djuvec', name: 'Gyuvecs (szerb zöldséges rizses hús, sütőben)', cuisine: 'szerb', country: 'RS', meal: ['ebed', 'vacsora'], time: 100, servings: 6,
    desc: 'Cserépedényben sült rizses egytál csirkével, paprikával, paradicsommal és padlizsánnal.',
    about: 'A gyuvecs neve a török „güveç” (cserépfazék) szóból jön, amiben sül. Nyáron, amikor a zöldségek a legjobbak, a szerb háziasszonyok nagy tepsiben, hús nélkül vagy hússal is készítik.',
    tip: 'A rizst csak a zöldségek fele idejénél tedd bele, így nem fő szét.',
    ing: [{ k: 'csirkecomb', a: '1 kg (felső comb)' }, { k: 'rizs', a: '25 dkg' }, { k: 'paprika', a: '3 db (vegyes színű)' }, { k: 'paradicsom', a: '4 db' }, { k: 'padlizsan', a: '1 db', opt: true },
      { k: 'cukkini', a: '1 db', opt: true }, { k: 'hagyma', a: '2 fej' }, { k: 'fokhagyma', a: '3 gerezd' }, { k: 'orolt_paprika', a: '1 ek' }, { k: 'olaj', a: '6 ek' }, { k: 'leveskocka', a: '6 dl alaplé' },
      { k: 'zoldfuszer', a: 'petrezselyem' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A csirkét sózod, borsozod, és egy széles serpenyőben az olaj felén minden oldalán megpirítod. Kiveszed.',
      'A maradék olajon a felkarikázott hagymát üvegesre párolod, hozzáadod a fokhagymát, a csíkokra vágott paprikát, a kockázott padlizsánt és cukkinit, és 8 percig pirítod.',
      'Belekevered a pirospaprikát és a megmosott rizst, 1 percig forgatod, sózod, borsozod.',
      'Egy mély tepsibe vagy cserépedénybe teríted a rizses zöldséget, ráfekteted a csirkét, rá a paradicsomkarikákat, és ráöntöd a forró alaplét.',
      '180 °C-on 50–60 percig sütöd (az első 30 percben fóliával letakarva), amíg a rizs megpuhul és a teteje megpirul. Petrezselyemmel és joghurttal vagy savanyúsággal tálalod.'
    ]
  },

  // ================= LENGYEL =================
  {
    id: 'pl_pierogi', name: 'Pierogi ruskie (krumplis-túrós derelye)', cuisine: 'lengyel', country: 'PL', meal: ['ebed', 'vacsora'], time: 90, servings: 4,
    desc: 'Puha főtt tésztabatyuk krumplis-túrós-hagymás töltelékkel, a tetején pirított hagymával és tejföllel.',
    about: 'A pierogi a lengyel konyha jelképe, a „ruskie” változat a mai Nyugat-Ukrajna (Rutén-föld) vidékéről származik. Karácsonykor és vasárnaponként családostul gyúrják, és százával fagyasztják le.',
    tip: 'A töltelékhez félzsíros, száraz túrót használj, és a krumplit melegen törd össze vele: így krémes, de nem folyós.',
    ing: [{ k: 'liszt', a: '40 dkg' }, { k: 'tojas', a: '1 db' }, { k: 'krumpli', a: '50 dkg' }, { k: 'turo', a: '25 dkg' }, { k: 'hagyma', a: '2 fej' }, { k: 'vaj', a: '5 dkg' },
      { k: 'olaj', a: '2 ek' }, { k: 'tejfol', a: '2 dl tálaláshoz' }, { k: 'szalonna', a: '10 dkg (pirítva a tetejére)', opt: true }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'bőven' }],
    steps: [
      'A tésztához a lisztet egy csipet sóval, a tojással, 2 ek olajjal és kb. 2 dl langyos vízzel sima, puha tésztává gyúrod. Letakarva 30 percig pihenteted.',
      'A krumplit héjában vagy hámozva sós vízben puhára főzöd, és még melegen összetöröd a túróval.',
      'Az egyik hagymát apróra vágod, a vaj felén aranybarnára pirítod, és a töltelékhez kevered. Sózod, bőven borsozod.',
      'A tésztát lisztezett deszkán 2 mm vékonyra nyújtod, 7–8 cm-es pogácsaszaggatóval korongokat szaggatsz.',
      'Minden korong közepére egy teáskanálnyi tölteléket teszel, félholdra hajtod, és a széleit szorosan, kicsit hullámosra összecsípkeded.',
      'Lobogó sós vízben adagonként főzöd: ha feljöttek a víz tetejére, még 2 percig főznek. A maradék vajon pirított hagymával (és szalonnával) meglocsolva, tejföllel tálalod.'
    ]
  },
  {
    id: 'pl_bigos', name: 'Bigos (vadászpörkölt savanyú káposztával)', cuisine: 'lengyel', country: 'PL', meal: ['ebed', 'vacsora'], time: 180, servings: 8,
    desc: 'Savanyú és friss káposzta többféle hússal, kolbásszal, gombával és aszalt szilvával, órákig párolva.',
    about: 'A bigos a lengyel nemesség vadászlakomáinak étele volt, ma a téli ünnepek elmaradhatatlan része. Napokig melegítgetik, és azt tartják, a harmadik napon a legjobb.',
    tip: 'Ne sajnáld az időt: minél tovább párolod (és újramelegíted), annál gazdagabb lesz.',
    ing: [{ k: 'kaposzta', a: '1 kg savanyú káposzta + 50 dkg friss fejes káposzta' }, { k: 'sertes', a: '50 dkg lapocka' }, { k: 'kolbasz', a: '30 dkg füstölt' }, { k: 'szalonna', a: '15 dkg füstölt' },
      { k: 'gomba', a: '25 dkg (vagy 3 dkg szárított vargánya)' }, { k: 'hagyma', a: '2 fej' }, { k: 'paradicsomszosz', a: '2 ek sűrített paradicsom' }, { k: 'bor', a: '2 dl vörösbor', opt: true },
      { k: 'mez', a: '6–8 szem aszalt szilva (vagy 1 ek szilvalekvár)' }, { k: 'fuszerek', a: '3 babérlevél, 5 szegfűbors, 5 borókabogyó, 1 tk majoránna' }, { k: 'olaj', a: '3 ek' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A savanyú káposztát kicsit átöblíted (ha nagyon savanyú), és kinyomkodod. A friss káposztát vékonyra csíkozod.',
      'Egy nagy lábasban a kockázott szalonnát kisütöd, a zsírjában a kockára vágott sertéshúst minden oldalán megpirítod, hozzáadod az apróra vágott hagymát, és puhára párolod.',
      'Hozzáadod mindkét káposztát, a babérlevelet, a szegfűborsot, a borókát és 3 dl vizet. Fedő alatt, kis lángon 1 órát párolod.',
      'Közben a gombát felszeleteled és megpirítod, a kolbászt karikákra vágod és kicsit megpirítod. Mindkettőt a káposztához adod a borral, a sűrített paradicsommal, a felvágott aszalt szilvával és a majoránnával.',
      'Még 1–1,5 órát párolod kis lángon, időnként megkeverve; ha leragadna, kevés vizet adsz hozzá. Sózod, borsozod.',
      'Legjobb, ha egy éjszakára félreteszed, és másnap újramelegíted. Rozskenyérrel vagy főtt krumplival tálalod.'
    ]
  },
  {
    id: 'pl_barszcz', name: 'Barszcz (lengyel céklaleves)', cuisine: 'lengyel', country: 'PL', meal: ['ebed', 'vacsora'], time: 70, servings: 4,
    desc: 'Rubinpiros, kristálytiszta, édes-savanykás céklaleves, fokhagymával és majoránnával.',
    about: 'A barszcz czerwony a lengyel szenteste tizenkét fogásának egyike, ilyenkor gombás batyuval (uszka) tálalják. Hétköznap bögréből isszák, vagy főtt krumplival és tejföllel eszik.',
    tip: 'A végén ne forrald fel újra, különben a szép piros szín barnás lesz. Egy csepp citrom vagy ecet segít megtartani a színét.',
    ing: [{ k: 'cekla', a: '80 dkg' }, { k: 'repa', a: '1 db' }, { k: 'petrezselyem', a: '1 db' }, { k: 'zeller', a: '¼ gumó' }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '3 gerezd' },
      { k: 'leveskocka', a: '1,2 l zöldség- vagy húsalaplé' }, { k: 'citrom', a: '1 db (vagy 3 ek ecet)' }, { k: 'cukor', a: '1 tk' }, { k: 'fuszerek', a: '2 babérlevél, 4 szegfűbors, 1 tk majoránna' },
      { k: 'tejfol', a: 'tálaláshoz', opt: true }, { k: 'krumpli', a: '4 db főtt (tálaláshoz)', opt: true }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A céklát meghámozod, és vékony csíkokra vagy reszelőn durvára vágod. A répát, a petrezselymet és a zellert nagyobb darabokra vágod, a hagymát félbe.',
      'A zöldségeket (a cékla nélkül) az alaplében a babérlevéllel és a szegfűborssal 20 percig főzöd.',
      'Hozzáadod a céklát és a zúzott fokhagymát, és kis lángon további 25–30 percig gyöngyözteted, amíg a cékla puha.',
      'A levest leszűröd (a zöldségeket kiveszed), és belefacsarod a citromlevet, beleteszed a cukrot és a majoránnát. Sózod, borsozod: legyen enyhén édes-savanykás.',
      'Még egyszer óvatosan felmelegíted, de már nem forralod. Bögréből vagy tányérban, főtt krumplival és egy kanál tejföllel tálalod.'
    ]
  },
  {
    id: 'pl_placki', name: 'Placki ziemniaczane (lengyel krumplilepény) gombás tejföllel', cuisine: 'lengyel', country: 'PL', meal: ['ebed', 'vacsora', 'reggeli'], time: 40, servings: 4,
    desc: 'Ropogós szélű nyers krumplis lepények, mellé tejfölös-gombás mártás vagy egyszerűen tejföl.',
    about: 'A lengyel krumplilepény a tócsni rokona, de vékonyabb és ropogósabb. Lengyelországban tejföllel, cukorral, vagy pörköltszerű gulyással a tetején (placek po węgiersku, azaz „magyarosan”) is eszik.',
    tip: 'A reszelt krumpli levét öntsd le, de az alján leülepedett fehér keményítőt kaparj vissza: ez tartja össze a lepényt.',
    ing: [{ k: 'krumpli', a: '1 kg' }, { k: 'hagyma', a: '1 fej' }, { k: 'tojas', a: '2 db' }, { k: 'liszt', a: '3 ek' }, { k: 'olaj', a: 'sütéshez' }, { k: 'gomba', a: '25 dkg', opt: true },
      { k: 'tejfol', a: '3 dl' }, { k: 'zoldfuszer', a: 'kapor vagy snidling' }, { k: 'fuszerek', a: '½ tk majoránna' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A krumplit és a hagymát a reszelő finom oldalán lereszeled, és egy szűrőbe teszed 10 percre. A lecsöpögő lét egy tálban felfogod.',
      'A krumplit kinyomkodod, a tál alján leülepedett keményítőt visszakevered hozzá, majd a tojást, a lisztet, sót, borsot és a majoránnát is.',
      'Egy serpenyőben ujjnyi olajat felforrósítasz, és evőkanalanként halmozod bele a masszát, vékonyra lapítva. Oldalanként 3–4 perc alatt ropogósra sütöd.',
      'A gombás mártáshoz a felszeletelt gombát kevés olajon megpirítod, sózod, borsozod, és levéve belekevered a tejfölt és az apróra vágott kaprot.',
      'A lepényeket papírtörlőn lecsepegteted, és forrón, a gombás tejföllel tálalod.'
    ]
  },
  {
    id: 'pl_schabowy', name: 'Kotlet schabowy mizériával és újkrumplival', cuisine: 'lengyel', country: 'PL', meal: ['ebed', 'vacsora'], time: 50, servings: 4,
    desc: 'Vékonyra klopfolt, panírozott, zsírban sült sertéskaraj kapros újkrumplival és tejfölös uborkasalátával.',
    about: 'Lengyelország vasárnapi ebédje: a „schabowy” a rántott szelet lengyel testvére, szinte minden családban hetente asztalra kerül. Nem létezik nélküle mizéria, a tejfölös uborkasaláta.',
    tip: 'Sütéskor rázd a serpenyőt, hogy a forró zsír a szelet tetejére is felcsapjon: így „hullámos”, levegős lesz a bunda.',
    ing: [{ k: 'sertes', a: '4 szelet karaj (csont nélkül)' }, { k: 'tojas', a: '2 db' }, { k: 'liszt', a: '5 dkg' }, { k: 'zsemlemorzsa', a: '15 dkg' }, { k: 'zsir', a: '15 dkg (vagy olaj)' },
      { k: 'krumpli', a: '80 dkg újkrumpli' }, { k: 'uborka', a: '2 db' }, { k: 'tejfol', a: '2 dl' }, { k: 'zoldfuszer', a: '1 csokor kapor' }, { k: 'vaj', a: '2 dkg' }, { k: 'citrom', a: '½ db' },
      { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A mizériához az uborkát vékonyra szeleteled, megsózod, és 15 percig állni hagyod. Kinyomkodod, összekevered a tejföllel, egy kevés citromlével, borssal és a kapor felével. Hűtőbe teszed.',
      'Az újkrumplit héjában sós vízben puhára főzöd, leszűröd, és a vajjal és a maradék kaporral összeforgatod.',
      'A karajszeleteket fólia között 5–6 mm vékonyra kiklopfolod, sózod, borsozod.',
      'Lisztbe, felvert tojásba, majd morzsába forgatod őket.',
      'Egy nagy serpenyőben a zsírt felforrósítod, és a szeleteket oldalanként 3–4 perc alatt aranybarnára sütöd, közben a serpenyőt rázogatva.',
      'Papírtörlőn lecsepegteted, és a kapros újkrumplival, mizériával tálalod.'
    ]
  },
  {
    id: 'pl_zrazy', name: 'Zrazy (lengyel töltött marhatekercs)', cuisine: 'lengyel', country: 'PL', meal: ['ebed', 'vacsora'], time: 130, servings: 4,
    desc: 'Vékony marhaszeletek mustárral, szalonnával, savanyú uborkával és hagymával feltekerve, sűrű szaftban párolva.',
    about: 'A zrazy a lengyel nemesi konyha ünnepi étele, már a 16. században, Jagelló Anna királyné idején is ismert volt. Hajdinával vagy krumplipürével és céklasalátával tálalják.',
    tip: 'A tekercseket fogpiszkálóval vagy konyhai zsineggel rögzítsd, és tálalás előtt ne felejtsd el kivenni.',
    ing: [{ k: 'marha', a: '80 dkg felsál, 8 vékony szelet' }, { k: 'szalonna', a: '10 dkg füstölt, vékony szeletek' }, { k: 'uborka', a: '3 db csemegeuborka' }, { k: 'hagyma', a: '2 fej' }, { k: 'mustar', a: '3 ek' },
      { k: 'liszt', a: '3 ek' }, { k: 'leveskocka', a: '5 dl alaplé' }, { k: 'tejfol', a: '1 dl', opt: true }, { k: 'olaj', a: '4 ek' }, { k: 'fuszerek', a: '2 babérlevél, 4 szegfűbors' },
      { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A marhaszeleteket fólia között vékonyra klopfolod, sózod, borsozod, és mindegyiket vékonyan megkened mustárral.',
      'Mindegyikre teszel egy szelet szalonnát, egy negyed hosszába vágott uborkát és néhány szelet hagymát, majd szorosan feltekered, és fogpiszkálóval rögzíted.',
      'A tekercseket lisztbe forgatod, és forró olajon minden oldalukon barnára sütöd.',
      'A serpenyőben maradt olajon a maradék hagymát megpárolod, a tekercseket visszateszed, felöntöd az alaplével, és hozzáadod a babérlevelet és a szegfűborsot.',
      'Fedő alatt, kis lángon 1,5 órát párolod, amíg a hús puha. Ha kell, kevés vizet pótolsz.',
      'A szaftot (ha szeretnéd) egy kevés tejföllel és liszttel elkevered és besűríted. Krumplipürével vagy kölessel, céklasalátával tálalod.'
    ]
  },

  // ================= HORVÁT =================
  {
    id: 'hr_mlinci', name: 'Sült csirke mlincivel (zagorjei lepénytészta)', cuisine: 'horvat', country: 'HR', meal: ['ebed', 'vacsora'], time: 120, servings: 4,
    desc: 'Ropogósra sült csirkecomb, alatta a sült hús zsírjában megforgatott, tört házi lepénytészta.',
    about: 'A mlinci a Zagorje-vidék vasárnapi ebédje: vékony, szárazra sütött lepényt tördelnek, leforrázzák, és a sült pulyka vagy liba zsiradékában forgatják meg. Egyszerű, mégis a horvátok egyik legkedvesebb étele.',
    tip: 'Ha nincs időd lepényt sütni, a szárazra sütött tortilla vagy réteslap is működik végszükség esetén.',
    ing: [{ k: 'csirkecomb', a: '4 egész comb' }, { k: 'liszt', a: '30 dkg' }, { k: 'tojas', a: '1 db', opt: true }, { k: 'zsir', a: '3 ek (vagy vaj)' }, { k: 'fokhagyma', a: '3 gerezd' },
      { k: 'leveskocka', a: '3 dl forró alaplé' }, { k: 'orolt_paprika', a: '1 tk' }, { k: 'fuszerek', a: '1 tk rozmaring vagy majoránna' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A csirkecombokat sóval, borssal, pirospaprikával, zúzott fokhagymával és a zsír felével bedörzsölöd, tepsibe teszed, és 190 °C-on 50–60 perc alatt ropogósra sütöd, közben a levével locsolgatod.',
      'A mlincihez a lisztet egy csipet sóval, a tojással és annyi langyos vízzel (kb. 1,5 dl) gyúrod, hogy sima, rugalmas tésztát kapj. 15 percig pihenteted.',
      'Négy részre osztod, és mindegyiket papírvékonyra, nagy lapokra nyújtod.',
      'A lapokat egyenként száraz serpenyőben vagy a sütő aljában, sütőpapíron 3–4 percig sütöd, amíg kemény és foltosan aranyszínű. Hagyod kihűlni.',
      'Tálalás előtt a lapokat tenyérnyi darabokra töröd, és leöntöd a forró, enyhén sós alaplével. 2–3 perc múlva leszűröd.',
      'A puha tésztadarabokat a csirke alatti tepsiben a sült zsírral és szafttal összeforgatod, és 10 percre visszateszed a sütőbe. A csirkével tálalod.'
    ]
  },
  {
    id: 'hr_fuzi', name: 'Isztriai fuži csirkeraguval', cuisine: 'horvat', country: 'HR', meal: ['ebed', 'vacsora'], time: 90, servings: 4,
    desc: 'Házi, csőszerűre tekert isztriai tészta borban, paradicsomban lassan főtt csirkeraguval, parmezánnal.',
    about: 'Az Isztria-félszigeten az olasz és horvát konyha összefonódik. A fuži kézzel tekert tésztája az isztriai vasárnapok jelképe; szarvasgombával vagy fahéjas, szegfűszeges csirke-, illetve vadraguval eszik.',
    tip: 'Ha nincs időd tésztát gyúrni, a penne vagy a garganelli teljesen jó helyettesítő.',
    ing: [{ k: 'liszt', a: '40 dkg (vagy 50 dkg bolti penne)' }, { k: 'tojas', a: '4 db' }, { k: 'csirkecomb', a: '80 dkg felső comb, csont nélkül' }, { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '2 gerezd' },
      { k: 'repa', a: '1 db' }, { k: 'bor', a: '1,5 dl fehérbor' }, { k: 'paradicsomszosz', a: '4 dl passata' }, { k: 'sajt', a: '5 dkg reszelt parmezán' }, { k: 'olaj', a: '4 ek olívaolaj' },
      { k: 'fuszerek', a: '2 szegfűszeg, 1 kis darab fahéjrúd, 1 babérlevél, rozmaring' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A tésztához a lisztet a tojásokkal, egy csipet sóval és 1 ek olajjal sima, kemény tésztává gyúrod. Fóliában 30 percig pihenteted.',
      'A ragu: a csirkét kisebb darabokra vágod, sózod, borsozod, és az olajon minden oldalát megpirítod. Hozzáadod az apróra vágott hagymát, fokhagymát és a reszelt répát, és 5 percig párolod.',
      'Felöntöd a borral, elforralod, hozzáadod a passatát, a szegfűszeget, a fahéjat, a babérlevelet és a rozmaringot. Fedő alatt, kis lángon 45–60 percig főzöd, amíg a hús omlós és a szaft sűrű.',
      'A tésztát 2 mm vékonyra nyújtod, 4×4 cm-es négyzetekre vágod. Mindegyiket átlósan egy fakanál nyelére tekered, a két csúcsot összenyomod, és lehúzod.',
      'Bő, sós vízben 3–4 perc alatt kifőzöd (bolti tésztát a csomagolás szerint), leszűröd.',
      'A fahéjat és a szegfűszeget kiveszed a raguból, összeforgatod a tésztával, és bőven megszórva parmezánnal tálalod.'
    ]
  },
  {
    id: 'hr_pasticada', name: 'Pašticada (dalmát boros-aszalt szilvás marhaszelet)', cuisine: 'horvat', country: 'HR', meal: ['ebed', 'vacsora'], time: 240, servings: 6,
    desc: 'Ecetben pácolt, szalonnával tűzdelt marhahús, borban, aszalt szilvával és zöldségekkel órákig párolva, édeskés szafttal.',
    about: 'Dalmácia ünnepi étele, főleg lakodalmakon és nagyobb családi ünnepeken készül, Splitben pedig szent étel. A húst egy egész éjszakára ecetbe teszik, és gnocchival tálalják.',
    tip: 'A szaftot a végén turmixold le a zöldségekkel együtt: így lesz sűrű, fényes, liszt nélkül.',
    ing: [{ k: 'marha', a: '1,2 kg felsál vagy fartő, egy darabban' }, { k: 'ecet', a: '3 dl borecet' }, { k: 'szalonna', a: '10 dkg' }, { k: 'fokhagyma', a: '5 gerezd' }, { k: 'hagyma', a: '2 fej' },
      { k: 'repa', a: '2 db' }, { k: 'petrezselyem', a: '1 db' }, { k: 'bor', a: '3 dl vörösbor' }, { k: 'mez', a: '10 szem aszalt szilva' }, { k: 'paradicsomszosz', a: '2 ek sűrített paradicsom' },
      { k: 'olaj', a: '4 ek olívaolaj' }, { k: 'fuszerek', a: '3 szegfűszeg, 1 tk szerecsendió, 2 babérlevél, rozmaring' }, { k: 'teszta', a: 'gnocchi tálaláshoz', opt: true }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'Előző este a húst egy késsel több helyen mélyen beszúrod, és a nyílásokba szalonnacsíkokat és fokhagymagerezd-darabokat tűzdelsz. Ecettel és kevés vízzel leöntöd, és egy éjszakára hűtőbe teszed.',
      'Másnap kiveszed az ecetből, szárazra törlöd, sózod, borsozod, és egy vastag aljú lábasban az olajon minden oldalát barnára sütöd. Kiveszed.',
      'Az olajon a felaprított hagymát, répát és petrezselymet 10 percig pirítod, hozzáadod a sűrített paradicsomot, a szilvát és a fűszereket.',
      'Visszateszed a húst, felöntöd a borral és annyi vízzel, hogy félig ellepje. Fedő alatt, nagyon kis lángon 3 órát párolod, időnként megforgatva.',
      'A húst kiveszed, a szaftot (a babérlevél nélkül) botmixerrel simára turmixolod. Ha kell, beforralod; legyen sűrű és édeskés-savanykás.',
      'A húst ujjnyi szeletekre vágod, visszateszed a szaftba, és gnocchival vagy széles metélttel tálalod.'
    ]
  },
  {
    id: 'hr_brudet', name: 'Brudet (dalmát halpaprikás) puliszkával', cuisine: 'horvat', country: 'HR', meal: ['ebed', 'vacsora'], time: 60, servings: 4,
    desc: 'Többféle hal sűrű, paradicsomos-boros, ecetes szószban, sosem kevergetve, csak rázogatva, mellé puliszka.',
    about: 'A brudet a dalmát halászok étele, a fogás maradékából készült a hajón. Fő szabálya, hogy keverni tilos, csak a lábast rázzák, hogy a hal egyben maradjon.',
    tip: 'Használj legalább kétféle halat, egy fehér, omlósabbat és egy tömörebbet: így lesz igazán ízes.',
    ing: [{ k: 'hal', a: '1 kg vegyes (tőkehal, harcsa, ponty vagy tengeri hal), szeletek' }, { k: 'hagyma', a: '3 fej' }, { k: 'fokhagyma', a: '4 gerezd' }, { k: 'paradicsomszosz', a: '3 dl passata + 1 ek sűrített' },
      { k: 'bor', a: '1,5 dl fehérbor' }, { k: 'ecet', a: '2 ek borecet' }, { k: 'olaj', a: '1 dl olívaolaj' }, { k: 'zoldfuszer', a: 'petrezselyem' }, { k: 'kukoricadara', a: '25 dkg (puliszkához)' },
      { k: 'fuszerek', a: '1 babérlevél' }, { k: 'chilipaprika', a: '1 db', opt: true }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A halszeleteket besózod, és 15 percig hűtőben állni hagyod.',
      'Egy széles lábasban az olívaolajon a vékonyra vágott hagymát 10 perc alatt puhára párolod, a végén hozzáadod a fokhagymát és a chilit.',
      'Hozzáadod a sűrített paradicsomot, a passatát, a bort, az ecetet, a babérlevelet és 2 dl vizet, és 10 percig főzöd.',
      'Belefekteted a halszeleteket, és fedő nélkül, kis lángon 20–25 percig főzöd. Közben NE keverd, csak a lábast rázogasd néha körkörösen.',
      'A puliszkához 1 liter sós vizet felforralsz, folyamatos keverés mellett belepergeted a kukoricadarát, és kis lángon 15–20 percig kevergetve sűrűre főzöd.',
      'A brudetet petrezselyemmel megszórva, a puliszkával tálalod.'
    ]
  },
  {
    id: 'hr_strukli', name: 'Zagorjei štrukli (sütőben sült túrós batyu)', cuisine: 'horvat', country: 'HR', meal: ['ebed', 'vacsora', 'desszert'], time: 80, servings: 6,
    desc: 'Vékony nyújtott tésztába tekert tojásos-tejfölös túró, kifőzve, majd tejszínnel leöntve sütőben megsütve.',
    about: 'A štrukli Zágráb és a Zagorje-vidék büszkesége, az UNESCO nemzeti örökségi listáján is szerepel. Lehet édes és sós; a zágrábi vendéglőkben tejszínnel sütve, aranyló tetővel hozzák ki.',
    tip: 'Sósan levessel, édesen porcukorral és vaníliával is felséges.',
    ing: [{ k: 'liszt', a: '30 dkg' }, { k: 'tojas', a: '3 db' }, { k: 'turo', a: '50 dkg' }, { k: 'tejfol', a: '2 dl' }, { k: 'tejszin', a: '3 dl' }, { k: 'vaj', a: '5 dkg' },
      { k: 'olaj', a: '2 ek' }, { k: 'so', a: '1 tk' }],
    steps: [
      'A lisztet egy csipet sóval, az olajjal és kb. 1,7 dl langyos vízzel puha, rugalmas tésztává gyúrod. Olajjal megkenve, letakarva 30 percig pihenteted.',
      'A töltelékhez a túrót villával összetöröd a 3 tojással, a tejföl felével és sóval.',
      'Egy lisztezett abroszon a tésztát papírvékonyra nyújtod, majd kézfejjel óvatosan még tovább húzod (mint a rétest). A vastagabb széleket levágod.',
      'Az egyik hosszanti szélére egy csíkban rákened a tölteléket, és az abrosz segítségével feltekered. A tekercset egy tányér szélével 8–10 cm-es darabokra „vágod”, hogy a szélek összenyomódjanak.',
      'Lobogó sós vízben 10 percig főzöd a batyukat, majd kiszeded.',
      'Kivajazott tepsibe teszed őket, leöntöd a tejszín és a maradék tejföl keverékével, vajdarabkákat szórsz rá, és 200 °C-on 25–30 percig sütöd, amíg a teteje aranyszínű.'
    ]
  },

  // ================= OLASZ (klasszikusok) =================
  {
    id: 'it_cacio_pepe', name: 'Cacio e pepe (borsos-sajtos római spagetti)', cuisine: 'olasz', country: 'IT', meal: ['ebed', 'vacsora'], time: 20, servings: 2,
    desc: 'Három hozzávaló: tészta, pecorino és frissen tört bors, a tészta keményítős vizével krémes szósszá dolgozva.',
    about: 'Az ókori római pásztorok étele: a hegyekbe vihető száraz tészta, érlelt juhsajt és bors nem romlott meg. Rómában ma is az egyik legnépszerűbb trattoria-fogás, és talán a legnehezebb is, mert a sajt könnyen csomósodik.',
    tip: 'A sajtot a tészta vizével előre krémesítsd egy tálban (langyos legyen, ne forró), és a tűzről levéve keverd össze a tésztával.',
    ing: [{ k: 'teszta', a: '20 dkg spagetti vagy tonnarelli' }, { k: 'sajt', a: '10 dkg pecorino romano (vagy fele parmezán), finomra reszelve' }, { k: 'bors', a: '2 tk frissen tört fekete' }, { k: 'so', a: 'a főzővízhez' }],
    steps: [
      'A tésztát feleannyi sós vízben főzöd, mint szokásosan (így a vize keményítősebb lesz), és 2 perccel a megadott idő előtt kiveszed.',
      'Közben egy száraz serpenyőben a frissen tört borsot fél percig pirítod, hogy illatos legyen, majd hozzáöntesz egy merőkanálnyi tésztafőző vizet.',
      'A finomra reszelt sajtot egy tálban 3–4 ek langyos (nem forró!) tésztavízzel sűrű, krémes pasztává kevered.',
      'A tésztát a borsos vízbe teszed, és 1–2 percig forgatva készre főzöd. Levéve a tűzről hagyod fél percig hűlni.',
      'Hozzáadod a sajtkrémet, és gyorsan, erőteljesen forgatod-rázod, közben apránként egy kevés tésztavizet adva hozzá, amíg selymes, fényes szósz lesz. Azonnal tálalod, még egy kevés borssal és sajttal.'
    ]
  },
  {
    id: 'it_parmigiana', name: 'Parmigiana di melanzane (sajtos rakott padlizsán)', cuisine: 'olasz', country: 'IT', meal: ['ebed', 'vacsora'], time: 100, servings: 6,
    desc: 'Sült padlizsánszeletek, bazsalikomos paradicsomszósz, mozzarella és parmezán rétegekben, sütőben összesütve.',
    about: 'Dél-Olaszország, főleg Szicília és Nápoly vasárnapi étele. A nevéről sokan Parmára gondolnak, de valószínűleg a szicíliai „parmiciana” (zsalugáter léceihez hasonló réteges) szóból ered.',
    tip: 'A padlizsánt süsd meg sütőben olajjal megkenve, így könnyebb és kevésbé olajos, mint bő olajban sütve.',
    ing: [{ k: 'padlizsan', a: '3 db (kb. 1,2 kg)' }, { k: 'paradicsomszosz', a: '7 dl passata' }, { k: 'sajt', a: '25 dkg mozzarella + 8 dkg parmezán' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'hagyma', a: '½ fej', opt: true },
      { k: 'zoldfuszer', a: '1 csokor friss bazsalikom' }, { k: 'olaj', a: '1 dl olívaolaj' }, { k: 'cukor', a: 'csipet' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A padlizsánt fél centis szeletekre vágod, megsózod, és 30 percig szűrőben állni hagyod. Leöblíted, és alaposan szárazra törlöd.',
      'A szeleteket mindkét oldalukon megkened olívaolajjal, tepsiben 200 °C-on 20 perc alatt aranyszínűre sütöd, félidőben megfordítva.',
      'Közben 2 ek olajon a fokhagymát (és a hagymát) megpárolod, hozzáadod a passatát, egy csipet sót és cukrot, és 20 percig főzöd. A végén beletépkedsz néhány bazsalikomlevelet.',
      'Egy tűzálló tál aljára egy kevés szószt kanalazol, rá egy réteg padlizsán, szósz, szeletelt mozzarella, reszelt parmezán és bazsalikom. A rétegeket 3–4-szer megismétled; a tetejére szósz és bőven parmezán kerül.',
      '190 °C-on 30–35 percig sütöd, amíg a teteje buborékos és pirult.',
      'Legalább 20 percig pihenteted, mielőtt felszeleteled; langyosan még jobb.'
    ]
  },
  {
    id: 'it_ossobuco', name: 'Ossobuco gremolatával', cuisine: 'olasz', country: 'IT', meal: ['ebed', 'vacsora'], time: 150, servings: 4,
    desc: 'Velős csontos marhalábszár-szeletek borban és zöldségekben omlósra párolva, citromhéjas-fokhagymás petrezselyemmel.',
    about: 'Milánói klasszikus, a neve „lyukas csontot” jelent, a velő miatt, ami a csont közepében van, és ami az étel legfinomabb része. Hagyományosan sáfrányos rizottóval tálalják.',
    tip: 'A szeletek szélén a hártyát vágd be 2–3 helyen, hogy sütéskor ne görbüljenek fel.',
    ing: [{ k: 'marha', a: '4 szelet lábszár csonttal (ossobuco), kb. 1,2 kg' }, { k: 'liszt', a: '3 ek' }, { k: 'hagyma', a: '1 fej' }, { k: 'repa', a: '1 db' }, { k: 'zeller', a: '1 szár vagy ¼ gumó' },
      { k: 'fokhagyma', a: '2 gerezd' }, { k: 'bor', a: '2 dl száraz fehérbor' }, { k: 'paradicsomszosz', a: '2 dl passata' }, { k: 'leveskocka', a: '3 dl alaplé' }, { k: 'vaj', a: '3 dkg' }, { k: 'olaj', a: '3 ek' },
      { k: 'citrom', a: '1 db (a héja)' }, { k: 'zoldfuszer', a: '1 csokor petrezselyem' }, { k: 'fuszerek', a: '1 babérlevél, kakukkfű' }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A hússzeleteket sózod, borsozod, és lisztbe forgatod.',
      'Egy széles, vastag aljú lábasban a vajat és az olajat felforrósítod, és a húst mindkét oldalán szép barnára sütöd. Kiveszed.',
      'A zsiradékban a nagyon apróra vágott hagymát, répát és zellert 8 percig párolod, hozzáadod az egyik gerezd fokhagymát.',
      'Felöntöd a borral, felkaparod a lábas alját, majd hozzáadod a passatát, az alaplét, a babérlevelet és a kakukkfüvet. Visszafekteted a húsokat egy rétegben (a velő ne essen ki).',
      'Fedő alatt, kis lángon 1,5–2 órát párolod, amíg a hús magától elválik a csonttól. Ha a szaft túl híg, a végén fedő nélkül beforralod.',
      'A gremolatához finomra vágod a petrezselymet, a maradék fokhagymát, és hozzáreszeled a citrom héját. Tálaláskor a hús tetejére szórod. Rizottóval vagy krumplipürével kínálod.'
    ]
  },
  {
    id: 'it_saltimbocca', name: 'Saltimbocca alla romana (sonkás-zsályás szelet)', cuisine: 'olasz', country: 'IT', meal: ['ebed', 'vacsora'], time: 25, servings: 4,
    desc: 'Vékony hússzeletek pármai sonkával és zsályalevéllel, vajban kisütve, fehérboros mártással.',
    about: 'Neve azt jelenti: „beugrik a szádba”, olyan gyorsan elkészül és elfogy. Rómában borjúból készítik, de pulykamellből vagy sertésszűzből is kiváló.',
    tip: 'A sonkát és a zsályát fogpiszkálóval tűzd a húsra, és a sonkás oldalát süsd először: ropogós lesz.',
    ing: [{ k: 'csirkemell', a: '50 dkg (vagy borjú, pulyka, sertésszűz), 8 vékony szelet' }, { k: 'sonka', a: '8 szelet pármai sonka' }, { k: 'zoldfuszer', a: '8 friss zsályalevél' }, { k: 'liszt', a: '2 ek' },
      { k: 'vaj', a: '4 dkg' }, { k: 'olaj', a: '1 ek' }, { k: 'bor', a: '1 dl száraz fehérbor' }, { k: 'citrom', a: '½ db', opt: true }, { k: 'so', a: 'csipet' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A hússzeleteket fólia között vékonyra kiklopfolod, enyhén sózod (a sonka sós) és borsozod.',
      'Mindegyikre egy szelet sonkát és egy zsályalevelet teszel, és egy fogpiszkálóval átszúrva rögzíted.',
      'A szeletek alját vékonyan belisztezed.',
      'Egy nagy serpenyőben a vaj felét és az olajat felhevíted, és a szeleteket először a sonkás felükkel lefelé 1–2 percig, majd a másik oldalukon 1–2 percig sütöd. Kiveszed és melegen tartod.',
      'A serpenyőbe öntöd a bort, felkaparod az alját, 1 percig forralod, majd a tűzről levéve belekevered a maradék hideg vajat, hogy fényes mártás legyen.',
      'A húsra öntöd, és a fogpiszkálók eltávolítása után azonnal tálalod, sült krumplival vagy salátával.'
    ]
  },

  // ================= SPANYOL (klasszikusok) =================
  {
    id: 'es_fabada', name: 'Fabada asturiana (asztúriai babos)', cuisine: 'spanyol', country: 'ES', meal: ['ebed', 'vacsora'], time: 180, servings: 6,
    desc: 'Krémesre főtt nagyszemű fehérbab chorizóval, véres hurkával és szalonnával, sáfrányos levében.',
    about: 'Asztúria, Spanyolország esős, zöld északi tartományának téli étele. A bab ott külön eredetvédett fajta (faba), és a szakácsok esküsznek rá, hogy a fabadát soha nem szabad kanállal megkeverni, csak a fazekat rázni.',
    tip: 'Főzés közben háromszor „ijeszd meg” a babot egy kevés hideg vízzel: így nem reped szét a héja.',
    ing: [{ k: 'bab', a: '50 dkg nagyszemű fehérbab' }, { k: 'kolbasz', a: '25 dkg chorizo (vagy csípős füstölt kolbász)' }, { k: 'sonka', a: '1 db véres hurka (morcilla)', opt: true }, { k: 'szalonna', a: '20 dkg füstölt, egy darabban' },
      { k: 'hagyma', a: '1 fej' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'orolt_paprika', a: '1 tk füstölt' }, { k: 'fuszerek', a: 'egy csipet sáfrány, 1 babérlevél' }, { k: 'so', a: 'ízlés szerint' }],
    steps: [
      'A babot egy éjszakára bő vízbe áztatod.',
      'Egy nagy lábasba teszed a leszűrt babot, ráteszed az egész szalonnát, kolbászt (és hurkát), az egész hagymát, a fokhagymát és a babérlevelet. Annyi hideg vízzel öntöd fel, hogy két ujjnyira ellepje.',
      'Lassan felforralod, a habot leszeded, majd nagyon kis lángon, fedő alatt 2–2,5 órát főzöd. Közben 2–3-szor egy kevés hideg vizet öntesz hozzá, és csak a lábast rázod meg, nem kevered.',
      'A sáfrányt egy kevés forró lében feloldod, és a pirospaprikával együtt a babhoz adod félidőben.',
      'A végén sózod, kiveszed a hagymát, a húsokat felszeleteled, és visszateszed vagy külön tálon kínálod. A bab legyen krémes, sűrű levű. Kenyérrel tálalod.'
    ]
  },
  {
    id: 'es_pisto', name: 'Pisto manchego tükörtojással', cuisine: 'spanyol', country: 'ES', meal: ['ebed', 'vacsora', 'reggeli'], time: 60, servings: 4,
    desc: 'Lassan, olívaolajban puhára párolt paprikás-cukkinis-paradicsomos zöldségragu, a tetején folyós tükörtojás.',
    about: 'A pisto La Mancha (Don Quijote vidékének) parasztétele, a spanyol lecsó vagy ratatouille. Egyszerű, de az olívaolajban lassan összeesett zöldségektől édes és mély ízű.',
    tip: 'Egyenként add hozzá a zöldségeket, a keményebbekkel kezdve: így mind egyformán puha lesz, de nem fő szét.',
    ing: [{ k: 'paprika', a: '2 db (1 piros, 1 zöld)' }, { k: 'cukkini', a: '2 db' }, { k: 'hagyma', a: '2 fej' }, { k: 'fokhagyma', a: '2 gerezd' }, { k: 'paradicsom', a: '6 db érett (vagy 5 dl passata)' },
      { k: 'tojas', a: '4 db' }, { k: 'olaj', a: '1 dl olívaolaj' }, { k: 'cukor', a: '1 tk' }, { k: 'kenyer', a: 'tálaláshoz', opt: true }, { k: 'so', a: 'ízlés szerint' }, { k: 'bors', a: 'ízlés szerint' }],
    steps: [
      'A hagymát, a paprikát és a cukkinit 1 cm-es kockákra vágod. A paradicsomot lereszeled (a héja a kezedben marad).',
      'Egy széles serpenyőben az olívaolajon a hagymát 10 percig puhára párolod, majd hozzáadod a fokhagymát és a paprikát, és további 10 percig párolod.',
      'Hozzáadod a cukkinit, és még 10 percig párolod, amíg összeesik.',
      'Beleteszed a paradicsomot, a cukrot, sót, borsot, és kis lángon 20–25 percig főzöd, amíg sűrű, lekvárszerű lesz.',
      'Közben négy tükörtojást sütsz, hogy a sárgája folyós maradjon.',
      'A pistót tányérokra szeded, mindegyik tetejére egy tükörtojás kerül. Ropogós kenyérrel tálalod.'
    ]
  },
  {
    id: 'es_croquetas', name: 'Croquetas de jamón (sonkás krokett)', cuisine: 'spanyol', country: 'ES', meal: ['ebed', 'vacsora'], time: 90, servings: 6,
    desc: 'Ropogós bundában szinte folyós, sonkás besamelkrém: minden spanyol tapasbár alapja.',
    about: 'A krokett francia eredetű, de a spanyolok tették a magukévá: a maradék sonkából és csirkéből háziasszonyok generációi sütöttek krokettet. A jó krokett belseje annyira krémes, hogy épphogy megtartja a formáját.',
    tip: 'A masszát legalább 4 órára (vagy egy éjszakára) tedd hűtőbe, csak így lehet formázni.',
    ing: [{ k: 'sonka', a: '15 dkg serrano (vagy jó minőségű füstölt sonka)' }, { k: 'vaj', a: '6 dkg' }, { k: 'liszt', a: '9 dkg + forgatáshoz' }, { k: 'tej', a: '7 dl' }, { k: 'hagyma', a: '½ fej' },
      { k: 'tojas', a: '2 db' }, { k: 'zsemlemorzsa', a: '15 dkg' }, { k: 'olaj', a: 'bő olaj sütéshez' }, { k: 'fuszerek', a: 'szerecsendió' }, { k: 'so', a: 'csipet' }],
    steps: [
      'A sonkát nagyon apróra vágod. A hagymát finomra vágod, és a vajon 5 percig puhára párolod, majd hozzáadod a sonkát, és 1 percig együtt pirítod.',
      'Rászórod a lisztet, és 2 percig folyamatosan kevergetve pirítod, hogy ne legyen nyers íze.',
      'Apránként, folyamatos keverés mellett hozzáadod a meleg tejet, és kis lángon 10–12 percig főzöd, amíg sűrű, a lábas falától elváló masszát kapsz. Szerecsendióval ízesíted, és csak óvatosan sózod.',
      'Egy tálba teszed, a felszínére közvetlenül fóliát nyomsz, és kihűlés után legalább 4 órára hűtőbe teszed.',
      'Két kanállal vagy olajos kézzel kis hengereket formázol, majd lisztbe, felvert tojásba és zsemlemorzsába forgatod őket.',
      'Bő, 180 °C-os olajban adagonként 2 perc alatt aranybarnára sütöd. Papírtörlőn lecsepegteted, és forrón tálalod.'
    ]
  }
]);

App.HARD_RECIPES = (App.HARD_RECIPES || []).concat(['gr_muszaka', 'gr_pastitsio', 'pt_pastel_nata', 'hr_mlinci', 'hr_fuzi', 'hr_pasticada', 'hr_strukli', 'pl_pierogi', 'es_croquetas', 'rs_karadjordjeva', 'it_cacio_pepe', 'it_ossobuco']);
