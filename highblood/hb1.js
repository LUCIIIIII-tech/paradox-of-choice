// ================= high blood, part 1: the CR at night (hook), the artery under pressure, the heart. Screen space, plate-drawn. =================

// ---- the CR: small square wall tiles, a red timba under the gripo, a blue tabo floating, a phone face down on the wet floor ----
// wall tiles: 120 px squares, each glazed a slightly different blue-white, grout dark, a glint on the top-left of each
const CRWALL = paint(mk(1400, 1700), (w, h) => { g.fillStyle = '#2a3036'; g.fillRect(0, 0, w, h); const T_ = 118;
  for (let j = 0; j * T_ < h; j++) for (let i = 0; i * T_ < w; i++) { const x = i * T_ + 4, y = j * T_ + 4, v = hash(i * 3.1 + j * 7.7), band = j === 8;
    g.fillStyle = band ? lg(x, y, x + 110, y + 110, ['#2a5a8a', '#1e4a76']) : lg(x, y, x + 110, y + 110, [`rgb(${200 + v * 20},${214 + v * 16},${222 + v * 12})`, `rgb(${176 + v * 20},${190 + v * 16},${204 + v * 12})`]); rr(x, y, T_ - 8, T_ - 8, 6); g.fill();
    g.fillStyle = 'rgba(255,255,255,.35)'; rr(x + 8, y + 8, 40, 10, 5); g.fill(); g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(x, y + T_ - 16, T_ - 8, 8);
    if (hash(i * 5.3 + j * 2.1) > .8) { g.strokeStyle = 'rgba(60,50,40,.4)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x + 10 + 80 * hash(i + j), y); g.lineTo(x + 30 + 60 * hash(i * 2 + j), y + T_ - 8); g.stroke(); } }      // hairline cracks
  for (let i = 0; i < 40; i++) { const x = hash(i * 3.3) * w, y = 900 + hash(i * 5.1) * 800; g.fillStyle = `rgba(60,70,50,${.08 + .12 * hash(i)})`; ell(x, y, 30 + 60 * hash(i * 2), 10 + 40 * hash(i * 4)); g.fill(); }   // mildew low on the wall
  stains(0, 0, w, 900, 20, 81); });
// the gripo: a chrome tap on a pipe stub, a drop forming and falling
function gripo(x, y, t) { rr(x - 70, y - 16, 70, 32, 6); fs(lg(0, y - 16, 0, y + 16, ['#f0f4f8', '#8a9098', '#3a4048']), 2.5, '#141820');
  rr(x - 10, y - 34, 70, 60, 14); fs(lg(0, y - 34, 0, y + 26, ['#ffffff', '#a8b0b8', '#4a5058']), 2.5, '#141820'); rr(x + 10, y - 70, 30, 40, 6); fs(lg(x + 10, 0, x + 40, 0, ['#c8d0d8', '#ffffff', '#6a7078']), 2, '#141820');
  rr(x - 50, y - 92, 130, 26, 12); fs(lg(0, y - 92, 0, y - 66, ['#ffffff', '#8a9098']), 2, '#141820');
  g.beginPath(); g.moveTo(x + 40, y + 10); g.quadraticCurveTo(x + 96, y + 10, x + 96, y + 60); g.lineTo(x + 74, y + 60); g.quadraticCurveTo(x + 74, y + 30, x + 40, y + 30); g.closePath(); fs(lg(x + 40, 0, x + 96, 0, ['#e8eef4', '#7a828a']), 2.5, '#141820');
  line([[x - 2, y - 30], [x + 50, y - 30]], 3, 'rgba(255,255,255,.9)'); }
// a drop leaving the spout every 1.1 s: swells, lets go, falls under gravity (g = 9.8 m/s^2 at ~1500 px/m)
function drip(x, y0, yHit, t) { const P = 1.1, u = t % P, grow = Math.min(1, u / .7), fallT = u - .7, r = 5 + 5 * grow;
  if (fallT < 0) { ell(x, y0 + r * .6, r * .8, r); g.fillStyle = 'rgba(210,230,245,.8)'; g.fill(); circ(x - 2, y0 + r * .3, 2, '#fff'); return -1; }
  const y = y0 + 10 + .5 * 9.8 * 1500 * fallT * fallT; if (y < yHit) { ell(x, y, 5, 9); g.fillStyle = 'rgba(210,230,245,.85)'; g.fill(); circ(x - 1.5, y - 3, 1.6, '#fff'); return -1; }
  return Math.sqrt(2 * (yHit - y0 - 10) / (9.8 * 1500)) + .7;   // when (in the cycle) it hit, for the ripple
}
// ripple rings on the water surface (an ellipse in perspective), each ring expands and fades
function ripples(cx, cy, rx, ry, hits, t) { g.save(); g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, TAU); g.clip(); for (const [hx, ht] of hits) { const u = t - ht; if (u < 0 || u > 1.6) continue;
    for (let k = 0; k < 3; k++) { const r = (u - k * .12) * 220; if (r <= 0) continue; g.strokeStyle = `rgba(230,240,250,${.5 * (1 - u / 1.6)})`; g.lineWidth = 2.5; g.beginPath(); g.ellipse(hx, cy, r, r * ry / rx, 0, 0, TAU); g.stroke(); } } g.restore(); }
// the timba: a red plastic pail, slightly tapered, moulded rings, a wire handle; water inside with the light on it
function timba(x, yb, t, o = {}) { const wt = 470, wb = 380, h = 460, yt = yb - h, ry = 46;
  const body = new Path2D(); body.moveTo(x - wt / 2, yt); body.lineTo(x - wb / 2, yb - 20); body.quadraticCurveTo(x, yb + 30, x + wb / 2, yb - 20); body.lineTo(x + wt / 2, yt); body.closePath();
  g.fillStyle = 'rgba(0,0,0,.45)'; ell(x + 30, yb + 10, wb * .62, 40); g.fill();
  g.fillStyle = lg(x - wt / 2, 0, x + wt / 2, 0, ['#5a0a0e', '#b8202a', '#e8404a', '#c02a32', '#4a0608']); g.fill(body);
  g.save(); g.clip(body); for (let k = 0; k < 5; k++) { const y = yt + 60 + k * 80; g.strokeStyle = 'rgba(40,0,4,.5)'; g.lineWidth = 5; g.beginPath(); g.ellipse(x, y, wt / 2 - k * 9, 30, 0, 0, Math.PI); g.stroke(); g.strokeStyle = 'rgba(255,160,160,.25)'; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y - 4, wt / 2 - k * 9, 30, 0, .3, Math.PI - .3); g.stroke(); }
  grain(x - wt / 2, yt, wt, h, 300, 'rgba(60,0,4,A)', 1, 5); g.fillStyle = 'rgba(255,220,220,.22)'; g.fillRect(x - wt * .28, yt, 40, h); g.restore(); g.strokeStyle = '#2a0204'; g.lineWidth = 3.5; g.stroke(body);
  // the water: dark with the bulb's reflection, a rim inside
  ell(x, yt, wt / 2, ry); g.fillStyle = '#3a0a0e'; g.fill(); ell(x, yt + 8, wt / 2 - 14, ry - 8); g.fillStyle = lg(0, yt - ry, 0, yt + ry, ['#1a2a36', '#2a4458', '#122230']); g.fill();
  g.save(); ell(x, yt + 8, wt / 2 - 14, ry - 8); g.clip(); g.globalCompositeOperation = 'screen'; g.fillStyle = rg(x - 60, yt, 4, 120, ['rgba(255,240,210,.55)', 'rgba(255,240,210,0)']); g.fillRect(x - 200, yt - 60, 400, 120); g.restore();
  ripples(x, yt + 8, wt / 2 - 14, ry - 8, o.hits || [], t);
  ell(x, yt, wt / 2, ry); g.strokeStyle = '#e8505a'; g.lineWidth = 12; g.stroke(); g.strokeStyle = '#2a0204'; g.lineWidth = 2.5; g.stroke(); line([[x - wt / 2 + 30, yt - 20], [x - 40, yt - ry + 2]], 3, 'rgba(255,200,200,.6)');
  // wire handle with plastic grip, resting down on the far side
  g.strokeStyle = '#1a1a1a'; g.lineWidth = 6; g.beginPath(); g.moveTo(x - wt / 2 + 6, yt - 4); g.quadraticCurveTo(x, yt - 150, x + wt / 2 - 6, yt - 4); g.stroke(); g.strokeStyle = '#8a9098'; g.lineWidth = 3; g.stroke();
  rr(x - 50, yt - 92, 100, 22, 10); fs('#d8d8d8', 2, '#1a1a1a');
  return { x, yt, rx: wt / 2 - 14, ry: ry - 8 }; }
// the tabo: a blue plastic dipper, bowl and handle. pose: {x, y, rot}
function tabo(x, y, rot, s = 1) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  rr(60, -26, 210, 40, 16); fs(lg(0, -26, 0, 14, ['#6ab0f0', '#1a6ac0', '#0a3a78']), 3, '#06203e'); line([[80, -16], [250, -16]], 3, 'rgba(255,255,255,.45)');
  const b = new Path2D(); b.moveTo(-120, -40); b.lineTo(120, -40); b.quadraticCurveTo(130, 90, 0, 100); b.quadraticCurveTo(-130, 90, -120, -40); g.fillStyle = lg(-120, 0, 120, 0, ['#0a3a78', '#2a80d8', '#7ac0f8', '#1a6ac0', '#062a5a']); g.fill(b); g.strokeStyle = '#06203e'; g.lineWidth = 3; g.stroke(b);
  ell(0, -40, 120, 22); g.fillStyle = '#0a3a78'; g.fill(); g.strokeStyle = '#8ac8ff'; g.lineWidth = 6; g.stroke(); g.strokeStyle = '#06203e'; g.lineWidth = 2; g.stroke(); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(-70, -30, 18, 110);
  g.restore(); }
// the tabo knocked off: a parabola with spin, then lying on the floor
function taboAt(t, t0) { const u = t - t0; if (u < 0) return { x: 700, y: 1080 + Math.sin(t * 1.4) * 4, rot: -.06 + Math.sin(t * 1.1) * .03 };
  const vx = 380, vy = -500, gg = 9.8 * 1500, tl = .55; if (u < tl) return { x: 700 + vx * u, y: 1080 + vy * u + .5 * gg * u * u * .5, rot: -.06 + u * 7 };
  const b = Math.exp(-(u - tl) * 6); return { x: 700 + vx * tl + 30 * (1 - b), y: 1660 - Math.abs(Math.sin((u - tl) * 18)) * 40 * b, rot: -.06 + tl * 7 + .3 * (1 - b) }; }
// his shadow thrown on the tiles by the bulb: head and shoulders, standing, then sliding down the wall and tipping sideways
const SHADC = mk(700, 1100);
function wallShadow(t, nt) { const u = Math.max(0, t - nt + .15), k = ss(clamp(u / 1.1)); const c = SHADC.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 700, 1100); c.filter = 'blur(10px)'; c.fillStyle = '#000';
  c.beginPath(); c.ellipse(350, 220, 95, 120, 0, 0, TAU); c.fill(); c.beginPath(); c.moveTo(130, 1100); c.bezierCurveTo(110, 520, 190, 400, 300, 360); c.lineTo(400, 360); c.bezierCurveTo(520, 400, 600, 520, 580, 1100); c.fill();
  c.lineCap = 'round'; c.lineWidth = 70; c.strokeStyle = '#000'; c.beginPath(); c.moveTo(540, 470); c.quadraticCurveTo(640, 300, 620 - 80 * k, 120 + 300 * k); c.stroke(); c.filter = 'none';   // the arm up on the wall, giving way
  g.save(); g.globalAlpha = .5 - .1 * k; g.globalCompositeOperation = 'multiply'; g.translate(820 + 60 * k, 260 + 620 * k * k); g.rotate(.5 * k); g.drawImage(SHADC, -350, 0); g.restore(); }
function crSet(t, o = {}) { const nt = o.fall || 99;
  g.fillStyle = '#0c0e12'; g.fillRect(-400, -400, 1900, 2800); g.drawImage(CRWALL, -160, -200); wallShadow(t, nt);
  // floor: grey anti-slip tiles in perspective, wet
  g.fillStyle = lg(0, 1500, 0, 2300, ['#3a3e44', '#24282c']); g.fillRect(-400, 1500, 1900, 900); for (let i = -8; i <= 8; i++) line([[540 + i * 90, 1500], [540 + i * 260, 2300]], 3, 'rgba(10,12,14,.7)'); for (const y of [1560, 1660, 1800, 2000]) line([[-400, y], [1500, y]], 3, 'rgba(10,12,14,.6)');
  speckle(-400, 1500, 1900, 800, 33); g.save(); g.globalCompositeOperation = 'screen'; for (let i = 0; i < 14; i++) { g.fillStyle = `rgba(200,220,240,${.06 + .06 * hash(i)})`; ell(hash(i * 3.3) * 1300 - 100, 1560 + hash(i * 5.5) * 500, 60 + 90 * hash(i * 2), 8); g.fill(); } g.restore();
  // the floor drain and the phone face down, screen light leaking at its edge
  circ(260, 1780, 46, '#5a5e64'); for (let k = -3; k <= 3; k++) line([[260 + k * 11, 1748], [260 + k * 11, 1812]], 4, '#0a0c0e');
  const ph = t > nt ? Math.min(1, (t - nt) / .3) : 0; g.save(); g.translate(lerp(380, 300, ph), lerp(1650, 1700, ph)); g.rotate(-.3 + ph * .5); g.scale(1, .5); rr(-70, -130, 140, 260, 22); fs('#0e0e12', 3, '#000'); rr(-60, -118, 120, 236, 14); g.fillStyle = lg(0, -118, 0, 118, ['#5a80d8', '#2a4aa8']); g.fill(); for (let k = 0; k < 4; k++) { g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(-44, -90 + k * 40, 88 - (k % 2) * 30, 14); } g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-40, -60); g.lineTo(10, 20); g.lineTo(-20, 90); g.stroke(); g.restore(); L(lerp(380, 300, ph), lerp(1650, 1700, ph), 260, '120,160,255', .9, .3);
  gripo(330, 620, t);
  const hits = []; for (let c = Math.floor(t / 1.1) - 2; c <= Math.floor(t / 1.1); c++) { if (c < 0) continue; const tc = c * 1.1; const r = drip(426, 680, 1100, tc + 1.09); hits.push([426, tc + .95]); }
  drip(426, 680, 1090, t);
  timba(560, 1640, t, { hits });
  const tb = taboAt(t, nt + .05); if (t < nt + .05) tabo(tb.x, tb.y, tb.rot, .9);
  if (t >= nt + .05) tabo(tb.x, tb.y, tb.rot, .9);
  // splash where the tabo lands
  const sp = t - (nt + .6); if (sp > 0 && sp < .7) for (let i = 0; i < 14; i++) { const a = -Math.PI * (.1 + .8 * hash(i)), v = 300 + 500 * hash(i * 3), x = 905 + Math.cos(a) * v * sp, y = 1660 + Math.sin(a) * v * sp + .5 * 9.8 * 900 * sp * sp; circ(x, y, 4 + 4 * hash(i * 2), `rgba(210,230,250,${.8 * (1 - sp / .7)})`); }
  // the one bulb in the ceiling
  L(470, 200, 1100, '255,226,180', flick(t), .25); L(560, 1300, 700, null, .7); }

// ---- the artery, cut lengthwise: three wall layers, red cells streaming, the wall stretching with each beat ----
// the beat: a pressure pulse every 60/72 s, sharp rise, slow fall
const hbBeat = (t, bpm = 72) => { const u = (t * bpm / 60) % 1; return u < .12 ? ss(u / .12) : Math.exp(-(u - .12) * 5); };
function artery(t, o = {}) { const p = hbBeat(t, o.bpm || 72), hp = o.press || 1, R = 330 + 26 * p * hp, ax = 540, ang = -.32;
  g.fillStyle = lg(0, -400, 0, 2400, ['#1a0608', '#2a0a0e', '#120406']); g.fillRect(-400, -400, 1900, 2800);
  for (let i = 0; i < 26; i++) { const bx = hash(i * 3.3) * 1500 - 200, by = hash(i * 5.1) * 2400 - 300, r = 60 + 160 * hash(i * 7.7); g.fillStyle = rg(bx, by, r * .4, r, [`rgba(${150 + 60 * hash(i)},40,50,.16)`, 'rgba(0,0,0,0)']); g.beginPath(); g.arc(bx, by, r, 0, TAU); g.fill(); }   // tissue, out of focus
  g.save(); g.translate(ax, 960); g.rotate(ang);
  // outer layer (adventitia): loose collagen, pale, fibrous strokes
  const lay = (r0, cols) => { g.fillStyle = lg(0, -r0, 0, r0, cols); g.fillRect(-1400, -r0, 2800, 2 * r0); };
  lay(R + 120, ['#c88a7a', '#e8a898', '#b07060', '#e8a898', '#a06050']);
  g.save(); g.beginPath(); g.rect(-1400, -R - 120, 2800, 240 + 2 * R); g.clip(); for (let i = 0; i < 400; i++) { const x = -1400 + hash(i * 1.7) * 2800, side = hash(i * 3.1) > .5 ? 1 : -1, y = side * (R + 10 + 105 * hash(i * 5.3)); g.strokeStyle = `rgba(${hash(i) > .5 ? '255,220,200' : '110,40,30'},.35)`; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 30, y + 10 * Math.sin(i), x + 60 + 40 * hash(i * 2), y + 6 * side); g.stroke(); } g.restore();
  // middle layer (media): smooth muscle, rings of fibres, darker red
  lay(R + 40, ['#8a2028', '#c03a40', '#7a1a20', '#c03a40', '#6a1418']);
  for (const sd of [-1, 1]) for (let i = 0; i < 90; i++) { const x = -1400 + i * 32 + (t * 0) % 32; g.strokeStyle = 'rgba(60,8,12,.45)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, sd * (R + 2)); g.quadraticCurveTo(x + 10, sd * (R + 22), x + 4, sd * (R + 40)); g.stroke(); }
  // inner lining (intima): thin, glossy
  lay(R + 4, ['#f0b0a8', '#f8d0c8', '#f0b0a8']);
  // the lumen: blood, dark red, with the cells flowing
  lay(R - 4, ['#4a0408', '#8a0e16', '#a01820', '#8a0e16', '#4a0408']);
  const sp = 260 + 180 * p; for (let i = 0; i < 110; i++) { const lane = (hash(i * 3.3) * 2 - 1) * (R - 50), ph = hash(i * 7.1) * 2800, x = ((ph + t * sp * (1 - Math.abs(lane) / R * .6)) % 2800) - 1400, rr_ = 34 + 10 * hash(i * 2.2), tilt = Math.sin(t * .8 + i) * .9;
    g.save(); g.translate(x, lane); g.rotate(tilt); g.scale(1, .35 + .65 * Math.abs(Math.cos(t * .6 + i)));      // biconcave disc turning as it tumbles
    g.fillStyle = rg(-rr_ * .2, -rr_ * .2, 2, rr_, ['#ff6a6a', '#d82a30', '#8a0a10']); g.beginPath(); g.arc(0, 0, rr_, 0, TAU); g.fill(); g.fillStyle = 'rgba(90,0,6,.55)'; g.beginPath(); g.arc(0, 0, rr_ * .45, 0, TAU); g.fill(); g.strokeStyle = 'rgba(255,150,150,.6)'; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, rr_ * .82, Math.PI * 1.1, Math.PI * 1.7); g.stroke(); g.restore(); }
  // the plaque: a yellowish bulge on the lining that starts to glow at o.plaque
  if (o.plaque) { const k = o.plaque; g.save(); g.translate(120, -R - 4); const pl = new Path2D(); pl.moveTo(-220, 0); pl.bezierCurveTo(-120, 0, -80, 110 * k, 0, 120 * k); pl.bezierCurveTo(80, 110 * k, 120, 0, 220, 0); pl.closePath(); g.fillStyle = lg(0, 0, 0, 120, ['#e8c878', '#c8a050', '#a07a38']); g.fill(pl); g.save(); g.clip(pl); grain(-220, 0, 440, 130, 200, 'rgba(120,80,20,A)', 0, 3); g.restore(); g.strokeStyle = '#5a3a10'; g.lineWidth = 2.5; g.stroke(pl); g.restore(); }
  g.restore();
  // a few cells right in front of the lens, out of focus: depth
  g.save(); g.filter = 'blur(14px)'; for (let i = 0; i < 6; i++) { const x = ((hash(i * 9.1) * 1800 + t * (420 + 200 * p)) % 1800) - 300, y = 300 + hash(i * 4.4) * 1300, r = 90 + 50 * hash(i); g.fillStyle = rg(x - r * .2, y - r * .2, 4, r, ['rgba(255,110,110,.8)', 'rgba(200,30,40,.75)', 'rgba(120,10,16,.6)']); g.beginPath(); g.ellipse(x, y, r, r * .55, -.32, 0, TAU); g.fill(); } g.restore();
  L(380, 500, 900, '255,200,180', 1, .18); L(700, 1300, 800, null, .8); }

// ---- the heart, as an anatomy plate: muscle with fibre strokes, the coronary vessels, fat along the grooves, the aorta and vessels on top ----
function heartPlate(x, y, s, t, o = {}) { const p = hbBeat(t, o.bpm || 72), sq = 1 - .045 * p; g.save(); g.translate(x, y); g.scale(s * (1 + .02 * p), s * sq);
  // great vessels behind
  const tube = (pts, w, c1, c2) => { g.lineCap = 'round'; g.strokeStyle = '#1a0406'; g.lineWidth = w + 8; path(pts); g.stroke(); g.strokeStyle = c1; g.lineWidth = w; path(pts); g.stroke(); g.strokeStyle = c2; g.lineWidth = w * .3; path(pts.map(q => [q[0] - w * .2, q[1]])); g.stroke(); };
  tube([[60, -260], [70, -400], [-40, -480], [-160, -430], [-190, -330]], 110, '#c84048', 'rgba(255,190,180,.5)');          // aortic arch
  for (const [bx, by] of [[-30, -470], [30, -470], [-100, -470]]) tube([[bx, by], [bx + 10, by - 120]], 40, '#c84048', 'rgba(255,190,180,.4)');
  tube([[-120, -250], [-180, -340], [-280, -360]], 90, '#4a5aa8', 'rgba(200,210,255,.4)');                                        // pulmonary trunk (blue: low-oxygen blood)
  tube([[200, -200], [250, -380]], 90, '#4a5aa8', 'rgba(200,210,255,.4)');                                                          // vena cava
  // the muscle
  const H = new Path2D(); H.moveTo(-60, -260); H.bezierCurveTo(-300, -280, -380, -60, -300, 120); H.bezierCurveTo(-220, 300, -60, 400, 60, 470); H.bezierCurveTo(200, 340, 330, 160, 320, -40); H.bezierCurveTo(310, -200, 170, -290, 40, -250); H.closePath();
  g.fillStyle = rg(-80, -80, 20, 520, ['#e06058', '#b8303a', '#7a141c', '#4a0a10']); g.fill(H);
  g.save(); g.clip(H); for (let i = 0; i < 520; i++) { const a = hash(i * 1.3) * TAU, r = 60 + 420 * hash(i * 2.9), sx = -20 + Math.cos(a) * r * .7, sy = 80 + Math.sin(a) * r, d = .4 + .8 * hash(i * 4.1);
      g.strokeStyle = hash(i * 5.5) > .7 ? `rgba(255,180,170,${.35 * d})` : `rgba(50,4,8,${.5 * d})`; g.lineWidth = 1.2 + 1.6 * hash(i * 6.6); g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(sx + 20, sy + 30, sx + 10 + 30 * hash(i), sy + 50 + 30 * hash(i * 7)); g.stroke(); }   // spiral muscle fibres
    // fat along the groove and the coronary arteries in it
    g.fillStyle = 'rgba(240,210,140,.75)'; g.beginPath(); g.moveTo(-40, -250); g.bezierCurveTo(-10, -80, 10, 200, 60, 470); g.lineTo(100, 470); g.bezierCurveTo(60, 200, 40, -80, 20, -250); g.fill(); grain(-60, -260, 180, 740, 160, 'rgba(160,120,50,A)', 1, 9);
    const cor = (pts, w) => { g.strokeStyle = '#3a0408'; g.lineWidth = w + 4; path(pts); g.stroke(); g.strokeStyle = '#d0303a'; g.lineWidth = w; path(pts); g.stroke(); g.strokeStyle = 'rgba(255,200,190,.5)'; g.lineWidth = w * .3; path(pts); g.stroke(); };
    cor([[-10, -240], [0, -60], [30, 160], [70, 440]], 14); cor([[0, -60], [-120, 20], [-220, 120]], 9); cor([[30, 160], [150, 200], [240, 160]], 9); cor([[-120, 20], [-170, 180], [-130, 300]], 6); cor([[100, -200], [200, -100], [280, 20]], 9);
    g.strokeStyle = 'rgba(70,90,170,.8)'; g.lineWidth = 7; path([[-60, -200], [-200, -60], [-260, 80]]); g.stroke();                                // a cardiac vein
    g.fillStyle = 'rgba(255,220,210,.25)'; ell(-140, -120, 120, 70, -.6); g.fill(); g.restore();
  g.strokeStyle = '#2a0408'; g.lineWidth = 5; g.stroke(H); g.restore();
  L(x - 150 * s, y - 200 * s, 900 * s, '255,200,180', 1, .2); L(x, y + 200 * s, 700 * s, null, .7); }
