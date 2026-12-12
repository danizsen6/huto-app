// V7.5: rövid leírás a kontinensek és országok konyhájáról (Receptek térkép), és a zászlók egyszerűsített színei
// a zászló: t = csíkok iránya (h vízszintes, v függőleges), c = csíkok színei, d = korong középen (ha van)
window.App = window.App || {};
(function (App) {
  App.CONT_INFO = {
    EU: 'Lassan főtt raguk, friss tészták, olívaolaj és vaj, fűszerpaprika és fokhagyma. Észak felé laktatóbb, dél felé könnyebb, napfényesebb ízek.',
    AS: 'Erős kontrasztok: édes, savanyú, sós és csípős egy tányéron. Wok, rizs, friss zöldfűszerek, szója és sok gyors, magas lángon készülő étel.',
    AF: 'Lassan párolt egytálételek, kuszkusz és hüvelyesek, mély fűszerkeverékek, mint a ras el hanout vagy a berbere. Kenyérrel vagy köleskásával eszik.',
    NA: 'Bátor, laktató ízek: kukorica, bab, chili és lime délen, grill és sütő északon. A mexikói konyha friss salsákkal és tortillával a legsokszínűbb.',
    SA: 'Kukorica, krumpli, bab és sok friss citrus. Grillezett húsok, savanyú pácok, csípős szószok és laktató, egyszerű családi ételek.'
  };
  App.CTRY_INFO = {
    HU: { d: 'Pirospaprika, vöröshagyma és tejföl: pörköltek, főzelékek, levesek és nagymamás sütemények. Laktató, otthonos konyha.', fl: { t: 'h', c: ['#CE2939', '#FFFFFF', '#477050'] } },
    IT: { d: 'Kevés, de nagyon jó alapanyag: paradicsom, olívaolaj, parmezán, friss bazsalikom. Tészták, rizottók és egyszerű, gyors fogások.', fl: { t: 'v', c: ['#009246', '#FFFFFF', '#CE2B37'] } },
    GR: { d: 'Olívaolaj, citrom, oregánó és feta. Rakott ételek, grillezett húsok, friss saláták és joghurtos mártások.', fl: { t: 'h', c: ['#0D5EAF', '#FFFFFF', '#0D5EAF', '#FFFFFF', '#0D5EAF', '#FFFFFF', '#0D5EAF', '#FFFFFF', '#0D5EAF'] } },
    ES: { d: 'Füstös paprika, sáfrány, fokhagyma és olívaolaj. Paella, tortilla, tapasok és lassan párolt, laktató raguk.', fl: { t: 'h', c: ['#AA151B', '#F1BF00', '#F1BF00', '#AA151B'] } },
    FR: { d: 'Vaj, bor, friss fűszernövények és gondos technika. Lassan párolt húsok, krémes mártások és vidéki egytálételek.', fl: { t: 'v', c: ['#0055A4', '#FFFFFF', '#EF4135'] } },
    PT: { d: 'Tenger gyümölcsei, tőkehal, paprika és fokhagyma. Egyszerű, halas-rizses ételek és tartalmas levesek.', fl: { t: 'v', c: ['#046A38', '#DA291C', '#DA291C'] } },
    PL: { d: 'Káposzta, krumpli, cékla és kapor. Pirogok, savanyú levesek és laktató, téli ételek.', fl: { t: 'h', c: ['#FFFFFF', '#DC143C'] } },
    RS: { d: 'Grillezett húsok, paprika és ajvár. Bőséges, füstös ízű balkáni konyha, közel a magyarhoz.', fl: { t: 'h', c: ['#C6363C', '#0C4076', '#FFFFFF'] } },
    HR: { d: 'A tengerparton halak és olívaolaj, a szárazföldön húsos raguk. Mediterrán és közép-európai ízek találkozása.', fl: { t: 'h', c: ['#FF0000', '#FFFFFF', '#171796'] } },
    GB: { d: 'Egyszerű, laktató klasszikusok: sült húsok, pitek, krumpli és hozzá sok mártás.', fl: { t: 'h', c: ['#012169', '#FFFFFF', '#C8102E', '#FFFFFF', '#012169'] } },
    TR: { d: 'Joghurt, padlizsán, bárány és sok fűszer. Grillezett húsok, töltött zöldségek és friss, meleg kenyér.', fl: { t: 'h', c: ['#E30A17'], d: '#FFFFFF' } },
    CN: { d: 'Wok, szójaszósz, gyömbér és fokhagyma. Gyors, magas lángon sütött ételek, édes-savanyú és csípős szecsuáni ízek.', fl: { t: 'h', c: ['#EE1C25'], d: '#FFDE00' } },
    TH: { d: 'Édes, savanyú, sós és csípős egyensúlya. Kókusztej, lime, halszósz, citromfű és friss bazsalikom.', fl: { t: 'h', c: ['#A51931', '#F4F5F8', '#2D2A4A', '#2D2A4A', '#F4F5F8', '#A51931'] } },
    LB: { d: 'Friss petrezselyem, citrom, csicseriborsó és tahini. Meze tálak, grillezett húsok és könnyű saláták.', fl: { t: 'h', c: ['#ED1C24', '#FFFFFF', '#FFFFFF', '#ED1C24'], d: '#00A651' } },
    IN: { d: 'Gazdag fűszerkeverékek: kurkuma, kömény, garam masala. Curryk, dalok és rizs, gyakran hús nélkül is laktatóan.', fl: { t: 'h', c: ['#FF9933', '#FFFFFF', '#138808'], d: '#000080' } },
    VN: { d: 'Friss, könnyű ízek: rengeteg zöldfűszer, lime és halszósz. Levesek, rizstészta és ropogós zöldségek.', fl: { t: 'h', c: ['#DA251D'], d: '#FFDE00' } },
    JP: { d: 'Tiszta ízek és gondos előkészítés: rizs, miso, szója, dashi. Kevés, de pontosan fűszerezett alapanyag.', fl: { t: 'h', c: ['#FFFFFF'], d: '#BC002D' } },
    ID: { d: 'Kókusz, földimogyoró, chili és citromfű. Sült rizs, saté nyársak és fűszeres, szaftos ételek.', fl: { t: 'h', c: ['#FF0000', '#FFFFFF'] } },
    KR: { d: 'Erjesztett ízek: kimchi, gochujang, szezám. Csípős raguk, pácolt grillhúsok és rizses tálak.', fl: { t: 'h', c: ['#FFFFFF'], d: '#CD2E3A' } },
    MA: { d: 'Tajine, kuszkusz, aszalt gyümölcs és mélyen fűszeres, lassan párolt húsok.', fl: { t: 'h', c: ['#C1272D'], d: '#006233' } },
    TN: { d: 'Harissza, olívaolaj és paradicsom. Csípős, tojásos és kuszkuszos ételek a Földközi-tenger partjáról.', fl: { t: 'h', c: ['#E70013'], d: '#FFFFFF' } },
    EG: { d: 'Hüvelyesek, rizs, tészta és sok hagyma. Egyszerű, olcsó és laktató utcai ételek.', fl: { t: 'h', c: ['#CE1126', '#FFFFFF', '#000000'] } },
    ET: { d: 'Berbere fűszerkeverék, lencse és lassan főtt raguk, injera lepénnyel tálalva.', fl: { t: 'h', c: ['#078930', '#FCDD09', '#DA121A'], d: '#0F47AF' } },
    NG: { d: 'Paradicsomos, csípős rizs, jamgyökér és földimogyorós raguk. Erős, telt ízek.', fl: { t: 'v', c: ['#008751', '#FFFFFF', '#008751'] } },
    GH: { d: 'Paradicsomos raguk, földimogyoró, főzőbanán és csípős szószok.', fl: { t: 'h', c: ['#CE1126', '#FCD116', '#006B3F'] } },
    SN: { d: 'Hal és rizs, hagymás-citromos pácok, földimogyorós mártások.', fl: { t: 'v', c: ['#00853F', '#FDEF42', '#E31B23'] } },
    ZA: { d: 'Grill (braai), fűszeres raguk és a fokföldi maláj konyha édes-fűszeres currijai.', fl: { t: 'h', c: ['#E03C31', '#007749', '#001489'] } },
    KE: { d: 'Kukoricakása, grillezett hús, bab és zöldséges raguk. Egyszerű, tápláló ételek.', fl: { t: 'h', c: ['#000000', '#FFFFFF', '#BB0000', '#FFFFFF', '#006600'] } },
    MZ: { d: 'Kókusz, kesudió, tenger gyümölcsei és csípős piri-piri szósz.', fl: { t: 'h', c: ['#009A44', '#000000', '#FCE100'] } },
    MX: { d: 'Kukorica, bab, chili, lime és koriander. Tortillás ételek, friss salsák és lassan főtt, mély ízű raguk.', fl: { t: 'v', c: ['#006847', '#FFFFFF', '#CE1126'] } },
    US: { d: 'Bőséges, laktató klasszikusok: grill, sütőben sült ételek, burgerek és sokféle bevándorló konyha hatása.', fl: { t: 'h', c: ['#B22234', '#FFFFFF', '#B22234', '#FFFFFF', '#B22234', '#FFFFFF', '#B22234'] } },
    PE: { d: 'Lime-os pácok, ají paprika, krumpli és kukorica. Friss ceviche és krémes, csípős raguk.', fl: { t: 'v', c: ['#D91023', '#FFFFFF', '#D91023'] } },
    BR: { d: 'Fekete bab, rizs, grillezett húsok és trópusi gyümölcsök. Bőséges, vidám családi ételek.', fl: { t: 'h', c: ['#009C3B'], d: '#FFDF00' } },
    AR: { d: 'A grill hazája: marhahús, chimichurri és empanada. Egyszerű, húsközpontú konyha.', fl: { t: 'h', c: ['#74ACDF', '#FFFFFF', '#74ACDF'], d: '#F6B40E' } },
    CO: { d: 'Kukorica, bab, főzőbanán és avokádó. Tartalmas levesek és rizses, húsos tálak.', fl: { t: 'h', c: ['#FCD116', '#FCD116', '#003893', '#CE1126'] } },
    CL: { d: 'Tenger gyümölcsei, kukorica és sütőben sült, töltött ételek. Egyszerű, tartalmas ízek.', fl: { t: 'h', c: ['#FFFFFF', '#D52B1E'] } },
    VE: { d: 'Arepa, fekete bab, sült főzőbanán és foszlatott hús.', fl: { t: 'h', c: ['#FFCC00', '#00247D', '#CF142B'] } },
    UY: { d: 'Grillezett húsok és bőséges szendvicsek, az argentin konyha közeli rokona.', fl: { t: 'h', c: ['#FFFFFF', '#0038A8', '#FFFFFF', '#0038A8', '#FFFFFF'] } },
    EC: { d: 'Krumplis-sajtos levesek, banán és tenger gyümölcsei.', fl: { t: 'h', c: ['#FFDD00', '#FFDD00', '#034EA2', '#ED1C24'] } },
    BO: { d: 'Andoki konyha: krumpli, quinoa, kukorica és csípős szószok.', fl: { t: 'h', c: ['#D52B1E', '#F9E300', '#007934'] } },
    PY: { d: 'Kukorica, manióka és sajt: laktató, sütőben sült ételek.', fl: { t: 'h', c: ['#D52B1E', '#FFFFFF', '#0038A8'] } }
  };
})(window.App);
