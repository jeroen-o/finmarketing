/* Adviesrapport-vertaler – app-logica (alles lokaal in de browser) */
(function () {
  'use strict';
  const $ = s => document.querySelector(s);
  const { PDFDocument, StandardFonts, rgb, degrees, PDFName, PDFArray, PDFRef, PDFRawStream, decodePDFRawStream } = PDFLib;

  // pdf.js worker vanuit inline code (geen externe bestanden nodig)
  const workerSrc = document.getElementById('pdfjs-worker').textContent;
  pdfjsLib.GlobalWorkerOptions.workerSrc = URL.createObjectURL(new Blob([workerSrc], { type: 'text/javascript' }));

  const state = {
    file: null, bytes: null, pages: [], entities: [], tr: null, missing: new Map(),
    outBytes: null, srcDoc: null, outDoc: null, user: {}, userTM: {}, previewPage: 2, usesOpenSans: false, shrunk: []
  };
  if (location.hash === '#debug') window.__vstate = state;
  const fmt = n => n.toLocaleString('nl-NL');
  const nv = n => fmt(n) + (n === 1 ? ' vertaling' : ' vertalingen');

  function newTranslator() {
    const tr = new VCore.Translator(VERTAAL_TM, VERTAAL_RULES);
    tr.addKeep(VERTAAL_KEEP);
    tr.setEntities(state.entities, typeof VERTAAL_MERKEN !== 'undefined' ? VERTAAL_MERKEN : []);
    if (state.enVocab) { tr.enVocab = state.enVocab; tr.nlVocab = state.nlVocab; }
    for (const k in state.userTM) tr.tm[k] = state.userTM[k];
    for (const s in state.user) setUser(tr, s, state.user[s]);
    return tr;
  }
  function setUser(tr, s, en) {
    tr.user[s] = en;
    // ook als patroon opslaan, zodat dezelfde zin met andere bedragen/namen ook herkend wordt
    const t = toTemplate(tr, s, en);
    tr.tm[t.key] = t.tpl;
  }
  function toTemplate(tr, s, en) {
    const { key, vals } = tr.key(s);
    let tpl = en;
    vals.map((v, i) => [v, i]).sort((a, b) => b[0].length - a[0].length)
      .forEach(([v, i]) => { if (v && tpl.includes(v)) tpl = tpl.split(v).join('{' + i + '}'); });
    return { key, tpl };
  }

  // ---------- Woordenlijst (voorkeursvertalingen, toegepast op de Engelse tekst) ----------
  function parseGlossary() {
    return ($('#glossary').value || '').split('\n').map(l => l.split(/\s*(?:=>|=|→)\s*/)).filter(p => p.length === 2 && p[0].trim() && p[1].trim())
      .map(([a, b]) => [a.trim(), b.trim()]).sort((x, y) => y[0].length - x[0].length);
  }
  function applyGlossary(str, gl) {
    if (!str || !gl.length) return str;
    for (const [a, b] of gl) {
      const re = new RegExp('(^|[^\\w])(' + a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?![\\w])', 'gi');
      str = str.replace(re, (m, pre, hit) => pre + (hit === hit.toUpperCase() && hit !== hit.toLowerCase() ? b.toUpperCase()
        : hit[0] === hit[0].toUpperCase() && hit[0] !== hit[0].toLowerCase() ? b[0].toUpperCase() + b.slice(1) : b));
    }
    return str;
  }

  // ---------- UI helpers ----------
  function progress(p, msg) {
    $('#progress').hidden = false;
    $('#bar').style.width = Math.round(p * 100) + '%';
    $('#progressText').textContent = msg;
  }
  function show(id, on) { $(id).hidden = !on; }

  // ---------- Kleuren uit de gerenderde pagina ----------
  function sampleColors(ctx, vp, x0, y0, x1, y1) {
    const p0 = vp.convertToViewportPoint(x0, y1), p1 = vp.convertToViewportPoint(x1, y0);
    let cx = Math.max(0, Math.floor(Math.min(p0[0], p1[0]))), cy = Math.max(0, Math.floor(Math.min(p0[1], p1[1])));
    let cw = Math.max(1, Math.ceil(Math.abs(p1[0] - p0[0]))), ch = Math.max(1, Math.ceil(Math.abs(p1[1] - p0[1])));
    cw = Math.min(cw, ctx.canvas.width - cx); ch = Math.min(ch, ctx.canvas.height - cy);
    if (cw <= 0 || ch <= 0) return { bg: [255, 255, 255], fg: [60, 60, 70] };
    const d = ctx.getImageData(cx, cy, cw, ch).data;
    const hist = new Map();
    for (let i = 0; i < d.length; i += 4) {
      const k = ((d[i] >> 3) << 10) | ((d[i + 1] >> 3) << 5) | (d[i + 2] >> 3);
      const e = hist.get(k); if (e) { e.n++; e.r += d[i]; e.g += d[i + 1]; e.b += d[i + 2]; } else hist.set(k, { n: 1, r: d[i], g: d[i + 1], b: d[i + 2] });
    }
    const arr = [...hist.values()].sort((a, b) => b.n - a.n);
    const c = e => [e.r / e.n, e.g / e.n, e.b / e.n];
    const bg = c(arr[0]);
    const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
    // tekstkleur = gemiddelde van de 'kern'-pixels (verst van achtergrond), niet de anti-alias randen
    const ink = arr.map(e => ({ e, d: dist(c(e), bg) })).filter(o => o.d > 60).sort((a, b) => b.d - a.d);
    const tot = ink.reduce((t, o) => t + o.e.n, 0);
    let fg = null;
    if (tot > 0) {
      let take = Math.max(1, tot * 0.3), r = 0, g = 0, bl = 0, n = 0;
      for (const o of ink) { const k = Math.min(o.e.n, take - n); r += o.e.r / o.e.n * k; g += o.e.g / o.e.n * k; bl += o.e.b / o.e.n * k; n += k; if (n >= take) break; }
      fg = [r / n, g / n, bl / n];
    }
    return { bg, fg: fg || [60, 60, 70] };
  }

  // ---------- Stap 1: PDF analyseren ----------
  async function analyze(bytes) {
    const doc = await pdfjsLib.getDocument({ data: bytes.slice(0), isEvalSupported: false }).promise;
    state.srcDoc = doc;
    const pages = [];
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const t0 = performance.now();
    state.usesOpenSans = false;
    for (let p = 1; p <= doc.numPages; p++) {
      const el = (performance.now() - t0) / 1000, left = p > 3 ? Math.round(el / (p - 1) * (doc.numPages - p + 1) + 1) : null;
      progress((p - 1) / doc.numPages * 0.85, `Pagina ${p} van ${doc.numPages} analyseren…` + (left ? ` (nog ca. ${left} s)` : ''));
      const page = await doc.getPage(p);
      const vp = page.getViewport({ scale: 2 });
      canvas.width = Math.ceil(vp.width); canvas.height = Math.ceil(vp.height);
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({ canvasContext: ctx, viewport: vp }).promise;
      const tc = await page.getTextContent();
      const items = tc.items.filter(i => i.str !== undefined).map(i => ({
        str: i.str, x: i.transform[4], y: i.transform[5], w: i.width,
        size: Math.hypot(i.transform[2], i.transform[3]) || Math.abs(i.transform[0]), font: i.fontName,
        ang: Math.round(Math.atan2(i.transform[1], i.transform[0]) * 180 / Math.PI)
      }));
      const blocks = VCore.buildBlocks(VCore.buildLines(items.filter(i => !i.ang)));
      blocks.push(...rotatedBlocks(items.filter(i => i.ang && i.str.trim())));
      for (const b of blocks) {
        let name = '';
        try { const f = page.commonObjs.get(b.font); name = (f && (f.name || f.loadedName)) || ''; } catch (e) { }
        b.bold = /bold|black|heavy|semibold|demi/i.test(name);
        b.weight = /extrabold|black|heavy/i.test(name) ? 'xb' : /semibold|demi/i.test(name) ? 'sb' : /bold/i.test(name) ? 'b' : 'r';
        if (/opensans|open-sans|open sans/i.test(name)) state.usesOpenSans = true;
        // lettertypefamilie van de oorspronkelijke tekst, zodat de vertaling hetzelfde soort letter krijgt
        b.fam = !name || /^g_d\d/.test(name) ? null : /opensans|open-sans|open sans/i.test(name) ? 'os'
          : (/serif|times|georgia|garamond|cambria|minion/i.test(name) && !/sans/i.test(name)) ? 'serif' : 'sans';
        b.italic = /italic|oblique/i.test(name);
        const col = sampleColors(ctx, vp, b.x - 0.5, b.yBottom, b.x2 + 0.5, b.yTop);
        b.bg = col.bg; b.fg = col.fg;
        b.lineCols = b.lines.length > 1 ? b.lines.map(l => sampleColors(ctx, vp, l.x - 0.5, l.y - l.size * 0.28, l.x2 + 0.5, l.y + l.size * 0.95)) : null;
      }
      // uitlijning van losse regels afleiden uit kolom-buren
      for (const b of blocks) {
        if (b.align || b.rot) continue;
        let L = 0, R = 0, C = 0;
        for (const c of blocks) {
          if (c === b || c.rot) continue;
          if (Math.abs(c.lines[0].y - b.lines[0].y) > 160) continue;
          if (Math.min(c.x2, b.x2) - Math.max(c.x, b.x) <= 0) continue;
          const dl = Math.abs(c.x - b.x), dr = Math.abs(c.x2 - b.x2), dc = Math.abs((c.x + c.x2) / 2 - (b.x + b.x2) / 2);
          // buren direct boven of onder tellen zwaarder dan verder weg (bijv. paginanummer onder de datum in de voettekst)
          const wt = Math.abs(c.lines[0].y - b.lines[0].y) < b.size * 3 ? 3 : 1;
          if (dl < 1.2) L += wt; else if (dr < 1.2 && dl > 2) R += wt; else if (dc < 1.2 && dl > 2) C += wt;
        }
        b.align = (R > L && R >= C) ? 'right' : (C > L && C > R) ? 'center' : 'left';
      }
      // een tekstdeel dat direct aansluit op een ander deel links ervan (bijv. 'Overlijden:' + zin) loopt gewoon door: links uitlijnen
      for (const b of blocks) {
        if (b.rot || b.align === 'left') continue;
        const y = b.lines[0].y;
        if (blocks.some(c => c !== b && !c.rot && Math.abs(c.lines[c.lines.length - 1].y - y) < b.size * 0.4 && c.x2 <= b.x + 0.5 && b.x - c.x2 < b.size * 0.6)) b.align = 'left';
      }
      const v1 = page.getViewport({ scale: 1 });
      // ruimte links/rechts tot de buren op dezelfde regel (voor langere Engelse labels)
      for (const b of blocks) {
        const y = b.lines[0].y; let lo = 18, hi = v1.width - 18;
        for (const c of blocks) {
          if (c === b || c.rot || b.rot) continue;
          const hit = c.lines.some(l => Math.abs(l.y - y) < b.size * 1.2);
          if (!hit) continue;
          if (c.x2 <= b.x + 0.5) lo = Math.max(lo, c.x2 + b.size * 0.8);
          else if (c.x >= b.x2 - 0.5) hi = Math.min(hi, c.x - b.size * 0.8);
        }
        b.lo = Math.min(lo, b.x); b.hi = Math.max(hi, b.x2);
        if (b.lines.length > 1) b.lines.forEach(l => {
          let lhi = v1.width - 18, llo = 18;
          for (const c of blocks) { if (c === b || c.rot) continue; for (const m of c.lines) {
            if (Math.abs(m.y - l.y) > l.size * 1.2) continue;
            if (m.x >= l.x2 - 0.5) lhi = Math.min(lhi, m.x - l.size * 0.8);
            else if (m.x2 <= l.x + 0.5) llo = Math.max(llo, m.x2 + l.size * 0.8);
          } }
          l.lo = Math.min(llo, l.x); l.hi = Math.max(lhi, l.x2);
        });
      }
      pages.push({ blocks, w: v1.width, h: v1.height });
    }
    return pages;
  }

  // Gedraaide tekst (bijv. as-titels in grafieken): aaneengesloten stukken met dezelfde hoek samenvoegen
  function rotGeom(b) {
    const r = b.rot * Math.PI / 180, dir = [Math.cos(r), Math.sin(r)], up = [-Math.sin(r), Math.cos(r)];
    const sx = b.ox - 0.3 * b.size * up[0] - 0.8 * dir[0], sy = b.oy - 0.3 * b.size * up[1] - 0.8 * dir[1];
    const W = b.w + 1.6, H = b.size * 1.28;
    const xs = [sx, sx + W * dir[0], sx + H * up[0], sx + W * dir[0] + H * up[0]], ys = [sy, sy + W * dir[1], sy + H * up[1], sy + W * dir[1] + H * up[1]];
    return { dir, up, sx, sy, W, H, x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
  }
  function rotatedBlocks(its) {
    const out = [];
    for (const it of its) {
      const last = out[out.length - 1];
      if (last && last.rot === it.ang && Math.abs(last.size - it.size) < 0.5) {
        const r = it.ang * Math.PI / 180;
        const ex = last.ox + last.w * Math.cos(r), ey = last.oy + last.w * Math.sin(r);
        if (Math.hypot(it.x - ex, it.y - ey) < it.size * 0.6) {
          last.text += (it.str.startsWith(' ') || last.text.endsWith(' ') ? '' : (Math.hypot(it.x - ex, it.y - ey) > it.size * 0.12 ? ' ' : '')) + it.str;
          last.w += Math.hypot(it.x - ex, it.y - ey) + it.w; continue;
        }
      }
      out.push({ rot: it.ang, ox: it.x, oy: it.y, w: it.w, size: it.size, font: it.font, text: it.str });
    }
    return out.map(b => {
      b.text = b.text.replace(/\s+/g, ' ').trim();
      const g = rotGeom(b);
      Object.assign(b, { x: g.x0, x2: g.x1, yBottom: g.y0, yTop: g.y1, align: 'left', leading: b.size * 1.5, lo: g.x0, hi: g.x1 });
      b.lines = [{ str: b.text, x: g.x0, x2: g.x1, y: b.oy, size: b.size, font: b.font }];
      return b;
    }).filter(b => b.text);
  }

  // ---------- Stap 2: vertalen ----------
  function parseSkip(str, n) {
    const set = new Set();
    (str || '').split(/[,;\s]+/).filter(Boolean).forEach(part => {
      const m = part.match(/^(\d+)(?:-(\d+))?$/);
      if (m) { const a = +m[1], b = m[2] ? +m[2] : a; for (let i = Math.min(a, b); i <= Math.max(a, b) && i <= n; i++) set.add(i); }
    });
    return set;
  }
  function translateAll() {
    state.entities = VCore.expandNames($('#entities').value.split('\n').map(s => s.trim()).filter(Boolean));
    // woordenschat van de Engelse en Nederlandse tekst in dit rapport (voor korte Engelse kopjes in gemengde rapporten)
    state.enVocab = new Set(); state.nlVocab = new Set();
    state.pages.forEach(pg => pg.blocks.forEach(b => { const ws = b.text.toLowerCase().match(/[a-zà-ÿ']+/g) || []; const doel = VCore.isEnglish(b.text) ? state.enVocab : (ws.length >= 4 ? state.nlVocab : null); if (doel) ws.forEach(w => doel.add(w)); }));
    state.tr = newTranslator();
    const skip = parseSkip($('#skipPages').value, state.pages.length);
    state.missing = new Map();
    const gl = parseGlossary();
    let total = 0, done = 0;
    state.pages.forEach((pg, pi) => {
      // pagina die overwegend al Engels is (gemengde rapporten): korte onbekende kopjes/labels zijn dan ook Engels
      const lang = pg.blocks.filter(b => b.text.split(' ').length >= 8);
      const pgEn = lang.length >= 2 && lang.filter(b => VCore.isEnglish(b.text)).length / lang.length >= 0.6;
      for (const b of pg.blocks) {
        b.res = null;
        if (skip.has(pi + 1)) continue;
        let r = state.tr.translateBlock(b);
        if (pgEn && r.src === 'missing') {
          const lm = b.text.match(/^([^:]{2,40}):\s*(.*)$/);
          const V = lm && lm[2] ? state.tr.lookupSentence(lm[2]) : null;
          if (lm && VCore.looksNotDutch(lm[1]) && V && V.src !== 'num') r = { en: lm[1] + ': ' + V.en, src: 'tm', mode: r.mode };
          else if (VCore.looksNotDutch(b.text)) r = { en: b.text, src: 'num', lang: 'en', mode: r.mode };
        }
        if (gl.length && r.src !== 'num') { if (r.en) r.en = applyGlossary(r.en, gl); if (r.lines) r.lines = r.lines.map((x, i) => x === b.lines[i].str ? x : applyGlossary(x, gl)); }
        b.res = r; b.redraw = false; b.shiftX = 0; b.shiftY = undefined; b.fullWidth = false; b.lines.forEach(l => { l.fullWidth = false; });
        if (b._align0 === undefined) b._align0 = b.align; else b.align = b._align0;
        if (r.src === 'num') continue;
        total++;
        if (r.src === 'missing' || r.src === 'partial') {
          for (const s of r.missing) {
            const e = state.missing.get(s) || { count: 0, pages: new Set() };
            e.count++; e.pages.add(pi + 1); state.missing.set(s, e);
          }
          if (r.src === 'partial') done++;
        } else done++;
      }
    });
    $('#statPages').textContent = fmt(state.pages.length);
    $('#statBlocks').textContent = fmt(total);
    $('#statDone').textContent = total ? Math.round(done / total * 100) + '%' : '–';
    $('#statMissing').textContent = fmt(state.missing.size);
    renderMissing();
  }

  // ---------- Stap 3: Engelse PDF bouwen ----------
  function sanitizer(font) {
    const set = new Set(font.getCharacterSet());
    const map = { '≤': '<=', '≥': '>=', '≈': '~', '→': '->', ' ': ' ', ' ': ' ', ' ': ' ' };
    return s => Array.from(s).map(ch => set.has(ch.codePointAt(0)) ? ch : (map[ch] !== undefined ? map[ch] : '')).join('');
  }
  function wrap(text, font, size, width) {
    const words = text.split(' '); const lines = []; let cur = '';
    for (const w of words) {
      const t = cur ? cur + ' ' + w : w;
      if (!cur || font.widthOfTextAtSize(t, size) <= width) cur = t; else { lines.push(cur); cur = w; }
    }
    if (cur) lines.push(cur);
    return lines;
  }
  const C = a => rgb(a[0] / 255, a[1] / 255, a[2] / 255);

  // ---------- Originele (Nederlandse) tekst uit de content stream halen ----------
  // Alleen tekstoperatoren waarvan het beginpunt binnen een vertaald vlak ligt worden verwijderd;
  // al het andere (lijnen, vlakken, afbeeldingen, onvertaalde tekst) blijft ongemoeid.
  function makeStripper(rects) {
    let ctm = [1, 0, 0, 1, 0, 0], stack = [], tm = [1, 0, 0, 1, 0, 0], tlm = tm.slice(), TL = 0, fs = 0, positioned = false, removed = 0, seen = 0;
    const mul = (m, k) => [m[0] * k[0] + m[1] * k[2], m[0] * k[1] + m[1] * k[3], m[2] * k[0] + m[3] * k[2], m[2] * k[1] + m[3] * k[3], m[4] * k[0] + m[5] * k[2] + k[4], m[4] * k[1] + m[5] * k[3] + k[5]];
    const inside = (x, y) => rects.find(r => x >= r.x - 0.5 && x <= r.x + r.w - 0.5 && y >= r.y - 0.5 && y <= r.y + r.h + 0.5);
    // geschat aantal tekens in een string-operand (bovengrens van de breedte)
    const glyphs = o => o && o.len !== undefined ? o.len : 0;
    const WS = c => c === 32 || c === 10 || c === 13 || c === 9 || c === 12 || c === 0;
    const DL = c => c === 40 || c === 41 || c === 60 || c === 62 || c === 91 || c === 93 || c === 123 || c === 125 || c === 47 || c === 37;
    const isNum = v => typeof v === 'number' && isFinite(v);
    function proc(b) {
      const n = b.length, ops = [], cuts = []; let i = 0, os = -1;
      const push = (v, st) => { ops.push(v); if (os < 0) os = st; };
      while (i < n) {
        const c = b[i];
        if (WS(c)) { i++; continue; }
        if (c === 37) { while (i < n && b[i] !== 10 && b[i] !== 13) i++; continue; }
        const st = i;
        if (c === 40) { let d = 1, len = 0; i++; while (i < n && d > 0) { const x = b[i]; if (x === 92) { i += 2; len++; continue; } if (x === 40) d++; else if (x === 41) d--; i++; if (d > 0) len++; } push({ len }, st); continue; }
        if (c === 60) {
          if (b[i + 1] === 60) { i += 2; push(null, st); continue; }
          let h = 0; i++; while (i < n && b[i] !== 62) { if (!WS(b[i])) h++; i++; } i++;
          push({ len: h % 4 === 0 && h >= 4 ? h / 4 : Math.ceil(h / 2) }, st); continue;
        }
        if (c === 62) { i += b[i + 1] === 62 ? 2 : 1; push(null, st); continue; }
        if (c === 91) { i++; push({ arr: true }, st); continue; }
        if (c === 93 || c === 123 || c === 125 || c === 41) { i++; push(null, st); continue; }
        if (c === 47) { i++; while (i < n && !WS(b[i]) && !DL(b[i])) i++; push(null, st); continue; }
        while (i < n && !WS(b[i]) && !DL(b[i])) i++;
        let tok = ''; for (let k = st; k < i; k++) tok += String.fromCharCode(b[k]);
        if (/^[+-]?(\d+\.?\d*|\.\d+)$/.test(tok)) { push(+tok, st); continue; }
        if (tok === 'true' || tok === 'false' || tok === 'null') { push(null, st); continue; }
        const from = os < 0 ? st : os;
        switch (tok) {
          case 'q': stack.push(ctm.slice()); break;
          case 'Q': if (stack.length) ctm = stack.pop(); break;
          case 'cm': { const m = ops.slice(-6); if (m.length === 6 && m.every(isNum)) ctm = mul(m, ctm); break; }
          case 'BT': tm = [1, 0, 0, 1, 0, 0]; tlm = tm.slice(); positioned = true; break;
          case 'Tm': { const m = ops.slice(-6); if (m.length === 6 && m.every(isNum)) { tm = m; tlm = m.slice(); positioned = true; } break; }
          case 'Td': case 'TD': { const [tx, ty] = ops.slice(-2); if (isNum(tx) && isNum(ty)) { if (tok === 'TD') TL = -ty; tlm = mul([1, 0, 0, 1, tx, ty], tlm); tm = tlm.slice(); positioned = true; } break; }
          case 'TL': { const v = ops[ops.length - 1]; if (isNum(v)) TL = v; break; }
          case 'Tf': { const v = ops[ops.length - 1]; if (isNum(v)) fs = v; break; }
          case 'T*': tlm = mul([1, 0, 0, 1, 0, -TL], tlm); tm = tlm.slice(); positioned = true; break;
          case "'": case '"': tlm = mul([1, 0, 0, 1, 0, -TL], tlm); tm = tlm.slice(); positioned = true; // valt door
          case 'Tj': case 'TJ': {
            seen++;
            if (positioned) {
              const m = mul(tm, ctm), r = inside(m[4], m[5]);
              if (r) {
                const nGl = ops.reduce((t, o) => t + glyphs(o), 0);
                const em = Math.abs(fs) * Math.hypot(m[0], m[1]); // tekengrootte in paginaruimte
                const endX = m[4] + nGl * em * 0.62;
                // alleen verwijderen als de hele string (ruim geschat) binnen het vertaalde vlak valt
                if (endX <= r.x + r.w + 0.5 + em * 0.12) { cuts.push([from, i, tok === "'" || tok === '"' ? 'T*' : '']); removed++; }
              }
            }
            positioned = false; break;
          }
          case 'BI': { let j = i; while (j < n - 1 && !(b[j] === 69 && b[j + 1] === 73 && WS(b[j - 1]) && (j + 2 >= n || WS(b[j + 2]) || DL(b[j + 2])))) j++; i = j + 2; break; }
        }
        ops.length = 0; os = -1;
      }
      if (!cuts.length) return null;
      const out = new Uint8Array(n + cuts.length * 4); let o = 0, p = 0;
      for (const [a, e, r] of cuts) { out.set(b.subarray(p, a), o); o += a - p; for (const ch of ' ' + r + ' ') out[o++] = ch.charCodeAt(0); p = e; }
      out.set(b.subarray(p), o); o += n - p;
      return out.subarray(0, o);
    }
    proc.stats = () => ({ removed, seen });
    return proc;
  }
  function contentRefs(pdf, page) {
    let c = page.node.get(PDFName.of('Contents'));
    if (c instanceof PDFRef) { const o = pdf.context.lookup(c); if (o instanceof PDFArray) c = o; else return [c]; }
    if (c instanceof PDFArray) return c.asArray();
    return [];
  }
  function stripPage(pdf, refs, rects, refCount) {
    if (!rects.length || !refs.length) return;
    if (refs.some(r => !(r instanceof PDFRef))) return;
    const data = [];
    try {
      for (const r of refs) { const s = pdf.context.lookup(r); if (!(s instanceof PDFRawStream)) return; data.push(decodePDFRawStream(s).decode()); }
    } catch (e) { return; }
    const proc = makeStripper(rects);
    refs.forEach((r, i) => {
      const out = proc(data[i]); // ook gedeelde streams doorlopen (grafische toestand), maar alleen eigen streams aanpassen
      if (out && refCount.get(r.toString()) === 1) pdf.context.assign(r, pdf.context.flateStream(out));
    });
  }
  const b64 = s => { const bin = atob(s); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; };

  function drawLine(page, font, txt, size, x, x2, y, align, fg) {
    const w = font.widthOfTextAtSize(txt, size);
    let px = x;
    if (align === 'right') px = x2 - w; else if (align === 'center') px = (x + x2) / 2 - w / 2;
    page.drawText(txt, { x: px, y, size, font, color: C(fg) });
  }
  function fitSingle(font, txt, size, avail) {
    const w = font.widthOfTextAtSize(txt, size);
    if (avail > 4 && w > avail * 1.12) return Math.max(size * 0.72, size * avail * 1.12 / w);
    return size;
  }

  async function buildPdf() {
    progress(0.9, 'Engelse PDF opbouwen…');
    const pdf = await PDFDocument.load(state.bytes, { ignoreEncryption: true });
    const fsel = $('#fontSel').value;
    const osOk = typeof fontkit !== 'undefined' && window.VFONTS;
    const allBlocks = state.pages.flatMap(pg => pg.blocks);
    // per blok dezelfde letterfamilie als het origineel: Open Sans, een schreefloze letter (Helvetica) of een schreefletter (Times)
    const famOf = b => {
      if (fsel === 'opensans' && osOk) return 'os';
      if (fsel === 'helvetica') return 'sans';
      const f = b.fam || (state.usesOpenSans ? 'os' : 'sans');
      return f === 'os' && !osOk ? 'sans' : f;
    };
    const F = {};
    if (osOk && allBlocks.some(b => famOf(b) === 'os')) {
      pdf.registerFontkit(fontkit);
      for (const k of ['r', 'sb', 'b', 'xb']) F['os_' + k] = await pdf.embedFont(b64(VFONTS[k]));
    }
    F.hr = await pdf.embedFont(StandardFonts.Helvetica); F.hb = await pdf.embedFont(StandardFonts.HelveticaBold);
    F.hi = await pdf.embedFont(StandardFonts.HelveticaOblique);
    if (allBlocks.some(b => famOf(b) === 'serif')) {
      F.tr = await pdf.embedFont(StandardFonts.TimesRoman); F.tb = await pdf.embedFont(StandardFonts.TimesRomanBold); F.ti = await pdf.embedFont(StandardFonts.TimesRomanItalic);
    }
    const SAN = {}; for (const k in F) SAN[k] = sanitizer(F[k]);
    const keyOf = b => {
      const fam = famOf(b), w = b.weight || (b.bold ? 'b' : 'r');
      if (fam === 'os' && F.os_r) return 'os_' + w;
      const t = fam === 'serif' && F.tr ? 't' : 'h';
      return t + (w !== 'r' ? 'b' : b.italic ? 'i' : 'r');
    };
    const fontOf = b => F[keyOf(b)], sanOf = b => SAN[keyOf(b)];
    const reg = F.os_r || F.hr;
    const doStrip = $('#stripNl').checked, refCount = new Map();
    state.shrunk = [];
    const pages = pdf.getPages();
    if (doStrip) pages.forEach(pp => contentRefs(pdf, pp).forEach(r => { const k = String(r); refCount.set(k, (refCount.get(k) || 0) + 1); }));
    state.pages.forEach((pg, pi) => {
      const page = pages[pi];
      const texts = [], rects = [];
      const origRefs = doStrip ? contentRefs(pdf, page) : [];
      const rect = o => { page.drawRectangle(o); rects.push({ x: o.x, y: o.y, w: o.width, h: o.height }); };
      // Labels (bijv. "Einde relatie:") die in het Engels langer zijn: de tekst erachter op dezelfde regel opschuiven i.p.v. het label te verkleinen
      const isTr = x => x.res && x.res.src !== 'num' && x.res.mode !== 'lines' && x.res.en !== x.text && x.lines.length === 1;
      const rightOf = (x2, y0, not) => pg.blocks.filter(o => o !== not && !o.rot && o.x > x2 - 0.5 && Math.abs(o.lines[0].y - y0) < 1.5).sort((a, c) => a.x - c.x)[0];
      const okNb = nb => nb && nb.lines.length === 1 && nb.res && nb.res.mode !== 'lines';
      // ligt de rechterkant van dit blok (of de laatste buur in de keten) op een rechtermarge die andere regels ook gebruiken?
      const rightEdge = nb => { let e = nb, d = 0; while (d++ < 6) { const n2 = rightOf(e.x2, e.lines[0].y, e); if (!n2 || n2.x - e.x2 > e.size * 1.2) break; e = n2; }
        return pg.blocks.filter(o => o !== e && !o.rot && Math.abs(o.x2 - e.x2) < 1.2 && Math.abs(o.lines[0].y - e.lines[0].y) > 1.5 && Math.abs(o.lines[0].y - e.lines[0].y) < 60).length >= 1; };
      // blok naar rechts schuiven; directe buren (bijv. een datum en het sluithaakje) schuiven mee
      const shiftChain = (nb, nx, depth, ny) => {
        nb.shiftX = nx; nb.align = 'left'; if (ny !== undefined) nb.shiftY = ny;
        if (!isTr(nb)) { nb.redraw = true; nb.fullWidth = true; }
        if (depth > 6) return;
        const t = isTr(nb) ? sanOf(nb)(nb.res.en) : sanOf(nb)(nb.text);
        const end = nx + fontOf(nb).widthOfTextAtSize(t, nb.size);
        const nn = rightOf(nb.x2, nb.lines[0].y, nb);
        if (okNb(nn) && nn.x - nb.x2 < nb.size * 1.2 && (ny !== undefined || Math.abs(end + (nn.x - nb.x2) - nn.x) > 0.3)) shiftChain(nn, end + Math.max(0, nn.x - nb.x2), depth + 1, ny);
      };
      const shiftNb = (x2, y0, xEnd, size, fits) => {
        const nb = rightOf(x2, y0);
        if (!okNb(nb)) return false;
        if (!fits || (isTr(nb) && nb.x - x2 < size * 1.5)) { shiftChain(nb, xEnd + size * 0.45, 0); return true; }
        return false;
      };
      for (const b of pg.blocks) {
        if (!b.res || b.res.mode !== 'lines' || b.align === 'right' || b.align === 'center') continue;
        const font = fontOf(b), san = sanOf(b);
        b.lines.forEach((l, i) => {
          const en = b.res.lines[i]; if (!en || en === l.str) return;
          const t0 = san(en); if (!t0) return;
          const w = font.widthOfTextAtSize(t0, l.size);
          const fits = w <= Math.max((l.hi || l.x2) - l.x, l.x2 - l.x);
          if (fits) return;
          if (shiftNb(l.x2, l.y, l.x + w, l.size, false)) l.fullWidth = true;
        });
      }
      for (const b of pg.blocks) {
        if (b.rot || !isTr(b)) continue;
        const nb = rightOf(b.x2, b.lines[0].y, b);
        const adj = okNb(nb) && !nb.rot && nb.x - b.x2 >= -0.5 && nb.x - b.x2 < b.size * 0.6;
        if ((b.align === 'right' || b.align === 'center') && !adj) continue;
        const t0 = sanOf(b)(b.res.en); if (!t0) continue;
        const w = fontOf(b).widthOfTextAtSize(t0, b.size);
        // rechts uitgelijnde regel (label + waarde tegen de rechtermarge): past de vertaling, dan blijft alles op zijn plek en lijnt het label rechts uit
        if (adj && w <= b.x2 - b.lo && (b.align === 'right' || nb.align === 'right')) { b.align = 'right'; b.keepRight = true; continue; }
        if (adj) b.align = 'left';
        const fits = w <= Math.max(b.hi - b.x, b.x2 - b.x);
        if (fits && !/:\s*$/.test(t0) && !adj) continue;
        if (!okNb(nb) || nb.rot) continue;
        if (!isTr(nb) && fits) {
          // direct aansluitende waarde (bijv. "(" + datum): oorspronkelijke tussenruimte behouden
          const g0 = nb.x - b.x2;
          if (g0 >= -0.5 && g0 < b.size * 0.6 && Math.abs(b.x + w + Math.max(0, g0) - nb.x) > 0.5) shiftChain(nb, b.x + w + Math.max(0, g0), 0);
          continue;
        }
        const gap = Math.min(b.size * 0.45, Math.max(0, nb.x - b.x2));
        if (!fits || nb.x - b.x2 < b.size * 1.5) { shiftChain(nb, b.x + w + (fits ? b.size * 0.45 : Math.max(gap, b.size * 0.25)), 0); if (!fits) b.fullWidth = true; }
      }
      for (const b of pg.blocks) {
        const r = b.res; if (!r || (r.src === 'num' && !b.redraw)) continue;
        const font = fontOf(b), san = sanOf(b);
        if (b.rot) {
          if (r.en === b.text) continue;
          const g = rotGeom(b), t = san(r.en);
          page.drawRectangle({ x: g.sx, y: g.sy, width: g.W, height: g.H, rotate: degrees(b.rot), color: C(b.bg) });
          rects.push({ x: g.x0, y: g.y0, w: g.x1 - g.x0, h: g.y1 - g.y0 });
          if (!t) continue;
          const w0 = font.widthOfTextAtSize(t, b.size);
          const sz = w0 > b.w * 1.6 ? Math.max(b.size * 0.7, b.size * b.w * 1.6 / w0) : b.size;
          const off = (b.w - font.widthOfTextAtSize(t, sz)) / 2;
          texts.push(() => page.drawText(t, { x: b.ox + off * g.dir[0], y: b.oy + off * g.dir[1], size: sz, font, color: C(b.fg), rotate: degrees(b.rot) }));
          continue;
        }
        if (r.mode === 'lines') {
          b.lines.forEach((l, i) => {
            const en = r.lines[i];
            if (en === l.str) return;
            const col = b.lineCols ? b.lineCols[i] : b;
            rect({ x: l.x - 0.8, y: l.y - l.size * 0.3, width: l.x2 - l.x + 1.6, height: l.size * 1.28, color: C(col.bg) });
            const t = san(en); if (!t) return;
            const av = b.align === 'right' ? l.x2 - (l.lo || l.x) : b.align === 'center' ? (l.x2 - l.x) * 1.12 : (l.hi || l.x2) - l.x;
            const w0 = font.widthOfTextAtSize(t, l.size);
            const s = l.fullWidth || w0 <= av ? l.size : Math.max(l.size * 0.7, l.size * av / w0);
            if (s < l.size * 0.9) state.shrunk.push({ p: pi + 1, t: t, f: +(s / l.size).toFixed(2) });
            texts.push(() => drawLine(page, font, t, s, l.x, l.x2, l.y, b.align, col.fg));
          });
          continue;
        }
        if (r.en === b.text && !b.redraw) continue;
        const t = san(b.redraw ? (r.src === 'num' ? b.text : (r.en || b.text)) : r.en);
        const ext = b.lines.length > 1 ? b.size * 0.08 : 0;
        rect({ x: b.x - 0.8 - ext, y: b.yBottom - 0.3, width: b.x2 - b.x + 0.8 + 2 * ext, height: b.yTop - b.yBottom + 0.6, color: C(b.bg) });
        if (!t) continue;
        const W = b.x2 - b.x;
        if (b.lines.length === 1) {
          const bx = b.shiftX || b.x;
          let avail = b.align === 'right' ? b.x2 - b.lo - (b.keepRight ? 0 : b.size * 0.6) : b.align === 'center' ? 2 * Math.min((b.x + b.x2) / 2 - b.lo, b.hi - (b.x + b.x2) / 2) : b.hi - bx;
          avail = Math.max(avail, b.shiftX ? Math.max(b.hi, b.x2) - bx : W);
          const w0 = font.widthOfTextAtSize(t, b.size);
          const s = b.fullWidth || w0 <= avail ? b.size : Math.max(b.size * 0.7, b.size * avail / w0);
          if (s < b.size * 0.9) state.shrunk.push({ p: pi + 1, t: t, f: +(s / b.size).toFixed(2) });
          const by = b.shiftY !== undefined ? b.shiftY : b.lines[0].y;
          texts.push(() => drawLine(page, font, t, s, bx, Math.max(b.x2, bx), by, b.align, b.fg));
        } else {
          let s = b.size, lines;
          for (; ;) {
            lines = wrap(t, font, s, W + 0.5);
            if (lines.length <= b.lines.length || s <= b.size * 0.7) break;
            s -= b.size * 0.03;
          }
          if (s < b.size * 0.9) state.shrunk.push({ p: pi + 1, t: t, f: +(s / b.size).toFixed(2) });
          const lead = b.leading * s / b.size;
          // direct aansluitende waarde achter de laatste regel (bijv. datum na "(") meenemen naar het nieuwe regeleinde
          const L = b.lines[b.lines.length - 1], nb = rightOf(L.x2, L.y, b);
          if (okNb(nb) && !nb.rot && nb.x - L.x2 >= -0.5 && nb.x - L.x2 < L.size * 0.6 && (b.align || 'left') === 'left') {
            const lastW = font.widthOfTextAtSize(lines[lines.length - 1], s);
            shiftChain(nb, b.x + lastW + Math.max(0, nb.x - L.x2), 0, b.lines[0].y - (lines.length - 1) * lead);
          }
          texts.push(() => lines.forEach((ln, i) => drawLine(page, font, ln, s, b.x, b.x2, b.lines[0].y - i * lead, b.align === 'right' || b.align === 'center' ? b.align : 'left', b.fg)));
        }
      }
      texts.forEach(f => f());
      if (doStrip) stripPage(pdf, origRefs, rects, refCount);
    });
    if ($('#addNote').checked && pages[0]) {
      const p = pages[0], { width, height } = p.getSize();
      const note = 'English translation for information purposes only. The Dutch original is legally binding.';
      const s = 7, w = reg.widthOfTextAtSize(note, s);
      p.drawRectangle({ x: width - w - 34, y: height - 26, width: w + 12, height: 14, color: rgb(1, 1, 1), opacity: 0.85 });
      p.drawText(note, { x: width - w - 28, y: height - 22, size: s, font: reg, color: rgb(0.35, 0.35, 0.4) });
    }
    pdf.setTitle((pdf.getTitle() || 'Advice report') + ' (EN)');
    pdf.setLanguage && pdf.setLanguage('en');
    state.outBytes = await pdf.save();
    state.outDoc = await pdfjsLib.getDocument({ data: state.outBytes.slice(0) }).promise;
    progress(1, 'Klaar.');
  }

  // ---------- Voorvertoning ----------
  async function renderInto(doc, n, canvas) {
    const page = await doc.getPage(n);
    const box = canvas.parentElement.clientWidth || 400;
    const base = page.getViewport({ scale: 1 });
    const scale = box / base.width * (window.devicePixelRatio || 1);
    const vp = page.getViewport({ scale });
    canvas.width = vp.width; canvas.height = vp.height;
    const ctx = canvas.getContext('2d');
    await page.render({ canvasContext: ctx, viewport: vp }).promise;
    return { ctx, vp };
  }
  const isOpen = b => b.res && (b.res.src === 'missing' || b.res.src === 'partial');
  function markOpen(r, pg) {
    if (!$('#markOpen').checked) return;
    const { ctx, vp } = r;
    ctx.save(); ctx.fillStyle = 'rgba(243,146,0,.22)'; ctx.strokeStyle = 'rgba(214,110,0,.9)'; ctx.lineWidth = Math.max(1, vp.scale * 0.8);
    for (const b of pg.blocks) {
      if (!isOpen(b)) continue;
      const [x1, y1, x2, y2] = vp.convertToViewportRectangle([b.x - 1, b.yBottom - 1, b.x2 + 1, b.yTop + 1]);
      const x = Math.min(x1, x2), y = Math.min(y1, y2), w = Math.abs(x2 - x1), h = Math.abs(y2 - y1);
      ctx.fillRect(x, y, w, h); ctx.strokeRect(x, y, w, h);
    }
    ctx.restore();
  }
  async function preview() {
    const n = Math.min(Math.max(1, state.previewPage), state.pages.length);
    state.previewPage = n;
    $('#pageNo').textContent = `Pagina ${n} van ${state.pages.length}`;
    const [a, b] = await Promise.all([renderInto(state.srcDoc, n, $('#cvSrc')), renderInto(state.outDoc, n, $('#cvOut'))]);
    const pg = state.pages[n - 1];
    markOpen(a, pg); markOpen(b, pg);
    const k = pg.blocks.filter(isOpen).length;
    $('#pageInfo').textContent = k ? `${k} onvertaald${k === 1 ? ' tekstblok' : 'e tekstblokken'} op deze pagina (oranje gemarkeerd)` : 'Alles op deze pagina is vertaald.';
  }
  function jumpOpen(dir) {
    const N = state.pages.length;
    for (let i = 1; i <= N; i++) {
      const n = ((state.previewPage - 1 + dir * i) % N + N) % N + 1;
      if (state.pages[n - 1].blocks.some(isOpen)) { state.previewPage = n; preview(); return; }
    }
    $('#pageInfo').textContent = 'Geen onvertaalde tekst meer gevonden.';
  }

  // ---------- Controlelijst ontbrekende zinnen ----------
  function renderMissing() {
    const box = $('#missingList'); box.innerHTML = '';
    const arr = [...state.missing.entries()].sort((a, b) => Math.min(...a[1].pages) - Math.min(...b[1].pages));
    show('#missingEmpty', arr.length === 0);
    for (const [s, info] of arr) {
      const row = document.createElement('div'); row.className = 'mrow';
      const pgs = [...info.pages].sort((a, b) => a - b);
      row.innerHTML = '<div class="msrc"><span class="mpg"></span><span class="mtxt"></span></div><textarea rows="2" placeholder="Engelse vertaling (leeg = Nederlands laten staan)"></textarea>';
      row.querySelector('.mpg').textContent = 'p. ' + pgs.slice(0, 6).join(', ') + (pgs.length > 6 ? '…' : '');
      row.querySelector('.mpg').title = 'Toon pagina ' + pgs[0];
      row.querySelector('.mpg').onclick = () => { state.previewPage = pgs[0]; preview(); $('#previewCard').scrollIntoView({ behavior: 'smooth' }); };
      row.querySelector('.mtxt').textContent = s;
      const ta = row.querySelector('textarea'); ta.dataset.src = s;
      if (state.user[s]) ta.value = state.user[s];
      box.appendChild(row);
    }
  }
  function collectUser() {
    document.querySelectorAll('#missingList textarea').forEach(ta => {
      const v = ta.value.trim(); if (v) state.user[ta.dataset.src] = v;
    });
  }

  // ---------- Niet-ingevulde samenvoegvelden in het origineel ----------
  const VELD_RE = [
    [/\$\s*[\wÀ-ÿ ]+\([\wÀ-ÿ ]+\)\s*\$/, 'samenvoegveld'],
    [/\[(?:Name|Naam|number|nummer|date|datum|amount|bedrag|[A-Za-z ]{2,20})\]/, 'placeholder'],
    [/\b(?:Aanvrager|Partner|Onderpand) (?:straat|huisnummer|postcode|woonplaats)\b/, 'adresveld'],
    [/\(?[^()]{0,20}office-chosen[^()]{0,20}\)?|kantoorinstelling/i, 'interne instructie'],
    [/\b(?:XXX|xx-xx-xxxx|€\s?\.\.\.)/, 'placeholder']
  ];
  const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  function checkVelden() {
    const hits = [];
    state.pages.forEach((pg, pi) => pg.blocks.forEach(b => { for (const [re, soort] of VELD_RE) { const m = b.text.match(re); if (m) hits.push({ p: pi + 1, soort, t: m[0] }); } }));
    const box = $('#veldWarn'); if (!box) return;
    if (!hits.length) { box.hidden = true; return; }
    const per = new Map(); hits.forEach(h => { const k = h.t; const e = per.get(k) || { soort: h.soort, p: new Set() }; e.p.add(h.p); per.set(k, e); });
    box.innerHTML = '<strong>Let op: het Nederlandse rapport bevat ' + hits.length + ' niet-ingevulde velden.</strong> Herstel ze eerst in het origineel; de vertaling neemt ze letterlijk over.<ul>' +
      [...per.entries()].map(([t, e]) => '<li><code>' + esc(t) + '</code> (' + e.soort + ', p. ' + [...e.p].join(', ') + ')</li>').join('') + '</ul>';
    box.hidden = false;
  }

  // ---------- Hoofdflow ----------
  async function run(file) {
    try {
      state.file = file;
      state.bytes = new Uint8Array(await file.arrayBuffer());
      show('#results', false); show('#error', false);
      $('#fileName').textContent = file.name;
      state.pages = await analyze(state.bytes);
      if (!$('#entities').dataset.touched) {
        $('#entities').value = VCore.detectPeople(state.pages.map(pg => pg.blocks.map(b => b.text))).join('\n');
      }
      translateAll();
      checkVelden();
      await buildPdf();
      show('#results', true);
      state.previewPage = Math.min(2, state.pages.length);
      await preview();
      setTimeout(() => { $('#progress').hidden = true; }, 600);
    } catch (e) {
      console.error(e);
      $('#error').textContent = 'Er ging iets mis bij het verwerken van de PDF: ' + (e && e.message ? e.message : e);
      show('#error', true); $('#progress').hidden = true;
    }
  }
  async function rebuild() {
    if (!state.bytes) return;
    collectUser();
    translateAll();
    await buildPdf();
    await preview();
    setTimeout(() => { $('#progress').hidden = true; }, 600);
  }

  function download(bytes, name, type) {
    const url = URL.createObjectURL(new Blob([bytes], { type }));
    const a = document.createElement('a'); a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  // ---------- Events ----------
  const drop = $('#drop'), inp = $('#fileInput');
  drop.addEventListener('click', () => inp.click());
  drop.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); inp.click(); } });
  inp.addEventListener('change', () => { if (inp.files[0]) run(inp.files[0]); });
  ['dragenter', 'dragover'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add('over'); }));
  ['dragleave', 'drop'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove('over'); }));
  drop.addEventListener('drop', e => { const f = e.dataTransfer.files[0]; if (f) run(f); });
  $('#entities').addEventListener('input', e => { e.target.dataset.touched = '1'; });

  $('#btnDownload').onclick = () => {
    const base = (state.file ? state.file.name.replace(/\.pdf$/i, '') : 'adviesrapport');
    download(state.outBytes, base + ' - EN.pdf', 'application/pdf');
  };
  $('#btnApply').onclick = rebuild;
  $('#btnRebuild').onclick = rebuild;
  $('#prev').onclick = () => { state.previewPage--; preview(); };
  $('#next').onclick = () => { state.previewPage++; preview(); };
  $('#prevOpen').onclick = () => jumpOpen(-1);
  $('#nextOpen').onclick = () => jumpOpen(1);
  $('#markOpen').onchange = () => { if (state.outDoc) preview(); };

  // Export: geanonimiseerde patronen ({0}, {1}… i.p.v. namen/bedragen) + woordenlijst
  function exportObj() {
    collectUser();
    const tr = state.tr || newTranslator();
    const tm = Object.assign({}, state.userTM);
    for (const s in state.user) { const t = toTemplate(tr, s, state.user[s]); tm[t.key] = t.tpl; }
    let weg = 0;
    for (const k of Object.keys(tm)) {
      const v = tm[k], plat = k.replace(/\{\d+\}/g, '').replace(/[\s.,:;()\-–]/g, '');
      const schrap = k === v || !plat                                 // ongewijzigd / alleen variabelen
        || /^(?:[A-Z]\.\s?){1,4}$/.test(k)                         // voorletters
        || (typeof VERTAAL_LANDEN !== 'undefined' && VERTAAL_LANDEN.includes(k.trim())) // land / nationaliteit
        || VCore.splitSentences(k).length > 2;                         // vrije adviestekst (klantspecifiek)
      if (schrap) { delete tm[k]; weg++; }
    }
    state.exportWeg = weg;
    return { format: 'vertaalgeheugen', version: 2, created: new Date().toISOString().slice(0, 10), tm, glossary: $('#glossary').value };
  }
  $('#btnExport').onclick = () => {
    const o = exportObj();
    download(JSON.stringify(o, null, 2), 'vertaalgeheugen-' + o.created + '.json', 'application/json');
    $('#importMsg').textContent = nv(Object.keys(o.tm).length) + ' geëxporteerd (namen, bedrijven en bedragen vervangen door {0}, {1}…; ' + nv(state.exportWeg || 0) + ' klantspecifieke of overbodige regels weggelaten).';
  };
  function importObj(obj) {
    if (obj && obj.format === 'vertaalgeheugen') {
      Object.assign(state.userTM, obj.tm || {});
      if (obj.glossary && !$('#glossary').value.trim()) $('#glossary').value = obj.glossary;
      else if (obj.glossary) { const have = new Set($('#glossary').value.split('\n').map(x => x.trim())); $('#glossary').value += '\n' + obj.glossary.split('\n').filter(x => x.trim() && !have.has(x.trim())).join('\n'); }
      return Object.keys(obj.tm || {}).length;
    }
    let k = 0;
    for (const key in obj) { if (typeof obj[key] === 'string' && obj[key].trim()) { if (/\{\d+\}/.test(key)) state.userTM[key] = obj[key].trim(); else state.user[key] = obj[key].trim(); k++; } }
    return k;
  }
  $('#btnImport').onclick = () => $('#importInput').click();
  $('#importInput').onchange = async e => {
    const files = [...e.target.files]; if (!files.length) return;
    let n = 0, bad = 0;
    for (const f of files) { try { n += importObj(JSON.parse(await f.text())); } catch (err) { bad++; } }
    $('#importMsg').textContent = nv(n) + ' geïmporteerd' + (files.length > 1 ? ` uit ${files.length} bestanden` : '') + (bad ? ` (${bad} ongeldig bestand)` : '') + '.';
    if (state.bytes) rebuild(); else renderMissing();
    e.target.value = '';
  };

  // Prompt-ronde: ontbrekende zinnen geanonimiseerd naar een AI-assistent en het antwoord terug
  function buildPrompt() {
    const tr = state.tr || newTranslator();
    const obj = {};
    for (const s of state.missing.keys()) obj[tr.key(s).key] = '';
    const gl = parseGlossary();
    const vast = (typeof VERTAAL_TERMEN !== 'undefined' ? VERTAAL_TERMEN : []).map(([a, b]) => `"${a}" → "${b}"`).join('; ');
    return 'Je vertaalt onderdelen van een Nederlands hypotheekadviesrapport naar het Engels (Britse spelling, gangbare hypotheek- en verzekeringsterminologie, formeel maar helder, je-vorm wordt "you").\n' +
      'Regels:\n- Vertaal alleen de WAARDEN; de sleutels zijn de Nederlandse brontekst.\n- Variabelen als {0}, {1} zijn bedragen, data, percentages of namen: neem ze exact over (ook het nummer), op de juiste plek in de Engelse zin.\n' +
      '- Bedrijfs- en productnamen niet vertalen.\n- Houd de vertaling ongeveer even lang als het origineel (het moet in dezelfde ruimte passen).\n' +
      (vast ? '- Vaste terminologie (NL → EN): ' + vast + '.\n' : '') +
      (gl.length ? '- Gebruik deze vaste termen: ' + gl.map(([a, b]) => `"${a}" → "${b}"`).join('; ') + '.\n' : '') +
      '- Geef ALLEEN geldig JSON terug met exact dezelfde sleutels, zonder uitleg.\n\n' + JSON.stringify(obj, null, 2);
  }
  $('#btnCopy').onclick = async () => {
    const txt = buildPrompt();
    $('#promptOut').value = txt; show('#promptBox', true);
    try { await navigator.clipboard.writeText(txt); $('#importMsg').textContent = 'Prompt gekopieerd. Plak hem in Claude of een andere AI-assistent en plak het antwoord hieronder.'; }
    catch (e) { $('#promptOut').select(); $('#importMsg').textContent = 'Kopiëren via klembord is hier geblokkeerd: selecteer de tekst in het vak en kopieer met Ctrl/Cmd+C.'; }
  };
  $('#btnAnswer').onclick = () => {
    const raw = $('#answerIn').value; const a = raw.indexOf('{'), z = raw.lastIndexOf('}');
    try {
      if (a < 0 || z < a) throw new Error();
      const obj = JSON.parse(raw.slice(a, z + 1));
      let n = 0, skipped = 0;
      for (const k in obj) {
        const v = typeof obj[k] === 'string' ? obj[k].trim() : '';
        if (!v) continue;
        const need = (k.match(/\{\d+\}/g) || []).sort().join(), got = (v.match(/\{\d+\}/g) || []).sort().join();
        if (need !== got) { skipped++; continue; } // variabelen kwijt of verzonnen: niet gebruiken
        state.userTM[k] = v; n++;
      }
      $('#answerMsg').textContent = nv(n) + ' verwerkt' + (skipped ? `, ${skipped} overgeslagen omdat de {0}-variabelen niet klopten` : '') + '.';
      $('#answerIn').value = '';
      rebuild();
    } catch (e) { $('#answerMsg').textContent = 'Geen geldig JSON gevonden in het antwoord.'; }
  };
  window.addEventListener('resize', () => { if (state.outDoc) { clearTimeout(window.__rz); window.__rz = setTimeout(preview, 250); } });
})();
