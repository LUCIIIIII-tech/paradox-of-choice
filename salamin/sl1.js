// ================= salamin, part 1: THE MAYA (Eurasian tree sparrow), the hero. Drawn like the daga rat: thousands of short feather strokes per region,
// binned by tone, a multiply shade, a screen lamp catch, a broken feather edge; ink only where the form is hard (bill, eye, claws).
// Profile facing right. Unit frame: s = 1 is about 1 px per unit * size; the body centre is the origin. Poses: perch, lunge (wings up, bill open), down (lying), fly. =================
const MAYA = { crown: ['#5a2c14', '#7a3c1c', '#9a5228', '#b8683a'], back: ['#3a2414', '#5a3a22', '#7a5434', '#9a7048', '#b88c60'], cheek: ['#c8c0b0', '#e0dace', '#f2eee6'], bib: ['#0c0806', '#1a1210', '#2a201a'], belly: ['#8a8278', '#a8a094', '#c4bcae', '#d8d2c4'], wing: ['#2a1a10', '#4a3020', '#6a4a30', '#8a6640', '#a8825a'], tail: ['#2a1c12', '#3e2a1c', '#5a4028'] };
const MYC = {};
// one feather stroke field inside a path: n strokes, each a short curved dash flowing along dir, coloured from pal by a shade function
function myStrokes(P, box, n, pal, dir, shade, len, wd, seed) { const [x0, y0, x1, y1] = box; g.save(); g.clip(P); g.lineCap = 'round';
  const bins = pal.map(() => []); for (let i = 0; i < n; i++) { const x = lerp(x0, x1, hash(i * 1.37 + seed)), y = lerp(y0, y1, hash(i * 2.71 + seed)); const v = clamp(shade(x, y) + (hash(i * 5.3 + seed) - .5) * .35); bins[Math.min(pal.length - 1, Math.floor(v * pal.length))].push(x, y); }
  for (let b = 0; b < pal.length; b++) { const v = bins[b]; g.strokeStyle = pal[b]; g.lineWidth = wd; g.beginPath(); for (let i = 0; i < v.length; i += 2) { const x = v[i], y = v[i + 1], [dx, dy] = dir(x, y), l = len * (.7 + .6 * hash(i + b * 77 + seed)); g.moveTo(x, y); g.quadraticCurveTo(x + dx * l * .5 + dy * l * .15, y + dy * l * .5 - dx * l * .15, x + dx * l, y + dy * l); } g.stroke(); }
  g.restore(); }
function myFeatherEdge(P, pts, col, len, wd) { g.lineCap = 'round'; g.strokeStyle = col; g.lineWidth = wd; g.beginPath(); for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; for (let k = 0; k < 6; k++) { const f = k / 6, x = lerp(a[0], b[0], f), y = lerp(a[1], b[1], f), nx = -(b[1] - a[1]), ny = b[0] - a[0], d = Math.hypot(nx, ny) || 1; const l = len * (.5 + hash(i * 13 + k)); g.moveTo(x, y); g.lineTo(x + (nx / d) * l * .4 - (b[0] - a[0]) / d * l, y + (ny / d) * l * .4 - (b[1] - a[1]) / d * l); } } g.stroke(); }
const myShade = (x, y) => clamp(.62 - (y + .1) * 1.3 + (x - .1) * .3);   // the lamp from the upper left
// one feather: a rounded vane with a dark centre and a pale edge, along a shaft from (0,0) to (len,0)
function myVane(len, wd, cols, edge) { const P = new Path2D(); P.moveTo(0, 0); P.quadraticCurveTo(len * .3, -wd, len * .8, -wd * .7); P.quadraticCurveTo(len * 1.04, -wd * .2, len, 0); P.quadraticCurveTo(len * 1.02, wd * .3, len * .8, wd * .6); P.quadraticCurveTo(len * .3, wd * .8, 0, 0);
  g.fillStyle = lg(0, -wd, 0, wd, cols); g.fill(P); g.save(); g.clip(P); g.strokeStyle = edge; g.lineWidth = wd * .35; g.stroke(P); for (let i = 0; i < 12; i++) { const x = len * (.1 + i * .07); nvLine([[x, 0], [x + len * .06, -wd * .8]], wd * .05, 'rgba(0,0,0,.25)'); nvLine([[x, 0], [x + len * .06, wd * .7]], wd * .05, 'rgba(0,0,0,.2)'); } g.restore();
  nvLine([[0, 0], [len * .96, 0]], wd * .07, 'rgba(30,20,10,.6)'); g.strokeStyle = 'rgba(10,6,4,.7)'; g.lineWidth = wd * .08; g.stroke(P); }
// the wing. open = 0 folded along the body .. 1 raised and spread. Built from rows: coverts (scalloped), the white bars, secondaries, long primaries.
function myWing(open, near) { const pv = [.16, -.14], a = open * 2.0; g.save(); g.translate(pv[0], pv[1]); g.rotate(a); const sp = open;   // spread
  const dk = near ? 1 : .72, C1 = ['#5a3a22', '#2a1a0e'], C2 = ['#7a5434', '#3a2614'], ED = near ? 'rgba(214,170,120,.85)' : 'rgba(150,120,90,.7)';
  // primaries: long, dark, fanning out as the wing opens
  for (let i = 8; i >= 0; i--) { g.save(); g.rotate(Math.PI - .1 - i * (.03 + sp * .07)); g.translate(.1, 0); myVane(.62 - i * .015, .05, C1, ED); g.restore(); }
  // secondaries
  for (let i = 6; i >= 0; i--) { g.save(); g.translate(-.04 + i * .012, .02 + i * .018); g.rotate(Math.PI - .25 - i * (.06 + sp * .05)); myVane(.36, .055, C2, ED); g.restore(); }
  // the coverts: three rows of small scalloped feathers, the white bar at the edge of the first two rows
  for (let r = 0; r < 3; r++) for (let i = 0; i < 7 - r; i++) { const x = -.02 - i * .055 - r * .02, y = -.06 + r * .045 + i * .012; g.save(); g.translate(x, y); g.rotate(Math.PI - .15 - sp * .2); myVane(.11 - r * .01, .045, r === 2 ? ['#a87a4e', '#6a4428'] : ['#8a5e3a', '#4a2e18'], r < 2 ? 'rgba(248,244,236,.95)' : ED); g.restore(); }
  // the shoulder: a soft brown mass that joins the wing to the body
  const SH = new Path2D(); SH.ellipse(-.04, -.02, .14, .08, -.15, 0, TAU); g.fillStyle = lg(-.18, -.1, .1, .06, ['#9a6a40', '#5a3a20']); g.fill(SH); myStrokes(SH, [-.18, -.1, .1, .06], 260, MAYA.back, () => [-1, .2], myShade, .04, .005, 31);
  g.restore(); }
// the tail: separate rounded feathers, slightly spread
function myTail(spread) { for (let i = -3; i <= 3; i++) { g.save(); g.rotate(Math.PI + i * (.04 + spread * .06)); myVane(.42 - Math.abs(i) * .012, .055, ['#4a3222', '#24160c'], 'rgba(170,130,90,.6)'); g.restore(); } }
// the whole bird, profile facing right. o: { pose, open, bill, eye, ruffle, blood }
function mayaDraw(o) { const pose = o.pose || 'perch', open = o.open || 0, bill = o.bill || 0, eye = o.eye === undefined ? 1 : o.eye;
  g.save(); if (pose === 'lunge') g.rotate(.28); if (pose === 'down') { g.translate(0, .1); g.rotate(1.25); }
  if (open > .2) { g.save(); g.translate(.03, -.03); myWing(open * 1.05, false); g.restore(); }
  g.save(); g.translate(-.34, .08); g.rotate(pose === 'fly' ? -.12 : .32); myTail(pose === 'fly' || pose === 'lunge' ? .8 : .1); g.restore();
  if (pose !== 'fly' && pose !== 'down') for (const [lx, fx] of [[.0, -.04], [.09, .07]]) { nvLine([[lx, .18], [lx - .01, .33], [fx, .4]], .026, '#1a100a'); nvLine([[lx, .18], [lx - .01, .33], [fx, .4]], .016, '#b08878'); for (const da of [-.5, .1, .6]) { nvLine([[fx, .4], [fx + Math.cos(da) * .075, .405 + Math.sin(da) * .02]], .016, '#1a100a'); nvLine([[fx, .4], [fx + Math.cos(da) * .072, .405 + Math.sin(da) * .02]], .009, '#8a6a5c'); } }
  if (pose === 'fly') for (const s of [0, .05]) { nvLine([[s, .16], [-.06 + s, .26]], .02, '#1a100a'); nvLine([[s, .16], [-.06 + s, .26]], .012, '#b08878'); }
  // body silhouette: plump breast, the back, a round head with a small forehead
  const BP = [[.56, -.3], [.53, -.4], [.45, -.47], [.33, -.48], [.22, -.42], [.15, -.3], [.02, -.22], [-.2, -.2], [-.38, -.1], [-.44, .04], [-.36, .16], [-.12, .24], [.12, .22], [.3, .1], [.42, -.06], [.5, -.18]];
  const B = n3Path(BP), BB = nvBox(BP); g.fillStyle = lg(0, -.5, 0, .3, [MAYA.back[3], MAYA.belly[2]]); g.fill(B);
  myStrokes(B, BB, 3000, MAYA.belly, () => [-.55, .8], (x, y) => myShade(x, y) + .2, .045, .005, 11);
  // back and nape: brown with black streaks, above a soft line from the nape to the tail
  g.save(); g.clip(B); g.beginPath(); g.moveTo(.18, -.6); g.lineTo(.2, -.32); g.quadraticCurveTo(.02, -.1, -.5, .06); g.lineTo(-.6, -.6); g.closePath(); g.clip(); myStrokes(B, BB, 2400, MAYA.back, () => [-1, .25], myShade, .06, .0055, 13); for (let i = 0; i < 12; i++) { const x = .12 - i * .05, y = -.26 + i * .02; nvLine([[x, y], [x - .07, y + .025]], .012, 'rgba(14,8,4,.6)'); } g.restore();
  // head: chestnut crown to the eye line; a small white cheek; the black ear spot; a white half-collar; the black chin
  const HC = new Path2D(); HC.ellipse(.38, -.33, .17, .16, 0, 0, TAU); g.save(); g.clip(B); g.clip(HC);
  g.fillStyle = MAYA.cheek[1]; g.fillRect(.1, -.6, .6, .5); myStrokes(HC, [.2, -.5, .56, -.16], 700, MAYA.cheek, () => [-1, .4], (x, y) => myShade(x, y) + .35, .03, .0045, 17);
  const CR = new Path2D(); CR.moveTo(.2, -.4); CR.quadraticCurveTo(.3, -.54, .48, -.48); CR.quadraticCurveTo(.56, -.42, .55, -.34); CR.quadraticCurveTo(.46, -.35, .4, -.34); CR.quadraticCurveTo(.3, -.32, .2, -.3); CR.closePath(); g.fillStyle = MAYA.crown[2]; g.fill(CR); myStrokes(CR, [.18, -.52, .57, -.28], 600, MAYA.crown, () => [-1, .2], myShade, .04, .0055, 19);
  mkEll2(.32, -.27, .034, .03, 'rgba(14,8,6,.92)');
  const BIB = new Path2D(); BIB.moveTo(.53, -.27); BIB.quadraticCurveTo(.52, -.18, .45, -.15); BIB.quadraticCurveTo(.45, -.22, .47, -.27); BIB.closePath(); g.fillStyle = '#120c08'; g.fill(BIB);
  g.restore();
  // shade and lamp over everything on the body
  g.save(); g.clip(B); g.globalCompositeOperation = 'multiply'; g.fillStyle = lg(-.1, -.45, .15, .3, ['rgba(255,255,255,0)', 'rgba(70,46,32,.55)']); g.fillRect(-.6, -.6, 1.3, 1); g.globalCompositeOperation = 'screen'; g.fillStyle = rg(.28, -.42, .01, .4, ['rgba(255,226,180,.32)', 'rgba(0,0,0,0)']); g.fillRect(-.6, -.6, 1.3, 1); g.restore();
  myFeatherEdge(B, BP, 'rgba(70,48,30,.75)', .028, .0045); g.strokeStyle = 'rgba(12,8,6,.45)'; g.lineWidth = .0045; g.stroke(B);
  if (o.ruffle) for (let i = 0; i < 26; i++) { const a = hash(i * 3) * TAU, r = .18 + hash(i * 5) * .16; nvLine([[Math.cos(a) * r, Math.sin(a) * r * .7], [Math.cos(a) * (r + .05), Math.sin(a) * (r + .05) * .7 - .02]], .007, 'rgba(110,80,54,.7)'); }
  // the folded near wing
  myWing(open, true);
  // the bill: stout and conical, dark grey with a lighter cutting edge; opens on attack
  g.save(); g.translate(.54, -.33); const ba = bill * .4; g.save(); g.rotate(-ba); n3Piece([[0, -.04], [.04, -.042], [.115, -.008, 1], [0, .006]], ['#4a4246', '#26202a', '#0a0808'], { lw: .005, sh: .003, sw: .008 }); nvLine([[.02, -.03], [.08, -.018]], .006, 'rgba(255,255,255,.35)'); g.restore(); g.save(); g.rotate(ba * .8); n3Piece([[0, .004], [.1, .004, 1], [.03, .034], [0, .036]], ['#5a5054', '#2c2428', '#0e0a0c'], { lw: .005, sh: .003, sw: .008 }); g.restore();
  if (o.blood) { mkEll2(.09, -.006, .016, .01, '#a0161a'); mkEll2(.05, .026, .01, .018, 'rgba(150,20,24,.85)'); } g.restore();
  // the eye on the crown line: dark, wet, two highlights; a lid when spent
  const ex = .47, ey = -.36, r = .028; mkEll2(ex, ey, r * 1.3, r * 1.25, '#2a160c'); g.save(); g.beginPath(); g.ellipse(ex, ey, r, r * Math.max(.1, eye), 0, 0, TAU); g.clip(); g.fillStyle = rg(ex - r * .3, ey - r * .3, r * .1, r * 1.2, ['#1e120a', '#060302', '#000']); g.fillRect(ex - r, ey - r, r * 2, r * 2); mkEll2(ex - r * .38, ey - r * .42, r * .22, r * .16, 'rgba(255,252,240,.95)'); circ(ex + r * .38, ey + r * .32, r * .08, 'rgba(255,240,210,.5)'); g.restore();
  g.strokeStyle = '#0a0604'; g.lineWidth = .006; g.beginPath(); g.ellipse(ex, ey, r, r * Math.max(.1, eye), 0, 0, TAU); g.stroke();
  if (eye < .9) { g.fillStyle = MAYA.crown[1]; g.beginPath(); g.ellipse(ex, ey - r * eye, r * 1.1, r * (1 - eye) * 1.05, 0, Math.PI, TAU); g.fill(); }
  g.restore(); }
function mkEll2(x, y, rx, ry, col) { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill(); }
// cached frames: a pose + a wing phase; drawn at 900 px per unit
function mayaC(pose, f, o = {}) { const key = pose + f + (o.blood ? 'b' : '') + (o.eye !== undefined ? 'e' + o.eye : ''); return MYC[key] || (MYC[key] = paint(mk(1800, 1500), () => { g.translate(900, 760); g.scale(900, 900);
  const op = pose === 'lunge' ? .55 + .45 * Math.sin(f / 6 * TAU) : pose === 'fly' ? .5 + .5 * Math.sin(f / 6 * TAU) : 0; mayaDraw({ pose, open: op, bill: pose === 'lunge' ? .8 : 0, eye: o.eye, ruffle: pose === 'lunge' || pose === 'down', blood: o.blood }); })); }
// place the maya: x, y = body centre; size = px per unit; ph drives the wing frames
function maya(x, y, size, t, o = {}) { const pose = o.pose || 'perch', f = pose === 'lunge' || pose === 'fly' ? Math.floor((((o.ph === undefined ? t * 14 : o.ph) / TAU) % 1 + 1) % 1 * 6) : 0, C = mayaC(pose, f, o), k = size / 900;
  g.save(); g.translate(x, y + (pose === 'perch' ? Math.sin(t * 2.2) * size * .005 : 0)); g.rotate(o.rot || 0); g.scale(k * (o.flip ? -1 : 1), k * (1 + (pose === 'perch' ? Math.sin(t * 3.1) * .01 : 0))); if (o.a !== undefined) g.globalAlpha *= o.a; g.drawImage(C, -900, -760); g.restore(); }
// a loose feather drifting
function myFeather(x, y, s, rot, col) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = col || '#7a5434'; g.beginPath(); g.moveTo(0, -40); g.quadraticCurveTo(14, -10, 4, 34); g.lineTo(-4, 34); g.quadraticCurveTo(-14, -10, 0, -40); g.fill(); nvLine([[0, -38], [0, 44]], 2, '#2a1a10'); for (let i = 0; i < 8; i++) { nvLine([[0, -28 + i * 8], [8, -32 + i * 8]], 1, 'rgba(0,0,0,.35)'); nvLine([[0, -28 + i * 8], [-8, -32 + i * 8]], 1, 'rgba(0,0,0,.35)'); } g.restore(); }
