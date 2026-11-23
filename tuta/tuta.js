let PUPEYES = [];
// ================= TUTA LANG 'YAN: rabies. Objects drawn one at a time =================

// ---- object 1: a Filipino bakuran in the afternoon: painted concrete house, jalousie, clothesline, potted plants in cans, a steel gate ----
const YD = { ox: 500, oy: 500, w: 2100, h: 3000, ground: 1380 };
const YARDTEX = paint(mk(YD.w, YD.h), (w, h) => { g.translate(YD.ox, YD.oy); const G = YD.ground;
  g.fillStyle = lg(0, -500, 0, 600, ['#7ab8e8', '#b8dcf0', '#f0e8d0']); g.fillRect(-500, -500, 2100, 1200); for (let k = 0; k < 5; k++) { ell(-200 + k * 420, -260 + hash(k) * 200, 200, 50); g.fillStyle = 'rgba(255,255,255,.6)'; g.fill(); }
  // the house wall: mint paint over concrete, a little peeling, a crack
  rr(-500, 60, 2100, G - 60, 0); fs(lg(0, 60, 0, G, ['#b8dcc0', '#a0c8a8', '#88b090']), 0); for (let i = 0; i < 2600; i++) circ(-500 + hash(i * 1.7) * 2100, 60 + hash(i * 3.1) * (G - 60), .8 + 1.8 * hash(i * 5.3), i % 3 ? 'rgba(60,90,60,.18)' : 'rgba(255,255,255,.22)');
  for (let k = 0; k < 6; k++) { const px = -400 + hash(k * 3) * 1900, py = 200 + hash(k * 5) * 900; ell(px, py, 30 + 40 * hash(k), 18 + 20 * hash(k * 2)); g.fillStyle = 'rgba(200,190,170,.7)'; g.fill(); g.strokeStyle = 'rgba(80,90,70,.5)'; g.lineWidth = 2; g.stroke(); }
  g.beginPath(); g.moveTo(860, 300); g.lineTo(880, 420); g.lineTo(860, 520); g.lineTo(890, 640); g.strokeStyle = 'rgba(60,70,60,.6)'; g.lineWidth = 2.5; g.stroke();
  // corrugated roof edge and gutter
  rr(-500, 0, 2100, 70, 0); fs(lg(0, 0, 0, 70, ['#9aa0a8', '#6a7078']), 3, INKC); for (let x = -500; x < 1600; x += 34) line([[x, 4], [x, 66]], 3, 'rgba(0,0,0,.25)'); rr(-500, 66, 2100, 22, 6); fs('#5a6068', 3, INKC); for (let x = -480; x < 1600; x += 60) { rr(x, 70, 14, 14, 3); fs('rgba(140,70,40,.6)'); }
  // jalousie window with a white grill, a curtain behind
  rr(500, 260, 420, 440, 6); fs('#3a3a2e', 5, INKC); rr(520, 280, 380, 400, 3); fs(lg(0, 280, 0, 680, ['#e8a0a8', '#c87888']), 2, INKC); for (let k = 0; k < 9; k++) { rr(520, 290 + k * 44, 380, 30, 3); g.fillStyle = 'rgba(200,230,240,.55)'; g.fill(); line([[520, 290 + k * 44], [900, 290 + k * 44]], 2, 'rgba(255,255,255,.7)'); }
  for (let k = 0; k < 6; k++) line([[520 + k * 76, 280], [520 + k * 76, 680]], 5, '#f4f4f0'); for (let k = 0; k < 5; k++) line([[520, 280 + k * 100], [900, 280 + k * 100]], 5, '#f4f4f0'); for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(558 + k * 76, 380, 22, 0, TAU); g.strokeStyle = '#f4f4f0'; g.lineWidth = 4; g.stroke(); }
  // clothesline across the top left with a shirt, a towel, shorts
  curve([-400, 160], [100, 220], [460, 170], 3, '#4a4a4a'); for (const [cx, cw, ch, col] of [[-260, 150, 200, '#e85a4a'], [-60, 120, 160, '#f4d04a'], [160, 140, 150, '#4a7ac8'], [340, 100, 190, '#f4f4f0']]) { const cy = 170 + ((cx + 400) / 860) * 40; rr(cx - cw / 2, cy, cw, ch, 6); fs(col, 3, INKC); for (let k = 0; k < 4; k++) curve([cx - cw / 2 + 10 + k * cw / 4, cy + 10], [cx - cw / 2 + 16 + k * cw / 4, cy + ch / 2], [cx - cw / 2 + 10 + k * cw / 4, cy + ch - 10], 2, 'rgba(0,0,0,.18)'); for (const sx of [-cw / 3, cw / 3]) { rr(cx + sx - 6, cy - 10, 12, 22, 3); fs('#c8a050', 2, INKC); } }
  // ground: swept concrete with cracks, a strip of soil and grass along the wall
  g.fillStyle = lg(0, G, 0, 2500, ['#b8b0a0', '#a09888', '#8a8272']); g.fillRect(-500, G, 2100, 1200); for (let i = 0; i < 2600; i++) circ(-500 + hash(i * 2.3) * 2100, G + hash(i * 4.1) * 1200, .8 + 2.2 * hash(i * 6.7), i % 3 ? 'rgba(60,50,40,.22)' : 'rgba(255,250,240,.25)'); for (let k = 0; k < 8; k++) { g.beginPath(); let px = -400 + hash(k * 3) * 1900, py = G + 40 + hash(k * 7) * 700; g.moveTo(px, py); for (let j = 0; j < 5; j++) { px += (hash(k * 9 + j) - .3) * 90; py += (hash(k * 11 + j) - .5) * 40; g.lineTo(px, py); } g.strokeStyle = 'rgba(60,50,40,.45)'; g.lineWidth = 2; g.stroke(); }
  rr(-500, G - 40, 2100, 50, 0); fs(lg(0, G - 40, 0, G + 10, ['#6a5034', '#4a3620']), 0); for (let x = -500; x < 1600; x += 9) line([[x, G - 30], [x + (hash(x) - .5) * 10, G - 60 - hash(x * 3) * 40]], 3, ['#4a8a3a', '#5aa048', '#3a7030'][Math.floor(hash(x) * 3)]);
  // plants in old cans and a gumamela bush with red flowers
  for (const [px, s, col] of [[-320, 1, '#c84a3a'], [-150, .8, '#4a7ac8'], [1080, 1.1, '#e8b030'], [1260, .9, '#c84a3a']]) { g.save(); g.translate(px, G); g.scale(s, s); rr(-50, -110, 100, 110, 6); fs(lg(-50, 0, 50, 0, [col, mixHexB(col, '#000000', .35)]), 3, INKC); line([[-50, -90], [50, -90]], 3, 'rgba(255,255,255,.3)'); for (let k = 0; k < 9; k++) { g.save(); g.translate(0, -110); g.rotate(-1.3 + k * .32); ell(0, -70, 22, 70); fs(k % 2 ? '#4a9a3a' : '#3a8030', 2, INKC); g.restore(); } g.restore(); }
  for (let k = 0; k < 30; k++) { const bx = 1300 + hash(k * 3) * 300, by = G - 380 + hash(k * 5) * 340; ell(bx, by, 36, 22, hash(k) * 3); fs(k % 3 ? '#3a8030' : '#4a9a3a', 2, INKC); } for (let k = 0; k < 7; k++) { const fx = 1320 + hash(k * 7) * 260, fy = G - 340 + hash(k * 9) * 260; for (let p = 0; p < 5; p++) { g.save(); g.translate(fx, fy); g.rotate(p / 5 * TAU); ell(0, -14, 12, 16); fs('#e8303a', 1.5, '#8a1018'); g.restore(); } circ(fx, fy, 5, '#f8e040'); }
  // a steel gate on the right edge
  rr(1500, 300, 600, G - 300, 4); fs('rgba(0,0,0,0)', 0); for (let x = 1510; x < 2100; x += 40) { rr(x, 320, 12, G - 330, 4); fs('#2a3a4a', 2, INKC); } rr(1500, 300, 600, 30, 6); fs('#2a3a4a', 3, INKC); rr(1500, G - 120, 600, 24, 6); fs('#2a3a4a', 3, INKC);
});
function yardSet(t) { g.drawImage(YARDTEX, -YD.ox, -YD.oy); }
function sunLight(t) { L(300, 300, 1600, '255,236,190', 1, .1); L(700, 1300, 900, '255,236,190', .9, .05); }

// ---- object 2: an askal puppy: tan coat, white chest, floppy ears, curled tail, big wet eyes; o.bite opens the mouth ----
const PUP = { c0: '#e0b070', c1: '#c08848', c2: '#8a5a2a', white: '#f4ead8' };
function puppy(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s * (o.dir || 1), s); const wag = Math.sin(t * (o.excited ? 18 : 6)) * .35, bob = Math.sin(t * 8) * 3 * (o.excited ? 1 : .3);
  cshadow(0, 4, 150, 22, .45);
  // tail, curled up over the back
  g.save(); g.translate(-110, -120 + bob); g.rotate(-.6 + wag); const T_ = new Path2D(); T_.moveTo(0, 0); T_.bezierCurveTo(-30, -60, 10, -110, 50, -90); T_.bezierCurveTo(20, -80, 0, -40, 16, 6); T_.closePath(); g.fillStyle = PUP.c1; g.fill(T_); g.strokeStyle = INKC; g.lineWidth = 4; g.stroke(T_); g.restore();
  // legs (far pair darker), then the body
  for (const [lx, far] of [[-80, 1], [70, 1], [-60, 0], [90, 0]]) { rr(lx - 16, -70, 32, 72, 12); fs(far ? PUP.c2 : PUP.c1, 3, INKC); ell(lx + 4, 0, 22, 10); fs(far ? PUP.c1 : PUP.white, 3, INKC); }
  const B = new Path2D(); B.moveTo(-130, -110 + bob); B.bezierCurveTo(-140, -170 + bob, -40, -190 + bob, 60, -175 + bob); B.bezierCurveTo(120, -165 + bob, 130, -100, 110, -60); B.bezierCurveTo(60, -40, -90, -40, -125, -60); B.closePath();
  g.fillStyle = lg(0, -190, 0, -40, [PUP.c0, PUP.c1]); g.fill(B); g.save(); g.clip(B); g.fillStyle = PUP.white; ell(80, -75, 55, 45); g.fill(); for (let i = 0; i < 70; i++) { const fx = -120 + hash(i * 3.1) * 240, fy = -175 + hash(i * 5.7) * 130 + bob; line([[fx, fy], [fx - 8, fy + 10]], 2, 'rgba(110,70,30,.35)'); } hatchR(-140, -110, 140, -40, 6, .9, 'rgba(90,50,20,.18)', 1.2); g.restore(); g.strokeStyle = INKC; g.lineWidth = 4; g.stroke(B);
  // head: big for a pup, ears flopping, muzzle, eyes with a shine
  g.save(); g.translate(120, -190 + bob); g.rotate((o.bite ? (o.level ? .04 : .25) : -.05) + Math.sin(t * 3) * .04 * (o.level ? 0 : 1));
  for (const sd of [-1, 1]) { g.save(); g.translate(-10 + sd * 34, -60); g.rotate(sd * .5 + Math.sin(t * 5 + sd) * .08); ell(0, 28, 22, 40); fs(PUP.c2, 3, INKC); g.restore(); }
  const H = new Path2D(); H.ellipse(0, -20, 70, 64, 0, 0, TAU); g.fillStyle = lg(0, -84, 0, 44, [PUP.c0, PUP.c1]); g.fill(H); g.strokeStyle = INKC; g.lineWidth = 4; g.stroke(H);
  ell(58, 10, 46, 32); fs(PUP.white, 3, INKC); ell(96, -2, 16, 12); fs('#1a1210', 2, INKC); circ(92, -6, 4, 'rgba(255,255,255,.7)');
  if (o.bite) { g.beginPath(); g.moveTo(30, 24); g.quadraticCurveTo(70, 50, 104, 22); g.lineTo(100, 34); g.quadraticCurveTo(70, 70, 34, 40); g.closePath(); fs('#7a1a2a', 3, INKC); for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(44 + k * 14, 28 + k * 2); g.lineTo(50 + k * 14, 38 + k * 2); g.lineTo(56 + k * 14, 28 + k * 2); g.closePath(); fs('#fff', 1.5, INKC); } }
  else { curve([40, 30], [66, 40], [92, 22], 3, INKC); if (o.tongue) { ell(66, 46, 14, 20); fs('#e86a7a', 2, INKC); } }
  PUPEYES = []; for (const sd of [-1, 1]) { const ex = -4 + sd * 27, ey = -38; { const m = g.getTransform(); PUPEYES.push([m.a * ex + m.c * ey + m.e, m.b * ex + m.d * ey + m.f, Math.hypot(m.a, m.b)]); } ell(ex, ey, 17, 19); fs('#1a1210', 2, INKC); circ(ex - 5, ey - 6, 6, 'rgba(255,255,255,.95)'); circ(ex + 5, ey + 5, 3, 'rgba(255,255,255,.6)'); }
  if (o.tag) { line([[-20, 40], [30, 46]], 6, '#c83a3a'); circ(6, 60, 12, '#e8c040'); circ(6, 60, 12, INKC, 2); }
  g.restore(); g.restore(); }

// ---- object 3: a seven-year-old boy: big head on a small body, sando and shorts, tsinelas; o.arm reaches out to a point; o.sick lies him down ----
const KID = { skin: ['#e0b08a', '#c89068', '#a06a48', '#6a4428'], sando: ['#f4f0e6', '#d8d0c0', '#a8a090'], shorts: ['#3a6ab8', '#2a4a88', '#1a2a58'] };
function kid(x, y, h, t, o = {}) { g.save(); g.translate(x, y); g.scale(o.dir || 1, 1); const r = h * .17, bob = Math.sin(t * 4) * h * .004;
  cshadow(0, 0, h * .22, h * .035, .45);
  // short, sturdy legs and red tsinelas
  for (const sd of [-1, 1]) { clothTube([[sd * h * .065, -h * .33], [sd * h * .075, -h * .17], [sd * h * .075, -h * .03]], [h * .095, h * .085, h * .075], KID.skin, { folds: 0, hatch: .1 }); rr(sd * h * .075 - h * .075, -h * .02, h * .15, h * .026, 5); fs('#e83a3a', 2, INKC); }
  const S_ = new Path2D(); S_.moveTo(-h * .17, -h * .44); S_.lineTo(h * .17, -h * .44); S_.lineTo(h * .18, -h * .27); S_.lineTo(h * .015, -h * .27); S_.lineTo(0, -h * .32); S_.lineTo(-h * .015, -h * .27); S_.lineTo(-h * .18, -h * .27); S_.closePath(); g.fillStyle = lg(0, -h * .44, 0, -h * .27, KID.shorts); g.fill(S_); g.strokeStyle = INKC; g.lineWidth = 3; g.stroke(S_);
  // a round little belly under the sando
  const T_ = new Path2D(); T_.moveTo(-h * .14, -h * .62 + bob); T_.bezierCurveTo(-h * .2, -h * .56, -h * .2, -h * .46, -h * .17, -h * .42); T_.lineTo(h * .17, -h * .42); T_.bezierCurveTo(h * .2, -h * .46, h * .2, -h * .56, h * .14, -h * .62 + bob); T_.quadraticCurveTo(0, -h * .57 + bob, -h * .14, -h * .62 + bob); T_.closePath(); g.fillStyle = lg(-h * .18, 0, h * .18, 0, KID.sando); g.fill(T_); g.strokeStyle = INKC; g.lineWidth = 3; g.stroke(T_);
  clothTube([[-h * .15, -h * .6 + bob], [-h * .21, -h * .5], [-h * .2, -h * .39]], [h * .075, h * .068, h * .06], KID.skin, { folds: 0, hatch: .1 }); circ(-h * .2, -h * .38, h * .05, KID.skin[1]); circ(-h * .2, -h * .38, h * .05, INKC, 2.5);
  const A = o.arm || [h * .24, -h * .4], sh = [h * .15, -h * .6 + bob], el = [(sh[0] + A[0]) / 2 + h * .04, (sh[1] + A[1]) / 2 + h * .05]; clothTube([sh, el, A], [h * .075, h * .068, h * .06], KID.skin, { folds: 0, hatch: .1 }); circ(A[0], A[1], h * .05, KID.skin[1]); circ(A[0], A[1], h * .05, INKC, 2.5);
  if (o.wound) { for (const dx of [-1, 1]) circ(A[0] + dx * h * .015, A[1] - h * .012, h * .009, '#a01a2a'); }
  // a big round child's head: the ikaw face, rounder, rosy cheeks
  g.save(); g.translate(0, -h * .62 - r * .92 + bob); g.scale(1.08, 1); const oh = IK.skin; IK.skin = KID.skin; iFace(r, { expr: o.expr || 'hope', fem: 1, look: o.look }); IK.skin = oh;
  for (const sd of [-1, 1]) { ell(sd * r * .42, r * .28, r * .16, r * .09); g.fillStyle = 'rgba(230,110,110,.35)'; g.fill(); } g.restore(); g.restore(); }
