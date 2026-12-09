/* Öffikoje – kleiner PDF-Writer für Druckdaten (JPEG-Seiten mit Beschnitt, Schnittmarken, Trim-/BleedBox) und Textseiten. */
(function (G) {
  const enc = new TextEncoder();
  // WinAnsi-Text für Helvetica (Umlaute als Oktal-Escapes)
  const W1252 = { '€': 128, '‚': 130, '„': 132, '…': 133, '–': 150, '—': 151, '‘': 145, '’': 146, '“': 147, '”': 148, '•': 149, '™': 153 };
  function pdfStr(s) {
    let o = '(';
    for (const ch of String(s)) {
      let c = ch.charCodeAt(0); if (W1252[ch]) c = W1252[ch]; else if (c > 255) c = 63;
      if (ch === '(' || ch === ')' || ch === '\\') o += '\\' + ch;
      else if (c < 32 || c > 126) o += '\\' + c.toString(8).padStart(3, '0');
      else o += ch;
    }
    return o + ')';
  }
  const f = n => (Math.round(n * 1000) / 1000).toString();

  function buildPdf(pages, meta = {}) {
    // pages: [{w,h (pt), trim:[x0,y0,x1,y1], bleed:[...], img:{bytes,w,h}, imgRect:[x,y,w,h], ops:'' }]
    const objs = []; // index = obj number - 1
    const add = (parts) => { objs.push(parts); return objs.length; };
    const catalogN = add(null), pagesN = add(null), fontN = add(['<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>']);
    const fontBN = add(['<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>']);
    const kids = [];
    for (const p of pages) {
      let res = `/Font << /F1 ${fontN} 0 R /F2 ${fontBN} 0 R >>`, content = '';
      if (p.img) {
        const imN = add([`<< /Type /XObject /Subtype /Image /Width ${p.img.w} /Height ${p.img.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.img.bytes.length} >>\nstream\n`, p.img.bytes, '\nendstream']);
        res += ` /XObject << /Im1 ${imN} 0 R >>`;
        const r = p.imgRect; content += `q ${f(r[2])} 0 0 ${f(r[3])} ${f(r[0])} ${f(r[1])} cm /Im1 Do Q\n`;
      }
      content += p.ops || '';
      const cb = enc.encode(content);
      const cN = add([`<< /Length ${cb.length} >>\nstream\n`, cb, '\nendstream']);
      const box = (n, b) => b ? ` /${n} [${b.map(f).join(' ')}]` : '';
      const pN = add([`<< /Type /Page /Parent ${pagesN} 0 R /MediaBox [0 0 ${f(p.w)} ${f(p.h)}]${box('BleedBox', p.bleed)}${box('TrimBox', p.trim)}${box('ArtBox', p.trim)} /Resources << ${res} >> /Contents ${cN} 0 R >>`]);
      kids.push(pN);
    }
    objs[catalogN - 1] = [`<< /Type /Catalog /Pages ${pagesN} 0 R >>`];
    objs[pagesN - 1] = [`<< /Type /Pages /Kids [${kids.map(k => k + ' 0 R').join(' ')}] /Count ${kids.length} >>`];
    const infoN = add([`<< /Title ${pdfStr(meta.title || 'Öffikoje')} /Creator (Oeffikoje) /Producer (Oeffikoje) >>`]);
    // zusammensetzen
    const chunks = [enc.encode('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n')]; let off = chunks[0].length; const xref = [];
    objs.forEach((parts, i) => {
      xref.push(off); const head = enc.encode(`${i + 1} 0 obj\n`); chunks.push(head); off += head.length;
      for (const p of parts) { const b = typeof p === 'string' ? enc.encode(p) : p; chunks.push(b); off += b.length; }
      const tail = enc.encode('\nendobj\n'); chunks.push(tail); off += tail.length;
    });
    let x = `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + xref.map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('');
    x += `trailer\n<< /Size ${objs.length + 1} /Root ${catalogN} 0 R /Info ${infoN} 0 R >>\nstartxref\n${off}\n%%EOF\n`;
    chunks.push(enc.encode(x));
    const out = new Uint8Array(chunks.reduce((s, c) => s + c.length, 0)); let p = 0; for (const c of chunks) { out.set(c, p); p += c.length; } return out;
  }

  // Schnittmarken + Infozeile (in pt). trim = [x0,y0,x1,y1], bleedPt, slugPt
  function marks(trim, bleedPt, info, folds) {
    const [x0, y0, x1, y1] = trim, off = bleedPt + 2.83, len = 14.17; let o = 'q 0 0 0 1 K 0.25 w\n';
    const L = (a, b, c, d) => { o += `${f(a)} ${f(b)} m ${f(c)} ${f(d)} l S\n`; };
    for (const [x, sx] of [[x0, -1], [x1, 1]]) for (const [y, sy] of [[y0, -1], [y1, 1]]) {
      L(x + sx * off, y, x + sx * (off + len), y); L(x, y + sy * off, x, y + sy * (off + len));
    }
    if (folds && folds.length) { o += '[3 2] 0 d\n'; for (const fx of folds) { L(x0 + fx, y1 + off, x0 + fx, y1 + off + len); L(x0 + fx, y0 - off, x0 + fx, y0 - off - len); } o += '[] 0 d\n'; }
    o += 'Q\n';
    if (info) o += `BT /F1 6 Tf 0 0 0 1 k ${f(x0)} ${f(Math.max(4, y0 - off - len - 2))} Td ${pdfStr(info)} Tj ET\n`;
    return o;
  }

  // Einfache Textseite (A4) – z. B. Auftragsblatt
  function textPage(lines, title) {
    const W = 595.28, Hh = 841.89; let y = Hh - 64, o = '';
    o += `BT /F2 18 Tf 56 ${f(y)} Td ${pdfStr(title)} Tj ET\n`; y -= 30;
    for (const ln of lines) {
      if (y < 60) break;
      const bold = ln.startsWith('## '); const t = bold ? ln.slice(3) : ln;
      if (!t) { y -= 8; continue; }
      // umbrechen bei ~95 Zeichen
      const words = t.split(' '); let cur = '';
      const flush = s => { o += `BT /${bold ? 'F2' : 'F1'} 10.5 Tf 56 ${f(y)} Td ${pdfStr(s)} Tj ET\n`; y -= 15; };
      for (const w of words) { if ((cur + ' ' + w).length > 95) { flush(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; }
      if (cur) flush(cur);
    }
    return { w: W, h: Hh, ops: o };
  }
  G.OeffiPdf = { buildPdf, marks, textPage, pdfStr };
})(typeof window !== 'undefined' ? window : globalThis);
