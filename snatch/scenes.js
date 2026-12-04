// ================= scenes: SNATCH. Paano pag na-snatch ang phone mo? Paolo, Recto, 7 PM, sabit sa jeep.
// Toon cast (salamin style) in toon sets. Every beat gets its own picture: balance draining, the grab, the run, the x-ray, the jeep, the receipts,
// the loan stamp, the SIM key, the alley OTPs, the countdown, the card, the sari-sari phone, the dial pad, the lock, the SIM snap, the pisonet, the erase, the desk. =================
const S = {};
let CAPY = 1330;
const SCN = { h1: 'hook', h2: 'run', b1: 'jeep', b2: 'loan', b3: 'sim', x1: 'chase', c1: 'save', r1: 'call', r2: 'block', r3: 'erase', r4: 'report', c2: 'comment', z1: 'cta' };
const CHIPY = 300, BY = '#ffd040', BR = '#ff4a5a', BG = '#2ee07a', BB = '#7cc4ff';
const subAt = (t, cuts) => { let k = 0; for (let i = 0; i < cuts.length; i++) if (t >= cuts[i]) k = i + 1; return [k, k ? cuts[k - 1] : -1]; };
const lit = amb => { const k_ = keep(); lightPass(amb || '#8a8aa8'); k_(); };
const flash = (t, t0, d = .3, col = '255,255,255') => { const q = t - t0; if (q < 0 || q > d) return; reset(); g.fillStyle = `rgba(${col},${1 - q / d})`; g.fillRect(0, 0, W, H); };
const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const bgc = c => { g.fillStyle = c; g.fillRect(-900, -1400, 2880, 5000); };
function shot(t, t0, dur, A, B, o = {}) { const p = eio(clamp((t - t0) / dur)), d = t - t0, hand = o.hand === undefined ? 4 : o.hand, wh = o.whip ? o.whip * Math.exp(-d * 14) : 0;
  const hx = (Math.sin(t * 1.7) + Math.sin(t * 2.9 + 1) * .5) * hand, hy = (Math.cos(t * 1.3) + Math.sin(t * 3.7) * .4) * hand * .8;
  cam(lerp(A[0], B[0], p) + hx + wh, lerp(A[1], B[1], p) + hy, lerp(A[2], B[2], p), lerp(A[3] || 0, B[3] || 0, p) + (o.whip ? Math.exp(-d * 14) * .03 : 0), o.shake || 0, t); }
const jolt = (t, t0, amp = 30) => t < t0 ? 0 : amp * Math.exp(-(t - t0) * 5);
function bigX(t, t0, x = CX, y = 1000, s = 1) { const q = (t - t0) / .35; if (q < 0) return; reset(); g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = BR; g.lineWidth = 46; g.lineCap = 'round'; g.shadowColor = BR; g.shadowBlur = 30; const a = clamp(q * 2), b = clamp(q * 2 - 1);
  g.beginPath(); g.moveTo(-260, -260); g.lineTo(lerp(-260, 260, a), lerp(-260, 260, a)); if (b > 0) { g.moveTo(260, -260); g.lineTo(lerp(260, -260, b), lerp(-260, 260, b)); } g.stroke(); g.restore(); }
// speed lines behind a fast move
function snSpeed(t, a = 1) { reset(); g.save(); g.globalAlpha = a; g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 5; g.beginPath(); for (let i = 0; i < 18; i++) { const y = snH(i) * H, x = ((snH(i + 3) * 1600 - t * 2600) % 1600 + 1600) % 1600 - 300; g.moveTo(x, y); g.lineTo(x + 220, y); } g.stroke(); g.restore(); }
// OTP bubbles popping next to a point
function snOtp(t, t0, x, y) { for (let k = 0; k < 4; k++) { const a = ss(clamp((t - t0 - k * .35) / .2)); if (a <= 0) continue; const by = y - k * 110; g.save(); g.translate(x + (k % 2) * 30, by); g.scale(a, a); snR(0, -40, 300, 80, '#fff', 5, 24); snT('OTP: ' + ['4••9•7', '•3•51•', '7•2••4', '•6•8•1'][k], 150, 2, 36, '#2f7de1'); g.restore(); } }

// ---- h1: the balance drains on frame 1; then the grab at the back of the jeep ----
// the thief's arm whipping the phone out of frame: a dark sleeve, a hand, the lit phone, ghost trails behind
function snWhip(t, t0) { const q = clamp((t - t0) / .42), e = 1 - Math.pow(1 - q, 3);
  for (let gI = 3; gI >= 0; gI--) { const ee = 1 - Math.pow(1 - clamp(q - gI * .07), 3), x = lerp(780, 1400, ee), y = lerp(860, 700, ee); g.save(); g.globalAlpha = gI ? .22 : 1;
    line([[1500, 560], [x, y]], 96, SNK); line([[1500, 560], [x, y]], 82, '#2b2d36'); circ(x, y, 50, SNK); circ(x, y, 44, '#a8714a');
    g.translate(x - 20, y - 70); g.rotate(-.35); snR(-34, -64, 68, 128, '#1f2230', 6, 12); snR(-26, -54, 52, 104, '#2f7de1', 0, 8); g.restore(); }
  reset(); g.save(); g.globalAlpha = .7 * (1 - q); g.strokeStyle = '#fff'; g.lineWidth = 7; g.beginPath(); for (let i = 0; i < 14; i++) { const y = 520 + i * 50, x0 = 700 + snH(i) * 200; g.moveTo(x0, y); g.lineTo(x0 + 400 + snH(i + 4) * 300, y - 40); } g.stroke(); g.restore(); }
// a stamp slammed onto the frame
function snSlam(t, t0, s1, col, y = 900, size = 190) { const q = t - t0; if (q < 0) return; const k = 1 + 2.2 * (1 - ss(clamp(q / .16))); reset(); g.save(); g.translate(CX, y); g.rotate(-.08); g.scale(k, k); g.globalAlpha = clamp(q / .06);
  g.font = `${size}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = size * .14; g.strokeStyle = '#120608'; g.strokeText(s1, 0, 0); g.shadowColor = col; g.shadowBlur = 50; g.fillStyle = col; g.fillText(s1, 0, 0); g.restore(); }

// ---- h1: frame 1 is the grab itself, in his face; the balance drains; ₱0.00 slams down ----
S.hook = (t, u) => { const kU = wx('h1', 'ubos'), kP = Math.min(.75, kU - .5), [k, k0] = subAt(t, [kP, kU - .1]);
  if (!k) { CAPY = 1640; shot(t, 0, kP, [540, 900, 1.18], [540, 880, 1.32], { shake: 22 * Math.exp(-t * 4) + 4, hand: 0 }); snStreet(t, 2600, { rain: true }); dof(6); g.fillStyle = 'rgba(255,40,60,.18)'; g.fillRect(-900, -900, 2900, 3800);
    snA('paolo', 470, 2330, 2.75, t, { expr: 'shock', L: 'up', R: 'holdUp' }, { bob: 0 }); snWhip(t, .1); L(540, 700, 900, '255,220,190', 1, .25); L(1000, 700, 600, '255,60,70', .9, .35); lit('#7a6a88');
    reset(); g.strokeStyle = `rgba(255,40,60,${.55 + .35 * Math.sin(t * 30)})`; g.lineWidth = 30; g.strokeRect(15, 15, W - 30, H - 30); { const q = t - .1; if (q >= 0 && q < .14) { reset(); g.fillStyle = `rgba(255,240,240,${.45 * (1 - q / .14)})`; g.fillRect(0, 0, W, H); } }
    chip('NA-SNATCH ANG PHONE MO', CX, CHIPY, t, -.3, BR, 70, { out: kP + .1 }); return; }
  if (k === 1) { CAPY = 1640; shot(t, k0, kU - k0, [540, 900, 1.5], [540, 900, 1.08], { shake: 8, hand: 0 }); bgc('#1a060c'); const p = ss(clamp((t - k0) / (kU - k0 + .2))); snPhone(t, 'bal', { v: Math.round(18450 * (1 - p)), n: (t - k0) * 7, rot: Math.sin(t * 40) * .01 });
    reset(); if (Math.sin(t * 22) > 0) { g.strokeStyle = 'rgba(255,60,70,.85)'; g.lineWidth = 30; g.strokeRect(15, 15, W - 30, H - 30); } amCut(t, k0); flash(t, k0, .12, '255,60,70');
    chip('10 MINUTO', CX, 1470, t, k0 + .02, BR, 90, { out: kU }); return; }
  CAPY = 1700; shot(t, k0, 2, [560, 960, 1.35], [600, 940, 1.15], { shake: jolt(t, k0, 26), whip: 180 });
  snStreet(t, t * 120); dof(4); snJeepBack(t, { pass: 1 }); snA('paolo', 330, 1340, .95, t, { expr: 'shock', L: 'up', R: 'up' });
  snA('snatcher', 820 + (t - k0) * 600, 1700, 1.6, t, { expr: 'smirk', R: 'holdUp', propR: 'cpw', walk: t * 3.4 }); snSpeed(t, .6);
  L(540, 500, 900, '255,220,150', 1, .2); L(800, 1100, 700, '255,90,90', .6, .2); lit('#6a6a90'); amCut(t, k0); flash(t, k0, .18, '255,40,60');
  reset(); g.fillStyle = 'rgba(30,0,6,.35)'; g.fillRect(0, 0, W, H); snSlam(t, k0 + .02, '₱0.00', '#ff3a4a', 900, 230); snSlam(t, k0 + .3, 'UBOS', '#ffd040', 1130, 130); };

// ---- h2: he runs off down Recto; then the x-ray of what he really took ----
S.run = (t, u) => { const kL = wx('h2', 'laman'), [k, k0] = subAt(t, [kL - .1]); CAPY = 1700;
  if (!k) { shot(t, T('h2'), 3, [540, 1000, 1.0], [540, 960, 1.12]); snStreet(t, 300 + t * 520); snJeep(-150, 1520, .55, t, { heads: 1 }); dof(2);
    snA('snatcher', 560, 1820, lerp(1.6, 2.0, ss(clamp((t - T('h2')) / 2.5))), t, { expr: 'sly', R: 'holdUp', propR: 'cpw', walk: t * 2.8 }); L(540, 900, 900, '255,200,150', 1, .2); lit('#6a6a90');
    chip('HINDI ANG PHONE ANG HABOL', CX, CHIPY, t, T('h2') + .05, BR, 64, { out: kL - .2 }); return; }
  shot(t, k0, 2.5, [540, 900, 1.2], [540, 920, 1.0], { whip: -200 }); snXray(t, (t - k0) / 1.2); amCut(t, k0); chip('ANG LAMAN NITO', CX, CHIPY - 40, t, k0 + .05, BB, 70, { out: E('h2') + .3 }); };

// ---- b1: Manila at night; Paolo inside the jeep, shocked; the transfers ----
S.jeep = (t, u) => { const kN = wx('b1', 'nadukutan'), kF = wx('b1', 'forty'), kT = wx('b1', 'tapos'), [k, k0] = subAt(t, [kN - .1, kF - .1]); CAPY = 1720;
  if (!k) { shot(t, T('b1'), 3, [540, 1000, 1.15], [540, 960, 1.0]); snStreet(t, 900 + t * 60); snJeep(420 + (t - T('b1')) * 70, 1560, .72, t, { heads: 1, sign: 'QUIAPO · RECTO' }); L(540, 1000, 900, '255,210,150', 1, .2); lit('#7a7aa0');
    chip('MAYNILA, 7 PM', CX, CHIPY, t, T('b1') + .05, BY, 76, { out: kN - .2 }); return; }
  if (k === 1) { shot(t, k0, 2.5, [540, 1000, 1.45], [540, 980, 1.25], { shake: jolt(t, k0, 12) }); snJeepIn(t);
    snA('joy', 200, 1380, 1.0, t, { pose: 'sit', expr: 'shock', L: 'mouth' }); snA('lola', 880, 1380, 1.0, t, { pose: 'sit', expr: 'scared' });
    snA('paolo', 540, 1420, 1.15, t, { pose: 'sit', expr: 'shock', L: 'up', R: 'up' }); snBench(1400); lit('#8a7a90'); amCut(t, k0); chip('NADUKUTAN', CX, CHIPY, t, k0 + .05, BR, 80, { out: kF - .2 }); return; }
  shot(t, k0, 3, [540, 920, 1.05], [540, 900, 1.15]); bgc('#101428'); snPhone(t, 'tx', { n: 1 + clamp((t - kT) / .3) * 1 + clamp((t - k0) / .3) - 1 }); lit('#c0c0d8'); amCut(t, k0);
  chip('-₱40,000', CX, CHIPY, t, k0 + .05, BR, 90, { out: kT - .1 }); chip('-₱49,000', CX, CHIPY, t, kT, BR, 90, { out: E('b1') + .3 }); };

// ---- b2: the loan, stamped; Paolo under a shop sign, sinking ----
S.loan = (t, u) => { const kL = wx('b2', 'nagloan'), kT = wx('b2', 'twenty'), [k, k0] = subAt(t, [kT - .1]); CAPY = 1720;
  if (!k) { shot(t, T('b2'), 2.5, [540, 900, 1.0], [540, 900, 1.12], { shake: jolt(t, kL + .45, 14) }); bgc('#101428'); snPhone(t, 'loan', { st: t - kL - .2 }); lit('#c0c0d8');
    chip('NAG-LOAN SA PANGALAN MO', CX, CHIPY, t, T('b2') + .05, BY, 60, { out: kT - .2 }); return; }
  shot(t, k0, 3, [540, 820, 1.7], [540, 800, 1.95]); snStreet(t, 1500, { rain: true }); dof(5); snA('paolo', 540, 1500, 1.25, t, { expr: 'sad', L: 'chin' }); L(540, 700, 800, '255,120,90', 1, .25); lit('#6a6a90'); amCut(t, k0);
  chip('LOAN: ₱25,000', CX, CHIPY, t, k0 + .05, BR, 84, { out: E('b2') + .3 }); };

// ---- b3: the SIM becomes a key; the OTPs land on the thief's screen in the alley ----
S.sim = (t, u) => { const kS = wx('b3', 'susi'), kD = wx('b3', 'dumarating'), [k, k0] = subAt(t, [kD - .1]); CAPY = 1720;
  if (!k) { shot(t, T('b3'), 3, [540, 1000, 1.0], [540, 1050, 1.15]); snSim(t, (t - kS) / .5, 0); L(540, 900, 900, '255,220,140', 1, .25); lit('#9a90b0');
    chip('PAANO?', CX, CHIPY, t, T('b3') + .05, BY, 90, { out: kS - .2 }); chip('ANG SIM MO = SUSI', CX, CHIPY, t, kS - .05, BY, 74, { out: kD - .2 }); return; }
  shot(t, k0, 3, [540, 1100, 1.05], [560, 1050, 1.25]); snAlley(t); snA('snatcher', 440, 1840, 1.7, t, { expr: 'smirk', R: 'holdUp', propR: 'cpw' }); L(560, 900, 500, '150,200,255', 1, .3); snOtp(t, k0 + .2, 600, 820);
  lit('#8a8aa8'); amCut(t, k0); chip('DOON DUMARATING ANG OTP', CX, CHIPY, t, k0 + .05, BR, 60, { out: E('b3') + .3 }); };

// ---- x1: Paolo chases; he stops (red X); the countdown ----
S.chase = (t, u) => { const kH = wx('x1', 'huwag'), kB = wx('x1', 'bawat'), [k, k0] = subAt(t, [kH - .1, kB - .1]); CAPY = 1720;
  if (k < 2) { const run = !k; shot(t, k ? k0 : T('x1'), 2, [540, 1000, 1.0], [540, 960, k ? 1.2 : 1.1], { shake: run ? 6 : jolt(t, k0, 14) }); snStreet(t, 2200 + (run ? t * 700 : kH * 700)); if (run) snSpeed(t, .4);
    snA('paolo', 540, 1860, 1.85, t, run ? { expr: 'angry', walk: t * 3.2, R: 'point' } : { expr: 'shock', walk: null }); L(540, 900, 900, '255,200,150', 1, .2); lit('#6a6a90');
    if (k) { bigX(t, k0, CX, 980, .9); chip('HUWAG HABULIN', CX, CHIPY, t, k0 + .05, BR, 84, { out: kB - .2 }); } amCut(t, k0); return; }
  shot(t, k0, 3, [540, 900, 1.1], [540, 920, 1.0]); snClock(t, k0); amCut(t, k0); chip('BAWAT MINUTO, MAY NALALABAS', CX, CHIPY - 60, t, k0 + .05, BY, 56, { out: E('x1') + .3 }); };

// ---- c1: the card with the order; save ----
S.save = (t, u) => { CAPY = 1760; shot(t, T('c1'), 4, [540, 960, .98], [540, 940, .9]); snCard(t, (t - T('c1')) / 1.6); lit('#c8c4d0'); railIcon('save', t, T('c1') + .2, 1290); chip('I-SAVE MO ITO', CX, CHIPY - 120, t, T('c1') + .05, BY, 76, { out: E('c1') + .3 }); };

// ---- r1: Aling Nena lends her phone through the mesh; 2-8-8-2; locked ----
const NENA_WIN = t => () => snA('nena', 600, 1640, 1.15, t, { expr: 'nervous', R: 'point', propR: 'cp' }, { flip: 1 });
S.call = (t, u) => { const kT = wx('r1', 'two'), kL = wx('r1', 'ipalock'), [k, k0] = subAt(t, [kT - .2, kL - .1]); CAPY = 1760;
  if (!k) { shot(t, T('r1'), 3, [540, 1000, 1.0], [540, 960, 1.1]); snStore(t, { gap: 1, nena: NENA_WIN(t) }); snA('paolo', 250, 1980, 1.75, t, { expr: 'nervous', R: 'point' }, { o: { eyebags: true } }); lit('#a09ab0');
    chip('1. I-LOCK ANG GCASH AT BANGKO', CX, 1480, t, T('r1') + .05, BB, 56, { out: kT - .3 }); return; }
  if (k === 1) { shot(t, k0, 2, [540, 900, 1.1], [540, 900, 1.0]); bgc('#141626'); const n = clamp(Math.floor((t - k0 - .1) / .22) + 1, 0, 4), s = '2882'.slice(0, n); snPhone(t, 'dial', { s, hit: n ? s[n - 1] : '' }); lit('#d0d0e0'); amCut(t, k0);
    chip('GCASH: 2882', CX, CHIPY - 120, t, k0 + .05, BB, 80, { out: kL - .2 }); return; }
  shot(t, k0, 2.5, [540, 900, 1.15], [540, 900, 1.0]); bgc('#141626'); snPhone(t, 'lock', { k: (t - k0 - .2) / .7 }); lit('#d0d0e0'); amCut(t, k0); flash(t, k0 + .9, .25, '46,224,122');
  chip('IPA-LOCK ANG ACCOUNT', CX, CHIPY - 120, t, k0 + .05, BG, 66, { out: E('r1') + .3 }); };

// ---- r2: Paolo on the borrowed phone; the SIM snaps ----
S.block = (t, u) => { const kB = wx('r2', 'ipablock'), [k, k0] = subAt(t, [kB - .1]); CAPY = 1760;
  if (!k) { shot(t, T('r2'), 2.5, [540, 860, 1.5], [540, 840, 1.7]); snStore(t, {}); dof(4); snA('paolo', 540, 1760, 1.5, t, { expr: 'nervous', R: 'holdUp', propR: 'cp' }, { o: { eyebags: true } }); lit('#a09ab0');
    chip('2. I-BLOCK ANG SIM', CX, 1480, t, T('r2') + .05, BR, 76, { out: kB - .2 }); return; }
  shot(t, k0, 2.5, [540, 950, 1.0], [540, 950, 1.12], { shake: jolt(t, k0 + .35, 16) }); snSim(t, 0, ss(clamp((t - k0 - .3) / .35))); bigX(t, k0 + .5, CX, 900, .8); lit('#9a90b0'); amCut(t, k0);
  reset(); snR(140, 1440, 800, 110, 'rgba(20,22,38,.85)', 4, 20); snT('GLOBE 211  ·  SMART *888  ·  DITO 185', CX, 1496, 44, '#fff4c8'); chip('WALA NANG OTP', CX, CHIPY - 120, t, k0 + .05, BR, 76, { out: E('r2') + .3 }); };

// ---- r3: the pisonet; ERASE; the thief's screen goes white ----
S.erase = (t, u) => { const kU = wx('r3', 'burahin'), kF = wx('r3', 'find'), [k, k0] = subAt(t, [kU - .1, kF + .25]); CAPY = 1760;
  if (!k) { shot(t, T('r3'), 2.5, [540, 1000, 1.05], [540, 980, 1.2]); snPiso(t); dof(3); snA('paolo', 540, 1700, 1.45, t, { pose: 'sit', expr: 'think' }); snLaptop(t); lit('#5a6a90');
    chip('3. I-LOCK AT I-ERASE', CX, CHIPY - 120, t, T('r3') + .05, BG, 70, { out: kU - .2 }); return; }
  if (k === 1) { shot(t, k0, 2.5, [540, 900, 1.0], [540, 900, 1.1]); bgc('#141626'); snPhone(t, 'find', { sec: t > k0 + .4, k: t > kF ? 1 : 0, hand: false }); lit('#d0d0e0'); amCut(t, k0);
    chip('FIND MY DEVICE', CX, CHIPY - 120, t, k0 + .05, BB, 70, { out: E('r3') - .4 }); return; }
  shot(t, k0, 2, [540, 1100, 1.2], [540, 1080, 1.35], { shake: jolt(t, k0, 10) }); snAlley(t); snA('snatcher', 520, 1840, 1.7, t, { expr: 'shock', R: 'holdUp', propR: 'cp' }); L(640, 800, 500, '255,255,255', 1, .5); lit('#8a8aa8'); flash(t, k0, .35); amCut(t, k0);
  chip('BURADO NA', CX, CHIPY, t, k0 + .05, BG, 80, { out: E('r3') + .3 }); };

// ---- r4: the police desk; the blotter ----
S.report = (t, u) => { const kP = wx('r4', 'pulis'), [k, k0] = subAt(t, [kP - .15]); CAPY = 1760;
  if (!k) { shot(t, T('r4'), 2.5, [540, 980, 1.0], [540, 960, 1.1]); snDesk(t); snA('reyes', 640, 1500, 1.15, t, { expr: 'stern', R: 'holdUp', propR: 'blotter' }); snDeskFront(); snA('paolo', 190, 1980, 1.6, t, { expr: 'nervous' }, { o: { eyebags: true } }); lit('#b0c0b8');
    chip('4. REPORT: 1326', CX, CHIPY - 120, t, T('r4') + .05, BY, 80, { out: kP - .2 }); return; }
  shot(t, k0, 2.5, [640, 760, 1.7], [640, 780, 1.9]); snDesk(t); snA('reyes', 640, 1500, 1.15, t, { expr: 'neutral', R: 'holdUp', propR: 'blotter', talk: (Math.sin(t * 14) + 1) / 2 }); snDeskFront(); lit('#b0c0b8'); amCut(t, k0);
  chip('AT BLOTTER SA PULIS', CX, CHIPY - 120, t, k0 + .05, BY, 70, { out: E('r4') + .3 }); };

// ---- c2: his new phone, the wallet locked; comment ----
S.comment = (t, u) => { const kO = wx('c2', 'oo'), [k, k0] = subAt(t, [kO - .2]); CAPY = 1760;
  if (!k) { shot(t, T('c2'), 2.5, [540, 1000, 1.05], [540, 960, 1.2]); snRoom(t); snA('paolo', 540, 1960, 1.8, t, { expr: 'smile', R: 'holdUp', propR: 'cpw' }); lit('#a0a0c0');
    chip('NAKA-LOCK BA ANG GCASH MO?', CX, CHIPY - 120, t, T('c2') + .05, BY, 60, { out: kO - .2 }); return; }
  shot(t, k0, 3, [540, 900, 1.1], [540, 900, 1.0]); bgc('#141626'); snPhone(t, 'home', { lock: clamp((t - k0) / .5) }); lit('#d0d0e0'); amCut(t, k0);
  railIcon('comment', t, k0 + .1, 1290); chip('OO O HINDI?', CX, CHIPY - 120, t, k0 + .05, BG, 92, { out: E('c2') + .3 }); };

// ---- z1: Joy with her phone by the jeep window, a hand reaching in; then the narrator ----
S.cta = (t, u) => { const sn = wx('z1', 'isend'), kj = wx('z1', 'naka'), dk = wx('z1', 'dark'), [k, k0] = subAt(t, [kj - .1, dk - .1]);
  if (k < 2) { CAPY = 1760; if (!k) shot(t, T('z1'), 4, [420, 960, 1.4], [400, 940, 1.6]); else { shot(t, k0, 2, [330, 1020, 2.4], [330, 980, 2.8], { shake: 10 * Math.exp(-(t - k0) * 6) }); } snJeepIn(t); snA('lola', 880, 1380, 1.0, t, { pose: 'sit', expr: 'sleepy' });
    snA('joy', 330, 1380, 1.0, t, { pose: 'sit', expr: 'smile', R: 'holdUp', propR: 'cpw' }); snBench(1380); 
    lit('#8a7a90'); if (k) { amCut(t, k0); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(255,40,60,${.1 + .08 * Math.sin(t * 9)})`; g.fillRect(0, 0, 1080, 1920); g.restore(); } railIcon('share', t, sn - .1, 1430); chip('I-SEND SA LAGING NAKA-CP SA JEEP', CX, CHIPY - 120, t, sn - .05, BY, 52, { out: dk - .15 }); return; }
  CAPY = 1500; cam(540, 960, lerp(1.0, 1.08, eio(clamp((t - k0) / 3))), 0, 0, t); snStreet(t, 4000 + t * 40); dof(7); cam(540, 960, 1, 0, 0, t); lit('#6a6a90'); amHost(t, 540, 3900, 1.5, { enter: k0, lean: k0 + 1.2 }); amCut(t, k0); bigCard(t, k0, 'DARK PSYCHE', 'NANDITO AKO PARA SABIHIN', BY); };
