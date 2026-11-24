// ================= bystander, part 2: the MRT platform from the floor, the 1968 booth, the ring of shoes, the icons. =================
// floor-level projection: camera 0.3 m up, horizon HOR2, focal FOC2. A point on the floor at (X, Z) and height Yh.
const HOR2 = 900, FOC2 = 1100, CAMH = .3;
const pp = (X, Z, Yh = 0) => [540 + FOC2 * X / Z, HOR2 + FOC2 * (CAMH - Yh) / Z];
// ---- the platform: granite tiles, the yellow tactile strip and the edge on the right, the track pit, pillars, the ceiling tubes; the train passing ----
const PLATC = paint(mk(1080, 1920), (w, h) => {
  g.fillStyle = lg(0, 0, 0, HOR2 + 40, ['#2a2c30', '#3a3c40', '#4a4a4c']); g.fillRect(0, 0, w, HOR2 + 40);                                   // the ceiling and far wall
  for (let i = 0; i < 9; i++) { const z = 3 + i * 4, [x0, y0] = pp(-1.6, z, 3.2), [x1] = pp(.6, z, 3.2); g.fillStyle = 'rgba(240,246,255,.9)'; g.fillRect(x0, y0 - 6 * 6 / z, x1 - x0, 12 * 4 / z + 1); }   // fluorescent tubes
  for (const X of [-2.2, 1.0]) for (let i = 0; i < 6; i++) { const z = 4 + i * 6, [xa, ya] = pp(X - .25, z, 3.2), [xb, yb] = pp(X + .25, z, 0); g.fillStyle = lg(xa, 0, xb, 0, ['#5a5a58', '#8a8a86', '#4a4a48']); g.fillRect(xa, ya, xb - xa, yb - ya); g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 1; for (let k = 0; k < 10; k++) { const yy = lerp(ya, yb, k / 10); line([[xa, yy], [xb, yy]], 1, 'rgba(0,0,0,.25)'); } }   // tiled pillars
  // the floor
  g.fillStyle = lg(0, HOR2, 0, h, ['#4a4a4a', '#6a6866', '#5a5856']); g.fillRect(0, HOR2, w, h - HOR2);
  for (let i = -12; i <= 6; i++) { const a = pp(i * .6, 60), b = pp(i * .6, .3); line([a, b], 2, 'rgba(20,20,22,.6)'); }
  for (let z = .6; z < 60; z *= 1.35) { const y = pp(0, z)[1]; line([[0, y], [w, y]], 1 + 2 / z, 'rgba(20,20,22,.55)'); }
  speckle(0, HOR2, w, h - HOR2, 11);
  // the tactile strip: yellow, with the dome dots
  const s0 = pp(1.15, 60), s1 = pp(1.45, 60), s2 = pp(1.45, .5), s3 = pp(1.15, .5); poly([s0, s1, s2, s3]); g.fillStyle = '#d8b028'; g.fill();
  for (let z = .7; z < 30; z *= 1.12) for (let k = 0; k < 4; k++) { const [dx, dy] = pp(1.18 + k * .08, z); circ(dx, dy, 18 / z, 'rgba(120,90,10,.6)'); circ(dx - 4 / z, dy - 4 / z, 7 / z, 'rgba(255,240,170,.6)'); }
  // the edge and the track pit beyond it
  const e0 = pp(1.5, 60), e1 = pp(1.5, .5); g.fillStyle = '#0c0c0e'; g.beginPath(); g.moveTo(...e0); g.lineTo(w + 50, e0[1] - 20); g.lineTo(w + 50, h); g.lineTo(...e1); g.fill(); line([e0, e1], 6, '#e8e4d8');
});
function trainPass(t, k) { if (k <= 0) return; g.save(); g.beginPath(); const e0 = pp(1.5, 60), e1 = pp(1.5, .5); g.moveTo(...e0); g.lineTo(1500, e0[1] - 400); g.lineTo(1500, 2000); g.lineTo(...e1); g.clip();
  for (let i = 0; i < 24; i++) { const z = 2 + ((i * 2.5 + t * 30) % 60), [x, y] = pp(1.9, z, 1.2), sc = 1 / z; g.fillStyle = `rgba(240,246,255,${.7 * k})`; g.fillRect(x - 60 * sc * 20, y - 200 * sc * 6, 120 * sc * 20, 140 * sc * 6); }
  g.globalCompositeOperation = 'screen'; g.fillStyle = `rgba(180,200,240,${.25 * k})`; g.fillRect(500, 0, 1000, 2000); g.restore(); }
function platformSet(t, o = {}) { g.fillStyle = '#2a2a2e'; g.fillRect(-400, -400, 1900, 2800); g.fillStyle = '#4a4846'; g.fillRect(-400, HOR2, 1900, 2000); g.drawImage(PLATC, 0, 0); trainPass(t, o.train || 0);
  for (let i = 0; i < 9; i++) { const z = 3 + i * 4, [x, y] = pp(-.5, z, 3.2); L(x, y, 900 / z + 60, '230,240,255', .9, .06); } L(540, 1500, 900, null, .6); }
// a commuter standing on the platform at (X, Z): scaled by distance, hazed when far
function commuter(X, Z, t, o = {}) { const [x, y] = pp(X, Z); personBack(x, y, FOC2 / Z, t, o); }
// the phone dropped from her hand, sliding on the tiles with friction, the screen still lit
function droppedPhone(t, t0, x0, y0, rot0) { const u = Math.max(0, t - t0), d = 260 * (1 - Math.exp(-3.2 * u)), r = rot0 + .9 * (1 - Math.exp(-2.6 * u));
  g.save(); g.translate(x0 + d, y0 + d * .18); g.rotate(r); g.scale(1, .55); g.fillStyle = 'rgba(0,0,0,.5)'; g.beginPath(); g.roundRect(-58, -100, 130, 220, 20); g.fill();
  g.beginPath(); g.roundRect(-64, -112, 128, 224, 20); g.fillStyle = '#0c0c10'; g.fill(); g.strokeStyle = '#3a3a40'; g.lineWidth = 3; g.stroke(); g.beginPath(); g.roundRect(-56, -104, 112, 208, 14); g.fillStyle = lg(0, -104, 0, 104, ['#4a6ab8', '#2a3a78']); g.fill();
  for (let k = 0; k < 4; k++) { g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(-40, -70 + k * 36, 80 - (k % 2) * 30, 12); } g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-30, -90); g.lineTo(10, -10); g.lineTo(-10, 60); g.stroke(); g.restore();
  L(x0 + d, y0 + d * .18, 260, '120,160,255', .9, .3); }

// ---- 1968: a booth with an intercom box, a headset, a microphone on a stand; a typed sheet ----
function labBooth(t, o = {}) { g.fillStyle = lg(0, -400, 0, 2400, ['#2a2620', '#3a3428', '#1a1612']); g.fillRect(-400, -400, 1900, 2800);
  for (let i = 0; i < 12; i++) { rr(-200 + i * 120, -200, 110, 1240, 4); g.fillStyle = i % 2 ? '#4a4234' : '#443c30'; g.fill(); for (let k = 0; k < 40; k++) { g.fillStyle = 'rgba(0,0,0,.35)'; circ(-180 + i * 120 + (k % 4) * 24, -150 + Math.floor(k / 4) * 110, 3, 'rgba(0,0,0,.4)'); } }   // perforated acoustic panels
  tableTop(1040, 5);
  // the intercom: a wooden box, a cloth grille, a toggle and a red lamp
  g.save(); g.translate(540, 760); rr(-260, -200, 520, 400, 24); fs(lg(-260, 0, 260, 0, ['#5a3a1e', '#8a5a2e', '#6a4422']), 4, '#1a0e04'); g.save(); rr(-260, -200, 520, 400, 24); g.clip(); grain(-260, -200, 520, 400, 300, 'rgba(30,14,4,A)', 0, 3); g.restore();
  rr(-200, -150, 300, 280, 16); g.fillStyle = '#3a3428'; g.fill(); g.save(); rr(-200, -150, 300, 280, 16); g.clip(); for (let i = 0; i < 60; i++) line([[-200 + i * 5, -150], [-200 + i * 5, 130]], 1.5, 'rgba(0,0,0,.35)'); for (let i = 0; i < 56; i++) line([[-200, -150 + i * 5], [100, -150 + i * 5]], 1, 'rgba(255,240,200,.06)'); g.restore(); g.strokeStyle = '#1a0e04'; g.lineWidth = 3; rr(-200, -150, 300, 280, 16); g.stroke();
  circ(180, -90, 34, lg(146, -124, 214, -56, ['#e0e4e8', '#6a6e74'])); circ(180, -90, 34, '#141418', 3); line([[180, -90], [196, -128]], 8, '#c8ccd0'); const on = Math.sin(t * 4) > 0; circ(180, 60, 18, on ? '#ff3a2a' : '#4a1410'); if (on) glow(180, 60, 60, '255,60,40', .5);
  g.fillStyle = '#e8dcc0'; g.font = '30px "Courier New", monospace'; g.textAlign = 'center'; g.fillText('INTERCOM', 180, 140); g.restore();
  // the headset on the desk
  g.save(); g.translate(300, 1220); g.strokeStyle = '#1a1a1e'; g.lineWidth = 18; g.beginPath(); g.arc(0, 0, 150, Math.PI * 1.05, Math.PI * 1.95); g.stroke(); g.strokeStyle = '#5a5a60'; g.lineWidth = 6; g.stroke();
  for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * 150, 30, 56, 70, 0, 0, TAU); g.fillStyle = lg(sd * 150 - 56, 0, sd * 150 + 56, 0, ['#2a2a30', '#5a5a62', '#1a1a1e']); g.fill(); g.strokeStyle = '#05050a'; g.lineWidth = 3; g.stroke(); g.beginPath(); g.ellipse(sd * 150, 30, 36, 48, 0, 0, TAU); g.fillStyle = '#121216'; g.fill(); }
  g.strokeStyle = '#1a1a1e'; g.lineWidth = 6; g.beginPath(); g.moveTo(150, 90); g.bezierCurveTo(200, 240, 420, 200, 520, 260); g.stroke(); g.restore();
  // the typed sheet
  g.save(); g.translate(800, 1300); g.rotate(.08); g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(-150, -180, 320, 400); g.fillStyle = '#ece6d4'; g.fillRect(-160, -190, 320, 400); g.fillStyle = '#2a2622'; g.font = 'bold 22px "Courier New", monospace'; g.textAlign = 'left'; g.fillText('SUBJECT 14', -130, -150); g.font = '18px "Courier New", monospace'; g.fillText('Group: 1 / 2 / 5', -130, -116); for (let k = 0; k < 9; k++) { g.fillStyle = 'rgba(40,36,30,.55)'; g.fillRect(-130, -80 + k * 30, 240 - (k % 3) * 50, 8); } g.restore();
  L(540, 500, 1000, '255,214,150', 1, .2); L(540, 1200, 800, null, .6); }
// two glass bars that fill to a percentage, labelled; k animates the fill
function statBars(t, a, b, ka, kb) { reset(); const draw = (x, v, k, lbl, col) => { const H_ = 500, y0 = 1060; g.save(); glass(x - 120, y0 - H_ - 20, 240, H_ + 40, 24, col, 4, col); const hh = H_ * v / 100 * k; g.fillStyle = lg(0, y0 - hh, 0, y0, [col, 'rgba(0,0,0,.3)']); g.beginPath(); g.roundRect(x - 96, y0 - hh, 192, hh, 14); g.fill();
    text(`${Math.round(v * k)}%`, x, y0 - hh - 60, 96, '#ffffff', 'Anton'); text(lbl, x, y0 + 74, 50, '#ffffff', 'Anton'); g.restore(); };
  if (ka > 0) draw(330, a, ka, 'MAG-ISA', '#2ee07a'); if (kb > 0) draw(750, b, kb, 'MAY 4 PANG IBA', '#ff4a5a'); }

// ---- shoes from above: a sneaker pair seen top-down, toe direction ang; drawn as a plate (sole edge, upper, laces, a toe cap) ----
function shoeTop(x, y, ang, s, col, k = 1) { g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
  for (const sd of [-1, 1]) { g.save(); g.translate(sd * 22, 0); const SO = SP([[0, -66], [16, -58], [20, -20], [16, 30], [12, 54], [0, 62], [-12, 54], [-16, 30], [-19, -20], [-15, -58]], 3); g.fillStyle = 'rgba(0,0,0,.45)'; g.save(); g.translate(4, 6); g.fill(SO); g.restore(); g.fillStyle = '#e8e4dc'; g.fill(SO); g.strokeStyle = '#05050a'; g.lineWidth = 2; g.stroke(SO);
    const UP = SP([[0, -58], [12, -50], [15, -16], [12, 30], [8, 48], [0, 52], [-8, 48], [-12, 30], [-14, -16], [-11, -50]], 3); g.fillStyle = col; g.fill(UP); g.save(); g.clip(UP); g.fillStyle = lg(-15, 0, 15, 0, ['rgba(255,255,255,.18)', 'rgba(0,0,0,0)', 'rgba(0,0,0,.35)']); g.fillRect(-20, -60, 40, 120); g.restore(); g.strokeStyle = '#05050a'; g.lineWidth = 2; g.stroke(UP);
    for (let i = 0; i < 4; i++) line([[-6, -30 + i * 10], [6, -26 + i * 10]], 2, '#f0ece4'); g.beginPath(); g.ellipse(0, 14, 8, 10, 0, 0, TAU); g.fillStyle = '#0a0a0c'; g.fill(); g.restore(); }    // laces, the ankle opening
  g.restore(); }
// a ring of standing people seen from above: their shoes round a fallen phone; each pair turns a little toward a neighbour, then (o.step) walks in
const RINGC = ['#2a3040', '#3a3a3e', '#8a1a22', '#4a3a2a', '#1e2a22', '#5a5a60', '#2a2a2e', '#34405a'];
function shoeRing(t, o = {}) { g.fillStyle = '#5a5856'; g.fillRect(-400, -400, 1900, 2800); for (let i = -3; i < 14; i++) { line([[-400, i * 180], [1500, i * 180]], 3, 'rgba(20,20,22,.5)'); line([[i * 180, -400], [i * 180, 2400]], 3, 'rgba(20,20,22,.5)'); } speckle(-400, -400, 1900, 2800, 29);
  const cx = 540, cy = 1000; g.save(); g.translate(cx, cy); g.rotate(.3); g.beginPath(); g.roundRect(-70, -130, 140, 260, 22); g.fillStyle = '#0c0c10'; g.fill(); g.beginPath(); g.roundRect(-60, -118, 120, 236, 14); g.fillStyle = '#3a5aa8'; g.fill(); g.restore(); L(cx, cy, 300, '120,160,255', .8, .25);
  RINGC.forEach((col, i) => { const a = i / RINGC.length * TAU, R = 470 - (o.step ? 260 * ss(clamp((o.step(i)))) : 0), lookAt = (o.look || 0) * Math.sin(t * .8 + i) * .5 + (o.look || 0) * (i % 2 ? .35 : -.35);
    shoeTop(cx + Math.cos(a) * R, cy + Math.sin(a) * R, a - Math.PI / 2 + lookAt, 2.3, col); });
  L(540, 600, 1100, '230,240,255', 1, .15); L(540, 1300, 900, null, .6); }

// ---- the platform-app icons, drawn as glass badges, flying to the right-hand rail ----
function railIcon(kind, t, t0, ty) { const u = t - t0; if (u < 0 || u > 3.2) return; reset(); const k = clamp(u / .5), out = 1 - sm(t, t0 + 2.7, t0 + 3.2), p = ss(clamp((u - .6) / .9)), x = lerp(CX, 980, p), y = lerp(860, ty, p), sc = lerp(1.5, .7, p) * back(k, 1.6);
  g.save(); g.globalAlpha = out; g.translate(x, y + Math.sin(u * 9) * 8 * (1 - p)); g.scale(sc, sc); glass(-90, -90, 180, 180, 40, '#ffd040', 4, '#ffd040'); g.strokeStyle = '#ffffff'; g.lineWidth = 10; g.lineJoin = 'round'; g.lineCap = 'round';
  if (kind === 'save') { g.beginPath(); g.moveTo(-34, -50); g.lineTo(34, -50); g.lineTo(34, 54); g.lineTo(0, 24); g.lineTo(-34, 54); g.closePath(); g.stroke(); }
  if (kind === 'comment') { g.beginPath(); g.ellipse(0, -6, 52, 42, 0, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(-24, 30); g.lineTo(-40, 56); g.lineTo(-2, 36); g.stroke(); }
  if (kind === 'share') { g.beginPath(); g.moveTo(-46, 40); g.quadraticCurveTo(-40, -20, 20, -20); g.lineTo(20, -46); g.lineTo(56, -6); g.lineTo(20, 32); g.lineTo(20, 6); g.quadraticCurveTo(-20, 6, -46, 40); g.stroke(); }
  g.restore();
  if (p > .95) { g.save(); g.globalAlpha = out * (.5 + .5 * Math.sin(u * 10)); g.strokeStyle = '#ffd040'; g.lineWidth = 6; g.beginPath(); g.arc(980, ty, 80 + 20 * Math.sin(u * 6), 0, TAU); g.stroke(); g.restore(); } }
// "TULONG!" written large, then breaking up into dust that the crowd's noise carries off
const TULC = paint(mk(1000, 300), (w, h) => { g.font = '250px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 30; g.strokeStyle = '#000'; g.strokeText('TULONG!', 500, 160); g.fillStyle = '#ff3a48'; g.fillText('TULONG!', 500, 160); });
let TULP = null; function tulongBurst(t, t0, k) { if (!TULP) { TULP = []; const d = TULC.getContext('2d').getImageData(0, 0, 1000, 300).data; for (let y = 0; y < 300; y += 6) for (let x = 0; x < 1000; x += 6) { const i = (y * 1000 + x) * 4; if (d[i + 3] > 128) TULP.push([x, y, d[i], d[i + 1], d[i + 2]]); } }
  const u = Math.max(0, t - t0); reset(); if (u < .4) { g.save(); g.globalAlpha = k; g.translate(CX, 700); g.scale(1 + u * .2, 1 + u * .2); g.drawImage(TULC, -500, -150); g.restore(); return; }
  const v = u - .4; g.save(); for (const [x, y, r, gg, b] of TULP) { const h_ = hash(x * .37 + y * 1.31), dx = (x - 500) * (1 + v * .6) + v * v * 300 * (h_ - .3) + Math.sin(v * 3 + h_ * 9) * 40 * v, dy = y - 150 - v * 120 * h_ + v * v * 90; g.globalAlpha = k * Math.max(0, 1 - v * (.5 + h_ * .8)); g.fillStyle = `rgb(${r},${gg},${b})`; g.fillRect(CX + dx, 700 + dy, 6, 6); } g.restore(); }
function tableTop(y, seed = 3) { g.fillStyle = lg(0, y, 0, 2400, ['#5a3218', '#3a1e0c', '#1e0e06']); g.fillRect(-400, y, 1900, 2400 - y);
  for (let i = 0; i < 160; i++) { const yy = y + Math.pow(hash(i * 1.7 + seed), 1.6) * (2400 - y), a = .1 + .25 * hash(i * 3.3); g.strokeStyle = hash(i * 2.2) > .78 ? `rgba(255,200,140,${a * .5})` : `rgba(14,6,2,${a})`; g.lineWidth = 1 + 2.5 * hash(i * 4.4); g.beginPath(); for (let s = 0; s <= 30; s++) { const x = -400 + s * 64, d = Math.sin(s * .3 + i) * 4; s ? g.lineTo(x, yy + d) : g.moveTo(x, yy + d); } g.stroke(); }
  line([[-400, y], [1500, y]], 4, 'rgba(255,220,170,.3)'); }
