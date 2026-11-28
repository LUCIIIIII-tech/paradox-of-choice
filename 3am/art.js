
// ---------- ink + fur toolkit: everything is drawn stroke by stroke, like an old natural-history plate ----------
function T(id) { return LN[id].t0; } function E(id) { return LN[id].t1; }
const wx = (id, w) => wordT(id, w);
const sm = (t, a, b) => ss(seg(t, a, b));
const INKC = '#130c08';
const flick = t => .9 + .06 * Math.sin(t * 13) + .04 * Math.sin(t * 31 + 1);
function mixC(a, b, u) { u = clamp(u); const p = q => [1, 3, 5].map(i => parseInt(q.slice(i, i + 2), 16)), A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * u)).join(',')})`; }
function bez(p0, p1, p2, p3, n, out) { for (let i = 1; i <= n; i++) { const u = i / n, a = 1 - u; out.push([a * a * a * p0[0] + 3 * a * a * u * p1[0] + 3 * a * u * u * p2[0] + u * u * u * p3[0], a * a * a * p0[1] + 3 * a * a * u * p1[1] + 3 * a * u * u * p2[1] + u * u * u * p3[1]]); } return out; }
function poly(pts) { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); }
// hatching: parallel ink lines inside the current clip
function hatch(x0, y0, x1, y1, gap, ang, col, w = 1.5) { g.save(); g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, R = Math.hypot(x1 - x0, y1 - y0) / 2; g.translate(cx, cy); g.rotate(ang); g.beginPath(); for (let y = -R; y <= R; y += gap) { g.moveTo(-R, y); g.lineTo(R, y); } g.stroke(); g.restore(); }

// ---------- the rat (profile, facing +x; unit = body length) ----------
const RAT_OUT = (() => { const s = [
  [[-.5, .0], [-.54, -.16], [-.4, -.3], [-.2, -.31]], [[-.2, -.31], [-.02, -.32], [.14, -.27], [.28, -.19]],
  [[.28, -.19], [.34, -.165], [.4, -.16], [.46, -.135]], [[.46, -.135], [.54, -.1], [.62, -.04], [.685, .02]],
  [[.685, .02], [.69, .05], [.66, .075], [.6, .085]], [[.6, .085], [.54, .1], [.5, .12], [.44, .135]],
  [[.44, .135], [.36, .16], [.3, .2], [.2, .22]], [[.2, .22], [.05, .26], [-.15, .27], [-.3, .24]],
  [[-.3, .24], [-.42, .22], [-.5, .13], [-.5, .0]]];
  const pts = [[-.5, 0]]; s.forEach(q => bez(q[0], q[1], q[2], q[3], 14, pts)); return pts; })();
const NB = 11, FURSETS = {};
const gs = (x, y, cx, cy, r2) => Math.exp(-((x - cx) * (x - cx) + (y - cy) * (y - cy)) / r2);
function ratShade(x, y, nz) { const yt = lerp(-.31, -.02, sm(x, .15, .68)), yb = lerp(.26, .07, sm(x, .2, .68)), u = clamp((y - yt) / (yb - yt));
  let v = .8 - .78 * u + (nz - .5) * .42;
  v += .2 * gs(x, y, -.27, -.06, .025) + .14 * gs(x, y, .13, -.07, .02) + .12 * gs(x, y, .47, -.03, .006);   // haunch, shoulder, cheek catch the lamp
  v -= .16 * gs(x, 0, -.06, 0, .003) * sm(u, .25, .6) + .12 * gs(x, 0, .31, 0, .002) * sm(u, .2, .6);      // the folds behind the haunch and at the neck
  v -= .2 * sm(x, -.38, -.52);                                                                              // the rump turns away
  return clamp(v); }
function furSet(n) { if (FURSETS[n]) return FURSETS[n]; const B = []; for (let i = 0; i <= NB; i++) B.push([]);
  for (let i = 0; i < n; i++) { const x = -.55 + hash(i * 1.37) * 1.25, y = -.33 + hash(i * 2.11 + 5) * .62, nz = hash(i * 7.7 + 2);
    const head = sm(x, .3, .62), l = (.016 + .024 * hash(i * 3.3)) * (1 - .5 * head) * Math.pow(9500 / n, .3);
    const a = Math.PI + .3 + .55 * y - .5 * sm(x, -.3, -.52) * (y < 0 ? -1.6 : 1) + (hash(i * 5.1) - .5) * .5;
    const v = ratShade(x, y, nz), belly = sm(y, .12, .22) * (1 - head * .5);
    const b = belly > .55 && nz > .3 ? NB : Math.min(NB - 1, Math.floor(v * NB));
    B[b].push(x, y, x + Math.cos(a) * l, y + Math.sin(a) * l); }
  return FURSETS[n] = B.map(v => new Float32Array(v)); }
const FURCOL = ['#120c08', '#1c140e', '#281d14', '#35281c', '#443325', '#55412f', '#67503a', '#7b6248', '#917658', '#a88c6c', '#c0a584', '#a89a86'];
const FURW = ['#6e665e', '#857c72', '#9a9186', '#aea59a', '#c0b8ad', '#d0c9be', '#ddd7cd', '#e8e3da', '#f0ece4', '#f7f4ee', '#fdfbf7', '#f2ede6'];
const LPB = { far: '#241a12', near: '#4a3828', hi: '#6b543c', tf: '#3a2c20', tn: '#927858' }, LPW = { far: '#8a8278', near: '#c4bcb0', hi: '#e6e0d6', tf: '#9a9288', tn: '#f4f0e8' };
let LP = LPB, TAILC = '#84665c', EYEC = ['#2e1c12', '#0a0605', '#000'];
function furLimb(pts, w0, w1, far, s) { const Q = [], n = pts.length; for (let i = 0; i < n - 1; i++) for (let k = 0; k < 5; k++) Q.push([lerp(pts[i][0], pts[i + 1][0], k / 5), lerp(pts[i][1], pts[i + 1][1], k / 5)]); Q.push(pts[n - 1]);
  const ink = Math.max(2.4, s * .007), W_ = i => lerp(w0, w1, i / (Q.length - 1)); g.lineCap = 'round';
  for (let i = 0; i < Q.length - 1; i++) line([Q[i], Q[i + 1]], W_(i) + ink, INKC);
  for (let i = 0; i < Q.length - 1; i++) line([Q[i], Q[i + 1]], W_(i), far ? LP.far : LP.near);
  if (!far) for (let i = 0; i < Q.length - 1; i++) line([[Q[i][0] - W_(i) * .16, Q[i][1] - W_(i) * .1], [Q[i + 1][0] - W_(i) * .16, Q[i + 1][1] - W_(i) * .1]], W_(i) * .4, LP.hi);
  g.strokeStyle = far ? LP.tf : LP.tn; g.lineWidth = Math.max(1, s * .0026); g.beginPath(); for (let i = 0; i < 26; i++) { const f = hash(i * 3.1) * (Q.length - 1), k = Math.min(Q.length - 2, Math.floor(f)), u = f - k, w = W_(k), x = lerp(Q[k][0], Q[k + 1][0], u) + (hash(i * 7) - .5) * w * .7, y = lerp(Q[k][1], Q[k + 1][1], u) + (hash(i * 9) - .5) * w * .6; g.moveTo(x, y); g.lineTo(x - .01 * s, y + .013 * s); } g.stroke(); }
function ratPaw(x, y, r, ang, far) { g.save(); g.translate(x, y); g.rotate(ang); const c0 = far ? '#8a6258' : '#d2a094', c1 = far ? '#9a7268' : '#e2b6aa'; g.lineCap = 'round';
  for (let k = 0; k < 4; k++) { const a = -.5 + k * .33; line([[r * .5, 0], [r * .5 + Math.cos(a) * r * 1.5, Math.sin(a) * r * 1.5]], r * .42, INKC); }
  ell(r * .3, 0, r * .8, r * .52); fs(c0, Math.max(1.2, r * .12), INKC);
  for (let k = 0; k < 4; k++) { const a = -.5 + k * .33; line([[r * .5, 0], [r * .5 + Math.cos(a) * r * 1.46, Math.sin(a) * r * 1.46]], r * .26, c1); circ(r * .5 + Math.cos(a) * r * 1.55, Math.sin(a) * r * 1.55, r * .07, '#3a2622'); }
  g.restore(); }
function ratTail(t, s, o) { const N = 30, P = [], sway = o.tailSway === undefined ? 1 : o.tailSway, droop = o.tailDroop || 0, len = .98;
  for (let k = 0; k <= N; k++) { const u = k / N; P.push([(-.455 - u * len * Math.cos(droop * u * 1.25)) * s, (.0 + .08 * Math.sin(u * 4.2 - t * 3.2) * u * sway + Math.sin(droop * u * 1.25) * u * len * .8 + .04 * u) * s]); }
  const W_ = u => lerp(.036, .0045, Math.pow(u, .7)) * s, L1 = [], R1 = []; for (let k = 0; k <= N; k++) { const a = P[Math.max(0, k - 1)], b = P[Math.min(N, k + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d, w = W_(k / N); L1.push([P[k][0] + nx * w, P[k][1] + ny * w]); R1.unshift([P[k][0] - nx * w, P[k][1] - ny * w]); }
  poly(L1.concat(R1)); g.fillStyle = TAILC; g.fill(); g.save(); g.clip();
  g.strokeStyle = 'rgba(196,160,146,.4)'; g.lineWidth = Math.max(1.5, s * .008); g.lineCap = 'round'; g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p[0], p[1] - W_(i / N) * .45) : g.moveTo(p[0], p[1] - W_(0) * .45)); g.stroke();
  g.strokeStyle = 'rgba(40,22,18,.5)'; g.lineWidth = Math.max(1, s * .002); g.beginPath(); const M = N * 5; for (let k = 1; k < M; k++) { const u = k / M, i = Math.min(N - 1, Math.floor(u * N)), f = u * N - i, x = lerp(P[i][0], P[i + 1][0], f), y = lerp(P[i][1], P[i + 1][1], f), a = P[i], b = P[i + 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d, w = W_(u) * 1.2; g.moveTo(x + nx * w, y + ny * w); g.quadraticCurveTo(x + (b[0] - a[0]) / d * w * .5, y + (b[1] - a[1]) / d * w * .5, x - nx * w, y - ny * w); } g.stroke(); g.restore();
  poly(L1.concat(R1)); g.strokeStyle = INKC; g.lineWidth = Math.max(1.3, s * .0036); g.lineJoin = 'round'; g.stroke(); }
function ratEye(s, o) { const ex = .522 * s, ey = -.056 * s, r = .029 * s, open = o.eye === undefined ? 1 : o.eye;
  ell(ex, ey, r * 1.55, r * 1.35, -.25); g.fillStyle = 'rgba(200,172,136,.3)'; g.fill();
  g.save(); ell(ex, ey, r, r * Math.max(.08, open), -.2); g.clip();
  circ(ex, ey, r * 1.1, rg(ex - r * .2, ey - r * .2, r * .1, r * 1.2, EYEC));
  if (o.eyeRefl) { g.save(); g.translate(ex, ey); g.scale(r, r); o.eyeRefl(); g.restore(); }
  if (!o.eyeDull) { g.fillStyle = 'rgba(255,250,235,.95)'; ell(ex - r * .3, ey - r * .4, r * .3, r * .19, -.5); g.fill(); } if (!o.eyeDull) circ(ex + r * .38, ey + r * .32, r * .1, 'rgba(255,240,210,.5)');
  g.strokeStyle = 'rgba(255,220,160,.3)'; g.lineWidth = r * .09; g.beginPath(); g.arc(ex, ey, r * .8, .5, 2.3); g.stroke(); g.restore();
  g.lineCap = 'round'; g.strokeStyle = INKC; g.lineWidth = Math.max(1.5, r * .17); ell(ex, ey, r, r * Math.max(.08, open), -.2); g.stroke();
  if (open < .3) for (let k = 0; k < 4; k++) line([[ex - r * .6 + k * r * .4, ey + r * .1], [ex - r * .7 + k * r * .4, ey + r * .4]], Math.max(1, r * .08), INKC); }
function rat(x, y, s, o = {}) {
  const t = o.t || 0, gait = o.walk !== undefined, ph = gait ? o.walk : (o.swim === undefined ? null : o.swim), ga = gait ? .5 : 1, white = o.coat === 'white', FC = white ? FURW : FURCOL, wet = o.wet || 0, dens = o.dens || 1, limp = o.limp || 0, dir = o.dir || 1;
  LP = white ? LPW : LPB; TAILC = white ? '#d2a8a0' : '#84665c'; EYEC = white ? ['#d8404a', '#6a0c16', '#2a0408'] : ['#2e1c12', '#0a0605', '#000']; if (o.redEye) EYEC = ['#ff5a4a', '#b8101a', '#3a0006'];
  g.save(); g.translate(x, y + (gait ? Math.abs(Math.sin(ph)) * -.012 * s : 0)); g.scale(dir, 1); g.rotate(o.rot || 0);
  const pad = ph === null ? 0 : 1, br = Math.sin(t * 5) * .004 * s;
  const fore = (k, far) => { const a = pad ? .2 + Math.sin(ph + k) * .85 * ga : (o.fore === undefined ? .35 : o.fore) + limp * .4, sh = [.25 * s, .15 * s], el = [sh[0] + Math.sin(a) * .075 * s, sh[1] + Math.cos(a) * .075 * s], a2 = a + .8 - limp * .6 + (pad ? Math.cos(ph + k) * .55 * ga : 0), pw = [el[0] + Math.sin(a2) * .07 * s, el[1] + Math.cos(a2) * .07 * s];
    furLimb([sh, el, pw], .05 * s, .022 * s, far, s); ratPaw(pw[0], pw[1], .017 * s, Math.PI / 2 - a2 + .15, far); };
  const hind = (k, far) => { const a = pad ? (gait ? -.1 : -.55) + Math.sin(ph + k) * .75 * ga : (o.hind === undefined ? -.5 : o.hind) - limp * .4, hp = [-.3 * s, .17 * s], kn = [hp[0] + Math.sin(a) * .1 * s, hp[1] + Math.cos(a) * .1 * s], a2 = a - (gait ? .8 : 1.25) + (pad ? Math.cos(ph + k) * .6 * ga : 0) + limp * .9, ft = [kn[0] + Math.sin(a2) * .075 * s, kn[1] + Math.cos(a2) * .075 * s];
    furLimb([hp, kn, ft], .085 * s, .028 * s, far, s);
    const a3 = Math.PI / 2 - a2 - 1.1 + limp * .7 + (pad ? Math.sin(ph + k) * .3 : 0); g.save(); g.translate(ft[0], ft[1]); g.rotate(a3); const c0 = far ? '#8a6258' : '#d2a094';
    g.beginPath(); g.moveTo(-.01 * s, -.014 * s); g.quadraticCurveTo(.06 * s, -.022 * s, .11 * s, -.008 * s); g.lineTo(.11 * s, .01 * s); g.quadraticCurveTo(.05 * s, .02 * s, -.01 * s, .014 * s); g.closePath(); fs(c0, Math.max(1.2, s * .0035), INKC);
    for (let j = -1; j <= 2; j++) { line([[.105 * s, (j - .5) * .007 * s], [.15 * s, (j - .5) * .014 * s]], Math.max(2, s * .0085), INKC); line([[.105 * s, (j - .5) * .007 * s], [.148 * s, (j - .5) * .014 * s]], Math.max(1.2, s * .005), far ? '#9a7268' : '#e2b6aa'); } g.restore(); };
  ratTail(t, s, { tailSway: (o.tailSway === undefined ? 1 : o.tailSway) * (1 - limp), tailDroop: (o.tailDroop || 0) + limp * .8 });
  hind(2.4, 1); fore(2.1, 1);
  // far ear
  g.save(); g.translate(.378 * s, -.168 * s); g.rotate(-.5 + Math.sin(t * 2.3) * .03); ell(0, -.03 * s, .036 * s, .052 * s); fs(white ? '#c49890' : '#5a4038', Math.max(1.5, s * .0045), INKC); g.restore();
  // body: base tone, then fur strokes clipped to the silhouette, then form shading
  const O = RAT_OUT.map(p => [p[0] * s, p[1] * s + (p[0] < .3 ? br : 0)]);
  poly(O); g.fillStyle = lg(0, -.3 * s, 0, .26 * s, white ? ['#cfc8bc', '#a39b8f', '#d6d0c6'] : [mixC('#4a3828', '#1c140e', wet * .5), mixC('#2c2118', '#120c08', wet * .5), mixC('#5a4a3a', '#2a2018', wet * .6)]); g.fill();
  g.save(); poly(O); g.clip();
  const F = furSet(Math.round(9500 * dens)); g.lineCap = 'round'; g.lineWidth = Math.max(1, s * .003 / Math.sqrt(dens)) * (1 + wet * .35);
  for (let b = 0; b <= NB; b++) { const v = F[b]; g.strokeStyle = wet ? mixC(FC[b], '#0c0806', wet * (b > 8 ? .3 : .45)) : FC[b]; g.beginPath(); for (let i = 0; i < v.length; i += 4) { g.moveTo(v[i] * s, v[i + 1] * s); g.lineTo(v[i + 2] * s, v[i + 3] * s); } g.stroke(); }
  g.globalCompositeOperation = 'multiply'; g.fillStyle = lg(0, .02 * s, 0, .27 * s, ['rgba(255,255,255,1)', 'rgba(120,100,90,1)']); g.fillRect(-.6 * s, -.4 * s, 1.4 * s, .8 * s);
  g.globalCompositeOperation = 'screen'; g.fillStyle = lg(0, -.32 * s, 0, -.16 * s, [`rgba(255,206,140,${.3 + wet * .12})`, 'rgba(255,206,140,0)']); g.fillRect(-.6 * s, -.4 * s, 1.4 * s, .8 * s);
  g.globalCompositeOperation = 'source-over';
  if (wet) { g.strokeStyle = `rgba(255,238,210,${.45 * wet})`; g.lineWidth = Math.max(1, s * .0026); g.beginPath(); for (let i = 0; i < 120; i++) { const xx = (-.45 + hash(i * 3.1) * .95) * s, yy = (-.3 + hash(i * 5.3) * .15 + Math.max(0, (xx / s - .1)) * .25) * s; g.moveTo(xx, yy); g.lineTo(xx - .02 * s, yy + .008 * s); } g.stroke(); }
  if (o.dirt) { g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(150,128,100,${o.dirt})`; g.fillRect(-.6 * s, -.4 * s, 1.4 * s, .8 * s); for (let i = 0; i < 14; i++) circ((-.45 + hash(i * 3.3 + 1) * .9) * s, (-.2 + hash(i * 5.1) * .4) * s, (.02 + .04 * hash(i)) * s, `rgba(110,90,70,${o.dirt * .7})`); g.globalCompositeOperation = 'source-over'; }
  if (o.scars) { g.lineCap = 'round'; for (let i = 0; i < o.scars; i++) { const sx = (-.4 + hash(i * 4.7 + 2) * .7) * s, sy = (-.24 + hash(i * 2.9) * .3) * s, a_ = hash(i * 9.1) * 2; for (let k = 0; k < 3; k++) line([[sx + k * .012 * s, sy], [sx + k * .012 * s + Math.cos(a_) * .05 * s, sy + Math.sin(a_) * .05 * s]], Math.max(1.5, s * .006), 'rgba(140,30,30,.8)'); } }
  g.restore();
  // broken fur edge: short ink hairs along the outline instead of a hard line
  g.lineCap = 'round'; g.strokeStyle = white ? '#6e665e' : (wet ? '#0c0806' : '#150e09'); g.lineWidth = Math.max(1, s * .003); g.beginPath();
  for (let i = 0; i < O.length; i++) { const a = O[i], b = O[(i + 1) % O.length], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, nx = dy / d, ny = -dx / d, head = a[0] > .44 * s;
    for (let k = 0; k < (head ? 3 : 6); k++) { const f = hash(i * 3 + k), px = a[0] + dx * f, py = a[1] + dy * f, l = (head ? .006 : .01 + .014 * hash(i + k * 7)) * s * (1 + wet * .8); g.moveTo(px - nx * l * .4, py - ny * l * .4); g.lineTo(px + nx * l * .45 - .8 * l, py + ny * l * .45 + .2 * l); } }
  g.stroke();
  g.strokeStyle = INKC; g.lineWidth = Math.max(1.3, s * .0036); g.beginPath(); O.forEach((p, i) => { if (p[0] > .47 * s) { (i && O[i - 1][0] > .47 * s) ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } }); g.stroke();
  // near ear: thin, cupped, lamp shining through, fine hairs at the root
  g.save(); g.translate(.395 * s, -.15 * s); g.rotate(-.3 + Math.sin(t * 2.3 + 1) * .04 - limp * .5); const es = .82 * s;
  g.beginPath(); g.moveTo(-.045 * es, .02 * es); g.bezierCurveTo(-.1 * es, -.06 * es, -.05 * es, -.14 * es, .01 * es, -.125 * es); g.bezierCurveTo(.075 * es, -.11 * es, .075 * es, -.02 * es, .04 * es, .03 * es); g.closePath();
  g.fillStyle = lg(-.05 * es, 0, .06 * es, 0, white ? ['#d8aaa0', '#f0c8be'] : ['#5e4238', '#8a6254']); g.fill(); g.strokeStyle = INKC; g.lineWidth = Math.max(1.5, s * .0045); g.stroke();
  g.beginPath(); g.moveTo(-.022 * es, .005 * es); g.bezierCurveTo(-.06 * es, -.05 * es, -.03 * es, -.105 * es, .008 * es, -.098 * es); g.bezierCurveTo(.05 * es, -.085 * es, .05 * es, -.02 * es, .025 * es, .012 * es); g.closePath(); g.fillStyle = rg(.005 * es, -.06 * es, 0, .075 * es, white ? ['#fbe0d8', '#eab4aa', '#cc8e84'] : ['#d0a090', '#9a6c5e', '#6e4a40']); g.fill();
  g.strokeStyle = 'rgba(70,36,32,.55)'; g.lineWidth = Math.max(1, s * .002); g.beginPath(); for (let k = 0; k < 6; k++) { g.moveTo((-.012 + k * .007) * es, 0); g.quadraticCurveTo((-.034 + k * .013) * es, -.04 * es, (-.022 + k * .011) * es, -.088 * es); } g.stroke();
  g.strokeStyle = white ? '#b8b0a4' : '#231910'; g.lineWidth = Math.max(1, s * .003); g.beginPath(); for (let k = 0; k < 12; k++) { g.moveTo((-.052 + k * .009) * es, (.036 - k * .001) * es); g.lineTo((-.066 + k * .009) * es, (.002 - hash(k) * .02) * es); } g.stroke(); g.restore();
  ratEye(s, o);
  // nose, mouth, whisker pad, whiskers
  ell(.682 * s, .03 * s, .018 * s, .016 * s, .3); g.fillStyle = rg(.678 * s, .024 * s, 0, .02 * s, ['#eab4ac', '#b87870']); g.fill(); g.strokeStyle = INKC; g.lineWidth = Math.max(1.3, s * .0032); g.stroke(); circ(.688 * s, .036 * s, .0035 * s, '#4a2420'); circ(.676 * s, .023 * s, .0035 * s, 'rgba(255,255,255,.75)');
  curve([.67 * s, .05 * s], [.635 * s, .07 * s], [.585 * s, .078 * s], Math.max(1.3, s * .0036), INKC);
  for (let k = 0; k < 8; k++) circ((.6 + (k % 4) * .016) * s, (.026 + Math.floor(k / 4) * .016) * s, .0024 * s, '#140c08');
  g.lineCap = 'round'; for (let k = 0; k < 12; k++) { const a = -.8 + k * .16 + Math.sin(t * 13 + k * 1.7) * .035 * (1 - limp), l = (.2 + .15 * hash(k * 3.3)) * s, ox = (.6 + (k % 4) * .016) * s, oy = (.026 + (k % 2) * .016) * s, bk = k > 7 ? -.75 : 1;
    g.beginPath(); g.moveTo(ox, oy); g.quadraticCurveTo(ox + Math.cos(a) * l * .5 * bk, oy + Math.sin(a) * l * .5 - .02 * s, ox + Math.cos(a) * l * bk, oy + Math.sin(a) * l + limp * .1 * s); g.strokeStyle = 'rgba(12,8,6,.45)'; g.lineWidth = Math.max(1.6, s * .004); g.stroke(); g.strokeStyle = 'rgba(238,228,212,.92)'; g.lineWidth = Math.max(.9, s * .002); g.stroke(); }
  fore(0, 0); hind(.3, 0);
  g.restore();
}

// ---------- glass, water ----------
function jarBack(x, yb, w, h, o = {}) { const rx = w / 2, ry = w * .1, yt = yb - h;
  g.save(); cshadow(x, yb + ry * .4, rx * 1.25, ry * 1.5, .6);
  g.fillStyle = lg(x - rx, 0, x + rx, 0, ['rgba(160,190,185,.16)', 'rgba(60,80,80,.06)', 'rgba(60,80,80,.06)', 'rgba(170,200,195,.18)']); g.beginPath(); g.moveTo(x - rx, yt); g.lineTo(x - rx, yb); g.ellipse(x, yb, rx, ry, 0, Math.PI, 0, true); g.lineTo(x + rx, yt); g.ellipse(x, yt, rx, ry, 0, 0, Math.PI, true); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(200,225,220,.5)'; g.lineWidth = 4; g.beginPath(); g.ellipse(x, yt, rx, ry, 0, Math.PI, TAU); g.stroke();
  g.strokeStyle = 'rgba(200,225,220,.25)'; g.lineWidth = 3; g.beginPath(); g.ellipse(x, yb, rx, ry, 0, Math.PI, TAU); g.stroke(); g.restore(); }
function waterBack(x, yb, w, h, wy, t, o = {}) { const rx = w / 2 - 5, ry = w * .1, col = o.col || [18, 52, 58];
  g.save(); g.beginPath(); g.moveTo(x - rx, wy); g.lineTo(x - rx, yb); g.ellipse(x, yb, rx, ry, 0, Math.PI, 0, true); g.lineTo(x + rx, wy); g.ellipse(x, wy, rx, ry, 0, 0, Math.PI, true); g.closePath();
  g.fillStyle = lg(0, wy - ry, 0, yb + ry, [`rgba(${col[0] + 40},${col[1] + 50},${col[2] + 45},.9)`, `rgba(${col},.95)`, `rgba(${col.map(v => v * .35 | 0)},.98)`]); g.fill();
  g.strokeStyle = 'rgba(210,240,235,.5)'; g.lineWidth = 3; g.beginPath(); g.ellipse(x, wy, rx, ry, 0, Math.PI, TAU); g.stroke(); g.restore(); }
function waterFront(x, yb, w, h, wy, t, o = {}) { const rx = w / 2 - 5, ry = w * .1, col = o.col || [18, 52, 58], amp = o.amp === undefined ? 1 : o.amp;
  g.save(); g.beginPath(); g.moveTo(x - rx, wy); for (let i = 0; i <= 24; i++) { const u = i / 24; g.lineTo(x - rx + u * 2 * rx, wy + (Math.sin(u * 14 + t * 5) * 5 + Math.sin(u * 31 - t * 7) * 2.5) * amp); } g.lineTo(x + rx, yb); g.ellipse(x, yb, rx, ry, 0, 0, Math.PI); g.closePath(); g.save(); g.clip();
  g.fillStyle = lg(0, wy, 0, yb + ry, [`rgba(${col[0] + 30},${col[1] + 44},${col[2] + 40},.34)`, `rgba(${col},.52)`, `rgba(${col.map(v => v * .3 | 0)},.74)`]); g.fillRect(x - rx - 10, wy - 20, 2 * rx + 20, yb - wy + ry + 40);
  // caustic threads of lamp light and suspended specks
  g.globalCompositeOperation = 'screen'; g.lineCap = 'round';
  for (let i = 0; i < 9; i++) { const xx = x - rx + ((hash(i * 3.7) + t * .02 * (1 + hash(i))) % 1) * 2 * rx; g.strokeStyle = `rgba(190,235,220,${.07 + .05 * Math.sin(t * 2 + i)})`; g.lineWidth = 10 + 16 * hash(i + 2); g.beginPath(); g.moveTo(xx, wy); g.quadraticCurveTo(xx + Math.sin(t + i) * 40, (wy + yb) / 2, xx - 60 + 120 * hash(i + 5), yb); g.stroke(); }
  for (let i = 0; i < 46; i++) { const p = (hash(i * 5.1) + t * .012 * (1 + hash(i))) % 1; circ(x - rx + hash(i * 9.3) * 2 * rx + Math.sin(t * .7 + i) * 8, lerp(yb, wy, p), 1 + 2 * hash(i), `rgba(200,235,225,${.22 * Math.sin(Math.PI * p)})`); }
  g.restore();
  // the surface seen from slightly above: a pale sheet with ripples
  g.beginPath(); g.ellipse(x, wy, rx, ry, 0, 0, Math.PI); g.lineTo(x - rx, wy); g.closePath(); g.fillStyle = 'rgba(170,215,205,.13)'; g.fill();
  g.strokeStyle = 'rgba(225,248,240,.75)'; g.lineWidth = 3.5; g.beginPath(); g.ellipse(x, wy, rx, ry, 0, 0, Math.PI); g.stroke();
  if (o.rip) for (const [rxp, k] of o.rip) for (let r = 0; r < 3; r++) { const p = (t * .7 * (k || 1) + r / 3) % 1; g.strokeStyle = `rgba(230,250,244,${.6 * (1 - p) * amp})`; g.lineWidth = 3 - p * 2; g.beginPath(); g.ellipse(rxp, wy, 30 + p * 170, (30 + p * 170) * .2, 0, 0, TAU); g.stroke(); }
  g.restore(); g.restore(); }
function bubbles(x, y0, y1, t, n, seed = 0, spread = 60, a = 1) { for (let i = 0; i < n; i++) { const p = (hash(i * 3.3 + seed) + t * (.25 + .3 * hash(i + seed))) % 1, bx = x + (hash(i * 7.1 + seed) - .5) * spread * 2 + Math.sin(t * 3 + i) * 8, by = lerp(y0, y1, p), r = 3 + 7 * hash(i * 2.2 + seed); circ(bx, by, r, `rgba(215,245,238,${.5 * a * (1 - p * .5)})`, 2); circ(bx - r * .3, by - r * .3, r * .22, `rgba(255,255,255,${.8 * a})`); } }
function jarFront(x, yb, w, h, t, o = {}) { const rx = w / 2, ry = w * .1, yt = yb - h;
  g.save();
  // wall thickness at both edges, then long reflections of the lamp
  for (const sg of [-1, 1]) { g.fillStyle = lg(x + sg * rx, 0, x + sg * (rx - 26), 0, ['rgba(220,240,235,.55)', 'rgba(40,60,60,.28)', 'rgba(200,225,220,.0)']); g.fillRect(Math.min(x + sg * rx, x + sg * (rx - 26)), yt, 26, h); line([[x + sg * rx, yt], [x + sg * rx, yb]], 4, 'rgba(225,245,240,.7)'); }
  g.globalCompositeOperation = 'screen'; g.filter = 'blur(7px)';
  g.fillStyle = lg(x - rx * .78, 0, x - rx * .5, 0, ['rgba(255,240,205,0)', 'rgba(255,240,205,.32)', 'rgba(255,240,205,0)']); g.beginPath(); g.moveTo(x - rx * .78, yt + 40); g.quadraticCurveTo(x - rx * .82, (yt + yb) / 2, x - rx * .78, yb - 30); g.lineTo(x - rx * .5, yb - 20); g.quadraticCurveTo(x - rx * .56, (yt + yb) / 2, x - rx * .5, yt + 50); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,245,220,.2)'; g.beginPath(); g.moveTo(x + rx * .62, yt + 60); g.quadraticCurveTo(x + rx * .7, (yt + yb) / 2, x + rx * .62, yb - 60); g.lineTo(x + rx * .7, yb - 60); g.quadraticCurveTo(x + rx * .79, (yt + yb) / 2, x + rx * .7, yt + 60); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(x - rx * .42, yt + 100); g.quadraticCurveTo(x - rx * .32, yt + 92, x - rx * .24, yt + 104); g.lineTo(x - rx * .25, yt + 220); g.quadraticCurveTo(x - rx * .33, yt + 212, x - rx * .41, yt + 226); g.closePath(); g.fillStyle = 'rgba(255,240,205,.26)'; g.fill();
  g.filter = 'none'; g.globalCompositeOperation = 'source-over';
  // base and rolled rim
  g.strokeStyle = 'rgba(225,245,240,.6)'; g.lineWidth = 5; g.beginPath(); g.ellipse(x, yb, rx, ry, 0, 0, Math.PI); g.stroke(); g.strokeStyle = 'rgba(20,30,30,.5)'; g.lineWidth = 3; g.beginPath(); g.ellipse(x, yb - 10, rx - 8, ry - 2, 0, .1, Math.PI - .1); g.stroke();
  g.strokeStyle = 'rgba(235,250,246,.9)'; g.lineWidth = 9; g.beginPath(); g.ellipse(x, yt, rx, ry, 0, 0, Math.PI); g.stroke(); g.strokeStyle = 'rgba(30,45,45,.55)'; g.lineWidth = 3; g.beginPath(); g.ellipse(x, yt + 9, rx - 4, ry, 0, .05, Math.PI - .05); g.stroke();
  g.strokeStyle = 'rgba(235,250,246,.55)'; g.lineWidth = 5; g.beginPath(); g.ellipse(x, yt, rx, ry, 0, Math.PI, TAU); g.stroke();
  for (let i = 0; i < 5; i++) circ(x - rx * .7 + i * 22, yt + ry * .75 - i * 3, 3 - i * .4, 'rgba(255,255,255,.8)');
  if (o.label) { g.save(); g.translate(x + rx * .28, yb - 170); g.rotate(-.03); rr(-90, -50, 180, 100, 4); fs('#e6dcc4', 3, '#3a2c1c'); g.font = '600 46px Caveat'; g.fillStyle = '#2a1c10'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.label, 0, -4); line([[-60, 28], [60, 28]], 2, 'rgba(60,40,20,.5)'); g.restore(); }
  g.restore(); }
