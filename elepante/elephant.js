
// ================= Ang Elepante sa Lubid: elephant, rope, post, circus camp =================
const ELE = { hi: '#a8a29a', mid: '#7a746c', lo: '#4a4640', dk: '#2a2824', pink: '#c8a098', ink: '#0e0c0a' };
function eleLimb(J, ws, far) { return frogLimbE(J, ws, far); }
// one smooth tapered limb shape with soft cylindrical shading and wrinkle rings
function frogLimbE(J, ws, far) { const C_ = chaikin(J, 3), n = C_.length, D = [0]; for (let i = 1; i < n; i++) D.push(D[i - 1] + Math.hypot(C_[i][0] - C_[i - 1][0], C_[i][1] - C_[i - 1][1])); const len = D[n - 1] || 1;
  const Wf = u => { const k = u * (ws.length - 1), i = Math.min(ws.length - 2, Math.floor(k)), f = k - i, e = f * f * (3 - 2 * f); return lerp(ws[i], ws[i + 1], e); };
  const N_ = i => { const a = C_[Math.max(0, i - 1)], b = C_[Math.min(n - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]; };
  const Lf = [], Rt = []; for (let i = 0; i < n; i++) { const [nx, ny] = N_(i), w = Wf(D[i] / len) / 2; Lf.push([C_[i][0] + nx * w, C_[i][1] + ny * w]); Rt.unshift([C_[i][0] - nx * w, C_[i][1] - ny * w]); }
  const P = () => { g.beginPath(); Lf.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); Rt.forEach(q => g.lineTo(q[0], q[1])); g.closePath(); };
  const pal = far ? ['#6a645c', '#4a4640', '#2a2824'] : [ELE.hi, ELE.mid, ELE.lo];
  P(); g.fillStyle = pal[1]; g.fill(); g.save(); P(); g.clip(); g.lineCap = 'round';
  const off = (k, col, lw) => { g.beginPath(); for (let i = 0; i < n; i++) { const [nx, ny] = N_(i), w = Wf(D[i] / len) * k; i ? g.lineTo(C_[i][0] + nx * w, C_[i][1] + ny * w) : g.moveTo(C_[i][0] + nx * w, C_[i][1] + ny * w); } g.strokeStyle = col; g.lineWidth = lw; g.stroke(); };
  const W0 = Math.max(...ws); off(.4, pal[2], W0 * .45); off(-.3, pal[0], W0 * .3);
  for (let i = 2; i < n - 1; i += 2) { const [nx, ny] = N_(i), w = Wf(D[i] / len) / 2, c = C_[i], dx = (C_[i + 1][0] - c[0]), dy = (C_[i + 1][1] - c[1]), dd = Math.hypot(dx, dy) || 1; g.beginPath(); g.moveTo(c[0] + nx * w, c[1] + ny * w); g.quadraticCurveTo(c[0] + dx / dd * w * .25, c[1] + dy / dd * w * .25, c[0] - nx * w, c[1] - ny * w); g.strokeStyle = 'rgba(20,18,14,.4)'; g.lineWidth = Math.max(1, W0 * .022); g.stroke(); }
  g.restore(); P(); g.strokeStyle = ELE.ink; g.lineWidth = Math.max(1.5, W0 * .045); g.lineJoin = 'round'; g.stroke(); return C_; }
// an Asian elephant in profile, facing +x. s = body length. o.baby, o.pull 0..1 (leans back, rope tight), o.droop (sad), o.walk
function elephantOld(x, y, s, o = {}) { const t = o.t || 0, baby = o.baby ? 1 : 0, pull = o.pull || 0, droop = o.droop || 0, br = Math.sin(t * 1.6) * .006 * s;
  const lh = s * (baby ? .4 : .5), bodyY = -lh, lean = pull * .1;
  g.save(); g.translate(x, y); g.scale(o.dir || 1, 1); cshadow(0, 0, s * .62, s * .07, .5); g.rotate(-lean * .3);
  // legs: far pair first. Pulling plants the front legs forward and leans the body back
  const legX = [[-.34, 1], [.22, 1], [-.28, 0], [.28, 0]], ph = o.walk === undefined ? null : o.walk;
  const leg = (bx, far, i) => { const sw = ph === null ? 0 : Math.sin(ph + i * Math.PI / 2) * .08, fwd = pull * (bx > 0 ? .12 : -.05);
    const top = [bx * s, bodyY - s * .04], foot = [(bx + sw + fwd) * s, 0]; const knee = [lerp(top[0], foot[0], .5) + (bx > 0 ? .02 : -.02) * s, lerp(top[1], foot[1], .55)];
    eleLimb([top, knee, foot], [s * (baby ? .26 : .24), s * .16, s * .17], far); const fy = -s * .03; g.save(); g.translate(foot[0], fy); ell(0, s * .018, s * .085, s * .03); fs(far ? '#3a3630' : ELE.mid, Math.max(1.5, s * .005), ELE.ink); for (let k = -1; k <= 1; k++) { ell(s * .03 + k * s * .03, s * .02, s * .016, s * .012); fs('#d8ccb0', Math.max(1, s * .003), ELE.ink); } g.restore(); return foot; };
  const feet = []; legX.forEach(([bx, far], i) => { if (far) feet[i] = leg(bx, 1, i); });
  // tail
  curve([-.5 * s, bodyY - .12 * s], [-.62 * s, bodyY + .02 * s], [-.58 * s, bodyY + .26 * s + Math.sin(t * 2) * .02 * s], Math.max(3, s * .022), ELE.ink); curve([-.5 * s, bodyY - .12 * s], [-.62 * s, bodyY + .02 * s], [-.58 * s, bodyY + .26 * s + Math.sin(t * 2) * .02 * s], Math.max(2, s * .014), ELE.mid); g.save(); g.translate(-.58 * s, bodyY + .27 * s + Math.sin(t * 2) * .02 * s); for (let k = 0; k < 7; k++) line([[0, 0], [(k - 3) * s * .006, s * .05]], Math.max(1, s * .004), ELE.dk); g.restore();
  legX.forEach(([bx, far], i) => { if (!far) feet[i] = leg(bx, 0, i); });
  // body: humped back (Asian), round belly
  const B = () => { g.beginPath(); g.moveTo(-.52 * s, bodyY - .02 * s); g.bezierCurveTo(-.55 * s, bodyY - .32 * s - baby * .02 * s, -.2 * s, bodyY - .46 * s + br, .1 * s, bodyY - .42 * s + br); g.bezierCurveTo(.3 * s, bodyY - .4 * s, .4 * s, bodyY - .3 * s, .42 * s, bodyY - .1 * s); g.lineTo(.4 * s, bodyY + .12 * s); g.bezierCurveTo(.2 * s, bodyY + .2 * s, -.2 * s, bodyY + .22 * s, -.4 * s, bodyY + .14 * s); g.quadraticCurveTo(-.52 * s, bodyY + .1 * s, -.52 * s, bodyY - .02 * s); g.closePath(); };
  B(); g.fillStyle = lg(0, bodyY - .45 * s, 0, bodyY + .2 * s, [ELE.hi, ELE.mid, ELE.lo]); g.fill();
  g.save(); B(); g.clip(); g.strokeStyle = 'rgba(30,26,20,.35)'; g.lineWidth = Math.max(1, s * .003); g.lineCap = 'round';
  for (let i = 0; i < 70; i++) { const cx = (-.5 + hash(i * 3.3) * .9) * s, cy = bodyY + (-.4 + hash(i * 5.1) * .55) * s, l = (.03 + .06 * hash(i)) * s; g.beginPath(); g.moveTo(cx, cy); g.quadraticCurveTo(cx + l * .5, cy + (hash(i * 7) - .5) * l * .4, cx + l, cy + (hash(i * 9) - .5) * l * .3); g.stroke(); }
  for (let i = 0; i < 18; i++) { const cx = (-.45 + hash(i * 6.1) * .8) * s, cy = bodyY + (.0 + hash(i * 2.9) * .18) * s; g.beginPath(); g.arc(cx, cy, (.04 + .04 * hash(i)) * s, .2, Math.PI - .2); g.stroke(); }
  for (let i = 0; i < 500; i++) circ((-.52 + hash(i * 1.7) * .94) * s, bodyY + (-.45 + hash(i * 2.3) * .66) * s, Math.max(.6, s * .0018), 'rgba(20,18,14,.35)');
  hatch(-.6 * s, bodyY - .05 * s, .45 * s, bodyY + .25 * s, Math.max(3, s * .008), .5, 'rgba(20,18,14,.18)', Math.max(1, s * .0016));
  g.globalCompositeOperation = 'screen'; ell(-.05 * s, bodyY - .36 * s, .3 * s, .05 * s); g.fillStyle = 'rgba(255,240,215,.18)'; g.fill(); g.globalCompositeOperation = 'source-over';
  if (o.dust) { g.fillStyle = `rgba(160,120,80,${o.dust})`; g.fillRect(-.6 * s, bodyY - .5 * s, 1.1 * s, .8 * s); } g.restore();
  B(); g.strokeStyle = ELE.ink; g.lineWidth = Math.max(2, s * .008); g.lineJoin = 'round'; g.stroke();
  if (baby) { g.strokeStyle = 'rgba(40,34,26,.7)'; g.lineWidth = Math.max(1, s * .003); g.beginPath(); for (let i = 0; i < 60; i++) { const px = (-.4 + i / 60 * .8) * s, py = bodyY - (.36 + .06 * Math.sin(i / 60 * Math.PI)) * s; g.moveTo(px, py); g.lineTo(px + (hash(i) - .5) * .02 * s, py - .03 * s * hash(i * 3)); } g.stroke(); }
  // head: twin domes, big brow, trunk
  const hx = .4 * s, hy = bodyY - .2 * s + droop * .06 * s + pull * .04 * s, hs = s * (baby ? .44 : .42), hr = -pull * .25 + droop * .18 + Math.sin(t * 1.2) * .02;
  g.save(); g.translate(hx, hy); g.rotate(hr);
  // trunk: long, ringed, curls at the tip; when pulling it swings up
  const tk = [[hs * .45, hs * .1], [hs * .62, hs * .5], [hs * .58, hs * .95 - pull * hs * .3], [hs * .48 + Math.sin(t * 1.1) * hs * .06, hs * 1.32 - pull * hs * .55 - droop * hs * .05], [hs * .58 + pull * hs * .3, hs * 1.55 - pull * hs * .9]];
  const T_ = eleLimb(tk, [hs * .38, hs * .26, hs * .18, hs * .13, hs * .1], 0);
  g.strokeStyle = 'rgba(30,26,20,.45)'; g.lineWidth = Math.max(1, s * .0025); for (let i = 4; i < T_.length - 2; i += 1) { const a = T_[i - 1], b = T_[i + 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d, w = hs * .15 * (1 - i / T_.length * .6); line([[T_[i][0] + nx * w, T_[i][1] + ny * w], [T_[i][0] - nx * w * .4, T_[i][1] - ny * w * .4]], Math.max(1, s * .0025), 'rgba(30,26,20,.4)'); }
  for (let k = 0; k < 7; k++) { const i = Math.floor(T_.length * (.15 + k * .05)); circ(T_[i][0] - hs * .03, T_[i][1], hs * .03, 'rgba(200,160,150,.55)'); }
  const H = () => { g.beginPath(); g.moveTo(-hs * .3, hs * .3); g.bezierCurveTo(-hs * .42, -hs * .2, -hs * .1, -hs * .62, hs * .18, -hs * .55); g.quadraticCurveTo(hs * .3, -hs * .62, hs * .4, -hs * .5); g.quadraticCurveTo(hs * .62, -hs * .3, hs * .62, hs * .05); g.quadraticCurveTo(hs * .66, hs * .25, hs * .52, hs * .4); g.quadraticCurveTo(hs * .2, hs * .5, -hs * .3, hs * .3); g.closePath(); };
  H(); g.fillStyle = lg(0, -hs * .6, 0, hs * .5, [ELE.hi, ELE.mid, ELE.lo]); g.fill(); g.save(); H(); g.clip(); for (let i = 0; i < 40; i++) { const cx = (-.3 + hash(i * 4.1) * .9) * hs, cy = (-.5 + hash(i * 6.3) * .9) * hs; g.beginPath(); g.moveTo(cx, cy); g.quadraticCurveTo(cx + hs * .05, cy + hs * .02, cx + hs * .1, cy); g.strokeStyle = 'rgba(30,26,20,.35)'; g.lineWidth = Math.max(1, s * .0025); g.stroke(); }
  for (let i = 0; i < 14; i++) circ((.2 + hash(i * 3.7) * .4) * hs, (.1 + hash(i * 5.3) * .3) * hs, hs * (.02 + .02 * hash(i)), 'rgba(200,160,150,.55)'); g.restore(); H(); g.strokeStyle = ELE.ink; g.lineWidth = Math.max(2, s * .008); g.stroke();
  // mouth under the trunk, a short tusk only on the adult
  curve([hs * .3, hs * .42], [hs * .2, hs * .5], [hs * .12, hs * .44], Math.max(1.5, s * .004), ELE.ink); if (!baby) { g.save(); g.translate(hs * .38, hs * .44); g.rotate(.5); rr(0, -hs * .025, hs * .12, hs * .05, hs * .025); fs('#e8dcc4', Math.max(1, s * .003), ELE.ink); g.restore(); }
  // the ear: a flap behind the eye that fans when it is agitated
  const ef = .05 * Math.sin(t * 3) + pull * .1; g.save(); g.translate(-hs * .08, -hs * .12); g.rotate(-ef); g.beginPath(); g.moveTo(0, -hs * .2); g.bezierCurveTo(-hs * .38, -hs * .22, -hs * .44, hs * .25, -hs * .2, hs * .42); g.quadraticCurveTo(-hs * .05, hs * .46, hs * .02, hs * .3); g.closePath(); g.fillStyle = lg(-hs * .4, 0, 0, 0, [ELE.lo, ELE.mid, ELE.hi]); g.fill(); g.strokeStyle = ELE.ink; g.lineWidth = Math.max(2, s * .007); g.stroke();
  g.save(); g.clip(); for (let k = 0; k < 9; k++) curve([-hs * .02, -hs * .15 + k * hs * .06], [-hs * .2, -hs * .1 + k * hs * .06], [-hs * .36, -hs * .12 + k * hs * .07], Math.max(1, s * .002), 'rgba(30,26,20,.35)'); for (let i = 0; i < 10; i++) circ(-hs * (.05 + hash(i) * .3), hs * (-.1 + hash(i * 3) * .45), hs * .025, 'rgba(200,160,150,.6)'); g.restore(); g.restore();
  // the eye: small, wet, heavy-lidded, long lashes
  const ex = hs * .3, ey = -hs * .12, er = hs * .055, op = o.eye === undefined ? 1 - droop * .4 : o.eye; ell(ex, ey, er * 1.6, er * 1.2); g.fillStyle = 'rgba(40,34,28,.6)'; g.fill();
  g.save(); ell(ex, ey, er, er * Math.max(.1, op * .8)); g.clip(); circ(ex, ey, er, rg(ex - er * .3, ey - er * .3, 0, er, ['#6a4a2a', '#2a180a', '#0a0604'])); circ(ex - er * .3, ey - er * .3, er * .25, 'rgba(255,250,235,.85)'); if (o.tear) { circ(ex + er * .4, ey + er * .4, er * .2, 'rgba(200,230,255,.8)'); } g.restore();
  ell(ex, ey, er, er * Math.max(.1, op * .8)); g.strokeStyle = ELE.ink; g.lineWidth = Math.max(1.5, s * .004); g.stroke(); curve([ex - er * 1.3, ey - er * .9], [ex, ey - er * (1.4 - droop * .4)], [ex + er * 1.2, ey - er * .6], Math.max(1.5, s * .004), ELE.ink);
  for (let k = 0; k < 7; k++) { const a = Math.PI + .3 + k * .35; line([[ex + Math.cos(a) * er * .95, ey + Math.sin(a) * er * .7 * op], [ex + Math.cos(a) * er * 1.6, ey + Math.sin(a) * er * 1.25 - er * .2]], Math.max(1, s * .0022), ELE.ink); }
  if (o.tear) { const p = (t * .6) % 1; g.beginPath(); g.moveTo(ex + er * .5, ey + er * .6 + p * hs * .3); g.quadraticCurveTo(ex + er * .8, ey + er + p * hs * .3, ex + er * .5, ey + er * 1.2 + p * hs * .3); g.quadraticCurveTo(ex + er * .2, ey + er + p * hs * .3, ex + er * .5, ey + er * .6 + p * hs * .3); g.fillStyle = `rgba(200,230,255,${.85 * (1 - p)})`; g.fill(); }
  if (baby) { g.strokeStyle = 'rgba(40,34,26,.75)'; g.lineWidth = Math.max(1, s * .003); g.beginPath(); for (let i = 0; i < 30; i++) { const a = Math.PI + .5 + i / 30 * 1.6, r = hs * .58; g.moveTo(Math.cos(a) * r * .6 + hs * .1, Math.sin(a) * r * .8); g.lineTo(Math.cos(a) * (r * .6 + hs * .06) + hs * .1, Math.sin(a) * (r * .8 + hs * .07)); } g.stroke(); }
  g.restore(); g.restore();
  // world positions of the back-left ankle (rope attaches here)
  const bk = feet[2] || [-.28 * s, 0]; return { ankle: [x + (o.dir || 1) * bk[0], y - s * .05] }; }
// rope: a braided strand between two points; tension 1 = taut, 0 = slack; frayed near a break
function ropeOld(p0, p1, w, tension, t, o = {}) { const mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2 + (1 - tension) * Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) * .25 + Math.sin(t * 9) * tension * 2;
  const pts = []; for (let i = 0; i <= 30; i++) { const u = i / 30, a = 1 - u; pts.push([a * a * p0[0] + 2 * a * u * mx + u * u * p1[0], a * a * p0[1] + 2 * a * u * my + u * u * p1[1]]); }
  line(pts, w + 4, ELE.ink); line(pts, w, '#b89a62'); g.save(); g.lineCap = 'butt'; for (let i = 0; i < 30; i++) { const a = pts[i], b = pts[i + 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d; for (let k = 0; k < 2; k++) { const f = k * .5; const cx = lerp(a[0], b[0], f), cy = lerp(a[1], b[1], f); line([[cx + nx * w * .45, cy + ny * w * .45], [cx - nx * w * .45 + (b[0] - a[0]) / d * w * .5, cy - ny * w * .45 + (b[1] - a[1]) / d * w * .5]], Math.max(1.5, w * .14), 'rgba(80,56,24,.7)'); } } g.restore();
  line(pts.map(([x, y]) => [x, y - w * .2]), w * .2, 'rgba(240,220,170,.45)'); return pts; }
function frayedEnd(p, dir, w, k, t) { for (let i = 0; i < 9; i++) { const a = dir + (hash(i * 3.3) - .5) * 1.4, l = w * (1 + 2 * hash(i)) * k; curve(p, [p[0] + Math.cos(a) * l * .5, p[1] + Math.sin(a) * l * .5 + Math.sin(t * 6 + i) * 4], [p[0] + Math.cos(a) * l, p[1] + Math.sin(a) * l], Math.max(1.5, w * .14), '#b89a62'); } }
function ankletOld(p, w, wound, t) { ell(p[0], p[1], w * 1.1, w * .5); g.strokeStyle = ELE.ink; g.lineWidth = w * .5 + 3; g.stroke(); g.strokeStyle = '#b89a62'; g.lineWidth = w * .5; g.stroke(); if (wound) { for (let i = 0; i < 6; i++) circ(p[0] - w * .9 + i * w * .35, p[1] + w * .5 + hash(i) * w * .3, w * .15 * wound, 'rgba(160,30,30,.75)'); } }
function stakeOld(x, y, h, t) { g.save(); g.translate(x, y); rr(-h * .09, -h, h * .18, h, h * .04); g.fillStyle = lg(-h * .09, 0, h * .09, 0, ['#4a3420', '#8a6440', '#3a2814']); g.fill(); g.strokeStyle = ELE.ink; g.lineWidth = 4; g.stroke(); g.save(); g.clip(); for (let k = 0; k < 9; k++) curve([-h * .07 + k * h * .018, -h], [-h * .06 + k * h * .02, -h * .5], [-h * .07 + k * h * .018, 0], 1.5, 'rgba(20,10,4,.5)'); g.restore(); path([[-h * .1, -h], [0, -h * 1.08], [h * .1, -h]]); g.closePath(); fs('#6a4a2a', 3, ELE.ink); ell(0, -h * .62, h * .12, h * .04); g.strokeStyle = '#3a3a3a'; g.lineWidth = 6; g.stroke(); ell(0, 6, h * .22, h * .05); g.fillStyle = 'rgba(40,24,10,.6)'; g.fill(); g.restore(); return [x, y - h * .62]; }
// the camp: a big top under the moon, wagons, lanterns on a string, hay, footprints in the dust
const CAMPTEX = paint(mk(1600, 2600), (w, h) => { g.translate(260, 300);
  g.fillStyle = lg(0, -300, 0, 1200, ['#070a16', '#18203a', '#3a3046']); g.fillRect(-260, -300, 1600, 1500); for (let i = 0; i < 180; i++) circ(-260 + hash(i * 3.3) * 1600, -300 + hash(i * 5.1) * 1100, .8 + 1.6 * hash(i), `rgba(255,250,235,${.3 + .6 * hash(i * 7)})`); glow(200, 120, 300, '210,220,255', .45); circ(200, 120, 70, '#eef0ff');
  // the big top
  g.save(); g.translate(760, 980); path([[-520, 0], [-470, -380], [0, -720], [470, -380], [520, 0]]); g.closePath(); g.fillStyle = '#e8dcc0'; g.fill(); g.save(); g.clip(); for (let k = -6; k <= 6; k++) { path([[k * 90 - 45, 0], [0, -720], [k * 90 + 45, 0]]); g.closePath(); g.fillStyle = k % 2 ? '#a83028' : '#e8dcc0'; g.fill(); } g.fillStyle = lg(0, -720, 0, 0, ['rgba(0,0,0,.1)', 'rgba(0,0,0,.45)']); g.fillRect(-520, -720, 1040, 720); g.restore(); path([[-520, 0], [-470, -380], [0, -720], [470, -380], [520, 0]]); g.closePath(); g.strokeStyle = INKC; g.lineWidth = 6; g.stroke();
  line([[0, -720], [0, -840]], 8, INKC); path([[0, -840], [70, -815], [0, -790]]); g.closePath(); fs('#c83a2a', 3, INKC); for (let k = 0; k < 5; k++) curve([-470 + k * 235, -380], [-350 + k * 235, -330], [-235 + k * 235, -380], 5, '#c8a040');
  rr(-90, -220, 180, 220, 6); g.fillStyle = '#ffcf80'; g.fill(); g.strokeStyle = INKC; g.lineWidth = 5; g.stroke(); glow(0, -100, 260, '255,200,110', .6); g.restore();
  // wagon
  g.save(); g.translate(60, 1000); rr(-200, -260, 360, 220, 10); fs(lg(0, -260, 0, -40, ['#6a2a3a', '#3a1420']), 6, INKC); for (let k = 0; k < 4; k++) line([[-170 + k * 100, -250], [-170 + k * 100, -50]], 8, '#c8a040'); for (const wx_ of [-130, 100]) { circ(wx_, -20, 60, '#3a2414'); circ(wx_, -20, 60, INKC, 6); for (let k = 0; k < 8; k++) line([[wx_, -20], [wx_ + Math.cos(k * .785) * 56, -20 + Math.sin(k * .785) * 56]], 4, '#8a6a3a'); } g.restore();
  // lanterns on a string
  curve([-260, 500], [540, 640], [1340, 480], 3, INKC); for (let k = 0; k < 9; k++) { const u = k / 8, x = lerp(-260, 1340, u), y = lerp(500, 480, u) + Math.sin(u * Math.PI) * 140 * 2 * .5; circ(x, y + 22, 16, '#ffd890'); glow(x, y + 22, 90, '255,210,130', .5); }
  // the dusty ground
  g.fillStyle = lg(0, 980, 0, 2300, ['#6a5238', '#3e2e1e', '#1e160c']); g.fillRect(-260, 980, 1600, 1400); grain(-260, 980, 1600, 1200, 1400, 'rgba(0,0,0,A)', 0, 151); grain(-260, 980, 1600, 1200, 500, 'rgba(255,220,170,A)', 0, 153);
  for (let i = 0; i < 26; i++) { const x = -200 + hash(i * 4.7) * 1500, y = 1100 + hash(i * 6.1) * 800, r = 30 + 30 * (y - 980) / 1200; ell(x, y, r, r * .4); g.fillStyle = 'rgba(30,20,10,.35)'; g.fill(); for (let k = 0; k < 3; k++) circ(x + (k - 1) * r * .5, y - r * .3, r * .12, 'rgba(30,20,10,.35)'); }
  for (let i = 0; i < 3; i++) { g.save(); g.translate(-120 + i * 140, 1060 + (i % 2) * 20); rr(-80, -60, 160, 70, 10); fs('#c8a050', 4, INKC); g.save(); g.clip(); for (let k = 0; k < 40; k++) line([[-80 + hash(k + i) * 160, -60 + hash(k * 3) * 70], [-70 + hash(k + i) * 160, -50 + hash(k * 3) * 70]], 2, 'rgba(120,80,20,.6)'); g.restore(); g.restore(); }
});
function camp(t) { g.drawImage(CAMPTEX, -260, -300); }
function dustKick(x, y, k, t, n = 12) { if (k <= 0) return; for (let i = 0; i < n; i++) { const p = (t * 1.2 + i / n) % 1, a = -Math.PI / 2 + (hash(i) - .5) * 2.6; circ(x + Math.cos(a) * 120 * p, y + Math.sin(a) * 60 * p, 18 + 40 * p, `rgba(170,140,100,${.45 * k * (1 - p)})`); } }
