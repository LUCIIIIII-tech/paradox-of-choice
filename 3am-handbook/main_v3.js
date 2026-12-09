// The 3AM Handbook, Advisory 001: 5-second look sample, v3 (reference art style). Frame = render(t).
import { lerp, seg, ss, eo, eio, mulberry } from '/core/lib.js';

const INK = '#14141C', W = '#F2F2F2', RED = '#E1251B', YEL = '#FFD23F', CCTV = '#39FF88';
const FONT = "'Montserrat', sans-serif", FPS = 30;
const out = document.getElementById('c'), octx = out.getContext('2d');
const mk = () => { const c = document.createElement('canvas'); c.width = 1920; c.height = 1080; return c; };
const SC = mk(), ctx = SC.getContext('2d');
const TR = mk(), tr = TR.getContext('2d'), TC = mk(), tc = TC.getContext('2d');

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
  far: P('M34-150L30-14C30-6 44-6 54-4C60-2 60 4 54 4L-2 4L-4-130Z'),
  tail: P('M-124-16Q-190-22-246-10Q-256-4-246 2Q-190 8-120 2Z'),
  body: P('M-128 0C-170-36-172-112-128-152C-100-178-66-226-34-268L16-298L56-252C66-216 64-186 52-158L50-22C52-12 66-12 78-10C86-8 86 0 78 0L18 0L14-122C2-102-14-78-22-52L-14-18C-2-14 8-10 8 0Z'),
  head: P('M-46 44C-54-14-30-58 14-62C36-63 46-52 58-36L112-29C124-28 129-20 128-10L125 8C123 17 112 21 100 21L60 23C46 27 40 42 40 64L-44 64Z'),
  headLine: P('M-46 44C-54-14-30-58 14-62C36-63 46-52 58-36L112-29C124-28 129-20 128-10L125 8C123 17 112 21 100 21L60 23C46 27 40 42 40 64'),
  ear: P('M-34-30Q-46-78-38-98Q-4-86 20-58Z'),
  pivot: [15, -272],
};
function dog(x, y, s, a, lift = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const lw = 4 / s;
  // sticker halo, as in the references
  ctx.save(); ctx.strokeStyle = 'rgba(235,240,255,.92)'; ctx.lineWidth = 9 / s; ctx.lineJoin = 'round';
  for (const p of [DOG.far, DOG.tail, DOG.body]) ctx.stroke(p);
  ctx.translate(DOG.pivot[0], DOG.pivot[1]); ctx.rotate(a); ctx.stroke(DOG.head); ctx.stroke(DOG.ear);
  ctx.restore();

  S(DOG.far, '#6E4526', { lw }); S(DOG.tail, '#7A4C28', { lw });
  S(DOG.body, lg(-160, -300, 60, 0, '#C98B4C', '#A9692F'), { ink: 0 });
  within(DOG.body, () => {
    S('M-190-30C-130-120-70-190-20-236L60-320L-80-330L-230-120Z', '#3A2A25', { ink: 0 });           // saddle
    S('M64-268C30-236 18-176 30-128L24 0L70 0L84-260Z', '#E5C393', { ink: 0 });                       // chest
    S('M-180 10C-150-50-90-80-30-58L-14 10Z', 'rgba(60,30,20,.26)', { ink: 0 });                      // haunch shade
    for (let i = 0; i < 6; i++) S(`M${34 - i * 2} ${-230 + i * 22}l-10 8l12 3`, 0, { ink: 'rgba(120,80,40,.65)', lw: lw * .7 });
  });
  S(DOG.body, 0, { lw });
  S('M-22-52C-60-84-112-92-146-58', 0, { ink: 'rgba(20,20,28,.55)', lw: lw * .8 });
  S('M60-6l0-7M70-5l0-7', 0, { lw: lw * .7 }); S('M-6-4l0-7M-16-4l0-7', 0, { lw: lw * .7 });
  S('M-128-152C-100-178-66-226-34-268', 0, { ink: '#BFD4FF', lw: lw * .9 });                          // moon rim
  S('M-30-258L60-228L55-208L-37-239Z', '#C23A30', { lw });                                            // collar
  S(ell(46, -198, 11, 11), '#E8B93A', { lw: lw * .8 });

  ctx.translate(DOG.pivot[0], DOG.pivot[1]); ctx.rotate(a);
  S(DOG.head, '#C08146', { ink: 0 });
  within(DOG.head, () => {
    S('M-60-70L60-70L60-34L20-18L-60 0Z', '#3A2A25', { ink: 0 });
    S('M56-36L112-29C124-28 132-20 130-8L70-10Z', '#3A2A25', { ink: 0 });
  });
  S(DOG.headLine, 0, { lw });
  S(DOG.ear, '#2E211E', { lw }); S('M-30-40Q-38-72-34-84Q-12-74 6-58Z', '#7A4A44', { ink: 0 });
  S(ell(120, -18, 11, 9), '#0E0E12', { lw: lw * .6 }); S(ell(116, -21, 3, 2), '#9AA6C8', { ink: 0 });
  S('M126 5L76 6', 0, { lw: lw * .9 }); S('M76 6q-8 0-12 -5', 0, { lw: lw * .8 });
  S(ell(44, -27, 9.5, 7.5), '#E8E1C8', { lw: lw * .7 }); S(ell(46, -27, 6, 6), '#5A3518', { ink: 0 });
  S(ell(47, -27, 3.2, 3.2), '#0B0B0F', { ink: 0 }); S(ell(49, -30, 1.8, 1.8), '#fff', { ink: 0 });
  S('M32-40q14-8 26 0', 0, { lw: lw * .8 });
  for (const [a2, b2] of [[92, -6], [102, -8], [98, 0]]) S(ell(a2, b2, 1.4, 1.4), '#1c1410', { ink: 0 });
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
const EL = 'rgba(26,32,58,.34)';                       // environment line: thin, never black
function poly(pts) { const p = new Path2D(); pts.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); p.closePath(); return p; }
const Q = (pts3, fill, o = {}) => S(poly(pts3.map(q => pr(...q))), fill, { ink: o.ink ?? EL, lw: o.lw ?? 1.6 });
const E = (d, fill, o = {}) => S(d, fill, { ink: o.ink ?? EL, lw: o.lw ?? 1.6 });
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
  const q = mulberry(5); for (let i = 0; i < 50; i++) { ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(x + q() * w, y + q() * h * .45, 2, 2); }
  S(`M${x} ${y + h * .56}C${x + w * .2} ${y + h * .46} ${x + w * .4} ${y + h * .56} ${x + w * .6} ${y + h * .5}C${x + w * .8} ${y + h * .45} ${x + w * .9} ${y + h * .52} ${x + w} ${y + h * .5}L${x + w} ${y + h}L${x} ${y + h}Z`, '#1C3A7C', { ink: 0 });
  S(`M${x} ${y + h * .63}C${x + w * .25} ${y + h * .57} ${x + w * .5} ${y + h * .66} ${x + w * .75} ${y + h * .6}C${x + w * .85} ${y + h * .58} ${x + w * .95} ${y + h * .62} ${x + w} ${y + h * .6}L${x + w} ${y + h}L${x} ${y + h}Z`, '#17315F', { ink: 0 });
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

  // right wall: closet, pictures
  Q(wallX(2.5, 2.95, 3.8, 0, 2.05), '#D7DEEA');
  for (const [a, b] of [[3, 3.35], [3.4, 3.75]]) { Q(wallX(2.49, a, b, .05, 2), '#C2CCDF'); for (let y = .25; y < 1.9; y += .12) Ln([2.49, y, a + .03], [2.49, y, b - .03], 'rgba(26,32,58,.25)', 1.2); }
  for (const [a, b, c] of [[.85, 1.25, '#3F7E8E'], [1.42, 1.72, '#C97A3A']]) { Q(wallX(2.5, a, b, 1.35, 1.88), '#3A3F55'); Q(wallX(2.49, a + .04, b - .04, 1.4, 1.83), '#EFEADD'); Q(wallX(2.49, a + .09, b - .09, 1.46, 1.77), c); }

  // rug
  Q(flat(.003, -1.6, .35, -.1, 2.5), '#DDE1E8'); Q(flat(.004, -1.5, .25, 0, 2.4), '#2F5D94'); Q(flat(.005, -1.36, .11, .14, 2.26), '#E6E0D0'); Q(flat(.006, -1.28, .03, .24, 2.16), '#3D76AE');
  for (let z = 0; z < 2.4; z += .3) Q(flat(.007, -1.28, .03, z + .24, z + .3), '#4B86BE', { ink: 0 });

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
  // sleeper, in profile on the pillow
  { const h = pr(2.14, .78, 1.3), s = 1;
    ctx.save(); ctx.translate(h[0], h[1]); ctx.scale(s, s); ctx.rotate(-.18);
    S(ell(0, 0, 34, 39), lg(-30, 0, 30, 0, '#F0C8A4', '#DDAE88'), { lw: 3.5 });
    S('M-30 -14C-34 -52 34 -56 38 -6C40 12 26 20 18 12C18 -4 8 -12 -6 -14Z', '#2B2433', { lw: 3.5 });
    if (st.awake) { S(ell(-13, 3, 7.5, 6.5), '#FBF7EF', { lw: 2.2 }); S(ell(-16, 3, 3.6, 3.6), '#201820', { ink: 0 }); S('M-24 -8q10 -5 20 -1', 0, { ink: '#2C2535', lw: 4 }); } else S('M-20 4q7 5 14 1', 0, { lw: 3 });
    S('M-34 6l-6 8l7 2', 0, { lw: 3 }); S('M-24 24q7 2 12 -2', 0, { lw: 2.6 });
    ctx.restore(); }
  // slippers
  for (const x of [.62, .78]) { const p = pr(x, 0, .34); E(`M${p[0]} ${p[1]}c6-22 38-22 46 0l0 16c-16 10-36 10-46 0z`, '#6E8FBF', { ink: 'rgba(26,32,58,.6)', lw: 2 }); }

  // dog + floor shadow
  const DX = 980, DY = 842, DS = 1.1;
  E(ell(DX - 40, DY + 4, 210, 22), 'rgba(30,30,50,.28)', { ink: 0 });
  dog(DX, DY, DS, st.a);
  if (st.keys) st.keys(mouth(DX, DY, DS, st.a));
}
function shot1(t) {
  const p = ss(t / C1), z = lerp(1.0, 1.07, p);
  ctx.save(); cam(z, lerp(960, 1010, p), lerp(540, 570, p));
  bedroom(t, { a: .24 + .02 * Math.sin(t * 3), keys: m => keysArt(m[0] + 2, m[1] + 10, .72, 1.25) });
  ctx.restore();
}
function shot3(t) {
  const p = seg(t, C2, C3), z = lerp(2.0, 2.2, ss(p)), rel = KEYS - .24, A0 = .72;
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
  const p = seg(t, C1, C2), z = lerp(1.0, 1.06, ss(p));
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
  lamp(250, 360, 300, 1.15); lamp(1690, 360, 300, 1.15);
  S(box(1180, 660, 150, 34, 10), '#B9BFCE', { ink: 'rgba(12,20,50,.5)', lw: 1.5 });
  // mullions
  for (const x of [-20, 640, 1280, 1940]) S(box(x, 118, 34, 700), '#25304A', { ink: 0 });
  S(box(-100, 118, 2120, 24), '#25304A', { ink: 0 }); S(box(-100, 760, 2120, 30), '#25304A', { ink: 0 });
  ctx.fillStyle = lg(0, 790, 0, 1100, '#D9D2C4', '#BDB5A6'); ctx.fillRect(-100, 790, 2200, 400);

  // you
  const IK = { lw: 5.5 };
  S('M520 1160C530 860 640 760 800 716L1120 716C1280 760 1390 860 1400 1160Z', lg(520, 0, 1400, 0, '#6F8FA8', '#52738E'), IK);
  within(P('M520 1160C530 860 640 760 800 716L1120 716C1280 760 1390 860 1400 1160Z'), () => {
    S('M1180 700C1260 800 1270 980 1240 1180L1420 1180L1420 700Z', 'rgba(26,36,70,.3)', { ink: 0 });
    S('M700 860C720 940 730 1020 716 1120M1210 870C1196 950 1190 1030 1204 1120M880 880Q960 930 1040 880', 0, { ink: 'rgba(20,28,50,.4)', lw: 3.5 });
  });
  S('M856 640L846 730Q960 806 1074 730L1064 640Z', '#E0B08E', IK);
  S('M858 690Q960 760 1062 690L1066 720Q960 780 854 720Z', 'rgba(120,70,70,.32)', { ink: 0 });
  S('M836 726Q960 816 1084 726L1100 744Q960 846 820 744Z', '#3F5E78', IK);
  S(ell(800, 442, 20, 34), '#EBBE9A', IK); S(ell(1120, 442, 20, 34), '#DBAA84', IK);
  const head = P('M806 372C806 222 1114 222 1114 372C1118 520 1040 640 960 648C880 640 802 520 806 372Z');
  S(head, lg(806, 0, 1114, 0, '#F4CDAA', '#E7B890'), { ink: 0 });
  within(head, () => S('M1044 230C1096 360 1076 560 960 668L1140 668L1140 230Z', 'rgba(140,80,80,.2)', { ink: 0 }));
  S(head, 0, IK);
  S('M794 396C770 230 880 170 972 182C1080 176 1146 262 1126 396C1114 340 1092 306 1062 288C1006 314 900 318 852 288C826 310 806 348 794 396Z', lg(0, 180, 0, 400, '#3A3145', '#221C2B'), IK);
  S('M880 216C930 196 1000 200 1048 226', 0, { ink: '#6C6484', lw: 4.5 });
  const op = eo(seg(t, C1, C1 + .14)), look = -9 * eio(seg(t, C1 + .42, C1 + .62));
  for (const [ex, sd] of [[892, -1], [1028, 1]]) {
    const ey = 420, hh = 19 * op + 2, eye = P(`M${ex - 34} ${ey + 2}Q${ex} ${ey - hh * 1.5} ${ex + 34} ${ey + 2}Q${ex} ${ey + hh * .9} ${ex - 34} ${ey + 2}Z`);
    S(eye, '#FBF7EF', { ink: 0 });
    within(eye, () => { S(ell(ex + look, ey - 1, 16, 16), '#4A2E1E', { ink: 0 }); S(ell(ex + look, ey - 1, 8, 8), '#0D0B10', { ink: 0 }); S(ell(ex + look + 5, ey - 7, 4, 4), '#fff', { ink: 0 }); });
    S(`M${ex - 36} ${ey + 2}Q${ex} ${ey - hh * 1.5} ${ex + 36} ${ey + 2}`, 0, { lw: 7 });
    S(`M${ex - 26} ${ey + 16}Q${ex} ${ey + 22} ${ex + 26} ${ey + 14}`, 0, { ink: 'rgba(120,70,60,.45)', lw: 2.5 });
    S(`M${ex - 44} ${ey - 42 - 8 * op}Q${ex} ${ey - 64 - 10 * op} ${ex + 44} ${ey - 44 - 4 * op}`, 0, { ink: '#2C2535', lw: 15 });
  }
  S('M956 450Q946 500 950 522Q964 534 984 524', 0, { ink: 'rgba(90,50,40,.8)', lw: 4 });
  S('M924 574Q960 568 996 574', 0, { lw: 5 });
  // blanket
  const q = P('M360 950C640 890 1260 890 1560 950L1640 1200L280 1200Z');
  S(q, lg(0, 900, 0, 1100, '#4F80C2', '#2F5892'), IK);
  S('M560 930C600 990 620 1060 600 1150M1320 930C1290 990 1280 1060 1300 1150M900 912C910 980 900 1060 910 1150', 0, { ink: 'rgba(14,26,56,.4)', lw: 4 });
  ctx.restore();

  // foreground: nightstand and clock
  S(box(-80, 900, 560, 240, 6), lg(0, 900, 0, 1100, '#A06C44', '#7A4E30'), { lw: 5 });
  S(box(64, 690, 350, 214, 26), lg(0, 690, 0, 900, '#3A3B46', '#16161C'), { lw: 5.5 });
  S(box(92, 716, 294, 160, 12), '#140607', { lw: 4 });
  glow(240, 790, 280, 'rgba(225,37,27,.4)');
  const c = RED; digit(3, 112, 742, 104, c); ctx.fillStyle = c; ctx.fillRect(184, 770, 12, 12); ctx.fillRect(184, 812, 12, 12); digit(0, 208, 742, 104, c); digit(0, 280, 742, 104, c);
  ctx.font = `800 22px ${FONT}`; ctx.letterSpacing = '1px'; ctx.textAlign = 'left'; ctx.fillStyle = c; ctx.fillText('AM', 346, 846);
}

/* ---------- scene 4: CCTV, the car in the driveway ---------- */
function house() {
  nightBand(-100, -100, 2200, 800);
  glow(340, 130, 240, 'rgba(255,226,140,.7)'); S(ell(340, 130, 46, 46), YEL, { ink: 0 }); S(ell(326, 118, 8, 8), '#E8BB2F', { ink: 0 }); S(ell(354, 146, 6, 6), '#E8BB2F', { ink: 0 });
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
  const p = seg(t, C3, T.dur), z = lerp(1, 1.05, ss(p));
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
  if (t < C3) { vignette(); hud(t); }
  captions(t);
  present(t);
};
await document.fonts.load(`800 40px 'Montserrat'`); await document.fonts.ready;
window.render(0);
window.READY = true;
