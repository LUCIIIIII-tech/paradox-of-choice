
// ================= scenes: 7 multo moments, 3 AM; one slow move per scene, a cut only when the number changes =================
const S = {};
let CAPY = 1330;
const SCN = { h1: 'open', h2: 'open', a1: 'seven', a2: 'seven', b1: 'six', b2: 'six', b3: 'six', c1: 'five', c2: 'five', c3: 'five', d1: 'four', d2: 'four', d3: 'four', d4: 'tease', e1: 'three', e2: 'three', e3: 'three', f1: 'two', f2: 'two', f3: 'two', f4: 'two', g1: 'one', g2: 'one', g3: 'one', g4: 'one', z1: 'end', z2: 'end' };
const NIGHT = '#3a4062', DEEP = '#262a44';
function camK(t, K, shake = 0) { let i = 0; while (i < K.length - 1 && t > K[i + 1][0]) i++; const a = K[i], b = K[Math.min(K.length - 1, i + 1)], u = b[0] > a[0] ? ss(clamp((t - a[0]) / (b[0] - a[0]))) : 1; cam(lerp(a[1], b[1], u), lerp(a[2], b[2], u), lerp(a[3], b[3], u), 0, shake, t); return [lerp(a[1], b[1], u), lerp(a[2], b[2], u), lerp(a[3], b[3], u)]; }
function nightTint(a) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(50,60,120,${a})`; g.fillRect(-1000, -1000, 6000, 4000); g.restore(); }
function bigMoon(x, y, r) { g.save(); g.globalCompositeOperation = 'screen'; glow(x, y, r * 5, '190,210,255', .5); g.restore(); circ(x, y, r, '#eef2fa'); for (let i = 0; i < 6; i++) { ell(x - r * .4 + hash(i) * r * .8, y - r * .4 + hash(i * 3) * r * .8, r * .12, r * .1); g.fillStyle = 'rgba(160,170,190,.4)'; g.fill(); } }
function phoneLight(x, y, t) { g.save(); g.translate(x, y); rr(-14, -24, 28, 48, 5); fs('#141418', 2, INKC); rr(-11, -20, 22, 40, 3); g.fillStyle = '#cfe2ff'; g.fill(); g.restore(); L(x, y - 60, 520, '190,215,255', .95, .25); }
function soundCurl(x0, y0, x1, y1, t, k, seed) { if (k <= 0) return; g.save(); g.globalAlpha = k; g.strokeStyle = 'rgba(220,230,255,.75)'; g.lineWidth = 3; for (let j = 0; j < 3; j++) { const p = (t * .5 + j / 3 + seed) % 1; g.beginPath(); for (let i = 0; i <= 30; i++) { const u = i / 30 * p, x = lerp(x0, x1, u), y = lerp(y0, y1, u) + Math.sin(u * 18 + t * 4 + seed) * 18 * (1 - u); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } g.restore(); }
function outletFace(x, y, s, k) { g.save(); g.translate(x, y); g.scale(s, s); rr(-60, -90, 120, 180, 10); fs('#e8e2d2', 4, INKC); for (const sd of [-1, 1]) { rr(sd * 22 - 6, -48, 12, 30, 3); g.fillStyle = '#1a1814'; g.fill(); } ell(0, 40, 14, 18); g.fillStyle = '#1a1814'; g.fill(); if (k > 0) { g.globalAlpha = k; for (const sd of [-1, 1]) curve([sd * 34, -70], [sd * 22, -78], [sd * 8, -68], 4, '#3a2a1a'); } g.restore(); }
// ---------------- 1. the house at 3 AM ----------------
S.open = (t, u) => { const pl = wx('h2', 'paliwanag'); camK(t, [[0, 430, 900, 1.0], [E('h2') + .5, 450, 840, 1.32]]); street2(t, { noTrike: 1 }); nightTint(.9); nightTint(.5); bigMoon(880, 160, 46);
  rr(370, 740, 200, 170, 4); fs(lg(0, 740, 0, 910, ['#ffd890', '#e8a050']), 5, INKC); L(470, 820, 380, '255,200,120', .9, .25); for (let k = 0; k < 4; k++) line([[370 + k * 50, 740], [370 + k * 50, 910]], 3, '#1a1a1a');
  const ps = seg(t, pl - .4, pl + 1.2); if (ps > 0 && ps < 1) { g.save(); rr(370, 740, 200, 170, 4); g.clip(); shade(lerp(340, 620, ps), 960, 260, t, { eyes: 0 }); g.restore(); }
  lightPass(DEEP); card('7 MULTO MOMENTS', t, -1, 300, '#e8eef8', 96); };
// ---------------- 2. #7: someone calls your name ----------------
S.seven = (t, u) => { const a1 = T('a1'), pg = wx('a1', 'pangalan'), a2 = T('a2'), bs = wx('a2', 'boses');
  const C = camK(t, [[a1, 300, 1080, 1.1], [pg, 300, 1060, 1.2], [a2, 300, 1060, 1.2], [a2 + 1.5, 600, 1040, 1.0], [E('a2') + 1, 680, 1000, 1.05]]); sala(t, { refOpen: t > a2 });
  ikaw(210, 1760, 780, IPOSE.hold, { expr: t > pg ? 'worried' : 'tired', look: t > pg ? [1, 0] : [0, .3], tilt: t > pg ? .1 : 0 }); phoneLight(210, 1760 - .55 * 780, t);
  const k = sm(t, a2 + .6, bs); soundCurl(980, 1000, 640, 700, t, k, 0); soundCurl(620, 960, 640, 700, t, k, .3); soundCurl(1000, 1460, 640, 700, t, k, .6);
  if (t > bs - .2) { g.save(); g.globalAlpha = sm(t, bs - .2, bs + .4) * .9; g.strokeStyle = 'rgba(230,236,255,.85)'; g.lineWidth = 5; g.beginPath(); g.ellipse(640, 700, 70, 30 + 10 * Math.sin(t * 9), 0, 0, TAU); g.stroke(); curve([570, 690], [640, 640], [710, 690], 4, 'rgba(230,236,255,.85)'); g.restore(); }
  lightPass(NIGHT); bigNum(7, t, a1, 'MAY TUMAWAG SA PANGALAN MO'); };
// ---------------- 3. #6: something standing in the corner ----------------
S.six = (t, u) => { const b1 = T('b1'), il = wx('b2', 'ilaw'), b3 = T('b3'), pr = wx('b3', 'pareidolia'), on = t > il - .05 && t < b3 - .1;
  const C = camK(t, [[b1, 200, 1060, 1.15], [il - .05, 210, 1020, 1.45], [il, 220, 1000, 1.2], [b3 - .1, 260, 1000, 1.15], [b3 + .5, 760, 1100, 1.6], [E('b3') + 1, 760, 1100, 1.7]]); bedroom(t, { fanOn: 1 });
  if (!on && t < b3) { for (const sd of [-1, 1]) { ell(130 + sd * 14, 1440 - .95 * 790 + 4, 4, 3); g.fillStyle = 'rgba(230,240,255,.95)'; g.fill(); glow(130 + sd * 14, 1440 - .95 * 790 + 4, 22, '200,220,255', .5); } }
  outletFace(760, 1100, 1, sm(t, pr - .6, pr)); for (let i = 0; i < 3; i++) { if (t < pr) break; ell(860 + i * 60, 980 - (i % 2) * 40, 26, 18); g.fillStyle = 'rgba(60,46,30,.35)'; g.fill(); }
  if (on) { reset(); g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgba(255,230,180,.28)'; g.fillRect(0, 0, W, H); reset(); }
  lightPass(on ? '#c8b8a0' : NIGHT); bigNum(6, t, b1, 'MAY NAKATAYO SA SULOK'); if (t > pr - .1) card('PAREIDOLIA', t, pr, 300, '#e8eef8', 96); };
// ---------------- 4. #5: someone behind you ----------------
S.five = (t, u) => { const c1 = T('c1'), c2 = T('c2'), c3 = T('c3'), turned = t > c2 - .05 && t < c3;
  camK(t, [[c1, 540, 1100, 1.05], [c2, 540, 1080, 1.15], [c3, 540, 1080, 1.1], [E('c3') + 1, 540, 1060, 1.2]]); frontDoor(t, 0); nightTint(.4);
  shade(560, 1380, 1000, t, { alpha: turned ? 0 : (t > c3 ? .25 + .1 * Math.sin(t * 3) : .7), eyes: t > c3 ? .5 : 1 });
  ikaw(540, 1900, 860, IPOSE.stand, { back: turned ? 1 : 0, expr: 'worried', look: [0, 0] }); L(540, 1400, 700, '170,190,240', .6, .05);
  lightPass(DEEP); bigNum(5, t, c1, 'MAY NAKATINGIN SA LIKOD MO'); };
// ---------------- 5. #4: the dog howls ----------------
S.four = (t, u) => { const d1 = T('d1'), d2 = T('d2'), d3 = T('d3'), ak = wx('d3', 'kaya');
  camK(t, [[d1, 1250, 1100, 1.0], [d2, 1250, 1060, 1.02], [d3 + 1.5, 1300, 1060, 1.02], [ak + .3, 2300, 1120, 1.08], [E('d3') + 1.5, 2380, 1120, 1.14]]); street2(t, { noTrike: 1 }); nightTint(.9); nightTint(.5); bigMoon(1500, 160, 50);
  askal(1250, 1640, .95, t, 1); rr(1735, 760, 150, 150, 4); fs(lg(0, 760, 0, 910, ['#ffd890', '#d8904a']), 4, INKC); L(1810, 830, 300, '255,200,120', .8, .2); if (t > d2 - .2) { g.save(); rr(1735, 760, 150, 150, 4); g.clip(); g.fillStyle = '#0a0808'; ell(1810, 820, 34, 40); g.fill(); g.beginPath(); g.moveTo(1750, 910); g.quadraticCurveTo(1760, 850, 1810, 852); g.quadraticCurveTo(1860, 850, 1870, 910); g.closePath(); g.fill(); g.restore(); }
  shade(2450, 1520, 900, t, { alpha: .55 * sm(t, ak - .6, ak + .4), eyes: 1 }); lightPass(DEEP); bigNum(4, t, d1, 'UMALULONG ANG ASO'); };
// ---------------- 6. the tease ----------------
S.tease = (t, u) => { camK(t, [[T('d4'), 540, 1000, 1.0], [E('d4') + .5, 540, 960, 1.18]], Math.sin(t * 30) * .3); frontDoor(t, 0); nightTint(.45); L(540, 760, 700, '170,190,240', .6, .05); lightPass('#2e3048'); card('ANG NUMBER 1…', t, wx('d4', 'maipaliwanag') - .3, 300, '#e8eef8', 84); };
// ---------------- 7. #3: bangungot ----------------
S.three = (t, u) => { const e1 = T('e1'), e2 = T('e2'), pn = wx('e2', 'paanan'), e3 = T('e3'), bg = wx('e3', 'bangungot');
  camK(t, [[e1, 540, 1000, 1.0], [e2, 540, 980, 1.08], [e3, 540, 960, 1.15], [E('e3') + 1, 540, 940, 1.25]]); g.fillStyle = lg(0, 0, 0, 1920, ['#1a1c2a', '#0c0c14']); g.fillRect(-500, -500, 2100, 3000); tileFloor(-500, -500, 1600, 2600, '#3a3a40', '160,160,170', 3);
  bedTop(540, 1060, t, { expr: 'worried' }); const k = sm(t, e2 - .3, e2 + .6); if (k > 0) { g.save(); g.globalAlpha = k * .85; g.filter = 'blur(6px)'; ell(540, 860, 220, 160); g.fillStyle = '#040408'; g.fill(); g.filter = 'none'; for (const sd of [-1, 1]) { line([[540 + sd * 120, 820], [540 + sd * 70, 900], [540 + sd * 40, 940]], 20, '#050509'); for (let f = 0; f < 4; f++) line([[540 + sd * 40, 940], [540 + sd * (30 - f * 8), 980]], 5, '#050509'); } g.restore(); }
  shade(540, 1980, 900, t, { alpha: sm(t, pn - .3, pn + .5) * .85 }); L(540, 600, 700, '160,180,240', .7, .05); lightPass(DEEP); bigNum(3, t, e1, 'HINDI KA MAKAGALAW'); if (t > bg - .1) card('BANGUNGOT', t, bg, 300, '#e8eef8', 96); };
// ---------------- 8. #2: three knocks at 3:00 ----------------
S.two = (t, u) => { const f1 = T('f1'), kt = wx('f1', 'katok'), f2 = T('f2'), f3 = T('f3'), f4 = T('f4'), op = sm(t, f2 + .2, f2 + .9) * (1 - sm(t, f4 + .3, f4 + 1.2)), kn = [kt, kt + .45, kt + .9].some(k_ => t > k_ && t < k_ + .18) ? 1 : 0;
  camK(t, [[f1, 540, 1040, 1.0], [f2, 540, 1000, 1.12], [f3, 540, 1000, 1.12], [f4, 520, 1040, 1.0], [E('f4') + 1, 520, 1060, .95]], kn ? 6 : 0); frontDoor(t, op, { knock: kn }); nightTint(.45);
  if (t > f3 - .2 && t < f4) { const c = sm(t, f3 - .2, f3 + .6); g.save(); g.globalAlpha = c; for (let i = 0; i < 9; i++) { const x = 300 + hash(i * 3.1) * 500, y = 380 + hash(i * 5.3) * 900; line([[x - 14, y], [x + 14, y]], 3, 'rgba(200,220,255,.8)'); line([[x, y - 14], [x, y + 14]], 3, 'rgba(200,220,255,.8)'); } g.restore(); }
  if (t > f2 - .2) ikaw(lerp(760, 900, sm(t, f4, E('f4'))), 1920, 820, IPOSE.stand, { back: t < f4 ? 1 : 0, expr: 'worried' }); L(540, 900, 800, '170,190,240', .55, .05); lightPass(DEEP); bigNum(2, t, f1, 'TATLONG KATOK, 3:00'); };
// ---------------- 9. #1: someone answers ----------------
S.one = (t, u) => { const g1 = T('g1'), g2 = T('g2'), g3 = T('g3'), sg = wx('g3', 'sumagot'), g4 = T('g4'), off = sm(t, E('g4') - .4, E('g4') + .3), fl = t > sg && t < sg + 1.2 && Math.sin(t * 40) > .3 ? .5 : 1;
  camK(t, [[g1, 300, 1060, 1.0], [g2, 300, 1040, 1.12], [sg, 240, 1000, 1.3], [E('g4') + 1, 220, 980, 1.38]]); bedroom(t, { noChair: 1, fanOn: 0 }); nightTint(.65);
  ikaw(560, 1840, 820, IPOSE.hold, { expr: 'worried', look: [-1, 0] }); if (off < 1) phoneLight(560, 1840 - .55 * 820, t);
  paleFace(140, 950, 150, sm(t, sg - .2, sg + .6), t); g.globalAlpha = 1; lightPass(DEEP); if (fl < 1 || off > 0) { reset(); g.fillStyle = `rgba(0,0,0,${Math.max(1 - fl, off * .92)})`; g.fillRect(0, 0, W, H); } bigNum(1, t, g1, '', '#ff4a5a'); };
// ---------------- 10. the ask ----------------
S.end = (t, u) => { const z1 = T('z1'), z2 = T('z2'); cam(220, 980, 1.38, 0, 0, t); bedroom(t, { noChair: 1, fanOn: 0 }); nightTint(.75); paleFace(140, 950, 150, .35 + .15 * Math.sin(t * 2), t); lightPass('#14141e');
  reset(); g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(0, 0, W, H); card('ILAN SA 7 ANG NARANASAN MO?', t, z1, 560, '#e8eef8', 76); const k = pop(t, z1 + .7); if (k > 0) { g.save(); g.translate(470, 780); g.scale(k, k); rr(-220, -60, 440, 120, 60); g.fillStyle = 'rgba(255,255,255,.95)'; g.fill(); text('💬  ' + (1 + Math.floor(Math.max(0, t - z1 - .7) * 2.5) % 7) + ' / 7', 0, 4, 58, '#222', 'Anton'); g.restore(); } if (t > z2) card('ANO ANG SINABI NIYA?', t, z2 + .5, 1000, '#ff6a7a', 64); };
