// ================= scenes: MAGKAPATID. Two brothers, 1,000 each; twenty years later only one has a house. The payoff first, then the story, then the lesson.
// The cast (mk1.js) is on screen in every story shot. 2-4 shots per line, text on the CX axis, one chip at a time. =================
const S = {};
let CAPY = 1330;
const SCN = { h1: 'hook', b1: 'gift', b2: 'shoes', b3: 'save', x1: 'years', r1: 'habit', z1: 'cta' };
const CHIPY = 300, MKG = '#2ee07a', MKR = '#ff4a5a', MKY = '#ffd040';
const subAt = (t, cuts) => { let k = 0; for (let i = 0; i < cuts.length; i++) if (t >= cuts[i]) k = i + 1; return [k, k ? cuts[k - 1] : -1]; };
const wNth = (id, w, n) => { const l = LN[id]; let c = 0; for (const v of (l && l.words) || []) if (v[0].toLowerCase().replace(/[^a-z0-9']/g, '').startsWith(w)) { if (c++ === n) return v[1]; } return l ? l.t0 : 0; };
const lit = amb => { const k_ = keep(); lightPass(amb || '#2a2a34'); k_(); };
const flash = (t, t0, d = .3, col = '255,255,255') => { const q = t - t0; if (q < 0 || q > d) return; reset(); g.fillStyle = `rgba(${col},${1 - q / d})`; g.fillRect(0, 0, W, H); };
const dimAll = a => { reset(); g.fillStyle = `rgba(0,0,0,${a})`; g.fillRect(0, 0, W, H); };
const bg = c => { g.fillStyle = c; g.fillRect(-600, -600, 2280, 3200); };

// the sala with Tatay at the table, the boys either side
function mkFamily(t, o = {}) { bg('#160c06'); g.drawImage(mkSalaC(), 0, 0); mkBulb(540, 380, t);
  mkLive('tatay', 540, 1620, .6, t); mkTable(540, 1300, 520); mkLive('junKid', 190, 1800, .62, t); mkLive('carloKid', 890, 1800, .62, t, { flip: 1 });
  if (o.bills) { const k = o.bills; for (const sd of [-1, 1]) { const x = lerp(540 + sd * 40, 540 + sd * 330, ss(k)), y = lerp(1250, 1180, ss(k)) - Math.sin(k * Math.PI) * 120; pkPut(mkBillC(), x, y, .34, sd * .2 + Math.sin(t * 2) * .04); L(x, y, 260, '160,200,255', .9, .25); } } }

// ---- hook: two bills; twenty years later, one man inside his gate, one outside it ----
S.hook = (t, u) => { const tw = wx('h1', 'twenty'), ba = wx('h1', 'bahay'), [k, k0] = subAt(t, [tw - .06, ba - .25]);
  if (k === 0) { CAPY = 1560; const p = ss(clamp((t + .45) / .6)); cam(540, 960, lerp(1.25, 1.05, ss(clamp(u / 2))), 0, t < .2 ? 6 * (1 - t / .2) : 0, t); bg('#120c08'); g.fillStyle = rg(540, 960, 40, 900, ['#4a3420', '#1a120a']); g.fillRect(-200, -200, 1480, 2320);
    for (const sd of [-1, 1]) { pkPut(mkBillC(), 540 + sd * lerp(700, 0, p) , 960 + sd * 170, .9, sd * .08); L(540, 960 + sd * 170, 600, '170,205,255', 1, .2); } lit('#3a3430');
    chip('₱1,000 → 20 TAON → 1 BAHAY', CX, CHIPY, t, -.3, MKY, 64, { out: tw - .1 }); return; }
  CAPY = 1700; const d = t - k0, p = ss(clamp(d / 3)); if (k === 1) cam(540, lerp(1240, 1200, p), lerp(1.0, 1.08, p), 0, 0, t); else cam(lerp(540, 560, p), lerp(1150, 1080, p), lerp(1.12, 1.3, p), 0, 0, t);
  g.drawImage(mkHouseC(), 0, 0); mkLive('carloMan', 600, 1580, .32, t); g.drawImage(mkFenceC(), 0, 0); L(560, 1150, 600, '255,214,150', 1, .3); L(345, 920, 500, '255,214,150', .9, .25); L(735, 920, 500, '255,214,150', .9, .25);
  mkLive('junMan', 210, 2000, .66, t); L(210, 1200, 700, '150,170,230', .6, .12); lit('#3a3654'); amCut(t, k0); flash(t, tw - .06, .25);
  chip('ISA LANG ANG MAY BAHAY', CX, CHIPY, t, tw - .02, MKR, 66, { out: E('h1') + .3 }); };

// ---- the gift: Tatay at the table; the bills fly to the boys; Jun's grin; Carlo's quiet look ----
S.gift = (t, u) => { const tg = wx('b1', 'tig'), jn = wx('b1', 'jun'), cl = wx('b1', 'carlo'), [k, k0] = subAt(t, [jn - .05, cl - .05]);
  if (k === 0) { CAPY = 1740; const p = ss(clamp(u / 3)); cam(540, lerp(1000, 970, p), lerp(1.0, 1.08, p), 0, 0, t); mkFamily(t, { bills: clamp((t - tg) / 1.1) }); lit('#3a3036');
    chip('SI TATAY RAMON', CX, CHIPY, t, T('b1') + .05, MKY, 72, { out: tg - .1 }); chip('TIG-₱1,000', CX, CHIPY, t, tg - .05, MKY, 84, { out: jn - .1 }); return; }
  CAPY = 1740; const d = t - k0, p = ss(clamp(d / 2)); const who = k === 1 ? 190 : 890; cam(lerp(who, who, p), lerp(1180, 1150, p), lerp(1.9, 2.1, p), 0, 0, t); mkFamily(t, { bills: 1 }); L(who, 1150, 500, '255,220,170', 1, .2); lit('#3a3036'); amCut(t, k0);
  if (k === 1) chip('SI JUN', CX, CHIPY, t, jn - .02, MKR, 84, { out: cl - .1 }); else chip('SI CARLO', CX, CHIPY, t, cl - .02, MKG, 84, { out: E('b1') + .3 }); };

// ---- Jun: the shoe shop, the box held up; a week later the shoes are worn ----
S.shoes = (t, u) => { const is = wx('b2', 'isang'), [k, k0] = subAt(t, [is - .05]);
  if (k === 0) { CAPY = 1760; const p = ss(clamp(u / 3)); cam(540, lerp(1200, 1120, p), lerp(1.0, 1.12, p), 0, 0, t); mkShop(t); dof(4); mkLive('junKid', 540, 1880, .78, t); L(540, 1100, 800, '255,240,220', 1, .2); lit('#8a8478');
    chip('SI JUN: BAGONG SAPATOS', CX, CHIPY, t, T('b2') + .05, MKR, 66, { out: is - .1 }); return; }
  CAPY = 1700; const d = t - k0, wear = ss(clamp(d / 1.6)); cam(540, 960, lerp(1.0, 1.12, ss(clamp(d / 3))), 0, 0, t); bg('#1a1410'); g.fillStyle = lg(0, 1100, 0, 1920, ['#3a3026', '#201a14']); g.fillRect(-200, 1100, 1480, 900);
  for (let i = 0; i < 30; i++) mkEll(100 + hash(i) * 880, 1150 + hash(i * 3) * 400, 40 + 60 * hash(i * 5), 10 + 10 * hash(i), 0, `rgba(30,20,10,${.4 * wear})`);
  mkSneaker(540, 1000, 2.1, null, { wear }); L(540, 860, 900, '255,226,190', 1, .2); lit('#4a4038'); amCut(t, k0); chip('ISANG LINGGO LANG', CX, CHIPY, t, is - .02, MKR, 72, { out: wx('b2', 'luma') - .1 }); chip('LUMA NA', CX, CHIPY, t, wx('b2', 'luma') - .05, MKR, 92, { out: E('b2') + .3 }); };

// ---- Carlo: the alkansya; coin after coin; fifty, one hundred ----
S.save = (t, u) => { const tw = wx('b3', 'tuwing'), ff = wx('b3', 'fifty'), oh = wx('b3', 'one'), km = wx('b3', 'kahit'), [k, k0] = subAt(t, [tw - .05, km - .05]);
  if (k === 0) { CAPY = 1760; const p = ss(clamp(u / 2.6)); cam(lerp(820, 860, p), lerp(1150, 1080, p), lerp(1.5, 1.8, p), 0, 0, t); mkFamily(t, {}); L(890, 1100, 600, '255,220,170', 1, .2); lit('#3a3036');
    chip('SI CARLO: ALKANSYA', CX, CHIPY, t, T('b3') + .05, MKG, 66, { out: tw - .1 }); return; }
  if (k === 1) { CAPY = 1760; const d = t - k0; cam(540, lerp(1000, 900, ss(clamp(d / 4))), lerp(1.0, 1.12, ss(clamp(d / 4))), 0, 0, t); bg('#1c140c'); g.fillStyle = rg(540, 800, 40, 900, ['#5a3e22', '#1c140c']); g.fillRect(-200, -200, 1480, 2320);
    pkPut(mkAlkC(), 540, 1100, 1.15, 0); for (let i = 0; i < 9; i++) { const t0 = k0 + i * .55, q = (t - t0) / .45; if (q < 0 || q > 1) continue; const y = lerp(300, 560, q * q); mkCoin(540 + Math.sin(i) * 10, y, i % 3 === 2 ? 46 : 38, t * 9 + i, i % 3 === 2); }
    L(540, 700, 800, '255,220,160', 1, .25); lit('#3a3026'); amCut(t, k0);
    if (t > ff - .1 && t < km) { const big = t > oh - .1, kk = back(clamp((t - (big ? oh : ff) + .1) / .25), 1.8); reset(); g.save(); g.translate(CX, 1560); g.scale(kk, kk); g.font = '130px Anton'; g.textAlign = 'center'; g.fillStyle = MKG; g.shadowColor = 'rgba(0,0,0,.9)'; g.shadowBlur = 24; g.fillText(big ? '+₱100' : '+₱50', 0, 0); g.restore(); } chip('TUWING MAY PERA, KAUNTI', CX, CHIPY, t, tw - .02, MKG, 62, { out: km - .1 }); return; }
  CAPY = 1760; const d = t - k0, p = ss(clamp(d / 2)); cam(540, lerp(1150, 1100, p), lerp(1.4, 1.5, p), 0, 0, t); bg('#160c06'); g.drawImage(mkSalaC(), 0, 0); mkBulb(540, 380, t); mkLive('carloKid', 540, 1820, .7, t); L(540, 1100, 700, '255,220,170', 1, .2); lit('#3a3036'); amCut(t, k0);
  chip('KAHIT MALIIT', CX, CHIPY, t, km - .02, MKG, 84, { out: E('b3') + .3 }); };

// ---- twenty years: the calendar runs; Jun among his bills; Carlo at his own gate ----
S.years = (t, u) => { const sj = wNth('x1', 'si', 0), sc = wNth('x1', 'si', 1), ut = wx('x1', 'utang'), ba = wx('x1', 'bahay'), [k, k0] = subAt(t, [sj - .05, sc - .05]);
  if (k === 0) { CAPY = 1700; const q = clamp(u / Math.max(.8, sj - T('x1') - .1)); cam(540, 960, lerp(1.0, 1.15, q), 0, 0, t); bg('#140e0a'); g.fillStyle = rg(540, 900, 40, 900, ['#4a3420', '#140e0a']); g.fillRect(-200, -200, 1480, 2320);
    const yr = Math.round(lerp(2006, 2026, ss(q))); for (let i = 0; i < 3; i++) { const fl = ((t * 8 + i / 3) % 1); g.save(); g.translate(540, 960); g.rotate((hash(i + Math.floor(t * 8)) - .5) * .1); g.globalAlpha = i === 0 ? 1 : .4 * (1 - fl); n3Piece(pkR(-260, -330 - i * 10, 520, 660), ['#f4eee0', '#e0d6c0', '#b0a488'], { lw: 4.5, inner: () => { g.fillStyle = '#c8302e'; g.fillRect(-260, -340, 520, 150); g.fillStyle = '#fff'; g.font = '120px Anton'; g.textAlign = 'center'; g.fillText(String(yr), 0, -220); g.fillStyle = '#4a3a2a'; for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) g.fillRect(-220 + c * 64, -150 + r * 80, 40, 40); } }); g.restore(); }
    L(540, 800, 800, '255,226,190', 1, .2); lit('#3a3430'); chip('20 TAON MAKALIPAS', CX, CHIPY, t, T('x1') + .05, MKY, 76, { out: sj - .1 }); return; }
  if (k === 1) { CAPY = 1760; const d = t - k0, p = ss(clamp(d / 3)); cam(lerp(540, 600, p), lerp(1100, 1060, p), lerp(1.0, 1.12, p), 0, 0, t); mkBills(t, clamp((t - k0) / 2.2)); mkLive('junMan', 540, 2250, .82, t); L(560, 900, 500, '150,190,255', .9, .25); lit('#3a2c2c'); amCut(t, k0);
    chip('MALAKI ANG KITA, LAGING UBOS', CX, CHIPY, t, sj - .02, MKR, 56, { out: ut - .1 }); chip('MAY UTANG PA', CX, CHIPY, t, ut - .05, MKR, 84, { out: sc - .1 }); return; }
  CAPY = 1760; const d = t - k0, p = ss(clamp(d / 3.5)); cam(lerp(540, 560, p), lerp(1250, 1150, p), lerp(1.05, 1.3, p), 0, 0, t); g.drawImage(mkHouseC(), 0, 0); mkLive('carloMan', 600, 1580, .32, t); g.drawImage(mkFenceC(), 0, 0); L(600, 1250, 600, '255,214,150', 1, .3); L(345, 920, 500, '255,214,150', .9, .25); L(735, 920, 500, '255,214,150', .9, .25); lit('#3a3654'); amCut(t, k0);
  chip('MALIIT ANG SWELDO', CX, CHIPY, t, sc - .02, MKY, 72, { out: ba - .25 }); chip('PERO MAY SARILING BAHAY', CX, CHIPY, t, ba - .2, MKG, 62, { out: E('x1') + .3 }); };

// ---- the lesson: the old alkansya on Carlo's shelf; the narrator on "ugali" ----
S.habit = (t, u) => { const ug = wx('r1', 'ugali'), [k, k0] = subAt(t, [ug - .1]);
  if (k === 0) { CAPY = 1760; const p = ss(clamp(u / 3)); cam(540, lerp(1060, 980, p), lerp(1.0, 1.1, p), 0, 0, t); bg('#1a120a'); g.fillStyle = rg(540, 800, 40, 900, ['#5a4028', '#1a120a']); g.fillRect(-200, -200, 1480, 2320); n3Piece(pkR(-100, 1520, 1280, 60), ['#7a5434', '#5a3c22', '#2e1e10'], { lw: 4 }); pkPut(mkAlkC(), 540, 1050, .95, 0); pkPut(mkBillC(), 820, 1460, .3, -.3);
    L(540, 800, 800, '255,220,160', 1, .25); lit('#3a3026'); chip('HINDI ANG ₱1,000', CX, CHIPY, t, T('r1') + .05, MKY, 76, { out: ug - .15 }); return; }
  CAPY = 1500; cam(540, 960, lerp(1.0, 1.06, ss(clamp((t - k0) / 3))), 0, 0, t); bg('#1a120a'); g.fillStyle = rg(540, 800, 40, 900, ['#5a4028', '#1a120a']); g.fillRect(-200, -200, 1480, 2320); pkPut(mkAlkC(), 540, 1050, .95, 0); L(540, 800, 900, '255,220,160', 1, .2); dof(7); cam(540, 960, 1, 0, 0, t); lit('#6a5a4a'); amHost(t, 540, 3900, 1.5, { enter: k0, lean: ug + .2 }); amCut(t, k0);
  chip('ANG UGALI', CX, CHIPY, t, ug - .02, MKG, 96, { out: E('r1') + .3 }); };

// ---- which one are you; send it to your brother; the narrator's closing line ----
S.cta = (t, u) => { const cm = wx('z1', 'comment'), sn = wx('z1', 'send'), dk = wx('z1', 'dark'), [k, k0] = subAt(t, [dk - .1]);
  if (k === 0) { CAPY = 960; cam(540, 960, 1, 0, 0, t);
    g.save(); g.beginPath(); g.rect(-10, -10, 1100, 966); g.clip(); cam(540, 960, 1.0, 0, 0, t); g.translate(0, -300); mkBills(t, 1); mkLive('junMan', 540, 1900, .5, t); L(540, 1300, 500, '150,190,255', .9, .25); g.restore();
    g.save(); g.beginPath(); g.rect(-10, 964, 1100, 966); g.clip(); g.translate(0, 330); g.drawImage(mkHouseC(), 0, 0); mkLive('carloMan', 600, 1580, .32, t); g.drawImage(mkFenceC(), 0, 0); L(600, 1250, 600, '255,214,150', 1, .3); g.restore(); lit('#3a3448');
    reset(); g.fillStyle = '#0c0907'; g.fillRect(0, 952, W, 16); g.save(); g.font = '72px Anton'; g.textAlign = 'center'; g.shadowColor = 'rgba(0,0,0,.9)'; g.shadowBlur = 16; g.fillStyle = MKR; g.fillText('JUN?', 190, 880); g.fillStyle = MKG; g.fillText('CARLO?', 210, 1080); g.restore();
    railIcon('comment', t, cm - .1, 1290); if (t > sn - .1) railIcon('share', t, sn - .1, 1430); chip('IKAW, JUN KA BA O CARLO?', CX, CHIPY, t, T('z1') + .05, MKY, 60, { out: sn - .1 }); chip("I-SEND SA KAPATID MO", CX, CHIPY, t, sn - .05, MKY, 66, { out: dk - .15 }); return; }
  CAPY = 1500; cam(540, 960, lerp(1.0, 1.08, ss(clamp((t - k0) / 3))), 0, 0, t); g.drawImage(mkHouseC(), 0, 0); dof(7); dimAll(.3); cam(540, 960, 1, 0, 0, t); lit('#22263a'); amHost(t, 540, 3900, 1.5, { enter: k0, lean: k0 + 1.2 }); amCut(t, k0); bigCard(t, k0, 'DARK PSYCHE', 'NANDITO AKO PARA SABIHIN', MKY); };
