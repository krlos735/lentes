// Motor de siluetas de Óptica Duhalde (diseño propio, medidas en mm). Compartido por la tienda y el asesor.
const FCOL = {Dorado:'#c9a24a', 'Dorado claro':'#dcc07a', 'Dorado mate':'#a88a4a', 'Oro rosa':'#d4a08a', Miel:'#c98a3c', Coral:'#e8735a', Durazno:'#f0a982', 'Carey claro':'#b07a45', Carey:'#6b3f1f', 'Verde manzana':'#8bbf5a', Turquesa:'#2fa7a0', Beige:'#d8c3a0', 'Champaña cristal':'#e9d8b4', Plateado:'#b8bcc4', 'Plateado brillante':'#d0d4da', 'Rosa empolvado':'#d9a5b3', 'Gris perla':'#a9adb5', 'Azul suave':'#7a9cc6', Lavanda:'#a99ad1', Transparente:'#e6e9ee', Café:'#5a3a22', Oliva:'#6b6b2e', Mostaza:'#c49a2c', Cobre:'#b4673a', Negro:'#151515', 'Azul marino':'#1d2d5a', 'Rojo intenso':'#b0102a', Blanco:'#f4f4f4', Gunmetal:'#4a4f57', 'Azul eléctrico':'#2050c8', 'Vino':'#6d1f2f', 'Verde botella':'#1f4a3a', 'Ciruela':'#5b2a4e'};
const SIL = [
  // medidas reales de catálogo (calibre × altura, puente) · nc: corte nasal · tp: más ancho arriba que abajo
  {k:'redondo', n:'Redondo', f:'redondo', sh:{n:2.15, nc:0.04}, w:47, h:43, b:21, rim:[3.6, 3.2, 2.9], br:'keyhole', type:'full', fin:'solido', pins:true},
  {k:'redondo-metal', n:'Redondo metal', f:'redondo', sh:{n:2}, w:46, h:44, b:21, rim:[1.2, 1.2, 1.2], br:'wire', type:'full', fin:'metal', pads:true},
  {k:'panto', n:'Panto', f:'redondo', sh:{n:2.5, flatTop:0.9, nc:0.08, tp:0.05}, w:48, h:41, b:20, rim:[3.9, 3.4, 2.7], br:'keyhole', type:'full', fin:'solido', pins:true},
  {k:'panto-cristal', n:'Panto cristal', f:'redondo', sh:{n:2.5, flatTop:0.9, nc:0.08, tp:0.05}, w:49, h:42, b:20, rim:[3.7, 3.2, 2.7], br:'keyhole', type:'full', fin:'cristal'},
  {k:'ovalado', n:'Ovalado', f:'ovalado', sh:{n:2.3, nc:0.1}, w:52, h:34, b:18, rim:[2.9, 2.5, 2.2], br:'saddle', type:'full', fin:'solido'},
  {k:'ovalado-metal', n:'Ovalado metal', f:'ovalado', sh:{n:2.3, nc:0.08}, w:51, h:32, b:19, rim:[1.1, 1.1, 1.1], br:'wire', type:'full', fin:'metal', pads:true},
  {k:'cuadrado', n:'Cuadrado', f:'cuadrado', sh:{n:4.2, nc:0.12, tp:0.04}, w:51, h:40, b:19, rim:[4.2, 3.7, 3.1], br:'saddle', type:'full', fin:'solido', pins:true},
  {k:'cuadrado-xl', n:'Cuadrado XL', f:'oversize', bold:true, sh:{n:4, nc:0.13, tp:0.05}, w:55, h:45, b:18, rim:[4.8, 4.1, 3.2], br:'saddle', type:'full', fin:'solido'},
  {k:'rectangular', n:'Rectangular', f:'rectangular', sh:{n:5.5, nc:0.12, tp:0.04}, w:54, h:32, b:17, rim:[3.2, 2.9, 2.4], br:'saddle', type:'full', fin:'solido', pins:true},
  {k:'rect-semi', n:'Semi al aire', f:'rectangular', sh:{n:5, nc:0.12}, w:54, h:31, b:18, rim:[2.7, 1.9, 0.5], br:'wire', type:'semi', fin:'metal', pads:true},
  {k:'rect-aire', n:'Al aire', f:'rectangular', sh:{n:4.4, nc:0.1}, w:52, h:30, b:18, rim:[0, 0, 0], br:'wire', type:'rimless', fin:'metal', pads:true},
  {k:'wayfarer', n:'Wayfarer', f:'wayfarer', sh:{n:3.4, nc:0.16, tp:0.14}, w:52, h:38, b:18, rim:[5.3, 3.7, 2.9], wing:3.5, br:'saddle', type:'full', fin:'solido', pins:true},
  {k:'wayfarer-degradado', n:'Wayfarer degradado', f:'wayfarer', sh:{n:3.4, nc:0.16, tp:0.14}, w:54, h:39, b:18, rim:[5.3, 3.7, 2.9], wing:3.5, br:'saddle', type:'full', fin:'degradado', pins:true},
  {k:'browline', n:'Browline', f:'browline', sh:{n:2.8, nc:0.1, tp:0.06}, w:51, h:39, b:20, rim:[5.1, 2.9, 0.8], wing:2.5, br:'wire', type:'browline', fin:'solido', pads:true, pins:true},
  {k:'gato', n:'Ojo de gato', f:'gato', sh:{n:2.8, nc:0.14, tp:0.1, cat:0.26}, w:53, h:37, b:17, rim:[4.6, 3.4, 2.7], wing:5, br:'keyhole', type:'full', fin:'solido', pins:true},
  {k:'gato-metal', n:'Ojo de gato metal', f:'gato', sh:{n:2.7, nc:0.12, tp:0.08, cat:0.16}, w:52, h:36, b:18, rim:[1.3, 1.2, 1.1], br:'wire', type:'full', fin:'metal', pads:true},
  {k:'mariposa', n:'Mariposa', f:'oversize', bold:true, sh:{n:3, nc:0.16, tp:0.12, cat:0.14}, w:57, h:46, b:16, rim:[4.8, 3.9, 3.1], wing:4, br:'keyhole', type:'full', fin:'solido'},
  {k:'aviador', n:'Aviador', f:'aviador', sh:{n:2.4, flatTop:0.94, drop:0.22, tt:0.32}, w:58, h:50, b:14, rim:[1.4, 1.3, 1.3], br:'double', type:'full', fin:'metal', pads:true},
  {k:'navigator', n:'Navigator', f:'aviador', sh:{n:3.4, flatTop:0.96, drop:0.1, nc:0.1, tp:0.08}, w:57, h:46, b:15, rim:[1.6, 1.4, 1.4], br:'double', type:'full', fin:'metal', pads:true},
  {k:'hexagonal', n:'Hexagonal', f:'geometrico', sh:{poly:6}, w:51, h:44, b:20, rim:[1.3, 1.3, 1.3], br:'wire', type:'full', fin:'metal', pads:true},
  {k:'octogonal', n:'Octogonal', f:'geometrico', sh:{poly:8}, w:50, h:44, b:20, rim:[3.4, 3.1, 2.7], br:'keyhole', type:'full', fin:'solido'},
  {k:'pentagonal', n:'Geométrico', f:'geometrico', sh:{poly:5}, w:51, h:42, b:19, rim:[3.6, 3.1, 2.5], br:'saddle', type:'full', fin:'cristal'},
  {k:'dframe', n:'D-frame', f:'wayfarer', sh:{dframe:true, nc:0.08}, w:50, h:40, b:20, rim:[4.4, 3.6, 2.9], br:'keyhole', type:'full', fin:'solido', pins:true},
  {k:'flattop', n:'Flat-top sol', f:'oversize', bold:true, sh:{n:4.6, flatTop:0.92, nc:0.14, tp:0.1}, w:59, h:44, b:16, rim:[5.4, 4.2, 3.2], wing:3, br:'saddle', type:'full', fin:'solido', sun:true},
  {k:'rect-fino', n:'Rectangular fino', f:'rectangular', sh:{n:5, nc:0.12, tp:0.03}, w:53, h:28, b:17, rim:[3, 2.6, 2.2], br:'saddle', type:'full', fin:'solido', pins:true},
  {k:'rect-metal', n:'Rectangular metal', f:'rectangular', sh:{n:4.6, nc:0.1}, w:53, h:31, b:18, rim:[1.1, 1.1, 1.1], br:'wire', type:'full', fin:'metal', pads:true},
  {k:'semi-acetato', n:'Semi al aire acetato', f:'rectangular', sh:{n:4.4, nc:0.12, tp:0.06}, w:54, h:33, b:18, rim:[4.6, 3, 0.6], wing:2, br:'wire', type:'semi', fin:'solido', pads:true},
  {k:'clubmaster-redondo', n:'Clubmaster redondo', f:'browline', sh:{n:2.1, nc:0.04}, w:48, h:44, b:20, rim:[5, 2.8, 1], wing:2, br:'wire', type:'browline', fin:'solido', pads:true, pins:true},
  {k:'gato-fino', n:'Ojo de gato fino', f:'gato', sh:{n:2.6, nc:0.14, tp:0.08, cat:0.3}, w:53, h:34, b:17, rim:[3.4, 2.6, 2.2], wing:4, br:'keyhole', type:'full', fin:'solido', pins:true},
  {k:'hex-grande', n:'Hexagonal grande', f:'geometrico', bold:true, sh:{poly:6}, w:56, h:50, b:17, rim:[5, 4.4, 4], br:'saddle', type:'full', fin:'solido'},
  {k:'doble-puente', n:'Doble puente', f:'aviador', sh:{n:4.4, flatTop:0.96, nc:0.12, tp:0.06}, w:55, h:44, b:16, rim:[3.4, 3, 2.6], br:'wire', bar:true, pads:true, type:'full', fin:'solido'},
  {k:'corazon', n:'Corazón', f:'oversize', bold:true, sh:{heart:true}, w:50, h:44, b:18, rim:[4, 3.6, 3.4], br:'keyhole', type:'full', fin:'solido', sun:true}
];
const CAREY = {'#6b3f1f':1, '#b07a45':1};
const FIN = {solido:'Acetato', cristal:'Acetato cristal', degradado:'Acetato degradado', metal:'Metal'};

// ---- Geometría ----
function lensPts(p){
  const sh = p.sh, w = p.w, h = p.h;
  if (sh.poly){
    const k = sh.poly, verts = [];
    if (k === 5) verts.push([1, 0.45], [0.72, 1], [-0.78, 1], [-1, 0.35], [-0.6, -1], [0.7, -1]);
    else { const rot = k === 6 ? 0 : Math.PI/k; for (let i = 0; i < k; i++){ const a = rot + i*2*Math.PI/k; verts.push([Math.cos(a), Math.sin(a)]); } }
    let pts = [];
    for (let i = 0; i < verts.length; i++){ const a = verts[i], b = verts[(i + 1) % verts.length]; for (let j = 0; j < 24; j++){ const t = j/24; pts.push([a[0] + (b[0] - a[0])*t, a[1] + (b[1] - a[1])*t]); } }
    for (let it = 0; it < 6; it++) pts = pts.map((q, i) => { const a = pts[(i - 1 + pts.length) % pts.length], b = pts[(i + 1) % pts.length]; return [(a[0] + 2*q[0] + b[0])/4, (a[1] + 2*q[1] + b[1])/4]; });
    const mx = Math.max(...pts.map(q => Math.abs(q[0]))), my = Math.max(...pts.map(q => Math.abs(q[1])));
    return pts.map(([x, y]) => [x/mx*w/2, y/my*h/2]);
  }
  if (sh.heart){
    const raw = [];
    for (let i = 0; i < 200; i++){ const t = i/200*Math.PI*2; raw.push([16*Math.sin(t)**3, 13*Math.cos(t) - 5*Math.cos(2*t) - 2*Math.cos(3*t) - Math.cos(4*t)]); }
    const xs = raw.map(q => q[0]), ys = raw.map(q => q[1]), mx = Math.max(...xs.map(Math.abs)), y0 = (Math.max(...ys) + Math.min(...ys))/2, my = (Math.max(...ys) - Math.min(...ys))/2;
    return raw.map(([x, y]) => [x/mx*w/2, (y - y0)/my*h/2]);
  }
  const pts = [];
  for (let i = 0; i < 200; i++){
    const t = i/200*Math.PI*2, c = Math.cos(t), si = Math.sin(t);
    const n = sh.dframe ? (si > 0 ? 8 : 2.4) : sh.n;
    let x = w/2*Math.sign(c)*Math.abs(c)**(2/n), y = h/2*Math.sign(si)*Math.abs(si)**(2/n);
    const u = x/(w/2), v = y/(h/2);
    if (sh.flatTop && v > 0) y *= sh.flatTop;
    if (sh.tp) x *= 1 + sh.tp*v*0.5;                                        // trapecio: más ancho arriba
    if (sh.nc && u < 0 && v < 0) x *= 1 - sh.nc*(-v)**1.4*(-u);             // corte nasal: libera la nariz
    if (sh.cat && u > 0 && v > 0) y += h*sh.cat*u**2.6*v**0.8;              // esquina exterior levantada
    if (sh.cat && u > 0 && v < 0) y *= 1 - 0.22*u**2;
    if (sh.drop && v < 0) y -= h*sh.drop*(-v)*(1 - u)/2;                    // gota del aviador hacia la nariz
    if (sh.tt && u > 0 && v < 0) y *= 1 - sh.tt*u**2;
    pts.push([x, y]);
  }
  return pts;
}
const SILG = {};
function silGeo(p){
  if (SILG[p.k]) return SILG[p.k];
  const inner = lensPts(p), N = inner.length, cx = p.b/2 + p.w/2, [rt, rs, rb] = p.rim;
  const topY = Math.max(...inner.map(q => q[1])), botY = Math.min(...inner.map(q => q[1]));
  const offset = () => inner.map((q, i) => {
    const a = inner[(i - 1 + N) % N], b = inner[(i + 1) % N];
    let nx = b[1] - a[1], ny = -(b[0] - a[0]); const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
    const v = q[1] > 0 ? q[1]/topY : -q[1]/botY;
    const t = q[1] > 0 ? rs + (rt - rs)*v*v : rs + (rb - rs)*v*v;
    return [q[0] + nx*t, q[1] + ny*t];
  });
  let outer;
  if (p.fin === 'metal' || p.sh.poly || p.sh.dframe || p.type !== 'full') outer = offset();
  else {
    // acetato: contorno exterior más cuadrado que el lente, con ala en la esquina superior externa
    const sh2 = {...p.sh, n:p.sh.n < 2.6 ? p.sh.n : Math.min(10, p.sh.n*1.2 + 0.3)}, o = lensPts({sh:sh2, w:p.w + 2*rs, h:p.h + rt + rb});
    const dy = (rt - rb)/2, oTop = Math.max(...o.map(q => q[1]));
    outer = o.map(([x, y]) => { const u = x/(p.w/2 + rs), v = (y)/oTop; let X = x, Y = y + dy; if (p.wing && u > 0 && v > 0){ X += p.wing*0.45*u**4*v**2; Y += p.wing*0.45*u**5*v; } return [X, Y]; });
    // nunca más delgado que 2 mm respecto del lente
    const off = offset();
    outer = outer.map((q, i) => { const r = off[i]; const dq = Math.hypot(q[0], q[1]), dr = Math.hypot(r[0], r[1]); return dq < dr - 0.6 ? r : q; });
  }
  const F = n => n.toFixed(2);
  const D = (pts, s) => 'M' + pts.map(([x, y]) => `${F(s*(cx + x))},${F(-y)}`).join('L');
  const both = (pts, close = true) => D(pts, 1) + (close ? 'Z' : '') + D(pts, -1) + (close ? 'Z' : '');
  // tramo superior para semi al aire y browline
  const run = cut => { let st = inner.findIndex((q, i) => q[1] <= cut*topY && inner[(i + 1) % N][1] > cut*topY); const idx = []; for (let j = 1; j < N; j++){ const i = (st + j) % N; if (inner[i][1] > cut*topY) idx.push(i); else break; } return idx; };
  let frameD = '', innerD = '', outerD = '', extras = [];
  if (p.type === 'full'){ frameD = both(outer) + both(inner); innerD = both(inner); outerD = both(outer); }
  else if (p.type === 'semi' || p.type === 'browline'){
    const idx = run(p.type === 'semi' ? -0.05 : 0.12), o = idx.map(i => outer[i]), ii = idx.map(i => inner[i]).reverse();
    const band = s => D(o.concat(ii), s) + 'Z';
    frameD = band(1) + band(-1); innerD = D(idx.map(i => inner[i]), 1) + D(idx.map(i => inner[i]), -1); outerD = D(o, 1) + D(o, -1);
    if (p.type === 'semi') extras.push({d:both(inner), w:0.45, kind:'nylon'});
    else extras.push({d:both(inner), w:p.rim[2] + 0.2, kind:'metal'});
  }
  else { innerD = both(inner); extras.push({d:both(inner), w:0.5, kind:'edge'}); }
  // puente
  const by = (p.k === 'aviador' || p.k === 'navigator' ? 0.32 : 0.5)*topY, bx = p.type === 'rimless' ? p.b/2 + 0.6 : p.b/2 - rs*0.35;
  let bridge;
  if (p.br === 'keyhole' || p.br === 'saddle'){
    // el borde superior del puente sigue la línea de los aros a la altura de la nariz
    const nasal = outer.filter(q => q[1] > 0 && q[0] < -p.w/2 + 4), yRim = nasal.length ? Math.max(...nasal.map(q => q[1])) : topY + rt;
    const bxx = p.b/2 + 0.4, yT = yRim - 0.4, yE = topY*0.42, yC = yE + (p.br === 'keyhole' ? 5 : 2.2);
    bridge = {fill:true, d:`M${F(-bxx)} ${F(-yT)}Q0 ${F(-yT + 0.5)} ${F(bxx)} ${F(-yT)}L${F(bxx)} ${F(-yE)}C${F(bxx*0.55)} ${F(-yE)} ${F(bxx*0.55)} ${F(-yC)} 0 ${F(-yC)}C${F(-bxx*0.55)} ${F(-yC)} ${F(-bxx*0.55)} ${F(-yE)} ${F(-bxx)} ${F(-yE)}Z`};
  } else bridge = {fill:false, w:p.type === 'rimless' ? 1.6 : 1.3, d:`M${-bx} ${F(-by)}Q0 ${F(-by - 3)} ${bx} ${F(-by)}`};
  if (p.br === 'double' || p.bar){ const tx = cx - p.w*(p.bar ? 0.22 : 0.16), ty = topY + (p.bar ? p.rim[0] - 0.4 : 0.4); extras.push({d:`M${F(-tx)} ${F(-ty)}Q0 ${F(-ty - (p.bar ? 0.4 : 1.4))} ${F(tx)} ${F(-ty)}`, w:p.bar ? 2.2 : 1.3, kind:'metal'}); }
  // bisagras y patillas cortas
  const hy = topY*(p.fin === 'metal' || p.type === 'rimless' ? 0.5 : 0.62), near = outer.filter(q => Math.abs(q[1] - hy) < 4), ex = cx + (near.length ? Math.max(...near.map(q => q[0])) : p.w/2) - (p.type === 'rimless' ? 0 : 0.6);
  const th = p.fin === 'metal' ? 1.8 : Math.min(5, rt*0.95);
  const stub = (s, len = 9) => `M${F(s*(ex - 1.5))} ${F(-(hy + th/2))}L${F(s*(ex + len))} ${F(-(hy + th*0.32))}L${F(s*(ex + len))} ${F(-(hy - th*0.32))}L${F(s*(ex - 1.5))} ${F(-(hy - th/2))}Z`;
  const pins = [];
  if (p.pins) for (const s of [1, -1]) pins.push([s*(ex - rs*0.7), -(hy + 1.3)], [s*(ex - rs*0.7), -(hy - 1.2)]);
  if (p.type === 'rimless') for (const s of [1, -1]) pins.push([s*(p.b/2 + 2.2), -by], [s*(ex - 2), -hy]);
  const pads = p.pads ? [[p.b/2 + 1.9, p.h*0.08], [-(p.b/2 + 1.9), p.h*0.08]] : [];
  // brillo: tramo del borde exterior arriba a la izquierda de la imagen
  const arc = (s, a0, a1) => { if (p.type === 'rimless') return ''; const src = p.type === 'full' ? outer : null; if (!src) return ''; const seg = []; for (let i = Math.floor(N*a0); i <= Math.floor(N*a1); i++){ const q = src[i], r = inner[i]; seg.push(`${F(s*(cx + (q[0]*0.6 + r[0]*0.4)))},${F(-(q[1]*0.6 + r[1]*0.4))}`); } return 'M' + seg.join('L'); };
  const glintD = arc(1, 0.27, 0.38) + arc(-1, 0.12, 0.23);
  return (SILG[p.k] = {frameD, innerD, outerD, lensD:both(inner), bridge, stubD:stub(1, 4) + stub(-1, 4), stubShortD:stub(1, 2.5) + stub(-1, 2.5), hy, th, extras, pins, pads, glintD, topY, botY, cx, ex});
}
// SVG simple (para las fichas de selección)
function silSvg(p, color){
  const G = silGeo(p);
  return `<svg viewBox="-86 -42 172 84" aria-hidden="true"><g fill="${color}">${G.frameD ? `<path fill-rule="evenodd" d="${G.frameD}"/>` : ''}${G.bridge.fill ? `<path d="${G.bridge.d}"/>` : ''}<path d="${G.stubD}"/></g><g fill="none" stroke="${color}" stroke-linecap="round">${G.bridge.fill ? '' : `<path d="${G.bridge.d}" stroke-width="${G.bridge.w + 0.6}"/>`}${G.extras.map(e => `<path d="${e.d}" stroke-width="${Math.max(1, e.w + 0.5)}" ${e.kind === 'nylon' || e.kind === 'edge' ? 'opacity=".55"' : ''}/>`).join('')}</g></svg>`;
}

export {SIL, FCOL, silSvg, silGeo};
