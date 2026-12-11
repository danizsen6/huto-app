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
    egyeb: null
  };
  const DEFS = '<defs><radialGradient id="glossL" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="glossB" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".7" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>';
  App.dishArt = function (r, size) {
    const t = App.dishType ? App.dishType(r).id : 'egyeb';
    const f = ART[t];
    if (!f) return null;
    const h = hashStr(r.id || r.name || 'x');
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 100 100" class="dish-art d-' + t + '">' + DEFS + f(h) + '</svg>';
  };
})();
