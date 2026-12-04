// ================= scenes: ELEVATOR. Paano pag na-stuck ka sa elevator? Ella, 11 PM, a brownout, stopped between 12 and 11.
// Frame 0 is the floor display dying. Every beat gets its own picture: display, dark car, x-ray shaft, rope, POV down, tower, lobby, phone, panel, city blackout,
// her face in the phone light, the shaft from below, the brake, the air, the pried doors, the bell, the desk phone, the hatch, the flashlight, the open doors. =================
const S = {};
let CAPY = 1330;
const SCN = { h1: 'hook', h2: 'fall', b1: 'tower', b2: 'ride', b3: 'stop', b4: 'dark', c1: 'save', x1: 'ropes', x2: 'brake', x3: 'air', x4: 'gap', x5: 'pry', s1: 'bell', s2: 'call', s3: 'wait', r1: 'rescue', c2: 'comment', z1: 'cta' };
const CHIPY = 300, BY = '#ffd040', BR = '#ff4a5a', BG = '#2ee07a';
const subAt = (t, cuts) => { let k = 0; for (let i = 0; i < cuts.length; i++) if (t >= cuts[i]) k = i + 1; return [k, k ? cuts[k - 1] : -1]; };
const lit = amb => { const k_ = keep(); lightPass(amb || '#2a2a34'); k_(); };
const flash = (t, t0, d = .3, col = '255,255,255') => { const q = t - t0; if (q < 0 || q > d) return; reset(); g.fillStyle = `rgba(${col},${1 - q / d})`; g.fillRect(0, 0, W, H); };
const dimAll = a => { reset(); g.fillStyle = `rgba(0,0,0,${a})`; g.fillRect(0, 0, W, H); };
const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const bgc = c => { g.fillStyle = c; g.fillRect(-600, -1400, 2280, 5000); };
function shot(t, t0, dur, A, B, o = {}) { const p = eio(clamp((t - t0) / dur)), d = t - t0, hand = o.hand === undefined ? 4 : o.hand, wh = o.whip ? o.whip * Math.exp(-d * 14) : 0;
  const hx = (Math.sin(t * 1.7) + Math.sin(t * 2.9 + 1) * .5) * hand, hy = (Math.cos(t * 1.3) + Math.sin(t * 3.7) * .4) * hand * .8;
  cam(lerp(A[0], B[0], p) + hx + wh, lerp(A[1], B[1], p) + hy, lerp(A[2], B[2], p), lerp(A[3] || 0, B[3] || 0, p) + (o.whip ? Math.exp(-d * 14) * .03 : 0), o.shake || 0, t); }
const jolt = (t, t0, amp = 30) => t < t0 ? 0 : amp * Math.exp(-(t - t0) * 5);
const elFlick = (t, t0, d = .6) => { const q = t - t0; if (q < 0) return 1; if (q > d) return 0; return Math.sin(q * 60) + Math.sin(q * 97) > .3 ? 1 : 0; };
// the hatch in the ceiling, with a red X drawn on it
function elHatch(t, xk) { g.fillStyle = '#16161a'; g.fill(elPoly([[420, 110], [660, 110], [640, 250], [440, 250]])); g.strokeStyle = '#5a5e64'; g.lineWidth = 6; g.stroke(elPoly([[420, 110], [660, 110], [640, 250], [440, 250]]));
  for (const [x, y] of [[436, 124], [644, 124], [450, 236], [630, 236]]) circ(x, y, 6, '#7a7e84');
  if (xk > 0) { g.save(); g.strokeStyle = BR; g.lineWidth = 22; g.lineCap = 'round'; g.shadowColor = BR; g.shadowBlur = 20; const a = clamp(xk * 2), b = clamp(xk * 2 - 1); g.beginPath(); g.moveTo(400, 90); g.lineTo(lerp(400, 680, a), lerp(90, 270, a)); if (b > 0) { g.moveTo(680, 90); g.lineTo(lerp(680, 400, b), lerp(90, 270, b)); } g.stroke(); g.restore(); } }
// a red X over the frame centre (the wrong move)
function bigX(t, t0, x = CX, y = 1000, s = 1) { const q = (t - t0) / .35; if (q < 0) return; reset(); g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = BR; g.lineWidth = 46; g.lineCap = 'round'; g.shadowColor = BR; g.shadowBlur = 30; const a = clamp(q * 2), b = clamp(q * 2 - 1);
  g.beginPath(); g.moveTo(-260, -260); g.lineTo(lerp(-260, 260, a), lerp(-260, 260, a)); if (b > 0) { g.moveTo(260, -260); g.lineTo(lerp(260, -260, b), lerp(-260, 260, b)); } g.stroke(); g.restore(); }

// ---- h1: the display "12" dies; the car goes dark; the x-ray drops through twelve floors ----
S.hook = (t, u) => { const kN = wx('h1', 'namatay'), kL = wx('h1', 'labindalawang'), [k, k0] = subAt(t, [kN - .1, kL - .1]);
  if (k === 0) { CAPY = 1560; shot(t, 0, 2, [540, 960, 1.05], [540, 980, 1.25], { shake: 10 * Math.exp(-t * 3) + jolt(t, .9, 8) }); const a = t < kN - .6 ? 1 : elFlick(t, kN - .6, .5) * .8; elDisplayMacro(t, '12', a, a ? '^' : ''); L(540, 960, 900, '255,80,60', .7 * a, .3); lit('#2a2a30'); }
  else if (k === 1) { CAPY = 1500; shot(t, k0, 2.4, [540, 900, 1.15], [540, 960, 1.0], { shake: jolt(t, k0, 16) }); const on = elFlick(t, k0, .5); elCar(t, !!on, { num: on ? '12' : '' }); lit(on ? '#6a6a70' : '#121218'); amCut(t, k0); }
  else { CAPY = 1700; const p = eio(clamp((t - k0) / 1.9)); cam(540, lerp(ELY(12) + 160, ELY(0) - 60, p), lerp(1.25, .72, p), 0, jolt(t, k0, 6), t); elXray(t, { gap: 0 }); reset(); amCut(t, k0); }
  flash(t, 0, .25, '255,40,30'); chip('12 PALAPAG SA ILALIM MO', CX, CHIPY, t, .05, BR, 66, { out: E('h1') + .3 }); };
// ---- h2: the steel rope straining (the fear of falling); straight down the shaft, the question ----
S.fall = (t, u) => { const kP = wx('h2', 'pero'), [k, k0] = subAt(t, [kP - .1]); CAPY = 1600;
  if (!k) { shot(t, T('h2'), 3, [540, 900, 1.3], [540, 1000, 1.55], { shake: 3 }); elRope(t, 1); L(700, 700, 900, '200,220,255', 1, .2); lit('#2a2c34'); chip('BABAGSAK KA?', CX, CHIPY, t, T('h2') + .05, BY, 76, { out: kP - .15 }); }
  else { shot(t, k0, 3, [540, 1000, 1.0], [540, 1000, 1.25], { whip: 260 }); elShaftDown(t, clamp((t - k0) / 3)); amCut(t, k0); chip('ANO ANG PAPATAY?', CX, CHIPY, t, k0 + .05, BR, 76, { out: E('h2') + .3 }); } };
// ---- b1: the condo tower at night, a tilt up to the 18th floor; the lobby, Ella walking to the doors ----
S.tower = (t, u) => { const kA = wx('b1', 'alas'), [k, k0] = subAt(t, [kA - .1]); CAPY = 1640;
  if (!k) { shot(t, T('b1'), 3, [540, 1400, 1.0], [540, 700, 1.15]); g.drawImage(elTowerC(1), 0, -300); L(540, 300, 700, '255,226,170', .6, .2); lit('#a0a0b8'); chip('ELLA, 26, NURSE', CX, CHIPY, t, T('b1') + .2, BY, 70, { out: kA - .15 }); }
  else { shot(t, k0, 4, [540, 1100, 1.2], [540, 1000, 1.05], { whip: 240 }); elLobby(t, clamp((t - k0) / 4)); L(540, 300, 1000, '255,220,170', 1, .2); lit('#3a3440'); amCut(t, k0); chip('11:00 PM, PAUWI', CX, CHIPY, t, k0 + .05, BY, 70, { out: E('b1') + .3 }); } };
// ---- b2: inside, from behind her: the car lit, the floors counting up; the phone, 8% ----
S.ride = (t, u) => { const kE = wx('b2', 'eight'), [k, k0] = subAt(t, [kE - .15]); CAPY = 1700;
  if (!k) { shot(t, T('b2'), 5, [540, 1000, 1.0], [540, 1060, 1.18]); const fl = Math.min(11, 1 + Math.floor((t - T('b2')) * 2.2)); elCar(t, true, { num: String(fl) }); elFig(560, 1980, .92, t); lit('#6a6670'); chip('MAG-ISA', CX, CHIPY, t, T('b2') + .1, BY, 76, { out: kE - .2 }); }
  else { shot(t, k0, 3, [540, 1000, 1.25], [540, 980, 1.05], { whip: -240 }); bgc('#0a0c14'); elPhone(t, 'batt', { pct: 8 }); L(540, 900, 900, '150,180,255', 1, .2); lit('#2a2a34'); amCut(t, k0); chip('8% NA LANG', CX, CHIPY, t, k0 + .05, BR, 76, { out: E('b2') + .3 }); } };
// ---- b3: the panel, 18 lit; the bang (a dutch angle, the light dying); the city going dark block by block ----
S.stop = (t, u) => { const kK = wx('b3', 'kalabog'), kB = wx('b3', 'brownout'), [k, k0] = subAt(t, [kK - .1, kB - .1]);
  if (!k) { CAPY = 1700; shot(t, T('b3'), 3, [560, 1300, 1.5], [540, 1160, 1.3]); elPanel(t, { lit: [18] }); L(700, 900, 900, '255,226,190', 1, .2); lit('#4a4a52'); chip('IKA-12 PALAPAG', CX, CHIPY, t, T('b3') + .1, BY, 70, { out: kK - .2 }); }
  else if (k === 1) { CAPY = 1700; shot(t, k0, 1.5, [540, 700, 1.45, -.12], [540, 760, 1.3, -.08], { shake: jolt(t, k0, 26) }); const on = elFlick(t, k0 + .3, .7); elCar(t, !!on, { num: on ? '12' : '' }); lit(on ? '#5a5a60' : '#121218'); flash(t, k0, .2); chip('KALABOG!', CX, CHIPY, t, k0 + .05, BR, 86, { out: kB - .15 }); }
  else { CAPY = 1700; shot(t, k0, 3, [540, 1000, 1.1], [540, 960, 1.0], { whip: 260 }); elCity(t, clamp((t - k0) / 1.6)); lit('#a0a0b8'); amCut(t, k0); chip('BROWNOUT', CX, CHIPY, t, k0 + .05, BR, 90, { out: E('b3') + .3 }); } };
// ---- b4: her face in the phone's light, the car closing in behind her (dolly zoom); then tight on her breath ----
S.dark = (t, u) => { const kH = wx('b4', 'unti'), [k, k0] = subAt(t, [kH - .1]); CAPY = 1720; const p = clamp((t - T('b4')) / (E('b4') - T('b4') + .3));
  g.save(); cam(540, 960, 1, 0, 0, t); g.translate(540, 960); g.scale(lerp(1.0, 1.6, p), lerp(1.0, 1.6, p)); g.translate(-540, -960); elCar(t, false); g.restore(); dof(5);
  if (!k) { shot(t, T('b4'), 3, [540, 1000, 1.0], [520, 980, 1.12], { hand: 6 }); elProfile(560, 1060, 1.25, t, { expr: 'fear' }); }
  else { shot(t, k0, 3, [400, 1000, 1.5], [380, 1000, 1.75], { hand: 7, whip: 200 }); elProfile(560, 1060, 1.25, t, { expr: 'fear' }); amCut(t, k0); const br = .5 + .5 * Math.sin(t * 5); g.save(); g.globalAlpha = .35 * br; g.fillStyle = rg(260, 1140, 10, 160, ['rgba(220,230,255,.8)', 'rgba(220,230,255,0)']); g.fillRect(60, 960, 400, 400); g.restore(); }
  L(300, 1250, 520, '150,190,255', 1, .2); lit('#0e0f16'); chip('MADILIM. MAINIT.', CX, CHIPY, t, T('b4') + .1, BY, 74, { out: kH - .2 }); chip('KUMIKITID ANG HANGIN', CX, CHIPY, t, kH - .05, BR, 66, { out: E('b4') + .3 }); };
// ---- c1: the shaft from the pit, looking up at the car; save ----
S.save = (t, u) => { CAPY = 1600; shot(t, T('c1'), 4, [540, 1100, 1.0], [540, 900, 1.25]); elShaftUp(t); L(540, 960, 900, '255,170,90', .8, .2); lit('#1a1c24'); railIcon('save', t, T('c1') + .2, 1290); chip('I-SAVE MO ITO', CX, CHIPY, t, T('c1') + .05, BY, 76, { out: E('c1') + .3 }); };
// ---- x1: the x-ray of the car and its ropes; on "isa" every rope fades but one, glowing, and the car still hangs ----
S.ropes = (t, u) => { const kK = wx('x1', 'kable'), kI = wx('x1', 'isa'), [k, k0] = subAt(t, [kK - .1]); CAPY = 1760;
  if (!k) shot(t, T('x1'), 3, [540, ELY(12) + 60, 1.25], [540, ELY(12) - 40, 1.05]); else shot(t, k0, 3, [540, -380, .95], [540, -360, 1.15], { whip: 200 });
  elXray(t, { ropes: 6, one: ss(clamp((t - kI + .1) / .9)) }); reset(); amCut(t, k0);
  chip('HINDI KA BABAGSAK', CX, CHIPY, t, T('x1') + .1, BG, 74, { out: kK - .2 }); chip('4 HANGGANG 8 KABLE', CX, CHIPY, t, kK - .1, BY, 70, { out: kI - .2 }); chip('ISA LANG, KAYA NA', CX, CHIPY, t, kI - .1, BG, 76, { out: E('x1') + .3 }); };
// ---- x2: the safety brake bites the rail, sparks ----
S.brake = (t, u) => { const kP = wx('x2', 'preno'), kR = wx('x2', 'riles'); CAPY = 1760; shot(t, T('x2'), 2.5, [540, 900, 1.0], [540, 1040, 1.2], { shake: kP < t && t < kP + .6 ? 6 : 0, whip: 220 });
  if (t > kR - .1) cam(540, 1150, lerp(1.2, 1.5, eio(clamp((t - kR) / 1.2))), 0, 2, t); elBrake(t, clamp((t - kP + .1) / .5)); L(540, 1100, 800, '255,200,140', 1, .2); lit('#2a2a30');
  chip('MAY PRENO', CX, CHIPY, t, T('x2') + .1, BG, 80, { out: kR - .2 }); chip('KUMAKAPIT SA RILES', CX, CHIPY, t, kR - .1, BG, 70, { out: E('x2') + .3 }); };
// ---- x3: the dark car, the air threads coming in at the seams, dust in the phone light ----
S.air = (t, u) => { const kS = wx('x3', 'selyado'), [k, k0] = subAt(t, [kS - .1]); CAPY = 1760;
  if (!k) shot(t, T('x3'), 3, [540, 1000, 1.6], [540, 980, 1.4]); else shot(t, k0, 3, [540, 820, 1.0], [540, 860, 1.1], { whip: 220 });
  elCar(t, false); L(540, 1100, 520, '150,190,255', .8, .2); lit('#12131a'); elAir(t, k ? 1 : .8); amCut(t, k0);
  chip('HINDI KA MAUUBUSAN NG HANGIN', CX, CHIPY, t, T('x3') + .1, BG, 56, { out: kS - .2 }); chip('MAY SIWANG, MAY HANGIN', CX, CHIPY, t, kS - .1, BG, 64, { out: E('x3') + .3 }); };
// ---- x4: the doors with a red X; the x-ray from the side: the car half-way, the gap under the landing sill, the red drop to the pit ----
S.gap = (t, u) => { const kP = wx('x4', 'pinto'), kK = wx('x4', 'kapag'), kS = wx('x4', 'shaft'), [k, k0] = subAt(t, [kK - .1]);
  if (!k) { CAPY = 1760; shot(t, T('x4'), 3, [540, 1040, 1.3], [540, 1000, 1.45], { hand: 6 }); elCar(t, false, { open: .05 }); L(540, 1100, 560, '255,170,90', .8, .2); lit('#101016'); bigX(t, kP - .05, CX, 1040, 1.1); chip('ANG TOTOONG PUMAPATAY', CX, CHIPY, t, T('x4') + .1, BR, 64, { out: kK - .2 }); }
  else { CAPY = 1760; const p = eio(clamp((t - kS + .4) / 1.6)); cam(lerp(700, 640, p), lerp(ELY(12) + 120, 1700, p), lerp(1.5, .62, p), 0, 0, t); elXray(t, { gap: clamp((t - k0) / .6) }); reset(); amCut(t, k0);
    chip('ANG SIWANG SA ILALIM', CX, CHIPY, t, k0 + .05, BR, 68, { out: kS - .2 }); chip('ANG BUTAS NG SHAFT', CX, CHIPY, t, kS - .1, BR, 74, { out: E('x4') + .3 }); } };
// ---- x5: her hands prying the doors open half-way onto the shaft; then straight down: twelve floors of dark ----
S.pry = (t, u) => { const kP = wx('x5', 'pinilit'), kK = wx('x5', 'kalahati'), kD = wx('x5', 'ibaba'), [k, k0] = subAt(t, [kD - .1]); CAPY = 1760;
  if (!k) { const op = .48 * ss(clamp((t - kP) / (kK + .4 - kP))), strain = t > kP && t < kK + .4 ? 1 : 0; shot(t, T('x5'), 4, [540, 1080, 1.35], [540, 1100, 1.55], { shake: strain * 4, hand: 6 });
    elCar(t, false, { open: op, beyond: 'shaft' }); const gap = op * 210 * .96;
    for (const sd of [-1, 1]) { g.save(); g.translate(540 + sd * (gap + 185), 1040 + sd * 40 + Math.sin(t * 30) * 3 * strain); g.rotate(-sd * (Math.PI / 2 - .12)); g.scale(-sd, 1); g.drawImage(elArmC(), -70, 30); g.drawImage(elArmC(), -70, 330); ysHand(0, 30, 210, t, { rot: Math.PI, curl: [.85, .85, .8, .8], thumbA: .9, sleeve: false }); g.restore(); }
    L(540, 1000, 560, '255,170,90', .8, .2); lit('#101016'); chip('PINILIT NIYANG BUKSAN', CX, CHIPY, t, T('x5') + .1, BR, 66, { out: kD - .2 }); }
  else { shot(t, k0, 3, [540, 1000, 1.05], [540, 1000, 1.3], { whip: 260, hand: 5 }); elShaftDown(t, clamp((t - k0) / 2.5), { hands: .4 }); amCut(t, k0); chip('DILIM. 12 PALAPAG.', CX, CHIPY, t, k0 + .05, BR, 76, { out: E('x5') + .3 }); } };
// ---- s1: the alarm button, the bell; her thumb pressing it, the ring ----
S.bell = (t, u) => { const kA = wx('s1', 'alarm'), kM = wx('s1', 'matagal'), [k, k0] = subAt(t, [kA - .1]); CAPY = 1760;
  if (!k) { shot(t, T('s1'), 3, [540, 1200, 1.0], [520, 1500, 1.4]); elPanel(t, {}); const pu = .5 + .5 * Math.sin(t * 6); g.save(); g.strokeStyle = `rgba(46,224,122,${pu})`; g.lineWidth = 10; g.beginPath(); g.arc(380, 1700, 96, 0, TAU); g.stroke(); g.restore(); }
  else { shot(t, k0, 3, [460, 1560, 1.6], [440, 1600, 1.75], { whip: 220, shake: t > kM ? 3 : 0 }); elPanel(t, { bell: ss(clamp((t - kA) / .35)) }); amCut(t, k0); }
  L(500, 1500, 900, '255,226,190', 1, .2); lit('#3a3a42'); chip('ITO ANG DAPAT GAWIN', CX, CHIPY, t, T('s1') + .05, BG, 70, { out: kA - .2 }); chip('1. PINDUTIN ANG ALARM', CX, CHIPY, t, kA - .1, BG, 66, { out: kM - .2 }); chip('NANG MATAGAL', CX, CHIPY, t, kM - .1, BY, 80, { out: E('s1') + .3 }); };
// ---- s2: the phone dialling 911; the guard's desk phone ringing in the lobby ----
S.call = (t, u) => { const kG = wx('s2', 'guard'), kS = wx('s2', 'sabihin'), [k, k0] = subAt(t, [kG - .1]); CAPY = 1760;
  if (!k) { shot(t, T('s2'), 3, [540, 980, 1.05], [540, 960, 1.18]); bgc('#06080a'); elPhone(t, 'dial', { pct: 7 }); L(540, 900, 900, '120,230,150', 1, .2); lit('#20242a'); chip('2. TUMAWAG SA 911', CX, CHIPY, t, T('s2') + .05, BG, 70, { out: kG - .2 }); }
  else { shot(t, k0, 3, [700, 1300, 1.35], [760, 1240, 1.55], { whip: 240 }); elDesk(t, 1); L(800, 1100, 900, '255,220,170', 1, .2); lit('#3a3430'); amCut(t, k0); chip('O ANG GUARD', CX, CHIPY, t, k0 + .05, BY, 76, { out: kS - .2 }); chip('BUILDING + PALAPAG', CX, CHIPY, t, kS - .1, BY, 72, { out: E('s2') + .3 }); } };
// ---- s3: she sits in the corner, the phone's light; the hatch above with a red X; back to her, calm ----
S.wait = (t, u) => { const kK = wx('s3', 'kisame'), kH = wx('s3', 'hintayin'), [k, k0] = subAt(t, [kK - .3, kH - .1]); CAPY = 1760;
  if (k === 1) { shot(t, k0, 1.8, [540, 600, 1.2], [540, 300, 1.45], { whip: -200 }); elCar(t, false); elHatch(t, clamp((t - kK) / .5)); L(540, 250, 600, '255,170,90', .8, .2); lit('#121218'); amCut(t, k0); chip('HUWAG SA KISAME', CX, CHIPY + 200, t, k0 + .05, BR, 72, { out: kH - .2 }); return; }
  shot(t, k ? k0 : T('s3'), 4, k ? [380, 1500, 1.5] : [420, 1400, 1.1], k ? [400, 1520, 1.3] : [380, 1480, 1.35], { hand: k ? 2 : 4 }); elCar(t, false); elSit(330, 1700, .72, t, { flip: 1 }); L(420, 1450, 520, '150,190,255', 1, .2); lit('#0e0e14'); if (k) amCut(t, k0);
  chip('3. UMUPO, MALAYO SA PINTO', CX, CHIPY, t, T('s3') + .05, BG, 60, { out: kK - .4 }); chip('HINTAYIN ANG TULONG', CX, CHIPY, t, kH - .05, BG, 72, { out: E('s3') + .3 }); };
// ---- r1: forty minutes (the dark tower); a flashlight through the seam; the doors open onto the lit hall; her face, relief ----
S.rescue = (t, u) => { const kF = wx('r1', 'flashlight'), kB = wx('r1', 'bumukas'), kT = wx('r1', 'tamang'), [k, k0] = subAt(t, [kF - .5, kB - .1, kT - .1]); CAPY = 1760;
  if (!k) { shot(t, T('r1'), 4, [540, 900, 1.0], [540, 700, 1.15]); g.drawImage(elTowerC(0), 0, -300); lit('#b4b4cc'); chip('40 MINUTO', CX, CHIPY, t, wx('r1', 'apatnapung') - .1, BY, 86, { out: kF - .3 }); }
  else if (k === 1) { shot(t, k0, 2.5, [540, 1040, 1.5], [540, 1000, 1.3], { whip: 220 }); elCar(t, false, { beam: clamp((t - kF + .5) / .6) }); L(540, 1000, 700, '255,240,200', clamp((t - kF) / .6), .2); lit('#141418'); amCut(t, k0); chip('MAY FLASHLIGHT', CX, CHIPY, t, k0 + .1, BY, 74, { out: kB - .2 }); }
  else if (k === 2) { const op = ss(clamp((t - k0) / 1.1)); shot(t, k0, 2, [540, 1000, 1.2], [540, 1000, 1.02]); elCar(t, false, { open: op, beyond: 'hall' }); L(540, 1100, lerp(500, 1400, op), '255,236,200', 1, .25); lit('#1a1a22'); amCut(t, k0); }
  else { shot(t, k0, 3, [520, 1000, 1.1], [540, 1000, 1.2], { hand: 3 }); bgc('#4a3826'); g.fillStyle = rg(200, 900, 50, 1100, ['rgba(255,230,180,.6)', 'rgba(255,230,180,0)']); g.fillRect(0, 0, 1080, 1920); elProfile(580, 1040, 1.25, t, { expr: 'relief' }); L(200, 900, 1100, '255,226,180', 1, .25); lit('#5a4a40'); amCut(t, k0); }
  chip('TAMANG PALAPAG', CX, CHIPY, t, kT - .05, BG, 80, { out: E('r1') + .3 }); };
// ---- c2: the display back on, 12; comment ----
S.comment = (t, u) => { CAPY = 1600; shot(t, T('c2'), 4, [540, 1000, 1.2], [540, 960, 1.05]); elDisplayMacro(t, '12', 1); L(540, 960, 900, '255,80,60', .7, .3); lit('#3a3a40'); dimAll(.2);
  railIcon('comment', t, wx('c2', 'comment') - .1, 1290); chip('NA-STUCK KA NA BA?', CX, CHIPY, t, T('c2') + .05, BY, 70, { out: wx('c2', 'oo') - .1 }); chip('OO O HINDI?', CX, CHIPY, t, wx('c2', 'oo') - .05, BG, 92, { out: E('c2') + .3 }); };
// ---- z1: the city's lights coming back; the share sheet on "send"; the narrator ----
S.cta = (t, u) => { const sn = wx('z1', 'isend'), dk = wx('z1', 'dark'), [k, k0] = subAt(t, [sn - .15, dk - .1]);
  if (k === 0) { CAPY = 1560; shot(t, T('z1'), 4, [540, 1000, 1.25], [540, 960, 1.05]); elCity(t, 1 - clamp((t - T('z1')) / 2.6)); lit('#a0a0b8'); chip('ANG PINAKAMATAPANG: MAGHINTAY', CX, CHIPY, t, T('z1') + .05, BY, 54, { out: sn - .2 }); return; }
  if (k === 1) { CAPY = 1560; shot(t, k0, 2.5, [540, 960, 1.0], [540, 940, 1.15], { whip: 280 }); bgc('#0a0a0e'); elPhone(t, 'send', { pick: Math.floor((t - k0) * 2.5) % 6 }); L(540, 900, 900, '200,200,255', 1, .2); lit('#2a2a34'); amCut(t, k0); railIcon('share', t, sn - .1, 1430); chip('I-SEND SA NAKATIRA SA CONDO', CX, CHIPY, t, sn - .05, BY, 56, { out: dk - .15 }); return; }
  CAPY = 1500; cam(540, 960, lerp(1.0, 1.08, eio(clamp((t - k0) / 3))), 0, 0, t); g.drawImage(elTowerC(1), 0, -500); dof(7); cam(540, 960, 1, 0, 0, t); lit('#8a8aa0'); amHost(t, 540, 3900, 1.5, { enter: k0, lean: k0 + 1.2 }); amCut(t, k0); bigCard(t, k0, 'DARK PSYCHE', 'NANDITO AKO PARA SABIHIN', BY); };
