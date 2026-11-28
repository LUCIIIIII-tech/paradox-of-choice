// ================= yosi, part 4: hands with all five digits, anatomically placed. Back of the right hand, fingers along +y (daga handDown frame).
// A curled finger is drawn foreshortened (short segments folding toward the palm), never bent sideways in the picture plane. =================

// one hand. o.curl = [index, middle, ring, little] 0 straight .. 1 folded; o.spread splays the straight ones; o.mid(u) draws between the middle and the index (a cigarette)
function ysHand(x, y, u, t, o = {}) { const cu = o.curl || [0, 0, 0, 0], sp = o.spread || 0; g.save(); g.translate(x, y); g.rotate(o.rot || 0);
  if (o.sleeve !== false) sleeve(0, -u * 2.6, 0, -u * .1, u * .6);
  if (o.thumbBehind) { const tc = o.thumbCurl || 0; finger([-u * .19, u * .14], Math.PI / 2 + (o.thumbA === undefined ? .7 : o.thumbA), [u * .27 * (1 - tc * .3), u * .22 * (1 - tc * .4)], [0, -.18 - tc * .9], u * .165, { nail: 1, knuckle: 1 }); }
  const P = () => { g.beginPath(); g.moveTo(-u * .17, -u * .2); g.bezierCurveTo(-u * .21, u * .02, -u * .3, u * .2, -u * .26, u * .46); g.quadraticCurveTo(0, u * .57, u * .25, u * .43); g.bezierCurveTo(u * .27, u * .2, u * .18, u * .02, u * .17, -u * .2); g.closePath(); };
  // thumb: from the near side of the palm, out and forward; drawn behind the palm edge so its root is hidden
  P(); g.fillStyle = lg(-u * .26, 0, u * .25, 0, [SKH.hi, SKH.mid, SKH.lo]); g.fill(); g.strokeStyle = SKH.ink; g.lineWidth = 4; g.lineJoin = 'round'; g.stroke();
  g.save(); P(); g.clip(); g.strokeStyle = 'rgba(120,76,54,.4)'; g.lineWidth = Math.max(2, u * .012); g.lineCap = 'round'; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(-u * .06 + k * u * .035, 0); g.quadraticCurveTo(-u * .12 + k * u * .09, u * .26, -u * .17 + k * u * .123, u * .46); g.stroke(); }   // tendons
  g.strokeStyle = 'rgba(90,110,130,.22)'; g.lineWidth = u * .016; g.beginPath(); g.moveTo(u * .04, u * .08); g.quadraticCurveTo(u * .12, u * .2, u * .06, u * .34); g.moveTo(u * .07, u * .22); g.quadraticCurveTo(u * .15, u * .28, u * .16, u * .38); g.stroke();   // veins
  g.strokeStyle = 'rgba(90,50,34,.4)'; g.lineWidth = Math.max(1.5, u * .008); for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(-u * .14, -u * .1 + k * u * .025); g.quadraticCurveTo(0, -u * .07 + k * u * .025, u * .14, -u * .1 + k * u * .025); g.stroke(); }   // wrist creases
  hatch(u * .04, 0, u * .27, u * .5, Math.max(6, u * .026), .9, 'rgba(90,50,34,.3)', 2); g.restore();
  if (!o.thumbBehind) {
  { const tc = o.thumbCurl || 0; finger([-u * .19, u * .14], Math.PI / 2 + (o.thumbA === undefined ? .7 : o.thumbA), [u * .27 * (1 - tc * .3), u * .22 * (1 - tc * .4)], [0, -.18 - tc * .9], u * .165, { nail: 1, knuckle: 1 }); }
  }
  // fingers: little, ring, middle, [between], index. [base x, base y, length, splay, width]
  const F = [[u * .185, u * .4, u * .36, .13, u * .105], [u * .07, u * .46, u * .46, .04, u * .122], [-u * .05, u * .48, u * .5, -.02, u * .128], [-u * .17, u * .45, u * .45, -.1, u * .124]];
  const tips = []; const drawF = (i) => { const [fx, fy, Lh, s0, w] = F[i], c = cu[3 - i], a = Math.PI / 2 + s0 * (c < .5 ? 1 - 7 * sp : 1);
    const lens = c > .55 ? [Lh * .44 * (1 - c * .45), Lh * .3 * (1 - c * .7)] : [Lh * .44, Lh * .31 * (1 - c * .5), Lh * .25 * (1 - c * .8)];
    const J = finger([fx, fy], a, lens, lens.map(() => 0), w, { nail: c < .5, knuckle: 1 });
    if (c > .55) { const e = J[J.length - 1], b = J[J.length - 2], ang = Math.atan2(e[1] - b[1], e[0] - b[0]); g.save(); g.translate(e[0], e[1]); g.rotate(ang); ell(w * .05, 0, w * .36, w * .5); g.fillStyle = lg(0, -w * .5, 0, w * .5, [SKH.mid, SKH.lo, '#7a5440']); g.fill(); g.strokeStyle = SKH.ink; g.lineWidth = 3; g.stroke(); g.restore(); }   // the fold: the next segment turning under, seen end-on
    if (c < .5) { ell(fx, fy, w * .4, w * .26); g.fillStyle = 'rgba(255,236,214,.22)'; g.fill(); } tips[i] = J[J.length - 1]; };
  if (o.mid) o.mid(u); drawF(0); drawF(1); drawF(2); drawF(3);
  g.restore();
  const c = Math.cos(o.rot || 0), s = Math.sin(o.rot || 0), w = (p) => [x + c * p[0] - s * p[1], y + s * p[0] + c * p[1]];
  return { index: w(tips[3]), middle: w(tips[2]), toWorld: w }; }

// the smoking hand: index and middle straight and slightly apart, the cigarette across between them; ring and little folded, thumb relaxed
function ysCigHand2(x, y, u, t, o = {}) { let tip = null;
  const H = ysHand(x, y, u, t, { rot: o.rot, curl: [0, .05, .45, .5], spread: .3, thumbA: 1.0, thumbCurl: .2, mid: (uu) => { g.save(); g.translate(-uu * .1, uu * .84); g.rotate(-.35); ysCigT(-uu * .3, 0, uu / 300 * .95, 0, t, { lit: o.lit || 0, len: 300 }); g.restore(); } });
  const len = 300 * u / 300 * .95, a = -.35, lx = -u * .1 + Math.cos(a) * (-u * .3 + len), ly = u * .84 + Math.sin(a) * (-u * .3 + len);
  return H.toWorld([lx, ly]); }

// the lighter in a fist seen from the finger side: four fingers wrap the body as stacked bars, nails at the far edge; the thumb comes over the top to the wheel
function ysFistLighter(x, y, u, t, o = {}) { const fl = o.flame || 0, s = u / 300; g.save(); g.translate(x, y);
  sleeve(u * 1.8, u * 1.6, u * .3, u * .25, u * .6);
  // back of the hand (behind the lighter, to the right)
  const P = () => { g.beginPath(); g.moveTo(u * .12, -u * .3); g.bezierCurveTo(u * .34, -u * .36, u * .48, -u * .1, u * .46, u * .2); g.bezierCurveTo(u * .44, u * .42, u * .3, u * .52, u * .1, u * .5); g.lineTo(u * .1, -u * .3); g.closePath(); };
  P(); g.fillStyle = lg(u * .1, 0, u * .46, 0, [SKH.mid, SKH.lo, '#7a5440']); g.fill(); g.strokeStyle = SKH.ink; g.lineWidth = 4; g.stroke(); g.save(); P(); g.clip(); hatch(u * .2, -u * .3, u * .48, u * .5, Math.max(6, u * .026), .9, 'rgba(90,50,34,.3)', 2); g.restore();
  // the lighter
  g.save(); g.scale(s, s); g.translate(0, -60);
  rr(-56, -110, 112, 300, 22); g.fillStyle = lg(-56, 0, 56, 0, ['#5a0c10', '#c82028', '#f05058', '#8a1418']); g.fill(); g.save(); g.clip(); for (let i = 0; i < 60; i++) line([[-56 + hash(i) * 112, -110], [-56 + hash(i) * 112 + 2, 190]], 1, `rgba(${hash(i * 3) > .5 ? '255,200,200' : '40,0,0'},.08)`); g.restore(); g.strokeStyle = '#1a0406'; g.lineWidth = 3; g.stroke(); g.fillStyle = 'rgba(255,255,255,.3)'; rr(-38, -100, 12, 200, 6); g.fill();
  rr(-50, -176, 100, 70, 8); g.fillStyle = lg(-50, 0, 50, 0, ['#4a4e56', '#e8ecf4', '#7a7e86', '#2a2e36']); g.fill(); g.strokeStyle = '#14161a'; g.lineWidth = 3; g.stroke(); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) circ(-30 + i * 20, -160 + j * 22, 5, '#22252a');
  g.save(); g.translate(18, -186); circ(0, 0, 22, '#8a8e96'); for (let i = 0; i < 18; i++) { const a = i / 18 * TAU + t * (o.spark ? 20 : 0); line([[Math.cos(a) * 14, Math.sin(a) * 14], [Math.cos(a) * 22, Math.sin(a) * 22]], 2, '#3a3e46'); } circ(0, 0, 22, '#22252a', 3); g.restore(); g.restore();
  // four fingers across the front: index on top, little at the bottom, each from the knuckle on the right to the tip curling round the left edge
  const FW = [[-u * .02, .5, u * .118], [u * .11, .52, u * .124], [u * .24, .48, u * .116], [u * .36, .4, u * .1]];
  FW.forEach(([fy, Lr, w], i) => { const Lh = u * Lr; finger([u * .24 - i * u * .015, fy], Math.PI + .06, [Lh * .5, Lh * .3, Lh * .2], [0, .12, .35], w, { nail: 1, knuckle: 1 }); ell(u * .24 - i * u * .015, fy, w * .42, w * .46); g.fillStyle = 'rgba(255,236,214,.35)'; g.fill(); });
  // the thumb over the top, its pad on the wheel
  finger([u * .26, -u * .28], -Math.PI / 2 - .55, [u * .3, u * .24], [0, -.35], u * .16, { nail: 1, knuckle: 1 });
  g.restore();
  const fx = x - 4 * s, fy = y - 236 * s;
  if (o.spark) { const sp = o.spark; for (let i = 0; i < 22; i++) { const a = -Math.PI * hash(i * 2.3), v = 200 + 500 * hash(i * 4.1); circ(fx + Math.cos(a) * v * sp, fy + Math.sin(a) * v * sp + 700 * sp * sp, 3.5, `rgba(255,220,120,${Math.max(0, 1 - sp * 2)})`); } L(fx, fy, 400 * (1 - sp), '255,200,120', 1.4 * (1 - sp), .45); }
  if (fl > 0) { const fk = 1 + .08 * Math.sin(t * 23) + .05 * Math.sin(t * 37), hh = 130 * fl * fk * s; g.save(); g.globalCompositeOperation = 'screen';
    g.fillStyle = rg(fx, fy - hh * .5, 2, hh * 1.6, [`rgba(255,200,120,${.5 * fl})`, 'rgba(255,120,30,0)']); g.fillRect(fx - 400, fy - 500, 800, 800);
    g.beginPath(); g.moveTo(fx - 22 * s, fy); g.bezierCurveTo(fx - 30 * s, fy - hh * .5, fx - 4 * s, fy - hh * .8, fx + Math.sin(t * 7) * 6 * s, fy - hh); g.bezierCurveTo(fx + 10 * s, fy - hh * .7, fx + 30 * s, fy - hh * .4, fx + 22 * s, fy); g.closePath();
    g.fillStyle = lg(0, fy - hh, 0, fy, ['rgba(255,244,190,.96)', 'rgba(255,160,50,.95)', 'rgba(80,120,255,.9)']); g.fill(); g.restore(); L(fx, fy - hh * .4, 900 * fl, '255,170,80', 1.4 * fl, .5); } }

// the pointing hand: index straight, middle/ring/little folded, thumb tucked along the side. Returns nothing; aim with the index tip at (tx, ty)
function ysPointHand(tx, ty, u, t, rot) { const loc = [-u * .17 + Math.cos(Math.PI / 2 - .1) * u * .45 * 1.0, u * .45 + Math.sin(Math.PI / 2 - .1) * u * .45 * 1.0], c = Math.cos(rot), s = Math.sin(rot);
  ysHand(tx - (c * loc[0] - s * loc[1]), ty - (s * loc[0] + c * loc[1]), u, t, { rot, curl: [0, .9, .9, .9], thumbA: .12, thumbCurl: .8 }); }
