// ================= scenes: PANAKIP. Hook at frame 0 (the gloved hand in the strongbox), then the tagline. The narrator: the tagline, the reveal, the closing; never in a corner.
// Every line cuts between 2-4 shots on its words. Night interiors, one warm lamp or the TV's red light. Text on the CX axis, one chip at a time. =================
const S = {};
let CAPY = 1330;
const SCN = { h1: 'hook', h2: 'named', c1: 'save', b1: 'cat', b2: 'rome', b3: 'attention', x1: 'tired', c2: 'comment', r1: 'money', z1: 'cta' };
const CHIPY = 300, DARK = '#12131c';
const subAt = (t, cuts) => { let k = 0; for (let i = 0; i < cuts.length; i++) if (t >= cuts[i]) k = i + 1; return [k, k ? cuts[k - 1] : -1]; };
const wNth = (id, w, n) => { const l = LN[id]; let c = 0; for (const v of (l && l.words) || []) if (v[0].toLowerCase().replace(/[^a-z0-9']/g, '').startsWith(w)) { if (c++ === n) return v[1]; } return l ? l.t0 : 0; };
const lit = (amb) => { const k_ = keep(); lightPass(amb || DARK); k_(); };
// the vault with the strongbox on its steel table; o: {cash, glove 0..1 (how far the stack is lifted), blur}
function pkVaultShot(t, o = {}) { g.drawImage(pkVaultC(), 0, 0); if (o.blur) dof(o.blur); pkCashBox(540, 960, .82, t, { cash: o.cash === 0 ? 0 : 1 }); L(540, 700, 900, C.warm, 1.0, .2);
  if (o.glove !== undefined) { const u = ss(clamp(o.glove)); pkGlove(lerp(560, 640, u), lerp(740, 330, u), .78, lerp(.1, .32, u), t); } }
// the dark sala with the TV; o passes to pkTV
function pkSalaShot(t, o = {}, s = .9, y = 1000) { g.drawImage(pkSalaC(), 0, 0); pkTV(540, y, s, t, o); }

// ---- hook: frame 0, the gloved hand lifts a stack out of the strongbox; hard cut to the TV screaming BREAKING; then the narrator and the tagline ----
S.hook = (t, u) => { const bg = wx('h1', 'biglang'), np = wx('h1', 'napansin'), tg = wNth('h1', 'may', 2), [k, k0] = subAt(t, [bg - .05, tg - .08]);
  if (k === 0) { CAPY = 1600; const p = ss(clamp(u / 3)); cam(lerp(560, 580, p), lerp(900, 800, p), lerp(1.5, 1.25, p), lerp(-.02, .01, p), t < .2 ? 5 * (1 - t / .2) : 0, t); pkVaultShot(t, { glove: clamp((t + .25) / 2.6) }); lit('#24262e');
    if (t < .14) { reset(); g.fillStyle = `rgba(255,236,200,${.5 * (1 - t / .14)})`; g.fillRect(0, 0, W, H); } chip('MALAKING NAKAWAN', CX, CHIPY, t, -.3, '#ff4a5a', 76, { out: bg - .1 }); return; }
  if (k === 1) { CAPY = 1500; const p = ss(clamp((t - k0) / 3)); cam(540, lerp(900, 860, p), lerp(1.35, 1.6, p), 0, t - k0 < .3 ? 7 * (1 - (t - k0) / .3) : 0, t); pkSalaShot(t, { text: t < np ? 'BREAKING NEWS' : 'BAGONG ISKANDALO' }); lit('#20202c'); amCut(t, k0);
    chip('BIGLANG MAY BAGONG ISKANDALO', CX, CHIPY, t, bg - .05, '#ffd040', 58, { out: np - .1 }); chip('NAPANSIN MO NA BA?', CX, CHIPY, t, np - .05, '#ffd040', 76, { out: tg - .12 }); return; }
  CAPY = 1500; cam(540, 960, lerp(1.0, 1.06, ss(clamp((t - k0) / 3))), 0, 0, t); pkSalaShot(t, { text: 'BAGONG ISKANDALO' }); dof(7); lit('#1a1a24'); amHost(t, 540, 3900, 1.5, { enter: k0, lean: wx('h1', 'ayaw') }); amCut(t, k0);
  chip('MAY MGA BAGAY NA AYAW MONG MALAMAN', CX, CHIPY, t, tg - .05, '#ffd040', 52, { out: E('h1') + .3 }); };

// ---- it is not always chance: phones lighting up everywhere; meanwhile the box in the dark, its lid shut ----
S.named = (t, u) => { CAPY = 1420; const mp = wx('h2', 'may'), [k, k0] = subAt(t, [mp - .05]);
  if (k === 0) { const p = ss(clamp(u / 3)); cam(540, lerp(1040, 960, p), lerp(1.25, 1.0, p), lerp(.03, 0, p), 0, t); g.fillStyle = '#07080c'; g.fillRect(-400, -400, 1900, 2800); pkPhones(t, clamp(u / 2.2)); lit('#0a0b12'); }
  else { const p = ss(clamp((t - k0) / 3)); cam(lerp(520, 560, p), lerp(960, 920, p), lerp(1.1, 1.3, p), 0, 0, t); g.drawImage(pkVaultC(), 0, 0); pkCashBox(540, 960, .82, t, { cash: 0 }); L(540, 900, 800, '200,210,235', .9, .2); L(900, 500, 800, '255,50,50', .6 + .2 * Math.sin(t * 9), .25); lit('#20222a'); amCut(t, k0); }
  chip('HINDI LAGING NAGKATAON', CX, CHIPY, t, T('h2') + .1, '#ffd040', 66, { out: mp - .1 }); chip('MAY PANGALAN ANG TAKTIKA', CX, CHIPY, t, mp - .05, '#ff4a5a', 62, { out: E('h2') + .3 }); };

S.save = (t, u) => { CAPY = 1500; cam(540, lerp(900, 880, ss(clamp(u / 3))), 1.3, 0, 0, t); pkSalaShot(t, { text: 'SUSUNOD NA BALITA', flash: 0 }); dof(4); lit('#20202c');
  reset(); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(0, 0, W, H); railIcon('save', t, T('c1') + .05, 1560); chip("I-SAVE MO 'TO", CX, CHIPY, t, T('c1') + .05, '#ffd040', 80, { out: E('c1') + .3 }); };

// ---- the dead cat: the table and the ledger under the lamp; the cat lands, papers fly; everyone looks at the cat while the ledger slides away ----
S.cat = (t, u) => { CAPY = 1640; const kp = wx('b1', 'kapag'), mh = wx('b1', 'maghagis'), ps = wx('b1', 'pusa'), lh = wx('b1', 'lahat'), [k, k0] = subAt(t, [kp - .05, lh - .05]);
  const land = ps + .1, fall = clamp((t - (land - .45)) / .45), down = t > land;
  if (k === 0) { const p = ss(clamp(u / 4)); cam(540, lerp(1200, 1160, p), lerp(1.0, 1.3, p), 0, 0, t); pkTable(t); pkLedger(540, 1180, .5, -.05, t); lit('#12100c'); }
  if (k === 1) { const p = ss(clamp((t - k0) / 4)); cam(540, lerp(1180, 1140, p), lerp(1.15, 1.3, p), 0, down && t - land < .4 ? 8 * (1 - (t - land) / .4) : 0, t); pkTable(t); pkLedger(540, 1180, .5, -.05, t);
    if (t > land - .45) { const cy = down ? 1120 : lerp(300, 1120, fall * fall); pkCat(560, cy, .9, down ? .1 : lerp(-1.2, .1, fall), t); }
    if (down) for (let i = 0; i < 9; i++) { const d = t - land, a = -Math.PI * hash(i * 2.3), v = 500 + 500 * hash(i * 4.1), x = 560 + Math.cos(a) * v * d * .6, y = 1100 + Math.sin(a) * v * d * .5 + 420 * d * d; g.save(); g.translate(x, y); g.rotate(d * (3 + 5 * hash(i)) * (i % 2 ? 1 : -1)); g.globalAlpha = Math.max(0, 1 - d * .8); g.fillStyle = '#f0e8d4'; g.fillRect(-46, -60, 92, 120); g.strokeStyle = N3.ink; g.lineWidth = 3; g.strokeRect(-46, -60, 92, 120); g.restore(); }
    lit('#12100c'); amCut(t, k0); }
  if (k === 2) { const p = ss(clamp((t - k0) / 4)); cam(lerp(560, 600, p), lerp(1160, 1200, p), lerp(1.7, 1.5, p), 0, 0, t); pkTable(t); pkLedger(lerp(700, 1050, p), lerp(1400, 1640, p), .5, lerp(-.05, .5, p), t); pkCat(560, 1120, .9, .1, t); L(560, 1100, 500, '255,60,50', .5, .2); lit('#12100c'); amCut(t, k0); }
  chip('DEAD CAT STRATEGY', CX, CHIPY, t, wx('b1', 'dead') - .1, '#ff4a5a', 80, { out: kp - .1 }); chip('MAGHAGIS NG PATAY NA PUSA', CX, CHIPY, t, mh - .05, '#ffd040', 60, { out: lh - .1 }); chip('LAHAT, PUSA NA ANG USAPAN', CX, CHIPY, t, lh - .05, '#ffd040', 60, { out: E('b1') + .3 }); };

// ---- two thousand years: the arena; bread thrown to reaching hands; the same hands, now holding phones ----
S.rome = (t, u) => { CAPY = 880; const sr = wx('b2', 'sinaunang'), tn = wx('b2', 'tinapay'), pr = wx('b2', 'para'), [k, k0] = subAt(t, [sr - .05, pr - .05]);
  if (k === 0) { const p = ss(clamp(u / 4)); cam(540, lerp(800, 900, p), lerp(1.35, 1.1, p), 0, 0, t); pkArena(t); L(540, 1450, 1100, '255,180,110', .8, .15); lit('#221c26'); }
  if (k === 1) { const p = ss(clamp((t - k0) / 4)); cam(540, lerp(1040, 1000, p), lerp(1.0, 1.1, p), 0, 0, t); pkArena(t); dof(4); pkHands(t, 0); for (let i = 0; i < 3; i++) { const d = clamp((t - tn + .3 - i * .5) / 1.1); if (d > 0 && d < 1) pkBread(lerp(200 + i * 300, 320 + i * 220, d), 700 + 900 * (d - .45) * (d - .45) * 2 - 100, .9, d * 5 + i); }
    L(540, 1300, 900, '255,170,90', .9, .25); lit('#1a1620'); amCut(t, k0); }
  if (k === 2) { const p = ss(clamp((t - k0) / 3)); cam(540, lerp(1100, 1140, p), lerp(1.15, 1.3, p), 0, 0, t); g.fillStyle = '#07080c'; g.fillRect(-400, -400, 1900, 2800); pkHands(t, clamp((t - k0) / 1.2)); lit('#14151e'); amCut(t, k0); }
  chip('HALOS 2,000 TAON NA', CX, CHIPY, t, wx('b2', 'two') - .1, '#ffd040', 72, { out: sr - .1 }); chip('TINAPAY AT PALABAS', CX, CHIPY, t, tn - .05, '#ffd040', 76, { out: pr - .1 }); chip('PARA HINDI MAGTANONG', CX, CHIPY, t, pr - .05, '#ff4a5a', 70, { out: E('b2') + .3 }); };

// ---- limited attention: one spotlight crossing the brain; headline cards piling up, the one that matters sliding off the table ----
S.attention = (t, u) => { CAPY = 1500; const il = wx('b3', 'iilang'), [k, k0] = subAt(t, [il - .05]);
  if (k === 0) { const p = ss(clamp(u / 5)), sx = lerp(300, 800, .5 + .5 * Math.sin(u * 1.4)); cam(lerp(560, 520, p), lerp(900, 860, p), lerp(1.05, 1.2, p), 0, 0, t); ysSet(t, { lamp: .5 }); ysBrainPlate(560, 860, 1.3, t, {}); L(sx, 800, 380, '255,236,190', 1.6, .5); L(560, 860, 900, '200,200,230', .5, .1); const k_ = keep(); lightPass('#262634'); k_(); }
  else { const d = t - k0, p = ss(clamp(d / 5)); cam(540, lerp(1200, 1240, p), lerp(1.15, 1.25, p), 0, 0, t); pkTable(t);
    const C_ = [['NAKAWAN SA PONDO', '#c8141e'], ['AWAY NG MGA SIKAT', '#14100a'], ['VIRAL NA VIDEO', '#14100a'], ['BAGONG ISKANDALO', '#14100a'], ['TRENDING NGAYON', '#14100a']];
    C_.forEach(([s_, c], i) => { const a = clamp((d - i * .55) / .3); if (a <= 0) return; const slide = i === 0 ? ss(clamp((d - 1.4) / 2.2)) : 0, y = 1330 - i * 78 + lerp(-260, 0, ss(a)) + slide * 560, x = 540 + (hash(i * 3.1) - .5) * 80 + slide * 60; pkHeadline(x, y, 700, (hash(i * 5.3) - .5) * .16 + slide * .5, s_, c, a * (1 - slide * .6)); });
    lit('#12100c'); amCut(t, k0); }
  chip('LIMITADO ANG ATENSYON MO', CX, CHIPY, t, wx('b3', 'limitado') - .1, '#ffd040', 62, { out: il - .1 }); chip('IILANG ISYU LANG ANG KAYA', CX, CHIPY, t, il - .05, '#ff4a5a', 60, { out: E('b3') + .3 }); };

// ---- the reveal: tired. The sofa from behind; scandal after scandal on the TV; the remote slips from the hand; the narrator, and the box behind him, empty ----
S.tired = (t, u) => { const kp = wx('x1', 'kapag'), su = wx('x1', 'susuko'), dn = wx('x1', 'doon'), [k, k0] = subAt(t, [kp - .05, su - .05, dn - .05]);
  const tvText = ['ISKANDALO', 'ISA PANG ISYU', 'BAGO NA NAMAN', 'VIRAL', 'BREAKING NEWS'][Math.floor(t * 2.2) % 5];
  if (k === 0) { CAPY = 1330; const p = ss(clamp(u / 4)); cam(540, lerp(1000, 1060, p), lerp(1.0, 1.12, p), 0, 0, t); g.drawImage(pkSalaC(), 0, 0); pkTV(540, 800, .62, t, { text: 'ISKANDALO' }); dof(3); pkSofa(t, {}); lit('#20202c'); }
  if (k === 1) { CAPY = 1500; const p = ss(clamp((t - k0) / 3)); cam(540, lerp(900, 880, p), lerp(1.5, 1.7, p), 0, 0, t); pkSalaShot(t, { text: tvText, flash: Math.floor(t * 2.2) % 2 }); lit('#20202c'); amCut(t, k0); }
  if (k === 2) { CAPY = 1100; const p = ss(clamp((t - k0) / 3)); cam(lerp(860, 900, p), lerp(1500, 1560, p), lerp(1.7, 1.9, p), 0, 0, t); g.drawImage(pkSalaC(), 0, 0); pkTV(540, 800, .62, t, { text: tvText }); dof(5); pkSofa(t, { drop: clamp((t - su - .1) / .9) }); lit('#20202c'); amCut(t, k0); }
  if (k === 3) { CAPY = 1500; cam(540, 960, lerp(1.0, 1.06, ss(clamp((t - k0) / 3))), 0, t - k0 < .4 ? 4 * Math.exp(-(t - k0) * 8) : 0, t); pkVaultShot(t, { cash: 0, blur: 0 }); dof(5); lit('#1c1e26'); amHost(t, 540, 3900, 1.5, { enter: k0, lean: k0 + .5 }); amCut(t, k0); }
  chip('PAGOD', CX, CHIPY, t, wx('x1', 'pagod') - .1, '#ff4a5a', 100, { out: kp - .1 }); chip('SUNOD-SUNOD NA ISKANDALO', CX, CHIPY, t, kp - .05, '#ffd040', 60, { out: su - .1 }); chip('"GANYAN NA TALAGA SILA"', CX, CHIPY, t, su - .05, '#ffd040', 62, { out: dn - .1 }); chip('DOON SILA NANANALO', CX, CHIPY, t, dn - .05, '#ff4a5a', 72, { out: E('x1') + .3 }); };

// ---- comment: the front page fading to blank ----
S.comment = (t, u) => { CAPY = 1560; const p = ss(clamp(u / 4)); cam(540, lerp(1160, 1120, p), lerp(1.2, 1.35, p), 0, 0, t); pkTable(t); pkPaper(540, 1180, .62, -.06, clamp(u / 2.6)); lit('#12100c');
  railIcon('comment', t, T('c2') + .05, 1290); chip('ANONG ISYU ANG NAWALA?', CX, CHIPY, t, T('c2') + .05, '#ffd040', 64, { out: E('c2') + .3 }); };

// ---- what to do: the TV shouting; it goes dark and the strongbox shows in the black screen; then the magnifier over the ledger, the red line ----
S.money = (t, u) => { const an = wx('r1', 'anong'), sd = wx('r1', 'sundan'), [k, k0] = subAt(t, [an - .05, sd - .05]);
  if (k === 0) { CAPY = 1500; const p = ss(clamp(u / 3)); cam(540, lerp(900, 880, p), lerp(1.3, 1.45, p), 0, 0, t); pkSalaShot(t, { text: 'BAGONG INGAY' }); lit('#20202c'); }
  if (k === 1) { CAPY = 1500; const p = ss(clamp((t - k0) / 3)); cam(540, lerp(880, 860, p), lerp(1.45, 1.7, p), 0, 0, t); pkSalaShot(t, { on: 0 }); pkPut(pkBoxC(1, 0), 540, 790, .42, 0, .55 * sm(t, k0 + .1, k0 + .7)); L(540, 800, 700, '170,190,230', .9, .2); lit('#1c1c28'); amCut(t, k0); }
  if (k === 2) { CAPY = 1640; const p = ss(clamp((t - k0) / 3)); cam(lerp(520, 580, p), lerp(1180, 1160, p), lerp(1.5, 1.7, p), 0, 0, t); pkTable(t); pkLedger(540, 1180, .78, -.04, t, { red: clamp((t - k0) / 1.6) }); pkMag(lerp(420, 700, p), lerp(1260, 1120, p), .5, t); lit('#12100c'); amCut(t, k0); }
  chip('SA BAWAT BAGONG INGAY', CX, CHIPY, t, T('r1') + .1, '#ffd040', 66, { out: an - .1 }); chip('ANONG BALITA ANG NATABUNAN?', CX, CHIPY, t, an - .05, '#ffd040', 56, { out: sd - .1 }); chip('SUNDAN ANG PERA', CX, CHIPY, t, sd - .05, '#2ee07a', 80, { out: E('r1') + .3 }); };

// ---- share over the lit phones, then the narrator's closing line ----
S.cta = (t, u) => { const dk = wx('z1', 'dark'), [k, k0] = subAt(t, [dk - .1]);
  if (k === 0) { CAPY = 1420; cam(540, 960, lerp(1.0, 1.08, ss(clamp(u / 3))), 0, 0, t); g.fillStyle = '#07080c'; g.fillRect(-400, -400, 1900, 2800); pkPhones(t, 1); dof(3); lit('#0a0b12'); railIcon('share', t, T('z1') + .05, 1430); bigCard(t, T('z1') + .2, 'I-SEND SA TAONG', 'LAGING NADADALA NG TRENDING', '#ffd040'); return; }
  CAPY = 1500; cam(540, 960, lerp(1.0, 1.08, ss(clamp((t - k0) / 3))), 0, 0, t); pkSalaShot(t, { text: 'DARK PSYCHE', flash: 0 }); dof(7); lit('#1a1a24'); amHost(t, 540, 3900, 1.5, { enter: k0, lean: k0 + 1.2 }); amCut(t, k0); bigCard(t, k0, 'DARK PSYCHE', 'NANDITO AKO PARA SABIHIN', '#ffd040'); };
