// ================= yosi, part 3 (daga look): the lab bench set, a hand built finger by finger holding the cigarette, a textured brain plate, graph paper, the carton of 100 filters, the bedside monitor. =================

// the set: daga's lab (shelves, bottles, books, bench), the wall clock and the brass lamp; softened so the hero is the only sharp thing
function ysSet(t, o = {}) { lab(t); wallClock(960, 420, 90, 11.4 + t * .003); lamp(t, 60, 1500, 250, 330, o.lamp === undefined ? 1 : o.lamp); dof(o.blur === undefined ? 5 : o.blur); }
function ysLight(t, o = {}) { const k = o.k === undefined ? 1 : o.k; L(o.x || 540, o.y || 900, o.r || 950, C.warm, k, .2 * k); L(250, 400, 500, C.warm, .8 * k, .2 * k); lightPass(o.amb || '#3a3644'); }

// ---- the smoking hand: back of the right hand, fingers along +y; index and middle straight with the cigarette between them, ring and little curled ----
function ysCigHand(x, y, u, t, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0);
  sleeve(0, -u * 2.6, 0, -u * .1, u * .6);
  finger([-u * .17, u * .12], Math.PI / 2 + .9, [u * .25, u * .21], [0, -.25], u * .16, { nail: 1 });                                   // thumb
  const P = () => { g.beginPath(); g.moveTo(-u * .16, -u * .2); g.bezierCurveTo(-u * .2, u * .02, -u * .29, u * .2, -u * .25, u * .46); g.quadraticCurveTo(0, u * .56, u * .245, u * .43); g.bezierCurveTo(u * .26, u * .2, u * .17, u * .02, u * .16, -u * .2); g.closePath(); };
  P(); g.fillStyle = lg(-u * .26, 0, u * .25, 0, [SKH.hi, SKH.mid, SKH.lo]); g.fill(); g.strokeStyle = SKH.ink; g.lineWidth = 4; g.lineJoin = 'round'; g.stroke();
  g.save(); P(); g.clip(); g.strokeStyle = 'rgba(120,76,54,.4)'; g.lineWidth = Math.max(2, u * .012); g.lineCap = 'round'; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(-u * .06 + k * u * .035, 0); g.quadraticCurveTo(-u * .12 + k * u * .09, u * .26, -u * .17 + k * u * .123, u * .46); g.stroke(); }
  g.strokeStyle = 'rgba(90,110,130,.22)'; g.lineWidth = u * .016; g.beginPath(); g.moveTo(u * .04, u * .08); g.quadraticCurveTo(u * .12, u * .2, u * .06, u * .34); g.stroke();
  hatch(u * .04, 0, u * .26, u * .5, Math.max(6, u * .026), .9, 'rgba(90,50,34,.3)', 2); g.restore();
  // little and ring curled into the palm
  const F = [[u * .185, u * .4, u * .36, .13, u * .105, .95], [u * .07, u * .46, u * .46, .04, u * .122, .85]];
  F.forEach(([fx, fy, Lh, sp, w, c]) => { const k = 1 - c * .55; finger([fx, fy], Math.PI / 2 + sp, [Lh * .44 * k, Lh * .31 * k, Lh * .25 * k], [0, .9 * c, .9 * c], w, { knuckle: 1 }); ell(fx, fy, w * .46, w * .3); g.fillStyle = 'rgba(255,236,214,.45)'; g.fill(); });
  // middle finger straight
  finger([-u * .05, u * .48], Math.PI / 2 - .02, [u * .5 * .44, u * .5 * .31, u * .5 * .25], [0, -.04, -.04], u * .128, { nail: 1, knuckle: 1 }); ell(-u * .05, u * .48, u * .06, u * .04); g.fillStyle = 'rgba(255,236,214,.45)'; g.fill();
  // the cigarette across, pinched at the middle knuckle; filter toward the palm side
  g.save(); g.translate(-u * .11, u * .74); g.rotate(-.35); ysCigT(-u * .32, 0, u / 300 * .92, 0, t, { lit: o.lit || 0, len: 300, smoke: false }); g.restore();
  // index finger over it
  finger([-u * .17, u * .45], Math.PI / 2 - .1, [u * .45 * .44, u * .45 * .31, u * .45 * .25], [0, -.06, -.06], u * .124, { nail: 1, knuckle: 1 }); ell(-u * .17, u * .45, u * .06, u * .04); g.fillStyle = 'rgba(255,236,214,.45)'; g.fill();
  g.restore();
  // the tip position in world space for the ember light and the smoke
  const c = Math.cos(o.rot || 0), s = Math.sin(o.rot || 0), lx = -u * .11 + Math.cos(-.35) * (-u * .32 + u * .92 * 1.0), ly = u * .74 + Math.sin(-.35) * (-u * .32 + u * .92 * 1.0);
  return [x + c * lx - s * ly, y + s * lx + c * ly]; }

// the cigarette with paper fibres and the tobacco end showing; lit 0..1 gives the ember and ash
function ysCigT(x, y, s, ang, t, o = {}) { const len = o.len || 300, lit = o.lit || 0; g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s); const r = 14;
  g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(6, r, len, 8);
  rr(0, -r, 96, r * 2, 5); g.fillStyle = lg(0, -r, 0, r, ['#f6cf84', '#dc9a34', '#8a5414']); g.fill(); g.save(); g.clip(); for (let i = 0; i < 160; i++) circ(2 + hash(i * 1.3) * 92, -r + hash(i * 2.7) * r * 2, .8 + 1.2 * hash(i * 5.1), `rgba(${110 + 40 * hash(i) | 0},50,10,${.3 + .4 * hash(i * 4)})`); g.restore(); g.strokeStyle = '#3a2008'; g.lineWidth = 2.2; g.stroke();
  line([[96, -r], [96, r]], 4, 'rgba(210,180,100,.9)'); line([[86, -r], [86, r]], 1.5, 'rgba(160,110,40,.6)');
  rr(96, -r, len - 96, r * 2, 2); g.fillStyle = lg(0, -r, 0, r, ['#ffffff', '#efebe3', '#a9a59c']); g.fill(); g.save(); g.clip(); for (let i = 0; i < 90; i++) { const fx = 100 + hash(i * 3.3) * (len - 110), fy = -r + hash(i * 7.1) * r * 2; line([[fx, fy], [fx + 6 + 10 * hash(i), fy + (hash(i * 2) - .5) * 2]], 1, 'rgba(120,116,108,.22)'); } g.restore(); g.strokeStyle = '#4a4640'; g.lineWidth = 2; g.stroke();
  inkLine([[104, -5], [len - 12, -5]], 1, 'rgba(120,116,108,.3)');
  if (lit > 0) { const fl = .7 + .3 * Math.sin(t * 9) * Math.sin(t * 5.3); g.fillStyle = '#7a746e'; rr(len - 26, -r + 1, 26, r * 2 - 2, 4); g.fill(); for (let i = 0; i < 12; i++) line([[len - 24 + i * 2, -r + 2], [len - 22 + i * 2, r - 2]], 1, 'rgba(30,28,26,.5)');
    g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = rg(len - 2, 0, 1, 46 * lit, [`rgba(255,240,180,${lit})`, `rgba(255,110,30,${.9 * lit * fl})`, 'rgba(255,40,0,0)']); g.fillRect(len - 60, -60, 120, 120); g.restore();
    g.fillStyle = `rgba(255,${120 + 80 * fl | 0},40,${lit})`; g.beginPath(); g.ellipse(len, 0, 6, r - 2, 0, 0, TAU); g.fill(); }
  else { g.fillStyle = '#6a4220'; g.beginPath(); g.ellipse(len, 0, 4, r - 2, 0, 0, TAU); g.fill(); for (let i = 0; i < 8; i++) circ(len - 1, -r + 3 + i * 3.2, 1.4, 'rgba(40,20,6,.8)'); }
  g.restore(); }

// the lighter held in a fist from below: the daga hand hanging down rotated up, fingers closed round the body
function ysLighterFist(x, y, u, t, o = {}) { const fl = o.flame || 0; g.save(); g.translate(x, y);
  // lighter body first, standing up out of the fist
  g.save(); g.scale(u / 300, u / 300); g.translate(0, -110);
  rr(-56, -110, 112, 300, 22); g.fillStyle = lg(-56, 0, 56, 0, ['#5a0c10', '#c82028', '#f05058', '#8a1418']); g.fill(); g.save(); g.clip(); for (let i = 0; i < 60; i++) line([[-56 + hash(i) * 112, -110], [-56 + hash(i) * 112 + 2, 190]], 1, `rgba(${hash(i * 3) > .5 ? '255,200,200' : '40,0,0'},.08)`); g.restore(); g.strokeStyle = '#1a0406'; g.lineWidth = 3; g.stroke();
  g.fillStyle = 'rgba(255,255,255,.3)'; rr(-38, -100, 12, 200, 6); g.fill();
  rr(-50, -176, 100, 70, 8); g.fillStyle = lg(-50, 0, 50, 0, ['#4a4e56', '#e8ecf4', '#7a7e86', '#2a2e36']); g.fill(); g.strokeStyle = '#14161a'; g.lineWidth = 3; g.stroke(); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) circ(-30 + i * 20, -160 + j * 22, 5, '#22252a');
  g.save(); g.translate(18, -186); circ(0, 0, 22, '#8a8e96'); for (let i = 0; i < 18; i++) { const a = i / 18 * TAU + t * (o.spark ? 20 : 0); line([[Math.cos(a) * 14, Math.sin(a) * 14], [Math.cos(a) * 22, Math.sin(a) * 22]], 2, '#3a3e46'); } circ(0, 0, 22, '#22252a', 3); g.restore();
  g.restore();
  // the fist: daga hand, closed, turned so the fingers wrap round the front of the lighter
  handDown(0, 0, u, { curl: 1, rot: Math.PI, sleeve: true });
  // the thumb on top, pressing the wheel
  finger([u * .2, -u * .25], -Math.PI / 2 - .5, [u * .22, u * .18], [0, .5], u * .15, { nail: 1 });
  g.restore();
  const fx = x - 4 * u / 300, fy = y - 320 * u / 300;
  if (o.spark) { const sp = o.spark; for (let i = 0; i < 22; i++) { const a = -Math.PI * hash(i * 2.3), v = 200 + 500 * hash(i * 4.1); circ(fx + Math.cos(a) * v * sp, fy + Math.sin(a) * v * sp + 700 * sp * sp, 3.5, `rgba(255,220,120,${Math.max(0, 1 - sp * 2)})`); } L(fx, fy, 400 * (1 - sp), '255,200,120', 1.4 * (1 - sp), .45); }
  if (fl > 0) { const s = u / 300, fk = 1 + .08 * Math.sin(t * 23) + .05 * Math.sin(t * 37), hh = 130 * fl * fk * s; g.save(); g.globalCompositeOperation = 'screen';
    g.fillStyle = rg(fx, fy - hh * .5, 2, hh * 1.6, [`rgba(255,200,120,${.5 * fl})`, 'rgba(255,120,30,0)']); g.fillRect(fx - 400, fy - 500, 800, 800);
    g.beginPath(); g.moveTo(fx - 22 * s, fy); g.bezierCurveTo(fx - 30 * s, fy - hh * .5, fx - 4 * s, fy - hh * .8, fx + Math.sin(t * 7) * 6 * s, fy - hh); g.bezierCurveTo(fx + 10 * s, fy - hh * .7, fx + 30 * s, fy - hh * .4, fx + 22 * s, fy); g.closePath();
    g.fillStyle = lg(0, fy - hh, 0, fy, ['rgba(255,244,190,.96)', 'rgba(255,160,50,.95)', 'rgba(80,120,255,.9)']); g.fill(); g.restore(); L(fx, fy - hh * .4, 900 * fl, '255,170,80', 1.4 * fl, .5); }
  return [fx, fy]; }

// ---- the brain plate: painted once. Per-pixel folds (gyri lit from the upper left, sulci dark), then a few thousand ink strokes along the folds, a broken edge ----
const BRAINTEX = paint(mk(900, 900), (w, h) => { const cx = 450, cy = 470, S_ = 1.25; g.save(); g.translate(cx, cy); g.scale(S_, S_); const B = SP(BRAINP, 3); g.restore();
  const img = g.createImageData(w, h), d = img.data; g.setTransform(S_, 0, 0, S_, cx, cy); const isIn = (x, y) => g.isPointInPath(B, x, y);
  const fold = (x, y) => Math.sin(x * .05 + 2.6 * Math.sin(y * .028) + 1.4 * Math.sin((x + y) * .017)) * Math.cos(y * .046 + 2.2 * Math.sin(x * .021));
  for (let y = 0; y < h; y += 1) for (let x = 0; x < w; x += 1) { if (!isIn(x, y)) continue; const v = fold(x, y), ridge = Math.pow(Math.abs(v), .6), lx = (fold(x - 2, y) - fold(x + 2, y)), ly = (fold(x, y - 2) - fold(x, y + 2)), lit = clamp(.55 + (lx * -.7 + ly * -.7) * 2.2, 0, 1), ed = clamp(1 - Math.hypot((x - cx) / 420, (y - cy) / 360), 0, 1);
    const k = (.25 + .75 * ridge) * (.45 + .55 * lit) * (.55 + .45 * Math.pow(ed, .4)), i = (y * w + x) * 4; d[i] = 120 + 125 * k; d[i + 1] = 60 + 120 * k; d[i + 2] = 70 + 110 * k; d[i + 3] = 255; }
  g.setTransform(1, 0, 0, 1, 0, 0); g.putImageData(img, 0, 0);
  g.save(); g.translate(cx, cy); g.scale(S_, S_); g.clip(B); g.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 5200; i++) { const x = hash(i * 1.37) * w, y = hash(i * 2.91) * h, v = fold(x, y), gx = fold(x + 1, y) - fold(x - 1, y), gy = fold(x, y + 1) - fold(x, y - 1), a = Math.atan2(gy, gx) + Math.PI / 2, l = 5 + 8 * hash(i * 4.4);
    g.strokeStyle = Math.abs(v) < .18 ? `rgba(70,16,26,${.55 + .3 * hash(i)})` : (v > 0 ? `rgba(255,226,220,${.18 + .2 * hash(i * 2)})` : `rgba(120,40,52,${.25 + .2 * hash(i * 3)})`); g.lineWidth = Math.abs(v) < .18 ? 2 : 1.2; g.beginPath(); g.moveTo(x - Math.cos(a) * l, y - Math.sin(a) * l); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  g.globalCompositeOperation = 'multiply'; g.fillStyle = lg(0, 0, w, h, ['rgba(255,255,255,1)', 'rgba(220,200,200,1)', 'rgba(120,90,100,1)']); g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = 'screen'; g.fillStyle = rg(cx - 200, cy - 220, 10, 360, ['rgba(255,220,180,.35)', 'rgba(255,220,180,0)']); g.fillRect(0, 0, w, h); g.restore();
  // broken edge: short ink hairs along the outline
  g.save(); g.translate(cx, cy); g.scale(S_, S_); g.strokeStyle = 'rgba(60,14,22,.85)'; g.lineWidth = 2.2; g.setLineDash([9, 5, 3, 6]); g.stroke(B); g.restore(); });
function ysBrainPlate(x, y, s, t, o = {}) { const rw = o.reward || 0; g.save(); g.translate(x, y); g.scale(s, s);
  cshadow(20, 330, 380, 50, .6);
  // stem and cerebellum behind
  const ST = SP([[60, 130], [120, 140], [130, 300], [110, 420], [64, 420], [56, 260]], 2); g.fillStyle = lg(56, 0, 130, 0, ['#c88a8a', '#8a4a50']); g.fill(ST); g.save(); g.clip(ST); for (let i = 0; i < 24; i++) inkLine([[56, 150 + i * 11], [130, 146 + i * 11]], 1.2, 'rgba(90,30,40,.35)'); g.restore(); g.strokeStyle = '#3a1418'; g.lineWidth = 3; g.stroke(ST);
  const CB = SP([[150, 110], [270, 98], [330, 160], [290, 230], [180, 236], [118, 186]], 3); g.fillStyle = lg(0, 100, 0, 236, ['#d89a9a', '#7a4248']); g.fill(CB); g.save(); g.clip(CB); for (let i = 0; i < 20; i++) inkLine([[110, 110 + i * 7], [330, 100 + i * 7.6]], 1.6, 'rgba(70,20,30,.55)'); g.restore(); g.strokeStyle = '#3a1418'; g.lineWidth = 3; g.stroke(CB);
  g.drawImage(BRAINTEX, -450 / 1.25, -470 / 1.25, 900 / 1.25, 900 / 1.25);
  // the reward path
  const PATH = [[80, 120], [30, 70], [-40, 40], [-110, 30], [-160, 44]];
  if (rw > 0 || o.nic > 0) { const a = Math.max(rw, (o.nic || 0) * .35); g.save(); g.globalCompositeOperation = 'screen'; g.lineCap = 'round'; g.strokeStyle = `rgba(255,200,80,${.3 + .6 * a})`; g.lineWidth = 14 + 16 * a; g.shadowColor = 'rgba(255,180,60,1)'; g.shadowBlur = 50 * a; g.beginPath(); PATH.forEach((q, j) => j ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke(); g.restore();
    for (let i = 0; i < 30; i++) { const ph = ((t * .8 + i / 30) % 1), sg = ph * (PATH.length - 1), k = Math.floor(sg), f = sg - k, p = PATH[k], q = PATH[Math.min(k + 1, PATH.length - 1)]; circ(lerp(p[0], q[0], f) + Math.sin(i * 3) * 9, lerp(p[1], q[1], f) + Math.cos(i * 5) * 9, 5, `rgba(255,236,140,${a})`); }
    g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = rg(-160, 44, 4, 150 * (.5 + rw), [`rgba(255,240,160,${rw})`, 'rgba(255,120,40,0)']); g.fillRect(-340, -130, 360, 360); g.restore(); }
  g.restore(); if (rw > 0) L(x - 160 * s, y + 44 * s, 700 * rw, '255,190,80', 1.2 * rw, .4); }

// ---- graph paper on the bench: cream sheet, blue grid, pencil shading, a red ink sawtooth drawn up to k ----
function ysPaper(x, y, w, h, rot, seed) { g.save(); g.translate(x, y); g.rotate(rot); cshadow(16, h / 2 + 10, w * .55, 40, .55);
  g.beginPath(); g.moveTo(-w / 2, -h / 2); g.lineTo(w / 2, -h / 2 + 4); g.lineTo(w / 2 - 3, h / 2); g.lineTo(-w / 2 + 2, h / 2 - 3); g.closePath(); g.fillStyle = lg(0, -h / 2, 0, h / 2, ['#efe6cf', '#e2d6ba', '#c8b998']); g.fill(); g.save(); g.clip();
  g.strokeStyle = 'rgba(70,110,170,.22)'; g.lineWidth = 1.5; g.beginPath(); for (let i = -w / 2; i < w / 2; i += 30) { g.moveTo(i, -h / 2); g.lineTo(i, h / 2); } for (let j = -h / 2; j < h / 2; j += 30) { g.moveTo(-w / 2, j); g.lineTo(w / 2, j); } g.stroke();
  g.strokeStyle = 'rgba(70,110,170,.4)'; g.lineWidth = 2.5; g.beginPath(); for (let i = -w / 2; i < w / 2; i += 150) { g.moveTo(i, -h / 2); g.lineTo(i, h / 2); } for (let j = -h / 2; j < h / 2; j += 150) { g.moveTo(-w / 2, j); g.lineTo(w / 2, j); } g.stroke();
  for (let i = 0; i < 900; i++) { const px = -w / 2 + hash(i * 1.7 + seed) * w, py = -h / 2 + hash(i * 3.1 + seed) * h; circ(px, py, .8 + hash(i) * 1.4, `rgba(120,96,60,${.08 + .1 * hash(i * 5)})`); }
  stains(-w / 2, -h / 2, w, h, 8, seed); g.fillStyle = lg(-w / 2, 0, w / 2, 0, ['rgba(0,0,0,.18)', 'rgba(0,0,0,0)', 'rgba(0,0,0,.12)']); g.fillRect(-w / 2, -h / 2, w, h); g.restore();
  g.strokeStyle = 'rgba(80,60,30,.6)'; g.lineWidth = 2; g.stroke(); g.restore(); }
function ysInkGraph(t, k, o = {}) { const X0 = 150, X1 = 930, Y0 = 1300, Y1 = 640, BAND = 1150; g.save();
  hatch(X0, BAND, X1, Y0, 12, .8, `rgba(200,40,50,${.25 + .35 * (o.band || 0)})`, 2.5); line([[X0, BAND], [X1, BAND]], 3, 'rgba(190,40,50,.75)');
  line([[X0, Y1 - 30], [X0 + 2, Y0], [X1 + 30, Y0 - 2]], 5, '#1e1a2a');
  const N = 5, f = (u) => { const c = u * N, i = Math.floor(c), v = c - i; return v < .06 ? lerp(.12, 1, v / .06) : 1 - .88 * (1 - Math.exp(-(v - .06) * 4)) / (1 - Math.exp(-3.76)); };
  g.strokeStyle = '#b8141e'; g.lineWidth = 7; g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath(); const M = 320; let last = null;
  for (let j = 0; j <= M * k; j++) { const u = j / M, px = lerp(X0, X1, u) + Math.sin(j * 1.7) * 1.2, py = lerp(Y0, Y1, f(u)) + Math.sin(j * 2.3) * 1.5; j ? g.lineTo(px, py) : g.moveTo(px, py); last = [px, py]; } g.stroke();
  g.strokeStyle = 'rgba(120,10,16,.4)'; g.lineWidth = 2; g.stroke();
  if (last && o.pen !== false) { g.save(); g.translate(last[0], last[1]); g.rotate(-.7); rr(0, -9, 300, 18, 4); fs('#1e2a4a', 3, '#0a0806'); path([[0, -9], [-30, 0], [0, 9]]); g.closePath(); fs('#c8c0b0', 3, '#0a0806'); g.restore(); }
  for (let i = 0; i < N; i++) { const u = i / N + .012; if (u > k) break; const px = lerp(X0, X1, u); g.save(); g.translate(px, Y0 + 50); ysCigT(-35, 0, .23, 0, t, { len: 300 }); g.restore(); }
  g.restore(); }

// ---- the carton of 100, top down: cardboard tray, 10x10 filter ends with cork speckle; tried 0..1 pushes half down into shadow, win 0..1 rings six in green ----
const CARTTIPS = paint(mk(110, 110), (w, h) => { circ(55, 55, 48, '#2a1a0a'); circ(55, 55, 44, rg(40, 40, 4, 50, ['#f6d494', '#d8963a', '#9a5a1a'])); for (let i = 0; i < 260; i++) { const a = hash(i) * TAU, r = 44 * Math.sqrt(hash(i * 3.1)); circ(55 + Math.cos(a) * r, 55 + Math.sin(a) * r, .8 + 1.2 * hash(i * 2), `rgba(110,50,10,${.3 + .4 * hash(i * 5)})`); }
  circ(55, 55, 40, 'rgba(255,255,255,.0)'); g.strokeStyle = 'rgba(255,240,210,.6)'; g.lineWidth = 3; g.beginPath(); g.arc(55, 55, 42, 3.4, 5.2); g.stroke(); g.strokeStyle = 'rgba(60,30,8,.8)'; g.lineWidth = 2; g.beginPath(); g.arc(55, 55, 44, 0, TAU); g.stroke(); });
function ysCarton(t, tr, wn, u0) { const WIN = [7, 23, 41, 58, 76, 92], TRY = i => hash(i * 3.7) < .5 || WIN.includes(i), X0 = 135, Y0 = 520, D = 90;
  cshadow(560, 1510, 520, 60, .6); rr(80, 460, 920, 1020, 18); g.fillStyle = lg(80, 460, 1000, 1480, ['#c8a878', '#a88a5c', '#7a6240']); g.fill(); g.save(); g.clip(); for (let i = 0; i < 300; i++) line([[80 + hash(i) * 920, 460], [80 + hash(i) * 920 + 4, 1480]], 1, 'rgba(90,60,30,.12)'); g.restore(); g.strokeStyle = '#2a1a0a'; g.lineWidth = 5; g.stroke();
  rr(110, 490, 860, 960, 10); g.fillStyle = '#1a100a'; g.fill();
  for (let i = 0; i < 100; i++) { const c = i % 10, r = Math.floor(i / 10), x = X0 + c * D, y = Y0 + r * D + 20, isW = WIN.includes(i), isT = TRY(i), pop = clamp((u0 - (c * .015 + r * .03)) / .25); if (pop <= 0) continue;
    const dn = isT && !isW ? ss(tr) : 0; g.save(); g.translate(x + D / 2 - 10, y + D / 2 - 20); const sc = (1 - .18 * dn) * (.6 + .4 * back(pop, 1.4)); g.scale(sc, sc); g.drawImage(CARTTIPS, -55, -55); if (dn > 0) circ(0, 0, 48, `rgba(10,6,4,${.6 * dn})`);
    if (isW && wn > 0) { const w_ = ss(wn); g.save(); g.globalCompositeOperation = 'screen'; circ(0, 0, 70 * w_, `rgba(46,224,122,${.5 * w_})`); g.restore(); g.strokeStyle = `rgba(46,224,122,${w_})`; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, 52, 0, TAU * w_); g.stroke(); }
    g.restore(); }
  if (wn > 0) L(540, 980, 900, '46,224,122', .5 * wn, .2); }
