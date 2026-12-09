
// ==================== portraits: painted heads with real anatomy, from the angles a director needs ====================
// Built like a painter builds a head: the big form shadow, then the planes (brow ridge, sockets, cheekbones and the hollows under them,
// the nose's side plane and its cast shadow, the muzzle, the chin, the underside of the jaw), the three colour zones of skin (a warmer
// forehead, a red middle third, a cooler jaw), pores, then the features. r = half the head height. Light from lx (-1..1) and top (0..1).
// Expression numbers: open (0 shut .. 1 .. 1.35 wide), look/lookY, worry, frown, browUp, squint, mouth, smile, sad, press, tear, sweat, wet.
const SKT = {
  morena: ['#f0cfb2', '#dcae8a', '#b78261', '#7c5039', '#3e241a', '205,92,82'],
  kayumanggi: ['#e6bc98', '#c99570', '#a16c4c', '#68402b', '#331d14', '196,84,72'],
  pale: ['#f4dccb', '#e3bea6', '#c49880', '#8a6252', '#47302a', '214,110,104'],
  old: ['#e8cbb2', '#cfa88c', '#a98368', '#6e4e3c', '#3a261c', '190,96,90'],
};
const HAIRT = { black: ['#050405', '#141012', '#2c2426', '#5a4c4c'], white: ['#8e8a86', '#c9c4be', '#e8e4de', '#ffffff'], salt: ['#1c1a1a', '#3a3637', '#7a7472', '#c0bab4'], brown: ['#140c08', '#2c1c14', '#4c3428', '#7a5a48'] };
const hexRgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).join(',');
const fsk = (sk, k) => `rgba(${hexRgb(sk[k])},`;
const PORE = paint(mk(512, 512), (w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 30000; i++) { const x = hash(i * 1.13) * w, y = hash(i * 2.71) * h, s = .6 + 1.7 * hash(i * 5.9); g.fillStyle = hash(i * 7.7) > .55 ? `rgba(255,255,255,${.05 + .08 * hash(i)})` : `rgba(0,0,0,${.05 + .1 * hash(i * 3)})`; g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); }
  for (let i = 0; i < 1400; i++) { const x = hash(i * 9.1) * w, y = hash(i * 4.3) * h; g.fillStyle = `rgba(90,40,30,${.04 + .05 * hash(i)})`; g.beginPath(); g.arc(x, y, 2 + 5 * hash(i * 2.2), 0, TAU); g.fill(); } });
function blob(x, y, rx, ry, rot, col, a, mode = 'source-over', core = .15) {
  if (a <= 0 || rx <= 0 || ry <= 0) return;
  g.save(); g.globalCompositeOperation = mode; g.translate(x, y); g.rotate(rot); g.scale(1, ry / rx);
  g.fillStyle = rg(0, 0, rx * core, rx, [`rgba(${col},${a})`, `rgba(${col},${a * .45})`, `rgba(${col},0)`]); g.fillRect(-rx, -rx, 2 * rx, 2 * rx); g.restore();
}
function strands(n, p, d, len, w, cols, a = 1, seed = 0) {
  g.lineCap = 'round';
  for (let i = 0; i < n; i++) { const u = (i + hash(i * 1.7 + seed)) / n, [x, y] = p(u, hash(i * 3.3 + seed)), ang = d(u, hash(i * 5.1 + seed)), l = len(u, hash(i * 7.9 + seed)), bend = (hash(i * 2.3 + seed) - .5) * .5;
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(ang) * l * .5 - Math.sin(ang) * l * bend * .3, y + Math.sin(ang) * l * .5 + Math.cos(ang) * l * bend * .3, x + Math.cos(ang + bend * .4) * l, y + Math.sin(ang + bend * .4) * l);
    g.strokeStyle = cols[Math.floor(hash(i * 11.1 + seed) * cols.length)]; g.globalAlpha = a * (.55 + .45 * hash(i * 13.7 + seed)); g.lineWidth = w * (.6 + .8 * hash(i * 17.3 + seed)); g.stroke(); }
  g.globalAlpha = 1;
}
function headShape(x, y, r, w, turn, jaw = 1) {
  const cx = x + turn * w * .16;
  g.beginPath(); g.moveTo(x - turn * w * .1, y - r);
  g.bezierCurveTo(x + w * .9, y - r, x + w * 1.05, y - r * .42, x + w * (1.0 - .12 * Math.max(0, -turn)), y + r * .02);
  g.bezierCurveTo(x + w * .98, y + r * .4, x + w * (.72 * jaw), y + r * .82, cx + w * .26, y + r * .97);
  g.quadraticCurveTo(cx, y + r * 1.04, cx - w * .26, y + r * .97);
  g.bezierCurveTo(x - w * (.72 * jaw), y + r * .82, x - w * .98, y + r * .4, x - w * (1.0 - .12 * Math.max(0, turn)), y + r * .02);
  g.bezierCurveTo(x - w * 1.05, y - r * .42, x - w * .9, y - r, x - turn * w * .1, y - r); g.closePath();
}
function earReal(ex, ey, r, sg, sk, lx) {
  g.beginPath(); g.moveTo(ex, ey - r * .2); g.bezierCurveTo(ex + sg * r * .22, ey - r * .3, ex + sg * r * .26, ey + r * .05, ex + sg * r * .12, ey + r * .2); g.quadraticCurveTo(ex + sg * r * .05, ey + r * .3, ex, ey + r * .22); g.closePath();
  g.fillStyle = lg(ex, 0, ex + sg * r * .25, 0, [sk[3], sg === lx ? sk[1] : sk[2]]); g.fill();
  blob(ex + sg * r * .1, ey, r * .1, r * .16, 0, sk[5], .35);
  curve([ex + sg * r * .17, ey - r * .2], [ex + sg * r * .23, ey], [ex + sg * r * .1, ey + r * .17], r * .014, fsk(sk, 4) + '.55)');
  curve([ex + sg * r * .08, ey - r * .08], [ex + sg * r * .14, ey], [ex + sg * r * .07, ey + r * .08], r * .02, fsk(sk, 4) + '.4)');
}
function eyeReal(ex, ey, ew, sg, o) {
  const { open = 1, look = 0, lookY = 0, squint = 0, iris = '#3b2414', sk, lx = -1, top = 0, wet = .5, red = 0, blinkK = 0, glint = null } = o;
  const op = Math.max(0, open * (1 - blinkK)), inner = ex - sg * ew, outer = ex + sg * ew, iy = ey + ew * .04, oy = ey - ew * .06;
  const up = ew * .62 * op, lo = ew * (.34 - .14 * squint) * Math.min(1, op + .2);
  blob(ex - sg * ew * .15, ey - ew * .55, ew * 1.35, ew * .75, 0, hexRgb(sk[4]), .28 + .3 * top);
  if (op < .06) {
    blob(ex, ey - ew * .1, ew * 1.05, ew * .5, 0, hexRgb(sk[1]), .35);
    g.beginPath(); g.moveTo(inner, iy); g.quadraticCurveTo(ex, ey + ew * .32, outer, oy); g.strokeStyle = fsk(sk, 4) + '.95)'; g.lineWidth = ew * .07; g.stroke();
    strands(18, u => [lerp(inner, outer, u), lerp(iy, oy, u) + Math.sin(u * Math.PI) * ew * .26], u => Math.PI / 2 + sg * (u - .5) * .8, (u, h) => ew * (.12 + .16 * Math.sin(u * Math.PI)) * (.7 + .5 * h), ew * .022, ['#0a0606', '#1a1010'], .9, sg * 5);
    return;
  }
  const A = () => { g.beginPath(); g.moveTo(inner, iy); g.bezierCurveTo(lerp(inner, outer, .3), ey - up * 1.15, lerp(inner, outer, .72), ey - up * 1.05, outer, oy);
    g.bezierCurveTo(lerp(inner, outer, .7), ey + lo * 1.1, lerp(inner, outer, .3), ey + lo * 1.15, inner, iy); g.closePath(); };
  A(); g.fillStyle = lg(0, ey - up, 0, ey + lo, ['#9c8e86', '#e2d8ce', '#d2c4ba']); g.fill();
  g.save(); A(); g.clip();
  g.fillStyle = lg(inner, 0, outer, 0, [`rgba(200,110,110,${.35 + red * .4})`, 'rgba(200,110,110,0)', 'rgba(200,110,110,0)', `rgba(150,90,90,${.25 + red * .3})`]); g.fillRect(ex - ew * 1.2, ey - ew, ew * 2.4, ew * 2);
  for (let k = 0; k < 5 + red * 8; k++) { const a0 = hash(k * 3.1 + sg) > .5 ? inner : outer, yy = ey + (hash(k * 1.7) - .5) * lo * 1.6; curve([a0, yy], [lerp(a0, ex, .3), yy + (hash(k) - .5) * ew * .2], [lerp(a0, ex, .45 + .2 * hash(k * 2)), yy + (hash(k * 5) - .5) * ew * .3], ew * .012, `rgba(170,40,50,${.25 + red * .3})`); }
  const ir = ew * .48, ix = ex + look * ew * .42, iyy = ey + lookY * ew * .25 - up * .08;
  circ(ix, iyy, ir, rg(ix, iyy, ir * .2, ir, ['#6e4a2c', iris, '#1a0d06']));
  g.lineCap = 'round';
  for (let k = 0; k < 80; k++) { const a = hash(k * 2.3) * TAU, r0 = ir * (.3 + .15 * hash(k)), r1 = ir * (.62 + .35 * hash(k * 1.9)); g.strokeStyle = hash(k * 3.7) > .55 ? 'rgba(210,160,110,.28)' : 'rgba(20,8,4,.35)'; g.lineWidth = ew * .012; g.beginPath(); g.moveTo(ix + Math.cos(a) * r0, iyy + Math.sin(a) * r0); g.lineTo(ix + Math.cos(a) * r1, iyy + Math.sin(a) * r1); g.stroke(); }
  circ(ix, iyy, ir * .98, 'rgba(10,4,2,.85)', ew * .05);
  circ(ix, iyy, ir * .42, 'rgba(160,110,70,.25)', ew * .03);
  blob(ix - lx * ir * .35, iyy + ir * .35, ir * .55, ir * .35, 0, '220,170,120', .3);
  circ(ix, iyy, ir * (.34 + .1 * (1 - op)), '#040202');
  g.fillStyle = lg(0, ey - up * 1.2, 0, ey - up * .1, ['rgba(30,14,10,.75)', 'rgba(30,14,10,0)']); g.fillRect(ex - ew * 1.2, ey - up * 1.3, ew * 2.4, up * 1.25);
  rr(ix + lx * ir * .38 - ir * .16, iyy - ir * .55, ir * .3, ir * .34, ir * .08); g.fillStyle = 'rgba(255,255,255,.92)'; g.fill();
  if (glint) { circ(ix + ir * .25, iyy - ir * .1, ir * .2, `rgba(${glint},.7)`); }
  circ(ix - lx * ir * .3, iyy + ir * .32, ir * .07, 'rgba(255,255,255,.55)');
  g.restore();
  curve([lerp(inner, outer, .1), iy + lo * .55], [ex, ey + lo * 1.2], [lerp(inner, outer, .92), oy + lo * .4], ew * .03, `rgba(255,235,225,${.3 + .35 * wet})`);
  ell(inner + sg * ew * .1, iy, ew * .09, ew * .07, 0); g.fillStyle = 'rgba(214,120,120,.8)'; g.fill();
  g.beginPath(); g.moveTo(inner, iy); g.bezierCurveTo(lerp(inner, outer, .3), ey - up * 1.15, lerp(inner, outer, .72), ey - up * 1.05, outer + sg * ew * .06, oy - ew * .02);
  g.strokeStyle = '#0c0606'; g.lineWidth = ew * .085; g.lineJoin = 'round'; g.stroke();
  const lid = u => { const a = 1 - u; return [a * a * a * inner + 3 * a * a * u * lerp(inner, outer, .3) + 3 * a * u * u * lerp(inner, outer, .72) + u * u * u * outer, a * a * a * iy + 3 * a * a * u * (ey - up * 1.15) + 3 * a * u * u * (ey - up * 1.05) + u * u * u * oy]; };
  strands(26, u => lid(u), u => -Math.PI / 2 + sg * (.25 + u * 1.0), (u, h) => ew * (.18 + .26 * u) * (.75 + .4 * h), ew * .026, ['#070404', '#140c0c'], .95, sg * 7);
  const cr = ew * (.34 + .2 * (op - 1) + .06 * top);
  curve([lerp(inner, outer, .08), iy - up - cr * .4], [ex, ey - up * 1.2 - cr], [outer + sg * ew * .08, oy - up * .6 - cr * .3], ew * .045, fsk(sk, 4) + '.5)');
  blob(ex + lx * ew * .2, ey - up * .95 - cr * .55, ew * .55, ew * .14, 0, hexRgb(sk[0]), .3);
  strands(10, u => [lerp(lerp(inner, outer, .3), outer, u), ey + lo * (1.02 - .3 * u)], () => Math.PI / 2 + sg * .5, () => ew * .1, ew * .016, ['#2a1a18'], .55, sg * 9);
  curve([lerp(inner, outer, .15), ey + lo + ew * .28], [ex, ey + lo + ew * .42], [lerp(inner, outer, .85), ey + lo + ew * .22], ew * .03, fsk(sk, 4) + '.22)');
  blob(lerp(inner, ex, .4), ey + lo + ew * .35, ew * .55, ew * .16, sg * .3, hexRgb(sk[3]), .3);
}
function browReal(ex, ey, ew, sg, o) {
  const { worry = 0, frown = 0, browUp = 0, hair = HAIRT.black, thick = 1 } = o;
  const inner = [ex - sg * ew * 1.05 + sg * frown * ew * .18, ey - ew * (1.15 + .55 * worry + .35 * browUp - .35 * frown)];
  const arch = [ex + sg * ew * .25, ey - ew * (1.45 + .15 * worry + .45 * browUp - .2 * frown)];
  const tail = [ex + sg * ew * 1.25, ey - ew * (1.05 + .25 * browUp - .1 * worry)];
  const P = u => { const a = 1 - u; return [a * a * inner[0] + 2 * a * u * arch[0] + u * u * tail[0], a * a * inner[1] + 2 * a * u * arch[1] + u * u * tail[1]]; };
  for (let k = 0; k < 2; k++) strands(70, (u, h) => { const [x, y] = P(u); return [x, y + (h - .5) * ew * .26 * thick * (1 - u * .6)]; },
    (u, h) => u < .25 ? -Math.PI / 2 + sg * (.3 + u * 2) : sg > 0 ? -.25 + u * .35 + (h - .5) * .3 : Math.PI + .25 - u * .35 - (h - .5) * .3,
    (u, h) => ew * (.2 + .12 * h) * (1 - u * .35), ew * .03 * thick, k ? [hair[2], hair[1]] : [hair[0], hair[1]], k ? .45 : .85, sg * 13 + k * 7);
  if (frown > .2) for (let k = 0; k < 2; k++) curve([ex - sg * ew * (1.3 + k * .12), ey - ew * 1.3], [ex - sg * ew * (1.4 + k * .1), ey - ew * 1.6], [ex - sg * ew * (1.35 + k * .1), ey - ew * 1.95], ew * .035, `rgba(60,30,25,${.35 * frown})`);
}
function mouthReal(cx, my, mw, sk, o) {
  const { mouth = 0, smile = 0, sad = 0, press = 0, lx = -1, female = 0, pale = 0, lipCol } = o;
  const corner = my - mw * (.12 * smile - .14 * sad), op = mouth * mw * .45, th = 1 - .6 * press;
  const lip = lipCol || (pale ? '#a08080' : female ? '#b25a5c' : '#9c5a50');
  blob(cx, my + mw * .05, mw * 1.25, mw * .6, 0, hexRgb(sk[3]), .12);
  for (const sg of [-1, 1]) blob(cx + sg * mw * 1.05, corner + mw * .05, mw * .18, mw * .22, 0, hexRgb(sk[4]), .35);
  if (op > 1) { g.beginPath(); g.moveTo(cx - mw * .92, corner); g.quadraticCurveTo(cx, my - op * .25, cx + mw * .92, corner); g.quadraticCurveTo(cx, my + op * 1.2, cx - mw * .92, corner); g.fillStyle = '#1c070a'; g.fill();
    g.save(); g.clip(); rr(cx - mw * .5, my - op * .3, mw, op * .45, mw * .05); g.fillStyle = 'rgba(225,215,200,.75)'; g.fill(); blob(cx, my + op * .8, mw * .5, op * .4, 0, '150,60,70', .6); g.restore(); }
  const ut = mw * .2 * th, lt = mw * .28 * th;
  g.beginPath(); g.moveTo(cx - mw, corner); g.bezierCurveTo(cx - mw * .55, my - ut * .8 - op * .3, cx - mw * .2, my - ut * 1.25 - op * .3, cx, my - ut * .95 - op * .3);
  g.bezierCurveTo(cx + mw * .2, my - ut * 1.25 - op * .3, cx + mw * .55, my - ut * .8 - op * .3, cx + mw, corner);
  g.bezierCurveTo(cx + mw * .5, my - op * .3 + ut * .1, cx - mw * .5, my - op * .3 + ut * .1, cx - mw, corner); g.closePath(); g.fillStyle = lg(0, my - ut, 0, my, [mixHex(lip, sk[2], .35), mixHex(lip, '#3a1414', .35)]); g.fill();
  g.beginPath(); g.moveTo(cx - mw * .92, corner + mw * .02); g.bezierCurveTo(cx - mw * .5, my + op + lt * .1, cx + mw * .5, my + op + lt * .1, cx + mw * .92, corner + mw * .02);
  g.bezierCurveTo(cx + mw * .55, my + op + lt * 1.35, cx - mw * .55, my + op + lt * 1.35, cx - mw * .92, corner + mw * .02); g.closePath(); g.fillStyle = lg(0, my + op, 0, my + op + lt * 1.3, [mixHex(lip, '#3a1414', .2), lip, mixHex(lip, sk[3], .4)]); g.fill();
  blob(cx + lx * mw * .25, my + op + lt * .55, mw * .3, lt * .22, 0, '255,235,225', .4);
  for (let k = 0; k < 7; k++) { const u = (k + .5) / 7 - .5; curve([cx + u * mw * 1.4, my + op + lt * .2], [cx + u * mw * 1.5, my + op + lt * .7], [cx + u * mw * 1.35, my + op + lt * 1.1], mw * .01, 'rgba(80,30,30,.18)'); }
  g.beginPath(); g.moveTo(cx - mw * 1.02, corner); g.bezierCurveTo(cx - mw * .5, my - op * .1 + mw * .02, cx + mw * .5, my - op * .1 + mw * .02, cx + mw * 1.02, corner); g.strokeStyle = 'rgba(30,8,10,.85)'; g.lineWidth = mw * .045; g.stroke();
  for (const sg of [-1, 1]) curve([cx + sg * mw * .16, my - ut * 1.2 - op * .3], [cx + sg * mw * .2, my - mw * .45], [cx + sg * mw * .12, my - mw * .72], mw * .05, fsk(sk, 4) + '.14)');
  blob(cx, my - mw * .5, mw * .12, mw * .28, 0, hexRgb(sk[0]), .18);
  blob(cx, my + op + lt * 1.7, mw * .7, mw * .2, 0, hexRgb(sk[4]), .38);
}
function noseReal(cx, ny, nw, sk, o) {
  const { lx = -1, top = 0, turn = 0, up = 0 } = o, t3 = turn * nw * .5;
  blob(cx - lx * nw * .5 + t3, ny - nw * 1.2, nw * .45, nw * 1.5, 0, hexRgb(sk[3]), .4);
  blob(cx + lx * nw * .12 + t3 * .5, ny - nw * 1.3, nw * .16, nw * 1.25, 0, hexRgb(sk[0]), .42);
  blob(cx + t3, ny - nw * .05, nw * .55, nw * .45, 0, sk[5], .22);
  blob(cx + lx * nw * .15 + t3, ny - nw * .12, nw * .2, nw * .14, 0, '255,240,230', .45);
  for (const sg of [-1, 1]) { const wx = cx + sg * nw * (.78 - sg * turn * .15) + t3;
    curve([wx - sg * nw * .05, ny - nw * .45], [wx + sg * nw * .22, ny - nw * .1], [wx - sg * nw * .02, ny + nw * .2], nw * .05, fsk(sk, 4) + `${sg === lx ? .25 : .4})`);
    blob(wx - sg * nw * .02, ny - nw * .05, nw * .22, nw * .3, 0, sg === lx ? hexRgb(sk[1]) : hexRgb(sk[3]), .4);
    ell(cx + sg * nw * .32 + t3, ny + nw * (.2 - .08 * up), nw * .19, nw * (.08 + .1 * Math.max(0, up)), sg * .35); g.fillStyle = fsk(sk, 4) + '.9)'; g.fill(); }
  blob(cx - lx * nw * .35 + t3, ny + nw * (.55 + .3 * top), nw * (.8 - .2 * top), nw * (.22 + .25 * top), lx * .25, hexRgb(sk[4]), .45 + .2 * top);
  for (const sg of [-1, 1]) { const a = sg === lx ? .14 : .3;
    curve([cx + sg * nw * 1.0 + t3, ny - nw * .05], [cx + sg * nw * 1.6 + t3, ny + nw * 1.0], [cx + sg * nw * 1.75 + t3, ny + nw * 2.1], nw * .22, fsk(sk, 4) + `${a * .55})`);
    curve([cx + sg * nw * 1.12 + t3, ny - nw * .1], [cx + sg * nw * 1.75 + t3, ny + nw * .9], [cx + sg * nw * 1.9 + t3, ny + nw * 1.9], nw * .1, fsk(sk, 0) + `${.18 * (sg === lx ? 1.5 : .5)})`); }
}
// a head, front-on; turn shifts the features for a near three-quarter. Returns where the features are
function portrait(x, y, r, o = {}) {
  const sk = SKT[o.skin || 'morena'], { lx = -1, top = 0, turn = 0, age = 0, female = 0, t = 0, rim = null, sweat = 0, tear = 0, hair = 'short', hc = HAIRT.black,
    hood = 0, wetHair = 0, pale = 0, flush = 0, jaw = female ? .92 : 1.04, rot = 0, blink = 1, keyA = 1, beard = female ? 0 : .5, stubble = 0, mustache = 0 } = o;
  const w = r * (female ? .7 : .76), cx = x + turn * w * .22, EY = y - r * .02, EW = w * .21, NY = y + r * .34, NW = w * .14, MY = y + r * .57, MW = w * (.31 + .03 * (o.smile || 0));
  const EX = sg => cx + sg * w * .37 * (1 - sg * turn * .2);
  const bp = (t + hash(Math.floor(o.seed || 1)) * 3) % 4.3, blinkK = blink ? Math.max(0, 1 - Math.abs(bp - .1) / .09) : 0;
  g.save(); if (rot) { g.translate(x, y + r); g.rotate(rot); g.translate(-x, -y - r); }
  if (hood) hoodBack(x, y, r, w, o);
  for (const sg of [-1, 1]) if (!hood) earReal(x + sg * w * (.98 - .1 * sg * turn), EY + r * .12, r, sg, sk, lx);
  const NK = () => { g.beginPath(); g.moveTo(x - w * .5, y + r * .45); g.quadraticCurveTo(x - w * .46, y + r * 1.1, x - w * .7, y + r * 1.55); g.lineTo(x + w * .7, y + r * 1.55); g.quadraticCurveTo(x + w * .46, y + r * 1.1, x + w * .5, y + r * .45); g.closePath(); };
  NK(); g.fillStyle = lg(x - w * .6, 0, x + w * .6, 0, lx < 0 ? [sk[2], sk[3], sk[4]] : [sk[4], sk[3], sk[2]]); g.fill();
  g.save(); NK(); g.clip(); g.fillStyle = lg(0, y + r * .7, 0, y + r * 1.3, [fsk(sk, 4) + '.9)', fsk(sk, 4) + '0)']); g.fillRect(x - w, y + r * .6, w * 2, r * .8);
  for (const sg of [-1, 1]) curve([x + sg * w * .38, y + r * .75], [x + sg * w * .25, y + r * 1.15], [x + sg * w * .08, y + r * 1.5], w * .09, fsk(sk, sg === lx ? 1 : 4) + '.35)');
  if (age > .3) for (let k = 0; k < 3; k++) curve([x - w * .4, y + r * (1.05 + k * .12)], [x, y + r * (1.12 + k * .12)], [x + w * .4, y + r * (1.05 + k * .12)], r * .01, fsk(sk, 4) + `${.3 * age})`);
  g.restore();
  headShape(x, y, r, w, turn, jaw); g.fillStyle = rg(x + lx * w * .4, y - r * .3, r * .1, r * 1.45, [sk[1], sk[2], sk[3]]); g.fill();
  g.save(); headShape(x, y, r, w, turn, jaw); g.clip();
  g.fillStyle = lg(0, y - r, 0, y + r, ['rgba(235,200,120,.14)', 'rgba(235,200,120,0)', 'rgba(220,90,80,.12)', 'rgba(220,90,80,.1)', `rgba(110,120,140,${.08 + .14 * beard})`]); g.fillRect(x - w * 1.2, y - r * 1.2, w * 2.4, r * 2.4);
  if (stubble > 0) for (let i = 0; i < 1600; i++) { const a = hash(i * 1.9) * Math.PI, q = .5 + .48 * hash(i * 3.3), px = cx + Math.cos(a) * w * .85 * q, py = y + r * .25 + Math.sin(a) * r * .72 * q; if (Math.abs(px - cx) < MW * 1.1 && py > MY - r * .1 && py < MY + r * .12) continue; g.fillStyle = `rgba(${stubble > .6 ? '200,200,200' : '40,40,52'},${.18 * stubble})`; g.fillRect(px, py, 1.3, 1.3); }
  g.fillStyle = lg(x - lx * w * 1.05, 0, x + lx * w * .15, 0, [fsk(sk, 4) + '.88)', fsk(sk, 4) + '.5)', fsk(sk, 4) + '.12)', fsk(sk, 4) + '0)']); g.fillRect(x - w * 1.2, y - r * 1.2, w * 2.4, r * 2.4);
  if (top > 0) { g.fillStyle = lg(0, y - r, 0, y + r, [`rgba(255,250,240,${.12 * top})`, 'rgba(0,0,0,0)', fsk(sk, 4) + `${.45 * top})`]); g.fillRect(x - w * 1.2, y - r * 1.2, w * 2.4, r * 2.4); }
  blob(cx + lx * w * .2, y - r * .58, w * .7, r * .3, 0, hexRgb(sk[0]), .45 * keyA);
  for (const sg of [-1, 1]) { const lit = sg === lx;
    blob(x + sg * w * .88, y - r * .3, w * .3, r * .32, 0, hexRgb(sk[4]), lit ? .25 : .45);
    blob(EX(sg), EY - r * .02, w * .32, r * .17, 0, hexRgb(sk[4]), .3 + .45 * top + .15 * age);
    blob(EX(sg) + sg * w * .14, y + r * .18, w * .27, r * .12, sg * .4, hexRgb(lit ? sk[0] : sk[2]), lit ? .55 * keyA : .2);
    blob(EX(sg) + sg * w * .26, y + r * .44, w * .3, r * .26, sg * .3, hexRgb(sk[3]), (lit ? .12 : .2) + .15 * age);
    blob(EX(sg) + sg * w * .04, y + r * .28, w * .3, r * .16, 0, sk[5], (female ? .18 : .1) + .25 * flush - .1 * pale); }
  blob(cx, y - r * .2, w * .55, r * .08, 0, hexRgb(sk[0]), .25 * keyA);
  g.fillStyle = lg(0, y + r * .7, 0, y + r * 1.05, [fsk(sk, 4) + '0)', fsk(sk, 4) + '.55)']); g.fillRect(x - w * 1.1, y + r * .7, w * 2.2, r * .4);
  blob(cx + lx * w * .1, y + r * .84, w * .25, r * .09, 0, hexRgb(sk[0]), .35 * keyA);
  if (age > 0) { for (let k = 0; k < 5; k++) curve([cx - w * .5, y - r * (.38 + k * .08)], [cx, y - r * (.43 + k * .08) + Math.sin(k) * r * .02], [cx + w * .5, y - r * (.38 + k * .08)], r * .008, fsk(sk, 4) + `${.35 * age})`);
    for (const sg of [-1, 1]) { for (let k = 0; k < 4; k++) curve([EX(sg) + sg * EW * 1.05, EY - EW * .3 + k * EW * .3], [EX(sg) + sg * EW * 1.4, EY + k * EW * .35], [EX(sg) + sg * EW * 1.65, EY - EW * .1 + k * EW * .45], r * .007, fsk(sk, 4) + `${.4 * age})`);
      curve([cx + sg * w * .3, y + r * .62], [cx + sg * w * .4, y + r * .75], [cx + sg * w * .34, y + r * .88], r * .012, fsk(sk, 4) + `${.4 * age})`);
      for (let k = 0; k < 6; k++) circ(EX(sg) + sg * w * (.1 + .3 * hash(k * sg + 5)), y + r * (.15 + .4 * hash(k * 3 + sg)), r * .012 * hash(k), `rgba(120,70,50,${.35 * age})`); } }
  g.globalCompositeOperation = 'overlay'; g.globalAlpha = .45; g.drawImage(PORE, x - w * 1.1, y - r * 1.1, w * 2.2, r * 2.2); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  if (pale > 0) { g.fillStyle = `rgba(190,200,210,${.3 * pale})`; g.fillRect(x - w * 1.2, y - r * 1.2, w * 2.4, r * 2.4); }
  noseReal(cx, NY, NW, sk, { lx, top, turn, up: o.up || 0 });
  mouthReal(cx, MY, MW, sk, { ...o, lx, female, pale });
  if (mustache) { g.fillStyle = hc[1]; g.beginPath(); g.moveTo(cx - MW * 1.15, MY + r * .02); g.quadraticCurveTo(cx - MW * .5, MY - r * .11, cx, MY - r * .07); g.quadraticCurveTo(cx + MW * .5, MY - r * .11, cx + MW * 1.15, MY + r * .02); g.quadraticCurveTo(cx, MY - r * .03, cx - MW * 1.15, MY + r * .02); g.fill(); strands(40, u => [cx + (u - .5) * MW * 2, MY - r * .07 + Math.abs(u - .5) * r * .05], u => Math.PI / 2 + (u - .5) * .9, () => r * .05, r * .006, [hc[2], hc[3]], .6, 77); }
  for (const sg of [-1, 1]) { eyeReal(EX(sg), EY, EW, sg, { ...o, sk, lx, top, blinkK }); browReal(EX(sg), EY, EW, sg, { ...o, hair: o.browHair || hc, thick: o.browThick || 1 }); }
  if (rim) { g.globalCompositeOperation = 'screen'; g.translate(-lx * r * .04, 0); headShape(x, y, r, w, turn, jaw); g.lineWidth = r * .04; g.strokeStyle = rim; g.filter = `blur(${5 * SC}px)`; g.stroke(); g.filter = 'none'; g.translate(lx * r * .04, 0); g.globalCompositeOperation = 'source-over'; }
  g.restore();
  headShape(x, y, r, w, turn, jaw); g.strokeStyle = fsk(sk, 4) + '.5)'; g.lineWidth = r * .008; g.stroke();
  if (tear > 0) { const sg = o.tearSide || 1, ex = EX(sg) - sg * EW * .75, p = o.tearP ?? ss(((t * .22) % 1) * 1.15), len = r * (.15 + .55 * p);
    g.save(); g.globalAlpha = tear; g.lineCap = 'round';
    g.beginPath(); g.moveTo(ex, EY + EW * .25); g.bezierCurveTo(ex - sg * r * .03, EY + len * .4, ex + sg * r * .04, EY + len * .7, ex + sg * r * .02, EY + len); g.strokeStyle = 'rgba(220,235,255,.35)'; g.lineWidth = r * .022; g.stroke(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = r * .006; g.stroke();
    const dx = ex + sg * r * .02, dy = EY + len; circ(dx, dy, r * .025, 'rgba(230,240,255,.8)'); circ(dx - r * .008, dy - r * .008, r * .008, '#fff'); g.restore(); }
  // rain on the face: beads that catch the light (frozen in place when time stops)
  if (sweat > 0) for (let i = 0; i < 14; i++) { const sx = cx + (hash(i * 3.7) - .5) * w * 1.5, sy = y - r * (.5 - 1.1 * hash(i * 5.3)), sr = r * (.01 + .018 * hash(i * 2.9));
    g.save(); g.globalAlpha = sweat; circ(sx, sy, sr, 'rgba(255,240,230,.3)'); circ(sx - sr * .35, sy - sr * .35, sr * .35, 'rgba(255,255,255,.95)'); circ(sx + sr * .2, sy + sr * .5, sr * .6, fsk(sk, 4) + '.25)'); g.restore(); }
  if (hood) hoodFront(x, y, r, w, o); else hairReal(x, y, r, w, { ...o, hair, hc, lx, sk, wetHair });
  g.restore();
  return { eyes: [[EX(-1), EY], [EX(1), EY]], ew: EW, nose: [cx, NY], mouth: [cx, MY], w };
}
function hairReal(x, y, r, w, o) {
  const { hair = 'short', hc = HAIRT.black, lx = -1, wetHair = 0 } = o;
  if (hair === 'bald') { blob(x + lx * w * .3, y - r * .8, w * .5, r * .2, 0, '255,250,240', .3); strands(200, (u, h) => [x + (u - .5) * w * 2.1, y - r * (.1 + .3 * h)], u => u < .5 ? Math.PI + .3 : -.3, () => r * .06, r * .006, hc, .6, 5); return; }
  const P = () => { g.beginPath(); g.moveTo(x - w * 1.02, y + r * .02); g.bezierCurveTo(x - w * 1.18, y - r * 1.48, x + w * 1.18, y - r * 1.48, x + w * 1.02, y + r * .02); g.lineTo(x + w * .93, y - r * .28);
    for (let i = 0; i <= 14; i++) { const u = 1 - i / 14; g.lineTo(x + lerp(-w * .9, w * .9, u), y - r * (.6 + .07 * Math.sin(u * Math.PI)) + (hash(i * 3.3) - .5) * r * (.03 + .1 * wetHair)); } g.lineTo(x - w * .93, y - r * .28); g.closePath(); };
  P(); g.fillStyle = rg(x + lx * w * .3, y - r * 1.0, r * .05, r * 1.15, [hc[2], hc[1], hc[0]]); g.fill();
  g.save(); P(); g.clip();
  strands(1100, (u, h) => [x + (u - .5) * w * 2.2, y - r * (.25 + 1.2 * h)], (u, h) => -Math.PI / 2 + (u - .5) * 1.6 + (h - .5) * .5, (u, h) => r * (.05 + .08 * h), r * .008, [hc[0], hc[1], hc[2]], .7, 3);
  blob(x + lx * w * .35, y - r * 1.05, w * .55, r * .14, lx * .3, hexRgb(hc[3]), .35 + .3 * wetHair);
  g.restore();
  // wet fringe: clumped strands hanging over the forehead
  strands(80 + 60 * wetHair, u => [x + (u - .5) * w * 1.8, y - r * (.62 - .06 * Math.sin(u * Math.PI))], u => Math.PI / 2 + (u - .5) * .4, (u, h) => r * (.04 + .12 * wetHair) * h, r * (.008 + .006 * wetHair), [hc[0], hc[1]], .7, 9);
}
// a raincoat hood: the back of it behind the head, the opening around the face in front, drops on the plastic
function hoodBack(x, y, r, w, o) { const c = o.coat || ['#3a4a3e', '#24302a', '#0e1410'];
  g.beginPath(); g.ellipse(x, y - r * .1, w * 1.42, r * 1.35, 0, 0, TAU); g.fillStyle = rg(x + (o.lx || -1) * w * .5, y - r * .7, r * .1, r * 1.5, c); g.fill(); }
function hoodFront(x, y, r, w, o) { const c = o.coat || ['#3a4a3e', '#24302a', '#0e1410'];
  g.save(); g.beginPath(); g.ellipse(x, y - r * .1, w * 1.42, r * 1.35, 0, 0, TAU); g.ellipse(x, y + r * .02, w * 1.08, r * 1.08, 0, 0, TAU); g.fillStyle = rg(x + (o.lx || -1) * w * .5, y - r * .7, r * .1, r * 1.5, c); g.fill('evenodd');
  g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = r * .03; g.beginPath(); g.ellipse(x, y + r * .02, w * 1.08, r * 1.08, 0, Math.PI * 1.05, Math.PI * 1.95); g.stroke();
  for (let k = 0; k < 6; k++) curve([x + (k - 2.5) * w * .4, y - r * 1.3], [x + (k - 2.5) * w * .5, y - r * .6], [x + (k - 2.5) * w * .55, y + r * .2], r * .025, k % 2 ? 'rgba(255,255,255,.08)' : 'rgba(0,0,0,.2)');
  for (let i = 0; i < 26; i++) { const a = hash(i * 2.1) * TAU, q = 1.12 + .25 * hash(i * 3.3), dx = x + Math.cos(a) * w * q, dy = y - r * .1 + Math.sin(a) * r * q * .95; if (Math.sin(a) > .3) continue; circ(dx, dy, r * .016, 'rgba(220,235,245,.35)'); circ(dx - r * .005, dy - r * .005, r * .006, 'rgba(255,255,255,.9)'); }
  g.restore(); }

// head and shoulders in clothes. wear: jacket (a dark rain jacket with a zip), shirt (a polo), raincoat (the old man), blouse. s = shoulder width
function bustReal(x, y, s, o = {}) {
  const { wear = 'jacket', lx = -1, t = 0, breathe = 1, col } = o, br = Math.sin(t * 1.7) * s * .006 * breathe, r = s * .29, hy = y - s * .9 + br;
  const C_ = col || { jacket: ['#3c4250', '#232833', '#0c0e14'], shirt: ['#d8d2c4', '#a8a296', '#5e5a52'], raincoat: ['#4a5a4c', '#2c3a30', '#101812'], blouse: ['#b07a8a', '#80505e', '#40242e'], vest: ['#c86a2a', '#984a1a', '#4a2008'] }[wear];
  const P = () => { g.beginPath(); g.moveTo(x - s * .17, y - s * .52 + br); g.quadraticCurveTo(x - s * .48, y - s * .52 + br, x - s * .55, y - s * .3 + br); g.quadraticCurveTo(x - s * .62, y + s * .15, x - s * .64, y + s * .9); g.lineTo(x + s * .64, y + s * .9); g.quadraticCurveTo(x + s * .62, y + s * .15, x + s * .55, y - s * .3 + br); g.quadraticCurveTo(x + s * .48, y - s * .52 + br, x + s * .17, y - s * .52 + br); g.closePath(); };
  P(); g.fillStyle = lg(x - s * .6, 0, x + s * .6, 0, lx < 0 ? C_ : [...C_].reverse()); g.fill();
  g.save(); P(); g.clip();
  for (let k = 0; k < 11; k++) { const fx = x + (k - 5) * s * .11; curve([fx, y - s * .4], [fx + Math.sin(k * 2.1) * s * .05, y + s * .2], [fx + (k - 5) * s * .02, y + s * .9], s * (.012 + .012 * hash(k)), hash(k * 3) > .5 ? 'rgba(0,0,0,.2)' : 'rgba(255,255,255,.09)'); }
  if (wear === 'jacket' || wear === 'raincoat') { g.fillStyle = 'rgba(255,255,255,.07)'; for (let k = 0; k < 4; k++) { ell(x + (k - 1.5) * s * .3, y + s * (.1 + .1 * k), s * .06, s * .25, .3); g.fill(); }
    for (let i = 0; i < 60; i++) { const px = x + (hash(i * 1.7) - .5) * s * 1.2, py = y - s * .4 + hash(i * 2.9) * s * 1.3; circ(px, py, s * .008, 'rgba(220,235,245,.35)'); circ(px - s * .002, py - s * .002, s * .003, 'rgba(255,255,255,.85)'); } }
  if (wear === 'jacket') { line([[x + s * .02, y - s * .4], [x + s * .02, y + s * .9]], s * .012, '#0a0a0c'); for (let k = 0; k < 30; k++) line([[x + s * .01, y - s * .38 + k * s * .045], [x + s * .03, y - s * .38 + k * s * .045]], s * .004, 'rgba(180,180,190,.6)'); }
  if (wear === 'raincoat') for (let k = 0; k < 4; k++) circ(x + s * .05, y - s * .25 + k * s * .28, s * .025, '#1a1a14');
  for (const sg of [-1, 1]) blob(x + sg * s * .45, y, s * .25, s * .5, 0, '0,0,0', .3);
  g.restore();
  P(); g.strokeStyle = 'rgba(8,8,12,.6)'; g.lineWidth = s * .005; g.stroke();
  if (wear === 'jacket' || wear === 'raincoat') for (const sg of [-1, 1]) { path([[x + sg * s * .03, y - s * .52 + br], [x + sg * s * .24, y - s * .56 + br], [x + sg * s * .2, y - s * .3 + br]]); g.closePath(); g.fillStyle = C_[1]; g.fill(); g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = s * .006; g.stroke(); }
  if (wear === 'shirt') for (const sg of [-1, 1]) { path([[x, y - s * .44 + br], [x + sg * s * .2, y - s * .53 + br], [x + sg * s * .22, y - s * .4 + br], [x + sg * s * .03, y - s * .32 + br]]); g.closePath(); g.fillStyle = C_[0]; g.fill(); g.strokeStyle = 'rgba(10,8,14,.5)'; g.lineWidth = s * .004; g.stroke(); }
  const head = portrait(x, hy, r, { ...o, t, lx });
  return { head, hx: x, hy, r };
}
