// ================= DARK PSYCHE anatomy kit, daga look. Every part: skin base gradient (lamp from the left), contour hatch strokes thicker in shadow, anatomical ink lines, a broken ink edge.
// Needs narrator.js (engrave, edge, ngs, lineSet, along) and the daga kit (SKH, finger, hatch, sleeve). Each part draws centred at (x, y), scale s, in its own local units. =================
const SK = { hi: SKH.hi, mid: SKH.mid, lo: SKH.lo, deep: '#7a5440', ink: 'rgba(70,34,20,.62)', line: 'rgba(80,40,24,.8)' };
// a skin region: contour hatch across the bounding box, bowed to read as round
function skinPart(P, x0, y0, x1, y1, shade, o = {}) { const cx = (x0 + x1) / 2, n = Math.ceil((y1 - y0) / (o.gap || 5)), bow = o.bow === undefined ? 10 : o.bow;
  const gen = o.vertical ? () => lineSet(Math.ceil((x1 - x0) / (o.gap || 5)), i => along(40, v => [x0 + i * (o.gap || 5) + bow * Math.pow((v - .5) * 2, 2), y0 + v * (y1 - y0)]))
                         : () => lineSet(n, i => along(40, v => [x0 + v * (x1 - x0), y0 + i * (o.gap || 5) + bow * Math.pow((v - .5) * 2, 2)]));
  engrave(P, gen, shade, { base: lg(x0, 0, x1, 0, [SK.hi, SK.mid, SK.lo, SK.deep]), ink: SK.ink, max: o.max || 3.4 }); if (o.edge !== false) edge(P, o.ew || 3); }
const sideShade = (x0, x1, k = .5) => (x, y) => .12 + k * Math.pow((x - x0) / (x1 - x0), 1.6);   // light left, dark right
const ink = (pts, w = 2.4, c = SK.line) => inkLine(pts, w, c);
const crv = (a, c, b, w = 2.4, col = SK.line) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo(c[0], c[1], b[0], b[1]); g.stroke(); };

// ---- eyes: one eye, mirrored for the pair. The almond, the iris in radial strokes, wet highlights, lids, lashes, the brow in hairs ----
function anEye(x, y, s, t, o = {}) { const fl = o.flip ? -1 : 1; g.save(); g.translate(x, y); g.scale(s * fl, s);
  const SO = new Path2D(); SO.ellipse(0, -10, 150, 95, 0, 0, TAU); skinPart(SO, -150, -105, 150, 85, (x_, y_) => .2 + .45 * ngs(x_, y_, 0, -10, 120, 55) * 0 + .35 * ngs(x_, y_, 0, -2, 110, 40) + .25 * Math.max(0, x_ / 150), { edge: false, gap: 4.5, max: 2.6 });
  // brow
  for (let i = 0; i < 260; i++) { const u = hash(i * 1.3), bx = -125 + u * 250, by = -88 - 14 * Math.sin(u * Math.PI) + (hash(i * 2.1) - .5) * 16, a = -.35 + u * .5; g.strokeStyle = `rgba(${30 + 30 * hash(i * 3) | 0},18,10,${.55 + .4 * hash(i * 5)})`; g.lineWidth = 1.3 + hash(i) * 1.2; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + Math.cos(a) * 22, by + Math.sin(a) * 22 * .5 - 4); g.stroke(); }
  crv([-110, -36], [-10, -86], [104, -32], 2.2, 'rgba(80,40,24,.55)');   // lid crease
  const AL = new Path2D(); AL.moveTo(-108, 4); AL.quadraticCurveTo(-30, -62, 104, -6); AL.quadraticCurveTo(20, 52, -108, 4); AL.closePath();
  g.save(); g.clip(AL); g.fillStyle = lg(-108, 0, 104, 0, ['#d8b4a4', '#f4eee6', '#f2ebe2', '#c8a090']); g.fillRect(-120, -70, 240, 130);
  // iris
  const ix = 4, iy = -6, R = 40; circ(ix, iy, R, rg(ix - 10, iy - 10, 4, R, ['#a8743c', '#6a3e1a', '#2a1408']));
  for (let i = 0; i < 160; i++) { const a = i / 160 * TAU + hash(i) * .05, r0 = 15 + 4 * hash(i * 2), r1 = R - 2 - 6 * hash(i * 3); g.strokeStyle = hash(i * 4) > .5 ? 'rgba(200,150,90,.4)' : 'rgba(30,14,6,.45)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(ix + Math.cos(a) * r0, iy + Math.sin(a) * r0); g.lineTo(ix + Math.cos(a) * r1, iy + Math.sin(a) * r1); g.stroke(); }
  circ(ix, iy, R, 'rgba(20,10,4,.85)', 4); circ(ix, iy, 15, '#0a0604');
  g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(-120, -70, 240, 28);   // the upper lid's shadow on the eye
  circ(ix + 14, iy - 14, 8, 'rgba(255,255,255,.95)'); circ(ix - 12, iy + 12, 3.5, 'rgba(255,255,255,.7)');   // wet highlights
  for (let i = 0; i < 10; i++) inkLine([[-100 + i * 5, -4 + hash(i) * 8], [-60 + i * 6, -6 + hash(i * 2) * 10]], .8, 'rgba(200,80,80,.25)');   // veins in the corner
  g.restore();
  g.strokeStyle = '#1a0e08'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(-108, 4); g.quadraticCurveTo(-30, -62, 104, -6); g.stroke();   // upper lid line
  g.lineWidth = 2; g.strokeStyle = 'rgba(80,40,24,.7)'; g.beginPath(); g.moveTo(-104, 6); g.quadraticCurveTo(20, 50, 102, -4); g.stroke();
  for (let i = 0; i < 34; i++) { const u = .08 + i / 34 * .88, px = -108 + 212 * u, py = -62 * 2 * u * (1 - u) * 1.0 + 4 * (1 - u) - 6 * u - 4, a = -Math.PI / 2 - .5 + u * 1.1; g.strokeStyle = '#120a06'; g.lineWidth = 2; g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + Math.cos(a) * 10, py + Math.sin(a) * 14, px + Math.cos(a + .3) * 18, py + Math.sin(a + .3) * 20); g.stroke(); }   // lashes
  for (let i = 0; i < 14; i++) { const u = .2 + i / 14 * .7, px = -104 + 206 * u, py = 50 * 2 * u * (1 - u) + 4; inkLine([[px, py], [px + 2, py + 9]], 1.4, 'rgba(30,16,8,.7)'); }
  g.restore(); }

// ---- nose, front: bridge light, sides turning away, the ball of the tip, alar wings, nostrils ----
function anNose(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s);
  const P = SP([[-40, -150], [40, -150], [52, -60], [80, 20], [104, 70], [96, 110], [56, 124], [0, 118], [-56, 124], [-96, 110], [-104, 70], [-80, 20], [-52, -60]], 2);
  skinPart(P, -110, -155, 110, 130, (x_, y_) => .1 + .55 * Math.pow(Math.abs(x_) / 100, 2) + .2 * Math.max(0, x_ / 100) - .3 * ngs(x_, y_, -6, -40, 20, 90) - .3 * ngs(x_, y_, 0, 60, 30, 26) + .5 * ngs(x_, y_, 0, 112, 60, 12), { gap: 4.5, edge: false });
  crv([-34, -120], [-48, 0], [-70, 40], 2, 'rgba(80,40,24,.45)'); crv([34, -120], [48, 0], [70, 40], 2.4, 'rgba(80,40,24,.6)');
  crv([-60, 36], [-110, 70], [-70, 112], 3); crv([60, 36], [110, 70], [70, 112], 3);   // alar wings
  g.fillStyle = '#2a140a'; g.beginPath(); g.ellipse(-32, 108, 18, 9, .25, 0, TAU); g.fill(); g.beginPath(); g.ellipse(32, 108, 18, 9, -.25, 0, TAU); g.fill();
  g.fillStyle = 'rgba(255,240,220,.5)'; g.beginPath(); g.ellipse(-8, 58, 14, 10, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(-6, -60, 6, 30, 0, 0, TAU); g.fill();
  g.restore(); }

// ---- ear, side: helix rim, antihelix, the dark bowl, tragus, lobe ----
function anEar(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s);
  const E = SP([[-30, -150], [30, -166], [80, -140], [104, -80], [100, -10], [80, 40], [62, 80], [56, 120], [38, 162], [8, 172], [-16, 150], [-22, 110], [-30, 70], [-56, 40], [-62, -20], [-56, -100]], 3);
  skinPart(E, -65, -170, 108, 175, (x_, y_) => .16 + .3 * Math.max(0, x_ / 100), { gap: 4.5 });
  g.strokeStyle = 'rgba(80,40,24,.75)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-34, -110); g.bezierCurveTo(-10, -146, 70, -150, 82, -80); g.bezierCurveTo(90, -20, 60, 40, 44, 70); g.stroke();
  g.strokeStyle = 'rgba(90,40,24,.25)'; g.lineWidth = 14; g.beginPath(); g.moveTo(-26, -104); g.bezierCurveTo(-4, -134, 62, -136, 70, -80); g.bezierCurveTo(76, -26, 52, 30, 38, 60); g.stroke();
  g.strokeStyle = 'rgba(80,40,24,.7)'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(-6, -112); g.quadraticCurveTo(36, -100, 46, -50); g.quadraticCurveTo(48, 0, 26, 40); g.moveTo(10, -78); g.quadraticCurveTo(-10, -70, -20, -50); g.stroke();
  g.fillStyle = 'rgba(70,26,14,.6)'; g.beginPath(); g.moveTo(-28, -16); g.quadraticCurveTo(10, -40, 30, -6); g.quadraticCurveTo(30, 36, 4, 46); g.quadraticCurveTo(-26, 40, -28, -16); g.fill();
  g.fillStyle = 'rgba(20,8,4,.7)'; g.beginPath(); g.ellipse(-14, 18, 12, 16, 0, 0, TAU); g.fill();
  crv([-50, -10], [-30, 14], [-44, 44], 3); crv([2, 56], [24, 66], [38, 56], 2.4);
  g.fillStyle = 'rgba(210,90,80,.2)'; g.beginPath(); g.ellipse(22, 136, 30, 28, 0, 0, TAU); g.fill();
  g.restore(); }
// ---- lips, closed: cupid's bow, the fuller lower lip, vertical lip lines, a wet catch ----
function anLips(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s);
  const U = new Path2D(); U.moveTo(-150, 6); U.quadraticCurveTo(-80, -44, -22, -40); U.quadraticCurveTo(0, -30, 22, -40); U.quadraticCurveTo(80, -44, 150, 6); U.quadraticCurveTo(0, 0, -150, 6); U.closePath();
  const Lw = new Path2D(); Lw.moveTo(-150, 6); Lw.quadraticCurveTo(0, 12, 150, 6); Lw.quadraticCurveTo(110, 70, 0, 74); Lw.quadraticCurveTo(-110, 70, -150, 6); Lw.closePath();
  for (const [P, c0, c1] of [[U, '#b46a5c', '#7a3c32'], [Lw, '#c8806e', '#8a4a3c']]) { engrave(P, () => lineSet(70, i => along(10, v => [-150 + i * 4.4, -46 + v * 124])), (x_, y_) => .25 + .3 * Math.pow(Math.abs(x_) / 150, 2) + .2 * Math.max(0, x_ / 150), { base: lg(0, -44, 0, 74, [c0, c1]), ink: 'rgba(90,30,24,.5)', max: 2.4 }); }
  g.fillStyle = 'rgba(255,230,220,.45)'; g.beginPath(); g.ellipse(-24, 40, 50, 9, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(-30, -24, 24, 5, -.2, 0, TAU); g.fill();
  g.strokeStyle = '#3a1410'; g.lineWidth = 4; g.beginPath(); g.moveTo(-150, 6); g.quadraticCurveTo(0, 12, 150, 6); g.stroke(); edge(U, 2.4); edge(Lw, 2.4);
  g.restore(); }

// ---- mouth open, tongue out: lips round a dark cavity, upper teeth, the tongue with its groove and papillae ----
function anMouthOpen(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s);
  const O = new Path2D(); O.ellipse(0, 0, 150, 130, 0, 0, TAU); g.fillStyle = '#1a0606'; g.fill(O);
  g.save(); g.clip(O); for (let i = 0; i < 7; i++) { const tx = -96 + i * 32; rr(tx, -112, 30, 44, 8); g.fillStyle = lg(0, -112, 0, -68, ['#f4efe2', '#d8d0bc']); g.fill(); g.strokeStyle = 'rgba(120,100,70,.6)'; g.lineWidth = 2; g.stroke(); }
  rr(-120, -128, 240, 22, 6); g.fillStyle = '#b05a52'; g.fill(); g.restore();   // gum
  const TG = SP([[-110, -20], [-60, -50], [0, -56], [60, -50], [110, -20], [118, 80], [96, 200], [40, 250], [-40, 250], [-96, 200], [-118, 80]], 3);
  engrave(TG, () => lineSet(70, i => along(30, v => [-120 + v * 240, -56 + i * 4.4 + 10 * Math.pow((v - .5) * 2, 2)])), (x_, y_) => .2 + .4 * Math.pow(Math.abs(x_) / 118, 2) + .2 * Math.max(0, x_ / 118) + .3 * ngs(x_, y_, 0, 120, 10, 130), { base: lg(-118, 0, 118, 0, ['#e09088', '#c86a64', '#9a4a46']), ink: 'rgba(110,30,30,.45)', max: 2.6 });
  g.save(); g.clip(TG); for (let i = 0; i < 500; i++) circ(-110 + hash(i * 1.7) * 220, -40 + hash(i * 2.3) * 280, 1.4, `rgba(255,220,210,${.25 * hash(i * 3)})`); g.restore();
  crv([0, -20], [6, 100], [0, 200], 3, 'rgba(110,30,30,.55)'); edge(TG, 2.6);
  const RL = new Path2D(); RL.ellipse(0, 0, 176, 156, 0, 0, TAU); RL.ellipse(0, 0, 150, 130, 0, 0, TAU);
  g.save(); g.fillStyle = lg(0, -156, 0, 156, ['#b46a5c', '#c8806e', '#8a4a3c']); g.fill(RL, 'evenodd'); g.clip(RL, 'evenodd'); for (let i = 0; i < 120; i++) { const a = i / 120 * TAU; inkLine([[Math.cos(a) * 152, Math.sin(a) * 132], [Math.cos(a) * 172, Math.sin(a) * 152]], 1.4, 'rgba(90,30,24,.4)'); } g.restore();
  g.save(); g.strokeStyle = SK.line; g.lineWidth = 3; g.beginPath(); g.ellipse(0, 0, 176, 156, 0, 0, TAU); g.stroke(); g.restore();
  g.restore(); }

// ---- hands, front (palm) and back: the 5-digit hand from ys4.js, palm creases added for the palm side ----
function anHand(x, y, u, t, o = {}) { if (o.palm) { g.save(); g.translate(x, y); g.scale(-1, 1); ysHand(0, 0, u, t, { rot: Math.PI, curl: [0, 0, 0, 0], spread: .15, thumbA: .9, sleeve: false }); g.restore();
    g.save(); g.translate(x, y); g.strokeStyle = 'rgba(90,40,26,.7)'; g.lineWidth = 3; g.lineCap = 'round'; const k = u;
    g.beginPath(); g.moveTo(-.2 * k, -.18 * k); g.quadraticCurveTo(0, -.28 * k, .24 * k, -.2 * k); g.moveTo(-.22 * k, -.04 * k); g.quadraticCurveTo(0, -.12 * k, .2 * k, -.04 * k); g.moveTo(.1 * k, .4 * k); g.quadraticCurveTo(.12 * k, 0, .14 * k, -.2 * k); g.stroke(); g.restore(); }
  else ysHand(x, y, u, t, { rot: Math.PI, curl: [0, 0, 0, 0], spread: .15, thumbA: .9, sleeve: false }); }

// ---- the arm flexed: upper arm across, forearm up, a fist; the biceps peak, the forearm muscles, a vein ----
function anArmFlex(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s);
  const UA = SP([[-340, -70], [-240, -120], [-120, -170], [-20, -175], [70, -140], [130, -80], [170, 10], [150, 80], [60, 100], [-100, 96], [-240, 90], [-340, 100]], 3);
  skinPart(UA, -345, -180, 175, 105, (x_, y_) => .12 + .5 * Math.pow((y_ + 175) / 280, 1.6) - .28 * ngs(x_, y_, -60, -130, 110, 30) + .3 * ngs(x_, y_, 90, 50, 70, 40), { gap: 5 });
  crv([-240, -110], [-70, -230], [90, -130], 3); crv([-200, 50], [-40, 70], [110, 50], 2.4, 'rgba(80,40,24,.5)');
  const FA = SP([[70, -120], [80, -240], [110, -380], [150, -470], [240, -470], [270, -380], [262, -240], [230, -60], [170, 40]], 3);
  skinPart(FA, 65, -480, 275, 45, (x_, y_) => .1 + .55 * Math.pow((x_ - 70) / 205, 1.5), { vertical: true, gap: 5 });
  crv([130, -40], [180, -250], [196, -440], 2.2, 'rgba(80,40,24,.5)'); crv([110, -150], [140, -300], [170, -420], 5, 'rgba(90,110,140,.3)');
  ysHand(196, -470, 300, t, { rot: Math.PI, curl: [.95, .95, .95, .95], thumbA: -.3, thumbCurl: .7, sleeve: false });
  g.restore(); }
// ---- torso, front: neck root, clavicles, the chest, the sternum line, abs in rows, obliques, navel ----
function anTorso(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s);
  const T = SP([[-70, -360], [70, -360], [150, -320], [260, -300], [330, -250], [350, -160], [330, -60], [300, -40], [250, -20], [230, 80], [200, 180], [190, 260], [205, 360], [-205, 360], [-190, 260], [-200, 180], [-230, 80], [-250, -20], [-300, -40], [-330, -60], [-350, -160], [-330, -250], [-260, -300], [-150, -320]], 2);
  skinPart(T, -355, -365, 355, 365, (x_, y_) => .12 + .4 * Math.pow(Math.abs(x_) / 330, 2.4) + .22 * Math.max(0, x_ / 330) + .38 * (ngs(x_, y_, -120, -70, 130, 22) + ngs(x_, y_, 120, -70, 130, 22)) + .3 * ngs(x_, y_, 0, 100, 12, 240) + .3 * (ngs(x_, y_, -290, -40, 30, 40) + ngs(x_, y_, 290, -40, 30, 40)), { gap: 5, bow: 14 });
  crv([-30, -330], [-150, -300], [-280, -270], 3); crv([30, -330], [150, -300], [280, -270], 3);
  for (const sd of [-1, 1]) { crv([sd * 260, -290], [sd * 360, -200], [sd * 310, -60], 2.6); crv([sd * 20, -250], [sd * 220, -270], [sd * 270, -130], 3); crv([sd * 270, -130], [sd * 200, -50], [sd * 20, -70], 3); circ(sd * 150, -100, 8, 'rgba(150,80,64,.85)'); crv([sd * 230, 0], [sd * 150, 150], [sd * 120, 330], 2.6); }
  ink([[0, -260], [0, 320]], 2.2, 'rgba(80,40,24,.5)');
  for (const r of [0, 1, 2]) { const yy = -20 + r * 95; for (const sd of [-1, 1]) { rr(sd > 0 ? 12 : -102, yy, 90, 82, 32); g.strokeStyle = 'rgba(80,40,24,.55)'; g.lineWidth = 2.4; g.stroke(); } }
  g.fillStyle = 'rgba(70,30,18,.7)'; g.beginPath(); g.ellipse(0, 290, 8, 14, 0, 0, TAU); g.fill();
  g.restore(); }
// ---- torso, back: trapezius, shoulder blades, the spine groove, the lats ----
function anBack(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s);
  const T = SP([[-80, -300], [80, -300], [150, -270], [290, -220], [320, -120], [300, 0], [250, 120], [210, 240], [-210, 240], [-250, 120], [-300, 0], [-320, -120], [-290, -220], [-150, -270]], 2);
  skinPart(T, -330, -305, 330, 245, (x_, y_) => .16 + .35 * Math.pow(Math.abs(x_) / 300, 2) + .2 * Math.max(0, x_ / 300) + .45 * ngs(x_, y_, 0, 0, 16, 260) + .3 * (ngs(x_, y_, -150, -40, 50, 80) + ngs(x_, y_, 150, -40, 50, 80)), { gap: 5, bow: 12 });
  crv([-80, -300], [-200, -230], [-290, -220], 3); crv([80, -300], [200, -230], [290, -220], 3); crv([-150, -240], [-40, -120], [0, -40], 2.4); crv([150, -240], [40, -120], [0, -40], 2.4);   // trapezius
  for (const sd of [-1, 1]) { crv([sd * 80, -200], [sd * 190, -180], [sd * 200, -90], 2.6); crv([sd * 200, -90], [sd * 150, 0], [sd * 90, -60], 2.6); crv([sd * 220, 0], [sd * 180, 120], [sd * 110, 220], 2.4, 'rgba(80,40,24,.5)'); }   // scapulae, lats
  for (let i = 0; i < 10; i++) circ(0, -220 + i * 44, 3, 'rgba(80,40,24,.5)');
  g.restore(); }
// ---- neck with the collarbones ----
function anNeck(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s);
  const N = SP([[-90, -160], [90, -160], [100, -20], [220, 60], [240, 140], [-240, 140], [-220, 60], [-100, -20]], 2);
  skinPart(N, -245, -165, 245, 145, (x_, y_) => .14 + .45 * Math.pow(Math.abs(x_) / 220, 2) + .2 * Math.max(0, x_ / 220) + .5 * (1 - sm(y_, -160, -110)) * (Math.abs(x_) < 100 ? 1 : 0) + .3 * ngs(x_, y_, 0, 70, 30, 30), { gap: 4.5 });
  crv([-70, -140], [-40, -40], [-10, 50], 2.6); crv([70, -140], [40, -40], [10, 50], 2.6);   // sternocleidomastoids
  g.fillStyle = 'rgba(255,236,214,.35)'; g.beginPath(); g.ellipse(-4, -60, 14, 24, 0, 0, TAU); g.fill(); crv([-16, -40], [0, -30], [14, -40], 2, 'rgba(80,40,24,.5)');   // Adam's apple
  crv([-10, 70], [-120, 50], [-220, 70], 3); crv([10, 70], [120, 50], [220, 70], 3);
  g.restore(); }
// ---- shoulder cap (deltoid), elbow bent, knee ----
function anShoulder(x, y, s, t) { g.save(); g.translate(x, y); g.beginPath(); g.rect(-230 * s, -130 * s, 460 * s, 260 * s); g.clip(); anTorso(300 * s * 1.6, 220 * s * 1.6, s * 1.6, t); g.restore(); }
function anElbow(x, y, s, t) { g.save(); g.translate(x, y); g.beginPath(); g.rect(-220 * s, -150 * s, 440 * s, 300 * s); g.clip(); anArmFlex(-150 * s * 1.5, -20 * s * 1.5, s * 1.5, t); g.restore(); }
function anKnee(x, y, s, t) { g.save(); g.translate(x, y); g.beginPath(); g.rect(-160 * s, -270 * s, 320 * s, 540 * s); g.clip(); anLegs(-100 * s * 1.8, 0, s * 1.8, t); g.restore(); }
// ---- legs, front pair from mid-thigh: thighs, knees, shins, ankles, feet with toes ----
function anLegs(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s);
  for (const sd of [-1, 1]) { const X = v => sd * v;
    const P = SP([[X(14), -420], [X(200), -420], [X(205), -300], [X(180), -140], [X(150), -20], [X(146), 40], [X(168), 140], [X(150), 300], [X(112), 410], [X(108), 440], [X(58), 440], [X(52), 400], [X(48), 300], [X(40), 160], [X(56), 40], [X(52), -20], [X(30), -160], [X(18), -300]], 2);
    const x0 = sd > 0 ? 10 : -210; skinPart(P, x0, -425, x0 + 200, 445, (x_, y_) => { const u = (x_ * sd - 10) / 200; return .12 + .35 * Math.pow(Math.abs(u - .45) * 2, 2) + .18 * Math.max(0, x_ / 200) + .3 * ngs(x_, y_, X(100), 70, 50, 14) - .22 * ngs(x_, y_, X(100), 0, 40, 46); }, { gap: 5, bow: 6 });
    g.strokeStyle = SK.line; g.lineWidth = 2.4; g.beginPath(); g.ellipse(X(100), 0, 36, 42, 0, .3, Math.PI * 2 - .2); g.stroke();
    crv([X(150), -360], [X(120), -200], [X(110), -60], 2, 'rgba(80,40,24,.4)'); crv([X(60), 80], [X(150), 150], [X(150), 280], 2.2, 'rgba(80,40,24,.5)');
    anFootFront(X(84), 488, .58, t, sd); }
  g.restore(); }
function anFootFront(x, y, s, t, sd = 1) { g.save(); g.translate(x, y); g.scale(s * sd, s); const P = SP([[-70, -100], [70, -100], [100, 0], [150, 80], [140, 120], [-90, 120], [-110, 60], [-80, 0]], 2);
  skinPart(P, -115, -105, 155, 125, (x_, y_) => .14 + .3 * Math.pow((y_ + 100) / 225, 2) + .25 * Math.max(0, x_ / 150), { gap: 5, ew: 2.6 });
  for (let i = 0; i < 5; i++) { const tx = -70 + i * 48, tw = [30, 26, 24, 22, 20][i]; rr(tx, 96, tw * 1.4, 34, 14); g.fillStyle = lg(0, 96, 0, 130, [SK.hi, SK.lo]); g.fill(); g.strokeStyle = SK.line; g.lineWidth = 2; g.stroke(); rr(tx + 6, 100, tw * .9, 12, 5); g.fillStyle = 'rgba(240,220,210,.8)'; g.fill(); }
  g.restore(); }
// ---- foot, side: heel, arch, ankle bone, toes ----
function anFootSide(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s);
  const P = SP([[-170, -300], [-70, -300], [-60, -160], [-20, -100], [80, -50], [200, 0], [280, 40], [300, 80], [290, 110], [120, 118], [-60, 118], [-170, 110], [-220, 70], [-228, 0], [-200, -80], [-180, -180]], 2);
  skinPart(P, -232, -305, 305, 122, (x_, y_) => .12 + .35 * Math.pow((y_ + 300) / 420, 2) + .45 * ngs(x_, y_, 40, 112, 130, 10) - .25 * ngs(x_, y_, -130, -40, 30, 30) + .2 * ngs(x_, y_, 40, 60, 100, 30), { gap: 5 });
  circ(-130, -40, 26, 'rgba(255,236,214,.3)'); crv([-156, -40], [-130, -72], [-104, -40], 2.2, 'rgba(80,40,24,.55)');
  crv([-40, 118], [60, 70], [160, 116], 2, 'rgba(80,40,24,.4)');
  for (let i = 0; i < 4; i++) crv([190 + i * 22, 50 + i * 8], [204 + i * 22, 96], [214 + i * 22, 116], 1.8, 'rgba(80,40,24,.5)');
  g.fillStyle = 'rgba(240,220,210,.85)'; g.beginPath(); g.ellipse(286, 70, 14, 9, .5, 0, TAU); g.fill(); g.strokeStyle = SK.line; g.lineWidth = 1.6; g.stroke();
  g.restore(); }
// ---- sole: heel pad, arch, ball, five toe pads ----
function anSole(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s);
  const TO = [[-74, -268, 34], [-22, -290, 26], [18, -286, 24], [52, -272, 22], [80, -250, 20]];
  for (const [tx, ty, r] of TO) { const P = new Path2D(); P.ellipse(tx, ty, r, r * 1.25, 0, 0, TAU); skinPart(P, tx - r, ty - r * 1.3, tx + r, ty + r * 1.3, (x_, y_) => .14 + .3 * Math.max(0, (x_ - tx) / r), { gap: 4, ew: 2.2 }); }
  const P = SP([[-96, -230], [-30, -262], [40, -256], [96, -226], [104, -150], [80, -40], [66, 80], [76, 200], [50, 280], [-10, 300], [-66, 270], [-80, 180], [-40, 60], [-60, -60], [-100, -150]], 3);
  skinPart(P, -105, -265, 108, 305, (x_, y_) => .14 + .25 * Math.max(0, x_ / 100) + .3 * ngs(x_, y_, -40, 0, 30, 90), { gap: 5 });
  crv([-90, -190], [0, -170], [96, -186], 2, 'rgba(80,40,24,.45)'); for (let i = 0; i < 5; i++) crv([-60, -120 + i * 14], [10, -110 + i * 14], [70, -120 + i * 14], 1.2, 'rgba(80,40,24,.3)');
  g.restore(); }
// ---- a crop of short dark hair (for characters without a hat) ----
function anHair(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); const P = SP([[-200, 120], [-210, -20], [-170, -130], [-60, -190], [60, -190], [170, -130], [210, -20], [200, 120], [140, 30], [0, 10], [-140, 30]], 3);
  g.fillStyle = lg(-200, 0, 200, 0, ['#3a2618', '#24160c', '#140c06']); g.fill(P); g.save(); g.clip(P);
  for (let i = 0; i < 3600; i++) { const px = -210 + hash(i * 1.3) * 420, py = -190 + hash(i * 2.7) * 320, a = Math.atan2(py + 40, px) + Math.PI / 2 * (px < 0 ? -1 : 1) * .3 - Math.PI / 2, l = 14 + 22 * hash(i * 4); g.strokeStyle = hash(i * 5) > .75 ? 'rgba(150,110,80,.45)' : 'rgba(8,4,2,.5)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + Math.cos(a) * l * .5 + 4, py + Math.sin(a) * l * .5, px + Math.cos(a) * l, py + Math.sin(a) * l); g.stroke(); }
  g.restore(); edge(P, 2.6); g.restore(); }
