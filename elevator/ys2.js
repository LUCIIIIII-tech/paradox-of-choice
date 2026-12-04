// ================= yosi, part 2: the brain and the reward path, the nicotine graph, the loop, 100 cigarettes, the heart slowing, the quitline dial, the ashtray. =================

// the dark lab plate everything sits on: a deep blue-black slab with a faint grid and a lamp pool
function ysPlate(t, hue = '20,24,34') { g.fillStyle = lg(0, -400, 0, 2400, [`rgb(${hue})`, '#0a0c12', '#050608']); g.fillRect(-400, -400, 1900, 2800);
  g.strokeStyle = 'rgba(140,170,220,.05)'; g.lineWidth = 2; g.beginPath(); for (let x = -400; x < 1500; x += 60) { g.moveTo(x, -400); g.lineTo(x, 2400); } for (let y = -400; y < 2400; y += 60) { g.moveTo(-400, y); g.lineTo(1500, y); } g.stroke();
  speckle(-400, -400, 1900, 2800, 301); L(540, 800, 1500, '235,225,215', .75, .12); }

// the brain from the side (facing left): cortex outline, gyri as ink curves, cerebellum, brain stem; the reward path (VTA to nucleus accumbens) as a glowing tract
const BRAINP = [[-300, 40], [-310, -60], [-260, -170], [-160, -240], [-30, -270], [100, -258], [210, -210], [290, -130], [320, -30], [300, 60], [250, 110], [160, 120], [90, 150], [20, 130], [-60, 140], [-170, 130], [-260, 100]];
function ysBrain(x, y, s, t, o = {}) { const rw = o.reward || 0, nic = o.nic || 0; g.save(); g.translate(x, y); g.scale(s, s);
  const B = SP(BRAINP, 3); g.fillStyle = 'rgba(0,0,0,.5)'; g.save(); g.translate(16, 22); g.fill(B); g.restore();
  g.fillStyle = lg(0, -270, 0, 150, ['#e8b4b0', '#c88a8a', '#8a5258']); g.fill(B); g.save(); g.clip(B);
  // gyri: wandering folded curves, each drawn twice (dark crease, light ridge)
  for (let i = 0; i < 34; i++) { const cx = -280 + hash(i * 3.1) * 560, cy = -240 + hash(i * 5.3) * 360, a = hash(i * 7.7) * TAU; const pts = []; for (let k = 0; k < 9; k++) { const aa = a + k * .7 + Math.sin(k * 1.9 + i) * .6; pts.push([cx + Math.cos(aa) * (22 + k * 7), cy + Math.sin(aa) * (14 + k * 5)]); }
    g.lineCap = 'round'; g.strokeStyle = 'rgba(90,30,40,.55)'; g.lineWidth = 5; g.beginPath(); pts.forEach((q, j) => j ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke(); g.strokeStyle = 'rgba(255,220,214,.28)'; g.lineWidth = 2; g.save(); g.translate(-3, -3); g.stroke(); g.restore(); }
  inkLine([[-230, -10], [-100, -20], [40, 10], [150, -10]], 6, 'rgba(70,20,30,.7)');   // the lateral sulcus
  inkLine([[30, -265], [10, -150], [40, -40]], 5, 'rgba(70,20,30,.6)');                // the central sulcus
  g.fillStyle = lg(0, -270, 0, 150, ['rgba(255,240,230,.22)', 'rgba(0,0,0,0)', 'rgba(0,0,0,.3)']); g.fillRect(-320, -280, 650, 440); g.restore(); g.strokeStyle = '#3a1418'; g.lineWidth = 4; g.stroke(B);
  // cerebellum and stem
  const CB = SP([[150, 110], [260, 100], [310, 150], [280, 210], [180, 220], [120, 180]], 3); g.fillStyle = lg(0, 100, 0, 220, ['#c88a8a', '#7a4248']); g.fill(CB); g.save(); g.clip(CB); for (let i = 0; i < 10; i++) inkLine([[110, 120 + i * 11], [320, 110 + i * 12]], 2, 'rgba(70,20,30,.5)'); g.restore(); g.strokeStyle = '#3a1418'; g.lineWidth = 3; g.stroke(CB);
  const ST = SP([[60, 130], [120, 140], [130, 260], [110, 360], [70, 360], [60, 250]], 2); g.fillStyle = lg(60, 0, 130, 0, ['#b07074', '#7a4248']); g.fill(ST); g.strokeStyle = '#3a1418'; g.lineWidth = 3; g.stroke(ST);
  // the reward path: the VTA in the midbrain up and forward to the nucleus accumbens; dopamine dots ride it when rw > 0
  const PATH = [[80, 120], [30, 70], [-40, 40], [-110, 30], [-150, 40]];
  if (rw > 0 || nic > 0) { g.save(); g.globalCompositeOperation = 'screen'; g.lineCap = 'round'; g.strokeStyle = `rgba(255,200,80,${.35 + .5 * rw})`; g.lineWidth = 16 + 14 * rw; g.shadowColor = 'rgba(255,180,60,1)'; g.shadowBlur = 40 * rw; g.beginPath(); PATH.forEach((q, j) => j ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke(); g.restore();
    for (let i = 0; i < 26; i++) { const ph = ((t * .8 + i / 26) % 1), seg_ = ph * (PATH.length - 1), k = Math.floor(seg_), f = seg_ - k, a = PATH[k], b = PATH[Math.min(k + 1, PATH.length - 1)]; circ(lerp(a[0], b[0], f) + Math.sin(i * 3) * 8, lerp(a[1], b[1], f) + Math.cos(i * 5) * 8, 6, `rgba(255,230,120,${rw})`); }
    g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = rg(-150, 40, 4, 120 * (.5 + rw), [`rgba(255,240,160,${rw})`, 'rgba(255,120,40,0)']); g.fillRect(-300, -110, 300, 300); g.restore(); }
  g.restore(); L(x - 150 * s, y + 40 * s, 600 * rw, '255,190,80', 1.2 * rw, .4); }

// the bloodstream: a vessel climbing from the lungs (bottom) to the brain, nicotine specks racing up; k 0..1 progress
function ysVessel(t, k, x0, y0, x1, y1) { g.save(); g.lineCap = 'round'; g.strokeStyle = '#5a1418'; g.lineWidth = 46; g.beginPath(); g.moveTo(x0, y0); g.bezierCurveTo(x0 + 200, y0 - 300, x1 - 200, y1 + 300, x1, y1); g.stroke(); g.strokeStyle = '#a8282e'; g.lineWidth = 34; g.stroke(); g.strokeStyle = 'rgba(255,160,160,.3)'; g.lineWidth = 8; g.stroke();
  const bz = (u) => { const a = 1 - u; return [a * a * a * x0 + 3 * a * a * u * (x0 + 200) + 3 * a * u * u * (x1 - 200) + u * u * u * x1, a * a * a * y0 + 3 * a * a * u * (y0 - 300) + 3 * a * u * u * (y1 + 300) + u * u * u * y1]; };
  for (let i = 0; i < 30; i++) { const u = (i / 30) * k; if (u <= 0) continue; const p = bz(Math.min(1, u + (t * .4 % (1 / 30)))); circ(p[0] + Math.sin(i * 7) * 8, p[1] + Math.cos(i * 3) * 8, 6, 'rgba(160,255,190,.9)'); }
  g.restore(); }

// a ring timer: the countdown arc and the seconds in the middle (drawn live, Anton)
function ysTimer(x, y, r, secs, k) { g.save(); circ(x, y, r, 'rgba(10,12,18,.85)'); circ(x, y, r, 'rgba(255,255,255,.18)', 8); g.strokeStyle = '#ffd040'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(k)); g.stroke(); text(secs, x, y + r * .32, r * .9, '#fff', 'Anton', 'center'); g.restore(); }

// the nicotine graph: a sawtooth (spike on each cigarette, decay into the withdrawal band), drawn up to time k (0..1); the band in red; cigarette ticks under each spike
function ysGraph(t, k, o = {}) { const X0 = 120, X1 = 960, Y0 = 1180, Y1 = 640, BAND = 1060; g.save();
  rr(60, 560, 960, 720, 24); g.fillStyle = 'rgba(8,10,16,.85)'; g.fill(); g.strokeStyle = 'rgba(255,255,255,.15)'; g.lineWidth = 3; g.stroke();
  g.fillStyle = `rgba(255,50,60,${.12 + .18 * (o.band || 0)})`; g.fillRect(X0, BAND, X1 - X0, Y0 - BAND); line([[X0, BAND], [X1, BAND]], 3, 'rgba(255,80,90,.6)');
  line([[X0, Y1 - 20], [X0, Y0], [X1 + 20, Y0]], 4, 'rgba(255,255,255,.5)');
  const N = 5, f = (u) => { const c = u * N, i = Math.floor(c), v = c - i; return v < .06 ? lerp(.15, 1, v / .06) : 1 - .85 * (1 - Math.exp(-(v - .06) * 4)) / (1 - Math.exp(-3.76)); };
  g.strokeStyle = '#ffd040'; g.lineWidth = 8; g.lineJoin = 'round'; g.shadowColor = 'rgba(255,200,60,.8)'; g.shadowBlur = 16; g.beginPath(); const M = 300; let last = null;
  for (let j = 0; j <= M * k; j++) { const u = j / M, px = lerp(X0, X1, u), py = lerp(Y0, Y1, f(u)); j ? g.lineTo(px, py) : g.moveTo(px, py); last = [px, py]; } g.stroke(); g.shadowBlur = 0;
  if (last) circ(last[0], last[1], 12, '#fff');
  for (let i = 0; i < N; i++) { const u = i / N + .01; if (u > k) break; const px = lerp(X0, X1, u); g.save(); g.translate(px, Y0 + 40); ysCig(-30, 0, .22, 0, t, { len: 300, lit: 1, smoke: false }); g.restore(); }
  g.restore(); }

// the loop: three stations on a ring with arrows chasing round; reveal 0..1 turns the ring red and stamps the last arrow
function ysLoop(t, rv, o = {}) { const cx = 540, cy = 900, R = 300; g.save();
  g.strokeStyle = rv > 0 ? `rgba(${lerp(255, 255, rv) | 0},${lerp(208, 60, rv) | 0},${lerp(64, 70, rv) | 0},.9)` : 'rgba(255,208,64,.9)'; g.lineWidth = 14; g.setLineDash([40, 24]); g.lineDashOffset = -t * 120; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.stroke(); g.setLineDash([]);
  for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + i * TAU / 3 + t * .9; g.save(); g.translate(cx + Math.cos(a) * R, cy + Math.sin(a) * R); g.rotate(a + Math.PI); g.fillStyle = rv > .5 ? '#ff4a5a' : '#ffd040'; g.beginPath(); g.moveTo(0, -30); g.lineTo(28, 18); g.lineTo(-28, 18); g.closePath(); g.fill(); g.restore(); }
  L(cx, cy, 900, rv > .5 ? '255,80,90' : '255,210,120', .9, .25);
  const ST = [['YOSI', -Math.PI / 2, '#ffd040'], ['GINHAWA', -Math.PI / 2 + TAU / 3, '#2ee07a'], ['WITHDRAWAL', -Math.PI / 2 + 2 * TAU / 3, '#ff4a5a']];
  ST.forEach(([s, a, c], i) => { const k = back(seg(t, (o.t0 || 0) + i * .4, (o.t0 || 0) + i * .4 + .3), 1.8); if (k <= 0) return; g.save(); g.translate(cx + Math.cos(a) * R, cy + Math.sin(a) * R); g.scale(k, k); g.font = '58px Anton'; const w = g.measureText(s).width + 60; glass(-w / 2, -50, w, 100, 30, c, 4, c); text(s, 0, 20, 58, '#fff', 'Anton', 'center'); g.restore(); });
  g.restore(); }

// an ashtray, three-quarter view: glass dish, butts in it, ash; o.n butts, o.out stubs a fresh one
function ysAshtray(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = 'rgba(0,0,0,.5)'; g.beginPath(); g.ellipse(20, 60, 300, 70, 0, 0, TAU); g.fill();
  g.beginPath(); g.ellipse(0, 20, 290, 90, 0, 0, TAU); g.fillStyle = lg(0, -70, 0, 110, ['rgba(160,190,200,.5)', 'rgba(60,80,90,.6)']); g.fill(); g.strokeStyle = 'rgba(220,240,250,.7)'; g.lineWidth = 5; g.stroke();
  g.beginPath(); g.ellipse(0, 10, 230, 64, 0, 0, TAU); g.fillStyle = '#4a4644'; g.fill(); g.save(); g.clip(); for (let i = 0; i < 160; i++) circ(-230 + hash(i * 1.7) * 460, -50 + hash(i * 3.9) * 120, 3 + 6 * hash(i), `rgba(${120 + 80 * hash(i * 2) | 0},${118 + 70 * hash(i * 2) | 0},${114 + 60 * hash(i * 2) | 0},.6)`); g.restore();
  for (let i = 0; i < (o.n || 9); i++) { const a = hash(i * 4.4) * TAU, r = 60 + 120 * hash(i * 6.1); g.save(); g.translate(Math.cos(a) * r, Math.sin(a) * r * .3); g.rotate(a + 1.2); ysCig(-50, 0, .5, 0, t, { len: 150 + 40 * hash(i), smoke: false }); g.fillStyle = '#2a2624'; g.fillRect(-50 + (150 + 40 * hash(i)) * .5 - 14, -7, 14, 14); g.restore(); }
  for (const [nx, ny] of [[-290, 10], [290, 10], [0, -78]]) { g.beginPath(); g.ellipse(nx, ny, 24, 12, 0, 0, TAU); g.fillStyle = '#1a1c20'; g.fill(); }
  g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(-150, -40, 90, 10, -.15, 0, TAU); g.fill(); g.restore(); L(x - 120 * s, y - 200 * s, 700 * s, '255,215,170', 1.0, .2); }

// 100 cigarettes standing in a 10x10 grid; try 0..1 bends half of them (tried to quit), win 0..1 snaps 6 and turns them green
function ysHundred(t, tr, wn) { const WIN = [7, 23, 41, 58, 76, 92], TRY = i => hash(i * 3.7) < .5 || WIN.includes(i);
  for (let i = 0; i < 100; i++) { const c = i % 10, r = Math.floor(i / 10), x = 150 + c * 87, y = 600 + r * 84, isW = WIN.includes(i), isT = TRY(i);
    const pop = back(seg(t, (i % 10) * .02 + r * .03, (i % 10) * .02 + r * .03 + .3), 1.6); if (pop <= 0) continue;
    g.save(); g.translate(x, y + 30); g.scale(pop, pop);
    const bend = isT ? ss(tr) * (isW ? 0 : .5) : 0, w = isW ? ss(wn) : 0;
    g.globalAlpha = isT || tr <= 0 ? 1 : 1 - .55 * ss(tr);
    if (w > 0) { g.save(); g.rotate(-.35 * w); ysCig(0, 0, .26, -Math.PI / 2, t, { len: 160, smoke: false }); g.restore(); g.save(); g.translate(0, -34); g.rotate(.5 * w); ysCig(0, 0, .26, -Math.PI / 2, t, { len: 140, smoke: false }); g.restore(); g.save(); g.globalCompositeOperation = 'screen'; circ(0, -30, 46 * w, `rgba(46,224,122,${.45 * w})`); g.restore(); }
    else { g.rotate(bend); ysCig(0, 0, .26, -Math.PI / 2, t, { len: 300, smoke: false }); if (!isT || tr <= 0) circ(0, -76, 4, 'rgba(255,120,40,.95)'); }
    g.restore(); } }

// an ECG monitor: the trace sweeping left to right, bpm on the right; rate eases from 96 to 72 by k
function ysECG(t, k, o = {}) { const X0 = 110, X1 = 970, Y = 820; g.save(); rr(70, 560, 940, 560, 30); g.fillStyle = '#070b0a'; g.fill(); g.strokeStyle = '#2a3430'; g.lineWidth = 10; g.stroke();
  g.strokeStyle = 'rgba(46,224,122,.08)'; g.lineWidth = 2; g.beginPath(); for (let x = X0; x < X1; x += 40) { g.moveTo(x, 600); g.lineTo(x, 1080); } for (let y = 600; y < 1080; y += 40) { g.moveTo(X0, y); g.lineTo(X1, y); } g.stroke();
  const bpm = lerp(96, 72, ss(k)), per = 60 / bpm, sweep = (t * 260) % (X1 - X0);
  g.strokeStyle = '#2ee07a'; g.lineWidth = 6; g.shadowColor = 'rgba(46,224,122,.9)'; g.shadowBlur = 18; g.beginPath();
  for (let x = 0; x <= X1 - X0; x += 3) { if (Math.abs(x - sweep) < 30) { g.stroke(); g.beginPath(); continue; } const tt = (t - (sweep - x) / 260 + (x > sweep ? (X1 - X0) / 260 : 0)), ph = ((tt % per) + per) % per / per; let v = 0;
    if (ph > .1 && ph < .14) v = -30 * Math.sin((ph - .1) / .04 * Math.PI); else if (ph > .2 && ph < .22) v = 20; else if (ph > .22 && ph < .25) v = -180; else if (ph > .25 && ph < .28) v = 60; else if (ph > .4 && ph < .5) v = -40 * Math.sin((ph - .4) / .1 * Math.PI);
    g.lineTo(X0 + x, Y + v); } g.stroke(); g.shadowBlur = 0;
  text(String(Math.round(bpm)), 900, 1060, 90, '#2ee07a', 'Anton', 'right'); text('BPM', 900, 960, 34, 'rgba(46,224,122,.7)', 'Anton', 'right');
  const hb = Math.pow(Math.max(0, Math.sin((t % per) / per * Math.PI)), 8); g.save(); g.translate(170, 1000); g.scale(1 + .15 * hb, 1 + .15 * hb); g.fillStyle = '#ff4a5a'; g.beginPath(); g.moveTo(0, 20); g.bezierCurveTo(-50, -10, -30, -50, 0, -26); g.bezierCurveTo(30, -50, 50, -10, 0, 20); g.fill(); g.restore();
  g.restore(); L(540, 820, 700, '46,224,122', .7, .2); }

// a phone face up on the table: the dialer, digits typed so far, the call button; the pointing hand taps
function ysDial(t, typed, o = {}) { const PX = 540, PY = 1000; g.save(); g.translate(PX, PY);
  g.fillStyle = 'rgba(0,0,0,.5)'; rr(-300, -520, 620, 1080, 70); g.fill();
  rr(-310, -540, 620, 1080, 70); g.fillStyle = '#16161c'; g.fill(); g.strokeStyle = '#05050a'; g.lineWidth = 5; g.stroke();
  rr(-286, -516, 572, 1032, 52); g.fillStyle = lg(0, -516, 0, 516, ['#14181e', '#0c0e12']); g.fill();
  text(typed, 0, -300, 120, '#fff', 'Anton', 'center');
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
  keys.forEach((kk, i) => { const cx = -170 + (i % 3) * 170, cy = -150 + Math.floor(i / 3) * 150; const on = o.press === kk ? o.pk : 0; circ(cx, cy, 62, `rgba(${60 + 160 * on | 0},${64 + 150 * on | 0},${74 + 40 * on | 0},.9)`); text(kk, cx, cy + 24, 64, '#fff', 'Anton', 'center'); });
  circ(0, 440, 64, '#2ee07a'); g.save(); g.translate(0, 440); g.rotate(.8); g.fillStyle = '#fff'; rr(-30, -10, 60, 20, 10); g.fill(); rr(-36, -26, 18, 30, 8); g.fill(); rr(18, -26, 18, 30, 8); g.fill(); g.restore();
  g.restore(); L(PX, PY - 200, 1000, '200,220,255', 1.0, .25); }
const KEYPOS = { '1': [-170, -150], '5': [0, 0], '8': [0, 150] };
