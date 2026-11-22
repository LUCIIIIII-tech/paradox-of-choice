// ================= ANG DILIM NG BARKONG PANGISDA. Objects one at a time =================

// ---- object 1: the deck of a distant-water longliner at night, seen along the rail, the black sea beyond ----
const DK = { ox: 500, oy: 500, w: 2100, h: 3000, rail: 1130, deck: 1260, sea: 780 };
const DECKTEX = paint(mk(DK.w, DK.h), (w, h) => { g.translate(DK.ox, DK.oy); const { rail, deck, sea } = DK;
  // night sky and a low cloud deck
  g.fillStyle = lg(0, -500, 0, sea, ['#05070e', '#0c1220', '#16202e']); g.fillRect(-500, -500, 2100, sea + 500); for (let i = 0; i < 40; i++) circ(-500 + hash(i * 2.3) * 2100, -500 + hash(i * 4.7) * 900, 1.3, 'rgba(220,230,255,.45)');
  for (let k = 0; k < 7; k++) { ell(-300 + k * 340, 200 + hash(k) * 300, 320, 60); g.fillStyle = 'rgba(40,50,70,.35)'; g.fill(); }
  // the sea: black swell with long highlights
  g.fillStyle = lg(0, sea, 0, rail + 200, ['#0e1622', '#0a1018', '#06090e']); g.fillRect(-500, sea, 2100, rail + 300 - sea);
  for (let r = 0; r < 34; r++) { const y = sea + Math.pow(r / 34, 1.6) * (rail - sea + 120); for (let k = 0; k < 9; k++) { const x = -500 + hash(r * 9 + k) * 2100, l = 40 + 160 * (y - sea) / 500; curve([x - l, y], [x, y - 4 - 6 * (y - sea) / 500], [x + l, y], 1.5 + 2.5 * (y - sea) / 500, `rgba(150,170,200,${.08 + .12 * hash(r + k)})`); } }
  // bulwark: rusted steel plate below the rail, with drain ports and rust tears
  g.fillStyle = lg(0, rail, 0, deck, ['#3a4048', '#2a2e34', '#1a1c20']); g.fillRect(-500, rail, 2100, deck - rail);
  for (let x = -500; x < 1600; x += 260) { line([[x, rail], [x, deck]], 4, 'rgba(10,12,14,.8)'); for (let k = 0; k < 4; k++) { const rx = x + 30 + hash(x + k) * 200; g.fillStyle = lg(0, rail, 0, deck, ['rgba(140,70,30,.5)', 'rgba(140,70,30,0)']); g.fillRect(rx, rail + 10, 4 + 6 * hash(k + x), (deck - rail) * (.4 + .6 * hash(k * 3 + x))); } }
  for (let x = -460; x < 1600; x += 200) { rr(x, deck - 50, 70, 34, 10); fs('#0a0c10', 2, '#000'); } for (let x = -500; x < 1600; x += 36) circ(x, rail + 16, 3, 'rgba(200,210,220,.25)');
  // the rail: pipe top rail, posts, a lower bar
  rr(-500, rail - 14, 2100, 22, 10); fs(lg(0, rail - 14, 0, rail + 8, ['#c8ccd0', '#7a8088', '#3a3e44']), 3, INKC); for (let x = -480; x < 1600; x += 130) { rr(x, rail - 150, 16, 150, 6); fs(lg(x, 0, x + 16, 0, ['#9aa0a8', '#4a4e56']), 3, INKC); } rr(-500, rail - 160, 2100, 16, 8); fs(lg(0, rail - 160, 0, rail - 144, ['#d8dce0', '#6a7078']), 3, INKC); rr(-500, rail - 82, 2100, 10, 5); fs('#7a8088', 2, INKC);
  // deck: wet steel plates, rivets, a long reflection of the floodlight
  g.fillStyle = lg(0, deck, 0, 2500, ['#2a2e32', '#1a1c20', '#0e1012']); g.fillRect(-500, deck, 2100, 2500 - deck); for (let r = 0; r < 12; r++) { const y = deck + Math.pow(r / 12, 1.5) * 1200; line([[-500, y], [1600, y]], 2, 'rgba(0,0,0,.6)'); for (let x = -500; x < 1600; x += 160 + r * 20) circ(x, y + 8, 2.5, 'rgba(200,200,210,.2)'); }
  for (let i = 0; i < 60; i++) { const x = -400 + hash(i * 3.3) * 2000, y = deck + 40 + hash(i * 5.1) * 900; ell(x, y, 30 + 80 * hash(i), 5 + 6 * hash(i * 2)); g.fillStyle = 'rgba(160,190,220,.08)'; g.fill(); }
  // gear on deck: blue fish crates, coiled line, orange buoys
  for (let k = 0; k < 3; k++) { const cx = 1020 + k * 60, cy = 1560 - k * 90; rr(cx, cy - 90, 220, 90, 6); fs(lg(0, cy - 90, 0, cy, ['#2a6ab8', '#1a4a88']), 4, INKC); for (let s = 0; s < 6; s++) line([[cx + 20 + s * 34, cy - 80], [cx + 20 + s * 34, cy - 10]], 3, 'rgba(0,0,0,.35)'); }
  g.save(); g.translate(-120, 1600); for (let k = 0; k < 9; k++) { ell(0, 0, 160 - k * 12, 46 - k * 3.5); g.strokeStyle = k % 2 ? '#c8b070' : '#a89050'; g.lineWidth = 9; g.stroke(); ell(0, 0, 160 - k * 12, 46 - k * 3.5); g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = 2; g.stroke(); } g.restore();
  for (const [bx, by, br] of [[780, 1340, 46], [860, 1360, 40], [1450, 1300, 50]]) { circ(bx, by, br, '#e86a20'); circ(bx, by, br, INKC, 4); circ(bx - br * .35, by - br * .35, br * .25, 'rgba(255,230,200,.5)'); line([[bx, by - br], [bx, by - br - 20]], 4, INKC); }
  // the mast and the floodlight housing on the left
  rr(40, -500, 60, rail + 600, 6); fs(lg(40, 0, 100, 0, ['#8a9098', '#3a3e44']), 4, INKC); for (let y = -400; y < rail; y += 120) line([[40, y], [100, y + 40]], 3, 'rgba(0,0,0,.4)'); for (const [tx, ty] of [[70, -300], [1600, 300]]) line([[70, -300], [tx === 70 ? 1600 : tx, ty]], 3, 'rgba(160,170,180,.5)');
  rr(60, 120, 200, 90, 14); fs(lg(0, 120, 0, 210, ['#3a3e44', '#1a1c20']), 4, INKC); ell(160, 210, 90, 22); fs('#fffbe8', 3, INKC);
});
function deckSet(t) { g.drawImage(DECKTEX, -DK.ox, -DK.oy); }
function rainFall(t, a = 1) { g.save(); g.strokeStyle = `rgba(190,210,235,${.35 * a})`; g.lineWidth = 2; g.lineCap = 'round'; for (let i = 0; i < 160; i++) { const x = -500 + hash(i * 3.3) * 2200, y = ((hash(i * 7.1) * 2600 + t * 1800) % 2600) - 500; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 14, y + 46); g.stroke(); } g.restore(); }
function floodCone(t, a = 1) { g.save(); g.globalCompositeOperation = 'screen'; g.filter = 'blur(20px)'; const f = .92 + .08 * Math.sin(t * 13); g.beginPath(); g.moveTo(80, 220); g.lineTo(250, 220); g.lineTo(1000, 1700); g.lineTo(-200, 1700); g.closePath(); g.fillStyle = lg(0, 220, 0, 1700, [`rgba(235,240,255,${.28 * a * f})`, 'rgba(235,240,255,0)']); g.fill(); g.restore(); L(160, 260, 1400, '230,236,255', a, .25); L(520, 1250, 700, '230,236,255', .8 * a, .05); }
// a crewman in a rain jacket, silhouette with a rim of floodlight; pose 0 standing, 1 bent pushing
function crewman(x, y, h, t, pose = 0, o = {}) { g.save(); g.translate(x, y); g.scale(o.dir || 1, 1); const lean = pose * .32, C_ = '#0c0e12';
  // legs in waders, braced
  g.fillStyle = C_; for (const [sx, ex] of [[-.07, -.13], [.06, .14]]) { g.beginPath(); g.moveTo(sx * h - h * .05, -h * .46); g.lineTo(sx * h + h * .05, -h * .46); g.lineTo(ex * h + h * .045, 0); g.lineTo(ex * h - h * .06, 0); g.closePath(); g.fill(); rr(ex * h - h * .07, -h * .03, h * .14, h * .04, 6); g.fill(); }
  g.save(); g.translate(0, -h * .46); g.rotate(lean);
  // raincoat: long, wide at the hem, hood up
  const J = new Path2D(); J.moveTo(-h * .16, h * .06); J.bezierCurveTo(-h * .2, -h * .2, -h * .16, -h * .38, -h * .1, -h * .44); J.lineTo(h * .1, -h * .44); J.bezierCurveTo(h * .16, -h * .38, h * .2, -h * .2, h * .16, h * .06); J.closePath(); g.fillStyle = C_; g.fill(J);
  const Hd = new Path2D(); Hd.ellipse(h * .01, -h * .52, h * .1, h * .11, 0, 0, TAU); g.fill(Hd); g.beginPath(); g.moveTo(-h * .11, -h * .5); g.quadraticCurveTo(-h * .02, -h * .7, h * .12, -h * .52); g.lineTo(h * .12, -h * .42); g.lineTo(-h * .12, -h * .42); g.closePath(); g.fill();
  // both arms reaching forward and up to the load
  const sh = [h * .06, -h * .38], hand = o.reach || [h * .36, -h * .5]; g.strokeStyle = C_; g.lineCap = 'round'; g.lineWidth = h * .075; for (const dy of [0, h * .05]) { g.beginPath(); g.moveTo(sh[0], sh[1] + dy); g.quadraticCurveTo((sh[0] + hand[0]) / 2, sh[1] + h * .08 + dy, hand[0], hand[1] + dy); g.stroke(); circ(hand[0], hand[1] + dy, h * .045, C_); }
  // floodlight rim on the back and hood, reflective strip
  g.strokeStyle = 'rgba(220,230,255,.6)'; g.lineWidth = 3.5; g.beginPath(); g.moveTo(-h * .16, h * .06); g.bezierCurveTo(-h * .2, -h * .2, -h * .16, -h * .38, -h * .1, -h * .44); g.stroke(); g.beginPath(); g.arc(h * .01, -h * .52, h * .1, Math.PI * .85, Math.PI * 1.55); g.stroke();
  g.fillStyle = 'rgba(230,210,80,.55)'; g.fillRect(-h * .17, -h * .12, h * .34, h * .03); g.restore(); g.restore(); }
// the orange body bag: heavy PVC, a zipper down the middle, carry straps, wet sheen
function bodyBag(x, y, w, rot, t) { const h = w * .3; g.save(); g.translate(x, y); g.rotate(rot); cshadow(0, h * .55, w * .5, h * .18, .5);
  const P = new Path2D(); P.moveTo(-w / 2, 0); P.bezierCurveTo(-w / 2, -h * .7, -w * .3, -h * .55, -w * .1, -h * .52); P.bezierCurveTo(w * .2, -h * .5, w * .45, -h * .62, w / 2, -h * .15); P.bezierCurveTo(w * .52, h * .4, w * .2, h * .5, 0, h * .48); P.bezierCurveTo(-w * .3, h * .5, -w * .52, h * .4, -w / 2, 0); P.closePath();
  g.fillStyle = lg(0, -h * .6, 0, h * .5, ['#ff9a3a', '#e8601a', '#a83a0a']); g.fill(P); g.save(); g.clip(P); for (let k = 0; k < 7; k++) curve([-w * .45 + k * w * .14, -h * .5], [-w * .4 + k * w * .14, 0], [-w * .45 + k * w * .14, h * .5], 3, 'rgba(90,30,0,.25)');
  g.globalCompositeOperation = 'screen'; g.filter = 'blur(3px)'; curve([-w * .4, -h * .3], [0, -h * .45], [w * .4, -h * .25], 10, 'rgba(255,240,210,.45)'); g.restore();
  g.strokeStyle = '#2a1206'; g.lineWidth = 4; g.stroke(P); line([[-w * .42, -h * .08], [w * .42, -h * .1]], 5, '#3a2a1a'); for (let k = 0; k < 30; k++) line([[-w * .42 + k * w * .029, -h * .14], [-w * .42 + k * w * .029, -h * .04]], 2, 'rgba(60,50,40,.7)'); rr(w * .4, -h * .2, 22, 26, 4); fs('#c8c8d0', 2, INKC);
  for (const sx of [-.3, 0, .3]) { line([[w * sx, -h * .52], [w * sx, h * .48]], 9, '#1a1a1e'); } g.restore(); }
function splash(x, y, t0, t, s = 1) { const d = t - t0; if (d < 0 || d > 1.5) return; g.save(); for (let i = 0; i < 26; i++) { const vx = (hash(i * 3.1) - .5) * 600 * s, vy = -(300 + 700 * hash(i * 5.3)) * s, px = x + vx * d, py = y + vy * d + 1400 * d * d; if (py > y + 10) continue; ell(px, py, 8 * s, 14 * s, Math.atan2(vy + 2800 * d, vx)); g.fillStyle = `rgba(210,225,240,${.8 * (1 - d / 1.5)})`; g.fill(); }
  for (let r = 0; r < 3; r++) { const p = clamp(d * 1.2 - r * .15); if (p > 0) { g.strokeStyle = `rgba(220,235,250,${.7 * (1 - p)})`; g.lineWidth = 6 - p * 4; g.beginPath(); g.ellipse(x, y, (30 + p * 300) * s, (30 + p * 300) * s * .18, 0, 0, TAU); g.stroke(); } } g.restore(); }

// ---- object 2: under the surface: blue-black water, light shafts from the floodlight above, the bag sinking ----
function underwater(t, k, o = {}) { g.fillStyle = lg(0, -500, 0, 2400, ['#1e3a52', '#0e2234', '#050c14', '#020408']); g.fillRect(-500, -500, 2100, 3000);
  g.save(); g.globalCompositeOperation = 'screen'; g.filter = 'blur(16px)'; for (let i = 0; i < 7; i++) { const x = 100 + i * 140 + Math.sin(t * .5 + i) * 30; g.beginPath(); g.moveTo(x, -200); g.lineTo(x + 60, -200); g.lineTo(x + 260, 1900); g.lineTo(x + 120, 1900); g.closePath(); g.fillStyle = `rgba(160,200,230,${.1 + .05 * Math.sin(t * 1.3 + i)})`; g.fill(); } g.restore();
  g.save(); g.globalAlpha = .5; for (let r = 0; r < 4; r++) { const y = 80 + r * 20; g.beginPath(); for (let x = -500; x <= 1600; x += 30) g.lineTo(x, y + Math.sin(x * .02 + t * 2 + r) * 8); g.strokeStyle = 'rgba(200,230,255,.35)'; g.lineWidth = 3; g.stroke(); } g.restore();
  for (let i = 0; i < 50; i++) { const p = (hash(i * 3.3) + t * .05 * (1 + hash(i))) % 1; circ(hash(i * 7.1) * 1080, lerp(1900, -100, p), 1 + 2 * hash(i), `rgba(200,220,240,${.3 * Math.sin(p * Math.PI)})`); }
  const by = lerp(220, 1500, ss(k)), rot = -.15 + k * .5; g.save(); g.globalAlpha = 1 - .5 * ss(clamp((k - .6) / .4)); bodyBag(540 + Math.sin(t * .9) * 20, by, 460, rot, t); g.restore();
  for (let i = 0; i < 14; i++) { const p = ((t * .7 + hash(i * 5)) % 1); circ(540 + (hash(i * 9) - .5) * 160 + Math.sin(t * 3 + i) * 10, by - 80 - p * 700, 4 + 8 * hash(i), `rgba(220,240,255,${.6 * (1 - p)})`, 2); }
  L(540, 200, 900, '160,200,240', .9, .12); L(540, by, 380, '255,150,80', .5, .05); }
// ---- object 3: one lit boat alone on a black ocean, seen from high above ----
function aerialSea(t, o = {}) { g.fillStyle = rg(540, 960, 50, 1400, ['#0c1622', '#060b12', '#020406']); g.fillRect(-500, -500, 2100, 3000);
  for (let i = 0; i < 220; i++) { const x = -500 + hash(i * 2.1) * 2100, y = -500 + hash(i * 3.7) * 3000; curve([x - 30, y], [x, y - 5], [x + 30, y], 2, `rgba(140,160,190,${.06 + .06 * Math.sin(t + i)})`); }
  const bx = 540, by = 960, s = o.s || 1; g.save(); g.translate(bx, by); g.rotate(-.5); g.scale(s, s);
  g.save(); g.globalAlpha = .5; for (let k = 0; k < 10; k++) { const d = 180 + k * 70; curve([-30, d], [-60 - k * 22, d + 60], [-90 - k * 30, d + 130], 3, `rgba(200,220,240,${.4 - k * .035})`); curve([30, d], [60 + k * 22, d + 60], [90 + k * 30, d + 130], 3, `rgba(200,220,240,${.4 - k * .035})`); } g.restore();
  const HB = new Path2D(); HB.moveTo(0, -200); HB.quadraticCurveTo(60, -120, 62, 0); HB.lineTo(56, 190); HB.lineTo(-56, 190); HB.lineTo(-62, 0); HB.quadraticCurveTo(-60, -120, 0, -200); HB.closePath(); g.fillStyle = '#2a3038'; g.fill(HB); g.strokeStyle = '#c8ccd0'; g.lineWidth = 3; g.stroke(HB);
  rr(-40, -40, 80, 90, 8); fs('#e8e8e8', 2, INKC); rr(-46, 70, 92, 100, 4); fs('#3a4048', 2, INKC); for (let k = 0; k < 4; k++) circ(-30 + k * 20, 120, 6, '#e86a20'); g.restore();
  glow(bx, by, 260 * s, '230,236,255', .55); L(bx, by, 420 * s, '230,236,255', 1, .2); }
// ---- object 4: a crew bunk: a thin mattress in a steel box, a family photo and a small Philippine flag taped up ----
function bunk(t, o = {}) { g.fillStyle = lg(0, 0, 0, 1920, ['#2a2e34', '#16181c']); g.fillRect(-500, -500, 2100, 3000); for (let y = -400; y < 2400; y += 220) line([[-500, y], [1600, y]], 3, 'rgba(0,0,0,.5)'); for (let x = -400; x < 1600; x += 300) for (let y = -380; y < 2400; y += 110) circ(x, y, 3, 'rgba(200,200,210,.15)');
  // porthole with black sea
  circ(860, 420, 120, '#4a5058'); circ(860, 420, 120, INKC, 5); circ(860, 420, 96, '#05080c'); circ(860, 420, 96, '#8a9098', 6); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; circ(860 + Math.cos(a) * 108, 420 + Math.sin(a) * 108, 6, '#2a2e34'); } curve([800, 380], [850, 350], [900, 370], 3, 'rgba(255,255,255,.2)');
  // two stacked bunks
  for (const [y0, lit] of [[700, 1], [1260, 0]]) { rr(60, y0, 900, 380, 6); fs(lg(0, y0, 0, y0 + 380, ['#3a4048', '#22262c']), 5, INKC); rr(90, y0 + 230, 840, 120, 10); fs(lg(0, y0 + 230, 0, y0 + 350, ['#7a8a9a', '#4a5a6a']), 4, INKC); for (let k = 0; k < 6; k++) curve([110 + k * 140, y0 + 240], [140 + k * 140, y0 + 290], [110 + k * 140, y0 + 340], 2, 'rgba(0,0,0,.25)'); ell(220, y0 + 225, 100, 34); fs('#c8c0b0', 3, INKC);
    if (lit) { // photo and flag taped to the back wall of the top bunk
      g.save(); g.translate(560, y0 + 110); g.rotate(-.06); rr(-90, -70, 180, 140, 3); fs('#f4f0e6', 3, INKC); rr(-78, -58, 156, 100, 2); fs(lg(0, -58, 0, 42, ['#f0c080', '#c87a50']), 2, INKC); for (let i = 0; i < 4; i++) { circ(-50 + i * 34, 10 - (i % 2) * 14, 11, '#2a1a14'); rr(-60 + i * 34, 20 - (i % 2) * 14, 22, 30, 6); g.fillStyle = ['#3a5a9a', '#c84a5a', '#3a8a5a', '#e8b040'][i]; g.fill(); } g.fillStyle = 'rgba(240,240,230,.6)'; g.fillRect(-20, -80, 40, 18); g.restore();
      g.save(); g.translate(780, y0 + 110); g.rotate(.05); rr(-70, -44, 140, 88, 2); g.fillStyle = '#1a3a9a'; g.fill(); g.fillStyle = '#c81e2e'; g.fillRect(-70, 0, 140, 44); g.beginPath(); g.moveTo(-70, -44); g.lineTo(-10, 0); g.lineTo(-70, 44); g.closePath(); g.fillStyle = '#f4f4f0'; g.fill(); circ(-50, 0, 8, '#f0c020'); g.strokeStyle = INKC; g.lineWidth = 3; g.strokeRect(-70, -44, 140, 88); g.restore(); } }
  rr(980, 640, 30, 1100, 6); fs('#5a6068', 3, INKC); for (let k = 0; k < 6; k++) { rr(940, 760 + k * 170, 110, 18, 6); fs('#7a8088', 2, INKC); }
  ell(540, 560, 60, 20); fs('#f8f4e0', 2, INKC); L(540, 600, 700, '255,230,180', .9, .2); }
