// Hűtő app – főzés mód: kis, mozgó rajzok a lépés fajtája szerint (V7.2 óta; V7.11: 59 jelenet)
// A lépés szövegéből ismeri fel a műveletet; ha semmi nem illik rá, az étel típusa dönt.
// V7.11: a nagy gyűjtőrajzok (serpenyő, tál, lábas, sütő) szétbontva: megfordítás, hagyma üvegesre, wok, lepény,
// olvasztás, sűrítés, lassú főzés, kóstolás, „tűzről levéve” pirospaprika, gőzölés, előmelegítés, tepsibe rendezés,
// pirult sajtos tető, facsarás, locsolás, összeforgatás, öntet, formázás, dagasztás, kimagozás, kiszaggatás.
// A sütő és az előmelegítés a lépésben szereplő fokot, a mikró az időt mutatja; a lábas a készülő étel színét kapja.
// App.cookArt(lépésSzöveg, recept) → { id, name, svg, also }   (also: a lépés második, más fajta művelete, ha van)
(function () {
  'use strict';
  const INK = '#3E4B5E', INK2 = '#2F3A4A', STEEL = '#E8EEF5', STEEL2 = '#C5D0DC', WOOD = '#E2AE72', WOOD2 = '#C38A50';
  // V7.11: fent 10 egység ráhagyás, hogy a felfelé mozgó eszközök (csipesz, villa, üveg nyaka) ne vágódjanak le
  const VB = '0 -10 200 126';
  function fold(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function sh(cx, cy, rx, ry) { return '<ellipse class="ca-sh" cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + (ry || 4.5) + '" fill="#000" opacity=".12"/>'; }

  // gázrózsa a lángokkal; V7.11: árnyék alatta, hogy ne lebegjen; low = kis láng (lassú főzés, olvasztás)
  const flames = function (cx, low) {
    let s = sh(cx, 113, 48, 3.5) + '<g class="ca-flames' + (low ? ' ca-low' : '') + '">';
    (low ? [-14, 0, 14] : [-24, -12, 0, 12, 24]).forEach(function (dx, i) {
      const x = cx + dx;
      s += '<path class="ca-flame" style="animation-delay:' + (i * 0.17).toFixed(2) + 's" d="' + (low ? 'M' + x + ' 104c-3-2-2.4-5 0-7c2.4 2 3 5 0 7z' : 'M' + x + ' 104c-4-4-3-8 0-12c3 4 4 8 0 12z') + '" fill="' + (i % 2 ? '#6AAEFF' : '#8FC1FF') + '"/>';
    });
    return s + '</g><rect x="' + (cx - 44) + '" y="104" width="88" height="7" rx="3.5" fill="' + INK2 + '"/>';
  };
  const steam = function (x0, y0) {
    return '<g class="ca-steam" fill="none" stroke="#AEBDCF" stroke-width="2.6" stroke-linecap="round">' +
      [-14, 0, 14].map(function (dx, i) { return '<path style="animation-delay:' + (i * 0.6) + 's" d="M' + (x0 + dx) + ' ' + y0 + 'c-4-5 4-8 0-14"/>'; }).join('') + '</g>';
  };
  function board() {
    return sh(100, 108, 80, 5) +
      '<rect x="22" y="82" width="156" height="18" rx="9" fill="' + WOOD2 + '"/><rect x="22" y="78" width="156" height="14" rx="7" fill="' + WOOD + '"/><circle cx="164" cy="85" r="3.2" fill="' + WOOD2 + '"/>';
  }
  function knife() {
    return '<g class="ca-knife"><path d="M98 50h56v14c-22 6-42 6-56-2z" fill="' + STEEL + '" stroke="' + STEEL2 + '" stroke-width="1.2"/>' +
      '<path d="M104 53h44" stroke="#fff" stroke-width="1.6" opacity=".8"/>' +
      '<rect x="152" y="49" width="36" height="12" rx="6" fill="' + INK + '"/><circle cx="162" cy="55" r="1.6" fill="' + STEEL2 + '"/><circle cx="176" cy="55" r="1.6" fill="' + STEEL2 + '"/></g>';
  }
  function bowl(fill) {
    return sh(100, 110, 62, 5) +
      '<path d="M36 62h128c0 26-28 44-64 44S36 88 36 62z" fill="#D5E0EC" stroke="#B9C8DA" stroke-width="1.5"/><path d="M44 74c10 18 30 26 56 26" stroke="#fff" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/>' +
      '<ellipse cx="100" cy="62" rx="64" ry="10" fill="#DCE5EF"/><ellipse cx="100" cy="63" rx="58" ry="7.5" fill="' + fill + '"/>';
  }
  function pot(cx, fill) {
    return '<rect x="' + (cx - 60) + '" y="60" width="12" height="8" rx="4" fill="' + INK + '"/><rect x="' + (cx + 48) + '" y="60" width="12" height="8" rx="4" fill="' + INK + '"/>' +
      '<path d="M' + (cx - 50) + ' 54h100v34a14 14 0 0 1-14 14H' + (cx - 36) + 'a14 14 0 0 1-14-14z" fill="' + INK + '"/>' +
      '<path d="M' + (cx - 42) + ' 62v24" stroke="#fff" stroke-width="3" opacity=".12" stroke-linecap="round"/>' +
      '<ellipse cx="' + cx + '" cy="54" rx="50" ry="9" fill="#56657A"/><ellipse cx="' + cx + '" cy="55" rx="44" ry="6.5" fill="' + fill + '"/>';
  }
  // V7.11: a serpenyő belseje egy árnyalattal világosabb, a pereme fényt kap (kicsiben is olvasható)
  function pan(cx) {
    return '<path d="M' + (cx + 54) + ' 88l46-10" stroke="' + INK2 + '" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M' + (cx - 56) + ' 84h112c-4 14-20 18-56 18s-52-4-56-18z" fill="' + INK + '"/><ellipse cx="' + cx + '" cy="84" rx="56" ry="9" fill="#56657A"/><ellipse cx="' + cx + '" cy="85" rx="49" ry="6.5" fill="#5C6B80"/>' +
      '<path d="M' + (cx - 40) + ' 81c14-3 34-4 52-3" stroke="#fff" stroke-width="1.6" opacity=".18" fill="none" stroke-linecap="round"/>';
  }
  // a sütő váza (sütés, előmelegítés)
  function oven(deg) {
    return sh(100, 113, 66, 4) +
      '<rect x="38" y="14" width="124" height="96" rx="14" fill="' + INK + '"/><rect x="38" y="14" width="124" height="22" rx="11" fill="' + INK2 + '"/><rect x="38" y="26" width="124" height="10" fill="' + INK2 + '"/>' +
      '<g class="ca-dial"><circle cx="58" cy="25" r="6" fill="#8B98AA"/><path d="M58 25v-5" stroke="' + INK2 + '" stroke-width="2" stroke-linecap="round"/></g>' +
      '<circle cx="76" cy="25" r="6" fill="#8B98AA"/><rect x="116" y="19" width="36" height="12" rx="4" fill="#1E2733"/>' +
      '<text x="134" y="28.5" text-anchor="middle" font-size="9" font-weight="800" font-family="Manrope, system-ui, sans-serif" fill="#F2B544">' + deg + '°</text>' +
      '<rect x="52" y="44" width="96" height="56" rx="9" fill="#1E2733"/>';
  }
  const TINT = '#E8A33D'; // alap levesszín

  const SCENES = {
    // ===== Vágódeszka =====
    vag: { name: 'Vágás', svg: function () {
      return board() +
        '<path d="M30 70c-6-6-8-12-4-14c4 2 6 8 6 12M32 70c-2-8 0-14 5-14c1 5-1 11-3 14" fill="#5E9C55"/>' +
        '<path d="M34 66h64a7 7 0 0 1 0 14H38a6 6 0 0 1-4-14z" fill="#F08A3C"/><path d="M44 70h8M60 74h7M76 70h6" stroke="#D9702A" stroke-width="1.6" stroke-linecap="round"/>' +
        [0, 1, 2].map(function (i) { return '<ellipse class="ca-slice" style="animation-delay:' + (i * 0.7) + 's" cx="' + (112 + i * 11) + '" cy="72" rx="3.4" ry="7" fill="#F08A3C" stroke="#D9702A" stroke-width="1.2"/>'; }).join('') +
        knife();
    } },
    kocka: { name: 'Darabolás', svg: function () {
      return board() +
        '<path d="M98 80a19 15 0 0 1 38 0z" fill="#F4E6C8"/><path d="M104 80a13 10 0 0 1 26 0M110 80a7 5 0 0 1 14 0" fill="none" stroke="#E2D2AE" stroke-width="1.4"/>' +
        [[36, 72, '#F4E6C8', 0], [46, 72, '#D9482B', .3], [56, 72, '#F4E6C8', .6], [41, 64, '#7DB35A', .15], [51, 64, '#F4E6C8', .45], [66, 72, '#7DB35A', .75], [61, 64, '#D9482B', .9], [76, 72, '#F4E6C8', .2]].map(function (c) {
          return '<rect class="ca-hop" style="animation-delay:' + c[3] + 's" x="' + c[0] + '" y="' + c[1] + '" width="8" height="8" rx="1.8" fill="' + c[2] + '" stroke="#000" stroke-opacity=".06"/>';
        }).join('') + knife();
    } },
    hus: { name: 'Hús vágása', svg: function () {
      return board() +
        '<path d="M34 78c0-11 15-17 38-17s42 4 42 14c0 8-18 11-40 11s-40-1-40-8z" fill="#C8553D" stroke="#F1D2C0" stroke-width="3"/>' +
        '<path d="M50 70c10-3 22-3 30 0M58 76c8-2 18-2 26 0" stroke="#E8A08F" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
        [0, 1].map(function (i) { return '<path class="ca-slide" style="animation-delay:' + (i * 1) + 's" d="M' + (122 + i * 14) + ' 62c5 0 8 5 8 12s-3 12-8 12c-3 0-4-5-4-12s1-12 4-12z" fill="#C8553D" stroke="#F1D2C0" stroke-width="2"/>'; }).join('') +
        '<g class="ca-saw"><path d="M110 30l6 0 6 40-10 4z" fill="' + STEEL + '" stroke="' + STEEL2 + '" stroke-width="1.2"/><rect x="108" y="10" width="11" height="24" rx="5" fill="' + INK + '"/></g>';
    } },
    hamoz: { name: 'Hámozás', svg: function () {
      return board() +
        '<ellipse cx="92" cy="64" rx="32" ry="20" fill="#C9A26B"/><path class="ca-patch" d="M70 60c6-10 30-12 40-4 4 4 2 12-6 14-14 4-30 0-34-10z" fill="#F1E3B8"/>' +
        '<circle cx="80" cy="74" r="1.6" fill="#9E7A44"/><circle cx="108" cy="56" r="1.4" fill="#9E7A44"/>' +
        '<path class="ca-curl" d="M126 60c8 2 10 10 4 14s-12-2-8-6 10 0 8 8" stroke="#B48A55" stroke-width="3.2" fill="none" stroke-linecap="round"/>' +
        '<g class="ca-peel"><path d="M112 44l14 10" stroke="' + STEEL2 + '" stroke-width="4" stroke-linecap="round"/><path d="M126 54l26 18" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/></g>';
    } },
    // V7.11: kimagozás – félbevágott paprika, a kanál kikaparja a magházat, a magok kiugranak
    magoz: { name: 'Kimagozás', svg: function () {
      return board() +
        '<path d="M48 74c-6-4-10-2-12 4" stroke="#5E9C55" stroke-width="5" fill="none" stroke-linecap="round"/>' +
        '<path d="M50 80c0-18 20-28 48-28s44 10 44 28z" fill="#D9482B"/><path d="M58 80c0-12 16-21 40-21s36 9 36 21z" fill="#F4A48C"/>' +
        '<path d="M62 79c2-8 10-12 18-12" stroke="#FBE3D6" stroke-width="5" fill="none" stroke-linecap="round"/>' +
        '<g fill="#FFF3D2" stroke="#E9D3A0" stroke-width=".6">' + [[70, 72], [75, 69], [79, 73], [73, 76], [83, 70]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="2" ry="1.4"/>'; }).join('') + '</g>' +
        '<g fill="#FFF3D2" stroke="#E9D3A0" stroke-width=".6">' + [0, .5, 1].map(function (d, i) { return '<ellipse class="ca-seed" style="animation-delay:' + d + 's" cx="' + (84 + i * 3) + '" cy="70" rx="2" ry="1.4"/>'; }).join('') + '</g>' +
        '<g class="ca-scoop"><path d="M106 68l40-34" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/><ellipse cx="100" cy="72" rx="9" ry="5.5" fill="' + STEEL + '" stroke="' + STEEL2 + '" stroke-width="1.4" transform="rotate(-38 100 72)"/></g>';
    } },
    reszel: { name: 'Reszelés', svg: function () {
      // V7.11: a sajt a reszelő lapján jár, a forgács a tövében gyűlik
      return sh(100, 109, 52, 4.5) +
        '<path d="M80 6h40l10 100H70z" fill="' + STEEL2 + '"/><path d="M84 14h32l8 84H76z" fill="' + STEEL + '"/>' +
        [26, 40, 54, 68, 82].map(function (y) { return '<path d="M' + (88 - (y - 26) * .06) + ' ' + y + 'h' + (24 + (y - 26) * .12) + '" stroke="' + STEEL2 + '" stroke-width="2.4" stroke-dasharray="3 4" stroke-linecap="round"/>'; }).join('') +
        '<rect x="88" y="0" width="24" height="10" rx="4" fill="' + INK + '"/>' +
        '<g fill="#F2D27A">' + [[94, 0], [102, .45], [98, .9], [106, 1.3]].map(function (p) { return '<rect class="ca-shred" style="animation-delay:' + p[1] + 's" x="' + p[0] + '" y="74" width="2.6" height="7" rx="1.3"/>'; }).join('') + '</g>' +
        '<g class="ca-cheese"><path d="M89 30h24l3 18H92z" fill="#F2D27A"/><path d="M89 30h24l.6 4H89.6z" fill="#F7E3A2"/><circle cx="98" cy="41" r="1.6" fill="#E3BC55"/><circle cx="107" cy="38" r="1.2" fill="#E3BC55"/></g>' +
        '<path d="M86 106c4-8 24-8 28 0z" fill="#F2D27A"/>';
    } },
    ken: { name: 'Kenés', svg: function () {
      return board() +
        '<path d="M50 80c-6 0-8-9-5-15 3-7 11-11 19-11 6-7 26-7 32 0 9 0 17 4 20 11 3 6 1 15-5 15z" fill="#E9C08A" stroke="#C98B4F" stroke-width="2.4"/>' +
        '<path class="ca-spread" d="M54 74c-2-6 2-12 10-12 6-6 24-6 30 0 8 0 14 4 15 10 0 2 0 2-1 2z" fill="#FFF1C7"/>' +
        '<g class="ca-swipe"><path d="M92 48l30-8c5-1 8 3 4 6l-30 10z" fill="' + STEEL + '" stroke="' + STEEL2 + '" stroke-width="1.2"/><path d="M124 40l26-8" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/></g>';
    } },
    nyujt: { name: 'Nyújtás', svg: function () {
      return sh(100, 110, 84, 4) + '<rect x="16" y="88" width="168" height="16" rx="8" fill="' + WOOD2 + '"/><rect x="16" y="84" width="168" height="12" rx="6" fill="' + WOOD + '"/>' +
        '<ellipse class="ca-dough" cx="100" cy="84" rx="52" ry="6" fill="#F1E3C6"/>' +
        [[70, 79], [118, 80], [92, 78]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.2" fill="#fff"/>'; }).join('') +
        '<g class="ca-roll"><rect x="56" y="64" width="88" height="14" rx="7" fill="' + WOOD + '"/><rect x="56" y="64" width="88" height="5" rx="2.5" fill="#fff" opacity=".25"/>' +
        '<rect x="36" y="67" width="22" height="8" rx="4" fill="' + WOOD2 + '"/><rect x="142" y="67" width="22" height="8" rx="4" fill="' + WOOD2 + '"/></g>' +
        '<g class="ca-flour" fill="#C5D0DC">' + [[40, 0], [150, .7], [60, 1.3]].map(function (p) { return '<circle style="animation-delay:' + p[1] + 's" cx="' + p[0] + '" cy="60" r="1.6"/>'; }).join('') + '</g>';
    } },
    // V7.11: dagasztás – a tésztagombóc ellapul és visszahajlik, liszt porzik
    dagaszt: { name: 'Dagasztás', svg: function () {
      return board() +
        '<g fill="#fff" opacity=".8">' + [[44, 77], [60, 79], [140, 78], [154, 77], [128, 80]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.3"/>'; }).join('') + '</g>' +
        '<g class="ca-knead"><path d="M58 80c0-18 18-30 42-30s42 12 42 30z" fill="#F1E3C6" stroke="#E3CFA8" stroke-width="1.4"/>' +
        '<path class="ca-crease" d="M76 66c10 6 34 6 48 0" stroke="#E3CFA8" stroke-width="2" fill="none" stroke-linecap="round"/>' +
        '<path d="M74 60c8-6 20-8 30-7" stroke="#fff" stroke-width="2.6" fill="none" opacity=".6" stroke-linecap="round"/></g>' +
        '<g class="ca-flour" fill="#C5D0DC">' + [[56, 0], [146, .8], [70, 1.5]].map(function (p) { return '<circle style="animation-delay:' + p[1] + 's" cx="' + p[0] + '" cy="66" r="1.6"/>'; }).join('') + '</g>';
    } },
    // V7.11: formázás – kész golyók sorban, a következő körbe gurul, lisztes deszkán
    formaz: { name: 'Formázás', svg: function () {
      const ball = function (x, y, cls) { return '<g' + (cls ? ' class="' + cls + '"' : '') + '><circle cx="' + x + '" cy="' + y + '" r="9" fill="#D8A06C"/><path d="M' + (x - 5) + ' ' + (y - 3) + 'a6 6 0 0 1 6-4" stroke="#fff" stroke-width="2" fill="none" opacity=".5" stroke-linecap="round"/></g>'; };
      return board() + ball(42, 71) + ball(62, 71) + ball(82, 71) +
        '<ellipse cx="124" cy="80" rx="16" ry="2.6" fill="#000" opacity=".08"/>' +
        '<circle class="ca-orbitpath" cx="124" cy="68" r="15" fill="none" stroke="' + WOOD2 + '" stroke-width="1.4" stroke-dasharray="4 5" opacity=".7"/>' +
        ball(124, 70, 'ca-orbit');
    } },
    // V7.11: kiszaggatás – a kinyújtott tésztából a szaggató köröket nyom ki
    szaggat: { name: 'Kiszaggatás', svg: function () {
      return board() +
        '<rect x="30" y="66" width="140" height="13" rx="6.5" fill="#F1E3C6"/>' +
        '<ellipse cx="52" cy="72.5" rx="11" ry="3.6" fill="' + WOOD + '"/><ellipse cx="80" cy="72.5" rx="11" ry="3.6" fill="' + WOOD + '"/>' +
        '<ellipse class="ca-cutmark" cx="122" cy="72.5" rx="11" ry="3.6" fill="none" stroke="#D9C49C" stroke-width="1.6"/>' +
        '<g class="ca-cut"><path d="M110 30h24v26h-24z" fill="' + STEEL + '" stroke="' + STEEL2 + '" stroke-width="1.4"/><ellipse cx="122" cy="56" rx="12" ry="4" fill="none" stroke="' + STEEL2 + '" stroke-width="2.4"/>' +
        '<rect x="112" y="24" width="20" height="8" rx="4" fill="' + INK + '"/></g>' +
        '<ellipse cx="160" cy="98" rx="9" ry="3" fill="#F1E3C6" stroke="#E3CFA8" stroke-width="1"/>';
    } },
    // ===== Tál =====
    tal: { name: 'Keverés', svg: function (c) {
      return bowl(c.liq || '#F2D27A') +
        '<g class="ca-swirl2" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="2" stroke-linecap="round"><path d="M64 64c14 5 58 5 72 0"/><path d="M78 61c10 3 34 3 44 0"/></g>' +
        '<g class="ca-stir2"><path d="M100 62L128 8" stroke="' + WOOD2 + '" stroke-width="5" stroke-linecap="round"/><ellipse cx="100" cy="63" rx="7" ry="3.4" fill="' + WOOD2 + '"/></g>';
    } },
    habvero: { name: 'Habverés', svg: function () {
      return bowl('#F8EBC8') +
        '<g fill="#fff" opacity=".9">' + [[76, 0], [118, .5], [96, 1], [130, 1.3]].map(function (p) { return '<circle class="ca-foam" style="animation-delay:' + p[1] + 's" cx="' + p[0] + '" cy="62" r="3"/>'; }).join('') + '</g>' +
        '<g class="ca-whisk"><rect x="96.5" y="4" width="7" height="26" rx="3.5" fill="' + INK + '"/><rect x="97.5" y="28" width="5" height="5" rx="1.5" fill="' + STEEL2 + '"/>' +
        '<g fill="none" stroke="' + STEEL2 + '" stroke-width="1.8"><path d="M100 32C84 42 86 60 100 66C114 60 116 42 100 32z"/><path d="M100 32C91 44 92 60 100 66C108 60 109 44 100 32z"/><path d="M100 32V66"/></g></g>';
    } },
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
    tojas: { name: 'Tojás feltörése', svg: function () {
      return bowl('#F6E7C1') +
        '<g class="ca-yolk"><ellipse cx="100" cy="46" rx="9" ry="5" fill="#fff" opacity=".9"/><circle cx="100" cy="46" r="5" fill="#F2B544"/></g>' +
        '<path class="ca-egg-l" d="M100 12c-9 0-16 9-16 19 0 6 3 10 7 12l4-4 4 4 1-2z" fill="#F7EBDD" stroke="#E2CDB4" stroke-width="1.2"/>' +
        '<path class="ca-egg-r" d="M100 12c9 0 16 9 16 19 0 6-3 10-7 12l-4-4-4 4-1-2z" fill="#F7EBDD" stroke="#E2CDB4" stroke-width="1.2"/>';
    } },
    tor: { name: 'Pépesítés', svg: function () {
      return bowl('#EAD38A') +
        '<g fill="#D9BC62">' + [[74, 60], [90, 64], [112, 61], [126, 64]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="6" ry="3"/>'; }).join('') + '</g>' +
        '<g class="ca-press"><g transform="rotate(24 104 56)"><rect x="100" y="2" width="8" height="34" rx="4" fill="' + INK + '"/>' +
        '<path d="M94 36h20v6c0 4-3 6-6 6h-8c-3 0-6-2-6-6z" fill="' + STEEL + '" stroke="' + STEEL2 + '" stroke-width="1.2"/>' +
        '<path d="M96 46v14M101.3 46v14M106.6 46v14M112 46v14" stroke="' + STEEL2 + '" stroke-width="2.4" stroke-linecap="round"/></g></g>';
    } },
    // V7.11: összeforgatás – két salátalapát alányúl, a levelek lazán átfordulnak
    osszeforgat: { name: 'Összeforgatás', svg: function () {
      const leaves = [[70, 58, '#7DB35A', 0], [86, 55, '#9CCB6E', .1], [102, 57, '#6AA04C', .05], [118, 55, '#9CCB6E', .15], [132, 58, '#7DB35A', .08], [94, 61, '#D9482B', .12], [112, 61, '#F2B544', .02]];
      return bowl('#8FBF68') +
        leaves.map(function (l, i) { return i > 4 ? '<circle class="ca-tumble" style="animation-delay:' + l[3] + 's" cx="' + l[0] + '" cy="' + l[1] + '" r="4" fill="' + l[2] + '"/>' : '<ellipse class="ca-tumble" style="animation-delay:' + l[3] + 's" cx="' + l[0] + '" cy="' + l[1] + '" rx="9" ry="4.4" fill="' + l[2] + '" transform="rotate(' + (i % 2 ? 18 : -14) + ' ' + l[0] + ' ' + l[1] + ')"/>'; }).join('') +
        '<g class="ca-servl"><path d="M44 -4L84 52" stroke="' + WOOD2 + '" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="86" cy="56" rx="8" ry="5" fill="' + WOOD2 + '" transform="rotate(54 86 56)"/></g>' +
        '<g class="ca-servr"><path d="M156 -4L116 52" stroke="' + WOOD + '" stroke-width="4.5" stroke-linecap="round"/><path d="M110 50l12 8M114 46l12 8M118 42l12 8" stroke="' + WOOD + '" stroke-width="3" stroke-linecap="round"/></g>';
    } },
    // V7.11: öntet / szósz – befőttesüvegben olaj és ecet, rázásra összeáll
    ontet: { name: 'Öntet, szósz', svg: function () {
      return sh(100, 108, 34, 4) +
        '<g class="ca-jar"><rect x="76" y="22" width="48" height="82" rx="13" fill="#EEF5FB" stroke="#B9C8DA" stroke-width="1.6"/>' +
        '<path d="M79 72h42v18a11 11 0 0 1-11 11H90a11 11 0 0 1-11-11z" fill="#A9583A"/><rect x="79" y="54" width="42" height="18" fill="#E9C85A"/>' +
        '<path class="ca-emul" d="M79 54h42v36a11 11 0 0 1-11 11H90a11 11 0 0 1-11-11z" fill="#D69A4C"/>' +
        '<g fill="#5E9C55">' + [[88, 62], [104, 66], [112, 80], [94, 86]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="2.2" ry="1.1"/>'; }).join('') + '</g>' +
        '<path d="M84 30v62" stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round"/>' +
        '<rect x="72" y="10" width="56" height="14" rx="4" fill="' + INK + '"/><path d="M76 17h48" stroke="#fff" stroke-width="1.4" opacity=".18"/></g>';
    } },
    pac: { name: 'Pácolás', svg: function () {
      return bowl('#B4532A') +
        '<g class="ca-swirl2" fill="none" stroke="#D97A4A" stroke-width="2" stroke-linecap="round"><path d="M64 64c14 5 58 5 72 0"/><path d="M78 61c10 3 34 3 44 0"/></g>' +
        '<g class="ca-soak"><path d="M78 60c0-8 8-12 16-10s12 8 8 12c-4 3-20 4-24-2z" fill="#E58C7A"/><path d="M106 60c2-7 12-10 18-6s4 10-2 11c-6 1-15 1-16-5z" fill="#E07E6A"/></g>' +
        '<g fill="#5E9C55">' + [[86, 0], [104, .6], [118, 1.2]].map(function (p) { return '<ellipse class="ca-herb" style="animation-delay:' + p[1] + 's" cx="' + p[0] + '" cy="22" rx="2.6" ry="1.4"/>'; }).join('') + '</g>';
    } },
    // V7.11: facsarás – a félbevágott citrom összenyomódik, a leve a tálba csöpög
    facsar: { name: 'Facsarás', svg: function () {
      return bowl('#8FBF68') +
        '<g fill="#6AA04C">' + [[78, 60], [100, 58], [122, 60]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="10" ry="3.6"/>'; }).join('') + '</g>' +
        '<g fill="#F7E27A">' + [0, .55, 1.1].map(function (d, i) { return '<path class="ca-ldrop" style="animation-delay:' + d + 's" d="M' + (96 + i * 4) + ' 40c-2.4 3.4-2.4 6 0 7c2.4-1 2.4-3.6 0-7z"/>'; }).join('') + '</g>' +
        '<g class="ca-squeeze"><path d="M76 34a24 18 0 0 1 48 0z" fill="#F2CF3A"/><ellipse cx="100" cy="34" rx="24" ry="4.6" fill="#FBEFA0"/>' +
        '<path d="M100 34l-14-2M100 34l-6-4M100 34l6-4M100 34l14-2" stroke="#EBD56A" stroke-width="1.2" stroke-linecap="round"/><ellipse cx="100" cy="34" rx="3" ry="1.4" fill="#fff"/></g>';
    } },
    // ===== Lábas =====
    labas: { name: 'Főzés', svg: function (c) {
      return flames(100) + pot(100, c.liq || TINT) +
        [[82, 0], [104, .5], [118, 1], [92, 1.4]].map(function (b) { return '<circle class="ca-bub" style="animation-delay:' + b[1] + 's" cx="' + b[0] + '" cy="55" r="2.6" fill="#fff" opacity=".55"/>'; }).join('') +
        '<g class="ca-stir"><path d="M100 55L124 6" stroke="#C98B4F" stroke-width="5" stroke-linecap="round"/><ellipse cx="100" cy="56" rx="6" ry="3" fill="#B97F45"/></g>' +
        steam(100, 34);
    } },
    forral: { name: 'Forralás', svg: function () {
      return flames(100) + pot(100, '#A9D1F5') +
        [[76, 0], [90, .35], [104, .7], [118, .2], [84, 1.05], [112, 1.25], [124, .9]].map(function (b) { return '<circle class="ca-bub" style="animation-delay:' + b[1] + 's" cx="' + b[0] + '" cy="55" r="3.4" fill="#E6F3FF"/>'; }).join('') +
        steam(100, 36);
    } },
    // V7.11: lassú főzés – kis láng, ritka buborék, mellette óra
    lassu: { name: 'Lassú főzés', svg: function (c) {
      return flames(100, true) + pot(100, c.liq || TINT) +
        [[88, 0], [112, 1.6]].map(function (b) { return '<circle class="ca-bub ca-slow" style="animation-delay:' + b[1] + 's" cx="' + b[0] + '" cy="55" r="2.2" fill="#fff" opacity=".55"/>'; }).join('') +
        '<g class="ca-steam" fill="none" stroke="#AEBDCF" stroke-width="2.2" stroke-linecap="round"><path d="M96 38c-3-4 3-7 0-11"/></g>' +
        '<circle cx="166" cy="20" r="14" fill="#fff" stroke="' + INK + '" stroke-width="3"/><path d="M166 9v3M177 20h-3M166 31v-3M155 20h3" stroke="' + INK + '" stroke-width="1.8" stroke-linecap="round"/>' +
        '<path class="ca-clock" d="M166 20v-9" stroke="#1F6FD1" stroke-width="2.4" stroke-linecap="round"/><circle cx="166" cy="20" r="2" fill="' + INK + '"/>';
    } },
    fedo: { name: 'Fedő alatt', svg: function (c) {
      // V7.11: acélszürke fedő sötét fogantyúval, hogy elváljon a lábas peremétől
      return flames(100) + pot(100, c.liq || TINT) +
        '<g class="ca-lid"><path d="M46 52c0-15 108-15 108 0z" fill="' + STEEL2 + '"/><ellipse cx="100" cy="52" rx="55" ry="5" fill="#AEBDCF"/><path d="M60 44c12-6 44-8 62-4" stroke="#fff" stroke-width="2.6" fill="none" opacity=".7" stroke-linecap="round"/>' +
        '<rect x="88" y="31" width="24" height="8" rx="4" fill="' + INK2 + '"/></g>' +
        '<g class="ca-steam" fill="none" stroke="#AEBDCF" stroke-width="2.4" stroke-linecap="round"><path d="M150 46c4-4-3-8 2-13"/><path style="animation-delay:1s" d="M52 46c-4-4 3-8-2-13"/></g>';
    } },
    hozzaad: { name: 'Hozzáadás', svg: function (c) {
      return flames(100) + pot(100, c.liq || TINT) +
        [[82, '#F08A3C', 0], [96, '#7DB35A', .4], [110, '#F4E6C8', .8], [120, '#D9482B', 1.2], [90, '#F2B544', 1.6]].map(function (p) {
          return '<rect class="ca-herb" style="animation-delay:' + p[2] + 's" x="' + (p[0] - 4) + '" y="10" width="8" height="7" rx="2.5" fill="' + p[1] + '"/>';
        }).join('') + steam(100, 36);
    } },
    felont: { name: 'Felöntés', svg: function (c) {
      return flames(96) + pot(96, c.liq || TINT) +
        '<ellipse class="ca-ripple" cx="110" cy="55" rx="10" ry="2.6" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.6"/>' +
        '<path class="ca-stream" d="M127 32c-6 6-11 13-14 22" stroke="#8FC1FF" stroke-width="5" stroke-linecap="round" fill="none"/>' +
        '<g class="ca-pour" style="transform-origin:130px 30px"><g transform="rotate(-38 150 30)"><path d="M134 10h30l-3 36a6 6 0 0 1-6 6h-12a6 6 0 0 1-6-6z" fill="#DCE8F5" stroke="#AEBDCF" stroke-width="1.4"/>' +
        '<path d="M137 26h24l-1.6 19a5 5 0 0 1-5 4.6h-10.8a5 5 0 0 1-5-4.6z" fill="#8FC1FF"/><path d="M164 16c9 0 9 18 0 18" stroke="#AEBDCF" stroke-width="3" fill="none"/><path d="M134 10l-6 5h8z" fill="#DCE8F5"/></g></g>';
    } },
    // V7.11: sűrítés – habarás / keményítő vékony sugárban a lábasba, közben kevered
    surit: { name: 'Sűrítés', svg: function (c) {
      return flames(100) + pot(100, c.liq || TINT) +
        '<g class="ca-swirl2" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"><path d="M68 56c10 4 50 4 60 0"/><path d="M80 54c8 2 28 2 36 0"/></g>' +
        '<path class="ca-stream ca-thin" d="M130 30c-6 7-11 14-14 24" stroke="#F7F2E6" stroke-width="3" stroke-linecap="round" fill="none"/>' +
        '<g class="ca-pour" style="transform-origin:132px 28px"><g transform="rotate(-34 150 24)"><path d="M136 8h28l-3 26a5 5 0 0 1-5 4.4h-12a5 5 0 0 1-5-4.4z" fill="#EEF3F8" stroke="#AEBDCF" stroke-width="1.3"/>' +
        '<path d="M138.5 18h23l-2 15a4 4 0 0 1-4 3.4h-11a4 4 0 0 1-4-3.4z" fill="#F7F2E6"/><path d="M136 8l-5 4h7z" fill="#EEF3F8"/></g></g>' +
        '<g class="ca-stir"><path d="M90 55L64 8" stroke="#C98B4F" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="91" cy="56" rx="6" ry="3" fill="#B97F45"/></g>';
    } },
    // V7.11: kóstolás – a kanál kiemel egy kortyot, gőzöl, „még egy csipet só?”
    kostol: { name: 'Kóstolás', svg: function (c) {
      const liq = c.liq || TINT;
      return flames(100, true) + pot(100, liq) +
        '<g class="ca-taste"><path d="M112 50L150 0" stroke="' + WOOD2 + '" stroke-width="4.5" stroke-linecap="round"/>' +
        '<ellipse cx="107" cy="55" rx="9" ry="5" fill="' + WOOD2 + '" transform="rotate(-52 107 55)"/><ellipse cx="107" cy="54.6" rx="6" ry="3.2" fill="' + liq + '" transform="rotate(-52 107 55)"/>' +
        '<g class="ca-steam" fill="none" stroke="#AEBDCF" stroke-width="2" stroke-linecap="round"><path d="M104 44c-3-4 3-6 0-10"/><path style="animation-delay:.7s" d="M111 42c-3-4 3-6 0-10"/></g></g>' +
        '<g fill="#fff" stroke="#8B98AA" stroke-width=".8">' + [[72, .2], [76, .9]].map(function (p) { return '<circle class="ca-grain" style="animation-delay:' + p[1] + 's" cx="' + p[0] + '" cy="20" r="1.5"/>'; }).join('') + '</g>' +
        '<g transform="rotate(150 74 8)"><rect x="64" y="-4" width="20" height="24" rx="6" fill="#EEF3F8" stroke="' + STEEL2 + '" stroke-width="1.2"/><rect x="62" y="-8" width="24" height="8" rx="3" fill="' + INK + '"/></g>';
    } },
    // V7.11: „tűzről levéve” – a lábas lecsúszik a lángról, csak utána jön a pirospaprika (különben megég)
    paprika: { name: 'Tűzről levéve', svg: function (c) {
      const f = flames(56), cut = f.indexOf('<rect');
      return f.slice(0, cut).replace('<g class="ca-flames"', '<g class="ca-flames ca-offheat"') + f.slice(cut) +
        '<g class="ca-potoff">' + sh(122, 106, 56, 4) + pot(122, c.liq || TINT) + '<ellipse class="ca-tint" cx="122" cy="55" rx="44" ry="6.5" fill="#C8402A"/></g>' +
        '<g class="ca-later"><g fill="#C8302A">' + [[126, 0], [132, .3], [121, .6], [129, .9], [124, 1.2]].map(function (p) { return '<circle class="ca-pgrain" style="animation-delay:' + p[1] + 's" cx="' + p[0] + '" cy="26" r="1.6"/>'; }).join('') + '</g>' +
        '<g transform="rotate(-24 150 18)"><path d="M136 18h22a11 6 0 0 1-22 0z" fill="' + STEEL + '" stroke="' + STEEL2 + '" stroke-width="1.2"/><ellipse cx="147" cy="18" rx="11" ry="2.6" fill="#C8302A"/><path d="M158 17l26-4" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/></g></g>';
    } },
    // V7.11: olvasztás – a vajkocka lassan elolvad a kis lángon
    olvaszt: { name: 'Olvasztás', svg: function (c) {
      const choc = c.liq === '#6B3F2A';
      return flames(100, true) + pot(100, choc ? '#7A4A33' : '#F3D67C') +
        '<ellipse class="ca-puddle" cx="100" cy="55" rx="30" ry="4.4" fill="' + (choc ? '#5A3322' : '#F8E59C') + '"/>' +
        '<g class="ca-melt"><rect x="86" y="38" width="28" height="18" rx="3.5" fill="' + (choc ? '#6B3F2A' : '#FBE7A1') + '" stroke="' + (choc ? '#4E2C1C' : '#EBCB6C') + '" stroke-width="1.2"/>' +
        '<path d="M90 42h16" stroke="#fff" stroke-width="2" opacity=".45" stroke-linecap="round"/></g>';
    } },
    rizs: { name: 'Rizsfőzés', svg: function () {
      return flames(96) + pot(96, '#F6F1E4') +
        [[78, 54], [88, 56], [100, 53], [110, 56], [118, 54], [94, 52]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="2.4" ry="1.1" fill="#fff" stroke="#E2D8C0" stroke-width=".6"/>'; }).join('') +
        [[86, 0], [106, .7]].map(function (b) { return '<circle class="ca-bub" style="animation-delay:' + b[1] + 's" cx="' + b[0] + '" cy="55" r="2.4" fill="#fff"/>'; }).join('') +
        '<g>' + [[124, 0], [128, .25], [121, .5], [126, .75], [130, 1]].map(function (p) { return '<ellipse class="ca-grain" style="animation-delay:' + p[1] + 's" cx="' + p[0] + '" cy="38" rx="2.2" ry="1" fill="#fff" stroke="#C5D0DC" stroke-width=".6"/>'; }).join('') + '</g>' +
        '<g transform="translate(0 10) rotate(-40 148 20)"><path d="M134 6h28l-3 24a5 5 0 0 1-5 4h-12a5 5 0 0 1-5-4z" fill="#8FC1FF"/><path d="M162 12c7 0 7 12 0 12" stroke="#6AAEFF" stroke-width="3" fill="none"/></g>';
    } },
    teszta: { name: 'Tésztafőzés', svg: function () {
      return flames(100) + pot(100, '#CFE3F5') +
        '<path d="M70 55c6-4 12 3 18-1s12 3 18-1 12 3 18-1" stroke="#F2D27A" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
        '<g class="ca-lift"><path d="M95 56c-3-8-2-16 1-22M101 56c0-8 0-16-1-22M107 56c3-8 2-16-2-22" stroke="#F2D27A" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
        '<path d="M99 4l-6 30M101 4l6 30" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round"/><rect x="95" y="2" width="10" height="7" rx="3" fill="' + INK + '"/>' +
        '<path d="M92 34h4M104 34h4" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round"/></g>' +
        steam(132, 40);
    } },
    // V7.11: gőzölés – két bambuszkosár a lábason, a fedő alól gőz szökik (gombóc, bao, momo, tamal)
    gozol: { name: 'Gőzölés', svg: function () {
      const basket = function (y) {
        return '<rect x="56" y="' + y + '" width="88" height="18" rx="5" fill="#D9B57A" stroke="#B88E4E" stroke-width="1.4"/>' +
          '<path d="M60 ' + (y + 6) + 'h80M60 ' + (y + 12) + 'h80" stroke="#C49A55" stroke-width="1.2" stroke-dasharray="5 3"/>';
      };
      return flames(100) + pot(100, '#A9D1F5') + basket(36) + basket(19) +
        '<g class="ca-lid2"><path d="M56 20c2-14 86-14 88 0z" fill="#C9A266" stroke="#B88E4E" stroke-width="1.4"/><path d="M70 12c14-6 40-7 56-2" stroke="#E8CFA0" stroke-width="2" fill="none" stroke-linecap="round"/>' +
        '<rect x="92" y="3" width="16" height="6" rx="3" fill="#B88E4E"/></g>' +
        '<g class="ca-steam" fill="none" stroke="#AEBDCF" stroke-width="2.4" stroke-linecap="round"><path d="M150 18c4-4-3-8 2-13"/><path style="animation-delay:1s" d="M50 18c-4-4 3-8-2-13"/></g>';
    } },
    turmix: { name: 'Turmixolás', svg: function (c) {
      const liq = c.liq || '#E9A24A';
      return sh(100, 106, 58, 4) + pot(100, liq) +
        '<g class="ca-swirl2" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"><path d="M70 56c10 4 50 4 60 0"/><path d="M82 54c8 2 28 2 36 0"/></g>' +
        '<g class="ca-buzz"><rect x="92" y="2" width="18" height="30" rx="8" fill="' + INK + '"/><circle cx="101" cy="12" r="2.6" fill="#8FC1FF"/>' +
        '<rect x="98" y="30" width="6" height="20" fill="' + STEEL2 + '"/><path d="M93 52c0-4 4-6 8-6s8 2 8 6z" fill="' + STEEL2 + '"/></g>' +
        '<g fill="' + liq + '">' + [[84, 0], [118, .5]].map(function (p) { return '<circle class="ca-splat" style="animation-delay:' + p[1] + 's" cx="' + p[0] + '" cy="50" r="2.2"/>'; }).join('') + '</g>';
    } },
    szur: { name: 'Leszűrés', svg: function () {
      return sh(100, 112, 58, 4) +
        '<path d="M44 60h112c0 24-24 40-56 40S44 84 44 60z" fill="#8B98AA"/><ellipse cx="100" cy="60" rx="56" ry="9" fill="#AEBDCF"/>' +
        [[70, 74], [86, 80], [100, 82], [114, 80], [130, 74], [78, 88], [94, 92], [108, 92], [122, 88]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.2" fill="#5E6B7E"/>'; }).join('') +
        '<rect x="30" y="57" width="16" height="6" rx="3" fill="#8B98AA"/><rect x="154" y="57" width="16" height="6" rx="3" fill="#8B98AA"/>' +
        '<path d="M60 60c8-10 14 2 22-6s14 4 22-4 14 4 22-4 12 6 16 4" stroke="#F2D27A" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        // V7.11: a cseppek a szűrő alján indulnak és a rajzon belül maradnak
        '<g fill="#8FC1FF">' + [[84, 0], [100, .4], [116, .8], [92, 1.2], [108, 1.6]].map(function (p) { return '<ellipse class="ca-drip" style="animation-delay:' + p[1] + 's" cx="' + p[0] + '" cy="97" rx="1.8" ry="2.6"/>'; }).join('') + '</g>' +
        steam(100, 44);
    } },
    mos: { name: 'Öblítés', svg: function () {
      return sh(100, 110, 60, 4) +
        '<path d="M58 10h46a8 8 0 0 1 8 8v10" fill="none" stroke="' + STEEL2 + '" stroke-width="8" stroke-linecap="round"/><rect x="50" y="4" width="16" height="12" rx="4" fill="' + INK + '"/><rect x="106" y="26" width="12" height="6" rx="3" fill="' + INK + '"/>' +
        '<g fill="#6AAEFF">' + [0, .4, .8].map(function (d, i) { return '<path class="ca-drop" style="animation-delay:' + d + 's" d="M' + (110 + (i - 1) * 3) + ' 36c-3 4-3 7 0 8c3-1 3-4 0-8z"/>'; }).join('') + '</g>' +
        '<path d="M52 64h96c0 22-20 34-48 34S52 86 52 64z" fill="' + STEEL + '" stroke="' + STEEL2 + '" stroke-width="1.5"/><ellipse cx="100" cy="64" rx="48" ry="7" fill="#DCE5EF"/>' +
        '<g fill="#B9C8DA">' + [[72, 76], [86, 82], [100, 84], [114, 82], [128, 76], [80, 90], [100, 92], [120, 90]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.8"/>'; }).join('') + '</g>' +
        '<g>' + [[84, '#E7C873'], [96, '#E2B65A'], [108, '#E7C873'], [118, '#D9A94A'], [90, '#E2B65A']].map(function (p, i) { return '<circle cx="' + p[0] + '" cy="' + (62 + (i % 2) * 2) + '" r="4" fill="' + p[1] + '"/>'; }).join('') + '</g>' +
        '<g fill="#8FC1FF">' + [[86, .2], [100, .7], [114, 0]].map(function (p) { return '<circle class="ca-drip" style="animation-delay:' + p[1] + 's" cx="' + p[0] + '" cy="97" r="1.8"/>'; }).join('') + '</g>';
    } },
    // ===== Serpenyő =====
    serpenyo: { name: 'Pirítás', svg: function () {
      return flames(92) + '<g transform="translate(0 -9)">' + pan(92) +
        [[70, '#D9482B', 0], [84, '#7DB35A', .3], [98, '#F4E6C8', .6], [110, '#D9482B', .15], [122, '#F2B544', .45]].map(function (p) {
          return '<rect class="ca-toss" style="animation-delay:' + p[2] + 's" x="' + (p[0] - 4) + '" y="79" width="8" height="6" rx="2.5" fill="' + p[1] + '"/>';
        }).join('') +
        '<g class="ca-spat"><path d="M128 24L104 74" stroke="#C98B4F" stroke-width="4.5" stroke-linecap="round"/><path d="M98 70l14 7-4 8-14-7z" fill="' + INK2 + '"/></g>' +
        '<g class="ca-sizzle" fill="none" stroke="#8B98AA" stroke-width="1.8" stroke-linecap="round" opacity=".7"><path d="M60 70c-2-3 2-5 0-8"/><path d="M130 70c-2-3 2-5 0-8"/></g></g>';
    } },
    // V7.11: megfordítás – a lapát alányúl, a szelet egyszer átfordul, a pirult fele kerül felülre
    fordit: { name: 'Megfordítás', svg: function () {
      return flames(92) + '<g transform="translate(0 -9)">' + pan(92) +
        '<g class="ca-sizzle" fill="none" stroke="#8B98AA" stroke-width="1.8" stroke-linecap="round" opacity=".7"><path d="M58 72c-2-3 2-5 0-8"/><path d="M132 72c-2-3 2-5 0-8"/></g>' +
        '<g class="ca-flip"><path d="M68 82a24 7 0 0 1 48 0z" fill="#D99A6C"/><path d="M68 82a24 7 0 0 0 48 0z" fill="#8A4A22"/>' +
        '<path d="M78 79.6h7M90 78.8h8M103 79.6h6" stroke="#B9774A" stroke-width="1.4" stroke-linecap="round"/><path d="M80 85h8M94 86h8" stroke="#5E2E12" stroke-width="1.6" stroke-linecap="round"/></g>' +
        '<g class="ca-turner"><path d="M156 34L126 76" stroke="' + WOOD2 + '" stroke-width="4.5" stroke-linecap="round"/><path d="M110 82l16-8 5 6-16 8z" fill="' + INK2 + '"/></g></g>';
    } },
    // V7.11: hagyma üvegesre – a fehér hagymadarabok lassan üvegessé, aranyszínűvé válnak
    dinszt: { name: 'Hagyma üvegesre', svg: function () {
      const bits = [[64, 82], [74, 80], [84, 83], [96, 80], [106, 83], [116, 80], [70, 86], [90, 86], [110, 86], [100, 84]];
      return flames(92, true) + '<g transform="translate(0 -9)">' + pan(92) +
        bits.map(function (b, i) { return '<path class="ca-glassy" style="animation-delay:' + (i * 0.25).toFixed(2) + 's" d="M' + b[0] + ' ' + b[1] + 'a5 3.6 0 0 1 10 0a5 2 0 0 0-10 0z" fill="#F6F1E2" stroke="#E2D6B8" stroke-width=".7"/>'; }).join('') +
        '<g class="ca-push"><path d="M134 30L112 76" stroke="#C98B4F" stroke-width="4.5" stroke-linecap="round"/><path d="M106 72l14 7-4 8-14-7z" fill="' + INK2 + '"/></g></g>';
    } },
    // V7.11: wok – nagy láng, a wok billen, a falatok ívben átrepülnek
    wok: { name: 'Wokban pirítás', svg: function () {
      return flames(100) +
        '<g class="ca-wokrock"><path d="M14 48l34 12" stroke="' + INK2 + '" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M44 58h112c-6 28-28 42-56 42s-50-14-56-42z" fill="' + INK + '"/><ellipse cx="100" cy="58" rx="56" ry="8" fill="#56657A"/><ellipse cx="100" cy="59" rx="50" ry="5.4" fill="#5C6B80"/>' +
        '<path d="M154 56c9-3 14 2 11 7" stroke="' + INK2 + '" stroke-width="4" fill="none" stroke-linecap="round"/>' +
        [[80, '#D9482B', 0], [92, '#7DB35A', .12], [104, '#F08A3C', .24], [116, '#F4E6C8', .06], [98, '#B5552E', .18]].map(function (p) {
          return '<rect class="ca-wokfly" style="animation-delay:' + p[2] + 's" x="' + (p[0] - 4) + '" y="54" width="8" height="5" rx="2" fill="' + p[1] + '"/>';
        }).join('') + '</g>' +
        '<g class="ca-sizzle" fill="none" stroke="#8B98AA" stroke-width="1.8" stroke-linecap="round" opacity=".7"><path d="M56 44c-2-3 2-5 0-8"/><path d="M146 44c-2-3 2-5 0-8"/></g>';
    } },
    // V7.11: lepény, tortilla, palacsinta – lapos serpenyőben, a tészta hólyagosodik és foltosan pirul
    lepeny: { name: 'Lepény sütése', svg: function () {
      return flames(100) + '<g transform="translate(0 -6)">' + pan(100) +
        '<ellipse cx="100" cy="84" rx="42" ry="5.6" fill="#F1D59B" stroke="#E2BE77" stroke-width="1"/>' +
        [[82, 84, 0], [104, 82.6, .8], [118, 85, 1.6], [92, 86, 2.2]].map(function (p) { return '<ellipse class="ca-spot" style="animation-delay:' + p[2] + 's" cx="' + p[0] + '" cy="' + p[1] + '" rx="3.4" ry="1.4" fill="#C98B4F"/>'; }).join('') +
        [[90, 82.6, .3], [112, 84, 1.3], [76, 85, 2]].map(function (p) { return '<ellipse class="ca-puff" style="animation-delay:' + p[2] + 's" cx="' + p[0] + '" cy="' + p[1] + '" rx="5" ry="2.6" fill="#F8E6B8" stroke="#E2C27E" stroke-width=".8"/>'; }).join('') + '</g>';
    } },
    bor: { name: 'Bor hozzáadása', svg: function () {
      return flames(92) + '<g transform="translate(0 -9)">' + pan(92) + '</g>' +
        '<path class="ca-stream" d="M126 16c-8 12-15 30-18 52" stroke="#8E2A3E" stroke-width="4" stroke-linecap="round" fill="none"/>' +
        '<ellipse cx="104" cy="76" rx="20" ry="4" fill="#8E2A3E" opacity=".55"/>' +
        '<g class="ca-pour" style="transform-origin:128px 14px"><g transform="rotate(-52 152 34)"><rect x="140" y="22" width="24" height="46" rx="7" fill="#5B2333"/><rect x="147" y="2" width="10" height="24" rx="3" fill="#5B2333"/>' +
        '<rect x="143" y="38" width="18" height="17" rx="2" fill="#F1E3C6"/><path d="M146 44h12M146 49h8" stroke="#C38A50" stroke-width="1.4"/><rect x="147" y="2" width="10" height="5" rx="2" fill="#C8A25B"/></g></g>' +
        steam(92, 56);
    } },
    olaj: { name: 'Olajban sütés', svg: function () {
      return flames(100) + pot(100, '#F2C94C') +
        '<g class="ca-float"><rect x="74" y="49" width="20" height="11" rx="5.5" fill="#D99A3C"/><path d="M78 52h12" stroke="#B9772A" stroke-width="1.4" stroke-linecap="round"/></g>' +
        '<g class="ca-float" style="animation-delay:.8s"><rect x="108" y="50" width="18" height="10" rx="5" fill="#E3AC4B"/><path d="M112 53h10" stroke="#B9772A" stroke-width="1.4" stroke-linecap="round"/></g>' +
        [[70, 0], [98, .2], [104, .5], [130, .3], [88, .8], [122, 1]].map(function (b) { return '<circle class="ca-bub" style="animation-delay:' + b[1] + 's" cx="' + b[0] + '" cy="55" r="1.8" fill="#FFF1B8"/>'; }).join('') +
        '<g class="ca-sizzle" fill="none" stroke="#8B98AA" stroke-width="1.8" stroke-linecap="round" opacity=".7"><path d="M64 42c-2-3 2-5 0-8"/><path d="M136 42c-2-3 2-5 0-8"/></g>';
    } },
    fuszer: { name: 'Fűszerezés', svg: function () {
      return '<g transform="translate(0 6)">' + pan(96) + '</g>' + sh(96, 112, 58, 3.5) +
        [[76, '#D9482B'], [92, '#7DB35A'], [108, '#F4E6C8'], [120, '#D9482B']].map(function (p) { return '<rect x="' + (p[0] - 4) + '" y="87" width="8" height="6" rx="2.5" fill="' + p[1] + '"/>'; }).join('') +
        '<g class="ca-shake"><g transform="rotate(150 128 30)"><rect x="116" y="14" width="24" height="34" rx="7" fill="#EEF3F8" stroke="' + STEEL2 + '" stroke-width="1.4"/><rect x="114" y="8" width="28" height="11" rx="4" fill="' + INK + '"/>' +
        '<circle cx="122" cy="11" r="1.2" fill="#fff"/><circle cx="128" cy="11" r="1.2" fill="#fff"/><circle cx="134" cy="11" r="1.2" fill="#fff"/></g></g>' +
        '<g>' + [[118, 0], [124, .3], [112, .6], [128, .9], [120, 1.2]].map(function (p) { return '<circle class="ca-grain" style="animation-delay:' + p[1] + 's" cx="' + p[0] + '" cy="52" r="1.5" fill="#fff" stroke="#8B98AA" stroke-width=".8"/>'; }).join('') + '</g>' +
        '<g transform="translate(-14 20)"><g class="ca-mill"><path d="M58 8h14l2 6-3 30H59l-3-30z" fill="' + INK2 + '"/><circle cx="65" cy="6" r="4" fill="' + INK + '"/></g>' +
        '<g fill="' + INK2 + '">' + [[62, .1], [68, .5], [65, .9]].map(function (p) { return '<circle class="ca-grain" style="animation-delay:' + p[1] + 's" cx="' + p[0] + '" cy="48" r="1.4"/>'; }).join('') + '</g></g>';
    } },
    mozsar: { name: 'Mozsárban törés', svg: function () {
      return sh(100, 110, 50, 4.5) +
        '<path d="M58 66h84c0 24-18 40-42 40S58 90 58 66z" fill="#8B98AA"/><path d="M66 78c6 14 18 20 34 20" stroke="#fff" stroke-width="3" fill="none" opacity=".25" stroke-linecap="round"/>' +
        '<ellipse cx="100" cy="66" rx="44" ry="8" fill="#A9B5C4"/><ellipse cx="100" cy="67" rx="37" ry="5.5" fill="#6E5A3C"/>' +
        '<g fill="#C9832F">' + [[84, 0], [104, .5], [118, 1]].map(function (p) { return '<circle class="ca-splat" style="animation-delay:' + p[1] + 's" cx="' + p[0] + '" cy="60" r="2"/>'; }).join('') + '</g>' +
        '<g class="ca-pound"><path d="M96 64L130 14" stroke="#B9C2CE" stroke-width="12" stroke-linecap="round"/><path d="M96 64L106 50" stroke="#9AA5B3" stroke-width="15" stroke-linecap="round"/></g>';
    } },
    panir: { name: 'Panírozás', svg: function () {
      return [[44, '#F7F3EA'], [100, '#F6D36B'], [156, '#D9A55B']].map(function (p) {
        return sh(p[0], 104, 26, 3) + '<ellipse cx="' + p[0] + '" cy="96" rx="26" ry="9" fill="#fff" stroke="#DCE5EF" stroke-width="1.4"/><ellipse cx="' + p[0] + '" cy="95" rx="19" ry="5.4" fill="' + p[1] + '"/>';
      }).join('') +
        [[150, 94], [158, 96], [162, 93], [152, 97]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.2" fill="#B9803C"/>'; }).join('') +
        '<g class="ca-dip"><path d="M30 70c0-6 8-9 14-9s14 3 14 9-6 9-14 9-14-3-14-9z" fill="#E9B48A" stroke="#D99B6C" stroke-width="1.4"/></g>' +
        '<g class="ca-fork"><path d="M40 20l6 36" stroke="' + STEEL2 + '" stroke-width="3" stroke-linecap="round"/><path d="M41 18l-1-10M45 18l1-10M43 18v-10" stroke="' + STEEL2 + '" stroke-width="2" stroke-linecap="round"/></g>';
    } },
    klopfol: { name: 'Klopfolás', svg: function () {
      return board() +
        '<g class="ca-flat"><path d="M54 74c0-8 18-12 46-12s46 4 46 12-18 8-46 8-46 0-46-8z" fill="#E58C7A"/><path d="M70 70c10-3 40-3 58 0" stroke="#F4B3A4" stroke-width="2" fill="none" stroke-linecap="round"/></g>' +
        '<g class="ca-mallet"><rect x="120" y="22" width="40" height="7" rx="3.5" fill="' + WOOD2 + '" transform="rotate(-24 120 26)"/>' +
        '<rect x="96" y="22" width="24" height="26" rx="5" fill="' + STEEL2 + '"/><path d="M98 44h20M98 40h20" stroke="#9AA5B3" stroke-width="1.6"/></g>';
    } },
    grill: { name: 'Grillezés', svg: function () {
      return flames(100) +
        '<path d="M42 74h116l-8 26H50z" fill="' + INK + '"/><rect x="36" y="66" width="128" height="8" rx="4" fill="' + INK2 + '"/>' +
        '<g stroke="#8B98AA" stroke-width="2" stroke-linecap="round">' + [52, 68, 84, 100, 116, 132, 148].map(function (x) { return '<path d="M' + x + ' 64v4"/>'; }).join('') + '</g>' +
        [0, 1].map(function (k) {
          const y = 52 + k * 8;
          return '<g class="ca-turn" style="animation-delay:' + (k * 0.8) + 's"><path d="M44 ' + y + 'h112" stroke="#C98B4F" stroke-width="2.6" stroke-linecap="round"/>' +
            [[62, '#B5552E'], [80, '#7DB35A'], [98, '#B5552E'], [116, '#F4E6C8'], [134, '#B5552E']].map(function (p) { return '<rect x="' + (p[0] - 7) + '" y="' + (y - 6) + '" width="14" height="12" rx="4" fill="' + p[1] + '"/>'; }).join('') +
            '<path d="M58 ' + (y - 2) + 'l4 4M94 ' + (y - 2) + 'l4 4M130 ' + (y - 2) + 'l4 4" stroke="#7A3416" stroke-width="1.6" stroke-linecap="round" opacity=".7"/></g>';
        }).join('') + steam(100, 34);
    } },
    // ===== Sütő =====
    suto: { name: 'Sütés', svg: function (c) {
      return oven(c.deg || 180) + '<rect class="ca-glow" x="52" y="44" width="96" height="56" rx="9" fill="#F2A33A"/>' +
        '<path d="M58 84h84" stroke="#8B98AA" stroke-width="2"/><rect x="72" y="72" width="56" height="12" rx="4" fill="#CFD8E3"/><rect x="76" y="68" width="48" height="8" rx="3" fill="#E3A64B"/>' +
        '<path d="M80 70h6M94 69h8M110 70h6" stroke="#9E5A28" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>' +
        '<g class="ca-heat" fill="none" stroke="#FFD58A" stroke-width="1.6" stroke-linecap="round" opacity=".6"><path d="M84 62c-2-3 2-5 0-8"/><path d="M100 60c-2-3 2-5 0-8"/><path d="M116 62c-2-3 2-5 0-8"/></g>';
    } },
    // V7.11: előmelegítés – üres sütő, a fűtőszálak felizzanak, a hőmérő a beállított fokig kúszik
    elomelegit: { name: 'Előmelegítés', svg: function (c) {
      return oven(c.deg || 180) + '<rect class="ca-preheat" x="52" y="44" width="96" height="56" rx="9" fill="#F2A33A"/>' +
        '<path class="ca-coil" d="M60 50l6 4 6-4 6 4 6-4 6 4 6-4 6 4 6-4 6 4 6-4 6 4 6-4" stroke="#8B98AA" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path class="ca-coil" style="animation-delay:.4s" d="M60 94l6-4 6 4 6-4 6 4 6-4 6 4 6-4 6 4 6-4 6 4 6-4 6 4" stroke="#8B98AA" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M58 76h84" stroke="#8B98AA" stroke-width="2" opacity=".7"/>' +
        '<rect x="70" y="64" width="60" height="6" rx="3" fill="#2B3644"/><rect class="ca-heatbar" x="70" y="64" width="60" height="6" rx="3" fill="#F2B544"/>';
    } },
    // V7.11: tepsibe rendezés – sütőpapíros tepsi, a falatok sorban a helyükre kerülnek
    tepsi: { name: 'Tepsibe rendezés', svg: function () {
      const items = [[60, 70], [84, 70], [108, 70], [132, 70], [56, 82], [80, 82], [104, 82], [128, 82]];
      return sh(100, 108, 76, 4.5) +
        '<path d="M34 92h132l-10 12H44z" fill="#6E7B8E"/><path d="M40 58h120l8 34H32z" fill="#8B98AA"/><path d="M47 62h106l6 26H41z" fill="#F4ECD8"/>' +
        items.map(function (p, i) { return '<path class="ca-place" style="animation-delay:' + (i * 0.25).toFixed(2) + 's" d="M' + (p[0] - 9) + ' ' + (p[1] + 3) + 'c2-6 8-8 14-7c4 1 5 4 2 6c-4 3-12 3-16 1z" fill="' + (i % 3 === 1 ? '#7DB35A' : '#E9C27A') + '" stroke="#000" stroke-opacity=".08"/>'; }).join('');
    } },
    // V7.11: pirult sajtos tető – a felső fűtőszál izzik, a sajt bugyog és foltosan barnul
    gratin: { name: 'Pirult tető', svg: function () {
      return sh(100, 113, 70, 4) + '<rect x="24" y="2" width="152" height="106" rx="14" fill="' + INK + '"/><rect x="34" y="10" width="132" height="90" rx="9" fill="#1E2733"/>' +
        '<rect class="ca-glowtop" x="34" y="10" width="132" height="40" rx="9" fill="#F2763A"/>' +
        '<path class="ca-coil ca-hot" d="M44 18l8 5 8-5 8 5 8-5 8 5 8-5 8 5 8-5 8 5 8-5 8 5 8-5 8 5 8-5" stroke="#F2763A" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<g class="ca-heat" fill="none" stroke="#FFB27A" stroke-width="1.6" stroke-linecap="round" opacity=".7"><path d="M70 34c-2 3 2 5 0 8"/><path d="M100 32c-2 3 2 5 0 8"/><path d="M130 34c-2 3 2 5 0 8"/></g>' +
        '<path d="M52 70h96l-6 24H58z" fill="#E9EEF4"/><path d="M52 70c8-8 20-6 28-9s18 4 26 1 22-4 30 0 12 4 12 8z" fill="#F2C94C"/>' +
        [[70, 66, 0], [96, 64, .9], [124, 66, 1.8], [84, 68, 2.4]].map(function (p) { return '<ellipse class="ca-spot" style="animation-delay:' + p[2] + 's" cx="' + p[0] + '" cy="' + p[1] + '" rx="4" ry="1.8" fill="#C27A2C"/>'; }).join('') +
        [[78, 66, .3], [108, 65, 1.1], [132, 67, 1.7]].map(function (b) { return '<circle class="ca-bub" style="animation-delay:' + b[2] + 's" cx="' + b[0] + '" cy="' + b[1] + '" r="2.2" fill="#F8E08A"/>'; }).join('');
    } },
    mikro: { name: 'Mikró', svg: function (c) {
      return sh(100, 110, 74, 4) +
        '<rect x="26" y="14" width="148" height="92" rx="12" fill="' + INK + '"/>' +
        '<rect x="36" y="24" width="96" height="72" rx="8" fill="#1E2733"/><rect class="ca-glow2" x="36" y="24" width="96" height="72" rx="8" fill="#FFE29A"/>' +
        '<ellipse cx="84" cy="86" rx="34" ry="5" fill="#CFD8E3"/>' +
        '<g class="ca-turn"><path d="M66 70h36c0 10-8 15-18 15s-18-5-18-15z" fill="#8FC1FF"/><ellipse cx="84" cy="70" rx="18" ry="3.6" fill="#E8A33D"/></g>' +
        '<g class="ca-steam" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round">' + [-7, 7].map(function (dx, i) { return '<path style="animation-delay:' + (i * 0.7) + 's" d="M' + (84 + dx) + ' 62c-3-4 3-6 0-11"/>'; }).join('') + '</g>' +
        '<rect x="135" y="30" width="3" height="60" rx="1.5" fill="#8B98AA"/>' +
        '<rect x="142" y="26" width="26" height="13" rx="3" fill="#1E2733"/>' +
        '<text class="ca-blink" x="155" y="35.5" text-anchor="middle" font-size="8.5" font-weight="800" font-family="Manrope, system-ui, sans-serif" fill="#7CE0A0">' + (c.time || '1:30') + '</text>' +
        [50, 62, 74].map(function (y) { return '<circle cx="149" cy="' + y + '" r="3.4" fill="#8B98AA"/><circle cx="161" cy="' + y + '" r="3.4" fill="#8B98AA"/>'; }).join('');
    } },
    // V7.11: rétegezés – a rétegek egymás után kerülnek a tálba, végül sajt hull rá
    reteg: { name: 'Rétegezés', svg: function () {
      return sh(100, 108, 70, 4.5) +
        '<rect x="28" y="64" width="10" height="8" rx="3" fill="' + STEEL2 + '"/><rect x="162" y="64" width="10" height="8" rx="3" fill="' + STEEL2 + '"/>' +
        '<rect x="34" y="56" width="132" height="48" rx="12" fill="' + STEEL + '" stroke="' + STEEL2 + '" stroke-width="1.5"/>' +
        [[87, 10, '#F2D27A', 0], [79, 8, '#F4E6C8', .6], [71, 8, '#D9482B', 1.2], [62, 9, '#F2D27A', 1.8]].map(function (l) {
          return '<rect class="ca-layer" style="animation-delay:' + l[3] + 's" x="42" y="' + l[0] + '" width="116" height="' + l[1] + '" rx="3" fill="' + l[2] + '"/>';
        }).join('') +
        '<g fill="#F7D774">' + [[64, 2.4], [84, 2.7], [104, 2.5], [124, 2.9], [144, 2.6]].map(function (p) { return '<rect class="ca-cheesefall" style="animation-delay:' + p[1] + 's" x="' + p[0] + '" y="22" width="3" height="9" rx="1.5"/>'; }).join('') + '</g>';
    } },
    // V7.11: töltés, tekerés – a tortilla két széle ráhajlik a töltelékre (nem sodrófa-mozgás)
    tolt: { name: 'Töltés, tekerés', svg: function () {
      return board() +
        '<rect x="70" y="62" width="60" height="22" fill="#F1D59B"/>' +
        '<path d="M74 72c8-4 44-4 52 0v4c-8 3-44 3-52 0z" fill="#E9C6A0"/>' +
        [[80, '#7DB35A'], [90, '#D9482B'], [100, '#F2B544'], [110, '#7DB35A'], [120, '#B5552E']].map(function (p) { return '<circle cx="' + p[0] + '" cy="73" r="3.4" fill="' + p[1] + '"/>'; }).join('') +
        '<path class="ca-flapl" d="M71 62c-17 0-29 5-29 11s12 11 29 11z" fill="#F1D59B" stroke="#E2BE77" stroke-width="1"/>' +
        '<path class="ca-flapr" d="M129 62c17 0 29 5 29 11s-12 11-29 11z" fill="#EBCB8A" stroke="#E2BE77" stroke-width="1"/>';
    } },
    pihen: { name: 'Pihentetés', svg: function () {
      return sh(80, 110, 52, 5) +
        '<path d="M30 64h100c0 24-22 42-50 42S30 88 30 64z" fill="#D5E0EC" stroke="#B9C8DA" stroke-width="1.5"/><path d="M40 76c8 14 22 21 40 22" stroke="#fff" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/>' +
        '<g class="ca-rise"><path d="M36 64C38 44 56 34 80 34s42 10 44 30z" fill="#F1E3C6"/>' +
        '<path d="M32 68C34 42 54 30 80 30s46 12 48 38l-3 9-7-6-7 6-7-6-7 6-7-6-7 6-7-6-7 6-7-6-7 6-7-6-7 6-3-9z" fill="#FBF1DE" stroke="#E3CFA8" stroke-width="1.2"/>' +
        '<g stroke="#D9574A" stroke-width="2.6" opacity=".8" fill="none" stroke-linecap="round"><path d="M42 52c10-8 24-12 38-12s28 4 38 12"/><path d="M38 64c12-7 26-10 42-10s30 3 42 10"/></g></g>' +
        '<circle cx="156" cy="44" r="26" fill="#fff"/><circle cx="156" cy="44" r="26" fill="none" stroke="' + INK + '" stroke-width="4"/>' +
        [0, 90, 180, 270].map(function (a) { return '<path d="M156 22v4" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round" transform="rotate(' + a + ' 156 44)"/>'; }).join('') +
        '<path class="ca-hand-h" d="M156 44v-11" stroke="' + INK + '" stroke-width="3.4" stroke-linecap="round"/>' +
        '<path class="ca-hand-m" d="M156 44v-18" stroke="#1F6FD1" stroke-width="2.4" stroke-linecap="round"/><circle cx="156" cy="44" r="2.6" fill="' + INK + '"/>';
    } },
    hut: { name: 'Hűtés', svg: function () {
      return sh(100, 110, 46, 4) +
        '<rect x="66" y="6" width="68" height="102" rx="12" fill="' + STEEL + '" stroke="' + STEEL2 + '" stroke-width="1.5"/><path d="M66 44h68" stroke="' + STEEL2 + '" stroke-width="1.5"/>' +
        '<rect x="122" y="16" width="4" height="18" rx="2" fill="' + STEEL2 + '"/><rect x="122" y="54" width="4" height="26" rx="2" fill="' + STEEL2 + '"/>' +
        '<rect x="78" y="58" width="34" height="14" rx="4" fill="#1E2733"/><text x="95" y="68.5" text-anchor="middle" font-size="9.5" font-weight="800" font-family="Manrope, system-ui, sans-serif" fill="#8FC1FF">4°</text>' +
        '<g class="ca-spark" fill="#8FC1FF"><path d="M44 30l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M156 52l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z"/></g>' +
        '<g class="ca-frost" fill="none" stroke="#8FC1FF" stroke-width="1.8" stroke-linecap="round"><path d="M160 24v14M153 31h14M155 26l10 10M165 26l-10 10"/></g>';
    } },
    // ===== Tálalás =====
    // V7.11: locsolás – olívaolaj (méz, szósz) vékony sugárban, cikcakkban a tányérra
    locsol: { name: 'Locsolás', svg: function () {
      return sh(96, 108, 70, 5) +
        '<ellipse cx="96" cy="96" rx="72" ry="14" fill="#fff"/><ellipse cx="96" cy="94" rx="54" ry="9" fill="#EEF3F8"/>' +
        '<path d="M58 92c4-18 22-26 38-26s34 8 38 26c-10 6-66 6-76 0z" fill="#E9D7AE"/><circle cx="86" cy="80" r="3" fill="#7DB35A"/><circle cx="106" cy="84" r="2.6" fill="#D9482B"/>' +
        '<path class="ca-zig" d="M68 86l8-10 8 12 8-12 8 12 8-12 8 12 8-10" stroke="#D9B436" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<g class="ca-drizzle"><path class="ca-stream ca-thin" d="M130 30c-4 14-8 30-10 44" stroke="#E2C04A" stroke-width="2.4" stroke-linecap="round" fill="none"/>' +
        '<g transform="rotate(-128 150 18)"><rect x="138" y="4" width="24" height="36" rx="8" fill="#C9D27A" stroke="#A8B25C" stroke-width="1.2"/><rect x="146" y="-10" width="8" height="16" rx="2.5" fill="#A8B25C"/><rect x="141" y="16" width="18" height="12" rx="2" fill="#F1E3C6"/></g></g>';
    } },
    talal: { name: 'Tálalás', svg: function () {
      return sh(100, 106, 70, 6) +
        '<ellipse cx="100" cy="94" rx="72" ry="14" fill="#fff"/><ellipse cx="100" cy="92" rx="54" ry="9" fill="#EEF3F8"/>' +
        '<path d="M60 90c4-22 24-30 40-30s36 8 40 30c-10 6-70 6-80 0z" fill="#E8A33D"/><path d="M72 78c8-8 20-10 32-8" stroke="#fff" stroke-width="2.4" fill="none" opacity=".45" stroke-linecap="round"/>' +
        '<circle cx="88" cy="74" r="4" fill="#C8552A"/><circle cx="112" cy="78" r="3.4" fill="#C8552A"/>' +
        '<g fill="#5E9C55">' + [[84, 0], [100, .4], [116, .8], [92, 1.2], [108, 1.6]].map(function (p) { return '<ellipse class="ca-herb" style="animation-delay:' + p[1] + 's" cx="' + p[0] + '" cy="40" rx="2.4" ry="1.4"/>'; }).join('') + '</g>' +
        '<g class="ca-spark" fill="#F2B544"><path d="M156 34l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M44 46l1.4 3.4 3.4 1.4-3.4 1.4-1.4 3.4-1.4-3.4-3.4-1.4 3.4-1.4z"/></g>';
    } }
  };

  // ===== Melyik rajz mikor? (V7.11: szűkebb, egyértelműbb szabályok) =====
  // Szintek: 0–1 = egyedi, jellegzetes művelet (bor, tűzről levéve, sütő, wok, megfordítás, sűrítés…),
  // 1.5 = lassú főzés, 2 = általános hőkezelés és keverés (serpenyő, lábas, tál), 2.5 = tepsibe rendezés,
  // 3 = előkészítés (vágás, formázás, facsarás…), 4 = tálalás, 4.5 = sütő előmelegítése (csak ha más nincs).
  // Az alacsonyabb szint nyer; egy szinten belül az, ami a szövegben előbb van. A melléknévi alakok
  // (vágott, pirított, olvasztott, darált) nem számítanak műveletnek.
  const MEAT = /(\bhus(t|ok|okat|os|nak|ra|ba|bol|darab|szelet)?\b|csirke|csirkemell|kacsamell|pulykamell|\bcomb|marha|sertes|karaj|oldalas|steak|szuzpecsen|\bfile\b|filet|lazac|kacsa|pulyka|barany)/;
  const DEG = /(\d{2,3}) ?(°c?|fok)/;
  const PREHEAT = /(a )?suto(t)? [^.]{0,30}?(elo)?melegit(ed|sd|od|juk|esz|ve|ani)?|elomelegit\w*( a)?( suto\w*)?( \d+ ?(°c?|fok)\w*)?|melegitsd elo a sutot( \d+ ?(°c?|fok)\w*)?|bekapcsolod a sutot( \d+ ?(°c?|fok)\w*)?/;
  const KEVER = /(\b(ossze|ki|el|bele|at|fel)?kever(ed|d|jed|juk|ni|ve|sz)?\b|\bkavar|\bfelver(ed|d|jed|juk)\b|csomomentes)/;
  function rx(re) { return function (t) { const m = re.exec(t); return m ? m.index : -1; }; }
  const RULES = [
    ['bor', 0, function (t, lo) { const m = /(^|[^a-záéíóöőúüű])(bor(t|ral|ban)?|vörösbor(ral|t|ban)?|fehérbor(ral|t|ban)?|borral|sake|mirin)(?![a-záéíóöőúüű])/.exec(lo); return m ? m.index : -1; }],
    ['paprika', 0, function (t) { if (!/(pirospaprik|fuszerpaprik|paprikaport|edes ?nemes)/.test(t)) return -1; const m = /(lehuz(od|va|d|zuk)?\b[^.]{0,24}tuz|tuzrol|levesz(ed|ve)? a tuz)/.exec(t); return m ? m.index : -1; }],
    ['gratin', 0.5, function (t, lo, x) { if ((x.serp || /(\blangon|oldalank)/.test(t)) && !/(suto|grill ?fokozat)/.test(t)) return -1; return rx(/(grill ?fokozat|grill alatt|grillfunkcio|sutogrill|gratin|sajt (meg)?olvad|sajt bugyog|sajt[^.]{0,30}(meg)?pirul|foltosan megpirul|foltokban megpirul)/)(t); }],
    ['mikro', 1, rx(/(mikro)/)],
    ['mixer', 1, function (t) { if (/(villaval|kanallal|fakanal|habverovel|botmixer)/.test(t)) return -1; const m = /(mixer|robotgep|habosra (ver|kever)|kemeny habba|habbava ver|gepp?el (fel)?ver)/.exec(t); return m ? m.index : -1; }],
    ['habvero', 1, rx(/(habvero|habverovel|villaval (habosra |fel)?ver(ed|d|jed)|villaval (jol )?felver)/)],
    ['mozsar', 1, rx(/(mozsar|\b(ossze|meg)?zuz(od|d|zuk)\b|\b(meg|durvara )?orl(od|d|jod)\b)/)],
    ['klopfol', 1, rx(/(klopfol|kiverd|kiklopf|husklopfol)/)],
    ['olaj', 1, rx(/((bo|forro|forrositott)[ ,]+(\d+ ?(°c?|fok)(-?os)? )?olaj(ba|ban)|\d+ ?(°c?|fok)(-?os)? olaj(ba|ban)|olajban (ki|aranybarnara |ropogosra )?sut|\bfritt|olajba csusztat|olajba teszed|olajat [^.]{0,30}(\d+ ?(°c?|fok)|hevit))/)],
    ['grill', 1, function (t) { if (/(grill ?fokozat|grill alatt|grillfunkc|sutogrill)/.test(t)) return -1; if (/talal/.test(t) && !/(sut|grillen|grillez)/.test(t)) return -1; const m = /(grill|nyars|roston|faszen|parazs)/.exec(t); return m ? m.index : -1; }],
    ['hut', 1, rx(/(hutobe|hutoben|hutsd|hutsuk|lehut(od|ed|jed|juk)\b|behut(od|sd|juk)\b|fagyaszt)/)],
    ['gozol', 1, function (t) { if (/(goz folott|gozfurdo)/.test(t)) return -1; return rx(/(gozol|gozben|gozfozo|gozkosar|parolokosar|bambuszkosar)/)(t); }],
    ['olvaszt', 1, rx(/(\b(fel|meg|ossze|be|ki)?olvaszt(od|asz|juk|sd|ja|ani)?\b|\bolvaszd|goz folott|gozfurdo)/)],
    ['dinszt', 1, rx(/(uvegesre|uvegesse|\bdinsztel|(hagym|salott|porehagym)[^.]{0,40}(parol|pirit|karamell|fonnyaszt)|(parol|pirit|karamelliz)\w*[^.]{0,24}(hagym|salott))/)],
    ['fordit', 1, function (t) { const m = /(\b(meg|at|vissza)?fordit(od|sd|va|juk|ani|sz)\b|forditsd|oldalankent|mindket oldal|minden oldal|ket oldal(at|an|ukat|ukon)|korbe ?pirit|korben (\w+ )?(pirit|sut))/.exec(t); if (!m) return -1; return /(sut|pirit|serpeny|grill|barnara|aranybarna|kereg)/.test(t) ? m.index : -1; }],
    ['wok', 1, rx(/\bwok/)],
    ['lepeny', 1, function (t) { if (!/(tortill|lepeny|\bpitat|\bpitakat|\bpita\b|naan|chapati|\broti\b|arepa|palacsint|crepe|blini|\bdosa|injera|merokanal(nyi)? tesztat|tesztat ontesz)/.test(t)) return -1; return rx(/(serpeny|\bsut(od|sd|juk|sz|ni)\b|melegit|pirit|\bontesz|szaraz)/)(t); }],
    // sűrítés: csak tűzön (a hideg szószban, tésztában a keményítő nem habarás)
    ['surit', 1, function (t) { if (!/(fo(z|v|tt)|forral|forr|labas|tuz|lang|\blev(e|ebe|et)\b|etelbe|felont|kevergetve|rantas)/.test(t)) return -1; return rx(/(\bbesurit|besurusod|surure (fo|forral)|\bsurit(ed|sd|od|juk)\b|habaras|\bhabar(od|d|jad|juk)\b|\brantas|kemenyito|maizena|\bredukal|beforral|felere (be)?forral)/)(t); }],
    ['lassu', 1.5, function (t) { if (/(pihen|kel(jen|eszt|ni)|\bhut|allni|aztat)/.test(t)) return -1; if (!/(fo(z|v|tt|j)|parol|rotyog|gyongyoz|sut)/.test(t)) return -1; return rx(/(\b(\d+([,.]\d+)?|fel|masfel|ket|harom|negy|tobb) ?or(a|an|at|aig|ara|an at)\b|\borakig|takarek|lassu tuz|lassu (lang|fo)|gyongyoztet|alig gyongyoz|alig forr|rotyog)/)(t); }],
    ['tor', 2, rx(/(villaval (ossze|pepes|durvan |)?tor|pepesre tor|\b(ossze|szet)tor(od|d|jed|juk)\b|krumplinyomo)/)],
    ['turmix', 1, rx(/(\bturmix(old|olod|oljuk|olva|olsz|olni|gep\w*|ban|ba)\b|botmixer|puresit|aprito(gep)?(ben|ba)\b|robotgep|simara pepesit|\bdaral(od|d|juk)\b|pasztava)/)],
    ['panir', 1, rx(/(panir|morzsaba|morzsaban|lisztbe, (felvert )?tojasba|\blisztbe (\w+ )?forgat|\bbeliszte)/)],
    ['tojas', 1, function (t) { if (!/tojas/.test(t)) return -1; const m = /(\b(fel|ra|bele)?(utod|usd|utjuk)\b|feltor(od|d|juk)\b)/.exec(t); return m ? m.index : -1; }],
    ['szur', 1, rx(/(leszur|szurod le|szurd le|szuron|szitan at|szitara|szurobe|lecsepegtet|lecsopogtet)/)],
    ['rizs', 1, function (t) { return /rizs/.test(t) && /(\bfo(zod|zd|zzuk|z|v)|megfoz|parol|felszivja|fedo alatt)/.test(t) ? t.search(/rizs/) : -1; }],
    ['teszta', 1, function (t) { return /(teszt|spaget|makaron|penne|nokedl|galusk|gnocc|ramen|udon|metelt|fusilli|tagliatell)/.test(t) && /(lobogo|\b(meg|ki)?fo(zod|zd|zzuk)\b|sos vizben|forro vizben|szaggat)/.test(t) ? t.search(/(teszt|spaget|makaron|penne|nokedl|galusk|gnocc|ramen|udon|metelt|fusilli|tagliatell)/) : -1; }],
    ['felont', 1, rx(/(felont|felenged|feloltod|hozzaont|aloont|leont|vizzel fel|alaplevel|vizet ontesz|ontesz ala|alaontesz)/)],
    // sütő: az előmelegítés mondatrészét kihagyva; ha a recept sütős, a puszta „sütöd” is sütő
    ['suto', 1, function (t, lo, x) {
      const s = t.replace(PREHEAT, function (a) { return ' '.repeat(a.length); });
      const m = /(\bsuto(ben|be|bol)\b|\d+ ?(°c?|fok)(-?os|on|ra)?\b|\bfokon\b|\bsut(od|sd|juk)\b[^.]{0,40}\b(tepsi|suto)|tepsiben [^.]{0,30}\bsut)/.exec(s);
      if (m) return m.index;
      if (x.oven && !x.serp && !/(olajon|olajban|vajon|zsiron|pirit|serpeny|parazs|grill|\blangon)/.test(t)) { const k = /\bsut(od|sd|juk|ni|ve)\b/.exec(t); if (k) return k.index; }
      return -1;
    }],
    ['mos', 1, rx(/(\b(at|le|meg|ki)?obl(it(od|sd|ed|jed|juk)|ogesd)\b|\batmos(od|sd|d)\b|\bmegmos(od|sd|d)\b|\bmos(od|sd)\b|\b(be)?aztat(od|sd|juk)\b|\bleforraz)/)],
    ['reteg', 2, rx(/(reteg|\btetejere (szor|tesz|kerul|teszed|szorod)|\bra(szor|teriti?)(od|sz|d)\b)/)],
    ['tolt', 2, rx(/(\b(meg|be|vissza)?tolt(od|sd|ed|jed|i|jük|ik)\b|toltelek(et|kel) (teszel|kanalaz|halmoz)|\b(fel)?teker(ed|d|i|jed)\b|gongyol|haromszogge hajt|\bhajtod\b|\btortillaba\b)/)],
    ['pac', 2, rx(/(\bpacol(od|d|juk|ni)\b|marinal|bedorzsol)/)],
    ['ontet', 2, function (t) { if (/(fo(zod|zd)|forral|pirit|\bsut|serpeny|labas|fazek|tuzrol|edeny)/.test(t)) return -1; if (!/(ontet|dresszing|vinaigrette|vinagrete|\bmartas|\bszosz|\bpac(ot|hoz)\b|marinad|chimichurri|salsa|pesto|joghurt|majonez|tahini)/.test(t)) return -1; return rx(/(\b(ossze|ki|el|bele)?kever(ed|d|jed|juk|sz)?\b|osszeraz|felrazod)/)(t); }],
    ['osszeforgat', 2, function (t) { const m = /(\b(ossze|at|bele|meg)forgat(od|sz|sd|juk|va|ni)\b|salatava kever|salat\w* (ossze)?kever|lazan (ossze)?(kever|forgat)|ovatosan (ossze)?(kever|forgat)|\bforgasd ossze)/.exec(t); if (!m) return -1; if (/(olajon|vajon|zsiron|\bwok|pirit|fonnyaszt)/.test(t) && !/(salat|teszt|spaget|pesto|ontet|nokedl)/.test(t)) return -1; return m.index; }],
    ['tal', 2, function (t) { if (/(serpeny|labas|fazek|\bwok|tepsi|edeny|\blab(a)?ban|fo(zod|zd)\b|forral|\blangon|\bpirit|\bsut(od|sd)\b)/.test(t)) return -1; return rx(KEVER)(t); }],
    ['kostol', 2, rx(/(\b(meg)?kostol|kerekit(ed|od|sz)|izeket|izet (be)?allit|utanaizesit|utanasoz|igazit(sd|od)? (az )?iz)/)],
    ['serpenyo', 2, function (t) {
      if (/talal/.test(t) && !/(pirit(od|sd|juk)|\bsutod|forrosit|hevit)/.test(t)) return -1;
      const hot = /(olaj|\bvaj|zsir|serpeny|lang|pirit|\bsut|ghi)/.test(t); // a „csokireszelékbe forgatod” nem serpenyő
      return rx(hot ? /(serpeny|\b(meg|at|korbe|ki|le|ossze|ra|fel)?pirit(od|sd|juk|ani|ja|asz|sz|va)\b|olajon|vajon|zsiron|ghin|\b(ki|meg|at|ra|ossze)?(sutod|sutjuk|susd|sussuk|sutni|sutve)\b|\bforgat(od|juk|va)\b|\bsutsz\b|forrosit|fonnyaszt|ropogosra)/ : /(\bsutsz\b|forrosit|fonnyaszt)/)(t);
    }],
    ['forral', 2, rx(/(\b(fel)?forral(od|d|juk|ni|sz)?\b|forrasig|felforr|lobogo(ra|an)? ?forr|blansir)/)],
    ['fedo', 2, rx(/(fedo alatt|\blefed(ed|d|ve|jed|jük)\b|fedovel|gyongyoz|\bparold\b|\bparolod\b|resnyire)/)],
    ['hozzaad', 2, function (t) { if (/(serpeny|pirit|\bsut|wok|dinsztel|fonnyaszt|forgat|tesztava|gyur|tepsi|suto)/.test(t)) return -1; return rx(/(hozzaad|\badod hozza\b|hozzateszed|\bbeleteszed\b|\bbeleteszel\b|\bbeleszor|\bvisszateszed\b|\brateszed\b|\bbedobod\b|\bbeletesz\b|belenyom)/)(t); }],
    ['labas', 2, rx(/(\b(meg|ossze|puhara|at|ki|be|ugy|tovabb)?fo(zod|zd|zzuk|zni|zve|jon|jenek|j|zol)\b|lobog|fazek|labas|parol|\bvizben|kevergetve|\batmelegit|\bmelegit)/)],
    ['pihen', 2, rx(/(pihen|huteni|kihul|langyosra|\bkel(jen|ni|esz)|duplajara|ejszakara|egy ejszak|\berlel|allni hagy|\bhutod\b|szobahomersekletu)/)],
    ['tepsi', 2.5, rx(/(tepsibe|tepsire|tepsi aljara|\btepsit\b|sutopapir|kibelel|kiolajoz|jenaiba|tuzallo (tal|edeny)\w*|sutoformaba|\bformaba|piteformaba|muffin)/)],
    ['hus', 3, function (t) { const m = /(vag(od|d|j|juk|jad|ni|sz)\b|szeletel(d|ed|juk|ni|sz)\b|darabol(d|od|juk)\b|felkockaz)/.exec(t); return m && MEAT.test(t) ? m.index : -1; }],
    ['kocka', 3, rx(/(\b(fel)?kockaz(d|od|zuk|z|ni)\b|kockak?ra vag(od|d|juk|sz)|darabokra vag(od|d|juk|sz)|darabol(d|od|juk|sz)\b)/)],
    ['magoz', 3, rx(/(\bkimagoz|\bmagoz(od|d|zuk|va)\b|magjait|magjat|maghaz|\bcsumaz|kicsumaz|magtalanit|kimagvaz|\bmagokat (ki)?(kaparod|kiszeded))/)],
    ['hamoz', 3, rx(/(\b(meg|le)?hamoz(od|d|zuk)\b|pucol(od|d|juk)\b|\bmegtisztit)/)],
    ['reszel', 3, rx(/reszel(?!t)/)],
    ['szaggat', 3, function (t) { if (/(nokedl|galusk|csipetke)/.test(t)) return -1; return rx(/(kiszaggat|szaggat(od|sz|sd|juk)|pogacsaszaggato|kiszur(od|sz|juk)\b|koroket (vagsz|szaggatsz|szursz))/)(t); }],
    ['nyujt', 3, rx(/(nyujt|sodrof)/)],
    ['dagaszt', 1.8, function (t) { if (/daralt|\bhus/.test(t) && !/(teszta|liszt)/.test(t)) return -1; return rx(/(dagaszt|\b(ossze|at|ki|meg)?gyur(od|d|jad|juk|ni|sz)\b|tesztava\b)/)(t); }],
    ['formaz', 3, rx(/(\bformaz|formald|formazz|\bgolyo(k|kat|ka|va)\b|gombocc|gombocokat|labdacs|korongga|korongokka|pogacsakat|pogacsava|hengerre|hengerekke|kezedet megnedvesit|nedves kez)/)],
    ['ken', 3, rx(/(\b(meg|be|ra|at|le|ki)?ken(ed|d|juk|jed|sz)\b|megvajaz|vajazod|kivajaz)/)],
    ['vag', 3, rx(/(vag(od|d|j|juk|jad|ni|sz)\b|aprit(od|sd|suk|s|asz)\b|szeletel(d|ed|juk|ni|sz)\b|felez(d|ed|zuk)\b|negyedel|csikoz|karikaz|tepked|\bfelszel|gyalul)/)],
    ['facsar', 3, rx(/(facsar|ra(csavar|nyom)\w* [^.]{0,20}(citrom|lime)|citromot nyom|citromle\w* (meg|le)?locsol|lime\w* (meg|le)?locsol)/)],
    ['locsol', 3, rx(/(\b(meg|le|ra|be|at)?locsol(od|d|va|juk|sz|ja)\b|csorgat|csurgat|\bcseppent)/)],
    ['fuszer', 3, rx(/(fuszerez|\b(meg|be)?soz(od|d|zuk)\b|borsoz(od|d)|izesit)/)],
    ['tal', 3, rx(/(kever(?!getve)|kavar|\b(ossze|at)?gyur(od|d|jad|juk)\b|\btal(ba|ban)\b)/)],
    ['talal', 4, rx(/(talal|diszit|megszor|meghint|kinald|tanyer|elrendez|halmoz|\bmer(ed|jed|juk)\b|talakba)/)],
    ['elomelegit', 4.5, rx(PREHEAT)]
  ];
  const BY_TYPE = { leves: 'labas', egytal: 'labas', fozelek: 'labas', teszta: 'teszta', rizs: 'labas', tepsi: 'suto', pizza: 'suto', edes: 'tal', kence: 'tal',
    salata: 'vag', wrap: 'vag', burger: 'serpenyo', reggeli: 'serpenyo', hus: 'serpenyo', hal: 'serpenyo' };
  // a rokon rajzok közös csoportja (a „Részletes” mód általános tanácsaihoz és a második művelet kiszűréséhez)
  const GROUP = { forral: 'labas', fedo: 'labas', lassu: 'labas', surit: 'labas', kostol: 'labas', paprika: 'labas', olvaszt: 'labas', gozol: 'labas',
    olaj: 'serpenyo', fordit: 'serpenyo', dinszt: 'serpenyo', wok: 'serpenyo', lepeny: 'serpenyo', bor: 'serpenyo', fuszer: 'serpenyo',
    grill: 'suto', elomelegit: 'suto', tepsi: 'suto', gratin: 'suto', reteg: 'suto', mikro: 'suto',
    hozzaad: 'labas', felont: 'labas', rizs: 'labas', teszta: 'labas', turmix: 'labas', szur: 'labas',
    tor: 'tal', habvero: 'tal', osszeforgat: 'tal', ontet: 'tal', mozsar: 'fuszer', pac: 'fuszer',
    mos: 'szur', tolt: 'tolt', klopfol: 'hus', kocka: 'vag', hus: 'vag', hamoz: 'vag', magoz: 'vag', szaggat: 'nyujt', dagaszt: 'nyujt', formaz: 'nyujt',
    hut: 'pihen', locsol: 'talal', facsar: 'talal' };
  App.cookArtGroup = function (id) { return GROUP[id] || id; };

  const ovenCache = typeof WeakMap === 'function' ? new WeakMap() : null;
  function isOvenRecipe(r) {
    if (!r || !r.steps) return false;
    if (ovenCache && ovenCache.has(r)) return ovenCache.get(r);
    const v = r.steps.some(function (s) { const f = fold(s); return /(\bsuto(ben|be|t)?\b|\d+ ?(°|fok))/.test(f) && !/(\d+ ?(°c?|fok)\w* olaj|olaj\w* [^.]{0,30}\d+ ?(°c?|fok))/.test(f); });
    if (ovenCache) ovenCache.set(r, v);
    return v;
  }
  // minden illeszkedő szabály, a legjobbtól (alacsony szint, korai helyzet) a legrosszabbig
  function matches(text, r) {
    const t = fold(text), lo = String(text || '').toLowerCase();
    const x = { serp: /serpeny|\bwok/.test(t), oven: isOvenRecipe(r) };
    const hotOil = /(\d+ ?(°c?|fok)\w* olaj|olaj\w* [^.]{0,30}\d+ ?(°c?|fok))/.test(t);
    // az előmelegítés mondatrésze csak az előmelegítés rajzát indítja (a „melegíted” ne legyen lábas)
    const tp = t.replace(PREHEAT, function (a) { return ' '.repeat(a.length); });
    const out = [];
    RULES.forEach(function (rule) {
      if (rule[0] === 'suto' && (x.serp || hotOil)) return; // a „serpenyőben 180 fokos olajban” nem sütő
      const i = rule[2](rule[0] === 'elomelegit' ? t : tp, lo, x);
      if (i < 0) return;
      if (out.some(function (o) { return o.id === rule[0]; })) return;
      out.push({ id: rule[0], tier: rule[1], at: i });
    });
    return out.sort(function (a, b) { return a.tier - b.tier || a.at - b.at; });
  }
  App.cookArtFor = function (text, r) {
    const m = matches(text, r);
    if (m.length) return m[0].id;
    const d = r && App.dishType ? App.dishType(r).id : null;
    return BY_TYPE[d] || 'labas';
  };
  // V7.11: kétütemű lépés – a fő művelet mellé egy másik fajta (más csoportú) művelet, ha van
  // (a sütő előmelegítése mindig ide kerül, ha nem az a fő művelet)
  // általános rajzok: második műveletként nem mondanak újat (a „pirítod … és főzöd” nem kap külön jelvényt)
  const NOT_ALSO = { serpenyo: 1, labas: 1, hozzaad: 1, fedo: 1, forral: 1, tal: 1, talal: 1, pihen: 1, lassu: 1, fordit: 1, elomelegit: 1, fuszer: 1 };
  App.cookArtPair = function (text, r) {
    const m = matches(text, r), id = m.length ? m[0].id : App.cookArtFor(text, r);
    const g = GROUP[id] || id;
    let also = null;
    if (id !== 'elomelegit' && id !== 'suto' && m.some(function (o) { return o.id === 'elomelegit'; })) also = 'elomelegit';
    else {
      // csak ami a fő művelet UTÁN jön, és maga is főzés (vagy előkészítés után előkészítés) – különben zaj lenne
      const t0 = m.length ? m[0] : null, ft = fold(text);
      const o = t0 && m.slice(1).find(function (o) {
        if (NOT_ALSO[o.id] || (GROUP[o.id] || o.id) === g || o.at <= t0.at + 8) return false;
        if (o.id === 'suto' && !/(suto|°|fok)/.test(ft)) return false;
        return o.tier <= 2 || (t0.tier >= 3 && o.tier <= 3);
      });
      if (o) also = o.id;
    }
    return { id: id, also: also };
  };

  // V7.11: a lépéshez igazodó részletek: fok, idő, a lábasban készülő étel színe
  const LIQ = [
    [/(paradicsom|passata|ketchup|lecso|shakshuk|chili con|arrabbiat|bolognai|marinara|harissa|pirospaprikas|porkolt|gulyas|paprikas)/, '#D9542F'],
    [/(cekla|borscs)/, '#B23A5A'],
    [/(spenot|zoldborso|borsofozelek|\bborso\b|brokkoli|pesto|soska|zold curry|palak|zoldfuszeres)/, '#7DAF55'],
    [/(kakao|csokolad|\bmole\b)/, '#6B3F2A'],
    [/(fekete ?bab|voros ?bab|vesebab|\bbab(ot|bal|leves|gulyas)?\b|lencse)/, '#8A5A3C'],
    [/(tejszin|\btej(et|jel|ben)?\b|besamel|kokusztej|tejfol|alfredo|sajtmartas|zabkas|rizott|risotto)/, '#F2E6C9'],
    [/(husleves|alaple|eroleves|tyukleves|ramen|\bpho\b|consomme)/, '#E9C46A']
  ];
  function liquid(t) {
    let best = null, at = Infinity;
    LIQ.forEach(function (l) { const m = l[0].exec(t); if (m && m.index < at) { at = m.index; best = l[1]; } });
    return best;
  }
  const POT = { labas: 1, lassu: 1, surit: 1, kostol: 1, fedo: 1, hozzaad: 1, felont: 1, turmix: 1, paprika: 1, olvaszt: 1 };
  function detail(id, text, r) {
    const t = fold(text), c = {};
    const d = DEG.exec(t.replace(/(\d+ ?(°c?|fok)\w* olaj)/g, ''));
    if (d && +d[1] >= 50 && +d[1] <= 300) c.deg = +d[1];
    const pm = /(\d+)(?:[–-]\d+)? ?perc/.exec(t), sm = /(\d+) ?(mp|masodperc)/.exec(t);
    if (pm && +pm[1] < 60) c.time = pm[1] + ':00';
    else if (sm && +sm[1] < 60) c.time = '0:' + (sm[1].length < 2 ? '0' : '') + sm[1];
    if (POT[id]) c.liq = liquid(t) || (r && r.name ? liquid(fold(r.name)) : null);
    else if (id === 'tal') { const l = liquid(t); if (l === '#6B3F2A') c.liq = '#8A5A3E'; }
    return c;
  }
  function svgOf(id, c) {
    const s = SCENES[id];
    return '<svg class="ca ca-' + id + '" viewBox="' + VB + '" role="img" aria-label="' + s.name + '">' + s.svg(c || {}) + '</svg>';
  }
  App.cookArt = function (text, r) {
    const p = App.cookArtPair(text, r), s = SCENES[p.id];
    const c = detail(p.id, text, r);
    let alsoName = null;
    if (p.also) {
      const ac = detail(p.also, text, r);
      alsoName = p.also === 'elomelegit' ? 'Sütő ' + (ac.deg ? ac.deg + '°' : 'be') : SCENES[p.also].name;
    }
    return { id: p.id, name: s.name, svg: svgOf(p.id, c), also: p.also, alsoName: alsoName };
  };
  App.COOK_SCENES = Object.keys(SCENES);
  App.cookArtName = function (id) { return SCENES[id] ? SCENES[id].name : ''; };
  // egy jelenet név szerint (tesztekhez, áttekintő galériához)
  App.cookArtScene = function (id, c) { return SCENES[id] ? svgOf(id, c) : ''; };
})();
