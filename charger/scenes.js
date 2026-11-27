// ================= scenes: CHARGER SA UNAN. A true case told minute by minute, then the PH fires, the reveal, the rules. Daga look; all text on the CX axis, one chip at a time. =================
const S = {};
let CAPY = 1330;
const SCN = { h1: 'pillow', h2: 'sleeper', h3: 'morning', h4: 'outlet', h5: 'battery', h6: 'fire', c1: 'save', x1: 'stall', r1: 'move', r2: 'compare', r3: 'swollen', r4: 'night', c2: 'comment', z1: 'cta' };
const CHIPY = 300, NDIM = '#16141e';

// ---- hook: the phone glowing on the pillow, the heat rising off it; on "hindi na siya nagising" it flares ----
S.pillow = (t, u) => { CAPY = 1330; const hn = wx('h1', 'hindi'), p = ss(clamp(u / 4.5)); cam(lerp(540, 560, p), lerp(960, 1000, p), lerp(1.05, 1.6, p), 0, t > hn && t < hn + .5 ? 6 * Math.exp(-(t - hn) * 6) : 0, t);
  cgBedroom(t, { heat: sm(t, 0, hn), flare: t > hn ? clamp((t - hn) / 1.2) : 0 }); const k_ = keep(); lightPass(NDIM); k_();
  if (t > hn + .9) { reset(); g.fillStyle = `rgba(0,0,0,${sm(t, hn + .9, hn + 1.4)})`; g.fillRect(0, 0, W, H); }
  chip("GABI-GABI MO 'TO", CX, CHIPY, t, -.3, '#ffd040', 76, { out: hn - .1 }); };

// ---- the case: October 2019, a 14-year-old, music on, the phone charging on the pillow by her head ----
S.sleeper = (t, u) => { CAPY = 1330; const ft = wx('h2', 'fourteen'), un = wx('h2', 'unan'), p = ss(clamp(u / 9)); cam(lerp(500, 560, p), lerp(900, 1000, p), lerp(1.0, 1.4, p), 0, 0, t);
  cgBedroom(t, { sleeper: true, heat: sm(t, un, un + 2) * .5 }); const k_ = keep(); lightPass(NDIM); k_();
  chip('OKTUBRE 2019 · KAZAKHSTAN', CX, CHIPY, t, T('h2') + .1, '#ffd040', 64, { out: ft - .1 }); chip('14 ANYOS', CX, CHIPY, t, ft - .05, '#ff4a5a', 84, { out: un - .2 }); chip('NAKA-CHARGE SA UNAN', CX, CHIPY, t, un - .15, '#ffd040', 66, { out: E('h2') + .3 }); };

// ---- the morning: grey light through the curtain, the scorched pillow, the blackened phone, a last thread of smoke ----
S.morning = (t, u) => { CAPY = 1330; const sb = wx('h3', 'sumabog'), p = ss(clamp(u / 9)); cam(lerp(540, 560, p), lerp(880, 1000, p), lerp(1.0, 1.45, p), 0, 0, t);
  cgBedroom(t, { phone: true, burnt: true, scorch: 1, morning: true });
  g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = lg(860, 0, 560, 1200, ['rgba(220,230,255,.3)', 'rgba(220,230,255,0)']); poly([[860, 70], [980, 70], [800, 1300], [300, 1300]]); g.fill(); g.restore();
  for (let i = 0; i < 4; i++) { const ph = (t * .25 + i * .25) % 1; g.strokeStyle = `rgba(200,200,210,${.25 * (1 - ph)})`; g.lineWidth = 14; g.beginPath(); for (let k = 0; k <= 20; k++) { const v = k / 20, yy = 990 - v * 500 * ph - v * 200, xx = 560 + Math.sin(v * 6 + t + i) * 40 * v; k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); }
  L(900, 400, 1000, '210,220,255', 1, .1); L(560, 1000, 500, null, .7); const k_ = keep(); lightPass('#2a2c36'); k_();
  chip('KINAUMAGAHAN', CX, CHIPY, t, T('h3') + .1, '#ffd040', 76, { out: wx('h3', 'ayon') - .1 }); chip('NAG-OVERHEAT, SUMABOG', CX, CHIPY, t, sb - .3, '#ff4a5a', 70, { out: E('h3') + .3 }); };

// ---- the open loop: a PH bedroom wall, the socket, the overloaded strip; one charger glows hot ----
S.outlet = (t, u) => { CAPY = 1330; const bf = wx('h4', 'bfp'), p = ss(clamp(u / 7)); cam(lerp(540, 540, p), lerp(900, 1240, p), lerp(1.0, 1.4, p), 0, 0, t); outletWall(t, { glow: sm(t, bf - .5, bf + .5) }); const k_ = keep(); lightPass('#1c1a22'); k_();
  chip('SA PILIPINAS', CX, CHIPY, t, wx('h4', 'pilipinas') - .1, '#ffd040', 76, { out: bf - .3 }); chip('ISANG BAGAY SA KWARTO MO', CX, CHIPY, t, bf - .25, '#ff4a5a', 64, { out: wx('h4', 'sasabihin') - .1 }); chip('NASA DULO', CX, CHIPY, t, wx('h4', 'sasabihin') - .05, '#ffd040', 76, { out: E('h4') + .3 }); };

// ---- how: the cell heating, the runaway loop, the pillow as a lid, the vent flame ----
S.battery = (t, u) => { CAPY = 1330; const th = wx('h5', 'thermal'), un = wx('h5', 'kapag') + .1, k = sm(t, T('h5'), E('h5') - .5), p = ss(clamp(u / 12)); cam(540, lerp(980, 900, p), lerp(.95, 1.1, p), 0, 0, t);
  batteryCut(t, k, { loop: sm(t, th - .3, th + .3) * (1 - sm(t, un + 1.5, un + 2)), lid: sm(t, wx('h5', 'unan') - .8, wx('h5', 'unan')) }); const k_ = keep(); lightPass('#1a1418'); k_();
  chip('LITHIUM-ION', CX, CHIPY, t, T('h5') + .1, '#ffd040', 76, { out: th - .3 }); chip('THERMAL RUNAWAY', CX, CHIPY, t, th - .25, '#ff4a5a', 76, { out: wx('h5', 'unan') - .9 }); chip('WALANG LALABASAN ANG INIT', CX, CHIPY, t, wx('h5', 'unan') - .85, '#ff4a5a', 62, { out: E('h5') + .3 }); };

// ---- PH cases: the row of houses catching one after another ----
S.fire = (t, u) => { CAPY = 1330; const md = wx('h6', 'mandaue'), p = ss(clamp(u / 10)); cam(lerp(540, 600, p), lerp(900, 960, p), lerp(1.0, 1.12, p), 0, 0, t); roofFire(t, lerp(.1, .45, sm(t, T('h6'), md - .3)) + sm(t, md, E('h6')) * .55); const k_ = keep(); lightPass('#1a1216'); k_();
  chip('DAVAO 2024: 20 BAHAY', CX, CHIPY, t, T('h6') + .1, '#ff4a5a', 70, { out: md - .2 }); chip('MANDAUE 2025: 50 BAHAY', CX, CHIPY, t, md - .15, '#ff4a5a', 70, { out: E('h6') + .3 }); };

// ---- save ----
S.save = (t, u) => { CAPY = 1330; cam(560, 1000, 1.1, 0, 0, t); cgBedroom(t, { heat: .4 }); dof(6); const k_ = keep(); lightPass(NDIM); k_();
  reset(); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 0, W, H); railIcon('save', t, T('c1') + .05, 1560); chip("I-SAVE MO 'TO", CX, CHIPY, t, T('c1') + .05, '#ffd040', 80, { out: E('c1') + .3 }); };

// ---- the reveal: the sidewalk stall, the ₱50 sign, a red X ----
S.stall = (t, u) => { CAPY = 1330; const bk = wx('x1', 'bangketa'), ql = wx('x1', 'quality'), p = ss(clamp(u / 7)); cam(lerp(540, 560, p), lerp(960, 880, p), lerp(1.0, 1.2, p), 0, 0, t); stall(t); const k_ = keep(); lightPass('#1a1820'); k_();
  if (t > ql - .1) { const k = back(seg(t, ql - .1, ql + .2), 1.8); reset(); g.save(); g.translate(CX, 860); g.scale(k, k); g.strokeStyle = '#ff3a48'; g.lineWidth = 36; g.lineCap = 'round'; g.shadowColor = 'rgba(255,40,60,.9)'; g.shadowBlur = 40; g.beginPath(); g.moveTo(-250, -200); g.lineTo(250, 200); g.moveTo(250, -200); g.lineTo(-250, 200); g.stroke(); g.restore(); }
  chip('ANG SINISISI NG BFP', CX, CHIPY, t, T('x1') + .1, '#ffd040', 70, { out: bk - .2 }); chip('MURANG CHARGER SA BANGKETA', CX, CHIPY, t, bk - .15, '#ff4a5a', 62, { out: E('x1') + .3 }); };

// ---- rules ----
S.move = (t, u) => { CAPY = 1330; const hw = wx('r1', 'huwag'); cam(lerp(700, 820, ss(clamp(u / 4))), 980, 1.2, 0, 0, t); ruleMove(t, hw); const k_ = keep(); lightPass(NDIM); k_();
  chip('1. HINDI SA KAMA O UNAN', CX, CHIPY, t, T('r1') + .1, '#ffd040', 66, { out: E('r1') + .3 }); };
S.compare = (t, u) => { CAPY = 1330; const og = wx('r2', 'original'), cf = wx('r2', 'certified'); cam(540, lerp(1000, 960, ss(clamp(u / 4))), lerp(1.0, 1.08, ss(clamp(u / 4))), 0, 0, t); chargerPair(t, seg(t, og, og + .3), seg(t, cf, cf + .3)); const k_ = keep(); lightPass('#1e1c22'); k_();
  chip('2. ORIGINAL O CERTIFIED', CX, CHIPY, t, T('r2') + .1, '#2ee07a', 70, { out: E('r2') + .3 }); };
S.swollen = (t, u) => { CAPY = 1330; const tn = wx('r3', 'tanggalin'); cam(lerp(560, 640, ss(clamp(u / 4))), lerp(1000, 900, ss(clamp(u / 4))), lerp(1.0, 1.1, ss(clamp(u / 4))), 0, 0, t); swollen(t, tn); const k_ = keep(); lightPass('#1e1a1c'); k_();
  chip('3. MAINIT O LUMOLOBO?', CX, CHIPY, t, T('r3') + .1, '#ffd040', 66, { out: tn - .1 }); chip('TANGGALIN AGAD', CX, CHIPY, t, tn - .05, '#ff4a5a', 76, { out: E('r3') + .3 }); };
S.night = (t, u) => { CAPY = 1330; const bf = wx('r4', 'payo'); cam(lerp(900, 980, ss(clamp(u / 4))), 980, 1.4, 0, 0, t); cgNightstand(t, { clock: '11:30' }); const k_ = keep(); lightPass(NDIM); k_();
  chip('4. HINDI BUONG GABI', CX, CHIPY, t, T('r4') + .1, '#ffd040', 70, { out: bf - .1 }); chip('PAYO NG BFP', CX, CHIPY, t, bf - .05, '#2ee07a', 76, { out: E('r4') + .3 }); };

// ---- comment, share ----
S.comment = (t, u) => { CAPY = 1330; cam(560, 1000, 1.1, 0, 0, t); cgBedroom(t, {}); dof(6); const k_ = keep(); lightPass(NDIM); k_();
  reset(); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 0, W, H); railIcon('comment', t, T('c2') + .05, 1290); chip('SAAN KA NAGCHA-CHARGE?', CX, CHIPY, t, T('c2') + .05, '#ffd040', 64, { out: E('c2') + .3 }); };
S.cta = (t, u) => { CAPY = 1330; cam(lerp(940, 900, ss(clamp(u / 4))), 1000, 1.3, 0, 0, t); cgNightstand(t, { clock: '6:00' }); const k_ = keep(); lightPass(NDIM); k_(); railIcon('share', t, T('z1') + .05, 1430);
  bigCard(t, T('z1') + .2, 'I-SEND SA KAPATID MO', 'NA NATUTULOG NA HAWAK ANG PHONE', '#ffd040'); };
