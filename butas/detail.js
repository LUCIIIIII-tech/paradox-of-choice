
// ================= detail pass: hero close-ups in the daga manner =================
// ---------- packed earth seen close, low golden sun from the left ----------
const GRTEX = paint(mk(1600, 1400), (w, h) => { g.translate(260, 0);
  g.fillStyle = lg(0, 0, 0, 1400, ['#7a5634', '#5e3e22', '#3a2412']); g.fillRect(-260, 0, 1600, 1400);
  grain(-260, 0, 1600, 1400, 1800, 'rgba(0,0,0,A)', 0, 81); grain(-260, 0, 1600, 1400, 700, 'rgba(255,220,160,A)', 0, 83);
  for (let i = 0; i < 900; i++) { const y = hash(i * 2.7) * 1400, d = .4 + .6 * y / 1400; pebble(-250 + hash(i * 1.9) * 1580, y, (2 + 9 * hash(i * 3.1)) * d, ['#9a7650', '#7a5a38', '#b08a60', '#5a3e24'][i % 4], i); }
  for (let i = 0; i < 26; i++) { let x = -240 + hash(i * 4.1) * 1560, y = hash(i * 6.7) * 1300; g.strokeStyle = 'rgba(20,10,4,.6)'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (hash(i * 9 + k) - .5) * 90; y += 10 + 30 * hash(i + k); g.lineTo(x, y); } g.stroke(); }
  for (let i = 0; i < 4; i++) { const x = 60 + i * 300 + hash(i) * 80, y = 300 + hash(i * 3) * 800; g.save(); g.translate(x, y); g.rotate(-.3 + hash(i * 5) * .6); for (let k = 0; k < 7; k++) { ell(-50 + k * 16, -20 + Math.sin(k) * 6, 9, 14); g.fillStyle = 'rgba(30,16,6,.35)'; g.fill(); } g.restore(); }
  for (let i = 0; i < 220; i++) { const x = -260 + hash(i * 3.9) * 1600, y = hash(i * 7.3) < .5 ? hash(i * 2.2) * 60 : 1340 + hash(i * 2.2) * 60, l = 30 + 50 * hash(i); for (let k = 0; k < 3; k++) curve([x + k * 6, y], [x + k * 6 + (hash(i + k) - .5) * 20, y - l * .5], [x + k * 10 + (hash(i * 2 + k) - .5) * 40, y - l], 3, k ? '#5a7a2a' : '#3a5a1a'); }
});
function clod(x, y, r, rot, lit = 1) { g.save(); g.translate(x, y); g.rotate(rot); g.beginPath(); for (let k = 0; k <= 11; k++) { const a = k / 11 * TAU, rr_ = r * (.7 + .3 * hash(k * 3.3 + r)); k ? g.lineTo(Math.cos(a) * rr_ * 1.2, Math.sin(a) * rr_) : g.moveTo(Math.cos(a) * rr_ * 1.2, Math.sin(a) * rr_); } g.closePath();
  g.fillStyle = lg(-r, -r, r, r, ['#9a7048', '#6a4426', '#3a2210']); g.fill(); g.strokeStyle = INKC; g.lineWidth = Math.max(2, r * .08); g.stroke(); g.save(); g.clip(); g.fillStyle = `rgba(255,210,140,${.35 * lit})`; ell(-r * .5, -r * .4, r * .7, r * .35); g.fill(); hatch(-r * 1.3, 0, r * 1.3, r, Math.max(4, r * .18), .7, 'rgba(20,10,4,.45)', 1.5); for (let k = 0; k < 6; k++) circ((hash(k * 7 + r) - .5) * r * 1.6, (hash(k * 3 + r) - .5) * r, r * .08, '#c8a070'); g.restore(); g.restore(); }
// a fist closed around a round handle, seen from the side; dir 1 = knuckles to the right
function fist(x, y, u, rot = 0, o = {}) { g.save(); g.translate(x, y); g.rotate(rot); if (o.flip) g.scale(-1, 1);
  if (o.sleeve !== false) sleeve(-u * 2.6, u * .25, -u * .35, u * .1, u * .64);
  const P = () => { g.beginPath(); g.moveTo(-u * .42, -u * .2); g.bezierCurveTo(-u * .1, -u * .34, u * .2, -u * .3, u * .32, -u * .16); g.bezierCurveTo(u * .42, 0, u * .4, u * .22, u * .24, u * .3); g.bezierCurveTo(0, u * .38, -u * .3, u * .36, -u * .44, u * .26); g.closePath(); };
  P(); g.fillStyle = lg(0, -u * .34, 0, u * .38, [SKH.hi, SKH.mid, SKH.lo]); g.fill(); g.strokeStyle = SKH.ink; g.lineWidth = 4; g.stroke();
  g.save(); P(); g.clip(); hatch(-u * .5, u * .1, u * .45, u * .4, Math.max(5, u * .03), .5, 'rgba(90,50,34,.35)', 2); g.strokeStyle = 'rgba(90,110,130,.22)'; g.lineWidth = u * .02; g.beginPath(); g.moveTo(-u * .38, -u * .1); g.quadraticCurveTo(-u * .1, -u * .18, u * .12, -u * .2); g.stroke(); g.restore();
  // four curled fingers wrapping the handle, knuckles proud
  for (let i = 0; i < 4; i++) { const fx = u * (.22 - i * .02), fy = -u * .2 + i * u * .14; finger([fx, fy], -.15, [u * .2, u * .14, u * .11], [0, 1.45, 1.35], u * .14, { lx: -1, knuckle: 1 }); circ(fx + u * .02, fy, u * .045, 'rgba(255,236,214,.5)'); }
  finger([-u * .1, -u * .26], -.25, [u * .2, u * .16], [0, .55], u * .15, { nail: 1, lx: -1 });
  g.restore(); }
function shovelBig(x, y, s, rot, t) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  rr(-16, -1100, 32, 1050, 12); g.fillStyle = lg(-16, 0, 16, 0, ['#5a3414', '#a8743a', '#6a4018']); g.fill(); g.strokeStyle = INKC; g.lineWidth = 5; g.stroke(); g.save(); g.beginPath(); g.rect(-16, -1100, 32, 1050); g.clip(); for (let k = 0; k < 30; k++) curve([-14 + hash(k) * 28, -1100 + k * 36], [-10 + hash(k * 3) * 20, -1080 + k * 36], [-14 + hash(k * 7) * 28, -1050 + k * 36], 1.5, 'rgba(40,20,6,.5)'); g.restore();
  rr(-30, -80, 60, 70, 8); fs(lg(-30, 0, 30, 0, ['#4a4e54', '#b8bec6', '#4a4e54']), 4, INKC); for (let k = 0; k < 3; k++) circ(0, -64 + k * 22, 5, '#2a2a2e');
  const B = () => { g.beginPath(); g.moveTo(-120, -20); g.lineTo(120, -20); g.bezierCurveTo(130, 120, 70, 230, 0, 270); g.bezierCurveTo(-70, 230, -130, 120, -120, -20); g.closePath(); };
  B(); g.fillStyle = lg(-120, 0, 120, 0, ['#3e4248', '#9aa0a8', '#d8dde4', '#6a6e74']); g.fill(); g.strokeStyle = INKC; g.lineWidth = 6; g.stroke();
  g.save(); B(); g.clip(); for (let k = 0; k < 40; k++) line([[-110 + hash(k) * 220, -10 + hash(k * 3) * 260], [-110 + hash(k) * 220 + 30 * (hash(k * 5) - .5), -10 + hash(k * 3) * 260 + 6]], 1.5, 'rgba(30,30,34,.5)'); g.fillStyle = 'rgba(110,70,36,.85)'; g.beginPath(); g.moveTo(-130, 150); g.bezierCurveTo(-60, 120, 60, 170, 130, 130); g.lineTo(130, 300); g.lineTo(-130, 300); g.closePath(); g.fill(); g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgba(255,230,180,.35)'; g.fillRect(-90, -10, 26, 180); g.restore();
  g.restore(); }
// the close-up dig: the blade bites, lifts, and throws; clods fly in arcs and land
function digCloseup(t, o = {}) { const cyc = (t * .7) % 1, bite = sm(cyc, 0, .35), lift = sm(cyc, .35, .7), back_ = sm(cyc, .7, 1);
  // blurred yard behind, low sun
  g.save(); g.translate(-300, -620); g.scale(1.55, 1.55); yard(t); g.restore(); dof(5); g.fillStyle = 'rgba(40,20,10,.2)'; g.fillRect(-400, -400, 1900, 2800);
  // the ground plane, close
  g.save(); g.beginPath(); g.moveTo(-400, 760); g.quadraticCurveTo(540, 700, 1500, 760); g.lineTo(1500, 2400); g.lineTo(-400, 2400); g.closePath(); g.clip(); g.drawImage(GRTEX, -260 - 140, 700, 1880, 1650); g.restore();
  g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.moveTo(-400, 760); g.quadraticCurveTo(540, 700, 1500, 760); g.lineTo(1500, 800); g.quadraticCurveTo(540, 740, -400, 800); g.closePath(); g.fill();
  // the hole: lip of turned earth, strata visible inside, black depth
  const hx = 560, hy = 1240, hr = 330; for (let i = 0; i < 26; i++) { const a = i / 26 * TAU; clod(hx + Math.cos(a) * hr * 1.2, hy + Math.sin(a) * hr * .44 - 10, 22 + 22 * hash(i), a, .9); }
  ell(hx, hy, hr, hr * .36); g.fillStyle = '#2a180a'; g.fill(); g.save(); ell(hx, hy, hr, hr * .36); g.clip(); for (let k = 0; k < 6; k++) { ell(hx, hy + 22 + k * 22, hr * (1 - k * .06), hr * .36 * (1 - k * .06)); g.fillStyle = ['#5a3a20', '#7a5030', '#9a8060', '#4a5a64', '#4a4640', '#1a0e06'][k]; g.fill(); g.strokeStyle = 'rgba(10,6,2,.6)'; g.lineWidth = 2; g.stroke(); } ell(hx, hy + 150, hr * .7, hr * .25); g.fillStyle = rg(hx, hy + 150, 0, hr * .7, ['#000', '#0a0603']); g.fill(); g.restore(); ell(hx, hy, hr, hr * .36); g.strokeStyle = INKC; g.lineWidth = 6; g.stroke();
  // spoil heap, right
  for (let i = 0; i < 40; i++) clod(900 + (hash(i * 3.3) - .5) * 300, 1060 - Math.pow(hash(i * 5.1), .6) * 200 + (hash(i) - .5) * 60, 18 + 26 * hash(i * 2.7), hash(i) * 6, 1);
  // clods in the air: thrown on each lift
  if (lift > 0 && lift < 1) for (let i = 0; i < 9; i++) { const p = lift, vx = 260 + 220 * hash(i), vy = -700 - 300 * hash(i * 3); clod(560 + vx * p, 1180 + vy * p + 1400 * p * p, 14 + 16 * hash(i * 5), p * 8 + i, 1); }
  // the shovel and two hands, close; it pushes in, levers, swings back
  const sx = lerp(600, 640, lift) - back_ * 40, sy = lerp(lerp(1060, 1260, bite), 880, lift) + back_ * 180, rot = lerp(lerp(-.12, -.08, bite), -.7, lift) + back_ * .58;
  shovelBig(sx, sy, 1.0, rot, t);
  const hp = (d) => [sx + Math.sin(-rot) * -d * 1, sy - Math.cos(rot) * d]; const h1 = hp(560), h2 = hp(980);
  fist(h1[0] - 20, h1[1], 260, rot + Math.PI / 2 - .1, { flip: 0 }); fist(h2[0] - 10, h2[1], 250, rot + Math.PI / 2, {});
  // dust kicked up at the bite
  if (bite > .6 && lift < .3) for (let i = 0; i < 12; i++) { const p = (t * 1.5 + i / 12) % 1; circ(580 + (hash(i) - .5) * 200 * p, 1240 - p * 120, 10 + 30 * p, `rgba(200,170,120,${.35 * (1 - p)})`); }
  // the low sun: warm wash from the left, long shadows to the right
  g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = lg(-300, 0, 1300, 0, ['rgba(255,190,110,.32)', 'rgba(255,190,110,0)']); g.fillRect(-400, -400, 1900, 2800); g.restore();
  g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(80,50,40,.35)'; g.beginPath(); g.moveTo(sx, 1300); g.lineTo(1500, 1500); g.lineTo(1500, 1600); g.lineTo(sx + 40, 1340); g.closePath(); g.fill(); g.restore();
  for (let i = 0; i < 40; i++) { const p = (hash(i * 3.3) + t * .03) % 1; circ(-200 + hash(i * 7.7) * 1500, 1300 - p * 1400, 1.5 + 2.5 * hash(i), `rgba(255,220,160,${.5 * Math.sin(Math.PI * p)})`); } }

// ---------- inside the shaft: rings of layered rock rushing past ----------
const WALLTEX = paint(mk(512, 2048), (w, h) => { const cols = ['#6a5a48', '#8a6a44', '#a89070', '#5e7480', '#6a6660', '#7a4a38', '#8a3a20', '#a8401a', '#c85a1e'];
  for (let y = 0; y < h; y += 32) { const c = cols[Math.min(cols.length - 1, Math.floor(y / h * cols.length + hash(y) * .6))]; g.fillStyle = mixC(c, '#000000', hash(y * .7) * .25); g.fillRect(0, y, w, 32 + 2); }
  grain(0, 0, w, h, 1400, 'rgba(0,0,0,A)', 1, 91); for (let i = 0; i < 260; i++) pebble(hash(i * 3.3) * w, hash(i * 5.1) * h, 4 + 10 * hash(i), mixC('#b8a080', '#5a3a2a', hash(i * 7)), i);
  for (let i = 0; i < 40; i++) { let x = hash(i * 9.1) * w, y = hash(i * 4.3) * h; g.strokeStyle = 'rgba(10,6,2,.7)'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (hash(i * 3 + k) - .5) * 60; y += 20 + 40 * hash(i + k); g.lineTo(x, y); } g.stroke(); } });
function shaft(t, speed, heat) { const cx = 540, cy = 900, N = 26, scroll = (t * speed * .5) % 1;
  g.fillStyle = mixC('#120a06', '#3a0e04', heat); g.fillRect(-400, -400, 1900, 2800);
  for (let i = N; i >= 0; i--) { const p = (i + scroll) / N, r0 = 40 + Math.pow(p, 2.4) * 1900, r1 = 40 + Math.pow(Math.min(1.04, p + 1 / N), 2.4) * 1900, ty = ((i - Math.floor(t * speed * .5)) * 61 % 2048 + 2048) % 2048;
    g.save(); g.beginPath(); g.arc(cx, cy, r1, 0, TAU); g.arc(cx, cy, r0, 0, TAU, true); g.clip();
    const pat = g.createPattern(WALLTEX, 'repeat'); const m = new DOMMatrix().translateSelf(cx, cy).scaleSelf(r1 / 300, r1 / 300).translateSelf(0, -ty); pat.setTransform(m); g.fillStyle = pat; g.fillRect(cx - r1, cy - r1, 2 * r1, 2 * r1);
    g.fillStyle = `rgba(0,0,0,${.75 * (1 - p)})`; g.fillRect(cx - r1, cy - r1, 2 * r1, 2 * r1);
    if (heat > .1) { g.globalCompositeOperation = 'screen'; g.fillStyle = `rgba(255,${120 + 80 * p | 0},40,${heat * .35 * p})`; g.fillRect(cx - r1, cy - r1, 2 * r1, 2 * r1); g.globalCompositeOperation = 'source-over'; }
    g.restore(); circ(cx, cy, r0, `rgba(8,4,2,${.5 * p})`, 2 + 5 * p); }
  // radial streaks: the walls smear with speed
  g.save(); g.lineCap = 'round'; for (let i = 0; i < 90; i++) { const a = hash(i * 3.7) * TAU, q = (hash(i * 5.3) + t * speed * .4) % 1, r = 120 + q * q * 1500, l = (60 + 400 * speed) * q; line([[cx + Math.cos(a) * r, cy + Math.sin(a) * r], [cx + Math.cos(a) * (r + l), cy + Math.sin(a) * (r + l)]], 2 + 4 * q, heat > .4 ? `rgba(255,170,90,${.45 * q})` : `rgba(230,210,180,${.35 * q})`); } g.restore();
  // glowing cracks deeper down
  if (heat > .2) { g.save(); g.globalCompositeOperation = 'screen'; for (let i = 0; i < 18; i++) { const a = hash(i * 9.9) * TAU, q = (hash(i * 2.2) + t * speed * .3) % 1, r = 200 + q * q * 1400; g.beginPath(); g.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); g.lineTo(cx + Math.cos(a + .05) * (r + 120 * q), cy + Math.sin(a + .05) * (r + 120 * q)); g.lineTo(cx + Math.cos(a - .03) * (r + 240 * q), cy + Math.sin(a - .03) * (r + 240 * q)); g.strokeStyle = `rgba(255,190,90,${heat * q})`; g.lineWidth = 3 + 6 * q; g.stroke(); } g.restore(); }
  glow(cx, cy, 340, heat > .4 ? '255,200,120' : '255,230,190', .45 + heat * .45); }
// ---------- the mantle up close: plates of rock crawling, magma in the seams ----------
const MANTLETEX = paint(mk(1400, 2400), (w, h) => { g.fillStyle = '#2a0c06'; g.fillRect(0, 0, w, h);
  const pts = []; for (let i = 0; i < 70; i++) pts.push([hash(i * 3.1) * w, hash(i * 7.3) * h]);
  for (const [px, py] of pts) { g.beginPath(); for (let k = 0; k <= 8; k++) { const a = k / 8 * TAU + px, r = (80 + 70 * hash(px + k)) * (.85 + .3 * hash(k * 9 + py)); k ? g.lineTo(px + Math.cos(a) * r, py + Math.sin(a) * r * .8) : g.moveTo(px + Math.cos(a) * r, py + Math.sin(a) * r * .8); } g.closePath(); g.fillStyle = rg(px - 30, py - 30, 10, 160, [mixC('#8a3a1e', '#6a2a14', hash(px)), mixC('#4a1a0c', '#2e100a', hash(py))]); g.fill(); g.strokeStyle = '#120402'; g.lineWidth = 3; g.stroke(); g.save(); g.clip(); grain(px - 160, py - 160, 320, 320, 80, 'rgba(0,0,0,A)', 0, px); g.fillStyle = 'rgba(255,140,80,.12)'; ell(px - 30, py - 30, 60, 30); g.fill(); hatch(px - 160, py - 160, px + 160, py + 160, 8, .7, 'rgba(10,2,0,.35)', 1.2); g.restore(); } });
const MAGMATEX = paint(mk(1400, 2400), (w, h) => { const pts = []; for (let i = 0; i < 70; i++) pts.push([hash(i * 3.1) * w, hash(i * 7.3) * h]); g.lineCap = 'round'; g.lineJoin = 'round';
  for (const [px, py] of pts) { g.beginPath(); for (let k = 0; k <= 8; k++) { const a = k / 8 * TAU + px, r = 80 + 70 * hash(px + k); k ? g.lineTo(px + Math.cos(a) * r, py + Math.sin(a) * r * .8) : g.moveTo(px + Math.cos(a) * r, py + Math.sin(a) * r * .8); } g.closePath(); g.strokeStyle = 'rgba(255,90,20,.9)'; g.lineWidth = 14; g.stroke(); g.strokeStyle = 'rgba(255,220,120,.95)'; g.lineWidth = 4; g.stroke(); } });
function mantleClose(t, u = 0) { const fy = u * 26, fx = Math.sin(u * .3) * 40;
  for (let s = 0; s < 32; s++) { const y0 = s * 75 - 400, off = Math.sin(t * 1.6 + s * .7) * 4; g.save(); g.beginPath(); g.rect(-400, y0, 1900, 76); g.clip(); g.drawImage(MANTLETEX, -160 + fx + off, -500 - fy, 1400, 2400); g.restore(); }
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = .7 + .3 * Math.sin(t * 2.3); g.drawImage(MAGMATEX, -160 + fx, -500 - fy, 1400, 2400); g.filter = 'blur(14px)'; g.globalAlpha = .6; g.drawImage(MAGMATEX, -160 + fx, -500 - fy, 1400, 2400); g.filter = 'none'; g.restore();
  g.save(); g.globalCompositeOperation = 'screen'; for (let i = 0; i < 50; i++) { const p = (hash(i * 3.3) + t * (.08 + .1 * hash(i))) % 1; circ(-300 + hash(i * 7.7) * 1700 + Math.sin(t + i) * 30, 2000 - p * 2300, 2 + 4 * hash(i), `rgba(255,${160 + 80 * hash(i) | 0},80,${.8 * Math.sin(Math.PI * p)})`); } g.restore(); }
// ---------- Mato Grosso cerrado: twisted trees, termite mounds, red earth ----------
function cerradoTree(x, y, s, seed) { g.save(); g.translate(x, y); g.scale(s, s); g.lineCap = 'round'; g.lineJoin = 'round';
  const br = (x0, y0, a, l, w, d) => { if (d > 4 || l < 18) return; const x1 = x0 + Math.cos(a) * l, y1 = y0 + Math.sin(a) * l; line([[x0, y0], [(x0 + x1) / 2 + (hash(seed + d * 7 + x0) - .5) * 30, (y0 + y1) / 2], [x1, y1]], w + 5, INKC); line([[x0, y0], [(x0 + x1) / 2 + (hash(seed + d * 7 + x0) - .5) * 30, (y0 + y1) / 2], [x1, y1]], w, '#5a3a24');
    for (let k = 0; k < 3; k++) line([[x0 + (x1 - x0) * k / 3 - 3, y0 + (y1 - y0) * k / 3], [x0 + (x1 - x0) * (k + .5) / 3 + 3, y0 + (y1 - y0) * (k + .5) / 3]], 1.5, 'rgba(20,10,4,.6)');
    br(x1, y1, a - .5 - hash(seed + d + x1) * .4, l * .72, w * .66, d + 1); br(x1, y1, a + .4 + hash(seed * 2 + d + x1) * .4, l * .7, w * .62, d + 1); if (d >= 2) for (let k = 0; k < 4; k++) { const cx_ = x1 + (hash(seed + k + x1) - .5) * 70, cy_ = y1 - 20 + (hash(seed * 3 + k + y1) - .5) * 50; circ(cx_, cy_, 34, '#2e4a1e'); circ(cx_ - 8, cy_ - 8, 26, '#4a6a2a'); circ(cx_ - 14, cy_ - 14, 14, '#7a9a4a'); circ(cx_, cy_, 34, 'rgba(10,20,4,.55)', 2); } };
  br(0, 0, -Math.PI / 2 + (hash(seed) - .5) * .5, 150, 30, 0); g.restore(); }
function termiteMound(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(-90, 0); g.bezierCurveTo(-80, -120, -50, -190, -10, -240); g.quadraticCurveTo(10, -260, 20, -230); g.bezierCurveTo(50, -170, 80, -100, 95, 0); g.closePath(); g.fillStyle = lg(-90, 0, 95, 0, ['#d0804a', '#b0602e', '#7a3a18']); g.fill(); g.strokeStyle = INKC; g.lineWidth = 5; g.stroke(); g.save(); g.clip(); for (let k = 0; k < 14; k++) curve([-80, -k * 18], [0, -k * 18 - 10], [90, -k * 18], 2, 'rgba(60,20,6,.45)'); hatch(0, -260, 100, 0, 7, .8, 'rgba(60,20,6,.35)', 1.5); for (let k = 0; k < 8; k++) circ(-40 + hash(k) * 80, -40 - hash(k * 3) * 160, 4, '#3a1606'); g.restore(); g.restore(); }
const BRTEX2 = paint(mk(1600, 2600), (w, h) => { g.translate(260, 300);
  g.fillStyle = lg(0, -300, 0, 1000, ['#5a9ad8', '#a8d0ec', '#f4e2b8']); g.fillRect(-260, -300, 1600, 1400); glow(880, 360, 420, '255,240,200', .7); circ(880, 360, 70, '#fff8e0');
  for (let i = 0; i < 6; i++) { const cx_ = -200 + i * 290, cy_ = 120 + hash(i) * 260; for (let k = 0; k < 6; k++) { ell(cx_ + k * 50 - 125, cy_ + Math.sin(k * 1.7) * 14, 70 - Math.abs(k - 2.5) * 12, 34); g.fillStyle = 'rgba(255,255,255,.75)'; g.fill(); } }
  for (let r = 0; r < 3; r++) { g.fillStyle = mixC('#5a7aa0', '#9ab0a0', r / 3); g.beginPath(); g.moveTo(-260, 1000); for (let x = -260; x <= 1340; x += 30) g.lineTo(x, 760 + r * 70 - Math.abs(Math.sin(x * .006 + r * 2)) * 120); g.lineTo(1340, 1000); g.closePath(); g.fill(); }
  g.fillStyle = lg(0, 900, 0, 1100, ['#c8b070', '#a89050']); g.fillRect(-260, 920, 1600, 200); for (let i = 0; i < 600; i++) { const x = -260 + hash(i * 1.3) * 1600, y = 930 + hash(i * 2.7) * 180, l = 14 + 26 * hash(i); curve([x, y], [x + 4, y - l / 2], [x + (hash(i) - .5) * 14, y - l], 2, ['#d8c080', '#a88a40', '#8a7a3a'][i % 3]); }
  for (let i = 0; i < 7; i++) cerradoTree(-180 + i * 230 + hash(i * 5) * 80, 1000 + hash(i) * 50, .55 + .3 * hash(i * 3), i * 13);
  termiteMound(150, 1080, .55); termiteMound(1000, 1060, .4);
  g.fillStyle = lg(0, 1100, 0, 2300, ['#c0602e', '#8a3a18', '#5a2008']); g.fillRect(-260, 1100, 1600, 1300); grain(-260, 1100, 1600, 1100, 1400, 'rgba(0,0,0,A)', 0, 97); grain(-260, 1100, 1600, 1100, 500, 'rgba(255,200,140,A)', 0, 99);
  for (let i = 0; i < 300; i++) { const y = 1110 + hash(i * 2.9) * 1000, d = .4 + .6 * (y - 1100) / 1000; pebble(-250 + hash(i * 6.1) * 1580, y, (3 + 8 * hash(i)) * d, '#d0783e', i); }
  for (let i = 0; i < 30; i++) { let x = -240 + hash(i * 4.4) * 1560, y = 1150 + hash(i * 8.8) * 900; g.strokeStyle = 'rgba(40,10,2,.6)'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (hash(i * 7 + k) - .5) * 100; y += 8 + 20 * hash(i + k); g.lineTo(x, y); } g.stroke(); }
  for (let i = 0; i < 50; i++) { const x = -240 + hash(i * 7.7) * 1560, y = 1120 + hash(i * 3.1) * 200; for (let k = 0; k < 7; k++) curve([x, y], [x + (k - 3) * 6, y - 20], [x + (k - 3) * 14, y - 40 - 30 * hash(k + i)], 3, k % 2 ? '#a89040' : '#7a8a2a'); }
});

// ================= replacement shots =================
S.hook = (t, u) => { const lb = wx('h1', 'lalabas'), dive = sm(t, lb - .3, T('h2') - .05), h2 = T('h2'), am = wx('h2', 'amerika');
  if (t < h2) { cam(lerp(lerp(560, 540, sm(u, 0, 3)), 560, dive), lerp(lerp(1040, 1080, sm(u, 0, 3)), 1300, dive), lerp(lerp(1.06, 1.0, sm(u, 0, 3)), 6, dive * dive), 0, 0, t); digCloseup(t);
    L(-100, 600, 1500, '255,200,130', 1, .2); L(560, 1200, 700, C.warm, .6, 0); lightPass('#8a6858'); return; }
  const v = t - h2; cam(540, 900, lerp(1.3, 1.0, sm(v, 0, 1.2)), 0, 0, t); plate(t);
  const P = globeTunnel(540, 980, 420, t, 1, { rot: -2.11 + .35 - v * .12 }); if (P.ph) { circ(540 + P.ph[0], 980 + P.ph[1], 26 + 6 * Math.sin(t * 6), '#ff5068', 5); text('PILIPINAS', 540 + P.ph[0], 980 + P.ph[1] - 70, 44, '#2a1a0c', 'Anton', 'center'); }
  L(380, 600, 1200, C.warm, 1, .2); lightPass('#8a7a6a'); reset(); if (t > am - .1) stamp('HINDI SA AMERIKA', CX, 400, seg(t, am - .1, am + .15), -.06, '#ff2a3a', 78); };
S.mantle = (t, u) => { const ni = wx('m1', 'napakainit'), pt = wx('m1', 'putik'); cam(540, 900, lerp(1.12, 1.0, sm(u, 0, 6)), 0, 0, t); mantleClose(t, u);
  thermo(960, 1220, 900, sm(t, ni - .3, ni + 1.4) * .6, ''); L(540, 900, 1200, '255,150,80', .8, .15); lightPass('#a85a40');
  reset(); chip('MANTLE', CX, 330, t, wx('m1', 'mantle')); if (t > ni - .1) chip('NAPAKAINIT', 760, 470, t, ni, RED, C.red); if (t > pt - .1) chip('DUMADALOY NA BATO', CX, 600, t, pt, YEL, C.amb); };
S.fall = (t, u) => { const sp = sm(u, 0, E('f1') - T('f1')), bl = wx('f1', 'bala'), v = Math.sin(sp * Math.PI / 2) * .85; cam(540, 900, 1, Math.sin(t * .7) * .04, 6 * sp, t); shaft(t, 1 + v * 5, sp * .75);
  faller(540, 900 + Math.sin(t * 2) * 20, 560, FPOSE.fall, { rot: Math.sin(t * 1.3) * .25, rim: 'rgba(255,200,130,.95)' }); speedLines(t, .3 + v * .7);
  if (t > bl - .6) { const p = sm(t, bl - .6, bl + .8); g.save(); g.translate(lerp(980, 820, p), lerp(1200, 1500, p)); g.rotate(Math.PI / 2); rr(-70, -22, 120, 44, 22); fs(lg(0, -22, 0, 22, ['#f0d080', '#b88a30', '#7a5a1a']), 4, INKC); rr(30, -22, 30, 44, 4); fs('#8a8e94', 4, INKC); g.restore(); text('BALA', lerp(980, 820, p) + 70, lerp(1200, 1500, p) - 40, 40, '#ffd060', 'Anton', 'center', 5); }
  L(540, 900, 900, '255,220,170', 1, .2); lightPass('#7a5a48'); gauge(v); const dk = Math.round(6371 * (1 - Math.cos(sp * Math.PI / 2 * .92))); reset(); g.save(); g.translate(CX, 1240); glass(-260, -60, 520, 120, 24, 'rgba(255,201,77,.8)', 3); text(`LALIM: ${dk.toLocaleString('en-US')} km`, 0, 2, 56, '#ffd060', 'Anton', 'center', 6); g.restore(); };
S.brazil = (t, u) => { const ap = wx('b1', 'apatnapung'), br = wx('b1', 'brazil'), pk = sm(t, br - .9, br - .2); cam(540, lerp(1150, 1080, sm(u, 0, 4)), lerp(1.2, 1.05, sm(u, 0, 4)), 0, 0, t); g.drawImage(BRTEX2, -260, -300); flagBR(880, 1420, 1.0, t);
  g.save(); g.beginPath(); g.rect(-400, -400, 1900, 1930); g.clip(); faller(560, lerp(1960, 1660, pk), 620, FPOSE.fall, { rot: 0, rim: 'rgba(255,240,200,.9)' }); g.restore(); holeTop(560, 1530, 150);
  L(880, 360, 1600, '255,245,220', 1, .15); lightPass('#a89880');
  reset(); if (t > ap - .2) { const k = back(seg(t, ap - .2, ap + .1), 1.8); g.save(); g.translate(CX, 300); g.scale(k, k); glass(-300, -90, 600, 180, 30, 'rgba(255,201,77,.85)', 4); text(`≈ ${Math.round(lerp(0, 40, sm(t, ap, ap + 1)))} MINUTO`, 0, 4, 90, '#ffd060', 'Anton', 'center', 8); g.restore(); }
  if (t > br - .1) stamp('BRAZIL!', CX, 560, seg(t, br - .1, br + .15), -.06, '#2ad070', 130); };
