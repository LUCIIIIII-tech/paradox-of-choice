// ================= akyat art: the family's house at night, the CCTV look, the thief, the steps. Built on sn1.js (snP, snR, snT, snA, snPhone). =================
Object.assign(SNC, {
  ramon: { real: true, outfit: 'sando', top: '#ecebe4', bimpo: '#7aa6c8', hairStyle: 'short', hair: '#1e1714', moustache: '#1e1714', stubble: true, pants: '#3a4a3a', legs: 'long', sleeve: 'short', feet: 'tsinelas', shoes: '#2a6a8a', skinTone: 'kayumanggi' },
  linda: { real: true, fem: true, outfit: 'dress', top: '#c9577a', hairStyle: 'bun', hair: '#2b211c', pants: '#3a3842', legs: 'long', sleeve: 'short', feet: 'tsinelas', shoes: '#4f9a8a', skinTone: 'kayumanggi' },
  bea: { real: true, fem: true, outfit: 'tee', top: '#f1c84a', hairStyle: 'long', hair: '#2b211c', pants: '#6a4a8a', legs: 'long', sleeve: 'short', feet: 'tsinelas', shoes: '#d9577a', skinTone: 'light' },
  akyat: { real: true, outfit: 'hood', top: '#2e3a30', hat: 'cap', hatCol: '#0e0f12', hairStyle: 'short', hair: '#1e1714', stubble: true, pants: '#1a1b22', legs: 'long', sleeve: 'long', feet: 'sneaker', shoes: '#14151a', skinTone: 'kayumanggi' },
  jun: { real: true, outfit: 'tee', top: '#4a7ac8', hairStyle: 'short', hair: '#1e1714', pants: '#2a2a30', legs: 'long', sleeve: 'short', feet: 'tsinelas', shoes: '#2b2b30', skinTone: 'kayumanggi' },
});

// ---- the parents' bedroom, side view from the CCTV high in the corner: a double bed with Ramon and Linda lying on their sides under one blanket,
// the bedside table with the phone and wallet under the barred window, an aparador, a floor fan, tsinelas. The thief stands on the floor by the table. ----
// a person lying in bed: the toon turned a quarter turn (feet at x, head to the right on the pillow), so it reads as lying on one side, facing us
function akLie(k, x, y, s, t, opts = {}) { g.save(); g.translate(x, y + Math.sin(t * 1.4 + x) * 2); g.rotate(Math.PI / 2); snA(k, 0, 0, s, t, { L: 'hang', R: 'hang', ...opts }, { bob: 0 }); g.restore(); }
const AKX = 1160, AKY = 1680;    // where the thief stands: on the floor, beside the bedside table
function akBedroom(t, o = {}) { bgc('#141a2a');
  snR(-400, -300, 1900, 1650, '#3e4c6c', 0); for (let k = 0; k < 14; k++) line([[-400 + k * 140, -300], [-400 + k * 140, 1340]], 2, 'rgba(0,0,0,.06)');   // painted wall
  snR(-400, 1330, 1900, 26, '#2a2420', 0); g.fillStyle = lg(0, 1350, 0, 2300, ['#5a4a3e', '#2a221c']); g.fillRect(-400, 1350, 1900, 1000);                  // baseboard + floor
  for (let k = 0; k < 9; k++) line([[-400, 1420 + k * k * 14], [1500, 1420 + k * k * 14]], 3, 'rgba(0,0,0,.18)');
  // the barred window over the bedside table, curtain, moonlight
  snR(880, 330, 360, 400, '#0c1430', 8, 6); g.save(); rr(880, 330, 360, 400, 6); g.clip(); g.fillStyle = lg(0, 330, 0, 730, ['#101a40', '#26346a']); g.fillRect(880, 330, 360, 400); circ(1130, 420, 44, '#e9eefc'); for (let k = 0; k < 6; k++) circ(900 + snH(k) * 320, 400 + snH(k + 4) * 300, 3, '#fff'); g.restore();
  for (let k = 1; k < 6; k++) line([[880 + k * 60, 330], [880 + k * 60, 730]], 7, '#22222c'); line([[880, 530], [1240, 530]], 7, '#22222c'); snR(870, 730, 380, 24, '#8a8478', 5);
  snP([[1230, 300], [1290, 300], [1300, 800], [1240, 790]], '#7a3a4a', 5); line([[860, 298], [1320, 298]], 8, '#5a4a3a');
  L(1060, 640, 800, '150,180,255', .9, .28);
  // the wall clock at 3:12
  circ(470, 380, 70, '#f4f1ea'); g.strokeStyle = SNK; g.lineWidth = 6; g.stroke();
  const hand = (len, f, w, c) => line([[470, 380], [470 + len * Math.sin(f * Math.PI * 2), 380 - len * Math.cos(f * Math.PI * 2)]], w, c);
  hand(36, 3.2 / 12, 8, SNK); hand(54, 12 / 60, 5, SNK); hand(58, ((t * 6) % 60) / 60, 2, '#c9302c');
  // the aparador on the left, a calendar
  snR(-360, 480, 330, 860, '#6a4428', 7, 6); line([[-195, 500], [-195, 1320]], 5, SNK); circ(-220, 900, 10, '#e5c158'); circ(-170, 900, 10, '#e5c158');
  snR(70, 520, 150, 200, '#f4f1ea', 5, 4); snR(70, 520, 150, 50, '#c9302c', 0, 4); for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) snR(84 + c * 26, 590 + r * 30, 18, 18, 'rgba(0,0,0,.18)', 0, 2);
  // the bed: headboard on the right, frame, mattress, pillows
  snR(800, 940, 54, 700, '#5a3a24', 6, 10); snR(-20, 1300, 860, 120, '#6a4428', 6, 8); snR(10, 1420, 30, 210, '#4a2e1c', 5); snR(770, 1420, 30, 210, '#4a2e1c', 5);
  snR(-10, 1215, 820, 95, '#e9e4da', 6, 20); snR(600, 1110, 200, 110, '#f8f6f0', 5, 36); snR(570, 1165, 220, 90, '#eef0f4', 5, 36);
  // the sleepers (o.who = [back, front]); o.awake = the one with eyes open
  const who = o.who || ['linda', 'ramon'];
  const face = k => ({ expr: o.awake === k ? (o.awakeExpr || 'nervous') : 'sleepy', blink: o.awake === k ? 0 : 1 });
  if (who[0]) akLie(who[0], 110, 1170, .8, t, face(who[0]));
  if (who[1]) akLie(who[1], 50, 1240, .84, t, face(who[1]));
  // the blanket over both, from the feet to the shoulders, breathing
  const br = Math.sin(t * 1.5) * 5;
  snP([[-30, 1305], [-20, 1110 - br], [180, 1062 - br], [470, 1070 - br * 1.4], [545, 1150], [565, 1320], [-30, 1330]], '#4a6aa8', 6);
  for (let k = 0; k < 6; k++) line([[30 + k * 85, 1100], [10 + k * 92, 1320]], 3, 'rgba(255,255,255,.12)'); line([[-20, 1118 - br], [470, 1080 - br]], 4, 'rgba(255,255,255,.22)');
  // tsinelas under the bed
  snR(260, 1640, 90, 30, '#2f6fb0', 4, 12); snR(370, 1648, 90, 30, '#2f6fb0', 4, 12); snR(520, 1640, 90, 30, '#d9577a', 4, 12);
  // the bedside table under the window: phone (lit), wallet; the drawer. o.stuff (0..1) slides them into the drawer
  snR(880, 1100, 240, 30, '#8a5a3a', 6, 6); snR(895, 1130, 210, 480, '#7a5236', 6, 4); snR(915, 1160, 170, 110, '#6a4428', 5, 4); circ(1000, 1215, 9, '#e5c158'); snR(905, 1600, 20, 40, '#4a2e1c', 4); snR(1075, 1600, 20, 40, '#4a2e1c', 4);
  const away = ss(clamp(o.stuff ?? 0));
  if (away > 0 && away < 1) snR(915, 1160, 170, 110 + 70 * Math.sin(away * Math.PI), '#5a3a22', 5, 4);
  g.save(); g.translate(0, away * 140); g.globalAlpha = 1 - away;
  if (!o.noPhone) { g.save(); g.shadowColor = '#7cc4ff'; g.shadowBlur = o.phoneLit === false ? 0 : 26; snR(920, 1062, 56, 40, '#1c1f2c', 4, 6); g.restore(); snR(925, 1066, 46, 30, o.phoneLit === false ? '#22263a' : '#7cc4ff', 0, 4); }
  if (!o.noWallet) snR(995, 1068, 90, 34, '#5a3a22', 4, 6);
  g.restore();
  // the floor fan by the foot of the bed
  line([[-110, 1660], [-110, 1300]], 14, '#c9ccd4'); snR(-170, 1650, 120, 24, '#9aa0ae', 4, 10); circ(-110, 1230, 110, '#d9e4ee'); g.strokeStyle = SNK; g.lineWidth = 6; g.stroke();
  for (let k = 0; k < 3; k++) { const a = t * 18 + k * 2.1; snP([[-110, 1230], [-110 + Math.cos(a) * 95, 1230 + Math.sin(a) * 95], [-110 + Math.cos(a + .6) * 95, 1230 + Math.sin(a + .6) * 95]], 'rgba(120,170,210,.6)', 0); } circ(-110, 1230, 20, '#7a8aa0');
  // the bags on the chair by the door (far left)
  if (!o.noBags) { snR(-380, 1400, 200, 30, '#8a5a3a', 5, 6); snR(-370, 1430, 20, 240, '#6a4428', 4); snR(-210, 1430, 20, 240, '#6a4428', 4); snR(-350, 1290, 150, 115, '#c9302c', 5, 18); line([[-330, 1290], [-310, 1240], [-240, 1240], [-220, 1290]], 6, '#7a1a18'); snR(-190, 1330, 110, 75, '#2f6fb0', 5, 14); } }

// ---- the CCTV look, in screen space: green night vision, scanlines, grain, REC, the timestamp ----
function akCCTV(t, o = {}) { reset(); g.save(); g.globalCompositeOperation = 'color'; g.fillStyle = 'rgba(60,220,120,.7)'; g.fillRect(0, 0, W, H); g.restore();
  reset(); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(150,230,170,.75)'; g.fillRect(0, 0, W, H); g.restore();
  reset(); g.fillStyle = 'rgba(0,0,0,.18)'; for (let y = 0; y < H; y += 6) g.fillRect(0, y, W, 2);
  for (let i = 0; i < 220; i++) { const x = snH(i + Math.floor(t * 24) * 7) * W, y = snH(i * 3 + Math.floor(t * 24)) * H; g.fillStyle = `rgba(200,255,210,${.15 * snH(i + 2)})`; g.fillRect(x, y, 3, 3); }
  g.strokeStyle = 'rgba(200,255,210,.8)'; g.lineWidth = 6; for (const [x, y, sx, sy] of [[40, 160, 1, 1], [1040, 160, -1, 1], [40, 1760, 1, -1], [1040, 1760, -1, -1]]) { g.beginPath(); g.moveTo(x, y + sy * 70); g.lineTo(x, y); g.lineTo(x + sx * 70, y); g.stroke(); }
  if (Math.sin(t * 6) > 0) circ(90, 220, 16, '#ff3a3a'); snT('REC', 170, 222, 44, '#e9ffe9', 'Anton', 'left');
  const s = Math.floor(o.sec ?? (t * 1)) % 60; snT('CAM 02  ' + (o.date || '02-08-2026') + '  03:' + String(12 + Math.floor((o.sec ?? t) / 60)).padStart(2, '0') + ':' + String(s).padStart(2, '0'), 1010, 1720, 34, '#e9ffe9', 'Arial', 'right'); }

// ---- the house from the street at night: the hill lights of Antipolo, a concrete house, the barred window, the gate, a street lamp ----
function akHouse(t, o = {}) { bgc('#0a0d22'); g.fillStyle = lg(0, -300, 0, 1000, ['#070a1c', '#232a52']); g.fillRect(-900, -900, 2900, 2000);
  for (let i = 0; i < 40; i++) circ(snH(i) * 1300 - 100, 80 + snH(i + 5) * 300, 2 + snH(i + 9) * 2, 'rgba(255,255,255,.7)');
  snP([[-300, 760], [100, 560], [400, 640], [700, 520], [1100, 620], [1400, 560], [1400, 900], [-300, 900]], '#141a34', 0); for (let i = 0; i < 50; i++) circ(snH(i + 30) * 1500 - 200, 640 + snH(i + 40) * 220, 3, ['#ffd98a', '#fff4c8', '#ffb060'][i % 3]);
  // the house
  snR(120, 640, 840, 760, '#b8b0a0', 6); g.fillStyle = 'rgba(0,0,0,.15)'; g.fillRect(860, 640, 100, 760); snP([[80, 660], [540, 420], [1000, 660]], '#6a3a2a', 6);
  snR(200, 760, 300, 260, '#1a1e34', 6, 4); for (let k = 1; k < 5; k++) line([[200 + k * 60, 760], [200 + k * 60, 1020]], 6, '#3a3a44'); if (o.win) { g.save(); rr(200, 760, 300, 260, 4); g.clip(); g.fillStyle = o.win; g.fillRect(200, 760, 300, 260); g.restore(); for (let k = 1; k < 5; k++) line([[200 + k * 60, 760], [200 + k * 60, 1020]], 6, '#3a3a44'); }
  snR(620, 820, 220, 580, '#5a3a22', 6, 4); circ(800, 1110, 12, '#e5c158');
  // the low wall and gate
  snR(-300, 1250, 1700, 240, '#8a8478', 6); for (let k = 0; k < 9; k++) line([[400 + k * 40, 1260], [400 + k * 40, 1480]], 7, '#2a2a34'); snR(390, 1250, 370, 20, '#2a2a34', 0);
  // the lamp post
  line([[1000, 1490], [1000, 400]], 14, '#4a4e5a'); line([[1000, 400], [900, 380]], 10, '#4a4e5a'); snR(860, 370, 80, 30, '#fff4c8', 4, 8); L(900, 420, 700, '255,210,140', 1, .25);
  snR(-300, 1490, 1700, 800, '#1c1e2a', 5); }

// ---- the x-ray cutaway: the floor plan glowing blue, the thief's dot walking from the door to the bedroom ----
function akPlan(t, p) { bgc('#06122a'); g.strokeStyle = 'rgba(80,160,255,.12)'; g.lineWidth = 2; g.beginPath(); for (let x = -400; x < 1500; x += 60) { g.moveTo(x, -400); g.lineTo(x, 2400); } for (let y = -400; y < 2400; y += 60) { g.moveTo(-400, y); g.lineTo(1500, y); } g.stroke();
  g.save(); g.shadowColor = '#5ab4ff'; g.shadowBlur = 24; g.strokeStyle = '#7cc8ff'; g.lineWidth = 10; g.strokeRect(140, 420, 800, 1100); line([[140, 900], [620, 900]], 8, '#7cc8ff'); line([[620, 420], [620, 1180]], 8, '#7cc8ff'); line([[620, 1300], [620, 1520]], 8, '#7cc8ff'); line([[620, 1080], [940, 1080]], 8, '#7cc8ff'); g.restore();
  snT('KWARTO', 380, 650, 54, '#7cc8ff'); snT('SALA', 380, 1200, 54, '#7cc8ff'); snT('KUSINA', 780, 760, 44, '#7cc8ff'); snT('PINTO', 780, 1600, 40, '#ffd040');
  snR(700, 1500, 160, 30, '#ffd040', 0); // the door gap
  const path_ = [[780, 1515], [780, 1300], [560, 1240], [380, 1040], [380, 860], [300, 700]], q = clamp(p);
  let acc = 0, segs = []; for (let i = 1; i < path_.length; i++) { const d = Math.hypot(path_[i][0] - path_[i - 1][0], path_[i][1] - path_[i - 1][1]); segs.push(d); acc += d; }
  let rem = q * acc, pos = path_[0], trail = [path_[0]]; for (let i = 1; i < path_.length; i++) { if (rem <= segs[i - 1]) { const f = rem / segs[i - 1]; pos = [lerp(path_[i - 1][0], path_[i][0], f), lerp(path_[i - 1][1], path_[i][1], f)]; trail.push(pos); break; } rem -= segs[i - 1]; trail.push(path_[i]); pos = path_[i]; }
  g.save(); g.setLineDash([18, 16]); line(trail, 8, 'rgba(255,74,90,.8)'); g.restore(); g.save(); g.shadowColor = '#ff3a4a'; g.shadowBlur = 40; circ(pos[0], pos[1], 26 + 4 * Math.sin(t * 10), '#ff4a5a'); g.restore();
  // the three sleepers as dots in the bedroom
  for (let k = 0; k < 3; k++) circ(260 + k * 90, 560, 18, '#2ee07a'); }

// ---- the bedside table from above: the phone and wallet; the thief's gloved hand takes the phone ----
function akTake(t, k) { bgc('#20180f'); snR(-200, -200, 1500, 2400, '#7a5236', 0); for (let i = 0; i < 16; i++) line([[-200, 100 + i * 130 + Math.sin(i) * 20], [1300, 140 + i * 130]], 3, 'rgba(0,0,0,.18)');
  const lift = ss(clamp(k)); g.save(); g.translate(lerp(560, 760, lift), lerp(960, 640, lift)); g.rotate(-.2 + lift * .4); g.shadowColor = '#7cc4ff'; g.shadowBlur = 50; snR(-170, -320, 340, 640, '#1c1f2c', 8, 40); g.shadowBlur = 0; snR(-148, -298, 296, 596, '#22344e', 0, 28);
  snT('03:12', 0, -150, 90, '#e9f4ff'); snT('Linggo, Pebrero 8', 0, -60, 30, '#b8cce0', 'Arial'); g.restore();
  snR(150, 1220, 300, 200, '#5a3a22', 6, 18); line([[160, 1320], [440, 1320]], 4, '#3a2412'); circ(400, 1320, 14, '#c9a84a');
  // the gloved hand + sleeve from the top right
  const hx = lerp(760, 820, lift), hy = lerp(900, 600, lift); line([[1300, 100], [hx + 80, hy - 60]], 150, SNK); line([[1300, 100], [hx + 80, hy - 60]], 136, '#2e3a30');
  circ(hx + 20, hy, 96, SNK); circ(hx + 20, hy, 88, '#1c1d22'); for (let i = 0; i < 4; i++) { circ(hx - 70 + i * 10, hy - 60 + i * 50, 30, SNK); circ(hx - 70 + i * 10, hy - 60 + i * 50, 24, '#26272e'); } }

// ---- the haul, stamped one by one ----
function akHaul(t, k0, ds = [0, .45, .9]) { bgc('#141626'); g.fillStyle = rg(540, 900, 50, 900, ['#3a3050', '#141626']); g.fillRect(-400, -400, 1900, 2800);
  [['₱20,000', 'PHONE', '#ff4a5a'], ['3', 'BAG', '#ffd040'], ['2', 'WALLET', '#7cc4ff']].forEach(([n, lb, c], i) => { const d = ds[i]; const q = t - k0 - d; if (q < 0) return; const sc = 1 + 1.8 * (1 - ss(clamp(q / .16))), y = 540 + i * 380;
    g.save(); g.translate(540, y); g.rotate(-.05 + i * .04); g.scale(sc, sc); g.globalAlpha = clamp(q / .06); snR(-400, -150, 800, 300, '#f4f1ea', 7, 24); snT(n, -120, 0, 150, c === '#ffd040' ? '#c99a10' : c); snT(lb, 220, 0, 90, '#1c1f2c'); g.restore(); }); }

// ---- the phone playing back the CCTV: a small green frame with the figure, a timeline being scrubbed ----
function akPlayback(t, p = {}) { bgc('#0c0e18'); g.save(); g.translate(540, 900); g.rotate(Math.sin(t * .8) * .015); snR(-300, -560, 600, 1120, '#1c1f2c', 8, 70); snR(-278, -538, 556, 1076, '#0a0c12', 0, 50);
  snR(-260, -300, 520, 600, '#103a22', 4, 8); g.save(); rr(-260, -300, 520, 600, 8); g.clip(); g.fillStyle = 'rgba(80,255,140,.25)'; for (let y = -300; y < 300; y += 8) g.fillRect(-260, y, 520, 3);
  snR(-200, -120, 340, 300, '#1e5a36', 4, 10); for (let k = 0; k < 3; k++) circ(-140 + k * 100, -80, 26, '#3a8a5a'); const fx = lerp(220, 150, clamp(p.k ?? 0)); g.fillStyle = '#04140a'; circ(fx, -110, 38, '#04140a'); snP([[fx - 50, -70], [fx + 50, -70], [fx + 60, 220], [fx - 60, 220]], '#04140a', 0); g.restore();
  snT('CAM 02  03:12:47', 0, -340, 34, '#7cffa0', 'Arial'); snR(-240, 360, 480, 10, '#3a3e4a', 0, 5); snR(-240, 360, 480 * clamp(p.k ?? 0), 10, '#ff4a5a', 0, 5); circ(-240 + 480 * clamp(p.k ?? 0), 365, 18, '#fff');
  snP([[-30, 440], [-30, 500], [30, 470]], '#fff', 0); g.restore(); }

// ---- the alley chase (case two): reuse snAlley; the paltik; the tricycle with a hole ----
function akGun(t) { bgc('#0c0c14'); g.fillStyle = rg(540, 900, 50, 900, ['#3a2a2a', '#0c0c14']); g.fillRect(-400, -400, 1900, 2800);
  g.save(); g.translate(540, 920); g.rotate(-.12); snP([[-380, -120], [300, -120], [320, -60], [300, 0], [-60, 0], [-40, 60], [-120, 300], [-260, 300], [-220, 60], [-380, 40]], '#3a3a40', 8);
  snR(-360, -110, 640, 30, '#5a5a62', 0, 6); line([[-300, -50], [220, -50]], 4, 'rgba(255,255,255,.2)'); snR(-90, 20, 60, 90, null, 7, 20); snP([[-250, 80], [-140, 80], [-170, 290], [-240, 290]], '#5a3a22', 6);
  for (let k = 0; k < 4; k++) line([[-235 + k * 20, 110], [-225 + k * 18, 270]], 3, 'rgba(0,0,0,.3)'); line([[-370, -120], [-370, 40]], 6, SNK); circ(280, -90, 16, '#141418'); g.restore();
  L(300, 700, 700, '255,120,90', .8, .3); }
function akTrike(t, k0, ft) { bgc('#0a0c1a'); snAlley(t); g.save(); g.translate(560, 1500); // the tricycle, side view
  snP([[-420, -40], [-420, -420], [120, -420], [200, -300], [200, -40]], '#2f6fb0', 7); snR(-400, -400, 300, 220, '#9ad0ff', 5, 10); snT('TODA', -100, -110, 54, '#ffd040'); snR(200, -260, 220, 60, '#c9302c', 6, 10);
  for (const wx_ of [-300, 340]) { circ(wx_, 0, 80, '#141418'); g.strokeStyle = SNK; g.lineWidth = 6; g.stroke(); circ(wx_, 0, 36, '#c9ccd4'); }
  if (t > ft) { circ(-180, -300, 22, '#141418'); g.strokeStyle = '#c9ccd4'; g.lineWidth = 4; g.beginPath(); for (let k = 0; k < 8; k++) { const a = k * .8; g.moveTo(-180 + Math.cos(a) * 26, -300 + Math.sin(a) * 26); g.lineTo(-180 + Math.cos(a) * 48, -300 + Math.sin(a) * 48); } g.stroke(); }
  g.restore(); const q = t - ft; if (q >= 0 && q < .25) { reset(); g.fillStyle = `rgba(255,240,200,${.8 * (1 - q / .25)})`; g.fillRect(0, 0, W, H); } }

// ---- the knob lock from close: the thumb-turn turns, CLICK ----
function akLock(t, k) { bgc('#2a1e16'); snR(-200, -200, 1500, 2400, '#7a5236', 0); for (let i = 0; i < 8; i++) line([[-200 + i * 180, -200], [-180 + i * 180, 2200]], 4, 'rgba(0,0,0,.15)');
  snR(820, -200, 60, 2400, '#5a3a22', 0); g.save(); g.translate(540, 900); circ(0, 0, 260, '#c9ccd4'); g.strokeStyle = SNK; g.lineWidth = 8; g.stroke(); circ(0, 0, 200, '#e5e8ee'); g.strokeStyle = SNK; g.lineWidth = 5; g.stroke();
  g.save(); g.rotate(ss(clamp(k)) * Math.PI / 2); snR(-40, -150, 80, 300, '#9aa0ae', 6, 30); g.restore(); circ(0, 0, 26, '#6a6e7a'); g.restore();
  if (k > .9) { const a = clamp((k - .9) / .3); g.save(); g.globalAlpha = 1 - clamp((k - 1.6)); snT('CLICK', 540, 480, 120, '#ffd040'); g.restore(); } }

// ---- under the blanket: the phone's glow in the dark (dial 911 or a text) ----
function akBlanket(t, fn) { bgc('#0a0c1c'); for (let k = 0; k < 8; k++) snP([[-200, 200 + k * 260], [1300, 120 + k * 260 + Math.sin(t + k) * 20], [1300, 300 + k * 260], [-200, 360 + k * 260]], k % 2 ? '#1e2a4a' : '#24325a', 0);
  fn(); reset(); const gr = g.createRadialGradient(540, 900, 300, 540, 900, 1100); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,10,.85)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
function akSms(t, n) { const x = 540, y = 900, w = 560, h = 1120; g.save(); g.translate(x, y); g.rotate(Math.sin(t * .8) * .015); snR(-w / 2 - 8, -h / 2 - 8, w + 16, h + 16, '#1c1f2c', 7, 70); snR(-w / 2 + 18, -h / 2 + 18, w - 36, h - 36, '#eef2f8', 0, 50);
  snR(-w / 2 + 18, -h / 2 + 18, w - 36, 140, '#2f7de1', 0, 50); snT('Aling Nena', 0, -h / 2 + 100, 44, '#fff');
  const msgs = ['May tao sa bahay namin.', 'Tumawag po kayo ng tanod.']; msgs.forEach((s, i) => { const a = clamp(n - i); if (a <= 0) return; g.globalAlpha = a; snR(-200, -200 + i * 170, 440, 130, '#2f7de1', 0, 30); snT(s, 20, -135 + i * 170, 30, '#fff', 'Arial'); g.globalAlpha = 1; });
  if (n > 2.3) { snR(-240, 200, 380, 110, '#dfe6f2', 0, 30); snT('Sige! Papunta na.', -50, 255, 32, '#1c1f2c', 'Arial'); } g.restore(); }

// ---- the scale: phone and wallet on one side, a heart on the other ----
function akScale(t, k) { bgc('#141626'); g.fillStyle = rg(540, 900, 50, 900, ['#2a3a3a', '#141626']); g.fillRect(-400, -400, 1900, 2800); const tilt = ss(clamp(k)) * .28;
  snR(520, 700, 40, 800, '#c9a84a', 6, 6); snP([[400, 1500], [680, 1500], [620, 1430], [460, 1430]], '#c9a84a', 6); g.save(); g.translate(540, 700); g.rotate(-tilt); line([[-380, 0], [380, 0]], 18, '#c9a84a');
  for (const [sx, side] of [[-380, 0], [380, 1]]) { g.save(); g.translate(sx, 0); g.rotate(tilt); line([[-120, 260], [0, 0], [120, 260]], 4, '#8a7a3a'); snP([[-160, 260], [160, 260], [120, 320], [-120, 320]], '#c9a84a', 6);
    if (!side) { snR(-110, 120, 90, 150, '#1c1f2c', 5, 14); snR(0, 190, 110, 76, '#5a3a22', 5, 10); } else { g.save(); g.translate(0, 190); g.scale(1.3, 1.3); snP([[0, 50], [-70, -10], [-60, -60], [-20, -70], [0, -40], [20, -70], [60, -60], [70, -10]], '#ff4a5a', 6); g.restore(); } g.restore(); } g.restore(); }

// ---- the front door from inside, with a slide bolt ----
function akDoor(t, k, o = {}) { bgc('#141a2a'); snR(-300, -300, 1700, 2400, '#4a5a7a', 0); snR(220, 260, 640, 1300, '#6a4428', 7, 6); for (const [x, y] of [[270, 320], [570, 320], [270, 900], [570, 900]]) snR(x, y, 240, 520, '#5a3a22', 5, 4);
  circ(800, 960, 24, '#e5c158'); snR(-300, 1560, 1700, 600, '#5a5048', 5);
  const b = ss(clamp(k)); snR(720, 640, 200, 70, '#9aa0ae', 6, 10); snR(lerp(620, 740, b), 655, 220, 40, '#c9ccd4', 5, 20); circ(lerp(700, 820, b), 640, 22, '#c9ccd4'); g.strokeStyle = SNK; g.lineWidth = 5; g.stroke(); snR(880, 630, 60, 90, '#7a8090', 5, 6);
  if (o.lamp !== false) L(540, 400, 900, '255,220,170', 1, .2); }

// ---- the sala at night: a sofa, the family looking at a phone ----
function akSala(t) { bgc('#1a1830'); snR(-200, -100, 1500, 1500, '#4a5a8a', 0); snR(120, 220, 300, 220, '#e9e4da', 6, 6); snR(140, 240, 260, 180, '#3a7a5a', 0, 4); snR(640, 200, 300, 400, '#141a34', 7, 6); for (let k = 1; k < 5; k++) line([[640 + k * 60, 200], [640 + k * 60, 600]], 6, '#2a2a34');
  snR(-100, 760, 1280, 420, '#8a3a4a', 7, 40); L(540, 500, 900, '255,220,170', 1, .25); }
function akSofaFront(y) { snR(-140, y - 20, 1360, 120, '#a8485a', 7, 30); snR(-140, y + 90, 1360, 900, '#6a2a36', 6, 10); }

// ---- the save card for this reel ----
function akCard(t, k) { bgc('#141626'); g.save(); g.translate(540, 940); g.rotate(-.03); snR(-400, -560, 800, 1120, '#f4f1ea', 7, 24); snR(-400, -560, 800, 170, '#c9302c', 7, 24); snT('KAPAG MAY AKYAT-BAHAY:', 0, -476, 56, '#fff4c8');
  ['HUWAG HARAPIN', 'I-LOCK ANG KWARTO', '911, TAHIMIK', 'LOCK BAGO MATULOG'].forEach((s, i) => { const a = ss(clamp(k * 4 - i)); g.globalAlpha = a; circ(-320, -300 + i * 220, 50, ['#2f7de1', '#ff4a5a', '#2ee07a', '#ffd040'][i]); g.strokeStyle = SNK; g.lineWidth = 6; g.stroke(); snT(String(i + 1), -320, -298 + i * 220, 64, '#fff'); snT(s, -240, -300 + i * 220, 52, '#1c1f2c', 'Anton', 'left'); g.globalAlpha = 1; }); g.restore(); }
