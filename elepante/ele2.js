
// ================= the elephant, redrawn from a Sumatran elephant profile (Wikimedia Commons) =================
// one continuous silhouette, facing +x. Unit H = shoulder height; ground at y = 0, up is negative.
function catmull(pts, closed = true) { const n = pts.length, P = i => pts[(i + n) % n]; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 0; i < (closed ? n : n - 1); i++) { const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2); if (!closed && i === 0) { g.bezierCurveTo(p1[0] + (p2[0] - p1[0]) / 3, p1[1] + (p2[1] - p1[1]) / 3, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]); continue; }
    g.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]); } if (closed) g.closePath(); }
const EL = { hi: '#9a948c', mid: '#6e6862', lo: '#46423e', dk: '#2a2724', far: '#3c3834', pink: '#c69a8e', ink: '#0e0c0a' };
// the near body: rump, back, neck, the twin-domed head, chest, near front leg, belly, near hind leg
const EBODY = [[-.63, -.74], [-.55, -.92], [-.3, -1.0], [-.05, -1.0], [.2, -.97], [.34, -.9], [.42, -1.0], [.5, -1.06], [.56, -1.03], [.62, -1.06], [.71, -1.0], [.76, -.86], [.77, -.72], [.73, -.6], [.64, -.56], [.56, -.52], [.5, -.42], [.49, -.2], [.5, -.03], [.47, 0], [.33, 0], [.31, -.04], [.32, -.22], [.3, -.36], [.18, -.36], [.0, -.31], [-.18, -.33], [-.28, -.38], [-.3, -.22], [-.28, -.04], [-.31, 0], [-.47, 0], [-.5, -.04], [-.5, -.22], [-.55, -.4], [-.62, -.56]];
const EFAR = { front: [[.36, -.4], [.38, -.2], [.39, -.03], [.37, 0], [.26, 0], [.25, -.04], [.26, -.22], [.24, -.4]], hind: [[-.36, -.42], [-.37, -.22], [-.36, -.03], [-.38, 0], [-.52, 0], [-.54, -.04], [-.54, -.24], [-.5, -.42]] };
function elephant(x, y, s, o = {}) { const t = o.t || 0, baby = o.baby ? 1 : 0, pull = o.pull || 0, droop = o.droop || 0, H = s / 1.4, br = Math.sin(t * 1.6) * .004;
  // babies: big head, short trunk, short legs, a fuzz of hair
  const morph = ([px, py]) => { let X = px, Y = py; if (baby) { if (px > .34 && py < -.45) { X = .34 + (px - .34) * 1.25; Y = -.9 + (py + .9) * 1.25 + .06; } Y = py > -.4 ? Y * .82 : Y + .072; } if (py < -.85 && px < .34) Y += br; return [X * H, Y * H]; };
  const B = EBODY.map(morph), FF = EFAR.front.map(morph), FH = EFAR.hind.map(morph);
  g.save(); g.translate(x, y); g.scale(o.dir || 1, 1); cshadow(0, 0, H * .78, H * .06, .55); g.rotate(-pull * .05);
  // far legs, darker, behind
  for (const L of [FH, FF]) { catmull(L, true); g.fillStyle = lg(0, -.45 * H, 0, 0, [EL.far, '#2a2622']); g.fill(); g.strokeStyle = EL.ink; g.lineWidth = Math.max(2, H * .008); g.stroke(); g.save(); catmull(L, true); g.clip(); for (let k = 0; k < 9; k++) { const yy = -.05 * H - k * .045 * H; curve([L[0][0] - H * .2, yy], [L[0][0] - H * .06, yy + H * .012], [L[0][0] + H * .1, yy], Math.max(1, H * .003), 'rgba(10,8,6,.5)'); } g.restore(); ell((L[3][0] + L[4][0]) / 2, -H * .012, H * .07, H * .016); g.fillStyle = '#5a544c'; g.fill(); }
  // tail: from the rump, hanging, with a tuft
  const tw = Math.sin(t * 1.8) * .03; curve([-.6 * H, -.7 * H], [-.7 * H, -.5 * H], [(-.66 + tw) * H, -.3 * H], Math.max(4, H * .022), EL.ink); curve([-.6 * H, -.7 * H], [-.7 * H, -.5 * H], [(-.66 + tw) * H, -.3 * H], Math.max(2, H * .014), EL.mid); g.save(); g.translate((-.66 + tw) * H, -.3 * H); for (let k = 0; k < 9; k++) line([[0, 0], [(k - 4) * H * .005, H * .06]], Math.max(1, H * .005), EL.dk); g.restore();
  { const nk = morph([.4, -.78]), hr = -pull * .18 + droop * .14 + Math.sin(t * 1.2) * .015; g.save(); g.translate(nk[0], nk[1]); g.rotate(hr); g.translate(-nk[0], -nk[1]);
  // trunk: thick at the root, ringed, hanging nearly to the ground, curling when it strains
  const tl = baby ? .72 : 1, tb = morph([.66, -.7]); const tp = [[tb[0], tb[1]], [tb[0] + H * .05, tb[1] + H * .2 * tl], [tb[0] + H * .03 + Math.sin(t * 1.1) * H * .02, tb[1] + H * .4 * tl - pull * H * .1], [tb[0] + H * .05 + pull * H * .12, tb[1] + H * .56 * tl - pull * H * .26], [tb[0] + H * .1 + pull * H * .2, tb[1] + H * .6 * tl - pull * H * .38]];
  const TR = eleTrunk(tp, [H * .16, H * .12, H * .085, H * .06, H * .05]);
  g.restore(); }
  // body
  catmull(B, true); g.fillStyle = lg(0, -1.06 * H, 0, 0, [EL.hi, EL.mid, EL.lo, EL.dk]); g.fill();
  g.save(); catmull(B, true); g.clip();
  // form shading: the round of the barrel, the shoulder mass, the thigh; shadow under the belly
  g.fillStyle = rg(-.1 * H, -.75 * H, .1 * H, .7 * H, ['rgba(255,245,230,.16)', 'rgba(0,0,0,0)']); g.fillRect(-H, -1.2 * H, 2 * H, 1.3 * H);
  g.fillStyle = rg(.36 * H, -.62 * H, .02 * H, .26 * H, ['rgba(255,245,230,.12)', 'rgba(0,0,0,0)']); g.fillRect(-H, -1.2 * H, 2 * H, 1.3 * H); g.fillStyle = rg(-.42 * H, -.6 * H, .02 * H, .24 * H, ['rgba(255,245,230,.12)', 'rgba(0,0,0,0)']); g.fillRect(-H, -1.2 * H, 2 * H, 1.3 * H);
  g.fillStyle = lg(0, -.5 * H, 0, -.3 * H, ['rgba(0,0,0,0)', 'rgba(0,0,0,.28)']); g.fillRect(-.3 * H, -.5 * H, .62 * H, .25 * H);
  // skin: two crossing hatch fields, deep folds at the shoulder, the elbow, behind the thigh, rings on the legs
  hatch(-H, -1.1 * H, H, 0, Math.max(3, H * .009), .55, 'rgba(20,18,14,.13)', Math.max(1, H * .0018)); hatch(-H, -1.1 * H, H, 0, Math.max(3, H * .011), -.6, 'rgba(20,18,14,.1)', Math.max(1, H * .0018));
  g.lineCap = 'round'; const fold = (pts, a = .5) => { g.beginPath(); g.moveTo(pts[0][0] * H, pts[0][1] * H); g.quadraticCurveTo(pts[1][0] * H, pts[1][1] * H, pts[2][0] * H, pts[2][1] * H); g.strokeStyle = `rgba(16,14,10,${a})`; g.lineWidth = Math.max(1.5, H * .005); g.stroke(); g.strokeStyle = 'rgba(255,245,230,.12)'; g.lineWidth = Math.max(1, H * .002); g.save(); g.translate(H * .004, H * .004); g.stroke(); g.restore(); };
  fold([[.3, -.88], [.24, -.66], [.3, -.42]]); fold([[.26, -.84], [.2, -.66], [.24, -.48]], .35); fold([[-.26, -.9], [-.34, -.66], [-.28, -.42]]); fold([[-.22, -.86], [-.3, -.66], [-.24, -.48]], .3);
  for (let k = 0; k < 7; k++) { fold([[.31, -.36 + k * .045], [.4, -.35 + k * .045 + .012], [.49, -.36 + k * .045]], .4); fold([[-.49, -.36 + k * .048], [-.4, -.35 + k * .048 + .012], [-.29, -.36 + k * .048]], .4); }
  for (let i = 0; i < 46; i++) { const cx = -.55 + hash(i * 3.3) * 1.0, cy = -.95 + hash(i * 5.1) * .58; fold([[cx, cy], [cx + .03, cy + (hash(i) - .5) * .02], [cx + .06 + .04 * hash(i * 7), cy + (hash(i * 9) - .5) * .02]], .28); }
  for (let i = 0; i < 900; i++) circ((-.62 + hash(i * 1.7) * 1.4) * H, (-1.06 + hash(i * 2.3) * 1.06) * H, Math.max(.6, H * .0016), 'rgba(16,14,10,.3)');
  // the face: pink depigmented freckles on the brow and down the trunk base
  for (let i = 0; i < 40; i++) { const fx = (.6 + hash(i * 4.1) * .16) * H, fy = (-.8 + hash(i * 6.3) * .22) * H; circ(fx, fy, H * (.004 + .008 * hash(i)), `rgba(198,154,142,${.35 + .4 * hash(i * 2)})`); }
  // moonlight rim along the back
  g.globalCompositeOperation = 'screen'; catmull(B.map(([px, py]) => [px, py + H * .012]), true); g.lineWidth = H * .02; g.strokeStyle = 'rgba(190,205,255,.18)'; g.stroke(); g.globalCompositeOperation = 'source-over';
  if (o.dust) { g.fillStyle = `rgba(150,110,70,${o.dust})`; g.fillRect(-H, -1.2 * H, 2 * H, 1.3 * H); } g.restore();
  catmull(B, true); g.strokeStyle = EL.ink; g.lineWidth = Math.max(2.5, H * .009); g.lineJoin = 'round'; g.stroke();
  // toenails on the near feet
  for (const fx of [.4, -.39]) for (let k = -1; k <= 1; k++) { ell((fx + k * .035) * H + .02 * H, -.012 * H, .018 * H, .013 * H); fs('#d8ccb0', Math.max(1, H * .003), EL.ink); }
  if (baby) { g.strokeStyle = 'rgba(40,34,26,.75)'; g.lineWidth = Math.max(1, H * .004); g.beginPath(); for (let i = 0; i < 90; i++) { const u = i / 90, p = B[Math.floor(u * 11)]; const px = p[0] + (hash(i) - .5) * H * .02, py = p[1]; g.moveTo(px, py); g.lineTo(px + (hash(i * 3) - .5) * H * .03, py - H * (.02 + .03 * hash(i))); } g.stroke(); }
  // head pieces pivot at the neck so it can droop or strain
  const nk = morph([.4, -.78]), hr = -pull * .18 + droop * .14 + Math.sin(t * 1.2) * .015; g.save(); g.translate(nk[0], nk[1]); g.rotate(hr); g.translate(-nk[0], -nk[1]);
  // the ear: a fan behind the eye, top edge folded forward, pink-spotted
  const ea = morph([.5, -.97]), es = H * (baby ? .25 : .21), ef = .04 * Math.sin(t * 2.5) + pull * .12; g.save(); g.translate(ea[0], ea[1]); g.rotate(-ef);
  const EAR = [[0, 0], [-.14, -.02], [-.27, .08], [-.31, .3], [-.26, .52], [-.14, .66], [-.02, .62], [.04, .4], [.04, .14]].map(([a, b]) => [a * es / .3, b * es / .3 * .9]);
  catmull(EAR, true); g.fillStyle = lg(-es, 0, es * .2, 0, [EL.lo, EL.mid, EL.hi]); g.fill(); g.save(); catmull(EAR, true); g.clip(); for (let k = 0; k < 10; k++) curve([es * .04, es * (.1 + k * .07)], [-es * .4, es * (.12 + k * .075)], [-es * .9, es * (.18 + k * .07)], Math.max(1, H * .003), 'rgba(16,14,10,.3)'); for (let i = 0; i < 14; i++) circ(-es * (.1 + hash(i) * .6), es * (.2 + hash(i * 3) * .5), es * (.015 + .025 * hash(i * 5)), `rgba(198,154,142,${.35 + .35 * hash(i)})`); g.fillStyle = 'rgba(20,18,14,.35)'; g.beginPath(); g.moveTo(-es * .6, es * .06); g.quadraticCurveTo(-es * .3, -es * .02, 0, es * .02); g.lineTo(0, es * .14); g.quadraticCurveTo(-es * .3, es * .1, -es * .6, es * .2); g.fill(); g.restore();
  catmull(EAR, true); g.strokeStyle = EL.ink; g.lineWidth = Math.max(2, H * .007); g.stroke(); g.restore();
  // the eye: small, wet, under a heavy brow, lashes; a tear if asked
  const ep = morph([.665, -.85]), er = H * (baby ? .03 : .024), op = o.eye === undefined ? 1 - droop * .45 : o.eye; ell(ep[0], ep[1], er * 2.1, er * 1.6); g.fillStyle = 'rgba(30,26,22,.55)'; g.fill(); curve([ep[0] - er * 2.2, ep[1] - er * 1.3], [ep[0], ep[1] - er * (2.4 - droop)], [ep[0] + er * 2.1, ep[1] - er * .9], Math.max(2, H * .006), EL.ink);
  g.save(); ell(ep[0], ep[1], er, er * Math.max(.12, op * .78)); g.clip(); circ(ep[0], ep[1], er, rg(ep[0] - er * .3, ep[1] - er * .3, 0, er, ['#7a5430', '#2e1a0a', '#080402'])); circ(ep[0] - er * .35, ep[1] - er * .3, er * .28, 'rgba(255,250,235,.9)'); g.restore();
  ell(ep[0], ep[1], er, er * Math.max(.12, op * .78)); g.strokeStyle = EL.ink; g.lineWidth = Math.max(1.5, H * .004); g.stroke(); for (let k = 0; k < 7; k++) { const a = Math.PI + .25 + k * .38; line([[ep[0] + Math.cos(a) * er * .95, ep[1] + Math.sin(a) * er * .72 * op], [ep[0] + Math.cos(a) * er * 1.8, ep[1] + Math.sin(a) * er * 1.4 - er * .25]], Math.max(1, H * .0026), EL.ink); }
  for (let k = 0; k < 3; k++) curve([ep[0] - er * 3, ep[1] + er * (1.5 + k)], [ep[0], ep[1] + er * (2 + k)], [ep[0] + er * 2.5, ep[1] + er * (1.4 + k)], Math.max(1, H * .003), 'rgba(16,14,10,.35)');
  if (o.tear) { const p = (t * .6) % 1; g.beginPath(); g.moveTo(ep[0] + er * .5, ep[1] + er * .6 + p * H * .12); g.quadraticCurveTo(ep[0] + er * .9, ep[1] + er * 1.1 + p * H * .12, ep[0] + er * .5, ep[1] + er * 1.4 + p * H * .12); g.quadraticCurveTo(ep[0] + er * .1, ep[1] + er * 1.1 + p * H * .12, ep[0] + er * .5, ep[1] + er * .6 + p * H * .12); g.fillStyle = `rgba(200,230,255,${.85 * (1 - p)})`; g.fill(); }
  // mouth and lower lip under the trunk root
  const mp = morph([.64, -.56]); curve([mp[0] - H * .05, mp[1] + H * .01], [mp[0], mp[1] + H * .04], [mp[0] + H * .05, mp[1]], Math.max(2, H * .006), EL.ink);
  g.restore(); g.restore();
  const ank = morph([-.39, -.06]); return { ankle: [x + (o.dir || 1) * ank[0], y + ank[1]] }; }
// the trunk: one smooth tapered form, rings across it, a finger at the tip
function eleTrunk(J, ws) { const C_ = chaikin(J, 4), n = C_.length, D = [0]; for (let i = 1; i < n; i++) D.push(D[i - 1] + Math.hypot(C_[i][0] - C_[i - 1][0], C_[i][1] - C_[i - 1][1])); const len = D[n - 1] || 1;
  const Wf = u => { const k = u * (ws.length - 1), i = Math.min(ws.length - 2, Math.floor(k)), f = k - i; return lerp(ws[i], ws[i + 1], f * f * (3 - 2 * f)); };
  const N_ = i => { const a = C_[Math.max(0, i - 1)], b = C_[Math.min(n - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]; };
  const Lf = [], Rt = []; for (let i = 0; i < n; i++) { const [nx, ny] = N_(i), w = Wf(D[i] / len) / 2; Lf.push([C_[i][0] + nx * w, C_[i][1] + ny * w]); Rt.unshift([C_[i][0] - nx * w, C_[i][1] - ny * w]); }
  const tip = C_[n - 1], [tnx, tny] = N_(n - 1), tw = Wf(1) / 2, ta = Math.atan2(tny, tnx); const P = () => { g.beginPath(); Lf.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.arc(tip[0], tip[1], tw, ta, ta - Math.PI, true); Rt.forEach(q => g.lineTo(q[0], q[1])); g.closePath(); };
  P(); g.fillStyle = EL.mid; g.fill(); g.save(); P(); g.clip(); g.lineCap = 'round'; const W0 = ws[0];
  const off = (k, col, lw) => { g.beginPath(); for (let i = 0; i < n; i++) { const [nx, ny] = N_(i), w = Wf(D[i] / len) * k; i ? g.lineTo(C_[i][0] + nx * w, C_[i][1] + ny * w) : g.moveTo(C_[i][0] + nx * w, C_[i][1] + ny * w); } g.strokeStyle = col; g.lineWidth = lw; g.stroke(); };
  off(.38, EL.dk, W0 * .4); off(-.3, EL.hi, W0 * .3);
  for (let i = 1; i < n - 1; i++) { if (i % 2) continue; const [nx, ny] = N_(i), w = Wf(D[i] / len) / 2; g.beginPath(); g.moveTo(C_[i][0] + nx * w, C_[i][1] + ny * w); g.quadraticCurveTo(C_[i][0] + (C_[i + 1][1] - C_[i][1]) * 0, C_[i][1] + w * .25, C_[i][0] - nx * w, C_[i][1] - ny * w); g.strokeStyle = 'rgba(16,14,10,.5)'; g.lineWidth = Math.max(1, W0 * .02); g.stroke(); }
  for (let i = 0; i < 30; i++) { const k = Math.floor(hash(i * 3.3) * n * .45), [nx, ny] = N_(k), w = Wf(D[k] / len); circ(C_[k][0] + nx * (hash(i * 5) - .5) * w * .7, C_[k][1] + ny * (hash(i * 5) - .5) * w * .7, w * (.03 + .05 * hash(i)), 'rgba(198,154,142,.55)'); }
  g.restore(); P(); g.strokeStyle = EL.ink; g.lineWidth = Math.max(2, W0 * .05); g.stroke(); return C_; }
