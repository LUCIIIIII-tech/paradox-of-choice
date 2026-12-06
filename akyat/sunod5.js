// ================= sunod, part 5: the walk, at ankle height. Jeans and canvas sneakers in side view, a real 2-bone leg,
// wet asphalt with a puddle that mirrors the legs, splashes on each heel strike, bokeh of the street behind. =================
const GY = 1560;                                   // the ground line on screen
// two-bone IK: hip -> knee -> ankle, the knee always bends forward (+x)
function ik2(h, a, l1, l2) { const dx = a[0] - h[0], dy = a[1] - h[1], d = Math.min(l1 + l2 - .01, Math.hypot(dx, dy)), ang = Math.atan2(dy, dx), c1 = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)); return [h[0] + Math.cos(ang - c1) * l1, h[1] + Math.sin(ang - c1) * l1]; }
// the gait: stride length, lift, how the foot rolls; 'meek' = short shuffling steps, eyes down; 'sure' = long, even, heel-to-toe
function gaitFoot(ph, G) { const p = ((ph % TAU) + TAU) % TAU, swing = p < Math.PI * G.duty ? 0 : 1, u = swing ? (p - Math.PI * G.duty) / (TAU - Math.PI * G.duty) : p / (Math.PI * G.duty);
  const x = swing ? lerp(-G.stride / 2, G.stride / 2, ss(u)) : lerp(G.stride / 2, -G.stride / 2, u), y = swing ? -Math.sin(u * Math.PI) * G.lift : 0;
  const pitch = swing ? lerp(.45, -.25, u) * G.roll : (u < .15 ? -.25 * G.roll * (1 - u / .15) : u > .7 ? .6 * G.roll * (u - .7) / .3 : 0); return { x, y, pitch, swing, u }; }
const GAIT = { meek: { stride: 330, lift: 26, roll: .5, duty: 1.25, speed: 6.2 }, sure: { stride: 560, lift: 60, roll: 1.1, duty: 1.15, speed: 5.4 } };
// a canvas sneaker in side view, toe to +x: rubber sole with tread, toe cap, canvas upper, eyelets and laces, heel tab
function sneaker(x, y, s, pitch, far) { g.save(); g.translate(x, y); g.rotate(pitch); g.scale(s, s); const dk = far ? .55 : 1, C = (r, gg, b) => `rgb(${r * dk | 0},${gg * dk | 0},${b * dk | 0})`;
  // sole
  const SO = new Path2D(); SO.moveTo(-120, -6); SO.lineTo(150, -6); SO.quadraticCurveTo(205, -6, 210, -30); SO.lineTo(214, 4); SO.quadraticCurveTo(205, 22, 150, 22); SO.lineTo(-115, 22); SO.quadraticCurveTo(-136, 20, -134, 0); SO.closePath();
  g.fillStyle = lg(0, -6, 0, 22, [C(238, 232, 218), C(200, 192, 176)]); g.fill(SO); g.strokeStyle = '#140e08'; g.lineWidth = 3; g.stroke(SO);
  g.strokeStyle = far ? 'rgba(40,30,20,.5)' : 'rgba(60,46,30,.6)'; g.lineWidth = 2; for (let k = -110; k < 200; k += 14) { g.beginPath(); g.moveTo(k, 14); g.lineTo(k + 6, 22); g.stroke(); }                 // tread
  line([[-125, 4], [205, 4]], 2, 'rgba(60,40,20,.5)'); stains(-130, -6, 340, 28, 6, 3);
  // upper
  const UP = new Path2D(); UP.moveTo(-118, -6); UP.quadraticCurveTo(-130, -70, -100, -112); UP.lineTo(-40, -118); UP.quadraticCurveTo(30, -96, 90, -60); UP.quadraticCurveTo(160, -40, 200, -26); UP.lineTo(150, -6); UP.closePath();
  g.fillStyle = lg(0, -118, 0, -6, [C(52, 56, 70), C(34, 36, 48), C(22, 24, 32)]); g.fill(UP); g.save(); g.clip(UP);
  g.strokeStyle = 'rgba(255,255,255,.05)'; g.lineWidth = 1.5; for (let k = -140; k < 220; k += 6) { g.beginPath(); g.moveTo(k, -120); g.lineTo(k + 30, 0); g.stroke(); }                                          // canvas weave
  g.fillStyle = lg(0, -60, 0, -6, [C(220, 212, 196), C(190, 180, 164)]); g.beginPath(); g.moveTo(110, -52); g.quadraticCurveTo(170, -40, 205, -26); g.lineTo(150, -6); g.lineTo(100, -6); g.closePath(); g.fill();   // rubber toe cap
  g.fillStyle = 'rgba(255,220,170,.18)'; ell(-20, -96, 80, 14, -.15); g.fill(); g.restore(); g.strokeStyle = '#100c08'; g.lineWidth = 3.5; g.stroke(UP);
  line([[-100, -112], [-98, -20]], 2.5, 'rgba(0,0,0,.5)'); rr(-128, -110, 22, 50, 6); fs(C(160, 40, 40), 2.5, '#100c08');                                                                                  // heel seam, tab
  for (let k = 0; k < 5; k++) { const ex = -30 + k * 24, ey = -112 + k * 12; circ(ex, ey, 5, C(200, 200, 204)); circ(ex, ey, 2.5, '#0a0a0c'); line([[ex - 4, ey - 4], [ex + 20, ey + 8]], 4, C(236, 232, 222)); }    // eyelets and laces
  line([[-24, -116], [-60, -134], [-70, -150]], 4, C(236, 232, 222)); g.restore(); }
// jeans: a tapered tube through hip, knee, ankle; folds behind the knee and stacked above the hem
function jeansLeg(h, k, a, far, t) { const P = [h, k, a], wd = [190, 150, 122], n = 3; const L_ = [], R_ = [];
  for (let i = 0; i < n; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[Math.min(n - 1, i + 1)], d = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) || 1, nx = -(p1[1] - p0[1]) / d, ny = (p1[0] - p0[0]) / d; L_.push([P[i][0] + nx * wd[i] / 2, P[i][1] + ny * wd[i] / 2]); R_.unshift([P[i][0] - nx * wd[i] / 2, P[i][1] - ny * wd[i] / 2]); }
  const J = new Path2D(); J.moveTo(...L_[0]); J.quadraticCurveTo(L_[1][0], L_[1][1], (L_[1][0] + L_[2][0]) / 2, (L_[1][1] + L_[2][1]) / 2); J.lineTo(...L_[2]); J.lineTo(...R_[0]); J.quadraticCurveTo(R_[1][0], R_[1][1], (R_[1][0] + R_[2][0]) / 2, (R_[1][1] + R_[2][1]) / 2); J.lineTo(...R_[2]); J.closePath();
  const dk = far ? .5 : 1; g.fillStyle = lg(k[0] - 60, 0, k[0] + 60, 0, [`rgb(${24 * dk | 0},${36 * dk | 0},${60 * dk | 0})`, `rgb(${46 * dk | 0},${66 * dk | 0},${104 * dk | 0})`, `rgb(${30 * dk | 0},${44 * dk | 0},${74 * dk | 0})`]); g.fill(J);
  g.save(); g.clip(J); g.strokeStyle = `rgba(${far ? '20,26,40' : '140,160,200'},.12)`; g.lineWidth = 1.5; for (let i = -40; i < 60; i++) { g.beginPath(); g.moveTo(a[0] - 300 + i * 10, a[1] + 100); g.lineTo(a[0] - 100 + i * 10, h[1] - 100); g.stroke(); }   // twill
  g.strokeStyle = far ? 'rgba(0,0,0,.4)' : 'rgba(10,16,30,.6)'; g.lineWidth = 3; g.lineCap = 'round';
  for (let i = 0; i < 4; i++) { const yy = a[1] - 30 - i * 22; g.beginPath(); g.moveTo(a[0] - 46, yy); g.quadraticCurveTo(a[0], yy - 14 + (i % 2) * 10, a[0] + 46, yy - 4); g.stroke(); }                     // stacked hem folds
  for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(k[0] - 30 + i * 8, k[1] - 40 + i * 20); g.quadraticCurveTo(k[0] - 70, k[1] + i * 10, k[0] - 40, k[1] + 30 + i * 12); g.stroke(); }                          // behind-the-knee folds
  g.strokeStyle = 'rgba(200,170,90,.55)'; g.lineWidth = 2; g.setLineDash([7, 6]); g.beginPath(); g.moveTo(h[0] + 20, h[1]); g.quadraticCurveTo(k[0] + 34, k[1], a[0] + 30, a[1] - 10); g.stroke(); g.setLineDash([]);   // outseam stitch
  g.fillStyle = far ? 'rgba(0,0,0,0)' : 'rgba(255,214,160,.16)'; g.fillRect(k[0] + 10, h[1], 60, a[1] - h[1]); g.restore();
  g.strokeStyle = '#06080c'; g.lineWidth = 3.5; g.stroke(J); rr(a[0] - 64, a[1] - 20, 128, 26, 8); fs(far ? '#141a26' : '#24324c', 3, '#06080c'); }
// the whole low shot: ground, reflection, the two legs, splashes; returns nothing. o.gait = GAIT.x, o.ph = phase
function lowWalk(t, o = {}) { const G = o.gait || GAIT.meek, ph = o.ph === undefined ? t * G.speed : o.ph, scroll = (o.dist === undefined ? t * G.speed / TAU * G.stride * 2 : o.dist);
  // behind: the street, out of focus: dark walls, the lamp and windows as bokeh
  g.fillStyle = lg(0, 0, 0, GY, ['#0a0b12', '#16182a', '#24222a']); g.fillRect(-300, -300, 1700, GY + 300);
  for (let i = 0; i < 26; i++) { const bx = ((hash(i * 3.3) * 1600 - scroll * .15) % 1600 + 1600) % 1600 - 260, by = 300 + hash(i * 5.1) * 1050, r = 30 + 70 * hash(i * 7.7), warm = hash(i * 2.2) > .35;
    g.fillStyle = rg(bx, by, r * .6, r, [`rgba(${warm ? '255,196,120' : '150,180,230'},${.18 + .2 * hash(i)})`, 'rgba(0,0,0,0)']); g.beginPath(); g.arc(bx, by, r, 0, TAU); g.fill(); g.strokeStyle = `rgba(${warm ? '255,210,150' : '170,200,240'},${.12 * hash(i * 9)})`; g.lineWidth = 2; g.stroke(); }
  // ground in perspective toward the horizon, wet, scrolling with the walk
  g.fillStyle = lg(0, GY - 160, 0, 2200, ['#1a1a20', '#2a2a30', '#141418']); g.fillRect(-300, GY - 160, 1700, 900);
  for (let i = 0; i < 260; i++) { const zz = hash(i * 4.4), yy = GY - 160 + Math.pow(zz, 1.8) * 600, sp = .3 + zz * 1.6, xx = ((hash(i * 1.9) * 1800 - scroll * sp) % 1800 + 1800) % 1800 - 360; g.fillStyle = `rgba(${hash(i) > .5 ? '90,90,96' : '6,6,8'},${.25 + .3 * hash(i * 3)})`; g.fillRect(xx, yy, 3 + 9 * zz, 2 + 3 * zz); }
  // the puddle band under the feet: mirror
  const PZ = new Path2D(); PZ.ellipse(540 - ((scroll * 1.0) % 2200) + 1100, GY + 120, 620, 90, 0, 0, TAU); PZ.ellipse(540 - (((scroll + 1100) * 1.0) % 2200) + 1100, GY + 140, 520, 80, 0, 0, TAU);
  g.save(); g.clip(PZ); g.fillStyle = 'rgba(10,12,18,.9)'; g.fillRect(-300, GY - 20, 1700, 400); g.save(); g.translate(0, 2 * GY + 40); g.scale(1, -1); g.globalAlpha = .45; legsPair(t, ph, G, o, true); g.restore();
  for (let r = 0; r < 6; r++) { const p = (t * .6 + r / 6) % 1, rx = 200 + hash(r * 3.1 + Math.floor(t * .6 + r / 6)) * 700; g.strokeStyle = `rgba(220,230,240,${.35 * (1 - p)})`; g.lineWidth = 2; g.beginPath(); g.ellipse(rx, GY + 130, 10 + p * 90, (10 + p * 90) * .18, 0, 0, TAU); g.stroke(); }
  g.restore(); g.strokeStyle = 'rgba(200,210,230,.18)'; g.lineWidth = 2; g.stroke(PZ);
  legsPair(t, ph, G, o, false);
  L(700, 300, 800, '255,206,140', .6, .12); L(540, GY - 300, 760, null, .9); L(560, GY + 260, 820, null, .75); }
function legsPair(t, ph, G, o, mirror) { const HIP = [o.hipX || 520, GY - 1150 + Math.sin(ph * 2) * 10 * G.roll], LT = 610, LS = 560;
  for (const far of [1, 0]) { const f = gaitFoot(ph + (far ? Math.PI : 0), G), ank = [HIP[0] + f.x + 30, GY - 70 + f.y], kn = ik2(HIP, ank, LT, LS);
    sneaker(ank[0] - 40, GY - 18 + f.y, 1.3, -f.pitch, far); jeansLeg([HIP[0] + (far ? -18 : 0), HIP[1]], kn, ank, far, t);
    if (!mirror && !f.swing && f.u < .12) { const d = f.u / .12; for (let i = 0; i < 9; i++) { const vx = (hash(i * 3.7 + Math.floor(ph / TAU)) - .3) * 260, vy = -(120 + 160 * hash(i * 5.3)); circ(ank[0] + 80 + vx * d, GY + vy * d + 300 * d * d, 4 + 4 * (1 - d), `rgba(220,235,240,${.7 * (1 - d)})`); } } } }
