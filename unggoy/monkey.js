
// ================= object 1: the long-tailed macaque (Macaca fascicularis), drawn from the Wikimedia Angkor and Ao Nang references =================
// grey-olive coat, cream belly, pink-grey face mask, pale bluish eyelids under a heavy brow, a pointed crown tuft,
// cheek whiskers swept back, small dark ears, long dark fingers, a tail as long as the body
const MK = { fur: ['#211a12', '#3a3022', '#564a36', '#74664c', '#918263', '#ad9f7e', '#c6b996'], belly: ['#8e846c', '#b0a68c', '#cfc5aa', '#e2d9c0'],
  skin: ['#dcb1a2', '#c99a8b', '#a87468', '#7a5048'], lid: '#dde1ea', iris: ['#d49a48', '#8a5420', '#3a1e08'], hand: ['#6a5a50', '#463a32', '#241c18'], ear: ['#7a6a60', '#3e322c'] };
function catmull(P, closed = true, n = 8) { const out = [], m = P.length, L_ = closed ? m : m - 1;
  for (let i = 0; i < L_; i++) { const p0 = P[closed ? (i - 1 + m) % m : Math.max(0, i - 1)], p1 = P[i], p2 = P[(i + 1) % m], p3 = P[closed ? (i + 2) % m : Math.min(m - 1, i + 2)];
    for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; out.push([0, 1].map(j => .5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3))); } }
  if (!closed) out.push(P[m - 1]); return out; }
function polyPath(Q) { g.beginPath(); Q.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); }
function bbox(Q) { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of Q) { if (x < x0) x0 = x; if (y < y0) y0 = y; if (x > x1) x1 = x; if (y > y1) y1 = y; } return [x0, y0, x1, y1]; }
// fur palette, darker and cooler when soaked
function mkPal(o = {}, base = MK.fur) { const w = o.wet || 0; if (o.young) base = base.map(c => mixHexB(c, '#e4d4aa', .16)); return w ? base.map(c => mixHexB(c, '#141820', .45 * w)) : base; }
// short strokes inside a shape, bucketed by tone so each tone is one path
function furFill(Q, n, len, flow, shade, pal, seed = 0, lw = 1.6) { const [x0, y0, x1, y1] = bbox(Q); g.save(); polyPath(Q); g.clip(); const B = pal.map(() => []);
  for (let i = 0; i < n; i++) { const x = lerp(x0, x1, hash(i * 1.17 + seed)), y = lerp(y0, y1, hash(i * 2.31 + seed + 7)), a = flow(x, y) + (hash(i * 5.3 + seed) - .5) * .55, l = len * (.55 + .9 * hash(i * 3.7 + seed));
    const v = clamp(shade(x, y) + (hash(i * 9.1 + seed) - .5) * .3), b = Math.min(pal.length - 1, Math.floor(v * pal.length)); B[b].push(x, y, x + Math.cos(a) * l, y + Math.sin(a) * l); }
  g.lineCap = 'round'; g.lineWidth = lw; B.forEach((s_, k) => { if (!s_.length) return; g.strokeStyle = pal[k]; g.beginPath(); for (let j = 0; j < s_.length; j += 4) { g.moveTo(s_[j], s_[j + 1]); g.lineTo(s_[j + 2], s_[j + 3]); } g.stroke(); }); g.restore(); }
// ink outline with fur tufts breaking out of it, pointing away from the shape and swept along `sweep`
function furOutline(Q, lw, tuft, seed = 0, sweep = .6, step = 3) { polyPath(Q); g.strokeStyle = INKC; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke();
  let cx = 0, cy = 0; Q.forEach(q => { cx += q[0]; cy += q[1]; }); cx /= Q.length; cy /= Q.length; const m = Q.length; g.lineCap = 'round'; g.lineWidth = lw * .75; g.beginPath();
  for (let i = 0; i < m; i += step) { const a = Q[(i - 1 + m) % m], b = Q[(i + 1) % m], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, tx = (b[0] - a[0]) / d, ty = (b[1] - a[1]) / d; let nx = ty, ny = -tx; if (nx * (Q[i][0] - cx) + ny * (Q[i][1] - cy) < 0) { nx = -nx; ny = -ny; }
    const l = tuft * (.4 + 1.1 * hash(i * 1.31 + seed)); if (l < lw) continue; g.moveTo(Q[i][0] - nx * lw * .4, Q[i][1] - ny * lw * .4); g.quadraticCurveTo(Q[i][0] + nx * l * .6, Q[i][1] + ny * l * .6, Q[i][0] + nx * l + tx * l * sweep, Q[i][1] + ny * l + ty * l * sweep); } g.stroke(); }
// a tapered limb outline (round caps) along a smoothed joint chain
function limbQ(J, ws) { const C_ = chaikin(J, 3), n = C_.length, D = [0]; for (let i = 1; i < n; i++) D.push(D[i - 1] + Math.hypot(C_[i][0] - C_[i - 1][0], C_[i][1] - C_[i - 1][1])); const len = D[n - 1] || 1;
  const Wf = u => { const k = u * (ws.length - 1), i = Math.min(ws.length - 2, Math.floor(k)), f = k - i; return lerp(ws[i], ws[i + 1], f * f * (3 - 2 * f)); };
  const N_ = i => { const a = C_[Math.max(0, i - 1)], b = C_[Math.min(n - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]; };
  const Lf = [], Rt = [], HW = []; for (let i = 0; i < n; i++) { const [nx, ny] = N_(i), w = Wf(D[i] / len) / 2; HW.push(w); Lf.push([C_[i][0] + nx * w, C_[i][1] + ny * w]); Rt.push([C_[i][0] - nx * w, C_[i][1] - ny * w]); }
  const cap = (c, w, a0) => { const out = []; for (let k = 1; k < 8; k++) { const a = a0 - Math.PI * k / 8; out.push([c[0] + Math.cos(a) * w, c[1] + Math.sin(a) * w]); } return out; };
  const [tnx, tny] = N_(n - 1), [bnx, bny] = N_(0);
  const Q = [...Lf, ...cap(C_[n - 1], HW[n - 1], Math.atan2(tny, tnx)), ...Rt.slice().reverse(), ...cap(C_[0], HW[0], Math.atan2(bny, bnx) + Math.PI)];
  return { Q, C: C_, HW, len, dir: Math.atan2(C_[n - 1][1] - C_[n - 2][1], C_[n - 1][0] - C_[n - 2][0]) }; }
const LDIR = [-.55, -.83];      // the lamp: up and to the left
function furTube(J, ws, o = {}) { const T_ = limbQ(J, ws), { Q, C, HW } = T_, pal = o.pal || mkPal(o), W0 = Math.max(...ws), far = o.far ? .22 : 0;
  polyPath(Q); g.fillStyle = pal[3]; g.fill();
  const near = (x, y) => { let bi = 0, bd = 1e18; for (let i = 0; i < C.length; i += 2) { const d = (C[i][0] - x) ** 2 + (C[i][1] - y) ** 2; if (d < bd) { bd = d; bi = i; } } return bi; };
  const shade = (x, y) => { const i = near(x, y), hw = HW[i] || 1, dx = (x - C[i][0]) / hw, dy = (y - C[i][1]) / hw; return .52 + .42 * (dx * LDIR[0] + dy * LDIR[1]) - .25 * (dx * dx + dy * dy) - far; };
  const flow = (x, y) => { const i = Math.min(C.length - 2, near(x, y)); return Math.atan2(C[i + 1][1] - C[i][1], C[i + 1][0] - C[i][0]) + (o.wet ? .15 : 0); };
  furFill(Q, Math.min(900, T_.len * W0 / 26), W0 * (o.wet ? .42 : .28), flow, shade, pal, o.seed || 0, Math.max(1.2, W0 * .05));
  furOutline(Q, Math.max(2, W0 * .07), W0 * (o.wet ? .08 : .11), o.seed || 0, .9, 2); return T_; }
// a long-fingered dark hand; grip curls the fingers round a rung
function mHand(p, ang, r, o = {}) { g.save(); g.translate(p[0], p[1]); g.rotate(ang); if (o.flip) g.scale(1, -1); const H_ = MK.hand, lw = Math.max(1.4, r * .1), grip = o.grip || 0;
  for (let k = 0; k < 4; k++) { const y = -r * .34 + k * r * .23, L1 = r * (1.05 - Math.abs(k - 1.4) * .12); const pts = grip ? [[r * .45, y], [r * .45 + L1 * .55, y - r * .05], [r * .45 + L1 * .6, y + r * .32], [r * .45 + L1 * .25, y + r * .4]] : [[r * .45, y], [r * .45 + L1 * .55, y + r * .03], [r * .45 + L1, y + r * .08]];
    line(pts, r * .28 + lw * 2, INKC); line(pts, r * .28, H_[1]); line(pts.slice(0, 2), r * .1, 'rgba(255,230,210,.12)'); }
  ell(0, 0, r * .62, r * .5); fs(lg(0, -r * .5, 0, r * .5, [H_[0], H_[1], H_[2]]), lw, INKC);
  const th = [[-r * .1, -r * .4], [r * .25, -r * .72], [r * .55, -r * .7]]; line(th, r * .3 + lw * 2, INKC); line(th, r * .3, H_[1]);
  g.restore(); }
function mFoot(p, ang, r, o = {}) { g.save(); g.translate(p[0], p[1]); g.rotate(ang); if (o.flip) g.scale(-1, 1); const H_ = MK.hand, lw = Math.max(1.4, r * .1);
  for (let k = 0; k < 4; k++) { const x = r * .55 + k * r * .05, y = -r * .1 + k * r * .03, pts = [[x, y - r * .1], [x + r * (.5 - k * .05), y - r * .02], [x + r * (.62 - k * .06), y + r * .1]]; line(pts, r * .2 + lw * 2, INKC); line(pts, r * .2, H_[1]); }
  rr(-r * .5, -r * .3, r * 1.25, r * .42, r * .2); fs(lg(0, -r * .3, 0, r * .12, [H_[0], H_[2]]), lw, INKC);
  const th = [[-r * .1, -r * .05], [r * .2, r * .12], [r * .4, r * .16]]; line(th, r * .22 + lw * 2, INKC); line(th, r * .22, H_[1]); g.restore(); }
// the head at the origin, radius r; turn -1..1 swings the face, o.back shows the back of the skull
function mHead(r, o = {}) { const tn = o.turn || 0, at = Math.abs(tn), pal = mkPal(o), lw = Math.max(1.8, r * .035), seed = o.seed || 0;
  const X = x => (x * tn < 0 ? x * (1 - .38 * at) : x * (1 + .08 * at)) + tn * r * .3;      // face-space x squeezed on the far side
  for (const sd of [-1, 1]) { const vis = o.back ? 1 : 1 - Math.max(0, sd * tn) * .75; if (vis < .25) continue; const ex = sd * r * 1.04 - tn * r * .14, ey = o.back ? -r * .06 : -r * .12;
    g.save(); g.translate(ex, ey); g.rotate(sd * .25); g.scale(vis, 1); ell(0, 0, r * .2, r * .27); fs(lg(-r * .2, -r * .3, r * .2, r * .3, MK.ear), lw, INKC); if (!o.back) { ell(sd * r * .02, r * .03, r * .11, r * .16); g.fillStyle = 'rgba(30,18,14,.6)'; g.fill(); } g.restore(); }
  // skull: a pointed crown tuft, cheek whiskers flaring back, a narrower jaw
  const P = []; for (let k = 0; k < 44; k++) { const a = -Math.PI / 2 + k * TAU / 44; const da = Math.atan2(Math.sin(a + Math.PI / 2), Math.cos(a + Math.PI / 2)); let rad = 1 + .13 * Math.exp(-da * da / .012) - .05 * Math.exp(-da * da / .3);
      const ch = Math.exp(-((a - .3) ** 2) / .12) + Math.exp(-((a - (Math.PI - .3)) ** 2) / .12); rad += (o.back ? .06 : .16) * ch + (k % 2 ? -.04 : .02) * ch - .08 * Math.exp(-((a - Math.PI / 2) ** 2) / .2);
      P.push([Math.cos(a) * r * rad * 1.06, Math.sin(a) * r * rad * .96]); }
  const Q = catmull(P, true, 3); polyPath(Q); g.fillStyle = pal[3]; g.fill();
  const fc = [tn * r * .2, r * .2];
  furFill(Q, 520, r * .14, (x, y) => o.back ? Math.atan2(y + r, x) * .2 + Math.PI / 2 : Math.atan2(y - fc[1], x - fc[0]) + (y > 0 ? .5 * Math.sign(x - fc[0]) : 0), (x, y) => .55 + .4 * (x * LDIR[0] + y * LDIR[1]) / r - .22 * ((x * x + y * y) / (r * r)), pal, seed, Math.max(1.1, r * .022));
  // the dark streaks of the crown
  g.save(); polyPath(Q); g.clip(); g.strokeStyle = 'rgba(20,14,8,.55)'; g.lineWidth = Math.max(1, r * .025); g.lineCap = 'round'; g.beginPath(); for (let i = 0; i < 26; i++) { const x = (hash(i * 3.3 + seed) - .5) * r * .9, y = -r * (.6 + .5 * hash(i * 5.1 + seed)); g.moveTo(x, y); g.lineTo(x * 1.08, y + r * .22); } g.stroke(); g.restore();
  furOutline(Q, lw, r * .07, seed + 3, .5, 2);
  if (o.back) return;
  // face mask: bare pink-grey skin from the brow to the chin
  const M = [[0, -.36], [.22, -.42], [.46, -.32], [.53, -.08], [.45, .12], [.39, .32], [.34, .56], [.2, .75], [0, .8], [-.2, .75], [-.34, .56], [-.39, .32], [-.45, .12], [-.53, -.08], [-.46, -.32], [-.22, -.42]].map(([x, y]) => [X(x * r), y * r]);
  const MQ = catmull(M, true, 6); polyPath(MQ); g.fillStyle = lg(0, -r * .4, 0, r * .8, [MK.skin[0], MK.skin[1], MK.skin[1], MK.skin[2]]); g.fill();
  g.save(); polyPath(MQ); g.clip();
  g.fillStyle = rg(X(r * .1), r * .05, r * .2, r * .8, ['rgba(0,0,0,0)', 'rgba(70,30,26,.35)']); g.fillRect(-r * 2, -r, r * 4, r * 2);           // the face turns away at its rim
  for (const sd of [-1, 1]) { g.fillStyle = rg(X(sd * r * .23), -r * .06, 0, r * .26, ['rgba(70,36,34,.55)', 'rgba(70,36,34,0)']); g.fillRect(-r * 2, -r, r * 4, r * 2); }   // deep sockets
  hatch(X(-r * .7 * Math.sign(tn || 1)) - r * .3, -r * .3, X(-r * .7 * Math.sign(tn || 1)) + r * .3, r * .8, Math.max(3, r * .05), .9, 'rgba(90,40,36,.25)', Math.max(1, r * .015));
  g.restore(); polyPath(MQ); g.strokeStyle = 'rgba(40,20,16,.75)'; g.lineWidth = lw * .8; g.stroke();
  // eyes: pale bluish lids above, amber irises set deep under the brow
  const thr = o.threat || 0, sq = o.squint || 0, lk = o.look || [0, 0];
  for (const sd of [-1, 1]) { const ex = X(sd * r * .23), ey = -r * .05, sc = sd * tn < 0 ? 1 - .3 * at : 1;
    g.save(); g.translate(ex, ey); g.scale(sc, 1);
    ell(0, -r * (.13 + .06 * thr), r * .17, r * (.09 + .05 * thr)); g.fillStyle = MK.lid; g.globalAlpha = .9; g.fill(); g.globalAlpha = 1;
    const ry = r * .085 * (1 - .75 * sq); ell(0, 0, r * .125, ry); g.fillStyle = '#1c100a'; g.fill();
    g.save(); ell(0, 0, r * .125, ry); g.clip(); const ix = lk[0] * r * .04, iy = lk[1] * r * .03; circ(ix, iy, r * .078, MK.iris[1]); g.fillStyle = rg(ix - r * .02, iy - r * .02, 0, r * .08, MK.iris); g.beginPath(); g.arc(ix, iy, r * .076, 0, TAU); g.fill(); circ(ix, iy, r * .036, '#050302'); circ(ix - r * .025, iy - r * .028, r * .018, 'rgba(255,250,240,.95)');
    g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(-r * .2, -ry, r * .4, ry * .55); g.restore();
    ell(0, 0, r * .125, ry); g.strokeStyle = '#0a0604'; g.lineWidth = lw * .9; g.stroke(); curve([-r * .1, ry + r * .03], [0, ry + r * .07], [r * .1, ry + r * .03], lw * .5, 'rgba(60,30,26,.6)'); g.restore(); }
  // the brow: a heavy ridge with short dark hair above it
  const by = -r * (.22 + .07 * thr) - (o.brow || 0) * r * .06, fr = o.frown || 0; g.lineCap = 'round';
  for (const sd of [-1, 1]) { const pts = [[X(sd * r * .04), by + fr * r * .05], [X(sd * r * .22), by - r * .05 + fr * r * .03], [X(sd * r * .44), by + r * .02]]; line(pts, r * .07, 'rgba(60,34,28,.85)'); line(pts, r * .03, 'rgba(230,200,190,.25)'); }
  g.strokeStyle = 'rgba(30,22,14,.6)'; g.lineWidth = Math.max(1, r * .02); g.beginPath(); for (let i = 0; i < 22; i++) { const x = X((hash(i * 2.7) - .5) * r * .9), y = by - r * (.04 + .1 * hash(i * 4.1)); g.moveTo(x, y); g.lineTo(x + (x > X(0) ? 1 : -1) * r * .04, y - r * .06); } g.stroke();
  // nose: a short bridge, a flat pad, slanted nostrils
  curve([X(-r * .04), -r * .02], [X(-r * .06), r * .12], [X(-r * .08), r * .22], lw * .55, 'rgba(90,50,44,.6)'); curve([X(r * .04), -r * .02], [X(r * .06), r * .12], [X(r * .08), r * .22], lw * .55, 'rgba(90,50,44,.6)');
  ell(X(0), r * .27, r * .13, r * .07); g.fillStyle = 'rgba(150,90,80,.6)'; g.fill(); for (const sd of [-1, 1]) { g.save(); g.translate(X(sd * r * .055), r * .28); g.rotate(sd * .5); ell(0, 0, r * .03, r * .018); g.fillStyle = '#2a1410'; g.fill(); g.restore(); }
  // muzzle and mouth: closed, the fear grin (lips back, teeth together) or the open threat with canines
  const mo = o.mouth || 0, gr = o.grin || 0, mx = X(0), my = r * .56;
  ell(mx, r * .5, r * .3, r * .22); g.fillStyle = lg(0, r * .3, 0, r * .72, ['rgba(232,190,176,.55)', 'rgba(170,110,98,.3)']); g.fill();
  if (mo > .05) { const h = r * .16 * mo, w = r * (.16 + .06 * mo); ell(mx, my + h * .3, w, h); fs('#2a0c0a', lw * .8, '#0a0404'); g.save(); ell(mx, my + h * .3, w, h); g.clip(); ell(mx, my + h * 1.1, w * .7, h * .6); g.fillStyle = '#8a3a3a'; g.fill();
      g.fillStyle = '#efe6d4'; g.fillRect(mx - w, my + h * .3 - h, w * 2, h * .32); for (const sd of [-1, 1]) { path([[mx + sd * w * .55, my + h * .3 - h * .7], [mx + sd * w * .45, my + h * .3 + h * .25], [mx + sd * w * .3, my + h * .3 - h * .7]]); g.closePath(); g.fill(); } g.restore(); }
  else if (gr > .05) { const w = r * (.14 + .1 * gr); rr(mx - w, my - r * .03, w * 2, r * .07, r * .03); fs('#efe6d4', lw * .7, '#2a0c0a'); line([[mx - w, my + r * .005], [mx + w, my + r * .005]], lw * .4, 'rgba(60,30,26,.6)'); }
  else curve([mx - r * .15, my - r * .01], [mx, my + r * .04], [mx + r * .15, my - r * .01], lw * .7, '#2a0c0a');
  // chin whiskers
  g.strokeStyle = 'rgba(200,190,160,.55)'; g.lineWidth = Math.max(1, r * .018); g.beginPath(); for (let i = 0; i < 12; i++) { const x = mx + (hash(i * 3.9) - .5) * r * .4, y = r * (.72 + .05 * hash(i)); g.moveTo(x, y); g.lineTo(x + (hash(i * 7) - .5) * r * .06, y + r * .1); } g.stroke(); }
// torso: a pear from the hip to the shoulders; the cream belly shows from the front
function mTorso(hip, sh, s, o = {}) { const dx = sh[0] - hip[0], dy = sh[1] - hip[1], L_ = Math.hypot(dx, dy), a = Math.atan2(dy, dx) + Math.PI / 2, W_ = s * (o.wide || .17), pal = mkPal(o);
  g.save(); g.translate(hip[0], hip[1]); g.rotate(a);
  const B = [[0, L_ * .18], [W_ * .82, L_ * .12], [W_ * 1.04, -L_ * .2], [W_ * 1.02, -L_ * .5], [W_ * .9, -L_ * .82], [W_ * .82, -L_ * 1.02], [W_ * .4, -L_ * 1.12], [0, -L_ * 1.14], [-W_ * .4, -L_ * 1.12], [-W_ * .82, -L_ * 1.02], [-W_ * .9, -L_ * .82], [-W_ * 1.02, -L_ * .5], [-W_ * 1.04, -L_ * .2], [-W_ * .82, L_ * .12]];
  const Q = catmull(B, true, 6); polyPath(Q); g.fillStyle = pal[3]; g.fill();
  const ca = Math.cos(-a), sa = Math.sin(-a), lx = LDIR[0] * ca - LDIR[1] * sa, ly = LDIR[0] * sa + LDIR[1] * ca;       // the lamp in torso space
  furFill(Q, 1300, s * (o.wet ? .07 : .045), (x, y) => o.wet ? Math.PI / 2 : Math.PI / 2 + Math.sign(x) * .35 * (o.back ? -1 : 1) - (y < -L_ * .8 ? Math.sign(x) * .6 : 0), (x, y) => { const u = x / W_, v = (y + L_ * .5) / (L_ * .7); return .55 + .35 * (u * lx + v * ly) - .25 * (u * u); }, pal, o.seed || 0, Math.max(1.2, s * .006));
  if (!o.back) { const BQ = catmull([[0, L_ * .08], [W_ * .55, -L_ * .1], [W_ * .62, -L_ * .5], [W_ * .4, -L_ * .82], [0, -L_ * .9], [-W_ * .4, -L_ * .82], [-W_ * .62, -L_ * .5], [-W_ * .55, -L_ * .1]], true, 6);
    g.save(); polyPath(Q); g.clip(); polyPath(BQ); g.fillStyle = mkPal(o, MK.belly)[2]; g.globalAlpha = .55; g.fill(); g.globalAlpha = 1; g.restore();
    g.save(); polyPath(Q); g.clip(); furFill(BQ, 500, s * .035, (x, y) => Math.PI / 2 + x / W_ * .6, (x, y) => .6 + .3 * (x / W_ * lx) - .3 * ((x / W_) ** 2), mkPal(o, MK.belly), (o.seed || 0) + 11, Math.max(1, s * .005)); g.restore(); }
  else { g.save(); polyPath(Q); g.clip(); line([[0, -L_ * 1.05], [0, L_ * .05]], s * .012, 'rgba(20,14,8,.35)'); g.restore(); }       // the spine groove
  furOutline(Q, Math.max(2, s * .008), s * .016, (o.seed || 0) + 5, .6, 2); g.restore(); }
// pose: joints in units of s from the point on the ground under the hips
const MPOSE = {
  sit: { hip: [0, -.16], sh: [0, -.56], hd: [0, -.76], e1: [-.24, -.36], h1: [-.1, -.17], e2: [.24, -.36], h2: [.1, -.17], k1: [-.25, -.4], f1: [-.18, -.01], k2: [.25, -.4], f2: [.18, -.01], tail: [[.1, -.1], [.32, -.02], [.6, 0], [.86, -.05], [1.02, -.12]], tilt: 0 },
  hug: { hip: [0, -.15], sh: [.02, -.5], hd: [.04, -.66], e1: [-.22, -.4], h1: [.12, -.36], e2: [.24, -.36], h2: [-.08, -.3], k1: [-.2, -.42], f1: [-.16, -.01], k2: [.22, -.42], f2: [.18, -.01], tail: [[.08, -.08], [.25, -.01], [.4, 0], [.42, -.1], [.3, -.14]], tilt: .12 },
  pull: { hip: [0, -.34], sh: [.02, -.76], hd: [.03, -.94], e1: [-.2, -.94], h1: [-.08, -1.14], e2: [.24, -.92], h2: [.1, -1.1], k1: [-.2, -.17], f1: [-.24, -.01], k2: [.2, -.17], f2: [.24, -.01], tail: [[.08, -.3], [.3, -.12], [.5, -.02], [.72, -.04], [.86, -.14]], tilt: -.1 },
  hit: { hip: [0, -.34], sh: [-.04, -.76], hd: [-.06, -.94], e1: [-.34, -.86], h1: [-.32, -1.08], e2: [.24, -.62], h2: [.36, -.52], k1: [-.2, -.17], f1: [-.24, -.01], k2: [.2, -.17], f2: [.26, -.01], tail: [[.08, -.3], [.3, -.14], [.52, -.04], [.74, -.06], [.9, -.18]], tilt: .1 },
  climb: { hip: [0, -.32], sh: [0, -.72], hd: [0, -.9], e1: [-.24, -.86], h1: [-.14, -1.06], e2: [.24, -.78], h2: [.14, -.94], k1: [-.28, -.24], f1: [-.14, -.02], k2: [.28, -.36], f2: [.14, -.16], tail: [[.04, -.28], [.12, -.06], [.1, .2], [.18, .42], [.3, .52]], tilt: 0 },
  shrug: { hip: [0, -.16], sh: [0, -.58], hd: [0, -.74], e1: [-.3, -.42], h1: [-.42, -.56], e2: [.3, -.42], h2: [.42, -.56], k1: [-.25, -.4], f1: [-.18, -.01], k2: [.25, -.4], f2: [.18, -.01], tail: [[.1, -.1], [.32, -.02], [.6, 0], [.86, -.05], [1.02, -.12]], tilt: .2 },
  lookup: { hip: [0, -.16], sh: [0, -.58], hd: [0, -.8], e1: [-.24, -.38], h1: [-.1, -.18], e2: [.26, -.5], h2: [.22, -.72], k1: [-.25, -.4], f1: [-.18, -.01], k2: [.25, -.4], f2: [.18, -.01], tail: [[.1, -.1], [.32, -.02], [.6, 0], [.86, -.05], [1.02, -.12]], tilt: -.05 },
};
function mPose(a, b, k) { if (k <= 0) return a; if (k >= 1) return b; const o = {}; for (const key in a) o[key] = key === 'tail' ? a.tail.map((p, i) => [lerp(p[0], b.tail[i][0], k), lerp(p[1], b.tail[i][1], k)]) : Array.isArray(a[key]) ? [lerp(a[key][0], b[key][0], k), lerp(a[key][1], b[key][1], k)] : lerp(a[key], b[key], k); return o; }
// the whole animal: o.dir mirrors, o.back = seen from behind; expression keys go to the head
function monkey(x, y, s, P, o = {}) { const t = o.t || 0, sc = p => [p[0] * s, p[1] * s], shv = (o.shiver || 0) * Math.sin(t * 47) * s * .004, pal = mkPal(o), seed = o.seed || 0;
  g.save(); g.translate(x + shv, y); g.scale(o.dir || 1, 1); g.lineCap = 'round';
  cshadow(0, 0, s * .42, s * .06, .45);
  const hip = sc(P.hip), sh = sc(P.sh), hd = sc(P.hd), lw = s;
  const tail = () => furTube([hip, ...P.tail.map((p, i) => { const sw = Math.sin(t * 1.3 + i * .9 + seed) * s * .02 * i * (o.tailSway === undefined ? 1 : o.tailSway); return [p[0] * s + sw, p[1] * s]; })], [s * .06, s * .045, s * .035, s * .028, s * .02, s * .014], { ...o, seed: seed + 21, pal });
  const leg = (sd, kn, ft) => { const hp = [hip[0] + sd * s * .1, hip[1] + s * .02], K = sc(kn), F = sc(ft); furTube([hp, K, [lerp(K[0], F[0], .8), lerp(K[1], F[1], .8)]], [s * .15, s * .11, s * .07], { ...o, seed: seed + 30 + sd, pal }); mFoot([F[0] - sd * s * .02, F[1] - s * .03], sd > 0 ? 0 : Math.PI, s * .085, { flip: sd < 0 }); };
  const arm = (sd, el, ha, far) => { const sp = [sh[0] + sd * s * .12, sh[1] + s * .03], E_ = sc(el), H_ = sc(ha); const R = furTube([sp, E_, [lerp(E_[0], H_[0], .82), lerp(E_[1], H_[1], .82)]], [s * .1, s * .075, s * .055], { ...o, seed: seed + 40 + sd, pal, far }); mHand(H_, R.dir, s * .055, { grip: o.grip, flip: sd < 0 }); };
  if (!o.back) tail();
  if (o.back) { mTorso(hip, sh, s, { ...o, pal }); leg(-1, P.k1, P.f1); leg(1, P.k2, P.f2); tail(); arm(-1, P.e1, P.h1); arm(1, P.e2, P.h2); }
  else { mTorso(hip, sh, s, { ...o, pal }); leg(-1, P.k1, P.f1); leg(1, P.k2, P.f2); }
  g.save(); g.translate(hd[0], hd[1]); g.rotate(P.tilt + (o.tilt || 0)); mHead(s * .16, { ...o, seed: seed + 50 }); g.restore();
  if (!o.back) { arm(-1, P.e1, P.h1); arm(1, P.e2, P.h2); }
  if (o.wet) { g.fillStyle = 'rgba(190,215,235,.75)'; for (let i = 0; i < 14; i++) { const ph = (t * 1.6 + hash(i * 3.3 + seed)) % 1, dx = (hash(i * 5.7 + seed) - .5) * s * .5, y0 = -s * (.1 + .7 * hash(i * 7.1 + seed)); ell(dx, y0 + ph * ph * s * .5, s * .007, s * .013); g.globalAlpha = o.wet * (1 - ph); g.fill(); } g.globalAlpha = 1; }
  g.restore(); return { hd: [x + (o.dir || 1) * hd[0], y + hd[1]], h1: [x + (o.dir || 1) * P.h1[0] * s, y + P.h1[1] * s], h2: [x + (o.dir || 1) * P.h2[0] * s, y + P.h2[1] * s] }; }
