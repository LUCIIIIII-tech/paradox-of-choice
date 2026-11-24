// ================= scenes: MAY KUMAKATOK. Daga look: one hero per shot, lamp-lit night, camera always moving =================
const S = {};
let CAPY = 1330;
const SCN = { h1: 'knock', h2: 'gap', h3: 'case', h4: 'behind', r1: 'chain', r2: 'peep', r3: 'hotline', r4: 'voice', r5: 'dial', x1: 'lights', z1: 'cta' };
const ROOMDIM = '#262430';

// ---- hook: the door at 2 AM, knocked on from frame 0. The door rattles, dust drops off the frame, the chain bounces, two feet under the door. ----
S.knock = (t, u) => { const b = wx('h1', 'buksan'), push = ss(clamp(u / 3.2));
  cam(lerp(560, 610, push), lerp(980, 840, push), lerp(.9, 1.1, push), 0, 0, t); doorSet(t);
  const k_ = keep(); lightPass(ROOMDIM); k_();
  chip('2:00 AM', CX, 300, t, -.3, '#ff4a5a', 70, { out: wx('h1', 'may') - .1 });
  chip('MAY KUMAKATOK', CX, 300, t, wx('h1', 'may') - .05, '#ff4a5a', 76, { out: b - .1 }); chip('HUWAG BUKSAN', CX, 300, t, b - .05, '#ffd040', 76, { out: E('h1') + .3 }); };

// ---- the gap under the door, from the floor: boots outside; at "ID" the card slides in to us ----
S.gap = (t, u) => { const id = wx('h2', 'id'), mr = wx('h2', 'meralco');
  cam(lerp(540, 520, ss(u / 4)), lerp(1000, 1060, ss(u / 4)), lerp(1.04, 1.16, ss(u / 4)), 0, 0, t); gapShot(t, { card: id - .35 });
  const k_ = keep(); lightPass('#221e24'); k_();
  chip('"TAGA-MERALCO PO"', CX, 300, t, mr - .2, '#ffd040', 64, { out: id - .5 }); chip('MAY ID PA', CX, 300, t, id - .1, '#ffd040', 70, { out: E('h2') + .3 }); };

// ---- the research: interviews with caught burglars. The typed page, the tape turning; the highlighter finds the answer ----
S.case = (t, u) => { const km = wx('h3', 'kumakatok'), tao = wx('h3', 'tao'), p = ss(clamp(u / 7));
  cam(lerp(520, 470, p), lerp(1000, 760, p), lerp(1.0, 1.45, p), lerp(-.04, .02, p), 0, t);
  caseDesk(t, { hl1: sm(t, km - .2, km + .6), hl2: sm(t, tao - .9, tao) }); dof(0); const k_ = keep(); lightPass('#241e1c'); k_();
  timerCard(CX, 300, t, 'INTERVIEW', 'MGA NAHULING MAGNANAKAW', '#ffd040', back(seg(t, T('h3') + .1, T('h3') + .4), 1.6) * (1 - sm(t, km - .4, km - .1)));
  chip('KUMAKATOK MUNA', CX, 300, t, km - .05, '#ff4a5a', 70, { out: wx('h3', 'para') - .1 }); chip('PARA MALAMAN KUNG MAY TAO', CX, 300, t, wx('h3', 'para') + .4, '#ffd040', 58, { out: E('h3') + .3 }); };

// ---- her at the door, from behind, frozen; the feet still there under it ----
S.behind = (t, u) => { const p = ss(clamp(u / 5));
  cam(lerp(560, 600, p), lerp(900, 760, p), lerp(1.0, 1.18, p), 0, 0, t); doorSet(t); dof(4);
  reset(); const hb = herBack(560, 1420 + (1 - p) * 40, 1.9, t); const k_ = keep(); lightPass(ROOMDIM); reset(); herRim(hb, .9); k_();
  chip('ISANG PAGKAKAMALI', CX, 300, t, wx('h4', 'pagkakamali') - .1, '#ff4a5a', 70, { out: wx('h4', 'sasabihin') - .1 }); chip('NASA DULO', CX, 300, t, wx('h4', 'sasabihin') - .05, '#ffd040', 70, { out: E('h4') + .3 }); };

// ---- rule 1: the door on its chain; a gloved hand comes round the edge and shoves; the chain snaps taut, the screws pull ----
S.chain = (t, u) => { const kd = wx('r1', 'kadena'), res = { gap: 0 };
  cam(lerp(620, 640, ss(u / 3)), lerp(1040, 1000, ss(u / 3)), lerp(1.3, 1.45, ss(u / 3)), 0, u > kd - T('r1') && u < kd - T('r1') + .4 ? 3 * Math.exp(-(t - kd) * 6) : 0, t);
  chainShot(t, kd, { t0: T('r1'), hand: kd - .7 }); const k_ = keep(); lightPass('#221e24'); k_();
  chip('1. HUWAG BUKSAN', CX, 300, t, T('r1') + .1, '#ffd040', 70, { out: kd - .1 }); chip('KAHIT NAKA-KADENA', CX, 300, t, kd - .05, '#ff4a5a', 70, { out: E('r1') + .3 }); };

// ---- rule 2: through the door viewer. Ask the name and the ID number. ----
S.peep = (t, u) => { const pn = wx('r2', 'pangalan'); cam(540, 900, lerp(1.0, 1.08, ss(u / 4)), 0, 0, t);
  peepView(t, 540, 960, 520, { look: Math.sin(t * .8) }); L(540, 780, 600, null, 1); L(540, 1200, 600, null, .8); const k_ = keep(); lightPass('#1c1a22'); k_();
  chip('2. TANUNGIN SA LIKOD NG PINTO', CX, 300, t, T('r2') + .1, '#ffd040', 56, { out: pn - .1 }); chip('PANGALAN + ID NUMBER', CX, 300, t, pn - .05, '#ffd040', 66, { out: E('r2') + .3 }); };

// ---- rule 3: call the hotline yourself, 16211, not his number ----
S.hotline = (t, u) => { const n = wx('r3', '16211'), num = '16211', d = [0, 1, 2, 3, 4].map(i => n - .6 + i * .3), k = d.filter(x => t > x).length, pr = d.findIndex(x => t > x && t < x + .2);
  cam(lerp(560, 520, ss(u / 5)), lerp(1000, 940, ss(u / 5)), lerp(1.0, 1.15, ss(u / 5)), 0, 0, t);
  cam(560, 900, .95, 0, 0, t); doorSet(t, { feet: true }); dof(9); cam(lerp(560, 520, ss(u / 5)), lerp(1000, 940, ss(u / 5)), lerp(1.0, 1.15, ss(u / 5)), 0, 0, t);
  phoneHand(560, 1080, 1.22, t, { mode: 'dial', num: num.slice(0, k), press: pr >= 0 ? num[pr] : '', rot: -.04, thumb: pr >= 0 ? [.1, 0] : [0, 0] });
  L(560, 950, 600, '170,200,255', 1, .3); L(560, 1350, 600, null, .6); lightPass('#1a1a26');
  chip('3. HINDI NANININGIL SA BAHAY', CX, 300, t, T('r3') + .1, '#ffd040', 56, { out: n - 1.0 }); chip('TAWAGAN: 16211', CX, 300, t, n - .6, '#2ee07a', 72, { out: E('r3') + .3 }); };

// ---- rule 4: she turns from the door and calls into the house as if someone is there; the feet outside step back ----
S.voice = (t, u) => { const pa = wordTx('r4', 'pa'), lb = wx('r4', 'labas'), tu = sm(t, pa - .5, pa - .1), p = ss(clamp(u / 4));
  cam(lerp(600, 560, p), lerp(880, 940, p), lerp(1.1, 1.02, p), 0, 0, t); doorSet(t, { back: sm(t, lb, lb + 1.2) }); dof(4);
  reset(); const hb = herBack(560, 1440, 1.85, t, { turn: tu, mouth: t > pa && t < E('r4') ? Math.abs(Math.sin(t * 14)) : 0 }); const k_ = keep(); lightPass(ROOMDIM); reset(); herRim(hb, .9); k_();
  chip('4. KUNWARING MAY KASAMA', CX, 300, t, T('r4') + .1, '#ffd040', 62, { out: pa - .2 });
  if (t > pa - .15) { const k = back(seg(t, pa - .15, pa + .15), 1.6); reset(); g.save(); g.translate(CX, 470); g.scale(k, k); glass(-400, -80, 800, 160, 30, '#ffffff', 4); text('"PA, MAY TAO SA LABAS!"', 0, 20, 64, '#ffffff', 'Anton'); g.restore(); } };

// ---- rule 5: 9-1-1 ----
S.dial = (t, u) => { const n9 = wx('r5', '911'), d = [n9 - .5, n9 - .1, n9 + .3], num = '911'.slice(0, d.filter(x => t > x).length), pr = d.findIndex(x => t > x && t < x + .25);
  cam(560, 900, .95, 0, 0, t); doorSet(t); dof(9); cam(lerp(540, 520, ss(u / 4)), lerp(900, 980, ss(u / 4)), lerp(1.15, 1.4, ss(u / 4)), 0, 0, t);
  phoneHand(540, 1130, 1.25, t, { mode: 'dial', num, press: pr >= 0 ? '911'[pr] : '', rot: .04, thumb: pr >= 0 ? (('911'[pr] === '9') ? [.18, -.1] : [-.05, .1]) : [0, 0] });
  L(540, 900, 560, '170,200,255', 1, .3); L(540, 1300, 600, null, .6); lightPass('#1a1a28');
  chip('5. TUMAWAG SA 911', CX, 300, t, T('r5') + .1, '#ff4a5a', 66, { out: E('r5') }); };

// ---- the answer, from across the street: the house goes dark and quiet: he stays. The lights and the TV come on: he walks away. ----
S.lights = (t, u) => { const th = wx('x1', 'tumahimik'), ay = wx('x1', 'ayon'), lp = wx('x1', 'lumilipat'), gs = wx('x1', 'gising');
  const lights = t < th ? 1 : t < ay ? 1 - sm(t, th, th + .25) : sm(t, ay + 1.2, ay + 1.5) * .8 + sm(t, gs - .2, gs + .2) * .2, tv = t < th ? 1 - sm(t, th, th + .2) : sm(t, ay + 1.4, ay + 1.6);
  const p = ss(clamp(u / 9)); cam(lerp(720, 760, p), lerp(1180, 1220, p), lerp(1.3, 1.22, p), 0, 0, t); houseNight(t, { lights, tv });
  // him at the door: still while it's dark; turns and walks off past the gate when he hears the house
  const go = Math.max(0, t - lp), wx_ = 800 + go * go * 30 + go * 150, sc = 470 + go * 60; const bm = figAt('man', wx_, 1690 + go * 30, sc, t, { st: go > 0 ? 1 : 0, ph: t * 6.4, slot: 1, cap: go > 0 ? 1 : 1e-6, col: '#141a24' });
  frontGate(t); dof(0); const k_ = keep(); lightPass('#1a1a26'); k_(); rimLight(bm, .7);
  chip('ANG PAGKAKAMALI: TUMAHIMIK', CX, 300, t, th - .2, '#ff4a5a', 60, { out: ay - .2 }); chip('MAY TAO? LILIPAT SILA', CX, 300, t, ay - .1, '#ffd040', 64, { out: gs - .3 }); chip('IPARINIG NA GISING KA', CX, 300, t, gs - .3, '#2ee07a', 64, { out: E('x1') + .2 }); };

// ---- CTA: the door, chained and bolted, the hall light on, nothing under the door any more ----
S.cta = (t, u) => { const p = ss(clamp(u / 4)); cam(lerp(600, 560, p), lerp(900, 960, p), lerp(1.06, .96, p), 0, 0, t); doorSet(t, { feet: false }); const k_ = keep(); lightPass('#2c2a34'); k_();
  bigCard(t, T('z1') + .2, 'I-SEND MO SA NANAY MO', 'O SA NAKATIRANG MAG-ISA', '#ffd040'); };
