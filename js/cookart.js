// Hűtő app – főzés mód: kis, mozgó rajzok a lépés fajtája szerint (V7.2)
// Vágódeszka és kés, kevergető lábas, serpenyő, sütő, habverős tál, nyújtófa, reszelő, pihentetés, tálalás.
// Az ételrajzok (dishart.js) stílusában: lapos formák, ugyanazok a színek. Minden recepthez működik:
// a lépés szövegéből ismeri fel a műveletet, ha semmi nem illik rá, az étel típusa dönt.
// App.cookArt(lépésSzöveg, recept) → { id, name, svg }
(function () {
  'use strict';
  const INK = '#3E4B5E', INK2 = '#2F3A4A', STEEL = '#E8EEF5', STEEL2 = '#C5D0DC', WOOD = '#E2AE72', WOOD2 = '#C38A50';
  function fold(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

  const flames = function (cx) {
    let s = '<g class="ca-flames">';
    [-24, -12, 0, 12, 24].forEach(function (dx, i) {
      const x = cx + dx;
      s += '<path class="ca-flame" style="animation-delay:' + (i * 0.13).toFixed(2) + 's" d="M' + x + ' 104c-4-4-3-8 0-12c3 4 4 8 0 12z" fill="' + (i % 2 ? '#6AAEFF' : '#8FC1FF') + '"/>';
    });
    return s + '</g><rect x="' + (cx - 44) + '" y="104" width="88" height="7" rx="3.5" fill="' + INK2 + '"/>';
  };
  const steam = function (x0, y0) {
    return '<g class="ca-steam" fill="none" stroke="#AEBDCF" stroke-width="2.6" stroke-linecap="round">' +
      [-14, 0, 14].map(function (dx, i) { return '<path style="animation-delay:' + (i * 0.5) + 's" d="M' + (x0 + dx) + ' ' + y0 + 'c-4-5 4-8 0-14"/>'; }).join('') + '</g>';
  };

  const SCENES = {
    // vágódeszka, sárgarépa, a kés ritmusra vág, a karikák lecsúsznak
    vag: { name: 'Vágás', svg: function () {
      return '<ellipse cx="100" cy="108" rx="80" ry="5" fill="#000" opacity=".12"/>' +
        '<rect x="22" y="82" width="156" height="18" rx="9" fill="' + WOOD2 + '"/><rect x="22" y="78" width="156" height="14" rx="7" fill="' + WOOD + '"/>' +
        '<circle cx="164" cy="85" r="3.2" fill="' + WOOD2 + '"/>' +
        '<path d="M30 70c-6-6-8-12-4-14c4 2 6 8 6 12M32 70c-2-8 0-14 5-14c1 5-1 11-3 14" fill="#5E9C55"/>' +
        '<path d="M34 66h64a7 7 0 0 1 0 14H38a6 6 0 0 1-4-14z" fill="#F08A3C"/><path d="M44 70h8M60 74h7M76 70h6" stroke="#D9702A" stroke-width="1.6" stroke-linecap="round"/>' +
        [0, 1, 2].map(function (i) { return '<ellipse class="ca-slice" style="animation-delay:' + (i * 0.6) + 's" cx="' + (112 + i * 11) + '" cy="72" rx="3.4" ry="7" fill="#F08A3C" stroke="#D9702A" stroke-width="1.2"/>'; }).join('') +
        '<g class="ca-knife"><path d="M98 50h56v14c-22 6-42 6-56-2z" fill="' + STEEL + '" stroke="' + STEEL2 + '" stroke-width="1.2"/>' +
        '<path d="M104 53h44" stroke="#fff" stroke-width="1.6" opacity=".8"/>' +
        '<rect x="152" y="49" width="36" height="12" rx="6" fill="' + INK + '"/><circle cx="162" cy="55" r="1.6" fill="' + STEEL2 + '"/><circle cx="176" cy="55" r="1.6" fill="' + STEEL2 + '"/></g>';
    } },
    // lábas a lángon, a fakanál magától kevergeti, buborékok, gőz
    labas: { name: 'Főzés', svg: function () {
      return flames(100) +
        '<rect x="40" y="60" width="12" height="8" rx="4" fill="' + INK + '"/><rect x="148" y="60" width="12" height="8" rx="4" fill="' + INK + '"/>' +
        '<path d="M50 54h100v34a14 14 0 0 1-14 14H64a14 14 0 0 1-14-14z" fill="' + INK + '"/>' +
        '<path d="M58 62v24" stroke="#fff" stroke-width="3" opacity=".12" stroke-linecap="round"/>' +
        '<ellipse cx="100" cy="54" rx="50" ry="9" fill="#56657A"/><ellipse cx="100" cy="55" rx="44" ry="6.5" fill="#E8A33D"/>' +
        [[82, 0], [104, .5], [118, 1], [92, 1.4]].map(function (b) { return '<circle class="ca-bub" style="animation-delay:' + b[1] + 's" cx="' + b[0] + '" cy="55" r="2.6" fill="#F6C870"/>'; }).join('') +
        '<g class="ca-stir"><path d="M100 55L124 6" stroke="#C98B4F" stroke-width="5" stroke-linecap="round"/><ellipse cx="100" cy="56" rx="6" ry="3" fill="#B97F45"/></g>' +
        steam(100, 34);
    } },
    // serpenyő: a zöldség pattog, a lapát tologatja
    serpenyo: { name: 'Pirítás', svg: function () {
      return flames(92) + '<g transform="translate(0 -9)">' +
        '<path d="M146 88l46-10" stroke="' + INK2 + '" stroke-width="8" stroke-linecap="round"/>' +
        '<path d="M36 84h112c-4 14-20 18-56 18s-52-4-56-18z" fill="' + INK + '"/><ellipse cx="92" cy="84" rx="56" ry="9" fill="#56657A"/><ellipse cx="92" cy="85" rx="49" ry="6.5" fill="#4A586C"/>' +
        [[70, '#D9482B', 0], [84, '#7DB35A', .25], [98, '#F4E6C8', .5], [110, '#D9482B', .15], [122, '#F2B544', .4]].map(function (p, i) {
          return '<rect class="ca-toss" style="animation-delay:' + p[2] + 's" x="' + (p[0] - 4) + '" y="79" width="8" height="6" rx="2.5" fill="' + p[1] + '" transform-origin="' + p[0] + ' 82"/>';
        }).join('') +
        '<g class="ca-spat"><path d="M128 24L104 74" stroke="#C98B4F" stroke-width="4.5" stroke-linecap="round"/><path d="M98 70l14 7-4 8-14-7z" fill="' + INK2 + '"/></g>' +
        '<g class="ca-sizzle" fill="none" stroke="#8B98AA" stroke-width="1.8" stroke-linecap="round" opacity=".7"><path d="M60 70c-2-3 2-5 0-8"/><path d="M130 70c-2-3 2-5 0-8"/></g></g>';
    } },
    // sütő: izzó ablak, benne tepsi, a gomb lassan forog
    suto: { name: 'Sütés', svg: function () {
      return '<ellipse cx="100" cy="112" rx="66" ry="4" fill="#000" opacity=".12"/>' +
        '<rect x="38" y="14" width="124" height="96" rx="14" fill="' + INK + '"/><rect x="38" y="14" width="124" height="22" rx="11" fill="' + INK2 + '"/><rect x="38" y="26" width="124" height="10" fill="' + INK2 + '"/>' +
        '<g class="ca-dial"><circle cx="58" cy="25" r="6" fill="#8B98AA"/><path d="M58 25v-5" stroke="' + INK2 + '" stroke-width="2" stroke-linecap="round"/></g>' +
        '<circle cx="76" cy="25" r="6" fill="#8B98AA"/><rect x="118" y="19" width="32" height="12" rx="4" fill="#1E2733"/>' +
        '<text x="134" y="28.5" text-anchor="middle" font-size="9" font-weight="800" font-family="Manrope, system-ui, sans-serif" fill="#F2B544">180°</text>' +
        '<rect x="52" y="44" width="96" height="56" rx="9" fill="#1E2733"/><rect class="ca-glow" x="52" y="44" width="96" height="56" rx="9" fill="#F2A33A"/>' +
        '<path d="M58 84h84" stroke="#8B98AA" stroke-width="2"/><rect x="72" y="72" width="56" height="12" rx="4" fill="#CFD8E3"/><rect x="76" y="68" width="48" height="8" rx="3" fill="#E3A64B"/>' +
        '<path d="M80 70h6M94 69h8M110 70h6" stroke="#9E5A28" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>' +
        '<g class="ca-heat" fill="none" stroke="#FFD58A" stroke-width="1.6" stroke-linecap="round" opacity=".6"><path d="M84 62c-2-3 2-5 0-8"/><path d="M100 60c-2-3 2-5 0-8"/><path d="M116 62c-2-3 2-5 0-8"/></g>';
    } },
    // tál: a habverő köröz, a massza örvénylik
    tal: { name: 'Keverés', svg: function () {
      return '<ellipse cx="100" cy="110" rx="62" ry="5" fill="#000" opacity=".12"/>' +
        '<g class="ca-whisk"><path d="M104 58L132 6" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>' +
        '<path d="M104 58c-10-8-8-22 4-28M104 58c-4-10 2-22 12-24M104 58c2-12 12-20 18-18" fill="none" stroke="' + STEEL2 + '" stroke-width="1.8"/></g>' +
        '<path d="M36 62h128c0 26-28 44-64 44S36 88 36 62z" fill="#EEF3F8"/><path d="M44 74c10 18 30 26 56 26" stroke="#fff" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/>' +
        '<ellipse cx="100" cy="62" rx="64" ry="10" fill="#DCE5EF"/><ellipse cx="100" cy="63" rx="58" ry="7.5" fill="#F2D27A"/>' +
        '<g class="ca-swirl"><path d="M100 63c8 0 10-4 4-5s-16 1-14 4s16 4 24 0" fill="none" stroke="#E3B23C" stroke-width="2" stroke-linecap="round"/></g>';
    } },
    // nyújtófa gurul a tésztán, a tészta kerekedik
    nyujt: { name: 'Nyújtás', svg: function () {
      return '<rect x="16" y="88" width="168" height="16" rx="8" fill="' + WOOD2 + '"/><rect x="16" y="84" width="168" height="12" rx="6" fill="' + WOOD + '"/>' +
        '<ellipse class="ca-dough" cx="100" cy="84" rx="52" ry="6" fill="#F1E3C6"/>' +
        [[70, 79], [118, 80], [92, 78]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.2" fill="#fff"/>'; }).join('') +
        '<g class="ca-roll"><rect x="56" y="64" width="88" height="14" rx="7" fill="' + WOOD + '"/><rect x="56" y="64" width="88" height="5" rx="2.5" fill="#fff" opacity=".25"/>' +
        '<rect x="36" y="67" width="22" height="8" rx="4" fill="' + WOOD2 + '"/><rect x="142" y="67" width="22" height="8" rx="4" fill="' + WOOD2 + '"/></g>' +
        '<g class="ca-flour" fill="#C5D0DC">' + [[40, 0], [150, .7], [60, 1.3]].map(function (p) { return '<circle style="animation-delay:' + p[1] + 's" cx="' + p[0] + '" cy="60" r="1.6"/>'; }).join('') + '</g>';
    } },
    // reszelő: a sajt fel-le jár, a forgács hullik
    reszel: { name: 'Reszelés', svg: function () {
      return '<ellipse cx="100" cy="108" rx="56" ry="5" fill="#000" opacity=".12"/>' +
        '<path d="M80 10h40l10 96H70z" fill="' + STEEL2 + '"/><path d="M84 18h32l8 80H76z" fill="' + STEEL + '"/>' +
        [30, 44, 58, 72, 86].map(function (y) { return '<path d="M' + (88 - (y - 30) * .06) + ' ' + y + 'h' + (24 + (y - 30) * .12) + '" stroke="' + STEEL2 + '" stroke-width="2.4" stroke-dasharray="3 4" stroke-linecap="round"/>'; }).join('') +
        '<rect x="88" y="4" width="24" height="10" rx="4" fill="' + INK + '"/>' +
        '<g class="ca-cheese"><path d="M128 40l26-6 6 26-26 6z" fill="#F2D27A"/><path d="M128 40l26-6 2 6-26 6z" fill="#F6E19A"/></g>' +
        '<g fill="#F2D27A">' + [[140, 0], [146, .35], [136, .7], [150, 1.05]].map(function (p) { return '<rect class="ca-shred" style="animation-delay:' + p[1] + 's" x="' + p[0] + '" y="70" width="2.6" height="7" rx="1.3"/>'; }).join('') + '</g>' +
        '<path d="M132 104c4-6 20-6 24 0z" fill="#F2D27A"/>';
    } },
    // pihentetés, hűtés, kelesztés: letakart tál, a tészta lélegzik, az óra mutatója forog
    pihen: { name: 'Pihentetés', svg: function () {
      return '<ellipse cx="80" cy="110" rx="52" ry="5" fill="#000" opacity=".12"/>' +
        '<path class="ca-rise" d="M40 62c0-18 18-26 40-26s40 8 40 26z" fill="#F1E3C6"/>' +
        '<path d="M36 60c6-8 20-10 28-4c8-8 26-8 32 0c8-4 20-2 24 4l-2 6H38z" fill="#8FC1FF"/><path d="M50 58l6 6M70 56l6 8M90 56l6 8M108 58l6 6" stroke="#fff" stroke-width="1.6" opacity=".6"/>' +
        '<path d="M30 64h100c0 24-22 42-50 42S30 88 30 64z" fill="#EEF3F8"/><ellipse cx="80" cy="64" rx="50" ry="6" fill="#DCE5EF"/>' +
        '<circle cx="156" cy="44" r="26" fill="#fff"/><circle cx="156" cy="44" r="26" fill="none" stroke="' + INK + '" stroke-width="4"/>' +
        [0, 90, 180, 270].map(function (a) { return '<path d="M156 22v4" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round" transform="rotate(' + a + ' 156 44)"/>'; }).join('') +
        '<path class="ca-hand-h" d="M156 44v-11" stroke="' + INK + '" stroke-width="3.4" stroke-linecap="round"/>' +
        '<path class="ca-hand-m" d="M156 44v-18" stroke="#1F6FD1" stroke-width="2.4" stroke-linecap="round"/><circle cx="156" cy="44" r="2.6" fill="' + INK + '"/>';
    } },
    // tálalás: tányér, rászórt zöldfűszer
    talal: { name: 'Tálalás', svg: function () {
      return '<ellipse cx="100" cy="106" rx="70" ry="6" fill="#000" opacity=".12"/>' +
        '<ellipse cx="100" cy="94" rx="72" ry="14" fill="#fff"/><ellipse cx="100" cy="92" rx="54" ry="9" fill="#EEF3F8"/>' +
        '<path d="M60 90c4-22 24-30 40-30s36 8 40 30c-10 6-70 6-80 0z" fill="#E8A33D"/><path d="M72 78c8-8 20-10 32-8" stroke="#fff" stroke-width="2.4" fill="none" opacity=".45" stroke-linecap="round"/>' +
        '<circle cx="88" cy="74" r="4" fill="#C8552A"/><circle cx="112" cy="78" r="3.4" fill="#C8552A"/>' +
        '<g fill="#5E9C55">' + [[84, 0], [100, .3], [116, .6], [92, .9], [108, 1.2]].map(function (p) { return '<ellipse class="ca-herb" style="animation-delay:' + p[1] + 's" cx="' + p[0] + '" cy="40" rx="2.4" ry="1.4"/>'; }).join('') + '</g>' +
        '<g class="ca-spark" fill="#F2B544"><path d="M156 34l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M44 46l1.4 3.4 3.4 1.4-3.4 1.4-1.4 3.4-1.4-3.4-3.4-1.4 3.4-1.4z"/></g>';
    } }
  };

  // a lépés szövegéből a művelet: az a művelet nyer, amelyik a lépésben előbb szerepel
  // (a „karikára vágott kolbászt hozzáadod… főzöd” nem vágás: a melléknévi alakok nem számítanak)
  const RULES = [
    ['suto', /(\bsuto(t|ben|be|bol)?\b|tepsi|fokon|fokra|fokos|\d+ ?°|grillez|grillrac|gratin|sutopapir)/],
    ['pihen', /(pihen|hutsd|hutsuk|hutobe|huteni|kihul|langyosra|\bkel(jen|ni|esz)|duplajara|ejszakara|egy ejszak)/],
    ['reszel', /reszel(?!t)/],
    ['nyujt', /(nyujt|gyurd|gyurod|gyurjuk|dagaszt|formazz|formazol|formald)/],
    ['vag', /(vag(od|d|j|juk|jad|ni)\b|aprit(od|sd|suk|sd|s)\b|szeletel(d|ed|juk|ni)\b|kockaz(d|od|zuk|z|ni)\b|felez(d|ed|zuk)\b|negyedel|hamoz(d|od|zuk|z|ni)\b|pucol(d|od|juk)\b|darabol(d|od|juk)\b)/],
    ['serpenyo', /(serpeny|pirit|dinsztel|olajon|vajon|zsiron|\b(ki|meg|at|ra|ossze)?(sutod|sutjuk|susd|sussuk|sutni|sutve)\b|wok|karamell)/],
    ['labas', /(forral|\b(meg|ossze|puhara|at|ki|be|ugy|tovabb)?fo(zod|zd|zzuk|zni|zve|jon|jenek|j)\b|lobog|fazek|labas|parol|\bvizben|levest|kevergetve)/],
    ['tal', /(kever(?!getve)|habos|habver|felver|kavar|osszeforgat|\btal(ba|ban)\b|panir)/],
    ['talal', /(talal|diszit|megszor|meghint|kinald|locsold|tanyer)/]
  ];
  const BY_TYPE = { leves: 'labas', egytal: 'labas', fozelek: 'labas', teszta: 'labas', rizs: 'labas', tepsi: 'suto', pizza: 'suto', edes: 'tal', kence: 'tal',
    salata: 'vag', wrap: 'vag', burger: 'serpenyo', reggeli: 'serpenyo', hus: 'serpenyo', hal: 'serpenyo' };

  App.cookArtFor = function (text, r) {
    const t = fold(text);
    // a sütő erős jel („süsd 180 fokon”), hacsak nem serpenyőről van szó
    if (RULES[0][1].test(t) && !/serpeny|wok/.test(t)) return 'suto';
    let best = null, at = Infinity;
    for (let i = 0; i < RULES.length; i++) {
      const m = RULES[i][1].exec(t);
      if (m && m.index < at) { at = m.index; best = RULES[i][0]; }
    }
    if (best) return best;
    const d = r && App.dishType ? App.dishType(r).id : null;
    return BY_TYPE[d] || 'labas';
  };
  App.cookArt = function (text, r) {
    const id = App.cookArtFor(text, r), s = SCENES[id];
    return { id: id, name: s.name,
      svg: '<svg class="ca ca-' + id + '" viewBox="0 0 200 116" role="img" aria-label="' + s.name + '">' + s.svg() + '</svg>' };
  };
  App.COOK_SCENES = Object.keys(SCENES);
})();
