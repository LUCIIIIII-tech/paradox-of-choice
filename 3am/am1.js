// ================= 3AM, part 1: the hero alarm clock, the sleep-cycle chart, the glass, the shadow at the foot of the bed, the host narrator's lip movement. Daga look. =================
// the narrator talks while a word is being spoken in the current line
function amTalk(t) { for (const l of TL.lines) { if (t < l.t0 - .05 || t > l.t1 + .05 || !l.words) continue; for (const w of l.words) if (t >= w[1] && t <= w[2]) return .45 + .55 * Math.abs(Math.sin(t * 19 + w[1] * 7)); } return 0; }
// the host: the narrator drawn with his own lamp, feet at (x, y)
function amHost(t, x, y, s, o = {}) { const fl = o.flick ? (Math.sin(t * 31) > .7 ? .55 : 1) : 1;
  // movement: he steps in (from smaller and darker), breathes, sways from the hips, and leans toward camera on a key word
  const en = o.enter === undefined ? 1 : ss(clamp((t - o.enter) / .55)), lean = o.lean === undefined ? 0 : sm(t, o.lean - .2, o.lean + .3) * (1 - sm(t, o.lean + 1.6, o.lean + 2.3)), br = Math.sin(t * 1.6) * .006;
  const sc = s * lerp(.86, 1, en) * (1 + .05 * lean), sway = Math.sin(t * .9) * .012 + lean * .02;
  g.save(); g.globalAlpha = (o.a === undefined ? 1 : o.a) * lerp(0, 1, en); g.translate(x, y); g.rotate(sway); g.scale(1, 1 + br); g.translate(-x, -y); narratorVec2(x, y + lerp(60, 0, en) * s + lean * 40 * s, sc, t, { talk: amTalk(t) }); g.restore();
  if (o.light !== false) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = rg(x - 300 * s, y - 1700 * s, 50 * s, 1500 * s, [`rgba(255,255,255,${fl})`, 'rgba(120,110,130,1)']); g.fillRect(x - 900 * s, y - 2500 * s, 1800 * s, 2600 * s); g.restore(); } }
// a red seven-segment digit
const SEG7 = { 0: 'abcdef', 1: 'bc', 2: 'abdeg', 3: 'abcdg', 4: 'bcfg', 5: 'acdfg', 6: 'acdefg', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
function amDigit(d, x, y, h, on, off) { const w = h * .55, th = h * .12, S = { a: [[0, 0], [w, 0]], b: [[w, 0], [w, h / 2]], c: [[w, h / 2], [w, h]], d: [[0, h], [w, h]], e: [[0, h / 2], [0, h]], f: [[0, 0], [0, h / 2]], g: [[0, h / 2], [w, h / 2]] };
  for (const k in S) { const lit = (SEG7[d] || '').includes(k); g.strokeStyle = lit ? on : off; g.lineWidth = th; g.lineCap = 'round'; if (lit) { g.shadowColor = 'rgba(255,40,30,.9)'; g.shadowBlur = h * .25; } g.beginPath(); g.moveTo(x + S[k][0][0], y + S[k][0][1]); g.lineTo(x + S[k][1][0], y + S[k][1][1]); g.stroke(); g.shadowBlur = 0; } }
// the alarm clock on the nightstand: black plastic case, smoked face, red digits; o.txt like '2:59'
function amClock(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s);
  cshadow(10, 150, 300, 30, .6);
  rr(-300, -150, 600, 300, 60); g.fillStyle = lg(-300, -150, 300, 150, ['#2a2a30', '#16161a', '#0a0a0c']); g.fill(); g.strokeStyle = '#000'; g.lineWidth = 6; g.stroke();
  g.save(); rr(-300, -150, 600, 300, 60); g.clip(); grain(-300, -150, 600, 300, 300, 'rgba(255,255,255,A)', 0, 3); g.fillStyle = lg(-300, -150, -300, 150, ['rgba(255,255,255,.12)', 'rgba(255,255,255,0)']); g.fillRect(-300, -150, 600, 120); g.restore();
  rr(-250, -100, 500, 200, 26); g.fillStyle = '#100506'; g.fill(); g.strokeStyle = '#000'; g.lineWidth = 4; g.stroke();
  const txt = o.txt || '3:00', H = 140; let cx = -txt.length * 58 + 30; for (const ch of txt) { if (ch === ':') { if (Math.sin(t * 6) > -.2) { g.fillStyle = '#ff3a2a'; g.shadowColor = 'rgba(255,40,30,.9)'; g.shadowBlur = 20; circ(cx + 10, -30, 9, '#ff3a2a'); circ(cx + 10, 30, 9, '#ff3a2a'); g.shadowBlur = 0; } cx += 40; continue; } amDigit(ch, cx, -H / 2, H, '#ff3a2a', 'rgba(255,60,40,.07)'); cx += 116; }
  g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgba(255,255,255,.08)'; g.beginPath(); g.moveTo(-250, -100); g.lineTo(60, -100); g.lineTo(-60, 100); g.lineTo(-250, 100); g.closePath(); g.fill(); g.globalCompositeOperation = 'source-over';
  g.fillStyle = '#ff3a2a'; g.font = '26px Anton'; g.textAlign = 'left'; g.fillText('AM', 196, -72);
  g.restore(); L(x, y, 700 * s, '255,50,40', 1.3, .5); }

// the hypnogram on graph paper: sleep stages over the night; deep troughs early, shallow by three; a red marker at 3 AM
function amCycle(t, k, o = {}) { ysPaper(540, 940, 940, 860, -.02, 17); const X0 = 150, X1 = 930, Ytop = 640, Ybot = 1240; g.save();
  g.font = '600 40px Caveat'; g.fillStyle = '#1e1a2a'; g.textAlign = 'center'; ['10PM', '12AM', '2AM', '4AM', '6AM'].forEach((s_, i) => g.fillText(s_, X0 + i * (X1 - X0) / 4, Ybot + 52)); g.textAlign = 'left'; g.fillText('gising', X0 - 10, Ytop - 20); g.fillText('malalim', X0 - 10, Ybot + 100);
  line([[X0, Ytop], [X0, Ybot], [X1, Ybot]], 4, '#1e1a2a');
  const depth = u => { const c = u * 5.3, ph = c % 1, amp = .95 - .17 * Math.floor(c); return Math.max(0, amp) * Math.pow(Math.sin(ph * Math.PI), 1.6); };
  g.strokeStyle = '#1e3a8a'; g.lineWidth = 6; g.lineJoin = 'round'; g.beginPath(); const N = 300; for (let j = 0; j <= N * k; j++) { const u = j / N, x = lerp(X0, X1, u) + Math.sin(j * 1.9) * 1.2, y = Ytop + 30 + depth(u) * (Ybot - Ytop - 60); j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
  if (o.mark > 0) { const mx = lerp(X0, X1, 5 / 8); g.strokeStyle = `rgba(200,30,30,${o.mark})`; g.lineWidth = 5; g.setLineDash([16, 10]); g.beginPath(); g.moveTo(mx, Ytop - 30); g.lineTo(mx, Ybot); g.stroke(); g.setLineDash([]);
    g.fillStyle = `rgba(200,30,30,${o.mark})`; g.font = '600 54px Caveat'; g.textAlign = 'center'; g.fillText('3:00', mx, Ytop - 44); circ(mx, Ytop + 30 + depth(5 / 8) * (Ybot - Ytop - 60), 14, `rgba(200,30,30,${o.mark})`); }
  g.restore(); }

// a tumbler with a finger of rum and melting ice, on the nightstand
function amGlass(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); cshadow(10, 10, 130, 22, .55);
  const W0 = 110, W1 = 92, H = 230; g.beginPath(); g.moveTo(-W0, -H); g.lineTo(-W1, 0); g.quadraticCurveTo(0, 18, W1, 0); g.lineTo(W0, -H); g.closePath(); g.fillStyle = 'rgba(200,220,230,.12)'; g.fill();
  g.save(); g.clip(); const lv = -90; g.fillStyle = lg(0, lv, 0, 0, ['rgba(200,120,40,.75)', 'rgba(120,60,20,.85)']); g.fillRect(-W0, lv, W0 * 2, 40 - lv);
  for (let i = 0; i < 3; i++) { const ix = -50 + i * 48 + Math.sin(t + i) * 3, iy = lv - 16 + (i % 2) * 18, sz = 46 - (o.melt || 0) * 18; rr(ix - sz / 2, iy - sz / 2, sz, sz, 10); g.fillStyle = 'rgba(230,240,245,.55)'; g.fill(); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 3; g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(-W0 + 14, -H + 10, 12, H - 20); g.restore();
  g.strokeStyle = 'rgba(230,240,250,.8)'; g.lineWidth = 4; g.beginPath(); g.moveTo(-W0, -H); g.lineTo(-W1, 0); g.quadraticCurveTo(0, 18, W1, 0); g.lineTo(W0, -H); g.stroke(); g.beginPath(); g.ellipse(0, -H, W0, 16, 0, 0, TAU); g.stroke();
  for (let i = 0; i < 12; i++) circ(-W0 + 20 + hash(i) * 180, -H * .6 + hash(i * 3) * H * .5, 3, 'rgba(220,240,255,.5)');
  g.restore(); L(x, y - 100 * s, 300, '255,170,90', .6, .2); }

// the shadow at the foot of the bed: a tall standing silhouette with smoky edges; k 0..1 fades it in
function amShadow(x, y, s, t, k) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha = k;
  const B = SP([[-60, -760], [0, -800], [60, -760], [70, -660], [130, -600], [160, -400], [150, -120], [120, 0], [-120, 0], [-150, -120], [-160, -400], [-130, -600], [-70, -660]], 3);
  g.save(); g.filter = 'blur(10px)'; g.fillStyle = 'rgba(0,0,0,.95)'; g.fill(B); g.restore(); g.fillStyle = 'rgba(4,2,6,.97)'; g.fill(B);
  for (let i = 0; i < 40; i++) { const a = hash(i) * TAU, r = 120 + 60 * hash(i * 2); g.fillStyle = `rgba(0,0,0,${.15 * k})`; g.beginPath(); g.arc(Math.cos(a) * r * .9, -400 + Math.sin(a) * r * 2.4 + Math.sin(t + i) * 10, 40, 0, TAU); g.fill(); }
  g.restore(); }
