// ================= magkapatid, part 1: the cast. Tatay Ramon (55), Jun at 12 and 32 (the spender), Carlo at 10 and 30 (the saver).
// Each one is a full illustration painted once with the narrator's piece recipe (n3Piece): one gradient per garment across the whole figure,
// texture, folds, a dark band inside the shadow edges, a warm band inside the lit edges, an ink outline. Faces are seen, a little turned.
// mkChar(name) returns a 1000 x 2400 canvas with the feet at (500, 2350). =================
const MKC = {};
// a limb as one organic outline: a centre line with a width at each point (biceps, elbow, forearm, wrist), smoothed by n3Path
function mkLimb(P, Wd) { const Lt = [], Rt = []; for (let i = 0; i < P.length; i++) { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d, w = Wd[i] / 2; Lt.push([P[i][0] + nx * w, P[i][1] + ny * w]); Rt.push([P[i][0] - nx * w, P[i][1] - ny * w]); } return Lt.concat(Rt.reverse()); }
const mkMir = (pts, cx = 500) => pts.map(p => [2 * cx - p[0], p[1], p[2]]).reverse();
const mkEll = (x, y, rx, ry, rot, col) => { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, rx, ry, rot || 0, 0, TAU); g.fill(); };

// ---------------- the head: drawn at a fixed size (crown y -150, chin y +155), centred on x 0; the caller scales it ----------------
function mkHead(o) { const SK = o.skin, k = o.kid ? 1 : 0, tn = o.turn || 0, sq = o.jaw || 0, sd = tn >= 0 ? 1 : -1;
  const ink = '#1c0e08', shade = 'rgba(110,54,32,', fx = x => x + tn * 16;   // features slide toward the turn
  // hair behind the head (long back hair, the cap's brim)
  if (o.behind) o.behind();
  // ears
  for (const s of [-1, 1]) { const ex = s * (o.kid ? 108 : 102) - tn * 8 * s; n3Piece([[ex, -14], [ex + s * 16, -22], [ex + s * 22, 8], [ex + s * 18, 46], [ex + s * 2, 56], [ex - s * 4, 20]], SK, { gx: [-140, 140], sh: 5, sw: 12, sa: .5, lw: 4, inner: () => { nvLine([[ex + s * 18, -14], [ex + s * 24, 14], [ex + s * 14, 46]], 2.4, shade + '.6)'); mkEll(ex + s * 10, 18, 5, 14, 0, shade + '.4)'); } }); }
  // the face and skull: kids round and soft, men squarer in the jaw
  const J = o.kid ? [[0, -152], [64, -144], [104, -106], [116, -44], [116, 14], [108, 66], [92, 106], [66, 134], [34, 150], [0, 154]] : [[0, -152], [60, -144], [98, -106], [108, -44], [110, 8], [104, 60], [94 + sq * 6, 100 + sq * 4], [72 + sq * 8, 132 + sq * 2], [36 + sq * 4, 150], [0, 156]];
  const FACE = J.concat(J.slice(1, -1).reverse().map(p => [-p[0], p[1]]));
  n3Piece(FACE, SK, { gx: [-120 + tn * 30, 120 + tn * 30], sh: 14, sw: 40, sa: .4, lw: 5, inner: () => {
    // planes of the face: the temple and cheek on the shadow side, the eye sockets, under the nose, under the lip, the jaw; light on the brow, the cheekbone, the chin
    n3Soft(() => { const s = -sd;
      mkEll(s * 88, 40, 28, 70, 0, shade + '.34)'); mkEll(fx(-44), -6, 34, 20, 0, shade + '.18)'); mkEll(fx(44), -6, 34, 20, 0, shade + '.18)');
      mkEll(fx(0) + s * 14, 50, 10, 30, 0, shade + '.3)'); mkEll(fx(0), 82, 30, 7, 0, shade + '.3)'); mkEll(fx(0), 128, 30, 8, 0, shade + '.25)'); mkEll(0, 160, 90, 16, 0, shade + '.35)');
      mkEll(fx(-8), -60, 60, 22, 0, 'rgba(255,236,210,.22)'); mkEll(fx(sd * 52), 34, 26, 16, 0, 'rgba(255,236,210,.28)'); mkEll(fx(0), 140, 22, 10, 0, 'rgba(255,236,210,.25)'); mkEll(fx(-sd * 4), 30, 7, 26, 0, 'rgba(255,240,222,.32)');
      if (o.blush) { mkEll(fx(-60), 52, 26, 14, 0, `rgba(220,90,80,${o.blush})`); mkEll(fx(60), 52, 26, 14, 0, `rgba(220,90,80,${o.blush})`); } }, 9);
    if (o.stubble) { n3Soft(() => { g.fillStyle = 'rgba(50,50,64,.2)'; g.beginPath(); g.moveTo(-106, 70); g.quadraticCurveTo(-90, 150, 0, 158); g.quadraticCurveTo(90, 150, 106, 70); g.quadraticCurveTo(60, 120, 0, 120); g.quadraticCurveTo(-60, 120, -106, 70); g.fill(); }, 6); for (let i = 0; i < 1400; i++) { const x = -110 + hash(i * 1.3) * 220, y = 70 + hash(i * 2.7) * 88, ax = Math.abs(x); if (y > 156 - 50 * (ax / 110) ** 2 || (y < 116 && ax < 70)) continue; g.fillStyle = `rgba(30,24,24,${.2 + .3 * hash(i * 5.1)})`; g.fillRect(x, y, 1.5, 1.5); } }
    if (o.lines) { const a = o.lines; for (const s of [-1, 1]) { nvLine([[fx(s * 28), 56], [fx(s * 44), 92], [fx(s * 48), 118]], 2.6, shade + (.5 * a) + ')'); for (let i = 0; i < 3; i++) nvLine([[fx(s * 70), -4 + i * 9], [fx(s * 86), -8 + i * 12]], 1.6, shade + (.45 * a) + ')'); }
      for (let i = 0; i < 3; i++) nvLine([[fx(-46), -78 - i * 13], [fx(0), -82 - i * 13], [fx(46), -78 - i * 13]], 1.8, shade + (.3 * a) + ')'); }
    if (o.bags) for (const s of [-1, 1]) { nvLine([[fx(s * 28), 16], [fx(s * 44), 24], [fx(s * 62), 16]], 2.2, shade + '.55)'); n3Soft(() => mkEll(fx(s * 44), 20, 22, 8, 0, 'rgba(90,50,70,.25)'), 4); } } });
  // ---- eyes ----
  const EW = o.kid ? 25 : 23, EH = (o.kid ? 12 : 10) * (o.eyeH || 1), lid = o.lid || 0, sqz = o.squint || 0;
  for (const s of [-1, 1]) { const ex = fx(s * 44) + (s === sd ? 2 : -2), sc = 1 + s * tn * .08, w = EW * sc, h = EH * sc, top = -h * (1 - lid * .45) * (1 - sqz * .35), bot = h * .62 * (1 - sqz * .7);
    const EYE = new Path2D(); EYE.moveTo(ex - w, 2); EYE.quadraticCurveTo(ex - w * .2, top * 1.9, ex + w, -2 + s * 0); EYE.quadraticCurveTo(ex + w * .1, bot * 1.7, ex - w, 2); EYE.closePath();
    g.save(); g.fillStyle = '#f1e8dc'; g.fill(EYE); g.clip(EYE); const ir = h * .95, ix = ex + (o.look || 0) * 6;
    g.fillStyle = rg(ix, 0, 1, ir, ['#5a3420', '#3a1e10', '#1a0c06']); g.beginPath(); g.arc(ix, 1, ir, 0, TAU); g.fill(); g.strokeStyle = 'rgba(10,4,2,.8)'; g.lineWidth = 1.6; g.stroke();
    circ(ix, 1, ir * .46, '#080302'); circ(ix - ir * .35, -ir * .3, ir * .24, 'rgba(255,255,255,.92)'); circ(ix + ir * .3, ir * .3, ir * .1, 'rgba(255,255,255,.6)');
    g.fillStyle = 'rgba(60,24,10,.35)'; g.fillRect(ex - w, top * 1.9 - 4, w * 2, 8); g.restore();
    // the upper lid: a heavy ink line with a flick at the outer corner; the crease above; the lower lid, light
    g.strokeStyle = ink; g.lineWidth = 4.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(ex - w - 2, 3); g.quadraticCurveTo(ex - w * .2, top * 1.9, ex + w + 2, -2); g.lineTo(ex + w + 6 * s * 0 + (s > 0 ? 6 : -0), -4); g.stroke();
    nvLine([[ex - w * .7, top * 1.9 - 8 - lid * 2], [ex, top * 2.1 - 12 + lid * 4], [ex + w * .8, top * 1.6 - 8]], 1.8, shade + '.6)');
    nvLine([[ex - w * .6, bot * 1.2 + 3], [ex + w * .2, bot * 1.5 + 2], [ex + w * .9, 2]], 1.6, shade + '.5)');
    if (sqz > .3) for (let i = 0; i < 3; i++) nvLine([[ex + s * (w + 6), -2 + i * 7], [ex + s * (w + 20), -6 + i * 10]], 1.6, shade + '.45)'); }
  // ---- brows: many short hair strokes along an arch ----
  for (const s of [-1, 1]) { const bx = fx(s * 46), by = -30 - (o.browUp || 0) * 8, wor = (o.worry || 0) * 10, th = o.brow || 1;
    for (let i = 0; i < 34; i++) { const f = i / 33, x = bx + s * (-30 + f * 62), y = by - Math.sin(f * Math.PI) * 9 + (s > 0 ? 0 : 0) - wor * (1 - f) + (f < .15 ? 2 : 0), len = (8 + 6 * Math.sin(f * Math.PI)) * th; nvLine([[x, y + len * .5], [x + s * len * .55, y - len * .4]], 2.6 * th, `rgba(26,16,10,${.55 + .35 * hash(i + s * 9)})`); } }
  // ---- nose ----
  const nx = fx(0) + tn * 6, nw = o.kid ? 15 : 20, ny = o.kid ? 56 : 62;
  nvLine([[nx - sd * 12, -4], [nx - sd * 14, 30], [nx - sd * 16, ny - 12]], 2.4, shade + '.45)');
  nvLine([[nx - nw, ny - 6], [nx - nw - 4, ny + 4], [nx - nw + 6, ny + 12]], 2.8, shade + '.85)'); nvLine([[nx + nw, ny - 6], [nx + nw + 4, ny + 4], [nx + nw - 6, ny + 12]], 2.8, shade + '.85)');
  nvLine([[nx - nw + 8, ny + 12], [nx, ny + 16], [nx + nw - 8, ny + 12]], 2.2, shade + '.6)'); for (const s of [-1, 1]) mkEll(nx + s * nw * .5, ny + 9, 6, 3.4, s * .3, '#3a1a10'); mkEll(nx - 2, ny - 4, 8, 6, 0, 'rgba(255,240,222,.55)');
  // ---- mustache (behind the mouth line) ----
  const my = o.kid ? 96 : 104, mx = fx(0) + tn * 4;
  if (o.mustache) { n3Piece([[mx - 52, my - 4], [mx - 30, my - 22], [mx, my - 20], [mx + 30, my - 22], [mx + 52, my - 4], [mx + 30, my - 8], [mx, my - 10], [mx - 30, my - 8]], ['#3a2e28', '#1e1612', '#0c0806'], { sh: 3, sw: 8, lw: 3, inner: () => { for (let i = 0; i < 40; i++) { const x = mx - 48 + i * 2.4; nvLine([[x, my - 18 + Math.abs(x - mx) * .1], [x + (x - mx) * .08, my - 6]], 1.4, i % 3 ? 'rgba(0,0,0,.5)' : 'rgba(180,170,160,.5)'); } } }); }
  // ---- mouth ----
  const m = o.mouth || 'flat', mw = o.kid ? 30 : 36;
  if (m === 'grin') { g.fillStyle = '#3a0e0a'; g.beginPath(); g.moveTo(mx - mw - 8, my - 6); g.quadraticCurveTo(mx, my - 2, mx + mw + 8, my - 6); g.quadraticCurveTo(mx, my + 34, mx - mw - 8, my - 6); g.fill();
    g.save(); g.clip(); g.fillStyle = '#f4ece0'; g.fillRect(mx - mw - 8, my - 6, (mw + 8) * 2, 12); for (let i = -3; i <= 3; i++) nvLine([[mx + i * 10, my - 6], [mx + i * 10, my + 5]], 1.2, 'rgba(120,100,90,.5)'); mkEll(mx, my + 26, 22, 10, 0, '#b0504a'); g.restore();
    nvLine([[mx - mw - 10, my - 8], [mx, my - 3], [mx + mw + 10, my - 8]], 3, ink); nvLine([[mx - mw - 6, my - 2], [mx, my + 30], [mx + mw + 6, my - 2]], 2.6, ink); for (const s of [-1, 1]) nvLine([[mx + s * (mw + 10), my - 8], [mx + s * (mw + 18), my - 18]], 2.2, shade + '.6)'); }
  else { const c = m === 'smile' ? -7 : m === 'tired' ? 6 : m === 'proud' ? -4 : 0, sk = m === 'proud' ? 3 : 0;
    g.fillStyle = '#a65a4c'; g.beginPath(); g.moveTo(mx - mw, my + c); g.quadraticCurveTo(mx - mw * .4, my - 8, mx, my - 5); g.quadraticCurveTo(mx + mw * .4, my - 8, mx + mw, my + c - sk); g.quadraticCurveTo(mx, my + 2, mx - mw, my + c); g.fill();
    g.fillStyle = '#c07a68'; g.beginPath(); g.moveTo(mx - mw + 4, my + c + 1); g.quadraticCurveTo(mx, my + 20, mx + mw - 4, my + c - sk + 1); g.quadraticCurveTo(mx, my + 4, mx - mw + 4, my + c + 1); g.fill();
    nvLine([[mx - mw - 2, my + c], [mx, my + 2], [mx + mw + 2, my + c - sk]], 3, ink); mkEll(mx - 4, my + 12, 14, 3.4, 0, 'rgba(255,236,220,.45)');
    if (m === 'smile' || m === 'proud') for (const s of [-1, 1]) nvLine([[mx + s * (mw + 2), my + c - (s > 0 ? sk : 0)], [mx + s * (mw + 10), my + c - 8]], 2, shade + '.5)');
    if (m === 'tired') for (const s of [-1, 1]) nvLine([[mx + s * (mw + 2), my + c], [mx + s * (mw + 8), my + c + 8]], 2, shade + '.5)'); }
  nvLine([[mx - 14, my + 30], [mx, my + 33], [mx + 14, my + 30]], 2, shade + '.45)');
  // ---- hair ----
  if (o.hair) o.hair(fx); }

// ---- hair styles: each a full illustration of the hair mass with strand strokes ----
const HAIR = ['#3a2a20', '#1c130c', '#0a0604'];
function mkStrands(n, f, col) { for (let i = 0; i < n; i++) { const P = f(i / (n - 1), i); nvLine(P, 1.8 + hash(i * 3) * 1.2, col ? col(i) : (i % 4 ? 'rgba(0,0,0,.42)' : 'rgba(170,140,110,.38)')); } }
const hairCrewGrey = () => { n3Piece([[0, -170], [70, -160], [116, -114], [126, -56], [118, -40, 1], [104, -74], [76, -96], [40, -100], [0, -116], [-40, -100], [-76, -96], [-104, -74], [-118, -40, 1], [-126, -56], [-116, -114], [-70, -160]], ['#5a524c', '#2c2622', '#121010'], { gx: [-130, 130], sh: 8, sw: 22, lw: 4.5, inner: () => { for (let i = 0; i < 700; i++) { const a = Math.PI + hash(i * 1.3) * Math.PI, r = 60 + hash(i * 2.1) * 70; const x = Math.cos(a) * r * .98, y = -60 + Math.sin(a) * r * .9; nvLine([[x, y], [x + 2, y + 6]], 1.4, hash(i * 7) > .6 ? 'rgba(220,216,210,.55)' : 'rgba(0,0,0,.4)'); } } });
  for (const s of [-1, 1]) n3Piece([[s * 112, -50], [s * 124, -40], [s * 122, 10], [s * 112, 6]], ['#4a423c', '#24201c', '#121010'], { flat: 1, lw: 3 }); };
const hairCapBack = fx => { // a backwards cap: the brim sticks out behind; at the front the strap gap shows the hair
  n3Piece([[0, -178], [76, -166], [120, -120], [130, -66], [122, -46, 1], [-122, -46, 1], [-130, -66], [-120, -120], [-76, -166]], ['#e0383e', '#a81c26', '#5a0c12'], { gx: [-130, 130], sh: 10, sw: 26, sa: .45, lw: 5, inner: () => { for (let i = 0; i < 5; i++) nvLine([[-100 + i * 50, -48], [-60 + i * 30, -160]], 2.2, 'rgba(0,0,0,.3)'); circ(0, -176, 9, '#8a1420'); circ(0, -176, 9, N3.ink, 2.4);
    // the strap gap: an arch at the forehead with the hair showing through, the plastic snap strap across
    g.beginPath(); g.moveTo(-40, -46); g.quadraticCurveTo(0, -112, 40, -46); g.closePath(); g.fillStyle = '#1c130c'; g.fill(); mkStrands(14, f => [[-30 + f * 60, -54], [-26 + f * 52, -84 + Math.abs(f - .5) * 30]]); g.strokeStyle = N3.ink; g.lineWidth = 3.5; g.stroke();
    rr(-40, -70, 80, 12, 4); g.fillStyle = '#20222a'; g.fill(); g.strokeStyle = N3.ink; g.lineWidth = 2.5; g.stroke(); for (let i = 0; i < 6; i++) circ(-30 + i * 12, -64, 2.6, '#5a5e6a'); } });
  // hair sticking out at the sides and the nape
  for (const s of [-1, 1]) n3Piece([[s * 118, -48], [s * 132, -36], [s * 126, -6], [s * 136, 10], [s * 116, 14], [s * 110, -20]], HAIR, { flat: 1, lw: 3.5, inner: () => mkStrands(8, f => [[s * (112 + f * 16), -44], [s * (116 + f * 18), 8]]) }); };
const hairCapBrim = () => { g.save(); g.rotate(.16); n3Piece([[-150, -150], [-90, -178], [-60, -150], [-120, -120]], ['#c02a32', '#8a1420', '#4a0a10'], { lw: 4.5, sh: 4, sw: 10 }); g.restore(); };
const hairUndercut = fx => { // short faded sides, a long top swept up and back with a shine
  for (const s of [-1, 1]) n3Piece([[s * 104, -112], [s * 124, -60], [s * 118, -20, 1], [s * 108, -24], [s * 96, -90]], ['#4a3e38', '#2a221e', '#16100c'], { flat: 1, lw: 3, inner: () => { for (let i = 0; i < 160; i++) { const x = s * (98 + hash(i) * 24), y = -110 + hash(i * 3) * 88; g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(x, y, 1.6, 1.6); } } });
  n3Piece([[-100, -96], [-112, -140], [-80, -186], [-10, -208], [70, -200], [118, -160], [116, -110], [92, -100], [40, -124], [-20, -118], [-70, -104]], HAIR, { gx: [-120, 120], sh: 10, sw: 26, lw: 5, inner: () => { mkStrands(30, f => [[-96 + f * 200, -100 - Math.sin(f * Math.PI) * 18], [-80 + f * 170, -150 - Math.sin(f * Math.PI) * 40], [-50 + f * 150, -196 + Math.abs(f - .5) * 30]]); n3Soft(() => { g.strokeStyle = 'rgba(255,240,220,.35)'; g.lineWidth = 12; g.beginPath(); g.moveTo(-60, -150); g.quadraticCurveTo(0, -196, 70, -176); g.stroke(); }, 5); } }); };
const hairSideKid = fx => { // full, neat, a side part, bangs swept across the forehead
  n3Piece([[0, -172], [80, -162], [126, -118], [134, -50], [124, -6], [112, -30], [104, -70], [60, -82], [20, -64], [-30, -72], [-80, -66], [-108, -40], [-120, -6], [-132, -50], [-126, -120], [-80, -164]], HAIR, { gx: [-130, 130], sh: 10, sw: 26, lw: 5, inner: () => { mkStrands(30, f => [[-40 + f * 20, -168], [lerp(-60, 110, f), -130], [lerp(-110, 112, f), -66 + Math.sin(f * 3) * 6]]); nvLine([[-36, -168], [-42, -120]], 2.6, 'rgba(0,0,0,.6)'); n3Soft(() => { g.strokeStyle = 'rgba(255,240,220,.3)'; g.lineWidth = 12; g.beginPath(); g.moveTo(-20, -150); g.quadraticCurveTo(50, -150, 96, -112); g.stroke(); }, 5); } }); };
const hairSideMan = fx => { n3Piece([[0, -170], [76, -160], [118, -118], [124, -60], [116, -34, 1], [106, -66], [70, -100], [10, -106], [-50, -102], [-100, -80], [-116, -36, 1], [-124, -64], [-118, -120], [-76, -162]], HAIR, { gx: [-126, 126], sh: 9, sw: 24, lw: 5, inner: () => { mkStrands(26, f => [[-34 + f * 16, -164], [lerp(-50, 100, f), -136], [lerp(-104, 110, f), -96 + Math.abs(f - .3) * 20]]); nvLine([[-34, -166], [-40, -118]], 2.4, 'rgba(0,0,0,.6)'); n3Soft(() => { g.strokeStyle = 'rgba(255,240,220,.28)'; g.lineWidth = 10; g.beginPath(); g.moveTo(-10, -150); g.quadraticCurveTo(50, -148, 90, -116); g.stroke(); }, 5); } });
  for (const s of [-1, 1]) n3Piece([[s * 114, -40], [s * 122, -34], [s * 120, 0], [s * 112, -4]], HAIR, { flat: 1, lw: 3 }); };

// ---------------- the body: one figure, built from the character's measures ----------------
// m: { H total height, hh head height, sw half-shoulder, ww half-waist, hw half-hip, kid, skin, shirt(...), legs(...), arms: 'down' | 'hold' | 'pockets' | 'phone' }
function mkFigure(m) { const cx = 500, top = 2350 - m.H, hcY = top + m.hh * .5, chin = top + m.hh, sy = chin + m.hh * .2, s = m.hh / 300;
  const waist = sy + m.hh * (m.kid ? 1.25 : 1.9), hip = waist + m.hh * .38, crotch = hip + m.hh * .36, ankle = 2322, knee = lerp(crotch, ankle, .5);
  const M = { cx, top, hcY, chin, sy, waist, hip, crotch, knee, ankle, s, kid: m.kid, skinCols: m.skin };
  // ---- legs: skin first (if shorts), then trousers or shorts, then shoes ----
  const ws = m.weight || 1, LEG = sd => { const rel = sd !== ws, hx = cx + sd * m.hw * .48, kx = cx + sd * m.hw * (rel ? .62 : .42), ax = cx + sd * m.hw * (rel ? .66 : .36); return [[hx, crotch - 40 * s], [kx, knee - (rel ? 10 * s : 0)], [ax, ankle - 20 * s - (rel ? 8 * s : 0)]]; }; M.LEG = LEG;
  for (const sd of [-1, 1]) { const P = LEG(sd); n3Piece(mkLimb([P[0], [lerp(P[0][0], P[1][0], .5), lerp(P[0][1], P[1][1], .5)], P[1], [lerp(P[1][0], P[2][0], .35), lerp(P[1][1], P[2][1], .35)], P[2]], [m.hw * (m.kid ? 1.05 : .95), m.hw * (m.kid ? .92 : .82), m.hw * (m.kid ? .66 : .58), m.hw * (m.kid ? .76 : .66), m.hw * (m.kid ? .48 : .4)]), m.skin, { gx: [cx - m.hw, cx + m.hw], sh: 8, sw: 20, sa: .45, lw: 4.5, inner: () => { nvLine([[P[1][0] - sd * 10, P[1][1] - 10], [P[1][0] + sd * 6, P[1][1] + 8]], 2, 'rgba(110,54,32,.4)'); } }); }
  m.legs(M);
  // ---- arm geometry ----
  const ARM = sd => { const sx = cx + sd * (m.sw - 34 * s), syy = sy + 40 * s;
    if (m.arms === 'down') return [[sx, syy], [cx + sd * (m.sw + 6 * s), waist - 30 * s], [cx + sd * (m.sw - 4 * s), crotch + 40 * s]];
    if (m.arms === 'pockets') return [[sx, syy], [cx + sd * (m.sw + 16 * s), waist - 40 * s], [cx + sd * (m.hw - 14 * s), hip + 40 * s]];
    if (m.arms === 'hold') return [[sx, syy], [cx + sd * (m.sw + 4 * s), waist - 20 * s], [cx + sd * 60 * s, waist - 70 * s]];
    if (m.arms === 'phone') return sd > 0 ? [[sx, syy], [cx + sd * (m.sw + 10 * s), waist - 40 * s], [cx + 80 * s, sy + m.hh * .78]] : [[sx, syy], [cx + sd * (m.sw + 6 * s), waist - 30 * s], [cx + sd * (m.sw - 4 * s), crotch + 40 * s]]; };
  const armPath = sd => { const [a, e, w] = ARM(sd); return { a, e, w, P: [a, [lerp(a[0], e[0], .5), lerp(a[1], e[1], .5)], e, [lerp(e[0], w[0], .3), lerp(e[1], w[1], .3)], w], W: [(m.kid ? 74 : 98) * s, (m.kid ? 70 : 92) * s, (m.kid ? 52 : 64) * s, (m.kid ? 58 : 76) * s, (m.kid ? 42 : 52) * s] }; };
  M.arm = armPath;
  // ---- neck, torso garment, arms with sleeves ----
  n3Piece([[cx - 42 * s, chin - 40 * s], [cx + 42 * s, chin - 40 * s], [cx + 46 * s, sy - 30 * s], [cx + 110 * s, sy + 6 * s], [cx - 110 * s, sy + 6 * s], [cx - 46 * s, sy - 30 * s]], m.skin, { gx: [cx - 70 * s, cx + 70 * s], sh: 6, sw: 18, sa: .45, lw: 4.5, inner: () => n3Soft(() => mkEll(cx, chin, 70 * s, 24 * s, 0, 'rgba(90,40,24,.45)'), 8) });
  for (const sd of [-1, 1]) { const A = armPath(sd); if (m.armsFront && m.armsFront.includes(sd)) continue; m.arm && m.arm(A, sd, M); }
  m.shirt(M);
  for (const sd of [-1, 1]) { const A = armPath(sd); if (m.armsFront && m.armsFront.includes(sd)) m.arm && m.arm(A, sd, M); }
  // ---- head ----
  g.save(); g.translate(cx, hcY); g.scale(s, s); mkHead(m.head); g.restore();
  if (m.front) m.front(M); }

// a bare forearm + upper arm under a short sleeve; the hand at the wrist (back of the hand, five digits) when it shows
function mkArm(A, sd, M, o) { const { P, W, w, e } = A; n3Piece(mkLimb(P, W), o.skin, { gx: [M.cx - 300 * M.s, M.cx + 300 * M.s], sh: 7, sw: 18, sa: .45, lw: 4.5, inner: () => { nvLine([[e[0] - sd * 10, e[1] - 6], [e[0] + sd * 4, e[1] + 10]], 2, 'rgba(110,54,32,.45)'); if (o.watch) { g.save(); g.translate(lerp(e[0], w[0], .88), lerp(e[1], w[1], .88)); g.rotate(Math.atan2(w[1] - e[1], w[0] - e[0]) + Math.PI / 2); rr(-22 * M.s, -10 * M.s, 44 * M.s, 20 * M.s, 6); g.fillStyle = '#e6c25a'; g.fill(); g.strokeStyle = N3.ink; g.lineWidth = 3; g.stroke(); g.restore(); } } });
  if (o.hand) { const d = [w[0] - e[0], w[1] - e[1]], rot = Math.atan2(-d[0], d[1]); const old = { ...SKH }; Object.assign(SKH, { hi: o.skin[0], mid: o.skin[1], lo: o.skin[2] }); g.save(); g.translate(w[0], w[1] - 8 * M.s); if (sd < 0) g.scale(-1, 1); ysHand(0, 0, o.handU * M.s, 0, { rot: sd < 0 ? -rot : rot, curl: [.35, .42, .5, .58], thumbA: .5, sleeve: false }); g.restore(); Object.assign(SKH, old); } }
function mkSleeve(A, sd, M, cols, len, o = {}) { const { a, e } = A, ex = lerp(a[0], e[0], len), ey = lerp(a[1], e[1], len), dx = e[0] - a[0], dy = e[1] - a[1], d = Math.hypot(dx, dy), nx = -dy / d, ny = dx / d, w0 = (M.kid ? 58 : 76) * M.s, w1 = (M.kid ? 56 : 72) * M.s;
  const pts = [[a[0] + nx * w0 - sd * 10 * M.s, a[1] + ny * w0 - 30 * M.s], [ex + nx * w1, ey + ny * w1, 1], [ex - nx * w1, ey - ny * w1, 1], [a[0] - nx * w0, a[1] - ny * w0 - 10 * M.s]];
  n3Piece(pts, cols, { gx: [M.cx - 300 * M.s, M.cx + 300 * M.s], sh: 8, sw: 22, sa: .45, lw: 4.5, inner: () => { n3Fold([[a[0] + nx * 20, a[1] + 30 * M.s], [ex + nx * 10, ey - 14 * M.s]], 6, .3); if (o.inner) o.inner(pts); } }); }

// ---- clothes ----
// a shirt body from the shoulders to the hem; opts: collar ('polo' | 'crew' | 'open'), print(M), tuck
function mkShirt(M, m, cols, o = {}) { const { cx, sy, waist, hip, s } = M, hem = o.hem || hip + 30 * s, sw = m.sw, ww = m.ww, hw = m.hw;
  const L = [[cx - 50 * s, sy - 34 * s], [cx - sw * .6, sy - 14 * s], [cx - sw + 16 * s, sy + 8 * s], [cx - sw + 22 * s, sy + 70 * s], [cx - sw + 40 * s, sy + 150 * s], [cx - sw + 56 * s, sy + m.hh * .9], [cx - ww + 14 * s, waist - 20 * s], [cx - hw - 4 * s, hem - 10 * s], [cx - hw + 4 * s, hem, 1]];
  const PTS = L.concat(mkMir(L, cx));
  n3Piece(PTS, cols, { gx: [cx - sw, cx + sw], tex: o.tex, sh: 14, sw: 40, sa: .45, inner: () => { for (const sd of [-1, 1]) { n3Fold([[cx + sd * (sw - 50 * s), sy + 150 * s], [cx + sd * ww * .55, sy + 300 * s], [cx + sd * ww * .3, waist - 30 * s]], 8, .24); n3Fold([[cx + sd * (sw - 44 * s), sy + 190 * s], [cx + sd * ww * .7, waist - 60 * s]], 6, .18); } n3Fold([[cx - ww * .6, waist + 4 * s], [cx, waist + 14 * s], [cx + ww * .6, waist + 2 * s]], 7, .2); if (o.print) o.print(M); } });
  if (o.collar === 'crew') { g.beginPath(); g.moveTo(cx - 54 * s, sy - 26 * s); g.quadraticCurveTo(cx, sy + 30 * s, cx + 54 * s, sy - 26 * s); g.strokeStyle = cols[2]; g.lineWidth = 16 * s; g.stroke(); g.strokeStyle = N3.ink; g.lineWidth = 4; g.stroke(); }
  if (o.collar === 'polo' || o.collar === 'open') { const vb = o.collar === 'open' ? sy + 150 * s : sy + 60 * s;
    if (o.under) { n3Piece([[cx - 40 * s, sy - 10 * s], [cx + 40 * s, sy - 10 * s], [cx + 16 * s, vb], [cx - 16 * s, vb]], o.under, { lw: 3.5, sh: 4, sw: 10 }); } else n3Piece([[cx - 40 * s, sy - 20 * s], [cx + 40 * s, sy - 20 * s], [cx, vb]], M.skinCols, { lw: 3.5, sh: 4, sw: 10 });
    for (const sd of [-1, 1]) n3Piece([[cx + sd * 22 * s, sy - 42 * s, 1], [cx + sd * 80 * s, sy - 22 * s, 1], [cx + sd * 56 * s, sy + 52 * s, 1], [cx + sd * 8 * s, vb - 14 * s, 1]], cols, { gx: [cx - sw, cx + sw], sh: 5, sw: 14, sa: .5, lw: 4.5 });
    for (let i = 0; i < 4; i++) { const by = vb + 30 * s + i * 120 * s; if (by < hem - 30 * s) { circ(cx + 6 * s, by, 7 * s, '#f0ece4'); circ(cx + 6 * s, by, 7 * s, N3.ink, 2); } } nvLine([[cx - 6 * s, vb], [cx - 4 * s, hem]], 2.4, 'rgba(0,0,0,.35)'); } }
function mkPants(M, m, cols, o = {}) { const { cx, hip, waist, crotch, knee, ankle, s } = M, hw = m.hw, top = o.top || waist + 10 * s;
  // the seat: from the waistband to just under the crotch, one piece
  n3Piece([[cx - hw - 4 * s, top, 1], [cx + hw + 4 * s, top, 1], [cx + hw + 14 * s, hip + 30 * s], [cx + hw * .9, crotch + 30 * s], [cx, crotch + 10 * s], [cx - hw * .9, crotch + 30 * s], [cx - hw - 14 * s, hip + 30 * s]], cols, { gx: [cx - hw, cx + hw], tex: o.tex, sh: 10, sw: 30, sa: .45, lw: 4.5, inner: () => { nvLine([[cx, top + 30 * s], [cx, crotch]], 2.4, 'rgba(0,0,0,.4)'); n3Fold([[cx - 20 * s, crotch - 10 * s], [cx - hw * .5, crotch - 50 * s]], 6, .25); n3Fold([[cx + 20 * s, crotch - 10 * s], [cx + hw * .5, crotch - 50 * s]], 6, .25); } });
  // each leg follows the leg line: thigh, knee, shin; shorts stop above the knee
  for (const sd of [-1, 1]) { const P = M.LEG(sd), f = o.shorts || 1, kn = P[1], an = P[2], end = o.shorts ? [lerp(P[0][0], kn[0], o.shorts * 1.2), lerp(P[0][1], kn[1], o.shorts * 1.2)] : [an[0], an[1] - 10 * s];
    const C = o.shorts ? [[P[0][0] + sd * 6 * s, hip], [lerp(P[0][0], end[0], .5), lerp(hip, end[1], .5)], end] : [[P[0][0] + sd * 6 * s, hip], kn, [lerp(kn[0], an[0], .5), lerp(kn[1], an[1], .5)], end];
    const Wd = o.shorts ? [hw * 1.0, hw * .94, hw * .9] : [hw * 1.04, hw * .76, hw * .7, hw * .72];
    n3Piece(mkLimb(C, Wd), cols, { gx: [cx - hw, cx + hw], tex: o.tex, sh: 10, sw: 30, sa: .45, lw: 4.5, inner: () => {
      n3Fold([[C[0][0] - sd * 10 * s, C[0][1] + 60 * s], [C[1][0] - sd * 6 * s, C[1][1] - 20 * s]], 7, .22);
      if (!o.shorts) { for (let i = 0; i < 3; i++) n3Fold([[kn[0] - 30 * s + i * 10 * s, kn[1] - 30 * s + i * 22 * s], [kn[0] + 24 * s, kn[1] - 14 * s + i * 20 * s]], 5, .22); n3Fold([[an[0] - 30 * s, an[1] - 80 * s], [an[0] + 26 * s, an[1] - 50 * s]], 5, .22); nvLine([[C[0][0], hip + 20 * s], [end[0], end[1] - 10 * s]], 1.6, 'rgba(255,255,255,.12)'); }
      if (o.stripe) { const [a0, b0] = [C[0], end], d = Math.hypot(b0[0] - a0[0], b0[1] - a0[1]); g.save(); g.translate(a0[0], a0[1]); g.rotate(Math.atan2(b0[1] - a0[1], b0[0] - a0[0])); g.fillStyle = o.stripe; g.fillRect(0, sd * Wd[0] * .5 - (sd > 0 ? 16 * s : 0), d, 16 * s); g.restore(); } } }); }
  rr(cx - hw - 6 * s, top - 8 * s, (hw + 6 * s) * 2, 30 * s, 6); g.fillStyle = o.belt || cols[2]; g.fill(); g.strokeStyle = N3.ink; g.lineWidth = 4; g.stroke(); if (o.buckle) { rr(cx - 26 * s, top - 10 * s, 52 * s, 34 * s, 5); g.fillStyle = o.buckle; g.fill(); g.stroke(); }
  if (o.pockets) for (const sd of [-1, 1]) nvLine([[cx + sd * (hw - 50 * s), top + 20 * s], [cx + sd * (hw + 4 * s), hip + 40 * s]], 3, 'rgba(0,0,0,.6)'); }
// shoes seen from the front, a little from above, the relaxed foot turned out: toe box, laces, the sole; 'rubber', 'leather', 'tsinelas'
function mkShoes(M, m, kind, cols) { const { s } = M, ws = m.weight || 1;
  for (const sd of [-1, 1]) { const an = M.LEG(sd)[2], x = an[0], y = an[1] + 20 * s; g.save(); g.translate(x, y); g.rotate(sd !== ws ? sd * .32 : sd * .1); g.translate(-x, -y);
    if (kind === 'tsinelas') { n3Piece([[x - 46 * s, y + 6 * s], [x + 46 * s, y + 6 * s], [x + 54 * s, y + 40 * s], [x - 54 * s, y + 40 * s]], ['#2a5a9a', '#1a3a6a', '#0e1e3a'], { flat: 1, lw: 3.5 });
      n3Piece([[x - 34 * s, y - 40 * s], [x + 34 * s, y - 40 * s], [x + 44 * s, y + 4 * s], [x + 40 * s, y + 26 * s], [x - 40 * s, y + 26 * s], [x - 44 * s, y + 4 * s]], m.skin, { lw: 4, sh: 4, sw: 10, inner: () => { for (let i = 0; i < 5; i++) { const tx = x + (i - 2) * 15 * s; nvLine([[tx, y + 12 * s], [tx, y + 26 * s]], 1.6, 'rgba(110,54,32,.6)'); circ(tx, y + 22 * s, 3 * s, 'rgba(255,236,220,.35)'); } } });
      nvLine([[x - 32 * s, y - 14 * s], [x, y + 8 * s], [x + 32 * s, y - 14 * s]], 8 * s, '#2a5a9a'); g.restore(); continue; }
    const P = [[x - 44 * s, y - 40 * s], [x + 44 * s, y - 40 * s], [x + 60 * s, y + 4 * s], [x + 56 * s, y + 30 * s, 1], [x - 56 * s, y + 30 * s, 1], [x - 60 * s, y + 4 * s]];
    n3Piece(P, cols, { gx: [x - 60 * s, x + 60 * s], sh: 6, sw: 16, sa: .45, lw: 4.5, inner: () => { if (kind === 'rubber') { rr(x - 62 * s, y + 12 * s, 124 * s, 18 * s, 6); g.fillStyle = '#f4f2ee'; g.fill(); g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = 2; g.stroke(); for (let i = 0; i < 4; i++) nvLine([[x - 18 * s, y - 30 * s + i * 9 * s], [x + 18 * s, y - 30 * s + i * 9 * s]], 2.6, '#f4f2ee'); nvLine([[x - 50 * s, y - 6 * s], [x + 10 * s, y + 4 * s], [x + 50 * s, y - 16 * s]], 7 * s, '#d8262e'); mkEll(x - 20 * s, y - 22 * s, 14 * s, 6 * s, 0, 'rgba(255,255,255,.6)'); }
      else { mkEll(x - 14 * s, y - 16 * s, 20 * s, 7 * s, 0, 'rgba(255,240,220,.35)'); nvLine([[x - 50 * s, y + 16 * s], [x + 50 * s, y + 16 * s]], 2, 'rgba(0,0,0,.5)'); } } }); g.restore(); } }

// ---------------- the cast ----------------
const SKIN_T = ['#d09468', '#a86e48', '#6c4026'], SKIN_K = ['#e6b48a', '#c48c62', '#8a5a3c'], SKIN_A = ['#daa47a', '#b47e56', '#7a4c32'];
const MK_CAST = {
  tatay: () => { const m = { weight: -1, H: 2050, hh: 338, sw: 236, ww: 214, hw: 196, skin: SKIN_T, arms: 'down',
      head: { skin: SKIN_T, jaw: .6, turn: .22, mustache: 1, mouth: 'smile', squint: .4, lines: 1, brow: 1.15, hair: hairCrewGrey },
      legs: M => { mkPants(M, m, ['#8a7258', '#5e4a36', '#34281c'], { tex: 'wool', belt: '#2a1c12', buckle: '#b89a5a' }); mkShoes(M, m, 'tsinelas'); },
      arm: (A, sd, M) => { mkArm(A, sd, M, { skin: SKIN_T, hand: 1, handU: 200 }); mkSleeve(A, sd, M, ['#a8c4dc', '#7698b8', '#4a6a8c'], .5, { inner: pts => hatch(...nvBox(pts), 26, 0, 'rgba(40,60,90,.25)', 5) }); },
      shirt: M => mkShirt(M, m, ['#a8c4dc', '#7698b8', '#4a6a8c'], { collar: 'open', under: ['#fbf8f2', '#e2ddd2', '#b0a898'], hem: M.hip + 10 * M.s, print: M2 => { const [a, b, c, d] = [M2.cx - m.sw, M2.sy - 40, M2.cx + m.sw, M2.hip + 40]; hatch(a, b, c, d, 26 * M2.s, 0, 'rgba(40,60,90,.25)', 5); hatch(a, b, c, d, 26 * M2.s, Math.PI / 2, 'rgba(40,60,90,.2)', 5); } }) };
    m.shirt.skin = SKIN_T; return m; },
  junKid: () => { const m = { H: 1560, hh: 300, sw: 156, ww: 132, hw: 126, kid: 1, skin: SKIN_K, arms: 'hold', armsFront: [-1, 1],
      head: { skin: SKIN_K, kid: 1, turn: -.18, mouth: 'grin', squint: .55, blush: .14, browUp: 1, hair: hairCapBack, behind: hairCapBrim },
      legs: M => { mkPants(M, m, ['#2a2c34', '#16171c', '#08080a'], { shorts: .72, stripe: '#e0383e', top: M.waist - 6 * M.s }); mkShoes(M, m, 'rubber', ['#ffffff', '#e8e6e2', '#a8a6a2']); },
      arm: (A, sd, M) => { mkArm(A, sd, M, { skin: SKIN_K }); mkSleeve(A, sd, M, ['#e8443e', '#c02a2a', '#7a1414'], .42); },
      shirt: M => mkShirt(M, m, ['#e8443e', '#c02a2a', '#7a1414'], { collar: 'crew', hem: M.hip + 50 * M.s, print: M2 => { g.save(); g.font = `${150 * M2.s}px Anton`; g.textAlign = 'center'; g.fillStyle = 'rgba(255,240,230,.9)'; g.fillText('23', M2.cx, M2.sy + 250 * M2.s); g.restore(); } }),
      front: M => { // the shoebox held in front, covering the hands
        const bx = M.cx, by = M.sy + m.hh * 1.25, w = 300 * M.s, h = 150 * M.s; g.save(); g.translate(bx, by); g.rotate(-.04);
        n3Piece([[-w / 2, -h / 2, 1], [w / 2, -h / 2, 1], [w / 2, h / 2, 1], [-w / 2, h / 2, 1]], ['#ff7a2a', '#e05a14', '#9a3a08'], { sh: 6, sw: 16, sa: .45, lw: 4.5, inner: () => { g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(-w / 2, -h / 2, w, 26 * M.s); g.save(); g.font = `${54 * M.s}px Anton`; g.textAlign = 'center'; g.fillStyle = '#fff'; g.fillText('BAGO!', 0, 30 * M.s); g.restore(); } });
        for (const sd of [-1, 1]) { g.save(); g.translate(sd * w / 2, 10 * M.s); g.scale(sd, 1); n3Piece([[-14 * M.s, -40 * M.s], [12 * M.s, -44 * M.s], [22 * M.s, 30 * M.s], [-10 * M.s, 40 * M.s]], SKIN_K, { lw: 4, sh: 4, sw: 10, inner: () => { for (let i = 1; i < 4; i++) nvLine([[-12 * M.s, -36 * M.s + i * 18 * M.s], [6 * M.s, -36 * M.s + i * 18 * M.s]], 1.6, 'rgba(110,54,32,.6)'); } }); g.restore(); } g.restore(); } };
    return m; },
  carloKid: () => { const m = { H: 1440, hh: 292, sw: 142, ww: 122, hw: 118, kid: 1, skin: SKIN_K, arms: 'hold', armsFront: [-1, 1],
      head: { skin: SKIN_K, kid: 1, turn: .16, mouth: 'flat', look: -.3, brow: .9, hair: hairSideKid },
      legs: M => { mkPants(M, m, ['#2e3a5a', '#1c2440', '#0c1022'], { shorts: .78, top: M.waist - 6 * M.s }); for (const sd of [-1, 1]) { const x = M.LEG(sd)[2][0]; n3Piece([[x - 34 * M.s, M.ankle - 90 * M.s], [x + 34 * M.s, M.ankle - 90 * M.s], [x + 36 * M.s, M.ankle - 10 * M.s], [x - 36 * M.s, M.ankle - 10 * M.s]], ['#ffffff', '#e8e6e2', '#b0aea8'], { lw: 3.5, sh: 3, sw: 8 }); } mkShoes(M, m, 'leather', ['#2a2420', '#16120e', '#060504']); },
      arm: (A, sd, M) => { mkArm(A, sd, M, { skin: SKIN_K }); mkSleeve(A, sd, M, ['#fbfaf6', '#e2e0da', '#aeaaa2'], .45); },
      shirt: M => mkShirt(M, m, ['#fbfaf6', '#e2e0da', '#aeaaa2'], { collar: 'polo', under: null, hem: M.waist + 50 * M.s, print: M2 => { g.save(); g.translate(M2.cx - 70 * M2.s, M2.sy + 130 * M2.s); rr(-28 * M2.s, -30 * M2.s, 56 * M2.s, 62 * M2.s, 6); g.fillStyle = '#1c2a5a'; g.fill(); g.strokeStyle = '#e6c25a'; g.lineWidth = 3; g.stroke(); circ(0, -2 * M2.s, 12 * M2.s, '#e6c25a'); g.restore(); } }),
      front: M => { // the bamboo alkansya against his chest, both hands hidden behind it, the fingertips curling over its sides
        const bx = M.cx, by = M.sy + m.hh * .95, w = 120 * M.s, h = 230 * M.s; g.save(); g.translate(bx, by);
        n3Piece([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2 + 4 * M.s, h / 2, 1], [-w / 2 - 4 * M.s, h / 2, 1]], ['#e8d08a', '#c8a454', '#8a6a2a'], { gx: [-w / 2, w / 2], sh: 8, sw: 20, sa: .45, lw: 4.5, inner: () => { for (const yy of [-h * .18, h * .3]) { nvLine([[-w / 2, yy], [w / 2, yy + 4 * M.s]], 6 * M.s, '#8a6a2a'); nvLine([[-w / 2, yy - 6 * M.s], [w / 2, yy - 2 * M.s]], 2, 'rgba(255,240,200,.5)'); } for (let i = 0; i < 20; i++) nvLine([[-w / 2 + 8 * M.s + i * 5.6 * M.s, -h / 2 + 10], [-w / 2 + 8 * M.s + i * 5.6 * M.s, h / 2 - 10]], 1.2, 'rgba(90,60,20,.18)'); rr(-26 * M.s, -h * .38, 52 * M.s, 10 * M.s, 4); g.fillStyle = '#1a1208'; g.fill(); n3Soft(() => mkEll(-w * .25, 0, 10 * M.s, h * .4, 0, 'rgba(255,248,220,.45)'), 6); } });
        g.beginPath(); g.ellipse(0, -h / 2, w / 2, 14 * M.s, 0, 0, TAU); g.fillStyle = '#d8bc72'; g.fill(); g.strokeStyle = N3.ink; g.lineWidth = 4; g.stroke(); nvLine([[-w * .3, -h / 2], [w * .3, -h / 2]], 1.6, 'rgba(90,60,20,.4)');
        for (const sd of [-1, 1]) for (let i = 0; i < 4; i++) { const fy = -20 * M.s + i * 22 * M.s; n3Piece([[sd * (w / 2 - 6 * M.s), fy - 9 * M.s], [sd * (w / 2 - 22 * M.s), fy - 8 * M.s], [sd * (w / 2 - 26 * M.s), fy + 3 * M.s], [sd * (w / 2 - 8 * M.s), fy + 10 * M.s]], SKIN_K, { lw: 3, sh: 2, sw: 5 }); } g.restore(); } };
    return m; },
  junMan: () => { const m = { weight: -1, H: 2080, hh: 334, sw: 234, ww: 204, hw: 190, skin: SKIN_A, arms: 'phone', armsFront: [1],
      head: { skin: SKIN_A, jaw: .7, turn: -.2, mouth: 'tired', lid: .55, bags: 1, worry: 1, stubble: 1, hair: hairUndercut },
      legs: M => { mkPants(M, m, ['#4a6aa0', '#2e4a7e', '#16284a'], { tex: 'wool', belt: '#14100c', buckle: '#e6c25a', pockets: 1 }); mkShoes(M, m, 'rubber', ['#1c1c22', '#0e0e12', '#040406']); },
      arm: (A, sd, M) => { mkArm(A, sd, M, { skin: SKIN_A, hand: sd < 0, handU: 200, watch: sd < 0 }); mkSleeve(A, sd, M, ['#1e1e24', '#121216', '#060608'], .55); },
      shirt: M => { mkShirt(M, m, ['#1e1e24', '#121216', '#060608'], { collar: 'crew', hem: M.hip + 26 * M.s, print: M2 => { g.save(); g.translate(M2.cx, M2.sy + 260 * M2.s); for (let i = 0; i < 9; i++) { g.rotate(TAU / 9); g.fillStyle = i % 2 ? '#e6c25a' : '#c8384a'; g.beginPath(); g.ellipse(0, -70 * M2.s, 18 * M2.s, 54 * M2.s, 0, 0, TAU); g.fill(); } circ(0, 0, 30 * M2.s, '#e6c25a'); g.restore(); } });
        // the gold chain
        g.strokeStyle = '#e6c25a'; g.lineWidth = 7 * M.s; g.beginPath(); g.moveTo(M.cx - 52 * M.s, M.sy - 22 * M.s); g.quadraticCurveTo(M.cx, M.sy + 110 * M.s, M.cx + 52 * M.s, M.sy - 22 * M.s); g.stroke(); g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 2; for (let i = 0; i < 18; i++) { const f = i / 17, x = lerp(M.cx - 52 * M.s, M.cx + 52 * M.s, f), y = M.sy - 22 * M.s + Math.sin(f * Math.PI) * 66 * M.s; g.beginPath(); g.ellipse(x, y, 5 * M.s, 3 * M.s, 0, 0, TAU); g.stroke(); } },
      front: M => { // the new phone in his right hand, screen glowing up at his face; the fingers wrap its edges
        const A = M.arm(1), px = A.w[0] - 10 * M.s, py = A.w[1] - 40 * M.s, w = 96 * M.s, h = 190 * M.s; g.save(); g.translate(px, py); g.rotate(-.25);
        n3Piece(pkR(-w / 2, -h / 2, w, h), ['#40404a', '#1c1c22', '#08080a'], { lw: 4, sh: 4, sw: 10, inner: () => { rr(-w / 2 + 8 * M.s, -h / 2 + 10 * M.s, w - 16 * M.s, h - 20 * M.s, 8); g.fillStyle = lg(0, -h / 2, 0, h / 2, ['#9ac8ff', '#3a6ad8', '#1a2a7a']); g.fill(); for (let i = 0; i < 4; i++) { rr(-w / 2 + 16 * M.s, -h / 2 + 30 * M.s + i * 34 * M.s, w - 32 * M.s, 22 * M.s, 5); g.fillStyle = i === 1 ? 'rgba(255,80,90,.9)' : 'rgba(255,255,255,.5)'; g.fill(); } } });
        for (let i = 0; i < 4; i++) n3Piece([[w / 2 - 4 * M.s, -30 * M.s + i * 26 * M.s], [w / 2 + 18 * M.s, -28 * M.s + i * 26 * M.s], [w / 2 + 16 * M.s, -10 * M.s + i * 26 * M.s], [w / 2 - 6 * M.s, -12 * M.s + i * 26 * M.s]], SKIN_A, { lw: 3, sh: 2, sw: 5 });
        n3Piece([[-w / 2 + 4 * M.s, 30 * M.s], [-w / 2 - 22 * M.s, 50 * M.s], [-w / 2 - 14 * M.s, 76 * M.s], [-w / 2 + 10 * M.s, 60 * M.s]], SKIN_A, { lw: 3, sh: 2, sw: 5 }); g.restore(); } };
    return m; },
  carloMan: () => { const m = { H: 2050, hh: 330, sw: 222, ww: 196, hw: 184, skin: SKIN_A, arms: 'pockets',
      head: { skin: SKIN_A, jaw: .5, turn: .2, mouth: 'proud', squint: .2, brow: 1, hair: hairSideMan },
      legs: M => { mkPants(M, m, ['#5a5e64', '#3a3e44', '#1e2024'], { tex: 'wool', belt: '#2a1c12', buckle: '#a8a8b0' }); mkShoes(M, m, 'leather', ['#5a3a24', '#3a2214', '#1a0e06']);
        // keys hanging from the belt loop
        const kx = M.cx + m.hw * .55, ky = M.waist + 30 * M.s; g.strokeStyle = '#b8b8c0'; g.lineWidth = 4 * M.s; g.beginPath(); g.arc(kx, ky + 30 * M.s, 22 * M.s, 0, TAU); g.stroke(); n3Piece([[kx - 6 * M.s, ky + 50 * M.s], [kx + 6 * M.s, ky + 50 * M.s], [kx + 8 * M.s, ky + 130 * M.s], [kx - 4 * M.s, ky + 136 * M.s]], ['#f0d880', '#c8a440', '#7a5a14'], { lw: 3, sh: 2, sw: 5 }); },
      arm: (A, sd, M) => { mkArm(A, sd, M, { skin: SKIN_A }); mkSleeve(A, sd, M, ['#f4ead8', '#d8ccb4', '#9c907a'], .52); },
      shirt: M => mkShirt(M, m, ['#f4ead8', '#d8ccb4', '#9c907a'], { collar: 'polo', hem: M.waist + 30 * M.s }),
      front: M => { for (const sd of [-1, 1]) { const x = M.cx + sd * (m.hw - 14 * M.s), y = M.hip + 20 * M.s, k = M.s; n3Piece([[x - sd * 44 * k, y - 46 * k, 1], [x + sd * 18 * k, y - 46 * k, 1], [x + sd * 30 * k, y + 50 * k, 1], [x - sd * 20 * k, y + 30 * k, 1]], ['#5a5e64', '#3a3e44', '#1e2024'], { gx: [M.cx - m.hw, M.cx + m.hw], tex: 'wool', lw: 4, sh: 5, sw: 14, inner: () => { nvLine([[x - sd * 44 * k, y - 46 * k], [x - sd * 20 * k, y + 30 * k]], 4, 'rgba(0,0,0,.7)'); n3Fold([[x, y - 30 * k], [x + sd * 10 * k, y + 30 * k]], 5, .3); } }); } } };
    // the shirt is tucked into the trousers: draw the trousers over the shirt's hem
    const legs = m.legs, shirt = m.shirt; m.legs = M => { m._M = M; }; m.shirt = M => { shirt(M); legs(M); }; return m; } };

function mkChar(name) { return MKC[name] || (MKC[name] = paint(mk(1000, 2400), () => { const m = MK_CAST[name](); mkFigure(m); })); }
function mkPut(name, x, y, s) { const C = mkChar(name); g.drawImage(C, x - 500 * s, y - 2350 * s, 1000 * s, 2400 * s); }
