// ================= tuta, part 2: the mother, the calendar, the sick bed, the glass of water =================
// ---- object 4: the mother, waist up from the side: duster, hair in a bun, waving it off with one hand ----
function mother(x, y, h, t, o = {}) { g.save(); g.translate(x, y); g.scale(o.dir || 1, 1); const sk = ['#d8a882', '#b88a62', '#8a6040', '#5a3a22'], wave = Math.sin(t * 7) * .25 * (o.wave || 0);
  for (const sd of [-1, 1]) { rr(sd * h * .07 - h * .03, -h * .07, h * .06, h * .06, 6); fs(sk[1], 2.5, INKC); rr(sd * h * .07 - h * .06, -h * .016, h * .12, h * .02, 5); fs('#3a8ad0', 2, INKC); }
  const D = new Path2D(); D.moveTo(-h * .22, -h * .06); D.bezierCurveTo(-h * .24, -h * .3, -h * .2, -h * .55, -h * .1, -h * .62); D.lineTo(h * .12, -h * .62); D.bezierCurveTo(h * .22, -h * .55, h * .26, -h * .3, h * .24, -h * .06); D.closePath();
  g.fillStyle = lg(-h * .22, 0, h * .24, 0, ['#b8607a', '#d8849a', '#a04e66']); g.fill(D); g.save(); g.clip(D); for (let k = 0; k < 40; k++) { const fx = (hash(k * 3) - .5) * h * .44, fy = -hash(k * 5) * h * .62; for (let p = 0; p < 5; p++) circ(fx + Math.cos(p / 5 * TAU) * h * .012, fy + Math.sin(p / 5 * TAU) * h * .012, h * .009, 'rgba(255,240,220,.65)'); circ(fx, fy, h * .007, '#e8b030'); } hatchR(0, -h * .62, h * .26, 0, 7, .9, 'rgba(60,20,30,.2)', 1.4); g.restore(); g.strokeStyle = INKC; g.lineWidth = 4; g.stroke(D);
  // neck and head (profile-ish three-quarter using the ikaw face, no stubble), hair in a bun
  rr(-h * .04, -h * .7, h * .09, h * .1, 8); fs(sk[1], 3, INKC); g.save(); g.translate(h * .01, -h * .82); const oh = IK.skin, ohh = IK.hair; IK.skin = sk; iFace(h * .11, { expr: o.expr || 'neutral', fem: 1, look: [1, 0] }); IK.skin = oh; IK.hair = ohh;
  circ(-h * .1, -h * .08, h * .06, '#1a1210'); circ(-h * .1, -h * .08, h * .06, INKC, 2.5); g.restore();
  // her near arm: forearm raised, palm out, waving it off
  g.save(); g.translate(h * .16, -h * .5); clothTube([[0, 0], [h * .12, h * .1], [h * .2, -h * .06]], [h * .07, h * .06, h * .05], sk, { folds: 0, hatch: .15 }); g.translate(h * .2, -h * .08); g.rotate(-.3 + wave); ell(0, -h * .04, h * .045, h * .065); fs(sk[1], 3, INKC); for (let f = 0; f < 4; f++) { rr(-h * .035 + f * h * .022, -h * .14, h * .02, h * .07, 6); fs(sk[0], 2, INKC); } g.restore(); g.restore(); }
// ---- object 5: a wall calendar whose pages tear away, month by month ----
const MONTHS = ['ENERO', 'PEBRERO', 'MARSO', 'ABRIL'];
function wallCalendar(x, y, s, t, k) { g.save(); g.translate(x, y); g.scale(s, s); cshadow(0, 330, 260, 20, .4); circ(0, -330, 12, '#3a3a3a'); line([[0, -330], [-140, -270]], 3, '#3a3a3a'); line([[0, -330], [140, -270]], 3, '#3a3a3a');
  rr(-240, -280, 480, 600, 6); fs('#f4f0e6', 4, INKC); const idx = Math.min(MONTHS.length - 1, Math.floor(k * (MONTHS.length - 1) + .0001)), sub = (k * (MONTHS.length - 1)) % 1;
  const page = (m, ang, lift) => { g.save(); g.translate(0, -280); g.rotate(ang); g.translate(0, 280 - lift); rr(-230, -270, 460, 580, 4); fs('#fffef8', 3, INKC); g.fillStyle = '#c82a30'; g.fillRect(-230, -270, 460, 90); txt(MONTHS[m], 0, -225, 54, '#fff');
    for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) { rr(-205 + c * 60, -160 + r * 80, 50, 64, 3); fs('rgba(40,30,20,.04)', 1, 'rgba(40,30,20,.25)'); g.font = '24px Anton'; g.fillStyle = c === 0 ? '#c82a30' : '#3a3a4a'; g.textAlign = 'center'; if (r * 7 + c + 1 <= 31) g.fillText(String(r * 7 + c + 1), -180 + c * 60, -128 + r * 80); } g.restore(); };
  if (idx + 1 < MONTHS.length) page(idx + 1, 0, 0); if (sub > 0 && idx + 1 < MONTHS.length) page(idx, -sub * 2.4, sub * 300); else page(idx, 0, 0); g.restore(); }
// ---- object 6: the sick child in bed at night: sweat, a towel on the forehead, the lamp ----
function sickBed(t, o = {}) { g.drawImage(BEDTEX, -HR.ox, -HR.oy); nightstand(170, 1520, t, { ring: 0, lamp: 1 }); const b = sleepBed(300, 1520, 760, t, { fem: 1, expr: o.expr || 'worried', h: 560, still: 0 });
  const [hx, hy] = b.head; rr(hx - 40, hy - 70, 90, 34, 10); fs('#f4f4f0', 2, INKC); for (let k = 0; k < 6; k++) { const p = (t * .6 + k / 6) % 1; ell(hx + 20 + hash(k) * 40, hy - 20 + p * 60, 4, 7); g.fillStyle = `rgba(200,230,255,${.8 * (1 - p)})`; g.fill(); }
  if (o.shiver) { g.save(); g.globalAlpha = .4; for (let k = 0; k < 3; k++) curve([hx + 70, hy - 50 + k * 18], [hx + 90 + Math.sin(t * 20 + k) * 6, hy - 40 + k * 18], [hx + 110, hy - 50 + k * 18], 3, '#ffffff'); g.restore(); }
  L(b.head[0], b.head[1], 420, '255,200,140', .6, .05); return b; }
// ---- object 7: a glass of water held out to him; his hand shakes and pulls away ----
function waterGlass(x, y, s, t, recoil) { g.save(); g.translate(x, y); g.scale(s, s); const sh = Math.sin(t * 40) * 4 * recoil;
  // the adult hand holding the glass out
  clothTube([[-420, 140], [-260, 120], [-130, 60]], [80, 70, 60], ['#d8a882', '#b88a62', '#8a6040'], { folds: 0, hatch: .15 }); ell(-110, 40, 50, 60); fs('#c89a72', 3, INKC);
  const G_ = new Path2D(); G_.moveTo(-90, -160); G_.lineTo(90, -160); G_.lineTo(70, 120); G_.lineTo(-70, 120); G_.closePath(); g.fillStyle = 'rgba(210,235,245,.35)'; g.fill(G_); g.save(); g.clip(G_); const wl = -60 + Math.sin(t * 6) * 6 * (1 + recoil * 3); g.fillStyle = lg(0, wl, 0, 120, ['rgba(140,200,230,.7)', 'rgba(80,150,200,.8)']); g.beginPath(); g.moveTo(-100, wl); for (let xx = -100; xx <= 100; xx += 10) g.lineTo(xx, wl + Math.sin(xx * .08 + t * 9) * 4 * (1 + recoil * 2)); g.lineTo(100, 140); g.lineTo(-100, 140); g.closePath(); g.fill(); g.restore();
  g.strokeStyle = 'rgba(240,250,255,.9)'; g.lineWidth = 5; g.stroke(G_); line([[-60, -140], [-50, 90]], 6, 'rgba(255,255,255,.5)');
  // the child's small hand, trembling, pulling back
  g.save(); g.translate(150 + recoil * 90 + sh, -10 + sh * .5); g.scale(1.3, 1.3); clothTube([[300, 80], [160, 40], [40, 0]], [60, 54, 48], KID.skin, { folds: 0, hatch: .12 }); ell(20, -6, 44, 36); fs(KID.skin[1], 3, INKC); for (let f = 0; f < 4; f++) { g.save(); g.translate(-10, -30 + f * 18); g.rotate(-.3 - recoil * .4); rr(-46, -7, 46, 14, 7); fs(KID.skin[0], 2, INKC); g.restore(); } g.restore(); g.restore(); }
