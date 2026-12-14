// Hűtő app – V7.3: „Részletes” mód a főzés módban
// A lépés szövegében előforduló fogásokat kezdőknek is érthetően elmagyarázza: milyen láng, mennyi ideig,
// és főleg: honnan tudod, hogy kész. Nem recept-specifikus, ezért minden (új) receptnél működik.
// App.cookDetails(lépésSzöveg, recept) → [{ t: cím, x: magyarázat }] (legfeljebb 3, a fontosabbak elöl)
(function () {
  'use strict';
  function fold(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

  // sorrend = fontosság; az ékezet nélküli, kisbetűs szövegen keresünk
  const D = [
    // --- zsiradék, hagyma, pirítás ---
    { re: /rantas/, t: 'Rántás', x: 'A zsiradékot közepes lángon felolvasztod, rászórod a lisztet, és fakanállal 1–2 percig folyamatosan kevered. Világos rántásnál csak addig, amíg a liszt illata megjelenik, de nem barnul. Utána hideg folyadékot adsz hozzá kis adagokban, és simára kevered, így nem lesz csomós.' },
    { re: /uvegesre/, t: 'Üvegesre párolás', x: 'Közepes lángon, időnként megkeverve 3–5 perc. Akkor jó, ha a hagyma áttetsző és puha, de a széle még nem barnul. Ha barnulni kezd, vedd lejjebb a lángot.' },
    { re: /(aranybarna|aranysarga|pirosra|ropogosra)/, t: 'Aranybarnára', x: 'Ne kavard túl sűrűn: hagyd, hogy az alja színt kapjon, csak akkor fordítsd. Akkor jó, ha egyenletes, mézszínű a felülete és kellemes, pirított illata van. Ha füstöl a zsiradék, túl erős a láng.' },
    { re: /(felforrosit|forro olaj|olajat (jol )?felhevit|serpenyot (jol )?felhevit|erosen felhevit)/, t: 'Forró zsiradék', x: 'Közepesen erős lángon 1–2 percig melegíted. Akkor elég forró, ha az olaj fénylik és könnyen szétfolyik, vagy egy fakanál nyelét belemártva apró buborékok jönnek fel mellette. Ha füstöl, túl forró: vedd le egy pillanatra.' },
    { re: /(pirospaprik)/, t: 'Pirospaprika', x: 'Mindig a tűzről levéve keverd a zsiradékhoz, és utána gyorsan önts rá folyadékot. A forró olajon pár másodperc alatt megég, megkeseredik és barna lesz.' },
    { re: /(fokhagym)/, t: 'Fokhagyma', x: 'Nagyon hamar megég, ezért a hagyma után, csak fél–egy percre tedd a serpenyőbe, és közben keverd. Ha megbarnul, keserű lesz.' },
    { re: /(karamell)/, t: 'Karamellizálás', x: 'A cukrot keverés nélkül hagyd megolvadni, legfeljebb a lábast forgasd. Amint aranybarna, jöhet a többi hozzávaló. Pár másodperc alatt megég, és akkor keserű.' },
    { re: /(dinsztel)/, t: 'Dinsztelés', x: 'Kevés zsiradékon, közepes vagy kisebb lángon, gyakran kevergetve puhítod, sokszor fedő alatt. Nem pirul, csak megpuhul és kiadja a levét.' },
    { re: /(hirtelen|kevergetve (piri|sut)|wok)/, t: 'Hirtelen sütés', x: 'Erős lángon, folyamatos kevergetéssel, rövid ideig sütöd. Minden legyen előre felvágva, mert nincs idő menet közben vágni. Ne zsúfold tele a serpenyőt, inkább adagokban süsd, különben a hús nem pirul, hanem a saját levében fő.' },
    { re: /(korbepirit|korbesut|minden oldal)/, t: 'Körbepirítás', x: 'Erős lángon, a darabokat egymás mellé, ne egymásra rakd. Hagyd az egyik oldalát 2–3 percig színt kapni, csak akkor fordítsd. Ha leragad, még nem kész: ha megpirult, magától elválik.' },
    { re: /(rantott|panir|morzsaba|lisztbe, (felvert )?tojasba)/, t: 'Panírozás', x: 'Liszt, felvert tojás, zsemlemorzsa sorrendben forgatod meg, a morzsát kicsit rá is nyomkodod. Az egyik kezed maradjon „száraz” (liszt, morzsa), a másik „vizes” (tojás), így nem ragad össze minden.' },
    { re: /(bo olajban|bo zsirban|olajban kisut|olajban sut)/, t: 'Bő olajban sütés', x: 'Az olaj legalább 2–3 ujjnyi legyen, és közepesen erős lángon melegítsd. Próbáld ki egy kis darabbal: ha azonnal pezsegni kezd körülötte, jó. Egyszerre csak néhány darabot tegyél bele, és papírtörlőn csepegtesd le.' },
    // --- főzés vízben ---
    { re: /(lobogo|lobogva)/, t: 'Lobogó víz', x: 'A víz erősen, nagy buborékokkal forr, a keverés sem állítja meg. Tésztához literenként kb. 1 teáskanál sót tegyél bele.' },
    { re: /(gyongyoztet|kis langon (fo|tovabb)|takarekl|lassu tuz|lassan fo)/, t: 'Kis lángon főzés', x: 'A lángot annyira veszed vissza, hogy a felszínen csak egy-egy apró buborék jöjjön fel. Így a hús megpuhul, de nem lesz rágós, és a leves is tiszta marad.' },
    { re: /(felforral|forrald|forralod|forrasig|forrni kezd|felforr)/, t: 'Forralás', x: 'Erős lángon addig melegíted, amíg az egész felszín buborékokkal vet fel. Utána általában lejjebb veszed a lángot, hogy ne fusson ki.' },
    { re: /(osszeforral|meg egyszer felforral|egyet forr)/, t: 'Összeforralás', x: 'Ha a sűrítés (rántás, liszt, tejföl) bekerült, keverés közben hagyd egyszer-kétszer felbuggyanni. Ettől sűrűsödik be és tűnik el a nyers liszt íze.' },
    { re: /(al dente|harapos)/, t: 'Al dente', x: 'A tészta közepe még épp érezhetően roppan. Kóstold meg 1–2 perccel a csomagoláson írt idő előtt: ha már nincs fehér, kemény mag a közepén, de még harapós, kész.' },
    { re: /(teszt)(at|a|et)? .*(megfoz|kifoz|foz)/, t: 'Tészta főzése', x: 'Bő, sós, lobogó vízbe tedd, és az első percben keverd meg, hogy ne ragadjon össze. Olajat nem kell a vízbe tenni. Leszűrés előtt tégy félre egy bögre főzővizet: a szószt ezzel tudod lazítani.' },
    { re: /(rizs)/, t: 'Rizs', x: 'Ha a recept nem mondja másképp, a rizst hideg vízben átmosod, amíg a víz nem lesz tejszerű. Főzés közben ne kavard és ne nyitogasd a fedőt: a végén 5–10 percig hagyd lefedve pihenni, így lesz pergős.' },
    { re: /(leszur|szurod le|szitara)/, t: 'Leszűrés', x: 'A szűrőt tedd a mosogatóba, és a fazekat magadtól elfelé döntve öntsd bele, hogy a gőz ne az arcodba csapjon.' },
    { re: /(habjat|habot leszed|habot szedd)/, t: 'Habozás', x: 'Forrás előtt a felszínen szürke hab gyűlik össze. Szűrőkanállal vagy evőkanállal szedd le, így lesz tiszta a leves.' },
    { re: /(puhara)/, t: 'Puhára', x: 'Szúrj bele villát vagy kés hegyét: ha ellenállás nélkül csúszik bele és ki, puha. Húsnál egy darabot kóstolj is meg.' },
    { re: /(besurusod|besurit|surubb|sures)/, t: 'Besűrítés', x: 'Közepes lángon, fedő nélkül, gyakran kevergetve főzöd. Akkor jó, ha a fakanál hátán megmarad egy vékony réteg, és ha ujjal csíkot húzol rajta, nem folyik össze azonnal.' },
    { re: /(beforgat|osszeforgat|forgatod ossze)/, t: 'Összeforgatás', x: 'Óvatosan, alulról felfelé emelgetve kevered, hogy a darabok ne törjenek össze, de mindenhol érje őket a szósz.' },
    { re: /(behabar|habaras|tejfol.*liszt|liszt.*tejfol)/, t: 'Habarás', x: 'A lisztet csomómentesre kevered a hideg tejföllel, majd pár kanál forró lével kiegyenlíted (így nem csapódik ki). Csak ezután öntöd a fazékba, és egyszer összeforralod.' },
    { re: /(fedo alatt|lefed)/, t: 'Fedő alatt', x: 'A fedő bent tartja a gőzt, így gyorsabban puhul és kevésbé fő el a leve. Időnként nézz bele és keverd meg, hogy le ne kapjon.' },
    { re: /(parol)/, t: 'Párolás', x: 'Kevés folyadékban, fedő alatt, kis lángon puhítod. Ha elfő a leve, pótold egy kevés vízzel, hogy ne égjen le.' },
    // --- sütő ---
    { re: /(elomelegit|\d+ ?°|fokra|fokon|sutot)/, t: 'Sütő', x: 'A sütőt mindig előre melegítsd, ez kb. 10–15 perc. Légkeveréses sütőnél 10–20 fokkal kevesebb is elég. A tepsit a középső rácsra tedd, ha a recept nem mond mást.' },
    { re: /(tusprob|fogpiszkal)/, t: 'Tűpróba', x: 'Szúrj a közepébe fogpiszkálót: ha szárazon jön ki, nedves tészta nélkül, kész.' },
    { re: /(atsul|atsut|ne maradjon rozsasz|rozsaszin)/, t: 'Átsütés', x: 'Csirke és darált hús csak teljesen átsütve ehető: vágd meg a legvastagabb részét, ne legyen rózsaszín és a kifolyó lé legyen átlátszó.' },
    { re: /(grillez|grill)/, t: 'Grillezés', x: 'A grillt vagy grillserpenyőt jól forrósítsd fel előre. Ne mozgasd a húst az első percekben: ha szépen csíkos és magától elválik, fordíthatod.' },
    // --- pihentetés, kelesztés ---
    { re: /(keleszt|kelni|keljen|duplajara)/, t: 'Kelesztés', x: 'Letakarva, meleg, huzatmentes helyen hagyd (pl. a kikapcsolt, csak kicsit langyos sütőben). Akkor kész, ha kb. duplájára nőtt, és ha ujjal benyomod, a gödör lassan visszaemelkedik.' },
    { re: /(pihentet|pihenni)/, t: 'Pihentetés', x: 'Ne hagyd ki: a hús leve ilyenkor visszaszívódik és nem folyik ki vágáskor, a tészta pedig könnyebben nyújtható lesz.' },
    { re: /(dagaszt|gyurd|gyurod)/, t: 'Dagasztás', x: 'A tésztát a tenyered aljával tolod el magadtól, visszahajtod és negyed fordulatot fordítasz rajta. Kb. 8–10 percig csináld, amíg sima, rugalmas és már nem ragad a kezedhez.' },
    // --- tál, keverés ---
    { re: /(kemeny hab|habba ver|habosra ver|felver)/, t: 'Felverés', x: 'Tiszta, zsírmentes tálban vered. Kemény a hab, ha a tálat megfordítva sem csúszik ki, és a habverőt kiemelve egyenes csúcsok maradnak.' },
    { re: /(csomomentes)/, t: 'Csomómentesre', x: 'A folyadékot apránként, vékony sugárban add hozzá, és közben folyamatosan keverd (habverővel a legkönnyebb). Ha mégis csomós, szűrőn nyomd át.' },
    { re: /(kikever|habosra kever)/, t: 'Kikeverés', x: 'Addig keverd, amíg a massza világosabb, krémes és egynemű lesz, kb. 2–3 perc kézzel vagy 1 perc géppel.' },
    { re: /(osszegyur|golyok|gomboc|formaz)/, t: 'Formázás', x: 'Vizes vagy olajos kézzel formázd, így nem ragad. Egyforma méretűre csináld őket, hogy egyszerre süljenek vagy főjenek meg.' },
    // --- vágás ---
    { re: /(kockak?ra|kockaz)/, t: 'Kockázás', x: 'Előbb szeleteld, a szeleteket csíkokra, majd a csíkokat keresztben kockákra vágd. A kis kocka kb. fél, a nagy kb. 2 centis. Az egyforma darabok egyszerre puhulnak meg.' },
    { re: /(aprora|apritsd|aprit)/, t: 'Apróra vágás', x: 'A hagymát félbevágva, lapjával a deszkára fektetve vágd: előbb hosszában csíkokra, aztán keresztben. A kés hegye maradjon a deszkán, és a tartó kezed ujjait hajlítsd be.' },
    { re: /(csikokra|vekony csik|julienne)/, t: 'Csíkokra vágás', x: 'Előbb vékony szeletekre vágd, a szeleteket egymásra fektetve pedig gyufaszál vastagságú csíkokra.' },
    { re: /(karikak?ra)/, t: 'Karikázás', x: 'Egyenletes, kb. fél centis karikákat vágj. A gömbölyű zöldségnek előbb vágj le egy vékony csíkot az aljáról, hogy ne guruljon el.' },
    { re: /(hamoz)/, t: 'Hámozás', x: 'Zöldséghámozóval magadtól elfelé húzva a legbiztonságosabb. A paradicsom héja könnyen lejön, ha keresztben bevágod és fél percre forró vízbe teszed.' },
    // --- ízesítés ---
    { re: /(izles szerint|sozod|megsoz|borsozod|izesit|fuszerez)/, t: 'Ízesítés', x: 'Sózz kevesebbet, mint gondolnád, a végén kóstold meg és pótold. A só az ízeket felerősíti, egy kevés savanyú (citrom, ecet) pedig felfrissíti, ha az étel laposnak tűnik.' },
    { re: /(\bbor(t|ral|ban)?\b|borral|vorosbor|feherbor)/, t: 'Borral felöntés', x: 'Erős lángon öntsd hozzá, és pár percig forrald: az alkohol elpárolog, a bor íze sűrűsödik. A serpenyő aljára tapadt pirult részeket közben fakanállal kapard fel, abban van a legtöbb íz.' },
    { re: /(felont|felontod|alaplevel|alaple)/, t: 'Felöntés', x: 'A folyadékot óvatosan, a lábas széle mellett öntsd hozzá, hogy ne fröccsenjen. Meleg alaplé nem töri meg a főzést, a hideg víz egy kicsit visszaveti.' },
    { re: /(kostold|kostolj)/, t: 'Kóstolás', x: 'Tiszta kanállal kóstolj, és ha kell, kis adagokban igazíts rajta: sóval, borssal, savanyúval vagy egy csipet cukorral.' },
    { re: /(talal|kinald)/, t: 'Tálalás', x: 'Melegítsd elő a tányérokat (pár perc meleg sütőben vagy forró vízzel), így tovább marad meleg az étel. A friss zöldfűszert csak a legvégén szórd rá.' }
  ];
  // ha a lépésben nincs semmi ismert fogás, a fajtája szerint egy általános tanács
  const BY_ART = {
    vag: { t: 'Biztonságos vágás', x: 'A deszka alá tegyél nedves konyharuhát, hogy ne csússzon. A tartó kezed ujjait hajlítsd be, és a kés oldala az ujjperceidhez simuljon.' },
    serpenyo: { t: 'Serpenyő', x: 'Először a serpenyőt melegítsd fel, csak utána a zsiradékot, aztán a hozzávalókat. Ha sistereg, amikor belerakod, jó a hőfok.' },
    labas: { t: 'Lábas', x: 'Közepes lánggal kezdj, és állítsd a lángot úgy, hogy egyenletesen gyöngyözzön. Időnként keverd meg alulról is, hogy ne kapjon le.' },
    suto: { t: 'Sütő', x: 'Az előmelegített sütőben a középső rácson sül a legegyenletesebben. Nyitogasd minél kevesebbet, mert minden nyitással sokat hűl.' }
  };

  // V7.7: kezdőknek bővebb magyarázat minden lépéshez: eszközök, láng, „mikor kész?”, és a hosszabb lépés részekre bontva
  const TOOLS = {
    vag: 'vágódeszka, éles kés', kocka: 'vágódeszka, éles kés', hus: 'vágódeszka (húshoz külön), éles kés', hamoz: 'zöldséghámozó vagy kis kés', reszel: 'reszelő',
    mos: 'szűrő, hideg víz', klopfol: 'húsklopfoló, folpack', pac: 'tál vagy zacskó a pácoláshoz', fuszer: 'kanál, a fűszerek kéznél', mozsar: 'mozsár vagy kés lapja',
    tor: 'villa vagy krumplinyomó, tál', tal: 'keverőtál, fakanál vagy habverő', habvero: 'keverőtál, habverő', mixer: 'mély tál, kézi mixer', turmix: 'botmixer vagy turmixgép',
    tojas: 'kis tál a tojásnak', panir: 'három lapos tányér: liszt, tojás, morzsa', nyujt: 'nagy tál vagy tiszta munkalap; tésztánál lisztezett felület és sodrófa', ken: 'ecset vagy kés', tolt: 'kanál a töltelékhez',
    reteg: 'tűzálló tál vagy tepsi', forral: 'lábas fedővel', labas: 'lábas, fakanál', hozzaad: 'lábas, fakanál', felont: 'lábas, mérőpohár', fedo: 'lábas fedővel',
    rizs: 'lábas szorosan záródó fedővel', teszta: 'nagy fazék, szűrő', szur: 'szűrő vagy szűrőkanál', bor: 'lábas vagy serpenyő, fakanál', serpenyo: 'serpenyő, fakanál vagy spatula',
    olaj: 'mély serpenyő, szűrőkanál, papírtörlő', grill: 'grill vagy grillserpenyő, csipesz', suto: 'tepsi vagy tűzálló tál, edényfogó kesztyű', mikro: 'mikrózható edény',
    pihen: 'konyharuha vagy fólia a letakaráshoz', hut: 'fedett doboz vagy fólia', talal: 'előmelegített tányérok',
    // V7.11: az új rajzokhoz
    fordit: 'serpenyő, széles lapát vagy csipesz', dinszt: 'serpenyő vagy lábas, fakanál', wok: 'wok vagy nagy, magas falú serpenyő, lapát',
    lepeny: 'lapos serpenyő, széles lapát', olvaszt: 'kis lábas', surit: 'lábas, habverő, kis tál a habaráshoz', lassu: 'vastag aljú lábas, fakanál',
    kostol: 'tiszta kiskanál', paprika: 'lábas, fakanál', gozol: 'gőzölőkosár vagy szűrő a lábasra, fedő', elomelegit: 'sütő, rács a középső szinten',
    tepsi: 'tepsi, sütőpapír', gratin: 'tűzálló tál, sütő grill fokozaton', facsar: 'citromfacsaró vagy villa', locsol: 'kiskanál vagy kiöntő',
    osszeforgat: 'nagy tál, két kanál vagy salátacsipesz', ontet: 'csavaros üveg vagy kis tál, habverő', formaz: 'nedves kéz, tálca a kész golyóknak',
    dagaszt: 'tiszta, lisztezett munkalap', magoz: 'kis kés, kiskanál', szaggat: 'pogácsaszaggató vagy pohár, lisztezett munkalap'
  };
  const HEAT = [
    [/(eros langon|nagy langon|erosen felhevit|lobog)/, 'Erős láng: villany- vagy indukciós lapon kb. 8–9 a 9-ből, gáznál a láng érje el az edény alját.'],
    [/(kozepesen eros|kozepes-eros)/, 'Közepesen erős láng: kb. 6–7 a 9-ből.'],
    [/(kozepes langon|kozepes ho)/, 'Közepes láng: kb. 5–6 a 9-ből. Halkan sistereg, de nem füstöl.'],
    [/(kis langon|alacsony langon|takarek|gyongyoztet|lassu tuz)/, 'Kis láng: kb. 2–3 a 9-ből. Csak egy-egy apró buborék jön fel.'],
    [/(\d{3}) ?(°|fok)/, null]
  ];
  // mondatokra bontás (HTML-en is működik); a rövidítések (kb., ek., pl.) után nem vág
  function sentences(text) {
    const parts = [];
    let last = 0;
    String(text).replace(/([.!?])\s+(?=[A-ZÁÉÍÓÖŐÚÜŰ<])/g, function (m, p, idx, all) {
      const before = all.slice(Math.max(0, idx - 6), idx).replace(/<[^>]*$/, '');
      if (/(^|[\s(>])(kb|ek|tk|kk|dkg|dl|db|pl|ill|stb|cca|min|max|kg|gr|ld|v\.ö)$/i.test(before)) return m;
      parts.push(all.slice(last, idx + 1)); last = idx + m.length; return m;
    });
    parts.push(String(text).slice(last));
    // V7.12: a kiegészítő mondat (ha…, közben…, így…) az előzőhöz tartozik, nem külön kipipálandó lépés
    const out = [];
    parts.map(function (s) { return s.trim(); }).filter(Boolean).forEach(function (s) {
      const plain = s.replace(/<[^>]*>/g, '');
      if (out.length && SUPPLEMENT.test(plain)) out[out.length - 1] += ' ' + s; else out.push(s);
    });
    return out;
  }
  const SUPPLEMENT = /^(ha|közben|eközben|így|ettől|ekkor|akkor|vigyázz|figyelj|ne |nem baj|különben|ez|ezzel|ilyenkor|addig|persze|nyugodtan|tipp)\b/i;
  App.cookSentences = sentences;
  App.cookCoach = function (text, r) {
    const f = fold(text), out = [];
    const id = App.cookArtFor ? App.cookArtFor(text, r) : '';
    const tool = TOOLS[id];
    if (tool) out.push({ k: 'tool', t: 'Ehhez kell', x: tool.charAt(0).toUpperCase() + tool.slice(1) + '.' });
    for (let i = 0; i < HEAT.length; i++) {
      const m = f.match(HEAT[i][0]);
      if (!m) continue;
      if (HEAT[i][1]) out.push({ k: 'heat', t: 'Láng', x: HEAT[i][1] });
      else out.push({ k: 'heat', t: 'Sütő', x: 'Kapcsold be időben: a sütőnek kb. 10–15 perc kell, amíg felmelegszik ' + m[1] + ' fokra. Légkeveréses sütőnél 10–20 fokkal kevesebb is elég.' });
      break;
    }
    // „amíg …” → mikor kész
    const um = String(text).match(/\b(amíg|ameddig|míg)\s+([^.;]+)/i);
    if (um) {
      let c = um[2].replace(/\s*,?\s*(majd|aztán|utána)\b.*$/i, '').trim();
      if (c.length > 4) out.push({ k: 'until', t: 'Mikor kész?', x: 'Akkor, amikor ' + c + '.' });
    } else if (/(puhara|puha|atsul|megpuhul)/.test(f)) {
      out.push({ k: 'until', t: 'Mikor kész?', x: 'Szúrj bele egy villát vagy kés hegyét: ha könnyen, ellenállás nélkül belecsúszik, puha.' });
    }
    return out;
  };
  App.cookDetails = function (text, r) {
    const f = fold(text);
    const out = [];
    D.forEach(function (d) { if (out.length < 4 && d.re.test(f) && !out.some(function (o) { return o.t === d.t; })) out.push({ t: d.t, x: d.x }); });
    if (!out.length) {
      const id = App.cookArtFor ? App.cookArtFor(text, r) : '';
      const g = BY_ART[id] || (App.cookArtGroup ? BY_ART[App.cookArtGroup(id)] : null);
      if (g) out.push(g);
    }
    return out;
  };
  App.COOK_DETAILS = D;
})();
