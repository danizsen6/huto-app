// Felület: Ma / Mit egyek ma? (V2), Hűtő (V0), Blokk (V0), Receptek (V1–V2), Beállítások
(function () {
  const S = App.store;
  const view = document.getElementById('view');
  const titleEl = document.getElementById('title');
  const modal = document.getElementById('modal');
  const modalBody = document.getElementById('modal-body');

  const ui = {
    tab: 'ma',
    recipeMeal: 'mind',
    recipeDish: 'mind',
    recipeMaxMissing: 1,
    recipeMaxTime: 0,
    recipeView: 'osszes', // osszes | ajanlott | korabbi | kivansag
    recipeCuisine: 'mind', // mind | anya | radnoti (V6: a konyhákat a térkép váltotta fel)
    rCont: null, // V6 térképszűrő: kiválasztott kontinens (EU, AS, AF, NA, SA)
    recipeSort: 'vegyes', // Összes lista sorrendje: vegyes | hiany | gyors | abc
    rCtry: null, // és ország (pl. IT)
    anyaCat: 'mind', // Anya receptjei konyhán belüli alkategória
    recipeSearch: '',
    todayQuick: false,
    forOthers: false,
    guests: 4,
    servings: {}, // receptenként választott adagszám (V3.4)
    todaySeed: 0,
    receipt: null, // { store, text, lines }
    listView: 'terv', // V4: Lista fül: terv | lista
    planSeed: 0,
    planEdit: false
  };
  // V7.3: 1–5 csillagos értékelés
  const STAR_TEXT = ['', 'Nem ízlett', 'Elmegy', 'Jó volt', 'Nagyon finom', 'Kedvenc lett'];
  function starsHtml(n, size) {
    n = Math.round(n || 0); size = size || 14;
    return '<span class="stars" role="img" aria-label="' + n + ' csillag az 5-ből">' + [1, 2, 3, 4, 5].map(function (k) { return '<i class="' + (k <= n ? 'on' : '') + '">' + App.ico(k <= n ? 'starFill' : 'star', size) + '</i>'; }).join('') + '</span>';
  }
  function profileOpts() { return { profile: S.get().profile, forOthers: ui.forOthers }; }
  try { const t = localStorage.getItem('hutoapp.tab'); if (t) ui.tab = t; } catch (e) {}
  try { const lv = localStorage.getItem('hutoapp.lview'); if (lv) ui.listView = lv; } catch (e) {}

  function esc(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function ingName(k) { const i = App.ingredientByKey(k); return i ? i.name : k; }
  // V7.8: tej / laktóz a profilban → a receptekben a laktózmentes megfelelő neve látszik (a lista és a főzés mód is ezt használja)
  function recipeIngName(k) {
    const alt = (S.get().profile.allergies || []).indexOf('laktoz') !== -1 && App.lactoseAlt ? App.lactoseAlt(k) : null;
    return alt ? alt.charAt(0).toUpperCase() + alt.slice(1) : ingName(k);
  }

  // Saját javaslatlista gépeléskor (a böngésző <datalist>-je telefonon, főleg iPhone-on, nem látszik)
  // opts.filter(ing) → felajánlható-e; opts.multi → vesszővel elválasztott lista, az utolsó tagot egészítjük ki
  function attachSuggest(input, opts) {
    opts = opts || {};
    const box = document.createElement('div');
    box.className = 'suggest'; box.hidden = true; box.setAttribute('role', 'listbox');
    input.parentNode.insertBefore(box, input.nextSibling);
    input.setAttribute('autocomplete', 'off');
    function current() {
      if (!opts.multi) return { pre: '', term: input.value };
      const i = input.value.lastIndexOf(',');
      return { pre: i === -1 ? '' : input.value.slice(0, i + 1) + ' ', term: input.value.slice(i + 1) };
    }
    function matches(term) {
      const q = App.normalize(term).trim();
      if (!q) return [];
      const out = [];
      App.INGREDIENTS.forEach(function (ing) {
        if (opts.filter && !opts.filter(ing)) return;
        const n = App.normalize(ing.name);
        let score = n.indexOf(q) === 0 ? 0 : (' ' + n).indexOf(' ' + q) !== -1 ? 1 : n.indexOf(q) !== -1 ? 2 : -1;
        let via = '';
        if (score === -1 && q.length >= 3) {
          const a = (ing.aliases || []).find(function (x) { return x.charAt(0) !== '*' && App.normalize(x).indexOf(q) === 0; });
          if (a) { score = 3; via = a; }
        }
        if (score !== -1) out.push({ ing: ing, score: score, via: via });
      });
      if (opts.products && App.PRODUCTS) App.PRODUCTS.forEach(function (p) {
        const n = App.normalize(p.name);
        if (out.some(function (o) { return App.normalize(o.ing.name) === n; })) return;
        const sc = n.indexOf(q) === 0 ? 0.5 : (' ' + n).indexOf(' ' + q) !== -1 ? 1.5 : n.indexOf(q) !== -1 && q.length >= 3 ? 2.5 : -1;
        if (sc !== -1) out.push({ ing: { name: p.name, cat: p.cat, key: p.key, product: p }, score: sc, via: '' });
      });
      return out.sort(function (a, b) { return a.score - b.score || a.ing.name.localeCompare(b.ing.name, 'hu'); }).slice(0, opts.products ? 7 : 6);
    }
    function show() {
      const c = current();
      const list = matches(c.term);
      // ha pontosan beírta a nevet, nem kell lista
      if (!list.length || (list.length === 1 && App.normalize(list[0].ing.name) === App.normalize(c.term).trim())) { box.hidden = true; return; }
      box.innerHTML = list.map(function (m) {
        const cat = App.CATEGORIES.find(function (x) { return x.id === m.ing.cat; });
        const extra = opts.extra ? opts.extra(m.ing) : '';
        return '<button type="button" role="option" data-sug="' + esc(m.ing.name) + '"><span class="s-ico">' + (cat ? cat.icon : '') + '</span>' +
          '<span class="grow">' + esc(m.ing.name) + (m.via ? ' <span class="small muted">(' + esc(m.via) + ')</span>' : '') + '</span>' +
          (extra ? '<span class="small muted">' + esc(extra) + '</span>' : '') + '</button>';
      }).join('');
      box.hidden = false;
    }
    input.addEventListener('input', show);
    input.addEventListener('focus', show);
    input.addEventListener('blur', function () { setTimeout(function () { box.hidden = true; }, 150); });
    input.addEventListener('keydown', function (e) { if (e.key === 'Escape') box.hidden = true; });
    // pointerdown + preventDefault: a mező nem veszíti el a fókuszt (a billentyűzet nyitva marad)
    box.addEventListener('pointerdown', function (e) { e.preventDefault(); });
    box.addEventListener('click', function (e) {
      const b = e.target.closest('[data-sug]');
      if (!b) return;
      const c = current();
      input.value = c.pre + b.getAttribute('data-sug') + (opts.multi ? ', ' : '');
      box.hidden = true;
      input.focus();
      if (opts.onPick) opts.onPick(b.getAttribute('data-sug'));
    });
    return box;
  }

  // Rajzolt tányér (fotó helyett): receptenként mindig ugyanaz a szín és feltét
  const PLATE_BASE = ['#D9682B', '#B5462A', '#E3C46C', '#F1E3C6', '#86B86A', '#C8552A', '#E8A33D', '#8C5A3C', '#F3D9A4', '#5E9C76'];
  const PLATE_TOP = ['#F2B544', '#FFF4E0', '#7DB35A', '#E07A5F', '#FFFFFF', '#C8552A'];
  function hashStr(t) { let h = 0; for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) >>> 0; return h; }
  function plate(r, size) {
    const h = hashStr(r.id || r.name || 'x');
    const base = PLATE_BASE[h % PLATE_BASE.length];
    const t1 = PLATE_TOP[(h >>> 4) % PLATE_TOP.length], t2 = PLATE_TOP[(h >>> 8) % PLATE_TOP.length], t3 = PLATE_TOP[(h >>> 12) % PLATE_TOP.length];
    const a = (h >>> 16) % 3;
    const dots = [[38, 42, 8], [60, 56, 7], [56, 36, 5], [42, 62, 6]].map(function (d, i) {
      const dx = a === 1 ? -d[0] + 100 : d[0];
      return '<circle cx="' + dx + '" cy="' + d[1] + '" r="' + d[2] + '" fill="' + [t1, t2, t3, t1][i] + '"/>';
    }).join('');
    // V5.6: ételtípus szerinti rajz (leves tálban, tészta, tepsi, pizza…); ha nincs, a régi pöttyös tányér
    const art = App.dishArt ? App.dishArt(r, size) : null;
    if (art) return '<span class="plate" style="width:' + size + 'px;height:' + size + 'px" aria-hidden="true">' + art + '</span>';
    // listákban mindig a rajzolt tányér; a fotó csak a megnyitott receptnél, nagyban látszik (recipePhoto)
    return '<span class="plate" style="width:' + size + 'px;height:' + size + 'px" aria-hidden="true">' +
      '<svg width="' + size + '" height="' + size + '" viewBox="0 0 100 100">' +
      '<circle cx="50" cy="50" r="48" fill="#fff" opacity=".9"/><circle cx="50" cy="50" r="38" fill="' + base + '"/>' + dots + '</svg></span>';
  }
  function recipePhoto(r) {
    if (!r.photo) return '';
    return '<div class="rv-photo-wrap"><img class="rv-photo" src="' + esc(r.photo) + '" alt="' + esc(r.name) + '" decoding="async" fetchpriority="high"' +
      ' onload="this.classList.add(\'in\')" onerror="var w=this.parentNode;w.parentNode.classList.add(\'photo-failed\');w.remove()"></div>';
  }
  function recipePhotoOld(r) {
    // ha nincs fotó a receptnél, eltűnik, és marad a rajzolt tányér a fejlécben
    return '<img class="rv-photo" src="' + esc(r.photo || ('img/recipes/' + r.id + '.jpg')) + '" alt="' + esc(r.name) + '" decoding="async"' +
      ' onload="this.parentNode.classList.add(\'has-photo\')" onerror="this.remove()">';
  }
  const ICON = {
    edit: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>',
    close: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    clock: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    people: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/></svg>'
  };
  // hosszú főzési idő órában vagy napban (pl. 660 perc → 11 óra)
  function fmtTime(m) {
    if (m >= 1440) return Math.round(m / 1440) + ' nap';
    if (m >= 120) return (Math.round(m / 30) / 2).toString().replace('.', ',') + ' óra';
    return m + ' perc';
  }
  function metaHtml(r) {
    return '<span class="m">' + ICON.clock + fmtTime(r.time) + '</span><span class="m">' + ICON.people + r.servings + ' adag</span>' +
      (App.recipeCost ? '<span class="m" title="becsült ár egy adagra">' + App.ico('coins', 14) + '~' + App.fmtFt(App.roundFt(costPerServing(r))) + '/adag</span>' : '');
  }
  // Listára gomb a receptkártyákon: a hiányzók egy koppintással a bevásárlólistára kerülnek
  const CART = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2"/><circle cx="10" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/></svg>';
  function onList(k) {
    const n = App.normalize(ingName(k));
    return S.get().shopping.some(function (x) { return !x.done && (x.key === k || App.normalize(x.name) === n); });
  }
  function cartBtn(r, missing) {
    if (!missing.length) return '<span class="badge ok">megvan</span>';
    const all = missing.every(onList);
    return '<button class="cart-btn' + (all ? ' done' : '') + '" data-cart="' + r.id + '" aria-label="' + (all ? 'A hiányzók a listán' : missing.length + ' hiányzó a bevásárlólistára') + '">' +
      (all ? '✓' : CART) + '<span>' + (all ? 'listán' : missing.length) + '</span></button>';
  }
  // V6: a listára a recept mennyiségével kerül (az adagszámhoz igazítva), így ugyanaz a tétel összeadódik
  function listEntries(r, keys, srv) {
    const f = (srv || App.defaultServings(r, { forOthers: ui.forOthers, guests: ui.guests })) / r.servings;
    return keys.map(function (k) {
      const i = r.ing.find(function (x) { return x.k === k; });
      const q = i && App.parseAmount ? App.parseAmount(i.a, k) : null;
      const p = App.packInfo ? App.packInfo(k, S.get().prices) : null;
      return { name: ingName(k), label: recipeIngName(k), key: k, q: q !== null && q > 0 && p && (p.unit === 'kg' || p.unit === 'db') ? q * f : null, unit: p ? p.unit : null };
    });
  }
  // V7.8: a gomb mindig a tényleges listából rajzolódik újra (egy másik készülék, vagy a lista törlése után sem ragad be)
  function paintCart(b) {
    const r = App.RECIPES.find(function (x) { return x.id === b.getAttribute('data-cart'); }); if (!r) return;
    const miss = App.scoreRecipe(r, S.haveKeys(), S.daysLeft).missing; if (!miss.length) return;
    const all = miss.every(onList);
    b.classList.toggle('done', all);
    b.innerHTML = all ? '✓<span>listán</span>' : CART + '<span>' + miss.length + '</span>';
    b.setAttribute('aria-label', all ? 'A hiányzók a listán, koppints a visszavonáshoz' : miss.length + ' hiányzó a bevásárlólistára');
  }
  let listSig = null;
  function refreshListBtns() {
    const sig = S.get().shopping.map(function (x) { return x.id + (x.done ? '1' : '0') + (x.recipes || []).join('+'); }).join('|');
    if (sig === listSig) return; listSig = sig;
    document.querySelectorAll('[data-cart]').forEach(paintCart);
    if (ui.rvRefresh) ui.rvRefresh();
  }
  S.onChange(refreshListBtns);
  function bindCart(root) {
    root.querySelectorAll('[data-cart]').forEach(function (b) {
      b.onclick = function (e) {
        e.stopPropagation();
        const r = App.RECIPES.find(function (x) { return x.id === b.getAttribute('data-cart'); });
        const miss = App.scoreRecipe(r, S.haveKeys(), S.daysLeft).missing;
        if (miss.length && miss.every(onList)) {
          // V7.7: újra koppintva visszavonja
          const k = S.removeRecipeFromList(r.id, listEntries(r, miss));
          if (!k) { toast('Ezeket kézzel írtad fel, a listán maradnak'); paintCart(b); return; }
          paintCart(b); b.classList.add('pop');
          toast('Levettem a listáról');
          return;
        }
        const n = S.addToList(listEntries(r, miss), r.id);
        paintCart(b); b.classList.add('pop');
        toast(n ? n + ' tétel a listán: ' + miss.map(recipeIngName).join(', ') : 'Már mind a listán van');
      };
    });
  }
  // V4: becsült adagár (a blokkárakkal, ha vannak)
  function costPerServing(r) { return App.recipeCost(r, r.servings, { prices: S.get().prices }).perServing; }
  const CHEAP = 500; // „Olcsó” szűrő: legfeljebb ennyi Ft egy adag

  function toast(msg) {
    const t = document.getElementById('toast');
    // nyitott ablak (recept, profil) fölött is látszódjon: a dialógus a legfelső rétegben van
    const cm = document.querySelector('dialog.cookmode[open]');
    const host = cm || (modal.open ? modal : document.body);
    if (t.parentNode !== host) host.appendChild(t);
    t.textContent = msg; t.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.hidden = true; }, 2600);
  }

  // A modal lépésről lépésre újra is nyílhat (pl. bevezető lépései): ilyenkor csak a tartalom cserélődik
  function openModal(html, keepScroll) {
    const prev = modalBody.scrollTop;
    modalBody.classList.remove('has-photo');
    modalBody.innerHTML = html;
    if (!modal.open) {
      lockScroll();
      modal.showModal();
      // a telefon „vissza” gombja az ablakot zárja be, ne az appból lépjen ki
      try { if (!(history.state && history.state.modal)) history.pushState({ tab: ui.tab, modal: true }, ''); } catch (e) {}
    }
    // a dialógus magától az első gombra ugrana (ami a recept alján van): a tetejére fókuszálunk
    modalBody.setAttribute('tabindex', '-1');
    modalBody.focus({ preventScroll: true });
    const top = keepScroll ? prev : 0;
    modal.scrollTop = 0; modalBody.scrollTop = top;
    requestAnimationFrame(function () { modalBody.scrollTop = top; });
  }
  function closeModal() { if (modal.open) modal.close(); dropModalEntry(); }
  function dropModalEntry() {
    if (!skipPop && history.state && history.state.modal) { skipPop = true; try { history.back(); } catch (e) { skipPop = false; } }
  }
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  // gombbal / Esc-kel zárva a „vissza” bejegyzést is levesszük (a popstate ilyenkor nem csinál semmit)
  modal.addEventListener('close', function () { ui.rvRefresh = null; unlockScroll(); dropModalEntry(); });
  // nyitott ablak alatt a háttér nem görgethető (iOS-en is): a body-t a helyén rögzítjük
  let lockedY = null;
  function lockScroll() {
    if (lockedY !== null) return;
    lockedY = window.scrollY;
    document.documentElement.classList.add('modal-open');
    document.body.style.top = (-lockedY) + 'px';
  }
  function unlockScroll() {
    if (lockedY === null) return;
    document.documentElement.classList.remove('modal-open');
    document.body.style.top = '';
    window.scrollTo(0, lockedY); lockedY = null;
  }
  let skipPop = false, pendingPush = null;

  function expiryBadge(item) {
    const d = S.daysLeft(item);
    if (d === null) return '';
    if (d < 0) return '<span class="badge expired">lejárt</span>';
    if (d === 0) return '<span class="badge expired">ma jár le</span>';
    if (d <= 3) return '<span class="badge soon">' + d + ' nap</span>';
    if (d > 60) return '';
    return '<span class="badge">' + d + ' nap</span>';
  }

  function certaintyBadge(item) {
    const c = S.certainty(item);
    if (c === 'bizonytalan') return ' <span class="badge soon" title="Rég nem néztük, vagy főzésnél használtad">megvan még?</span>';
    return '';
  }

  // Bizonytalan tételek gyors ellenőrzése (Ma fül és főzés előtt is)
  function uncertainHtml(items, title) {
    return '<div class="card"><h3>' + title + '</h3>' + items.map(function (it) {
      return '<div class="row wrap" style="padding:6px 0;border-bottom:1px solid var(--border)" data-chk="' + it.id + '">' +
        '<span style="flex-basis:100%"><b>' + esc(it.name) + '</b></span>' +
        '<button class="btn icon" data-ans="van">Megvan</button>' +
        '<button class="btn icon" data-ans="elfogyott">Elfogyott</button>' +
        '<button class="btn icon danger" data-ans="kidobtam">Kidobtam</button></div>';
    }).join('') + '</div>';
  }
  function bindUncertain(root, after) {
    root.querySelectorAll('[data-chk]').forEach(function (row) {
      row.querySelectorAll('[data-ans]').forEach(function (b) {
        b.onclick = function () {
          const id = row.getAttribute('data-chk'), a = b.getAttribute('data-ans');
          if (a === 'van') S.confirmItem(id);
          if (a === 'elfogyott') S.removeItem(id);
          if (a === 'kidobtam') S.throwAway(id);
          row.remove();
          if (after) after(a);
        };
      });
    });
  }

  // ---------- Ma: Mit egyek ma? (V2) ----------
  function renderToday() {
    S.rollPlans();
    const st = S.get();
    const have = S.haveKeys();
    const stats = S.recipeStats();
    const hasFridge = st.items.some(function (it) { return it.key; });
    const now = new Date();
    const hour = now.getHours();
    const nm = S.get().profile.name;
    const greet = (hour < 10 ? 'Jó reggelt' : hour < 18 ? 'Szép napot' : 'Jó estét') + (nm ? ', ' + esc(nm) : '') + '!';
    const dayStr = ['Vasárnap', 'Hétfő', 'Kedd', 'Szerda', 'Csütörtök', 'Péntek', 'Szombat'][now.getDay()] + ', ' +
      ['jan.', 'febr.', 'márc.', 'ápr.', 'máj.', 'jún.', 'júl.', 'aug.', 'szept.', 'okt.', 'nov.', 'dec.'][now.getMonth()] + ' ' + now.getDate() + '.';
    const prefs = st.todayPrefs || { filter: 'mind', occasion: 'csaladi' };
    const filter = prefs.filter || 'mind', occasion = prefs.occasion || 'csaladi';
    // V7.4: a szűrő egy legördülő (nem kell oldalra görgetni), mellette a Másnak főzök kapcsoló
    let html = '<p class="greet small muted">' + dayStr + ' · ' + greet + '</p>' +
      '<div class="t-bar">' +
      (ui.forOthers ? '' : '<label class="t-pick">' + App.ico('sparkle', 16) + '<span>' + esc((App.TODAY_FILTERS.find(function (f) { return f.id === filter; }) || App.TODAY_FILTERS[0]).name) + '</span><select id="t-filter" aria-label="Milyen legyen?">' + App.TODAY_FILTERS.map(function (f) {
        return '<option value="' + f.id + '"' + (filter === f.id ? ' selected' : '') + '>' + f.name + '</option>';
      }).join('') + '</select>' + App.ico('chevDown', 14) + '</label>') +
      '<button class="t-switch' + (ui.forOthers ? ' on' : '') + '" id="t-others" role="switch" aria-checked="' + !!ui.forOthers + '"><span class="sw" aria-hidden="true"><i></i></span>Másnak főzök</button>' +
      (ui.forOthers ? '<label class="t-pick">' + App.ico('users', 16) + '<span id="t-guests-l">' + (ui.guests || 4) + ' főre</span><select id="t-guests" aria-label="Hány főre">' + [2, 3, 4, 5, 6, 8, 10].map(function (n) {
        return '<option value="' + n + '"' + (ui.guests === n ? ' selected' : '') + '>' + n + ' főre</option>';
      }).join('') + '</select>' + App.ico('chevDown', 14) + '</label>' : '') + '</div>';
    if (ui.forOthers) {
      const oc = App.OCCASIONS.find(function (o) { return o.id === occasion; }) || App.OCCASIONS[0];
      html += '<div class="occ-grid" role="radiogroup" aria-label="Alkalom">' + App.OCCASIONS.map(function (o) {
        return '<button class="occ' + (o.id === occasion ? ' on' : '') + '" role="radio" aria-checked="' + (o.id === occasion) + '" data-occ="' + o.id + '"><span>' + o.icon + '</span>' + o.name + '</button>';
      }).join('') + '</div><p class="small muted occ-desc">' + esc(oc.desc.charAt(0).toUpperCase() + oc.desc.slice(1)) + '. A legjobb recepteket mutatom az alkalomhoz, akkor is, ha venni kell hozzá.</p>' +
        // V7.4: a saját ízlésed (nem szeretem, ízlésprofil) számítson-e; az allergia mindig számít
        '<button class="t-switch t-own' + (prefs.ownTaste ? ' on' : '') + '" id="t-own" role="switch" aria-checked="' + !!prefs.ownTaste + '"><span class="sw" aria-hidden="true"><i></i></span>Az én ízlésem is számítson</button>';
    }
    // V4: ha van heti terv, a mai étel felül
    const tp = st.plan && st.plan.slots.find(function (x) { return x.date === S.isoDate(new Date()) && x.recipeId; });
    const tpr = tp ? App.RECIPES.find(function (x) { return x.id === tp.recipeId; }) : null;
    if (tpr && !ui.forOthers && !planCooked(st.plan)[tp.date]) {
      html += '<div class="card recipe plan-today" data-id="' + tpr.id + '" data-tsrv="' + tp.servings + '"><div class="row" style="gap:10px">' + plate(tpr, 44) +
        '<div class="grow"><div class="kicker">' + App.ico('calendar', 14) + ' Ma a heti tervben</div><b>' + esc(tpr.name) + '</b>' +
        (tp.leftoverOf ? '<div class="small muted">' + App.ico('recycle', 14) + ' maradék a tegnapiból</div>' : '') + '</div></div></div>';
    }

    if (!hasFridge) {
      view.innerHTML = html + '<div class="empty"><div class="big">' + App.ico('cutlery', 40) + '</div><p>Ha tudom, mi van otthon, megmondom, mit egyél ma.</p>' +
        '<div class="row" style="justify-content:center;gap:8px"><button class="btn primary" data-goto="blokk">Blokk beolvasása</button><button class="btn" data-goto="huto">Kézi felvétel</button></div></div>';
      bindToday();
      return;
    }

    const uncertain = st.items.filter(function (it) { return it.key && S.certainty(it) === 'bizonytalan'; }).slice(0, 3);
    if (uncertain.length) html += uncertainHtml(uncertain, 'Megvan még?');

    const key = [ui.forOthers ? 'o:' + occasion + (prefs.ownTaste ? ':t' : '') : filter, ui.forOthers ? '' : ui.todayCountry || ''].join('|');
    const nextOpts = {
      profile: st.profile, stats: stats, forOthers: ui.forOthers, occasion: ui.forOthers ? occasion : null, filter: filter, country: ui.forOthers ? null : ui.todayCountry || null, ownTaste: !!(ui.forOthers && prefs.ownTaste),
      today: S.isoDate(new Date()), seen: st.seen,
      wished: st.wishlist.reduce(function (m, w) { if (w.recipeId) m[w.recipeId] = true; return m; }, {})
    };
    ui.todayNextOpts = nextOpts;
    if (ui.todayKey !== key || !ui.todayHist) {
      ui.todayKey = key; ui.todayHist = []; ui.todayIdx = 0;
      const first = App.todayNext(have, S.daysLeft, nextOpts, [], true);
      if (first) ui.todayHist.push(first);
    }
    const list = ui.todayHist;
    ui.todayList = list;
    // V7.3: ha a pörgetőn konyhát választottál, felül látszik, és egy koppintással törölhető
    const wc = ui.todayCountry && App.WORLD && App.WORLD.c[ui.todayCountry];
    if (wc && !ui.forOthers) html += '<div class="t-ctry"><span class="flag">' + wc.f + '</span><span class="grow">Csak <b>' + esc(wc.n) + '</b> konyhájából</span><button class="t-ctry-x" id="t-ctry-x" aria-label="Konyha törlése">' + App.ico('x', 16) + '</button></div>';
    if (!list.length) {
      html += '<div class="empty"><div class="big">' + App.ico('question', 40) + '</div><p>' + (wc ? 'Ebből a konyhából most nem találtam neked való főételt.' : filter !== 'mind' && !ui.forOthers ? 'Ebben a szűrőben most nem találtam olyat, amihez megvan a legtöbb hozzávaló.' : 'Most nem találtam olyat, amihez megvan a legtöbb hozzávaló.') + '</p>' +
        '<div class="row" style="justify-content:center;gap:8px">' + (wc ? '<button class="btn" id="t-ctry-x2">Bármelyik konyha jöhet</button>' : filter !== 'mind' && !ui.forOthers ? '<button class="btn" data-tfilter="mind">Bármi jöhet</button>' : '') + '<button class="btn" data-goto="receptek">Összes recept</button></div></div>';
    } else {
      if (ui.todayIdx >= list.length) ui.todayIdx = list.length - 1;
      let hintSeen = false; try { hintSeen = +localStorage.getItem('hutoapp.swipes') >= 3; } catch (e) {}
      html += '<section class="t-stage-wrap" aria-roledescription="lapozó" aria-label="Mai javaslat">' +
        '<div class="t-pile"><article class="card t-stage no-map with-map t-under" id="t-under" aria-hidden="true"></article>' +
        '<article class="card t-stage no-map with-map t-top" id="t-stage" tabindex="0" aria-describedby="t-hint"></article></div>' +
        // V7.12: nincs „Vissza az előzőhöz” gomb: balra húzva új ötlet, jobbra húzva az előző jön vissza
        '<div class="t-backrow"><p class="t-hint small muted" id="t-hint"' + (hintSeen && ui.todayIdx === 0 ? ' hidden' : '') + '>' + todayHintText() + '</p></div>' +
        '</section>';
    }
    if (!ui.forOthers) html += wheelHtml();
    if (!ui.forOthers) html += statTeaser(); // V7.4: vendégnél a havi statisztika nem kell
    view.innerHTML = html;
    bindToday();
    bindUncertain(view, function () { if (!view.querySelector('[data-chk]')) render(); });
    if (list.length) showTodayPick(ui.todayIdx);
    if (list.length && list[0].relaxed && !ui.forOthers) { const nv = view.querySelector('.t-backrow'); if (nv) nv.insertAdjacentHTML('afterend', '<p class="t-hint small muted">' + (wc ? 'Ebből a konyhából olyat is mutatok, amihez venni kell pár dolgot.' : 'Kevés olyat találtam, amihez minden itthon van, ezért olyat is mutatok, amihez venni kell pár dolgot.') + '</p>'); }
  }

  // ---- Ma oldal: térkép + lapozó (V5.1) ----
  const ICON_PREV = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const ICON_NEXT = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const ROLE = {
    rescue: { icon: App.ico('timer', 14), name: 'Mentsd meg, ami romlik' },
    favorite: { icon: '⭐', name: 'Bevált kedvenc' },
    discovery: { icon: App.ico('sparkle', 14), name: 'Új felfedezés' },
    more: { icon: App.ico('cutlery', 14), name: 'Ez is jó lenne' }
  };
  function worldMapSvg() {
    if (!App.WORLD) return '';
    return '<div class="t-map" aria-hidden="true"><svg class="t-mapsvg" viewBox="150 40 100 46" preserveAspectRatio="xMidYMid slice">' +
      '<path class="land" d="' + App.WORLD.land + '"/><path class="ctry" d=""/>' +
      '<g class="t-pin"><circle class="pulse" r="2.2"/><circle class="dot" r=".9"/></g></svg>' +
      '<span class="t-place"></span></div>';
  }
  // a térkép kivágása az ország köré, állandó (kb. 2,1 : 1) arányban
  function mapBox(c) {
    const b = c.b, w = Math.max(b[2] - b[0], 8), h = Math.max(b[3] - b[1], 6);
    let W = Math.max(w * 2.6, h * 2.6 * 2.1, 44); W = Math.min(W, 150);
    const H = W / 2.1;
    return [c.c[0] - W / 2, c.c[1] - H / 2, W, H];
  }
  // V6.2: pakli – a kártya mögött már ott a következő (vagy húzás közben az előző), teljesen kirajzolva
  function todayCardHtml(x) {
    const s = x.s, r = s.recipe, st = S.get();
    const stats = S.recipeStats();
    const role = ROLE[x.role] || ROLE.more;
    const allow = App.recipeAllowed(r, st.profile, { forOthers: ui.forOthers });
    let why;
    if (x.role === 'rescue') why = s.urgent.map(function (u) { return ingName(u.key).toLowerCase() + (u.days < 0 ? ' (lejárt)' : u.days === 0 ? ' (ma)' : ' (' + u.days + ' nap)'); }).join(', ');
    else if (stats[r.id]) { const z = stats[r.id]; why = 'Legutóbb ' + (z.daysAgo === 0 ? 'ma' : z.daysAgo + ' napja') + ' főzted' + (z.lastStars ? ', ' + z.lastStars + ' csillagra értékelted' : ''); }
    else why = (S.isWished(r.id) ? 'A kívánságlistádról' : 'Még nem főzted') + ' · ' + fmtTime(r.time);
    const badge = s.missing.length ? '<span class="badge soon">' + s.missing.length + ' hiányzik</span>' : '<span class="badge ok">Minden itthon van</span>';
    const missing = s.missing.length ? '<div class="small miss">Hiányzik: <b>' + s.missing.map(function (k) { return esc(recipeIngName(k)); }).join(', ') + '</b></div>' : '';
    const warn = allow.warnings.length ? '<div class="small" style="margin-top:4px;color:var(--warn)">' + esc(allow.warnings.join(' · ')) + '</div>' : '';
    const where = '<div class="t-where small">' + esc(App.dishType(r).name) + (r.cuisine === 'anya' ? ' · Anya receptje' : r.cuisine === 'radnoti' ? ' · nagy adag' : '') + '</div>';
    return worldMapSvg() + '<div class="t-body"><div class="t-plate">' + plate(r, 136) + '</div>' + where +
      '<div class="t-head"><div class="kicker">' + role.icon + ' ' + role.name + '</div>' + badge + '</div>' +
      '<h2 class="t-title">' + esc(r.name) + '</h2>' +
      '<div class="small muted">' + esc(why) + '</div>' + missing + warn +
      '<div class="hero-foot"><div class="meta small">' + metaHtml(r) + '</div><button class="btn primary t-cook" tabindex="-1">Főzzük</button></div></div>';
  }
  function fillTodayCard(el, x) {
    if (!el) return;
    if (!x) { el.innerHTML = ''; el.removeAttribute('data-id'); el.hidden = true; return; }
    el.hidden = false;
    const r = x.s.recipe;
    if (el.getAttribute('data-id') === r.id && el.firstChild) return;
    el.innerHTML = todayCardHtml(x);
    el.setAttribute('data-id', r.id);
    const code = App.recipeCountry ? App.recipeCountry(r) : 'HU', c = App.WORLD && App.WORLD.c[code];
    const svg = el.querySelector('.t-mapsvg');
    if (c && svg) {
      svg.querySelector('.ctry').setAttribute('d', c.d);
      svg.querySelector('.t-pin').setAttribute('transform', 'translate(' + c.c[0] + ' ' + c.c[1] + ')');
      el.querySelector('.t-place').innerHTML = '<span class="flag">' + c.f + '</span><b>' + esc(c.n) + '</b>';
      svg.setAttribute('viewBox', mapBox(c).map(function (v) { return v.toFixed(2); }).join(' '));
    }
  }
  // a következő ajánlás előre kiszámolva (a látottak listájának végére kerül, de csak megjelenéskor számít látottnak)
  function todayPeek(dir) {
    const list = ui.todayHist || [];
    if (dir < 0) return ui.todayIdx > 0 ? list[ui.todayIdx - 1] : null;
    if (ui.todayIdx < list.length - 1) return list[ui.todayIdx + 1];
    const nx = App.todayNext(S.haveKeys(), S.daysLeft, ui.todayNextOpts || {}, list.map(function (x) { return x.s.recipe.id; }), false);
    if (nx) list.push(nx);
    return nx || null;
  }
  function showTodayPick(i) {
    const list = ui.todayList || []; if (!list.length) return;
    i = Math.max(0, Math.min(i, list.length - 1)); ui.todayIdx = i;
    const top = document.getElementById('t-stage'); if (!top) return;
    fillTodayCard(top, list[i]);
    fillTodayCard(document.getElementById('t-under'), todayPeek(1));
    S.markSeen(list[i].s.recipe.id);
    const h = document.getElementById('t-hint');
    if (h) { let seen = false; try { seen = +localStorage.getItem('hutoapp.backswipes') >= 2; } catch (e) {} h.textContent = todayHintText(); if (i > 0 && !seen) h.hidden = false; else if (i > 0) h.hidden = true; }
  }
  function todayHintText() { return ui.todayIdx > 0 ? 'Jobbra húzva visszakapod az előzőt' : 'Húzd balra egy új ötletért'; }

  // V5: kis összefoglaló a Ma fül alján → Statisztika oldal
  function statTeaser() {
    if (!App.statsFor) return '';
    const x = App.statsFor(S.get(), 'honap', S.isoDate(new Date()));
    if (!x.cooked && !x.receipts && !x.waste) return '';
    return '<button class="card stat-teaser" data-goto="stat"><span class="st-ico">' + App.ico('chart', 22) + '</span><span class="grow"><b>A hónapod</b><span class="small muted">' +
      [x.cooked ? x.cooked + ' főzés' : '', x.spend ? '~' + App.fmtFt(App.roundFt(x.spend)) + ' költés' : '', x.waste ? x.waste + ' kidobva' : ''].filter(Boolean).join(' · ') +
      '</span></span><span aria-hidden="true">›</span></button>';
  }
  // ---- V7.3: konyha-pörgető a Ma oldalon ----
  // Szerencsekerék az összes olyan országgal, ahol legalább 5 főétel van (App.wheelCountries, minden új recepttel bővül).
  // Lenyitható (alapból csukva), pörgetés után: „Ezt kérem” (a Ma ajánlásai csak ebből a konyhából), „Újra”, vagy törlés.
  function wheelOpen() { try { return localStorage.getItem('hutoapp.wheel') === '1'; } catch (e) { return false; } }
  function wheelSvg(list) {
    const n = list.length, step = 360 / n, R = 138;
    const shades = ['#1F6FD1', '#3D86E6', '#1A5BB0', '#5B9BEF'];
    let s = '<svg class="tw-svg" viewBox="-150 -150 300 300" aria-hidden="true"><circle r="146" fill="#0F2A4A"/>';
    list.forEach(function (c, i) {
      const a0 = (i * step - step / 2 - 90) * Math.PI / 180, a1 = (i * step + step / 2 - 90) * Math.PI / 180;
      const x0 = (R * Math.cos(a0)).toFixed(2), y0 = (R * Math.sin(a0)).toFixed(2), x1 = (R * Math.cos(a1)).toFixed(2), y1 = (R * Math.sin(a1)).toFixed(2);
      const col = i === n - 1 && i % 4 === 0 ? shades[2] : shades[i % 4]; // az utolsó ne egyezzen az elsővel
      s += '<path class="tw-slice" data-i="' + i + '" d="M0 0L' + x0 + ' ' + y0 + 'A' + R + ' ' + R + ' 0 0 1 ' + x1 + ' ' + y1 + 'Z" fill="' + col + '"/>';
      s += '<g transform="rotate(' + (i * step - 90).toFixed(2) + ')"><text x="44" y="3.4" class="tw-name" data-t="' + i + '">' + esc(c.n) + '</text><text x="124" y="4.5" class="tw-flag" text-anchor="middle">' + c.f + '</text></g>';
    });
    // peremen apró „szögek”, mint egy igazi keréken
    list.forEach(function (c, i) { const a = (i * step - step / 2 - 90) * Math.PI / 180; s += '<circle cx="' + (141 * Math.cos(a)).toFixed(2) + '" cy="' + (141 * Math.sin(a)).toFixed(2) + '" r="2.2" fill="#fff" opacity=".85"/>'; });
    return s + '</svg>';
  }
  function wheelHtml() {
    const list = App.wheelCountries ? App.wheelCountries(5) : [];
    if (list.length < 3) return '';
    const open = wheelOpen();
    const cur = ui.todayCountry && list.find(function (c) { return c.code === ui.todayCountry; });
    let html = '<section class="card tw' + (open ? ' open' : '') + '">' +
      '<button class="tw-head" id="tw-toggle" aria-expanded="' + open + '"><span class="tw-ico">' + App.ico('globe', 20) + '</span><span class="grow"><b>Konyha-pörgető</b>' +
      '<span class="small muted">' + (cur ? 'Most: ' + cur.f + ' ' + esc(cur.n) : 'Nem tudod, merre? Pörgess egyet! · ' + list.length + ' ország') + '</span></span>' + App.ico('chevDown', 18) + '</button>';
    if (open) {
      const rot = ui.wheelRot || 0;
      html += '<div class="tw-body"><div class="tw-wrap"><span class="tw-pointer" aria-hidden="true"></span>' +
        '<div class="tw-wheel" id="tw-wheel" style="transform:rotate(' + rot + 'deg)">' + wheelSvg(list) + '</div>' +
        '<button class="tw-hub" id="tw-spin" aria-label="Pörgetés">' + App.ico('refresh', 22) + '<span>Pörgess</span></button></div>' +
        '<div class="tw-res" id="tw-res" aria-live="polite">' + wheelResHtml(list) + '</div></div>';
    }
    return html + '</section>';
  }
  function wheelResHtml(list) {
    const pick = ui.wheelPick && list.find(function (c) { return c.code === ui.wheelPick; });
    if (!pick) return '<p class="small muted tw-tip">Koppints a kerék közepére, és a kerék kisorsol egy konyhát.</p>';
    const applied = ui.todayCountry === pick.code;
    return '<div class="tw-pick"><span class="tw-flagbig">' + pick.f + '</span><span class="grow"><b>' + esc(pick.n) + '</b><span class="small muted">' + pick.count + ' főétel' + (applied ? ' · ezekből ajánlok' : '') + '</span></span></div>' +
      '<div class="tw-acts">' + (applied ? '<button class="btn grow" id="tw-clear">' + App.ico('x', 16) + ' Törlés</button>' : '<button class="btn primary grow" id="tw-use">Ezt kérem</button>') +
      '<button class="btn" id="tw-again">' + App.ico('refresh', 16) + ' Újra</button></div>';
  }
  function bindWheel() {
    const tg = document.getElementById('tw-toggle');
    if (tg) tg.onclick = function () { try { localStorage.setItem('hutoapp.wheel', wheelOpen() ? '0' : '1'); } catch (e) {} render(); if (wheelOpen()) { const w = view.querySelector('.tw'); if (w) w.scrollIntoView({ behavior: 'smooth', block: 'start' }); } };
    const cx = document.getElementById('t-ctry-x'), cx2 = document.getElementById('t-ctry-x2');
    [cx, cx2].forEach(function (b) { if (b) b.onclick = function () { ui.todayCountry = null; toast('Újra bármelyik konyhából ajánlok'); render(); }; });
    const wheel = document.getElementById('tw-wheel'); if (!wheel) return;
    const list = App.wheelCountries(5);
    let spinning = false;
    function spin() {
      if (spinning) return;
      spinning = true;
      const n = list.length, step = 360 / n, k = Math.floor(Math.random() * n);
      const cur = ui.wheelRot || 0;
      // a k. szelet közepe kerüljön a mutató alá (fent); legalább 5 teljes kör, kis véletlen eltéréssel a szeleten belül
      const jitter = (Math.random() - 0.5) * step * 0.6;
      let target = -k * step + jitter;
      const base = cur - (((cur % 360) + 360) % 360);
      target = base + 360 * 6 + (((target % 360) + 360) % 360);
      ui.wheelRot = target;
      const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      view.querySelector('.tw').classList.add('spinning');
      wheel.querySelectorAll('.win').forEach(function (p) { p.classList.remove('win'); });
      document.getElementById('tw-res').innerHTML = '<p class="small muted tw-tip">Pörög…</p>';
      wheel.style.transition = reduce ? 'none' : 'transform 4.2s cubic-bezier(.12,.7,.08,1)';
      requestAnimationFrame(function () { wheel.style.transform = 'rotate(' + target + 'deg)'; });
      setTimeout(function () {
        spinning = false;
        const tw = view.querySelector('.tw'); if (tw) tw.classList.remove('spinning');
        ui.wheelPick = list[k].code;
        markWin(k);
        const res = document.getElementById('tw-res'); if (res) { res.innerHTML = wheelResHtml(list); bindWheelRes(); }
        showWinner(list[k]);
        if (navigator.vibrate) navigator.vibrate(30);
      }, reduce ? 50 : 4300);
    }
    // V7.4: a nyertes ország felugró kártyán: elfogadod, újrapörgeted vagy bezárod
    function showWinner(c) {
      const old = document.getElementById('tw-win'); if (old) old.remove();
      const box = document.createElement('div');
      box.id = 'tw-win'; box.className = 'tw-win'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'A pörgetés eredménye');
      box.innerHTML = '<div class="tw-win-card"><button class="tw-win-x" id="tw-win-x" aria-label="Bezárás">' + App.ico('x', 18) + '</button>' +
        '<div class="tw-win-kicker">A kerék döntött</div><div class="tw-win-flag">' + c.f + '</div><h2>' + esc(c.n) + '</h2>' +
        '<p class="small muted">' + c.count + ' főétel ebből a konyhából</p>' +
        '<button class="btn primary" id="tw-win-ok">Ezt kérem</button><button class="btn" id="tw-win-again">' + App.ico('refresh', 16) + ' Újra pörgetem</button></div>';
      document.body.appendChild(box);
      requestAnimationFrame(function () { box.classList.add('on'); });
      function close() { box.classList.remove('on'); setTimeout(function () { box.remove(); }, 220); document.removeEventListener('keydown', esc1); }
      function esc1(e) { if (e.key === 'Escape') close(); }
      document.addEventListener('keydown', esc1);
      box.onclick = function (e) { if (e.target === box) close(); };
      document.getElementById('tw-win-x').onclick = close;
      document.getElementById('tw-win-ok').onclick = function () { close(); ui.todayCountry = c.code; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); toast(c.n + ' konyhájából ajánlok'); };
      document.getElementById('tw-win-again').onclick = function () { close(); setTimeout(spin, 240); };
      document.getElementById('tw-win-ok').focus();
    }
    document.getElementById('tw-spin').onclick = spin;
    wheel.onclick = spin;
    function bindWheelRes() {
      const u = document.getElementById('tw-use'), a = document.getElementById('tw-again'), c = document.getElementById('tw-clear');
      if (u) u.onclick = function () { ui.todayCountry = ui.wheelPick; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
      if (a) a.onclick = spin;
      if (c) c.onclick = function () { ui.todayCountry = null; ui.wheelPick = null; render(); };
    }
    bindWheelRes();
    function markWin(i) { wheel.querySelectorAll('[data-i="' + i + '"], [data-t="' + i + '"]').forEach(function (x) { x.classList.add('win'); }); }
    if (ui.wheelPick) markWin(list.findIndex(function (c) { return c.code === ui.wheelPick; }));
  }

  // a következő étel: ha visszalapoztál, előre a már látottakon; különben új, véletlen ajánlás
  function todayGo(dir) {
    const list = ui.todayHist || [];
    if (!list.length) return false;
    if (dir < 0) {
      if (ui.todayIdx <= 0) return false;
      try { localStorage.setItem('hutoapp.backswipes', (+localStorage.getItem('hutoapp.backswipes') || 0) + 1); } catch (e) {}
      showTodayPick(ui.todayIdx - 1); return true;
    }
    if (!todayPeek(1)) return false;
    showTodayPick(ui.todayIdx + 1);
    try { localStorage.setItem('hutoapp.swipes', (+localStorage.getItem('hutoapp.swipes') || 0) + 1); } catch (e) {}
    return true;
  }
  function bindToday() {
    bindWheel();
    view.querySelectorAll('[data-tfilter]').forEach(function (b) { b.onclick = function () { S.setTodayPrefs({ filter: b.getAttribute('data-tfilter') }); render(); }; });
    view.querySelectorAll('[data-occ]').forEach(function (b) { b.onclick = function () { S.setTodayPrefs({ occasion: b.getAttribute('data-occ') }); if (b.getAttribute('data-occ') === 'randi') ui.guests = 2; ui.servings = {}; render(); }; });
    const o = document.getElementById('t-others'); if (o) o.onclick = function () { ui.forOthers = !ui.forOthers; ui.servings = {}; render(); };
    const g = document.getElementById('t-guests'); if (g) g.onchange = function () { ui.guests = parseInt(g.value, 10); ui.servings = {}; const gl = document.getElementById('t-guests-l'); if (gl) gl.textContent = ui.guests + ' főre'; };
    // V7.4: szűrő legördülőből, és Másnak főzésnél a saját ízlés kapcsolója
    const tf = document.getElementById('t-filter'); if (tf) tf.onchange = function () { S.setTodayPrefs({ filter: tf.value }); render(); };
    const ow = document.getElementById('t-own'); if (ow) ow.onclick = function () { S.setTodayPrefs({ ownTaste: !((S.get().todayPrefs || {}).ownTaste) }); render(); };
    const stage = document.getElementById('t-stage'), under = document.getElementById('t-under');
    if (stage) {
      // húzás ujjal és egérrel: a kártya követi az ujjat, alatta már ott a következő (jobbra húzva az előző)
      let x0 = null, y0 = 0, dx = 0, dragging = false, pid = null, underDir = 1, busy = false;
      const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      const W = function () { return stage.offsetWidth || window.innerWidth || 400; };
      function setUnder(dir) {
        if (dir === underDir) return;
        underDir = dir; fillTodayCard(under, todayPeek(dir));
      }
      function setX(x, anim) {
        const t = anim ? 'transform .24s cubic-bezier(.2,.8,.2,1)' : 'none';
        stage.style.transition = t; under.style.transition = t;
        stage.parentNode.classList.toggle('moving', !!x); // V7.1: a mögötte lévő kártya csak húzás közben látszik
        stage.style.transform = x ? 'translateX(' + x + 'px) rotate(' + (x / 36) + 'deg)' : '';
        const k = Math.min(1, Math.abs(x) / (W() * 0.6));
        under.style.transform = x ? 'translateY(' + (12 * (1 - k)) + 'px) scale(' + (0.95 + 0.05 * k) + ')' : '';
      }
      stage.addEventListener('pointerdown', function (e) { if (e.button > 0 || busy) return; x0 = e.clientX; y0 = e.clientY; dx = 0; dragging = false; pid = e.pointerId; });
      stage.addEventListener('pointermove', function (e) {
        if (x0 === null || e.pointerId !== pid) return;
        dx = e.clientX - x0; const dy = e.clientY - y0;
        if (!dragging && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.2) { dragging = true; try { stage.setPointerCapture(pid); } catch (er) {} }
        if (dragging) {
          const atStart = dx > 0 && ui.todayIdx <= 0;
          if (!atStart) setUnder(dx < 0 ? 1 : -1);
          setX(atStart ? dx * 0.25 : dx, false);
        }
      });
      // kirepíti a kártyát, közben a mögötte lévő előrejön; a végén csendben kicseréljük a tartalmat
      function fly(dir) {
        if (busy) return;
        if (dir < 0 && ui.todayIdx <= 0) { setX(0, true); return; }
        setUnder(dir);
        if (!under.getAttribute('data-id')) { setX(0, true); return; }
        if (reduce) { setX(0, false); todayGo(dir); underDir = 1; return; }
        busy = true;
        stage.parentNode.classList.add('moving');
        stage.style.transition = 'transform .24s cubic-bezier(.4,0,.6,1)'; under.style.transition = 'transform .24s cubic-bezier(.2,.8,.2,1)';
        stage.style.transform = 'translateX(' + (-dir * (W() + 60)) + 'px) rotate(' + (-dir * 12) + 'deg)';
        under.style.transform = 'none';
        setTimeout(function () {
          stage.style.transition = 'none'; under.style.transition = 'none';
          todayGo(dir); underDir = 1;
          stage.style.transform = ''; under.style.transform = ''; stage.parentNode.classList.remove('moving');
          busy = false;
        }, 240);
      }
      function end(e) {
        if (x0 === null) return;
        const wasDrag = dragging; x0 = null; dragging = false;
        if (!wasDrag) { setX(0, false); if (e.type === 'pointerup') showRecipe(stage.getAttribute('data-id')); return; }
        if (Math.abs(dx) > 70) fly(dx < 0 ? 1 : -1); else { setX(0, true); }
      }
      stage.addEventListener('pointerup', end);
      stage.addEventListener('pointercancel', end);
      stage.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') { e.preventDefault(); fly(-1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); fly(1); }
        if (e.key === 'Enter') showRecipe(stage.getAttribute('data-id'));
      });
    }
    view.querySelectorAll('.recipe').forEach(function (c) { c.onclick = function () { const ts = c.getAttribute('data-tsrv'); if (ts) ui.servings[c.getAttribute('data-id')] = parseInt(ts, 10); showRecipe(c.getAttribute('data-id')); }; });
  }

  // ---------- Első indítás / ízlésprofil (V2) ----------
  // cont: a bevezetőn belüli lapozás. Kívülről nyitva mindig a mentett profilból indul
  // (ha előzőleg háttérre kattintással / Esc-kel zártad be, a félkész választás elvész).
  function onboarding(step, cont) {
    step = step || 0;
    if (!cont) onboarding.draft = null;
    const p = S.get().profile;
    const draft = onboarding.draft || (onboarding.draft = {
      dislikes: p.dislikes.slice(), allergies: p.allergies.slice(), skill: p.skill || 'kezdo',
      staples: Object.assign({}, S.get().staples)
    });
    const total = 4;
    let body = '';
    if (step === 0) {
      body = '<h2>Mit nem szeretsz?</h2><p class="small muted">Ezeket a recepteket nem ajánlom (elhagyható hozzávalónál csak szólok). Később bármikor módosíthatod.</p>' +
        App.CATEGORIES.filter(function (c) { return c.id !== 'fuszer'; }).map(function (c) {
          const list = App.INGREDIENTS.filter(function (i) { return i.cat === c.id; });
          if (!list.length) return '';
          return '<div class="cat-title">' + c.icon + ' ' + esc(c.name) + '</div><div class="chips">' + list.map(function (i) {
            return '<button class="chip' + (draft.dislikes.indexOf(i.key) !== -1 ? ' on' : '') + '" data-dis="' + i.key + '">' + esc(i.name) + '</button>';
          }).join('') + '</div>';
        }).join('');
    } else if (step === 1) {
      body = '<h2>Allergia, étrend</h2><p class="small muted">Ez kemény szabály: az érintett receptek nem jelennek meg. Kivétel a tej / laktóz: ott a receptek maradnak, laktózmentes alternatívával.</p><div class="chips">' +
        App.ALLERGENS.map(function (a) {
          return '<button class="chip' + (draft.allergies.indexOf(a.id) !== -1 ? ' on' : '') + '" data-all="' + a.id + '">' + esc(a.name) + '</button>';
        }).join('') + '</div>';
    } else if (step === 2) {
      body = '<h2>Mennyire főzöl magabiztosan?</h2><div class="stack">' +
        [['kezdo', 'Kezdő', 'Egyszerűbb ételeket ajánlok, és a lépéseknél elmagyarázom a trükkösebb részeket (rántás, nokedli…).'],
         ['halado', 'Haladó', 'Minden receptet ajánlok, magyarázatok nélkül.']].map(function (o) {
          return '<button class="btn block choice' + (draft.skill === o[0] ? ' on' : '') + '" data-skill="' + o[0] + '"><b>' + o[1] + '</b><br><span class="small muted">' + o[2] + '</span></button>';
        }).join('') + '</div>';
    } else {
      const staples = App.INGREDIENTS.filter(function (i) { return i.cat === 'fuszer'; });
      body = '<h2>Mi van mindig otthon?</h2><p class="small muted">Ezeket nem kell a hűtőbe felvenned, a receptajánló meglévőnek veszi őket.</p>' +
        staples.map(function (i) {
          return '<label class="check"><input type="checkbox" data-st="' + i.key + '"' + (draft.staples[i.key] ? ' checked' : '') + '>' + esc(i.name) + '</label>';
        }).join('');
    }
    openModal('<div class="small muted">' + (step + 1) + ' / ' + total + '</div>' + body +
      '<div class="row" style="margin-top:16px">' +
      (step > 0 ? '<button class="btn" id="ob-back">Vissza</button>' : '<button class="btn" id="ob-skip">Kihagyom</button>') +
      '<span class="grow"></span><button class="btn primary" id="ob-next">' + (step === total - 1 ? 'Kész' : 'Tovább') + '</button></div>');

    modalBody.querySelectorAll('[data-dis]').forEach(function (b) {
      b.onclick = function () { toggleIn(draft.dislikes, b.getAttribute('data-dis')); b.classList.toggle('on'); };
    });
    modalBody.querySelectorAll('[data-all]').forEach(function (b) {
      b.onclick = function () { toggleIn(draft.allergies, b.getAttribute('data-all')); b.classList.toggle('on'); };
    });
    modalBody.querySelectorAll('[data-skill]').forEach(function (b) {
      b.onclick = function () { draft.skill = b.getAttribute('data-skill'); onboarding(step, true); };
    });
    modalBody.querySelectorAll('[data-st]').forEach(function (cb) {
      cb.onchange = function () { draft.staples[cb.getAttribute('data-st')] = cb.checked; };
    });
    const back = document.getElementById('ob-back'); if (back) back.onclick = function () { onboarding(step - 1, true); };
    const skip = document.getElementById('ob-skip'); if (skip) skip.onclick = function () { finish(false); };
    document.getElementById('ob-next').onclick = function () { if (step < total - 1) onboarding(step + 1, true); else finish(true); };

    function finish(save) {
      if (save) {
        Object.keys(draft.staples).forEach(function (k) { S.get().staples[k] = !!draft.staples[k]; });
        S.setProfile({ dislikes: draft.dislikes, allergies: draft.allergies, skill: draft.skill, onboarded: true });
      } else {
        S.setProfile({ onboarded: true });
      }
      onboarding.draft = null;
      closeModal();
      render();
    }
  }
  function toggleIn(arr, v) { const i = arr.indexOf(v); if (i === -1) arr.push(v); else arr.splice(i, 1); }

  // ---------- Hűtő ----------
  function renderFridge() {
    const st = S.get();
    const soonN = st.items.filter(function (it) { const d = S.daysLeft(it); return d !== null && d <= 3; }).length;
    const n = st.items.length;
    let html = '<div class="card fridge-hero">' + fridgeSvg(st.items) +
      '<div class="fh-text"><div class="fh-n"><b>' + n + '</b> tétel</div>' +
      '<div class="small muted">' + (n === 0 ? 'Üres a hűtő' : n < 8 ? 'Elég üres, ideje bevásárolni' : n < 20 ? 'Szépen fel van töltve' : 'Tele van') + '</div>' +
      (soonN ? '<div class="fh-soon small">' + soonN + ' hamarosan lejár</div>' : '') +
      '<div class="fh-fill" aria-hidden="true"><i style="width:' + Math.min(100, Math.round(n / 30 * 100)) + '%"></i></div></div></div>' +
      '<div class="fridge-actions">' +
      '<button class="fa-main" data-goto="termek">' + LICON.list + '<span><b>Mi van itthon?</b><small>Pipáld ki vagy írd be, mit tettél be</small></span></button>' +
      '<button class="fa-tile" data-goto="blokk">' + LICON.receipt + '<b>Blokk</b><small>beolvasás</small></button>' +
      '<button class="fa-tile" data-goto="fuszer">' + LICON.jar + '<b>Fűszereim</b><small>' + (st.spices ? Object.keys(st.spices).length + ' van itthon' : 'pipálós lista') + '</small></button>' +
      '</div>';

    if (!st.items.length) {
      html += '<div class="empty"><p>Üres a hűtő.</p>' +
        '<p class="small">Pipáld ki a <b>Mi van itthon?</b> listán, amit vettél, vagy olvass be egy blokkot.</p>' +
        '<button class="btn" id="demo-fill">Kipróbálom mintaadatokkal</button></div>';
      view.innerHTML = html;
      bindFridge();
      return;
    }

    // Sürgős tételek felül
    const urgent = st.items.filter(function (it) { const d = S.daysLeft(it); return d !== null && d <= 3; })
      .sort(function (a, b) { return S.daysLeft(a) - S.daysLeft(b); });
    if (urgent.length) {
      html += '<div class="card urgent"><h3>' + App.ico('timer', 18) + ' Hamarosan lejár</h3><div class="urgent-chips">' +
        urgent.map(function (it) { const d = S.daysLeft(it); return '<span class="uchip"><b>' + esc(it.name) + '</b> ' + (d < 0 ? 'lejárt' : d === 0 ? 'ma' : d + ' nap') + '</span>'; }).join('') +
        '</div><button class="btn primary block" id="use-urgent">Mit főzzek ezekből?</button></div>';
    }

    App.CATEGORIES.forEach(function (cat) {
      const items = st.items.filter(function (it) { return it.cat === cat.id; })
        .sort(function (a, b) { return (a.expiresAt || '9').localeCompare(b.expiresAt || '9'); });
      if (!items.length) return;
      html += '<div class="cat-title">' + cat.icon + ' ' + esc(cat.name) + '</div>';
      items.forEach(function (it) {
        const dl = S.daysLeft(it);
        const fresh = dl === null ? 'na' : dl <= 0 ? 'bad' : dl <= 3 ? 'soon' : 'ok';
        html += '<div class="item fridge-item" data-id="' + it.id + '">' +
          '<span class="fresh ' + fresh + '" aria-hidden="true"></span>' +
          '<div class="grow"><div class="name">' + esc(it.name) + '</div>' +
          '<div class="badges">' + expiryBadge(it) + certaintyBadge(it) + (it.key ? '' : '<span class="badge">nincs receptben</span>') + byTag(it.by) + '</div></div>' +
          '<div class="qty"><button class="btn icon" data-act="minus" aria-label="kevesebb">−</button><b>' + qtyLabel(it) + '</b>' +
          '<button class="btn icon" data-act="plus" aria-label="több">+</button></div>' +
          '<button class="btn icon edit" data-act="edit" aria-label="szerkesztés">' + ICON.edit + '</button>' +
          '</div>';
      });
    });
    const waste = S.wasteThisMonth();
    if (waste.length) html += '<p class="small muted" style="text-align:center;margin-top:16px">Ebben a hónapban kidobva: ' + waste.length + ' tétel</p>';
    view.innerHTML = html;
    bindFridge();
  }

  function findIngByName(name) {
    const n = App.normalize(name);
    let ing = App.INGREDIENTS.find(function (i) { return App.normalize(i.name) === n; });
    if (!ing) {
      const c = App.classifyLine(name, S.get().aliases);
      if (c.kind === 'snack') return { snack: true };
      if (c.kind === 'item') ing = App.ingredientByKey(c.key);
    }
    return ing || null;
  }

  function bindFridge() {
    const useUrgent0 = document.getElementById('use-urgent');
    if (useUrgent0) useUrgent0.onclick = function () { ui.urgentFirst = true; ui.recipeMaxMissing = 2; ui.recipeMeal = 'mind'; ui.recipeMaxTime = 0; ui.recipeView = 'ajanlott'; go('receptek'); };
    bindFridgeRows();
  }
  // „Mit tettél be?” gyors felvétel – V6-tól a Mi van itthon? oldal tetején
  function addFormHtml() {
    return '<form id="add-form" class="card add-form2" autocomplete="off"><b class="af-title">Mit tettél be?</b>' +
      '<div class="sug-wrap"><input type="text" id="add-name" placeholder="pl. mozzarella, csirkemell, tej" required enterkeyhint="done"></div>' +
      '<div class="add-row"><input type="number" id="add-qty" value="1" min="0" step="any" inputmode="decimal" aria-label="mennyiség">' +
      '<select id="add-unit" aria-label="mértékegység">' + App.UNITS.map(function (u) { return '<option value="' + u.id + '">' + u.name + '</option>'; }).join('') + '</select>' +
      '<button class="btn primary" type="submit">Hozzáad</button></div></form>';
  }
  function bindAddForm(after) {
    const form = document.getElementById('add-form');
    attachSuggest(document.getElementById('add-name'), {
      products: true,
      filter: function (i) { return !i.staple || !S.get().staples[i.key]; },
      extra: function (i) {
        const have = S.get().items.filter(function (x) { return i.product ? x.productId === i.product.id : x.key === i.key && !x.productId; });
        return have.length ? 'van: ' + qtyLabel(have[0]) : '';
      },
      onPick: function (name) { presetUnit(name); document.getElementById('add-qty').select(); }
    });
    // beírt névhez a szokásos kiszerelés (pl. mozzarella → 125 g, tojás → 10 db)
    function presetUnit(name) {
      const prod = App.productByName(name);
      const ing = prod ? null : findIngByName(name);
      const d = prod ? { unit: prod.unit, amount: prod.amount } : ing && ing.key ? App.defaultUnit(ing.key) : null;
      if (!d) return;
      document.getElementById('add-unit').value = d.unit;
      document.getElementById('add-qty').value = d.amount;
    }
    document.getElementById('add-name').addEventListener('change', function (e) { presetUnit(e.target.value); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('add-name').value.trim();
      const qty = parseFloat(String(document.getElementById('add-qty').value).replace(',', '.')) || 1;
      const unit = document.getElementById('add-unit').value || 'db';
      if (!name) return;
      const prod = App.productByName(name);
      const ing = prod ? null : findIngByName(name);
      if (ing && ing.snack) { toast('Nasi nem kerül a hűtőbe'); return; }
      if (ing && ing.staple) { S.setStaple(ing.key, true); toast(ing.name + ': alapanyagként megjelölve'); render(); return; }
      S.addItem(prod ? { productId: prod.id, qty: qty, unit: unit } : ing ? { key: ing.key, qty: qty, unit: unit } : { name: name.charAt(0).toUpperCase() + name.slice(1), qty: qty, unit: unit });
      toast((prod ? prod.name : ing ? ing.name : name) + ' hozzáadva · ' + App.fmtAmount(qty, unit));
      render();
      document.getElementById('add-name').focus();
    });
  }
  function bindFridgeRows() {
    const demo = document.getElementById('demo-fill');
    if (demo) demo.addEventListener('click', function () {
      [['tojas', 6], ['tej', 1], ['krumpli', 1], ['hagyma', 2], ['kolbasz', 1], ['sajt', 1], ['tejfol', 1], ['paprika', 3], ['teszta', 1], ['csirkemell', 1]]
        .forEach(function (p) { S.addItem({ key: p[0], qty: p[1] }); });
      // pár tétel hamarabb lejár, hogy látszódjon a priorizálás
      S.get().items.forEach(function (it) {
        if (it.key === 'csirkemell') S.updateItem(it.id, { expiresAt: S.isoDate(new Date(Date.now() + 86400000)) });
        if (it.key === 'tejfol') S.updateItem(it.id, { expiresAt: S.isoDate(new Date(Date.now() + 2 * 86400000)) });
      });
      render();
    });
    view.querySelectorAll('.item').forEach(function (row) {
      const id = row.getAttribute('data-id');
      row.addEventListener('click', function (e) {
        // az ikon (svg/path) is lehet a target, ezért a legközelebbi gombot keressük
        const btn = e.target.closest ? e.target.closest('[data-act]') : null;
        const it = S.get().items.find(function (x) { return x.id === id; });
        if (!it) return;
        // a sor bármely részére koppintva (nem a +/− gombra) megnyílik a szerkesztés
        if (!btn && e.target.closest && e.target.closest('.qty')) return;
        const act = btn ? btn.getAttribute('data-act') : 'edit';
        const stp = App.qtyStep(it.qty, it.unit);
        if (act === 'plus') S.updateItem(id, { qty: Math.round((it.qty + stp) * 1000) / 1000 });
        if (act === 'minus') S.updateItem(id, { qty: Math.round((it.qty - (act === 'minus' && it.qty - stp <= 0 ? it.qty : Math.min(stp, it.qty))) * 1000) / 1000 });
        if (act === 'edit') return editItem(it);
        render();
      });
    });
  }

  function editItem(it) {
    openModal('<h2>' + esc(it.name) + '</h2>' +
      '<div class="stack">' +
      '<label class="small muted">Lejárat</label><input type="date" id="ed-exp" value="' + esc(it.expiresAt || '') + '">' +
      '<label class="small muted">Mennyiség</label><div class="add-row"><input type="number" id="ed-qty" min="0" step="any" inputmode="decimal" value="' + it.qty + '">' +
      '<select id="ed-unit" aria-label="mértékegység">' + App.UNITS.map(function (u) { return '<option value="' + u.id + '"' + ((it.unit || 'db') === u.id ? ' selected' : '') + '>' + u.name + '</option>'; }).join('') + '</select></div>' +
      '<div class="ed-acts">' +
      '<button class="btn" id="ed-ok">Megvan</button><button class="btn" id="ed-del">Elfogyott</button><button class="btn danger" id="ed-waste">' + App.ico('trash', 16) + ' Kidobtam</button></div>' +
      '<div class="row" style="margin-top:8px"><span class="grow"></span>' +
      '<button class="btn" id="ed-cancel">Mégse</button><button class="btn primary" id="ed-save">Mentés</button></div></div>');
    document.getElementById('ed-cancel').onclick = closeModal;
    document.getElementById('ed-ok').onclick = function () { S.confirmItem(it.id); closeModal(); toast('Megerősítve'); render(); };
    document.getElementById('ed-del').onclick = function () { S.removeItem(it.id); closeModal(); render(); };
    document.getElementById('ed-waste').onclick = function () { S.throwAway(it.id); closeModal(); toast('Feljegyeztem: kidobva'); render(); };
    document.getElementById('ed-save').onclick = function () {
      S.updateItem(it.id, { expiresAt: document.getElementById('ed-exp').value || null, qty: parseFloat(String(document.getElementById('ed-qty').value).replace(',', '.')) || 0, unit: document.getElementById('ed-unit').value });
      closeModal(); render();
    };
  }

  // ---------- Statisztika (V5) ----------
  // Költés-donut: kategóriánként fix szín (validált, színvak-biztos kategória-paletta), a jelmagyarázatban név + összeg + %
  const SPEND_COLORS = {
    light: ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#008a17', '#6a4ce2'],
    dark: ['#338ced', '#e76624', '#00a888', '#d28e05', '#e24d8b', '#0aac23', '#9887ef']
  };
  function spendColors() { return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? SPEND_COLORS.dark : SPEND_COLORS.light; }
  function donutSvg(segs, total) {
    const R = 70, C = 2 * Math.PI * R;
    let off = 0;
    const arcs = segs.map(function (sg) {
      const L = sg.v / total * C;
      const gap = segs.length > 1 ? 2 : 0; // 2px rés a szeletek között
      const a = '<circle class="dn-seg" data-tip="' + esc(sg.name + ': ' + App.fmtFt(sg.v) + ' · ' + Math.round(sg.v / total * 100) + '%') + '" cx="100" cy="100" r="' + R + '" fill="none" stroke="' + sg.c +
        '" stroke-width="26" stroke-dasharray="' + Math.max(L - gap, 0.5) + ' ' + C + '" stroke-dashoffset="' + (-off) + '" transform="rotate(-90 100 100)"/>';
      off += L; return a;
    }).join('');
    return '<svg viewBox="0 0 200 200" role="img" aria-label="Költés kategóriánként, összesen ' + App.fmtFt(total) + '">' + arcs +
      '<text x="100" y="97" text-anchor="middle" class="dn-total">' + App.fmtFt(App.roundFt(total)).replace(/\s*Ft$/, '') + '</text>' +
      '<text x="100" y="117" text-anchor="middle" class="dn-unit">forint</text></svg>';
  }
  function renderStats() {
    const st = S.get();
    const period = ui.statPeriod || 'honap';
    const today = S.isoDate(new Date());
    const x = App.statsFor(st, period, today);
    const label = period === 'ev' ? today.slice(0, 4) + '-ben' : 'ebben a hónapban';
    let html = '<div class="seg">' + [['honap', 'Ez a hónap'], ['ev', 'Idén']].map(function (p) {
      return '<button data-speriod="' + p[0] + '" class="' + (period === p[0] ? 'on' : '') + '">' + p[1] + '</button>';
    }).join('') + '</div>';
    // kiemelt számok
    html += '<div class="kpis">' +
      kpi(x.cooked, 'főzés', x.streak > 1 ? x.streak + ' hete egyfolytában' : (x.newOnes ? x.newOnes + ' új recept' : '')) +
      kpi(x.spend ? '~' + App.fmtFt(App.roundFt(x.spend)).replace(/\s*Ft$/, '') : '–', 'Ft költés', x.receipts ? x.receipts + ' blokkból' : 'még nincs blokk') +
      kpi(x.waste ? '~' + App.fmtFt(App.roundFt(x.wasteFt)).replace(/\s*Ft$/, '') : '0', 'Ft kidobva', x.waste ? x.waste + ' tétel' : 'semmi') + '</div>';
    // költés
    const cols = spendColors();
    const segs = App.SPEND_CATS.map(function (c, i) { return { id: c.id, name: c.name, v: x.cats[c.id] || 0, c: cols[i] }; }).filter(function (sg) { return sg.v > 0; });
    html += '<div class="card"><h3 style="margin-top:0">Mire ment a pénz ' + label + '?</h3>';
    if (segs.length) {
      html += '<div class="donut-wrap">' + donutSvg(segs, x.spend) + '<ul class="legend">' + segs.map(function (sg) {
        return '<li><i style="background:' + sg.c + '"></i><span>' + esc(sg.name) + '</span><span>' + App.fmtFt(sg.v) + ' · ' + Math.round(sg.v / x.spend * 100) + '%</span></li>';
      }).join('') + '</ul></div>' +
        '<p class="small muted" style="margin:8px 0 0">A beolvasott blokkok alapján. A nasi a hűtőbe nem kerül be, de a költésben benne van.' +
        (x.cats.nasi ? ' Nasira ment a ' + Math.round(x.cats.nasi / x.spend * 100) + '%.' : '') + '</p><div id="dn-tip" class="small" aria-live="polite"></div>';
    } else {
      html += '<p class="small muted" style="margin:0">Ha beolvasol egy blokkot, itt látod, mire megy el a pénz kategóriánként, a nasit is.</p>' +
        '<button class="btn block" data-goto="blokk" style="margin-top:10px">' + App.ico('receipt', 16) + ' Blokk beolvasása</button>';
    }
    html += '</div>';
    // főzés
    html += '<div class="card"><h3 style="margin-top:0">Főzés ' + label + '</h3>';
    if (x.cooked) {
      html += '<div class="stat-row"><span>Átlagos értékelés</span><b>' + (x.avgRating ? (x.avgRating >= 2.5 ? App.ico('heart', 15) : x.avgRating >= 1.5 ? App.ico('up', 15) : App.ico('down', 15)) + ' ' + x.avgRating.toFixed(1).replace('.', ',') + ' / 3' : '–') + '</b></div>' +
        '<div class="stat-row"><span>Átlagos adagár</span><b>~' + App.fmtFt(App.roundFt(x.avgCost)) + '</b></div>' +
        '<div class="stat-row"><span>Átlag fehérje adagonként</span><b>' + x.avgProtein + ' g</b></div>' +
        '<div class="stat-row"><span>Új receptek</span><b>' + x.newOnes + '</b></div>';
      if (x.top.length) html += '<div class="small muted" style="margin:12px 0 6px"><b>Kedvencek</b></div>' + x.top.map(function (t, i) {
        const r = App.RECIPES.find(function (q) { return q.id === t.id; });
        return '<div class="row top-rec recipe" data-id="' + t.id + '">' + '<span class="rank">' + (i + 1) + '</span>' + plate(r, 36) + '<span class="grow"><b>' + esc(r.name) + '</b></span><span class="small muted">' + t.count + '×</span></div>';
      }).join('');
      const cu = Object.keys(x.cuisines).sort(function (a, b) { return x.cuisines[b] - x.cuisines[a]; });
      const mx = x.cuisines[cu[0]];
      html += '<div class="small muted" style="margin:14px 0 6px"><b>Konyhák</b></div>' + cu.map(function (c) {
        const cc = cuisineOf(c);
        return '<div class="cu-bar"><span class="cu-name">' + cc.icon + ' ' + esc(cc.name) + '</span><span class="cu-track"><i style="width:' + Math.round(x.cuisines[c] / mx * 100) + '%"></i></span><span class="cu-n">' + x.cuisines[c] + '</span></div>';
      }).join('');
    } else {
      html += '<p class="small muted" style="margin:0">Ha egy receptet a Főzés módban végigfőzöl (vagy ott rögzíted), itt látod a kedvenceidet, a konyhákat és az átlagos adagárat.</p>';
    }
    html += '</div>';
    if (period === 'ev' && x.cooked) {
      html += '<div class="card year-card"><div class="kicker">Az éved a konyhában</div><h2>' + x.cooked + ' étel, ebből ' + x.newOnes + ' új</h2>' +
        (x.top[0] ? '<p style="margin:0">A legtöbbször: <b>' + esc(App.RECIPES.find(function (q) { return q.id === x.top[0].id; }).name) + '</b> (' + x.top[0].count + '×)</p>' : '') + '</div>';
    }
    view.innerHTML = html;
    view.querySelectorAll('[data-speriod]').forEach(function (b) { b.onclick = function () { ui.statPeriod = b.getAttribute('data-speriod'); render(); }; });
    view.querySelectorAll('.top-rec').forEach(function (c) { c.onclick = function () { showRecipe(c.getAttribute('data-id')); }; });
    // a donut szeletére koppintva / fölé víve kiírja a kategóriát
    const tip = document.getElementById('dn-tip');
    view.querySelectorAll('.dn-seg').forEach(function (c) {
      const show = function () { if (tip) tip.textContent = c.getAttribute('data-tip'); view.querySelectorAll('.dn-seg').forEach(function (o) { o.classList.toggle('dim', o !== c); }); };
      c.addEventListener('mouseenter', show); c.addEventListener('click', show);
    });
    function kpi(v, l, sub) { return '<div class="kpi"><b>' + v + '</b><span>' + l + '</span>' + (sub ? '<small>' + sub + '</small>' : '') + '</div>'; }
  }

  // ---------- V6: vonalas ikonok (emojik helyett) ----------
  function lic(d, w) { return '<svg class="lic" viewBox="0 0 24 24" width="' + (w || 24) + '" height="' + (w || 24) + '" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
  const LICON = {
    list: lic('<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>'),
    receipt: lic('<path d="M6 3h12v18l-2-1.5L14 21l-2-1.5L10 21l-2-1.5L6 21z"/><path d="M9 8h6M9 12h6M9 16h3"/>'),
    jar: lic('<path d="M8 3h8v3H8z"/><path d="M7 6h10l1 3v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9z"/><path d="M6 12h12"/>'),
    fridge: lic('<rect x="5" y="2.5" width="14" height="19" rx="2"/><path d="M5 9h14M8 5.5v1.5M8 12v3"/>')
  };
  // rajzolt hűtő: a polcokon annyi „termék”, amennyi tényleg bent van; nyitáskor kitárul az ajtó
  const FR_COL = { tejtermek: '#e9f1fb', hus: '#e07a5f', zoldseg: '#7db35a', gyumolcs: '#f2a65a', pekaru: '#c8955a', kamra: '#e8c66a', fuszer: '#b9a37a', egyeb: '#9fb3c8' };
  function fridgeSvg(items) {
    const shelves = [[60, 34], [86, 34], [112, 34], [136, 30]];
    const slots = [];
    shelves.forEach(function (sh) { for (let x = 0; x < 6; x++) slots.push([22 + x * 13, sh[0]]); });
    const shown = items.slice(0, slots.length);
    const goods = shown.map(function (it, i) {
      const p = slots[i], c = FR_COL[it.cat] || FR_COL.egyeb, h = 9 + (hashStr(it.id || String(i)) % 9), k = hashStr((it.name || '') + i) % 3;
      const y = p[1] - h;
      const shape = k === 0 ? '<rect x="' + (p[0] - 4.5) + '" y="' + y + '" width="9" height="' + h + '" rx="2"/>' :
        k === 1 ? '<rect x="' + (p[0] - 3.5) + '" y="' + y + '" width="7" height="' + h + '" rx="3.5"/>' :
        '<ellipse cx="' + p[0] + '" cy="' + (p[1] - 4.5) + '" rx="5" ry="4.5"/>';
      return '<g class="fg" style="--d:' + (i * 30) + 'ms" fill="' + c + '" stroke="rgba(14,37,64,.25)" stroke-width=".6">' + shape + '</g>';
    }).join('');
    return '<svg class="fridge-svg" viewBox="0 0 120 160" role="img" aria-label="Hűtő, ' + items.length + ' tétellel">' +
      '<rect x="8" y="4" width="104" height="152" rx="12" class="fr-body"/>' +
      '<rect x="14" y="10" width="92" height="30" rx="6" class="fr-in"/>' +
      '<rect x="14" y="44" width="92" height="106" rx="6" class="fr-in"/>' +
      shelves.map(function (sh) { return '<line x1="16" x2="104" y1="' + sh[0] + '" y2="' + sh[0] + '" class="fr-shelf"/>'; }).join('') +
      goods +
      '<g class="fr-door"><rect x="14" y="44" width="92" height="106" rx="6"/><line x1="96" x2="96" y1="70" y2="96" class="fr-handle"/></g>' +
      '<line x1="96" x2="96" y1="18" y2="32" class="fr-handle"/></svg>';
  }

  // ---------- Mi van itthon? (V5.2) ----------
  function qtyLabel(it) { return App.fmtAmount ? App.fmtAmount(it.qty, it.unit) : String(it.qty); }
  function renderProducts() {
    const st = S.get();
    const byProd = {};
    st.items.forEach(function (it) { if (it.productId) byProd[it.productId] = it; });
    const total = App.PRODUCTS.length, haveN = Object.keys(byProd).length;
    if (!ui.prodOpen) ui.prodOpen = {};
    view.innerHTML = addFormHtml() + '<div class="card spice-head"><div class="row" style="align-items:baseline"><b class="grow">Vagy pipáld ki a listán</b>' +
      '<span class="spice-count"><b id="pr-n">' + haveN + '</b> termék</span></div>' +
      '<p class="small muted" style="margin:6px 0 10px">A pipával a szokásos kiszerelés kerül a hűtőbe (pl. mozzarella 125 g). A mennyiségre koppintva átírhatod. Fűszereket a Fűszereim oldalon találsz.</p>' +
      '<input type="search" class="search" id="pr-q" enterkeyhint="search" placeholder="Keresés (pl. feta, lazac, passata)" value="' + esc(ui.prodSearch || '') + '"></div>' +
      '<div id="pr-list"></div>';
    function listHtml() {
      const q = App.normalize(ui.prodSearch || '').trim();
      const fresh = S.get();
      const bp = {}; fresh.items.forEach(function (it) { if (it.productId) bp[it.productId] = it; });
      let h = '';
      App.PRODUCT_GROUPS.forEach(function (g) {
        const list = App.PRODUCTS.filter(function (p) { return p.g === g.id && (!q || App.normalize(p.name).indexOf(q) !== -1); });
        if (!list.length) return;
        const n = list.filter(function (p) { return bp[p.id]; }).length;
        const open = q || ui.prodOpen[g.id];
        h += '<details class="pgroup" data-pg="' + g.id + '"' + (open ? ' open' : '') + '><summary><span class="pg-ico">' + g.icon + '</span><span class="grow">' + esc(g.name) + '</span>' +
          '<span class="pg-n' + (n ? ' on' : '') + '">' + n + '/' + list.length + '</span><span class="pg-chev" aria-hidden="true">›</span></summary><div class="plist">' +
          list.map(function (p) {
            const it = bp[p.id];
            return '<div class="prow' + (it ? ' on' : '') + '"><button class="pcheck" data-prod="' + p.id + '" role="checkbox" aria-checked="' + !!it + '"><span class="box" aria-hidden="true"></span><span class="pname">' + esc(p.name) + '</span></button>' +
              (it ? '<button class="pqty" data-pedit="' + it.id + '">' + esc(qtyLabel(it)) + '</button>' : '<span class="pdef small muted">' + esc(App.fmtAmount(p.amount, p.unit)) + '</span>') + '</div>';
          }).join('') + '</div></details>';
      });
      return h || '<div class="empty"><p>Nincs ilyen termék a listán. A Hűtő oldalon beírva bármit felvehetsz.</p></div>';
    }
    function draw() {
      document.getElementById('pr-list').innerHTML = listHtml();
      document.getElementById('pr-n').textContent = S.get().items.filter(function (x) { return x.productId; }).length;
      view.querySelectorAll('.pgroup').forEach(function (d) { d.addEventListener('toggle', function () { if (!ui.prodSearch) ui.prodOpen[d.getAttribute('data-pg')] = d.open; }); });
      view.querySelectorAll('[data-prod]').forEach(function (b) {
        b.onclick = function () {
          const id = b.getAttribute('data-prod');
          const on = b.getAttribute('aria-checked') !== 'true';
          S.setProduct(id, on);
          if (on) { const p = App.productById(id); toast(p.name + ' · ' + App.fmtAmount(p.amount, p.unit)); }
          draw();
        };
      });
      view.querySelectorAll('[data-pedit]').forEach(function (b) {
        b.onclick = function () { const it = S.get().items.find(function (x) { return x.id === b.getAttribute('data-pedit'); }); if (it) editItem(it); };
      });
    }
    draw();
    bindAddForm();
    const q = document.getElementById('pr-q');
    q.oninput = function () { ui.prodSearch = q.value; draw(); };
    void total; void st;
  }

  // ---------- Fűszereim (V4.2) ----------
  function renderSpices() {
    S.initSpices();
    const st = S.get();
    const have = st.spices || {};
    const q = App.normalize(ui.spiceSearch || '');
    const custom = Object.keys(have).filter(function (id) { return id.indexOf('c:') === 0; });
    const total = App.SPICES.length + custom.length;
    let html = '<div class="card spice-head"><div class="row" style="align-items:baseline"><b class="grow">Ami itthon van</b>' +
      '<span class="spice-count"><b>' + Object.keys(have).length + '</b> / ' + total + '</span></div>' +
      '<div class="bar" style="margin:8px 0 10px"><i style="width:' + Math.round(Object.keys(have).length / Math.max(1, total) * 100) + '%"></i></div>' +
      '<p class="small muted" style="margin:0 0 10px">Koppints arra, ami megvan. A receptajánló a só, bors, pirospaprika és a szárított fűszerek alapján tudja, mit nem kell venned.</p>' +
      '<input type="search" class="search" id="sp-q" enterkeyhint="search" placeholder="Fűszer keresése" value="' + esc(ui.spiceSearch || '') + '"></div>' +
      (App.SPICE_CUISINES ? '<div class="seg" id="sp-view">' + [['tipus', 'Típus szerint'], ['konyha', 'Konyhák szerint']].map(function (x) {
        return '<button data-spview="' + x[0] + '" class="' + ((ui.spiceView || 'tipus') === x[0] ? 'on' : '') + '">' + x[1] + '</button>';
      }).join('') + '</div>' : '') +
      '<div id="sp-list">' + spiceListHtml() + '</div>' +
      '<form id="sp-add" class="card row" autocomplete="off" style="gap:8px"><input class="grow" type="text" id="sp-name" placeholder="Más fűszer, ami nincs a listán" required>' +
      '<button class="btn primary" type="submit">Hozzáad</button></form>';
    view.innerHTML = html;
    function spiceListHtml() {
      const qq = App.normalize(ui.spiceSearch || '');
      const match = function (name) { return !qq || App.normalize(name).indexOf(qq) !== -1; };
      let h = '';
      const chip = function (x) { return '<button class="chip spice' + (have[x.id] ? ' on' : '') + '" data-spice="' + x.id + '" aria-pressed="' + !!have[x.id] + '">' + (have[x.id] ? '✓ ' : '') + esc(x.name) + '</button>'; };
      // V6: konyhák szerint – ugyanaz a fűszer több konyhánál is szerepelhet, a pipa közös
      if (ui.spiceView === 'konyha' && App.SPICE_CUISINES) {
        const byId = {}; App.SPICES.forEach(function (x) { byId[x.id] = x; });
        App.SPICE_CUISINES.forEach(function (c) {
          const list = c.spices.map(function (id) { return byId[id]; }).filter(function (x) { return x && (match(x.name) || match(c.name)); });
          if (!list.length) return;
          const n = c.spices.filter(function (id) { return have[id]; }).length;
          h += '<div class="cat-title">' + c.flag + ' ' + esc(c.name) + ' <span class="muted">' + n + '/' + c.spices.length + '</span></div><div class="chips spice-chips">' + list.map(chip).join('') + '</div>';
        });
        return h || '<div class="empty"><p>Nincs ilyen a listán. Lent felveheted sajátként.</p></div>';
      }
      App.SPICE_GROUPS.forEach(function (g) {
        const list = App.SPICES.filter(function (x) { return x.g === g.id && match(x.name); });
        if (!list.length) return;
        const n = list.filter(function (x) { return have[x.id]; }).length;
        h += '<div class="cat-title">' + g.icon + ' ' + esc(g.name) + ' <span class="muted">' + n + '/' + list.length + '</span></div><div class="chips spice-chips">' +
          list.map(function (x) { return '<button class="chip spice' + (have[x.id] ? ' on' : '') + '" data-spice="' + x.id + '" aria-pressed="' + !!have[x.id] + '">' + (have[x.id] ? '✓ ' : '') + esc(x.name) + '</button>'; }).join('') + '</div>';
      });
      const cl = custom.filter(function (id) { return match(id.slice(2)); });
      if (cl.length) h += '<div class="cat-title">' + App.ico('pencil', 15) + ' Saját</div><div class="chips spice-chips">' + cl.map(function (id) {
        return '<button class="chip spice on" data-spice="' + esc(id) + '">✓ ' + esc(id.slice(2)) + '</button>';
      }).join('') + '</div>';
      return h || '<div class="empty"><p>Nincs ilyen a listán. Lent felveheted sajátként.</p></div>';
    }
    function bindChips() {
      view.querySelectorAll('[data-spice]').forEach(function (b) {
        b.onclick = function () {
          const id = b.getAttribute('data-spice');
          const on = !have[id];
          S.setSpice(id, on);
          if (id.indexOf('c:') === 0 && !on) { renderSpices(); return; }
          b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
          b.textContent = (on ? '✓ ' : '') + (App.SPICES.find(function (x) { return x.id === id; }) || { name: id.slice(2) }).name;
          // ugyanaz a fűszer több helyen is lehet (konyhák szerint): mindet frissítjük
          view.querySelectorAll('[data-spice="' + id + '"]').forEach(function (o) {
            if (o === b) return;
            o.classList.toggle('on', on); o.setAttribute('aria-pressed', on); o.textContent = b.textContent;
          });
          const cnt = view.querySelector('.spice-count b'); if (cnt) cnt.textContent = Object.keys(S.get().spices).length;
          const bar = view.querySelector('.spice-head .bar i'); if (bar) bar.style.width = Math.round(Object.keys(S.get().spices).length / Math.max(1, total) * 100) + '%';
        };
      });
    }
    bindChips();
    view.querySelectorAll('[data-spview]').forEach(function (b) {
      b.onclick = function () {
        ui.spiceView = b.getAttribute('data-spview');
        view.querySelectorAll('[data-spview]').forEach(function (x) { x.classList.toggle('on', x === b); });
        document.getElementById('sp-list').innerHTML = spiceListHtml(); bindChips();
      };
    });
    const sq = document.getElementById('sp-q');
    sq.oninput = function () { ui.spiceSearch = sq.value; document.getElementById('sp-list').innerHTML = spiceListHtml(); bindChips(); };
    document.getElementById('sp-add').onsubmit = function (e) {
      e.preventDefault();
      const v = document.getElementById('sp-name').value.trim();
      if (!v) return;
      const known = App.SPICES.find(function (x) { return App.normalize(x.name) === App.normalize(v); });
      S.setSpice(known ? known.id : 'c:' + v.charAt(0).toUpperCase() + v.slice(1), true);
      ui.spiceSearch = '';
      toast(v + ' hozzáadva');
      renderSpices();
    };
  }

  // ---------- Blokk ----------
  const SAMPLE = 'LIDL Magyarország Bt.\nTEJ UHT 2,8% 1L        329 A\n2 x 329\nTOJÁS M 10DB           899 A\nBURGONYA 2KG           649 A\nCSIRKEMELL FILÉ        1 899 A\nPILOS TEJFÖL 20%       399 A\nTEJCSOKOLÁDÉ 100G      449 C\nCHIPS SÓS 150G         599 C\nVÖRÖSHAGYMA            299 A\nBETÉTDÍJ               50 E\nMOSÓGÉL 1L             1 999 C\nCSEMEGE UBORKA ÜV      499 A\nÖSSZESEN              9 120\nBANKKÁRTYA            9 120';

  function renderReceipt() {
    const r = ui.receipt;
    let html = '<div class="card stack">' +
      '<p class="small muted" style="margin:0">Fotózd le a blokkot (Lidl, Aldi, Spar…), vagy másold be a szövegét. A nasit és a nem élelmiszert automatikusan kihagyom.</p>' +
      '<div class="row wrap">' +
      '<select id="rc-store" style="width:auto"><option>Lidl</option><option>Aldi</option><option>Spar</option><option>Egyéb</option></select>' +
      '<label class="btn primary" style="display:inline-block">' + App.ico('camera', 16) + ' Fotó<input type="file" id="rc-photo" accept="image/*" hidden></label>' +
      '<button class="btn" id="rc-sample">Minta blokk</button>' +
      '</div>' +
      '<div id="rc-progress" class="progress"></div>' +
      '<textarea id="rc-text" placeholder="Ide jön a blokk szövege (fotóból automatikusan, vagy beillesztve)…">' + esc(r ? r.text : '') + '</textarea>' +
      '<button class="btn primary block" id="rc-parse">Feldolgozás</button>' +
      '</div>';

    if (r && r.lines) html += reviewHtml(r.lines);
    view.innerHTML = html;
    if (r && r.store) document.getElementById('rc-store').value = r.store;
    bindReceipt();
  }

  function ingSelect(sel) {
    let o = '<option value="skip"' + (sel ? '' : ' selected') + '>— kihagyom —</option>';
    App.CATEGORIES.forEach(function (c) {
      const list = App.INGREDIENTS.filter(function (i) { return i.cat === c.id; });
      if (!list.length) return;
      o += '<optgroup label="' + esc(c.name) + '">' + list.map(function (i) {
        return '<option value="' + i.key + '"' + (sel === i.key ? ' selected' : '') + '>' + esc(i.name) + '</option>';
      }).join('') + '</optgroup>';
    });
    return '<select data-role="key">' + o + '</select>';
  }

  function reviewHtml(lines) {
    const keep = lines.map(function (l, i) { return [l, i]; }).filter(function (p) { return p[0].kind === 'item' || p[0].kind === 'unknown'; });
    const skipped = lines.filter(function (l) { return l.kind !== 'item' && l.kind !== 'unknown'; });
    const label = { snack: 'nasi', nonfood: 'nem élelmiszer / összesítő', noise: 'fejléc / egyéb', skip: 'korábban kihagytad' };
    let h = '<div class="card"><h2>Ellenőrzés</h2>' +
      '<p class="small muted" style="margin:0 0 4px">' + keep.filter(function (p) { return p[0].kind === 'item'; }).length + ' tételt felismertem' +
      (keep.some(function (p) { return p[0].kind === 'unknown'; }) ? ', az ismeretleneknél válaszd ki, mi az (megjegyzem legközelebbre).' : '.') + '</p>';
    if (!keep.length) h += '<p class="muted">Nem találtam élelmiszer-tételt.</p>';
    keep.forEach(function (p) {
      const l = p[0];
      h += '<div class="rline" data-idx="' + p[1] + '">' +
        '<div class="raw">' + esc(l.raw) + (l.kind === 'unknown' ? ' <span class="badge soon">ismeretlen</span>' : '') + (l.learned ? ' <span class="badge ok">tanult</span>' : '') + '</div>' +
        '<div class="ctrl">' + ingSelect(l.key) + '<input type="number" min="1" data-role="qty" value="' + l.qty + '" aria-label="darab"></div>' +
        '</div>';
    });
    if (skipped.length) {
      h += '<details><summary>Kihagyott sorok (' + skipped.length + ')</summary><ul class="small muted">' +
        skipped.map(function (l) { return '<li>' + esc(l.raw) + ' — <i>' + label[l.kind] + '</i></li>'; }).join('') + '</ul></details>';
    }
    h += '<button class="btn primary block" id="rc-commit" style="margin-top:10px"' + (keep.length ? '' : ' disabled') + '>Hűtőbe teszem</button></div>';
    return h;
  }

  function bindReceipt() {
    const text = document.getElementById('rc-text');
    const store = document.getElementById('rc-store');
    const prog = document.getElementById('rc-progress');
    const STATUS = { 'loading tesseract core': 'OCR betöltése', 'initializing tesseract': 'OCR indítása', 'loading language traineddata': 'Magyar nyelvi adatok letöltése', 'initializing api': 'Előkészítés', 'recognizing text': 'Szöveg felismerése' };

    document.getElementById('rc-sample').onclick = function () { text.value = SAMPLE; store.value = 'Lidl'; };
    document.getElementById('rc-photo').onchange = function (e) {
      const f = e.target.files && e.target.files[0];
      e.target.value = ''; // ugyanaz a kép újra kiválasztható legyen
      if (!f) return;
      const storeName = store.value;
      prog.textContent = 'Kép feldolgozása…';
      App.ocrImage(f, function (status, p) {
        const pg = document.getElementById('rc-progress');
        if (pg) pg.textContent = (STATUS[status] || status) + (p ? ' ' + Math.round(p * 100) + '%' : '');
      }).then(function (t) {
        // ha közben másik fülre léptél, az eredmény megmarad, de nem rántunk vissza
        ui.receipt = { store: storeName, text: t, lines: App.parseReceipt(t, S.get().aliases) };
        if (ui.tab === 'blokk') { renderReceipt(); scrollToReview(); }
        else toast('A blokk beolvasva, a Hűtő → Blokk beolvasása alatt nézheted át');
      }).catch(function (err) {
        const pg = document.getElementById('rc-progress');
        if (pg) pg.textContent = err.message + ' A blokk szövegét be is másolhatod kézzel.';
      });
    };
    function scrollToReview() {
      const rv = view.querySelector('.card:nth-of-type(2)');
      if (rv) rv.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    function parse() {
      ui.receipt = { store: store.value, text: text.value, lines: App.parseReceipt(text.value, S.get().aliases) };
      renderReceipt();
      scrollToReview();
    }
    document.getElementById('rc-parse').onclick = parse;

    const commit = document.getElementById('rc-commit');
    if (commit) commit.onclick = function () {
      const lines = ui.receipt.lines;
      let added = 0;
      const chosen = {};
      view.querySelectorAll('.rline').forEach(function (row) {
        const l = lines[parseInt(row.getAttribute('data-idx'), 10)];
        const key = row.querySelector('[data-role=key]').value;
        chosen[parseInt(row.getAttribute('data-idx'), 10)] = key;
        const qty = parseInt(row.querySelector('[data-role=qty]').value, 10) || 1;
        // tanulás: ha a felismerés eltér attól, amit a felhasználó választott
        if (l.lk && (l.kind === 'unknown' || key !== (l.key || 'skip'))) S.learnAlias(l.lk, key);
        if (key !== 'skip') {
          S.addItem({ key: key, qty: qty, source: 'blokk' }); added++;
          // V4: a blokk ára lesz az alapanyag ára a költségbecslésben
          if (App.priceFromReceiptLine) {
            const unitKg = App.PRICES[key] && App.PRICES[key][0] === 'kg';
            if (l.perKg && unitKg) S.setPrice(key, l.perKg, 'blokk');
            else {
              const pr = App.priceFromReceiptLine({ raw: l.raw, qty: qty });
              if (pr && pr.perKg && unitKg) S.setPrice(key, pr.perKg, 'blokk');
              else if (pr && pr.perKgSized && unitKg) S.setPrice(key, pr.perKgSized, 'blokk');
              else if (pr && pr.perDb && !unitKg) S.setPrice(key, pr.perDb, 'blokk');
              else if (pr && pr.pack) S.setPrice(key, App.perUnitFromPack(key, pr.pack), 'blokk');
            }
          }
        }
      });
      S.logReceipt(ui.receipt.store, added, App.receiptSpend ? App.receiptSpend(lines, chosen) : null);
      ui.receipt = null;
      toast(added + ' tétel a hűtőben');
      go('huto');
    };
  }

  // ---------- Receptek (V1) ----------
  // V7.1: ebéd és vacsora egy kategória (Főétel)
  const MEALS = [['mind', 'Mind'], ['fo', 'Főétel'], ['reggeli', 'Reggeli'], ['desszert', 'Desszert']];
  function mealOk(r, m) { return m === 'mind' || (m === 'fo' ? r.meal.indexOf('ebed') !== -1 || r.meal.indexOf('vacsora') !== -1 : r.meal.indexOf(m) !== -1); }

  function cuisineOf(id) { return App.CUISINES.find(function (c) { return c.id === id; }) || App.CUISINES[0]; }
  // V6: a konyhák helyett térkép (világ → kontinens → ország); a magyar gyűjtemények külön chipek
  const COLLECTIONS = [{ id: 'mind', name: 'Világ konyhái', icon: App.ico('globe', 15) }, { id: 'anya', name: 'Anya receptjei', icon: App.ico('heart', 15) }, { id: 'radnoti', name: 'Radnóti, nagy adag', short: 'Radnóti', icon: App.ico('pot', 15) }];
  function cuisineChips() {
    return '<div class="chips scroll">' + COLLECTIONS.map(function (c) {
      return '<button class="chip' + (ui.recipeCuisine === c.id ? ' on' : '') + '" data-cuisine="' + c.id + '">' + c.icon + ' ' + esc(c.name) + '</button>';
    }).join('') + '</div>';
  }
  function countryOf(r) { return App.recipeCountry ? App.recipeCountry(r) : 'HU'; }
  function ctryInfo(code) { return (App.WORLD && App.WORLD.c[code]) || { n: code, f: '🏳️', k: null }; }
  function regionOk(r) {
    if (ui.recipeCuisine !== 'mind' || (!ui.rCont && !ui.rCtry)) return true;
    const code = countryOf(r);
    if (ui.rCtry) return code === ui.rCtry;
    return ctryInfo(code).k === ui.rCont;
  }
  // a térkép számai: a többi szűrő (étkezés, olcsó, keresés) után, a régió nélkül
  function regionCounts(list) {
    const out = { cont: {}, ctry: {}, all: list.length };
    list.forEach(function (r) {
      const code = countryOf(r), k = ctryInfo(code).k;
      out.ctry[code] = (out.ctry[code] || 0) + 1;
      if (k) out.cont[k] = (out.cont[k] || 0) + 1;
    });
    return out;
  }
  // kivágás: a kiválasztott kontinens recept-országai köré, kb. 2,2 : 1 arányban
  const RMAP_A = 2.2;
  // V7.2: a lenyitott térkép kitölti a képernyőt; kontinensnél és országnál a doboz arányához igazodva közelít rá
  function rmapAspect() {
    const el = document.getElementById('rmap-svg');
    const w = el && el.clientWidth, h = el && el.clientHeight;
    return w && h ? w / h : RMAP_A;
  }
  function rmapBox() {
    const W = App.WORLD;
    if (!ui.rCont || !W.k[ui.rCont]) return [0, 6, 360, 360 / RMAP_A];
    const A = rmapAspect();
    const kb = W.k[ui.rCont].b;
    let b = kb, padW = 1.12, padH = 1.12;
    const c = ui.rCtry && W.c[ui.rCtry];
    if (c && c.b) {
      // ország: köré közelít, de a szomszédok is látszanak (legalább a kontinens ~40%-a)
      const cw = Math.max(c.b[2] - c.b[0], 3), ch = Math.max(c.b[3] - c.b[1], 3);
      const mw = Math.max(cw * 2.6, (kb[2] - kb[0]) * 0.4), mh = Math.max(ch * 2.6, (kb[3] - kb[1]) * 0.4);
      const cx0 = (c.b[0] + c.b[2]) / 2, cy0 = (c.b[1] + c.b[3]) / 2;
      b = [cx0 - mw / 2, cy0 - mh / 2, cx0 + mw / 2, cy0 + mh / 2]; padW = padH = 1;
    }
    let w = (b[2] - b[0]) * padW, h = (b[3] - b[1]) * padH;
    if (w / h < A) w = h * A; else h = w / A;
    const cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2;
    return [cx - w / 2, cy - h / 2, w, h];
  }
  const RMAP_LABEL = { EU: [190, 30], AF: [200, 90], AS: [286, 44], NA: [82, 36], SA: [122, 108] };
  function rmapInner(counts) {
    const W = App.WORLD, box = rmapBox();
    let h = '<path class="land" d="' + W.land + '"/>';
    if (!ui.rCont) {
      (App.CONTINENT_ORDER || Object.keys(W.k)).forEach(function (k) {
        if (!W.k[k]) return;
        h += '<path class="cont c-' + k + (counts.cont[k] ? '' : ' empty') + '" data-cont="' + k + '" d="' + W.k[k].d + '"><title>' + esc(W.k[k].n) + '</title></path>';
      });
      // V7.4: világnézetben is látszik, mely országokból van recept (minél több, annál erősebb)
      Object.keys(counts.ctry).forEach(function (c) {
        if (!W.c[c] || !W.c[c].d) return;
        const n = counts.ctry[c], lv = n >= 20 ? 3 : n >= 8 ? 2 : 1;
        h += '<path class="rc-w l' + lv + '" d="' + W.c[c].d + '"/>';
      });
      (App.CONTINENT_ORDER || Object.keys(W.k)).forEach(function (k) {
        if (!W.k[k] || !counts.cont[k]) return;
        const b = W.k[k].b, a = RMAP_LABEL[k], x = a ? a[0] : (b[0] + b[2]) / 2, y = a ? a[1] : (b[1] + b[3]) / 2;
        const lt = W.k[k].n.split(' ')[0] + ' · ' + counts.cont[k], lw = lt.length * 4.3 + 10;
        h += '<g class="clabel" data-cont="' + k + '" transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"><rect x="' + (-lw / 2).toFixed(1) + '" y="-7.5" width="' + lw.toFixed(1) + '" height="15" rx="7.5"/>' +
          '<text y="2.6" text-anchor="middle">' + esc(W.k[k].n.split(' ')[0]) + ' · ' + counts.cont[k] + '</text></g>';
      });
    } else {
      h += '<path class="cont-bg" d="' + W.k[ui.rCont].d + '"/>';
      const codes = Object.keys(W.c).filter(function (c) { return W.c[c].k === ui.rCont && counts.ctry[c]; });
      // V7.5: a receptes országok a saját zászlójuk színeivel kitöltve; a kiválasztott kiemelve, a többi halványabb
      h += '<defs><linearGradient id="fl-gloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient>' + codes.map(flagPattern).join('') + '</defs>';
      codes.forEach(function (c) {
        const fl = App.CTRY_INFO && App.CTRY_INFO[c];
        h += '<path class="rc' + (fl ? ' flag' : '') + (ui.rCtry === c ? ' on' : ui.rCtry ? ' dim' : '') + '" data-ctry="' + c + '"' + (fl ? ' style="fill:url(#fl-' + c + ')"' : '') +
          ' d="' + W.c[c].d + '"><title>' + esc(W.c[c].n) + '</title></path>';
      });
      if (ui.rCtry && W.c[ui.rCtry]) {
        const fs = box[2] / 30, p = W.c[ui.rCtry].c, nm = W.c[ui.rCtry].n, lw = nm.length * fs * 0.58 + fs * 1.4;
        h += '<g class="rname" transform="translate(' + p[0] + ' ' + p[1] + ')"><rect x="' + (-lw / 2).toFixed(2) + '" y="' + (-fs * 0.85).toFixed(2) + '" width="' + lw.toFixed(2) + '" height="' + (fs * 1.7).toFixed(2) + '" rx="' + (fs * 0.85).toFixed(2) + '"/>' +
          '<text y="' + (fs * 0.36).toFixed(2) + '" font-size="' + fs.toFixed(2) + '" text-anchor="middle">' + esc(nm) + '</text></g>';
      }
    }
    return h;
  }
  // V7.7: a minta az ország saját befoglaló dobozához igazodik (objectBoundingBox), így nem csúszik és nem ismétlődik;
  // a címer csak kis korong, fölötte enyhe fényes réteg, hogy ne legyen rikító
  function flagPattern(c) {
    const fl = App.CTRY_INFO && App.CTRY_INFO[c] && App.CTRY_INFO[c].fl, b = App.WORLD.c[c].b;
    if (!fl) return '';
    const n = fl.c.length;
    let s = '<pattern id="fl-' + c + '" patternUnits="objectBoundingBox" patternContentUnits="objectBoundingBox" width="1" height="1">';
    fl.c.forEach(function (col, i) {
      s += fl.t === 'v' ? '<rect x="' + (i / n).toFixed(4) + '" y="0" width="' + (1 / n + .002).toFixed(4) + '" height="1" fill="' + col + '"/>'
        : '<rect x="0" y="' + (i / n).toFixed(4) + '" width="1" height="' + (1 / n + .002).toFixed(4) + '" fill="' + col + '"/>';
    });
    if (fl.d) {
      // a címer egy kis négyzetben (0..1), az ország arányaihoz igazítva, hogy kör maradjon a kör
      const w = b ? Math.max(b[2] - b[0], .5) : 1, hh = b ? Math.max(b[3] - b[1], .5) : 1, S = Math.min(w, hh) * (c === 'JP' || c === 'KR' ? .34 : .26);
      const sx = S / w, sy = S / hh, bg = fl.c[0];
      const STAR = 'M.5 .08L.62 .38L.94 .38L.68 .58L.78 .9L.5 .7L.22 .9L.32 .58L.06 .38L.38 .38Z';
      const shape = {
        CN: '<path d="' + STAR + '" fill="' + fl.d + '"/>', VN: '<path d="' + STAR + '" fill="' + fl.d + '"/>',
        MA: '<path d="' + STAR + '" fill="none" stroke="' + fl.d + '" stroke-width=".08" stroke-linejoin="round"/>',
        CH: '<path d="M.38 .12h.24v.26h.26v.24h-.26v.26h-.24v-.26h-.26v-.24h.26z" fill="' + fl.d + '"/>',
        BR: '<path d="M.5 .1L.95 .5L.5 .9L.05 .5Z" fill="' + fl.d + '"/><circle cx=".5" cy=".5" r=".2" fill="#002776"/>',
        TR: '<circle cx=".44" cy=".5" r=".32" fill="' + fl.d + '"/><circle cx=".52" cy=".5" r=".26" fill="' + bg + '"/><path d="M.84 .5l-.16 .06l.1-.14v.16l-.1-.14z" fill="' + fl.d + '"/>',
        TN: '<circle cx=".5" cy=".5" r=".42" fill="' + fl.d + '"/><circle cx=".46" cy=".5" r=".26" fill="' + bg + '"/><circle cx=".52" cy=".5" r=".2" fill="' + fl.d + '"/>',
        LB: '<path d="M.5 .12L.78 .78H.22Z" fill="' + fl.d + '"/><rect x=".46" y=".74" width=".08" height=".16" fill="#8B5A2B"/>'
      }[c] || '<circle cx=".5" cy=".5" r=".42" fill="' + fl.d + '"/>';
      s += '<g transform="translate(' + (.5 - sx / 2).toFixed(4) + ' ' + (.5 - sy / 2).toFixed(4) + ') scale(' + sx.toFixed(4) + ' ' + sy.toFixed(4) + ')">' + shape + '</g>';
    }
    return s + '<rect width="1" height="1" fill="url(#fl-gloss)"/></pattern>';
  }
  // V7.5: kontinensnél és országnál pillek helyett pár mondat a konyháról
  function rmapInfo(counts) {
    const W = App.WORLD;
    if (ui.rCtry) {
      const ci = App.CTRY_INFO && App.CTRY_INFO[ui.rCtry];
      return '<p class="rm-desc">' + esc(ci ? ci.d : '') + '</p>';
    }
    const n = Object.keys(W.c).filter(function (c) { return W.c[c].k === ui.rCont && counts.ctry[c]; }).length;
    return '<p class="rm-desc">' + esc((App.CONT_INFO || {})[ui.rCont] || '') + '</p><p class="rm-hint">' + App.ico('pin', 14) + ' Koppints egy országra a térképen · ' + n + ' ország</p>';
  }
  function rmapChips(counts) {
    const W = App.WORLD;
    if (!ui.rCont) {
      // V7.2: világnézetben nagy, könnyen eltalálható kontinens-csempék a térkép alatt
      return (App.CONTINENT_ORDER || Object.keys(W.k)).filter(function (k) { return W.k[k] && counts.cont[k]; }).map(function (k) {
        const top = Object.keys(counts.ctry).filter(function (c) { return W.c[c] && W.c[c].k === k; }).sort(function (a, b) { return counts.ctry[b] - counts.ctry[a]; });
        return '<button class="rm-tile" data-cont="' + k + '"><span class="rm-ti">' + ((App.CONTINENT_ICON || {})[k] || '') + '</span><b>' + esc(W.k[k].n) + '</b><span class="count">' + counts.cont[k] + ' recept · ' + top.length + ' ország</span>' +
          '<span class="rm-flags">' + top.slice(0, 5).map(function (c) { return '<i title="' + esc(W.c[c].n) + '">' + W.c[c].f + '</i>'; }).join('') + (top.length > 5 ? '<i class="more">+' + (top.length - 5) + '</i>' : '') + '</span></button>';
      }).join('');
    }
    return rmapInfo(counts);
  }
  function rmapTitle(counts) {
    const W = App.WORLD;
    // V7.5: kontinensnél és országnál csak egy vissza nyíl (ország → kontinens → világ)
    const back = ui.rCont ? '<button class="rm-back" id="rmap-back" type="button" aria-label="' + (ui.rCtry ? 'Vissza: ' + esc(W.k[ui.rCont].n) : 'Vissza a világtérképre') + '">' + App.ico('chevLeft', 18) + '</button>' : '';
    if (ui.rCtry) return back + '<span class="grow"><b>' + ctryInfo(ui.rCtry).f + ' ' + esc(ctryInfo(ui.rCtry).n) + '</b> · ' + (counts.ctry[ui.rCtry] || 0) + ' recept</span>';
    if (ui.rCont) return back + '<span class="grow"><b>' + esc(W.k[ui.rCont].n) + '</b> · ' + (counts.cont[ui.rCont] || 0) + ' recept</span>';
    return '<b>Merre főzzünk?</b> <span class="muted">Koppints egy kontinensre</span>';
  }
  // V7.12: az Összes nézetben a térkép mindig nyitva, „Honnan?” lenyitó nélkül (inline); az Ajánlottban lenyitható marad
  function regionMapHtml(counts, inline) {
    if (!App.WORLD || !App.WORLD.k || ui.recipeCuisine !== 'mind') return '';
    const open = ui.rMapOpen || ui.rCont || ui.rCtry;
    const card = '<div class="card r-mapcard ' + (ui.rCont ? 'rm-zoom' : 'rm-world') + '" id="rmap"><div class="r-maphead small" id="rmap-head">' + rmapTitle(counts) + '</div>' +
      '<div class="r-map"><svg id="rmap-svg" viewBox="' + rmapBox().map(function (v) { return v.toFixed(1); }).join(' ') + '" preserveAspectRatio="xMidYMid meet">' + rmapInner(counts) + '</svg></div>' +
      '<div class="' + (ui.rCont ? 'rm-info' : 'rm-tiles') + '" id="rmap-chips">' + rmapChips(counts) + '</div>' +
      '<button class="btn primary block rm-cta" id="rmap-cta" type="button"' + (ui.rCont ? '' : ' hidden') + '>' + rmapCta(counts) + '</button></div>';
    if (inline) return '<div class="r-mapwrap rm-inline" id="rmap-wrap">' + card + '</div>';
    return '<details class="r-mapwrap" id="rmap-wrap"' + (open ? ' open' : '') + '><summary>' + App.ico('globe', 16) + '<span class="grow">Honnan? <b id="rmap-label">' + rmapLabel() + '</b></span><span class="muted small">térkép</span></summary>' +
      card + '</details>';
  }
  function rmapLabel() {
    return ui.rCtry ? ctryInfo(ui.rCtry).f + ' ' + esc(ctryInfo(ui.rCtry).n) : ui.rCont && App.WORLD.k[ui.rCont] ? esc(App.WORLD.k[ui.rCont].n) : 'az egész világ';
  }
  function rmapCta(counts) {
    const n = ui.rCtry ? counts.ctry[ui.rCtry] || 0 : ui.rCont ? counts.cont[ui.rCont] || 0 : counts.all;
    return 'Mutasd a ' + n + ' receptet ' + App.ico('chevDown', 16);
  }
  let rmapAnim = null;
  function animateRmap(svg, to, dur) {
    const from = svg.getAttribute('viewBox').split(' ').map(Number);
    if (rmapAnim) cancelAnimationFrame(rmapAnim);
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!dur || reduce) { svg.setAttribute('viewBox', to.join(' ')); return; }
    const t0 = performance.now();
    function step(t) {
      const k = Math.min(1, (t - t0) / dur), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      svg.setAttribute('viewBox', from.map(function (v, i) { return (v + (to[i] - v) * e).toFixed(2); }).join(' '));
      rmapAnim = k < 1 ? requestAnimationFrame(step) : null;
    }
    rmapAnim = requestAnimationFrame(step);
  }
  // kontinens / ország kiválasztása: a térkép rárepül, a lista frissül (az oldal nem villan)
  function setRegion(cont, ctry) {
    ui.rCont = cont || null; ui.rCtry = ctry || null;
    const wrap = document.getElementById('rmap');
    if (!wrap || ui.recipeView !== 'osszes') { render(); return; }
    const counts = regionCounts(baseRecipeList(true).map(function (x) { return x.s.recipe; }));
    const svg = document.getElementById('rmap-svg');
    wrap.classList.toggle('rm-zoom', !!ui.rCont); wrap.classList.toggle('rm-world', !ui.rCont);
    const chips = document.getElementById('rmap-chips');
    chips.className = ui.rCont ? 'rm-info' : 'rm-tiles';
    chips.innerHTML = rmapChips(counts);
    const on = chips.querySelector('.chip.on');
    if (on) chips.scrollLeft = on.offsetLeft - chips.offsetLeft - (chips.clientWidth - on.offsetWidth) / 2;
    document.getElementById('rmap-head').innerHTML = rmapTitle(counts);
    const cta = document.getElementById('rmap-cta'); cta.hidden = !ui.rCont; cta.innerHTML = rmapCta(counts);
    const lab = document.getElementById('rmap-label'); if (lab) lab.innerHTML = rmapLabel();
    const to = rmapBox(); // a doboz új méretével (világ → kontinens: magasabb lesz)
    svg.innerHTML = rmapInner(counts);
    animateRmap(svg, to, 650);
    // V7.12: kontinensre koppintva a mindig nyitott térkép a képernyő tetejére gördül, és kitölti
    if (ui.rCont && document.querySelector('.rm-inline')) setTimeout(rmapToTop, 30);
    const res = document.getElementById('r-results');
    if (res) { res.innerHTML = allRecipesHtml(S.haveKeys(), S.get().items.filter(function (it) { return it.key; }).length); bindRecipes(res); }
    const dr = view.querySelector('.dish-rail-wrap');
    if (dr) { const tmp = document.createElement('div'); tmp.innerHTML = dishRailHtml(); dr.replaceWith(tmp.firstChild); view.querySelectorAll('[data-dish]').forEach(function (b) { b.onclick = function () { const id = b.getAttribute('data-dish'); ui.recipeDish = ui.recipeDish === id && id !== 'mind' ? 'mind' : id; const y = scrollY; render(); scrollTo(0, y); }; }); }
  }
  // a lenyitott térkép a képernyő tetejére gördül, és kitölti azt (feljebb görgetve ott a többi szűrő)
  function rmapToTop() {
    const w = document.getElementById('rmap-wrap'); if (!w) return;
    const top = document.querySelector('.topbar');
    window.scrollTo({ top: w.getBoundingClientRect().top + scrollY - (top ? top.offsetHeight : 0) - 6, behavior: 'smooth' });
  }
  // koppintás a térképen: ha nem pont egy országra esik, a legközelebbi receptes ország (apró országokat se kelljen vakon keresni)
  function rmapNearest(e, svg) {
    const W = App.WORLD; if (!ui.rCont || !svg.getScreenCTM) return null;
    const m = svg.getScreenCTM(); if (!m) return null;
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const p = pt.matrixTransform(m.inverse());
    const box = svg.getAttribute('viewBox').split(' ').map(Number);
    let best = null, bd = Infinity;
    svg.querySelectorAll('.rc[data-ctry]').forEach(function (el) {
      const c = W.c[el.getAttribute('data-ctry')]; if (!c) return;
      const d = Math.hypot(c.c[0] - p.x, c.c[1] - p.y);
      if (d < bd) { bd = d; best = el.getAttribute('data-ctry'); }
    });
    return bd < box[2] * 0.14 ? best : null;
  }
  function bindRegionMap() {
    const wrap = document.getElementById('rmap'); if (!wrap) return;
    const svg = document.getElementById('rmap-svg');
    if (ui.rCont) svg.setAttribute('viewBox', rmapBox().map(function (v) { return v.toFixed(2); }).join(' '));
    wrap.onclick = function (e) {
      if (e.target.closest('#rmap-back')) { setRegion(ui.rCtry ? ui.rCont : null, null); return; }
      if (e.target.closest('#rmap-cta')) {
        const res = document.getElementById('r-results'), top = document.querySelector('.topbar');
        if (res) window.scrollTo({ top: res.getBoundingClientRect().top + scrollY - (top ? top.offsetHeight : 0) - 8, behavior: 'smooth' });
        return;
      }
      let code = null;
      const c = e.target.closest('[data-ctry]');
      if (c) code = c.getAttribute('data-ctry');
      else if (e.target.closest('#rmap-svg') && !e.target.closest('[data-cont]')) code = rmapNearest(e, svg);
      if (code) { setRegion(ctryInfo(code).k, ui.rCtry === code ? null : code); return; }
      const k = e.target.closest('[data-cont]');
      if (k && !(k.classList && k.classList.contains('empty'))) setRegion(k.getAttribute('data-cont') || null, null);
    };
    const mw = document.getElementById('rmap-wrap');
    if (mw) mw.addEventListener('toggle', function () { if (mw.open) { if (ui.rCont) svg.setAttribute('viewBox', rmapBox().map(function (v) { return v.toFixed(2); }).join(' ')); setTimeout(rmapToTop, 30); } });
  }
  function anyaIntro() {
    const n = App.RECIPES.filter(function (r) { return r.cuisine === 'anya'; }).length;
    return '<div class="card anya-intro"><div class="big">' + App.ico('heart', 30) + '</div><div><b>Anya receptjei</b>' +
      '<div class="small muted">' + n + ' recept anya blogjáról, az ő fotóival és megjegyzéseivel.</div></div></div>';
  }
  function anyaCatChips() {
    return '<div class="chips scroll">' + [{ id: 'mind', name: 'Mind', icon: App.ico('heart', 15) }].concat(App.ANYA_CATS || []).map(function (c) {
      return '<button class="chip' + (ui.anyaCat === c.id ? ' on' : '') + '" data-acat="' + c.id + '">' + c.icon + ' ' + esc(c.name) + '</button>';
    }).join('') + '</div>';
  }
  // V5.6: egyszerűbb szűrősor – étkezés és sorrend legördülőben, mellette az Olcsó kapcsoló
  function mealChips(noDessert, withSort) {
    const meal = '<label class="sel"><span>Étkezés</span><select id="r-meal">' + MEALS.filter(function (m) { return !noDessert || m[0] !== 'desszert'; }).map(function (m) {
      return '<option value="' + m[0] + '"' + (ui.recipeMeal === m[0] ? ' selected' : '') + '>' + m[1] + '</option>';
    }).join('') + '</select></label>';
    const sort = withSort ? '<label class="sel"><span>Sorrend</span><select id="r-sortsel">' + RSORTS.map(function (o) {
      return '<option value="' + o[0] + '"' + ((ui.recipeSort || 'vegyes') === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
    }).join('') + '</select></label>' : '';
    // V7.12: az Olcsó kapcsoló helyén a gyűjtemény legördülő (Világ konyhái / Anya receptjei / Radnóti); a chip-sor kikerült
    const coll = '<label class="sel"><span>Receptek</span><select id="r-coll">' + COLLECTIONS.map(function (c) {
      return '<option value="' + c.id + '"' + (ui.recipeCuisine === c.id ? ' selected' : '') + '>' + esc(c.short || c.name) + '</option>';
    }).join('') + '</select></label>';
    return '<div class="r-tools">' + meal + sort + coll + '</div>';
  }

  // Összes recept: a térkép szerinti régió, országok szerint csoportosítva (V6)
  // Anya receptjei kiválasztva → az ő 10 alkategóriája szerint szűrhető és csoportosított
  function baseRecipeList(noScore, noDish) {
    const anya = ui.recipeCuisine === 'anya';
    const st = S.get();
    const q = App.normalize(ui.recipeSearch || '');
    const have = S.haveKeys();
    return App.RECIPES
      .filter(function (r) { return ui.recipeCuisine === 'mind' || r.cuisine === ui.recipeCuisine; })
      .filter(function (r) { return !anya || ui.anyaCat === 'mind' || r.acat === ui.anyaCat; })
      .filter(function (r) { return (anya && ui.recipeMeal === 'desszert') || mealOk(r, ui.recipeMeal); })
      .filter(function (r) { return !q || App.normalize(r.name + ' ' + (r.desc || '') + ' ' + ctryInfo(countryOf(r)).n).indexOf(q) !== -1; })
      .filter(function (r) { return !ui.recipeCheap || costPerServing(r) <= CHEAP; })
      .filter(function (r) { return noDish || !ui.recipeDish || ui.recipeDish === 'mind' || App.dishType(r).id === ui.recipeDish; })
      .map(function (r) { return { s: noScore ? { recipe: r } : App.scoreRecipe(r, have, S.daysLeft), allow: App.recipeAllowed(r, st.profile, {}) }; })
      .filter(function (x) { return x.allow.ok || x.allow.reason === 'nem szereted'; });
  }
  // V5.5: ételtípus-választó – ikonos csempék vízszintes sávban, darabszámmal
  function dishRailHtml() {
    if (!App.DISH_TYPES) return '';
    const counts = {}; let all = 0;
    baseRecipeList(true, true).filter(function (x) { return regionOk(x.s.recipe); }).forEach(function (x) { const t = App.dishType(x.s.recipe).id; counts[t] = (counts[t] || 0) + 1; all++; });
    const cur = ui.recipeDish || 'mind';
    const tile = function (id, name, icon, n) {
      return '<button class="dish-tile' + (cur === id ? ' on' : '') + '" data-dish="' + id + '" aria-pressed="' + (cur === id) + '"><span class="dt-ico">' + App.ico(icon, 24) + '</span>' +
        '<span class="dt-name">' + esc(name) + '</span><span class="dt-n">' + n + '</span></button>';
    };
    return '<div class="dish-rail-wrap"><div class="small muted dish-q">Milyen ételt ennél?</div><div class="dish-rail" role="group" aria-label="Ételtípus">' +
      tile('mind', 'Mind', 'cutlery', all) +
      App.DISH_TYPES.filter(function (t) { return counts[t.id]; }).map(function (t) { return tile(t.id, t.name, t.icon, counts[t.id]); }).join('') + '</div></div>';
  }
  function rcardHtml(x) {
    const s = x.s, r = s.recipe;
    const code = countryOf(r), ci = ctryInfo(code);
    return '<div class="card recipe rcard" data-id="' + r.id + '">' + plate(r, 64) +
      '<div class="rbody"><div class="rhead"><h3>' + esc(r.name) + '</h3>' +
      cartBtn(r, s.missing) + '</div>' +
      (r.desc ? '<div class="small muted desc">' + esc(r.desc) + '</div>' : '') +
      '<div class="meta small muted">' + (ui.rCtry || ui.recipeCuisine !== 'mind' || ui.recipeView === 'osszes' ? '' : '<span class="m" title="' + esc(ci.n) + '">' + ci.f + '</span>') + metaHtml(r) +
      (App.isHard(r) ? '<span class="badge">haladó</span>' : '') +
      (!x.allow.ok ? '<span class="badge soon">nem szereted</span>' : '') + '</div></div></div>';
  }
  const RSORTS = [['vegyes', 'Vegyes'], ['hiany', 'Legkevesebb hiányzik'], ['gyors', 'Leggyorsabb'], ['abc', 'ABC']];
  function allRecipesHtml(have, fridgeCount) {
    const anya = ui.recipeCuisine === 'anya';
    const q = App.normalize(ui.recipeSearch || '');
    const base = baseRecipeList();
    const list = base.filter(function (x) { return regionOk(x.s.recipe); });
    let html = '';
    // ha az étkezés / olcsó / keresés / alkategória szűrő elrejt recepteket, mondjuk meg, és egy gombbal törölhető
    const filtered = ui.recipeMeal !== 'mind' || ui.recipeCheap || q || (ui.recipeDish && ui.recipeDish !== 'mind') || (anya && ui.anyaCat !== 'mind');
    const total = App.RECIPES.filter(function (r) { return (ui.recipeCuisine === 'mind' || r.cuisine === ui.recipeCuisine) && regionOk(r); }).length;
    const clear = filtered && list.length < total
      ? '<p class="small" style="margin:0 0 8px">' + total + ' receptből ' + list.length + ' látszik a szűrők miatt' + (ui.recipeCheap ? ' (Olcsó bekapcsolva)' : '') +
        ' · <button class="chip on" data-clearf="1" style="padding:2px 10px">Szűrők törlése</button></p>' : '';
    if (!list.length) return html + clear + '<div class="empty"><div class="big">' + App.ico('question', 40) + '</div><p>Nincs ilyen recept.</p></div>';
    html += clear || ('<p class="small muted" style="margin:0 0 8px">' + list.length + ' recept</p>');
    // sorrend: vegyes (naponta más), ami a hűtőből a legkevesebb hiánnyal megvan, leggyorsabb, ABC
    const sort = ui.recipeSort || 'vegyes';
    if (sort === 'hiany' && !fridgeCount) html += '<p class="small muted" style="margin:0 0 8px">A hűtőd üres, ezért most nincs mihez mérni. Tegyél bele valamit, és elöl lesznek azok, amikhez a legkevesebb hiányzik.</p>';
    const byName = function (a, b) { return a.s.recipe.name.localeCompare(b.s.recipe.name, 'hu'); };
    const day = new Date().toISOString().slice(0, 10);
    const mix = function (r) { let h = 2166136261; const s = r.id + day; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
    const sorter = sort === 'hiany' ? function (a, b) { return (a.s.missing.length - b.s.missing.length) || ((b.s.fridgeUsed || 0) - (a.s.fridgeUsed || 0)) || byName(a, b); }
      : sort === 'gyors' ? function (a, b) { return (a.s.recipe.time || 999) - (b.s.recipe.time || 999) || byName(a, b); }
      : sort === 'abc' ? byName
      : function (a, b) { return mix(a.s.recipe) - mix(b.s.recipe); };
    // csoportok: Anya → alkategóriák; Radnóti → egy lista; Magyarország → gyűjtemények; egy ország → egy lista; különben országok
    let groups;
    if (anya) groups = App.ANYA_CATS.map(function (c) { return { title: c.name, icon: c.icon, items: list.filter(function (x) { return x.s.recipe.acat === c.id; }) }; });
    else if (ui.recipeCuisine !== 'mind') groups = [{ title: '', items: list }];
    else if (ui.rCtry === 'HU') groups = App.CUISINES.map(function (c) { return { title: c.name, icon: c.icon, items: list.filter(function (x) { return x.s.recipe.cuisine === c.id; }) }; });
    else if (ui.rCtry) groups = [{ title: '', items: list }];
    else {
      const by = {};
      list.forEach(function (x) { const c = countryOf(x.s.recipe); (by[c] = by[c] || []).push(x); });
      groups = Object.keys(by).sort(function (a, b) { return (a === 'HU' ? -1 : b === 'HU' ? 1 : 0) || by[b].length - by[a].length || ctryInfo(a).n.localeCompare(ctryInfo(b).n, 'hu'); })
        .map(function (c) { return { title: ctryInfo(c).n, icon: ctryInfo(c).f, items: by[c] }; });
    }
    const parts = [];
    groups.forEach(function (g) {
      if (!g.items.length) return;
      // V7.5: az ikon lehet SVG is, ezt nem escape-eljük (korábban szövegként jelent meg)
      if (g.title) parts.push('<div class="cat-title">' + (g.icon ? '<span class="ct-ico">' + g.icon + '</span>' : '') + esc(g.title) + ' <span class="ct-n">' + g.items.length + '</span></div>');
      g.items.sort(sorter).forEach(function (x) { parts.push(rcardHtml(x)); });
    });
    return html + pagedHtml(parts);
  }
  // V6.1: hosszú receptlistából egyszerre csak egy adag kerül az oldalra, a többi görgetéskor jön
  // (346 kártya egyszerre ~19 ezer elem és 1700 rajz volt: telefonon akadt, néha kidobta a böngésző)
  const R_PAGE = 24;
  let rRest = [];
  function pagedHtml(parts) {
    let n = 0, i = 0;
    for (; i < parts.length && n < R_PAGE; i++) if (parts[i].indexOf('class="cat-title"') < 0) n++;
    rRest = parts.slice(i);
    return parts.slice(0, i).join('') + (rRest.length ? '<div class="r-more" id="r-more"><button class="btn" type="button">Még ' + Math.min(R_PAGE, rRest.filter(function (x) { return x.indexOf('class="cat-title"') < 0; }).length) + ' recept</button></div>' : '');
  }
  let rObs = null;
  function armRMore() {
    if (rObs) { rObs.disconnect(); rObs = null; }
    const el = document.getElementById('r-more'); if (!el) return;
    const more = function () {
      const sen = document.getElementById('r-more'); if (!sen || !rRest.length) return;
      const box = document.createElement('div'); box.className = 'r-chunk';
      const html = pagedHtml(rRest);
      box.innerHTML = html.replace(/<div class="r-more"[\s\S]*$/, '');
      sen.parentNode.insertBefore(box, sen);
      bindRecipes(box);
      if (rRest.length) sen.querySelector('button').textContent = 'Még ' + Math.min(R_PAGE, rRest.filter(function (x) { return x.indexOf('class="cat-title"') < 0; }).length) + ' recept';
      else { sen.remove(); if (rObs) { rObs.disconnect(); rObs = null; } }
      if (rObs && rRest.length) { rObs.unobserve(sen); rObs.observe(sen); } // ha még látszik, jöjjön a következő adag is
    };
    el.querySelector('button').onclick = more;
    if ('IntersectionObserver' in window) {
      rObs = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) setTimeout(more, 0); }, { rootMargin: '600px 0px' });
      rObs.observe(el);
    }
  }

  function renderRecipes() {
    const have = S.haveKeys();
    const fridgeCount = S.get().items.filter(function (it) { return it.key; }).length;
    const seg = '<div class="seg">' + [['osszes', 'Összes'], ['ajanlott', 'Ajánlott'], ['korabbi', 'Korábbiak'], ['kivansag', 'Kívánság']].map(function (x) {
      return '<button data-rview="' + x[0] + '" class="' + (ui.recipeView === x[0] ? 'on' : '') + '">' + x[1] + '</button>';
    }).join('') + '</div>';
    if (ui.recipeView === 'korabbi' || ui.recipeView === 'kivansag') {
      view.innerHTML = seg + (ui.recipeView === 'korabbi' ? historyHtml() : wishHtml());
      bindRecipes();
      bindWish();
      return;
    }
    if (ui.recipeView === 'osszes') {
      const anya = ui.recipeCuisine === 'anya';
      // V7.12: egy szűrősor (étkezés, sorrend, gyűjtemény), alatta rögtön a térkép; nincs gyűjtemény- és ételtípus-chipsor
      ui.recipeDish = 'mind'; ui.recipeCheap = false;
      view.innerHTML = seg + mealChips(anya, true) + (anya ? anyaIntro() + anyaCatChips() : '') +
        regionMapHtml(regionCounts(baseRecipeList(true).map(function (x) { return x.s.recipe; })), true) +
        '<div id="r-results">' + allRecipesHtml(have, fridgeCount) + '</div>';
      bindRegionMap();
      view.querySelectorAll('[data-acat]').forEach(function (b) { b.onclick = function () { ui.anyaCat = b.getAttribute('data-acat'); render(); }; });
      bindRecipes();
      // V7.2: a kereső egyelőre kikerült (Daniel kérése); a térkép és a szűrők maradnak
      return;
    }
    ui.recipeCheap = false;
    let html = seg + mealChips() + regionMapHtml(regionCounts(App.RECIPES.filter(function (r) { return ui.recipeCuisine === 'mind' || r.cuisine === ui.recipeCuisine; }))) +
      '<div class="chips">' +
      [[0, 'Csak ami megvan'], [1, 'Max 1 hiányzik'], [2, 'Max 2 hiányzik']].map(function (m) {
        return '<button class="chip' + (ui.recipeMaxMissing === m[0] ? ' on' : '') + '" data-miss="' + m[0] + '">' + m[1] + '</button>';
      }).join('') +
      '<button class="chip' + (ui.recipeMaxTime === 30 ? ' on' : '') + '" data-time="30">' + App.ico('timer', 15) + ' 30 perc alatt</button>' +
      '<button class="chip' + (ui.urgentFirst ? ' on' : '') + '" data-urgent="1">' + App.ico('alert', 15) + ' Lejárók előre</button>' +
      '</div>';

    if (!fridgeCount) {
      view.innerHTML = html + '<div class="empty"><div class="big">' + App.ico('pan', 40) + '</div><p>Előbb tegyél valamit a hűtőbe, és ajánlok belőle receptet.</p>' +
        '<button class="btn primary" data-goto="huto">Hűtő megnyitása</button></div>';
      bindRecipes();
      bindRegionMap();
      return;
    }

    const list = App.recommend(have, S.daysLeft, { meal: ui.recipeMeal, maxMissing: ui.recipeMaxMissing, maxTime: ui.recipeMaxTime, urgentFirst: ui.urgentFirst, profile: S.get().profile, cuisine: ui.recipeCuisine })
      .filter(function (s) { return (!ui.recipeCheap || costPerServing(s.recipe) <= CHEAP) && regionOk(s.recipe); });
    if (!list.length) {
      html += '<div class="empty"><div class="big">' + App.ico('question', 40) + '</div><p>Ezekkel a szűrőkkel nincs találat.</p><p class="small">Próbáld a „Max 2 hiányzik” szűrőt, vagy tölts fel több alapanyagot.</p></div>';
    }
    const rparts = [];
    list.forEach(function (s) {
      let html = '';
      const r = s.recipe;
      const pct = Math.round(s.coverage * 100);
      html += '<div class="card recipe rcard" data-id="' + r.id + '">' + plate(r, 64) +
        '<div class="rbody"><div class="rhead"><h3>' + esc(r.name) + '</h3>' +
        cartBtn(r, s.missing) + '</div>' +
        '<div class="bar" title="' + pct + '% megvan"><i style="width:' + pct + '%"></i></div>' +
        '<div class="meta small muted">' + metaHtml(r) +
        (App.isHard(r) ? '<span class="badge">haladó</span>' : '') +
        (s.urgent.length ? '<span class="badge expired">felhasználja: ' + s.urgent.map(function (u) { return esc(ingName(u.key)).toLowerCase(); }).join(', ') + '</span>' : '') + '</div>' +
        (s.missing.length ? '<div class="small" style="margin-top:6px">Hiányzik: <b>' + s.missing.map(function (k) { return esc(recipeIngName(k)); }).join(', ') + '</b></div>' : '') +
        '</div></div>';
      rparts.push(html);
    });
    view.innerHTML = html + pagedHtml(rparts);
    bindRecipes();
    bindRegionMap();
  }

  function bindRecipes(root) {
    if (root) {
      root.querySelectorAll('[data-clearf]').forEach(function (b) { b.onclick = function () { ui.recipeCheap = false; ui.recipeMeal = 'mind'; ui.recipeDish = 'mind'; ui.recipeSearch = ''; ui.anyaCat = 'mind'; render(); }; });
      root.querySelectorAll('.recipe').forEach(function (c) { c.onclick = function () { showRecipe(c.getAttribute('data-id')); }; });
      root.querySelectorAll('[data-rsort]').forEach(function (b) { b.onclick = function () { ui.recipeSort = b.getAttribute('data-rsort'); render(); }; });
      bindCart(root);
      if (root.id === 'r-results' || root.querySelector('#r-more')) armRMore();
      return;
    }
    armRMore();
    view.querySelectorAll('[data-rsort]').forEach(function (b) { b.onclick = function () { ui.recipeSort = b.getAttribute('data-rsort'); render(); }; });
    view.querySelectorAll('[data-rview]').forEach(function (b) { b.onclick = function () { ui.recipeView = b.getAttribute('data-rview'); render(); }; });
    view.querySelectorAll('[data-meal]').forEach(function (b) { b.onclick = function () { ui.recipeMeal = b.getAttribute('data-meal'); render(); }; });
    const rm = document.getElementById('r-meal'); if (rm) rm.onchange = function () { ui.recipeMeal = rm.value; render(); };
    const rs = document.getElementById('r-sortsel'); if (rs) rs.onchange = function () { ui.recipeSort = rs.value; render(); };
    const rc = document.getElementById('r-coll'); if (rc) rc.onchange = function () { ui.recipeCuisine = rc.value; render(); };
    const mw = document.getElementById('rmap-wrap'); if (mw) mw.ontoggle = function () { ui.rMapOpen = mw.open; };
    view.querySelectorAll('[data-cuisine]').forEach(function (b) { b.onclick = function () { ui.recipeCuisine = b.getAttribute('data-cuisine'); render(); }; });
    view.querySelectorAll('[data-miss]').forEach(function (b) { b.onclick = function () { ui.recipeMaxMissing = parseInt(b.getAttribute('data-miss'), 10); render(); }; });
    view.querySelectorAll('[data-time]').forEach(function (b) { b.onclick = function () { ui.recipeMaxTime = ui.recipeMaxTime ? 0 : 30; render(); }; });
    view.querySelectorAll('[data-urgent]').forEach(function (b) { b.onclick = function () { ui.urgentFirst = !ui.urgentFirst; render(); }; });
    view.querySelectorAll('[data-cheap]').forEach(function (b) { b.onclick = function () { ui.recipeCheap = !ui.recipeCheap; render(); }; });
    view.querySelectorAll('[data-dish]').forEach(function (b) { b.onclick = function () { const id = b.getAttribute('data-dish'); ui.recipeDish = ui.recipeDish === id && id !== 'mind' ? 'mind' : id; const y = scrollY; render(); scrollTo(0, y); }; });
    view.querySelectorAll('[data-clearf]').forEach(function (b) { b.onclick = function () { ui.recipeCheap = false; ui.recipeMeal = 'mind'; ui.recipeDish = 'mind'; ui.recipeSearch = ''; ui.anyaCat = 'mind'; render(); }; });
    view.querySelectorAll('.recipe').forEach(function (c) { c.onclick = function () { showRecipe(c.getAttribute('data-id')); }; });
    bindCart(view);
  }


  // ---------- Recept részletei ----------
  function showRecipe(id, keepScroll) {
    const st = S.get();
    const r = App.RECIPES.find(function (x) { return x.id === id; });
    const have = S.haveKeys();
    const s = App.scoreRecipe(r, have, S.daysLeft);
    const allow = App.recipeAllowed(r, st.profile, { forOthers: ui.forOthers });
    const stat = S.recipeStats()[r.id];
    const beginner = st.profile.skill === 'kezdo';
    // adagszám: receptenként megjegyezzük, amíg az app nyitva van
    const srv0 = ui.servings[r.id] || App.defaultServings(r, { forOthers: ui.forOthers, guests: ui.guests });
    // az adagállító és a hozzávalólista: −/+ nyomásra csak ez a blokk cserélődik (nem villan a recept)
    function ingsBlock(srv) {
    const factor = srv / r.servings;
    // V7.12: rácsos sor (jel · név · mennyiség); a hosszú mennyiség a név alá kerül, nem nyomja össze a sort.
    // Ami hiányzik, de már a bevásárlólistán van, kosár jelet kap az x helyett.
    const ings = r.ing.map(function (i) {
      const ok = !!have[i.k];
      const listed = !ok && onList(i.k);
      const cls = ok ? 'ok' : listed ? 'listed' : (i.opt ? 'opt' : 'no');
      const mark = ok ? App.ico('check', 16) : listed ? App.ico('cart', 15) : i.opt ? '<i class="ing-dot"></i>' : App.ico('x', 15);
      const it = st.items.find(function (x) { return x.key === i.k; });
      const unsure = it && S.certainty(it) === 'bizonytalan';
      const amt = App.scaleAmount(i.a, factor);
      return '<li class="ing-row' + (String(amt).length > 14 ? ' long' : '') + '"><span class="ing-mark ' + cls + '" title="' + (ok ? 'megvan' : listed ? 'a bevásárlólistán' : i.opt ? 'elhagyható' : 'hiányzik') + '">' + mark + '</span><span class="ing-name">' + esc(recipeIngName(i.k)) +
        (i.opt ? ' <span class="small muted">(elhagyható)</span>' : '') + (unsure ? ' <span class="badge soon">megvan még?</span>' : '') +
        '</span><span class="ing-amt">' + esc(amt) + '</span></li>';
    }).join('');
    return '<div class="row srv" style="gap:8px;align-items:center;margin:4px 0 6px">' +
      '<span class="grow"><b>Adag</b></span>' + // V7.3: nincs „eredeti N adagos”, a sor nem ugrál
      '<button class="btn" id="srv-minus" aria-label="Kevesebb adag" style="padding:4px 14px"' + (srv <= 1 ? ' disabled' : '') + '>−</button>' +
      '<b id="srv-n" style="min-width:52px;text-align:center">' + srv + ' fő</b>' +
      '<button class="btn" id="srv-plus" aria-label="Több adag" style="padding:4px 14px"' + (srv >= 30 ? ' disabled' : '') + '>+</button></div>' +
      '<ul class="ing-list">' + ings + '</ul>' + costLine(srv);
    }
    // V4: a recept becsült ára az adott adagszámra
    function costLine(srv) {
      const c = App.recipeCost(r, srv, { prices: st.prices });
      return '<p class="small muted" style="margin:6px 0 0">' + App.ico('coins', 14) + ' Becsült ár ' + srv + ' főre: <b>~' + App.fmtFt(App.roundFt(c.total)) + '</b> (~' +
        App.fmtFt(App.roundFt(c.perServing)) + '/adag)' + (c.ownPrices ? ', ' + c.ownPrices + ' hozzávaló a blokkjaid áraival' : ', becsült bolti árakkal') + '.</p>';
    }
    function listBtnHtml() {
      const all = s.missing.every(onList), names = s.missing.map(recipeIngName).map(esc).join(', ');
      return all
        ? '<button class="rv-listbtn on" id="rv-list" aria-label="A hiányzók a listán, koppints a visszavonáshoz">' + App.ico('check', 18) + '<span><b>A listán van</b><small>' + names + '</small></span><i class="rv-lx">' + App.ico('x', 16) + '</i></button>'
        : '<button class="rv-listbtn" id="rv-list">' + App.ico('cart', 18) + '<span><b>' + s.missing.length + ' hiányzó a listára</b><small>' + names + '</small></span><i class="rv-lx">' + App.ico('plus', 16) + '</i></button>';
    }
    function bindServings(srv) {
      function set(n) {
        ui.servings[r.id] = n;
        document.getElementById('rv-ings').innerHTML = ingsBlock(n);
        bindServings(n);
      }
      document.getElementById('srv-minus').onclick = function () { set(Math.max(1, srv - 1)); };
      document.getElementById('srv-plus').onclick = function () { set(Math.min(30, srv + 1)); };
    }
    // V7.13: Részletes kapcsoló – ha a receptnek van részletes leírása, a lépések helyén az jön (ugyanannyi lépés);
    // az állása közös a főzés móddal, kezdő szinten alapból bekapcsolva
    const detSteps = App.detailedSteps ? App.detailedSteps(r) : null;
    function stepsHtml() {
      const on = !!detSteps && App.cookDetailOn(beginner);
      // egy magyarázat receptenként csak egyszer jelenjen meg (az első lépésnél, ahol előkerül); a részletes szöveg mellett nem kell
      const shownTips = [];
      return r.steps.map(function (txt, k) {
        const tips = beginner && !on ? App.COOKING_TIPS.filter(function (t) {
          if (shownTips.indexOf(t) !== -1 || !t.re.test(txt)) return false;
          shownTips.push(t); return true;
        }) : [];
        return '<li data-step tabindex="0"' + (on ? ' class="st-long"' : '') + '><span class="st-txt">' + esc(on ? detSteps[k].t : txt) + '</span>' + tips.map(function (t) { return '<div class="tip">' + App.ico('bulb', 14) + ' ' + esc(t.tip) + '</div>'; }).join('') + '</li>';
      }).join('');
    }
    function detBtnHtml() {
      const on = App.cookDetailOn(beginner);
      return '<button class="rv-detail' + (on ? ' on' : '') + '" id="rv-detail" role="switch" aria-checked="' + on + '">' + App.ico('bulb', 15) + 'Részletes</button>';
    }
    let statHtml = '';
    if (stat) {
      statHtml = '<div class="card" style="background:var(--surface-2)"><b>Korábban</b><div class="small">' + stat.count + '× főzted, utoljára ' +
        (stat.daysAgo === 0 ? 'ma' : stat.daysAgo + ' napja') + '</div>' + (stat.lastStars ? '<div class="rv-stars">' + starsHtml(stat.lastStars, 16) + '<span class="small muted">' + STAR_TEXT[stat.lastStars] + (stat.stars.length > 1 ? ' · átlag ' + String(stat.avgStars).replace('.', ',') + ' (' + stat.stars.length + ' értékelés)' : '') + '</span></div>' : '') +
        stat.notes.slice(-3).map(function (n) { return '<div class="small muted">„' + esc(n.note) + '” <span>(' + esc(n.date) + ')</span></div>'; }).join('') + '</div>';
    }
    const cu = cuisineOf(r.cuisine);
    const ci = ctryInfo(countryOf(r));
    // V6: a fejlécben az ország (a magyar gyűjteményeknél a gyűjtemény neve)
    const kicker = /hazai|anya|radnoti/.test(r.cuisine) ? cu.icon + ' ' + esc(cu.name) : ci.f + ' ' + esc(ci.n) + (cu.country || cu.id === 'mediterran' || cu.id === 'delamerikai' ? '' : ' · ' + esc(cu.name));
    const needed = r.ing.filter(function (i) { return !i.opt; });
    const haveN = needed.filter(function (i) { return have[i.k]; }).length;
    const dt = App.dishType(r);
    const prot = App.recipeProtein ? Math.round(App.recipeProtein(r)) : 0;
    const cps = App.recipeCost ? App.roundFt(costPerServing(r)) : 0;
    const pct = Math.round(haveN / Math.max(1, needed.length) * 100);
    const fact = function (icon, val, lab) { return '<div class="rv-fact">' + App.ico(icon, 18) + '<b>' + val + '</b><span>' + lab + '</span></div>'; };
    const ring = '<span class="rv-ring" style="--p:' + pct + '" title="' + haveN + '/' + needed.length + ' alapanyag megvan"><b>' + haveN + '/' + needed.length + '</b></span>';
    const wished = S.isWished(r.id);
    openModal('<div class="rv-topbtns"><button class="rv-tb" id="rv-close" aria-label="Bezár">' + ICON.close + '</button></div>' + recipePhoto(r) + '<div class="rv-hero' + (r.photo ? ' with-photo' : ' no-photo') + '"><div class="rv-head"><div class="kicker">' + kicker + '</div><div class="rv-titlerow"><h2>' + esc(r.name) + '</h2></div>' +
      '<div class="rv-tags"><span class="rv-type">' + App.ico(dt.icon, 15) + esc(dt.name) + '</span>' + (App.isHard(r) ? '<span class="badge">haladó</span>' : '') +
      '<button class="rv-fav" id="rv-wish" aria-pressed="' + wished + '" aria-label="' + (wished ? 'Kedvenc, koppints az eltávolításhoz' : 'Kedvencekhez') + '">' + App.ico(wished ? 'starFill' : 'star', 20) + '<span>' + (wished ? 'Kedvenc' : 'Kedvencekhez') + '</span></button></div></div></div>' +
      '<div class="rv-facts">' + fact('clock', fmtTime(r.time), 'idő') + fact('users', r.servings, 'adag') +
      (cps ? fact('coins', '~' + App.fmtFt(cps).replace(/\s*Ft$/, ''), 'Ft / adag') : '') + (prot ? fact('dumbbell', prot + ' g', 'fehérje / adag') : '') + '</div>' +
      (r.desc || r.rank ? '<p class="rv-desc">' + (r.rank ? '<span class="rv-rank" title="' + esc(App.WORLD_RANK_SOURCE || '') + '">#' + r.rank + ' a világon</span>' : '') + esc(r.desc || '') + '</p>' : '') +
      (r.about ? '<div class="rv-about"><div class="kicker">' + ci.f + ' Honnan jön?</div><p>' + esc(r.about) + '</p></div>' : '') +
      (r.anya ? '<blockquote class="anya-quote">„' + esc(r.anya) + '” <span>– Anya</span></blockquote>' : '') +
      '<button class="rv-askrow" id="rv-ask">' + App.ico('chat', 20) + '<span><b>Kérdezz erről a receptről</b><small>Mivel helyettesíthetem? Mit igyak mellé? Meddig tart?</small></span>' + App.ico('arrowR', 18) + '</button>' +
      statHtml +
      (allow.warnings.length ? '<p class="small" style="color:var(--warn)">' + App.ico('alert', 14) + ' ' + esc(allow.warnings.join(' · ')) + '</p>' : '') +
      // V7.12: nincs külön laktózmentes panel és ugrógomb-sor: a hozzávalókban már a laktózmentes változat áll
      '<div class="rv-sec-h" id="rv-sec-ing"><h3>Hozzávalók</h3>' + ring + '</div>' + (s.missing.length ? '<div id="rv-listslot">' + listBtnHtml() + '</div>' : '') + '<div id="rv-ings">' + ingsBlock(srv0) + '</div>' +
      '<div class="rv-sec-h" id="rv-sec-steps"><h3>Elkészítés</h3>' + (detSteps ? detBtnHtml() : '') + '</div>' +
      '<button class="btn primary block rv-cookbtn" id="rv-cookmode">' + App.ico('chef', 18) + ' Főzés mód indítása</button>' +
      '<p class="small muted" style="margin:-4px 0 8px">Koppints egy lépésre, ha megvan.</p><ol class="steps rv-steps" id="rv-steps">' + stepsHtml() + '</ol>' +
      (r.tip ? '<div class="rv-tip"><b>' + App.ico('bulb', 15) + ' Tipp:</b> ' + esc(r.tip) + '</div>' : '') +
      (r.src ? '<p class="small"><a href="' + esc(r.src) + '" target="_blank" rel="noopener">' + App.ico('heart', 14) + ' Az eredeti recept anya blogján ↗</a></p>' : '') +
      '', keepScroll);
    function bindSteps() {
      modalBody.querySelectorAll('.rv-steps [data-step]').forEach(function (li) {
        li.onclick = function (e) { if (e.target.closest('a')) return; li.classList.toggle('done'); };
        li.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); li.classList.toggle('done'); } };
      });
    }
    bindSteps();
    const detBtn = document.getElementById('rv-detail');
    if (detBtn) detBtn.onclick = function () {
      // a kipipált lépések megmaradnak, csak a szöveg cserélődik
      const done = [].map.call(modalBody.querySelectorAll('.rv-steps [data-step]'), function (li) { return li.classList.contains('done'); });
      App.setCookDetail(!App.cookDetailOn(beginner));
      detBtn.outerHTML = detBtnHtml();
      const ol = document.getElementById('rv-steps');
      ol.innerHTML = stepsHtml();
      ol.querySelectorAll('[data-step]').forEach(function (li, k) { if (done[k]) li.classList.add('done'); });
      bindSteps();
      document.getElementById('rv-detail').onclick = detBtn.onclick;
    };
    document.getElementById('rv-cookmode').onclick = function () { cookMode(r); };
    document.getElementById('rv-close').onclick = closeModal;
    bindServings(srv0);
    // V7.12: csak a gomb változik (az egész ablak újrarajzolása a fotót is újratöltötte, az villant és ugrott)
    const wishBtn = document.getElementById('rv-wish');
    wishBtn.onclick = function () {
      if (S.isWished(r.id)) {
        S.get().wishlist.filter(function (w) { return w.recipeId === r.id; }).forEach(function (w) { S.removeWish(w.id); });
        toast('Kikerült a kedvencek közül');
      } else { S.addWish({ recipeId: r.id }); toast('Kedvencekhez adva'); }
      const on = S.isWished(r.id);
      wishBtn.setAttribute('aria-pressed', on);
      wishBtn.setAttribute('aria-label', on ? 'Kedvenc, koppints az eltávolításhoz' : 'Kedvencekhez');
      wishBtn.innerHTML = App.ico(on ? 'starFill' : 'star', 20) + '<span>' + (on ? 'Kedvenc' : 'Kedvencekhez') + '</span>';
      wishBtn.classList.remove('pop'); void wishBtn.offsetWidth; wishBtn.classList.add('pop');
    };
    // V7.7: a bevásárlólista gomb az összetevők fölött; ha mind a listán van, x-szel visszavonható
    function bindListBtn() {
      const lb = document.getElementById('rv-list'); if (!lb) return;
      lb.onclick = function () {
        const entries = listEntries(r, s.missing, ui.servings[r.id]);
        if (s.missing.every(onList)) {
          const k = S.removeRecipeFromList(r.id, entries);
          toast(k ? 'Levettem a listáról' : 'Ezeket kézzel írtad fel, a listán maradnak');
        } else {
          const n = S.addToList(entries, r.id);
          toast(n ? n + ' tétel felkerült a bevásárlólistára' : 'Már mind a listán van');
        }
        refreshListParts();
      };
    }
    // a gomb és a hozzávalók jelei (x → kosár) együtt frissülnek
    function refreshListParts() {
      const slot = document.getElementById('rv-listslot'); if (!slot || !modal.open) return;
      slot.innerHTML = listBtnHtml(); bindListBtn();
      const box = document.getElementById('rv-ings'), n = ui.servings[r.id] || srv0;
      if (box) { box.innerHTML = ingsBlock(n); bindServings(n); }
    }
    bindListBtn();
    // V7.8: ha a lista közben máshol változik (másik készülék, törlés), az ablak gombja is frissül
    ui.rvRefresh = refreshListParts;
    // V7.3: a chat gomb bemutatja a receptet (honnan jön, miért jó most), utána lehet róla kérdezni
    document.getElementById('rv-ask').onclick = function () {
      closeModal(); unlockScroll(); // a bezárás ne ugorjon vissza a régi görgetési helyre
      // V7.5: a recept chat külön, ideiglenes beszélgetés (nem keveredik a fő chattel, kilépéskor eltűnik)
      const same = ui.rchat && ui.rchat.rid === r.id;
      if (!same) ui.rchat = { rid: r.id, msgs: [] };
      ui.chatRecipe = r.id;
      if (same || !App.recipeIntro) { go('chat'); return; }
      const it = App.recipeIntro(r, chatCtx()), target = ui.rchat;
      ui.chatPending = (ui.chatPending || 0) + 1; ui.chatTyping = true;
      go('chat');
      setTimeout(function () {
        ui.chatPending--; ui.chatTyping = ui.chatPending > 0; ui.chatFresh = true;
        target.msgs.push({ from: 'bot', text: it.text, facts: it.facts, quick: it.quick, introOf: r.id, at: Date.now() });
        if (ui.tab === 'chat') render();
      }, 600);
    };
  }

  // V7: főzés mód – a js/cook.js-ben (előkészítés, lépésenkénti mennyiségek, időzítők, felolvasás, hangvezérlés)
  function cookCtx(r) {
    return {
      esc: esc, ingName: recipeIngName, toast: toast, fmtTime: fmtTime,
      have: function () { return S.haveKeys(); },
      servings: ui.servings[r.id] || App.defaultServings(r, { forOthers: ui.forOthers, guests: ui.guests }),
      setServings: function (n) { ui.servings[r.id] = n; },
      tips: S.get().profile.skill === 'kezdo' ? App.COOKING_TIPS : [],
      beginner: S.get().profile.skill === 'kezdo',
      onFinish: function (rr) { beforeCooking(rr); }
    };
  }
  function cookMode(r) { App.cookMode(r, cookCtx(r)); }
  // ha az app újratöltésekor fut még időzítő egy félbehagyott főzésből, a lebegő számláló visszajön
  setTimeout(function () { const a = App.cookActive && App.cookActive(); const r = a && App.RECIPES.find(function (x) { return x.id === a.id; }); if (r) App.cookResume(cookCtx(r)); }, 0);

  // Főzés előtt: a bizonytalan tételekre rákérdezünk
  function beforeCooking(r) {
    const st = S.get();
    const unsure = r.ing.map(function (i) { return st.items.find(function (x) { return x.key === i.k; }); })
      .filter(function (it) { return it && S.certainty(it) === 'bizonytalan'; });
    if (!unsure.length) return cooked(r);
    let changed = false;
    openModal('<h2>Mielőtt nekiállsz</h2><p class="small muted">Ezekben nem vagyok biztos. Megvannak még?</p>' + uncertainHtml(unsure, '') +
      '<div class="row" style="margin-top:12px"><span class="grow"></span><button class="btn primary" id="bc-go">Tovább</button></div>');
    bindUncertain(modalBody, function (a) { if (a !== 'van') changed = true; });
    document.getElementById('bc-go').onclick = function () {
      // ha valami elfogyott, visszamutatjuk a receptet a frissített hiánylistával
      if (changed) { toast('Hűtő frissítve, nézd meg, mi hiányzik'); showRecipe(r.id); render(); } else cooked(r);
    };
  }

  // Főzés után: értékelés, eltérés, levonás egy lépésben
  function cooked(r) {
    const have = S.haveKeys();
    const s = App.scoreRecipe(r, have, S.daysLeft);
    const usedKeys = s.present.concat(s.optPresent).filter(function (k) { return S.get().items.some(function (x) { return x.key === k; }); });
    let stars = 0;
    const prev = S.recipeStats()[r.id];
    // V7.3: 1–5 csillag, középre igazítva; alatta, hogy legutóbb hányra értékelted
    openModal('<div class="ck-head">' + plate(r, 64) + '<div><h2>Jó étvágyat!</h2><div class="small muted">' + esc(r.name) + '</div></div></div>' +
      '<h3 class="ck-q">Milyen lett?</h3><div class="ck-stars" id="ck-rate" role="radiogroup" aria-label="Értékelés">' +
      [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" class="ck-star" data-rate="' + n + '" role="radio" aria-checked="false" aria-label="' + n + ' csillag: ' + STAR_TEXT[n] + '">' + App.ico('star', 34) + '</button>'; }).join('') + '</div>' +
      '<div class="ck-star-txt small muted" id="ck-star-txt">' + (prev && prev.lastStars ? 'Legutóbb: ' + prev.lastStars + ' csillag (' + STAR_TEXT[prev.lastStars].toLowerCase() + ')' : 'Koppints a csillagokra') + '</div>' +
      '<h3 style="margin-top:14px">Csináltál valamit másképp? <span class="small muted">(nem kötelező)</span></h3>' +
      '<input type="text" id="ck-note" placeholder="pl. dupla fokhagyma, tejföl helyett joghurt">' +
      (usedKeys.length ? '<h3 style="margin-top:14px">Mi fogyott el?</h3><p class="small muted" style="margin-top:0">A bejelölteket kiveszem a hűtőből (darabosból egyet vonok le). A többire legközelebb rákérdezek.</p>' +
        usedKeys.map(function (k) {
          const it = S.get().items.find(function (x) { return x.key === k; });
          return '<label class="check"><input type="checkbox" value="' + k + '"' + ((!it.unit || it.unit === 'db' || it.unit === 'csomag') && it.qty <= 1 ? ' checked' : '') + '>' + esc(it.name) + ' <span class="small muted">(' + qtyLabel(it) + ' van)</span></label>';
        }).join('') : '') +
      '<div class="row" style="margin-top:14px"><button class="btn" id="ck-cancel">Mégse</button><span class="grow"></span><button class="btn primary" id="ck-ok">Mentés</button></div>');
    modalBody.querySelectorAll('[data-rate]').forEach(function (b) {
      b.onclick = function () {
        stars = parseInt(b.getAttribute('data-rate'), 10);
        modalBody.querySelectorAll('[data-rate]').forEach(function (x) {
          const k = +x.getAttribute('data-rate'), on = k <= stars;
          x.classList.toggle('on', on); x.setAttribute('aria-checked', String(k === stars));
          x.innerHTML = App.ico(on ? 'starFill' : 'star', 34);
          if (on) { x.classList.remove('pop'); void x.offsetWidth; x.style.animationDelay = (k - 1) * 0.04 + 's'; x.classList.add('pop'); }
        });
        document.getElementById('ck-star-txt').textContent = STAR_TEXT[stars];
      };
    });
    document.getElementById('ck-cancel').onclick = closeModal;
    document.getElementById('ck-ok').onclick = function () {
      const keys = Array.prototype.map.call(modalBody.querySelectorAll('input[type=checkbox]:checked'), function (i) { return i.value; });
      S.consume(keys, usedKeys);
      // a háromfokú értékelés is megmarad (az ajánló ebből dolgozik): 1–2 → nem ízlett, 3 → rendben, 4–5 → újra főzném
      S.addHistory({ recipeId: r.id, stars: stars || null, rating: stars ? (stars <= 2 ? 1 : stars === 3 ? 2 : 3) : null, note: document.getElementById('ck-note').value.trim(), forOthers: ui.forOthers });
      closeModal(); toast('Elmentve a korábbi receptjeid közé'); render();
    };
  }

  // ---------- Korábbi receptjeim (V2) ----------
  function historyHtml() {
    const stats = S.recipeStats();
    const ids = Object.keys(stats).sort(function (a, b) { return stats[b].last.localeCompare(stats[a].last); });
    if (!ids.length) return '<div class="empty"><div class="big">' + App.ico('book', 40) + '</div><p>Még nem főztél semmit az appból.</p><p class="small">Ha egy receptet a Főzés módban végigfőzöl, itt gyűlnek a kedvenceid.</p></div>';
    const total = S.get().history.length;
    return '<p class="small muted">' + total + ' főzés, ' + ids.length + ' különböző étel</p>' + ids.map(function (id) {
      const r = App.RECIPES.find(function (x) { return x.id === id; });
      if (!r) return '';
      const x = stats[id];
      const lastNote = x.notes.length ? x.notes[x.notes.length - 1].note : '';
      return '<div class="card recipe" data-id="' + id + '"><div class="row"><h3 class="grow" style="margin:0">' + esc(r.name) + '</h3>' +
        (x.lastStars ? starsHtml(x.lastStars, 14) : '') + '</div>' +
        '<div class="small muted">' + x.count + '× · utoljára ' + (x.daysAgo === 0 ? 'ma' : x.daysAgo + ' napja') + '</div>' +
        (lastNote ? '<div class="small" style="margin-top:4px">„' + esc(lastNote) + '”</div>' : '') + '</div>';
    }).join('');
  }

  // ---------- Kívánságlista (V3) ----------
  function wishHtml() {
    const list = S.get().wishlist;
    if (!list.length) return '<div class="empty"><div class="big">' + App.ico('star', 40) + '</div><p>Még üres a kívánságlistád.</p>' +
      '<p class="small">Egy receptnél nyomd meg a „Mentés” gombot, vagy a Kérdezz fülön illessz be egy TikTok / Insta / YouTube receptlinket.</p></div>';
    const have = S.haveKeys();
    return list.map(function (w) {
      const r = w.recipeId ? App.RECIPES.find(function (x) { return x.id === w.recipeId; }) : null;
      const s = r ? App.scoreRecipe(r, have, S.daysLeft) : null;
      let host = '';
      try { host = w.url ? new URL(w.url).hostname.replace(/^www\./, '') : ''; } catch (e) { host = 'link'; }
      return '<div class="card' + (r ? ' recipe' : '') + '"' + (r ? ' data-id="' + r.id + '"' : '') + '>' +
        '<div class="row"><h3 class="grow" style="margin:0">' + esc(r ? r.name : (w.title || 'Mentett link')) + '</h3>' +
        '<button class="btn icon" data-unwish="' + w.id + '" aria-label="Törlés">' + ICON.close + '</button></div>' +
        (s ? '<div class="small muted">' + (s.missing.length ? 'Hiányzik: ' + esc(s.missing.map(ingName).join(', ')) : 'Minden megvan hozzá') + '</div>' : '') +
        (w.url ? '<div class="small" style="margin-top:4px"><a href="' + esc(w.url) + '" target="_blank" rel="noopener" data-link="1">▶ ' + esc(host) + '</a>' +
          (w.title && r ? ' <span class="muted">' + esc(w.title) + '</span>' : '') + '</div>' : '') +
        '<div class="small muted" style="margin-top:2px">Mentve: ' + esc(w.addedAt) + '</div></div>';
    }).join('');
  }
  function bindWish() {
    view.querySelectorAll('[data-unwish]').forEach(function (b) {
      b.onclick = function (e) { e.stopPropagation(); S.removeWish(b.getAttribute('data-unwish')); render(); };
    });
    view.querySelectorAll('[data-link]').forEach(function (a) { a.onclick = function (e) { e.stopPropagation(); }; });
  }

  // ---------- Étkezésnapló (V6) ----------
  // Hétfőtől vasárnapig: mit ettél aznap (utólag logolva), mellette a heti terv. A napló a főzési előzményekből él.
  const DAY_NAMES = ['Hétfő', 'Kedd', 'Szerda', 'Csütörtök', 'Péntek', 'Szombat', 'Vasárnap'];
  const DAY_SHORT = ['H', 'K', 'Sze', 'Cs', 'P', 'Szo', 'V'];
  const LOG_MEALS = [['reggeli', 'Reggeli'], ['ebed', 'Ebéd'], ['vacsora', 'Vacsora']];
  function weekStart(d) { const x = new Date(d); x.setHours(12, 0, 0, 0); x.setDate(x.getDate() - (x.getDay() + 6) % 7); return x; }
  function addDaysIso(iso, n) { const x = new Date(iso + 'T12:00:00'); x.setDate(x.getDate() + n); return S.isoDate(x); }
  function logEntryInfo(h, st) {
    const r = h.recipeId ? App.RECIPES.find(function (x) { return x.id === h.recipeId; }) : null;
    const por = h.portions || 1;
    return { r: r, name: r ? r.name : (h.name || 'Étel'), prot: r ? App.recipeProtein(r) * por : null,
      cost: r ? App.recipeCost(r, r.servings, { prices: st.prices }).perServing * por : null, por: por };
  }
  function renderLog() {
    const st = S.get();
    const today = S.isoDate(new Date());
    const curStart = S.isoDate(weekStart(new Date()));
    if (!ui.logWeek || ui.logWeek > curStart) ui.logWeek = curStart;
    const ws = ui.logWeek;
    const days = [0, 1, 2, 3, 4, 5, 6].map(function (i) { return addDaysIso(ws, i); });
    const fmtD = function (iso) { const d = new Date(iso + 'T12:00:00'); return (d.getMonth() + 1) + '. ' + d.getDate() + '.'; };
    const byDay = {}; days.forEach(function (d) { byDay[d] = []; });
    st.history.forEach(function (h) { if (byDay[h.date]) byDay[h.date].push(h); });
    const plan = st.plan;
    const cookedPlan = planCooked(plan);
    // heti összesítő
    let prot = 0, protN = 0, cost = 0, meals = 0; const perDay = days.map(function () { return 0; });
    const knownR = {};
    days.forEach(function (d, i) {
      byDay[d].forEach(function (h) {
        const x = logEntryInfo(h, st); meals++;
        if (x.prot !== null) { prot += x.prot; perDay[i] += x.prot; protN++; }
        if (x.cost !== null) cost += x.cost;
        if (x.r) knownR[x.r.id] = true;
      });
    });
    const loggedDays = days.filter(function (d) { return byDay[d].length; }).length;
    const pastDays = days.filter(function (d) { return d <= today; }).length;
    const maxP = Math.max(60, Math.max.apply(null, perDay));
    let html = listSeg() +
      '<div class="log-week"><button class="t-nav" id="lg-prev" aria-label="Előző hét">' + ICON_PREV + '</button>' +
      '<div class="lw-title"><b>' + (ws === curStart ? 'Ez a hét' : fmtD(ws) + ' – ' + fmtD(days[6])) + '</b><span class="small muted">' + fmtD(ws) + ' – ' + fmtD(days[6]) + '</span></div>' +
      '<button class="t-nav" id="lg-next" aria-label="Következő hét"' + (ws >= curStart ? ' disabled' : '') + '>' + ICON_NEXT + '</button></div>' +
      '<div class="card log-sum"><div class="kpis">' +
      '<div class="kpi"><b>' + meals + '</b><span>étkezés</span><small>' + loggedDays + '/' + pastDays + ' nap logolva</small></div>' +
      '<div class="kpi"><b>' + (loggedDays ? Math.round(prot / loggedDays) : '–') + '</b><span>g fehérje / nap</span><small>' + (protN ? 'a logolt ételekből' : 'még nincs adat') + '</small></div>' +
      '<div class="kpi"><b>' + (cost ? '~' + App.fmtFt(App.roundFt(cost)).replace(/\s*Ft$/, '') : '–') + '</b><span>Ft a héten</span><small>becsült adagárakkal</small></div></div>' +
      '<div class="pbars" role="img" aria-label="Fehérje naponta">' + days.map(function (d, i) {
        const v = Math.round(perDay[i]);
        return '<div class="pbar' + (d === today ? ' today' : '') + '"><span class="pv">' + (v ? v : '') + '</span><span class="pt"><i style="height:' + Math.round(v / maxP * 100) + '%"></i></span><span class="pd">' + DAY_SHORT[i] + '</span></div>';
      }).join('') + '</div><p class="small muted" style="margin:6px 0 0">Fehérje naponta, grammban</p></div>';
    days.forEach(function (d, i) {
      const isPast = d <= today;
      const slot = plan && plan.slots.find(function (x) { return x.date === d && x.recipeId; });
      const pr = slot ? App.RECIPES.find(function (x) { return x.id === slot.recipeId; }) : null;
      const entries = byDay[d].slice().sort(function (a, b) { return LOG_MEALS.findIndex(function (m) { return m[0] === (a.meal || 'vacsora'); }) - LOG_MEALS.findIndex(function (m) { return m[0] === (b.meal || 'vacsora'); }); });
      const planEaten = pr && (entries.some(function (h) { return h.recipeId === pr.id; }) || (cookedPlan[d] && !slot.leftoverOf));
      html += '<section class="log-day' + (d === today ? ' today' : '') + (isPast ? '' : ' future') + '"><div class="ld-head"><b>' + DAY_NAMES[i] + '</b><span class="small muted">' + fmtD(d) + (d === today ? ' · ma' : '') + '</span>' +
        (perDay[i] ? '<span class="ld-p small">' + Math.round(perDay[i]) + ' g fehérje</span>' : '') + '</div>';
      entries.forEach(function (h) {
        const x = logEntryInfo(h, st);
        const ml = (LOG_MEALS.find(function (m) { return m[0] === h.meal; }) || [null, ''])[1];
        html += '<div class="ld-entry"' + (x.r ? ' data-lrec="' + x.r.id + '"' : '') + '>' + (x.r ? plate(x.r, 34) : '<span class="ld-dot" aria-hidden="true"></span>') +
          '<span class="grow"><span class="ld-name">' + esc(x.name) + '</span><span class="small muted">' + [ml, x.por !== 1 ? String(x.por).replace('.', ',') + ' adag' : '', x.prot !== null ? x.prot + ' g fehérje' : ''].filter(Boolean).join(' · ') + '</span></span>' +
          '<button class="btn icon" data-ldel="' + h.id + '" aria-label="Törlés">' + ICON.close + '</button></div>';
      });
      if (pr && !planEaten) {
        html += '<div class="ld-plan"><span class="small muted">Terv' + (slot.leftoverOf ? ' (maradék)' : '') + ':</span> <b class="grow">' + esc(pr.name) + '</b>' +
          (isPast ? '<button class="btn small" data-lplan="' + d + '|' + pr.id + '">Ezt ettem</button>' : '') + '</div>';
      }
      if (isPast) html += '<button class="ld-add" data-ladd="' + d + '">+ Mit ettél' + (d === today ? ' ma' : '') + '?</button>';
      else if (!pr) html += '<p class="small muted ld-empty">Csak utólag lehet logolni.</p>';
      html += '</section>';
    });
    view.innerHTML = html;
    document.getElementById('lg-prev').onclick = function () { ui.logWeek = addDaysIso(ws, -7); render(); };
    document.getElementById('lg-next').onclick = function () { if (ws < curStart) { ui.logWeek = addDaysIso(ws, 7); render(); } };
    view.querySelectorAll('[data-ldel]').forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); S.removeHistory(b.getAttribute('data-ldel')); render(); }; });
    view.querySelectorAll('[data-lrec]').forEach(function (b) { b.onclick = function () { showRecipe(b.getAttribute('data-lrec')); }; });
    view.querySelectorAll('[data-lplan]').forEach(function (b) { b.onclick = function () { const p = b.getAttribute('data-lplan').split('|'); S.addHistory({ recipeId: p[1], date: p[0], meal: 'vacsora', portions: 1, logged: true }); toast('Naplózva'); render(); }; });
    view.querySelectorAll('[data-ladd]').forEach(function (b) { b.onclick = function () { logAddModal(b.getAttribute('data-ladd')); }; });
  }
  function logAddModal(date) {
    let meal = new Date().getHours() < 15 && date === S.isoDate(new Date()) ? 'ebed' : 'vacsora', por = 1, picked = null;
    const d = new Date(date + 'T12:00:00');
    openModal('<h2>Mit ettél?</h2><p class="small muted" style="margin-top:-6px">' + DAY_NAMES[(d.getDay() + 6) % 7] + ', ' + (d.getMonth() + 1) + '. ' + d.getDate() + '.</p>' +
      '<div class="seg" id="la-meal">' + LOG_MEALS.map(function (m) { return '<button data-lmeal="' + m[0] + '" class="' + (m[0] === meal ? 'on' : '') + '">' + m[1] + '</button>'; }).join('') + '</div>' +
      '<input type="search" id="la-q" class="search" placeholder="Keresd a receptet, vagy írd be, mit ettél" autocomplete="off" enterkeyhint="search">' +
      '<div id="la-res" class="la-res"></div>' +
      '<div class="row srv" style="gap:8px;align-items:center;margin:10px 0"><span class="grow"><b>Adag</b> <span class="small muted">(amennyit te ettél)</span></span>' +
      '<button class="btn" id="la-minus" style="padding:4px 14px">−</button><b id="la-por" style="min-width:44px;text-align:center">1</b><button class="btn" id="la-plus" style="padding:4px 14px">+</button></div>' +
      '<div class="row"><button class="btn" id="la-cancel">Mégse</button><span class="grow"></span><button class="btn primary" id="la-ok" disabled>Naplózom</button></div>');
    const q = document.getElementById('la-q'), res = document.getElementById('la-res'), ok = document.getElementById('la-ok');
    // a gyakran ett ételek előre, utána a keresés
    const stats = S.recipeStats();
    function draw() {
      const t = App.normalize(q.value).trim();
      let list = t ? App.RECIPES.filter(function (r) { return App.normalize(r.name).indexOf(t) !== -1; }).slice(0, 8)
        : Object.keys(stats).sort(function (a, b) { return stats[b].count - stats[a].count; }).slice(0, 6).map(function (id) { return App.RECIPES.find(function (r) { return r.id === id; }); }).filter(Boolean);
      res.innerHTML = (t || list.length ? '' : '') + list.map(function (r) {
        return '<button class="la-item' + (picked === r.id ? ' on' : '') + '" data-lpick="' + r.id + '">' + plate(r, 30) + '<span class="grow">' + esc(r.name) + '</span><span class="small muted">' + App.recipeProtein(r) + ' g</span></button>';
      }).join('') + (t ? '<button class="la-item' + (picked === 'free' ? ' on' : '') + '" data-lpick="free"><span class="ld-dot" aria-hidden="true"></span><span class="grow">„' + esc(q.value.trim()) + '” saját ételként</span></button>' : '') +
        (!t && !list.length ? '<p class="small muted">Kezdd el beírni, mit ettél.</p>' : '');
      res.querySelectorAll('[data-lpick]').forEach(function (b) { b.onclick = function () { picked = b.getAttribute('data-lpick'); ok.disabled = false; draw(); }; });
    }
    draw();
    q.oninput = function () { if (picked === 'free') picked = null; ok.disabled = !picked; draw(); };
    modalBody.querySelectorAll('[data-lmeal]').forEach(function (b) { b.onclick = function () { meal = b.getAttribute('data-lmeal'); modalBody.querySelectorAll('[data-lmeal]').forEach(function (x) { x.classList.toggle('on', x === b); }); }; });
    function setPor(n) { por = Math.max(0.5, Math.min(6, n)); document.getElementById('la-por').textContent = String(por).replace('.', ','); }
    document.getElementById('la-minus').onclick = function () { setPor(por - 0.5); };
    document.getElementById('la-plus').onclick = function () { setPor(por + 0.5); };
    document.getElementById('la-cancel').onclick = closeModal;
    ok.onclick = function () {
      if (!picked) return;
      const e = { date: date, meal: meal, portions: por, logged: true };
      if (picked === 'free') e.name = q.value.trim().charAt(0).toUpperCase() + q.value.trim().slice(1); else e.recipeId = picked;
      S.addHistory(e); closeModal(); toast('Naplózva'); render();
    };
  }

  // ---------- Heti terv (V4) ----------
  // A Lista fülön két nézet: Heti terv és Bevásárlólista
  function listSeg() {
    return '<div class="seg">' + [['terv', 'Heti terv'], ['naplo', 'Napló'], ['lista', 'Lista']].map(function (x) {
      return '<button data-lview="' + x[0] + '" class="' + (ui.listView === x[0] ? 'on' : '') + '">' + x[1] + '</button>';
    }).join('') + '</div>';
  }
  function bindListSeg() {
    view.querySelectorAll('[data-lview]').forEach(function (b) {
      b.onclick = function () { ui.listView = b.getAttribute('data-lview'); try { localStorage.setItem('hutoapp.lview', ui.listView); } catch (e) {} render(); };
    });
  }
  function renderList() {
    if (ui.listView === 'terv') renderPlan(); else if (ui.listView === 'naplo') renderLog(); else renderShopping();
    bindListSeg();
  }

  function planOpts(extra) {
    const st = S.get();
    const ps = st.planSettings;
    return Object.assign({
      days: ps.days, people: ps.people, budget: ps.budget, leftovers: ps.leftovers, quick: ps.quick, goal: ps.goal || 'mind', countries: ps.countries || [],
      have: S.haveKeys(), daysLeft: S.daysLeft, profile: st.profile, stats: S.recipeStats(), prices: st.prices,
      wished: st.wishlist.reduce(function (m, w) { if (w.recipeId) m[w.recipeId] = true; return m; }, {}),
      seed: ui.planSeed, start: S.isoDate(new Date())
    }, extra || {});
  }
  // megfőzött napok: a terv készítése óta főzött recept (a Ezt főzöm → Mentés napló alapján)
  function planCooked(plan) {
    const out = {};
    if (!plan) return out;
    const hist = S.get().history.filter(function (h) { return h.date >= plan.createdAt; });
    const usedH = {};
    plan.slots.forEach(function (s) {
      if (!s.recipeId || s.leftoverOf) return;
      const h = hist.find(function (x) { return x.recipeId === s.recipeId && !usedH[x.id]; });
      if (h) { usedH[h.id] = true; out[s.date] = true; }
    });
    plan.slots.forEach(function (s) { if (s.leftoverOf && out[s.leftoverOf]) out[s.date] = true; });
    return out;
  }
  function planTotals(plan) {
    const st = S.get();
    let value = 0, portions = 0;
    plan.slots.forEach(function (s) {
      if (!s.recipeId || s.leftoverOf) return;
      const r = App.RECIPES.find(function (x) { return x.id === s.recipeId; });
      if (!r) return;
      const c = App.recipeCost(r, s.servings, { prices: st.prices });
      value += c.total; portions += s.servings;
    });
    const shop = App.planShopping(plan.slots, S.haveKeys(), st.prices, planCooked(plan));
    const shopFt = shop.reduce(function (a, x) { return a + x.price; }, 0);
    return { value: value, portions: portions, shop: shop, shopFt: shopFt };
  }
  // V7.4: két terv: ez a hét (ma → vasárnap) és jövő hét (hétfő → vasárnap)
  function planKey() { return ui.planWhich === 'next' ? 'next' : 'this'; }
  function weekRange(which) {
    const t = S.isoDate(new Date()), dow = (new Date().getDay() + 6) % 7; // hétfő = 0
    return which === 'next' ? { start: App.addDays(t, 7 - dow), days: 7 } : { start: t, days: 7 - dow };
  }
  function planOf(date) { const st = S.get(); return [st.plan, st.planNext].find(function (p) { return p && p.slots.some(function (x) { return x.date === date; }); }) || st.plan; }
  function makePlan() {
    const nx = planKey() === 'next', cur = S.get().plan;
    S.setPlan(App.planWeek(planOpts(Object.assign(weekRange(planKey()), nx && cur ? { avoid: cur.slots.map(function (s) { return s.recipeId; }).filter(Boolean) } : {}))), nx ? 'next' : null);
  }
  // V7.8: új terv után: újrarajzolás, a nézet tetejére ugrás és egy rövid felvillanás, hogy látszódjon a változás
  function planFresh(msg) {
    render();
    window.scrollTo(0, 0);
    view.classList.add('plan-fresh');
    setTimeout(function () { view.classList.remove('plan-fresh'); }, 1100);
    toast(msg);
  }
  function fmtDay(iso) {
    const d = new Date(iso + 'T12:00:00');
    const t = S.isoDate(new Date());
    const name = App.dayName(iso);
    const label = iso === t ? 'Ma' : iso === App.addDays(t, 1) ? 'Holnap' : name.charAt(0).toUpperCase() + name.slice(1);
    return label + ' <span class="muted">' + (d.getMonth() + 1) + '. ' + d.getDate() + '.</span>';
  }

  // V5.5 / V7.4: honnan főzzünk? – egy gomb mutatja a választást, koppintásra kontinensenként csoportosított választó nyílik
  function planCountryCounts(ps) {
    const st = S.get(), counts = {};
    App.planBase({ profile: st.profile, quick: ps.quick, goal: ps.goal }).forEach(function (r) { const c = App.recipeCountry(r); counts[c] = (counts[c] || 0) + 1; });
    return counts;
  }
  function planCountriesHtml(ps) {
    if (!App.planBase || !App.recipeCountry || !App.WORLD) return '';
    const sel = (ps.countries || []).filter(function (c) { return App.WORLD.c[c]; });
    const label = sel.length ? sel.slice(0, 3).map(function (c) { return App.WORLD.c[c].f + ' ' + esc(App.WORLD.c[c].n); }).join(', ') + (sel.length > 3 ? ' és még ' + (sel.length - 3) : '') : 'Bárhonnan';
    return '<div><div class="small"><b>Honnan főznél?</b> <span class="muted">(nem kötelező)</span></div>' +
      '<button class="p-ctry-btn" id="p-ctry-open">' + App.ico('globe', 18) + '<span class="grow">' + label + '</span>' + App.ico('chevDown', 16) + '</button>' +
      (sel.length ? '<p class="small muted" style="margin:4px 0 0">Ha ezekből kevés étel jönne ki, a többi konyhából pótolom.</p>' : '') + '</div>';
  }
  function planCountryPicker() {
    const ps = S.get().planSettings, counts = planCountryCounts(ps);
    let sel = (ps.countries || []).slice();
    function body() {
      return Object.keys(App.WORLD.k).map(function (k) {
        const codes = Object.keys(counts).filter(function (c) { return counts[c] >= 2 && App.WORLD.c[c] && App.WORLD.c[c].k === k; })
          .sort(function (a, b) { return counts[b] - counts[a]; });
        if (!codes.length) return '';
        const all = codes.every(function (c) { return sel.indexOf(c) !== -1; });
        return '<section class="pc-cont"><div class="pc-head"><b>' + esc(App.WORLD.k[k].n) + '</b><button class="chip' + (all ? ' on' : '') + '" data-pck="' + k + '">' + (all ? 'Egyik sem' : 'Mind') + '</button></div><div class="pc-grid">' +
          codes.map(function (c) {
            const on = sel.indexOf(c) !== -1;
            return '<button class="pc-item' + (on ? ' on' : '') + '" data-pcc="' + c + '" aria-pressed="' + on + '"><span class="pc-flag">' + App.WORLD.c[c].f + '</span><span class="grow">' + esc(App.WORLD.c[c].n) + '</span><span class="pc-n">' + counts[c] + '</span></button>';
          }).join('') + '</div></section>';
      }).join('');
    }
    function draw() {
      document.getElementById('pc-body').innerHTML = body();
      document.getElementById('pc-count').textContent = sel.length ? sel.length + ' ország kiválasztva' : 'Bárhonnan jöhet';
      modalBody.querySelectorAll('[data-pcc]').forEach(function (b) {
        b.onclick = function () { const c = b.getAttribute('data-pcc'), i = sel.indexOf(c); if (i !== -1) sel.splice(i, 1); else sel.push(c); draw(); };
      });
      modalBody.querySelectorAll('[data-pck]').forEach(function (b) {
        b.onclick = function () {
          const k = b.getAttribute('data-pck');
          const codes = Object.keys(counts).filter(function (c) { return counts[c] >= 2 && App.WORLD.c[c] && App.WORLD.c[c].k === k; });
          const all = codes.every(function (c) { return sel.indexOf(c) !== -1; });
          if (all) sel = sel.filter(function (c) { return codes.indexOf(c) === -1; }); else codes.forEach(function (c) { if (sel.indexOf(c) === -1) sel.push(c); });
          draw();
        };
      });
    }
    openModal('<h2>Honnan főznél?</h2><p class="small muted" style="margin-top:0">Jelöld be a konyhákat. A szám azt mutatja, hány főétel van onnan.</p>' +
      '<div id="pc-body"></div>' +
      '<div class="row pc-foot"><button class="btn" id="pc-clear">Bárhonnan</button><span class="grow small muted" id="pc-count"></span><button class="btn primary" id="pc-ok">Kész</button></div>');
    draw();
    document.getElementById('pc-clear').onclick = function () { sel = []; draw(); };
    document.getElementById('pc-ok').onclick = function () { S.setPlanSettings({ countries: sel }); closeModal(); render(); };
  }
  function planSettingsHtml(first) {
    const ps = S.get().planSettings;
    const nextW = planKey() === 'next', wr = weekRange(planKey());
    return '<div class="card stack">' +
      (first ? (nextW ? '<h2 style="margin:0">Tervezd meg a jövő hetet</h2><p class="small muted" style="margin:0">Hétfőtől vasárnapig. Így már előre, akár szombaton összeállíthatod a bevásárlólistát, és nem fedi a mostani tervet.</p>'
        : '<h2 style="margin:0">Tervezd meg a heted</h2><p class="small muted" style="margin:0">' + (wr.days === 7 ? 'Hétfőtől vasárnapig' : 'Mától vasárnapig, ' + wr.days + ' napra') + ' tervezek főételeket abból, ami a hűtőben van, a romlandókat előre téve. Utána egy gombbal kész a bevásárlólista, becsült árakkal.</p>')
        : '<h3 style="margin:0">A terv beállításai</h3>') +
      '<div><div class="small"><b>Mi a cél?</b></div><div class="goal-grid">' + App.PLAN_GOALS.map(function (g) {
        return '<button class="goal' + ((ps.goal || 'mind') === g.id ? ' on' : '') + '" data-pgoal="' + g.id + '"><span class="g-ico">' + g.icon + '</span>' +
          '<b>' + esc(g.name) + '</b><span class="small muted">' + esc(g.desc) + '</span></button>';
      }).join('') + '</div></div>' +
      planCountriesHtml(ps) +
      '<div><div class="small"><b>Hány főre?</b></div><div class="chips">' + [1, 2, 3, 4, 5, 6].map(function (n) {
        return '<button class="chip' + (ps.people === n ? ' on' : '') + '" data-ppl="' + n + '">' + n + ' fő</button>';
      }).join('') + '</div></div>' +
      '<label class="small"><b>Heti keret</b> <span class="muted">(nem kötelező)</span><div class="row" style="gap:8px;margin-top:4px">' +
      '<input type="number" id="p-budget" inputmode="numeric" min="0" step="500" placeholder="pl. 12000" value="' + (ps.budget || '') + '" style="max-width:160px"><span>Ft / hét</span></div></label>' +
      '<label class="check"><input type="checkbox" id="p-left"' + (ps.leftovers ? ' checked' : '') + '>Maradékkal: kétszer annyit főzök, másnap ugyanaz <span class="small muted">(fele annyi főzés, olcsóbb)</span></label>' +
      '<label class="check"><input type="checkbox" id="p-quick"' + (ps.quick ? ' checked' : '') + '>Csak gyors ételek (max. 40 perc)</label>' +
      '<button class="btn primary block" id="p-make">' + (first ? (nextW ? 'Jövő hét megtervezése' : 'Tervezd meg') : 'Újratervezés ezekkel') + '</button>' +
      (first ? '' : '<button class="btn block" id="p-cancel">Mégse</button>') + '</div>';
  }
  function bindPlanSettings() {
    view.querySelectorAll('[data-pgoal]').forEach(function (b) {
      b.onclick = function () {
        S.setPlanSettings({ goal: b.getAttribute('data-pgoal') });
        view.querySelectorAll('[data-pgoal]').forEach(function (x) { x.classList.toggle('on', x === b); });
      };
    });
    const pco = document.getElementById('p-ctry-open'); if (pco) pco.onclick = planCountryPicker;
    view.querySelectorAll('[data-ppl]').forEach(function (b) { b.onclick = function () { S.setPlanSettings({ people: parseInt(b.getAttribute('data-ppl'), 10) }); render(); }; });
    const bud = document.getElementById('p-budget');
    if (bud) bud.onchange = function () { S.setPlanSettings({ budget: Math.max(0, parseInt(bud.value, 10) || 0) }); };
    const l = document.getElementById('p-left'); if (l) l.onchange = function () { S.setPlanSettings({ leftovers: l.checked }); };
    const q = document.getElementById('p-quick'); if (q) q.onchange = function () { S.setPlanSettings({ quick: q.checked }); };
    const mk = document.getElementById('p-make');
    if (mk) mk.onclick = function () {
      if (bud) S.setPlanSettings({ budget: Math.max(0, parseInt(bud.value, 10) || 0) });
      if (mk.disabled) return;
      // V7.8: látható visszajelzés, majd a kész tervhez ugrunk (korábban az űrlap alján maradt a nézet, és úgy tűnt, nem történt semmi)
      mk.disabled = true; mk.classList.add('busy'); mk.textContent = 'Tervezés…';
      setTimeout(function () { ui.planSeed++; ui.planEdit = false; makePlan(); planFresh(planKey() === 'next' ? 'Kész a jövő heti terv' : 'Kész a heti terv'); }, 350);
    };
    const c = document.getElementById('p-cancel'); if (c) c.onclick = function () { ui.planEdit = false; render(); };
  }

  // V7.4: hét-választó a terv fölött: ez a hét (ma → vasárnap) vagy jövő hét (hétfő → vasárnap)
  function weekSegHtml() {
    const st = S.get();
    function lab(which) {
      const r = weekRange(which), a = new Date(r.start + 'T12:00:00'), b = new Date(App.addDays(r.start, r.days - 1) + 'T12:00:00');
      const m = ['jan.', 'febr.', 'márc.', 'ápr.', 'máj.', 'jún.', 'júl.', 'aug.', 'szept.', 'okt.', 'nov.', 'dec.'];
      return m[a.getMonth()] + ' ' + a.getDate() + '.' + (r.days > 1 ? '–' + (b.getMonth() !== a.getMonth() ? m[b.getMonth()] + ' ' : '') + b.getDate() + '.' : '');
    }
    const w = planKey();
    return '<div class="p-weeks" role="tablist" aria-label="Melyik hét">' +
      '<button role="tab" aria-selected="' + (w === 'this') + '" class="' + (w === 'this' ? 'on' : '') + '" data-pweek="this"><b>Ez a hét</b><span>' + lab('this') + '</span></button>' +
      '<button role="tab" aria-selected="' + (w === 'next') + '" class="' + (w === 'next' ? 'on' : '') + '" data-pweek="next"><b>Jövő hét' + (st.planNext ? ' ' + App.ico('check', 14) : '') + '</b><span>' + lab('next') + '</span></button></div>';
  }
  function bindWeekSeg() {
    view.querySelectorAll('[data-pweek]').forEach(function (b) { b.onclick = function () { ui.planWhich = b.getAttribute('data-pweek'); ui.planEdit = false; render(); }; });
  }
  function renderPlan() {
    S.rollPlans();
    const st = S.get();
    const nextW = planKey() === 'next';
    const plan = nextW ? st.planNext : st.plan;
    const today = S.isoDate(new Date());
    // lejárt terv (minden napja elmúlt) → új terv kell
    const stale = !nextW && plan && plan.slots.length && plan.slots[plan.slots.length - 1].date < today;
    if (!plan || stale || ui.planEdit) {
      view.innerHTML = listSeg() + weekSegHtml() + (stale && !ui.planEdit ? '<p class="small muted">Az előző terved lejárt. Készítsünk újat!</p>' : '') +
        planSettingsHtml(!plan || stale) +
        (!st.items.some(function (it) { return it.key; }) ? '<p class="small muted">Tipp: ha előbb felveszed a hűtő tartalmát, abból tervezek, és kevesebbet kell venni.</p>' : '');
      bindPlanSettings(); bindWeekSeg();
      return;
    }
    const ps = st.planSettings;
    const cooked = planCooked(plan);
    const tot = planTotals(plan);
    const perPortion = tot.portions ? tot.value / tot.portions : 0;
    let html = listSeg() + weekSegHtml();
    const goal = App.PLAN_GOALS.find(function (g) { return g.id === (ps.goal || 'mind'); }) || App.PLAN_GOALS[0];
    const cookedR = plan.slots.filter(function (x) { return x.recipeId && !x.leftoverOf; }).map(function (x) { return App.RECIPES.find(function (r) { return r.id === x.recipeId; }); }).filter(Boolean);
    const avgProt = cookedR.length ? Math.round(cookedR.reduce(function (a, r) { return a + App.recipeProtein(r); }, 0) / cookedR.length) : 0;
    // felül: újratervezés és beállítások, hogy könnyen megtalálható legyen
    html += '<div class="plan-tools"><button class="chip" id="p-edit">' + goal.icon + ' ' + esc(goal.name) + ' · ' + plan.slots.length + ' nap · ' + ps.people + ' fő' + (ps.budget ? ' · ' + App.fmtFt(ps.budget) : '') + ((ps.countries || []).length && App.WORLD ? ' · ' + ps.countries.slice(0, 4).map(function (c) { return (App.WORLD.c[c] || {}).f || c; }).join('') : '') + ' <span aria-hidden="true">›</span></button>' +
      '<button class="chip on" id="p-reroll">' + App.ico('refresh', 15) + ' Újratervezés</button></div>';
    // költségösszesítő
    html += '<div class="card plan-sum"><div class="row" style="align-items:baseline"><b class="grow">A hét becsült költsége</b><b>~' + App.fmtFt(App.roundFt(tot.value)) + '</b></div>' +
      '<div class="small muted">~' + App.fmtFt(App.roundFt(perPortion)) + ' egy adag · ' + tot.portions + ' adag · ' + ps.people + ' fő' + (avgProt ? ' · átlag ' + avgProt + ' g fehérje/adag' : '') + '</div>';
    if (ps.budget) {
      const pct = Math.min(100, Math.round(tot.value / ps.budget * 100));
      const over = tot.value > ps.budget;
      html += '<div class="bar" style="margin-top:8px"><i style="width:' + pct + '%;' + (over ? 'background:var(--danger,#c0392b)' : '') + '"></i></div>' +
        '<div class="small' + (over ? '' : ' muted') + '" style="margin-top:2px' + (over ? ';color:var(--danger,#c0392b)' : '') + '">' +
        (over ? 'A keretnél ~' + App.fmtFt(App.roundFt(tot.value - ps.budget)) + '-tal több. A „Csere” gomb olcsóbbat is mutat.' : 'Keret: ' + App.fmtFt(ps.budget) + ', marad ~' + App.fmtFt(App.roundFt(ps.budget - tot.value))) + '</div>';
    }
    html += '<div class="small" style="margin-top:6px">' + App.ico('cart', 14) + ' Meg kell venni: <b>' + tot.shop.length + ' tétel, ~' + App.fmtFt(App.roundFt(tot.shopFt)) + '</b> <span class="muted">(egész csomagokban; a maradék a kamrában marad)</span></div></div>';

    // napok
    const inPlan = plan.slots.map(function (s) { return s.recipeId; }).filter(Boolean);
    plan.slots.forEach(function (s) {
      const r = s.recipeId ? App.RECIPES.find(function (x) { return x.id === s.recipeId; }) : null;
      const past = s.date < today;
      const done = cooked[s.date];
      html += '<div class="card plan-day' + (past ? ' past' : '') + (s.date === today ? ' today' : '') + '" data-pdate="' + s.date + '">' +
        '<div class="small plan-dname"><b>' + fmtDay(s.date) + '</b>' + (done ? ' <span class="badge ok">✓ megvolt</span>' : '') + '</div>';
      if (!r) {
        html += '<div class="row" style="gap:8px"><span class="grow small muted">Szabad nap (nem főzöl, vagy elmész valahova)</span>' +
          '<button class="btn" data-pswap="' + s.date + '">+ Recept</button></div></div>';
        return;
      }
      const c = App.recipeCost(r, s.servings, { prices: st.prices });
      const miss = App.scoreRecipe(r, S.haveKeys(), S.daysLeft).missing.length;
      html += '<div class="row plan-recipe" data-popen="' + r.id + '" data-psrv="' + s.servings + '">' + plate(r, 48) +
        '<div class="grow"><div class="name"><b>' + esc(r.name) + '</b></div><div class="small muted">' +
        (s.leftoverOf ? App.ico('recycle', 14) + ' Maradék a ' + esc(App.dayName(s.leftoverOf)) + 'i főzésből' :
          fmtTime(r.time) + ' · ' + s.servings + ' adag · ~' + App.fmtFt(App.roundFt(c.total)) + (goal.id === 'protein' ? ' · ' + App.recipeProtein(r) + ' g fehérje' : '') + (miss && !done ? ' · ' + miss + ' hiányzik' : '')) +
        '</div></div></div>' +
        (past ? '' : '<div class="row plan-btns"><button class="btn" data-pswap="' + s.date + '">' + (s.leftoverOf ? App.ico('pan', 15) + ' Inkább főzök' : App.ico('refresh', 15) + ' Csere') + '</button>' +
          '<button class="btn" data-pfree="' + s.date + '">Szabad nap</button></div>') + '</div>';
    });
    html += '<button class="btn primary block" id="p-tolist" style="margin-top:4px"' + (tot.shop.length ? '' : ' disabled') + '>' + App.ico('cart', 16) + ' ' +
      (tot.shop.length ? tot.shop.length + ' tétel a bevásárlólistára' : 'Mindened megvan a tervhez') + '</button>' +
      '<div class="row" style="gap:8px;margin-top:8px"><button class="btn grow" id="p-reroll2">' + App.ico('refresh', 15) + ' Újratervezés</button><button class="btn grow" id="p-edit2">' + App.ico('gear', 15) + ' Cél és keret</button></div>' +
      '<p class="small muted" style="margin-top:10px">Az árak becsült bolti árak. Ha blokkot olvasol be, a blokk árai lesznek az alapanyagok árai, így a becslés egyre pontosabb.</p>';
    view.innerHTML = html;

    view.querySelectorAll('[data-popen]').forEach(function (el) {
      el.onclick = function () {
        const id = el.getAttribute('data-popen');
        ui.servings[id] = parseInt(el.getAttribute('data-psrv'), 10);
        showRecipe(id);
      };
    });
    view.querySelectorAll('[data-pfree]').forEach(function (b) {
      b.onclick = function () { freeDay(b.getAttribute('data-pfree')); };
    });
    view.querySelectorAll('[data-pswap]').forEach(function (b) {
      b.onclick = function () { swapDialog(b.getAttribute('data-pswap'), inPlan); };
    });
    bindWeekSeg();
    document.getElementById('p-tolist').onclick = function () { planToListDialog(tot.shop); };
    ['p-reroll', 'p-reroll2'].forEach(function (id) { document.getElementById(id).onclick = function () { ui.planSeed++; makePlan(); planFresh('Új terv, ugyanazzal a céllal'); }; });
    ['p-edit', 'p-edit2'].forEach(function (id) { document.getElementById(id).onclick = function () { ui.planEdit = true; render(); window.scrollTo(0, 0); }; });
  }

  // a nap felszabadítása: ha a másnapi maradék ebből jött, az is szabad lesz
  // ha ez a nap az előző napi főzés maradéka volt, az előző nap elég egyszeres adagot főzni
  function unLeftover(date) {
    const st = S.get();
    const slot = planOf(date).slots.find(function (x) { return x.date === date; });
    if (slot && slot.leftoverOf) S.setPlanSlot(slot.leftoverOf, { servings: st.planSettings.people });
  }
  function freeDay(date) {
    const plan = planOf(date);
    plan.slots.forEach(function (x) { if (x.leftoverOf === date) { x.recipeId = null; x.leftoverOf = null; } });
    unLeftover(date);
    S.setPlanSlot(date, { recipeId: null, leftoverOf: null });
    render();
  }

  function swapDialog(date, inPlan) {
    ui.planSearch = '';
    const st = S.get();
    const slot = planOf(date).slots.find(function (x) { return x.date === date; });
    const hasLeftover = planOf(date).slots.some(function (x) { return x.leftoverOf === date; });
    const servings = hasLeftover ? st.planSettings.people * 2 : st.planSettings.people;
    const cur = slot.recipeId ? App.recipeCost(App.RECIPES.find(function (x) { return x.id === slot.recipeId; }), servings, { prices: st.prices }).total : 0;
    function altsHtml() {
      const q = App.normalize(ui.planSearch || '');
      let alts;
      if (q) {
        alts = App.planCandidates(planOpts()).filter(function (r) { return App.normalize(r.name).indexOf(q) !== -1; }).slice(0, 12)
          .map(function (r) { return { recipe: r, cost: App.recipeCost(r, servings, { prices: st.prices }), missing: App.scoreRecipe(r, S.haveKeys(), S.daysLeft).missing }; });
      } else {
        alts = App.planAlternatives(planOpts({ seed: ui.planSeed + ':' + date + ':' + (ui.swapSeed || 0) }), servings, inPlan, 6);
        // olcsóbb lehetőségek külön, ha van mit spórolni
        const cheaper = App.planAlternatives(planOpts({ seed: 'c' + (ui.swapSeed || 0) }), servings, inPlan, 60)
          .filter(function (a) { return cur && a.cost.total < cur * 0.75 && !alts.some(function (x) { return x.recipe.id === a.recipe.id; }); })
          .sort(function (a, b) { return a.cost.total - b.cost.total; }).slice(0, 3);
        alts = alts.concat(cheaper.map(function (a) { a.cheaper = true; return a; }));
      }
      return alts.map(function (a) {
        const diff = cur ? a.cost.total - cur : 0;
        return '<div class="item" data-swpick="' + a.recipe.id + '" style="cursor:pointer">' + plate(a.recipe, 40) +
          '<div class="grow"><div class="name">' + esc(a.recipe.name) + (a.cheaper ? ' <span class="badge ok">olcsóbb</span>' : '') + '</div>' +
          '<div class="small muted">' + fmtTime(a.recipe.time) + ' · ~' + App.fmtFt(App.roundFt(a.cost.total)) +
          (cur && Math.abs(diff) >= 100 ? ' (' + (diff < 0 ? '−' : '+') + App.fmtFt(App.roundFt(Math.abs(diff))) + ')' : '') +
          ' · ' + (a.missing.length ? a.missing.length + ' hiányzik' : 'minden megvan') + '</div></div></div>';
      }).join('') + (alts.length ? '' : '<p class="small muted">Nincs találat.</p>');
    }
    function bindAlts() {
      modalBody.querySelectorAll('[data-swpick]').forEach(function (el) {
        el.onclick = function () {
          const id = el.getAttribute('data-swpick');
          const plan = planOf(date);
          plan.slots.forEach(function (x) { if (x.leftoverOf === date) x.recipeId = id; });
          unLeftover(date);
          S.setPlanSlot(date, { recipeId: id, servings: servings, leftoverOf: null });
          ui.planSearch = '';
          closeModal(); render();
        };
      });
      const more = document.getElementById('sw-more');
      if (more) more.hidden = !!ui.planSearch;
    }
    openModal('<h2>' + fmtDay(date) + '</h2><p class="small muted" style="margin-top:0">Válassz helyette mást' + (cur ? ' (most ~' + App.fmtFt(App.roundFt(cur)) + ')' : '') + '. Elöl az, ami a hűtődhöz a legjobban illik.</p>' +
      '<input type="search" id="sw-q" enterkeyhint="search" placeholder="Keresés a receptek között" value="' + esc(ui.planSearch || '') + '" style="margin-bottom:8px">' +
      '<div id="sw-list">' + altsHtml() + '</div>' +
      '<div class="row" style="margin-top:12px"><button class="btn" id="sw-close">Mégse</button><span class="grow"></span>' +
      '<button class="btn" id="sw-more">' + App.ico('refresh', 15) + ' Mások</button></div>');
    bindAlts();
    const inp = document.getElementById('sw-q');
    // gépelés közben csak a találatok cserélődnek, a mező és a billentyűzet a helyén marad
    inp.oninput = function () {
      clearTimeout(inp._t);
      inp._t = setTimeout(function () { ui.planSearch = inp.value; document.getElementById('sw-list').innerHTML = altsHtml(); bindAlts(); }, 200);
    };
    inp.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); inp.blur(); } };
    document.getElementById('sw-close').onclick = function () { ui.planSearch = ''; closeModal(); };
    document.getElementById('sw-more').onclick = function () { ui.swapSeed = (ui.swapSeed || 0) + 1; document.getElementById('sw-list').innerHTML = altsHtml(); bindAlts(); };
  }

  function planToListDialog(items) {
    // V7.12: laktózérzékenységnél a laktózmentes változat kerül a listára
    items.forEach(function (it) { if (it.key) it.name = recipeIngName(it.key); });
    openModal('<h2>Bevásárlólista a tervből</h2><p class="small muted" style="margin-top:0">A hűtődben lévőket levontam, és egész csomagra kerekítettem. Vedd ki, amire nincs szükség.</p>' +
      items.map(function (it, i) {
        return '<label class="check" style="align-items:flex-start"><input type="checkbox" checked data-pli="' + i + '"><span class="grow"><b>' + esc(it.name) + '</b> ' +
          '<span class="small muted">' + esc(App.fmtPack(it)) + (it.need ? ' (kell ~' + esc(App.fmtQty(it.need, it.unit)) + ')' : '') +
          (it.partial ? ', van belőle otthon' : '') + '</span><br><span class="small muted">' + esc(it.recipes.join(', ')) + '</span></span>' +
          '<span class="small" style="white-space:nowrap">~' + App.fmtFt(App.roundFt(it.price)) + '</span></label>';
      }).join('') +
      '<div class="row" style="margin-top:12px"><button class="btn" id="pl-cancel">Mégse</button><span class="grow"></span><button class="btn primary" id="pl-ok">Listára</button></div>');
    document.getElementById('pl-cancel').onclick = closeModal;
    document.getElementById('pl-ok').onclick = function () {
      const chosen = Array.prototype.filter.call(modalBody.querySelectorAll('[data-pli]'), function (c) { return c.checked; })
        .map(function (c) {
          const it = items[parseInt(c.getAttribute('data-pli'), 10)];
          return { name: it.name, key: it.key, packs: it.packs, price: it.price, amount: App.fmtPack(it) };
        });
      const n = S.setPlanList(chosen, planKey());
      closeModal();
      toast(n ? n + ' tétel a bevásárlólistán' : 'A lista frissítve');
      ui.listView = 'lista'; try { localStorage.setItem('hutoapp.lview', 'lista'); } catch (e) {}
      render();
    };
  }

  // ---------- Bevásárlólista (V3) ----------
  function renderShopping() {
    const all = S.get().shopping;
    // V7.12: szűrés ételre – melyik recepthez vásárolsz (a tervből és a kézzel felírt tételek külön csoport)
    const tags = function (s) { const rs = s.recipes || (s.recipeId ? [s.recipeId] : []); return rs.length ? rs : [s.fromPlan ? '__plan' : '__kezi']; };
    const fc = {};
    all.forEach(function (s) { if (!s.done) tags(s).forEach(function (t) { fc[t] = (fc[t] || 0) + 1; }); });
    const rname = function (id) { const r = App.RECIPES.find(function (x) { return x.id === id; }); return r ? r.name : ''; };
    const foodIds = Object.keys(fc).filter(function (t) { return t.indexOf('__') !== 0 && rname(t); }).sort(function (a, b) { return rname(a).localeCompare(rname(b), 'hu'); })
      .concat(['__plan', '__kezi'].filter(function (t) { return fc[t]; }));
    if (!ui.listFood || (ui.listFood !== 'mind' && !fc[ui.listFood])) ui.listFood = 'mind';
    const fsel = ui.listFood;
    const list = fsel === 'mind' ? all : all.filter(function (s) { return tags(s).indexOf(fsel) !== -1; });
    const open = list.filter(function (s) { return !s.done; });
    const done = list.filter(function (s) { return s.done; });
    // V4: becsült végösszeg (a tervből jött tételeknél a kiszerelés ára, kézi tételnél egy csomag becsült ára)
    const itemPrice = function (s) { return s.price || (s.key && App.packInfo ? App.packInfo(s.key, S.get().prices).price : 0); };
    const sum = open.reduce(function (a, s) { return a + itemPrice(s); }, 0);
    const foodChips = foodIds.length >= 2 ? '<div class="ls-foods"><div class="small muted ls-foods-q">Melyik ételhez vásárolsz?</div><div class="chips scroll">' +
      [['mind', 'Mind', all.filter(function (s) { return !s.done; }).length]].concat(foodIds.map(function (t) { return [t, t === '__plan' ? 'Heti terv' : t === '__kezi' ? 'Kézzel felírt' : rname(t).replace(/\s*\(.*$/, ''), fc[t]]; })).map(function (o) {
        return '<button class="chip' + (fsel === o[0] ? ' on' : '') + '" data-lfood="' + esc(o[0]) + '" aria-pressed="' + (fsel === o[0]) + '">' + esc(o[1]) + ' <span class="ct-n">' + o[2] + '</span></button>';
      }).join('') + '</div></div>' : '';
    let html = listSeg() + foodChips + (open.length && sum ? '<div class="card small" style="padding:10px 14px">Becsült végösszeg: <b>~' + App.fmtFt(App.roundFt(sum)) + '</b> <span class="muted">(' + open.length + ' tétel, csomagárakkal)</span></div>' : '') + (list.length ? '<div class="list-progress"><div class="bar"><i style="width:' + Math.round(done.length / list.length * 100) + '%"></i></div><span class="small muted"><b>' + done.length + '/' + list.length + '</b> megvéve</span></div>' : '') +
      '<div class="card"><form id="ls-form" class="ls-form" autocomplete="off">' +
      '<div class="sug-wrap"><input type="text" id="ls-name" placeholder="Mit kell venni?" aria-label="Mit kell venni? Többet vesszővel is írhatsz." required enterkeyhint="done"></div>' +
      '<button class="btn primary" type="submit">Hozzáad</button></form><p class="small muted" style="margin:6px 2px 0">Többet is írhatsz vesszővel. Ami már a listán van, összeadódik.</p></div>';
    if (!list.length) {
      html += '<div class="empty"><div class="big">' + App.ico('cart', 40) + '</div><p>Üres a lista.</p><p class="small">Írd be fent, mit kell venni, vagy egy receptnél a „Listára” gomb ide teszi, ami hiányzik.</p></div>';
    }
    function row(s) {
      const rids = (s.recipes || (s.recipeId ? [s.recipeId] : []));
      const rn = rids.map(function (id) { const r = App.RECIPES.find(function (x) { return x.id === id; }); return r ? r.name : ''; }).filter(Boolean);
      const amt = s.amount || (!s.fromPlan && s.qty > 1 ? s.qty + '×' : '');
      return '<div class="item ls-item' + (s.done ? ' done' : '') + '" data-lid="' + s.id + '">' +
        '<input type="checkbox" class="lcheck"' + (s.done ? ' checked' : '') + ' aria-label="megvettem">' +
        '<div class="grow"><div class="name">' + esc(s.name) + (amt ? ' <span class="ls-amt">' + esc(amt) + '</span>' : '') + byTag(s.by) + (s.fromPlan === 'next' ? ' <span class="badge">jövő hét</span>' : '') + '</div>' + (rn.length ? '<div class="small muted ls-rec">' + esc(rn.join(', ')) + '</div>' : '') + '</div>' +
        (s.price ? '<span class="small muted" style="white-space:nowrap">~' + App.fmtFt(App.roundFt(s.price)) + '</span>' : '') +
        '<button class="btn icon" data-ldel="1" aria-label="törlés">' + ICON.close + '</button></div>';
    }
    // V7.8: témák szerint (zöldség, gyümölcs, hús…), kis elválasztó fejléccel – a bolti sorrendben
    const SHOP_ORDER = ['zoldseg', 'gyumolcs', 'hus', 'tejtermek', 'pekaru', 'kamra', 'fuszer', 'egyeb'];
    const catOf = function (s) {
      let k = s.key;
      if (!k && App.classifyLine) { const c = App.classifyLine(s.name, S.get().aliases); if (c && c.kind === 'item') k = c.key; }
      const ing = k ? App.ingredientByKey(k) : null;
      return ing && SHOP_ORDER.indexOf(ing.cat) !== -1 ? ing.cat : 'egyeb';
    };
    if (open.length) {
      const groups = {};
      open.forEach(function (s) { (groups[catOf(s)] = groups[catOf(s)] || []).push(s); });
      SHOP_ORDER.forEach(function (id) {
        if (!groups[id]) return;
        const cat = App.CATEGORIES.find(function (c) { return c.id === id; });
        groups[id].sort(function (a, b) { return a.name.localeCompare(b.name, 'hu'); });
        html += '<div class="cat-title ls-cat">' + (cat ? '<span class="ct-ico">' + cat.icon + '</span>' + esc(cat.name.replace(/ \(.*\)$/, '')) : 'Egyéb') + ' <span class="ct-n">' + groups[id].length + '</span></div>' + groups[id].map(row).join('');
      });
    }
    if (done.length) {
      html += '<div class="cat-title">Megvettem (' + done.length + ')</div>' + done.map(row).join('') +
        '<button class="btn primary block" id="ls-tofridge" style="margin-top:8px">Bepipáltak a hűtőbe</button>';
    }
    if (open.length) html += '<button class="btn block" id="ls-share" style="margin-top:8px">Lista megosztása</button>';
    view.innerHTML = html;
    view.querySelectorAll('[data-lfood]').forEach(function (b) { b.onclick = function () { ui.listFood = b.getAttribute('data-lfood'); const y = scrollY; render(); scrollTo(0, y); }; });

    attachSuggest(document.getElementById('ls-name'), { multi: true });
    document.getElementById('ls-form').onsubmit = function (e) {
      e.preventDefault();
      const v = document.getElementById('ls-name').value;
      S.addToList(v.split(','));
      render();
      document.getElementById('ls-name').focus();
    };
    view.querySelectorAll('[data-lid]').forEach(function (row) {
      const id = row.getAttribute('data-lid');
      row.querySelector('.lcheck').onchange = function () { S.toggleListItem(id); render(); };
      row.querySelector('[data-ldel]').onclick = function () { S.removeListItem(id); render(); };
    });
    const tf = document.getElementById('ls-tofridge');
    if (tf) tf.onclick = function () {
      const r = S.boughtToFridge();
      toast(r.moved ? r.moved + ' tétel a hűtőben' : 'Lista frissítve');
      render();
    };
    const sh = document.getElementById('ls-share');
    if (sh) sh.onclick = function () {
      const text = 'Bevásárlólista:\n' + open.map(function (s) { return '• ' + s.name + (s.amount ? ' (' + s.amount + ')' : s.qty > 1 && !s.fromPlan ? ' (' + s.qty + '×)' : ''); }).join('\n');
      function manual() {
        openModal('<h2>Lista megosztása</h2><p class="small muted">Jelöld ki és másold ki a szöveget:</p><textarea readonly style="min-height:200px;font-family:var(--font)">' + esc(text) + '</textarea>' +
          '<div class="row" style="margin-top:12px"><span class="grow"></span><button class="btn primary" id="sh-close">Kész</button></div>');
        document.getElementById('sh-close').onclick = closeModal;
      }
      function copy() {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { toast('Vágólapra másolva'); }, manual);
        else manual();
      }
      if (navigator.share) navigator.share({ title: 'Bevásárlólista', text: text }).catch(function (e) { if (!e || e.name !== 'AbortError') copy(); });
      else copy();
    };
  }

  // ---------- Kérdezz / chat (V3) ----------
  // V7.5: a recept chat (ui.rchat) külön üzenetlistát használ; minden chat-művelet ezen keresztül megy
  function chatMsgs() { return ui.rchat ? ui.rchat.msgs : S.get().chat; }
  function addMsg(m, target) {
    const t = target === undefined ? ui.rchat : target;
    if (t) t.msgs.push(Object.assign({ at: Date.now() }, m)); else S.addChat(m);
  }
  function exitRecipeChat(toRecipe) {
    const rid = ui.rchat && ui.rchat.rid; ui.rchat = null; ui.chatRecipe = null;
    if (toRecipe && rid) { go(ui.prevTab && ui.prevTab !== 'chat' ? ui.prevTab : 'receptek'); showRecipe(rid); } else render();
  }
  function chatCtx() {
    const st = S.get();
    // az utolsó javaslatlista a „mást” kéréshez
    const lastBot = chatMsgs().slice().reverse().find(function (m) { return m.from === 'bot'; });
    return {
      have: S.haveKeys(), daysLeft: S.daysLeft, profile: st.profile, recipeId: ui.chatRecipe || null,
      items: st.items, shopping: st.shopping, plan: st.plan, planSettings: st.planSettings, prices: st.prices,
      stats: S.recipeStats(), today: S.isoDate(new Date()),
      wished: st.wishlist.reduce(function (m, w) { if (w.recipeId) m[w.recipeId] = true; return m; }, {}),
      last: lastBot && lastBot.pool ? { pool: lastBot.pool, shown: lastBot.shown || 0, query: lastBot.query || null } : null,
      planSaid: st.chat.some(function (m) { return m.from === 'bot' && /heti tervedben ma/.test(m.text || ''); })
    };
  }
  const SPARK = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2.5l1.9 5.6 5.6 1.9-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.9z"/><path d="M19 15l.8 2.2 2.2.8-2.2.8L19 21l-.8-2.2-2.2-.8 2.2-.8z" opacity=".7"/></svg>';
  const SEND = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  const CHAT_STARTERS = [
    ['pan', 'Mit főzzek ma?', 'a hűtőd alapján'],
    ['timer', 'Mi jár le?', 'mentsük meg, ami romlik'],
    ['calendar', 'Tervezd meg a hetet 2 főre', 'bevásárlólistával együtt'],
    ['coins', 'Mennyibe kerül a lecsó?', 'becsült bolti árakkal'],
    ['refresh', 'Mivel helyettesíthetem a tejfölt?', 'ha épp kifogyott'],
    ['leaf', 'Valami gyors vega vacsora', '30 perc alatt']
  ];
  function sendChat(text) {
    text = String(text || '').trim();
    if (!text) return;
    const target = ui.rchat || null;
    addMsg({ from: 'me', text: text }, target);
    const reply = App.chatReply(text, chatCtx());
    (reply.actions || []).forEach(function (a) {
      if (a.type === 'wish') S.addWish({ url: a.url, recipeId: a.recipeId, title: a.title });
      if (a.type === 'list') S.addToList(a.items);
      if (a.type === 'setplan') { S.setPlanSettings(a.settings); S.setPlan(a.slots); }
    });
    const botMsg = { from: 'bot', text: reply.text, recipes: reply.recipes || [],
      pool: reply.pool ? reply.pool.slice(0, 40) : undefined, shown: reply.shown, query: reply.query || undefined,
      offer: (reply.actions || []).filter(function (a) { return a.type === 'offer-list'; })[0] || null,
      planLink: (reply.actions || []).some(function (a) { return a.type === 'setplan'; }) || undefined,
      quick: reply.quick || undefined, facts: reply.facts || undefined,
      timer: reply.timer ? { end: Date.now() + reply.timer.sec * 1000, sec: reply.timer.sec, label: reply.timer.label } : undefined };
    if (botMsg.timer) startChatTicker();
    if (ui.tab !== 'chat') { addMsg(botMsg, target); return; }
    // a válasz egy rövid „gépel…” után érkezik, hogy élőbb legyen a beszélgetés
    // több gyors kérdésnél a válaszok sorban érkeznek, egyik sem vész el
    ui.chatPending = (ui.chatPending || 0) + 1;
    ui.chatTyping = true; render();
    const delay = 450 + Math.min(500, reply.text.length * 2);
    sendChat._q = Math.max(Date.now(), sendChat._q || 0) + delay;
    setTimeout(function () {
      ui.chatPending--; ui.chatTyping = ui.chatPending > 0; ui.chatFresh = true;
      if (target && target !== ui.rchat) return; // közben kiléptünk a recept chatből
      addMsg(botMsg, target);
      if (ui.tab === 'chat') render();
    }, sendChat._q - Date.now());
  }
  // V5.5: időzítő a chatben – gyűrűs visszaszámláló, +1 perc, leállítás; lejártakor rezeg, csipog és értesít
  function timerHtml(m, i) {
    const left = Math.max(0, Math.round((m.timer.end - Date.now()) / 1000));
    const done = m.timerDone || left === 0;
    return '<div class="ch-timer' + (done ? ' done' : '') + '" data-tend="' + m.timer.end + '" data-tsec="' + m.timer.sec + '" data-ti="' + i + '">' +
      '<span class="ct-ring" style="--p:' + (done ? 100 : Math.round((1 - left / m.timer.sec) * 100)) + '">' + App.ico('timer', 20) + '</span>' +
      '<span class="grow"><b class="ct-left">' + (m.timer.stopped ? 'Leállítva' : done ? 'Lejárt' : fmtClock(left)) + '</b><span class="small muted">' + esc(m.timer.label) + ' · ' + App.fmtDur(m.timer.sec) + '</span></span>' +
      (done ? '' : '<button class="chip" data-tadd="' + i + '">+1 perc</button><button class="btn icon-btn" data-tstop="' + i + '" aria-label="Leállítás">' + ICON.close + '</button>') + '</div>';
  }
  function fmtClock(sec) { const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s2 = sec % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s2).padStart(2, '0'); }
  let chatTicker = null;
  function startChatTicker() { if (!chatTicker) chatTicker = setInterval(tickTimers, 1000); }
  function beep() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      const ac = new AC();
      [0, 0.18].forEach(function (t0, k) {
        const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = k ? 988 : 659; o.connect(g); g.connect(ac.destination);
        g.gain.setValueAtTime(0.0001, ac.currentTime + t0); g.gain.exponentialRampToValueAtTime(0.12, ac.currentTime + t0 + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + t0 + 0.5); o.start(ac.currentTime + t0); o.stop(ac.currentTime + t0 + 0.55);
      });
    } catch (e) { /* hang nélkül is jó */ }
  }
  function tickTimers() {
    const chat = chatMsgs() || [];
    let running = 0;
    chat.forEach(function (m, i) {
      if (!m.timer || m.timerDone) return;
      const left = Math.max(0, Math.round((m.timer.end - Date.now()) / 1000));
      const el = document.querySelector('.ch-timer[data-ti="' + i + '"]');
      if (el) { el.querySelector('.ct-left').textContent = left ? fmtClock(left) : 'Lejárt'; el.querySelector('.ct-ring').style.setProperty('--p', Math.round((1 - left / m.timer.sec) * 100)); }
      if (!left) {
        m.timerDone = true; S.touch && S.touch();
        toast(m.timer.label + ': lejárt az idő');
        if (navigator.vibrate) navigator.vibrate(150); // V7.5: finom jelzés, nem riasztó
        beep();
        if (ui.tab === 'chat') render();
      } else running++;
    });
    if (!running && chatTicker) { clearInterval(chatTicker); chatTicker = null; }
  }
  setTimeout(function () { if ((S.get().chat || []).some(function (m) { return m.timer && !m.timerDone; })) startChatTicker(); }, 0);
  function chatRecipeCard(id) {
    const r = App.RECIPES.find(function (x) { return x.id === id; });
    if (!r) return '';
    const s = App.scoreRecipe(r, S.haveKeys(), S.daysLeft);
    return '<button class="mrc" data-open="' + id + '">' + plate(r, 52) + '<span class="mrc-name">' + esc(r.name) + '</span>' +
      '<span class="mrc-meta">' + fmtTime(r.time) + ' · ' + (s.missing.length ? s.missing.length + ' hiányzik' : 'minden megvan') + '</span></button>';
  }
  // V7.2: javaslat sorként – tányér, név, idő, ár, mi hiányzik
  function chatRecipeRow(id) {
    const r = App.RECIPES.find(function (x) { return x.id === id; });
    if (!r) return '';
    const s = App.scoreRecipe(r, S.haveKeys(), S.daysLeft);
    const miss = s.missing.length ? '<span class="mr-miss">Hiányzik: ' + esc(s.missing.map(ingName).join(', ').toLowerCase()) + '</span>' : '<span class="mr-ok">Minden itthon van</span>';
    return '<button class="mr" data-open="' + id + '">' + plate(r, 46) + '<span class="mr-body"><b class="mr-name">' + esc(r.name) + '</b>' +
      '<span class="mr-meta">' + fmtTime(r.time) + ' · ~' + App.fmtFt(App.roundFt(costPerServing(r))) + '/adag</span>' + miss + '</span>' +
      '<span class="mr-go" aria-hidden="true">›</span></button>';
  }
  function linkify(t) {
    return esc(t).replace(/\n/g, '<br>').replace(/(https?:\/\/[^\s<]+)/g, function (u) {
      let host = u; try { host = new URL(u.replace(/&amp;/g, '&')).hostname.replace(/^www\./, ''); } catch (e) {}
      return '<a href="' + u + '" target="_blank" rel="noopener">' + host + ' ↗</a>';
    });
  }
  function renderChat() {
    const msgs = chatMsgs();
    const cur = ui.chatRecipe ? App.RECIPES.find(function (r) { return r.id === ui.chatRecipe; }) : null;
    let html = '<div class="chat">';
    // V7.5: recept chat – felül mindig látszik, melyik receptről van szó; a fejléc vissza gombja a recepthez visz
    if (ui.rchat && cur) html += '<div class="rch-head"><button class="rch-card" id="ch-recipe" type="button">' + plate(cur, 44) + '<span class="grow"><span class="rch-k">Kérdések erről a receptről</span><b>' + esc(cur.name) + '</b></span>' +
      '<span class="rch-open">Recept ' + App.ico('arrowR', 14) + '</span></button></div><p class="rch-note">' + App.ico('chat', 13) + ' Külön beszélgetés erről a receptről. A fő chatbe nem kerül be, és ha kilépsz, eltűnik.</p>';
    else if (cur) html += '<div class="chat-ctx">' + plate(cur, 28) + '<span class="grow small">Erről beszélgetünk: <b>' + esc(cur.name) + '</b></span><button class="btn icon" id="ch-noctx" aria-label="kilépés">' + ICON.close + '</button></div>';
    if (ui.rchat) { /* a recept chatben nincs kezdőképernyő és „Új beszélgetés” */ }
    else if (!msgs.length && !ui.chatTyping) {
      html += '<div class="chat-hero"><div class="orb">' + SPARK + '</div><h2>Miben segíthetek?</h2>' +
        '<p class="small muted">Kérdezz a főzésről, a hűtődről vagy a heti tervről, vagy illessz be egy TikTok / Insta receptlinket.</p></div>' +
        '<div class="starters">' + CHAT_STARTERS.map(function (x) {
          return '<button class="starter" data-say="' + esc(x[1]) + '"><span class="st-ico">' + App.ico(x[0], 20) + '</span><b>' + esc(x[1]) + '</b><span class="small muted">' + esc(x[2]) + '</span></button>';
        }).join('') + '</div>';
    } else {
      html += '<div class="chat-top"><button class="chip" id="ch-clear">' + App.ico('plus', 15) + ' Új beszélgetés</button></div>';
    }
    msgs.forEach(function (m, i) {
      const last = i === msgs.length - 1;
      const anim = last && ui.chatFresh ? ' in' : '';
      if (m.from === 'me') { html += '<div class="msg me' + anim + '">' + linkify(m.text) + '</div>'; return; }
      // V7.2: javaslatlistánál a buborékban csak a bevezető áll, a receptek alatta, kártyalistában (nem kétszer)
      const asList = m.pool && m.recipes && m.recipes.length;
      const txt = asList ? String(m.text).split('\n').filter(function (l) { return !/^• |^\(Írd, hogy/.test(l); }).join('\n') : m.text;
      html += '<div class="bot-row' + anim + '"><span class="avatar">' + SPARK + '</span><div class="bot-col"><div class="msg bot">' + linkify(txt) + '</div>';
      if (m.facts && m.facts.length) html += '<div class="ch-facts">' + m.facts.map(function (f) { return '<div class="rv-fact">' + App.ico(f.icon, 18) + '<b>' + esc(f.val) + '</b><span>' + esc(f.lab) + '</span></div>'; }).join('') + '</div>';
      if (m.timer) html += timerHtml(m, i);
      if (asList || (m.recipes && m.recipes.length && m.recipes.length <= 2)) html += '<div class="mrl">' + m.recipes.map(chatRecipeRow).join('') + '</div>';
      else if (m.recipes && m.recipes.length) html += '<div class="mrc-row">' + m.recipes.map(chatRecipeCard).join('') + '</div>';
      const acts = [];
      if (m.offer && !m.offerDone) acts.push('<button class="chip on" data-offer="' + i + '">' + App.ico('cart', 15) + ' Hiányzók listára</button>');
      if (m.planLink) acts.push('<button class="chip on" data-goplan="1">' + App.ico('calendar', 15) + ' Heti terv megnyitása</button>');
      if (acts.length) html += '<div class="msg-recipes">' + acts.join('') + '</div>';
      html += '</div></div>';
    });
    if (ui.chatTyping) html += '<div class="bot-row in"><span class="avatar">' + SPARK + '</span><div class="msg bot typing"><i></i><i></i><i></i></div></div>';
    // V7.2: gyors válaszok a beszélgetésben, az utolsó válasz alatt (nem a beviteli mezőnél)
    const lastBot = msgs.length && msgs[msgs.length - 1].from === 'bot' ? msgs[msgs.length - 1] : null;
    const quick = lastBot && lastBot.quick ? lastBot.quick : lastBot && lastBot.pool && lastBot.recipes && lastBot.recipes.length ? ['Mást', 'Valami gyorsat', 'Olcsóbbat', 'Vega'] : (ui.rchat ? ['Mivel helyettesíthetem?', 'Mit igyak mellé?', 'Mennyi ideig tart?'] : msgs.length ? ['Mit főzzek ma?', 'Mi jár le?'] : []);
    if (quick.length && !ui.chatTyping) html += '<div class="ch-quick' + (ui.chatFresh ? ' in' : '') + '">' + quick.map(function (q) { return '<button type="button" class="chip" data-say="' + esc(q) + '">' + esc(q) + '</button>'; }).join('') + '</div>';
    html += '</div>';
    html += '<form id="ch-form" class="chat-input">' +
      '<div class="ci-row"><input type="text" id="ch-text" placeholder="' + (ui.rchat ? 'Kérdezz a receptről…' : 'Kérdezz bármit…') + '" autocomplete="off" enterkeyhint="send">' +
      '<button class="send" type="submit" aria-label="Küldés" disabled>' + SEND + '</button></div></form>';
    view.innerHTML = html;
    ui.chatFresh = false;
    const inp = document.getElementById('ch-text');
    const sendBtn = view.querySelector('.chat-input .send');
    inp.value = ui.chatDraft || '';
    sendBtn.disabled = !inp.value.trim();
    inp.oninput = function () { ui.chatDraft = inp.value; sendBtn.disabled = !inp.value.trim(); };
    document.getElementById('ch-form').onsubmit = function (e) {
      e.preventDefault();
      const v = inp.value; ui.chatDraft = '';
      sendChat(v);
      const ni = document.getElementById('ch-text'); if (ni) ni.focus();
    };
    view.querySelectorAll('[data-say]').forEach(function (b) { b.onclick = function () { sendChat(b.getAttribute('data-say')); }; });
    view.querySelectorAll('[data-open]').forEach(function (b) { b.onclick = function () { showRecipe(b.getAttribute('data-open')); }; });
    view.querySelectorAll('[data-goplan]').forEach(function (b) { b.onclick = function () { ui.listView = 'terv'; go('lista'); }; });
    view.querySelectorAll('[data-offer]').forEach(function (b) {
      b.onclick = function () {
        const m = chatMsgs()[parseInt(b.getAttribute('data-offer'), 10)];
        // V7.12: ha a recept ismert, a mennyiséggel és a laktózmentes névvel kerül a listára
        const or = m.offer.recipeId && App.RECIPES.find(function (x) { return x.id === m.offer.recipeId; });
        const om = or ? App.scoreRecipe(or, S.haveKeys(), S.daysLeft).missing : [];
        const n = S.addToList(om.length ? listEntries(or, om) : m.offer.items, m.offer.recipeId);
        m.offerDone = true; addMsg({ from: 'bot', text: n ? 'Felírtam: ' + (om.length ? om.map(recipeIngName) : m.offer.items).join(', ') + '.' : 'Ezek már a listán vannak.' });
        render();
      };
    });
    const nc = document.getElementById('ch-noctx'); if (nc) nc.onclick = function () { ui.chatRecipe = null; render(); };
    const cr = document.getElementById('ch-recipe'); if (cr) cr.onclick = function () { showRecipe(ui.rchat.rid); };
    const cl = document.getElementById('ch-clear'); if (cl) cl.onclick = function () { S.clearChat(); render(); };
    view.querySelectorAll('[data-tadd]').forEach(function (b) {
      b.onclick = function () { const m = chatMsgs()[parseInt(b.getAttribute('data-tadd'), 10)]; if (!m || !m.timer) return; m.timer.end = Math.max(Date.now(), m.timer.end) + 60000; m.timer.sec += 60; m.timerDone = false; S.touch && S.touch(); startChatTicker(); tickTimers(); };
    });
    view.querySelectorAll('[data-tstop]').forEach(function (b) {
      b.onclick = function () { const m = chatMsgs()[parseInt(b.getAttribute('data-tstop'), 10)]; if (!m || !m.timer) return; m.timerDone = true; m.timer.stopped = true; S.touch && S.touch(); render(); };
    });
    tickTimers();
    if ((chatMsgs() || []).some(function (m) { return m.timer && !m.timerDone; })) startChatTicker();
    if (msgs.length || ui.chatTyping) chatToBottom();
  }
  // a képek, kártyák és a belépő animáció után is a legalján maradjon
  function chatToBottom() {
    const msgs = chatMsgs() || [];
    if (!msgs.length && !ui.chatTyping) return;
    const down = function () { if (ui.tab === 'chat') window.scrollTo(0, document.documentElement.scrollHeight); };
    down(); requestAnimationFrame(down); setTimeout(down, 120); setTimeout(down, 450);
  }

  // ---------- V6: Fiók – Egyedül / Háztartás ----------
  function hhOn() { const h = S.get().household; return !!(h && h.mode === 'haztartas' && h.code); }
  function byTag(name) {
    const h = S.get().household;
    if (!name || !hhOn() || (h.me && h.me.name === name)) return '';
    return '<span class="by-tag">' + esc(name) + '</span>';
  }
  function initials(n) { return String(n || '?').trim().split(/\s+/).map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase(); }
  function syncLine() {
    const s = App.sync.status();
    const t = s.lastOk ? new Date(s.lastOk).toLocaleTimeString('hu-HU', { hour: '2-digit', minute: '2-digit' }) : '';
    if (s.state === 'offline') return '<span class="sync-dot off"></span>Nincs internet. Amint lesz, feltöltöm a változásokat.';
    if (s.state === 'error') return '<span class="sync-dot err"></span>Most nem sikerült szinkronizálni' + (t ? ' (utoljára ' + t + ')' : '') + '.';
    if (s.state === 'syncing' && !t) return '<span class="sync-dot"></span>Szinkronizálás…';
    return '<span class="sync-dot ok"></span>Közös adat naprakész' + (t ? ', ' + t : '');
  }
  function sizeChips(cur, min, attr) {
    return '<div class="chips">' + [2, 3, 4, 5].map(function (n) {
      const dis = n < min;
      return '<button class="chip' + (n === cur ? ' on' : '') + '" ' + attr + '="' + n + '"' + (dis ? ' disabled' : '') + ' aria-pressed="' + (n === cur) + '">' + n + ' fő</button>';
    }).join('') + '</div>';
  }
  function householdCardHtml() {
    const h = S.get().household;
    const mode = h.mode === 'haztartas' ? 'haztartas' : 'egyedul';
    const ok = App.sync.configured();
    let html = '<div class="card stack" id="hh-card"><h2>Fiók</h2>' +
      '<div class="seg" role="radiogroup" aria-label="Fiók típusa">' + [['egyedul', 'Egyedül'], ['haztartas', 'Háztartás']].map(function (x) {
        return '<button data-hhmode="' + x[0] + '" class="' + (mode === x[0] ? 'on' : '') + '" role="radio" aria-checked="' + (mode === x[0]) + '">' + App.ico(x[0] === 'egyedul' ? 'smile' : 'users', 16) + ' ' + x[1] + '</button>';
      }).join('') + '</div>';
    if (mode === 'egyedul') {
      return html + '<p class="small muted" style="margin:0">Minden adat csak ezen a telefonon van, internet és bejelentkezés nélkül. Ha a lakótársaiddal, családoddal közös hűtőt és bevásárlólistát szeretnél, válts Háztartásra.</p></div>';
    }
    const myName = (h.me && h.me.name) || '';
    if (!h.code) {
      html += '<p class="small muted" style="margin:0">Háztartásban akár 5-en használjátok ugyanazt a hűtőt, bevásárlólistát és heti tervet, és bárki feltölthet blokkot. Az ízlésprofil, a napló és a chat mindenkinek saját marad.</p>' +
        (ok ? '' : '<p class="small hh-warn">' + App.ico('alert', 15) + ' A közös szerver még nincs bekapcsolva ebben a verzióban, ezért most csak helyben tudod beállítani.</p>') +
        '<label class="small"><span><b>A neved</b> <span class="muted">(ezt látják a többiek)</span></span><input type="text" id="hh-me" maxlength="24" placeholder="pl. Dani" value="' + esc(myName) + '" autocomplete="nickname"></label>' +
        '<div class="hh-box"><div class="small"><b>Új háztartás</b></div>' +
        '<label class="small"><span>Neve <span class="muted">(nem kötelező)</span></span><input type="text" id="hh-name" maxlength="40" placeholder="pl. Radnóti 12" value="' + esc(h.name || '') + '"></label>' +
        '<div class="small">Hány fő lehet benne?</div>' + sizeChips(h.size || 2, 2, 'data-hhsize') +
        '<button class="btn primary block" id="hh-create"' + (ok ? '' : ' disabled') + '>' + App.ico('home', 16) + ' Háztartás létrehozása</button>' +
        '<p class="small muted" style="margin:0">A mostani hűtőd, listád és blokkjaid lesznek a közös kiindulás.</p></div>' +
        '<div class="hh-box"><div class="small"><b>Csatlakozás meghívókóddal</b></div>' +
        '<input type="text" id="hh-code" maxlength="9" placeholder="pl. K7MQ2X9A" value="' + esc(ui.joinCode || '') + '" autocapitalize="characters" autocomplete="off" spellcheck="false" class="hh-code-in" aria-label="Meghívókód">' +
        '<label class="check"><input type="checkbox" id="hh-bring"> Az eddigi hűtőm és listám is kerüljön a közösbe</label>' +
        '<button class="btn block" id="hh-join"' + (ok ? '' : ' disabled') + '>' + App.ico('arrowR', 16) + ' Csatlakozás</button></div>';
      return html + '</div>';
    }
    const members = h.members || [];
    html += '<div class="hh-head"><div class="grow"><div class="hh-title">' + esc(h.name || 'Háztartás') + '</div>' +
      '<div class="small muted">' + members.length + ' / ' + h.size + ' fő · kód: <b class="hh-code">' + esc(h.code) + '</b></div></div>' +
      '<button class="btn" id="hh-invite">' + App.ico('share', 16) + ' Meghívás</button></div>' +
      '<ul class="hh-members">' + members.map(function (m) {
        const mine = h.me && m.id === h.me.id;
        return '<li><span class="hh-av" aria-hidden="true">' + esc(initials(m.name)) + '</span><span class="grow">' + esc(m.name || 'Névtelen') + (mine ? ' <span class="muted small">(te)</span>' : '') + '</span></li>';
      }).join('') +
      (members.length < h.size ? '<li class="hh-free"><span class="hh-av" aria-hidden="true">' + App.ico('plus', 14) + '</span><span class="grow muted small">Még ' + (h.size - members.length) + ' hely szabad. Küldd el a meghívót.</span></li>' : '') + '</ul>' +
      '<div class="small">Hány fő lehet benne?</div>' + sizeChips(h.size, Math.max(2, members.length), 'data-hhsz') +
      '<label class="small"><b>A neved</b><input type="text" id="hh-me2" maxlength="24" value="' + esc(myName) + '" autocomplete="nickname"></label>' +
      '<p class="small muted" style="margin:0">Közös: hűtő, bevásárlólista, blokkok, heti terv, „mindig van otthon”. Saját: ízlésprofil, napló, chat.</p>' +
      '<div class="row hh-sync"><span class="small grow" id="hh-sync">' + syncLine() + '</span><button class="btn icon" id="hh-refresh" aria-label="Frissítés most">' + App.ico('refresh', 18) + '</button></div>' +
      '<button class="btn danger" id="hh-leave">Kilépés a háztartásból</button>';
    return html + '</div>';
  }
  function bindHousehold() {
    const h = S.get().household;
    const busy = function (b, on) { if (b) { b.disabled = on; b.classList.toggle('loading', on); } };
    view.querySelectorAll('[data-hhmode]').forEach(function (b) {
      b.onclick = function () {
        const m = b.getAttribute('data-hhmode');
        if (m === h.mode) return;
        if (m === 'egyedul' && h.code) {
          if (!confirm('Kilépsz a háztartásból? A közös hűtő és lista a többieknél megmarad.')) return;
          App.sync.leave().then(function () { S.setHousehold({ mode: 'egyedul' }); toast('Kiléptél, most egyedül használod'); render(); });
          return;
        }
        S.setHousehold({ mode: m });
        render();
      };
    });
    view.querySelectorAll('[data-hhsize]').forEach(function (b) {
      b.onclick = function () { S.setHousehold({ size: parseInt(b.getAttribute('data-hhsize'), 10) }); view.querySelectorAll('[data-hhsize]').forEach(function (x) { x.classList.toggle('on', x === b); }); };
    });
    view.querySelectorAll('[data-hhsz]').forEach(function (b) {
      b.onclick = function () {
        const n = parseInt(b.getAttribute('data-hhsz'), 10);
        App.sync.settings(undefined, n).then(function () { toast('Most már ' + n + ' fő lehet a háztartásban'); render(); }, function (e) { toast(App.sync.errText(e)); });
      };
    });
    const meIn = document.getElementById('hh-me');
    if (meIn) meIn.onchange = function () { const n = meIn.value.trim(); if (n) S.setHousehold({ me: Object.assign({ id: S.uid() + S.uid() }, h.me || {}, { name: n }) }); };
    const nameIn = document.getElementById('hh-name');
    if (nameIn) nameIn.onchange = function () { S.setHousehold({ name: nameIn.value.trim() }); };
    const codeIn = document.getElementById('hh-code');
    if (codeIn) codeIn.oninput = function () { ui.joinCode = codeIn.value.toUpperCase().replace(/[^A-Z0-9]/g, ''); };
    function needName() {
      const n = (document.getElementById('hh-me') || {}).value || '';
      if (!n.trim()) { toast('Előbb írd be a neved'); document.getElementById('hh-me').focus(); return null; }
      return n.trim();
    }
    const cr = document.getElementById('hh-create');
    if (cr) cr.onclick = function () {
      const n = needName(); if (!n) return;
      busy(cr, true);
      App.sync.create(n, nameIn.value.trim(), S.get().household.size || 2).then(function () {
        toast('Kész a háztartás. Küldd el a meghívót a többieknek.'); render();
      }, function (e) { busy(cr, false); toast(App.sync.errText(e)); });
    };
    const jn = document.getElementById('hh-join');
    if (jn) jn.onclick = function () {
      const n = needName(); if (!n) return;
      const code = (codeIn.value || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
      if (code.length < 6) { toast('Írd be a 8 jegyű meghívókódot'); codeIn.focus(); return; }
      busy(jn, true);
      App.sync.join(code, n, document.getElementById('hh-bring').checked).then(function (r) {
        ui.joinCode = '';
        toast('Csatlakoztál: ' + r.name); render();
      }, function (e) { busy(jn, false); toast(App.sync.errText(e)); });
    };
    const inv = document.getElementById('hh-invite');
    if (inv) inv.onclick = function () {
      const link = App.sync.inviteLink();
      const text = 'Csatlakozz a háztartásomhoz a Hűtő appban (' + (h.name || 'Háztartás') + '). Kód: ' + h.code + '\n' + link;
      const copy = function () {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { toast('Meghívó a vágólapon'); }, function () { prompt('Másold ki:', text); });
        else prompt('Másold ki:', text);
      };
      if (navigator.share) navigator.share({ title: 'Hűtő app meghívó', text: text }).catch(function (e) { if (!e || e.name !== 'AbortError') copy(); });
      else copy();
    };
    const me2 = document.getElementById('hh-me2');
    if (me2) me2.onchange = function () { App.sync.rename(me2.value).then(function () { toast('Név mentve'); render(); }, function (e) { toast(App.sync.errText(e)); }); };
    const rf = document.getElementById('hh-refresh');
    if (rf) rf.onclick = function () { busy(rf, true); App.sync.now().then(function () { busy(rf, false); render(); }); };
    const lv = document.getElementById('hh-leave');
    if (lv) lv.onclick = function () {
      if (!confirm('Biztosan kilépsz? A közös hűtő és lista a többieknél megmarad.')) return;
      App.sync.leave().then(function () { toast('Kiléptél a háztartásból'); render(); });
    };
  }
  // a többiek változásai: újrarajzolás, ha épp nem gépelsz és nincs nyitva ablak
  let remotePending = false;
  function remoteRefresh() {
    const a = document.activeElement;
    const typing = a && (a.tagName === 'INPUT' && !/checkbox|radio|button|submit|file/.test(a.type) || a.tagName === 'TEXTAREA' || a.tagName === 'SELECT');
    if (modal.open || typing || ui.tab === 'chat' || ui.tab === 'receptek') { remotePending = true; return; } // a receptlistát nem dobjuk vissza a tetejére
    remotePending = false;
    const y = window.scrollY; render(); window.scrollTo(0, y);
  }
  App.sync.onRemote(remoteRefresh);
  App.sync.setToast(function (m) { toast(m); });
  App.sync.onStatus(function () { const el = document.getElementById('hh-sync'); if (el) el.innerHTML = syncLine(); });
  document.addEventListener('focusout', function () { setTimeout(function () { if (remotePending) remoteRefresh(); }, 300); });
  modal.addEventListener('close', function () { setTimeout(function () { if (remotePending) remoteRefresh(); }, 50); });

  // ---------- Beállítások ----------
  // V5.7: Teszteléshez – az onboarding és a bemutató újrapróbálása
  function testCardHtml() {
    const p = S.get().profile, t = p.taste || {};
    return '<div class="card stack test-card"><h2>' + App.ico('gear', 18) + ' Teszteléshez</h2>' +
      '<label class="check"><input type="checkbox" id="ts-onb"' + (p.onboarded ? '' : ' checked') + '>Új fiókként induljon <span class="small muted">(a következő megnyitáskor jön a bemutatkozás)</span></label>' +
      '<div class="small muted">Ízlésprofil: ' + ((t.likes || []).length) + ' kedvelt, ' + ((t.dislikes || []).length) + ' nem kedvelt étel' + (p.name ? ' · név: ' + esc(p.name) : '') + '</div>' +
      '<div class="row wrap"><button class="btn primary" id="ts-run">Bemutatkozás indítása most</button><button class="btn" id="ts-tour">App-bemutató</button>' +
      '<button class="btn" id="ts-taste">Ízlésprofil törlése</button></div></div>';
  }
  function bindTestCard() {
    const cb = document.getElementById('ts-onb'); if (!cb) return;
    cb.onchange = function () { S.setProfile({ onboarded: !cb.checked, toured: !cb.checked }); toast(cb.checked ? 'A következő megnyitáskor új fiókként indul' : 'Kikapcsolva'); };
    document.getElementById('ts-run').onclick = function () { startOnboarding(); };
    document.getElementById('ts-tour').onclick = function () { if (App.runTour) App.runTour(onbCtx()); };
    document.getElementById('ts-taste').onclick = function () { S.setProfile({ taste: { likes: [], dislikes: [], dish: {}, ctry: {} } }); toast('Ízlésprofil törölve'); render(); };
  }
  function renderSettings() {
    const st = S.get();
    const p = st.profile;
    const staples = App.INGREDIENTS.filter(function (i) { return i.cat === 'fuszer'; });
    const allergyNames = p.allergies.map(function (id) { const a = App.ALLERGENS.find(function (x) { return x.id === id; }); return a ? a.name : id; });
    const waste = S.wasteThisMonth();
    view.innerHTML = householdCardHtml() + '<div class="card stack"><h2>Ízlésprofil</h2>' +
      '<div class="small"><b>Nem szeretem:</b> ' + (p.dislikes.length ? esc(p.dislikes.map(ingName).join(', ')) : '<span class="muted">semmi</span>') + '</div>' +
      '<div class="small"><b>Allergia, étrend:</b> ' + (allergyNames.length ? esc(allergyNames.join(', ')) : '<span class="muted">nincs</span>') + '</div>' +
      '<div class="small"><b>Tudásszint:</b> ' + (p.skill === 'halado' ? 'haladó' : 'kezdő (magyarázatokkal)') + '</div>' +
      '<button class="btn" id="st-profile">Módosítás</button></div>' +
      '<div class="card"><h2>Mindig van otthon</h2><p class="small muted" style="margin-top:0">Ezeket nem kell a hűtőbe felvenni, a receptajánló meglévőnek veszi őket.</p>' +
      staples.map(function (i) {
        return '<label class="check"><input type="checkbox" data-staple="' + i.key + '"' + (st.staples[i.key] ? ' checked' : '') + '>' + esc(i.name) + '</label>';
      }).join('') + '</div>' +
      '<button class="card stat-teaser" data-goto="stat"><span class="st-ico">' + App.ico('chart', 22) + '</span><span class="grow"><b>Statisztika</b><span class="small muted">költés, pazarlás, kedvencek, éves összefoglaló</span></span><span aria-hidden="true">›</span></button>' +
      '<div class="card stack"><h2>Adatok</h2>' +
      '<p class="small muted" style="margin:0">' + (hhOn() ? 'A hűtő, a lista és a blokkok a háztartással közösek, a többi csak ezen az eszközön van. ' : 'Minden adat most ezen az eszközön, a böngészőben van. ') + 'Beolvasott blokkok: ' + st.receipts.length +
      ', megtanult blokksorok: ' + Object.keys(st.aliases).length + ', főzések: ' + st.history.length +
      ', ebben a hónapban kidobva: ' + waste.length + '.</p>' +
      '<div class="row wrap"><button class="btn" id="st-export">Mentés fájlba</button>' +
      '<label class="btn">Visszatöltés fájlból<input type="file" id="st-import" accept="application/json" hidden></label>' +
      '<button class="btn danger" id="st-reset">Minden törlése</button></div></div>' +
      testCardHtml() +
      '<p class="small muted" style="text-align:center">Hűtő app · V6.2 · ' + App.RECIPES.length + ' recept, ' + App.INGREDIENTS.length + ' alapanyag</p>';

    bindHousehold();
    document.getElementById('st-profile').onclick = function () { onboarding(0); };
    bindTestCard();
    view.querySelectorAll('[data-staple]').forEach(function (cb) {
      cb.onchange = function () { S.setStaple(cb.getAttribute('data-staple'), cb.checked); };
    });
    document.getElementById('st-export').onclick = function () {
      const blob = new Blob([S.exportJson()], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'huto-app-mentes-' + S.isoDate(new Date()) + '.json';
      a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    };
    document.getElementById('st-import').onchange = function (e) {
      const f = e.target.files[0]; if (!f) return;
      e.target.value = '';
      f.text().then(function (t) { S.importJson(t); toast('Visszatöltve'); render(); })
        .catch(function (err) { toast('Hiba: ' + (err instanceof SyntaxError ? 'ez nem Hűtő app mentésfájl' : err.message)); });
    };
    document.getElementById('st-reset').onclick = function () {
      if (confirm(hhOn() ? 'Biztosan törlöd? Ezzel ki is lépsz a háztartásból (a közös adat a többieknél megmarad). Ez nem vonható vissza.' : 'Biztosan törlöd a hűtő tartalmát és minden beállítást? Ez nem vonható vissza.')) {
        if (hhOn()) App.sync.leave();
        S.reset();
        Object.assign(ui, { receipt: null, chatRecipe: null, forOthers: false, todayQuick: false, urgentFirst: false, recipeView: 'osszes', recipeCuisine: 'mind', recipeSearch: '', rCont: null, rCtry: null });
        toast('Törölve');
        go('ma');
        startOnboarding();
      }
    };
  }

  // ---------- Navigáció ----------
  const TITLES = { ma: 'Mit egyek ma?', huto: 'Hűtő', blokk: 'Blokk beolvasása', fuszer: 'Fűszereim', termek: 'Mi van itthon?', stat: 'Statisztika', lista: 'Terv és lista', receptek: 'Receptek', chat: 'Kérdezz', beallitasok: 'Profil és beállítások' };
  // a Blokk a Hűtő, a Beállítások a fejléc fogaskereke alól nyílik – a fülsávon a szülő fül világít
  const TAB_PARENT = { blokk: 'huto', fuszer: 'huto', termek: 'huto', stat: 'ma', beallitasok: null };
  function render() {
    if (!TITLES[ui.tab]) ui.tab = 'ma';
    titleEl.textContent = TITLES[ui.tab];
    // V7.2: aloldalakon (Mi van itthon?, Blokk, Fűszereim, Statisztika, Profil) vissza gomb a fejlécben
    document.getElementById('go-back').hidden = !(ui.tab in TAB_PARENT || ui.tab === 'chat' && (ui.rchat || S.get().chat.length));
    const active = ui.tab in TAB_PARENT ? TAB_PARENT[ui.tab] : ui.tab;
    document.querySelectorAll('.tabbar button').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-tab') === active); });
    document.body.classList.toggle('chat-mode', ui.tab === 'chat');
    if (ui.tab === 'ma') renderToday();
    else if (ui.tab === 'huto') renderFridge();
    else if (ui.tab === 'blokk') renderReceipt();
    else if (ui.tab === 'fuszer') renderSpices();
    else if (ui.tab === 'termek') renderProducts();
    else if (ui.tab === 'stat') renderStats();
    else if (ui.tab === 'lista') renderList();
    else if (ui.tab === 'receptek') renderRecipes();
    else if (ui.tab === 'chat') renderChat();
    else renderSettings();
    view.querySelectorAll('[data-goto]').forEach(function (b) { b.onclick = function () { go(b.getAttribute('data-goto')); }; });
    // vízszintesen görgethető chip-sorban a kiválasztott látszódjon
    view.querySelectorAll('.chips.scroll').forEach(function (row) {
      const on = row.querySelector('.chip.on');
      if (on) row.scrollLeft = on.offsetLeft - row.offsetLeft - (row.clientWidth - on.offsetWidth) / 2;
    });
  }
  function go(tab, fromHistory) {
    if (!fromHistory && tab !== ui.tab) {
      if (skipPop) pendingPush = tab; // még fut az ablak „vissza” lépése
      else { try { history.pushState({ tab: tab }, ''); } catch (e) {} }
    }
    const changed = tab !== ui.tab;
    if (changed && !(ui.tab in TAB_PARENT)) ui.prevTab = ui.tab;
    if (changed && ui.tab === 'chat' && ui.rchat) { ui.rchat = null; ui.chatRecipe = null; } // a recept chat kilépéskor eltűnik
    ui.tab = tab;
    try { localStorage.setItem('hutoapp.tab', tab); } catch (e) {}
    render();
    // V7.12: a chat mindig az utolsó üzenetnél nyílik (eddig a render utáni tetejére görgetés felülírta)
    if (tab === 'chat') chatToBottom(); else window.scrollTo(0, 0);
    if (changed) { view.classList.remove('enter'); void view.offsetWidth; view.classList.add('enter'); }
  }
  // Telefon „vissza” gombja: előbb a nyitott ablakot zárja, aztán az előző fülre lép (nem lép ki az appból)
  window.addEventListener('popstate', function (e) {
    if (skipPop) {
      skipPop = false;
      // ablak bezárása után azonnal fülváltás történt: a bejegyzést most tesszük fel
      if (pendingPush) { try { history.pushState({ tab: pendingPush }, ''); } catch (err) {} pendingPush = null; }
      return;
    }
    if (modal.open) { closeModal(); return; }
    const t = (e.state && e.state.tab) || 'ma';
    if (t !== ui.tab) go(t, true);
  });
  document.querySelectorAll('.tabbar button').forEach(function (b) { b.onclick = function () { go(b.getAttribute('data-tab')); }; });
  document.getElementById('go-settings').onclick = function () { go('beallitasok'); };

  document.getElementById('go-back').onclick = function () {
    if (ui.tab === 'chat' && ui.rchat) { exitRecipeChat(true); return; } // a recept chatből vissza a recepthez
    go(TAB_PARENT[ui.tab] || (ui.prevTab !== ui.tab && ui.prevTab) || 'ma');
  };

  // V6: meghívó link (…/?join=KÓD) → Fiók oldal, kitöltött kóddal
  (function handleJoin() {
    const q = new URLSearchParams(location.search);
    const code = (q.get('join') || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!code) return;
    history.replaceState(null, '', location.pathname);
    const h = S.get().household;
    if (h.code === code) return;
    if (h.code) { setTimeout(function () { toast('Már egy másik háztartásban vagy. Előbb lépj ki belőle.'); }, 300); ui.tab = 'beallitasok'; return; }
    ui.joinCode = code;
    S.setHousehold({ mode: 'haztartas' });
    ui.tab = 'beallitasok';
  })();

  // Megosztás más appból (Android: TikTok / Insta / YouTube → Megosztás → Hűtő app)
  (function handleShare() {
    const q = new URLSearchParams(location.search);
    const shared = [q.get('title'), q.get('text'), q.get('url')].filter(Boolean).join(' ').trim();
    if (!shared) return;
    history.replaceState(null, '', location.pathname);
    ui.tab = 'chat';
    setTimeout(function () { sendChat(shared); }, 0);
  })();

  // görgetéskor a fejléc összehúzódik és üveges, elmosott hátteret kap
  (function headerOnScroll() {
    let ticking = false;
    // hiszterézis: ne villogjon a határon (ez okozta az ugrálást)
    function upd() { const y = window.scrollY, on = document.body.classList.contains('scrolled'); if (!on && y > 24) document.body.classList.add('scrolled'); else if (on && y < 6) document.body.classList.remove('scrolled'); ticking = false; }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
    upd();
  })();
  // receptkártya érintésekor a fotó már töltődik, mire az ablak kinyílik
  document.addEventListener('pointerdown', function (e) {
    const c = e.target.closest && e.target.closest('[data-id]');
    const r = c && App.RECIPES.find(function (x) { return x.id === c.getAttribute('data-id'); });
    if (r && r.photo && !preloaded[r.id]) { preloaded[r.id] = new Image(); preloaded[r.id].src = r.photo; }
  }, { passive: true });
  const preloaded = {};
  // nyitott billentyűzetnél az alsó menü elbújik (különben a billentyűzet fölé ugrik)
  (function hideTabbarOnKeyboard() {
    function isField(el) { return el && (el.tagName === 'INPUT' && !/checkbox|radio|range|button|submit|file/.test(el.type) || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT'); }
    document.addEventListener('focusin', function (e) { if (isField(e.target)) document.body.classList.add('kb'); });
    document.addEventListener('focusout', function () { setTimeout(function () { if (!isField(document.activeElement)) document.body.classList.remove('kb'); }, 60); });
    // V7.5: iPhone-on küldés után a billentyűzet bezárul, de a fókusz-esemény elmaradhat: a látható magasságból döntjük el
    function sync() {
      const vv = window.visualViewport, open = isField(document.activeElement) && (!vv || window.innerHeight - vv.height > 120 || !('ontouchstart' in window));
      document.body.classList.toggle('kb', !!open);
    }
    if (window.visualViewport) visualViewport.addEventListener('resize', function () { setTimeout(sync, 50); });
    document.addEventListener('touchstart', function (e) { if (!isField(e.target)) setTimeout(sync, 300); }, { passive: true });
    App.kbSync = sync;
  })();

  // V7.12: iPhone-on a két ujjas nagyítás ne nagyítsa el az appot (a dupla koppintást a CSS touch-action tiltja)
  ['gesturestart', 'gesturechange'].forEach(function (ev) { document.addEventListener(ev, function (e) { e.preventDefault(); }, { passive: false }); });

  try { history.replaceState({ tab: ui.tab }, ''); } catch (e) {}
  render();
  // V5.7: első indításkor chates bemutatkozás + ízlés-húzogatás + átugorható app-bemutató
  function onbCtx() { return { S: S, plate: plate, esc: esc, go: go, render: render, toast: toast, onDone: function () { render(); } }; }
  function startOnboarding() { if (App.runOnboarding) App.runOnboarding(onbCtx()); else onboarding(0); }
  if (!S.get().profile.onboarded) startOnboarding();
})();
