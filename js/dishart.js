// Hűtő app – rajzolt ételek ételtípus szerint (V5.6)
// Felülnézeti, egyszerű SVG illusztrációk: leves tálban, tészta fészek, tepsi, pizza, taco, hal, steak…
// Receptenként a színek a recept azonosítójából jönnek, így ugyanaz az étel mindig ugyanúgy néz ki.
// App.dishArt(recept, méret) → <svg> szöveg (viewBox 0 0 100 100)
(function () {
  'use strict';
  function hashStr(t) { let h = 0; for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) >>> 0; return h; }
  function pick(arr, h, sh) { return arr[(h >>> (sh || 0)) % arr.length]; }
  function rnd(h, i) { // determinisztikus 0..1
    let x = (h ^ (i * 2654435761)) >>> 0; x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return (x % 1000) / 1000;
  }
  function c(cx, cy, r, fill, extra) { return '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  const PLATE = c(50, 50, 48, '#fff', ' opacity=".96"') + '<circle cx="50" cy="50" r="39" fill="none" stroke="#e6edf5" stroke-width="1.5"/>';
  const BOWL = c(50, 50, 47, '#fff', ' opacity=".97"') + '<circle cx="50" cy="50" r="38" fill="#eef3f8"/>';
  function scatter(h, n, r0, r1, rad, colors, seedOff, cx, cy) {
    let s = '';
    for (let i = 0; i < n; i++) {
      const a = rnd(h, i + seedOff) * Math.PI * 2, d = Math.sqrt(rnd(h, i + seedOff + 50)) * rad;
      s += c((cx || 50) + Math.cos(a) * d, (cy || 50) + Math.sin(a) * d, r0 + rnd(h, i + seedOff + 90) * (r1 - r0), colors[i % colors.length]);
    }
    return s;
  }
  function leaf(x, y, rx, ry, rot, fill) { return '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '" transform="rotate(' + rot.toFixed(0) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"/>'; }
  const STEAM = '<g class="steam" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".85">' +
    '<path d="M40 30c-3-4 3-6 0-11"/><path d="M50 27c-3-4 3-6 0-11"/><path d="M60 30c-3-4 3-6 0-11"/></g>';

  const ART = {
    leves: function (h) {
      const broth = pick(['#E8A33D', '#C8552A', '#F2D27A', '#D9682B', '#9DB86A', '#E07A5F', '#F1E3C6', '#B5462A'], h);
      return BOWL + c(50, 50, 33, broth) + c(50, 50, 33, 'url(#glossL)') +
        scatter(h, 9, 2.4, 4.2, 22, ['#FFF4E0', '#7DB35A', '#F2B544', '#C8552A'], 3) +
        '<path d="M36 44c6-6 16-7 24-2" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".55"/>' +
        leaf(58, 58, 3.5, 1.8, 30, '#4E8F45') + leaf(62, 55, 3.2, 1.6, -20, '#5E9C55') + STEAM;
    },
    fozelek: function (h) {
      const base = pick(['#9DB86A', '#E3B23C', '#E8A33D', '#C9A15A', '#86B86A', '#F0C35A'], h);
      const top = (h >>> 5) % 2;
      return BOWL + c(50, 50, 32, base) +
        (top ? '<path d="M38 52c4-9 20-9 24 0c2 6-6 10-12 10s-14-4-12-10z" fill="#fff"/>' + c(50, 52, 5, '#F2B544')
          : c(42, 46, 6, '#B5462A') + c(42, 46, 3.5, '#D97A5A') + c(56, 44, 6, '#B5462A') + c(56, 44, 3.5, '#D97A5A') + c(50, 58, 6, '#B5462A') + c(50, 58, 3.5, '#D97A5A')) +
        scatter(h, 6, 1.2, 1.8, 26, ['#fff'], 7) + STEAM;
    },
    egytal: function (h) {
      const stew = pick(['#B5462A', '#C8552A', '#8C3A2A', '#A4532C', '#D9682B'], h);
      let chunks = '';
      for (let i = 0; i < 7; i++) {
        const a = rnd(h, i) * 6.28, d = Math.sqrt(rnd(h, i + 20)) * 22, x = 50 + Math.cos(a) * d, y = 50 + Math.sin(a) * d;
        chunks += '<rect x="' + (x - 4).toFixed(1) + '" y="' + (y - 3.5).toFixed(1) + '" width="8" height="7" rx="2.5" fill="' + pick(['#6E3524', '#F1D7A8', '#E8A33D', '#7A3B26'], h, i * 3) + '" transform="rotate(' + (rnd(h, i + 40) * 90).toFixed(0) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"/>';
      }
      return '<rect x="1" y="44" width="12" height="12" rx="4" fill="#3E4B5E"/><rect x="87" y="44" width="12" height="12" rx="4" fill="#3E4B5E"/>' +
        c(50, 50, 42, '#3E4B5E') + c(50, 50, 36, stew) + chunks + leaf(44, 40, 3.2, 1.6, 20, '#5E9C55') + leaf(60, 62, 3.2, 1.6, -30, '#5E9C55') + STEAM;
    },
    tepsi: function (h) {
      const top = pick(['#E3A64B', '#D98C3A', '#E8B866', '#C9773A'], h);
      let spots = '';
      for (let i = 0; i < 10; i++) spots += '<ellipse cx="' + (20 + rnd(h, i) * 60).toFixed(1) + '" cy="' + (28 + rnd(h, i + 30) * 44).toFixed(1) + '" rx="' + (2 + rnd(h, i + 60) * 3).toFixed(1) + '" ry="2" fill="#9E5A28" opacity=".55"/>';
      return '<rect x="4" y="16" width="92" height="68" rx="12" fill="#cfd8e3"/><rect x="10" y="22" width="80" height="56" rx="7" fill="' + top + '"/>' + spots +
        '<path d="M37 22v56M63 22v56M10 50h80" stroke="#9E5A28" stroke-width="1.4" opacity=".45"/>' +
        '<path d="M14 30c10-4 20-4 30 0" stroke="#fff" stroke-width="2" fill="none" opacity=".35" stroke-linecap="round"/>';
    },
    teszta: function (h) {
      const pasta = pick(['#D9A93E', '#E0B24A', '#CFA040'], h), sauce = pick(['#C8452F', '#E8C9A0', '#4E8F45', '#B5462A', '#F1E3C6'], h, 4);
      let curls = '';
      for (let i = 0; i < 8; i++) {
        const r = 9 + i * 3, a = rnd(h, i) * 360;
        curls += '<path d="M' + (50 - r) + ' 50a' + r + ' ' + (r * 0.92).toFixed(1) + ' 0 1 1 ' + (r * 1.6).toFixed(1) + ' ' + (r * 0.7).toFixed(1) + '" fill="none" stroke="' + pasta + '" stroke-width="2.6" stroke-linecap="round" transform="rotate(' + a.toFixed(0) + ' 50 50)"/>';
      }
      return PLATE + c(50, 50, 31, '#F8E7B0') + curls + curls.replace(/rotate\((\d+)/g, function (m, d) { return 'rotate(' + ((+d + 140) % 360); }) + c(50, 50, 12, sauce) + scatter(h, 4, 1.5, 2.2, 8, ['#fff'], 9) + leaf(56, 44, 4, 2, 35, '#3F8A4A') + leaf(60, 47, 3.5, 1.8, -10, '#4E9A55');
    },
    rizs: function (h) {
      const cur = pick(['#E8A33D', '#D9682B', '#C8552A', '#9DB86A', '#B5462A'], h);
      let grains = '';
      for (let i = 0; i < 16; i++) { const a = rnd(h, i) * 6.28, d = Math.sqrt(rnd(h, i + 7)) * 15; grains += leaf(40 + Math.cos(a) * d, 50 + Math.sin(a) * d, 1.8, 0.9, rnd(h, i + 3) * 180, '#E8E2D4'); }
      return BOWL + c(40, 50, 18, '#FBF8F0') + grains + '<path d="M50 20a30 30 0 0 1 0 60a18 18 0 0 0 8-30a18 18 0 0 0-8-30z" fill="' + cur + '"/>' +
        scatter(h, 5, 2.2, 3.4, 9, ['#F1D7A8', '#7DB35A', '#FFF4E0'], 11, 66, 50) +
        '<path d="M22 10l58 62M28 8l56 60" stroke="#8C6A4A" stroke-width="2.4" stroke-linecap="round"/>';
    },
    hus: function (h) {
      const meat = pick(['#8C4A2F', '#A0522D', '#B5653A', '#C47A45', '#7A3B26'], h);
      return PLATE + '<g transform="translate(-6 -4) scale(1.12)"><path d="M26 40c4-12 26-14 34-6s4 24-10 26c-10 1-12-4-18-6s-9-6-6-14z" fill="' + meat + '"/>' +
        '<path d="M32 38l18 18M38 34l18 18M30 46l12 12" stroke="#5A2A1A" stroke-width="1.6" opacity=".5"/></g>' +
        c(68, 40, 6, '#E8C26A') + c(73, 50, 6, '#EDCB78') + c(66, 51, 5.5, '#E3B85A') +
        leaf(62, 66, 7, 2, 30, '#5E9C55') + leaf(68, 64, 7, 2, 50, '#4E8F45') + leaf(56, 68, 7, 2, 10, '#6BAA5E');
    },
    hal: function (h) {
      const fish = pick(['#F08A6B', '#E9A27E', '#D9D2C6', '#F3A584'], h);
      return PLATE + '<path d="M22 50c8-12 30-14 44 0c-14 14-36 12-44 0z" fill="' + fish + '"/><path d="M64 50l14-9v18z" fill="' + fish + '"/>' +
        '<path d="M34 44c3 4 3 8 0 12M42 42c3 5 3 11 0 16M50 43c3 4 3 10 0 14" stroke="#fff" stroke-width="1.4" fill="none" opacity=".6"/>' +
        c(32, 48, 1.6, '#3E4B5E') + c(70, 70, 8, '#F2D046') + c(70, 70, 6, '#FBE88A') + '<path d="M70 64v12M64 70h12M66 66l8 8M74 66l-8 8" stroke="#F2D046" stroke-width=".8"/>' +
        leaf(36, 68, 4, 2, 20, '#4E8F45') + leaf(42, 70, 4, 2, -20, '#5E9C55');
    },
    salata: function (h) {
      let leaves = '';
      const greens = ['#7DB35A', '#5E9C55', '#9CCB6A', '#4E8F45', '#B5D98A'];
      for (let i = 0; i < 14; i++) { const a = rnd(h, i) * 6.28, d = Math.sqrt(rnd(h, i + 30)) * 26; leaves += leaf(50 + Math.cos(a) * d, 50 + Math.sin(a) * d, 8, 4.5, rnd(h, i + 60) * 180, greens[i % 5]); }
      return BOWL + leaves + scatter(h, 5, 3.6, 4.6, 24, ['#D9483B', '#E8603A'], 13) +
        '<rect x="40" y="42" width="6" height="6" rx="1.5" fill="#FFF8E6"/><rect x="56" y="54" width="6" height="6" rx="1.5" fill="#FFF8E6"/><rect x="48" y="60" width="5" height="5" rx="1.5" fill="#FFF8E6"/>';
    },
    wrap: function (h) {
      const shell = pick(['#E8B54A', '#F0C35A', '#E3A64B'], h);
      function taco(x, y, rot) {
        return '<g transform="rotate(' + rot + ' ' + x + ' ' + y + ')"><path d="M' + (x - 18) + ' ' + y + 'a18 18 0 0 1 36 0z" fill="' + shell + '"/>' +
          '<path d="M' + (x - 16) + ' ' + y + 'c4-4 8 0 12-3s8 0 12-3 6 2 8 6" stroke="#5E9C55" stroke-width="3" fill="none" stroke-linecap="round"/>' +
          c(x - 6, y - 2, 2.2, '#D9483B') + c(x + 6, y - 3, 2.2, '#D9483B') + '<path d="M' + (x - 18) + ' ' + y + 'h36" stroke="#C98F2E" stroke-width="1.5"/></g>';
      }
      return PLATE + '<g transform="translate(50 50) scale(1.22) translate(-50 -52)">' + taco(40, 52, -18) + taco(60, 58, 14) + '</g>';
    },
    burger: function (h) {
      let seeds = '';
      for (let i = 0; i < 9; i++) seeds += leaf(36 + rnd(h, i) * 28, 36 + rnd(h, i + 9) * 28, 1.6, 0.8, rnd(h, i + 18) * 180, '#FFF4E0');
      return PLATE + '<circle cx="50" cy="50" r="29" fill="#7DB35A"/><path d="M21 50a29 29 0 0 0 58 0" fill="#C8452F" opacity=".9"/>' +
        c(50, 48, 25, '#D99A4E') + c(50, 48, 25, 'url(#glossB)') + seeds;
    },
    pizza: function (h) {
      const top = pick(['#B5462A', '#5E9C55', '#3E4B5E', '#E8A33D'], h);
      let blobs = '';
      for (let i = 0; i < 8; i++) { const a = rnd(h, i) * 6.28, d = 8 + rnd(h, i + 8) * 22; blobs += c(50 + Math.cos(a) * d, 50 + Math.sin(a) * d, 4 + rnd(h, i + 16) * 2, '#FFF4D6'); }
      return c(50, 50, 47, '#E1A24F') + c(50, 50, 40, '#C8452F') + blobs + scatter(h, 7, 2.2, 3, 32, [top], 21) +
        leaf(44, 40, 3.5, 2, 30, '#3F8A4A') + leaf(60, 60, 3.5, 2, -30, '#3F8A4A') +
        '<path d="M50 3v94M3 50h94M17 17l66 66M83 17l-66 66" stroke="#B8823A" stroke-width="1" opacity=".55"/>';
    },
    reggeli: function (h) {
      return PLATE + '<rect x="20" y="30" width="26" height="30" rx="8" fill="#D9A45A"/><rect x="23" y="33" width="20" height="24" rx="6" fill="#F1D7A8"/>' +
        '<path d="M50 40c6-10 26-8 28 4c3 12-10 20-22 16c-10-3-12-12-6-20z" fill="#fff" stroke="#eef1f5"/>' + c(63, 48, 6.5, '#F2B544') + c(61, 46, 2, '#FCE6A0') +
        leaf(40, 70, 4, 2, 20, '#4E8F45') + c(52, 70, 3.2, '#D9483B') + c(58, 72, 3.2, '#D9483B');
    },
    kence: function (h) {
      const dip = pick(['#F1E3C6', '#E8C26A', '#C8552A', '#9DB86A', '#E07A5F', '#E9DCC0'], h);
      let sticks = '';
      for (let i = 0; i < 6; i++) { const a = i * 1.05 + 0.3; sticks += '<rect x="' + (50 + Math.cos(a) * 36 - 9).toFixed(1) + '" y="' + (50 + Math.sin(a) * 36 - 2.5).toFixed(1) + '" width="18" height="5" rx="2.5" fill="' + ['#E8A33D', '#7DB35A', '#E3C46C'][i % 3] + '" transform="rotate(' + (a * 57.3).toFixed(0) + ' ' + (50 + Math.cos(a) * 36).toFixed(1) + ' ' + (50 + Math.sin(a) * 36).toFixed(1) + ')"/>'; }
      return PLATE + sticks + c(50, 50, 20, '#fff') + c(50, 50, 16, dip) +
        '<path d="M42 50c2-6 12-8 15-2s-6 9-9 5" fill="none" stroke="#fff" stroke-width="1.8" opacity=".7" stroke-linecap="round"/>' + c(54, 54, 1.6, '#B5462A');
    },
    edes: function (h) {
      const cake = pick(['#F3D9A4', '#8C5A3C', '#F2C1B0', '#F5E6C8'], h), berry = pick(['#C8304A', '#6A3FA0', '#D9483B'], h, 3);
      return PLATE + '<path d="M50 18L24 76q26 8 52 0z" fill="' + cake + '"/><path d="M24 76q26 8 52 0l-2-5q-24 7-48 0z" fill="#B97A45" opacity=".55"/>' +
        '<path d="M41 40q9 3 18 0M35 54q15 4 30 0M30 66q20 5 40 0" stroke="#FFF8EE" stroke-width="2.2" fill="none" opacity=".85" stroke-linecap="round"/>' +
        c(50, 34, 5, berry) + c(47, 32, 1.4, '#fff', ' opacity=".6"') + leaf(55, 29, 3.2, 1.6, 30, '#4E8F45');
        '<path d="M31 70l39-26M30 66l40-26" stroke="#FFF8EE" stroke-width="2" opacity=".8"/>' + c(66, 40, 4, berry) + c(60, 45, 3.2, berry) + leaf(70, 36, 3, 1.6, 20, '#4E8F45');
    },
    // V7.5: felismerhetőbb ételek a név alapján (palacsinta, gombóc, nyárs, rántott hús…)
    palacsinta: function (h) {
      const fill = pick(['#C8304A', '#8C5A3C', '#F2D27A', '#6A3FA0'], h);
      let s = PLATE;
      [[30, 40, -24], [50, 52, -24], [42, 66, -24]].forEach(function (p) {
        s += '<g transform="rotate(' + p[2] + ' ' + p[0] + ' ' + p[1] + ')"><rect x="' + (p[0] - 22) + '" y="' + (p[1] - 7) + '" width="44" height="14" rx="7" fill="#F0C77A"/>' +
          '<rect x="' + (p[0] - 22) + '" y="' + (p[1] - 7) + '" width="44" height="14" rx="7" fill="url(#glossB)"/>' +
          '<ellipse cx="' + (p[0] + 21) + '" cy="' + p[1] + '" rx="3" ry="6" fill="' + fill + '"/>' +
          '<path d="M' + (p[0] - 14) + ' ' + (p[1] - 3) + 'h22" stroke="#D9A24E" stroke-width="1.4" stroke-linecap="round" opacity=".7"/></g>';
      });
      return s + scatter(h, 14, 0.8, 1.3, 30, ['#fff'], 5) + c(72, 30, 4, fill) + leaf(76, 27, 3, 1.5, 30, '#4E8F45');
    },
    gomboc: function (h) {
      const sweet = (h >>> 3) % 2, dough = sweet ? '#F5E6C8' : '#F2E3C4';
      let s = PLATE;
      [[36, 40], [62, 38], [48, 60], [70, 60], [28, 62]].forEach(function (p, i) {
        s += '<path d="M' + (p[0] - 11) + ' ' + (p[1] + 4) + 'q0-14 11-14t11 14q-11 5-22 0z" fill="' + dough + '" stroke="#E0CFA6" stroke-width="1"/>' +
          '<path d="M' + (p[0] - 7) + ' ' + (p[1] - 4) + 'q3 3 7 0q3 3 7 0" fill="none" stroke="#D9C49A" stroke-width="1.3" stroke-linecap="round"/>';
      });
      return s + (sweet ? scatter(h, 12, 1, 1.8, 30, ['#D9A24E', '#B97A45'], 7) : c(78, 26, 8, '#3E2A20') + c(78, 26, 6, '#5A3A2A') + leaf(46, 76, 4, 1.8, 10, '#4E8F45') + leaf(52, 78, 4, 1.8, -20, '#5E9C55'));
    },
    nyars: function (h) {
      const meat = pick(['#A0522D', '#B5653A', '#C47A45', '#8C4A2F'], h);
      let s = PLATE;
      [[30, -28], [50, -28], [70, -28]].forEach(function (p, k) {
        s += '<g transform="rotate(' + p[1] + ' ' + p[0] + ' 50)"><path d="M' + p[0] + ' 12v76" stroke="#B9A07A" stroke-width="2" stroke-linecap="round"/>';
        for (let i = 0; i < 4; i++) {
          const y = 24 + i * 14, col = i % 2 && k !== 1 ? pick(['#D9483B', '#7DB35A', '#F2B544'], h, i + k) : meat;
          s += '<rect x="' + (p[0] - 6) + '" y="' + (y - 5) + '" width="12" height="10" rx="3" fill="' + col + '"/>';
        }
        s += '</g>';
      });
      return s;
    },
    rantott: function (h) {
      return PLATE + '<g transform="rotate(-12 44 46)"><path d="M18 46c0-14 16-20 30-18s24 8 22 20-16 18-30 16-22-6-22-18z" fill="#D99A3E"/>' +
        '<path d="M18 46c0-14 16-20 30-18s24 8 22 20-16 18-30 16-22-6-22-18z" fill="url(#glossB)"/>' + scatter(h, 18, 0.9, 1.6, 20, ['#B8762E', '#E9B65A'], 3, 44, 46) + '</g>' +
        '<path d="M64 62l16-8a10 10 0 0 1-6 18z" fill="#F2D046"/><path d="M66 63l12-6a7 7 0 0 1-5 12z" fill="#FBE88A"/>' +
        leaf(30, 72, 5, 2.4, 20, '#4E8F45') + leaf(38, 75, 5, 2.4, -10, '#5E9C55');
    },
    fasirt: function (h) {
      const sauce = pick(['#C8452F', '#B5462A', '#E8C9A0', '#D9682B'], h);
      let s = BOWL + c(50, 50, 34, sauce);
      [[40, 40], [60, 40], [50, 56], [36, 60], [64, 60]].forEach(function (p) { s += c(p[0], p[1], 8.5, '#7A3B26') + c(p[0] - 2.5, p[1] - 2.5, 3, '#9A5236'); });
      return s + leaf(48, 32, 3.4, 1.7, 20, '#3F8A4A') + leaf(56, 70, 3.4, 1.7, -30, '#3F8A4A') + scatter(h, 5, 1, 1.6, 26, ['#FFF4E0'], 9);
    },
    sushi: function () {
      let s = '<rect x="6" y="24" width="88" height="52" rx="10" fill="#3E4B5E"/>';
      [26, 50, 74].forEach(function (x, i) {
        s += c(x, 44, 10, '#22303F') + c(x, 44, 8, '#FBF8F0') + c(x, 44, 3.6, ['#F08A6B', '#7DB35A', '#F2B544'][i]);
      });
      return s + c(36, 64, 6, '#2E7D4F') + '<path d="M58 62c6-6 16-6 22 0c-6 4-16 4-22 0z" fill="#F2A0A0"/>' +
        '<path d="M10 86l80-12M10 92l80-12" stroke="#B9A07A" stroke-width="2.4" stroke-linecap="round"/>';
    },
    tesztaleves: function (h) {
      const broth = pick(['#E8C26A', '#D9A24E', '#F1E3C6', '#C8552A'], h);
      let n = '';
      for (let i = 0; i < 6; i++) n += '<path d="M' + (28 + i * 2) + ' ' + (44 + i * 4) + 'c8-6 14 6 22 0s14 6 22 0" fill="none" stroke="#F8EBC6" stroke-width="2.2" stroke-linecap="round"/>';
      return BOWL + c(50, 50, 34, broth) + n + c(36, 36, 6, '#fff') + c(36, 36, 3, '#F2B544') +
        '<path d="M60 32c4-2 10-2 12 2" stroke="#8C4A2F" stroke-width="6" stroke-linecap="round"/>' +
        leaf(62, 64, 4, 2, 20, '#4E8F45') + leaf(68, 60, 4, 2, -30, '#5E9C55') + c(44, 66, 2.2, '#D9483B') +
        '<path d="M70 10L40 70M78 12L48 72" stroke="#B9A07A" stroke-width="2.4" stroke-linecap="round"/>' + STEAM;
    },
    szendvics: function (h) {
      const fill = pick(['#C8452F', '#D9A24E', '#7DB35A', '#B5462A'], h);
      function half(x, y, r) {
        return '<g transform="rotate(' + r + ' ' + x + ' ' + y + ')"><path d="M' + (x - 22) + ' ' + (y + 10) + 'L' + x + ' ' + (y - 18) + 'L' + (x + 22) + ' ' + (y + 10) + 'z" fill="#E3B866" stroke="#C98F2E" stroke-width="2" stroke-linejoin="round"/>' +
          '<path d="M' + (x - 18) + ' ' + (y + 7) + 'L' + x + ' ' + (y - 14) + 'L' + (x + 18) + ' ' + (y + 7) + 'z" fill="#F6E7C3"/>' +
          '<path d="M' + (x - 16) + ' ' + (y + 6) + 'h32" stroke="#5E9C55" stroke-width="3" stroke-linecap="round"/><path d="M' + (x - 13) + ' ' + (y + 2) + 'h26" stroke="' + fill + '" stroke-width="3" stroke-linecap="round"/></g>';
      }
      return PLATE + half(38, 46, -14) + half(62, 56, 166) + c(74, 30, 4, '#7DB35A') + c(78, 34, 3, '#5E9C55');
    },
    pite: function (h) {
      const fill = pick(['#E8C26A', '#C8304A', '#F2D27A', '#D9A24E'], h);
      let lat = '';
      for (let i = -2; i <= 2; i++) lat += '<path d="M' + (50 + i * 10) + ' 20v60" stroke="#E3A64B" stroke-width="4"/><path d="M20 ' + (50 + i * 10) + 'h60" stroke="#E3A64B" stroke-width="4"/>';
      return '<circle cx="50" cy="50" r="46" fill="#CFD8E3"/>' + c(50, 50, 40, '#D99A3E') + c(50, 50, 33, fill) +
        '<g clip-path="url(#pieClip)">' + lat + '</g>' + scatter(h, 10, 1, 1.6, 36, ['#B8762E'], 3);
    },
    keksz: function (h) {
      const dough = pick(['#E8C08A', '#D9A45A', '#8C5A3C'], h);
      let s = PLATE;
      [[34, 38], [64, 36], [48, 62], [72, 64], [26, 64]].forEach(function (p, i) {
        s += c(p[0], p[1], 11, dough) + c(p[0], p[1], 11, 'url(#glossB)') + scatter(h, 4, 1.2, 1.8, 7, ['#4A2C1C', '#6B3F28'], i * 9, p[0], p[1]);
      });
      return s;
    },
    kasa: function (h) {
      const base = pick(['#F5EBD6', '#EFE2C4', '#F3E6CF'], h);
      return BOWL + c(50, 50, 33, base) + c(50, 50, 33, 'url(#glossL)') +
        '<path d="M34 48c6-4 12 4 18 0s12 4 18 0" fill="none" stroke="#B97A45" stroke-width="2" opacity=".6" stroke-linecap="round"/>' +
        scatter(h, 14, 0.8, 1.4, 20, ['#8C5A3C', '#A0522D'], 3) + c(60, 38, 4, '#C8304A') + c(66, 42, 3.4, '#6A3FA0') + STEAM;
    },
    golyo: function (h) {
      let s = PLATE;
      [[34, 36], [56, 32], [72, 50], [46, 54], [30, 64], [60, 70]].forEach(function (p, i) {
        s += c(p[0] + 1, p[1] + 2, 9, '#E6EDF5') + c(p[0], p[1], 8.5, '#4A2C1C') + scatter(h, 6, 0.7, 1.2, 6, ['#E8A33D', '#F2D046', '#C8304A', '#fff'], i * 7, p[0], p[1]);
      });
      return s;
    },
    comb: function (h) {
      const skin = pick(['#C8552A', '#D9682B', '#B5462A', '#C47A45'], h);
      function leg(x, y, r) {
        return '<g transform="rotate(' + r + ' ' + x + ' ' + y + ')"><ellipse cx="' + x + '" cy="' + y + '" rx="15" ry="11" fill="' + skin + '"/>' +
          '<ellipse cx="' + (x - 3) + '" cy="' + (y - 3) + '" rx="8" ry="4" fill="#fff" opacity=".2"/><rect x="' + (x + 12) + '" y="' + (y - 2.5) + '" width="14" height="5" rx="2.5" fill="#F5EBD6"/>' +
          c(x + 27, y - 2, 3, '#F5EBD6') + c(x + 27, y + 2, 3, '#F5EBD6') + '</g>';
      }
      return PLATE + leg(36, 40, 20) + leg(44, 62, -14) + leaf(68, 38, 6, 2.4, 40, '#4E8F45') + leaf(72, 44, 6, 2.4, 10, '#5E9C55') + c(26, 66, 5, '#F2D046');
    },
    egyeb: null
  };
  const DEFS = '<defs><radialGradient id="glossL" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
    '<clipPath id="pieClip"><circle cx="50" cy="50" r="33"/></clipPath><radialGradient id="glossB" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".7" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>';
  // Név alapján felismert ételek: ezek erősebbek, mint az ételtípus.
  const BY_NAME = [
    [/palacsint|crepe|crêpe|pancake/, 'palacsinta'],
    [/fasirt|husgomb|albondigas|albóndigas|keftedesz|keftédesz|köfte|kefta|vagdalt/, 'fasirt'],
    [/gomboc|jiaozi|gyoza|pierogi|derelye|strukli|štrukli/, 'gomboc'],
    [/sushi|maki/, 'sushi'],
    [/\bpho\b|phở|soto ayam|ramen|udon/, 'tesztaleves'],
    [/nyars|sate\b|saté|souvlaki|şiş|shish|suya|csevapi|kebab|kafta|bò lúc/, 'nyars'],
    [/rantott\b|schabowy|milanesa|tonkatsu|parmegiana|fried chicken|karagyorgye|krokett|croqueta/, 'rantott'],
    [/szendvics|bánh mì|banh mi|choripán|bruschetta|piritos|pirítós|bifana|chivito|croque|pan con tomate/, 'szendvics'],
    [/pite\b|quiche|pastel de nata/, 'pite'],
    [/keksz|alfajores|cookie/, 'keksz'],
    [/griz\b|grízt|tejbegríz|zabkasa|zabkása|tejberizs/, 'kasa'],
    [/brigadeiro|csokigoly/, 'golyo'],
    [/csirkecomb|combok|csirkeszárny|grillcsirke|piri-piri|a la brasa|bőrén sült/, 'comb']
  ];
  function nameArt(r) {
    const n = String(r.name || '').toLowerCase(), f = n.normalize('NFD').replace(/[̀-ͯ]/g, '');
    for (let i = 0; i < BY_NAME.length; i++) if (BY_NAME[i][0].test(n) || BY_NAME[i][0].test(f)) { if (BY_NAME[i][1] === 'szendvics' && /leves/.test(f)) continue; return BY_NAME[i][1]; }
    return null;
  }
  App.dishArtKind = function (r) { return nameArt(r) || (App.dishType ? App.dishType(r).id : 'egyeb'); };
  App.dishArt = function (r, size) {
    const t = App.dishArtKind(r);
    const f = ART[t];
    if (!f) return null;
    const h = hashStr(r.id || r.name || 'x');
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 100 100" class="dish-art d-' + t + '">' + DEFS + f(h) + '</svg>';
  };
})();
