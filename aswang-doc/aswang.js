// ================= ASWANG documentary: the night trail, the camp, the shadow, the book =================
// --- jungle pieces, drawn as ink silhouettes with a lit edge ---
function bananaLeaf(x, y, len, ang, col, rim) { g.save(); g.translate(x, y); g.rotate(ang); const P = new Path2D(); P.moveTo(0, 0); P.bezierCurveTo(len * .2, -len * .16, len * .7, -len * .2, len, -len * .02); P.bezierCurveTo(len * .7, len * .12, len * .25, len * .14, 0, 0); g.fillStyle = col; g.fill(P);
  g.save(); g.clip(P); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 2.5; for (let k = 1; k < 14; k++) { const u = k / 14; g.beginPath(); g.moveTo(len * u, -len * .01 * Math.sin(u * 3)); g.lineTo(len * (u + .04), -len * .18); g.stroke(); g.beginPath(); g.moveTo(len * u, 0); g.lineTo(len * (u + .04), len * .14); g.stroke(); }
  for (let k = 0; k < 4; k++) { const u = .25 + hash(k * 3 + x) * .6; g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.moveTo(len * u, -len * .02); g.lineTo(len * (u + .05), -len * .2); g.lineTo(len * (u + .07), -len * .2); g.closePath(); g.fill(); g.globalCompositeOperation = 'source-over'; } g.restore();
  g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(len * .5, -len * .08, len, -len * .02); g.strokeStyle = rim || 'rgba(0,0,0,.6)'; g.lineWidth = 4; g.stroke(); g.restore(); }
function palmFrond(x, y, len, ang, col) { g.save(); g.translate(x, y); g.rotate(ang); g.strokeStyle = col; g.lineCap = 'round'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(len * .5, -len * .12, len, len * .1); g.stroke();
  for (let k = 2; k < 26; k++) { const u = k / 26, px = len * u, py = -len * .12 * Math.sin(u * Math.PI) + len * .1 * u * u, l = len * .22 * Math.sin(u * Math.PI); g.lineWidth = 4; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + l * .3, py + sd * l * .5, px + l * .55, py + sd * l * .95); g.stroke(); } } g.restore(); }
function trunk(x, yb, h, w, col) { g.beginPath(); g.moveTo(x - w / 2, yb); g.bezierCurveTo(x - w * .4, yb - h * .4, x - w * .2, yb - h * .7, x - w * .25, yb - h); g.lineTo(x + w * .25, yb - h); g.bezierCurveTo(x + w * .2, yb - h * .7, x + w * .4, yb - h * .4, x + w / 2, yb); g.closePath(); g.fillStyle = col; g.fill(); for (let k = 0; k < 10; k++) { const yy = yb - hash(k * 3 + x) * h; line([[x - w * .3, yy], [x + w * .3, yy + 6]], 2, 'rgba(255,255,255,.05)'); } }
// the trail at night: deep layers of jungle, a dirt path running away from us
const JG = { ox: 400, oy: 400, w: 1900, h: 2800 };
const JUNGLETEX = paint(mk(JG.w, JG.h), (w, h) => { g.translate(JG.ox, JG.oy);
  g.fillStyle = lg(0, -400, 0, 1400, ['#0a1424', '#16243a', '#22344a']); g.fillRect(-400, -400, 1900, 1900); glow(760, 260, 520, '170,190,230', .35); circ(760, 260, 60, '#dfe6f2'); circ(742, 246, 52, 'rgba(160,170,190,.25)');
  // far layer: misty palms
  for (let i = 0; i < 9; i++) { const x = -300 + i * 190 + hash(i) * 80; trunk(x, 1240, 520 + hash(i * 3) * 300, 22, '#1e2c3c'); for (let k = 0; k < 7; k++) palmFrond(x, 1240 - 520 - hash(i * 3) * 300, 170 + hash(k + i) * 60, -Math.PI + k * .5 + hash(k * 7 + i) * .3, '#1e2c3c'); }
  g.fillStyle = lg(0, 900, 0, 1300, ['rgba(120,140,170,0)', 'rgba(120,140,170,.35)']); g.fillRect(-400, 900, 1900, 400);
  // mid layer: big trees, banana plants
  for (const [x, hh, ww] of [[-80, 1300, 90], [140, 1100, 60], [930, 1250, 110], [1160, 1000, 70]]) trunk(x, 1400, hh, ww, '#111a24');
  for (let i = 0; i < 6; i++) { const x = [40, 300, 820, 1040, -160, 1260][i], y = 1260 - hash(i * 5) * 120; for (let k = 0; k < 6; k++) bananaLeaf(x, y - k * 40, 300 + hash(k + i * 3) * 120, -Math.PI / 2 + (k - 2.5) * .45 + (hash(k * 9 + i) - .5) * .2, '#16222c', 'rgba(120,150,170,.18)'); }
  // ground: dark earth, the path wedging back toward the moon
  g.fillStyle = lg(0, 1240, 0, 2400, ['#1a1a18', '#121210']); g.fillRect(-400, 1240, 1900, 1200);
  g.beginPath(); g.moveTo(520, 1250); g.lineTo(640, 1250); g.lineTo(1300, 2400); g.lineTo(-200, 2400); g.closePath(); g.fillStyle = lg(0, 1250, 0, 2400, ['#3a3226', '#4a3e2c', '#2e2618']); g.fill();
  for (let i = 0; i < 380; i++) { const yy = 1250 + Math.pow(hash(i * 2.1), 1.4) * 1150, sp = (yy - 1250) / 1150, xx = lerp(580, 550, sp) + (hash(i * 3.7) - .5) * lerp(140, 1500, sp); g.save(); g.translate(xx, yy); g.rotate(hash(i * 5) * TAU); ell(0, 0, 6 + 12 * sp, 3 + 5 * sp); g.fillStyle = ['rgba(110,80,40,.6)', 'rgba(80,60,30,.6)', 'rgba(130,110,60,.5)'][i % 3]; g.fill(); g.restore(); }
  for (let i = 0; i < 60; i++) { const x = -400 + hash(i * 4.4) * 1900, y = 1300 + hash(i * 6.6) * 1100; if (Math.abs(x - 560 - (y - 1250) * .05) < (y - 1250) * .6) continue; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + (k - 2) * 10, y - 40, x + (k - 2) * 22, y - 70 - hash(i + k) * 40); g.strokeStyle = '#1a2a1e'; g.lineWidth = 5; g.stroke(); } }
});
function jungle(t) { g.drawImage(JUNGLETEX, -JG.ox, -JG.oy); }
// foreground leaves framing the shot (drawn after the action, very dark)
function fgLeaves(t, a = 1) { g.save(); g.globalAlpha = a; const sw = Math.sin(t * .6) * .03; bananaLeaf(-120, 1950, 640, -.55 + sw, '#05080a'); bananaLeaf(-60, 1700, 520, -.2 + sw, '#070a0c'); bananaLeaf(1240, 1900, 620, Math.PI + .5 - sw, '#05080a'); palmFrond(1200, 200, 480, Math.PI - .3 + sw, '#05080a'); palmFrond(-150, 120, 460, .35 - sw, '#05080a'); g.restore(); }
function fog(t, y, a = .3) { g.save(); g.globalCompositeOperation = 'screen'; g.filter = 'blur(30px)'; for (let k = 0; k < 6; k++) { const x = ((t * 16 * (1 + k * .3) + k * 380) % 1900) - 500; ell(x, y + Math.sin(k) * 40, 420, 60); g.fillStyle = `rgba(150,170,200,${a * .5})`; g.fill(); } g.restore(); }
function fireflies(t, n = 14) { for (let i = 0; i < n; i++) { const x = 100 + hash(i * 3.1) * 900 + Math.sin(t * .7 + i) * 40, y = 900 + hash(i * 5.3) * 500 + Math.cos(t * .9 + i * 2) * 30, b = .5 + .5 * Math.sin(t * 3 + i * 1.7); glow(x, y, 26, '200,255,140', .6 * b); circ(x, y, 2.6, `rgba(230,255,190,${b})`); } }
// a kerosene hurricane lantern
function lantern(x, y, s, t, on = 1) { const f = 1 + .06 * Math.sin(t * 17) + .04 * Math.sin(t * 31); g.save(); g.translate(x, y); g.scale(s, s); cshadow(0, 4, 90, 18, .6);
  rr(-60, -40, 120, 40, 8); fs(lg(-60, 0, 60, 0, ['#6a5a3a', '#b8a060', '#5a4a2a']), 4, INKC); rr(-46, -52, 92, 16, 6); fs('#8a7a4a', 3, INKC);
  ell(0, -130, 56, 80); g.fillStyle = on ? 'rgba(255,220,150,.35)' : 'rgba(180,200,210,.2)'; g.fill(); g.strokeStyle = 'rgba(240,230,200,.7)'; g.lineWidth = 3; g.stroke();
  if (on) { g.beginPath(); g.moveTo(0, -60 - 70 * f); g.quadraticCurveTo(20, -90, 0, -64); g.quadraticCurveTo(-20, -90, 0, -60 - 70 * f); g.closePath(); g.fillStyle = rg(0, -90, 3, 40, ['#fffbe8', '#ffcf60', 'rgba(255,120,20,.3)']); g.fill(); }
  for (const sd of [-1, 1]) { line([[sd * 62, -40], [sd * 62, -210], [sd * 30, -230]], 6, '#2a2218'); line([[sd * 62, -40], [sd * 62, -210]], 2.5, 'rgba(255,220,160,.4)'); } rr(-40, -240, 80, 22, 6); fs('#6a5a3a', 3, INKC); g.beginPath(); g.arc(0, -250, 46, Math.PI, 0); g.strokeStyle = '#2a2218'; g.lineWidth = 6; g.stroke(); g.restore();
  if (on) { glow(x, y - 130 * s, 260 * s, '255,200,120', .7); L(x, y - 130 * s, 900 * s * f, '255,190,110', 1, .28); } }
// the body on the trail: a banig over him, an arm out, boots; head turned away, the neck bare to the lantern
function trailBody(x, y, t, o = {}) { const sk = ['#c8a080', '#a8805e', '#7a5a40'];
  cshadow(x + 60, y + 20, 380, 40, .7);
  // boots at the far end
  for (const dy of [-20, 16]) { g.save(); g.translate(x + 330, y + dy); rr(0, -26, 110, 52, 14); fs(lg(0, -26, 0, 26, ['#3a2a1a', '#1a120a']), 4, INKC); rr(80, -34, 40, 68, 10); fs('#24180e', 4, INKC); g.restore(); }
  // olive fatigue collar + neck + head (back of head toward the lantern)
  const nx = x - 230, ny = y - 18; g.save(); g.translate(nx, ny); g.rotate(-.12);
  const N = new Path2D(); N.moveTo(-10, -40); N.bezierCurveTo(30, -50, 80, -46, 120, -36); N.lineTo(124, 40); N.bezierCurveTo(80, 50, 30, 50, -10, 44); N.closePath(); g.fillStyle = lg(0, -50, 0, 50, [sk[0], sk[1], sk[2]]); g.fill(N); g.save(); g.clip(N); hatchR(-10, 10, 130, 50, 6, .9, 'rgba(60,30,10,.25)', 1.2); for (let k = 0; k < 4; k++) curve([10 + k * 26, -30], [18 + k * 26, 0], [12 + k * 26, 36], 1.5, 'rgba(90,50,30,.35)'); g.restore(); g.strokeStyle = INKC; g.lineWidth = 3.5; g.stroke(N);
  // two punctures
  for (const [hx, hy] of [[54, -6], [74, 2]]) { circ(hx, hy, 11, 'rgba(120,40,50,.35)'); circ(hx, hy, 5.5, '#2a0a0e'); circ(hx - 1.5, hy - 1.5, 1.6, 'rgba(255,200,200,.5)'); }
  // head: the back of it, short black hair, an ear
  ell(-70, -6, 82, 70); fs(lg(0, -76, 0, 64, ['#1a1412', '#0c0a0a']), 4, INKC); g.save(); ell(-70, -6, 82, 70); g.clip(); for (let k = 0; k < 70; k++) { const a = hash(k * 3.1) * TAU, d = hash(k * 5.7) * 70; line([[-70 + Math.cos(a) * d, -6 + Math.sin(a) * d * .85], [-70 + Math.cos(a) * d + 8, -6 + Math.sin(a) * d * .85 + 10]], 1.6, 'rgba(120,110,110,.35)'); } g.restore();
  g.save(); ell(-70, -6, 82, 70); g.clip(); g.fillStyle = rg(-10, 30, 10, 120, ['rgba(255,190,120,.16)', 'rgba(255,190,120,0)']); g.fillRect(-160, -80, 180, 160); g.restore(); ell(-6, -10, 16, 26, .2); fs(sk[1], 3, INKC); curve([-4, -24], [6, -10], [-2, 6], 2, 'rgba(80,40,20,.6)');
  // collar
  g.beginPath(); g.moveTo(118, -44); g.lineTo(170, -60); g.lineTo(182, 50); g.lineTo(122, 44); g.closePath(); fs(lg(0, -60, 0, 50, ['#5a6a3a', '#3a4626']), 4, INKC); g.restore();
  // the banig: woven buri mat, pulled over the body
  const M = new Path2D(); M.moveTo(x - 120, y - 70); M.bezierCurveTo(x - 20, y - 110, x + 140, y - 96, x + 340, y - 70); M.lineTo(x + 350, y + 56); M.bezierCurveTo(x + 150, y + 76, x - 10, y + 76, x - 130, y + 60); M.closePath();
  g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 20; g.fillStyle = lg(0, y - 110, 0, y + 76, ['#d8b878', '#b8945a', '#7a6036']); g.fill(M); g.restore(); g.save(); g.clip(M);
  for (let i = -20; i < 60; i++) { const bx = x - 160 + i * 14; line([[bx, y - 120], [bx + 20, y + 90]], 6, i % 2 ? 'rgba(120,80,30,.35)' : 'rgba(255,230,170,.25)'); } for (let j = 0; j < 14; j++) { const by = y - 120 + j * 15; line([[x - 160, by], [x + 400, by + 8]], 5, j % 2 ? 'rgba(120,80,30,.3)' : 'rgba(255,230,170,.2)'); }
  for (let k = 0; k < 3; k++) { line([[x - 160, y - 60 + k * 50], [x + 400, y - 54 + k * 50]], 10, ['rgba(170,40,40,.45)', 'rgba(40,90,60,.4)', 'rgba(170,40,40,.45)'][k]); } hatchR(x - 140, y, x + 360, y + 80, 8, .8, 'rgba(30,20,10,.3)', 1.5); g.restore(); g.strokeStyle = INKC; g.lineWidth = 4; g.stroke(M);
  // the arm out on the leaves, palm up, grey-pale
  clothTube([[x - 60, y + 40], [x - 120, y + 110], [x - 200, y + 150]], [34, 28, 24], ['#b89a80', '#9a7c62', '#6a5442'], { folds: 0, hatch: .2 }); g.save(); g.translate(x - 222, y + 162); g.rotate(.35); ell(0, 0, 34, 24); fs(lg(0, -24, 0, 24, ['#c4a68a', '#8a6a50']), 3, INKC); for (let f = 0; f < 4; f++) { const fy = -16 + f * 11; g.beginPath(); g.moveTo(-26, fy); g.quadraticCurveTo(-56, fy - 4, -62, fy + 6); g.quadraticCurveTo(-60, fy + 12, -50, fy + 10); g.lineCap = 'round'; g.strokeStyle = INKC; g.lineWidth = 12; g.stroke(); g.strokeStyle = f % 2 ? '#b8987c' : '#c4a68a'; g.lineWidth = 7.5; g.stroke(); } g.beginPath(); g.moveTo(-6, 20); g.quadraticCurveTo(-26, 34, -40, 30); g.strokeStyle = INKC; g.lineWidth = 13; g.stroke(); g.strokeStyle = '#b8987c'; g.lineWidth = 8; g.stroke(); curve([-14, -8], [0, 0], [-10, 12], 2, 'rgba(90,50,30,.5)'); g.restore();
}
// the rebels' hill camp at dawn: silhouettes leaving in a line
function campDawn(t, k) { g.fillStyle = lg(0, -400, 0, 1300, ['#1a1830', '#5a3a5a', '#c86a4a', '#f0a860']); g.fillRect(-500, -500, 2100, 1900); glow(760, 1100, 500, '255,190,120', .6);
  for (let i = 0; i < 5; i++) { g.fillStyle = `rgba(${40 + i * 8},${30 + i * 6},${50 + i * 6},${.5 + i * .1})`; g.beginPath(); g.moveTo(-500, 1000 + i * 70); for (let x = -500; x <= 1600; x += 80) g.lineTo(x, 1000 + i * 70 - 120 * Math.sin(x * .004 + i * 1.3) - 60 * Math.sin(x * .011 + i)); g.lineTo(1600, 2400); g.lineTo(-500, 2400); g.closePath(); g.fill(); }
  // the hill with the camp: one ridge, everything on it is a silhouette against the sky
  const ridge = (x) => 1180 - 230 * Math.exp(-Math.pow((x - 420) / 430, 2)) - 40 * Math.exp(-Math.pow((x - 980) / 260, 2));
  g.beginPath(); g.moveTo(-500, 2400); for (let x = -500; x <= 1600; x += 20) g.lineTo(x, ridge(x)); g.lineTo(1600, 2400); g.closePath(); g.fillStyle = '#120e14'; g.fill();
  for (let i = 0; i < 40; i++) { const x = -400 + i * 52 + hash(i) * 30, y = ridge(x); g.beginPath(); g.moveTo(x, y + 4); g.quadraticCurveTo(x + (hash(i * 3) - .5) * 30, y - 20 - hash(i * 7) * 30, x + (hash(i * 5) - .5) * 40, y - 30 - hash(i * 9) * 40); g.strokeStyle = '#120e14'; g.lineWidth = 6; g.stroke(); }
  for (const [hx, hw] of [[250, 150], [430, 130], [600, 110]]) { const hy = ridge(hx) + 6; g.beginPath(); g.moveTo(hx - hw / 2 - 10, hy - 50); g.lineTo(hx, hy - 50 - hw * .55); g.lineTo(hx + hw / 2 + 10, hy - 50); g.closePath(); g.fillStyle = '#0a080c'; g.fill(); rr(hx - hw * .4, hy - 52, hw * .8, 52, 2); g.fill(); for (const sx of [-.35, .35]) line([[hx + sx * hw, hy], [hx + sx * hw, hy + 40]], 7, '#0a080c'); }
  // smoke from a dead fire
  g.save(); g.globalAlpha = .55; for (let k = 0; k < 6; k++) { const p = (t * .15 + k / 6) % 1; ell(520 + Math.sin(p * 6 + k) * 30, ridge(520) - 20 - p * 420, 30 + p * 70, 20 + p * 40); g.fillStyle = `rgba(220,200,210,${.35 * (1 - p)})`; g.fill(); } g.restore();
  // the line of men walking along the ridge and away down its far side
  for (let i = 0; i < 9; i++) { const u = clamp(k * 1.1 - i * .11), px = lerp(300 + i * 10, 1250, u); if (u <= 0) continue; soldierSil(px, ridge(px) + 4, 170 - i * 3, t * 6 + i); } }
function soldierSil(x, y, h, ph) { g.save(); g.translate(x, y); g.fillStyle = '#0a080c'; g.strokeStyle = '#0a080c'; g.lineCap = 'round'; const sw = Math.sin(ph) * .35;
  g.lineWidth = h * .09; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(0, -h * .45); g.lineTo(Math.sin(sw * sd) * h * .25, 0); g.stroke(); }
  rr(-h * .1, -h * .82, h * .2, h * .4, h * .06); g.fill(); rr(-h * .2, -h * .8, h * .14, h * .3, h * .04); g.fill(); circ(0, -h * .9, h * .08, '#0a080c'); rr(-h * .1, -h * 1.0, h * .22, h * .06, 2); g.fill();
  g.lineWidth = h * .025; g.beginPath(); g.moveTo(h * .05, -h * .7); g.lineTo(h * .2, -h * 1.15); g.stroke(); g.lineWidth = h * .05; g.beginPath(); g.moveTo(0, -h * .75); g.lineTo(Math.sin(-sw) * h * .2, -h * .45); g.stroke();
  g.strokeStyle = 'rgba(255,170,110,.5)'; g.lineWidth = 2; g.beginPath(); g.moveTo(h * .1, -h * .82); g.lineTo(h * .1, -h * .45); g.stroke(); g.restore(); }
// the aswang's shadow thrown on the trees by the lantern; k=0 monster, k=1 three men
function aswangShadow(x, y, s, t, k) { g.save(); g.translate(x, y); g.scale(s, s); g.globalCompositeOperation = 'multiply'; const fl = 1 + .03 * Math.sin(t * 17);
  if (k < 1) { g.save(); g.globalAlpha = 1 - k; g.scale(fl, fl); g.fillStyle = 'rgba(8,4,10,.85)';
    const wing = (sd) => { g.save(); g.scale(sd, 1); g.rotate(Math.sin(t * 3) * .08); g.beginPath(); g.moveTo(40, -260); g.lineTo(520, -520); g.quadraticCurveTo(470, -380, 520, -300); g.quadraticCurveTo(420, -300, 430, -190); g.quadraticCurveTo(320, -230, 300, -120); g.quadraticCurveTo(200, -180, 120, -80); g.closePath(); g.fill(); g.restore(); }; wing(1); wing(-1);
    g.beginPath(); g.moveTo(-70, -380); g.quadraticCurveTo(-110, -200, -60, 40); g.lineTo(60, 40); g.quadraticCurveTo(110, -200, 70, -380); g.closePath(); g.fill(); ell(0, -430, 66, 80); g.fill();
    for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * 50, -470); g.quadraticCurveTo(sd * 140, -300, sd * 110, -40); g.lineTo(sd * 70, -40); g.quadraticCurveTo(sd * 90, -300, sd * 30, -460); g.closePath(); g.fill(); }
    for (const sd of [-1, 1]) { line([[sd * 70, -330], [sd * 190, -200], [sd * 230, -110]], 34, 'rgba(8,4,10,.85)'); for (let f = 0; f < 4; f++) line([[sd * 230, -110], [sd * (240 + f * 14), -50 + f * 6]], 9, 'rgba(8,4,10,.85)'); }
    for (let i = 0; i < 8; i++) { const p = hash(i * 3.3); line([[-40 + i * 12, 40], [-50 + i * 14, 40 + 60 + p * 80]], 10, 'rgba(8,4,10,.7)'); } g.restore(); }
  if (k > 0) { g.save(); g.globalAlpha = k; g.fillStyle = 'rgba(8,4,10,.85)'; for (const [mx, mh] of [[-220, 520], [0, 600], [230, 540]]) { g.save(); g.translate(mx, 40); const hh = mh; rr(-hh * .13, -hh * .78, hh * .26, hh * .5, 20); g.fill(); circ(0, -hh * .88, hh * .09, 'rgba(8,4,10,.85)'); rr(-hh * .15, -hh * .99, hh * .3, hh * .06, 6); g.fill(); rr(-hh * .07, -hh * 1.03, hh * .16, hh * .06, 6); g.fill(); for (const sd of [-1, 1]) line([[sd * hh * .06, -hh * .3], [sd * hh * .08, 0]], hh * .1, 'rgba(8,4,10,.85)'); line([[hh * .12, -hh * .7], [hh * .28, -hh * .42]], hh * .07, 'rgba(8,4,10,.85)'); if (mx === 0) { line([[hh * .28, -hh * .42], [hh * .46, -hh * .5]], hh * .025, 'rgba(8,4,10,.85)'); } g.restore(); } g.restore(); }
  g.restore(); }
// a hardcover on the desk
function bookCover(x, y, rot, s, t, title, sub, year) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); cshadow(14, 290, 300, 30, .6); rr(-250, -330, 500, 640, 10); fs(lg(-250, 0, 250, 0, ['#2a1a14', '#4a2a1e', '#2a1810']), 6, INKC); rr(-250, -330, 46, 640, 8); fs('#1e120c', 3, INKC);
  for (let k = 0; k < 2; k++) line([[-180, -270 + k * 500], [210, -270 + k * 500]], 3, '#c8a050'); g.font = '58px Anton'; g.fillStyle = '#e8d6a8'; g.textAlign = 'center'; g.textBaseline = 'middle'; title.split('\n').forEach((s_, i) => g.fillText(s_, 20, -150 + i * 70)); g.font = '600 40px Caveat'; g.fillStyle = '#d8c090'; g.fillText(sub, 20, 120); g.font = '44px Anton'; g.fillStyle = '#c8a050'; g.fillText(year, 20, 210);
  g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = lg(-250, -330, 250, 300, ['rgba(255,220,160,.12)', 'rgba(255,220,160,0)']); g.fillRect(-250, -330, 500, 640); g.restore(); g.restore(); }
