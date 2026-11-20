// ================= scenes: ANG BALON. One snake, a hundred rats, a month. Slow moves, a change every 2-3 s =================
const S = {};
let CAPY = 1330;
const SCN = { k1: 'hook', h3: 'swarm', h4: 'empty', k4: 'twist', k5: 'twist', a1: 'night1', a2: 'night1', a3: 'day2', b1: 'plan', b2: 'plan', b3: 'plan', c1: 'week2', c2: 'week2', c3: 'week2',
  d1: 'young', d2: 'young', e1: 'week3', e2: 'week3', f1: 'end', f2: 'end', g1: 'lesson', g2: 'lesson', z1: 'cta' };
function camK(t, K, shake = 0) { let i = 0; while (i < K.length - 1 && t > K[i + 1][0]) i++; const a = K[i], b = K[Math.min(K.length - 1, i + 1)], u = b[0] > a[0] ? ss(clamp((t - a[0]) / (b[0] - a[0]))) : 1; cam(lerp(a[1], b[1], u), lerp(a[2], b[2], u), lerp(a[3], b[3], u), 0, shake, t); return [lerp(a[1], b[1], u), lerp(a[2], b[2], u), lerp(a[3], b[3], u)]; }
const WAMB = '#262a40', FLR = WL.floor + 120;
// floor framing: whatever y a key asks for, put the rats' feet at about screen y 1180, above the captions
function camF(t, K, shake = 0) { return camK(t, K.map(([tt, x, y, z]) => [tt, x, FLR + 80 - 230 / z, z]), shake); }
// a coiled snake: a spiral spine with the head lifted out of the coil
function coilSpine(cx, cy, r, t, o = {}) { const P = [], turns = o.turns || 2.2, lift = o.lift === undefined ? 1 : o.lift; const hx = cx + (o.hx || -r * .2), hy = cy - r * (.9 + .5 * lift) + Math.sin(t * 1.3) * 6;
  P.push([hx + (o.face || 1) * r * .5, hy - r * .1 * lift]); P.push([hx, hy]); P.push([cx - r * .1, cy - r * .5]);
  for (let k = 0; k <= 40; k++) { const u = k / 40, a = -Math.PI / 2 + u * turns * TAU, rr_ = r * (.35 + .65 * u); P.push([cx + Math.cos(a) * rr_ * 1.25, cy + Math.sin(a) * rr_ * .42]); } P.push([cx + r * 1.4, cy + r * .2]); return P; }
function snakeCoiled(cx, cy, r, w, t, o = {}) { snake(coilSpine(cx, cy, r, t, o), w, t, { tongue: o.tongue, glow: o.glow, segs: true }); }
function dust(x, y, t0, t, n = 14) { const d = t - t0; if (d < 0 || d > 1.6) return; for (let i = 0; i < n; i++) { const a = Math.PI + hash(i * 3) * Math.PI, sp = 120 + 260 * hash(i * 5), px = x + Math.cos(a) * sp * d, py = y + Math.sin(a) * sp * d * .4 + 60 * d * d; circ(px, py, 14 + 40 * d, `rgba(150,130,100,${.35 * (1 - d / 1.6)})`); } }
function huddle(n, t, o = {}) { return ratCrowd(n, o.x0 || 560, o.x1 || WL.x1 - 40, FLR + 90, 200, t, { sFar: 120, sNear: 175, bias: o.bias || .6, right: .2, shiver: o.shiver === undefined ? 1 : o.shiver, cower: true, seed: o.seed || 0, skip: o.skip }); }
function bubbleAt(x, y, k, s_, col = '#fff8e8') { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.font = '600 52px Caveat'; const w_ = g.measureText(s_).width + 70; rr(-w_ / 2, -46, w_, 92, 34); fs(col, 3, INKC); g.beginPath(); g.moveTo(-20, 44); g.lineTo(0, 80); g.lineTo(18, 44); g.closePath(); g.fillStyle = col; g.fill(); g.fillStyle = '#2a1a0a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s_, 0, 2); g.restore(); }

// ---- hook: frame 1 is the python's face filling the screen; on "daga" the camera tears back to a ring of a hundred rats ----
const HC_ = [540, FLR - 150];      // where the coiled snake's head sits in the world
function eyePairs(t, a = 1) { for (let i = 0; i < 70; i++) { const x = WL.x0 + 30 + hash(i * 3.3) * (WL.x1 - WL.x0 - 60), y = FLR - 40 + hash(i * 5.1) * 230, b = .6 + .4 * Math.sin(t * 2 + i * 1.7), sp = 7 + 5 * hash(i); if (Math.sin(t * .9 + i * 3) > .93) continue;
  for (const sd of [-1, 1]) { glow(x + sd * sp, y, 14, '255,210,160', .5 * a * b); circ(x + sd * sp, y, 2.4, `rgba(255,236,210,${a * b})`); } } }
function ringCrowd(t, o = {}) { const R = []; for (let i = 0; i < (o.n || 64); i++) { const a = hash(i * 7.3) * TAU, rad = 330 + 170 * hash(i * 2.9), x = 540 + Math.cos(a) * rad * 1.05, y = FLR + 70 + Math.sin(a) * rad * .28; if (x < WL.x0 + 40 || x > WL.x1 - 40) continue; R.push({ x, y, s: 105 + 45 * (y - FLR) / 140, dir: x < 540 ? 1 : -1, i }); }
  R.sort((p, q) => p.y - q.y); for (const r of R) { const back_ = r.y < FLR + 70; if (o.front === undefined || o.front === !back_) ratSpr(r.x + Math.sin(t * 25 + r.i) * (o.shiver || 0), r.y, r.s, { dir: r.dir, still: true, cower: true }); } }
S.hook = (t, u) => { const da = wx('k1', 'daga'), pull = ss(seg(t, da - .35, da + .5));
  const z = lerp(5.2, 1.4, pull), cx = lerp(HC_[0] + 60, 540, pull), cy = lerp(HC_[1] - 10, 1250, pull); cam(cx, cy, z, 0, pull > 0 && pull < 1 ? 2 : 0, t);
  wellSet(t); moonShaft(t, .35 + .65 * pull); ringCrowd(t, { front: false }); snakeCoiled(540, FLR + 60, 160, 78, t, { tongue: 1, glow: .3 + .7 * ss(seg(t, .1, .7)), lift: 1, face: 1 }); ringCrowd(t, { front: true, shiver: .8 });
  L(HC_[0] + 60, HC_[1] - 20, lerp(70, 300, pull), '190,200,240', 1, .12); lightPass(pull < 1 ? '#161828' : WAMB); if (pull < 1) vignette(.5 * (1 - pull));
  bigCard(t, -1, '1 AHAS VS 100 DAGA', 'SINO ANG MANANALO?', '#ffd040'); };
// ---- what would happen if they all fought at once (shown as a sepia "what if") ----
S.swarm = (t, u) => { const h3 = T('h3'), sb = wx('h3', 'sabay'), mi = wx('h3', 'minuto'); camF(t, [[h3, 470, 1300, 1.35], [mi, 420, 1320, 1.55], [T('h4'), 420, 1320, 1.6]]); wellSet(t); moonShaft(t);
  snakeCoiled(380, FLR + 20, 150, 70, t, { lift: .6 }); const k = ss(seg(t, sb - .3, sb + 2.2)); const R = []; for (let i = 0; i < 46; i++) { const a = hash(i * 3.1) * TAU, d = lerp(600, 40 + 140 * hash(i * 5.3), k), x = 380 + Math.cos(a) * d * 1.3, y = FLR + 10 + Math.sin(a) * d * .35 - k * 80 * hash(i * 7); R.push([x, y, i]); }
  R.sort((a, b) => a[1] - b[1]); for (const [x, y, i] of R) ratSpr(x, y, 120 + 40 * hash(i), { dir: x < 380 ? 1 : -1, ph: t * 10 + i });
  lightPass(WAMB); reset(); g.save(); g.globalCompositeOperation = 'color'; g.fillStyle = 'rgba(170,130,80,.55)'; g.fillRect(0, 0, W, H); g.restore();
  chip('KUNG...', 470, 330, t, h3 + .1, '#ffffff', 64, { out: sb - .2 }); chip('SABAY-SABAY', 470, 330, t, sb - .1, '#ffd040', 70, { out: mi - .3 }); timerCard(470, 330, t, '01:00', 'MINUTO', '#7affb0', back(seg(t, mi - .3, mi), 2)); };

// ---- a month later: only the snake ----
S.empty = (t, u) => { const h4 = T('h4'), bu = wx('h4', 'buwan'), na = wx('h4', 'natira');
  camF(t, [[h4, 540, 1150, 1.0], [na, 520, 1230, 1.25], [T('k4'), 520, 1240, 1.3]]); wellSet(t); moonShaft(t, .8); bones(t);
  snakeCoiled(540, FLR + 60, 190, 90, t, { tongue: 1, glow: ss(seg(t, na - .3, na + .5)), lift: 1 }); lightPass('#1e2236');
  timerCard(470, 330, t, '30', 'ARAW', '#ff4a5a', back(seg(t, bu - .2, bu + .1), 2)); chip('AHAS NA LANG ANG NATIRA', 470, 480, t, na - .1, '#ffffff', 52); };
function bones(t) { for (let i = 0; i < 12; i++) { const bx = 230 + hash(i * 4.4) * 640, by = FLR + 60 + hash(i * 6.6) * 140; g.save(); g.translate(bx, by); g.rotate((hash(i) - .5) * 1.2); const sc = .7 + .5 * hash(i * 3); g.scale(sc, sc);
  if (i % 3 === 0) { ell(0, 0, 30, 22); fs('#e0d8c0', 2.5, INKC); ell(18, 6, 22, 12); fs('#d8d0b8', 2.5, INKC); circ(-6, -4, 6, '#2a1a10'); for (let k = 0; k < 5; k++) line([[22 + k * 5, 14], [22 + k * 5, 20]], 2, '#e8e0c8'); }
  else { line([[-40, 0], [40, 0]], 7, INKC); line([[-40, 0], [40, 0]], 4.5, '#e0d8c0'); for (const sd of [-1, 1]) { circ(sd * 42, -4, 6, '#e0d8c0'); circ(sd * 42, 4, 6, '#e0d8c0'); } }
  g.restore(); } }
// ---- the twist: it was not the snake ----
S.twist = (t, u) => { const k4 = T('k4'), pu = wx('k4', 'pumatay'), hi = wx('k4', 'hindi'), k5 = T('k5');
  if (t < k5) { camK(t, [[k4, HC_[0] + 40, HC_[1], 2.6], [hi, HC_[0] + 50, HC_[1] - 5, 3.6], [k5, HC_[0] + 50, HC_[1] - 5, 3.8]]); wellSet(t); moonShaft(t, .8); bones(t); snakeCoiled(540, FLR + 60, 190, 90, t, { glow: 1, lift: 1, tongue: 1 }); lightPass('#1a1e30');
    reset(); stamp('HINDI ANG AHAS', 470, 420, seg(t, hi - .15, hi + .15), -.06, '#d8202a', 100); }
  else { const r = seg(t, k5, k5 + 1.2); camK(t, [[k5, 540, 1150, 1.0], [k5 + 1.4, 600, 1250, 1.2]]); wellSet(t); moonShaft(t); snakeCoiled(260, FLR + 10, 140, 70, t, { lift: .8 }); huddle(70, t, { shiver: .3 }); lightPass(WAMB);
    if (r < 1) { reset(); g.save(); g.globalCompositeOperation = 'color'; g.fillStyle = `rgba(170,130,80,${.6 * (1 - r)})`; g.fillRect(0, 0, W, H); g.restore(); for (let k = 0; k < 6; k++) { g.fillStyle = `rgba(255,255,255,${.08 * (1 - r)})`; g.fillRect(0, hash(k + Math.floor(t * 20)) * H, W, 3); } }
    timerCard(470, 330, t, '1', 'ARAW', '#ffd040', back(seg(t, k5 + .2, k5 + .5), 2)); } };

// ---- night one: everyone crammed into the far corner; the snake only watches ----
S.night1 = (t, u) => { const a1 = T('a1'), ta = wx('a1', 'takot'), su = wx('a1', 'sulok'), a2 = T('a2'), nn = wx('a2', 'nanonood');
  camF(t, [[a1, 540, 1200, 1.05], [su, 600, 1300, 1.4], [a2, 600, 1300, 1.4], [nn - .3, 300, 1220, 1.9], [T('a3'), 290, 1210, 2.1]]); wellSet(t); moonShaft(t, .9); snakeCoiled(330, FLR + 10, 140, 70, t, { glow: seg(t, nn - .5, nn + .3), lift: 1, face: 1 }); huddle(70, t); lightPass(WAMB);
  timerCard(470, 330, t, '1', 'GABI', '#ffd040', back(seg(t, a1, a1 + .3), 2) * (1 - seg(t, ta - .2, ta))); chip('TAKOT ANG LAHAT', 470, 330, t, ta, '#ff4a5a', 60, { out: a2 - .1 }); chip('NANONOOD LANG', 470, 330, t, nn - .1, '#ffd040', 64); };

// ---- next day: one is missing ----
S.day2 = (t, u) => { const a3 = T('a3'), nw = wx('a3', 'nawala'), wa = wx('a3', 'walang'); camF(t, [[a3, 600, 1300, 1.3], [nw, 660, 1320, 1.6], [T('b1'), 660, 1320, 1.65]]); wellSet(t); moonShaft(t, 1.3);
  snakeCoiled(330, FLR + 10, 140, 70, t, { lift: .4 }); huddle(69, t, { skip: (r) => r.i === 11 && t > nw - .3 }); lightPass('#3a3a4a');
  timerCard(470, 330, t, t < nw ? '100' : '99', 'DAGA', '#ff4a5a', back(seg(t, a3 + .2, a3 + .5), 2)); chip('WALANG NAKAKITA', 470, 480, t, wa - .1, '#ffffff', 56); };

// ---- the plan nobody carries out ----
S.plan = (t, u) => { const b1 = T('b1'), sg = wx('b1', 'sugurin'), b2 = T('b2'), ma = wx('b2', 'mauna'), mm = wx('b2', 'mamamatay'), b3 = T('b3'), ng = wx('b3', 'naghintay'), ib = wx('b3', 'iba');
  camF(t, [[b1, 640, 1310, 1.9], [b2, 600, 1300, 1.6], [mm, 520, 1260, 1.3], [b3, 600, 1280, 1.4], [T('c1'), 600, 1280, 1.45]]); wellSet(t); moonShaft(t, .9); snakeCoiled(330, FLR + 10, 140, 70, t, { lift: .8, glow: seg(t, mm - .4, mm + .2) * (1 - seg(t, b3, b3 + .5)) });
  huddle(60, t, { shiver: .6 }); const kb = back(seg(t, sg - .2, sg + .1), 2) * (1 - seg(t, b2 - .2, b2)); bubbleAt(640, FLR - 230, kb, 'Sugurin natin! Sabay-sabay!');
  if (t > ma - .2 && t < b3) for (let i = 0; i < 4; i++) bubbleAt(600 + i * 70, FLR - 230 - (i % 2) * 90, back(seg(t, ma - .2 + i * .25, ma + i * .25), 2) * .7, ['ikaw muna', 'ikaw na', 'hindi ako', '...'][i], '#f0e8d8');
  lightPass(WAMB); chip('WALANG GUSTONG MAUNA', 470, 330, t, ma - .1, '#ff4a5a', 58, { out: b3 - .1 }); timerCard(470, 330, t, '3', 'ARAW', '#ffd040', back(seg(t, ng - .2, ng + .1), 2)); chip('BAKA IBA ANG SUSUNOD', 470, 480, t, ib - .1, '#ffffff', 52); };

// ---- week two: half left, hiding behind each other ----
S.week2 = (t, u) => { const c1 = T('c1'), ka = wx('c1', 'kalahati'), c2 = T('c2'), ng = wx('c2', 'nagtatago'), c3 = T('c3'), kt = wx('c3', 'katabi');
  camF(t, [[c1, 560, 1250, 1.1], [c2, 620, 1320, 1.6], [c3, 610, 1310, 1.65], [T('d1'), 610, 1310, 1.7]]); wellSet(t); moonShaft(t, .9); snakeCoiled(340, FLR + 10, 150, 75, t, { lift: 1, tongue: 1 });
  const pushk = seg(t, ng - .2, ng + 2); huddle(35, t, { x0: lerp(560, 700, pushk), bias: .4, seed: 3 }); lightPass(WAMB);
  timerCard(470, 330, t, String(Math.round(lerp(99, 50, ss(seg(t, c1, ka + .5))))), 'DAGA', '#ff4a5a', back(seg(t, c1, c1 + .3), 2) * (1 - seg(t, c2 - .2, c2))); timerCard(470, 330, t, '14', 'ARAW', '#ffd040', back(seg(t, c2 - .1, c2 + .2), 2) * (1 - seg(t, c3 - .2, c3)));
  chip('NAGTATAGO SA LIKOD NG ISA\'T ISA', 470, 480, t, ng - .1, '#ffffff', 46, { out: c3 - .1 }); chip('SANA ANG KATABI KO', 470, 330, t, kt - .1, '#ff4a5a', 60); };

// ---- the young one who spoke up ----
S.young = (t, u) => { const d1 = T('d1'), ba = wx('d1', 'batang'), ka = wx('d1', 'kaya'), d2 = T('d2'), pt = wx('d2', 'pinagtawanan'), nw = wx('d2', 'nawala');
  camF(t, [[d1, 620, 1310, 1.6], [ba, 560, 1320, 2.0], [d2, 620, 1300, 1.7], [nw, 560, 1320, 2.0], [T('e1'), 560, 1320, 2.05]]); wellSet(t); moonShaft(t, .9); snakeCoiled(340, FLR + 10, 150, 75, t, { lift: 1, glow: seg(t, pt + .5, nw) });
  huddle(30, t, { x0: 680, bias: .4, seed: 3 }); if (t < nw - .2) ratSpr(540, FLR + 110, 95, { dir: -1, still: true }); else { g.save(); g.globalAlpha = .7; for (let k = 0; k < 6; k++) line([[520 + k * 8, FLR + 120], [530 + k * 8, FLR + 60]], 2, 'rgba(200,190,170,.4)'); g.restore(); }
  bubbleAt(560, FLR - 150, back(seg(t, ka - .4, ka - .1), 2) * (1 - seg(t, d2 - .2, d2)), 'Kaya pa natin!'); for (let i = 0; i < 3; i++) bubbleAt(700 + i * 60, FLR - 220 - i * 60, back(seg(t, pt + i * .2, pt + .2 + i * .2), 2) * (1 - seg(t, nw - .4, nw - .2)) * .7, 'haha', '#f0e8d8');
  lightPass(WAMB); chip('ANG BATANG DAGA', 470, 330, t, ba - .1, '#7affb0', 60, { out: d2 - .1 }); chip('SIYA ANG SUMUNOD', 470, 330, t, nw - .1, '#ff4a5a', 64); };

// ---- week three: ten left, each thinking the same thing ----
S.week3 = (t, u) => { const e1 = T('e1'), sa = wx('e1', 'sampung'), tl = wx('e1', 'talunin'), e2 = T('e2'), hw = wx('e2', 'huwag');
  camF(t, [[e1, 540, 1250, 1.1], [tl, 500, 1260, 1.2], [e2, 600, 1300, 1.55], [T('f1'), 600, 1300, 1.6]]); wellSet(t); moonShaft(t, .9); snakeCoiled(350, FLR + 10, 170, 85, t, { lift: 1, tongue: 1 });
  const R = huddle(10, t, { x0: 640, bias: .5, seed: 9 }); lightPass(WAMB);
  if (t > hw - .3) R.forEach((r, i) => { const k = back(seg(t, hw - .3 + i * .12, hw - .1 + i * .12), 2); if (k <= 0) return; g.save(); g.translate(r.x, r.y - r.s * .8 - (i % 3) * 40); g.scale(k * .55, k * .55); g.font = '600 52px Caveat'; const w_ = g.measureText('huwag sana ako').width + 50; rr(-w_ / 2, -40, w_, 80, 40); fs('rgba(244,239,226,.9)', 3, INKC); circ(-10, 54, 10, 'rgba(244,239,226,.9)'); circ(-24, 76, 6, 'rgba(244,239,226,.9)'); g.fillStyle = '#2a1a0a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('huwag sana ako', 0, 2); g.restore(); });
  timerCard(470, 330, t, '10', 'DAGA', '#ff4a5a', back(seg(t, sa - .2, sa + .1), 2) * (1 - seg(t, e2 - .2, e2))); chip('KAYA PA SANA NILA', 470, 480, t, tl - .1, '#7affb0', 56, { out: e2 - .1 }); };

// ---- the end: a quiet well ----
S.end = (t, u) => { const f1 = T('f1'), f2 = T('f2'), la = wx('f2', 'lakas'), ph = wx('f2', 'paghihintay');
  camF(t, [[f1, 540, 1000, .95], [f2, 520, 1150, 1.1], [ph - .3, 470, 1240, 1.35], [T('g1'), 470, 1240, 1.4]]); wellSet(t); moonShaft(t, .7);
  for (let i = 0; i < 14; i++) { const bx = 280 + hash(i * 4.4) * 600, by = FLR + 40 + hash(i * 6.6) * 130; g.save(); g.translate(bx, by); g.rotate(hash(i) * 3); ell(0, 0, 26, 18); fs('#d8d0b8', 2, INKC); circ(-8, -2, 5, '#3a2a1a'); line([[24, 0], [80, 6]], 4, '#c8c0a8'); g.restore(); }
  snakeCoiled(470, FLR + 10, 200, 95, t, { lift: .3 }); lightPass('#1c2034');
  chip('TAHIMIK', 470, 330, t, f1 + .3, '#ffffff', 64, { out: f2 - .1 }); chip('HINDI LAKAS NG AHAS', 470, 330, t, la - .1, '#ffd040', 56, { out: ph - .3 }); reset(); stamp('ANG PAGHIHINTAY', 470, 380, seg(t, ph - .2, ph + .1), -.05, '#d8202a', 96); };

// ---- the lesson: if they had stood together ----
S.lesson = (t, u) => { const g1 = T('g1'), tr = wx('g1', 'trabaho'), ba = wx('g1', 'barangay'), bn = wx('g1', 'bansa'), g2 = T('g2'), nk = wx('g2', 'nagkakaisa');
  camF(t, [[g1, 540, 1200, 1.0], [g2, 520, 1260, 1.15], [nk, 470, 1290, 1.3], [T('z1'), 470, 1290, 1.32]]); wellSet(t); moonShaft(t, 1.1);
  const back_ = ss(seg(t, nk - .2, nk + 1.2)); snakeCoiled(lerp(420, 260, back_), FLR + 10, 150, 75, t, { lift: lerp(1, .3, back_) });
  const adv = ss(seg(t, g2, nk + .4)); ratCrowd(46, lerp(600, 470, adv), lerp(WL.x1 - 30, 800, adv), FLR + 110, 200, t, { sFar: 115, sNear: 165, right: 1.1, walk: t > g2 && adv < 1, seed: 21 });
  lightPass(WAMB); chip('SA TRABAHO', 470, 330, t, tr - .1, '#ffffff', 56, { out: ba - .1 }); chip('SA BARANGAY', 470, 330, t, ba - .1, '#ffffff', 56, { out: bn - .1 }); chip('SA BANSA', 470, 330, t, bn - .1, '#ffd040', 64, { out: g2 - .1 }); chip('ANG MARAMI NA NAGKAKAISA', 470, 330, t, nk - .2, '#7affb0', 54); };

S.cta = (t, u) => { const z1 = T('z1'); camF(t, [[z1, 520, 0, 1.2], [z1 + 4, 500, 0, 1.4]]); wellSet(t); moonShaft(t, 1.2); snakeCoiled(470, FLR + 10, 170, 85, t, { glow: 1, lift: 1, tongue: 1 }); lightPass(WAMB);
  chip('I-COMMENT MO', 470, 330, t, z1 + .1, '#ffd040', 66); chip('SAAN MO NAKITA ANG BALON NA ITO?', 470, 470, t, z1 + .6, '#ffffff', 46); };
