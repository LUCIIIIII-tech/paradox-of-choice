
// ================= object 1 (detailed): the trapo, a generic Filipino politician, nobody in particular =================
// mid-fifties, slicked hair greying at the temples, heavy brows, jowls, a neat moustache, a white barong over a camisa de chino,
// dark slacks, shined shoes, a gold watch. Light from the upper left, ink outlines, hatching in the shadows.
const TQ = { skin: ['#ecc4a0', '#d6a47c', '#b07c58', '#7a5034'], lip: '#a0584a', hair: ['#0e0c10', '#24202a', '#4c4858'], grey: '#a8a4a0',
  bar: ['#ffffff', '#f4efe2', '#ddd5c2', '#b4ab96'], sando: 'rgba(170,160,140,.35)', pants: ['#3a3e4a', '#262a34', '#14161c'], shoe: ['#5a3a2a', '#2a1a12', '#0a0606'], gold: ['#f8e090', '#d0a840', '#806020'] };
function tubeQ(J, ws) { const C_ = chaikin(J, 3), n = C_.length, D = [0]; for (let i = 1; i < n; i++) D.push(D[i - 1] + Math.hypot(C_[i][0] - C_[i - 1][0], C_[i][1] - C_[i - 1][1])); const len = D[n - 1] || 1;
  const Wf = u => { const k = u * (ws.length - 1), i = Math.min(ws.length - 2, Math.floor(k)), f = k - i; return lerp(ws[i], ws[i + 1], f * f * (3 - 2 * f)); };
  const N_ = i => { const a = C_[Math.max(0, i - 1)], b = C_[Math.min(n - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]; };
  const Lf = [], Rt = [], HW = []; for (let i = 0; i < n; i++) { const [nx, ny] = N_(i), w = Wf(D[i] / len) / 2; HW.push(w); Lf.push([C_[i][0] + nx * w, C_[i][1] + ny * w]); Rt.push([C_[i][0] - nx * w, C_[i][1] - ny * w]); }
  const cap = (c, w, a0) => { const out = []; for (let k = 1; k < 8; k++) { const a = a0 - Math.PI * k / 8; out.push([c[0] + Math.cos(a) * w, c[1] + Math.sin(a) * w]); } return out; };
  const [tnx, tny] = N_(n - 1), [bnx, bny] = N_(0);
  return { Q: [...Lf, ...cap(C_[n - 1], HW[n - 1], Math.atan2(tny, tnx)), ...Rt.slice().reverse(), ...cap(C_[0], HW[0], Math.atan2(bny, bnx) + Math.PI)], C: C_, HW, Lf, Rt, dir: Math.atan2(C_[n - 1][1] - C_[n - 2][1], C_[n - 1][0] - C_[n - 2][0]) }; }
// a cloth or skin tube: base, a lit edge on the lamp side, hatching on the far side, ink outline, optional fold marks
function clothTube(J, ws, pal, o = {}) { const T_ = tubeQ(J, ws), { Q, C, Lf, Rt } = T_, W0 = Math.max(...ws); polyPath(Q); g.fillStyle = pal[1]; g.fill(); g.save(); polyPath(Q); g.clip();
  const side = (pts, col, w) => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.strokeStyle = col; g.lineWidth = w; g.stroke(); };
  const lit = (Lf[0][0] < Rt[0][0]) ? Lf : Rt, shd = lit === Lf ? Rt : Lf; side(lit, pal[0], W0 * .5); side(shd, pal[2], W0 * .6);
  const [x0, y0, x1, y1] = bbox(Q); hatchR(lerp(x0, x1, .5), y0, x1, y1, Math.max(3, W0 * .09), .9, `rgba(30,20,14,${o.hatch === undefined ? .18 : o.hatch})`, Math.max(1, W0 * .02));
  g.restore(); g.save(); polyPath(Q); g.clip();
  if (o.folds) for (let i = 4; i < C.length - 4; i += Math.max(3, Math.floor(C.length / o.folds))) { const a = Lf[i], b = Rt[i]; curve([lerp(a[0], b[0], .15), lerp(a[1], b[1], .15)], [lerp(a[0], b[0], .5) + (C[i + 1][0] - C[i][0]) * 3, lerp(a[1], b[1], .5) + (C[i + 1][1] - C[i][1]) * 3], [lerp(a[0], b[0], .8), lerp(a[1], b[1], .8)], Math.max(1, W0 * .035), 'rgba(80,70,50,.35)'); }
  g.restore(); polyPath(Q); g.strokeStyle = INKC; g.lineWidth = Math.max(1.8, W0 * .055); g.lineJoin = 'round'; g.stroke(); return T_; }
function hatchR(x0, y0, x1, y1, gap, ang, col, w) { g.save(); g.beginPath(); g.rect(x0, y0, x1 - x0, y1 - y0); g.clip(); hatch(x0, y0, x1, y1, gap, ang, col, w); g.restore(); }
function bbox(Q) { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of Q) { if (x < x0) x0 = x; if (y < y0) y0 = y; if (x > x1) x1 = x; if (y > y1) y1 = y; } return [x0, y0, x1, y1]; }
// a hand at p pointing along ang; kind: relax | thumb | open | shake | point
function tHand(p, ang, r, kind = 'relax', flip = 1) { const sk = TQ.skin, lw = Math.max(1.4, r * .09); g.save(); g.translate(p[0], p[1]); if (kind === 'thumb') { g.translate(0, -r * .3); } else { g.rotate(ang); g.scale(1, flip); }
  const finger = (pts, w) => { line(pts, w + lw * 2, INKC); line(pts, w, sk[1]); line(pts.slice(0, 2).map(q => [q[0], q[1] - w * .2]), w * .35, 'rgba(255,235,215,.5)'); const e = pts[pts.length - 1], d = pts[pts.length - 2], a = Math.atan2(e[1] - d[1], e[0] - d[0]); g.save(); g.translate(e[0], e[1]); g.rotate(a); ell(-w * .15, -w * .05, w * .28, w * .22); g.fillStyle = '#f0d0bc'; g.fill(); g.restore(); };
  const palm = () => { g.beginPath(); g.moveTo(-r * .2, -r * .42); g.quadraticCurveTo(r * .55, -r * .5, r * .62, -r * .1); g.quadraticCurveTo(r * .62, r * .4, r * .1, r * .45); g.quadraticCurveTo(-r * .3, r * .4, -r * .32, 0); g.closePath(); g.fillStyle = lg(0, -r * .5, 0, r * .5, [sk[0], sk[1], sk[2]]); g.fill(); g.strokeStyle = INKC; g.lineWidth = lw; g.stroke(); };
  if (kind === 'thumb') { // a fist, thumb up
    rr(-r * .35, -r * .45, r * 1.0, r * .95, r * .3); g.fillStyle = lg(-r * .35, 0, r * .65, 0, [sk[0], sk[1], sk[2]]); g.fill(); g.strokeStyle = INKC; g.lineWidth = lw; g.stroke();
    for (let k = 0; k < 4; k++) { const y = -r * .3 + k * r * .23; curve([r * .62, y], [r * .72, y + r * .1], [r * .6, y + r * .2], lw, INKC); line([[r * .1, y + r * .2], [r * .55, y + r * .2]], lw * .5, 'rgba(110,60,40,.45)'); }
    finger([[-r * .2, -r * .4], [-r * .28, -r * .85], [-r * .25, -r * 1.2]], r * .32); }
  else if (kind === 'open') { palm(); for (let k = 0; k < 4; k++) { const a = -.5 + k * .3, L1 = r * (.95 - Math.abs(k - 1.3) * .12); finger([[r * .5 * Math.cos(a) + r * .1, r * .5 * Math.sin(a)], [r * .1 + Math.cos(a) * (r * .5 + L1 * .5), Math.sin(a) * (r * .5 + L1 * .5)], [r * .1 + Math.cos(a) * (r * .5 + L1), Math.sin(a) * (r * .5 + L1)]], r * .22); } finger([[-r * .1, -r * .35], [r * .1, -r * .75], [r * .35, -r * .95]], r * .26); palm(); }
  else if (kind === 'point') { palm(); finger([[r * .5, -r * .25], [r * 1.0, -r * .28], [r * 1.45, -r * .3]], r * .23); for (let k = 1; k < 4; k++) curve([r * .55, -r * .25 + k * r * .2], [r * .8, -r * .2 + k * r * .2], [r * .6, -r * .05 + k * r * .2], r * .2, sk[2]); finger([[-r * .1, -r * .35], [r * .2, -r * .55], [r * .4, -r * .5]], r * .25); }
  else { palm(); for (let k = 0; k < 4; k++) { const y = -r * .32 + k * r * .22, L1 = r * (.8 - Math.abs(k - 1.3) * .1), c = kind === 'shake' ? 0 : .5; finger([[r * .55, y], [r * .55 + L1 * .6, y + r * .05], [r * .55 + L1 * (1 - c * .4), y + r * (.1 + c * .3)]], r * .21); } finger([[-r * .1, -r * .38], [r * .25, -r * .62], [r * .5, -r * .6]], r * .25); }
  g.restore(); }
// the face, front view, at the origin; r = half the head height. expr: grin | smile | sing | cold
function tFace(r, o = {}) { const sk = TQ.skin, lw = Math.max(1.8, r * .03), ex = o.expr || 'grin', grin = ex === 'grin' ? 1 : 0, sing = ex === 'sing' ? 1 : 0, smile = ex === 'smile' ? 1 : 0, cold = ex === 'cold' ? 1 : 0, happy = grin || sing || smile, sq = grin * .6 + sing * .7 + smile * .3;
  // ears
  for (const sd of [-1, 1]) { g.save(); g.translate(sd * r * .76, r * .02); g.scale(sd, 1); g.beginPath(); g.moveTo(0, -r * .2); g.bezierCurveTo(r * .2, -r * .32, r * .26, r * .05, r * .14, r * .26); g.quadraticCurveTo(r * .06, r * .36, -r * .02, r * .26); g.closePath(); g.fillStyle = lg(0, -r * .3, r * .25, r * .3, [sk[1], sk[2]]); g.fill(); g.strokeStyle = INKC; g.lineWidth = lw; g.stroke(); curve([r * .04, -r * .14], [r * .18, -r * .12], [r * .1, r * .14], lw * .8, 'rgba(100,50,30,.7)'); g.restore(); }
  // the head: temples, cheekbones, heavy jowls, a soft chin
  const F = catmull([[-.68, -.4], [-.72, .02], [-.7, .4], [-.58, .7], [-.34, .92], [0, 1.0], [.34, .92], [.58, .7], [.7, .4], [.72, .02], [.68, -.4], [.56, -.8], [.3, -.98], [0, -1.02], [-.3, -.98], [-.56, -.8]].map(([x, y]) => [x * r, y * r]), true, 6);
  polyPath(F); g.fillStyle = rg(-r * .3, -r * .3, r * .1, r * 1.3, [sk[0], sk[1], sk[2]]); g.fill(); g.save(); polyPath(F); g.clip();
  g.fillStyle = 'rgba(220,120,100,.18)'; for (const sd of [-1, 1]) { ell(sd * r * .42, r * .28, r * .2, r * .14); g.fill(); }                                  // the warm of the cheeks
  g.fillStyle = lg(r * .2, 0, r * .8, 0, ['rgba(120,60,30,0)', 'rgba(120,60,30,.28)']); g.fillRect(0, -r, r, r * 2.2); hatchR(r * .48, -r * .6, r * .9, r * .9, Math.max(4, r * .055), .85, 'rgba(90,46,24,.22)', Math.max(1, r * .01));                                            // the side away from the lamp
  hatchR(-r * .5, r * .8, r * .7, r * 1.1, Math.max(4, r * .05), -.6, 'rgba(90,46,24,.2)', Math.max(1, r * .01));                                                  // under the jaw
  curve([-r * .55, r * .62], [-r * .45, r * .82], [-r * .25, r * .9], lw * .6, 'rgba(110,60,40,.45)'); curve([r * .55, r * .62], [r * .45, r * .82], [r * .25, r * .9], lw * .6, 'rgba(110,60,40,.45)');   // jowls
  if (cold) { g.fillStyle = 'rgba(14,8,10,.6)'; g.fillRect(r * .02, -r * 1.2, r * 1.2, r * 2.4); }
  g.restore(); polyPath(F); g.strokeStyle = INKC; g.lineWidth = lw; g.stroke();
  curve([-r * .3, r * 1.0], [0, r * 1.08], [r * .3, r * 1.0], lw * .7, 'rgba(90,46,24,.55)');                                                               // the second chin
  // hair: slicked back from a hard part on his right, grey at the temples, combed lines, a wet shine
  const Hh = catmull([[-.71, -.2], [-.78, -.56], [-.64, -.92], [-.3, -1.16], [.08, -1.2], [.46, -1.1], [.72, -.84], [.78, -.5], [.71, -.18], [.64, -.48], [.48, -.68], [.22, -.75], [-.05, -.74], [-.28, -.7], [-.36, -.73], [-.5, -.66], [-.64, -.46]].map(([x, y]) => [x * r, y * r]), true, 5);
  polyPath(Hh); g.fillStyle = lg(0, -r * 1.12, 0, -r * .2, TQ.hair); g.fill(); g.save(); polyPath(Hh); g.clip(); g.lineCap = 'round';
  for (let k = 0; k < 26; k++) { const x0 = -r * .36 + (k - 8) * r * .06, sd = x0 < -r * .36 ? -1 : 1; curve([x0, -r * .6], [x0 + sd * r * .25, -r * .95], [x0 + sd * r * .55, -r * 1.05], Math.max(1, r * .011), k % 3 ? 'rgba(120,120,150,.35)' : 'rgba(0,0,0,.5)'); }
  for (const sd of [-1, 1]) { g.fillStyle = lg(sd * r * .8, -r * .2, sd * r * .58, -r * .55, ['rgba(170,166,160,.75)', 'rgba(170,166,160,0)']); g.fillRect(sd > 0 ? r * .5 : -r * .85, -r * .75, r * .35, r * .6); }      // grey temples
  curve([-r * .2, -r * .96], [r * .15, -r * 1.06], [r * .5, -r * .9], r * .07, 'rgba(240,240,255,.3)'); g.restore(); polyPath(Hh); g.strokeStyle = INKC; g.lineWidth = lw; g.stroke();
  line([[-r * .36, -r * .72], [-r * .3, -r * 1.12]], lw * .8, 'rgba(230,210,190,.6)');                                                                     // the part

  // brows: thick, hair by hair; raised in the grin, lowered and pinched when cold
  for (const sd of [-1, 1]) { const by = -r * .3 - r * .06 * happy + r * .06 * cold, inner = cold ? r * .06 : 0; const P = [[sd * r * .1, by + inner], [sd * r * .3, by - r * .06], [sd * r * .52, by + r * .02]];
    line(P, r * .08, '#241a18'); g.strokeStyle = '#3a2c28'; g.lineWidth = Math.max(1, r * .012); g.beginPath(); for (let k = 0; k < 12; k++) { const u = k / 11, x = lerp(P[0][0], P[2][0], u), y = lerp(P[0][1], P[2][1], u) - Math.sin(u * Math.PI) * r * .05; g.moveTo(x, y + r * .03); g.lineTo(x + sd * r * .05, y - r * .03); } g.stroke(); }
  // eyes: lids, an amber-brown iris, bags beneath; crow's feet when he smiles
  for (const sd of [-1, 1]) { const ex_ = sd * r * .3, ey = -r * .12, open = 1 - sq * .7 - cold * .35;
    curve([ex_ - r * .17, ey - r * .02], [ex_, ey - r * .17], [ex_ + r * .17, ey - r * .02], lw * .7, 'rgba(90,46,24,.6)');                                // the crease
    g.save(); g.beginPath(); g.moveTo(ex_ - r * .15, ey); g.quadraticCurveTo(ex_, ey - r * .11 * open, ex_ + r * .15, ey); g.quadraticCurveTo(ex_, ey + r * .07 * open, ex_ - r * .15, ey); g.closePath(); g.fillStyle = '#f4ece0'; g.fill(); g.clip();
    circ(ex_ + (cold ? -sd * r * .02 : 0), ey - r * .01, r * .07, '#4a2a14'); circ(ex_ + (cold ? -sd * r * .02 : 0), ey - r * .01, r * .035, '#0a0604'); if (!cold) circ(ex_ - r * .03, ey - r * .04, r * .016, '#fff');
    g.fillStyle = 'rgba(80,40,20,.35)'; g.fillRect(ex_ - r * .2, ey - r * .15, r * .4, r * .06); g.restore();
    g.beginPath(); g.moveTo(ex_ - r * .15, ey); g.quadraticCurveTo(ex_, ey - r * .11 * open, ex_ + r * .15, ey); g.strokeStyle = INKC; g.lineWidth = lw * 1.2; g.stroke();
    curve([ex_ - r * .12, ey + r * .1], [ex_, ey + r * .15], [ex_ + r * .12, ey + r * .09], lw * .5, 'rgba(110,60,40,.5)');                                  // the bag
    if (happy) for (let k = 0; k < 3; k++) curve([ex_ + sd * r * .17, ey - r * .03 + k * r * .05], [ex_ + sd * r * .24, ey - r * .02 + k * r * .07], [ex_ + sd * r * .28, ey + k * r * .1], lw * .45, 'rgba(110,60,40,.5)'); }
  // nose: bridge shading, a round tip, wings and nostrils, the folds down to the mouth
  curve([-r * .07, -r * .1], [-r * .1, r * .1], [-r * .14, r * .2], lw * .6, 'rgba(110,60,40,.5)'); g.save(); g.beginPath(); g.moveTo(r * .05, -r * .1); g.lineTo(r * .14, r * .2); g.lineTo(r * .02, r * .2); g.closePath(); g.fillStyle = 'rgba(110,60,40,.18)'; g.fill(); g.restore();
  ell(0, r * .24, r * .1, r * .08); g.fillStyle = rg(-r * .03, r * .2, 0, r * .1, ['rgba(255,225,200,.6)', 'rgba(180,110,80,0)']); g.fill();
  for (const sd of [-1, 1]) { curve([sd * r * .08, r * .18], [sd * r * .2, r * .24], [sd * r * .1, r * .32], lw * .8, 'rgba(90,46,24,.8)'); ell(sd * r * .07, r * .3, r * .035, r * .02); g.fillStyle = '#3a1a10'; g.fill(); }
  const fold = .6 + .5 * happy; for (const sd of [-1, 1]) curve([sd * r * .2, r * .26], [sd * r * (.32 + .04 * happy), r * .42], [sd * r * (.28 + .06 * happy), r * .6], lw * fold * .8, 'rgba(110,60,40,.55)');
  // moustache
  g.beginPath(); g.moveTo(-r * .2, r * .41); g.quadraticCurveTo(0, r * .35, r * .2, r * .41); g.quadraticCurveTo(0, r * .385, -r * .2, r * .41); g.closePath(); g.fillStyle = '#2a2024'; g.fill(); g.strokeStyle = '#2a2024'; g.lineWidth = r * .02; g.stroke();
  // the mouth
  const my = r * .53;
  if (grin || sing) { const w = r * (grin ? .3 : .19), h = r * (grin ? .17 : .24); g.beginPath(); g.moveTo(-w, my - r * .03 * grin); g.quadraticCurveTo(0, my + h * 1.2, w, my - r * .03 * grin); g.quadraticCurveTo(0, my + (sing ? -h * .5 : r * .015), -w, my - r * .03 * grin); g.closePath(); g.fillStyle = '#5a1a16'; g.fill();
    g.save(); g.clip(); g.fillStyle = '#fbf6ea'; g.fillRect(-w, my - h, w * 2, h * (grin ? 1.25 : .7)); for (let k = -3; k <= 3; k++) line([[k * w / 4, my - h], [k * w / 4, my + r * .05]], 1.1, 'rgba(140,120,100,.5)'); ell(0, my + h * .9, w * .55, h * .4); g.fillStyle = '#b04a48'; g.fill(); g.restore();
    g.beginPath(); g.moveTo(-w, my - r * .03 * grin); g.quadraticCurveTo(0, my + h * 1.2, w, my - r * .03 * grin); g.strokeStyle = INKC; g.lineWidth = lw; g.stroke(); curve([-w * .7, my + h * 1.1], [0, my + h * 1.35], [w * .7, my + h * 1.1], lw * .7, TQ.lip); }
  else if (smile) { curve([-r * .26, my - r * .03], [0, my + r * .1], [r * .26, my - r * .03], lw * 1.2, INKC); curve([-r * .14, my + r * .1], [0, my + r * .14], [r * .14, my + r * .1], lw * .9, TQ.lip); for (const sd of [-1, 1]) curve([sd * r * .3, my - r * .06], [sd * r * .33, my], [sd * r * .3, my + r * .05], lw * .6, 'rgba(110,60,40,.5)'); }
  else { line([[-r * .22, my + r * .02], [0, my], [r * .22, my + r * .03]], lw * 1.2, INKC); curve([-r * .14, my + r * .1], [0, my + r * .12], [r * .14, my + r * .1], lw * .8, TQ.lip); }
  curve([-r * .06, r * .78], [0, r * .82], [r * .06, r * .78], lw * .5, 'rgba(110,60,40,.4)'); }
// poses: units of h, origin on the ground between the feet; 1 = his right (screen left), 2 = his left (screen right)
const TPOSE = {
  stand: { hd: [0, -.905], sh: -.795, hip: -.47, e1: [-.175, -.62], h1: [-.19, -.47], e2: [.175, -.62], h2: [.19, -.47], k1: [-.06, -.25], f1: [-.07, -.015], k2: [.06, -.25], f2: [.07, -.015], hand1: 'relax', hand2: 'relax', tilt: 0 },
  thumb: { hd: [0, -.905], sh: -.795, hip: -.47, e1: [-.175, -.62], h1: [-.19, -.47], e2: [.21, -.64], h2: [.23, -.78], k1: [-.06, -.25], f1: [-.07, -.015], k2: [.06, -.25], f2: [.07, -.015], hand1: 'relax', hand2: 'thumb', tilt: -.04 },
  wave: { hd: [0, -.905], sh: -.795, hip: -.47, e1: [-.175, -.62], h1: [-.19, -.47], e2: [.25, -.86], h2: [.27, -1.02], k1: [-.06, -.25], f1: [-.07, -.015], k2: [.06, -.25], f2: [.07, -.015], hand1: 'relax', hand2: 'open', tilt: -.06 },
  dance: { hd: [.02, -.9], sh: -.79, hip: -.465, e1: [-.24, -.86], h1: [-.15, -1.0], e2: [.25, -.68], h2: [.31, -.8], k1: [-.08, -.24], f1: [-.12, -.015], k2: [.1, -.22], f2: [.07, -.04], hand1: 'open', hand2: 'point', tilt: .08 },
  shake: { hd: [0, -.905], sh: -.795, hip: -.47, e1: [-.175, -.62], h1: [-.19, -.47], e2: [.22, -.62], h2: [.33, -.57], k1: [-.06, -.25], f1: [-.07, -.015], k2: [.06, -.25], f2: [.07, -.015], hand1: 'relax', hand2: 'shake', tilt: .05 },
};
function trapoFull(x, y, h, P, o = {}) { const sc = p => [p[0] * h, p[1] * h], r = h * .078, shw = h * .118, hipw = h * .108; g.save(); g.translate(x, y); g.scale(o.dir || 1, 1); g.lineCap = 'round';
  cshadow(0, 0, h * .22, h * .03, .5);
  // legs in dark slacks with a pressed crease, shined shoes
  for (const [k, f, sd] of [[P.k1, P.f1, -1], [P.k2, P.f2, 1]]) { const hp = [sd * hipw * .55, P.hip * h + h * .02], K = sc(k), F = sc(f);
    clothTube([hp, K, [F[0], F[1] - h * .03]], [h * .095, h * .075, h * .06], TQ.pants, { folds: 3, hatch: .25 }); line([[lerp(hp[0], K[0], .1), lerp(hp[1], K[1], .1)], K, [F[0], F[1] - h * .04]], Math.max(1, h * .002), 'rgba(160,170,190,.35)');
    g.save(); g.translate(F[0], F[1]); g.scale(sd, 1); g.beginPath(); g.moveTo(-h * .035, -h * .04); g.quadraticCurveTo(-h * .045, 0, -h * .02, h * .005); g.lineTo(h * .075, h * .005); g.quadraticCurveTo(h * .09, -h * .015, h * .05, -h * .035); g.closePath(); g.fillStyle = lg(0, -h * .04, 0, h * .005, TQ.shoe); g.fill(); g.strokeStyle = INKC; g.lineWidth = Math.max(1.5, h * .003); g.stroke(); ell(h * .03, -h * .022, h * .02, h * .006); g.fillStyle = 'rgba(255,240,220,.6)'; g.fill(); g.restore(); }
  // the barong: a sheer shirt, the sando under it, embroidery panels, a belly, a hem at the thigh
  const sy = P.sh * h, hy = P.hip * h, hem = hy + h * .09, bel = o.belly === undefined ? 1 : o.belly;
  const B = catmull([[-shw * .5, sy - h * .02], [-shw * .92, sy + h * .015], [-shw * 1.02, sy + h * .07], [-shw * .94, sy + h * .19], [-shw * (.96 + .1 * bel), hy - h * .05], [-hipw * 1.12, hem - h * .01], [-hipw * .5, hem + h * .012], [0, hem + h * .016], [hipw * .5, hem + h * .012], [hipw * 1.12, hem - h * .01], [shw * (.96 + .1 * bel), hy - h * .05], [shw * .94, sy + h * .19], [shw * 1.02, sy + h * .07], [shw * .92, sy + h * .015], [shw * .5, sy - h * .02], [0, sy - h * .01]], true, 6);
  polyPath(B); g.fillStyle = lg(-shw, 0, shw, 0, [TQ.bar[1], TQ.bar[0], TQ.bar[1], TQ.bar[2]]); g.fill(); g.save(); polyPath(B); g.clip();
  g.fillStyle = TQ.sando; g.beginPath(); g.moveTo(-shw * .55, sy + h * .02); g.quadraticCurveTo(0, sy + h * .09, shw * .55, sy + h * .02); g.lineTo(shw * .7, hem); g.lineTo(-shw * .7, hem); g.closePath(); g.fill();            // the camisa showing through
  g.strokeStyle = 'rgba(150,140,115,.75)'; g.lineWidth = Math.max(1, h * .0016); for (const sd of [-1, 1]) { const px = sd * shw * .32; for (let k = 0; k < 16; k++) { const yy = sy + h * .03 + k * (hem - sy - h * .05) / 16; g.beginPath(); g.ellipse(px, yy, h * .009, h * .006, sd * .7 + k, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(px, yy); g.bezierCurveTo(px + sd * h * .02, yy + h * .004, px + sd * h * .024, yy + h * .012, px + sd * h * .012, yy + h * .018); g.stroke(); if (k % 2) { g.beginPath(); g.moveTo(px - sd * h * .004, yy); g.quadraticCurveTo(px - sd * h * .02, yy + h * .01, px - sd * h * .01, yy + h * .02); g.stroke(); } } }
  for (let k = 0; k < 6; k++) circ(0, sy + h * .05 + k * h * .05, h * .0035, '#d8d0bc');
  for (let k = 0; k < 5; k++) curve([-shw * .8 + k * shw * .1, hy - h * .08], [-shw * .2 + k * shw * .1, hy - h * .02], [shw * .1 + k * shw * .1, hy - h * .07], Math.max(1, h * .0016), 'rgba(140,130,100,.4)');   // belly folds
  hatchR(shw * .45, sy, shw * 1.3, hem, Math.max(3, h * .007), .85, 'rgba(110,100,80,.22)', Math.max(1, h * .0014)); g.restore();
  polyPath(B); g.strokeStyle = INKC; g.lineWidth = Math.max(2, h * .004); g.stroke();
  // neck and the mandarin collar
  rr(-r * .45, sy - h * .06, r * .9, h * .07, r * .2); g.fillStyle = lg(-r * .45, 0, r * .45, 0, [TQ.skin[1], TQ.skin[2]]); g.fill(); g.strokeStyle = INKC; g.lineWidth = Math.max(1.5, h * .003); g.stroke();
  g.beginPath(); g.moveTo(-r * .62, sy - h * .012); g.quadraticCurveTo(0, sy + h * .025, r * .62, sy - h * .012); g.lineTo(r * .55, sy - h * .032); g.quadraticCurveTo(0, sy + h * .002, -r * .55, sy - h * .032); g.closePath(); g.fillStyle = TQ.bar[0]; g.fill(); g.strokeStyle = INKC; g.lineWidth = Math.max(1.5, h * .003); g.stroke();
  // arms: sheer sleeves to a buttoned cuff, a gold watch on the left wrist
  const arm = (sd, e, ha, kind) => { const sp = [sd * shw * .86, sy + h * .035], E_ = sc(e), H_ = sc(ha), cuff = [lerp(E_[0], H_[0], .82), lerp(E_[1], H_[1], .82)];
    const T_ = clothTube([sp, E_, cuff], [h * .062, h * .052, h * .044], [TQ.bar[0], TQ.bar[1], TQ.bar[3]], { folds: 4, hatch: .15 }); const ca = T_.dir;
    g.save(); g.translate(cuff[0], cuff[1]); g.rotate(ca); rr(-h * .012, -h * .027, h * .022, h * .054, h * .006); fs(TQ.bar[0], Math.max(1.5, h * .003), INKC); if (sd > 0 && !o.noWatch) { rr(h * .011, -h * .024, h * .012, h * .048, h * .003); fs(lg(0, -h * .024, 0, h * .024, TQ.gold), Math.max(1, h * .002), INKC); } g.restore();
    tHand([cuff[0] + Math.cos(ca) * h * .02, cuff[1] + Math.sin(ca) * h * .02], ca, h * .04, kind, sd < 0 ? -1 : 1); };
  arm(-1, P.e1, P.h1, P.hand1); arm(1, P.e2, P.h2, P.hand2);
  g.save(); g.translate(P.hd[0] * h, P.hd[1] * h); g.rotate(P.tilt + (o.tilt || 0)); tFace(r, { expr: o.expr || 'grin' }); g.restore();
  g.restore(); }
// the bust for tarpaulins and close-ups: y = bottom edge, s = height
function trapoBust(x, y, s, o = {}) { const h = s * 2.55; g.save(); g.beginPath(); g.rect(x - s * 1.2, y - s * 1.1, s * 2.4, s * 1.1); g.clip(); trapoFull(x, y + h * .6, h, o.pose || (o.thumb ? TPOSE.thumb : TPOSE.stand), { ...o, noShadow: 1 }); g.restore(); }
