// ================= THE NARRATOR v3 (high detail). A heavy-set man in a long charcoal overcoat over a slate pinstripe suit, hands deep in the overcoat pockets, red tie, fedora tilted a touch.
// Only the lower face shows; the brim throws the eyes into shadow, with two faint glints.
// Drawn like the daga props, but with full form: every piece gets (1) a shared lamp gradient across the whole figure, (2) its cloth texture, (3) cast shadows from the pieces above it,
// (4) a soft dark band inside its right and lower edges and a warm band inside its left and upper edges, (5) folds as soft shadow + crisp crease + light ridge, (6) a 5 px ink outline.
// Corners are sharp where tailoring is sharp (points flagged [x, y, 1]) and round elsewhere. The head is a separate layer so it can nod and turn slightly.
// narratorVec3(x, y, s, t, {talk, nod}) puts his feet at (x, y); s = 1 is about 2350 px tall. =================
const N3 = { ink: '#0c0907' };
function n3Path(pts) { const P = new Path2D(), n = pts.length, mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const s0 = pts[0][2] ? pts[0] : (pts[n - 1][2] ? pts[n - 1] : mid(pts[n - 1], pts[0])); P.moveTo(s0[0], s0[1]);
  for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n]; if (p[2]) P.lineTo(p[0], p[1]); else { const m = q[2] ? q : mid(p, q); P.quadraticCurveTo(p[0], p[1], m[0], m[1]); } }
  P.closePath(); return P; }
const n3M = pts => pts.map(p => [1000 - p[0], p[1], p[2]]).reverse();
const n3Cast = (P, dx, dy, a = .5, blur = 10) => { g.save(); g.translate(dx, dy); g.filter = `blur(${blur}px)`; g.fillStyle = `rgba(0,0,0,${a})`; g.fill(P); g.restore(); };
const n3Soft = (fn, blur) => { g.save(); g.filter = `blur(${blur}px)`; fn(); g.restore(); };
function n3Fold(pts, w = 10, a = .5) { n3Soft(() => nvLine(pts, w * 2.2, `rgba(0,0,0,${a})`), 6); nvLine(pts, 2.2, 'rgba(0,0,0,.7)'); g.save(); g.translate(-w * .9, -2); n3Soft(() => nvLine(pts, w * .8, 'rgba(255,240,220,.11)'), 3); g.restore(); }
function n3Speck(x0, y0, x1, y1, n, seed, dark = 1) { for (let i = 0; i < n; i++) { g.fillStyle = dark ? `rgba(0,0,0,${.08 + .12 * hash(i * 3.1 + seed)})` : `rgba(255,244,230,${.03 + .06 * hash(i * 3.1 + seed)})`; g.fillRect(x0 + hash(i * 1.7 + seed) * (x1 - x0), y0 + hash(i * 2.9 + seed) * (y1 - y0), 1.4, 1.4); } }
function n3Piece(pts, cols, o = {}) { const P = n3Path(pts), [x0, y0, x1, y1] = nvBox(pts), gx = o.gx || [x0, x1];
  g.save(); g.fillStyle = lg(gx[0], 0, gx[1], 0, cols); g.fill(P); g.clip(P);
  if (o.tex === 'wool') { hatch(x0 - 20, y0 - 20, x1 + 20, y1 + 20, 5, .9, 'rgba(0,0,0,.10)', 1.2); hatch(x0 - 20, y0 - 20, x1 + 20, y1 + 20, 5, -.9, 'rgba(255,255,255,.03)', 1);
    const [ax, ay] = o.pinAt || [500, 1200]; g.save(); g.translate(ax, ay); g.rotate(o.pin || 0); g.strokeStyle = 'rgba(214,220,242,.2)'; g.lineWidth = 1.6; g.beginPath(); for (let k = -40; k <= 40; k++) { g.moveTo(k * 30, -1600); g.lineTo(k * 30, 1600); } g.stroke(); g.restore(); }
  if (o.tex === 'coat') { hatch(x0 - 20, y0 - 20, x1 + 20, y1 + 20, 7, 1.1, 'rgba(0,0,0,.13)', 1.4); hatch(x0 - 20, y0 - 20, x1 + 20, y1 + 20, 7, -1.1, 'rgba(255,240,225,.04)', 1.2); n3Speck(x0, y0, x1, y1, Math.round((x1 - x0) * (y1 - y0) / 220), x0 + y0); }
  if (o.tex === 'felt') { n3Speck(x0, y0, x1, y1, Math.round((x1 - x0) * (y1 - y0) / 60), x0 + y0); n3Speck(x0, y0, x1, y1, Math.round((x1 - x0) * (y1 - y0) / 240), x0 * 2 + y0, 0); }
  if (o.inner) o.inner(P);
  if (!o.flat) { const sh = o.sh === undefined ? 16 : o.sh; g.save(); g.translate(-sh, -sh * .5); g.filter = `blur(${o.blur || 14}px)`; g.strokeStyle = `rgba(0,0,0,${o.sa === undefined ? .5 : o.sa})`; g.lineWidth = o.sw || 44; g.stroke(P); g.restore();
    g.save(); g.translate(10, 5); g.filter = 'blur(7px)'; g.strokeStyle = `rgba(255,234,204,${o.la === undefined ? .15 : o.la})`; g.lineWidth = 16; g.stroke(P); g.restore(); }
  g.restore(); g.strokeStyle = N3.ink; g.lineWidth = o.lw || 5; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(P); return P; }

// ---------------- the body ----------------
const NAR3B = paint(mk(1000, 2400), () => { const COAT = ['#6a625a', '#453f39', '#25211e', '#141211'], SUIT = ['#69708f', '#444a66', '#2a2e42', '#1a1c28'], GX = [120, 880];
  const wool = (pts, o = {}) => n3Piece(pts, SUIT, { gx: GX, tex: 'wool', ...o }), coat = (pts, o = {}) => n3Piece(pts, COAT, { gx: GX, tex: 'coat', ...o });
  const coatL = [[446, 536, 1], [336, 562], [236, 604], [196, 700], [180, 1000], [166, 1400], [154, 1766, 1], [350, 1780, 1], [358, 1400], [378, 1040], [410, 760], [438, 610]], coatR = n3M(coatL);
  const jackL = [[452, 548, 1], [330, 590], [304, 760], [312, 1000], [322, 1250], [334, 1340, 1], [440, 1350], [480, 1300], [497, 1140], [503, 1012, 1], [480, 800], [460, 650]], jackR = n3M(jackL);
  const PcoatL = n3Path(coatL), PjackL = n3Path(jackL), PjackR = n3Path(jackR);
  const lapL = [[454, 548, 1], [420, 566], [394, 612], [342, 602, 1], [352, 680], [400, 800], [458, 930], [501, 1008, 1], [479, 800], [461, 650]], PlapL = n3Path(lapL), PlapR = n3Path(n3M(lapL));
  const clapL = [[446, 536, 1], [404, 548], [306, 612], [262, 700, 1], [300, 744], [356, 900], [378, 1040, 1], [404, 780], [436, 612]], PclapL = n3Path(clapL);
  // the coat's collar standing behind the neck
  n3Piece([[404, 516, 1], [596, 516, 1], [632, 584, 1], [368, 584, 1]], ['#2e2925', '#1a1715', '#0e0c0b'], { tex: 'coat', sa: .6 });
  // ---- shoes: black oxfords, cap toes, the right foot turned out ----
  for (const [pts, cx, tw] of [[[[334, 2258, 1], [484, 2258, 1], [496, 2300], [498, 2332], [476, 2348], [340, 2350], [312, 2334], [318, 2296]], 408, 0], [[[526, 2258, 1], [680, 2258, 1], [708, 2292], [744, 2322], [740, 2346], [556, 2350], [528, 2334], [522, 2296]], 620, 14]])
    n3Piece(pts, ['#5a4636', '#2a1c14', '#0c0806'], { sh: 10, sw: 26, sa: .6, la: .1, inner: () => { g.fillStyle = 'rgba(255,238,214,.5)'; g.beginPath(); g.ellipse(cx - 16 + tw, 2306, 34, 8, -.06, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.ellipse(cx - 26 + tw, 2302, 10, 3, -.06, 0, TAU); g.fill();
      nvLine([[cx - 52 + tw, 2292], [cx + tw, 2284], [cx + 56 + tw, 2294]], 2.6, 'rgba(0,0,0,.7)'); for (let i = 0; i < 3; i++) nvLine([[cx - 16, 2266 + i * 7], [cx + 16, 2266 + i * 7]], 2, 'rgba(210,200,190,.45)'); g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(cx - 90, 2338, 200, 12); } });
  // ---- trousers: a pressed crease, soft folds at the knee, the break over the shoe, the jacket's shadow at the top ----
  const leg = (pts, cx, kx, out) => wool(pts, { inner: () => { g.fillStyle = lg(0, 1300, 0, 1560, ['rgba(0,0,0,.6)', 'rgba(0,0,0,0)']); g.fillRect(300, 1300, 400, 260);
    n3Soft(() => nvLine([[cx + 26 * out, 1420], [cx + 30 * out, 1800], [cx + 22 * out, 2250]], 44, 'rgba(0,0,0,.2)'), 14);            // the far side of the leg turning away
    nvLine([[cx, 1380], [cx + 2, 1800], [cx + 4 * out, 2256]], 2.4, 'rgba(232,236,255,.32)'); nvLine([[cx + 4, 1380], [cx + 6, 1800], [cx + 4 * out + 4, 2256]], 2, 'rgba(0,0,0,.4)');   // the crease: a lit ridge and its shadow
    n3Fold([[kx - 46, 1790], [kx, 1812], [kx + 40, 1796]], 7, .35); n3Fold([[kx - 30, 1846], [kx + 10, 1858]], 5, .25);                // knee
    n3Fold([[cx - 58, 2206], [cx, 2232], [cx + 58, 2208]], 9, .45); n3Fold([[cx - 50, 2158], [cx - 6, 2178], [cx + 30, 2166]], 6, .3); } });   // the break
  leg([[498, 1300, 1], [318, 1300, 1], [306, 1500], [318, 1800], [330, 2000], [330, 2272, 1], [486, 2272, 1], [484, 2000], [492, 1700], [498, 1420, 1]], 408, 406, -1);
  leg([[502, 1300, 1], [684, 1300, 1], [698, 1500], [692, 1800], [684, 2000], [684, 2272, 1], [524, 2272, 1], [518, 2000], [508, 1700], [502, 1420, 1]], 604, 606, 1);
  // ---- neck: thick, the jaw's shadow across it, the sternomastoids, the Adam's apple ----
  n3Piece([[424, 430, 1], [576, 430, 1], [590, 560], [500, 584], [410, 560]], ['#e6c2a0', '#c99a78', '#93664c'], { sa: .45, inner: () => { g.fillStyle = lg(0, 440, 0, 540, ['rgba(40,18,10,.85)', 'rgba(40,18,10,.55)', 'rgba(40,18,10,0)']); g.fillRect(420, 430, 160, 120);
    nvLine([[462, 470], [476, 520], [492, 552]], 2.4, 'rgba(90,46,30,.5)'); nvLine([[538, 470], [524, 520], [508, 552]], 2.4, 'rgba(90,46,30,.5)'); g.fillStyle = 'rgba(255,232,206,.25)'; g.beginPath(); g.ellipse(497, 520, 9, 14, 0, 0, TAU); g.fill(); } });
  // ---- shirt, tie ----
  n3Piece([[440, 540, 1], [560, 540, 1], [506, 1016, 1], [494, 1016, 1]], ['#fbf6ea', '#e6dcc6', '#b6ac94'], { sa: .25, sw: 24, inner: () => { n3Cast(PlapL, 12, 8, .45, 8); nvLine([[500, 600], [500, 1000]], 1.6, 'rgba(120,108,88,.45)'); for (let i = 0; i < 4; i++) circ(500, 660 + i * 84, 4, 'rgba(150,138,116,.8)'); } });
  n3Piece([[486, 604, 1], [514, 604, 1], [534, 900], [500, 968, 1], [468, 900]], ['#b02a32', '#7c161e', '#4a0a10'], { sa: .4, sw: 20, sh: 8, inner: () => { hatch(440, 590, 560, 980, 20, -.72, 'rgba(0,0,0,.3)', 7); hatch(440, 590, 560, 980, 20, -.72, 'rgba(255,170,160,.14)', 1.6); g.fillStyle = lg(0, 600, 0, 660, ['rgba(0,0,0,.45)', 'rgba(0,0,0,0)']); g.fillRect(460, 600, 80, 60); } });
  rr(466, 772, 70, 9, 4); g.fillStyle = lg(466, 0, 536, 0, ['#f6e2a0', '#c8a04a', '#7a5a1c']); g.fill(); g.strokeStyle = N3.ink; g.lineWidth = 2; g.stroke();   // tie bar
  // ---- the suit jacket: two fronts fastened at one button, cut away below it; then the peak lapels ----
  const jk = (pts, pin) => wool(pts, { pin, pinAt: [500, 1000], inner: () => { n3Cast(PcoatL, 22, 10, .5, 14); n3Fold([[500, 1012], [440, 968], [372, 944]], 7, .35); n3Fold([[500, 1016], [450, 1090], [420, 1170]], 6, .28); } });
  jk(jackL, .015); n3Piece(jackR, SUIT, { gx: GX, tex: 'wool', pin: -.015, pinAt: [500, 1000], inner: () => { n3Cast(PjackL, 8, 4, .35, 6); n3Fold([[500, 1012], [560, 968], [628, 944]], 7, .35); n3Fold([[500, 1016], [550, 1090], [580, 1170]], 6, .28); } });
  for (const sd of [-1, 1]) { const X = v => 500 + sd * (v - 500); nvLine([[X(336), 1196], [X(440), 1188]], 4.5, N3.ink); nvLine([[X(338), 1206], [X(440), 1198]], 1.6, 'rgba(220,226,246,.25)'); }   // flap pockets
  n3Piece(lapL, ['#868db2', '#5a6082', '#383c54'], { gx: [300, 700], tex: 'wool', pin: .34, pinAt: [400, 800], lw: 4, sh: 8, sw: 22, sa: .4, inner: () => nvLine([[394, 612], [432, 638]], 3.4, N3.ink) });
  n3Piece(n3M(lapL), ['#868db2', '#5a6082', '#383c54'], { gx: [300, 700], tex: 'wool', pin: -.34, pinAt: [600, 800], lw: 4, sh: 8, sw: 22, sa: .5, inner: () => { n3Cast(PlapL, 10, 6, .3, 6); nvLine([[606, 612], [568, 638]], 3.4, N3.ink); } });
  g.fillStyle = '#0c0c10'; g.beginPath(); g.arc(500, 1014, 12, 0, TAU); g.fill(); g.strokeStyle = 'rgba(214,220,242,.5)'; g.lineWidth = 2; g.stroke(); for (const [dx, dy] of [[-4, -4], [4, -4], [-4, 4], [4, 4]]) circ(500 + dx, 1014 + dy, 1.6, 'rgba(200,206,230,.6)');
  // shirt collar leaves and the tie knot with its dimple
  for (const sd of [-1, 1]) n3Piece([[500, 566, 1], [500 + sd * 50, 526, 1], [500 + sd * 68, 560], [500 + sd * 52, 618, 1], [500 + sd * 12, 592]], ['#fffaf0', '#ece2cc', '#c2b8a0'], { gx: [430, 570], sa: .25, sw: 14, sh: 5, lw: 3.5 });
  n3Piece([[480, 562, 1], [520, 562, 1], [515, 606, 1], [485, 606, 1]], ['#b8303a', '#84181f', '#520c12'], { sa: .35, sw: 12, sh: 5, lw: 3.5, inner: () => nvLine([[500, 580], [500, 606]], 3, 'rgba(40,0,4,.6)') });
  n3Piece([[598, 662, 1], [690, 650, 1], [693, 668, 1], [601, 680, 1]], ['#fbf6ea', '#d8ceb6', '#b0a68c'], { flat: 1, lw: 2.5 }); nvLine([[601, 676], [693, 664]], 4, N3.ink);   // pocket square
  // ---- the overcoat: two long fronts hanging open, deep folds from the shoulders, a slanted welt pocket each side ----
  const cpanel = (pts, sd) => coat(pts, { sw: 60, sh: 20, inner: () => { const X = v => 500 + sd * (v - 500);
    n3Fold([[X(250), 700], [X(236), 1100], [X(214), 1600]], 16, .4); n3Fold([[X(318), 760], [X(310), 1200], [X(290), 1700]], 12, .3); n3Fold([[X(380), 1060], [X(366), 1400], [X(356), 1760]], 8, .3);
    g.fillStyle = lg(0, 1560, 0, 1780, ['rgba(0,0,0,0)', 'rgba(0,0,0,.4)']); g.fillRect(140, 1560, 720, 230); nvLine([[X(158), 1742], [X(348), 1754]], 2, 'rgba(255,240,220,.14)'); } });
  cpanel(coatL, 1); cpanel(coatR, -1);
  for (const sd of [-1, 1]) { const X = v => 500 + sd * (v - 500); for (const by of [1090, 1290, 1490]) { if (sd > 0) { nvLine([[X(396), by], [X(372), by + 2]], 3, 'rgba(0,0,0,.75)'); } else { g.fillStyle = '#17130f'; g.beginPath(); g.arc(X(388), by, 17, 0, TAU); g.fill(); g.strokeStyle = 'rgba(190,176,160,.45)'; g.lineWidth = 2.4; g.stroke(); for (const [dx, dy] of [[-5, -5], [5, -5], [-5, 5], [5, 5]]) circ(X(388) + dx, by + dy, 2, 'rgba(180,166,150,.6)'); } } }
  // the coat's wide lapels
  n3Piece(clapL, ['#7a7168', '#514a43', '#2c2824'], { gx: [200, 800], tex: 'coat', lw: 4.5, sh: 10, sw: 30, sa: .45, inner: () => nvLine([[306, 612], [352, 650]], 4, N3.ink) });
  n3Piece(n3M(clapL), ['#7a7168', '#514a43', '#2c2824'], { gx: [200, 800], tex: 'coat', lw: 4.5, sh: 10, sw: 30, sa: .55, inner: () => nvLine([[694, 612], [648, 650]], 4, N3.ink) });
  // ---- sleeves: arms in the coat, elbows a little out, the hands pushed into the pockets ----
  for (const sd of [-1, 1]) { const X = v => 500 + sd * (v - 500), S = [[240, 600, 1], [200, 628], [170, 800], [160, 960], [170, 1100], [204, 1232], [234, 1296, 1], [318, 1254, 1], [292, 1130], [270, 1000], [272, 860], [286, 720], [298, 652, 1]].map(p => [X(p[0]), p[1], p[2]]);
    // the pocket mouth and the fist pushing the cloth out below it
    n3Soft(() => { g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(X(292), 1352, 62, 50, 0, 0, TAU); g.fill(); }, 14); n3Soft(() => { g.fillStyle = 'rgba(255,236,210,.08)'; g.beginPath(); g.ellipse(X(280), 1334, 40, 30, 0, 0, TAU); g.fill(); }, 10);
    coat(S, { lw: 4, sw: 50, sh: 18, sa: sd > 0 ? .5 : .62, inner: () => { n3Fold([[X(150), 940], [X(196), 968], [X(248), 952]], 9, .45); n3Fold([[X(160), 1004], [X(204), 1024], [X(250), 1012]], 7, .35); n3Fold([[X(176), 880], [X(216), 900]], 6, .3);
      n3Fold([[X(222), 1160], [X(262), 1150], [X(292), 1166]], 6, .3);  nvLine([[X(238), 1270], [X(312), 1236]], 2.4, 'rgba(0,0,0,.55)'); circ(X(248), 1244, 7, '#17130f'); } });
    nvLine([[X(214), 1300], [X(330), 1246]], 6, N3.ink); nvLine([[X(218), 1312], [X(332), 1258]], 2, 'rgba(255,240,220,.16)'); }
  // light over the whole figure: the lamp from the upper left, a cool rim from the right, the legs falling into the dark
  g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = rg(260, 500, 40, 1300, ['rgba(255,214,160,.22)', 'rgba(255,200,140,.06)', 'rgba(0,0,0,0)']); g.fillRect(0, 0, 1000, 2400);
  g.fillStyle = lg(700, 0, 900, 0, ['rgba(130,170,255,0)', 'rgba(130,170,255,.13)']); g.fillRect(0, 0, 1000, 2400); g.fillStyle = lg(0, 1500, 0, 2400, ['rgba(0,0,0,0)', 'rgba(0,0,0,.45)']); g.fillRect(0, 0, 1000, 2400); g.restore(); });

// ---------------- the head and the hat (a separate layer, same coordinates) ----------------
const NAR3H = paint(mk(1000, 640), () => { const SK = ['#f0d2b0', '#d4a682', '#9c6e52'];
  // ears
  for (const sd of [-1, 1]) n3Piece([[500 + sd * 112, 318], [500 + sd * 134, 310], [500 + sd * 140, 346], [500 + sd * 132, 392], [500 + sd * 112, 400]], SK, { gx: [370, 630], sh: 6, sw: 14, sa: .5, lw: 4, inner: () => { nvLine([[500 + sd * 128, 326], [500 + sd * 132, 356], [500 + sd * 124, 384]], 2.4, 'rgba(100,50,34,.6)'); g.fillStyle = 'rgba(70,30,20,.45)'; g.beginPath(); g.ellipse(500 + sd * 122, 360, 5, 14, 0, 0, TAU); g.fill(); } });
  // the face: broad cheekbones, a square jaw, a strong chin
  n3Piece([[388, 250], [384, 340], [392, 402], [414, 444], [454, 478], [500, 490], [546, 478], [586, 444], [608, 402], [616, 340], [612, 250]], SK, { gx: [384, 616], sh: 12, sw: 36, sa: .42, inner: () => {
    // planes: the hollow under each cheekbone, the jaw muscle, the shadow side of the nose, under the lower lip, the chin's ball
    n3Soft(() => { g.fillStyle = 'rgba(120,64,44,.4)'; g.beginPath(); g.ellipse(432, 418, 20, 38, .5, 0, TAU); g.fill(); g.fillStyle = 'rgba(100,52,36,.5)'; g.beginPath(); g.ellipse(572, 418, 22, 40, -.5, 0, TAU); g.fill();
      g.fillStyle = 'rgba(110,58,40,.45)'; g.beginPath(); g.ellipse(520, 372, 9, 26, -.1, 0, TAU); g.fill(); g.beginPath(); g.ellipse(500, 456, 26, 6, 0, 0, TAU); g.fill();
      g.fillStyle = 'rgba(255,238,216,.4)'; g.beginPath(); g.ellipse(494, 474, 20, 9, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(430, 388, 16, 12, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(492, 366, 6, 22, 0, 0, TAU); g.fill(); }, 7);
    // stubble: a blue-grey shade over the jaw and the upper lip, then the dots
    n3Soft(() => { g.fillStyle = 'rgba(60,66,84,.2)'; g.beginPath(); g.moveTo(396, 404); g.quadraticCurveTo(420, 470, 500, 488); g.quadraticCurveTo(580, 470, 604, 404); g.quadraticCurveTo(560, 448, 500, 452); g.quadraticCurveTo(440, 448, 396, 404); g.fill(); g.beginPath(); g.ellipse(500, 416, 42, 8, 0, 0, TAU); g.fill(); }, 6);
    for (let i = 0; i < 1700; i++) { const x = 394 + hash(i * 1.3) * 212, y = 402 + hash(i * 2.7) * 88, ax = Math.abs(x - 500), lim = 488 - 60 * (ax / 110) ** 2; if (y > lim) continue; const ok = y > 452 || (y > 408 && y < 424 && ax < 46) || (ax > 60 + (452 - y) * .5 && y > 404); if (!ok) continue; g.fillStyle = `rgba(40,30,30,${.2 + .3 * hash(i * 5.1)})`; g.fillRect(x, y, 1.5, 1.5); }
    // the brim's shadow: black over the eyes, its edge curved like the brim, fading out over the nose
    n3Soft(() => { g.fillStyle = 'rgba(14,7,6,.96)'; g.beginPath(); g.moveTo(370, 230); g.lineTo(630, 230); g.lineTo(630, 346); g.quadraticCurveTo(500, 392, 370, 346); g.closePath(); g.fill(); }, 9);
    g.fillStyle = 'rgba(255,214,170,.5)'; g.beginPath(); g.ellipse(452, 334, 4, 2.4, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(546, 334, 4, 2.4, 0, 0, TAU); g.fill();   // two glints in the dark
    nvLine([[436, 342], [454, 346], [470, 342]], 1.6, 'rgba(120,70,50,.3)'); nvLine([[530, 342], [546, 346], [564, 342]], 1.6, 'rgba(120,70,50,.3)'); } });
  // nose: the ball, the wings, the nostrils; the philtrum; the folds from the nose to the mouth
  nvLine([[478, 386], [470, 398], [480, 408]], 3, 'rgba(90,44,28,.85)'); nvLine([[522, 386], [530, 398], [520, 408]], 3, 'rgba(90,44,28,.85)'); nvLine([[484, 408], [500, 414], [516, 408]], 2.4, 'rgba(90,44,28,.6)');
  g.fillStyle = '#3a1a10'; for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(500 + sd * 11, 404, 7, 3.6, sd * .3, 0, TAU); g.fill(); }
  g.fillStyle = 'rgba(255,240,222,.55)'; g.beginPath(); g.ellipse(492, 392, 8, 6, 0, 0, TAU); g.fill();
  nvLine([[494, 416], [493, 424]], 1.8, 'rgba(100,50,34,.5)'); nvLine([[506, 416], [507, 424]], 1.8, 'rgba(100,50,34,.5)');
  nvLine([[468, 404], [452, 430], [450, 452]], 2.4, 'rgba(100,50,34,.5)'); nvLine([[532, 404], [548, 430], [550, 452]], 2.6, 'rgba(100,50,34,.6)');
  // mouth: a firm line with a slight smirk on his left, the upper lip thin and dark, the lower lip fuller with a catch of light
  g.fillStyle = '#8e5444'; g.beginPath(); g.moveTo(462, 433); g.quadraticCurveTo(484, 423, 500, 427); g.quadraticCurveTo(516, 423, 540, 430); g.quadraticCurveTo(500, 437, 462, 433); g.fill();
  g.fillStyle = '#b07060'; g.beginPath(); g.moveTo(466, 435); g.quadraticCurveTo(500, 454, 537, 432); g.quadraticCurveTo(500, 440, 466, 435); g.fill();
  nvLine([[460, 434], [500, 437], [542, 429]], 3, '#2a100a'); nvLine([[542, 429], [548, 425]], 2.4, '#2a100a'); g.fillStyle = 'rgba(255,236,220,.4)'; g.beginPath(); g.ellipse(492, 443, 14, 3, 0, 0, TAU); g.fill();
  nvLine([[482, 458], [500, 461], [518, 458]], 2, 'rgba(100,50,34,.5)'); nvLine([[500, 472], [499, 484]], 2, 'rgba(100,50,34,.45)');
  nvLine([[404, 400], [414, 442]], 2.2, 'rgba(100,50,34,.35)'); nvLine([[596, 400], [586, 442]], 2.4, 'rgba(100,50,34,.45)');
  // ---- the fedora, tilted a touch: the brim, the crown with its centre crease and front pinches, a grosgrain band with a flat bow ----
  g.save(); g.translate(500, 270); g.rotate(-.045); g.translate(-500, -270); const FELT = ['#6e665e', '#48413b', '#26221f', '#151312'];
  const BR = new Path2D(); BR.ellipse(500, 264, 268, 52, 0, 0, TAU);
  g.save(); g.fillStyle = lg(232, 0, 768, 0, FELT); g.fill(BR); g.clip(BR); n3Speck(232, 212, 768, 316, 2600, 5); n3Speck(232, 212, 768, 316, 600, 9, 0);
  n3Soft(() => { g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 30; g.beginPath(); g.ellipse(500, 262, 262, 46, 0, Math.PI, TAU); g.stroke(); g.strokeStyle = 'rgba(255,236,210,.2)'; g.lineWidth = 14; g.beginPath(); g.ellipse(500, 270, 250, 40, 0, .5, 2.6); g.stroke(); }, 8);
  g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = 2.4; g.beginPath(); g.ellipse(500, 264, 256, 44, 0, 0, TAU); g.stroke(); g.restore(); g.strokeStyle = N3.ink; g.lineWidth = 5; g.stroke(BR);
  n3Piece([[304, 262, 1], [308, 176], [330, 106], [380, 70], [440, 62], [500, 86], [560, 62], [620, 70], [670, 106], [692, 176], [696, 262, 1], [600, 288], [500, 296], [400, 288]], FELT, { gx: [300, 700], tex: 'felt', sh: 18, sw: 50, sa: .5, inner: () => {
    n3Soft(() => { g.fillStyle = 'rgba(0,0,0,.5)'; g.beginPath(); g.ellipse(502, 130, 16, 64, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(0,0,0,.38)'; g.beginPath(); g.ellipse(404, 140, 22, 50, .25, 0, TAU); g.fill(); g.beginPath(); g.ellipse(598, 140, 22, 50, -.25, 0, TAU); g.fill();
      g.fillStyle = 'rgba(255,238,214,.16)'; g.beginPath(); g.ellipse(452, 110, 18, 44, .1, 0, TAU); g.fill(); g.beginPath(); g.ellipse(352, 150, 14, 50, .12, 0, TAU); g.fill(); }, 9);
    nvLine([[500, 88], [505, 130], [500, 176]], 2.6, 'rgba(0,0,0,.65)');
    // the band
    g.beginPath(); g.moveTo(300, 204); g.quadraticCurveTo(500, 240, 700, 204); g.lineTo(700, 270); g.quadraticCurveTo(500, 304, 300, 270); g.closePath(); g.fillStyle = lg(300, 0, 700, 0, ['#2a2622', '#141210', '#080706']); g.fill();
    for (let i = 0; i < 9; i++) { g.strokeStyle = 'rgba(255,240,220,.05)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(300, 210 + i * 6); g.quadraticCurveTo(500, 246 + i * 6, 700, 210 + i * 6); g.stroke(); }
    g.strokeStyle = 'rgba(210,200,190,.3)'; g.lineWidth = 2; g.beginPath(); g.moveTo(300, 206); g.quadraticCurveTo(500, 242, 700, 206); g.stroke(); } });
  n3Piece([[322, 214, 1], [366, 222, 1], [362, 280, 1], [320, 270, 1]], ['#26221e', '#12100e', '#080706'], { flat: 1, lw: 3 }); nvLine([[344, 218], [342, 276]], 3, 'rgba(0,0,0,.8)'); nvLine([[330, 222], [328, 268]], 1.6, 'rgba(255,240,220,.12)');   // the bow
  g.restore();
  // lamp and rim over the head
  g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = rg(330, 240, 30, 420, ['rgba(255,214,160,.2)', 'rgba(0,0,0,0)']); g.fillRect(0, 0, 1000, 640); g.fillStyle = lg(640, 0, 780, 0, ['rgba(130,170,255,0)', 'rgba(130,170,255,.16)']); g.fillRect(0, 0, 1000, 640); g.restore(); });

function narratorVec3(x, y, s, t, o = {}) { const talk = clamp(o.talk || 0), HS = 1.17, CUT = 1790, LEG = .88, top = (2350 - CUT) * (1 - LEG);   // the head a little larger, the legs a little shorter: a heavier man
  g.save(); g.translate(x, y); g.scale(s, s); g.translate(-500, -2350); g.drawImage(NAR3B, 0, CUT, 1000, 2400 - CUT, 0, top + CUT, 1000, (2400 - CUT) * LEG); g.drawImage(NAR3B, 0, 0, 1000, CUT, 0, top, 1000, CUT);
  g.translate(500, top + 520); g.rotate(Math.sin(t * .7) * .008 + (o.nod || 0) * .03); g.scale(HS, HS); g.translate(-500, -520 + talk * 1.5); g.drawImage(NAR3H, 0, 0);
  if (talk > .06) { const op = talk * 9; g.fillStyle = '#1c0806'; g.beginPath(); g.ellipse(500, 436 + op * .35, 26, op * .6, 0, 0, TAU); g.fill(); g.strokeStyle = '#2a100a'; g.lineWidth = 2.4; g.beginPath(); g.ellipse(500, 436 + op * .35, 26, op * .6, 0, 0, Math.PI); g.stroke(); }
  g.restore(); }
