
// ================= scenes: 10 composed scenes, one slow camera move each; a hard cut only when the number changes =================
const S = {};
let CAPY = 1330;
const SCN = { hook: 'open', hook2: 'open', n7: 'seven', places: 'seven', faces: 'seven', brain: 'seven', n6: 'six', sign: 'six', thanks: 'six', n5: 'five', dance: 'five', platform: 'five', scale: 'five',
  n4: 'four', fiesta: 'four', tease: 'tease', n3: 'three', threat: 'three', follow: 'three', n2: 'two', items: 'two', debt: 'two', days: 'two', ballot: 'two', n1: 'one', flood: 'one', pit: 'one', climb: 'one', rope: 'one', recap: 'end', cta: 'end' };
const SHIRTS = [['#8a9cac', '#6a7e90', '#46566a'], ['#c88a6a', '#a86a4a', '#7a4a30'], ['#9ab07a', '#7a905a', '#52663a'], ['#c8b070', '#a89050', '#786430'], ['#a88ab8', '#886a98', '#5a4a6a'], ['#d8d0c4', '#b8b0a4', '#8a8478']];
const ease = (t, a, b) => sm(t, a, b);
// a camera that eases through keyframes [[time, x, y, zoom], ...]
function camK(t, K, shake = 0) { let i = 0; while (i < K.length - 1 && t > K[i + 1][0]) i++; const a = K[i], b = K[Math.min(K.length - 1, i + 1)], u = b[0] > a[0] ? ss(clamp((t - a[0]) / (b[0] - a[0]))) : 1; cam(lerp(a[1], b[1], u), lerp(a[2], b[2], u), lerp(a[3], b[3], u), 0, shake, t); return [lerp(a[1], b[1], u), lerp(a[2], b[2], u), lerp(a[3], b[3], u)]; }
const toScr = (C, x, y) => [(x - C[0]) * C[2] + CX, (y - C[1]) * C[2] + 960];
function puddleReflect(x, y, w, h, t, drawFn) { g.save(); ell(x, y, w, h); g.clip(); g.fillStyle = 'rgba(70,60,80,.55)'; g.fillRect(x - w, y - h, 2 * w, 2 * h); g.translate(0, y * 2); g.scale(1, -1); g.globalAlpha = .6; drawFn(); g.restore(); g.save(); g.globalAlpha = .5; g.strokeStyle = 'rgba(255,220,180,.5)'; g.lineWidth = 2; for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(x, y, w * (.3 + k * .15 + ((t * .2) % .15)), h * (.3 + k * .15), 0, 0, TAU); g.stroke(); } g.restore(); ell(x, y, w, h); g.strokeStyle = INKC; g.lineWidth = 3; g.stroke(); }
function flood2(t, k, y0 = 1260) { if (k <= 0) return; g.save(); g.globalAlpha = k; g.fillStyle = lg(0, y0, 0, y0 + 900, ['rgba(110,96,70,.85)', 'rgba(50,42,30,.95)']); g.fillRect(-500, y0 + Math.sin(t) * 4, 4600, 1400);
  g.strokeStyle = 'rgba(255,220,170,.4)'; g.lineWidth = 3; for (let i = 0; i < 60; i++) { const x = -300 + hash(i * 3.3) * 4200, y = y0 + 20 + hash(i * 5.5) * 800, l = 40 + 90 * hash(i); g.beginPath(); g.moveTo(x + Math.sin(t * 1.5 + i) * 12, y); g.lineTo(x + l + Math.sin(t * 1.5 + i) * 12, y); g.stroke(); }
  for (let i = 0; i < 14; i++) { const x = (-300 + i * 300 + t * 25 * (i % 2 ? 1 : -1)) % 4200, y = y0 + 60 + (i % 5) * 140; g.save(); g.translate(x, y); g.rotate(Math.sin(t + i) * .2); rr(-30, -12, 60, 24, 6); fs(['#d02a30', '#f4f0e0', '#2a6ad0', '#3a3a3a', '#e0c040', '#60a060'][i % 6], 2, INKC); g.restore(); } g.restore(); }
function strings(x, y0, y1, t, a = .7) { g.save(); g.strokeStyle = `rgba(235,225,205,${a})`; g.lineWidth = 2; for (const dx of [-60, 0, 60]) { g.beginPath(); g.moveTo(x + dx * .3 + Math.sin(t + dx) * 6, y0); g.lineTo(x + dx, y1); g.stroke(); } g.restore(); }
function backpack(x, y, s) { g.save(); g.translate(x, y); rr(-s * .5, -s * .6, s, s * 1.1, s * .2); fs(lg(-s * .5, 0, s * .5, 0, ['#d04a4a', '#a02a2a']), 4, INKC); rr(-s * .4, s * .05, s * .8, s * .38, s * .1); fs('#b83030', 3, INKC); g.save(); circ(0, -s * .2, s * .28, '#ffffff'); g.beginPath(); g.arc(0, -s * .2, s * .26, 0, TAU); g.clip(); g.fillStyle = '#1c4fa0'; g.fillRect(-s * .3, -s * .5, s * .6, s * .6); trapoBust(0, -s * .02, s * .42, { thumb: 1 }); g.restore(); circ(0, -s * .2, s * .28, INKC, 4); g.restore(); }
function confetti(t, n = 60, y0 = 0) { for (let i = 0; i < n; i++) { const p = (t * .35 + hash(i * 1.7)) % 1, x = hash(i * 3.1) * 1080 + Math.sin(t * 2 + i) * 30, y = y0 + p * 1900; g.save(); g.translate(x, y); g.rotate(t * 3 + i); g.fillStyle = ['#ffd040', '#ff5a7a', '#5ab0ff', '#7ae07a', '#ffffff'][i % 5]; g.fillRect(-8, -4, 16, 8); g.restore(); } }
function nightTint(a) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(70,80,140,${a})`; g.fillRect(-1000, -1000, 6000, 4000); g.restore(); }
function daySky() { g.fillStyle = lg(0, -500, 0, 1300, ['#6aa0d8', '#a8cce8', '#f0e4c8']); g.fillRect(-1000, -500, 4000, 1800); for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(255,255,255,.8)'; ell(-200 + i * 300 + hash(i) * 100, 100 + hash(i * 3) * 300, 120 + 80 * hash(i * 5), 34); g.fill(); } g.fillStyle = lg(0, 1250, 0, 2400, ['#b8a888', '#8a7a5a']); g.fillRect(-1000, 1250, 4000, 1300); grain(-1000, 1250, 4000, 1300, 1800, 'rgba(0,0,0,A)', 0, 77); }
// ---------------- 1. open: the tarp, then the flooded street ----------------
S.open = (t, u) => { const t1 = T('h2'), um = wx('h2', 'umaasenso'), dn = sm(t, t1 - .3, um + .4);
  const C = camK(t, [[0, 470, 960, 1.2], [t1 - .3, 470, 930, 1.32], [um + .4, 600, 1240, 1.0], [E('h2') + 2, 620, 1260, 1.04]]); street2(t, { noTrike: 1 });
  tarp2(410, 860, 560, 230, t); puddleReflect(470, 1420, 240, 46, t, () => tarp2(410, 860, 560, 230, t));
  flood2(t, dn, 1262); ikaw(820, lerp(1720, 1760, dn), 640, IPOSE.lookup, { expr: 'worried', shirt: SHIRTS[0] });
  lightPass('#6e6078'); card('7 TRICK NG PULITIKO', t, -1, 300, '#ffd040', 96); if (t > um - .1) card('#1 ANG PINAKAMADILIM', t, um, 440, '#ff4a5a', 70); };
// ---------------- 2. #7: the face on everything ----------------
S.seven = (t, u) => { const a1 = T('a1'), w = ['shed', 'ambulansya', 'court', 'supplies'].map(x => wx('a2', x)), a3 = T('a3'), kl = wx('a3', 'kilala'), a4 = T('a4'), me = wx('a4', 'mere');
  const K = [[a1, 470, 1000, 1.0], [w[0] - .6, 470, 1000, 1.0], [w[0] + .1, SLOT.shed, 1080, 1.0], [w[1] + .1, SLOT.amb, 1100, 1.0], [w[2] + .1, SLOT.court, 1000, .95], [w[3] + .1, SLOT.kid, 1120, 1.0], [a3 - .3, SLOT.kid, 1120, 1.0], [a3 + .2, 2980, 1080, 1.0], [kl, 3000, 1060, 1.06], [a4, 3000, 1060, 1.06], [E('a4'), 2960, 1020, 1.14]];
  const C = camK(t, K); street2(t, { noTrike: 1 });
  tarp2(410, 860, 560, 230, t); tarp2(1470, 900, 300, 120, t + 1, { sag: .5 }); tarp2(2030, 880, 340, 130, t + 2, { sag: .5 });
  shed2(SLOT.shed, 1330, t); ambulance2(SLOT.amb, 1470, t, .9); g.save(); g.translate(SLOT.court, 1330); g.scale(.92, .92); court2(0, 0, t); g.restore();
  ikaw(SLOT.kid + 40, 1560, 470, IPOSE.stand, { back: 1, shirt: SHIRTS[5] }); backpack(SLOT.kid + 40, 1560 - 470 * .62, 150);
  // the wall of faces he walks past; on "mere exposure" they multiply
  const wallN = 4 + Math.round(8 * sm(t, me - .5, me + 1.2)); for (let i = 0; i < wallN; i++) { const c = i % 4, r = Math.floor(i / 4), k = back(clamp((t - (i < 4 ? a3 : me - .5 + (i - 4) * .1)) / .3), 2); if (k <= 0) continue; g.save(); g.translate(2780 + c * 150 + (r % 2) * 70, 700 + r * 150); g.scale(k, k); tarp2(0, 0, 230, 92, t + i, { sag: .3 }); g.restore(); }
  if (t > kl) { g.save(); g.globalCompositeOperation = 'screen'; glow(3020, 820, 520, '255,220,150', .35 * sm(t, kl, kl + .5)); g.restore(); }
  if (t > a3 - .3) ikaw(2820, 1720, 700, IPOSE.lookup, { expr: t > kl ? 'worried' : 'neutral', shirt: SHIRTS[0], look: [.8, 0] });
  lightPass('#6e6078'); bigNum(7, t, a1, 'MUKHA SA LAHAT'); if (t > me - .1) card('MERE EXPOSURE EFFECT', t, me, 300, '#ffd040', 74); };
// ---------------- 3. #6: your road, his name ----------------
S.six = (t, u) => { const b1 = T('b1'), pg = wx('b1', 'pangalan'), hd = wx('b2', 'handog'), bw = wx('b2', 'buwis'), b3 = T('b3'), cut = sm(t, b3 + .6, b3 + 1.1);
  const C = camK(t, [[b1, 1250, 1300, .95], [pg + .3, 1250, 1000, .95], [hd - .2, 1250, 900, 1.0], [hd + .6, 1250, 820, 1.4], [bw + 1.2, 1250, 820, 1.4], [b3 - .1, 1250, 1220, 1.0], [E('b3') + 1, 1250, 1260, 1.08]]);
  street2(t, { noTrike: 1 }); g.fillStyle = lg(0, 1216, 0, 1900, ['#8a8478', '#6a655c']); g.fillRect(700, 1216, 1100, 900); for (let k = 0; k < 5; k++) line([[700, 1300 + k * 120], [1800, 1300 + k * 120]], 3, 'rgba(40,36,30,.35)');
  archSign2(1250, 1560, t);
  if (t > b3 - .2) { for (let i = 0; i < 4; i++) { const x = [930, 1030, 1470, 1570][i], y = 1830 + (i % 2) * 40; ikaw(x, y, 600, i % 2 ? IPOSE.slump : IPOSE.hold, { expr: 'hope', shirt: SHIRTS[(i + 1) % 6], dir: x < 1250 ? 1 : -1 }); }
    ribbon(1250, 1380, 560, cut, t); trapoFull(1250, 1880, 760, TPOSE.shake, { expr: 'grin' }); scissors(1250 + .33 * 760 + 20, 1880 - .57 * 760, .8, 1 - cut); }
  lightPass('#6e6078'); bigNum(6, t, b1, 'PROYEKTO NG BAYAN'); reset(); stamp('BUWIS MO', 470, 760, seg(t, bw - .1, bw + .15) * (1 - sm(t, b3 - .4, b3 - .1)), -.08, RED, 150); };
// ---------------- 4. #5: the jingle ----------------
S.five = (t, u) => { const c1 = T('c1'), c2 = T('c2'), c3 = T('c3'), c4 = T('c4'), pl = wx('c4', 'plano');
  const C = camK(t, [[c1, 540, 900, 1.0], [c2, 540, 880, 1.05], [c3 - .3, 540, 900, 1.05], [c3 + .5, 540, 1720, 1.15], [E('c4') + 1, 540, 1740, 1.2]]);
  rallyStage(t, { expr: 'sing' }); L(540, 470, 900, '255,220,200', .9, .1); L(540, 1000, 900, '255,200,170', .8, .05); L(540, 1750, 700, '255,200,160', .6, .05); g.save(); g.translate(540, 1080 - Math.abs(Math.sin(t * 5)) * 18); g.rotate(Math.sin(t * 5) * .06); trapoFull(0, 0, 520, TPOSE.dance, { expr: 'sing' }); g.restore();
  notes(t, 540, 1000, 10); crowdBack(-120, 1200, 1220, 160, t, { phones: 1, arms: 1, dance: 1 });
  g.fillStyle = lg(0, 1500, 0, 2300, ['#2a2016', '#140e08']); g.fillRect(-500, 1500, 2100, 900); for (let i = 0; i < 30; i++) { ell(hash(i * 3.3) * 1200 - 60, 1560 + hash(i * 5.1) * 500, 30 + 60 * hash(i), 10 + 14 * hash(i * 2)); g.fillStyle = 'rgba(60,46,30,.8)'; g.fill(); }
  flyerMud(540, 1760, .9, t); 
  if (t > c4) { g.save(); g.globalAlpha = sm(t, c4, c4 + .5); confetti(t, 50, 900); g.restore(); }
  lightPass('#5e4e70'); bigNum(5, t, c1, 'ANG JINGLE'); };
// ---------------- 5. #4: pa-liga, pa-concert, pa-raffle; the money leaves by the back ----------------
S.four = (t, u) => { const d1 = T('d1'), pd = wx('d2', 'pondo'), w = ['pa-liga', 'pa-concert', 'pa-raffle'].map(x => wx('d1', x));
  const C = camK(t, [[d1, 2400, 1000, .95], [w[2], 2300, 1000, .95], [pd - 1.2, 2350, 1040, 1.0], [pd + .6, 3150, 1080, 1.05], [E('d2') + 1, 3180, 1080, 1.1]]);
  street2(t, { noTrike: 1 }); nightTint(.35); for (let k = 0; k < 3; k++) { const y0 = 360 + k * 110; g.beginPath(); g.moveTo(1700, y0); g.quadraticCurveTo(2500, y0 + 130, 3300, y0); g.strokeStyle = '#2a2018'; g.lineWidth = 2; g.stroke(); for (let i = 0; i < 30; i++) { const uu = i / 29, x = lerp(1700, 3300, uu), y = y0 + Math.sin(uu * Math.PI) * 65 + 4; g.save(); g.translate(x, y); g.rotate(Math.sin(t * 3 + i) * .15); g.beginPath(); g.moveTo(-22, 0); g.lineTo(22, 0); g.lineTo(0, 40); g.closePath(); g.fillStyle = ['#d02a30', '#f0c020', '#2a6ad0', '#f4f0e8', '#2aa050'][i % 5]; g.fill(); g.strokeStyle = INKC; g.lineWidth = 2; g.stroke(); g.restore(); } }
  g.save(); g.translate(SLOT.court, 1330); g.scale(.92, .92); court2(0, 0, t); g.restore(); g.save(); g.globalCompositeOperation = 'screen'; glow(2520, 400, 700, '255,240,200', .5); g.restore();
  raffle2(2050, 1500, .8, t); rr(1900, 1500, 300, 30, 4); fs('#6a4a2a', 3, INKC); crowdBack(1700, 2900, 1500, 150, t, { arms: 1, dance: 1 });
  moneyVan(3180, 1560, t, sm(t, pd - .6, pd + 1.6)); g.save(); g.globalAlpha = .9; g.fillStyle = '#0a080c'; ell(3420, 1300, 40, 48); g.fill(); g.beginPath(); g.moveTo(3360, 1560); g.quadraticCurveTo(3370, 1340, 3420, 1340); g.quadraticCurveTo(3470, 1340, 3480, 1560); g.closePath(); g.fill(); g.restore();
  lightPass('#504a6a'); bigNum(4, t, d1, 'PA-LIGA, PA-CONCERT, PA-RAFFLE'); };
// ---------------- 6. the tease ----------------
S.tease = (t, u) => { camK(t, [[T('d3'), 540, 980, 1.0], [E('d3') + .5, 540, 980, 1.15]], Math.sin(t * 30) * .4); g.fillStyle = rg(540, 900, 50, 1100, ['#1a1218', '#050304']); g.fillRect(-500, -500, 2100, 3000); lockBox(540, 980, 1.25, 0, t); L(540, 700, 700, '255,190,160', .6, .05); lightPass('#3a2a32'); card('ANG PINAKAMADILIM', t, wx('d3', 'pinakamadilim'), 300, '#ff4a5a', 84); };
// ---------------- 7. #3: fear, from a loudspeaker ----------------
S.three = (t, u) => { const e1 = T('e1'), e2 = T('e2'), ng = wx('e2', 'nanalo'), e3 = T('e3');
  const C = camK(t, [[e1, 1500, 1050, .95], [e2, 1500, 1050, 1.0], [e3 - .2, 1500, 1050, 1.0], [e3 + .4, 2000, 1100, 1.0], [E('e3') + 1, 2300, 1100, 1.0]]);
  street2(t, { noTrike: 1 }); nightTint(.5); const jx = lerp(2300, 1350, sm(t, e1, ng + 1)); jeep(jx, 1560, t, .9);
  for (const [x, y] of [[1340, 860], [1840, 840]]) { g.save(); g.beginPath(); g.rect(x - 60, y - 70, 120, 140); g.clip(); g.save(); g.translate(x, y + 30); iFace(60, { expr: 'worried', look: [-1, 0] }); g.restore(); g.restore(); }
  if (t > e3 - .3) for (let i = 0; i < 5; i++) { const x = 1700 + i * 220 + ((t - e3) * 50), y = 1700 + (i % 2) * 30; ikaw(x, y, 600, IPOSE.slump, { expr: 'tired', shirt: SHIRTS[i % 6], dir: -1 }); strings(x, -200, y - 600 * .85, t + i, .6 * sm(t, e3, e3 + .6)); }
  lightPass('#4e4866'); bigNum(3, t, e1, 'TAKOT', '#ff4a5a'); reset(); if (t < e3 - .2) { bubble(470, 640, .95, pop(t, e2 + .1), 'MAWAWALA ANG AYUDA!', '#ff4a5a', '#ffffff'); bubble(470, 820, .95, pop(t, ng - .1), 'GUGULO DITO!', '#ff4a5a', '#ffffff'); } };
// ---------------- 8. #2: the ayuda line ----------------
S.two = (t, u) => { const f1 = T('f1'), f2 = T('f2'), f3 = T('f3'), f4 = T('f4'), f5 = T('f5'), b = wx('f2', 'bigas'), l = wx('f2', 'lata'), p = wx('f2', 'limang'), bw = wx('f3', 'buwis'), ut = wx('f3', 'utang'), tl = wx('f4', 'tatlong'), bl = wx('f5', 'balota');
  if (t < f2 - .1) { camK(t, [[f1, 560, 1050, .95], [f2, 620, 1100, 1.02]]); daySky(); brgyHall(560, 1300, t); for (let i = 0; i < 6; i++) { const x = 640 + i * 110, y = 1380 + i * 80; ikaw(x, y, 420 + i * 40, IPOSE.hold, { expr: 'tired', shirt: SHIRTS[i % 6], dir: -1 }); } L(300, 200, 1800, '255,240,210', 1, .05); lightPass('#c0b098'); bigNum(2, t, f1, 'AYUDA BAGO ELEKSYON'); return; }
  cam(540, 960, lerp(1.0, 1.06, seg(t, f2, f5 + 3)), 0, 0, t); g.fillStyle = rg(540, 800, 100, 1300, ['#4a3e34', '#1a1612']); g.fillRect(-500, -500, 2100, 3000); grain(-500, -500, 2100, 3000, 1500, 'rgba(0,0,0,A)', 0, 5);
  if (t < f3 - .1) { ayuda2(540, 1300, 1.35, t, { rice: sm(t, b - .3, b + .1), can: sm(t, l - .3, l + .1) }); if (t > p - .2) bill500(540, 520, 1.3 * back(seg(t, p - .1, p + .2), 2), 0, { rot: -.06 }); }
  else if (t < f4 - .1) { bill500(540, 780, 2.1, sm(t, bw - .35, bw + .15), { rot: -.04 }); if (t > ut - .2) { const k = back(seg(t, ut - .1, ut + .3), 2); g.save(); g.globalAlpha = clamp(k); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, x = 540 + Math.cos(a) * 430 * k, y = 780 + Math.sin(a) * 230 * k; ell(x, y, 30, 18); g.strokeStyle = INKC; g.lineWidth = 14; g.stroke(); g.strokeStyle = '#9a9a96'; g.lineWidth = 8; g.stroke(); } g.restore(); } }
  else if (t < f5 - .1) calendar2(540, 820, 1.3, sm(t, tl - .3, E('f4') + .2));
  else { ballot2(540, 1400, 1.5, t); const dr = sm(t, bl - .6, bl); g.save(); g.translate(540, lerp(420, 860, dr)); g.globalAlpha = 1 - sm(t, bl, bl + .15); g.rotate(-.08); rr(-140, -90, 280, 180, 6); fs('#f4f0e0', 4, INKC); for (let k = 0; k < 4; k++) { rr(-110, -60 + k * 34, 22, 22, 3); fs('#ffffff', 2, INKC); line([[-70, -50 + k * 34], [100, -50 + k * 34]], 3, 'rgba(60,60,80,.5)'); } line([[-106, -56], [-98, -44], [-86, -66]], 4, '#1a1a8a'); g.restore(); }
  L(540, 600, 1100, '255,220,180', .95, .06); lightPass('#6a5a4a'); if (t > ut - .1 && t < f4 - .1) card('UTANG NA LOOB', t, ut, 300, '#ff4a5a', 90); };
// ---------------- 9. #1: kept down ----------------
S.one = (t, u) => { const g1 = T('g1'), g2 = T('g2'), g3 = T('g3'), g4 = T('g4'), g5 = T('g5'), um = wx('g4', 'umasenso'), sl = wx('g4', 'sila'), bt = wx('g5', 'boto');
  if (t < g2 - .1) { cam(540, 980, lerp(1.0, 1.1, seg(t, g1, g2)), 0, 0, t); g.fillStyle = rg(540, 900, 50, 1100, ['#1a1218', '#050304']); g.fillRect(-500, -500, 2100, 3000); lockBox(540, 1000, 1.25, sm(t, g1 + .3, g1 + 1.2), t); L(540, 700, 700, '255,170,160', .6, .05); lightPass('#3a2a32'); bigNum(1, t, g1 + .5, 'ANG PINAKAMADILIM', '#ff4a5a'); return; }
  if (t < g3 - .1) { camK(t, [[g2, 470, 1000, 1.1], [g3, 520, 1080, 1.0]]); street2(t, { noTrike: 1 }); tarp2(410, 860, 560, 230, t, { fade: 1 }); flood2(t, 1, 1262); ikaw(800, 1760, 640, IPOSE.lookup, { expr: 'tired', shirt: SHIRTS[0] }); lightPass('#6e6078'); return; }
  const C = camK(t, [[g3, 520, 820, .95], [g3 + 1.2, 520, 960, .95], [g4, 520, 960, .95], [sl, 520, 880, .95], [g5 - .1, 520, 880, .95], [g5 + .3, 520, 960, .95], [E('g5') + 1, 520, 950, 1.0]]);
  well(t); const climbing = t > um - .2 && t < g5 - .1, up = climbing ? sm(t, um - .2, sl + .3) : 0;
  if (climbing) ikaw(540, lerp(1520, 760, up), 520, IPOSE.climb, { back: 1, shirt: SHIRTS[0] }); else ikaw(540, 1520, 520, IPOSE.reach, { expr: 'worried', shirt: SHIRTS[0] });
  const shrink = climbing ? 1 - .55 * sm(t, sl - .2, sl + .6) : 1; g.save(); g.translate(170, 700); g.scale(shrink, shrink); g.globalAlpha = .4 + .6 * shrink; trapoFull(0, 0, 560, t > g5 ? TPOSE.thumb : TPOSE.stand, { expr: t > g5 ? 'grin' : 'cold' }); g.restore();
  if (t > g5 - .1) { const dn = sm(t, g5, bt - .2), by = lerp(760, 1180, dn) + Math.sin(t * 2) * 8; line([[170 + .23 * 560, 700 - .78 * 560], [520, by - 150]], 4, '#d8c8a0'); g.save(); g.translate(520, by); g.scale(.4, .4); ayuda2(0, 0, 1, t); g.restore(); }
  L(540, 900, 900, '255,220,170', .7, .05); lightPass('#4e3e4e'); if (t > bt - .1) card('SIGURADO ANG BOTO MO', t, bt, 300, '#ff4a5a', 80); };
// ---------------- 10. the board and the ask ----------------
S.end = (t, u) => { const z1 = T('z1'), z2 = T('z2'); cam(540, 960, lerp(1.0, 1.05, seg(t, z1, E('z2') + 1)), 0, 0, t); daySky(); g.fillStyle = lg(0, 0, 0, 1920, ['rgba(40,30,20,.5)', 'rgba(20,14,10,.7)']); g.fillRect(-500, -500, 2100, 3000);
  rr(-200, 150, 1480, 1300, 0); fs(lg(0, 150, 0, 1450, ['#e0d8c0', '#b8ac90']), 5, INKC); board(470, 860, t, ['MUKHA SA LAHAT', 'PROYEKTO, PANGALAN NIYA', 'ANG JINGLE', 'PA-LIGA, PA-CONCERT', 'TAKOT', 'AYUDA BAGO ELEKSYON', 'UMAASA KA'], z1 + .3);
  L(540, 500, 1500, '255,230,200', .9, .05); lightPass('#8a7a68'); if (t > z2) { reset(); g.fillStyle = `rgba(0,0,0,${.55 * sm(t, z2, z2 + .4)})`; g.fillRect(0, 0, W, H); card('ILANG TRICK ANG NAKITA MO?', t, z2, 640, '#ffd040', 76); const k = pop(t, z2 + .6); if (k > 0) { g.save(); g.translate(470, 860); g.scale(k, k); rr(-220, -60, 440, 120, 60); g.fillStyle = 'rgba(255,255,255,.95)'; g.fill(); text('💬  "#_"', 0, 4, 54, '#222', 'Anton'); g.restore(); } } };
