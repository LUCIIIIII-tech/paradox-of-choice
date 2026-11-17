
// ================= scenes =================
const S = {};
const chip = (s, x, y, t, t0, col = YEL, rgb = C.amb) => tag(s, x, y, col, rgb, back(seg(t, t0 - .1, t0 + .15), 2));
const tempC = (k) => Math.round(lerp(22, 100, k));
// the close shot: the kitchen soft behind, the pot mouth wide, the frog sitting in the water to its chin
function potClose(t, heat, fo = {}, o = {}) { g.save(); g.translate(-300, -700); g.scale(1.55, 1.55); kitchen(t); g.restore(); dof(6); g.fillStyle = `rgba(20,10,6,${.35 + heat * .2})`; g.fillRect(-400, -400, 1900, 2800);
  const x = 540, yt = 1120, rx = 760, ry = 230; flames(x, 1960, 700, o.fire === undefined ? 1 : o.fire, t);
  pot(x, 1980, 1520, t, { heat: heat * .8, inside: (cx, cy, rx_, ry_) => boilSurface(cx, cy, rx_, ry_, t, heat) });
  const fy = yt + 18 + Math.sin(t * 1.4) * 6 + (fo.sink || 0) * 60; frog(x - 40 + (fo.dx || 0), fy, fo.s || 560, { t, ...fo });
  // the water in front of the body, a little clouded, with ripples ringing the frog
  g.save(); g.beginPath(); g.ellipse(x, yt + 6, rx - 12, ry - 8, 0, 0, Math.PI); g.lineTo(x - rx + 12, yt + 6); g.closePath(); g.clip(); g.fillStyle = mixC('#3a5a50', '#8a7a5a', heat); g.globalAlpha = .82; g.fillRect(x - rx, yt - 40, 2 * rx, ry + 60); g.globalAlpha = 1; boilSurface(x, yt, rx - 12, ry - 8, t + 3, heat); g.restore();
  for (let r = 0; r < 3; r++) { const p = (t * .5 + r / 3) % 1; g.strokeStyle = `rgba(230,240,235,${.5 * (1 - p)})`; g.lineWidth = 3; g.beginPath(); g.ellipse(x - 20, yt + 14, 200 + p * 300, (200 + p * 300) * .22, 0, 0, TAU); g.stroke(); }
  g.lineWidth = 16; g.strokeStyle = '#3a3a40'; g.beginPath(); g.ellipse(x, yt, rx, ry, 0, 0, Math.PI); g.stroke(); g.lineWidth = 4; g.strokeStyle = INKC; g.beginPath(); g.ellipse(x, yt, rx + 8, ry + 6, 0, 0, Math.PI); g.stroke();
  steam(x, yt - 40, 900, heat * 1.2, t, 14); L(540, 1900, 1100, '255,150,60', .5 + heat * .5, .1 * heat); L(540, 700, 1100, '255,230,190', .7, .05); }
function potSmall(t, heat, fo = {}, fire = 0) { const x = 540, yb = 1090, w = 560, rx = w / 2, ry = w * .16, yt = yb - w * .62; flames(x, 1060, 220, fire, t);
  pot(x, yb, w, t, { heat: heat * .8, inside: (cx, cy, rx_, ry_) => boilSurface(cx, cy, rx_, ry_, t, heat) }); frog(x - 20, yt + 14 + Math.sin(t * 1.4) * 3, 230, { t, ...fo });
  g.save(); g.beginPath(); g.ellipse(x, yt + 4, rx - 10, ry - 6, 0, 0, Math.PI); g.lineTo(x - rx + 10, yt + 4); g.closePath(); g.clip(); g.fillStyle = mixC('#3a5a50', '#8a7a5a', heat); g.globalAlpha = .85; g.fillRect(x - rx, yt - 30, 2 * rx, ry + 40); g.globalAlpha = 1; boilSurface(x, yt - 2, rx - 10, ry - 6, t + 3, heat); g.restore();
  g.lineWidth = 16; g.strokeStyle = '#3a3a40'; g.beginPath(); g.ellipse(x, yt, rx, ry, 0, 0, Math.PI); g.stroke(); g.lineWidth = 4; g.strokeStyle = INKC; g.beginPath(); g.ellipse(x, yt, rx + 8, ry + 6, 0, 0, Math.PI); g.stroke(); }
function heatPanel(t, k, lbl) { reset(); g.save(); g.translate(960, 1300); thermo(0, 0, 640, k, lbl || `${tempC(k)}°C`); g.restore(); }
// hook: rolling boil, a frog dropped in leaps straight out; then a cold pot and a calm frog
S.hook = (t, u) => { const tt = wx('h1', 'tatalon'), h2 = T('h2');
  if (t < h2 - .1) { cam(540, 1000, lerp(1.0, 1.05, sm(u, 0, 4)), 0, 0, t); kitchen(t); flames(540, 1060, 220, 1, t); pot(540, 1090, 560, t, { heat: .9, inside: (x, yt, rx, ry) => boilSurface(x, yt, rx, ry, t, 1) }); steam(540, 720, 360, 1, t, 14);
    const dropT = .5, d = t - dropT, inP = d > 0 && t < tt ? Math.min(1, d * 1.6) : 0, out = sm(t, tt - .1, tt + .5);
    if (t < tt - .1) frog(560, lerp(200, 700, inP * inP), 300, { t, rot: .3 * inP, leap: .3 });
    else frog(lerp(560, 880, out), 700 - Math.sin(out * Math.PI) * 420 - out * 60, 300, { t, leap: 1 - out * .6, rot: lerp(-.5, .2, out) });
    if (t > tt - .15 && t < tt + .6) for (let i = 0; i < 18; i++) { const p = clamp((t - tt + .15) * 1.6), a = -Math.PI / 2 + (hash(i) - .5) * 2.4, v = 200 + 260 * hash(i * 3); circ(560 + Math.cos(a) * v * p, 760 + Math.sin(a) * v * p + 600 * p * p, 6 * (1 - p) + 2, `rgba(230,240,240,${1 - p})`); }
    L(540, 1000, 800, '255,150,60', 1, .2); L(900, 260, 600, '200,210,255', .5, 0); lightPass('#4a3a3a'); reset(); if (t > tt - .1) chip('TATALON AGAD', CX, 330, t, tt, GRN, C.grn); return; }
  cam(540, 1000, lerp(1.05, 1.0, sm(t, h2, h2 + 3)), 0, 0, t); kitchen(t); potSmall(t, 0, { eye: .9 }, 0);
  L(900, 260, 700, '200,210,255', .7, 0); L(540, 700, 700, '255,230,190', .5, 0); lightPass('#3a3a4a');
  reset(); const lt = wx('h2', 'lutuin'); if (t > lt - .1) stamp('LUTUIN NANG BUHAY', CX, 380, seg(t, lt - .1, lt + .15), -.05, '#ff2a3a', 88); };
// pot: you, in cool water; a croak; comfortable
S.pot = (t, u) => { cam(540, lerp(1000, 1060, sm(u, 0, 6)), lerp(1.0, 1.08, sm(u, 0, 6)), 0, 0, t); potClose(t, 0, { eye: 1, throat: .5 + .5 * Math.sin(t * 3) }, { fire: 0 }); lightPass('#3a4048');
  reset(); chip('MALAMIG', 250, 360, t, wx('i1', 'malamig')); chip('KOMPORTABLE', 760, 360, t, wx('i1', 'komportable'), GRN, C.grn); heatPanel(t, 0); };
// fire: the match flares; flames bloom under the pot
S.fire = (t, u) => { const ap = wx('f1', 'apoy'), k = sm(t, ap - .3, ap + .8); cam(540, lerp(1060, 1200, sm(u, 0, 3)), lerp(1.0, 1.2, sm(u, 0, 3)), 0, 0, t); kitchen(t); potSmall(t, k * .1, {}, k);
  if (t > ap - .5 && t < ap + .6) { const p = sm(t, ap - .5, ap + .1); g.save(); g.translate(lerp(900, 640, p), lerp(1200, 1080, p)); g.rotate(-.6); rr(-120, -6, 140, 12, 4); fs('#d8b880', 2, INKC); circ(20, 0, 10, '#7a2a1a'); g.restore(); glow(lerp(900, 640, p) + 20, lerp(1200, 1080, p), 120, '255,200,100', .8); }
  L(540, 1040, 900, '255,150,60', k, .2 * k); L(900, 260, 600, '200,210,255', .5, 0); lightPass('#3a3a4a'); heatPanel(t, .02 * k); reset(); chip('APOY', CX, 330, t, ap, RED, C.red); };
// warm: one degree; a half-closed eye of pleasure
S.warm = (t, u) => { const k = lerp(.02, .15, sm(u, 0, E('d1') - T('d1'))); cam(540, 1060, lerp(1.05, 1.12, sm(u, 0, 5)), 0, 0, t); potClose(t, k, { eye: lerp(1, .55, sm(t, wx('d1', 'sarap') - .3, wx('d1', 'sarap') + .3)) }); lightPass('#3a3a44');
  heatPanel(t, k); reset(); chip('+1°', 300, 360, t, wx('d1', 'degree')); if (t > wx('d1', 'sarap') - .1) chip('"ANG SARAP PA NGA"', 640, 470, t, wx('d1', 'sarap'), GRN, C.grn); };
// hot: rising; "kaya pa"
S.hot = (t, u) => { const k = lerp(.15, .45, sm(u, 0, E('d2') - T('d2'))); cam(540, 1060, lerp(1.08, 1.16, sm(u, 0, 5)), 0, 0, t); potClose(t, k, { flush: k * .5, throat: .5 + .5 * Math.sin(t * 10), eye: .9 }); lightPass('#3e3640');
  heatPanel(t, k); reset(); if (t > wx('d2', 'kaya') - .1) chip('"KAYA PA"', 330, 360, t, wx('d2', 'kaya')); if (t > wx('d2', 'masasanay') - .1) chip('"MASASANAY DIN AKO"', 640, 480, t, wx('d2', 'masasanay')); };
// hotter: breath short; the strength goes into adjusting, not jumping
S.hotter = (t, u) => { const k = lerp(.45, .78, sm(u, 0, E('d3') - T('d3'))); cam(540, 1080, lerp(1.16, 1.3, sm(u, 0, 6)), 0, 0, t); potClose(t, k, { flush: .5 + k * .4, hunch: .6, throat: .5 + .5 * Math.sin(t * 16), eye: .6 + .1 * Math.sin(t * 4) }); lightPass('#443434');
  heatPanel(t, k); reset(); if (t > wx('d3', 'huminga') - .1) chip('HIRAP HUMINGA', CX, 330, t, wx('d3', 'huminga'), RED, C.red); if (t > wx('d3', 'pagadjust') - .1) chip('PAG-ADJUST ✓', 330, 470, t, wx('d3', 'pagadjust'), GRN, C.grn); if (t > wx('d3', 'pagtalon') - .1) chip('PAGTALON ✕', 760, 470, t, wx('d3', 'pagtalon'), RED, C.red); };
// late: a rolling boil; it tries; the legs give; it slides back
S.late = (t, u) => { const tl = wx('d4', 'tumalon'), try_ = sm(t, tl - .2, tl + .3) * (1 - sm(t, tl + .4, tl + 1.2)), k = lerp(.8, .97, sm(u, 0, 3)); cam(540, lerp(1080, 1000, try_), 1.2, 0, try_ * 6, t);
  potClose(t, k, { flush: .95, hunch: .3, leap: try_ * .45, rot: -try_ * .3, eye: .5, dx: try_ * 20, s: 560 }); lightPass('#4a3030');
  heatPanel(t, k); reset(); const lk = wx('d4', 'lakas'); if (t > lk - .1) stamp('WALA NANG LAKAS', CX, 380, seg(t, lk - .1, lk + .15), -.05, '#ff2a3a', 104); };
// truth: the steam closes over it; the words
S.truth = (t, u) => { const k = .99, w = sm(u, 0, 2.5); cam(540, 1060, lerp(1.2, 1.1, sm(u, 0, 4)), 0, 0, t); potClose(t, k, { flush: 1, eye: lerp(.4, 0, w), hunch: 0, sink: w, throat: 0 }); g.fillStyle = `rgba(230,228,222,${.75 * w})`; g.fillRect(-400, -400, 1900, 2800); lightPass(mixC('#4a3030', '#8a8480', w));
  heatPanel(t, 1, '100°C'); reset(); const pt = wx('d5', 'pagtitiis'), ky = wx('d5', 'kaya'); if (t > pt - .1) chip('ANG PAGTITIIS', CX, 330, t, pt, RED, C.red); if (t > ky - .1) stamp('"KAYA PA"', CX, 480, seg(t, ky - .1, ky + .15), -.06, '#ff2a3a', 120); };
// love: a room at night; she sits; his shadow grows on the wall; the thermometer rises with each word
const STAND = { hip: [0, 0], kn: [.02, .23], ft: [0, .46], kn2: [-.02, .23], ft2: [-.05, .46], sh: [0, -.3], nk: [.01, -.345], hd: [.02, -.425], el: [.08, -.15], ha: [.1, 0], el2: [-.06, -.15], ha2: [-.07, 0], tilt: 0 };
const YELL = { ...STAND, el: [.18, -.32], ha: [.34, -.34], hd: [.05, -.425], tilt: .15 };
S.love = (t, u) => { const sl = wx('t1', 'selos'), sg = wx('t1', 'sigaw'), sr = wx('t1', 'sarili'), k = sm(t, sl - .3, sr + .5), yell = sm(t, sg - .2, sg + .2);
  cam(lerp(560, 540, sm(u, 0, 7)), lerp(1060, 1000, sm(u, 0, 7)), lerp(1.12, 1.0, sm(u, 0, 7)), 0, 0, t); room(t);
  g.save(); g.globalAlpha = .55; g.translate(700, 1180); g.scale(1 + yell * .7, 1 + yell * .7); figure(0, 0, 900, yell > .5 ? YELL : STAND, { lx: 1, ly: -1, rim: 'rgba(0,0,0,0)', body: '#05060a', leg: '#05060a', skin: '#05060a' }); g.restore();
  figure(330, 1175, 1040, poseMix(POSE.sit, POSE.look, sm(t, sr - .4, sr + .4) * 0 + .2), { lx: 1, ly: -.5, rim: 'rgba(150,190,255,.8)', body: '#5a3a5a', leg: '#2a2030', skin: '#b07a58' });
  figure(860, 1400, 940, yell > .5 ? YELL : STAND, { lx: -1, ly: -.6, rim: 'rgba(255,120,90,.7)', body: '#2a2e3a', leg: '#14161e', skin: '#8a5a40' }); lightPass(mixC('#262a40', '#3a1a20', k));
  heatPanel(t, lerp(.2, .85, k)); reset(); chip('"SELOS LANG"', 330, 330, t, sl, YEL, C.amb); if (t > sg - .1) chip('SIGAW', 360, 450, t, sg, RED, C.red); if (t > sr - .1) chip('"SINO KA NA?"', 400, 570, t, sr, RED, C.red); };
// work: a desk at night; the clock spins; the papers grow
S.work = (t, u) => { const ot = wx('t2', 'overtime'), bh = wx('t2', 'buhay'), k = sm(u, 0, E('t2') - T('t2'));
  cam(540, lerp(1000, 1080, k), lerp(1.0, 1.1, k), 0, 0, t); g.fillStyle = lg(0, -400, 0, 2200, ['#1a1e2a', '#0e1018']); g.fillRect(-400, -400, 1900, 2800);
  rr(640, 260, 360, 420, 6); g.fillStyle = '#0a1022'; g.fill(); g.strokeStyle = INKC; g.lineWidth = 8; g.stroke(); for (let i = 0; i < 8; i++) for (let j = 0; j < 10; j++) if (hash(i * 13 + j) > .45) { g.fillStyle = 'rgba(255,214,140,.55)'; g.fillRect(660 + i * 42, 280 + j * 40, 18, 22); }
  wallClock(300, 360, 110, 17 + k * 9 + (t - T('t2')) * .8);
  lamp(t, 120, 1240, 300, 760, 1); rr(-100, 1240, 1280, 50, 6); fs(lg(0, 1240, 0, 1290, ['#6a4a2c', '#3a2814']), 5, INKC); rr(-100, 1290, 1280, 800, 0); g.fillStyle = '#20160e'; g.fill();
  rr(380, 1080, 300, 170, 10); fs('#1a1c22', 5, INKC); rr(396, 1094, 268, 140, 6); g.fillStyle = `rgba(150,200,255,${.75 + .1 * Math.sin(t * 5)})`; g.fill(); for (let r = 0; r < 6; r++) { g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(410, 1106 + r * 20, 120 + 100 * hash(r + Math.floor(t * 2)), 8); } rr(360, 1236, 340, 16, 6); fs('#2a2c32', 3, INKC);
  const pile = Math.round(lerp(3, 18, k)); for (let i = 0; i < pile; i++) { g.save(); g.translate(820, 1238 - i * 12); g.rotate((hash(i) - .5) * .1); rr(-100, -10, 200, 12, 2); fs('#f0ece0', 2, '#5a5040'); g.restore(); }
  figure(540, 1240, 860, { ...POSE.sit, hd: [.2, -.33], tilt: .9 }, { lx: 1, ly: -1, rim: 'rgba(150,200,255,.9)', body: '#3a4a6a', leg: '#1a2030', skin: '#8a5a40' });
  L(530, 1160, 500, '150,200,255', 1, .2); L(300, 820, 600, C.warm, .8, .15); lightPass('#262a3a');
  heatPanel(t, lerp(.25, .85, k)); reset(); if (t > ot - .1) { chip('OVERTIME', 300, 330, t, ot, RED, C.red); chip('OVERTIME', 560, 420, t, ot + .4, RED, C.red); chip('OVERTIME', 780, 330, t, ot + .8, RED, C.red); } if (t > bh - .1) chip('WALANG BUHAY SA LABAS', CX, 560, t, bh, '#c8c8c8', '200,200,200'); };
// slow: a person sitting in the big pot, steam rising round them, fire small below
S.slow = (t, u) => { const bg = wx('t3', 'bagsakan'), dd = wx('t3', 'dahandahan'), k = lerp(.3, .9, sm(u, 0, E('t3') - T('t3')));
  cam(540, 1060, lerp(1.0, 1.08, sm(u, 0, 6)), 0, 0, t); kitchen(t); g.fillStyle = 'rgba(10,6,4,.45)'; g.fillRect(-400, -400, 1900, 2800); flames(540, 1500, 400, .6 + k * .4, t);
  const x = 540, yb = 1520, w = 860, rx = w / 2, ry = w * .16, h = w * .62, yt = yb - h;
  g.save(); g.beginPath(); g.ellipse(x, yt, rx - 10, ry - 6, 0, Math.PI, TAU); g.lineTo(x + rx, yt - 900); g.lineTo(x - rx, yt - 900); g.closePath(); g.restore();
  pot(x, yb, w, t, { heat: k * .8, inside: (cx, cy, rx_, ry_) => boilSurface(cx, cy, rx_, ry_, t, k) });
  g.save(); g.beginPath(); g.rect(-400, -400, 1900, yt + 400); g.ellipse(x, yt, rx - 10, ry - 6, 0, 0, TAU); g.clip(); figure(x - 60, yt + 250, 900, { ...POSE.sit, hd: [.18, -.34], tilt: .7 }, { lx: 1, ly: -1, rim: 'rgba(255,170,110,.8)', body: '#3a4a6a', leg: '#1a2030', skin: '#8a5a40' }); g.restore();
  g.save(); g.beginPath(); g.ellipse(x, yt + 4, rx - 12, ry - 8, 0, 0, Math.PI); g.lineTo(x - rx + 12, yt + 4); g.closePath(); g.clip(); g.fillStyle = mixC('#3a5a50', '#8a7a5a', k); g.globalAlpha = .72; g.fillRect(x - rx, yt - 30, 2 * rx, ry + 40); g.globalAlpha = 1; boilSurface(x, yt - 2, rx - 12, ry - 8, t + 3, k); g.restore();
  for (let r = 0; r < 3; r++) { const p = (t * .45 + r / 3) % 1; g.strokeStyle = `rgba(235,240,230,${.6 * (1 - p)})`; g.lineWidth = 4; g.beginPath(); g.ellipse(x - 20, yt + 8, 150 + p * 260, (150 + p * 260) * .2, 0, 0, TAU); g.stroke(); } g.strokeStyle = 'rgba(240,245,235,.8)'; g.lineWidth = 5; g.beginPath(); g.ellipse(x - 20, yt + 8, 150, 30, 0, 0, Math.PI); g.stroke();
  g.lineWidth = 22; g.strokeStyle = '#3a3a40'; g.beginPath(); g.ellipse(x, yt, rx, ry, 0, 0, Math.PI); g.stroke(); g.lineWidth = 5; g.strokeStyle = INKC; g.beginPath(); g.ellipse(x, yt, rx + 10, ry + 8, 0, 0, Math.PI); g.stroke(); steam(x, yt - 40, 700, k * 1.1, t, 14);
  L(540, 1500, 900, '255,150,60', .8, .15); lightPass('#3a2a2a'); heatPanel(t, k);
  reset(); if (t > bg - .1 && t < dd - .2) chip('HINDI ISANG BAGSAKAN', CX, 330, t, bg, '#c8c8c8', '200,200,200'); if (t > dd - .1) stamp('DAHAN-DAHAN', CX, 380, seg(t, dd - .1, dd + .15), -.05, '#ff2a3a', 120); };
// cta: the jump, in slow motion, out of the steam; then the question
S.cta = (t, u) => { const k = sm(u, .3, 2.4); cam(540, 1000, lerp(1.1, 1.0, sm(u, 0, 3)), 0, 0, t); kitchen(t); flames(540, 1060, 220, .8, t); pot(540, 1090, 560, t, { heat: .5, inside: (x, yt, rx, ry) => boilSurface(x, yt, rx, ry, t, .6) }); steam(540, 720, 360, .7, t, 10);
  const fx = lerp(560, 860, k), fy = lerp(760, 860, k) - Math.sin(k * Math.PI) * 460; frog(fx, fy, 300, { t, leap: k < 1 ? Math.sin(k * Math.PI) : 0, rot: lerp(-.5, 0, k) });
  if (u > .3 && u < 1.4) for (let i = 0; i < 20; i++) { const p = clamp((u - .3) * 1.2), a = -Math.PI / 2 + (hash(i) - .5) * 2.4, v = 200 + 260 * hash(i * 3); circ(560 + Math.cos(a) * v * p, 760 + Math.sin(a) * v * p + 500 * p * p, 6 * (1 - p) + 2, `rgba(230,240,240,${1 - p})`); }
  L(540, 1000, 800, '255,150,60', .8, .15); L(900, 260, 700, '200,210,255', .7, 0); lightPass('#3a3a4a');
  reset(); [['TRABAHO?', 'trabaho', 250, 330], ['RELASYON?', 'relasyon', 760, 330], ['BARKADA?', 'barkada', 250, 450], ['BISYO?', 'bisyo', 760, 450]].forEach(([s_, w, x, y]) => { const tt = wx('q1', w); if (t > tt - .1) chip(s_, x, y, t, tt); }); };
S.cta2 = (t, u) => { cam(540, 1000, 1.0, 0, 0, t); kitchen(t); flames(540, 1060, 220, .6, t); pot(540, 1090, 560, t, { heat: .4, inside: (x, yt, rx, ry) => boilSurface(x, yt, rx, ry, t, .5) }); steam(540, 720, 360, .5, t, 8); frog(860, 860, 300, { t, eye: 1, throat: .5 + .5 * Math.sin(t * 3) });
  L(900, 260, 700, '200,210,255', .8, 0); lightPass('#3a3a4a'); bigCard(t, T('q2') + .1, TX.q1, TX.q2, YEL, 'rgba(255,170,80,1)'); reset(); const sh = wx('q2', 'ishare'); if (t > sh) tag('I-SHARE MO ❤', CX, 640, RED, C.red, back(seg(t, sh, sh + .3), 2)); };
