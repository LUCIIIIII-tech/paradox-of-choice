// ================= scenes: BYSTANDER EFFECT. Daga look: one hero per shot, lamp-lit, camera always moving. All text on the CX axis. =================
const S = {};
let CAPY = 1330;
const SCN = { h1: 'mrt', h2: 'lab', h3: 'ring', c1: 'save', r1: 'shout', r2: 'point', r3: 'dial', r4: 'follow', x1: 'reveal', c2: 'comment', z1: 'cta' };
const CHIPY = 300, PDIM = '#262830';
// the crowd on the platform: [X, Z, options]. Far to near (the painter's order).
const CROWD = [[-1.6, 7.5, { h: 1.7, hair: 'short', jacket: '#3a3a3e', ph: 1 }], [.5, 7.0, { h: 1.6, fem: 1, hair: 'long', jacket: '#4a3a2a', ph: 2 }], [-.5, 5.9, { h: 1.75, hair: 'cap', jacket: '#1e2a22', capc: '#2a2a2e', ph: 3 }],
  [-1.7, 4.75, { h: 1.65, hair: 'pony', fem: 1, jacket: '#5a5a60', bag: 'back', ph: 4 }], [.85, 4.5, { h: 1.72, hair: 'hood', jacket: '#2a2a2e', ph: 5 }], [-.75, 3.65, { h: 1.68, hair: 'short', jacket: '#34405a', bag: 'sling', ph: 6 }],
  [.3, 2.9, { h: 1.74, hair: 'short', jacket: '#8a1a22', pants: '#1a1a1e', build: .7, ph: 7, red: 1 }], [-1.25, 2.55, { h: 1.6, fem: 1, hair: 'pony', jacket: '#3a2a34', bag: 'back', bagc: '#2a3a5a', ph: 8 }], [1.05, 2.2, { h: 1.66, hair: 'cap', jacket: '#4a4236', ph: 9 }]];
function crowd(t, o = {}) { for (const [X, Z, p] of CROWD) { if (o.skip && o.skip(p)) continue; commuter(X + (o.dx || 0), Z, t, { ...p, lit: X < 0 ? 1 : -1, rimc: '220,232,255' }); const [lx, ly] = pp(X, Z, 2.2); L(lx, ly, 2200 / Z, '230,236,255', .9, .03); } }

// ---- hook: from the floor of the platform. Her hand on the tiles, the phone sliding away, a crowd standing still. The train goes by. ----
S.mrt = (t, u) => { CAPY = 1330; const wl = wx('h1', 'walang'), p = ss(clamp(u / 4));
  cam(lerp(540, 520, p), lerp(1000, 940, p), lerp(1.0, 1.1, p), 0, 0, t); platformSet(t, { train: 1 - sm(t, 1.5, 3.5) }); crowd(t); dof(1.5);
  limpHand(250, 1560, 2.0, t, { rot: -.12 }); droppedPhone(t, 0, 600, 1700, -.2);
  const k_ = keep(); lightPass(PDIM); k_();
  chip('MRT, RUSH HOUR', CX, CHIPY, t, -.3, '#ffd040', 66, { out: wl - .1 }); chip('WALANG LUMAPIT', CX, CHIPY, t, wl - .05, '#ff4a5a', 80, { out: E('h1') + .3 }); };

// ---- 1968: the booth, the intercom, the two bars ----
S.lab = (t, u) => { CAPY = 1330; const a = wx('h2', '85'), b = wx('h2', '31'), p = ss(clamp(u / 8));
  cam(lerp(540, 560, p), lerp(960, 900, p), lerp(1.0, 1.12, p), 0, 0, t); labBooth(t); dof(sm(t, a - .5, a) * 5); const k_ = keep(); lightPass('#2a241c'); k_();
  chip('1968: PAG-AARAL', CX, CHIPY, t, T('h2') + .1, '#ffd040', 70, { out: a - .5 });
  statBars(t, 85, 31, sm(t, a - .3, a + .6), sm(t, b - .3, b + .6)); };

// ---- everyone waiting for someone else: a ring of shoes from above, round the dropped phone, each pair turning to look at the next ----
S.ring = (t, u) => { CAPY = 1330; const p = ss(clamp(u / 5)); cam(540, lerp(1000, 980, p), lerp(1.0, 1.15, p), lerp(-.1, .05, p), 0, t); shoeRing(t, { look: 1 });
  const k_ = keep(); lightPass('#26262e'); k_();
  chip('LAHAT NAGHIHINTAY', CX, CHIPY, t, T('h3') + .1, '#ffd040', 72, { out: wx('h3', 'pangungusap') - .3 }); chip('ISANG PANGUNGUSAP', CX, CHIPY, t, wx('h3', 'pangungusap') - .1, '#ff4a5a', 76, { out: E('h3') + .3 }); };

// ---- save: the platform, soft; the bookmark flies to the save button ----
S.save = (t, u) => { CAPY = 1330; cam(540, 960, 1.05, 0, 0, t); platformSet(t, {}); crowd(t); dof(6); limpHand(240, 1600, 1.7, t, { rot: -.08 }); const k_ = keep(); lightPass(PDIM); k_();
  reset(); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 0, W, H); railIcon('save', t, T('c1') + .05, 1560);
  chip("I-SAVE MO 'TO", CX, CHIPY, t, T('c1') + .05, '#ffd040', 80, { out: E('c1') + .3 }); };

// ---- rule 1: "TULONG!" goes out and breaks up into the noise ----
S.shout = (t, u) => { CAPY = 1330; const tl = wx('r1', 'tulong'), p = ss(clamp(u / 4)); cam(540, lerp(980, 940, p), lerp(1.05, 1.15, p), 0, 0, t); platformSet(t, { train: .5 }); crowd(t); dof(5); const k_ = keep(); lightPass(PDIM); k_();
  tulongBurst(t, tl - .1, 1 - sm(t, E('r1'), E('r1') + .3));
  chip('1. HINDI "TULONG" LANG', CX, CHIPY, t, T('r1') + .1, '#ffd040', 66, { out: E('r1') + .3 }); };

// ---- rule 2: pick one. Her hand points; the light finds one man in a red jacket ----
S.point = (t, u) => { CAPY = 1330; const it = wx('r2', 'ituro'), sp = sm(t, it - .3, it + .4), p = ss(clamp(u / 5)); cam(lerp(540, 560, p), lerp(960, 900, p), lerp(1.05, 1.15, p), 0, 0, t);
  platformSet(t, {}); crowd(t); const [rx, ry] = pp(.3, 2.9, 1.2); L(rx, ry, 520 * sp + 1, '255,220,170', 1.3 * sp, .35 * sp);
  pointHand(lerp(-300, 170, ss(clamp((t - it + .6) / .6))), 1560, 2.3, -.62, t); const k_ = keep(); lightPass('#1e2028'); k_();
  chip('2. PUMILI NG ISA', CX, CHIPY, t, T('r2') + .1, '#ffd040', 72, { out: wx('r2', 'suot') - .2 }); chip('SABIHIN ANG SUOT NIYA', CX, CHIPY, t, wx('r2', 'suot') - .1, '#ff4a5a', 70, { out: E('r2') + .3 }); };

// ---- rule 3: give him one job: 9-1-1 ----
S.dial = (t, u) => { CAPY = 1330; const n9 = wx('r3', '911'), d = [n9 - .5, n9 - .1, n9 + .3], num = '911'.slice(0, d.filter(x => t > x).length), pr = d.findIndex(x => t > x && t < x + .25);
  cam(540, 960, 1.0, 0, 0, t); platformSet(t, {}); crowd(t); dof(9); cam(lerp(540, 520, ss(u / 4)), lerp(900, 980, ss(u / 4)), lerp(1.15, 1.35, ss(u / 4)), 0, 0, t);
  phoneHand(540, 1130, 1.25, t, { mode: 'dial', num, press: pr >= 0 ? '911'[pr] : '', rot: .04, thumb: pr >= 0 ? (('911'[pr] === '9') ? [.18, -.1] : [-.05, .1]) : [0, 0], dry: 1, clock: '6:12' });
  L(540, 900, 560, '170,200,255', 1, .3); L(540, 1300, 600, null, .6); lightPass('#1a1a28');
  chip('3. ISANG TRABAHO: 911', CX, CHIPY, t, T('r3') + .1, '#ff4a5a', 70, { out: E('r3') + .3 }); };

// ---- rule 4: one pair of shoes steps in; then the rest follow ----
S.follow = (t, u) => { CAPY = 1330; const km = wx('r4', 'kumilos'), sn = wx('r4', 'susunod'); cam(540, 990, 1.1, .05, 0, t);
  shoeRing(t, { look: 1 - sm(t, km - .3, km), step: i => i === 2 ? (t - km) / .8 : (t - sn - (i * 3 % 8) * .12) / .9 }); const k_ = keep(); lightPass('#26262e'); k_();
  chip('4. ISA LANG ANG KAILANGAN', CX, CHIPY, t, T('r4') + .1, '#2ee07a', 62, { out: E('r4') + .3 }); };

// ---- the answer: the sentence, and the man in red who can't hide in the crowd any more ----
S.reveal = (t, u) => { const ik = wx('x1', 'ikaw'), kp = wx('x1', 'kapag'), p = ss(clamp(u / 9)); cam(lerp(560, 600, p), lerp(800, 700, p), lerp(1.05, 1.25, p), 0, 0, t);
  platformSet(t, {}); crowd(t, { skip: q => q.red }); dof(5 * sm(t, ik, ik + .6)); const [rx, ry] = pp(.3, 2.9); personBack(rx, ry, FOC2 / 2.9, t, { ...CROWD[6][2], lit: -1, turn: sm(t, kp, kp + .8) * .8 }); L(rx, ry - 200, 520, '255,220,170', 1.2, .35);
  const k_ = keep(); lightPass('#1a1c24'); k_();
  CAPY = 1600; if (t > ik - .1) { const k = back(seg(t, ik - .1, ik + .2), 1.6); reset(); g.save(); g.translate(CX, 1180); g.scale(k, k); glass(-470, -170, 940, 340, 30, '#ff4a5a', 5, '#ff4a5a'); text('"IKAW, NAKA-PULANG DAMIT,', 0, -50, 62, '#ffffff', 'Anton'); text('TUMAWAG KA SA 911."', 0, 50, 72, '#ffd040', 'Anton'); g.restore(); }
  chip('ANG PANGUNGUSAP', CX, CHIPY, t, T('x1') + .05, '#ffd040', 66, { out: ik - .2 }); chip('HINDI NA SIYA MAKAKAPAGTAGO', CX, CHIPY, t, kp + .2, '#ff4a5a', 62, { out: E('x1') + .3 }); };

// ---- comment: the crowd, soft; the comment icon flies to its button ----
S.comment = (t, u) => { CAPY = 1330; cam(540, 960, 1.05, 0, 0, t); platformSet(t, {}); crowd(t); dof(6); const k_ = keep(); lightPass(PDIM); k_();
  reset(); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 0, W, H); railIcon('comment', t, T('c2') + .05, 1290);
  chip('I-COMMENT: SAAN MO NAKITA?', CX, CHIPY, t, T('c2') + .05, '#ffd040', 64, { out: E('c2') + .3 }); };

// ---- CTA: two commuters side by side on the platform, the share arrow ----
S.cta = (t, u) => { CAPY = 1330; const p = ss(clamp(u / 4)); cam(lerp(540, 560, p), lerp(880, 820, p), lerp(1.2, 1.3, p), 0, 0, t); platformSet(t, { train: .6 }); crowd(t, { skip: q => q.ph > 6 }); dof(3);
  commuter(-.42, 2.4, t, { h: 1.62, fem: 1, hair: 'pony', jacket: '#3a2a34', bag: 'back', bagc: '#2a3a5a', lit: 1, rimc: '220,232,255', ph: 11 }); commuter(.16, 2.5, t, { h: 1.74, hair: 'short', jacket: '#34405a', lit: -1, rimc: '220,232,255', ph: 12, turn: -.4 });
  L(540, 500, 700, '230,236,255', 1, .1); const k_ = keep(); lightPass(PDIM); k_(); railIcon('share', t, T('z1') + .05, 1430);
  bigCard(t, T('z1') + .2, 'I-SEND SA KASAMA MO', 'SA BIYAHE ARAW-ARAW', '#ffd040'); };
