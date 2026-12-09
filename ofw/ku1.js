// ================= kuryente art: the rainy-night sala, the wet extension cord, the current, the breaker, the steps. Built on sn1.js (snP, snR, snT, snA, snHand, snPhone). =================
Object.assign(SNC, {
  liza: { real: true, fem: true, outfit: 'tee', top: '#e8607a', hairStyle: 'long', hair: '#2b211c', pants: '#3a4a6a', legs: 'long', sleeve: 'short', feet: 'tsinelas', shoes: '#f1c84a', skinTone: 'kayumanggi' },
  paolo: { real: true, outfit: 'tee', top: '#3a8ad0', hairStyle: 'short', hair: '#1e1714', pants: '#2a2a30', legs: 'long', sleeve: 'short', feet: 'tsinelas', shoes: '#2b2b30', skinTone: 'kayumanggi' },
  tess: { real: true, fem: true, outfit: 'apron', top: '#8a5aa8', hairStyle: 'bun', hair: '#2b211c', wrinkles: true, pants: '#3a3842', legs: 'long', sleeve: 'short', feet: 'tsinelas', shoes: '#4f9a8a', skinTone: 'kayumanggi' },
});
const KUB = '120,190,255';   // the colour of the current

// ---- an electric arc: a jagged glowing line from a to b, re-drawn every frame ----
function kuArc(x1, y1, x2, y2, t, seed = 0, w = 6, jag = 34) { const n = 9, pts = [], f = Math.floor(t * 24);
  for (let i = 0; i <= n; i++) { const u = i / n, e = i && i < n ? (snH(seed * 31 + i * 7 + f) - .5) * 2 * jag : 0, nx = -(y2 - y1), ny = x2 - x1, l = Math.hypot(nx, ny) || 1; pts.push([lerp(x1, x2, u) + nx / l * e, lerp(y1, y2, u) + ny / l * e]); }
  g.save(); g.shadowColor = `rgb(${KUB})`; g.shadowBlur = 28; line(pts, w * 2.4, `rgba(${KUB},.45)`); line(pts, w, '#eaf6ff'); g.restore(); }
// a little burst of sparks at a point
function kuSpark(x, y, t, n = 8, r = 60) { const f = Math.floor(t * 30); g.save(); g.shadowColor = '#ffe9a0'; g.shadowBlur = 20;
  for (let i = 0; i < n; i++) { const a = snH(i + f * 13) * Math.PI * 2, d = r * (.4 + snH(i + f * 7)); line([[x, y], [x + Math.cos(a) * d, y + Math.sin(a) * d]], 4, i % 2 ? '#fff6c8' : '#ffd040'); } circ(x, y, 16, '#fff'); g.restore(); }
// current running along a path: bright dashes moving
function kuFlow(pts, t, w = 14, a = 1) { g.save(); g.globalAlpha = a; g.shadowColor = `rgb(${KUB})`; g.shadowBlur = 30; line(pts, w * 2, `rgba(${KUB},.3)`); g.setLineDash([30, 40]); g.lineDashOffset = -t * 600; line(pts, w, '#eaf6ff'); g.setLineDash([]); g.restore(); }

// ---- the sala on a rainy night, side view: the window with rain, a wall outlet, the taped extension cord to a power strip on a low bench, the electric fan, a puddle by the window ----
// o.liza / o.paolo: { x, s, expr, walk, L, R, shake }; o.shock (0..1) = Liza stuck on the current; o.both = Paolo stuck too; o.broom (0..1) = Paolo pushes the strip away with a walis; o.dark = power cut
const KULX = 620, KUFY = 1660;
function kuRoom(t, o = {}) { bgc('#141a2a'); const fl = o.dark ? 0 : 1;
  snR(-400, -300, 1900, 1650, '#4a5a7a', 0); for (let k = 0; k < 14; k++) line([[-400 + k * 140, -300], [-400 + k * 140, 1340]], 2, 'rgba(0,0,0,.06)');
  snR(-400, 1330, 1900, 26, '#2a2420', 0); g.fillStyle = lg(0, 1350, 0, 2300, ['#6a6258', '#2e2a26']); g.fillRect(-400, 1350, 1900, 1000);
  for (let r = 0; r < 6; r++) line([[-400, 1400 + r * r * 22], [1500, 1400 + r * r * 22]], 3, 'rgba(0,0,0,.16)');
  // the window with rain; lightning now and then
  const lt = (Math.sin(t * 1.3) > .985 || (t % 7) < .08) ? 1 : 0;
  snR(700, 300, 380, 460, '#0c1430', 8, 6); g.save(); rr(700, 300, 380, 460, 6); g.clip(); g.fillStyle = lt ? '#8a9ad0' : '#141e44'; g.fillRect(700, 300, 380, 460);
  for (let i = 0; i < 40; i++) { const x = 700 + snH(i) * 380, y = 300 + ((snH(i + 9) * 460 + t * 900) % 460); line([[x, y], [x - 8, y + 40]], 2, 'rgba(200,220,255,.5)'); } g.restore();
  line([[890, 300], [890, 760]], 7, '#22222c'); line([[700, 530], [1080, 530]], 7, '#22222c'); snR(690, 760, 400, 24, '#8a8478', 5);
  snP([[660, 270], [720, 270], [710, 800], [665, 810]], '#3a6a5a', 5); line([[620, 268], [1120, 268]], 8, '#5a4a3a');
  // rain leaking in under the window: drips and the puddle on the floor
  for (let i = 0; i < 4; i++) { const q = (t * 1.2 + i / 4) % 1; circ(800 + i * 60, lerp(790, 1560, q), 6, 'rgba(160,200,255,.7)'); }
  ell(760, 1620, 330, 44); g.fillStyle = 'rgba(120,170,230,.35)'; g.fill(); ell(740, 1612, 230, 22); g.fillStyle = 'rgba(220,240,255,.25)'; g.fill();
  // a family photo and the wall clock; the outlet low on the wall
  snR(60, 420, 220, 160, '#e9e4da', 6, 4); snR(76, 436, 188, 128, '#7a8aa8', 0, 2); circ(450, 400, 64, '#f4f1ea'); g.strokeStyle = SNK; g.lineWidth = 6; g.stroke(); line([[450, 400], [450, 360]], 7, SNK); line([[450, 400], [480, 410]], 5, SNK);
  snR(1180, 1180, 70, 100, '#efece4', 5, 8); circ(1205, 1215, 6, SNK); circ(1225, 1215, 6, SNK); circ(1205, 1250, 6, SNK); circ(1225, 1250, 6, SNK);
  // the taped extension cord from the outlet, along the floor, up to the strip on the bench
  line([[1215, 1230], [1260, 1300], [1250, 1640], [960, 1650], [880, 1420], [860, 1360]], 9, '#e9e4da'); for (const [x, y] of [[1252, 1460], [1100, 1646]]) snR(x - 22, y - 12, 44, 24, '#1a1a1e', 3, 4);
  // the low bench with the power strip, the fan plugged in
  snR(680, 1340, 300, 34, '#8a5a3a', 6, 6); snR(700, 1374, 24, 290, '#6a4428', 5); snR(936, 1374, 24, 290, '#6a4428', 5);
  if (!o.noStrip) { const bx = (o.broom ? -1 : 0) * 0, sp = ss(clamp(o.broom || 0)); g.save(); g.translate(sp * 160, sp * 290); g.rotate(sp * .6); snR(700, 1300, 240, 46, '#efece4', 5, 10); for (let k = 0; k < 3; k++) snR(730 + k * 70, 1312, 34, 22, '#2a2a30', 2, 6); g.restore(); }
  line([[900, 1320], [1010, 1330], [1060, 1600]], 7, '#2a2a30'); // the fan's cord
  line([[1060, 1640], [1060, 1250]], 14, '#c9ccd4'); snR(1000, 1630, 120, 26, '#9aa0ae', 4, 10); circ(1060, 1180, 105, '#d9e4ee'); g.strokeStyle = SNK; g.lineWidth = 6; g.stroke();
  for (let k = 0; k < 3; k++) { const a = (o.dark ? 3 : t * 18) + k * 2.1; snP([[1060, 1180], [1060 + Math.cos(a) * 90, 1180 + Math.sin(a) * 90], [1060 + Math.cos(a + .6) * 90, 1180 + Math.sin(a + .6) * 90]], 'rgba(120,170,210,.6)', 0); } circ(1060, 1180, 20, '#7a8aa0');
  // a sofa edge on the far left
  snR(-420, 1260, 360, 120, '#8a3a4a', 7, 30); snR(-420, 1370, 360, 300, '#6a2a36', 6, 10);
  if (o.broom !== undefined && o.paolo) { const p = o.paolo, s = p.s || 1.1, hx = p.x + 330 * s, hy = KUFY - 545 * s, e = ss(clamp(o.broom)); // the walis: his hand to the strip
    const tx = lerp(760, 900, e), ty = lerp(1310, 1380, e); line([[hx - 60, hy - 60], [tx, ty]], 14, '#c9a46a'); snP([[tx - 10, ty - 10], [tx + 40, ty - 30], [tx + 120, ty + 60], [tx + 40, ty + 90]], '#d9b25a', 5); }
  // the people
  const sh = o.shock ? (snH(Math.floor(t * 40)) - .5) * 10 * o.shock : 0;
  if (o.paolo) { const p = o.paolo, s = p.s || 1.1, j = o.both ? (snH(Math.floor(t * 40) + 5) - .5) * 10 : 0; snA('paolo', p.x + j, KUFY, s, t, { expr: p.expr || 'shock', walk: p.walk, L: p.L || 'hang', R: p.R || 'hang' }, { bob: 0 }); }
  if (o.liza !== false) { const p = o.liza || {}, s = p.s || 1.1; snA('liza', (p.x ?? KULX) + sh, KUFY, s, t, { expr: p.expr || (o.shock ? 'shock' : 'smile'), L: p.L || 'hang', R: p.R || 'hang' }, { bob: 0 }); }
  // the current: from the strip into her hand, through her body to her feet in the wet floor; and on into Paolo's hand if he grabbed her
  if (o.shock && !o.dark) { const s = (o.liza && o.liza.s) || 1.1, lx = (o.liza && o.liza.x) ?? KULX, hx = lx + 92 * s, hy = KUFY - 318 * s;
    kuArc(760, 1310, hx, hy, t, 1, 7, 26); kuArc(hx, hy, lx + 30, KUFY - 560 * s, t, 2, 5, 30); kuArc(lx + 30, KUFY - 560 * s, lx - 20, KUFY - 20, t, 3, 5, 40); kuSpark(760, 1310, t, 8, 50);
    if (o.both && o.paolo) { const p = o.paolo, ps = p.s || 1.1, gx = p.x + 330 * ps, gy = KUFY - 545 * ps; kuArc(lx - 70 * s, KUFY - 520 * s, gx, gy, t, 4, 7, 24); kuArc(gx, gy, p.x, KUFY - 560 * ps, t, 5, 5, 30); kuArc(p.x, KUFY - 560 * ps, p.x + 10, KUFY - 20, t, 6, 5, 40); L(p.x, KUFY - 400, 600, KUB, 1, .35); }
    L(lx, KUFY - 400, 700, KUB, 1, .4); }
  L(890, 520, 700, '150,180,255', .9, lt ? .6 : .25); if (!o.dark) L(450, 200, 900, '255,220,170', .8, .3); }

// ---- the plug going in: a wet hand pushes the plug into the strip; drops of water; the taped cord ----
function kuPlug(t, k, o = {}) { bgc('#1a1e2e'); snR(-400, -300, 1900, 2600, '#3a4660', 0); g.fillStyle = lg(0, 1100, 0, 1900, ['#5a5248', '#2a2622']); g.fillRect(-400, 1100, 1900, 1200);
  // the strip, big
  snR(80, 1100, 900, 190, '#efece4', 7, 26); for (let i = 0; i < 4; i++) { snR(150 + i * 200, 1140, 120, 90, '#2a2a30', 3, 18); circ(190 + i * 200, 1180, 9, '#efece4'); circ(230 + i * 200, 1180, 9, '#efece4'); } snR(860, 1150, 70, 70, '#c9302c', 5, 12);
  line([[80, 1200], [-100, 1260], [-300, 1240]], 18, '#e9e4da'); snR(-90, 1230, 70, 46, '#1a1a1e', 3, 6);   // the cord with tape
  if (o.fray) { g.save(); line([[-30, 1256], [-10, 1250]], 10, '#d9a04a'); g.restore(); }
  // the plug and the wet hand
  const e = ss(clamp(k)), py = lerp(760, 1080, e), px = 590; line([[px, py - 60], [px + 160, py - 400], [px + 260, py - 900]], 18, '#2a2a30');
  snR(px - 60, py - 70, 120, 110, '#2a2a30', 6, 14); line([[px - 20, py + 40], [px - 20, py + 80 * (1 - e) + 50]], 8, '#d9c06a'); line([[px + 20, py + 40], [px + 20, py + 80 * (1 - e) + 50]], 8, '#d9c06a');
  snHand(px + 10, py - 250, 1.25, Math.PI - .15, '#a8714a', '#6e4129');
  for (let i = 0; i < 6; i++) { const q = (t * 1.6 + i / 6) % 1; circ(px - 40 + snH(i) * 160, lerp(py - 220, py + 180, q), 9 - q * 4, 'rgba(170,210,255,.85)'); }   // dripping water
  for (let i = 0; i < 7; i++) circ(px - 30 + snH(i + 3) * 150, py - 260 + snH(i + 5) * 220, 7, 'rgba(210,235,255,.9)');
  if (o.spark && e > .98) { kuSpark(px, 1110, t, 12, 120); L(px, 1110, 700, KUB, 1, .5); }
  L(540, 600, 900, '255,220,170', .8, .25); }

// ---- the frayed wire, x-ray: the insulation split, the copper bare, the current pouring out into a hand ----
function kuWire(t, k) { bgc('#06122a'); g.strokeStyle = 'rgba(80,160,255,.12)'; g.lineWidth = 2; g.beginPath(); for (let x = -400; x < 1500; x += 60) { g.moveTo(x, -400); g.lineTo(x, 2400); } for (let y = -400; y < 2400; y += 60) { g.moveTo(-400, y); g.lineTo(1500, y); } g.stroke();
  const A = [-300, 1500], B = [1400, 500]; line([A, B], 110, '#1c2440'); line([A, B], 90, '#e9e4da'); const mx = 540, my = 1000;
  g.save(); g.translate(mx, my); g.rotate(Math.atan2(B[1] - A[1], B[0] - A[0])); snR(-120, -50, 240, 100, '#06122a', 0); for (let i = 0; i < 9; i++) line([[-130, -30 + i * 7], [130, -30 + i * 7 + Math.sin(i) * 8]], 5, '#e3a04a');
  snP([[-130, -48], [-150, -70], [-110, -52]], '#e9e4da', 3); snP([[130, 48], [150, 72], [110, 52]], '#e9e4da', 3); g.restore();
  kuFlow([A, B], t, 16, .9); if (k > 0) { kuArc(mx, my, 780, 1300, t, 9, 9, 40); kuArc(mx, my, 700, 1380, t, 10, 6, 50); kuSpark(mx, my, t, 10, 90); }
  // the hand (x-ray bones) catching the current
  g.save(); g.globalAlpha = .9; snHand(820, 1460, 1.4, -.5, 'rgba(120,180,255,.35)', '#2a4a8a'); g.restore(); for (let i = 0; i < 4; i++) line([[760 + i * 30, 1300], [800 + i * 34, 1480]], 6, 'rgba(230,245,255,.8)');
  snT('SIRANG WIRE', 300, 640, 64, '#ffd040'); line([[360, 690], [500, 950]], 6, '#ffd040'); }

// ---- the fingers clamped on the cord, shaking, sparks: she cannot let go ----
function kuClamp(t) { bgc('#101428'); snR(-400, -300, 1900, 2600, '#2a3048', 0); const j = (snH(Math.floor(t * 40)) - .5) * 14;
  line([[-300, 1150], [1400, 950]], 70, '#e9e4da'); g.save(); g.translate(540 + j, 1050); g.rotate(-.12);
  snR(-200, -40, 400, 320, '#a8714a', 7, 60); for (let i = 0; i < 4; i++) { snR(-190 + i * 95, -150, 90, 200, '#a8714a', 6, 40); line([[-150 + i * 95, -60], [-150 + i * 95, 20]], 4, '#6e4129'); }   // a fist around the cord
  snR(-260, 250, 520, 400, '#e8607a', 7, 40); g.restore();
  kuArc(380, 900, 700, 1250, t, 21, 8, 40); kuArc(440, 1250, 620, 820, t, 22, 6, 40); kuArc(300, 1000, 160, 1300, t, 23, 6, 50); kuSpark(540, 1000, t, 10, 110); L(540, 1000, 800, KUB, 1, .5); }

// ---- x-ray of two bodies: the current path drawn through them ----
function kuXbody(t, k, both) { bgc('#06122a'); g.strokeStyle = 'rgba(80,160,255,.12)'; g.lineWidth = 2; g.beginPath(); for (let x = -400; x < 1500; x += 60) { g.moveTo(x, -400); g.lineTo(x, 2400); } for (let y = -400; y < 2400; y += 60) { g.moveTo(-400, y); g.lineTo(1500, y); } g.stroke();
  g.save(); g.globalAlpha = .45; snA('paolo', 230, 1700, 1.15, t, { expr: 'shock', R: 'point' }, { bob: 0 }); snA('liza', 640, 1700, 1.15, t, { expr: 'shock' }, { bob: 0 }); g.restore();
  const p1 = [[880, 1330], [745, 1330], [700, 1060], [660, 1300], [640, 1690]], p2 = [[650, 1080], [610, 1080], [560, 1080], [230, 1080], [230, 1350], [220, 1690]];
  kuFlow(p1, t, 14); if (both) kuFlow(p2.slice(0, 2 + Math.floor(clamp(k) * 4)), t, 14);
  const hb = 1 + .15 * Math.sin(t * 20), hx = both ? 230 : 640; g.save(); g.translate(hx, 1130); g.scale(hb, hb); g.fillStyle = '#ff4a5a'; g.beginPath(); g.moveTo(0, 30); g.bezierCurveTo(-60, -10, -40, -60, 0, -30); g.bezierCurveTo(40, -60, 60, -10, 0, 30); g.fill(); g.restore();
  snR(700, 1300, 240, 46, '#efece4', 5, 10); kuSpark(760, 1310, t, 8, 50); }

// ---- the heart monitors: the line slows, then goes flat ----
function kuMonitor(t, k, n = 2) { bgc('#05070c'); for (let m = 0; m < n; m++) { const y0 = n === 1 ? 960 : 660 + m * 620; snR(90, y0 - 260, 900, 520, '#0c1a14', 8, 30); snR(110, y0 - 240, 860, 480, '#061008', 0, 20);
    const flat = clamp((k - m * .15) * 2); g.save(); g.shadowColor = '#2ee07a'; g.shadowBlur = 18; g.beginPath(); for (let x = 0; x <= 820; x += 4) { const ph = ((x / 820) * 3 + t * 1.2) % 1, beat = ph > .45 && ph < .55 ? Math.sin((ph - .45) / .1 * Math.PI * 2) * 140 * (1 - flat) : 0; const yy = y0 + 40 - beat; x ? g.lineTo(130 + x, yy) : g.moveTo(130 + x, yy); } g.strokeStyle = flat > .9 ? '#ff4a5a' : '#2ee07a'; g.lineWidth = 7; g.stroke(); g.restore();
    snT(flat > .9 ? '0' : String(Math.round(lerp(96, 20, flat))), 880, y0 - 170, 80, flat > .9 ? '#ff4a5a' : '#2ee07a'); snT(m ? 'PAOLO' : 'LIZA', 220, y0 - 180, 46, '#9ab0a0'); } }

// ---- one second: a stopwatch, the hand jumps one tick ----
function kuStopwatch(t, t0) { bgc('#1a0a10'); g.fillStyle = rg(540, 900, 60, 1000, ['#4a1020', '#14060a']); g.fillRect(-400, -400, 1900, 2800);
  snR(500, 360, 80, 90, '#c9ccd4', 6, 10); circ(540, 960, 430, '#c9ccd4'); g.strokeStyle = SNK; g.lineWidth = 10; g.stroke(); circ(540, 960, 380, '#f4f1ea');
  for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2, r1 = i % 5 ? 350 : 320; line([[540 + Math.sin(a) * r1, 960 - Math.cos(a) * r1], [540 + Math.sin(a) * 372, 960 - Math.cos(a) * 372]], i % 5 ? 3 : 7, SNK); }
  const step = (t - t0) > .5 ? 1 : 0, a = step / 60 * Math.PI * 2; line([[540, 960], [540 + Math.sin(a) * 340, 960 - Math.cos(a) * 340]], 9, '#c9302c'); circ(540, 960, 24, SNK); }

// ---- the breaker box: a hand flips the MAIN down; the sparks stop ----
function kuBreaker(t, k) { bgc('#1a1e2e'); snR(-400, -300, 1900, 2600, '#4a5a7a', 0); snR(160, 420, 760, 1080, '#c9ccd4', 8, 20); snR(200, 460, 680, 1000, '#9aa0ae', 4, 12);
  snR(330, 520, 420, 300, '#2a2a30', 6, 14); snT('MAIN', 540, 560, 54, '#ffd040'); const e = ss(clamp(k)), ly = lerp(620, 740, e); snR(470, 600, 140, 200, '#5a5a64', 4, 10); snR(480, ly - 30, 120, 60, e > .5 ? '#c9302c' : '#2ee07a', 5, 10); snT(e > .5 ? 'OFF' : 'ON', 540, ly, 38, '#fff');
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { snR(250 + c * 150, 900 + r * 260, 110, 200, '#2a2a30', 5, 10); snR(270 + c * 150, 960 + r * 260, 70, 50, '#e9e4da', 3, 6); }
  if (e < .5) { kuArc(280, 860, 120, 1500, t, 31, 5, 40); kuSpark(260, 860, t, 6, 50); }
  snHand(560, ly + 210, 1.1, .1); L(540, 600, 800, e < .5 ? KUB : '255,220,170', 1, .3); }

// ---- the feet: tsinelas on a dry rubber mat (check) versus bare feet in a puddle (X) ----
function kuFeet(t, k) { bgc('#1a1e2e'); snR(-400, -300, 1900, 2600, '#3a4660', 0); line([[540, -300], [540, 2400]], 10, '#0b0b0d');
  g.fillStyle = lg(0, 1200, 0, 1900, ['#6a6258', '#2e2a26']); g.fillRect(-400, 1200, 1900, 1000);
  const foot = (x, y, bare) => { snR(x - 60, y - 340, 120, 320, '#a8714a', 6, 40); ell(x + 30, y - 10, 120, 50); g.fillStyle = '#a8714a'; g.fill(); g.strokeStyle = SNK; g.lineWidth = 6; g.stroke(); for (let i = 0; i < 5; i++) circ(x + 110 + i * 8, y - 30 + i * 12, 14 - i * 1.5, '#a8714a'); if (!bare) { snR(x - 100, y + 20, 280, 40, '#f1c84a', 6, 20); line([[x - 10, y - 30], [x + 60, y + 30]], 10, '#f1c84a'); } };
  snR(-200, 1560, 640, 90, '#2a2a30', 6, 14); foot(130, 1540, 0); foot(330, 1540, 0);
  ell(810, 1600, 300, 70); g.fillStyle = 'rgba(120,170,230,.5)'; g.fill(); foot(720, 1600, 1); foot(900, 1600, 1); kuArc(640, 1600, 980, 1580, t, 41, 5, 40); kuArc(760, 1300, 860, 1600, t, 42, 5, 30); L(810, 1500, 600, KUB, 1, .35);
  const ck = ss(clamp(k * 3)); if (ck > 0) { reset(); g.save(); g.translate(270, 640); g.scale(ck, ck); circ(0, 0, 120, '#2ee07a'); line([[-55, 0], [-15, 45], [60, -45]], 22, '#fff'); g.restore(); }
  const xk = ss(clamp(k * 3 - 1)); if (xk > 0) { reset(); g.save(); g.translate(810, 640); g.scale(xk, xk); circ(0, 0, 120, '#ff4a5a'); line([[-50, -50], [50, 50]], 22, '#fff'); line([[50, -50], [-50, 50]], 22, '#fff'); g.restore(); } }

// ---- CPR: two hands stacked on the chest, pressing to a beat ----
function kuCPR(t) { bgc('#2a2a36'); g.fillStyle = lg(0, 0, 0, 1900, ['#6a6258', '#3a342e']); g.fillRect(-400, -300, 1900, 2600);
  snR(140, 700, 800, 1300, '#e8607a', 7, 120); circ(540, 520, 230, '#a8714a'); g.strokeStyle = SNK; g.lineWidth = 7; g.stroke(); line([[470, 500], [510, 500]], 6, SNK); line([[570, 500], [610, 500]], 6, SNK); snR(-100, 300, 400, 500, '#2b211c', 0, 100);
  const push = Math.max(0, Math.sin(t * Math.PI * 3.6)) * 40; snHand(540, 1150 + push, 1.5, Math.PI); snHand(540, 1110 + push, 1.45, Math.PI, '#b07a52');
  const pa = Math.max(0, Math.sin(t * Math.PI * 3.6)); for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) line([[540 + sx * (200 + i * 30), 1180 - i * 40], [540 + sx * (250 + i * 30), 1160 - i * 40]], 8, `rgba(255,208,64,${pa})`); }

// ---- the taped, cracked extension cord on the floor ----
function kuTape(t) { bgc('#1a1e2e'); g.fillStyle = lg(0, 0, 0, 1900, ['#5a5248', '#2a2622']); g.fillRect(-400, -300, 1900, 2600);
  const pts = [[-300, 1300], [200, 1150], [560, 1000], [900, 800], [1400, 700]]; line(pts, 70, '#e9e4da');
  for (const [x, y, r] of [[230, 1140, .3], [620, 970, .45]]) { g.save(); g.translate(x, y); g.rotate(-r); snR(-60, -48, 120, 96, '#141416', 4, 8); line([[-50, -20], [50, -24]], 3, 'rgba(255,255,255,.2)'); g.restore(); }
  g.save(); g.translate(420, 1060); g.rotate(-.4); for (let i = 0; i < 5; i++) line([[-40, -12 + i * 6], [40, -10 + i * 6]], 4, '#e3a04a'); g.restore(); kuSpark(420, 1060, t, 5, 40);
  snR(900, 640, 360, 130, '#efece4', 6, 20); for (let k = 0; k < 3; k++) snR(930 + k * 100, 670, 60, 60, '#2a2a30', 2, 10); L(540, 600, 900, '255,220,170', .8, .3); }

// ---- the sala in the daytime, with the breaker box on the wall ----
function kuSala(t) { bgc('#1a1830'); snR(-200, -100, 1500, 1500, '#5a6a9a', 0); snR(120, 220, 300, 220, '#e9e4da', 6, 6); snR(140, 240, 260, 180, '#3a7a5a', 0, 4);
  snR(700, 200, 220, 300, '#c9ccd4', 6, 12); snR(740, 240, 140, 90, '#2a2a30', 4, 8); snR(790, 255, 40, 60, '#c9302c', 3, 6); snT('MAIN', 810, 360, 30, SNK);
  snR(-100, 760, 1280, 420, '#3a6a5a', 7, 40); L(540, 500, 900, '255,220,170', 1, .3); }
function kuSofaFront(y) { snR(-140, y - 20, 1360, 120, '#4a8a7a', 7, 30); snR(-140, y + 90, 1360, 900, '#2a5a4a', 6, 10); }

// ---- the save card for this reel ----
function kuCard(t, k) { bgc('#141626'); g.save(); g.translate(540, 940); g.rotate(-.03); snR(-400, -560, 800, 1120, '#f4f1ea', 7, 24); snR(-400, -560, 800, 170, '#c9302c', 7, 24); snT('KAPAG MAY NAKUKURYENTE:', 0, -476, 50, '#fff4c8');
  ['PATAYIN ANG BREAKER', 'TUYONG KAHOY', 'TUYO, NAKATSINELAS', '911 AT CPR'].forEach((s, i) => { const a = ss(clamp(k * 4 - i)); g.globalAlpha = a; circ(-320, -300 + i * 220, 50, ['#2f7de1', '#ff4a5a', '#2ee07a', '#ffd040'][i]); g.strokeStyle = SNK; g.lineWidth = 6; g.stroke(); snT(String(i + 1), -320, -298 + i * 220, 64, '#fff'); snT(s, -240, -300 + i * 220, 52, '#1c1f2c', 'Anton', 'left'); g.globalAlpha = 1; }); g.restore(); }
