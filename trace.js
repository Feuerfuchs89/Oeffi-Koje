/* Öffikoje – Vektorisierer: Bild → farbige Vektorpfade (gestapelte Ebenen ohne Lücken).
   Läuft im Hauptfenster oder als Web Worker (postMessage({id, data, w, h, opts})). */
(function (G) {
  function kmeans(px, w, h, k, alphaMin) {
    const n = w * h, samples = [], step = Math.max(1, Math.floor(n / 24000));
    for (let i = 0; i < n; i += step) if (px[i * 4 + 3] >= alphaMin) samples.push(i);
    if (!samples.length) return { centers: [], lab: new Int16Array(n).fill(-1) };
    // k-means++ Start
    const C = []; const pick = i => [px[i * 4], px[i * 4 + 1], px[i * 4 + 2]];
    C.push(pick(samples[Math.floor(samples.length / 2)]));
    const d2 = new Float64Array(samples.length).fill(Infinity);
    while (C.length < k) {
      const c = C[C.length - 1]; let sum = 0;
      for (let s = 0; s < samples.length; s++) { const i = samples[s] * 4, d = (px[i] - c[0]) ** 2 + (px[i + 1] - c[1]) ** 2 + (px[i + 2] - c[2]) ** 2; if (d < d2[s]) d2[s] = d; sum += d2[s]; }
      if (sum === 0) break; let r = Math.random() * sum, s = 0; while (s < samples.length - 1 && (r -= d2[s]) > 0) s++; C.push(pick(samples[s]));
    }
    for (let it = 0; it < 10; it++) {
      const acc = C.map(() => [0, 0, 0, 0]);
      for (const si of samples) { const i = si * 4; let best = 0, bd = Infinity; for (let c = 0; c < C.length; c++) { const d = (px[i] - C[c][0]) ** 2 + (px[i + 1] - C[c][1]) ** 2 + (px[i + 2] - C[c][2]) ** 2; if (d < bd) { bd = d; best = c; } } const a = acc[best]; a[0] += px[i]; a[1] += px[i + 1]; a[2] += px[i + 2]; a[3]++; }
      let moved = 0; acc.forEach((a, c) => { if (a[3]) { const nc = [a[0] / a[3], a[1] / a[3], a[2] / a[3]]; moved += Math.abs(nc[0] - C[c][0]) + Math.abs(nc[1] - C[c][1]) + Math.abs(nc[2] - C[c][2]); C[c] = nc; } });
      if (moved < 1) break;
    }
    const lab = new Int16Array(n);
    for (let p = 0; p < n; p++) { const i = p * 4; if (px[i + 3] < alphaMin) { lab[p] = -1; continue; } let best = 0, bd = Infinity; for (let c = 0; c < C.length; c++) { const d = (px[i] - C[c][0]) ** 2 + (px[i + 1] - C[c][1]) ** 2 + (px[i + 2] - C[c][2]) ** 2; if (d < bd) { bd = d; best = c; } } lab[p] = best; }
    return { centers: C, lab };
  }
  // Mehrheitsfilter gegen Pixelrauschen
  function smoothLabels(lab, w, h, k) {
    const out = new Int16Array(lab.length), cnt = new Int32Array(k + 1);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      cnt.fill(0); for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue; cnt[lab[yy * w + xx] + 1]++; }
      const me = lab[y * w + x]; let best = me, bc = cnt[me + 1]; for (let c = 0; c <= k; c++) if (cnt[c] > bc + 1) { bc = cnt[c]; best = c - 1; }
      out[y * w + x] = best;
    }
    return out;
  }
  // Konturen einer Maske als geschlossene Polygone (Pixelkanten, Füllung rechts im Uhrzeigersinn)
  function contours(mask, w, h) {
    const W1 = w + 1, nV = W1 * (h + 1), outA = new Int32Array(nV).fill(-1), outB = new Int32Array(nV).fill(-1);
    const add = (a, b) => { if (outA[a] < 0) outA[a] = b; else outB[a] = b; };
    const M = (x, y) => x >= 0 && y >= 0 && x < w && y < h && mask[y * w + x];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      if (!mask[y * w + x]) continue; const v = y * W1 + x;
      if (!M(x, y - 1)) add(v, v + 1);
      if (!M(x + 1, y)) add(v + 1, v + 1 + W1);
      if (!M(x, y + 1)) add(v + 1 + W1, v + W1);
      if (!M(x - 1, y)) add(v + W1, v);
    }
    const loops = [];
    for (let s = 0; s < nV; s++) {
      while (outA[s] >= 0) {
        const pts = []; let prev = s, v = s, first = true, guard = 0;
        do {
          let nx;
          if (outB[v] >= 0) { // Sattelpunkt: Rechtskurve bevorzugen
            const px = v % W1 - prev % W1, py = ((v / W1) | 0) - ((prev / W1) | 0);
            const cand = [outA[v], outB[v]]; nx = cand[0];
            for (const c of cand) { const ex = c % W1 - v % W1, ey = ((c / W1) | 0) - ((v / W1) | 0); if (px * ey - py * ex > 0) { nx = c; break; } }
            if (nx === outA[v]) { outA[v] = outB[v]; outB[v] = -1; } else outB[v] = -1;
          } else { nx = outA[v]; outA[v] = -1; }
          pts.push(v % W1, (v / W1) | 0); prev = v; v = nx; first = false;
          if (++guard > 4e6) break;
        } while (v !== s);
        loops.push(pts);
      }
    }
    return loops;
  }
  function collapse(p) { // nur Eckpunkte behalten
    const n = p.length / 2, o = [];
    for (let i = 0; i < n; i++) { const a = (i - 1 + n) % n, b = (i + 1) % n; const dx1 = p[i * 2] - p[a * 2], dy1 = p[i * 2 + 1] - p[a * 2 + 1], dx2 = p[b * 2] - p[i * 2], dy2 = p[b * 2 + 1] - p[i * 2 + 1]; if (dx1 * dy2 - dy1 * dx2 !== 0) o.push(p[i * 2], p[i * 2 + 1]); }
    return o;
  }
  // Ecken der Treppen auf Kantenmitten ziehen → weichere Ausgangslage
  function midpoints(p) { const n = p.length / 2, o = []; for (let i = 0; i < n; i++) { const b = (i + 1) % n; o.push((p[i * 2] + p[b * 2]) / 2, (p[i * 2 + 1] + p[b * 2 + 1]) / 2); } return o; }
  function rdp(pts, tol) { // offene Polyline [[x,y],...]
    if (pts.length < 3) return pts; const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1; const st = [[0, pts.length - 1]];
    while (st.length) { const [a, b] = st.pop(); let md = -1, mi = -1; const [ax, ay] = pts[a], [bx, by] = pts[b], dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1e-9;
      const deg = Math.hypot(dx, dy) < 1e-6;
      for (let i = a + 1; i < b; i++) { const d = deg ? Math.hypot(pts[i][0] - ax, pts[i][1] - ay) : Math.abs((pts[i][0] - ax) * dy - (pts[i][1] - ay) * dx) / L; if (d > md) { md = d; mi = i; } }
      if (md > tol) { keep[mi] = 1; st.push([a, mi], [mi, b]); } }
    return pts.filter((_, i) => keep[i]);
  }
  function rdpClosed(flat, tol) {
    const pts = []; for (let i = 0; i < flat.length; i += 2) pts.push([flat[i], flat[i + 1]]);
    if (pts.length < 4) return pts; let far = 0, fd = -1; for (let i = 1; i < pts.length; i++) { const d = (pts[i][0] - pts[0][0]) ** 2 + (pts[i][1] - pts[0][1]) ** 2; if (d > fd) { fd = d; far = i; } }
    const A = rdp(pts.slice(0, far + 1), tol), B = rdp(pts.slice(far).concat([pts[0]]), tol);
    return A.slice(0, -1).concat(B.slice(0, -1));
  }
  // kurze Fasen an Ecken wieder zu echten Ecken machen
  function sharpen(p) {
    let out = p.slice(), changed = true, guard = 0;
    while (changed && out.length > 3 && guard++ < 4) {
      changed = false; const n = out.length, res = [];
      for (let i = 0; i < n; i++) {
        const a = out[(i - 1 + n) % n], b = out[i], c = out[(i + 1) % n], d = out[(i + 2) % n];
        const L = Math.hypot(c[0] - b[0], c[1] - b[1]);
        if (L < 2.2) {
          const d1x = b[0] - a[0], d1y = b[1] - a[1], d2x = d[0] - c[0], d2y = d[1] - c[1], den = d1x * d2y - d1y * d2x;
          const l1 = Math.hypot(d1x, d1y), l2 = Math.hypot(d2x, d2y);
          if (Math.abs(den) > 1e-6 && l1 > L && l2 > L && Math.abs(den) / (l1 * l2) > .5) {
            const t = ((c[0] - a[0]) * d2y - (c[1] - a[1]) * d2x) / den; const ix = a[0] + d1x * t, iy = a[1] + d1y * t;
            if (Math.hypot(ix - b[0], iy - b[1]) < 3) { res.push([ix, iy]); i++; changed = true; if (i === n) res.shift(); continue; }
          }
        }
        res.push(b);
      }
      out = res;
    }
    return out;
  }
  const area = p => { let a = 0; for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length]; a += p[i][0] * q[1] - q[0] * p[i][1]; } return a / 2; };
  // Polygon → Bézier-Knoten [x,y,inX,inY,outX,outY] mit Eckenerkennung
  function toNodes(p, closed, cornerDeg = 62, smooth = true) {
    const n = p.length, out = [], cth = Math.cos(cornerDeg * Math.PI / 180);
    for (let i = 0; i < n; i++) {
      const c = p[i], hasP = closed || i > 0, hasN = closed || i < n - 1;
      const a = p[(i - 1 + n) % n], b = p[(i + 1) % n];
      let ix = c[0], iy = c[1], ox = c[0], oy = c[1];
      if (smooth && hasP && hasN) {
        const v1x = c[0] - a[0], v1y = c[1] - a[1], v2x = b[0] - c[0], v2y = b[1] - c[1], l1 = Math.hypot(v1x, v1y) || 1e-9, l2 = Math.hypot(v2x, v2y) || 1e-9;
        const cos = (v1x * v2x + v1y * v2y) / (l1 * l2);
        if (cos > cth) { // glatt
          let tx = b[0] - a[0], ty = b[1] - a[1]; const tl = Math.hypot(tx, ty) || 1e-9; tx /= tl; ty /= tl;
          ix = c[0] - tx * l1 / 3; iy = c[1] - ty * l1 / 3; ox = c[0] + tx * l2 / 3; oy = c[1] + ty * l2 / 3;
        }
      }
      out.push([c[0], c[1], ix, iy, ox, oy]);
    }
    return out;
  }
  function trace(px, w, h, opts = {}) {
    const k = Math.max(1, Math.min(24, opts.colors || 6)), tol = opts.tol ?? 1, minA = opts.minArea ?? 6, alphaMin = 128;
    let { centers, lab } = kmeans(px, w, h, k, alphaMin); if (!centers.length) return { layers: [], w, h };
    if (opts.denoise !== false) lab = smoothLabels(lab, w, h, centers.length);
    const count = centers.map(() => 0), border = centers.map(() => 0);
    for (let p = 0; p < lab.length; p++) { const l = lab[p]; if (l < 0) continue; count[l]++; const x = p % w, y = (p / w) | 0; if (x === 0 || y === 0 || x === w - 1 || y === h - 1) border[l]++; }
    let order = centers.map((_, i) => i).filter(i => count[i] > 0).sort((a, b) => count[b] - count[a]);
    let removed = -1;
    if (opts.removeBg) { removed = order.slice().sort((a, b) => border[b] - border[a])[0]; order = order.filter(i => i !== removed); order.sort((a, b) => count[b] - count[a]); }
    const rank = new Int16Array(centers.length).fill(-1); order.forEach((c, r) => rank[c] = r);
    const hex = c => '#' + c.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
    const layers = [], mask = new Uint8Array(w * h);
    for (let r = 0; r < order.length; r++) {
      // gestapelt: Ebene r enthält alle Pixel mit Rang ≥ r → keine Lücken zwischen Farben
      for (let p = 0; p < lab.length; p++) { const l = lab[p]; mask[p] = l >= 0 && rank[l] >= r ? 1 : 0; }
      const subs = [];
      for (const loop of contours(mask, w, h)) {
        if (loop.length < 8) continue;
        let poly = rdpClosed(midpoints(loop), tol); if (poly.length < 3) continue;
        poly = sharpen(poly);
        if (Math.abs(area(poly)) < minA) continue;
        subs.push({ c: true, n: toNodes(poly, true, opts.corner ?? 62, opts.smooth !== false) });
      }
      if (subs.length) layers.push({ color: hex(centers[order[r]]), subs, share: count[order[r]] / (w * h) });
    }
    return { layers, w, h, removed: removed >= 0 ? hex(centers[removed]) : null };
  }
  const api = { trace, toNodes, rdp, kmeans };
  G.OeffiTrace = api;
  if (typeof window === 'undefined' && typeof self !== 'undefined' && typeof importScripts === 'function') {
    self.onmessage = e => { const { id, data, w, h, opts } = e.data; try { self.postMessage({ id, res: trace(data, w, h, opts) }); } catch (err) { self.postMessage({ id, err: String(err) }); } };
  }
})(typeof window !== 'undefined' ? window : (typeof self !== 'undefined' ? self : globalThis));
