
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

// ---------- shots ----------
const S = {}, dim = { day: '#a89a88', warm: '#a8886a', night: '#2a3058', cold: '#5a6474' };
// hook: a palm with ₱96 over a sari-sari counter; the stamp lands on "mahirap"
S.hook = (t, u) => { const mh = wx('h2', 'mahirap'); cam(CX, lerp(1000, 940, sm(u, 0, 4)), lerp(1.12, 1.0, sm(u, 0, 4)), 0, 0, t);
  dof(() => { sky(t, { haze: .4 }); wires(t, 300); sariSari(540, 1500, 1.15, t); }, 4); g.fillStyle = 'rgba(30,20,10,.25)'; g.fillRect(-400, -400, 1900, 2600);
  rr(-60, 1380, 1200, 700, 10); fs(lg(0, 1380, 0, 2000, ['#8a6a4a', '#4a3424']), 6);
  g.save(); g.translate(540, 1240 + Math.sin(t * 2) * 6); g.rotate(-.06);
  const sk = JUAN.skin, fing = (pts, w) => { line(pts, w + 14, OL); line(pts, w, sk[0]); line(pts.map(([x, y]) => [x + w * .18, y + w * .12]), w * .35, 'rgba(120,70,40,.25)'); };
  rr(-150, 120, 300, 900, 120); fs(lg(-150, 0, 150, 0, [sk[1], sk[0], sk[1]]), 7); rr(-160, 380, 320, 60, 20); fs('#3a5a7a', 6);
  ell(0, 60, 300, 170); fs(lg(-300, -60, 300, 200, [sk[0], sk[1], sk[2]]), 7);
  [[-200, -20, -245, -150, -235, -235], [-80, -60, -95, -215, -85, -300], [40, -70, 50, -225, 60, -305], [150, -50, 190, -180, 205, -250]].forEach(([x0, y0, x1, y1, x2, y2]) => fing([[x0, y0], [x1, y1], [x2, y2]], 74));
  ell(0, 70, 230, 110); fs('rgba(150,90,60,.25)');
  bill(-40, -40, 330, '#d86a5a', '₱50', -.14); bill(-20, 20, 310, '#e8b0c0', '₱20', .05); bill(0, 80, 300, '#e8b0c0', '₱20', -.05);
  fing([[280, 160], [330, 40], [250, -40]], 86);
  coin(150, 150, 50, 0, '5'); coin(240, 120, 38, .4, '1'); g.restore();
  L(540, 1240, 700, C.warm, .9, .12); lightPass('#8a7060');
  reset(); g.save(); g.translate(CX, 640); g.scale(back(seg(t, .05, .35), 2), back(seg(t, .05, .35), 2)); g.shadowColor = 'rgba(255,200,80,.9)'; g.shadowBlur = 30; text('₱96 / ARAW', 0, 0, 150, '#fff', 'Anton', 'center', 14); g.restore();
  stamp('HINDI MAHIRAP', CX, 1000, seg(t, mh - .15, mh + .1), -.12, '#ff2a3a', 140); };
// poverty: a Manila street, a jeep passing, people walking in profile; the 9.7% card, then "luma"
S.poverty = (t, u) => { const lu = wx('p2', 'luma'); cam(lerp(500, 580, sm(u, 0, 7)), 900, lerp(1.0, 1.06, sm(u, 0, 7)), 0, 0, t);
  const pan = (u * 18);
  dof(() => { sky(t, { haze: .3 }); g.save(); g.translate(-pan * .3, 0); g.globalAlpha = .7; g.drawImage(TEX.city, -600, 380, 2400, 800); g.restore(); }, 3);
  g.save(); g.translate(-pan * .6, 0); [[-200, 620, 300, '#9a7a5a'], [100, 560, 260, '#7a8a9a'], [360, 640, 280, '#a88a6a'], [640, 580, 260, '#8a6a7a'], [900, 620, 300, '#7a9a7a'], [1200, 600, 280, '#9a8a6a']].forEach(([x, top, w, col], i) => shanty(x, top, w, 1380, col, i, t)); wires(t, 420); g.restore();
  road(t, 1380, { puddles: 1 }); jeepney(lerp(1500, -500, ((t * .12) % 1)), 1560, .95, t, -1, 'BACLARAN');
  personSide(lerp(-100, 1180, (u * .07) % 1), 1720, 620, { t, ...PASSERS[0], walk: t * 5, dir: 1 }); personSide(lerp(1180, -100, ((u * .06) + .4) % 1), 1760, 640, { t, ...PASSERS[1], walk: t * 5 + 1, dir: -1 });
  sariSari(870, 1380, .42, t); person(300, 1980, 820, { t, ...ALING, eyes: 'open', sad: 1, turn: .4, lx: 1 });
  L(540, 300, 1500, C.warm, .8, .08); lightPass(dim.day);
  const k = back(seg(t, T('p1') + .1, T('p1') + .4), 1.6); if (k > 0) { reset(); g.save(); g.translate(CX, 470); g.scale(k, k); glass(-430, -170, 860, 340, 30, 'rgba(120,220,160,.8)', 4); text('9.7%', -200, -20, 130, '#7affb0', 'Anton', 'center', 10); text('MAHIRAP (2025)', -200, 90, 34, '#fff', 'Anton');
    const pts = [[60, -90], [150, -60], [240, -40], [330, 40]]; line(pts.slice(0, 1 + Math.floor(3 * sm(t, T('p1') + .3, T('p1') + 1.5))), 8, '#7affb0'); text('PSA', 200, 110, 26, '#cde', 'Anton'); g.restore(); }
  stamp('LUMANG SUKATAN?', CX, 820, seg(t, lu - .1, lu + .15), .08, '#ffb040', 64); };
// Korea: two sepia streets in 1960, two bars; then the bars swap as the colour comes back
S.korea = (t, u) => { const now = sm(t, T('k2') - .2, T('k2') + 1.2); cam(CX, 900, 1, 0, 0, t);
  for (const side of [0, 1]) { g.save(); g.beginPath(); g.rect(side ? 540 : -400, -400, 940, 2600); g.clip(); g.translate(side ? 270 : -270, 0);
    sky(t, { sepia: 1 - now, haze: .2 }); if (!side) { [[100, 700, 260, '#9a7a5a'], [380, 640, 300, '#8a7a6a']].forEach(([x, top, w, col], i) => shanty(x, top, w, 1380, mixHex(col, '#c8a878', 1 - now), i, t)); }
    else { for (let k = 0; k < 4; k++) { const hh = lerp(260, 900, now) * (1 - k * .12), x = 120 + k * 200; rr(x, 1380 - hh, 160, hh, 4); fs(mixHex('#8a7a6a', '#4a6a9a', now), 3); for (let r = 0; r < Math.floor(hh / 70); r++) for (let c = 0; c < 3; c++) { rr(x + 20 + c * 46, 1380 - hh + 30 + r * 70, 28, 36, 2); g.fillStyle = now > .5 && hash(k * 17 + r * 3 + c) > .4 ? '#ffe090' : '#3a3a40'; g.fill(); } } }
    road(t, 1380); personSide(lerp(-50, 800, (u * .08 + side * .3) % 1), 1760, 560, { t, ...(side ? { hood: ['#c8c0b0', '#9a9284', '#4a4438'], skin: SK.fair, hair: HB, hairStyle: 'parted' } : JUAN), walk: t * 5, dir: 1 });
    g.restore(); }
  line([[540, -400], [540, 2400]], 10, '#111'); g.fillStyle = `rgba(160,130,90,${.35 * (1 - now)})`; g.fillRect(-400, -400, 1900, 2600); lightPass(dim.day);
  reset(); text('PILIPINAS', 270, 300, 54, '#fff', 'Anton', 'center', 8); text('SOUTH KOREA', 810, 300, 54, '#fff', 'Anton', 'center', 8); text(now > .5 ? 'NGAYON' : '1960', CX, 190, 70, YEL, 'Anton', 'center', 8);
  const a = lerp(270, 3985, now), b = lerp(159, 36130, now), mx = Math.max(a, b), k = sm(t, T('k1') + .5, T('k1') + 1.4);
  for (const [i, v] of [[0, a], [1, b]]) { const bh = 520 * v / mx * k; rr(170 + i * 540, 1060 - bh, 200, bh, 10); fs(i ? '#4a8ad8' : '#f0c030', 4); text(now > .5 ? (i ? '$36K' : '$4K') : (i ? '$159' : '$270'), 270 + i * 540, 1020 - bh, 46, '#fff', 'Anton', 'center', 6); }
  text(now > .5 ? 'kita kada tao · 2024 (World Bank)' : 'kita kada tao (GDP per capita)', CX, 1110, 28, '#eee', 'Anton', 'center', 5); };
// reason 1: corruption: a ranking board sliding to 120, a cracked flood wall, people wading
S.corrupt = (t, u) => { const pi = wx('c2', 'pinakamababang'), fl = wx('c2', 'flood'); cam(CX, lerp(900, 960, sm(t, fl - .5, fl + 1)), lerp(1.0, 1.06, sm(u, 0, 7)), 0, 0, t);
  sky(t, { haze: .5, night: .3 }); const wl = lerp(1460, 1330, sm(t, fl - .5, fl + 1));
  rr(-100, 900, 1300, 520, 6); fs('#8a8a86', 5); g.save(); g.globalAlpha = .4; g.globalCompositeOperation = 'overlay'; g.drawImage(TEX.brick, -100, 900, 1300, 520); g.restore(); text('FLOOD CONTROL PROJECT', 540, 960, 48, '#3a3a3a', 'Anton');
  g.beginPath(); g.moveTo(480, 900); g.lineTo(520, 1040); g.lineTo(470, 1140); g.lineTo(560, 1260); g.lineTo(510, 1420); g.strokeStyle = '#1a1a1a'; g.lineWidth = 8; g.stroke();
  for (let k = 0; k < 8; k++) { const p = ((t * .9 + k / 8) % 1); curve([520, 1100], [560 + k * 20, 1150 + p * 100], [600 + k * 40, 1250 + p * 220], 10 - p * 6, `rgba(150,180,210,${.7 * (1 - p)})`); }
  for (let i = 0; i < 3; i++) personSide(lerp(-80, 1150, ((u * .05) + i * .33) % 1), wl + 300, 620, { t, ...PASSERS[i + 2], walk: t * 3 + i, dir: 1, arms: i === 1 ? 'carry' : 'swing' });
  g.fillStyle = lg(0, wl, 0, wl + 700, ['rgba(140,118,78,.88)', 'rgba(70,58,38,.97)']); g.fillRect(-400, wl, 1900, 1200); line([[-400, wl], [1500, wl]], 4, 'rgba(230,215,180,.6)');
  for (let i = 0; i < 26; i++) { const x = ((hash(i) * 1900 + t * 40 * (1 + hash(i + 2))) % 1900) - 400, y = wl + 20 + hash(i + 1) * 520; ell(x, y, 60 + hash(i + 4) * 60, 6 + hash(i) * 4); g.strokeStyle = 'rgba(235,220,185,.32)'; g.lineWidth = 3; g.stroke(); }
  for (let i = 0; i < 3; i++) { const x = lerp(-80, 1150, ((u * .05) + i * .33) % 1); for (let r = 0; r < 2; r++) { const p = (t * 1.2 + r * .5 + i) % 1; ell(x, wl + 6, 80 + p * 120, 10 + p * 12); g.strokeStyle = `rgba(240,230,200,${.5 * (1 - p)})`; g.lineWidth = 4; g.stroke(); } }
  for (let k = 0; k < 4; k++) { const x = -150 + k * 360; path([[x - 30, wl + 30], [x + 120, wl - 90 - 20 * hash(k)], [x + 270, wl + 30]]); g.closePath(); fs(['#8a8a8a', '#9a6a4a', '#7a8a9a'][k % 3], 4); }
  for (let k = 0; k < 6; k++) bill(((hash(k) * 1100 + t * 30) % 1100), wl + 30 + Math.sin(t * 2 + k) * 10, 90, '#7ab06a', '₱', Math.sin(t + k) * .4);
  for (let i = 0; i < 120; i++) { const x = (hash(i) * 1900 + t * 300) % 1900 - 400, y = (hash(i + 5) * 2300 + t * 1700) % 2300 - 300; line([[x, y], [x - 12, y + 60]], 2.5, 'rgba(200,215,235,.45)'); }
  lightPass('#5a5a6a'); const lt = (t * .37) % 1; if (lt < .03) { reset(); g.fillStyle = 'rgba(230,235,255,.35)'; g.fillRect(0, 0, W, H); }
  reset(); g.save(); g.translate(CX, 470); const r0 = Math.round(lerp(1, 120, sm(t, T('c1') + .4, T('c1') + 3))); glass(-420, -150, 840, 300, 30, 'rgba(255,60,80,.8)', 4); text(`#${r0}`, -150, 0, 150, '#ff5068', 'Anton', 'center', 10); text('/ 182', 120, 20, 70, '#fff', 'Anton', 'center', 6); text('CORRUPTION INDEX 2025', 0, 110, 32, '#fdd', 'Anton'); g.restore();
  if (t > pi - .1) stamp('PINAKAMABABA MULA 2012', CX, 760, seg(t, pi - .1, pi + .15), -.06, '#ff4050', 52); };
// reason 2: schools: a crowded classroom, turned faces, a confused kid; the PISA board
S.school = (t, u) => { const ls = wx('e2', 'labing'); cam(lerp(560, 500, sm(u, 0, 8)), 900, lerp(1.0, 1.08, sm(u, 0, 8)), 0, 0, t);
  g.fillStyle = lg(0, 0, 0, 1400, ['#c8d8b0', '#8a9a74']); g.fillRect(-400, -400, 1900, 1800); g.save(); g.globalAlpha = .3; g.globalCompositeOperation = 'overlay'; g.drawImage(TEX.wall, -400, -400, 1900, 1800); g.restore();
  for (let k = 0; k < 2; k++) { rr(-80 + k * 1000, 380, 160, 300, 6); g.fillStyle = '#9ac8e8'; g.fill(); g.strokeStyle = '#5a4a2a'; g.lineWidth = 12; g.strokeRect(-80 + k * 1000, 380, 160, 300); L(k * 1000, 530, 500, '255,250,230', .7, .1); }
  rr(150, 240, 780, 380, 10); fs('#2e4a3a', 12, '#5a4a2a'); g.font = '600 64px Caveat'; g.fillStyle = 'rgba(240,240,230,.9)'; g.textAlign = 'left'; g.fillText('3x + 7 = 22', 220, 340); g.fillText('x = ?', 220, 430); g.font = '600 40px Caveat'; g.fillText('Basahin ang talata...', 220, 520);
  for (let k = 0; k < 4; k++) { circ(200 + k * 230, 120, 40, '#3a3a40'); for (let j = 0; j < 3; j++) line([[200 + k * 230 + Math.cos(t * 9 + j * 2) * 34, 120 + Math.sin(t * 9 + j * 2) * 34], [200 + k * 230, 120]], 5, '#6a6a70'); }
  g.drawImage(TEX.floorFront, -410, 1300, 1900, 900);
  person(860, 1520, 780, { t, ...TEACH, eyes: 'open', arms: 'reach', turn: -.6, lx: -1 });
  for (let row = 0; row < 3; row++) for (let i = 0; i < 5; i++) { const x = 60 + i * 230 + (row % 2) * 70, y = 1500 + row * 190, h = 420 + row * 90, me = row === 2 && i === 2; if (me) continue;
    person(x, y, h, { t: t + i + row * 3, ...(i % 2 ? KID2 : KID), skin: [SK.fair, SK.tan, SK.morena, SK.kayu][(i + row) % 4], hairStyle: ['tousled', 'pigtails', 'buzz', 'curly', 'bangs'][(i * 3 + row) % 5], eyes: 'open', turn: (x < 540 ? .5 : -.5), tired: .3, lx: 1 }); rr(x - h * .24, y - h * .3, h * .48, h * .06, 4); fs('#8a6a3a', 2); }
  const scr = Math.sin(t * 6) * .5 + .5; person(560, 2080, 900, { t, ...KID, eyes: 'open', sad: 1, sweat: .7, turn: .2, tilt: Math.sin(t * 1.3) * .08, lx: 1 }); for (let k = 0; k < 3; k++) text('?', 470 + k * 90, 1100 - k * 30 - scr * 20, 70, '#fff', 'Anton', 'center', 6);
  L(540, 300, 1500, '255,250,230', .8, .08); lightPass('#8a907a');
  reset(); g.save(); g.translate(CX, 460); glass(-430, -130, 860, 260, 30, 'rgba(255,200,90,.8)', 4); text('PISA 2022', 0, -60, 40, '#ffd890', 'Anton'); text('#6 SA PINAKAMABABA', 0, 10, 72, '#fff', 'Anton', 'center', 8); text('math & reading · 81 bansa', 0, 80, 30, '#eee', 'Anton'); g.restore();
  if (t > ls - .2) { const k = sm(t, ls - .2, ls + .8); reset(); g.save(); g.translate(CX, 760); glass(-300, -90, 600, 180, 30, 'rgba(255,90,100,.8)', 4); g.beginPath(); g.moveTo(-200, 0); g.arc(-200, 0, 60, -Math.PI / 2, -Math.PI / 2 + TAU * .16 * k); g.closePath(); g.fillStyle = '#ff5068'; g.fill(); circ(-200, 0, 60, '#fff', 4); text('16%', 60, -20, 70, '#fff', 'Anton', 'center', 6); text('umabot sa minimum (math)', 60, 45, 26, '#eee', 'Anton'); g.restore(); } };
// reason 3: the airport: a mother walks to departures with her bag; her child reaches; the dollars fly home
S.ofw = (t, u) => { const kp = wx('o2', 'kapalit'); cam(lerp(600, 520, sm(u, 0, 8)), 900, lerp(1.05, 1.0, sm(u, 0, 8)), 0, 0, t);
  g.fillStyle = lg(0, 0, 0, 1400, ['#dfe6ea', '#a8b4bc']); g.fillRect(-400, -400, 1900, 1800);
  for (let k = 0; k < 5; k++) { rr(-200 + k * 320, 160, 280, 820, 4); g.fillStyle = 'rgba(160,200,230,.55)'; g.fill(); g.strokeStyle = '#6a7a84'; g.lineWidth = 10; g.strokeRect(-200 + k * 320, 160, 280, 820); }
  const px = ((t * 60) % 1800) - 400; g.save(); g.translate(px, 420); g.scale(.9, .9); rr(-200, -20, 400, 50, 25); fs('#f4f4f8', 3); path([[-40, 0], [60, -110], [100, -110], [40, 0]]); g.closePath(); fs('#e8e8f0', 3); rr(150, -50, 40, 50, 6); fs('#c0302a', 2); g.restore();
  rr(160, 1000, 760, 120, 10); fs('#2a3446', 5); text('DEPARTURES · ALIS', 540, 1062, 54, '#ffd040', 'Anton');
  g.drawImage(TEX.lino, -410, 1300, 1900, 900);
  const mw = sm(u, .5, 9); const mx = lerp(620, 1020, mw);
  personSide(mx, 1820, 860, { t, ...MOM, walk: mw > 0 && mw < 1 ? t * 4 : null, dir: 1, arms: 'carry' }); rr(mx + 60, 1660, 110, 160, 14); fs('#3a4a6a', 4); circ(mx + 75, 1820, 10, '#111'); circ(mx + 155, 1820, 10, '#111');
  person(300, 1960, 900, { t, ...TATAY, eyes: 'open', sad: 1, turn: .6, lx: 1 }); person(460, 2000, 600, { t, ...KID2, eyes: t > kp ? 'shut' : 'open', mouth: t > kp ? .4 : 0, sad: 1, arms: 'reach', turn: .7, lx: 1 }); if (t > kp) { const [hx, hy, r] = headOf(460, 2000, 600, .17); tears(hx, hy, r, t); }
  lightPass('#9aa4ac');
  const k = back(seg(t, T('o1') + .3, T('o1') + .6), 1.6); reset(); if (k > 0) { g.save(); g.translate(CX, 440); g.scale(k, k); glass(-430, -130, 860, 260, 30, 'rgba(120,220,160,.8)', 4); text('$35.6 BILYON', 0, -10, 110, '#7affb0', 'Anton', 'center', 10); text('PADALA NG OFW · REKORD 2025', 0, 80, 34, '#fff', 'Anton'); g.restore();
    for (let i = 0; i < 10; i++) { const p = ((t * .5 + i / 10) % 1); bill(lerp(1150, -100, p), 720 + Math.sin(p * 9 + i) * 40 - Math.sin(p * Math.PI) * 90, 80, '#7ab06a', '$', p * 6); } } };
// twist: three panels: a nurse walking a corridor, a seaman on deck, a builder high on a beam
S.twist = (t, u) => { const tm = wx('t1', 'tamad'), sip = wx('t2', 'pinakamasisipag'); cam(CX, 900, 1, 0, 0, t);
  const panel = (i, fn) => { const y0 = -70 + i * 645; g.save(); g.beginPath(); g.rect(-400, y0, 1900, 645); g.clip(); fn(y0); g.restore(); line([[-400, y0 + 645], [1500, y0 + 645]], 14, '#0a0a10'); };
  panel(0, (y0) => { g.fillStyle = lg(0, y0, 0, y0 + 620, ['#e8f0f4', '#b8c8d0']); g.fillRect(-400, y0, 1900, 620); for (let k = 0; k < 6; k++) { rr(-60 + k * 220, y0 + 80, 140, 300, 6); fs('#c8d8e0', 3); } rr(-400, y0 + 520, 1900, 100, 0); g.fillStyle = '#a8b8c0'; g.fill(); personSide(lerp(-50, 1150, (u * .09) % 1), y0 + 600, 480, { t, ...NURSE, walk: t * 5, dir: 1, arms: 'carry' }); text('NURSE · UK', 860, y0 + 60, 36, '#3a4a5a', 'Anton'); });
  panel(1, (y0) => { sky(t, { dusk: .3 }); g.fillStyle = '#2a5a8a'; g.fillRect(-400, y0 + 380, 1900, 300); for (let k = 0; k < 6; k++) line([[-400 + k * 300 + Math.sin(t + k) * 20, y0 + 420 + k * 20], [-300 + k * 300, y0 + 420 + k * 20]], 3, 'rgba(255,255,255,.4)'); rr(-400, y0 + 520, 1900, 100, 0); g.fillStyle = '#8a4a2a'; g.fill(); for (let k = 0; k < 8; k++) { rr(-200 + k * 180, y0 + 380, 160, 140, 4); fs(['#c84a3a', '#3a7ac8', '#e8b030', '#4ab06a'][k % 4], 3); } personSide(lerp(1150, -50, (u * .08) % 1), y0 + 600, 480, { t, ...SEAMAN, walk: t * 4.5, dir: -1 }); text('SEAMAN', 160, y0 + 60, 36, '#fff', 'Anton', 'center', 6); });
  panel(2, (y0) => { sky(t, { haze: .3 }); for (let k = 0; k < 5; k++) { rr(-100 + k * 260, y0 + 200 - k * 30, 200, 600, 4); fs('#9aa8b4', 3); } rr(-400, y0 + 470, 1900, 40, 4); fs('#d84a2a', 4); const hm = Math.max(0, Math.sin(t * 7)); rr(-400, y0 + 510, 1900, 140, 0); g.fillStyle = 'rgba(120,130,140,.6)'; g.fill(); for (let k = 0; k < 10; k++) line([[-300 + k * 180, y0 + 510], [-210 + k * 180, y0 + 645]], 6, '#d84a2a'); person(560, y0 + 470, 440, { t, ...BUILDER, arms: hm > .5 ? 'up' : 'out', eyes: 'open', sweat: .8, turn: -.3, lx: 1 }); text('CONSTRUCTION · DUBAI', 760, y0 + 60, 36, '#2a2a3a', 'Anton'); });
  lightPass('#9a9090');
  if (t > tm - .1 && t < sip - .2) { reset(); stamp('HINDI TAMAD', CX, 960, seg(t, tm - .1, tm + .15), -.08, '#7affb0', 90); }
  if (t > sip) { reset(); tag('NAGPAPAYAMAN NG IBANG BANSA', CX, 960, RED, C.red, back(seg(t, sip + .6, sip + .9), 2)); } };
S.cta = (t, u) => { cam(CX, 900, lerp(1.06, 1.0, sm(u, 0, 3)), 0, 0, t); sky(t, { dusk: .8, sun: [540, 900], sr: 90 }); g.save(); g.globalAlpha = .8; g.drawImage(TEX.city, -600, 600, 2400, 800); g.restore(); road(t, 1380); jeepney(lerp(1400, -400, (t * .1) % 1), 1560, .8, t, -1, 'CUBAO');
  person(540, 1960, 900, { t, ...JUAN, eyes: 'open', sad: 1, turn: .3, lx: 1, rim: 'rgba(255,200,140,.6)' }); lightPass('#a8806a'); bigCard(t, T('cta') + .1, TX.q1, TX.q2, YEL, 'rgba(255,170,80,1)'); };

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
