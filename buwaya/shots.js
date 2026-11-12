
// ---------- the story: event times come from words in the script, so the picture follows the narrator ----------
function T(id) { return LN[id].t0; } function E(id) { return LN[id].t1; }
const wx = (id, w) => wordT(id, w);
const mixHex = (a, b, u) => { const p = h => h[0] === '#' ? [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)) : h.match(/\d+/g).map(Number), A = p(a), B = p(b); u = clamp(u); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * u)).join(',')})`; };
const flick = t => .86 + .09 * Math.sin(t * 13) + .05 * Math.sin(t * 31 + 1);
const YOU = { hood: ['#4a6a9a', '#34507a', '#1c2c48'], legs: ['#3a3e4a', '#26282f', '#121318'], skin: ['#c48a64', '#9a6444', '#5a3624'], hair: HAIRC };
const KIDU = { hood: ['#f4f2ea', '#c8c6bc', '#7a786e'], legs: ['#2a3a6a', '#1c2850', '#0e1428'], skin: ['#c48a64', '#9a6444', '#5a3624'], hair: HAIRC };     // school uniform
const NANAY = { hood: ['#c87a8a', '#a05a6a', '#5a2a3a'], legs: ['#7a5a6a', '#5a4050', '#2e2028'], skin: ['#d0a080', '#a87656', '#62402a'], hair: ['#d8d4d0', '#a8a4a0', '#6a6662'], glasses: 1 };
const CROC = { croc: 1, outfit: 'shirt', hood: ['#4a4a58', '#2c2c36', '#15151b'], legs: ['#3a3a46', '#22222a', '#101016'], skin: ['#6a9a48', '#4a7a32', '#26441a'] };
const BARONG = { ...CROC, hood: ['#f4ead2', '#d8c8a4', '#8a7a5a'], legs: ['#2a2a32', '#18181e', '#0a0a0e'] };

const PH = await (await fetch('ph.json')).json();
// ---------- pieces ----------
function headOf(x, y, h) { return [x, y - h * .855, h * .14]; }
function bun(x, y, h, col = NANAY.hair[1]) { const [hx, hy, r] = headOf(x, y, h); circ(hx + r * .1, hy - r * 1.02, r * .38, col); circ(hx + r * .1, hy - r * 1.02, r * .38, 'rgba(0,0,0,.25)', r * .04); }
function nanay(x, y, h, o = {}) { person(x, y, h, { ...NANAY, ...o }); if (!o.back) bun(x, y, h); }
function tears(x, y, r, t, a = 1) { for (const sg of [-1, 1]) { const p = ((t * .5) + (sg > 0 ? .5 : 0)) % 1; g.save(); g.globalAlpha = a * (1 - p * .5); g.beginPath(); const tx = x + sg * r * .36, ty = y + r * .2 + p * r * .7; g.moveTo(tx, ty - r * .08); g.quadraticCurveTo(tx + r * .06, ty + r * .04, tx, ty + r * .07); g.quadraticCurveTo(tx - r * .06, ty + r * .04, tx, ty - r * .08); g.fillStyle = '#bfe6ff'; g.fill(); g.restore(); } }
function sky(t, o = {}) {
  const n = o.night || 0, d = o.dusk || 0; grad(mixHex(mixHex('#7ab0e0', '#e0784a', d), '#0a1028', n), mixHex(mixHex('#d8eaf4', '#f6b060', d), '#1c2448', n), -400, 1300);
  if (n > .5) for (let i = 0; i < 140; i++) circ(hash(i * 3.7) * W, hash(i * 5.1) * 1000 - 100, 1 + 1.5 * hash(i), `rgba(225,232,255,${.3 + .5 * hash(i + 1)})`);
  if (o.rain) for (let i = 0; i < 160; i++) { const x = (hash(i * 3.3) * 1500 - 200 + t * 120) % 1500 - 200, y = ((hash(i * 7.1) * 2400 + t * 1800) % 2400) - 400; line([[x, y], [x - 14, y + 60]], 2, 'rgba(200,220,255,.35)'); }
}
function rain(t, a = .35) { for (let i = 0; i < 220; i++) { const x = ((hash(i * 3.3) * 1500 + t * 120) % 1500) - 200, y = ((hash(i * 7.1) * 2600 + t * 1900) % 2600) - 400; line([[x, y], [x - 14, y + 64]], 2.2, `rgba(200,220,255,${a})`); } }
function room(t, o = {}) {
  const fl = o.floor || 1400;
  g.fillStyle = lg(0, 0, 0, 1400, [o.wall || '#d8c8a0', mixHex(o.wall || '#d8c8a0', '#2a2018', .5)]); g.fillRect(-400, -400, 1900, fl + 400);
  if (o.tex !== 0) { g.save(); g.globalAlpha = .35; g.globalCompositeOperation = 'overlay'; g.drawImage(TEX.wall, -400, -400, 1900, fl + 400); g.restore(); }
  if (o.win) { const [a, b, c, d] = o.win; g.save(); g.beginPath(); g.rect(a, b, c - a, d - b); g.clip(); (o.outside || (() => sky(t, { night: 1 })))(a, b, c, d); g.restore(); g.strokeStyle = '#3a2a1a'; g.lineWidth = 22; g.strokeRect(a, b, c - a, d - b); line([[(a + c) / 2, b], [(a + c) / 2, d]], 10, '#3a2a1a'); }
  g.drawImage(o.lino ? TEX.lino : TEX.floorFront, -410, fl, 1900, 1000); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(-400, fl, 1900, 14);
}
function coin(x, y, r, rot = 0) { g.save(); g.translate(x, y); g.scale(Math.max(.15, Math.abs(Math.cos(rot))), 1); circ(0, 0, r, lg(-r, -r, r, r, ['#fff0a0', '#e0b030', '#8a6010'])); circ(0, 0, r, '#5a3a08', r * .12); text('₱', 0, 2, r * 1.2, '#8a6010', 'Anton'); g.restore(); }
function bill(x, y, s, rot = 0, col = '#c8a07a') { g.save(); g.translate(x, y); g.rotate(rot); rr(-60 * s, -30 * s, 120 * s, 60 * s, 4 * s); fs(col, 2 * s, '#4a3a1a'); circ(0, 0, 16 * s, 'rgba(70,50,20,.35)'); text('500', 40 * s, -14 * s, 16 * s, '#4a3a1a', 'Anton'); g.restore(); }
function envelope(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); rr(-80 * s, -50 * s, 160 * s, 100 * s, 6 * s); fs('#f2ead6', 3 * s); path([[-80 * s, -50 * s], [0, 10 * s], [80 * s, -50 * s]]); g.strokeStyle = '#b8ac90'; g.lineWidth = 3 * s; g.stroke(); bill(10 * s, -46 * s, .9 * s, -.08); g.restore(); }
function riceSack(x, y, s) { g.save(); g.translate(x, y); g.beginPath(); g.moveTo(-70 * s, 0); g.quadraticCurveTo(-90 * s, -120 * s, -50 * s, -170 * s); g.lineTo(50 * s, -170 * s); g.quadraticCurveTo(90 * s, -120 * s, 70 * s, 0); g.closePath(); fs(lg(-70 * s, 0, 70 * s, 0, ['#d8ccb0', '#b8ac90', '#8a7e62']), 4); text('BIGAS', 0, -80 * s, 34 * s, '#7a2a2a', 'Anton'); text('5 KG', 0, -40 * s, 24 * s, '#7a2a2a', 'Anton'); g.restore(); }
// the crocodile's head, front view, sitting on a suit: a smug grin full of teeth, heavy-lidded eyes on top, a broad snout
function crocHead(x, y, r, o = {}) {
  const { lx = -1, rim = null, grin = 1, bite = 0, wink = 0, t = 0 } = o, sk = ['#7cae52', '#4f8034', '#24441a'], belly = ['#e8dca0', '#c8b878', '#7a6a3a'];
  const SK = () => { g.beginPath(); g.ellipse(x, y - r * .22, r * 1.05, r * .86, 0, 0, TAU); };
  SK(); g.fillStyle = rg(x + lx * r * .4, y - r * .6, r * .1, r * 1.4, sk); g.fill(); SK(); g.strokeStyle = OL; g.lineWidth = r * .055; g.stroke();
  for (let i = 0; i < 14; i++) { const a = Math.PI * (1.1 + .8 * hash(i * 3.3)), d = .35 + .5 * hash(i * 1.7); ell(x + Math.cos(a) * r * d, y - r * .22 + Math.sin(a) * r * d * .8, r * (.06 + .04 * hash(i)), r * (.05 + .03 * hash(i + 1)), a); g.fillStyle = 'rgba(20,50,10,.35)'; g.fill(); }
  // the snout (lower half): a broad rounded box toward the viewer, a pale jaw under it
  const jaw = bite * r * .35, my = y + r * .42;
  rr(x - r * .9, my - r * .05, r * 1.8, r * .62 + jaw, r * .32); fs(lg(0, my, 0, my + r * .6, belly), r * .05);
  if (bite > .05) { rr(x - r * .78, my + r * .05, r * 1.56, jaw + r * .2, r * .2); g.fillStyle = '#5a0a14'; g.fill(); }
  rr(x - r * .92, y - r * .25, r * 1.84, r * .72, r * .36); fs(lg(0, y - r * .25, 0, my + r * .4, [sk[0], sk[1]]), r * .055);
  for (const sg of [-1, 1]) { ell(x + sg * r * .2, y - r * .08, r * .07, r * .045); g.fillStyle = '#16260c'; g.fill(); circ(x + sg * r * .2, y - r * .18, r * .1, 'rgba(255,255,220,.12)'); }
  // the grin and the teeth along it
  const L0 = [x - r * .88, my + r * .02 - grin * r * .14], R0 = [x + r * .88, my + r * .02 - grin * r * .14], C0 = [x, my + r * .2 + grin * r * .06];
  g.beginPath(); g.moveTo(...L0); g.quadraticCurveTo(C0[0], C0[1], R0[0], R0[1]); g.strokeStyle = OL; g.lineWidth = r * .06; g.lineCap = 'round'; g.stroke();
  for (let k = 0; k < 11; k++) { const u = (k + .5) / 11, px = (1 - u) * (1 - u) * L0[0] + 2 * u * (1 - u) * C0[0] + u * u * R0[0], py = (1 - u) * (1 - u) * L0[1] + 2 * u * (1 - u) * C0[1] + u * u * R0[1], up = k % 2;
    path([[px - r * .055, py], [px + r * .055, py], [px, py + (up ? -r * .12 : r * .13)]]); g.closePath(); fs('#fbf6e8', r * .02); }
  // eyes on bumps: yellow, a slit pupil, a heavy lid (smug)
  for (const sg of [-1, 1]) { const ex = x + sg * r * .48, ey = y - r * .78;
    circ(ex, ey, r * .3, rg(ex + lx * r * .1, ey - r * .1, r * .02, r * .3, [sk[0], sk[1], sk[2]])); circ(ex, ey, r * .3, OL, r * .045);
    const shut = sg > 0 ? wink : 0; ell(ex, ey + r * .02, r * .2, r * .16 * (1 - shut)); g.fillStyle = rg(ex, ey, r * .02, r * .2, ['#fff2a0', '#e8b820', '#a87010']); g.fill();
    if (shut < .9) { ell(ex, ey + r * .02, r * .035, r * .14 * (1 - shut)); g.fillStyle = '#0a0806'; g.fill(); circ(ex - r * .06, ey - r * .03, r * .035, 'rgba(255,255,255,.85)'); }
    g.beginPath(); g.moveTo(ex - r * .24, ey - r * .02); g.quadraticCurveTo(ex, ey - r * .14 + shut * r * .14, ex + r * .24, ey - r * .02); g.lineTo(ex + r * .3, ey - r * .3); g.lineTo(ex - r * .3, ey - r * .3); g.closePath(); g.fillStyle = sk[1]; g.fill();
    g.beginPath(); g.moveTo(ex - r * .24, ey - r * .02); g.quadraticCurveTo(ex, ey - r * .14 + shut * r * .14, ex + r * .24, ey - r * .02); g.strokeStyle = OL; g.lineWidth = r * .05; g.stroke(); }
  if (rim) { g.save(); SK(); g.clip(); g.translate(lx * r * .06, 0); SK(); g.lineWidth = r * .1; g.strokeStyle = rim; g.globalAlpha = .7; g.stroke(); g.restore(); }
}
function croc(x, y, h, o = {}) { person(x, y, h, { ...CROC, ...o }); }
// the river: banks, water, the rope
function riverScene(t, o = {}) {
  sky(t, { dusk: .4 }); g.fillStyle = '#5a6a4a'; path([[-400, 900], [200, 760], [600, 820], [1500, 720], [1500, 1100], [-400, 1100]]); g.closePath(); g.fill();
  g.fillStyle = lg(0, 1000, 0, 1500, ['#3a6a7a', '#1a3a4a']); g.fillRect(-400, 1000, 1900, 600);
  for (let i = 0; i < 30; i++) { const y = 1030 + hash(i) * 500, x = ((hash(i * 3) * 1900 + t * (60 + 60 * hash(i))) % 1900) - 400; line([[x, y], [x + 80, y]], 3, 'rgba(200,230,240,.25)'); }
  g.fillStyle = '#6a5a3a'; path([[-400, 1000], [140, 1000], [260, 1900], [-400, 1900]]); g.closePath(); g.fill(); path([[1500, 1000], [940, 1000], [820, 1900], [1500, 1900]]); g.closePath(); g.fill();
  for (const [x, s] of [[60, 1], [1010, -1]]) { line([[x, 1000], [x, 760]], 18, '#4a3420'); }
  const sag = 140; g.beginPath(); g.moveTo(60, 790); g.quadraticCurveTo(540, 790 + sag * 2, 1010, 790); g.strokeStyle = '#c8b080'; g.lineWidth = 8; g.stroke();
  g.beginPath(); g.moveTo(60, 860); g.quadraticCurveTo(540, 860 + sag * 2, 1010, 860); g.strokeStyle = '#b8a070'; g.lineWidth = 6; g.stroke();
}
const ropeY = (x, top = 790) => { const u = (x - 60) / 950; return top + 4 * 140 * u * (1 - u); };
function tarp(x, y, s, k = 1) { if (k <= 0) return; g.save(); g.globalAlpha *= k; g.translate(x, y); g.scale(s, s); line([[-260, 0], [-260, 380]], 12, '#4a3420'); line([[260, 0], [260, 380]], 12, '#4a3420');
  rr(-300, -200, 600, 260, 8); fs('#f4f0e4', 4); g.fillStyle = '#1a4aa0'; g.fillRect(-300, -200, 600, 50); text('PROYEKTO NG INYONG LINGKOD', 0, -174, 30, '#fff', 'Anton');
  g.save(); g.translate(-170, 20); g.scale(.55, .55); crocHead(0, -40, 120, { grin: 1, lx: 1 }); g.restore();
  text('TULAY', 90, -100, 64, '#c0302a', 'Anton'); text('NG PAG-ASA', 90, -40, 40, '#1a4aa0', 'Anton'); text('2015', 90, 10, 30, '#555', 'Anton'); g.restore(); }

// ---------- shots ----------
const S = {}, dim = { warm: '#a8886a', room: '#9a8070', night: '#262c56', cold: '#5a6474', dusk: '#8a6a6a', green: '#3a4a3a' };
function sea(t) { grad('#12436a', '#061a30', -200, 2100); for (let i = 0; i < 26; i++) { const y = 120 + i * 70, x = ((t * 16 + i * 131) % 1400) - 160; line([[x, y], [x + 70, y]], 2, 'rgba(170,215,255,.12)'); } }
function poly(p) { g.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length; i++) g.lineTo(p[i][0], p[i][1]); g.closePath(); }
// hook: the Philippines at night; in the river mouths, yellow eyes; then the eyes move to Manila, to a lit palace
S.hook = (t, u) => { const z = lerp(1.0, 1.25, ss(seg(u, 0, 7))), mn = ss(seg(t, wx('h2', 'hindi') - .2, E('h2'))); cam(lerp(540, 600, mn), lerp(980, 800, mn), z, 0, 0, t);
  sea(t); g.beginPath(); for (const i of PH) poly(i.p); g.fillStyle = lg(0, 150, 0, 1850, ['#3e5a3a', '#2a3e28']); g.fill(); g.strokeStyle = 'rgba(244,236,208,.7)'; g.lineWidth = 2; g.stroke();
  const eyes = [[520, 760], [610, 980], [700, 1240], [820, 1420], [600, 1600], [430, 1300], [760, 860], [880, 1150]];
  eyes.forEach(([x, y], i) => { const k = ss(seg(u, .3 + i * .15, .7 + i * .15)) * (1 - mn); if (k <= 0) return; for (const sg of [-1, 1]) { glow(x + sg * 9, y, 30, '255,220,80', .6 * k); ell(x + sg * 9, y, 6, 4); g.fillStyle = `rgba(255,230,120,${k})`; g.fill(); } });
  const [mx, my] = [600, 810]; circ(mx, my, 10, '#fff'); circ(mx, my, 10, OL, 3); text('MAYNILA', mx + 18, my - 4, 30, '#fff', 'Anton', 'left', 6);
  if (mn > 0) for (let k = 0; k < 9; k++) { const a = k / 9 * TAU + t * .5, rr_ = 70 + 20 * Math.sin(t * 2 + k); for (const sg of [-1, 1]) { const ex = mx + Math.cos(a) * rr_ + sg * 8, ey = my + Math.sin(a) * rr_ * .6; glow(ex, ey, 30, '255,220,80', .7 * mn); ell(ex, ey, 6, 4); g.fillStyle = `rgba(255,230,120,${mn})`; g.fill(); } }
  L(mx, my, 400, '255,210,120', .8 * mn, .3 * mn); lightPass('#2a3a5a'); };
// the rope over the river; a tarpaulin where the bridge should be
S.bridge = (t, u) => { const lub = wx('c2', 'lubid'), tar = wx('c3', 'tarpaulin'); cam(CX, 900, lerp(1.0, 1.08, seg(u, 0, 10)), 0, 0, t);
  riverScene(t);
  const cross = ss(seg(t, lub - 1.2, tar + 1.5)), kx = lerp(140, 900, cross);
  if (t < lub - 1.2) person(lerp(-100, 120, seg(u, 0, 3)), 1000, 420, { t, ...KIDU, walk: t * 5, eyes: 'open', tired: .4, lx: 1 });
  else { const ky = ropeY(kx); person(kx, ky + 400, 420, { t, ...KIDU, arms: 'up', eyes: 'wide', sweat: 1, sad: 1, lx: 1, ground: 0 }); }
  rr(40, 1060, 50, 30, 6); fs('#c03030', 3);
  tarp(760, 520, .8, ss(seg(t, tar - .2, tar + .3)));
  L(900, 300, 1400, C.warm, .9, .12); lightPass(dim.dusk); };
// sixty children, one room, a roof with holes, rain on your notebook
S.classroom = (t, u) => { const but = wx('k1', 'butas'), um = wx('k1', 'umuulan'); cam(CX, lerp(900, 1050, ss(seg(t, um - .3, um + 1))), lerp(1.0, 1.4, ss(seg(t, um - .3, um + 1))), 0, 0, t);
  room(t, { wall: '#9aa08a', floor: 1300 }); rr(150, 300, 780, 360, 10); fs('#2e4a3a', 10, '#5a4a2a'); text('ARALING PANLIPUNAN', 540, 360, 44, 'rgba(240,240,230,.8)', 'Caveat');
  for (let k = 0; k < 4; k++) { const hx = 180 + k * 240; circ(hx, 120, 26, '#0a0a0e'); if (t > but - .2) for (let d = 0; d < 6; d++) { const p = ((t * 1.3 + d / 6 + k * .2) % 1); circ(hx + Math.sin(d) * 6, 140 + p * 1200, 5, 'rgba(180,210,255,.7)'); } }
  for (let row = 0; row < 4; row++) for (let i = 0; i < 6; i++) { const x = 70 + i * 190 + (row % 2) * 60, y = 1200 + row * 170, h = 380 + row * 70; if (row === 3 && i === 2) continue;
    person(x, y, h, { t: t + i + row, ...KIDU, hood: KIDU.hood, eyes: 'open', tired: .3, sad: row > 1 ? 1 : 0, lx: 1 }); rr(x - h * .22, y - h * .32, h * .44, h * .05, 4); fs('#7a5a3a', 2); }
  const me = [470, 1960, 900]; person(me[0], me[1], me[2], { t, ...KIDU, arms: 'lap', eyes: 'open', sad: 1, tired: .5, lookY: .6, lx: 1, rim: 'rgba(200,220,255,.4)' });
  rr(350, 1640, 260, 170, 6); fs('#f4f0e2', 3); for (let k = 0; k < 5; k++) line([[370, 1670 + k * 26], [590, 1670 + k * 26]], 2, '#8aa0d0');
  if (t > um - .3) for (let d = 0; d < 5; d++) { const p = ((t * 1.1 + d / 5) % 1); circ(430 + d * 30, 1620 + p * 80, 6, 'rgba(160,200,255,.8)'); ell(430 + d * 30, 1700 + d * 10, 26, 10); g.fillStyle = 'rgba(120,150,210,.35)'; g.fill(); }
  L(540, 200, 1400, '230,240,255', .7, .06); lightPass('#6a7068'); };
// your salary, the kaltas, and your peso flying out of the window to one house on the hill
S.salary = (t, u) => { const fly = ss(seg(t, wx('w3', 'lumilipad') - .3, E('w3'))); cam(CX, 900, lerp(1.0, 1.05, seg(u, 0, 9)), 0, 0, t);
  room(t, { wall: '#5a6278', win: [560, 260, 1020, 860], outside: (a, b, c, d) => { sky(t, { night: 1 }); g.fillStyle = '#1a2018'; path([[a, d], [a + 120, d - 200], [c - 200, d - 260], [c, d - 160], [c, d]]); g.closePath(); g.fill();
    rr(c - 230, d - 330, 170, 90, 6); fs('#3a3a2a'); for (let k = 0; k < 4; k++) { rr(c - 220 + k * 40, d - 310, 26, 30, 3); fs('#ffd860'); } L(c - 145, d - 290, 420, '255,210,100', 1, .5); } });
  rr(80, 1180, 700, 60, 8); fs('#6a5040', 4); g.fillStyle = '#4a382c'; g.fillRect(100, 1240, 40, 300); g.fillRect(720, 1240, 40, 300);
  person(330, 1820, 960, { t, ...YOU, arms: 'lap', eyes: 'open', tired: .7, sad: 1, lookY: .6, lx: 1 });
  // the payslip
  g.save(); g.translate(430, 1120); g.rotate(-.05); rr(-150, -110, 300, 220, 6); fs('#f6f2e4', 3); text('PAYSLIP', 0, -80, 30, '#2a2a3a', 'Anton');
  g.font = '500 22px sans-serif'; g.fillStyle = '#333'; g.textAlign = 'left'; g.fillText('Sahod  ₱18,000', -130, -40); g.fillStyle = '#c0302a'; g.fillText('Kaltas  -₱2,700', -130, -6); g.fillStyle = '#333'; g.fillText('Uuwi    ₱15,300', -130, 28); g.restore();
  for (let k = 0; k < 14; k++) { const p = clamp(fly * 1.4 - k * .03); if (p <= 0 || p >= 1) continue; const x = lerp(430, 880, p) + Math.sin(k * 2 + p * 6) * 30, y = lerp(1100, 560, p) - Math.sin(p * Math.PI) * 220; coin(x, y, lerp(22, 8, p), t * 6 + k); L(x, y, 60, '255,210,100', .8, .4); }
  L(540, 500, 1200, C.warm, .6, .08); lightPass('#4a4a60'); };
// the croc in his house: a barong, a grin, a table of money, the count
S.mansion = (t, u) => { cam(CX, lerp(900, 860, ss(seg(u, 0, 5))), lerp(1.0, 1.15, ss(seg(u, 0, 5))), 0, 0, t);
  room(t, { wall: '#6a2a2a' }); for (let k = 0; k < 3; k++) { line([[200 + k * 340, -400], [200 + k * 340, 120]], 4, '#c8a040'); for (let j = 0; j < 7; j++) circ(200 + k * 340 + Math.cos(j) * 50, 150 + Math.sin(j) * 20, 10, '#fff4c8'); L(200 + k * 340, 160, 700, C.warm, 1, .3); }
  rr(140, 300, 260, 340, 8); fs('#c8a040', 10, '#6a4a10'); g.save(); g.translate(270, 470); g.scale(.6, .6); crocHead(0, -10, 130, { grin: 1, lx: 1 }); g.restore();
  croc(560, 1700, 1100, { ...BARONG, t, arms: 'reach', grin: 1, wink: .5 + .5 * Math.sin(t * 2) * 0, lx: 1, rim: 'rgba(255,220,140,.6)' });
  rr(80, 1300, 920, 80, 10); fs('#5a2a14', 5); g.fillStyle = '#3a1a0a'; g.fillRect(120, 1380, 40, 400); g.fillRect(920, 1380, 40, 400);
  for (let k = 0; k < 7; k++) for (let j = 0; j < 4 + (k % 3); j++) bill(170 + k * 120, 1290 - j * 18, .9, (hash(k * 5 + j) - .5) * .2, k % 2 ? '#c8a07a' : '#9ac08a');
  const cnt = Math.floor(t * 4) % 6; bill(700, 1150 - cnt * 6, 1.1, -.3 + cnt * .1);
  L(560, 1100, 900, C.warm, .8, .15); lightPass(dim.warm); };
// the flood: billions for flood control; your house under water to the roof
S.flood = (t, u) => { const lub = wx('f2', 'lubog'), wl = lerp(1500, 980, ss(seg(t, lub - 1.2, lub + .8))); cam(CX, 900, lerp(1.05, 1.0, seg(u, 0, 6)), 0, 0, t);
  sky(t, { night: .6 }); for (const [x, w, hh] of [[60, 380, 520], [620, 420, 560]]) { g.fillStyle = '#c8b898'; g.fillRect(x, 1500 - hh, w, hh); path([[x - 30, 1500 - hh], [x + w / 2, 1500 - hh - 180], [x + w + 30, 1500 - hh]]); g.closePath(); g.fillStyle = '#5a3a2a'; g.fill(); rr(x + 60, 1500 - hh + 120, 110, 120, 4); fs('#2a2a34'); }
  g.save(); g.translate(540, 520); rr(-330, -150, 660, 260, 8); fs('#f4f0e4', 4); g.fillStyle = '#1a4aa0'; g.fillRect(-330, -150, 660, 56); text('FLOOD CONTROL PROJECT', 0, -122, 36, '#fff', 'Anton'); text('₱2,000,000,000', 0, -30, 80, '#c0302a', 'Anton'); text('PROYEKTO NG INYONG LINGKOD', 0, 50, 28, '#333', 'Anton'); g.restore(); line([[290, 630], [290, 1500]], 12, '#4a3420'); line([[790, 630], [790, 1500]], 12, '#4a3420');
  person(250, 1500 - 520 + 10, 420, { t, ...YOU, hood: ['#6a7a5a', '#4a5a3a', '#2a3a1a'], eyes: 'open', sad: 1, tired: .5, lx: 1 }); nanay(330, 1500 - 520 + 10, 400, { t, eyes: 'open', sad: 1, lx: 1 });
  g.fillStyle = 'rgba(70,60,40,.85)'; g.fillRect(-400, wl, 1900, 1200); for (let i = 0; i < 20; i++) { const x = ((hash(i) * 1900 + t * 40) % 1900) - 400; line([[x, wl + 10 + hash(i + 1) * 300], [x + 60, wl + 10 + hash(i + 1) * 300]], 3, 'rgba(220,200,160,.3)'); }
  line([[-400, wl], [1500, wl]], 4, 'rgba(230,220,190,.5)'); rain(t, .4); L(540, 400, 1200, '200,220,255', .6, .06); lightPass('#3a4458'); };
// the hospital: no bed; Nanay on a stretcher in the hallway; you with the receipt for her medicine
S.hospital = (t, u) => { const gam = wx('o3', 'gamot'); cam(lerp(560, 520, seg(u, 0, 8)), 900, lerp(1.0, 1.08, seg(u, 0, 8)), 0, 0, t);
  room(t, { wall: '#b8c8c4', lino: 1, floor: 1250 }); for (let k = 0; k < 3; k++) { rr(240 + k * 260, 60, 160, 18, 4); fs('#f2fbff'); L(320 + k * 260, 80, 600, '230,250,255', flick(t + k), .2); }
  for (let k = 0; k < 3; k++) { rr(-60 + k * 420, 600, 200, 600, 6); fs('#7a9a9a', 5); text(['ER', 'WARD 2', 'WARD 3'][k], 40 + k * 420, 560, 36, '#2a4a4a', 'Anton'); }
  text('PUNO NA', 860, 760, 40, '#c0302a', 'Anton', 'center', 6);
  for (const [x, y] of [[640, 1330], [760, 1360]]) person(x, y, 560, { t: t + x, hood: ['#9a9a9a', '#6a6a6a', '#3a3a3a'], skin: SKIN, eyes: 'open', tired: .8, lx: -1 });
  rr(160, 1200, 640, 70, 10); fs('#e8eef0', 5); g.fillStyle = '#8a9aa0'; g.fillRect(200, 1270, 18, 200); g.fillRect(740, 1270, 18, 200);
  g.save(); g.translate(310, 1150); g.rotate(-Math.PI / 2 + .15); face(0, 0, 100, { t, eyes: 'shut', sad: 1, tired: .6, skin: NANAY.skin, hair: NANAY.hair, glasses: 1, lx: 1 }); g.restore();
  g.beginPath(); g.moveTo(390, 1190); g.quadraticCurveTo(580, 1150, 800, 1180); g.lineTo(800, 1220); g.lineTo(390, 1220); g.closePath(); fs('#c8a0b0', 4);
  person(860, 2000, 900, { t, ...YOU, eyes: 'open', sad: 1, tired: .6, sweat: .6, arms: t > gam - .3 ? 'reach' : 'down', look: -.5, lx: 1 });
  if (t > gam - .3) { g.save(); g.translate(700, 1220); g.rotate(.1); rr(-70, -90, 140, 180, 4); fs('#fffef6', 2); text('RESIBO', 0, -66, 22, '#333', 'Anton'); g.font = '500 16px sans-serif'; g.fillStyle = '#333'; g.textAlign = 'center'; g.fillText('Gamot ......... ₱3,450', 0, -20); g.fillText('Swero ......... ₱1,200', 0, 6); g.fillStyle = '#c0302a'; g.fillText('TOTAL  ₱4,650', 0, 50); g.restore(); }
  lightPass(dim.cold); };
// election night: the croc at your door with rice and an envelope, grinning like a friend
S.election = (t, u) => { const lim = wx('e2', 'limang'), kai = wx('e3', 'kaibigan'); cam(CX, lerp(900, 840, ss(seg(t, kai - .5, kai + 1))), lerp(1.0, 1.15, ss(seg(t, kai - .5, kai + 1))), 0, 0, t);
  sky(t, { night: 1 }); g.fillStyle = '#c8b898'; g.fillRect(-100, 500, 760, 1000); path([[-160, 500], [280, 260], [720, 500]]); g.closePath(); g.fillStyle = '#5a3a2a'; g.fill();
  rr(80, 840, 260, 660, 6); fs('#4a3420', 5); rr(400, 700, 200, 200, 4); fs('#ffd890'); L(500, 800, 600, C.warm, .9, .25);
  for (let k = 0; k < 4; k++) { const x = 760 + k * 90; g.save(); g.translate(x, 380 + (k % 2) * 30); rr(-60, -90, 120, 170, 6); fs('#f4f0e4', 3); g.fillStyle = '#c0302a'; g.fillRect(-60, 40, 120, 40); text('IBOTO!', 0, 60, 24, '#fff', 'Anton'); g.save(); g.scale(.35, .35); crocHead(0, -50, 120, { grin: 1, lx: -1 }); g.restore(); g.restore(); }
  g.drawImage(TEX.floorFront, -410, 1500, 1900, 600);
  person(240, 1900, 1000, { t, ...YOU, eyes: t > lim ? 'wide' : 'open', sad: 1, arms: t > kai ? 'reach' : 'down', look: .6, lx: 1, rim: 'rgba(255,220,170,.4)' });
  croc(760, 1950, 1150, { ...BARONG, t, arms: 'out', grin: 1, lx: -1, rim: 'rgba(255,220,170,.5)' });
  riceSack(960, 1620, 1.1); const ek = ss(seg(t, lim - .2, lim + .3)); if (ek > 0) envelope(lerp(700, 470, ek), lerp(1350, 1300, ek), 1.3, -.1);
  L(240, 1300, 500, '160,190,255', .4, .05); lightPass('#3a3a5a'); };
// the twist: a long line of people feeding coins into the croc's open mouth
S.twist = (t, u) => { const pk = wx('t2', 'pinapakain'); cam(lerp(700, 540, ss(seg(t, pk - 1, pk + 1.5))), 900, lerp(1.25, 1.0, ss(seg(t, pk - 1, pk + 1.5))), 0, 0, t);
  grad('#14141c', '#06060a', -400, 2300); g.drawImage(TEX.floorFront, -410, 1500, 1900, 600);
  const bite = .5 + .5 * Math.abs(Math.sin(t * 3));
  croc(820, 1900, 1500, { ...BARONG, t, arms: 'out', grin: .4, bite, lx: -1, rim: 'rgba(255,90,90,.6)' });
  for (let k = 0; k < 6; k++) { const x = 520 - k * 150, h = 900 - k * 60; person(x, 1900 - k * 30, h, { t: t + k, ...YOU, hood: [YOU.hood, REDHOOD, GRNHOOD, HOODC, ['#8a7a6a', '#6a5a4a', '#3a2a1a'], KIDU.hood][k], back: 1, arms: k === 0 ? 'out' : 'down', lx: 1 }); }
  for (let c = 0; c < 6; c++) { const p = ((t * .9 + c / 6) % 1); coin(lerp(600, 800, p), lerp(1100, 680, p) - Math.sin(p * Math.PI) * 120, 18, t * 5 + c); }
  L(820, 700, 900, C.red, .7, .2); L(540, 200, 1500, '200,200,220', .4, .04); lightPass('#2a2030'); };
// the end: you push the envelope back; the croc's grin falls
S.end = (t, u) => { const kap = wx('z3', 'ikaw'), push = ss(seg(t, kap - .3, kap + .6)); cam(CX, 880, lerp(1.0, 1.1, seg(u, 0, 10)), 0, 0, t);
  sky(t, { night: 1 }); g.fillStyle = '#c8b898'; g.fillRect(-100, 500, 760, 1000); rr(400, 700, 200, 200, 4); fs('#ffd890'); g.drawImage(TEX.floorFront, -410, 1500, 1900, 600);
  const rem = Math.floor(seg(t, T('z2'), E('z2')) * 3.99);
  person(260, 1900, 1050, { t, ...YOU, eyes: 'open', sad: push > .5 ? 0 : 1, arms: 'reach', look: .5, lx: 1, rim: 'rgba(255,230,190,.6)' });
  croc(800, 1950, 1120, { ...BARONG, t, arms: 'out', grin: 1 - push * 1.4, lx: -1 });
  envelope(lerp(480, 640, push), 1300, 1.3, -.1 + .2 * push);
  L(260, 1200, 700, C.warm, .5 + .5 * push, .15 * push); lightPass('#4a4466');
  if (t > T('z2') && t < E('z2') + .3) { const memo = ['LUBID', 'BUBONG', 'HALLWAY']; for (let k = 0; k < Math.min(3, rem + 1); k++) { reset(); tag(memo[k], 230 + k * 310, 520, AMB, C.amb, back(seg(t, T('z2') + k * .9, T('z2') + k * .9 + .3), 2)); } } };
S.cta = (t, u) => { cam(CX, 900, 1.05, 0, 0, t); sky(t, { night: 1 }); g.drawImage(TEX.floorFront, -410, 1500, 1900, 600);
  envelope(540, 1150, 3, -.08); L(540, 1150, 900, C.warm, .7, .15); lightPass('#3a3a5a'); bigCard(t, T('cta') + .1, TX.q1, TX.q2, RED, 'rgba(255,49,80,1)'); };

// ---------- overlays ----------
function bigCard(t, t0, top, bottom, col = YEL, glowc = 'rgba(255,170,80,1)') {
  const k = back(seg(t, t0, t0 + .3), 1.7); if (k <= 0) return; reset(); g.save(); g.translate(CX, 360); g.scale(k, k);
  glass(-460, -150, 920, 300, 44, 'rgba(255,255,255,.65)', 4, 'rgba(255,255,255,.45)');
  g.font = '90px Anton'; const s1 = Math.min(1, 820 / g.measureText(top).width); g.save(); g.translate(0, -44); g.scale(s1, s1); g.shadowColor = glowc; g.shadowBlur = 24; text(top, 0, 0, 90, col, 'Anton', 'center', 10); g.restore();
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
  bloom(); vignette(.55);
  reset(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .07; g.drawImage(TEX.paper, 0, 0, W, H); reset();
  if (sh[2] === 'hook') title(t, 1);
  if (sh[2] !== 'cta') captions(t);
};
window.fontsReady = Promise.all([document.fonts.load('80px Anton'), document.fonts.load('600 40px Caveat')]).then(() => true);
