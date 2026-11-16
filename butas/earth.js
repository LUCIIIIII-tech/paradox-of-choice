
// ---------- the dig: a tall cut through the ground, painted once in ink and wash ----------
const ST = { w: 1600, h: 4400, ox: 260 };
function pebble(x, y, r, col, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.beginPath(); for (let k = 0; k <= 9; k++) { const a = k / 9 * TAU, rr_ = r * (.75 + .25 * hash(x * .1 + k * 3.1)); k ? g.lineTo(Math.cos(a) * rr_ * 1.25, Math.sin(a) * rr_) : g.moveTo(Math.cos(a) * rr_ * 1.25, Math.sin(a) * rr_); } g.closePath(); g.fillStyle = col; g.fill(); g.strokeStyle = INKC; g.lineWidth = Math.max(1.5, r * .12); g.stroke(); g.save(); g.clip(); g.fillStyle = 'rgba(255,240,210,.25)'; ell(-r * .35, -r * .35, r * .5, r * .3); g.fill(); hatch(-r * 1.3, 0, r * 1.3, r, Math.max(3, r * .22), .6, 'rgba(20,12,6,.35)', 1.2); g.restore(); g.restore(); }
const BANDS = [[0, 200, '#3e2a18', '#2a1c10', 'LUPA'], [200, 700, '#8a5a32', '#6a4224', 'LUPA'], [700, 1300, '#a89070', '#7a6648', 'BATO'], [1300, 1750, '#5e7480', '#3e505a', 'TUBIG'], [1750, 3000, '#6a6660', '#4a4640', 'BATO'], [3000, 4400, '#7a4a38', '#3a1c14', 'MAINIT']];
const STRATATEX = paint(mk(ST.w, ST.h), (w, h) => { g.translate(ST.ox, 0);
  BANDS.forEach(([y0, y1, c0, c1], i) => { g.fillStyle = lg(0, y0, 0, y1, [c0, c1]); g.fillRect(-260, y0, 1600, y1 - y0); grain(-260, y0, 1600, y1 - y0, 500, 'rgba(0,0,0,A)', 0, i * 7); grain(-260, y0, 1600, y1 - y0, 180, 'rgba(255,230,190,A)', 0, i * 7 + 3);
    g.beginPath(); g.moveTo(-260, y0); for (let x = -260; x <= 1340; x += 40) g.lineTo(x, y0 + Math.sin(x * .013 + i) * 14 + Math.sin(x * .041 + i * 2) * 6); g.strokeStyle = INKC; g.lineWidth = 4; g.stroke(); });
  // grass and roots
  for (let i = 0; i < 160; i++) { const x = -260 + hash(i * 3.3) * 1600, l = 30 + 50 * hash(i * 1.7); curve([x, 4], [x + (hash(i) - .5) * 30, -l * .5], [x + (hash(i + 2) - .5) * 40, -l], 4, '#3a5a24'); curve([x, 4], [x + (hash(i) - .5) * 30, -l * .5], [x + (hash(i + 2) - .5) * 40, -l], 2, '#6a8a40'); }
  g.lineCap = 'round'; for (let i = 0; i < 22; i++) { let x = -200 + hash(i * 5.1) * 1500, y = 10; g.strokeStyle = 'rgba(200,170,120,.7)'; g.lineWidth = 5; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 9; k++) { x += (hash(i * 9 + k) - .5) * 60; y += 30 + 30 * hash(i + k); g.lineTo(x, y); } g.stroke(); g.strokeStyle = INKC; g.lineWidth = 1.5; g.stroke(); }
  // clay: small stones; gravel: many stones
  for (let i = 0; i < 140; i++) pebble(-240 + hash(i * 2.1) * 1560, 230 + hash(i * 4.3) * 450, 6 + 10 * hash(i), ['#b88a5a', '#9a6a40', '#c8a070'][i % 3], hash(i) * 3);
  for (let i = 0; i < 520; i++) pebble(-240 + hash(i * 1.3 + 9) * 1560, 720 + hash(i * 3.7 + 9) * 560, 8 + 18 * hash(i * 2.9), ['#c8b898', '#a89878', '#8a7a62', '#d8c8a8'][i % 4], hash(i) * 3);
  // aquifer: wet sand with water threads and drops
  for (let i = 0; i < 46; i++) { const y = 1330 + hash(i * 3.1) * 400, x = -260 + hash(i * 7.7) * 1400; curve([x, y], [x + 120, y + (hash(i) - .5) * 20], [x + 260, y + (hash(i + 3) - .5) * 14], 4, 'rgba(150,200,230,.6)'); }
  for (let i = 0; i < 140; i++) { const x = -260 + hash(i * 6.3) * 1600, y = 1320 + hash(i * 2.9) * 420; g.beginPath(); g.moveTo(x, y - 9); g.quadraticCurveTo(x + 6, y + 2, x, y + 6); g.quadraticCurveTo(x - 6, y + 2, x, y - 9); g.fillStyle = 'rgba(190,225,245,.7)'; g.fill(); }
  // bedrock: cracks and a fossil shell
  for (let i = 0; i < 40; i++) { let x = -260 + hash(i * 4.9) * 1600, y = 1780 + hash(i * 8.1) * 1150; g.strokeStyle = INKC; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (hash(i * 13 + k) - .5) * 90; y += 20 + 40 * hash(i + k * 3); g.lineTo(x, y); } g.stroke(); }
  g.save(); g.beginPath(); g.rect(-260, 1760, 1600, 1240); g.clip(); hatch(-260, 1760, 1340, 3000, 12, .7, 'rgba(10,8,6,.22)', 1.5); g.restore();
  for (const [fx, fy, fr] of [[150, 2200, 60], [880, 2650, 44]]) { g.strokeStyle = 'rgba(230,220,200,.75)'; g.lineWidth = 4; g.beginPath(); for (let k = 0; k < 90; k++) { const a = k * .2, r = fr * (1 - k / 100); k ? g.lineTo(fx + Math.cos(a) * r, fy + Math.sin(a) * r * .8) : g.moveTo(fx + Math.cos(a) * r, fy + Math.sin(a) * r * .8); } g.stroke(); for (let k = 0; k < 9; k++) line([[fx, fy], [fx + Math.cos(k * .7) * fr, fy + Math.sin(k * .7) * fr * .8]], 2, 'rgba(230,220,200,.4)'); }
  // deep rock heating up: glowing veins
  for (let i = 0; i < 30; i++) { let x = -260 + hash(i * 3.7 + 1) * 1600, y = 3020 + hash(i * 6.1) * 1350; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 7; k++) { x += (hash(i * 7 + k) - .5) * 110; y += 25 + 50 * hash(i * 2 + k); g.lineTo(x, y); } g.strokeStyle = 'rgba(255,120,40,.5)'; g.lineWidth = 9; g.stroke(); g.strokeStyle = 'rgba(255,210,120,.8)'; g.lineWidth = 3; g.stroke(); }
});
function strata(t) { g.drawImage(STRATATEX, -ST.ox, 0); }
// the bit: a twisted steel auger with a hardened tip, spinning
function drillBit(x, y, s, t, spin = 1) { g.save(); g.translate(x, y); g.scale(s, s);
  rr(-26, -1400, 52, 1240, 6); g.fillStyle = lg(-26, 0, 26, 0, ['#4a4e54', '#b8bec6', '#5a5e64']); g.fill(); g.strokeStyle = INKC; g.lineWidth = 5; g.stroke();
  const P = () => { g.beginPath(); g.moveTo(-70, -170); g.lineTo(70, -170); g.lineTo(52, -40); g.lineTo(0, 30); g.lineTo(-52, -40); g.closePath(); };
  P(); g.fillStyle = lg(-70, 0, 70, 0, ['#6a6e74', '#d8dde4', '#5a5e64']); g.fill(); g.strokeStyle = INKC; g.lineWidth = 6; g.stroke();
  g.save(); P(); g.clip(); for (let k = -3; k < 6; k++) { const yy = -190 + ((k * 46 + t * 300 * spin) % 276 + 276) % 276; g.beginPath(); g.moveTo(-80, yy); g.quadraticCurveTo(0, yy - 40, 80, yy - 10); g.strokeStyle = INKC; g.lineWidth = 7; g.stroke(); g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 2; g.stroke(); } g.restore();
  g.save(); g.beginPath(); g.rect(-26, -1400, 52, 1240); g.clip(); for (let k = -2; k < 34; k++) { const yy = -1400 + ((k * 46 + t * 300 * spin) % 1564 + 1564) % 1564; line([[-30, yy], [30, yy - 26]], 4, 'rgba(20,20,24,.55)'); } g.restore();
  path([[-14, -10], [0, 30], [14, -10]]); g.closePath(); fs('#e8c050', 3, INKC); g.restore(); }
function debris(x, y, t, n, col = '#8a6a44', spread = 1) { for (let i = 0; i < n; i++) { const p = (t * 2.2 + hash(i * 3.1)) % 1, a = -Math.PI / 2 + (hash(i * 5.7) - .5) * 2.6, v = 260 + 360 * hash(i * 2.3); const px = x + Math.cos(a) * v * p * spread, py = y + Math.sin(a) * v * p * spread + 600 * p * p; pebble(px, py, 4 + 7 * hash(i) * (1 - p * .5), col, p * 6 + i); } }
function sparks(x, y, t, n = 14) { g.save(); g.globalCompositeOperation = 'screen'; g.lineCap = 'round'; for (let i = 0; i < n; i++) { const p = (t * 3 + hash(i * 2.7)) % 1, a = hash(i * 9.1) * TAU; line([[x + Math.cos(a) * 30 * p, y + Math.sin(a) * 20 * p], [x + Math.cos(a) * (30 + 140 * p), y + Math.sin(a) * (20 + 90 * p) + 80 * p * p]], 4 * (1 - p), `rgba(255,${200 - 80 * p | 0},120,${1 - p})`); } g.restore(); }
function ruler(x, y0, y1, t, labelFn, o = {}) { line([[x, y0], [x, y1]], 5, 'rgba(240,232,214,.9)'); const n = o.n || 20; for (let k = 0; k <= n; k++) { const y = lerp(y0, y1, k / n), big = k % 5 === 0; line([[x, y], [x + (big ? 34 : 18), y]], big ? 4 : 2.5, 'rgba(240,232,214,.9)'); if (big && labelFn) text(labelFn(k / n), x + 44, y + 2, 30, 'rgba(240,232,214,.95)', 'Anton', 'left', 5); } }
// ---------- the surface: a Manila backyard at golden hour ----------
const YARDTEX = paint(mk(1600, 2600), (w, h) => { g.translate(260, 300);
  g.fillStyle = lg(0, -300, 0, 1300, ['#f2b878', '#e48a5a', '#7a4a5a']); g.fillRect(-260, -300, 1600, 1600); glow(760, 640, 520, '255,220,150', .6); circ(760, 640, 90, '#fff0c8');
  for (let i = 0; i < 9; i++) { const bx = -260 + i * 190, bh = 260 + 300 * hash(i * 3.1); g.fillStyle = mixC('#4a2e3a', '#6a4048', hash(i)); g.fillRect(bx, 1040 - bh, 170, bh); for (let k = 0; k < bh / 40; k++) for (let c = 0; c < 3; c++) if (hash(i * 31 + k * 7 + c) > .5) { g.fillStyle = 'rgba(255,214,140,.75)'; g.fillRect(bx + 20 + c * 48, 1060 - bh + k * 40, 20, 22); } }
  g.strokeStyle = '#1a1014'; g.lineWidth = 3; for (let k = 0; k < 5; k++) curve([-260, 640 + k * 16], [540, 760 + k * 22], [1340, 620 + k * 18], 3, '#1a1014');
  // a neighbour's house, a gate, a tin roof
  rr(-200, 700, 520, 520, 4); fs(lg(0, 700, 0, 1220, ['#c88a5a', '#8a5a3a']), 6, INKC); grain(-200, 700, 520, 520, 160, 'rgba(0,0,0,A)', 1, 41);
  path([[-240, 720], [60, 520], [360, 720]]); g.closePath(); fs('#7a8a96', 6, INKC); for (let k = 0; k < 12; k++) line([[-220 + k * 48, 718], [60 + (k - 6) * 8, 530]], 2.5, 'rgba(0,0,0,.35)');
  rr(-110, 820, 140, 140, 4); fs('#ffd890', 5, INKC); line([[-40, 820], [-40, 960]], 4, INKC); line([[-110, 890], [30, 890]], 4, INKC); rr(150, 900, 120, 320, 4); fs('#5a3a24', 5, INKC);
  for (let k = 0; k < 14; k++) { const x = 380 + k * 66; line([[x, 1000], [x, 1230]], 8, INKC); line([[x, 1000], [x, 1230]], 4, '#3a4a3a'); circ(x, 994, 9, '#3a4a3a'); circ(x, 994, 9, INKC, 3); } line([[360, 1060], [1340, 1060]], 6, INKC); line([[360, 1160], [1340, 1160]], 6, INKC);
  // banana plant and a clothesline
  for (let k = 0; k < 6; k++) { g.save(); g.translate(1150, 1150); g.rotate(-1.2 + k * .45); g.beginPath(); g.ellipse(0, -170, 50, 170, 0, 0, TAU); g.fillStyle = mixC('#3a6a2a', '#6a9a3a', k / 6); g.fill(); g.strokeStyle = INKC; g.lineWidth = 4; g.stroke(); line([[0, 0], [0, -330]], 3, INKC); for (let j = 0; j < 8; j++) line([[0, -40 - j * 36], [40, -60 - j * 36]], 1.5, 'rgba(0,0,0,.4)'); g.restore(); } rr(1130, 1150, 40, 100, 8); fs('#6a7a3a', 4, INKC);
  curve([400, 820], [700, 880], [1000, 820], 3, INKC); [[480, '#d84a3a'], [600, '#3a6ad8'], [720, '#f0c030'], [840, '#e8e0d0']].forEach(([x, c]) => { rr(x, 846 + Math.abs(x - 700) * -.03, 70, 90, 4); fs(c, 4, INKC); });
  // the yard: packed earth with grass at the edges
  g.fillStyle = lg(0, 1230, 0, 1700, ['#7a5a3a', '#4a3420']); g.fillRect(-260, 1230, 1600, 1100); grain(-260, 1230, 1600, 600, 600, 'rgba(0,0,0,A)', 0, 43); for (let i = 0; i < 90; i++) pebble(-240 + hash(i * 7.3) * 1560, 1260 + hash(i * 3.9) * 500, 4 + 6 * hash(i), '#9a7a54', i);
  for (let i = 0; i < 120; i++) { const x = -260 + hash(i * 2.3) * 1600, y = 1240 + hash(i * 5.1) * 30, l = 20 + 30 * hash(i); curve([x, y], [x + 5, y - l / 2], [x + 10 * (hash(i + 1) - .5), y - l], 3, '#4a6a2a'); }
});
function yard(t) { g.drawImage(YARDTEX, -260, -300); }
function holeTop(x, y, r, depthK = 1) { ell(x, y, r * 1.25, r * .42); g.fillStyle = '#6a4a2c'; g.fill(); g.strokeStyle = INKC; g.lineWidth = 5; g.stroke(); ell(x, y + 6, r, r * .32); g.fillStyle = rg(x, y + 20, 0, r, ['#000', '#0a0604', '#2a1a0e']); g.fill(); g.strokeStyle = INKC; g.lineWidth = 4; g.stroke();
  for (let i = 0; i < 14; i++) pebble(x + Math.cos(i / 14 * TAU) * r * 1.25, y + Math.sin(i / 14 * TAU) * r * .42, 8 + 8 * hash(i), '#8a6a44', i); }
function shovel(x, y, s, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); rr(-8, -420, 16, 380, 6); fs('#8a5a2a', 3, INKC); rr(-36, -460, 72, 40, 10); fs('#6a4a24', 3, INKC); g.beginPath(); g.moveTo(-50, -40); g.lineTo(50, -40); g.quadraticCurveTo(54, 60, 0, 110); g.quadraticCurveTo(-54, 60, -50, -40); g.closePath(); g.fillStyle = lg(-50, 0, 50, 0, ['#5a5e64', '#c8ccd2', '#4a4e54']); g.fill(); g.strokeStyle = INKC; g.lineWidth = 5; g.stroke(); g.restore(); }
// ---------- the planet, cut open ----------
function earthCut(x, y, R, t, o = {}) { const cut = o.cut === undefined ? 1 : o.cut;
  g.save(); g.translate(x, y);
  // the outside: ocean, land, cloud, all in engraved lines
  circ(0, 0, R, lg(-R, -R, R, R, ['#3a6a8a', '#1e3e5a', '#0e1e2e'])); g.save(); g.beginPath(); g.arc(0, 0, R, 0, TAU); g.clip();
  g.strokeStyle = 'rgba(200,230,255,.18)'; g.lineWidth = 2; for (let k = -5; k <= 5; k++) { g.beginPath(); g.ellipse(0, 0, Math.abs(k) / 5 * R, R, 0, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(-R, k / 5.5 * R); g.lineTo(R, k / 5.5 * R); g.stroke(); }
  const land = (pts, c) => { g.beginPath(); pts.forEach(([u, v], i) => i ? g.lineTo(u * R, v * R) : g.moveTo(u * R, v * R)); g.closePath(); g.fillStyle = c; g.fill(); g.strokeStyle = INKC; g.lineWidth = 3; g.stroke(); g.save(); g.clip(); hatch(-R, -R, R, R, 9, .8, 'rgba(10,20,10,.3)', 1.5); g.restore(); };
  land([[-.7, -.5], [-.3, -.62], [.05, -.45], [-.05, -.2], [-.32, -.12], [-.5, -.25]], '#6a8a4a'); land([[.25, -.1], [.5, -.25], [.62, .05], [.45, .38], [.3, .2]], '#7a8a4a'); land([[-.55, .2], [-.3, .25], [-.25, .5], [-.5, .6], [-.62, .4]], '#8a8a4a');
  g.restore(); g.save(); g.globalCompositeOperation = 'screen'; circ(-R * .3, -R * .35, R * .9, rg(-R * .3, -R * .35, 0, R * .9, ['rgba(255,240,210,.22)', 'rgba(255,240,210,0)'])); g.restore();
  // the cut-away wedge: layers drawn as concentric rings, with flowing heat inside
  if (cut > 0) { const a0 = -Math.PI / 2, a1 = a0 + Math.PI / 2 * cut; g.save(); g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, R, a0, a1); g.closePath(); g.clip();
    const k_ = R / ER; g.save(); g.scale(k_, k_); g.drawImage(EARTHTEX, -ER - 20, -ER - 20); g.restore(); g.save(); g.globalCompositeOperation = 'screen'; glow(0, 0, R * .4, '255,240,180', .45 + .1 * Math.sin(t * 3)); g.restore(); g.restore();
    line([[0, 0], [Math.cos(a0) * R, Math.sin(a0) * R]], 5, INKC); line([[0, 0], [Math.cos(a1) * R, Math.sin(a1) * R]], 5, INKC); }
  circ(0, 0, R, INKC, 6); g.restore(); }
// a globe seen from the side that rotates; marks PH, and the line through the middle to Brazil
function globeTunnel(x, y, R, t, k, o = {}) { g.save(); g.translate(x, y); circ(0, 0, R, lg(-R, -R, R, R, ['#3a6a8a', '#1e3e5a', '#0e1e2e'])); g.save(); g.beginPath(); g.arc(0, 0, R, 0, TAU); g.clip();
  g.strokeStyle = 'rgba(200,230,255,.18)'; g.lineWidth = 2; for (let k2 = -5; k2 <= 5; k2++) { g.beginPath(); g.moveTo(-R, k2 / 5.5 * R); g.lineTo(R, k2 / 5.5 * R); g.stroke(); }
  const rot = o.rot || 0, mer = (lon, c) => { const u = Math.sin(lon + rot); if (Math.cos(lon + rot) < 0) return; g.beginPath(); g.ellipse(0, 0, Math.abs(u) * R, R, 0, 0, TAU); g.strokeStyle = c; g.stroke(); };
  for (let i = 0; i < 12; i++) mer(i / 12 * TAU, 'rgba(200,230,255,.14)');
  const spot = (lon, lat, cs, lbl, col) => { const c = Math.cos(lon + rot), sx = Math.sin(lon + rot) * Math.cos(lat) * R, sy = -Math.sin(lat) * R; if (c <= 0) return null; g.save(); g.globalAlpha = Math.min(1, c * 3); cs(sx, sy, c); g.restore(); return [sx, sy]; };
  const ph = spot(2.11, .25, (sx, sy, c) => { g.beginPath(); g.moveTo(sx - 10, sy - 50); g.lineTo(sx + 20, sy - 20); g.lineTo(sx + 6, sy + 10); g.lineTo(sx + 30, sy + 50); g.lineTo(sx - 4, sy + 40); g.lineTo(sx - 18, sy); g.closePath(); g.fillStyle = '#8aaa4a'; g.fill(); g.strokeStyle = INKC; g.lineWidth = 3; g.stroke(); });
  const br = spot(2.11 + Math.PI, -.25, (sx, sy, c) => { g.beginPath(); g.moveTo(sx - 90, sy - 110); g.lineTo(sx + 60, sy - 90); g.lineTo(sx + 110, sy - 20); g.lineTo(sx + 40, sy + 120); g.lineTo(sx - 20, sy + 160); g.lineTo(sx - 60, sy + 40); g.lineTo(sx - 110, sy - 20); g.closePath(); g.fillStyle = '#7a9a3a'; g.fill(); g.strokeStyle = INKC; g.lineWidth = 3; g.stroke(); });
  g.restore(); g.save(); g.globalCompositeOperation = 'screen'; circ(-R * .3, -R * .35, R * .9, rg(-R * .3, -R * .35, 0, R * .9, ['rgba(255,240,210,.22)', 'rgba(255,240,210,0)'])); g.restore(); circ(0, 0, R, INKC, 6); g.restore(); return { ph, br }; }
// a person: the daga-style figure, re-posed for falling
const FPOSE = {
  stand: { hip: [0, 0], kn: [.02, .23], ft: [.0, .46], kn2: [-.02, .23], ft2: [-.05, .46], sh: [.0, -.3], nk: [.01, -.345], hd: [.02, -.425], el: [.08, -.15], ha: [.1, -.0], el2: [-.06, -.15], ha2: [-.07, .0], tilt: 0 },
  leap: { hip: [0, 0], kn: [.16, .12], ft: [.08, .34], kn2: [-.12, .2], ft2: [-.26, .3], sh: [.06, -.29], nk: [.08, -.335], hd: [.11, -.41], el: [.2, -.42], ha: [.26, -.6], el2: [-.12, -.42], ha2: [-.16, -.6], tilt: -.2 },
  fall: { hip: [0, 0], kn: [.14, -.06], ft: [.1, .2], kn2: [-.14, .06], ft2: [-.08, .3], sh: [.0, -.3], nk: [.0, -.345], hd: [.0, -.425], el: [.24, -.4], ha: [.3, -.62], el2: [-.24, -.4], ha2: [-.3, -.62], tilt: 0 },
  float: { hip: [0, 0], kn: [.2, .14], ft: [.32, .32], kn2: [-.2, .14], ft2: [-.32, .32], sh: [.0, -.3], nk: [.0, -.345], hd: [.0, -.425], el: [.26, -.26], ha: [.48, -.24], el2: [-.26, -.26], ha2: [-.48, -.24], tilt: .1 } };
function faller(x, y, h, P, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0); figure(0, 0, h, P, { lx: o.lx === undefined ? .5 : o.lx, ly: -1, rim: o.rim || 'rgba(255,200,130,.85)', body: '#2a3a5a', leg: '#1e2436', skin: '#7a5440' }); g.restore(); }
function speedLines(t, k, col = '255,230,190') { if (k <= 0) return; g.save(); g.lineCap = 'round'; for (let i = 0; i < 40; i++) { const x = -300 + hash(i * 3.3) * 1700, p = (hash(i * 7.1) + t * (1.2 + hash(i)) * (.5 + k)) % 1, y = lerp(2200, -300, p), l = 80 + 400 * k * hash(i * 2.1); line([[x, y], [x, y + l]], 2 + 4 * hash(i), `rgba(${col},${.35 * k})`); } g.restore(); }
// the tunnel seen from inside: rings of rock rushing past
function tunnel(t, speed, heat = 0, o = {}) { const cx = 540, cy = o.cy || 900; g.fillStyle = mixC('#1a120c', '#3a0e06', heat); g.fillRect(-400, -400, 1900, 2800);
  for (let i = 18; i >= 0; i--) { const p = ((i / 18 + t * speed * .35) % 1), r = 60 + Math.pow(p, 2.2) * 1700, col = mixC(mixC('#6a5a48', '#c8501e', heat), '#1a120c', 1 - p); circ(cx, cy, r, col); circ(cx, cy, r, `rgba(10,6,4,${.6 * p})`, 3 + 6 * p);
    for (let k = 0; k < 10; k++) { const a = k / 10 * TAU + i; pebble(cx + Math.cos(a) * r * .97, cy + Math.sin(a) * r * .97, 4 + 26 * p, mixC('#8a7a62', '#ff8a40', heat), a); } }
  glow(cx, cy, 300, heat > .4 ? '255,200,120' : '255,230,190', .5 + heat * .4); }
// a temperature bar
function thermo(x, y, h, k, lbl) { g.save(); g.translate(x, y); rr(-26, -h, 52, h, 26); fs('#e8e0d0', 4, INKC); rr(-14, -h + 12 - 0, 28, h - 24, 14); g.fillStyle = '#2a2420'; g.fill(); const fh = (h - 24) * k; rr(-14, -12 - fh, 28, fh, 14); g.fillStyle = lg(0, -h, 0, 0, ['#fff6c8', '#ff8a30', '#c82a10']); g.fill(); circ(0, 18, 44, '#c82a10'); circ(0, 18, 44, INKC, 4); for (let i = 0; i <= 10; i++) line([[30, -12 - (h - 24) * i / 10], [i % 5 ? 44 : 56, -12 - (h - 24) * i / 10]], 3, INKC); if (lbl) text(lbl, 80, -12 - fh, 64, '#ffd890', 'Anton', 'left', 8); g.restore(); }
// Brazil: a red-dirt clearing in the Mato Grosso scrub, the hole, a flag on a pole
const BRTEX = paint(mk(1600, 2600), (w, h) => { g.translate(260, 300);
  g.fillStyle = lg(0, -300, 0, 1100, ['#7ab0e0', '#cce4f0', '#f0e0b0']); g.fillRect(-260, -300, 1600, 1500);
  for (let r = 0; r < 3; r++) { g.fillStyle = mixC('#2a5a2a', '#8aa870', r / 3); g.beginPath(); g.moveTo(-260, 1100); for (let x = -260; x <= 1340; x += 30) g.lineTo(x, 840 + r * 70 - Math.abs(Math.sin(x * .02 + r)) * 70 - hash(x + r) * 20); g.lineTo(1340, 1100); g.closePath(); g.fill(); }
  for (let i = 0; i < 9; i++) { const x = -200 + i * 190 + hash(i) * 60, y = 1100; line([[x, y], [x + 20, y - 420]], 16, INKC); line([[x, y], [x + 20, y - 420]], 10, '#7a5a3a'); for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * .5; g.beginPath(); g.moveTo(x + 20, y - 420); g.quadraticCurveTo(x + 20 + Math.cos(a) * 120, y - 470 + Math.sin(a) * 40, x + 20 + Math.cos(a) * 220, y - 380 + Math.sin(a) * 60); g.strokeStyle = INKC; g.lineWidth = 16; g.stroke(); g.strokeStyle = '#4a8a3a'; g.lineWidth = 10; g.stroke(); } }
  g.fillStyle = lg(0, 1100, 0, 1900, ['#b85a30', '#7a3418']); g.fillRect(-260, 1100, 1600, 1300); grain(-260, 1100, 1600, 800, 700, 'rgba(0,0,0,A)', 0, 51); for (let i = 0; i < 120; i++) pebble(-240 + hash(i * 5.3) * 1560, 1130 + hash(i * 2.7) * 600, 4 + 7 * hash(i), '#c8703a', i);
  for (let i = 0; i < 26; i++) { const x = -240 + hash(i * 8.1) * 1560, y = 1110 + hash(i * 3.3) * 60; for (let k = 0; k < 6; k++) curve([x, y], [x + (k - 3) * 8, y - 20], [x + (k - 3) * 16, y - 46 - 20 * hash(k + i)], 3, '#6a7a2a'); }
});
function brazil(t) { g.drawImage(BRTEX, -260, -300); }
function flagBR(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); line([[0, 0], [0, -420]], 10, INKC); line([[0, 0], [0, -420]], 5, '#c8c0b0'); g.translate(4, -410);
  const wv = (u) => Math.sin(u * 6 - t * 5) * 10 * u; g.beginPath(); for (let i = 0; i <= 20; i++) { const u = i / 20; g.lineTo(u * 240, wv(u)); } for (let i = 20; i >= 0; i--) { const u = i / 20; g.lineTo(u * 240, 160 + wv(u)); } g.closePath(); g.fillStyle = '#2a9a4a'; g.fill(); g.strokeStyle = INKC; g.lineWidth = 4; g.stroke();
  g.beginPath(); g.moveTo(20, 80 + wv(.08)); g.lineTo(120, 16 + wv(.5)); g.lineTo(220, 80 + wv(.92)); g.lineTo(120, 144 + wv(.5)); g.closePath(); g.fillStyle = '#f0d020'; g.fill(); g.strokeStyle = INKC; g.lineWidth = 3; g.stroke(); circ(120, 80 + wv(.5), 42, '#2a3a8a'); circ(120, 80 + wv(.5), 42, INKC, 3); curve([80, 74 + wv(.33)], [120, 66 + wv(.5)], [160, 86 + wv(.67)], 6, '#f4f0e0'); g.restore(); }
