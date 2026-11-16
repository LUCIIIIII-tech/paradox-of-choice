
// ================= the talangka: a small shore crab, dorsal view, drawn joint by joint =================
// unit s = carapace width; faces -y (up). o.walk = gait phase, o.claw 0 closed .. 1 open, o.reach lifts one claw
const CRB = { hi: '#8a8450', mid: '#5a5430', lo: '#2e2a16', dark: '#1c1a0c', leg: '#4e4828', legLo: '#2a2614', tip: '#3a1e24', ink: '#0c0a04' };
function crabSeg(a, b, w0, w1, o = {}) { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d;
  const P = () => { g.beginPath(); g.moveTo(a[0] + nx * w0 / 2, a[1] + ny * w0 / 2); g.quadraticCurveTo((a[0] + b[0]) / 2 + nx * (w0 + w1) * .3, (a[1] + b[1]) / 2 + ny * (w0 + w1) * .3, b[0] + nx * w1 / 2, b[1] + ny * w1 / 2); g.lineTo(b[0] - nx * w1 / 2, b[1] - ny * w1 / 2); g.quadraticCurveTo((a[0] + b[0]) / 2 - nx * (w0 + w1) * .3, (a[1] + b[1]) / 2 - ny * (w0 + w1) * .3, a[0] - nx * w0 / 2, a[1] - ny * w0 / 2); g.closePath(); };
  P(); g.fillStyle = lg(a[0] + nx * w0 / 2, a[1] + ny * w0 / 2, a[0] - nx * w0 / 2, a[1] - ny * w0 / 2, o.far ? [CRB.legLo, CRB.dark, CRB.legLo] : [CRB.hi, CRB.leg, CRB.legLo]); g.fill();
  g.save(); P(); g.clip(); for (let k = 0; k < 6; k++) { const f = hash(k * 3.1 + a[0]), x = lerp(a[0], b[0], f) + nx * (hash(k * 7 + a[1]) - .5) * w0 * .6, y = lerp(a[1], b[1], f) + ny * (hash(k * 7 + a[1]) - .5) * w0 * .6; circ(x, y, Math.max(1, w0 * .07), 'rgba(20,18,6,.55)'); } g.restore();
  P(); g.strokeStyle = CRB.ink; g.lineWidth = Math.max(1.5, w0 * .09); g.lineJoin = 'round'; g.stroke();
  // fringe of setae along the trailing edge: the hairy legs of a talangka
  if (o.hair) { g.strokeStyle = o.wet ? 'rgba(30,24,10,.9)' : 'rgba(150,130,80,.8)'; g.lineWidth = Math.max(1, w0 * .04); g.lineCap = 'round'; g.beginPath(); const n = Math.max(6, Math.round(d / (w0 * .09))); for (let k = 0; k <= n; k++) { const f = k / n, x = lerp(a[0], b[0], f) - nx * lerp(w0, w1, f) * .5 * o.hair, y = lerp(a[1], b[1], f) - ny * lerp(w0, w1, f) * .5 * o.hair, l = lerp(w0, w1, f) * .55; g.moveTo(x, y); g.lineTo(x - nx * l * o.hair + dx / d * l * .3, y - ny * l * o.hair + dy / d * l * .3); } g.stroke(); }
  if (o.shine) { g.save(); g.globalCompositeOperation = 'screen'; line([[lerp(a[0], b[0], .2) + nx * w0 * .2, lerp(a[1], b[1], .2) + ny * w0 * .2], [lerp(a[0], b[0], .7) + nx * w1 * .2, lerp(a[1], b[1], .7) + ny * w1 * .2]], Math.max(1.5, w0 * .12), 'rgba(255,250,220,.45)'); g.restore(); } }
// one leg as a single smooth tapered tube through its joints, with joint rings and a fringe of setae
function tubeLimb(J, ws, o = {}) { const C_ = chaikin(J.flatMap((p, i) => i < J.length - 1 ? [p, [lerp(p[0], J[i + 1][0], .5), lerp(p[1], J[i + 1][1], .5)]] : [p]), 1), n = C_.length, D = [0]; for (let i = 1; i < n; i++) D.push(D[i - 1] + Math.hypot(C_[i][0] - C_[i - 1][0], C_[i][1] - C_[i - 1][1])); const len = D[n - 1] || 1;
  const Wf = u => { const k = u * (ws.length - 1), i = Math.min(ws.length - 2, Math.floor(k)); return lerp(ws[i], ws[i + 1], k - i); }, N_ = i => { const a = C_[Math.max(0, i - 1)], b = C_[Math.min(n - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]; };
  const Lf = [], Rt = []; for (let i = 0; i < n; i++) { const [nx, ny] = N_(i), w = Wf(D[i] / len) / 2; Lf.push([C_[i][0] + nx * w, C_[i][1] + ny * w]); Rt.unshift([C_[i][0] - nx * w, C_[i][1] - ny * w]); }
  const P = () => { g.beginPath(); Lf.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); Rt.forEach(q => g.lineTo(q[0], q[1])); g.closePath(); };
  // setae first, so the shell sits on top of the hair
  if (o.hair) { g.strokeStyle = o.far ? 'rgba(20,16,6,.8)' : 'rgba(34,28,12,.9)'; g.lineWidth = Math.max(1, ws[0] * .035); g.lineCap = 'round'; g.beginPath(); for (let i = 2; i < n - 2; i += 1) { const [nx, ny] = N_(i), w = Wf(D[i] / len) / 2, sd = o.hair, l = w * (1.1 + .5 * hash(i * 3.1)); const bx = C_[i][0] - nx * w * sd, by = C_[i][1] - ny * w * sd, tx = C_[i + 1][0] - C_[i][0], ty = C_[i + 1][1] - C_[i][1], td = Math.hypot(tx, ty) || 1; g.moveTo(bx, by); g.lineTo(bx - nx * l * sd + tx / td * l * .5, by - ny * l * sd + ty / td * l * .5); } g.stroke(); }
  P(); g.fillStyle = o.far ? CRB.legLo : CRB.leg; g.fill(); g.save(); P(); g.clip(); g.lineCap = 'round'; g.lineJoin = 'round';
  const off = (k, col, lw) => { g.beginPath(); for (let i = 0; i < n; i++) { const [nx, ny] = N_(i), w = Wf(D[i] / len) * k; i ? g.lineTo(C_[i][0] + nx * w, C_[i][1] + ny * w) : g.moveTo(C_[i][0] + nx * w, C_[i][1] + ny * w); } g.strokeStyle = col; g.lineWidth = lw; g.stroke(); };
  off(-.4, o.far ? CRB.dark : CRB.legLo, ws[0] * .4); if (!o.far) { off(.25, CRB.hi, ws[0] * .25); off(.3, 'rgba(255,250,220,.35)', ws[0] * .07); }
  for (let i = 0; i < 18; i++) { const k = Math.floor(hash(i * 3.3 + J[0][0]) * (n - 1)), [nx, ny] = N_(k), w = Wf(D[k] / len); circ(C_[k][0] + nx * (hash(i * 5) - .5) * w * .7, C_[k][1] + ny * (hash(i * 5) - .5) * w * .7, Math.max(.8, w * .06), 'rgba(16,12,4,.55)'); }
  g.restore(); P(); g.strokeStyle = CRB.ink; g.lineWidth = Math.max(1.4, ws[0] * .08); g.stroke();
  for (let j = 1; j < J.length - 1; j++) { const k = Math.round(j / (J.length - 1) * (n - 1)), [nx, ny] = N_(k), w = Wf(D[k] / len) / 2; line([[C_[k][0] + nx * w, C_[k][1] + ny * w], [C_[k][0] - nx * w, C_[k][1] - ny * w]], Math.max(1.2, ws[0] * .06), 'rgba(12,10,4,.75)'); } }
function crabLeg(base, side, ang, s, ph, o = {}) { const lift = Math.max(0, Math.sin(ph)) * .35, sw = Math.cos(ph) * .28;
  const a0 = ang + side * sw, L = [s * .3, s * .2, s * .21]; const P0 = base;
  const j1 = [P0[0] + side * Math.cos(a0) * L[0], P0[1] + Math.sin(a0) * L[0]]; const a1 = a0 + side * (.75 + lift);
  const j2 = [j1[0] + side * Math.cos(a1) * L[1], j1[1] + Math.sin(a1) * L[1]]; const a2 = a1 + side * (.45 + lift * .6);
  const j3 = [j2[0] + side * Math.cos(a2) * L[2], j2[1] + Math.sin(a2) * L[2]];
  tubeLimb([P0, j1, j2, j3], [s * .14, s * .12, s * .095, s * .02], { hair: side * (ang > .2 ? 1 : -1), far: o.far });
  circ(j3[0], j3[1], Math.max(1.5, s * .012), CRB.tip); }
function claw(base, side, s, open, reach = 0, o = {}) { const a0 = -Math.PI / 2 - side * (.55 - reach * .45), L1 = s * .22, L2 = s * .12;
  const j1 = [base[0] + side * s * .16, base[1] - s * .08 - reach * s * .2]; const j2 = [j1[0] - side * s * .06 + side * reach * s * .02, j1[1] - L2 - reach * s * .25];
  tubeLimb([base, j1, j2], [s * .15, s * .13, s * .16], { hair: -side * .6 });
  const pa = Math.atan2(j2[1] - j1[1], j2[0] - j1[0]); g.save(); g.translate(j2[0], j2[1]); g.rotate(pa); const pw = s * .19, pl = s * .2;
  g.beginPath(); g.moveTo(-pw * .2, -pw * .45); g.bezierCurveTo(pl * .3, -pw * .75, pl * .85, -pw * .6, pl, -pw * .2); g.quadraticCurveTo(pl * 1.35, -pw * .1, pl * 1.55, pw * .12); g.quadraticCurveTo(pl * 1.25, pw * .1, pl, pw * .25); g.bezierCurveTo(pl * .8, pw * .6, pl * .2, pw * .65, -pw * .2, pw * .45); g.closePath();
  g.fillStyle = lg(0, -pw * .6, 0, pw * .6, [CRB.hi, CRB.mid, CRB.lo]); g.fill(); g.save(); g.clip(); g.fillStyle = lg(pl * .9, 0, pl * 1.55, 0, ['rgba(80,30,50,0)', 'rgba(80,30,50,.9)']); g.fillRect(0, -pw, pl * 1.6, pw * 2); g.restore(); g.strokeStyle = CRB.ink; g.lineWidth = Math.max(1.5, s * .012); g.stroke(); g.save(); g.clip(); for (let k = 0; k < 14; k++) circ(hash(k * 3.3) * pl * 1.1, (hash(k * 5.1) - .5) * pw, Math.max(1, s * .008), 'rgba(20,18,6,.5)'); g.restore();
  // the moving finger (dactyl)
  g.save(); g.translate(pl * .95, -pw * .28); g.rotate(-open * .6); g.beginPath(); g.moveTo(0, -pw * .12); g.quadraticCurveTo(pl * .35, -pw * .32, pl * .58, pw * .06); g.quadraticCurveTo(pl * .3, -pw * .02, 0, pw * .1); g.closePath(); g.fillStyle = lg(0, 0, pl * .58, 0, [CRB.mid, CRB.tip]); g.fill(); g.strokeStyle = CRB.ink; g.lineWidth = Math.max(1.2, s * .01); g.stroke(); for (let k = 0; k < 4; k++) circ(pl * (.1 + k * .09), pw * .04, Math.max(.8, s * .006), '#e8e0c0'); g.restore();
  g.save(); g.globalCompositeOperation = 'screen'; ell(pl * .4, -pw * .25, pl * .3, pw * .1, 0); g.fillStyle = 'rgba(255,250,220,.5)'; g.fill(); g.restore(); g.restore(); }
function talangka(x, y, s, o = {}) { const t = o.t || 0, ph = o.walk || 0, open = o.claw === undefined ? .3 + .2 * Math.sin(t * 2) : o.claw, wet = o.wet === undefined ? 1 : o.wet;
  g.save(); g.translate(x, y); g.rotate(o.rot || 0); if (o.flipY) g.scale(1, -1);
  if (o.shadow !== false) { g.save(); g.translate(s * .08, s * .1); g.fillStyle = 'rgba(0,0,0,.35)'; ell(0, 0, s * .75, s * .55); g.fill(); g.restore(); }
  // walking legs, far pair first per side; tetrapod gait: alternate legs out of phase
  for (const side of [-1, 1]) for (let i = 3; i >= 0; i--) { const by = -s * .02 + i * s * .1, base = [side * s * .38, by], ang = -.35 + i * .32; crabLeg(base, side, ang, s * (1 - i * .04), ph + i * Math.PI / 2 + (side > 0 ? Math.PI : 0) + (o.legOff || 0), { wet, far: i === 3 }); }
  // carapace: squarish, front margin with eye notches, three teeth along each front corner, an H-groove, granules
  const W2 = s * .5, H2 = s * .42; const P = () => { g.beginPath(); g.moveTo(-W2 * .55, -H2); g.lineTo(-W2 * .2, -H2 * 1.04); g.quadraticCurveTo(0, -H2 * .95, W2 * .2, -H2 * 1.04); g.lineTo(W2 * .55, -H2);
    for (let k = 0; k < 3; k++) { g.lineTo(W2 * (.75 + k * .09), -H2 * (.92 - k * .2)); g.lineTo(W2 * (.72 + k * .1), -H2 * (.82 - k * .2)); } g.quadraticCurveTo(W2 * 1.02, H2 * .2, W2 * .8, H2 * .8); g.quadraticCurveTo(0, H2 * 1.1, -W2 * .8, H2 * .8); g.quadraticCurveTo(-W2 * 1.02, H2 * .2, -W2, -H2 * .32);
    for (let k = 2; k >= 0; k--) { g.lineTo(-W2 * (.72 + k * .1), -H2 * (.82 - k * .2)); g.lineTo(-W2 * (.75 + k * .09), -H2 * (.92 - k * .2)); } g.closePath(); };
  P(); g.fillStyle = rg(-W2 * .25, -H2 * .4, s * .05, s * .7, [CRB.hi, CRB.mid, CRB.lo]); g.fill();
  g.save(); P(); g.clip();
  for (let i = 0; i < 26; i++) { ell((hash(i * 3.7) - .5) * W2 * 1.8, (hash(i * 5.3) - .5) * H2 * 1.8, s * (.03 + .05 * hash(i)), s * (.02 + .04 * hash(i * 2))); g.fillStyle = `rgba(${hash(i) > .5 ? '30,26,10' : '160,150,90'},.45)`; g.fill(); }
  for (let i = 0; i < 260; i++) circ((hash(i * 1.3) - .5) * W2 * 2, (hash(i * 2.9) - .5) * H2 * 2, Math.max(.8, s * (.004 + .006 * hash(i))), 'rgba(16,14,4,.55)');
  g.strokeStyle = 'rgba(20,18,6,.7)'; g.lineWidth = Math.max(1.5, s * .008); g.lineCap = 'round'; g.beginPath(); g.moveTo(-W2 * .25, -H2 * .55); g.quadraticCurveTo(-W2 * .15, -H2 * .1, -W2 * .2, H2 * .35); g.moveTo(W2 * .25, -H2 * .55); g.quadraticCurveTo(W2 * .15, -H2 * .1, W2 * .2, H2 * .35); g.moveTo(-W2 * .17, -H2 * .05); g.lineTo(W2 * .17, -H2 * .05); g.moveTo(-W2 * .6, H2 * .1); g.quadraticCurveTo(-W2 * .45, H2 * .4, -W2 * .55, H2 * .7); g.moveTo(W2 * .6, H2 * .1); g.quadraticCurveTo(W2 * .45, H2 * .4, W2 * .55, H2 * .7); g.stroke();
  hatch(-W2, H2 * .2, W2, H2 * 1.1, Math.max(3, s * .02), .5, 'rgba(10,8,2,.3)', Math.max(1, s * .004));
  g.globalCompositeOperation = 'screen'; ell(-W2 * .3, -H2 * .5, W2 * .35, H2 * .16, -.2); g.fillStyle = `rgba(255,250,225,${.35 * wet})`; g.fill(); ell(W2 * .35, -H2 * .35, W2 * .12, H2 * .06, .3); g.fillStyle = `rgba(255,250,225,${.5 * wet})`; g.fill(); for (let i = 0; i < 4; i++) circ((hash(i * 9.1) - .5) * W2 * 1.2, (hash(i * 4.4) - .7) * H2, s * (.005 + .006 * hash(i)), `rgba(255,255,240,${.6 * wet})`);
  g.restore(); P(); g.strokeStyle = CRB.ink; g.lineWidth = Math.max(2, s * .016); g.lineJoin = 'round'; g.stroke();
  // eyes on stalks in the front notches
  for (const side of [-1, 1]) { const ex = side * W2 * .5, ey = -H2 * .98 - (o.eyesUp === undefined ? s * .02 : o.eyesUp * s * .05); line([[side * W2 * .3, -H2 * .9], [ex, ey]], Math.max(3, s * .045), CRB.ink); line([[side * W2 * .3, -H2 * .9], [ex, ey]], Math.max(2, s * .03), CRB.mid); circ(ex, ey, s * .034, rg(ex - s * .01, ey - s * .01, 0, s * .036, ['#3a3226', '#0a0806'])); circ(ex, ey, s * .034, CRB.ink, Math.max(1, s * .007)); circ(ex - s * .01, ey - s * .012, s * .009, 'rgba(255,255,240,.85)'); circ(ex + s * .012, ey + s * .01, s * .005, 'rgba(255,255,240,.4)'); }
  // claws in front
  claw([-W2 * .78, -H2 * .62], -1, s, open, o.reachL || 0, { wet }); claw([W2 * .78, -H2 * .62], 1, s, open * (o.clawR === undefined ? 1 : o.clawR), o.reachR || 0, { wet });
  if (o.bubbles) for (let i = 0; i < 5; i++) { const p = (t * .8 + i / 5) % 1; circ((hash(i) - .5) * s * .2, -H2 * 1.1 - p * s * .2, s * (.012 + .012 * hash(i * 3)) * (1 + p), `rgba(240,250,255,${.8 * (1 - p)})`, Math.max(1, s * .005)); }
  g.restore(); }
// sprites for the crowd at the bottom of the bucket
const CSPR = {};
function crabSpr(x, y, s, o = {}) { const f = Math.floor(((((o.ph || 0) / TAU) % 1) + 1) % 1 * 6), key = 'c' + f + (o.up ? 'u' : ''); if (!CSPR[key]) { const S_ = 220, c = mk(S_ * 2.6, S_ * 2.6); paint(c, () => talangka(S_ * 1.3, S_ * 1.3, S_, { walk: f / 6 * TAU, claw: .4, t: f, shadow: false, eyesUp: o.up ? 1 : .6 })); c.S = S_; CSPR[key] = c; }
  const c = CSPR[key], k = s / c.S; g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(k, k); g.drawImage(c, -c.width / 2, -c.height / 2); g.restore(); }

// a fist closed around a round handle, seen from the side; dir 1 = knuckles to the right
function fist(x, y, u, rot = 0, o = {}) { g.save(); g.translate(x, y); g.rotate(rot); if (o.flip) g.scale(-1, 1);
  if (o.sleeve !== false) sleeve(-u * 2.6, u * .25, -u * .35, u * .1, u * .64);
  const P = () => { g.beginPath(); g.moveTo(-u * .42, -u * .2); g.bezierCurveTo(-u * .1, -u * .34, u * .2, -u * .3, u * .32, -u * .16); g.bezierCurveTo(u * .42, 0, u * .4, u * .22, u * .24, u * .3); g.bezierCurveTo(0, u * .38, -u * .3, u * .36, -u * .44, u * .26); g.closePath(); };
  P(); g.fillStyle = lg(0, -u * .34, 0, u * .38, [SKH.hi, SKH.mid, SKH.lo]); g.fill(); g.strokeStyle = SKH.ink; g.lineWidth = 4; g.stroke();
  g.save(); P(); g.clip(); hatch(-u * .5, u * .1, u * .45, u * .4, Math.max(5, u * .03), .5, 'rgba(90,50,34,.35)', 2); g.strokeStyle = 'rgba(90,110,130,.22)'; g.lineWidth = u * .02; g.beginPath(); g.moveTo(-u * .38, -u * .1); g.quadraticCurveTo(-u * .1, -u * .18, u * .12, -u * .2); g.stroke(); g.restore();
  // four curled fingers wrapping the handle, knuckles proud
  for (let i = 0; i < 4; i++) { const fx = u * (.22 - i * .02), fy = -u * .2 + i * u * .14; finger([fx, fy], -.15, [u * .2, u * .14, u * .11], [0, 1.45, 1.35], u * .14, { lx: -1, knuckle: 1 }); circ(fx + u * .02, fy, u * .045, 'rgba(255,236,214,.5)'); }
  finger([-u * .1, -u * .26], -.25, [u * .2, u * .16], [0, .55], u * .15, { nail: 1, lx: -1 });
  g.restore(); }
