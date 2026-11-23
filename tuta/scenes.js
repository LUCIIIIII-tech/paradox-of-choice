// ================= scenes: TUTA LANG 'YAN. Dark, daga look. Hook in medias res: the child who is afraid of water =================
const S = {};
let CAPY = 1330;
const SCN = { k1: 'hook', k2: 'title', k3: 'flash', k4: 'nocure', a1: 'map', a2: 'pets', a3: 'timeline', a4: 'symptoms', a5: 'myths', b1: 'wash', b2: 'center', b3: 'petvax', z1: 'cta' };
function camK(t, K, shake = 0) { let i = 0; while (i < K.length - 1 && t > K[i + 1][0]) i++; const a = K[i], b = K[Math.min(K.length - 1, i + 1)], u = b[0] > a[0] ? ss(clamp((t - a[0]) / (b[0] - a[0]))) : 1; cam(lerp(a[1], b[1], u), lerp(a[2], b[2], u), lerp(a[3], b[3], u), 0, shake, t); return [lerp(a[1], b[1], u), lerp(a[2], b[2], u), lerp(a[3], b[3], u)]; }
const NIGHT_A = '#262434', BOARD = { x: 150, y: 420, w: 780, h: 1020 };
function boardSet(t) { labSet(t); corkboard(BOARD.x, BOARD.y, BOARD.w, BOARD.h); }

// ---- cold open: two eyes in the dark; a small hand enters a beam of light; the snap ----
S.hook = (t, u) => { const k1e = E('k1'), snap = k1e + .15; g.fillStyle = '#020203'; g.fillRect(0, 0, W, H);
  const push = ss(seg(t, 0, snap)); cam(lerp(700, 760, push), lerp(840, 830, push), lerp(1.15, 1.45, push), 0, t > snap && t < snap + .25 ? 4 : 0, t);
  const lunge = ss(seg(t, snap - .12, snap + .05)), beamA = ss(seg(t, .35, .9)), hx = lerp(1350, 930, ss(seg(t, .5, snap - .1))), px = 420 + lunge * 50;
  puppy(px, 1180, 2.1, t, { dir: 1, bite: lunge > .5, level: 1 }); reachingHand(hx, 850, .85, t);
  L(900, 860, 300 * beamA + 1, '255,230,190', .95 * beamA, .05); lightPass('#040406');
  lightBeam(900, 200, beamA * .7); pupEyeshine(1 - .4 * lunge);
  if (t > snap && t < snap + .22) { reset(); g.fillStyle = `rgba(255,255,255,${1 - (t - snap) / .22})`; g.fillRect(0, 0, W, H); }
  letterbox(1); };
// ---- typewriter title on black ----
S.title = (t, u) => { const k2 = T('k2'), ap = wx('k2', 'apat'), y4 = wx('k2', '2024'); g.fillStyle = '#050506'; g.fillRect(0, 0, W, H); reset(); for (let i = 0; i < 300; i++) circ(hash(i * 3.1 + Math.floor(t * 12)) * W, hash(i * 5.7 + Math.floor(t * 12)) * H, 1, 'rgba(255,255,255,.05)');
  const pm = .5 + .5 * Math.sin(t * 3); for (const dx of [-14, 14]) { circ(540 + dx, 700, 7, `rgba(170,20,30,${.5 + .4 * pm})`); glow(540 + dx, 700, 30, '200,30,40', .3 * pm); }
  typeLine('ISANG KAGAT.', 540, 860, 60, t, k2 - .2); typeLine('426 NA PATAY.', 540, 960, 60, t, ap - .1, 22, '#ff5a5a'); typeLine('PILIPINAS, 2024', 540, 1060, 40, t, y4 - .3, 26, '#9a9490'); letterbox(1 - ss(seg(t, E('k2') - .2, E('k2') + .3))); };

// ---- the flashback: under the porch bulb, the bite and the shrug ----
S.flash = (t, u) => { const k3 = T('k3'), ka = wx('k3', 'kinagat'), ma = wx('k3', 'maliit'), sb = wx('k3', 'sabi'), hi = wx('k3', 'hindi');
  if (t < ka + .25) { camK(t, [[k3, 520, 1330, 1.7], [ka + .25, 500, 1380, 2.8]], t > ka - .05 ? 3 : 0); nightYard(t); puppy(640, 1580, 1.0, t, { bite: t > ka - .05, excited: 1, tongue: t < ka - .05, dir: -1 }); kid(400, 1560, 520, t, { arm: [92, -168], expr: t > ka ? 'worried' : 'hope' }); L(500, 1390, 520, '255,210,150', 1, .08); lightPass(NIGHT_A); flashback(t);
    if (t > ka - .05 && t < ka + .15) { reset(); g.fillStyle = `rgba(255,255,255,${.45 * (1 - (t - ka + .05) / .2)})`; g.fillRect(0, 0, W, H); } timerCard(470, 330, t, '2', 'BUWAN ANG NAKARAAN', '#ffd040', back(seg(t, k3, k3 + .3), 2) * (1 - seg(t, ka - .2, ka))); }
  else if (t < sb - .6) { camK(t, [[ka + .25, 500, 1350, 2.5], [sb, 500, 1340, 2.3]]); nightYard(t); puppy(640, 1580, 1.0, t, { dir: -1 }); kid(400, 1560, 520, t, { arm: [92, -168], expr: 'worried', wound: 1 }); L(500, 1390, 520, '255,210,150', 1, .08); lightPass(NIGHT_A); flashback(t); chip('MALIIT NA SUGAT', 470, 330, t, ma - .1, '#ffffff', 60); }
  else { camK(t, [[sb - .6, 560, 1200, 1.2], [T('k4'), 580, 1180, 1.3]]); nightYard(t, { bx: 640 }); puppy(240, 1600, .9, t, { tongue: 1 }); mother(760, 1560, 900, t, { wave: 1, dir: -1 }); kid(430, 1560, 520, t, { arm: [120, -260], expr: 'worried', wound: 1 }); lightPass(NIGHT_A); flashback(t);
    chip("'TUTA LANG 'YAN'", 470, 330, t, sb - .5, '#ffffff', 60, { out: hi - .2 }); chip('HINDI PINATURUKAN', 470, 330, t, hi - .1, '#ff4a5a', 66); } };

// ---- two months later: the calendar, the glass he can't drink, no cure ----
S.nocure = (t, u) => { const k4 = T('k4'), bu = wx('k4', 'buwan'), ta = wx('k4', 'takot'), tb = wx('k4', 'tubig'), wa = wx('k4', 'wala');
  if (t < ta - .1) { camK(t, [[k4, 540, 900, 1.15], [ta, 540, 900, 1.3]]); g.drawImage(BEDTEX, -HR.ox, -HR.oy); wallCalendar(540, 860, 1.2, t, ss(seg(t, k4 + .1, bu + .4))); L(540, 900, 900, '255,214,160', 1, .1); lightPass('#5a5060'); }
  else if (t < wa - .2) { const b0 = [420, 1296]; camK(t, [[ta - .1, b0[0] - 40, b0[1] - 30, 3.0], [wa, b0[0] - 25, b0[1] - 28, 3.4]], .8); const b = kidBed(t, { shiver: 1 }); const recoil = ss(seg(t, tb - .3, tb + .4)); bedsideGlass(b.head[0] - 90 - recoil * 30, b.head[1] - 70, .32, t, recoil); L(b.head[0] - 80, b.head[1] - 80, 260, '255,214,160', .9, .1); lightPass(NIGHT_A); chip('TAKOT SA TUBIG', 470, 330, t, tb - .2, '#ff4a5a', 66); }
  else { camK(t, [[wa - .2, 470, 1260, 2.2], [T('a1'), 460, 1270, 2.5]]); kidBed(t, { shiver: 0, expr: 'sleep' }); lightPass('#14161e'); reset(); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 0, W, H); stamp('WALA NANG LUNAS', 470, 420, seg(t, wa - .15, wa + .15), -.05, '#d8202a', 96); } };

S.map = (t, u) => { const a1 = T('a1'), y4 = a1 - .2, ra = a1 + .6, re = wx('a1', 'record'); camK(t, [[a1, 540, 930, 1.0], [re, 540, 930, 1.06]]); boardSet(t); const P = phPaper(190, 470, 700, 920, t, { S: 62 });
  const n = Math.round(426 * ss(seg(t, y4, ra + .3))); for (let i = 0; i < Math.min(60, Math.floor(n / 7)); i++) { const p = P([117.5 + hash(i * 3.3) * 8.5, 6 + hash(i * 5.1) * 12]); pin(p[0], p[1]); } labLit();
  timerCard(470, 330, t, String(n), 'NAMATAY', '#ff4a5a', back(seg(t, y4 - .2, y4 + .1), 2)); chip('RECORD NOONG 2024', 470, 480, t, re - .1, '#ffd040', 60); };

S.pets = (t, u) => { const a2 = T('a2'), ka = wx('a2', 'kalahati'), al = wx('a2', 'alagang'); camK(t, [[a2, 560, 1250, 1.3], [al, 560, 1320, 1.55]]); nightYard(t, { bx: 560, by: 900 }); puppy(380, 1600, 1.05, t, { tongue: 1 }); cat(780, 1590, 1.15, t); L(560, 1450, 700, '255,200,130', .9, .1); lightPass('#34303e');
  timerCard(470, 330, t, '45%', 'ALAGANG HAYOP', '#ff4a5a', back(seg(t, ka - .2, ka + .1), 2)); };

// ---- the hidden clock as index cards on the board, joined by red yarn ----
S.timeline = (t, u) => { const a3 = T('a3'), ng = wx('a3', 'nagtatago'), bu = wx('a3', 'buwan'), ta = wx('a3', 'taon'); camK(t, [[a3, 540, 900, 1.0], [ta, 540, 940, 1.05]]); boardSet(t);
  const C = [[300, 560, 'KAGAT', 'araw 1'], [700, 620, '1 LINGGO', ''], [320, 860, '1 BUWAN', ''], [700, 920, '2-3 BUWAN', 'karaniwan'], [460, 1200, '1 TAON', 'minsan']]; const ks = [ng - .2, ng + .4, bu - .9, bu - .2, ta - .3];
  C.forEach(([x, y, a, b], i) => { if (i) yarn([C[i - 1][0], C[i - 1][1] + 40], [x, y - 60], seg(t, ks[i] - .3, ks[i]), '#c8202a'); }); C.forEach(([x, y, a, b], i) => indexCard(x, y, 300, 150, (hash(i) - .5) * .12, b ? [a, b] : [a], { k: back(seg(t, ks[i] - .1, ks[i] + .2), 2), size: 52, col: i === 3 ? '#b8181e' : '#1a1410' }));
  labLit(); chip('NAGTATAGO', 470, 330, t, ng - .1, '#ff4a5a', 70, { out: bu - .3 }); chip('MINSAN, ISANG TAON', 470, 330, t, ta - .3, '#ffd040', 64); };

S.symptoms = (t, u) => { const a4 = T('a4'), tb = wx('a4', 'tubig'), ha = wx('a4', 'hangin'), la = wx('a4', 'lagnat'), km = wx('a4', 'kamatayan'); camK(t, [[a4, 540, 900, 1.0], [km, 540, 920, 1.06]]); boardSet(t); polaroid(320, 620, -.08, t);
  indexCard(680, 640, 320, 170, .05, ['TAKOT SA TUBIG', 'hydrophobia'], { k: back(seg(t, tb - .2, tb + .1), 2), size: 46, col: '#b8181e' }); indexCard(330, 960, 320, 170, -.04, ['TAKOT SA HANGIN'], { k: back(seg(t, ha - .2, ha + .1), 2), size: 46, col: '#b8181e' }); indexCard(700, 980, 280, 170, .06, ['LAGNAT'], { k: back(seg(t, la - .2, la + .1), 2), size: 52, col: '#b8181e' });
  labLit({ extra: () => L(540, 820, 500, '255,90,90', .5, .1) }); reset(); stamp('HALOS 100% NAMAMATAY', 470, 1150, seg(t, km - .3, km), -.05, '#d8202a', 74); };

S.myths = (t, u) => { const a5 = T('a5'), ba = wx('a5', 'bawang'), ps = wx('a5', 'pagsipsip'), hi = wx('a5', 'hintayin'); camK(t, [[a5, 540, 900, 1.0], [hi, 540, 940, 1.05]]); boardSet(t);
  const M = [[330, 640, 'BAWANG', ba], [720, 680, 'PAGSIPSIP', ps], [520, 1010, 'MAGHINTAY', hi]]; M.forEach(([x, y, s_, t0], i) => indexCard(x, y, 320, 160, (hash(i * 3) - .5) * .12, [s_, 'sa sugat'].slice(0, i < 2 ? 2 : 1), { k: back(seg(t, t0 - .2, t0 + .1), 2), size: 56 }));
  labLit(); M.forEach(([x, y, s_, t0]) => crossOut(x, y + 6, 280, seg(t, t0 + .2, t0 + .6))); chip('MALING PANINIWALA', 470, 330, t, a5 + .1, '#ffd040', 64); };

S.wash = (t, u) => { const b1 = T('b1'), hu = wx('b1', 'hugasan'); camK(t, [[b1, 540, 1000, 1.0], [hu, 600, 1060, 1.3]]); washHands(t, seg(t, hu - .2, hu + 2)); nightWash(.6); porchBulb(300, 200, t, .9); L(640, 1100, 600, '255,240,220', .8, .05); lightPass('#2c2a34');
  chip('1. HUGASAN AGAD', 470, 330, t, hu - .3, '#7affb0', 66); chip('SABON + UMAAGOS NA TUBIG', 470, 450, t, wx('b1', 'sabon') - .1, '#ffffff', 48); };

S.center = (t, u) => { const b2 = T('b2'), an = wx('b2', 'animal'), ph = wx('b2', 'philhealth'); camK(t, [[b2, 540, 900, 1.0], [ph, 540, 960, 1.08]]); biteCenter(t, 1); nightWash(.55); L(540, 370, 900, '120,255,200', 1, .25); L(540, 1250, 500, '220,240,255', .8, .1); lightPass('#262a30');
  chip('2. ANIMAL BITE CENTER', 470, 720, t, an - .2, '#7affb0', 60); chip('SAKOP NG PHILHEALTH', 470, 840, t, ph - .1, '#ffffff', 52); };

S.petvax = (t, u) => { const b3 = T('b3'), bk = wx('b3', 'bakunahan'); camK(t, [[b3, 600, 1300, 1.6], [bk, 620, 1360, 1.9]]); nightYard(t, { bx: 620 }); puppy(560, 1600, 1.1, t, { tongue: 1, tag: t > bk - .1, excited: 1 }); if (t > bk - .1) glow(640, 1400, 60, '255,220,120', .6); lightPass(NIGHT_A);
  chip('3. BAKUNA KADA TAON', 470, 330, t, bk - .3, '#7affb0', 64); };

S.cta = (t, u) => { const z1 = T('z1'), is = wx('z1', 'isend');
  if (t < is - .1) { camK(t, [[z1, 520, 1300, 1.5], [is, 520, 1320, 1.6]]); nightYard(t); puppy(660, 1580, 1.0, t, { excited: 1, tongue: 1, dir: -1, tag: 1 }); kid(400, 1560, 520, t, { arm: [130, -170], expr: 'hope' }); lightPass(NIGHT_A); chip("HINDI 'TUTA LANG 'YAN'", 470, 330, t, z1 + .1, '#ff4a5a', 60); }
  else { camK(t, [[is, 540, 960, 1.0], [is + 4, 540, 950, 1.04]]); nightYard(t); puppy(660, 1580, 1.0, t, { tongue: 1, dir: -1, tag: 1 }); lightPass(NIGHT_A); dof(6); reset(); g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(0, 0, W, H); cam(540, 960, 1, 0, 0, t);
    phoneChat(540, 1040, 1.1, t, [{ t0: is + .2, me: 1, s: 'Ate, panoorin mo to 👇' }, { t0: is + .9, me: 1, s: 'Kapag nakagat si bunso ng tuta, pabakunahan agad ha ❤️' }], { name: 'Ate', avatar: '#e85a8a' });
    chip("I-SEND MO 'TO", 470, 330, t, is + .1, '#ffd040', 72); chip('SA MAY ALAGANG ASO O MAY ANAK', 470, 450, t, is + .5, '#ffffff', 46); } };
