const S = {};
let CAPY = 1330;
const SCN = { h1: 'hook', h2: 'second', b1: 'rain', b2: 'stuck', b3: 'run', x1: 'through', c1: 'save', r1: 'breaker', r2: 'walis', r3: 'dry', r4: 'call', c2: 'comment', z1: 'cta' };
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

// ================= scenes: KURYENTE. Hinawakan niya ang kapatid niyang nakukuryente. Liza, Paolo, the wet extension cord, the four steps. =================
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
    g.font = '64px Anton'; g.lineWidth = 12; g.strokeText('HUWAG HAWAKAN', 0, 320); g.fillStyle = '#ffd23a'; g.fillText('HUWAG HAWAKAN', 0, 320); g.restore(); return; }
  if (t > end) return; // then a compact blinking alert banner on top of the CCTV
  const y = 290, h = 96; g.fillStyle = on ? '#e01e32' : '#a8121f'; g.fillRect(0, y, W, h); akStripes(y - 18, 18, t * 400); akStripes(y + h, 18, -t * 400);
  akTri(150, y + h / 2 + 4, 36, '#ffd23a'); g.font = '62px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText('BABALA: KURYENTE', CX + 30, y + h / 2 + 4); }


// ---- h1: frame 1 is the BABALA card over Liza stuck on the current; on "hinawakan" Paolo grabs her; on "dalawa" both are lit up ----
S.hook = (t, u) => { const kH = wx('h1', 'hinawakan'), kD = wx('h1', 'dalawa'), [k, k0] = subAt(t, [kH - .1, kD - .1]); CAPY = 1640;
  if (!k) { shot(t, 0, kH, [700, 1220, 1.25], [680, 1200, 1.4], { shake: 18 * Math.exp(-t * 5) + 4, hand: 0 }); kuRoom(t, { shock: 1 }); lit('#3a4a6a');
    { const q = t - .05; if (q >= 0 && q < .14) { reset(); g.fillStyle = `rgba(200,230,255,${.18 * (1 - q / .14)})`; g.fillRect(0, 0, W, H); } } redPulse(t, .4);
    chip('NAKUKURYENTE SI LIZA', CX, CHIPY + 180, t, .45, BR, 66, { out: kH - .15 }); akWarn(t, kD - .1); akTear(t, .38, .16, 90); return; }
  if (k === 1) { shot(t, k0, 1.4, [480, 1180, 1.15], [500, 1170, 1.3], { shake: jolt(t, k0, 22) + 5 }); kuRoom(t, { shock: 1, both: t > k0 + .25, paolo: { x: 255, R: 'point', expr: 'shock' } }); lit('#3a4a6a'); amCut(t, k0); flash(t, k0 + .25, .18, KUB);
    akWarn(t, kD - .1); return; }
  shot(t, k0, 2, [470, 1080, 1.9], [470, 1070, 2.2], { shake: 8 + jolt(t, k0, 26) }); kuRoom(t, { shock: 1, both: 1, paolo: { x: 255, R: 'point', expr: 'shock' } }); lit('#2a3a5a'); amCut(t, k0); flash(t, k0, .16, KUB); redPulse(t);
  reset(); snSlam(t, k0 + .05, 'DALAWA NA SILA', '#7cc4ff', 1350, 130); akTear(t, k0, .14, 70); };

// ---- h2: one second: the stopwatch, one tick ----
S.second = (t, u) => { CAPY = 1700; shot(t, T('h2'), 2, [540, 960, 1.15], [540, 960, 1.0], { whip: 160 }); kuStopwatch(t, T('h2') + .3); lit('#c0a0a8'); amCut(t, T('h2'));
  reset(); snSlam(t, wx('h2', 'segundo') - .05, '1 SEGUNDO', '#ff3a4a', 1560, 150); };

// ---- b1: rain on the window; the wet hand pushes the plug in; the drops ----
S.rain = (t, u) => { const kN = wx('b1', 'nagsaksak'), kB = wx('b1', 'basa'), [k, k0] = subAt(t, [kN - .1, kB - .1]); CAPY = 1720;
  if (!k) { shot(t, T('b1'), 2.5, [890, 600, 2.0], [890, 640, 1.7]); kuRoom(t, { liza: false }); lit('#5a6a8a'); chip('UMUULAN, GABI', CX, CHIPY, t, T('b1') + .05, BB, 76, { out: kN - .2 }); return; }
  if (k === 1) { shot(t, k0, 2.5, [540, 1000, 1.0], [540, 1000, 1.1]); kuPlug(t, (t - k0) / 1.4); lit('#8a8098'); amCut(t, k0); chip('NAGSAKSAK SA EXTENSION', CX, CHIPY, t, k0 + .05, BY, 66, { out: kB - .2 }); return; }
  shot(t, k0, 2, [600, 800, 1.9], [600, 820, 2.2]); kuPlug(t, 1); lit('#8a8098'); amCut(t, k0); chip('BASA PA ANG KAMAY', CX, CHIPY, t, k0 + .05, BB, 76, { out: E('b1') + .3 }); };

// ---- b2: the frayed wire (x-ray); the current through her, wide; her fist clamped on the cord ----
S.stuck = (t, u) => { const kD = wx('b2', 'dumaloy'), kH = wx('b2', 'hindi'), [k, k0] = subAt(t, [kD - .1, kH - .1]); CAPY = 1720;
  if (!k) { shot(t, T('b2'), 2.5, [540, 1000, 1.0], [560, 980, 1.12]); kuWire(t, t - T('b2') > .5 ? 1 : 0); lit('#9ab0d0'); chip('SIRA PALA ANG WIRE', CX, CHIPY, t, T('b2') + .05, BR, 70, { out: kD - .2 }); return; }
  if (k === 1) { shot(t, k0, 2.5, [640, 1180, 1.05], [640, 1160, 1.2], { shake: 6 + jolt(t, k0, 20) }); kuRoom(t, { shock: 1 }); lit('#3a4a6a'); amCut(t, k0); flash(t, k0, .16, KUB); chip('DUMALOY ANG KURYENTE', CX, CHIPY, t, k0 + .05, BB, 66, { out: kH - .2 }); return; }
  shot(t, k0, 2, [540, 1000, 1.25], [540, 1000, 1.45], { shake: 10 }); kuClamp(t); lit('#4a5a8a'); amCut(t, k0); redPulse(t, .35); chip('HINDI MAKABITAW', CX, CHIPY, t, k0 + .05, BR, 84, { out: E('b2') + .3 }); };

// ---- b3: Paolo runs in from the sala; he grabs her ----
S.run = (t, u) => { const kH = wx('b3', 'hinawakan'), [k, k0] = subAt(t, [kH - .1]); CAPY = 1720;
  if (!k) { const q = ss(clamp((t - T('b3')) / 1.4)); shot(t, T('b3'), 2.5, [380, 1200, .95], [420, 1180, 1.05]); snSpeed(t, .2); kuRoom(t, { shock: 1, paolo: { x: lerp(-380, 255, q), walk: t * 4, expr: 'shock', R: q > .9 ? 'point' : 'hang' } }); lit('#3a4a6a');
    chip('TUMAKBO SI PAOLO', CX, CHIPY, t, T('b3') + .05, BY, 76, { out: kH - .2 }); return; }
  shot(t, k0, 2, [430, 1040, 1.7], [440, 1030, 1.95], { shake: jolt(t, k0, 18) }); kuRoom(t, { shock: 1, both: t > k0 + .35, paolo: { x: 255, R: 'point', expr: 'shock' } }); lit('#3a4a6a'); amCut(t, k0); flash(t, k0 + .35, .2, KUB);
  chip('HINAWAKAN PARA HILAHIN', CX, CHIPY, t, k0 + .05, BR, 64, { out: E('b3') + .3 }); };

// ---- x1: x-ray: the current goes on into his hand and chest; the two monitors go flat ----
S.through = (t, u) => { const kD = wx('x1', 'dinadaanan'), kS = wx('x1', 'susunod'), [k, k0] = subAt(t, [kD - .1, kS - .1]); CAPY = 1720;
  if (!k) { shot(t, T('x1'), 2.5, [640, 1150, 1.15], [640, 1130, 1.25]); kuXbody(t, 0, 0); lit('#9ab0d0'); chip('ANG KATAWAN MO', CX, CHIPY, t, T('x1') + .05, BB, 76, { out: kD - .2 }); return; }
  if (k === 1) { shot(t, k0, 2.5, [440, 1150, 1.1], [420, 1130, 1.25]); kuXbody(t, (t - k0) / 1.2, 1); lit('#9ab0d0'); amCut(t, k0); chip('DINADAANAN DIN NG KURYENTE', CX, CHIPY, t, k0 + .05, BR, 58, { out: kS - .2 }); return; }
  shot(t, k0, 2.5, [540, 960, 1.05], [540, 960, 1.15]); kuMonitor(t, (t - k0) / 1.2); lit('#a0b0a8'); amCut(t, k0); redPulse(t, .4); reset(); snSlam(t, wx('x1', 'susunod') + .1, 'IKAW ANG SUSUNOD', '#ff3a4a', 1600, 110); };

// ---- c1: the card with the steps; save ----
S.save = (t, u) => { CAPY = 1760; shot(t, T('c1'), 4, [540, 960, .98], [540, 940, .9]); kuCard(t, (t - T('c1')) / 1.6); lit('#c8c4d0'); railIcon('save', t, T('c1') + .2, 1290); chip('I-SAVE MO ITO', CX, CHIPY - 120, t, T('c1') + .05, BY, 76, { out: E('c1') + .3 }); };

// ---- r1: Paolo stops, a red X over his reaching hand; the MAIN breaker goes off ----
S.breaker = (t, u) => { const kP = wx('r1', 'patayin'), [k, k0] = subAt(t, [kP - .1]); CAPY = 1760;
  if (!k) { shot(t, T('r1'), 2.5, [470, 1100, 1.3], [470, 1090, 1.45]); kuRoom(t, { shock: 1, paolo: { x: 200, R: 'point', expr: 'nervous' } }); lit('#3a4a6a'); bigX(t, T('r1') + .3, 470, 1120, .5);
    chip('1. HUWAG HAWAKAN', CX, CHIPY - 120, t, T('r1') + .05, BR, 76, { out: kP - .2 }); return; }
  shot(t, k0, 2.5, [540, 900, 1.1], [540, 900, 1.25], { shake: jolt(t, k0 + .5, 10) }); kuBreaker(t, (t - k0 - .3) / .35); lit('#a09080'); amCut(t, k0); chip('PATAYIN ANG MAIN BREAKER', CX, CHIPY - 120, t, k0 + .05, BG, 60, { out: E('r1') + .3 }); };

// ---- r2: Paolo pushes the strip off the bench with a walis handle; the dry wood, close ----
S.walis = (t, u) => { const kT = wx('r2', 'tuyong'), [k, k0] = subAt(t, [kT - .1]); CAPY = 1760;
  if (!k) { const e = clamp((t - T('r2') - .6) / .8); shot(t, T('r2'), 2.5, [560, 1160, 1.05], [580, 1150, 1.15]); kuRoom(t, { shock: e < .9 ? 1 : 0, broom: e, paolo: { x: 200, R: 'point', expr: 'angry' }, liza: { expr: e < .9 ? 'shock' : 'nervous' } }); lit('#3a4a6a');
    chip('2. ILAYO GAMIT ANG KAHOY', CX, CHIPY - 120, t, T('r2') + .05, BY, 62, { out: kT - .2 }); return; }
  shot(t, k0, 2.5, [780, 1250, 1.9], [800, 1260, 2.1]); kuRoom(t, { broom: 1, paolo: { x: 200, R: 'point', expr: 'angry' }, liza: { expr: 'nervous' } }); lit('#4a5a7a'); amCut(t, k0); chip('TUYONG KAHOY O PLASTIK', CX, CHIPY - 120, t, k0 + .05, BG, 62, { out: E('r2') + .3 }); };

// ---- r3: the feet: dry mat with tsinelas, check; bare feet in the puddle, X ----
S.dry = (t, u) => { CAPY = 1760; shot(t, T('r3'), 3, [540, 1100, 1.0], [540, 1120, 1.1]); kuFeet(t, (t - T('r3')) / 2.4); lit('#8a8aa0');
  chip('3. TUYO, NAKATSINELAS', CX, CHIPY - 120, t, T('r3') + .05, BG, 66, { out: wx('r3', 'nakayapak') - .2 }); chip('HUWAG NAKAYAPAK', CX, CHIPY - 120, t, wx('r3', 'nakayapak') - .1, BR, 70, { out: E('r3') + .3 }); };

// ---- r4: 911 on the phone; then CPR ----
S.call = (t, u) => { const kN = wx('r4', 'nine'), kH = wx('r4', 'humihinga'), [k, k0] = subAt(t, [kH - .1]); CAPY = 1760;
  if (!k) { shot(t, T('r4'), 3, [540, 900, 1.1], [540, 900, 1.0]); const n = clamp(Math.floor((t - kN) / .25) + 1, 0, 3), s = '911'.slice(0, n); bgc('#141626'); snPhone(t, 'dial', { s, hit: n ? s[n - 1] : '' }); lit('#c0c0d8');
    chip('4. TUMAWAG SA 911', CX, CHIPY - 120, t, T('r4') + .05, BG, 70, { out: kH - .2 }); return; }
  shot(t, k0, 2.5, [540, 1060, .95], [540, 1060, .88], { whip: 160 }); kuCPR(t); lit('#b0a0a0'); amCut(t, k0); chip('HINDI HUMIHINGA? MAG-CPR', CX, CHIPY - 120, t, k0 + .05, BR, 60, { out: E('r4') + .3 }); };

// ---- c2: the taped extension cord; comment ----
S.comment = (t, u) => { const kO = wx('c2', 'oo'), [k, k0] = subAt(t, [kO - .2]); CAPY = 1760;
  if (!k) { shot(t, T('c2'), 2.5, [540, 1000, 1.0], [520, 1000, 1.2]); kuTape(t); lit('#8a8090'); chip('MAY TAPE BA ANG EXTENSION NIYO?', CX, CHIPY - 120, t, T('c2') + .05, BY, 52, { out: kO - .2 }); return; }
  shot(t, k0, 3, [420, 1060, 2.0], [420, 1060, 1.8]); kuTape(t); lit('#8a8090'); amCut(t, k0); railIcon('comment', t, k0 + .1, 1290); chip('OO O HINDI?', CX, CHIPY - 120, t, k0 + .05, BG, 92, { out: E('c2') + .3 }); };

// ---- z1: Liza, Paolo and Nanay Tess on the sofa, safe, the breaker box behind; then the narrator ----
S.cta = (t, u) => { const sn = wx('z1', 'isend'), kb = wx('z1', 'bahay'), dk = wx('z1', 'dark'), [k, k0] = subAt(t, [kb - .1, dk - .1]);
  if (k < 2) { CAPY = 1760; if (!k) shot(t, T('z1'), 3, [540, 980, 1.05], [540, 960, 1.15]); else shot(t, k0, 2, [540, 880, 1.7], [540, 860, 1.95], { shake: 10 * Math.exp(-(t - k0) * 6) }); kuSala(t);
    snA('tess', 250, 1180, 1.0, t, { pose: 'sit', expr: 'smile' }); snA('liza', 540, 1180, 1.0, t, { pose: 'sit', expr: 'smile', R: 'holdUp', propR: 'phone' }); snA('paolo', 830, 1180, 1.05, t, { pose: 'sit', expr: 'smile' }); kuSofaFront(1180);
    lit('#8a7a90'); if (k) amCut(t, k0); railIcon('share', t, sn - .1, 1430); chip('I-SEND SA KASAMA MO SA BAHAY', CX, CHIPY - 120, t, sn - .05, BY, 56, { out: dk - .15 }); return; }
  CAPY = 1500; cam(540, 960, lerp(1.0, 1.08, eio(clamp((t - k0) / 3))), 0, 0, t); kuRoom(t, { liza: false, dark: 1 }); dof(7); cam(540, 960, 1, 0, 0, t); lit('#5a6080'); amHost(t, 540, 3900, 1.5, { enter: k0, lean: k0 + 1.2 }); amCut(t, k0); bigCard(t, k0, 'DARK PSYCHE', 'NANDITO AKO PARA SABIHIN', BY); };
