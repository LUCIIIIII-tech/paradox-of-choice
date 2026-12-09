// The 3AM Handbook, Advisory 001: 5-second look sample, v4 (detail pass, see STYLE-SPEC.md). Frame = render(t).
import { lerp, seg, ss, eo, eio, mulberry } from '/core/lib.js';

const INK = '#2A2A38', W = '#F2F2F2', RED = '#E1251B', YEL = '#FFD23F', CCTV = '#39FF88';
const FONT = "'Montserrat', sans-serif", FPS = 30;
const out = document.getElementById('c'), octx = out.getContext('2d');
const mk = () => { const c = document.createElement('canvas'); c.width = 1920; c.height = 1080; return c; };
const SC = mk(), ctx = SC.getContext('2d');
const TR = mk(), tr = TR.getContext('2d'), TC = mk(), tc = TC.getContext('2d');
const BL = document.createElement('canvas'); BL.width = 480; BL.height = 270; const bl = BL.getContext('2d');
function bloom() {
  bl.filter = 'brightness(.78) contrast(4.2)'; bl.drawImage(SC, 0, 0, 480, 270); bl.filter = 'none';
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = .3; ctx.filter = 'blur(16px)'; ctx.drawImage(BL, 0, 0, 1920, 1080); ctx.restore();
}

const T = await (await fetch('timing.json')).json();
const wt = i => T.words[i].t;
const C1 = wt(7), C2 = wt(12), KEYS = wt(16), C3 = wt(20);   // "at", "and", "keys", "do"
const GLITCH = 9 / FPS;
window.DUR = T.dur;
window.EV = [{ t: C1, type: 'cut' }, { t: C2, type: 'cut' }, { t: KEYS, type: 'clink' }, { t: KEYS + .09, type: 'clink2' },
  { t: C3, type: 'glitch', dur: GLITCH }, { t: C3, type: 'thud' }];
const PHRASES = [[0, 6], [7, 11], [12, 19], [20, 22]];

/* ---------- drawing helpers ---------- */
const P = d => new Path2D(d);
function S(d, fill, o = {}) {
  const p = typeof d === 'string' ? P(d) : d;
  if (fill) { ctx.fillStyle = fill; ctx.fill(p); }
  if (o.ink !== 0) { ctx.strokeStyle = o.ink || INK; ctx.lineWidth = o.lw || 4; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(p); }
  return p;
}
const box = (x, y, w, h, r = 0) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p; };
const ell = (x, y, a, b, r = 0) => { const p = new Path2D(); p.ellipse(x, y, a, b, r, 0, 7); return p; };
function within(p, fn) { ctx.save(); ctx.clip(p); fn(); ctx.restore(); }
function lg(x0, y0, x1, y1, ...st) { const g = ctx.createLinearGradient(x0, y0, x1, y1); st.forEach((c, i) => g.addColorStop(i / (st.length - 1), c)); return g; }
function rg(x, y, r, ...st) { const g = ctx.createRadialGradient(x, y, 0, x, y, r); st.forEach((c, i) => g.addColorStop(i / (st.length - 1), c)); return g; }
function tint(col, mode = 'multiply', a = 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = mode; ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(0, 0, 1920, 1080); ctx.restore(); }
function cam(z, fx, fy, cx = 960, cy = 540) { ctx.translate(cx, cy); ctx.scale(z, z); ctx.translate(-fx, -fy); }
const seg7 = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
function digit(n, x, y, h, col) {
  const w = h * .55, th = h * .11, s = seg7[n], m = (a, b, c, d) => { ctx.fillStyle = col; ctx.fillRect(x + a, y + b, c, d); };
  if (s.includes('a')) m(th, 0, w - 2 * th, th); if (s.includes('g')) m(th, h / 2 - th / 2, w - 2 * th, th); if (s.includes('d')) m(th, h - th, w - 2 * th, th);
  if (s.includes('f')) m(0, th, th, h / 2 - th); if (s.includes('b')) m(w - th, th, th, h / 2 - th);
  if (s.includes('e')) m(0, h / 2 + th / 2 - 1, th, h / 2 - th); if (s.includes('c')) m(w - th, h / 2 + th / 2 - 1, th, h / 2 - th);
}

/* ---------- the dog ---------- */
const DOG = {
  far: P('M36-136L60-66C62-56 64-48 70-40C76-28 84-22 98-16C112-12 122-8 120-2C118 2 112 2 108 2L62 2C56-6 56-12 58-20L52-46C48-54 46-60 44-68L28-120Z'),
  farHind: P('M-40-30C-16-26 8-22 24-16C36-12 40-6 36 0L-20 0Z'),
  tail: P('M-150-92C-188-72-206-42-234-24C-260-10-276-10-286-3C-274 6-238 5-206-5C-174-16-148-42-134-62Z'),
  body: P('M-140 0C-172-30-172-84-146-118C-122-156-86-206-38-250C-24-266-10-286 4-302L64-262C72-244 82-214 78-190C74-168 62-150 56-128L52-60C52-52 54-46 56-40C60-28 66-22 78-16C92-12 100-8 98-2C96 0 92 0 90 0L44 0C38-6 38-12 40-20L34-46C30-52 30-58 30-64L22-122C18-134 8-132 0-128C-10-122-18-112-22-100C-24-92-22-84-26-74C-30-62-40-50-56-40C-50-32-30-26-10-20C6-16 14-10 12-2C12 0 8 0 6 0L-112 0Z'),
  head: P('M-46 44C-54-14-30-58 14-62C36-63 46-52 58-36L112-29C124-28 129-20 128-10L125 8C123 17 112 21 100 21L60 23C48 27 44 34 42 40L-44 40Z'),
  headLine: P('M-46 44C-54-14-30-58 14-62C36-63 46-52 58-36L112-29C124-28 129-20 128-10L125 8C123 17 112 21 100 21L60 23C48 27 44 34 42 40'),
  ear: P('M-34-30Q-52-84-44-114Q-2-94 22-56Z'),
  pivot: [15, -272],
};
function dog(x, y, s, a) {
  const IK = '#2A2A38', lw = 4.4 / s;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // thin soft glow round the silhouette
  ctx.save(); ctx.shadowColor = 'rgba(255,255,255,.9)'; ctx.shadowBlur = 13; ctx.fillStyle = '#fff';
  for (const p of [DOG.far, DOG.farHind, DOG.tail, DOG.body]) ctx.fill(p);
  ctx.translate(DOG.pivot[0], DOG.pivot[1]); ctx.rotate(a); ctx.fill(DOG.head); ctx.fill(DOG.ear); ctx.restore();

  S(DOG.farHind, '#8A5A30', { ink: IK, lw });
  S(DOG.far, lg(0, -150, 0, 0, '#6A4122', '#A97440'), { ink: IK, lw });
  S('M100-2l1-10M110-2l0-9', 0, { ink: IK, lw: lw * .55 });
  S(DOG.tail, lg(-250, 0, -120, 0, '#2E2220', '#8A5A30'), { ink: IK, lw });
  within(DOG.tail, () => strokes(9, 44, -280, -60, -130, 6, 2.7, 20, 'rgba(20,14,14,.5)', 1.3));
  S(DOG.body, lg(-160, -280, 60, 20, '#D59A5A', '#C4843F', '#A4652C'), { ink: 0 });
  within(DOG.body, () => {
    // saddle with a ragged lower edge
    S('M-200-34C-160-82-118-108-78-146C-46-176-14-196 12-216L40-262L70-330L-90-340L-240-130Z', lg(-150, -280, -20, -110, '#3F3030', '#231B1E'), { ink: 0 });
    { const fr = mulberry(41); ctx.save(); ctx.strokeStyle = '#2B2124'; ctx.lineWidth = 2.6; ctx.lineCap = 'round'; for (let i = 0; i < 70; i++) { const u = fr(), x = lerp(-176, 10, u), y = lerp(-64, -214, Math.pow(u, .86)) - 4, l = 8 + fr() * 13, an = 1.05 + (fr() - .5) * .5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(an) * l, y + Math.sin(an) * l); ctx.stroke(); } ctx.restore(); }
    strokes(21, 90, -170, -280, 30, -90, .95, 20, 'rgba(120,96,92,.5)', 1.1);
    // cream chest with tufts
    // tan legs, cream forechest and throat
    S('M72-268C48-238 38-192 44-150L38-136L46-122L40-104L46-84L42-62L40 10L106 10L104-268Z', lg(30, -260, 80, 0, '#F3D9B0', '#E2BE90'), { ink: 0 });
    strokes(22, 60, 40, -250, 76, -140, 1.5, 22, 'rgba(160,112,70,.55)', 1.1);
    S('M-120 2C-90-14-50-24-20-20L14 2Z', '#E2BE90', { ink: 0 });
    // muscle masses: shoulder, ribcage, thigh, forearm
    soft(ell(14, -176, 40, 48, .4), 'rgba(255,218,170,.42)', 12);
    soft(ell(-74, -128, 46, 28, -.6), 'rgba(70,34,22,.2)', 12);
    soft(ell(-96, -82, 56, 42), 'rgba(255,214,160,.46)', 15);
    soft('M-30-108C-34-84-40-62-58-42L-30-30L-6-60L-10-110Z', 'rgba(60,28,20,.42)', 8);
    soft('M-170 8C-150-22-110-34-60-30L-12 8Z', 'rgba(70,34,22,.34)', 10);
    soft('M2-126C-6-110-20-104-22-92L10-96L24-124Z', 'rgba(50,22,16,.5)', 7);
    soft('M24-122L34-46L40-46L34-124Z', 'rgba(70,34,22,.4)', 4);
    strokes(23, 90, -160, -130, -30, -8, 1.9, 18, 'rgba(104,62,30,.5)', 1.1);
    strokes(26, 36, 24, -128, 50, -60, 1.6, 14, 'rgba(120,76,40,.45)', 1);
  });
  S(DOG.body, 0, { ink: IK, lw });
  const AL = 'rgba(42,42,56,.62)';
  S('M-26-234C-2-214 28-192 56-176', 0, { ink: 'rgba(42,42,56,.3)', lw: lw * .5 });           // shoulder blade
  S('M-6-200C-16-172-8-148 10-132', 0, { ink: AL, lw: lw * .55 });                            // triceps
  S('M-82-160C-70-140-52-124-30-116', 0, { ink: 'rgba(42,42,56,.3)', lw: lw * .5 });          // last rib
  S('M-26-100C-60-122-108-124-138-98', 0, { ink: AL, lw: lw * .6 });                          // thigh
  S('M-116-122C-98-104-94-84-104-62', 0, { ink: 'rgba(42,42,56,.3)', lw: lw * .5 });          // hip
  S('M-32-90C-24-80-26-68-36-60', 0, { ink: AL, lw: lw * .55 });                              // stifle
  S('M-112-2C-108-14-92-26-62-34', 0, { ink: AL, lw: lw * .6 });                              // hock and metatarsus
  S('M-118-16C-112-10-112-6-116-2', 0, { ink: 'rgba(42,42,56,.4)', lw: lw * .45 });
  S('M34-118L38-68', 0, { ink: 'rgba(42,42,56,.3)', lw: lw * .45 });                          // forearm tendon
  S('M32-60C40-54 48-54 54-58M36-48C42-44 50-44 56-42', 0, { ink: AL, lw: lw * .5 });         // carpus
  S('M31-42L24-36L33-33', 'rgba(226,190,144,1)', { ink: IK, lw: lw * .5 });                  // dewclaw
  S('M70-1C70-7 74-12 80-13M82-1C82-6 86-10 90-10M58-1C58-7 60-12 66-16', 0, { ink: IK, lw: lw * .55 });   // toes
  S('M-14-1C-14-6-12-10-8-12M-2-1C-2-5 0-8 4-9M-26-1C-26-7-24-12-20-15', 0, { ink: IK, lw: lw * .55 });
  for (const [px, py] of [[92, -3], [97, -6], [8, -3], [12, -6]]) S(`M${px} ${py}l6 3`, 0, { ink: '#14101A', lw: lw * .7 });
  S('M-146-118C-122-156-86-206-38-250', 0, { ink: 'rgba(190,212,255,.85)', lw: lw * .6 });
  // collar sits low on the neck: leather, stitches, buckle, tag
  S('M-48-246L78-212L74-190L-56-226Z', lg(-48, -246, 74, -190, '#D04A3E', '#A02E28'), { ink: IK, lw: lw * .85 });
  ctx.save(); ctx.setLineDash([5, 4]); S('M-50-236L76-201', 0, { ink: 'rgba(255,225,200,.7)', lw: .9 }); ctx.restore();
  S(box(6, -234, 15, 18, 2), '#D9DEE8', { ink: IK, lw: lw * .55 });
  S(ell(64, -180, 11, 11), lg(54, -190, 74, -170, '#F7D768', '#C8962A'), { ink: IK, lw: lw * .7 }); S(ell(61, -183, 3, 2.4), '#FFF6D0', { ink: 0 });
  ctx.save();
  ctx.translate(DOG.pivot[0], DOG.pivot[1]); ctx.rotate(a);
  S(DOG.head, lg(-40, -60, 70, 50, '#D59A5A', '#B87A3C'), { ink: 0 });
  within(DOG.head, () => {
    S('M-70-80L70-80L64-36C42-26 16-20-8-14C-30-8-52 8-70 30Z', lg(-40, -70, 40, 0, '#3F3030', '#231B1E'), { ink: 0 });
    S('M58-37L112-30C126-28 133-20 131-6L108-8L74-8L60-16Z', lg(60, -36, 130, -6, '#2C2224', '#16121A'), { ink: 0 });
    soft('M-40 44L20 34L36 70L-50 70Z', 'rgba(70,34,22,.3)', 7);
    soft(ell(70, 14, 44, 9), 'rgba(246,222,186,.8)', 4);
    strokes(24, 50, -40, -52, 40, 40, 2.6, 13, 'rgba(120,88,60,.5)', 1);
    S(ell(40, -41, 7, 4), '#D59A5A', { ink: 0 });                                 // tan brow spot
  });
  S(DOG.headLine, 0, { ink: IK, lw });
  // ear with inner fur
  S(DOG.ear, lg(-38, -98, 16, -40, '#3F3030', '#201A1C'), { ink: IK, lw });
  S('M-30-40Q-38-72-34-84Q-12-74 6-58Z', lg(-30, -84, 0, -44, '#A56E62', '#6C4238'), { ink: 0 });
  strokes(25, 16, -30, -46, 2, -58, -1.9, 14, 'rgba(240,214,190,.55)', .9);
  // nose
  S(ell(120, -18, 11.5, 9.5), lg(110, -28, 130, -8, '#2C2A34', '#08080C'), { ink: IK, lw: lw * .6 }); soft(ell(115, -22, 4, 2.4), 'rgba(210,220,245,.9)', 1); S('M121-9l1 6', 0, { ink: '#08080C', lw: lw * .5 });
  // mouth, jowl
  S('M122 3C104 8 88 6 76 5C70 5 66 2 63-3', 0, { ink: IK, lw: lw * .75 });
  // eye
  S('M34-26Q46-40 58-27Q46-20 34-26Z', '#EFE5CC', { ink: IK, lw: lw * .6 });
  S(ell(46, -28, 6.5, 6.5), lg(40, -34, 52, -22, '#C8862E', '#6A3A14'), { ink: 0 }); S(ell(47, -28, 3.3, 3.3), '#0B0B0F', { ink: 0 }); S(ell(49, -31, 1.8, 1.8), '#fff', { ink: 0 });
  S('M31-29Q46-44 60-29', 0, { ink: IK, lw: lw * .75 });
  // whisker dots and whiskers
  for (const [p, q] of [[96, -7], [106, -9], [100, -1], [110, -3]]) S(ell(p, q, 1.2, 1.2), '#EDE4D4', { ink: 0 });
  S('M100-2Q130 2 150 16M106-6Q134-6 152 2', 0, { ink: 'rgba(240,234,224,.6)', lw: .8 });
  // skull: brow ridge, cheek arch, jaw muscle, lower jaw
  S('M18-48Q36-52 54-40', 0, { ink: 'rgba(240,214,180,.28)', lw: lw * .5 });
  S('M-6-6C14-14 36-14 58-8', 0, { ink: 'rgba(42,42,56,.5)', lw: lw * .5 });
  S('M-22 16C-6 28 22 30 42 20', 0, { ink: 'rgba(42,42,56,.5)', lw: lw * .5 });
  ctx.restore();
  ctx.restore();
}
const mouth = (x, y, s, a) => {
  const px = 112, py = 22, c = Math.cos(a), n = Math.sin(a);
  return [x + s * (DOG.pivot[0] + px * c - py * n), y + s * (DOG.pivot[1] + px * n + py * c)];
};

/* ---------- car keys ---------- */
function keysArt(x, y, s, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const lw = 3 / s;
  ctx.save(); ctx.strokeStyle = 'rgba(235,240,255,.9)'; ctx.lineWidth = 8 / s; ctx.lineJoin = 'round';
  ctx.stroke(box(-44, 8, 34, 58, 11)); ctx.stroke(P('M6 -8L74 -22L78 -6L10 8Z')); ctx.restore();
  // fob
  ctx.save(); ctx.rotate(.3);
  S(box(-34, 10, 34, 58, 11), lg(-34, 10, 0, 68, '#34363F', '#16161C'), { lw });
  S(box(-27, 20, 20, 12, 3), '#C23A30', { lw: lw * .7 }); S(box(-27, 38, 20, 12, 3), '#5D6170', { lw: lw * .7 });
  ctx.restore();
  // key
  S('M6-8L60-20L64-19L70-23L74-17L80-20L82-8L10 8Z', lg(0, -20, 40, 10, '#E7EBF3', '#8F97A8'), { lw });
  S(ell(0, 0, 17, 17), lg(-14, -14, 14, 14, '#F2F4F8', '#9098AA'), { lw }); S(ell(-3, -2, 5, 5), '#2A2C36', { lw: lw * .6 });
  S(ell(-9, 7, 14, 14), 0, { ink: '#D6DCE8', lw: 4 / s }); S(ell(-9, 7, 14, 14), 0, { ink: INK, lw: 1.2 / s });
  ctx.restore();
}
function clink(x, y, p, z) {
  if (p <= 0 || p >= 1) return;
  ctx.save(); ctx.globalAlpha = p < .5 ? 1 : 1 - seg(p, .5, 1); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5 / z; ctx.lineCap = 'round';
  for (let i = 0; i < 7; i++) {
    const r = -Math.PI + i * Math.PI / 6, r0 = (46 + 24 * eo(p)) / z * 1.6, r1 = r0 + 34 / z;
    ctx.beginPath(); ctx.moveTo(x + r0 * Math.cos(r), y + r0 * Math.sin(r)); ctx.lineTo(x + r1 * Math.cos(r), y + r1 * Math.sin(r)); ctx.stroke();
  }
  ctx.restore();
}

/* ---------- one-point perspective ---------- */
const VP = [960, 470], F = 1000, Z0 = 2.4, YC = 1.25;
const pr = (X, Y, Z) => { const s = F / (Z + Z0); return [VP[0] + X * s, VP[1] + (YC - Y) * s]; };
const EL = 'rgba(20,24,44,.5)';                       // environment line: thin, never black
function poly(pts) { const p = new Path2D(); pts.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); p.closePath(); return p; }
const Q = (pts3, fill, o = {}) => S(poly(pts3.map(q => pr(...q))), fill, { ink: o.ink ?? EL, lw: o.lw ?? 1.15 });
const E = (d, fill, o = {}) => S(d, fill, { ink: o.ink ?? EL, lw: o.lw ?? 1.15 });
const Ln = (a, b, ink = EL, lw = 1.6) => { const p = pr(...a), q = pr(...b); S(`M${p[0]} ${p[1]}L${q[0]} ${q[1]}`, 0, { ink, lw }); };
const wallX = (x, z0, z1, y0, y1) => [[x, y0, z0], [x, y0, z1], [x, y1, z1], [x, y1, z0]];
const wallZ = (z, x0, x1, y0, y1) => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]];
const flat = (y, x0, x1, z0, z1) => [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]];
function box3(x0, x1, y0, y1, z0, z1, c) {
  if (x1 < 0) Q(wallX(x1, z0, z1, y0, y1), c.side); else if (x0 > 0) Q(wallX(x0, z0, z1, y0, y1), c.side);
  if (y1 < YC) Q(flat(y1, x0, x1, z0, z1), c.top);
  Q(wallZ(z0, x0, x1, y0, y1), c.front);
}
function glow(x, y, r, col, a = 1) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = a; ctx.fillStyle = rg(x, y, r, col, 'rgba(0,0,0,0)'); ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore(); }
function cone(x, y, w, h, a = .2) {
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = lg(0, y, 0, y + h, `rgba(190,215,255,${a})`, 'rgba(190,215,255,0)');
  ctx.beginPath(); ctx.moveTo(x - 8, y); ctx.lineTo(x + 8, y); ctx.lineTo(x + w, y + h); ctx.lineTo(x - w, y + h); ctx.fill(); ctx.restore();
}
function lamp(x, y, h, s = 1) {
  S(box(x - 3 * s, y, 6 * s, h), '#5B667F', { ink: EL, lw: 1 });
  S(box(x - 26 * s, y - 3 * s, 52 * s, 5 * s, 2), '#4A546C', { ink: EL, lw: 1 });
  for (const k of [-1, 1]) { glow(x + k * 22 * s, y + 3 * s, 46 * s, 'rgba(235,242,255,.95)'); S(ell(x + k * 22 * s, y + 3 * s, 8 * s, 3 * s), '#FFFFFF', { ink: 0 }); cone(x + k * 22 * s, y + 3 * s, 120 * s, h * 1.05, .2); }
}
// the night outside: royal blue sky, banded hills, lamp glow
function nightBand(x, y, w, h) {
  ctx.fillStyle = lg(0, y, 0, y + h * .72, '#0D2460', '#1F4A9E', '#3F6CBB'); ctx.fillRect(x, y, w, h);
  for (const [u, v, a, b, al] of [[.3, .3, .6, .1, .12], [.75, .42, .5, .09, .1], [.5, .16, .7, .07, .08]]) { ctx.fillStyle = `rgba(120,160,235,${al})`; ctx.beginPath(); ctx.ellipse(x + w * u, y + h * v, w * a, h * b, 0, 0, 7); ctx.fill(); }
  const q = mulberry(5); for (let i = 0; i < 60; i++) { const sx = x + q() * w, sy = y + q() * h * .45, r2 = 1 + q() * 1.2; ctx.fillStyle = 'rgba(190,210,255,.18)'; ctx.beginPath(); ctx.arc(sx, sy, r2 * 3, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.arc(sx, sy, r2, 0, 7); ctx.fill(); }
  S(`M${x} ${y + h * .56}C${x + w * .2} ${y + h * .46} ${x + w * .4} ${y + h * .56} ${x + w * .6} ${y + h * .5}C${x + w * .8} ${y + h * .45} ${x + w * .9} ${y + h * .52} ${x + w} ${y + h * .5}L${x + w} ${y + h}L${x} ${y + h}Z`, '#1C3A7C', { ink: 0 });
  S(`M${x} ${y + h * .63}C${x + w * .25} ${y + h * .57} ${x + w * .5} ${y + h * .66} ${x + w * .75} ${y + h * .6}C${x + w * .85} ${y + h * .58} ${x + w * .95} ${y + h * .62} ${x + w} ${y + h * .6}L${x + w} ${y + h}L${x} ${y + h}Z`, '#17315F', { ink: 0 });
}

/* ---------- finish helpers ---------- */
function soft(p, fill, b = 8) { ctx.save(); ctx.filter = `blur(${b}px)`; ctx.fillStyle = fill; ctx.fill(typeof p === 'string' ? P(p) : p); ctx.restore(); }
function strokes(seed, n, x0, y0, x1, y1, ang, len, col, lw) {
  const r = mulberry(seed); ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const x = lerp(x0, x1, r()), y = lerp(y0, y1, r()), a = ang + (r() - .5) * .6, l = len * (.6 + r() * .7), b = (r() - .5) * .5;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + Math.cos(a + b) * l * .5, y + Math.sin(a + b) * l * .5, x + Math.cos(a) * l, y + Math.sin(a) * l); ctx.stroke();
  }
  ctx.restore();
}
function outerGlow(paths, blur = 12, a = .85) {
  ctx.save(); ctx.shadowColor = `rgba(255,255,255,${a})`; ctx.shadowBlur = blur; ctx.fillStyle = '#fff'; for (const p of paths) ctx.fill(p); ctx.restore();
}

/* ---------- bedroom detail layers ---------- */
function aoStrip(pts, a, b, y0, y1, al = .24) { S(poly(pts.map(q => pr(...q))), lg(a, y0, b, y1, 'rgba(18,22,48,0)', `rgba(18,22,48,${al})`), { ink: 0 }); }
function shellDetail() {
  // soft corners where surfaces meet
  { const f0 = pr(0, .55, 4)[1], f1 = pr(0, 0, 4)[1]; aoStrip(wallZ(4, -2.5, 2.5, 0, .55), 0, 0, f0, f1); const c0 = pr(0, 2.1, 4)[1], c1 = pr(0, 2.6, 4)[1]; aoStrip(wallZ(4, -2.5, 2.5, 2.1, 2.6), 0, 0, c0, c1, .16); }
  { const a = pr(2.5, 1, 1)[0], b = pr(2.5, 1, 4)[0]; aoStrip(wallX(2.5, 2.6, 4, 0, 2.6), a + 120, 0, b + 60, b, .001); }
  soft(poly([pr(-2.5, 0, 4), pr(2.5, 0, 4), pr(2.5, 0, 3.4), pr(-2.5, 0, 3.4)]), 'rgba(20,18,40,.2)', 10);
  soft(poly([pr(2.5, 0, 4), pr(2.5, 0, -1), pr(2.2, 0, -1), pr(2.2, 0, 4)]), 'rgba(20,18,40,.18)', 12);
  // ceiling fan
  const hub = pr(.5, 2.36, 1.9), top = pr(.5, 2.6, 1.9);
  for (let k = 0; k < 4; k++) {
    const a = .5 + k * Math.PI / 2, c = Math.cos(a), n = Math.sin(a), e = Math.cos(a + 1.57), f = Math.sin(a + 1.57), w = .09, l0 = .12, l1 = .78, X = .5, Z = 1.9;
    Q([[X + c * l0 + e * w, 2.34, Z + n * l0 + f * w], [X + c * l1 + e * w * 1.25, 2.34, Z + n * l1 + f * w * 1.25], [X + c * l1 - e * w * 1.25, 2.34, Z + n * l1 - f * w * 1.25], [X + c * l0 - e * w, 2.34, Z + n * l0 - f * w]], k % 2 ? '#7E5A40' : '#8F6A4C', { ink: 'rgba(26,20,30,.6)', lw: 1.1 });
  }
  E(box(top[0] - 4, top[1], 8, hub[1] - top[1]), '#8A8FA2'); E(ell(hub[0], hub[1] + 2, 26, 10), '#C8CDDA'); E(ell(hub[0], hub[1] + 8, 14, 6), '#F2EFE3');
  // vent, outlets
  Q(wallZ(4, .75, 1.3, 2.18, 2.36), '#DDE2EC'); for (let y = 2.2; y < 2.35; y += .03) Ln([.78, y, 4], [1.27, y, 4], 'rgba(30,34,60,.4)', 1);
  for (const x of [.32, 1.92]) { Q(wallZ(4, x, x + .08, .28, .4), '#EDF0F6'); const p = pr(x + .04, .34, 4); S(ell(p[0], p[1], 1.6, 1.6), '#555', { ink: 0 }); }
  Q(wallX(2.5, 2.42, 2.5, .28, .4), '#EDF0F6');
  // leash on a hook
  { const a = pr(-2.32, 1.72, 4), b = pr(-2.32, 1.1, 4); E(ell(a[0], a[1], 2.4, 2.4), '#8A8FA2'); S(`M${a[0]} ${a[1]}C${a[0] - 7} ${a[1] + 20} ${a[0] + 7} ${a[1] + 44} ${b[0] - 1} ${b[1]}`, 0, { ink: '#B23A34', lw: 2.6 }); S(`M${b[0] - 1} ${b[1]}l-2 5l4 0z`, '#C8CDDA', { ink: 0 }); }
}
function artInFrames() {
  // first frame: mountain, second: dog photo, third: figures
  const A = (x, y) => pr(x, y, 4);
  S(poly([A(.2, 1.35), A(.34, 1.62), A(.44, 1.46), A(.5, 1.52), A(.5, 1.35)]), '#3F7069', { ink: 0 }); { const s = A(.42, 1.71); S(ell(s[0], s[1], 4, 4), '#F0E6CF', { ink: 0 }); }
  const d = A(1.11, 1.53); ctx.save(); ctx.translate(d[0], d[1] + 10); ctx.scale(.085, .085); ctx.fillStyle = '#3B2C2A'; ctx.fill(DOG.body); ctx.translate(15, -272); ctx.fill(DOG.head); ctx.fill(DOG.ear); ctx.restore();
  for (const [x, h] of [[1.75, .22], [1.82, .17]]) { const p = A(x, 1.42 + h), q = A(x, 1.42); S(ell(p[0], p[1], 2.4, 2.4), '#F0E6CF', { ink: 0 }); S(box(p[0] - 1.8, p[1] + 2, 3.6, q[1] - p[1] - 2), '#F0E6CF', { ink: 0 }); }
}
function shelfDetail(BX, B0, B1) {
  // objects between the books
  const r = mulberry(33);
  for (const [z, s, c] of [[3.25, 1, '#D9A441'], [2.75, 3, '#E9E6DC'], [3.5, 4, '#2FA58E']]) {
    const y0 = .1 + s * .335, p = pr(BX, y0, z), q = pr(BX, y0 + .17, z);
    E(`M${p[0] - 6} ${p[1]}L${p[0] + 6} ${p[1]}L${q[0] + 3} ${q[1]}L${q[0] - 3} ${q[1]}Z`, c);
  }
  { const y0 = .1, a = pr(BX, y0, 2.5), b = pr(BX, y0 + .26, 3); E(`M${a[0]} ${a[1]}L${b[0]} ${a[1] - (a[1] - b[1]) * .9}L${b[0]} ${b[1] + 16}L${a[0]} ${b[1]}Z`, '#B9A175'); }
}
function floorProps(t) {
  // contact shadows
  soft(poly([pr(.36, 0, .5), pr(2.5, 0, .5), pr(2.5, 0, 2.3), pr(.36, 0, 2.3)]), 'rgba(14,12,30,.46)', 9);
  soft(poly([pr(-2.5, 0, 2.4), pr(-2.08, 0, 2.4), pr(-2.08, 0, 3.9), pr(-2.5, 0, 3.9)]), 'rgba(14,12,30,.34)', 7);
  // rug fringe
  for (let x = -1.6; x < .35; x += .05) { Ln([x, .004, -.1], [x + .01, .004, -.22], 'rgba(235,236,240,.8)', 1.1); Ln([x, .004, 2.5], [x, .004, 2.58], 'rgba(235,236,240,.7)', 1); }
  // bowls by the doorway
  Q(flat(.005, -.42, .14, 3.1, 3.5), '#8E3B38');
  for (const [x, c] of [[-.26, '#D7DEEA'], [-.02, '#2F5D94']]) { const p = pr(x, .05, 3.3); E(ell(p[0], p[1] + 5, 20, 7), 'rgba(10,10,30,.3)', { ink: 0 }); E(ell(p[0], p[1], 19, 6.5), c); E(ell(p[0], p[1] - 1, 14, 4.2), c === '#2F5D94' ? '#8FB5D8' : '#6B4A36'); }
  // shoes at the door
  for (const z of [3.62, 3.76]) { const p = pr(-1.72, 0, z); E(`M${p[0] - 24} ${p[1]}c0-8 8-12 14-12l7 2c5 5 16 6 16 10z`, '#E9E6DC', { ink: 'rgba(26,28,48,.7)', lw: 1.3 }); S(`M${p[0] - 24} ${p[1]}l38 0`, 0, { ink: '#C4564A', lw: 2 }); }
  // laundry basket
  box3(-2.44, -1.94, 0, .46, 2.0, 2.38, { front: lg(0, 560, 0, 800, '#EDF0F6', '#C9D0DE'), side: '#BDC5D6', top: '#D7DEEA' });
  for (let y = .06; y < .44; y += .07) Ln([-2.44, y, 2.0], [-1.94, y, 2.0], 'rgba(40,46,74,.34)', 1);
  for (let x = -2.4; x < -1.94; x += .08) Ln([x, .02, 2.0], [x, .44, 2.0], 'rgba(40,46,74,.22)', 1);
  { const p = pr(-2.2, .5, 2.15); E(ell(p[0] - 14, p[1], 54, 16, -.1), '#5B8FBF'); E(ell(p[0] + 24, p[1] + 2, 40, 13, .2), '#D9A441'); E(ell(p[0] - 6, p[1] - 8, 30, 10), '#E9E6DC'); }
  // floor sheen from the window
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgba(170,195,255,.09)';
  for (const z of [2.4, 2.75]) ctx.fill(poly(flat(.002, -2.1, -.2, z, z + .22).map(q => pr(...q))));
  ctx.restore();
}
function standProps() {
  const top = (x, z) => pr(x, .56, z);
  // books, glass, phone on the stand, lamp cord
  { const p = top(2.3, 2.42); E(box(p[0] - 30, p[1] - 8, 56, 8, 1), '#2F5D94'); E(box(p[0] - 26, p[1] - 15, 50, 7, 1), '#C4564A'); }
  { const p = top(2.05, 2.72); E(`M${p[0] - 7} ${p[1] - 26}L${p[0] + 7} ${p[1] - 26}L${p[0] + 6} ${p[1]}L${p[0] - 6} ${p[1]}Z`, 'rgba(210,228,250,.7)'); S(box(p[0] - 6, p[1] - 14, 12, 13), 'rgba(160,200,245,.6)', { ink: 0 }); }
  { const a = pr(2.42, .56, 2.6), b = pr(2.46, .34, 2.4); S(`M${a[0]} ${a[1]}C${a[0] + 16} ${a[1] + 34} ${b[0] - 4} ${b[1] - 14} ${b[0]} ${b[1]}`, 0, { ink: '#3A3F55', lw: 1.3 }); }
}
function bedDetail(st, t) {
  // stitching on the quilt
  ctx.save(); ctx.setLineDash([6, 5]);
  for (let z = .9; z < 2.2; z += .32) Ln([.46, .565, z], [1.84, .565, z], 'rgba(220,226,240,.26)', 1.2);
  ctx.restore();
  // throw across the foot of the bed
  const X0 = .5, X1 = 1.0, Y = .575;
  Q(flat(Y, X0, X1, .56, 2.2), lg(0, 620, 0, 720, '#E8BC56', '#C8982F'));
  for (const x of [.58, .66, .84, .92]) Q(flat(Y + .002, x, x + .03, .56, 2.2), '#A9473C', { ink: 0 });
  const dr = poly([pr(X0, Y, .56), pr(X1, Y, .56), pr(X1 + .01, .2, .56), pr(X0 - .01, .2, .56)]);
  S(dr, lg(0, 700, 0, 800, '#D5A63F', '#B58525'), { ink: EL, lw: 1.1 });
  for (const x of [.58, .66, .84, .92]) Q(wallZ(.56, x, x + .03, .2, Y), '#94392F', { ink: 0 });
  for (let x = X0; x < X1; x += .035) Ln([x, .2, .56], [x, .15, .56], '#C8982F', 1.3);
  // sheet folds
  for (const [a, b] of [[1.9, 1.3], [2.0, 1.7], [1.92, .9]]) Ln([a, .6, b], [a + .2, .6, b + .24], 'rgba(90,96,120,.28)', 1.3);
  // your arm over the covers
  { const h = pr(2.14, .78, 1.3), A = [h[0] - 54, h[1] + 62], B = [h[0] - 132, h[1] + 96], C = [h[0] - 212, h[1] + 84], IK = '#2A2A38';
    for (const [k, l] of [[-8, 22], [-2, 28], [4, 27], [10, 21]]) { ctx.save(); ctx.translate(C[0] - 20, C[1] + k + 4); ctx.rotate(Math.PI - .1 + k * .012); S(box(0, -3.4, l, 6.8, 3.4), '#EFC6A2', { ink: IK, lw: 2.2 }); ctx.restore(); }
    S(ell(C[0] - 12, C[1] + 4, 16, 13, -.1), lg(C[0] - 28, 0, C[0] + 6, 0, '#F2CCAA', '#E0AE88'), { ink: IK, lw: 3 });
    S(`M${C[0] - 8} ${C[1] - 8}q-12 -6 -20 -3`, 0, { ink: IK, lw: 5 }); S(`M${C[0] - 8} ${C[1] - 8}q-12 -6 -20 -3`, 0, { ink: '#EFC6A2', lw: 2.6 });
    const up = `M${A[0]} ${A[1]}L${B[0]} ${B[1]}`, fo = `M${B[0]} ${B[1]}L${C[0]} ${C[1]}`;
    ctx.save(); ctx.lineJoin = 'round';
    S(up, 0, { ink: IK, lw: 40 }); S(fo, 0, { ink: IK, lw: 30 }); S(up, 0, { ink: '#6F97B6', lw: 34 }); S(fo, 0, { ink: '#7BA2C0', lw: 24 });
    ctx.restore();
    S(`M${A[0] - 6} ${A[1] + 14}L${B[0] - 6} ${B[1] + 12}L${C[0] + 4} ${C[1] + 9}`, 0, { ink: 'rgba(50,76,104,.5)', lw: 7 });
    S(`M${B[0] + 8} ${B[1] - 14}q-8 12 -2 26M${B[0] - 8} ${B[1] - 10}q-6 8 -1 20`, 0, { ink: 'rgba(30,40,60,.55)', lw: 1.8 });     // elbow creases
    S(`M${C[0] + 8} ${C[1] - 13}l-2 26`, 0, { ink: IK, lw: 2.4 }); }
}
function dust(t) {
  const r = mulberry(77); ctx.save(); ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 34; i++) {
    const x = 120 + r() * 620, y = 240 + r() * 560, ph = r() * 6.28, a = .12 + r() * .3;
    const px = x + 16 * Math.sin(t * .5 + ph), py = y + 12 * Math.cos(t * .4 + ph) - t * 6;
    ctx.fillStyle = `rgba(220,232,255,${a})`; ctx.beginPath(); ctx.arc(px, py, 1 + r() * 1.5, 0, 7); ctx.fill();
  }
  ctx.restore();
}

/* ---------- scene 2 detail ---------- */
function streetDetail() {
  // roof lines and windows on the houses opposite
  for (const [x, w] of [[-40, 360], [380, 300], [1250, 340], [1650, 330]]) {
    for (let k = 1; k < 5; k++) { const y = 500 + k * 14, h = (y - 500) * (w / 2) / 60; S(`M${x + w / 2 - h} ${y}L${x + w / 2 + h} ${y}`, 0, { ink: 'rgba(12,20,50,.4)', lw: 1 }); }
    for (const ox of [40, w - 96]) { S(`M${x + ox + 27} 580l0 44M${x + ox} 602l54 0`, 0, { ink: 'rgba(160,180,220,.5)', lw: 1.2 }); }
    E(box(x + w / 2 - 22, 592, 44, 58), '#25335C'); E(ell(x + w / 2 + 14, 622, 2, 2), YEL, { ink: 0 });
  }
  // power line and pole
  S(box(1016, 300, 9, 352), '#2B3350', { ink: 0 }); S('M980 330L1062 330M992 352L1050 352', 0, { ink: '#2B3350', lw: 5 });
  S('M-100 300Q480 372 1000 330Q1460 372 2020 306M-100 322Q480 394 1000 352Q1460 394 2020 328', 0, { ink: 'rgba(14,20,50,.8)', lw: 1.3 });
  // street
  ctx.fillStyle = '#36435F'; ctx.fillRect(-100, 656, 2120, 110);
  for (let x = -60; x < 2000; x += 180) { ctx.fillStyle = 'rgba(232,212,120,.75)'; ctx.fillRect(x, 708, 90, 5); }
  for (const x of [250, 1690]) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = rg(x, 690, 240, 'rgba(180,200,255,.35)', 'rgba(0,0,0,0)'); ctx.save(); ctx.translate(x, 690); ctx.scale(1, .22); ctx.translate(-x, -690); ctx.fillRect(x - 240, 450, 480, 480); ctx.restore(); ctx.restore(); }
  // a parked low-poly car
  { const x = 1180, y = 690; E(`M${x - 8} ${y}L${x + 16} ${y - 26}L${x + 66} ${y - 48}L${x + 150} ${y - 48}L${x + 192} ${y - 26}L${x + 240} ${y - 20}L${x + 246} ${y + 2}L${x + 240} ${y + 8}L${x - 4} ${y + 8}Z`, lg(0, y - 48, 0, y + 8, '#C8CCD6', '#8A90A2'), { ink: 'rgba(12,16,40,.8)', lw: 1.1 });
    E(`M${x + 28} ${y - 26}L${x + 70} ${y - 44}L${x + 106} ${y - 44}L${x + 106} ${y - 26}Z`, '#27365C', { ink: 'rgba(12,16,40,.8)', lw: 1 }); E(`M${x + 112} ${y - 26}L${x + 112} ${y - 44}L${x + 148} ${y - 44}L${x + 176} ${y - 26}Z`, '#27365C', { ink: 'rgba(12,16,40,.8)', lw: 1 });
    for (const k of [50, 192]) { E(ell(x + k, y + 8, 18, 18), '#14161E'); E(ell(x + k, y + 8, 9, 9), '#C8CCD6'); S(ell(x + k, y + 8, 3, 3), '#3A3F55', { ink: 0 }); } }
}
function roomFrame() {
  // curtains in the window, crown and sill
  for (const [x, w, k] of [[-30, 230, 1], [1720, 240, -1]]) {
    E(box(x, 100, w, 720), lg(x, 0, x + w, 0, k > 0 ? '#E4B64C' : '#C99630', k > 0 ? '#C99630' : '#E4B64C'), { ink: 'rgba(90,60,14,.5)' });
    for (let i = 1; i < 6; i++) { const fx = x + i * w / 6; soft(box(fx - 6, 100, 12, 720), 'rgba(110,70,14,.34)', 4); S(`M${fx} 100C${fx + 8} 300 ${fx - 8} 520 ${fx + 4} 820`, 0, { ink: 'rgba(110,70,14,.5)', lw: 1.2 }); }
  }
  S(box(-100, 92, 2120, 12, 6), '#5E4A3E', { ink: 0 });
  for (let x = -60; x < 2000; x += 120) E(ell(x, 98, 6, 8), '#7A5F4E', { ink: 'rgba(30,20,20,.5)', lw: 1 });
  // pillow behind you
  E('M430 960C400 820 520 760 700 770L1240 770C1420 760 1520 820 1490 960Z', lg(0, 760, 0, 960, '#F7F4EC', '#CFCABC'));
  S('M520 830C600 810 700 806 770 820M1150 820C1240 806 1330 812 1410 836', 0, { ink: 'rgba(100,100,120,.4)', lw: 1.6 });
}
/* ---------- anatomy: you, sitting up, gripping the blanket ---------- */
function fingers(cx, y, dir) {
  const IK = '#2A2A38', L = [70, 80, 76, 60], skin = lg(-16, 0, 16, 0, '#F6D2B2', '#E4B38E');
  for (let i = 3; i >= 0; i--) {
    const x = cx + (i - 1.5) * 34 * dir, top = y - 18 + Math.abs(i - 1.3) * 5, r = (i - 1.5) * .05 * dir, l = L[i];
    ctx.save(); ctx.translate(x, top); ctx.rotate(r);
    S(box(-17, 0, 34, l, 15), skin, { ink: IK, lw: 6 });
    soft(ell(0, 9, 9, 6), 'rgba(255,240,226,.75)', 3);                         // knuckle light
    S(`M-11 ${l * .36}q11 5 22 0M-10 ${l * .42}q10 4 20 0`, 0, { ink: 'rgba(120,70,60,.5)', lw: 2 });
    S(`M-10 ${l * .68}q10 4 20 0`, 0, { ink: 'rgba(120,70,60,.45)', lw: 2 });
    S(box(-11, l - 24, 22, 19, 8), lg(0, l - 24, 0, l - 5, '#F9E4D8', '#EFC9B8'), { ink: 'rgba(120,70,60,.6)', lw: 1.8 });
    S(`M-7 ${l - 21}q7 -3 14 0`, 0, { ink: 'rgba(255,255,255,.8)', lw: 1.6 });
    ctx.restore();
  }
}
function you(t) {
  const IK = '#2A2A38', W8 = 8;
  const both = fn => { fn(); ctx.save(); ctx.translate(1920, 0); ctx.scale(-1, 1); fn(); ctx.restore(); };
  const torso = P('M868 712C806 744 716 758 650 790L700 1340L1220 1340L1270 790C1204 758 1114 744 1052 712Q960 790 868 712Z');
  const sleeve = P('M650 790C590 812 556 880 548 960L538 1044C590 1066 654 1062 704 1042L714 940C718 880 692 820 650 790Z');
  const arm = P('M552 1030C536 1100 540 1180 566 1300L700 1300C712 1190 708 1100 694 1030Z');
  const head = P('M806 372C806 222 1114 222 1114 372C1116 420 1112 468 1100 506C1088 556 1056 610 1012 636C990 650 930 650 908 636C864 610 832 556 820 506C808 468 804 420 806 372Z');
  const hair = P('M794 396C770 230 880 170 972 182C1080 176 1146 262 1126 396C1114 340 1092 306 1062 288C1006 314 900 318 852 288C826 310 806 348 794 396Z');
  const neck = P('M866 590C868 650 866 690 848 724C900 792 1020 792 1072 724C1054 690 1052 650 1054 590Z');
  ctx.save(); ctx.shadowColor = 'rgba(255,255,255,.85)'; ctx.shadowBlur = 16; ctx.fillStyle = '#fff'; for (const p of [torso, head, hair]) ctx.fill(p); both(() => { ctx.fill(sleeve); ctx.fill(arm); }); ctx.restore();

  // upper arms: biceps and triceps forms under the sleeve
  both(() => {
    S(arm, lg(540, 0, 710, 0, '#F2C8A4', '#DDAA84'), { ink: IK, lw: W8 });
    within(arm, () => { soft('M640 1030C650 1100 660 1180 650 1300L720 1300L720 1030Z', 'rgba(140,84,70,.3)', 10); soft(ell(590, 1120, 26, 62), 'rgba(255,238,220,.5)', 12); });
    S('M604 1070C612 1120 634 1160 664 1190', 0, { ink: 'rgba(120,70,60,.5)', lw: 3 });
    S('M572 1090C578 1140 584 1180 596 1230', 0, { ink: 'rgba(120,70,60,.32)', lw: 2.4 });
  });
  // torso
  S(torso, lg(650, 0, 1270, 0, '#83A7C2', '#5E839E'), { ink: 0 });
  within(torso, () => {
    soft('M1130 760C1210 900 1200 1100 1170 1340L1290 1340L1290 760Z', 'rgba(24,36,66,.34)', 18);
    soft(ell(830, 930, 96, 60), 'rgba(226,238,250,.3)', 20); soft(ell(1060, 930, 90, 56), 'rgba(226,238,250,.16)', 20);
    soft('M730 1010C800 1046 900 1046 954 1006L960 1050L730 1050Z', 'rgba(24,36,66,.26)', 10); soft('M1190 1010C1120 1046 1020 1046 966 1006L960 1050L1190 1050Z', 'rgba(24,36,66,.3)', 10);
  });
  S(torso, 0, { ink: IK, lw: W8 });
  S('M726 1004C796 1044 898 1044 952 1002M1194 1004C1124 1044 1022 1044 968 1002', 0, { ink: 'rgba(24,36,66,.42)', lw: 3 });            // pectoral line
  S('M960 836L960 1010', 0, { ink: 'rgba(24,36,66,.22)', lw: 2.6 });
  S('M700 900C720 950 716 1000 704 1060M1220 900C1200 950 1204 1000 1216 1060', 0, { ink: 'rgba(24,36,66,.4)', lw: 3 });                   // armpit folds
  S('M760 830C780 860 806 880 840 892M1160 830C1140 860 1114 880 1080 892', 0, { ink: 'rgba(24,36,66,.3)', lw: 2.6 });                     // chest pull
  both(() => {
    S(sleeve, lg(550, 0, 714, 0, '#8FB2CC', '#6B90AB'), { ink: IK, lw: W8 });
    within(sleeve, () => { soft(ell(610, 860, 40, 60), 'rgba(232,242,252,.4)', 14); soft('M690 800L720 1050L640 1060Z', 'rgba(24,36,66,.3)', 12); });
    S('M546 1016C596 1040 654 1036 708 1014', 0, { ink: 'rgba(24,36,66,.5)', lw: 2.6 });
    S('M570 900C582 930 584 960 578 990M640 830C664 870 672 910 668 960', 0, { ink: 'rgba(24,36,66,.34)', lw: 2.6 });                      // deltoid form
  });

  // neck: sternomastoids, throat, collar bones
  S(neck, lg(860, 0, 1060, 0, '#EBBE9A', '#D6A47E'), { ink: IK, lw: W8 });
  within(neck, () => { soft('M850 590L1070 590L1070 668Q960 720 850 668Z', 'rgba(130,74,70,.42)', 12); });
  S('M880 650C896 696 926 734 948 762M1040 650C1024 696 994 734 972 762', 0, { ink: 'rgba(120,70,60,.55)', lw: 3 });
  S('M948 700Q960 716 972 700', 0, { ink: 'rgba(120,70,60,.45)', lw: 2.6 });
  S('M946 764C910 752 880 748 846 734M974 764C1010 752 1040 748 1074 734', 0, { ink: 'rgba(120,70,60,.42)', lw: 2.6 });
  S('M838 722Q960 824 1082 722L1102 742Q960 856 818 742Z', lg(0, 722, 0, 850, '#5A7F9A', '#42637C'), { ink: IK, lw: 7 });
  for (let x = 840; x < 1080; x += 12) { const u = (x - 960) / 122, y = 772 - 54 * (u * u - 1) * -1 + 0; S(`M${x} ${772 + (1 - u * u) * 20}l0 18`, 0, { ink: 'rgba(24,36,66,.26)', lw: 1.3 }); }

  // ears: helix, antihelix, lobe
  for (const [x, k, c] of [[800, 1, '#EFC4A0'], [1120, -1, '#DDAC86']]) {
    S(`M${x + 10 * k} 404C${x - 26 * k} 384 ${x - 34 * k} 440 ${x - 18 * k} 476C${x - 14 * k} 494 ${x + 2 * k} 500 ${x + 12 * k} 490Z`, c, { ink: IK, lw: 7 });
    S(`M${x + 2 * k} 416C${x - 16 * k} 412 ${x - 18 * k} 444 ${x - 8 * k} 464M${x} 436q-8 8 ${2 * k} 22`, 0, { ink: 'rgba(120,70,60,.6)', lw: 2.6 });
  }
  // skull and face planes
  S(head, lg(806, 0, 1114, 0, '#F6D0AE', '#E6B690'), { ink: 0 });
  within(head, () => {
    soft('M1060 240C1110 360 1094 540 980 668L1140 668L1140 240Z', 'rgba(150,84,80,.26)', 14);        // shadow side
    soft('M812 500C840 570 880 620 930 648L800 660Z', 'rgba(150,84,80,.2)', 12);                      // under the cheekbone, jaw
    soft(ell(892, 424, 58, 30), 'rgba(150,90,90,.2)', 10); soft(ell(1028, 424, 58, 30), 'rgba(150,90,90,.24)', 10);   // sockets
    soft(ell(868, 498, 42, 18, .3), 'rgba(255,240,226,.5)', 9); soft(ell(1046, 498, 34, 15, -.3), 'rgba(255,240,226,.26)', 9);   // cheekbones
    soft(ell(960, 340, 96, 40), 'rgba(255,244,232,.45)', 16);                                          // forehead
    soft(ell(960, 620, 34, 14), 'rgba(255,240,226,.42)', 6);                                           // chin
    soft(ell(960, 604, 40, 6), 'rgba(130,74,70,.26)', 4);
  });
  S(head, 0, { ink: IK, lw: W8 });
  // hair
  S(hair, lg(0, 180, 0, 400, '#3E3449', '#201A29'), { ink: IK, lw: W8 });
  within(hair, () => strokes(61, 90, 800, 190, 1120, 330, 1.2, 46, 'rgba(130,122,160,.32)', 1.8));
  S('M822 396C818 372 824 346 842 318M1098 396C1102 372 1096 346 1078 318', 0, { ink: '#2C2535', lw: 4 });

  // eyes: lids, tear ducts, iris ring, catchlight
  const op = eo(seg(t, C1, C1 + .14)), look = -9 * eio(seg(t, C1 + .42, C1 + .62));
  for (const [ex, sd] of [[892, -1], [1028, 1]]) {
    const ey = 424, hh = 20 * op + 2, inner = ex - 36 * sd, outer = ex + 36 * sd;
    const eye = P(`M${inner} ${ey + 5}Q${ex - 6 * sd} ${ey - hh * 1.5} ${outer} ${ey}Q${ex} ${ey + hh * .95} ${inner} ${ey + 5}Z`);
    S(eye, '#FBF7EF', { ink: 0 });
    within(eye, () => {
      S(ell(ex + look, ey - 1, 17, 17), lg(0, ey - 18, 0, ey + 16, '#2E1C12', '#7A4C28'), { ink: 'rgba(20,14,14,.9)', lw: 2.4 });
      S(ell(ex + look, ey - 1, 8.5, 8.5), '#0B090E', { ink: 0 }); S(ell(ex + look + 5, ey - 7, 4.4, 4.4), '#fff', { ink: 0 }); S(ell(ex + look - 5, ey + 6, 2, 2), 'rgba(255,255,255,.6)', { ink: 0 });
      soft(`M${inner} ${ey - 30}L${outer} ${ey - 30}L${outer} ${ey - 8}L${inner} ${ey - 2}Z`, 'rgba(60,40,60,.3)', 3);
    });
    S(ell(inner + 4 * sd, ey + 4, 4, 3), '#E8A79C', { ink: 0 });                                                       // tear duct
    S(`M${inner} ${ey + 5}Q${ex - 6 * sd} ${ey - hh * 1.5} ${outer + 3 * sd} ${ey - 1}`, 0, { ink: '#1E1A24', lw: 7 });  // upper lash line
    S(`M${inner + 2 * sd} ${ey - 16}Q${ex} ${ey - hh * 1.5 - 14} ${outer} ${ey - 13}`, 0, { ink: 'rgba(120,70,60,.55)', lw: 2.4 });  // lid crease
    S(`M${inner + 6 * sd} ${ey + 12}Q${ex} ${ey + 22} ${outer - 3 * sd} ${ey + 8}`, 0, { ink: 'rgba(120,70,60,.45)', lw: 2.2 });      // lower lid
    S(`M${ex - 44} ${ey - 46 - 8 * op}Q${ex + 2 * sd} ${ey - 68 - 10 * op} ${ex + 44} ${ey - 48 - 4 * op}`, 0, { ink: '#2C2535', lw: 15 });
  }
  // nose: bridge, wings, nostrils
  soft('M1000 410L986 520L972 520L984 410Z', 'rgba(150,84,80,.22)', 6); soft(ell(958, 506, 13, 22), 'rgba(255,244,232,.55)', 5);
  S('M928 534C918 520 924 506 938 506M992 534C1002 520 996 506 982 506', 0, { ink: 'rgba(110,62,54,.8)', lw: 3.4 });
  S('M928 534Q938 546 950 540Q960 548 970 540Q982 546 992 534', 0, { ink: 'rgba(110,62,54,.85)', lw: 3.4 });
  S(ell(942, 536, 7, 3.6, .2), '#7E4238', { ink: 0 }); S(ell(978, 536, 7, 3.6, -.2), '#7E4238', { ink: 0 });
  // philtrum, lips, chin
  S('M952 552l-3 14M968 552l3 14', 0, { ink: 'rgba(130,74,70,.4)', lw: 2.2 });
  S('M914 582C932 574 948 568 960 575C972 568 988 574 1006 582C986 588 934 588 914 582Z', lg(0, 568, 0, 588, '#B86A60', '#A65A52'), { ink: 'rgba(90,44,40,.8)', lw: 2.4 });
  S('M918 584C938 606 982 606 1002 584C982 590 938 590 918 584Z', lg(0, 586, 0, 606, '#CF8679', '#BC7266'), { ink: 'rgba(90,44,40,.7)', lw: 2.2 });
  S('M914 583C938 589 982 589 1006 583', 0, { ink: '#4E2A2C', lw: 3.4 }); soft(ell(960, 596, 16, 3), 'rgba(255,240,230,.55)', 2);

  // blanket pulled up to the chest, folds pulling toward the hands
  const q = P('M-260 1140C300 1050 640 1006 960 1006C1280 1006 1620 1050 2180 1140L2180 1560L-260 1560Z');
  S(q, lg(0, 1006, 0, 1420, '#5A8BCB', '#2F5892'), { ink: IK, lw: W8 });
  within(q, () => {
    soft(ell(960, 1020, 420, 16), 'rgba(190,214,250,.5)', 10);
    for (const [cx, k] of [[790, -1], [1130, 1]]) for (const [a, b, c] of [[60, 180, 90], [130, 250, 150], [200, 360, 200], [20, 90, 26], [-40, 60, -60]]) {
      S(`M${cx + k * a * .5} 1090C${cx + k * a} 1160 ${cx + k * b * .7} 1230 ${cx + k * b} 1330`, 0, { ink: 'rgba(14,26,56,.42)', lw: 3.4 });
      S(`M${cx + k * (a * .5 + 10)} 1094C${cx + k * (a + 12)} 1164 ${cx + k * (b * .7 + 12)} 1234 ${cx + k * (b + 12)} 1334`, 0, { ink: 'rgba(170,200,245,.26)', lw: 2.6 });
    }
    ctx.save(); ctx.setLineDash([9, 7]); S('M-260 1176C300 1086 640 1042 960 1042C1280 1042 1620 1086 2180 1176', 0, { ink: 'rgba(225,232,246,.55)', lw: 2 }); ctx.restore();
  });
  fingers(790, 1026, 1); fingers(1130, 1026, -1);
}
function clockDetail() {
  S(box(120, 702, 60, 6, 3), 'rgba(255,255,255,.22)', { ink: 0 }); soft(ell(160, 700, 80, 8), 'rgba(255,255,255,.22)', 3);
  ctx.font = `700 10px ${FONT}`; ctx.letterSpacing = '2px'; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(190,195,210,.7)'; ctx.fillText('SNOOZE', 240, 888);
  // glass, phone, book on the stand
  E('M442 830L498 830L490 902L450 902Z', 'rgba(210,228,250,.5)', { ink: 'rgba(40,50,80,.8)', lw: 2.4 }); S('M448 862L492 862L490 900L450 900Z', 'rgba(140,190,240,.55)', { ink: 0 });
  soft(box(454, 838, 6, 58), 'rgba(255,255,255,.6)', 2);
  S('M-20 900Q30 890 60 900', 0, { ink: 'rgba(40,20,14,.5)', lw: 2 });
  strokes(8, 12, -60, 930, 470, 1070, .05, 80, 'rgba(50,28,16,.3)', 1.6);
}

/* ---------- driveway detail ---------- */
function houseDetail() {
  // shingles
  const r = mulberry(14); ctx.strokeStyle = 'rgba(14,16,34,.38)'; ctx.lineWidth = 1;
  for (let y = 128; y < 300; y += 22) for (let x = 520 + (y % 44 ? 16 : 0); x < 2030; x += 34) { if (y < 300 - (x - 520) * .36 && x < 1100) continue; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 22); ctx.stroke(); }
  // gutter, downspout, sconce, house number
  E(box(540, 284, 1500, 8, 2), '#D7DCE6'); E(box(1104, 300, 14, 340), '#D7DCE6');
  E(box(696, 400, 14, 40, 4), '#2A2C38'); E(ell(703, 444, 8, 5), '#5A6078');
  ctx.font = `800 26px ${FONT}`; ctx.letterSpacing = '4px'; ctx.textAlign = 'center'; ctx.fillStyle = '#2A2C38'; ctx.fillText('307', 1000, 350);
  // shutters and curtain in the side window
  for (const x of [600, 696]) { E(box(x, 372, 20, 130), '#2F5D94'); for (let y = 380; y < 500; y += 9) S(`M${x + 2} ${y}l16 0`, 0, { ink: 'rgba(10,20,50,.5)', lw: 1 }); }
  E(`M628 380Q640 440 628 494L696 494L696 380Z`, 'rgba(240,235,220,.25)', { ink: 0 });
  // garage: handle, row of small windows, seams
  for (let x = 1198; x < 1800; x += 102) { E(box(x, 372, 66, 24, 2), '#2A3C66'); S(`M${x + 33} 372l0 24`, 0, { ink: '#DDE2EC', lw: 1.5 }); }
  E(box(1460, 596, 60, 8, 3), '#7A8094');
  // flower bed
  const fr = mulberry(6);
  for (let i = 0; i < 44; i++) { const x = 930 + fr() * 196, y = 636 + fr() * 12; S(ell(x, y, 3, 3), ['#E8B93A', '#D6503F', '#F2EFE3'][i % 3], { ink: 0 }); }
  // driveway wear and light pool
  soft(ell(1490, 1000, 180, 30), 'rgba(30,30,44,.28)', 14);
  soft('M1254 660L1290 660L1190 1080L1110 1080Z', 'rgba(40,40,54,.16)', 8); soft('M1676 660L1712 660L1880 1080L1800 1080Z', 'rgba(40,40,54,.16)', 8);
  strokes(19, 26, 1120, 680, 1900, 1060, .2, 40, 'rgba(30,32,46,.14)', 1.2);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.save(); ctx.translate(520, 830); ctx.scale(1, .24); ctx.fillStyle = rg(0, 0, 460, 'rgba(180,205,255,.42)', 'rgba(0,0,0,0)'); ctx.fillRect(-460, -460, 920, 920); ctx.restore(); ctx.restore();
  // bins by the garage
  for (const [x, c] of [[1868, '#2F7D5B'], [1920, '#2F5D94']]) { E(`M${x} 580L${x + 46} 580L${x + 40} 660L${x + 6} 660Z`, c); E(box(x - 3, 572, 52, 10, 3), c); }
  // tree with clustered leaf masses, left of the house
  E('M40 700C52 620 44 540 60 470L92 470C96 550 90 620 104 700Z', lg(40, 0, 104, 0, '#6E4F3C', '#4A3428'));
  const lr = mulberry(31);
  for (let i = 0; i < 26; i++) { const a = lr() * 6.28, d = Math.sqrt(lr()), x = 76 + Math.cos(a) * d * 170, y = 370 + Math.sin(a) * d * 110; E(ell(x, y, 54 - d * 14, 42 - d * 10), lg(0, y - 50, 0, y + 40, '#2F8460', '#1B5A44'), { ink: 'rgba(8,36,28,.45)' }); }
  strokes(5, 60, -90, 270, 240, 470, 1.2, 14, 'rgba(120,200,160,.2)', 1.2);
  // power line across the sky
  S('M-100 92Q700 170 1400 96Q1700 70 2020 110', 0, { ink: 'rgba(6,10,30,.85)', lw: 1.3 });
}
function carDetail() {
  const IK = '#2A2A38';
  S('M-300 -30L-230 -6L-210 40M300 -30L230 -6L210 40M-140 -36L-100 30M140 -36L100 30', 0, { ink: 'rgba(60,8,12,.42)', lw: 2 });
  S('M-300 12C-200 -10 200 -10 300 12', 0, { ink: 'rgba(255,255,255,.2)', lw: 3 });
  S('M-220 -62L-40 -74M220 -62L40 -74', 0, { ink: '#0B0D18', lw: 5 });
  S(ell(0, 14, 24, 14), '#C8CDDA', { ink: IK, lw: 2.4 }); S(ell(0, 14, 13, 7), '#7C2528', { ink: 0 });
  for (const k of [-1, 1]) { S(box(k * 250 - 28, 106, 56, 22, 6), '#30323C', { ink: IK, lw: 2 }); S(ell(k * 250, 117, 15, 7), '#AEB4C4', { ink: 0 }); for (let i = 0; i < 6; i++) S(`M${k * 276 - 18 + i * 8} 216l0 -48`, 0, { ink: 'rgba(120,124,140,.5)', lw: 2 }); }
  soft(ell(-120, -120, 90, 14, -.35), 'rgba(255,255,255,.14)', 6);
}

/* ---------- scene 1 + 3: the bedroom ---------- */
const BK = ['#2E7DBF', '#E2A72E', '#D6503F', '#2FA58E', '#7B5DB8', '#EDE6D4', '#E67E3C', '#3AA655'];
function bedroom(t, st) {
  const ZN = -1.2, ZB = 4;
  // shell
  Q([[-2.5, 2.6, ZN], [2.5, 2.6, ZN], [2.5, 2.6, ZB], [-2.5, 2.6, ZB]], lg(0, 0, 0, 260, '#7787AB', '#9AA8C6'));
  Q([[-2.5, 0, ZN], [-2.5, 0, ZB], [-2.5, 2.6, ZB], [-2.5, 2.6, ZN]], lg(-200, 0, 570, 0, '#8DA0C6', '#AEBBD6'));
  Q([[2.5, 0, ZN], [2.5, 0, ZB], [2.5, 2.6, ZB], [2.5, 2.6, ZN]], lg(1350, 0, 2100, 0, '#C4CEE2', '#A9B6D2'));
  Q(wallZ(ZB, -2.5, 2.5, 0, 2.6), lg(0, 260, 0, 665, '#BCC7DD', '#A9B6D1'));
  Q([[-2.5, 0, ZN], [2.5, 0, ZN], [2.5, 0, ZB], [-2.5, 0, ZB]], lg(0, 665, 0, 1120, '#8D7768', '#B19A86'));
  for (let x = -2.5; x <= 2.5; x += .2) Ln([x, 0, ZN], [x, 0, ZB], 'rgba(60,40,35,.26)', 1.3);
  const r = mulberry(4);
  for (let x = -2.5; x < 2.5; x += .2) for (let k = 0; k < 3; k++) { const z = ZN + r() * (ZB - ZN); Ln([x, 0, z], [x + .2, 0, z], 'rgba(60,40,35,.2)', 1.1); }
  // ceiling light, crown, baseboards
  { const a = pr(0, 2.6, 2); E(ell(a[0], a[1], 66, 12), '#CDD5E6'); E(ell(a[0], a[1] + 2, 42, 7), '#E4E9F3'); }
  for (const [c, k] of [['#CFD7E8', 0]]) {
    Q(wallX(-2.5, ZN, ZB, 2.5, 2.6), c); Q(wallX(2.5, ZN, ZB, 2.5, 2.6), c); Q(wallZ(ZB, -2.5, 2.5, 2.5, 2.6), c);
    Q(wallX(-2.5, ZN, ZB, 0, .13), c); Q(wallX(2.5, ZN, ZB, 0, .13), c); Q(wallZ(ZB, -2.5, 2.5, 0, .13), c);
  }

  shellDetail();
  // hallway through the doorway, the front door at the far end
  const DX0 = -1.4, DX1 = -.5, DH = 2.05, ZH = 8.5;
  within(poly(wallZ(ZB, DX0, DX1, 0, DH).map(q => pr(...q))), () => {
    const c = (DX0 + DX1) / 2;
    Q(wallZ(ZH, DX0 - .7, DX1 + .7, 0, 2.6), '#55648C');
    Q([[DX0, 0, ZB], [DX0, 0, ZH], [DX0, 2.4, ZH], [DX0, 2.4, ZB]], '#5F6E96');
    Q([[DX1, 0, ZB], [DX1, 0, ZH], [DX1, 2.4, ZH], [DX1, 2.4, ZB]], '#6E7DA4');
    Q([[DX0, 2.4, ZB], [DX1, 2.4, ZB], [DX1, 2.4, ZH], [DX0, 2.4, ZH]], '#4D5B80');
    Q([[DX0, 0, ZB], [DX1, 0, ZB], [DX1, 0, ZH], [DX0, 0, ZH]], '#6F5D55');
    Q([[c - .2, 0, ZB], [c + .2, 0, ZB], [c + .2, 0, ZH], [c - .2, 0, ZH]], '#8E3B38');
    Q(wallZ(ZH, c - .42, c + .42, 0, 2), '#2E3B5E'); Q(wallZ(ZH, c - .14, c + .14, 1.35, 1.75), '#9FC0F2');
    const w = pr(c, 1.55, ZH); glow(w[0], w[1], 60, 'rgba(170,200,255,.8)');
    const k = pr(c - .32, 1, ZH); E(ell(k[0], k[1], 2.2, 2.2), YEL, { ink: 0 });
  });
  Q(wallZ(ZB, DX0 - .08, DX0, 0, DH + .08), '#E3E8F2'); Q(wallZ(ZB, DX1, DX1 + .08, 0, DH + .08), '#E3E8F2'); Q(wallZ(ZB, DX0 - .08, DX1 + .08, DH, DH + .08), '#E3E8F2');
  Q(wallX(DX0, ZB, 3.2, 0, DH), lg(500, 0, 780, 0, '#8393B8', '#73839F'));   // open door leaf
  // key rack with empty hooks, switch, photos on back wall
  Q(wallZ(ZB, -2.2, -1.75, 1.32, 1.5), '#8A5A36');
  { const a = pr(-1.975, 1.45, ZB); ctx.fillStyle = '#F0E6CF'; ctx.font = `800 9px ${FONT}`; ctx.textAlign = 'center'; ctx.letterSpacing = '1px'; ctx.fillText('KEYS', a[0], a[1] + 2); for (const x of [-2.1, -1.975, -1.85]) { const p = pr(x, 1.36, ZB); S(`M${p[0]} ${p[1]}l0 5`, 0, { ink: '#E3E8F2', lw: 2 }); } }
  Q(wallZ(ZB, -.32, -.24, 1.1, 1.24), '#EDF0F6');
  for (const [x, w, h, y, c] of [[.1, .5, .66, 1.25, '#7FB3C8'], [.8, .62, .46, 1.42, '#D9A441'], [1.6, .42, .56, 1.3, '#C4564A']]) {
    Q(wallZ(ZB, x, x + w, y, y + h), '#3A3F55'); Q(wallZ(ZB, x + .04, x + w - .04, y + .04, y + h - .04), '#EFEADD'); Q(wallZ(ZB, x + .1, x + w - .1, y + .1, y + h - .1), c);
  }

  artInFrames();
  // left wall: window, curtains, bookshelf
  const W0 = .55, W1 = 2.05, WY0 = .95, WY1 = 2.15;
  Q(wallX(-2.5, W0 - .07, W1 + .07, WY0 - .07, WY1 + .07), '#E3E8F2');
  const pane = poly(wallX(-2.5, W0, W1, WY0, WY1).map(q => pr(...q)));
  within(pane, () => {
    ctx.fillStyle = lg(0, 100, 0, 620, '#102B6E', '#2E5DB0', '#4A7BC8'); ctx.fillRect(-300, 0, 800, 900);
    const q = mulberry(8); for (let i = 0; i < 40; i++) { ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fillRect(q() * 330, 120 + q() * 280, 2, 3); }
    const m = pr(-2.5, 1.86, 1.55); glow(m[0], m[1], 170, 'rgba(255,226,140,.7)'); S(ell(m[0], m[1], 22, 38), YEL, { ink: 0 }); S(ell(m[0] - 4, m[1] - 10, 4, 7), '#E8BB2F', { ink: 0 });
    S('M-40 640L-40 520C60 470 160 500 330 470L330 640Z', '#16305F', { ink: 0 });
  });
  for (let y = WY1 - .02; y > 1.68; y -= .055) Q(wallX(-2.49, W0, W1, y - .035, y), '#D7DEEA', { lw: 1 });
  Q(wallX(-2.49, (W0 + W1) / 2 - .02, (W0 + W1) / 2 + .02, WY0, WY1), '#E3E8F2'); Q(wallX(-2.49, W0, W1, 1.53, 1.57), '#E3E8F2');
  for (const [z0, z1] of [[.25, .72], [1.88, 2.35]]) {
    Q(wallX(-2.47, z0, z1, .55, 2.3), lg(0, 0, 0, 900, '#E4B64C', '#C99630'));
    for (let k = 1; k < 5; k++) { const z = lerp(z0, z1, k / 5); Ln([-2.47, .55, z], [-2.47, 2.3, z], 'rgba(120,80,20,.42)', 1.8); }
  }
  Q(wallX(-2.46, .16, 2.44, 2.3, 2.34), '#5E4A3E');
  // bookshelf
  const BX = -2.16, B0 = 2.45, B1 = 3.85;
  Q(flat(2.12, -2.5, BX, B0, B1), '#6A4A36');
  Q(wallX(BX, B0, B1, 0, 2.12), '#5A3F30');
  const bq = mulberry(21);
  for (let s = 0; s < 6; s++) {
    const y0 = .1 + s * .335, y1 = y0 + .3;
    Q(wallX(BX, B0 + .03, B1 - .03, y0, y1), '#3B2A22');
    let z = B0 + .05;
    while (z < B1 - .09) {
      const dz = .035 + bq() * .05, h = .19 + bq() * .09;
      if (bq() < .09) { z += dz * 1.6; continue; }
      Q(wallX(BX, z, z + dz, y0, y0 + h), BK[Math.floor(bq() * BK.length)], { ink: 'rgba(20,20,35,.3)', lw: 1 }); z += dz + .004;
    }
  }
  Q(wallZ(B0, -2.5, BX, 0, 2.12), '#7A5740');
  shelfDetail(BX, B0, B1);

  // right wall: closet, pictures
  Q(wallX(2.5, 2.95, 3.8, 0, 2.05), '#D7DEEA');
  for (const [a, b] of [[3, 3.35], [3.4, 3.75]]) { Q(wallX(2.49, a, b, .05, 2), '#C2CCDF'); for (let y = .25; y < 1.9; y += .12) Ln([2.49, y, a + .03], [2.49, y, b - .03], 'rgba(26,32,58,.25)', 1.2); }
  for (const [a, b, c] of [[.85, 1.25, '#3F7E8E'], [1.42, 1.72, '#C97A3A']]) { Q(wallX(2.5, a, b, 1.35, 1.88), '#3A3F55'); Q(wallX(2.49, a + .04, b - .04, 1.4, 1.83), '#EFEADD'); Q(wallX(2.49, a + .09, b - .09, 1.46, 1.77), c); }

  // rug
  Q(flat(.003, -1.6, .35, -.1, 2.5), '#DDE1E8'); Q(flat(.004, -1.5, .25, 0, 2.4), '#2F5D94'); Q(flat(.005, -1.36, .11, .14, 2.26), '#E6E0D0'); Q(flat(.006, -1.28, .03, .24, 2.16), '#3D76AE');
  for (let z = 0; z < 2.4; z += .3) Q(flat(.007, -1.28, .03, z + .24, z + .3), '#4B86BE', { ink: 0 });

  floorProps(t);
  // moonlight: a soft shaft, and the window lying on the floor
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  for (const [z0, z1] of [[.6, 1.26], [1.34, 2.0]]) for (const [x0, x1] of [[-2.0, -1.5], [-1.42, -.9]]) { ctx.fillStyle = 'rgba(165,195,255,.2)'; ctx.fill(poly(flat(.01, x0, x1, z0, z1).map(q => pr(...q)))); }
  const a0 = pr(-2.5, WY1, W0), a1 = pr(-2.5, WY1, W1), b1 = pr(-.9, 0, 2), b0 = pr(-.9, 0, .6);
  ctx.fillStyle = lg(a0[0], 0, b0[0], 0, 'rgba(160,190,255,.22)', 'rgba(160,190,255,.03)'); ctx.fill(poly([a0, a1, b1, b0]));
  ctx.restore();

  // nightstand, lamp, clock
  box3(1.98, 2.48, 0, .56, 2.35, 2.85, { front: '#8A5A36', side: '#6E4629', top: '#A06C44' });
  Q(wallZ(2.35, 2.03, 2.43, .32, .5), '#7A4E2E'); Q(wallZ(2.35, 2.03, 2.43, .08, .28), '#7A4E2E');
  { const k = pr(2.23, .41, 2.35); E(ell(k[0], k[1], 4, 4), YEL); const b = pr(2.33, .56, 2.6), c = pr(2.33, 1.0, 2.6);
    S(box(b[0] - 3, c[1], 6, b[1] - c[1]), '#B9A175', { ink: EL, lw: 1 }); E(`M${c[0] - 34} ${c[1] + 8}L${c[0] - 20} ${c[1] - 46}L${c[0] + 20} ${c[1] - 46}L${c[0] + 34} ${c[1] + 8}Z`, '#E8E0CC');
    const d = pr(2.12, .56, 2.48); S(box(d[0] - 26, d[1] - 26, 52, 26, 4), '#1A1A22', { ink: EL, lw: 1 }); glow(d[0], d[1] - 13, 54, 'rgba(225,37,27,.5)'); digit(3, d[0] - 20, d[1] - 21, 15, RED); ctx.fillStyle = RED; ctx.fillRect(d[0] - 9, d[1] - 17, 2, 2); ctx.fillRect(d[0] - 9, d[1] - 11, 2, 2); digit(0, d[0] - 5, d[1] - 21, 15, RED); digit(0, d[0] + 7, d[1] - 21, 15, RED); }

  standProps();
  // bed: headboard, frame, quilt, sleeper
  const BZ0 = .6, BZ1 = 2.2, BXL = .46, BXR = 2.46;
  Q(wallX(2.46, BZ0 - .06, BZ1 + .06, 0, 1.08), lg(0, 200, 0, 800, '#9A6A44', '#7A4E30'));
  for (let z = BZ0; z < BZ1; z += .27) Ln([2.46, 0, z], [2.46, 1.08, z], 'rgba(40,20,10,.28)', 1.4);
  for (const [x, z] of [[BXL + .06, BZ0 + .02], [BXR - .1, BZ0 + .02]]) box3(x, x + .08, 0, .16, z, z + .08, { front: '#6E4629', side: '#5E3B24', top: '#7A4E30' });
  box3(BXL, BXR, .14, .32, BZ0, BZ1, { front: '#8A5A36', side: '#73492C', top: '#A06C44' });
  Q(flat(.55, BXL, BXR, BZ0, BZ1), '#E9E6DC');
  // pillows
  { const p1 = pr(2.2, .62, 1.05), p2 = pr(2.22, .63, 1.75); E(ell(p2[0], p2[1], 66, 24, .12), '#F4F1E9'); E(ell(p1[0], p1[1], 80, 28, .1), '#FBF9F3'); }
  // quilt body
  const QL = BXL - .02, QR = 1.86, a = pr(QL, .56, BZ1), b = pr(QR, .56, BZ1), c = pr(QR, .56, BZ0 - .02), d = pr(QL, .56, BZ0 - .02), hump = pr(1.15, .94, 1.5), hump2 = pr(.72, .72, 1.4);
  const qp = P(`M${a[0]} ${a[1]}L${b[0]} ${b[1]}C${b[0] + 6} ${b[1] + 18} ${c[0] - 10} ${c[1] - 26} ${c[0]} ${c[1]}L${d[0]} ${d[1]}Z`);
  S(qp, lg(0, 620, 0, 720, '#3C69A8', '#2F5892'), { ink: EL, lw: 1.6 });
  const mound = P(`M${d[0] + 30} ${d[1] - 10}C${hump2[0] - 30} ${hump2[1]} ${hump2[0] + 10} ${hump2[1] + 6} ${hump2[0] + 50} ${hump2[1] + 8}C${hump[0] - 40} ${hump[1] + 2} ${hump[0] + 60} ${hump[1] - 10} ${b[0] + 20} ${b[1] + 30}C${c[0] - 40} ${c[1] - 12} ${c[0] - 10} ${c[1] - 6} ${c[0]} ${c[1]}L${d[0] + 30} ${d[1]}Z`);
  S(mound, lg(0, 570, 0, 720, '#4F80C2', '#2F5892'), { ink: 0 });
  within(mound, () => { for (let x = .55; x < 1.9; x += .22) { const m = pr(x, .9, 1.45), n = pr(x + .02, .54, BZ0); S(`M${m[0]} ${m[1]}Q${m[0] + 6} ${(m[1] + n[1]) / 2} ${n[0]} ${n[1]}`, 0, { ink: 'rgba(230,230,245,.3)', lw: 2.5 }); } });
  S(mound, 0, { ink: 'rgba(26,32,58,.5)', lw: 2 });
  // folded sheet edge
  { const e = pr(QR, .57, BZ1), f = pr(QR, .58, BZ0 - .02), g = pr(QR + .15, .58, BZ0 - .02), h = pr(QR + .13, .57, BZ1); E(`M${e[0]} ${e[1]}L${f[0]} ${f[1]}L${g[0]} ${g[1]}L${h[0]} ${h[1]}Z`, '#F4F1E9'); }
  // quilt drape on the side
  { const p = pr(QL, .56, BZ0 - .02), q = pr(QR, .56, BZ0 - .02), u = pr(QR, .24, BZ0 - .02), v = pr(QL, .24, BZ0 - .02);
    const dr = P(`M${p[0]} ${p[1]}L${q[0]} ${q[1]}L${u[0]} ${u[1]}Q${(u[0] + v[0]) / 2 + 40} ${u[1] + 12} ${(u[0] + v[0]) / 2} ${u[1] + 2}Q${(u[0] + v[0]) / 2 - 50} ${u[1] - 8} ${v[0]} ${v[1]}Z`);
    S(dr, lg(0, p[1], 0, u[1] + 10, '#2F5892', '#254878'), { ink: EL, lw: 1.6 });
    within(dr, () => { for (let k = 1; k < 7; k++) { const x = lerp(p[0], q[0], k / 7); S(`M${x} ${p[1]}q${(k % 2 ? 5 : -5)} 40 0 120`, 0, { ink: 'rgba(14,26,56,.4)', lw: 2 }); } S(box(p[0] - 5, u[1] - 12, q[0] - p[0] + 10, 5), 'rgba(235,235,245,.34)', { ink: 0 }); }); }
  // you asleep or lying awake: head in true profile
  { const h = pr(2.14, .78, 1.3), IK = '#2A2A38';
    S(ell(h[0] - 20, h[1] + 66, 62, 30, .14), lg(0, h[1] + 36, 0, h[1] + 96, '#7BA2C0', '#5A7F9A'), { ink: IK, lw: 3.4 });
    ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(-.22);
    S('M-4 28L-6 48L30 50L34 24Z', '#E0AE88', { ink: IK, lw: 3.4 });
    const fp = P('M6-40C28-42 40-22 38-2C38 12 30 20 20 26C12 32 2 36-8 34C-16 36-23 33-25 27C-26 23-27 20-24 17C-28 15-28 12-26 10C-30 7-37 5-37 1C-36-2-32-6-30-12C-30-30-14-40 6-40Z');
    S(fp, lg(-36, 0, 38, 0, '#F4CDAA', '#E2B08A'), { ink: IK, lw: 3.4 });
    within(fp, () => { soft(ell(-12, 12, 12, 8), 'rgba(205,110,96,.2)', 4); soft('M38-10L40 30L6 34Z', 'rgba(150,84,80,.28)', 5); });
    S('M-30-14C-30-44 28-54 42-14C44 2 36 12 28 6C30-8 14-20-6-22C-16-24-26-22-30-14Z', lg(0, -46, 0, 8, '#3E3449', '#201A29'), { ink: IK, lw: 3.4 });
    S('M-22-30C-6-44 20-42 32-20M-10-26C4-36 18-30 26-14', 0, { ink: 'rgba(130,122,160,.55)', lw: 1.5 });
    S('M12-4C20-10 26 0 22 8C20 14 14 14 12 10Z', '#EDBE98', { ink: IK, lw: 2.6 }); S('M16-1C20-2 21 4 18 7', 0, { ink: 'rgba(120,70,60,.6)', lw: 1.4 });
    S('M-26-16Q-16-22-6-16', 0, { ink: '#2C2535', lw: 3.4 });
    if (st.awake) { S('M-27-6Q-18-13-8-6Q-18-1-27-6Z', '#FBF7EF', { ink: IK, lw: 1.8 }); S(ell(-20, -6, 3.8, 3.8), '#2A1A14', { ink: 0 }); S(ell(-19, -7.5, 1.2, 1.2), '#fff', { ink: 0 }); }
    else S('M-27-6Q-18-1-8-6', 0, { ink: IK, lw: 2.6 });
    S('M-26 16Q-20 17-14 15', 0, { ink: 'rgba(90,44,40,.8)', lw: 2 });
    S('M-30 4Q-26 8-22 6', 0, { ink: 'rgba(110,62,54,.7)', lw: 1.6 });
    ctx.restore(); }
  bedDetail(st, t);
  // slippers
  for (const x of [.62, .78]) { const p = pr(x, 0, .34); E(`M${p[0]} ${p[1]}c6-22 38-22 46 0l0 16c-16 10-36 10-46 0z`, '#6E8FBF', { ink: 'rgba(26,32,58,.6)', lw: 2 }); }

  // dog + floor shadow
  const DX = 980, DY = 842, DS = 1.1;
  soft(ell(DX - 44, DY + 4, 220, 20), 'rgba(16,14,34,.5)', 9);
  dog(DX, DY, DS, st.a);
  if (st.keys) st.keys(mouth(DX, DY, DS, st.a));
  dust(t);
}
function shot1(t) {
  const p = ss(t / C1), z = lerp(1.0, 1.12, p);
  ctx.save(); cam(z, lerp(960, 1040, p), lerp(540, 585, p));
  bedroom(t, { a: .24 + .02 * Math.sin(t * 3), keys: m => keysArt(m[0] + 2, m[1] + 10, .72, 1.25) });
  ctx.restore();
}
function shot3(t) {
  const p = seg(t, C2, C3), z = lerp(1.95, 2.3, ss(p)), rel = KEYS - .24, A0 = .72;
  const a = lerp(A0 - .1, A0, eo(seg(t, C2, rel))) - .34 * eio(seg(t, KEYS + .12, KEYS + .6));
  const land = [1176, 652], KS = .74, zc = z;
  ctx.save(); cam(z, 1110, 620, 960, 520);
  bedroom(t, {
    a, awake: true,
    keys: m => {
      if (t < rel) keysArt(m[0] + 2, m[1] + 10, KS, 1.25);
      else if (t < KEYS) { const q = seg(t, rel, KEYS); keysArt(lerp(m[0] + 2, land[0], q), lerp(m[1] + 10, land[1], q * q), KS, lerp(1.25, -.15, q)); }
      else { const b = seg(t, KEYS, KEYS + .16); keysArt(land[0], land[1] - 12 * Math.sin(Math.PI * b), KS, -.15); }
      clink(land[0] + 8, land[1] - 6, seg(t, KEYS, KEYS + .4), zc);
    },
  });
  ctx.restore();
}

/* ---------- scene 2: you, awake, night through the window behind ---------- */
function shot2(t) {
  const p = seg(t, C1, C2), z = lerp(1.0, 1.1, ss(p));
  ctx.save(); cam(z, 960, 480);
  ctx.fillStyle = lg(0, 0, 0, 1080, '#D7DCE6', '#BFC7D6'); ctx.fillRect(-100, -100, 2200, 1300);
  // window wall
  nightBand(-100, 130, 2120, 640);
  S('M-100 640L2020 640L2020 790L-100 790Z', '#3C4A68', { ink: 0 });
  // neighbour houses across the street
  for (const [x, w, c] of [[-40, 360, '#3C4F7C'], [380, 300, '#475A86'], [1250, 340, '#425682'], [1650, 330, '#3A4C78']]) {
    E(`M${x} 650L${x} 560L${x + w / 2} 500L${x + w} 560L${x + w} 650Z`, c, { ink: 'rgba(12,20,50,.5)' });
    E(box(x + 40, 580, 54, 44), '#26365E'); E(box(x + w - 96, 580, 54, 44), '#26365E');
  }
  S(box(-100, 650, 2120, 6), '#E6EAF3', { ink: 0 });
  streetDetail();
  lamp(250, 360, 300, 1.15); lamp(1690, 360, 300, 1.15);
  // mullions
  for (const x of [-20, 640, 1280, 1940]) S(box(x, 118, 34, 700), '#25304A', { ink: 0 });
  S(box(-100, 118, 2120, 24), '#25304A', { ink: 0 }); S(box(-100, 760, 2120, 30), '#25304A', { ink: 0 });
  ctx.fillStyle = lg(0, 790, 0, 1100, '#D9D2C4', '#BDB5A6'); ctx.fillRect(-100, 790, 2200, 400);

  roomFrame();
  ctx.save(); ctx.translate(960, 166); ctx.scale(.78, .78); ctx.translate(-960, -180);
  you(t);
  ctx.restore();
  ctx.restore();

  // foreground: nightstand and clock
  S(box(-80, 900, 560, 240, 6), lg(0, 900, 0, 1100, '#A06C44', '#7A4E30'), { lw: 5 });
  S(box(64, 690, 350, 214, 26), lg(0, 690, 0, 900, '#3A3B46', '#16161C'), { lw: 5.5 });
  S(box(92, 716, 294, 160, 12), '#140607', { lw: 4 });
  glow(240, 790, 280, 'rgba(225,37,27,.4)');
  const c = RED; digit(3, 112, 742, 104, c); ctx.fillStyle = c; ctx.fillRect(184, 770, 12, 12); ctx.fillRect(184, 812, 12, 12); digit(0, 208, 742, 104, c); digit(0, 280, 742, 104, c);
  ctx.font = `800 22px ${FONT}`; ctx.letterSpacing = '1px'; ctx.textAlign = 'left'; ctx.fillStyle = c; ctx.fillText('AM', 346, 846);
  clockDetail();
}

/* ---------- scene 4: CCTV, the car in the driveway ---------- */
function house() {
  nightBand(-100, -100, 2200, 800);
  glow(790, 150, 220, 'rgba(255,226,140,.7)'); S(ell(790, 150, 42, 42), YEL, { ink: 0 }); S(ell(776, 138, 8, 8), '#E8BB2F', { ink: 0 }); S(ell(804, 166, 6, 6), '#E8BB2F', { ink: 0 });
  // lawn, road edge
  ctx.fillStyle = lg(0, 620, 0, 1100, '#3E8A63', '#2B6A4C'); ctx.fillRect(-100, 620, 2200, 500);
  const g = mulberry(3); ctx.strokeStyle = 'rgba(14,50,34,.4)'; ctx.lineWidth = 1.8;
  for (let i = 0; i < 300; i++) { const x = g() * 1400 - 60, v = g(), y = 640 + v * v * 430, h = 6 + v * 11; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 2, y - h); ctx.moveTo(x + 7, y); ctx.lineTo(x + 5, y - h * .8); ctx.stroke(); }
  // roof + walls
  E('M520 300L1060 104L1900 104L2040 300Z', lg(0, 104, 0, 300, '#4C5573', '#39415E'));
  ctx.strokeStyle = 'rgba(14,16,34,.34)'; ctx.lineWidth = 1.6;
  for (let y = 128; y < 300; y += 22) { ctx.beginPath(); ctx.moveTo(500, y); ctx.lineTo(2040, y); ctx.stroke(); }
  E(box(580, 300, 1440, 340), lg(0, 300, 0, 640, '#C9D1E2', '#AEB8CE'));
  ctx.strokeStyle = 'rgba(40,46,74,.2)'; ctx.lineWidth = 1.4;
  for (let y = 318; y < 640; y += 18) { ctx.beginPath(); ctx.moveTo(580, y); ctx.lineTo(2020, y); ctx.stroke(); }
  E(box(540, 288, 1500, 16, 2), '#EEF1F7');
  // windows, door, doorbell
  for (const x of [620]) { E(box(x, 372, 76, 130), '#EEF1F7'); E(box(x + 8, 380, 60, 114), '#1F3560'); }
  E(box(730, 346, 156, 294), '#EEF1F7'); E(box(744, 360, 128, 280), lg(0, 360, 0, 640, '#B8423C', '#94302E'));
  for (const [y, h] of [[378, 92], [486, 134]]) for (const x of [758, 812]) E(box(x, y, 46, h, 2), 'rgba(50,10,14,.16)');
  E(ell(858, 516, 6, 6), YEL); E(box(902, 470, 18, 32, 4), '#22232D'); S(ell(911, 494, 3.5, 3.5), CCTV, { ink: 0 });
  E(box(700, 640, 216, 16, 2), '#C8CCD6'); E(box(680, 656, 256, 16, 2), '#B3B8C4');
  // walkway
  E('M706 672L910 672L730 1100L280 1100Z', lg(0, 672, 0, 1100, '#BFC3CE', '#9AA0AE'));
  for (const y of [720, 790, 880, 990]) { const u = (y - 672) / 428; E(`M${lerp(706, 280, u)} ${y}L${lerp(910, 730, u)} ${y}`, 0); }
  for (const x of [956, 998, 1040, 1082]) E(ell(x, 618, 32, 30), '#2F7D5B', { ink: 'rgba(12,50,34,.5)' });
  // mailbox
  E(box(150, 790, 14, 170), '#7A4E30'); E('M100 724Q100 694 130 694L196 694Q220 694 220 724L220 794L100 794Z', '#3E4A6A'); E(box(206, 704, 7, 40), RED);
  // garage
  E(box(1140, 330, 700, 310), '#EEF1F7');
  E(box(1160, 350, 660, 290), lg(0, 350, 0, 640, '#DDE2EC', '#C0C7D6'));
  for (let y = 350; y < 640; y += 58) { E(`M1160 ${y}L1820 ${y}`, 0); for (let x = 1178; x < 1800; x += 102) E(box(x, y + 11, 86, 36, 2), 'rgba(40,46,74,.07)'); }
  // driveway
  E('M1140 640L1840 640L2260 1100L700 1100Z', lg(0, 640, 0, 1100, '#A8AEBC', '#7D8392'));
  E('M1490 640L1480 1100M1098 840L1980 840', 0);
  houseDetail();
  // streetlamp
  lamp(520, 170, 640, 1.5);
}
function car(cx, cy, s) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  const lw = 4 / s;
  S(ell(0, 212, 410, 42), 'rgba(0,0,0,.45)', { ink: 0 });
  S(box(-322, 124, 92, 96, 16), '#141418', { lw }); S(box(230, 124, 92, 96, 16), '#141418', { lw });
  const body = P('M-340 40C-346 -6 -320 -28 -288 -40L-222 -160C-212 -184 -190 -196 -160 -198L160 -198C190 -196 212 -184 222 -160L288 -40C320 -28 346 -6 340 40L336 160C334 178 320 186 300 186L-300 186C-320 186 -334 178 -336 160Z');
  S(body, lg(-340, -200, 340, 190, '#B23A36', '#7C2528'), { ink: 0 });
  within(body, () => {
    S('M-360 86L360 86L360 200L-360 200Z', 'rgba(0,0,0,.3)', { ink: 0 });
    S('M-330 -10C-200 -44 200 -44 330 -10L340 12C200 -20 -200 -20 -340 12Z', 'rgba(255,255,255,.2)', { ink: 0 });
  });
  S(body, 0, { lw });
  // windshield: a black pane with one reflected streak
  const ws = P('M-196 -172Q0 -190 196 -172L258 -50Q0 -78 -258 -50Z');
  S(ws, lg(0, -190, 0, -50, '#2A3B5E', '#0A0E1C'), { ink: 0 });
  within(ws, () => { S('M-120 -200L-40 -200L-160 -30L-240 -30Z', 'rgba(190,215,255,.16)', { ink: 0 }); S('M-20 -200L10 -200L-110 -30L-140 -30Z', 'rgba(190,215,255,.1)', { ink: 0 }); });
  S(ws, 0, { lw });
  S('M-200 -70L-60 -80', 0, { ink: '#10121C', lw: 8 / s }); S('M200 -70L60 -80', 0, { ink: '#10121C', lw: 8 / s });
  S(box(-392, -60, 70, 40, 12), '#7C2528', { lw }); S(box(322, -60, 70, 40, 12), '#7C2528', { lw });
  // lights (off), grille, plate
  for (const k of [-1, 1]) { const hl = P(`M${k * 330} 18L${k * 318} 74L${k * 170} 74L${k * 150} 30Z`); S(hl, lg(k * 330, 18, k * 160, 74, '#C9D0DC', '#6B7280'), { lw }); S(`M${k * 290} 34L${k * 280} 62L${k * 240} 62L${k * 236} 34Z`, 'rgba(10,12,20,.55)', { lw: lw * .7 }); }
  S(box(-132, 36, 264, 62, 10), '#16161C', { lw }); for (let x = -112; x <= 112; x += 28) S(`M${x} 42L${x} 92`, 0, { ink: '#3A3C48', lw: 3 / s });
  S(box(-290, 118, 580, 44, 14), '#26262E', { lw });
  S(box(-86, 112, 172, 58, 6), '#E9E6D8', { lw });
  ctx.fillStyle = '#1A1A22'; ctx.font = `800 30px ${FONT}`; ctx.textAlign = 'center'; ctx.letterSpacing = '1px'; ctx.fillText('3AM 001', 0, 152);
  carDetail();
  ctx.restore();
}
function banner(t) {
  // black plate, hazard ends, red type: words land with the voice
  const BW = 880, BH = 128, X = 960 - BW / 2 - 420, Y = 300, bp = eo(seg(t, C3, C3 + .18));
  ctx.save(); ctx.translate(X + BW / 2, Y + BH / 2); ctx.scale(lerp(.86, 1, bp), lerp(.86, 1, bp)); ctx.translate(-BW / 2, -BH / 2); ctx.globalAlpha = bp;
  const plate = box(0, 0, BW, BH, 8);
  S(plate, '#0E0E12', { ink: '#0E0E12', lw: 3 });
  within(plate, () => {
    for (const [x0, w] of [[0, 56], [BW - 56, 56]]) { ctx.save(); ctx.beginPath(); ctx.rect(x0, 0, w, BH); ctx.clip(); ctx.fillStyle = YEL; ctx.fillRect(x0, 0, w, BH); ctx.fillStyle = '#0E0E12'; for (let y = -BH; y < BH * 2; y += 44) { ctx.beginPath(); ctx.moveTo(x0 - 10, y); ctx.lineTo(x0 + w + 10, y - 60); ctx.lineTo(x0 + w + 10, y - 38); ctx.lineTo(x0 - 10, y + 22); ctx.fill(); } ctx.restore(); }
    for (const y of [0, BH - 10]) { ctx.save(); ctx.fillStyle = YEL; ctx.fillRect(56, y, BW - 112, 10); ctx.fillStyle = '#0E0E12'; for (let x = 56; x < BW - 56; x += 44) { ctx.beginPath(); ctx.moveTo(x, y + 10); ctx.lineTo(x + 12, y); ctx.lineTo(x + 26, y); ctx.lineTo(x + 14, y + 10); ctx.fill(); } ctx.restore(); }
  });
  ctx.font = `900 84px ${FONT}`; ctx.letterSpacing = '2px'; ctx.textAlign = 'left'; ctx.fillStyle = RED;
  const ws = ['DO', 'NOT', 'DRIVE'], sp = ctx.measureText(' ').width, full = ws.reduce((s, w) => s + ctx.measureText(w).width, 0) + sp * 2;
  let x = (BW - full) / 2;
  ws.forEach((w, i) => { if (t >= wt(20 + i)) ctx.fillText(w, x, BH / 2 + 30); x += ctx.measureText(w).width + sp; });
  ctx.restore();
}
function shot4(t) {
  const p = seg(t, C3, T.dur), z = lerp(1, 1.08, ss(p));
  ctx.save(); cam(z, 1300, 620, 1300, 620);
  house();
  car(1480, 760, .86);
  // red X lands on the car with "drive"
  const xp = eo(seg(t, wt(22), wt(22) + .16));
  if (xp > 0) {
    ctx.save(); ctx.lineCap = 'butt';
    for (const [a, b, c, d] of [[1170, 530, 1790, 960], [1790, 530, 1170, 960]]) {
      const ex = lerp(a, c, xp), ey = lerp(b, d, xp);
      ctx.strokeStyle = '#7E0F0B'; ctx.lineWidth = 42; ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(ex, ey); ctx.stroke();
      ctx.strokeStyle = RED; ctx.lineWidth = 32; ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(ex, ey); ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
  // CCTV pass: faint green, scanlines, soft edges, rounded plate
  tint('#39FF88', 'multiply', .12);
  ctx.fillStyle = 'rgba(8,16,14,.13)';
  const off = Math.round(t * FPS) % 5;
  for (let y = off; y < 1080; y += 5) ctx.fillRect(0, y, 1920, 2);
  ctx.fillStyle = rg(960, 540, 1160, 'rgba(0,0,0,0)', 'rgba(0,0,0,.06)', 'rgba(0,0,0,.62)'); ctx.fillRect(0, 0, 1920, 1080);
  ctx.save(); ctx.strokeStyle = 'rgba(57,255,136,.22)'; ctx.lineWidth = 3; ctx.shadowColor = CCTV; ctx.shadowBlur = 18; ctx.stroke(box(26, 26, 1868, 1028, 34)); ctx.restore();
  const fr = new Path2D(); fr.rect(0, 0, 1920, 1080); fr.roundRect(14, 14, 1892, 1052, 34); ctx.fillStyle = '#0B0B10'; ctx.fill(fr, 'evenodd');
  ctx.font = `600 20px ${FONT}`; ctx.letterSpacing = '5px'; ctx.textAlign = 'left'; ctx.fillStyle = 'rgba(242,242,242,.72)';
  ctx.fillText('CAM 02  ·  DRIVEWAY  //  INTRODUCTION', 64, 72);
  ctx.font = `800 34px ${FONT}`; ctx.letterSpacing = '3px'; ctx.textAlign = 'right'; ctx.fillStyle = RED;
  ctx.fillText('3:00 AM', 1858, 84);
  if (Math.floor(t * 2.5) % 2 === 0) { ctx.beginPath(); ctx.arc(1660, 72, 9, 0, 7); ctx.fill(); }
  banner(t);
}

/* ---------- overlays ---------- */
function hud(t) {
  const f = Math.round(t * FPS), tc = `00:00:${String(Math.floor(t)).padStart(2, '0')}:${String(f % FPS).padStart(2, '0')}`;
  ctx.save(); ctx.font = `600 20px ${FONT}`; ctx.letterSpacing = '5px'; ctx.fillStyle = 'rgba(30,34,52,.55)';
  ctx.textAlign = 'left'; ctx.fillText('ADVISORY 001  ·  THE KEYS  //  INTRODUCTION', 64, 66);
  ctx.textAlign = 'right'; ctx.fillText(tc, 1856, 66);
  ctx.restore();
}
function vignette() { ctx.fillStyle = rg(960, 540, 1200, 'rgba(0,0,0,0)', 'rgba(10,14,40,.03)', 'rgba(10,14,40,.34)'); ctx.fillRect(0, 0, 1920, 1080); }
function captions(t) {
  let ph = null; for (const p of PHRASES) if (t >= wt(p[0]) - .001) ph = p;
  if (!ph) return;
  ctx.save(); ctx.font = `800 36px ${FONT}`; ctx.letterSpacing = '1px'; ctx.textAlign = 'left';
  const ws = T.words.slice(ph[0], ph[1] + 1).map(w => w.text.toUpperCase());
  const sp = ctx.measureText(' ').width, full = ws.reduce((s, w) => s + ctx.measureText(w).width, 0) + sp * (ws.length - 1);
  const by = 982, bh = 58, bx = 960 - full / 2 - 34, bw = full + 68;
  ctx.save(); ctx.filter = 'blur(10px)'; ctx.fillStyle = 'rgba(6,6,10,.72)'; ctx.fillRect(bx, by, bw, bh); ctx.restore();
  let x = 960 - full / 2;
  ws.forEach((w, i) => {
    const on = t >= wt(ph[0] + i) - .001;
    ctx.fillStyle = on ? '#FFFFFF' : 'rgba(255,255,255,.58)';
    ctx.fillText(w, x, by + 42); x += ctx.measureText(w).width + sp;
  });
  ctx.restore();
}

/* ---------- glitch: red/cyan split, horizontal static, shake ---------- */
function present(t) {
  const g = t >= C3 && t < C3 + GLITCH;
  octx.setTransform(1, 0, 0, 1, 0, 0); octx.globalCompositeOperation = 'source-over'; octx.globalAlpha = 1;
  if (!g) { octx.drawImage(SC, 0, 0); return; }
  const f = Math.round(t * FPS), r = mulberry(f * 7919 + 13), k = 1 - .6 * seg(t, C3, C3 + GLITCH), dx = (10 + 26 * r()) * k;
  for (const [c, col] of [[tr, '#ff0000'], [tc, '#00ffff']]) {
    c.globalCompositeOperation = 'source-over'; c.drawImage(SC, 0, 0);
    c.globalCompositeOperation = 'multiply'; c.fillStyle = col; c.fillRect(0, 0, 1920, 1080);
  }
  octx.fillStyle = '#000'; octx.fillRect(0, 0, 1920, 1080);
  octx.translate((r() - .5) * 26 * k, (r() - .5) * 18 * k);
  octx.globalCompositeOperation = 'lighter';
  octx.drawImage(TR, -dx, 0); octx.drawImage(TC, dx, 0);
  octx.setTransform(1, 0, 0, 1, 0, 0); octx.globalCompositeOperation = 'source-over';
  for (let i = 0; i < 7; i++) { const y = Math.floor(r() * 1000), h = 12 + Math.floor(r() * 64), o = (r() - .5) * 240 * k; octx.drawImage(out, 0, y, 1920, h, o, y, 1920, h); }
  for (let i = 0; i < 46; i++) {
    const y = Math.floor(r() * 1080), h = 1 + Math.floor(r() * 3), x = r() * 1500, w = 120 + r() * 900;
    octx.fillStyle = r() < .72 ? W : (r() < .5 ? RED : '#2AD4D4'); octx.globalAlpha = .25 + .6 * r(); octx.fillRect(x, y, w, h);
  }
  octx.globalAlpha = 1;
}

window.render = t => {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.setLineDash([]); ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#0A0A0A'; ctx.fillRect(0, 0, 1920, 1080);
  if (t < C1) shot1(t); else if (t < C2) shot2(t); else if (t < C3) shot3(t); else shot4(t);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  bloom();
  if (t < C3) { vignette(); hud(t); }
  captions(t);
  present(t);
};
await document.fonts.load(`800 40px 'Montserrat'`); await document.fonts.ready;
window.render(0);
window.READY = true;
