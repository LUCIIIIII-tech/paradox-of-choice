const S = {};
let CAPY = 1330;
const SCN = { h1: 'hook', h2: 'hide', b1: 'left', b2: 'driver', b3: 'built', x1: 'bunk', c1: 'call', r1: 'missed', r2: 'night', r3: 'found', r4: 'understand', c2: 'hug', z1: 'cta' };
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

// ================= scenes: OFW. Twelve years siyang nag-abroad; pag-uwi niya, hindi na siya kilala ng anak niya. Ramon, Liza, Bea. Sad, slow, no alarms. =================
const SOFT = '#f4ecdc';
// a quiet title: fades and drifts up, no slam
function ofTitle(t, t0, s1, y = 330, size = 92, col = SOFT, out = 99) { const a = ss(clamp((t - t0) / .5)) * (1 - ss(clamp((t - out) / .4))); if (a <= 0) return; reset(); g.save(); g.globalAlpha = a; g.translate(CX, y + 16 * (1 - a));
  g.font = `${size}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = size * .16; g.strokeStyle = 'rgba(8,6,10,.9)'; g.strokeText(s1, 0, 0); g.shadowColor = 'rgba(255,220,170,.6)'; g.shadowBlur = 24; g.fillStyle = col; g.fillText(s1, 0, 0); g.restore(); }
const soft = (t, t0, d = .5) => { const q = t - t0; if (q < 0 || q > d) return; reset(); g.fillStyle = `rgba(0,0,0,${.85 * (1 - q / d)})`; g.fillRect(0, 0, W, H); };   // a slow dip on cuts, never a flash
const FY = 1660;

// ---- h1: the arrival gate. He comes in with the box, arms opening; on "hindi" Bea steps behind her mother ----
S.hook = (t, u) => { const kH = wx('h1', 'hindi'), kP = wx('h1', 'paguwi'), [k, k0] = subAt(t, [kH - .15]); CAPY = 1760;
  const rx = lerp(140, 330, ss(clamp((t - .2) / 2.6))), arms = ofPose(t, [[0, 'hang'], [kP, 'reach'], [kH + .5, { a: 'reach', b: 'hang', t: .35 }]], .7);
  if (!k) { shot(t, 0, 4, [560, 1080, .98], [520, 1060, 1.08], { hand: 2 }); ofAirport(t);
    ofA('liza', 790, FY, 1.05, t, { expr: 'lungkot', L: 'hang', R: 'hold', look: -1 }); ofA('bea', 930, FY, .98, t, { expr: 'nervous', L: 'hang', R: 'hang', look: -1.2 });
    ofA('ramO', rx, FY, 1.12, t, { expr: 'ngiti', L: arms, R: arms, walk: t < 2.8 ? (t * .9) % 1 : undefined, look: 1 }); ofTrolley(rx + 60, FY + 40, .85);
    lit('#6a7898'); ofTitle(t, .3, 'TWELVE YEARS', 330, 100); return; }
  shot(t, k0, 3, [790, 1150, 1.55], [760, 1130, 1.7], { hand: 2 }); ofAirport(t);
  const bx = lerp(930, 830, ss(clamp((t - k0) / .9)));
  ofA('bea', bx, FY, .98, t, { expr: 'lungkot', L: 'hang', R: { a: 'hang', b: 'hold', t: ss(clamp((t - k0) / .6)) }, look: -1.2, headTilt: -5 });
  ofA('liza', 760, FY, 1.05, t, { expr: 'lungkot', L: 'hang', R: 'hip', look: -1 });
  ofA('ramO', 300, FY, 1.12, t, { expr: t > kH + .6 ? 'lungkot' : 'ngiti', L: arms, R: arms, look: 1 }); lit('#5a6888'); soft(t, k0, .35);
  ofTitle(t, kH + .1, 'HINDI NA SIYA KILALA', 330, 86); };

// ---- h2: close on his face, arms lowering; then Bea's eyes peeking from behind her mother ----
S.hide = (t, u) => { const kL = wx('h2', 'likod'), [k, k0] = subAt(t, [kL - .1]); CAPY = 1780;
  if (!k) { shot(t, T('h2'), 3, [330, 980, 2.0], [330, 960, 2.25], { hand: 1.5 }); ofAirport(t, { rail: false }); dof(4);
    ofA('ramO', 330, FY, 1.12, t, { expr: t < T('h2') + .5 ? 'ngiti' : 'lungkot', L: { a: 'reach', b: 'hang', t: ss(clamp((t - T('h2')) / 1.4)) }, R: { a: 'reach', b: 'hang', t: ss(clamp((t - T('h2')) / 1.4)) }, look: 1, headTilt: 4 * ss(clamp((t - T('h2') - .6) / 1)) }, { slow: 2 }); lit('#58668a'); soft(t, T('h2'), .4); return; }
  shot(t, k0, 3, [800, 960, 2.2], [790, 950, 2.4], { hand: 1.2 }); ofAirport(t, { rail: false }); dof(4);
  ofA('bea', 840, FY, .98, t, { expr: 'lungkot', L: 'hang', R: 'hold', look: -1.4, headTilt: -8 }); ofA('liza', 760, FY, 1.05, t, { expr: 'lungkot', L: 'hang', R: 'hip', look: -1 }); lit('#58668a'); soft(t, k0, .35); };

// ---- b1: years ago, sepia. Young Ramon at the departure glass with his suitcase; Liza holding baby Bea, crying ----
S.left = (t, u) => { const kT = wx('b1', 'two'), [k, k0] = subAt(t, [kT - .1]); CAPY = 1780;
  if (!k) { shot(t, T('b1'), 3.5, [540, 1060, 1.0], [540, 1040, 1.1], { hand: 1.5 }); ofAirport(t, { rail: false });
    ofA('ramY', 300, FY, 1.1, t, { expr: 'lungkot', R: 'hold', propR: 'maleta', L: ofPose(t, [[0, 'hang'], [T('b1') + .6, 'wave']], .8), look: 1 });
    snR(520, 300, 24, 1400, 'rgba(200,220,255,.35)', 4, 0, '#8aa0c0');   // the glass between them
    ofA('lizaY', 800, FY, 1.05, t, { expr: 'lungkot', L: 'hold', R: 'hold', look: -1 }, { o: tearO('lizaY') }); ofBaby(800, FY - 470, 1.0, t);
    lit('#b09070'); ofSepia(.5); soft(t, T('b1'), .5); ofTitle(t, T('b1') + .3, 'TWELVE YEARS AGO', 300, 70, '#f8e8c8'); return; }
  shot(t, k0, 3, [760, 1130, 2.0], [760, 1120, 2.2], { hand: 1 }); ofAirport(t, { rail: false });
  ofA('lizaY', 800, FY, 1.05, t, { expr: 'lungkot', L: 'hold', R: 'hold', look: -1 }, { o: tearO('lizaY') }); ofBaby(800, FY - 470, 1.0, t);
  lit('#b09070'); ofSepia(.5); soft(t, k0, .35); ofTitle(t, kT + .1, 'TWO YEARS OLD', 300, 76, '#f8e8c8'); };

// ---- b2: the desert road and his truck; then the padala slip and the bills stacking up ----
S.driver = (t, u) => { const kL = wx('b2', 'lahat'), [k, k0] = subAt(t, [kL - .1]); CAPY = 1780;
  if (!k) { shot(t, T('b2'), 3, [600, 1100, 1.0], [480, 1100, 1.06], { hand: 2 }); ofDesert(t); lit('#e0b890'); soft(t, T('b2'), .4); ofTitle(t, T('b2') + .2, 'DRIVER SA SAUDI', 300, 80); return; }
  shot(t, k0, 3, [540, 980, 1.0], [540, 960, 1.1], { hand: 1.5 }); bgc('#2a2430'); g.fillStyle = lg(0, 0, 0, 1900, ['#3a3040', '#1a1620']); g.fillRect(-900, -900, 2900, 3000);
  g.save(); g.translate(540, 760); g.rotate(-.05); snR(-300, -260, 600, 520, '#fbfaf4', 6, 8); snT('REMITTANCE', 0, -190, 56, '#2a3a5a'); line([[-250, -140], [250, -140]], 3, '#ccc');
  [['TO:', 'LIZA SANTOS'], ['FROM:', 'RAMON SANTOS'], ['AMOUNT:', '₱25,000.00']].forEach(([a, b], i) => { snT(a, -250, -70 + i * 80, 38, '#777', 'Anton', 'left'); snT(b, 250, -70 + i * 80, 40, '#1c1f2c', 'Anton', 'right'); });
  snT('BUWAN-BUWAN', 0, 200, 46, '#c9302c', 'Anton'); g.restore();
  const n = Math.min(14, Math.floor((t - k0) * 7)); for (let i = 0; i < n; i++) pesoBill(540 + (ofH(i) - .5) * 60, 1500 - i * 16, 1.3, 0, { rot: (ofH(i + 4) - .5) * .2 });
  lit('#a89098'); soft(t, k0, .35); };

// ---- b3: the house going up; Bea in her uniform; the new phone; then all of it together ----
S.built = (t, u) => { const kT = wx('b3', 'tuition'), kC = wx('b3', 'cellphone'), kL = wx('b3', 'lahat'), [k, k0] = subAt(t, [kT - .1, kC - .1, kL - .1]); CAPY = 1780;
  if (!k) { shot(t, T('b3'), 3, [540, 1000, .95], [540, 980, 1.02], { hand: 1.5 }); ofHouse(t, (t - T('b3')) / 1.3); lit('#d8d0c0'); soft(t, T('b3'), .4); return; }
  if (k === 1) { shot(t, k0, 2.5, [540, 1180, 1.25], [540, 1160, 1.35], { hand: 1.5 }); ofMoment(t, 1); ofA('bea', 540, FY, 1.15, t, { expr: 'smile', L: 'hang', R: 'hang' }, { o: { kid: true, outfit: 'school' } }); lit('#c8ccd8'); soft(t, k0, .3); return; }
  if (k === 2) { shot(t, k0, 2.5, [540, 900, 1.6], [540, 890, 1.75], { hand: 1.5 }); bgc('#e8dcc8'); snR(-200, -100, 1500, 2400, '#e8d8c0', 0);
    ofA('bea', 540, FY, 1.15, t, { expr: 'smile', R: 'holdUp', propR: 'phone', L: 'hang', look: .6 }); lit('#d8ccc0'); soft(t, k0, .3); return; }
  shot(t, k0, 3, [540, 1050, 1.08], [540, 1030, 1.0], { hand: 1.5 }); ofHouse(t, 1);
  ofA('liza', 380, FY + 40, .9, t, { expr: 'smile', L: 'hang', R: 'hip' }); ofA('bea', 640, FY + 40, .86, t, { expr: 'smile', L: 'wave', R: 'hang' }); lit('#d8d0c0'); soft(t, k0, .3);
  ofTitle(t, kL + .1, 'LAHAT GALING SA KANYA', 240, 72); };

// ---- x1: the bunk room in Saudi; he sits on the lower bunk with the family photo; then close on the pancit and his face ----
S.bunk = (t, u) => { const kP = wx('x1', 'pancit'), [k, k0] = subAt(t, [kP - .1]); CAPY = 1780;
  if (!k) { shot(t, T('x1'), 3.5, [540, 1000, 1.15], [540, 1010, 1.25], { hand: 1.5 }); ofBunk(t); ofCrate(540, 1300, 300, 260); ofA('ramS', 540, 1300, 1.2, t, { pose: 'sit', expr: 'pagod', R: 'holdUp', propR: 'photo', L: 'lap', look: .4 }, { slow: 2 });
    lit('#6a5a62'); soft(t, T('x1'), .4); ofTitle(t, T('x1') + .3, '1 KWARTO, 6 LALAKI', 300, 76); return; }
  shot(t, k0, 4, [600, 900, 1.8], [600, 890, 2.0], { hand: 1 }); ofBunk(t); dof(3); ofCrate(540, 1300, 300, 260);
  ofA('ramS', 540, 1300, 1.2, t, { pose: 'sit', expr: 'lungkot', R: 'holdUp', propR: 'photo', L: 'lap', look: .6, headTilt: 5 }, { slow: 2 }); ofNoodles(800, 1300, 1.2, t);
  lit('#6a5a62'); soft(t, k0, .35); };

// ---- c1: the video call, all smiles; then the screen goes dark and the smile drops ----
S.call = (t, u) => { const kA = wx('c1', 'anak'), [k, k0] = subAt(t, [kA + .35]); CAPY = 1780;
  if (!k) { shot(t, T('c1'), 3, [540, 960, 1.0], [540, 950, 1.06], { hand: 1.5 }); bgc('#1a1620'); g.fillStyle = lg(0, 0, 0, 1900, ['#2a2234', '#0e0c14']); g.fillRect(-900, -900, 2900, 3000);
    ofPhoneCall(t, T('c1'), () => { g.fillStyle = '#6a5a48'; g.fillRect(-300, -600, 600, 1200); ofA('ramS', 0, 760, 1.25, t, { expr: 'ngiti', L: 'wave', R: 'hang', talk: ofTalk(t, [[wx('c1', 'okay') - .05, E('c1')]]), look: 0 });
      const blk = Math.sin(t * 3) > .6; if (blk) { g.fillStyle = 'rgba(80,70,60,.85)'; for (let i = 0; i < 6; i++) g.fillRect(-200 + ofH(i + Math.floor(t * 4)) * 380, -300 + ofH(i * 2) * 500, 70, 70); }
      snR(-250, 380, 500, 110, 'rgba(0,0,0,.4)', 0, 30); circ(0, 435, 42, '#e8404a'); snT('TATAY', 0, -480, 46, '#fff'); });
    lit('#9a90a0'); soft(t, T('c1'), .4); return; }
  shot(t, k0, 3, [540, 900, 1.9], [540, 890, 2.1], { hand: 1 }); ofBunk(t); ofCrate(540, 1300, 300, 260); ofA('ramS', 540, 1300, 1.2, t, { pose: 'sit', expr: ofPick(t, [[k0, 'ngiti'], [k0 + .5, 'lungkot']]), R: 'holdUp', propR: 'phone', L: 'lap', look: .3, headTilt: 3 + 4 * ss(clamp((t - k0 - .5) / 1)) }, { slow: 2 });
  lit('#2a2436'); reset(); L(600, 820, 380, '150,180,255', .9); soft(t, k0, .25); };

// ---- r1: the three moments he missed, each with an empty chair in the light ----
S.missed = (t, u) => { const kA = wx('r1', 'araw'), kG = wx('r1', 'graduation'), [k, k0] = subAt(t, [kA - .1, kG - .1]); CAPY = 1780; const t0 = k ? k0 : T('r1');
  shot(t, t0, 3, [540, 1080, 1.0], [540, 1060, 1.08], { hand: 1.2 }); ofMoment(t, k);
  if (k === 0) { ofA('liza', 760, FY, 1.0, t, { expr: 'smile', L: 'reach', R: 'reach', look: -1 }); const q = (t - t0) * 1.3; ofA('beaK', 420 + q * 40, FY, .62, t, { expr: 'smile', L: 'up', R: 'up', walk: q % 1 }); }
  if (k === 1) { ofA('liza', 380, FY, 1.0, t, { expr: 'smile', L: 'hang', R: 'hip' }); ofA('beaK', 560, FY, .7, t, { expr: 'smile', L: 'wave', R: 'hang' }, { o: { outfit: 'school' } }); }
  if (k === 2) { ofA('bea', 540, 1110, .9, t, { expr: 'smile', R: 'holdUp', propR: 'scroll', L: 'hang', look: .5 }, { o: { outfit: 'sundress', top: '#f4f1ea', skirtCol: '#f4f1ea' } }); }
  const cx = k === 2 ? 860 : 900, cy = k === 2 ? 1640 : FY; ofChair(cx, cy, 1.1); lit(k === 2 ? '#3a3050' : '#c8c0b0'); reset(); const m = keep(); L(cx, cy - 300, 260, '255,240,210', .8);
  soft(t, t0, .3); ofTitle(t, t0 + .3, ['UNANG HAKBANG', 'UNANG ARAW SA SCHOOL', 'GRADUATION'][k], 300, 78); };

// ---- r2: night, the sala of the house he built; he lies on the sofa, too short for him, the box unopened ----
S.night = (t, u) => { const kN = wx('r2', 'nagpatayo'), [k, k0] = subAt(t, [kN - .1]); CAPY = 1780;
  if (!k) { shot(t, T('r2'), 4, [540, 1080, 1.0], [540, 1100, 1.1], { hand: 1 }); ofSala(t, { hour: 2 }); ofSofa(1500); ofLie('ramO', 20, 1300, .92, t, { expr: 'lungkot', L: 'hang', R: 'hang' }, { slow: 2.5 }); ofBox(980, 1560, 240, 190);
    lit('#3a4670'); soft(t, T('r2'), .5); return; }
  shot(t, k0, 4, [640, 1240, 2.3], [640, 1230, 2.55], { hand: .8 }); ofSala(t, { hour: 2 }); ofSofa(1500); ofLie('ramO', 20, 1300, .92, t, { expr: 'lungkot', L: 'hang', R: 'hang' }, { slow: 2.5, o: tearO('ramO') });
  lit('#3a4670'); soft(t, k0, .4); };

// ---- r3: morning. Bea at his open suitcase; the drawings; the rubber band; her face ----
S.found = (t, u) => { const kD = wx('r3', 'drawing'), kN = wx('r3', 'nakatupi'), kT = wx('r3', 'twelve'), [k, k0] = subAt(t, [kD - .1, kN - .1, kT - .1]); CAPY = 1780;
  if (!k) { shot(t, T('r3'), 3, [540, 1100, 1.0], [540, 1080, 1.08], { hand: 1.2 }); ofMaleta(t, 0); ofCrate(830, 1380, 200, 180); ofA('bea', 830, 1380, 1.0, t, { pose: 'sit', expr: 'nervous', L: ofPose(t, [[0, 'lap'], [T('r3') + 1.2, 'reach']], .8), R: 'lap', look: -.8 }); lit('#a89880'); soft(t, T('r3'), .5); return; }
  if (k === 1) { shot(t, k0, 3, [540, 960, 1.0], [540, 950, 1.06], { hand: 1 }); bgc('#6a4a32'); snR(-200, -100, 1500, 2400, '#7a5a3e', 0); for (let i = 0; i < 12; i++) line([[-200, i * 180], [1300, i * 180]], 3, 'rgba(0,0,0,.15)');
    for (let i = 0; i < 3; i++) { const a = ss(clamp((t - k0 + .3 - i * .3) / .4)); ofDrawing(540 + (i - 1) * 140, 620 + i * 360, .55 + .4 * a, (i - 1) * .12 + (1 - a) * .3, i, a); } lit('#c0a890'); soft(t, k0, .3); return; }
  if (k === 2) { shot(t, k0, 3, [540, 960, 1.15], [540, 950, 1.3], { hand: .8 }); bgc('#6a4a32'); snR(-200, -100, 1500, 2400, '#7a5a3e', 0);
    for (let i = 3; i >= 0; i--) ofDrawing(540 + i * 6, 940 - i * 10, 1.4, -.04 + i * .02, i % 3); g.save(); line([[200, 760], [880, 760]], 14, '#c9a45a'); line([[540, 560], [540, 1320]], 14, '#c9a45a'); g.restore();
    lit('#c0a890'); soft(t, k0, .3); return; }
  shot(t, k0, 3, [820, 1060, 2.4], [820, 1050, 2.6], { hand: .8 }); ofMaleta(t, 1); ofCrate(830, 1380, 200, 180); ofA('bea', 830, 1380, 1.0, t, { pose: 'sit', expr: 'lungkot', L: 'lap', R: 'holdUp', propR: 'drawings', look: .2, headTilt: 6 }, { o: tearO('bea') });
  lit('#a89880'); soft(t, k0, .3); ofTitle(t, kT + .1, 'TWELVE YEARS', 300, 92); };

// ---- r4: she looks around the house: each thing his work paid for lights up, one by one ----
S.understand = (t, u) => { const kW = wx('r4', 'nawala'), kL = wx('r4', 'lahat'), [k, k0] = subAt(t, [kW - .1]); CAPY = 1780;
  shot(t, k ? k0 : T('r4'), 4, k ? [540, 1060, 1.0] : [540, 900, 1.5], k ? [540, 1040, 1.08] : [540, 900, 1.62], { hand: 1 }); ofSala(t, { morning: 1, hour: 7 }); ofSofa(1500, 0); ofBox(980, 1560, 240, 190, false);
  ofA('bea', 540, FY + 60, 1.05, t, { expr: k ? 'luha' : 'lungkot', L: 'hang', R: 'hang', look: Math.sin((t - T('r4')) * 1.2) * 1.2 }, { o: k ? tearO('bea') : {} });
  lit('#c8b898'); reset(); if (k) { const m = keep(); [[810, 390], [280, 760], [980, 1460]].forEach(([x, y], i) => { const a = ss(clamp((t - kL + .3 - i * .35) / .4)); if (a > 0) { g.save(); g.globalAlpha = a * .7; g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgba(255,220,150,.45)'; g.beginPath(); g.arc(x, y, 200, 0, TAU); g.fill(); g.restore(); } }); }
  soft(t, k ? k0 : T('r4'), .35); };

// ---- c2: morning. He sits on the sofa; she comes up behind him and holds him; "Tay... salamat po." ----
S.hug = (t, u) => { const kT = wx('c2', 'tay'), [k, k0] = subAt(t, [kT - .15]); CAPY = 1800;
  const bx = lerp(1000, 640, ss(clamp((t - T('c2')) / 1.6)));
  if (!k) { shot(t, T('c2'), 3, [540, 1100, 1.05], [560, 1080, 1.15], { hand: 1 }); ofSala(t, { morning: 1, hour: 7 }); ofA('bea', bx, 1500, 1.0, t, { expr: 'lungkot', L: 'hang', R: 'hang', look: -1, walk: t < T('c2') + 1.6 ? (t * .9) % 1 : undefined });
    ofSofa(1500, 0); ofA('ramO', 420, 1385, 1.0, t, { pose: 'sit', expr: 'lungkot', L: 'lap', R: 'lap', look: .2 }, { slow: 2 }); lit('#c8b898'); soft(t, T('c2'), .4); return; }
  shot(t, k0, 3.5, [520, 1080, 1.75], [520, 1070, 1.9], { hand: .7 }); ofSala(t, { morning: 1, hour: 7 }); ofA('bea', 600, 1500, 1.0, t, { expr: 'luha', L: 'hold', R: 'hold', look: -.6, headTilt: -12, talk: ofTalk(t, [[kT, kT + .3], [wx('c2', 'salamat'), E('c2')]]) }, { o: tearO('bea') });
  ofSofa(1500, 0); ofA('ramO', 420, 1385, 1.0, t, { pose: 'sit', expr: ofPick(t, [[k0, 'lungkot'], [wx('c2', 'salamat') + .2, 'luha']]), L: 'lap', R: ofPose(t, [[k0, 'lap'], [wx('c2', 'salamat') + .3, 'chin']], .9), look: .5, headTilt: 6 + ofNod(t, E('c2') - .2, 3, 1.2) }, { slow: 2, o: t > wx('c2', 'salamat') + .2 ? tearO('ramO') : {} });
  lit('#d0bc98'); soft(t, k0, .35); ofTitle(t, wx('c2', 'salamat') + .1, 'SALAMAT PO, TAY', 240, 90, '#fff0d0'); };

// ---- z1: the family together at the table with the drawings; the share; then the narrator ----
S.cta = (t, u) => { const sn = wx('z1', 'isend'), dk = wx('z1', 'dark'), [k, k0] = subAt(t, [dk - .1]);
  if (!k) { CAPY = 1780; shot(t, T('z1'), 4, [540, 1080, 1.1], [540, 1060, 1.2], { hand: 1 }); ofSala(t, { morning: 1, hour: 8 }); ofSofa(1500, 0);
    ofA('liza', 230, 1385, .95, t, { pose: 'sit', expr: 'ngiti', L: 'lap', R: 'lap', look: 1 }); ofA('ramO', 450, 1385, 1.0, t, { pose: 'sit', expr: 'ngiti', L: 'lap', R: 'holdUp', propR: 'drawings', look: .6 }); ofA('bea', 670, 1385, .95, t, { pose: 'sit', expr: 'ngiti', L: 'lap', R: 'lap', look: -1, headTilt: -10 });
    snR(-100, 1500, 1280, 60, '#8a6a4a', 6, 6); snR(-100, 1560, 1280, 600, '#6a4a32', 6); for (let i = 0; i < 3; i++) ofDrawing(260 + i * 280, 1660, .45, (i - 1) * .15, i);
    lit('#d0bc98'); soft(t, T('z1'), .4); railIcon('share', t, sn - .1, 1430); ofTitle(t, T('z1') + .1, 'TAWAGAN MO SI TATAY', 300, 84, '#fff0d0', sn - .2); return; }
  CAPY = 1500; cam(540, 960, lerp(1.0, 1.06, eio(clamp((t - k0) / 3))), 0, 0, t); ofSala(t, { hour: 11 }); ofSofa(1500); dof(7); cam(540, 960, 1, 0, 0, t); lit('#3a4060');
  amHost(t, 540, 3900, 1.5, { enter: k0, lean: k0 + 1.4 }); soft(t, k0, .4); bigCard(t, k0, 'DARK PSYCHE', 'NANDITO AKO PARA SABIHIN', '#f4e0b0'); };
