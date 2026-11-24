// ================= high blood, part 2: the BP monitor and the cuffed arm; the teaspoon of salt; the breakfast plate; the stroke signs; the coffee table. =================
const SK = { hi: '#e0b48e', mid: '#b88660', lo: '#7a5236', ink: '#24140a' };

// ---- seven-segment digits, the way a home BP monitor shows them ----
const SEG7 = { '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg', '-': 'g', ' ': '' };
function seg7(ch, x, y, h, on, off) { const w = h * .52, t_ = h * .12, pts = { a: [[0, 0], [w, 0]], b: [[w, 0], [w, h / 2]], c: [[w, h / 2], [w, h]], d: [[0, h], [w, h]], e: [[0, h / 2], [0, h]], f: [[0, 0], [0, h / 2]], g: [[0, h / 2], [w, h / 2]] };
  g.save(); g.translate(x, y); g.transform(1, 0, -.08, 1, 0, 0); g.lineCap = 'round';
  for (const k of 'abcdefg') { const [p, q] = pts[k], lit = (SEG7[ch] || '').includes(k); g.strokeStyle = lit ? on : off; g.lineWidth = t_; const dx = (q[0] - p[0]) * .1, dy = (q[1] - p[1]) * .1; g.beginPath(); g.moveTo(p[0] + dx, p[1] + dy); g.lineTo(q[0] - dx, q[1] - dy); g.stroke(); }
  g.restore(); }
function seg7s(str, x, y, h, on, off, n) { str = String(str).padStart(n, ' '); for (let i = 0; i < n; i++) seg7(str[i], x + i * h * .72, y, h, on, off); }
// the cuff pressure over a reading: pumps to ~170 in 3 s, bleeds down to 0 over 6 s; the result shows after
function cuffP(u) { if (u < 0) return 0; if (u < 3) return 170 * ss(u / 3) + Math.sin(u * 30) * 2; if (u < 9) return 170 * (1 - (u - 3) / 6) + Math.sin(u * 7.5) * 3 * (1 - (u - 3) / 6); return 0; }
// the monitor: white plastic, a grey LCD, SYS / DIA / PULSE, a heart that blinks, a blue START button, the tube socket on the left side
function bpMonitor(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); const W_ = 520, H_ = 640;
  g.fillStyle = 'rgba(0,0,0,.5)'; rr(-W_ / 2 + 24, -H_ / 2 + 30, W_, H_, 60); g.fill();
  rr(-W_ / 2, -H_ / 2, W_, H_, 60); g.fillStyle = lg(-W_ / 2, -H_ / 2, W_ / 2, H_ / 2, ['#ffffff', '#e8eaec', '#b8bcc0']); g.fill(); g.strokeStyle = '#3a3e44'; g.lineWidth = 3; g.stroke();
  g.save(); rr(-W_ / 2, -H_ / 2, W_, H_, 60); g.clip(); grain(-W_ / 2, -H_ / 2, W_, H_, 160, 'rgba(120,124,130,A)', 0, 4); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(-W_ / 2 + 30, -H_ / 2, 30, H_); g.restore();
  // the LCD
  rr(-210, -260, 420, 400, 18); g.fillStyle = '#2a2e30'; g.fill(); rr(-196, -246, 392, 372, 12); g.fillStyle = lg(0, -246, 0, 126, ['#b8c4b0', '#a8b4a0', '#98a490']); g.fill();
  const on = '#14181a', off = 'rgba(20,24,26,.07)', P = o.p || 0, res = o.res;
  g.fillStyle = '#2a2e30'; g.font = '22px Anton'; g.textAlign = 'left'; g.fillText('SYS', -180, -206); g.fillText('DIA', -180, -76); g.fillText('PULSE', -180, 74); g.font = '18px Anton'; g.fillText('mmHg', 120, -206); g.fillText('mmHg', 120, -76); g.fillText('/min', 128, 74);
  if (res) { seg7s(res[0], -60, -226, 108, res[0] >= 140 ? '#5a0a0e' : on, off, 3); seg7s(res[1], -60, -96, 108, res[1] >= 90 ? '#5a0a0e' : on, off, 3); seg7s(res[2], 10, 40, 64, on, off, 3); }
  else if (P > 0) { seg7s(Math.round(P), -60, -226, 108, on, off, 3); seg7s('', -60, -96, 108, on, off, 3); seg7s('', 10, 40, 64, on, off, 3); }
  else { seg7s(o.dash ? '---' : '', -60, -226, 108, on, off, 3); seg7s(o.dash ? '---' : '', -60, -96, 108, on, off, 3); seg7s('', 10, 40, 64, on, off, 3); }
  if ((P > 0 && P < 150 && Math.sin(t * 7.5) > 0) || (res && Math.sin(t * 6) > 0)) { g.fillStyle = on; g.beginPath(); g.moveTo(-150, 60); g.bezierCurveTo(-176, 36, -150, 20, -136, 40); g.bezierCurveTo(-122, 20, -96, 36, -122, 60); g.lineTo(-136, 76); g.closePath(); g.fill(); }
  if (o.warn) { g.fillStyle = 'rgba(200,30,30,.9)'; rr(-180, 96, 120, 22, 4); g.fill(); g.fillStyle = '#fff'; g.font = '18px Anton'; g.fillText('HIGH', -150, 113); }
  g.fillStyle = 'rgba(255,255,255,.18)'; poly([[-196, -246], [40, -246], [-60, 126], [-196, 126]]); g.fill();
  // buttons and the socket
  circ(0, 220, 62, '#1a1e22'); circ(0, 220, 56, lg(0, 164, 0, 276, ['#4aa0f0', '#1a5aa8'])); g.fillStyle = '#fff'; g.font = '30px Anton'; g.textAlign = 'center'; g.fillText('START', 0, 232);
  for (const bx of [-170, 170]) { rr(bx - 46, 200, 92, 40, 14); fs('#d8dce0', 2, '#5a5e64'); }
  rr(-W_ / 2 - 30, -60, 40, 60, 8); fs(lg(0, -60, 0, 0, ['#e8eaec', '#8a8e94']), 2, '#3a3e44');
  g.restore(); }
// the arm lying on the table, palm up, the cuff round the upper arm; P squeezes the cuff (it swells a little)
function cuffArm(x, y, s, t, P = 0) { g.save(); g.translate(x, y); g.scale(s, s); const sw = 1 + P / 170 * .07;
  g.fillStyle = 'rgba(0,0,0,.45)'; ell(260, 130, 640, 60); g.fill();
  // forearm and the hand at the right, palm up, fingers relaxed
  const A = new Path2D(); A.moveTo(-200, -110); A.bezierCurveTo(100, -120, 400, -86, 620, -60); A.lineTo(640, 70); A.bezierCurveTo(400, 96, 100, 120, -200, 120); A.closePath();
  g.fillStyle = lg(0, -120, 0, 120, [SK.lo, SK.hi, SK.mid, SK.lo]); g.fill(A); g.save(); g.clip(A); hatch(-200, -120, 640, 120, 9, .3, 'rgba(110,64,40,.22)', 1.5);
  g.strokeStyle = 'rgba(70,90,130,.35)'; g.lineWidth = 5; g.beginPath(); g.moveTo(-100, -10); g.bezierCurveTo(100, 10, 300, -20, 560, 0); g.stroke(); g.beginPath(); g.moveTo(80, 20); g.quadraticCurveTo(250, 40, 420, 30); g.stroke();   // the veins inside the forearm
  g.strokeStyle = 'rgba(110,64,40,.5)'; g.lineWidth = 3; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(600 - k * 10, -50 + k * 4); g.quadraticCurveTo(610 - k * 10, 0, 600 - k * 10, 60 - k * 4); g.stroke(); } g.restore();   // wrist creases
  g.strokeStyle = SK.ink; g.lineWidth = 4; g.stroke(A);
  const pm = new Path2D(); pm.moveTo(620, -70); pm.bezierCurveTo(720, -110, 840, -90, 880, -30); pm.quadraticCurveTo(900, 40, 860, 90); pm.bezierCurveTo(780, 120, 680, 100, 630, 80); pm.closePath(); g.fillStyle = lg(620, 0, 900, 0, [SK.mid, SK.hi, SK.mid]); g.fill(pm);
  g.save(); g.clip(pm); g.strokeStyle = 'rgba(110,64,40,.55)'; g.lineWidth = 3; g.beginPath(); g.moveTo(660, -40); g.quadraticCurveTo(760, -10, 850, -40); g.moveTo(670, 30); g.quadraticCurveTo(760, 10, 860, 30); g.moveTo(700, 70); g.quadraticCurveTo(720, 0, 780, -70); g.stroke(); g.restore(); g.strokeStyle = SK.ink; g.lineWidth = 4; g.stroke(pm);
  for (let i = 0; i < 4; i++) finger([870, -60 + i * 44], -.05 + i * .1, [70, 50, 40], [0, .5, .4], 38 - i * 3, { lx: -1, nail: 0, knuckle: 1 });
  finger([700, -96], -1.1, [80, 60], [0, .3], 44, { lx: 1, nail: 1 });
  // upper arm and the cuff: navy nylon, a hook-and-loop seam, the tube coming off the top
  rr(-560, -130 * sw, 380, 260 * sw, 40); g.fillStyle = lg(0, -130, 0, 130, ['#2a3a6a', '#1a2448', '#0c1228']); g.fill(); g.save(); rr(-560, -130 * sw, 380, 260 * sw, 40); g.clip();
  for (let i = 0; i < 60; i++) line([[-560 + i * 7, -140], [-560 + i * 7, 140]], 1, 'rgba(255,255,255,.05)'); for (let i = 0; i < 4; i++) { g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 4; g.beginPath(); g.moveTo(-540 + i * 90, -120 * sw); g.quadraticCurveTo(-520 + i * 90, 0, -540 + i * 90, 120 * sw); g.stroke(); }
  rr(-340, -130 * sw, 80, 260 * sw, 4); g.fillStyle = 'rgba(160,170,200,.25)'; g.fill(); for (let i = 0; i < 40; i++) circ(-336 + hash(i) * 72, -120 + hash(i * 3) * 240, 1.5, 'rgba(255,255,255,.25)'); g.restore();
  rr(-560, -130 * sw, 380, 260 * sw, 40); g.strokeStyle = '#05070e'; g.lineWidth = 4; g.stroke(); rr(-536, -112 * sw, 330, 16, 6); g.fillStyle = 'rgba(255,255,255,.15)'; g.fill();
  g.restore(); }
// the grey tube from the cuff to the monitor
function bpTube(a, b, c) { g.lineCap = 'round'; g.strokeStyle = '#1a1c20'; g.lineWidth = 18; g.beginPath(); g.moveTo(...a); g.bezierCurveTo(...b, ...c[0], ...c[1]); g.stroke(); g.strokeStyle = '#7a7e86'; g.lineWidth = 12; g.stroke(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3; g.stroke(); }
// a wooden tabletop under everything on the table
function tableTop(y, seed = 3) { g.fillStyle = lg(0, y, 0, 2400, ['#5a3218', '#3a1e0c', '#1e0e06']); g.fillRect(-400, y, 1900, 2400 - y);
  for (let i = 0; i < 160; i++) { const yy = y + Math.pow(hash(i * 1.7 + seed), 1.6) * (2400 - y), a = .1 + .25 * hash(i * 3.3); g.strokeStyle = hash(i * 2.2) > .78 ? `rgba(255,200,140,${a * .5})` : `rgba(14,6,2,${a})`; g.lineWidth = 1 + 2.5 * hash(i * 4.4); g.beginPath(); for (let s = 0; s <= 30; s++) { const x = -400 + s * 64, d = Math.sin(s * .3 + i) * 4; s ? g.lineTo(x, yy + d) : g.moveTo(x, yy + d); } g.stroke(); }
  line([[-400, y], [1500, y]], 4, 'rgba(255,220,170,.3)'); }
// the wall and dark kitchen behind the table, soft
function kitchenBack(t) { g.fillStyle = lg(0, -400, 0, 1200, ['#1a1612', '#2a221a', '#1e1812']); g.fillRect(-400, -400, 1900, 1700);
  for (let i = 0; i < 16; i++) { const bx = hash(i * 3.3) * 1500 - 200, by = hash(i * 5.1) * 900 - 200, r = 50 + 120 * hash(i * 7.7); g.fillStyle = rg(bx, by, r * .5, r, [`rgba(${hash(i) > .4 ? '255,190,110' : '140,170,230'},.14)`, 'rgba(0,0,0,0)']); g.beginPath(); g.arc(bx, by, r, 0, TAU); g.fill(); } }
// the reading on the table: arm, tube, monitor
function bpSet(t, o = {}) { kitchenBack(t); tableTop(1080); const P = o.p || 0;
  bpTube([300, 1280], [150, 1100], [[380, 960], [420, 900]]);
  cuffArm(430, 1480, .78, t, P); bpMonitor(700, 820, .95 * (o.zoomMon || 1), t, o);
  L(560, 600, 900, '255,214,160', 1, .2); L(600, 1400, 800, null, .7); }

// ---- the teaspoon of salt: a heap of cubic crystals in a steel spoon, the shaker tipping more in ----
const SALT = []; for (let i = 0; i < 420; i++) { const a = hash(i * 1.7) * TAU, r = Math.sqrt(hash(i * 2.9)), h = 1 - r; SALT.push([Math.cos(a) * r * 150, Math.sin(a) * r * 60 - h * 70 * hash(i * 4.4), 4 + 5 * hash(i * 6.1), hash(i * 7.3) * 1.5]); }
function crystal(x, y, s, rot, a = 1) { g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha = a; g.fillStyle = '#e8ecf0'; g.fillRect(-s, -s, 2 * s, 2 * s); g.fillStyle = '#ffffff'; poly([[-s, -s], [s, -s], [s * .4, -s * .4], [-s * .6, -s * .4]]); g.fill(); g.fillStyle = 'rgba(120,130,150,.6)'; poly([[s, -s], [s, s], [s * .4, s * .6], [s * .4, -s * .4]]); g.fill(); g.restore(); }
function spoonSalt(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = 'rgba(0,0,0,.45)'; ell(30, 60, 240, 60); g.fill(); rr(170, 20, 600, 46, 22); g.fill();
  rr(150, -26, 640, 44, 22); g.fillStyle = lg(0, -26, 0, 18, ['#f4f6f8', '#9aa0a8', '#4a5058']); g.fill(); g.strokeStyle = '#1a1e24'; g.lineWidth = 3; g.stroke(); line([[180, -16], [760, -16]], 4, 'rgba(255,255,255,.8)');
  ell(0, 0, 220, 110); g.fillStyle = lg(-220, -110, 220, 110, ['#ffffff', '#9aa2aa', '#5a626a', '#d8dee4']); g.fill(); g.strokeStyle = '#1a1e24'; g.lineWidth = 3; g.stroke();
  ell(0, 4, 196, 92); g.fillStyle = lg(0, -90, 0, 90, ['#4a525a', '#c8ced4', '#ffffff']); g.fill();
  // the heap: drawn back to front so near crystals sit over far ones
  const n = Math.round(SALT.length * (o.fill === undefined ? 1 : o.fill)); [...SALT.slice(0, n)].sort((a, b) => a[1] - b[1]).forEach(c => crystal(c[0], c[1], c[2], c[3]));
  g.save(); g.globalCompositeOperation = 'screen'; for (let i = 0; i < 18; i++) { const c = SALT[i * 17 % n]; if (!c) continue; const tw = Math.max(0, Math.sin(t * 3 + i * 1.7)); if (tw > .7) { line([[c[0] - 14, c[1]], [c[0] + 14, c[1]]], 2, `rgba(255,255,255,${tw})`); line([[c[0], c[1] - 14], [c[0], c[1] + 14]], 2, `rgba(255,255,255,${tw})`); } } g.restore();
  g.restore(); }
// the glass shaker with a steel cap, tipped; crystals leave the holes and fall with gravity into the spoon
function shaker(x, y, rot, t, pour) { g.save(); g.translate(x, y); g.rotate(rot);
  rr(-90, -170, 180, 300, 30); g.fillStyle = 'rgba(200,220,230,.25)'; g.fill(); g.save(); rr(-90, -170, 180, 300, 30); g.clip(); g.fillStyle = '#e8ecf0'; g.fillRect(-90, -40, 180, 200); for (let i = 0; i < 160; i++) crystal(-80 + hash(i) * 160, -36 + hash(i * 3) * 170, 3, hash(i * 5)); g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(-70, -170, 22, 300); g.restore();
  g.strokeStyle = 'rgba(30,40,50,.8)'; g.lineWidth = 3; rr(-90, -170, 180, 300, 30); g.stroke();
  rr(-96, -240, 192, 80, 16); fs(lg(-96, 0, 96, 0, ['#5a626a', '#f0f4f8', '#8a929a', '#3a4248']), 3, '#141820'); for (let k = -2; k <= 2; k++) circ(k * 30, -244, 6, '#0a0c10');
  g.restore();
  if (pour > 0) for (let i = 0; i < 30; i++) { const ph = (hash(i * 3.3) + t * 1.4) % 1, k = -2 + (i % 5), hx = x + Math.cos(rot - Math.PI / 2) * 250 + k * 30 * Math.cos(rot), hy = y + Math.sin(rot - Math.PI / 2) * 250 + k * 30 * Math.sin(rot), ft = ph * .45; crystal(hx + 60 * ft, hy + .5 * 9.8 * 1500 * ft * ft, 3.5, i, pour); } }

// ---- the breakfast plate, from above: rice, three tuyo, bagoong, sawsawan, a cup of instant noodles ----
function rice(x, y, r) { g.fillStyle = 'rgba(0,0,0,.25)'; ell(x + 10, y + 16, r, r * .9); g.fill(); g.fillStyle = rg(x - r * .3, y - r * .3, 4, r, ['#ffffff', '#ece8dc', '#c8c0b0']); ell(x, y, r, r * .9); g.fill();
  for (let i = 0; i < 260; i++) { const a = hash(i * 1.3) * TAU, d = Math.sqrt(hash(i * 2.7)) * r * .95; g.save(); g.translate(x + Math.cos(a) * d, y + Math.sin(a) * d * .9); g.rotate(hash(i * 4.1) * TAU); g.fillStyle = hash(i * 5.5) > .5 ? '#ffffff' : '#d8d2c4'; ell(0, 0, 9, 3.6); g.fill(); g.strokeStyle = 'rgba(120,110,90,.35)'; g.lineWidth = 1; g.stroke(); g.restore(); } }
function tuyo(x, y, rot, s, seed) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  const B = new Path2D(); B.moveTo(-170, 0); B.bezierCurveTo(-120, -46, 60, -44, 140, -10); B.lineTo(200, -40); B.lineTo(186, 0); B.lineTo(200, 40); B.lineTo(140, 10); B.bezierCurveTo(60, 44, -120, 46, -170, 0);
  g.fillStyle = 'rgba(0,0,0,.35)'; g.save(); g.translate(6, 10); g.fill(B); g.restore();
  g.fillStyle = lg(0, -44, 0, 44, ['#5a4a32', '#b8a078', '#8a6e48', '#4a3820']); g.fill(B); g.save(); g.clip(B);
  for (let i = 0; i < 70; i++) { const sx = -150 + (i % 14) * 20, sy = -30 + Math.floor(i / 14) * 15; g.strokeStyle = 'rgba(40,28,14,.4)'; g.lineWidth = 1.2; g.beginPath(); g.arc(sx, sy, 9, -.8, .8); g.stroke(); }      // scales
  g.fillStyle = 'rgba(255,240,200,.35)'; ell(-20, -18, 110, 8); g.fill(); g.fillStyle = 'rgba(30,18,6,.5)'; ell(-10, 22, 120, 10); g.fill(); line([[-100, 2], [120, 0]], 2, 'rgba(40,28,14,.5)');
  g.fillStyle = 'rgba(70,30,10,.5)'; for (let i = 0; i < 6; i++) { ell(-80 + hash(i + seed) * 180, -20 + hash(i * 3 + seed) * 40, 10, 5); g.fill(); } g.restore();   // charred spots
  g.strokeStyle = '#2a1c0c'; g.lineWidth = 2.5; g.stroke(B); circ(-138, -8, 10, '#e8e0c8'); circ(-138, -8, 5, '#0a0806'); circ(-140, -10, 1.6, '#fff'); g.beginPath(); g.arc(-120, 0, 30, -1.2, 1.2); g.strokeStyle = 'rgba(40,28,14,.6)'; g.stroke();
  g.restore(); }
function dish(x, y, r, fill, o = {}) { g.fillStyle = 'rgba(0,0,0,.4)'; ell(x + 10, y + 14, r, r * .85); g.fill(); ell(x, y, r, r * .85); g.fillStyle = lg(x - r, y - r, x + r, y + r, ['#ffffff', '#d8dce0', '#a8acb0']); g.fill(); g.strokeStyle = '#3a3e44'; g.lineWidth = 2.5; g.stroke();
  ell(x, y, r * .78, r * .66); g.fillStyle = fill; g.fill(); g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 2; g.stroke(); if (o.bits) o.bits(); g.fillStyle = 'rgba(255,255,255,.3)'; ell(x - r * .35, y - r * .3, r * .25, r * .08, -.5); g.fill(); }
function noodleCup(x, y, r, t) { g.fillStyle = 'rgba(0,0,0,.4)'; ell(x + 12, y + 16, r, r * .85); g.fill(); ell(x, y, r, r * .85); g.fillStyle = lg(x - r, 0, x + r, 0, ['#c8281e', '#f04a3a', '#a01a14']); g.fill(); g.strokeStyle = '#3a0804'; g.lineWidth = 3; g.stroke();
  ell(x, y, r * .86, r * .72); g.fillStyle = '#c88a3a'; g.fill(); g.save(); ell(x, y, r * .86, r * .72); g.clip();
  for (let i = 0; i < 46; i++) { const yy = y - r * .7 + i * r * .032, ph = hash(i) * 6; g.strokeStyle = i % 2 ? '#f0d08a' : '#d8b068'; g.lineWidth = 5; g.beginPath(); for (let s = 0; s <= 30; s++) { const xx = x - r + s * r / 15; s ? g.lineTo(xx, yy + Math.sin(s * 1.1 + ph) * 6) : g.moveTo(xx, yy); } g.stroke(); }
  for (let i = 0; i < 10; i++) { circ(x + (hash(i) - .5) * r * 1.2, y + (hash(i * 3) - .5) * r, 8, '#3a8a3a'); circ(x + (hash(i * 5) - .5) * r * 1.2, y + (hash(i * 7) - .5) * r, 6, '#e8501a'); } g.restore(); }
// the hidden salt: glints that light up over each dish, one after another, from k = 0..1
function saltGlints(pts, t, k) { if (k <= 0) return; g.save(); g.globalCompositeOperation = 'screen'; pts.forEach(([x, y, r], j) => { const a = clamp(k * pts.length - j); if (a <= 0) return;
    for (let i = 0; i < 16; i++) { const px = x + (hash(i * 3.3 + j) - .5) * r * 1.6, py = y + (hash(i * 5.7 + j) - .5) * r * 1.2, tw = a * (.5 + .5 * Math.sin(t * 5 + i * 2.1 + j)); line([[px - 12, py], [px + 12, py]], 2, `rgba(255,255,255,${tw})`); line([[px, py - 12], [px, py + 12]], 2, `rgba(255,255,255,${tw})`); circ(px, py, 3, `rgba(255,255,255,${tw})`); } }); g.restore(); }
function breakfast(t, o = {}) { tableTop(-400, 7);
  // the enamel plate: white with the blue rim
  g.fillStyle = 'rgba(0,0,0,.45)'; ell(560, 1000, 440, 400); g.fill(); ell(540, 980, 430, 390); g.fillStyle = '#e8eef4'; g.fill(); g.strokeStyle = '#1a4a8a'; g.lineWidth = 16; g.stroke(); ell(540, 980, 330, 296); g.fillStyle = lg(0, 680, 0, 1280, ['#f4f8fc', '#d8e0e8']); g.fill(); g.strokeStyle = 'rgba(0,0,0,.12)'; g.lineWidth = 3; g.stroke();
  for (let i = 0; i < 4; i++) { g.fillStyle = 'rgba(20,20,30,.55)'; ell(260 + hash(i) * 540, 640 + hash(i * 3) * 30, 10, 4); g.fill(); }   // enamel chips on the rim
  rice(440, 1000, 200); tuyo(650, 860, -.35, 1.0, 1); tuyo(690, 990, -.15, 1.02, 2); tuyo(660, 1120, .1, .96, 3);
  dish(870, 520, 120, '#8a4a5a', { bits: () => { for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(${hash(i) > .5 ? '200,120,130' : '90,40,50'},.7)`; ell(870 + (hash(i * 3) - .5) * 160, 520 + (hash(i * 5) - .5) * 120, 8, 5); g.fill(); } } });         // bagoong
  dish(230, 520, 110, 'rgba(200,170,110,.7)', { bits: () => { for (let i = 0; i < 12; i++) { g.fillStyle = hash(i) > .5 ? '#f0e8f0' : '#d82a1a'; ell(230 + (hash(i * 3) - .5) * 130, 520 + (hash(i * 5) - .5) * 100, 9, 6, hash(i)); g.fill(); } } });   // sawsawan: vinegar, onion, sili
  noodleCup(250, 1480, 190, t);
  // a spoon and fork beside the plate
  rr(1000, 760, 30, 500, 15); fs(lg(1000, 0, 1030, 0, ['#8a9098', '#f4f6f8', '#6a7078']), 2, '#1a1e24'); ell(1015, 720, 46, 70); fs(lg(970, 0, 1060, 0, ['#8a9098', '#f4f6f8', '#6a7078']), 2, '#1a1e24');
  saltGlints([[650, 990, 200], [870, 520, 100], [250, 1480, 150], [230, 520, 90]], t, o.glint || 0);
  L(420, 600, 900, '255,214,160', 1, .2); L(600, 1200, 800, null, .7); }

// ---- the stroke signs: three cards, each an icon, sliding in one by one ----
function signCard(x, y, k, kind, label) { if (k <= 0) return; reset(); g.save(); g.translate(x + (1 - eo(k)) * 300, y); g.globalAlpha = clamp(k * 2); glass(-440, -110, 880, 220, 26, '#ff4a5a', 4, '#ff4a5a');
  g.translate(-330, 0); g.strokeStyle = '#ffffff'; g.lineWidth = 9; g.lineCap = 'round'; g.lineJoin = 'round';
  if (kind === 'face') { g.beginPath(); g.arc(0, 0, 70, 0, TAU); g.stroke(); circ(-24, -18, 8, '#fff'); circ(24, -14, 8, '#fff'); g.beginPath(); g.moveTo(-34, 30); g.quadraticCurveTo(0, 34, 34, 18); g.lineTo(40, 34); g.stroke(); }
  if (kind === 'arm') { g.beginPath(); g.moveTo(-60, -60); g.lineTo(10, -20); g.lineTo(10, 60); g.stroke(); g.beginPath(); g.moveTo(-10, 40); g.lineTo(10, 64); g.lineTo(30, 40); g.stroke(); circ(-60, -60, 14, '#fff'); }
  if (kind === 'speech') { rr(-70, -56, 140, 92, 20); g.stroke(); g.beginPath(); g.moveTo(-30, 36); g.lineTo(-44, 64); g.lineTo(0, 36); g.stroke(); g.lineWidth = 6; g.beginPath(); for (let i = 0; i <= 20; i++) { const xx = -44 + i * 4.4, yy = -10 + Math.sin(i * 1.3) * 12; i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); }
  g.translate(330, 0); text(label, 60, 12, 72, '#ffffff', 'Anton'); g.restore(); }

// ---- the CTA table: a mug of barako, steam rising, the plate of tuyo beside it ----
function coffeeMug(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = 'rgba(0,0,0,.45)'; ell(20, 230, 220, 40); g.fill();
  g.strokeStyle = '#1a1a1a'; g.lineWidth = 46; g.beginPath(); g.arc(200, 60, 90, -1.2, 1.2); g.stroke(); g.strokeStyle = '#e8e4dc'; g.lineWidth = 34; g.stroke();
  rr(-200, -120, 400, 340, 30); g.fillStyle = lg(-200, 0, 200, 0, ['#9a968e', '#f8f4ec', '#e8e4dc', '#8a867e']); g.fill(); g.strokeStyle = '#1a1a1a'; g.lineWidth = 3; g.stroke();
  g.save(); rr(-200, -120, 400, 340, 30); g.clip(); grain(-200, -120, 400, 340, 120, 'rgba(120,110,100,A)', 1, 3); g.restore();
  ell(0, -120, 200, 44); g.fillStyle = '#e8e4dc'; g.fill(); g.stroke(); ell(0, -116, 180, 36); g.fillStyle = rg(-40, -124, 4, 180, ['#6a3a1a', '#2a1206', '#140804']); g.fill(); g.fillStyle = 'rgba(255,220,170,.35)'; ell(-50, -124, 60, 8); g.fill();
  g.restore();
  // steam: three wisps rising, drifting, fading
  g.save(); g.globalCompositeOperation = 'screen'; for (let k = 0; k < 3; k++) { g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 22 - k * 4; g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= 30; i++) { const u = i / 30, yy = y - 130 * s - u * 520, xx = x + (k - 1) * 50 * s + Math.sin(u * 6 + t * 1.6 + k * 2) * 40 * u; i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); } g.restore(); }
