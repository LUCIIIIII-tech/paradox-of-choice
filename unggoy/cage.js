
// ================= object 2: the enclosure: stained tiles, an iron door, an observation window, a wet concrete floor, the ladder, the bananas, the sprinklers =================
const ENC = { ox: 300, oy: 300, w: 1700, h: 2700, floor: 1420, lx: 540, lbase: 1600, ltop: 360 };
function woodBar(x0, y0, x1, y1, w, seed = 0, col = ['#9a7448', '#7a5634', '#4a3018']) { const a = Math.atan2(y1 - y0, x1 - x0), L_ = Math.hypot(x1 - x0, y1 - y0); g.save(); g.translate(x0, y0); g.rotate(a);
  rr(0, -w / 2, L_, w, w * .2); g.fillStyle = lg(0, -w / 2, 0, w / 2, [col[0], col[1], col[2]]); g.fill(); g.save(); rr(0, -w / 2, L_, w, w * .2); g.clip();
  for (let k = 0; k < 7; k++) { const y = -w / 2 + (k + .5) * w / 7 + (hash(k + seed) - .5) * 3; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= L_; x += 40) g.lineTo(x, y + Math.sin(x * .02 + k + seed) * 1.6); g.strokeStyle = `rgba(30,16,6,${.25 + .25 * hash(k * 3 + seed)})`; g.lineWidth = 1.4; g.stroke(); }
  for (let k = 0; k < Math.floor(L_ / 260); k++) { const x = 120 + k * 260 + hash(k * 7 + seed) * 80; ell(x, (hash(k + seed) - .5) * w * .3, w * .2, w * .12); g.fillStyle = 'rgba(40,20,8,.6)'; g.fill(); }
  g.fillStyle = 'rgba(255,230,180,.18)'; g.fillRect(0, -w / 2 + 2, L_, w * .14); g.restore(); rr(0, -w / 2, L_, w, w * .2); g.strokeStyle = INKC; g.lineWidth = 3; g.stroke(); g.restore(); }
function ironBar(x0, y0, x1, y1, w) { line([[x0, y0], [x1, y1]], w + 5, INKC); line([[x0, y0], [x1, y1]], w, '#3a3632'); line([[x0 - w * .2, y0], [x1 - w * .2, y1]], w * .3, 'rgba(200,190,170,.35)'); for (let i = 0; i < 4; i++) { const u = hash(x0 * .1 + i * 3.1); circ(lerp(x0, x1, u), lerp(y0, y1, u), w * .3, 'rgba(140,70,30,.5)'); } }
const ENCTEX = paint(mk(ENC.w, ENC.h), (w, h) => { g.translate(ENC.ox, ENC.oy); const F = ENC.floor;
  // ceiling slab and a beam
  g.fillStyle = lg(0, -300, 0, 130, ['#141210', '#2a2620']); g.fillRect(-300, -300, 1700, 430); grain(-300, -300, 1700, 430, 500, 'rgba(0,0,0,A)', 0, 2);
  rr(-300, 100, 1700, 34, 0); fs(lg(0, 100, 0, 134, ['#3a352c', '#1e1a14']), 0); line([[-300, 134], [1400, 134]], 4, INKC);
  // tiles: once white, now yellowed, crazed, streaked with rust under every joint
  g.fillStyle = lg(0, 134, 0, F, ['#b8b49c', '#a4a088', '#8a8670']); g.fillRect(-300, 134, 1700, F - 134);
  for (let y = 134, r = 0; y < F; y += 96, r++) for (let x = -300 + (r % 2) * 0; x < 1400; x += 96) { const v = hash(x * .37 + y * .11); g.fillStyle = `rgba(${v > .8 ? '120,110,80' : '255,250,230'},${.06 + .1 * v})`; g.fillRect(x + 3, y + 3, 90, 90); g.fillStyle = 'rgba(255,255,240,.12)'; g.fillRect(x + 6, y + 6, 40, 6); }
  g.strokeStyle = 'rgba(60,54,40,.55)'; g.lineWidth = 4; g.beginPath(); for (let y = 134; y < F; y += 96) { g.moveTo(-300, y); g.lineTo(1400, y); } for (let x = -300; x < 1400; x += 96) { g.moveTo(x, 134); g.lineTo(x, F); } g.stroke();
  for (let i = 0; i < 60; i++) { const x = -300 + hash(i * 3.7) * 1700, y = 140 + hash(i * 5.3) * 400, L_ = 80 + 500 * hash(i * 7.9); g.fillStyle = lg(0, y, 0, y + L_, [`rgba(110,70,30,${.15 + .2 * hash(i)})`, 'rgba(110,70,30,0)']); g.fillRect(x, y, 3 + 6 * hash(i * 2), L_); }
  for (let i = 0; i < 24; i++) { const x = -300 + hash(i * 4.1) * 1700, y = 200 + hash(i * 6.7) * 1100; g.strokeStyle = 'rgba(50,44,32,.35)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 6; k++) g.lineTo(x + (hash(i + k) - .5) * 70, y + k * 22); g.stroke(); }
  grain(-300, 134, 1700, F - 134, 1400, 'rgba(0,0,0,A)', 1, 4); g.fillStyle = lg(0, F - 260, 0, F, ['rgba(30,26,16,0)', 'rgba(30,26,16,.55)']); g.fillRect(-300, F - 260, 1700, 260);
  // the observation window: barred glass, a dark lab behind, one figure in a white coat, faceless
  g.save(); rr(760, 330, 440, 440, 6); g.fillStyle = lg(0, 330, 0, 770, ['#1c2a30', '#0e1418']); g.fill(); g.clip();
  g.fillStyle = 'rgba(120,170,190,.18)'; g.fillRect(760, 330, 440, 160); for (let i = 0; i < 3; i++) { rr(800 + i * 130, 560, 90, 210, 4); g.fillStyle = 'rgba(40,60,70,.6)'; g.fill(); }
  g.fillStyle = 'rgba(200,215,220,.55)'; g.beginPath(); g.moveTo(1010, 770); g.lineTo(1030, 560); g.quadraticCurveTo(1070, 520, 1110, 560); g.lineTo(1130, 770); g.closePath(); g.fill(); ell(1070, 505, 34, 42); g.fillStyle = 'rgba(30,40,46,.95)'; g.fill();
  rr(1040, 600, 44, 60, 4); g.fillStyle = 'rgba(230,225,200,.5)'; g.fill();                            // the clipboard
  g.fillStyle = 'rgba(255,255,255,.07)'; g.beginPath(); g.moveTo(760, 330); g.lineTo(900, 330); g.lineTo(760, 560); g.closePath(); g.fill(); g.restore();
  rr(760, 330, 440, 440, 6); g.strokeStyle = '#2a2620'; g.lineWidth = 16; g.stroke(); g.strokeStyle = INKC; g.lineWidth = 4; g.stroke(); for (let k = 1; k < 6; k++) ironBar(760 + k * 73, 336, 760 + k * 73, 764, 9);
  // a hanging lamp on the left (its glow is added live)
  line([[300, 134], [300, 250]], 4, '#141210'); g.beginPath(); g.moveTo(240, 300); g.quadraticCurveTo(300, 236, 360, 300); g.closePath(); fs(lg(0, 250, 0, 300, ['#4a5a4a', '#2a342a']), 3, INKC); ell(300, 304, 22, 14); g.fillStyle = '#fff4d0'; g.fill();
  // the sprinkler pipe along the ceiling, two roses, the feed down the left wall to a red valve
  line([[-300, 176], [1400, 176]], 30, INKC); line([[-300, 176], [1400, 176]], 24, '#6a6458'); line([[-300, 168], [1400, 168]], 6, 'rgba(230,220,200,.35)');
  for (const nx of [160, 920]) { rr(nx - 10, 186, 20, 34, 3); fs('#5a544a', 3, INKC); ell(nx, 228, 34, 12); fs(lg(0, 216, 0, 240, ['#9a948a', '#4a463e']), 3, INKC); for (let k = -2; k <= 2; k++) circ(nx + k * 11, 234, 2.5, '#1a1814'); }
  for (let x = -260; x < 1400; x += 230) { rr(x, 140, 14, 46, 2); fs('#2a2620', 2, INKC); }
  line([[30, 176], [30, 680]], 26, INKC); line([[30, 176], [30, 680]], 20, '#6a6458'); line([[24, 176], [24, 680]], 5, 'rgba(230,220,200,.3)');
  // the floor: poured concrete, wet stains, straw, a drain
  g.fillStyle = lg(0, F, 0, 2400, ['#5a5446', '#3e3a30', '#24221c']); g.fillRect(-300, F, 1700, 1000); line([[-300, F], [1400, F]], 6, INKC);
  rr(-300, F - 40, 1700, 40, 0); fs(lg(0, F - 40, 0, F, ['#4a463a', '#2e2a22']), 0); line([[-300, F - 40], [1400, F - 40]], 3, 'rgba(0,0,0,.6)');
  grain(-300, F, 1700, 1000, 1600, 'rgba(0,0,0,A)', 0, 6); grain(-300, F, 1700, 1000, 500, 'rgba(255,240,210,A)', 0, 8);
  for (let i = 0; i < 9; i++) { ell(-200 + hash(i * 3.3) * 1500, F + 120 + hash(i * 5.5) * 700, 90 + 140 * hash(i), 20 + 30 * hash(i * 2)); g.fillStyle = 'rgba(20,18,14,.25)'; g.fill(); }
  for (let k = 0; k < 6; k++) line([[-300, F + 90 + k * k * 30], [1400, F + 90 + k * k * 30]], 2, 'rgba(0,0,0,.2)');
  ell(540, 1900, 70, 22); fs('#1a1814', 4, INKC); g.save(); ell(540, 1900, 70, 22); g.clip(); for (let k = -6; k <= 6; k++) line([[540 + k * 12, 1876], [540 + k * 12, 1924]], 4, '#4a463e'); g.restore();
  g.lineCap = 'round'; for (let i = 0; i < 160; i++) { const x = -260 + hash(i * 1.9) * 1600, y = F + 40 + Math.pow(hash(i * 2.7), .7) * 900, a = hash(i * 4.3) * Math.PI, l = 20 + 40 * hash(i * 6.1); line([[x, y], [x + Math.cos(a) * l, y + Math.sin(a) * l * .3]], 3, INKC); line([[x, y], [x + Math.cos(a) * l, y + Math.sin(a) * l * .3]], 1.8, `rgba(${200 + 40 * hash(i)},${170 + 30 * hash(i)},90,.85)`); }
  // a dented steel bowl, empty
  ell(-90, 1660, 80, 24); fs('#2a2824', 3, INKC); ell(-90, 1650, 80, 24); fs(lg(-170, 0, 0, 0, ['#9a968c', '#5a5850']), 3, INKC); ell(-90, 1648, 62, 16); g.fillStyle = '#3a3832'; g.fill();
  // the ladder: two rails, eight rungs, rope lashings, worn where hands go
  const X0 = ENC.lx - 74, X1 = ENC.lx + 74, B = ENC.lbase, Tp = ENC.ltop; cshadow(ENC.lx, B + 6, 170, 26, .55);
  for (let k = 0; k < 9; k++) { const y = B - 90 - k * ((B - Tp - 60) / 8.5); woodBar(X0 - 4, y, X1 + 4, y, 22, k * 3, ['#a8865a', '#86643e', '#563a1e']); for (const xx of [X0, X1]) { for (let j = -1; j <= 1; j++) line([[xx - 12, y + j * 6 - 8], [xx + 12, y + j * 6 + 8]], 3, '#3a2a14'); } g.fillStyle = 'rgba(255,240,200,.25)'; g.fillRect(X0 + 20, y - 10, X1 - X0 - 40, 4); }
  woodBar(X0, B, X0, Tp, 30, 1); woodBar(X1, B, X1, Tp, 30, 5);
});
function enclosure(t) { g.drawImage(ENCTEX, -ENC.ox, -ENC.oy); L(300, 320, 1100, '255,214,150', .95, .2); L(980, 550, 500, '150,200,220', .4, .05); }
// the bananas, hung by a rope from the hook above the ladder
function bananas(x, y, s, t, o = {}) { const sw = Math.sin(t * 1.1) * .05 * (o.sway === undefined ? 1 : o.sway); line([[x, 134], [x + Math.sin(sw) * (y - 134), y]], 6, INKC); line([[x, 134], [x + Math.sin(sw) * (y - 134), y]], 3.5, '#a8865a');
  g.save(); g.translate(x + Math.sin(sw) * (y - 134), y); g.rotate(-sw); g.scale(s, s);
  rr(-10, -6, 20, 46, 6); fs(lg(-10, 0, 10, 0, ['#6a7a3a', '#3a4a1c']), 3, INKC);
  const B_ = [[-1, .9], [-.55, .95], [-.15, 1], [.25, 1], [.65, .95], [1, .9]];
  for (const back of [1, 0]) B_.forEach(([d, l], i) => { if ((i % 2) !== back) return; const ang = d * .9 + Math.PI / 2, L_ = 150 * l; g.save(); g.translate(0, 30); g.rotate(ang - Math.PI / 2);
    const P = () => { g.beginPath(); g.moveTo(-8, 0); g.bezierCurveTo(-30, L_ * .4, -28, L_ * .8, 6 * Math.sign(d || 1), L_); g.bezierCurveTo(14, L_ * .75, 16, L_ * .4, 8, 0); g.closePath(); };
    P(); g.fillStyle = lg(-24, 0, 16, 0, back ? ['#8a6a14', '#b89428', '#7a5a10'] : ['#c8a420', '#f2d24a', '#e8c23a', '#9a7414']); g.fill(); g.save(); P(); g.clip();
    for (let k = 0; k < 9; k++) circ(-12 + hash(i * 9 + k) * 22, L_ * (.2 + .7 * hash(i * 5 + k * 3)), 1.5 + 2.5 * hash(k + i), 'rgba(80,46,10,.7)'); line([[-2, 4], [-12, L_ * .5], [2, L_ * .95]], 2, 'rgba(120,90,20,.5)'); g.restore();
    P(); g.strokeStyle = INKC; g.lineWidth = 3; g.stroke(); rr(-6, L_ - 4, 12, 14, 4); fs('#2a2210', 2, INKC); g.restore(); });
  g.restore(); }
// sprinkler water: sheets of streaks from each rose, splashes where it lands; k = how open the valve is
function spray(t, k, floorY = 1700) { if (k <= 0) return; g.save(); g.lineCap = 'round';
  for (const nx of [160, 920]) { for (let i = 0; i < 120; i++) { const a = (hash(i * 3.1 + nx) - .5) * 1.5, ph = (t * 3.2 + hash(i * 7.3 + nx)) % 1, len = 60 + 80 * hash(i * 5.7), sp = floorY - 240, x0 = nx + Math.sin(a) * ph * sp * .9, y0 = 240 + ph * sp; g.strokeStyle = `rgba(215,235,248,${(.55 + .4 * hash(i)) * k})`; g.lineWidth = 3 + 3.5 * hash(i * 2.3); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 - Math.sin(a) * len * .9, y0 - len); g.stroke(); }
    g.fillStyle = `rgba(210,230,245,${.2 * k})`; g.beginPath(); g.moveTo(nx - 20, 236); g.lineTo(nx - 560, floorY); g.lineTo(nx + 560, floorY); g.lineTo(nx + 20, 236); g.closePath(); g.fill(); }
  for (let i = 0; i < 60; i++) { const x = -100 + hash(i * 2.9) * 1300, y = floorY - 60 + hash(i * 4.4) * 260, ph = (t * 4 + hash(i * 6.6)) % 1; g.strokeStyle = `rgba(220,235,250,${.6 * k * (1 - ph)})`; g.lineWidth = 2.5; g.beginPath(); g.ellipse(x, y, 10 + 30 * ph, (10 + 30 * ph) * .25, 0, Math.PI, TAU); g.stroke(); for (let j = 0; j < 3; j++) circ(x + (j - 1) * 14 * ph * 2, y - 30 * Math.sin(ph * Math.PI) * (1 + j * .3), 2.5, `rgba(220,235,250,${.7 * k * (1 - ph)})`); }
  g.restore(); }
// what the water leaves: a sheen on the floor
function puddle(k, t) { if (k <= 0) return; g.save(); g.globalAlpha = k; for (let i = 0; i < 6; i++) { ell(60 + i * 190 + hash(i) * 60, 1700 + hash(i * 3) * 220, 160 + 80 * hash(i * 5), 30 + 14 * hash(i * 7)); g.fillStyle = 'rgba(120,150,170,.22)'; g.fill(); } g.globalCompositeOperation = 'screen'; for (let i = 0; i < 6; i++) { ell(40 + i * 190 + hash(i) * 60, 1694 + hash(i * 3) * 220, 70, 5); g.fillStyle = 'rgba(255,230,190,.35)'; g.fill(); } g.restore(); }
// the iron door in the back wall: open 0..1 swings it toward the camera
function ironDoor(open, x = 100, y = ENC.floor, w = 260, h = 560) { g.save(); rr(x - 8, y - h - 8, w + 16, h + 8, 4); g.fillStyle = '#0c0a08'; g.fill(); g.fillStyle = 'rgba(255,214,150,.06)'; g.fillRect(x, y - h, w, h);
  g.translate(x, y); g.scale(Math.cos(open * 1.25), 1); line([[0, -h], [w, -h]], 14, INKC); line([[0, -h], [w, -h]], 9, '#3a3632'); line([[0, -h * .5], [w, -h * .5]], 12, '#2e2a26'); line([[0, -6], [w, -6]], 14, INKC); line([[0, -6], [w, -6]], 9, '#3a3632');
  for (let k = 0; k <= 5; k++) ironBar(k * w / 5, -h, k * w / 5, 0, 10); rr(w - 40, -h * .55, 26, 44, 4); fs('#6a5a3a', 3, INKC); g.restore(); }
// the valve on the left wall; locked shows a chain and a padlock (the water is gone)
function valve(t, turn, locked = 0) { g.save(); g.translate(30, 690); line([[0, -20], [0, 40]], 26, INKC); line([[0, -20], [0, 40]], 20, '#6a6458'); g.rotate(turn); circ(0, 0, 50, INKC); circ(0, 0, 44, '#a82a22'); circ(0, 0, 32, '#2a1a14'); for (let k = 0; k < 4; k++) { g.save(); g.rotate(k * Math.PI / 2); rr(-5, -40, 10, 40, 3); fs('#a82a22', 2, INKC); g.restore(); } circ(0, 0, 10, '#c8c0b0', 2); g.restore();
  if (locked > 0) { g.save(); g.globalAlpha = clamp(locked * 2); for (let k = 0; k < 7; k++) { ell(-40 + k * 13, 690 - 30 + k * 10, 9, 6); g.strokeStyle = INKC; g.lineWidth = 7; g.stroke(); g.strokeStyle = '#8a8a86'; g.lineWidth = 4; g.stroke(); } const py = 690 + 50 + (1 - eo(clamp(locked))) * -60; rr(28, py, 44, 40, 6); fs(lg(0, py, 0, py + 40, ['#d8b860', '#7a5a1c']), 3, INKC); g.beginPath(); g.arc(50, py, 14, Math.PI, TAU); g.strokeStyle = INKC; g.lineWidth = 8; g.stroke(); g.strokeStyle = '#9a9a96'; g.lineWidth = 5; g.stroke(); circ(50, py + 20, 4, INKC); g.restore(); } }
