// ================= bangungot documentary: bright, clean props in the DARK PSYCHE ink style =================
const SUN = '255,226,170', COOL = '170,200,255';

// ---- the bedroom floor seen from above: narra planks, a rug, slippers, morning sun through the jalousie ----
const FLOORTEX = paint(mk(1600, 2400), (w, h) => {
  for (let i = 0; i < 16; i++) { const x = i * 100, c = ['#b07a48', '#a4703f', '#b8844f', '#9c6a3c'][i % 4]; g.fillStyle = lg(x, 0, x + 100, 0, [c, mixHexB(c, '#000000', .12)]); g.fillRect(x, 0, 100, h);
    for (let k = 0; k < 14; k++) { const gx = x + 8 + hash(i * 9 + k) * 84; g.beginPath(); g.moveTo(gx, 0); for (let y = 0; y <= h; y += 60) g.lineTo(gx + Math.sin(y * .004 + k + i) * 5, y); g.strokeStyle = `rgba(70,40,18,${.12 + .12 * hash(k * 3 + i)})`; g.lineWidth = 1.4; g.stroke(); }
    for (let k = 0; k < 4; k++) { const yy = hash(i * 7.7 + k) * h; line([[x, yy], [x + 100, yy]], 3, 'rgba(50,28,12,.55)'); ell(x + 30 + hash(k + i) * 40, yy + 200, 10, 26); g.strokeStyle = 'rgba(80,46,20,.35)'; g.lineWidth = 2; g.stroke(); }
    line([[x, 0], [x, h]], 3, 'rgba(40,22,10,.7)'); }
  grain(0, 0, w, h, 2600, 'rgba(0,0,0,A)', 1, 3); grain(0, 0, w, h, 900, 'rgba(255,240,210,A)', 1, 5);
});
function floorTop(t) { g.drawImage(FLOORTEX, -260, -240); }
function rugTop(x, y, w, h) { cshadow(x, y + 8, w * .55, h * .5, .3); rr(x - w / 2, y - h / 2, w, h, 14); fs(lg(x - w / 2, 0, x + w / 2, 0, ['#9a3a32', '#b24a3e', '#9a3a32']), 4, INKC);
  rr(x - w / 2 + 26, y - h / 2 + 26, w - 52, h - 52, 8); g.strokeStyle = '#e8c88a'; g.lineWidth = 6; g.stroke(); rr(x - w / 2 + 44, y - h / 2 + 44, w - 88, h - 88, 6); g.strokeStyle = 'rgba(30,20,40,.5)'; g.lineWidth = 3; g.stroke();
  for (let k = 0; k < 5; k++) { g.save(); g.translate(x, y - h * .3 + k * h * .15); g.rotate(Math.PI / 4); rr(-22, -22, 44, 44, 4); fs('#e8c88a', 2, 'rgba(30,20,10,.6)'); g.restore(); }
  for (let k = 0; k < 30; k++) { const fx = x - w / 2 + 10 + k * (w - 20) / 29; for (const sd of [-1, 1]) line([[fx, y + sd * h / 2], [fx, y + sd * (h / 2 + 18)]], 3, '#e0c088'); } }
function slipperTop(x, y, rot, col = '#2a6ab0') { g.save(); g.translate(x, y); g.rotate(rot); cshadow(4, 6, 40, 70, .35); ell(0, 0, 36, 74); fs(lg(-36, 0, 36, 0, [col, mixHexB(col, '#000000', .3)]), 4, INKC); ell(0, 6, 24, 58); fs('rgba(255,255,255,.18)'); line([[-30, -18], [0, -42], [30, -18]], 12, '#e8e0d0'); line([[-30, -18], [0, -42], [30, -18]], 3, INKC); g.restore(); }
// nightstand from above, with a glass of water, a rosary and the phone
function standTop(x, y, t, o = {}) { cshadow(x + 12, y + 16, 190, 160, .45); rr(x - 170, y - 150, 340, 300, 12); fs(lg(x - 170, y - 150, x + 170, y + 150, ['#7a4a26', '#5a3418']), 5, INKC);
  for (let k = 0; k < 6; k++) curve([x - 160, y - 120 + k * 50], [x, y - 110 + k * 50 + 12], [x + 160, y - 120 + k * 50], 1.5, 'rgba(30,14,4,.35)'); rr(x - 150, y - 130, 300, 260, 8); g.strokeStyle = 'rgba(255,220,170,.25)'; g.lineWidth = 3; g.stroke();
  // glass of water
  circ(x + 90, y - 70, 46, 'rgba(210,235,245,.55)'); circ(x + 90, y - 70, 46, INKC, 4); circ(x + 90, y - 70, 34, 'rgba(160,210,230,.6)'); curve([x + 62, y - 92], [x + 70, y - 104], [x + 90, y - 108], 4, 'rgba(255,255,255,.8)');
  // rosary
  g.save(); for (let k = 0; k < 28; k++) { const a = k / 28 * TAU, bx = x - 70 + Math.cos(a) * 54, by = y + 70 + Math.sin(a) * 38; circ(bx, by, 7, '#5a2a1a'); circ(bx - 2, by - 2, 2.5, 'rgba(255,220,180,.6)'); }
  line([[x - 70, y + 108], [x - 70, y + 140]], 5, '#c8a050'); line([[x - 84, y + 122], [x - 56, y + 122]], 5, '#c8a050'); g.restore();
  phoneTop(x + 40, y + 40, 1, t, o.ring || 0, o.time || '6:00'); }
function phoneTop(x, y, s, t, ring, time = '6:00') { const jx = ring ? Math.sin(t * 70) * 4 * ring : 0, jy = ring ? Math.cos(t * 63) * 3 * ring : 0;
  g.save(); g.translate(x + jx, y + jy); g.scale(s, s); g.rotate(-.12); cshadow(6, 10, 80, 120, .5); rr(-62, -118, 124, 236, 18); fs('#16161c', 5, INKC); rr(-54, -106, 108, 212, 12);
  g.fillStyle = ring ? lg(0, -106, 0, 106, ['#ffd27a', '#ff8a4a']) : '#1e2230'; g.fill(); circ(0, -98, 4, '#000');
  if (ring) { text(time, 0, -30, 50, '#2a1608', 'Anton'); text('ALARM', 0, 18, 20, '#2a1608', 'Anton'); rr(-36, 64, 72, 20, 10); fs('rgba(255,255,255,.75)'); circ(-26, 74, 9, '#fff'); }
  g.restore();
  if (ring) { g.save(); g.globalAlpha = .55 + .4 * Math.sin(t * 20); for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(x, y, 120 + k * 22, sd > 0 ? -.5 : Math.PI - .5, sd > 0 ? .5 : Math.PI + .5); g.strokeStyle = 'rgba(255,240,200,.9)'; g.lineWidth = 6 - k * 1.5; g.lineCap = 'round'; g.stroke(); } g.restore(); L(x, y, 260, '255,190,110', .9, .25); } }
// slanted sun bars from the jalousie, warm and soft
function sunBars(x, y, t, n = 6, a = 1) { g.save(); g.globalCompositeOperation = 'screen'; g.filter = 'blur(10px)'; for (let k = 0; k < n; k++) { const yy = y + k * 70, f = .85 + .15 * Math.sin(t * .8 + k);
    g.beginPath(); g.moveTo(x, yy); g.lineTo(x + 900, yy + 520); g.lineTo(x + 900, yy + 556); g.lineTo(x, yy + 36); g.closePath(); g.fillStyle = `rgba(${SUN},${.32 * a * f})`; g.fill(); } g.restore(); }
// a mother's arm reaching in from the left edge; the hand rests on (or shakes) a shoulder
function momArm(x, y, t, shake, o = {}) { const sx = shake ? Math.sin(t * 24) * 14 * shake : 0; g.save(); g.translate(x + sx, y);
  g.rotate(o.rot === undefined ? -Math.PI / 2 - .12 : o.rot); handDown(0, 0, o.u || 92, { curl: .25, sleeve: false });
  // her sleeve: a faded floral duster
  g.save(); const U = o.u || 92; g.translate(0, -U * 3.4); const SP = new Path2D(); SP.moveTo(-U * .42, 0); SP.lineTo(U * .42, 0); SP.lineTo(U * .3, U * 3.25); SP.lineTo(-U * .3, U * 3.25); SP.closePath(); g.save(); g.fillStyle = lg(-U * .4, 0, U * .4, 0, ['#5a6a8a', '#7a8aa8', '#4a5672']); g.fill(SP); g.clip(SP); for (let k = 0; k < 14; k++) { const fx = (hash(k * 3) - .5) * U * .7, fy = hash(k * 5) * U * 3.2; circ(fx, fy, U * .05, 'rgba(240,230,210,.55)'); } hatchR(0, 0, U * .5, U * 3.3, 6, .9, 'rgba(10,10,30,.3)', 1.2); g.restore(); g.strokeStyle = INKC; g.lineWidth = 4; g.stroke(SP); rr(-U * .33, U * 3.05, U * .66, U * .22, 6); fs('#e8e0cc', 3, INKC); g.restore();
  g.restore(); }

// ---- the Philippines, from rough coastlines (lon, lat) ----
const PH = {
  luzon: [[120.6, 18.5], [121.1, 18.6], [122.2, 18.5], [122.3, 17.6], [122.5, 17.1], [122.2, 16.3], [121.6, 15.9], [121.5, 15.2], [121.7, 14.6], [122.0, 14.2], [122.6, 14.3], [123.1, 13.8], [123.8, 13.8], [124.1, 13.0], [123.9, 12.6], [123.3, 13.0], [122.6, 13.2], [122.0, 13.6], [121.5, 13.8], [120.9, 13.7], [120.6, 14.3], [120.9, 14.6], [120.6, 14.8], [120.2, 14.8], [120.0, 15.3], [119.8, 16.2], [120.3, 16.1], [120.4, 16.6], [120.4, 17.5]],
  mindoro: [[120.4, 13.5], [121.2, 13.4], [121.5, 12.6], [121.2, 12.2], [120.8, 12.5], [120.4, 13.0]],
  palawan: [[119.3, 11.4], [119.6, 11.0], [119.5, 10.2], [118.8, 9.4], [117.8, 8.6], [117.2, 8.3], [117.6, 8.9], [118.4, 9.7], [119.0, 10.5]],
  panay: [[121.9, 11.9], [122.6, 11.6], [123.1, 11.2], [122.6, 10.6], [122.0, 10.5], [121.9, 11.0]],
  negros: [[122.9, 10.9], [123.5, 10.8], [123.3, 9.6], [123.1, 9.1], [122.6, 9.6], [122.4, 10.4]],
  cebu: [[123.9, 11.2], [124.1, 10.6], [123.7, 9.8], [123.3, 9.5], [123.5, 10.3]],
  bohol: [[123.8, 10.0], [124.3, 10.1], [124.6, 9.7], [124.1, 9.6], [123.8, 9.7]],
  leyte: [[124.3, 11.5], [125.0, 11.2], [125.3, 10.3], [124.9, 10.0], [124.7, 10.3], [124.4, 10.9]],
  samar: [[124.3, 12.5], [125.3, 12.5], [125.7, 11.3], [125.0, 11.0], [124.6, 11.4], [124.3, 12.0]],
  masbate: [[123.2, 12.4], [123.8, 12.3], [124.0, 12.0], [123.4, 11.9]],
  mindanao: [[122.0, 7.0], [122.3, 8.0], [123.0, 8.6], [123.8, 8.5], [124.2, 8.2], [124.8, 8.9], [125.5, 9.8], [126.0, 9.3], [126.6, 7.6], [126.3, 6.6], [125.6, 6.0], [125.3, 6.0], [124.9, 5.6], [124.2, 6.2], [124.0, 6.9], [123.6, 7.6], [123.0, 7.5], [122.5, 7.4]],
};
const PHDOTS = [[121.0, 14.6], [120.6, 16.4], [123.9, 10.3], [125.6, 7.1], [122.6, 10.7], [124.6, 8.5], [121.2, 13.9], [120.9, 15.5], [125.0, 11.2], [123.2, 13.6], [122.9, 9.3], [124.2, 7.2], [121.7, 17.6], [118.7, 9.7], [123.0, 7.8], [121.4, 14.2], [124.0, 12.4], [126.0, 8.3]];
function phXY(p, cx, cy, S) { return [cx + (p[0] - 121.8) * S, cy - (p[1] - 12) * S]; }
function seaBG(x0, y0, w, h, t) { g.fillStyle = lg(0, y0, 0, y0 + h, ['#2e6a7e', '#24576a', '#1c4656']); g.fillRect(x0, y0, w, h); g.save(); g.globalAlpha = .25; for (let k = 0; k < 90; k++) { const x = x0 + hash(k * 3.3) * w, y = y0 + hash(k * 7.1) * h, d = Math.sin(t * .8 + k) * 6; curve([x - 22 + d, y], [x + d, y - 8], [x + 22 + d, y], 2.5, '#bfe6ee'); } g.restore();
  g.save(); g.strokeStyle = 'rgba(220,240,240,.12)'; g.lineWidth = 2; for (let x = x0; x < x0 + w; x += 120) { g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y0 + h); g.stroke(); } for (let y = y0; y < y0 + h; y += 120) { g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + w, y); g.stroke(); } g.restore(); }
function landFill(Q, S) { polyPath(Q); g.save(); g.shadowColor = 'rgba(0,20,30,.6)'; g.shadowBlur = 18; g.shadowOffsetY = 8; g.fillStyle = '#d8c89a'; g.fill(); g.restore(); polyPath(Q); g.fillStyle = lg(0, -600, 0, 600, ['#c8d0a0', '#b8c48a', '#a8b478']); g.fill();
  g.save(); polyPath(Q); g.clip(); hatch(-1400, -1400, 1400, 1400, 9, .8, 'rgba(60,70,30,.16)', 1.4); g.restore(); polyPath(Q); g.strokeStyle = '#eef4e4'; g.lineWidth = 8; g.stroke(); polyPath(Q); g.strokeStyle = INKC; g.lineWidth = 3.5; g.stroke(); }
function phMap(cx, cy, S, t, o = {}) { for (const k in PH) landFill(catmull(PH[k].map(p => phXY(p, cx, cy, S)), true, 6), S);
  if (o.dots) PHDOTS.forEach((p, i) => { const k = seg(t, o.dots + i * .18, o.dots + i * .18 + .25); if (k <= 0) return; const [x, y] = phXY(p, cx, cy, S), pu = (t - o.dots - i * .18) % 1.4;
    g.save(); g.globalAlpha = Math.max(0, 1 - pu / 1.4) * .8; circ(x, y, 14 + pu * 40, 'rgba(255,70,70,.9)', 4); g.restore(); circ(x, y, 13 * back(k, 2), '#ff4a4a'); circ(x, y, 13 * back(k, 2), INKC, 3); circ(x - 4, y - 4, 4, 'rgba(255,255,255,.8)'); }); }

// ---- DNA helix ----
function dna(x, y, h, t, a = 1, col = '255,90,90') { g.save(); g.globalAlpha *= a; const n = 26; for (let i = 0; i < n; i++) { const u = i / (n - 1), yy = y - h / 2 + u * h, ph = u * 7 + t * 2.2, x1 = x + Math.sin(ph) * 90, x2 = x - Math.sin(ph) * 90, front = Math.cos(ph);
    line([[x1, yy], [x2, yy]], 6, `rgba(${col},${.35 + .25 * Math.abs(front)})`); circ(x1, yy, 13 + 4 * front, front > 0 ? `rgb(${col})` : '#7a2a3a'); circ(x2, yy, 13 - 4 * front, front < 0 ? `rgb(${col})` : '#7a2a3a'); } g.restore(); glow(x, y, h * .6, col, .2 * a); }

// ---- ECG strip on pink graph paper; type 1 Brugada: coved ST rise in V1-V2 ----
function ecgPaper(x, y, w, h) { cshadow(x + w / 2, y + h + 10, w * .52, 30, .4); rr(x, y, w, h, 6); fs('#fbeee8', 4, INKC); g.save(); rr(x, y, w, h, 6); g.clip(); for (let gx = 0; gx <= w; gx += 16) line([[x + gx, y], [x + gx, y + h]], gx % 80 ? 1 : 2.4, gx % 80 ? 'rgba(230,120,120,.35)' : 'rgba(220,90,90,.6)'); for (let gy = 0; gy <= h; gy += 16) line([[x, y + gy], [x + w, y + gy]], gy % 80 ? 1 : 2.4, gy % 80 ? 'rgba(230,120,120,.35)' : 'rgba(220,90,90,.6)'); g.restore(); }
// one beat, u in [0,1) -> offset in "mm"; type: 'n' normal, 'b' brugada
function beat(u, type) { const gs = (c, w, a) => a * Math.exp(-((u - c) * (u - c)) / (2 * w * w)); let v = gs(.12, .025, .15) - gs(.26, .008, .12) + gs(.28, .01, 1.2) - gs(.30, .01, .35);
  if (type === 'b') v += (u > .3 && u < .62 ? .55 * Math.pow(Math.sin((u - .3) / .32 * Math.PI * .5 + Math.PI * .5), 1) * (1 - Math.pow((u - .3) / .32, 2)) + .1 : 0) - gs(.6, .04, .25); else v += gs(.5, .05, .3);
  return v; }
function ecgTrace(x, y, w, amp, t, o = {}) { const per = o.per || 260, type = o.type || 'n', rev = o.rev === undefined ? 1 : o.rev, n = Math.floor(w * clamp(rev)); g.beginPath();
  for (let i = 0; i <= n; i++) { const xx = x + i, ph = ((i + (o.scroll || 0)) % per) / per; let v = beat(ph, type); if (o.vf) { const k = clamp((i - w * o.vfFrom) / 60); v = lerp(v, Math.sin(i * .09 + t * 9) * .5 + Math.sin(i * .23 + t * 5) * .35, k); } if (o.flat && i > w * o.flat) v = 0;
    const yy = y - v * amp; i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.strokeStyle = o.col || '#1a1a2a'; g.lineWidth = o.lw || 4; g.lineJoin = 'round'; g.stroke(); return n; }
function monitor(x, y, w, h, t, o = {}) { cshadow(x + w / 2, y + h + 14, w * .5, 30, .5); rr(x - 20, y - 20, w + 40, h + 40, 26); fs(lg(0, y - 20, 0, y + h + 20, ['#d8dce0', '#9aa2aa']), 5, INKC); rr(x, y, w, h, 14); fs('#06120e', 4, INKC);
  g.save(); rr(x, y, w, h, 14); g.clip(); for (let gx = 0; gx < w; gx += 40) line([[x + gx, y], [x + gx, y + h]], 1, 'rgba(60,200,140,.12)'); for (let gy = 0; gy < h; gy += 40) line([[x, y + gy], [x + w, y + gy]], 1, 'rgba(60,200,140,.12)');
  const sweep = (t * 260) % (w + 80); g.save(); g.shadowColor = o.col || '#39ff9a'; g.shadowBlur = 14; ecgTrace(x + 10, y + h * .58, w - 20, h * .32, t, { ...o, scroll: Math.floor(t * 260), col: o.col || '#39ff9a', lw: 5 }); g.restore();
  g.fillStyle = 'rgba(6,18,14,.9)'; g.fillRect(x + sweep, y, 60, h); g.restore();
  if (o.bpm !== undefined) text(String(o.bpm), x + w - 70, y + 50, 56, o.col || '#39ff9a', 'Anton'); L(x + w / 2, y + h / 2, w * .8, '80,255,160', .7, .12); }

// ---- the heart, anatomical but clean: chambers, aorta, vessels, and the electrical path ----
function heart(x, y, s, t, o = {}) { const beatK = o.vf ? .015 * Math.sin(t * 40) + .01 * Math.sin(t * 57) : .05 * Math.pow(Math.max(0, Math.sin(t * 7.3)), 6); g.save(); g.translate(x, y); g.scale(s * (1 + beatK), s * (1 - beatK * .6)); g.rotate(-.18);
  // aorta + pulmonary trunk
  g.beginPath(); g.moveTo(-40, -150); g.bezierCurveTo(-60, -300, 120, -330, 140, -210); g.lineTo(100, -190); g.bezierCurveTo(90, -270, -10, -260, 10, -150); g.closePath(); fs(lg(-60, -320, 140, -150, ['#e86a5a', '#b83a34']), 6, INKC);
  for (const [bx, bh] of [[-10, 90], [30, 100], [70, 80]]) { rr(bx, -300 - bh * .4, 30, bh, 14); fs('#d0544a', 5, INKC); }
  g.beginPath(); g.moveTo(40, -140); g.bezierCurveTo(60, -240, -110, -260, -130, -190); g.lineTo(-96, -170); g.bezierCurveTo(-80, -210, 10, -200, 0, -130); g.closePath(); fs(lg(-130, -250, 40, -130, ['#6a8ad8', '#3a5aa8']), 6, INKC);
  // body of the heart
  const B = catmull([[-150, -120], [-60, -170], [60, -160], [160, -110], [200, 10], [170, 140], [80, 260], [0, 330], [-60, 250], [-170, 120], [-210, 0]], true, 8);
  polyPath(B); g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 30; g.shadowOffsetY = 14; g.fillStyle = rg(-60, -60, 20, 360, ['#f0806a', '#d04a40', '#8a2228']); g.fill(); g.restore();
  g.save(); polyPath(B); g.clip(); g.fillStyle = 'rgba(255,240,220,.2)'; ell(-70, -70, 90, 60, -.4); g.fill(); hatchR(40, -160, 220, 340, 9, .9, 'rgba(70,10,10,.22)', 2);
  // coronary vessels and fat
  curve([-20, -150], [-40, 60], [10, 320], 7, '#e8c070'); curve([-20, -150], [-40, 60], [10, 320], 2, 'rgba(90,40,10,.6)'); curve([-30, -60], [-120, 20], [-150, 110], 4, '#7a2a6a'); curve([0, 0], [100, 60], [140, 170], 4, '#7a2a6a'); curve([-10, 120], [60, 180], [70, 250], 3, '#7a2a6a'); g.restore();
  polyPath(B); g.strokeStyle = INKC; g.lineWidth = 6; g.stroke();
  // conduction: SA node -> AV node -> bundle branches; pulses travel along
  const P = [[-110, -110], [-60, -40], [-20, 30], [-10, 160], [10, 300]], P2 = [[-20, 30], [80, 110], [150, 120]];
  if (o.wires !== false) { for (const Q of [P, P2]) { line(Q, 10, 'rgba(255,240,120,.35)'); line(Q, 4, 'rgba(255,250,200,.9)'); } circ(-110, -110, 14, '#fff8a0'); circ(-110, -110, 14, INKC, 3); circ(-20, 30, 12, '#fff8a0'); circ(-20, 30, 12, INKC, 3); }
  if (o.vf) { g.save(); g.globalCompositeOperation = 'screen'; for (let k = 0; k < 16; k++) { const a = hash(k * 3 + Math.floor(t * 14)) * TAU, r0 = 40 + hash(k * 5 + Math.floor(t * 14)) * 160, cx = Math.cos(a) * r0 * .8, cy = Math.sin(a) * r0 + 60; const pts = [[cx, cy]]; for (let j = 0; j < 4; j++) pts.push([cx + (hash(k * 9 + j + Math.floor(t * 14)) - .5) * 90, cy + (hash(k * 11 + j + Math.floor(t * 14)) - .5) * 90]); line(pts, 5, 'rgba(255,240,120,.95)'); } g.restore(); }
  else if (o.pulse !== false) { const u = (t * 1.16) % 1; for (const [Q, d] of [[P, 0], [P2, .35]]) { const v = clamp((u - d) / .5); if (v <= 0 || v >= 1) continue; const f = v * (Q.length - 1), i = Math.floor(f), w = f - i, px = lerp(Q[i][0], Q[Math.min(i + 1, Q.length - 1)][0], w), py = lerp(Q[i][1], Q[Math.min(i + 1, Q.length - 1)][1], w); glow(px, py, 70, '255,250,170', .9); circ(px, py, 10, '#fffbe0'); } }
  g.restore(); L(x, y, 520 * s, '255,140,120', .9, .12); }

// ---- documentary paper props ----
function folder(x, y, w, h, rot, label, col = '#d8b878') { g.save(); g.translate(x, y); g.rotate(rot); cshadow(10, h / 2 + 10, w * .55, 24, .45); rr(-w / 2, -h / 2 - 30, w * .38, 50, 10); fs(col, 4, INKC); rr(-w / 2, -h / 2, w, h, 8); fs(lg(0, -h / 2, 0, h / 2, [col, mixHexB(col, '#000000', .18)]), 4, INKC);
  rr(-w / 2 + 18, -h / 2 - 16, w - 36, 30, 3); fs('#f4efe2', 2, 'rgba(0,0,0,.4)'); if (label) txt(label, 0, -h * .1, 54, '#3a2410'); g.restore(); }
function paperSheet(x, y, w, h, rot, rows, o = {}) { g.save(); g.translate(x, y); g.rotate(rot); cshadow(8, h / 2 + 8, w * .55, 20, .4); rr(-w / 2, -h / 2, w, h, 4); fs('#f4efe2', 3, INKC); g.save(); rr(-w / 2, -h / 2, w, h, 4); g.clip(); grain(-w / 2, -h / 2, w, h, 300, 'rgba(120,90,50,A)', 0, 7); g.restore();
  if (o.title) txt(o.title, 0, -h / 2 + (o.fs ? 80 : 50), o.fs ? 64 : 40, '#2a1a0a'); (rows || []).forEach((r, i) => { const yy = -h / 2 + (o.fs ? 170 : 110) + i * (o.fs ? o.fs * 1.45 : 58); if (typeof r === 'string') { g.save(); g.font = `600 ${o.fs || 38}px Caveat`; g.fillStyle = '#1a2a5a'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(r, -w / 2 + 34, yy); g.restore(); } else line([[-w / 2 + 34, yy], [-w / 2 + 34 + (w - 68) * r, yy]], 4, 'rgba(40,40,60,.35)'); });
  g.restore(); }
// small pictogram of a man, to count people
function manIcon(x, y, s, col = '#f4efe2') { g.save(); g.translate(x, y); g.scale(s, s); circ(0, -60, 18, col); rr(-22, -38, 44, 56, 12); g.fillStyle = col; g.fill(); rr(-20, 14, 16, 48, 6); g.fill(); rr(4, 14, 16, 48, 6); g.fill(); g.restore(); }
function crossOut(x, y, w, k, col = '#ff3a4a') { if (k <= 0) return; g.save(); g.lineCap = 'round'; g.strokeStyle = col; g.lineWidth = 14; g.beginPath(); g.moveTo(x - w / 2, y + 10); g.lineTo(x - w / 2 + w * clamp(k * 2), y - 10 + 20 * (1 - clamp(k * 2))); g.stroke(); g.restore(); }
// clean documentary lower-third / info chip
function chip(s, x, y, t, t0, col = '#ffd040', size = 54, o = {}) { const k = back(seg(t, t0, t0 + .25), 2); if (k <= 0) return; const fa = o.out ? 1 - sm(t, o.out - .28, o.out - .06) : 1; /* fades out before the next chip pops in: never two at once */ if (fa <= 0) return; reset(); g.save(); g.globalAlpha = fa; g.translate(x, y); g.scale(k, k); g.font = `${size}px Anton`;
  const w = Math.min(760, g.measureText(s).width + 64), sc = Math.min(1, 700 / g.measureText(s).width); glass(-w / 2, -size * .78, w, size * 1.56, 18, col, 4, col); g.save(); g.scale(sc, sc); text(s, 0, 4, size, o.tc || '#fff', 'Anton'); g.restore(); g.restore(); }

// ================= v2: the daga look. Side-view sets, lamp pools, deep shadow =================
// a wooden bed seen from the side with a man asleep on his side, facing us, under a plaid kumot
function sleepBed(x, y, w, t, o = {}) { const top = y - 150, breathe = o.still ? 0 : Math.sin(t * 1.6) * 4;
  // headboard + footboard, narra with carved rails
  rr(x - 30, y - 470, 46, 500, 8); fs(lg(x - 30, 0, x + 16, 0, ['#6a4022', '#3a2010']), 5, INKC); rr(x - 40, y - 490, 66, 34, 10); fs('#5a3418', 4, INKC); for (let k = 0; k < 4; k++) line([[x - 22, y - 420 + k * 90], [x + 8, y - 420 + k * 90]], 3, 'rgba(255,210,160,.18)');
  rr(x + w - 16, y - 330, 40, 360, 8); fs(lg(x + w - 16, 0, x + w + 24, 0, ['#6a4022', '#3a2010']), 5, INKC); rr(x + w - 26, y - 350, 60, 30, 10); fs('#5a3418', 4, INKC);
  rr(x, y - 90, w, 70, 6); fs(lg(0, y - 90, 0, y - 20, ['#6a4224', '#3e2412']), 4, INKC); grain(x, y - 90, w, 70, 120, 'rgba(0,0,0,A)', 0, 41); line([[x + 10, y - 84], [x + w - 10, y - 84]], 2, 'rgba(255,210,160,.2)');
  rr(x + 8, top, w - 16, 66, 18); fs(lg(0, top, 0, top + 66, ['#ece6da', '#bdb4a2']), 4, INKC); for (let k = 0; k < 12; k++) curve([x + 30 + k * (w - 60) / 11, top + 10], [x + 40 + k * (w - 60) / 11, top + 34], [x + 30 + k * (w - 60) / 11, top + 60], 1.5, 'rgba(90,80,60,.25)');
  // pillow
  const px = x + 140, py = top - 40; ell(px, py, 130, 52, -.04); fs(lg(0, py - 52, 0, py + 52, ['#fbf8f0', '#d8d0c0', '#a8a090']), 4, INKC); curve([px - 100, py + 10], [px - 20, py + 34], [px + 90, py + 12], 2, 'rgba(110,100,80,.35)'); for (let k = 0; k < 9; k++) circ(px - 100 + k * 25, py - 34 + Math.abs(k - 4) * 2, 2, 'rgba(160,120,120,.5)');
  // the sleeper: ikaw tipped onto his side, head on the pillow, feet toward the footboard
  const h = o.h || 700, hx = px - 10, hy = py - 34 + breathe * .3; g.save(); g.beginPath(); g.rect(hx - 200, hy - 300, 330, 600); g.clip(); g.translate(hx + .9 * h, hy + 6); g.rotate(-Math.PI / 2); ikaw(0, 0, h, IPOSE.stand, { expr: o.expr || 'sleep', fem: o.fem, shirt: o.fem ? ['#e8b8c8', '#c890a4', '#9a6478'] : ['#d8d4cc', '#b8b2a6', '#8a8478'] }); g.restore();
  // kumot: a plaid blanket pulled to the shoulder, the hip a soft hill
  const bx0 = hx + 60, bt = hy - 96 - breathe, BP = new Path2D(); BP.moveTo(bx0 - 10, top + 20); BP.bezierCurveTo(bx0 - 30, bt + 40, bx0 + 10, bt - 6, bx0 + 110, bt + 6); BP.bezierCurveTo(bx0 + 200, bt + 20, bx0 + 230, bt + 50, bx0 + 300, bt + 30); BP.bezierCurveTo(bx0 + 380, bt + 6, bx0 + 440, bt + 20, bx0 + 500, bt + 56); BP.bezierCurveTo(x + w - 150, bt + 80, x + w - 60, bt + 90, x + w - 30, top + 30); BP.lineTo(x + w - 20, top + 110); BP.quadraticCurveTo(lerp(bx0, x + w, .5), top + 128, bx0 - 30, top + 100); BP.closePath();
  g.save(); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 20; g.shadowOffsetY = 8; g.fillStyle = lg(0, bt - 20, 0, top + 120, ['#b04c42', '#8a342e', '#561c18']); g.fill(BP); g.restore(); g.save(); g.clip(BP); g.globalAlpha = .55;
  for (let k = 0; k < 30; k++) { const xx = bx0 - 40 + k * 34; line([[xx, bt - 40], [xx + 30, top + 140]], k % 3 ? 3 : 8, k % 3 ? 'rgba(240,200,140,.35)' : 'rgba(30,20,40,.45)'); }
  for (let k = 0; k < 8; k++) { const yy = bt + k * 30; line([[bx0 - 60, yy], [x + w + 20, yy + 10]], k % 3 ? 3 : 8, k % 3 ? 'rgba(240,200,140,.3)' : 'rgba(30,20,40,.4)'); } g.globalAlpha = 1;
  for (let k = 0; k < 6; k++) curve([bx0 + 60 + k * 90, bt + 20], [bx0 + 90 + k * 90, bt + 80], [bx0 + 70 + k * 90, top + 100], 3, 'rgba(30,10,10,.35)'); hatchR(bx0 - 60, top + 10, x + w + 20, top + 140, 9, .8, 'rgba(20,6,6,.3)', 1.6);
  g.fillStyle = 'rgba(255,220,170,.14)'; g.fillRect(bx0 - 40, bt - 10, w, 26); g.restore(); g.strokeStyle = INKC; g.lineWidth = 5; g.stroke(BP);
  // his top arm rests on the blanket
  if (o.arm) { const ax = hx + 110, ay = hy + 60; g.save(); clothTube([[ax, ay - 20], [ax + 150, ay + 10 - breathe], [ax + 300, ay + 40 - breathe]], [40, 34, 28], IK.skin, { folds: 0, hatch: .15 }); g.restore(); clothTube([[ax - 10, ay - 30], [ax + 90, ay - 6 - breathe]], [52, 44], ['#d8d4cc', '#b8b2a6', '#8a8478'], { folds: 2, hatch: .2 }); ell(ax + 316, ay + 44 - breathe, 30, 20, .2); fs(lg(0, ay + 20, 0, ay + 70, [IK.skin[0], IK.skin[2]]), 3, INKC); }
  return { head: [hx, hy], shoulder: [hx + 90, hy + 30] }; }
// a small bedside table with a lamp and the phone propped against it
function nightstand(x, y, t, o = {}) { rr(x - 120, y - 300, 240, 300, 6); fs(lg(x - 120, 0, x + 120, 0, ['#6a4224', '#3a2210']), 5, INKC); rr(x - 136, y - 320, 272, 30, 6); fs('#7a4c28', 4, INKC); rr(x - 100, y - 270, 200, 110, 4); fs('#5a361c', 3, INKC); circ(x, y - 215, 10, '#c8a060'); circ(x, y - 215, 10, INKC, 2); grain(x - 120, y - 300, 240, 300, 160, 'rgba(0,0,0,A)', 1, 51);
  rr(x + 30, y - 400, 44, 80, 6); fs('rgba(200,225,235,.5)', 3, INKC); rr(x + 34, y - 370, 36, 46, 4); fs('rgba(150,200,220,.6)');
  // the lamp: brass stem, pleated shade
  const ly = y - 320, on = o.lamp === undefined ? 1 : o.lamp; ell(x - 40, ly - 8, 50, 12); fs('#8a6a2a', 3, INKC); rr(x - 48, ly - 190, 16, 180, 6); fs(lg(x - 48, 0, x - 32, 0, ['#e0c070', '#8a6a2a']), 3, INKC);
  g.beginPath(); g.moveTo(x - 120, ly - 180); g.lineTo(x + 40, ly - 180); g.lineTo(x + 10, ly - 300); g.lineTo(x - 90, ly - 300); g.closePath(); fs(on ? lg(0, ly - 300, 0, ly - 180, ['#f8e2b0', '#e8b870']) : '#7a6a54', 4, INKC); for (let k = 1; k < 8; k++) line([[lerp(x - 90, x + 10, k / 8), ly - 298], [lerp(x - 120, x + 40, k / 8), ly - 182]], 1.5, 'rgba(120,70,20,.35)');
  if (on) { L(x - 40, ly - 200, 760, '255,200,130', 1, .3); glow(x - 40, ly - 170, 120, '255,220,160', .5); }
  // the phone, propped up, screen toward us
  const ring = o.ring || 0, jx = ring ? Math.sin(t * 70) * 3 : 0; g.save(); g.translate(x + 60 + jx, ly - 6); g.rotate(-.2); rr(-38, -140, 76, 144, 12); fs('#141418', 4, INKC); rr(-32, -132, 64, 128, 8); g.fillStyle = ring ? lg(0, -132, 0, 0, ['#ffcf78', '#ff7a40']) : '#141a26'; g.fill();
  if (ring) { text(o.time || '6:00', 0, -80, 34, '#2a1206', 'Anton'); text('ALARM', 0, -46, 13, '#2a1206', 'Anton'); rr(-22, -28, 44, 12, 6); fs('rgba(255,255,255,.8)'); } g.restore();
  if (ring) { L(x + 60, ly - 80, 300, '255,150,80', .9, .3); g.save(); g.globalAlpha = .5 + .4 * Math.sin(t * 22); for (let k = 0; k < 3; k++) for (const sd of [-1, 1]) { g.beginPath(); g.arc(x + 60, ly - 80, 90 + k * 18, sd > 0 ? -.6 : Math.PI - .6, sd > 0 ? .6 : Math.PI + .6); g.strokeStyle = 'rgba(255,230,190,.9)'; g.lineWidth = 5 - k * 1.4; g.lineCap = 'round'; g.stroke(); } g.restore(); } }
// cool dawn spilling through the jalousie onto the wall and bed
function dawnShaft(t, a = 1) { g.save(); g.globalCompositeOperation = 'screen'; g.filter = 'blur(14px)'; for (let k = 0; k < 6; k++) { const y0 = 330 + k * 66; g.beginPath(); g.moveTo(620, y0); g.lineTo(930, y0); g.lineTo(1200, y0 + 900); g.lineTo(700, y0 + 900); g.closePath(); g.fillStyle = `rgba(150,180,240,${.07 * a})`; g.fill(); } g.restore(); L(760, 520, 700, '160,190,250', .7 * a, .12); }

function tsinelas(x, y, s, col = '#2a6ab0') { g.save(); g.translate(x, y); g.scale(s, s); cshadow(0, 4, 120, 14, .55); rr(-104, -26, 208, 28, 12); fs(lg(0, -26, 0, 2, [col, mixHexB(col, '#000000', .4)]), 4, INKC); rr(-100, -30, 200, 10, 5); fs('#e8e4da', 3, INKC); g.beginPath(); g.moveTo(-50, -30); g.quadraticCurveTo(-14, -78, 30, -30); g.lineWidth = 12; g.strokeStyle = INKC; g.stroke(); g.lineWidth = 7; g.strokeStyle = '#3a8ad0'; g.stroke(); g.restore(); }
