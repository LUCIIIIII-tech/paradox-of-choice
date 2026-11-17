
// ================= scenes =================
const S = {};
let CAPY = 1480;
const chip = (s, x, y, t, t0, col = YEL, rgb = C.amb) => tag(s, x, y, col, rgb, back(seg(t, t0 - .1, t0 + .15), 2));
// people poses (units of height h, origin at the hip)
const STAND = { hip: [0, 0], kn: [.02, .23], ft: [0, .46], kn2: [-.02, .23], ft2: [-.05, .46], sh: [0, -.3], nk: [.01, -.345], hd: [.02, -.425], el: [.08, -.15], ha: [.1, 0], el2: [-.06, -.15], ha2: [-.07, 0], tilt: 0 };
const GIVE = { hip: [0, 0], kn: [.02, .23], ft: [0, .46], kn2: [-.02, .23], ft2: [-.05, .46], sh: [.01, -.3], nk: [.02, -.345], hd: [.04, -.42], el: [.12, -.14], ha: [.27, -.13], el2: [-.06, -.15], ha2: [-.07, 0], tilt: .12 };
const SLUMP = { hip: [0, 0], kn: [.02, .23], ft: [0, .46], kn2: [-.02, .23], ft2: [-.05, .46], sh: [.04, -.28], nk: [.07, -.31], hd: [.1, -.38], el: [.09, -.13], ha: [.1, .02], el2: [-.03, -.13], ha2: [-.04, .02], tilt: .35 };
// the five, where they sit
const CR = [{ x: 120, y: 1760, s: 400, seed: 1, turn: .45 }, { x: 320, y: 1880, s: 440, seed: 2, turn: .3 }, { x: 965, y: 1760, s: 400, seed: 3, turn: -.45 }, { x: 760, y: 1890, s: 440, seed: 4, turn: -.3 }, { x: 545, y: 1965, s: 430, seed: 6, turn: 0 }];
const CR4 = { x: 1010, y: 1960, s: 430, seed: 6, turn: -.5 };
const mMirror = P => { const m = p => [-p[0], p[1]]; return { hip: m(P.hip), sh: m(P.sh), hd: m(P.hd), e1: m(P.e2), h1: m(P.h2), e2: m(P.e1), h2: m(P.h1), k1: m(P.k2), f1: m(P.f2), k2: m(P.k1), f2: m(P.f1), tail: P.tail.map(m), tilt: -P.tilt }; };
MPOSE.walk = { hip: [0, -.34], sh: [0, -.58], hd: [0, -.66], e1: [-.22, -.32], h1: [-.2, -.02], e2: [.22, -.32], h2: [.2, -.02], k1: [-.24, -.26], f1: [-.26, -.01], k2: [.24, -.26], f2: [.26, -.01], tail: [[.06, -.4], [.2, -.6], [.36, -.7], [.5, -.66], [.6, -.56]], tilt: 0 };
const climbP = ph => mPose(MPOSE.climb, mMirror(MPOSE.climb), (1 - Math.cos(ph)) / 2);
const walkP = ph => { const P = mPose(MPOSE.walk, MPOSE.walk, 0), k = Math.sin(ph); return { ...P, h1: [P.h1[0], P.h1[1] - Math.max(0, k) * .06], h2: [P.h2[0], P.h2[1] - Math.max(0, -k) * .06], f1: [P.f1[0], P.f1[1] - Math.max(0, -k) * .05], f2: [P.f2[0], P.f2[1] - Math.max(0, k) * .05], hip: [P.hip[0], P.hip[1] - Math.abs(k) * .02] }; };
function croom(t, o = {}) { enclosure(t); ironDoor(o.door || 0); valve(t, o.valveTurn || 0, o.locked || 0); bananas(540, 300, 1.15, t, { sway: o.sway }); if (o.wet) puddle(o.wet, t);
  L(540, 1700, 1100, '255,214,150', .75, .1); L(540, 380, 520, '255,230,160', .55, .05); }
function crowd(t, list) { list.filter(Boolean).slice().sort((a, b) => a.y - b.y).forEach(m => { if (m.hide) return; g.save(); if (m.alpha !== undefined) g.globalAlpha = m.alpha; monkey(m.x, m.y, m.s, m.P || MPOSE.sit, { t, ...m }); g.restore(); }); }
const WIDE = (t, sh = 0) => cam(540, 1160, .92, 0, sh, t);
// the climber on the ladder (feet height fy), seen from behind
const climber = (t, fy, ph, o = {}) => ({ x: 540, y: fy, s: o.s || 340, P: climbP(ph), back: 1, grip: 1, seed: o.seed || 7, wet: o.wet, young: o.young, tailSway: .4 });
// a hit: a burst of ink strokes and loose hair where a blow lands
function impact(x, y, r, t, t0) { const k = seg(t, t0, t0 + .25); if (k <= 0 || k >= 1) return; g.save(); g.globalAlpha = 1 - k; g.lineCap = 'round'; for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + t0, r0 = r * (.3 + k * .6), r1 = r * (.6 + k * .9); line([[x + Math.cos(a) * r0, y + Math.sin(a) * r0], [x + Math.cos(a) * r1, y + Math.sin(a) * r1]], 7, '#fff3d0'); line([[x + Math.cos(a) * r0, y + Math.sin(a) * r0], [x + Math.cos(a) * r1, y + Math.sin(a) * r1]], 3, INKC); }
  g.strokeStyle = '#8a7a5e'; g.lineWidth = 2; g.beginPath(); for (let i = 0; i < 14; i++) { const a = hash(i * 3.1 + t0) * TAU, d = r * (.4 + 1.3 * k) * (.5 + hash(i * 5.3)); g.moveTo(x + Math.cos(a) * d, y + Math.sin(a) * d + k * 40); g.lineTo(x + Math.cos(a) * d + 10, y + Math.sin(a) * d + k * 40 + 6); } g.stroke(); g.restore(); }
function qmark(x, y, k, size = 160, col = '#ffffff') { if (k <= 0) return; reset(); g.save(); g.translate(x, y); const s = back(clamp(k), 2); g.scale(s, s); g.rotate(-.08); g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 20; text('?', 0, 0, size, col, 'Anton', 'center', 12); g.restore(); }
// the attack, shared by four shots: tc = the word when they grab him, tb = the word for the beating
// returns the monkeys for that moment: the climber, two pullers, the rest
function attack(t, tc, tb, o = {}) { const fyTop = o.top || 1050, yank = ss(seg(t, tc - .15, tc + .35)), down = t > tc + .35;
  const swing = ph => (Math.sin(ph) + 1) / 2, wt = o.wet || 0, vic = o.vseed || 7;
  const L_ = [];
  if (!down) { const fy = lerp(fyTop, 1520, yank); L_.push({ ...climber(t, fy, t * 7 * (1 - yank), { seed: vic, young: o.young }), y: fy }); }
  else L_.push({ x: 545, y: 1880, s: 380, P: MPOSE.hug, seed: vic, squint: .8, grin: 1, shiver: 1, young: o.young, turn: .1 });
  const pk = sm(t, tc - .7, tc - .2), hk = t > tb - .1 ? 1 : 0;
  for (const [i, sd] of [[o.p1 === undefined ? 1 : o.p1, -1], [o.p2 === undefined ? 3 : o.p2, 1]]) { const m = CR[i], x = lerp(m.x, 545 + sd * 215, pk), y = lerp(m.y, down ? 1920 : 1800, pk);
    const P = hk ? mPose(MPOSE.pull, MPOSE.hit, swing(t * 10 + (sd > 0 ? 1.6 : 0))) : mPose(MPOSE.sit, MPOSE.pull, pk);
    L_.push({ ...m, x, y, P, dir: -sd, turn: .35, threat: pk, mouth: pk * (.7 + .3 * Math.sin(t * 11 + sd)), frown: 1, look: [0, down ? .5 : -1], wet: wt }); }
  return L_; }
// ---- hook: one climbs; they drag him down; nobody knows why ----
S.hook = (t, u) => { CAPY = 1760; const bb = wx('h1', 'binubugbog'), bk = wx('h1', 'bakit'), z = sm(t, bb - .5, bb + .3);
  cam(540, lerp(640, 1160, z), lerp(1.3, .92, z), 0, t > bb && t < bb + 2.2 ? 9 : 0, t); croom(t);
  const L_ = attack(t, bb - .1, bb + .25, { top: lerp(980, 820, sm(t, 0, bb - .6)) }); crowd(t, [...L_, ...[CR[0], CR[2], CR4].map(m => ({ ...m, P: MPOSE.lookup, look: [0, -1], threat: z * .6, frown: z }))]);
  if (t > bb + .25) for (let k = 0; k < 6; k++) impact(545 + (k % 2 ? 110 : -100), 1680 + (k % 3) * 34, 90, t, bb + .25 + k * .32);
  lightPass('#2a2620'); qmark(CX, 760, seg(t, bk - .15, bk + .2), 200); };
// ---- the setup: five monkeys, a ladder, bananas ----
S.cage = (t, u) => { CAPY = 1760; const lm = wx('s1', 'limang'), hg = wx('s1', 'hagdan'), sg = wx('s1', 'saging'), zb = sm(t, sg - .4, sg + .5);
  cam(540, lerp(1160, 520, zb), lerp(.92, 1.45, zb), 0, 0, t); croom(t);
  crowd(t, CR.map((m, i) => ({ ...m, look: [Math.sin(t * .7 + i) * .8, -.2], P: i === 4 && t > sg ? MPOSE.lookup : MPOSE.sit })));
  lightPass('#2a2620'); reset(); const toS = (x, y) => [(x - 540) * lerp(.92, 1.45, zb) + CX, (y - lerp(1160, 520, zb)) * lerp(.92, 1.45, zb) + 960];
  if (zb < .2) CR.forEach((m, i) => { const [sx, sy] = toS(m.x, m.y - m.s * .98); chip(String(i + 1), sx, sy, t, lm + .12 * i); });
  if (t > hg - .1 && zb < .5) { const [sx, sy] = toS(700, 900); chip('HAGDAN', sx, sy, t, hg); }
  if (t > sg) { const [sx, sy] = toS(720, 380); chip('SAGING', sx, sy, t, sg + .2, YEL, C.amb); } };
// ---- the cold water: one climbs, everyone is soaked ----
S.water = (t, u) => { CAPY = 1760; const ml = wx('s2', 'malamig'), lh = wx('s2', 'lahat'), on = sm(t, ml - .35, ml), wet = sm(t, ml, ml + 1.2), fall = ss(seg(t, ml + .2, ml + .7));
  WIDE(t, on > .5 ? 4 : 0); croom(t, { valveTurn: on * t * 6, wet: wet * .9 });
  const fy = t < ml + .2 ? lerp(1560, 980, sm(t, T('s2'), ml - .1)) : lerp(980, 1560, fall), L_ = [];
  if (fall < 1) L_.push({ ...climber(t, fy, t * 7 * (1 - on), { seed: 7, wet }), y: fy }); else L_.push({ x: 545, y: 1700, s: 340, P: MPOSE.hug, seed: 7, wet, shiver: 1, squint: .7, grin: 1 });
  crowd(t, [...L_, ...CR.slice(0, 4).map((m, i) => ({ ...m, P: mPose(MPOSE.lookup, MPOSE.hug, wet), wet, shiver: wet, grin: wet, squint: wet * .6, look: [0, -1 + wet * 1.5], threat: on * (1 - wet) }))]);
  spray(t, on * (1 - sm(t, lh + 1.2, lh + 1.7)), 1880); lightPass('#262832');
  reset(); if (t > ml) chip('MALAMIG NA TUBIG', CX, 760, t, ml + .1, '#9ad8ff', '150,210,255'); stamp('LAHAT', CX, 560, seg(t, lh - .1, lh + .15), -.06, RED, 130); };
// ---- they learn: they pull him down themselves ----
S.pull = (t, u) => { CAPY = 1760; const ht = wx('s3', 'humihila'), nb = wx('s3', 'nambubugbog'), mi = wx('s3', 'mismo'), nt = wx('s3', 'natuto');
  WIDE(t, t > nb && t < nb + 2 ? 9 : 0); croom(t, { wet: .35 });
  const L_ = attack(t, ht, nb, { top: lerp(1520, 1100, sm(t, T('s3'), ht - .3)) }); crowd(t, [...L_, CR[0], CR[2], CR4].map(m => m.P ? m : { ...m, look: [0, -.6], frown: 1 }));
  if (t > nb) for (let k = 0; k < 8; k++) impact(545 + (k % 2 ? 110 : -100), 1680 + (k % 3) * 34, 90, t, nb + k * .28);
  lightPass('#2a2620'); reset(); chip('NATUTO', CX, 760, t, nt + .1); stamp('SILA NA MISMO', CX, 580, seg(t, mi - .1, mi + .15), -.05, RED, 100); };
// ---- the water is gone; one monkey goes out, a new one comes in ----
S.swap = (t, u) => { CAPY = 1760; const tn = wx('t1', 'tinanggal'), wl = wx('t1', 'wala'), bg = wx('t1', 'bago'), pl = wx('t1', 'pinalitan'), zv = sm(t, tn - .5, tn + .2) * (1 - sm(t, pl - .5, pl + .1));
  cam(lerp(540, 100, zv), lerp(1160, 780, zv), lerp(.92, 1.9, zv), 0, 0, t); const dr = sm(t, pl - .2, pl + .4) * (1 - sm(t, E('t1') - .2, E('t1') + .4));
  croom(t, { locked: seg(t, tn - .1, tn + .7), door: dr });
  const out = sm(t, pl, bg - .1), inn = sm(t, bg - .3, E('t1') + .3), old = CR[2], nw = { x: lerp(230, old.x, inn), y: lerp(1440, old.y, inn), s: lerp(230, 390, inn), seed: 9, young: 1, P: inn < 1 ? walkP(t * 9) : MPOSE.sit, turn: -.3, look: [-.6, 0] };
  crowd(t, [CR[0], CR[1], CR[3], CR[4], out < 1 ? { ...old, x: lerp(old.x, 230, out), y: lerp(old.y, 1440, out), s: lerp(old.s, 230, out), P: out > 0 ? walkP(t * 9) : MPOSE.sit, alpha: 1 - sm(t, bg - .4, bg - .1), back: out > .05 } : null, t > bg - .3 ? nw : null].map(m => m && { ...m, look: m.look || [Math.sin(t + m.seed) * .6, 0] }));
  lightPass('#2a2620'); reset(); if (t > wl - .1) chip('WALA NANG TUBIG', CX, 700, t, wl, '#9ad8ff', '150,210,255');
  if (t > bg) { const sx = (nw.x - 540) * .92 + CX, sy = (nw.y - nw.s * 1.0 - 1160) * .92 + 960; chip('BAGO', sx, sy, t, bg + .1, GRN, C.grn); } };
// ---- the new one climbs, gets beaten, learns ----
S.newbie = (t, u) => { CAPY = 1760; const sg = wx('t2', 'saging'), um = wx('t2', 'umakyat'), bg = wx('t2', 'binugbog'), bk = wx('t2', 'bakit'), nt = wx('t2', 'natuto'), zf = sm(t, bk - .6, bk);
  cam(545, lerp(1160, 1560, zf), lerp(.92, 1.45, zf), 0, t > bg && t < bg + 1.8 ? 9 : 0, t); croom(t);
  const N = { ...CR[2], seed: 9, young: 1 }; let L_;
  if (t < um - .2) L_ = [{ ...N, x: lerp(N.x, 700, sm(t, sg, um - .3)), P: MPOSE.lookup, look: [-.4, -1], turn: -.2 }, CR[0], CR[1], CR[3], CR[4]];
  else L_ = [...attack(t, bg - .2, bg + .1, { top: lerp(1520, 1120, sm(t, um - .2, bg - .4)), vseed: 9, young: 1 }), CR[0], CR4];
  crowd(t, L_.map(m => m && (m.P ? m : { ...m, look: [0, -.5] })));
  if (t > bg + .1) for (let k = 0; k < 6; k++) impact(545 + (k % 2 ? 110 : -100), 1680 + (k % 3) * 34, 90, t, bg + .1 + k * .3);
  lightPass('#2a2620'); qmark(CX + 150, 520, seg(t, bk - .1, bk + .2), 170); reset(); if (t > nt - .1) chip('NATUTO', CX - 150, 560, t, nt, GRN, C.grn); };
// ---- the mid CTA ----
S.cta = (t, u) => { CAPY = 1760; const tk = wx('m1', 'teka'), cm = wx('m1', 'icomment'); WIDE(t); croom(t); crowd(t, CR.map(m => ({ ...m, look: [0, .3] }))); g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(-600, -600, 2400, 3200); lightPass('#2a2620');
  reset(); stamp('TEKA LANG', CX, 300, seg(t, tk - .1, tk + .15), -.06, '#ffb040', 110); bigCard(t, cm - .1, TX.q1, TX.q2, YEL, 'rgba(255,170,80,1)'); if (t > cm + .3) { const k = back(seg(t, cm + .3, cm + .6), 2); g.save(); g.translate(CX, 1080); g.scale(k, k); rr(-220, -60, 440, 120, 60); g.fillStyle = 'rgba(255,255,255,.95)'; g.fill(); text('💬  "_____"', 0, 4, 54, '#222', 'Anton'); g.restore(); } };
// ---- one by one, all five replaced; none ever felt the water ----
S.replace = (t, u) => { CAPY = 1760; const t0 = T('r1'), lm = wx('r1', 'lima'), nk = wx('r1', 'nakaranas'), tb = wx('r1', 'tubig');
  WIDE(t); croom(t, { locked: 1 }); const sw = i => lerp(t0 + .2, lm, i / 4);
  crowd(t, CR.map((m, i) => { const k = sm(t, sw(i) - .1, sw(i) + .2); return { ...m, seed: k > .5 ? 20 + i : m.seed, young: k > .5 ? 1 : 0, look: [Math.sin(t * .8 + i) * .7, 0] }; }));
  CR.forEach((m, i) => { const k = seg(t, sw(i) - .1, sw(i) + .3); if (k > 0 && k < 1) { g.save(); g.globalAlpha = 1 - k; glow(m.x, m.y - m.s * .45, m.s * .7, '255,240,200', .9); g.restore(); } });
  lightPass('#2a2620'); reset();
  CR.forEach((m, i) => { if (t > sw(i)) chip('BAGO', (m.x - 540) * .92 + CX, (m.y - m.s * 1.0 - 1160) * .92 + 960, t, sw(i) + .1, GRN, C.grn); });
  const n = CR.filter((_, i) => t > sw(i)).length; if (n) { g.save(); g.translate(CX, 230); text(`${n} / 5`, 0, 0, 90, '#f4f1ea', 'Anton', 'center', 10); g.restore(); }
  stamp('WALA NANG NAKARANAS', CX, 560, seg(t, nk - .1, nk + .15), -.05, RED, 76); };
// ---- and still they beat whoever climbs ----
S.still = (t, u) => { CAPY = 1760; const um = wx('r2', 'umakyat'), bb = wx('r2', 'binubugbog'), bk = wx('r2', 'bakit'), zf = sm(t, bk - .5, bk + .1);
  const CRn = CR.map((m, i) => ({ ...m, seed: 20 + i, young: 1 }));
  cam(lerp(540, 700, zf), lerp(1160, 1480, zf), lerp(.92, 1.55, zf), 0, t > bb && t < bb + 1.6 ? 9 : 0, t); croom(t, { locked: 1 });
  const L_ = attack(t, bb - .2, bb + .1, { top: lerp(1520, 1080, sm(t, T('r2'), bb - .4)), vseed: 30, young: 1, p1: 1, p2: 3 }).map((m, i) => i ? { ...m, seed: CRn[i === 1 ? 1 : 3].seed, young: 1 } : m);
  crowd(t, [...L_, CRn[0], CRn[2], { ...CR4, seed: 24, young: 1 }].map(m => m.P ? m : { ...m, look: [0, -.4] }));
  if (t > bb + .1) for (let k = 0; k < 6; k++) impact(545 + (k % 2 ? 110 : -100), 1680 + (k % 3) * 34, 90, t, bb + .1 + k * .3);
  lightPass('#2a2620'); qmark(CX + 200, 640, seg(t, bk - .1, bk + .2), 170); };
// ---- "ewan ko. ganyan na talaga dito." ----
S.shrug = (t, u) => { CAPY = 1760; const ew = wx('r3', 'ewan'), gy = wx('r3', 'ganyan'), sk = sm(t, ew - .3, ew + .2);
  cam(540, 1440, lerp(1.2, 1.3, sm(u, 0, 3)), 0, 0, t); croom(t, { locked: 1 });
  crowd(t, [{ x: 240, y: 1650, s: 320, seed: 20, young: 1, turn: .4, look: [.6, 0] }, { x: 850, y: 1650, s: 320, seed: 22, young: 1, turn: -.4, look: [-.6, 0] }, { x: 540, y: 1800, s: 480, seed: 23, young: 1, P: mPose(MPOSE.sit, MPOSE.shrug, sk), brow: sk, turn: .15 * Math.sin(t * .8), look: [.2, -.1] }]);
  lightPass('#2a2620'); reset(); chip('GANYAN NA TALAGA', CX, 560, t, gy + .1); };
// ---- people: the rules nobody remembers making ----
function chalkboard(t, lines_) { rr(80, 300, 920, 620, 10); fs('#24382e', 14, '#5a3a20'); g.save(); g.beginPath(); g.rect(94, 314, 892, 592); g.clip(); grain(94, 314, 892, 592, 300, 'rgba(255,255,255,A)', 0, 171); for (let i = 0; i < 6; i++) { ell(200 + hash(i * 3) * 700, 400 + hash(i * 5) * 400, 140, 40); g.fillStyle = 'rgba(255,255,255,.04)'; g.fill(); }
  lines_.forEach(([s, y, k, col]) => { if (k <= 0) return; g.save(); g.beginPath(); g.rect(110, y - 70, 860 * k, 120); g.clip(); g.font = '600 64px Caveat'; g.fillStyle = col || 'rgba(245,245,235,.92)'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(s, 130, y); g.restore(); }); g.restore(); rr(80, 920, 920, 24, 4); fs('#6a4a2a', 3, INKC); }
function homeRoom(t) { g.fillStyle = lg(0, -400, 0, 2200, ['#3e3426', '#1e1a14']); g.fillRect(-400, -400, 1900, 2800); grain(-400, -400, 1900, 1800, 600, 'rgba(0,0,0,A)', 1, 173); g.fillStyle = lg(0, 1360, 0, 2200, ['#4a3a28', '#20180e']); g.fillRect(-400, 1360, 1900, 900); for (let k = 0; k < 12; k++) line([[-400, 1380 + k * k * 8], [1500, 1380 + k * k * 8]], 2, 'rgba(0,0,0,.4)'); g.save(); g.globalCompositeOperation = 'screen'; glow(900, 200, 700, '255,220,170', .35); g.restore(); }
S.people = (t, u) => { CAPY = 1480; const a = wx('p1', 'bawal'), b = wx('p1', "'wag"), c = wx('p1', 'trabaho') - .5, sl = sm(t, c, c + .8);
  cam(540, 1080, lerp(1.04, 1.1, sm(u, 0, 8)), 0, 0, t); homeRoom(t);
  chalkboard(t, [['"Bawal mangarap, mahirap lang tayo."', 430, sm(t, a - .2, a + 1.4)], ['"\'Wag kang iiyak, lalaki ka."', 600, sm(t, b - .2, b + 1.1)], ['"Ganyan talaga sa trabaho, tiisin mo."', 770, sm(t, c - .2, c + 1.4), 'rgba(255,190,170,.95)']]);
  person2(540, 1660, 760, poseMix(STAND, SLUMP, sl), { t, shirt: '#3a4a6a', pants: '#24242c', skin: '#a87048', hairStyle: 'parted', rim: 'rgba(255,220,170,.8)' });
  L(540, 900, 1200, '255,220,170', .7, .05); lightPass('#3a3430'); };
// ---- passed down: lolo to tatay to you ----
S.pass = (t, u) => { CAPY = 1480; const ns = wx('p2', 'nagsimula'), su = wx('p2', 'sinusunod'), pp = wx('p2', 'pinapasa'), hand = sm(t, su, su + .8), hand2 = sm(t, pp, pp + .8);
  cam(540, 1080, 1.0, 0, 0, t); homeRoom(t);
  person2(200, 1640, 820, poseMix(SLUMP, GIVE, hand * (1 - hand2 * .5)), { t, shirt: '#6a5a48', pants: '#2a2622', skin: '#9a6a48', hairStyle: 'parted', hair: ['#8a8a8a', '#b4b4b4', '#dcdcdc'], rim: 'rgba(255,220,170,.7)' });
  person2(560, 1660, 880, poseMix(STAND, GIVE, hand2), { t, shirt: '#3a4a6a', pants: '#24242c', skin: '#a87048', hairStyle: 'parted', rim: 'rgba(255,220,170,.75)' });
  person2(880, 1680, 600, STAND, { t, shirt: '#e8e4dc', pants: '#2a3a6a', skin: '#a87048', shorts: 1, headK: .095, hairStyle: 'tousled', rim: 'rgba(255,220,170,.8)' });
  // the slip of paper with the rule on it, travelling hand to hand
  const nx = lerp(lerp(200 + .27 * 820, 560 - .07 * 880, hand), 880 - .07 * 600, hand2), ny = lerp(lerp(1640 - .13 * 820, 1660, hand), 1680, hand2) - 40; if (t > su - .3) { g.save(); g.translate(nx, ny); g.rotate(-.1 + .2 * Math.sin(t * 2)); g.scale(1.7, 1.7); rr(-70, -40, 140, 80, 6); fs('#e8dcc0', 3, INKC); g.font = '600 26px Caveat'; g.fillStyle = '#3a2a1a'; g.textAlign = 'center'; g.fillText('GANYAN TALAGA', 0, 8); g.restore(); }
  L(540, 900, 1300, '255,220,170', .7, .05); lightPass('#3a3430'); reset();
  chip('LOLO', 200 * 1 - 540 + CX, 700, t, T('p2') + .2, '#c8c8c8', '200,200,200'); chip('TATAY', CX, 640, t, T('p2') + .5, '#c8c8c8', '200,200,200'); chip('IKAW', 880, 900, t, pp + .3, RED, C.red);
  qmark(200, 470, seg(t, ns - .1, ns + .2), 150); };
// ---- the end: he asks why, and climbs ----
S.climb = (t, u) => { CAPY = 1760; const hm = wx('e1', 'humila'), bk = wx('e1', 'bakit'), un = wx('e1', 'unang'), ak = wx('e1', 'aakyat'), rise = sm(t, bk + .3, ak + .2), z = sm(t, un - .5, ak + .5);
  cam(540, lerp(1160, 640, z), lerp(.92, 1.45, z), 0, 0, t); croom(t, { locked: 1, sway: 1 - rise });
  const N = { x: 545, y: lerp(1560, 800, rise), s: 340, seed: 9, young: 1 }, pk = sm(t, hm - .3, hm + .2) * (1 - sm(t, bk + .1, bk + .6)), CRn = CR.map((m, i) => ({ ...m, seed: 20 + i, young: 1 }));
  const L_ = [{ ...climber(t, N.y, t * 8 * (rise > 0 && rise < 1 ? 1 : 0), { seed: 9, young: 1 }), y: N.y }];
  for (const [i, sd] of [[1, -1], [3, 1]]) { const m = CRn[i]; L_.push({ ...m, x: lerp(m.x, 545 + sd * 215, pk), y: lerp(m.y, 1800, pk), P: mPose(MPOSE.sit, MPOSE.pull, pk), dir: -sd, turn: .35, threat: pk, frown: pk, mouth: pk * .6, look: [0, -1] }); }
  crowd(t, [...L_, CRn[0], CRn[2], CRn[4]].map(m => m.P ? m : { ...m, P: MPOSE.lookup, look: [0, -1] }));
  if (t > ak - .3) { g.save(); g.globalCompositeOperation = 'screen'; glow(540, 400, 600, '255,220,140', .6 * sm(t, ak - .3, ak + .3)); g.restore(); }
  lightPass('#2a2620'); reset(); g.globalAlpha = 1 - sm(t, bk + 1.6, bk + 2.1); stamp('BAKIT?', CX, 600, seg(t, bk - .1, bk + .15), -.06, '#ffb040', 120); g.globalAlpha = 1; };
