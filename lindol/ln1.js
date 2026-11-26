// ================= lindol, part 1: the shaking. A living room at night from frame 0: the phone's emergency alert, the ceiling cracking,
// the fan and the bulb swinging, dust streaming, a glass walking off the table and shattering. Then the fault map. =================

// how hard the ground is shaking at t: full in the hook, easing, back for the rules, gone when the voice says "tumigil"
let QK = 0;                                  // set by each scene
const quakeX = t => QK * (Math.sin(t * 31) * 9 + Math.sin(t * 47 + 1) * 6 + Math.sin(t * 13) * 7);
const quakeY = t => QK * (Math.sin(t * 37 + 2) * 7 + Math.sin(t * 53) * 4);

// the room, painted once: concrete wall in pale green paint, a framed photo, the aparador (glass-front cabinet), the floor tiles
const ROOMC = paint(mk(1500, 2300), (w, h) => { g.save(); g.translate(210, 200);
  g.fillStyle = lg(-210, 0, 1290, 0, ['#3a4438', '#4a5648', '#42503e', '#2e382c']); g.fillRect(-210, -200, 1500, 1700); stains(-210, -200, 1500, 900, 30, 51); speckle(-210, -200, 1500, 1700, 53);
  g.fillStyle = '#d8d2c0'; g.fillRect(-210, -200, 1500, 120); line([[-210, -80], [1290, -80]], 6, '#3a3a30');                              // the ceiling band and cornice
  // the aparador on the left: wood frame, glass doors, plates standing behind (drawn live so they rattle)
  rr(-160, 560, 420, 820, 8); fs(lg(-160, 0, 260, 0, ['#4a2a14', '#6a3e1e', '#3a2010']), 4, '#120804'); for (const x of [-140, 50]) { rr(x, 590, 190, 520, 4); g.fillStyle = 'rgba(160,190,200,.18)'; g.fill(); g.strokeStyle = '#120804'; g.lineWidth = 4; g.stroke(); }
  for (const y of [760, 930]) line([[-150, y], [250, y]], 6, '#2a160a'); rr(-150, 1140, 400, 220, 6); fs('#5a3418', 3, '#120804'); for (const x of [-100, 120]) { circ(x, 1250, 10, '#c8962e'); }
  // the tile floor
  g.fillStyle = lg(0, 1500, 0, 2100, ['#8a8478', '#6a6458']); g.fillRect(-210, 1500, 1500, 600); for (let i = -6; i <= 6; i++) line([[540 + i * 140, 1500], [540 + i * 420, 2100]], 3, 'rgba(30,26,20,.5)'); for (const y of [1560, 1650, 1790, 1990]) line([[-210, y], [1290, y]], 3, 'rgba(30,26,20,.5)'); speckle(-210, 1500, 1500, 600, 57);
  line([[-210, 1500], [1290, 1500]], 8, '#3a3628');
  g.restore(); });
// plates in the aparador: each one rattles on its own little spring
function plates(t, k) { for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) { const x = 70 + i * 58 + (i > 2 ? 30 : 0), y = 760 + 170 * r + 170, j = k * Math.sin(t * (40 + i * 7) + i + r) * 4;
  g.save(); g.translate(x + j, y); g.rotate(j * .03); ell(0, -70, 26, 70); fs(lg(-26, 0, 26, 0, ['#c8ccd0', '#ffffff', '#a8acb0']), 2, '#3a3e44'); ell(0, -70, 16, 48); g.strokeStyle = '#2a5aa8'; g.lineWidth = 3; g.stroke(); g.restore(); } }
// the ceiling fan: a down-rod, motor, five blades, swinging as a pendulum driven by the shaking
function ceilingFan(t, k) { const a = k * (Math.sin(t * 4.1) * .12 + Math.sin(t * 7.3) * .04); g.save(); g.translate(560, 60); g.rotate(a);
  rr(-8, 0, 16, 150, 6); fs('#c8ccd0', 2, '#2a2e34'); ell(0, 170, 70, 34); fs(lg(-70, 0, 70, 0, ['#8a8e94', '#e8ecf0', '#6a6e74']), 3, '#2a2e34');
  const sp = t * .4; for (let i = 0; i < 5; i++) { const b = sp + i * TAU / 5, cx = Math.cos(b), sy = Math.sin(b) * .28; g.save(); g.translate(0, 172); g.beginPath(); g.moveTo(cx * 60, sy * 60); g.lineTo(cx * 330 - sy * 120, sy * 330 + cx * 18); g.lineTo(cx * 330 + sy * 120, sy * 330 - cx * 18); g.closePath(); g.fillStyle = sy > 0 ? '#6a4628' : '#4a3018'; g.fill(); g.strokeStyle = '#1a0e04'; g.lineWidth = 2.5; g.stroke(); g.restore(); }
  g.restore(); }
// the bare bulb on its cord, swinging; returns where it is so the light follows it
function swingBulb(t, k) { const a = k * (Math.sin(t * 3.3 + 1) * .3 + Math.sin(t * 6.1) * .06), L_ = 380, x = 860 + Math.sin(a) * L_, y = 40 + Math.cos(a) * L_; line([[860, 40], [x, y - 20]], 3, '#0a0a0a'); rr(x - 12, y - 30, 24, 22, 3); fs('#3a3a3a', 2, '#000');
  ell(x, y + 10, 22, 28); fs(rg(x - 6, y + 2, 2, 28, ['#fffbe8', '#ffe0a0', '#e8a050']), 2, '#2a1a08'); return [x, y + 10]; }
// the crack: a branching line growing across the ceiling and down the wall, with dust streaming out of it
const CRACK = (() => { const P = [[60, 120]]; let x = 60, y = 120, a = .35; for (let i = 0; i < 44; i++) { a += (hash(i * 3.3) - .5) * .8; x += Math.cos(a) * 30; y += Math.abs(Math.sin(a)) * 22 + 8; P.push([x, y]); } return P; })();
function crack(t, k) { const n = Math.floor(CRACK.length * clamp(k)); if (n < 2) return; g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  g.strokeStyle = 'rgba(255,240,220,.4)'; g.lineWidth = 12; g.beginPath(); CRACK.slice(0, n).forEach((q, i) => i ? g.lineTo(q[0] + 2, q[1] + 3) : g.moveTo(q[0] + 2, q[1] + 3)); g.stroke();
  g.strokeStyle = '#0a0604'; g.lineWidth = 9; g.beginPath(); CRACK.slice(0, n).forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.stroke();
  for (let i = 4; i < n; i += 5) { const [bx, by] = CRACK[i], len = 30 + 50 * hash(i); line([[bx, by], [bx + len * (hash(i * 2) - .3), by + len * .7]], 3, '#140e08'); }
  for (let i = 3; i < n; i += 4) { const [dx, dy] = CRACK[i]; for (let j = 0; j < 6; j++) { const u = (t * 1.2 + hash(i * 7 + j)) % 1, yy = dy + u * u * 900; circ(dx + (hash(j + i) - .5) * 20 + Math.sin(u * 9 + j) * 8, yy, 2 + 2 * hash(j * 3 + i), `rgba(210,200,180,${.6 * (1 - u)})`); } } g.restore(); }
// the drinking glass: walks toward the table edge with each jolt, tips, falls (gravity), shatters into shards that skid and stop
function glassFall(t, t0, x0, top, floorY) { const u = t - t0; let x = x0, y = top, r = 0, broke = false;
  if (u < 0) x = x0 + Math.max(0, (t - (t0 - .7))) * 140 + QK * Math.sin(t * 40) * 3; else if (u < .45) { x = x0 + 98 + u * 160; y = top + .5 * 9.8 * 1300 * u * u; r = u * 6; } else broke = true;
  if (!broke) { g.save(); g.translate(x, y); g.rotate(r); poly([[-34, -120], [34, -120], [26, 0], [-26, 0]]); g.fillStyle = 'rgba(200,225,235,.35)'; g.fill(); g.strokeStyle = 'rgba(230,245,255,.85)'; g.lineWidth = 3; g.stroke(); g.fillStyle = 'rgba(150,190,220,.35)'; g.fillRect(-28, -60, 56, 58); line([[-24, -110], [-20, -10]], 4, 'rgba(255,255,255,.7)'); g.restore(); return; }
  const v = u - .45; for (let i = 0; i < 18; i++) { const a = -Math.PI * hash(i * 3.1), sp = 300 + 600 * hash(i * 5.3), d = sp * (1 - Math.exp(-v * 5)) / 5, sx = x0 + 170 + Math.cos(a) * d * 1.4, sy = floorY - Math.abs(Math.sin(a)) * Math.max(0, 140 * Math.sin(Math.min(Math.PI, v * 7))) * hash(i) + (hash(i * 9) - .5) * 30;
    g.save(); g.translate(sx, sy); g.rotate(hash(i * 2.2) * 6 + v * 4 * Math.exp(-v * 3)); poly([[0, -10 - 12 * hash(i)], [8 + 8 * hash(i * 4), 0], [-6, 6]]); g.fillStyle = 'rgba(210,235,245,.55)'; g.fill(); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 1.5; g.stroke(); g.restore(); }
  g.fillStyle = `rgba(150,190,220,${.35 * Math.min(1, v * 3)})`; ell(x0 + 170, floorY + 8, 140 * Math.min(1, v * 2), 22); g.fill(); }
// the phone on the table, buzzing and hopping, its screen a red emergency alert
function alertPhone(x, y, t, k) { const hop = Math.max(0, Math.sin(t * 22)) * 6 * k, jx = Math.sin(t * 61) * 3 * k; g.save(); g.translate(x + jx, y - hop); g.scale(1, .5); g.rotate(-.2);
  g.fillStyle = 'rgba(0,0,0,.5)'; g.beginPath(); g.roundRect(-64, -112, 140, 236, 22); g.fill(); g.beginPath(); g.roundRect(-70, -124, 140, 248, 22); g.fillStyle = '#0c0c10'; g.fill(); g.strokeStyle = '#4a4a50'; g.lineWidth = 3; g.stroke();
  const fl = .7 + .3 * Math.sin(t * 12); g.beginPath(); g.roundRect(-60, -114, 120, 228, 14); g.fillStyle = `rgb(${Math.round(200 * fl)},20,24)`; g.fill(); g.fillStyle = '#fff'; g.font = '22px Anton'; g.textAlign = 'center'; g.fillText('EMERGENCY', 0, -40); g.fillText('ALERT', 0, -12); g.font = '15px Anton'; g.fillText('LINDOL', 0, 30); g.fillText('DROP, COVER, HOLD', 0, 54); g.restore();
  L(x, y, 420, '255,40,40', .9 * fl, .4); }
function plaster(t, t0) { for (let i = 0; i < 14; i++) { const ti = t0 + i * .16 + hash(i) * .1, u = t - ti; if (u < 0) continue; const y = 40 + .5 * 9.8 * 1100 * u * u; if (y > 1560) { const v = u - Math.sqrt(2 * 1520 / (9.8 * 1100)); if (v < 1.5) { g.fillStyle = `rgba(200,190,170,${.5 * (1 - v / 1.5)})`; g.beginPath(); g.arc(200 + hash(i * 3.3) * 700, 1560, 40 + 80 * v, 0, TAU); g.fill(); } continue; }
  g.save(); g.translate(200 + hash(i * 3.3) * 700 + Math.sin(u * 3) * 10, y); g.rotate(u * (2 + 5 * hash(i))); const r = 14 + 22 * hash(i * 5); poly([[-r, -r * .6], [r * .8, -r], [r, r * .5], [-r * .5, r]]); g.fillStyle = '#d8d0bc'; g.fill(); g.strokeStyle = '#3a3428'; g.lineWidth = 2; g.stroke(); g.restore(); } }
function quakeRoom(t, o = {}) { const k = QK;
  g.fillStyle = '#121414'; g.fillRect(-400, -400, 1900, 2800); g.drawImage(ROOMC, -210, -200); plates(t, k);
  // the framed photo swinging on its nail
  g.save(); g.translate(660, 380); g.rotate(k * Math.sin(t * 5.2) * .12 + .04); rr(-120, 20, 240, 180, 6); fs('#3a2410', 5, '#120804'); rr(-100, 40, 200, 140, 2); g.fillStyle = '#8a9ab0'; g.fill(); for (let i = 0; i < 4; i++) { g.fillStyle = 'rgba(40,40,60,.7)'; ell(-60 + i * 40, 130, 14, 34); g.fill(); circ(-60 + i * 40, 86, 12, 'rgba(40,40,60,.8)'); } line([[0, 0], [-90, 20]], 2, '#2a2a2a'); line([[0, 0], [90, 20]], 2, '#2a2a2a'); g.restore();
  crack(t, o.crack || 0); if (o.plaster !== undefined) plaster(t, o.plaster); ceilingFan(t, k); const [bx, by] = swingBulb(t, k);
  // the table: narra top on four legs, jumping with the floor
  const jy = Math.abs(Math.sin(t * 23)) * 5 * k; g.save(); g.translate(0, -jy); tableTop2(380, 1180, 640, t); g.restore();
  alertPhone(520, 1160 - jy, t, k); glassFall(t, o.glassAt || 99, 820, 1180 - jy, 1600);
  L(bx, by, 900, '255,214,160', flick(t * 2), .3); L(540, 1500, 800, null, .6); }
// a wooden dining table seen from the front, slightly above: top x0..x0+w at y
function tableTop2(x0, y, w, t) { rr(x0, y, w, 40, 6); fs(lg(0, y, 0, y + 40, ['#8a5a2e', '#6a3e1e', '#3a2010']), 3, '#120804'); g.save(); rr(x0, y, w, 40, 6); g.clip(); grain(x0, y, w, 40, 120, 'rgba(30,14,4,A)', 0, 5); g.restore();
  for (const lx of [x0 + 30, x0 + w - 70]) { rr(lx, y + 40, 40, 380, 4); fs(lg(lx, 0, lx + 40, 0, ['#5a3418', '#7a4a24', '#3a2010']), 3, '#120804'); } rr(x0 + 20, y + 40, w - 40, 30, 3); fs('#4a2a14', 2, '#120804'); }

// ---- the map: Metro Manila at night, stylised. Manila Bay to the west, Laguna de Bay to the south-east, the city lights; the fault running north-south down the east side ----
const MAPC = paint(mk(1080, 1920), (w, h) => { g.fillStyle = '#0a0e18'; g.fillRect(0, 0, w, h);
  // land
  g.fillStyle = '#1e2634'; g.beginPath(); g.moveTo(330, 0); g.bezierCurveTo(300, 300, 260, 520, 300, 700); g.bezierCurveTo(330, 860, 250, 1000, 280, 1180); g.bezierCurveTo(300, 1300, 380, 1420, 360, 1600); g.lineTo(380, 1920); g.lineTo(1080, 1920); g.lineTo(1080, 0); g.closePath(); g.fill();
  // Laguna de Bay
  g.fillStyle = '#0a0e18'; g.beginPath(); g.moveTo(760, 1330); g.bezierCurveTo(900, 1280, 1080, 1320, 1100, 1500); g.lineTo(1100, 1920); g.lineTo(820, 1920); g.bezierCurveTo(700, 1800, 640, 1500, 760, 1330); g.fill();
  // the Pasig river from the lake to the bay
  g.strokeStyle = '#0a0e18'; g.lineWidth = 12; g.beginPath(); g.moveTo(770, 1340); g.bezierCurveTo(660, 1200, 560, 980, 300, 980); g.stroke();
  // the coast glow and the city lights, dense near the bay
  g.strokeStyle = 'rgba(80,120,170,.35)'; g.lineWidth = 3; g.beginPath(); g.moveTo(330, 0); g.bezierCurveTo(300, 300, 260, 520, 300, 700); g.bezierCurveTo(330, 860, 250, 1000, 280, 1180); g.bezierCurveTo(300, 1300, 380, 1420, 360, 1600); g.stroke();
  for (let i = 0; i < 2600; i++) { const x = 300 + Math.pow(hash(i * 1.3), 1.4) * 780, y = hash(i * 2.9) * 1920; if (x > 760 && y > 1330 && x - 760 > (1920 - y) * .1) continue; const b = hash(i * 4.7); g.fillStyle = b > .85 ? 'rgba(255,220,150,.9)' : `rgba(255,${180 + 40 * b | 0},110,${.25 + .4 * b})`; g.fillRect(x, y, b > .85 ? 3 : 2, b > .85 ? 3 : 2); }
});
// the West Valley Fault, drawn as it lights up from north to south (k 0..1), pulsing
const FAULT = [[700, 120], [720, 380], [760, 620], [740, 860], [760, 1060], [740, 1240], [700, 1420], [680, 1640], [700, 1900]];
function faultMap(t, k) { g.drawImage(MAPC, 0, 0); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '38px Anton'; g.fillStyle = 'rgba(120,160,210,.6)'; g.fillText('MANILA BAY', 150, 900); g.fillText('LAGUNA DE BAY', 930, 1640);
  g.font = '34px Anton'; g.fillStyle = 'rgba(255,255,255,.7)'; for (const [s_, x, y] of [['QUEZON CITY', 520, 420], ['MARIKINA', 880, 640], ['PASIG', 860, 1010], ['TAGUIG', 860, 1220], ['MUNTINLUPA', 560, 1560], ['MAYNILA', 430, 900]]) g.fillText(s_, x, y); const P = chaikin(FAULT, 3), n = Math.floor(P.length * clamp(k)); if (n < 2) return; const pu = .6 + .4 * Math.sin(t * 6);
  g.save(); g.globalCompositeOperation = 'screen'; g.lineCap = 'round'; for (const [w, a] of [[46, .12], [22, .3], [8, 1]]) { g.strokeStyle = `rgba(255,${w > 20 ? 40 : 90},${w > 20 ? 40 : 70},${a * pu})`; g.lineWidth = w; g.beginPath(); P.slice(0, n).forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.stroke(); } g.restore();
  const tip = P[n - 1]; glow(tip[0], tip[1], 120, '255,60,40', .6 * pu); L(tip[0], tip[1], 500, '255,60,40', .8, .2); L(600, 900, 1200, null, .7); }
// the 34,000 counter and the 1658 calendar card
function countCard(t, t0, val, sub, col) { const k = seg(t, t0, t0 + 1.6); if (k <= 0) return; reset(); const v = Math.round(val * ss(k)); g.save(); g.translate(CX, 1120); const s_ = back(seg(t, t0, t0 + .3), 1.6); g.scale(s_, s_); glass(-420, -130, 840, 260, 30, col, 5, col);
  text(v.toLocaleString('en-US'), 0, -20, 130, '#ffffff', 'Anton'); text(sub, 0, 80, 44, col, 'Anton'); g.restore(); }
