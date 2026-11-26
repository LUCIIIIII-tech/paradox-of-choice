// ================= scenes: LINDOL, THE BIG ONE. A 3-second shock on frame 0, then the facts, the drill, the myth. All text on the CX axis. =================
const S = {};
let CAPY = 1330;
const SCN = { h1: 'quake', h2: 'map', h3: 'door', c1: 'save', r1: 'drop', r2: 'cover', r3: 'hold', r4: 'outside', x1: 'reveal', c2: 'comment', z1: 'cta' };
const CHIPY = 300, RDIM = '#262428';
const shakeCam = (cx, cy, z, t, amp = 1) => { cam(cx + quakeX(t) * amp, cy + quakeY(t) * amp, z, QK * Math.sin(t * 17) * .012 * amp, 0, t); };

// ---- hook: frame 0, everything at once. The alert, the jolt, the crack, the glass ----
S.quake = (t, u) => { CAPY = 1330; QK = 1 - .5 * sm(t, 3, E('h1') + .3); const p = ss(clamp(u / 4));
  shakeCam(lerp(560, 600, p), lerp(900, 960, p), lerp(1.08, 1.0, p), t, 1.6); quakeRoom(t, { crack: sm(t, 0, 2.2), glassAt: .75, plaster: .35 });
  const k_ = keep(); lightPass('#140e10'); k_();
  if (t < .25) { reset(); g.fillStyle = `rgba(255,255,255,${.5 * (1 - t / .25)})`; g.fillRect(0, 0, W, H); }                                       // the first jolt: a flash
  chip('LINDOL', CX, CHIPY, t, -.3, '#ff4a5a', 96, { out: wx('h1', 'ang') - .1 }); chip('UNANG 3 SEGUNDO', CX, CHIPY, t, wx('h1', 'ang') - .05, '#ffd040', 76, { out: E('h1') + .3 }); };

// ---- the fault: Metro Manila at night, the line lighting up north to south; 34,000; 1658 ----
S.map = (t, u) => { CAPY = 1330; QK = 0; const a = wx('h2', 'thirty'), y = wx('h2', 'sixteen'), p = ss(clamp(u / 9)); cam(lerp(560, 640, p), lerp(900, 1000, p), lerp(1.0, 1.18, p), 0, 0, t);
  faultMap(t, sm(t, T('h2'), wx('h2', 'fault') + .8)); const k_ = keep(); lightPass('#1a1c26'); k_();
  chip('WEST VALLEY FAULT', CX, CHIPY, t, T('h2') + .1, '#ff4a5a', 70, { out: a - .3 }); countCard(t, a - .1, 34000, 'TINATAYANG MAMAMATAY', '#ff4a5a');
  chip('HULING GUMALAW: 1658', CX, CHIPY, t, y - .1, '#ffd040', 66, { out: wx('h2', 'bumabalik') - .1 }); chip('BUMABALIK KADA 200-400 TAON', CX, CHIPY, t, wx('h2', 'bumabalik') - .05, '#ff4a5a', 58, { out: E('h2') + .3 }); };

// ---- the open loop: a doorway in the dark, racking ----
S.door = (t, u) => { CAPY = 1330; QK = .4; const p = ss(clamp(u / 4)); shakeCam(540, lerp(980, 900, p), lerp(.98, 1.12, p), t, .8); doorway(t); const k_ = keep(); lightPass('#1e1a1c'); k_();
  chip('AKALA MO LIGTAS', CX, CHIPY, t, T('h3') + .1, '#ffd040', 72, { out: wx('h3', 'sasabihin') - .1 }); chip('NASA DULO', CX, CHIPY, t, wx('h3', 'sasabihin') - .05, '#ff4a5a', 76, { out: E('h3') + .3 }); };

// ---- save ----
S.save = (t, u) => { CAPY = 1330; QK = .3; shakeCam(560, 960, 1.05, t, .5); quakeRoom(t, { crack: 1 }); dof(6); const k_ = keep(); lightPass('#221c1e'); k_();
  reset(); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 0, W, H); railIcon('save', t, T('c1') + .05, 1560);
  chip("I-SAVE MO 'TO", CX, CHIPY, t, T('c1') + .05, '#ffd040', 80, { out: E('c1') + .3 }); };

// ---- rule 1: down, now: both hands slap flat on the tiles ----
S.drop = (t, u) => { CAPY = 1330; QK = .9; const dp = wx('r1', 'dumapa'), p = ss(clamp(u / 4)); shakeCam(540, lerp(1100, 1200, p), lerp(1.0, 1.12, p), t, .8); lowFloor(t); handsDown(t, dp + .05);
  L(540, 600, 900, '255,214,160', .8, .15); L(540, 1400, 900, '255,70,60', .7, .15); const k_ = keep(); lightPass('#1e1a1c'); k_();
  chip('1. DUMAPA AGAD', CX, CHIPY, t, T('r1') + .1, '#ffd040', 76, { out: wx('r1', 'huwag') - .1 }); chip('HUWAG TUMAYO, TUMAKBO', CX, CHIPY, t, wx('r1', 'huwag') - .05, '#ff4a5a', 66, { out: E('r1') + .3 }); };
// ---- rule 2: under the table, the back of her head, hands locked over the neck ----
S.cover = (t, u) => { CAPY = 1330; QK = .9; const tk = wx('r2', 'takpan'), p = ss(clamp(u / 5)); shakeCam(540, lerp(960, 900, p), lerp(1.0, 1.1, p), t, .8); underTable(t); lowFloor2(t);
  nape(540, 900, 1.6, t); L(540, 1000, 800, '255,70,60', .9, .2); L(540, 300, 700, '255,214,160', .5, .1); const k_ = keep(); lightPass('#1c1818'); k_();
  chip('2. SUMILONG SA MESA', CX, CHIPY, t, T('r2') + .1, '#ffd040', 72, { out: tk - .1 }); chip('TAKPAN ULO AT BATOK', CX, CHIPY, t, tk - .05, '#ff4a5a', 72, { out: E('r2') + .3 }); };
// ---- rule 3: the hand round the table leg, knuckles white, until the shaking stops ----
S.hold = (t, u) => { CAPY = 1330; const tg = wx('r3', 'tumigil'); QK = .9 * (1 - sm(t, tg, tg + .8)); const p = ss(clamp(u / 4)); shakeCam(540, lerp(980, 920, p), lerp(1.0, 1.12, p), t, .8);
  g.fillStyle = lg(0, -400, 0, 2400, ['#141214', '#221e1c', '#121010']); g.fillRect(-400, -400, 1900, 2800); gripLeg(t); L(560, 900, 800, '255,214,160', .9, .2); L(800, 1300, 700, '255,70,60', .6, .15); const k_ = keep(); lightPass('#1e1a1a'); k_();
  chip('3. KUMAPIT HANGGANG TUMIGIL', CX, CHIPY, t, T('r3') + .1, '#ffd040', 60, { out: E('r3') + .3 }); };

// ---- rule 4: outside, the parapet blocks rain down on the sidewalk ----
S.outside = (t, u) => { CAPY = 1330; QK = .8; const lb = wx('r4', 'bumabagsak'), p = ss(clamp(u / 4)); shakeCam(540, lerp(900, 980, p), lerp(.95, 1.05, p), t, 1); streetFall(t, T('r4') + .3); const k_ = keep(); lightPass('#1e1c22'); k_();
  chip('4. HUWAG LUMABAS', CX, CHIPY, t, T('r4') + .1, '#ffd040', 76, { out: lb - .1 }); chip('ANG BUMABAGSAK ANG PUMAPATAY', CX, CHIPY, t, lb - .05, '#ff4a5a', 58, { out: E('r4') + .3 }); };

// ---- the answer: the doorway, debris falling through it, a red X ----
S.reveal = (t, u) => { CAPY = 1330; QK = .5; const pn = wx('x1', 'pintuan'), p = ss(clamp(u / 6)); shakeCam(540, lerp(960, 900, p), lerp(1.0, 1.15, p), t, .7); doorway(t, { debris: pn + .3 }); const k_ = keep(); lightPass('#1e1a1c'); k_();
  if (t > pn) { const k = back(seg(t, pn, pn + .3), 1.8); reset(); g.save(); g.translate(CX, 940); g.scale(k, k); g.strokeStyle = '#ff3a48'; g.lineWidth = 40; g.lineCap = 'round'; g.shadowColor = 'rgba(255,40,60,.9)'; g.shadowBlur = 40; g.beginPath(); g.moveTo(-220, -320); g.lineTo(220, 320); g.moveTo(220, -320); g.lineTo(-220, 320); g.stroke(); g.restore(); }
  chip('ANG PINTUAN', CX, CHIPY, t, pn - .05, '#ff4a5a', 84, { out: wx('x1', 'hindi') - .1 }); chip('HINDI KA NITO POPROTEKTAHAN', CX, CHIPY, t, wx('x1', 'hindi') - .05, '#ffd040', 60, { out: E('x1') + .3 }); };

// ---- comment ----
S.comment = (t, u) => { CAPY = 1330; QK = 0; cam(560, 960, 1.05, 0, 0, t); quakeRoom(t, { crack: 1 }); dof(6); const k_ = keep(); lightPass('#221c1e'); k_();
  reset(); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 0, W, H); railIcon('comment', t, T('c2') + .05, 1290);
  chip('NASAAN KA NUNG HULING LINDOL?', CX, CHIPY, t, T('c2') + .05, '#ffd040', 58, { out: E('c2') + .3 }); };

// ---- CTA: the family's tsinelas by the door, the share arrow ----
S.cta = (t, u) => { CAPY = 1330; QK = 0; const p = ss(clamp(u / 4)); cam(lerp(560, 540, p), lerp(1320, 1280, p), lerp(1.25, 1.15, p), 0, 0, t);
  g.fillStyle = '#1a1816'; g.fillRect(-400, -400, 1900, 2800); kTileFloor(1100, 2400, t, 540, 400);
  [[300, 1500, 1.25, -.2, '#2a6aa8', 0], [420, 1540, 1.25, .1, '#2a6aa8', 0], [600, 1480, 1.05, -.05, '#c83a5a', 0], [700, 1520, 1.05, .2, '#c83a5a', 0], [820, 1600, .75, -.3, '#e8b020', 0], [890, 1630, .75, .1, '#e8b020', 0], [460, 1700, .7, .3, '#3aa86a', 0], [540, 1720, .7, -.1, '#3aa86a', 0]].forEach(([x, y, s, r, c, f]) => kTsinelas(x, y, s, r, c, f));
  L(540, 1300, 900, '255,214,160', 1, .2); const k_ = keep(); lightPass('#2a2622'); k_(); railIcon('share', t, T('z1') + .05, 1430);
  bigCard(t, T('z1') + .2, 'I-SEND SA PAMILYA MO', 'SA METRO MANILA', '#ffd040'); };
