// ================= scenes: HIGH BLOOD, ANG TAHIMIK NA PUMAPATAY. Daga look: one hero per shot, lamp-lit, camera always moving.
// Every text element sits on one axis, CX: chips at y 300, captions at CAPY, cards centred. =================
const S = {};
let CAPY = 1330;
const SCN = { h1: 'cr', h2: 'artery', h3: 'stat', h4: 'cuff', r1: 'salt', r2: 'food', r3: 'bed', r4: 'walk', r5: 'check', x1: 'reading', z1: 'cta' };
const CHIPY = 300;

// ---- hook: the CR at night. The gripo drips into the timba. At "natumba" his hand slaps the tiles and slides down, the tabo is knocked off. ----
S.cr = (t, u) => { const nt = wx('h1', 'natumba'), p = ss(clamp(u / 3.5));
  cam(lerp(560, 600, p), lerp(1060, 1120, p), lerp(.98, 1.12, p), 0, t > nt && t < nt + .5 ? 5 * Math.exp(-(t - nt) * 8) : 0, t); crSet(t, { fall: nt });
  const k_ = keep(); lightPass('#1e2028'); k_();
  chip('30 ANYOS', CX, CHIPY, t, -.3, '#ffd040', 76, { out: nt - .15 }); chip('STROKE', CX, CHIPY, t, nt - .1, '#ff4a5a', 84, { out: E('h1') + .3 }); };

// ---- no warning: the artery, cells streaming, the wall heaving with every beat; a plaque bulges at "babala" ----
S.artery = (t, u) => { const bb = wx('h2', 'babala'); cam(lerp(540, 520, ss(u / 4)), lerp(960, 900, ss(u / 4)), lerp(1.0, 1.15, ss(u / 4)), 0, 0, t);
  artery(t, { plaque: sm(t, bb - .3, bb + .6), press: 1 + sm(t, bb - .2, bb + .3) * .8 }); const k_ = keep(); lightPass('#2a1418'); k_();
  ['WALANG SAKIT NG ULO', 'WALANG HILO', 'WALANG BABALA'].forEach((s, i) => { const t0 = [wx('h2', 'walang'), LN.h2.words[4] ? LN.h2.words[4][1] : 0, LN.h2.words[6] ? LN.h2.words[6][1] : 0][i]; chip(s, CX, CHIPY, t, t0 - .05, i === 2 ? '#ff4a5a' : '#ffd040', 68, { out: i < 2 ? [LN.h2.words[4], LN.h2.words[6]][i][1] - .15 : E('h2') + .3 }); }); };

// ---- the WHO figure, over the heart: almost half don't know ----
S.stat = (t, u) => { const kl = wx('h3', 'kalahati'), sk = wx('h3', 'silent'), p = ss(clamp(u / 7));
  cam(lerp(540, 560, p), lerp(1000, 940, p), lerp(.95, 1.12, p), 0, 0, t); g.fillStyle = lg(0, -400, 0, 2400, ['#140608', '#200a0e', '#0e0406']); g.fillRect(-400, -400, 1900, 2800);
  for (let i = 0; i < 20; i++) { const bx = hash(i * 3.3) * 1500 - 200, by = hash(i * 5.1) * 2400 - 300, r = 60 + 140 * hash(i * 7.7); g.fillStyle = rg(bx, by, r * .4, r, ['rgba(200,60,70,.12)', 'rgba(0,0,0,0)']); g.beginPath(); g.arc(bx, by, r, 0, TAU); g.fill(); }
  heartPlate(560, 1080, 1.15, t, { bpm: 72 + sm(t, sk - .3, sk + .5) * 30 }); const k_ = keep(); lightPass('#26141a'); k_();
  chip('44%', CX, CHIPY, t, kl - .1, '#ff4a5a', 120, { out: sk - .4 }); chip('HINDI ALAM NA MAY HIGH BLOOD', CX, CHIPY + 150, t, kl + .2, '#ffd040', 56, { out: sk - .4 });
  chip('AYON SA WHO', CX, CHIPY, t, T('h3') + .1, '#ffd040', 70, { out: kl - .15 }); chip('SILENT KILLER', CX, CHIPY, t, sk - .1, '#ff4a5a', 84, { out: E('h3') + .3 }); };

// ---- the open loop: the monitor, cuffed arm, the display blinking dashes: one number ----
S.cuff = (t, u) => { const p = ss(clamp(u / 5)); cam(lerp(560, 620, p), lerp(1080, 1000, p), lerp(.92, 1.08, p), 0, 0, t); bpSet(t, { dash: Math.sin(t * 5) > 0 });
  const k_ = keep(); lightPass('#221c1a'); k_();
  chip('ISANG NUMERO', CX, CHIPY, t, wx('h4', 'numerong') - .15, '#ffd040', 76, { out: wx('h4', 'sasabihin') - .1 }); chip('NASA DULO', CX, CHIPY, t, wx('h4', 'sasabihin') - .05, '#ff4a5a', 76, { out: E('h4') + .3 }); };

// ---- rule 1: a teaspoon, heaped, the shaker still pouring ----
S.salt = (t, u) => { const ks = wx('r1', 'kutsaritang'), p = ss(clamp(u / 5)); cam(lerp(540, 520, p), lerp(1040, 1000, p), lerp(.95, 1.2, p), 0, 0, t);
  kitchenBack(t); tableTop(1060); dof(4); spoonSalt(500, 1260, 1.25, t, { fill: .55 + .45 * sm(t, T('r1'), ks) }); shaker(760, 760, -2.3, t, 1 - sm(t, ks, ks + .4));
  L(420, 700, 900, '255,214,160', 1, .2); L(500, 1300, 700, null, .7); const k_ = keep(); lightPass('#221c18'); k_();
  chip('1. BAWASAN ANG ALAT', CX, CHIPY, t, T('r1') + .1, '#ffd040', 70, { out: ks - .2 }); chip('MAX 1 KUTSARITA / ARAW', CX, CHIPY, t, ks - .1, '#ff4a5a', 68, { out: E('r1') + .3 }); };

// ---- rule 2: breakfast from above; at "nakatagong" the salt in each dish glints ----
S.food = (t, u) => { const nk = wx('r2', 'nakatagong'), p = ss(clamp(u / 5)); cam(lerp(500, 600, p), lerp(900, 1100, p), lerp(1.05, 1.0, p), lerp(-.05, .03, p), 0, t);
  breakfast(t, { glint: sm(t, nk - .2, nk + 1.2) }); const k_ = keep(); lightPass('#221c18'); k_();
  chip('2. NAKATAGONG ASIN', CX, CHIPY, t, T('r2') + .1, '#ffd040', 70, { out: E('r2') + .3 }); };

// ---- rule 3: 2:47 AM, still awake: the phone's light on the face-down sleeper's pillow ----
S.bed = (t, u) => { const p = ss(clamp(u / 5)), sh = Math.sin(t * 1.3) * 5;
  cam(lerp(540, 560, p), lerp(980, 940, p), lerp(1.0, 1.12, p), 0, 0, t);
  // behind: the pillow and the kumot, dark, soft
  g.fillStyle = lg(0, -400, 0, 2400, ['#0a0c14', '#121628', '#08090e']); g.fillRect(-400, -400, 1900, 2800);
  ell(300, 520, 520, 260); g.fillStyle = lg(0, 260, 0, 780, ['#4a5068', '#2a2e40']); g.fill(); for (let k = 0; k < 6; k++) { g.strokeStyle = 'rgba(10,12,20,.5)'; g.lineWidth = 6; g.beginPath(); g.moveTo(-100 + k * 140, 400); g.quadraticCurveTo(-60 + k * 140, 520, -110 + k * 150, 700); g.stroke(); }
  g.fillStyle = lg(0, 1300, 0, 2400, ['#5a2a34', '#2a1218']); g.beginPath(); g.moveTo(-400, 1500); g.bezierCurveTo(200, 1300, 700, 1420, 1500, 1350); g.lineTo(1500, 2400); g.lineTo(-400, 2400); g.fill(); g.save(); g.clip(); for (let i = 0; i < 30; i++) line([[-400 + i * 70, 1300], [-300 + i * 70, 2400]], 4, 'rgba(255,200,170,.12)'); for (let i = 0; i < 12; i++) line([[-400, 1400 + i * 90], [1500, 1360 + i * 90]], 4, 'rgba(255,200,170,.1)'); g.restore();
  dof(6); phoneHand(560 + sh, 1000, 1.25, t, { mode: 'lock', rot: -.06, clock: '2:47', dry: 1 }); L(560, 900, 640, '140,170,255', 1, .35); L(560, 1400, 500, null, .5); lightPass('#141626');
  chip('3. MATULOG NANG SAPAT', CX, CHIPY, t, T('r3') + .1, '#ffd040', 70, { out: wx('r3', 'puyat') - .15 }); chip('PUYAT + STRESS = TAAS PRESYON', CX, CHIPY, t, wx('r3', 'puyat') - .1, '#ff4a5a', 58, { out: E('r3') + .3 }); };

// ---- rule 4: the walk, at ankle height, sure steps ----
S.walk = (t, u) => { cam(lerp(540, 560, ss(u / 6)), lerp(1250, 1230, ss(u / 6)), lerp(1.08, 1.0, ss(u / 6)), 0, 0, t);
  lowWalk(t, { gait: GAIT.sure, ph: t * GAIT.sure.speed, dist: t * GAIT.sure.speed / TAU * GAIT.sure.stride * 2 }); const k_ = keep(); lightPass('#22222e'); k_();
  chip('4. GUMALAW', CX, CHIPY, t, T('r4') + .1, '#ffd040', 76, { out: wx('r4', 'kahit') - .15 }); chip('30 MINUTO ARAW-ARAW', CX, CHIPY, t, wx('r4', 'kahit') - .1, '#2ee07a', 70, { out: E('r4') + .3 }); };

// ---- rule 5: the reading, live: the cuff pumps up, the numbers climb, then bleed down ----
S.check = (t, u) => { const st = T('r5') + .3, p = ss(clamp(u / 5)); cam(lerp(560, 620, p), lerp(1080, 980, p), lerp(.92, 1.1, p), 0, 0, t);
  bpSet(t, { p: cuffP(t - st) }); const k_ = keep(); lightPass('#221c1a'); k_();
  chip('5. MAGPA-BP CHECK', CX, CHIPY, t, T('r5') + .1, '#ffd040', 72, { out: wx('r5', 'libre') - .15 }); chip('LIBRE SA HEALTH CENTER', CX, CHIPY, t, wx('r5', 'libre') - .1, '#2ee07a', 66, { out: E('r5') + .3 }); };

// ---- the answer: 140 / 90 on the display, flagged HIGH; then the three stroke signs, then: hospital ----
S.reading = (t, u) => { const n = wx('x1', 'one'), ng = wx('x1', 'ngumiwi'), nh = wx('x1', 'nanghina'), bu = wx('x1', 'bulol'), os = wx('x1', 'ospital'), sg = sm(t, ng - .6, ng - .2);
  const p = ss(clamp((t - n + .3) / 1.4)); cam(lerp(640, 700, p), lerp(860, 820, p), lerp(1.25, 1.6, p), 0, 0, t);
  bpSet(t, { res: t > n - .1 ? [140, 90, 88] : null, dash: t <= n - .1, warn: t > n + .4 }); dof(sg * 8); const k_ = keep(); lightPass('#221c1a'); k_();
  if (sg > 0) { reset(); g.fillStyle = `rgba(8,4,6,${.55 * sg})`; g.fillRect(0, 0, W, H); }
  chip('140 / 90', CX, CHIPY, t, n - .05, '#ff4a5a', 96, { out: ng - .5 }); chip('MAGPATINGIN NA', CX, CHIPY + 150, t, wx('x1', 'magpatingin') - .1, '#ffd040', 64, { out: ng - .5 });
  signCard(CX, 560, seg(t, ng - .1, ng + .3), 'face', 'NGUMIWI ANG MUKHA'); signCard(CX, 820, seg(t, nh - .1, nh + .3), 'arm', 'NANGHINA ANG BRASO'); signCard(CX, 1080, seg(t, bu - .1, bu + .3), 'speech', 'BULOL MAGSALITA');
  chip('OSPITAL AGAD', CX, CHIPY, t, os - .1, '#ff4a5a', 84, { out: E('x1') + .3 }); };

// ---- CTA: the morning table, barako and tuyo ----
S.cta = (t, u) => { const p = ss(clamp(u / 4)); cam(lerp(560, 540, p), lerp(1100, 1060, p), lerp(1.05, .98, p), 0, 0, t); breakfast(t, {}); dof(3); coffeeMug(720, 1280, 1.1, t);
  L(720, 1100, 600, '255,200,140', 1, .2); const k_ = keep(); lightPass('#2a2420'); k_();
  bigCard(t, T('z1') + .2, 'I-SEND MO SA TATAY MO', 'NA MAHILIG SA TUYO AT KAPE', '#ffd040'); };
