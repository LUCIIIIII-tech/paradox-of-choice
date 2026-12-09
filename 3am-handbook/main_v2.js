// The 3AM Handbook, Advisory 001: 5-second look sample, v2 (detailed outlined illustration). Frame = render(t).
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
  ctx.save(); ctx.strokeStyle = 'rgba(235,240,255,.92)'; ctx.lineWidth = 13 / s; ctx.lineJoin = 'round';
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

/* ---------- quilt ---------- */
const QC = ['#B5403A', '#D9A441', '#2F8C8C', '#E5DCC3', '#4A5F9E', '#C96F3A'];
function patch(pts, col) {
  const p = new Path2D(); pts.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); p.closePath();
  S(p, col, { ink: 'rgba(20,20,28,.55)', lw: 2 });
}
function quiltGrid(tl, tr2, br, bl, cols, rows, seed) {
  const r = mulberry(seed), at = (u, v) => [lerp(lerp(tl[0], tr2[0], u), lerp(bl[0], br[0], u), v), lerp(lerp(tl[1], tr2[1], u), lerp(bl[1], br[1], u), v)];
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const a = i / cols, b = (i + 1) / cols, c = j / rows, d = (j + 1) / rows;
    patch([at(a, c), at(b, c), at(b, d), at(a, d)], QC[Math.floor(r() * QC.length)]);
  }
}

/* ---------- scene 1 + 3: the bedroom ---------- */
function bedroom(t, st) {
  // wall, trim
  ctx.fillStyle = lg(0, 0, 0, 660, '#31416B', '#46598A'); ctx.fillRect(-500, -400, 3000, 1060);
  ctx.fillStyle = '#26335A'; ctx.fillRect(-500, 58, 3000, 26);
  ctx.fillStyle = '#8796BE'; ctx.fillRect(-500, 84, 3000, 4);
  for (let x = -428; x < 2400; x += 92) { ctx.fillStyle = 'rgba(255,255,255,.035)'; ctx.fillRect(x, 88, 46, 540); }
  // floor
  ctx.fillStyle = lg(0, 650, 0, 1100, '#6A4C39', '#3B2A22'); ctx.fillRect(-500, 650, 3000, 700);
  const r = mulberry(11);
  ctx.strokeStyle = 'rgba(15,10,10,.42)'; ctx.lineWidth = 2.5;
  for (let x = -2400; x < 4400; x += 170) {
    const tx = 960 + (x - 960) * .48;
    ctx.beginPath(); ctx.moveTo(tx, 650); ctx.lineTo(x, 1140); ctx.stroke();
    for (let k = 0; k < 2; k++) { const v = r(), y = lerp(650, 1140, v * v), a = lerp(tx, x, v * v), b = lerp(tx + 82, x + 170, v * v); ctx.beginPath(); ctx.moveTo(a, y); ctx.lineTo(b, y); ctx.stroke(); }
  }
  S(box(-500, 618, 3000, 32), lg(0, 618, 0, 650, '#D3DAEA', '#8E9ABA'), { lw: 3 });

  // window
  S(box(118, 128, 324, 362, 3), '#C7D0E4', { lw: 4 });
  const pane = box(134, 144, 292, 330);
  within(pane, () => {
    ctx.fillStyle = lg(0, 144, 0, 474, '#0C1636', '#27407A'); ctx.fillRect(134, 144, 292, 330);
    const q = mulberry(5); for (let i = 0; i < 26; i++) { ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fillRect(134 + q() * 292, 150 + q() * 180, 2, 2); }
    ctx.fillStyle = rg(320, 232, 120, 'rgba(255,225,130,.38)', 'rgba(255,225,130,0)'); ctx.fillRect(134, 144, 292, 330);
    S(ell(320, 232, 40, 40), YEL, { ink: 0 }); S(ell(308, 222, 8, 8), '#E8BB2F', { ink: 0 }); S(ell(332, 246, 6, 6), '#E8BB2F', { ink: 0 });
    S('M120 474L120 400L190 356L262 402L262 382L340 382L340 330L420 330L440 474Z', '#0A1024', { ink: 0 });
    S(box(180, 410, 18, 22), '#0E1A36', { ink: 0 });
    for (let y = 144; y < 240; y += 13) { S(box(134, y, 292, 9), '#BFC9DF', { ink: 'rgba(20,20,28,.5)', lw: 1.5 }); }
  });
  S(pane, 0, { lw: 4 });
  S('M280 144L280 474M134 310L426 310', 0, { ink: '#C7D0E4', lw: 9 }); S('M280 144L280 474M134 310L426 310', 0, { lw: 1.5 });
  S(box(100, 486, 360, 18, 3), '#E2E7F2', { lw: 4 });
  S('M92 108L150 108C166 240 130 380 156 520L88 520Z', lg(92, 0, 156, 0, '#C08B2F', '#E2B24A'), { lw: 4 });
  S('M468 108L410 108C394 240 430 380 404 520L472 520Z', lg(404, 0, 472, 0, '#E2B24A', '#B8842B'), { lw: 4 });
  S('M112 120C120 240 104 380 116 510M138 120C150 240 122 360 136 512M440 120C430 240 452 380 444 510', 0, { ink: 'rgba(20,20,28,.4)', lw: 2.5 });
  S(box(70, 100, 420, 12, 6), '#3A2A25', { lw: 3 });

  // pictures above the bed
  const frame = (x, y, w, h, fn) => { S(box(x, y, w, h), '#3A2A25', { lw: 4 }); S(box(x + 10, y + 10, w - 20, h - 20), '#EDE6D4', { lw: 2 }); const p = box(x + 22, y + 22, w - 44, h - 44); within(p, fn); S(p, 0, { lw: 2 }); };
  frame(760, 176, 150, 190, () => { ctx.fillStyle = '#7FB3C8'; ctx.fillRect(760, 176, 150, 190); S('M770 330L822 240L862 300L884 268L920 330Z', '#3F6E6A', { ink: 0 }); S(ell(868, 224, 12, 12), '#E8B93A', { ink: 0 }); });
  frame(936, 150, 210, 150, () => { ctx.fillStyle = '#D9A441'; ctx.fillRect(936, 150, 210, 150); ctx.save(); ctx.translate(1038, 278); ctx.scale(.3, .3); S(DOG.body, '#3A2A25', { ink: 0 }); S(DOG.tail, '#3A2A25', { ink: 0 }); ctx.translate(15, -272); S(DOG.head, '#3A2A25', { ink: 0 }); S(DOG.ear, '#3A2A25', { ink: 0 }); ctx.restore(); });
  frame(1172, 196, 120, 120, () => { ctx.fillStyle = '#B5403A'; ctx.fillRect(1172, 196, 120, 120); S(ell(1232, 256, 22, 22), '#E5DCC3', { ink: 0 }); });

  // key rack with empty hooks, by the door
  S(box(1400, 268, 118, 46, 4), '#7A4C28', { lw: 4 });
  ctx.fillStyle = '#F0E6CF'; ctx.font = `800 15px ${FONT}`; ctx.textAlign = 'center'; ctx.letterSpacing = '3px'; ctx.fillText('KEYS', 1459, 288);
  for (const x of [1424, 1459, 1494]) S(`M${x} 298L${x} 310Q${x} 318 ${x + 8} 314`, 0, { ink: '#D6DCE8', lw: 4 });

  // door
  S(box(1560, 150, 232, 500), '#D3DAEA', { lw: 4 });
  S(box(1578, 168, 196, 482), lg(1578, 0, 1774, 0, '#7D8DB4', '#5E6E98'), { lw: 4 });
  for (const [y, h] of [[194, 180], [398, 220]]) for (const x of [1600, 1686]) { S(box(x, y, 68, h, 3), lg(0, y, 0, y + h, '#6A7AA3', '#576792'), { lw: 3 }); S(box(x + 9, y + 9, 50, h - 18, 2), 0, { ink: 'rgba(20,20,28,.35)', lw: 2 }); }
  S(ell(1596, 396, 10, 10), '#E8B93A', { lw: 3 }); S(box(1590, 356, 12, 18, 3), '#E8B93A', { lw: 2.5 });
  // light switch + jacket
  S(box(1822, 372, 34, 52, 4), '#E2E7F2', { lw: 3 }); S(box(1834, 386, 10, 22, 2), '#AAB3C8', { lw: 2 });

  // rug
  S(ell(760, 912, 520, 118), '#7A2F2C', { lw: 4 });
  S(ell(760, 912, 470, 98), '#D9A441', { ink: 0 }); S(ell(760, 912, 440, 86), '#7A2F2C', { ink: 0 }); S(ell(760, 912, 300, 50), '#2F6F73', { ink: 0 }); S(ell(760, 912, 270, 40), '#7A2F2C', { ink: 0 });

  // moonlight on the floor
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = lg(200, 490, 600, 1040, 'rgba(120,150,230,.34)', 'rgba(120,150,230,.05)');
  ctx.beginPath(); ctx.moveTo(134, 474); ctx.lineTo(426, 474); ctx.lineTo(900, 1060); ctx.lineTo(380, 1060); ctx.fill(); ctx.restore();

  // headboard, bed
  S('M1326 420Q1360 392 1396 420L1396 806L1326 806Z', lg(1326, 0, 1396, 0, '#8A5A36', '#5E3B24'), { lw: 4 });
  S('M1340 440L1340 790M1360 430L1360 790M1380 436L1380 790', 0, { ink: 'rgba(20,20,28,.3)', lw: 2.5 });
  S(box(660, 770, 26, 50), '#5E3B24', { lw: 4 }); S(box(1286, 770, 26, 50), '#5E3B24', { lw: 4 });
  S(box(640, 722, 690, 58, 4), lg(0, 722, 0, 780, '#8A5A36', '#5E3B24'), { lw: 4 });
  // pillows
  S('M1140 566C1190 548 1290 548 1318 580C1330 612 1300 640 1260 640L1160 640C1126 636 1120 584 1140 566Z', '#E9E4D8', { lw: 4 });
  S('M1160 600C1200 590 1260 590 1296 604', 0, { ink: 'rgba(20,20,28,.3)', lw: 2.5 });
  // sleeper
  if (st.sleeper) {
    S(box(1140, 600, 70, 50, 20), '#D9A77F', { lw: 4 });
    S(ell(1200, 566, 52, 46, -.1), '#E0B08A', { lw: 4 });
    S('M1158 540C1170 506 1236 502 1252 548C1256 560 1248 566 1240 560C1216 536 1180 536 1160 558Z', '#2A2030', { lw: 4 });
    S('M1158 572q9 7 20 2', 0, { lw: 3.5 }); S('M1150 590q5 5 12 2', 0, { ink: 'rgba(20,20,28,.6)', lw: 3 });
    S('M1146 566q-7 6 -1 11', 0, { lw: 3 });
  }
  // quilt top with the body under it
  const qs = P('M640 722L700 606C740 590 800 600 850 596C920 548 1020 540 1100 572C1130 584 1150 596 1168 612L1320 640L1330 722Z');
  within(qs, () => {
    quiltGrid([640, 530], [1330, 530], [1330, 730], [640, 730], 13, 5, 41);
    S('M760 640C860 600 1000 610 1120 640L1140 720L780 720Z', 'rgba(20,24,60,.2)', { ink: 0 });
    S('M640 700C800 660 1100 680 1330 720L1330 740L640 740Z', 'rgba(20,24,60,.26)', { ink: 0 });
    ctx.fillStyle = lg(0, 540, 0, 620, 'rgba(180,200,255,.28)', 'rgba(180,200,255,0)'); ctx.fillRect(640, 530, 690, 100);
  });
  S(qs, 0, { lw: 4 });
  // drape
  const dr = P('M640 722L1330 722L1330 760Q1200 772 1100 762Q985 774 870 762Q760 772 640 758Z');
  within(dr, () => quiltGrid([640, 722], [1330, 722], [1330, 776], [640, 776], 13, 1, 7));
  S(dr, 0, { lw: 4 });

  // nightstand
  S(box(1406, 560, 136, 16, 3), '#8A5A36', { lw: 4 }); S(box(1414, 576, 120, 190), lg(0, 576, 0, 766, '#7A4C2C', '#5A3722'), { lw: 4 });
  S(box(1426, 590, 96, 66, 3), '#6A4228', { lw: 3 }); S(ell(1474, 622, 8, 8), '#E8B93A', { lw: 3 }); S(box(1426, 668, 96, 82, 3), '#6A4228', { lw: 3 });
  S(box(1422, 766, 18, 34), '#5A3722', { lw: 4 }); S(box(1510, 766, 18, 34), '#5A3722', { lw: 4 });
  // lamp + clock + glass
  S('M1438 560L1446 494L1462 494L1470 560Z', '#D9A441', { lw: 4 });
  S('M1414 494L1432 410L1476 410L1494 494Z', lg(1414, 0, 1494, 0, '#E9DFC4', '#BFB397'), { lw: 4 });
  S(box(1478, 524, 58, 36, 5), '#17171D', { lw: 3 });
  ctx.fillStyle = rg(1507, 542, 90, 'rgba(225,37,27,.32)', 'rgba(225,37,27,0)'); ctx.fillRect(1400, 450, 220, 180);
  digit(3, 1484, 531, 22, RED); ctx.fillStyle = RED; ctx.fillRect(1499, 536, 3, 3); ctx.fillRect(1499, 545, 3, 3); digit(0, 1505, 531, 22, RED); digit(0, 1519, 531, 22, RED);

  // slippers, toy
  for (const x of [1000, 1062]) { S(`M${x} 860C${x + 6} 836 ${x + 44} 836 ${x + 52} 860L${x + 54} 880C${x + 40} 892 ${x + 12} 892 ${x} 880Z`, '#5A7FA8', { lw: 4 }); S(`M${x + 6} 862C${x + 16} 850 ${x + 36} 850 ${x + 46} 862`, 0, { ink: 'rgba(20,20,28,.5)', lw: 2.5 }); }
  S('M150 880l50-18l6 12l14-4l10 18l-16 6l-6 12l-14-2l-48 18l-10 -12l-14 -6l10-16Z', '#E5DCC3', { lw: 4 });
  // plant
  S('M40 650L120 650L108 760L52 760Z', '#B5603A', { lw: 4 });
  S('M78 650C50 560 10 540 -10 560C20 580 44 610 66 650ZM84 650C96 560 126 520 160 524C136 556 112 600 96 650ZM76 650C66 560 76 500 96 470C110 520 100 590 90 650Z', '#2E6B55', { lw: 4 });

  // the dog and the keys
  const DX = 540, DY = 884, DS = 1.25;
  dog(DX, DY, DS, st.a);
  if (st.keys) st.keys(mouth(DX, DY, DS, st.a));

  tint('#5C72B8', 'multiply', .55);
}

function shot1(t) {
  const p = t / C1, z = lerp(1.01, 1.09, ss(p));
  ctx.save(); cam(z, lerp(960, 880, ss(p)), lerp(540, 570, ss(p)));
  bedroom(t, { sleeper: true, a: .24 + .02 * Math.sin(t * 3), keys: m => keysArt(m[0] + 2, m[1] + 10, .72, 1.25) });
  ctx.restore();
}
function shot3(t) {
  const p = seg(t, C2, C3), z = lerp(2.05, 2.28, ss(p)), rel = KEYS - .24, A0 = .72;
  const a = lerp(A0 - .1, A0, eo(seg(t, C2, rel))) - .34 * eio(seg(t, KEYS + .12, KEYS + .6));
  const land = [812, 640], KS = .78, zc = z;
  ctx.save(); cam(z, 760, 610, 960, 520);
  bedroom(t, {
    sleeper: true, a,
    keys: m => {
      if (t < rel) keysArt(m[0] + 2, m[1] + 10, KS, 1.25);
      else if (t < KEYS) { const q = seg(t, rel, KEYS); keysArt(lerp(m[0] + 2, land[0], q), lerp(m[1] + 10, land[1], q * q), KS, lerp(1.25, -.15, q)); }
      else { const b = seg(t, KEYS, KEYS + .16); keysArt(land[0], land[1] - 12 * Math.sin(Math.PI * b), KS, -.15); }
      clink(land[0] + 8, land[1] - 6, seg(t, KEYS, KEYS + .4), zc);
    },
  });
  ctx.restore();
}

/* ---------- scene 2: you, awake ---------- */
function shot2(t) {
  const p = seg(t, C1, C2), z = lerp(1.0, 1.07, ss(p));
  ctx.save(); cam(z, 1000, 520);
  ctx.fillStyle = lg(0, 0, 0, 1080, '#2C3A62', '#3F5183'); ctx.fillRect(-100, -100, 2200, 1300);
  S(box(640, 120, 840, 900, 30), lg(640, 0, 1480, 0, '#8A5A36', '#5E3B24'), { lw: 5 });          // headboard
  for (const x of [760, 880, 1000, 1120, 1240, 1360]) S(`M${x} 130L${x} 1010`, 0, { ink: 'rgba(20,20,28,.28)', lw: 3 });
  S('M640 640C760 590 930 610 1000 660L1000 900L640 900Z', '#E9E4D8', { lw: 5 });                  // pillows
  S('M1480 640C1360 590 1190 610 1120 660L1120 900L1480 900Z', '#DAD4C6', { lw: 5 });
  // shoulders
  S('M640 1120C660 900 800 820 950 790L1170 790C1330 820 1460 900 1480 1120Z', lg(640, 0, 1480, 0, '#3F8E8E', '#2A6C70'), { lw: 5 });
  S('M930 796L1060 900L1190 796L1170 770L950 770Z', '#E0B08A', { lw: 5 });
  S('M930 792L1000 920L1060 884L1120 920L1190 792L1214 806L1124 960L1060 906L996 960L906 806Z', '#2A5C60', { lw: 5 });
  // neck, head
  S('M996 630L986 800Q1060 852 1134 800L1124 630Z', '#CF9D76', { lw: 5 });
  S('M992 680Q1060 740 1128 680L1132 730Q1060 770 988 730Z', 'rgba(70,40,70,.3)', { ink: 0 });
  S(ell(888, 470, 26, 44), '#E0B08A', { lw: 5 }); S(ell(1232, 470, 26, 44), '#CF9D76', { lw: 5 });
  const head = P('M902 400C902 240 1218 240 1218 400C1222 530 1160 672 1060 688C960 672 898 530 902 400Z');
  S(head, lg(902, 0, 1218, 0, '#EDC09A', '#DEAD86'), { ink: 0 });
  within(head, () => {
    S('M1120 240C1190 380 1160 620 1060 760L1260 760L1260 240Z', 'rgba(80,50,90,.22)', { ink: 0 });
  });
  S(head, 0, { lw: 5 });
  // hair
  S('M888 440C870 250 990 200 1070 214C1190 200 1250 300 1232 440C1216 400 1204 360 1176 336C1130 362 1020 372 960 340C924 366 906 400 888 440Z', lg(0, 200, 0, 440, '#2A2030', '#191420'), { lw: 5 });
  S('M980 250C1030 226 1100 232 1150 262', 0, { ink: '#5A5478', lw: 4 });
  // eyes: snap open, then slide toward the dog
  const op = eo(seg(t, C1, C1 + .14)), look = -13 * eio(seg(t, C1 + .42, C1 + .62));
  for (const [ex, side] of [[984, -1], [1136, 1]]) {
    const ey = 462, hh = 31 * op + 3, eye = P(`M${ex - 47} ${ey}Q${ex} ${ey - hh * 1.5} ${ex + 47} ${ey}Q${ex} ${ey + hh * .95} ${ex - 47} ${ey}Z`);
    S(eye, '#F6F2E8', { ink: 0 });
    within(eye, () => {
      S(ell(ex + look, ey, 21, 21), '#6A4426', { lw: 3 }); S(ell(ex + look, ey, 11, 11), '#0E0C12', { ink: 0 });
      S(ell(ex + look + 7, ey - 8, 5, 5), '#FFFFFF', { ink: 0 });
    });
    S(eye, 0, { lw: 5 });
    S(`M${ex - 50} ${ey - 56 - 10 * op}Q${ex + 6 * side} ${ey - 78 - 12 * op} ${ex + 50} ${ey - 54 - 6 * op}`, 0, { ink: '#2A2030', lw: 15 });
  }
  S('M1064 494L1050 552Q1060 564 1078 556', 0, { lw: 4.5 });
  S('M1024 612Q1060 602 1096 612Q1062 634 1024 612Z', '#6E2F33', { lw: 4.5 });
  // blind stripes of moonlight across everything
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.translate(-200, -60); ctx.rotate(-.1);
  for (let i = 0; i < 9; i++) { ctx.fillStyle = 'rgba(140,170,255,.13)'; ctx.fillRect(0, 150 + i * 118, 2400, 50); }
  ctx.restore();
  // quilt edge in front
  const q = P('M560 980Q1060 900 1560 980L1600 1200L520 1200Z');
  within(q, () => quiltGrid([520, 880], [1600, 880], [1600, 1200], [520, 1200], 11, 3, 23));
  S(q, 0, { lw: 5 });
  tint('#5C72B8', 'multiply', .4);
  ctx.restore();

  // foreground clock, its own light
  const fx = lerp(-8, 8, ss(p));
  ctx.save(); ctx.translate(fx, 0);
  ctx.fillStyle = rg(330, 720, 560, 'rgba(225,37,27,.22)', 'rgba(225,37,27,0)'); ctx.fillRect(0, 100, 1000, 980);
  S(box(-60, 880, 720, 40, 5), '#7A4C2C', { lw: 5 }); S(box(-60, 920, 720, 220), lg(0, 920, 0, 1120, '#5A3722', '#3C2518'), { lw: 5 });
  S(box(60, 610, 500, 270, 34), lg(0, 610, 0, 880, '#2C2D36', '#101015'), { lw: 5 });
  S(box(92, 642, 436, 206, 16), '#120506', { lw: 4 });
  const c = RED;
  digit(3, 128, 680, 130, c); ctx.fillStyle = c; ctx.fillRect(218, 712, 15, 15); ctx.fillRect(218, 766, 15, 15); digit(0, 250, 680, 130, c); digit(0, 340, 680, 130, c);
  ctx.font = `800 34px ${FONT}`; ctx.letterSpacing = '2px'; ctx.textAlign = 'left'; ctx.fillStyle = c; ctx.fillText('AM', 436, 808);
  S(box(120, 594, 90, 20, 6), '#4A4C58', { lw: 4 }); S(box(410, 594, 90, 20, 6), '#4A4C58', { lw: 4 });
  ctx.restore();
}

/* ---------- scene 4: CCTV, the car in the driveway ---------- */
function house() {
  ctx.fillStyle = lg(0, 0, 0, 620, '#0A1230', '#22365F'); ctx.fillRect(-100, -100, 2200, 800);
  const q = mulberry(9); for (let i = 0; i < 70; i++) { ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fillRect(q() * 1920, q() * 300, 2, 2); }
  ctx.fillStyle = rg(330, 150, 170, 'rgba(255,225,130,.34)', 'rgba(255,225,130,0)'); ctx.fillRect(100, 0, 500, 340);
  S(ell(330, 150, 48, 48), YEL, { ink: 0 }); S(ell(316, 138, 9, 9), '#E8BB2F', { ink: 0 }); S(ell(346, 166, 7, 7), '#E8BB2F', { ink: 0 });
  // trees
  S('M-60 560C-60 380 40 300 130 360C200 290 330 340 340 450C400 470 420 540 400 600L-60 600Z', '#12324A', { lw: 4 });
  S('M0 470C40 420 90 420 130 450M180 420C230 400 280 420 300 470', 0, { ink: 'rgba(160,200,230,.2)', lw: 3 });
  // ground
  ctx.fillStyle = lg(0, 620, 0, 1100, '#2F6B4B', '#1E4A36'); ctx.fillRect(-100, 620, 2200, 500);
  const g = mulberry(3); ctx.strokeStyle = 'rgba(10,30,20,.45)'; ctx.lineWidth = 2.5;
  for (let i = 0; i < 240; i++) { const x = g() * 1400 - 60, v = g(), y = 640 + v * v * 430, h = 7 + v * 13; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 3, y - h); ctx.moveTo(x + 8, y); ctx.lineTo(x + 6, y - h * .8); ctx.stroke(); }
  // house front
  S('M560 300L1100 120L1880 120L2000 300Z', lg(0, 120, 0, 300, '#3A3F55', '#282C40'), { lw: 5 });
  ctx.strokeStyle = 'rgba(10,10,20,.5)'; ctx.lineWidth = 2.5;
  for (let y = 150; y < 300; y += 30) { ctx.beginPath(); ctx.moveTo(500, y); ctx.lineTo(2000, y); ctx.stroke(); }
  S(box(600, 300, 1400, 340), lg(0, 300, 0, 640, '#8E97B2', '#6F7894'), { lw: 5 });
  ctx.strokeStyle = 'rgba(20,20,35,.3)'; ctx.lineWidth = 2;
  for (let y = 322; y < 640; y += 22) { ctx.beginPath(); ctx.moveTo(600, y); ctx.lineTo(2000, y); ctx.stroke(); }
  S(box(560, 286, 1460, 20, 3), '#D3DAEA', { lw: 4 });
  // front door, porch, doorbell
  S(box(720, 350, 150, 290), '#D3DAEA', { lw: 4 }); S(box(734, 364, 122, 276), lg(0, 364, 0, 640, '#A33A36', '#7C2A28'), { lw: 4 });
  for (const [y, h] of [[382, 96], [494, 130]]) for (const x of [748, 800]) S(box(x, y, 42, h, 2), 'rgba(20,10,10,.2)', { ink: 'rgba(20,20,28,.5)', lw: 2.5 });
  S(ell(844, 516, 7, 7), '#E8B93A', { lw: 2.5 }); S(box(884, 470, 20, 34, 4), '#1A1A22', { lw: 3 }); S(ell(894, 494, 4, 4), CCTV, { ink: 0 });
  S(box(690, 640, 210, 18, 2), '#AEB4C4', { lw: 4 }); S(box(670, 658, 250, 18, 2), '#979DAF', { lw: 4 });
  // walkway
  S('M696 676L894 676L720 1100L280 1100Z', lg(0, 676, 0, 1100, '#8C92A2', '#6B7080'), { lw: 4 });
  for (const [a, b] of [[720, 880], [792, 800], [900, 730]]) S(`M${lerp(696, 280, (a - 676) / 424) + 0} ${a}L${lerp(894, 720, (a - 676) / 424)} ${a}`, 0, { ink: 'rgba(20,20,28,.5)', lw: 2.5 });
  // hedge + mailbox
  for (const x of [944, 990, 1036, 1082]) S(ell(x, 610, 36, 34), '#245240', { lw: 4 });
  S(box(150, 790, 16, 170), '#6E4526', { lw: 4 }); S('M96 720Q96 688 130 688L200 688Q226 688 226 720L226 794L96 794Z', '#30364C', { lw: 4 }); S(box(212, 700, 8, 44), RED, { lw: 2.5 });
  // garage
  S(box(1150, 330, 680, 310), '#D3DAEA', { lw: 5 });
  S(box(1170, 350, 640, 290), lg(0, 350, 0, 640, '#BEC5D6', '#9CA4B8'), { lw: 4 });
  for (let y = 350; y < 640; y += 58) { S(`M1170 ${y}L1810 ${y}`, 0, { lw: 3 }); for (let x = 1190; x < 1800; x += 102) S(box(x, y + 11, 86, 36, 2), 'rgba(20,20,40,.1)', { ink: 'rgba(20,20,28,.42)', lw: 2 }); }
  // driveway
  S('M1150 640L1830 640L2240 1100L720 1100Z', lg(0, 640, 0, 1100, '#7C8292', '#4F5462'), { lw: 4 });
  S('M1490 640L1480 1100M1110 840L1960 840', 0, { ink: 'rgba(20,20,28,.42)', lw: 3 });
  S('M1270 960l40-30l-10-30l30-26', 0, { ink: 'rgba(20,20,28,.5)', lw: 2.5 });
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
function shot4(t) {
  const p = seg(t, C3, T.dur), z = lerp(1, 1.05, ss(p));
  ctx.save(); cam(z, 1300, 620, 1300, 620);
  house();
  car(1480, 760, .86);
  ctx.restore();
  // CCTV grade
  tint('#2E7A5C', 'color', .62);
  tint('#7FE8AE', 'multiply', .55);
  ctx.fillStyle = 'rgba(0,0,0,.14)';
  const off = Math.round(t * FPS) % 6;
  for (let y = off; y < 1080; y += 6) ctx.fillRect(0, y, 1920, 2);
  ctx.fillStyle = rg(960, 540, 1120, 'rgba(0,0,0,0)', 'rgba(0,0,0,0)', 'rgba(0,0,0,.72)'); ctx.fillRect(0, 0, 1920, 1080);
  ctx.save(); ctx.strokeStyle = 'rgba(57,255,136,.3)'; ctx.lineWidth = 6; ctx.shadowColor = CCTV; ctx.shadowBlur = 26; ctx.strokeRect(34, 34, 1852, 1012); ctx.restore();
  // HUD
  ctx.font = `700 30px ${FONT}`; ctx.letterSpacing = '4px'; ctx.textAlign = 'left';
  if (Math.floor(t * 2.5) % 2 === 0) { ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(84, 92, 12, 0, 7); ctx.fill(); }
  ctx.fillStyle = W; ctx.fillText('REC', 108, 103);
  ctx.textAlign = 'right'; ctx.fillText('CAM 02 DRIVEWAY', 1846, 103);
  ctx.fillText(`03:00:${String(17 + Math.floor(t - C3)).padStart(2, '0')} AM`, 1846, 1000);
  // red alert box
  const X = 96, Y = 300, BW = 960, BH = 210, bp = eo(seg(t, C3, C3 + .2)), per = 2 * (BW + BH);
  ctx.fillStyle = `rgba(10,10,10,${.82 * bp})`; ctx.fillRect(X, Y, BW, BH);
  ctx.save(); ctx.strokeStyle = RED; ctx.lineWidth = 9; ctx.setLineDash([per * bp, per]); ctx.strokeRect(X, Y, BW, BH); ctx.restore();
  ctx.font = `900 118px ${FONT}`; ctx.letterSpacing = '0px'; ctx.textAlign = 'left'; ctx.fillStyle = W;
  const ws = ['DO', 'NOT', 'DRIVE'], sp = ctx.measureText(' ').width, full = ws.reduce((s, w) => s + ctx.measureText(w).width, 0) + sp * 2;
  const k = Math.min(1, (BW - 70) / full); ctx.font = `900 ${118 * k}px ${FONT}`;
  let x = X + (BW - full * k) / 2;
  ws.forEach((w, i) => { if (t >= wt(20 + i)) ctx.fillText(w, x, Y + BH / 2 + 42 * k); x += ctx.measureText(w).width + sp * k; });
}

/* ---------- overlays ---------- */
function hud(t) {
  const f = Math.round(t * FPS), tc = `00:00:${String(Math.floor(t)).padStart(2, '0')}:${String(f % FPS).padStart(2, '0')}`;
  ctx.save(); ctx.font = `600 20px ${FONT}`; ctx.letterSpacing = '5px'; ctx.fillStyle = 'rgba(242,242,242,.6)';
  ctx.textAlign = 'left'; ctx.fillText('ADVISORY 001  ·  THE KEYS  //  INTRODUCTION', 64, 66);
  ctx.textAlign = 'right'; ctx.fillText(tc, 1856, 66);
  ctx.restore();
}
function vignette() { ctx.fillStyle = rg(960, 540, 1150, 'rgba(0,0,0,0)', 'rgba(0,0,0,.04)', 'rgba(0,0,0,.6)'); ctx.fillRect(0, 0, 1920, 1080); }
function captions(t) {
  let ph = null; for (const p of PHRASES) if (t >= wt(p[0]) - .001) ph = p;
  if (!ph) return;
  ctx.save(); ctx.font = `800 44px ${FONT}`; ctx.letterSpacing = '0.5px'; ctx.textAlign = 'left';
  const ws = T.words.slice(ph[0], ph[1] + 1).map(w => w.text.toUpperCase());
  const sp = ctx.measureText(' ').width, full = ws.reduce((s, w) => s + ctx.measureText(w).width, 0) + sp * (ws.length - 1);
  const by = 972, bh = 66, bx = 960 - full / 2 - 34, bw = full + 68;
  ctx.save(); ctx.filter = 'blur(10px)'; ctx.fillStyle = 'rgba(6,6,10,.72)'; ctx.fillRect(bx, by, bw, bh); ctx.restore();
  let x = 960 - full / 2;
  ws.forEach((w, i) => {
    const on = t >= wt(ph[0] + i) - .001;
    ctx.fillStyle = on ? '#FFFFFF' : 'rgba(255,255,255,.42)';
    ctx.fillText(w, x, by + 49); x += ctx.measureText(w).width + sp;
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
