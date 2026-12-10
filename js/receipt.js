// Blokk-feldolgozás AI nélkül: szöveg → sorok → szótár alapú egyeztetés.
// A fotóból a szöveget Tesseract.js (klasszikus OCR, nem nyelvi modell) olvassa ki, a böngészőben.
window.App = window.App || {};

(function () {
  function normalize(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[őű]/g, function (c) { return c === 'ő' ? 'o' : 'u'; })
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }
  // Csak a betűs szavak: ez a sor "ujjlenyomata" (árak, kódok nélkül), ezt tanuljuk meg
  function letterKey(s) {
    return normalize(s).split(' ').filter(function (w) { return /^[a-z]{2,}$/.test(w); }).join(' ');
  }
  App.normalize = normalize;
  App.letterKey = letterKey;

  function compile(list, kind, key) {
    return list.map(function (a) {
      const any = a.charAt(0) === '*';
      const text = normalize(any ? a.slice(1) : a);
      return { text: text, any: any, kind: kind, key: key || null };
    }).filter(function (x) { return x.text.length > 0; });
  }

  const SNACK = compile(App.SNACK_ALIASES, 'snack');
  const NONFOOD = compile(App.NONFOOD_ALIASES, 'nonfood');
  let ING = [];
  App.INGREDIENTS.forEach(function (i) { ING = ING.concat(compile(i.aliases.concat([i.name]), 'item', i.key)); });
  ING.sort(function (a, b) { return b.text.length - a.text.length; }); // hosszabb egyezés nyer

  function hit(padded, al) {
    if (al.any) return padded.indexOf(al.text) !== -1;
    let from = 0;
    while (true) {
      const i = padded.indexOf(al.text, from);
      if (i === -1) return false;
      const before = padded.charAt(i - 1);
      const after = padded.charAt(i + al.text.length);
      const startOk = before === ' ';
      const endOk = al.text.length >= 5 || after === ' ';
      if (startOk && endOk) return true;
      from = i + 1;
    }
  }

  function firstHit(padded, list) {
    for (let i = 0; i < list.length; i++) if (hit(padded, list[i])) return list[i];
    return null;
  }

  // Egy sor besorolása: tanult → nasi → nem-élelmiszer → alapanyag → ismeretlen
  function classify(text, learned) {
    const lk = letterKey(text);
    const padded = ' ' + normalize(text).replace(/[0-9]+/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
    if (learned && lk && learned[lk]) {
      const k = learned[lk];
      if (k === 'skip') return { kind: 'skip', key: null, learned: true };
      return { kind: 'item', key: k, learned: true };
    }
    if (firstHit(padded, SNACK)) return { kind: 'snack', key: null };
    if (firstHit(padded, NONFOOD)) return { kind: 'nonfood', key: null };
    const ing = firstHit(padded, ING);
    if (ing) return { kind: 'item', key: ing.key };
    return { kind: 'unknown', key: null };
  }
  App.classifyLine = classify;

  const QTY_ONLY = /^\s*(\d{1,2})\s*(?:db\s*)?[x×*]\s*[\d\s.,]+(?:ft)?\s*$/i;      // "2 x 299" / "2 db x 1,29"
  const QTY_PREFIX = /^\s*(\d{1,2})\s*(?:db\s*)?[x×*]\s+(?=[a-záéíóöőúüű])/i;      // "2 x TEJ ..."
  const WEIGHT_ONLY = /^\s*[\d.,]+\s*kg\s*[x×*]/i;                                    // "0,512 kg x 1299 Ft/kg"
  const HAS_PRICE = /\d[\d\s]*([.,]\d{2})?\s*(ft|huf)?\s*[a-e]?\s*$/i;

  // text: OCR vagy beillesztett szöveg. Visszaad: [{raw, kind, key, qty, lk, hasPrice}]
  App.parseReceipt = function (text, learned) {
    const out = [];
    let pendingQty = null;
    String(text || '').split(/\r?\n/).forEach(function (raw) {
      const line = raw.trim();
      if (!line) return;
      const qm = line.match(QTY_ONLY);
      if (qm) {
        const q = parseInt(qm[1], 10);
        const prev = out[out.length - 1];
        // a mennyiségsor jellemzően a tétel alatt van; ha előtte nincs tétel, a következőre vonatkozik
        if (prev && prev.kind !== 'nonfood' && !prev.qtySet) { prev.qty = q; prev.qtySet = true; } else pendingQty = q;
        return;
      }
      if (WEIGHT_ONLY.test(line)) {
        // "0,512 kg x 1299 Ft/kg" – a kilós ár az előző (mért) tételhez tartozik (V4: árak)
        const wk = line.match(/[x×*]\s*([\d\s.,]+?)\s*(?:ft)?\s*\/\s*kg/i);
        const prevW = out[out.length - 1];
        if (wk && prevW) prevW.perKg = parseFloat(wk[1].replace(/\s/g, '').replace(',', '.')) || null;
        return;
      }
      const letters = (line.match(/[a-záéíóöőúüű]/gi) || []).length;
      if (letters < 3) return; // csak szám/kód

      let qty = 1, qtySet = false, body = line;
      const pm = line.match(QTY_PREFIX);
      if (pm) { qty = parseInt(pm[1], 10); qtySet = true; body = line.slice(pm[0].length); }
      if (pendingQty) { qty = pendingQty; qtySet = true; pendingQty = null; }

      const c = classify(body, learned);
      out.push({
        raw: line, kind: c.kind, key: c.key, learned: !!c.learned,
        qty: qty, qtySet: qtySet, lk: letterKey(body), hasPrice: HAS_PRICE.test(line)
      });
    });
    // Ismeretlen sor ár nélkül (fejléc, cím) → zaj
    out.forEach(function (r) { if (r.kind === 'unknown' && !r.hasPrice) r.kind = 'noise'; });
    return out;
  };

  // --- OCR (Tesseract.js, lusta betöltés CDN-ről) ---
  const TESS_URL = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';
  function loadTesseract() {
    if (window.Tesseract) return Promise.resolve(window.Tesseract);
    return new Promise(function (resolve, reject) {
      const s = document.createElement('script');
      s.src = TESS_URL;
      s.onload = function () { resolve(window.Tesseract); };
      s.onerror = function () { reject(new Error('Az OCR modul nem töltődött be (kell hozzá internet).')); };
      document.head.appendChild(s);
    });
  }

  // Kép előkészítése: szürkeárnyalat + kontraszt, max 2000px széles
  function preprocess(file) {
    return new Promise(function (resolve) {
      const img = new Image();
      img.onload = function () {
        const scale = Math.min(1, 2000 / img.width);
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
        const ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0, c.width, c.height);
        const d = ctx.getImageData(0, 0, c.width, c.height);
        for (let i = 0; i < d.data.length; i += 4) {
          const g = 0.299 * d.data[i] + 0.587 * d.data[i + 1] + 0.114 * d.data[i + 2];
          const v = g > 150 ? 255 : (g < 90 ? 0 : (g - 90) * 4.25);
          d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
        }
        ctx.putImageData(d, 0, 0);
        URL.revokeObjectURL(img.src);
        resolve(c);
      };
      img.onerror = function () { resolve(file); };
      img.src = URL.createObjectURL(file);
    });
  }

  App.ocrImage = function (file, onProgress) {
    return loadTesseract().then(function (T) {
      return preprocess(file).then(function (canvas) {
        return T.createWorker('hun', 1, {
          logger: function (m) { if (onProgress && m.status) onProgress(m.status, m.progress || 0); }
        }).then(function (worker) {
          return worker.recognize(canvas).then(function (res) {
            return worker.terminate().then(function () { return res.data.text; });
          });
        });
      });
    });
  };
})();
