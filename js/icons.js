// Hűtő app – vonalikonok (V5.5)
// Egységes, vékony vonalas SVG ikonok az emojik helyett. App.ico(név, méret) → <svg> szöveg.
// A adatfájlok ikonmezőit (kategóriák, szűrők, alkalmak, célok) betöltéskor ikonra cseréljük,
// így a meglévő renderelő kód változatlanul működik.
// Ételtípusok: App.dishType(recept) → { id, name, icon } (leves, egytál, tepsis, tészta…).
(function () {
  'use strict';
  const P = {
    // általános
    sparkle: '<path d="M12 3.5l1.7 4.6 4.6 1.7-4.6 1.7L12 16.1l-1.7-4.6L5.7 9.8l4.6-1.7z"/><path d="M18.5 15.5l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6z"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    timer: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.6 1.8M9.5 2.8h5M12 2.8V6"/>',
    leaf: '<path d="M5 19c0-8.5 5.5-14 15-14 0 9.5-5.5 15-15 14z"/><path d="M5 19l7.5-7.5"/>',
    dumbbell: '<path d="M6.5 7v10M17.5 7v10M3.5 9.5v5M20.5 9.5v5M6.5 12h11"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>',
    cart: '<path d="M3 4h2.2l2.2 10.5h10.2L20 7.5H6.3"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/>',
    coins: '<ellipse cx="9" cy="7" rx="5.5" ry="2.5"/><path d="M3.5 7v4c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5V7"/><path d="M9.5 16.3c.8.1 1.6.2 2.5.2"/><ellipse cx="15" cy="14" rx="5.5" ry="2.5"/><path d="M9.5 14v4c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5v-4"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 3.5V8h4.5M4 13a8 8 0 0 0 14.5 4.5L20 16M20 20.5V16h-4.5"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    chart: '<path d="M4 20h16M7 16.5V11M12 16.5V6.5M17 16.5v-8"/>',
    recycle: '<path d="M9 5.5l-3.5 6h4M15 5.5l3.5 6"/><path d="M7.5 18.5H5.2a1.5 1.5 0 0 1-1.3-2.2l1.6-2.8M16.5 18.5h2.3a1.5 1.5 0 0 0 1.3-2.2l-1.6-2.8M9 5.5l1.7-2.2a1.5 1.5 0 0 1 2.6 0L15 5.5M9.5 18.5h6l-2-2.5M15.5 18.5l-2 2.5"/>',
    alert: '<path d="M12 4l9 15.5H3z"/><path d="M12 10v4.5M12 17.3v.2"/>',
    bulb: '<path d="M9 17.5h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V17.5h5.2v-1.7c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
    users: '<circle cx="9" cy="8" r="3.3"/><path d="M2.8 19.5c.5-3.4 3-5.3 6.2-5.3s5.7 1.9 6.2 5.3"/><path d="M15.5 4.9a3.2 3.2 0 0 1 0 6.2M17.5 14.5c2 .6 3.4 2.2 3.7 5"/>',
    chef: '<path d="M7 13.5A4 4 0 1 1 8.6 6a4 4 0 0 1 6.8 0A4 4 0 1 1 17 13.5V19H7z"/><path d="M7 16h10"/>',
    smile: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14c1.8 2 5.2 2 7 0M9 9.5v.5M15 9.5v.5"/>',
    trash: '<path d="M4.5 6.5h15M9.5 6.5V4h5v2.5M6.5 6.5l1 13.5h9l1-13.5M10 10.5v6M14 10.5v6"/>',
    flame: '<path d="M12 21a6.5 6.5 0 0 0 6.5-6.5c0-4.5-4-6.5-5-11.5-2 2.5-2.5 4.5-2.5 6.5-1-.5-2-2-2-3.5-2 2-3.5 4.5-3.5 8.5A6.5 6.5 0 0 0 12 21z"/>',
    receipt: '<path d="M6 3h12v18l-2.2-1.5L13.5 21 12 19.5 10.5 21l-2.3-1.5L6 21z"/><path d="M9 8h6M9 11.5h6M9 15h4"/>',
    camera: '<path d="M4 8h3l1.8-2.5h6.4L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 3.5 5.4 3.5 8.5s-1 5.9-3.5 8.5M12 3.5C9.5 6.1 8.5 8.9 8.5 12s1 5.9 3.5 8.5"/>',
    search: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>',
    chat: '<path d="M4 5.5h16v11H10l-4.5 3.5v-3.5H4z"/>',
    book: '<path d="M4 5c3-1.5 5.5-1.5 8 .5v14c-2.5-2-5-2-8-.5zM20 5c-3-1.5-5.5-1.5-8 .5v14c2.5-2 5-2 8-.5z"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/>',
    star: '<path d="M12 3.8l2.5 5.2 5.6.7-4.1 3.9 1 5.6L12 16.5l-5 2.7 1-5.6-4.1-3.9 5.6-.7z"/>',
    starFill: '<path fill="currentColor" d="M12 3.8l2.5 5.2 5.6.7-4.1 3.9 1 5.6L12 16.5l-5 2.7 1-5.6-4.1-3.9 5.6-.7z"/>',
    up: '<path d="M7.5 10.5v9H4.5v-9zM7.5 10.5L11 3.8c1.5 0 2.5 1 2.2 2.6l-.7 3.6h5.6c1.2 0 2 1.1 1.7 2.2l-1.6 5.6a2.2 2.2 0 0 1-2.1 1.7H7.5"/>',
    down: '<path d="M7.5 13.5v-9H4.5v9zM7.5 13.5l3.5 6.7c1.5 0 2.5-1 2.2-2.6l-.7-3.6h5.6c1.2 0 2-1.1 1.7-2.2l-1.6-5.6a2.2 2.2 0 0 0-2.1-1.7H7.5"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    cutlery: '<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10M17 21V3c-2.2 1-3.5 3.5-3.5 7v3H17"/>',
    question: '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.7M12 16.8v.2"/>',
    pencil: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    home: '<path d="M4 11l8-6.5 8 6.5M6 9.5V20h12V9.5M10 20v-5h4v5"/>',
    glasses: '<path d="M6 4h5l-.5 6a2 2 0 0 1-4 0zM13 4h5l-.5 6a2 2 0 0 1-4 0zM8.5 12v7M15.5 12v7M6.5 19.5h4M13.5 19.5h4"/>',
    wine: '<path d="M8 3h8l-.3 4.5a3.7 3.7 0 0 1-7.4 0zM12 11.2V20M8.5 20.5h7"/>',
    candle: '<path d="M9 10h6v10.5H9zM12 10V7.5"/><path d="M12 3c1.3 1.5 1.5 2.7.1 3.9C10.7 5.7 10.8 4.5 12 3z"/>',
    scale: '<path d="M12 4v16M7 20h10M5 7h14M5 7l-2.5 6a2.5 2.5 0 0 0 5 0zM19 7l-2.5 6a2.5 2.5 0 0 0 5 0z"/>',
    salt: '<path d="M8 9h8l1 11.5H7zM9 9V6.5a3 3 0 0 1 6 0V9"/><path d="M11 4v.1M13 4.5v.1M12 6v.1"/>',
    chili: '<path d="M14 7c4 0 6 2.5 5.5 5.5C18.5 18 11 20.5 4.5 20c4-1.5 7.5-4.5 7.5-9 0-2 .8-4 2-4z"/><path d="M14 7c0-2 1-3 2.5-3.5"/>',
    herb: '<path d="M12 21V9M12 13c-4 0-6-2.5-6.5-6 4 0 6 2 6.5 6zM12 11c0-4 2.5-6.5 6.5-7-.3 4.3-2.5 6.7-6.5 7z"/>',
    seed: '<ellipse cx="12" cy="12" rx="5" ry="8" transform="rotate(30 12 12)"/><path d="M8.5 17.5c1.5-3.5 4-7.5 7-11"/>',
    cookie: '<circle cx="12" cy="12" r="8.5"/><path d="M9 9h.1M14.5 8.5h.1M15 14h.1M9.5 14.5h.1M12 11.5h.1"/>',
    chopsticks: '<path d="M5 21L17 3M9 21L20 5"/><path d="M4 13.5h16a8 7 0 0 1-16 0z"/>',
    compass: '<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    pin: '<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    share: '<path d="M12 15V3.5M8 7.5l4-4 4 4M5.5 12v8h13v-8"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    arrowR: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    box: '<path d="M3.5 7.5L12 3.5l8.5 4v9L12 20.5l-8.5-4z"/><path d="M3.5 7.5L12 11.5l8.5-4M12 11.5v9"/>',
    party: '<path d="M4 20l4.5-12 7.5 7.5z"/><path d="M13 4.5c.5 1.5 0 3-1.5 3.5M19.5 11c-1.5-.5-3 0-3.5 1.5M16 3.5v.1M20.5 7.5v.1M18 6l.1.1"/>',
    // ételek, alapanyagok
    milk: '<path d="M8.5 3h7M9 3v3l-2 3v11.5h10V9l-2-3V3"/><path d="M7 12.5h10"/>',
    cheese: '<path d="M3.5 17V10L15 5.5l5.5 4.5v7z"/><path d="M3.5 10h17M8 13.5h.1M14 14h.1M11 15.5h.1"/>',
    drumstick: '<path d="M14.5 3.5a6 6 0 0 1 6 6c0 3.5-3.5 6-7 6l-3 3a1.8 1.8 0 1 1-2.4 2.4 1.8 1.8 0 1 1-2.4-2.4l3-3c0-3.5 2.5-12 5.8-12z"/>',
    carrot: '<path d="M14 10L4 20c-.3-4 1-8.5 3.5-11a4.6 4.6 0 0 1 6.5 1z"/><path d="M14 10c1-2 3.5-2.5 6-2M14 10c0-2.5-.5-4.5-2.5-6M14 10c2 0 4 1 5 3"/>',
    apple: '<path d="M12 7c-2-1.5-7-1.5-7 4.5 0 4 2.5 9 5 9 1 0 1.3-.5 2-.5s1 .5 2 .5c2.5 0 5-5 5-9C19 5.5 14 5.5 12 7z"/><path d="M12 7c0-2 1-3.5 3-4"/>',
    bread: '<path d="M4 11a3.5 3.5 0 0 1 1-6.5h14A3.5 3.5 0 0 1 20 11v8.5H4z"/>',
    can: '<ellipse cx="12" cy="5.5" rx="6" ry="2"/><path d="M6 5.5v13c0 1.1 2.7 2 6 2s6-.9 6-2v-13M6 9.5c0 1.1 2.7 2 6 2s6-.9 6-2"/>',
    bacon: '<path d="M4 7c2.5-2 5-2 8 0s5.5 2 8 0M4 12c2.5-2 5-2 8 0s5.5 2 8 0M4 17c2.5-2 5-2 8 0s5.5 2 8 0"/>',
    fish: '<path d="M2.5 12c3.5-5.5 10.5-6 15 0-4.5 6-11.5 5.5-15 0z"/><path d="M17.5 12l3.5-3.5v7zM7 11v.1"/>',
    honey: '<path d="M8 7h8M7 7.5c0 0-1.5 1-1.5 3V18a2.5 2.5 0 0 0 2.5 2.5h8a2.5 2.5 0 0 0 2.5-2.5v-7.5c0-2-1.5-3-1.5-3"/><path d="M9 3.5h6V7H9zM9 13h6"/>',
    egg: '<path d="M12 3.5c3.5 0 6.5 5.5 6.5 10a6.5 6.5 0 0 1-13 0c0-4.5 3-10 6.5-10z"/>',
    // ételtípusok
    soup: '<path d="M3 11.5h18a9 8 0 0 1-18 0z"/><path d="M8 20h8M9 8c-.8-1 .8-2 0-3.5M12.5 8c-.8-1 .8-2 0-3.5M16 8c-.8-1 .8-2 0-3.5"/>',
    pot: '<path d="M5 10h14v6.5a3.5 3.5 0 0 1-3.5 3.5h-7A3.5 3.5 0 0 1 5 16.5z"/><path d="M3 10h18M2.5 12.5H5M19 12.5h2.5M9.5 7.5h5M12 5.5v2"/>',
    tray: '<path d="M2.5 10.5h19M4.5 10.5l1.2 6.5h12.6l1.2-6.5"/><path d="M7.5 13.8h9M8 7.5c1-1 2-1 3 0s2 1 3 0 2-1 3 0"/>',
    pasta: '<path d="M3 11.5h18a9 8 0 0 1-18 0z"/><path d="M6.5 11.5c1-3 2.2-4.2 3.5-4.2 1.6 0 1.6 2.4 3.2 2.4 1.2 0 1.5-1.4 2.3-3M8 20h8M18 3l-3 6"/>',
    salad: '<path d="M3 11.5h18a9 8 0 0 1-18 0z"/><path d="M8 20h8M7.5 11.5c-.5-3 1-5.5 4-6M12 11.5c.3-3 2.5-5 5.5-5 0 2.3-1 4-3 5"/>',
    taco: '<path d="M2.5 17.5a9.5 9.5 0 0 1 19 0z"/><path d="M5.5 13.5c1-.6 1.6.4 2.6-.2s1.5-.8 2.5-.2 1.6.4 2.6-.2 1.5-.8 2.5-.2 1.6.4 2.6-.2"/>',
    burger: '<path d="M4 10.5a8 6 0 0 1 16 0z"/><path d="M3.5 13.5h17M4.5 16.5h15a1.5 1.5 0 0 1 0 3h-15a1.5 1.5 0 0 1 0-3z"/>',
    pizza: '<path d="M12 21L3.5 6.5c5.3-3 11.7-3 17 0z"/><path d="M5.3 9.5c4.4-2 9-2 13.4 0M10 11h.1M14 12.5h.1M12 16h.1"/>',
    steak: '<path d="M5 8.5C7 4 15 3 19 6.5s1.5 12.5-6 12.5c-4 0-5-2.5-7-3.5S3.5 12 5 8.5z"/><circle cx="10.5" cy="10.5" r="2"/>',
    bowl: '<path d="M3 11.5h18a9 8 0 0 1-18 0z"/><path d="M8 20h8M13.5 3l-3.5 8.5M19 4l-5.5 7.5"/>',
    pan: '<circle cx="10" cy="13" r="6.5"/><path d="M16.5 13H22"/><circle cx="10" cy="13" r="2.2"/>',
    cake: '<path d="M4 12h16v8.5H4z"/><path d="M4 15.5c2 1.2 4 1.2 5.5 0s3.5-1.2 5 0 3.5 1.2 5.5 0M12 8.5V12M12 4.8c.8.9.8 1.8 0 2.4-.8-.6-.8-1.5 0-2.4z"/>',
    jar: '<path d="M7.5 3.5h9M8.5 3.5V6L7 7.5v11A2.5 2.5 0 0 0 9.5 21h5a2.5 2.5 0 0 0 2.5-2.5v-11L15.5 6V3.5"/><path d="M7 11.5h10"/>',
    ladle: '<path d="M3 11.5h18a9 8 0 0 1-18 0z"/><path d="M8 20h8M14 11.5L17.5 3"/>',
    plate: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/>',
    sandwich: '<path d="M3.5 12L12 5l8.5 7z"/><path d="M3.5 14.5h17M3.5 17h17v2.5h-17z"/>',
    // V7 főzés mód
    play: '<path d="M8 5.5v13l10.5-6.5z"/>',
    pause: '<path d="M8.5 5.5v13M15.5 5.5v13"/>',
    chevDown: '<path d="M6 9.5l6 6 6-6"/>',
    chevLeft: '<path d="M14.5 6l-6 6 6 6"/>',
    arrowL: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    textSize: '<path d="M3.5 19L8 6.5 12.5 19M5 15h6M14 19l3.5-9 3.5 9M15.2 16h4.6"/>',
    speaker: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
    mic: '<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>',
    pot2: '<path d="M5 10h14v6.5a3.5 3.5 0 0 1-3.5 3.5h-7A3.5 3.5 0 0 1 5 16.5zM3 10h18M9 6.5c0-1 .5-1.5 1-2M13 6.5c0-1 .5-1.5 1-2"/>'
  };
  App.ICONS = P;
  App.ico = function (name, size, cls) {
    const d = P[name] || P.plate, s = size || 18;
    return '<svg class="ico' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
  };

  // emoji → vonalikon; a régi adatmezőket egyszer, betöltéskor cseréljük
  const EMO = {
    '✨': 'sparkle', '⏱': 'timer', '⏱️': 'timer', '🥗': 'salad', '💪': 'dumbbell', '🥘': 'pot', '🌱': 'leaf', '🍲': 'soup',
    '🏡': 'home', '🍻': 'glasses', '🥂': 'wine', '🕯️': 'candle', '🕯': 'candle', '⚖️': 'scale', '💰': 'coins',
    '🧂': 'salt', '🌶️': 'chili', '🌿': 'herb', '🌰': 'seed', '🍪': 'cookie', '🌏': 'globe', '🌍': 'globe', '🥢': 'chopsticks', '🧭': 'compass',
    '❤️': 'heart', '🥕': 'carrot', '🍗': 'drumstick', '🦐': 'fish', '🐟': 'fish', '🍝': 'pasta', '🥣': 'jar', '🔥': 'flame', '🫙': 'jar',
    '🥛': 'milk', '🍎': 'apple', '🍞': 'bread', '🥫': 'can', '📦': 'box', '🧀': 'cheese', '🥓': 'bacon', '🍯': 'honey', '🍳': 'pan',
    '🥚': 'egg', '🏠': 'home', '🍰': 'cake', '🍕': 'pizza', '🌮': 'taco', '🍔': 'burger'
  };
  App.icoFromEmoji = function (e, size) { const n = EMO[e] || EMO[(e || '').replace(/️/g, '')]; return n ? App.ico(n, size) : (e || ''); };
  function conv(list) {
    (list || []).forEach(function (c) {
      if (!c || typeof c.icon !== 'string' || c.icon.indexOf('<svg') === 0) return;
      const n = EMO[c.icon] || EMO[c.icon.replace(/️/g, '')];
      if (n) { c.emoji = c.icon; c.iconName = n; c.icon = App.ico(n); }
    });
  }
  App.convertIcons = function () {
    conv(App.CATEGORIES); conv(App.PRODUCT_GROUPS); conv(App.SPICE_GROUPS); conv(App.SPICE_CUISINES); conv(App.ANYA_CATS);
    conv(App.CUISINES); conv(App.TODAY_FILTERS); conv(App.OCCASIONS); conv(App.PLAN_GOALS);
    if (App.CONTINENT_ICON) Object.keys(App.CONTINENT_ICON).forEach(function (k) { App.CONTINENT_ICON[k] = ''; });
  };

  // ---------- Ételtípusok ----------
  App.DISH_TYPES = [
    { id: 'leves', name: 'Leves', icon: 'soup' },
    { id: 'egytal', name: 'Egytál, ragu', icon: 'pot' },
    { id: 'fozelek', name: 'Főzelék, lecsó', icon: 'ladle' },
    { id: 'tepsi', name: 'Tepsis, rakott', icon: 'tray' },
    { id: 'teszta', name: 'Tészta', icon: 'pasta' },
    { id: 'rizs', name: 'Rizs, wok, curry', icon: 'bowl' },
    { id: 'hus', name: 'Hús', icon: 'steak' },
    { id: 'hal', name: 'Hal, tenger', icon: 'fish' },
    { id: 'salata', name: 'Saláta', icon: 'salad' },
    { id: 'wrap', name: 'Taco, wrap, kézből', icon: 'taco' },
    { id: 'burger', name: 'Burger, szendvics', icon: 'burger' },
    { id: 'pizza', name: 'Pizza, lepény', icon: 'pizza' },
    { id: 'reggeli', name: 'Tojás, reggeli', icon: 'pan' },
    { id: 'kence', name: 'Krém, mártogatós', icon: 'jar' },
    { id: 'edes', name: 'Édes', icon: 'cake' },
    { id: 'egyeb', name: 'Egyéb', icon: 'plate' }
  ];
  const T = {};
  App.DISH_TYPES.forEach(function (t) { T[t.id] = t; });
  const RX = [
    ['edes', /süti|sütemény|\btorta\b|muffin|piskóta|kalács|tiramisu|brownie|fánk|gofri|puding|crumble|kuglóf|rétes|mákos guba|túrógombóc|pastel de nata|baklava|mochi|churros|\bflan\b|mousse|panna cotta|tejberizs|tejbegríz|madártej|somlói|bejgli|zserbó|linzer|aranygaluska|császármorzsa|sajttorta|cheesecake|brigadeiro|pavlova|crema catalana|zabpalacsinta|pancake|^palacsinta|crêpe/],
    ['kence', /hummus|tzatziki|guacamole|pesto|kence|pástétom|körözött|mártogat|\bdip\b|baba ganoush|muhammara|salsa\b|ajvár|zakuszka|padlizsánkrém|tapenád|chutney/],
    ['pizza', /pizza|lángos|focaccia|flammkuchen|pide|khachapuri|lahmacun|calzone|börek|burek|pogácsa|lepény/],
    ['wrap', /taco|burrito|wrap|tortilla|fajita|quesadilla|gyros|kebab|kebap|enchilada|shawarma|falafel|arepa|bánh mì|banh mi|tavaszi tekercs|nem rán|gimbap|kimbap|empanada|pierogi|gyoza|dumpling|derelye|pelmeni|samosa|bao\b/],
    ['burger', /burger|szendvics|toast|bagel|hot ?dog|bruschetta|pirítós|melegszendvics|croque|panini|sliders/],
    ['salata', /saláta|tabbouleh|fattoush|poke|caprese|coleslaw|ceviche|som tam|gado/],
    ['tepsi', /rakott|tepsi|lasagn|gratin|moussaka|muszaka|csőben|quiche|felfújt|sütőben|tócsni|töltött (paprika|cukkini|padlizsán|káposzta)|lecsós.*sült|cottage pie|shepherd|pastitsio|enchiladas|clafoutis|frittata/],
    ['leves', /leves|gulyás rendesen|gazpacho|minestrone|tom kha|tom yum|chłodnik|\bpho\b|ramen|borscs|borsch|harira|laksa|zupa|soljanka|chowder|bouillabaisse|caldo|chorba|čorba|miso/],
    ['teszta', /tészta|spagetti|penne|makaróni|nudli|galuska|nokedli|gnocchi|pad thai|udon|soba|lo mein|carbonara|bolognai|pasta|tagliatelle|fusilli|ravioli|tortellini|metélt|haluska|cannelloni|orzo|linguine|krumplis tészta|túrós csusza|káposztás tészta|grenadírmars|japchae|chow mein|mie goreng|lazanj|pastitsio/],
    ['rizs', /rizs|rizottó|risotto|paella|pilaf|piláf|biryani|curry|wok|nasi|bibimbap|jambalaya|congee|jollof|feijoada|dal\b|dhal|tikka|masala|korma|vindaloo|rendang|teriyaki|bulgogi|bowl|kitchari|mujaddara|plov|adobo|gyudon|donburi|katsu/],
    ['fozelek', /főzelék|lecsó|ratatouille|caponata|ghivetch|chili sin carne|tökfőzelék|ratatuj/],
    ['reggeli', /omlett|rántotta|tojás|shakshuka|frittata|menemen|tükörtojás|zabkása|granola|müzli|pancake|bundás|huevos|tamagoyaki|zabpehely/],
    ['egytal', /pörkölt|paprikás|ragu|ragout|gulyás|chili|stew|tokány|cassoulet|csili|bográcsos|babgulyás|sólet|egytál|ragù|tagine|tazsin|stroganoff|bourguignon|tikka|goulash|székelykáposzta|lecsós|hotpot|feijoada|moqueca|chakhokhbili|sarma|szárma|töltött káposzta|bigos/],
    ['hal', /\bhal\b|halas|halászlé|lazac|tonhal|garnéla|\brák|tőkehal|harcsa|ponty|pisztráng|kagyló|polip|tintahal|sushi|szardínia|makréla|keszeg|süllő|bacalhau|tőkehal/],
    ['hus', /csirke|sertés|marha|pulyka|kacsa|bárány|szelet|steak|hús|comb|karaj|tarja|kolbász|fasírt|rántott|virsli|borda|mell|cordon|bécsi|tokány|sült oldalas|oldalas|libamáj|máj|csülök|nyárs|köfte|cevapcici|csevap|ćevapi|pljeskavica|schnitzel|bacon|sonka/]
  ];
  // a levest és az egytálat a meglévő szabályokkal kezdjük (Ma szűrők), hogy az ikon és a szűrő ugyanazt mondja
  const ACAT = { leves: 'leves', fozelek: 'fozelek', egytal: 'egytal', hus: 'hus', hal: 'hal', teszta: null, salata: 'salata', kence: 'kence', grill: 'hus', hazi: null };
  const cache = {};
  App.dishType = function (r) {
    if (!r) return T.egyeb;
    if (cache[r.id]) return cache[r.id];
    const n = (r.name || '').toLowerCase();
    let id = null;
    const meals = r.meal || [];
    if (meals.length && meals.every(function (m) { return m === 'desszert' || m === 'reggeli'; }) && meals.indexOf('desszert') !== -1) id = 'edes';
    if (!id && App.isSoup && App.isSoup(r)) id = 'leves';
    for (let i = 0; !id && i < RX.length; i++) if (RX[i][1].test(n)) id = RX[i][0];
    // V7.1: a mártás csak akkor „krém”, ha más ételtípus nem illik rá (pesto tésztával → tészta, keftédesz tzatzikivel → hús)
    if (id === 'kence') for (let i = 0; i < RX.length; i++) if (RX[i][0] !== 'kence' && RX[i][0] !== 'edes' && RX[i][1].test(n)) { id = RX[i][0]; break; }
    if (id === 'kence' && /tészt/.test(n)) id = 'teszta';
    if (!id && r.acat && ACAT[r.acat]) id = ACAT[r.acat];
    if (!id && App.isOnePot && App.isOnePot(r)) id = 'egytal';
    if (!id) {
      // alapanyag alapján: hal → hús → tojás
      const keys = (r.ing || []).map(function (i) { return i.k; }).join(' ');
      if (/lazac|tonhal|hal\b|halfile|garnela|rak\b|tokehal|szardinia|makrela/.test(keys)) id = 'hal';
      else if (/csirke|sertes|marha|pulyka|daralt|kolbasz|szalonna|sonka|kacsa|barany|virsli/.test(keys)) id = 'hus';
      else if (/tojas/.test(keys) && meals.indexOf('reggeli') !== -1) id = 'reggeli';
    }
    return (cache[r.id] = T[id || 'egyeb']);
  };
  // kis ételtípus-jel a rajzolt tányér sarkába
  App.dishBadge = function (r, size) {
    const t = App.dishType(r);
    return '<span class="dish-badge" title="' + t.name + '">' + App.ico(t.icon, size || 14) + '</span>';
  };
  App.convertIcons();
})();
