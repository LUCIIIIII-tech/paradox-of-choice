
// ---------- the story: event times come from words in the script, so the picture follows the narrator ----------
// Commentary on what news outlets reported from PBB Collab 3.0. Everyone is a generic character: no real faces, names only in captions.
function T(id) { return LN[id].t0; } function E(id) { return LN[id].t1; }
const wx = (id, w) => wordT(id, w);
const mixHex = (a, b, u) => { const p = h => h[0] === '#' ? [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)) : h.match(/\d+/g).map(Number), A = p(a), B = p(b); u = clamp(u); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * u)).join(',')})`; };
const flick = t => .86 + .09 * Math.sin(t * 13) + .05 * Math.sin(t * 31 + 1);
const sm = (t, a, b) => ss(seg(t, a, b));
const PRIMO = { hood: ['#e8b040', '#c08a20', '#5a4010'], legs: ['#2a3046', '#1a1e2e', '#0a0c14'], skin: ['#c48a64', '#9a6444', '#5a3624'], hair: HAIRC };
const MATES = [
  { hood: ['#3a3a4a', '#24242e', '#101016'], legs: JEANC, skin: SKIN, hair: HAIRC },
  { hood: ['#c84a5a', '#a0303e', '#501820'], legs: JEANC, skin: ['#e0b090', '#b88a6a', '#6a4a34'], hair: ['#3a2a20', '#1a120c', '#5a4434'] },
  { hood: ['#4a8ac8', '#2e64a0', '#14305a'], legs: JEANC, skin: SKIN, hair: HAIRC },
  { hood: ['#e8e4dc', '#bcb8b0', '#6a6660'], legs: ['#5a4a6a', '#3a2e48', '#1a1424'], skin: ['#e8c0a0', '#c09878', '#7a5a44'], hair: ['#2a1a14', '#140c08', '#4a3424'], longHair: 1 },
  { hood: ['#6ab07a', '#4a8a5a', '#24482e'], legs: JEANC, skin: ['#b88060', '#8a5a3e', '#4e3020'], hair: HAIRC },
  { hood: ['#9a6ab8', '#7a4a98', '#3a2458'], legs: JEANC, skin: ['#d8aa86', '#b08060', '#6a4430'], hair: ['#4a2a1a', '#2a160c', '#6a4434'], longHair: 1 },
];

// ---------- pieces ----------
function headOf(x, y, h) { return [x, y - h * .855, h * .14]; }
function tears(x, y, r, t, a = 1) { for (const sg of [-1, 1]) { const p = ((t * .5) + (sg > 0 ? .5 : 0)) % 1; g.save(); g.globalAlpha = a * (1 - p * .5); g.beginPath(); const tx = x + sg * r * .36, ty = y + r * .2 + p * r * .7; g.moveTo(tx, ty - r * .08); g.quadraticCurveTo(tx + r * .06, ty + r * .04, tx, ty + r * .07); g.quadraticCurveTo(tx - r * .06, ty + r * .04, tx, ty - r * .08); g.fillStyle = '#bfe6ff'; g.fill(); g.restore(); } }
function room(t, o = {}) {
  const fl = o.floor || 1400;
  g.fillStyle = lg(0, 0, 0, 1400, [o.wall || '#d8c8a0', mixHex(o.wall || '#d8c8a0', '#2a2018', .5)]); g.fillRect(-400, -400, 1900, fl + 400);
  if (o.tex !== 0) { g.save(); g.globalAlpha = .35; g.globalCompositeOperation = 'overlay'; g.drawImage(TEX.wall, -400, -400, 1900, fl + 400); g.restore(); }
  g.drawImage(o.lino ? TEX.lino : TEX.floorFront, -410, fl, 1900, 1000); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(-400, fl, 1900, 14);
}
function camDome(x, y, s, t, on = 1) {
  rr(x - 70 * s, y - 34 * s, 140 * s, 22 * s, 6 * s); fs('#22253a', 3 * s);
  g.beginPath(); g.ellipse(x, y - 12 * s, 66 * s, 58 * s, 0, 0, Math.PI); g.closePath(); fs(rg(x - 20 * s, y, 4, 70 * s, ['#3a3f5a', '#14161f']), 3 * s);
  circ(x, y + 14 * s, 26 * s, '#05060b'); circ(x, y + 14 * s, 26 * s, '#3a4570', 3 * s); circ(x - 7 * s, y + 7 * s, 7 * s, 'rgba(180,200,255,.5)');
  const b = on * (.75 + .25 * Math.sin(t * 6 + x)); circ(x + 42 * s, y - 2 * s, 7 * s, on ? `rgba(255,${40 + 30 * b},60,${.6 + .4 * b})` : '#3a1015'); if (on) L(x + 42 * s, y - 2 * s, 130 * s, C.red, .85 * b, .35 * b);
}
function sofa(x, y, w, col = '#6b2f2a') { rr(x - w / 2, y - 260, w, 170, 50); fs(lg(0, y - 260, 0, y - 90, [mixHex(col, '#ffffff', .12), col]), 6); rr(x - w / 2 - 30, y - 150, w + 60, 150, 40); fs(lg(0, y - 150, 0, y, [col, mixHex(col, '#000000', .4)]), 6); }
function plant(x, y, s) { rr(x - 50 * s, y - 120 * s, 100 * s, 120 * s, 14 * s); fs('#6a4a3a', 4); for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * .35; g.beginPath(); g.ellipse(x + Math.cos(a) * 90 * s, y - 120 * s + Math.sin(a) * 140 * s, 22 * s, 70 * s, a + Math.PI / 2, 0, TAU); fs(k % 2 ? '#2f6a3c' : '#245a30', 3); } }
function neon(x0, x1, y, col, rgb, t) { line([[x0, y], [x1, y]], 10, col); L((x0 + x1) / 2, y, (x1 - x0) * .9, rgb, .8 * flick(t), .25); }
function house(t, o = {}) {           // the lounge of the house: neon strips, cameras, a sofa, plants
  room(t, { wall: o.wall || '#3c4270', floor: 1400 });
  rr(160, 360, 760, 420, 20); fs('rgba(255,255,255,.04)', 4, 'rgba(255,255,255,.12)'); for (let k = 0; k < 5; k++) line([[200 + k * 170, 380], [200 + k * 170, 760]], 3, 'rgba(255,255,255,.06)');
  neon(-60, 1140, 160, '#7ae8ff', C.cyan, t); neon(-60, 1140, 1390, '#ff6ac8', C.mag, t + 1);
  camDome(130, 300, 1, t); camDome(950, 300, 1, t);
  if (o.sofa !== 0) sofa(540, 1400, 760, '#5a3a7a'); if (o.plant !== 0) { plant(60, 1420, 1.3); plant(1020, 1420, 1.3); }
}
function recFrame(t, a = 1) { if (a <= 0) return; reset(); g.globalAlpha = a; const m = 60, l = 90; g.strokeStyle = '#fff'; g.lineWidth = 6;
  for (const [x, y, sx, sy] of [[m, m + 120, 1, 1], [W - m, m + 120, -1, 1], [m, H - m - 260, 1, -1], [W - m, H - m - 260, -1, -1]]) { g.beginPath(); g.moveTo(x, y + sy * l); g.lineTo(x, y); g.lineTo(x + sx * l, y); g.stroke(); }
  if (Math.sin(t * 6) > -.3) circ(m + 40, m + 175, 14, '#ff3030'); text('REC', m + 100, m + 177, 40, '#fff', 'Anton', 'left', 6); g.globalAlpha = 1; }
function phone(x, y, s, fill) { g.save(); g.translate(x, y); g.scale(s, s); rr(-270, -540, 540, 1080, 60); fs('#0a0a0e', 8); rr(-245, -505, 490, 1010, 44); g.fillStyle = '#1a2230'; g.fill(); g.save(); rr(-245, -505, 490, 1010, 44); g.clip(); fill(); g.restore(); g.restore(); }
function bubble(x, y, w, user, msg, k, col = 'rgba(250,250,252,.96)') { if (k <= 0) return; g.save(); g.globalAlpha *= clamp(k * 2); g.translate(x, y + 30 * (1 - eo(k))); rr(0, 0, w, 96, 22); fs(col); g.font = '800 24px sans-serif'; g.fillStyle = '#4a4d68'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(user, 24, 28);
  g.font = '500 30px sans-serif'; g.fillStyle = '#111'; g.fillText(msg, 24, 66); g.restore(); }
function paper(x, y, s, rot, head = 'REKLAMO') { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); rr(-90, -120, 180, 240, 6); fs('#f6f2e4', 3); g.fillStyle = '#c0302a'; g.fillRect(-90, -120, 180, 36); text(head, 0, -101, 22, '#fff', 'Anton'); for (let k = 0; k < 6; k++) line([[-70, -60 + k * 28], [70 - (k % 3) * 30, -60 + k * 28]], 5, '#b8b4a6'); g.restore(); }
function bottle(x, y, s, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); rr(-26, -10, 52, 150, 16); fs(lg(-26, 0, 26, 0, ['#5aa0c8', '#9ad0f0', '#3a7aa8']), 4); rr(-12, -60, 24, 56, 6); fs('#7ab8e0', 4); rr(-14, -76, 28, 18, 4); fs('#e0e0e0', 3); rr(-26, 40, 52, 50, 4); g.fillStyle = 'rgba(255,255,255,.5)'; g.fill(); g.restore(); }
function confetti(t, t0, a = 1) { const p = t - t0; if (p < 0 || p > 3) return; for (let i = 0; i < 80; i++) { const x = hash(i * 3.1) * 1080, y = -100 + p * (300 + 400 * hash(i)) + Math.sin(t * 3 + i) * 20; g.save(); g.translate(x, y); g.rotate(t * 4 + i); g.globalAlpha = a * (1 - p / 3); g.fillStyle = ['#ff4a6a', '#ffd040', '#4ad0ff', '#7aff8a', '#ff8a3a'][i % 5]; g.fillRect(-8, -4, 16, 8); g.restore(); } }

// ---------- shots ----------
const S = {}, dim = { house: '#3a3466', warm: '#a8886a', night: '#262c56', cold: '#5a6474' };
// hook: a stack of complaints, 0 -> 100+; then "ay ito": the scene, framed like a camera feed
S.hook = (t, u) => { const ito = wx('h2', 'ito'), cut = sm(t, ito - .25, ito);
  if (cut < 1) { cam(CX, 900, lerp(1.0, 1.15, sm(u, 0, 3)), 0, 0, t); grad('#1a1420', '#08060c', -400, 2300);
    for (let i = 0; i < 18; i++) { const p = clamp((u - i * .1) / .5); if (p <= 0) continue; paper(200 + hash(i) * 680, lerp(-300, 900 + hash(i + 3) * 700, eo(p)), 1.6, (hash(i * 7) - .5) * .8); }
    L(540, 900, 1200, C.red, .5, .1); lightPass('#5a3040');
    const n = Math.round(100 * sm(u, .1, 1.4)); reset(); g.save(); g.translate(CX, 1000); g.scale(lerp(1.3, 1, sm(u, 0, .4)), lerp(1.3, 1, sm(u, 0, .4))); glass(-430, -170, 860, 340, 40, 'rgba(255,60,80,.8)', 5, 'rgba(255,60,80,.7)');
    g.shadowColor = 'rgba(255,60,80,.9)'; g.shadowBlur = 30; text(`${n}${n >= 100 ? '+' : ''}`, 0, -30, 190, '#fff', 'Anton', 'center', 12); g.shadowBlur = 0; text('REKLAMO SA MTRCB', 0, 110, 60, '#ff5068', 'Anton', 'center', 8); g.restore();
    if (cut > 0) { reset(); g.fillStyle = `rgba(255,255,255,${cut})`; g.fillRect(0, 0, W, H); } }
  else { punishScene(t, Math.max(0, t - ito) + 1.2, 1); recFrame(t, 1); const f = 1 - sm(t, ito, ito + .25); if (f > 0) { reset(); g.fillStyle = `rgba(255,255,255,${f})`; g.fillRect(0, 0, W, H); } } };
// the punishment scene (also used in the hook): a stool, the bottle, the laughter around
function punishScene(t, p, shake = 0) { const tilt = .5 + .25 * Math.sin(p * 9), push = sm(p, 0, 1.5);
  cam(lerp(560, 500, push), lerp(980, 880, push), lerp(1.05, 1.35, push), 0, shake * 2, t); house(t, { sofa: 0, wall: '#3a3a62' });
  for (let i = 0; i < 4; i++) { const x = [20, 190, 900, 1070][i], ph = Math.abs(Math.sin(t * 9 + i)); person(x, 1640 - (i % 2) * 40, 800, { t: t + i, ...MATES[i + 1], eyes: 'shut', smile: 1, mouth: .3 + .3 * ph, arms: i % 2 ? 'out' : 'down', lx: x < 540 ? 1 : -1 }); }
  rr(440, 1560, 220, 40, 8); fs('#6a4a3a', 4); g.fillStyle = '#4a3020'; g.fillRect(460, 1600, 20, 200); g.fillRect(620, 1600, 20, 200);
  person(550, 1800, 860, { t, ...PRIMO, sit: 1, arms: 'lap', eyes: 'shut', tired: .6, mouth: .35, lx: 1, rim: 'rgba(255,90,140,.5)' });
  person(860, 1900, 900, { t, ...MATES[0], back: 1, arms: 'reach', lx: -1 });
  const [hx, hy, r] = headOf(550, 1800 - 860 * .16 * 0 + 860 * .1, 860); bottle(hx + r * .6, hy + r * .1, 1.2, -1.9 + tilt);
  L(540, 1300, 900, C.mag, .5, .1); lightPass(dim.house);
  const dk = back(seg(p, .4, .7), 2); if (dk > 0) { reset(); g.save(); g.translate(CX, 560); g.scale(dk, dk); g.rotate(-.06); g.shadowColor = 'rgba(255,40,60,.9)'; g.shadowBlur = 30; text('"DOOKIE"?!', 0, 0, 140, '#ff4a5a', 'Anton', 'center', 14); g.restore(); }
}
// intro: the door opens, confetti, everyone claps; Primo waves
S.intro = (t, u) => { cam(CX, lerp(940, 880, sm(u, 0, 6)), lerp(1.0, 1.08, sm(u, 0, 6)), 0, 0, t); house(t, { sofa: 0 });
  const ib = wx('i2', 'iba'), dark = sm(t, ib - .3, ib + .8);
  rr(380, 520, 320, 880, 10); fs('#fff8e6', 12, '#2b2f45'); L(540, 900, 1100, C.warm, 1 - dark * .6, .3 * (1 - dark));
  for (let i = 0; i < 4; i++) { const x = [100, 260, 820, 980][i]; person(x, 1720 + (i % 2) * 30, 760, { t: t + i, ...MATES[i], eyes: 'open', smile: 1 - dark, sad: dark > .5 ? 0 : 0, arms: dark > .5 ? 'down' : 'out', look: x < 540 ? .6 : -.6, lx: x < 540 ? 1 : -1 }); }
  person(540, 1820, 980, { t, ...PRIMO, eyes: dark > .5 ? 'open' : 'shut', smile: 1 - dark, sad: dark > .5 ? 1 : 0, mouth: (1 - dark) * .3, arms: dark > .5 ? 'down' : 'up', lx: 1, rim: 'rgba(255,230,180,.6)' });
  confetti(t, T('i1') + .2, 1 - dark); lightPass(mixHex(dim.warm, dim.house, dark));
  if (t < ib - .2) { reset(); tag('PRIMO', 540, 560, YEL, C.amb, back(seg(t, T('i1') + .2, T('i1') + .5), 2)); } };
// the first talk: one housemate tells him he picks who he talks to; then Primo alone on the sofa
S.calix = (t, u) => { const nag = wx('c2', 'nag-iisa'), alone = sm(t, nag - .6, nag + .6); cam(lerp(560, 620, alone), lerp(900, 940, alone), lerp(1.0, 1.12, alone), 0, 0, t); house(t, {});
  if (alone < .5) { person(330, 1820, 1000, { t, ...MATES[2], eyes: 'open', arms: 'reach', sad: 1, look: .6, lx: 1 }); person(760, 1820, 1000, { t, ...PRIMO, eyes: 'open', sad: t > T('c2') ? 1 : 0, arms: t > T('c2') ? 'rub' : 'down', look: -.6, lx: -1 }); }
  else { for (let i = 0; i < 4; i++) { const x = 120 + i * 150; person(x, 1520, 560, { t: t + i, ...MATES[i], eyes: 'shut', smile: 1, mouth: .3 * Math.abs(Math.sin(t * 7 + i)), lx: 1 }); } L(330, 1100, 600, C.warm, .7, .15);
    person(860, 1900, 900, { t, ...PRIMO, sit: 1, arms: 'lap', eyes: 'open', sad: 1, tired: .5, lookY: .5, lx: -1 }); }
  lightPass(dim.house); };
// the joke that did not feel like one: the kitchen, a group laughing, Primo off to the side
S.mikee = (t, u) => { const bir = wx('m1', 'biro'); cam(CX, 900, lerp(1.0, 1.06, sm(u, 0, 5)), 0, 0, t);
  room(t, { wall: '#c8b490' }); rr(80, 1180, 920, 70, 8); fs('#8a7a6a', 4); g.fillStyle = '#6a5a4a'; g.fillRect(80, 1250, 920, 300); for (let k = 0; k < 5; k++) { rr(140 + k * 74, 470, 52, 90, 10); g.fillStyle = ['#c8a050', '#8ab060', '#d87a4a', '#c8c0a0', '#9a6a3a'][k]; g.fill(); } g.fillStyle = '#6a4a2a'; g.fillRect(120, 560, 400, 16);
  line([[540, -400], [540, 200]], 4, '#222'); ell(540, 230, 24, 32); g.fillStyle = '#fff4c8'; g.fill(); L(540, 260, 1400, C.warm, .9, .2);
  for (let i = 0; i < 3; i++) person(260 + i * 180, 1760, 860, { t: t + i, ...MATES[[3, 5, 1][i]], eyes: 'shut', smile: 1, mouth: .25 + .2 * Math.abs(Math.sin(t * 8 + i)), lx: 1 });
  person(880, 1880, 960, { t, ...PRIMO, eyes: 'open', smile: t > bir ? 1 : 0, sad: 1, look: -.7, lx: -1, rim: 'rgba(255,220,170,.4)' });
  lightPass(dim.warm);
  if (t > bir - .1) { reset(); tag('BIRO LANG DAW', 760, 560, AMB, C.amb, back(seg(t, bir - .1, bir + .25), 2)); } };
// the nomination board: six cards, his turns red
S.nomination = (t, u) => { cam(CX, 900, lerp(1.0, 1.08, sm(u, 0, 3)), 0, 0, t); grad('#1a1830', '#0a0a14', -400, 2300); L(540, 700, 1300, '120,140,255', .6, .1);
  const k = sm(t, wx('n1', 'na-nominate') - .1, wx('n1', 'na-nominate') + .4);
  for (let i = 0; i < 6; i++) { const x = 220 + (i % 3) * 320, y = 620 + Math.floor(i / 3) * 520, me = i === 4; g.save(); g.translate(x, y); rr(-130, -200, 260, 400, 20); fs(me ? mixHex('#2a2e4a', '#a01e2a', k) : '#2a2e4a', 5, me ? mixHex('#4a5080', '#ff4a5a', k) : '#4a5080');
    circ(0, -50, 80, me ? PRIMO.hood[1] : '#3a3e5a'); circ(0, -50, 80, OL, 4); path([[-90, 160], [-70, 60], [70, 60], [90, 160]]); g.closePath(); g.fillStyle = me ? PRIMO.hood[2] : '#30344e'; g.fill(); text(me ? 'PRIMO' : '?', 0, -50, me ? 44 : 90, '#fff', 'Anton', 'center', 6); g.restore(); }
  lightPass('#4a4a7a');
  if (k > 0) { reset(); g.save(); g.translate(540, 1140); g.rotate(-.12); g.scale(lerp(2.2, 1, eo(k)), lerp(2.2, 1, eo(k))); g.globalAlpha = k; rr(-260, -60, 520, 120, 12); g.strokeStyle = '#ff3a4a'; g.lineWidth = 12; g.stroke(); text('NOMINATED', 0, 4, 84, '#ff3a4a', 'Anton'); g.restore(); } };
S.punish = (t, u) => { const dk = wx('p2', 'dookie'); punishScene(t, Math.max(0, t - dk + .5)); recFrame(t, .6); };
// that night: he tells a friend, quietly
S.robbie = (t, u) => { cam(lerp(560, 600, sm(u, 0, 6)), lerp(900, 860, sm(u, 0, 6)), lerp(1.05, 1.2, sm(u, 0, 6)), 0, 0, t);
  room(t, { wall: '#2e3456' }); rr(-60, 1300, 1200, 400, 40); fs('#3a4060', 6); rr(60, 1180, 360, 160, 60); fs('#d8dcea', 5);
  camDome(900, 320, .9, t); L(900, 320, 600, C.red, .4, .1);
  person(400, 1960, 960, { t, ...MATES[2], sit: 1, arms: 'lap', eyes: 'open', sad: 1, look: .6, lx: 1 });
  person(720, 1960, 960, { t, ...PRIMO, sit: 1, arms: 'rub', eyes: 'shut', sad: 1, tired: .7, mouth: .12, lx: -1, rim: 'rgba(160,180,255,.5)' });
  const [hx, hy, r] = headOf(720, 1960 - 960 * .16 + 960 * .16, 960); tears(hx, hy + 960 * .1, r, t, .9);
  L(540, 700, 900, C.moon, .6, .06); lightPass('#3a3f6e'); };
// online: the phone floods; then the MTRCB card and the no-statement card
S.online = (t, u) => { const o2 = T('o2'), o3 = T('o3'); cam(CX, 900, 1, 0, 0, t); grad('#121420', '#06070c', -400, 2300);
  L(540, 980, 900, '160,200,255', .6, .1); lightPass('#5a5a7a'); reset(); glow(540, 980, 700, '120,160,255', .25);
  phone(540, 1000, 1.08, () => { const C_ = [['user_2231', 'bullying na yan 😡'], ['kuya.watcher', 'laro lang naman eh'], ['pinoyfan_88', 'dapat may aksyon ang PBB'], ['anon.tita', 'kawawa naman si Primo'], ['realtalk01', 'parusa lang yan, oa kayo'], ['m4rk_ph', 'MTRCB, kayo na bahala'], ['xy.rants', 'normal na sa PBB to?']];
    C_.forEach(([a, b], i) => bubble(i % 2 ? -215 : -235, -470 + i * 132, 450, a, b, seg(t, T('o1') + i * .3, T('o1') + i * .3 + .2), i === 1 || i === 4 ? 'rgba(220,235,255,.96)' : 'rgba(250,250,252,.96)')); });
  const k1 = back(seg(t, o2 - .1, o2 + .25), 2), k2 = back(seg(t, o3 - .1, o3 + .25), 2);
  if (k1 > 0) { reset(); g.save(); g.translate(CX, 470); g.scale(k1, k1); glass(-440, -110, 880, 220, 30, 'rgba(255,200,90,.8)', 4); text('MTRCB: SINUSURI', 0, -24, 72, YEL, 'Anton', 'center', 8); text('ang 100+ reklamo · hindi tinukoy ang eksena', 0, 54, 30, '#fff', 'Anton'); g.restore(); }
  if (k2 > 0) { reset(); g.save(); g.translate(CX, 740); g.scale(k2, k2); glass(-400, -80, 800, 160, 30, 'rgba(255,60,80,.8)', 4); text('PBB: WALA PANG PALIWANAG', 0, 4, 58, '#ff5068', 'Anton', 'center', 8); g.restore(); } };
// outside: a promise of 100,000 votes; phones lit in the dark
S.votes = (t, u) => { cam(CX, 900, lerp(1.0, 1.08, sm(u, 0, 5)), 0, 0, t); grad('#1a1430', '#08060e', -400, 2300);
  for (let i = 0; i < 9; i++) { const x = -40 + i * 140, y = 1900 - (i % 2) * 60; person(x, y, 760 + (i % 3) * 40, { t: t + i, ...MATES[i % 6], back: 1, arms: 'up', lx: 1 }); const [hx, hy] = headOf(x, y, 760); rr(x + 50, hy - 200, 40, 70, 6); fs('#bfe8ff', 3); L(x + 70, hy - 165, 200, C.cyan, .8, .3); }
  for (let i = 0; i < 16; i++) { const p = ((t * .4 + hash(i)) % 1); g.save(); g.globalAlpha = 1 - p; g.translate(100 + hash(i * 3) * 880, 1300 - p * 900); g.scale(.6 + .5 * hash(i), .6 + .5 * hash(i)); g.beginPath(); g.moveTo(0, 18); g.bezierCurveTo(-40, -10, -20, -44, 0, -20); g.bezierCurveTo(20, -44, 40, -10, 0, 18); g.fillStyle = '#ff5a7a'; g.fill(); g.restore(); }
  lightPass('#4a3a6a');
  const n = Math.round(100000 * sm(t, T('v1') + .3, wx('v1', 'boto') + .3)); reset(); g.save(); g.translate(CX, 620); glass(-440, -150, 880, 300, 40, 'rgba(255,90,140,.8)', 4); g.shadowColor = 'rgba(255,90,140,.9)'; g.shadowBlur = 26; text(n.toLocaleString('en-US'), 0, -20, 150, '#fff', 'Anton', 'center', 10); g.shadowBlur = 0; text('BOTO PARA SA KANYA', 0, 90, 50, '#ff8aa8', 'Anton', 'center', 6); g.restore(); };
// twist: him alone under the red light; the group laughing in the warm light far away
S.twist = (t, u) => { const pt = wx('t2', 'pagtulungan'); cam(lerp(700, 600, sm(u, 0, 5)), lerp(960, 900, sm(u, 0, 5)), lerp(1.25, 1.05, sm(u, 0, 5)), 0, 0, t); house(t, { plant: 0 });
  for (let i = 0; i < 5; i++) { const x = 120 + i * 140; person(x, 1600, 640, { t: t + i, ...MATES[i], eyes: 'shut', smile: 1, mouth: .3 * Math.abs(Math.sin(t * 7 + i)), lx: 1 }); } L(400, 1100, 800, C.warm, .9, .2);
  person(920, 1960, 940, { t, ...PRIMO, eyes: 'open', sad: 1, tired: .6, look: -.6, lookY: .3, lx: -1, rim: 'rgba(255,80,90,.6)' }); L(950, 300, 700, C.red, .8, .3);
  lightPass('#2a2448');
  if (t > pt - .2) { reset(); tag('PINAGTUTULUNGAN?', 540, 560, RED, C.red, back(seg(t, pt - .2, pt + .2), 2)); } };
S.cta = (t, u) => { cam(CX, 900, lerp(1.08, 1.0, sm(u, 0, 3)), 0, 0, t); house(t, {}); person(540, 1900, 960, { t, ...PRIMO, eyes: 'open', sad: 1, lx: 1 }); lightPass(dim.house); bigCard(t, T('cta') + .1, TX.q1, TX.q2, RED, 'rgba(255,49,80,1)'); };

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
  bloom(); vignette(.55);
  reset(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .07; g.drawImage(TEX.paper, 0, 0, W, H); reset();
  const dip = Math.max(0, 1 - u / .22); if (sh[0] > 0 && dip > 0) { reset(); g.fillStyle = `rgba(0,0,0,${.55 * dip})`; g.fillRect(0, 0, W, H); }
  if (sh[2] === 'hook') title(t, 1);
  if (sh[2] !== 'cta') captions(t);
};
window.fontsReady = Promise.all([document.fonts.load('80px Anton'), document.fonts.load('600 40px Caveat')]).then(() => true);
