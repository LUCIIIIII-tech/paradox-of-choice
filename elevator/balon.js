// ================= ANG BALON: one snake, a hundred rats. Objects drawn one at a time =================

// ---- object 1: the snake. A reticulated python, drawn for realism: golden-brown body, black net, pale lateral eyespots,
//      round volume shading, overlapping scales over the whole body, cream belly scutes, a wet sheen; a plated head with lip pits ----
const SN = { dark: '#2e2410', mid: '#8a6e3a', light: '#c8a868', gold: '#d8b870', net: '#1a1208', belly: '#e8dcb8', spot: '#e8e0c8' };
function resample(P, step) { const out = [P[0]]; let acc = 0; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]); let u = (step - acc) / Math.max(d, 1e-6); while (u <= 1) { out.push([lerp(a[0], b[0], u), lerp(a[1], b[1], u)]); u += step / Math.max(d, 1e-6); } acc = (acc + d) % step; } out.push(P[P.length - 1]); return out; }
function snake(spine, w, t, o = {}) {
  const C = resample(chaikin(spine, 3), 4), n = C.length; if (n < 4) return;
  const wid = (i) => { const u = i / (n - 1); return w * (u < .06 ? .5 + u * 5 : u < .14 ? .8 + (u - .06) * 2.5 : u < .66 ? 1 : Math.max(.04, 1 - Math.pow((u - .66) / .34, 1.3))); };
  const N = C.map((p, i) => { const a = C[Math.max(0, i - 2)], b = C[Math.min(n - 1, i + 2)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [-dy / l, dx / l]; });
  const at = (i, k) => [C[i][0] + N[i][0] * wid(i) * k / 2, C[i][1] + N[i][1] * wid(i) * k / 2];
  const pathRange = (i0, i1, closeCaps) => { const P = new Path2D(); for (let i = i0; i <= i1; i++) { const q = at(i, 1); i === i0 ? P.moveTo(q[0], q[1]) : P.lineTo(q[0], q[1]); } for (let i = i1; i >= i0; i--) { const q = at(i, -1); P.lineTo(q[0], q[1]); } P.closePath(); return P; };
  const band = (i0, i1, k, col, lw) => { g.beginPath(); for (let i = i0; i <= i1; i++) { const q = at(i, k); i === i0 ? g.moveTo(q[0], q[1]) : g.lineTo(q[0], q[1]); } g.strokeStyle = col; g.lineWidth = lw; g.stroke(); };
  const sStep = Math.max(5, Math.round(w * .62 / 4)), scStep = Math.max(3, Math.round(w * .085 / 4)), scuteStep = Math.max(2, Math.round(w * .06 / 4));
  function drawRange(i0, i1, edgesOnly) {
    const B = pathRange(i0, i1); g.save(); g.fillStyle = SN.mid; g.fill(B); g.clip(B); g.lineCap = 'round'; g.lineJoin = 'round';
    const a0 = Math.max(0, i0 - 3), a1 = Math.min(n - 1, i1 + 3);
    band(a0, a1, -.85, '#3a2c14', w * .5); band(a0, a1, -.4, '#6a5228', w * .4); band(a0, a1, .15, SN.light, w * .45); band(a0, a1, .45, SN.gold, w * .22); band(a0, a1, .95, SN.belly, w * .16);
    for (let i = Math.floor(n * .06); i < n - 8; i += sStep) { if (i < i0 - sStep || i > i1 + sStep) continue; const ww = wid(i), j = hash(i * 3.7), ang = Math.atan2(N[i][1], N[i][0]) + Math.PI / 2, c = at(i, .12 + (j - .5) * .2);
      const Q = []; for (let k = 0; k < 11; k++) { const th = k / 11 * TAU, r = ww * (.22 + .11 * hash(i * 9 + k)); Q.push([Math.cos(th) * r * 1.35, Math.sin(th) * r * .95]); } const P1 = catmull(Q, true, 4);
      g.save(); g.translate(c[0], c[1]); g.rotate(ang + (j - .5) * .5); polyPath(P1); g.fillStyle = SN.net; g.fill(); g.scale(.8, .76); polyPath(P1); g.fillStyle = '#5a4420'; g.fill(); g.scale(.7, .7); polyPath(P1); g.fillStyle = 'rgba(120,96,52,.6)'; g.fill(); g.restore();
      for (const sd of [-1, 1]) { const e = at(Math.min(n - 1, i + 3), sd * .68); g.save(); g.translate(e[0], e[1]); g.rotate(ang); ell(0, 0, ww * .13, ww * .09); g.fillStyle = SN.net; g.fill(); ell(0, 0, ww * .08, ww * .05); g.fillStyle = sd < 0 ? 'rgba(232,224,200,.75)' : SN.spot; g.fill(); g.restore(); } }
    for (let i = 2; i < n - 2; i += scStep) { if (i < i0 - 2 || i > i1 + 2) continue; const ww = wid(i), rows = 9, off = (Math.floor(i / scStep) % 2) * .5;
      for (let k = 0; k < rows; k++) { const kk = -1 + (k + off + .5) * 2 / (rows + .5); if (Math.abs(kk) > .95) continue; const q = at(i, kk), r = ww * .07, a = Math.atan2(N[i][1], N[i][0]);
        g.save(); g.translate(q[0], q[1]); g.rotate(a); g.beginPath(); g.moveTo(-r, 0); g.quadraticCurveTo(0, -r * .9, r, 0); g.quadraticCurveTo(0, r * .9, -r, 0); g.strokeStyle = 'rgba(16,10,4,' + (.22 + .14 * (kk < 0)) + ')'; g.lineWidth = Math.max(.8, r * .14); g.stroke();
        g.beginPath(); g.moveTo(-r * .6, -r * .25); g.quadraticCurveTo(0, -r * .7, r * .6, -r * .25); g.strokeStyle = 'rgba(255,240,200,' + (kk > 0 ? .2 : .07) + ')'; g.lineWidth = Math.max(.6, r * .1); g.stroke(); g.restore(); } }
    for (let i = 3; i < n - 3; i += scuteStep) { if (i < i0 || i > i1) continue; line([at(i, .78), at(i, 1)], Math.max(1, w * .015), 'rgba(120,100,60,.5)'); }
    g.save(); g.globalCompositeOperation = 'screen'; g.filter = 'blur(4px)'; band(a0, a1, .3, 'rgba(255,240,210,.22)', w * .08); g.restore();
    // a soft contact shadow where this piece lies on the piece behind it
    if (edgesOnly) { g.save(); g.globalCompositeOperation = 'multiply'; g.filter = 'blur(6px)'; band(a0, a1, -1, 'rgba(0,0,0,.5)', w * .2); g.restore(); }
    g.restore(); g.strokeStyle = '#0e0a04'; g.lineWidth = Math.max(2.5, w * .045); g.lineJoin = 'round'; g.lineCap = 'round';
    if (edgesOnly) { for (const k of [1, -1]) { g.beginPath(); for (let i = i0; i <= i1; i++) { const q = at(i, k); i === i0 ? g.moveTo(q[0], q[1]) : g.lineTo(q[0], q[1]); } g.stroke(); } } else g.stroke(B); }
  if (o.shadow !== false) { const SB = pathRange(0, n - 1); g.save(); g.translate(8, 18); g.fillStyle = 'rgba(0,0,0,.45)'; g.filter = 'blur(10px)'; g.fill(SB); g.restore(); }
  if (o.segs) { const L_ = 22, chunks = []; for (let i = 0; i < n - 1; i += L_) { const i1 = Math.min(n - 1, i + L_ + 1); let my = 0; for (let k = i; k <= i1; k++) my += C[k][1]; chunks.push([i, i1, my / (i1 - i + 1)]); }
    chunks.sort((a, b) => a[2] - b[2]); for (const [a, b] of chunks) drawRange(a, b, true); const tail = n - 1; }
  else drawRange(0, n - 1, false);
  const h0 = C[0], h1 = C[Math.min(8, n - 1)], ang = Math.atan2(h0[1] - h1[1], h0[0] - h1[0]); snakeHeadBlend(h0[0], h0[1], w, ang, t, o); return C; }
// the head is painted off-screen, then its back is faded so it melts into the neck instead of ending in a hard edge
const HEADC = document.createElement('canvas');
function snakeHeadBlend(x, y, w, ang, t, o) { const s = w * 1.2, W_ = Math.ceil(s * 2.4), H_ = Math.ceil(s * 1.6); HEADC.width = W_; HEADC.height = H_;
  paint(HEADC, () => { g.translate(s * .7, H_ / 2); const fl = Math.cos(ang) < 0 ? -1 : 1; snakeHead(0, 0, w, 0, t, o); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'destination-out'; g.fillStyle = (() => { const gr = g.createLinearGradient(s * .1, 0, s * .55, 0); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); return gr; })(); g.fillRect(0, 0, s * .55, H_); });
  g.save(); g.translate(x, y); g.rotate(ang); if (Math.cos(ang) < 0) g.scale(1, -1); g.drawImage(HEADC, -s * .7, -H_ / 2); g.restore(); }
function snakeHead(x, y, w, ang, t, o = {}) { g.save(); g.translate(x, y); g.rotate(ang); const s = w * 1.2;
  if (o.tongue) { const f = Math.max(0, Math.sin(t * 9)); if (f > .15) { g.save(); g.translate(s * 1.02, s * .1); g.lineCap = 'round'; line([[0, 0], [s * .38 * f, s * .02]], s * .04, '#b8182a'); line([[s * .36 * f, s * .02], [s * .54 * f, -s * .09 * f]], s * .028, '#b8182a'); line([[s * .36 * f, s * .02], [s * .54 * f, s * .12 * f]], s * .028, '#b8182a'); g.restore(); } }
  const H = new Path2D(); H.moveTo(-s * .5, -s * .36); H.bezierCurveTo(-s * .1, -s * .5, s * .5, -s * .44, s * .86, -s * .22); H.quadraticCurveTo(s * 1.06, -s * .1, s * 1.04, s * .06); H.quadraticCurveTo(s * 1.0, s * .2, s * .82, s * .26); H.bezierCurveTo(s * .5, s * .38, s * .1, s * .42, -s * .5, s * .36); H.closePath();
  g.save(); g.fillStyle = lg(0, -s * .5, 0, s * .4, ['#a88a50', '#7a5e30', '#5a4220']); g.fill(H); g.clip(H);
  g.fillStyle = 'rgba(236,224,190,.9)'; g.beginPath(); g.moveTo(-s * .5, s * .22); g.quadraticCurveTo(s * .3, s * .3, s * 1.02, s * .1); g.lineTo(s * 1.1, s * .5); g.lineTo(-s * .5, s * .5); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(s * .58, -s * .1); g.quadraticCurveTo(s * .2, -s * .02, -s * .5, s * .06); g.lineTo(-s * .5, s * .16); g.quadraticCurveTo(s * .2, s * .06, s * .58, -s * .02); g.closePath(); g.fillStyle = 'rgba(26,18,8,.85)'; g.fill(); line([[-s * .5, -s * .3], [s * .6, -s * .36]], s * .03, 'rgba(26,18,8,.55)');
  for (let k = 0; k < 6; k++) { const px = s * (.42 + k * .1); g.beginPath(); g.moveTo(px, -s * .44); g.lineTo(px + s * .02, -s * .26); g.strokeStyle = 'rgba(20,14,6,.45)'; g.lineWidth = 1.4; g.stroke(); } curve([s * .42, -s * .3], [s * .7, -s * .34], [s * .95, -s * .18], 1.4, 'rgba(20,14,6,.45)');
  for (let i = 0; i < 70; i++) { const px = -s * .45 + hash(i * 3.1) * s * 1.2, py = -s * .4 + hash(i * 5.3) * s * .6; g.beginPath(); g.arc(px, py, s * .03, 0, Math.PI); g.strokeStyle = 'rgba(20,14,6,.25)'; g.lineWidth = 1; g.stroke(); }
  for (let k = 0; k < 8; k++) { const px = s * (-.1 + k * .14), py = s * (.18 - k * .012); g.beginPath(); g.moveTo(px, py + s * .1); g.quadraticCurveTo(px + s * .01, py + s * .02, px + s * .05, py); g.strokeStyle = 'rgba(60,44,20,.45)'; g.lineWidth = 1.2; g.stroke(); if (k > 2 && k < 7) { ell(px + s * .07, py + s * .06, s * .014, s * .022); g.fillStyle = 'rgba(26,18,8,.7)'; g.fill(); } }
  g.restore(); const HO = new Path2D(); HO.moveTo(-s * .3, -s * .43); HO.bezierCurveTo(-s * .05, -s * .5, s * .5, -s * .44, s * .86, -s * .22); HO.quadraticCurveTo(s * 1.06, -s * .1, s * 1.04, s * .06); HO.quadraticCurveTo(s * 1.0, s * .2, s * .82, s * .26); HO.bezierCurveTo(s * .5, s * .38, s * .1, s * .42, -s * .3, s * .4); g.lineCap = 'round'; g.strokeStyle = '#0e0a04'; g.lineWidth = Math.max(2.5, s * .045); g.stroke(HO);
  curve([-s * .1, s * .3], [s * .5, s * .32], [s * .96, s * .13], Math.max(2, s * .028), '#0e0a04');
  const ex = s * .62, ey = -s * .14, er = s * .105; circ(ex, ey, er * 1.3, '#1a1208'); circ(ex, ey, er, o.glow ? '#ffc840' : '#c8782a'); g.save(); g.beginPath(); g.arc(ex, ey, er, 0, TAU); g.clip(); for (let k = 0; k < 14; k++) { const a = k / 14 * TAU; line([[ex, ey], [ex + Math.cos(a) * er, ey + Math.sin(a) * er]], 1, 'rgba(90,40,10,.4)'); } g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(ex - er, ey + er * .2, er * 2, er); g.restore();
  if (o.glow) glow(ex, ey, er * 5, '255,190,70', .55 * o.glow); ell(ex, ey, er * .18, er * .82); g.fillStyle = '#050302'; g.fill(); circ(ex - er * .4, ey - er * .42, er * .2, 'rgba(255,255,255,.9)'); circ(ex + er * .35, ey + er * .35, er * .08, 'rgba(255,255,255,.5)');
  g.beginPath(); g.moveTo(ex - er * 1.5, ey - er * .8); g.quadraticCurveTo(ex, ey - er * 1.9, ex + er * 1.6, ey - er * .6); g.lineWidth = Math.max(2.5, s * .045); g.strokeStyle = '#0e0a04'; g.stroke();
  ell(s * .93, -s * .1, s * .03, s * .02); g.fillStyle = '#0a0604'; g.fill(); g.restore(); }

// ---- object 2: the well, cut open like the daga jar: stone shaft, moonlit mouth, a dirt floor ----
const WL = { x0: 170, x1: 910, top: 330, floor: 1560, ox: 400, oy: 400, w: 1900, h: 2900 };
const WELLTEX = paint(mk(WL.w, WL.h), (w, h) => { g.translate(WL.ox, WL.oy); const { x0, x1, top, floor } = WL, cx = (x0 + x1) / 2;
  // earth around the shaft, cut in section
  g.fillStyle = lg(0, top - 200, 0, 2400, ['#3a2c1e', '#2a2016', '#1a140e']); g.fillRect(-400, top - 120, 1900, 2800); grain(-400, top - 120, 1900, 2800, 2200, 'rgba(0,0,0,A)', 0, 5);
  for (let i = 0; i < 160; i++) { const x = -400 + hash(i * 3.1) * 1900, y = top + hash(i * 5.7) * 2300; if (x > x0 - 70 && x < x1 + 70) continue; ell(x, y, 8 + 22 * hash(i), 6 + 14 * hash(i * 2), hash(i) * 3); fs(['#5a4a36', '#4a3c2c', '#6a5a44'][i % 3], 2, 'rgba(0,0,0,.5)'); }
  for (let i = 0; i < 18; i++) { const sx = hash(i * 7) > .5 ? x0 - 60 - hash(i) * 300 : x1 + 60 + hash(i) * 300, sy = top + 40 + hash(i * 9) * 900; g.beginPath(); g.moveTo(sx, sy); for (let k = 0; k < 6; k++) g.lineTo(sx + (hash(i * 3 + k) - .5) * 80, sy + k * 40); g.strokeStyle = 'rgba(120,90,60,.5)'; g.lineWidth = 3; g.stroke(); }
  // sky + grass above ground
  g.fillStyle = lg(0, -400, 0, top - 110, ['#0a1226', '#1a2a4a']); g.fillRect(-400, -400, 1900, top - 110 + 400); for (let i = 0; i < 60; i++) circ(-400 + hash(i * 2.2) * 1900, -400 + hash(i * 4.4) * (top + 250), 1.6, 'rgba(230,235,255,.7)');
  g.fillStyle = '#1a2a14'; g.fillRect(-400, top - 130, 1900, 30); for (let i = 0; i < 300; i++) { const x = -400 + hash(i * 1.9) * 1900; if (x > x0 - 30 && x < x1 + 30) continue; line([[x, top - 110], [x + (hash(i) - .5) * 14, top - 130 - hash(i * 3) * 40]], 3, ['#2a4a1e', '#3a5a26', '#1a3012'][i % 3]); }
  // the shaft wall: curved back, stones shaded darker toward the edges
  g.fillStyle = lg(x0, 0, x1, 0, ['#0e0c0a', '#2e2820', '#3a3226', '#2e2820', '#0e0c0a']); g.fillRect(x0, top - 110, x1 - x0, floor - top + 160);
  // deep mortar, then each stone: an irregular hand-cut block, lit from the moon above, speckled, cracked, mossy
  g.fillStyle = '#0c0a08'; g.fillRect(x0, top - 110, x1 - x0, floor - top + 160);
  let rowY = top - 106, r = 0; while (rowY < floor + 40) { const rh = 46 + hash(r * 5.3) * 22; let xx = x0 - 40 - hash(r * 2.1) * 60;
    while (xx < x1 + 20) { const sw = 64 + hash(r * 13.1 + xx * .07) * 90, u = clamp((xx + sw / 2 - x0) / (x1 - x0)), sh = Math.pow(Math.sin(u * Math.PI), .8), sd = r * 97 + Math.floor(xx);
      const Q = []; const cxs = xx + sw / 2, cys = rowY + rh / 2; for (let k = 0; k < 16; k++) { const th = k / 16 * TAU, c_ = Math.cos(th), s_ = Math.sin(th), rx = sw / 2 - 2 - hash(sd + k) * 5, ry = rh / 2 - 2 - hash(sd * 2 + k) * 4; Q.push([cxs + Math.sign(c_) * Math.pow(Math.abs(c_), .3) * rx, cys + Math.sign(s_) * Math.pow(Math.abs(s_), .3) * ry]); } const P = catmull(Q, true, 3);
      const tn = (hash(sd * .37) - .5) * 30, base = [92 + 56 * sh + tn, 84 + 48 * sh + tn * .9, 70 + 38 * sh + tn * .7].map(v => Math.max(0, Math.min(255, v | 0)));
      g.save(); g.translate(3, 4); polyPath(P); g.fillStyle = 'rgba(0,0,0,.6)'; g.fill(); g.restore();
      polyPath(P); g.fillStyle = lg(cxs - sw / 2, cys - rh / 2, cxs + sw / 2, cys + rh / 2, [`rgb(${base.map(v => Math.min(255, v + 26))})`, `rgb(${base})`, `rgb(${base.map(v => v * .62 | 0)})`]); g.fill();
      g.save(); polyPath(P); g.clip(); for (let k = 0; k < sw * rh / 40; k++) circ(xx + hash(sd + k * 1.7) * sw, rowY + hash(sd * 3 + k * 2.3) * rh, .8 + 1.6 * hash(k + sd), hash(k * 5 + sd) > .5 ? 'rgba(255,245,225,.16)' : 'rgba(20,14,8,.3)');
      if (hash(sd * 1.9) > .6) { g.beginPath(); let px = xx + sw * (.2 + .5 * hash(sd)), py = rowY + 4; g.moveTo(px, py); for (let k = 0; k < 4; k++) { px += (hash(sd + k * 9) - .4) * 16; py += rh / 4; g.lineTo(px, py); } g.strokeStyle = 'rgba(10,6,4,.7)'; g.lineWidth = 1.6; g.stroke(); }
      if (hash(sd * 2.7) > .72) { g.filter = 'blur(3px)'; for (let k = 0; k < 18; k++) circ(xx + sw * (.1 + .8 * hash(sd + k * 3)), rowY + rh * (.55 + .45 * hash(sd + k * 5)), 4 + 6 * hash(k + sd), `rgba(${50 + 30 * hash(k)},${80 + 30 * hash(k * 2)},40,.55)`); g.filter = 'none'; }
      g.strokeStyle = `rgba(255,240,210,${.18 * sh})`; g.lineWidth = 2; g.beginPath(); Q.slice(9, 15).forEach((q, k) => k ? g.lineTo(q[0], q[1] + 2) : g.moveTo(q[0], q[1] + 2)); g.stroke(); g.restore();
      polyPath(P); g.strokeStyle = 'rgba(8,6,4,.9)'; g.lineWidth = 2.2; g.stroke(); xx += sw + 2 + hash(sd) * 3; }
    for (let k = 0; k < 6; k++) { const wx_ = x0 + hash(r * 11 + k) * (x1 - x0); if (hash(r * 3 + k) > .85) { g.beginPath(); g.moveTo(wx_, rowY + rh); g.quadraticCurveTo(wx_ + 6, rowY + rh + 60, wx_ - 2, rowY + rh + 120 * hash(k + r)); g.strokeStyle = 'rgba(30,20,12,.45)'; g.lineWidth = 3; g.stroke(); } }
    rowY += rh + 2; r++; }
  // water stains running down from the top
  for (let k = 0; k < 7; k++) { const sx = x0 + 60 + hash(k * 7.7) * (x1 - x0 - 120); g.fillStyle = lg(0, top - 100, 0, top + 500 + hash(k) * 600, ['rgba(20,26,18,.45)', 'rgba(20,26,18,0)']); g.fillRect(sx - 20 - 20 * hash(k * 2), top - 100, 40 + 40 * hash(k * 2), 600 + hash(k) * 700); }
  g.fillStyle = lg(x0, 0, x1, 0, ['rgba(0,0,0,.75)', 'rgba(0,0,0,0)', 'rgba(0,0,0,0)', 'rgba(0,0,0,.75)']); g.fillRect(x0, top - 110, x1 - x0, floor - top + 160);
  // cut faces of the wall on both sides (the stone ring in section)
  for (const [ax, bx] of [[x0 - 70, x0], [x1, x1 + 70]]) { for (let r = 0; r < 26; r++) { rr(ax, top - 110 + r * 54, bx - ax, 52, 6); fs(lg(ax, 0, bx, 0, ['#8a7a62', '#6a5c48']), 3, INKC); } }
  // the rim above ground
  for (const [ax, bx] of [[x0 - 90, x0 + 20], [x1 - 20, x1 + 90]]) for (let r = 0; r < 3; r++) { rr(ax, top - 230 + r * 40, bx - ax, 40, 8); fs(lg(0, top - 230 + r * 40, 0, top - 190 + r * 40, ['#9a8a70', '#6a5c48']), 3, INKC); }
  // the floor: packed dirt, straw, a few old bones
  g.fillStyle = lg(0, floor, 0, floor + 300, ['#6a5638', '#4a3a26']); g.beginPath(); g.moveTo(x0, floor + 40); g.quadraticCurveTo(cx, floor - 30, x1, floor + 40); g.lineTo(x1, 2500); g.lineTo(x0, 2500); g.closePath(); g.fill();
  for (let i = 0; i < 500; i++) { circ(x0 + hash(i * 1.3) * (x1 - x0), floor + 10 + hash(i * 2.9) * 400, 1 + 3 * hash(i * 4), ['rgba(30,20,10,.5)', 'rgba(150,120,80,.4)', 'rgba(90,70,40,.5)'][i % 3]); } for (let i = 0; i < 220; i++) { const x = x0 + hash(i * 2.7) * (x1 - x0), y = floor + 10 + hash(i * 3.9) * 260; line([[x, y], [x + (hash(i) - .5) * 50, y + (hash(i * 2) - .5) * 14]], 2.5, ['rgba(200,170,90,.55)', 'rgba(160,130,70,.5)'][i % 2]); }
  for (let i = 0; i < 4; i++) { const bx = x0 + 120 + i * 170, by = floor + 80 + (i % 2) * 40; g.save(); g.translate(bx, by); g.rotate(hash(i) * 2); rr(-40, -6, 80, 12, 6); fs('#d8d0b8', 2, INKC); circ(-40, -6, 9, '#d8d0b8'); circ(-40, 6, 9, '#d8d0b8'); circ(40, -6, 9, '#d8d0b8'); circ(40, 6, 9, '#d8d0b8'); g.restore(); }
});
function wellSet(t) { g.drawImage(WELLTEX, -WL.ox, -WL.oy); }
function moonShaft(t, a = 1) { const { x0, x1, top, floor } = WL; g.save(); g.globalCompositeOperation = 'screen'; g.filter = 'blur(20px)'; g.beginPath(); g.moveTo(x0 + 140, top - 200); g.lineTo(x1 - 140, top - 200); g.lineTo(x1 - 40, floor + 60); g.lineTo(x0 + 40, floor + 60); g.closePath(); g.fillStyle = lg(0, top, 0, floor, [`rgba(170,190,240,${.22 * a})`, `rgba(170,190,240,${.08 * a})`]); g.fill(); g.restore();
  for (let i = 0; i < 26; i++) { const p = (hash(i * 3) + t * .02 * (1 + hash(i))) % 1; circ(lerp(x0 + 120, x1 - 120, hash(i * 7)) + Math.sin(t + i) * 10, lerp(top, floor, p), 1.6, `rgba(220,230,255,${.4 * Math.sin(p * Math.PI) * a})`); }
  L((x0 + x1) / 2, top + 200, 700, '170,190,240', .9 * a, .1); L((x0 + x1) / 2, floor - 60, 600, '170,190,240', .7 * a, .05); }

// ---- object 3: the rats, as cached sprites of the daga rat so a hundred can share one frame ----
function ratSpr(x, y, s, o = {}) { const ph = o.ph || 0, f = o.still ? 's' : String(Math.floor((((ph / TAU) % 1) + 1) % 1 * 6)), key = 'rat' + f + (o.cower ? 'c' : '');
  const c = mouseSprite(key, (ox, oy, S_) => rat(ox, oy, S_, o.still ? { t: 0, fore: o.cower ? .9 : .35, dens: 1 } : { t: 0, walk: f * TAU / 6, dens: 1 }), 170);
  const k = s / c.s; g.save(); g.translate(x, y); g.scale((o.dir || 1) * k, k); g.drawImage(c, -c.ox, -c.oy); g.restore();
  if (o.eyes) { const ex = x + (o.dir || 1) * s * .46, ey = y - s * .2; circ(ex, ey, Math.max(1.5, s * .035), `rgba(255,220,180,${o.eyes})`); glow(ex, ey, s * .14, '255,200,150', .35 * o.eyes); } }
// a crowd packed into a region; returns the positions so scenes can pick individuals
function ratCrowd(n, x0, x1, yb, depth, t, o = {}) { const R = []; for (let i = 0; i < n; i++) { const dz = hash(i * 4.1 + (o.seed || 0)), x = lerp(x0, x1, Math.pow(hash(i * 2.3 + (o.seed || 0)), o.bias || 1)), y = yb - dz * depth; R.push({ i, x, y, s: lerp(o.sFar || 70, o.sNear || 110, 1 - dz), dir: hash(i * 7.7) > (o.right === undefined ? .5 : o.right) ? 1 : -1 }); }
  R.sort((a, b) => a.y - b.y); for (const r of R) { if (o.skip && o.skip(r)) continue; const jit = o.shiver ? Math.sin(t * 30 + r.i) * 1.5 * o.shiver : 0; ratSpr(r.x + jit, r.y, r.s, { dir: r.dir, still: !o.walk, ph: t * 8 + r.i, cower: o.cower, eyes: o.eyes }); } return R; }
