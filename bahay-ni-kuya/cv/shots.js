
// ---------- the story: event times come from words in the script, so the picture follows the narrator ----------
function T(id) { return LN[id].t0; } function E(id) { return LN[id].t1; }
const wx = (id, w) => wordT(id, w);
const mixHex = (a, b, u) => { const p = h => h[0] === '#' ? [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)) : h.match(/\d+/g).map(Number), A = p(a), B = p(b); u = clamp(u); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * u)).join(',')})`; };
const flick = t => .86 + .09 * Math.sin(t * 13) + .05 * Math.sin(t * 31 + 1);
const YOU = { hood: ['#4a6a9a', '#34507a', '#1c2c48'], legs: ['#3a3e4a', '#26282f', '#121318'], skin: ['#c48a64', '#9a6444', '#5a3624'], hair: HAIRC };
const CREW = { ...YOU, hood: ['#d8484a', '#a8303a', '#5a1820'], cap: ['#e0504a', '#b0303a', '#5a1820'] };
const NANAY = { hood: ['#c87a8a', '#a05a6a', '#5a2a3a'], legs: ['#7a5a6a', '#5a4050', '#2e2028'], skin: ['#d0a080', '#a87656', '#62402a'], hair: ['#d8d4d0', '#a8a4a0', '#6a6662'], glasses: 1 };
const TATAY = { hood: ['#5a8a6a', '#3e6a4c', '#1e3a28'], legs: JEANC, skin: ['#b88060', '#8a5a3e', '#4e3020'], hair: ['#3a3a40', '#22222a', '#5a5a64'] };
const KID = { hood: ['#f2c430', '#c89a20', '#6a5010'], legs: JEANC, skin: ['#d0a080', '#a87656', '#62402a'], hair: HAIRC };
const CUST = { hood: ['#e08a3a', '#b0662a', '#5a3014'], legs: JEANC, skin: ['#d8aa86', '#b08060', '#6a4430'], hair: ['#2a2018', '#14100c', '#4a3a2a'] };

// ---------- pieces ----------
function headOf(x, y, h) { return [x, y - h * .855, h * .14]; }
function bun(x, y, h, col = NANAY.hair[1]) { const [hx, hy, r] = headOf(x, y, h); circ(hx + r * .1, hy - r * 1.02, r * .38, col); circ(hx + r * .1, hy - r * 1.02, r * .38, 'rgba(0,0,0,.25)', r * .04); }
function nanay(x, y, h, o = {}) { person(x, y, h, { ...NANAY, ...o }); if (!o.back) bun(x, y, h); }
function tears(x, y, r, t, a = 1) { for (const sg of [-1, 1]) { const p = ((t * .5) + (sg > 0 ? .5 : 0)) % 1; g.save(); g.globalAlpha = a * (1 - p * .5); g.beginPath(); const tx = x + sg * r * .36, ty = y + r * .2 + p * r * .7; g.moveTo(tx, ty - r * .08); g.quadraticCurveTo(tx + r * .06, ty + r * .04, tx, ty + r * .07); g.quadraticCurveTo(tx - r * .06, ty + r * .04, tx, ty - r * .08); g.fillStyle = '#bfe6ff'; g.fill(); g.restore();
  g.save(); g.globalAlpha = a * .5; line([[tx, y + r * .2], [tx, ty - r * .06]], r * .025, 'rgba(190,230,255,.7)'); g.restore(); } }
function sky(t, o = {}) {
  const n = o.night || 0; grad(mixHex('#7ab0e0', '#0a1028', n), mixHex('#d8eaf4', '#1c2448', n), -400, 1300);
  if (n > .5) for (let i = 0; i < 140; i++) circ(hash(i * 3.7) * W, hash(i * 5.1) * 1000 - 100, 1 + 1.5 * hash(i), `rgba(225,232,255,${.3 + .5 * hash(i + 1)})`);
}
function room(t, o = {}) {                      // a painted wall, an optional window, the wooden floor
  const fl = o.floor || 1400;
  g.fillStyle = lg(0, 0, 0, 1400, [o.wall || '#d8c8a0', mixHex(o.wall || '#d8c8a0', '#2a2018', .5)]); g.fillRect(-400, -400, 1900, fl + 400);
  if (o.tex !== 0) { g.save(); g.globalAlpha = .35; g.globalCompositeOperation = 'overlay'; g.drawImage(TEX.wall, -400, -400, 1900, fl + 400); g.restore(); }
  if (o.win) { const [a, b, c, d] = o.win; g.save(); g.beginPath(); g.rect(a, b, c - a, d - b); g.clip(); (o.outside || (() => sky(t, { night: 1 })))(a, b, c, d); g.restore(); g.strokeStyle = '#3a2a1a'; g.lineWidth = 22; g.strokeRect(a, b, c - a, d - b); line([[(a + c) / 2, b], [(a + c) / 2, d]], 10, '#3a2a1a'); }
  g.drawImage(TEX.floorFront, -410, fl, 1900, 1000); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(-400, fl, 1900, 14);
}
// a dome camera on the wall: on = its red light is lit
function camDome(x, y, s, t, on = 1) {
  rr(x - 70 * s, y - 34 * s, 140 * s, 22 * s, 6 * s); fs('#22253a', 3 * s);
  g.beginPath(); g.ellipse(x, y - 12 * s, 66 * s, 58 * s, 0, 0, Math.PI); g.closePath(); fs(rg(x - 20 * s, y, 4, 70 * s, ['#3a3f5a', '#14161f']), 3 * s);
  circ(x, y + 14 * s, 26 * s, '#05060b'); circ(x, y + 14 * s, 26 * s, '#3a4570', 3 * s); circ(x - 7 * s, y + 7 * s, 7 * s, 'rgba(180,200,255,.5)');
  const blink = on * (.75 + .25 * Math.sin(t * 6 + x));
  circ(x + 42 * s, y - 2 * s, 7 * s, on ? `rgba(255,${40 + 30 * blink},${60},${.6 + .4 * blink})` : '#3a1015');
  if (on) L(x + 42 * s, y - 2 * s, 130 * s, C.red, .85 * blink, .35 * blink);
}
// the hook's big camera eye: lids open with `open`, the pupil turns red with `red`
function eyeCam(t, open, red, x = 540, y = 760, R = 330) {
  circ(x, y, R + 40, rg(x - 80, y - 120, 20, R + 60, ['#3a4268', '#141830']));
  circ(x, y, R + 40, OL, 12);
  circ(x, y, R, '#0c0f1e');
  g.save(); g.beginPath(); g.ellipse(x, y, R - 10, (R - 10) * Math.max(.02, open), 0, 0, TAU); g.clip();
  const sp = t * .4;
  circ(x, y, R * .78, rg(x - R * .2, y - R * .25, 10, R * .8, ['#3b4a7a', '#121733', '#020208']));
  for (let k = 0; k < 6; k++) { const a = sp + k * TAU / 6; line([[x + Math.cos(a) * R * .25, y + Math.sin(a) * R * .25], [x + Math.cos(a + .5) * R * .7, y + Math.sin(a + .5) * R * .7]], 6, 'rgba(90,110,180,.35)'); }
  circ(x, y, R * .58, 'rgba(70,90,160,.6)', 4); circ(x, y, R * .4, '#04050c'); circ(x, y, R * .4, '#1d2650', 6);
  circ(x, y, R * .16 + R * .05 * red, `rgba(255,40,50,${.25 + .7 * red})`);
  ell(x - R * .3, y - R * .35, R * .2, R * .1, -.6); g.fillStyle = 'rgba(200,215,255,.3)'; g.fill(); circ(x + R * .22, y + R * .22, R * .05, 'rgba(200,215,255,.3)');
  g.restore();
  g.beginPath(); g.ellipse(x, y, R - 10, (R - 10) * Math.max(.02, open), 0, 0, TAU); g.strokeStyle = '#3a4680'; g.lineWidth = 8; g.stroke();
  if (red > 0) L(x, y, R * 1.6, C.red, .9 * red, .3 * red);
  // the REC light on the housing
  circ(x + R * .78, y - R * .78, 22, red > 0 ? '#ff3a3a' : '#3a0d10'); circ(x + R * .78, y - R * .78, 22, OL, 5);
  if (red > 0) L(x + R * .78, y - R * .78, 220, C.red, red, .5 * red);
}
function tvBox(x, y, w, h, fn, lit = 1) {
  rr(x - 14, y - 14, w + 28, h + 28, 14); fs('#0a0b12', 4); g.save(); rr(x, y, w, h, 6); g.clip(); fn(); g.fillStyle = lg(x, y, x + w, y + h, ['rgba(255,255,255,.14)', 'rgba(255,255,255,0)']); g.fillRect(x, y, w, h); g.restore();
  if (lit) L(x + w / 2, y + h / 2, Math.max(w, h) * 1.3, '170,200,255', .9 * lit, .18 * lit);
}
function stamp(s, x, y, k, rot, col = '#e8303a') { if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); const sc = lerp(2.6, 1, eo(k)); g.scale(sc, sc); g.globalAlpha *= clamp(k * 3);
  g.font = '70px Anton'; const w = g.measureText(s).width + 50; rr(-w / 2, -50, w, 100, 10); g.strokeStyle = col; g.lineWidth = 9; g.stroke(); text(s, 0, 4, 70, col, 'Anton'); g.restore(); }
function sofa(x, y, w, col = '#6b2f2a') { rr(x - w / 2, y - 260, w, 170, 50); fs(lg(0, y - 260, 0, y - 90, [mixHex(col, '#ffffff', .12), col]), 6); rr(x - w / 2 - 30, y - 150, w + 60, 150, 40); fs(lg(0, y - 150, 0, y, [col, mixHex(col, '#000000', .4)]), 6); }
function plant(x, y, s) { rr(x - 50 * s, y - 120 * s, 100 * s, 120 * s, 14 * s); fs('#6a4a3a', 4); for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * .35; g.beginPath(); g.ellipse(x + Math.cos(a) * 90 * s, y - 120 * s + Math.sin(a) * 140 * s, 22 * s, 70 * s, a + Math.PI / 2, 0, TAU); fs(k % 2 ? '#2f6a3c' : '#245a30', 3); } }
function neon(x0, x1, y, col, rgb, t) { line([[x0, y], [x1, y]], 10, col); L((x0 + x1) / 2, y, (x1 - x0) * .9, rgb, .8 * flick(t), .25); }
// the house of the show at night: a lounge, neon strips, cameras everywhere
function houseRoom(t, o = {}) {
  room(t, { wall: o.wall || '#3c4270', floor: 1400 });
  neon(-60, 1140, 160, '#7ae8ff', C.cyan, t); neon(-60, 1140, 1390, '#ff6ac8', C.mag, t + 1);
  for (const [x, y] of [[130, 300], [950, 300]]) camDome(x, y, 1, t, 1);
  if (o.sofa !== 0) sofa(540, 1400, 760, '#5a3a7a'); if (o.plant !== 0) { plant(60, 1420, 1.3); plant(1020, 1420, 1.3); }
}
// a bubble of hate in a phone
function bubble(x, y, w, user, msg, k) { if (k <= 0) return; g.save(); g.globalAlpha *= clamp(k * 2); g.translate(x, y + 30 * (1 - eo(k))); rr(0, 0, w, 96, 22); fs('rgba(250,250,252,.96)'); g.font = '800 24px sans-serif'; g.fillStyle = '#4a4d68'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(user, 24, 28);
  g.font = '500 32px sans-serif'; g.fillStyle = '#111'; g.fillText(msg, 24, 66); g.restore(); }

// ---------- shots ----------
const S = {}, dim = { warm: '#a8886a', room: '#9a8070', night: '#262c56', cold: '#5a6474', red: '#5c1c2c', house: '#3a3466', hosp: '#7a8a94' };
// hook: the house at night; a camera on the wall opens like an eye; you, small, looking up at it
S.hook = (t, u) => { const D = span('h1') + .5; cam(CX, 900, lerp(1.0, 1.12, ss(seg(u, 0, D))), 0, 0, t);
  houseRoom(t, { sofa: 0 }); const op = ss(seg(u, .3, 1.2)), red = ss(seg(u, 1.0, 1.3));
  eyeCam(t, op, red, 540, 780, 300);
  person(540, 1880, 760, { t, ...YOU, back: 1, lx: 1, rim: 'rgba(255,90,100,.55)' });
  L(540, 1500, 500, C.red, .5 * red, .1); lightPass(dim.house); };
// audition: the queue; five rejections stamped on your form; the sixth is the pass
S.audition = (t, u) => { const D = span('s1') + span('s2') + 1; cam(CX, 900, lerp(1.0, 1.06, seg(u, 0, D)), 0, 0, t);
  room(t, { wall: '#7a8098' }); rr(90, 330, 360, 100, 14); fs('#2a2e44', 6); text('AUDITION', 270, 382, 64, '#e9e6da', 'Anton');
  for (let i = 0; i < 5; i++) { g.save(); g.globalAlpha = .9; person(700 + i * 120, 1460 - i * 20, 560 - i * 30, { t: t + i, hood: [['#7a5a8a', '#5a3a6a', '#2a1a3a'], GRNHOOD, REDHOOD, ['#8a8a8a', '#5a5a5a', '#2a2a2a'], HOODC][i], skin: SKIN, eyes: 'open', lx: -1 }); g.restore(); }
  for (let k = 0; k < 4; k++) L(200 + k * 230, 120, 380, '230,240,255', .6, .06);
  const win = wx('s2', 'nakapasok'), rej = Math.min(5, Math.floor(seg(u, .5, .5 + 5 * .42) * 5 + (u > .5 ? 1 : 0)));
  const sadness = clamp(rej / 5), happy = ss(seg(t, win + .25, win + .6));
  person(330, 1900, 1050, { t, ...YOU, eyes: happy ? 'wide' : sadness > .3 ? 'open' : 'open', sad: happy ? 0 : sadness > .2 ? 1 : 0, tired: (1 - happy) * sadness * .5, smile: happy, mouth: happy ? .4 : 0, look: .4, arms: happy ? 'up' : 'down', lx: 1, rim: 'rgba(220,230,255,.5)' });
  const [hx, hy, r] = headOf(330, 1900, 1050); if (sadness > .5 && !happy) tears(hx, hy, r, t, sadness);
  rr(250, 1350, 160, 90, 10); fs('#f2efe6', 5); text('#451', 330, 1398, 54, '#0a0b12', 'Anton');
  lightPass('#6a6a7a');
  // the form, the stamps, the pass (drawn after the light pass so they read)
  reset(); g.save(); g.translate(790, 700); g.rotate(.04); rr(-200, -280, 400, 560, 12); fs('#ecebe4', 6); rr(-170, -250, 150, 180, 4); fs('#c9c7bd', 4); circ(-95, -190, 44, '#c48a64'); circ(-95, -190, 44, OL, 4);
  for (let k = 0; k < 7; k++) line([[-170 + (k < 3 ? 170 : 0), -230 + k * 60], [170, -230 + k * 60]], 8, '#b0ad9e');
  if (t < win - .5) for (let k = 0; k < rej; k++) stamp('HINDI PASADO', [-10, 20, -5, 10, 0][k], [100, -100, 190, -10, 20][k], seg(u, .5 + k * .42, .62 + k * .42), [-.25, .16, -.07, .3, -.38][k]);
  g.restore();
  const pk = back(seg(t, win - .2, win + .25), 2);
  if (pk > 0) { reset(); glow(790, 700, 520, '255,210,110', .55 * pk); g.save(); g.translate(790, 700); g.scale(pk, pk); g.rotate(-.06 * (1 - pk));
    rr(-220, -130, 440, 260, 26); fs(lg(-220, -130, 220, 130, ['#fff2b0', '#f3c14b', '#b5801c']), 7, '#5a3d06'); text('OFFICIAL', 0, -60, 44, '#5a3d06', 'Anton'); text('HOUSEMATE', 0, 20, 86, '#3d2900', 'Anton'); circ(0, 85, 10, '#3d2900'); g.restore(); }
  hud(t, happy ? 'TANGKA 6' : `TANGKA ${Math.max(1, rej)}`, ss(seg(u, .3, .6)), happy ? YEL : RED); };
// family: the sala, the TV shows you; Nanay cries with joy; on "Pero" the warmth drains
S.family = (t, u) => { const pero = wx('s3', 'pero'), cold = ss(seg(t, pero - .1, pero + 1.0)); cam(CX, lerp(900, 820, cold), lerp(1.0, 1.0 + .14 * cold, 1), 0, 0, t);
  room(t, { wall: '#c8a07a', win: [760, 330, 1020, 760] });
  for (const [x, y] of [[110, 420], [260, 470]]) { rr(x, y, 110, 140, 6); fs('#5a3a22', 6); rr(x + 12, y + 12, 86, 116, 3); fs('#a89078'); }
  tvBox(370, 380, 340, 230, () => { g.fillStyle = '#4a7dc4'; g.fillRect(370, 380, 340, 230); person(540, 640, 300, { t, ...YOU, eyes: 'open', smile: 1, lx: 1, ground: 0 }); g.fillStyle = '#d62b2b'; g.fillRect(370, 560, 340, 50); text('BAGONG HOUSEMATE!', 540, 586, 34, '#fff', 'Anton'); }, flick(t));
  sofa(540, 1560, 980, '#7a3a32');
  const jump = k => cold > .5 ? 0 : Math.max(0, Math.sin(t * 9 + k)) * 60;
  person(220, 1700 - jump(0) * .5, 900, { t, ...TATAY, eyes: cold > .5 ? 'open' : 'wide', smile: 1 - cold, mouth: (1 - cold) * .35, arms: cold > .5 ? 'down' : 'up', lx: 1 });
  nanay(540, 1720, 950, { t, eyes: cold > .5 ? 'open' : 'shut', smile: 1 - cold, sad: cold > .5 ? 1 : 0, mouth: (1 - cold) * .25, arms: cold > .5 ? 'lap' : 'reach', lx: 1, rim: 'rgba(255,220,170,.5)' });
  const [nx, ny, nr] = headOf(540, 1720, 950); tears(nx, ny, nr, t, 1);
  person(850, 1760 - jump(1), 700, { t, ...KID, eyes: 'wide', smile: 1 - cold, mouth: (1 - cold) * .4, arms: cold > .5 ? 'down' : 'up', lx: -1 });
  L(540, 500, 1400, C.warm, .9 * (1 - cold * .6), .12); lightPass(mixHex(dim.warm, '#2a3450', cold));
  if (cold) { reset(); g.globalCompositeOperation = 'saturation'; g.fillStyle = `rgba(110,120,140,${.5 * cold})`; g.fillRect(0, 0, W, H); reset(); } };
// reason 1: forty-seven cameras, everywhere; the bed, the mirror, the bathroom door
S.cams = (t, u) => { const D = span('r1') + span('s4') + .8; cam(CX, 900, lerp(1.0, 1.08, seg(u, 0, D)), 0, 0, t);
  houseRoom(t, {}); const c0 = .5, c1 = wx('r1', 'camera'), n = Math.round(47 * ss(seg(t, T('r1') + c0, c1 + .1)));
  for (let i = 0; i < n; i++) { const side = i % 4, v = hash(i * 9.1); let x, y; if (side === 0) { x = 80 + v * 920; y = 420 + hash(i + 3) * 80; } else if (side === 1) { x = 60 + hash(i + 5) * 140; y = 560 + v * 760; } else if (side === 2) { x = 880 + hash(i + 5) * 140; y = 560 + v * 760; } else { x = 80 + v * 920; y = 1180 + hash(i + 7) * 140; if (x > 360 && x < 720) x = x < 540 ? 300 : 780; }
    camDome(x, y, .55, t, 1); }
  const sh = ss(seg(t, c1 - .4, c1 + .2));
  person(540, 1880, 1000, { t, ...YOU, eyes: sh ? 'wide' : 'open', sweat: sh, sad: t > wx('s4', 'kama') ? 1 : 0, mouth: sh * .2, look: Math.sin(t * 2.2) * .8 * sh, arms: t > wx('s4', 'banyo') ? 'rub' : 'down', lx: 1, rim: 'rgba(255,90,140,.5)' });
  lightPass(dim.house);
  hud(t, String(n), ss(seg(u, .3, .6)), RED, 'CAMERA');
  [['KAMA', 'kama', 200], ['SALAMIN', 'salamin', 540], ['BANYO', 'banyo', 880]].forEach(([s, w, x]) => { const k = back(seg(t, wx('s4', w) - .05, wx('s4', w) + .3), 2); reset(); tag(s, x, 520, RED, C.red, k); }); };
// you cry under the blanket; the red light in the corner never sleeps
S.blanket = (t, u) => { const D = span('s5') + .6; cam(lerp(420, 340, ss(seg(u, 0, D))), lerp(960, 900, ss(seg(u, 0, D))), lerp(1.25, 1.6, ss(seg(u, 0, D))), 0, 0, t);
  room(t, { wall: '#3a4266', win: [700, 260, 1000, 640], floor: 1500 });
  rr(-60, 900, 1200, 700, 40); fs('#2a2f48', 6); rr(60, 760, 420, 220, 70); fs('#dfe3ee', 6);
  const nan = wx('s5', 'nanonood'), look = ss(seg(t, wx('s5', 'pero'), wx('s5', 'pero') + .3));
  face(330, 860, 150, { t, eyes: t > nan ? 'wide' : 'shut', sad: 1, tired: .7, mouth: .1, look: .9 * look, lookY: -.6 * look, lx: 1, rim: 'rgba(255,90,100,.6)', skin: YOU.skin, hair: YOU.hair });
  tears(330, 860, 150, t, 1);
  const sh = Math.sin(t * 20) * 4 + Math.sin(t * 13) * 2; g.beginPath(); g.moveTo(-60, 1060 + sh); g.quadraticCurveTo(500, 1000 + sh, 1140, 1020 + sh); g.lineTo(1140, 1700); g.lineTo(-60, 1700); g.closePath(); fs(lg(0, 900, 0, 1600, ['#4a5a94', '#1e2440']), 6);
  for (let k = 0; k < 4; k++) curve([60 + k * 260, 1100 + sh], [180 + k * 260, 1160 + sh], [260 + k * 260, 1110 + sh], 5, 'rgba(140,160,230,.45)');
  camDome(880, 360, .9, t, 1); L(330, 860, 520, C.red, .4 + .2 * Math.sin(t * 6), .12); L(850, 450, 900, C.moon, .6, .08);
  lightPass('#3a3f6e'); };
// reason 2: the edit makes you. A hundred kind days, one night of tears; the editor keeps only the tears
S.edit = (t, u) => { cam(CX, 900, lerp(1.0, 1.05, seg(u, 0, 10)), 0, 0, t);
  g.fillStyle = '#0e1018'; g.fillRect(-400, -400, 1900, 2600);
  const s6 = T('s6'), cry = wx('s7', 'umiyak'), cut = wx('s7', 'ipinalabas'), tul = wx('s6', 'tumulong');
  tvBox(90, 360, 900, 560, () => {
    if (t < tul) { g.fillStyle = lg(0, 360, 0, 920, ['#e8b878', '#9b6a3a']); g.fillRect(90, 360, 900, 560); rr(560, 760, 360, 34, 6); fs('#5a3a22'); ell(740, 740, 110, 26); fs('#2a2a30', 4); person(380, 960, 520, { t, ...YOU, eyes: 'open', smile: 1, arms: 'reach', look: .6, lx: 1, ground: 0 }); }
    else if (t < cry - .2) { g.fillStyle = lg(0, 360, 0, 920, ['#8fc2e8', '#5e9a5a']); g.fillRect(90, 360, 900, 560); person(340, 960, 500, { t, ...YOU, eyes: 'open', smile: 1, arms: 'out', lx: 1, ground: 0 }); person(730, 960, 500, { t, ...KID, hood: ['#9a6ab8', '#7a4a98', '#3a2a58'], eyes: 'open', smile: 1, look: -.6, lx: -1, ground: 0 }); rr(450, 780, 180, 110, 6); fs('#b88a52', 5); }
    else { g.fillStyle = lg(0, 360, 0, 920, ['#1a2244', '#0a0d1c']); g.fillRect(90, 360, 900, 560); person(540, 1020, 620, { t, ...YOU, eyes: 'shut', sad: 1, tired: .8, mouth: .15, arms: 'rub', lx: 1, ground: 0 }); const [hx, hy, r] = headOf(540, 1020, 620); tears(hx, hy, r, t);
      const ck = back(seg(t, cut + .1, cut + .4), 2); if (ck > 0) { g.save(); g.translate(540, 850); g.scale(ck, ck); g.fillStyle = '#d62b2b'; g.fillRect(-450, -55, 900, 110); text('DRAMA QUEEN?!', 0, 4, 76, '#fff', 'Anton'); g.restore(); } }
    rr(900, 380, 70, 34, 6); fs('#d62b2b'); text('REC', 935, 398, 24, '#fff', 'Anton'); }, 1);
  rr(-60, 1180, 1200, 900, 10); fs(lg(0, 1180, 0, 1900, ['#2a2620', '#120f0c']), 4); rr(240, 1300, 600, 150, 12); fs('#1a1c24', 4); for (let r = 0; r < 4; r++) for (let c = 0; c < 14; c++) { rr(260 + c * 41, 1316 + r * 32, 34, 26, 4); fs('#2c2f3a'); }
  rr(880, 1260, 90, 120, 14); fs('#c8b8a0', 4); L(560, 1380, 500, '170,200,255', .5, .05);
  rr(70, 970, 940, 150, 12); fs('#151827', 4, '#2a2f45');
  const n = 12; for (let i = 0; i < n; i++) { const x = 90 + i * 76, red = i === 7, del = red ? 0 : seg(t, cut - .5 + i * .07, cut - .38 + i * .07); if (del >= 1) continue;
    g.save(); g.translate(x + 33, 1045); g.scale(1, 1 - del); rr(-33, -50, 66, 100, 6); fs(red ? '#d62b2b' : '#2f9a5a', 3, red ? '#ffb3b3' : '#9be3b6'); g.restore(); }
  const ph = 96 + 860 * clamp(seg(t, s6, cut)); line([[ph, 985], [ph, 1105]], 5, '#fff');
  lightPass('#3a3f5a');
  const day = Math.max(1, Math.round(100 * ss(seg(t, s6, cry - .3)))); if (t < cry - .2) hud(t, `ARAW ${day}`, ss(seg(u, .3, .6)), YEL); };
// reason 3: inside you dance for the task; outside, Nanay in a hospital bed, a phone that rings and rings
S.hospital = (t, u) => { cam(CX, 900, 1, 0, 0, t);
  const baw = wx('s9', 'bawal'), osp = wx('s8', 'ospital'), lock = back(seg(t, baw - .1, baw + .2), 2);
  g.save(); g.beginPath(); g.rect(-400, -400, 1900, 1120); g.clip();
  g.fillStyle = '#1b1036'; g.fillRect(-400, -400, 1900, 1200); for (let k = 0; k < 3; k++) { const x = 540 + Math.sin(t * 2 + k * 2) * 420; L(x, 200, 600, [C.mag, C.cyan, C.pur][k], .9, .35); }
  g.drawImage(TEX.floorFront, -410, 620, 1900, 500);
  const db = Math.abs(Math.sin(t * 6)) * 30; person(540, 700 - db, 600, { t, ...YOU, eyes: t > baw ? 'open' : 'shut', smile: 1, sad: t > baw ? 1 : 0, arms: 'up', sway: Math.sin(t * 6), lx: 1, rim: 'rgba(255,120,220,.6)' });
  text('WEEKLY TASK', 200, 640, 44, YEL, 'Anton');
  g.restore();
  g.save(); g.beginPath(); g.rect(-400, 740, 1900, 1800); g.clip();
  room(t, { wall: '#b9c8cf', floor: 1500, tex: 1 });
  rr(330, 760, 420, 16, 6); fs('#f2fbff'); L(540, 780, 900, '230,250,255', 1, .2);
  rr(80, 1250, 880, 230, 30); fs('#e9eef0', 6); rr(100, 1180, 240, 110, 40); fs('#f7f9fa', 5);
  g.save(); g.translate(250, 1220); g.rotate(-Math.PI / 2 + .12); face(0, 0, 95, { t, eyes: 'shut', sad: 1, tired: .5, skin: NANAY.skin, hair: NANAY.hair, glasses: 1, lx: 1 }); g.restore();
  g.beginPath(); g.moveTo(320, 1260); g.quadraticCurveTo(600, 1220, 960, 1250); g.lineTo(960, 1480); g.lineTo(320, 1480); g.closePath(); fs('#cfe0e8', 5);
  rr(800, 860, 220, 160, 12); fs('#0b1416', 5); const ecg = []; for (let k = 0; k <= 40; k++) { const xx = 815 + k * 5, ph = ((k * .025 - t * .9) % 1 + 1) % 1; ecg.push([xx, 950 - (ph > .45 && ph < .5 ? 50 : ph > .5 && ph < .55 ? -30 : 0)]); } line(ecg, 4, '#4dff9a'); L(910, 940, 220, C.grn, .7, .2);
  const ring = t > osp - .2 ? 1 : 0, bz = ring * Math.sin(t * 60) * 4;
  rr(860 + bz, 1100, 80, 140, 12); fs('#11151c', 4); rr(866 + bz, 1108, 68, 118, 8); fs(ring ? '#2b5a7a' : '#1a2430'); if (ring) { text('ANAK', 900 + bz, 1150, 22, '#fff', 'Anton'); L(900, 1160, 260, '160,220,255', .9 * (.6 + .4 * Math.sin(t * 8)), .35); }
  g.restore();
  line([[-60, 730], [1140, 730]], 22, OL);
  lightPass('#4a4466');
  if (lock > 0) { reset(); g.save(); g.translate(540, 730); g.scale(lock, lock); circ(0, 0, 70, RED); circ(0, 0, 70, OL, 7); rr(-30, -6, 60, 46, 8); fs('#fff'); g.beginPath(); g.arc(0, -8, 22, Math.PI, TAU); g.strokeStyle = '#fff'; g.lineWidth = 10; g.stroke(); g.restore(); } };
// reason 4: the exit. Light, flashes, cheers; then the phone and the hate
S.exit = (t, u) => { const bash = wx('s10', 'libu'), ph = ss(seg(t, bash - .25, bash + .1)); cam(CX, 900, lerp(1.0, 1.08, seg(u, 0, 4)), 0, 0, t);
  g.fillStyle = '#0b0d18'; g.fillRect(-400, -400, 1900, 2600); glow(540, 760, 700, '255,236,190', .7);
  rr(380, 330, 320, 700, 6); fs('#fff8e6', 14, '#2b2f45'); L(540, 680, 900, C.warm, 1, .3);
  for (let k = 0; k < 3; k++) beam([[150 + k * 380, -400], [230 + k * 380, -400], [540 + Math.sin(t + k) * 200 + 140, 1400], [540 + Math.sin(t + k) * 200 - 140, 1400]], 540, -400, 540, 1400, '255,240,210', .22);
  g.drawImage(TEX.floorFront, -410, 1040, 1900, 1000);
  person(540, 1040 + 40 * (1 - eo(seg(u, 0, 1))), 760, { t, ...YOU, eyes: 'open', smile: 1, mouth: .3, arms: 'up', lx: 1, rim: 'rgba(255,240,200,.6)' });
  for (let i = 0; i < 6; i++) { const x = [-20, 180, 380, 700, 900, 1100][i]; runner(x, 1900, 620, 0, { col: '#05060b', rim: null, dir: x < 540 ? 1 : -1, lean: 0 }); rr(x + (x < 540 ? 60 : -100), 1290 - hash(i) * 60, 40, 66, 6); fs('#9fd4ff'); }
  for (let k = 0; k < 8; k++) { const ft = .3 + k * .33; const a = clamp(1 - Math.abs(u - ft) * 8); if (a > 0) L(80 + hash(k) * 920, 1300 - hash(k + 3) * 120, 420, C.white, a, .9 * a); }
  lightPass('#3a3a56');
  if (ph > 0) { reset(); g.fillStyle = `rgba(0,0,0,${.55 * ph})`; g.fillRect(0, 0, W, H); g.save(); g.translate(540, 1000); g.scale(lerp(.6, 1, ph), lerp(.6, 1, ph)); g.translate(-540, -1000); g.globalAlpha = ph;
    rr(110, 200, 860, 1600, 70); fs('#0d0f16', 10, '#2a2e44'); rr(140, 240, 800, 1520, 48); fs('#1b1f2c');
    const C_ = [['user_8812', 'ang arte mo naman 🙄'], ['pinoy.tambay', 'PLASTIK. halatang pa-victim'], ['m4rites', 'drama queen talaga 😂😂'], ['anon_22', 'sana hindi ka na lang pumasok'], ['kuyafan01', 'UMUWI KA NA 👎👎👎'], ['user_0057', 'iyakin. walang talent'], ['xx.rants', 'overrated 🤮'], ['tita.vlogs', 'kawawa pamilya mo sa\'yo'], ['no.name', 'sino ka ba?']];
    C_.forEach(([a, b], i) => bubble(i % 2 ? 210 : 170, 280 + i * 112, 700, a, b, seg(t, bash + i * .17, bash + i * .17 + .2)));
    g.restore(); } };
// six months: the calendar, the posters coming down, the phone going quiet
S.fade = (t, u) => { const wala = wx('s11', 'wala'), dk = ss(seg(t, wala, wala + 1.2)); cam(CX, 900, lerp(1.0, 1.1, seg(u, 0, 4)), 0, 0, t);
  room(t, { wall: '#6a7090', win: [800, 300, 1020, 640] });
  const months = ['ENERO', 'PEBRERO', 'MARSO', 'ABRIL', 'MAYO', 'HUNYO'], mi = Math.min(5, Math.floor(seg(u, .2, Math.max(.4, wala - T('s11') + .3)) * 6));
  rr(400, 260, 280, 280, 14); fs('#f2efe6', 6); rr(400, 260, 280, 76, [14, 14, 0, 0]); fs('#d62b2b'); text(months[mi], 540, 300, 44, '#fff', 'Anton'); text('1', 540, 450, 130, '#0a0b12', 'Anton');
  [[200, 640, -.05, '#f3c14b', 'SHAMPOO'], [860, 680, .06, '#5ab0e0', 'LOAD 99']].forEach(([x, y, r0, col, s], i) => { const f = ei(seg(t, wala - .1 + i * .2, wala + .6 + i * .2)); g.save(); g.translate(x, y + f * 900); g.rotate(r0 + f * (i ? .7 : -.7)); g.globalAlpha = 1 - f;
    rr(-120, -170, 240, 340, 8); fs(col, 6); circ(0, -40, 66, YOU.skin[0]); circ(0, -40, 66, OL, 5); curve([-30, -10], [0, 14], [30, -10], 5, OL); text(s, 0, 120, 40, '#fff', 'Anton', 'center', 6); g.restore(); });
  rr(260, 1380, 560, 160, 24); fs('#2a3150', 6);
  person(540, 1720, 900, { t, ...YOU, sit: 1, arms: 'lap', eyes: 'open', sad: 1, tired: .6 + .3 * dk, lookY: .7, slump: .3 * dk, lx: -1 });
  const [hx, hy, r] = headOf(540, 1720 - 900 * .16 * .0, 900); if (dk > .2) tears(hx, hy + 900 * .1, r, t, dk);
  const nn = ['99+', '48', '12', '3', '1', '0'][mi]; rr(500, 1500, 80, 120, 12); fs('#0d0f16', 4); rr(506, 1508, 68, 104, 8); fs(mixHex('#6a8fd6', '#1a1d28', mi / 5)); text(nn, 540, 1560, 32, '#fff', 'Anton');
  L(540, 1560, 260, '140,170,255', .8 * (1 - mi / 6), .2); L(900, 470, 900, C.moon, .6, .06);
  lightPass(mixHex('#5a5a7a', '#262a40', dk)); };
// back at the old counter; a customer knows you only as the girl/boy who cried
S.counter = (t, u) => { const c1 = T('c1'), sm = T('s13'), push = ss(seg(t, sm, sm + 2.2)); cam(lerp(CX, 400, push), lerp(900, 720, push), lerp(1.0, 1.6, push), 0, 0, t);
  room(t, { wall: '#e2cf9f', tex: 1 });
  rr(70, 280, 330, 210, 10); fs('#2a1e14', 5); for (let k = 0; k < 3; k++) line([[100, 330 + k * 50], [340 - k * 40, 330 + k * 50]], 7, 'rgba(233,216,176,.7)');
  const tvk = ss(seg(t, c1 + .3, c1 + .7)); tvBox(620, 270, 380, 230, () => { g.fillStyle = '#1a2244'; g.fillRect(620, 270, 380, 230); if (tvk > 0) { g.globalAlpha = tvk; person(810, 560, 300, { t, ...YOU, eyes: 'shut', sad: 1, mouth: .15, lx: 1, ground: 0 }); g.fillStyle = '#d62b2b'; g.fillRect(620, 452, 380, 48); text('DRAMA QUEEN?!', 810, 478, 32, '#fff', 'Anton'); g.globalAlpha = 1; } }, .4 + .6 * tvk);
  for (let k = 0; k < 3; k++) { line([[300 + k * 240, -400], [300 + k * 240, 120]], 4, '#2a2018'); ell(300 + k * 240, 140, 60, 22); fs('#2a2018'); L(300 + k * 240, 160, 700, C.warm, .9, .12); }
  const laugh = t > c1 + .6 && t < sm;
  person(400, 1720, 1000, { t, ...CREW, eyes: t > c1 ? (t > sm ? 'open' : 'wide') : 'open', smile: t > sm ? 1 : 0, sad: t > sm ? 1 : 0, mouth: t > c1 && t < sm ? .3 : 0, lx: 1 });
  if (t > wx('s13', 'kasi')) { const [hx, hy, r] = headOf(400, 1720, 1000); tears(hx, hy, r, t, ss(seg(t, wx('s13', 'kasi'), wx('s13', 'kasi') + .5))); }
  rr(-60, 1240, 760, 520, 10); fs(lg(0, 1240, 0, 1760, ['#c0392b', '#7d2018']), 6); rr(-60, 1220, 790, 40, 8); fs('#efe6d2', 5); rr(420, 1140, 170, 84, 8); fs('#2b2f3a', 5);
  person(880, 1800, 1000, { t, ...CUST, eyes: laugh ? 'shut' : 'wide', smile: t > c1 ? 1 : 0, mouth: laugh ? .45 + .2 * Math.abs(Math.sin(t * 11)) : t > c1 - .3 ? .3 : 0, arms: t > c1 ? 'reach' : 'down', look: -.7, lx: -1 });
  lightPass(dim.warm); };
// cta: the eye again; you, small, inside the lens
S.cta = (t, u) => { cam(CX, 900, lerp(1.12, 1.0, ss(seg(u, 0, 3))), 0, 0, t); houseRoom(t, { sofa: 0 }); eyeCam(t, 1, 1, 540, 860, 320);
  g.save(); g.beginPath(); g.arc(540, 860, 120, 0, TAU); g.clip(); person(540, 1010, 260, { t, ...YOU, eyes: 'open', sad: 1, lx: 1, ground: 0 }); g.restore();
  lightPass(dim.house); bigCard(t, T('cta') + .2, TX.q1, TX.q2, RED, 'rgba(255,49,80,1)'); };

// ---------- overlays ----------
function hud(t, s, k, col = YEL, sub = null) { if (k <= 0) return; reset(); g.globalAlpha = k; g.save(); g.translate(CX, 230); g.scale(lerp(.8, 1, k), lerp(.8, 1, k));
  g.font = '110px Anton'; const w = Math.max(320, g.measureText(s).width + 120); glass(-w / 2, -80, w, sub ? 210 : 160, 40, col, 4, col);
  g.shadowColor = col; g.shadowBlur = 26; text(s, 0, 0, 110, '#fff', 'Anton', 'center', 10); g.shadowBlur = 0; if (sub) text(sub, 0, 92, 46, col, 'Anton', 'center', 6); g.restore(); reset(); }
function bigCard(t, t0, top, bottom, col = YEL, glowc = 'rgba(255,170,80,1)') {
  const k = back(seg(t, t0, t0 + .3), 1.7); if (k <= 0) return; reset(); g.save(); g.translate(CX, 340); g.scale(k, k);
  glass(-460, -150, 920, 300, 44, 'rgba(255,255,255,.65)', 4, 'rgba(255,255,255,.45)');
  g.font = '96px Anton'; const s1 = Math.min(1, 820 / g.measureText(top).width); g.save(); g.translate(0, -44); g.scale(s1, s1); g.shadowColor = glowc; g.shadowBlur = 24; text(top, 0, 0, 96, col, 'Anton', 'center', 10); g.restore();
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
