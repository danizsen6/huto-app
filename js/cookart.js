// Hűtő app – főzés mód: kis, mozgó rajzok a lépés fajtája szerint (V7.2, V7.3: 24 féle)
// Vágás, darabolás, hús vágása, hámozás, reszelés, nyújtás, kenés, panírozás, keverés, mixer, turmix, tojás, fűszerezés,
// lábas, felöntés, rizs, tészta, leszűrés, serpenyő, bor, sütő, mikró, pihentetés, tálalás.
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

  // V7.3: közös elemek az új rajzokhoz
  function board() {
    return '<ellipse cx="100" cy="108" rx="80" ry="5" fill="#000" opacity=".12"/>' +
      '<rect x="22" y="82" width="156" height="18" rx="9" fill="' + WOOD2 + '"/><rect x="22" y="78" width="156" height="14" rx="7" fill="' + WOOD + '"/><circle cx="164" cy="85" r="3.2" fill="' + WOOD2 + '"/>';
  }
  function knife() {
    return '<g class="ca-knife"><path d="M98 50h56v14c-22 6-42 6-56-2z" fill="' + STEEL + '" stroke="' + STEEL2 + '" stroke-width="1.2"/>' +
      '<path d="M104 53h44" stroke="#fff" stroke-width="1.6" opacity=".8"/>' +
      '<rect x="152" y="49" width="36" height="12" rx="6" fill="' + INK + '"/><circle cx="162" cy="55" r="1.6" fill="' + STEEL2 + '"/><circle cx="176" cy="55" r="1.6" fill="' + STEEL2 + '"/></g>';
  }
  function bowl(fill) {
    return '<ellipse cx="100" cy="110" rx="62" ry="5" fill="#000" opacity=".12"/>' +
      '<path d="M36 62h128c0 26-28 44-64 44S36 88 36 62z" fill="#D5E0EC" stroke="#B9C8DA" stroke-width="1.5"/><path d="M44 74c10 18 30 26 56 26" stroke="#fff" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/>' +
      '<ellipse cx="100" cy="62" rx="64" ry="10" fill="#DCE5EF"/><ellipse cx="100" cy="63" rx="58" ry="7.5" fill="' + fill + '"/>';
  }
  function pot(cx, fill) {
    return '<rect x="' + (cx - 60) + '" y="60" width="12" height="8" rx="4" fill="' + INK + '"/><rect x="' + (cx + 48) + '" y="60" width="12" height="8" rx="4" fill="' + INK + '"/>' +
      '<path d="M' + (cx - 50) + ' 54h100v34a14 14 0 0 1-14 14H' + (cx - 36) + 'a14 14 0 0 1-14-14z" fill="' + INK + '"/>' +
      '<path d="M' + (cx - 42) + ' 62v24" stroke="#fff" stroke-width="3" opacity=".12" stroke-linecap="round"/>' +
      '<ellipse cx="' + cx + '" cy="54" rx="50" ry="9" fill="#56657A"/><ellipse cx="' + cx + '" cy="55" rx="44" ry="6.5" fill="' + fill + '"/>';
  }
  function pan(cx) {
    return '<path d="M' + (cx + 54) + ' 88l46-10" stroke="' + INK2 + '" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M' + (cx - 56) + ' 84h112c-4 14-20 18-56 18s-52-4-56-18z" fill="' + INK + '"/><ellipse cx="' + cx + '" cy="84" rx="56" ry="9" fill="#56657A"/><ellipse cx="' + cx + '" cy="85" rx="49" ry="6.5" fill="#4A586C"/>';
  }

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
    // tál: a fakanál körbe kever, a massza örvénylik (V7.3: a habverős rajz szétesett, helyette fakanál)
    tal: { name: 'Keverés', svg: function () {
      return bowl('#F2D27A') +
        '<g class="ca-swirl2" fill="none" stroke="#E3B23C" stroke-width="2" stroke-linecap="round"><path d="M64 64c14 5 58 5 72 0"/><path d="M78 61c10 3 34 3 44 0"/></g>' +
        '<g class="ca-stir2"><path d="M100 62L128 8" stroke="' + WOOD2 + '" stroke-width="5" stroke-linecap="round"/><ellipse cx="100" cy="63" rx="7" ry="3.4" fill="' + WOOD2 + '"/></g>';
    } },
    // V7.4: kézi habverő – a drótkosár ide-oda csapkod a tálban, a massza habosodik (külön a fakanalas keveréstől és a mixertől)
    habvero: { name: 'Habverés', svg: function () {
      return bowl('#F8EBC8') +
        '<g fill="#fff" opacity=".9">' + [[76, 0], [118, .5], [96, 1], [130, 1.3]].map(function (p) { return '<circle class="ca-foam" style="animation-delay:' + p[1] + 's" cx="' + p[0] + '" cy="62" r="3"/>'; }).join('') + '</g>' +
        '<g class="ca-whisk"><rect x="96.5" y="4" width="7" height="26" rx="3.5" fill="' + INK + '"/><rect x="97.5" y="28" width="5" height="5" rx="1.5" fill="' + STEEL2 + '"/>' +
        '<g fill="none" stroke="' + STEEL2 + '" stroke-width="1.8"><path d="M100 32C84 42 86 60 100 66C114 60 116 42 100 32z"/><path d="M100 32C91 44 92 60 100 66C108 60 109 44 100 32z"/><path d="M100 32V66"/></g></g>';
    } },
    // V7.3: kézi mixer – a két habverőszár pörög, a gép rezeg
    mixer: { name: 'Mixer', svg: function () {
      return bowl('#F6E7C1') +
        '<g class="ca-swirl2" fill="none" stroke="#E9CF8E" stroke-width="2" stroke-linecap="round"><path d="M64 64c14 5 58 5 72 0"/><path d="M78 61c10 3 34 3 44 0"/></g>' +
        '<g class="ca-buzz">' +
        [92, 110].map(function (x, i) {
          return '<g class="ca-beat" style="animation-delay:' + (i * 0.06) + 's"><path d="M' + x + ' 34v22" stroke="' + STEEL2 + '" stroke-width="3" stroke-linecap="round"/>' +
            '<path d="M' + (x - 6) + ' 52c0 10 12 10 12 0c0-6-12-6-12 0z" fill="none" stroke="' + STEEL2 + '" stroke-width="2.2"/></g>';
        }).join('') +
        '<path d="M70 26c0-9 7-14 16-14h40c11 0 18 6 18 15v1c0 8-6 12-14 12H84c-8 0-14-4-14-14z" fill="' + INK + '"/>' +
        '<path d="M88 12c0-7 5-10 12-10h20c7 0 11 4 11 10" fill="none" stroke="' + INK2 + '" stroke-width="5" stroke-linecap="round"/>' +
        '<circle cx="132" cy="25" r="3.4" fill="#8FC1FF"/><path d="M80 22h14M80 28h10" stroke="#fff" stroke-width="1.6" opacity=".25" stroke-linecap="round"/></g>' +
        '<g fill="#F6E7C1">' + [[72, 0], [128, .4], [84, .8]].map(function (p) { return '<circle class="ca-splat" style="animation-delay:' + p[1] + 's" cx="' + p[0] + '" cy="56" r="2"/>'; }).join('') + '</g>';
    } },
    // V7.3: mikró – a tál ide-oda forog a tányéron, az ablak világít, megy a számláló
    mikro: { name: 'Mikró', svg: function () {
      return '<ellipse cx="100" cy="110" rx="74" ry="4" fill="#000" opacity=".12"/>' +
        '<rect x="26" y="14" width="148" height="92" rx="12" fill="' + INK + '"/>' +
        '<rect x="36" y="24" width="96" height="72" rx="8" fill="#1E2733"/><rect class="ca-glow2" x="36" y="24" width="96" height="72" rx="8" fill="#FFE29A"/>' +
        '<ellipse cx="84" cy="86" rx="34" ry="5" fill="#CFD8E3"/>' +
        '<g class="ca-turn"><path d="M66 70h36c0 10-8 15-18 15s-18-5-18-15z" fill="#8FC1FF"/><ellipse cx="84" cy="70" rx="18" ry="3.6" fill="#E8A33D"/></g>' +
        '<g class="ca-steam" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round">' + [-7, 7].map(function (dx, i) { return '<path style="animation-delay:' + (i * 0.6) + 's" d="M' + (84 + dx) + ' 62c-3-4 3-6 0-11"/>'; }).join('') + '</g>' +
        '<rect x="135" y="30" width="3" height="60" rx="1.5" fill="#8B98AA"/>' +
        '<rect x="142" y="26" width="26" height="13" rx="3" fill="#1E2733"/>' +
        '<text class="ca-blink" x="155" y="35.5" text-anchor="middle" font-size="8.5" font-weight="800" font-family="Manrope, system-ui, sans-serif" fill="#7CE0A0">1:30</text>' +
        [50, 62, 74].map(function (y) { return '<circle cx="149" cy="' + y + '" r="3.4" fill="#8B98AA"/><circle cx="161" cy="' + y + '" r="3.4" fill="#8B98AA"/>'; }).join('');
    } },
    // V7.3: darabolás – a kés ritmusra vág, a kockák ugrálnak
    kocka: { name: 'Darabolás', svg: function () {
      return board() +
        '<path d="M98 80a19 15 0 0 1 38 0z" fill="#F4E6C8"/><path d="M104 80a13 10 0 0 1 26 0M110 80a7 5 0 0 1 14 0" fill="none" stroke="#E2D2AE" stroke-width="1.4"/>' +
        [[36, 72, '#F4E6C8', 0], [46, 72, '#D9482B', .3], [56, 72, '#F4E6C8', .6], [41, 64, '#7DB35A', .15], [51, 64, '#F4E6C8', .45], [66, 72, '#7DB35A', .75], [61, 64, '#D9482B', .9], [76, 72, '#F4E6C8', .2]].map(function (c) {
          return '<rect class="ca-hop" style="animation-delay:' + c[3] + 's" x="' + c[0] + '" y="' + c[1] + '" width="8" height="8" rx="1.8" fill="' + c[2] + '" stroke="#000" stroke-opacity=".06"/>';
        }).join('') + knife(0);
    } },
    // V7.3: hús vágása – a kés fűrészel, a szeletek elválnak
    hus: { name: 'Hús vágása', svg: function () {
      return board() +
        '<path d="M34 78c0-11 15-17 38-17s42 4 42 14c0 8-18 11-40 11s-40-1-40-8z" fill="#C8553D" stroke="#F1D2C0" stroke-width="3"/>' +
        '<path d="M50 70c10-3 22-3 30 0M58 76c8-2 18-2 26 0" stroke="#E8A08F" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
        [0, 1].map(function (i) { return '<path class="ca-slide" style="animation-delay:' + (i * 0.9) + 's" d="M' + (122 + i * 14) + ' 62c5 0 8 5 8 12s-3 12-8 12c-3 0-4-5-4-12s1-12 4-12z" fill="#C8553D" stroke="#F1D2C0" stroke-width="2"/>'; }).join('') +
        '<g class="ca-saw"><path d="M110 30l6 0 6 40-10 4z" fill="' + STEEL + '" stroke="' + STEEL2 + '" stroke-width="1.2"/><rect x="108" y="10" width="11" height="24" rx="5" fill="' + INK + '"/></g>';
    } },
    // V7.3: fűszerezés – a sószóró ráz, a borsdaráló forog, a szemek hullanak
    fuszer: { name: 'Fűszerezés', svg: function () {
      return '<g transform="translate(0 6)">' + pan(96) + '</g>' +
        [[76, '#D9482B'], [92, '#7DB35A'], [108, '#F4E6C8'], [120, '#D9482B']].map(function (p) { return '<rect x="' + (p[0] - 4) + '" y="87" width="8" height="6" rx="2.5" fill="' + p[1] + '"/>'; }).join('') +
        '<g class="ca-shake"><g transform="rotate(150 128 30)"><rect x="116" y="14" width="24" height="34" rx="7" fill="#EEF3F8" stroke="' + STEEL2 + '" stroke-width="1.4"/><rect x="114" y="8" width="28" height="11" rx="4" fill="' + INK + '"/>' +
        '<circle cx="122" cy="11" r="1.2" fill="#fff"/><circle cx="128" cy="11" r="1.2" fill="#fff"/><circle cx="134" cy="11" r="1.2" fill="#fff"/></g></g>' +
        '<g>' + [[118, 0], [124, .25], [112, .5], [128, .75], [120, 1]].map(function (p) { return '<circle class="ca-grain" style="animation-delay:' + p[1] + 's" cx="' + p[0] + '" cy="52" r="1.5" fill="#fff" stroke="#8B98AA" stroke-width=".8"/>'; }).join('') + '</g>' +
        '<g transform="translate(-14 20)"><g class="ca-mill"><path d="M58 8h14l2 6-3 30H59l-3-30z" fill="' + INK2 + '"/><circle cx="65" cy="6" r="4" fill="' + INK + '"/></g>' +
        '<g fill="' + INK2 + '">' + [[62, .1], [68, .4], [65, .7]].map(function (p) { return '<circle class="ca-grain" style="animation-delay:' + p[1] + 's" cx="' + p[0] + '" cy="48" r="1.4"/>'; }).join('') + '</g></g>';
    } },
    // V7.3: felöntés – a kancsóból folyik a víz a lábasba
    felont: { name: 'Felöntés', svg: function () {
      return flames(96) + pot(96, '#E8A33D') +
        '<ellipse class="ca-ripple" cx="110" cy="55" rx="10" ry="2.6" fill="none" stroke="#F6C870" stroke-width="1.6"/>' +
        '<path class="ca-stream" d="M127 32c-6 6-11 13-14 22" stroke="#8FC1FF" stroke-width="5" stroke-linecap="round" fill="none"/>' +
        '<g transform="rotate(-38 150 30)"><path d="M134 10h30l-3 36a6 6 0 0 1-6 6h-12a6 6 0 0 1-6-6z" fill="#DCE8F5" stroke="#AEBDCF" stroke-width="1.4"/>' +
        '<path d="M137 26h24l-1.6 19a5 5 0 0 1-5 4.6h-10.8a5 5 0 0 1-5-4.6z" fill="#8FC1FF"/><path d="M164 16c9 0 9 18 0 18" stroke="#AEBDCF" stroke-width="3" fill="none"/><path d="M134 10l-6 5h8z" fill="#DCE8F5"/></g>';
    } },
    // V7.3: bor – az üvegből a serpenyőbe folyik, sistereg
    bor: { name: 'Bor hozzáadása', svg: function () {
      return flames(92) + '<g transform="translate(0 -9)">' + pan(92) + '</g>' +
        '<path class="ca-stream" d="M126 16c-8 12-15 30-18 52" stroke="#8E2A3E" stroke-width="4" stroke-linecap="round" fill="none"/>' +
        '<ellipse cx="104" cy="76" rx="20" ry="4" fill="#8E2A3E" opacity=".55"/>' +
        '<g transform="rotate(-52 152 34)"><rect x="140" y="22" width="24" height="46" rx="7" fill="#5B2333"/><rect x="147" y="2" width="10" height="24" rx="3" fill="#5B2333"/>' +
        '<rect x="143" y="38" width="18" height="17" rx="2" fill="#F1E3C6"/><path d="M146 44h12M146 49h8" stroke="#C38A50" stroke-width="1.4"/><rect x="147" y="2" width="10" height="5" rx="2" fill="#C8A25B"/></g>' +
        steam(92, 56);
    } },
    // V7.3: rizs főzése – a bögréből hullik a rizs a lábasba, bugyog
    rizs: { name: 'Rizsfőzés', svg: function () {
      return flames(96) + pot(96, '#F6F1E4') +
        [[78, 54], [88, 56], [100, 53], [110, 56], [118, 54], [94, 52]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="2.4" ry="1.1" fill="#fff" stroke="#E2D8C0" stroke-width=".6"/>'; }).join('') +
        [[86, 0], [106, .7]].map(function (b) { return '<circle class="ca-bub" style="animation-delay:' + b[1] + 's" cx="' + b[0] + '" cy="55" r="2.4" fill="#fff"/>'; }).join('') +
        '<g>' + [[124, 0], [128, .2], [121, .4], [126, .6], [130, .8]].map(function (p) { return '<ellipse class="ca-grain" style="animation-delay:' + p[1] + 's" cx="' + p[0] + '" cy="38" rx="2.2" ry="1" fill="#fff" stroke="#C5D0DC" stroke-width=".6"/>'; }).join('') + '</g>' +
        '<g transform="translate(0 10) rotate(-40 148 20)"><path d="M134 6h28l-3 24a5 5 0 0 1-5 4h-12a5 5 0 0 1-5-4z" fill="#8FC1FF"/><path d="M162 12c7 0 7 12 0 12" stroke="#6AAEFF" stroke-width="3" fill="none"/></g>';
    } },
    // V7.3: tészta főzése – a csipesz emelgeti a spagettit, gőzölög
    teszta: { name: 'Tésztafőzés', svg: function () {
      return flames(100) + pot(100, '#CFE3F5') +
        '<path d="M70 55c6-4 12 3 18-1s12 3 18-1 12 3 18-1" stroke="#F2D27A" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
        '<g class="ca-lift"><path d="M95 56c-3-8-2-16 1-22M101 56c0-8 0-16-1-22M107 56c3-8 2-16-2-22" stroke="#F2D27A" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
        '<path d="M99 2l-6 32M101 2l6 32" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round"/><rect x="95" y="0" width="10" height="7" rx="3" fill="' + INK + '"/>' +
        '<path d="M92 34h4M104 34h4" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round"/></g>' +
        steam(132, 40);
    } },
    // V7.3: leszűrés – a szűrőből csöpög a víz, gőzölög
    szur: { name: 'Leszűrés', svg: function () {
      return '<ellipse cx="100" cy="112" rx="58" ry="4" fill="#000" opacity=".12"/>' +
        '<path d="M44 60h112c0 24-24 40-56 40S44 84 44 60z" fill="#8B98AA"/><ellipse cx="100" cy="60" rx="56" ry="9" fill="#AEBDCF"/>' +
        [[70, 74], [86, 80], [100, 82], [114, 80], [130, 74], [78, 88], [94, 92], [108, 92], [122, 88]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.2" fill="#5E6B7E"/>'; }).join('') +
        '<rect x="30" y="57" width="16" height="6" rx="3" fill="#8B98AA"/><rect x="154" y="57" width="16" height="6" rx="3" fill="#8B98AA"/>' +
        '<path d="M60 60c8-10 14 2 22-6s14 4 22-4 14 4 22-4 12 6 16 4" stroke="#F2D27A" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<g fill="#8FC1FF">' + [[84, 0], [100, .35], [116, .7], [92, 1.05], [108, 1.4]].map(function (p) { return '<ellipse class="ca-drip" style="animation-delay:' + p[1] + 's" cx="' + p[0] + '" cy="100" rx="1.8" ry="2.6"/>'; }).join('') + '</g>' +
        steam(100, 44);
    } },
    // V7.3: tojás feltörése – a héj kettényílik, a sárgája a tálba csöppen
    tojas: { name: 'Tojás feltörése', svg: function () {
      return bowl('#F6E7C1') +
        '<g class="ca-yolk"><ellipse cx="100" cy="46" rx="9" ry="5" fill="#fff" opacity=".9"/><circle cx="100" cy="46" r="5" fill="#F2B544"/></g>' +
        '<path class="ca-egg-l" d="M100 12c-9 0-16 9-16 19 0 6 3 10 7 12l4-4 4 4 1-2z" fill="#F7EBDD" stroke="#E2CDB4" stroke-width="1.2"/>' +
        '<path class="ca-egg-r" d="M100 12c9 0 16 9 16 19 0 6-3 10-7 12l-4-4-4 4-1-2z" fill="#F7EBDD" stroke="#E2CDB4" stroke-width="1.2"/>';
    } },
    // V7.3: turmixolás – a botmixer rezeg, a leves örvénylik
    turmix: { name: 'Turmixolás', svg: function () {
      return pot(100, '#E9A24A') +
        '<g class="ca-swirl2" fill="none" stroke="#F6C870" stroke-width="2" stroke-linecap="round"><path d="M70 56c10 4 50 4 60 0"/><path d="M82 54c8 2 28 2 36 0"/></g>' +
        '<g class="ca-buzz"><rect x="92" y="2" width="18" height="30" rx="8" fill="' + INK + '"/><circle cx="101" cy="12" r="2.6" fill="#8FC1FF"/>' +
        '<rect x="98" y="30" width="6" height="20" fill="' + STEEL2 + '"/><path d="M93 52c0-4 4-6 8-6s8 2 8 6z" fill="' + STEEL2 + '"/></g>' +
        '<g fill="#E9A24A">' + [[84, 0], [118, .5]].map(function (p) { return '<circle class="ca-splat" style="animation-delay:' + p[1] + 's" cx="' + p[0] + '" cy="50" r="2.2"/>'; }).join('') + '</g>' +
        '<rect x="40" y="104" width="120" height="6" rx="3" fill="' + INK2 + '" opacity=".35"/>';
    } },
    // V7.3: kenés – a kés ide-oda húzza a krémet a kenyéren
    ken: { name: 'Kenés', svg: function () {
      return board() +
        '<path d="M50 80c-6 0-8-9-5-15 3-7 11-11 19-11 6-7 26-7 32 0 9 0 17 4 20 11 3 6 1 15-5 15z" fill="#E9C08A" stroke="#C98B4F" stroke-width="2.4"/>' +
        '<path class="ca-spread" d="M54 74c-2-6 2-12 10-12 6-6 24-6 30 0 8 0 14 4 15 10 0 2 0 2-1 2z" fill="#FFF1C7"/>' +
        '<g class="ca-swipe"><path d="M92 48l30-8c5-1 8 3 4 6l-30 10z" fill="' + STEEL + '" stroke="' + STEEL2 + '" stroke-width="1.2"/><path d="M124 40l26-8" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/></g>';
    } },
    // V7.3: panírozás – a hús sorban megmártózik a lisztben, a tojásban és a morzsában
    panir: { name: 'Panírozás', svg: function () {
      return [[44, '#F7F3EA'], [100, '#F6D36B'], [156, '#D9A55B']].map(function (p) {
        return '<ellipse cx="' + p[0] + '" cy="96" rx="26" ry="9" fill="#fff" stroke="#DCE5EF" stroke-width="1.4"/><ellipse cx="' + p[0] + '" cy="95" rx="19" ry="5.4" fill="' + p[1] + '"/>';
      }).join('') +
        [[150, 94], [158, 96], [162, 93], [152, 97]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.2" fill="#B9803C"/>'; }).join('') +
        '<g class="ca-dip"><path d="M30 70c0-6 8-9 14-9s14 3 14 9-6 9-14 9-14-3-14-9z" fill="#E9B48A" stroke="#D99B6C" stroke-width="1.4"/></g>' +
        '<g class="ca-fork"><path d="M40 20l6 36" stroke="' + STEEL2 + '" stroke-width="3" stroke-linecap="round"/><path d="M41 18l-1-10M45 18l1-10M43 18v-10" stroke="' + STEEL2 + '" stroke-width="2" stroke-linecap="round"/></g>';
    } },
    // V7.3: hámozás – a hámozó végigmegy a krumplin, a héj lecsavarodik
    hamoz: { name: 'Hámozás', svg: function () {
      return board() +
        '<ellipse cx="92" cy="64" rx="32" ry="20" fill="#C9A26B"/><path class="ca-patch" d="M70 60c6-10 30-12 40-4 4 4 2 12-6 14-14 4-30 0-34-10z" fill="#F1E3B8"/>' +
        '<circle cx="80" cy="74" r="1.6" fill="#9E7A44"/><circle cx="108" cy="56" r="1.4" fill="#9E7A44"/>' +
        '<path class="ca-curl" d="M126 60c8 2 10 10 4 14s-12-2-8-6 10 0 8 8" stroke="#B48A55" stroke-width="3.2" fill="none" stroke-linecap="round"/>' +
        '<g class="ca-peel"><path d="M112 44l14 10" stroke="' + STEEL2 + '" stroke-width="4" stroke-linecap="round"/><path d="M126 54l26 18" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/></g>';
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
      // V7.4: újrarajzolva: tál, rajta konyharuhával letakart, lassan emelkedő tészta, mellette óra
      return '<ellipse cx="80" cy="110" rx="52" ry="5" fill="#000" opacity=".12"/>' +
        '<path d="M30 64h100c0 24-22 42-50 42S30 88 30 64z" fill="#D5E0EC" stroke="#B9C8DA" stroke-width="1.5"/><path d="M40 76c8 14 22 21 40 22" stroke="#fff" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/>' +
        '<g class="ca-rise"><path d="M36 64C38 44 56 34 80 34s42 10 44 30z" fill="#F1E3C6"/>' +
        '<path d="M32 68C34 42 54 30 80 30s46 12 48 38l-3 9-7-6-7 6-7-6-7 6-7-6-7 6-7-6-7 6-7-6-7 6-7-6-7 6-3-9z" fill="#FBF1DE" stroke="#E3CFA8" stroke-width="1.2"/>' +
        '<g stroke="#D9574A" stroke-width="2.6" opacity=".8" fill="none" stroke-linecap="round"><path d="M42 52c10-8 24-12 38-12s28 4 38 12"/><path d="M38 64c12-7 26-10 42-10s30 3 42 10"/></g></g>' +
        '<circle cx="156" cy="44" r="26" fill="#fff"/><circle cx="156" cy="44" r="26" fill="none" stroke="' + INK + '" stroke-width="4"/>' +
        [0, 90, 180, 270].map(function (a) { return '<path d="M156 22v4" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round" transform="rotate(' + a + ' 156 44)"/>'; }).join('') +
        '<path class="ca-hand-h" d="M156 44v-11" stroke="' + INK + '" stroke-width="3.4" stroke-linecap="round"/>' +
        '<path class="ca-hand-m" d="M156 44v-18" stroke="#1F6FD1" stroke-width="2.4" stroke-linecap="round"/><circle cx="156" cy="44" r="2.6" fill="' + INK + '"/>';
    } },
    // ===== V7.5: 13 új jelenet (animáció-mátrix alapján) =====
    // forralás: tiszta víz a lábasban, nagy buborékok, gőz (fakanál nélkül)
    forral: { name: 'Forralás', svg: function () {
      return flames(100) + pot(100, '#A9D1F5') +
        [[76, 0], [90, .35], [104, .7], [118, .2], [84, 1.05], [112, 1.25], [124, .9]].map(function (b) { return '<circle class="ca-bub" style="animation-delay:' + b[1] + 's" cx="' + b[0] + '" cy="55" r="3.4" fill="#E6F3FF"/>'; }).join('') +
        steam(100, 36);
    } },
    // fedő alatt: a fedő finoman meg-megemelkedik, oldalt kiszökik a gőz
    fedo: { name: 'Fedő alatt', svg: function () {
      return flames(100) + pot(100, '#E8A33D') +
        '<g class="ca-lid"><path d="M46 52c0-14 108-14 108 0z" fill="#6B7A90"/><ellipse cx="100" cy="52" rx="55" ry="5" fill="#56657A"/><path d="M60 44c12-6 44-8 62-4" stroke="#fff" stroke-width="2.4" fill="none" opacity=".25" stroke-linecap="round"/>' +
        '<rect x="90" y="32" width="20" height="7" rx="3.5" fill="' + INK2 + '"/></g>' +
        '<g class="ca-steam" fill="none" stroke="#AEBDCF" stroke-width="2.4" stroke-linecap="round"><path d="M150 46c4-4-3-8 2-13"/><path style="animation-delay:.8s" d="M52 46c-4-4 3-8-2-13"/></g>';
    } },
    // bő olajban sütés: aranyszínű falatok úsznak, körülöttük pezseg az olaj
    olaj: { name: 'Olajban sütés', svg: function () {
      return flames(100) + pot(100, '#F2C94C') +
        '<g class="ca-float"><rect x="74" y="49" width="20" height="11" rx="5.5" fill="#D99A3C"/><path d="M78 52h12" stroke="#B9772A" stroke-width="1.4" stroke-linecap="round"/></g>' +
        '<g class="ca-float" style="animation-delay:.6s"><rect x="108" y="50" width="18" height="10" rx="5" fill="#E3AC4B"/><path d="M112 53h10" stroke="#B9772A" stroke-width="1.4" stroke-linecap="round"/></g>' +
        [[70, 0], [98, .2], [104, .5], [130, .3], [88, .8], [122, 1]].map(function (b) { return '<circle class="ca-bub" style="animation-delay:' + b[1] + 's" cx="' + b[0] + '" cy="55" r="1.8" fill="#FFF1B8"/>'; }).join('') +
        '<g class="ca-sizzle" fill="none" stroke="#8B98AA" stroke-width="1.8" stroke-linecap="round" opacity=".7"><path d="M64 42c-2-3 2-5 0-8"/><path d="M136 42c-2-3 2-5 0-8"/></g>';
    } },
    // grill / nyárs: rács a parázs fölött, a nyársak lassan fordulnak, füst száll
    grill: { name: 'Grillezés', svg: function () {
      return flames(100) +
        '<path d="M42 74h116l-8 26H50z" fill="' + INK + '"/><rect x="36" y="66" width="128" height="8" rx="4" fill="' + INK2 + '"/>' +
        '<g stroke="#8B98AA" stroke-width="2" stroke-linecap="round">' + [52, 68, 84, 100, 116, 132, 148].map(function (x) { return '<path d="M' + x + ' 64v4"/>'; }).join('') + '</g>' +
        [0, 1].map(function (k) {
          const y = 52 + k * 8;
          return '<g class="ca-turn" style="animation-delay:' + (k * 0.7) + 's"><path d="M44 ' + y + 'h112" stroke="#C98B4F" stroke-width="2.6" stroke-linecap="round"/>' +
            [[62, '#B5552E'], [80, '#7DB35A'], [98, '#B5552E'], [116, '#F4E6C8'], [134, '#B5552E']].map(function (p) { return '<rect x="' + (p[0] - 7) + '" y="' + (y - 6) + '" width="14" height="12" rx="4" fill="' + p[1] + '"/>'; }).join('') +
            '<path d="M58 ' + (y - 2) + 'l4 4M94 ' + (y - 2) + 'l4 4M130 ' + (y - 2) + 'l4 4" stroke="#7A3416" stroke-width="1.6" stroke-linecap="round" opacity=".7"/></g>';
        }).join('') + steam(100, 34);
    } },
    // öblítés / áztatás: csapból csepeg a víz a szűrőbe, alul kicsöpög
    mos: { name: 'Öblítés', svg: function () {
      return '<ellipse cx="100" cy="110" rx="60" ry="4" fill="#000" opacity=".12"/>' +
        '<path d="M58 10h46a8 8 0 0 1 8 8v10" fill="none" stroke="' + STEEL2 + '" stroke-width="8" stroke-linecap="round"/><rect x="50" y="4" width="16" height="12" rx="4" fill="' + INK + '"/><rect x="106" y="26" width="12" height="6" rx="3" fill="' + INK + '"/>' +
        '<g fill="#6AAEFF">' + [0, .35, .7].map(function (d, i) { return '<path class="ca-drop" style="animation-delay:' + d + 's" d="M' + (110 + (i - 1) * 3) + ' 36c-3 4-3 7 0 8c3-1 3-4 0-8z"/>'; }).join('') + '</g>' +
        '<path d="M52 64h96c0 22-20 34-48 34S52 86 52 64z" fill="' + STEEL + '" stroke="' + STEEL2 + '" stroke-width="1.5"/><ellipse cx="100" cy="64" rx="48" ry="7" fill="#DCE5EF"/>' +
        '<g fill="#B9C8DA">' + [[72, 76], [86, 82], [100, 84], [114, 82], [128, 76], [80, 90], [100, 92], [120, 90]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.8"/>'; }).join('') + '</g>' +
        '<g>' + [[84, '#E7C873'], [96, '#E2B65A'], [108, '#E7C873'], [118, '#D9A94A'], [90, '#E2B65A']].map(function (p, i) { return '<circle cx="' + p[0] + '" cy="' + (62 + (i % 2) * 2) + '" r="4" fill="' + p[1] + '"/>'; }).join('') + '</g>' +
        '<g fill="#8FC1FF">' + [[86, .2], [100, .6], [114, 0]].map(function (p) { return '<circle class="ca-drip" style="animation-delay:' + p[1] + 's" cx="' + p[0] + '" cy="98" r="1.8"/>'; }).join('') + '</g>';
    } },
    // villával törés / pépesítés: a villa le-föl nyom a tálban
    tor: { name: 'Pépesítés', svg: function () {
      return bowl('#EAD38A') +
        '<g fill="#D9BC62">' + [[74, 60], [90, 64], [112, 61], [126, 64]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="6" ry="3"/>'; }).join('') + '</g>' +
        '<g class="ca-press"><g transform="rotate(24 104 56)"><rect x="100" y="2" width="8" height="34" rx="4" fill="' + INK + '"/>' +
        '<path d="M94 36h20v6c0 4-3 6-6 6h-8c-3 0-6-2-6-6z" fill="' + STEEL + '" stroke="' + STEEL2 + '" stroke-width="1.2"/>' +
        '<path d="M96 46v14M101.3 46v14M106.6 46v14M112 46v14" stroke="' + STEEL2 + '" stroke-width="2.4" stroke-linecap="round"/></g></g>';
    } },
    // mozsár: a törő körbe-körbe dörzsöl, fűszerdarabkák pattannak
    mozsar: { name: 'Mozsárban törés', svg: function () {
      return '<ellipse cx="100" cy="110" rx="50" ry="4.5" fill="#000" opacity=".12"/>' +
        '<path d="M58 66h84c0 24-18 40-42 40S58 90 58 66z" fill="#8B98AA"/><path d="M66 78c6 14 18 20 34 20" stroke="#fff" stroke-width="3" fill="none" opacity=".25" stroke-linecap="round"/>' +
        '<ellipse cx="100" cy="66" rx="44" ry="8" fill="#A9B5C4"/><ellipse cx="100" cy="67" rx="37" ry="5.5" fill="#6E5A3C"/>' +
        '<g fill="#C9832F">' + [[84, 0], [104, .4], [118, .8]].map(function (p) { return '<circle class="ca-splat" style="animation-delay:' + p[1] + 's" cx="' + p[0] + '" cy="60" r="2"/>'; }).join('') + '</g>' +
        '<g class="ca-pound"><path d="M96 64L130 14" stroke="#B9C2CE" stroke-width="12" stroke-linecap="round"/><path d="M96 64L106 50" stroke="#9AA5B3" stroke-width="15" stroke-linecap="round"/></g>';
    } },
    // rétegezés: tűzálló tál rétegekkel, a tetejére sajt hullik
    reteg: { name: 'Rétegezés', svg: function () {
      return '<ellipse cx="100" cy="108" rx="70" ry="4.5" fill="#000" opacity=".12"/>' +
        '<rect x="28" y="64" width="10" height="8" rx="3" fill="' + STEEL2 + '"/><rect x="162" y="64" width="10" height="8" rx="3" fill="' + STEEL2 + '"/>' +
        '<rect x="34" y="56" width="132" height="48" rx="12" fill="' + STEEL + '" stroke="' + STEEL2 + '" stroke-width="1.5"/>' +
        '<rect x="42" y="62" width="116" height="9" rx="3" fill="#F2D27A"/><rect x="42" y="71" width="116" height="8" fill="#D9482B"/><rect x="42" y="79" width="116" height="8" fill="#F4E6C8"/><rect x="42" y="87" width="116" height="10" rx="3" fill="#F2D27A"/>' +
        '<path d="M42 71h116M42 79h116M42 87h116" stroke="#fff" stroke-width="1" opacity=".5"/>' +
        '<g fill="#F7D774">' + [[64, 0], [84, .45], [104, .2], [124, .7], [144, .35], [74, .9], [134, 1.1]].map(function (p) { return '<rect class="ca-shred" style="animation-delay:' + p[1] + 's" x="' + p[0] + '" y="22" width="3" height="9" rx="1.5"/>'; }).join('') + '</g>';
    } },
    // töltés / tekerés: tortilla a deszkán, a tekercs ide-oda gördül rajta
    tolt: { name: 'Töltés, tekerés', svg: function () {
      return board() +
        '<rect x="34" y="64" width="132" height="14" rx="7" fill="#F1D59B"/><path d="M40 70h120" stroke="#E2BE77" stroke-width="1.4" stroke-dasharray="3 5"/>' +
        '<g>' + [[52, '#7DB35A'], [70, '#D9482B'], [88, '#F2B544'], [106, '#7DB35A'], [124, '#B5552E'], [142, '#D9482B']].map(function (p) { return '<circle cx="' + p[0] + '" cy="66" r="4" fill="' + p[1] + '"/>'; }).join('') + '</g>' +
        '<g class="ca-roll"><rect x="86" y="46" width="28" height="30" rx="14" fill="#EBC982"/><path d="M92 54c4 6 12 6 16 0" stroke="#D3A85C" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M92 66c4 5 12 5 16 0" stroke="#D3A85C" stroke-width="2" fill="none" stroke-linecap="round"/></g>';
    } },
    // hűtés: hűtőszekrény, apró dér-csillagok, 4 fok
    hut: { name: 'Hűtés', svg: function () {
      return '<ellipse cx="100" cy="110" rx="46" ry="4" fill="#000" opacity=".12"/>' +
        '<rect x="66" y="6" width="68" height="102" rx="12" fill="' + STEEL + '" stroke="' + STEEL2 + '" stroke-width="1.5"/><path d="M66 44h68" stroke="' + STEEL2 + '" stroke-width="1.5"/>' +
        '<rect x="122" y="16" width="4" height="18" rx="2" fill="' + STEEL2 + '"/><rect x="122" y="54" width="4" height="26" rx="2" fill="' + STEEL2 + '"/>' +
        '<rect x="78" y="58" width="34" height="14" rx="4" fill="#1E2733"/><text x="95" y="68.5" text-anchor="middle" font-size="9.5" font-weight="800" font-family="Manrope, system-ui, sans-serif" fill="#8FC1FF">4°</text>' +
        '<g class="ca-spark" fill="#8FC1FF"><path d="M44 30l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M156 52l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z"/></g>' +
        '<g class="ca-frost" fill="none" stroke="#8FC1FF" stroke-width="1.8" stroke-linecap="round"><path d="M160 24v14M153 31h14M155 26l10 10M165 26l-10 10"/></g>';
    } },
    // pácolás: hús a tálban, a pác körbe fut rajta, zöldfűszer hullik bele
    pac: { name: 'Pácolás', svg: function () {
      return bowl('#B4532A') +
        '<g class="ca-swirl2" fill="none" stroke="#D97A4A" stroke-width="2" stroke-linecap="round"><path d="M64 64c14 5 58 5 72 0"/><path d="M78 61c10 3 34 3 44 0"/></g>' +
        '<g class="ca-dip"><path d="M78 60c0-8 8-12 16-10s12 8 8 12c-4 3-20 4-24-2z" fill="#E58C7A"/><path d="M106 60c2-7 12-10 18-6s4 10-2 11c-6 1-15 1-16-5z" fill="#E07E6A"/></g>' +
        '<g fill="#5E9C55">' + [[86, 0], [104, .5], [118, 1]].map(function (p) { return '<ellipse class="ca-herb" style="animation-delay:' + p[1] + 's" cx="' + p[0] + '" cy="22" rx="2.6" ry="1.4"/>'; }).join('') + '</g>';
    } },
    // klopfolás: a hússzelet a deszkán, a klopfoló üti, a hús ellapul
    klopfol: { name: 'Klopfolás', svg: function () {
      return board() +
        '<g class="ca-flat"><path d="M54 74c0-8 18-12 46-12s46 4 46 12-18 8-46 8-46 0-46-8z" fill="#E58C7A"/><path d="M70 70c10-3 40-3 58 0" stroke="#F4B3A4" stroke-width="2" fill="none" stroke-linecap="round"/></g>' +
        '<g class="ca-mallet"><rect x="120" y="22" width="40" height="7" rx="3.5" fill="' + WOOD2 + '" transform="rotate(-24 120 26)"/>' +
        '<rect x="96" y="22" width="24" height="26" rx="5" fill="' + STEEL2 + '"/><path d="M98 44h20M98 40h20" stroke="#9AA5B3" stroke-width="1.6"/></g>';
    } },
    // hozzáadás: a lábasba falatok, zöldségek potyognak
    hozzaad: { name: 'Hozzáadás', svg: function () {
      return flames(100) + pot(100, '#E8A33D') +
        [[82, '#F08A3C', 0], [96, '#7DB35A', .35], [110, '#F4E6C8', .7], [120, '#D9482B', 1.05], [90, '#F2B544', 1.4]].map(function (p) {
          return '<rect class="ca-herb" style="animation-delay:' + p[2] + 's" x="' + (p[0] - 4) + '" y="10" width="8" height="7" rx="2.5" fill="' + p[1] + '"/>';
        }).join('') + steam(100, 36);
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


  // A lépés szövegéből a művelet (V7.3: 24 féle). Szintek: 1 = egyedi, jellegzetes művelet (sütő, mikró, bor, mixer…),
  // 2 = hőkezelés (serpenyő, lábas, pihentetés), 3 = előkészítés (vágás, keverés, fűszerezés…), 4 = tálalás.
  // Az alacsonyabb szint nyer („felkockázod … és 15 percig főzöd” → főzés); egy szinten belül az, ami előbb szerepel.
  // A melléknévi alakok (vágott, kockázott, reszelt) nem számítanak műveletnek.
  const MEAT = /(\bhus(t|ok|okat|os|nak|ra|ba|bol|darab|szelet)?\b|csirke|csirkemell|kacsamell|pulykamell|\bcomb|marha|sertes|karaj|oldalas|steak|szuzpecsen|\bfile\b|filet|lazac|kacsa|pulyka|barany)/;
  const RULES = [
    ['mikro', 2, /(mikro)/],
    ['bor', 0, function (t, lo) { const m = /(^|[^a-záéíóöőúüű])(bor(t|ral|ban)?|vörösbor(ral|t|ban)?|fehérbor(ral|t|ban)?|borral|sake|mirin)(?![a-záéíóöőúüű])/.exec(lo); return m ? m.index : -1; }],
    ['mixer', 1, function (t) { if (/(villaval|kanallal|fakanal|habverovel|botmixer)/.test(t)) return -1; const m = /(mixer|robotgep|habosra (ver|kever)|kemeny habba|habbava ver|gepp?el (fel)?ver)/.exec(t); return m ? m.index : -1; }],
    ['habvero', 1, /(habvero|habverovel|villaval (habosra |fel)?ver(ed|d|jed)|villaval (jol )?felver)/], // V7.4: csak ha tényleg gép kell; a sima keverés a tál
    // V7.5: új, jellegzetes műveletek (animáció-mátrix)
    ['mozsar', 1, /(mozsar|\b(ossze|meg)?zuz(od|d|zuk)\b|\b(meg|durvara )?orl(od|d|jod)\b)/],
    ['klopfol', 1, /(klopfol|kiverd|kiklopf|husklopfol)/],
    ['olaj', 1, /((bo|forro|forrositott) olaj(ba|ban)|olajban (ki)?sut|\bfritt|olajba csusztat|olajba teszed)/],
    ['grill', 1, function (t) { if (/talal/.test(t) && !/(sut|grillen|grillez)/.test(t)) return -1; const m = /(grill|nyars|roston|faszen|parazs)/.exec(t); return m ? m.index : -1; }],
    ['hut', 1, /(hutobe|hutoben|hutsd|hutsuk|lehut(od|ed|jed|juk)\b|behut(od|sd|juk)\b|fagyaszt)/],
    ['tor', 2, /(villaval (ossze|pepes|durvan |)?tor|pepesre tor|\b(ossze|szet)tor(od|d|jed|juk)\b|krumplinyomo)/],
    ['tal', 2, function (t) { if (/(serpeny|labas|fazek|\bwok|tepsi|edeny|\blab(a)?ban)/.test(t)) return -1; const m = /(\b(ossze|ki|el|bele|at|fel)?kever(ed|d|jed|juk|ni|ve)?\b|\bkavar|\bfelver(ed|d|jed|juk)\b|csomomentes)/.exec(t); return m ? m.index : -1; }],
    ['turmix', 1, /(turmix|botmixer|puresit|aprito(gep)?ben|robotgep|simara pepesit)/],
    ['panir', 1, /(panir|morzsaba|morzsaban|lisztbe, (felvert )?tojasba)/],
    ['tojas', 1, function (t) { if (!/tojas/.test(t)) return -1; const m = /(\b(fel|ra|bele)?(utod|usd|utjuk)\b|feltor(od|d|juk)\b)/.exec(t); return m ? m.index : -1; }],
    ['szur', 1, /(leszur|szurod le|szurd le|szuron|szitan at|szitara|szurobe|lecsepegtet|lecsopogtet)/],
    ['rizs', 1, function (t) { return /rizs/.test(t) && /(\bfo(zod|zd|zzuk|z|v)|megfoz|parol|felszivja|fedo alatt)/.test(t) ? t.search(/rizs/) : -1; }],
    ['teszta', 1, function (t) { return /(teszt|spaget|makaron|penne|nokedl|galusk|gnocc|ramen|udon|metelt|fusilli|tagliatell)/.test(t) && /(lobogo|\b(meg|ki)?fo(zod|zd|zzuk)\b|sos vizben|forro vizben|szaggat)/.test(t) ? t.search(/(teszt|spaget|makaron|penne|nokedl|galusk|gnocc|ramen|udon|metelt|fusilli|tagliatell)/) : -1; }],
    ['felont', 1, /(felont|feloltod|hozzaont|aloont|leont|vizzel fel|alaplevel|vizet ontesz|ontesz ala|alaontesz)/],
    ['suto', 1, /(\bsuto(t|ben|be|bol)?\b|tepsi|fokon|fokra|fokos|\d+ ?°|gratin|sutopapir|tuzallo)/],
    ['reteg', 2, /(reteg|\btetejere (szor|tesz|kerul|teszed|szorod)|\bra(szor|teriti?)(od|sz|d)\b)/],
    ['tolt', 2, /(\b(meg|be|vissza)?tolt(od|sd|ed|jed|i|jük|ik)\b|toltelek(et|kel) (teszel|kanalaz|halmoz)|\b(fel)?teker(ed|d|i|jed)\b|gongyol|haromszogge hajt|\bhajtod\b|\btortillaba\b)/],
    ['pac', 2, /(\bpacol(od|d|juk|ni)\b|marinal|bedorzsol)/],
    ['mos', 1, /(\b(at|le|meg|ki)?obl(it(od|sd|ed|jed|juk)|ogesd)\b|\batmos(od|sd|d)\b|\bmegmos(od|sd|d)\b|\bmos(od|sd)\b|\b(be)?aztat(od|sd|juk)\b|\bleforraz)/],
    ['serpenyo', 2, /(serpeny|pirit|dinsztel|fonnyaszt|olajon|vajon|zsiron|\b(ki|meg|at|ra|ossze)?(sutod|sutjuk|susd|sussuk|sutni|sutve)\b|wok|karamell|\b(at|meg|ossze)?forgat(od|juk)\b|\bsutsz\b|forrosit)/],
    ['forral', 2, /(\b(fel)?forral(od|d|juk|ni|sz)?\b|forrasig|felforr|lobogo(ra|an)? ?forr)/],
    ['fedo', 2, /(fedo alatt|\blefed(ed|d|ve|jed|jük)\b|fedovel|gyongyoz|\bparold\b|\bparolod\b|resnyire)/],
    ['hozzaad', 2, function (t) { if (/(serpeny|pirit|\bsut|wok|dinsztel|fonnyaszt|forgat|tesztava|gyur|tepsi|suto)/.test(t)) return -1; const m = /(hozzaad|\badod hozza\b|hozzateszed|\bbeleteszed\b|\bbeleteszel\b|\bbeleszor|\bvisszateszed\b|\brateszed\b|\bbedobod\b|\bbeletesz\b|belenyom)/.exec(t); return m ? m.index : -1; }],
    ['labas', 2, /(\b(meg|ossze|puhara|at|ki|be|ugy|tovabb)?fo(zod|zd|zzuk|zni|zve|jon|jenek|j|zol)\b|lobog|fazek|labas|parol|\bvizben|levest|kevergetve|\batmelegit|\bmelegit|olvaszt(od|ja|juk|sz)\b)/],
    ['pihen', 2, /(pihen|huteni|kihul|langyosra|\bkel(jen|ni|esz)|duplajara|ejszakara|egy ejszak|\berlel|allni hagy|\bhutod\b|szobahomersekletu)/],
    ['hus', 3, function (t) { const m = /(vag(od|d|j|juk|jad|ni|sz)\b|szeletel(d|ed|juk|ni|sz)\b|darabol(d|od|juk)\b|felkockaz)/.exec(t); return m && MEAT.test(t) ? m.index : -1; }],
    ['kocka', 3, /(\b(fel)?kockaz(d|od|zuk|z|ni)\b|kockak?ra vag(od|d|juk|sz)|darabokra vag(od|d|juk|sz)|darabol(d|od|juk|sz)\b)/],
    ['hamoz', 3, /(\b(meg|le)?hamoz(od|d|zuk)\b|pucol(od|d|juk)\b|\bmegtisztit)/],
    ['reszel', 3, /reszel(?!t)/],
    ['nyujt', 3, /(nyujt|gyurd|gyurod|gyurjuk|dagaszt|formazz|formazol|formald|formazod|\bgombocc|tesztava\b)/],
    ['ken', 3, /(\b(meg|be|ra|at|le|ki)?ken(ed|d|juk|jed|sz)\b|megvajaz|vajazod|kivajaz)/],
    ['vag', 3, /(vag(od|d|j|juk|jad|ni|sz)\b|aprit(od|sd|suk|s|asz)\b|szeletel(d|ed|juk|ni|sz)\b|felez(d|ed|zuk)\b|negyedel|csikoz|karikaz|tepked|\bfelszel)/],
    ['fuszer', 3, /(fuszerez|kostol|\b(meg|be)?soz(od|d|zuk)\b|borsoz(od|d)|izesit)/],
    ['tal', 3, /(kever(?!getve)|kavar|osszeforgat|\btal(ba|ban)\b)/],
    ['talal', 4, /(talal|diszit|megszor|meghint|kinald|locsold|tanyer|elrendez|halmoz)/]
  ];
  const BY_TYPE = { leves: 'labas', egytal: 'labas', fozelek: 'labas', teszta: 'teszta', rizs: 'labas', tepsi: 'suto', pizza: 'suto', edes: 'tal', kence: 'tal',
    salata: 'vag', wrap: 'vag', burger: 'serpenyo', reggeli: 'serpenyo', hus: 'serpenyo', hal: 'serpenyo' };
  // a rokon rajzok közös csoportja (a „Részletes” mód általános tanácsaihoz)
  const GROUP = { forral: 'labas', fedo: 'labas', olaj: 'serpenyo', grill: 'suto', hozzaad: 'labas', tor: 'tal', mozsar: 'fuszer', pac: 'fuszer', mos: 'vag', reteg: 'suto', tolt: 'vag', hut: 'pihen', klopfol: 'vag', habvero: 'tal', kocka: 'vag', hus: 'vag', hamoz: 'vag', bor: 'serpenyo', fuszer: 'serpenyo', felont: 'labas', rizs: 'labas', teszta: 'labas', turmix: 'labas', szur: 'labas', mikro: 'suto' };
  App.cookArtGroup = function (id) { return GROUP[id] || id; };

  App.cookArtFor = function (text, r) {
    const t = fold(text), lo = String(text || '').toLowerCase();
    const serp = /serpeny|wok/.test(t);
    let best = null, tier = 9, at = Infinity;
    RULES.forEach(function (rule) {
      if (rule[0] === 'suto' && serp) return; // a „serpenyőben 180 fokos olajban” nem sütő
      let i = -1;
      if (typeof rule[2] === 'function') i = rule[2](t, lo);
      else { const m = rule[2].exec(t); i = m ? m.index : -1; }
      if (i < 0) return;
      if (rule[1] < tier || (rule[1] === tier && i < at)) { best = rule[0]; tier = rule[1]; at = i; }
    });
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
  // egy jelenet név szerint (tesztekhez, áttekintő galériához)
  App.cookArtScene = function (id) { const s = SCENES[id]; return s ? '<svg class="ca ca-' + id + '" viewBox="0 0 200 116" role="img" aria-label="' + s.name + '">' + s.svg() + '</svg>' : ''; };
})();
