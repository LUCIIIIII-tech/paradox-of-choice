// ================= sunod, part 1: the street at night. A real one-point perspective: the two house fronts and the asphalt
// are painted flat (in metres), then projected column by column / row by row into one world plate, once. =================
const VPX = 540, VPY = 760, FOC = 900, EYE = 1.6, HW = 2.8, Z0 = 2.3, Z1 = 44, PXM = 150, FH = 7;   // eye 1.6 m, street 5.6 m wide
const PW = { ox: 300, oy: 260, w: 1680, h: 2500 };                     // the plate covers world x -300..1380, y -260..2240
const proj = (X, Y, Z) => [VPX + X * FOC / Z, VPY - (Y - EYE) * FOC / Z];
const sc_ = Z => FOC / Z;                                                // screen px per metre at depth Z
const WIN = [];                                                          // lit windows: [X, Y, Z, colour] for the light pass
const rgbA = (r, gg, b) => `rgba(${r},${gg},${b},A)`;

// ---- texture helpers (texture space: x = metres along the street * PXM, y = (FH - height) * PXM) ----
const tx = z => (z - Z0) * PXM, ty = Y => (FH - Y) * PXM, mm = v => v * PXM;
function stains(x, y, w, h, n, seed) { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); for (let i = 0; i < n; i++) { const sx = x + hash(i * 3.7 + seed) * w, sy = y + hash(i * 5.1 + seed) * h * .4, l = h * (.2 + .7 * hash(i * 2.3 + seed)), ww = 3 + 14 * hash(i + seed);
  g.fillStyle = lg(0, sy, 0, sy + l, [`rgba(20,18,12,${.1 + .18 * hash(i * 9 + seed)})`, 'rgba(20,18,12,0)']); g.fillRect(sx, sy, ww, l); } g.restore(); }
function speckle(x, y, w, h, seed) { const n = Math.round(w * h / 90); for (let i = 0; i < n; i++) { const px = x + hash(i * 1.37 + seed) * w, py = y + hash(i * 2.71 + seed) * h, v = hash(i * 7.3 + seed); g.fillStyle = v > .5 ? `rgba(20,18,14,${.12 + .2 * hash(i + seed)})` : `rgba(235,228,210,${.06 + .1 * hash(i * 3)})`; g.fillRect(px, py, 2 + 3 * hash(i * 5), 2 + 2 * hash(i * 9)); } }
function cracks(x, y, w, h, n, seed, col = 'rgba(14,12,10,.7)') { g.save(); g.strokeStyle = col; g.lineCap = 'round'; for (let i = 0; i < n; i++) { let px = x + hash(i * 4.1 + seed) * w, py = y + hash(i * 6.3 + seed) * h; g.lineWidth = 1.2 + 1.5 * hash(i + seed); g.beginPath(); g.moveTo(px, py);
  for (let k = 0; k < 7; k++) { px += (hash(i * 13 + k + seed) - .5) * 40; py += 8 + 22 * hash(i * 17 + k + seed); g.lineTo(px, py); } g.stroke(); } g.restore(); }
// hollow-block fence: rendered blocks, mortar, a cement cap, stains and moss at the foot
function blockWall(x0, x1, h, col, seed) { const y1 = ty(0), y0 = ty(h); g.fillStyle = col; g.fillRect(x0, y0, x1 - x0, y1 - y0);
  const bw = mm(.4), bh = mm(.2); g.strokeStyle = 'rgba(30,26,20,.45)'; g.lineWidth = 2; g.beginPath();
  for (let r = 0, y = y1; y > y0; y -= bh, r++) { g.moveTo(x0, y); g.lineTo(x1, y); for (let x = x0 + (r % 2) * bw / 2; x < x1; x += bw) { g.moveTo(x, y); g.lineTo(x, Math.max(y0, y - bh)); } } g.stroke();
  speckle(x0, y0, x1 - x0, y1 - y0, seed);
  stains(x0, y0, x1 - x0, y1 - y0, Math.round((x1 - x0) / 25), seed); cracks(x0, y0, x1 - x0, y1 - y0, 3, seed);
  g.fillStyle = lg(0, y1 - mm(.35), 0, y1, ['rgba(40,60,30,0)', 'rgba(40,60,30,.55)']); g.fillRect(x0, y1 - mm(.35), x1 - x0, mm(.35));     // moss
  g.fillStyle = '#a8a294'; g.fillRect(x0 - 6, y0 - mm(.08), x1 - x0 + 12, mm(.1)); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x0 - 6, y0 + mm(.02), x1 - x0 + 12, 6); }
// painted house front above the fence: a window with grills (lit or dark), an eave and the corrugated roof edge
function houseFront(x0, x1, yb, yt, col, o, seed, side) { g.fillStyle = col; g.fillRect(x0, ty(yt), x1 - x0, ty(yb) - ty(yt));
  grain(x0, ty(yt), x1 - x0, ty(yb) - ty(yt), Math.round((x1 - x0) * .7), rgbA(30, 26, 20), 1, seed); stains(x0, ty(yt), x1 - x0, ty(yb) - ty(yt), Math.round((x1 - x0) / 30), seed + 3);
  for (const wnd of o.win || []) { const wx0 = x0 + (x1 - x0) * wnd[0], ww = mm(wnd[1]), wy = ty(wnd[2]), wh = mm(wnd[3]);
    g.fillStyle = wnd[4] ? lg(0, wy, 0, wy + wh, ['#ffd88a', '#e8a050', '#a86028']) : '#141820'; g.fillRect(wx0, wy, ww, wh);
    if (wnd[4]) { g.fillStyle = 'rgba(60,30,10,.5)'; g.fillRect(wx0, wy + wh * .55, ww, wh * .45); g.fillStyle = 'rgba(255,240,200,.25)'; g.fillRect(wx0 + ww * .1, wy + 4, ww * .25, wh * .5);    // curtain line, inner glow
      WIN.push([side * HW, wnd[2] + wnd[3] / 2, Z0 + (wx0 + ww / 2) / PXM, wnd[5] || '255,190,110']); }
    g.strokeStyle = '#1c1a16'; g.lineWidth = 5; g.strokeRect(wx0, wy, ww, wh); g.lineWidth = 3; g.beginPath();                                                          // grills
    for (let k = 1; k < 6; k++) { g.moveTo(wx0 + ww * k / 6, wy); g.lineTo(wx0 + ww * k / 6, wy + wh); } for (let k = 1; k < 3; k++) { g.moveTo(wx0, wy + wh * k / 3); g.lineTo(wx0 + ww, wy + wh * k / 3); } g.stroke();
    g.strokeStyle = 'rgba(28,26,22,.8)'; g.lineWidth = 2.5; for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(wx0 + ww * (k + .5) / 6, wy + wh * .5, ww / 14, 0, TAU); g.stroke(); }
    g.fillStyle = '#6e6a60'; g.fillRect(wx0 - 8, wy + wh, ww + 16, 10); }
  const ey = ty(yt); g.fillStyle = '#2a2622'; g.fillRect(x0 - 10, ey - mm(.12), x1 - x0 + 20, mm(.22));                                                                    // eave
  g.fillStyle = '#5a5850'; g.beginPath(); g.moveTo(x0 - 20, ey - mm(.12)); for (let x = x0 - 20; x <= x1 + 20; x += mm(.08)) g.lineTo(x, ey - mm(.12) - (Math.floor((x - x0) / mm(.08)) % 2 ? mm(.05) : 0)); g.lineTo(x1 + 20, ey - mm(.5)); g.lineTo(x0 - 20, ey - mm(.5)); g.closePath(); g.fill();
  stains(x0 - 20, ey - mm(.5), x1 - x0 + 40, mm(.45), 14, seed + 5);   // rust on the roof edge
  g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x0, ey + mm(.1), x1 - x0, mm(.25)); }
// a steel gate: frame, vertical bars, a sheet panel at the bottom, rust, the padlock hasp
function steelGate(x0, x1, h, col, seed) { const y0 = ty(h), y1 = ty(0), w = x1 - x0; g.fillStyle = '#0c0d10'; g.fillRect(x0, y0, w, y1 - y0);
  g.fillStyle = col; g.fillRect(x0, y1 - mm(.9), w, mm(.9)); grain(x0, y1 - mm(.9), w, mm(.9), 260, rgbA(20, 30, 20), 1, seed); stains(x0, y1 - mm(.9), w, mm(.9), 18, seed + 2);
  g.strokeStyle = col; g.lineWidth = mm(.05); g.beginPath(); for (let x = x0 + mm(.12); x < x1; x += mm(.12)) { g.moveTo(x, y0); g.lineTo(x, y1 - mm(.9)); } g.stroke();
  g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 2; g.beginPath(); for (let x = x0 + mm(.12) - mm(.015); x < x1; x += mm(.12)) { g.moveTo(x, y0); g.lineTo(x, y1 - mm(.9)); } g.stroke();
  g.strokeStyle = col; g.lineWidth = mm(.08); g.strokeRect(x0, y0, w, y1 - y0); g.beginPath(); g.moveTo(x0 + w / 2, y0); g.lineTo(x0 + w / 2, y1); g.moveTo(x0, y0 + mm(.35)); g.lineTo(x1, y0 + mm(.35)); g.stroke();
  for (let i = 0; i < 9; i++) { const rx = x0 + hash(i * 3 + seed) * w, ry = y0 + hash(i * 7 + seed) * (y1 - y0); g.fillStyle = lg(0, ry, 0, ry + 60, ['rgba(120,60,20,.55)', 'rgba(120,60,20,0)']); g.fillRect(rx, ry, 4 + 6 * hash(i), 60); } }
function meterBox(x, Y) { const y = ty(Y); rr(x, y, mm(.32), mm(.42), 6); fs('#7c7a70', 3, '#1a1814'); circ(x + mm(.16), y + mm(.16), mm(.09), '#c8d0c8'); circ(x + mm(.16), y + mm(.16), mm(.09), '#1a1814', 2); line([[x + mm(.16), y + mm(.42)], [x + mm(.16), ty(0) + 4]], 5, '#1a1814'); line([[x + mm(.16), y], [x + mm(.16), ty(FH)]], 4, '#141210'); }
function potPlant(x, Y0, s, seed) { const y = ty(Y0); rr(x - mm(.14) * s, y - mm(.3) * s, mm(.28) * s, mm(.3) * s, 4); fs('#8a6a3a', 2, '#1a1410'); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x - mm(.14) * s, y - mm(.12) * s, mm(.28) * s, mm(.12) * s);
  for (let i = 0; i < 16; i++) { const a = -Math.PI / 2 + (hash(i * 3 + seed) - .5) * 2.4, l = mm(.3 + .45 * hash(i * 5 + seed)) * s, bx = x + (hash(i + seed) - .5) * mm(.1) * s, by = y - mm(.28) * s, ex = bx + Math.cos(a) * l, ey = by + Math.sin(a) * l;
    g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(bx + Math.cos(a) * l * .5 + mm(.06), by + Math.sin(a) * l * .5, ex, ey); g.quadraticCurveTo(bx + Math.cos(a) * l * .5 - mm(.06), by + Math.sin(a) * l * .5, bx, by); g.fillStyle = `hsl(${95 + 30 * hash(i + seed)},${30 + 15 * hash(i)}%,${16 + 12 * hash(i * 2 + seed)}%)`; g.fill(); g.strokeStyle = 'rgba(8,12,6,.6)'; g.lineWidth = 1.5; g.stroke(); } }
// the sari-sari store front: a grilled counter window, warm bulb, hanging sachet strips, a hand-painted sign
function storeFront(x0, x1, seed, side) { const w = x1 - x0; blockWall(x0, x1, 1.0, '#8c8676', seed); const wy0 = ty(2.3), wy1 = ty(1.0);
  g.fillStyle = lg(0, wy0, 0, wy1, ['#ffe0a0', '#f0a858', '#a85a26']); g.fillRect(x0 + mm(.1), wy0, w - mm(.2), wy1 - wy0);
  for (let i = 0; i < 26; i++) { const sx = x0 + mm(.2) + (i / 26) * (w - mm(.4)), l = mm(.35 + .4 * hash(i + seed)); for (let k = 0; k < l; k += mm(.07)) { rr(sx, wy0 + mm(.05) + k, mm(.06), mm(.06), 3); g.fillStyle = `hsl(${hash(i * 3) * 360},${55 + 20 * hash(i)}%,${45 + 15 * hash(i * 2)}%)`; g.fill(); } }
  for (let k = 0; k < 4; k++) { rr(x0 + mm(.25) + k * mm(.28), wy1 - mm(.38), mm(.2), mm(.38), 6); g.fillStyle = ['#d8e8f0', '#c83030', '#e8c040', '#3a8a40'][k]; g.globalAlpha = .75; g.fill(); g.globalAlpha = 1; }     // jars on the counter
  g.strokeStyle = '#1a1612'; g.lineWidth = 3; g.beginPath(); for (let x = x0 + mm(.1); x < x1; x += mm(.07)) { g.moveTo(x, wy0); g.lineTo(x, wy1); } for (let y = wy0; y < wy1; y += mm(.07)) { g.moveTo(x0 + mm(.1), y); g.lineTo(x1 - mm(.1), y); } g.stroke();
  rr(x0 - mm(.05), ty(3.0), w + mm(.1), mm(.55), 4); fs('#d8d0b0', 3, '#1a1612'); g.save(); g.font = `bold ${mm(.36)}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#b02a2a'; g.fillText("ALING NENA STORE", x0 + w / 2, ty(2.72)); g.restore();
  stains(x0, ty(3.0), w, mm(.55), 10, seed); houseFront(x0, x1, 3.05, 5.4, '#7a8a82', { win: [[.3, 1.1, 4.8, 1.0, 0]] }, seed + 4, side);
  WIN.push([side * HW, 1.7, Z0 + (x0 + w / 2) / PXM, '255,200,120']); }

// ---- the left and right fronts, painted flat ----
const FAC_W = Math.ceil((Z1 - Z0) * PXM), FAC_H = FH * PXM;
const SEGL = [[2.3, 7.5, 'gate', '#3a5a48', '#c9b79a'], [7.5, 13, 'fence', '#9a9484', '#8aa0a8'], [13, 17.5, 'gate', '#5a3a32', '#d6c8a8'], [17.5, 24, 'fence', '#8a8678', '#a89880'], [24, 30, 'gate', '#2e4a5a', '#b8b0a0'], [30, 44, 'fence', '#857f70', '#9aa49a']];
const SEGR = [[2.3, 8.5, 'fence', '#948e7e', '#b8a890'], [8.5, 14, 'gate', '#4a4a52', '#a8b4b0'], [14, 19, 'store', '', ''], [19, 26, 'fence', '#8e8878', '#c0a888'], [26, 44, 'gate', '#3a4a3a', '#a0a8a0']];
function paintFront(segs, seed, side) { return paint(mk(FAC_W, FAC_H), (w, h) => { segs.forEach((s, i) => { const x0 = tx(s[0]), x1 = tx(s[1]), sd = seed + i * 11;
    if (s[2] === 'store') { storeFront(x0, x1, sd, side); return; }
    houseFront(x0, x1, s[2] === 'gate' ? 2.2 : 2.3, 5.2 + hash(sd) * .9, s[4], { win: [[.18, 1.3, 4.4, 1.1, hash(sd + 1) > .45], [.6, 1.1, 4.4, 1.1, hash(sd + 2) > .7]] }, sd, side);
    if (s[2] === 'gate') { const gx0 = x0 + mm(.6), gx1 = x1 - mm(1.4); blockWall(x0, gx0, 2.2, s[3] === '#5a3a32' ? '#988e7a' : '#928c7c', sd + 1); steelGate(gx0, gx1, 2.1, s[3], sd); blockWall(gx1, x1, 2.2, '#928c7c', sd + 2); meterBox(gx1 + mm(.4), 1.6); potPlant(gx1 + mm(.9), 0, 1.2, sd); }
    else { blockWall(x0, x1, 2.3, s[3], sd); potPlant(x0 + mm(1.2), 0, 1, sd + 3); potPlant(x0 + mm(1.6), 0, .8, sd + 4); if (i % 2) meterBox(x1 - mm(1.4), 1.7); }
    line([[x1 - 2, ty(0)], [x1 - 2, ty(5.6)]], 6, 'rgba(10,9,8,.6)'); });
  g.fillStyle = lg(0, ty(.5), 0, ty(0), ['rgba(0,0,0,0)', 'rgba(0,0,0,.5)']); g.fillRect(0, ty(.5), w, mm(.5)); }); }
const FACL = paintFront(SEGL, 1, -1), FACR = paintFront(SEGR, 50, 1);
// ---- the asphalt, painted flat: x = across (-HW..HW), y = depth ----
const GZ0 = .9, GR = paint(mk(Math.round(2 * HW * PXM), Math.ceil((Z1 - GZ0) * PXM)), (w, h) => { g.fillStyle = '#2c2c30'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 60; i++) { const px = hash(i * 3.1) * w, py = hash(i * 5.7) * h, pw = mm(.6 + 1.4 * hash(i)), ph = mm(.8 + 2 * hash(i * 2)); g.fillStyle = `rgba(${hash(i) > .5 ? '60,60,64' : '18,18,22'},.5)`; g.fillRect(px, py, pw, ph); }     // patches
  const id = g.getImageData(0, 0, w, h), d = id.data; for (let i = 0; i < d.length; i += 4) { const n = (hash(i * .37) - .5) * 34; d[i] += n; d[i + 1] += n; d[i + 2] += n; } g.putImageData(id, 0, 0);        // aggregate
  cracks(0, 0, w, h, 90, 7, 'rgba(8,8,10,.8)');
  for (const sd of [-1, 1]) { const gx = sd < 0 ? 0 : w - mm(.35); g.fillStyle = '#5a5850'; g.fillRect(gx, 0, mm(.35), h); g.fillStyle = '#0a0a0c'; g.fillRect(sd < 0 ? mm(.28) : w - mm(.35), 0, mm(.07), h);
    for (let y = 0; y < h; y += mm(6)) { g.fillStyle = '#1a1a1c'; g.fillRect(gx + 4, y, mm(.35) - 8, mm(.6)); g.strokeStyle = '#4a4a48'; g.lineWidth = 3; for (let k = 0; k < mm(.6); k += 12) { g.beginPath(); g.moveTo(gx + 6, y + k); g.lineTo(gx + mm(.35) - 6, y + k); g.stroke(); } } }   // gutters and grates
  for (let y = mm(1); y < h; y += mm(4)) { g.fillStyle = 'rgba(210,200,170,.28)'; g.fillRect(w / 2 - 6, y, 12, mm(1.6)); } });
// puddles, in the same flat ground space; reflections show only here
const PUD = [[-.9, 4.2, 1.1, .5], [.6, 6.5, 1.3, .7], [-1.6, 9, .9, .5], [1.2, 11, 1.4, .6], [-.3, 15, 1.6, .7], [.9, 21, 1.2, .6], [-1.2, 27, 1.5, .6]];

// ---- project everything into one world plate ----
const PLATE = paint(mk(PW.w, PW.h), (w, h) => { g.translate(PW.ox, PW.oy);
  g.fillStyle = lg(0, -PW.oy, 0, VPY, ['#0a0c16', '#161a2a']); g.fillRect(-PW.ox, -PW.oy, w, h);
  for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(60,64,90,${.08 + .06 * hash(i)})`; ell(-200 + hash(i * 3) * 1500, -100 + hash(i * 5) * 600, 300 + 200 * hash(i), 60 + 40 * hash(i * 2)); g.fill(); }       // cloud banks lit by the city
  for (let sx = -PW.ox; sx < VPX - 2; sx += 2) { const z = HW * FOC / (VPX - sx), z2 = HW * FOC / (VPX - sx - 2); if (z < Z0 || z > Z1) continue; const [, y0] = proj(-HW, FH, z), [, y1] = proj(-HW, 0, z); g.drawImage(FACL, tx(z), 0, Math.max(1, (z2 - z) * PXM), FAC_H, sx, y0, 2.6, y1 - y0); }
  for (let sx = VPX + 2; sx < w - PW.ox; sx += 2) { const z = HW * FOC / (sx - VPX), z2 = HW * FOC / (sx + 2 - VPX); if (z < Z0 || z > Z1) continue; const [, y0] = proj(HW, FH, z), [, y1] = proj(HW, 0, z); g.drawImage(FACR, tx(z2), 0, Math.max(1, (z - z2) * PXM), FAC_H, sx, y0, 2.6, y1 - y0); }
  for (let sy = VPY + 1; sy < h - PW.oy; sy += 2) { const z = EYE * FOC / (sy - VPY), z2 = EYE * FOC / (sy + 2 - VPY); if (z > Z1 || z < GZ0) continue; const [xl] = proj(-HW, 0, z), [xr] = proj(HW, 0, z), v = (z - GZ0) * PXM;
    g.drawImage(GR, 0, v, GR.width, Math.max(1, (z - z2) * PXM), xl, sy, xr - xl, 2.6); }
  // the far end: the street bends away into the dark; a far lamp
  
  // puddles: smooth dark water with a slight sky sheen
  for (const p of PUD) { g.beginPath(); for (let k = 0; k <= 24; k++) { const a = k / 24 * TAU, X = p[0] + Math.cos(a) * p[2] * (1 + .15 * Math.sin(a * 3 + p[1])), Z = p[1] + Math.sin(a) * p[3] * (1 + .2 * Math.cos(a * 2 + p[0])), [x, y] = proj(X, 0, Z); k ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); g.filter = 'blur(3px)'; g.fillStyle = 'rgba(16,18,26,.6)'; g.fill(); g.filter = 'none'; g.strokeStyle = 'rgba(150,150,160,.14)'; g.lineWidth = 1.5; g.stroke(); }
});
const PUDMASK = paint(mk(PW.w, PW.h), (w, h) => { g.translate(PW.ox, PW.oy); g.fillStyle = '#fff';
  for (const p of PUD) { g.beginPath(); for (let k = 0; k <= 24; k++) { const a = k / 24 * TAU, X = p[0] + Math.cos(a) * p[2] * (1 + .15 * Math.sin(a * 3 + p[1])), Z = p[1] + Math.sin(a) * p[3] * (1 + .2 * Math.cos(a * 2 + p[0])), [x, y] = proj(X, 0, Z); k ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); g.fill(); }
  g.globalCompositeOperation = 'source-over'; g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(-PW.ox, VPY, w, h); });       // the whole wet road reflects a little
const REFL = mk(PW.w / 2, PW.h / 2), RG = REFL.getContext('2d');
// a soft ellipse, painted once per colour: what blur(6px) on a filled ellipse looked like
const BLOBS = {}; function blobOf(col) { return BLOBS[col] || (BLOBS[col] = paint(mk(64, 64), (w, h) => { g.fillStyle = rg(32, 32, 0, 32, [`rgba(${col},1)`, `rgba(${col},.85)`, `rgba(${col},.35)`, `rgba(${col},0)`]); g.fillRect(0, 0, 64, 64); })); }

// ---- the concrete post, the sodium lamp, the wires ----
const POLE = { X: -2.35, Z: 8.5 }, LAMPP = { X: -.9, Y: 6.1, Z: 8.5 };
function polePlate() { const [bx, by] = proj(POLE.X, 0, POLE.Z), [, ty_] = proj(POLE.X, 9.5, POLE.Z), s = sc_(POLE.Z), pw = .28 * s;
  g.save(); rr(bx - pw / 2, ty_, pw, by - ty_, 4); g.fillStyle = lg(bx - pw / 2, 0, bx + pw / 2, 0, ['#4a4844', '#8a8678', '#5a5852', '#2a2826']); g.fill();
  g.save(); g.clip(); grain(bx - pw / 2, ty_, pw, by - ty_, 300, rgbA(20, 18, 14), 1, 4); stains(bx - pw / 2, ty_, pw, by - ty_, 18, 9); for (let y = ty_ + 40; y < by; y += 26) { g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(bx - pw / 2, y, pw, 2); } g.restore();
  g.strokeStyle = '#141210'; g.lineWidth = 3; g.stroke();
  for (let k = 0; k < 7; k++) { const py = lerp(by - s * 1.2, by - s * 2.4, k / 6); rr(bx - pw / 2 - 2, py, pw + 4, s * .1, 2); fs(['#d8d0c0', '#c84030', '#e8d040'][k % 3], 2, '#141210'); }       // posters, half torn
  const [lx, ly] = proj(LAMPP.X, LAMPP.Y, LAMPP.Z), [ax, ay] = proj(POLE.X, 6.5, POLE.Z);
  line([[ax, ay], [lx - 20, ly - 26], [lx, ly - 18]], 14, '#1c1a18'); line([[ax, ay - 3], [lx - 20, ly - 29]], 4, 'rgba(160,150,130,.5)');
  g.save(); g.translate(lx, ly); ell(0, 0, 58, 20); fs(lg(0, -20, 0, 20, ['#3a3834', '#1a1816']), 3, '#0a0908'); ell(0, 12, 44, 11); g.fillStyle = '#fff3c0'; g.fill(); g.restore();
  const [cx_, cy_] = proj(POLE.X, 8.2, POLE.Z); rr(cx_ + 14, cy_, 46, 90, 8); fs(lg(cx_ + 14, 0, cx_ + 60, 0, ['#6a6a64', '#3a3a36']), 3, '#0a0908');                                // transformer can
  // wires: sagging spans to posts further down and across, a tangle at the post
  const tops = [[-2.35, 9, 8.5], [-2.35, 8.6, 8.5], [-2.35, 8.2, 8.5]], far = [[-2.35, 9, 26], [-2.35, 8.6, 26], [2.4, 8.4, 30], [2.4, 7.6, 16]];
  g.lineCap = 'round'; for (const a of tops) for (const b of far) { const [x0, y0] = proj(...a), [x1, y1] = proj(...b), sag = 40 + 30 * hash(x1); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1); g.strokeStyle = '#08080a'; g.lineWidth = 2.5; g.stroke(); }
  for (const b of [[2.4, 8.4, 4], [2.4, 7.6, 3]]) { const [x0, y0] = proj(-2.35, 8.4, 8.5), [x1, y1] = proj(...b); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + 70, x1, y1); g.strokeStyle = '#08080a'; g.lineWidth = 4; g.stroke(); }
  for (let k = 0; k < 8; k++) { const [x0, y0] = proj(-2.35, 8 + hash(k) * 1.2, 8.5); g.beginPath(); g.moveTo(x0, y0); g.bezierCurveTo(x0 + 60 * (hash(k * 3) - .2), y0 + 40, x0 - 30, y0 + 60 * hash(k * 5), x0 + 20 * hash(k), y0 + 90); g.strokeStyle = '#0a0a0c'; g.lineWidth = 2; g.stroke(); }       // the tangle
  g.restore(); }
paint(PLATE, () => { g.setTransform(1, 0, 0, 1, PW.ox, PW.oy); polePlate(); fogEnd(); });

// the far end dissolves into fog and dark, no hard wall
function fogEnd() { for (let k = 0; k < 14; k++) { const z = lerp(16, Z1, k / 13), [xl, yt] = proj(-HW - .2, 7.5, z), [xr, yb] = proj(HW + .2, 0, z); g.fillStyle = `rgba(10,12,20,${.09 + .05 * k / 13})`; g.fillRect(xl, yt, xr - xl, yb - yt); }
  const [cx, cy] = proj(0, 2, Z1); g.fillStyle = rg(cx, cy, 0, 260, ['rgba(8,9,14,1)', 'rgba(8,9,14,.8)', 'rgba(8,9,14,0)']); g.fillRect(cx - 260, cy - 260, 520, 520); }
// ---- per frame: the plate, wet reflections, drizzle, lamp + window lights ----
function streetSet(t, o = {}) { const k = o.lamp === undefined ? flick(t) : o.lamp;
  g.drawImage(PLATE, -PW.ox, -PW.oy);
  // reflections: the lamp and the lit windows smeared down the wet road, only on wet ground
  // half resolution, soft pre-made blobs instead of a blur filter per stroke (the blur filter cost ~25 s a frame)
  RG.setTransform(1, 0, 0, 1, 0, 0); RG.globalCompositeOperation = 'source-over'; RG.clearRect(0, 0, REFL.width, REFL.height); RG.setTransform(.5, 0, 0, .5, PW.ox * .5, PW.oy * .5);
  const streak = (X, Y, Z, col, a, wd) => { const [x, y] = proj(X, Y, Z), [, yg] = proj(X, 0, Z), len = Math.min(1400, (yg - y) * 1.6 + 200), B = blobOf(col);
    for (let i = 0; i < 10; i++) { const yy = yg + len * i / 10, wv = Math.sin(t * 2.3 + i * 1.3) * 6 * (1 + i * .3), ww = wd * (1 - i / 14) + 14, hh = len / 9 + 14; RG.globalAlpha = Math.min(1, a * (1 - i / 11)); RG.drawImage(B, x + wv - ww / 2, yy + len / 20 - hh / 2, ww, hh); } RG.globalAlpha = 1; };
  streak(LAMPP.X, LAMPP.Y, LAMPP.Z, '255,214,150', .85 * k, 90);
  for (const w_ of WIN) if (w_[2] < 30) streak(w_[0] * .97, w_[1], w_[2], w_[3], .5, 40 * sc_(w_[2]) / 60);
  RG.setTransform(1, 0, 0, 1, 0, 0); RG.globalCompositeOperation = 'destination-in'; RG.drawImage(PUDMASK, 0, 0, REFL.width, REFL.height);
  g.save(); g.globalCompositeOperation = 'screen'; g.drawImage(REFL, -PW.ox, -PW.oy, PW.w, PW.h); g.restore();
  // lights for the light pass
  const [lx, ly] = proj(LAMPP.X, LAMPP.Y, LAMPP.Z), [px, py] = proj(LAMPP.X + .4, 0, LAMPP.Z + .5);
  L(lx, ly + 20, 300, '255,214,150', k, .4 * k); L(px, py, 480, null, .95 * k); L(px, py + 300, 560, null, .45 * k); L(px - 120, py - 300, 420, null, .5 * k);
  for (const w_ of WIN) { const [x, y] = proj(w_[0] * .99, w_[1], w_[2]), r = 1.6 * sc_(w_[2]); L(x, y, Math.max(40, r), w_[3], .8, .22); }
  if (o.rain !== 0) drizzle(t, lx, ly, o.rain || 1);
}
// drizzle: only the drops inside the lamp's cone catch light
function drizzle(t, lx, ly, a = 1) { g.save(); g.lineCap = 'round'; for (let i = 0; i < 260; i++) { const sx = lx + (hash(i * 3.3) - .5) * 900, p = (hash(i * 5.7) + t * (1.1 + .5 * hash(i))) % 1, sy = ly - 100 + p * 1500, d = Math.hypot(sx - lx, (sy - ly) * .55), v = clamp(1 - d / 520);
  if (v <= 0) continue; g.strokeStyle = `rgba(255,230,190,${.42 * v * a})`; g.lineWidth = 1.4 + hash(i) * 1.2; g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx - 4, sy + 26 + 20 * hash(i * 2)); g.stroke(); } g.restore(); }
