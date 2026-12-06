const S = {};
let CAPY = 1330;
const SCN = { h1: 'hook', h2: 'morning', b1: 'house', b2: 'took', b3: 'nobody', x1: 'chase', c1: 'save', r1: 'still', r2: 'lockroom', r3: 'call', r4: 'lockup', c2: 'comment', z1: 'cta' };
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

// ================= scenes: AKYAT-BAHAY. Ninanakawan na pala kayo habang tulog kayo. The family in Antipolo, the CCTV, the chase, the four steps. =================
const ZZ = (t, x, y) => { for (let i = 0; i < 3; i++) { const q = (t * .6 + i / 3) % 1; g.save(); g.globalAlpha = 1 - q; snT('Z', x + q * 60 + i * 10, y - q * 160, 40 + i * 14, '#e9f4ff'); g.restore(); } };
const redPulse = (t, a = .55) => { reset(); g.strokeStyle = `rgba(255,40,60,${a + .3 * Math.sin(t * 30)})`; g.lineWidth = 30; g.strokeRect(15, 15, W - 30, H - 30); };

// ---- the warning intro: an emergency-alert card on frame 1 (red hazard stripes, the warning triangle, BABALA), then a blinking alert banner over the CCTV; glitch tears on the cuts ----
function akTear(t, t0, d = .14, amt = 60) { const q = t - t0; if (q < 0 || q > d) return; const cv = g.canvas, e = 1 - q / d; reset();
  for (let k = 0; k < 7; k++) { const y = Math.floor(snH(k + Math.floor(t * 30)) * H), h = 40 + snH(k + 9) * 160, dx = (snH(k + 3 + Math.floor(t * 60)) - .5) * 2 * amt * e; g.drawImage(cv, 0, y, W, h, dx, y, W, h); }
  g.globalCompositeOperation = 'screen'; g.globalAlpha = .35 * e; g.drawImage(cv, 10 * e, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; }
function akStripes(y, h, off) { g.save(); g.beginPath(); g.rect(0, y, W, h); g.clip(); g.fillStyle = '#f2c81e'; g.fillRect(0, y, W, h); g.fillStyle = '#0b0b0d';
  for (let x = -h * 2 - 80 + (((off % 80) + 80) % 80); x < W + h; x += 80) { g.beginPath(); g.moveTo(x, y + h); g.lineTo(x + 40, y + h); g.lineTo(x + 40 + h, y); g.lineTo(x + h, y); g.fill(); } g.restore(); }
function akTri(x, y, r, col) { g.save(); g.translate(x, y); g.lineJoin = 'round'; g.beginPath(); g.moveTo(0, -r); g.lineTo(r * .95, r * .68); g.lineTo(-r * .95, r * .68); g.closePath(); g.fillStyle = col; g.fill(); g.lineWidth = r * .1; g.strokeStyle = '#0b0b0d'; g.stroke();
  g.fillStyle = '#0b0b0d'; g.beginPath(); g.roundRect(-r * .08, -r * .48, r * .16, r * .72, r * .06); g.fill(); g.beginPath(); g.arc(0, r * .43, r * .1, 0, Math.PI * 2); g.fill(); g.restore(); }
function akWarn(t, end) { const on = Math.floor(t * 7) % 2 === 0; reset();
  if (t < .42) { // frame 1: the alert card over the dark CCTV
    const k = back(clamp(t / .12 + .35), 2); g.fillStyle = 'rgba(40,0,6,.78)'; g.fillRect(0, 0, W, H); g.fillStyle = `rgba(255,30,50,${on ? .22 : .08})`; g.fillRect(0, 0, W, H);
    akStripes(150, 70, t * 600); akStripes(H - 220, 70, -t * 600);
    g.save(); g.translate(CX, 820); g.scale(k, k); akTri(0, -170, 190, on ? '#ffd23a' : '#ff3a4a');
    g.font = '210px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 26; g.strokeStyle = '#0b0b0d'; g.strokeText('BABALA', 0, 170); g.fillStyle = '#fff'; g.shadowColor = '#ff2a3a'; g.shadowBlur = 40; g.fillText('BABALA', 0, 170); g.shadowBlur = 0;
    g.font = '64px Anton'; g.lineWidth = 12; g.strokeText('TOTOONG NANGYARI', 0, 320); g.fillStyle = '#ffd23a'; g.fillText('TOTOONG NANGYARI', 0, 320); g.restore(); return; }
  if (t > end) return; // then a compact blinking alert banner on top of the CCTV
  const y = 290, h = 96; g.fillStyle = on ? '#e01e32' : '#a8121f'; g.fillRect(0, y, W, h); akStripes(y - 18, 18, t * 400); akStripes(y + h, 18, -t * 400);
  akTri(150, y + h / 2 + 4, 36, '#ffd23a'); g.font = '62px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText('BABALA: TOTOONG CCTV', CX + 30, y + h / 2 + 4); }

// ---- h1: frame 1 is the CCTV: the family asleep, the thief standing at the bedside table, taking the phone; on "tulog", his face turns to the lens ----
S.hook = (t, u) => { const kT = wx('h1', 'tulog'), [k, k0] = subAt(t, [kT - .1]); CAPY = 1640;
  if (!k) { shot(t, 0, kT, [770, 1250, 1.2], [810, 1220, 1.34], { shake: 18 * Math.exp(-t * 5) + 2, hand: 0 }); akBedroom(t, { noPhone: t > .5 });
    snA('akyat', AKX, AKY, 1.05, t, { expr: 'sly', R: 'holdUp', propR: t > .5 ? 'phone' : null, L: 'hang' }, { bob: 0 }); L(1100, 1000, 500, '150,200,255', 1, .2); lit('#5a6a8a'); akCCTV(t, { sec: 47 + t });
    { const q = t - .05; if (q >= 0 && q < .14) { reset(); g.fillStyle = `rgba(230,255,230,${.12 * (1 - q / .14)})`; g.fillRect(0, 0, W, H); } } redPulse(t, .4);
    chip('MAY TAO SA KWARTO MO', CX, CHIPY + 180, t, .45, BR, 70, { out: kT - .15 }); akWarn(t, kT - .1); akTear(t, .38, .16, 90); return; }
  shot(t, k0, 2, [1080, 1010, 2.0], [1090, 990, 2.3], { shake: jolt(t, k0, 26) }); akBedroom(t, { noPhone: 1 }); snA('akyat', AKX, AKY, 1.05, t, { expr: 'smirk', R: 'holdUp', propR: 'phone', look: -1 }, { bob: 0 }); lit('#5a6a8a'); akCCTV(t, { sec: 49 + t });
  amCut(t, k0); flash(t, k0, .16, '255,60,70'); redPulse(t); reset(); snSlam(t, k0 + .05, '3:12 AM', '#ff3a4a', 1300, 170); akTear(t, k0, .14, 70); };

// ---- h2: the same room in the morning, nothing seems wrong; then the phone playing back the CCTV ----
S.morning = (t, u) => { const kK = wx('h2', 'kinabukasan'), [k, k0] = subAt(t, [kK - .1]); CAPY = 1700;
  if (!k) { shot(t, T('h2'), 2.5, [720, 1230, 1.2], [740, 1220, 1.32]); akBedroom(t, { noPhone: 1, noWallet: 1, noBags: 1 }); L(1060, 500, 1000, '255,230,160', 1, .45); L(500, 1100, 900, '255,220,170', .8, .2); lit('#a09888'); ZZ(t, 720, 980);
    chip('HINDI NIYO ALAM', CX, CHIPY, t, T('h2') + .05, BY, 76, { out: kK - .2 }); return; }
  shot(t, k0, 2.5, [540, 900, 1.15], [540, 900, 1.0], { whip: 180 }); akPlayback(t, { k: (t - k0) / 1.6 }); lit('#c0c0d8'); amCut(t, k0); chip('KINABUKASAN, SA CCTV', CX, CHIPY - 60, t, k0 + .05, BR, 64, { out: E('h2') + .3 }); };

// ---- b1: the house in Antipolo at night; the CCTV wide; the x-ray plan with his path to the bedroom ----
S.house = (t, u) => { const kN = wx('b1', 'nakunan'), kL = wx('b1', 'loob'), [k, k0] = subAt(t, [kN - .1, kL - .1]); CAPY = 1720;
  if (!k) { shot(t, T('b1'), 3, [540, 1000, 1.15], [540, 980, 1.0]); akHouse(t); lit('#6a6a90'); chip('ANTIPOLO, FEB 2026', CX, CHIPY, t, T('b1') + .05, BY, 76, { out: kN - .2 }); return; }
  if (k === 1) { shot(t, k0, 2.5, [880, 1240, 1.15], [900, 1220, 1.25]); akBedroom(t, {}); snA('akyat', lerp(1500, AKX, ss(clamp((t - k0) / 1.6))), AKY, 1.05, t, { expr: 'sly', walk: t * 2.4 }, { bob: 0 }); lit('#5a6a8a'); akCCTV(t, { sec: 30 + (t - k0) }); amCut(t, k0);
    chip('NAKUNAN NG CCTV', CX, CHIPY, t, k0 + .05, BG, 76, { out: kL - .2 }); return; }
  shot(t, k0, 3, [540, 1000, 1.0], [480, 820, 1.25]); akPlan(t, (t - k0) / 1.8); lit('#9ab0d0'); amCut(t, k0); chip('SA LOOB MISMO NG KWARTO', CX, CHIPY - 60, t, k0 + .05, BR, 62, { out: E('b1') + .3 }); };

// ---- b2: his hand takes the phone off the table; the haul stamps in on each number ----
S.took = (t, u) => { const kK = wx('b2', 'kinuha'), kT = wx('b2', 'twenty'), k3 = wx('b2', 'tatlong'), k2 = wx('b2', 'dalawang'), [k, k0] = subAt(t, [kT - .1]); CAPY = 1720;
  if (!k) { shot(t, T('b2'), 2.5, [540, 900, 1.05], [560, 860, 1.2]); akTake(t, (t - kK - .1) / .9); lit('#8a7a70'); chip('KINUHA ANG PHONE', CX, CHIPY, t, T('b2') + .05, BR, 76, { out: kT - .2 }); return; }
  shot(t, k0, 3, [540, 960, 1.05], [540, 960, .98], { shake: jolt(t, kT, 12) + jolt(t, k3, 12) + jolt(t, k2, 12) }); akHaul(t, k0, [0, k3 - k0 - .05, k2 - k0 - .05]); lit('#c8c4d0'); amCut(t, k0); };

// ---- b3: nobody woke: the family asleep, Zzz; then the CCTV playback the next day ----
S.nobody = (t, u) => { const kN = wx('b3', 'nakita'), [k, k0] = subAt(t, [kN - .1]); CAPY = 1720;
  if (!k) { shot(t, T('b3'), 2.5, [540, 1150, 1.45], [560, 1140, 1.65]); akBedroom(t, { noPhone: 1, noWallet: 1, noBags: 1 }); lit('#4a5a7a'); ZZ(t, 700, 1010); ZZ(t + .7, 740, 950);
    chip('WALANG NAGISING', CX, CHIPY, t, T('b3') + .05, BY, 80, { out: kN - .2 }); return; }
  shot(t, k0, 2.5, [540, 900, 1.0], [540, 900, 1.12]); akPlayback(t, { k: .3 + (t - k0) / 2.5 }); lit('#c0c0d8'); amCut(t, k0); chip('NAKITA LANG SA CCTV', CX, CHIPY - 60, t, k0 + .05, BG, 66, { out: E('b3') + .3 }); };

// ---- x1: the second house; Jun wakes; the chase down the alley; the paltik; the shot into the tricycle ----
S.chase = (t, u) => { const kN = wx('x1', 'nagising'), kH = wx('x1', 'hinabol'), kB = wx('x1', 'baril'), kP = wx('x1', 'pinaputok'), [k, k0] = subAt(t, [kN - .1, kH - .1, kB - .1, kP - .1]); CAPY = 1720;
  if (!k) { shot(t, T('x1'), 2.5, [540, 1000, 1.0], [540, 980, 1.12]); akHouse(t, { win: '#ffd98a' }); lit('#6a6a90'); chip('ISA PANG BAHAY', CX, CHIPY, t, T('x1') + .05, BY, 76, { out: kN - .2 }); return; }
  if (k === 1) { shot(t, k0, 2, [560, 1170, 1.6], [580, 1160, 1.85], { shake: jolt(t, k0, 16) }); akBedroom(t, { who: [null, 'jun'], awake: 'jun', awakeExpr: 'shock', noBags: 1, noPhone: 1 }); lit('#5a6a8a'); amCut(t, k0);
    chip('NAGISING ANG MAY-ARI', CX, CHIPY, t, k0 + .05, BY, 70, { out: kH - .2 }); return; }
  if (k === 2) { shot(t, k0, 2, [540, 1000, 1.0], [540, 960, 1.12], { shake: 6 }); snAlley(t); snA('akyat', 720, 1360, .6, t, { expr: 'sly', walk: t * 3.6 }); snSpeed(t, .35);
    snA('jun', 330, 1900, 1.7, t, { expr: 'angry', walk: t * 3.4, L: 'point' }); L(540, 660, 700, '255,220,150', 1, .3); lit('#7a7a98'); amCut(t, k0); chip('HINABOL', CX, CHIPY, t, k0 + .05, BR, 90, { out: kB - .2 }); return; }
  if (k === 3) { shot(t, k0, 2, [540, 920, 1.25], [540, 920, 1.05], { whip: -200 }); akGun(t); lit('#9a8a8a'); amCut(t, k0); chip('MAY BARIL PALA', CX, CHIPY, t, k0 + .05, BR, 80, { out: kP - .2 }); return; }
  shot(t, k0, 2, [540, 1000, 1.05], [540, 1000, 1.15], { shake: jolt(t, kP + .05, 34) }); akTrike(t, k0, kP + .05); lit('#7a7a98'); amCut(t, k0); chip('PINAPUTOK', CX, CHIPY, t, kP + .05, BR, 96, { out: E('x1') + .3 }); };

// ---- c1: the card with the steps; save ----
S.save = (t, u) => { CAPY = 1760; shot(t, T('c1'), 4, [540, 960, .98], [540, 940, .9]); akCard(t, (t - T('c1')) / 1.6); lit('#c8c4d0'); railIcon('save', t, T('c1') + .2, 1290); chip('I-SAVE MO ITO', CX, CHIPY - 120, t, T('c1') + .05, BY, 76, { out: E('c1') + .3 }); };

// ---- r1: Ramon awake in the dark, still; the thief a shadow at the table; then the scale ----
S.still = (t, u) => { const kG = wx('r1', 'gamit'), kI = wx('r1', 'ikaw'), [k, k0] = subAt(t, [kG - .1]); CAPY = 1760;
  if (!k) { shot(t, T('r1'), 3, [880, 1200, 1.3], [900, 1190, 1.42]); akBedroom(t, { awake: 'ramon', awakeExpr: 'nervous' }); g.save(); g.globalAlpha = .85; snA('akyat', AKX, AKY, 1.05, t, { expr: 'sly', R: 'holdUp', propR: 'phone' }, { bob: 0, o: { top: '#0a0c12', pants: '#0a0c12' } }); g.restore(); lit('#3a4a6a');
    chip('1. HUWAG HARAPIN', CX, 1480, t, T('r1') + .05, BB, 76, { out: kG - .2 }); return; }
  shot(t, k0, 3, [540, 960, 1.05], [540, 960, 1.0]); akScale(t, (t - kI) / .5); lit('#c8c4d0'); amCut(t, k0);
  chip('GAMIT LANG ANG KUKUNIN', CX, CHIPY - 60, t, k0 + .05, BY, 64, { out: kI - .15 }); chip('IKAW, HINDI MAPAPALITAN', CX, CHIPY - 60, t, kI - .1, BG, 64, { out: E('r1') + .3 }); };

// ---- r2: Linda and Bea at the bedroom door; the lock turns, CLICK ----
S.lockroom = (t, u) => { const kL = wx('r2', 'ilock'), kH = wx('r2', 'huwag'), [k, k0] = subAt(t, [kL - .1]); CAPY = 1760;
  if (!k) { shot(t, T('r2'), 2.5, [540, 1000, 1.05], [540, 980, 1.15]); akDoor(t, 0); snA('linda', 380, 1740, 1.25, t, { expr: 'nervous', L: 'mouth' }); snA('bea', 720, 1760, 1.15, t, { expr: 'nervous', R: 'holdUp', propR: 'phone' }); lit('#5a6080');
    chip('2. I-LOCK ANG KWARTO', CX, CHIPY - 120, t, T('r2') + .05, BR, 70, { out: kL - .2 }); return; }
  shot(t, k0, 2.5, [540, 900, 1.15], [540, 900, 1.0], { shake: jolt(t, k0 + .5, 10) }); akLock(t, (t - k0) / .5); lit('#a09080'); amCut(t, k0);
  chip('HUWAG LUMABAS', CX, CHIPY - 60, t, kH - .1, BR, 80, { out: E('r2') + .3 }); };

// ---- r3: under the blanket the phone dials 911; then the text to Aling Nena ----
S.call = (t, u) => { const kN = wx('r3', 'nine'), kX = wx('r3', 'itext'), [k, k0] = subAt(t, [kX - .1]); CAPY = 1760;
  if (!k) { shot(t, T('r3'), 3, [540, 900, 1.1], [540, 900, 1.0]); const n = clamp(Math.floor((t - kN) / .25) + 1, 0, 3), s = '911'.slice(0, n); akBlanket(t, () => snPhone(t, 'dial', { s, hit: n ? s[n - 1] : '' })); lit('#c0c0d8');
    chip('3. TAHIMIK NA TUMAWAG', CX, CHIPY - 120, t, T('r3') + .05, BG, 66, { out: kN - .1 }); chip('911', CX, CHIPY - 120, t, kN, BG, 110, { out: kX - .2 }); return; }
  shot(t, k0, 2.5, [540, 900, 1.12], [540, 900, 1.0], { whip: 160 }); akBlanket(t, () => akSms(t, (t - k0) / .45)); lit('#c0c0d8'); amCut(t, k0); chip('O I-TEXT ANG KAPITBAHAY', CX, CHIPY - 120, t, k0 + .05, BB, 60, { out: E('r3') + .3 }); };

// ---- r4: Ramon at the front door before bed; the bolt slides; the table moves away from the window ----
S.lockup = (t, u) => { const kL = wx('r4', 'ilock'), kY = wx('r4', 'ilayo'), [k, k0] = subAt(t, [kL - .1, kY - .1]); CAPY = 1760;
  if (!k) { shot(t, T('r4'), 2.5, [540, 1000, 1.0], [540, 980, 1.1]); akDoor(t, 0); snA('ramon', 300, 1880, 1.55, t, { expr: 'think', R: 'point' }); lit('#6a7090');
    chip('4. BAGO MATULOG', CX, CHIPY - 120, t, T('r4') + .05, BY, 76, { out: kL - .2 }); return; }
  if (k === 1) { shot(t, k0, 2, [800, 700, 2.0], [800, 680, 2.2]); akDoor(t, (t - k0 - .2) / .4); lit('#8a8aa0'); amCut(t, k0); chip('I-LOCK ANG LAHAT NG PINTO', CX, CHIPY - 120, t, k0 + .05, BG, 60, { out: kY - .2 }); return; }
  shot(t, k0, 2.5, [1000, 1120, 1.55], [990, 1110, 1.72]); akBedroom(t, { stuff: (t - k0 - .2) / .8 }); lit('#4a5a7a'); amCut(t, k0);
  chip('ILAYO SA BINTANA', CX, CHIPY - 120, t, k0 + .05, BY, 76, { out: E('r4') + .3 }); };

// ---- c2: the front door at night, bolted; comment ----
S.comment = (t, u) => { const kO = wx('c2', 'oo'), [k, k0] = subAt(t, [kO - .2]); CAPY = 1760;
  if (!k) { shot(t, T('c2'), 2.5, [540, 1000, 1.0], [540, 960, 1.15]); akDoor(t, 1); lit('#6a7090'); chip('NAKA-LOCK BA ANG PINTO NIYO?', CX, CHIPY - 120, t, T('c2') + .05, BY, 58, { out: kO - .2 }); return; }
  shot(t, k0, 3, [800, 700, 1.8], [800, 700, 1.6]); akDoor(t, 1); lit('#8a8aa0'); amCut(t, k0); railIcon('comment', t, k0 + .1, 1290); chip('OO O HINDI?', CX, CHIPY - 120, t, k0 + .05, BG, 92, { out: E('c2') + .3 }); };

// ---- z1: the family on the sofa with one phone; a push in on "bahay"; then the narrator ----
S.cta = (t, u) => { const sn = wx('z1', 'isend'), kb = wx('z1', 'bahay'), dk = wx('z1', 'dark'), [k, k0] = subAt(t, [kb - .1, dk - .1]);
  if (k < 2) { CAPY = 1760; if (!k) shot(t, T('z1'), 3, [540, 980, 1.05], [540, 960, 1.15]); else shot(t, k0, 2, [540, 880, 1.7], [540, 860, 1.95], { shake: 10 * Math.exp(-(t - k0) * 6) }); akSala(t);
    snA('linda', 250, 1180, 1.0, t, { pose: 'sit', expr: 'smile' }); snA('bea', 540, 1180, 1.0, t, { pose: 'sit', expr: 'smile', R: 'holdUp', propR: 'phone' }); snA('ramon', 830, 1180, 1.05, t, { pose: 'sit', expr: 'smile' }); akSofaFront(1180);
    lit('#8a7a90'); if (k) amCut(t, k0); railIcon('share', t, sn - .1, 1430); chip('I-SEND SA KASAMA MO SA BAHAY', CX, CHIPY - 120, t, sn - .05, BY, 56, { out: dk - .15 }); return; }
  CAPY = 1500; cam(540, 960, lerp(1.0, 1.08, eio(clamp((t - k0) / 3))), 0, 0, t); akHouse(t, { win: '#ffd98a' }); dof(7); cam(540, 960, 1, 0, 0, t); lit('#6a6a90'); amHost(t, 540, 3900, 1.5, { enter: k0, lean: k0 + 1.2 }); amCut(t, k0); bigCard(t, k0, 'DARK PSYCHE', 'NANDITO AKO PARA SABIHIN', BY); };
