// ================= charger, part 1: the bedroom at night. The pillow, the phone charging on it, the cable to the wall; the sleeper from behind; the flare; the morning after. =================

// the bedroom, painted once: a wall with a curtained window (street light behind), a wooden headboard, the bed with its sheet, a nightstand
const BEDC = paint(mk(1500, 2300), (w, h) => { g.save(); g.translate(210, 200);
  g.fillStyle = lg(-210, 0, 1290, 0, ['#2a2e3a', '#3a3e4c', '#323646', '#22262e']); g.fillRect(-210, -200, 1500, 1500); stains(-210, -200, 1500, 900, 24, 111); speckle(-210, -200, 1500, 1500, 113);
  // the window: frame, the curtain folds, the street light coming through the gap
  rr(640, 60, 560, 620, 6); fs('#141820', 8, '#0a0c10'); g.fillStyle = lg(860, 0, 980, 0, ['rgba(255,190,110,0)', 'rgba(255,190,110,.55)', 'rgba(255,190,110,0)']); g.fillRect(860, 70, 120, 600);
  for (const [x0, x1] of [[600, 900], [940, 1240]]) { for (let i = 0; i < 12; i++) { const x = x0 + i * (x1 - x0) / 12; g.fillStyle = i % 2 ? '#3a2a44' : '#2a1e34'; g.fillRect(x, 20, (x1 - x0) / 12 + 1, 700); } g.fillStyle = lg(x0, 0, x1, 0, ['rgba(0,0,0,.4)', 'rgba(0,0,0,0)', 'rgba(0,0,0,.4)']); g.fillRect(x0, 20, x1 - x0, 700); }
  line([[580, 20], [1260, 20]], 10, '#8a8e94');
  // headboard
  woodPiece(-160, 520, 900, 420, 0, 117); g.strokeStyle = '#0c0604'; g.lineWidth = 4; g.strokeRect(-160, 520, 900, 420); for (let i = 0; i < 5; i++) { rr(-120 + i * 170, 570, 140, 300, 10); g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = 4; g.stroke(); }
  // the bed: mattress, the fitted sheet, the floor
  g.fillStyle = lg(0, 940, 0, 1300, ['#c8c4d4', '#9a96a8', '#6a6678']); g.fillRect(-200, 940, 1100, 360); g.fillStyle = '#1a1820'; g.fillRect(-210, 1300, 1500, 900);
  // the nightstand on the right with a lamp switched off and an alarm clock
  rr(940, 980, 300, 320, 8); fs(lg(940, 0, 1240, 0, ['#4a2a14', '#6a3e1e', '#3a2010']), 4, '#0c0604'); rr(960, 1100, 260, 70, 4); g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 3; g.stroke(); circ(1090, 1135, 9, '#c8962e');
  g.restore(); });
// the blanket over the bed: a patterned kumot in folds, the body's shape under it (a rise for the shoulder and hip)
function blanket(t, o = {}) { const br = Math.sin(t * 1.4) * 4 * (o.breathe === undefined ? 1 : o.breathe); const B = SP([[-200, 1180], [40, 1120 - br], [250, 1090 - br], [420, 1150], [600, 1110 - br * .6], [820, 1160], [940, 1190], [940, 1500], [-200, 1500]], 3);
  g.fillStyle = lg(0, 1080, 0, 1500, ['#7a3a4a', '#5a2a38', '#2a121c']); g.fill(B); g.save(); g.clip(B);
  for (let i = 0; i < 26; i++) { line([[-200 + i * 50, 1080], [-240 + i * 56, 1500]], 3, 'rgba(255,200,180,.12)'); } for (let i = 0; i < 10; i++) line([[-200, 1120 + i * 40], [940, 1140 + i * 40 + Math.sin(i) * 10]], 3, 'rgba(255,200,180,.1)');
  for (let i = 0; i < 7; i++) { g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 8; g.beginPath(); g.moveTo(-150 + i * 160, 1160); g.quadraticCurveTo(-110 + i * 160, 1300, -160 + i * 170, 1500); g.stroke(); } g.restore(); g.strokeStyle = '#0c0608'; g.lineWidth = 3; g.stroke(B); }
// the pillow: a soft rounded slab with a seam and folds
function pillow(x, y, s, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); const P = SP([[-300, -40], [-120, -80], [120, -78], [300, -40], [320, 30], [300, 90], [100, 110], [-120, 112], [-300, 90], [-320, 30]], 3);
  g.fillStyle = 'rgba(0,0,0,.4)'; g.save(); g.translate(14, 20); g.fill(P); g.restore(); g.fillStyle = lg(0, -80, 0, 112, ['#f0ece4', '#d8d4cc', '#a8a49c']); g.fill(P); g.save(); g.clip(P);
  for (let i = 0; i < 6; i++) inkLine([[-260 + i * 100, -60], [-240 + i * 100, 20], [-270 + i * 104, 100]], 2, 'rgba(90,86,80,.35)'); g.fillStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.ellipse(-80, -30, 160, 30, 0, 0, TAU); g.fill();
  if (o.scorch) { const k = o.scorch; g.fillStyle = rg(o.sx || 120, o.sy || 10, 4, 190 * k, ['rgba(10,6,4,.95)', 'rgba(40,20,10,.85)', 'rgba(120,70,30,.5)', 'rgba(160,110,60,0)']); g.fillRect(-320, -90, 640, 210); for (let i = 0; i < 18; i++) { const a = hash(i * 3.3) * TAU, r = 120 * k * (.8 + .4 * hash(i)); circ((o.sx || 120) + Math.cos(a) * r, (o.sy || 10) + Math.sin(a) * r * .5, 4 + 6 * hash(i * 2), 'rgba(255,140,60,.5)'); } }
  g.restore(); g.strokeStyle = '#4a4640'; g.lineWidth = 3; g.stroke(P); g.restore(); }
// the phone lying face up: case, screen (music player), the cable going off to the wall; heat shimmer above it; o.flare 0..1 bursts into flame
function pillowPhone(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || -.25); g.scale(s, s * .62);
  if (!o.burnt) { g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.roundRect(-70, -128, 152, 268, 26); g.fill(); }
  g.beginPath(); g.roundRect(-76, -140, 152, 280, 26); g.fillStyle = o.burnt ? '#0a0806' : '#1a1a20'; g.fill(); g.strokeStyle = '#05050a'; g.lineWidth = 3; g.stroke();
  if (!o.burnt) { g.beginPath(); g.roundRect(-66, -130, 132, 260, 18); g.fillStyle = lg(0, -130, 0, 130, ['#2a1a4a', '#5a2a6a', '#1a1a3a']); g.fill(); rr(-40, -100, 80, 80, 8); g.fillStyle = lg(-40, -100, 40, -20, ['#e86a4a', '#8a2a6a']); g.fill();
    for (let i = 0; i < 14; i++) { const hh = 6 + 26 * Math.abs(Math.sin(t * 6 + i * .9)); g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(-52 + i * 7.6, 20 - hh / 2, 4, hh); } g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(-50, 60, 100, 4); g.fillStyle = '#ff6a4a'; g.fillRect(-50, 60, 100 * ((t * .02) % 1), 4);
    g.fillStyle = '#fff'; g.font = '14px Anton'; g.textAlign = 'right'; g.fillText((o.batt || 100) + '%', 58, -112); g.fillStyle = '#4ae07a'; g.fillRect(-58, -120, 10, 12); }
  else { g.fillStyle = 'rgba(60,30,10,.6)'; g.beginPath(); g.moveTo(-60, -40); g.lineTo(20, -120); g.lineTo(60, 40); g.lineTo(-10, 120); g.closePath(); g.fill(); for (let i = 0; i < 6; i++) inkLine([[-50 + i * 20, -100], [-40 + i * 18, 0], [-50 + i * 22, 110]], 2, 'rgba(255,120,40,.35)'); }
  g.restore();
  // the cable from the bottom of the phone, across the pillow, to the wall outlet off to the left
  if (o.cable !== false) { g.strokeStyle = '#e8e8ec'; g.lineWidth = 7 * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 30 * s, y + 70 * s * .62); g.bezierCurveTo(x - 160 * s, y + 160 * s, x - 400 * s, y + 40 * s, x - 700 * s, y - 120 * s); g.stroke(); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 2; g.stroke(); }
  // heat shimmer: wavy transparent strokes rising
  if (o.heat) { g.save(); g.globalCompositeOperation = 'screen'; for (let i = 0; i < 6; i++) { g.strokeStyle = `rgba(255,140,60,${.12 * o.heat})`; g.lineWidth = 10; g.beginPath(); for (let k = 0; k <= 20; k++) { const u = k / 20, yy = y - u * 260, xx = x - 60 + i * 24 + Math.sin(u * 8 + t * 5 + i) * 12; k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); } g.restore(); L(x, y, 300 * o.heat, '255,110,40', .8 * o.heat, .3); }
  // the flare: an orange burst, sparks thrown out ballistically, then smoke
  if (o.flare) { const u = o.flare; g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = rg(x, y, 10, 420 * Math.min(1, u * 3), ['rgba(255,240,200,1)', 'rgba(255,150,40,.8)', 'rgba(255,60,20,.3)', 'rgba(0,0,0,0)']); g.fillRect(x - 500, y - 500, 1000, 1000);
      for (let i = 0; i < 40; i++) { const a = -Math.PI * hash(i * 3.3) - .1, v = 400 + 900 * hash(i * 5.7), tt = u * 1.2, sx = x + Math.cos(a) * v * tt, sy = y + Math.sin(a) * v * tt + .5 * 2400 * tt * tt; circ(sx, sy, 3 + 3 * hash(i), `rgba(255,${180 + 60 * hash(i * 2) | 0},80,${Math.max(0, 1 - u * 1.4)})`); } g.restore();
    for (let i = 0; i < 10; i++) { const r = 80 + 200 * u + 40 * hash(i); g.fillStyle = `rgba(40,36,34,${.4 * Math.min(1, u * 2)})`; g.beginPath(); g.arc(x + (hash(i) - .5) * 200, y - 200 * u - 160 * hash(i * 3), r, 0, TAU); g.fill(); }
    L(x, y, 1200 * Math.min(1, u * 2), '255,140,40', 1.4 * Math.max(0, 1 - u * .6), .5); } }
// the sleeper, from behind: the back of her head on the pillow, hair spread, an earbud wire, the shoulder under the blanket
function sleeper(x, y, s, t, o = {}) { const br = Math.sin(t * 1.4) * .01; g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-.12); g.lineJoin = 'round';
  const HD = SP([[0, -120], [80, -110], [118, -60], [120, 10], [96, 70], [40, 100], [-40, 100], [-96, 70], [-120, 10], [-118, -60], [-80, -110]], 3); g.fillStyle = '#0c0a0c'; g.fill(HD);
  g.save(); g.clip(HD); for (let i = 0; i < 70; i++) { const y0 = -120 + i * 3.2, w_ = Math.sqrt(Math.max(0, 1 - ((y0 + 10) / 115) ** 2)) * 120; g.strokeStyle = hash(i * 3.1) > .82 ? 'rgba(130,104,120,.3)' : 'rgba(0,0,0,.45)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-w_, y0); g.bezierCurveTo(-w_ * .3, y0 - 14, w_ * .3, y0 + 10, w_ + 30, y0 + 20); g.stroke(); } g.restore(); g.strokeStyle = '#05050a'; g.lineWidth = 3; g.stroke(HD);
  // hair fanned out on the pillow
  for (let i = 0; i < 30; i++) { const a = -.4 + i * .05; g.strokeStyle = i % 5 ? 'rgba(10,8,10,.85)' : 'rgba(90,70,80,.6)'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(Math.cos(a) * 100, Math.sin(a) * 60 - 20); g.quadraticCurveTo(Math.cos(a) * 180, Math.sin(a) * 120 - 40 + Math.sin(i) * 10, Math.cos(a) * 240, Math.sin(a) * 150 - 50); g.stroke(); }
  // the earbud wire from the ear to the phone
  g.strokeStyle = '#f0f0f4'; g.lineWidth = 4; g.beginPath(); g.moveTo(108, 0); g.bezierCurveTo(170, 60, 200, 30, o.toX || 260, o.toY || 20); g.stroke(); circ(110, 0, 10, '#f8f8fc'); circ(110, 0, 10, '#2a2a2e', 2);
  g.restore();
  // shoulder rising under the blanket
  const SHD = SP([[x - 260 * s, y + 80 * s], [x - 80 * s, y - 10 * s - br * 400], [x + 160 * s, y + 20 * s], [x + 320 * s, y + 120 * s], [x - 260 * s, y + 200 * s]], 3); g.fillStyle = lg(0, y - 20 * s, 0, y + 200 * s, ['#7a3a4a', '#4a2030']); g.fill(SHD); g.strokeStyle = '#0c0608'; g.lineWidth = 3; g.stroke(SHD); }
// the whole bed shot
function cgBedroom(t, o = {}) { g.fillStyle = '#0c0c10'; g.fillRect(-400, -400, 1900, 2800); g.drawImage(BEDC, -210, -200);
  // the wall outlet left of the headboard
  rr(-170, 840, 90, 130, 8); fs('#e8e4d8', 2, '#3a3a36'); for (const dy of [880, 930]) { g.fillStyle = '#1a1a1a'; g.fillRect(-140, dy, 8, 18); g.fillRect(-118, dy, 8, 18); }
  blanket(t, { breathe: o.sleeper ? 1 : 0 }); pillow(380, 1010, 1.05, { scorch: o.scorch, sx: 140, sy: 0 });
  if (o.sleeper) sleeper(300, 1000, .95, t, { toX: 160, toY: 20 });
  if (o.phone !== false) pillowPhone(560, 1000, 1.0, t, { heat: o.heat || 0, flare: o.flare || 0, burnt: o.burnt, batt: o.batt });
  L(920, 300, 900, '255,190,110', .7, .12); if (!o.morning) L(560, 1000, 520, '170,120,255', .9, .25); }
