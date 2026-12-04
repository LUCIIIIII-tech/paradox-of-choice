// ================= elevator, part 2: the sets. The car seen from the back wall (brushed steel, the doors, the floor display, the button panel, the ceiling light),
// the doors drawn live so they can open onto the shaft or the lit hall, the floor display and the button panel as macros, the condo tower and the city at night. =================
const ELST = ['#b8bcc2', '#8a9098', '#5c626a', '#3a3e44'];
// brushed steel: a gradient, fine vertical grain, two soft reflection bands
function elSteel(P, x0, y0, x1, y1, cols = ELST, seed = 1) { g.save(); g.fillStyle = lg(x0, 0, x1, 0, cols); g.fill(P); g.clip(P);
  for (let i = 0; i < (x1 - x0) * .9; i++) { const x = x0 + hash(i * 1.7 + seed) * (x1 - x0); g.strokeStyle = hash(i * 3.1 + seed) > .5 ? 'rgba(255,255,255,.06)' : 'rgba(0,0,0,.08)'; g.lineWidth = .8 + hash(i * 5.3) * 1.4; g.beginPath(); g.moveTo(x, y0); g.lineTo(x + (hash(i) - .5) * 4, y1); g.stroke(); }
  for (const [c, w] of [[.3, .08], [.72, .05]]) { const x = lerp(x0, x1, c); g.fillStyle = lg(x - (x1 - x0) * w, 0, x + (x1 - x0) * w, 0, ['rgba(255,255,255,0)', 'rgba(255,250,240,.16)', 'rgba(255,255,255,0)']); g.fillRect(x0, y0, x1 - x0, y1 - y0); }
  g.restore(); }
const elPoly = pts => { const P = new Path2D(); pts.forEach((p, i) => i ? P.lineTo(p[0], p[1]) : P.moveTo(p[0], p[1])); P.closePath(); return P; };
const ELFW = { x0: 200, x1: 880, y0: 360, y1: 1560 }, ELDR = { x0: 330, x1: 750, y0: 520, y1: 1560 };
// ---- the car interior, cached; on = the ceiling light is on ----
const elCarC = on => pkC('car' + (on ? 1 : 0), 1080, 1920, () => { const F = ELFW;
  // floor: dark speckled stone in perspective, the door sill
  const fl = elPoly([[F.x0, F.y1], [F.x1, F.y1], [1080, 1920], [0, 1920]]); g.fillStyle = lg(0, F.y1, 0, 1920, ['#3a3632', '#26221e', '#14120f']); g.fill(fl); g.save(); g.clip(fl);
  for (let i = 0; i < 900; i++) { const y = F.y1 + Math.pow(hash(i * 2.3), 1.4) * 360, k = (y - F.y1) / 360, x = lerp(F.x0, 0, k) + hash(i * 1.1) * lerp(F.x1 - F.x0, 1080, k); g.fillStyle = hash(i * 4.4) > .6 ? 'rgba(220,210,190,.18)' : 'rgba(0,0,0,.3)'; g.fillRect(x, y, 2 + k * 3, 2 + k * 2); }
  for (let i = 1; i < 4; i++) { const k = i / 4; nvLine([[lerp(F.x0, 0, k) , F.y1 + k * 360], [lerp(F.x1, 1080, k), F.y1 + k * 360]], 1.6, 'rgba(0,0,0,.35)'); } g.restore();
  g.fillStyle = lg(0, F.y1, 0, F.y1 + 26, ['#c8ccd0', '#6a7078']); g.fill(elPoly([[ELDR.x0 - 20, F.y1], [ELDR.x1 + 20, F.y1], [ELDR.x1 + 34, F.y1 + 26], [ELDR.x0 - 34, F.y1 + 26]]));   // the sill
  // side walls with a handrail, the ceiling
  for (const sd of [-1, 1]) { const ex = sd < 0 ? 0 : 1080, fx = sd < 0 ? F.x0 : F.x1, P = elPoly([[ex, 0], [fx, F.y0], [fx, F.y1], [ex, 1920]]); elSteel(P, Math.min(ex, fx), 0, Math.max(ex, fx), 1920, sd < 0 ? ['#6a7078', '#8a9098', '#a8aeb4'] : ['#a0a6ac', '#7e848c', '#5a6068'], sd + 3);
    g.save(); g.clip(P); for (const y0 of [980, 1010]) nvLine([[ex, lerp(0, 1920, y0 / 1920) + (y0 - 960) * .9], [fx, y0 - 30]], 5, 'rgba(0,0,0,.35)'); nvLine([[ex, 1120], [fx, 1000]], 16, '#c8ccd2'); nvLine([[ex, 1112], [fx, 996]], 4, 'rgba(255,255,255,.6)'); g.restore(); g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 3; g.stroke(P); }
  const ce = elPoly([[0, 0], [1080, 0], [F.x1, F.y0], [F.x0, F.y0]]); g.fillStyle = lg(0, 0, 0, F.y0, ['#2a2a2c', '#4a4a4e']); g.fill(ce);
  const lp = elPoly([[150, 60], [930, 60], [800, 300], [280, 300]]); g.fillStyle = on ? lg(0, 60, 0, 300, ['#fff8e8', '#f4e6c8']) : lg(0, 60, 0, 300, ['#3a3a3e', '#2a2a2e']); g.fill(lp); g.save(); g.clip(lp);
  for (let i = 1; i < 6; i++) nvLine([[lerp(150, 280, 0) + i * 130, 60], [280 + i * 87, 300]], 3, on ? 'rgba(160,140,110,.5)' : 'rgba(0,0,0,.4)'); for (let j = 1; j < 3; j++) { const k = j / 3; nvLine([[lerp(150, 280, k), lerp(60, 300, k)], [lerp(930, 800, k), lerp(60, 300, k)]], 3, on ? 'rgba(160,140,110,.5)' : 'rgba(0,0,0,.4)'); } g.restore();
  // the emergency light: a small box in the corner, its amber lens
  g.fillStyle = '#1a1a1c'; g.fillRect(830, 330, 60, 24); g.fillStyle = on ? '#6a4a2a' : '#ffb060'; g.fillRect(838, 336, 44, 12);
  // the front wall, the door frame, the display, the button panel
  const fw = elPoly([[F.x0, F.y0], [F.x1, F.y0], [F.x1, F.y1], [F.x0, F.y1]]); elSteel(fw, F.x0, F.y0, F.x1, F.y1, ['#8a9098', '#a8aeb4', '#7e848c', '#5e646c'], 7);
  g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(ELDR.x0 - 24, ELDR.y0 - 24, ELDR.x1 - ELDR.x0 + 48, 24); g.fillRect(ELDR.x0 - 24, ELDR.y0, 24, F.y1 - ELDR.y0); g.fillRect(ELDR.x1, ELDR.y0, 24, F.y1 - ELDR.y0);
  g.fillStyle = '#0a0a0c'; g.fillRect(470, 420, 140, 70); g.strokeStyle = '#c8ccd2'; g.lineWidth = 4; g.strokeRect(470, 420, 140, 70);
  g.fillStyle = lg(800, 0, 862, 0, ['#c0c4ca', '#8a9098']); g.fillRect(800, 800, 62, 400); g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 3; g.strokeRect(800, 800, 62, 400);
  for (let i = 0; i < 18; i++) { const bx = 816 + (i % 2) * 30, by = 1160 - Math.floor(i / 2) * 36; circ(bx, by, 10, '#d8dce0'); circ(bx, by, 10, 'rgba(0,0,0,.5)', 2); }
  circ(831, 828, 12, '#e8c030'); circ(831, 828, 12, 'rgba(0,0,0,.6)', 2);
  // ambient occlusion in the corners
  g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = rg(540, 960, 400, 1200, ['rgba(255,255,255,1)', 'rgba(150,150,160,1)']); g.fillRect(0, 0, 1080, 1920); g.restore(); });
// ---- the doors, live. open 0..1; beyond: 'shaft' (stopped between floors) or 'hall' (the lit corridor) ----
function elDoors(t, open, beyond = 'shaft', o = {}) { const D = ELDR, cx = (D.x0 + D.x1) / 2, sw = (D.x1 - D.x0) / 2, gap = open * sw * .96;
  if (gap > 1) { g.save(); g.beginPath(); g.rect(cx - gap, D.y0, gap * 2, D.y1 - D.y0); g.clip();
    if (beyond === 'shaft') { const sy = o.sill || 1080;   // the landing sill of floor 12 is half-way up the opening: above it the closed landing door, below it the void
      g.fillStyle = lg(0, D.y0, 0, sy, ['#3a3c40', '#2a2c30']); g.fillRect(cx - gap, D.y0, gap * 2, sy - D.y0); elSteel(elPoly([[cx - 200, D.y0], [cx + 200, D.y0], [cx + 200, sy], [cx - 200, sy]]), cx - 200, D.y0, cx + 200, sy, ['#4a4e54', '#5a5e64', '#3a3e44'], 11); nvLine([[cx, D.y0], [cx, sy]], 3, 'rgba(0,0,0,.7)');
      g.fillStyle = lg(0, sy, 0, sy + 30, ['#b8bcc2', '#4a4e54']); g.fillRect(cx - 220, sy, 440, 30);
      g.fillStyle = lg(0, sy + 30, 0, D.y1, ['#2a2622', '#0a0908', '#000']); g.fillRect(cx - 220, sy + 30, 440, D.y1 - sy - 30);
      for (let i = 0; i < 40; i++) { const y = sy + 40 + hash(i * 2.1) * 300; g.fillStyle = `rgba(120,110,100,${.15 * (1 - (y - sy) / 340)})`; g.fillRect(cx - 220 + hash(i * 3.3) * 440, y, 3, 3); }   // concrete specks, fading into black
      g.fillStyle = lg(0, sy + 30, 0, sy + 120, ['rgba(255,170,90,.12)', 'rgba(0,0,0,0)']); g.fillRect(cx - 220, sy + 30, 440, 90); }
    else { g.fillStyle = lg(0, D.y0, 0, D.y1, ['#fff4dc', '#f0dcb4', '#c8b08a']); g.fillRect(cx - gap, D.y0, gap * 2, D.y1 - D.y0); g.fillStyle = 'rgba(120,90,60,.35)'; g.fillRect(cx - gap, 1380, gap * 2, 180); }
    g.restore(); }
  for (const sd of [-1, 1]) { const x0 = sd < 0 ? D.x0 - gap : cx + gap, P = elPoly([[x0, D.y0], [x0 + sw, D.y0], [x0 + sw, D.y1], [x0, D.y1]]); g.save(); g.beginPath(); g.rect(D.x0 - 2, D.y0, D.x1 - D.x0 + 4, D.y1 - D.y0); g.clip();
    elSteel(P, x0, D.y0, x0 + sw, D.y1, sd < 0 ? ['#9ea4aa', '#b8bec4', '#8a9096'] : ['#8a9096', '#b0b6bc', '#7a8086'], sd + 20); g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = 3; g.stroke(P); g.restore(); }
  if (o.beam) { const a = o.beam; g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = lg(cx - 60, 0, cx + 60, 0, ['rgba(255,240,200,0)', `rgba(255,244,214,${.8 * a})`, 'rgba(255,240,200,0)']); g.fillRect(cx - 60, D.y0, 120, D.y1 - D.y0);
    g.fillStyle = `rgba(255,250,230,${a})`; g.fillRect(cx - 3, D.y0, 6, D.y1 - D.y0);
    g.translate(cx, 900); g.rotate(Math.sin(t * .9) * .25); g.fillStyle = lg(0, 0, 900, 0, [`rgba(255,240,200,${.3 * a})`, 'rgba(255,240,200,0)']); g.beginPath(); g.moveTo(0, -10); g.lineTo(900, -260); g.lineTo(900, 260); g.lineTo(0, 10); g.fill();
    for (let i = 0; i < 40; i++) { const px = (hash(i) * 900 + t * 30 * (1 + hash(i * 2))) % 900, py = (hash(i * 3) - .5) * px * .5; g.fillStyle = `rgba(255,250,230,${.5 * a * hash(i * 5)})`; g.fillRect(px, py, 3, 3); } g.restore(); } }
// the car wide, from the back wall
function elCar(t, on, o = {}) { bgc('#0a0a0c'); g.drawImage(elCarC(on), 0, 0); elDoors(t, o.open || 0, o.beyond, o);
  if (o.num !== undefined) elDigits(o.num, 540, 455, 4.2, on ? 1 : .0); if (on) L(540, 200, 1100, '255,236,200', 1, .2); else L(860, 340, 700, '255,170,90', .6, .15); }

// ---- the floor display: a dot-matrix "12" and an arrow, red. Drawn as dots so it can be the hero in a macro ----
const ELDM = { 0: '01110100011001110101110011000101110', 1: '00100011000010000100001000010001110', 2: '01110100010000100010001000100011111', 3: '11111000100010000010000011000101110', 4: '00010001100101010010111110001000010', 5: '11111100001111000001000011000101110', 6: '00110010001000011110100011000101110', 7: '11111000010001000100010000100001000', 8: '01110100011000101110100011000101110', 9: '01110100011000101111000010001001100', v: '00100001000010000100101010111000100', '^': '00100011101010100100001000010000100' };
function elDigits(s, x, y, d, a = 1, col = '255,40,30') { if (a <= 0) return; s = String(s); const cw = 6 * d, x0 = x - (s.length * cw - d) / 2; g.save();
  for (let c = 0; c < s.length; c++) { const m = ELDM[s[c]]; if (!m) continue; for (let i = 0; i < 35; i++) { const on = m[i] === '1', px = x0 + c * cw + (i % 5) * d, py = y - 3.5 * d + Math.floor(i / 5) * d;
    g.fillStyle = on ? `rgba(${col},${a})` : `rgba(${col},${.07 * a})`; g.beginPath(); g.arc(px + d / 2, py + d / 2, d * .38, 0, TAU); g.fill(); } }
  g.globalCompositeOperation = 'lighter'; g.filter = `blur(${d * 1.2}px)`; g.globalAlpha = .55 * a; for (let c = 0; c < s.length; c++) { const m = ELDM[s[c]]; if (!m) continue; for (let i = 0; i < 35; i++) if (m[i] === '1') { g.fillStyle = `rgb(${col})`; g.fillRect(x0 + c * cw + (i % 5) * d, y - 3.5 * d + Math.floor(i / 5) * d, d, d); } } g.restore(); }
// the display as a macro: the steel frame, the black glass with its reflection, the digits, a down arrow
function elDisplayMacro(t, num, a = 1, arrow = '') { bgc('#0c0c0e'); const P = elPoly([[60, 520], [1020, 520], [1020, 1400], [60, 1400]]); elSteel(P, 60, 520, 1020, 1400, ['#7a8088', '#a8aeb4', '#6a7078'], 31);
  g.fillStyle = '#050506'; g.fillRect(140, 620, 800, 680); g.fillStyle = lg(140, 620, 940, 1300, ['rgba(255,255,255,.08)', 'rgba(255,255,255,0)', 'rgba(255,255,255,.04)']); g.fillRect(140, 620, 800, 680);
  g.strokeStyle = 'rgba(0,0,0,.8)'; g.lineWidth = 8; g.strokeRect(140, 620, 800, 680); elDigits(num, 560, 990, 46, a); if (arrow) elDigits(arrow, 230, 990, 22, a * (.6 + .4 * Math.sin(t * 8)));
  for (let i = 0; i < 8; i++) { g.fillStyle = 'rgba(0,0,0,.6)'; circ(110 + (i % 2) * 860, 570 + Math.floor(i / 2) * 260, 9, '#2a2a2c'); } }
// ---- the button panel as a macro: 1 to 18, the bell, the phone; lit = the floor whose ring glows; press: the bell pressed (0..1) ----
const elPanelC = () => pkC('panel', 1080, 1920, () => { elSteel(elPoly([[120, 0], [960, 0], [960, 1920], [120, 1920]]), 120, 0, 960, 1920, ['#7a8088', '#b0b6bc', '#8a9096', '#5a6068'], 41);
  g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(100, 0, 20, 1920); g.fillRect(960, 0, 20, 1920);
  for (let i = 0; i < 18; i++) { const bx = 380 + (i % 2) * 320, by = 1480 - Math.floor(i / 2) * 150; circ(bx, by + 6, 58, 'rgba(0,0,0,.45)'); circ(bx, by, 58, lg(bx - 58, by - 58, bx + 58, by + 58, ['#e8ecf0', '#9aa0a8'])); circ(bx, by, 46, lg(bx + 46, by + 46, bx - 46, by - 46, ['#f4f6f8', '#b8bec4'])); circ(bx, by, 58, 'rgba(0,0,0,.7)', 3);
    text(String(i + 1), bx, by + 4, 46, '#2a2e34', 'Anton', 'center', 0); circ(bx - 140, by, 9, '#3a3e44'); }
  for (const [bx, kind] of [[380, 'bell'], [700, 'phone']]) { const by = 1700; circ(bx, by + 6, 72, 'rgba(0,0,0,.45)'); circ(bx, by, 72, kind === 'bell' ? lg(bx - 72, by - 72, bx + 72, by + 72, ['#ffe070', '#c89818']) : lg(bx - 72, by - 72, bx + 72, by + 72, ['#e8ecf0', '#9aa0a8'])); circ(bx, by, 72, 'rgba(0,0,0,.7)', 3);
    g.strokeStyle = '#2a1e08'; g.lineWidth = 7; g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath();
    if (kind === 'bell') { g.moveTo(bx - 30, by + 18); g.quadraticCurveTo(bx - 26, by - 34, bx, by - 36); g.quadraticCurveTo(bx + 26, by - 34, bx + 30, by + 18); g.closePath(); g.moveTo(bx - 38, by + 18); g.lineTo(bx + 38, by + 18); g.stroke(); circ(bx, by + 28, 8, '#2a1e08'); }
    else { g.moveTo(bx - 30, by - 20); g.quadraticCurveTo(bx - 34, by + 30, bx + 20, by + 34); g.lineTo(bx + 30, by + 18); g.lineTo(bx + 14, by + 6); g.lineTo(bx + 4, by + 16); g.quadraticCurveTo(bx - 14, by + 6, bx - 16, by - 10); g.lineTo(bx - 6, by - 20); g.lineTo(bx - 18, by - 36); g.closePath(); g.stroke(); } }
  text('ALARM', 380, 1810, 40, '#1a1a1c', 'Anton', 'center', 0); text('TAWAG', 700, 1810, 40, '#1a1a1c', 'Anton', 'center', 0); });
function elPanel(t, o = {}) { bgc('#0c0c0e'); g.drawImage(elPanelC(), 0, 0);
  const lit = o.lit || []; for (const n of lit) { const i = n - 1, bx = 380 + (i % 2) * 320, by = 1480 - Math.floor(i / 2) * 150; g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = 'rgba(255,190,90,.95)'; g.lineWidth = 9; g.beginPath(); g.arc(bx, by, 52, 0, TAU); g.stroke(); g.filter = 'blur(10px)'; g.stroke(); g.restore(); }
  if (o.bell !== undefined) { const p = o.bell, bx = 380, by = 1700; if (p > .5) { g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 3; i++) { const q = ((t * 1.2 + i / 3) % 1); g.strokeStyle = `rgba(255,220,100,${.8 * (1 - q)})`; g.lineWidth = 8; g.beginPath(); g.arc(bx, by, 80 + q * 320, 0, TAU); g.stroke(); } g.restore(); }
    ysHand(bx + 40, by + 250 - p * 40, 300, t, { rot: Math.PI - .35, curl: [.9, .9, .85, .8], thumbA: -.2, sleeve: false }); } }

// ---- the condo tower and the city at night. lit: a block-by-block blackout wave (k 0 = all on, 1 = all off); back = lights returning ----
const elCityC = (on) => pkC('city' + (on ? 1 : 0), 1600, 1920, () => { g.fillStyle = lg(0, 0, 0, 1920, ['#060a18', '#101830', '#1e2238']); g.fillRect(0, 0, 1600, 1920);
  for (let i = 0; i < 160; i++) circ(hash(i * 3.1) * 1600, hash(i * 7.7) * 700, hash(i) * 1.6, `rgba(255,255,255,${.3 * hash(i * 2)})`);
  const B = []; for (let i = 0; i < 14; i++) B.push([i * 118 - 40 + hash(i * 9) * 30, 600 + hash(i * 4.4) * 700, 100 + hash(i * 6.1) * 70]);
  B.sort((a, b) => a[1] - b[1]).reverse(); for (const [x, top, w] of B) { g.fillStyle = lg(x, 0, x + w, 0, ['#1a1e2c', '#10131c']); g.fillRect(x, top, w, 1920 - top);
    for (let y = top + 24; y < 1880; y += 34) for (let xx = x + 12; xx < x + w - 14; xx += 24) { const h = hash(xx * .13 + y * .71); if (h < .4) continue; g.fillStyle = on ? (h > .9 ? 'rgba(180,220,255,.85)' : `rgba(255,${200 + 40 * h | 0},${120 + 60 * h | 0},${.5 + .4 * h})`) : 'rgba(40,46,60,.6)'; g.fillRect(xx, y, 12, 18); } } });
function elCity(t, k) { bgc('#060a18'); const wx_ = lerp(-200, 1800, k); g.drawImage(elCityC(1), -260, 0); g.save(); g.beginPath(); g.rect(-260, 0, wx_ + 260, 1920); g.clip(); g.drawImage(elCityC(0), -260, 0); g.restore();
  if (k > 0 && k < 1) { g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = lg(wx_ - 260 - 80, 0, wx_ - 260 + 20, 0, ['rgba(255,200,140,0)', 'rgba(255,200,140,.2)']); g.fillRect(wx_ - 340, 0, 100, 1920); g.restore(); } }
// the one tower, close: 20 floors of windows, the 18th marked
const elTowerC = on => pkC('tower' + (on ? 1 : 0), 1080, 2600, () => { g.fillStyle = lg(0, 0, 0, 2600, ['#070b1a', '#121a34', '#1e2440']); g.fillRect(0, 0, 1080, 2600);
  g.globalAlpha = .6; g.drawImage(elCityC(on), -300, 900, 1700, 1700); g.globalAlpha = 1;
  const P = elPoly([[240, 200], [840, 200], [860, 2600], [220, 2600]]); g.fillStyle = lg(240, 0, 860, 0, ['#2a2e3c', '#1a1d28', '#0e1018']); g.fill(P); g.save(); g.clip(P);
  for (let f = 0; f < 20; f++) { const y = 2500 - f * 115; nvLine([[200, y + 10], [880, y + 10]], 6, 'rgba(0,0,0,.4)'); for (let c = 0; c < 6; c++) { const x = 280 + c * 92, h = hash(f * 7.1 + c * 1.3), lit = on && (h > .35 || f === 17);
    g.fillStyle = lit ? (f === 17 && c === 2 ? '#ffe2a8' : `rgba(255,${190 + 50 * h | 0},${110 + 70 * h | 0},${.55 + .35 * h})`) : 'rgba(30,36,52,.9)'; g.fillRect(x, y - 70, 64, 74); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x + 30, y - 70, 4, 74); } }
  g.restore(); g.fillStyle = '#0a0c12'; g.fillRect(500, 120, 80, 90); circ(540, 110, 8, on ? '#ff3030' : '#401010'); });
