/* Öffikoje – ZIP- und PPTX-Writer (ohne Bibliothek). Läuft im Browser und in Node. */
(function (G) {
  const enc = new TextEncoder();
  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(b) { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }

  function zip(files) { // files: [{name, data: Uint8Array|string}]
    const parts = [], central = []; let off = 0;
    const d = new Date(), time = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1),
      date = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
    for (const f of files) {
      const name = enc.encode(f.name), data = typeof f.data === 'string' ? enc.encode(f.data) : f.data, crc = crc32(data);
      const lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(8, 0, true);
      lh.setUint16(10, time, true); lh.setUint16(12, date, true); lh.setUint32(14, crc, true);
      lh.setUint32(18, data.length, true); lh.setUint32(22, data.length, true); lh.setUint16(26, name.length, true); lh.setUint16(28, 0, true);
      parts.push(new Uint8Array(lh.buffer), name, data);
      const ch = new DataView(new ArrayBuffer(46));
      ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true); ch.setUint16(10, 0, true);
      ch.setUint16(12, time, true); ch.setUint16(14, date, true); ch.setUint32(16, crc, true); ch.setUint32(20, data.length, true); ch.setUint32(24, data.length, true);
      ch.setUint16(28, name.length, true); ch.setUint32(42, off, true);
      central.push(new Uint8Array(ch.buffer), name);
      off += 30 + name.length + data.length;
    }
    const cdSize = central.reduce((s, p) => s + p.length, 0);
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true);
    end.setUint32(12, cdSize, true); end.setUint32(16, off, true);
    const all = [...parts, ...central, new Uint8Array(end.buffer)], out = new Uint8Array(all.reduce((s, p) => s + p.length, 0));
    let p = 0; for (const a of all) { out.set(a, p); p += a.length; } return out;
  }

  const X = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');
  const E = px => Math.round(px * 9525); // 96 dpi
  const hex = c => { c = String(c || '#000000').replace('#', ''); if (c.length === 3) c = c.split('').map(x => x + x).join(''); return c.slice(0, 6).toUpperCase(); };
  const alphaX = a => a != null && a < 1 ? `<a:alpha val="${Math.round(Math.max(0, a) * 100000)}"/>` : '';
  const clr = (c, a) => `<a:srgbClr val="${hex(c)}">${alphaX(a)}</a:srgbClr>`;
  // f: '#hex' | {stops:[{c,a,pos}], type:'linear'|'radial', angle}
  const fillXml = (f, a) => {
    if (!f) return '<a:noFill/>';
    if (typeof f === 'object' && f.stops) {
      const gs = f.stops.map(s => `<a:gs pos="${Math.round(clamp01(s.pos) * 100000)}">${clr(s.c, (s.a ?? 1) * (a ?? 1))}</a:gs>`).join('');
      const shade = f.type === 'radial' ? '<a:path path="circle"><a:fillToRect l="50000" t="50000" r="50000" b="50000"/></a:path>' : `<a:lin ang="${Math.round((((f.angle || 0) % 360) + 360) % 360 * 60000)}" scaled="1"/>`;
      return `<a:gradFill rotWithShape="1"><a:gsLst>${gs}</a:gsLst>${shade}</a:gradFill>`;
    }
    return `<a:solidFill>${clr(f, a)}</a:solidFill>`;
  };
  const clamp01 = v => Math.max(0, Math.min(1, v || 0));
  const xfrm = (it) => `<a:xfrm${it.rot ? ` rot="${Math.round((((it.rot % 360) + 360) % 360) * 60000)}"` : ''}${it.flipH ? ' flipH="1"' : ''}${it.flipV ? ' flipV="1"' : ''}><a:off x="${E(it.x)}" y="${E(it.y)}"/><a:ext cx="${Math.max(1, E(it.w))}" cy="${Math.max(1, E(it.h))}"/></a:xfrm>`;
  const lnXml = it => {
    if (!(it.stroke && it.strokeW > 0)) return '<a:ln><a:noFill/></a:ln>';
    const cap = { round: 'rnd', square: 'sq' }[it.cap] || 'flat';
    return `<a:ln w="${E(it.strokeW)}" cap="${cap}">${fillXml(it.stroke, it.alpha)}${it.dash ? `<a:prstDash val="${it.dash === 'dot' ? 'sysDot' : 'dash'}"/>` : ''}${it.join === 'round' ? '<a:round/>' : ''}</a:ln>`;
  };
  const effXml = it => {
    const s = it.shadow; if (!s) return '';
    const dist = Math.hypot(s.x || 0, s.y || 0), dir = ((Math.atan2(s.y || 0, s.x || 0) * 180 / Math.PI) + 360) % 360;
    return `<a:effectLst><a:outerShdw blurRad="${E(s.blur || 0)}" dist="${E(dist)}" dir="${Math.round(dir * 60000)}" algn="ctr" rotWithShape="0">${clr(s.color || '#000000', (s.alpha ?? .4) * (it.alpha ?? 1))}</a:outerShdw></a:effectLst>`;
  };
  function geomXml(it) {
    if (it.kind === 'path') {
      const W = Math.max(1, Math.round(it.w * 100)), H = Math.max(1, Math.round(it.h * 100)), P = v => Math.round(v * 100);
      let body = '';
      for (const sub of it.subs) {
        const n = sub.n; if (!n.length) continue;
        body += `<a:moveTo><a:pt x="${P(n[0][0])}" y="${P(n[0][1])}"/></a:moveTo>`;
        const seg = (a, b) => `<a:cubicBezTo><a:pt x="${P(a[4])}" y="${P(a[5])}"/><a:pt x="${P(b[2])}" y="${P(b[3])}"/><a:pt x="${P(b[0])}" y="${P(b[1])}"/></a:cubicBezTo>`;
        for (let i = 1; i < n.length; i++) body += seg(n[i - 1], n[i]);
        if (sub.c) body += seg(n[n.length - 1], n[0]) + '<a:close/>';
      }
      const open = it.subs.every(s => !s.c);
      return `<a:custGeom><a:avLst/><a:gdLst/><a:ahLst/><a:cxnLst/><a:rect l="l" t="t" r="r" b="b"/><a:pathLst><a:path w="${W}" h="${H}"${open || !it.fill ? ' fill="none"' : ''}>${body}</a:path></a:pathLst></a:custGeom>`;
    }
    let geom = 'rect', av = '';
    if (it.kind === 'ellipse') geom = 'ellipse';
    else if (it.radius > 0) { geom = 'roundRect'; av = `<a:gd name="adj" fmla="val ${Math.min(50000, Math.round(it.radius / Math.min(it.w, it.h) * 100000))}"/>`; }
    return `<a:prstGeom prst="${geom}"><a:avLst>${av}</a:avLst></a:prstGeom>`;
  }

  function shapeXml(it, id) {
    return `<p:sp><p:nvSpPr><p:cNvPr id="${id}" name="${X(it.name || 'Form ' + id)}"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr>${xfrm(it)}${geomXml(it)}${fillXml(it.fill, it.alpha)}${lnXml(it)}${effXml(it)}</p:spPr><p:txBody><a:bodyPr rtlCol="0" anchor="ctr"/><a:lstStyle/><a:p><a:endParaRPr lang="de-DE"/></a:p></p:txBody></p:sp>`;
  }

  function textXml(it, id) {
    const algn = { left: 'l', center: 'ctr', right: 'r', justify: 'just' }[it.align || 'left'];
    const sz = Math.max(100, Math.round(it.sizePx * 0.75 * 100));
    const spc = it.letterSpacingPx ? ` spc="${Math.round(it.letterSpacingPx * 0.75 * 100)}"` : '';
    const rpr = `lang="de-DE" sz="${sz}"${it.bold ? ' b="1"' : ' b="0"'}${it.italic ? ' i="1"' : ''}${spc} dirty="0"`;
    const ln = it.textStroke && it.textStroke.w > 0 ? `<a:ln w="${E(it.textStroke.w)}">${fillXml(it.textStroke.c, it.alpha)}</a:ln>` : '';
    const run = `${ln}${fillXml(it.color, it.alpha)}${effXml(it)}<a:latin typeface="${X(it.font)}"/><a:ea typeface="${X(it.font)}"/><a:cs typeface="${X(it.font)}"/>`;
    const lh = Math.round((it.lineHeight || 1.2) * 100000 * 0.83);
    const paras = String(it.text || ' ').split('\n').map(line => `<a:p><a:pPr algn="${algn}"><a:lnSpc><a:spcPct val="${lh}"/></a:lnSpc></a:pPr>${line ? `<a:r><a:rPr ${rpr}>${run}</a:rPr><a:t>${X(line)}</a:t></a:r>` : ''}<a:endParaRPr ${rpr}>${run}</a:endParaRPr></a:p>`).join('');
    const anchor = { top: 't', middle: 'ctr', bottom: 'b' }[it.valign || 'top'];
    return `<p:sp><p:nvSpPr><p:cNvPr id="${id}" name="${X(it.name || 'Text ' + id)}"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr><p:spPr>${xfrm(it)}<a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/><a:ln><a:noFill/></a:ln></p:spPr><p:txBody><a:bodyPr wrap="square" lIns="0" tIns="0" rIns="0" bIns="0" rtlCol="0" anchor="${anchor}"><a:noAutofit/></a:bodyPr><a:lstStyle/>${paras}</p:txBody></p:sp>`;
  }

  function picXml(it, id, rid) {
    let src = '';
    if (it.srcRect) { const r = it.srcRect, v = x => Math.round(x * 100000); src = `<a:srcRect l="${v(r.l)}" t="${v(r.t)}" r="${v(r.r)}" b="${v(r.b)}"/>`; }
    else if (it.fit === 'cover' && it.img.pxW && it.img.pxH) {
      const ir = it.img.pxW / it.img.pxH, br = it.w / it.h;
      if (ir > br) { const c = (1 - br / ir) / 2 * 100000; src = `<a:srcRect l="${Math.round(c)}" r="${Math.round(c)}"/>`; }
      else if (ir < br) { const c = (1 - ir / br) / 2 * 100000; src = `<a:srcRect t="${Math.round(c)}" b="${Math.round(c)}"/>`; }
    }
    const a = it.alpha != null && it.alpha < 1 ? `<a:alphaModFix amt="${Math.round(it.alpha * 100000)}"/>` : '';
    return `<p:pic><p:nvPicPr><p:cNvPr id="${id}" name="${X(it.name || 'Bild ' + id)}"/><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="${rid}">${a}</a:blip>${src}<a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr>${xfrm(it)}<a:prstGeom prst="rect"><a:avLst/></a:prstGeom>${effXml(it)}</p:spPr></p:pic>`;
  }

  const NS = 'xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"';
  const REL = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  const rels = arr => `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${arr.map(r => `<Relationship Id="${r[0]}" Type="${r[1]}" Target="${r[2]}"/>`).join('')}</Relationships>`;

  const THEME = (fontH, fontB) => `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Oeffikoje"><a:themeElements><a:clrScheme name="Oeffikoje"><a:dk1><a:srgbClr val="000000"/></a:dk1><a:lt1><a:srgbClr val="FFFFFF"/></a:lt1><a:dk2><a:srgbClr val="1F2937"/></a:dk2><a:lt2><a:srgbClr val="F3F4F6"/></a:lt2><a:accent1><a:srgbClr val="1D4ED8"/></a:accent1><a:accent2><a:srgbClr val="DC2626"/></a:accent2><a:accent3><a:srgbClr val="059669"/></a:accent3><a:accent4><a:srgbClr val="D97706"/></a:accent4><a:accent5><a:srgbClr val="7C3AED"/></a:accent5><a:accent6><a:srgbClr val="0891B2"/></a:accent6><a:hlink><a:srgbClr val="1D4ED8"/></a:hlink><a:folHlink><a:srgbClr val="7C3AED"/></a:folHlink></a:clrScheme><a:fontScheme name="Oeffikoje"><a:majorFont><a:latin typeface="${X(fontH)}"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont><a:minorFont><a:latin typeface="${X(fontB)}"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont></a:fontScheme><a:fmtScheme name="Office"><a:fillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:fillStyleLst><a:lnStyleLst><a:ln w="6350"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="12700"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="19050"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln></a:lnStyleLst><a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst><a:bgFillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:bgFillStyleLst></a:fmtScheme></a:themeElements><a:objectDefaults/><a:extraClrSchemeLst/></a:theme>`;

  function buildPptx(doc) {
    // doc: {w,h,title,fontHead,fontBody, slides:[{bg:'#hex', items:[...] }]}
    const files = [], media = []; let mediaN = 0;
    const W = E(doc.w), H = E(doc.h);
    const slideIds = doc.slides.map((_, i) => i);
    files.push({ name: '[Content_Types].xml', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Default Extension="jpeg" ContentType="image/jpeg"/><Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/><Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/><Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>${slideIds.map(i => `<Override PartName="/ppt/slides/slide${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>`).join('')}<Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/><Override PartName="/ppt/presProps.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presProps+xml"/><Override PartName="/ppt/viewProps.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.viewProps+xml"/><Override PartName="/ppt/tableStyles.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.tableStyles+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/><Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/></Types>` });
    files.push({ name: '_rels/.rels', data: rels([['rId1', REL + '/officeDocument', 'ppt/presentation.xml'], ['rId2', 'http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties', 'docProps/core.xml'], ['rId3', REL + '/extended-properties', 'docProps/app.xml']]) });
    const now = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
    files.push({ name: 'docProps/core.xml', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:dcmitype="http://purl.org/dc/dcmitype/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${X(doc.title || 'Öffikoje')}</dc:title><dc:creator>Öffikoje</dc:creator><dcterms:created xsi:type="dcterms:W3CDTF">${now}</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">${now}</dcterms:modified></cp:coreProperties>` });
    files.push({ name: 'docProps/app.xml', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties"><Application>Öffikoje</Application><Slides>${doc.slides.length}</Slides></Properties>` });
    files.push({ name: 'ppt/presentation.xml', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:presentation ${NS} saveSubsetFonts="1"><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst><p:sldIdLst>${slideIds.map(i => `<p:sldId id="${256 + i}" r:id="rId${10 + i}"/>`).join('')}</p:sldIdLst><p:sldSz cx="${W}" cy="${H}"/><p:notesSz cx="6858000" cy="9144000"/><p:defaultTextStyle><a:defPPr><a:defRPr lang="de-DE"/></a:defPPr></p:defaultTextStyle></p:presentation>` });
    files.push({ name: 'ppt/_rels/presentation.xml.rels', data: rels([['rId1', REL + '/slideMaster', 'slideMasters/slideMaster1.xml'], ['rId2', REL + '/theme', 'theme/theme1.xml'], ['rId3', REL + '/presProps', 'presProps.xml'], ['rId4', REL + '/viewProps', 'viewProps.xml'], ['rId5', REL + '/tableStyles', 'tableStyles.xml'], ...slideIds.map(i => ['rId' + (10 + i), REL + '/slide', `slides/slide${i + 1}.xml`])]) });
    files.push({ name: 'ppt/presProps.xml', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:presentationPr ${NS}/>` });
    files.push({ name: 'ppt/viewProps.xml', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:viewPr ${NS}><p:normalViewPr><p:restoredLeft sz="15620"/><p:restoredTop sz="94660"/></p:normalViewPr><p:gridSpacing cx="76200" cy="76200"/></p:viewPr>` });
    files.push({ name: 'ppt/tableStyles.xml', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><a:tblStyleLst xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" def="{5C22544A-7EE6-4342-B048-85BDC9FD1C3A}"/>` });
    files.push({ name: 'ppt/theme/theme1.xml', data: THEME(doc.fontHead || 'Montserrat', doc.fontBody || 'Open Sans') });
    const emptyTree = `<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>`;
    files.push({ name: 'ppt/slideMasters/slideMaster1.xml', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:sldMaster ${NS}><p:cSld><p:bg><p:bgRef idx="1001"><a:schemeClr val="bg1"/></p:bgRef></p:bg><p:spTree>${emptyTree}</p:spTree></p:cSld><p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/><p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst><p:txStyles><p:titleStyle><a:lvl1pPr><a:defRPr sz="4400"/></a:lvl1pPr></p:titleStyle><p:bodyStyle><a:lvl1pPr><a:defRPr sz="2000"/></a:lvl1pPr></p:bodyStyle><p:otherStyle><a:lvl1pPr><a:defRPr sz="1800"/></a:lvl1pPr></p:otherStyle></p:txStyles></p:sldMaster>` });
    files.push({ name: 'ppt/slideMasters/_rels/slideMaster1.xml.rels', data: rels([['rId1', REL + '/slideLayout', '../slideLayouts/slideLayout1.xml'], ['rId2', REL + '/theme', '../theme/theme1.xml']]) });
    files.push({ name: 'ppt/slideLayouts/slideLayout1.xml', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:sldLayout ${NS} type="blank" preserve="1"><p:cSld name="Leer"><p:spTree>${emptyTree}</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>` });
    files.push({ name: 'ppt/slideLayouts/_rels/slideLayout1.xml.rels', data: rels([['rId1', REL + '/slideMaster', '../slideMasters/slideMaster1.xml']]) });

    doc.slides.forEach((s, si) => {
      const srels = [['rId1', REL + '/slideLayout', '../slideLayouts/slideLayout1.xml']];
      let id = 2, body = '';
      for (const it of s.items) {
        if (it.kind === 'rect' || it.kind === 'ellipse' || it.kind === 'path') body += shapeXml(it, id++);
        else if (it.kind === 'text') body += textXml(it, id++);
        else if (it.kind === 'pic') {
          const fname = `bild${++mediaN}.${it.img.ext}`; media.push({ name: 'ppt/media/' + fname, data: it.img.bytes });
          const rid = 'rId' + (srels.length + 1); srels.push([rid, REL + '/image', '../media/' + fname]);
          body += picXml(it, id++, rid);
        }
      }
      const bg = s.bg ? `<p:bg><p:bgPr>${fillXml(s.bg)}<a:effectLst/></p:bgPr></p:bg>` : '';
      files.push({ name: `ppt/slides/slide${si + 1}.xml`, data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:sld ${NS}><p:cSld>${bg}<p:spTree>${emptyTree}${body}</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sld>` });
      files.push({ name: `ppt/slides/_rels/slide${si + 1}.xml.rels`, data: rels(srels) });
    });
    return zip([...files, ...media]);
  }
  G.OeffiPptx = { buildPptx, zip, crc32 };
})(typeof window !== 'undefined' ? window : globalThis);
