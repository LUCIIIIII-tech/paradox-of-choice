// ================= salamin, part 2: the sets. Time of day drives the sky, the key light and the ambient (dawn, morning, noon, afternoon, dusk), and shots can blend two.
// The side mirror close-up is the hero set: the glass on the left, the maya on the door ledge on the right, its reflection facing it across the glass edge.
// Backgrounds are painted once per time of day and softened (depth of field); parallax comes from moving them slower than the foreground. =================
const TOD = {
  dawn: { sky: ['#3a3a6a', '#a8687a', '#f0a878'], key: '255,186,140', amb: '#5a4c5c', leaf: '#1c2a20' },
  morning: { sky: ['#6a9ad0', '#a8cce8', '#e8f0e0'], key: '255,238,206', amb: '#8a8a90', leaf: '#243a24' },
  noon: { sky: ['#8ab8ec', '#cae2f8', '#f6faff'], key: '255,252,236', amb: '#a2a2a8', leaf: '#2a4a26' },
  afternoon: { sky: ['#7a6a8a', '#e09a5a', '#f8d488'], key: '255,196,120', amb: '#7e6c5c', leaf: '#2a3a1c' },
  dusk: { sky: ['#1c1a3a', '#5a3a6a', '#d0705a'], key: '255,140,100', amb: '#3a3448', leaf: '#12180f' } };
const hexL = (a, b, k) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], k)).toString(16).padStart(2, '0')).join(''); };
const rgbL = (a, b, k) => { const A = a.split(',').map(Number), B = b.split(',').map(Number); return A.map((v, i) => Math.round(lerp(v, B[i], k))).join(','); };
function todMix(a, b, k) { const A = TOD[a], B = TOD[b || a]; k = b ? k : 0; return { sky: A.sky.map((c, i) => hexL(c, B.sky[i], k)), key: rgbL(A.key, B.key, k), amb: hexL(A.amb, B.amb, k), leaf: hexL(A.leaf, B.leaf, k), a, b: b || a, k }; }
// ---- the background behind the car: sky through the mango leaves, painted once per time of day and blurred ----
function slBgC(name) { return pkC('bg' + name, 1400, 2200, () => { const T = TOD[name]; g.fillStyle = lg(0, 0, 0, 2200, T.sky); g.fillRect(0, 0, 1400, 2200);
  if (name === 'dawn' || name === 'afternoon' || name === 'dusk') { g.fillStyle = rg(1000, 1500, 20, 700, [`rgba(${T.key},.75)`, `rgba(${T.key},0)`]); g.fillRect(0, 0, 1400, 2200); }
  g.filter = 'blur(14px)'; for (let i = 0; i < 260; i++) { const x = hash(i * 1.7) * 1400, y = hash(i * 2.3) * 1300 - 100, r = 40 + 120 * hash(i * 3.1); g.fillStyle = hexL(T.leaf, '#000000', hash(i * 5) * .5); g.beginPath(); g.ellipse(x, y, r, r * .45, hash(i * 7) * 3, 0, TAU); g.fill(); }
  for (let i = 0; i < 120; i++) { const x = hash(i * 4.1) * 1400, y = hash(i * 6.3) * 1200; g.fillStyle = `rgba(${T.key},${.15 + .35 * hash(i)})`; g.beginPath(); g.arc(x, y, 6 + 26 * hash(i * 9), 0, TAU); g.fill(); }   // light through the leaves
  g.fillStyle = hexL(T.amb, '#202020', .5); g.fillRect(0, 1400, 1400, 800); for (let i = 0; i < 14; i++) { g.fillStyle = `rgba(0,0,0,${.15 + .2 * hash(i)})`; g.fillRect(i * 110, 1350 + hash(i * 3) * 80, 90, 900); }   // a wall and a gate far behind
  g.filter = 'none'; }); }
function slBg(tod, px = 0, py = 0) { g.save(); g.translate(-160 + px, -140 + py); g.drawImage(slBgC(tod.a), 0, 0); if (tod.k > 0 && tod.b !== tod.a) { g.globalAlpha = tod.k; g.drawImage(slBgC(tod.b), 0, 0); } g.restore(); }
// ---- the car door: maroon paint, the window frame, the window glass reflecting the sky; the mirror on its arm ----
const slDoorC = () => pkC('door', 1400, 1300, () => { const PAINT = ['#b0303a', '#8a1c26', '#5a0e16', '#2e060a'];
  n3Piece([[0, 260, 1], [1400, 220, 1], [1400, 1300, 1], [0, 1300, 1]], PAINT, { gx: [0, 1400], sh: 18, sw: 50, sa: .5, inner: () => {
    g.fillStyle = lg(0, 260, 0, 520, ['rgba(255,236,220,.35)', 'rgba(255,236,220,0)']); g.fillRect(0, 230, 1400, 300);   // the shoulder line catching the sky
    nvLine([[0, 520], [1400, 486]], 6, 'rgba(0,0,0,.5)'); nvLine([[0, 514], [1400, 480]], 3, 'rgba(255,236,220,.35)');
    for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(255,255,255,${.02 + .03 * hash(i)})`; g.fillRect(hash(i * 1.3) * 1400, 260 + hash(i * 2.9) * 1040, 2, 2); }
    // the door handle
    n3Piece([[900, 600, 1], [1140, 592, 1], [1150, 640, 1], [906, 648, 1]], ['#e8eaee', '#9aa0a8', '#4a5058'], { lw: 4, sh: 4, sw: 10 }); } });
  // chrome strip along the window bottom
  n3Piece([[0, 236, 1], [1400, 196, 1], [1400, 230, 1], [0, 270, 1]], ['#f4f6fa', '#a8b0b8', '#5a6068'], { lw: 4, sh: 3, sw: 8 }); });
// the mirror: a black housing, a chrome rim, the glass. Returns the glass path in world space for clipping.
function slMirrorGlass(cx, cy, s) { const P = new Path2D(); P.ellipse(cx, cy, 250 * s, 160 * s, -.05, 0, TAU); return P; }
function slMirror(cx, cy, s, t, tod, o = {}) {
  // the arm to the door
  n3Piece([[cx + 220 * s, cy + 40 * s], [cx + 380 * s, cy + 90 * s], [cx + 400 * s, cy + 200 * s, 1], [cx + 300 * s, cy + 200 * s, 1], [cx + 200 * s, cy + 120 * s]], ['#3a3a40', '#1a1a1e', '#08080a'], { lw: 5, sh: 6, sw: 16, sa: .5 });
  // the housing
  const HP = []; for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; HP.push([cx + Math.cos(a) * 290 * s + (Math.cos(a) > 0 ? 30 * s : 0), cy + Math.sin(a) * 196 * s]); }
  n3Piece(HP, ['#4a4a52', '#26262c', '#0e0e12', '#050506'], { gx: [cx - 300 * s, cx + 330 * s], sh: 14, sw: 40, sa: .55, inner: () => { n3Soft(() => { g.strokeStyle = `rgba(${tod.key},.45)`; g.lineWidth = 18 * s; g.beginPath(); g.ellipse(cx, cy, 270 * s, 180 * s, 0, Math.PI * 1.1, Math.PI * 1.7); g.stroke(); }, 6); } });
  // the chrome rim
  g.save(); g.lineWidth = 16 * s; g.strokeStyle = lg(cx - 260 * s, cy - 170 * s, cx + 260 * s, cy + 170 * s, ['#f4f6fa', '#8a9098', '#e0e4ea', '#5a6068']); g.beginPath(); g.ellipse(cx, cy, 258 * s, 168 * s, -.05, 0, TAU); g.stroke(); g.lineWidth = 3; g.strokeStyle = N3.ink; g.beginPath(); g.ellipse(cx, cy, 266 * s, 176 * s, -.05, 0, TAU); g.stroke(); g.restore();
  // the glass: the sky and the leaves behind the camera, a little darker and cooler, then whatever is reflected
  const GP = slMirrorGlass(cx, cy, s); g.save(); g.clip(GP); g.fillStyle = lg(0, cy - 160 * s, 0, cy + 160 * s, tod.sky.map(c => hexL(c, '#203040', .25))); g.fillRect(cx - 300 * s, cy - 200 * s, 600 * s, 400 * s);
  g.filter = 'blur(6px)'; for (let i = 0; i < 30; i++) { const x = cx - 250 * s + hash(i * 1.3) * 500 * s, y = cy - 170 * s + hash(i * 2.7) * 160 * s, r = (20 + 60 * hash(i * 4)) * s; g.fillStyle = hexL(tod.leaf, '#000000', .3); g.beginPath(); g.ellipse(x, y, r, r * .5, hash(i) * 3, 0, TAU); g.fill(); } g.filter = 'none';
  if (o.inGlass) o.inGlass(GP);
  // glass sheen: two long soft streaks, edge darkening
  g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgba(255,255,255,.16)'; g.save(); g.translate(cx, cy); g.rotate(-.6); g.fillRect(-60 * s, -300 * s, 40 * s, 600 * s); g.fillRect(10 * s, -300 * s, 14 * s, 600 * s); g.restore(); g.globalCompositeOperation = 'source-over';
  g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = 40 * s; g.filter = 'blur(10px)'; g.stroke(GP); g.filter = 'none';
  if (o.smudge) { for (let i = 0; i < 18; i++) { const x = cx + 120 * s + hash(i * 3) * 110 * s, y = cy - 80 * s + hash(i * 5) * 160 * s; g.fillStyle = `rgba(230,220,210,${.2 * o.smudge})`; g.beginPath(); g.ellipse(x, y, 14 * s, 6 * s, hash(i) * 3, 0, TAU); g.fill(); } for (let i = 0; i < 7; i++) myFeather(cx + 140 * s + hash(i * 7) * 90 * s, cy - 60 * s + hash(i * 11) * 140 * s, .9 * s * o.smudge, hash(i) * 6, '#8a6440'); }
  g.restore(); g.save(); g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 3; g.stroke(GP); g.restore(); }
// the whole close-up: background (parallax), the door, the mirror, the bird on the ledge and its reflection. d = how far the bird has lunged toward the glass (0..1).
function slMirrorShot(t, tod, o = {}) { const MX = 430, MY = 900, S = 1.15, edge = MX + 250 * S;   // the glass's right edge, where the beaks meet
  slBg(tod, o.px || 0, o.py || 0); g.drawImage(slDoorC(), -160, 980);
  const d = o.d === undefined ? 0 : o.d, size = o.size || 520, bx = edge + size * .7 - d * size * .3, by = 1000, pose = o.pose || 'perch';
  slMirror(MX, MY, S, t, tod, { smudge: o.smudge, inGlass: GP => { if (o.noRefl) { if (o.ghost) o.ghost(); return; } g.save(); g.filter = 'blur(1.5px)'; g.globalAlpha = .9; maya(2 * edge - bx, by - 6, size, t, { pose, ph: o.ph, rot: -(o.rot || 0), eye: o.eye }); g.filter = 'none'; g.globalAlpha = 1; g.fillStyle = 'rgba(30,60,90,.18)'; g.fillRect(0, 0, 1400, 2000); g.restore(); } });
  if (!o.noBird) { g.save(); g.fillStyle = 'rgba(0,0,0,.35)'; g.filter = 'blur(8px)'; g.beginPath(); g.ellipse(bx + 20, by + size * .42, size * .3, 16, 0, 0, TAU); g.fill(); g.filter = 'none'; g.restore(); maya(bx, by, size, t, { pose, ph: o.ph, rot: o.rot, flip: 1, eye: o.eye, blood: o.blood }); }
  L(bx + 60, by - 260, 820, tod.key, 1, .18); L(MX, MY - 100, 700, tod.key, .7, .14); return { edge, bx, by }; }
// ---- the wide shot: the old sedan under the mango tree, the driveway ----
const slCarC = () => pkC('car', 1400, 900, () => { const P = ['#b0303a', '#8a1c26', '#5a0e16', '#2e060a'];
  n3Piece([[60, 520, 1], [120, 380], [360, 360], [480, 200], [880, 190], [1040, 360], [1300, 400], [1360, 520, 1], [1360, 640, 1], [60, 640, 1]], P, { gx: [60, 1360], sh: 14, sw: 40, sa: .5, inner: () => { nvLine([[120, 470], [1340, 470]], 4, 'rgba(255,236,220,.35)'); nvLine([[700, 380], [700, 640]], 3, 'rgba(0,0,0,.5)'); n3Piece([[910, 470, 1], [1000, 466, 1], [1004, 486, 1], [912, 490, 1]], ['#e8eaee', '#9aa0a8', '#4a5058'], { lw: 3 }); } });
  for (const [a, b] of [[[510, 220], [690, 216]], [[720, 216], [870, 214]]]) n3Piece([[a[0], a[1], 1], [b[0], b[1], 1], [b[0] + (b[0] > 800 ? 140 : 0), 360, 1], [a[0] - (a[0] < 600 ? 120 : 0), 362, 1]], ['#a8c4dc', '#5a7a9a', '#22344a'], { lw: 4, inner: () => { g.fillStyle = 'rgba(255,255,255,.25)'; g.beginPath(); g.moveTo(a[0] + 20, a[1] + 10); g.lineTo(a[0] + 60, a[1] + 10); g.lineTo(a[0] - 40, 350); g.lineTo(a[0] - 80, 350); g.fill(); } });
  n3Piece([[480, 300], [520, 290], [530, 330], [486, 336]], ['#3a3a40', '#1a1a1e', '#08080a'], { lw: 3 });   // the side mirror
  for (const wx_ of [300, 1120]) { circ(wx_, 640, 120, '#141416'); circ(wx_, 640, 120, N3.ink, 5); circ(wx_, 640, 60, '#9aa0a8'); circ(wx_, 640, 60, N3.ink, 4); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; nvLine([[wx_, 640], [wx_ + Math.cos(a) * 54, 640 + Math.sin(a) * 54]], 6, '#5a6068'); } } });
function slWide(t, tod, o = {}) { const px = o.px || 0; slBg(tod, px * .4, 0); g.save(); g.translate(px * .2, 0); g.fillStyle = lg(0, 1300, 0, 2200, [hexL(tod.amb, '#6a6660', .4), hexL(tod.amb, '#1a1816', .6)]); g.fillRect(-400, 1300, 1900, 1000);
  for (let i = 0; i < 20; i++) nvLine([[-400, 1360 + i * 40], [1500, 1360 + i * 40 + 10]], 1.5, 'rgba(0,0,0,.12)'); g.restore();
  pkPut(slCarC(), 540 + px * .7, 1240, .78, 0); g.fillStyle = 'rgba(0,0,0,.4)'; g.filter = 'blur(12px)'; g.beginPath(); g.ellipse(540 + px * .7, 1530, 560, 40, 0, 0, TAU); g.fill(); g.filter = 'none';
  // the mango canopy over the top, in front, swaying
  g.save(); g.translate(px * 1.2, 0); for (let i = 0; i < 70; i++) { const x = -200 + hash(i * 1.9) * 1500, y = -100 + hash(i * 3.3) * 520 + Math.sin(t * 1.2 + i) * 6, r = 50 + 90 * hash(i * 5); g.save(); g.translate(x, y); g.rotate(hash(i) * 3 + Math.sin(t + i) * .05); g.fillStyle = hexL(tod.leaf, '#000000', .3 + hash(i * 7) * .4); g.beginPath(); g.ellipse(0, 0, r, r * .38, 0, 0, TAU); g.fill(); nvLine([[-r, 0], [r, 0]], 2, 'rgba(0,0,0,.4)'); g.restore(); } nvLine([[-200, 200], [500, 120], [1300, 60]], 46, '#2a1a10'); g.restore();
  L(900, 300, 1200, tod.key, 1, .2); }
// ---- the ground under the door: cement, the tyre, the bird ----
function slGround(t, tod, o = {}) { g.fillStyle = lg(0, 0, 0, 1920, [hexL(tod.amb, '#3a3632', .3), hexL(tod.amb, '#14120f', .5)]); g.fillRect(-400, -400, 1900, 2800);
  for (let i = 0; i < 5000; i++) { g.fillStyle = hash(i) > .5 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.12)'; g.fillRect(hash(i * 1.7) * 1080, 600 + hash(i * 2.3) * 1400, 3, 3); } nvLine([[-100, 1500], [1200, 1440]], 4, 'rgba(0,0,0,.4)');
  // the door bottom and the tyre over the top of the frame
  g.save(); g.translate(0, -560); g.drawImage(slDoorC(), -200, -200); g.restore(); circ(980, 520, 300, '#141416'); circ(980, 520, 300, N3.ink, 6); circ(980, 520, 150, '#7a8088'); circ(980, 520, 150, N3.ink, 5);
  for (let i = 0; i < 9; i++) myFeather(260 + hash(i * 3) * 600, 1120 + hash(i * 7) * 300, 1.4, hash(i) * 6, i % 2 ? '#8a6440' : '#c8b89c');
  L(540, 1100, 900, tod.key, 1, .15); }
// ---- a framed mirror on a wall (bathroom, office): the glass shows a reflection drawn by refl(), a frame around it ----
function slWallMirror(cx, cy, w, h, t, refl, frame = ['#c8a050', '#9a7430', '#5a420e']) { n3Piece(pkR(cx - w / 2 - 30, cy - h / 2 - 30, w + 60, h + 60), frame, { lw: 5, sh: 8, sw: 22, sa: .5 }); const GP = new Path2D(); GP.rect(cx - w / 2, cy - h / 2, w, h);
  g.save(); g.clip(GP); g.fillStyle = lg(0, cy - h / 2, 0, cy + h / 2, ['#5a6470', '#2a323c', '#14181e']); g.fillRect(cx - w / 2, cy - h / 2, w, h); refl(); g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgba(255,255,255,.1)'; g.save(); g.translate(cx, cy); g.rotate(-.6); g.fillRect(-w * .2, -h, w * .1, h * 2); g.restore(); g.restore(); g.strokeStyle = N3.ink; g.lineWidth = 4; g.stroke(GP); }
// a head-and-shoulders silhouette (the viewer, a rival) with two faint eyes
function slShadowPerson(x, y, s, a = 1, eyes = 0) { g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= a; g.fillStyle = '#07080a'; g.beginPath(); g.ellipse(0, -170, 92, 112, 0, 0, TAU); g.fill(); g.beginPath(); g.moveTo(-60, -70); g.quadraticCurveTo(-240, -40, -260, 160); g.lineTo(260, 160); g.quadraticCurveTo(240, -40, 60, -70); g.fill(); if (eyes) { g.fillStyle = `rgba(255,70,60,${eyes})`; g.beginPath(); g.ellipse(-32, -180, 12, 5, 0, 0, TAU); g.ellipse(32, -180, 12, 5, 0, 0, TAU); g.fill(); } g.strokeStyle = 'rgba(160,190,230,.35)'; g.lineWidth = 4; g.beginPath(); g.ellipse(0, -170, 92, 112, 0, Math.PI * 1.1, Math.PI * 1.6); g.stroke(); g.restore(); }
// ---- the field-guide plate: birds at a window, the territory circle, handwritten notes ----
const slPlateC = () => pkC('plate', 1080, 1920, () => { g.fillStyle = lg(0, 0, 0, 1920, ['#efe3c8', '#e2d2b0', '#c8b48e']); g.fillRect(0, 0, 1080, 1920); for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(120,90,50,${.03 + .05 * hash(i)})`; g.fillRect(hash(i * 1.3) * 1080, hash(i * 2.1) * 1920, 2, 2); }
  g.strokeStyle = 'rgba(90,60,30,.6)'; g.lineWidth = 3; g.strokeRect(60, 60, 960, 1800);
  // a window pane with two birds facing their reflections
  n3Piece(pkR(180, 560, 720, 520), ['#d8e4ea', '#a8bcc8', '#6a7e8c'], { lw: 5, inner: () => { nvLine([[540, 560], [540, 1080]], 14, '#6a5a44'); nvLine([[180, 820], [900, 820]], 14, '#6a5a44'); } });
  g.save(); g.translate(470, 700); g.scale(-200, 200); mayaDraw({ pose: 'lunge', open: .7, bill: .8, ruffle: 1 }); g.restore(); g.save(); g.globalAlpha = .45; g.translate(270, 700); g.scale(200, 200); mayaDraw({ pose: 'lunge', open: .7, bill: .8 }); g.restore();
  g.setLineDash([16, 12]); g.strokeStyle = 'rgba(160,40,30,.7)'; g.lineWidth = 5; g.beginPath(); g.ellipse(540, 1400, 380, 200, 0, 0, TAU); g.stroke(); g.setLineDash([]);
  g.save(); g.translate(540, 1400); g.scale(-220, 220); mayaDraw({ pose: 'perch' }); g.restore();
  g.fillStyle = '#4a3420'; g.font = '600 64px Caveat'; g.textAlign = 'center'; g.fillText('Passer montanus', 540, 300); g.font = '600 50px Caveat'; g.fillText('"ang kalaban sa salamin"', 540, 380); g.fillText('teritoryo', 540, 1660); g.font = '600 44px Caveat'; g.fillText('tumutuka sa sariling repleksyon', 540, 1160); });
