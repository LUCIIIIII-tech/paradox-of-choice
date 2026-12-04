// ================= sunod, part 2: the two walkers. Backlit silhouettes (no faces), a warm rim where the lamp catches the edge,
// fabric folds as faint strokes inside, and a long shadow thrown across the wet road. Units: metres, origin at the feet, y up = negative. =================
const FIG = mk(900, 1500), FG = FIG.getContext('2d'), RIM = mk(900, 1500), RMG = RIM.getContext('2d');
// one smooth limb as a tapered capsule through 3 points
function capsule(c, P, w0, w1) { const n = P.length, L_ = [], R_ = []; for (let i = 0; i < n; i++) { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d, w = lerp(w0, w1, i / (n - 1)) / 2; L_.push([P[i][0] + nx * w, P[i][1] + ny * w]); R_.unshift([P[i][0] - nx * w, P[i][1] - ny * w]); }
  c.beginPath(); c.moveTo(...L_[0]); for (let i = 1; i < n; i++) c.lineTo(...L_[i]); c.arc(P[n - 1][0], P[n - 1][1], w1 / 2, 0, TAU); c.lineTo(...R_[0]); for (let i = 1; i < n; i++) c.lineTo(...R_[i]); c.arc(P[0][0], P[0][1], w0 / 2, 0, TAU); c.fill(); }
// the walker's pose: front view (toward camera) or back view; ph = walk phase, st = 0 standing .. 1 striding
function walkPose(ph, st, h) { const sw = Math.sin(ph) * st, k = h / 1.62, bob = -.022 * Math.abs(Math.cos(ph)) * st * k;
  const hip = [0, -.9 * k + bob], legs = [-1, 1].map(sd => { const f = sd * sw, lift = Math.max(0, -f) * .09 * k; return { hip: [sd * .085 * k, hip[1]], knee: [sd * .09 * k, (-.48 + lift * .6) * k + bob * .5], foot: [sd * .095 * k, -lift + f * .035 * k], fwd: f }; });
  const arms = [-1, 1].map(sd => { const f = -sd * sw; return { sh: [sd * .19 * k, -1.31 * k + bob], el: [sd * .215 * k, (-1.07 + f * .02) * k + bob], hand: [sd * (.22 + .02 * f) * k, (-.84 + f * .05) * k + bob], fwd: f }; });
  return { k, bob, hip, legs, arms }; }
// closed smooth outline: chaikin on a closed ring
function ring(c, P, n = 3) { let Q = P.concat([P[0]]); for (let k = 0; k < n; k++) { const R = []; for (let i = 0; i < Q.length - 1; i++) { R.push([Q[i][0] * .75 + Q[i + 1][0] * .25, Q[i][1] * .75 + Q[i + 1][1] * .25], [Q[i][0] * .25 + Q[i + 1][0] * .75, Q[i][1] * .25 + Q[i + 1][1] * .75]); } R.push(R[0]); Q = R; }
  c.beginPath(); Q.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fill(); }
// a leg contour (one side), from crotch down the inside, round the shoe, up the outside to the hip. sd = -1 left, 1 right
function legRing(sd, P, l, W) { const k = P.k, b = P.bob, f = l.fwd, lift = Math.max(0, -f), dy = (y, w) => y * k + b * (1 - w) + (f * .035 - lift * .07) * k * w, dx = (x, w) => sd * x * k + sd * lift * .01 * k * w;
  const toe = .1 + .02 * f;
  return [[dx(.005, 0), dy(-.745, 0)], [dx(W.in1, .3), dy(-.6, .3)], [dx(W.knI, .55), dy(-.46, .55)], [dx(W.knI - .005, .7), dy(-.3, .7)], [dx(.04, .92), dy(-.085, .92)], [dx(.03, 1), dy(-.03, 1)],
    [dx(.03, 1), dy(.005, 1)], [dx(toe, 1), dy(.01 + .01 * f, 1)], [dx(toe + .02, 1), dy(-.035, 1)], [dx(.085, .95), dy(-.07, .95)], [dx(W.calf, .75), dy(-.27, .75)], [dx(W.knO, .55), dy(-.46, .55)], [dx(W.th, .25), dy(-.68, .25)], [dx(W.hip, .05), dy(-.84, .05)]]; }
function armRing(sd, P, a, W) { const k = P.k, b = P.bob, f = a.fwd, sx = sd * W.sh, sy = -1.31, rot = -sd * .05 + f * .0, swing = f;
  const R = (x, y, w) => { const yy = sy + (y - sy) * (1 - .12 * Math.abs(swing) * w) - swing * .045 * w; return [sd * x * k, yy * k + b]; };
  return [R(W.sh - .02, -1.345, 0), R(W.sh + .035, -1.29, .1), R(W.sh + .04, -1.16, .4), R(W.sh + .045, -1.06, .6), R(W.sh + .04, -.94, .85), R(W.sh + .045, -.86, 1), R(W.sh + .02, -.8, 1.05), R(W.sh - .02, -.81, 1.05), R(W.sh - .025, -.88, 1), R(W.sh - .02, -.98, .8), R(W.sh - .025, -1.08, .6), R(W.sh - .04, -1.2, .3)]; }
// woman: jeans, a fitted shirt, a low ponytail, a tote bag on the right shoulder
const WWO = { in1: .03, knI: .035, calf: .1, knO: .105, th: .155, hip: .17, sh: .205 };
function womanParts(c, P, o = {}) { const k = P.k, b = P.bob;
  for (const sd of [-1, 1]) ring(c, legRing(sd, P, P.legs[sd < 0 ? 0 : 1], WWO), 3);
  const T = (x, y) => [x * k, y * k + b]; ring(c, [T(0, -1.37), T(.06, -1.365), T(.14, -1.35), T(.19, -1.315), T(.175, -1.22), T(.165, -1.13), T(.128, -1.02), T(.15, -.93), T(.175, -.84), T(.15, -.76), T(0, -.745), T(-.15, -.76), T(-.175, -.84), T(-.15, -.93), T(-.128, -1.02), T(-.165, -1.13), T(-.175, -1.22), T(-.19, -1.315), T(-.14, -1.35), T(-.06, -1.365)], 3);
  for (const sd of [-1, 1]) { const ao = o.armOverride && o.armOverride[sd < 0 ? 0 : 1]; if (ao) { ring(c, ao, 2); continue; } ring(c, armRing(sd, P, P.arms[sd < 0 ? 0 : 1], WWO), 3); }
  ring(c, [T(-.034, -1.33), T(.034, -1.33), T(.036, -1.42), T(-.036, -1.42)], 1);
  ring(c, [T(0, -1.632), T(.06, -1.618), T(.092, -1.57), T(.09, -1.5), T(.07, -1.44), T(.03, -1.405), T(0, -1.4), T(-.03, -1.405), T(-.07, -1.44), T(-.09, -1.5), T(-.092, -1.57), T(-.06, -1.618)], 3);   // head + hair
  const pt = Math.sin((o.t || 0) * 4.6) * .015; ring(c, [T(.06, -1.52), T(.1 + pt, -1.47), T(.105 + pt * 2, -1.38), T(.085 + pt * 2.4, -1.3), T(.07 + pt, -1.39), T(.05, -1.47)], 3);                     // ponytail
  ring(c, [T(.11, -1.345), T(.125, -1.345), T(.215, -1.03), T(.2, -1.02)], 1);                                                                                                                       // strap
  ring(c, [T(.2, -1.06), T(.33, -1.045), T(.345, -.78), T(.205, -.79)], 1); }                                                                                                                  // tote
// the follower: broad, hooded, hands in the front pocket, heavy jeans
const WMO = { in1: .04, knI: .045, calf: .115, knO: .12, th: .175, hip: .19, sh: .245 };
function manParts(c, P, o = {}) { const k = P.k, b = P.bob, T = (x, y) => [x * k, y * k + b];
  for (const sd of [-1, 1]) ring(c, legRing(sd, P, P.legs[sd < 0 ? 0 : 1], WMO), 3);
  ring(c, [T(0, -1.38), T(.1, -1.385), T(.21, -1.35), T(.255, -1.29), T(.245, -1.12), T(.225, -.95), T(.22, -.8), T(.2, -.74), T(0, -.73), T(-.2, -.74), T(-.22, -.8), T(-.225, -.95), T(-.245, -1.12), T(-.255, -1.29), T(-.21, -1.35), T(-.1, -1.385)], 3);
  for (const sd of [-1, 1]) ring(c, [T(sd * .2, -1.34), T(sd * .275, -1.28), T(sd * .29, -1.12), T(sd * .27, -1.02), T(sd * .14, -.93), T(sd * .08, -.92), T(sd * .08, -.97), T(sd * .2, -1.06), T(sd * .21, -1.2)], 3);
  if (o.cap) { ring(c, [T(0, -1.7), T(.075, -1.68), T(.098, -1.6), T(.092, -1.5), T(.06, -1.43), T(.05, -1.37), T(-.05, -1.37), T(-.06, -1.43), T(-.092, -1.5), T(-.098, -1.6), T(-.075, -1.68)], 3);       // head and neck, short hair
    ring(c, [T(-.105, -1.62), T(-.1, -1.7), T(-.06, -1.77), T(0, -1.785), T(.06, -1.77), T(.1, -1.7), T(.105, -1.62), T(.17 * o.cap, -1.615), T(.17 * o.cap, -1.6), T(-.105, -1.6)], 2); return; }   // cap; o.cap = brim direction (1 right, -1 left, 0 seen from behind)
  ring(c, [T(0, -1.79), T(.07, -1.77), T(.125, -1.69), T(.135, -1.56), T(.15, -1.43), T(.1, -1.37), T(0, -1.36), T(-.1, -1.37), T(-.15, -1.43), T(-.135, -1.56), T(-.125, -1.69), T(-.07, -1.77)], 3); }   // hood
// folds and seams: faint strokes inside the silhouette so it is cloth, not a cut-out
function figFolds(c, P, kind) { const k = P.k, b = P.bob; c.save(); c.globalCompositeOperation = 'source-atop'; c.lineCap = 'round';
  c.strokeStyle = 'rgba(70,64,84,.55)'; c.lineWidth = Math.max(1.2 / c._s, .005 * k);
  const st = (pts) => { c.beginPath(); c.moveTo(...pts[0]); c.quadraticCurveTo(...pts[1], ...pts[2]); c.stroke(); };
  for (const l of P.legs) { st([[l.hip[0] - .02 * k, l.hip[1] + .05 * k], [l.knee[0] + .02 * k, l.knee[1] - .12 * k], [l.knee[0], l.knee[1]]]); st([[l.knee[0] - .03 * k, l.knee[1] + .02 * k], [l.knee[0] + .02 * k, l.knee[1] + .06 * k], [l.knee[0] + .03 * k, l.knee[1] + .02 * k]]); }
  for (let i = 0; i < 4; i++) { const x0 = (-.11 + i * .075 + .02 * hash(i)) * k, y0 = (-1.25 + .08 * hash(i * 3)) * k + b; st([[x0, y0], [x0 + .03 * k, y0 + .1 * k], [x0 + .01 * k, y0 + (.16 + .08 * hash(i * 5)) * k]]); }
  if (kind === 'man') { st([[-.12 * k, -1.0 * k + b], [0, -.96 * k + b], [.12 * k, -1.0 * k + b]]); st([[-.06 * k, -1.62 * k + b], [-.1 * k, -1.5 * k + b], [-.08 * k, -1.38 * k + b]]); }
  c.restore(); }
// draw a walker at ground point (X, Z); returns its screen box for the rim pass. o.back = seen from behind
function walker(kind, X, Z, t, o = {}) { const [fx, fy] = proj(X, 0, Z); return figAt(kind, fx, fy, sc_(Z) * (o.zs || 1), t, o); }
// a walker in screen space: feet at (fx, fy), s = px per metre
function figAt(kind, fx, fy, s, t, o = {}) { const h = kind === 'man' ? 1.66 : 1.6, P = walkPose(o.ph === undefined ? t * 7.2 : o.ph, o.st === undefined ? 1 : o.st, h);
  const ps = Math.min(s, 520), cw = Math.ceil(.9 * ps), ch = Math.ceil(2 * ps), ox = cw / 2, oy = ch - .05 * ps;
  FIG.width = cw; FIG.height = ch; RIM.width = cw; RIM.height = ch;
  const parts = kind === 'man' ? manParts : womanParts;
  FG.setTransform(ps, 0, 0, ps, ox, oy); FG._s = ps; FG.fillStyle = o.col || '#0e0c12'; parts(FG, P, { t, ...o }); figFolds(FG, P, kind);
  RMG.setTransform(ps, 0, 0, ps, ox, oy); RMG.fillStyle = `rgba(${o.rimc || '255,206,140'},1)`; parts(RMG, P, { t, ...o });
  RMG.globalCompositeOperation = 'destination-out'; RMG.setTransform(ps * .955, 0, 0, ps * .99, ox + (o.rimx || 0) * ps, oy + .014 * ps); RMG.fillStyle = '#000'; parts(RMG, P, { t, ...o }); RMG.globalCompositeOperation = 'destination-in'; RMG.setTransform(1, 0, 0, 1, 0, 0); RMG.fillStyle = lg(0, oy - 1.75 * ps, 0, oy, ['rgba(0,0,0,1)', 'rgba(0,0,0,.55)', 'rgba(0,0,0,.12)', 'rgba(0,0,0,0)']); RMG.fillRect(0, 0, cw, ch); RMG.globalCompositeOperation = 'source-over';
  const sk = s / ps; if (o.shadow !== false) cshadow(fx, fy, .3 * s, .07 * s, .7);
  g.drawImage(FIG, fx - ox * sk, fy - oy * sk, cw * sk, ch * sk);
  const rc = RIMPOOL[o.slot || 0] || (RIMPOOL[o.slot || 0] = mk(10, 10)); rc.width = cw; rc.height = ch; rc.getContext('2d').drawImage(RIM, 0, 0);
  return { x: fx - ox * sk, y: fy - oy * sk, w: cw * sk, h: ch * sk, rim: rc, P, s }; }
const RIMPOOL = [];
// the rim pass, after the light pass, so the edge glows
function rimLight(box, a = 1) { if (!box || a <= 0) return; g.save(); g.globalAlpha = a; g.globalCompositeOperation = 'screen'; g.filter = 'blur(1.2px)'; g.drawImage(box.rim, box.x, box.y, box.w, box.h); g.filter = 'none'; g.globalAlpha = a * .4; g.filter = 'blur(10px)'; g.drawImage(box.rim, box.x, box.y, box.w, box.h); g.restore(); }
// a long shadow thrown from a low light lt = {X, Y, Z} across the ground: the silhouette, sheared so its feet stay put and its head lands on the road
function longShadow(kind, X, Z, t, lt, o = {}) { const h = kind === 'man' ? 1.66 : 1.6, f = lt.Y / Math.max(.3, lt.Y - h), HX = lt.X + (X - lt.X) * f, HZ = Math.max(o.minZ || 1.1, lt.Z + (Z - lt.Z) * f);
  const P = walkPose(o.ph === undefined ? t * 7.2 : o.ph, o.st === undefined ? 1 : o.st, h), parts = kind === 'man' ? manParts : womanParts, q = 380 / h;
  FIG.width = 400; FIG.height = 820; FG.setTransform(q, 0, 0, q, 200, 780); FG.fillStyle = '#000'; parts(FG, P, { t, ...o });
  const [fx, fy] = proj(X, 0, Z), [hx, hy] = proj(HX, 0, HZ), ux = hx - fx, uy = hy - fy;
  SHB.width = 400; SHB.height = 820; const sb = SHB.getContext('2d'); sb.filter = `blur(${o.blur || 4}px)`; sb.drawImage(FIG, 0, 0);   // blur once in the small canvas, not on the sheared draw
  g.save(); g.globalAlpha = o.a === undefined ? .85 : o.a; g.transform(sc_(Z) / q, 0, -ux / 380, -uy / 380, fx, fy); g.drawImage(SHB, -200, -780); g.restore(); }
const SHB = mk(400, 820);
