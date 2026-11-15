
// ---------- the story: event times come from words in the script, so the picture follows the narrator ----------
function T(id) { return LN[id].t0; } function E(id) { return LN[id].t1; }
const wx = (id, w) => wordT(id, w);
const mixHex = (a, b, u) => mixHexB(a, b, clamp(u));
const flick = t => .86 + .09 * Math.sin(t * 13) + .05 * Math.sin(t * 31 + 1);
const sm = (t, a, b) => ss(seg(t, a, b));
// ---------- the cast ----------
const SK = { fair: ['#f3d3b6', '#d5a385', '#93634e'], tan: ['#d8a882', '#b07a58', '#6a4430'], morena: ['#c48a64', '#9a6444', '#5a3624'], kayu: ['#a87048', '#7a4a2e', '#40241a'] };
const HB = ['#1a141c', '#2a2232', '#4c4364'], HBR = ['#3a2418', '#1e120a', '#6a4a30'], HG = ['#e0dcd4', '#b0aca4', '#6a6660'];
const JUAN = { hood: ['#3a5a7a', '#284260', '#121e30'], legs: ['#2a2a34', '#1a1a22', '#0a0a10'], skin: SK.morena, hair: HB, hairStyle: 'parted', beard: 'stubble' };
const ALING = { hood: ['#d86a5a', '#b04a3a', '#5a2018'], legs: ['#4a3a5a', '#2e243a', '#141018'], skin: SK.tan, hair: HG, hairStyle: 'bun', wrinkles: .6, earrings: '#f0c040' };
const TATAY = { hood: ['#6a8a5a', '#4a6a3a', '#24381a'], legs: JEANC, skin: SK.kayu, hair: HB, hairStyle: 'buzz', beard: 'mustache', fw: 1.08 };
const MOM = { hood: ['#4ab0b0', '#2e8a8a', '#144848'], legs: ['#3a3a5a', '#24243a', '#101018'], skin: SK.tan, hair: HBR, hairStyle: 'ponytail', lips: '#c04a5a' };
const KID = { hood: ['#f4f2ea', '#c8c6bc', '#7a786e'], legs: ['#2a3a6a', '#1c2850', '#0e1428'], skin: SK.morena, hair: HB, headK: .17 };
const KID2 = { hood: ['#f4f2ea', '#c8c6bc', '#7a786e'], legs: ['#2a3a6a', '#1c2850', '#0e1428'], skin: SK.tan, hair: HBR, headK: .17, hairStyle: 'pigtails', tie: '#e84a5a' };
const TEACH = { hood: ['#9a6ab8', '#7a4a98', '#3a2458'], legs: ['#3a3a5a', '#24243a', '#101018'], skin: SK.fair, hair: HB, hairStyle: 'long', longHair: 1, glasses: 1, lips: '#c84a6a' };
const NURSE = { hood: ['#e8f0f4', '#b8c8d0', '#5a6a74'], legs: ['#e8f0f4', '#b8c8d0', '#5a6a74'], skin: SK.tan, hair: HB, hairStyle: 'bun' };
const SEAMAN = { hood: ['#e8783a', '#c0581e', '#5a2a0a'], legs: ['#2a3a5a', '#1a2840', '#0a1020'], skin: SK.kayu, hair: HB, hairStyle: 'buzz', beard: 'stubble', cap: ['#f0f0f0', '#c8c8c8', '#5a5a5a'] };
const BUILDER = { hood: ['#e8c030', '#c0981a', '#5a4808'], legs: ['#3a3a44', '#22222a', '#0e0e12'], skin: SK.morena, hair: HB, hairStyle: 'spiky', cap: ['#f0c020', '#c89a10', '#6a4a08'] };
const PASSERS = [{ hood: HOODC, skin: SK.fair, hair: HB, hairStyle: 'parted' }, { hood: REDHOOD, skin: SK.tan, hair: HBR, hairStyle: 'long' }, { hood: GRNHOOD, skin: SK.kayu, hair: HB, hairStyle: 'buzz', beard: 'goatee' },
  { hood: ['#8a7a6a', '#6a5a4a', '#3a2a1a'], skin: SK.morena, hair: HG, hairStyle: 'bald' }, { hood: ['#e8b040', '#c08a20', '#5a4010'], skin: SK.tan, hair: HB, hairStyle: 'curly' }, { hood: ['#c86a8a', '#a04a6a', '#4a1a30'], skin: SK.fair, hair: HBR, hairStyle: 'ponytail' }];

// ---------- environment pieces (detailed) ----------
function headOf(x, y, h, k = .14) { return [x, y - h * .855, h * k]; }
function tears(x, y, r, t, a = 1) { for (const sg of [-1, 1]) { const p = ((t * .5) + (sg > 0 ? .5 : 0)) % 1; g.save(); g.globalAlpha = a * (1 - p * .5); g.beginPath(); const tx = x + sg * r * .36, ty = y + r * .2 + p * r * .7; g.moveTo(tx, ty - r * .08); g.quadraticCurveTo(tx + r * .06, ty + r * .04, tx, ty + r * .07); g.quadraticCurveTo(tx - r * .06, ty + r * .04, tx, ty - r * .08); g.fillStyle = '#bfe6ff'; g.fill(); g.restore(); } }
function sky(t, o = {}) { const n = o.night || 0, d = o.dusk || 0, h = o.haze || 0, sep = o.sepia || 0;
  grad(mixHex(mixHex(mixHex('#7ab0e0', '#e0784a', d), '#0a1028', n), '#d8c8a0', h + sep), mixHex(mixHex(mixHex('#d8eaf4', '#f6b060', d), '#1c2448', n), '#f0e0c0', h + sep), -400, 1300);
  for (let i = 0; i < 5; i++) { const cx = ((hash(i * 7) * 1600 + t * (8 + 6 * hash(i))) % 1800) - 400, cy = 120 + hash(i * 3) * 380; for (let k = 0; k < 5; k++) { ell(cx + k * 60 - 120, cy + Math.sin(k) * 14, 90 - Math.abs(k - 2) * 18, 40 - Math.abs(k - 2) * 6); g.fillStyle = `rgba(255,255,255,${.35 * (1 - n)})`; g.fill(); } }
  if (o.sun) { const [sx, sy] = o.sun, r = o.sr || 70; glow(sx, sy, r * 6, '255,220,150', .5); circ(sx, sy, r, '#fff4d8'); L(sx, sy, r * 16, C.warm, .95, .2); } }
function wires(t, y = 420, a = 1) { for (let k = 0; k < 7; k++) curve([-300, y + k * 18], [540, y + 110 + k * 26 + Math.sin(t * .5 + k) * 4], [1400, y - 10 + k * 20], 2.5, `rgba(18,18,22,${a})`); for (let k = 0; k < 3; k++) { const x = 120 + k * 420; line([[x, y - 60], [x, 1380]], 14, '#4a4038'); line([[x - 50, y - 40], [x + 50, y - 40]], 8, '#4a4038'); rr(x - 20, y + 40, 40, 60, 6); fs('#5a5a52', 3); } }
function road(t, y0 = 1380, o = {}) {
  g.fillStyle = lg(0, y0, 0, 2300, ['#55555a', '#2a2a2e']); g.fillRect(-500, y0, 2100, 1000); g.save(); g.globalAlpha = .3; g.globalCompositeOperation = 'overlay'; g.drawImage(TEX.lino, -500, y0, 2100, 1000); g.restore();
  for (let k = 0; k < 6; k++) { const yy = y0 + 140 + k * k * 26; rr(500 - k * 8, yy, 80 + k * 16, 10 + k * 3, 4); g.fillStyle = 'rgba(240,230,190,.5)'; g.fill(); }
  g.fillStyle = '#7a7a76'; g.fillRect(-500, y0 - 34, 2100, 38); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(-500, y0 + 4, 2100, 10);
  for (let k = 0; k < 14; k++) { const x = -200 + k * 110; line([[x, y0 - 34], [x + 4, y0 + 4]], 2, 'rgba(0,0,0,.25)'); }
  if (o.puddles) for (let k = 0; k < 4; k++) { ell(100 + k * 300, y0 + 260 + k * 90, 140, 24); g.fillStyle = 'rgba(160,190,230,.25)'; g.fill(); } }
function shanty(x, top, w, base, col, i, t) { g.fillStyle = col; g.fillRect(x, top, w, base - top); g.save(); g.globalAlpha = .45; g.globalCompositeOperation = 'overlay'; g.drawImage(TEX.brick, x, top, w, base - top); g.restore();
  path([[x - 20, top + 10], [x + w * .5, top - 40 - 20 * hash(i)], [x + w + 20, top + 10]]); g.closePath(); g.fillStyle = ['#8a8a8a', '#9a6a4a', '#7a8a9a'][i % 3]; g.fill(); for (let k = 0; k < 6; k++) line([[x + k * w / 6, top - 20], [x + k * w / 6 + 10, top + 10]], 3, 'rgba(0,0,0,.25)');
  rr(x + w * .2, top + 80, w * .3, 80, 4); g.fillStyle = hash(i * 5) > .4 ? '#ffd890' : '#2a2a34'; g.fill(); line([[x + w * .35, top + 80], [x + w * .35, top + 160]], 3, '#3a2a1a');
  curve([x + 8, top + 50], [x + w / 2, top + 76], [x + w - 8, top + 50], 2, '#222'); for (let k = 0; k < 4; k++) { const sw_ = Math.sin(t * 2 + k + i) * 3; rr(x + 20 + k * (w - 40) / 4 + sw_, top + 56, 26, 36, 3); g.fillStyle = ['#c84a4a', '#4a8ac8', '#e8e0c0', '#6ab06a'][(k + i) % 4]; g.fill(); }
  if (i % 2) { rr(x + w * .6, top + 30, 50, 40, 4); fs('#d8d8d0', 2); } }
// a sari-sari store: grills, rows of products, sachet strips swaying, the bulb
function sariSari(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s);
  rr(-420, -760, 840, 760, 6); fs('#c8a070', 5); g.save(); g.globalAlpha = .35; g.globalCompositeOperation = 'overlay'; g.drawImage(TEX.brick, -420, -760, 840, 760); g.restore();
  rr(-460, -840, 920, 110, 8); fs('#d84a3a', 5); text('SARI-SARI STORE', 0, -800, 56, '#fff4d8', 'Anton', 'center', 6); text('ALING NENA', 0, -752, 30, '#ffd040', 'Anton');
  rr(-360, -700, 720, 480, 4); fs('#3a2a1e', 4);
  for (let r = 0; r < 3; r++) { rr(-350, -560 + r * 150, 700, 14, 2); fs('#7a5a3a', 2); for (let k = 0; k < 9; k++) { const px = -320 + k * 76, col = ['#f0c030', '#d84a3a', '#4a8ad8', '#4ab06a', '#e8e0d0', '#9a5ad8'][(k + r) % 6]; if ((k + r) % 3 === 0) { rr(px, -660 + r * 150, 46, 100, 10); fs(col, 2); rr(px + 10, -680 + r * 150, 26, 22, 4); fs('#e8e8e8', 2); } else { rr(px - 4, -640 + r * 150, 58, 80, 4); fs(col, 2); text(['NOODLES', 'SARDINAS', 'KAPE', 'SABON'][(k + r) % 4], px + 25, -600 + r * 150, 11, '#fff', 'Anton'); } } }
  for (let k = 0; k < 7; k++) { const sx = -330 + k * 110, sw_ = Math.sin(t * 2.2 + k) * 8; g.save(); g.translate(sx, -700); g.rotate(sw_ * .01); for (let j = 0; j < 6; j++) { rr(-18, j * 40, 36, 36, 3); fs(['#ff6a8a', '#4ad0ff', '#ffd040', '#7aff8a'][(k + j) % 4], 2); } g.restore(); }
  for (let k = 0; k < 9; k++) line([[-360 + k * 90, -700], [-360 + k * 90, -220]], 8, '#5a5a5a'); line([[-360, -460], [360, -460]], 6, '#5a5a5a');
  rr(-400, -230, 800, 70, 6); fs('#8a6a4a', 5); for (let k = 0; k < 4; k++) { ell(-280 + k * 180, -246, 50, 20); fs('rgba(220,240,255,.6)', 3); }
  line([[0, -760], [0, -700]], 3, '#222'); circ(0, -690, 16, '#fff4c8'); g.restore(); L(x, y - 690 * s, 500 * s, C.warm, .9 * flick(t), .3); }
// a jeepney: chrome body, horses on the hood, stripes, a route sign, passengers, turning wheels
function jeepney(x, y, s, t, dir = 1, route = 'QUIAPO') { g.save(); g.translate(x, y); g.scale(s * dir, s);
  rr(-440, -330, 820, 250, 26); fs(lg(0, -330, 0, -80, ['#f4f4f8', '#b8bcc8', '#7a7e8a']), 6);
  for (let k = 0; k < 3; k++) { g.fillStyle = ['#d83a3a', '#2a6ad8', '#f0c030'][k]; g.fillRect(-440, -170 + k * 18, 820, 10); }
  rr(-420, -310, 600, 110, 10); g.fillStyle = '#2a3446'; g.fill(); for (let k = 0; k < 5; k++) { const px = -380 + k * 110; circ(px, -250, 26, '#3a2a24'); rr(px - 30, -230, 60, 30, 10); g.fillStyle = ['#c86a8a', '#4a8ad8', '#e8b040', '#6ab06a', '#8a6ab8'][k]; g.fill(); }
  rr(200, -320, 180, 140, 14); fs('#1a2232', 4); rr(-300, -380, 520, 50, 10); fs('#f0e8c0', 4); text(route, -40, -355, 40, '#c0302a', 'Anton');
  rr(380, -230, 140, 150, 20); fs(lg(380, 0, 520, 0, ['#e8e8f0', '#a8acb8']), 5); for (let k = 0; k < 2; k++) { g.save(); g.translate(430 + k * 40, -260); g.scale(.6, .6); path([[0, 0], [10, -40], [30, -50], [40, -30], [20, -20], [30, 0]]); g.closePath(); fs('#d8d8e0', 2); g.restore(); }
  for (const wx_ of [-280, 320]) { g.save(); g.translate(wx_, -60); circ(0, 0, 66, '#141418'); circ(0, 0, 30, '#9a9aa0'); g.rotate(t * 8 * dir); for (let k = 0; k < 5; k++) line([[0, 0], [Math.cos(k * 1.256) * 28, Math.sin(k * 1.256) * 28]], 6, '#5a5a62'); g.restore(); }
  circ(510, -130, 16, '#fff6d8'); g.restore(); L(x + 510 * s * dir, y - 130 * s, 260, C.warm, .7, .2); }
function coin(x, y, r, rot = 0, lbl = '') { g.save(); g.translate(x, y); g.scale(Math.max(.15, Math.abs(Math.cos(rot))), 1); circ(0, 0, r, lg(-r, -r, r, r, ['#fff0a0', '#e0b030', '#8a6010'])); circ(0, 0, r, '#5a3a08', r * .1); circ(0, 0, r * .75, 'rgba(90,60,10,.4)', r * .05); if (lbl) text(lbl, 0, 2, r * .8, '#6a4a08', 'Anton'); g.restore(); }
function bill(x, y, w, col, lbl, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); rr(-w / 2, -w * .23, w, w * .46, 6); fs(col, 3); rr(-w / 2 + 8, -w * .23 + 8, w - 16, w * .46 - 16, 4); g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 2; g.stroke(); circ(-w * .25, 0, w * .12, 'rgba(0,0,0,.18)'); text(lbl, w * .27, -w * .1, w * .14, 'rgba(0,0,0,.6)', 'Anton'); g.restore(); }
function chart(x, y, w, h, vals, t, k, col = '#4ad07a', lbls = []) { g.save(); g.translate(x, y); glass(-w / 2, -h / 2, w, h, 24, 'rgba(255,255,255,.55)', 3); const n = vals.length, mx = Math.max(...vals);
  for (let i = 0; i < n; i++) { const bx = -w / 2 + 60 + i * (w - 120) / n, bh = (h - 140) * vals[i] / mx * clamp(k * n - i); rr(bx, h / 2 - 60 - bh, (w - 120) / n - 20, bh, 6); fs(i === n - 1 ? col : 'rgba(255,255,255,.45)'); if (lbls[i]) text(lbls[i], bx + ((w - 120) / n - 20) / 2, h / 2 - 34, 22, '#dde', 'Anton'); } g.restore(); }
function stamp(s, x, y, k, rot, col = '#e8303a', size = 80) { if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); const sc = lerp(2.6, 1, eo(k)); g.scale(sc, sc); g.globalAlpha *= clamp(k * 3);
  g.font = `${size}px Anton`; const w = g.measureText(s).width + 60; rr(-w / 2, -size * .7, w, size * 1.4, 12); g.fillStyle = 'rgba(255,248,235,.88)'; g.fill(); g.strokeStyle = col; g.lineWidth = 10; g.stroke(); text(s, 0, 4, size, col, 'Anton'); g.save(); g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 40; i++) circ(-w / 2 + hash(i) * w, -size * .6 + hash(i + 9) * size * 1.2, 2 + hash(i + 3) * 5, 'rgba(0,0,0,.5)'); g.restore(); g.restore(); }
const DOFC = document.createElement('canvas'), DOFG = DOFC.getContext('2d');
function dof(fn, px = 3) { fn(); const m = g.getTransform(); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); const k = 1 / (1 + px * .7); DOFC.width = Math.round(W * k); DOFC.height = Math.round(H * k); DOFG.imageSmoothingQuality = 'high'; DOFG.drawImage(cv, 0, 0, DOFC.width, DOFC.height); g.imageSmoothingQuality = 'high'; g.drawImage(DOFC, 0, 0, W, H); g.restore(); g.setTransform(m); }


// ---------- the quake: one intensity curve drives every shake, swing and fall ----------
const QS = () => wx('s1', 'yumanig'), QE = () => wx('r4', 'pagtigil');
function quake(t) { const a = QS(), b = QE(); if (t < a) return 0; if (t < b) return sm(t, a, a + .5) * (.78 + .22 * Math.sin(t * 1.7)); return Math.max(0, 1 - (t - b) / .7) * .8; }
const sk = (t, q, k = 1) => q * 14 * k;                            // camera shake in px
function fallY(y0, yf, t0, t, gk = 2600) { const d = t - t0; if (d <= 0) return [y0, 0]; const y = y0 + gk * d * d; if (y < yf) return [y, 0]; const tb = Math.sqrt((yf - y0) / gk), e = d - tb; return [yf - Math.max(0, Math.sin(e * 9) * 40 * Math.exp(-e * 5)), 1]; }
function crack(x, y, r, k, seed = 0, col = 'rgba(240,250,255,.9)') { if (k <= 0) return; g.save(); g.lineCap = 'round';
  for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + hash(i + seed) * .6, L1 = r * (.5 + .5 * hash(i * 3 + seed)) * k; let px = x, py = y; g.beginPath(); g.moveTo(px, py);
    for (let j = 1; j <= 4; j++) { const rr_ = L1 * j / 4, aa = a + (hash(i * 7 + j + seed) - .5) * .5; px = x + Math.cos(aa) * rr_; py = y + Math.sin(aa) * rr_; g.lineTo(px, py); }
    g.strokeStyle = col; g.lineWidth = 3; g.stroke(); }
  for (let j = 1; j < 3; j++) { g.beginPath(); for (let i = 0; i <= 9; i++) { const a = i / 9 * TAU + hash(i + seed) * .6, rr_ = r * .3 * j * k; i ? g.lineTo(x + Math.cos(a) * rr_, y + Math.sin(a) * rr_) : g.moveTo(x + Math.cos(a) * rr_, y + Math.sin(a) * rr_); } g.strokeStyle = 'rgba(240,250,255,.6)'; g.lineWidth = 2; g.stroke(); } g.restore(); }
function shards(x, y, t0, t, n = 14, spread = 300) { if (t < t0) return; for (let i = 0; i < n; i++) { const d = t - t0, vx = (hash(i) - .5) * spread * 2, [yy] = fallY(y + hash(i + 3) * 120, 1820 + hash(i + 5) * 60, t0, t, 1800 + hash(i) * 900);
  g.save(); g.translate(x + vx * Math.min(d, .5) * 2, yy); g.rotate(d * (3 + hash(i) * 8)); path([[0, -18 - hash(i) * 20], [12 + hash(i + 1) * 14, 6], [-10, 14]]); g.closePath(); fs('rgba(200,230,255,.75)', 2, 'rgba(255,255,255,.9)'); g.restore(); } }
function dust(t, q, y0 = 0, a = .5) { if (q <= .02) return; g.save(); for (let i = 0; i < 70; i++) { const p = (hash(i * 3.3) + t * (.25 + .3 * hash(i))) % 1, x = hash(i * 7.7) * 1200 - 60 + Math.sin(t * 2 + i) * 20, y = y0 + p * 1700; circ(x, y, 2 + hash(i) * 4, `rgba(230,220,200,${a * q * (1 - p)})`); } g.restore(); }
function smoke(x, y, r, k, col = '200,190,170') { if (k <= 0) return; for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, rr_ = r * (.4 + .6 * k); circ(x + Math.cos(a) * rr_ * .8, y - k * r * .5 + Math.sin(a) * rr_ * .35, r * (.5 + .4 * hash(i)) * (.6 + k), `rgba(${col},${.55 * (1 - k * .7)})`); } }
// a figure in profile that can stand, drop to hands and knees, cover the neck, and grip a table leg
function poseSide(x, y, h, o = {}) {
  const { t = 0, p = 0, cover = 0, grip = null, hood = HOODC, legs = JEANC, skin = SKIN, hair = HAIRC, dir = 1, crawl = 0 } = o;
  const J = (a, b) => [lerp(a[0], b[0], p) * h, lerp(a[1], b[1], p) * h];
  const cw = Math.sin(crawl * 6) * .03 * p;
  const hip = J([0, -.44], [-.16, -.25]), sh = J([.01, -.73], [.16, -.29]), hc = J([.04, -.865], [.3, -.31]);
  const kn = J([.0, -.22], [-.08 + cw, -.02]), ft = J([.0, 0], [-.36, -.03]), kn2 = J([-.02, -.22], [-.13 - cw, -.02]), ft2 = J([-.03, 0], [-.4, -.03]);
  let el = J([.02, -.58], [.18, -.16]), hd = J([.03, -.45], [.2 + cw, -.01]);
  let el2 = J([-.01, -.58], [.12, -.15]), hd2 = J([0, -.45], [.13 - cw, -.01]);
  if (cover) { el2 = [lerp(el2[0], .36 * h, cover), lerp(el2[1], -.43 * h, cover)]; hd2 = [lerp(hd2[0], .2 * h, cover), lerp(hd2[1], -.43 * h, cover)]; }
  if (grip) { el = [lerp(el[0], grip[0] * .5 + sh[0] * .5, 1), lerp(el[1], (grip[1] + sh[1]) / 2 + h * .03, 1)]; hd = grip; }
  const far = c => c.map(v => mixHexB(v, '#000000', .28)), lw = h * .055;
  g.save(); g.translate(x, y); g.scale(dir, 1); cshadow(0, 0, h * (.16 + .14 * p), h * .025, .55);
  limb([hip, kn2, ft2], lw * 1.2, far(legs), 1); rr(ft2[0] - h * .05, ft2[1] - h * .035, h * .1, h * .04, h * .015); fs('#2a2c3a', h * .005);
  limb([[sh[0], sh[1] + h * .03], el2, hd2], lw * .95, far(hood), 1); hand(hd2[0], hd2[1], h * .03, Math.atan2(hd2[1] - el2[1], hd2[0] - el2[0]), { sg: 1, skin });
  limb([hip, kn, ft], lw * 1.2, legs, 1); rr(ft[0] - h * .05, ft[1] - h * .035, h * .1, h * .04, h * .015); fs('#2a2c3a', h * .005);
  limb([hip, sh], h * .2, hood, 1);
  g.save(); g.translate(hc[0], hc[1]); g.rotate(p * .5 - cover * .1); sideHead(0, 0, h * (o.headK || .14), { ...o, skin, hair, t }); g.restore();
  if (cover) { limb([[sh[0], sh[1] + h * .03], el2, hd2], lw * .95, hood, 1); hand(hd2[0], hd2[1], h * .032, Math.atan2(hd2[1] - el2[1], hd2[0] - el2[0]), { sg: 1, skin }); }
  limb([[sh[0], sh[1] + h * .03], el, hd], lw * .95, hood, 1); hand(hd[0], hd[1], h * .03, Math.atan2(hd[1] - el[1], hd[0] - el[0]), { sg: 1, skin, grip: grip ? 1 : 0 });
  g.restore(); }

// ---------- the office (detailed, reused from wide to close) ----------
function pendant(x, len, t, q, i, fallT = null) { const sw = q * .45 * Math.sin(t * 5.5 + i * 1.3) + .02 * Math.sin(t + i);
  if (fallT !== null && t > fallT) { const [y, hit] = fallY(len, 1700, fallT, t); line([[x, 0], [x + Math.sin(t * 9) * 20, Math.min(len * .6, 160)]], 3, '#222'); g.save(); g.translate(x, y); g.rotate(hit ? .5 : (t - fallT) * 4); lampShape(t, hit ? 0 : flick(t * 3)); g.restore(); if (hit) { shards(x, 1700, fallT + Math.sqrt((1700 - len) / 2600), t, 10, 200); smoke(x, 1700, 90, clamp((t - fallT - .6) * 1.2)); } return; }
  g.save(); g.translate(x, 0); g.rotate(sw); line([[0, 0], [0, len]], 3, '#222'); g.translate(0, len); lampShape(t, q > .3 ? flick(t * 2 + i) * (.5 + .5 * Math.sin(t * 23 + i) ** 2) : 1); g.restore(); if (q < .3 || Math.sin(t * 23 + i) > -.3) L(x + Math.sin(sw) * len, len + Math.cos(sw) * 30, 520, C.warm, .7, .25); }
function lampShape(t, on) { path([[-70, 30], [-30, -20], [30, -20], [70, 30]]); g.closePath(); fs(lg(-70, 0, 70, 0, ['#3a3f4a', '#6a7280', '#2a2e36']), 4); ell(0, 32, 50, 12); g.fillStyle = `rgba(255,236,190,${.4 + .6 * on})`; g.fill(); if (on > .3) glow(0, 40, 160, '255,220,150', .35 * on); }
function officeBG(t, q, o = {}) {
  // windows: afternoon city through tall glass
  g.fillStyle = lg(0, 160, 0, 920, ['#f2c890', '#e8a070']); g.fillRect(-300, 160, 1700, 760);
  g.save(); g.globalAlpha = .9; g.drawImage(TEX.city, -300 + Math.sin(t * .05) * 10, 330, 1700, 620); g.restore();
  glow(820, 360, 300, '255,220,160', .5);
  for (let k = 0; k < 5; k++) { const x = -200 + k * 300; rr(x, 160, 18, 760, 2); fs('#3a3e48'); }
  g.fillStyle = 'rgba(255,255,255,.08)'; for (let k = 0; k < 4; k++) { path([[k * 300 - 60, 160], [k * 300 + 40, 160], [k * 300 - 120, 920], [k * 300 - 220, 920]]); g.closePath(); g.fill(); }
  if (o.crackT !== undefined) { crack(380, 520, 260, sm(t, o.crackT, o.crackT + .25), 3); crack(820, 430, 200, sm(t, o.crackT + .15, o.crackT + .4), 7); shards(600, 700, o.crackT + .3, t, 16, 360); }
  // wall + wainscot + skirting
  g.fillStyle = lg(0, 920, 0, 1260, ['#d8cbb4', '#b8a88c']); g.fillRect(-300, 920, 1700, 340); g.save(); g.globalAlpha = .25; g.globalCompositeOperation = 'overlay'; g.drawImage(TEX.wall, -300, 920, 1700, 340); g.restore();
  rr(-300, 912, 1700, 20, 2); fs('#8a7a62'); rr(-300, 1240, 1700, 22, 2); fs('#5a4a38');
  // clock: 3:00 PM, rocking with the quake
  g.save(); g.translate(160, 1010); g.rotate(q * .25 * Math.sin(t * 4.3)); circ(0, 0, 58, '#f4f0e6'); circ(0, 0, 58, '#2a2a30', 7); for (let k = 0; k < 12; k++) line([[Math.cos(k * TAU / 12) * 44, Math.sin(k * TAU / 12) * 44], [Math.cos(k * TAU / 12) * 50, Math.sin(k * TAU / 12) * 50]], 3, '#333'); line([[0, 0], [0, -34]], 6, '#222'); line([[0, 0], [30, 0]], 6, '#222'); line([[0, 0], [Math.cos(t * 1.05) * 42, Math.sin(t * 1.05) * 42]], 2, '#d33'); g.restore();
  // poster + whiteboard
  rr(320, 960, 200, 150, 6); fs('#f6f6f2', 5, '#6a6a70'); for (let k = 0; k < 3; k++) line([[350, 1000 + k * 30], [350 + 60 + k * 30, 990 + k * 30 - k * 10]], 4, ['#e05a4a', '#4a8ad8', '#4ab06a'][k]);
  // ceiling tiles + vents
  g.fillStyle = lg(0, 0, 0, 170, ['#e8e4dc', '#c8c2b6']); g.fillRect(-300, -60, 1700, 230); for (let k = 0; k < 9; k++) line([[-300 + k * 200, -60], [-300 + k * 200 + 20, 170]], 3, 'rgba(0,0,0,.15)'); line([[-300, 100], [1400, 100]], 3, 'rgba(0,0,0,.15)'); rr(-300, 160, 1700, 12, 0); fs('#8a8478');
  if (q > .3) for (let i = 0; i < 4; i++) { const tt = QS() + .8 + i * .9; if (t > tt) { const [y] = fallY(80, 1760, tt, t); g.save(); g.translate(140 + i * 260, y); g.rotate((t - tt) * 2); rr(-90, -10, 180, 20, 3); fs('#e0dcd2', 3, '#8a8478'); g.restore(); } }
  // filing cabinet: tips over when told to
  const tip = o.tipT !== undefined ? clamp(Math.pow(Math.max(0, t - o.tipT) * 1.6, 2)) * 1.48 : 0;
  g.save(); g.translate(1060, 1300); g.rotate(-tip + q * .02 * Math.sin(t * 9)); g.translate(-220, 0);
  rr(0, -560, 220, 560, 8); fs(lg(0, 0, 220, 0, ['#8a909a', '#b8bec8', '#6a7078']), 6);
  for (let k = 0; k < 4; k++) { const out = q * 30 * Math.max(0, Math.sin(t * 3 + k * 2)); rr(14 - out * .2, -540 + k * 136, 192, 120, 6); fs('#a8aeb8', 4); rr(80, -490 + k * 136, 60, 14, 6); fs('#5a5e66'); }
  g.restore();
  if (o.tipT !== undefined && t > o.tipT + .5) for (let i = 0; i < 16; i++) { const d = t - o.tipT - .5, x = 760 - d * 200 * (1 + hash(i)) + Math.sin(d * 3 + i) * 40, y = 1000 + d * 300 * hash(i + 2) - Math.sin(d * 2 + i) * 60; if (y < 1900) { g.save(); g.translate(x, y); g.rotate(d * 3 + i); rr(-30, -40, 60, 80, 2); fs('#f8f6f0', 2, '#aaa'); g.restore(); } }
  // floor
  g.drawImage(TEX.floorFront, -310, 1255, 1720, 1000); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(-300, 1255, 1700, 30);
  if (o.tipT !== undefined) smoke(760, 1290, 120, clamp((t - o.tipT - .6) * 1.1));
}
function desk(x, y, w, t, q, o = {}) { const j = q * 6 * Math.sin(t * 31 + x); g.save(); g.translate(x + j, y);
  rr(-w / 2, 0, w, 34, 6); fs(lg(0, 0, 0, 34, ['#c89a6a', '#8a6440']), 5); rr(-w / 2 + 20, 34, 24, 400, 4); fs('#5a4430', 4); rr(w / 2 - 44, 34, 24, 400, 4); fs('#5a4430', 4); rr(-w / 2 + 30, 40, w - 60, 140, 4); fs('rgba(60,40,24,.85)', 3);
  if (o.monitor !== false) { const mt = q * .12 * Math.sin(t * 7 + x); g.save(); g.translate(-w * .12, 0); g.rotate(mt); rr(-14, -60, 28, 60, 4); fs('#333'); rr(-140, -250, 280, 190, 10); fs('#1a1c22', 5); rr(-128, -238, 256, 166, 6); g.fillStyle = lg(-128, -238, 128, -72, ['#4a8ad8', '#8ad0ff']); g.fill(); for (let k = 0; k < 4; k++) { rr(-110, -220 + k * 34, 120 + 60 * hash(k + x), 14, 4); g.fillStyle = 'rgba(255,255,255,.55)'; g.fill(); } g.restore(); }
  rr(w * .1, -22, 170, 22, 5); fs('#d8d8dc', 3); for (let k = 0; k < 7; k++) { rr(w * .1 + 12 + k * 22, -16, 16, 10, 2); g.fillStyle = '#9a9aa2'; g.fill(); }
  const mx = w * .38, my = -40; rr(mx - 26, my, 52, 40, 8); fs('#e84a4a', 4); if (q < .1) for (let k = 0; k < 3; k++) { const p = (t * .5 + k / 3) % 1; curve([mx - 10 + k * 10, my - 10 - p * 80], [mx + Math.sin(t * 2 + k) * 20, my - 40 - p * 80], [mx + k * 6, my - 70 - p * 80], 4, `rgba(255,255,255,${.4 * (1 - p)})`); }
  if (o.plant) { rr(-w / 2 + 30, -70, 70, 70, 10); fs('#c8784a', 4); for (let k = 0; k < 6; k++) { g.save(); g.translate(-w / 2 + 65, -70); g.rotate(-1 + k * .4 + q * .3 * Math.sin(t * 6 + k)); ell(0, -50, 16, 50); fs('#4a9a5a', 3); g.restore(); } }
  g.restore(); }

// ---------- shots ----------
const S = {};
// hook: a quake in full swing; a man runs for the door; a lamp drops into his path
S.hook = (t, u) => { const q = .9, tk = wx('h1', 'tatakbo'), mn = wx('h2', 'minuto'); cam(CX, 920, lerp(1.08, 1.0, sm(u, 0, 4)), Math.sin(t * 3) * .012, sk(t, q), t);
  officeBG(t, q, { crackT: .3 }); for (let i = 0; i < 3; i++) pendant(200 + i * 340, 230 + i * 20, t, q, i, i === 1 ? tk - .55 : null);
  desk(200, 1420, 420, t, q, { plant: 1 }); desk(860, 1460, 420, t, q);
  const rx = lerp(-150, 640, sm(u, 0, tk - .05)), stop = t > tk;
  personSide(stop ? 640 - Math.min(.3, t - tk) * 200 : rx, 1840, 780, { t, ...JUAN, walk: stop ? null : t * 9, dir: 1, lean: stop ? -1.5 : 1.2, arms: stop ? 'down' : 'swing', eyes: 'open', mouth: .6 });
  dust(t, q); lightPass('#8a7a6a');
  reset(); if (t > tk) stamp('MALI!', 760, 720, seg(t, tk, tk + .2), -.1, '#ff2a3a', 150);
  if (t > mn - .2) { const k = back(seg(t, mn - .2, mn + .1), 2), left = Math.max(0, 60 - (t - mn) * 6); g.save(); g.translate(CX, 640); g.scale(k, k); glass(-230, -90, 460, 180, 30, 'rgba(255,60,80,.9)', 4); text(`0:${String(Math.floor(left)).padStart(2, '0')}`, 0, 0, 120, '#ff5068', 'Anton', 'center', 10); g.restore(); } };
// office: calm afternoon, coffee steam, people typing
S.office = (t, u) => { cam(lerp(560, 520, sm(u, 0, 4)), 920, lerp(1.0, 1.06, sm(u, 0, 4)), 0, 0, t);
  officeBG(t, 0); for (let i = 0; i < 3; i++) pendant(200 + i * 340, 230 + i * 20, t, 0, i);
  person(230, 1700, 700, { t, ...MOM, eyes: 'open', turn: .55, lx: 1 }); person(860, 1730, 720, { t, ...TATAY, glasses: 1, eyes: 'open', turn: -.5, lx: -1 });
  desk(220, 1420, 440, t, 0, { plant: 1 }); desk(860, 1450, 440, t, 0);
  person(540, 2150, 980, { t, ...JUAN, eyes: 'open', smile: .3, turn: .25, lx: 1 });
  motes(0, 200, 1080, 1300, 40, t, '255,230,180', .5, 3); L(820, 360, 1100, C.warm, .9, .15); lightPass('#b09a80'); };
// shake: the floor moves; the lamp falls on "nahuhulog", glass breaks on "salamin", the cabinet tips on "cabinet"
S.shake = (t, u) => { const q = quake(t), nh = wx('s1', 'nahuhulog'), sl = wx('s1', 'salamin'), cb = wx('s1', 'cabinet'); cam(CX, 920, lerp(1.06, 1.0, sm(u, 0, 2)), q * .015 * Math.sin(t * 5), sk(t, q, 1.2), t);
  officeBG(t, q, { crackT: sl - .1, tipT: cb - .2 }); for (let i = 0; i < 3; i++) pendant(200 + i * 340, 230 + i * 20, t, q, i, i === 0 ? nh : null);
  const sc = sm(t, QS(), QS() + .6);
  person(230 - sc * 30, 1700, 700, { t, ...MOM, eyes: 'open', mouth: .7 * sc, turn: .55 + sc * .3, arms: sc > .5 ? 'up' : 'down', lx: 1 }); person(860, 1730, 720, { t, ...TATAY, glasses: 1, eyes: 'open', mouth: .6 * sc, turn: -.5, lx: -1 });
  desk(220, 1420, 440, t, q, { plant: 1 }); desk(860, 1450, 440, t, q);
  person(540, 2150, 980, { t, ...JUAN, eyes: 'open', mouth: .8 * sc, sweat: sc, turn: .25 - sc * .5, lx: 1 });
  dust(t, q); lightPass('#a08a72'); };
// run: a corridor to the stairs; people sprint, one man plants himself in a doorway
function corridor(t, ta, q) {
  g.fillStyle = lg(0, 0, 0, 1300, ['#c8ccc4', '#9aa098']); g.fillRect(-300, -60, 1700, 1400);
  path([[-300, -60], [400, 560], [400, 1120], [-300, 1700]]); g.closePath(); fs('#b4b8ae'); path([[1400, -60], [700, 560], [700, 1120], [1400, 1700]]); g.closePath(); fs('#a8aca2');
  path([[-300, 1700], [400, 1120], [700, 1120], [1400, 1700]]); g.closePath(); g.save(); g.clip(); g.drawImage(TEX.lino, -300, 1100, 1700, 700); g.restore();
  rr(400, 560, 300, 560, 0); fs('#3a4038'); rr(470, 680, 160, 440, 4); fs('#6a7a6a', 5); text('HAGDAN', 550, 640, 40, '#fff', 'Anton'); rr(470, 590, 160, 50, 6); g.fillStyle = '#2ac06a'; g.fill(); text('EXIT', 550, 616, 36, '#fff', 'Anton'); glow(550, 615, 160, '60,255,140', .4 * flick(t * 2));
  for (let k = 0; k < 4; k++) { const p = k / 4, y = lerp(-20, 520, p), w = lerp(600, 160, p), on = q > .2 ? (Math.sin(t * 19 + k * 2) > -.2 ? 1 : .15) : 1; g.save(); g.translate(550, y); g.rotate(q * .2 * Math.sin(t * 6 + k)); rr(-w / 2, 0, w, 24 * (1 - p * .6), 6); fs(`rgba(240,250,255,${.4 + .6 * on})`, 3, '#777'); g.restore(); if (on > .5) L(550, y + 20, 600 * (1 - p * .5), '230,245,255', .6, .15); }
  for (let k = 0; k < 2; k++) { const x = k ? 1060 : 40, d = k ? -1 : 1; path([[x, 600], [x + d * 160, 690], [x + d * 160, 1280], [x, 1440]]); g.closePath(); fs('#6a5440', 5); rr(x + d * 60 - 8, 980, 16, 50, 6); fs('#d8c070'); }
  for (let i = 0; i < 6; i++) { const tt = QS() + .3 + i * .55; if (ta > tt) { const [y] = fallY(-20, 1500 + i * 60, tt, ta); g.save(); g.translate(120 + i * 170, y); g.rotate((ta - tt) * 3 + i); rr(-70, -8, 140, 16, 3); fs('#d8d4ca', 3, '#888'); g.restore(); } }
}
function runCast(t, ta, q, k = 1) { const tp = wx('n1', 'tumatayo');
  personSide(lerp(300, 620, ((ta * .22) % 1)), 1260, 380, { t, ...PASSERS[4], walk: ta * 10, dir: 1, lean: 1.2 });
  personSide(lerp(-100, 700, ((ta * .3 + .3) % 1)), 1500, 560, { t, ...PASSERS[1], walk: ta * 10 + 2, dir: 1, lean: 1.4, eyes: 'open', mouth: .5 });
  if (ta > tp - .5) person(1000, 1640, 640, { t, ...TATAY, eyes: 'open', mouth: .5, arms: 'out', turn: -.6, lx: -1, noBlink: 1 });
  personSide(lerp(-200, 900, ((ta * .26) % 1)), 1880, 820, { t, ...JUAN, walk: ta * 10 + 4, dir: 1, lean: 1.4, eyes: 'open', mouth: .6 }); }
S.run = (t, u) => { const q = quake(t); cam(lerp(520, 580, sm(u, 0, 4)), 900, 1.02, q * .01 * Math.sin(t * 5), sk(t, q), t); corridor(t, t, q); runCast(t, t, q); dust(t, q); lightPass('#7a8078'); };
// mistake: the corridor freezes, goes grey, two red circles mark the two errors
S.mistake = (t, u) => { const tf = T('m1') - .05, q = quake(tf); cam(560, 900, lerp(1.02, 1.08, sm(u, 0, 6)), 0, 0, t); corridor(tf, tf, q); runCast(tf, tf, q); lightPass('#7a8078');
  reset(); g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = `rgba(128,128,128,${sm(u, 0, .3)})`; g.fillRect(0, 0, W, H); g.restore(); g.fillStyle = `rgba(120,0,10,${.25 * sm(u, 0, .3)})`; g.fillRect(0, 0, W, H);
  const mk = (x, y, r, k, lbl) => { if (k <= 0) return; g.save(); g.lineCap = 'round'; g.beginPath(); g.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * k); g.strokeStyle = '#ff2a3a'; g.lineWidth = 12; g.stroke(); if (k > .9) text(lbl, x, y - r - 50, 56, '#fff', 'Anton', 'center', 8); g.restore(); };
  const rx = lerp(-200, 900, ((tf * .26) % 1)); mk(rx + 40, 1300, 300, sm(u, .2, .7), 'TUMATAKBO ✕'); mk(1000, 1250, 260, sm(u, .5, 1.0), 'DOORWAY ✕');
  const nh = wx('m2', 'nahuhulog'); if (t > nh - .3) { for (let i = 0; i < 4; i++) { const tt = nh - .3 + i * .15, [y] = fallY(60, 980 + i * 30, tt, t, 2400); g.save(); g.translate(rx - 120 + i * 90, y); g.rotate(i); [() => { lampShape(t, 0); }, () => { rr(-40, -50, 80, 100, 4); fs('#c84a3a', 4); }, () => { rr(-90, -10, 180, 20, 3); fs('#e0dcd2', 3); }, () => { path([[0, -40], [30, 20], [-30, 20]]); g.closePath(); fs('rgba(200,230,255,.8)', 3); }][i](); g.restore(); }
    const k = back(seg(t, nh + .2, nh + .5), 1.6); if (k > 0) { g.save(); g.translate(CX, 430); g.scale(k, k); glass(-440, -120, 880, 240, 30, 'rgba(255,90,100,.85)', 4); text('#1 SANHI NG INJURY', 0, -40, 50, '#ffd890', 'Anton'); text('NAHUHULOG NA GAMIT', 0, 40, 80, '#fff', 'Anton', 'center', 8); g.restore(); } } };
// fault: a stylised Metro Manila; the fault line draws itself and the death estimate counts up
S.fault = (t, u) => { const q = quake(t) * .5, w0 = wx('f1', 'west'), n0 = wx('f1', 'tatlumpu'); cam(lerp(560, 580, sm(u, 0, 7)), lerp(820, 880, sm(u, 0, 7)), lerp(.98, 1.05, sm(u, 0, 7)), 0, sk(t, q, .6), t);
  g.fillStyle = '#0c1a2a'; g.fillRect(-400, -400, 1900, 2800);
  g.save(); for (let i = 0; i < 40; i++) line([[-400, i * 60 - 200 + Math.sin(t + i) * 4], [1500, i * 60 - 200 + Math.sin(t + i) * 4]], 1, 'rgba(80,140,200,.12)'); g.restore();
  path([[260, -300], [380, 100], [320, 380], [420, 560], [360, 760], [300, 900], [420, 1100], [520, 1250], [480, 1420], [560, 1600], [700, 1700], [1500, 1700], [1500, -300]]); g.closePath(); fs(lg(300, 0, 1300, 0, ['#2e4a3a', '#3e5e48', '#2a4234']), 5, '#6a9a7a');
  g.save(); g.clip(); for (let i = 0; i < 260; i++) { const x = 300 + hash(i) * 1000, y = -200 + hash(i + 7) * 1900, a = .25 + .5 * Math.sin(t * 2 + i) ** 2; circ(x, y, 3 + hash(i + 2) * 3, `rgba(255,220,150,${a * .6})`); } g.restore();
  ell(940, 1620, 360, 200); fs('#14304a', 5, '#4a7aa0'); text('LAGUNA DE BAY', 960, 1640, 34, 'rgba(160,200,240,.7)', 'Anton');
  text('MANILA BAY', 120, 640, 40, 'rgba(160,200,240,.7)', 'Anton'); curve([380, 820], [560, 760], [740, 860], 8, '#3a6a9a');
  [['QUEZON CITY', 600, 340], ['MARIKINA', 860, 520], ['MAYNILA', 470, 720], ['PASIG', 820, 860], ['MAKATI', 560, 960], ['TAGUIG', 760, 1120], ['MUNTINLUPA', 700, 1420]].forEach(([s, x, y]) => { circ(x, y, 9, '#fff'); text(s, x, y - 30, 30, '#e8f0f4', 'Anton', 'center', 5); });
  const fp = [[820, -100], [860, 160], [880, 420], [900, 640], [870, 860], [830, 1060], [780, 1260], [740, 1460], [720, 1700]], k = sm(t, w0 - .2, w0 + 1.4), n = Math.max(2, Math.ceil(fp.length * k));
  const pts = fp.slice(0, n); g.save(); g.shadowColor = '#ff3040'; g.shadowBlur = 30; line(pts, 14, `rgba(255,60,70,${.7 + .3 * Math.sin(t * 8)})`); g.restore(); line(pts, 4, '#ffd0d0');
  if (k > .3) for (let r = 0; r < 3; r++) { const p = (t * .6 + r / 3) % 1; g.save(); g.beginPath(); g.ellipse(870, 760, 100 + p * 700, 60 + p * 500, 0, 0, TAU); g.strokeStyle = `rgba(255,80,90,${.5 * (1 - p)})`; g.lineWidth = 6; g.stroke(); g.restore(); }
  if (k > .5) text('WEST VALLEY FAULT', 820, 120, 46, '#ff6070', 'Anton', 'center', 7);
  reset(); const c = sm(t, n0 - .1, n0 + 1.6); if (c > 0) { const kk = back(seg(t, n0 - .1, n0 + .2), 1.6); g.save(); g.translate(CX, 1170); g.scale(kk, kk); glass(-430, -140, 860, 280, 30, 'rgba(255,60,80,.9)', 4); text(Math.round(34000 * c).toLocaleString('en-US'), 0, -20, 140, '#ff5068', 'Anton', 'center', 10); text('TINATAYANG PATAY · M7.2 · MMEIRS', 0, 92, 30, '#fff', 'Anton'); g.restore(); } };
// the three steps share one close-up set: a desk, a man, the quake
function stepCard(t, t0, n, s, col = '#7affb0') { const k = back(seg(t, t0, t0 + .3), 1.8); if (k <= 0) return; reset(); g.save(); g.translate(CX, 330); g.scale(k, k); glass(-400, -110, 800, 220, 40, `rgba(120,255,170,.85)`, 4); circ(-290, 0, 70, col); text(String(n), -290, 4, 96, '#0a2a14', 'Anton'); text(s, 60, 4, 110, '#fff', 'Anton', 'center', 10); g.restore(); }
function closeSet(t, q, tableJ = 0) { officeBG(t, q, {}); for (let i = 0; i < 3; i++) pendant(200 + i * 340, 230 + i * 20, t, q, i); dust(t, q); }
function bigTable(x, y, t, q, j) { g.save(); g.translate(x + j, y); cshadow(0, 470, 440, 40, .5); rr(-420, -20, 840, 54, 10); fs(lg(0, -20, 0, 34, ['#d8aa78', '#8a6440']), 6); rr(-420, 26, 840, 30, 4); g.fillStyle = 'rgba(0,0,0,.35)'; g.fill();
  for (const lx of [-380, 340]) { rr(lx, 30, 40, 440, 6); fs(lg(lx, 0, lx + 40, 0, ['#6a4c32', '#8a6440', '#4a3420']), 5); } g.restore(); }
S.drop = (t, u) => { const q = quake(t), dp = wx('r1', 'dumapa'), p = sm(t, dp - .1, dp + .45); cam(lerp(540, 520, p), lerp(1000, 1180, p), lerp(1.0, 1.15, p), 0, sk(t, q), t);
  closeSet(t, q); bigTable(640, 1420, t, q, q * 8 * Math.sin(t * 29));
  if (t > QS()) { const tt = dp + .3; const [y] = fallY(-40, 1830, tt, t); g.save(); g.translate(260, y); g.rotate((t - tt) * 3); rr(-50, -60, 100, 120, 6); fs('#4a7ad8', 4); g.restore(); }
  poseSide(260, 1880, 860, { t, ...JUAN, p, eyes: 'open', mouth: .4, dir: 1 });
  lightPass('#a08a72'); stepCard(t, T('r1') + .1, 1, 'DUMAPA'); };
S.cover = (t, u) => { const q = quake(t), ms = wx('r2', 'mesa'), ul = wx('r2', 'ulo'), cx_ = lerp(200, 560, sm(t, T('r2') + .4, ms + .2)); cam(lerp(560, 600, sm(u, 0, 4)), 1220, 1.15, 0, sk(t, q), t);
  closeSet(t, q); const j = q * 8 * Math.sin(t * 29);
  poseSide(cx_, 1880, 860, { t, ...JUAN, p: 1, cover: sm(t, ul - .2, ul + .3), crawl: cx_ < 550 ? t : 0, eyes: 'shut', dir: 1 });
  bigTable(640, 1420, t, q, j);
  for (let i = 0; i < 4; i++) { const tt = T('r2') + .6 + i * .6, [y, hit] = fallY(-60, 1380, tt, t); if (t > tt) { g.save(); g.translate(400 + i * 140 + j, y); g.rotate(hit ? 0 : (t - tt) * 4); [() => { rr(-50, -60, 100, 120, 6); fs('#c84a3a', 4); }, () => { rr(-90, -10, 180, 20, 3); fs('#e0dcd2', 3); }, () => { lampShape(t, 0); }, () => { rr(-40, -50, 80, 100, 4); fs('#4a9a5a', 4); }][i](); g.restore(); } }
  lightPass('#a08a72'); stepCard(t, T('r2') + .1, 2, 'SUMILONG'); };
S.hold = (t, u) => { const q = quake(t), j = q * 22 * Math.sin(t * 7); cam(640, 1200, lerp(1.04, 1.1, sm(u, 0, 5)), 0, sk(t, q, .8), t);
  closeSet(t, q); poseSide(660 + j * .9, 1880, 860, { t, ...JUAN, p: 1, cover: 1, grip: [(340 + 20 + 640 + j) - (660 + j * .9), -250], eyes: 'shut', dir: 1 });
  bigTable(640, 1420, t, q, j);
  for (let i = 0; i < 5; i++) { const tt = T('r3') + .3 + i * .5, [y, hit] = fallY(-60, 1380, tt, t); if (t > tt) { g.save(); g.translate(330 + i * 120 + j, y); g.rotate(hit ? .2 : (t - tt) * 5); rr(-60, -14, 120, 28, 4); fs(['#d8d4ca', '#c84a3a', '#e0b040', '#4a7ad8', '#d8d4ca'][i], 3); g.restore(); if (hit) smoke(330 + i * 120 + j, 1380, 50, clamp((t - tt - .4) * 1.5)); } }
  const lb = wx('r3', 'lalabas'); if (t > lb - .1) stamp('HUWAG LUMABAS', CX, 1000, seg(t, lb - .1, lb + .15), -.08, '#ff2a3a', 80);
  lightPass('#a08a72'); stepCard(t, T('r3') + .1, 3, 'KUMAPIT'); };
// exit: the shaking stops; down the stairs, never the elevator; then an aftershock
S.exit = (t, u) => { const el = wx('r4', 'elevator'), af = wx('r4', 'aftershock'), aq = t > af - .1 ? Math.max(0, 1 - (t - af + .1) / 1.2) * .7 : 0, q = Math.max(quake(t), aq); cam(560, 940, 1.02, 0, sk(t, q), t);
  g.fillStyle = lg(0, 0, 0, 1900, ['#c8ccc4', '#8a9088']); g.fillRect(-300, -60, 1700, 2100); g.save(); g.globalAlpha = .2; g.globalCompositeOperation = 'overlay'; g.drawImage(TEX.wall, -300, -60, 1700, 2100); g.restore();
  rr(-20, 520, 340, 760, 6); fs('#7a8088', 6); rr(0, 540, 150, 740, 2); fs(lg(0, 0, 150, 0, ['#b8bec8', '#e8eef4', '#8a9098']), 3); rr(170, 540, 150, 740, 2); fs(lg(170, 0, 320, 0, ['#8a9098', '#e8eef4', '#b8bec8']), 3); rr(110, 440, 100, 60, 8); fs('#222'); text('▲▼', 160, 472, 34, '#ff6a40', 'Anton'); text('ELEVATOR', 150, 400, 40, '#333', 'Anton');
  for (let s = 0; s < 12; s++) { const x = 440 + s * 60, y = 520 + s * 100; rr(x, y, 900, 100, 0); fs(s % 2 ? '#a8aca4' : '#b8bcb4', 3, '#6a6e66'); }
  line([[440, 420], [1160, 1620]], 10, '#c8a020'); for (let s = 0; s < 8; s++) line([[460 + s * 90, 452 + s * 150], [460 + s * 90, 520 + s * 150]], 6, '#a88a20');
  rr(820, 260, 200, 70, 8); g.fillStyle = '#2ac06a'; g.fill(); text('EXIT ↓', 920, 296, 44, '#fff', 'Anton'); glow(920, 296, 200, '60,255,140', .35);
  const p = sm(t, wx('r4', 'lumabas') - .2, af + 1.5), sx = lerp(470, 980, p), sy = lerp(520, 1370, p);
  personSide(sx, sy, 640, { t, ...JUAN, walk: p > 0 && p < 1 ? t * 7 : null, dir: 1, arms: 'down', eyes: 'open' });
  personSide(sx - 260, sy - 420, 600, { t, ...MOM, walk: p > 0 && p < 1 ? t * 7 + 1 : null, dir: 1, eyes: 'open' });
  dust(t, q); lightPass('#8a9088');
  reset(); if (t > el - .1) stamp('✕', 150 * 1 + 120, 1000, seg(t, el - .1, el + .15), -.05, '#ff2a3a', 220);
  if (t > af - .1) { const k = back(seg(t, af - .1, af + .2), 1.8); g.save(); g.translate(CX, 380); g.scale(k, k); glass(-380, -90, 760, 180, 30, 'rgba(255,190,60,.9)', 4); text('⚠ AFTERSHOCK', 0, 4, 100, '#ffd040', 'Anton', 'center', 8); g.restore(); } };
// Baguio 1990: pines and mist, a hotel pancakes floor by floor; eleven days later, a light from above
S.baguio = (t, u) => { const gh = wx('b1', 'gumuho'), li = wx('b2', 'labing'), nb = wx('b2', 'nabuhay'), inside = t > T('b2') - .1;
  if (!inside) { const cq = t > gh - .3 ? Math.max(0, 1 - (t - gh) / 2.5) : 0; cam(CX, 900, lerp(1.0, 1.08, sm(u, 0, 5)), 0, cq * 16, t);
    grad('#d8c8a8', '#a89878'); for (let r = 0; r < 4; r++) { g.fillStyle = mixHex('#6a6a58', '#c8b898', r / 4); g.beginPath(); g.moveTo(-400, 1300); for (let x = -400; x <= 1500; x += 60) g.lineTo(x, 700 + r * 140 - Math.abs(Math.sin(x * .004 + r * 2)) * 300); g.lineTo(1500, 1300); g.closePath(); g.fill();
      for (let i = 0; i < 18; i++) { const x = -300 + i * 100 + hash(i + r * 9) * 60, y = 760 + r * 140 - Math.abs(Math.sin(x * .004 + r * 2)) * 300 + 40, hh = 120 - r * 20; path([[x, y - hh], [x - hh * .35, y], [x + hh * .35, y]]); g.closePath(); g.fillStyle = mixHex('#2a3a2a', '#9a9a80', r / 4); g.fill(); } }
    for (let i = 0; i < 6; i++) { ell(((t * 20 + i * 300) % 1800) - 300, 900 + i * 40, 260, 40); g.fillStyle = 'rgba(240,235,220,.35)'; g.fill(); }
    const fl = 7, base = 1500, fh = 110, x0 = 260, w = 560;
    for (let f = 0; f < fl; f++) { const ft = gh + (fl - 1 - f) * .12, [dy] = fallY(0, 0 + 0, 0, 0); const drop = t > gh ? Math.min(f * fh - f * 22, Math.max(0, (t - (gh + (f) * .1)) ** 2 * 2600)) : 0;
      const y = base - (f + 1) * fh + drop; g.save(); g.translate(x0 + w / 2, y + fh / 2); g.rotate(t > gh ? (hash(f) - .5) * .12 * clamp((t - gh) * 2) : 0); rr(-w / 2, -fh / 2, w, fh, 2); fs('#d8ccb4', 4, '#6a5e4a');
      if (drop < f * fh * .5) for (let k = 0; k < 6; k++) { rr(-w / 2 + 30 + k * 88, -fh / 2 + 24, 56, 60, 3); g.fillStyle = '#4a5a6a'; g.fill(); } else { rr(-w / 2, -fh / 2, w, 24, 2); g.fillStyle = '#9a8e78'; g.fill(); } g.restore(); }
    rr(x0 + 120, 640 + (t > gh ? Math.min(560, (t - gh) ** 2 * 2600) : 0), 320, 80, 6); fs('#c84a3a', 4); text('HOTEL', x0 + 280, 682 + (t > gh ? Math.min(560, (t - gh) ** 2 * 2600) : 0), 48, '#fff', 'Anton');
    rr(-400, 1500, 1900, 500, 0); fs('#7a7058'); smoke(540, 1400, 340, clamp((t - gh) * .8), '210,200,180'); smoke(300, 1450, 200, clamp((t - gh - .2) * .9), '210,200,180');
    personSide(lerp(1150, 900, sm(u, 0, 3)), 1880, 560, { t, ...PASSERS[3], walk: null, dir: -1, arms: 'down' });
    reset(); g.fillStyle = 'rgba(160,120,70,.28)'; g.fillRect(0, 0, W, H); text('BAGUIO · JULY 16, 1990 · M7.8', CX, 230, 50, '#fff4d8', 'Anton', 'center', 8); return; }
  cam(CX, 900, lerp(1.1, 1.0, sm(u, 0, 6)), 0, 0, t); grad('#2a241e', '#3e362c'); glow(540, 1000, 700, '255,190,120', .18);
  for (let i = 0; i < 9; i++) { g.save(); g.translate(-200 + i * 180, 300 + hash(i) * 400); g.rotate((hash(i + 3) - .5) * .6); rr(-200, -40, 400, 80, 4); fs('#8a7e6c', 5, '#2a241c'); for (let k = 0; k < 4; k++) line([[-180 + k * 100, -30], [-160 + k * 100, 30]], 4, '#6a5a3a'); g.restore(); }
  for (let i = 0; i < 9; i++) { g.save(); g.translate(-200 + i * 180, 1350 + hash(i + 9) * 300); g.rotate((hash(i + 13) - .5) * .5); rr(-200, -40, 400, 80, 4); fs('#6a604e', 5, '#2a241c'); g.restore(); }
  ell(540, 1020, 360, 220); g.fillStyle = 'rgba(30,24,18,.9)'; g.fill(); glow(500, 1080, 260, '255,170,90', .25);
  const lightK = sm(t, nb - .4, nb + .6); if (lightK > 0) { g.save(); g.globalCompositeOperation = 'screen'; path([[480, -100], [620, -100], [720, 1100], [380, 1100]]); g.closePath(); g.fillStyle = lg(0, -100, 0, 1100, [`rgba(255,240,200,${.7 * lightK})`, 'rgba(255,240,200,0)']); g.fill(); g.restore(); motes(380, 0, 720, 1100, 40, t, '255,240,200', .8 * lightK, 4); }
  g.save(); g.filter = 'none'; ell(560, 1120, 230, 50); g.fillStyle = 'rgba(0,0,0,.5)'; g.fill(); ell(420, 1080, 54, 50); fs('#5a4a3a', 4); rr(450, 1060, 300, 70, 30); fs('#6a5a48', 4); g.restore();
  if (lightK > 0) { g.save(); g.translate(560, lerp(200, 640, lightK)); limb([[0, -400], [0, -120], [30, 0]], 46, ['#e8b040', '#c0901a', '#5a4008'], 1); hand(30, 10, 26, 1.5, { sg: 1, skin: SK.tan }); g.restore(); L(560, 700, 900, C.warm, lightK, .3); }
  lightPass('#2a2420');
  reset(); const d = Math.max(1, Math.min(11, Math.round(1 + 10 * sm(t, li - .2, li + 1.6)))); if (t > li - .3) { g.save(); g.translate(CX, 420); glass(-260, -100, 520, 200, 30, 'rgba(255,200,120,.8)', 4); text(`ARAW ${d}`, 0, 4, 110, d === 11 ? '#ffd890' : '#fff', 'Anton', 'center', 8); g.restore(); }
  if (t > nb - .1) stamp('NABUHAY', CX, 760, seg(t, nb - .1, nb + .15), -.08, '#2ad070', 110); };
// beach: the callback; a long quake, the water pulls back, a man runs uphill
S.beach = (t, u) => { const yn = wx('z1', 'yanig'), tk = wx('z1', 'tumakbo'), q = t > yn - .3 && t < tk ? .5 : 0, rec = sm(t, wx('z1', 'alam') - .3, tk + 1.2); cam(lerp(560, 520, sm(u, 0, 6)), 900, lerp(1.0, 1.05, sm(u, 0, 6)), 0, q * 10, t);
  sky(t, { haze: .1 }); g.fillStyle = '#2a7ab8'; g.fillRect(-400, 760, 1900, 300); if (rec > .5) { g.save(); g.globalAlpha = rec - .5; line([[-400, 770], [1500, 770]], 16 + 10 * Math.sin(t * 3), '#e8f4ff'); g.restore(); }
  const wl = lerp(1150, 860, rec); g.fillStyle = lg(0, 760, 0, 1500, ['#e8d8a8', '#c8b080']); g.fillRect(-400, wl, 1900, 900); g.fillStyle = 'rgba(42,122,184,.9)'; g.fillRect(-400, 760, 1900, wl - 760); line([[-400, wl], [1500, wl]], 8, 'rgba(255,255,255,.7)');
  if (rec > .3) for (let i = 0; i < 8; i++) { const x = 100 + i * 120, y = wl + 60 + hash(i) * 200; g.save(); g.translate(x, y); g.rotate(Math.sin(t * 8 + i) * .3); ell(0, 0, 24, 10); fs('#c0c8d0', 2); path([[20, 0], [34, -10], [34, 10]]); g.closePath(); fs('#c0c8d0', 2); g.restore(); }
  path([[700, 1500], [900, 600], [1100, 520], [1500, 500], [1500, 1500]]); g.closePath(); fs(lg(700, 0, 1300, 0, ['#5a8a4a', '#3a6a3a']), 5); for (let i = 0; i < 6; i++) { const x = 980 + i * 90, y = 560 - i * 4; line([[x, y + 20], [x + 10, y - 140]], 12, '#6a4a2a'); for (let k = 0; k < 5; k++) curve([x + 10, y - 140], [x + 10 + Math.cos(k * 1.3) * 60, y - 180], [x + 10 + Math.cos(k * 1.3) * 110, y - 120 + Math.sin(k) * 20], 10, '#3a8a3a'); }
  rr(640, 900, 240, 130, 10); fs('#f0c020', 5); text('EVACUATION', 760, 945, 34, '#222', 'Anton'); text('ROUTE ➜', 760, 990, 40, '#222', 'Anton'); line([[760, 1030], [760, 1300]], 10, '#555');
  const rp = sm(t, tk - .1, tk + 2.4); personSide(lerp(200, 980, rp), lerp(1700, 1000, rp * rp), 620 - rp * 200, { t, ...JUAN, walk: rp > 0 && rp < 1 ? t * 10 : null, dir: 1, lean: rp > 0 ? 1.3 : 0, eyes: 'open' });
  personSide(lerp(-50, 760, rp), lerp(1820, 1120, rp * rp), 520 - rp * 160, { t, ...KID2, walk: rp > 0 && rp < 1 ? t * 11 : null, dir: 1, lean: rp > 0 ? 1.3 : 0, headK: .17 });
  L(820, 300, 1500, C.warm, .8, .1); lightPass('#a89a88');
  reset(); if (t > tk + .3) tag('MATAAS NA LUGAR ↑', CX, 420, RED, C.red, back(seg(t, tk + .3, tk + .6), 2)); };
// cta: a dinner table at home; the family is fine, the table is ready
S.cta = (t, u) => { cam(CX, 980, lerp(1.08, 1.0, sm(u, 0, 4)), 0, 0, t);
  g.fillStyle = lg(0, 0, 0, 1300, ['#e8c898', '#b08a60']); g.fillRect(-300, -60, 1700, 1400); g.save(); g.globalAlpha = .3; g.globalCompositeOperation = 'overlay'; g.drawImage(TEX.wall, -300, -60, 1700, 1400); g.restore();
  rr(700, 300, 260, 340, 8); fs('#2a3a5a', 8, '#6a4a2a'); for (let i = 0; i < 20; i++) circ(720 + hash(i) * 220, 320 + hash(i + 3) * 300, 2, '#fff');
  g.drawImage(TEX.floorFront, -310, 1260, 1720, 700);
  pendant(540, 520, t, 0, 0);
  person(260, 1660, 640, { t, ...MOM, eyes: 'open', smile: .6, turn: .5, lx: 1 }); person(820, 1680, 660, { t, ...TATAY, eyes: 'open', smile: .5, turn: -.5, lx: -1 }); person(540, 1640, 460, { t, ...KID2, eyes: 'open', smile: .8, lx: 1 });
  bigTable(540, 1300, t, 0, 0); for (let i = 0; i < 4; i++) { ell(320 + i * 150, 1280, 50, 14); fs('#f4f4f0', 3); }
  L(540, 560, 1100, C.warm, .95, .25); lightPass('#a8886a');
  const sh = wx('q2', 'ishare'); bigCard(t, T('q1') + .1, TX.q1, TX.q2, YEL, 'rgba(255,170,80,1)'); if (t > sh) { reset(); tag('I-SHARE MO SA PAMILYA ❤', CX, 640, RED, C.red, back(seg(t, sh, sh + .3), 2)); } };
// ---------- overlays ----------
function bigCard(t, t0, top, bottom, col = YEL, glowc = 'rgba(255,170,80,1)') {
  const k = back(seg(t, t0, t0 + .3), 1.7); if (k <= 0) return; reset(); g.save(); g.translate(CX, 360); g.scale(k, k);
  glass(-470, -150, 940, 300, 44, 'rgba(255,255,255,.65)', 4, 'rgba(255,255,255,.45)');
  g.font = '86px Anton'; const s1 = Math.min(1, 840 / g.measureText(top).width); g.save(); g.translate(0, -44); g.scale(s1, s1); g.shadowColor = glowc; g.shadowBlur = 24; text(top, 0, 0, 86, col, 'Anton', 'center', 10); g.restore();
  g.font = '64px Anton'; const s2 = Math.min(1, 820 / g.measureText(bottom).width); g.save(); g.translate(0, 66); g.scale(s2, s2); text(bottom, 0, 0, 64, '#fff', 'Anton', 'center', 8); g.restore(); g.restore();
}
function bloom() { reset(); g.globalCompositeOperation = 'screen'; g.globalAlpha = .24; g.filter = 'blur(16px)'; g.drawImage(cv, 0, 0); reset(); }
function vignette(a = .55) { reset(); g.fillStyle = rg(CX, H * .45, H * .22, H * .78, ['rgba(0,0,0,0)', `rgba(2,2,10,${a})`]); g.fillRect(0, 0, W, H); }
const SHOTS = []; { const ls = TL.lines; for (let i = 0; i < ls.length; i++) {
  const end = i < ls.length - 1 ? ls[i + 1].t0 : TL.dur;
  if (i && ls[i].shot === ls[i - 1].shot) { SHOTS[SHOTS.length - 1][1] = end; continue; }
  SHOTS.push([i ? SHOTS[SHOTS.length - 1][1] : 0, end, ls[i].shot]); } }
window.renderAt = (t) => {
  reset(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); LIGHTS = [];
  const sh = SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1], u = t - sh[0];
  ZK = 1; S[sh[2]](t, u);
  bloom(); vignette(.5);
  reset(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .07; g.drawImage(TEX.paper, 0, 0, W, H); reset();
  const dip = Math.max(0, 1 - u / .22); if (sh[0] > 0 && dip > 0) { reset(); g.fillStyle = `rgba(0,0,0,${.55 * dip})`; g.fillRect(0, 0, W, H); }
  if (sh[2] === 'hook') title(t, ss(seg(t, 1.9, 2.3)));
  if (sh[2] !== 'cta') captions(t);
};
window.fontsReady = Promise.all([document.fonts.load('80px Anton'), document.fonts.load('600 40px Caveat')]).then(() => true);
