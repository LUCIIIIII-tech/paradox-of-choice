
// ---------- the story: event times come from words in the script, so the picture follows the narrator ----------
function T(id) { return LN[id].t0; } function E(id) { return LN[id].t1; }
const wx = (id, w) => wordT(id, w);
const mixHex = (a, b, u) => { const p = h => h[0] === '#' ? [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)) : h.match(/\d+/g).map(Number), A = p(a), B = p(b); u = clamp(u); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * u)).join(',')})`; };
const flick = t => .86 + .09 * Math.sin(t * 13) + .05 * Math.sin(t * 31 + 1);
const sm = (t, a, b) => ss(seg(t, a, b));
// ---------- the cast: every character has their own face, hair and build ----------
const SK = { fair: ['#f3d3b6', '#d5a385', '#93634e'], tan: ['#d8a882', '#b07a58', '#6a4430'], morena: ['#c48a64', '#9a6444', '#5a3624'], kayu: ['#a87048', '#7a4a2e', '#40241a'] };
const HB = ['#1a141c', '#2a2232', '#4c4364'], HBR = ['#3a2418', '#1e120a', '#6a4a30'], HG = ['#e0dcd4', '#b0aca4', '#6a6660'];
const KIDYOU = { hood: ['#e05a4a', '#b8402e', '#5a1e14'], legs: ['#2a3a6a', '#1c2850', '#0e1428'], skin: SK.morena, hair: HB, headK: .17, freckles: 1 };
const YOU = { hood: ['#3a5a4a', '#284234', '#121e18'], legs: ['#2a2a34', '#1a1a22', '#0a0a10'], skin: SK.morena, hair: HB, hairStyle: 'parted', beard: 'stubble', fw: 1.02 };
const COUSIN_A = { hood: ['#f08ab0', '#c86a8a', '#6a2a44'], legs: JEANC, skin: SK.tan, hair: HBR, headK: .17, hairStyle: 'pigtails', tie: '#ffd040', fh: 1.05 };
const COUSIN_B = { hood: ['#4a8ad8', '#2e64a8', '#143058'], legs: JEANC, skin: SK.kayu, hair: HB, headK: .17, hairStyle: 'buzz', fw: 1.08 };
const COUSIN_C = { hood: ['#f2c430', '#c89a20', '#6a5010'], legs: JEANC, skin: SK.fair, hair: HBR, headK: .18, hairStyle: 'curly', fw: .95 };
const MAMA = { hood: ['#c86a8a', '#a04a6a', '#4a1a30'], legs: ['#4a3a5a', '#2e243a', '#141018'], skin: SK.tan, hair: HB, hairStyle: 'long', longHair: 1, lips: '#c0405a', earrings: '#f0c040', fh: 1.06 };
const PAPA = { hood: ['#5a7a9a', '#3e5a78', '#1c2c3e'], legs: JEANC, skin: SK.morena, hair: HB, hairStyle: 'buzz', beard: 'mustache', fw: 1.1, browW: 1.3 };
const LOLA = { hood: ['#9a7ab8', '#7a5a98', '#3a2a58'], legs: ['#5a4a6a', '#3a2e48', '#1a1424'], skin: SK.tan, hair: HG, hairStyle: 'bun', wrinkles: 1, glasses: 1, lips: '#b05a6a', fh: .96 };
const LOLO = { hood: ['#e8e2d0', '#c0b8a4', '#6a6454'], legs: ['#4a4438', '#2e2a22', '#14120e'], skin: SK.morena, hair: HG, hairStyle: 'bald', wrinkles: 1, beard: 'mustache', beardC: '#d8d4cc', fw: 1.05 };
const TEACHER = { hood: ['#e8e4dc', '#bcb8b0', '#6a6660'], legs: ['#3a3a5a', '#24243a', '#101018'], skin: SK.fair, hair: HBR, hairStyle: 'ponytail', glasses: 1, lips: '#d05a6a', fh: 1.08, mole: [.4, .45] };
const ANAK = { hood: ['#ff8ac0', '#e06a9a', '#7a2a4a'], legs: JEANC, skin: SK.tan, hair: HB, headK: .18, hairStyle: 'bangs', fh: .98 };
const TITA = { hood: ['#4ab0b0', '#2e8a8a', '#144848'], skin: SK.tan, hair: HBR, hairStyle: 'long', longHair: 1, lips: '#c04a5a', earrings: '#ffffff' };
const TITO = { hood: ['#8a6a4a', '#6a4a30', '#2e2014'], skin: SK.kayu, hair: HB, hairStyle: 'spiky', beard: 'full', fw: 1.12 };
const CASHIER = { hood: ['#d83a3a', '#a82828', '#501010'], legs: JEANC, skin: SK.fair, hair: HB, hairStyle: 'bangs', lips: '#c84a5a', cap: ['#d83a3a', '#a82828', '#501010'] };
const CROWD = [{ hood: HOODC, skin: SK.fair, hair: HB, hairStyle: 'parted' }, { hood: REDHOOD, skin: SK.tan, hair: HBR, hairStyle: 'long', longHair: 1 }, { hood: GRNHOOD, skin: SK.kayu, hair: HB, hairStyle: 'buzz', beard: 'goatee' },
  { hood: ['#8a7a6a', '#6a5a4a', '#3a2a1a'], skin: SK.morena, hair: HG, hairStyle: 'bald', wrinkles: .7 }, { hood: ['#9a6ab8', '#7a4a98', '#3a2458'], skin: SK.fair, hair: HBR, hairStyle: 'ponytail' }, { hood: ['#e8b040', '#c08a20', '#5a4010'], skin: SK.tan, hair: HB, hairStyle: 'curly' }];

// ---------- pieces ----------
function headOf(x, y, h, k = .14) { return [x, y - h * .855, h * k]; }
function tears(x, y, r, t, a = 1) { for (const sg of [-1, 1]) { const p = ((t * .5) + (sg > 0 ? .5 : 0)) % 1; g.save(); g.globalAlpha = a * (1 - p * .5); g.beginPath(); const tx = x + sg * r * .36, ty = y + r * .2 + p * r * .7; g.moveTo(tx, ty - r * .08); g.quadraticCurveTo(tx + r * .06, ty + r * .04, tx, ty + r * .07); g.quadraticCurveTo(tx - r * .06, ty + r * .04, tx, ty - r * .08); g.fillStyle = '#bfe6ff'; g.fill(); g.restore(); } }
function sky(t, o = {}) { const n = o.night || 0, d = o.dawn || 0; grad(mixHex(mixHex('#7ab0e0', '#3a3a7a', d), '#0a1028', n), mixHex(mixHex('#d8eaf4', '#f0a070', d), '#1c2448', n), -400, 1300);
  if (n > .5) for (let i = 0; i < 140; i++) circ(hash(i * 3.7) * W, hash(i * 5.1) * 1000 - 100, 1 + 1.5 * hash(i), `rgba(225,232,255,${.3 + .5 * hash(i + 1)})`); }
function room(t, o = {}) { const fl = o.floor || 1400;
  g.fillStyle = lg(0, 0, 0, 1400, [o.wall || '#d8c8a0', mixHex(o.wall || '#d8c8a0', '#2a2018', .5)]); g.fillRect(-400, -400, 1900, fl + 400);
  if (o.tex !== 0) { g.save(); g.globalAlpha = .35; g.globalCompositeOperation = 'overlay'; g.drawImage(TEX.wall, -400, -400, 1900, fl + 400); g.restore(); }
  if (o.win) { const [a, b, c, d] = o.win; g.save(); g.beginPath(); g.rect(a, b, c - a, d - b); g.clip(); (o.outside || (() => sky(t, { night: 1 })))(a, b, c, d); g.restore(); g.strokeStyle = '#3a2a1a'; g.lineWidth = 22; g.strokeRect(a, b, c - a, d - b); line([[(a + c) / 2, b], [(a + c) / 2, d]], 10, '#3a2a1a'); }
  g.drawImage(o.lino ? TEX.lino : TEX.floorFront, -410, fl, 1900, 1000); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(-400, fl, 1900, 14); }
// a parol: a five-point star of papel de hapon on a bamboo frame, a tail of fringes, a bulb inside
function parol(x, y, s, t, lit = 1, cols = ['#ff4a4a', '#ffd040']) { g.save(); g.translate(x, y); g.rotate(.05 * Math.sin(t * .8 + x)); g.scale(s, s);
  for (let k = 0; k < 3; k++) { g.save(); g.translate(-40 + k * 40, 90); for (let j = 0; j < 6; j++) line([[0, 0], [Math.sin(t * 2 + j + k) * 6, 70 + j * 18]], 6, j % 2 ? cols[1] : cols[0]); g.restore(); }
  star(0, 0, 110, mixHex(cols[0], '#2a1a1a', 1 - lit), 5); star(0, 0, 72, mixHex(cols[1], '#2a2a1a', 1 - lit), 5); circ(0, 0, 30, lit ? '#fff4c8' : '#3a3a30');
  for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * TAU / 5; line([[0, 0], [Math.cos(a) * 110, Math.sin(a) * 110]], 4, '#8a6a3a'); }
  g.restore(); if (lit) { L(x, y, 420 * s, '255,200,120', .95 * lit * flick(t), .45 * lit); } }
function xmasLights(x0, x1, y, t, a = 1) { curve([x0, y], [(x0 + x1) / 2, y + 60], [x1, y], 3, '#1a1a1a'); for (let k = 0; k <= 16; k++) { const u = k / 16, x = lerp(x0, x1, u), yy = y + 60 * 4 * u * (1 - u) * .5 + 8, on = a * (.5 + .5 * Math.sin(t * 4 + k * 1.3)); const c = ['255,80,80', '80,255,120', '255,220,80', '90,160,255'][k % 4]; circ(x, yy, 9, `rgba(${c},${.35 + .65 * on})`); if (on > .6) L(x, yy, 70, c, on, .3); } }
function calendar(x, y, s, month, marks = 0, circled = null) { g.save(); g.translate(x, y); g.scale(s, s); rr(-180, -200, 360, 400, 12); fs('#f6f2e4', 5); rr(-180, -200, 360, 80, [12, 12, 0, 0]); fs('#c0302a'); text(month, 0, -158, 46, '#fff', 'Anton');
  for (let k = 0; k < 30; k++) { const cx = -150 + (k % 7) * 50, cy = -90 + Math.floor(k / 7) * 56; text(String(k + 1), cx, cy, 24, '#333', 'Anton'); if (k < marks) { line([[cx - 14, cy - 14], [cx + 14, cy + 14]], 5, '#2a6ad0'); line([[cx + 14, cy - 14], [cx - 14, cy + 14]], 5, '#2a6ad0'); } if (circled && circled.includes(k + 1)) { circ(cx, cy, 22, '#c0302a', 4); } } g.restore(); }
function table(x, y, w, col = '#8a5a3a') { rr(x - w / 2, y, w, 40, 8); fs(col, 4); g.fillStyle = mixHex(col, '#000000', .35); g.fillRect(x - w / 2 + 20, y + 40, 26, 300); g.fillRect(x + w / 2 - 46, y + 40, 26, 300); g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(x - w / 2, y, w, 8); }
function ham(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); ell(0, 10, 110, 30); fs('#e8e8e8', 3); ell(0, -20, 90, 54); fs(lg(-90, -60, 90, 30, ['#e88a6a', '#c05a3a', '#7a2a18']), 4); for (let k = 0; k < 5; k++) line([[-60 + k * 30, -60], [-40 + k * 30, 20]], 3, 'rgba(255,220,180,.5)'); circ(-30, -40, 6, '#ffd040'); g.restore(); }
function queso(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); circ(0, 0, 60, lg(-60, -60, 60, 60, ['#ff5a4a', '#c8201a', '#6a0a0a'])); circ(0, 0, 60, OL, 4); ell(-18, -24, 18, 10, -.5); g.fillStyle = 'rgba(255,255,255,.4)'; g.fill(); g.restore(); }
function spaghetti(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); ell(0, 10, 100, 30); fs('#f0f0f0', 3); ell(0, -4, 80, 26); g.fillStyle = '#e04a2a'; g.fill(); for (let k = 0; k < 6; k++) circ(-50 + k * 20, -8 + (k % 2) * 6, 7, '#c03a1a'); for (let k = 0; k < 5; k++) circ(-40 + k * 22, -12, 5, '#ff7aa0'); g.restore(); }
function fruitSalad(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); rr(-70, -40, 140, 60, 20); fs('#d8e8f0', 3); for (let k = 0; k < 10; k++) circ(-50 + (k % 5) * 25, -30 + Math.floor(k / 5) * 12, 9, ['#f0e0a0', '#ff6a6a', '#9ad06a', '#ffffff', '#f0b040'][k % 5]); g.restore(); }
function tree(x, y, s, t, lit = 1) { g.save(); g.translate(x, y); g.scale(s, s); rr(-24, -40, 48, 60, 4); fs('#6a4a2a', 3); for (let k = 0; k < 4; k++) { path([[0, -440 + k * 90], [-90 - k * 40, -200 + k * 50], [90 + k * 40, -200 + k * 50]]); g.closePath(); fs(lg(0, -440, 0, -50, ['#3a9a5a', '#1e5a32']), 4); }
  star(0, -450, 40, '#ffd040'); g.restore(); if (lit) { for (let k = 0; k < 22; k++) { const yy = y - (60 + hash(k) * 340) * s, ww = (40 + (y - yy) / s * .3) * s, xx = x + (hash(k * 3) - .5) * 2 * Math.max(10, (390 - (y - yy) / s) * .45) * s, on = .5 + .5 * Math.sin(t * 3 + k); const c = ['255,80,80', '255,220,80', '90,160,255', '120,255,140'][k % 4]; circ(xx, yy, 7 * s, `rgba(${c},${.4 + .6 * on})`); if (on > .7) L(xx, yy, 60, c, on * lit, .3); } L(x, y - 450 * s, 300 * s, '255,220,120', lit, .4); } }
function gift(x, y, s, col, rib, open = 0) { g.save(); g.translate(x, y); g.scale(s, s); rr(-70, -100, 140, 100, 6); fs(col, 4); g.fillStyle = rib; g.fillRect(-12, -100, 24, 100); g.save(); g.translate(0, -100 - 60 * open); g.rotate(-.5 * open); rr(-78, -26, 156, 30, 6); fs(mixHex(col, '#ffffff', .15), 4); g.fillStyle = rib; g.fillRect(-12, -26, 24, 30); ell(-20, -36, 22, 14, -.5); fs(rib, 3); ell(20, -36, 22, 14, .5); fs(rib, 3); g.restore(); g.restore(); if (open > .3) for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (hash(k) - .5) * 2, d = 60 + 140 * open; circ(x + Math.cos(a) * d * s, y - 120 * s + Math.sin(a) * d * s, 5, '#ffe080'); } }
function phoneCall(x, y, s, t, people) { g.save(); g.translate(x, y); g.scale(s, s); rr(-200, -150, 400, 300, 20); fs('#14161e', 6); const n = people.length; people.forEach((p, i) => { const cx = -100 + (i % 2) * 200, cy = -75 + Math.floor(i / 2) * 150; g.save(); g.beginPath(); g.rect(cx - 96, cy - 72, 192, 144); g.clip(); g.fillStyle = ['#3a4a6a', '#5a3a4a', '#3a5a4a', '#5a4a3a'][i]; g.fillRect(cx - 96, cy - 72, 192, 144); person(cx, cy + 260, 330, { t: t + i, ...p, eyes: 'open', smile: 1, mouth: .2 * Math.abs(Math.sin(t * 6 + i)), arms: i % 2 ? 'out' : 'down', lx: 1, ground: 0 }); g.restore(); g.strokeStyle = '#000'; g.lineWidth = 4; g.strokeRect(cx - 96, cy - 72, 192, 144); }); g.restore(); L(x, y, 500 * s, '160,200,255', .8, .2); }

// ---------- shots ----------
const S = {}, dim = { warm: '#a8886a', night: '#262c56', cold: '#5a6474', nightWarm: '#4a3a5a' };
// hook: you at night, the phone's glow; the parol in the window flickers and dies
S.hook = (t, u) => { cam(lerp(560, 520, sm(u, 0, 5)), lerp(940, 900, sm(u, 0, 5)), lerp(1.0, 1.12, sm(u, 0, 5)), 0, 0, t);
  room(t, { wall: '#3a4266', win: [600, 500, 1000, 1000] }); const dying = sm(t, wx('h2', 'wala') - .3, wx('h2', 'wala') + .5), lit = (1 - dying) * (Math.sin(t * 18) > -.2 ? 1 : .2);
  parol(800, 700, .95, t, lit); calendar(250, 760, .8, 'NOBYEMBRE');
  rr(-60, 1300, 1200, 400, 50); fs('#3a3a52', 6);
  person(540, 1880, 1000, { t, ...YOU, sit: 1, arms: 'phone', eyes: 'open', tired: .7, look: .4, lookY: .3, lx: 1, rim: 'rgba(160,190,255,.5)' });
  L(620, 1000, 520, '150,190,255', .95, .3); L(800, 700, 500, '255,200,120', .6 * (1 - dying), .2); lightPass('#3a4270');
  if (dying > .3) { reset(); tag('BAKIT HINDI MO RAMDAM?', 540, 560, RED, C.red, back(seg(t, wx('h2', 'wala'), wx('h2', 'wala') + .3), 2)); } };
// September: the kid crossing off days, lights already up
S.count = (t, u) => { cam(CX, 900, lerp(1.0, 1.08, sm(u, 0, 4)), 0, 0, t);
  room(t, { wall: '#e8c890' }); xmasLights(-60, 1140, 200, t); calendar(540, 600, 1.15, 'SETYEMBRE', Math.floor(3 + 20 * sm(u, .2, 4)));
  person(540, 1900, 820, { t, ...KIDYOU, eyes: 'wide', smile: 1, mouth: .3, arms: 'reach', lx: 1, rim: 'rgba(255,230,180,.5)' });
  L(540, 300, 1400, C.warm, .9, .12); lightPass(dim.warm); };
// school: making parols: bamboo, papel de hapon, glue; a teacher helping
S.parol = (t, u) => { cam(CX, 900, lerp(1.04, 1.0, sm(u, 0, 4)), 0, 0, t);
  room(t, { wall: '#c8d8b0' }); rr(150, 260, 780, 340, 10); fs('#2e4a3a', 10, '#5a4a2a'); text('Maligayang Pasko!', 540, 430, 64, 'rgba(240,240,230,.85)', 'Caveat');
  for (let k = 0; k < 4; k++) parol(140 + k * 270, 150, .45, t, .6, [['#ff4a4a', '#ffd040'], ['#4aa0ff', '#ffffff'], ['#4ad07a', '#ffd040'], ['#ff7ac0', '#ffffff']][k]);
  person(860, 1700, 980, { t, ...TEACHER, eyes: 'open', smile: 1, arms: 'reach', look: -.6, lx: -1 });
  table(420, 1360, 760, '#9a6a3a');
  person(250, 1760, 760, { t, ...COUSIN_A, eyes: 'open', smile: 1, lookY: .6, lx: 1 }); person(560, 1780, 780, { t, ...KIDYOU, eyes: 'open', smile: 1, mouth: .2, lookY: .6, arms: 'reach', lx: 1 });
  g.save(); g.translate(420, 1300); for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * TAU / 5; line([[0, 0], [Math.cos(a) * 120, Math.sin(a) * 60]], 8, '#c8a060'); } g.restore();
  for (let k = 0; k < 4; k++) { rr(200 + k * 70, 1330 - k * 4, 60, 40, 3); fs(['#ff5a5a', '#ffd040', '#4aa0ff', '#4ad07a'][k], 2); } rr(640, 1310, 40, 60, 8); fs('#f0f0f0', 3); text('GLUE', 660, 1340, 12, '#333', 'Anton');
  L(540, 200, 1500, C.warm, .9, .1); lightPass(dim.warm); };
// caroling: kids at a gate with tansan tambourines and a can drum; a lola hands out a five-peso coin
S.caroling = (t, u) => { const lim = wx('k3', 'limang'); cam(CX, 920, lerp(1.0, 1.08, sm(u, 0, 4)), 0, 0, t);
  sky(t, { night: 1 }); g.fillStyle = '#d8c8a0'; g.fillRect(-100, 400, 1300, 1000); path([[-160, 400], [540, 120], [1240, 400]]); g.closePath(); g.fillStyle = '#7a3a2a'; g.fill(); xmasLights(-100, 1200, 420, t);
  parol(780, 620, .8, t, 1); rr(380, 700, 300, 700, 6); fs('#5a3a22', 6); rr(400, 720, 260, 300, 4); g.fillStyle = '#ffd890'; g.fill(); L(530, 870, 600, C.warm, .95, .3);
  for (let k = 0; k < 12; k++) line([[-100 + k * 110, 1100], [-100 + k * 110, 1450]], 10, '#3a3a40'); line([[-100, 1100], [1200, 1100]], 10, '#3a3a40');
  g.drawImage(TEX.floorFront, -410, 1450, 1900, 600);
  person(840, 1440, 760, { t, ...LOLA, eyes: 'open', smile: 1, arms: t > lim - .3 ? 'reach' : 'down', look: -.6, lx: -1 });
  const kids = [[140, KIDYOU], [330, COUSIN_A], [520, COUSIN_B], [680, COUSIN_C]];
  kids.forEach(([x, p], i) => { const hop = Math.abs(Math.sin(t * 6 + i)) * 14; person(x, 1940 - hop, 700, { t: t + i, ...p, back: 1, arms: i === 2 ? 'up' : 'out', lx: 1, rim: 'rgba(255,220,150,.5)' }); });
  g.save(); g.translate(330, 1440); g.rotate(Math.sin(t * 12) * .2); circ(0, 0, 40, '#c8a050', 6); for (let k = 0; k < 6; k++) circ(Math.cos(k) * 40, Math.sin(k) * 40, 9, '#e0d0a0'); g.restore();
  if (t > lim - .2) { const p = sm(t, lim - .2, lim + .5); coin(lerp(780, 680, p), lerp(1100, 1250, p), 26, t * 6); L(lerp(780, 680, p), lerp(1100, 1250, p), 120, '255,220,120', 1, .5); }
  lightPass(dim.nightWarm); if (t > lim) { reset(); tag('₱5 LANG, MASAYA NA', 540, 560, YEL, C.amb, back(seg(t, lim, lim + .3), 2)); } };
function coin(x, y, r, rot = 0) { g.save(); g.translate(x, y); g.scale(Math.max(.15, Math.abs(Math.cos(rot))), 1); circ(0, 0, r, lg(-r, -r, r, r, ['#fff0a0', '#e0b030', '#8a6010'])); circ(0, 0, r, '#5a3a08', r * .12); g.restore(); }
// Noche Buena: the table, the whole family; the kid nodding off before twelve
S.noche = (t, u) => { cam(CX, 920, lerp(1.0, 1.1, sm(u, 0, 6)), 0, 0, t);
  room(t, { wall: '#d8b080', win: [700, 260, 1000, 640] }); xmasLights(-60, 1140, 180, t); tree(140, 1380, .9, t, 1);
  rr(820, 300, 120, 120, 60); fs('#f6f2e4', 6); g.save(); g.translate(880, 360); line([[0, 0], [0, -44]], 6, '#222'); g.rotate(-.1); line([[0, 0], [38, 0]], 5, '#222'); g.restore(); text('11:58', 880, 450, 24, '#c0302a', 'Anton');
  person(160, 1640, 820, { t, ...LOLO, eyes: 'open', smile: 1, lx: 1 }); person(370, 1600, 880, { t, ...PAPA, eyes: 'open', smile: 1, mouth: .2, lx: 1 }); person(690, 1600, 860, { t, ...MAMA, eyes: 'open', smile: 1, look: .5, lx: -1 }); person(900, 1640, 800, { t, ...LOLA, eyes: 'open', smile: 1, look: -.4, lx: -1 });
  table(540, 1360, 900, '#7a4a2a'); rr(90, 1336, 900, 30, 6); fs('#c0302a'); ham(300, 1330, .9); queso(520, 1300, .8); spaghetti(720, 1330, .9); fruitSalad(880, 1320, .9);
  const nod = Math.max(0, Math.sin(t * 2.2)) * .35; person(900, 2080, 700, { t, ...KIDYOU, sit: 1, arms: 'lap', eyes: nod > .2 ? 'shut' : 'open', tired: .5, slump: nod, lx: -1, rim: 'rgba(255,220,170,.5)' });
  L(540, 1100, 1100, C.warm, .95, .15); lightPass(dim.warm); };
// now: the office at night, the payday dates circled on the calendar
S.now = (t, u) => { cam(lerp(580, 520, sm(u, 0, 6)), 900, lerp(1.08, 1.0, sm(u, 0, 6)), 0, 0, t);
  g.fillStyle = '#1e2232'; g.fillRect(-400, -400, 1900, 2600); g.save(); g.beginPath(); g.rect(80, 160, 920, 620); g.clip(); sky(t, { night: 1 }); g.globalAlpha = .9; g.drawImage(TEX.city, -400, 260, 1800, 600); g.restore(); g.strokeStyle = '#0a0a12'; g.lineWidth = 22; g.strokeRect(80, 160, 920, 620);
  calendar(860, 1000, .6, 'DISYEMBRE', 0, [15, 30]);
  table(500, 1320, 900, '#3a3a44'); rr(250, 1040, 420, 280, 12); fs('#14161e', 6); rr(270, 1060, 380, 230, 6); g.fillStyle = '#4a6a9a'; g.fill(); for (let k = 0; k < 6; k++) line([[300, 1100 + k * 30], [600 - (k % 3) * 60, 1100 + k * 30]], 8, 'rgba(255,255,255,.4)');
  person(460, 1960, 1060, { t, ...YOU, eyes: 'open', tired: .8, sad: 1, look: .3, arms: 'down', lx: 1, rim: 'rgba(140,170,255,.5)' });
  L(460, 1150, 700, '150,180,255', .9, .25); lightPass(dim.night);
  if (t > wx('a2', 'sweldo') - .3) { reset(); tag('ARAW BAGO SWELDO', 540, 560, RED, C.red, back(seg(t, wx('a2', 'sweldo') - .3, wx('a2', 'sweldo')), 2)); } };
// the list: kuryente, renta, eight inaanak
S.bills = (t, u) => { cam(CX, 900, lerp(1.0, 1.06, sm(u, 0, 5)), 0, 0, t); room(t, { wall: '#5a6278' }); table(540, 1300, 1000, '#5a4436');
  g.save(); g.translate(540, 900); g.rotate(-.03); rr(-300, -420, 600, 840, 8); fs('#fbf8ee', 4); for (let k = 0; k < 16; k++) line([[-280, -360 + k * 50], [280, -360 + k * 50]], 2, 'rgba(120,150,210,.4)'); line([[-220, -420], [-220, 420]], 3, 'rgba(220,80,80,.5)');
  g.font = '600 52px Caveat'; g.fillStyle = '#2a2a5a'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('Listahan (Disyembre)', -200, -380);
  const items = [['Kuryente', '₱2,850'], ['Renta', '₱6,500'], ['Tubig', '₱480'], ['Inaanak x8', '₱4,000'], ['Noche Buena', '₱3,200']]; const n = Math.floor(sm(u, .2, 4) * items.length + .5);
  items.slice(0, n).forEach(([a, b], i) => { g.fillStyle = '#2a2a5a'; g.textAlign = 'left'; g.fillText(a, -200, -280 + i * 100); g.textAlign = 'right'; g.fillStyle = '#c0302a'; g.fillText(b, 270, -280 + i * 100); });
  if (n >= 5) { line([[-200, 230], [270, 230]], 4, '#2a2a5a'); g.textAlign = 'right'; g.fillStyle = '#c0302a'; g.font = '600 64px Caveat'; g.fillText('₱17,030', 270, 290); } g.restore();
  person(820, 2000, 860, { t, ...YOU, eyes: 'open', tired: .8, sad: 1, arms: 'rub', lx: -1 }); lightPass('#6a6a80'); };
// grocery: the ham and keso de bola, price tags first
S.grocery = (t, u) => { const pr = wx('a4', 'presyo'); cam(lerp(620, 540, sm(t, pr - .5, pr + 1)), lerp(900, 860, sm(t, pr - .5, pr + 1)), lerp(1.0, 1.25, sm(t, pr - .5, pr + 1)), 0, 0, t);
  room(t, { wall: '#e8ecee', lino: 1, floor: 1450 }); for (let k = 0; k < 3; k++) { rr(240 + k * 260, 60, 170, 18, 4); fs('#f2fbff'); L(325 + k * 260, 80, 500, '230,250,255', 1, .15); }
  for (let r = 0; r < 4; r++) { rr(-60, 380 + r * 260, 1200, 30, 4); fs('#c8ccd0', 3); for (let k = 0; k < 7; k++) { const x = 40 + k * 150; if (r === 2) { if (k % 2) ham(x, 610 + r * 260 - 260 + 20, .55); else queso(x, 340 + r * 260, .55); } else { rr(x - 50, 270 + r * 260, 100, 110, 6); fs(['#d84a3a', '#3a8ad8', '#f0c030', '#4ab06a', '#e0e0e0'][(k + r) % 5], 3); } rr(x - 40, 412 + r * 260, 80, 34, 4); fs('#fff8a0', 2); text(['₱899', '₱459', '₱1,099', '₱389', '₱549', '₱1,250', '₱299'][(k + r) % 7], x, 429 + r * 260, 20, '#c0302a', 'Anton'); } }
  person(600, 2000, 1000, { t, ...YOU, eyes: 'open', tired: .5, sad: t > pr ? 1 : 0, arms: 'reach', look: -.2, lookY: -.2, lx: 1 }); const [hx, hy] = headOf(600, 2000, 1000); queso(hx + 170, hy + 260, .7); rr(hx + 210, hy + 300, 110, 50, 6); fs('#fff8a0', 3); text('₱549', hx + 265, hy + 325, 30, '#c0302a', 'Anton');
  rr(820, 1500, 300, 200, 10); g.strokeStyle = '#8a8a90'; g.lineWidth = 8; g.stroke(); for (let k = 0; k < 5; k++) line([[830 + k * 60, 1500], [830 + k * 60, 1700]], 4, '#8a8a90'); circ(860, 1740, 24, '#222'); circ(1080, 1740, 24, '#222');
  person(120, 1700, 760, { t, ...CASHIER, eyes: 'open', smile: 1, lx: 1 }); lightPass('#8a9098'); };
// Noche Buena now: a smaller table, half the family on a phone screen
S.call = (t, u) => { cam(CX, 920, lerp(1.0, 1.06, sm(u, 0, 5)), 0, 0, t); room(t, { wall: '#c8a07a' }); tree(950, 1380, .55, t, .7);
  table(540, 1380, 760, '#7a4a2a'); spaghetti(400, 1360, .7); fruitSalad(640, 1350, .7);
  phoneCall(540, 760, 1.6, t, [TITA, TITO, LOLA, MAMA]);
  person(300, 1980, 900, { t, ...YOU, sit: 1, arms: 'lap', eyes: 'open', smile: 1, sad: 1, look: .3, lookY: -.4, lx: 1 }); person(800, 1980, 760, { t, ...PAPA, sit: 1, arms: 'lap', eyes: 'open', smile: 1, look: -.3, lookY: -.4, lx: -1 });
  lightPass(dim.warm); reset(); tag('VIDEO CALL NA LANG', 540, 300, AMB, C.amb, back(seg(t, wx('a5', 'video') - .2, wx('a5', 'video') + .1), 2)); };
// Simbang Gabi: the church at dawn; the day counter that stops
S.simbang = (t, u) => { const hin = wx('a6', 'hindi'); cam(CX, 900, lerp(1.0, 1.08, sm(u, 0, 6)), 0, 0, t);
  sky(t, { dawn: .8 }); g.fillStyle = '#e8dcc0'; path([[200, 1400], [200, 500], [540, 200], [880, 500], [880, 1400]]); g.closePath(); g.fill(); g.save(); g.globalAlpha = .4; g.globalCompositeOperation = 'overlay'; g.drawImage(TEX.brick, 200, 200, 680, 1200); g.restore();
  rr(460, 1000, 160, 400, 80); fs('#5a3a22', 6); circ(540, 600, 80, '#a8d0f0', 0); circ(540, 600, 80, OL, 6); line([[540, 180], [540, 80]], 10, '#3a3a40'); line([[500, 120], [580, 120]], 10, '#3a3a40'); L(540, 1100, 600, C.warm, .9, .3);
  for (let k = 0; k < 2; k++) parol(120 + k * 840, 700, .6, t, 1);
  g.drawImage(TEX.floorFront, -410, 1400, 1900, 700);
  CROWD.forEach((p, i) => person(80 + i * 190, 1700 - (i % 2) * 30, 640, { t: t + i, ...p, back: 1, lx: 1 }));
  const yawn = Math.max(0, Math.sin(t * 1.5)); person(540, 2040, 960, { t, ...YOU, eyes: yawn > .5 ? 'shut' : 'open', mouth: yawn * .7, tired: .9, lx: 1, rim: 'rgba(255,200,150,.5)' });
  lightPass('#7a6a7a');
  const d = Math.min(9, 1 + Math.floor(sm(u, .3, Math.max(1, hin - T('a6'))) * 4)); reset(); g.save(); g.translate(CX, 230); glass(-260, -80, 520, 160, 40, 'rgba(255,200,120,.8)', 4); text(`ARAW ${d} / 9`, 0, 0, 90, t > hin ? '#ff5068' : '#fff', 'Anton', 'center', 8); g.restore();
  if (t > hin) { reset(); g.save(); g.translate(CX, 230); g.rotate(-.1); g.globalAlpha = sm(t, hin, hin + .3); line([[-280, 40], [280, -40]], 14, '#ff3a4a'); g.restore(); } };
// the turn: you walk home; in a window, a parol lights up
S.turn = (t, u) => { const hin = wx('t2', 'hindi'), lit = sm(t, hin - .2, hin + .8); cam(CX, lerp(960, 900, sm(u, 0, 5)), lerp(1.12, 1.0, sm(u, 0, 5)), 0, 0, t);
  sky(t, { night: 1 }); g.fillStyle = '#c8b898'; g.fillRect(100, 500, 880, 900); path([[40, 500], [540, 220], [1040, 500]]); g.closePath(); g.fillStyle = '#5a3a2a'; g.fill();
  rr(380, 640, 320, 300, 6); g.fillStyle = mixHex('#2a2e3a', '#ffd890', lit); g.fill(); g.strokeStyle = '#3a2a1a'; g.lineWidth = 16; g.strokeRect(380, 640, 320, 300); parol(540, 720, .7, t, lit);
  g.drawImage(TEX.floorFront, -410, 1400, 1900, 700); person(540, 1960, 960, { t, ...YOU, back: 1, lx: 1, rim: `rgba(255,220,150,${.3 + .5 * lit})` }); L(540, 790, 900, C.warm, .9 * lit, .3 * lit); lightPass(mixHex('#262c56', '#5a4a5a', lit)); };
// the gift: a child opens your present; you behind, smiling, eyes wet
S.gift = (t, u) => { const dah = wx('t4', 'dahilan'), op = sm(u, .6, 1.6); cam(lerp(560, 600, sm(u, 0, 8)), lerp(940, 900, sm(u, 0, 8)), lerp(1.0, 1.1, sm(u, 0, 8)), 0, 0, t);
  room(t, { wall: '#d8a878' }); xmasLights(-60, 1140, 180, t); tree(860, 1400, 1.0, t, 1);
  person(300, 1560, 900, { t, ...YOU, eyes: t > dah ? 'shut' : 'open', smile: 1, sad: 1, lx: 1, rim: 'rgba(255,220,170,.6)' }); const [hx, hy, r] = headOf(300, 1560, 900); if (t > T('t4')) tears(hx, hy, r, t, .8);
  gift(640, 1780, 1.3, '#c0302a', '#ffd040', op); person(420, 1880, 700, { t, ...ANAK, eyes: op > .3 ? 'wide' : 'open', smile: 1, mouth: .45 * op, arms: op > .3 ? 'up' : 'reach', lx: 1, rim: 'rgba(255,220,150,.5)' });
  confettiBurst(t, T('t3') + .8 + .6, 640, 1560); L(640, 1600, 700, C.warm, .9 * op, .3 * op); L(540, 300, 1400, C.warm, .9, .1); lightPass(dim.warm); };
function confettiBurst(t, t0, x, y) { const p = t - t0; if (p < 0 || p > 2.5) return; for (let i = 0; i < 50; i++) { const a = -Math.PI / 2 + (hash(i) - .5) * 2.4, v = 500 + 500 * hash(i + 1); const px = x + Math.cos(a) * v * p, py = y + Math.sin(a) * v * p + 600 * p * p; g.save(); g.translate(px, py); g.rotate(t * 5 + i); g.globalAlpha = 1 - p / 2.5; g.fillStyle = ['#ff4a6a', '#ffd040', '#4ad0ff', '#7aff8a'][i % 4]; g.fillRect(-8, -4, 16, 8); g.restore(); } }
S.cta = (t, u) => { cam(CX, 900, lerp(1.08, 1.0, sm(u, 0, 3)), 0, 0, t); room(t, { wall: '#d8a878' }); xmasLights(-60, 1140, 180, t); tree(540, 1500, 1.1, t, 1); parol(180, 520, .6, t, 1); parol(900, 520, .6, t, 1, ['#4aa0ff', '#ffffff']);
  lightPass(dim.warm); bigCard(t, T('cta') + .1, TX.q1, TX.q2, YEL, 'rgba(255,170,80,1)'); };

// ---------- overlays ----------
function bigCard(t, t0, top, bottom, col = YEL, glowc = 'rgba(255,170,80,1)') {
  const k = back(seg(t, t0, t0 + .3), 1.7); if (k <= 0) return; reset(); g.save(); g.translate(CX, 360); g.scale(k, k);
  glass(-470, -150, 940, 300, 44, 'rgba(255,255,255,.65)', 4, 'rgba(255,255,255,.45)');
  g.font = '86px Anton'; const s1 = Math.min(1, 840 / g.measureText(top).width); g.save(); g.translate(0, -44); g.scale(s1, s1); g.shadowColor = glowc; g.shadowBlur = 24; text(top, 0, 0, 86, col, 'Anton', 'center', 10); g.restore();
  g.font = '64px Anton'; const s2 = Math.min(1, 820 / g.measureText(bottom).width); g.save(); g.translate(0, 66); g.scale(s2, s2); text(bottom, 0, 0, 64, '#fff', 'Anton', 'center', 8); g.restore(); g.restore();
}
function bloom() { reset(); g.globalCompositeOperation = 'screen'; g.globalAlpha = .24; g.filter = 'blur(16px)'; g.drawImage(cv, 0, 0); reset(); }
function vignette(a = .55) { reset(); g.fillStyle = rg(CX, H * .45, H * .22, H * .78, ['rgba(0,0,0,0)', `rgba(2,2,10,${a})`]); g.fillRect(0, 0, W, H); }
// a cast sheet to check that every face is different: index.html?fake=1&cast=1
S.castSheet = (t) => { cam(CX, 900, 1, 0, 0, t); grad('#d8c8b0', '#a89878', -400, 2300); const cast = [['BATA KA', KIDYOU], ['IKAW', YOU], ['PINSAN', COUSIN_A], ['PINSAN', COUSIN_B], ['PINSAN', COUSIN_C], ['MAMA', MAMA], ['PAPA', PAPA], ['LOLA', LOLA], ['LOLO', LOLO], ['TEACHER', TEACHER], ['ANAK', ANAK], ['TITA', TITA], ['TITO', TITO], ['CASHIER', CASHIER]];
  cast.forEach(([n, p], i) => { const x = 140 + (i % 4) * 270, y = 560 + Math.floor(i / 4) * 460; person(x, y, 420, { t, ...p, eyes: 'open', smile: 1, lx: 1 }); text(n, x, y + 40, 30, '#222', 'Anton'); }); };
const SHOTS = []; { const ls = TL.lines; for (let i = 0; i < ls.length; i++) {
  const end = i < ls.length - 1 ? ls[i + 1].t0 : TL.dur;
  if (i && ls[i].shot === ls[i - 1].shot) { SHOTS[SHOTS.length - 1][1] = end; continue; }
  SHOTS.push([i ? SHOTS[SHOTS.length - 1][1] : 0, end, ls[i].shot]); } }
const CAST = new URLSearchParams(location.search).get('cast');
window.renderAt = (t) => {
  reset(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); LIGHTS = [];
  if (CAST) { S.castSheet(t); LIGHTS = []; return; }
  const sh = SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1], u = t - sh[0];
  ZK = 1; S[sh[2]](t, u);
  bloom(); vignette(.55);
  reset(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .07; g.drawImage(TEX.paper, 0, 0, W, H); reset();
  const dip = Math.max(0, 1 - u / .22); if (sh[0] > 0 && dip > 0) { reset(); g.fillStyle = `rgba(0,0,0,${.55 * dip})`; g.fillRect(0, 0, W, H); }
  if (sh[2] === 'hook') title(t, 1);
  if (sh[2] !== 'cta') captions(t);
};
window.fontsReady = Promise.all([document.fonts.load('80px Anton'), document.fonts.load('600 40px Caveat')]).then(() => true);
