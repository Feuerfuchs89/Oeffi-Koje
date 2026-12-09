/* Öffikoje – CI-Werkzeug für Vereine und Verbände */
{
const ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="oiG" x1="0" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="#0D2850"/><stop offset=".55" stop-color="#145196"/><stop offset="1" stop-color="#2C9DDA"/></linearGradient><linearGradient id="oiS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#CFE6F8"/></linearGradient><radialGradient id="oiH" cx=".22" cy=".05" r=".95"><stop offset="0" stop-color="#ffffff" stop-opacity=".3"/><stop offset=".6" stop-color="#ffffff" stop-opacity="0"/></radialGradient></defs><rect width="64" height="64" rx="15" fill="url(#oiG)"/><rect width="64" height="64" rx="15" fill="url(#oiH)"/><circle cx="32" cy="37.5" r="15" fill="none" stroke="url(#oiS)" stroke-width="5.6"/><path d="M33.2 25.5V44h9z" fill="#fff"/><path d="M31 28.8V44h-7.4z" fill="#fff" fill-opacity=".7"/><path d="M14.5 47c3.4-2.6 6.5-2.6 9.9 0s6.5 2.6 9.9 0 6.5-2.6 9.9 0 4.3 1.9 5.9 1" fill="none" stroke="#F5A623" stroke-width="3.6" stroke-linecap="round"/><circle cx="24.6" cy="12.6" r="3.7" fill="#F5A623"/><circle cx="39.4" cy="12.6" r="3.7" fill="#ffffff"/></svg>`;

/* ===== Grundlagen ===== */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Math.random().toString(36).slice(2, 10);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const r1 = v => Math.round(v * 10) / 10, r2 = v => Math.round(v * 100) / 100;
const PXMM = 96 / 25.4;
const tick = () => new Promise(r => setTimeout(r, 16));

const SCREEN = {
  ig45: { n: 'Instagram-Post 4:5', w: 1080, h: 1350 }, ig11: { n: 'Post quadratisch', w: 1080, h: 1080 },
  story: { n: 'Story / Reel 9:16', w: 1080, h: 1920 }, fb: { n: 'Facebook / Link-Vorschau', w: 1200, h: 630 },
  yt: { n: 'YouTube-Thumbnail', w: 1280, h: 720 }, web: { n: 'Homepage-Beitragsbild', w: 1200, h: 675 }, hero: { n: 'Homepage-Header', w: 1920, h: 700 }
};
const PRINT = {
  vk: { n: 'Visitenkarte 85 × 55 mm', mm: [85, 55], b: 3, s: 4, dpi: 300, prod: 'visitenkarte' },
  vkh: { n: 'Visitenkarte hoch 55 × 85 mm', mm: [55, 85], b: 3, s: 4, dpi: 300, prod: 'visitenkarte' },
  pk: { n: 'Postkarte A6 quer', mm: [148, 105], b: 3, s: 4, dpi: 300, prod: 'postkarte' },
  a6: { n: 'Flyer A6', mm: [105, 148], b: 3, s: 4, dpi: 300, prod: 'flyer' },
  a5: { n: 'Flyer A5', mm: [148, 210], b: 3, s: 5, dpi: 300, prod: 'flyer' },
  a4: { n: 'Flyer A4', mm: [210, 297], b: 3, s: 5, dpi: 300, prod: 'flyer' },
  dl: { n: 'Flyer DIN lang', mm: [99, 210], b: 3, s: 4, dpi: 300, prod: 'flyer' },
  dl6: { n: 'Klappflyer DIN lang (offen)', mm: [297, 210], b: 3, s: 4, dpi: 300, prod: 'klappflyer' },
  a3: { n: 'Plakat A3', mm: [297, 420], b: 3, s: 6, dpi: 300, prod: 'plakat' },
  a2: { n: 'Plakat A2', mm: [420, 594], b: 3, s: 8, dpi: 200, prod: 'plakat' },
  a1: { n: 'Plakat A1', mm: [594, 841], b: 5, s: 10, dpi: 150, prod: 'plakat' },
  a0: { n: 'Plakat A0', mm: [841, 1189], b: 5, s: 12, dpi: 150, prod: 'plakat' },
  ru: { n: 'Roll-up 85 × 200 cm', mm: [850, 2000], b: 5, s: 30, dpi: 120, prod: 'rollup' },
  bn2: { n: 'Banner 200 × 100 cm', mm: [2000, 1000], b: 10, s: 40, dpi: 100, prod: 'banner' },
  bn3: { n: 'Banner 300 × 100 cm', mm: [3000, 1000], b: 10, s: 40, dpi: 100, prod: 'banner' },
  bz: { n: 'Bauzaunbanner 340 × 173 cm', mm: [3400, 1730], b: 10, s: 50, dpi: 72, prod: 'banner' },
  st: { n: 'Aufkleber 10 × 10 cm', mm: [100, 100], b: 2, s: 3, dpi: 300, prod: 'aufkleber' }
};
const PROD = {
  visitenkarte: { n: 'Visitenkarten', mat: ['Bilderdruck matt 350 g/m²', 'Bilderdruck glänzend 350 g/m²', 'Naturpapier 300 g/m²', 'Recyclingkarton 350 g/m²'], ver: ['keine', 'Cellophanierung matt', 'Cellophanierung glänzend', 'Soft-Touch-Folie', 'Spot-UV-Lack'], druck: ['4/4-farbig (beidseitig)', '4/0-farbig (einseitig)'], kon: [], auf: ['100', '250', '500', '1000'] },
  flyer: { n: 'Flyer', mat: ['Bilderdruck matt 135 g/m²', 'Bilderdruck glänzend 170 g/m²', 'Bilderdruck matt 250 g/m²', 'Naturpapier 120 g/m²', 'Recyclingpapier 115 g/m²'], ver: ['keine', 'Cellophanierung matt', 'Cellophanierung glänzend'], druck: ['4/4-farbig (beidseitig)', '4/0-farbig (einseitig)'], kon: [], auf: ['250', '500', '1000', '2500', '5000'] },
  klappflyer: { n: 'Falzflyer', mat: ['Bilderdruck matt 135 g/m²', 'Bilderdruck glänzend 135 g/m²', 'Recyclingpapier 115 g/m²'], ver: ['keine', 'Cellophanierung matt'], druck: ['4/4-farbig (beidseitig)'], kon: ['Wickelfalz', 'Zickzackfalz', 'Altarfalz'], auf: ['250', '500', '1000', '2500'] },
  postkarte: { n: 'Postkarten', mat: ['Bilderdruck matt 300 g/m²', 'Bilderdruck glänzend 300 g/m²', 'Naturkarton 300 g/m²'], ver: ['keine', 'Cellophanierung matt (Vorderseite)'], druck: ['4/4-farbig (beidseitig)', '4/0-farbig (einseitig)'], kon: [], auf: ['100', '250', '500', '1000'] },
  plakat: { n: 'Plakate', mat: ['Bilderdruck matt 135 g/m²', 'Posterpapier 150 g/m²', 'Blueback-Papier 115 g/m² (außen)', 'Fotopapier 200 g/m²'], ver: ['keine'], druck: ['4/0-farbig (einseitig)'], kon: [], auf: ['1', '5', '10', '25', '50', '100'] },
  rollup: { n: 'Roll-up', mat: ['PET-Folie 220 µm, blickdicht', 'Bannerfolie 510 g/m²'], ver: ['keine'], druck: ['4/0-farbig'], kon: ['inkl. Roll-up-System und Tasche', 'nur Ersatzdruck'], auf: ['1', '2', '3', '5'] },
  banner: { n: 'Banner', mat: ['PVC-Plane Frontlit 510 g/m²', 'Mesh-Plane winddurchlässig 270 g/m²', 'Bannerstoff 220 g/m²'], ver: ['keine'], druck: ['4/0-farbig'], kon: ['Saum umlaufend + Ösen alle 50 cm', 'Ösen alle 50 cm', 'Ösen nur in den Ecken', 'Hohlsaum oben und unten', 'Keder', 'ohne Konfektion'], auf: ['1', '2', '3', '5', '10'] },
  aufkleber: { n: 'Aufkleber', mat: ['Haftfolie weiß glänzend', 'Haftfolie transparent', 'Papieraufkleber matt'], ver: ['keine', 'Schutzlaminat'], druck: ['4/0-farbig'], kon: ['Konturschnitt', 'eckig', 'rund'], auf: ['50', '100', '250', '500'] },
  eigen: { n: 'Druckprodukt', mat: [], ver: ['keine'], druck: ['4/0-farbig', '4/4-farbig'], kon: [], auf: ['1', '10', '100'] }
};
const FONTS = ['Permanent Marker', 'Anton', 'Archivo Black', 'Rubik Dirt', 'Inter', 'Montserrat', 'Open Sans', 'Oswald', 'Roboto', 'Barlow', 'Barlow Condensed', 'Lato', 'Poppins', 'Bebas Neue', 'Raleway', 'Playfair Display', 'Caveat'];
const TOK = [['primary', 'Hauptfarbe'], ['secondary', 'Zweitfarbe'], ['accent', 'Akzent'], ['light', 'Hell'], ['dark', 'Dunkel']];
const BLENDS = [['normal', 'Normal'], ['multiply', 'Multiplizieren'], ['screen', 'Negativ multiplizieren'], ['overlay', 'Ineinanderkopieren'], ['soft-light', 'Weiches Licht'], ['darken', 'Abdunkeln'], ['lighten', 'Aufhellen'], ['color-burn', 'Farbig nachbelichten'], ['color-dodge', 'Farbig abwedeln'], ['difference', 'Differenz'], ['luminosity', 'Luminanz'], ['color', 'Farbe']];
const NEWNAME = 'Neues Profil';
const BLANK = tab => ({ tab, name: tab, short: tab, claim: '', web: '', insta: '', yt: '', address: '', phone: '', mail: '',
  colors: { primary: '#334155', secondary: '#64748B', accent: '#94A3B8', light: '#F1F5F9', dark: '#0F172A' }, fontHead: 'Inter', fontBody: 'Inter', headUpper: false, palette: [],
  swooshA: ['#1E293B', '#64748B', '#CBD5E1'], swooshB: ['#1E293B', '#64748B', '#CBD5E1'], brand1: '', brand2: '',
  hashtags: '', keywords: '', tone: '', audience: '', logo: null, logoLight: null });
/* Die echte CI (Farben, Schriften, Logos, Texte) steht bewusst NICHT im Code: Profile legt jeder selbst an oder lädt sie im Reiter CI aus einer privaten Datei. */
const SAMPLE = { label: 'Vereinsleben', headline: 'Saisonauftakt am See', sub: 'Kutter, Jollen und jede Menge Wind – wir starten ins Wasserjahr.', day: '13', month: 'Sept', place: 'Hafen', number: '1.', quote: 'Wer einmal im Kutter saß, will nicht mehr an Land.', author: 'Name, Funktion', cta: 'Jetzt Probetraining sichern', points: 'Kutterrudern und Segeln\nTraining für Kinder ab 8\nGemeinschaft am See', name: 'Vorname Nachname', role: 'Öffentlichkeitsarbeit', phone: '0341 000 000', mail: 'name@verein.de', photo: null };

let P = { p1: BLANK(NEWNAME) };
const firstInst = () => Object.keys(P)[0];
const S = { inst: 'p1', fmt: 'ig45', doc: null, pg: 0, sel: [], tool: 'select', zoom: 0, scale: 1, ai: null, slots: { ...SAMPLE }, tab: 'home', pid: null, pname: '', photoAI: null, clip: null, nodeSel: null, pen: null, extract: null, expScale: 1,
  trace: { colors: 6, detail: 'mittel', smooth: true, removeBg: false, snap: false, src: 'sel' } };
const IMG = {};
const H = { stack: [], i: -1 };
const prof = () => P[S.inst];
const page = () => S.doc.pages[S.pg];
const els = () => page().els;
const byId = id => els().find(e => e.id === id);
const sels = () => S.sel.map(byId).filter(Boolean);
const selEl = () => S.sel.length === 1 ? byId(S.sel[0]) : null;
const isPrint = () => !!(S.doc && S.doc.print);
const bleedPx = () => isPrint() ? S.doc.print.bleed * PXMM : 0;
const unitU = () => Math.min(S.doc.w, S.doc.h) / 1080;
function col(v) {
  if (!v || v === 'none' || v === 'transparent') return null;
  v = String(v); if (v.startsWith('ci:')) return prof().colors[v.slice(3)] || '#000000';
  return v;
}
const fnt = v => v === 'ci:head' ? prof().fontHead : v === 'ci:body' ? prof().fontBody : v;
function hexRgb(h) { h = String(h || '#000').replace('#', ''); if (h.length === 3) h = h.split('').map(x => x + x).join(''); return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16) || 0); }
const rgbHex = c => '#' + c.map(v => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
const rgba = (h, a = 1) => { const [r, g, b] = hexRgb(h); return `rgba(${r},${g},${b},${a})`; };
const mix = (a, b, t) => rgbHex(hexRgb(a).map((v, i) => v + (hexRgb(b)[i] - v) * t));
const lum = h => { const v = hexRgb(h).map(x => { x /= 255; return x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
function cmyk(h) { const [r, g, b] = hexRgb(h).map(v => v / 255), k = 1 - Math.max(r, g, b); if (k >= 1) return [0, 0, 0, 100]; return [(1 - r - k) / (1 - k), (1 - g - k) / (1 - k), (1 - b - k) / (1 - k), k].map(v => Math.round(v * 100)); }

let tT; function toast(t, ms = 3200) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => e.classList.remove('on'), ms); }

/* ===== Textlayout ===== */
const mctx = document.createElement('canvas').getContext('2d');
const fontStr = el => `${el.italic ? 'italic ' : ''}${el.weight || 400} ${el.size}px "${fnt(el.font)}", sans-serif`;
const shown = el => el.upper ? String(el.text).toLocaleUpperCase('de-DE') : String(el.text);
function layout(el) {
  mctx.font = fontStr(el); const ls = el.ls || 0;
  const meas = s => mctx.measureText(s).width + ls * s.length;
  const lines = [];
  for (const para of shown(el).split('\n')) {
    if (!para.trim()) { lines.push(''); continue; }
    let cur = '';
    for (const w of para.split(/ +/)) { const t = cur ? cur + ' ' + w : w; if (!cur || meas(t) <= el.w + 0.5) cur = t; else { lines.push(cur); cur = w; } }
    lines.push(cur);
  }
  const lh = el.size * (el.lh || 1.2);
  return { lines, lh, h: Math.max(lh, lines.length * lh), meas };
}
const fit = el => { if (el.type !== 'text') return el; if (el.fitOne) { if (el.size0 == null) el.size0 = el.size; el.size = el.size0; let g = 0; while (layout(el).lines.length > String(el.text).split('\n').length && el.size > 6 && g++ < 80) el.size = r1(el.size * .96); } el.h = r1(layout(el).h); return el; };
const textW = (txt, size, weight, font, ls = 0) => { mctx.font = `${weight} ${size}px "${fnt(font)}", sans-serif`; return mctx.measureText(txt).width + ls * txt.length; };

/* ===== Bilder ===== */
const imgEls = new Map();
function loadImg(src) {
  if (imgEls.has(src)) return imgEls.get(src);
  const p = new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
  imgEls.set(src, p); p.catch(() => imgEls.delete(src)); return p;
}
function imgInfo(ref) {
  if (!ref) return null;
  if (ref === 'ci:logo' || ref === 'ci:logoLight') { const p = prof(); return ref === 'ci:logoLight' ? (p.logoLight || p.logo) : p.logo; }
  return IMG[ref] || null;
}
function readFile(file) { return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file); }); }
async function downscale(src, max, type = 'image/jpeg', q = .9) {
  const im = await loadImg(src); let w = im.naturalWidth || 800, h = im.naturalHeight || 800; const s = Math.min(1, max / Math.max(w, h)); w = Math.max(1, Math.round(w * s)); h = Math.max(1, Math.round(h * s));
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
  if (type === 'image/jpeg') { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); }
  x.drawImage(im, 0, 0, w, h);
  const blob = await new Promise(r => c.toBlob(r, type, q));
  return { canvas: c, blob, w, h, dataURL: c.toDataURL(type, q) };
}
let ASSETS = null, DB = null, UID = null, SAMPLER = null, DL = null, LIVE = null;
/* KI-Weiche: in Claude → Claude, sonst Gemini mit eigenem Schlüssel */
const gemCfg = () => { try { return JSON.parse(localStorage.getItem('oeffi-gemini')) || {}; } catch (e) { return {}; } };
const aiOk = () => !!SAMPLER || !!gemCfg().key;
const aiName = () => SAMPLER ? 'Claude' : gemCfg().key ? 'Gemini' : '';
const blob64 = b => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.onerror = rej; r.readAsDataURL(b); });
async function gemModel(cfg) {
  if (cfg.model) return cfg.model;
  const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models?key=' + encodeURIComponent(cfg.key)); if (!r.ok) throw { code: 'gemini_key', message: 'Gemini-Schlüssel wurde abgelehnt' };
  const j = await r.json(), ms = (j.models || []).filter(m => (m.supportedGenerationMethods || []).includes('generateContent') && /flash/i.test(m.name) && !/image|tts|audio|live|lite|preview|exp/i.test(m.name));
  const pick = (ms.sort((a, b) => b.name.localeCompare(a.name, undefined, { numeric: true }))[0] || (j.models || []).find(m => (m.supportedGenerationMethods || []).includes('generateContent')));
  if (!pick) throw { code: 'gemini_model', message: 'Kein passendes Gemini-Modell gefunden' };
  const name = pick.name.replace(/^models\//, ''); localStorage.setItem('oeffi-gemini', JSON.stringify({ ...cfg, model: name, auto: true })); return name;
}
async function gemini(prompt, opts = {}) {
  const cfg = gemCfg(); if (!cfg.key) throw { code: 'not_granted', message: 'Keine KI verfügbar' };
  const model = await gemModel(cfg), parts = [{ text: prompt }];
  for (const b of opts.images || []) parts.push({ inline_data: { mime_type: b.type || 'image/jpeg', data: await blob64(b) } });
  const body = { contents: [{ role: 'user', parts }], generationConfig: { temperature: .8 } };
  if (/JSON/.test(prompt)) body.generationConfig.responseMimeType = 'application/json';
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(cfg.key)}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (r.status === 429) throw { code: 'rate_limited', message: 'Gemini-Kontingent erschöpft' };
  if (r.status === 404 && cfg.auto) { localStorage.setItem('oeffi-gemini', JSON.stringify({ key: cfg.key })); }
  if (!r.ok) throw { code: 'gemini_error', message: 'Gemini-Fehler ' + r.status };
  const j = await r.json(); const text = (j.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('');
  if (!text) throw { code: 'gemini_empty', message: 'Gemini hat nichts geliefert' };
  return { text };
}
async function askAI(prompt, opts = {}) { if (SAMPLER) return SAMPLER(prompt, opts); return gemini(prompt, opts); }
askAI.limits = async () => SAMPLER && SAMPLER.limits ? SAMPLER.limits() : { images: true };

const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('Zeitüberschreitung')), ms))]);
async function storeBlob(blob, dataURL) {
  if (ASSETS) { try { const a = await withTimeout(ASSETS.upload(blob), 15000); const url = a.url || ('/_blob/' + a.id); await withTimeout(loadImg(url), 15000); return url; } catch (e) { console.warn('Asset-Upload nicht möglich, Fotos bleiben lokal', e); ASSETS = null; } }
  return dataURL;
}
/* Datei → verkleinertes Bild; robust auch bei großen Handyfotos */
async function fileImage(file, max, type, q = .9) {
  let src = null, im = null;
  try { src = URL.createObjectURL(file); im = await withTimeout(new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; }), 20000); } catch (e) { im = null; }
  if (!im && window.createImageBitmap) { try { im = await createImageBitmap(file); } catch (e) { im = null; } }
  if (!im) { if (src) URL.revokeObjectURL(src); throw new Error(/heic|heif/i.test(file.type + file.name) ? 'HEIC-Fotos kann der Browser nicht lesen – bitte als JPG speichern oder in den Kamera-Einstellungen „Maximale Kompatibilität“ wählen' : 'Bildformat nicht lesbar'); }
  let w = im.naturalWidth || im.width || 800, h = im.naturalHeight || im.height || 800; const s = Math.min(1, max / Math.max(w, h)); w = Math.max(1, Math.round(w * s)); h = Math.max(1, Math.round(h * s));
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
  if (type === 'image/jpeg') { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); }
  x.drawImage(im, 0, 0, w, h); if (src) URL.revokeObjectURL(src); if (im.close) im.close();
  const blob = await new Promise(r => c.toBlob(r, type, q)); const dataURL = c.toDataURL(type, q);
  return { canvas: c, blob, w, h, dataURL };
}
function fileInput(accept, multiple) { const i = document.createElement('input'); i.type = 'file'; i.accept = accept; i.multiple = !!multiple; i.style.cssText = 'position:fixed;left:-9999px;width:1px;height:1px;opacity:0'; (document.body || document.documentElement).appendChild(i); return i; }
async function addImageFile(file, max = 3000) {
  const isSvg = /svg/.test(file.type) || /\.svg$/i.test(file.name);
  if (isSvg) { const raw = await readFile(file); const im = await loadImg(raw); const id = 'i' + uid(); IMG[id] = { src: raw, w: im.naturalWidth || 800, h: im.naturalHeight || 800, svg: true }; return id; }
  const isPng = /png|webp|gif/.test(file.type);
  const d = await fileImage(file, max, isPng ? 'image/png' : 'image/jpeg', .92);
  const id = 'i' + uid(); const src = await storeBlob(d.blob, d.dataURL);
  IMG[id] = { src, w: d.w, h: d.h }; await loadImg(src).catch(() => { });
  return id;
}

/* ===== Geometrie: Pfade aus Knoten [x,y,inX,inY,outX,outY] ===== */
const corner = (x, y) => [x, y, x, y, x, y];
function subsD(subs, sx = 1, sy = 1) {
  let d = '';
  const P2 = (x, y) => `${r2(x * sx)} ${r2(y * sy)}`;
  for (const sub of subs) {
    const n = sub.n; if (!n || !n.length) continue;
    d += `M${P2(n[0][0], n[0][1])}`;
    const seg = (a, b) => (a[4] === a[0] && a[5] === a[1] && b[2] === b[0] && b[3] === b[1]) ? ` L${P2(b[0], b[1])}` : ` C${P2(a[4], a[5])} ${P2(b[2], b[3])} ${P2(b[0], b[1])}`;
    for (let i = 1; i < n.length; i++) d += seg(n[i - 1], n[i]);
    if (sub.c) d += seg(n[n.length - 1], n[0]) + 'Z';
  }
  return d;
}
const bz = (a, b, t) => { const u = 1 - t; return [u * u * u * a[0] + 3 * u * u * t * a[4] + 3 * u * t * t * b[2] + t * t * t * b[0], u * u * u * a[1] + 3 * u * u * t * a[5] + 3 * u * t * t * b[3] + t * t * t * b[1]]; };
function subsBBox(subs) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; const add = (x, y) => { if (x < x0) x0 = x; if (y < y0) y0 = y; if (x > x1) x1 = x; if (y > y1) y1 = y; };
  for (const s of subs) { const n = s.n; if (!n.length) continue; add(n[0][0], n[0][1]); const segs = n.length - 1 + (s.c ? 1 : 0);
    for (let i = 0; i < segs; i++) { const a = n[i], b = n[(i + 1) % n.length]; for (let t = 1; t <= 12; t++) add(...bz(a, b, t / 12)); } }
  if (x0 === Infinity) return { x0: 0, y0: 0, x1: 1, y1: 1 };
  return { x0, y0, x1, y1 };
}
function smoothClosed(pts, tension = 1) {
  const n = pts.length; return pts.map((p, i) => { const a = pts[(i - 1 + n) % n], b = pts[(i + 1) % n], tx = (b[0] - a[0]) / 6 * tension, ty = (b[1] - a[1]) / 6 * tension; return [p[0], p[1], p[0] - tx, p[1] - ty, p[0] + tx, p[1] + ty]; });
}
const K = .5523;
function ellN(w, h) { const kx = K * w / 2, ky = K * h / 2; return [{ c: true, n: [[w / 2, 0, w / 2 - kx, 0, w / 2 + kx, 0], [w, h / 2, w, h / 2 - ky, w, h / 2 + ky], [w / 2, h, w / 2 + kx, h, w / 2 - kx, h], [0, h / 2, 0, h / 2 + ky, 0, h / 2 - ky]] }]; }
function rectN(w, h, r = 0) {
  r = Math.min(r, w / 2, h / 2); if (r <= 0) return [{ c: true, n: [corner(0, 0), corner(w, 0), corner(w, h), corner(0, h)] }];
  const k = K * r;
  return [{ c: true, n: [[r, 0, r - k, 0, r, 0], [w - r, 0, w - r, 0, w - r + k, 0], [w, r, w, r - k, w, r], [w, h - r, w, h - r, w, h - r + k], [w - r, h, w - r + k, h, w - r, h], [r, h, r, h, r - k, h], [0, h - r, 0, h - r + k, 0, h - r], [0, r, 0, r, 0, r - k]] }];
}
const polyN = pts => [{ c: true, n: pts.map(p => corner(p[0], p[1])) }];
function starPts(w, h, n, inner) { const o = []; for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + i * Math.PI / n, r = i % 2 ? inner : 1; o.push([w / 2 + Math.cos(a) * w / 2 * r, h / 2 + Math.sin(a) * h / 2 * r]); } return o; }
function regPts(w, h, n) { const o = []; for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / n; o.push([w / 2 + Math.cos(a) * w / 2, h / 2 + Math.sin(a) * h / 2]); } return o; }
const scaleN = (nodes, sx, sy) => nodes.map(n => n.map((v, i) => v * (i % 2 ? sy : sx)));
function presetSubs(kind, w, h, o = {}) {
  switch (kind) {
    case 'rect': return rectN(w, h, o.r || 0);
    case 'circle': case 'ellipse': return ellN(w, h);
    case 'tri': return polyN([[w / 2, 0], [w, h], [0, h]]);
    case 'star': return polyN(starPts(w, h, o.points || 5, o.inner ?? .45));
    case 'hex': return polyN(regPts(w, h, 6));
    case 'poly': return polyN(regPts(w, h, o.sides || 6));
    case 'arrow': return polyN([[0, h * .3], [w * .58, h * .3], [w * .58, 0], [w, h / 2], [w * .58, h], [w * .58, h * .7], [0, h * .7]]);
    case 'heart': return [{ c: true, n: scaleN([[50, 91, 80, 70, 20, 70], [0, 30, 0, 50, 0, 12], [28, 0, 13, 0, 38, 0], [50, 14, 46, 6, 54, 6], [72, 0, 62, 0, 87, 0], [100, 30, 100, 12, 100, 50]], w / 100, h / 91) }];
    case 'bubble': return [{ c: true, n: scaleN([[10, 0, 4.5, 0, 10, 0], [90, 0, 90, 0, 95.5, 0], [100, 10, 100, 4.5, 100, 10], [100, 60, 100, 60, 100, 65.5], [90, 70, 95.5, 70, 90, 70], corner(40, 70), corner(22, 90), corner(25, 70), [10, 70, 10, 70, 4.5, 70], [0, 60, 0, 65.5, 0, 60], [0, 10, 0, 10, 0, 4.5]], w / 100, h / 90) }];
    case 'blob': return [{ c: true, n: smoothClosed([[.5, .02], [.86, .14], [.99, .52], [.76, .93], [.33, .97], [.03, .66], [.1, .24]].map(p => [p[0] * w, p[1] * h]), 1.15) }];
    case 'arch': { const r = Math.min(w / 2, h), k = K * r; return [{ c: true, n: [corner(0, h), [0, r, 0, r, 0, r - k], [w / 2, 0, w / 2 - k, 0, w / 2 + k, 0], [w, r, w, r - k, w, r], corner(w, h)] }]; }
    case 'wave': { const pts = wavePts({ w, h, n: o.n || 2, amp: o.amp ?? .3, phase: o.phase || 0 }); return polyN(pts); }
  }
  return rectN(w, h);
}
function wavePts(el) {
  const { w, h } = el, n = el.n || 2, amp = clamp(el.amp ?? .35, .02, .5) * h, ph = (el.phase || 0) * Math.PI * 2, steps = Math.ceil(Math.max(32, n * 28)), o = [[0, h]];
  for (let i = 0; i <= steps; i++) { const t = i / steps; o.push([t * w, amp - Math.sin(ph + t * n * Math.PI * 2) * amp * .98]); }
  o.push([w, h]); return o;
}
const wavePath = el => 'M' + wavePts(el).map(p => `${r1(p[0])} ${r1(p[1])}`).join(' L') + 'Z';
const MASKS = [['none', 'Rechteck'], ['circle', 'Kreis'], ['arch', 'Bogen'], ['hex', 'Sechseck'], ['star', 'Stern'], ['heart', 'Herz'], ['blob', 'Blob'], ['bubble', 'Sprechblase'], ['brush', 'Pinselrand'], ['cloud', 'Wolke']];
const maskD = el => (el.mask === 'brush' || el.mask === 'cloud') ? roughD(el, el.mask) : subsD(presetSubs(el.mask, el.w, el.h, { points: 5, inner: .5 }));
function pathD(el) { const sx = el.w / (el.bw || el.w || 1), sy = el.h / (el.bh || el.h || 1); return subsD(el.subs || [], sx, sy); }

/* ===== Elemente ===== */
const DEFAULTS = {
  rect: { fill: 'ci:primary', r: 0, stroke: null, sw: 0 }, ellipse: { fill: 'ci:accent', stroke: null, sw: 0 }, tri: { fill: 'ci:secondary', stroke: null, sw: 0 },
  wave: { fill: 'ci:secondary', amp: .3, n: 2, phase: 0 },
  path: { fill: 'ci:primary', stroke: null, sw: 0, subs: [], bw: 100, bh: 100, rule: 'evenodd', cap: 'round' },
  text: { text: 'Text', font: 'ci:body', size: 48, weight: 400, italic: false, color: 'ci:dark', align: 'left', lh: 1.2, ls: 0, upper: false },
  image: { img: null, fit: 'cover', r: 0, mask: 'none', cz: 1, cx: 0, cy: 0 }
};
const TYPE_N = { rect: 'Rechteck', ellipse: 'Kreis', tri: 'Dreieck', wave: 'Welle', text: 'Text', image: 'Bild', path: 'Vektor' };
function mk(type, o = {}) {
  const el = Object.assign({ id: uid(), type, name: '', x: 0, y: 0, w: 200, h: 200, rot: 0, op: 1, hidden: false, locked: false }, JSON.parse(JSON.stringify(DEFAULTS[type])), o);
  fit(el);
  if (!el.name) el.name = type === 'text' ? String(el.text).split('\n')[0].slice(0, 28) : (el.img && String(el.img).startsWith('ci:logo') ? 'Logo' : TYPE_N[type]);
  return el;
}
function mkPreset(kind, x, y, w, h, o = {}) { const subs = presetSubs(kind, w, h, o); return mk('path', Object.assign({ x, y, w, h, bw: w, bh: h, subs, preset: kind }, o)); }
function logoEl(variant, x, y, h, maxW, o = {}) {
  const info = imgInfo(variant); let w;
  if (info && info.w) w = Math.min(maxW, h * info.w / info.h); else w = Math.min(maxW, textW(prof().short, h * .42, 800, 'ci:head') + h * .5);
  if (info && info.w && w < h * info.w / info.h) h = w * info.h / info.w;
  return mk('image', Object.assign({ img: variant, fit: 'contain', x, y, w: r1(w), h: r1(h), name: 'Logo', slot: 'logo' }, o));
}
const getK = (o, k) => k.split('.').reduce((a, p) => a == null ? a : a[p], o);
function setK(o, k, v) { const ps = k.split('.'); let a = o; for (let i = 0; i < ps.length - 1; i++) { if (a[ps[i]] == null || typeof a[ps[i]] !== 'object') a[ps[i]] = {}; a = a[ps[i]]; } a[ps[ps.length - 1]] = v; }

/* ===== Bildplatzierung, Filter ===== */
function imgPlace(el, iw, ih) {
  const cz = Math.max(1, el.cz || 1), cont = el.fit === 'contain';
  const s = (cont ? Math.min(el.w / iw, el.h / ih) : Math.max(el.w / iw, el.h / ih)) * cz, w = iw * s, h = ih * s;
  const fx = w - el.w, fy = h - el.h;
  return { x: -fx / 2 - (el.cx || 0) * Math.abs(fx) / 2, y: -fy / 2 - (el.cy || 0) * Math.abs(fy) / 2, w, h, s };
}
function cssFilter(el) {
  const f = el.fx; if (!f) return '';
  const o = [];
  if (f.b != null && f.b !== 100) o.push(`brightness(${f.b}%)`); if (f.c != null && f.c !== 100) o.push(`contrast(${f.c}%)`);
  if (f.s != null && f.s !== 100) o.push(`saturate(${f.s}%)`); if (f.gray) o.push(`grayscale(${f.gray}%)`); if (f.sepia) o.push(`sepia(${f.sepia}%)`);
  if (f.hue) o.push(`hue-rotate(${f.hue}deg)`); if (f.blur) o.push(`blur(${f.blur}px)`);
  return o.join(' ');
}
const imgNeedsRaster = el => (el.mask && el.mask !== 'none') || el.r > 0 || cssFilter(el) || (el.fade && el.fade.dir && el.fade.dir !== 'none') || (el.cz || 1) !== 1 || el.cx || el.cy || el.flipH || el.flipV || (elImg(el) || {}).svg;

/* ===== SVG-Rendering ===== */
function gradStops(el) { const g = el.grad; return [{ c: col(g.c1) || '#000000', a: g.a1 ?? 1, pos: 0 }, { c: col(g.c2) || '#ffffff', a: g.a2 ?? 1, pos: 1 }]; }
function gradDef(el, id) {
  const g = el.grad, st = gradStops(el).map(s => `<stop offset="${s.pos}" stop-color="${esc(s.c)}" stop-opacity="${s.a}"/>`).join('');
  if (g.type === 'radial') return `<radialGradient id="${id}" cx=".5" cy=".5" r=".5">${st}</radialGradient>`;
  const a = (g.angle || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
  return `<linearGradient id="${id}" x1="${r2(.5 - c / 2)}" y1="${r2(.5 - s / 2)}" x2="${r2(.5 + c / 2)}" y2="${r2(.5 + s / 2)}">${st}</linearGradient>`;
}
function shadowLocal(el) { // Schattenversatz im Seitenraum → lokal
  const a = -(el.rot || 0) * Math.PI / 180; let x = el.sh.x * Math.cos(a) - el.sh.y * Math.sin(a), y = el.sh.x * Math.sin(a) + el.sh.y * Math.cos(a);
  if (el.flipH) x = -x; if (el.flipV) y = -y; return [x, y];
}
function strokeAttr(el) {
  if (!(el.stroke && el.sw > 0)) return '';
  const dash = el.dash === 'dash' ? ` stroke-dasharray="${r1(el.sw * 3)} ${r1(el.sw * 2)}"` : el.dash === 'dot' ? ` stroke-dasharray="0.01 ${r1(el.sw * 2)}"` : '';
  return ` stroke="${esc(col(el.stroke))}" stroke-width="${el.sw}" stroke-linecap="${el.dash === 'dot' ? 'round' : (el.cap || 'round')}" stroke-linejoin="round"${dash}`;
}
function elInner(el, mode) {
  const gid = `gr_${el.id}_${mode[0]}`;
  const defs = [];
  let fill = col(el.fill) || 'none';
  if (el.grad && ['rect', 'ellipse', 'tri', 'wave', 'path'].includes(el.type)) { defs.push(gradDef(el, gid)); fill = `url(#${gid})`; }
  const st = strokeAttr(el), D = () => defs.length ? `<defs>${defs.join('')}</defs>` : '';
  switch (el.type) {
    case 'rect': return D() + `<rect width="${el.w}" height="${el.h}" rx="${Math.min(el.r || 0, el.w / 2, el.h / 2)}" fill="${esc(fill)}"${st}/>`;
    case 'ellipse': return D() + `<ellipse cx="${el.w / 2}" cy="${el.h / 2}" rx="${el.w / 2}" ry="${el.h / 2}" fill="${esc(fill)}"${st}/>`;
    case 'tri': return D() + `<polygon points="${el.w / 2},0 ${el.w},${el.h} 0,${el.h}" fill="${esc(fill)}"${st}/>`;
    case 'wave': return D() + `<path d="${wavePath(el)}" fill="${esc(fill)}"${st}/>`;
    case 'path': {
      const hit = mode === 'stage' ? `<rect width="${el.w}" height="${el.h}" fill="transparent"/>` : '';
      return D() + hit + `<path d="${pathD(el)}" fill="${esc(fill)}" fill-rule="${el.rule || 'evenodd'}"${st}/>`;
    }
    case 'text': {
      const L = layout(el), anchor = { left: 'start', center: 'middle', right: 'end' }[el.align] || 'start', ax = el.align === 'center' ? el.w / 2 : el.align === 'right' ? el.w : 0;
      const base = (L.lh - el.size) / 2 + el.size * .8;
      let pre = mode === 'stage' ? `<rect width="${el.w}" height="${el.h}" fill="transparent"/>` : '';
      if (el.hl && el.hl.c) {
        const pad = el.hl.pad ?? el.size * .25, rr = el.hl.r ?? el.size * .2;
        L.lines.forEach((ln, i) => { if (!ln) return; const w = L.meas(ln), x0 = el.align === 'center' ? (el.w - w) / 2 : el.align === 'right' ? el.w - w : 0; pre += `<rect x="${r1(x0 - pad)}" y="${r1(i * L.lh + (L.lh - el.size * 1.15) / 2 - pad * .35)}" width="${r1(w + pad * 2)}" height="${r1(el.size * 1.15 + pad * .7)}" rx="${r1(rr)}" fill="${esc(col(el.hl.c))}" fill-opacity="${el.hl.a ?? 1}"/>`; });
      }
      const ts = el.ts && el.ts.w > 0 ? ` stroke="${esc(col(el.ts.c))}" stroke-width="${el.ts.w * 2}" stroke-linejoin="round" paint-order="stroke"` : '';
      return pre + `<text font-family="${esc(fnt(el.font))}, sans-serif" font-size="${el.size}" font-weight="${el.weight}"${el.italic ? ' font-style="italic"' : ''} fill="${esc(col(el.color) || 'none')}"${ts} text-anchor="${anchor}" letter-spacing="${el.ls || 0}" xml:space="preserve">${L.lines.map((ln, i) => `<tspan x="${ax}" y="${r1(i * L.lh + base)}">${esc(ln) || ' '}</tspan>`).join('')}</text>`;
    }
    case 'image': {
      const info = elImg(el), src = info ? (mode === 'export' && info.data ? info.data : info.src) : null;
      if (!info && String(el.img).startsWith('ci:logo')) {
        const light = el.img === 'ci:logoLight', fs = Math.min(el.h * .42, el.w * .84 / Math.max(.01, textW(prof().short, 1, 800, 'ci:head')));
        return `<rect width="${el.w}" height="${el.h}" rx="${el.h * .18}" fill="${light ? '#ffffff' : esc(prof().colors.primary)}" fill-opacity="${light ? .16 : 1}"/><text x="${el.w / 2}" y="${el.h / 2 + fs * .35}" text-anchor="middle" font-family="${esc(prof().fontHead)}, sans-serif" font-weight="800" font-size="${fs}" fill="#ffffff">${esc(prof().short)}</text>`;
      }
      const cid = `cp_${el.id}_${mode[0]}`, mid = `mk_${el.id}_${mode[0]}`;
      const clipShape = el.mask && el.mask !== 'none' ? `<path d="${maskD(el)}"/>` : `<rect width="${el.w}" height="${el.h}" rx="${Math.min(el.r || 0, el.w / 2, el.h / 2)}"/>`;
      defs.push(`<clipPath id="${cid}">${clipShape}</clipPath>`);
      if (!src) {
        const body = mode === 'stage'
          ? `<rect width="${el.w}" height="${el.h}" fill="#cfd6de"/><rect x="6" y="6" width="${Math.max(0, el.w - 12)}" height="${Math.max(0, el.h - 12)}" fill="none" stroke="#8a97a6" stroke-width="3" stroke-dasharray="14 10"/><text x="${el.w / 2}" y="${el.h / 2}" text-anchor="middle" font-family="Inter, sans-serif" font-size="${clamp(Math.min(el.w, el.h) * .08, 10, 44)}" font-weight="700" fill="#5b6876">Foto hierher ziehen</text>`
          : `<rect width="${el.w}" height="${el.h}" fill="#cfd6de"/>`;
        return `<defs>${defs.join('')}</defs><g clip-path="url(#${cid})">${body}</g>`;
      }
      const pl = imgPlace(el, info.w || 1000, info.h || 1000), flt = cssFilter(el);
      let maskAttr = '';
      if (el.fade && el.fade.dir && el.fade.dir !== 'none') {
        const a = clamp(el.fade.amt ?? .5, .05, 1), d = el.fade.dir;
        const gi = `${mid}g`;
        const grad = d === 'edge' ? `<radialGradient id="${gi}" cx=".5" cy=".5" r=".55"><stop offset="${r2(1 - a)}" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>`
          : `<linearGradient id="${gi}" ${({ bottom: 'x1="0" y1="0" x2="0" y2="1"', top: 'x1="0" y1="1" x2="0" y2="0"', right: 'x1="0" y1="0" x2="1" y2="0"', left: 'x1="1" y1="0" x2="0" y2="0"' })[d]}><stop offset="${r2(1 - a)}" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>`;
        defs.push(grad, `<mask id="${mid}" maskUnits="userSpaceOnUse" x="0" y="0" width="${el.w}" height="${el.h}"><rect width="${el.w}" height="${el.h}" fill="url(#${gi})"/></mask>`);
        maskAttr = ` mask="url(#${mid})"`;
      }
      return `<defs>${defs.join('')}</defs><g clip-path="url(#${cid})"${maskAttr}><image href="${esc(src)}" x="${r1(pl.x)}" y="${r1(pl.y)}" width="${r1(pl.w)}" height="${r1(pl.h)}" preserveAspectRatio="none"${flt ? ` style="filter:${flt}"` : ''}/></g>`;
    }
  }
  return '';
}
const trAttr = el => `translate(${r1(el.x + el.w / 2)} ${r1(el.y + el.h / 2)}) rotate(${r1(el.rot || 0)})${el.flipH || el.flipV ? ` scale(${el.flipH ? -1 : 1} ${el.flipV ? -1 : 1})` : ''} translate(${r1(-el.w / 2)} ${r1(-el.h / 2)})`;
function elSvg(el, mode) {
  if (el.hidden) return mode === 'stage' ? `<g data-id="${el.id}" display="none"></g>` : '';
  const attr = mode === 'stage' ? `data-id="${el.id}" class="el${el.locked ? ' locked' : ''}"` : mode === 'export' ? `id="${esc((el.name || el.type).replace(/[^\wäöüÄÖÜß-]+/g, '_'))}_${el.id}"` : '';
  let extra = '', defs = '';
  if (el.sh) { const sid = `sh_${el.id}_${mode[0]}`, [dx, dy] = shadowLocal(el); defs = `<defs><filter id="${sid}" x="-60%" y="-60%" width="220%" height="220%" color-interpolation-filters="sRGB"><feDropShadow dx="${r1(dx)}" dy="${r1(dy)}" stdDeviation="${r1((el.sh.b || 0) / 2)}" flood-color="${esc(col(el.sh.c) || '#000')}" flood-opacity="${el.sh.a ?? .35}"/></filter></defs>`; extra += ` filter="url(#${sid})"`; }
  const style = el.blend && el.blend !== 'normal' ? ` style="mix-blend-mode:${el.blend}"` : '';
  return `${defs}<g ${attr} transform="${trAttr(el)}"${(el.op ?? 1) < 1 ? ` opacity="${el.op}"` : ''}${extra}${style}>${elInner(el, mode)}</g>`;
}
function pageSvg(pg, mode, b = 0) {
  const bg = col(pg.bg);
  return (bg ? `<rect ${mode === 'stage' ? 'id="pgbg" ' : ''}x="${-b}" y="${-b}" width="${S.doc.w + 2 * b}" height="${S.doc.h + 2 * b}" fill="${esc(bg)}"/>` : (mode === 'stage' ? `<rect id="pgbg" x="${-b}" y="${-b}" width="${S.doc.w + 2 * b}" height="${S.doc.h + 2 * b}" fill="transparent"/>` : '')) + pg.els.map(e => elSvg(e, mode)).join('');
}

/* ===== Bühne ===== */
const stage = $('#stage'), wrap = $('#wrap');
function computeScale(b) {
  const d = S.doc; if (S.zoom) return S.zoom;
  const r = wrap.getBoundingClientRect(); const narrow = innerWidth <= 1000;
  const aw = Math.max(160, r.width - 64), ah = Math.max(160, (narrow ? innerHeight * .55 : r.height) - 190);
  return Math.min(aw / (d.w + 2 * b), ah / (d.h + 2 * b));
}
function renderStage() {
  const d = S.doc, pg = page(), b = isPrint() && d.print.guides !== false ? bleedPx() : 0; S.b = b;
  S.scale = computeScale(b);
  stage.setAttribute('viewBox', `${-b} ${-b} ${d.w + 2 * b} ${d.h + 2 * b}`);
  stage.setAttribute('width', Math.round((d.w + 2 * b) * S.scale)); stage.setAttribute('height', Math.round((d.h + 2 * b) * S.scale));
  stage.classList.toggle('transp', !col(pg.bg));
  let over = '';
  if (b) {
    const k = 1 / S.scale, sf = d.print.safe * PXMM;
    over = `<g pointer-events="none"><path d="M${-b} ${-b}H${d.w + b}V${d.h + b}H${-b}Z M0 0V${d.h}H${d.w}V0Z" fill="#ffffff" fill-opacity=".5" fill-rule="evenodd"/>
      <rect x="0" y="0" width="${d.w}" height="${d.h}" fill="none" stroke="#E5007D" stroke-width="${1.2 * k}"/>
      <rect x="${sf}" y="${sf}" width="${Math.max(0, d.w - 2 * sf)}" height="${Math.max(0, d.h - 2 * sf)}" fill="none" stroke="#00A3E0" stroke-width="${k}" stroke-dasharray="${6 * k} ${4 * k}"/></g>`;
  }
  if (pg.folds) { const k = 1 / S.scale; over += `<g pointer-events="none">${pg.folds.map(f => `<line x1="${f * d.w}" y1="${-b}" x2="${f * d.w}" y2="${d.h + b}" stroke="#16A34A" stroke-width="${1.4 * k}" stroke-dasharray="${10 * k} ${6 * k}"/><text x="${f * d.w + 6 * k}" y="${d.h + b - 8 * k}" font-size="${12 * k}" font-family="Inter,sans-serif" fill="#16A34A">Falz</text>`).join('')}${(pg.flabels || []).map((t, i) => { const xs = [0, ...pg.folds, 1]; return `<text x="${(xs[i] + xs[i + 1]) / 2 * d.w}" y="${-b + 16 * k}" font-size="${12 * k}" font-family="Inter,sans-serif" fill="#16A34A" text-anchor="middle">${esc(t)}</text>`; }).join('')}</g>`; }
  stage.innerHTML = pageSvg(pg, 'stage', b) + over + '<g id="guides" pointer-events="none"></g><g id="ui"></g>';
  drawUI(); $('#zoomV') && ($('#zoomV').textContent = Math.round(S.scale * 100) + ' %');
}
function updateNode(el) { const g = stage.querySelector(`[data-id="${el.id}"]`); if (!g) return renderStage(); if (el.sh) return renderStage(); g.outerHTML = elSvg(el, 'stage'); }
function setTr(el) { const g = stage.querySelector(`[data-id="${el.id}"]`); if (g) g.setAttribute('transform', trAttr(el)); }
function elBox(el) { // achsparallele Hülle
  const a = (el.rot || 0) * Math.PI / 180, c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a)), w = el.w * c + el.h * s, h = el.w * s + el.h * c, cx = el.x + el.w / 2, cy = el.y + el.h / 2;
  return { x0: cx - w / 2, y0: cy - h / 2, x1: cx + w / 2, y1: cy + h / 2 };
}
function selBox(list = sels()) { if (!list.length) return null; const bs = list.map(elBox); return { x0: Math.min(...bs.map(b => b.x0)), y0: Math.min(...bs.map(b => b.y0)), x1: Math.max(...bs.map(b => b.x1)), y1: Math.max(...bs.map(b => b.y1)) }; }
function l2d(el, lx, ly) { // lokale Box-Koordinate → Seite
  let x = lx - el.w / 2, y = ly - el.h / 2; if (el.flipH) x = -x; if (el.flipV) y = -y;
  const a = (el.rot || 0) * Math.PI / 180; return { x: el.x + el.w / 2 + x * Math.cos(a) - y * Math.sin(a), y: el.y + el.h / 2 + x * Math.sin(a) + y * Math.cos(a) };
}
function d2l(el, px, py) {
  const a = -(el.rot || 0) * Math.PI / 180, dx = px - (el.x + el.w / 2), dy = py - (el.y + el.h / 2);
  let x = dx * Math.cos(a) - dy * Math.sin(a), y = dx * Math.sin(a) + dy * Math.cos(a); if (el.flipH) x = -x; if (el.flipV) y = -y;
  return { x: x + el.w / 2, y: y + el.h / 2 };
}
function drawUI() {
  const ui = stage.querySelector('#ui'); if (!ui) return; const k = 1 / S.scale; let h = '';
  const list = sels().filter(e => !e.hidden);
  if (S.tool === 'node' && selEl() && selEl().type === 'path') h += nodeUI(selEl(), k);
  else if (list.length === 1) {
    const el = list[0], w = el.w, hh = el.h, hs = 6.5 * k;
    const pts = [['nw', -1, -1], ['n', 0, -1], ['ne', 1, -1], ['e', 1, 0], ['se', 1, 1], ['s', 0, 1], ['sw', -1, 1], ['w', -1, 0]].filter(p => !(el.type === 'text' && (p[0] === 'n' || p[0] === 's')));
    const cur = { nw: 'nwse-resize', se: 'nwse-resize', ne: 'nesw-resize', sw: 'nesw-resize', n: 'ns-resize', s: 'ns-resize', e: 'ew-resize', w: 'ew-resize' };
    h += `<g transform="translate(${el.x + w / 2} ${el.y + hh / 2}) rotate(${el.rot || 0})">
      <rect x="${-w / 2}" y="${-hh / 2}" width="${w}" height="${hh}" fill="none" stroke="#7C5CFF" stroke-width="${2 * k}" pointer-events="none"/>
      ${el.locked ? '' : `<line x1="0" y1="${-hh / 2}" x2="0" y2="${-hh / 2 - 34 * k}" stroke="#7C5CFF" stroke-width="${1.5 * k}"/>
      <circle data-h="rot" cx="0" cy="${-hh / 2 - 34 * k}" r="${9 * k}" fill="#7C5CFF" stroke="#fff" stroke-width="${2 * k}" style="cursor:grab"/>
      ${pts.map(p => `<rect data-h="${p[0]}" x="${p[1] * w / 2 - hs}" y="${p[2] * hh / 2 - hs}" width="${hs * 2}" height="${hs * 2}" rx="${(p[1] && p[2]) ? hs : 2 * k}" fill="#fff" stroke="#7C5CFF" stroke-width="${2 * k}" style="cursor:${cur[p[0]]}"/>`).join('')}`}</g>`;
  } else if (list.length > 1) {
    const b = selBox(list), hs = 6.5 * k;
    h += list.map(el => `<g transform="translate(${el.x + el.w / 2} ${el.y + el.h / 2}) rotate(${el.rot || 0})"><rect x="${-el.w / 2}" y="${-el.h / 2}" width="${el.w}" height="${el.h}" fill="none" stroke="#7C5CFF" stroke-opacity=".5" stroke-width="${k}"/></g>`).join('');
    h += `<rect x="${b.x0}" y="${b.y0}" width="${b.x1 - b.x0}" height="${b.y1 - b.y0}" fill="none" stroke="#7C5CFF" stroke-width="${1.5 * k}" stroke-dasharray="${6 * k} ${4 * k}" pointer-events="none"/>`;
    h += [['nw', b.x0, b.y0], ['ne', b.x1, b.y0], ['se', b.x1, b.y1], ['sw', b.x0, b.y1]].map(p => `<rect data-h="${p[0]}" data-multi="1" x="${p[1] - hs}" y="${p[2] - hs}" width="${hs * 2}" height="${hs * 2}" rx="${hs}" fill="#fff" stroke="#7C5CFF" stroke-width="${2 * k}"/>`).join('');
  }
  if (S.marq) { const m = S.marq; h += `<rect x="${Math.min(m.x0, m.x1)}" y="${Math.min(m.y0, m.y1)}" width="${Math.abs(m.x1 - m.x0)}" height="${Math.abs(m.y1 - m.y0)}" fill="#7C5CFF" fill-opacity=".08" stroke="#7C5CFF" stroke-width="${k}" pointer-events="none"/>`; }
  if (S.pen && S.pen.n.length) {
    const n = S.pen.n; h += `<path d="${subsD([{ c: false, n }])}" fill="none" stroke="#7C5CFF" stroke-width="${2 * k}"/>`;
    if (S.pen.hover && !S.pen.down) { const l = n[n.length - 1]; h += `<line x1="${l[0]}" y1="${l[1]}" x2="${S.pen.hover.x}" y2="${S.pen.hover.y}" stroke="#7C5CFF" stroke-width="${k}" stroke-dasharray="${4 * k} ${3 * k}"/>`; }
    n.forEach((p, i) => { h += `<rect x="${p[0] - 5 * k}" y="${p[1] - 5 * k}" width="${10 * k}" height="${10 * k}" fill="${i === 0 ? '#7C5CFF' : '#fff'}" stroke="#7C5CFF" stroke-width="${1.5 * k}"/>`; });
    const l = n[n.length - 1]; if (l[4] !== l[0] || l[5] !== l[1]) h += `<line x1="${l[2]}" y1="${l[3]}" x2="${l[4]}" y2="${l[5]}" stroke="#7C5CFF" stroke-width="${k}"/><circle cx="${l[4]}" cy="${l[5]}" r="${4 * k}" fill="#7C5CFF"/><circle cx="${l[2]}" cy="${l[3]}" r="${4 * k}" fill="#7C5CFF"/>`;
  }
  if (S.pencil && S.pencil.length > 1) h += `<polyline points="${S.pencil.map(p => p.join(',')).join(' ')}" fill="none" stroke="#7C5CFF" stroke-width="${2 * k}"/>`;
  ui.innerHTML = h;
  try { placeCtx(); } catch (e) { }
}
function nodeUI(el, k) {
  const sx = el.w / (el.bw || el.w), sy = el.h / (el.bh || el.h); let h = '';
  const P = (x, y) => l2d(el, x * sx, y * sy), many = el.subs.reduce((s, x) => s + x.n.length, 0) > 160;
  h += `<path d="${subsD(el.subs.map(s => ({ c: s.c, n: s.n.map(n => { const a = P(n[0], n[1]), b = P(n[2], n[3]), c = P(n[4], n[5]); return [a.x, a.y, b.x, b.y, c.x, c.y]; }) })))}" fill="none" stroke="#7C5CFF" stroke-width="${1.2 * k}" pointer-events="none"/>`;
  el.subs.forEach((s, si) => s.n.forEach((n, ni) => {
    const p = P(n[0], n[1]), on = S.nodeSel && S.nodeSel.si === si && S.nodeSel.ni === ni;
    if (on || !many) for (const [part, ix] of [['in', 2], ['out', 4]]) { if (n[ix] === n[0] && n[ix + 1] === n[1]) continue; const q = P(n[ix], n[ix + 1]); h += `<line x1="${p.x}" y1="${p.y}" x2="${q.x}" y2="${q.y}" stroke="#7C5CFF" stroke-width="${k}" pointer-events="none"/><circle data-nh="${si}:${ni}:${part}" cx="${q.x}" cy="${q.y}" r="${4.5 * k}" fill="#7C5CFF"/>`; }
    const sm = !(n[2] === n[0] && n[3] === n[1] && n[4] === n[0] && n[5] === n[1]);
    h += sm ? `<circle data-nn="${si}:${ni}" cx="${p.x}" cy="${p.y}" r="${5.5 * k}" fill="${on ? '#7C5CFF' : '#fff'}" stroke="#7C5CFF" stroke-width="${1.5 * k}"/>` : `<rect data-nn="${si}:${ni}" x="${p.x - 5 * k}" y="${p.y - 5 * k}" width="${10 * k}" height="${10 * k}" fill="${on ? '#7C5CFF' : '#fff'}" stroke="#7C5CFF" stroke-width="${1.5 * k}"/>`;
  }));
  return h;
}
function drawGuides(gs) { const g = stage.querySelector('#guides'); if (!g) return; const k = 1 / S.scale, b = S.b || 0; g.innerHTML = gs.map(v => v.x != null ? `<line x1="${v.x}" y1="${-b}" x2="${v.x}" y2="${S.doc.h + b}" stroke="#FF3D8B" stroke-width="${1.2 * k}"/>` : `<line x1="${-b}" y1="${v.y}" x2="${S.doc.w + b}" y2="${v.y}" stroke="#FF3D8B" stroke-width="${1.2 * k}"/>`).join(''); }

/* ===== Verlauf ===== */
function snapshot() { return JSON.stringify({ doc: S.doc, pg: S.pg }); }
function commit() {
  const s = snapshot(); if (H.stack[H.i] === s) return;
  H.stack = H.stack.slice(0, H.i + 1); H.stack.push(s); if (H.stack.length > 80) H.stack.shift(); H.i = H.stack.length - 1;
  syncSlots(); autosave(); renderLayers(); updUndo(); renderPages(); pipCache = null;
}
function restore(i) { H.i = i; const o = JSON.parse(H.stack[i]); S.doc = o.doc; S.pg = clamp(o.pg, 0, S.doc.pages.length - 1); S.sel = S.sel.filter(id => byId(id)); renderAll(); updUndo(); autosave(); }
const undo = () => H.i > 0 && restore(H.i - 1), redo = () => H.i < H.stack.length - 1 && restore(H.i + 1);
function updUndo() { $('#undo').disabled = H.i <= 0; $('#redo').disabled = H.i >= H.stack.length - 1; }
function syncSlots() {
  for (const el of els()) {
    if (!el.slot || el.slot === 'logo') continue;
    if (/^(photo|sp\d)/.test(el.slot)) { S.slots[el.slot] = el.img; continue; }
    if (el.qr) { S.slots[el.slot] = el.qr; continue; }
    if (el.dflt != null && el.text === el.dflt) continue;
    let t = String(el.text ?? '');
    if (el.slot === 'points') t = t.split('\n').map(l => l.replace(/^—\s*/, '')).join('\n');
    else if (el.prefix && t.startsWith(el.prefix)) t = t.slice(el.prefix.length);
    S.slots[el.slot] = t;
  }
}
function renderAll() { renderStage(); renderLayers(); renderProps(); renderPages(); renderTools(); }

/* ===== Auswahl ===== */
function groupOf(id) { const el = byId(id); return el && el.gid ? els().filter(e => e.gid === el.gid).map(e => e.id) : [id]; }
function select(ids, add) {
  ids = (Array.isArray(ids) ? ids : ids ? [ids] : []);
  if (add) { const set = new Set(S.sel); const all = ids.every(i => set.has(i)); ids.forEach(i => all ? set.delete(i) : set.add(i)); S.sel = [...set]; } else S.sel = ids;
  S.nodeSel = null; drawUI(); renderLayers(); renderProps();
}
function toDoc(e) { const r = stage.getBoundingClientRect(), b = S.b || 0; return { x: (e.clientX - r.left) / S.scale - b, y: (e.clientY - r.top) / S.scale - b }; }
let drag = null, pipCache = null;
function snapLines(excl) {
  const W = S.doc.w, Hh = S.doc.h, xs = [0, W / 2, W], ys = [0, Hh / 2, Hh];
  if (isPrint()) { const sf = S.doc.print.safe * PXMM; xs.push(sf, W - sf); ys.push(sf, Hh - sf); }
  for (const e of els()) { if (excl.has(e.id) || e.hidden) continue; const b = elBox(e); xs.push(b.x0, (b.x0 + b.x1) / 2, b.x1); ys.push(b.y0, (b.y0 + b.y1) / 2, b.y1); }
  return { xs, ys };
}
stage.addEventListener('pointerdown', e => {
  if (e.button > 0) return;
  const p = toDoc(e); stage.setPointerCapture(e.pointerId);
  if (S.tool === 'pen') return penDown(p, e);
  if (S.tool === 'pencil') { S.pencil = [[p.x, p.y]]; drag = { mode: 'pencil' }; return; }
  if (S.tool === 'pipette') return pipette(p);
  if (S.tool === 'text') { const u = unitU(); const t = mk('text', { text: 'Neuer Text', font: 'ci:body', size: r1(48 * u), color: 'ci:dark', x: r1(p.x), y: r1(p.y), w: r1(Math.min(S.doc.w * .6, 600 * u)) }); addEl(t); setTool('select'); setTimeout(() => { const ta = $('#props textarea[data-k="text"]'); if (ta) { ta.focus(); ta.select(); } }, 30); return; }
  if (S.tool === 'node') {
    const el = selEl(), nn = e.target.closest('[data-nn]'), nh = e.target.closest('[data-nh]');
    if (el && el.type === 'path' && (nn || nh)) {
      const [si, ni, part] = (nn ? nn.dataset.nn : nh.dataset.nh).split(':'); S.nodeSel = { si: +si, ni: +ni };
      const n = el.subs[si].n[ni]; drag = { mode: 'node', id: el.id, si: +si, ni: +ni, part: part || 'p', o: n.slice(), moved: false, smooth: isSmooth(n) }; drawUI(); renderProps(); return;
    }
    const g = e.target.closest('[data-id]'); const t = g && byId(g.dataset.id);
    if (t && t.type === 'path') { select(t.id); return; }
    if (t) { select(t.id); toast('Knoten gibt es nur bei Vektorpfaden – Form rechts „In Pfad umwandeln“'); return; }
    select([]); return;
  }
  // Auswahlwerkzeug
  const hEl = e.target.closest('[data-h]');
  if (hEl) {
    if (hEl.dataset.multi) { const list = sels(); drag = { mode: 'mscale', h: hEl.dataset.h, b: selBox(list), o: list.map(x => ({ ...x })), moved: false }; return; }
    const el = selEl(); if (el && !el.locked) { drag = { mode: hEl.dataset.h === 'rot' ? 'rot' : 'resize', h: hEl.dataset.h, id: el.id, o: { ...el }, start: p, moved: false }; return; }
  }
  const g = e.target.closest('[data-id]');
  if (g) {
    const t = byId(g.dataset.id);
    if (t && !t.locked) {
      const ids = e.altKey ? [t.id] : groupOf(t.id);
      if (e.shiftKey) select(ids, true); else if (!S.sel.includes(t.id)) select(ids);
      const list = sels().filter(x => !x.locked);
      drag = { mode: 'move', start: p, o: list.map(x => ({ id: x.id, x: x.x, y: x.y })), b: selBox(list), moved: false, excl: new Set(list.map(x => x.id)) };
      drag.lines = snapLines(drag.excl); return;
    }
  }
  S.marq = { x0: p.x, y0: p.y, x1: p.x, y1: p.y, add: e.shiftKey }; drag = { mode: 'marq' };
});
stage.addEventListener('dblclick', e => {
  if (S.tool === 'pen') { penFinish(false); return; }
  if (S.tool === 'node') { const nn = e.target.closest('[data-nn]'); const el = selEl(); if (nn && el) { const [si, ni] = nn.dataset.nn.split(':').map(Number); toggleSmooth(el, si, ni); } return; }
  const g = e.target.closest('[data-id]'); const el = g && byId(g.dataset.id); if (!el) return;
  if (el.type === 'text') { select(el.id); const t = $('#props textarea[data-k="text"]'); if (t) { t.focus(); t.select(); } }
  else if (el.type === 'image' && !String(el.img || '').startsWith('ci:')) pickImage(el.id);
  else if (el.type === 'path') { select(el.id); setTool('node'); }
});
stage.addEventListener('pointermove', e => {
  const p = toDoc(e);
  if (S.tool === 'pen' && S.pen) { if (S.pen.down) { const n = S.pen.n[S.pen.n.length - 1]; n[4] = p.x; n[5] = p.y; n[2] = 2 * n[0] - p.x; n[3] = 2 * n[1] - p.y; } else S.pen.hover = p; drawUI(); return; }
  if (!drag) return; drag.moved = true;
  if (drag.mode === 'pencil') { const l = S.pencil[S.pencil.length - 1]; if (Math.hypot(p.x - l[0], p.y - l[1]) > 1.2 / S.scale) S.pencil.push([p.x, p.y]); drawUI(); return; }
  if (drag.mode === 'marq') { S.marq.x1 = p.x; S.marq.y1 = p.y; drawUI(); return; }
  if (drag.mode === 'node') return nodeDrag(p);
  if (drag.mode === 'move') {
    let dx = p.x - drag.start.x, dy = p.y - drag.start.y; const th = 7 / S.scale, gs = [];
    if (!e.altKey) {
      const b = drag.b, bx = [b.x0 + dx, (b.x0 + b.x1) / 2 + dx, b.x1 + dx], by = [b.y0 + dy, (b.y0 + b.y1) / 2 + dy, b.y1 + dy];
      let best = null; for (const v of drag.lines.xs) for (const c of bx) { const d = v - c; if (Math.abs(d) < th && (!best || Math.abs(d) < Math.abs(best.d))) best = { d, v }; } if (best) { dx += best.d; gs.push({ x: best.v }); }
      best = null; for (const v of drag.lines.ys) for (const c of by) { const d = v - c; if (Math.abs(d) < th && (!best || Math.abs(d) < Math.abs(best.d))) best = { d, v }; } if (best) { dy += best.d; gs.push({ y: best.v }); }
    }
    for (const o of drag.o) { const el = byId(o.id); el.x = r1(o.x + dx); el.y = r1(o.y + dy); setTr(el); }
    drawGuides(gs); drawUI(); return;
  }
  if (drag.mode === 'rot') {
    const el = byId(drag.id), cx = el.x + el.w / 2, cy = el.y + el.h / 2; let a = Math.atan2(p.y - cy, p.x - cx) * 180 / Math.PI + 90;
    if (e.shiftKey) a = Math.round(a / 15) * 15; else { const s = Math.round(a / 45) * 45; if (Math.abs(a - s) < 4) a = s; }
    el.rot = Math.round((((a + 180) % 360 + 360) % 360 - 180) * 10) / 10; setTr(el); drawUI(); syncPropsNums(el); return;
  }
  if (drag.mode === 'resize') { const el = byId(drag.id); resizeTo(el, drag, p, e.shiftKey); drawUI(); syncPropsNums(el); return; }
  if (drag.mode === 'mscale') {
    const b = drag.b, ax = drag.h.includes('w') ? b.x1 : b.x0, ay = drag.h.includes('n') ? b.y1 : b.y0;
    const s = Math.max(.05, Math.max(Math.abs(p.x - ax) / (b.x1 - b.x0), Math.abs(p.y - ay) / (b.y1 - b.y0)));
    for (const o of drag.o) { const el = byId(o.id); const cx = ax + (o.x + o.w / 2 - ax) * s, cy = ay + (o.y + o.h / 2 - ay) * s; el.w = r1(o.w * s); el.h = r1(o.h * s); if (el.type === 'text') { el.size = r1(o.size * s); if (el.fitOne) el.size0 = (o.size0 ?? o.size) * s; fit(el); } if (o.sw) el.sw = r1(o.sw * s); el.x = r1(cx - el.w / 2); el.y = r1(cy - el.h / 2); updateNode(el); }
    drawUI();
  }
});
function resizeTo(el, d, p, shift) {
  const o = d.o, h = d.h, hx = h.includes('e') ? 1 : h.includes('w') ? -1 : 0, hy0 = h.includes('s') ? 1 : h.includes('n') ? -1 : 0;
  const isText = el.type === 'text', hy = isText && !hy0 ? 1 : hy0;
  const a = (o.rot || 0) * Math.PI / 180, cos = Math.cos(a), sin = Math.sin(a);
  const c0 = { x: o.x + o.w / 2, y: o.y + o.h / 2 }, ax = -hx * o.w / 2, ay = -hy * o.h / 2;
  const A = { x: c0.x + ax * cos - ay * sin, y: c0.y + ax * sin + ay * cos };
  const dx = p.x - A.x, dy = p.y - A.y, lx = dx * cos + dy * sin, ly = -dx * sin + dy * cos;
  let w = o.w, hh = o.h;
  if (hx) w = Math.max(4, hx * lx); if (hy0) hh = Math.max(4, hy0 * ly);
  const keepAspect = (isText || el.type === 'image' || el.type === 'path') ? !shift : shift;
  if (hx && hy0 && keepAspect) { const s = Math.max(w / o.w, hh / o.h); w = o.w * s; hh = o.h * s; if (isText) { el.size = Math.max(2, Math.round(o.size * s * 10) / 10); if (el.fitOne) el.size0 = (o.size0 ?? o.size) * s; } }
  el.w = r1(w); if (isText) fit(el); else el.h = r1(hh);
  const nx = hx * el.w / 2, ny = hy * el.h / 2, c = { x: A.x + nx * cos - ny * sin, y: A.y + nx * sin + ny * cos };
  el.x = r1(c.x - el.w / 2); el.y = r1(c.y - el.h / 2);
  updateNode(el);
}
function endDrag() {
  if (!drag) return; const d = drag; drag = null; drawGuides([]);
  if (d.mode === 'pencil') { pencilFinish(); return; }
  if (d.mode === 'marq') {
    const m = S.marq; S.marq = null; const x0 = Math.min(m.x0, m.x1), x1 = Math.max(m.x0, m.x1), y0 = Math.min(m.y0, m.y1), y1 = Math.max(m.y0, m.y1);
    if (x1 - x0 < 3 / S.scale && y1 - y0 < 3 / S.scale) { if (!m.add) select([]); else drawUI(); return; }
    const ids = els().filter(e => !e.hidden && !e.locked).filter(e => { const b = elBox(e); return b.x0 >= x0 && b.x1 <= x1 && b.y0 >= y0 && b.y1 <= y1; }).map(e => e.id);
    select(ids, m.add); return;
  }
  if (d.mode === 'node' && d.moved) { const el = byId(d.id); normalizePath(el); renderStage(); commit(); renderProps(); return; }
  if (d.moved) { if (d.mode === 'rot' || d.mode === 'mscale') renderStage(); commit(); renderProps(); }
}
stage.addEventListener('pointerup', e => { if (S.tool === 'pen' && S.pen) { S.pen.down = false; drawUI(); return; } endDrag(); });
stage.addEventListener('pointercancel', endDrag);
wrap.addEventListener('pointerdown', e => { if (e.target === wrap || e.target.classList.contains('stagepad')) { if (S.tool === 'pen' && S.pen) return; select([]); } });

/* ===== Zeichenstift ===== */
function penDown(p, e) {
  if (!S.pen) S.pen = { n: [], down: false };
  const n = S.pen.n, k = 1 / S.scale;
  if (n.length >= 2 && Math.hypot(p.x - n[0][0], p.y - n[0][1]) < 9 * k) { penFinish(true); return; }
  if (n.length && Math.hypot(p.x - n[n.length - 1][0], p.y - n[n.length - 1][1]) < 2 * k) return;
  n.push([p.x, p.y, p.x, p.y, p.x, p.y]); S.pen.down = true; drawUI();
}
function penFinish(closed) {
  const pen = S.pen; S.pen = null; if (!pen || pen.n.length < 2) { drawUI(); return; }
  const u = unitU();
  finishPath([{ c: closed, n: pen.n }], closed ? { fill: 'ci:primary', stroke: null, sw: 0 } : { fill: null, stroke: 'ci:dark', sw: r1(Math.max(1, 6 * u)), cap: 'round' }, 'Zeichenstift-Pfad');
}
function pencilFinish() {
  const pts = S.pencil; S.pencil = null; if (!pts || pts.length < 3) { drawUI(); return; }
  const k = 1 / S.scale, closed = pts.length > 8 && Math.hypot(pts[0][0] - pts[pts.length - 1][0], pts[0][1] - pts[pts.length - 1][1]) < 14 * k;
  let simp = OeffiTrace.rdp(pts, 1.6 * k); if (closed && simp.length > 3) simp = simp.slice(0, -1);
  const nodes = OeffiTrace.toNodes(simp, closed, 70, true), u = unitU();
  finishPath([{ c: closed, n: nodes }], closed ? { fill: 'ci:secondary', stroke: null, sw: 0 } : { fill: null, stroke: 'ci:primary', sw: r1(Math.max(1, 8 * u)), cap: 'round' }, 'Freihand');
}
function finishPath(subsDoc, style, name) {
  const b = subsBBox(subsDoc), w = Math.max(1, b.x1 - b.x0), h = Math.max(1, b.y1 - b.y0);
  const subs = subsDoc.map(s => ({ c: s.c, n: s.n.map(n => n.map((v, i) => r2(v - (i % 2 ? b.y0 : b.x0)))) }));
  const el = mk('path', Object.assign({ x: r1(b.x0), y: r1(b.y0), w: r1(w), h: r1(h), bw: w, bh: h, subs, name }, style));
  addEl(el); drawUI();
}
function normalizePath(el) {
  if (!el || el.type !== 'path' || (el.rot % 360) || el.flipH || el.flipV) return;
  const sx = el.w / (el.bw || el.w), sy = el.h / (el.bh || el.h), b = subsBBox(el.subs);
  const bw = Math.max(.5, b.x1 - b.x0), bh = Math.max(.5, b.y1 - b.y0);
  el.subs = el.subs.map(s => ({ c: s.c, n: s.n.map(n => n.map((v, i) => r2(v - (i % 2 ? b.y0 : b.x0)))) }));
  el.x = r1(el.x + b.x0 * sx); el.y = r1(el.y + b.y0 * sy); el.w = r1(bw * sx); el.h = r1(bh * sy); el.bw = bw; el.bh = bh;
}
const isSmooth = n => !(n[2] === n[0] && n[3] === n[1]) && !(n[4] === n[0] && n[5] === n[1]) && Math.abs((n[0] - n[2]) * (n[5] - n[1]) - (n[1] - n[3]) * (n[4] - n[0])) < 1e-3 * (Math.hypot(n[0] - n[2], n[1] - n[3]) * Math.hypot(n[4] - n[0], n[5] - n[1]) + 1e-9) * 50;
function nodeDrag(p) {
  const el = byId(drag.id); if (!el) return; const sx = el.w / (el.bw || el.w), sy = el.h / (el.bh || el.h);
  const l = d2l(el, p.x, p.y), x = l.x / sx, y = l.y / sy, n = el.subs[drag.si].n[drag.ni], o = drag.o;
  if (drag.part === 'p') { const dx = x - o[0], dy = y - o[1]; for (let i = 0; i < 6; i++) n[i] = r2(o[i] + (i % 2 ? dy : dx)); }
  else {
    const ix = drag.part === 'in' ? 2 : 4, ox = drag.part === 'in' ? 4 : 2; n[ix] = r2(x); n[ix + 1] = r2(y);
    if (drag.smooth) { const L = Math.hypot(o[ox] - o[0], o[ox + 1] - o[1]), vx = n[0] - x, vy = n[1] - y, vl = Math.hypot(vx, vy) || 1; n[ox] = r2(n[0] + vx / vl * L); n[ox + 1] = r2(n[1] + vy / vl * L); }
  }
  updateNode(el); drawUI();
}
function toggleSmooth(el, si, ni) {
  const s = el.subs[si], n = s.n[ni], N = s.n.length;
  if (n[2] === n[0] && n[3] === n[1] && n[4] === n[0] && n[5] === n[1]) {
    const a = s.n[(ni - 1 + N) % N], b = s.n[(ni + 1) % N], tx = (b[0] - a[0]) / 6, ty = (b[1] - a[1]) / 6; n[2] = n[0] - tx; n[3] = n[1] - ty; n[4] = n[0] + tx; n[5] = n[1] + ty;
  } else { n[2] = n[4] = n[0]; n[3] = n[5] = n[1]; }
  normalizePath(el); renderStage(); commit();
}
function deleteNode() {
  const el = selEl(); if (!el || !S.nodeSel) return; const s = el.subs[S.nodeSel.si];
  if (s.n.length > 2) s.n.splice(S.nodeSel.ni, 1); else el.subs.splice(S.nodeSel.si, 1);
  S.nodeSel = null; if (!el.subs.length) { delSel(); return; } normalizePath(el); renderStage(); commit(); renderProps();
}
function insertNode() {
  const el = selEl(); if (!el || el.type !== 'path') return; const ns = S.nodeSel || { si: 0, ni: 0 }, s = el.subs[ns.si], N = s.n.length;
  if (!s.c && ns.ni >= N - 1) { toast('Wähle einen Knoten vor dem gewünschten Abschnitt'); return; }
  const a = s.n[ns.ni], b = s.n[(ns.ni + 1) % N], L = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  const p0 = [a[0], a[1]], p1 = [a[4], a[5]], p2 = [b[2], b[3]], p3 = [b[0], b[1]], q0 = L(p0, p1, .5), q1 = L(p1, p2, .5), q2 = L(p2, p3, .5), r0 = L(q0, q1, .5), r1_ = L(q1, q2, .5), m = L(r0, r1_, .5);
  a[4] = q0[0]; a[5] = q0[1]; b[2] = q2[0]; b[3] = q2[1];
  s.n.splice(ns.ni + 1, 0, [m[0], m[1], r0[0], r0[1], r1_[0], r1_[1]]); S.nodeSel = { si: ns.si, ni: ns.ni + 1 };
  renderStage(); commit(); renderProps();
}

/* ===== Pipette ===== */
async function pipette(p) {
  try {
    if (!pipCache) { pipCache = await renderCanvas({ scale: 1, pg: S.pg }); }
    const x = clamp(Math.round(p.x), 0, pipCache.width - 1), y = clamp(Math.round(p.y), 0, pipCache.height - 1);
    const d = pipCache.getContext('2d').getImageData(x, y, 1, 1).data; const hex = rgbHex([d[0], d[1], d[2]]);
    applyPicked(hex);
  } catch (e) { toast('Farbe konnte nicht aufgenommen werden'); }
  setTool('select');
}
function applyPicked(hex) {
  addPalette(hex);
  const list = sels();
  if (list.length) { for (const el of list) { if (el.type === 'text') el.color = hex; else if (el.type !== 'image') { el.fill = hex; el.grad = null; } } renderStage(); commit(); renderProps(); toast(`${hex} übernommen und in die Palette gelegt`); }
  else toast(`${hex} in die Palette gelegt`);
  if (S.tab === 'col') renderSide();
}
function addPalette(hex) { const p = prof(); p.palette = p.palette || []; hex = hex.toUpperCase(); if (!p.palette.includes(hex)) { p.palette.push(hex); if (p.palette.length > 40) p.palette.shift(); saveProfiles(); } }

/* ===== Werkzeuge ===== */
const TOOLS = [['select', 'Auswahl (V)', '<path d="M5 3l14 8-6 2-2 6z"/>'], ['text', 'Text (T)', '<path d="M5 6V4h14v2M12 4v16M9 20h6"/>'], ['pen', 'Zeichenstift (P)', '<path d="M12 19l7-7-3-3-7 7-2 5z"/><path d="M14 7l3 3"/><circle cx="9" cy="15" r="1"/>'], ['pencil', 'Bleistift (B)', '<path d="M3 21c3-1 5-4 8-4s4 3 7 2 3-4 3-4"/><path d="M14 4l6 6"/>'], ['node', 'Knoten (N)', '<path d="M5 19C5 10 10 5 19 5"/><rect x="3" y="17" width="4" height="4"/><rect x="17" y="3" width="4" height="4"/><circle cx="12" cy="8" r="1.5"/>'], ['pipette', 'Pipette (I)', '<path d="M3 21l3-1 9-9-2-2-9 9z"/><path d="M14 6l4 4M16 4a2.1 2.1 0 0 1 3 3l-2 2-3-3z"/>']];
function setTool(t) {
  if (S.tool === 'pen' && t !== 'pen' && S.pen) penFinish(false);
  S.tool = t; S.marq = null; stage.dataset.tool = t; renderTools(); drawUI();
  if (t === 'node') { const el = selEl(); if (el && el.type !== 'path') toast('Für Knoten erst die Form in einen Pfad umwandeln'); }
  if (t === 'pen') toast('Klicken = Ecke, Ziehen = Kurve, ersten Punkt anklicken = schließen, Enter/Doppelklick = fertig');
  if (t === 'pipette') toast('Klicke auf eine Stelle der Arbeitsfläche, um die Farbe aufzunehmen');
}
function renderTools() { const b = $('#tools'); if (!b) return; b.innerHTML = TOOLS.map(([k, n, ic]) => `<button data-tool="${k}" class="${S.tool === k ? 'on' : ''}" title="${n}" aria-label="${n}"><svg viewBox="0 0 24 24">${ic}</svg></button>`).join(''); }
$('#tools').addEventListener('click', e => { const b = e.target.closest('[data-tool]'); if (b) setTool(b.dataset.tool); });

/* ===== Tastatur ===== */
document.addEventListener('keydown', e => {
  const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
  const mod = e.ctrlKey || e.metaKey, k = e.key.toLowerCase();
  if (mod && k === 'z' && !typing) { e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
  if (mod && k === 'y' && !typing) { e.preventDefault(); redo(); return; }
  if (typing) return;
  if (S.tool === 'pen' && S.pen) { if (e.key === 'Enter') { e.preventDefault(); penFinish(false); return; } if (e.key === 'Escape') { penFinish(false); return; } if (e.key === 'Backspace') { S.pen.n.pop(); drawUI(); e.preventDefault(); return; } }
  if (mod && k === 'a') { e.preventDefault(); select(els().filter(x => !x.locked && !x.hidden).map(x => x.id)); return; }
  if (mod && k === 'c') { const l = sels(); if (l.length) { S.clip = JSON.parse(JSON.stringify(l)); toast(l.length + ' Element(e) kopiert'); } return; }
  if (mod && k === 'v') { if (S.clip) { const ids = []; const gmap = {}; for (const c of S.clip) { const n = JSON.parse(JSON.stringify(c)); n.id = uid(); n.x += 24; n.y += 24; delete n.slot; if (n.gid) n.gid = gmap[n.gid] ||= uid(); els().push(n); ids.push(n.id); } S.sel = ids; renderStage(); commit(); renderProps(); } return; }
  if (mod && k === 'g') { e.preventDefault(); e.shiftKey ? ungroup() : group(); return; }
  if (!mod && !e.altKey) { const map = { v: 'select', t: 'text', p: 'pen', b: 'pencil', n: 'node', i: 'pipette' }; if (map[k]) { setTool(map[k]); return; } }
  if (e.key === 'Escape') { if (S.tool !== 'select') setTool('select'); else select([]); return; }
  if (S.tool === 'node' && S.nodeSel && (e.key === 'Delete' || e.key === 'Backspace')) { e.preventDefault(); deleteNode(); return; }
  const list = sels(); if (!list.length) return;
  if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); delSel(); }
  else if (mod && k === 'd') { e.preventDefault(); dupSel(); }
  else if (e.key.startsWith('Arrow')) { e.preventDefault(); const s = e.shiftKey ? 10 : 1; for (const el of list) { if (el.locked) continue; if (e.key === 'ArrowLeft') el.x -= s; if (e.key === 'ArrowRight') el.x += s; if (e.key === 'ArrowUp') el.y -= s; if (e.key === 'ArrowDown') el.y += s; setTr(el); } drawUI(); kbT(); }
});
let kbTimer; const kbT = () => { clearTimeout(kbTimer); kbTimer = setTimeout(() => { commit(); renderProps(); }, 350); };

/* ===== Elementaktionen ===== */
function addEl(el, keepSel) { els().push(el); if (!keepSel) S.sel = [el.id]; renderStage(); commit(); renderProps(); }
function delSel() { const set = new Set(S.sel); page().els = els().filter(e => !set.has(e.id)); S.sel = []; renderStage(); commit(); renderProps(); }
function dupSel() { const list = sels(); if (!list.length) return; const ids = [], gmap = {}; for (const el of list) { const c = JSON.parse(JSON.stringify(el)); c.id = uid(); c.x += 24; c.y += 24; c.name = el.name + ' Kopie'; delete c.slot; if (c.gid) c.gid = gmap[c.gid] ||= uid(); els().splice(els().indexOf(el) + 1 + ids.length, 0, c); ids.push(c.id); } S.sel = ids; renderStage(); commit(); renderProps(); }
function zorder(dir) {
  const arr = els(), set = new Set(S.sel), moving = arr.filter(e => set.has(e.id)), rest = arr.filter(e => !set.has(e.id)); if (!moving.length) return;
  if (dir === 'top') page().els = rest.concat(moving); else if (dir === 'bottom') page().els = moving.concat(rest);
  else { const idx = arr.indexOf(moving[dir === 'up' ? moving.length - 1 : 0]); const t = clamp(idx + (dir === 'up' ? 1 : -1), 0, arr.length - 1); const target = arr[t]; if (set.has(target.id)) return; const rr = rest.slice(); const ti = rr.indexOf(target); rr.splice(dir === 'up' ? ti + 1 : ti, 0, ...moving); page().els = rr; }
  renderStage(); commit();
}
function group() { const l = sels(); if (l.length < 2) { toast('Mindestens zwei Elemente auswählen'); return; } const g = uid(); l.forEach(e => e.gid = g); commit(); renderProps(); toast('Gruppiert – Alt+Klick wählt ein einzelnes Element'); }
function ungroup() { const l = sels(); l.forEach(e => delete e.gid); commit(); renderProps(); toast('Gruppe aufgelöst'); }
function alignSel(a) {
  const l = sels().filter(e => !e.locked); if (!l.length) return;
  const ref = l.length === 1 ? { x0: 0, y0: 0, x1: S.doc.w, y1: S.doc.h } : selBox(l);
  for (const el of l) { const b = elBox(el), dx = a === 'l' ? ref.x0 - b.x0 : a === 'r' ? ref.x1 - b.x1 : a === 'c' ? (ref.x0 + ref.x1) / 2 - (b.x0 + b.x1) / 2 : 0, dy = a === 't' ? ref.y0 - b.y0 : a === 'b' ? ref.y1 - b.y1 : a === 'm' ? (ref.y0 + ref.y1) / 2 - (b.y0 + b.y1) / 2 : 0; el.x = r1(el.x + dx); el.y = r1(el.y + dy); }
  renderStage(); commit(); syncPropsNums(selEl() || {});
}
function distribute(axis) {
  const l = sels().filter(e => !e.locked); if (l.length < 3) { toast('Zum Verteilen mindestens drei Elemente wählen'); return; }
  const k0 = axis === 'h' ? 'x0' : 'y0', k1 = axis === 'h' ? 'x1' : 'y1'; const items = l.map(e => ({ e, b: elBox(e) })).sort((p, q) => p.b[k0] - q.b[k0]);
  const total = items.reduce((s, i) => s + i.b[k1] - i.b[k0], 0), span = items[items.length - 1].b[k1] - items[0].b[k0], gap = (span - total) / (items.length - 1);
  let pos = items[0].b[k0]; for (const it of items) { const d = pos - it.b[k0]; if (axis === 'h') it.e.x = r1(it.e.x + d); else it.e.y = r1(it.e.y + d); pos += it.b[k1] - it.b[k0] + gap; }
  renderStage(); commit();
}
function toPath(el) {
  if (!el || !['rect', 'ellipse', 'tri', 'wave'].includes(el.type)) return;
  const kind = el.type === 'rect' ? 'rect' : el.type === 'ellipse' ? 'ellipse' : el.type === 'tri' ? 'tri' : 'wave';
  el.subs = presetSubs(kind, el.w, el.h, { r: el.r, n: el.n, amp: el.amp, phase: el.phase }); el.bw = el.w; el.bh = el.h; el.type = 'path'; el.rule = 'evenodd'; delete el.r;
  updateNode(el); commit(); renderProps(); toast('In Vektorpfad umgewandelt – Knoten jetzt mit N bearbeiten');
}
function combinePaths() {
  const l = sels().filter(e => e.type === 'path'); if (l.length < 2) { toast('Mindestens zwei Vektorpfade auswählen'); return; }
  const subs = []; for (const el of l) { const sx = el.w / el.bw, sy = el.h / el.bh; for (const s of el.subs) subs.push({ c: s.c, n: s.n.map(n => { const a = l2d(el, n[0] * sx, n[1] * sy), b = l2d(el, n[2] * sx, n[3] * sy), c = l2d(el, n[4] * sx, n[5] * sy); return [a.x, a.y, b.x, b.y, c.x, c.y]; }) }); }
  const first = l[0], style = { fill: first.fill, grad: first.grad, stroke: first.stroke, sw: first.sw, op: first.op, sh: first.sh };
  const set = new Set(l.map(e => e.id)); page().els = els().filter(e => !set.has(e.id));
  finishPath(subs, style, 'Kombinierter Pfad');
}
function splitPath() {
  const el = selEl(); if (!el || el.type !== 'path' || el.subs.length < 2) { toast('Ein Pfad mit mehreren Teilen muss ausgewählt sein'); return; }
  const sx = el.w / el.bw, sy = el.h / el.bh, base = { fill: el.fill, grad: el.grad, stroke: el.stroke, sw: el.sw, op: el.op };
  const idx = els().indexOf(el); els().splice(idx, 1); const ids = [];
  for (const s of el.subs) { const n = s.n.map(n => { const a = l2d(el, n[0] * sx, n[1] * sy), b = l2d(el, n[2] * sx, n[3] * sy), c = l2d(el, n[4] * sx, n[5] * sy); return [a.x, a.y, b.x, b.y, c.x, c.y]; }); const b = subsBBox([{ c: s.c, n }]); const w = Math.max(1, b.x1 - b.x0), h = Math.max(1, b.y1 - b.y0); const ne = mk('path', Object.assign({ x: b.x0, y: b.y0, w, h, bw: w, bh: h, subs: [{ c: s.c, n: n.map(q => q.map((v, i) => v - (i % 2 ? b.y0 : b.x0))) }], name: el.name + ' Teil' }, base)); els().push(ne); ids.push(ne.id); }
  S.sel = ids; renderStage(); commit(); renderProps();
}

/* ===== Seiten ===== */
let PGFOLD = (() => { try { const v = localStorage.getItem('oeffi-pages-fold'); return v === null ? matchMedia('(max-width:1000px)').matches : v === '1'; } catch (e) { return false; } })();
function renderPages() {
  const box = $('#pages'); if (!box) return; box.classList.toggle('fold', PGFOLD); const d = S.doc, th = 54, tw = Math.round(th * d.w / d.h);
  const label = i => d.pages.length === 2 && isPrint() ? (i ? 'Rückseite' : 'Vorderseite') : 'Seite ' + (i + 1);
  box.innerHTML = `<div class="pghead" title="Zum Verschieben ziehen · Doppeltippen = zurück an den Platz"><span class="grip">⋮⋮</span><span class="pgt">Seiten ${S.pg + 1}/${d.pages.length}</span><button data-pga="fold" title="${PGFOLD ? 'Ausklappen' : 'Einklappen'}" aria-label="${PGFOLD ? 'Seiten ausklappen' : 'Seiten einklappen'}">${PGFOLD ? '▴' : '▾'}</button></div><div class="pgbody">` + d.pages.map((pg, i) => `<button class="pg${i === S.pg ? ' on' : ''}" data-pg="${i}" title="${label(i)}"><svg viewBox="0 0 ${d.w} ${d.h}" width="${Math.min(tw, 120)}" height="${th}" style="${col(pg.bg) ? '' : 'background:var(--checker)'}">${pageSvg(pg, 'thumb')}</svg><span>${label(i)}</span></button>`).join('')
    + `<div class="pgact"><button data-pga="add" title="Neue Seite">＋</button><button data-pga="dup" title="Seite duplizieren">⧉</button><button data-pga="left" title="Nach links">‹</button><button data-pga="right" title="Nach rechts">›</button><button data-pga="del" title="Seite löschen">✕</button></div></div>`;
}
$('#pages').addEventListener('click', e => {
  const b = e.target.closest('[data-pg]'); if (b) { S.pg = +b.dataset.pg; S.sel = []; renderAll(); return; }
  const a = e.target.closest('[data-pga]')?.dataset.pga; if (!a) return; if (a === 'fold') { PGFOLD = !PGFOLD; try { localStorage.setItem('oeffi-pages-fold', PGFOLD ? '1' : '0'); } catch (er) { } renderPages(); return; } const d = S.doc;
  if (a === 'add') { d.pages.splice(S.pg + 1, 0, { id: uid(), bg: page().bg, els: [] }); S.pg++; }
  if (a === 'dup') { const c = JSON.parse(JSON.stringify(page())); c.id = uid(); c.els.forEach(x => { x.id = uid(); }); d.pages.splice(S.pg + 1, 0, c); S.pg++; }
  if (a === 'del') { if (d.pages.length < 2) { toast('Die letzte Seite bleibt'); return; } d.pages.splice(S.pg, 1); S.pg = Math.max(0, S.pg - 1); }
  if (a === 'left' && S.pg > 0) { const [p] = d.pages.splice(S.pg, 1); d.pages.splice(--S.pg, 0, p); }
  if (a === 'right' && S.pg < d.pages.length - 1) { const [p] = d.pages.splice(S.pg, 1); d.pages.splice(++S.pg, 0, p); }
  S.sel = []; renderAll(); commit();
});

/* ===== Fotos ===== */
let pickTarget = null;
function pickImage(targetId) { pickTarget = targetId || null; $('#file').value = ''; $('#file').click(); }
$('#file').addEventListener('change', async e => { const fs = [...e.target.files]; if (fs.length > 1 && !pickTarget) return pagesFromFiles(fs); if (fs[0]) await placeImage(fs[0], pickTarget); });
async function placeImage(file, targetId) {
  toast('Foto wird geladen …');
  try {
    const id = await addMediaFile(file); const t = targetId && byId(targetId);
    if (t && t.type === 'image') { t.img = id; t.cz = 1; t.cx = 0; t.cy = 0; updateNode(t); commit(); renderProps(); }
    else { const info = IMG[id], W = S.doc.w, Hh = S.doc.h, s = Math.min(W * .7 / info.w, Hh * .7 / info.h); addEl(mk('image', { img: id, w: r1(info.w * s), h: r1(info.h * s), x: r1((W - info.w * s) / 2), y: r1((Hh - info.h * s) / 2), name: file.name.replace(/\.[^.]+$/, '').slice(0, 28) || 'Foto' })); }
    toast('Foto eingefügt');
  } catch (err) { toast('Foto nicht geladen: ' + (err?.message || 'unbekannter Fehler')); }
}
wrap.addEventListener('dragover', e => { e.preventDefault(); wrap.classList.add('dragover'); });
wrap.addEventListener('dragleave', e => { if (e.target === wrap) wrap.classList.remove('dragover'); });
wrap.addEventListener('drop', e => {
  e.preventDefault(); wrap.classList.remove('dragover');
  const lid = e.dataTransfer.getData('text/oeffi-lib');
  if (lid) { const it = LIB.items.find(x => x.id === lid); if (!it) return; const g = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('[data-id]'), el = g && byId(g.dataset.id);
    if (el && el.type === 'image' && !el.tex && !String(el.img || '').startsWith('ci:')) { el.img = libImg(it); el.cz = 1; el.cx = 0; el.cy = 0; updateNode(el); commit(); toast('Foto eingesetzt'); } else { S.sel = []; libUse(it); } return; }
  const fl = [...e.dataTransfer.files].filter(f => f.type.startsWith('image/') || isVideoFile(f)); if (fl.length > 1) return pagesFromFiles(fl);
  const f = [...e.dataTransfer.files][0]; if (!f) return;
  if (/svg/.test(f.type) || /\.svg$/i.test(f.name)) { importSVGFile(f, 'paths'); return; }
  if (!f.type.startsWith('image/') && !isVideoFile(f)) return;
  let target = null; const g = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('[data-id]'); const el = g && byId(g.dataset.id);
  if (el && el.type === 'image' && !String(el.img || '').startsWith('ci:')) target = el.id;
  placeImage(f, target);
});

/* ===== Seesport-Stil: Texturen, QR, Schwünge, Badges ===== */
function prng(seed) { let a = (seed >>> 0) || 1; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const hashStr = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const TEX = {};
const TEX_N = { aquarell: 'Aquarell-Himmel', spritzer: 'Farbspritzer', ring: 'Pinselring', strich: 'Pinselstrich', papier: 'Papier', nebel: 'Aquarell-Fleck' };
function dataToBlobURL(d) { try { const [h, b] = d.split(','), mime = h.match(/:(.*?);/)[1], bin = atob(b), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return URL.createObjectURL(new Blob([u], { type: mime })); } catch (e) { return d; } }
function blob(x, cx, cy, r, rnd, n = 22, jit = .35) { const ph = rnd() * 6.28, ph2 = rnd() * 6.28, pts = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, rr = r * (1 - jit / 2 + jit * (.5 + .3 * Math.sin(a * 3 + ph) + .2 * Math.sin(a * 5 + ph2)) * (.85 + .3 * rnd())); pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * .8]); } x.beginPath(); const m = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; let s = m(pts[n - 1], pts[0]); x.moveTo(s[0], s[1]); for (let i = 0; i < n; i++) { const p = pts[i], q = m(p, pts[(i + 1) % n]); x.quadraticCurveTo(p[0], p[1], q[0], q[1]); } x.closePath(); }
function genTex(kind, color, seed, W, H, top) {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), rnd = prng(seed), [r, g, b] = hexRgb(color), A = a => `rgba(${r},${g},${b},${a})`;
  if (kind === 'aquarell' || kind === 'nebel') {
    const opaque = kind === 'aquarell'; if (opaque) { x.fillStyle = '#ffffff'; x.fillRect(0, 0, W, H); }
    const s = 4, lo = document.createElement('canvas'); lo.width = Math.ceil(W / s); lo.height = Math.ceil(H / s); const l = lo.getContext('2d'), w = lo.width, h = lo.height;
    const t = opaque ? (top ?? .5) : 1;
    const soften = px => { if (!('filter' in l)) return; const tmp = document.createElement('canvas'); tmp.width = w; tmp.height = h; const tc = tmp.getContext('2d'); tc.filter = `blur(${px}px)`; tc.drawImage(lo, 0, 0); l.clearRect(0, 0, w, h); l.drawImage(tmp, 0, 0); };
    for (let pass = 0; pass < 4; pass++) { if (pass) soften(1.2); for (let i = 0; i < 34; i++) {
      const cx = rnd() * w, cy = opaque ? Math.pow(rnd(), 1.5) * h * t * 1.05 - h * .04 : h / 2 + (rnd() - .5) * h * .7, rad = (opaque ? (.07 + rnd() * .2) * w : (.08 + rnd() * .22) * Math.min(w, h)) * (1 - pass * .12);
      blob(l, cx, cy, rad, rnd); l.fillStyle = A(.05 + rnd() * .09); l.fill(); l.strokeStyle = A(.06); l.lineWidth = Math.max(.6, rad * .03); l.stroke();
    } }
    if (opaque) { const gr = l.createLinearGradient(0, h * t * .7, 0, h * t * 1.25); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(255,255,255,1)'); l.fillStyle = gr; l.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { blob(l, rnd() * w, h * t * (.8 + rnd() * .4), (.05 + rnd() * .12) * w, rnd, 14, .5); l.fillStyle = `rgba(255,255,255,${.35 + rnd() * .5})`; l.fill(); } }
    else { const gr = l.createRadialGradient(w / 2, h / 2, Math.min(w, h) * .2, w / 2, h / 2, Math.max(w, h) * .6); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,1)'); l.globalCompositeOperation = 'destination-out'; l.fillStyle = gr; l.fillRect(0, 0, w, h); }
    x.imageSmoothingQuality = 'high'; x.drawImage(lo, 0, 0, W, H);
    for (let i = 0; i < W * H / 9000; i++) { const px = rnd() * W, py = opaque ? Math.pow(rnd(), 1.4) * H * t : rnd() * H; x.fillStyle = A(.08 + rnd() * .2); x.beginPath(); x.arc(px, py, .6 + rnd() * 2.2, 0, 6.28); x.fill(); }
    if (opaque) { const id = x.getImageData(0, 0, W, H), d = id.data; for (let i = 0; i < d.length; i += 4) { const n = (rnd() - .5) * 7; d[i] += n; d[i + 1] += n; d[i + 2] += n; } x.putImageData(id, 0, 0); }
    return { src: c.toDataURL(opaque ? 'image/jpeg' : 'image/png', .9), w: W, h: H };
  }
  if (kind === 'papier') {
    x.fillStyle = '#f6f5f1'; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 18; i++) { blob(x, rnd() * W, rnd() * H, (.1 + rnd() * .3) * W, rnd, 16, .6); x.fillStyle = `rgba(${rnd() < .5 ? '255,255,255' : '160,160,155'},${.05 + rnd() * .06})`; x.fill(); }
    for (let i = 0; i < 9; i++) { x.beginPath(); let px = rnd() * W, py = rnd() * H; x.moveTo(px, py); for (let k = 0; k < 6; k++) { px += (rnd() - .5) * W * .3; py += (rnd() - .5) * H * .3; x.lineTo(px, py); } x.strokeStyle = `rgba(${rnd() < .5 ? '255,255,255' : '120,120,115'},.12)`; x.lineWidth = 1 + rnd() * 2; x.stroke(); }
    const id = x.getImageData(0, 0, W, H), d = id.data; for (let i = 0; i < d.length; i += 4) { const n = (rnd() - .5) * 10; d[i] += n; d[i + 1] += n; d[i + 2] += n; } x.putImageData(id, 0, 0);
    return { src: c.toDataURL('image/jpeg', .88), w: W, h: H };
  }
  if (kind === 'spritzer') {
    const n = 14 + Math.floor(rnd() * 8);
    for (let i = 0; i < n; i++) {
      const side = rnd(); let cx, cy; if (side < .35) { cx = rnd() * W * .22; cy = H * (.3 + rnd() * .7); } else if (side < .7) { cx = W - rnd() * W * .22; cy = H * (.3 + rnd() * .7); } else { cx = rnd() * W; cy = H - rnd() * H * .18; }
      const R = Math.min(W, H) * (.012 + rnd() * .035), al = .55 + rnd() * .4; x.fillStyle = A(al);
      blob(x, cx, cy, R, rnd, 14, .7); x.fill();
      for (let k = 0; k < 10 + rnd() * 16; k++) { const a = rnd() * 6.28, dd = R * (1.2 + rnd() * 4.5), rr = R * (.06 + rnd() * .28); x.beginPath(); x.ellipse(cx + Math.cos(a) * dd, cy + Math.sin(a) * dd, rr * (1 + rnd()), rr, a, 0, 6.28); x.fill(); }
      for (let k = 0; k < 3; k++) { const a = rnd() * 6.28, len = R * (2 + rnd() * 5); x.save(); x.translate(cx, cy); x.rotate(a); x.beginPath(); x.moveTo(0, -R * .25); x.quadraticCurveTo(len * .6, -R * .08, len, 0); x.quadraticCurveTo(len * .6, R * .08, 0, R * .25); x.fill(); x.restore(); }
    }
    return { src: c.toDataURL('image/png'), w: W, h: H };
  }
  if (kind === 'ring') {
    const cx = W / 2, cy = H / 2, R = W * .41; x.lineCap = 'round';
    for (let k = 0; k < 5; k++) {
      const st = rnd() * 6.28, len = Math.PI * (1.55 + rnd() * .7), bw = W * (.025 + rnd() * .045), segs = 140, off = (rnd() - .5) * W * .03;
      for (let i = 0; i < segs; i++) {
        const a0 = st + len * i / segs, a1 = st + len * (i + 1) / segs, t = i / segs, taper = Math.min(1, t * 6, (1 - t) * 4);
        const rr = R + off + Math.sin(a0 * 3 + k) * W * .008;
        x.strokeStyle = A((.55 + rnd() * .4) * (k ? .85 : 1)); x.lineWidth = Math.max(1, bw * taper * (.7 + rnd() * .5));
        x.beginPath(); x.arc(cx, cy, rr, a0, a1 + .01); x.stroke();
      }
      for (let s = 0; s < 6; s++) { x.strokeStyle = A(.35 + rnd() * .3); x.lineWidth = 1 + rnd() * 2; const rr = R + off + (rnd() - .5) * bw * 1.6, a0 = st + rnd() * len * .3; x.beginPath(); x.arc(cx, cy, rr, a0, a0 + len * (.3 + rnd() * .6)); x.stroke(); }
    }
    return { src: c.toDataURL('image/png'), w: W, h: H };
  }
  if (kind === 'strich') {
    const y0 = H * .5, th = H * .62, x0 = W * .02, x1 = W * .98;
    for (let i = 0; i < 90; i++) {
      const oy = (rnd() - .5) * th, lw = 1 + rnd() * H * .07; let xs = x0 + rnd() * W * .04, xe = x1 - rnd() * W * .08;
      const taper = 1 - Math.pow(Math.abs(oy) / (th / 2), 2) * .5; xs += (1 - taper) * W * .05; xe -= (1 - taper) * W * .08;
      x.strokeStyle = A(.35 + rnd() * .5); x.lineWidth = lw; x.lineCap = 'round'; x.beginPath();
      let px = xs; x.moveTo(px, y0 + oy + Math.sin(px / W * 6) * H * .04);
      while (px < xe) { const step = W * (.02 + rnd() * .06); px = Math.min(xe, px + step); if (rnd() < .08) x.moveTo(px, y0 + oy); else x.lineTo(px, y0 + oy + Math.sin(px / W * 6) * H * .04 + (rnd() - .5) * 1.5); }
      x.stroke();
    }
    return { src: c.toDataURL('image/png'), w: W, h: H };
  }
  return { src: c.toDataURL('image/png'), w: W, h: H };
}
function texInfo(el) {
  const t = el.tex, colr = col(t.color) || prof().colors.secondary, asp = Math.max(.1, Math.min(10, el.w / Math.max(1, el.h)));
  const q = t.kind === 'ring' ? 1 : Math.round(asp * 20) / 20, L = { aquarell: 1400, nebel: 900, papier: 1200, spritzer: 1300, ring: 720, strich: 1000 }[t.kind] || 1000;
  const W = Math.round(q >= 1 ? L : L * q), H = Math.round(q >= 1 ? L / q : L), key = `${t.kind}|${colr}|${t.seed}|${W}x${H}|${t.top ?? ''}`;
  if (!TEX[key]) { const g = genTex(t.kind, colr, t.seed || 1, Math.max(8, W), Math.max(8, H), t.top); TEX[key] = { src: dataToBlobURL(g.src), data: g.src, w: g.w, h: g.h, tex: true }; }
  return TEX[key];
}
function elImg(el) { return el.tex ? texInfo(el) : imgInfo(el.img); }
function texEl(kind, o = {}) { return mk('image', Object.assign({ img: null, fit: 'cover', tex: { kind, color: o.color || 'ci:secondary', seed: o.seed || (1 + Math.floor(Math.random() * 9999)), top: o.top }, name: TEX_N[kind] }, o, { color: undefined, seed: undefined, top: undefined })); }

/* Raue Masken */
function roughPts(el, kind) {
  const r = prng(hashStr(el.id + kind)), w = el.w, h = el.h, out = [];
  if (kind === 'cloud') { const n = 46; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, k = .86 + r() * .14; out.push([w / 2 + Math.cos(a) * w / 2 * k, h / 2 + Math.sin(a) * h / 2 * k]); } return { pts: out, smooth: true }; }
  const amp = Math.min(w, h) * .035, step = Math.max(6, Math.min(w, h) * .03), edge = (x0, y0, x1, y1, nx, ny) => { const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, Math.round(L / step)); for (let i = 0; i < n; i++) { const t = i / n, d = r() * amp * (r() < .2 ? 2 : 1); out.push([x0 + (x1 - x0) * t + nx * d, y0 + (y1 - y0) * t + ny * d]); } };
  edge(0, 0, w, 0, 0, 1); edge(w, 0, w, h, -1, 0); edge(w, h, 0, h, 0, -1); edge(0, h, 0, 0, 1, 0);
  return { pts: out, smooth: false };
}
function roughD(el, kind) { const { pts, smooth } = roughPts(el, kind); return smooth ? subsD([{ c: true, n: smoothClosed(pts) }]) : 'M' + pts.map(p => `${r1(p[0])} ${r1(p[1])}`).join(' L') + 'Z'; }

/* QR-Code als Vektorpfad */
function qrSubs(text) { const q = OeffiQR.encode(text || ' '); return { subs: OeffiQR.rects(q).map(([x, y, w, h]) => ({ c: true, n: [corner(x, y), corner(x + w, y), corner(x + w, y + h), corner(x, y + h)] })), size: q.size }; }
function qrEl(text, x, y, s, o = {}) { const q = qrSubs(text); return mk('path', Object.assign({ x, y, w: s, h: s, bw: q.size, bh: q.size, subs: q.subs, fill: '#111111', rule: 'nonzero', qr: text, name: 'QR-Code', slot: 'qr' }, o)); }
function bracketsEl(x, y, s, color, sw) { const k = s * .26; const subs = [[[0, k], [0, 0], [k, 0]], [[s - k, 0], [s, 0], [s, k]], [[s, s - k], [s, s], [s - k, s]], [[k, s], [0, s], [0, s - k]]].map(p => ({ c: false, n: p.map(q => corner(q[0], q[1])) })); return mk('path', { x, y, w: s, h: s, bw: s, bh: s, subs, fill: null, stroke: color, sw, cap: 'round', name: 'QR-Klammern' }); }
function qrSet(text, x, y, s, o = {}) {
  const g = uid(), pad = s * .14, out = [];
  if (o.bg !== false) out.push(mk('rect', { x: x + pad * .55, y: y + pad * .55, w: s - pad * 1.1, h: s - pad * 1.1, fill: '#ffffff', r: s * .04, name: 'QR-Hintergrund', gid: g }));
  out.push(qrEl(text, x + pad, y + pad, s - 2 * pad, { gid: g, fill: o.color || '#111111' }));
  if (o.bracket) out.push(Object.assign(bracketsEl(x, y, s, o.bracket, s * .055), { gid: g }));
  return out;
}

/* Formen im Stil */
function bandsEls(x, y, w, h, colors, o = {}) {
  const N = 40, profile = o.profile || 'wave', out = [], g = uid();
  const c = t => profile === 'corner' ? h * (.12 + .5 * Math.pow(t, 1.4)) : h * (.32 + .32 * Math.sin(Math.PI * (t * 1.15 - .15)));
  const th = t => profile === 'corner' ? h * (.24 * Math.pow(1 - t, 1.3) + .03) : h * .11 * (.35 + 1.1 * Math.sin(Math.PI * Math.min(1, t * 1.05)));
  colors.forEach((colr, i) => {
    const top = [], bot = [];
    for (let k = 0; k <= N; k++) { const t = k / N, base = c(t) + (i - colors.length / 2) * th(t); top.push([t * w, base]); bot.push([t * w, base + th(t) * 1.02]); }
    const pts = top.concat(bot.reverse()), nodes = OeffiTrace.toNodes(OeffiTrace.rdp(pts, h * .002), true, 60, true);
    const b = subsBBox([{ c: true, n: nodes }]);
    out.push(mk('path', { x: x + b.x0, y: y + b.y0, w: b.x1 - b.x0, h: b.y1 - b.y0, bw: b.x1 - b.x0, bh: b.y1 - b.y0, subs: [{ c: true, n: nodes.map(n => n.map((v, j) => v - (j % 2 ? b.y0 : b.x0))) }], fill: colr, name: (o.name || 'Schwung') + ' ' + (i + 1), gid: g, flipV: !!o.flipV, flipH: !!o.flipH }));
  });
  if (o.flipV || o.flipH) { // Gruppe als Ganzes spiegeln
    for (const e of out) { if (o.flipV) e.y = y + h - (e.y - y) - e.h; if (o.flipH) e.x = x + w - (e.x - x) - e.w; }
  }
  return out;
}
function arrowEl(x, y, w, h, color, sw) {
  const sub1 = { c: false, n: [[0, h * .92, 0, h * .92, w * .1, h * .35], [w * .92, h * .3, w * .55, -h * .15, w * .92, h * .3]] };
  const tip = [w * .92, h * .3], ang = Math.atan2(h * .3 - (-h * .15), w * .92 - w * .55) + Math.PI, L = Math.min(w, h) * .35;
  const p1 = [tip[0] + Math.cos(ang - .5) * L, tip[1] + Math.sin(ang - .5) * L], p2 = [tip[0] + Math.cos(ang + .55) * L, tip[1] + Math.sin(ang + .55) * L];
  const sub2 = { c: false, n: [corner(...p1), corner(...tip), corner(...p2)] };
  return mk('path', { x, y, w, h, bw: w, bh: h, subs: [sub1, sub2], fill: null, stroke: color, sw, cap: 'round', name: 'Handpfeil' });
}
function slashEl(x, y, w, h, color) { const subs = [0, 1, 2].map(i => { const x0 = i * w * .34; return { c: true, n: [corner(x0 + w * .13, 0), corner(x0 + w * .3, 0), corner(x0 + w * .17, h), corner(x0, h)] }; }); return mk('path', { x, y, w, h, bw: w, bh: h, subs, fill: color, rule: 'nonzero', name: 'Schrägstriche' }); }
function badgeEls(kind, x, y, hh) {
  const g = uid();
  if (kind === 'live') { const w = hh * 2.5; return [mk('rect', { x, y, w, h: hh, r: hh * .2, fill: '#E5322D', name: 'LIVE-Fläche', gid: g }), mk('ellipse', { x: x + hh * .32, y: y + hh * .34, w: hh * .32, h: hh * .32, fill: '#ffffff', name: 'LIVE-Punkt', gid: g }), mk('text', { text: 'LIVE', font: 'Inter', size: hh * .52, weight: 700, color: '#ffffff', x: x + hh * .8, y: y + hh * .19, w: w - hh * .9, name: 'LIVE', gid: g })]; }
  const w = hh * 4.6; return [mk('rect', { x, y, w, h: hh, r: hh / 2, fill: '#E5322D', name: 'Abo-Fläche', gid: g, sh: { x: 0, y: hh * .08, b: hh * .25, c: '#000000', a: .25 } }), mk('text', { text: 'ABONNIEREN', font: 'Anton', size: hh * .56, weight: 400, ls: hh * .03, color: '#ffffff', align: 'center', x, y: y + hh * .17, w, name: 'Abonnieren', gid: g })];
}
function tiltLabel(text, x, y, w, h, o = {}) {
  const g = uid(), rot = o.rot ?? -6;
  const r = mk('rect', { x, y, w, h, rot, fill: o.fill || 'ci:accent', name: 'Schräges Label', gid: g });
  const t = mk('text', { text, font: o.font || 'Montserrat', size: o.size || h * .62, weight: o.weight || 800, upper: !!o.upper, color: o.color || '#111111', align: o.align || 'center', x: x + w * .04, w: w * .92, rot, name: 'Label-Text', gid: g, slot: o.slot });
  t.y = y + (h - t.h) / 2; return [r, t];
}
function ringPhoto(cx, cy, d, color, slot, o = {}) {
  const g = uid(), pd = d * .74;
  return [mk('image', { x: cx - pd / 2, y: cy - pd / 2, w: pd, h: pd, mask: 'circle', img: S.slots[slot] || null, slot, name: 'Foto ' + slot.replace('photo', '') || 'Foto', gid: g }),
  texEl('ring', { x: cx - d / 2, y: cy - d / 2, w: d, h: d, color, seed: o.seed || hashStr(slot + color) % 9999, gid: g, name: 'Pinselring' })];
}

/* Stil-Vorlagen (native Größe, werden ans Format angepasst) */
let DEFS = {};
const sv = (k, def) => { const v = S.slots[k]; if (v != null && v !== '' && v !== SAMPLE[k]) return v; DEFS[k] = def; return def; };
const STYLE_TPLS = [
  ['plakat_kreise', 'Seesport-Plakat mit Kreisfotos', 'druck', [1080, 1350]],
  ['loewenstark', 'Löwenstark – Sprechblase', 'druck', [1080, 1350]],
  ['teamplayer', 'Teamplayer gesucht', 'druck', [1080, 1350]],
  ['termin_pinsel', 'Termin im Pinselring', 'social', [1080, 1350]],
  ['ergebnis_pinsel', 'Ergebnis mit Pinselstrich', 'social', [1080, 1350]],
  ['polaroid', 'Polaroid-Collage', 'social', [1080, 1350]],
  ['sponsoren', 'Danke an die Partner', 'social', [1080, 1350]],
  ['zitat_pinsel', 'Zitat mit Pinselring', 'social', [1080, 1080]],
  ['news_kachel', 'News-Kachel', 'social', [1080, 1080]],
  ['duoton', 'Duoton-Poster', 'druck', [1080, 1350]],
  ['story_aufruf', 'Story: Mitmachen', 'social', [1080, 1920]],
  ['meisterschaft', 'Meisterschaft Roll-up', 'gross', [1080, 2541]],
  ['flyer_dl', 'Flyer DIN lang', 'druck', [990, 2100]],
  ['banner_stil', 'Banner quer', 'gross', [1800, 600]],
  ['live_thumb', 'Live-Thumbnail', 'video', [1280, 720]],
  ['schule_thumb', 'Seesportschule-Thumbnail', 'video', [1280, 720]],
  ['vk_stil', 'Visitenkarte im Stil (2 Seiten)', 'klein', [1020, 660]],
  ['karussell', 'Instagram-Karussell (4 Seiten)', 'social', [1080, 1350]],
  ['vorher_nachher', 'Vorher / Nachher', 'social', [1080, 1350]],
  ['termine_liste', 'Terminliste', 'druck', [1080, 1350]]
];
const CATS = [['alle', 'Alle'], ['social', 'Social Media'], ['druck', 'Plakat & Flyer'], ['gross', 'Roll-up & Banner'], ['video', 'YouTube'], ['klein', 'Visitenkarte'], ['basis', 'Basis']];
function buildStyle(name) {
  DEFS = {};
  const p = prof(), M = 'Permanent Marker', D = '#141414', AC = 'ci:accent', SKY = 'ci:secondary', url = sv('qr', p.web ? 'https://' + p.web.replace(/^https?:\/\//, '') : 'https://example.org');
  const T = o => mk('text', Object.assign({ color: D, lh: 1.12 }, o)), out = [];
  const brand1 = sv('brand1', p.brand1 || 'TITEL'), brand2 = sv('brand2', p.brand2 || 'ORT');
  const sky = (top, o = {}) => Object.assign(texEl('aquarell', { color: SKY, top, seed: o.seed || 11, x: 0, y: 0, w: o.w || 1080, h: o.h || 1350, name: 'Aquarell-Himmel', locked: false }), { full: true });
  const brand = (y, s1 = 200, s2 = 92, w = 1080) => { const b1 = T({ text: brand1, font: M, size: s1, color: AC, align: 'center', upper: true, lh: 1, x: 20, w: w - 40, y, rot: -2, slot: 'brand1', name: 'Titel', sh: { x: 0, y: 6, b: 12, c: '#000000', a: .22 } }); const b2 = T({ text: brand2, font: M, size: s2, color: AC, align: 'center', upper: true, lh: 1, x: 20, w: w - 40, y: y + b1.h * .92, rot: -2, slot: 'brand2', name: 'Untertitel', sh: { x: 0, y: 4, b: 8, c: '#000000', a: .2 } }); return [b1, b2]; };
  let bg = '#ffffff', native = STYLE_TPLS.find(t => t[0] === name)[3], pages = null;
  if (typeof XTPL !== 'undefined' && XTPL[name]) { const r = XTPL[name]({ T: o => T(Object.assign({ align: 'center' }, o)), out, sky, brand, AC, SKY, M, D, url, p, brand1, brand2 }) || {}; if (r.bg) bg = r.bg; if (r.pages) pages = r.pages; }
  if (name === 'plakat_kreise') {
    out.push(sky(.5), ...brand(40));
    [[160, 470, 290, AC], [150, 800, 230, SKY], [150, 1060, 200, '#F08A3C'], [920, 470, 290, '#4CAF50'], [930, 800, 230, '#9AA3AD'], [930, 1060, 200, '#E53935']].forEach(([cx, cy, d, c], i) => out.push(...ringPhoto(cx, cy, d, c, i ? 'photo' + (i + 1) : 'photo')));
    const hl = T({ text: sv('headline', 'Wassersport für Teamplayer'), font: M, size: 50, upper: true, align: 'center', x: 280, w: 520, slot: 'headline', name: 'Zeile 1' });
    const sb = T({ text: sv('sub', 'Perfekt für Jugendliche und junge Familien'), font: M, size: 40, upper: true, align: 'center', x: 290, w: 500, lh: 1.3, slot: 'sub', name: 'Zeile 2' });
    const ct = T({ text: sv('cta', 'Werde ein Teil von uns'), font: M, size: 54, upper: true, align: 'center', x: 260, w: 560, lh: 1.2, slot: 'cta', name: 'Zeile 3' });
    stackY([hl, sb, ct], Math.max(570, 1130 - blockH([hl, sb, ct], [36, 36])), [36, 36]); out.push(hl, sb, ct);
    const band = Object.assign(mk('rect', { x: 0, y: 1150, w: 1080, h: 200, fill: '#ffffff', name: 'Infoleiste' }), { band: 'bottom' });
    const ad = T({ text: sv('place', 'Straße 1, 12345 Stadt'), font: 'Archivo Black', size: 34, upper: true, lh: 1.05, x: 40, y: 1165, w: 470, slot: 'place', name: 'Adresse' });
    out.push(band, ad, slashEl(40, 1268, 140, 36, '#F26A2E'), T({ text: sv('cta2', 'Jetzt reinschnuppern!'), font: 'Archivo Black', size: 38, color: AC, align: 'center', x: 300, y: 1278, w: 480, slot: 'cta2', name: 'Aufruf', sh: { x: 0, y: 3, b: 4, c: '#000000', a: .18 } }), arrowEl(640, 1160, 170, 95, '#F26A2E', 12), ...qrSet(url, 835, 1160, 175, { bracket: AC }));
    out.push(logoEl('ci:logo', 40, 1308, 36, 220));
  }
  if (name === 'loewenstark') {
    out.push(sky(.45), Object.assign(texEl('spritzer', { color: AC, seed: 7, x: 0, y: 0, w: 1080, h: 1350, op: .75 }), { full: true }));
    out.push(mk('image', { x: 360, y: 30, w: 360, h: 380, fit: 'contain', img: S.slots.photo || null, slot: 'photo', name: 'Maskottchen / Wappen' }));
    const g1 = uid(); out.push(mk('ellipse', { x: 60, y: 30, w: 230, h: 230, fill: '#ffffff', stroke: '#E5322D', sw: 10, name: 'QR-Kreis', gid: g1 }), Object.assign(qrEl(sv('qr2', p.yt ? 'https://youtube.com/' + p.yt : url), 113, 83, 124), { gid: g1, slot: 'qr2' }), ...badgeEls('abo', 55, 215, 58).map(e => Object.assign(e, { gid: g1 })));
    const g2 = uid(); out.push(mk('rect', { x: 800, y: 30, w: 220, h: 240, r: 22, fill: '#E5675F', name: 'QR-Karte', gid: g2 }), mk('rect', { x: 818, y: 48, w: 184, h: 170, r: 14, fill: '#ffffff', name: 'QR-Feld', gid: g2 }), Object.assign(qrEl(url, 845, 65, 130), { gid: g2 }), mk('text', { text: 'HIER SCANNEN', font: 'Anton', size: 30, color: '#ffffff', align: 'center', x: 800, y: 222, w: 220, name: 'Scan-Text', gid: g2 }));
    out.push(T({ fitOne: true, text: sv('headline', 'Löwenstark'), font: 'Rubik Dirt', size: 150, upper: true, align: 'center', x: 20, y: 400, w: 1040, lh: 1, slot: 'headline', name: 'Überschrift', sh: { x: 6, y: 8, b: 8, c: '#000000', a: .3 } }));
    out.push(T({ text: sv('sub', 'auf dem Wasser'), font: M, size: 78, upper: true, align: 'center', x: 40, y: 575, w: 1000, slot: 'sub', name: 'Unterzeile', sh: { x: 2, y: 4, b: 4, c: '#000000', a: .2 } }));
    out.push(mkPreset('bubble', 240, 700, 600, 560, { fill: '#ffffff', stroke: '#F2C94C', sw: 14, name: 'Sprechblase' }));
    out.push(T({ text: sv('body', 'Lust auf Sport, Natur und ein Team, das zusammenhält? Dann bist du bei uns richtig!\n\nSegeln, Rudern, Geländelauf, Schwimmen und mehr am See.'), font: 'Archivo Black', size: 33, upper: true, align: 'center', lh: 1.45, x: 280, y: 745, w: 520, slot: 'body', name: 'Text' }));
  }
  if (name === 'teamplayer') {
    out.push(sky(.5), ...brand(40));
    out.push(T({ text: sv('headline', 'Teamplayer gesucht'), font: M, size: 82, upper: true, align: 'center', x: 40, y: 400, w: 1000, slot: 'headline', name: 'Überschrift' }));
    out.push(texEl('strich', { color: '#D7332B', seed: 5, x: 150, y: 490, w: 780, h: 46, name: 'Pinselstrich' }));
    out.push(...qrSet(url, 250, 560, 210, { bracket: AC }), logoEl('ci:logo', 520, 575, 180, 320));
    out.push(T({ text: sv('kicker', 'Segeln'), font: M, size: 120, upper: true, x: 560, y: 820, w: 480, rot: -14, slot: 'kicker', name: 'Sportart' }));
    out.push(...ringPhoto(260, 1190, 600, AC, 'photo'), ...ringPhoto(845, 1180, 500, SKY, 'photo2'));
  }
  if (name === 'termin_pinsel') {
    out.push(sky(.55), Object.assign(texEl('spritzer', { color: AC, seed: 21, x: 0, y: 0, w: 1080, h: 1350, op: .5 }), { full: true }));
    out.push(T({ text: sv('label', 'Save the Date'), font: M, size: 54, upper: true, align: 'center', x: 40, y: 60, w: 1000, color: AC, slot: 'label', name: 'Rubrik', sh: { x: 0, y: 3, b: 6, c: '#000000', a: .2 } }));
    const rg = texEl('ring', { color: AC, seed: 33, x: 270, y: 150, w: 540, h: 540, name: 'Pinselring' }); out.push(mk('ellipse', { x: 340, y: 220, w: 400, h: 400, fill: '#ffffff', op: .85, name: 'Kreisfläche' }), rg);
    const dy = T({ text: sv('day', '13'), font: M, size: 230, align: 'center', lh: 1, x: 300, w: 480, slot: 'day', name: 'Tag' }), mo = T({ text: sv('month', 'Sept'), font: 'Archivo Black', size: 70, upper: true, align: 'center', lh: 1, x: 300, w: 480, slot: 'month', name: 'Monat' });
    stackY([dy, mo], 420 - (dy.h + mo.h) / 2, [0]); out.push(dy, mo);
    const hl = T({ text: sv('headline', 'Saisonauftakt am See'), font: M, size: 84, upper: true, align: 'center', x: 60, w: 960, slot: 'headline', name: 'Überschrift' });
    const pl = T({ text: sv('place', 'Hafen'), font: 'Archivo Black', size: 40, upper: true, align: 'center', x: 100, w: 880, slot: 'place', name: 'Ort' });
    stackY([hl, pl], 740, [30]); out.push(hl, pl, texEl('strich', { color: AC, seed: 9, x: 300, y: pl.y + pl.h + 8, w: 480, h: 30 }));
    out.push(logoEl('ci:logo', 50, 1220, 80, 300), ...qrSet(url, 860, 1150, 180, { bracket: AC }));
  }
  if (name === 'ergebnis_pinsel') {
    out.push(Object.assign(mk('image', { x: 0, y: 0, w: 1080, h: 820, mask: 'brush', fade: { dir: 'bottom', amt: .25 }, img: S.slots.photo || null, slot: 'photo', name: 'Foto' }), { band: 'top' }));
    out.push(Object.assign(texEl('spritzer', { color: AC, seed: 41, x: 0, y: 0, w: 1080, h: 1350, op: .6 }), { full: true }));
    out.push(texEl('strich', { color: AC, seed: 3, x: 40, y: 760, w: 520, h: 210, name: 'Pinselstrich' }));
    out.push(T({ text: sv('number', '1.'), font: M, size: 250, lh: 1, x: 90, y: 700, w: 460, slot: 'number', name: 'Platzierung' }));
    const hl = T({ text: sv('headline', 'Gold für unsere Jugend'), font: 'Archivo Black', size: 70, upper: true, lh: 1.05, x: 60, w: 960, slot: 'headline', name: 'Überschrift' });
    const sb = T({ text: sv('sub', 'Kutterrudern bei der Landesmeisterschaft'), font: 'Montserrat', size: 40, weight: 600, x: 60, w: 960, slot: 'sub', name: 'Unterzeile' });
    stackY([hl, sb], 990, [16]); out.push(hl, sb, logoEl('ci:logo', 0, 1240, 76, 280, { x: 1080 - 60 - 76 * 3 }), slashEl(60, 1265, 130, 34, AC));
    const lg = out[out.length - 2]; lg.x = 1080 - 60 - lg.w;
  }
  if (name === 'polaroid') {
    bg = '#f6f5f1'; out.push(Object.assign(texEl('papier', { color: '#ffffff', seed: 2, x: 0, y: 0, w: 1080, h: 1350 }), { full: true }));
    out.push(T({ text: sv('headline', 'Unser Wochenende'), font: M, size: 92, upper: true, align: 'center', x: 40, y: 50, w: 1000, slot: 'headline', name: 'Überschrift' }));
    [[90, 230, -6, 'photo'], [560, 300, 5, 'photo2'], [280, 760, -2, 'photo3']].forEach(([x, y, rot, slot], i) => {
      const g = uid(), W = 430, Hh = 500;
      out.push(mk('rect', { x, y, w: W, h: Hh, rot, fill: '#ffffff', name: 'Polaroid', gid: g, sh: { x: 0, y: 14, b: 30, c: '#000000', a: .28 } }));
      const ph = mk('image', { x: x + 25, y: y + 25, w: W - 50, h: W - 50, img: S.slots[slot] || null, slot, name: 'Foto', gid: g }); ph.rot = rot;
      const c = l2d({ x, y, w: W, h: Hh, rot }, W / 2, 25 + (W - 50) / 2); ph.x = c.x - ph.w / 2; ph.y = c.y - ph.h / 2; out.push(ph);
      const cap = T({ text: sv('cap' + (i + 1), ['Training', 'Regatta', 'Grillen'][i]), font: 'Caveat', size: 50, weight: 700, align: 'center', w: W - 40, slot: 'cap' + (i + 1), name: 'Beschriftung', gid: g }); cap.rot = rot;
      const c2 = l2d({ x, y, w: W, h: Hh, rot }, W / 2, W - 25 + (Hh - W + 25) / 2); cap.x = c2.x - cap.w / 2; cap.y = c2.y - cap.h / 2; out.push(cap);
      const tp = mk('rect', { w: 150, h: 46, fill: '#F3E3A0', op: .75, rot: rot + (i % 2 ? 12 : -10), name: 'Klebestreifen', gid: g }); const c3 = l2d({ x, y, w: W, h: Hh, rot }, W / 2, 0); tp.x = c3.x - 75; tp.y = c3.y - 23; out.push(tp);
    });
    out.push(logoEl('ci:logo', 0, 1250, 70, 280)); out[out.length - 1].x = 1080 - 50 - out[out.length - 1].w; out.push(slashEl(50, 1270, 130, 34, AC));
  }
  if (name === 'sponsoren') {
    out.push(sky(.55), T({ text: sv('headline', 'Danke an unsere Partner'), font: M, size: 86, upper: true, align: 'center', x: 60, y: 70, w: 960, slot: 'headline', name: 'Überschrift' }));
    out.push(texEl('strich', { color: AC, seed: 14, x: 240, y: 290, w: 600, h: 34 }));
    for (let i = 0; i < 6; i++) { const cx = 90 + (i % 2) * 470, cy = 380 + Math.floor(i / 2) * 250, g = uid(); out.push(mk('rect', { x: cx, y: cy, w: 430, h: 210, r: 28, fill: '#ffffff', name: 'Partnerkarte', gid: g, sh: { x: 0, y: 10, b: 30, c: '#000000', a: .14 } }), mk('image', { x: cx + 40, y: cy + 30, w: 350, h: 150, fit: 'contain', img: S.slots['sp' + (i + 1)] || null, slot: 'sp' + (i + 1), name: 'Partnerlogo ' + (i + 1), gid: g })); }
    out.push(T({ text: sv('sub', 'Ohne euch wäre unser Seesport nicht möglich.'), font: 'Montserrat', size: 38, weight: 600, align: 'center', x: 80, y: 1150, w: 920, slot: 'sub', name: 'Text' }), logoEl('ci:logo', 0, 1240, 70, 300));
    const lg = out[out.length - 1]; lg.x = (1080 - lg.w) / 2;
  }
  if (name === 'zitat_pinsel') {
    native = [1080, 1080]; out.push(sky(.6, { h: 1080 }), Object.assign(texEl('spritzer', { color: AC, seed: 52, x: 0, y: 0, w: 1080, h: 1080, op: .45 }), { full: true }));
    out.push(...ringPhoto(290, 330, 480, AC, 'photo'));
    out.push(T({ text: '„', font: 'Playfair Display', size: 300, weight: 900, color: AC, lh: .8, x: 560, y: 90, w: 200, name: 'Anführungszeichen' }));
    const q = T({ text: sv('quote', 'Wer einmal im Kutter saß, will nicht mehr an Land.'), font: M, size: 58, lh: 1.25, x: 560, y: 300, w: 470, slot: 'quote', name: 'Zitat' });
    const a = T({ text: '– ' + sv('author', 'Name, Funktion'), prefix: '– ', font: 'Archivo Black', size: 32, upper: true, x: 560, w: 470, slot: 'author', name: 'Autor' }); a.y = q.y + q.h + 30;
    out.push(q, a, logoEl('ci:logo', 0, 960, 70, 280)); const lg = out[out.length - 1]; lg.x = 1080 - 50 - lg.w; out.push(slashEl(50, 980, 130, 34, AC));
  }
  if (name === 'news_kachel') {
    bg = 'ci:dark'; out.push(Object.assign(mk('image', { x: 0, y: 0, w: 1080, h: 1080, img: S.slots.photo || null, slot: 'photo', name: 'Foto' }), { full: true }));
    out.push(Object.assign(mk('rect', { x: 0, y: 380, w: 1080, h: 700, fill: '#000000', grad: { type: 'linear', angle: 90, c1: '#000000', a1: 0, c2: '#000000', a2: .85 }, name: 'Verlauf' }), { band: 'bottom' }));
    out.push(...tiltLabel(sv('label', 'News'), 60, 600, 260, 80, { size: 52, font: 'Anton', weight: 400, upper: true, slot: 'label' }));
    const hl = T({ text: sv('headline', 'Neuer Jugendkutter für den Verein'), font: 'Archivo Black', size: 72, upper: true, color: '#ffffff', lh: 1.05, x: 60, w: 960, slot: 'headline', name: 'Überschrift' });
    const sb = T({ text: sv('sub', 'Die Restaurierung der Monsun beginnt.'), font: 'Montserrat', size: 38, weight: 600, color: '#ffffff', x: 60, w: 960, slot: 'sub', name: 'Unterzeile' });
    stackY([hl, sb], 720, [16]); out.push(hl, sb, slashEl(60, 990, 130, 34, AC), logoEl('ci:logoLight', 0, 960, 70, 280)); const lg = out[out.length - 1]; lg.x = 1080 - 60 - lg.w; lg.y = 60;
  }
  if (name === 'duoton') {
    bg = 'ci:primary'; out.push(Object.assign(mk('image', { x: 0, y: 0, w: 1080, h: 1350, img: S.slots.photo || null, slot: 'photo', fx: { gray: 100, c: 115 }, name: 'Foto' }), { full: true }), Object.assign(mk('rect', { x: 0, y: 0, w: 1080, h: 1350, fill: 'ci:primary', op: .82, blend: 'multiply', name: 'Duoton-Farbe' }), { full: true }));
    out.push(T({ fitOne: true, text: brand1, font: 'Anton', size: 250, upper: true, color: null, ts: { c: '#ffffff', w: 3 }, align: 'center', lh: .95, x: 0, y: 70, w: 1080, slot: 'brand1', name: 'Kontur-Titel' }));
    const hl = T({ text: sv('headline', 'Werde Teil der Crew'), font: 'Archivo Black', size: 92, upper: true, color: '#ffffff', align: 'center', lh: 1.02, x: 60, w: 960, slot: 'headline', name: 'Überschrift' });
    const sb = T({ text: sv('sub', 'Segeln · Rudern · Wurfleine · Knoten'), font: 'Montserrat', size: 40, weight: 700, color: AC, align: 'center', x: 60, w: 960, slot: 'sub', name: 'Unterzeile' });
    stackY([hl, sb], 820, [24]); out.push(hl, sb, slashEl(475, 1110, 130, 34, AC), logoEl('ci:logoLight', 0, 1200, 90, 320)); const lg = out[out.length - 1]; lg.x = (1080 - lg.w) / 2;
  }
  if (name === 'story_aufruf') {
    out.push(sky(.42, { h: 1920 }), ...brand(80, 210, 96));
    const hl = T({ text: sv('headline', 'Wassersport für Teamplayer'), font: M, size: 72, upper: true, align: 'center', x: 60, w: 960, slot: 'headline', name: 'Überschrift' }); hl.y = 440; out.push(hl);
    out.push(...ringPhoto(330, 880, 470, AC, 'photo'), ...ringPhoto(760, 1180, 420, '#4CAF50', 'photo2'), ...ringPhoto(320, 1430, 380, SKY, 'photo3'));
    const g = uid(), cta = sv('cta', 'Jetzt Probetraining sichern'); const ct = T({ text: cta, font: 'Archivo Black', size: 40, upper: true, align: 'center', color: '#ffffff', x: 140, w: 800, slot: 'cta', name: 'Button-Text', gid: g });
    const bt = mk('rect', { x: 120, y: 1660, w: 840, h: ct.h + 50, r: (ct.h + 50) / 2, fill: AC, name: 'Button', gid: g, sh: { x: 0, y: 10, b: 30, c: '#000000', a: .25 } }); ct.y = 1685; out.push(bt, ct);
    out.push(...qrSet(url, 800, 1380, 200, { bracket: AC }), logoEl('ci:logo', 0, 1800, 70, 280)); const lg = out[out.length - 1]; lg.x = (1080 - lg.w) / 2;
  }
  if (name === 'meisterschaft') {
    out.push(logoEl('ci:logo', 60, 90, 260, 960));
    out.push(...bandsEls(0, 400, 1080, 300, prof().swooshA, { name: 'Dreifarb-Schwung' }));
    out.push(...tiltLabel(sv('label', 'Deutsche'), 0, 720, 780, 200, { size: 140, slot: 'label' }), ...tiltLabel(sv('headline', 'Meisterschaft'), 0, 930, 1080, 210, { size: 118, upper: true, slot: 'headline' }));
    out.push(mk('image', { x: 0, y: 1220, w: 1080, h: 1000, mask: 'brush', fade: { dir: 'top', amt: .18 }, img: S.slots.photo || null, slot: 'photo', name: 'Foto' }));
    out.push(T({ text: sv('web', (p.web || 'example.org')), font: 'Montserrat', size: 80, weight: 800, upper: true, x: 60, y: 2330, w: 760, slot: 'web', name: 'Web' }), ...qrSet(url, 830, 2270, 210, { bracket: AC }));
  }
  if (name === 'flyer_dl') {
    out.push(sky(.36, { w: 990, h: 2100 }), ...brand(60, 190, 90, 990));
    const hl = T({ text: sv('headline', 'Teamplayer gesucht'), font: M, size: 76, upper: true, align: 'center', x: 40, y: 420, w: 910, slot: 'headline', name: 'Überschrift' }); out.push(hl, texEl('strich', { color: '#D7332B', seed: 8, x: 160, y: 520, w: 670, h: 40 }));
    out.push(...ringPhoto(290, 820, 470, AC, 'photo'), ...ringPhoto(700, 1110, 420, SKY, 'photo2'));
    const pts = T({ text: String(sv('points', 'Kutterrudern und Segeln\nTraining für Kinder ab 8\nGemeinschaft am See')).split('\n').filter(Boolean).map(l => '/// ' + l).join('\n'), font: 'Archivo Black', size: 40, upper: true, lh: 1.55, x: 70, y: 1380, w: 860, slot: 'points', name: 'Punkte' }); out.push(pts);
    out.push(Object.assign(mk('rect', { x: 0, y: 1820, w: 990, h: 280, fill: '#ffffff', name: 'Infoleiste' }), { band: 'bottom' }), T({ text: sv('place', 'Straße 1, 12345 Stadt'), font: 'Archivo Black', size: 34, upper: true, x: 60, y: 1850, w: 560, slot: 'place', name: 'Adresse' }), logoEl('ci:logo', 60, 1990, 70, 300), ...qrSet(url, 720, 1840, 220, { bracket: AC }));
  }
  if (name === 'banner_stil') {
    native = [1800, 600]; out.push(sky(.75, { w: 1800, h: 600 }));
    out.push(T({ text: brand1, font: M, size: 170, color: AC, upper: true, lh: 1, x: 60, y: 60, w: 820, rot: -2, slot: 'brand1', name: 'Titel', sh: { x: 0, y: 5, b: 10, c: '#000', a: .22 } }), T({ text: brand2, font: M, size: 84, color: AC, upper: true, lh: 1, x: 70, y: 230, w: 700, rot: -2, slot: 'brand2', name: 'Untertitel' }));
    out.push(T({ text: sv('headline', 'Wassersport für Teamplayer'), font: M, size: 56, upper: true, x: 70, y: 370, w: 760, slot: 'headline', name: 'Überschrift' }), slashEl(70, 510, 140, 38, '#F26A2E'));
    out.push(...ringPhoto(990, 300, 380, AC, 'photo'), ...ringPhoto(1330, 300, 330, '#4CAF50', 'photo2'));
    out.push(...qrSet(url, 1550, 170, 210, { bracket: AC }), logoEl('ci:logo', 1550, 420, 90, 210));
  }
  if (name === 'live_thumb') {
    out.push(...bandsEls(0, 0, 1280, 180, prof().swooshB, { profile: 'corner', name: 'Schwung oben' }), ...bandsEls(0, 540, 1280, 180, prof().swooshB, { profile: 'corner', flipV: true, flipH: true, name: 'Schwung unten' }));
    out.push(mk('image', { x: 60, y: 150, w: 600, h: 420, mask: 'cloud', fade: { dir: 'edge', amt: .2 }, img: S.slots.photo || null, slot: 'photo', name: 'Foto' }));
    out.push(...badgeEls('live', 740, 120, 46));
    out.push(T({ fitOne: true, text: sv('headline', 'D-Cup'), font: 'Anton', size: 190, upper: true, italic: true, align: 'center', lh: 1, x: 660, y: 190, w: 580, slot: 'headline', name: 'Titel' }));
    out.push(T({ fitOne: true, text: sv('sub', 'Kutterrudern'), font: 'Montserrat', size: 56, weight: 500, upper: true, ls: 12, align: 'center', x: 660, y: 390, w: 580, slot: 'sub', name: 'Unterzeile' }));
    out.push(T({ fitOne: true, text: sv('date', 'Samstag 2. Mai 2026'), font: 'Anton', size: 40, upper: true, italic: true, align: 'center', x: 660, y: 470, w: 580, slot: 'date', name: 'Datum' }));
  }
  if (name === 'schule_thumb') {
    out.push(sky(.8, { w: 1280, h: 720 }), mk('image', { x: 620, y: 0, w: 660, h: 720, mask: 'brush', fade: { dir: 'left', amt: .3 }, img: S.slots.photo || null, slot: 'photo', name: 'Foto' }));
    out.push(...tiltLabel(sv('label', 'Seesportschule'), 50, 70, 430, 74, { size: 46, font: 'Anton', weight: 400, upper: true, slot: 'label' }));
    out.push(T({ text: sv('headline', 'Knoten der Woche'), font: M, size: 96, upper: true, lh: 1.02, x: 60, y: 200, w: 640, slot: 'headline', name: 'Titel', sh: { x: 0, y: 4, b: 8, c: '#ffffff', a: .8 } }));
    out.push(T({ text: sv('sub', 'Palstek in 30 Sekunden'), font: 'Archivo Black', size: 44, upper: true, x: 64, y: 450, w: 600, slot: 'sub', name: 'Unterzeile' }));
    out.push(...badgeEls('abo', 60, 580, 70), logoEl('ci:logo', 0, 600, 70, 220)); const lg = out[out.length - 1]; lg.x = 420;
  }
  if (name === 'vk_stil') {
    native = [1020, 660];
    const f = [Object.assign(texEl('aquarell', { color: SKY, top: .9, seed: 4, x: 0, y: 0, w: 1020, h: 660 }), { full: true }), logoEl('ci:logo', 0, 150, 230, 700), T({ text: sv('brand1', brand1) + ' ' + brand2, font: M, size: 58, color: AC, upper: true, align: 'center', x: 40, y: 450, w: 940, name: 'Claim' })];
    f[1].x = (1020 - f[1].w) / 2;
    const b = [T({ text: sv('name', 'Vorname Nachname'), font: 'Archivo Black', size: 58, upper: true, x: 70, y: 70, w: 640, slot: 'name', name: 'Name' }), T({ text: sv('role', 'Öffentlichkeitsarbeit'), font: M, size: 42, color: AC, x: 70, y: 150, w: 640, slot: 'role', name: 'Funktion' }), slashEl(70, 230, 110, 30, AC),
    T({ text: [sv('phone', p.phone || '0341 000 000'), sv('mail', p.mail || 'name@verein.de'), p.web, p.address].filter(Boolean).join('\n'), font: 'Montserrat', size: 30, weight: 500, lh: 1.5, x: 70, y: 300, w: 620, name: 'Kontakt' }), ...qrSet(url, 740, 330, 230, { bracket: AC }), logoEl('ci:logo', 740, 70, 110, 230)];
    pages = [{ bg: '#ffffff', els: f }, { bg: '#ffffff', els: b }];
  }
  if (name === 'vorher_nachher') {
    bg = '#ffffff';
    out.push(mk('image', { x: 0, y: 0, w: 1080, h: 610, img: S.slots.photo || null, slot: 'photo', name: 'Foto vorher', fx: { s: 70, c: 95 } }), mk('image', { x: 0, y: 740, w: 1080, h: 610, img: S.slots.photo2 || null, slot: 'photo2', name: 'Foto nachher' }));
    out.push(Object.assign(texEl('aquarell', { color: SKY, top: 1, seed: 61, x: 0, y: 560, w: 1080, h: 230, name: 'Aquarell-Band' }), {}));
    out.push(...tiltLabel(sv('label', 'Vorher'), 50, 500, 300, 86, { size: 54, font: 'Anton', weight: 400, upper: true, slot: 'label' }), ...tiltLabel(sv('label2', 'Nachher'), 730, 1230, 300, 86, { size: 54, font: 'Anton', weight: 400, upper: true, fill: '#4CAF50', slot: 'label2' }));
    out.push(T({ fitOne: true, text: sv('headline', 'Projekt Monsun'), font: M, size: 96, upper: true, align: 'center', x: 40, y: 600, w: 1000, slot: 'headline', name: 'Überschrift', sh: { x: 0, y: 4, b: 8, c: '#ffffff', a: .9 } }));
    out.push(T({ text: sv('sub', 'Aus alt mach Jugendkutter'), font: 'Archivo Black', size: 38, upper: true, align: 'center', x: 60, y: 715, w: 960, slot: 'sub', name: 'Unterzeile' }));
    out.push(logoEl('ci:logoLight', 0, 40, 80, 300)); const lg = out[out.length - 1]; lg.x = 1080 - 40 - lg.w;
  }
  if (name === 'termine_liste') {
    out.push(sky(.45), T({ fitOne: true, text: sv('headline', 'Termine 2027'), font: M, size: 120, upper: true, align: 'center', x: 40, y: 50, w: 1000, color: AC, slot: 'headline', name: 'Überschrift', sh: { x: 0, y: 5, b: 10, c: '#000000', a: .22 } }));
    out.push(T({ text: sv('sub', 'Komm vorbei – wir freuen uns auf dich!'), font: M, size: 44, upper: true, align: 'center', x: 60, y: 220, w: 960, slot: 'sub', name: 'Unterzeile' }));
    const rows = String(sv('points', '12.04. | Saisonstart am Hafen\n03.05. | Kutterrudern D-Cup\n14.06. | Tag der offenen Tür\n23.08. | Regatta am See\n20.09. | Saisonabschluss')).split('\n').filter(Boolean).slice(0, 7);
    rows.forEach((r, i) => { const [d, t] = r.includes('|') ? r.split('|').map(x => x.trim()) : ['', r.trim()], y = 380 + i * 118, g = uid();
      out.push(mk('rect', { x: 60, y, w: 960, h: 100, r: 50, fill: '#ffffff', op: .92, name: 'Terminzeile', gid: g, sh: { x: 0, y: 6, b: 18, c: '#000000', a: .12 } }), mk('rect', { x: 60, y, w: 230, h: 100, r: 50, fill: AC, name: 'Datumsfeld', gid: g }), T({ text: d, font: 'Anton', size: 48, color: '#ffffff', align: 'center', x: 60, y: y + 22, w: 230, name: 'Datum', gid: g }), T({ text: t, font: 'Archivo Black', size: 34, upper: true, x: 320, y: y + 30, w: 680, name: 'Termin', gid: g })); });
    out.forEach(e => { if (e.name === 'Datum' || e.name === 'Termin') { e.slot = undefined; } });
    out.push(...qrSet(url, 860, 1160, 170, { bracket: AC }), logoEl('ci:logo', 60, 1230, 80, 320), slashEl(60, 1195, 130, 30, '#F26A2E'));
  }
  if (name === 'karussell') {
    const pts = String(sv('points', 'Kutterrudern und Segeln\nTraining für Kinder ab 8\nGemeinschaft am See')).split('\n').filter(Boolean);
    const cover = [Object.assign(mk('image', { x: 0, y: 0, w: 1080, h: 1350, img: S.slots.photo || null, slot: 'photo', name: 'Foto' }), { full: true }), Object.assign(mk('rect', { x: 0, y: 650, w: 1080, h: 700, fill: '#000000', grad: { type: 'linear', angle: 90, c1: '#000000', a1: 0, c2: '#000000', a2: .8 }, name: 'Verlauf' }), { band: 'bottom' }),
      ...tiltLabel(sv('label', 'Wischen →'), 60, 820, 330, 80, { size: 46, font: 'Anton', weight: 400, upper: true }), T({ text: sv('headline', 'Warum Seesport?'), font: M, size: 110, upper: true, color: '#ffffff', lh: 1.02, x: 60, y: 940, w: 960, slot: 'headline', name: 'Überschrift' }), logoEl('ci:logoLight', 60, 60, 80, 300)];
    const slide = (i, txt) => { const els = [sky(.6), T({ text: String(i + 1).padStart(2, '0'), font: 'Anton', size: 200, color: AC, lh: 1, x: 70, y: 60, w: 400, name: 'Nummer' }), ...ringPhoto(760, 330, 520, i % 2 ? '#4CAF50' : AC, 'photo' + (i + 2)), T({ text: txt, font: M, size: 78, upper: true, lh: 1.1, x: 70, y: 720, w: 940, name: 'Punkt ' + (i + 1) }), texEl('strich', { color: AC, seed: 70 + i, x: 70, y: 1180, w: 420, h: 36 }), slashEl(910, 1250, 110, 30, '#F26A2E')]; return { bg: '#ffffff', els }; };
    const last = [sky(.55), T({ text: sv('cta', 'Komm zum Probetraining!'), font: M, size: 96, upper: true, align: 'center', lh: 1.08, x: 60, y: 160, w: 960, slot: 'cta', name: 'Aufruf' }), ...qrSet(url, 365, 520, 350, { bracket: AC }), T({ text: p.web || '', font: 'Archivo Black', size: 46, upper: true, align: 'center', x: 60, y: 920, w: 960, name: 'Web' }), logoEl('ci:logo', 0, 1120, 130, 500)];
    last[last.length - 1].x = (1080 - last[last.length - 1].w) / 2;
    pages = [{ bg: '#111111', els: cover }, slide(0, pts[0] || ''), slide(1, pts[1] || pts[0] || ''), { bg: '#ffffff', els: last }];
    if (pts[2]) pages.splice(3, 0, slide(2, pts[2]));
  }
  const mark = e => { if (e.type === 'text' && e.slot && DEFS[e.slot] !== undefined) e.dflt = e.text; if (e.type === 'text' && ['brand1', 'brand2'].includes(e.slot)) e.fitOne = true; };
  out.forEach(mark); if (pages) pages.forEach(p => p.els.forEach(mark));
  return { native, bg, els: out, pages };
}
function fitStyle(t, W, Hh) {
  const [W0, H0] = t.native, s = Math.min(W / W0, Hh / H0), ox = (W - W0 * s) / 2, oy = (Hh - H0 * s) / 2;
  const fitEls = list => list.map(e => {
    if (e.full) { Object.assign(e, { x: 0, y: 0, w: W, h: Hh }); delete e.full; return e; }
    if (e.band) { const b = e.band; delete e.band; if (b === 'bottom') { e.h = e.h * s; e.y = Hh - (H0 - e.y) * s; e.x = 0; e.w = W; } else { e.h = e.h * s; e.y = e.y * s; e.x = 0; e.w = W; } return e; }
    e.x = ox + e.x * s; e.y = oy + e.y * s; e.w *= s; e.h *= s;
    if (e.type === 'text') { e.size = r1(e.size * s); if (e.size0 != null) e.size0 *= s; e.ls = (e.ls || 0) * s; if (e.hl) { e.hl.pad *= s; e.hl.r *= s; } if (e.ts) e.ts.w *= s; }
    if (e.sw) e.sw *= s; if (e.sh) e.sh = { ...e.sh, x: e.sh.x * s, y: e.sh.y * s, b: e.sh.b * s }; if (e.r) e.r *= s;
    for (const k of ['x', 'y', 'w', 'h']) e[k] = r1(e[k]); if (e.type === 'text') fit(e);
    return e;
  });
  if (t.pages) return { pages: t.pages.map(p => ({ bg: p.bg, els: fitEls(p.els), ...(p.folds ? { folds: p.folds, flabels: p.flabels } : {}) })) };
  return { bg: t.bg, els: fitEls(t.els) };
}

/* ===== Vorlagen ===== */
const BASIS = [['bericht', 'Bericht mit Foto', 'basis'], ['termin', 'Termin / Ankündigung', 'basis'], ['ergebnis', 'Ergebnis / Platzierung', 'basis'], ['zitat', 'Zitat / Statement', 'basis'], ['mitglied', 'Mitmachen / Werbung', 'basis'], ['glas', 'Foto mit Glas-Kachel', 'basis'], ['visitenkarte', 'Visitenkarte schlicht (2 Seiten)', 'klein'], ['leer', 'Leere Fläche', 'basis']];
const TPLS = [...STYLE_TPLS.map(t => [t[0], t[1], t[2], t[3]]), ...BASIS];
function stackY(list, y, gaps) { list.forEach((e, i) => { if (!e) return; e.y = r1(y); y += e.h + (gaps[i] ?? 0); }); return y; }
function blockH(list, gaps) { return list.reduce((s, e, i) => e ? s + e.h + (i < list.length - 1 ? (gaps[i] ?? 0) : 0) : s, 0); }
function pill(txt, x, y, u, fill, color) {
  const size = 26 * u, padX = 18 * u, t = mk('text', { text: txt, font: 'ci:head', size, weight: 700, upper: true, ls: 3 * u, color, x: x + padX, y: 0, w: 4000, slot: 'label', name: 'Rubrik' });
  t.w = r1(textW(txt.toLocaleUpperCase('de-DE'), size, 700, 'ci:head', 3 * u) + 4); fit(t);
  const r = mk('rect', { fill, x, y, w: r1(t.w + padX * 2), h: r1(t.h + 18 * u), r: r1((t.h + 18 * u) / 2), name: 'Rubrik-Fläche' });
  t.y = r1(y + 9 * u); return [r, t];
}
function buildTpl(name, W, Hh, s) {
  if (STYLE_TPLS.some(t => t[0] === name)) return fitStyle(buildStyle(name), W, Hh);
  const p = prof(), land = W / Hh > 1.3, u = (land ? Math.min(Hh * 1.5, W / 1.78) : Math.min(W, Hh)) / 1080, tall = Hh / W > 1.5, up = !!p.headUpper;
  let m = Math.round(64 * u * (land ? 1.1 : 1)); if (isPrint()) m = Math.max(m, (S.doc.print.safe + 2) * PXMM);
  const photo = (o) => mk('image', Object.assign({ img: s.photo || null, fit: 'cover', slot: 'photo', name: 'Foto' }, o));
  const T = (o) => mk('text', o);
  let bg = 'ci:light', out = [];
  if (name === 'leer') return { bg: 'ci:light', els: [] };
  if (name === 'visitenkarte') {
    const front = [], back = [], fu = Hh / 208;
    front.push(mk('wave', { fill: 'ci:secondary', x: 0, y: r1(Hh * .72), w: W, h: r1(Hh * .28), amp: .3, n: 1.4, name: 'Welle' }));
    const lg = logoEl('ci:logoLight', 0, 0, Hh * .3, W * .6); lg.x = r1((W - lg.w) / 2); lg.y = r1(Hh * .26); front.push(lg);
    const cl = T({ text: p.claim, font: 'ci:head', size: r1(11 * fu), weight: 600, color: '#ffffff', align: 'center', x: m, w: W - 2 * m, name: 'Claim' }); cl.y = r1(lg.y + lg.h + 10 * fu); front.push(cl);
    const nm = T({ text: s.name, font: 'ci:head', size: r1(17 * fu), weight: 800, color: 'ci:primary', x: m, w: W * .62, slot: 'name', name: 'Name' });
    const rl = T({ text: s.role, size: r1(10 * fu), weight: 600, color: 'ci:accent', x: m, w: W * .62, slot: 'role', name: 'Funktion' });
    const bar = mk('rect', { fill: 'ci:accent', x: m, y: 0, w: r1(26 * fu), h: r1(2.5 * fu), r: r1(1.2 * fu), name: 'Akzent' });
    const ct = T({ text: [s.phone, s.mail, p.web, p.address].filter(Boolean).join('\n'), size: r1(9 * fu), color: 'ci:dark', lh: 1.45, x: m, w: W * .62, name: 'Kontakt' });
    stackY([nm, rl, bar, ct], m, [3 * fu, 9 * fu, 9 * fu]);
    const lg2 = logoEl('ci:logo', 0, 0, Hh * .2, W * .28); lg2.x = r1(W - m - lg2.w); lg2.y = r1(Hh - m - lg2.h);
    back.push(nm, rl, bar, ct, lg2);
    return { pages: [{ bg: 'ci:primary', els: front }, { bg: '#ffffff', els: back }] };
  }
  if (name === 'bericht') {
    if (!land) {
      const ph = Hh * (tall ? .54 : .55);
      out.push(photo({ x: 0, y: 0, w: W, h: r1(ph) }), mk('wave', { fill: 'ci:light', x: 0, y: r1(ph - 70 * u), w: W, h: r1(150 * u), amp: .3, n: 1.4, phase: .1, name: 'Welle' }));
      const [pr, pt] = pill(s.label || 'Bericht', m, ph + 40 * u, u, 'ci:accent', '#ffffff');
      const hl = T({ text: s.headline, font: 'ci:head', size: r1((tall ? 112 : 82) * u), weight: 800, color: 'ci:primary', lh: 1.04, upper: up, x: m, w: W - 2 * m, slot: 'headline', name: 'Überschrift' });
      const sb = T({ text: s.sub, font: 'ci:body', size: r1((tall ? 46 : 36) * u), color: 'ci:dark', lh: 1.35, x: m, w: W - 2 * m, slot: 'sub', name: 'Unterzeile' });
      const lg = logoEl('ci:logo', 0, 0, (tall ? 120 : 104) * u, 340 * u); lg.x = r1(W - m - lg.w); lg.y = r1(Hh - m - lg.h);
      if (tall) { const bh = pr.h + 26 * u + blockH([hl, sb], [22 * u]); const y0 = Math.max(ph + 40 * u, ph + (lg.y - ph - bh) * .4); pr.y = r1(y0); pt.y = r1(y0 + 9 * u); }
      stackY([hl, sb], pr.y + pr.h + 26 * u, [22 * u]);
      const wb = T({ text: p.web || p.claim, size: r1(28 * u), weight: 700, color: 'ci:primary', x: m, w: W * .5, name: 'Web' }); wb.y = r1(Hh - m - lg.h / 2 - wb.h / 2);
      out.push(pr, pt, hl, sb, lg, wb);
    } else {
      out.push(photo({ x: r1(W * .5), y: 0, w: r1(W * .5), h: Hh }), mk('wave', { fill: 'ci:light', x: r1(W * .5 + 40 * u - Hh / 2), y: r1(Hh / 2 - 70 * u), w: Hh, h: r1(140 * u), rot: 90, amp: .3, n: 1.3, name: 'Welle' }));
      const cw = W * .5 - m * 1.6;
      const [pr, pt] = pill(s.label || 'Bericht', m, 0, u, 'ci:accent', '#ffffff');
      const hl = T({ text: s.headline, font: 'ci:head', size: r1(84 * u), weight: 800, color: 'ci:primary', lh: 1.04, upper: up, x: m, w: cw, slot: 'headline', name: 'Überschrift' });
      const sb = T({ text: s.sub, size: r1(36 * u), color: 'ci:dark', lh: 1.35, x: m, w: cw, slot: 'sub', name: 'Unterzeile' });
      const lg = logoEl('ci:logo', m, 0, 84 * u, 260 * u);
      const bh = blockH([pr, hl, sb], [24 * u, 20 * u]); const y0 = Math.max(m, (Hh - lg.h - 30 * u - bh) / 2);
      pr.y = r1(y0); pt.y = r1(y0 + 9 * u); stackY([hl, sb], y0 + pr.h + 24 * u, [20 * u]);
      lg.y = r1(Hh - m - lg.h); out.push(pr, pt, hl, sb, lg);
    }
  }
  if (name === 'termin') {
    bg = 'ci:primary';
    if (s.photo) out.push(photo({ x: 0, y: 0, w: W, h: Hh }), mk('rect', { fill: 'ci:primary', op: .84, x: 0, y: 0, w: W, h: Hh, name: 'Farbschleier' }));
    out.push(mk('wave', { fill: 'ci:secondary', x: 0, y: r1(Hh - 250 * u), w: W, h: r1(250 * u), amp: .28, n: land ? 2 : 1.3, name: 'Welle hinten' }),
      mk('wave', { fill: 'ci:dark', op: .55, x: 0, y: r1(Hh - 170 * u), w: W, h: r1(170 * u), amp: .3, n: land ? 2.6 : 1.7, phase: .35, name: 'Welle vorn' }));
    const lg = logoEl('ci:logoLight', m, m, 96 * u, 300 * u);
    const d = (land ? 290 : 300) * u;
    const circ = s.day ? mk('ellipse', { fill: 'ci:accent', x: r1(W - m - d), y: land ? r1((Hh - d) / 2 - 30 * u) : m, w: r1(d), h: r1(d), name: 'Datumskreis', sh: { x: 0, y: r1(14 * u), b: r1(40 * u), c: '#000000', a: .28 } }) : null;
    const items = [circ];
    if (circ) {
      const dy = T({ text: s.day, font: 'ci:head', size: r1(128 * u), weight: 900, color: 'ci:dark', align: 'center', lh: 1, x: circ.x, w: circ.w, slot: 'day', name: 'Tag' });
      const mo = T({ text: s.month, font: 'ci:head', size: r1(44 * u), weight: 800, color: 'ci:dark', align: 'center', upper: true, ls: 2 * u, lh: 1, x: circ.x, w: circ.w, slot: 'month', name: 'Monat' });
      stackY([dy, mo], circ.y + (circ.h - (dy.h + mo.h + 6 * u)) / 2, [6 * u]); items.push(dy, mo);
    }
    const cw = land ? W - 2 * m - d - 50 * u : W - 2 * m;
    const lb = T({ text: s.label || 'Termin', font: 'ci:head', size: r1(30 * u), weight: 700, upper: true, ls: 4 * u, color: 'ci:accent', x: m, w: cw, slot: 'label', name: 'Rubrik' });
    const hl = T({ text: s.headline, font: 'ci:head', size: r1((land ? 86 : 100) * u), weight: 800, color: '#ffffff', lh: 1.02, upper: up, x: m, w: cw, slot: 'headline', name: 'Überschrift' });
    const sb = T({ text: s.sub, size: r1(38 * u), color: '#ffffff', op: .92, lh: 1.35, x: m, w: cw, slot: 'sub', name: 'Unterzeile' });
    const pl = s.place ? T({ text: s.place, size: r1(32 * u), weight: 700, color: '#ffffff', x: m + 30 * u, w: cw - 30 * u, slot: 'place', name: 'Ort' }) : null;
    const mark = pl ? mk('rect', { fill: 'ci:accent', x: m, y: 0, w: r1(12 * u), h: r1(pl.h), r: r1(6 * u), name: 'Ort-Markierung' }) : null;
    const bh = blockH([lb, hl, sb, pl], [16 * u, 22 * u, 28 * u]);
    const y0 = land ? Math.max(m + lg.h + 30 * u, (Hh - 120 * u - bh) / 2) : Math.max((circ ? circ.y + circ.h : m + lg.h) + 50 * u, (Hh - 250 * u - bh) * .55);
    stackY([lb, hl, sb, pl], y0, [16 * u, 22 * u, 28 * u]); if (mark) mark.y = pl.y;
    out.push(...items.filter(Boolean), lg, lb, hl, sb); if (pl) out.push(mark, pl);
  }
  if (name === 'ergebnis') {
    bg = 'ci:dark';
    out.push(photo({ x: 0, y: 0, w: W, h: Hh }));
    const panel = !land ? mk('rect', { fill: 'ci:primary', x: 0, y: r1(Hh * .42), w: W, h: r1(Hh * .58), name: 'Verlauf', grad: { type: 'linear', angle: 90, c1: 'ci:primary', a1: 0, c2: 'ci:primary', a2: .96 } })
      : mk('rect', { fill: 'ci:primary', x: 0, y: 0, w: r1(W * .62), h: Hh, name: 'Verlauf', grad: { type: 'linear', angle: 0, c1: 'ci:primary', a1: .97, c2: 'ci:primary', a2: 0 } });
    out.push(panel);
    const cw = land ? W * .5 - 2 * m : W - 2 * m;
    const nb = T({ text: s.number || '1.', font: 'ci:head', size: r1((land ? 200 : 230) * u), weight: 900, color: 'ci:accent', lh: .95, x: m, w: cw, slot: 'number', name: 'Platzierung', sh: { x: 0, y: r1(8 * u), b: r1(30 * u), c: '#000000', a: .3 } });
    const hl = T({ text: s.headline, font: 'ci:head', size: r1((land ? 72 : 82) * u), weight: 800, color: '#ffffff', lh: 1.04, upper: up, x: m, w: cw, slot: 'headline', name: 'Überschrift' });
    const sb = T({ text: s.sub, size: r1(36 * u), color: '#ffffff', op: .92, lh: 1.35, x: m, w: cw, slot: 'sub', name: 'Unterzeile' });
    const lg = logoEl('ci:logoLight', 0, 0, 84 * u, 260 * u);
    const bh = blockH([nb, hl, sb], [10 * u, 18 * u]);
    if (!land) { const y0 = Math.max(Hh * .5, Hh - m - lg.h - 40 * u - bh); stackY([nb, hl, sb], y0, [10 * u, 18 * u]); lg.x = r1(W - m - lg.w); lg.y = r1(m); }
    else { stackY([nb, hl, sb], Math.max(m, (Hh - bh - lg.h - 30 * u) / 2), [10 * u, 18 * u]); lg.x = m; lg.y = r1(Hh - m - lg.h); }
    out.push(nb, hl, sb, lg);
  }
  if (name === 'glas') {
    bg = 'ci:dark';
    out.push(photo({ x: 0, y: 0, w: W, h: Hh }));
    const cw = land ? W * .48 : W - 2 * m, pad = 44 * u;
    const hl = T({ text: s.headline, font: 'ci:head', size: r1((land ? 70 : 78) * u), weight: 800, color: '#ffffff', lh: 1.05, upper: up, x: 0, w: cw - 2 * pad, slot: 'headline', name: 'Überschrift' });
    const sb = T({ text: s.sub, size: r1(34 * u), color: '#ffffff', lh: 1.35, x: 0, w: cw - 2 * pad, slot: 'sub', name: 'Unterzeile' });
    const [pr, pt] = pill(s.label || 'News', 0, 0, u, 'ci:accent', '#ffffff');
    const bh = blockH([pr, hl, sb], [22 * u, 18 * u]) + pad * 2;
    const gx = m, gy = land ? (Hh - bh) / 2 : Hh - m - bh - 20 * u;
    const glass = mk('rect', { fill: '#ffffff', x: r1(gx), y: r1(gy), w: r1(cw), h: r1(bh), r: r1(36 * u), name: 'Glas-Kachel', grad: { type: 'linear', angle: 45, c1: '#ffffff', a1: .32, c2: '#ffffff', a2: .1 }, stroke: '#ffffff', sw: r1(2 * u), sh: { x: 0, y: r1(20 * u), b: r1(60 * u), c: '#000000', a: .3 } });
    pr.x = r1(gx + pad); pt.x = r1(gx + pad + 18 * u); pr.y = r1(gy + pad); pt.y = r1(gy + pad + 9 * u);
    hl.x = sb.x = r1(gx + pad); stackY([hl, sb], gy + pad + pr.h + 22 * u, [18 * u]);
    const lg = logoEl('ci:logoLight', 0, 0, 84 * u, 260 * u); lg.x = r1(W - m - lg.w); lg.y = r1(m);
    out.push(glass, pr, pt, hl, sb, lg);
  }
  if (name === 'zitat') {
    out.push(mk('ellipse', { fill: 'ci:secondary', op: .14, x: r1(W - 430 * u), y: r1(-280 * u), w: r1(720 * u), h: r1(720 * u), name: 'Kreis Deko' }));
    const ph = s.photo ? (land ? Hh * .56 : 250 * u) : 0;
    const tx = land && ph ? m + ph + 60 * u : m, cw = W - tx - m;
    const qm = T({ text: '“', font: 'Montserrat', size: r1(300 * u), weight: 900, color: 'ci:accent', lh: 1, x: tx - 8 * u, w: r1(200 * u), name: 'Anführungszeichen' });
    const qt = T({ text: s.quote, font: 'ci:head', size: r1((land ? 52 : ph ? 60 : 74) * u), weight: 600, color: 'ci:dark', lh: 1.24, x: tx, w: cw, slot: 'quote', name: 'Zitat' });
    const au = T({ text: '– ' + (s.author || ''), prefix: '– ', size: r1(32 * u), weight: 700, color: 'ci:primary', x: tx, w: cw, slot: 'author', name: 'Autor' });
    const lg = logoEl('ci:logo', 0, 0, 96 * u, 280 * u);
    const bh = blockH([qt, au], [30 * u]);
    const y0 = land ? (Hh - bh) / 2 + 40 * u : ph ? Math.max(m + 210 * u, (Hh - ph - lg.h - bh) * .42 + 90 * u) : Math.max(m + 210 * u, (Hh - bh) / 2 + 40 * u);
    qm.y = r1(y0 - 220 * u); stackY([qt, au], y0, [30 * u]);
    out.push(qm, qt, au);
    if (ph) out.push(photo({ x: m, y: land ? r1((Hh - ph) / 2) : r1(Hh - m - ph), w: r1(ph), h: r1(ph), mask: 'circle' }));
    lg.x = r1(W - m - lg.w); lg.y = r1(Hh - m - lg.h); out.push(lg);
  }
  if (name === 'mitglied') {
    bg = 'ci:secondary';
    let top = m;
    if (s.photo) {
      if (!land) { const ph = Hh * .4; out.push(photo({ x: 0, y: 0, w: W, h: r1(ph) }), mk('wave', { fill: 'ci:secondary', x: 0, y: r1(ph - 70 * u), w: W, h: r1(150 * u), amp: .3, n: 1.2, phase: .5, name: 'Welle' })); top = ph + 60 * u; }
      else out.push(photo({ x: r1(W * .55), y: 0, w: r1(W * .45), h: Hh }));
    }
    const cw = land && s.photo ? W * .55 - 2 * m : W - 2 * m, big = !s.photo && !land ? 1.22 : 1;
    if (!s.photo && !land) out.push(mk('wave', { fill: 'ci:primary', x: 0, y: r1(Hh - 230 * u), w: W, h: r1(230 * u), amp: .26, n: 1.3, phase: .2, name: 'Welle' }));
    const lb = T({ text: s.label || 'Mach mit', font: 'ci:head', size: r1(30 * u), weight: 700, upper: true, ls: 4 * u, color: 'ci:accent', x: m, w: cw, slot: 'label', name: 'Rubrik' });
    const hl = T({ text: s.headline, font: 'ci:head', size: r1((land ? 80 : 92) * u * big), weight: 800, color: '#ffffff', lh: 1.03, upper: up, x: m, w: cw, slot: 'headline', name: 'Überschrift' });
    const pt = T({ text: String(s.points || '').split('\n').filter(Boolean).map(l => '— ' + l).join('\n'), size: r1(36 * u * big), weight: 600, color: '#ffffff', lh: 1.5, x: m, w: cw, slot: 'points', name: 'Punkte' });
    const ctaSize = 34 * u * big, ctaTxt = s.cta || 'Jetzt mitmachen';
    const ct = T({ text: ctaTxt, font: 'ci:head', size: r1(ctaSize), weight: 800, color: 'ci:dark', align: 'center', x: 0, w: 4000, slot: 'cta', name: 'Button-Text' });
    ct.w = r1(Math.min(cw - 60 * u, textW(ctaTxt, ctaSize, 800, 'ci:head') + 6)); fit(ct);
    const cb = mk('rect', { fill: 'ci:accent', x: m, y: 0, w: r1(ct.w + 64 * u), h: r1(ct.h + 40 * u), r: r1((ct.h + 40 * u) / 2), name: 'Button', sh: { x: 0, y: r1(10 * u), b: r1(30 * u), c: '#000000', a: .25 } });
    ct.x = r1(m + 32 * u);
    const lg = logoEl('ci:logoLight', 0, 0, 90 * u, 280 * u);
    const bh = blockH([lb, hl, pt, cb], [16 * u, 30 * u, 40 * u]);
    const y0 = land ? Math.max(m, (Hh - bh - lg.h - 30 * u) / 2) : Math.max(top, top + (Hh - top - m - lg.h - 40 * u - bh) * (s.photo ? .4 : .62));
    stackY([lb, hl, pt, cb], y0, [16 * u, 30 * u, 40 * u]); ct.y = r1(cb.y + 20 * u);
    lg.x = land ? m : r1(W - m - lg.w); lg.y = r1(Hh - m - lg.h);
    const wb = !land ? T({ text: p.web || p.claim, size: r1(28 * u), weight: 700, color: '#ffffff', x: m, w: W * .5, name: 'Web' }) : null;
    if (wb) wb.y = r1(Hh - m - lg.h / 2 - wb.h / 2);
    out.push(lb, hl, pt, cb, ct, lg); if (wb) out.push(wb);
  }
  return { bg, els: out };
}
function applyTpl(name) {
  if (/^flyer_(wickelfalz|modern)$/.test(name) && S.fmt !== 'dl6') { S.doc.tpl = null; setFormat('dl6'); toast('Format: Klappflyer DIN lang (offen, A4 quer) mit Beschnitt', 3000); }
  syncSlots(); const t = buildTpl(name, S.doc.w, S.doc.h, S.slots);
  if (t.pages) { S.doc.pages = t.pages.map(p => ({ id: uid(), bg: p.bg, els: p.els, ...(p.folds ? { folds: p.folds, flabels: p.flabels } : {}) })); S.pg = 0; }
  else { if (S.doc.pages.length > 1 && /karussell|visitenkarte|vk_stil|flyer_wickelfalz|flyer_modern/.test(S.doc.tpl || '')) { S.doc.pages = [page()]; S.pg = 0; } page().els = t.els; page().bg = t.bg; }
  S.doc.tpl = name; S.sel = []; renderAll(); commit(); if (S.tab === 'tpl') renderSide();
  try { trackUse(name); lesbarCurrent(true); } catch (e) { }
}

/* ===== Format ===== */
function fmtName() { const d = S.doc; if (SCREEN[S.fmt]) return SCREEN[S.fmt].n; if (PRINT[S.fmt]) return PRINT[S.fmt].n; if (d.print) return `Eigenes Format ${fmtMM(d.print.wmm)} × ${fmtMM(d.print.hmm)}`; return `Eigenes Format ${d.w} × ${d.h} px`; }
const fmtMM = v => v >= 1000 ? (r1(v / 10) + '').replace('.', ',') + ' cm' : (r1(v) + '').replace('.', ',') + ' mm';
function autoPrint(wmm, hmm) { const m = Math.max(wmm, hmm); return { bleed: m <= 450 ? 3 : m <= 1200 ? 5 : 10, safe: m <= 150 ? 4 : m <= 450 ? 6 : m <= 1200 ? 12 : 40, dpi: m <= 450 ? 300 : m <= 900 ? 200 : m <= 1300 ? 150 : 100 }; }
function setFormat(key, custom) {
  const d = S.doc, ow = d.w, oh = d.h; let w, h, print = null;
  if (SCREEN[key]) { w = SCREEN[key].w; h = SCREEN[key].h; }
  else if (PRINT[key]) { const f = PRINT[key]; print = { wmm: f.mm[0], hmm: f.mm[1], bleed: f.b, safe: f.s, dpi: f.dpi, prod: f.prod, guides: true, marks: true }; }
  else if (custom) { if (custom.px) { w = custom.w; h = custom.h; } else { const a = autoPrint(custom.wmm, custom.hmm); print = { wmm: custom.wmm, hmm: custom.hmm, bleed: custom.bleed ?? a.bleed, safe: a.safe, dpi: a.dpi, prod: custom.prod || 'eigen', guides: true, marks: true }; } }
  if (print) { w = r1(print.wmm * PXMM); h = r1(print.hmm * PXMM); }
  S.fmt = key; d.print = print; d.w = w; d.h = h;
  if (d.tpl && (d.pages.length === 1 || d.tpl === 'visitenkarte')) { applyTpl(d.tpl); toast(fmtName() + ' – Vorlage neu angeordnet'); }
  else {
    const sx = w / ow, sy = h / oh, s = Math.min(sx, sy);
    for (const pg of d.pages) for (const el of pg.els) { const cx = (el.x + el.w / 2) * sx, cy = (el.y + el.h / 2) * sy; el.w *= s; el.h *= s; if (el.type === 'text') { el.size = r1(el.size * s); if (el.size0 != null) el.size0 *= s; fit(el); } if (el.sw) el.sw *= s; if (el.sh) { el.sh.x *= s; el.sh.y *= s; el.sh.b *= s; } el.x = r1(cx - el.w / 2); el.y = r1(cy - el.h / 2); }
    renderAll(); commit();
  }
  $('#fmt').value = (SCREEN[key] || PRINT[key]) ? key : 'custom'; updFmtLabel();
  if (S.tab === 'druck') renderSide();
}
function updFmtLabel() { const o = $('#fmt option[value="custom"]'); if (o) o.textContent = (SCREEN[S.fmt] || PRINT[S.fmt]) ? 'Eigenes Format …' : fmtName(); }

/* ===== Institution ===== */
function setInst(k) {
  S.inst = k; applyAccent(); renderInst();
  loadFonts().then(() => { S.doc.pages.forEach(p => p.els.forEach(fit)); renderStage(); renderPages(); });
  S.doc.pages.forEach(p => p.els.forEach(fit)); renderAll(); renderSide(); autosave(); pipCache = null;
}
function applyAccent() { const c = prof().colors; document.documentElement.style.setProperty('--ci', c.primary); document.documentElement.style.setProperty('--ci2', c.secondary); document.documentElement.style.setProperty('--cia', c.accent); }
function renderInst() { $('#inst').innerHTML = Object.keys(P).map(k => `<button data-inst="${k}" class="${k === S.inst ? 'on' : ''}" title="${esc(P[k].name)}"><i style="background:${esc(P[k].colors.primary)}"></i>${esc(P[k].tab || P[k].short)}</button>`).join('') + '<button data-inst-add="1" title="Neues Profil anlegen" aria-label="Neues Profil anlegen">+</button>'; }
function addInst() { const k = 'p' + uid(); P[k] = BLANK(NEWNAME); setInst(k); gotoTab('ci'); saveProfiles(); toast('Neues Profil – Name, Farben und Logo trägst du im Reiter CI ein.', 5000); }
$('#inst').addEventListener('click', e => { if (e.target.closest('[data-inst-add]')) return addInst(); const b = e.target.closest('[data-inst]'); if (b) setInst(b.dataset.inst); });
function loadFonts() {
  const list = new Set(); for (const p of Object.values(P)) { list.add(p.fontHead); list.add(p.fontBody); }
  for (const pg of S.doc?.pages || []) for (const el of pg.els) if (el.type === 'text') list.add(fnt(el.font));
  const jobs = []; for (const f of list) for (const w of [400, 600, 700, 800, 900]) jobs.push(document.fonts.load(`${w} 40px "${f}"`).catch(() => { }));
  return Promise.all(jobs);
}

/* ===== Seitenleiste ===== */
const side = $('#side');
$('#rail').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (!b) return; S.tab = b.dataset.tab; $$('#rail button').forEach(x => x.classList.toggle('on', x === b)); renderSide(); side.scrollTop = 0; });
function renderSide() {
  ({ home: renderHome, cr: b => CR.mode === 'plan' ? renderPlan(b) : renderCreator(b), lib: renderLib, ki: renderKI, tpl: renderTpls, add: renderAdd, vec: renderVec, col: renderCol, lay: renderLayTab, druck: renderDruck, ci: renderCI, prj: renderPrj })[S.tab]?.(side);
}
function gotoTab(t) { S.tab = t; $$('#rail button').forEach(x => x.classList.toggle('on', x.dataset.tab === t)); renderSide(); }

/* Vorlagen */
const NATIVE_FMT = { '1080x1350': 'ig45', '1080x1080': 'ig11', '1080x1920': 'story', '1080x2541': 'ru', '990x2100': 'dl', '1800x600': 'bn3', '1280x720': 'yt', '1020x660': 'vk' };
const ASP_N = { ig45: '4:5', ig11: '1:1', story: '9:16', ru: 'Roll-up', dl: 'DIN lang', bn3: 'Banner 3:1', yt: '16:9', vk: 'Visitenkarte' };
function renderTpls(box) {
  syncSlots(); const d = S.doc, cat = S.tplCat || 'alle';
  const list = cat === 'top' ? topTpls(40) : TPLS.filter(t => cat === 'alle' || t[2] === cat);
  box.innerHTML = `<h2>Vorlagen</h2><p class="hint">${TPLS.length} Vorlagen im Design von <b>${esc(prof().short)}</b>, gerade für ${esc(fmtName())}. Texte und Fotos wandern mit.</p>
  <div class="hsearch"><input type="search" id="tplQ" placeholder="Vorlage suchen, z. B. Termin, Zitat, Ergebnis …" value="${esc(S.tplQ || '')}" autocomplete="off"></div>
  <div class="chips" style="margin-bottom:12px">${CATS.map(([k, n]) => `<button class="chip${cat === k ? ' on' : ''}" data-tcat="${k}">${n}</button>`).join('')}</div>
  <div class="tpls">${list.map(([k, n, c, nat]) => {
    let t; try { t = buildTpl(k, d.w, d.h, S.slots); } catch (e) { console.error(k, e); return ''; }
    const pg = t.pages ? t.pages[0] : t, nf = nat && NATIVE_FMT[nat.join('x')], off = nat && Math.abs(Math.log((d.w / d.h) / (nat[0] / nat[1]))) > .15;
    return `<div class="tpl${d.tpl === k ? ' on' : ''}" data-tpl="${k}" role="button" tabindex="0"><svg viewBox="0 0 ${d.w} ${d.h}" style="${col(pg.bg) ? '' : 'background:#fff'}">${pageSvg({ bg: pg.bg, els: pg.els }, 'thumb')}</svg><b>${esc(n)}</b>${nf ? `<span class="tfmt">${off ? `<button class="chip mini" data-tplfmt="${k}" data-fmtk="${nf}">für ${ASP_N[nf]} anlegen</button>` : `<i>ideal: ${ASP_N[nf]}</i>`}</span>` : ''}</div>`;
  }).join('')}</div><p class="foot">Vorlagen passen sich jedem Format an; „für … anlegen“ stellt das ideale Format ein. Danach ist jedes Element frei verschiebbar, drehbar und skalierbar.</p>`;

  if (S.tplQ) box.querySelectorAll('.tpl').forEach(t => t.style.display = t.textContent.toLowerCase().includes(S.tplQ) ? '' : 'none');}
side.addEventListener('click', e => {
  const c = e.target.closest('[data-tcat]'); if (c) { S.tplCat = c.dataset.tcat; renderTpls(side); return; }
  const f = e.target.closest('[data-tplfmt]'); if (f) { S.doc.tpl = f.dataset.tplfmt; setFormat(f.dataset.fmtk); applyTpl(f.dataset.tplfmt); toast('Format und Vorlage angelegt'); return; }
  const b = e.target.closest('[data-tpl]'); if (b) { applyTpl(b.dataset.tpl); toast('Vorlage angewendet – Strg+Z macht es rückgängig'); }
});

/* Elemente */
const ICONS = {
  anker: ['Anker', '<g fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4.5" r="2.5"/><path d="M12 7v14"/><path d="M8 10.5h8"/><path d="M4 13c0 4.4 3.6 8 8 8s8-3.6 8-8"/><path d="M2.5 14.5 4 13l1.5 1.5"/><path d="M18.5 14.5 20 13l1.5 1.5"/></g>'],
  boot: ['Segelboot', '<path d="M11 2v13H4z"/><path d="M13 5l7 10h-7z"/><path d="M2 17h20l-3 4H5z"/>'],
  ring: ['Rettungsring', '<path fill-rule="evenodd" d="M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0z M7 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0z"/>'],
  rad: ['Steuerrad', '<g fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="1.6"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.9 4.9l2.9 2.9M16.2 16.2l2.9 2.9M4.9 19.1l2.9-2.9M16.2 7.8l2.9-2.9"/></g>'],
  kompass: ['Kompassrose', '<path d="M12 1l2.2 8.8L23 12l-8.8 2.2L12 23l-2.2-8.8L1 12l8.8-2.2z"/>'],
  fisch: ['Fisch', '<path d="M2 12c3.5-5 10.5-6 15 0-4.5 6-11.5 5-15 0z"/><path d="M16.5 12 22 7.5v9z"/>'],
  moewe: ['Möwe', '<path d="M2 10c3-2.5 6.5-2.5 10 1.5 3.5-4 7-4 10-1.5" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'],
  wimpel: ['Wimpel', '<path d="M5 2v20" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"/><path d="M6 3h13l-4 4.5 4 4.5H6z"/>'],
  leucht: ['Leuchtturm', '<path d="M9.5 4h5l1 3h-7z"/><path d="M9.6 8h4.8l1.6 13H8z"/><path d="M11 1h2v2h-2z"/>'],
  wellen: ['Wellenlinie', '<path d="M1 12c2.5-3 5-3 7.3 0s4.8 3 7.4 0 4.8-3 7.3 0" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"/>']
};
const ADD = [
  ['Text', [['h', 'Überschrift', '<text x="1" y="20" font-size="20" font-weight="800" fill="currentColor">Aa</text>'], ['sub', 'Unterzeile', '<text x="2" y="18" font-size="14" font-weight="600" fill="currentColor">Aa</text>'], ['body', 'Fließtext', '<path d="M2 6h30M2 12h30M2 18h22" stroke="currentColor" stroke-width="2"/>'], ['hl', 'Text mit Hintergrund', '<rect x="1" y="5" width="32" height="16" rx="4" fill="var(--ci)"/><path d="M6 13h22" stroke="#fff" stroke-width="2.5"/>']]],
  ['Formen', [['rect', 'Rechteck', '<rect x="4" y="3" width="26" height="20" fill="var(--ci)"/>'], ['round', 'Abgerundet', '<rect x="4" y="3" width="26" height="20" rx="7" fill="var(--ci)"/>'], ['ellipse', 'Kreis', '<circle cx="17" cy="13" r="11" fill="var(--ci)"/>'], ['tri', 'Dreieck', '<polygon points="17,2 31,24 3,24" fill="var(--ci)"/>'], ['star', 'Stern', '<polygon points="17,1 20.5,9.5 30,10 22.5,16 25,25 17,20 9,25 11.5,16 4,10 13.5,9.5" fill="var(--ci)"/>'], ['hex', 'Sechseck', '<polygon points="17,1 28,7 28,19 17,25 6,19 6,7" fill="var(--ci)"/>'], ['arrow', 'Pfeil', '<polygon points="2,9 20,9 20,3 32,13 20,23 20,17 2,17" fill="var(--ci)"/>'], ['heart', 'Herz', '<path d="M17 24C8 18 3 13 3 8c0-3 2.5-6 6-6 3 0 5 2 8 5 3-3 5-5 8-5 3.5 0 6 3 6 6 0 5-5 10-14 16z" fill="var(--ci)"/>'], ['bubble', 'Sprechblase', '<path d="M5 2h24a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H15l-6 5 1-5H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3z" fill="var(--ci)"/>'], ['blob', 'Blob', '<path d="M17 1c8 0 15 5 15 12s-6 12-14 12S2 21 3 13 9 1 17 1z" fill="var(--ci)"/>'], ['wave', 'Welle', '<path d="M0 12c5-6 9-6 14 0s9 6 14 0 6-5 6-3V26H0Z" fill="var(--ci)"/>'], ['line', 'Linie / Balken', '<rect x="2" y="11" width="30" height="4" rx="2" fill="var(--ci)"/>']]],
  ['Transparenz & Effekte', [['fade', 'Verlauf unten', '<defs><linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity="0"/><stop offset="1" stop-color="currentColor"/></linearGradient></defs><rect x="3" y="2" width="28" height="22" fill="url(#fd)"/>'], ['veil', 'Farbschleier', '<rect x="3" y="2" width="28" height="22" fill="var(--ci)" opacity=".45"/>'], ['glass', 'Glas-Kachel', '<rect x="3" y="3" width="28" height="20" rx="6" fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-opacity=".5"/>'], ['vign', 'Vignette', '<defs><radialGradient id="vg"><stop offset=".45" stop-color="currentColor" stop-opacity="0"/><stop offset="1" stop-color="currentColor"/></radialGradient></defs><rect x="3" y="2" width="28" height="22" fill="url(#vg)"/>'], ['cta', 'Button', '<rect x="2" y="6" width="30" height="14" rx="7" fill="var(--ci)"/><path d="M9 13h16" stroke="#fff" stroke-width="2"/>']]],
  ['Seesport-Stil', [['tx:aquarell', 'Aquarell-Himmel', '<rect x="1" y="1" width="32" height="24" rx="3" fill="#fff" stroke="currentColor" stroke-opacity=".2"/><path d="M1 4q8-4 16 0t16 0v8q-6 3-12 0t-20 2z" fill="var(--ci2)" opacity=".6"/>'], ['tx:nebel', 'Aquarell-Fleck', '<path d="M6 13c0-7 9-10 14-8s10 6 8 11-10 8-15 6-7-4-7-9z" fill="var(--ci2)" opacity=".45"/>'], ['tx:spritzer', 'Farbspritzer', '<circle cx="10" cy="15" r="5" fill="var(--cia)"/><circle cx="18" cy="9" r="1.6" fill="var(--cia)"/><circle cx="20" cy="18" r="1.2" fill="var(--cia)"/><circle cx="24" cy="12" r="2.4" fill="var(--cia)"/><circle cx="5" cy="7" r="1" fill="var(--cia)"/>'], ['ringfoto', 'Foto im Pinselring', '<circle cx="17" cy="13" r="10" fill="none" stroke="var(--cia)" stroke-width="3.5" stroke-dasharray="50 6"/><circle cx="17" cy="13" r="6.5" fill="currentColor" opacity=".25"/>'], ['tx:strich', 'Pinselstrich', '<path d="M3 15c8-3 20-4 28-2" stroke="#D7332B" stroke-width="5" stroke-linecap="round" fill="none"/>'], ['tx:papier', 'Papier', '<rect x="3" y="2" width="28" height="22" fill="#f1efe9" stroke="currentColor" stroke-opacity=".25"/><path d="M6 8l9 5 12-6" stroke="currentColor" stroke-opacity=".2" fill="none"/>'], ['flag', 'Dreifarb-Schwung', '<path d="M1 10c10-6 20 6 32 0v3C21 19 11 7 1 13z" fill="#1E293B"/><path d="M1 13c10-6 20 6 32 0v3C21 22 11 10 1 16z" fill="#64748B"/><path d="M1 16c10-6 20 6 32 0v3C21 25 11 13 1 19z" fill="#CBD5E1"/>'], ['corner', 'Eck-Schwünge', '<path d="M1 1h32v3C20 2 9 6 1 12z" fill="#1E293B"/><path d="M1 12C9 6 20 2 33 4v2C20 5 10 9 1 15z" fill="#64748B"/><path d="M1 25h32v-3c-13 2-24-2-32-8z" fill="#333"/>'], ['arrow2', 'Handpfeil', '<path d="M3 22C8 10 18 6 29 9M24 4l5 5-6 3" stroke="#F26A2E" stroke-width="2.5" fill="none" stroke-linecap="round"/>'], ['slash', 'Schrägstriche', '<path d="M5 22l5-18h4L9 22zM14 22l5-18h4l-5 18zM23 22l5-18h4l-5 18z" fill="#F26A2E"/>'], ['qr', 'QR-Code', '<rect x="9" y="5" width="16" height="16" fill="currentColor" opacity=".85"/><rect x="11" y="7" width="5" height="5" fill="var(--solid)"/><rect x="18" y="14" width="5" height="5" fill="var(--solid)"/>'], ['qrset', 'QR mit Klammern', '<path d="M6 8V4h4M24 4h4v4M28 18v4h-4M10 22H6v-4" stroke="var(--cia)" stroke-width="2.5" fill="none" stroke-linecap="round"/><rect x="11" y="7" width="12" height="12" fill="currentColor" opacity=".85"/>'], ['live', 'LIVE-Badge', '<rect x="3" y="8" width="28" height="11" rx="2.5" fill="#E5322D"/><circle cx="8" cy="13.5" r="2" fill="#fff"/><path d="M12 11v5h3M17 11v5M19 11l2 5 2-5M25 11v5h3M25 13.5h2.5M25 11h3" stroke="#fff" stroke-width="1.2" fill="none"/>'], ['abo', 'Abonnieren-Badge', '<rect x="1" y="8" width="32" height="11" rx="5.5" fill="#E5322D"/><path d="M6 13.5h22" stroke="#fff" stroke-width="2"/>'], ['tilt', 'Schräges Label', '<path d="M2 10l30-4v10L2 20z" fill="var(--cia)"/>'], ['bphoto', 'Foto mit Pinselrand', '<path d="M3 6l4 1 5-2 6 1 5-1 6 2 2 4-1 5 1 5-3 2-6-1-5 1-6-1-5 1-3-3 1-5-1-5z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2"/>']]],
  ['Maritim (Vektor)', Object.entries(ICONS).map(([k, v]) => ['ic:' + k, v[0], `<g transform="translate(5 1) scale(1)">${v[1].replace(/#000/g, 'currentColor').replace(/<path(?![^>]*fill=)/g, '<path fill="currentColor"')}</g>`])],
  ['Fotos & Logo', [['photo', 'Foto hochladen', '<rect x="3" y="4" width="28" height="19" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="11" r="3" fill="currentColor"/><path d="M5 21l9-7 6 5 4-3 6 5" stroke="currentColor" stroke-width="2" fill="none"/>'], ['ph', 'Foto-Platzhalter', '<rect x="3" y="4" width="28" height="19" rx="3" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 3"/>'], ['phc', 'Foto im Kreis', '<circle cx="17" cy="13" r="11" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 3"/>'], ['pha', 'Foto im Bogen', '<path d="M6 25V12a11 11 0 0 1 22 0v13z" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 3"/>'], ['logo', 'Logo farbig', '<rect x="5" y="4" width="24" height="18" rx="4" fill="none" stroke="var(--ci)" stroke-width="2"/><path d="M10 17l5-6 4 4 3-3 3 5" stroke="var(--ci)" stroke-width="2" fill="none"/>'], ['logoL', 'Logo hell', '<rect x="5" y="4" width="24" height="18" rx="4" fill="var(--ci)"/><path d="M10 17l5-6 4 4 3-3 3 5" stroke="#fff" stroke-width="2" fill="none"/>']]]
];
function renderAdd(box) {
  box.innerHTML = `<h2>Elemente</h2><p class="hint">Neue Elemente nehmen automatisch Farben und Schriften des gewählten Profils an.</p><div class="hsearch"><input type="search" id="addQ" placeholder="Element suchen, z. B. Anker, Sticker, Flagge …" autocomplete="off"></div>` + ADD.map(([g, list]) => `<h3>${g}</h3><div class="tools">${list.map(t => `<button class="tool" data-add="${t[0]}"><svg viewBox="0 0 34 26">${t[2]}</svg>${t[1]}</button>`).join('')}</div>`).join('') + addExtra() + `<p class="foot">Fotos und SVG-Dateien kannst du auch direkt auf die Arbeitsfläche ziehen.</p>`;
}
side.addEventListener('click', e => {
  const b = e.target.closest('[data-add]'); if (!b) return; const W = S.doc.w, Hh = S.doc.h, u = unitU(), k = b.dataset.add;
  const C = (w, h) => ({ x: r1((W - w) / 2), y: r1((Hh - h) / 2), w: r1(w), h: r1(h) });
  const sq = Math.min(W, Hh) * .32;
  if (k === 'h') addEl(mk('text', { text: 'Deine Überschrift', font: 'ci:head', size: r1(84 * u), weight: 800, color: 'ci:primary', lh: 1.05, upper: prof().headUpper, ...C(W * .8, 0), name: 'Überschrift' }));
  if (k === 'sub') addEl(mk('text', { text: 'Eine kurze Unterzeile', size: r1(40 * u), weight: 600, color: 'ci:dark', ...C(W * .7, 0), name: 'Unterzeile' }));
  if (k === 'body') addEl(mk('text', { text: 'Hier steht dein Text. Doppelklick oder rechts im Feld bearbeiten.', size: r1(30 * u), color: 'ci:dark', lh: 1.4, ...C(W * .6, 0), name: 'Fließtext' }));
  if (k === 'hl') addEl(mk('text', { text: 'Text mit Hintergrund', font: 'ci:head', size: r1(52 * u), weight: 800, color: '#ffffff', lh: 1.35, hl: { c: 'ci:accent', a: 1, pad: r1(14 * u), r: r1(8 * u) }, ...C(W * .7, 0), name: 'Text mit Hintergrund' }));
  if (k === 'rect') addEl(mk('rect', { ...C(sq * 1.4, sq) }));
  if (k === 'round') addEl(mk('rect', { ...C(sq * 1.4, sq), r: r1(36 * u), fill: 'ci:secondary', name: 'Abgerundet' }));
  if (k === 'ellipse') addEl(mk('ellipse', { ...C(sq, sq) }));
  if (k === 'tri') addEl(mk('tri', { ...C(sq, sq * .87) }));
  if (['star', 'hex', 'arrow', 'heart', 'bubble', 'blob'].includes(k)) { const w = k === 'arrow' ? sq * 1.5 : sq, h = k === 'arrow' ? sq * .7 : k === 'bubble' ? sq * .9 : sq, c = C(w, h); addEl(mkPreset(k, c.x, c.y, c.w, c.h, { fill: k === 'star' ? 'ci:accent' : 'ci:primary', name: b.textContent.trim() })); }
  if (k === 'wave') addEl(mk('wave', { x: 0, y: r1(Hh - 220 * u), w: W, h: r1(220 * u) }));
  if (k === 'line') addEl(mk('rect', { ...C(220 * u, 12 * u), r: r1(6 * u), fill: 'ci:accent', name: 'Balken' }));
  if (k === 'fade') addEl(mk('rect', { x: 0, y: r1(Hh * .45), w: W, h: r1(Hh * .55), fill: 'ci:dark', grad: { type: 'linear', angle: 90, c1: 'ci:dark', a1: 0, c2: 'ci:dark', a2: .9 }, name: 'Verlauf unten' }));
  if (k === 'veil') addEl(mk('rect', { x: 0, y: 0, w: W, h: Hh, fill: 'ci:primary', op: .55, blend: 'multiply', name: 'Farbschleier' }));
  if (k === 'glass') addEl(mk('rect', { ...C(W * .7, Hh * .3), r: r1(36 * u), fill: '#ffffff', grad: { type: 'linear', angle: 45, c1: '#ffffff', a1: .34, c2: '#ffffff', a2: .1 }, stroke: '#ffffff', sw: r1(2 * u), sh: { x: 0, y: r1(20 * u), b: r1(60 * u), c: '#000000', a: .3 }, name: 'Glas-Kachel' }));
  if (k === 'vign') addEl(mk('rect', { x: 0, y: 0, w: W, h: Hh, fill: '#000000', grad: { type: 'radial', c1: '#000000', a1: 0, c2: '#000000', a2: .7 }, name: 'Vignette' }));
  if (k === 'cta') {
    const t = mk('text', { text: 'Jetzt anmelden', font: 'ci:head', size: r1(36 * u), weight: 800, color: 'ci:dark', align: 'center', w: 600 * u, name: 'Button-Text' }); t.w = r1(textW(t.text, t.size, 800, 'ci:head') + 6); fit(t);
    const r = mk('rect', { fill: 'ci:accent', w: r1(t.w + 70 * u), h: r1(t.h + 40 * u), r: r1((t.h + 40 * u) / 2), name: 'Button', sh: { x: 0, y: r1(10 * u), b: r1(30 * u), c: '#000000', a: .25 } }); Object.assign(r, C(r.w, r.h)); t.x = r1(r.x + 35 * u); t.y = r1(r.y + 20 * u);
    const g = uid(); r.gid = t.gid = g; els().push(r); addEl(t, true); S.sel = [r.id, t.id]; drawUI(); renderProps();
  }
  if (k.startsWith('tx:')) { const kind = k.slice(3), full = kind === 'aquarell' || kind === 'papier' || kind === 'spritzer'; const t = texEl(kind, Object.assign(full ? { x: 0, y: 0, w: W, h: Hh } : kind === 'strich' ? C(W * .6, W * .06) : C(sq * 1.6, sq * 1.2), { color: kind === 'spritzer' ? 'ci:accent' : kind === 'strich' ? '#D7332B' : 'ci:secondary', top: kind === 'aquarell' ? .5 : undefined, op: kind === 'spritzer' ? .8 : 1 })); if (kind === 'aquarell' || kind === 'papier') { els().unshift(t); S.sel = [t.id]; renderStage(); commit(); renderProps(); } else addEl(t); }
  if (k === 'ringfoto') { const d = sq * 1.5, list = ringPhoto(W / 2, Hh / 2, d, 'ci:accent', 'photo' + (2 + Math.floor(Math.random() * 90))); list[1].tex.seed = Math.floor(Math.random() * 9999); list.forEach(x => els().push(x)); S.sel = list.map(x => x.id); renderStage(); commit(); renderProps(); }
  if (k === 'flag' || k === 'corner') { const list = k === 'flag' ? bandsEls(0, Hh * .3, W, Math.min(Hh * .2, W * .28), prof().swooshA, { name: 'Dreifarb-Schwung' }) : [...bandsEls(0, 0, W, Hh * .25, prof().swooshB, { profile: 'corner', name: 'Schwung oben' }), ...bandsEls(0, Hh * .75, W, Hh * .25, prof().swooshB, { profile: 'corner', flipV: true, flipH: true, name: 'Schwung unten' })]; list.forEach(x => els().push(x)); S.sel = list.map(x => x.id); renderStage(); commit(); renderProps(); }
  if (k === 'arrow2') { const c = C(sq * .9, sq * .5); addEl(arrowEl(c.x, c.y, c.w, c.h, '#F26A2E', r1(sq * .05))); }
  if (k === 'slash') { const c = C(sq * .6, sq * .15); addEl(slashEl(c.x, c.y, c.w, c.h, '#F26A2E')); }
  if (k === 'qr' || k === 'qrset') { const url = S.slots.qr || (prof().web ? 'https://' + prof().web : 'https://'); const s = sq * .9, c = C(s, s); const list = k === 'qr' ? [qrEl(url, c.x, c.y, s)] : qrSet(url, c.x, c.y, s, { bracket: 'ci:accent' }); list.forEach(x => els().push(x)); S.sel = list.map(x => x.id); renderStage(); commit(); renderProps(); toast('QR-Code eingefügt – Link rechts unter „QR-Code“ ändern'); }
  if (k === 'live' || k === 'abo') { const hh = sq * (k === 'live' ? .16 : .2), list = badgeEls(k, W / 2 - hh * 2, Hh / 2 - hh / 2, hh); list.forEach(x => els().push(x)); S.sel = list.map(x => x.id); renderStage(); commit(); renderProps(); }
  if (k === 'tilt') { const c = C(W * .7, sq * .5), list = tiltLabel('Deutsche Meisterschaft', c.x, c.y, c.w, c.h, { upper: true }); list.forEach(x => els().push(x)); S.sel = list.map(x => x.id); renderStage(); commit(); renderProps(); }
  if (k === 'bphoto') addEl(mk('image', { ...C(W * .7, Hh * .45), mask: 'brush', name: 'Foto mit Pinselrand' }));
  if (k.startsWith('ic:')) { const ic = ICONS[k.slice(3)]; insertSVGPaths(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${ic[1]}</svg>`, ic[0], true); }
  if (k === 'logo' || k === 'logoL') { const lg = logoEl(k === 'logo' ? 'ci:logo' : 'ci:logoLight', 0, 0, 140 * u, 420 * u); lg.x = r1((W - lg.w) / 2); lg.y = r1((Hh - lg.h) / 2); delete lg.slot; addEl(lg); if (!prof().logo) toast('Noch kein Logo hinterlegt – im Reiter CI hochladen'); }
  if (k === 'photo') pickImage(null);
  if (k === 'ph') addEl(mk('image', { ...C(W * .6, Hh * .4), name: 'Foto-Platzhalter' }));
  if (k === 'phc') addEl(mk('image', { ...C(sq * 1.3, sq * 1.3), mask: 'circle', name: 'Foto im Kreis' }));
  if (k === 'pha') addEl(mk('image', { ...C(sq * 1.2, sq * 1.6), mask: 'arch', name: 'Foto im Bogen' }));
});

/* Vektor */
function renderVec(box) {
  const el = selEl(), t = S.trace;
  box.innerHTML = `<h2>Vektor</h2><p class="hint">Zeichnen wie in Inkscape: Pfade mit Knoten und Kurven. Alles bleibt in Canva als Form erhalten.</p>
  <h3>Werkzeuge</h3><div class="tools">
   <button class="tool" data-vt="pen"><svg viewBox="0 0 24 24" class="si"><path d="M12 19l7-7-3-3-7 7-2 5z"/><path d="M14 7l3 3"/></svg>Zeichenstift (P)</button>
   <button class="tool" data-vt="pencil"><svg viewBox="0 0 24 24" class="si"><path d="M3 21c3-1 5-4 8-4s4 3 7 2 3-4 3-4"/></svg>Bleistift (B)</button>
   <button class="tool" data-vt="node"><svg viewBox="0 0 24 24" class="si"><path d="M5 19C5 10 10 5 19 5"/><rect x="3" y="17" width="4" height="4"/><rect x="17" y="3" width="4" height="4"/></svg>Knoten (N)</button>
   <button class="tool" data-vt="topath"><svg viewBox="0 0 24 24" class="si"><rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="4" cy="4" r="1.5"/><circle cx="20" cy="20" r="1.5"/></svg>In Pfad umwandeln</button>
   <button class="tool" data-vt="combine"><svg viewBox="0 0 24 24" class="si"><circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/></svg>Pfade kombinieren</button>
   <button class="tool" data-vt="split"><svg viewBox="0 0 24 24" class="si"><circle cx="7" cy="12" r="5"/><circle cx="17" cy="12" r="5"/></svg>Pfad zerlegen</button>
  </div>
  ${S.tool === 'node' ? `<div class="card" style="margin-top:10px"><h4>Knoten</h4><p class="hint">Knoten ziehen, Griffe ziehen für Kurven. Doppelklick auf einen Knoten: Ecke ↔ glatt. Entf löscht den gewählten Knoten.</p><div class="row"><button class="btn sm" data-vt="ins">Knoten einfügen</button><button class="btn sm" data-vt="delnode">Knoten löschen</button></div></div>` : ''}
  <h3>Vektorisieren</h3>
  <div class="card"><p class="hint" style="margin-top:0">Wandelt ein Foto, ein Logo oder die ganze Seite in saubere Vektorflächen um – eine Ebene pro Farbe, lückenlos gestapelt.</p>
   <div class="seg" style="margin-bottom:8px"><button data-tsrc="sel" class="${t.src === 'sel' ? 'on' : ''}">Gewähltes Bild</button><button data-tsrc="page" class="${t.src === 'page' ? 'on' : ''}">Ganze Seite</button></div>
   <div class="fld"><label>Farben: <b id="tcV">${t.colors}</b></label><input type="range" min="2" max="16" value="${t.colors}" data-tr="colors"></div>
   <div class="fld"><label>Detailgrad</label><div class="seg">${['grob', 'mittel', 'fein', 'sehr fein'].map(x => `<button data-tdet="${x}" class="${t.detail === x ? 'on' : ''}">${x}</button>`).join('')}</div></div>
   <label class="ck"><input type="checkbox" data-tck="smooth" ${t.smooth ? 'checked' : ''}> Kurven glätten</label>
   <label class="ck"><input type="checkbox" data-tck="removeBg" ${t.removeBg ? 'checked' : ''}> Hintergrund weglassen</label>
   <label class="ck"><input type="checkbox" data-tck="snap" ${t.snap ? 'checked' : ''}> Farben an CI-Palette angleichen</label>
   <button class="btn pri" id="traceGo" style="width:100%;margin-top:6px">Vektorisieren</button><div id="traceMsg" class="hint"></div></div>
  <h3>SVG importieren</h3><div class="row"><button class="btn sm" data-vt="svgp">Als bearbeitbare Pfade</button><button class="btn sm" data-vt="svgi">Als Vektorbild</button></div>
  <p class="foot">Tipp: Logos als SVG importieren und mit „Farben an CI-Palette angleichen“ in die Hausfarben bringen. Text in SVG-Dateien wird beim Pfad-Import ausgelassen.</p>`;
}
side.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.vt) {
    const v = b.dataset.vt;
    if (['pen', 'pencil', 'node'].includes(v)) { setTool(v); renderVec(side); }
    if (v === 'topath') { const el = selEl(); if (el && ['rect', 'ellipse', 'tri', 'wave'].includes(el.type)) toPath(el); else toast('Rechteck, Kreis, Dreieck oder Welle auswählen'); }
    if (v === 'combine') combinePaths(); if (v === 'split') splitPath();
    if (v === 'ins') insertNode(); if (v === 'delnode') deleteNode();
    if (v === 'svgp' || v === 'svgi') { svgMode = v === 'svgp' ? 'paths' : 'image'; fileSvg.value = ''; fileSvg.click(); }
  }
  if (b.dataset.tsrc) { S.trace.src = b.dataset.tsrc; renderVec(side); }
  if (b.dataset.tdet) { S.trace.detail = b.dataset.tdet; renderVec(side); }
  if (b.id === 'traceGo') runTrace();
});
side.addEventListener('input', e => { if (e.target.dataset.tr === 'colors') { S.trace.colors = +e.target.value; const v = $('#tcV'); if (v) v.textContent = e.target.value; } });
side.addEventListener('change', e => { if (e.target.dataset.tck) S.trace[e.target.dataset.tck] = e.target.checked; });

/* Farben */
function renderCol(box) {
  const p = prof(), pal = p.palette || [];
  const sw = (hx, extra = '') => `<button class="swb" data-pickc="${esc(hx)}" title="${esc(hx)}" style="background:${esc(hx)}">${extra}</button>`;
  box.innerHTML = `<h2>Farben</h2><p class="hint">Farben aus Fotos, Logos oder vom Bildschirm aufnehmen und als Palette von <b>${esc(p.short)}</b> sammeln.</p>
  <h3>Hausfarben</h3><div class="cilist">${TOK.map(([t, n]) => { const c = p.colors[t], k = cmyk(c); return `<div class="cirow"><span class="dot" style="background:${esc(c)}"></span><b>${n}</b><span class="mono">${esc(c.toUpperCase())}</span><span class="cnt">ca. C${k[0]} M${k[1]} Y${k[2]} K${k[3]}</span></div>`; }).join('')}</div>
  <h3>Meine Palette</h3><div class="sw big">${pal.map(c => sw(c)).join('') || '<span class="hint">Noch leer – unten Farben aufnehmen.</span>'}</div>
  <div class="row" style="margin-top:8px"><input type="color" id="palAdd" value="#64748B"><button class="btn sm" id="palAddB">Hinzufügen</button>${pal.length ? '<button class="btn sm" id="palClr">Leeren</button>' : ''}</div>
  <p class="hint">Antippen: auf die Auswahl anwenden. Rechts daneben kannst du eine Palettenfarbe einer Hausfarbe zuweisen.</p>
  <div class="row"><select id="palRole" style="width:auto">${TOK.map(([t, n]) => `<option value="${t}">${n}</option>`).join('')}</select><button class="btn sm" id="palRoleB">Letzte gewählte Farbe zuweisen</button></div>
  <h3>Farben entnehmen</h3><div class="tools">
   <button class="tool" id="exFile"><svg viewBox="0 0 24 24" class="si"><path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4"/><circle cx="10" cy="13" r="1.5"/><circle cx="14" cy="15" r="1.5"/></svg>Aus Datei (Bild, Logo, SVG)</button>
   <button class="tool" id="exSel"><svg viewBox="0 0 24 24" class="si"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 15l5-4 4 3 3-2 6 4"/></svg>Aus gewähltem Bild</button>
   <button class="tool" id="exPip"><svg viewBox="0 0 24 24" class="si"><path d="M3 21l3-1 9-9-2-2-9 9z"/><path d="M14 6l4 4M16 4a2.1 2.1 0 0 1 3 3l-2 2-3-3z"/></svg>Pipette Arbeitsfläche</button>
   <button class="tool" id="exEye"><svg viewBox="0 0 24 24" class="si"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/></svg>Pipette Bildschirm</button>
  </div>
  <div id="exOut">${S.extract ? extractHTML(S.extract) : ''}</div>
  <h3>Abstufungen der Hausfarben</h3>${TOK.slice(0, 3).map(([t, n]) => { const c = p.colors[t]; return `<div class="sw" style="margin-bottom:6px">${[.8, .6, .4, .2].map(v => sw(mix(c, '#ffffff', v))).join('')}${sw(c)}${[.25, .5].map(v => sw(mix(c, '#000000', v))).join('')}</div>`; }).join('')}
  <p class="foot">CMYK-Werte sind rechnerische Näherungen. Für exakte Hausfarben (z. B. HKS oder Pantone) die verbindlichen Werte mit der Druckerei abstimmen.</p>`;
}
function extractHTML(list) { return `<div class="card"><h4>Gefundene Farben</h4>${list.map(c => `<div class="exrow"><button class="swb" data-pickc="${c.hex}" style="background:${c.hex}"></button><span class="mono">${c.hex}</span><span class="bar"><i style="width:${Math.round(c.share * 100)}%;background:${c.hex}"></i></span><button class="btn sm" data-palc="${c.hex}">+ Palette</button></div>`).join('')}<div class="row" style="margin-top:8px"><button class="btn sm" data-palall="1">Alle in die Palette</button><button class="btn sm" data-ciauto="1">Als Hausfarben übernehmen</button></div></div>`; }
let lastPicked = null;
const fileEx = fileInput('image/*,.svg');
fileEx.addEventListener('change', async () => { const f = fileEx.files[0]; if (!f) return; try { const src = await readFile(f); S.extract = await extractColors(src); renderCol(side); } catch (e) { toast('Datei konnte nicht gelesen werden'); } fileEx.value = ''; });
async function extractColors(src, k = 8) {
  const d = await downscale(src, 220, 'image/png'); const px = d.canvas.getContext('2d').getImageData(0, 0, d.w, d.h).data;
  const r = OeffiTrace.kmeans(px, d.w, d.h, k, 128); const cnt = r.centers.map(() => 0); let tot = 0; for (const l of r.lab) if (l >= 0) { cnt[l]++; tot++; }
  let list = r.centers.map((c, i) => ({ hex: rgbHex(c).toUpperCase(), share: cnt[i] / (tot || 1), c })).filter(x => x.share > .004).sort((a, b) => b.share - a.share);
  const out = []; for (const x of list) { const near = out.find(o => Math.hypot(o.c[0] - x.c[0], o.c[1] - x.c[1], o.c[2] - x.c[2]) < 22); if (near) near.share += x.share; else out.push(x); }
  return out.slice(0, 10);
}
side.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return; const p = prof();
  if (b.dataset.pickc) { lastPicked = b.dataset.pickc; const list = sels(); if (list.length) applyPicked(b.dataset.pickc); else { addPalette(b.dataset.pickc); toast(b.dataset.pickc + ' gewählt'); if (S.tab === 'col') renderCol(side); } }
  if (b.dataset.palc) { addPalette(b.dataset.palc); renderCol(side); }
  if (b.dataset.palall) { S.extract.forEach(c => addPalette(c.hex)); renderCol(side); toast('Farben in der Palette'); }
  if (b.dataset.ciauto) { autoAssign(S.extract.map(c => c.hex)); renderCol(side); }
  if (b.id === 'palAddB') { addPalette($('#palAdd').value); renderCol(side); }
  if (b.id === 'palClr') { p.palette = []; saveProfiles(); renderCol(side); }
  if (b.id === 'palRoleB') { if (!lastPicked) { toast('Erst eine Farbe antippen'); return; } p.colors[$('#palRole').value] = lastPicked.toUpperCase(); applyColors(); renderCol(side); }
  if (b.id === 'exFile') fileEx.click();
  if (b.id === 'exSel') { const el = selEl(); const info = el && el.type === 'image' && elImg(el); if (!info) { toast('Erst ein Bild oder Logo auswählen'); return; } S.extract = await extractColors(info.src); renderCol(side); }
  if (b.id === 'exPip') setTool('pipette');
  if (b.id === 'exEye') { if (!window.EyeDropper) { toast('Dein Browser bietet keine Bildschirm-Pipette – nutze die Pipette der Arbeitsfläche'); return; } try { const r = await new EyeDropper().open(); applyPicked(r.sRGBHex); } catch (err) { if (err?.name !== 'AbortError') toast('Pipette ist hier nicht erlaubt'); } }
});
function autoAssign(list) {
  const p = prof(), sat = c => { const v = hexRgb(c); return Math.max(...v) - Math.min(...v); };
  list = list.filter(c => lum(c) < .85); if (!list.length) return;
  const byDark = [...list].sort((a, b) => lum(a) - lum(b)); p.colors.primary = byDark.find(c => sat(c) > 40) || byDark[0];
  const rest = list.filter(c => c !== p.colors.primary); if (rest[0]) p.colors.secondary = rest.sort((a, b) => lum(a) - lum(b))[0];
  const acc = list.filter(c => c !== p.colors.primary && c !== p.colors.secondary).sort((a, b) => sat(b) - sat(a))[0]; if (acc) p.colors.accent = acc;
  applyColors(); toast('Hausfarben übernommen');
}
function applyColors() { applyAccent(); renderStage(); renderInst(); renderPages(); saveProfiles(); }

/* Ebenen */
function renderLayTab(box) { box.innerHTML = '<h2>Ebenen</h2><p class="hint">Oben liegt vorn. Ziehen zum Umsortieren, Doppelklick zum Umbenennen, Umschalt+Klick für Mehrfachauswahl. Tipp: Die Ebenen gibt es auch als Fenster direkt auf der Arbeitsfläche (oben rechts).</p><div data-layers></div>'; renderLayers(); }
const ICO = {
  eye: '<svg viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
  eyeOff: '<svg viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3 3.7M6.4 6.4C3.7 8.2 2 12 2 12s4 7 10 7a9.6 9.6 0 0 0 5.5-1.6"/></svg>',
  lock: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  unlock: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/></svg>'
};
function renderLayers() {
  const boxes = $$('[data-layers]'); if (!boxes.length) return;
  if (!els().length) { boxes.forEach(b => b.innerHTML = '<p class="empty">Noch keine Ebenen. Wähle eine Vorlage oder füge Elemente hinzu.</p>'); return; }
  const html = [...els()].reverse().map(el => `<div class="lay${S.sel.includes(el.id) ? ' on' : ''}${el.gid ? ' grp' : ''}" draggable="true" data-lid="${el.id}">
    <button data-la="hide" title="Ein-/Ausblenden">${el.hidden ? ICO.eyeOff : ICO.eye}</button><button data-la="lock" title="Sperren">${el.locked ? ICO.lock : ICO.unlock}</button>
    <span class="nm" data-la="sel">${esc(el.name || TYPE_N[el.type])}</span><span class="ty">${el.gid ? 'Gruppe · ' : ''}${TYPE_N[el.type]}</span></div>`).join('');
  boxes.forEach(b => b.innerHTML = html);
}
document.addEventListener('click', e => {
  const row = e.target.closest('[data-lid]'); if (!row) return; const el = byId(row.dataset.lid), a = e.target.closest('[data-la]')?.dataset.la; if (!el) return;
  if (a === 'hide') { el.hidden = !el.hidden; if (el.hidden) S.sel = S.sel.filter(i => i !== el.id); renderStage(); commit(); renderProps(); }
  else if (a === 'lock') { el.locked = !el.locked; updateNode(el); drawUI(); commit(); }
  else select([el.id], e.shiftKey);
});
document.addEventListener('dblclick', e => {
  const nm = e.target.closest('.nm'); if (!nm || !nm.closest('[data-lid]')) return; const el = byId(nm.closest('[data-lid]').dataset.lid);
  const inp = document.createElement('input'); inp.type = 'text'; inp.value = el.name; nm.replaceWith(inp); inp.focus(); inp.select();
  const done = () => { el.name = inp.value.trim() || el.name; commit(); renderProps(); };
  inp.addEventListener('blur', done); inp.addEventListener('keydown', k => { if (k.key === 'Enter') inp.blur(); });
});
let dragLay = null;
document.addEventListener('dragstart', e => { const r = e.target.closest('[data-lid]'); if (r) { dragLay = r.dataset.lid; e.dataTransfer.effectAllowed = 'move'; } });
document.addEventListener('dragover', e => { const r = e.target.closest('[data-lid]'); if (r && dragLay) { e.preventDefault(); $$('.lay.drop').forEach(x => x.classList.remove('drop')); r.classList.add('drop'); } });
document.addEventListener('drop', e => {
  const r = e.target.closest('[data-lid]'); if (!r || !dragLay) return; e.preventDefault();
  const arr = els(), from = arr.findIndex(x => x.id === dragLay); const [m] = arr.splice(from, 1); const to = arr.findIndex(x => x.id === r.dataset.lid);
  arr.splice(to + 1, 0, m); dragLay = null; renderStage(); commit();
});
document.addEventListener('dragend', () => { dragLay = null; $$('.lay.drop').forEach(x => x.classList.remove('drop')); });

/* ===== Eigenschaften ===== */
const props = $('#props');
function swatches(key, val, allowNone) {
  const p = prof(), pal = p.palette || [];
  return `<div class="sw" data-ck="${key}">${allowNone ? `<button title="Keine" data-c="none" class="none${!val || val === 'none' ? ' on' : ''}"></button>` : ''}${TOK.map(([t, n]) => `<button title="${n}" data-c="ci:${t}" class="${val === 'ci:' + t ? 'on' : ''}" style="background:${esc(p.colors[t])}"></button>`).join('')}
  <button title="Weiß" data-c="#ffffff" class="${val === '#ffffff' ? 'on' : ''}" style="background:#fff"></button><button title="Schwarz" data-c="#000000" class="${val === '#000000' ? 'on' : ''}" style="background:#000"></button>
  ${pal.map(c => `<button title="${esc(c)}" data-c="${esc(c)}" class="${val === c ? 'on' : ''}" style="background:${esc(c)}"></button>`).join('')}
  <input type="color" title="Eigene Farbe" data-cc="${key}" value="${esc((col(val) || '#000000').slice(0, 7))}"></div>`;
}
function num(k, label, v, step = 1, min = '', max = '') { return `<div><label>${label}</label><input type="number" data-k="${k}" value="${r1(v ?? 0)}" step="${step}" ${min !== '' ? `min="${min}"` : ''} ${max !== '' ? `max="${max}"` : ''}></div>`; }
function rng(k, label, v, min, max, step = 1, pct) { return `<div class="rng"><label>${label}<b data-v="${k}">${pct ? Math.round((v ?? 0) * 100) + ' %' : r1(v ?? 0)}</b></label><input type="range" data-k="${k}" ${pct ? 'data-pct="1"' : ''} min="${min}" max="${max}" step="${step}" value="${pct ? Math.round((v ?? 0) * 100) : v ?? 0}"></div>`; }
const sec = (id, title, body, open = true) => `<details class="sec" data-sec="${id}" ${secOpen[id] ?? open ? 'open' : ''}><summary>${title}</summary><div class="secb">${body}</div></details>`;
const secOpen = {};
props.addEventListener('toggle', e => { const d = e.target.closest?.('details[data-sec]'); if (d) secOpen[d.dataset.sec] = d.open; }, true);
function fillSection(el) {
  const mode = el.grad ? 'grad' : (!el.fill || el.fill === 'none') ? 'none' : 'solid';
  let h = `<div class="seg" style="margin-bottom:8px"><button data-fm="solid" class="${mode === 'solid' ? 'on' : ''}">Farbe</button><button data-fm="grad" class="${mode === 'grad' ? 'on' : ''}">Verlauf</button><button data-fm="none" class="${mode === 'none' ? 'on' : ''}">Keine</button></div>`;
  if (mode === 'solid') h += swatches('fill', el.fill);
  if (mode === 'grad') {
    const g = el.grad;
    h += `<div class="gprev" style="background:${g.type === 'radial' ? 'radial-gradient' : `linear-gradient(${(g.angle || 0) + 90}deg,`}${g.type === 'radial' ? '(' : ''}${rgba(col(g.c1) || '#000', g.a1 ?? 1)},${rgba(col(g.c2) || '#fff', g.a2 ?? 1)}),var(--checker)"></div>
      <div class="seg" style="margin:8px 0"><button data-gt="linear" class="${g.type !== 'radial' ? 'on' : ''}">Linear</button><button data-gt="radial" class="${g.type === 'radial' ? 'on' : ''}">Radial</button></div>
      ${g.type !== 'radial' ? rng('grad.angle', 'Winkel', g.angle || 0, 0, 360, 5) : ''}
      <label class="lbl">Start</label>${swatches('grad.c1', g.c1)}${rng('grad.a1', 'Deckkraft Start', g.a1 ?? 1, 0, 100, 1, true)}
      <label class="lbl">Ende</label>${swatches('grad.c2', g.c2)}${rng('grad.a2', 'Deckkraft Ende', g.a2 ?? 1, 0, 100, 1, true)}
      <div class="chips" style="margin-top:6px"><button class="chip" data-gp="fadeB">Ausblenden ↓</button><button class="chip" data-gp="fadeT">Ausblenden ↑</button><button class="chip" data-gp="fadeL">Ausblenden →</button><button class="chip" data-gp="duo">Duoton</button><button class="chip" data-gp="glass">Glas</button></div>`;
  }
  return h;
}
function effectsSection(el) {
  let h = rng('op', 'Deckkraft', el.op ?? 1, 0, 100, 1, true);
  h += `<div class="fld"><label class="lbl">Mischmodus</label><select data-k="blend">${BLENDS.map(([k, n]) => `<option value="${k}"${(el.blend || 'normal') === k ? ' selected' : ''}>${n}</option>`).join('')}</select></div>`;
  h += `<label class="ck"><input type="checkbox" data-tog="sh" ${el.sh ? 'checked' : ''}> Schatten</label>`;
  if (el.sh) h += `<div class="g2">${rng('sh.x', 'Versatz X', el.sh.x, -100, 100, 1)}${rng('sh.y', 'Versatz Y', el.sh.y, -100, 100, 1)}</div><div class="g2">${rng('sh.b', 'Weichheit', el.sh.b, 0, 150, 1)}${rng('sh.a', 'Stärke', el.sh.a, 0, 100, 1, true)}</div>${swatches('sh.c', el.sh.c)}`;
  return h;
}
function renderProps() {
  const list = sels(), el = selEl();
  if (!list.length) {
    const pg = page(), pr = S.doc.print;
    props.innerHTML = `<h2>Seite ${S.pg + 1}</h2><p class="hint">${esc(fmtName())} · ${pr ? `${fmtMM(pr.wmm)} × ${fmtMM(pr.hmm)} + ${pr.bleed} mm Beschnitt` : `${S.doc.w} × ${S.doc.h} px`}</p>
    ${sec('bg', 'Hintergrund', `${swatches('bg', pg.bg, true)}<p class="hint">„Keine“ = transparent (PNG mit Transparenz).</p>`)}
    ${sec('quick', 'Schnell', `<div class="chips"><button class="chip" data-quick="tpl">Vorlage wählen</button><button class="chip" data-quick="ki">Texte mit KI</button><button class="chip" data-quick="photo">Foto einfügen</button><button class="chip" data-lesbar="1">Lesbarkeit prüfen</button><button class="chip" data-quick="druck">Druck & Auftrag</button></div>`)}
    <p class="foot">Klick = auswählen, Umschalt+Klick = mehrere, Ziehen auf leerer Fläche = Rahmen aufziehen. Ecken = Größe (Umschalt: frei), runder Griff = drehen. Strg+G gruppiert, Strg+C/V kopiert, Entf löscht.</p>`;
    return;
  }
  if (list.length > 1) {
    const grouped = list.every(x => x.gid && x.gid === list[0].gid);
    props.innerHTML = `<h2>${list.length} Elemente</h2>
    ${sec('al', 'Ausrichten', `<div class="seg">${[['l', '⇤'], ['c', '↔'], ['r', '⇥'], ['t', '⤒'], ['m', '↕'], ['b', '⤓']].map(([a, s]) => `<button data-al2="${a}">${s}</button>`).join('')}</div><div class="row" style="margin-top:8px"><button class="btn sm" data-dist="h">Horizontal verteilen</button><button class="btn sm" data-dist="v">Vertikal verteilen</button></div>`)}
    ${sec('grp', 'Anordnen', `<div class="row" style="flex-wrap:wrap">${grouped ? '<button class="btn sm" data-act="ungroup">Gruppe auflösen</button>' : '<button class="btn sm" data-act="group">Gruppieren</button>'}<button class="btn sm" data-act="combine">Pfade kombinieren</button></div><div class="row" style="flex-wrap:wrap"><button class="btn sm" data-z="top">Ganz vorn</button><button class="btn sm" data-z="bottom">Ganz hinten</button><button class="btn sm" data-act="dup">Duplizieren</button><button class="btn sm danger" data-act="del">Löschen</button></div>`)}
    ${sec('mop', 'Gemeinsam', rng('op', 'Deckkraft', list[0].op ?? 1, 0, 100, 1, true) + `<label class="lbl">Füllfarbe für alle</label>${swatches('fill', null)}`)}`;
    return;
  }
  let h = `<h2 class="ph">${esc(TYPE_N[el.type])}<span class="cnt">${esc(el.name)}</span></h2>`;
  h += sec('lay', 'Ebene & Aktionen', `<div class="row" style="flex-wrap:wrap"><button class="btn sm" data-z="top">Ganz vorn</button><button class="btn sm" data-z="up">Vor</button><button class="btn sm" data-z="down">Zurück</button><button class="btn sm" data-z="bottom">Ganz hinten</button></div>
  <div class="row" style="flex-wrap:wrap"><button class="btn sm" data-act="dup">Duplizieren</button><button class="btn sm" data-act="lock">${el.locked ? 'Entsperren' : 'Sperren'}</button>${el.gid ? '<button class="btn sm" data-act="ungroup">Aus Gruppe lösen</button>' : ''}<button class="btn sm danger" data-act="del">Löschen</button></div>`);
  if (el.type === 'text') {
    h += `<div class="fld"><textarea data-k="text" rows="3">${esc(el.text)}</textarea></div>`;
    h += sec('font', 'Schrift', `<div class="fld"><select data-k="font"><option value="ci:head"${el.font === 'ci:head' ? ' selected' : ''}>CI-Überschrift (${esc(prof().fontHead)})</option><option value="ci:body"${el.font === 'ci:body' ? ' selected' : ''}>CI-Fließtext (${esc(prof().fontBody)})</option>${FONTS.map(f => `<option${el.font === f ? ' selected' : ''}>${f}</option>`).join('')}</select></div>
    <div class="g2">${num('size', 'Größe (px)', el.size, 1, 2)}<div><label>Stärke</label><select data-k="weight">${[[400, 'Normal'], [500, 'Medium'], [600, 'Halbfett'], [700, 'Fett'], [800, 'Extrafett'], [900, 'Black']].map(([w, n]) => `<option value="${w}"${+el.weight === w ? ' selected' : ''}>${n}</option>`).join('')}</select></div></div>
    <div class="g2">${num('lh', 'Zeilenabstand', el.lh, .05, .6)}${num('ls', 'Zeichenabstand', el.ls || 0, .5)}</div>
    <div class="seg" style="margin-bottom:6px">${['left', 'center', 'right'].map(a => `<button data-al="${a}" class="${el.align === a ? 'on' : ''}">${{ left: 'Links', center: 'Mitte', right: 'Rechts' }[a]}</button>`).join('')}</div>
    <div class="seg"><button data-tg="upper" class="${el.upper ? 'on' : ''}">GROSS</button><button data-tg="italic" class="${el.italic ? 'on' : ''}"><i>Kursiv</i></button></div>`);
    h += sec('tcol', 'Farbe & Effekte', `${swatches('color', el.color)}
    <label class="ck"><input type="checkbox" data-tog="ts" ${el.ts ? 'checked' : ''}> Kontur</label>${el.ts ? rng('ts.w', 'Konturstärke', el.ts.w, 0, 30, .5) + swatches('ts.c', el.ts.c) : ''}
    <label class="ck"><input type="checkbox" data-tog="hl" ${el.hl ? 'checked' : ''}> Hintergrund hinter dem Text</label>${el.hl ? swatches('hl.c', el.hl.c) + `<div class="g2">${rng('hl.a', 'Deckkraft', el.hl.a ?? 1, 0, 100, 1, true)}${rng('hl.pad', 'Polster', el.hl.pad ?? 10, 0, 80, 1)}</div>` + rng('hl.r', 'Rundung', el.hl.r ?? 6, 0, 80, 1) : ''}`);
    h += sec('ki', 'KI umformulieren', `<div class="chips">${['kürzer', 'knackiger', 'sachlicher', 'emotionaler'].map(w => `<button class="chip" data-rw="${w}">${w}</button>`).join('')}</div><div class="row" style="margin-top:6px"><input type="text" id="rwOwn" placeholder="Eigener Wunsch"><button class="btn sm" data-rw="own">Los</button></div>`, false);
  }
  if (['rect', 'ellipse', 'tri', 'wave', 'path'].includes(el.type)) {
    h += sec('fill', 'Füllung', fillSection(el));
    let st = `${swatches('stroke', el.stroke, true)}<div class="g2" style="margin-top:6px">${num('sw', 'Stärke', el.sw || 0, .5, 0)}<div><label>Linie</label><select data-k="dash"><option value="">durchgezogen</option><option value="dash"${el.dash === 'dash' ? ' selected' : ''}>gestrichelt</option><option value="dot"${el.dash === 'dot' ? ' selected' : ''}>gepunktet</option></select></div></div>`;
    h += sec('stroke', 'Kontur', st, !!el.sw);
    let form = '';
    if (el.type === 'rect') form += `<div class="g2">${num('r', 'Eckenradius', el.r || 0, 1, 0)}<div></div></div>`;
    if (el.type === 'wave') form += `<div class="g2">${num('n', 'Wellenanzahl', el.n, .1, .3)}${num('amp', 'Wellenhöhe', el.amp, .02, .02)}</div><div class="g2">${num('phase', 'Verschiebung', el.phase || 0, .05)}<div></div></div>`;
    if (el.qr) form += `<div class="fld"><label>Link / Text im QR-Code</label><input type="text" id="qrTxt" value="${esc(el.qr)}"></div><div class="row"><button class="btn sm pri" data-act="qrupd">QR aktualisieren</button></div><p class="hint">Der QR-Code ist ein Vektor – gestochen scharf im Druck und in Canva.</p>`;
    if (el.type === 'path' && !el.qr) form += `<div class="row" style="flex-wrap:wrap"><button class="btn sm" data-act="nodes">Knoten bearbeiten</button>${el.subs.length > 1 ? '<button class="btn sm" data-act="split">Zerlegen</button>' : ''}<button class="btn sm" data-act="rule">Füllregel: ${el.rule === 'nonzero' ? 'nonzero' : 'evenodd'}</button></div><p class="hint">${el.subs.length} Teilpfad(e), ${el.subs.reduce((s, x) => s + x.n.length, 0)} Knoten</p>`;
    else form += `<button class="btn sm" data-act="topath">In Pfad umwandeln</button>`;
    h += sec('form', 'Form', form);
  }
  if (el.type === 'image') {
    const isLogo = String(el.img || '').startsWith('ci:logo');
    let ib = '';
    if (isLogo) ib += `<div class="seg" style="margin-bottom:8px"><button data-logo="ci:logo" class="${el.img === 'ci:logo' ? 'on' : ''}">Logo farbig</button><button data-logo="ci:logoLight" class="${el.img === 'ci:logoLight' ? 'on' : ''}">Logo hell</button></div><p class="hint">Kommt aus dem CI-Profil und wechselt mit der Institution.</p>`;
    else if (el.tex) ib += `<p class="hint">${esc(TEX_N[el.tex.kind] || 'Textur')} – wird in der gewählten Farbe erzeugt.</p>${swatches('tex.color', el.tex.color)}${el.tex.kind === 'aquarell' ? rng('tex.top', 'Höhe des Himmels', el.tex.top ?? .5, .15, 1, .05) : ''}<div class="row" style="margin-top:6px"><button class="btn sm" data-act="reroll">Neu würfeln</button></div>`;
    else ib += `<div class="row" style="flex-wrap:wrap"><button class="btn sm" data-act="img">${el.img ? 'Foto ersetzen' : 'Foto wählen'}</button>${el.img ? '<button class="btn sm" data-act="imgclr">Platzhalter</button><button class="btn sm" data-act="trace">Vektorisieren</button>' : ''}</div>`;
    ib += `<div class="seg" style="margin:6px 0"><button data-fit="cover" class="${el.fit !== 'contain' ? 'on' : ''}">Füllen</button><button data-fit="contain" class="${el.fit === 'contain' ? 'on' : ''}">Ganz zeigen</button></div>`;
    ib += rng('cz', 'Zoom im Rahmen', el.cz || 1, 1, 4, .05) + `<div class="g2">${rng('cx', 'Ausschnitt ←→', el.cx || 0, -1, 1, .02)}${rng('cy', 'Ausschnitt ↑↓', el.cy || 0, -1, 1, .02)}</div>`;
    h += sec('img', 'Bild & Zuschnitt', ib);
    if (isVid(el.img)) h += videoProps(el);
    h += sec('mask', 'Rahmenform', `<div class="chips">${MASKS.map(([k, n]) => `<button class="chip${(el.mask || 'none') === k ? ' on' : ''}" data-mask="${k}">${n}</button>`).join('')}</div>${(el.mask || 'none') === 'none' ? `<div class="g2" style="margin-top:8px">${num('r', 'Eckenradius', el.r || 0, 1, 0)}<div></div></div>` : ''}`, false);
    const f = el.fx || {};
    h += sec('fx', 'Filter', `<div class="chips" style="margin-bottom:6px">${[['orig', 'Original'], ['sw', 'Schwarzweiß'], ['warm', 'Warm'], ['kalt', 'Kühl'], ['blass', 'Verblasst'], ['kontrast', 'Kräftig']].map(([k, n]) => `<button class="chip" data-fxp="${k}">${n}</button>`).join('')}</div>
     ${rng('fx.b', 'Helligkeit', f.b ?? 100, 0, 200, 1)}${rng('fx.c', 'Kontrast', f.c ?? 100, 0, 200, 1)}${rng('fx.s', 'Sättigung', f.s ?? 100, 0, 200, 1)}${rng('fx.blur', 'Weichzeichnen', f.blur ?? 0, 0, 30, .5)}${rng('fx.gray', 'Schwarzweiß', f.gray ?? 0, 0, 100, 1)}${rng('fx.sepia', 'Sepia', f.sepia ?? 0, 0, 100, 1)}`, false);
    const fd = el.fade || {};
    h += sec('fade', 'Ausblenden (Transparenz)', `<div class="chips">${[['none', 'Aus'], ['bottom', 'nach unten'], ['top', 'nach oben'], ['left', 'nach links'], ['right', 'nach rechts'], ['edge', 'zum Rand']].map(([k, n]) => `<button class="chip${(fd.dir || 'none') === k ? ' on' : ''}" data-fade="${k}">${n}</button>`).join('')}</div>${fd.dir && fd.dir !== 'none' ? rng('fade.amt', 'Länge', fd.amt ?? .5, 5, 100, 1, true) : ''}`, false);
  }
  h += sec('fx2', 'Transparenz & Effekte', effectsSection(el), false);
  h += sec('pos', 'Position & Größe', `<div class="g2">${num('x', 'X', el.x)}${num('y', 'Y', el.y)}</div><div class="g2">${num('w', 'Breite', el.w, 1, 1)}${el.type === 'text' ? `<div><label>Höhe</label><input type="number" value="${r1(el.h)}" disabled></div>` : num('h', 'Höhe', el.h, 1, 1)}</div>
    <div class="g2">${num('rot', 'Drehung (°)', el.rot || 0)}<div><label>Spiegeln</label><div class="seg"><button data-flip="flipH" class="${el.flipH ? 'on' : ''}">⇋</button><button data-flip="flipV" class="${el.flipV ? 'on' : ''}">⇵</button></div></div></div>
    <label class="lbl">An Seite ausrichten</label><div class="seg">${[['l', '⇤'], ['c', '↔'], ['r', '⇥'], ['t', '⤒'], ['m', '↕'], ['b', '⤓']].map(([a, s]) => `<button data-al2="${a}">${s}</button>`).join('')}</div>`, false);
  props.innerHTML = h;
}
function syncPropsNums(el) { if (!el) return; for (const k of ['x', 'y', 'w', 'h', 'rot', 'size']) { const i = $(`#props input[type=number][data-k="${k}"]`); if (i && document.activeElement !== i && el[k] != null) i.value = r1(el[k]); } }
props.addEventListener('input', e => {
  const t = e.target, k = t.dataset.k; if (!k) return; const list = sels(); if (!list.length) return;
  let v = t.value;
  if (t.type === 'number' || t.type === 'range') { v = parseFloat(v); if (isNaN(v)) return; if (t.dataset.pct) v = clamp(v / 100, 0, 1); }
  if (k === 'weight') v = +v;
  const lbl = $(`#props [data-v="${k}"]`); if (lbl) lbl.textContent = t.dataset.pct ? Math.round(v * 100) + ' %' : r1(v);
  for (const el of (list.length > 1 ? list : [list[0]])) {
    setK(el, k, v); if (k === 'size' && el.fitOne) el.size0 = v;
    if (k === 'text' && el.slot !== 'label' && (!el.name || el.name === TYPE_N.text)) el.name = String(v).split('\n')[0].slice(0, 28);
    if (el.type === 'text' && ['text', 'font', 'size', 'weight', 'lh', 'ls', 'w'].includes(k)) { if (k === 'font') loadFonts().then(() => { fit(el); updateNode(el); drawUI(); }); fit(el); const hi = $('#props input[disabled]'); if (hi) hi.value = r1(el.h); }
    if (el.type === 'path' && (k === 'w' || k === 'h')) { /* skaliert über bw/bh */ }
    updateNode(el);
  }
  drawUI();
});
props.addEventListener('change', e => { if (e.target.dataset.k && sels().length) { commit(); if (e.target.tagName === 'SELECT') renderProps(); } if (e.target.dataset.cc) setColor(e.target.dataset.cc, e.target.value); if (e.target.dataset.tog) toggleFx(e.target.dataset.tog, e.target.checked); });
function toggleFx(k, on) {
  const el = selEl(); if (!el) return; const u = unitU();
  if (k === 'sh') el.sh = on ? { x: 0, y: r1(12 * u), b: r1(32 * u), c: '#000000', a: .35 } : null;
  if (k === 'ts') el.ts = on ? { c: 'ci:dark', w: r1(Math.max(1, el.size * .04)) } : null;
  if (k === 'hl') el.hl = on ? { c: 'ci:accent', a: 1, pad: r1(el.size * .25), r: r1(el.size * .15) } : null;
  updateNode(el); renderStage(); commit(); renderProps();
}
const FXP = { orig: null, sw: { gray: 100, c: 110 }, warm: { sepia: 25, s: 120, b: 103 }, kalt: { hue: 190, sepia: 15, s: 90 }, blass: { s: 60, c: 85, b: 110 }, kontrast: { c: 130, s: 130 } };
const GP = { fadeB: { type: 'linear', angle: 90, a1: 0, a2: .9 }, fadeT: { type: 'linear', angle: 270, a1: 0, a2: .9 }, fadeL: { type: 'linear', angle: 0, a1: .9, a2: 0 }, duo: { type: 'linear', angle: 45, c1: 'ci:primary', c2: 'ci:secondary', a1: 1, a2: 1 }, glass: { type: 'linear', angle: 45, c1: '#ffffff', c2: '#ffffff', a1: .35, a2: .08 } };
props.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return; const el = selEl(), list = sels();
  if (b.dataset.quick) { if (b.dataset.quick === 'photo') return pickImage(null); return gotoTab(b.dataset.quick); }
  if (b.dataset.c) return setColor(b.closest('[data-ck]').dataset.ck, b.dataset.c);
  if (b.dataset.al2) return alignSel(b.dataset.al2);
  if (b.dataset.dist) return distribute(b.dataset.dist);
  if (b.dataset.z) return zorder(b.dataset.z);
  const a = b.dataset.act;
  if (a === 'dup') return dupSel(); if (a === 'del') return delSel(); if (a === 'group') return group(); if (a === 'ungroup') return ungroup(); if (a === 'combine') return combinePaths();
  if (!el) return;
  if (b.dataset.al) { el.align = b.dataset.al; updateNode(el); commit(); renderProps(); }
  if (b.dataset.tg) { el[b.dataset.tg] = !el[b.dataset.tg]; fit(el); updateNode(el); drawUI(); commit(); renderProps(); }
  if (b.dataset.fit) { el.fit = b.dataset.fit; updateNode(el); commit(); renderProps(); }
  if (b.dataset.logo) { el.img = b.dataset.logo; updateNode(el); commit(); renderProps(); }
  if (b.dataset.mask) { el.mask = b.dataset.mask; if (el.mask === 'circle' && Math.abs(el.w - el.h) > 1) { const d = Math.min(el.w, el.h); el.x += (el.w - d) / 2; el.y += (el.h - d) / 2; el.w = el.h = d; } updateNode(el); drawUI(); commit(); renderProps(); }
  if (b.dataset.fade) { el.fade = b.dataset.fade === 'none' ? null : { dir: b.dataset.fade, amt: el.fade?.amt ?? .5 }; updateNode(el); commit(); renderProps(); }
  if (b.dataset.fxp) { el.fx = FXP[b.dataset.fxp] ? { ...FXP[b.dataset.fxp] } : null; updateNode(el); commit(); renderProps(); }
  if (b.dataset.flip) { el[b.dataset.flip] = !el[b.dataset.flip]; renderStage(); commit(); renderProps(); }
  if (b.dataset.fm) { const m = b.dataset.fm; if (m === 'none') { el.fill = null; el.grad = null; } if (m === 'solid') { el.grad = null; if (!el.fill) el.fill = 'ci:primary'; } if (m === 'grad') el.grad = el.grad || { type: 'linear', angle: 90, c1: el.fill || 'ci:primary', a1: 1, c2: 'ci:secondary', a2: 1 }; updateNode(el); commit(); renderProps(); }
  if (b.dataset.gt) { el.grad.type = b.dataset.gt; updateNode(el); commit(); renderProps(); }
  if (b.dataset.gp) { const c = el.grad?.c1 || el.fill || 'ci:primary'; el.grad = Object.assign({ c1: c, c2: c }, GP[b.dataset.gp]); if (!el.fill) el.fill = c; updateNode(el); commit(); renderProps(); }
  if (a === 'reroll') { el.tex.seed = Math.floor(Math.random() * 99999); updateNode(el); commit(); }
  if (a === 'qrupd') { const t = $('#qrTxt').value.trim(); if (!t) return; try { const q = qrSubs(t); el.subs = q.subs; el.bw = el.bh = q.size; el.qr = t; if (el.slot) S.slots[el.slot] = t; updateNode(el); commit(); renderProps(); toast('QR-Code aktualisiert'); } catch (err) { toast(err.message); } }
  if (a === 'lock') { el.locked = !el.locked; updateNode(el); drawUI(); commit(); renderProps(); }
  if (a === 'img') pickImage(el.id);
  if (a === 'imgclr') { el.img = null; updateNode(el); commit(); renderProps(); }
  if (a === 'trace') { S.trace.src = 'sel'; gotoTab('vec'); runTrace(); }
  if (a === 'topath') toPath(el);
  if (a === 'nodes') { setTool('node'); }
  if (a === 'split') splitPath();
  if (a === 'rule') { el.rule = el.rule === 'nonzero' ? 'evenodd' : 'nonzero'; updateNode(el); commit(); renderProps(); }
  if (b.dataset.rw) rewrite(el, b.dataset.rw === 'own' ? ($('#rwOwn').value.trim() || 'besser') : b.dataset.rw, b);
});
function setColor(key, v) {
  if (key === 'bg') { page().bg = v === 'none' ? 'transparent' : v; renderStage(); commit(); renderProps(); renderPages(); return; }
  const list = sels(); if (!list.length) return;
  for (const el of list) {
    if (key === 'fill' && list.length > 1) { if (el.type === 'text') el.color = v; else if (el.type !== 'image') { el.fill = v; el.grad = null; } updateNode(el); continue; }
    setK(el, key, v === 'none' ? null : v); if (key === 'stroke' && v !== 'none' && !el.sw) el.sw = r1(Math.max(1, 4 * unitU())); if (key === 'fill') el.grad = null;
    updateNode(el);
  }
  renderStage(); commit(); renderProps();
}

/* ===== Druck & Auftrag ===== */
function resCheck() {
  const pr = S.doc.print; if (!pr) return [];
  const out = [];
  S.doc.pages.forEach((pg, pi) => pg.els.forEach(el => {
    if (el.type !== 'image' || el.hidden || el.tex) return; const info = imgInfo(el.img); if (!info || info.svg) return;
    const pl = imgPlace(el, info.w, info.h), inch = pl.w / PXMM / 25.4, dpi = Math.round(info.w / inch);
    out.push({ name: el.name, pg: pi + 1, dpi, st: dpi >= pr.dpi * .9 ? 'ok' : dpi >= Math.min(150, pr.dpi * .6) ? 'mid' : 'bad' });
  }));
  return out;
}
const ORDER_DEF = () => ({ aufl: '', mat: '', ver: '', druck: '', kon: '', termin: '', druckerei: '', dmail: '', kontakt: '', tel: '', liefer: prof().address || '', note: '' });
function orderText() {
  const d = S.doc, pr = d.print, o = Object.assign(ORDER_DEF(), d.order || {}), prod = PROD[pr.prod] || PROD.eigen, p = prof();
  const fw = pr.wmm + 2 * pr.bleed, fh = pr.hmm + 2 * pr.bleed, nP = d.pages.length;
  const L = [
    `Betreff: Druckauftrag ${prod.n} – ${p.name}`, '',
    `Guten Tag${o.druckerei ? ' ' + o.druckerei + '-Team' : ''},`, '', `hiermit beauftragen bzw. erfragen wir folgenden Druck:`, '',
    `## Produkt`, `Produkt: ${prod.n}`, `Endformat: ${fmtMM(pr.wmm)} × ${fmtMM(pr.hmm)} (${pr.wmm > pr.hmm ? 'quer' : pr.wmm < pr.hmm ? 'hoch' : 'quadratisch'})`,
    `Umfang: ${nP} Seite${nP > 1 ? 'n' : ''}${o.druck ? ', ' + o.druck : ''}`, o.mat ? `Material: ${o.mat}` : '', o.ver && o.ver !== 'keine' ? `Veredelung: ${o.ver}` : '', o.kon ? `Weiterverarbeitung: ${o.kon}` : '', `Auflage: ${o.aufl || '—'}`, '',
    `## Druckdaten`, `Datenformat: PDF, ${fmtMM(fw)} × ${fmtMM(fh)} inkl. ${pr.bleed} mm Beschnitt je Seite`, `Sicherheitsabstand: ${pr.safe} mm`, `Auflösung: ${pr.dpi} dpi, Farbraum RGB (bitte für den Druck in CMYK umwandeln)`, `Schnittmarken: ${pr.marks !== false ? 'ja' : 'nein'}`,
    `Hausfarben: ${TOK.slice(0, 3).map(([t, n]) => `${n} ${p.colors[t].toUpperCase()} (ca. CMYK ${cmyk(p.colors[t]).join('/')})`).join('; ')}`, '',
    `## Lieferung`, o.termin ? `Gewünschter Liefertermin: ${o.termin}` : '', `Lieferadresse: ${o.liefer || '—'}`, `Rechnung an: ${p.name}${p.address ? ', ' + p.address : ''}`, '',
    `## Kontakt`, o.kontakt ? `Ansprechpartner: ${o.kontakt}` : '', o.tel ? `Telefon: ${o.tel}` : '', o.note ? `Hinweis: ${o.note}` : '', '',
    `Bitte senden Sie uns vorab ein Angebot bzw. eine Auftragsbestätigung.`, '', `Mit freundlichen Grüßen`, o.kontakt || '', p.name
  ];
  return L.filter((l, i) => l !== '' || L[i - 1] !== '').filter(l => l !== undefined);
}
function renderDruck(box) {
  const d = S.doc, pr = d.print;
  const groups = [['Klein', ['vk', 'vkh', 'pk', 'a6', 'a5', 'dl', 'a4', 'dl6', 'st']], ['Groß', ['a3', 'a2', 'a1', 'a0', 'ru', 'bn2', 'bn3', 'bz']]];
  let h = `<h2>Druck & Auftrag</h2><p class="hint">Von der Visitenkarte bis zum Banner – mit Beschnittzugabe, Sicherheitsabstand und Druck-PDF.</p>`;
  h += groups.map(([g, ks]) => `<h3>${g}</h3><div class="chips">${ks.map(k => `<button class="chip${S.fmt === k ? ' on' : ''}" data-pf="${k}">${esc(PRINT[k].n)}</button>`).join('')}</div>`).join('');
  h += `<h3>Eigenes Format</h3><div class="g3"><div><label>Breite</label><input type="number" id="cfW" value="${pr ? r1(pr.wmm >= 1000 ? pr.wmm / 10 : pr.wmm) : 210}" min="1" step="0.1"></div><div><label>Höhe</label><input type="number" id="cfH" value="${pr ? r1(pr.wmm >= 1000 ? pr.hmm / 10 : pr.hmm) : 297}" min="1" step="0.1"></div><div><label>Einheit</label><select id="cfU"><option value="mm">mm</option><option value="cm"${pr && pr.wmm >= 1000 ? ' selected' : ''}>cm</option><option value="m">m</option><option value="px">px (Bildschirm)</option></select></div></div>
  <button class="btn sm" id="cfGo">Format anlegen</button>`;
  if (!pr) { h += `<p class="foot">Aktuell ist ein Bildschirmformat gewählt. Wähle oben ein Druckprodukt, dann erscheinen Beschnitt, Auflösungs-Check, Druck-PDF und Auftragsblatt.</p>`; box.innerHTML = h; return; }
  const rc = resCheck(), prod = PROD[pr.prod] || PROD.eigen, o = Object.assign(ORDER_DEF(), d.order || {});
  h += `<div class="card" style="margin-top:12px"><h4>${esc(fmtName())}</h4>
   <p class="hint" style="margin:0 0 8px">Endformat ${fmtMM(pr.wmm)} × ${fmtMM(pr.hmm)} · Datenformat ${fmtMM(pr.wmm + 2 * pr.bleed)} × ${fmtMM(pr.hmm + 2 * pr.bleed)}</p>
   <div class="g3"><div><label>Beschnitt (mm)</label><input type="number" data-pk2="bleed" value="${pr.bleed}" min="0" step="0.5"></div><div><label>Sicherheit (mm)</label><input type="number" data-pk2="safe" value="${pr.safe}" min="0" step="0.5"></div><div><label>Auflösung</label><select data-pk2="dpi">${[72, 100, 120, 150, 200, 300].map(v => `<option value="${v}"${pr.dpi === v ? ' selected' : ''}>${v} dpi</option>`).join('')}</select></div></div>
   <label class="ck"><input type="checkbox" data-pk2="guides" ${pr.guides !== false ? 'checked' : ''}> Beschnitt und Sicherheitsabstand anzeigen</label>
   <label class="ck"><input type="checkbox" data-pk2="marks" ${pr.marks !== false ? 'checked' : ''}> Schnittmarken im PDF</label>
   <p class="hint"><span class="lg pink"></span> Endformat (Schnittkante) &nbsp; <span class="lg blue"></span> Sicherheitsabstand – Texte und Logos innerhalb halten. Flächen und Fotos, die bis an den Rand reichen, verlängert die Öffikoje im Druck-PDF automatisch in den Beschnitt.</p>
   <div class="row" style="flex-wrap:wrap"><button class="btn pri sm" id="pdfGo">Druck-PDF erstellen</button><button class="btn sm" id="pngPrint">PNG in Druckauflösung</button></div></div>`;
  h += `<h3>Bildauflösung</h3>${rc.length ? `<ul class="chk">${rc.map(r => `<li><span class="${r.st === 'ok' ? 'ok' : r.st === 'mid' ? 'mid' : 'no'}">${r.st === 'ok' ? '✓' : r.st === 'mid' ? '!' : '✗'}</span> ${esc(r.name)} (Seite ${r.pg}): ${r.dpi} dpi${r.st !== 'ok' ? ' – größeres Foto verwenden oder kleiner einsetzen' : ''}</li>`).join('')}</ul>` : '<p class="hint">Keine Fotos im Design.</p>'}`;
  const sel = (k, list, label) => list.length ? `<div class="fld"><label>${label}</label><select data-ok="${k}"><option value="">– bitte wählen –</option>${list.map(x => `<option${o[k] === x ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select></div>` : '';
  h += `<h3>Auftrag an die Druckerei</h3><div class="card">
   ${sel('mat', prod.mat, 'Material / Papier')}${sel('druck', prod.druck, 'Druck')}${sel('ver', prod.ver, 'Veredelung')}${sel('kon', prod.kon, pr.prod === 'banner' ? 'Konfektion' : 'Weiterverarbeitung')}
   <div class="g2"><div><label>Auflage</label><input type="text" data-ok="aufl" list="aufList" value="${esc(o.aufl)}" placeholder="z. B. ${prod.auf[1] || prod.auf[0]}"><datalist id="aufList">${prod.auf.map(a => `<option value="${a}">`).join('')}</datalist></div><div><label>Liefertermin</label><input type="text" data-ok="termin" value="${esc(o.termin)}" placeholder="z. B. 15.3."></div></div>
   <div class="g2"><div><label>Druckerei</label><input type="text" data-ok="druckerei" value="${esc(o.druckerei)}"></div><div><label>E-Mail Druckerei</label><input type="text" data-ok="dmail" value="${esc(o.dmail)}"></div></div>
   <div class="g2"><div><label>Ansprechpartner</label><input type="text" data-ok="kontakt" value="${esc(o.kontakt)}"></div><div><label>Telefon</label><input type="text" data-ok="tel" value="${esc(o.tel)}"></div></div>
   <div class="fld"><label>Lieferadresse</label><input type="text" data-ok="liefer" value="${esc(o.liefer)}"></div>
   <div class="fld"><label>Hinweis</label><input type="text" data-ok="note" value="${esc(o.note)}" placeholder="z. B. bitte Proof per E-Mail"></div>
   <label class="lbl">E-Mail-Text</label><textarea id="ordTxt" rows="10" readonly>${esc(orderText().map(l => l.replace(/^## /, '')).join('\n'))}</textarea>
   <div class="row" style="flex-wrap:wrap;margin-top:6px"><button class="btn sm" id="ordCopy">Text kopieren</button><button class="btn sm" id="ordPdf">Auftragsblatt (PDF)</button><button class="btn pri sm" id="ordZip">Druck-PDF + Auftrag (ZIP)</button></div>
   ${o.dmail ? `<p class="hint">Druckerei: ${esc(o.dmail)}</p>` : ''}</div>`;
  box.innerHTML = h;
}
side.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.pf) setFormat(b.dataset.pf);
  if (b.id === 'cfGo') {
    const u = $('#cfU').value, w = parseFloat($('#cfW').value), h = parseFloat($('#cfH').value); if (!(w > 0 && h > 0)) { toast('Bitte Breite und Höhe angeben'); return; }
    if (u === 'px') setFormat('custom', { px: true, w: Math.round(w), h: Math.round(h) });
    else { const f = u === 'cm' ? 10 : u === 'm' ? 1000 : 1; setFormat('custom', { wmm: w * f, hmm: h * f }); }
  }
  if (b.id === 'pdfGo') { toast('Druck-PDF wird erstellt …', 8000); await tick(); try { await saveFile(fname() + '_druck.pdf', await buildPrintPdf()); } catch (err) { toast('PDF fehlgeschlagen: ' + (err?.message || err)); } }
  if (b.id === 'pngPrint') { toast('PNG wird gerendert …'); await tick(); const pr = S.doc.print; const c = await renderCanvas({ scale: pr.dpi / 96, bleed: true, pg: S.pg }); await saveFile(fname() + `_${pr.dpi}dpi.png`, await toBlob(c, 'image/png')); }
  if (b.id === 'ordCopy') copyText($('#ordTxt').value, b);
  if (b.id === 'ordPdf') await saveFile(fname() + '_auftrag.pdf', orderPdf());
  if (b.id === 'ordZip') { toast('Paket wird erstellt …', 8000); await tick(); const pdf = await buildPrintPdf(); const zip = OeffiPptx.zip([{ name: fname() + '_druck.pdf', data: pdf }, { name: fname() + '_auftrag.pdf', data: orderPdf() }, { name: fname() + '_auftrag.txt', data: orderText().map(l => l.replace(/^## /, '')).join('\r\n') }]); await saveFile(fname() + '_druckpaket.zip', zip); }
});
side.addEventListener('change', e => {
  const t = e.target, pr = S.doc.print;
  if (t.dataset.pk2 && pr) { const k = t.dataset.pk2; pr[k] = t.type === 'checkbox' ? t.checked : parseFloat(t.value); renderStage(); commit(); renderDruck(side); }
  if (t.dataset.ok) { S.doc.order = Object.assign(ORDER_DEF(), S.doc.order || {}, { [t.dataset.ok]: t.value }); autosave(); const ta = $('#ordTxt'); if (ta) ta.value = orderText().map(l => l.replace(/^## /, '')).join('\n'); }
});
function orderPdf() { const L = orderText().filter(l => !l.startsWith('Betreff:')); const tp = OeffiPdf.textPage(L, 'Druckauftrag – ' + (PROD[S.doc.print.prod] || PROD.eigen).n); return OeffiPdf.buildPdf([tp], { title: 'Druckauftrag' }); }

/* ===== CI ===== */
function renderCI(box) {
  const p = prof(), f = (k, l, ph = '') => `<div class="fld"><label>${l}</label><input type="text" data-pk="${k}" value="${esc(p[k] || '')}" placeholder="${esc(ph)}"></div>`;
  const ta = (k, l, rows = 2) => `<div class="fld"><label>${l}</label><textarea data-pk="${k}" rows="${rows}">${esc(p[k] || '')}</textarea></div>`;
  const logoBox = (k, l) => `<div class="card"><h4>${l}${p[k] ? `<button class="btn sm" data-lg-del="${k}">Entfernen</button>` : ''}</h4>
    ${p[k] ? `<div style="background:${k === 'logoLight' ? esc(p.colors.primary) : '#fff'};border-radius:10px;padding:10px;display:grid;place-items:center"><img src="${esc(p[k].src)}" alt="" style="max-width:100%;max-height:70px"></div>` : '<p class="hint">Noch kein Logo.</p>'}
    <div class="row" style="margin-top:8px;flex-wrap:wrap"><button class="btn sm" data-lg-up="${k}">Hochladen</button>${k === 'logoLight' && p.logo ? '<button class="btn sm" data-lg-auto="1">Aus farbigem Logo erzeugen</button>' : ''}${k === 'logo' && p.logo ? '<button class="btn sm" data-lg-col="1">Farben übernehmen</button>' : ''}</div></div>`;
  box.innerHTML = `<h2 class="ph"><span>CI: ${esc(p.short)}</span><button class="btn sm danger" data-ci-del="1">Profil löschen</button></h2><p class="hint">Gilt sofort für alle Designs dieser Institution.</p>
  ${logoBox('logo', 'Logo farbig (für helle Flächen)')}
  <label class="ck"><input type="checkbox" id="rmWhite" checked> Weißen Hintergrund beim Hochladen entfernen</label>
  ${logoBox('logoLight', 'Logo hell (für dunkle Flächen)')}
  <h3>Hausfarben</h3>${TOK.map(([t, n]) => `<div class="row"><label>${n}</label><input type="color" data-pc="${t}" value="${esc(p.colors[t])}"><input type="text" data-pc="${t}" value="${esc(p.colors[t])}" style="width:110px"></div>`).join('')}
  <p class="hint">Weitere Farben sammelst du im Reiter Farben.</p>
  <h3>Schwung-Farben</h3><div class="row"><label>3-farbig</label>${[0, 1, 2].map(i => `<input type="color" data-ps="A${i}" value="${esc((p.swooshA || [])[i] || '#000000')}">`).join('')}</div>
  <div class="row"><label>Ecken</label>${[0, 1, 2].map(i => `<input type="color" data-ps="B${i}" value="${esc((p.swooshB || [])[i] || '#000000')}">`).join('')}</div>
  <h3>Schriften</h3><div class="g2"><div><label>Überschrift</label><select data-pk="fontHead">${FONTS.map(x => `<option${p.fontHead === x ? ' selected' : ''}>${x}</option>`).join('')}</select></div><div><label>Fließtext</label><select data-pk="fontBody">${FONTS.map(x => `<option${p.fontBody === x ? ' selected' : ''}>${x}</option>`).join('')}</select></div></div>
  <label class="ck"><input type="checkbox" data-pk="headUpper" ${p.headUpper ? 'checked' : ''}> Überschriften in Großbuchstaben</label>
  <h3>Angaben</h3>${f('name', 'Name')}${f('short', 'Kurzname (Wortmarke)')}${f('claim', 'Claim / Slogan')}${f('brand1', 'Pinsel-Titel (z. B. SEESPORT)')}${f('brand2', 'Pinsel-Untertitel (z. B. ORT)')}${f('web', 'Website')}${f('insta', 'Instagram', '@…')}${f('yt', 'YouTube', '@…')}${f('address', 'Adresse')}${f('phone', 'Telefon')}${f('mail', 'E-Mail')}
  <h3>Für KI & SEO</h3>${ta('tone', 'Tonalität')}${ta('audience', 'Zielgruppe')}${ta('keywords', 'Stamm-Keywords (Komma)', 3)}${ta('hashtags', 'Stamm-Hashtags', 3)}
  <h3>CI sichern &amp; laden</h3><p class="hint">Deine CI (Farben, Schriften, Texte, Logos) liegt nur in diesem Browser, nicht im Code. Mit der Datei stellst du sie nach dem Löschen der Browserdaten oder auf einem anderen Gerät wieder her. Die Datei nie öffentlich ablegen.</p>
  <div class="row" style="flex-wrap:wrap"><button class="btn sm" data-ci-exp="1">CI als Datei sichern</button><button class="btn sm" data-ci-imp="1">CI aus Datei laden</button><button class="btn sm" data-ci-paste="1">CI-Text einfügen</button></div>
  <div class="row" style="margin-top:12px"><button class="btn sm" data-ci-reset="1">Auf Startwerte zurücksetzen</button></div>`;
}
let ciT; const saveP = () => { clearTimeout(ciT); ciT = setTimeout(saveProfiles, 600); };
side.addEventListener('input', e => {
  const t = e.target, p = prof();
  if (t.dataset.ps) { const g = t.dataset.ps[0], i = +t.dataset.ps[1], key = 'swoosh' + g; if (!/^#[0-9a-f]{6}$/i.test(t.value)) return; p[key] = (p[key] || []).slice(); p[key][i] = t.value; saveP(); return; }
  if (t.dataset.pc) { const v = t.value; if (!/^#[0-9a-f]{6}$/i.test(v)) return; p.colors[t.dataset.pc] = v; $$(`[data-pc="${t.dataset.pc}"]`).forEach(x => { if (x !== t) x.value = v; }); applyAccent(); renderStage(); renderInst(); saveP(); }
  if (t.dataset.pk) { p[t.dataset.pk] = t.type === 'checkbox' ? t.checked : t.value; if (t.dataset.pk === 'short') { p.tab = t.value; renderInst(); } if (/font|headUpper/.test(t.dataset.pk)) { loadFonts().then(() => { S.doc.pages.forEach(pg => pg.els.forEach(fit)); renderStage(); }); if (t.dataset.pk === 'headUpper') S.doc.pages.forEach(pg => pg.els.filter(x => x.slot === 'headline').forEach(x => { x.upper = t.checked; fit(x); })); } S.doc.pages.forEach(pg => pg.els.forEach(fit)); renderStage(); saveP(); }
});
let logoTarget = null;
const fileLogo = fileInput('image/*,.svg');
fileLogo.addEventListener('change', async () => {
  const f = fileLogo.files[0]; if (!f) return; const p = prof(), rm = $('#rmWhite')?.checked;
  try {
    const raw = await readFile(f); const d = await downscale(raw, 1200, 'image/png');
    if (rm) { const x = d.canvas.getContext('2d'), id = x.getImageData(0, 0, d.w, d.h), a = id.data; for (let i = 0; i < a.length; i += 4) { const mn = Math.min(a[i], a[i + 1], a[i + 2]); if (mn > 238) a[i + 3] = 0; else if (mn > 215) a[i + 3] = Math.round(a[i + 3] * (238 - mn) / 23); } x.putImageData(id, 0, 0); }
    const blob = await new Promise(r => d.canvas.toBlob(r, 'image/png')); const dataURL = d.canvas.toDataURL('image/png');
    p[logoTarget] = { src: await storeBlob(blob, dataURL), w: d.w, h: d.h };
    S.doc.pages.forEach(pg => pg.els.forEach(el => { if (el.slot === 'logo') refitLogo(el); })); renderStage(); renderCI(side); saveProfiles(); toast('Logo gespeichert');
    if (logoTarget === 'logo') { S.extract = await extractColors(dataURL, 6); toast('Logo gespeichert – Farben im Reiter Farben übernehmen'); }
  } catch (err) { toast('Das Logo konnte nicht gelesen werden.'); }
  fileLogo.value = '';
});
function refitLogo(el) { const info = imgInfo(el.img); if (!info) return; const right = el.x + el.w / 2 > S.doc.w / 2, edge = el.x + el.w, w = el.h * info.w / info.h; if (right) el.x = r1(edge - w); el.w = r1(w); }
async function autoLight() {
  const p = prof(); if (!p.logo) return; const im = await loadImg(p.logo.src); const c = document.createElement('canvas'); c.width = p.logo.w; c.height = p.logo.h; const x = c.getContext('2d'); x.drawImage(im, 0, 0, c.width, c.height);
  x.globalCompositeOperation = 'source-in'; x.fillStyle = '#ffffff'; x.fillRect(0, 0, c.width, c.height);
  const blob = await new Promise(r => c.toBlob(r, 'image/png')); p.logoLight = { src: await storeBlob(blob, c.toDataURL('image/png')), w: c.width, h: c.height };
  renderStage(); renderCI(side); saveProfiles(); toast('Helles Logo erzeugt');
}
side.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return; const p = prof();
  if (b.dataset.lgUp) { logoTarget = b.dataset.lgUp; fileLogo.click(); }
  if (b.dataset.lgDel) { p[b.dataset.lgDel] = null; renderStage(); renderCI(side); saveProfiles(); }
  if (b.dataset.lgAuto) autoLight();
  if (b.dataset.lgCol) { S.extract = await extractColors(p.logo.src, 6); gotoTab('col'); }
  if (b.dataset.ciReset) { const keep = { logo: p.logo, logoLight: p.logoLight, palette: p.palette }; P[S.inst] = Object.assign(BLANK(p.short || NEWNAME), keep); setInst(S.inst); saveProfiles(); }
  if (b.dataset.ciDel) { if (!confirm('Profil „' + p.short + '“ mit Farben und Logos wirklich löschen?')) return; delete P[S.inst]; if (!Object.keys(P).length) P['p' + uid()] = BLANK(NEWNAME); setInst(firstInst()); saveProfiles(); toast('Profil gelöscht'); }
  if (b.dataset.ciExp) { try { await ciExport(); } catch (err) { toast('CI konnte nicht gesichert werden.'); } }
  if (b.dataset.ciImp) fileCI.click();
  if (b.dataset.ciPaste) { const t = prompt('Inhalt der Datei oeffikoje-ci-privat.json hier einfügen:'); if (t) ciImportText(t); }
});

/* ===== CI sichern & laden (CI liegt nur im Browser, nie im Code) ===== */
const blobToURL = bl => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(bl); });
async function logoData(l) { if (!l || !l.src) return null; if (String(l.src).startsWith('data:')) return l; try { return { ...l, src: await blobToURL(await (await fetch(l.src)).blob()) }; } catch (e) { return null; } }
async function ciExport() {
  const out = {};
  for (const k of Object.keys(P)) { const q = JSON.parse(JSON.stringify(P[k])); q.logo = await logoData(P[k].logo); q.logoLight = await logoData(P[k].logoLight); out[k] = q; }
  await saveFile('oeffikoje-ci-privat.json', JSON.stringify({ app: 'oeffikoje-ci', v: 1, P: out }, null, 1));
}
const HEX6 = /^#[0-9a-f]{6}$/i;
async function ciImport(d) {
  if (!d || !d.P || typeof d.P !== 'object') throw new Error('keine CI-Datei');
  let n = 0;
  for (const k of Object.keys(d.P).filter(x => /^[a-z0-9_-]{1,24}$/i.test(x)).slice(0, 12)) {
    const sp = d.P[k]; if (!sp || typeof sp !== 'object') continue;
    const B0 = BLANK(NEWNAME), q = BLANK(NEWNAME);
    for (const f of Object.keys(B0)) {
      if (!(f in sp) || f === 'logo' || f === 'logoLight' || f === 'colors') continue;
      const v = sp[f], dv = B0[f];
      if (f === 'palette') { if (Array.isArray(v)) q[f] = v.filter(c => HEX6.test(c)).slice(0, 40); }
      else if (f === 'swooshA' || f === 'swooshB') { if (Array.isArray(v) && v.length === 3 && v.every(c => HEX6.test(c))) q[f] = v.slice(); }
      else if (f === 'fontHead' || f === 'fontBody') { if (FONTS.includes(v)) q[f] = v; }
      else if (typeof dv === 'boolean') { if (typeof v === 'boolean') q[f] = v; }
      else if (typeof dv === 'string') { if (typeof v === 'string') q[f] = v.slice(0, 600); }
    }
    for (const t of Object.keys(B0.colors)) if (HEX6.test(sp.colors?.[t] || '')) q.colors[t] = sp.colors[t];
    for (const f of ['logo', 'logoLight']) { const l = sp[f]; if (l && typeof l.src === 'string' && /^data:image\//.test(l.src)) { try { const bl = await (await fetch(l.src)).blob(); q[f] = { src: await storeBlob(bl, l.src), w: +l.w || 0, h: +l.h || 0 }; } catch (e) { } } }
    P[k] = q; n++;
  }
  if (!n) throw new Error('leer');
  if (P.p1 && !('p1' in d.P) && JSON.stringify(P.p1) === JSON.stringify(BLANK(NEWNAME))) delete P.p1;
  if (!(S.inst in P)) S.inst = firstInst();
  setInst(S.inst); renderCI(side); await saveProfiles(); toast('CI geladen: ' + n + (n === 1 ? ' Profil' : ' Profile'));
}
async function ciImportText(t) { try { await ciImport(JSON.parse(String(t).replace(/^\uFEFF/, '').trim())); } catch (err) { toast(err instanceof SyntaxError ? 'Das ist kein gültiger CI-Text (JSON).' : 'Das ist keine gültige CI-Datei.', 5000); } }
const fileCI = fileInput('*/*');
fileCI.addEventListener('change', async () => { const f = fileCI.files[0]; if (!f) return; await ciImportText(await f.text()); fileCI.value = ''; });

/* ===== KI ===== */
const KINDS = ['Bericht / Rückblick', 'Ankündigung / Termin', 'Ergebnis / Platzierung', 'Zitat / Statement', 'Mitgliederwerbung / Aufruf', 'Sponsorendank', 'Flyer / Plakat-Text', 'Sonstiges'];
const CHANNELS = [['instagram', 'Instagram'], ['facebook', 'Facebook'], ['homepage', 'Homepage-Artikel'], ['youtube', 'YouTube'], ['whatsapp', 'WhatsApp-Kanal']];
const KI = { kind: KINDS[0], ch: { instagram: true, facebook: true, homepage: true, youtube: false, whatsapp: false }, infos: '', focus: '', extra: '', busy: false, apply: true };
function renderKI(box) {
  const p = prof();
  box.innerHTML = `<h2>Inhalte mit KI</h2><p class="hint">Stichpunkte rein – Grafiktexte, Posts mit Hashtags, Homepage-Artikel und SEO-Daten im Stil von <b>${esc(p.short)}</b> raus.</p>
  <div class="fld"><label>Anlass</label><select id="kiKind">${KINDS.map(k => `<option${KI.kind === k ? ' selected' : ''}>${k}</option>`).join('')}</select></div>
  <div class="fld"><label>Kanäle</label><div class="chips">${CHANNELS.map(([k, n]) => `<button class="chip${KI.ch[k] ? ' on' : ''}" data-ch="${k}">${n}</button>`).join('')}</div></div>
  <div class="fld"><label>Infos (was, wann, wo, wer, Ergebnisse, Zitate)</label><textarea id="kiInfos" rows="7" placeholder="z. B. Sa 14.9. Saisonabschluss am See, 3 Kutter, Jugend gewinnt Ruderrennen gegen Eltern, Grillen, Danke an Bäckerei Müller">${esc(KI.infos)}</textarea></div>
  <div class="fld"><label>Fokus-Keyword (optional)</label><input type="text" id="kiFocus" value="${esc(KI.focus)}" placeholder="z. B. Kutterrudern"></div>
  <div class="fld"><label>Zusatzwunsch (optional)</label><input type="text" id="kiExtra" value="${esc(KI.extra)}" placeholder="z. B. Sponsoren erwähnen, besonders kurz"></div>
  <div class="row"><button class="btn sm" id="kiPhoto">${S.photoAI ? 'Foto gewählt ✓' : 'Foto für Alt-Text & Design'}</button></div>
  <label class="ck"><input type="checkbox" id="kiApply" ${KI.apply ? 'checked' : ''}> Ergebnis direkt ins Design übernehmen</label>
  <button class="btn pri" id="kiGo" style="width:100%" ${KI.busy ? 'disabled' : ''}>${KI.busy ? 'KI schreibt …' : 'Inhalte erzeugen'}</button>
  <div id="kiOut" style="margin-top:14px"></div>`;
  if (!aiOk()) $('#kiOut').innerHTML = '<p class="hint">Keine KI verbunden. In Claude geöffnet läuft Claude – sonst trag unten einen kostenlosen Gemini-Schlüssel ein. Editor, Druck und Export funktionieren auch ohne.</p>' + aiSettingsHTML();
  if (S.ai) renderAIOut();
}
side.addEventListener('input', e => { if (e.target.id === 'kiInfos') KI.infos = e.target.value; if (e.target.id === 'kiFocus') KI.focus = e.target.value; if (e.target.id === 'kiExtra') KI.extra = e.target.value; });
side.addEventListener('change', e => { if (e.target.id === 'kiKind') KI.kind = e.target.value; if (e.target.id === 'kiApply') KI.apply = e.target.checked; });
const filePhotoAI = fileInput('image/*');
filePhotoAI.addEventListener('change', async () => { const f = filePhotoAI.files[0]; if (!f) return; const id = await addImageFile(f); S.photoAI = id; S.slots.photo = id; const ph = els().find(x => x.slot === 'photo'); if (ph) { ph.img = id; updateNode(ph); commit(); } renderKI(side); toast('Foto übernommen'); filePhotoAI.value = ''; });
side.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.ch) { KI.ch[b.dataset.ch] = !KI.ch[b.dataset.ch]; b.classList.toggle('on'); }
  if (b.id === 'kiPhoto') filePhotoAI.click();
  if (b.id === 'kiGo') runAI();
  if (b.dataset.copy) copyText(b.dataset.copy === 'html' ? (S.ai?.homepage?.html || '') : $('#' + b.dataset.copy)?.value || '', b);
  if (b.id === 'aiApply') { applyAI(); toast('Texte ins Design übernommen'); }
});
function promptFor() {
  const p = prof(), chans = CHANNELS.filter(([k]) => KI.ch[k]).map(c => c[1]).join(', ') || 'keine (nur Grafik und SEO)';
  return `Du bist Redakteur für Öffentlichkeitsarbeit und SEO für „${p.name}“ (Claim: ${p.claim}).
Website: ${p.web || '—'} · Instagram: ${p.insta || '—'} · YouTube: ${p.yt || '—'} · Adresse: ${p.address || '—'}
Zielgruppe: ${p.audience}
Tonalität: ${p.tone}
Stamm-Keywords: ${p.keywords}
Stamm-Hashtags: ${p.hashtags}
Anlass: ${KI.kind}
Format der Grafik: ${fmtName()}
Gewünschte Kanäle: ${chans}
${KI.focus ? 'Fokus-Keyword (verbindlich): ' + KI.focus : 'Wähle selbst ein Fokus-Keyword mit lokalem Bezug (Sportart/Thema + Ort oder Region).'}
${KI.extra ? 'Zusatzwunsch: ' + KI.extra : ''}

INFOS VOM ÖFFENTLICHKEITSARBEITER:
"""
${KI.infos}
"""

Regeln:
- Verwende nur Fakten aus den Infos (und ggf. dem Foto). Erfinde keine Namen, Zahlen, Ergebnisse, Daten oder Zitate. Fehlt etwas, lass es weg.
- Bei Kindern und Jugendlichen nur Vornamen.
- Deutsch, neue Rechtschreibung, aktiv, konkret, keine Floskeln wie „ein voller Erfolg“.
- SEO: Fokus-Keyword natürlich im SEO-Titel (max. 60 Zeichen), in der Meta-Beschreibung (120–155 Zeichen), im Slug, im Homepage-Titel und im ersten Absatz. Verwandte Keywords natürlich einstreuen, kein Keyword-Stuffing. Ortsbezug nutzen.
- Instagram: erste Zeile als Hook, kurze Absätze, Handlungsaufforderung, höchstens 4 Emojis, Hashtags NICHT in die Caption, sondern 10–15 Stück ins Feld hashtags.
- Facebook: sachlicher, 2–4 kurze Absätze, Verweis auf die Website.
- Homepage-Artikel: 300–500 Wörter, HTML nur mit <h2>, <h3>, <p>, <ul>, <li>, <strong>; kein <h1>.
- YouTube: Titel max. 70 Zeichen, Keyword vorn; Beschreibung mit Keyword in den ersten zwei Zeilen; 8–12 Tags.
- WhatsApp-Kanal: 2–4 Sätze, nüchtern, ein Link zur Website.
- Keyword-Orientierung an der CI: Fokus-Keyword und weitere Keywords bauen auf den Stamm-Keywords auf (mit Ort/Region); in die Instagram-Hashtags gehören mindestens 4 Stamm-Hashtags plus passende Anlass- und Orts-Hashtags.
- Homepage-Teaser ist der Textauszug: 160–280 Zeichen, enthält das Fokus-Keyword.
- Kanäle, die nicht gewünscht sind, als leere Strings bzw. leere Listen zurückgeben.
- Grafik: headline max. 6 Wörter, subline max. 14 Wörter, label = Rubrik in 1–2 Wörtern. Bei Terminen tag (nur Zahl) und monat (kurz). Bei Ergebnissen zahl (z. B. „1.“). Punkte: 3 kurze Stichpunkte.
- Wähle die passende Vorlage: "bericht", "termin", "ergebnis", "zitat", "mitglied" oder "glas".

Antworte AUSSCHLIESSLICH mit gültigem JSON (ohne Markdown) in genau diesem Schema:
{"vorlage":"","grafik":{"label":"","headline":"","subline":"","tag":"","monat":"","ort":"","zahl":"","zitat":"","autor":"","cta":"","punkte":["","",""]},"seo":{"fokus_keyword":"","keywords":[""],"seo_titel":"","meta_beschreibung":"","slug":"","alt_text":""},"instagram":{"caption":"","hashtags":[""]},"facebook":{"text":""},"homepage":{"titel":"","teaser":"","html":""},"youtube":{"titel":"","beschreibung":"","tags":[""]},"whatsapp":{"text":""}}`;
}
function parseJSON(t) { const a = t.indexOf('{'), b = t.lastIndexOf('}'); if (a < 0 || b < a) throw new Error('kein JSON'); return JSON.parse(t.slice(a, b + 1)); }
async function runAI() {
  if (!aiOk()) { toast('Keine KI verbunden – in Claude öffnen oder Gemini-Schlüssel eintragen (Creator → KI-Einstellungen)'); return; }
  if (!KI.infos.trim()) { toast('Bitte zuerst ein paar Infos eintragen'); $('#kiInfos')?.focus(); return; }
  KI.busy = true; renderKI(side); $('#kiOut').innerHTML = '<div class="busy">Claude schreibt Texte und SEO-Daten …</div>';
  try {
    const opts = { modelTier: 'default', cache: false };
    if (S.photoAI && IMG[S.photoAI]) { try { const lim = await askAI.limits(); if (!lim || lim.images) { const d = await downscale(IMG[S.photoAI].src, 1200, 'image/jpeg', .85); opts.images = [d.blob]; } } catch (e) { } }
    const res = await askAI(promptFor() + (opts.images ? '\nEin Foto des Anlasses ist angehängt: beschreibe es im alt_text sachlich (max. 125 Zeichen) und nutze nur sicher Erkennbares.' : ''), opts);
    S.ai = parseJSON(res.text); S.ai._inst = S.inst;
    if (KI.apply) applyAI();
    KI.busy = false; renderKI(side); autosave();
  } catch (e) {
    KI.busy = false; renderKI(side);
    const msg = e && e.code === 'rate_limited' ? 'Gerade zu viele Anfragen – bitte in einer Minute noch einmal.' : e && e.code === 'not_granted' ? 'Die KI-Nutzung wurde nicht freigegeben.' : 'Die Antwort konnte nicht verarbeitet werden. Bitte noch einmal versuchen.';
    $('#kiOut').innerHTML = `<p class="hint err">${esc(msg)}</p>`;
  }
}
function applyAI() {
  const a = S.ai; if (!a) return; const g = a.grafik || {};
  const set = (k, v) => { if (v != null && String(v).trim()) S.slots[k] = String(v).trim(); };
  set('label', g.label); set('headline', g.headline); set('sub', g.subline); set('day', g.tag); set('month', g.monat); set('place', g.ort); set('number', g.zahl); set('quote', g.zitat); set('author', g.autor); set('cta', g.cta); if (Array.isArray(g.punkte)) set('body', [g.subline, g.punkte.filter(Boolean).join(', ')].filter(Boolean).join('\n\n'));
  if (Array.isArray(g.punkte) && g.punkte.filter(Boolean).length) S.slots.points = g.punkte.filter(Boolean).join('\n');
  const tpl = S.doc.tpl && !/visitenkarte|vk_stil|leer/.test(S.doc.tpl) && STYLE_TPLS.some(t => t[0] === S.doc.tpl) ? S.doc.tpl : ['bericht', 'termin', 'ergebnis', 'zitat', 'mitglied', 'glas'].includes(a.vorlage) ? a.vorlage : 'bericht';
  const t = buildTpl(tpl, S.doc.w, S.doc.h, S.slots); page().els = t.els; page().bg = t.bg; S.doc.tpl = tpl; S.sel = []; renderAll(); commit();
}
function sanitizeHTML(html) {
  const ok = new Set(['H2', 'H3', 'P', 'UL', 'OL', 'LI', 'STRONG', 'EM', 'B', 'I', 'BR']);
  const src = new DOMParser().parseFromString('<div>' + String(html || '') + '</div>', 'text/html').body.firstChild, out = document.createElement('div');
  const walk = (n, to) => { for (const c of n.childNodes) { if (c.nodeType === 3) to.appendChild(document.createTextNode(c.textContent)); else if (c.nodeType === 1 && !/SCRIPT|STYLE/.test(c.tagName)) { if (ok.has(c.tagName)) { const e = document.createElement(c.tagName); to.appendChild(e); walk(c, e); } else walk(c, to); } } };
  if (src) walk(src, out); return out;
}
function seoChecks(a) {
  const kw = (a.seo?.fokus_keyword || '').toLowerCase().trim(); if (!kw) return [];
  const has = s => String(s || '').toLowerCase().includes(kw);
  const slugKw = kw.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-');
  const firstP = (String(a.homepage?.html || '').match(/<p>([\s\S]*?)<\/p>/i) || [])[1] || '';
  const words = String(a.homepage?.html || '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  const ml = (a.seo?.meta_beschreibung || '').length, tl = (a.seo?.seo_titel || '').length;
  const c = [[has(a.seo?.seo_titel), 'Keyword im SEO-Titel'], [tl > 0 && tl <= 60, `SEO-Titel ≤ 60 Zeichen (${tl})`], [has(a.seo?.meta_beschreibung), 'Keyword in der Meta-Beschreibung'], [ml >= 120 && ml <= 160, `Meta-Beschreibung 120–155 Zeichen (${ml})`], [String(a.seo?.slug || '').includes(slugKw.split('-')[0]), 'Keyword im Slug']];
  if (a.homepage?.html) c.push([has(a.homepage?.titel), 'Keyword in der Artikel-Überschrift'], [has(firstP), 'Keyword im ersten Absatz'], [words >= 300, `Artikellänge ≥ 300 Wörter (${words})`]);
  return c;
}
function renderAIOut() {
  const a = S.ai, out = $('#kiOut'); if (!a || !out) return;
  const box = (id, title, val, max, rows = 4) => `<div class="card"><h4>${title}<span class="cnt${max && String(val).length > max ? ' bad' : ''}" data-cnt="${id}">${String(val).length}${max ? ' / ' + max : ''}</span></h4><textarea id="${id}" data-max="${max || ''}" rows="${rows}">${esc(val)}</textarea><div class="row" style="margin:6px 0 0"><button class="btn sm" data-copy="${id}">Kopieren</button></div></div>`;
  const ig = a.instagram || {}, tags = (ig.hashtags || []).filter(Boolean).map(t => t.startsWith('#') ? t : '#' + t).join(' ');
  let h = `${a._inst && a._inst !== S.inst ? `<p class="hint">Diese Texte wurden für ${esc(P[a._inst].short)} erzeugt.</p>` : ''}<div class="row"><button class="btn sm pri" id="aiApply">Grafiktexte ins Design</button></div>`;
  const chk = seoChecks(a);
  h += `<div class="card"><h4>SEO</h4><div class="fld"><label>Fokus-Keyword</label><input type="text" id="seoKw" value="${esc(a.seo?.fokus_keyword || '')}"></div><div class="fld"><label>Weitere Keywords</label><input type="text" id="seoKws" value="${esc((a.seo?.keywords || []).join(', '))}"></div>
    ${box('seoT', 'SEO-Titel', a.seo?.seo_titel || '', 60, 2)}${box('seoM', 'Meta-Beschreibung', a.seo?.meta_beschreibung || '', 155, 3)}<div class="fld"><label>Slug</label><input type="text" id="seoS" value="${esc(a.seo?.slug || '')}"></div>${box('seoA', 'Alt-Text fürs Foto', a.seo?.alt_text || '', 125, 2)}
    ${chk.length ? `<ul class="chk">${chk.map(([ok, t]) => `<li><span class="${ok ? 'ok' : 'no'}">${ok ? '✓' : '✗'}</span> ${esc(t)}</li>`).join('')}</ul>` : ''}</div>`;
  if (ig.caption) h += box('igC', 'Instagram-Caption', ig.caption + (tags ? '\n\n' + tags : ''), 2200, 8);
  if (a.facebook?.text) h += box('fbT', 'Facebook', a.facebook.text, 0, 6);
  if (a.homepage?.html) { h += box('hpT', 'Homepage-Titel', a.homepage.titel || '', 70, 2) + box('hpTe', 'Teaser / Auszug', a.homepage.teaser || '', 300, 3); h += `<div class="card"><h4>Homepage-Artikel<span class="cnt">${String(a.homepage.html).replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length} Wörter</span></h4><div class="prev" id="hpPrev"></div><div class="row" style="margin:6px 0 0"><button class="btn sm" data-copy="html">HTML kopieren</button></div><p class="hint">In WordPress: Block „Individuelles HTML“ oder Code-Editor.</p></div>`; }
  if (a.homepage?.html) h += wpCardHTML();
  if (a.youtube?.titel) h += box('ytT', 'YouTube-Titel', a.youtube.titel, 70, 2) + box('ytD', 'YouTube-Beschreibung', a.youtube.beschreibung || '', 5000, 6) + box('ytG', 'YouTube-Tags', (a.youtube.tags || []).join(', '), 500, 2);
  if (a.whatsapp?.text) h += box('waT', 'WhatsApp-Kanal', a.whatsapp.text, 0, 4);
  out.innerHTML = h; const pv = $('#hpPrev'); if (pv) pv.appendChild(sanitizeHTML(a.homepage.html));
}
side.addEventListener('input', e => {
  const t = e.target; if (!S.ai) return; const m = { seoT: ['seo', 'seo_titel'], seoM: ['seo', 'meta_beschreibung'], seoA: ['seo', 'alt_text'], seoS: ['seo', 'slug'], seoKw: ['seo', 'fokus_keyword'], hpT: ['homepage', 'titel'], hpTe: ['homepage', 'teaser'], fbT: ['facebook', 'text'], ytT: ['youtube', 'titel'], ytD: ['youtube', 'beschreibung'], waT: ['whatsapp', 'text'] }[t.id];
  if (m) { (S.ai[m[0]] ||= {})[m[1]] = t.value; }
  const c = $(`[data-cnt="${t.id}"]`); if (c) { const mx = +t.dataset.max || 0; c.textContent = t.value.length + (mx ? ' / ' + mx : ''); c.classList.toggle('bad', !!mx && t.value.length > mx); }
});
async function copyText(t, b) {
  try { await navigator.clipboard.writeText(t); } catch (e) { const ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (x) { } ta.remove(); }
  if (b) { const o = b.textContent; b.textContent = 'Kopiert ✓'; setTimeout(() => b.textContent = o, 1400); }
}
async function rewrite(el, wish, btn) {
  if (!aiOk()) { toast('Keine KI verbunden – in Claude öffnen oder Gemini-Schlüssel eintragen (Creator → KI-Einstellungen)'); return; }
  const p = prof(); btn.disabled = true; const o = btn.textContent; btn.textContent = '…';
  try {
    const r = await askAI(`Formuliere diesen Text für eine Grafik von „${p.name}“ um. Wunsch: ${wish}. Tonalität: ${p.tone}. Behalte alle Fakten, erfinde nichts, Deutsch. Ähnliche Länge, außer der Wunsch verlangt etwas anderes. Antworte NUR mit dem neuen Text.\n\nText:\n${el.text}`, { modelTier: 'quick', cache: false });
    el.text = r.text.trim().replace(/^["„“]|["“”]$/g, ''); fit(el); updateNode(el); drawUI(); commit(); renderProps();
  } catch (e) { toast('Umformulieren hat nicht geklappt.'); btn.disabled = false; btn.textContent = o; }
}

/* ===== Auto-Creator: Stichpunkte + Fotos → Textpaket + Design-Varianten ===== */
const CR_FMTS = [['ig45', 'Instagram 4:5'], ['ig11', 'Instagram 1:1'], ['story', 'Story / Reel'], ['web', 'Homepage-Bild'], ['hero', 'Homepage-Header'], ['fb', 'Facebook'], ['yt', 'YouTube']];
const CR = { kind: KINDS[0], infos: '', focus: '', fmts: { ig45: true, story: true, web: true }, n: 3, out: 'var', noText: false, photos: [], busy: false, variants: [], texts: null, slots: null, round: 0 };
const KIND_TPLS = {
  0: ['news_kachel', 'ergebnis_pinsel', 'polaroid', 'bericht', 'glas', 'duoton', 'vorher_nachher'],
  1: ['termin_pinsel', 'termin', 'plakat_kreise', 'termine_liste', 'glas'],
  2: ['ergebnis_pinsel', 'ergebnis', 'news_kachel', 'duoton', 'glas'],
  3: ['zitat_pinsel', 'zitat', 'news_kachel', 'glas'],
  4: ['plakat_kreise', 'teamplayer', 'loewenstark', 'mitglied', 'duoton'],
  5: ['sponsoren', 'news_kachel', 'glas', 'bericht'],
  6: ['plakat_kreise', 'loewenstark', 'teamplayer', 'duoton', 'termin_pinsel'],
  7: ['news_kachel', 'glas', 'bericht', 'duoton', 'polaroid']
};
function pickTpls(fmt) {
  const ki = Math.max(0, KINDS.indexOf(CR.kind)), base = KIND_TPLS[ki] || KIND_TPLS[7];
  if (fmt === 'story') return ['story_aufruf', ...base];
  if (fmt === 'yt') return ['schule_thumb', 'live_thumb', 'glas', 'bericht'];
  if (fmt === 'web' || fmt === 'hero' || fmt === 'fb') return ['bericht', 'glas', 'news_kachel', 'banner_stil', 'ergebnis'];
  return base;
}
function slotsFrom(a, photos) {
  const s = { ...SAMPLE }, g = a.grafik || {}, set = (k, v) => { if (v != null && String(v).trim()) s[k] = String(v).trim(); };
  set('label', g.label); set('headline', g.headline); set('sub', g.subline); set('day', g.tag); set('month', g.monat); set('place', g.ort); set('number', g.zahl); set('quote', g.zitat); set('author', g.autor); set('cta', g.cta);
  if (Array.isArray(g.punkte) && g.punkte.filter(Boolean).length) { s.points = g.punkte.filter(Boolean).join('\n'); s.body = [g.subline, g.punkte.filter(Boolean).join(', ')].filter(Boolean).join('\n\n'); }
  const keys = ['photo', 'photo2', 'photo3', 'photo4', 'photo5', 'photo6'];
  if (photos.length) keys.forEach((k, i) => s[k] = photos[i % photos.length]);
  return s;
}
const slugify = t => String(t || '').toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70);
function localTexts() {
  const p = prof(), lines = CR.infos.split('\n').map(s => s.trim()).filter(Boolean), kw = (CR.focus || p.keywords.split(',')[0] || '').trim();
  const head = (lines[0] || '').split(/\s+/).slice(0, 6).join(' '), sub = (lines[1] || '').split(/\s+/).slice(0, 14).join(' '), body = lines.join('. ').replace(/\.\./g, '.');
  const tags = p.hashtags.split(/\s+/).filter(Boolean);
  return { _local: true, grafik: { headline: head, subline: sub, punkte: lines.slice(1, 4) }, seo: { fokus_keyword: kw, keywords: p.keywords.split(',').map(s => s.trim()).filter(Boolean).slice(0, 6), seo_titel: (kw ? `${kw}: ${head}` : head).slice(0, 60), meta_beschreibung: (kw ? `${kw} – ${body}` : body).slice(0, 155), slug: slugify(kw + ' ' + head), alt_text: head }, instagram: { caption: `${head}\n\n${body}\n\nMehr auf ${p.web || 'unserer Website'}`, hashtags: tags }, facebook: { text: `${body}\n\nAlle Infos: ${p.web}` }, homepage: { titel: kw ? `${kw}: ${head}` : head, teaser: body.slice(0, 280), html: `<p>${esc(body)}</p>` } };
}
function withCtx(fmt, slots, fn) {
  const sd = S.doc, ss = S.slots, f = SCREEN[fmt]; S.doc = { w: f.w, h: f.h, print: null, pages: [{ id: 'tmp', bg: '#ffffff', els: [] }] }; S.slots = slots;
  try { return fn(f); } finally { S.doc = sd; S.slots = ss; }
}
const RING_COLS = ['ci:accent', 'ci:secondary', '#4CAF50', '#F08A3C', '#E53935', '#9AA3AD'];
function remixEls(list, seed, W, mirror) {
  const r = prng(seed), shuffled = [...RING_COLS].sort(() => r() - .5); let ri = 0;
  for (const e of list) {
    if (e.tex) { e.tex = { ...e.tex, seed: Math.floor(r() * 99999) }; if (e.tex.kind === 'ring') e.tex.color = shuffled[ri++ % shuffled.length]; }
    if (mirror && !(e.x <= 1 && e.w >= W - 2)) { e.x = r1(W - e.x - e.w); if (e.rot) e.rot = -e.rot; if (e.type === 'text') e.align = e.align === 'left' ? 'right' : e.align === 'right' ? 'left' : e.align; if (e.type === 'path' && !e.qr) e.flipH = !e.flipH; }
  }
  return list;
}
function buildVariant(v) {
  const sl = v.slots || CR.slots; if (v.show) return buildShow(v, sl);
  return withCtx(v.fmt, sl, f => {
    let t = buildTpl(v.k, f.w, f.h, sl); const pages = (t.pages || [t]).map(p => ({ id: uid(), bg: p.bg, els: noTxt(remixEls(p.els, v.seed, f.w, v.mirror), v.noText) }));
    return { w: f.w, h: f.h, pages, svg: pageSvg(pages[0], 'thumb') };
  });
}
const SERIE_TPLS = { story: ['glas', 'news_kachel', 'duoton', 'story_aufruf'], yt: ['schule_thumb', 'glas', 'bericht'], web: ['bericht', 'glas', 'news_kachel', 'duoton'], hero: ['bericht', 'glas', 'banner_stil'], fb: ['bericht', 'glas', 'news_kachel'] };
const serieTpls = fmt => SERIE_TPLS[fmt] || ['news_kachel', 'glas', 'duoton', 'polaroid', 'bericht', 'ergebnis_pinsel'];
function noTxt(list, on) { if (!on) return list; const g = new Set(list.filter(e => e.type === 'text' && e.gid).map(e => e.gid)); return list.filter(e => e.type !== 'text' && !(e.gid && g.has(e.gid))); }
function showPage(id, f, i, n) {
  const p = prof(), els = [mk('image', { img: id, x: 0, y: 0, w: f.w, h: f.h, name: 'Foto ' + (i + 1) })];
  const lh = Math.round(Math.min(f.w, f.h) * .075); els.push(mk('rect', { x: 0, y: f.h - lh * 2.2, w: f.w, h: lh * 2.2, fill: '#000000', grad: { type: 'linear', angle: 270, c1: '#000000', c2: '#000000', a1: .55, a2: 0 }, name: 'Verlauf' }));
  els.push(logoEl('ci:logoLight', Math.round(f.w * .045), Math.round(f.h - lh * 1.55), lh, Math.round(lh * 3.6)));
  return { id: uid(), bg: '#000000', els };
}
function buildShow(v, sl) {
  return withCtx(v.fmt, sl, f => {
    const pages = [], ph = v.photos.length ? v.photos : [null];
    if (!v.noText) { S.slots = { ...sl, photo: ph[0], photo2: ph[1 % ph.length], photo3: ph[2 % ph.length] }; const t = buildTpl(v.k, f.w, f.h, S.slots); const p0 = (t.pages || [t])[0]; pages.push({ id: uid(), bg: p0.bg, els: remixEls(p0.els, v.seed, f.w, false) }); }
    ph.slice(0, 40).forEach((id, i) => { if (id) pages.push(showPage(id, f, i, ph.length)); });
    if (!pages.length) pages.push({ id: uid(), bg: '#ffffff', els: [] });
    return { w: f.w, h: f.h, pages, svg: pageSvg(pages[0], 'thumb') };
  });
}
function makeVariants() {
  CR.round++; const list = [], ph = CR._photos || [], nt = CR._noText, fmts = CR_FMTS.filter(([k]) => CR.fmts[k]).map(f => f[0]);
  if (CR.out === 'serie' && ph.length) fmts.forEach(fmt => { const ts = serieTpls(fmt), k = ts[(CR.round - 1) % ts.length]; ph.slice(0, 40).forEach((id, i) => list.push({ fmt, k, noText: nt, seed: hashStr(id + fmt + CR.round), slots: { ...CR.slots, photo: id, photo2: id, photo3: id, photo4: id } })); });
  else if (CR.out === 'show') fmts.forEach(fmt => { const ts = pickTpls(fmt); list.push({ fmt, k: ts[(CR.round - 1) % ts.length], show: true, noText: nt, photos: ph, seed: hashStr(fmt + CR.round) }); });
  else for (const fmt of fmts) pickTpls(fmt).filter((k, i, a) => a.indexOf(k) === i).slice(0, CR.n).forEach((k, i) => list.push({ fmt, k, noText: nt, seed: hashStr(k + fmt + CR.round), mirror: CR.round > 1 && (hashStr(k + CR.round) % 3 === 0) }));
  CR.variants = list.map(v => { try { return Object.assign(v, buildVariant(v)); } catch (e) { console.error(v.k, e); return null; } }).filter(Boolean);
}
function renderCreator(box) {
  const p = prof(), a = CR.texts;
  let h = `<h2>Creator</h2>${modeSeg()}<p class="hint">Einmal Stichpunkte und Fotos rein – fertige Designs für alle gewählten Formate plus Caption, Hashtags, Textauszug und Meta-Beschreibung, ausgerichtet an den Keywords von <b>${esc(p.short)}</b>.</p>
  <div class="fld"><label>Anlass</label><select id="crKind">${KINDS.map(k => `<option${CR.kind === k ? ' selected' : ''}>${k}</option>`).join('')}</select></div>
  <div class="fld"><label>Stichpunkte (was, wann, wo, wer) – leer lassen = Grafiken ohne Text</label><textarea id="crInfos" rows="6" placeholder="z. B.&#10;Jugend gewinnt Kutterrudern bei der Landesmeisterschaft&#10;Sa 14.9. in Dresden, 3 Boote am Start&#10;Danke an Trainer Tom und die Eltern">${esc(CR.infos)}</textarea></div>
  <div class="fld"><label>Fokus-Keyword (optional – sonst aus den CI-Keywords)</label><input type="text" id="crFocus" value="${esc(CR.focus)}" list="kwList" placeholder="${esc(p.keywords.split(',')[0] || '')}"><datalist id="kwList">${p.keywords.split(',').map(k => `<option value="${esc(k.trim())}">`).join('')}</datalist></div>
  <div class="fld"><label>Fotos (${CR.photos.length})</label><div class="crph">${CR.photos.map((id, i) => `<button class="crthumb" data-crdel="${i}" title="Entfernen" style="background-image:url('${esc(IMG[id]?.src || '')}')"></button>`).join('')}<button class="crthumb add" id="crAdd" title="Fotos hinzufügen">＋</button></div>${!CR.photos.length && LIB.items.length ? '<p class="hint" style="margin-top:4px">Ohne eigene Auswahl nimmt der Creator passende Fotos aus der Bibliothek.</p>' : ''}</div>
  <div class="fld"><label>Formate</label><div class="chips">${CR_FMTS.map(([k, n]) => `<button class="chip${CR.fmts[k] ? ' on' : ''}" data-crf="${k}">${n}</button>`).join('')}</div></div>
  <div class="fld"><label>Was soll entstehen?</label><div class="seg"><button data-crout="var" class="${CR.out === 'var' ? 'on' : ''}">Varianten</button><button data-crout="serie" class="${CR.out === 'serie' ? 'on' : ''}">Pro Foto eine</button><button data-crout="show" class="${CR.out === 'show' ? 'on' : ''}">Karussell</button></div>
   <p class="hint">${{ var: 'Mehrere Design-Vorschläge zum Aussuchen.', serie: 'Jedes Foto bzw. jeder Clip wird eine eigene Grafik – alle im gleichen Look.', show: 'Alle Fotos und Clips hintereinander als Instagram-Karussell – und mit einem Klick als Diashow-Video.' }[CR.out]}</p></div>
  ${CR.out === 'var' ? `<div class="fld"><label>Varianten je Format</label><div class="seg">${[2, 3, 4, 5].map(n => `<button data-crn="${n}" class="${CR.n === n ? 'on' : ''}">${n}</button>`).join('')}</div></div>` : ''}
  <label class="ck"><input type="checkbox" id="crNoText" ${CR.noText ? 'checked' : ''}> Ohne Text – nur Bild & Gestaltung</label>
  <button class="btn pri" id="crGo" style="width:100%" ${CR.busy ? 'disabled' : ''}>${CR.busy ? 'Wird erstellt …' : (aiOk() ? `Alles erstellen (mit ${aiName()})` : 'Alles erstellen')}</button>
  ${!aiOk() ? '<p class="hint">Ohne KI-Verbindung werden die Texte einfach aus deinen Stichpunkten gebaut. In Claude geöffnet schreibt die KI alles fertig – oder Gemini mit eigenem Schlüssel (KI-Einstellungen unten).</p>' : ''}`;
  if (a && !a._empty) {
    const ig = a.instagram || {}, tags = (ig.hashtags || []).filter(Boolean).map(t => t.startsWith('#') ? t : '#' + t).join(' ');
    const row = (id, label, val, max) => `<div class="card"><h4>${label}<span class="cnt${max && String(val).length > max ? ' bad' : ''}">${String(val).length}${max ? ' / ' + max : ''}</span></h4><textarea id="${id}" rows="${Math.min(8, Math.max(2, Math.ceil(String(val).length / 42)))}">${esc(val)}</textarea><div class="row" style="margin:6px 0 0"><button class="btn sm" data-crcopy="${id}">Kopieren</button></div></div>`;
    h += `<h3>Textpaket${a._local ? ' (einfach, ohne KI)' : ''}</h3>
     <div class="row" style="flex-wrap:wrap"><button class="btn sm pri" id="crCopyAll">Alles kopieren</button><button class="btn sm" id="crTexts">Texte als Datei</button>${a.homepage?.html ? '<button class="btn sm" id="crHtml">Artikel-HTML kopieren</button>' : ''}</div>
     ${row('crIg', 'Instagram-Caption mit Hashtags', (ig.caption || '') + (tags ? '\n\n' + tags : ''), 2200)}
     ${row('crEx', 'Textauszug (Homepage)', a.homepage?.teaser || '', 300)}
     ${row('crMeta', 'Meta-Beschreibung', a.seo?.meta_beschreibung || '', 155)}
     ${row('crTitle', 'SEO-Titel', a.seo?.seo_titel || '', 60)}
     <div class="card"><h4>Keywords & Slug</h4><p class="hint" style="margin:0 0 4px">Fokus: <b>${esc(a.seo?.fokus_keyword || '—')}</b></p><p class="hint" style="margin:0 0 4px">${esc((a.seo?.keywords || []).join(' · '))}</p><p class="mono">/${esc(a.seo?.slug || '')}</p></div>
     ${a.seo?.alt_text ? row('crAlt', 'Alt-Text fürs Foto', a.seo.alt_text, 125) : ''}${a.homepage?.html ? wpCardHTML() : ''}`;
    const chk = seoChecks(a); if (chk.length) h += `<ul class="chk">${chk.map(([ok, t]) => `<li><span class="${ok ? 'ok' : 'no'}">${ok ? '✓' : '✗'}</span> ${esc(t)}</li>`).join('')}</ul>`;
  }
  if (CR.variants.length) {
    h += `<h3>Designs (${CR.variants.length})</h3><div class="row" style="flex-wrap:wrap"><button class="btn sm" id="crMix">Neu mischen</button><button class="btn sm pri" id="crZip">Alles als ZIP</button></div><div class="crgrid">`;
    for (const [fmt, n] of CR_FMTS) { const vs = CR.variants.filter(v => v.fmt === fmt); if (!vs.length) continue; h += `<div class="crfmt">${n}</div>` + vs.map(v => { const i = CR.variants.indexOf(v); const hv = v.pages.some(p => p.els.some(e => isVid(e.img))); return `<div class="crv"><svg viewBox="0 0 ${v.w} ${v.h}">${v.svg}</svg>${v.pages.length > 1 ? `<span class="crbadge">${v.pages.length} Seiten</span>` : hv ? '<span class="crbadge">Clip</span>' : ''}<div class="row" style="margin:6px 0 0;gap:4px;flex-wrap:wrap"><button class="btn sm" data-cropen="${i}">Öffnen</button><button class="btn sm" data-crpng="${i}">PNG</button>${v.pages.length > 1 || hv ? `<button class="btn sm" data-crvid="${i}">Video</button>` : ''}</div></div>`; }).join(''); }
    h += `</div><p class="foot">„Öffnen“ übernimmt das Design in den Editor – dort ist alles frei veränderbar. „Neu mischen“ würfelt Muster, Ringfarben und Spiegelungen neu.</p>`;
  }
  h += aiSettingsHTML();
  box.innerHTML = h;
}
const fileCr = fileInput('image/*,video/*', true);
fileCr.addEventListener('change', async () => { const fs = [...fileCr.files]; toast(`${fs.length} Datei(en) werden geladen …`, 4000); let bad = null; for (const f of fs) { try { CR.photos.push(await addMediaFile(f, 2400)); } catch (e) { bad = e; } } if (bad) toast('Foto nicht geladen: ' + (bad.message || bad)); fileCr.value = ''; if (S.tab === 'cr') renderCreator(side); });
side.addEventListener('input', e => { if (e.target.id === 'crInfos') CR.infos = e.target.value; if (e.target.id === 'crFocus') CR.focus = e.target.value; });
side.addEventListener('change', e => { if (e.target.id === 'crKind') CR.kind = e.target.value; if (e.target.id === 'crNoText') { CR.noText = e.target.checked; if (CR.texts) { CR._noText = CR.noText || !CR.infos.trim(); makeVariants(); renderCreator(side); } } });
side.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b || S.tab !== 'cr') return;
  if (b.dataset.crf) { CR.fmts[b.dataset.crf] = !CR.fmts[b.dataset.crf]; b.classList.toggle('on'); }
  if (b.dataset.crn) { CR.n = +b.dataset.crn; if (CR.texts) makeVariants(); renderCreator(side); }
  if (b.id === 'crAdd') fileCr.click();
  if (b.dataset.crdel) { CR.photos.splice(+b.dataset.crdel, 1); if (CR.texts) { CR._photos = CR.photos.length ? CR.photos : libPick(CR.infos, 6); CR.slots = slotsFrom(CR.texts, CR._photos); makeVariants(); } renderCreator(side); }
  if (b.id === 'crGo') runCreator();
  if (b.dataset.crout) { CR.out = b.dataset.crout; if (CR.texts) makeVariants(); renderCreator(side); }
  if (b.dataset.crvid) videoDialog(CR.variants[+b.dataset.crvid]);
  if (b.id === 'crMix') { makeVariants(); renderCreator(side); }
  if (b.dataset.crcopy) copyText($('#' + b.dataset.crcopy).value, b);
  if (b.id === 'crCopyAll') copyText(textPack(), b);
  if (b.id === 'crHtml') copyText(CR.texts.homepage.html, b);
  if (b.id === 'crTexts') saveFile(packName() + '_texte.txt', textPack().replace(/\n/g, '\r\n'));
  if (b.dataset.cropen) openVariant(CR.variants[+b.dataset.cropen]);
  if (b.dataset.crpng) { const v = CR.variants[+b.dataset.crpng]; if (LESBAR.on) await readabilityPass(v); const c = await renderCanvas({ doc: v, pg: 0, scale: 1 }); saveFile(`${packName()}_${v.fmt}_${v.k}.png`, await toBlob(c, 'image/png')); }
  if (b.id === 'crZip') zipAll(b);
});
const packName = () => slugify(P[S.inst].short + ' ' + (CR.texts?.grafik?.headline || 'beitrag')).slice(0, 50);
function textPack() {
  const a = CR.texts || {}, ig = a.instagram || {}, tags = (ig.hashtags || []).filter(Boolean).map(t => t.startsWith('#') ? t : '#' + t).join(' '), val = id => $('#' + id)?.value;
  return [`INSTAGRAM`, val('crIg') ?? ((ig.caption || '') + '\n\n' + tags), '', `HOMEPAGE – TITEL`, a.homepage?.titel || '', '', `TEXTAUSZUG`, val('crEx') ?? (a.homepage?.teaser || ''), '', `SEO-TITEL`, val('crTitle') ?? (a.seo?.seo_titel || ''), '', `META-BESCHREIBUNG`, val('crMeta') ?? (a.seo?.meta_beschreibung || ''), '', `FOKUS-KEYWORD`, a.seo?.fokus_keyword || '', '', `KEYWORDS`, (a.seo?.keywords || []).join(', '), '', `SLUG`, a.seo?.slug || '', '', `ALT-TEXT`, a.seo?.alt_text || '', ...(a.facebook?.text ? ['', 'FACEBOOK', a.facebook.text] : []), ...(a.whatsapp?.text ? ['', 'WHATSAPP-KANAL', a.whatsapp.text] : [])].join('\n');
}
async function runCreator() {
  const empty = !CR.infos.trim(); await libLoad();
  if (empty && !CR.photos.length && !LIB.items.length) { toast('Stichpunkte eintragen oder Fotos hinzufügen'); $('#crInfos')?.focus(); return; }
  if (!CR_FMTS.some(([k]) => CR.fmts[k])) { toast('Mindestens ein Format wählen'); return; }
  CR.busy = true; renderCreator(side); await tick();
  let a = null;
  if (aiOk() && !empty) {
    try {
      Object.assign(KI, { kind: CR.kind, infos: CR.infos, focus: CR.focus, extra: 'Textauszug (homepage.teaser) als knackige Zusammenfassung mit Fokus-Keyword, 160–280 Zeichen.', ch: { instagram: true, facebook: !!CR.fmts.fb, homepage: true, youtube: !!CR.fmts.yt, whatsapp: false } });
      const opts = { modelTier: 'default', cache: false };
      if (CR.photos[0] && IMG[CR.photos[0]]) { try { const lim = await askAI.limits(); if (!lim || lim.images) { const d = await downscale(IMG[CR.photos[0]].src, 1200, 'image/jpeg', .85); opts.images = [d.blob]; } } catch (e) { } }
      const res = await askAI(promptFor() + (opts.images ? '\nEin Foto ist angehängt: beschreibe es im alt_text sachlich (max. 125 Zeichen).' : ''), opts);
      a = parseJSON(res.text); a._inst = S.inst; S.ai = a;
    } catch (err) { toast(err?.code === 'rate_limited' ? 'KI gerade ausgelastet – einfache Texte erstellt' : 'KI-Antwort nicht lesbar – einfache Texte erstellt'); }
  }
  if (a && !a.grafik && !a.instagram && !a.homepage) a = null;
  if (!a) a = localTexts();
  if (empty) a._empty = true; const photos = CR.photos.length ? CR.photos : libPick(CR.infos + ' ' + (a.grafik?.headline || ''), CR.out === 'var' ? 6 : 12);
  CR._photos = photos; CR._noText = CR.noText || empty; CR.texts = a; CR.slots = slotsFrom(a, photos); CR.round = 0;
  makeVariants(); CR.busy = false; renderCreator(side); autosave();
  toast(empty ? `${CR.variants.length} Grafik(en) ohne Text fertig` : `${CR.variants.length} Designs und Textpaket fertig`);
}
function openVariant(v) {
  S.slots = { ...S.slots, ...(v.slots || CR.slots) }; S.doc.pages = [{ id: uid(), bg: '#ffffff', els: [] }]; S.pg = 0; S.sel = []; S.doc.tpl = v.k;
  setFormat(v.fmt);
  const t = buildVariant(v); S.doc.pages = t.pages.map(p => ({ id: uid(), bg: p.bg, els: p.els })); S.pg = 0;
  renderAll(); commit(); toast('Design übernommen – jetzt frei bearbeiten');
  try { trackUse(v.k); lesbarCurrent(true); } catch (e) { }
}
async function zipAll(btn) {
  btn.disabled = true; const o = btn.textContent; btn.textContent = 'Erstelle …'; await tick();
  try {
    const files = [], base = packName();
    for (const v of CR.variants) { if (LESBAR.on) await readabilityPass(v); const c = await renderCanvas({ doc: v, pg: 0, scale: 1, opaque: true }); files.push({ name: `${base}_${v.fmt}_${v.k}.png`, data: await blobBytes(await toBlob(c, 'image/png')) }); if (v.pages.length > 1) for (let i = 1; i < v.pages.length; i++) { const c2 = await renderCanvas({ doc: v, pg: i, scale: 1, opaque: true }); files.push({ name: `${base}_${v.fmt}_${v.k}_s${i + 1}.png`, data: await blobBytes(await toBlob(c2, 'image/png')) }); } await tick(); }
    files.push({ name: `${base}_texte.txt`, data: textPack().replace(/\n/g, '\r\n') });
    if (CR.texts?.homepage?.html) files.push({ name: `${base}_artikel.html`, data: `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><title>${esc(CR.texts.homepage.titel || '')}</title><meta name="description" content="${esc(CR.texts.seo?.meta_beschreibung || '')}"></head><body><h1>${esc(CR.texts.homepage.titel || '')}</h1>${sanitizeHTML(CR.texts.homepage.html).innerHTML}</body></html>` });
    await saveFile(base + '_paket.zip', OeffiPptx.zip(files));
  } catch (e) { toast('ZIP fehlgeschlagen: ' + (e?.message || e)); }
  btn.disabled = false; btn.textContent = o;
}

/* ===== Remix des aktuellen Designs ===== */
function remixPage() {
  const r = Math.random(), mirror = r < .45; remixEls(els(), Math.floor(Math.random() * 1e9), S.doc.w, mirror);
  renderStage(); commit(); renderProps(); toast(mirror ? 'Remix: gespiegelt, neue Muster und Ringfarben' : 'Remix: neue Muster und Ringfarben');
}
$('#remixBtn').addEventListener('click', remixPage);

/* ===== Vereins-Fotobibliothek ===== */
const LIB_TAGS = ['Kutterrudern', 'Kuttersegeln', 'Jollensegeln', 'Jugend', 'Wurfleine', 'Knoten', 'Schwimmen', 'Geländelauf', 'Regatta', 'Hafen', 'Team', 'Training', 'Event', 'Natur', 'Grafik'];
const TAG_SYN = { Kutterrudern: ['kutter', 'rudern', 'ruder', 'riemen', 'd-cup'], Kuttersegeln: ['kuttersegel', 'kutter', 'segel', 'zk 10', 'zk10'], Jollensegeln: ['jolle', 'opti', 'ixylon', 'segeln', 'segel'], Jugend: ['jugend', 'kinder', 'kids', 'junior', 'jugendliche'], Wurfleine: ['wurfleine', 'werfen', 'wurf'], Knoten: ['knoten', 'palstek', 'stek', 'seemannsknoten'], Schwimmen: ['schwimm'], Geländelauf: ['lauf', 'gelände', 'laufen'], Regatta: ['regatta', 'meisterschaft', 'cup', 'rennen', 'wettkampf', 'pokal'], Hafen: ['hafen', 'steg', 'see'], Team: ['team', 'mannschaft', 'crew', 'verein', 'mitglied'], Training: ['training', 'trainieren', 'üben', 'probetraining'], Event: ['fest', 'feier', 'grill', 'saison', 'offenen tür', 'party'], Natur: ['natur', 'umwelt', 'sonnenuntergang'], Grafik: ['logo', 'grafik'] };
const LIB = { items: [], loaded: false, filter: 'alle', open: null, sel: new Set(), busy: false };
const IDB = { db: null, open() { if (this.db) return Promise.resolve(this.db); return new Promise((res, rej) => { let r; try { r = indexedDB.open('oeffikoje', 1); } catch (e) { return rej(e); } r.onupgradeneeded = () => r.result.createObjectStore('photos', { keyPath: 'id' }); r.onsuccess = () => res(this.db = r.result); r.onerror = () => rej(r.error); }); },
  async all() { const db = await this.open(); return new Promise((res, rej) => { const q = db.transaction('photos').objectStore('photos').getAll(); q.onsuccess = () => res(q.result || []); q.onerror = () => rej(q.error); }); },
  async put(o) { const db = await this.open(); return new Promise((res, rej) => { const t = db.transaction('photos', 'readwrite'); t.objectStore('photos').put(o); t.oncomplete = res; t.onerror = () => rej(t.error); }); },
  async del(id) { const db = await this.open(); return new Promise((res, rej) => { const t = db.transaction('photos', 'readwrite'); t.objectStore('photos').delete(id); t.oncomplete = res; t.onerror = () => rej(t.error); }); } };
const libCol = () => DB && UID ? DB.doc(`data/users/${UID}/store`).collection('photos') : null;
async function libLoad(force) {
  if (LIB.loaded && !force) return; const c = libCol(); let items = [];
  if (c) { try { const s = await c.orderBy('added', 'desc').limit(1000).get(); items = s.docs.map(d => d.data()); } catch (e) { } }
  if (!c || !items.length) { try { items = items.concat((await IDB.all()).filter(x => !items.some(i => i.id === x.id))); } catch (e) { } }
  items.forEach(it => { if (it.blob && !it.video) { try { it.video = URL.createObjectURL(it.blob); it._local = true; } catch (e) { } } });
  LIB.items = items.sort((a, b) => (b.added || 0) - (a.added || 0)); LIB.loaded = true;
}
async function libSave(it) { const c = libCol(); if (c && !String(it.src).startsWith('data:') && !it.blob) { try { await c.doc(it.id).set(JSON.parse(JSON.stringify(it))); return; } catch (e) { } } try { const o = { ...it }; if (o._local) delete o.video; delete o._local; await IDB.put(o); } catch (e) { toast('Konnte nicht dauerhaft gespeichert werden – bleibt bis zum Neuladen'); } }
async function libDel(it) { const c = libCol(); if (c) { try { await c.doc(it.id).delete(); } catch (e) { } } try { await IDB.del(it.id); } catch (e) { } LIB.items = LIB.items.filter(x => x.id !== it.id); }
async function libAddFiles(files) {
  LIB.busy = true; renderLib(side); let n = 0, err = null;
  for (const f of files) {
    try {
      const id = 'L' + Date.now().toString(36) + uid().slice(0, 4), base = { id, name: f.name.replace(/\.[^.]+$/, '').slice(0, 60), tags: guessTags(f.name), fav: false, inst: S.inst, added: Date.now() }; let it;
      if (isVideoFile(f)) { const vid = await addVideoFile(f), info = IMG[vid]; it = { ...base, src: info.src, w: info.w, h: info.h, kind: 'video', dur: info.dur, video: info.video, ...(info.persist ? {} : { blob: f, _local: true }) }; }
      else { const png = /png|webp/.test(f.type), d = await fileImage(f, 2400, png ? 'image/png' : 'image/jpeg', .9); it = { ...base, src: await storeBlob(d.blob, d.dataURL), w: d.w, h: d.h }; }
      LIB.items.unshift(it); await libSave(it); n++;
    } catch (e) { err = e; console.error(e); }
  }
  LIB.busy = false; renderLib(side); toast(err && !n ? 'Foto nicht geladen: ' + (err.message || err) : `${n} Foto(s) in der Bibliothek${err ? ' – einige konnten nicht gelesen werden' : ''}`);
}
function guessTags(text) { const t = String(text || '').toLowerCase(); return LIB_TAGS.filter(k => TAG_SYN[k].some(s => t.includes(s))); }
function libImg(it) { const id = 'lib_' + it.id; IMG[id] = { src: it.src, w: it.w, h: it.h, ...(it.video ? { video: it.video, dur: it.dur, name: it.name, persist: !it._local } : {}) }; loadImg(it.src).catch(() => { }); return id; }
function libUse(it) {
  const id = libImg(it), el = selEl();
  if (el && el.type === 'image' && !el.tex && !String(el.img || '').startsWith('ci:')) { el.img = id; el.cz = 1; el.cx = 0; el.cy = 0; updateNode(el); commit(); renderProps(); toast('Foto eingesetzt'); return; }
  const empty = els().find(e => e.type === 'image' && !e.img && !e.tex);
  if (empty) { empty.img = id; updateNode(empty); commit(); toast('Foto in den freien Bildplatz gesetzt'); return; }
  const W = S.doc.w, Hh = S.doc.h, s = Math.min(W * .7 / it.w, Hh * .7 / it.h); addEl(mk('image', { img: id, w: r1(it.w * s), h: r1(it.h * s), x: r1((W - it.w * s) / 2), y: r1((Hh - it.h * s) / 2), name: it.name || 'Foto' }));
}
function libPick(text, n = 6) {
  const want = guessTags(text + ' ' + CR.kind); if (!LIB.items.length) return [];
  const score = it => (it.fav ? 2 : 0) + it.tags.filter(t => want.includes(t)).length * 3 + (it.inst === S.inst ? 1 : 0) + Math.random() * 1.5 - (it.tags.includes('Grafik') ? 5 : 0);
  return [...LIB.items].sort((a, b) => score(b) - score(a)).slice(0, n).map(libImg);
}
function renderLib(box) {
  if (!LIB.loaded) { box.innerHTML = '<h2>Fotobibliothek</h2><div class="busy">Lade Fotos …</div>'; libLoad().then(() => S.tab === 'lib' && renderLib(side)); return; }
  const f = LIB.filter, list = LIB.items.filter(it => f === 'alle' || (f === 'fav' ? it.fav : f === 'ohne' ? !it.tags.length : it.tags.includes(f)));
  const counts = t => LIB.items.filter(it => it.tags.includes(t)).length;
  let h = `<h2>Fotobibliothek</h2><p class="hint">Eure Vereinsfotos und Clips an einem Ort – mit Schlagworten. Der Creator nimmt sich passende Fotos selbst, und du ziehst sie per Klick oder Ziehen ins Design.</p>
  <div class="row" style="flex-wrap:wrap"><button class="btn pri sm" id="libAdd" ${LIB.busy ? 'disabled' : ''}>${LIB.busy ? 'Lade …' : 'Fotos & Clips hinzufügen'}</button>${aiOk() && LIB.items.some(i => !i.tags.length) ? '<button class="btn sm" id="libAuto">Schlagworte mit KI</button>' : ''}${LIB.sel.size ? `<button class="btn sm" id="libToCr">${LIB.sel.size} in den Creator</button>` : ''}</div>
  <div class="chips" style="margin:6px 0 10px"><button class="chip${f === 'alle' ? ' on' : ''}" data-lf="alle">Alle ${LIB.items.length}</button><button class="chip${f === 'fav' ? ' on' : ''}" data-lf="fav">★ Favoriten</button><button class="chip${f === 'ohne' ? ' on' : ''}" data-lf="ohne">Ohne Schlagwort</button>${LIB_TAGS.filter(counts).map(t => `<button class="chip${f === t ? ' on' : ''}" data-lf="${t}">${t} ${counts(t)}</button>`).join('')}</div>`;
  if (!LIB.items.length) h += `<p class="empty">Noch leer. Lade eure besten Vereinsfotos hoch – Training, Regatten, Hafen, Team. ${DB && UID ? 'Sie liegen dann in deinem Claude-Konto.' : 'Sie werden in diesem Browser gespeichert.'}</p>`;
  h += `<div class="libgrid">${list.map(it => `<div class="libit${LIB.open === it.id ? ' on' : ''}${LIB.sel.has(it.id) ? ' sel' : ''}" draggable="true" data-lib="${esc(it.id)}" style="background-image:url('${esc(it.src)}')">${it.fav ? '<i class="star">★</i>' : ''}${it.kind === 'video' ? `<i class="vbadge">▶ ${Math.round(it.dur || 0)} s</i>` : ''}<button class="libck" data-libsel="${esc(it.id)}" title="Für den Creator auswählen">${LIB.sel.has(it.id) ? '✓' : ''}</button></div>`).join('')}</div>`;
  const it = LIB.items.find(x => x.id === LIB.open);
  if (it) h += `<div class="card" style="margin-top:10px"><h4><input type="text" id="libName" value="${esc(it.name)}" style="font-weight:600"></h4>
    <div class="chips">${LIB_TAGS.map(t => `<button class="chip${it.tags.includes(t) ? ' on' : ''}" data-ltag="${t}">${t}</button>`).join('')}</div>
    <div class="row" style="flex-wrap:wrap;margin-top:8px"><button class="btn sm pri" data-libuse="1">Ins Design</button><button class="btn sm" data-libfav="1">${it.fav ? '★ Favorit' : '☆ Favorit'}</button><button class="btn sm danger" data-libdel="1">Löschen</button></div><p class="hint">${it.w} × ${it.h} px${it.alt ? ' · ' + esc(it.alt) : ''}</p></div>`;
  h += `<p class="foot">Tipp: Dateinamen wie „kutterrudern-jugend.jpg“ werden beim Hochladen automatisch verschlagwortet.</p>`;
  box.innerHTML = h;
}
const fileLib = fileInput('image/*,video/*', true);
fileLib.addEventListener('change', () => { const fs = [...fileLib.files]; fileLib.value = ''; if (fs.length) libAddFiles(fs); });
side.addEventListener('click', async e => {
  if (S.tab !== 'lib') return; const b = e.target.closest('button,[data-lib]'); if (!b) return;
  const it = LIB.items.find(x => x.id === LIB.open);
  if (b.id === 'libAdd') fileLib.click();
  if (b.dataset.lf) { LIB.filter = b.dataset.lf; renderLib(side); }
  if (b.dataset.libsel) { e.stopPropagation(); const id = b.dataset.libsel; LIB.sel.has(id) ? LIB.sel.delete(id) : LIB.sel.add(id); renderLib(side); return; }
  if (b.dataset.lib) { LIB.open = LIB.open === b.dataset.lib ? null : b.dataset.lib; renderLib(side); }
  if (b.dataset.ltag && it) { it.tags = it.tags.includes(b.dataset.ltag) ? it.tags.filter(t => t !== b.dataset.ltag) : [...it.tags, b.dataset.ltag]; await libSave(it); renderLib(side); }
  if (b.dataset.libfav && it) { it.fav = !it.fav; await libSave(it); renderLib(side); }
  if (b.dataset.libuse && it) libUse(it);
  if (b.dataset.libdel && it) { if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Wirklich löschen?'; return; } await libDel(it); LIB.open = null; renderLib(side); }
  if (b.id === 'libToCr') { CR.photos = [...LIB.sel].map(id => libImg(LIB.items.find(x => x.id === id))).filter(Boolean); LIB.sel.clear(); CR.mode = 'single'; gotoTab('cr'); toast(`${CR.photos.length} Foto(s) im Creator`); }
  if (b.id === 'libAuto') libAutoTag(b);
});
side.addEventListener('change', async e => { if (e.target.id === 'libName') { const it = LIB.items.find(x => x.id === LIB.open); if (it) { it.name = e.target.value.trim(); await libSave(it); } } });
side.addEventListener('dragstart', e => { const t = e.target.closest?.('[data-lib]'); if (t) { e.dataTransfer.setData('text/oeffi-lib', t.dataset.lib); e.dataTransfer.effectAllowed = 'copy'; } });
async function libAutoTag(btn) {
  const todo = LIB.items.filter(i => !i.tags.length).slice(0, 12); if (!todo.length) return; btn.disabled = true; let n = 0;
  for (const it of todo) {
    btn.textContent = `Schlagworte … ${n + 1}/${todo.length}`;
    try { const d = await downscale(it.src, 800, 'image/jpeg', .8); const r = await askAI(`Ordne dieses Vereinsfoto eines Seesportvereins Schlagworten zu. Erlaubt sind nur: ${LIB_TAGS.join(', ')}. Gib 1–4 passende zurück und einen kurzen sachlichen deutschen Alt-Text (max. 110 Zeichen). Antworte NUR mit JSON: {"tags":[""],"alt":""}`, { images: [d.blob], modelTier: 'quick', cache: false });
      const j = parseJSON(r.text); it.tags = (j.tags || []).filter(t => LIB_TAGS.includes(t)); if (j.alt) it.alt = String(j.alt).slice(0, 140); await libSave(it); n++; } catch (err) { if (err?.code === 'rate_limited') break; }
  }
  btn.disabled = false; renderLib(side); toast(`${n} Foto(s) verschlagwortet`);
}

/* ===== Wochenplan ===== */
const PLAN = { events: '', time: '18:00', pre: 7, remind: true, overview: true, fmts: { ig45: true, story: true }, busy: false, items: [], texts: null };
const WD = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'], MON = ['Jan', 'Feb', 'März', 'April', 'Mai', 'Juni', 'Juli', 'Aug', 'Sept', 'Okt', 'Nov', 'Dez'];
function parseEvents(txt) {
  const now = new Date(); now.setHours(0, 0, 0, 0);
  return txt.split('\n').map(l => l.trim()).filter(Boolean).map((l, i) => {
    const parts = l.split('|').map(s => s.trim()); const m = parts[0].match(/(\d{1,2})\.(\d{1,2})\.?(\d{2,4})?/);
    let d = null; if (m) { let y = m[3] ? +m[3] : now.getFullYear(); if (y < 100) y += 2000; d = new Date(y, +m[2] - 1, +m[1]); if (!m[3] && d < now) d.setFullYear(y + 1); }
    return { i, date: d, title: (m ? parts[1] : parts[0]) || 'Termin', place: (m ? parts[2] : parts[1]) || '', info: (m ? parts[3] : parts[2]) || '', raw: l };
  }).filter(e => e.date).sort((a, b) => a.date - b.date);
}
const fmtD = d => `${WD[d.getDay()]} ${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`;
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
function planPrompt(evs) {
  const p = prof();
  return `Du bist Social-Media-Redakteur für „${p.name}“. Tonalität: ${p.tone}. Zielgruppe: ${p.audience}. Stamm-Keywords: ${p.keywords}. Stamm-Hashtags: ${p.hashtags}. Website: ${p.web}.
Erstelle für jeden Termin Texte für eine Ankündigung (${PLAN.pre} Tage vorher)${PLAN.remind ? ' und eine kurze Erinnerung am Vortag' : ''}. Nur Fakten aus den Terminen verwenden, nichts erfinden. Deutsch. Hashtags: 8–12 je Termin, mindestens 4 Stamm-Hashtags, plus Orts- und Anlass-Hashtags.
Termine:
${evs.map((e, k) => `${k + 1}. ${fmtD(e.date)} | ${e.title}${e.place ? ' | ' + e.place : ''}${e.info ? ' | ' + e.info : ''}`).join('\n')}
Antworte AUSSCHLIESSLICH mit JSON: {"termine":[{"nr":1,"label":"","headline":"","sub":"","caption":"","erinnerung":"","hashtags":[""]}],"uebersicht":{"headline":"","sub":"","caption":"","hashtags":[""]}}
Regeln: headline max. 5 Wörter, sub max. 12 Wörter, label 1–2 Wörter (z. B. „Save the Date“), caption 3–6 Sätze mit Handlungsaufforderung (ohne Hashtags), erinnerung 1–2 Sätze (ohne Hashtags).`;
}
function planLocal(evs) { const p = prof(), tags = p.hashtags.split(/\s+/).filter(Boolean); return { termine: evs.map((e, k) => ({ nr: k + 1, label: 'Save the Date', headline: e.title, sub: [e.place, e.info].filter(Boolean).join(' – '), caption: `${e.title} am ${fmtD(e.date)}${e.place ? ' – ' + e.place : ''}. ${e.info || ''} Wir freuen uns auf euch!`.replace(/\s+/g, ' '), erinnerung: `Morgen ist es so weit: ${e.title}${e.place ? ' – ' + e.place : ''}!`, hashtags: tags })), uebersicht: { headline: 'Unsere Termine', sub: 'Komm vorbei – wir freuen uns auf dich!', caption: `Unsere nächsten Termine im Überblick. Alle Infos auf ${p.web || 'unserer Website'}.`, hashtags: tags } }; }
async function runPlan() {
  const evs = parseEvents(PLAN.events); if (!evs.length) { toast('Keine Termine erkannt – Format: 12.04.2027 | Titel | Ort'); return; }
  PLAN.busy = true; renderPlan(side); await tick(); await libLoad(); let t = null;
  if (aiOk()) { try { t = parseJSON((await askAI(planPrompt(evs), { modelTier: 'default', cache: false })).text); } catch (e) { toast('KI-Antwort nicht lesbar – einfache Texte erstellt'); } }
  if (!t || !Array.isArray(t.termine)) t = planLocal(evs);
  PLAN.texts = t; const items = [], photos = CR.photos.length ? CR.photos : libPick(PLAN.events, 8), tagStr = h => (h || []).filter(Boolean).map(x => x.startsWith('#') ? x : '#' + x).join(' ');
  evs.forEach((e, k) => {
    const tx = t.termine.find(x => +x.nr === k + 1) || t.termine[k] || {}, ph = photos.length ? photos[k % photos.length] : null;
    const base = { ...SAMPLE, day: String(e.date.getDate()), month: MON[e.date.getMonth()], headline: tx.headline || e.title, sub: tx.sub || e.place, place: e.place || tx.sub || '', label: tx.label || 'Save the Date', photo: ph, photo2: ph, photo3: ph };
    const tpls = k % 2 ? ['termin', 'termin_pinsel'] : ['termin_pinsel', 'termin'];
    for (const [fmt] of CR_FMTS) if (PLAN.fmts[fmt]) items.push({ when: addDays(e.date, -PLAN.pre), typ: 'Ankündigung', ev: e, fmt, k: fmt === 'story' ? 'story_aufruf' : tpls[0], seed: hashStr(e.raw + fmt), slots: base, text: `${tx.caption || ''}\n\n${tagStr(tx.hashtags)}`.trim() });
    if (PLAN.remind) items.push({ when: addDays(e.date, -1), typ: 'Erinnerung', ev: e, fmt: PLAN.fmts.story ? 'story' : Object.keys(PLAN.fmts).find(f => PLAN.fmts[f]) || 'ig45', k: PLAN.fmts.story ? 'termin_pinsel' : tpls[1], seed: hashStr(e.raw + 'r'), slots: { ...base, label: 'Morgen!' }, text: `${tx.erinnerung || ''}\n\n${tagStr(tx.hashtags)}`.trim() });
  });
  if (PLAN.overview) { const ov = t.uebersicht || {}; items.unshift({ when: addDays(evs[0].date, -Math.max(PLAN.pre + 7, 14)), typ: 'Übersicht', ev: null, fmt: 'ig45', k: 'termine_liste', seed: 7, slots: { ...SAMPLE, headline: ov.headline || 'Unsere Termine', sub: ov.sub || '', points: evs.slice(0, 7).map(e => `${String(e.date.getDate()).padStart(2, '0')}.${String(e.date.getMonth() + 1).padStart(2, '0')}. | ${e.title}`).join('\n') }, text: `${ov.caption || ''}\n\n${tagStr(ov.hashtags)}`.trim() }); }
  PLAN.items = items.sort((a, b) => a.when - b.when).map(v => { try { return Object.assign(v, buildVariant(v)); } catch (err) { console.error(err); return null; } }).filter(Boolean);
  PLAN.busy = false; renderPlan(side); toast(`${PLAN.items.length} Posts geplant`);
}
function aiSettingsHTML() {
  const g = gemCfg();
  return `<details class="sec"><summary>KI-Einstellungen${aiName() ? ' · aktiv: ' + aiName() : ' · keine KI'}</summary><div class="secb">
   <p class="hint">${SAMPLER ? 'In Claude geöffnet: Die Öffikoje nutzt Claude über dein Konto.' : 'Außerhalb von Claude kann die Öffikoje Gemini mit deinem eigenen, kostenlosen Schlüssel aus Google AI Studio nutzen.'} Der Schlüssel bleibt nur in diesem Browser gespeichert. Bei der kostenlosen Gemini-Stufe keine Mitgliederdaten oder Kinderfotos senden.</p>
   <div class="fld"><label>Gemini-API-Schlüssel</label><input type="password" id="gemKey" value="${esc(g.key || '')}" placeholder="AIza…" autocomplete="off"></div>
   <div class="fld"><label>Modell (leer = automatisch)</label><input type="text" id="gemModel" value="${esc(g.auto ? '' : g.model || '')}" placeholder="${esc(g.model || 'automatisch')}"></div>
   <div class="row"><button class="btn sm" id="gemSave">Speichern</button>${g.key ? '<button class="btn sm" id="gemTest">Testen</button><button class="btn sm danger" id="gemDel">Entfernen</button>' : ''}</div><div id="gemMsg" class="hint"></div></div></details>`;
}
side.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'gemSave') { const key = $('#gemKey').value.trim(), model = $('#gemModel').value.trim(); localStorage.setItem('oeffi-gemini', JSON.stringify(model ? { key, model } : { key })); toast(key ? 'Gemini-Schlüssel gespeichert' : 'Schlüssel entfernt'); renderSide(); }
  if (b.id === 'gemDel') { localStorage.removeItem('oeffi-gemini'); renderSide(); }
  if (b.id === 'gemTest') { const m = $('#gemMsg'); m.textContent = 'Teste …'; try { const r = await gemini('Antworte nur mit dem Wort: Ahoi'); m.textContent = 'Verbunden ✓ (' + (gemCfg().model || '') + '): ' + r.text.trim().slice(0, 40); } catch (err) { m.textContent = 'Fehler: ' + (err.message || err.code || err); } }
});
function renderPlan(box) {
  const p = prof();
  let h = `<h2>Creator</h2>${modeSeg()}<p class="hint">Termine rein – fertige Ankündigungen, Erinnerungen und ein Übersichtspost raus, jeweils mit Postingdatum, Caption und Hashtags.</p>
  <div class="fld"><label>Termine – eine Zeile pro Termin: Datum | Titel | Ort | Info</label><textarea id="plEv" rows="7" placeholder="12.04.2027 | Saisonstart | Hafen am See | 10 Uhr, mit Grillen&#10;03.05.2027 | D-Cup Kutterrudern | Westufer&#10;14.06.2027 | Tag der offenen Tür | Am Stausee 4 | Probetraining für alle">${esc(PLAN.events)}</textarea></div>
  <div class="g2"><div><label>Ankündigung</label><select id="plPre">${[3, 5, 7, 10, 14].map(n => `<option value="${n}"${PLAN.pre === n ? ' selected' : ''}>${n} Tage vorher</option>`).join('')}</select></div><div><label>Uhrzeit fürs Posten</label><input type="time" id="plTime" value="${esc(PLAN.time)}"></div></div>
  <label class="ck"><input type="checkbox" id="plRem" ${PLAN.remind ? 'checked' : ''}> Erinnerung am Vortag</label>
  <label class="ck"><input type="checkbox" id="plOv" ${PLAN.overview ? 'checked' : ''}> Übersichtspost mit allen Terminen</label>
  <div class="fld"><label>Formate</label><div class="chips">${CR_FMTS.filter(f => ['ig45', 'ig11', 'story', 'fb'].includes(f[0])).map(([k, n]) => `<button class="chip${PLAN.fmts[k] ? ' on' : ''}" data-plf="${k}">${n}</button>`).join('')}</div></div>
  <p class="hint">Fotos: ${CR.photos.length ? CR.photos.length + ' aus dem Creator' : LIB.items.length ? 'passend aus der Fotobibliothek' : 'keine – Platzhalter bleiben frei'}.</p>
  <button class="btn pri" id="plGo" style="width:100%" ${PLAN.busy ? 'disabled' : ''}>${PLAN.busy ? 'Plane …' : 'Wochenplan erstellen'}</button>`;
  if (PLAN.items.length) {
    h += `<h3>Postingplan (${PLAN.items.length})</h3><div class="row" style="flex-wrap:wrap"><button class="btn sm pri" id="plZip">Alles als ZIP</button><button class="btn sm" id="plIcs">In den Kalender (.ics)</button><button class="btn sm" id="plCopy">Plan kopieren</button></div>`;
    h += PLAN.items.map((v, i) => `<div class="plrow"><svg viewBox="0 0 ${v.w} ${v.h}">${v.svg}</svg><div class="plinfo"><b>${fmtD(v.when)}</b><span>${v.typ} · ${esc(CR_FMTS.find(f => f[0] === v.fmt)?.[1] || v.fmt)}${v.ev ? ' · ' + esc(v.ev.title) : ''}</span><textarea id="plT${i}" rows="3">${esc(v.text)}</textarea><div class="row" style="gap:4px;margin:4px 0 0"><button class="btn sm" data-plcopy="${i}">Text</button><button class="btn sm" data-plopen="${i}">Öffnen</button><button class="btn sm" data-plpng="${i}">PNG</button></div></div></div>`).join('');
  }
  h += aiSettingsHTML();
  box.innerHTML = h;
}
function modeSeg() { return `<div class="seg" style="margin-bottom:10px"><button data-crmode="single" class="${CR.mode !== 'plan' ? 'on' : ''}">Einzelbeitrag</button><button data-crmode="plan" class="${CR.mode === 'plan' ? 'on' : ''}">Wochenplan</button></div>`; }
side.addEventListener('input', e => { if (e.target.id === 'plEv') PLAN.events = e.target.value; const m = e.target.id.match(/^plT(\d+)$/); if (m && PLAN.items[+m[1]]) PLAN.items[+m[1]].text = e.target.value; });
side.addEventListener('change', e => { if (e.target.id === 'plPre') PLAN.pre = +e.target.value; if (e.target.id === 'plRem') PLAN.remind = e.target.checked; if (e.target.id === 'plOv') PLAN.overview = e.target.checked; });
const isoD = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const planName = v => `${isoD(v.when)}_${slugify(v.typ)}_${slugify(v.ev ? v.ev.title : 'termine')}_${v.fmt}`;
const planText = () => PLAN.items.map(v => `${fmtD(v.when)} – ${v.typ} (${CR_FMTS.find(f => f[0] === v.fmt)?.[1] || v.fmt})${v.ev ? ' – ' + v.ev.title : ''}\nDatei: ${planName(v)}.png\n${v.text}\n`).join('\n');
side.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b || S.tab !== 'cr') return;
  if (b.dataset.crmode) { CR.mode = b.dataset.crmode; renderSide(); }
  if (b.dataset.plf) { PLAN.fmts[b.dataset.plf] = !PLAN.fmts[b.dataset.plf]; b.classList.toggle('on'); }
  if (b.id === 'plGo') runPlan();
  if (b.dataset.plcopy) copyText(PLAN.items[+b.dataset.plcopy].text, b);
  if (b.id === 'plCopy') copyText(planText(), b);
  if (b.dataset.plopen) { openVariant(PLAN.items[+b.dataset.plopen]); }
  if (b.dataset.plpng) { const v = PLAN.items[+b.dataset.plpng]; if (LESBAR.on) await readabilityPass(v); const c = await renderCanvas({ doc: v, pg: 0, scale: 1, opaque: true }); saveFile(planName(v) + '.png', await toBlob(c, 'image/png')); }
  if (b.id === 'plZip') {
    b.disabled = true; b.textContent = 'Erstelle …'; await tick();
    try {
      const files = [];
      for (const v of PLAN.items) { if (LESBAR.on) await readabilityPass(v); const c = await renderCanvas({ doc: v, pg: 0, scale: 1, opaque: true }); files.push({ name: planName(v) + '.png', data: await blobBytes(await toBlob(c, 'image/png')) }); await tick(); }
      const csv = '﻿Datum;Typ;Format;Termin;Datei;Text\r\n' + PLAN.items.map(v => [fmtD(v.when), v.typ, v.fmt, v.ev ? v.ev.title : '', planName(v) + '.png', v.text].map(x => '"' + String(x).replace(/"/g, '""') + '"').join(';')).join('\r\n');
      files.push({ name: 'postingplan.csv', data: csv }, { name: 'postingplan.txt', data: planText().replace(/\n/g, '\r\n') }, { name: 'postingplan.ics', data: planICS() });
      await saveFile(slugify(prof().short) + '_wochenplan.zip', OeffiPptx.zip(files));
    } catch (err) { toast('ZIP fehlgeschlagen: ' + (err?.message || err)); }
    b.disabled = false; b.textContent = 'Alles als ZIP';
  }
});

/* ===== Bedienung: Kontextleiste an der Auswahl, Aktionsleiste, Ebenen-Fenster ===== */
const CI_ICO = {
  up: '<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>', down: '<svg viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',
  top: '<svg viewBox="0 0 24 24"><path d="M5 4h14M12 20V9M7 13l5-5 5 5"/></svg>', bottom: '<svg viewBox="0 0 24 24"><path d="M5 20h14M12 4v11M7 11l5 5 5-5"/></svg>',
  dup: '<svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>',
  del: '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>', img: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-8 8"/></svg>',
  grp: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/><path d="M11 7h4v4M13 17H9v-4"/></svg>',
  dice: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.5" cy="8.5" r="1.4" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.4" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1.4" fill="currentColor"/><circle cx="8.5" cy="15.5" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/></svg>',
  swap: '<svg viewBox="0 0 24 24"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>', lay: '<svg viewBox="0 0 24 24"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>'
};
const ctx = document.createElement('div'); ctx.className = 'ctxbar'; ctx.hidden = true; wrap.appendChild(ctx);
const actbar = document.createElement('div'); actbar.className = 'float actbar';
actbar.innerHTML = `<span class="grip" title="Zum Verschieben ziehen">⋮⋮</span><button id="abRemix" title="Farben, Muster und Anordnung neu würfeln">${CI_ICO.dice}<span>Neu würfeln</span></button><button id="abTpl" title="Gleiche Inhalte in einer anderen Vorlage">${CI_ICO.swap}<span>Andere Vorlage</span></button><button id="abLay" title="Ebenen anzeigen">${CI_ICO.lay}<span>Ebenen</span></button>`;
wrap.appendChild(actbar);
const layPop = document.createElement('div'); layPop.className = 'float laypop'; layPop.hidden = true;
layPop.innerHTML = '<div class="lphead" title="Zum Verschieben ziehen"><span class="grip">⋮⋮</span><b>Ebenen</b><span class="hint">oben = vorn · ziehen zum Sortieren</span><button id="lpClose" title="Schließen">×</button></div><div data-layers></div>';
wrap.appendChild(layPop);
actbar.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'abRemix') remixPage();
  if (b.id === 'abTpl') otherTpl();
  if (b.id === 'abLay') { layPop.hidden = !layPop.hidden; b.classList.toggle('on', !layPop.hidden); renderLayers(); }
});
layPop.addEventListener('click', e => { if (e.target.closest('#lpClose')) { layPop.hidden = true; $('#abLay').classList.remove('on'); } });
function otherTpl() {
  const asp = S.doc.w / S.doc.h, cur = S.doc.tpl, near = t => { const [w, h] = t[3] || [1080, 1350]; return Math.abs(Math.log((w / h) / asp)); };
  let list = STYLE_TPLS.filter(t => !['karussell', 'visitenkarte', 'vk_stil'].includes(t[0])).sort((a, b) => near(a) - near(b)).slice(0, 12).map(t => t[0]);
  if (!list.length) return; S.tplCycle = ((S.tplCycle ?? -1) + 1) % list.length; let k = list[S.tplCycle]; if (k === cur) { S.tplCycle = (S.tplCycle + 1) % list.length; k = list[S.tplCycle]; }
  applyTpl(k); toast('Vorlage: ' + (STYLE_TPLS.find(t => t[0] === k)?.[1] || k) + ' – nochmal klicken für die nächste');
}
let ptrDown = false;
stage.addEventListener('pointerdown', () => { ptrDown = true; ctx.hidden = true; }, true);
window.addEventListener('pointerup', () => { if (ptrDown) { ptrDown = false; setTimeout(placeCtx, 0); } });
function placeCtx() {
  const list = sels().filter(e => !e.hidden);
  if (!list.length || ptrDown || S.tool === 'node' || S.pen) { ctx.hidden = true; return; }
  const one = list.length === 1 ? list[0] : null, isImg = one && one.type === 'image' && !one.tex && !String(one.img || '').startsWith('ci:');
  const B = (z, ico, t) => `<button data-cz="${z}" title="${t}">${ico}</button>`;
  ctx.innerHTML = one
    ? `${B('up', CI_ICO.up, 'Eine Ebene nach vorn')}${B('down', CI_ICO.down, 'Eine Ebene nach hinten')}${B('top', CI_ICO.top, 'Ganz nach vorn')}${B('bottom', CI_ICO.bottom, 'Ganz nach hinten')}<i></i>${isImg ? B('img', CI_ICO.img, 'Foto/Clip tauschen') : ''}${B('dup', CI_ICO.dup, 'Duplizieren')}${B('del', CI_ICO.del, 'Löschen')}`
    : `${B('top', CI_ICO.top, 'Ganz nach vorn')}${B('bottom', CI_ICO.bottom, 'Ganz nach hinten')}<i></i>${B('group', CI_ICO.grp, 'Gruppieren')}${B('dup', CI_ICO.dup, 'Duplizieren')}${B('del', CI_ICO.del, 'Löschen')}`;
  ctx.hidden = false;
  const bx = selBox(list), r = stage.getBoundingClientRect(), wr = wrap.getBoundingClientRect(), bb = S.b || 0, sc = S.scale;
  const cx = r.left - wr.left + (bx.x0 + bx.x1) / 2 * sc + bb * sc, top = r.top - wr.top + (bx.y0 + bb) * sc, bot = r.top - wr.top + (bx.y1 + bb) * sc;
  const w = ctx.offsetWidth || 260, hh = ctx.offsetHeight || 40;
  let y = top - hh - (one && !one.locked ? 52 : 14); if (y < 64) y = bot + 16; if (y > wr.height - hh - 70) y = Math.max(64, top + 10);
  ctx.style.left = clamp(cx - w / 2, 8, wr.width - w - 8) + 'px'; ctx.style.top = y + 'px';
}
ctx.addEventListener('pointerdown', e => e.stopPropagation());
ctx.addEventListener('click', e => {
  const b = e.target.closest('[data-cz]'); if (!b) return; const z = b.dataset.cz;
  if (['up', 'down', 'top', 'bottom'].includes(z)) { zorder(z); toast({ up: 'Eine Ebene nach vorn', down: 'Eine Ebene nach hinten', top: 'Ganz vorn', bottom: 'Ganz hinten' }[z], 1200); }
  if (z === 'dup') dupSel(); if (z === 'del') delSel(); if (z === 'group') group();
  if (z === 'img') pickImage(S.sel[0]);
  setTimeout(placeCtx, 0);
});
function placeBars() {
  const t = $('#tools'); if (!t || actbar.dataset.moved) return; actbar.style.top = ''; layPop.style.top = '';
  const a = actbar.getBoundingClientRect(), b = t.getBoundingClientRect();
  if (a.left < b.right + 8 && a.bottom > b.top) { const top = b.bottom - wrap.getBoundingClientRect().top + 8; actbar.style.top = top + 'px'; layPop.style.top = (top + 48) + 'px'; }
}
window.addEventListener('resize', () => setTimeout(() => { placeBars(); placeCtx(); }, 50));
setTimeout(placeBars, 300); new ResizeObserver(() => placeBars()).observe(wrap);
wrap.addEventListener('scroll', () => placeCtx(), { passive: true });

/* ===== Videoclips ===== */
const isVid = id => !!(id && IMG[id] && IMG[id].video);
const VID_ERR = 'Dieses Video kann der Browser nicht abspielen. Häufig ist es HEVC/H.265 (GoPro, iPhone): In der GoPro Quik App beim Export „H.264“ bzw. am iPhone Kamera → Formate → „Maximale Kompatibilität“ wählen.';
function openVideo(url) {
  return new Promise((res, rej) => {
    const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto'; v.setAttribute('playsinline', '');
    const t = setTimeout(() => rej(new Error(VID_ERR)), 30000);
    v.onloadeddata = () => { clearTimeout(t); if (!v.videoWidth) rej(new Error(VID_ERR)); else res(v); }; v.onerror = () => { clearTimeout(t); rej(new Error(VID_ERR)); };
    v.src = url; v.load();
  });
}
const seekTo = (v, t) => new Promise(res => { if (Math.abs(v.currentTime - t) < .02) return res(); const to = setTimeout(res, 8000); v.onseeked = () => { clearTimeout(to); res(); }; v.currentTime = t; });
async function grabFrame(url, t, max = 1600) {
  const v = await openVideo(url), dur = isFinite(v.duration) ? v.duration : 0; await seekTo(v, clamp(t, 0, Math.max(0, dur - .05)));
  const s = Math.min(1, max / Math.max(v.videoWidth, v.videoHeight)), w = Math.round(v.videoWidth * s), h = Math.round(v.videoHeight * s);
  const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(v, 0, 0, w, h);
  v.removeAttribute('src'); v.load(); return { dataURL: c.toDataURL('image/jpeg', .86), w, h, dur };
}
async function addVideoFile(file, keep) {
  let url = URL.createObjectURL(file), persist = false;
  const f = await grabFrame(url, 1);
  if (ASSETS && file.size < 19.5 * 1024 * 1024) { try { const a = await withTimeout(ASSETS.upload(file), 60000); url = a.url || ('/_blob/' + a.id); persist = true; } catch (e) { } }
  const id = 'v' + uid(); IMG[id] = { src: f.dataURL, w: f.w, h: f.h, video: url, dur: f.dur, name: file.name, persist };
  if (keep) IMG[id].file = file; await loadImg(f.dataURL).catch(() => { }); return id;
}
const isVideoFile = f => /^video\//.test(f.type) || /\.(mp4|mov|m4v|webm|avi|mkv)$/i.test(f.name);
async function addMediaFile(file, max) { return isVideoFile(file) ? addVideoFile(file) : addImageFile(file, max); }
const clipLen = el => { const d = IMG[el.img]?.dur || 5; const t0 = clamp(el.vt0 || 0, 0, d), t1 = clamp(el.vt1 ?? Math.min(d, t0 + 15), t0 + .3, d); return { t0, t1, len: Math.max(.3, t1 - t0) }; };
async function setPoster(el, t) {
  const info = IMG[el.img]; if (!info?.video) return; toast('Standbild wird geholt …', 1500);
  try { const f = await grabFrame(info.video, t); const id = 'v' + uid(); IMG[id] = { ...info, src: f.dataURL }; el.img = id; await loadImg(f.dataURL); updateNode(el); commit(); renderProps(); } catch (e) { toast(e.message); }
}
function stillOf(el) { const info = IMG[el.img]; if (!info) return; const id = 'i' + uid(); IMG[id] = { src: info.src, w: info.w, h: info.h }; el.img = id; updateNode(el); commit(); renderProps(); toast('Clip ist jetzt ein Foto (Standbild)'); }
function videoProps(el) {
  const info = IMG[el.img], c = clipLen(el), d = info.dur || 0;
  return sec('vid', 'Videoclip', `<p class="hint">${esc(info.name || 'Clip')} · ${d.toFixed(1).replace('.', ',')} s${info.persist ? '' : ' · nur in dieser Sitzung (zu groß zum Speichern)'}</p>
   ${rng('vt0', 'Start (s)', c.t0, 0, Math.max(.1, d - .3), .1)}${rng('vt1', 'Ende (s)', c.t1, .3, Math.max(.4, d), .1)}
   <div class="row" style="flex-wrap:wrap"><button class="btn sm" data-vact="poster">Standbild = Start</button><button class="btn sm" data-vact="still">Als Foto verwenden</button><button class="btn sm pri" data-vact="video">Video exportieren</button></div>
   <p class="hint">Im Video-Export läuft der Clip von Start bis Ende. PNG, PDF und Canva zeigen das Standbild.</p>`);
}
props.addEventListener('click', e => { const b = e.target.closest('[data-vact]'); if (!b) return; const el = selEl(); if (!el) return; const a = b.dataset.vact; if (a === 'poster') setPoster(el, clipLen(el).t0); if (a === 'still') stillOf(el); if (a === 'video') videoDialog(S.doc); });

/* ===== Mehrere Fotos/Clips → je eine Seite im gleichen Design ===== */
function mainImg(pg) { return [...pg.els].filter(e => e.type === 'image' && !e.tex && !String(e.img || '').startsWith('ci:') && !e.hidden).sort((a, b) => b.w * b.h - a.w * a.h)[0]; }
async function pagesFromFiles(files) {
  toast(`${files.length} Dateien werden geladen …`, 4000); const base = page(); let n = 0, bad = null, first = true;
  for (const f of files) {
    try {
      const id = await addMediaFile(f, 2400), src = first && !mainImg(base)?.img ? base : null;
      if (src) { mainImg(src) ? (mainImg(src).img = id) : src.els.push(fullPhoto(id)); }
      else { const pg = JSON.parse(JSON.stringify(base)); pg.id = uid(); pg.els.forEach(e => e.id = uid()); const m = mainImg(pg); if (m) { m.img = id; m.cz = 1; m.cx = 0; m.cy = 0; } else pg.els.unshift(fullPhoto(id)); S.doc.pages.push(pg); }
      first = false; n++;
    } catch (e) { bad = e; }
  }
  renderAll(); commit(); toast(bad && !n ? 'Nicht geladen: ' + bad.message : `${n} Seite(n) im gleichen Design – unten durchblättern. Export → Video ergibt eine Diashow.${bad ? ' Einige Dateien gingen nicht.' : ''}`, 6000);
}
function fullPhoto(id) { return mk('image', { img: id, x: 0, y: 0, w: S.doc.w, h: S.doc.h, name: 'Foto' }); }

/* ===== Video-Export (Diashow / Reel) ===== */
const VMIME = () => ['video/mp4;codecs=avc1.42E01E', 'video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'].find(m => window.MediaRecorder && MediaRecorder.isTypeSupported?.(m));
const VOPT = { sec: 3, fade: true, zoom: true };
function videoDialog(doc) {
  const m = document.createElement('div'); m.className = 'modal'; const hasV = doc.pages.some(p => p.els.some(e => isVid(e.img))), mime = VMIME();
  m.innerHTML = `<div class="mbox card0"><h2>Als Video exportieren</h2><p class="hint">${doc.pages.length} Seite(n)${hasV ? ', Clips laufen in ihrer eingestellten Länge' : ''}. Das Video wird in Echtzeit aufgenommen – bitte das Fenster offen lassen.</p>
   ${mime ? '' : '<p class="bad">Dieser Browser kann leider keine Videos aufnehmen. Bitte Chrome, Edge oder Safari nutzen.</p>'}
   <div class="g2"><div><label>Sekunden pro Foto-Seite</label><select id="voSec">${[2, 3, 4, 5, 6, 8].map(s => `<option${VOPT.sec === s ? ' selected' : ''}>${s}</option>`).join('')}</select></div><div><label>Format</label><input type="text" disabled value="${mime ? (mime.includes('mp4') ? 'MP4' : 'WebM') : '–'} · ${doc.w} × ${doc.h}"></div></div>
   <label class="ck"><input type="checkbox" id="voFade" ${VOPT.fade ? 'checked' : ''}> Weich überblenden</label><label class="ck"><input type="checkbox" id="voZoom" ${VOPT.zoom ? 'checked' : ''}> Leichter Zoom auf Foto-Seiten</label>
   ${mime && !mime.includes('mp4') ? '<p class="hint">Hinweis: Dein Browser erzeugt WebM. Für Instagram ggf. in MP4 umwandeln (z. B. mit CapCut) – oder Safari/neues Chrome nutzen.</p>' : ''}
   <div id="voOut"></div><div class="row" style="justify-content:flex-end;margin-top:10px"><button class="btn" id="voX">Schließen</button><button class="btn pri" id="voGo" ${mime ? '' : 'disabled'}>Video erstellen</button></div></div>`;
  document.body.appendChild(m); let busy = false, url = null;
  const close = () => { if (busy) return; if (url) URL.revokeObjectURL(url); m.remove(); };
  m.addEventListener('click', async e => {
    if (e.target === m || e.target.id === 'voX') close();
    if (e.target.id === 'voGo') {
      VOPT.sec = +$('#voSec', m).value; VOPT.fade = $('#voFade', m).checked; VOPT.zoom = $('#voZoom', m).checked;
      busy = true; e.target.disabled = true; const out = $('#voOut', m); out.innerHTML = '<div class="prog"><i style="width:0%"></i></div><p class="hint" id="voSt">Bereite vor …</p>';
      try {
        const blob = await renderVideo(doc, VOPT, (p, t) => { $('.prog i', m).style.width = Math.round(p * 100) + '%'; $('#voSt', m).textContent = t; });
        url = URL.createObjectURL(blob); const ext = blob.type.includes('mp4') ? 'mp4' : 'webm', name = `${slugify(prof().short)}_${slugify(doc.tpl || 'diashow')}_video.${ext}`;
        out.innerHTML = `<video src="${url}" controls playsinline style="width:100%;max-height:52vh;border-radius:10px;background:#000"></video><div class="row" style="margin-top:8px"><button class="btn pri" id="voDl">Herunterladen (${(blob.size / 1048576).toFixed(1).replace('.', ',')} MB)</button></div>`;
        $('#voDl', m).onclick = () => saveFile(name, blob);
      } catch (err) { console.error(err); out.innerHTML = `<p class="bad">Video fehlgeschlagen: ${esc(err.message || String(err))}</p>`; }
      busy = false; e.target.disabled = false; e.target.textContent = 'Nochmal erstellen';
    }
  });
}
async function renderVideo(doc, o, prog) {
  const mime = VMIME(); if (!mime) throw new Error('Video-Aufnahme wird nicht unterstützt'); if (LESBAR.on) await readabilityPass(doc);
  const sc = Math.min(1, 1920 / Math.max(doc.w, doc.h)), W = Math.round(doc.w * sc / 2) * 2, H = Math.round(doc.h * sc / 2) * 2;
  const part = async (i, a, b, bg) => { const pg = doc.pages[i]; return renderCanvas({ doc: { ...doc, print: null, pages: [{ ...pg, els: pg.els.slice(a, b), bg: bg ? pg.bg : 'transparent' }] }, pg: 0, scale: sc, opaque: bg }); };
  const segs = [];
  for (let i = 0; i < doc.pages.length; i++) {
    prog(i / doc.pages.length * .15, `Seite ${i + 1} wird vorbereitet …`);
    const pg = doc.pages[i], vi = pg.els.map((e, k) => e.type === 'image' && !e.hidden && isVid(e.img) ? k : -1).filter(k => k >= 0);
    if (!vi.length) segs.push({ still: await renderCanvas({ doc: { ...doc, print: null }, pg: i, scale: sc, opaque: true }), dur: o.sec });
    else {
      const a = vi[0], b = vi[vi.length - 1], vids = vi.map(k => pg.els[k]);
      segs.push({ under: await part(i, 0, a, true), over: await part(i, b + 1, pg.els.length, false), mid: pg.els.slice(a, b + 1), vids, dur: Math.min(60, Math.max(...vids.map(e => clipLen(e).len))) });
    }
  }
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, W, H);
  const prev = document.createElement('canvas'); prev.width = W; prev.height = H; const px = prev.getContext('2d');
  const stream = c.captureStream(30), rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 8e6 }), chunks = [];
  rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
  const stopped = new Promise(r => rec.onstop = r); rec.start(500);
  const frame = () => new Promise(r => setTimeout(r, 1000 / 30)), total = segs.reduce((s, g) => s + g.dur, 0); let done = 0;
  try {
    for (let si = 0; si < segs.length; si++) {
      const g = segs[si], fadeT = o.fade && si > 0 ? .6 : 0; let vids = null;
      if (g.vids) { vids = {}; for (const e of g.vids) { const v = await openVideo(IMG[e.img].video); await seekTo(v, clipLen(e).t0); vids[e.img] = v; } LIVE = vids; Object.values(vids).forEach(v => v.play().catch(() => { })); }
      const t0 = performance.now();
      while (true) {
        const t = (performance.now() - t0) / 1000; if (t >= g.dur) break;
        if (g.still) { const z = o.zoom ? 1 + .045 * (t / g.dur) : 1; x.save(); x.translate(W / 2, H / 2); x.scale(z, z); x.drawImage(g.still, -W / 2, -H / 2, W, H); x.restore(); }
        else {
          for (const e of g.vids) { const v = vids[e.img], cl = clipLen(e); if (v.currentTime >= cl.t1 || v.ended) v.pause(); }
          x.drawImage(g.under, 0, 0, W, H); x.save(); x.scale(sc, sc); for (const el of g.mid) await drawEl(x, el, { rs: sc }); x.restore(); x.drawImage(g.over, 0, 0, W, H);
        }
        if (fadeT && t < fadeT) { x.globalAlpha = 1 - t / fadeT; x.drawImage(prev, 0, 0); x.globalAlpha = 1; }
        prog(.15 + .85 * Math.min(1, (done + t) / total), `Aufnahme ${Math.floor(done + t)} / ${Math.ceil(total)} s`);
        await frame();
      }
      if (vids) { Object.values(vids).forEach(v => { v.pause(); v.removeAttribute('src'); v.load(); }); LIVE = null; }
      px.clearRect(0, 0, W, H); px.drawImage(c, 0, 0); done += g.dur;
    }
    await frame();
  } finally { LIVE = null; rec.state !== 'inactive' && rec.stop(); }
  await stopped; stream.getTracks().forEach(t => t.stop());
  return new Blob(chunks, { type: mime.split(';')[0] });
}

/* Schwebende Fenster verschiebbar (Position wird gemerkt) */
function makeDraggable(el, handleSel, key) {
  const restore = () => { try { const p = JSON.parse(localStorage.getItem('oeffi-pos-' + key)); if (!p) return; const wr = wrap.getBoundingClientRect(); el.style.left = clamp(p.x, 0, Math.max(0, wr.width - 60)) + 'px'; el.style.top = clamp(p.y, 0, Math.max(0, wr.height - 40)) + 'px'; el.style.right = 'auto'; el.style.bottom = 'auto'; el.dataset.moved = '1'; } catch (e) { } };
  restore();
  el.addEventListener('pointerdown', e => {
    const h = e.target.closest(handleSel); if (!h || e.target.closest('button:not(.grip)')) return;
    e.preventDefault(); e.stopPropagation(); const wr = wrap.getBoundingClientRect(), r = el.getBoundingClientRect(), ox = e.clientX - r.left, oy = e.clientY - r.top;
    el.classList.add('dragging'); h.setPointerCapture?.(e.pointerId);
    const mv = ev => { const x = clamp(ev.clientX - wr.left - ox, 0, wr.width - r.width), y = clamp(ev.clientY - wr.top - oy, 0, Math.max(0, wr.height - Math.min(r.height, wr.height - 40))); el.style.left = x + 'px'; el.style.top = y + 'px'; el.style.right = 'auto'; el.style.bottom = 'auto'; el.dataset.moved = '1'; };
    const up = () => { el.classList.remove('dragging'); window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); try { localStorage.setItem('oeffi-pos-' + key, JSON.stringify({ x: parseFloat(el.style.left), y: parseFloat(el.style.top) })); } catch (e) { } };
    window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up);
  });
  el.addEventListener('dblclick', e => { if (!e.target.closest(handleSel) || e.target.closest('button')) return; el.style.left = el.style.top = el.style.right = el.style.bottom = ''; delete el.dataset.moved; try { localStorage.removeItem('oeffi-pos-' + key); } catch (er) { } placeBars(); });
}
makeDraggable(layPop, '.lphead', 'lay'); makeDraggable(actbar, '.grip', 'act'); makeDraggable($('#pages'), '.pghead', 'pages');

/* ===== Mehr kreative Elemente, Vorlagen und ein Startbildschirm ===== */
const PAL = () => { const p = prof(); return [p.colors.accent, p.colors.secondary, p.colors.primary, ...(p.palette || []), '#F26A2E', '#4CAF50', '#F2C94C', '#E53935'].filter((c, i, a) => c && a.indexOf(c) === i); };
const unitPoly = (pts, fill, x, y, w, h, o = {}) => mk('path', Object.assign({ x, y, w, h, bw: w, bh: h, subs: [{ c: true, n: pts.map(([a, b]) => corner(a * w, b * h)) }], fill }, o));
const offSubs = (subs, dx, dy) => subs.map(s => ({ c: s.c, n: s.n.map(n => n.map((v, i) => v + (i % 2 ? dy : dx))) }));
function multiPath(list, fill, o = {}) { /* list: subs in Dokument-Koordinaten → ein Pfad */
  const all = list.flat(), bb = subsBBox(all), w = Math.max(1, bb.x1 - bb.x0), h = Math.max(1, bb.y1 - bb.y0);
  return mk('path', Object.assign({ x: r1(bb.x0), y: r1(bb.y0), w: r1(w), h: r1(h), bw: w, bh: h, subs: offSubs(all, -bb.x0, -bb.y0), fill }, o));
}
function placeGroup(list, name, at) {
  if (!list.length) return; const g = uid(); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  list.forEach(e => { if (list.length > 1) e.gid = g; x0 = Math.min(x0, e.x); y0 = Math.min(y0, e.y); x1 = Math.max(x1, e.x + e.w); y1 = Math.max(y1, e.y + e.h); });
  if (at !== false) { const dx = (at ? at.x : (S.doc.w - (x1 - x0)) / 2) - x0, dy = (at ? at.y : (S.doc.h - (y1 - y0)) / 2) - y0; list.forEach(e => { e.x = r1(e.x + dx); e.y = r1(e.y + dy); }); }
  if (name) list[0].name = list[0].name || name;
  els().push(...list); S.sel = list.map(e => e.id); renderStage(); commit(); renderProps(); toast(`${name || 'Element'} eingefügt – alles frei verschiebbar`, 2200);
}
const TX = (o) => mk('text', Object.assign({ color: '#111111', lh: 1.05, align: 'center' }, o));
const vcenter = (t, cy) => { t.y = r1(cy - t.h / 2); return t; };

/* --- Signalflaggen (Internationales Flaggenalphabet) --- */
const FR = '#D7262E', FB = '#1E4FA3', FY = '#F7C80F', FK = '#151515', FW = '#FFFFFF';
const hs = (cols) => cols.map((c, i) => [c, [[0, i / cols.length], [1, i / cols.length], [1, (i + 1) / cols.length], [0, (i + 1) / cols.length]]]);
const vs = (cols) => cols.map((c, i) => [c, [[i / cols.length, 0], [(i + 1) / cols.length, 0], [(i + 1) / cols.length, 1], [i / cols.length, 1]]]);
const sq = (c, a, b) => [c, [[a, a], [b, a], [b, b], [a, b]]];
const quarters = (c1, c2) => [[c1, [[0, 0], [.5, 0], [.5, .5], [0, .5]]], [c2, [[.5, 0], [1, 0], [1, .5], [.5, .5]]], [c2, [[0, .5], [.5, .5], [.5, 1], [0, 1]]], [c1, [[.5, .5], [1, .5], [1, 1], [.5, 1]]]];
const saltire = (c, t = .16) => [[c, [[0, 0], [t, 0], [1, 1 - t], [1, 1], [1 - t, 1], [0, t]]], [c, [[1, 0], [1, t], [t, 1], [0, 1], [0, 1 - t], [1 - t, 0]]]];
const cross = (c, t = .2) => [[c, [[.5 - t / 2, 0], [.5 + t / 2, 0], [.5 + t / 2, 1], [.5 - t / 2, 1]]], [c, [[0, .5 - t / 2], [1, .5 - t / 2], [1, .5 + t / 2], [0, .5 + t / 2]]]];
function clipBand(a, b) { /* Streifen a ≤ x+y ≤ b, auf das Einheitsquadrat geschnitten */
  let poly = [[0, 0], [1, 0], [1, 1], [0, 1]];
  const cut = (pts, keep, inter) => { const out = []; for (let i = 0; i < pts.length; i++) { const P = pts[i], Q = pts[(i + 1) % pts.length], kp = keep(P), kq = keep(Q); if (kp) out.push(P); if (kp !== kq) out.push(inter(P, Q)); } return out; };
  const it = k => (P, Q) => { const s = P[0] + P[1], t = Q[0] + Q[1], u = (k - s) / (t - s); return [P[0] + (Q[0] - P[0]) * u, P[1] + (Q[1] - P[1]) * u]; };
  poly = cut(poly, p => p[0] + p[1] >= a, it(a)); poly = cut(poly, p => p[0] + p[1] <= b, it(b)); return poly;
}
const SWAL = [[0, 0], [1, 0], [.72, .5], [1, 1], [0, 1]];
const FLAGS = {
  A: [[FW, [[0, 0], [.5, 0], [.5, 1], [0, 1]]], [FB, [[.5, 0], [1, 0], [.72, .5], [1, 1], [.5, 1]]]], B: [[FR, SWAL]], C: hs([FB, FW, FR, FW, FB]),
  D: [[FY, [[0, 0], [1, 0], [1, 1], [0, 1]]], [FB, [[0, .25], [1, .25], [1, .75], [0, .75]]]], E: hs([FB, FR]), F: [[FW, [[0, 0], [1, 0], [1, 1], [0, 1]]], [FR, [[.5, 0], [1, .5], [.5, 1], [0, .5]]]],
  G: vs([FY, FB, FY, FB, FY, FB]), H: vs([FW, FR]), I: [[FY, [[0, 0], [1, 0], [1, 1], [0, 1]]], ['circle', FK]], J: hs([FB, FW, FB]), K: vs([FY, FB]), L: quarters(FY, FK),
  M: [[FB, [[0, 0], [1, 0], [1, 1], [0, 1]]], ...saltire(FW)], N: Array.from({ length: 16 }, (_, i) => { const x = i % 4, y = Math.floor(i / 4); return [(x + y) % 2 ? FW : FB, [[x / 4, y / 4], [(x + 1) / 4, y / 4], [(x + 1) / 4, (y + 1) / 4], [x / 4, (y + 1) / 4]]]; }),
  O: [[FY, [[0, 0], [1, 1], [0, 1]]], [FR, [[0, 0], [1, 0], [1, 1]]]], P: [[FB, [[0, 0], [1, 0], [1, 1], [0, 1]]], sq(FW, .3, .7)], Q: [[FY, [[0, 0], [1, 0], [1, 1], [0, 1]]]],
  R: [[FR, [[0, 0], [1, 0], [1, 1], [0, 1]]], ...cross(FY)], S: [[FW, [[0, 0], [1, 0], [1, 1], [0, 1]]], sq(FB, .3, .7)], T: vs([FR, FW, FB]), U: quarters(FR, FW),
  V: [[FW, [[0, 0], [1, 0], [1, 1], [0, 1]]], ...saltire(FR)], W: [[FB, [[0, 0], [1, 0], [1, 1], [0, 1]]], sq(FW, .17, .83), sq(FR, .34, .66)], X: [[FW, [[0, 0], [1, 0], [1, 1], [0, 1]]], ...cross(FB)],
  Y: [[FY, [[0, 0], [1, 0], [1, 1], [0, 1]]], ...[[.2, .4], [.6, .8], [1, 1.2], [1.4, 1.6], [1.8, 2]].map(([a, b]) => [FR, clipBand(a, b)])],
  Z: [[FK, [[0, 0], [.5, .5], [0, 1]]], [FY, [[0, 0], [1, 0], [.5, .5]]], [FB, [[1, 0], [1, 1], [.5, .5]]], [FR, [[0, 1], [.5, .5], [1, 1]]]]
};
function flagEls(ch, x, y, w, h, rot = 0) {
  const def = FLAGS[ch]; if (!def) return []; const out = [mk('rect', { x, y, w, h, fill: FW, stroke: '#00000030', sw: Math.max(1, w * .015), rot, name: 'Flaggengrund ' + ch })];
  for (const [c, pts] of def) { if (c === 'circle') { out.push(mk('path', { x, y, w, h, bw: w, bh: h, subs: offSubs(ellN(w * .46, h * .6), w * .27, h * .2), fill: pts, rot, name: 'Flagge ' + ch })); continue; } if (pts.length >= 3) out.push(unitPoly(pts, c, x, y, w, h, { rot, name: 'Flagge ' + ch })); }
  return out;
}
function flagLine(word, W, opts = {}) {
  const chars = String(word || 'AHOI').toUpperCase().replace(/[ÄÖÜ]/g, m => ({ Ä: 'AE', Ö: 'OE', Ü: 'UE' }[m])).replace(/ß/g, 'SS').replace(/[^A-Z ]/g, '').slice(0, 18) || 'AHOI';
  const n = chars.length, fw = Math.min(W * .9 / (n * 1.15), Math.min(W, S.doc.h) * .16), fh = fw * .78, gap = fw * .15, total = n * fw + (n - 1) * gap, sag = fw * .35, out = [];
  const y0 = 0, yAt = t => y0 + 4 * sag * t * (1 - t);
  const rope = mk('path', { x: -fw * .4, y: y0 - 2, w: total + fw * .8, h: sag + 4, bw: total + fw * .8, bh: sag + 4, subs: [{ c: false, n: Array.from({ length: 25 }, (_, i) => { const t = i / 24; return corner(t * (total + fw * .8), 2 + yAt(t)); }) }], fill: null, stroke: '#3B3B3B', sw: Math.max(2, fw * .04), name: 'Flaggenleine' });
  out.push(rope);
  [...chars].forEach((c, i) => { if (c === ' ') return; const cx = i * (fw + gap), t = (cx + fw * .4 + fw / 2) / (total + fw * .8), y = yAt(t) + 2, slope = 4 * sag * (1 - 2 * t) / (total + fw * .8); out.push(...flagEls(c, cx, y, fw, fh, r1(Math.atan(slope) * 57.3 * .6))); });
  return out;
}

/* --- Sticker & Deko --- */
function stickerEls(kind, u) {
  const p = prof(), AC = 'ci:accent', PR = 'ci:primary', s = 300 * u, out = [];
  if (kind === 'neu') { out.push(mkPreset('star', 0, 0, s, s, { points: 18, inner: .82, fill: AC, name: 'Burst', sh: { x: 0, y: 8 * u, b: 18 * u, c: '#000000', a: .2 } })); out.push(vcenter(TX({ text: 'NEU!', font: 'Anton', size: 96 * u, color: '#ffffff', x: 0, w: s, rot: -10, name: 'Sticker-Text' }), s / 2)); }
  if (kind === 'std') { out.push(mk('ellipse', { x: 0, y: 0, w: s, h: s, fill: null, stroke: PR, sw: 12 * u, name: 'Stempel außen' }), mk('ellipse', { x: s * .08, y: s * .08, w: s * .84, h: s * .84, fill: null, stroke: PR, sw: 4 * u, name: 'Stempel innen' }), vcenter(TX({ text: 'SAVE\nTHE DATE', font: 'Anton', size: 70 * u, color: PR, lh: .98, x: s * .1, w: s * .8, rot: -12, name: 'Stempel-Text' }), s / 2)); out.forEach(e => e.op = .92); }
  if (kind === 'banderole') { const w = 560 * u, h = 110 * u, t = 120 * u; out.push(unitPoly([[0, 0], [1, 0], [.72, .5], [1, 1], [0, 1]].map(([a, b]) => [1 - a, b]), 'ci:dark', -t * .6, h * .35, t, h, { name: 'Bandende links' }), unitPoly(SWAL, 'ci:dark', w - t * .4, h * .35, t, h, { name: 'Bandende rechts' }), mk('rect', { x: 0, y: 0, w, h, fill: AC, name: 'Banderole', sh: { x: 0, y: 6 * u, b: 14 * u, c: '#000000', a: .2 } }), vcenter(TX({ text: 'GEWONNEN!', font: 'Anton', size: 70 * u, color: '#ffffff', x: 0, w, name: 'Banderole-Text' }), h / 2)); }
  if (kind === 'pill') { const w = 600 * u, h = 120 * u; out.push(mk('rect', { x: 0, y: 0, w, h, r: h / 2, fill: PR, name: 'Knopf', sh: { x: 0, y: 8 * u, b: 20 * u, c: '#000000', a: .25 } }), vcenter(TX({ text: 'Jetzt anmelden →', font: 'Montserrat', weight: 800, size: 50 * u, color: '#ffffff', x: 0, w, name: 'Knopf-Text' }), h / 2)); }
  if (kind === 'tape') { const w = 460 * u, h = 110 * u; out.push(mk('rect', { x: 0, y: 0, w, h, fill: '#F6E7A1', op: .92, rot: -4, name: 'Klebeband', sh: { x: 0, y: 3 * u, b: 8 * u, c: '#000000', a: .15 } }), vcenter(TX({ text: 'Ahoi!', font: 'Permanent Marker', size: 66 * u, color: '#1d1d1d', x: 0, w, rot: -4, name: 'Klebeband-Text' }), h / 2)); }
  if (kind === 'bubble') { const w = 520 * u, h = 360 * u; out.push(mkPreset('bubble', 0, 0, w, h, { fill: '#ffffff', stroke: PR, sw: 6 * u, name: 'Sprechblase', sh: { x: 0, y: 8 * u, b: 20 * u, c: '#000000', a: .15 } }), vcenter(TX({ text: 'Wusstest du schon?', font: 'Permanent Marker', size: 56 * u, color: PR, x: w * .08, w: w * .84, name: 'Blasen-Text' }), h * .4)); }
  if (kind === 'medal') { const d = 260 * u; out.push(unitPoly([[0, 0], [1, 0], [.8, 1], [.5, .8], [.2, 1]], FB, d * .12, d * .62, d * .34, d * .62, { rot: 12, name: 'Medaillenband' }), unitPoly([[0, 0], [1, 0], [.8, 1], [.5, .8], [.2, 1]], FR, d * .54, d * .62, d * .34, d * .62, { rot: -12, name: 'Medaillenband' }), mk('ellipse', { x: 0, y: 0, w: d, h: d, fill: '#E2AE24', name: 'Medaille', sh: { x: 0, y: 8 * u, b: 16 * u, c: '#000000', a: .25 } }), mk('ellipse', { x: d * .12, y: d * .12, w: d * .76, h: d * .76, fill: '#F6D36A', name: 'Medaille innen' }), vcenter(TX({ text: '1.', font: 'Anton', size: 110 * u, color: '#7A5600', x: 0, w: d, name: 'Platz' }), d * .44), vcenter(TX({ text: 'PLATZ', font: 'Montserrat', weight: 800, size: 30 * u, color: '#7A5600', x: 0, w: d, name: 'Platz-Text' }), d * .72)); }
  if (kind === 'swipe') { out.push(TX({ text: 'Wischen', font: 'Permanent Marker', size: 64 * u, color: PR, x: 0, y: 0, w: 320 * u, align: 'left', name: 'Hinweis' }), arrowEl(260 * u, 10 * u, 200 * u, 110 * u, AC, 10 * u)); }
  if (kind === 'frage') { const w = 640 * u, h = 300 * u; out.push(mk('rect', { x: 0, y: 0, w, h, r: 40 * u, fill: '#ffffff', name: 'Fragekarte', sh: { x: 0, y: 10 * u, b: 30 * u, c: '#000000', a: .18 } }), mk('rect', { x: 0, y: 0, w, h: 80 * u, r: 40 * u, fill: AC, name: 'Kopf' }), mk('rect', { x: 0, y: 40 * u, w, h: 40 * u, fill: AC, name: 'Kopf' }), vcenter(TX({ text: 'STELL UNS EINE FRAGE', font: 'Montserrat', weight: 800, size: 30 * u, color: '#ffffff', x: 0, w }), 40 * u), vcenter(TX({ text: 'Hier tippen …', font: 'Montserrat', weight: 600, size: 40 * u, color: '#9AA3AD', x: 0, w }), 190 * u)); }
  return out;
}
function decoEls(kind, W, Hh, u) {
  const rnd = prng(Date.now() & 0xffff), pal = PAL(), out = [];
  if (kind === 'konfetti') { for (let i = 0; i < 70; i++) { const c = pal[i % pal.length], x = rnd() * W, y = rnd() * Hh, s = (10 + rnd() * 18) * u; out.push(rnd() < .6 ? mk('rect', { x, y, w: s * .5, h: s * 1.3, r: s * .1, fill: c, rot: r1(rnd() * 180), name: 'Konfetti' }) : mk('ellipse', { x, y, w: s * .7, h: s * .7, fill: c, name: 'Konfetti' })); } }
  if (kind === 'funkeln') { const star = [[.5, 0], [.6, .4], [1, .5], [.6, .6], [.5, 1], [.4, .6], [0, .5], [.4, .4]]; for (let i = 0; i < 14; i++) { const s = (24 + rnd() * 60) * u; out.push(unitPoly(star, i % 3 ? '#ffffff' : 'ci:accent', rnd() * (W - s), rnd() * (Hh - s), s, s, { name: 'Funkeln', op: .9 })); } }
  if (kind === 'blasen') { for (let i = 0; i < 22; i++) { const s = (16 + rnd() * 70) * u; out.push(mk('ellipse', { x: rnd() * (W - s), y: Hh * .2 + rnd() * Hh * .8 - s, w: s, h: s, fill: '#ffffff', op: .18, stroke: '#ffffff', sw: Math.max(2, 3 * u), name: 'Blase' })); } }
  if (kind === 'raster') { const g = 34 * u, d = 9 * u, subs = []; for (let y = 0; y < Hh * .4; y += g) for (let x = 0; x < W * .4; x += g) { const k = 1 - (x / (W * .4) + y / (Hh * .4)) / 2; if (k <= .05) continue; const dd = d * k * 1.6; subs.push(offSubs(ellN(dd, dd), x - dd / 2, y - dd / 2)); } out.push(multiPath(subs, 'ci:accent', { name: 'Punktraster', op: .85 })); }
  if (kind === 'kreise') { const subs = []; for (let i = 1; i <= 6; i++) { const r = i * 60 * u; subs.push(offSubs(ellN(r * 2, r * 2), -r, -r)); } out.push(multiPath(subs, null, { stroke: 'ci:secondary', sw: 5 * u, rule: 'nonzero', name: 'Kreiswellen', op: .7 })); }
  if (kind === 'tau') { const L = W * .8, h = 26 * u, s = 26 * u, a = [], b = []; for (let x = 0, i = 0; x < L; x += s, i++) (i % 2 ? a : b).push([{ c: true, n: [corner(x, h), corner(x + s * .55, 0), corner(x + s * 1.55, 0), corner(x + s, h)] }]); out.push(multiPath(b, '#C9A15F', { name: 'Tau hell' }), multiPath(a, '#8F6A33', { name: 'Tau dunkel' })); }
  if (kind === 'wellen3') { for (let k = 0; k < 3; k++) { const L = W * .7, A = 14 * u, n = 90, y = k * 34 * u; out.push(mk('path', { x: 0, y, w: L, h: A * 2, bw: L, bh: A * 2, fill: null, stroke: k === 1 ? 'ci:accent' : 'ci:secondary', sw: 6 * u, subs: [{ c: false, n: Array.from({ length: n + 1 }, (_, i) => corner(i / n * L, A + Math.sin(i / n * Math.PI * 6 + k) * A)) }], name: 'Wellenlinie' })); } }
  if (kind === 'punkte') { const subs = [], d = 14 * u, L = W * .7; for (let x = 0; x < L; x += d * 2.2) subs.push(offSubs(ellN(d, d), x, 0)); out.push(multiPath(subs, 'ci:accent', { name: 'Punktlinie' })); }
  if (kind === 'ecken') { const m = Math.min(W, Hh) * .05, k = Math.min(W, Hh) * .14, sw = 10 * u; [[m, m, 1, 1], [W - m, m, -1, 1], [W - m, Hh - m, -1, -1], [m, Hh - m, 1, -1]].forEach(([x, y, sx, sy]) => { const pts = [[x, y + sy * k], [x, y], [x + sx * k, y]], xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys); out.push(mk('path', { x: x0, y: y0, w: k, h: k, bw: k, bh: k, fill: null, stroke: 'ci:accent', sw, cap: 'round', subs: [{ c: false, n: pts.map(([a, b]) => corner(a - x0, b - y0)) }], name: 'Eckklammer' })); }); }
  if (kind === 'polaroid') { const w = 520 * u, h = 620 * u; out.push(mk('rect', { x: 0, y: 0, w, h, fill: '#ffffff', rot: -4, name: 'Polaroid', sh: { x: 0, y: 12 * u, b: 30 * u, c: '#000000', a: .25 } }), mk('image', { x: 30 * u, y: 30 * u, w: w - 60 * u, h: w - 60 * u, rot: -4, name: 'Polaroid-Foto' }), TX({ text: 'Unser Moment', font: 'Permanent Marker', size: 44 * u, color: '#222222', x: 30 * u, y: w + 10 * u, w: w - 60 * u, rot: -4, name: 'Beschriftung' })); }
  if (kind === 'film') { const fw = W * .86, ph = fw / 3.3, h = ph + 70 * u, subs = []; out.push(mk('rect', { x: 0, y: 0, w: fw, h, fill: '#141414', name: 'Filmstreifen' })); for (let x = 14 * u; x < fw - 20 * u; x += 34 * u) { subs.push([{ c: true, n: rectN(18 * u, 14 * u, 3 * u)[0].n.map(n => n.map((v, i) => v + (i % 2 ? 10 * u : x))) }], [{ c: true, n: rectN(18 * u, 14 * u, 3 * u)[0].n.map(n => n.map((v, i) => v + (i % 2 ? h - 24 * u : x))) }]); } out.push(multiPath(subs, '#ffffff', { name: 'Perforation', op: .9 })); for (let i = 0; i < 3; i++) out.push(mk('image', { x: 20 * u + i * (fw - 40 * u) / 3 + 6 * u, y: 35 * u, w: (fw - 40 * u) / 3 - 12 * u, h: ph, name: 'Filmbild ' + (i + 1) })); }
  return out;
}
/* Mehr Seesport- & Alltags-Icons (24er Raster) */
Object.assign(ICONS, {
  kutter: ['Kutter mit Riemen', '<path d="M2 14h20l-3 5H5z"/><path d="M4 13l-2-6M8 13L7 6M12 13V6M16 13l1-7M20 13l2-6" fill="none" stroke="#000" stroke-width="1.6" stroke-linecap="round"/>'],
  riemen: ['Gekreuzte Riemen', '<path d="M4 3l13 13" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"/><path d="M20 3L7 16" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"/><path d="M15 15l5 5-2 2-5-5zM9 15l-5 5 2 2 5-5z"/>'],
  knoten: ['Knoten', '<path d="M3 17c4 0 5-10 9-10s4 6 1 7-5-5-1-7 9 4 9 10" fill="none" stroke="#000" stroke-width="2.2" stroke-linecap="round"/>'],
  pokal: ['Pokal', '<path d="M7 3h10v5a5 5 0 0 1-10 0z"/><path d="M7 5H4a3 3 0 0 0 3 4M17 5h3a3 3 0 0 1-3 4" fill="none" stroke="#000" stroke-width="1.6"/><path d="M11 13h2v4h-2zM8 18h8v3H8z"/>'],
  medaille: ['Medaille', '<path d="M7 2h4l2 6H9zM13 2h4l-2 6h-2z"/><circle cx="12" cy="15" r="6"/>'],
  stern: ['Stern', '<path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7-6.3-3.6-6.3 3.6 1.5-7L2 9.3l7-.8z"/>'],
  sonne: ['Sonne', '<circle cx="12" cy="12" r="5"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"/>'],
  wind: ['Wind', '<path d="M2 9h12a3 3 0 1 0-3-3M2 14h17a3 3 0 1 1-3 3M2 19h8" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"/>'],
  wolke: ['Wolke', '<path d="M6 19a4 4 0 0 1-.5-8A6 6 0 0 1 17 9a5 5 0 0 1 1 10z"/>'],
  kalender: ['Kalender', '<path d="M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3H3z"/><path d="M3 10h18v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="none" stroke="#000" stroke-width="1.8"/><path d="M7 2v4M17 2v4" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"/>'],
  uhr: ['Uhr', '<circle cx="12" cy="12" r="9.5" fill="none" stroke="#000" stroke-width="2"/><path d="M12 6v6l4 2" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"/>'],
  ort: ['Ort-Pin', '<path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12z"/><circle cx="12" cy="10" r="2.6" fill="#fff"/>'],
  megafon: ['Megafon', '<path d="M3 10h4l10-5v14L7 14H3z"/><path d="M7 14l2 6h3l-2-6M20 9v6" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round"/>'],
  daumen: ['Daumen hoch', '<path d="M2 10h4v11H2zM8 10l4-8c2 0 3 1.5 2.5 3.5L14 9h6a2 2 0 0 1 2 2.3l-1.4 7.4A3 3 0 0 1 17.7 21H8z"/>'],
  haken: ['Haken', '<circle cx="12" cy="12" r="10"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'],
  fernglas: ['Fernglas', '<circle cx="6.5" cy="15.5" r="4.5"/><circle cx="17.5" cy="15.5" r="4.5"/><path d="M4 11l2-7h3l1 7M20 11l-2-7h-3l-1 7M10 13h4" fill="none" stroke="#000" stroke-width="1.8"/>'],
  krone: ['Krone', '<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>'],
  kamera: ['Kamera', '<path d="M3 8a2 2 0 0 1 2-2h3l2-2h4l2 2h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="3.6" fill="#fff"/>'],
  team: ['Team', '<circle cx="12" cy="7" r="3.2"/><circle cx="5" cy="9" r="2.4"/><circle cx="19" cy="9" r="2.4"/><path d="M6 21v-3a6 6 0 0 1 12 0v3zM1 20v-2a4 4 0 0 1 5-3.9M23 20v-2a4 4 0 0 0-5-3.9"/>'],
  herz2: ['Herz', '<path d="M12 21C5 16 2 12.5 2 8.5 2 5.5 4.5 3 7.5 3 9.5 3 11 4 12 5.5 13 4 14.5 3 16.5 3 19.5 3 22 5.5 22 8.5c0 4-3 7.5-10 12.5z"/>'],
  schwimmer: ['Schwimmen', '<circle cx="17" cy="6" r="2.4"/><path d="M3 13l6-4 4 3 3-2" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"/><path d="M2 18c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"/>'],
  ziel: ['Ziel / Wurfleine', '<circle cx="12" cy="12" r="9.5" fill="none" stroke="#000" stroke-width="2"/><circle cx="12" cy="12" r="5.5" fill="none" stroke="#000" stroke-width="2"/><circle cx="12" cy="12" r="2"/>'],
  laeufer: ['Laufen', '<circle cx="15" cy="4" r="2.3"/><path d="M8 21l3-6 3 2v4M6 11l4-3 4 1 2 4 3 1M11 15l1-5" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>']
});
{ const mg = ADD.find(a => a[0].startsWith('Maritim')); if (mg) { const have = new Set(mg[1].map(t => t[0])); mg[0] = 'Seesport & Icons (Vektor)'; Object.entries(ICONS).forEach(([k, v]) => { if (!have.has('ic:' + k)) mg[1].push(['ic:' + k, v[0], `<g transform="translate(5 1) scale(1)">${v[1].replace(/#000/g, 'currentColor').replace(/<path(?![^>]*fill=)/g, '<path fill="currentColor"').replace(/<circle(?![^>]*fill=)/g, '<circle fill="currentColor"')}</g>`]); }); } }
const XADD = [
  ['Sticker', [['st:neu', 'NEU!-Burst'], ['st:std', 'Save-the-Date-Stempel'], ['st:banderole', 'Banderole'], ['st:pill', 'Aufruf-Knopf'], ['st:tape', 'Klebeband'], ['st:bubble', 'Sprechblase'], ['st:medal', 'Medaille 1. Platz'], ['st:swipe', 'Wischen-Pfeil'], ['st:frage', 'Frage-Sticker']]],
  ['Rahmen & Trenner', [['dk:polaroid', 'Polaroid'], ['dk:film', 'Filmstreifen'], ['dk:ecken', 'Eckklammern'], ['dk:tau', 'Tau-Linie'], ['dk:wellen3', 'Wellenlinien'], ['dk:punkte', 'Punktlinie']]],
  ['Deko', [['dk:konfetti', 'Konfetti'], ['dk:funkeln', 'Funkeln'], ['dk:blasen', 'Wasserblasen'], ['dk:raster', 'Punktraster'], ['dk:kreise', 'Kreiswellen']]]
];
function xIcon(k) { /* kleine Vorschau aus den echten Elementen */
  try {
    const u = 1, list = k.startsWith('st:') ? stickerEls(k.slice(3), u) : decoEls(k.slice(3), 1080, 1080, 1.6);
    if (!list.length) return ''; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; list.forEach(e => { x0 = Math.min(x0, e.x); y0 = Math.min(y0, e.y); x1 = Math.max(x1, e.x + e.w); y1 = Math.max(y1, e.y + e.h); });
    const pad = (x1 - x0) * .06; return `<svg viewBox="${x0 - pad} ${y0 - pad} ${x1 - x0 + pad * 2} ${y1 - y0 + pad * 2}">${list.map(e => elSvg(e, 'thumb')).join('')}</svg>`;
  } catch (e) { console.warn('Vorschau', k, e); return ''; }
}
const XICON_CACHE = {};
function addExtra() {
  const g = (title, list) => `<h3>${title}</h3><div class="tools">${list.map(([k, n]) => `<button class="tool" data-xadd="${k}" title="${esc(n)}">${XICON_CACHE[k + S.inst] ||= xIcon(k)}${esc(n)}</button>`).join('')}</div>`;
  return XADD.map(([t, l]) => g(t, l)).join('') + `<h3>Signalflaggen</h3><p class="hint">Schreibt ein Wort im internationalen Flaggenalphabet – als Wimpelkette.</p><div class="row"><input type="text" id="flagWord" value="AHOI" maxlength="18" style="flex:1"><button class="btn sm pri" id="flagGo">Einfügen</button></div>`;
}
side.addEventListener('click', e => {
  const b = e.target.closest('[data-xadd],#flagGo'); if (!b || S.tab !== 'add') return; const W = S.doc.w, Hh = S.doc.h, u = Math.min(W, Hh) / 1080;
  if (b.id === 'flagGo') { const w = $('#flagWord').value || 'AHOI'; return placeGroup(flagLine(w, W), 'Signalflaggen „' + w.toUpperCase() + '“', { x: W * .05, y: Hh * .08 }); }
  const k = b.dataset.xadd, [t, n] = k.split(':');
  if (t === 'st') placeGroup(stickerEls(n, u), b.textContent.trim());
  if (t === 'dk') { const list = decoEls(n, W, Hh, u); placeGroup(list, b.textContent.trim(), ['konfetti', 'funkeln', 'blasen', 'ecken'].includes(n) ? false : undefined); }
});
side.addEventListener('keydown', e => { if (e.target.id === 'flagWord' && e.key === 'Enter') $('#flagGo').click(); });

/* --- Suche in Elementen und Vorlagen (filtert ohne Neuaufbau) --- */
side.addEventListener('input', e => {
  if (e.target.id === 'addQ') { const q = e.target.value.trim().toLowerCase(); side.querySelectorAll('.tools').forEach(g => { let any = 0; g.querySelectorAll('.tool').forEach(b => { const on = !q || b.textContent.toLowerCase().includes(q); b.style.display = on ? '' : 'none'; any += on; }); g.style.display = any ? '' : 'none'; const h = g.previousElementSibling; if (h && h.tagName === 'H3') h.style.display = any ? '' : 'none'; }); }
  if (e.target.id === 'tplQ') { const q = e.target.value.trim().toLowerCase(); S.tplQ = q; side.querySelectorAll('.tpl').forEach(t => t.style.display = !q || t.textContent.toLowerCase().includes(q) ? '' : 'none'); }
});

/* ===== Neue Vorlagen ===== */
var XTPL = {};
const NEWT = [
  ['steckbrief', 'Steckbrief: Wir stellen vor', 'social', [1080, 1350]],
  ['zahlen', 'Saison in Zahlen', 'social', [1080, 1350]],
  ['willkommen', 'Willkommen an Bord', 'social', [1080, 1350]],
  ['trainingszeiten', 'Trainingszeiten', 'social', [1080, 1350]],
  ['tipp_knoten', 'Tipp der Woche (Schritte)', 'social', [1080, 1350]],
  ['countdown', 'Countdown: Noch X Tage', 'social', [1080, 1350]],
  ['gesucht', 'Helfer gesucht', 'social', [1080, 1350]],
  ['gruss', 'Feiertagsgruß', 'social', [1080, 1350]],
  ['collage4', 'Rückblick-Collage (4 Fotos)', 'social', [1080, 1350]],
  ['ergebnis_tabelle', 'Ergebnisliste mit Medaillen', 'social', [1080, 1350]],
  ['glueckwunsch', 'Herzlichen Glückwunsch', 'social', [1080, 1350]],
  ['zitat_foto', 'Zitat auf Foto', 'social', [1080, 1080]],
  ['flaggen_gruss', 'Signalflaggen-Gruß', 'social', [1080, 1080]],
  ['frage_story', 'Story: Frage an euch', 'social', [1080, 1920]],
  ['reel_cover', 'Reel-Cover', 'social', [1080, 1920]],
  ['event_poster', 'Veranstaltungs-Plakat', 'druck', [1080, 1350]],
  ['yt_nummer', 'YouTube: Folge mit Nummer', 'video', [1280, 720]]
];
STYLE_TPLS.push(...NEWT); TPLS.splice(STYLE_TPLS.length - NEWT.length, 0, ...NEWT.map(t => [t[0], t[1], t[2], t[3]]));
const lines = (txt, n) => String(txt).split('\n').map(s => s.trim()).filter(Boolean).slice(0, n);
const cells = r => r.includes('|') ? r.split('|').map(x => x.trim()) : [r.trim()];
const photo = (o) => mk('image', Object.assign({ img: S.slots[o.slot || 'photo'] || null, slot: 'photo', name: 'Foto' }, o));
const gradBottom = (y, h, a = .85) => Object.assign(mk('rect', { x: 0, y, w: 1080, h, fill: '#000000', grad: { type: 'linear', angle: 90, c1: '#000000', a1: 0, c2: '#000000', a2: a }, name: 'Verlauf' }), { band: 'bottom' });
const checkEl = (x, y, s, c) => { const g = uid(); return [mk('ellipse', { x, y, w: s, h: s, fill: c, gid: g, name: 'Haken-Kreis' }), mk('path', { x: x + s * .24, y: y + s * .3, w: s * .52, h: s * .4, bw: 10, bh: 8, fill: null, stroke: '#ffffff', sw: s * .12, cap: 'round', subs: [{ c: false, n: [corner(0, 4), corner(3.5, 7.5), corner(10, 0)] }], gid: g, name: 'Haken' })]; };
Object.assign(XTPL, {
  steckbrief: ({ T, out, sky, AC, M }) => {
    out.push(sky(.42), ...tiltLabel(sv('label', 'Wir stellen vor'), 60, 70, 440, 86, { size: 50, font: 'Anton', weight: 400, upper: true, slot: 'label' }), ...ringPhoto(540, 470, 560, AC, 'photo'));
    out.push(T({ fitOne: true, text: sv('name', 'Lena Muster'), font: M, size: 96, upper: true, align: 'center', x: 60, y: 770, w: 960, slot: 'name', name: 'Name' }), T({ text: sv('role', 'Steuerfrau im Kutter-Team'), font: 'Montserrat', size: 38, weight: 700, color: 'ci:primary', align: 'center', x: 60, y: 885, w: 960, slot: 'role', name: 'Rolle' }));
    lines(sv('points', 'Im Verein seit | 2016\nLieblingsdisziplin | Kuttersegeln\nMein Tipp | Immer Sonnencreme!'), 3).forEach((r, i) => { const [a, b] = cells(r), y = 975 + i * 100, g = uid(); out.push(mk('rect', { x: 90, y, w: 900, h: 82, r: 41, fill: '#ffffff', op: .94, gid: g, name: 'Zeile', sh: { x: 0, y: 4, b: 14, c: '#000000', a: .1 } }), T({ text: a, font: 'Montserrat', weight: 800, size: 30, align: 'left', color: 'ci:primary', x: 130, y: y + 22, w: 380, gid: g, name: 'Frage' }), T({ text: b || '', font: 'Montserrat', weight: 600, size: 32, align: 'right', x: 500, y: y + 21, w: 450, gid: g, name: 'Antwort' })); });
    out.push(logoEl('ci:logo', 0, 1285, 50, 260)); const lg = out[out.length - 1]; lg.x = (1080 - lg.w) / 2;
  },
  zahlen: ({ T, out }) => {
    out.push(texEl('spritzer', { color: 'ci:accent', seed: 5, x: 760, y: -40, w: 380, h: 380, name: 'Farbspritzer' }), T({ text: sv('headline', 'Unsere Saison in Zahlen'), font: 'Permanent Marker', size: 100, upper: true, color: '#ffffff', align: 'left', lh: 1.02, x: 70, y: 80, w: 760, slot: 'headline', name: 'Überschrift' }));
    lines(sv('points', '120 | Trainings\n14 | Regatten\n38 | Jugendliche\n1 | neuer Kutter'), 4).forEach((r, i) => { const [a, b] = cells(r), x = 70 + (i % 2) * 480, y = 420 + Math.floor(i / 2) * 400, g = uid(); out.push(mk('rect', { x, y, w: 460, h: 370, r: 36, fill: '#ffffff', op: .1, gid: g, name: 'Kachel' }), T({ fitOne: true, text: a, font: 'Anton', size: 170, color: 'ci:accent', align: 'left', lh: 1, x: x + 40, y: y + 50, w: 380, gid: g, name: 'Zahl' }), T({ text: b || '', font: 'Montserrat', size: 40, weight: 700, color: '#ffffff', align: 'left', x: x + 42, y: y + 250, w: 380, gid: g, name: 'Bedeutung' })); });
    out.push(logoEl('ci:logoLight', 70, 1240, 70, 300)); return { bg: 'ci:primary' };
  },
  willkommen: ({ T, out, sky, AC }) => {
    out.push(sky(.5), T({ fitOne: true, text: sv('headline', 'Willkommen an Bord!'), font: 'Permanent Marker', size: 120, upper: true, color: AC, x: 40, y: 80, w: 1000, slot: 'headline', name: 'Überschrift', rot: -2, sh: { x: 0, y: 6, b: 12, c: '#000000', a: .22 } }), T({ text: sv('sub', 'Wir freuen uns über unsere neuen Mitglieder'), font: 'Permanent Marker', size: 46, upper: true, x: 80, y: 260, w: 920, slot: 'sub', name: 'Unterzeile' }));
    out.push(...ringPhoto(270, 640, 420, AC, 'photo'), ...ringPhoto(810, 640, 420, '#4CAF50', 'photo2'), ...ringPhoto(540, 870, 420, 'ci:secondary', 'photo3'));
    out.push(Object.assign(mk('wave', { x: 0, y: 1130, w: 1080, h: 220, fill: 'ci:primary', amp: .25, n: 2, name: 'Welle' }), { band: 'bottom' }), logoEl('ci:logoLight', 70, 1250, 64, 300), T({ text: sv('cta', 'Schön, dass ihr da seid!'), font: 'Permanent Marker', size: 40, color: '#ffffff', align: 'right', x: 480, y: 1262, w: 530, slot: 'cta', name: 'Aufruf' }));
  },
  trainingszeiten: ({ T, out, AC, url }) => {
    out.push(Object.assign(mk('rect', { x: 0, y: 0, w: 1080, h: 330, fill: 'ci:primary', name: 'Kopfband' }), { band: 'top' }), texEl('nebel', { color: 'ci:secondary', seed: 4, x: 600, y: -60, w: 600, h: 420, name: 'Aquarell-Fleck' }), T({ text: sv('headline', 'Trainingszeiten'), font: 'Permanent Marker', size: 110, upper: true, color: '#ffffff', align: 'left', x: 70, y: 80, w: 940, slot: 'headline', name: 'Überschrift' }), T({ text: sv('sub', 'Saison 2027 · Probetraining jederzeit'), font: 'Montserrat', size: 36, weight: 700, color: AC, align: 'left', x: 72, y: 225, w: 940, slot: 'sub', name: 'Unterzeile' }));
    lines(sv('points', 'Mo | 17–19 Uhr | Kutterrudern\nMi | 16–18 Uhr | Jugend\nDo | 18–20 Uhr | Segeln\nSa | 10–13 Uhr | Für alle'), 6).forEach((r, i) => { const [a, b, c] = cells(r), y = 400 + i * 130, g = uid(); out.push(mk('rect', { x: 60, y, w: 960, h: 110, r: 26, fill: '#ffffff', gid: g, name: 'Zeile', sh: { x: 0, y: 5, b: 16, c: '#000000', a: .1 } }), mk('rect', { x: 60, y, w: 150, h: 110, r: 26, fill: AC, gid: g, name: 'Tag-Feld' }), T({ text: a, font: 'Anton', size: 52, color: '#ffffff', align: 'center', x: 60, y: y + 22, w: 150, gid: g, name: 'Tag' }), T({ text: b || '', font: 'Anton', size: 46, align: 'left', color: 'ci:primary', x: 240, y: y + 27, w: 330, gid: g, name: 'Uhrzeit' }), T({ text: c || '', font: 'Montserrat', size: 34, weight: 700, align: 'right', x: 560, y: y + 34, w: 430, gid: g, name: 'Gruppe' })); });
    out.push(...qrSet(url, 860, 1150, 160, { bracket: AC }), logoEl('ci:logo', 60, 1215, 80, 320)); return { bg: 'ci:light' };
  },
  tipp_knoten: ({ T, out, sky, AC, M }) => {
    out.push(sky(.32), ...tiltLabel(sv('label', 'Tipp der Woche'), 60, 60, 430, 84, { size: 48, font: 'Anton', weight: 400, upper: true, slot: 'label' }), T({ fitOne: true, text: sv('headline', 'Der Palstek'), font: M, size: 130, upper: true, align: 'left', x: 60, y: 180, w: 960, slot: 'headline', name: 'Überschrift', color: 'ci:primary' }));
    out.push(photo({ x: 50, y: 400, w: 560, h: 620, mask: 'brush', name: 'Foto' }));
    lines(sv('points', 'Auge legen\nDas Ende von unten durchs Auge\nUm die stehende Part herum\nZurück durchs Auge, festziehen'), 4).forEach((r, i) => { const y = 430 + i * 150, g = uid(); out.push(mk('ellipse', { x: 650, y, w: 84, h: 84, fill: AC, gid: g, name: 'Schritt-Kreis' }), T({ text: String(i + 1), font: 'Anton', size: 54, color: '#ffffff', align: 'center', x: 650, y: y + 8, w: 84, gid: g, name: 'Nummer' }), T({ text: r, font: 'Montserrat', size: 31, weight: 700, align: 'left', lh: 1.15, x: 752, y: y + 6, w: 290, gid: g, name: 'Schritt' })); });
    out.push(T({ text: sv('cta', 'Probier’s aus und zeig uns dein Ergebnis!'), font: M, size: 42, upper: true, x: 60, y: 1110, w: 960, slot: 'cta', name: 'Aufruf' }), slashEl(60, 1255, 120, 30, '#F26A2E'), logoEl('ci:logo', 0, 1240, 64, 300)); const lg = out[out.length - 1]; lg.x = 1080 - 60 - lg.w;
  },
  countdown: ({ T, out, AC }) => {
    out.push(texEl('spritzer', { color: 'ci:accent', seed: 9, x: -80, y: 980, w: 420, h: 420, name: 'Farbspritzer' }), texEl('ring', { x: 190, y: 290, w: 700, h: 700, color: AC, seed: 21, name: 'Pinselring' }));
    out.push(T({ text: sv('label', 'Noch'), font: 'Permanent Marker', size: 80, upper: true, color: '#ffffff', align: 'center', x: 60, y: 120, w: 960, slot: 'label', name: 'Noch' }), T({ fitOne: true, text: sv('number', '7'), font: 'Anton', size: 400, color: '#ffffff', align: 'center', lh: 1, x: 240, y: 400, w: 600, slot: 'number', name: 'Zahl' }), T({ text: 'TAGE BIS', font: 'Montserrat', size: 44, weight: 800, color: AC, align: 'center', x: 60, y: 1020, w: 960, name: 'Tage bis' }), T({ text: sv('headline', 'zum Saisonstart'), font: 'Permanent Marker', size: 76, upper: true, color: '#ffffff', align: 'center', x: 60, y: 1085, w: 960, slot: 'headline', name: 'Anlass' }), logoEl('ci:logoLight', 0, 1250, 60, 280)); const lg = out[out.length - 1]; lg.x = (1080 - lg.w) / 2; return { bg: 'ci:primary' };
  },
  gesucht: ({ T, out, sky, AC, M, url }) => {
    out.push(sky(.45), T({ fitOne: true, text: sv('headline', 'Helfer gesucht!'), font: M, size: 130, upper: true, color: AC, x: 40, y: 80, w: 1000, rot: -3, slot: 'headline', name: 'Überschrift', sh: { x: 0, y: 6, b: 12, c: '#000000', a: .22 } }), T({ text: sv('sub', 'Für unser Sommerfest suchen wir Unterstützung'), font: M, size: 44, upper: true, x: 80, y: 260, w: 920, slot: 'sub', name: 'Unterzeile' }));
    lines(sv('points', 'Grillmeister:in\nAuf- und Abbau\nKuchenbuffet\nKinderprogramm'), 5).forEach((r, i) => { const y = 470 + i * 112; out.push(...checkEl(120, y, 76, AC), T({ text: r, font: 'Archivo Black', size: 46, upper: true, align: 'left', x: 230, y: y + 12, w: 760, name: 'Aufgabe' })); });
    const g = uid(); out.push(mk('rect', { x: 120, y: 1060, w: 620, h: 110, r: 55, fill: 'ci:primary', gid: g, name: 'Knopf', sh: { x: 0, y: 8, b: 20, c: '#000000', a: .25 } }), T({ text: sv('cta', 'Melde dich bei uns!'), font: 'Montserrat', size: 44, weight: 800, color: '#ffffff', x: 120, y: 1088, w: 620, gid: g, slot: 'cta', name: 'Knopf-Text' }), ...qrSet(url, 800, 1020, 180, { bracket: AC }), logoEl('ci:logo', 120, 1230, 70, 320));
  },
  gruss: ({ T, out }) => {
    const rnd = prng(77), star = [[.5, 0], [.6, .4], [1, .5], [.6, .6], [.5, 1], [.4, .6], [0, .5], [.4, .4]];
    out.push(texEl('nebel', { color: 'ci:secondary', seed: 31, x: -200, y: 700, w: 900, h: 760, name: 'Aquarell-Fleck', op: .55 }), texEl('nebel', { color: 'ci:accent', seed: 32, x: 560, y: -160, w: 700, h: 560, name: 'Aquarell-Fleck', op: .35 }));
    for (let i = 0; i < 16; i++) { const s = 20 + rnd() * 50; out.push(unitPoly(star, i % 4 ? '#ffffff' : 'ci:accent', rnd() * 1020, rnd() * 700, s, s, { name: 'Funkeln', op: .85 })); }
    out.push(T({ text: sv('headline', 'Frohe Weihnachten'), font: 'Permanent Marker', size: 124, upper: true, color: '#ffffff', align: 'center', lh: 1, x: 60, y: 430, w: 960, slot: 'headline', name: 'Gruß', sh: { x: 0, y: 6, b: 16, c: '#000000', a: .3 } }), T({ text: sv('sub', 'und eine tolle Saison 2027 – wir sehen uns am Wasser!'), font: 'Montserrat', size: 42, weight: 700, color: '#ffffff', align: 'center', x: 120, y: 800, w: 840, slot: 'sub', name: 'Unterzeile' }), logoEl('ci:logoLight', 0, 1180, 90, 340)); const lg = out[out.length - 1]; lg.x = (1080 - lg.w) / 2; return { bg: 'ci:primary' };
  },
  collage4: ({ T, out, AC }) => {
    out.push(...tiltLabel(sv('label', 'Rückblick'), 60, 60, 340, 84, { size: 50, font: 'Anton', weight: 400, upper: true, slot: 'label' }), T({ fitOne: true, text: sv('headline', 'Ein Wochenende am See'), font: 'Permanent Marker', size: 84, upper: true, align: 'left', color: 'ci:primary', x: 430, y: 66, w: 600, slot: 'headline', name: 'Überschrift' }));
    [[50, 220, -2.5, 'photo'], [560, 200, 2, 'photo2'], [50, 720, 2, 'photo3'], [560, 700, -2, 'photo4']].forEach(([x, y, rot, sl], i) => out.push(mk('rect', { x, y, w: 470, h: 470, fill: '#ffffff', rot, name: 'Rahmen', sh: { x: 0, y: 10, b: 24, c: '#000000', a: .2 } }), photo({ slot: sl, x: x + 16, y: y + 16, w: 438, h: 438, rot, name: 'Foto ' + (i + 1) })));
    out.push(texEl('spritzer', { color: 'ci:accent', seed: 3, x: 420, y: 560, w: 240, h: 240, name: 'Farbspritzer' }), logoEl('ci:logo', 60, 1250, 60, 280), slashEl(900, 1262, 120, 30, AC)); return { bg: 'ci:light' };
  },
  ergebnis_tabelle: ({ T, out, sky, AC, M }) => {
    out.push(sky(.38), T({ fitOne: true, text: sv('headline', 'Ergebnisse'), font: M, size: 130, upper: true, color: AC, x: 40, y: 70, w: 1000, slot: 'headline', name: 'Überschrift', sh: { x: 0, y: 6, b: 12, c: '#000000', a: .22 } }), T({ text: sv('sub', 'Landesmeisterschaft Kutterrudern 2027'), font: M, size: 44, upper: true, x: 60, y: 235, w: 960, slot: 'sub', name: 'Unterzeile' }));
    const MED = ['#E2AE24', '#B9C0C8', '#C98A4B'];
    lines(sv('points', '1 | LSC Leipzig I | 4:12,3\n2 | SV Dresden | 4:15,8\n3 | LSC Leipzig II | 4:20,1\n4 | SC Chemnitz | 4:24,9\n5 | Wassersport Riesa | 4:31,0'), 6).forEach((r, i) => { const [a, b, c] = cells(r), y = 380 + i * 128, g = uid(); out.push(mk('rect', { x: 60, y, w: 960, h: 108, r: 54, fill: '#ffffff', op: .95, gid: g, name: 'Zeile', sh: { x: 0, y: 5, b: 16, c: '#000000', a: .12 } }), mk('ellipse', { x: 74, y: y + 12, w: 84, h: 84, fill: MED[i] || 'ci:primary', gid: g, name: 'Platz-Kreis' }), T({ text: a, font: 'Anton', size: 50, color: '#ffffff', align: 'center', x: 74, y: y + 22, w: 84, gid: g, name: 'Platz' }), T({ text: b || '', font: 'Archivo Black', size: 38, upper: true, align: 'left', x: 190, y: y + 33, w: 560, gid: g, name: 'Team' }), T({ text: c || '', font: 'Anton', size: 44, align: 'right', color: 'ci:primary', x: 740, y: y + 28, w: 250, gid: g, name: 'Zeit' })); });
    out.push(logoEl('ci:logo', 60, 1240, 70, 300), slashEl(900, 1258, 120, 30, '#F26A2E'));
  },
  glueckwunsch: ({ T, out, AC }) => {
    const rnd = prng(12), pal = PAL(); for (let i = 0; i < 46; i++) { const x = rnd() * 1060, y = rnd() * 1330, s = 12 + rnd() * 18; out.push(rnd() < .6 ? mk('rect', { x, y, w: s * .5, h: s * 1.3, r: 2, fill: pal[i % pal.length], rot: r1(rnd() * 180), name: 'Konfetti' }) : mk('ellipse', { x, y, w: s * .7, h: s * .7, fill: pal[i % pal.length], name: 'Konfetti' })); }
    out.push(...ringPhoto(540, 520, 640, AC, 'photo'), ...stickerEls('medal', .9).map(e => { e.x += 760; e.y += 190; return e; }));
    out.push(T({ text: sv('headline', 'Herzlichen Glückwunsch!'), font: 'Permanent Marker', size: 96, upper: true, color: '#ffffff', lh: 1.02, x: 60, y: 880, w: 960, slot: 'headline', name: 'Überschrift', sh: { x: 0, y: 5, b: 12, c: '#000000', a: .3 } }), T({ text: sv('sub', 'zum Landesmeistertitel im Kutterrudern'), font: 'Montserrat', size: 42, weight: 700, color: AC, x: 60, y: 1110, w: 960, slot: 'sub', name: 'Unterzeile' }), logoEl('ci:logoLight', 0, 1230, 70, 300)); const lg = out[out.length - 1]; lg.x = (1080 - lg.w) / 2; return { bg: 'ci:primary' };
  },
  zitat_foto: ({ T, out, AC }) => {
    out.push(Object.assign(photo({ x: 0, y: 0, w: 1080, h: 1080, fx: { b: 85 } }), { full: true }), Object.assign(mk('rect', { x: 0, y: 0, w: 1080, h: 1080, fill: '#000000', op: .45, name: 'Abdunkeln' }), { full: true }));
    out.push(T({ text: '„', font: 'Permanent Marker', size: 380, color: AC, lh: .8, align: 'left', x: 60, y: 40, w: 300, name: 'Anführungszeichen' }), T({ text: sv('quote', 'Wer einmal im Kutter saß, will nicht mehr an Land.'), font: 'Permanent Marker', size: 76, upper: true, color: '#ffffff', lh: 1.1, x: 90, y: 330, w: 900, slot: 'quote', name: 'Zitat' }), T({ text: sv('author', 'Lena, 14, Steuerfrau'), font: 'Montserrat', size: 38, weight: 800, color: AC, x: 90, y: 800, w: 900, slot: 'author', name: 'Autor' }), logoEl('ci:logoLight', 0, 950, 64, 280)); const lg = out[out.length - 1]; lg.x = (1080 - lg.w) / 2; return { bg: '#111111' };
  },
  flaggen_gruss: ({ T, out, AC }) => {
    out.push(texEl('aquarell', { color: 'ci:secondary', top: .55, seed: 8, x: 0, y: 0, w: 1080, h: 1080, name: 'Aquarell-Himmel' }));
    const word = String(sv('brand1', 'AHOI')).slice(0, 10); const fl = flagLine(word, 1080); const xs = fl.map(e => e.x), x0 = Math.min(...xs), x1 = Math.max(...fl.map(e => e.x + e.w)); fl.forEach(e => { e.x += (1080 - (x1 - x0)) / 2 - x0; e.y += 160; }); out.push(...fl);
    out.push(T({ text: sv('headline', word.toUpperCase()), font: 'Permanent Marker', size: 160, upper: true, color: AC, x: 40, y: 520, w: 1000, slot: 'headline', name: 'Wort', sh: { x: 0, y: 6, b: 12, c: '#000000', a: .22 } }), T({ text: sv('sub', 'in Signalflaggen – kannst du es lesen?'), font: 'Permanent Marker', size: 44, upper: true, x: 80, y: 730, w: 920, slot: 'sub', name: 'Unterzeile' }), logoEl('ci:logo', 0, 930, 80, 320)); const lg = out[out.length - 1]; lg.x = (1080 - lg.w) / 2;
  },
  frage_story: ({ T, out, sky, AC, M }) => {
    out.push(sky(.55, { h: 1920 }), T({ text: sv('label', 'Frage an euch'), font: M, size: 110, upper: true, color: AC, x: 60, y: 260, w: 960, rot: -3, slot: 'label', name: 'Überschrift', sh: { x: 0, y: 6, b: 12, c: '#000000', a: .22 } }));
    const g = uid(); out.push(mk('rect', { x: 90, y: 560, w: 900, h: 640, r: 60, fill: '#ffffff', gid: g, name: 'Karte', sh: { x: 0, y: 14, b: 40, c: '#000000', a: .18 } }), T({ text: sv('quote', 'Was war euer schönster Moment am See?'), font: 'Archivo Black', size: 70, upper: true, lh: 1.12, x: 150, y: 680, w: 780, gid: g, slot: 'quote', name: 'Frage' }));
    out.push(T({ text: 'Antwort in die Box', font: M, size: 54, upper: true, x: 60, y: 1300, w: 700, name: 'Hinweis' }), arrowEl(740, 1290, 220, 150, AC, 12), logoEl('ci:logo', 0, 1760, 80, 320)); const lg = out[out.length - 1]; lg.x = (1080 - lg.w) / 2;
  },
  reel_cover: ({ T, out, AC }) => {
    out.push(Object.assign(photo({ x: 0, y: 0, w: 1080, h: 1920 }), { full: true }), Object.assign(mk('rect', { x: 0, y: 960, w: 1080, h: 960, fill: '#000000', grad: { type: 'linear', angle: 90, c1: '#000000', a1: 0, c2: '#000000', a2: .85 }, name: 'Verlauf' }), { band: 'bottom' }));
    out.push(...tiltLabel(sv('label', 'Neues Reel'), 70, 1180, 380, 90, { size: 52, font: 'Anton', weight: 400, upper: true, slot: 'label' }), T({ text: sv('headline', '24 Stunden im Kutter'), font: 'Permanent Marker', size: 140, upper: true, color: '#ffffff', align: 'left', lh: 1, x: 70, y: 1320, w: 940, slot: 'headline', name: 'Überschrift' }), slashEl(70, 1720, 140, 36, AC), logoEl('ci:logoLight', 0, 100, 80, 300)); const lg = out[out.length - 1]; lg.x = 1080 - 70 - lg.w; return { bg: '#111111' };
  },
  event_poster: ({ T, out, AC, M, url }) => {
    out.push(photo({ x: 0, y: 0, w: 1080, h: 620, name: 'Foto' }), Object.assign(texEl('papier', { color: '#ffffff', seed: 2, x: 0, y: 560, w: 1080, h: 790, name: 'Papier' }), {}), mk('wave', { x: 0, y: 540, w: 1080, h: 110, fill: '#ffffff', amp: .35, n: 2, name: 'Welle' }));
    const g = uid(); out.push(mk('rect', { x: 70, y: 470, w: 230, h: 230, r: 24, fill: AC, rot: -4, gid: g, name: 'Datumsblock', sh: { x: 0, y: 10, b: 24, c: '#000000', a: .25 } }), T({ text: sv('day', '13'), font: 'Anton', size: 130, color: '#ffffff', lh: 1, x: 70, y: 490, w: 230, rot: -4, gid: g, slot: 'day', name: 'Tag' }), T({ text: sv('month', 'Sept'), font: 'Montserrat', size: 44, weight: 800, upper: true, color: '#ffffff', x: 70, y: 630, w: 230, rot: -4, gid: g, slot: 'month', name: 'Monat' }));
    out.push(T({ text: sv('headline', 'Tag der offenen Tür'), font: M, size: 96, upper: true, align: 'left', lh: 1.02, x: 340, y: 660, w: 690, slot: 'headline', name: 'Überschrift', color: 'ci:primary' }), T({ text: sv('sub', 'Probetraining, Kutterfahrten und Grillen für die ganze Familie'), font: 'Montserrat', size: 36, weight: 600, align: 'left', lh: 1.3, x: 70, y: 900, w: 640, slot: 'sub', name: 'Unterzeile' }));
    lines(sv('points', 'Ab 10 Uhr\nHafen am See'), 2).forEach((r, i) => out.push(...checkEl(70, 1080 + i * 80, 56, AC), T({ text: r, font: 'Archivo Black', size: 36, upper: true, align: 'left', x: 150, y: 1090 + i * 80, w: 560, name: 'Info' })));
    out.push(...qrSet(url, 790, 960, 220, { bracket: AC }), logoEl('ci:logo', 790, 1230, 70, 250));
  },
  yt_nummer: ({ T, out, AC }) => {
    out.push(photo({ x: 560, y: 0, w: 720, h: 720, name: 'Foto' }), mk('rect', { x: 520, y: 0, w: 300, h: 720, fill: 'ci:dark', grad: { type: 'linear', angle: 0, c1: '#141414', a1: 1, c2: '#141414', a2: 0 }, name: 'Verlauf' }));
    out.push(T({ fitOne: true, text: sv('number', '#5'), font: 'Anton', size: 300, color: AC, lh: 1, align: 'left', x: 60, y: 40, w: 520, slot: 'number', name: 'Nummer', sh: { x: 0, y: 8, b: 20, c: '#000000', a: .4 } }), T({ text: sv('headline', 'Der Webeleinstek'), font: 'Permanent Marker', size: 84, upper: true, color: '#ffffff', align: 'left', lh: 1.02, x: 60, y: 390, w: 520, slot: 'headline', name: 'Überschrift' }), arrowEl(470, 250, 170, 110, AC, 12), logoEl('ci:logoLight', 60, 630, 56, 260)); return { bg: 'ci:dark' };
  }
});

/* ===== Startbildschirm ===== */
const HOME_TILES = [
  ['cr', 'Post aus Stichpunkten', 'Texte, Hashtags und Designs in einem Rutsch', '<path d="M4 20l9-9M14 4l1 2.5 2.5 1-2.5 1L14 11l-1-2.5L10.5 7.5 13 6.5z"/>'],
  ['cr:serie', 'Grafiken aus Fotos', 'Ohne Text – jedes Foto eine Grafik', '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 8"/>'],
  ['cr:show', 'Karussell & Diashow', 'Fotos und Clips hintereinander, auch als Video', '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M19 8v8M22 10v4"/>'],
  ['cr:plan', 'Wochenplan', 'Termine rein – Posts mit Datum raus', '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'],
  ['tpl', 'Vorlage aussuchen', 'Über 40 Vorlagen in deinem Stil', '<rect x="3" y="3" width="8" height="10" rx="2"/><rect x="13" y="3" width="8" height="6" rx="2"/><rect x="13" y="11" width="8" height="10" rx="2"/><rect x="3" y="15" width="8" height="6" rx="2"/>'],
  ['druck', 'Drucksachen', 'Flyer, Plakat, Banner, Visitenkarte', '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/>'],
  ['add', 'Elemente & Sticker', 'Icons, Sticker, Flaggen, Deko', '<circle cx="7.5" cy="7.5" r="4"/><rect x="13" y="3.5" width="8" height="8" rx="2"/><path d="M7.5 13l4.5 8h-9z"/><path d="M17 14v7M13.5 17.5h7"/>'],
  ['lib', 'Fotobibliothek', 'Eure Fotos und Clips mit Schlagworten', '<rect x="3" y="5" width="18" height="15" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 17-5-5-9 8M7 2h10"/>'],
  ['blank', 'Leeres Design', 'Mit weißer Fläche neu anfangen', '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M12 9v6M9 12h6"/>'],
  ['prj', 'Projekt öffnen', 'Gespeicherte Designs weiterbearbeiten', '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>']
];
const FUNCS = [['Exportieren (PNG, PDF, Canva)', 'exp'], ['Video / Diashow exportieren', 'video'], ['Druckdaten mit Beschnitt', 'druck'], ['CI: Farben, Schriften, Logo', 'ci'], ['Farben aus Datei entnehmen', 'col'], ['Vektorisieren', 'vec'], ['Ebenen', 'lay'], ['KI-Texte & SEO', 'ki'], ['Gemini-Schlüssel eintragen', 'cr'], ['Neu würfeln', 'remix'], ['Andere Vorlage', 'other'], ['Tastenkürzel', 'keys']];
function renderHome(box) {
  const p = prof();
  box.innerHTML = `<h2>Ahoi${p.short && p.short !== NEWNAME ? ', ' + esc(p.short) : ''}!</h2><p class="hint">Was möchtest du heute gestalten?</p>
  <div class="hsearch"><input type="search" id="homeQ" placeholder="Suchen: Vorlage, Element, Funktion …" autocomplete="off"></div><div id="homeRes"></div>
  <div class="htiles">${HOME_TILES.map(([k, t, d, ic]) => `<button class="htile" data-home="${k}"><svg viewBox="0 0 24 24">${ic}</svg><b>${t}</b><span>${d}</span></button>`).join('')}</div>${topHTML()}
  <h3>Gut zu wissen</h3><ul class="htips"><li>Element anklicken → direkt darüber erscheint die Leiste für Ebenen, Duplizieren und Löschen.</li><li><b>Neu würfeln</b> oben rechts auf der Arbeitsfläche mischt Farben, Muster und Anordnung.</li><li>Mehrere Fotos auf die Arbeitsfläche ziehen = je Foto eine Seite im gleichen Design.</li><li>Taste <kbd>?</kbd> zeigt alle Tastenkürzel.</li></ul>`;
}
function homeSearch(q) {
  const r = $('#homeRes'); if (!r) return; q = q.trim().toLowerCase(); if (q.length < 2) { r.innerHTML = ''; return; }
  const tp = TPLS.filter(t => t[1].toLowerCase().includes(q)).slice(0, 8).map(t => `<button class="hres" data-hk="tpl:${t[0]}"><i>Vorlage</i>${esc(t[1])}</button>`);
  const elx = [...ADD.flatMap(([g, l]) => l.map(t => [t[0], t[1], 'add'])), ...XADD.flatMap(([g, l]) => l.map(t => [t[0], t[1], 'xadd']))].filter(t => t[1].toLowerCase().includes(q)).slice(0, 8).map(t => `<button class="hres" data-hk="${t[2]}:${t[0]}"><i>Element</i>${esc(t[1])}</button>`);
  const fn = FUNCS.filter(f => f[0].toLowerCase().includes(q)).map(f => `<button class="hres" data-hk="fn:${f[1]}"><i>Funktion</i>${esc(f[0])}</button>`);
  r.innerHTML = [...tp, ...elx, ...fn].join('') || '<p class="hint">Nichts gefunden.</p>';
}
side.addEventListener('input', e => { if (e.target.id === 'homeQ') homeSearch(e.target.value); });
side.addEventListener('click', e => {
  if (S.tab !== 'home') return; const b = e.target.closest('[data-home],[data-hk]'); if (!b) return;
  const k = b.dataset.home;
  if (k) {
    if (k.startsWith('cr')) { const m = k.split(':')[1]; if (m === 'plan') CR.mode = 'plan'; else { CR.mode = 'single'; if (m === 'serie') { CR.out = 'serie'; CR.noText = true; } else if (m === 'show') CR.out = 'show'; else { CR.out = 'var'; CR.noText = false; } } return gotoTab('cr'); }
    if (k === 'blank') { page().els = []; page().bg = '#ffffff'; S.sel = []; renderAll(); commit(); toast('Leere Fläche – füge links Elemente hinzu'); return gotoTab('add'); }
    return gotoTab(k);
  }
  const [t, v] = b.dataset.hk.split(/:(.*)/);
  if (t === 'tpl') { applyTpl(v); toast('Vorlage übernommen'); }
  if (t === 'add' || t === 'xadd') { gotoTab('add'); setTimeout(() => side.querySelector(`[data-${t === 'add' ? 'add' : 'xadd'}="${CSS.escape(v)}"]`)?.click(), 30); }
  if (t === 'fn') { if (v === 'exp') $('#expBtn').click(); else if (v === 'video') videoDialog(S.doc); else if (v === 'remix') remixPage(); else if (v === 'other') otherTpl(); else if (v === 'keys') keyHelp(); else gotoTab(v); }
});
function keyHelp() {
  const m = document.createElement('div'); m.className = 'modal';
  const K = [['Strg + Z / Strg + Y', 'Rückgängig / Wiederholen'], ['Strg + C / Strg + V', 'Kopieren / Einfügen'], ['Strg + D', 'Duplizieren'], ['Strg + G', 'Gruppieren'], ['Entf', 'Löschen'], ['Pfeiltasten', 'Verschieben (mit Umschalt: 10er Schritte)'], ['Umschalt + Klick', 'Mehrere auswählen'], ['Doppelklick auf Text', 'Text bearbeiten'], ['Leertaste + Ziehen', 'Arbeitsfläche verschieben'], ['?', 'Diese Hilfe']];
  m.innerHTML = `<div class="mbox"><h2>Tastenkürzel</h2><table class="keys">${K.map(([a, b]) => `<tr><td><kbd>${a}</kbd></td><td>${b}</td></tr>`).join('')}</table><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn pri">Alles klar</button></div></div>`;
  m.addEventListener('click', e => { if (e.target === m || e.target.closest('button')) m.remove(); }); document.body.appendChild(m);
}
window.addEventListener('keydown', e => { if (e.key === '?' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '') && !document.activeElement?.isContentEditable) { e.preventDefault(); keyHelp(); } });

/* ===== Homepage-Paket für WordPress ===== */
const wpCfg = () => { try { return JSON.parse(localStorage.getItem('oeffi-wp')) || {}; } catch (e) { return {}; } };
const escA = s => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
function htmlToBlocks(html, imgs = []) {
  const box = sanitizeHTML(String(html || '')), out = []; let pCount = 0, placed = false;
  const imgBlock = im => `<!-- wp:image {${im.id ? `"id":${im.id},` : ''}"sizeSlug":"large","linkDestination":"none"} -->\n<figure class="wp-block-image size-large"><img src="${escA(im.url)}" alt="${escA(im.alt)}"${im.id ? ` class="wp-image-${im.id}"` : ''}/></figure>\n<!-- /wp:image -->`;
  const gallery = list => list.length === 1 ? imgBlock(list[0]) : `<!-- wp:gallery {"linkTo":"none"} -->\n<figure class="wp-block-gallery has-nested-images columns-default is-cropped">${list.map(imgBlock).join('\n')}</figure>\n<!-- /wp:gallery -->`;
  const para = h => `<!-- wp:paragraph -->\n<p>${h}</p>\n<!-- /wp:paragraph -->`;
  for (const n of [...box.childNodes]) {
    if (n.nodeType === 3) { const t = n.textContent.trim(); if (t) out.push(para(esc(t))); continue; }
    if (n.nodeType !== 1) continue; const tag = n.tagName.toLowerCase(), inner = n.innerHTML.trim(); if (!inner) continue;
    if (tag === 'p') { out.push(para(inner)); pCount++; if (pCount === 2 && imgs.length && !placed) { out.push(gallery(imgs)); placed = true; } }
    else if (/^h[1-6]$/.test(tag)) { const lv = Math.max(2, Math.min(4, +tag[1])); out.push(`<!-- wp:heading${lv !== 2 ? ` {"level":${lv}}` : ''} -->\n<h${lv} class="wp-block-heading">${inner}</h${lv}>\n<!-- /wp:heading -->`); }
    else if (tag === 'ul' || tag === 'ol') { const li = [...n.querySelectorAll(':scope > li')].map(l => `<!-- wp:list-item -->\n<li>${l.innerHTML.trim()}</li>\n<!-- /wp:list-item -->`).join('\n'); out.push(`<!-- wp:list${tag === 'ol' ? ' {"ordered":true}' : ''} -->\n<${tag} class="wp-block-list">${li}</${tag}>\n<!-- /wp:list -->`); }
    else if (tag === 'blockquote') { out.push(`<!-- wp:quote -->\n<blockquote class="wp-block-quote">${para(n.textContent.trim().replace(/[<&]/g, c => c === '<' ? '&lt;' : '&amp;'))}</blockquote>\n<!-- /wp:quote -->`); }
    else out.push(`<!-- wp:html -->\n${n.outerHTML}\n<!-- /wp:html -->`);
  }
  if (imgs.length && !placed) out.push(gallery(imgs));
  return out.join('\n\n');
}
async function wpImages(a, heroDoc) {
  const slug = slugify(a.seo?.slug || a.homepage?.titel || 'beitrag').slice(0, 60) || 'beitrag', alt = (a.seo?.alt_text || a.homepage?.titel || prof().short || '').slice(0, 125);
  const out = [];
  if (heroDoc) { const c = await renderCanvas({ doc: heroDoc, pg: 0, scale: Math.min(1, 1600 / heroDoc.w), opaque: true }); out.push({ name: `${slug}-beitragsbild.jpg`, blob: await toBlob(c, 'image/jpeg', .86), alt, hero: true }); }
  const ph = (CR._photos || CR.photos || []).filter(id => IMG[id]).slice(0, 12);
  for (let i = 0; i < ph.length; i++) { try { const d = await downscale(IMG[ph[i]].src, 1600, 'image/jpeg', .82); out.push({ name: `${slug}-${i + 1}.jpg`, blob: d.blob, alt: ph.length > 1 ? `${alt} – Bild ${i + 1}` : alt }); } catch (e) { } }
  return { slug, imgs: out };
}
function heroVariant() { return CR.variants.find(v => v.fmt === 'web') || CR.variants.find(v => v.fmt === 'hero') || CR.variants.find(v => v.fmt === 'fb') || null; }
function wpInfo(a, files) {
  const s = a.seo || {}, h = a.homepage || {};
  return `WORDPRESS-PAKET – ${prof().name || prof().short}
==================================================

TITEL
${h.titel || ''}

TITELFORM (Slug)
${s.slug || ''}

TEXTAUSZUG (Feld „Textauszug“ rechts im Beitrag)
${$('#crEx')?.value ?? h.teaser ?? ''}

SEO (Yoast / Rank Math)
Fokus-Keyword:     ${s.fokus_keyword || ''}
SEO-Titel:         ${$('#crTitle')?.value ?? s.seo_titel ?? ''}
Meta-Beschreibung: ${$('#crMeta')?.value ?? s.meta_beschreibung ?? ''}
Schlagwörter:      ${(s.keywords || []).join(', ')}

BILDER UND ALT-TEXTE
${files.map(f => `${f.name}${f.hero ? '  (Beitragsbild)' : ''}\n  Alt-Text: ${f.alt}`).join('\n')}

SO GEHT'S
1. WordPress → Beiträge → Erstellen.
2. Oben rechts ⋮ → „Code-Editor“ → Inhalt von artikel-bloecke.txt einfügen → „Code-Editor verlassen“.
3. Bilder: Mediathek → Datei hochladen, Alt-Text aus dieser Liste eintragen. Danach im Beitrag den Platz der Galerie mit „Bild“ oder „Galerie“ füllen.
4. Rechts „Beitragsbild festlegen“ → *-beitragsbild.jpg.
5. Titel, Titelform, Textauszug und SEO-Felder von oben übernehmen.
6. Vorschau ansehen → Veröffentlichen.
`;
}
async function wpZip(a, btn) {
  const t0 = btn.textContent; btn.disabled = true; btn.textContent = 'Erstelle …'; await tick();
  try {
    const hv = heroVariant(), { slug, imgs } = await wpImages(a, hv || S.doc);
    const blocks = htmlToBlocks(a.homepage?.html || '', imgs.filter(f => !f.hero).map(f => ({ url: f.name, alt: f.alt })));
    const files = [];
    for (const f of imgs) files.push({ name: f.name, data: await blobBytes(f.blob) });
    files.push({ name: 'artikel-bloecke.txt', data: blocks }, { name: 'seo-und-anleitung.txt', data: wpInfo(a, imgs).replace(/\n/g, '\r\n') },
      { name: 'vorschau.html', data: `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><title>${esc(a.homepage?.titel || '')}</title><meta name="description" content="${escA(a.seo?.meta_beschreibung || '')}"><style>body{font:17px/1.6 system-ui,sans-serif;max-width:760px;margin:40px auto;padding:0 16px}img{max-width:100%;height:auto;border-radius:8px}figure{margin:1.5em 0}.wp-block-gallery{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px}</style></head><body>${imgs[0]?.hero ? `<img src="${escA(imgs[0].name)}" alt="${escA(imgs[0].alt)}">` : ''}<h1>${esc(a.homepage?.titel || '')}</h1>${blocks.replace(/<!--[\s\S]*?-->/g, '')}</body></html>` });
    await saveFile(`${slug}_wordpress.zip`, OeffiPptx.zip(files)); toast('WordPress-Paket fertig – Anleitung steckt in seo-und-anleitung.txt', 5000);
  } catch (e) { console.error(e); toast('Paket fehlgeschlagen: ' + (e.message || e)); }
  btn.disabled = false; btn.textContent = t0;
}
async function wpFetch(cfg, path, opts = {}) {
  const base = cfg.url.replace(/\/+$/, ''), auth = 'Basic ' + btoa(unescape(encodeURIComponent(cfg.user + ':' + cfg.pass.replace(/\s+/g, ''))));
  let r; try { r = await fetch(base + '/wp-json/wp/v2/' + path, { ...opts, headers: { Authorization: auth, ...(opts.headers || {}) } }); }
  catch (e) { throw new Error('Keine Verbindung zu WordPress. Innerhalb von Claude ist das gesperrt – das direkte Senden klappt in der GitHub-Version. Sonst: Adresse prüfen.'); }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(r.status === 401 || r.status === 403 ? 'WordPress hat die Anmeldung abgelehnt – Benutzername und Anwendungspasswort prüfen.' : (j.message || 'WordPress-Fehler ' + r.status));
  return j;
}
async function wpSend(a, btn) {
  const cfg = wpCfg(); if (!cfg.url || !cfg.user || !cfg.pass) { toast('Erst unten WordPress-Adresse, Benutzer und Anwendungspasswort eintragen'); return; }
  const t0 = btn.textContent, say = s => { btn.textContent = s; }; btn.disabled = true;
  try {
    say('Bilder …'); const hv = heroVariant(), { slug, imgs } = await wpImages(a, hv || S.doc), up = [];
    for (const [i, f] of imgs.entries()) {
      say(`Bild ${i + 1}/${imgs.length} …`);
      const m = await wpFetch(cfg, 'media', { method: 'POST', headers: { 'Content-Disposition': `attachment; filename="${f.name}"`, 'Content-Type': 'image/jpeg' }, body: f.blob });
      try { await wpFetch(cfg, 'media/' + m.id, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ alt_text: f.alt }) }); } catch (e) { }
      up.push({ ...f, id: m.id, url: m.source_url });
    }
    say('Schlagwörter …'); const tagIds = [];
    for (const kw of (a.seo?.keywords || []).slice(0, 6)) { try { const ex = await wpFetch(cfg, 'tags?search=' + encodeURIComponent(kw)); const hit = ex.find(t => t.name.toLowerCase() === kw.toLowerCase()); tagIds.push(hit ? hit.id : (await wpFetch(cfg, 'tags', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: kw }) })).id); } catch (e) { } }
    say('Entwurf …'); const hero = up.find(f => f.hero);
    const post = await wpFetch(cfg, 'posts', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: a.homepage?.titel || '', content: htmlToBlocks(a.homepage?.html || '', up.filter(f => !f.hero)), excerpt: $('#crEx')?.value ?? a.homepage?.teaser ?? '', slug, status: 'draft', featured_media: hero ? hero.id : undefined, tags: tagIds }) });
    const edit = cfg.url.replace(/\/+$/, '') + `/wp-admin/post.php?post=${post.id}&action=edit`;
    $('#wpMsg') && ($('#wpMsg').innerHTML = `Entwurf angelegt ✓ <a href="${escA(edit)}" target="_blank" rel="noopener">Im WordPress öffnen</a> – SEO-Titel und Meta-Beschreibung noch ins SEO-Feld kopieren.`);
    toast('Entwurf in WordPress angelegt', 4000);
  } catch (e) { $('#wpMsg') && ($('#wpMsg').textContent = e.message || String(e)); toast(e.message || 'Senden fehlgeschlagen', 6000); }
  btn.disabled = false; btn.textContent = t0;
}
function wpCardHTML() {
  const c = wpCfg();
  return `<div class="card wpcard"><h4>Homepage / WordPress</h4><p class="hint" style="margin:0 0 6px">Fertiges Paket: Artikel als WordPress-Blöcke, Beitragsbild aus dem Homepage-Design, Fotos in Web-Größe mit Alt-Texten, SEO-Felder und Anleitung.</p>
   <div class="row" style="flex-wrap:wrap"><button class="btn sm pri" id="wpZip">WordPress-Paket (ZIP)</button><button class="btn sm" id="wpCopy">Block-Code kopieren</button>${c.url && c.user && c.pass ? '<button class="btn sm" id="wpSend">Als Entwurf senden</button>' : ''}</div><div id="wpMsg" class="hint"></div>
   <details class="sec" style="margin-top:10px"><summary>Direkt an WordPress senden${c.url ? ' · ' + esc(c.url.replace(/^https?:\/\//, '')) : ''}</summary><div class="secb">
    <p class="hint">Legt den Beitrag als <b>Entwurf</b> an – veröffentlicht wird erst, wenn du in WordPress auf „Veröffentlichen“ klickst. Das Anwendungspasswort erstellst du in WordPress unter Benutzer → Profil → „Anwendungspasswörter“. Es bleibt nur in diesem Browser gespeichert. Funktioniert in der GitHub-Version, nicht innerhalb von Claude.</p>
    <div class="fld"><label>Website</label><input type="text" id="wpUrl" value="${escA(c.url || (prof().web ? 'https://' + prof().web.replace(/^https?:\/\//, '') : ''))}" placeholder="https://lsc-leipzig.de"></div>
    <div class="g2"><div><label>Benutzername</label><input type="text" id="wpUser" value="${escA(c.user || '')}" autocomplete="off"></div><div><label>Anwendungspasswort</label><input type="password" id="wpPass" value="${escA(c.pass || '')}" autocomplete="off" placeholder="xxxx xxxx xxxx xxxx"></div></div>
    <div class="row"><button class="btn sm" id="wpSave">Speichern</button>${c.url ? '<button class="btn sm" id="wpTest">Verbindung testen</button><button class="btn sm danger" id="wpDel">Entfernen</button>' : ''}</div></div></details></div>`;
}
side.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b || !/^wp/.test(b.id)) return;
  const a = S.tab === 'cr' ? CR.texts : S.ai; if (!a && !['wpSave', 'wpDel', 'wpTest'].includes(b.id)) return;
  if (b.id === 'wpZip') wpZip(a, b);
  if (b.id === 'wpCopy') copyText(htmlToBlocks(a.homepage?.html || ''), b);
  if (b.id === 'wpSend') wpSend(a, b);
  if (b.id === 'wpSave') { const url = $('#wpUrl').value.trim(), user = $('#wpUser').value.trim(), pass = $('#wpPass').value.trim(); localStorage.setItem('oeffi-wp', JSON.stringify({ url: url && !/^https?:\/\//.test(url) ? 'https://' + url : url, user, pass })); toast('WordPress-Zugang gespeichert (nur in diesem Browser)'); renderSide(); }
  if (b.id === 'wpDel') { localStorage.removeItem('oeffi-wp'); renderSide(); }
  if (b.id === 'wpTest') { const m = $('#wpMsg'); m.textContent = 'Teste …'; try { const me = await wpFetch(wpCfg(), 'users/me?context=edit'); m.textContent = `Verbunden ✓ als ${me.name || me.slug}`; } catch (err) { m.textContent = err.message; } }
});

/* ===== Postingplan als Kalender (.ics) ===== */
const icsEsc = s => String(s || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
function icsFold(line) { const enc = new TextEncoder(); let out = '', cur = '', n = 0; for (const ch of line) { const b = enc.encode(ch).length; if (n + b > 73) { out += cur + '\r\n '; cur = ''; n = 1; } cur += ch; n += b; } return out + cur; }
const icsDT = (d, hh, mm) => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}T${String(hh).padStart(2, '0')}${String(mm).padStart(2, '0')}00`;
function planICS() {
  const [hh, mm] = (PLAN.time || '18:00').split(':').map(Number), stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, ''), p = prof();
  const ev = PLAN.items.map((v, i) => {
    const end = new Date(v.when); end.setHours(hh, mm + 15);
    return ['BEGIN:VEVENT', `UID:oeffikoje-${stamp}-${i}@oeffikoje`, `DTSTAMP:${stamp}`, `DTSTART:${icsDT(v.when, hh, mm)}`, `DTEND:${icsDT(end, end.getHours(), end.getMinutes())}`,
      `SUMMARY:${icsEsc(`Posten: ${v.typ}${v.ev ? ' – ' + v.ev.title : ''} (${CR_FMTS.find(f => f[0] === v.fmt)?.[1] || v.fmt})`)}`,
      `DESCRIPTION:${icsEsc(`Datei: ${planName(v)}.png\n\n${v.text}`)}`, `CATEGORIES:${icsEsc(p.short || 'Öffikoje')}`,
      'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${icsEsc('Jetzt posten: ' + (v.ev ? v.ev.title : v.typ))}`, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT'].map(icsFold).join('\r\n');
  });
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Oeffikoje//Postingplan//DE', 'CALSCALE:GREGORIAN', `X-WR-CALNAME:${icsEsc('Postingplan ' + (p.short || ''))}`, ...ev, 'END:VCALENDAR'].join('\r\n') + '\r\n';
}
side.addEventListener('click', e => { const b = e.target.closest('#plIcs'); if (!b) return; if (!PLAN.items.length) return; saveFile(slugify(prof().short || 'oeffikoje') + '_postingplan.ics', new Blob([planICS()], { type: 'text/calendar' })); toast('Kalenderdatei fertig – öffnen, dann landen die Termine im Kalender', 5000); });
side.addEventListener('change', e => { if (e.target.id === 'plTime') PLAN.time = e.target.value || '18:00'; });

/* ===== Lesbarkeit: Kontrast und Mindestgröße automatisch sichern ===== */
const hexRGB = h => { h = String(h || '').replace('#', ''); if (h.length === 3) h = h.replace(/./g, c => c + c); const n = parseInt(h.slice(0, 6), 16); return isNaN(n) ? null : [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const lumRGB = ([r, g, b]) => { const f = v => (v /= 255) <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
const contrastL = (a, b) => (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
const MARKER_FONTS = /Permanent Marker|Rubik Dirt|Caveat/;
const fontOf = el => el.font === 'ci:head' ? prof().fontHead : el.font === 'ci:body' ? prof().fontBody : el.font || prof().fontBody;
const LESBAR = { on: (() => { try { return localStorage.getItem('oeffi-lesbar') !== '0'; } catch (e) { return true; } })() };
async function readabilityPass(doc, opts = {}) {
  let fixed = 0; const short = Math.min(doc.w, doc.h);
  for (let pi = 0; pi < doc.pages.length; pi++) {
    const pg = doc.pages[pi], texts = pg.els.filter(e => e.type === 'text' && !e.hidden && String(e.text || '').trim()); if (!texts.length) continue;
    /* 1. Mindestgröße – Pinselschriften brauchen mehr */
    for (const t of texts) { const mk2 = MARKER_FONTS.test(fontOf(t)), min = doc.print ? (mk2 ? 3.2 : 2.5) * PXMM : short * (mk2 ? .03 : .021); if (t.size < min && !t.fitOne && !t.gid && !t.hl && !(t.ls > 0)) { t.size = r1(min); if (t.size0 != null) t.size0 = t.size; fit(t); fixed++; } }
    /* 2. Kontrast gegen das, was wirklich darunter liegt */
    const sc = Math.min(.4, 480 / Math.max(doc.w, doc.h)); let cv, data;
    try { cv = await renderCanvas({ doc: { ...doc, print: null, pages: [{ ...pg, els: pg.els.filter(e => e.type !== 'text').map(e => e.type === 'image' && !e.img && !e.tex ? { ...e, type: 'rect', fill: '#6E7378', r: 0 } : e) }] }, pg: 0, scale: sc, opaque: true }); data = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height); } catch (e) { continue; }
    for (const t of texts) {
      if (t.color == null) continue; const fg = hexRGB(col(t.color)); if (!fg) continue; const lf = lumRGB(fg);
      if (t.hl && (t.hl.a ?? 1) > .6) { const hb = hexRGB(col(t.hl.c)); if (hb && contrastL(lf, lumRGB(hb)) < 3) { t.color = lumRGB(hb) > .35 ? '#141414' : '#ffffff'; fixed++; } continue; }
      const x0 = Math.max(0, Math.floor(t.x * sc)), y0 = Math.max(0, Math.floor(t.y * sc)), x1 = Math.min(cv.width, Math.ceil((t.x + t.w) * sc)), y1 = Math.min(cv.height, Math.ceil((t.y + t.h) * sc));
      if (x1 - x0 < 2 || y1 - y0 < 2) continue;
      let n = 0, bad = 0, sum = 0, sum2 = 0; const step = Math.max(1, Math.floor(Math.sqrt((x1 - x0) * (y1 - y0) / 1500)));
      for (let y = y0; y < y1; y += step) for (let x = x0; x < x1; x += step) { const i = (y * cv.width + x) * 4, L = lumRGB([data.data[i], data.data[i + 1], data.data[i + 2]]); n++; sum += L; sum2 += L * L; if (contrastL(lf, L) < 2.6) bad++; }
      if (!n) continue; const mean = sum / n, varL = Math.max(0, sum2 / n - mean * mean), share = bad / n, hasSh = t.sh && (t.sh.a ?? 0) >= .3, hasTs = t.ts && t.ts.w > 0;
      const limit = hasSh || hasTs ? .55 : .22; if (share <= limit) continue;
      const neutral = ['#ffffff', '#141414', '#111111', '#000000', '#1d1d1d', '#222222'].includes(String(col(t.color)).toLowerCase()) || ['ci:dark', 'ci:light'].includes(t.color);
      const darkBg = mean < .3, cWhite = contrastL(1, mean), cDark = contrastL(lumRGB([20, 20, 20]), mean);
      if (neutral ? contrastL(lf, mean) < 3 : contrastL(lf, mean) < 1.15) { t.color = cWhite >= cDark ? '#ffffff' : '#141414'; }
      if (varL > .015 || share > .5 || !neutral) { const light = lumRGB(hexRGB(col(t.color)) || [255, 255, 255]) > mean || mean < .3; t.sh = light ? { x: 0, y: Math.max(2, t.size * .05), b: Math.max(4, t.size * .14), c: '#000000', a: .6 } : { x: 0, y: 0, b: Math.max(4, t.size * .18), c: '#ffffff', a: .85 }; }
      fixed++;
    }
  }
  return fixed;
}
async function lesbarCurrent(silent) {
  if (!LESBAR.on && silent) return; const n = await readabilityPass(S.doc);
  if (n) { renderStage(); commit(); renderProps(); }
  if (!silent || n) toast(n ? `Lesbarkeit: ${n} Text${n === 1 ? '' : 'e'} verbessert (Kontrast/Größe)` : 'Alle Texte gut lesbar ✓', 2600);
}
props.addEventListener('click', e => { const b = e.target.closest('[data-lesbar]'); if (b) lesbarCurrent(false); });

/* ===== Meistgenutzte Stile ===== */
const USE = { get() { try { return JSON.parse(localStorage.getItem('oeffi-usage')) || {}; } catch (e) { return {}; } }, set(v) { try { localStorage.setItem('oeffi-usage', JSON.stringify(v)); } catch (e) { } } };
function trackUse(k) { if (!k || !TPLS.some(t => t[0] === k)) return; const u = USE.get(); u[k] = { n: (u[k]?.n || 0) + 1, t: Date.now() }; USE.set(u); }
function topTpls(n = 12) { const u = USE.get(); return TPLS.filter(t => u[t[0]]).sort((a, b) => (u[b[0]].n - u[a[0]].n) || (u[b[0]].t - u[a[0]].t)).slice(0, n); }
CATS.splice(1, 0, ['top', '★ Meist genutzt']);
function topHTML() {
  const list = topTpls(6), u = USE.get(); if (!list.length) return '';
  const d = S.doc; return `<h3>Deine meistgenutzten Stile</h3><div class="tpls topt">${list.map(([k, n]) => { let t; try { t = buildTpl(k, d.w, d.h, S.slots); } catch (e) { return ''; } const pg = t.pages ? t.pages[0] : t; return `<div class="tpl" data-hometpl="${k}" role="button" tabindex="0"><svg viewBox="0 0 ${d.w} ${d.h}" style="${col(pg.bg) ? '' : 'background:#fff'}">${pageSvg({ bg: pg.bg, els: pg.els }, 'thumb')}</svg><b>${esc(n)}</b><span class="tfmt">${u[k].n}× genutzt</span></div>`; }).join('')}</div>`;
}
side.addEventListener('click', e => { const t = e.target.closest('[data-hometpl]'); if (!t || S.tab !== 'home') return; applyTpl(t.dataset.hometpl); toast('Vorlage übernommen'); });

/* ===== Noch mehr moderne Vorlagen ===== */
const NEWT2 = [
  ['magazin', 'Magazin-Cover', 'social', [1080, 1350]],
  ['split_farbe', 'Split: Foto & Farbfläche', 'social', [1080, 1350]],
  ['glas_karte', 'Glas-Karte auf Foto', 'social', [1080, 1350]],
  ['grosse_zahl', 'Große Zahl, wenig Text', 'social', [1080, 1350]],
  ['minimal', 'Minimal & elegant', 'social', [1080, 1350]],
  ['diagonal', 'Diagonale Farbblöcke', 'social', [1080, 1350]],
  ['sticker_wand', 'Foto mit Stickern', 'social', [1080, 1350]],
  ['neon', 'Neon bei Nacht', 'social', [1080, 1350]],
  ['zeitung', 'Vereinszeitung', 'druck', [1080, 1350]],
  ['story_umfrage', 'Story: Umfrage', 'social', [1080, 1920]],
  ['story_foto_text', 'Story: Foto & großer Text', 'social', [1080, 1920]],
  ['yt_vs', 'YouTube: Vorher/Nachher', 'video', [1280, 720]]
];
STYLE_TPLS.push(...NEWT2); TPLS.splice(STYLE_TPLS.length - NEWT2.length, 0, ...NEWT2.map(t => [t[0], t[1], t[2], t[3]]));
Object.assign(XTPL, {
  magazin: ({ T, out, AC, brand1 }) => {
    out.push(Object.assign(photo({ x: 0, y: 0, w: 1080, h: 1350 }), { full: true }), Object.assign(mk('rect', { x: 0, y: 0, w: 1080, h: 420, fill: '#000000', grad: { type: 'linear', angle: 270, c1: '#000000', a1: 0, c2: '#000000', a2: .65 }, name: 'Verlauf oben' }), { band: 'top' }), gradBottom(700, 650, .88));
    out.push(T({ fitOne: true, text: brand1, font: 'Anton', size: 230, upper: true, color: '#ffffff', lh: .95, x: 40, y: 40, w: 1000, slot: 'brand1', name: 'Titelkopf', sh: { x: 0, y: 4, b: 14, c: '#000000', a: .45 } }));
    out.push(mk('rect', { x: 870, y: 300, w: 170, h: 170, r: 85, fill: AC, rot: 10, name: 'Ausgabe-Kreis' }), T({ text: sv('number', 'Nr. 1'), font: 'Anton', size: 46, color: '#ffffff', x: 870, y: 352, w: 170, rot: 10, slot: 'number', name: 'Ausgabe' }));
    out.push(T({ text: sv('label', 'Titelthema'), font: 'Montserrat', weight: 800, size: 34, upper: true, ls: 4, color: AC, align: 'left', x: 60, y: 930, w: 900, slot: 'label', name: 'Rubrik' }), T({ text: sv('headline', 'Unser Sommer auf dem Wasser'), font: 'Archivo Black', size: 84, upper: true, color: '#ffffff', align: 'left', lh: 1.02, x: 60, y: 985, w: 960, slot: 'headline', name: 'Überschrift' }), T({ text: sv('sub', 'Regatten, Jugendlager und ein neuer Kutter'), font: 'Montserrat', size: 36, weight: 600, color: '#ffffff', align: 'left', x: 60, y: 1200, w: 960, slot: 'sub', name: 'Unterzeile' })); return { bg: '#111111' };
  },
  split_farbe: ({ T, out, AC }) => {
    out.push(photo({ x: 0, y: 0, w: 540, h: 1350, name: 'Foto' }), mk('rect', { x: 540, y: 0, w: 540, h: 1350, fill: 'ci:primary', name: 'Farbfläche' }), texEl('spritzer', { color: 'ci:accent', seed: 14, x: 760, y: 1000, w: 380, h: 380, name: 'Farbspritzer', op: .7 }));
    out.push(T({ text: sv('label', 'Neu im Verein'), font: 'Montserrat', weight: 800, size: 30, upper: true, ls: 3, color: AC, align: 'left', x: 600, y: 140, w: 430, slot: 'label', name: 'Rubrik' }), T({ text: sv('headline', 'Segeln lernen ab 8 Jahren'), font: 'Archivo Black', size: 76, upper: true, color: '#ffffff', align: 'left', lh: 1.04, x: 600, y: 200, w: 440, slot: 'headline', name: 'Überschrift' }), mk('rect', { x: 600, y: 640, w: 90, h: 10, fill: AC, name: 'Strich' }), T({ text: sv('sub', 'Jeden Mittwoch am Hafen – Probetraining kostenlos.'), font: 'Montserrat', size: 36, weight: 600, color: '#ffffff', align: 'left', lh: 1.35, x: 600, y: 690, w: 430, slot: 'sub', name: 'Unterzeile' }), logoEl('ci:logoLight', 600, 1220, 70, 300));
  },
  glas_karte: ({ T, out, AC }) => {
    out.push(Object.assign(photo({ x: 0, y: 0, w: 1080, h: 1350, fx: { blur: 6, b: 90 } }), { full: true }), Object.assign(mk('rect', { x: 0, y: 0, w: 1080, h: 1350, fill: '#000000', op: .25, name: 'Abdunkeln' }), { full: true }));
    const g = uid(); out.push(mk('rect', { x: 90, y: 330, w: 900, h: 690, r: 48, fill: '#ffffff', op: .2, stroke: '#ffffff', sw: 2, gid: g, name: 'Glaskarte', sh: { x: 0, y: 20, b: 50, c: '#000000', a: .25 } }));
    out.push(T({ text: sv('label', 'Save the Date'), font: 'Montserrat', weight: 800, size: 34, upper: true, ls: 3, color: '#141414', hl: { c: AC, a: 1, pad: 14, r: 10 }, x: 290, y: 400, w: 500, slot: 'label', name: 'Rubrik' }), T({ text: sv('headline', 'Saisonabschluss mit Grillen'), font: 'Archivo Black', size: 80, upper: true, color: '#ffffff', lh: 1.05, x: 150, y: 480, w: 780, slot: 'headline', name: 'Überschrift', sh: { x: 0, y: 3, b: 12, c: '#000000', a: .5 } }), T({ text: sv('sub', 'Sa 20.09. · ab 15 Uhr · Hafen'), font: 'Montserrat', size: 40, weight: 700, color: '#ffffff', x: 150, y: 820, w: 780, slot: 'sub', name: 'Unterzeile', sh: { x: 0, y: 2, b: 8, c: '#000000', a: .5 } }), logoEl('ci:logoLight', 0, 1200, 80, 320)); const lg = out[out.length - 1]; lg.x = (1080 - lg.w) / 2; return { bg: '#222222' };
  },
  grosse_zahl: ({ T, out, AC }) => {
    out.push(T({ fitOne: true, text: sv('number', '25'), font: 'Anton', size: 760, color: 'ci:primary', lh: .9, x: 0, y: 60, w: 1080, slot: 'number', name: 'Große Zahl' }));
    out.push(mk('rect', { x: 80, y: 820, w: 120, h: 14, fill: AC, name: 'Strich' }), T({ text: sv('headline', 'Jahre Seesport am See'), font: 'Archivo Black', size: 84, upper: true, align: 'left', lh: 1.02, color: '#141414', x: 80, y: 870, w: 920, slot: 'headline', name: 'Überschrift' }), T({ text: sv('sub', 'Danke an alle, die mitrudern, mitsegeln und mithelfen.'), font: 'Montserrat', size: 38, weight: 600, align: 'left', color: '#333333', lh: 1.35, x: 80, y: 1080, w: 820, slot: 'sub', name: 'Unterzeile' }), logoEl('ci:logo', 80, 1240, 64, 300)); return { bg: 'ci:light' };
  },
  minimal: ({ T, out }) => {
    out.push(mk('rect', { x: 50, y: 50, w: 980, h: 1250, fill: null, stroke: 'ci:primary', sw: 3, name: 'Rahmen' }), mk('image', { x: 340, y: 170, w: 400, h: 400, mask: 'circle', img: S.slots.photo || null, slot: 'photo', name: 'Foto' }));
    out.push(T({ text: sv('label', 'Einladung'), font: 'Montserrat', weight: 700, size: 30, upper: true, ls: 8, color: 'ci:accent', x: 100, y: 650, w: 880, slot: 'label', name: 'Rubrik' }), T({ fitOne: true, text: sv('headline', 'Mitgliederversammlung'), font: 'Playfair Display', size: 74, weight: 700, color: 'ci:primary', lh: 1.08, x: 100, y: 710, w: 880, slot: 'headline', name: 'Überschrift' }), mk('rect', { x: 500, y: 935, w: 80, h: 4, fill: 'ci:accent', name: 'Strich' }), T({ text: sv('sub', 'Freitag, 14. März · 19 Uhr · Vereinsheim'), font: 'Montserrat', size: 36, weight: 500, color: '#333333', x: 100, y: 975, w: 880, slot: 'sub', name: 'Unterzeile' }), logoEl('ci:logo', 0, 1160, 70, 300)); const lg = out[out.length - 1]; lg.x = (1080 - lg.w) / 2;
  },
  diagonal: ({ T, out, AC }) => {
    out.push(unitPoly([[0, 0], [1, 0], [1, .38], [0, .62]], 'ci:primary', 0, 0, 1080, 1350, { name: 'Farbblock oben' }), unitPoly([[0, .66], [1, .42], [1, .5], [0, .74]], AC, 0, 0, 1080, 1350, { name: 'Akzentstreifen' }));
    out.push(T({ text: sv('label', 'Achtung'), font: 'Montserrat', weight: 800, size: 34, upper: true, ls: 4, color: AC, align: 'left', x: 70, y: 110, w: 900, slot: 'label', name: 'Rubrik' }), T({ text: sv('headline', 'Neue Trainingszeiten ab April'), font: 'Archivo Black', size: 92, upper: true, color: '#ffffff', align: 'left', lh: 1.02, x: 70, y: 170, w: 900, slot: 'headline', name: 'Überschrift' }));
    out.push(T({ text: sv('sub', 'Alle Gruppen und Zeiten findest du auf unserer Website.'), font: 'Montserrat', size: 42, weight: 700, color: '#141414', align: 'left', lh: 1.3, x: 70, y: 1060, w: 760, slot: 'sub', name: 'Unterzeile' }), logoEl('ci:logo', 70, 1240, 64, 300), slashEl(900, 1255, 120, 30, AC)); return { bg: '#ffffff' };
  },
  sticker_wand: ({ T, out, AC }) => {
    out.push(Object.assign(photo({ x: 0, y: 0, w: 1080, h: 1350 }), { full: true }), gradBottom(900, 450, .7));
    const st = (kind, x, y, s = 1) => stickerEls(kind, s).map(e => { e.x += x; e.y += y; return e; });
    out.push(...st('neu', 760, 60, .95), ...st('tape', 70, 90, 1), ...st('swipe', 640, 1225, .8));
    out.push(T({ text: sv('headline', 'Unser neuer Kutter ist da!'), font: 'Permanent Marker', size: 92, upper: true, color: '#ffffff', align: 'left', lh: 1.05, x: 60, y: 900, w: 960, slot: 'headline', name: 'Überschrift', sh: { x: 0, y: 4, b: 14, c: '#000000', a: .55 } }), logoEl('ci:logoLight', 60, 1240, 64, 280)); return { bg: '#111111' };
  },
  neon: ({ T, out, AC }) => {
    const glow = c => ({ x: 0, y: 0, b: 26, c, a: .95 });
    out.push(mk('ellipse', { x: -200, y: 800, w: 900, h: 900, fill: 'ci:secondary', op: .25, name: 'Leuchtfleck' }), mk('ellipse', { x: 600, y: -200, w: 800, h: 800, fill: AC, op: .18, name: 'Leuchtfleck' }));
    out.push(T({ text: sv('label', 'Heute Nacht'), font: 'Montserrat', weight: 800, size: 36, upper: true, ls: 6, color: AC, x: 60, y: 300, w: 960, slot: 'label', name: 'Rubrik', sh: glow(AC) }), T({ fitOne: true, text: sv('headline', 'Nachtregatta'), font: 'Permanent Marker', size: 128, upper: true, color: '#ffffff', lh: 1, x: 40, y: 380, w: 1000, slot: 'headline', name: 'Überschrift', sh: glow(prof().colors.secondary) }), T({ text: sv('sub', 'Mit Lichtern, Musik und heißem Tee am Steg'), font: 'Montserrat', size: 40, weight: 700, color: '#ffffff', x: 120, y: 760, w: 840, slot: 'sub', name: 'Unterzeile' }), mk('rect', { x: 340, y: 950, w: 400, h: 100, r: 50, fill: null, stroke: AC, sw: 5, name: 'Rahmen', sh: glow(AC) }), T({ text: sv('cta', 'Sa · 21 Uhr'), font: 'Montserrat', size: 40, weight: 800, color: '#ffffff', x: 340, y: 975, w: 400, slot: 'cta', name: 'Zeit' }), logoEl('ci:logoLight', 0, 1220, 70, 300)); const lg = out[out.length - 1]; lg.x = (1080 - lg.w) / 2; return { bg: '#0B1020' };
  },
  zeitung: ({ T, out, AC }) => {
    out.push(texEl('papier', { color: '#ffffff', seed: 6, x: 0, y: 0, w: 1080, h: 1350, name: 'Papier' }), T({ fitOne: true, text: sv('brand1', (prof().short || 'Vereinszeitung')), font: 'Playfair Display', size: 120, weight: 700, color: '#141414', x: 50, y: 50, w: 980, slot: 'brand1', name: 'Zeitungskopf' }), mk('rect', { x: 50, y: 210, w: 980, h: 4, fill: '#141414', name: 'Linie' }), T({ text: sv('label', 'Ausgabe Herbst 2027'), font: 'Montserrat', size: 26, weight: 700, upper: true, ls: 3, color: '#444444', x: 50, y: 226, w: 980, slot: 'label', name: 'Ausgabe' }), mk('rect', { x: 50, y: 270, w: 980, h: 2, fill: '#141414', name: 'Linie' }));
    out.push(T({ text: sv('headline', 'Jugend holt den Landestitel'), font: 'Playfair Display', size: 84, weight: 700, color: '#141414', align: 'left', lh: 1.06, x: 50, y: 300, w: 980, slot: 'headline', name: 'Schlagzeile' }), photo({ x: 50, y: 530, w: 600, h: 520, fx: { gray: 100, c: 110 }, name: 'Foto' }), T({ text: sv('sub', 'Mit drei Booten am Start und viel Teamgeist ruderte unsere Jugend in Dresden allen davon. Trainer und Eltern feierten am Steg.'), font: 'Open Sans', size: 30, color: '#222222', align: 'left', lh: 1.45, x: 680, y: 530, w: 350, slot: 'sub', name: 'Artikel' }));
    out.push(mk('rect', { x: 50, y: 1090, w: 980, h: 2, fill: '#141414', name: 'Linie' }), T({ text: sv('cta', 'Mehr auf unserer Website'), font: 'Montserrat', size: 32, weight: 800, upper: true, color: AC, align: 'left', x: 50, y: 1120, w: 700, slot: 'cta', name: 'Hinweis' }), logoEl('ci:logo', 800, 1200, 80, 230));
  },
  story_umfrage: ({ T, out, sky, AC }) => {
    out.push(sky(.5, { h: 1920 }), T({ text: sv('label', 'Umfrage'), font: 'Permanent Marker', size: 100, upper: true, color: AC, x: 60, y: 260, w: 960, rot: -3, slot: 'label', name: 'Rubrik', sh: { x: 0, y: 6, b: 12, c: '#000000', a: .25 } }), T({ text: sv('quote', 'Kutter oder Jolle – was fährst du lieber?'), font: 'Archivo Black', size: 76, upper: true, color: '#141414', lh: 1.1, x: 90, y: 480, w: 900, slot: 'quote', name: 'Frage' }));
    const opt = (y, txt, c) => { const g = uid(); return [mk('rect', { x: 140, y, w: 800, h: 150, r: 75, fill: '#ffffff', gid: g, name: 'Antwort', sh: { x: 0, y: 10, b: 30, c: '#000000', a: .18 } }), mk('ellipse', { x: 170, y: y + 30, w: 90, h: 90, fill: c, gid: g, name: 'Punkt' }), T({ text: txt, font: 'Montserrat', size: 52, weight: 800, color: '#141414', align: 'left', x: 300, y: y + 44, w: 600, gid: g, name: 'Antworttext' })]; };
    out.push(...opt(900, 'Kutter', AC), ...opt(1100, 'Jolle', 'ci:secondary'), T({ text: 'Tipp: Umfrage-Sticker drüberlegen', font: 'Montserrat', size: 32, weight: 600, color: '#333333', x: 90, y: 1330, w: 900, name: 'Hinweis' }), logoEl('ci:logo', 0, 1750, 80, 320)); const lg = out[out.length - 1]; lg.x = (1080 - lg.w) / 2;
  },
  story_foto_text: ({ T, out, AC }) => {
    out.push(photo({ x: 0, y: 0, w: 1080, h: 1150, name: 'Foto' }), Object.assign(mk('rect', { x: 0, y: 1080, w: 1080, h: 840, fill: 'ci:primary', name: 'Farbfläche' }), { band: 'bottom' }), mk('wave', { x: 0, y: 1020, w: 1080, h: 120, fill: 'ci:primary', amp: .35, n: 2, name: 'Welle' }));
    out.push(...tiltLabel(sv('label', 'Neu'), 70, 1120, 220, 80, { size: 48, font: 'Anton', weight: 400, upper: true, slot: 'label' }), T({ text: sv('headline', 'Probetraining jeden Mittwoch'), font: 'Archivo Black', size: 96, upper: true, color: '#ffffff', align: 'left', lh: 1.03, x: 70, y: 1240, w: 940, slot: 'headline', name: 'Überschrift' }), T({ text: sv('sub', 'Einfach vorbeikommen – Schwimmweste haben wir.'), font: 'Montserrat', size: 42, weight: 600, color: '#ffffff', align: 'left', lh: 1.3, x: 70, y: 1560, w: 900, slot: 'sub', name: 'Unterzeile' }), logoEl('ci:logoLight', 70, 1760, 80, 320)); return { bg: '#111111' };
  },
  yt_vs: ({ T, out, AC }) => {
    out.push(photo({ x: 0, y: 0, w: 640, h: 720, fx: { gray: 100 }, name: 'Foto vorher' }), photo({ slot: 'photo2', x: 640, y: 0, w: 640, h: 720, name: 'Foto nachher' }), mk('rect', { x: 632, y: 0, w: 16, h: 720, fill: '#ffffff', name: 'Trenner' }));
    out.push(...tiltLabel('VORHER', 40, 40, 260, 80, { size: 50, font: 'Anton', weight: 400, fill: '#ffffff' }), ...tiltLabel('NACHHER', 980, 40, 260, 80, { size: 50, font: 'Anton', weight: 400 }), mk('ellipse', { x: 560, y: 280, w: 160, h: 160, fill: AC, name: 'VS-Kreis', sh: { x: 0, y: 8, b: 20, c: '#000000', a: .4 } }), T({ text: 'VS', font: 'Anton', size: 80, color: '#ffffff', x: 560, y: 318, w: 160, name: 'VS' }), T({ text: sv('headline', 'Kutter Monsun restauriert'), font: 'Archivo Black', size: 64, upper: true, color: '#ffffff', lh: 1.05, x: 60, y: 560, w: 1160, slot: 'headline', name: 'Überschrift', sh: { x: 0, y: 4, b: 14, c: '#000000', a: .7 } })); return { bg: '#111111' };
  }
});

/* ===== Vereinsflyer: DIN lang, 2-fach Wickelfalz (A4 quer offen, 6 Seiten) ===== */
const ICON_CACHE = {};
function iconEls(key, x, y, s, color, name) { /* Vektor-Icon aus ICONS als echte Pfade */
  const def = ICONS[key]; if (!def) return [];
  let r = ICON_CACHE[key]; if (!r) { try { r = ICON_CACHE[key] = sampleSVG(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${def[1]}</svg>`); } catch (e) { console.warn('Icon', key, e); return []; } }
  const k = s / 24, g = uid(), out = [];
  for (const it of r.items) {
    const subs = it.subs.map(sb => ({ c: sb.c, n: sb.n.map(n => n.map((v, i) => v * k)) })), b = subsBBox(subs), w = Math.max(1, b.x1 - b.x0), h = Math.max(1, b.y1 - b.y0);
    const c = v => !v ? null : v === '#000000' ? color : v === '#ffffff' ? '#ffffff' : v;
    out.push(mk('path', { x: r1(x + b.x0), y: r1(y + b.y0), w: r1(w), h: r1(h), bw: w, bh: h, subs: subs.map(sb => ({ c: sb.c, n: sb.n.map(n => n.map((v, i) => v - (i % 2 ? b.y0 : b.x0))) })), fill: c(it.fill), stroke: c(it.stroke), sw: it.sw * k, rule: it.rule, cap: it.cap || 'round', gid: g, name: name || def[0] }));
  }
  return out;
}
const NEWT3 = [['flyer_wickelfalz', 'Vereinsflyer DIN lang, 2-fach Falz (6 Seiten)', 'druck', [2970, 2100]]];
STYLE_TPLS.push(...NEWT3); TPLS.splice(STYLE_TPLS.length - NEWT3.length, 0, ...NEWT3.map(t => [t[0], t[1], t[2], t[3]]));
XTPL.flyer_wickelfalz = ({ T, AC, SKY, M, url, p, brand1, brand2 }) => {
  const web = (p.web || 'www.verein.de').replace(/^https?:\/\//, ''), name = p.name || 'Unser Verein', PR = 'ci:primary';
  /* ---------- Außenseite: Klappe (S. 5) | Rückseite (S. 6) | Titel (S. 1) ---------- */
  const A = [];
  /* S. 5 – Klappe außen, 97 mm */
  A.push(mk('rect', { x: 0, y: 0, w: 970, h: 2100, fill: PR, name: 'Klappe Fläche' }), texEl('nebel', { color: SKY, seed: 41, x: -200, y: 1250, w: 900, h: 900, name: 'Aquarell-Fleck', op: .5 }));
  A.push(T({ text: sv('label', 'Warum Seesport?'), font: M, size: 96, upper: true, color: '#ffffff', align: 'left', lh: 1.02, x: 70, y: 150, w: 830, slot: 'label', name: 'Überschrift Klappe' }));
  ['Teamgeist im Kutter – jeder Schlag zählt', 'Raus aufs Wasser, mitten in der Stadt', 'Training für Kinder, Jugendliche und Erwachsene', 'Wettkämpfe in ganz Deutschland'].forEach((t, i) => { const y = 420 + i * 175; A.push(...checkEl(70, y, 76, AC), T({ text: t, font: 'Montserrat', weight: 700, size: 40, color: '#ffffff', align: 'left', lh: 1.25, x: 175, y: y + 4, w: 730, name: 'Grund ' + (i + 1) })); });
  A.push(T({ text: '„Wer einmal im Kutter saß, will nicht mehr an Land.“', font: M, size: 54, upper: true, color: AC, lh: 1.15, x: 70, y: 1170, w: 830, name: 'Zitat' }), ...ringPhoto(485, 1700, 520, '#ffffff', 'photo2'));
  /* S. 6 – Rückseite (Mitte), 100 mm */
  A.push(T({ text: 'So findest du uns', font: M, size: 88, upper: true, color: PR, x: 1020, y: 140, w: 900, name: 'Überschrift Kontakt' }), slashEl(1395, 280, 150, 36, AC));
  const rows = [['ort', p.address || 'Vereinsadresse, PLZ Ort'], ['kalender', 'Probetraining nach Absprache'], ['megafon', web]];
  if (p.mail) rows.push(['haken', p.mail]); if (p.phone) rows.push(['daumen', p.phone]);
  rows.slice(0, 5).forEach(([ic, t], i) => { const y = 400 + i * 130; A.push(mk('ellipse', { x: 1060, y, w: 92, h: 92, fill: AC, name: 'Icon-Kreis' }), ...iconEls(ic, 1080, y + 20, 52, '#ffffff'), T({ text: t, font: 'Montserrat', weight: 700, size: 38, color: '#141414', align: 'left', lh: 1.2, x: 1180, y: y + 22, w: 740, name: 'Kontakt ' + (i + 1) })); });
  A.push(...qrSet(url, 1270, 1100, 400, { bracket: AC }), T({ text: 'Alle Infos & Termine', font: M, size: 46, upper: true, color: PR, x: 1020, y: 1560, w: 900, name: 'QR-Hinweis' }));
  const soc = [p.insta && 'Instagram ' + p.insta, p.yt && 'YouTube ' + p.yt].filter(Boolean).join('  ·  '); if (soc) A.push(T({ text: soc, font: 'Montserrat', weight: 600, size: 32, color: '#333333', x: 1020, y: 1640, w: 900, name: 'Social Media' }));
  A.push(mk('rect', { x: 1060, y: 1760, w: 820, h: 240, r: 24, fill: '#ffffff', stroke: '#CBD5E1', sw: 3, name: 'Partnerfeld' }), T({ text: 'Platz für Partner & Sponsoren', font: 'Montserrat', weight: 600, size: 32, color: '#64748B', x: 1060, y: 1860, w: 820, name: 'Partner-Hinweis' }));
  /* S. 1 – Titel, 100 mm */
  A.push(texEl('aquarell', { color: SKY, top: .6, seed: 7, x: 1970, y: 0, w: 1000, h: 2100, name: 'Aquarell-Himmel' }), texEl('spritzer', { color: 'ci:accent', seed: 19, x: 2620, y: 1150, w: 380, h: 380, name: 'Farbspritzer', op: .85 }));
  const lg = logoEl('ci:logo', 0, 110, 210, 760); lg.x = 1970 + (1000 - lg.w) / 2; A.push(lg);
  A.push(T({ fitOne: true, text: `${sv('brand1', brand1)} ${brand2}`.trim(), font: M, size: 104, upper: true, color: AC, x: 2020, y: 360, w: 900, slot: 'brand1', name: 'Marke', sh: { x: 0, y: 4, b: 10, c: '#000000', a: .2 } }));
  A.push(...ringPhoto(2470, 960, 660, AC, 'photo'));
  A.push(T({ text: sv('headline', 'Komm an Bord!'), font: M, size: 150, upper: true, color: PR, lh: 1, x: 2010, y: 1330, w: 920, slot: 'headline', name: 'Titel' }), T({ text: sv('sub', 'Kutterrudern · Segeln · Jugend'), font: 'Montserrat', weight: 800, size: 46, color: '#141414', lh: 1.3, x: 2030, y: 1650, w: 880, slot: 'sub', name: 'Untertitel' }), T({ text: sv('place', 'am See – mitten in der Stadt'), font: M, size: 50, upper: true, color: AC, x: 2030, y: 1760, w: 880, slot: 'place', name: 'Ort' }), slashEl(2400, 1895, 140, 34, AC), T({ text: web, font: 'Montserrat', weight: 700, size: 34, color: PR, x: 2030, y: 1960, w: 880, name: 'Website' }));
  /* ---------- Innenseite: S. 2 | S. 3 | S. 4 (Klappe innen, 97 mm) ---------- */
  const I = [];
  I.push(Object.assign(texEl('aquarell', { color: SKY, top: .9, seed: 23, x: 0, y: 0, w: 2970, h: 520, name: 'Aquarell-Band' }), {}), mk('wave', { x: 0, y: 430, w: 2970, h: 140, fill: 'ci:light', amp: .3, n: 4, name: 'Welle' }), mk('rect', { x: 0, y: 560, w: 2970, h: 1540, fill: 'ci:light', name: 'Innenfläche' }));
  /* S. 2 – Wer wir sind */
  I.push(T({ text: 'Wer wir sind', font: M, size: 96, upper: true, color: PR, x: 50, y: 170, w: 900, name: 'Überschrift S2' }));
  I.push(T({ text: sv('quote', `${name} ist dein Seesportverein: Wir rudern und segeln im Kutter, fahren Jolle und trainieren den Seesport-Mehrkampf. Bei uns zählt das Team – vom Kind bis zum Erwachsenen.`), font: 'Montserrat', weight: 500, size: 38, color: '#1E293B', align: 'left', lh: 1.5, x: 80, y: 640, w: 840, slot: 'quote', name: 'Text Wer wir sind' }));
  I.push(mk('rect', { x: 80, y: 1185, w: 840, h: 790, fill: '#ffffff', rot: -1.5, name: 'Fotorahmen', sh: { x: 0, y: 14, b: 30, c: '#000000', a: .18 } }), photo({ slot: 'photo3', x: 105, y: 1210, w: 790, h: 640, rot: -1.5, name: 'Foto Team' }), T({ text: 'Unser Team am Steg', font: 'Permanent Marker', size: 40, color: '#334155', x: 105, y: 1880, w: 790, rot: -1.5, name: 'Bildunterschrift' }));
  /* S. 3 – Disziplinen */
  I.push(T({ text: 'Unsere Disziplinen', font: M, size: 96, upper: true, color: PR, x: 1050, y: 170, w: 900, name: 'Überschrift S3' }));
  [['kutter', 'Kutterrudern'], ['boot', 'Segeln'], ['knoten', 'Knoten & Seemannschaft'], ['schwimmer', 'Schwimmen'], ['laeufer', 'Geländelauf'], ['team', 'Jugendarbeit']].forEach(([ic, t], i) => {
    const cx = 1060 + (i % 2) * 450, y = 640 + Math.floor(i / 2) * 440, g = uid();
    I.push(mk('rect', { x: cx, y, w: 420, h: 400, r: 36, fill: '#ffffff', gid: g, name: 'Kachel', sh: { x: 0, y: 8, b: 22, c: '#000000', a: .1 } }), mk('ellipse', { x: cx + 140, y: y + 50, w: 140, h: 140, fill: i % 2 ? SKY : AC, gid: g, name: 'Icon-Kreis' }), ...iconEls(ic, cx + 172, y + 82, 76, '#ffffff'), T({ text: t, font: 'Montserrat', weight: 800, size: 36, color: '#141414', lh: 1.2, x: cx + 20, y: y + 225, w: 380, gid: g, name: t }));
  });
  /* S. 4 – Probetraining (Klappe innen) */
  I.push(...tiltLabel(sv('label2', 'Probetraining'), 2080, 150, 470, 90, { size: 52, font: 'Anton', weight: 400, upper: true, slot: 'label2' }), T({ text: sv('cta', 'Einfach vorbeikommen!'), font: M, size: 80, upper: true, color: PR, align: 'left', lh: 1.05, x: 2050, y: 280, w: 870, slot: 'cta', name: 'Überschrift S4' }));
  ['Kein eigenes Boot nötig', 'Schwimmweste stellen wir', 'Für alle ab 8 Jahren', 'Die ersten Trainings sind kostenlos'].forEach((t, i) => { const y = 640 + i * 150; I.push(...checkEl(2060, y, 76, AC), T({ text: t, font: 'Montserrat', weight: 700, size: 38, color: '#141414', align: 'left', lh: 1.2, x: 2165, y: y + 12, w: 760, name: 'Punkt ' + (i + 1) })); });
  const gb = uid(); I.push(mk('rect', { x: 2050, y: 1270, w: 870, h: 360, r: 30, fill: PR, gid: gb, name: 'Infobox' }), T({ text: 'Trainingszeiten', font: M, size: 54, upper: true, color: AC, x: 2050, y: 1310, w: 870, gid: gb, name: 'Infobox Titel' }), T({ text: sv('points', 'Aktuelle Zeiten und Gruppen findest du immer auf') + '\n' + web, font: 'Montserrat', weight: 700, size: 36, color: '#ffffff', lh: 1.4, x: 2090, y: 1410, w: 790, gid: gb, slot: 'points', name: 'Infobox Text' }));
  I.push(...qrSet(url, 2335, 1710, 300, { bracket: AC }));
  return { pages: [{ bg: '#ffffff', els: A, folds: [970 / 2970, 1970 / 2970], flabels: ['Klappe (S. 5)', 'Rückseite (S. 6)', 'Titel (S. 1)'] }, { bg: 'ci:light', els: I, folds: [1000 / 2970, 2000 / 2970], flabels: ['Innen links (S. 2)', 'Innen Mitte (S. 3)', 'Klappe innen (S. 4)'] }] };
};

/* ===== Vereinsflyer modern – im Look der Homepage (Navy, Signalrot, Gold, Schaumweiß; Barlow) ===== */
const HP = { navy: '#0B2A45', deep: '#071C30', sea: '#0E7FA0', sig: '#F0522E', gold: '#FFB627', teal: '#12A594', foam: '#EEF6F7', ink: '#0F2438', mute: '#4E6478', soft: '#B9CBD8' };
STYLE_TPLS.push(['flyer_modern', 'Vereinsflyer modern (Homepage-Look), 2-fach Falz', 'druck', [2970, 2100]]); TPLS.splice(STYLE_TPLS.length - 1, 0, ['flyer_modern', 'Vereinsflyer modern (Homepage-Look), 2-fach Falz', 'druck', [2970, 2100]]);
XTPL.flyer_modern = ({ T, url, p }) => {
  const web = (p.web || 'www.verein.de').replace(/^https?:\/\//, ''), DC = 'Barlow Condensed', B = 'Barlow';
  const L = o => T(Object.assign({ align: 'left', font: B, lh: 1.42 }, o));
  const eyebrow = (t, x, y, w, c = HP.sig) => L({ text: t, font: B, weight: 700, size: 30, upper: true, ls: 5, color: c, x, y, w, name: 'Dachzeile' });
  const head = (t, x, y, w, c = HP.navy, size = 104) => L({ text: t, font: DC, weight: 800, size, upper: true, color: c, lh: .95, x, y, w, name: 'Überschrift' });
  const bot = e => e.y + e.h;
  const card = (x, y, w, h, fill = '#ffffff', o = {}) => mk('rect', Object.assign({ x, y, w, h, r: 30, fill, name: 'Karte', sh: fill === '#ffffff' ? { x: 0, y: 10, b: 30, c: '#0B2A45', a: .1 } : null }, o));
  const icoTile = (ic, x, y, s, fill) => [mk('rect', { x, y, w: s, h: s, r: s * .28, fill, name: 'Icon-Feld' }), ...iconEls(ICONS[ic] ? ic : 'stern', x + s * .22, y + s * .22, s * .56, '#ffffff')];
  /* ================= AUSSENSEITE ================= */
  const A = [];
  /* S. 5 – Klappe außen */
  A.push(mk('rect', { x: -40, y: -40, w: 1010, h: 2180, fill: HP.deep, name: 'Fläche Klappe' }), mk('ellipse', { x: -320, y: 1450, w: 900, h: 900, fill: HP.sea, op: .18, name: 'Lichtfleck' }));
  const h5 = head('Warum unser Verein?', 80, 205, 820, '#ffffff', 104); A.push(eyebrow('Warum wir', 80, 150, 820), h5);
  { let y = bot(h5) + 80; const step = Math.min(280, (1660 - y) / 4);
    [['stern', 'Vielseitigkeit', 'Segeln, Rudern, Schwimmen, Geländelauf – finde deine Stärke.', HP.sea], ['herz2', 'Gesundheit', 'Frische Luft und Bewegung im Wasser – der ideale Ausgleich zum Alltag.', HP.sig], ['team', 'Familienfreundlich', 'Unsere Events sind für alle Altersgruppen gemacht.', HP.teal], ['ort', 'Top-Lage', 'Am Cospudener See vereinen wir Sport und Natur.', HP.gold]].forEach(([ic, t, d, c], i) => {
      const yy = y + i * step, tt = L({ text: t, font: DC, weight: 700, size: 48, upper: true, color: '#ffffff', lh: 1, x: 225, y: yy + 2, w: 690, name: t });
      A.push(...icoTile(ic, 80, yy, 108, c), tt, L({ text: d, size: 32, weight: 500, color: HP.soft, lh: 1.36, x: 225, y: bot(tt) + 10, w: 690, name: t + ' Text' }));
    }); }
  A.push(mk('rect', { x: 80, y: 1720, w: 10, h: 240, fill: HP.sig, name: 'Zitat-Linie' }), L({ text: 'Bei uns zählt nicht, wer am schnellsten ist, sondern dass wir gemeinsam ankommen.', size: 36, weight: 600, color: '#ffffff', lh: 1.36, x: 120, y: 1715, w: 780, name: 'Zitat' }), L({ text: '– Vorstand, ' + (p.name || 'Verein'), size: 28, weight: 600, color: HP.gold, x: 120, y: 1915, w: 780, name: 'Zitat-Autor' }));
  /* S. 6 – Rückseite */
  const h6 = head('Komm vorbei!', 1050, 205, 840); A.push(mk('rect', { x: 970, y: -40, w: 1000, h: 2180, fill: HP.foam, name: 'Fläche Rückseite' }), eyebrow('Kontakt', 1050, 150, 840), h6);
  const intro = L({ text: 'Schreib uns, ruf an oder schau direkt am See vorbei.', size: 34, weight: 500, color: HP.mute, x: 1050, y: bot(h6) + 30, w: 840, name: 'Kontakt-Intro' }); A.push(intro);
  const rows = [['ort', p.address || 'Vereinsadresse'], ['megafon', web]]; if (p.mail) rows.push(['haken', p.mail]); if (p.phone) rows.push(['daumen', p.phone]); if (p.yt) rows.push(['kamera', 'YouTube ' + p.yt]); if (p.insta) rows.push(['kamera', 'Instagram ' + p.insta]);
  rows.slice(0, 5).forEach(([ic, t], i) => { const y = bot(intro) + 60 + i * 108; A.push(mk('ellipse', { x: 1050, y, w: 80, h: 80, fill: HP.navy, name: 'Icon-Kreis' }), ...iconEls(ic, 1068, y + 18, 44, '#ffffff'), L({ text: t, size: 35, weight: 600, color: HP.ink, lh: 1.2, x: 1155, y: y + 19, w: 760, name: 'Kontakt ' + (i + 1) })); });
  A.push(card(1050, 1090, 840, 540), ...qrSet(url, 1300, 1135, 340, { bracket: HP.sig }), T({ text: 'Alles zu Verein, Training & Terminen', font: B, weight: 700, size: 33, color: HP.navy, x: 1070, y: 1530, w: 800, name: 'QR-Hinweis' }));
  A.push(L({ text: 'Mit Unterstützung von', size: 26, weight: 700, upper: true, ls: 3, color: HP.mute, x: 1050, y: 1715, w: 840, name: 'Partner-Titel' }), mk('rect', { x: 1050, y: 1770, w: 840, h: 200, r: 24, fill: '#ffffff', stroke: '#DCE7EB', sw: 3, name: 'Partnerfeld' }), T({ text: 'Platz für Partnerlogos', font: B, weight: 600, size: 30, color: '#8AA0B2', x: 1050, y: 1850, w: 840, name: 'Partner-Hinweis' }));
  /* S. 1 – Titel */
  A.push(mk('rect', { x: 1970, y: -40, w: 1040, h: 2180, fill: HP.deep, name: 'Fläche Titel' }), photo({ x: 1970, y: -40, w: 1040, h: 1330, name: 'Titelfoto' }), mk('rect', { x: 1970, y: 700, w: 1040, h: 600, fill: HP.deep, grad: { type: 'linear', angle: 90, c1: HP.deep, a1: 0, c2: HP.deep, a2: .9 }, name: 'Verlauf' }), mk('wave', { x: 1970, y: 1180, w: 1040, h: 140, fill: HP.deep, amp: .35, n: 2, name: 'Welle' }));
  const chip = mk('rect', { x: 2040, y: 70, w: 300, h: 210, r: 26, fill: '#ffffff', name: 'Logo-Feld', sh: { x: 0, y: 8, b: 24, c: '#000000', a: .25 } }), lg = logoEl('ci:logo', 0, 100, 150, 250); lg.x = 2040 + (300 - lg.w) / 2; lg.y = 70 + (210 - lg.h) / 2; A.push(chip, lg);
  const bg = uid(); A.push(mk('ellipse', { x: 2640, y: 980, w: 310, h: 310, fill: HP.sig, gid: bg, rot: -8, name: 'Badge', sh: { x: 0, y: 10, b: 26, c: '#000000', a: .3 } }), T({ text: 'Schnupper-\ntraining\njeden 1. Samstag', font: DC, weight: 800, size: 40, upper: true, color: '#ffffff', lh: 1.02, x: 2665, y: 1058, w: 260, rot: -8, gid: bg, name: 'Badge-Text' }));
  const h1 = head(sv('headline', 'Komm an Bord.'), 2050, 1420, 900, '#ffffff', 170);
  A.push(eyebrow(p.name || 'Unser Verein', 2050, 1360, 880, HP.gold), h1, L({ text: p.claim || 'Segeln, Rudern und Wassersport am Cospudener See', size: 38, weight: 500, color: HP.soft, lh: 1.35, x: 2050, y: Math.min(1760, bot(h1) + 30), w: 860, name: 'Claim' }), mk('rect', { x: 2050, y: 1910, w: 80, h: 8, fill: HP.sig, name: 'Strich' }), L({ text: web, size: 34, weight: 700, color: '#ffffff', x: 2050, y: 1940, w: 860, name: 'Website' }));
  /* ================= INNENSEITE ================= */
  const I = [mk('rect', { x: -40, y: -40, w: 3050, h: 2180, fill: HP.foam, name: 'Innenfläche' })];
  /* S. 2 – Was ist Seesport? */
  const h2 = head('Was ist Seesport?', 80, 205, 840); I.push(eyebrow('Seesport', 80, 150, 840), h2);
  const t2 = L({ text: 'Seesport verbindet maritime Tradition mit modernem, vielseitigem Wettkampf. Wir trainieren und starten bei regionalen und bundesweiten Wettkämpfen in allen Disziplinen des Deutschen Seesportverbandes (DSSV).', size: 34, weight: 500, color: HP.ink, x: 80, y: bot(h2) + 45, w: 840, name: 'Text Seesport' });
  const t2b = L({ text: 'Ob Segeln, Rudern, Schwimmen oder Präzision an Land – bei uns zählt das Team.', size: 34, weight: 700, color: HP.navy, x: 80, y: bot(t2) + 70, w: 840, name: 'Text Team' });
  const py = Math.max(bot(t2b) + 60, 900); I.push(t2, t2b, photo({ slot: 'photo2', x: 80, y: py, w: 840, h: 1940 - py, r: 34, name: 'Foto Training' }), mk('rect', { x: 110, y: 1850, w: 380, h: 64, r: 32, fill: HP.sig, name: 'Foto-Etikett' }), T({ text: 'Training am See', font: B, weight: 700, size: 30, color: '#ffffff', x: 110, y: 1865, w: 380, name: 'Foto-Etikett Text' }));
  /* S. 3 – Disziplinen */
  const h3 = head('Unsere Disziplinen', 1050, 205, 900); I.push(eyebrow('Sechs Disziplinen, ein Team', 1050, 150, 900), h3);
  { const y0 = Math.max(470, bot(h3) + 60), ch = Math.min(490, (1960 - y0) / 3 - 26);
    [['boot', 'Segeln', 'Auf Jolle und Kutter – vom See bis auf die Ostsee.', HP.sea], ['kutter', 'Rudern', 'Kutterrudern im Team, auch gemischt.', HP.navy], ['schwimmer', 'Schwimmen', 'Kraft im Wasser und Sicherheit auf dem See.', HP.teal], ['laeufer', 'Geländelauf', 'Ausdauer an Land: Laufen rund um den See.', HP.gold], ['knoten', 'Knoten auf Zeit', 'Präzision und Tempo: sauber und schnell.', HP.sig], ['ziel', 'Wurfleine', 'Treffsicher: die Leine ins Ziel werfen.', HP.sea]].forEach(([ic, t, d, c], i) => {
      const x = 1050 + (i % 2) * 455, y = y0 + Math.floor(i / 2) * (ch + 26), g = uid(), tt = L({ text: t, font: DC, weight: 700, size: 44, upper: true, color: HP.navy, lh: 1, x: x + 36, y: y + 170, w: 360, gid: g, name: t });
      I.push(Object.assign(card(x, y, 430, ch), { gid: g }), ...icoTile(ic, x + 36, y + 36, 104, c).map(e => (e.gid = g, e)), tt, L({ text: d, size: 29, weight: 500, color: HP.mute, lh: 1.36, x: x + 36, y: bot(tt) + 12, w: 362, gid: g, name: t + ' Text' }));
    }); }
  /* S. 4 – Training & Mitgliedschaft */
  const h4 = head('Werde Teil des Teams!', 2060, 205, 860); I.push(eyebrow('Training', 2060, 150, 860), h4);
  let cy = Math.max(470, bot(h4) + 55);
  const tg = uid(), times = lines(sv('points', 'Mittwoch | 17:30 – 19:30 Uhr\nFreitag | 17:30 – 19:30 Uhr\nSamstag | 10:00 – 12:00 Uhr'), 4), tH = 120 + times.length * 100;
  I.push(card(2060, cy, 850, tH, HP.navy, { gid: tg }), L({ text: 'Trainingszeiten', font: DC, weight: 700, size: 48, upper: true, color: HP.gold, x: 2110, y: cy + 36, w: 760, gid: tg, name: 'Trainingszeiten' }));
  times.forEach((r, i) => { const [a, b] = cells(r), y = cy + 115 + i * 100; I.push(L({ text: a, size: 36, weight: 700, color: '#ffffff', x: 2110, y: y + 18, w: 330, gid: tg, name: 'Tag' }), T({ text: b || '', font: B, size: 36, weight: 600, align: 'right', color: '#ffffff', x: 2420, y: y + 18, w: 440, gid: tg, name: 'Uhrzeit' })); if (i < times.length - 1) I.push(mk('rect', { x: 2110, y: y + 88, w: 750, h: 2, fill: '#ffffff', op: .15, gid: tg, name: 'Linie' })); });
  cy += tH + 35; const sg = uid(); I.push(card(2060, cy, 850, 190, HP.sig, { gid: sg }), L({ text: 'Schnuppertraining', font: DC, weight: 800, size: 46, upper: true, color: '#ffffff', x: 2110, y: cy + 28, w: 760, gid: sg, name: 'Schnupper-Titel' }), L({ text: 'jeden ersten Samstag im Monat – einfach vorbeikommen!', size: 31, weight: 600, color: '#ffffff', lh: 1.3, x: 2110, y: cy + 95, w: 760, gid: sg, name: 'Schnupper-Text' }));
  cy += 245; I.push(L({ text: 'Mitgliedschaft', font: DC, weight: 700, size: 48, upper: true, color: HP.navy, x: 2060, y: cy, w: 860, name: 'Mitgliedschaft' }));
  ['Zugang zu den Vereinsbooten', 'Erfahrene Trainer', 'Ein Team, das zusammen wächst', 'Familienfreundliche Beiträge'].forEach((t, i) => { const y = cy + 75 + i * 80; I.push(...checkEl(2060, y, 56, HP.teal), L({ text: t, size: 33, weight: 600, color: HP.ink, x: 2140, y: y + 8, w: 780, name: 'Vorteil ' + (i + 1) })); });
  I.push(...qrSet(p.yt ? 'https://www.youtube.com/' + (p.yt.startsWith('@') ? p.yt : '@' + p.yt) : url, 2060, 1775, 190, { bracket: HP.sig }), L({ text: 'Seesportschule', font: DC, weight: 700, size: 40, upper: true, color: HP.navy, x: 2290, y: 1790, w: 630, name: 'Seesportschule' }), L({ text: 'Knoten-Videos & Regel-Quiz zum Mitmachen', size: 29, weight: 500, color: HP.mute, lh: 1.3, x: 2290, y: 1848, w: 620, name: 'Seesportschule Text' }));
  return { pages: [{ bg: HP.foam, els: A, folds: [970 / 2970, 1970 / 2970], flabels: ['Klappe (S. 5)', 'Rückseite (S. 6)', 'Titel (S. 1)'] }, { bg: HP.foam, els: I, folds: [1000 / 2970, 2000 / 2970], flabels: ['Innen links (S. 2)', 'Innen Mitte (S. 3)', 'Klappe innen (S. 4)'] }] };
};

/* ===== Canvas-Rendering ===== */
function rr(x, w, h, r) { r = Math.min(r || 0, w / 2, h / 2); x.beginPath(); if (x.roundRect) x.roundRect(0, 0, w, h, r); else x.rect(0, 0, w, h); }
function canvasFill(x, el) {
  if (el.grad) {
    const g = el.grad, st = gradStops(el); let gr;
    if (g.type === 'radial') gr = x.createRadialGradient(el.w / 2, el.h / 2, 0, el.w / 2, el.h / 2, Math.max(el.w, el.h) / 2);
    else { const a = (g.angle || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); gr = x.createLinearGradient(el.w * (.5 - c / 2), el.h * (.5 - s / 2), el.w * (.5 + c / 2), el.h * (.5 + s / 2)); }
    st.forEach(s => gr.addColorStop(s.pos, rgba(s.c, s.a))); return gr;
  }
  const c = col(el.fill); return c ? c : null;
}
async function drawEl(x, el, o = {}) {
  if (el.hidden) return; const RS = o.rs || 1; x.save();
  if (!o.noTr) { x.globalAlpha = el.op ?? 1; x.translate(el.x + el.w / 2, el.y + el.h / 2); x.rotate((el.rot || 0) * Math.PI / 180); x.translate(-el.w / 2, -el.h / 2); if (el.blend && el.blend !== 'normal') x.globalCompositeOperation = el.blend; }
  if (el.flipH || el.flipV) { x.translate(el.w / 2, el.h / 2); x.scale(el.flipH ? -1 : 1, el.flipV ? -1 : 1); x.translate(-el.w / 2, -el.h / 2); }
  if (el.sh && !o.noShadow) { x.shadowColor = rgba(col(el.sh.c) || '#000', el.sh.a ?? .35); x.shadowOffsetX = el.sh.x * RS; x.shadowOffsetY = el.sh.y * RS; x.shadowBlur = (el.sh.b || 0) * RS; }
  const fill = canvasFill(x, el), stroke = el.stroke && el.sw > 0 ? col(el.stroke) : null;
  const paint = (path, rule) => { if (fill) { x.fillStyle = fill; path ? x.fill(path, rule) : x.fill(); } if (stroke) { if (fill) x.shadowColor = 'transparent'; x.strokeStyle = stroke; x.lineWidth = el.sw; x.lineCap = el.cap || 'round'; x.lineJoin = 'round'; if (el.dash === 'dash') x.setLineDash([el.sw * 3, el.sw * 2]); if (el.dash === 'dot') { x.setLineDash([0.01, el.sw * 2]); x.lineCap = 'round'; } path ? x.stroke(path) : x.stroke(); } };
  if (el.type === 'rect') { rr(x, el.w, el.h, el.r); paint(); }
  if (el.type === 'ellipse') { x.beginPath(); x.ellipse(el.w / 2, el.h / 2, el.w / 2, el.h / 2, 0, 0, Math.PI * 2); paint(); }
  if (el.type === 'tri') { x.beginPath(); x.moveTo(el.w / 2, 0); x.lineTo(el.w, el.h); x.lineTo(0, el.h); x.closePath(); paint(); }
  if (el.type === 'wave') paint(new Path2D(wavePath(el)), 'nonzero');
  if (el.type === 'path') paint(new Path2D(pathD(el)), el.rule === 'nonzero' ? 'nonzero' : 'evenodd');
  if (el.type === 'text') {
    const L = layout(el); x.font = fontStr(el); x.textBaseline = 'alphabetic'; if ('letterSpacing' in x) x.letterSpacing = (el.ls || 0) + 'px';
    x.textAlign = el.align === 'center' ? 'center' : el.align === 'right' ? 'right' : 'left'; const ax = el.align === 'center' ? el.w / 2 : el.align === 'right' ? el.w : 0;
    const base = (L.lh - el.size) / 2 + el.size * .8;
    if (el.hl && el.hl.c) { const pad = el.hl.pad ?? el.size * .25, rad = el.hl.r ?? el.size * .2; x.fillStyle = rgba(col(el.hl.c), el.hl.a ?? 1); L.lines.forEach((ln, i) => { if (!ln) return; const w = L.meas(ln), x0 = el.align === 'center' ? (el.w - w) / 2 : el.align === 'right' ? el.w - w : 0; x.beginPath(); const rw = w + pad * 2, rh = el.size * 1.15 + pad * .7; x.save(); x.translate(x0 - pad, i * L.lh + (L.lh - el.size * 1.15) / 2 - pad * .35); if (x.roundRect) x.roundRect(0, 0, rw, rh, Math.min(rad, rh / 2)); else x.rect(0, 0, rw, rh); x.fill(); x.restore(); }); x.shadowColor = 'transparent'; }
    if (el.ts && el.ts.w > 0) { x.strokeStyle = col(el.ts.c); x.lineWidth = el.ts.w * 2; x.lineJoin = 'round'; L.lines.forEach((ln, i) => x.strokeText(ln, ax, i * L.lh + base)); if (!el.hl) x.shadowColor = 'transparent'; }
    const tc = col(el.color); if (tc) { x.fillStyle = tc; L.lines.forEach((ln, i) => x.fillText(ln, ax, i * L.lh + base)); }
  }
  if (el.type === 'image') await drawImg(x, el, RS);
  x.restore();
}
async function drawImg(x, el, RS) {
  const info = elImg(el);
  if (!info && String(el.img).startsWith('ci:logo')) {
    const light = el.img === 'ci:logoLight'; rr(x, el.w, el.h, el.h * .18); x.fillStyle = light ? 'rgba(255,255,255,.16)' : prof().colors.primary; x.fill(); x.shadowColor = 'transparent';
    const fs = Math.min(el.h * .42, el.w * .84 / Math.max(.01, textW(prof().short, 1, 800, 'ci:head'))); x.fillStyle = '#fff'; x.font = `800 ${fs}px "${prof().fontHead}", sans-serif`; x.textAlign = 'center'; x.fillText(prof().short, el.w / 2, el.h / 2 + fs * .35); return;
  }
  const clip = () => { if (el.mask && el.mask !== 'none') return new Path2D(maskD(el)); const p = new Path2D(); const r = Math.min(el.r || 0, el.w / 2, el.h / 2); if (r > 0 && p.roundRect) p.roundRect(0, 0, el.w, el.h, r); else p.rect(0, 0, el.w, el.h); return p; };
  if (!info) { x.fillStyle = '#cfd6de'; x.fill(clip()); return; }
  const im = (LIVE && LIVE[el.img]) || await loadImg(info.src), pl = imgPlace(el, info.w || im.naturalWidth, info.h || im.naturalHeight), flt = cssFilter(el), fade = el.fade && el.fade.dir && el.fade.dir !== 'none';
  if (!fade && !el.sh) { x.save(); x.clip(clip()); if (flt) x.filter = flt; x.drawImage(im, pl.x, pl.y, pl.w, pl.h); x.restore(); return; }
  // Offscreen: Filter, Ausblenden, Schatten
  const sc = Math.min(4, Math.max(1, RS)), oc = document.createElement('canvas'); oc.width = Math.max(1, Math.round(el.w * sc)); oc.height = Math.max(1, Math.round(el.h * sc));
  const o = oc.getContext('2d'); o.scale(sc, sc); o.save(); o.clip(clip()); if (flt) o.filter = flt; o.drawImage(im, pl.x, pl.y, pl.w, pl.h); o.restore();
  if (fade) {
    const a = clamp(el.fade.amt ?? .5, .05, 1), d = el.fade.dir; let g;
    if (d === 'edge') g = o.createRadialGradient(el.w / 2, el.h / 2, 0, el.w / 2, el.h / 2, Math.max(el.w, el.h) * .55);
    else { const m = { bottom: [0, 0, 0, el.h], top: [0, el.h, 0, 0], right: [0, 0, el.w, 0], left: [el.w, 0, 0, 0] }[d]; g = o.createLinearGradient(...m); }
    g.addColorStop(1 - a, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); o.globalCompositeOperation = 'destination-in'; o.fillStyle = g; o.fillRect(0, 0, el.w, el.h);
  }
  x.drawImage(oc, 0, 0, el.w, el.h);
}
function bleedClone(el, b, W, Hh) {
  if (!b || (el.rot % 360) || !['rect', 'image', 'wave'].includes(el.type) || el.hidden) return el;
  const c = { ...el }; const t = .6;
  if (el.x <= t) { c.x -= b; c.w += b; } if (el.y <= t) { c.y -= b; c.h += b; }
  if (el.x + el.w >= W - t) c.w += b; if (el.y + el.h >= Hh - t) c.h += b;
  return c;
}
function safeScale(w, h, s) { while ((w * s > 16000 || h * s > 16000 || w * h * s * s > 1.6e8) && s > .05) s *= .9; return s; }
async function renderCanvas(o = {}) {
  await loadFonts(); const d = o.doc || S.doc, pg = d.pages[o.pg ?? S.pg], b = o.bleed && d.print ? d.print.bleed * PXMM : 0;
  const W = d.w + 2 * b, Hh = d.h + 2 * b, s = safeScale(W, Hh, o.scale || 1); o.used = s;
  const c = document.createElement('canvas'); c.width = Math.round(W * s); c.height = Math.round(Hh * s);
  const x = c.getContext('2d'); x.scale(s, s); x.translate(b, b);
  const bg = col(pg.bg); if (bg) { x.fillStyle = bg; x.fillRect(-b, -b, W, Hh); } else if (o.opaque) { x.fillStyle = '#ffffff'; x.fillRect(-b, -b, W, Hh); }
  for (const el of pg.els) await drawEl(x, bleedClone(el, b, d.w, d.h), { rs: s });
  if (s < (o.scale || 1) * .99) toast(`Hinweis: Auflösung wegen Größe auf ${Math.round(s * 96)} dpi reduziert`, 5000);
  return c;
}
const toBlob = (c, t, q) => new Promise(r => c.toBlob(r, t, q));
const blobBytes = async b => new Uint8Array(await b.arrayBuffer());
async function rasterEl(el) {
  const s = 2, c = document.createElement('canvas'); c.width = Math.max(1, Math.round(el.w * s)); c.height = Math.max(1, Math.round(el.h * s)); const x = c.getContext('2d'); x.scale(s, s);
  await drawEl(x, el, { noTr: true, noShadow: true, rs: s }); return { bytes: await blobBytes(await toBlob(c, 'image/png')), ext: 'png', pxW: c.width, pxH: c.height };
}
async function imgBytes(src) {
  try { const r = await fetch(src); const b = await r.blob(); if (/jpe?g|png/.test(b.type)) { const im = await loadImg(src); return { bytes: await blobBytes(b), ext: b.type.includes('png') ? 'png' : 'jpeg', pxW: im.naturalWidth, pxH: im.naturalHeight }; } } catch (e) { }
  const im = await loadImg(src), c = document.createElement('canvas'); c.width = im.naturalWidth || 1000; c.height = im.naturalHeight || 1000; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
  return { bytes: await blobBytes(await toBlob(c, 'image/png')), ext: 'png', pxW: c.width, pxH: c.height };
}
const b64 = bytes => { let s = ''; for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 32768)); return btoa(s); };

/* ===== Export ===== */
async function saveFile(filename, data) {
  if (DL) { try { await DL.save({ filename, data }); toast('Gespeichert: ' + filename); } catch (e) { if (e?.code !== 'declined') toast('Speichern nicht möglich: ' + (e?.message || e?.code || '')); } return; }
  try { const blob = data instanceof Blob ? data : new Blob([data]); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); } catch (e) { toast('Download ist in dieser Ansicht nicht möglich.'); }
}
const fname = () => { const hl = S.doc.pages[0].els.find(e => e.slot === 'headline' || e.slot === 'name')?.text || S.pname || 'design'; return (P[S.inst].short + '_' + hl).toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) + '_' + (SCREEN[S.fmt] || PRINT[S.fmt] ? S.fmt : 'eigen'); };
async function pptxItems(pg) {
  const items = [];
  for (const el of pg.els) {
    if (el.hidden) continue;
    const b = { x: el.x, y: el.y, w: el.w, h: el.h, rot: el.rot || 0, alpha: el.op ?? 1, name: el.name, flipH: !!el.flipH, flipV: !!el.flipV, shadow: el.sh ? { x: el.sh.x, y: el.sh.y, blur: el.sh.b, color: col(el.sh.c), alpha: el.sh.a } : null };
    const fill = el.grad ? { type: el.grad.type, angle: el.grad.angle || 0, stops: gradStops(el) } : col(el.fill);
    const st = { stroke: el.sw > 0 ? col(el.stroke) : null, strokeW: el.sw, dash: el.dash, cap: el.cap };
    if (el.type === 'rect' || el.type === 'ellipse') items.push({ ...b, ...st, kind: el.type, fill, radius: el.type === 'rect' ? el.r : 0 });
    else if (el.type === 'path') { const sx = el.w / el.bw, sy = el.h / el.bh; items.push({ ...b, ...st, kind: 'path', fill, subs: el.subs.map(s => ({ c: s.c, n: s.n.map(n => n.map((v, i) => v * (i % 2 ? sy : sx))) })) }); }
    else if (el.type === 'tri' || el.type === 'wave') { const subs = presetSubs(el.type === 'tri' ? 'tri' : 'wave', el.w, el.h, { n: el.n, amp: el.amp, phase: el.phase }); items.push({ ...b, ...st, kind: 'path', fill, subs }); }
    else if (el.type === 'text') {
      if (el.hl && el.hl.c) { const L = layout(el), pad = el.hl.pad ?? el.size * .25, rad = el.hl.r ?? el.size * .2; L.lines.forEach((ln, i) => { if (!ln) return; const w = L.meas(ln), x0 = el.align === 'center' ? (el.w - w) / 2 : el.align === 'right' ? el.w - w : 0; const lx = x0 - pad, ly = i * L.lh + (L.lh - el.size * 1.15) / 2 - pad * .35, rw = w + pad * 2, rh = el.size * 1.15 + pad * .7; const c = l2d(el, lx + rw / 2, ly + rh / 2); items.push({ ...b, shadow: null, kind: 'rect', x: c.x - rw / 2, y: c.y - rh / 2, w: rw, h: rh, fill: col(el.hl.c), alpha: (el.hl.a ?? 1) * (el.op ?? 1), radius: rad, name: el.name + ' Hintergrund' }); }); }
      items.push({ ...b, h: el.h * 1.08, kind: 'text', text: shown(el), font: fnt(el.font), sizePx: el.size, bold: el.weight >= 600, italic: !!el.italic, color: col(el.color), align: el.align, lineHeight: el.lh, letterSpacingPx: el.ls || 0, textStroke: el.ts && el.ts.w > 0 ? { c: col(el.ts.c), w: el.ts.w } : null });
    }
    else if (el.type === 'image') {
      const info = elImg(el);
      if (!info && String(el.img).startsWith('ci:logo')) items.push({ ...b, kind: 'pic', img: await rasterEl(el), fit: 'fill' });
      else if (!info) items.push(el.mask && el.mask !== 'none' ? { ...b, kind: 'pic', img: await rasterEl(el), fit: 'fill', name: el.name + ' (Platzhalter)' } : { ...b, kind: 'rect', fill: '#CFD6DE', radius: el.r, name: el.name + ' (Platzhalter)' });
      else if (imgNeedsRaster(el)) items.push({ ...b, flipH: false, flipV: false, kind: 'pic', img: await rasterEl(el), fit: 'fill' });
      else { const im = await imgBytes(info.src); if (el.fit === 'contain') { const s = Math.min(el.w / im.pxW, el.h / im.pxH), w = im.pxW * s, h = im.pxH * s; items.push({ ...b, x: el.x + (el.w - w) / 2, y: el.y + (el.h - h) / 2, w, h, kind: 'pic', img: im, fit: 'fill' }); } else items.push({ ...b, kind: 'pic', img: im, fit: 'cover' }); }
    }
  }
  return items;
}
async function exportPPTX() {
  await loadFonts(); const slides = [];
  for (const pg of S.doc.pages) slides.push({ bg: col(pg.bg), items: await pptxItems(pg) });
  if (S.doc.pages.some(p => p.els.some(e => e.blend && e.blend !== 'normal'))) toast('Hinweis: Mischmodi kennt PowerPoint/Canva nicht – diese Ebenen erscheinen dort normal.', 5000);
  await saveFile(fname() + '.pptx', OeffiPptx.buildPptx({ w: S.doc.w, h: S.doc.h, title: fname(), fontHead: prof().fontHead, fontBody: prof().fontBody, slides }));
}
async function svgString(pgIdx) {
  const d = S.doc, pg = d.pages[pgIdx];
  for (const el of pg.els) { const info = el.type === 'image' && elImg(el); if (info && !info.data) { try { if (info.src.startsWith('data:')) info.data = info.src; else { const im = await imgBytes(info.src); info.data = `data:image/${im.ext};base64,` + b64(im.bytes); } } catch (e) { } } }
  const fonts = [...new Set(pg.els.filter(e => e.type === 'text').map(e => fnt(e.font)).concat(prof().fontHead))].map(f => 'family=' + f.replace(/ /g, '+') + ':wght@400;600;700;800;900').join('&amp;');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${d.w}" height="${d.h}" viewBox="0 0 ${d.w} ${d.h}"><style>@import url('https://fonts.googleapis.com/css2?${fonts}&amp;display=swap');</style>${pageSvg(pg, 'export')}</svg>`;
}
async function buildPrintPdf() {
  const d = S.doc, pr = d.print, mm = 2.83465, bl = pr.bleed * mm, slug = pr.marks !== false ? 10 * mm : 0, tw = pr.wmm * mm, th = pr.hmm * mm, pages = [];
  for (let i = 0; i < d.pages.length; i++) {
    const o = { scale: pr.dpi / 96, bleed: true, pg: i, opaque: true }; const c = await renderCanvas(o);
    const jpg = await blobBytes(await toBlob(c, 'image/jpeg', .93));
    const W = tw + 2 * bl + 2 * slug, Hh = th + 2 * bl + 2 * slug, trim = [slug + bl, slug + bl, slug + bl + tw, slug + bl + th];
    const info = `Oeffikoje · ${fmtName()} · Endformat ${fmtMM(pr.wmm)} x ${fmtMM(pr.hmm)} · Beschnitt ${pr.bleed} mm · ${Math.round(o.used * 96)} dpi · Seite ${i + 1}/${d.pages.length}`;
    pages.push({ w: W, h: Hh, trim, bleed: [slug, slug, slug + tw + 2 * bl, slug + th + 2 * bl], img: { bytes: jpg, w: c.width, h: c.height }, imgRect: [slug, slug, tw + 2 * bl, th + 2 * bl], ops: slug ? OeffiPdf.marks(trim, bl, info, (d.pages[i].folds || []).map(f => f * tw)) : '' });
    await tick();
  }
  return OeffiPdf.buildPdf(pages, { title: fname() });
}
async function buildScreenPdf() {
  const d = S.doc, pages = [];
  for (let i = 0; i < d.pages.length; i++) { const c = await renderCanvas({ scale: 2, pg: i, opaque: true }); const jpg = await blobBytes(await toBlob(c, 'image/jpeg', .92)); const W = d.w * .75, Hh = d.h * .75; pages.push({ w: W, h: Hh, img: { bytes: jpg, w: c.width, h: c.height }, imgRect: [0, 0, W, Hh] }); }
  return OeffiPdf.buildPdf(pages, { title: fname() });
}
$('#expBtn').addEventListener('click', e => { e.stopPropagation(); renderMenu(); $('#menu').classList.toggle('on'); });
document.addEventListener('click', e => { if (!e.target.closest('#menu')) $('#menu').classList.remove('on'); });
function renderMenu() {
  const pr = isPrint(), n = S.doc.pages.length;
  $('#menu').innerHTML = `<button data-exp="pptx"><b>Für Canva (PowerPoint .pptx)</b><span>Jede Ebene bleibt einzeln bearbeitbar${n > 1 ? `, ${n} Seiten` : ''}</span></button>
  ${pr ? `<button data-exp="pdfp"><b>Druck-PDF</b><span>Mit ${S.doc.print.bleed} mm Beschnitt${S.doc.print.marks !== false ? ' und Schnittmarken' : ''}, ${S.doc.print.dpi} dpi</span></button>` : `<button data-exp="pdf"><b>PDF</b><span>Alle Seiten, z. B. zum Weiterleiten</span></button>`}
  <button data-exp="png"><b>PNG${col(page().bg) ? '' : ' (transparent)'}</b><span>Aktuelle Seite${pr ? ` in ${Math.min(S.doc.print.dpi, 150)} dpi` : ` in ${S.expScale}× Größe`}</span></button>
  ${n > 1 ? '<button data-exp="zip"><b>Alle Seiten als PNG (ZIP)</b><span>Ohne Unterordner</span></button>' : ''}
  <button data-exp="video"><b>Video / Diashow (MP4)</b><span>${n > 1 ? n + ' Seiten nacheinander' : 'Diese Seite'}${S.doc.pages.some(p => p.els.some(e => isVid(e.img))) ? ', Clips laufen mit' : ''} – fürs Reel oder die Story</span></button>
  <button data-exp="jpg"><b>JPG</b><span>Kleinere Datei, z. B. für WhatsApp oder die Homepage</span></button>
  <button data-exp="svg"><b>SVG-Vektor</b><span>Ebenen als benannte Gruppen</span></button>
  <button data-exp="json"><b>Projektdatei (.json)</b><span>Später hier weiterbearbeiten</span></button>
  ${pr ? '' : `<div class="seg" style="margin:6px 10px">${[1, 2, 3].map(s => `<button data-xs="${s}" class="${S.expScale === s ? 'on' : ''}">${s}×</button>`).join('')}</div>`}
  <p class="hint" style="margin:6px 10px 2px">In Canva: <b>Erstellen → Importieren</b> und die .pptx hochladen. Texte, Formen, Vektoren und Bilder kommen als eigene Elemente an.</p>`;
}
$('#menu').addEventListener('click', async e => {
  const xs = e.target.closest('[data-xs]'); if (xs) { S.expScale = +xs.dataset.xs; renderMenu(); return; }
  const b = e.target.closest('[data-exp]'); if (!b) return; $('#menu').classList.remove('on'); const k = b.dataset.exp; if (k === 'video') return videoDialog(S.doc); toast('Export wird erstellt …', 8000); await tick();
  try {
    const pngScale = isPrint() ? Math.min(S.doc.print.dpi, 150) / 96 : S.expScale;
    if (k === 'pptx') await exportPPTX();
    if (k === 'pdfp') await saveFile(fname() + '_druck.pdf', await buildPrintPdf());
    if (k === 'pdf') await saveFile(fname() + '.pdf', await buildScreenPdf());
    if (k === 'png') await saveFile(fname() + (S.doc.pages.length > 1 ? '_s' + (S.pg + 1) : '') + '.png', await toBlob(await renderCanvas({ scale: pngScale }), 'image/png'));
    if (k === 'zip') { const files = []; for (let i = 0; i < S.doc.pages.length; i++) files.push({ name: `${fname()}_s${i + 1}.png`, data: await blobBytes(await toBlob(await renderCanvas({ scale: pngScale, pg: i }), 'image/png')) }); await saveFile(fname() + '_seiten.zip', OeffiPptx.zip(files)); }
    if (k === 'jpg') await saveFile(fname() + '.jpg', await toBlob(await renderCanvas({ scale: pngScale, opaque: true }), 'image/jpeg', .9));
    if (k === 'svg') await saveFile(fname() + '.svg', await svgString(S.pg));
    if (k === 'json') await exportJSON();
  } catch (err) { console.error(err); toast('Export fehlgeschlagen: ' + (err?.message || err)); }
});

/* ===== SVG-Import (abtasten → Bézier-Knoten) ===== */
let svgMode = 'paths';
const fileSvg = fileInput('.svg,image/svg+xml');
fileSvg.addEventListener('change', () => { const f = fileSvg.files[0]; if (f) importSVGFile(f, svgMode); });
async function importSVGFile(f, mode) {
  const txt = await f.text();
  if (mode === 'image') { const src = 'data:image/svg+xml;base64,' + b64(new TextEncoder().encode(txt)); const im = await loadImg(src).catch(() => null); const id = 'i' + uid(); IMG[id] = { src, w: im?.naturalWidth || 800, h: im?.naturalHeight || 800, svg: true }; const s = Math.min(S.doc.w * .6 / IMG[id].w, S.doc.h * .6 / IMG[id].h); addEl(mk('image', { img: id, fit: 'contain', w: r1(IMG[id].w * s), h: r1(IMG[id].h * s), x: r1((S.doc.w - IMG[id].w * s) / 2), y: r1((S.doc.h - IMG[id].h * s) / 2), name: f.name.replace(/\.svg$/i, '') })); return; }
  insertSVGPaths(txt, f.name.replace(/\.svg$/i, ''), false);
}
const parseCol = c => { if (!c || c === 'none' || c.startsWith('url')) return null; const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const v = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); if (v.length > 3 && v[3] === 0) return null; return { hex: rgbHex(v.slice(0, 3)).toUpperCase(), a: v.length > 3 ? v[3] : 1 }; };
function sampleSVG(markup) {
  const host = document.createElement('div'); host.style.cssText = 'position:fixed;left:-20000px;top:0;width:10px;height:10px;overflow:hidden;opacity:0;pointer-events:none';
  const doc = new DOMParser().parseFromString(markup, 'image/svg+xml'); let svg = doc.querySelector('svg'); if (!svg) throw new Error('Keine SVG-Datei');
  svg.querySelectorAll('script,foreignObject,style[src]').forEach(n => n.remove()); svg.querySelectorAll('*').forEach(n => [...n.attributes].forEach(a => { if (/^on/i.test(a.name) || /javascript:/i.test(a.value)) n.removeAttribute(a.name); }));
  svg = document.importNode(svg, true); host.appendChild(svg); document.body.appendChild(host);
  let vb = svg.viewBox && svg.viewBox.baseVal && svg.viewBox.baseVal.width ? svg.viewBox.baseVal : null;
  const W = vb ? vb.width : parseFloat(svg.getAttribute('width')) || 300, Hh = vb ? vb.height : parseFloat(svg.getAttribute('height')) || 300;
  svg.setAttribute('width', W); svg.setAttribute('height', Hh); host.style.width = W + 'px'; host.style.height = Hh + 'px';
  const diag = Math.hypot(W, Hh), out = [];
  for (const g of svg.querySelectorAll('path,rect,circle,ellipse,line,polyline,polygon')) {
    if (g.closest('defs,clipPath,mask,symbol,pattern,marker')) continue;
    const cs = getComputedStyle(g); if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    let len = 0; try { len = g.getTotalLength(); } catch (e) { continue; } if (!len) continue;
    const m = g.getCTM(); const N = clamp(Math.ceil(len / (diag / 900)), 16, 5000), step = len / N, subs = [];
    let cur = [], prev = null;
    for (let i = 0; i <= N; i++) { const p = g.getPointAtLength(Math.min(len, i * step)); if (prev && Math.hypot(p.x - prev.x, p.y - prev.y) > step * 2.5) { if (cur.length > 1) subs.push(cur); cur = []; } const q = m ? p.matrixTransform(m) : p; cur.push([q.x, q.y]); prev = p; }
    if (cur.length > 1) subs.push(cur);
    const fill = parseCol(cs.fill), stroke = parseCol(cs.stroke), sw = parseFloat(cs.strokeWidth) || 0, op = parseFloat(cs.opacity) * (parseFloat(cs.fillOpacity) || 1);
    const tag = g.tagName.toLowerCase(), forceClosed = ['rect', 'circle', 'ellipse', 'polygon'].includes(tag);
    const res = subs.map(pts => { const closed = forceClosed || Math.hypot(pts[0][0] - pts[pts.length - 1][0], pts[0][1] - pts[pts.length - 1][1]) < step * 1.6; let s = OeffiTrace.rdp(pts, diag / 2500); if (closed && s.length > 3) s = s.slice(0, -1); return { c: closed && !!fill, n: OeffiTrace.toNodes(s, closed, 48, true) }; }).filter(s => s.n.length > 1);
    if (res.length) out.push({ subs: res, fill: fill && fill.hex, stroke: stroke && stroke.hex, sw: stroke ? sw * (m ? Math.hypot(m.a, m.b) : 1) : 0, op: isNaN(op) ? 1 : op, rule: cs.fillRule === 'nonzero' ? 'nonzero' : 'evenodd', cap: cs.strokeLinecap });
  }
  host.remove(); return { items: out, W, Hh };
}
function insertSVGPaths(markup, name, isIcon) {
  let r; try { r = sampleSVG(markup); } catch (e) { toast('SVG konnte nicht gelesen werden'); return; }
  if (!r.items.length) { toast('Keine Formen in der SVG gefunden – als Vektorbild importieren?'); return; }
  const all = r.items.flatMap(i => i.subs), bb = subsBBox(all), bw = Math.max(1, bb.x1 - bb.x0), bh = Math.max(1, bb.y1 - bb.y0);
  const target = Math.min(S.doc.w, S.doc.h) * (isIcon ? .32 : .6), s = target / Math.max(bw, bh), ox = (S.doc.w - bw * s) / 2, oy = (S.doc.h - bh * s) / 2, g = uid(), ids = [];
  const mapC = c => !c ? null : (isIcon && c === '#000000') ? 'ci:primary' : c;
  for (const it of r.items) {
    const subsDoc = it.subs.map(sb => ({ c: sb.c, n: sb.n.map(n => n.map((v, i) => i % 2 ? oy + (v - bb.y0) * s : ox + (v - bb.x0) * s)) }));
    const b = subsBBox(subsDoc), w = Math.max(1, b.x1 - b.x0), h = Math.max(1, b.y1 - b.y0);
    const el = mk('path', { x: r1(b.x0), y: r1(b.y0), w: r1(w), h: r1(h), bw: w, bh: h, subs: subsDoc.map(sb => ({ c: sb.c, n: sb.n.map(n => n.map((v, i) => r2(v - (i % 2 ? b.y0 : b.x0)))) })), fill: mapC(it.fill), stroke: mapC(it.stroke), sw: r1(it.sw * s), op: it.op, rule: it.rule, cap: it.cap || 'round', name: name + (r.items.length > 1 ? ' ' + (ids.length + 1) : '') });
    if (r.items.length > 1) el.gid = g; els().push(el); ids.push(el.id);
  }
  S.sel = ids; renderStage(); commit(); renderProps(); toast(`${ids.length} Vektorpfad(e) eingefügt`);
}

/* ===== Vektorisieren ===== */
let traceWorker = null;
function traceAsync(data, w, h, opts) {
  return new Promise((res, rej) => {
    try { if (!traceWorker) traceWorker = new Worker('trace.js'); } catch (e) { traceWorker = false; }
    if (!traceWorker) { try { res(OeffiTrace.trace(data, w, h, opts)); } catch (e) { rej(e); } return; }
    const id = uid(), t = setTimeout(() => { traceWorker.terminate(); traceWorker = false; try { res(OeffiTrace.trace(data, w, h, opts)); } catch (e) { rej(e); } }, 45000);
    const on = e => { if (e.data.id !== id) return; clearTimeout(t); traceWorker.removeEventListener('message', on); e.data.err ? rej(new Error(e.data.err)) : res(e.data.res); };
    traceWorker.addEventListener('message', on); traceWorker.addEventListener('error', () => { clearTimeout(t); traceWorker = false; try { res(OeffiTrace.trace(data, w, h, opts)); } catch (e) { rej(e); } }, { once: true });
    traceWorker.postMessage({ id, data, w, h, opts });
  });
}
async function runTrace() {
  const t = S.trace, msg = $('#traceMsg'); const say = s => { if (msg) msg.textContent = s; };
  let src, box;
  if (t.src === 'sel') { const el = selEl(); if (!el || el.type !== 'image' || !elImg(el)) { toast('Erst ein Foto oder Logo auswählen – oder „Ganze Seite“ wählen'); return; } src = el; box = el; }
  const det = { grob: [380, 1.8, 30], mittel: [620, 1.1, 14], fein: [900, .8, 8], 'sehr fein': [1300, .6, 4] }[t.detail];
  say('Wird gerastert …'); await tick();
  let c;
  if (src) { const s = det[0] / Math.max(src.w, src.h), oc = document.createElement('canvas'); oc.width = Math.max(2, Math.round(src.w * s)); oc.height = Math.max(2, Math.round(src.h * s)); const x = oc.getContext('2d'); x.scale(s, s); await drawEl(x, { ...src, op: 1, sh: null, flipH: false, flipV: false }, { noTr: true, noShadow: true, rs: s }); c = oc; }
  else { const s = det[0] / Math.max(S.doc.w, S.doc.h); c = await renderCanvas({ scale: s }); box = { x: 0, y: 0, w: S.doc.w, h: S.doc.h, rot: 0 }; }
  const data = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
  say('Vektorisiere …'); await tick();
  let res; try { res = await traceAsync(data, c.width, c.height, { colors: t.colors, tol: det[1], minArea: det[2], smooth: t.smooth, removeBg: t.removeBg }); } catch (e) { say(''); toast('Vektorisieren fehlgeschlagen'); return; }
  if (!res.layers.length) { say(''); toast('Keine Flächen gefunden'); return; }
  const palette = [...TOK.map(([k]) => prof().colors[k]), '#FFFFFF', '#000000', ...(prof().palette || [])];
  const snap = hex => { if (!t.snap) return hex; let best = hex, bd = 60; for (const p of palette) { const d = Math.hypot(...hexRgb(p).map((v, i) => v - hexRgb(hex)[i])); if (d < bd) { bd = d; best = p; } } return best; };
  const g = uid(), ids = [], sx = box.w / res.w, sy = box.h / res.h; let nodes = 0;
  const insertAt = src ? els().indexOf(src) + 1 : els().length;
  res.layers.forEach((L, i) => {
    const el = mk('path', { x: box.x, y: box.y, w: box.w, h: box.h, rot: box.rot || 0, bw: res.w, bh: res.h, subs: L.subs, fill: snap(L.color), rule: 'nonzero', name: `Vektor ${i + 1} (${snap(L.color)})`, gid: g });
    nodes += L.subs.reduce((s, x) => s + x.n.length, 0); els().splice(insertAt + i, 0, el); ids.push(el.id);
  });
  if (src) src.hidden = true;
  S.sel = ids; renderStage(); commit(); renderProps(); say(`${ids.length} Farbebenen, ${nodes} Knoten.${src ? ' Das Original ist ausgeblendet (Ebenen).' : ''}`);
  toast('Vektorisiert – als Gruppe ausgewählt');
}

/* ===== Speicher & Projekte ===== */
const LS = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } } };
function usedImgs() { const used = new Set(); for (const pg of S.doc.pages) for (const e of pg.els) if (e.img && IMG[e.img]) used.add(e.img); if (S.slots.photo && IMG[S.slots.photo]) used.add(S.slots.photo); const o = {}; used.forEach(i => o[i] = { src: IMG[i].src, w: IMG[i].w, h: IMG[i].h, svg: IMG[i].svg }); return o; }
function projectData() { syncSlots(); return { app: 'oeffikoje', v: 2, name: S.pname, inst: S.inst, fmt: S.fmt, doc: S.doc, slots: S.slots, ai: S.ai, imgs: usedImgs() }; }
let asT; function autosave() { clearTimeout(asT); asT = setTimeout(() => { const d = projectData(); if (!LS.set('oeffi-current', d)) { d.imgs = {}; LS.set('oeffi-current', d); } }, 800); }
async function saveProfiles() {
  const data = { v: 3, P };
  if (DB && UID) { try { await DB.doc(`data/users/${UID}/profiles`).set(JSON.parse(JSON.stringify(data))); } catch (e) { } }
  if (!LS.set('oeffi-profiles', data) && !(DB && UID)) toast('CI konnte nicht gespeichert werden (Logo zu groß?)');
}
function mergeProfiles(saved) {
  if (!saved || !saved.P || typeof saved.P !== 'object') return;
  const keys = Object.keys(saved.P).filter(k => /^[a-z0-9_-]{1,24}$/i.test(k) && saved.P[k] && typeof saved.P[k] === 'object');
  if (!keys.length) return;
  P = {};
  for (const k of keys) { const sp = JSON.parse(JSON.stringify(saved.P[k])), b = BLANK(NEWNAME); P[k] = Object.assign(b, sp, { colors: Object.assign({}, b.colors, sp.colors || {}) }); }
  if (!(S.inst in P)) S.inst = firstInst();
}
const projCol = () => DB && UID ? DB.doc(`data/users/${UID}/store`).collection('projects') : null;
async function listProjects() { const c = projCol(); if (c) { try { const s = await c.orderBy('updated', 'desc').limit(200).get(); return s.docs.map(d => ({ id: d.id, ...d.data() })); } catch (e) { } } return LS.get('oeffi-projects') || []; }
async function exportJSON() {
  const d = projectData();
  for (const [k, v] of Object.entries(d.imgs)) if (!v.src.startsWith('data:')) { try { const im = await imgBytes(v.src); d.imgs[k] = { ...v, src: `data:image/${im.ext};base64,` + b64(im.bytes) }; } catch (e) { } }
  await saveFile(fname() + '.json', JSON.stringify(d));
}
async function saveProject() {
  const name = ($('#pName')?.value || '').trim() || S.doc.pages[0].els.find(e => e.slot === 'headline')?.text || 'Unbenannt'; S.pname = name;
  const d = projectData(); d.updated = Date.now(); d.id = S.pid || ('p' + Date.now().toString(36));
  const c = projCol();
  if (c) {
    if (ASSETS) for (const [k, v] of Object.entries(d.imgs)) if (v.src.startsWith('data:') && !v.svg) { try { const b = await (await fetch(v.src)).blob(); v.src = await storeBlob(b, v.src); IMG[k].src = v.src; } catch (e) { } }
    try { await c.doc(d.id).set(JSON.parse(JSON.stringify(d))); S.pid = d.id; toast('Projekt gespeichert'); renderPrj(side); return; }
    catch (e) { toast(e?.code === 'invalid_argument' ? 'Zu groß für den Speicher – bitte als Projektdatei exportieren.' : 'Speichern fehlgeschlagen, lokal gesichert.'); }
  }
  const list = (LS.get('oeffi-projects') || []).filter(p => p.id !== d.id); list.unshift(d);
  if (!LS.set('oeffi-projects', list)) { toast('Browser-Speicher voll – bitte als Projektdatei exportieren.'); return; }
  S.pid = d.id; toast('Projekt gespeichert (in diesem Browser)'); renderPrj(side);
}
function migrate(doc) { if (!doc.pages) doc = { w: doc.w, h: doc.h, tpl: doc.tpl, print: null, pages: [{ id: uid(), bg: doc.bg, els: doc.els || [] }] }; doc.pages.forEach(p => { p.id ||= uid(); p.els ||= []; }); return doc; }
async function openProject(d) {
  for (const [k, v] of Object.entries(d.imgs || {})) { IMG[k] = v; loadImg(v.src).catch(() => { }); }
  S.inst = d.inst in P ? d.inst : firstInst(); S.fmt = d.fmt || 'ig45'; S.doc = migrate(d.doc); S.pg = 0; S.slots = Object.assign({ ...SAMPLE }, d.slots || {}); S.ai = d.ai || null; S.pid = d.id || null; S.pname = d.name || ''; S.sel = [];
  $('#fmt').value = (SCREEN[S.fmt] || PRINT[S.fmt]) ? S.fmt : 'custom'; updFmtLabel(); H.stack = []; H.i = -1;
  await Promise.all(Object.values(IMG).map(v => loadImg(v.src).catch(() => { })));
  setInst(S.inst); commit();
}
async function renderPrj(box) {
  box.innerHTML = `<h2>Projekte</h2><div class="fld"><label>Name</label><input type="text" id="pName" value="${esc(S.pname)}" placeholder="z. B. Saisonauftakt 2027"></div>
  <div class="row" style="flex-wrap:wrap"><button class="btn pri sm" id="pSave">${S.pid ? 'Speichern' : 'Als Projekt speichern'}</button><button class="btn sm" id="pNew">Neues Design</button><button class="btn sm" id="pImp">Projektdatei öffnen</button></div>
  <p class="hint">${DB && UID ? 'Projekte liegen in deinem Claude-Konto und sind von jedem Gerät aus erreichbar.' : 'Projekte werden in diesem Browser gespeichert. Für andere Geräte: Projektdatei exportieren.'}</p><h3>Gespeichert</h3><div id="pList"><div class="busy">Lade …</div></div>
  <h3>App</h3><div class="row"><div class="appicon">${ICON_SVG}</div><div><b>Öffikoje</b><p class="hint" style="margin:2px 0 6px">Dein CI-Werkzeug für Vereine und Verbände.</p><button class="btn sm" id="iconDl">App-Icon als PNG</button></div></div>`;
  const list = await listProjects(); const lb = $('#pList'); if (!lb) return;
  lb.innerHTML = list.length ? list.map(p => `<div class="lay"><span class="nm" data-popen="${esc(p.id)}">${esc(p.name || 'Unbenannt')}</span><span class="ty">${esc(P[p.inst]?.short || '')} · ${esc((SCREEN[p.fmt] || PRINT[p.fmt])?.n || 'eigen')}</span><button data-pdel="${esc(p.id)}" title="Löschen"><svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg></button></div>`).join('') : '<p class="empty">Noch keine Projekte gespeichert.</p>';
  lb._list = list;
}
side.addEventListener('click', async e => {
  const t = e.target.closest('button,[data-popen]'); if (!t) return;
  if (t.id === 'pSave') saveProject();
  if (t.id === 'pNew') { S.pid = null; S.pname = ''; S.ai = null; S.slots = { ...SAMPLE }; S.doc.pages = [{ id: uid(), bg: 'ci:light', els: [] }]; S.pg = 0; applyTpl(SCREEN[S.fmt] ? 'bericht' : 'leer'); renderPrj(side); }
  if (t.id === 'pImp') { $('#fileJson').value = ''; $('#fileJson').click(); }
  if (t.id === 'iconDl') { const c = document.createElement('canvas'); c.width = c.height = 1024; const im = await loadImg('data:image/svg+xml;base64,' + b64(new TextEncoder().encode(ICON_SVG.replace('<svg ', '<svg width="1024" height="1024" ')))); c.getContext('2d').drawImage(im, 0, 0, 1024, 1024); await saveFile('oeffikoje-icon.png', await toBlob(c, 'image/png')); }
  if (t.dataset.popen) { const p = $('#pList')._list.find(x => x.id === t.dataset.popen); if (p) { await openProject(p); toast('Projekt geöffnet'); renderPrj(side); } }
  if (t.dataset.pdel) {
    if (t.dataset.sure !== '1') { t.dataset.sure = '1'; t.style.color = '#e5484d'; t.title = 'Nochmal klicken zum Löschen'; toast('Zum Löschen nochmal klicken'); return; }
    const c = projCol(); if (c) { try { await c.doc(t.dataset.pdel).delete(); } catch (e) { } }
    LS.set('oeffi-projects', (LS.get('oeffi-projects') || []).filter(p => p.id !== t.dataset.pdel)); if (S.pid === t.dataset.pdel) S.pid = null; renderPrj(side);
  }
});
$('#fileJson').addEventListener('change', async e => { const f = e.target.files[0]; if (!f) return; try { const d = JSON.parse(await f.text()); if (d.app !== 'oeffikoje') throw 0; d.id = null; await openProject(d); toast('Projektdatei geöffnet'); } catch (err) { toast('Das ist keine Öffikoje-Projektdatei.'); } });

/* ===== Hell / Dunkel ===== */
function setMode(m) { document.documentElement.dataset.mode = m; LS.set('oeffi-mode', m); $('#modeBtn').innerHTML = m === 'dark' ? '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'; $('#modeBtn').title = m === 'dark' ? 'Heller Modus' : 'Dunkler Modus'; }
$('#modeBtn').addEventListener('click', () => setMode(document.documentElement.dataset.mode === 'dark' ? 'light' : 'dark'));

/* ===== Start ===== */
$('#fmt').innerHTML = `<optgroup label="Social Media & Web">${Object.entries(SCREEN).map(([k, f]) => `<option value="${k}">${f.n}</option>`).join('')}</optgroup><optgroup label="Druck">${Object.entries(PRINT).map(([k, f]) => `<option value="${k}">${f.n}</option>`).join('')}</optgroup><optgroup label="Frei"><option value="custom">Eigenes Format …</option></optgroup>`;
$('#fmt').addEventListener('change', e => { if (e.target.value === 'custom') { gotoTab('druck'); setTimeout(() => $('#cfW')?.focus(), 50); e.target.value = (SCREEN[S.fmt] || PRINT[S.fmt]) ? S.fmt : 'custom'; return; } setFormat(e.target.value); });
$('#zoomIn').addEventListener('click', () => { S.zoom = clamp((S.zoom || S.scale) * 1.25, .02, 8); renderStage(); });
$('#zoomOut').addEventListener('click', () => { S.zoom = clamp((S.zoom || S.scale) / 1.25, .02, 8); renderStage(); });
$('#zoomFit').addEventListener('click', () => { S.zoom = 0; renderStage(); });
wrap.addEventListener('wheel', e => { if (!(e.ctrlKey || e.metaKey)) return; e.preventDefault(); S.zoom = clamp((S.zoom || S.scale) * (e.deltaY < 0 ? 1.1 : 1 / 1.1), .02, 8); renderStage(); }, { passive: false });
$('#undo').addEventListener('click', undo); $('#redo').addEventListener('click', redo);
let rzT; new ResizeObserver(() => { clearTimeout(rzT); rzT = setTimeout(() => { if (S.doc && !S.zoom) renderStage(); }, 60); }).observe(wrap);
document.fonts.addEventListener?.('loadingdone', () => { if (!S.doc || drag) return; S.doc.pages.forEach(p => p.els.forEach(fit)); renderStage(); });
const cap = name => (window.claude && window.claude.use) ? window.claude.use(name).catch(() => null) : Promise.resolve(null);

async function init() {
  setMode(LS.get('oeffi-mode') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  $$('.brandicon').forEach(b => b.innerHTML = ICON_SVG);
  mergeProfiles(LS.get('oeffi-profiles'));
  const cur = LS.get('oeffi-current');
  if (cur && cur.doc) { for (const [k, v] of Object.entries(cur.imgs || {})) IMG[k] = v; S.inst = cur.inst in P ? cur.inst : firstInst(); S.fmt = cur.fmt || 'ig45'; S.doc = migrate(cur.doc); S.slots = Object.assign({ ...SAMPLE }, cur.slots || {}); S.ai = cur.ai || null; S.pname = cur.name || ''; S.doc.pages.forEach(p => p.els = p.els.filter(e => e.type !== 'image' || !e.img || String(e.img).startsWith('ci:') || IMG[e.img])); }
  else { const f = SCREEN.ig45; S.doc = { w: f.w, h: f.h, tpl: 'bericht', print: null, pages: [{ id: uid(), bg: 'ci:light', els: [] }] }; const t = buildTpl('bericht', f.w, f.h, S.slots); S.doc.pages[0].els = t.els; S.doc.pages[0].bg = t.bg; }
  $('#fmt').value = (SCREEN[S.fmt] || PRINT[S.fmt]) ? S.fmt : 'custom'; updFmtLabel(); applyAccent();
  if (!LS.get('oeffi-profiles')) { S.tab = 'ci'; $$('#rail button').forEach(x => x.classList.toggle('on', x.dataset.tab === 'ci')); setTimeout(() => toast('Willkommen! Trage im Reiter CI dein Profil ein, lege mit + weitere an oder lade eine CI-Datei.', 7000), 600); }
  renderInst(); renderAll(); renderSide(); commit();
  loadFonts().then(() => { S.doc.pages.forEach(p => p.els.forEach(fit)); if (!cur) { const t = buildTpl('bericht', S.doc.w, S.doc.h, S.slots); page().els = t.els; } renderStage(); renderPages(); H.stack = []; H.i = -1; commit(); if (S.tab === 'tpl') renderSide(); });
  cap('downloads').then(d => { DL = d; });
  cap('sample').then(s => { SAMPLER = s; if (S.tab === 'ki') renderSide(); });
  cap('assets').then(a => { ASSETS = a; });
  const [db, user] = await Promise.all([cap('db'), cap('user')]);
  if (db && user) { try { UID = await user.id(); DB = UID ? db : null; if (DB) { const s = await DB.doc(`data/users/${UID}/profiles`).get(); if (s.exists) { mergeProfiles(s.data()); setInst(S.inst); } else if (LS.get('oeffi-profiles')) saveProfiles(); } if (S.tab === 'prj') renderSide(); } catch (e) { DB = null; } }
}
init();

}
