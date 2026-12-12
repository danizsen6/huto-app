// V6: Háztartás – közös hűtő, bevásárlólista, blokkok több telefon között.
// Szerver: Supabase (ingyenes csomag), csak a supabase/schema.sql függvényein át, a háztartás kódjával.
// Fiók és bejelentkezés nincs: a háztartás 8 jegyű kódja a kulcs. Egyedül módban semmi nem megy ki.
// Ütközéskezelés: háromutas összefésülés tételenként (közös ős = amit utoljára a szerverrel egyeztettünk),
// így ha ketten egyszerre írnak a listára, mindkettő megmarad; törlés is átmegy.
window.App = window.App || {};

(function () {
  const S = App.store;
  const META_KEY = 'hutoapp.sync';
  const SOLO_KEY = 'hutoapp.solo'; // a saját adat másolata, ha csatlakozáskor a közös váltotta
  const POLL_MS = 12000;

  function cfg() { return App.SYNC_CONFIG || {}; }
  function configured() { const c = cfg(); return !!(c.url && c.key); }
  function hh() { return S.get().household; }
  function active() { const h = hh(); return configured() && h.mode === 'haztartas' && !!h.code && !!h.me; }

  // ---- összehasonlítás kulcssorrendtől függetlenül (a szerver átrendezi a kulcsokat) ----
  function canon(v) {
    if (v === null || typeof v !== 'object') return JSON.stringify(v === undefined ? null : v);
    if (Array.isArray(v)) return '[' + v.map(canon).join(',') + ']';
    return '{' + Object.keys(v).filter(function (k) { return v[k] !== undefined; }).sort().map(function (k) { return JSON.stringify(k) + ':' + canon(v[k]); }).join(',') + '}';
  }
  function same(a, b) { return canon(a) === canon(b); }

  // ---- háromutas összefésülés ----
  function idOf(x) { return x && x.id ? 'i:' + x.id : 'j:' + canon(x); }
  function index(arr) { const m = {}; (arr || []).forEach(function (x) { m[idOf(x)] = x; }); return m; }
  function mergeList(base, local, remote) {
    const b = index(base), l = index(local), r = index(remote);
    const out = [];
    (remote || []).forEach(function (x) {
      const id = idOf(x), lx = l[id], bx = b[id];
      if (lx === undefined) { if (bx === undefined) out.push(x); return; } // nálam törölve → marad törölve
      if (bx !== undefined && same(lx, bx)) out.push(x);       // nálam nem változott → a közös
      else out.push(lx);                                       // nálam változott → az enyém
    });
    (local || []).forEach(function (x) { const id = idOf(x); if (!r[id] && !b[id]) out.push(x); }); // új nálam
    return out;
  }
  function mergeMap(base, local, remote) {
    base = base || {}; local = local || {}; remote = remote || {};
    const out = {};
    const keys = {};
    [base, local, remote].forEach(function (o) { Object.keys(o).forEach(function (k) { keys[k] = true; }); });
    Object.keys(keys).forEach(function (k) {
      const v = mergeValue(base[k], local[k], remote[k]);
      if (v !== undefined) out[k] = v;
    });
    return out;
  }
  function mergeValue(base, local, remote) { return same(local, base) ? remote : local; }
  function merge3(base, local, remote) {
    base = base || {}; remote = remote || {};
    const out = {};
    S.SHARED_KEYS.forEach(function (k) {
      if (k === 'plan' || k === 'planNext') out[k] = mergeValue(base[k], local[k], remote[k]) || null;
      else if (Array.isArray(local[k]) || Array.isArray(remote[k])) out[k] = mergeList(base[k], local[k], remote[k]);
      else out[k] = mergeMap(base[k], local[k], remote[k]);
    });
    return out;
  }

  // ---- szerverhívás ----
  function rpc(fn, args) {
    const c = cfg();
    const headers = { 'Content-Type': 'application/json', apikey: c.key };
    if (c.key.indexOf('sb_') !== 0) headers.Authorization = 'Bearer ' + c.key; // régi „anon” JWT kulcs
    return fetch(c.url.replace(/\/+$/, '') + '/rest/v1/rpc/' + fn, { method: 'POST', headers: headers, body: JSON.stringify(args) })
      .then(function (res) {
        return res.text().then(function (t) {
          let body = null; try { body = t ? JSON.parse(t) : null; } catch (e) { body = t; }
          if (!res.ok) { const err = new Error((body && body.message) || ('HTTP ' + res.status)); err.code = (body && body.message) || res.status; throw err; }
          return body;
        });
      });
  }

  // ---- állapot ----
  function readMeta() { try { return JSON.parse(localStorage.getItem(META_KEY) || 'null'); } catch (e) { return null; } }
  function writeMeta(m) { try { if (m) localStorage.setItem(META_KEY, JSON.stringify(m)); else localStorage.removeItem(META_KEY); } catch (e) {} }
  let meta = readMeta();
  const status = { state: 'off', lastOk: null, error: null };
  const statusFns = [], remoteFns = [];
  function setStatus(s, err) {
    status.state = s; status.error = err || null;
    if (s === 'ok') status.lastOk = Date.now();
    statusFns.forEach(function (fn) { try { fn(status); } catch (e) {} });
  }

  function applyInfo(r) {
    const h = hh();
    const patch = {};
    if (!same(h.members, r.members)) patch.members = r.members;
    if (h.size !== r.size) patch.size = r.size;
    if (h.name !== r.name) patch.name = r.name;
    if (Object.keys(patch).length) { S.setHousehold(patch); remoteFns.forEach(function (fn) { fn('members'); }); }
  }

  let busy = false, again = false, timer = null, poll = null;
  function syncNow() {
    if (!active()) { setStatus('off'); return Promise.resolve(); }
    if (busy) { again = true; return Promise.resolve(); }
    busy = true;
    if (status.state !== 'ok') setStatus('syncing');
    const h = hh();
    const code = h.code, me = h.me;
    let tries = 0;
    function round() {
      tries++;
      return rpc('hh_get', { p_code: code }).then(function (r) {
        if (hh().code !== code) return; // közben kilépett
        applyInfo(r);
        if (!r.members.some(function (m) { return m.id === me.id; })) { dropLocal(); toastFns('Kikerültél a háztartásból'); return; }
        const local = S.sharedDoc();
        const base = meta && meta.code === code ? meta.base : null;
        const merged = meta && meta.code === code && meta.version === r.version ? local : merge3(base || r.doc, local, r.doc);
        if (!same(merged, local)) { S.applyShared(merged); remoteFns.forEach(function (fn) { fn('data'); }); }
        // a közös ős most már a szerver állapota
        meta = { code: code, version: r.version, base: r.doc }; writeMeta(meta);
        if (same(merged, r.doc)) return;
        return rpc('hh_put', { p_code: code, p_member_id: me.id, p_doc: merged, p_version: r.version }).then(function (v) {
          if (v !== null && v !== undefined) { meta = { code: code, version: v, base: merged }; writeMeta(meta); return; }
          if (tries < 4) return round(); // közben más is mentett: újra összefésüljük
        });
      });
    }
    return round().then(function () { setStatus('ok'); }, function (e) {
      if (e && e.code === 'not_found') { dropLocal(); toastFns('A háztartás megszűnt'); setStatus('off'); return; }
      setStatus(navigator.onLine === false || e instanceof TypeError ? 'offline' : 'error', e && e.message);
    }).then(function () {
      busy = false;
      if (again) { again = false; schedule(300); }
    });
  }
  function schedule(ms) { clearTimeout(timer); timer = setTimeout(syncNow, ms); }
  function startPolling() {
    clearInterval(poll);
    if (!active()) { setStatus('off'); return; }
    poll = setInterval(function () { if (document.visibilityState === 'visible') syncNow(); }, POLL_MS);
    schedule(200);
  }

  let toastFn = null;
  function toastFns(msg) { if (toastFn) toastFn(msg); }

  // helyi változás → rövid várakozás után feltöltés
  S.onChange(function (st, source) { if (source === 'local' && active()) schedule(800); });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible' && active()) schedule(100); });
  window.addEventListener('online', function () { if (active()) schedule(100); });

  function member(name) {
    const h = hh();
    const me = h.me && h.me.id ? { id: h.me.id, name: name } : { id: S.uid() + S.uid(), name: name };
    return me;
  }
  function cleanName(n) { return String(n || '').trim().slice(0, 24); }
  function errText(e) {
    const c = e && e.code;
    if (c === 'not_found') return 'Nincs ilyen kódú háztartás. Nézd meg, jól írtad-e.';
    if (c === 'full') return 'Ez a háztartás már tele van.';
    if (c === 'too_small') return 'Ennyi fő már most is benne van, ennél kevesebb nem lehet.';
    if (c === 'too_big') return 'Túl sok adat a közös részhez.';
    if (e instanceof TypeError) return 'Nincs internet, vagy nem érem el a szervert.';
    return 'Nem sikerült: ' + ((e && e.message) || 'ismeretlen hiba');
  }
  function dropLocal() {
    clearInterval(poll);
    meta = null; writeMeta(null);
    S.setHousehold({ code: null, members: [], name: '' });
    // ha csatlakozáskor félretettük a saját adatot, visszakapja
    let solo = null; try { solo = JSON.parse(localStorage.getItem(SOLO_KEY) || 'null'); } catch (e) {}
    if (solo) { S.applyShared(solo); try { localStorage.removeItem(SOLO_KEY); } catch (e) {} }
  }

  App.sync = {
    configured: configured,
    active: active,
    status: function () { return status; },
    onStatus: function (fn) { statusFns.push(fn); },
    onRemote: function (fn) { remoteFns.push(fn); },
    setToast: function (fn) { toastFn = fn; },
    now: function () { return syncNow(); },
    errText: errText,
    // Új háztartás: az eddigi hűtőd, listád és blokkjaid lesznek a közös kiindulás
    create: function (myName, name, size) {
      const me = member(cleanName(myName));
      return rpc('hh_create', { p_name: name || '', p_size: size, p_member: me, p_doc: S.sharedDoc() }).then(function (r) {
        S.setHousehold({ mode: 'haztartas', me: me, code: r.code, members: r.members, size: r.size, name: r.name });
        meta = { code: r.code, version: r.version, base: r.doc }; writeMeta(meta);
        startPolling();
        return r;
      });
    },
    // Csatlakozás kóddal. bring = az eddigi saját hűtő/lista is menjen a közösbe; különben félretesszük.
    join: function (code, myName, bring) {
      const me = member(cleanName(myName));
      code = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
      return rpc('hh_join', { p_code: code, p_member: me }).then(function (r) {
        const local = S.sharedDoc();
        if (!bring) { try { localStorage.setItem(SOLO_KEY, JSON.stringify(local)); } catch (e) {} }
        S.setHousehold({ mode: 'haztartas', me: me, code: r.code, members: r.members, size: r.size, name: r.name });
        // bring: üres ősből fésülünk (mindkettő megmarad); különben a közös felülírja a helyit
        meta = { code: r.code, version: -1, base: bring ? { items: [], shopping: [], receipts: [], staples: {}, prices: {}, plan: null, planNext: null } : local };
        writeMeta(meta);
        startPolling();
        return syncNow().then(function () { return r; });
      });
    },
    leave: function () {
      // előbb helyben lépünk ki (hogy egy közben induló szinkron már ne küldjön fel semmit)
      const h = hh();
      const code = h.code, me = h.me;
      clearTimeout(timer);
      dropLocal(); setStatus('off');
      return code && me && configured() ? rpc('hh_leave', { p_code: code, p_member_id: me.id }).catch(function () {}) : Promise.resolve();
    },
    settings: function (name, size) {
      const h = hh();
      if (!active()) { S.setHousehold({ size: size || h.size, name: name === undefined ? h.name : name }); return Promise.resolve(); }
      return rpc('hh_settings', { p_code: h.code, p_member_id: h.me.id, p_name: name === undefined ? h.name : name, p_size: size || h.size }).then(applyInfo);
    },
    rename: function (myName) {
      const h = hh();
      const n = cleanName(myName);
      if (!n) return Promise.resolve();
      const me = Object.assign({}, h.me || member(n), { name: n });
      S.setHousehold({ me: me });
      if (!active()) return Promise.resolve();
      return rpc('hh_join', { p_code: h.code, p_member: me }).then(applyInfo);
    },
    inviteLink: function () {
      const h = hh();
      return location.origin + location.pathname.replace(/index\.html$/, '') + '?join=' + h.code;
    },
    // tesztekhez
    _merge3: merge3,
    _same: same
  };

  if (active()) startPolling();
})();
