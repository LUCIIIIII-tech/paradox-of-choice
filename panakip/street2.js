
// ================= object 3: the barangay at dusk - one long street the camera can travel along =================
// world x from -300 to 3300; the houses' footing at y 1180; the road below it
const SB = { ox: 300, oy: 300, w: 4300, h: 2700, base: 1180 };
// slots the scenes use: where the tarp wall, the waiting shed, the ambulance, the court and the kid stand
const SLOT = { tarp: 540, shed: 1250, amb: 1900, court: 2520, kid: 3050 };
function hbHouse(x, b, w, h, o = {}) { const wall = o.wall || '#9a9688', paint_ = o.paint;
  // hollow blocks, half plastered, half painted
  rr(x, b - h, w, h, 0); g.fillStyle = lg(0, b - h, 0, b, [wall, mixHexB(wall, '#000000', .3)]); g.fill(); g.save(); rr(x, b - h, w, h, 0); g.clip();
  g.strokeStyle = 'rgba(40,36,30,.35)'; g.lineWidth = 1.6; g.beginPath(); for (let yy = b; yy > b - h; yy -= 22) { g.moveTo(x, yy); g.lineTo(x + w, yy); const off = ((b - yy) / 22) % 2 ? 0 : 22; for (let xx = x + off; xx < x + w; xx += 44) { g.moveTo(xx, yy); g.lineTo(xx, yy - 22); } } g.stroke();
  if (paint_) { g.fillStyle = paint_; g.beginPath(); g.moveTo(x, b - h); g.lineTo(x + w * .7, b - h); g.bezierCurveTo(x + w * .6, b - h * .6, x + w * .75, b - h * .4, x + w * .55, b - h * .15); g.lineTo(x, b - h * .2); g.closePath(); g.fill(); g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 2; g.stroke(); }
  for (let i = 0; i < 6; i++) { const sx = x + hash(x * .01 + i) * w; g.fillStyle = lg(0, b - h, 0, b, ['rgba(60,40,20,.25)', 'rgba(60,40,20,0)']); g.fillRect(sx, b - h, 6 + 10 * hash(i + x), h * (.4 + .5 * hash(i * 3 + x))); }
  g.fillStyle = lg(0, b - 80, 0, b, ['rgba(40,50,30,0)', 'rgba(40,50,30,.45)']); g.fillRect(x, b - 80, w, 80);                                 // damp at the foot
  grain(x, b - h, w, h, 160, 'rgba(0,0,0,A)', 1, x); hatchR(x + w * .6, b - h, x + w, b, 7, .85, 'rgba(20,16,10,.25)', 1.2); g.restore();
  rr(x, b - h, w, h, 0); g.strokeStyle = INKC; g.lineWidth = 4; g.stroke();
  // window: wooden frame, jalousie slats, an iron grill with a curl pattern
  const wx_ = x + w * (o.winX || .14), wy = b - h * .72, ww = w * .32, wh = h * .36; rr(wx_ - 8, wy - 8, ww + 16, wh + 16, 3); fs('#5a4030', 3, INKC); rr(wx_, wy, ww, wh, 2); fs(o.lit ? lg(0, wy, 0, wy + wh, ['#ffe0a0', '#f0b060']) : '#2a3038', 3, INKC);
  for (let k = 1; k < 8; k++) { line([[wx_, wy + k * wh / 8], [wx_ + ww, wy + k * wh / 8 - 4]], 3, 'rgba(200,210,220,.35)'); }
  g.strokeStyle = '#1a1a1a'; g.lineWidth = 3; for (let k = 0; k <= 4; k++) { g.beginPath(); g.moveTo(wx_ + k * ww / 4, wy); g.lineTo(wx_ + k * ww / 4, wy + wh); g.stroke(); } for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(wx_ + ww / 8 + k * ww / 4, wy + wh / 2, ww / 10, 0, Math.PI * 1.5); g.stroke(); }
  // door with a curtain
  const dx = x + w * (o.doorX || .6), dw = w * .24, dh = h * .62; rr(dx, b - dh, dw, dh, 2); fs('#3a2a1e', 3, INKC); g.fillStyle = o.curtain || '#c84a4a'; g.beginPath(); g.moveTo(dx + 6, b - dh + 6); for (let k = 0; k <= 8; k++) g.lineTo(dx + 6 + k * (dw - 12) / 8, b - dh + 6 + (k % 2 ? 10 : 0) + h * .4); g.lineTo(dx + dw - 6, b - dh + 6); g.closePath(); g.fill(); for (let k = 1; k < 6; k++) line([[dx + k * dw / 6, b - dh + 8], [dx + k * dw / 6 + 3, b - dh + h * .42]], 2, 'rgba(0,0,0,.25)');
  // the roof: corrugated GI, rust streaks, old tyres and a hollow block weighing it down
  const ry = b - h, rh = o.roofH || 70; g.beginPath(); g.moveTo(x - 30, ry + 6); g.lineTo(x + w + 30, ry + 6); g.lineTo(x + w + 10, ry - rh); g.lineTo(x - 10, ry - rh); g.closePath(); g.fillStyle = lg(0, ry - rh, 0, ry, ['#8a8a86', '#5a5a56']); g.fill(); g.save(); g.clip();
  for (let xx = x - 30; xx < x + w + 30; xx += 14) line([[xx, ry + 6], [xx + 4, ry - rh]], 3, 'rgba(0,0,0,.25)'); for (let i = 0; i < 8; i++) { const sx = x + hash(i * 3.3 + x) * w; g.fillStyle = 'rgba(140,70,30,.45)'; g.fillRect(sx, ry - rh, 12 + 20 * hash(i), rh + 10); } g.restore();
  g.beginPath(); g.moveTo(x - 30, ry + 6); g.lineTo(x + w + 30, ry + 6); g.lineTo(x + w + 10, ry - rh); g.lineTo(x - 10, ry - rh); g.closePath(); g.strokeStyle = INKC; g.lineWidth = 4; g.stroke();
  for (const [tx, k] of [[x + w * .25, 0], [x + w * .7, 1]]) { if (o.tyres === 0) break; ell(tx, ry - rh - 6, 40, 14); fs('#1a1a1a', 3, INKC); ell(tx, ry - rh - 8, 20, 6); g.fillStyle = '#3a3a3a'; g.fill(); }
  if (o.antenna) { line([[x + w * .5, ry - rh], [x + w * .5, ry - rh - 160]], 4, INKC); for (let k = 0; k < 4; k++) line([[x + w * .5 - 50 + k * 8, ry - rh - 140 + k * 26], [x + w * .5 + 50 - k * 8, ry - rh - 140 + k * 26]], 3, INKC); }
}
function sariSari(x, b) { const w = 460, h = 380; hbHouse(x, b, w, h, { wall: '#c8b890', paint: '#d8c8a0', winX: .05, doorX: .7, tyres: 1 });
  // the store window: a mesh with a small hatch, the counter, jars, chichirya strips hanging in rows, the sign
  const sx = x + 30, sy = b - h * .78, sw = 280, sh = 220; rr(sx - 10, sy - 10, sw + 20, sh + 20, 4); fs('#4a3020', 4, INKC); rr(sx, sy, sw, sh, 2); fs(lg(0, sy, 0, sy + sh, ['#ffe2a8', '#e8a860']), 3, INKC);
  const strip = (x0, y0, n, cols) => { for (let i = 0; i < n; i++) { rr(x0 + i * 26, y0, 22, 34, 3); fs(cols[i % cols.length], 1.5, INKC); line([[x0 + i * 26 + 4, y0 + 10], [x0 + i * 26 + 18, y0 + 10]], 2, 'rgba(255,255,255,.6)'); } };
  for (let r = 0; r < 3; r++) { line([[sx + 6, sy + 16 + r * 50], [sx + sw - 6, sy + 16 + r * 50]], 2, '#3a2a1a'); strip(sx + 10 + (r % 2) * 12, sy + 18 + r * 50, 9 - (r % 2), ['#e04040', '#f0c020', '#2a8ad0', '#30a050', '#e07020']); }
  for (let i = 0; i < 4; i++) { const jx = sx + 30 + i * 62, jy = sy + sh - 16; rr(jx - 22, jy - 52, 44, 52, 8); fs('rgba(220,235,240,.65)', 2, INKC); for (let k = 0; k < 6; k++) circ(jx - 12 + hash(i * 7 + k) * 24, jy - 10 - hash(i + k * 3) * 30, 5, ['#e06060', '#f0d040', '#70c070', '#a070d0'][k % 4]); rr(jx - 18, jy - 60, 36, 10, 3); fs('#c84040', 2, INKC); }
  g.strokeStyle = 'rgba(40,40,40,.55)'; g.lineWidth = 1.4; g.beginPath(); for (let k = 0; k <= sw; k += 12) { g.moveTo(sx + k, sy); g.lineTo(sx + k, sy + sh); } for (let k = 0; k <= sh; k += 12) { g.moveTo(sx, sy + k); g.lineTo(sx + sw, sy + k); } g.stroke(); rr(sx + 90, sy + sh - 70, 100, 70, 3); g.fillStyle = 'rgba(255,230,180,.85)'; g.fill(); g.strokeStyle = INKC; g.lineWidth = 3; g.stroke();
  rr(sx - 20, sy + sh + 4, sw + 40, 24, 3); fs('#6a4a2a', 3, INKC);
  rr(sx - 10, sy - 90, sw + 20, 64, 6); fs(lg(0, sy - 90, 0, sy - 26, ['#e84040', '#b02020']), 4, INKC); 
  // a bench, a cooler, empty bottle crates
  rr(x + 20, b - 70, 240, 18, 4); fs('#8a6a40', 3, INKC); for (const lx of [x + 40, x + 240]) rr(lx - 6, b - 54, 12, 54, 2), fs('#5a4026', 2, INKC);
  rr(x + 300, b - 110, 120, 110, 10); fs(lg(0, b - 110, 0, b, ['#3a7ad0', '#1a4a90']), 4, INKC); rr(x + 300, b - 118, 120, 22, 8); fs('#e8e8e8', 3, INKC);
  for (let k = 0; k < 2; k++) { rr(x - 100, b - 60 - k * 62, 110, 60, 4); fs('#c8a020', 3, INKC); for (let i = 0; i < 4; i++) { rr(x - 92 + i * 26, b - 54 - k * 62 - 30, 16, 40, 5); fs('rgba(90,50,20,.85)', 2, INKC); } } }
function ePole(x, b, h) { rr(x - 14, b - h, 28, h, 4); g.fillStyle = lg(x - 14, 0, x + 14, 0, ['#8a8478', '#5a564e', '#3a3832']); g.fill(); g.strokeStyle = INKC; g.lineWidth = 4; g.stroke(); for (let i = 0; i < 9; i++) { rr(x - 12, b - 200 - i * 30 - hash(x + i) * 200, 24, 18, 2); fs(['#f4f0e0', '#e8e040', '#e86040'][i % 3], 1.5, 'rgba(0,0,0,.5)'); }       // old posters stapled on
  line([[x - 90, b - h + 40], [x + 90, b - h + 40]], 14, INKC); line([[x - 88, b - h + 40], [x + 88, b - h + 40]], 8, '#5a5650'); for (const ix of [-70, -20, 30, 80]) { rr(x + ix - 7, b - h + 16, 14, 22, 4); fs('#d8d0c0', 2, INKC); }
  ell(x + 44, b - h + 120, 34, 52); fs(lg(x + 10, 0, x + 78, 0, ['#9a9a96', '#5a5a56']), 4, INKC); line([[x + 20, b - h + 80], [x + 68, b - h + 80]], 6, INKC); }
function tricycle(x, b, s, o = {}) { g.save(); g.translate(x, b); g.scale(s * (o.dir || 1), s);
  for (const [wx_, r] of [[-170, 48], [60, 48], [210, 40]]) { circ(wx_, -r, r, '#141414'); circ(wx_, -r, r * .45, '#9a9a9a'); circ(wx_, -r, r, INKC, 4); for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; line([[wx_, -r], [wx_ + Math.cos(a) * r * .8, -r + Math.sin(a) * r * .8]], 2, '#6a6a6a'); } }
  g.beginPath(); g.moveTo(-260, -70); g.lineTo(-260, -250); g.quadraticCurveTo(-250, -300, -180, -310); g.lineTo(-20, -310); g.lineTo(0, -220); g.lineTo(0, -70); g.closePath(); g.fillStyle = lg(0, -310, 0, -70, ['#2a8ad0', '#1a5a9a']); g.fill(); g.strokeStyle = INKC; g.lineWidth = 5; g.stroke();
  rr(-240, -280, 200, 90, 8); fs('rgba(190,220,240,.7)', 3, INKC); g.font = '34px Anton'; g.textAlign = 'center'; g.fillStyle = '#ffe060'; g.fillText('JESUS IS LORD', -130, -105); line([[-260, -140], [0, -140]], 6, '#f0c020');
  rr(-280, -330, 300, 26, 8); fs('#d02a30', 4, INKC); g.beginPath(); g.moveTo(10, -150); g.lineTo(150, -170); g.lineTo(230, -110); g.lineTo(60, -90); g.closePath(); fs(lg(0, -170, 0, -90, ['#d03030', '#901818']), 4, INKC); line([[150, -170], [190, -250], [240, -250]], 8, INKC); ell(150, -120, 40, 22); fs('#2a2a2a', 3, INKC); circ(250, -160, 14, '#ffe8a0'); circ(250, -160, 14, INKC, 3); g.restore(); }
function laundry(x0, y0, x1, y1, t) { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + 40, x1, y1); g.strokeStyle = '#2a2420'; g.lineWidth = 2; g.stroke();
  const items = [['#e8e4d8', 70, 90], ['#c84040', 80, 100], ['#3a6ab0', 60, 120], ['#f0d040', 50, 60], ['#e8e4d8', 90, 70], ['#6a9a5a', 70, 110]];
  items.forEach(([c, w, h], i) => { const u = (i + .5) / items.length, x = lerp(x0, x1, u), y = lerp(y0, y1, u) + Math.sin(u * Math.PI) * 40 * 0.95, sw = Math.sin(t * 1.4 + i) * .06; g.save(); g.translate(x, y); g.rotate(sw); g.beginPath(); g.moveTo(-w / 2, 0); g.lineTo(w / 2, 0); g.lineTo(w / 2 - 4, h); g.lineTo(-w / 2 + 4, h); g.closePath(); fs(c, 3, INKC); line([[-w / 2 + 6, h * .3], [w / 2 - 6, h * .35]], 1.5, 'rgba(0,0,0,.2)'); circ(-w / 3, 0, 4, '#8a6a4a'); circ(w / 3, 0, 4, '#8a6a4a'); g.restore(); }); }
function canPlant(x, b, s, seed) { g.save(); g.translate(x, b); g.scale(s, s); rr(-30, -60, 60, 60, 4); fs(lg(-30, 0, 30, 0, ['#9a9a9a', '#d8d8d8', '#7a7a7a']), 3, INKC); g.fillStyle = 'rgba(140,60,30,.5)'; g.fillRect(-30, -30, 60, 10);
  for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (hash(seed + k) - .5) * 1.8, L1 = 50 + 60 * hash(seed * 3 + k); g.save(); g.translate(0, -58); g.rotate(a + Math.PI / 2); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(18, -L1 * .5, 0, -L1); g.quadraticCurveTo(-18, -L1 * .5, 0, 0); g.closePath(); fs(['#3a7a3a', '#4a9a4a', '#2a5a2a'][k % 3], 2, INKC); line([[0, 0], [0, -L1 * .9]], 1.5, 'rgba(200,240,180,.5)'); g.restore(); } g.restore(); }
function drum(x, b, s) { g.save(); g.translate(x, b); g.scale(s, s); rr(-50, -130, 100, 130, 8); fs(lg(-50, 0, 50, 0, ['#2a5aa0', '#4a8ad0', '#1a3a70']), 4, INKC); for (const yy of [-100, -40]) line([[-50, yy], [50, yy]], 3, 'rgba(0,0,0,.4)'); ell(0, -130, 50, 12); fs('#1a3a70', 3, INKC); g.restore(); }
const STREET2TEX = paint(mk(SB.w, SB.h), (w, h) => { g.translate(SB.ox, SB.oy); const B = SB.base;
  // dusk sky: violet overhead to a burnt orange at the roofline, long clouds lit from below
  g.fillStyle = lg(0, -300, 0, 1000, ['#1e1838', '#4a2c52', '#a85a48', '#f09a50']); g.fillRect(-300, -300, 4300, 1400);
  for (let i = 0; i < 14; i++) { const cx = -300 + hash(i * 3.3) * 4300, cy = 40 + hash(i * 5.1) * 380, cw = 300 + 500 * hash(i * 7); g.fillStyle = `rgba(${200 + 40 * hash(i)},${110 + 40 * hash(i * 2)},${90},.35)`; ell(cx, cy, cw, 22 + 18 * hash(i * 9)); g.fill(); g.fillStyle = 'rgba(40,24,50,.35)'; ell(cx + 20, cy - 10, cw * .9, 14); g.fill(); }
  // far roofs and a church tower in silhouette
  g.fillStyle = '#3a2a3c'; for (let i = 0; i < 34; i++) { const x = -300 + i * 130, hh = 60 + 80 * hash(i * 2.7); g.beginPath(); g.moveTo(x, B - 380); g.lineTo(x, B - 380 - hh); g.lineTo(x + 65, B - 420 - hh); g.lineTo(x + 130, B - 380 - hh); g.lineTo(x + 130, B - 380); g.closePath(); g.fill(); } rr(2200, B - 760, 90, 400, 0); g.fill(); g.beginPath(); g.moveTo(2190, B - 760); g.lineTo(2245, B - 860); g.lineTo(2300, B - 760); g.closePath(); g.fill(); line([[2245, B - 860], [2245, B - 920]], 6, '#3a2a3c'); line([[2225, B - 900], [2265, B - 900]], 6, '#3a2a3c');
  // the street front, left to right
  hbHouse(-300, B, 380, 470, { wall: '#9aa092', paint: '#a8c0b0', lit: 1, antenna: 1 }); hbHouse(110, B, 600, 560, { wall: '#a8a294', paint: '#e8d8b0', winX: .08, doorX: .7, roofH: 80, lit: 1 });              // the big wall for the tarp (x 540)
  sariSari(760, B); hbHouse(1260, B, 420, 430, { wall: '#9a9488', paint: '#c09a9a', lit: 0, curtain: '#4a7ab0' }); hbHouse(1720, B, 520, 500, { wall: '#a09a8a', paint: '#b8b0d0', lit: 1, antenna: 1 });
  hbHouse(2290, B, 380, 420, { wall: '#968f80', paint: '#d0b890', curtain: '#5a9a5a' }); hbHouse(2700, B, 600, 520, { wall: '#a49c8e', paint: '#c8a8a0', lit: 1 }); hbHouse(3340, B, 420, 460, { wall: '#9a968a', paint: '#a8b8c8', curtain: '#c87a3a', antenna: 1 }); hbHouse(3800, B, 300, 500, { wall: '#a09888', lit: 1 });
  // gutters, a concrete curb, the road with its slabs, cracks and potholes
  g.fillStyle = '#2a2622'; g.fillRect(-300, B, 4300, 36); line([[-300, B], [4000, B]], 5, INKC); line([[-300, B + 36], [4000, B + 36]], 4, INKC); for (let x = -300; x < 4000; x += 60) line([[x, B + 6], [x + 30, B + 30]], 2, 'rgba(120,110,90,.3)');
  g.fillStyle = lg(0, B + 36, 0, 2400, ['#7a7468', '#55504a', '#2c2a26']); g.fillRect(-300, B + 36, 4300, 1300); grain(-300, B + 36, 4300, 1300, 3400, 'rgba(0,0,0,A)', 0, 61); grain(-300, B + 36, 4300, 1300, 1000, 'rgba(255,240,220,A)', 0, 63);
  for (let x = -300; x < 4000; x += 420) line([[x, B + 36], [x - 160, 2400]], 3, 'rgba(30,26,22,.55)'); line([[-300, B + 380], [4000, B + 380]], 3, 'rgba(30,26,22,.4)');
  for (let i = 0; i < 40; i++) { const x = -300 + hash(i * 4.4) * 4300, y = B + 60 + hash(i * 6.6) * 1100; g.strokeStyle = 'rgba(20,16,12,.6)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) g.lineTo(x + (k + 1) * 30, y + (hash(i + k) - .5) * 30); g.stroke(); }
  for (let i = 0; i < 12; i++) { const x = -200 + hash(i * 3.9) * 4100, y = B + 160 + hash(i * 7.3) * 900, rw = 70 + 110 * hash(i), rh = 18 + 20 * hash(i * 2); ell(x, y, rw, rh); fs('#2a2622', 3, INKC); ell(x, y + 3, rw * .86, rh * .7); g.fillStyle = lg(0, y - rh, 0, y + rh, ['#c07a50', '#4a2c52']); g.fill(); line([[x - rw * .5, y], [x + rw * .3, y - 2]], 2, 'rgba(255,220,180,.5)'); }
});
function street2(t, o = {}) { g.drawImage(STREET2TEX, -SB.ox, -SB.oy); const B = SB.base;
  for (const px of [380, 1690, 2950]) ePole(px, B + 10, 980);
  for (let k = 0; k < 10; k++) { g.beginPath(); g.moveTo(-300, 240 + k * 11); for (const [a, c] of [[380, 1690], [1690, 2950], [2950, 4000]]) { g.quadraticCurveTo((a + c) / 2, 300 + k * 18 + hash(k * 3 + a) * 50, c, 230 + k * 11); } g.strokeStyle = '#140e16'; g.lineWidth = 2.5 + (k % 3); g.stroke(); }
  laundry(1270, B - 470, 1650, B - 440, t); laundry(2300, B - 450, 2660, B - 470, t + 2);
  for (const [x, s, sd] of [[60, 1.1, 1], [1240, .9, 5], [1700, 1, 9], [2280, 1.05, 13], [3260, 1, 17]]) canPlant(x, B + 8, s, sd); drum(700, B + 6, 1); drum(2690, B + 6, .9);
  if (!o.noTrike) tricycle(1600, B + 200, .9, { dir: -1 });
  // a sodium streetlight on each pole, and the lit windows
  for (const px of [380, 1690, 2950]) { line([[px, B - 820], [px + 120, B - 860]], 8, INKC); ell(px + 130, B - 850, 30, 12); fs('#f8e0a0', 3, INKC); L(px + 130, B - 840, 700, '255,190,110', .9, .25); }
  g.font = '44px Anton'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = '#fff4d0'; g.fillText("ALING NENA'S STORE", 930, B - 380 * .78 - 42); L(910, B - 220, 500, '255,200,120', .7, .1); L(400, 360, 1700, '255,170,110', .45, .1); }
