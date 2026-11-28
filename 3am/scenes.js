// ================= scenes: 3AM. The narrator does the intro and the closing tagline, and pops in once at the reveal; never parked in a corner. He moves: steps in, breathes, sways, leans in.
// Every line cuts between 2-3 shots on its words (amCut flashes), each shot a visual hook for that line's feeling. Night: cold blue room, red clock, one warm lamp. Text on the CX axis, one chip at a time. =================
const S = {};
let CAPY = 1330;
const SCN = { h1: 'hook', h2: 'many', c1: 'save', b1: 'cycle', b2: 'cortisol', b3: 'glass', x1: 'paralysis', c2: 'comment', r1: 'calm', z1: 'cta' };
const CHIPY = 300, NIGHT = '#141824';
const subAt = (t, cuts) => { let k = 0; for (let i = 0; i < cuts.length; i++) if (t >= cuts[i]) k = i + 1; return [k, k ? cuts[k - 1] : -1]; };
const amRoom = (t, o = {}) => { cgBedroom(t, { phone: false, ...o }); amWoman(320, 990, .3, -1.25, t, { open: o.open || 0 }); blanket(t, { breathe: 1 }); };
const herShot = (t, t0, o = {}) => { const p = ss(clamp((t - t0) / 3)); cam(lerp(540, 560, p), lerp(980, 950, p), lerp(1.0, 1.12, p), 0, o.shake ? 3 * Math.exp(-(t - t0) * 6) : 0, t); amHerClose(t, o); const k_ = keep(); lightPass('#101422'); k_(); };

// ---- hook: the narrator's tagline to camera; hard cut to 3:00; rings over the sleeper; the shadow in the door ----
S.hook = (t, u) => { const al = wx('h1', 'alas'), ng = wx('h1', 'nagising'), at = wx('h1', 'at'), [k, k0] = subAt(t, [al - .05, ng - .05, at - .05]);
  if (k === 0) { CAPY = 1500; cam(540, lerp(980, 940, ss(clamp(u / 3))), lerp(1.0, 1.06, ss(clamp(u / 3))), 0, 0, t); amRoom(t); amClock(880, 1040, .35, t, { txt: '2:59' }); dof(7);
    reset(); cam(540, lerp(980, 940, ss(clamp(u / 3))), lerp(1.0, 1.06, ss(clamp(u / 3))), 0, 0, t); L(380, 300, 900, C.warm, .7, .15); const k_ = keep(); lightPass(NIGHT); k_(); amHost(t, 540, 3900, 1.5, { flick: t < .6, enter: 0, lean: wx('h1', 'ayaw') });
    chip('MAY MGA BAGAY NA AYAW MONG MALAMAN', CX, CHIPY, t, -.3, '#ffd040', 52, { out: al - .1 }); return; }
  CAPY = 1330;
  if (k === 1) { const p = ss(clamp((t - k0) / 2)); cam(540, 960, lerp(1.3, 1.6, p), 0, t - k0 < .25 ? 6 * (1 - (t - k0) / .25) : 0, t); g.fillStyle = '#050508'; g.fillRect(-400, -400, 1900, 2800); woodPiece(-300, 1060, 1700, 600, 0, 41); amClock(540, 960, 1.0, t, { txt: t < k0 + .25 ? '2:59' : '3:00' }); const k_ = keep(); lightPass('#0c0e16'); k_(); }
  if (k === 2) herShot(t, k0, { open: sm(t, k0 + .15, k0 + .32), red: 1, reflect: 'clock', shake: 1 });
  if (k === 3) { const p = ss(clamp((t - k0) / 3)); cam(540, lerp(1040, 1000, p), lerp(1.0, 1.35, p), 0, 0, t); amDoor(t, sm(t, k0, k0 + 1.4)); const k_ = keep(); lightPass('#0a0c14'); k_(); }
  if (k > 0) amCut(t, k0);
  chip('3:00 AM', CX, CHIPY, t, al - .05, '#ff4a5a', 96, { out: at - .1 }); chip('MAY NAKATINGIN', CX, CHIPY, t, at - .05, '#ff4a5a', 80, { out: E('h1') + .3 }); };

// ---- you are not alone: the apartment block, window after window lighting at 3 ----
S.many = (t, u) => { CAPY = 1330; const ga = wx('h2', 'gabi'), [k, k0] = subAt(t, [wx('h2', 'maraming') - .05]);
  if (k === 0) { cam(540, lerp(1000, 960, ss(clamp(u / 3))), lerp(1.15, 1.0, ss(clamp(u / 3))), 0, 0, t); amBuilding(t, .05); const k_ = keep(); lightPass('#10141e'); k_(); }
  else { const p = ss(clamp((t - k0) / 4)); cam(540, lerp(1100, 960, p), lerp(1.0, .9, p), 0, 0, t); amBuilding(t, .05 + .7 * sm(t, k0, ga + .6)); const k_ = keep(); lightPass('#10141e'); k_(); amCut(t, k0); }
  chip('HINDI KA NAG-IISA', CX, CHIPY, t, T('h2') + .1, '#ffd040', 76, { out: ga - .1 }); chip('GABI-GABI', CX, CHIPY, t, ga - .05, '#ff4a5a', 90, { out: E('h2') + .3 }); };

S.save = (t, u) => { CAPY = 1330; cam(540, 980, 1.05, 0, 0, t); amRoom(t); amClock(1090, 1010, .18, t); dof(5); const k_ = keep(); lightPass(NIGHT); k_();
  reset(); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(0, 0, W, H); railIcon('save', t, T('c1') + .05, 1560); chip("I-SAVE MO 'TO", CX, CHIPY, t, T('c1') + .05, '#ffd040', 80, { out: E('c1') + .3 }); };

// ---- the cycles: the chart draws; push into the 3 AM marker; a small noise and the sleeper stirs ----
S.cycle = (t, u) => { CAPY = 1420; const nn = wx('b1', 'ninety'), pm = wx('b1', 'pinakamababaw'), ko = wx('b1', 'konting'), [k, k0] = subAt(t, [pm - .05, ko - .05]);
  if (k < 2) { const p = ss(clamp(u / 8)), zin = k === 1 ? ss(clamp((t - k0) / 1.2)) : 0; cam(lerp(lerp(560, 600, p), 760, zin), lerp(lerp(980, 940, p), 760, zin), lerp(lerp(1.02, 1.12, p), 1.9, zin), 0, 0, t);
    ysSet(t, { lamp: .6 }); amCycle(t, clamp(.1 + .9 * seg(t, T('b1'), pm + .3)), { mark: sm(t, pm - .3, pm + .2) }); const k_ = keep(); ysLight(t, { x: 600, y: 900, amb: '#262634' }); k_(); }
  else { herShot(t, k0, { open: sm(t, k0 + .3, k0 + .45), red: .4, shake: 1 }); amRings(940, 420, t, k0, '230,230,255'); }
  if (k > 0) amCut(t, k0);
  chip('CYCLE: 90 MINUTO', CX, CHIPY, t, nn - .1, '#ffd040', 72, { out: pm - .1 }); chip('3AM: PINAKAMABABAW', CX, CHIPY, t, pm - .05, '#ff4a5a', 70, { out: ko - .1 }); chip('KONTING INGAY, GISING', CX, CHIPY, t, ko - .05, '#ffd040', 68, { out: E('b1') + .3 }); };

// ---- cortisol: the brain pulsing red; then the worries rising over the sleeper ----
S.cortisol = (t, u) => { CAPY = 1420; const co = wx('b2', 'cortisol'), ii = wx('b2', 'kapag'), [k, k0] = subAt(t, [ii - .05]);
  if (k === 0) { const p = ss(clamp(u / 6)); cam(lerp(560, 520, p), lerp(960, 900, p), lerp(1.0, 1.2, p), 0, 0, t); ysSet(t, { lamp: .5 }); ysBrainPlate(560, 860, 1.3, t, { reward: sm(t, co - .2, co + .5) * (.6 + .4 * Math.sin(t * 6)) }); L(560, 820, 700, '255,60,50', .8 * sm(t, co, co + .5), .3); const k_ = keep(); ysLight(t, { x: 520, y: 860, amb: '#262634' }); k_(); }
  else { const p = ss(clamp((t - k0) / 4)); cam(lerp(420, 480, p), lerp(900, 860, p), lerp(1.5, 1.3, p), 0, 0, t); amRoom(t); L(360, 900, 500, '150,170,255', .5, .15); const k_ = keep(); lightPass('#0e1220'); k_(); reset(); amWorries(t, k0 + .1); amCut(t, k0); }
  chip('CORTISOL', CX, CHIPY, t, co - .1, '#ff4a5a', 84, { out: ii - .1 }); chip('ANG ISIP MO ANG GIGISING SA IYO', CX, CHIPY, t, ii - .05, '#ffd040', 56, { out: E('b2') + .3 }); };

// ---- the drink: the glass close, ice clinking; then the clock jumping to 3 ----
S.glass = (t, u) => { CAPY = 1420; const ik = wx('b3', 'gigisingin'), [k, k0] = subAt(t, [ik - .05]);
  if (k === 0) { const p = ss(clamp(u / 5)); cam(lerp(1030, 1050, p), lerp(930, 900, p), lerp(2.3, 2.6, p), 0, 0, t); cgNightstand(t, { clock: '11:48' }); amGlass(1050, 990, .55, t, { melt: clamp(u / 8) }); const k_ = keep(); lightPass(NIGHT); k_(); }
  else { const p = ss(clamp((t - k0) / 2)); cam(540, 960, lerp(1.4, 1.6, p), 0, t - k0 < .25 ? 4 * (1 - (t - k0) / .25) : 0, t); g.fillStyle = '#050508'; g.fillRect(-400, -400, 1900, 2800); woodPiece(-300, 1060, 1700, 600, 0, 41); amGlass(880, 1060, .5, t, { melt: 1 }); amClock(480, 960, .9, t, { txt: '3:00' }); const k_ = keep(); lightPass('#0c0e16'); k_(); amCut(t, k0); }
  chip('ALAK BAGO MATULOG', CX, CHIPY, t, T('b3') + .1, '#ffd040', 70, { out: ik - .1 }); chip('GISING SA KALAGITNAAN', CX, CHIPY, t, ik - .05, '#ff4a5a', 66, { out: E('b3') + .3 }); };

// ---- the reveal: frozen; the shadow at the foot of the bed; the narrator steps in to name it; the brain lit, body dark ----
S.paralysis = (t, u) => { CAPY = 1330; const an = wx('x1', 'anino'), sp = wx('x1', 'sleep'), gi = wx('x1', 'gising'), [k, k0] = subAt(t, [an - .05, sp - .05, gi - .05]);
  if (k === 0) herShot(t, T('x1'), { open: 1, fear: 1, tremble: true, dart: true, reflect: 'shadow' });
  if (k === 1) { const p = ss(clamp((t - k0) / 3)); cam(lerp(600, 760, p), lerp(1000, 1060, p), lerp(1.1, 1.6, p), 0, 0, t); amRoom(t); amShadow(860, 1320, 1.0, t, sm(t, k0, k0 + 1)); const k_ = keep(); lightPass('#0a0c14'); k_(); }
  if (k === 2) { cam(540, 960, 1.0, 0, t - sp < .4 ? 4 * Math.exp(-(t - sp) * 8) : 0, t); amRoom(t); amShadow(860, 1320, 1.0, t, .9); dof(6); reset(); cam(540, 960, 1.0, 0, 0, t); const k_ = keep(); lightPass('#0a0c14'); k_(); amHost(t, 540, 3600, 1.35, { enter: k0, lean: sp + .2 }); }
  if (k === 3) { const p = ss(clamp((t - k0) / 3)); cam(lerp(560, 520, p), lerp(900, 860, p), lerp(1.0, 1.2, p), 0, 0, t); ysSet(t, { lamp: .3 }); ysBrainPlate(560, 860, 1.3, t, { reward: .9 }); const k_ = keep(); ysLight(t, { x: 520, y: 860, amb: '#1a1a26' }); k_(); }
  if (k > 0) amCut(t, k0);
  chip('HINDI MAKAGALAW', CX, CHIPY, t, wx('x1', 'makagalaw') - .1, '#ffd040', 76, { out: sp - .1 }); chip('SLEEP PARALYSIS', CX, CHIPY, t, sp - .05, '#ff4a5a', 84, { out: gi - .1 }); chip('GISING ANG UTAK, TULOG ANG KATAWAN', CX, CHIPY, t, gi - .05, '#ffd040', 52, { out: E('x1') + .3 }); };

S.comment = (t, u) => { CAPY = 1330; cam(540, lerp(1040, 1000, ss(clamp(u / 4))), 1.2, 0, 0, t); amDoor(t, .8); dof(4); const k_ = keep(); lightPass('#0a0c14'); k_();
  reset(); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(0, 0, W, H); railIcon('comment', t, T('c2') + .05, 1290); chip('ANONG ORAS KA NAGIGISING?', CX, CHIPY, t, T('c2') + .05, '#ffd040', 60, { out: E('c2') + .3 }); };

// ---- what to do: the hand turns the glowing phone face down; then the blanket rising slow with the breath ----
S.calm = (t, u) => { CAPY = 1420; const ph = wx('r1', 'phone'), hu = wx('r1', 'huminga'), [k, k0] = subAt(t, [hu - .05]);
  if (k === 0) { const p = ss(clamp(u / 4)); cam(lerp(980, 1000, p), lerp(980, 960, p), lerp(1.6, 1.8, p), 0, 0, t); cgBedroom(t, { phone: false }); const fl = sm(t, ph, ph + .8);
    pillowPhone(1060, 990, 1.0, t, { cable: false, batt: 31 }); if (fl > 0) { g.fillStyle = `rgba(6,6,10,${fl})`; g.save(); g.translate(1060, 990); g.rotate(-.25); g.scale(1, .62); rr(-80, -144, 160, 288, 28); g.fill(); g.restore(); }
    ysHand(1160, 760, 260, t, { rot: .5, curl: [.15, .2, .3, .4], thumbA: .4 }); L(1060, 990, 500 * (1 - fl), '170,190,255', 1, .3); const k_ = keep(); lightPass(NIGHT); k_(); }
  else { const p = ss(clamp((t - k0) / 4)); cam(lerp(420, 440, p), 1120, lerp(1.6, 1.8, p) + .04 * Math.sin(t * 1.3), 0, 0, t); amRoom(t); L(400, 1000, 600, C.warm, .5, .15); const k_ = keep(); lightPass('#121626'); k_(); amCut(t, k0); }
  chip('HUWAG TUMINGIN SA PHONE', CX, CHIPY, t, T('r1') + .1, '#ffd040', 62, { out: hu - .1 }); chip('HUMINGA NANG MABAGAL', CX, CHIPY, t, hu - .05, '#2ee07a', 66, { out: E('r1') + .3 }); };

// ---- share over the lit building, then the narrator's tagline to camera ----
S.cta = (t, u) => { const dk = wx('z1', 'dark'), [k, k0] = subAt(t, [dk - .1]);
  if (k === 0) { CAPY = 1330; cam(540, 960, 1.0, 0, 0, t); amBuilding(t, .35); const k_ = keep(); lightPass('#10141e'); k_(); railIcon('share', t, T('z1') + .05, 1430); bigCard(t, T('z1') + .2, 'I-SEND SA KAIBIGAN MO', 'NA GISING PA NGAYON', '#ffd040'); return; }
  CAPY = 1500; cam(540, 960, lerp(1.0, 1.08, ss(clamp((t - k0) / 3))), 0, 0, t); amRoom(t); amClock(880, 1040, .35, t); dof(7); reset(); cam(540, 960, lerp(1.0, 1.08, ss(clamp((t - k0) / 3))), 0, 0, t); L(380, 300, 900, C.warm, .7, .15); const k_ = keep(); lightPass(NIGHT); k_();
  amHost(t, 540, 3900, 1.5, { enter: k0, lean: k0 + 1.2 }); amCut(t, k0); bigCard(t, k0, 'DARK PSYCHE', 'NANDITO AKO PARA SABIHIN', '#ffd040'); };
