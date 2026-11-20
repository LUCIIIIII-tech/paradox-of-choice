// ================= scenes: ASWANG, the documentary. Hook first: a body, two holes, no blood =================
const S = {};
let CAPY = 1330;
const SCN = { h1: 'hook', h2: 'hook', h3: 'camp', h4: 'shadow', h5: 'shadow', h6: 'book', a1: 'friar', a2: 'friar', a3: 'visayas', b1: 'forms', b2: 'forms', b3: 'forms', c1: 'why', c2: 'why', c3: 'why',
  d1: 'huk', d2: 'huk', d3: 'rumor', d4: 'ambush', d5: 'ambush', e1: 'lesson', e2: 'lesson', z1: 'end' };
function camK(t, K, shake = 0) { let i = 0; while (i < K.length - 1 && t > K[i + 1][0]) i++; const a = K[i], b = K[Math.min(K.length - 1, i + 1)], u = b[0] > a[0] ? ss(clamp((t - a[0]) / (b[0] - a[0]))) : 1; cam(lerp(a[1], b[1], u), lerp(a[2], b[2], u), lerp(a[3], b[3], u), 0, shake, t); return [lerp(a[1], b[1], u), lerp(a[2], b[2], u), lerp(a[3], b[3], u)]; }
const NIGHTA = '#262a42';
const HOLE = [392, 1420];          // world position of the two punctures
function trailSet(t, o = {}) { jungle(t); fog(t, 1260, .35); fireflies(t); lantern(130, 1580, .9, t); trailBody(560, 1450, t); if (o.shadow !== undefined) aswangShadow(560, 1260, .95, t, o.shadow); L(760, 260, 900, '160,180,230', .5, .08); }

S.hook = (t, u) => { const da = wx('h1', 'dalawang'), h2 = T('h2'), du = wx('h2', 'dugo'), close = t > da - .05;
  if (!close) camK(t, [[0, 400, 1430, 1.95], [da, 395, 1425, 2.3]]); else camK(t, [[da - .05, HOLE[0], HOLE[1], 4.2], [h2, HOLE[0] + 10, HOLE[1] - 20, 3.6], [T('h3'), HOLE[0] + 60, HOLE[1] - 60, 2.6]]);
  trailSet(t); if (close) { const k = seg(t, da + .25, da + .7); if (k > 0) { g.save(); g.beginPath(); g.arc(HOLE[0], HOLE[1], 46, -Math.PI / 2, -Math.PI / 2 + TAU * k); g.strokeStyle = '#ff3a4a'; g.lineWidth = 4; g.stroke(); g.restore(); } }
  fgLeaves(t, close ? 0 : 1); lightPass(NIGHTA);
  if (t < da) bigCard(t, -1, 'SINO ANG PUMATAY?', 'ANG TOTOONG KUWENTO NG ASWANG', '#ff4a5a', 'rgba(255,60,70,1)');
  chip('2 BUTAS SA LEEG', 470, 330, t, da + .3, '#ff4a5a', 66, { out: h2 + .1 }); chip('0 PATAK NG DUGO', 470, 330, t, du - .15, '#ff4a5a', 72); };

S.camp = (t, u) => { const h3 = T('h3'), tu = wx('h3', 'tumakas'), as = wx('h3', 'aswang');
  camK(t, [[h3, 520, 1080, 1.45], [tu, 620, 1150, 1.2], [as, 640, 1100, 1.1], [T('h4'), 660, 1100, 1.08]]); campDawn(t, seg(t, tu - .4, tu + 3.2));
  const fk = seg(t, as - .6, as + 1.4); if (fk > 0 && fk < 1) { g.save(); g.translate(lerp(-200, 1300, fk), 520 - Math.sin(fk * Math.PI) * 120); g.scale(.28, .28); aswangShadow(0, 0, 1, t * 3, 0); g.restore(); }
  chip('KINABUKASAN', 470, 330, t, h3 + .1, '#ffd040', 58, { out: tu - .1 }); chip('TUMAKAS ANG BUONG KAMPO', 470, 330, t, tu, '#ffffff', 56, { out: as - .2 }); chip('TAKOT SA ASWANG', 470, 330, t, as - .1, '#ff4a5a', 70); };

S.shadow = (t, u) => { const h4 = T('h4'), hi = wx('h4', 'hindi'), pu = wx('h4', 'pumatay'), ta = wx('h5', 'tao'), ik = wx('h5', 'sarili'), li = wx('h5', 'libro');
  if (t < ik - .1) { const k = ss(seg(t, pu - .1, ta + .2)); camK(t, [[h4, 540, 1150, 1.0], [ta, 560, 1100, 1.12], [ik, 560, 1100, 1.15]], k > 0 && k < 1 ? 1.2 : 0); trailSet(t, { shadow: k }); fgLeaves(t, 1);
    if (k > 0 && k < 1 && Math.sin(t * 40) > .3) { g.save(); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(-500, -500, 2100, 3000); g.restore(); } lightPass(NIGHTA);
    reset(); stamp('HINDI ASWANG', 470, 420, seg(t, hi - .1, hi + .25) * (1 - seg(t, ta - .3, ta - .1)), -.06, '#d8202a', 96); stamp('TAO', 470, 420, seg(t, ta - .1, ta + .2), -.06, '#d8202a', 150); }
  else bookShot(t, ik, li); };
function bookShot(t, t0, tl) { const dk = ss(seg(t, t0 - .1, t0 + .4)); camK(t, [[t0, 540, 1150, 1.0], [t0 + 3, 540, 1120, 1.12], [t0 + 6, 540, 1110, 1.16]]); labSet(t, { hrs: 11.5 });
  bookCover(540, lerp(700, 1180, dk), lerp(-.5, -.06, dk), lerp(1.2, 1, dk), t, 'IN THE MIDST\nOF WARS', 'Edward G. Lansdale', '1972'); labLit({ extra: () => L(540, 1150, 600, WARM, .8, .1) });
  reset(); if (t < T('h6')) stamp('TOTOONG NANGYARI', 470, 400, seg(t, tl + .1, tl + .4), -.05, '#d8202a', 62); }
S.book = (t, u) => { const h6 = T('h6'); bookShot(t, wx('h5', 'sarili'), wx('h5', 'libro')); bigCard(t, h6 + .2, 'ANG TOTOONG KUWENTO', 'NG ASWANG', '#ffd040'); };

const BD = { x: 150, y: 420, w: 780, h: 1020 };
function boardSet(t) { labSet(t); corkboard(BD.x, BD.y, BD.w, BD.h); }
// ---- 1589: the friar's list ----
S.friar = (t, u) => { const a1 = T('a1'), y = wx('a1', '1589'), pl = wx('a1', 'plasencia'), a2 = T('a2'), lu = wx('a2', 'lumilipad'), os = wx('a2', 'osuang');
  camK(t, [[a1, 540, 1080, 1.0], [a2, 520, 1000, 1.15], [lu, 470, 1220, 1.5], [os, 440, 1290, 1.6], [T('a3'), 440, 1290, 1.62]]); labSet(t, { hrs: 9.5 }); candle(860, 1470, t, 1.3); candle(940, 1470, t, 1.0);
  manuscript(480, 1010, 720, 700, -.03, t, { rev: seg(t, pl, pl + 3), circle: seg(t, os - .2, os + .5) }); quill(780, 1330, .5, t); inkwell(860, 1480);
  labLit({ extra: () => L(500, 1000, 600, '255,200,140', .7, .08) }); timerCard(470, 340, t, '1589', 'PLASENCIA', '#ffd040', back(seg(t, y - .1, y + .2), 2) * (1 - seg(t, a2 - .2, a2)));
  chip('LUMILIPAD SA GABI', 470, 330, t, lu, '#ffd040', 58, { out: os - .2 }); chip('KUMAKAIN NG LAMAN NG TAO', 470, 330, t, os, '#ff4a5a', 54); };

S.visayas = (t, u) => { const a3 = T('a3'), ta = wx('a3', 'tagalog'), ka = wx('a3', 'kabisayaan');
  camK(t, [[a3, 520, 930, 1.0], [ka, 560, 1060, 1.35], [T('b1'), 560, 1060, 1.4]]); boardSet(t); const P = phPaper(BD.x + 40, BD.y + 50, BD.w - 80, BD.h - 100, t, { S: 66 }); visayasGlow(P, seg(t, ka - .2, ka + .5));
  const lz = P([121.2, 16.2]); if (t > ta - .1) { indexCard(lz[0] - 60, lz[1] - 20, 260, 140, -.05, ['TAGALOG'], { size: 50, k: back(seg(t, ta - .1, ta + .2), 2) }); crossOut(lz[0] - 60, lz[1] - 14, 220, seg(t, ta + .3, ta + .7)); }
  labLit(); chip('KABISAYAAN', 470, 330, t, ka, '#ff4a5a', 72); };

// ---- the many forms ----
S.forms = (t, u) => { const b1 = T('b1'), ma = wx('b1', 'manananggal'), b2 = T('b2'), ti = wx('b2', 'tiktik'), b3 = T('b3'), ba = wx('b3', 'babae'), ha = wx('b3', 'halimaw');
  camK(t, [[b1, 540, 930, 1.0], [ma, 380, 760, 1.45], [b2, 380, 760, 1.45], [ti + .2, 700, 760, 1.45], [b3, 700, 760, 1.45], [ba + .2, 540, 1150, 1.45], [T('c1'), 540, 1150, 1.5]]); boardSet(t);
  cardSketch(330, 720, -.05, back(seg(t, ma - .2, ma + .1), 2), 'MANANANGGAL', 'humihiwalay ang katawan', () => sketchManananggal(t));
  cardSketch(730, 720, .05, back(seg(t, ti - .2, ti + .1), 2), 'TIKTIK', 'mahina = malapit', () => sketchTiktik(t));
  cardSketch(540, 1150, -.02, back(seg(t, ba - .2, ba + .1), 2), 'ASWANG', 'babae sa umaga', () => sketchTwoFace(t)); labLit();
  chip('HUMIHINA ANG TUNOG = MALAPIT', 470, 330, t, wx('b2', 'malapit') - .2, '#ff4a5a', 50, { out: b3 - .1 }); chip('HALIMAW SA GABI', 470, 330, t, ha - .1, '#ff4a5a', 64); };

// ---- why pregnant women and babies ----
S.why = (t, u) => { const c1 = T('c1'), bu = wx('c1', 'buntis'), c2 = T('c2'), os = wx('c2', 'ospital'), na = wx('c2', 'namamatay'), c3 = T('c3'), ha = wx('c3', 'halimaw'), sa = wx('c3', 'sakit');
  camK(t, [[c1, 560, 1000, 1.05], [c2, 600, 1000, 1.15], [c3, 620, 960, 1.25], [T('d1'), 620, 960, 1.3]]); nipaSet(t); duyan(620, 1460, t); L(620, 1100, 700, '255,190,120', .7, .08); lightPass('#2a2432');
  chip('BUNTIS AT SANGGOL', 470, 330, t, bu - .1, '#ff4a5a', 64, { out: c2 - .1 }); chip('WALANG OSPITAL', 470, 330, t, os - .1, '#ffd040', 60, { out: na - .2 }); chip('WALANG DOKTOR', 470, 470, t, os + .4, '#ffd040', 56, { out: na - .2 });
  chip('MARAMING INA AT SANGGOL ANG NAMAMATAY', 470, 330, t, na - .1, '#ff4a5a', 46, { out: c3 - .1 }); reset(); stamp('ANG SISI: ASWANG', 470, 420, seg(t, ha - .1, ha + .25), -.06, '#d8202a', 80); chip('HINDI ANG SAKIT', 470, 600, t, sa - .1, '#9ab8ff', 54); };

// ---- the 1950s, the Huk, the American ----
S.huk = (t, u) => { const d1 = T('d1'), si = wx('d1', 'singkwenta'), d2 = T('d2'), hu = wx('d2', 'huk'), la = wx('d2', 'lansdale'), id = wx('d2', 'ideya');
  camK(t, [[d1, 520, 930, 1.0], [hu, 520, 820, 1.35], [la, 640, 760, 1.4], [T('d3'), 640, 760, 1.42]]); boardSet(t); const P = phPaper(BD.x + 40, BD.y + 50, BD.w - 80, BD.h - 100, t, { S: 66 });
  [[120.74, 15.2], [120.6, 15.5], [121, 15.6], [120.7, 15.0], [120.9, 15.3]].forEach((d, i) => { const k = seg(t, hu - .2 + i * .15, hu + i * .15); if (k <= 0) return; const [x, y] = P(d); g.save(); g.translate(x, y); g.scale(back(k, 2), back(k, 2)); pin(0, 0); g.restore(); });
  const hk = back(seg(t, hu, hu + .3), 2); if (hk > 0) indexCard(P([120.8, 15.3])[0] + 190, P([120.8, 15.3])[1] + 60, 220, 120, -.06, ['HUK'], { k: hk, size: 64, col: '#b8181e' });
  const lk = back(seg(t, la - .2, la + .1), 2); if (lk > 0) { g.save(); g.translate(720, 640); g.rotate(.05); g.scale(lk, lk); cshadow(6, 190, 150, 14, .5); rr(-150, -180, 300, 360, 4); fs('#f4efe0', 3, INKC); rr(-120, -150, 240, 240, 2); fs('#2a2a30', 2, INKC); g.save(); rr(-120, -150, 240, 240, 2); g.clip(); g.fillStyle = '#0c0c10'; ell(0, -40, 60, 74); g.fill(); g.beginPath(); g.moveTo(-110, 90); g.quadraticCurveTo(-100, 10, 0, 20); g.quadraticCurveTo(100, 10, 110, 90); g.closePath(); g.fill(); rr(-84, -112, 168, 22, 6); g.fill(); rr(-56, -140, 112, 36, 10); g.fill(); txt('?', 0, -30, 90, '#5a5a66'); g.restore(); txt('E. LANSDALE', 0, 136, 40, '#1a1008'); g.restore(); pin(720, 470, '#2a6ad0'); }
  labLit(); timerCard(470, 340, t, '1950s', 'HUK', '#ffd040', back(seg(t, si - .2, si + .1), 2) * (1 - seg(t, la - .4, la - .2))); chip('AMERIKANONG OPISYAL', 470, 330, t, la, '#9ab8ff', 58); };

// ---- the rumor ----
S.rumor = (t, u) => { const d3 = T('d3'), ts = wx('d3', 'tsismis'), bu = wx('d3', 'burol'); camK(t, [[d3, 540, 1000, 1.05], [bu, 560, 1000, 1.15], [T('d4'), 560, 1000, 1.18]]);
  campDawn(t, 0); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(40,50,110,.75)'; g.fillRect(-600, -600, 2400, 3200); g.restore(); circ(820, 300, 50, '#dfe6f2'); glow(820, 300, 300, '170,190,230', .4);
  for (const [x, yy] of [[260, 1020], [440, 960], [610, 1000]]) { glow(x, yy, 50, '255,190,110', .6); }
  whisperers(t, ts - .2); chip('TSISMIS', 470, 330, t, ts - .1, '#ffd040', 64, { out: bu - .2 }); chip('MAY ASWANG SA BUROL', 470, 330, t, bu - .1, '#ff4a5a', 60); };

// ---- the ambush, retold ----
S.ambush = (t, u) => { const d4 = T('d4'), hl = wx('d4', 'huling'), le = wx('d4', 'leeg'), ub = wx('d4', 'inubos'), da = wx('d4', 'daan'), d5 = T('d5'), um = wx('d5', 'umalis'), y7 = wx('d5', '1972');
  if (t < d5) { camK(t, [[d4, 540, 1150, 1.0], [le - .2, 540, 1150, 1.05], [le, HOLE[0], HOLE[1], 3.4], [ub + .5, HOLE[0] + 40, HOLE[1] - 40, 2.6], [da, 470, 1380, 1.6], [d5, 470, 1380, 1.7]]); trailSet(t, { shadow: t < le ? 1 : 0 }); if (t < le) fgLeaves(t, 1); lightPass(NIGHTA);
    chip('ANG HULING SUNDALO', 470, 330, t, hl - .1, '#ffd040', 60, { out: le - .2 }); chip('BINUTASAN ANG LEEG', 470, 330, t, le - .1, '#ff4a5a', 60, { out: ub - .2 }); chip('INUBOS ANG DUGO', 470, 330, t, ub - .1, '#ff4a5a', 66, { out: da - .2 }); chip('INIWAN SA DAAN', 470, 330, t, da - .1, '#ffffff', 60); }
  else if (t < y7 - .4) { camK(t, [[d5, 660, 1100, 1.1], [y7, 680, 1100, 1.15]]); campDawn(t, 1.5); chip('UMALIS ANG BUONG KAMPO', 470, 330, t, um - .1, '#ffd040', 58); }
  else bookShot(t, y7 - .4, y7); };

// ---- the lesson: fear is the weapon ----
S.lesson = (t, u) => { const e1 = T('e1'), gu = wx('e1', 'gumana'), e2 = T('e2'), ta = wx('e2', 'takot'), sa = wx('e2', 'sandata'), hk = ss(seg(t, gu - .5, gu + .6));
  camK(t, [[e1, 540, 900, 1.0], [gu, 540, 1000, 1.0], [sa, 540, 1050, 1.08], [T('z1'), 540, 1060, 1.1]]); g.fillStyle = '#3a3226'; g.fillRect(-500, -500, 2100, 3000); plasterWall(-500, -500, 1600, 1500, '#5a5040', 91);
  aswangShadow(540, 1000, .85, t, 0); lantern(540, 1900, 1.1, t); if (hk > 0) { g.save(); g.globalAlpha = hk; for (const [mx, mh] of [[220, 1100], [860, 1050]]) soldierSil(mx, lerp(2500, 2050, hk), mh, 0); g.restore(); } L(540, 1500, 1200, '255,190,110', 1, .2); lightPass('#1c1820');
  chip('HINDI KAILANGANG TOTOO', 470, 330, t, e1 + .2, '#ffffff', 56, { out: ta - .2 }); reset(); stamp('ANG TAKOT ANG SANDATA', 470, 360, seg(t, sa - .2, sa + .1), -.05, '#d8202a', 70); };

S.end = (t, u) => { const z1 = T('z1'); camK(t, [[z1, 420, 1420, 1.9], [z1 + 5, 400, 1420, 2.1]]); trailSet(t); fgLeaves(t, 1); lightPass(NIGHTA);
  chip('I-COMMENT MO', 470, 330, t, z1 + .1, '#ffd040', 66); chip("ANO'NG TAWAG SA ASWANG SA INYO?", 470, 470, t, z1 + .6, '#ffffff', 48);
  ['TIKTIK', 'WAKWAK', 'MANANANGGAL', '???'].forEach((s_, i) => chip(s_, 470, 640 + i * 110, t, z1 + 1.2 + i * .35, ['#ff4a5a', '#ffd040', '#9ab8ff', '#7affb0'][i], 46)); };
