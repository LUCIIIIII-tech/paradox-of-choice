// ================= elevator, part 3: the hero pictures. The x-ray cutaway of the shaft, the shaft seen straight down and straight up, the steel rope,
// the safety brake on the rail, the air coming through the gaps, the phone in her hand, the guard's desk phone, the lobby. =================
const XC = '120,220,255';
// ---- the x-ray cutaway: the shaft from the machine room to the pit. Floors are 260 px apart; floor n sits at y = ELY(n). The car hangs between 12 and 11 ----
const ELY = n => 2600 - n * 260;
function elXray(t, o = {}) { const cy = o.carY === undefined ? ELY(12) + 130 : o.carY, x0 = 300, x1 = 780, a = o.a === undefined ? 1 : o.a;
  bgc('#040a14'); g.save(); g.strokeStyle = 'rgba(80,160,220,.08)'; g.lineWidth = 1; g.beginPath(); for (let x = -600; x < 1700; x += 60) { g.moveTo(x, -1200); g.lineTo(x, 3600); } for (let y = -1200; y < 3600; y += 60) { g.moveTo(-600, y); g.lineTo(1700, y); } g.stroke(); g.restore();
  const ln = (pts, w, al = 1) => { g.save(); g.globalCompositeOperation = 'lighter'; g.lineJoin = 'miter'; g.lineCap = 'butt'; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.strokeStyle = `rgba(${XC},${.12 * al * a})`; g.lineWidth = w * 3; g.stroke(); g.strokeStyle = `rgba(${XC},${.85 * al * a})`; g.lineWidth = w; g.stroke(); g.restore(); };
  // shaft walls, floors with their landing doors, the pit, the machine room
  ln([[x0 - 40, -700], [x0 - 40, 2700]], 3); ln([[x1 + 40, -700], [x1 + 40, 2700]], 3); ln([[x0 - 40, 2700], [x1 + 40, 2700]], 3);
  for (let n = 0; n <= 20; n++) { const y = ELY(n); ln([[x0 - 200, y], [x0 - 40, y]], 2, .7); ln([[x1 + 40, y], [x1 + 200, y]], 2, .7); g.save(); g.globalAlpha = .7 * a; text(String(n || 'G'), x0 - 120, y - 30, 40, `rgb(${XC})`, 'Anton', 'center', 0); g.restore(); }
  ln([[x0 - 60, -700], [x1 + 60, -700]], 4); g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = `rgba(${XC},${.85 * a})`; g.lineWidth = 4; g.beginPath(); g.arc(540, -600, 90, 0, TAU); g.stroke(); g.beginPath(); g.arc(540, -600, 30, 0, TAU); g.stroke(); g.restore();   // the sheave
  // guide rails
  for (const x of [x0 - 14, x1 + 14]) ln([[x, -680], [x, 2680]], 2, .6);
  // the ropes: n of them from the car to the sheave; one = the survivor glows when o.one
  const nr = o.ropes || 6; for (let i = 0; i < nr; i++) { const x = 500 + i * (80 / (nr - 1)), alive = !o.one || i === 2, k = o.one ? (alive ? 1 : 1 - o.one) : 1; if (k <= .02) continue; ln([[x, cy - 160], [x, -600 + 88]], alive && o.one ? 4 : 2.4, k); }
  if (o.one) { g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(255,220,120,${.5 * o.one})`; g.fillRect(531, -520, 10, cy - 160 + 520); g.filter = 'blur(12px)'; g.fillRect(526, -520, 20, cy - 160 + 520); g.restore(); }
  // the counterweight on the far side of the sheave
  ln([[630, -520], [630, 900]], 2, .7); ln([[600, 900], [660, 900], [660, 1180], [600, 1180], [600, 900]], 3, .8);
  // the car: a box with its doors, the person inside
  const cb = [[x0, cy - 160], [x1, cy - 160], [x1, cy + 160], [x0, cy + 160], [x0, cy - 160]]; ln(cb, 4); ln([[540, cy - 130], [540, cy + 160]], 2, .5);
  g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(${XC},${.08 * a})`; g.fillRect(x0, cy - 160, x1 - x0, 320); g.restore();
  if (!o.empty) { g.save(); g.translate(440, cy + 160); g.scale(.18, .18); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .55 * a; g.filter = 'brightness(3) saturate(0)'; g.drawImage(elFigC(), -350, -1470); g.restore(); }
  // the safety brakes on the rails beside the car
  for (const x of [x0 - 14, x1 + 14]) { const hl = o.brake || 0; ln([[x - 22, cy + 120], [x + 22, cy + 120], [x + 22, cy + 170], [x - 22, cy + 170], [x - 22, cy + 120]], 3, 1); if (hl) { g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(255,200,80,${.6 * hl})`; g.fillRect(x - 22, cy + 120, 44, 50); g.restore(); } }
  // the gap: between the car sill and the landing sill of 12, the drop to the pit (red)
  if (o.gap) { const k = o.gap, y12 = ELY(12); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(255,50,40,${.35 * k})`; g.fillRect(x1, y12, 40, cy + 160 - y12); g.restore();
    g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = `rgba(255,70,60,${k})`; g.lineWidth = 8; g.setLineDash([24, 16]); g.lineDashOffset = -t * 120; g.beginPath(); g.moveTo(x1 + 20, cy + 170); g.lineTo(x1 + 20, 2690); g.stroke(); g.setLineDash([]);
    g.translate(x1 + 20, 2690); g.fillStyle = `rgba(255,70,60,${k})`; g.beginPath(); g.moveTo(-30, -50); g.lineTo(30, -50); g.lineTo(0, 0); g.fill(); g.restore(); }
  // a ring travelling down to the lobby (the alarm reaching the guard)
  if (o.ring) { g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 3; i++) { const q = (t * .8 + i / 3) % 1; g.strokeStyle = `rgba(255,220,100,${.7 * (1 - q) * o.ring})`; g.lineWidth = 6; g.beginPath(); g.arc(540, lerp(cy, ELY(0), q), 120, 0, TAU); g.stroke(); } g.restore(); } }

// ---- straight down the shaft from the half-open doors: the landing sills shrinking into the dark, the rails converging, dust falling ----
function elShaftDown(t, k = 0, o = {}) { bgc('#000'); const vx = 540 + Math.sin(t * .7) * 10, vy = 1000, depth = lerp(1, 1.35, k);
  for (let i = 22; i >= 0; i--) { const z = Math.pow(.8, i) * depth, w = 1100 * z, h = 1500 * z, br = Math.pow(.86, i) * 1.5;
    const x0 = vx - w / 2, y0 = vy - h / 2; g.fillStyle = `rgb(${(70 * br) | 0},${(64 * br) | 0},${(58 * br) | 0})`; g.fillRect(x0, y0, w, h); g.fillStyle = `rgb(${(30 * br) | 0},${(28 * br) | 0},${(26 * br) | 0})`; g.fillRect(x0 + w * .06, y0 + h * .06, w * .88, h * .88);
    // each landing: the sill strip on the near wall, a dim edge of light under a landing door
    g.fillStyle = `rgba(190,196,204,${.8 * br})`; g.fillRect(x0 + w * .2, y0 + h * .06 - 4 * z, w * .6, 10 * z); if (i % 3 === 1) { g.fillStyle = `rgba(255,190,110,${.35 * br})`; g.fillRect(x0 + w * .3, y0 + h * .06 + 6 * z, w * .4, 3 * z); } }
  g.save(); g.strokeStyle = 'rgba(150,156,164,.5)'; g.lineWidth = 10; for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(vx + sx * 520 * depth, vy + 760); g.lineTo(vx + sx * 4, vy); g.stroke(); } g.restore();
  g.fillStyle = rg(vx, vy, 10, 500, ['rgba(0,0,0,1)', 'rgba(0,0,0,.3)', 'rgba(0,0,0,0)']); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 60; i++) { const q = (t * .25 + hash(i)) % 1, ang = hash(i * 3) * TAU, r = 700 * (1 - q); g.fillStyle = `rgba(220,200,170,${.5 * (1 - q)})`; g.fillRect(vx + Math.cos(ang) * r, vy + Math.sin(ang) * r * 1.3, 3 * (1 - q) + 1, 3 * (1 - q) + 1); }
  if (o.hands) { const op = o.hands; for (const sd of [-1, 1]) { g.save(); g.translate(540 + sd * (150 + op * 230), 1880); g.scale(-sd, 1); g.drawImage(elArmC(), -70, -60); ysHand(0, -60, 220, t, { rot: Math.PI + sd * .05, curl: [.6, .55, .6, .65], thumbA: .5, sleeve: false }); g.restore(); }
    for (const sd of [-1, 1]) { g.fillStyle = lg(0, 0, sd * 300, 0, ['#5a6068', '#2a2e34']); g.fillRect(sd < 0 ? 0 : 540 + 190 + op * 230, 0, 540 - 190 - op * 230, 1920); } } }
// ---- straight up the shaft from the pit: the car's underside with its light leaking, the ropes and rails going up into the dark ----
function elShaftUp(t) { bgc('#05060a'); const vx = 540, vy = 520;
  for (let i = 14; i >= 0; i--) { const z = Math.pow(.82, i), w = 1300 * z, h = 1900 * z, br = .25 + .75 * Math.pow(.85, i); g.strokeStyle = `rgba(${(90 * br) | 0},${(96 * br) | 0},${(110 * br) | 0},.8)`; g.lineWidth = 3 * z + 1; g.strokeRect(vx - w / 2, vy - h / 2 + 300 * (1 - z), w, h); }
  for (const sx of [-1, 1]) { g.strokeStyle = 'rgba(140,146,156,.6)'; g.lineWidth = 14; g.beginPath(); g.moveTo(vx + sx * 600, 1920); g.lineTo(vx + sx * 110, vy); g.stroke(); }
  // the car's floor seen from below: a dark box, the safety gear, the amber light leaking at its edges
  const cy = 820 + Math.sin(t * .6) * 6; g.fillStyle = lg(0, cy - 160, 0, cy + 160, ['#1a1c22', '#0a0a0e']); g.fill(elPoly([[300, cy - 120], [780, cy - 120], [860, cy + 140], [220, cy + 140]]));
  for (let i = 0; i < 6; i++) nvLine([[260 + i * 110, cy + 140], [330 + i * 85, cy - 120]], 4, 'rgba(70,74,84,.7)');
  g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = lg(0, cy + 120, 0, cy + 160, ['rgba(255,170,90,0)', 'rgba(255,170,90,.5)']); g.fillRect(220, cy + 120, 640, 40); g.filter = 'blur(20px)'; g.fillRect(220, cy + 130, 640, 30); g.restore();
  for (let i = 0; i < 5; i++) nvLine([[480 + i * 30, cy - 120], [520 + i * 10, 0]], 5, 'rgba(160,166,176,.7)');
  for (let i = 0; i < 40; i++) { const q = (t * .15 + hash(i)) % 1; g.fillStyle = `rgba(200,190,170,${.4 * Math.sin(q * Math.PI)})`; g.fillRect(hash(i * 3) * 1080, cy + 200 + q * 1600, 3, 3); } }
// ---- the steel rope, macro: six strands twisted round a core, each strand of wires; grease and a cold highlight. The rope slides up ----
const elRopeC = () => pkC('rope', 600, 1600, () => { g.fillStyle = '#0a0a0c'; g.fillRect(0, 0, 600, 1600);
  for (let s = 0; s < 6; s++) for (let y = -400; y < 2000; y += 300) { const off = s * 50; g.save(); g.translate(300, y + off); g.rotate(-.55);
    g.fillStyle = lg(0, -70, 0, 70, ['#4a4e54', '#c8ccd2', '#8a9098', '#2a2c30']); g.beginPath(); g.ellipse(0, 0, 330, 62, 0, 0, TAU); g.fill(); g.strokeStyle = '#08080a'; g.lineWidth = 6; g.stroke();
    g.save(); g.beginPath(); g.ellipse(0, 0, 330, 62, 0, 0, TAU); g.clip(); for (let w = -8; w <= 8; w++) { g.strokeStyle = w % 2 ? 'rgba(0,0,0,.35)' : 'rgba(255,255,255,.16)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-340, w * 8); g.quadraticCurveTo(0, w * 8 - 10, 340, w * 8); g.stroke(); }
    g.fillStyle = 'rgba(40,30,10,.35)'; g.beginPath(); g.ellipse(80, 30, 120, 30, 0, 0, TAU); g.fill(); g.restore(); g.restore(); }
  g.fillStyle = lg(0, 0, 600, 0, ['rgba(0,0,0,.9)', 'rgba(0,0,0,0)', 'rgba(255,255,255,.12)', 'rgba(0,0,0,0)', 'rgba(0,0,0,.95)']); g.fillRect(0, 0, 600, 1600); });
function elRope(t, strain = 0) { bgc('#060608'); const sy = (t * 40) % 300, sh = strain * Math.sin(t * 50) * 3; g.save(); g.translate(240 + sh, 0); g.beginPath(); g.rect(0, 0, 600, 1920); g.clip(); g.drawImage(elRopeC(), 0, -300 + sy); g.drawImage(elRopeC(), 0, 1300 + sy); g.restore();
  for (const x of [120, 960]) { g.globalAlpha = .5; g.drawImage(elRopeC(), x - 120, -200 + sy * .8, 240, 1600); g.drawImage(elRopeC(), x - 120, 1400 + sy * .8, 240, 1600); g.globalAlpha = 1; } }
// ---- the safety brake on the guide rail: the T-rail, the gear block, the wedge jaws closing (k), sparks ----
function elBrake(t, k = 0) { bgc('#0a0a0c'); const jaw = ss(k);
  g.fillStyle = lg(380, 0, 700, 0, ['#2a2c30', '#9aa0a8', '#e8ecf0', '#8a9098', '#2a2c30']); g.fillRect(470, -100, 140, 2200); g.fillStyle = lg(300, 0, 780, 0, ['#1a1c20', '#4a4e54', '#1a1c20']); g.fillRect(300, -100, 480, 70); g.fillRect(300, 1890, 480, 70);
  for (let i = 0; i < 40; i++) nvLine([[480 + hash(i) * 120, -100], [482 + hash(i) * 120, 2100]], 1, 'rgba(255,255,255,.08)');
  const by = 960 + Math.sin(t * 40) * 3 * jaw; g.fillStyle = lg(0, by - 260, 0, by + 260, ['#3a3e44', '#22252a', '#141518']); g.fillRect(180, by - 260, 720, 520); g.strokeStyle = '#050506'; g.lineWidth = 8; g.strokeRect(180, by - 260, 720, 520);
  for (const [x, y] of [[230, by - 210], [850, by - 210], [230, by + 210], [850, by + 210]]) { circ(x, y, 22, '#5a5e64'); circ(x, y, 22, '#050506', 4); nvLine([[x - 12, y], [x + 12, y]], 4, '#050506'); }
  for (const sd of [-1, 1]) { const gx = 540 + sd * (70 + 70 * (1 - jaw)); g.fillStyle = lg(gx, 0, gx + sd * 60, 0, ['#c8ccd2', '#5a5e64']); g.beginPath(); g.moveTo(gx, by - 160); g.lineTo(gx + sd * 70, by - 200); g.lineTo(gx + sd * 70, by + 200); g.lineTo(gx, by + 160); g.closePath(); g.fill(); g.strokeStyle = '#050506'; g.lineWidth = 5; g.stroke();
    for (let i = 0; i < 9; i++) nvLine([[gx, by - 140 + i * 35], [gx + sd * 16, by - 130 + i * 35]], 3, '#2a2c30'); }
  g.fillStyle = 'rgba(255,255,255,.7)'; text('SAFETY', 540, by - 200, 44, '#c8ccd2', 'Anton', 'center', 0);
  if (jaw > .5) { g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 70; i++) { const q = (t * 2.2 + hash(i)) % 1, sd = hash(i * 7) > .5 ? 1 : -1, x = 540 + sd * 70 + sd * q * (200 + 400 * hash(i * 3)), y = by + 160 + q * 300 + q * q * 500 * hash(i * 5); g.strokeStyle = `rgba(255,${180 + 60 * hash(i) | 0},90,${(1 - q) * (jaw - .5) * 2})`; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x - sd * 14, y - 22); g.stroke(); }
    g.fillStyle = rg(540, by + 170, 10, 260, ['rgba(255,200,120,.6)', 'rgba(255,120,40,0)']); g.fillRect(200, by - 100, 680, 600); g.restore(); } }
// ---- the air: threads of air coming in through the door seam, under and over the doors and from the ceiling vent; dust motes in the phone light ----
function elAir(t, a = 1) { const D = ELDR, cx = 540; g.save(); g.globalCompositeOperation = 'lighter';
  const thread = (x, y, dx, dy, i) => { const q = (t * .45 + hash(i)) % 1, L_ = 500; g.strokeStyle = `rgba(170,220,255,${.5 * a * Math.sin(q * Math.PI)})`; g.lineWidth = 4; g.beginPath(); for (let s = 0; s <= 14; s++) { const u = q * .6 + s / 14 * .4, px = x + dx * u * L_ + Math.sin(u * 9 + i) * 30 * Math.abs(dy), py = y + dy * u * L_ + Math.sin(u * 7 + i) * 30 * Math.abs(dx); s ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); };
  for (let i = 0; i < 8; i++) thread(cx, D.y0 + 80 + i * 120, (i % 2 ? 1 : -1) * .9, .3, i);
  for (let i = 0; i < 4; i++) thread(D.x0 + 60 + i * 100, D.y1, .2, -1, i + 20);
  for (let i = 0; i < 4; i++) thread(380 + i * 110, 180, .1, 1, i + 40);
  for (let i = 0; i < 70; i++) { const x = (hash(i) * 1080 + Math.sin(t * .3 + i) * 40), y = (hash(i * 3) * 1920 + t * 20 * (hash(i * 5) - .5)) % 1920; circ(x, y, 1.5 + hash(i * 7) * 2, `rgba(220,230,255,${.35 * a * hash(i * 9)})`); } g.restore(); }
// ---- the phone in her hand: lock screen with the battery (mode 'batt'), dialling 911 ('dial'), the share sheet ('send') ----
function elPhone(t, mode, o = {}) { const pct = o.pct || 8; g.save(); g.translate(540, 1000); g.rotate(-.06 + Math.sin(t * .8) * .01);
  g.fillStyle = '#0c0d10'; g.beginPath(); g.roundRect(-300, -600, 600, 1200, 70); g.fill(); g.strokeStyle = '#3a3c42'; g.lineWidth = 8; g.stroke();
  const sc = new Path2D(); sc.roundRect(-270, -570, 540, 1140, 50); g.save(); g.clip(sc);
  if (mode === 'batt') { g.fillStyle = lg(0, -570, 0, 570, ['#1a2a4a', '#0a1020', '#05070e']); g.fillRect(-270, -570, 540, 1140); text('11:04', 0, -330, 170, '#f4f4f8', 'Anton', 'center', 0); text('Huwebes, PM', 0, -210, 40, 'rgba(255,255,255,.7)', 'Anton', 'center', 0);
    const bl = .5 + .5 * Math.sin(t * 6); g.strokeStyle = `rgba(255,60,60,${bl})`; g.lineWidth = 10; g.strokeRect(-130, 30, 220, 110); g.fillStyle = `rgba(255,60,60,${bl})`; g.fillRect(96, 66, 16, 38); g.fillRect(-118, 42, 196 * pct / 100, 86);
    text(pct + '%', 0, 260, 120, '#ff4040', 'Anton', 'center', 0); text('MAHINA NA ANG BATERYA', 0, 360, 36, 'rgba(255,255,255,.8)', 'Anton', 'center', 0); }
  if (mode === 'dial') { g.fillStyle = lg(0, -570, 0, 570, ['#103018', '#08140c']); g.fillRect(-270, -570, 540, 1140); text('911', 0, -280, 200, '#f4f4f8', 'Anton', 'center', 0); text('TUMATAWAG...', 0, -130, 46, 'rgba(255,255,255,.75)', 'Anton', 'center', 0);
    for (let i = 0; i < 3; i++) { const q = (t + i / 3) % 1; g.strokeStyle = `rgba(80,230,120,${1 - q})`; g.lineWidth = 6; g.beginPath(); g.arc(0, 250, 90 + q * 160, 0, TAU); g.stroke(); } circ(0, 250, 90, '#2ee07a'); g.save(); g.translate(0, 250); g.rotate(-.6); g.fillStyle = '#fff'; g.fillRect(-40, -12, 80, 24); g.fillRect(-46, -26, 20, 40); g.fillRect(26, -26, 20, 40); g.restore();
    text(pct + '%', 200, -530, 32, '#ff4040', 'Anton', 'center', 0); }
  if (mode === 'send') { g.fillStyle = lg(0, -570, 0, 570, ['#2a2a30', '#121216']); g.fillRect(-270, -570, 540, 1140); text('I-SEND KAY...', 0, -420, 54, '#f4f4f8', 'Anton', 'center', 0);
    for (let i = 0; i < 6; i++) { const x = -170 + (i % 3) * 170, y = -200 + Math.floor(i / 3) * 260, hi = o.pick === i; circ(x, y, 66, hi ? '#ffd040' : `hsl(${i * 55},40%,40%)`); text(['Ate', 'Mama', 'Bes', 'Kuya', 'Tita', 'Jun'][i], x, y + 120, 36, '#e8e8ee', 'Anton', 'center', 0); if (hi) { g.strokeStyle = '#fff'; g.lineWidth = 6; g.beginPath(); g.arc(x, y, 76, 0, TAU); g.stroke(); } } }
  g.fillStyle = lg(-270, -570, 270, 570, ['rgba(255,255,255,.08)', 'rgba(255,255,255,0)', 'rgba(255,255,255,0)']); g.fillRect(-270, -570, 540, 1140); g.restore(); g.restore();
  // her hand: the thumb over the screen edge, fingers wrapped behind
  ysHand(820, 1440, 380, t, { rot: Math.PI * .82, curl: [.8, .8, .75, .7], thumbA: -.6, sleeve: false });
  if (o.glow !== false) { g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = rg(540, 1000, 200, 1100, [mode === 'dial' ? 'rgba(60,200,100,.12)' : 'rgba(120,160,255,.12)', 'rgba(0,0,0,0)']); g.fillRect(0, 0, 1080, 1920); g.restore(); } }
// ---- the guard's desk in the lobby: a beige desk phone ringing, the logbook, a pen, the cap ----
const elDeskC = () => pkC('desk', 1080, 1920, () => { tableTop(1000, 5); g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(-10, 980, 1100, 30);
  n3Piece([[120, 1500], [560, 1440], [620, 1820, 1], [160, 1900, 1]], ['#f4ecd8', '#d8ccb0', '#a89a7c'], { gx: [100, 640], sh: 8, sw: 20, inner: () => { for (let i = 0; i < 12; i++) nvLine([[160, 1540 + i * 28], [580, 1480 + i * 28]], 2, 'rgba(60,80,140,.35)'); for (let i = 0; i < 6; i++) nvLine([[200, 1560 + i * 56], [200 + 200 * hash(i), 1550 + i * 56]], 3, 'rgba(20,30,80,.6)'); } });
  n3Piece([[600, 1260], [960, 1240, 1], [1000, 1560, 1], [580, 1590, 1]], ['#e0d4b8', '#bcae90', '#86785c'], { gx: [580, 1000], sh: 14, sw: 30, inner: () => { for (let i = 0; i < 12; i++) { const x = 680 + (i % 3) * 70, y = 1340 + Math.floor(i / 3) * 52; circ(x, y, 20, '#f6f0e0'); circ(x, y, 20, 'rgba(0,0,0,.5)', 2); } } });
  nvLine([[620, 1400], [520, 1500], [460, 1700], [300, 1900]], 10, '#2a2a2c'); });
function elDesk(t, ring = 1) { bgc('#1a1410'); g.drawImage(elDeskC(), 0, 0); const sh = ring * Math.sin(t * 45) * 6 * (Math.sin(t * 4) > 0 ? 1 : 0);
  n3Piece([[600, 1190], [640, 1140], [720, 1150], [880, 1150], [960, 1140], [1000, 1190], [990, 1260, 1], [930, 1250], [900, 1206], [720, 1206], [690, 1250], [610, 1262, 1]].map(p => [p[0] + sh, p[1] - Math.abs(sh) * 2, p[2]]), ['#efe4ca', '#c4b698', '#8e8064'], { gx: [580, 1010], sh: 10, sw: 26, inner: () => { for (const cx of [650 + sh, 950 + sh]) for (let i = 0; i < 5; i++) circ(cx - 20 + i * 10, 1236, 3, 'rgba(0,0,0,.45)'); } });
  if (ring && Math.sin(t * 4) > 0) { g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 3; i++) { g.strokeStyle = `rgba(255,230,140,${.7 - i * .2})`; g.lineWidth = 8; g.beginPath(); g.arc(800, 1150, 120 + i * 60, -2.6, -.5); g.stroke(); } g.restore(); } }
// ---- the lobby: the landing doors from outside, the display above them, the call button; Ella from behind walking up ----
function elLobby(t, k = 0, num = '1') { bgc('#1a1612'); g.fillStyle = lg(0, 0, 0, 1920, ['#3a3028', '#2a221c', '#14100c']); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(255,240,220,${.03 + .03 * hash(i)})`; g.fillRect(i * 130, 0, 128, 1500); } g.fillStyle = lg(0, 1500, 0, 1920, ['#4a3e32', '#1a140e']); g.fillRect(0, 1500, 1080, 420);
  g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(300, 380, 480, 1130); elSteel(elPoly([[320, 400], [760, 400], [760, 1500], [320, 1500]]), 320, 400, 760, 1500, ['#a8aeb4', '#c8ccd2', '#8a9096'], 51); nvLine([[540, 400], [540, 1500]], 4, 'rgba(0,0,0,.7)');
  g.fillStyle = '#050506'; g.fillRect(470, 250, 140, 90); elDigits(num, 540, 296, 9, 1); g.fillStyle = '#c0c4ca'; g.fillRect(820, 860, 50, 110); circ(845, 915, 16, '#ffb050');
  g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = rg(540, 120, 20, 900, ['rgba(255,220,170,.3)', 'rgba(0,0,0,0)']); g.fillRect(0, 0, 1080, 1500); g.restore();
  g.fillStyle = 'rgba(255,230,200,.08)'; g.fillRect(320, 1520, 440, 300);   // the doors' reflection in the floor
  elFig(540, lerp(2050, 1840, ss(k)), lerp(1.05, .9, ss(k)), t); }
