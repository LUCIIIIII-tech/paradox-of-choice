
// ---------- shared staging ----------
const JAR = { x: 540, yb: 1530, w: 600, h: 1000 }, WY = 900, RX = 480, RS = 380;
const DOFC = document.createElement('canvas'), DOFG = DOFC.getContext('2d');
function dof(px = 3) { const m = g.getTransform(); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); const k = 1 / (1 + px * .7); DOFC.width = Math.round(W * k); DOFC.height = Math.round(H * k); DOFG.imageSmoothingQuality = 'high'; DOFG.drawImage(cv, 0, 0, DOFC.width, DOFC.height); g.imageSmoothingQuality = 'high'; g.drawImage(DOFC, 0, 0, W, H); g.restore(); g.setTransform(m); }
function stamp(s, x, y, k, rot, col = '#e8303a', size = 80) { if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); const sc = lerp(2.6, 1, eo(k)); g.scale(sc, sc); g.globalAlpha *= clamp(k * 3);
  g.font = `${size}px Anton`; const w = g.measureText(s).width + 60; rr(-w / 2, -size * .7, w, size * 1.4, 12); g.fillStyle = 'rgba(236,226,204,.92)'; g.fill(); g.strokeStyle = col; g.lineWidth = 10; g.stroke(); text(s, 0, 4, size, col, 'Anton'); g.restore(); }
function labBase(t, o = {}) { lab(t); wallClock(960, 420, 90, o.hrs === undefined ? 3.1 + t * .003 : o.hrs); lamp(t, 60, 1500, 250, 330, o.lampOn === undefined ? 1 : o.lampOn);
  clipboard(900, 1530, .62, t, 3, { tally: o.tally || 0, lines: o.notes }); stopwatch(190, 1560, 78, o.secs || 0, { rot: -.2 }); }
function labLight(t, o = {}) { const k = o.k === undefined ? 1 : o.k; L(520, 900, 900, C.warm, k, .2 * k); L(250, 400, 500, C.warm, .9 * k, .2 * k); lightPass(o.amb || '#3a3644'); }
function jarSet(t, o = {}) { const J = o.J || JAR, wy = o.wy || WY; jarBack(J.x, J.yb, J.w, J.h); waterBack(J.x, J.yb, J.w, J.h, wy, t, o); if (o.inside) o.inside(J, wy); waterFront(J.x, J.yb, J.w, J.h, wy, t, o); if (o.bub) bubbles(o.bub[0], o.bub[1], wy, t, o.bub[2] || 8, 3, o.bub[3] || 60); jarFront(J.x, J.yb, J.w, J.h, t, { label: o.label }); }
function splash(x, wy, t0, t, n = 16, pw = 1) { const d = t - t0; if (d < 0 || d > 1.4) return; g.save(); for (let i = 0; i < n; i++) { const vx = (hash(i * 3.1) - .5) * 520 * pw, vy = -(380 + 420 * hash(i * 5.3)) * pw, x1 = x + vx * d, y1 = wy + vy * d + 1500 * d * d; if (y1 > wy + 4) continue; g.save(); g.translate(x1, y1); g.rotate(Math.atan2(vy + 3000 * d, vx)); ell(0, 0, 13 - d * 5, 5); g.fillStyle = 'rgba(205,238,230,.85)'; g.fill(); g.restore(); }
  for (let r = 0; r < 3; r++) { const p = clamp(d * 1.1 - r * .15); if (p > 0) { g.strokeStyle = `rgba(230,250,244,${.8 * (1 - p)})`; g.lineWidth = 5 - p * 4; g.beginPath(); g.ellipse(x, wy, 20 + p * 250, (20 + p * 250) * .2, 0, 0, TAU); g.stroke(); } } g.restore(); }
function drips(x, y, t, n = 6, len = 300) { for (let i = 0; i < n; i++) { const p = (t * (1.2 + hash(i)) + hash(i * 3)) % 1; line([[x + (hash(i * 7) - .5) * 220, y + p * p * len], [x + (hash(i * 7) - .5) * 220, y + p * p * len + 16]], 4, `rgba(205,238,230,${.8 * (1 - p)})`); } }
const swimRat = (t, o = {}) => rat(o.x === undefined ? RX : o.x, WY + 60 + Math.sin(t * 2.2) * 7 + (o.dy || 0), o.s || RS, { t, swim: t * (o.rate === undefined ? 9 : o.rate), wet: 1, rot: -.24 + Math.sin(t * 1.1) * .03 + (o.rot || 0), tailDroop: 1.3, ...o.r });
const eyeMe = () => { g.fillStyle = 'rgba(255,214,150,.32)'; ell(-.15, -.55, .5, .28); g.fill(); g.fillStyle = 'rgba(8,5,4,.9)'; circ(.12, .0, .2, 'rgba(8,5,4,.9)'); g.beginPath(); g.moveTo(-.28, .9); g.quadraticCurveTo(-.26, .28, .12, .26); g.quadraticCurveTo(.5, .28, .52, .9); g.closePath(); g.fill(); };
const eyeHand = (k) => () => { g.fillStyle = 'rgba(255,214,150,.4)'; ell(-.1, -.62, .6, .25); g.fill(); g.save(); g.translate(.1, lerp(-1.3, -.2, k)); g.strokeStyle = 'rgba(250,222,190,.95)'; g.lineCap = 'round'; g.lineWidth = .13; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-.2 + i * .14, .1); g.lineTo(-.26 + i * .17, .5 + (i === 1 || i === 2 ? .08 : 0)); g.stroke(); } g.beginPath(); g.moveTo(-.3, 0); g.lineTo(-.48, .22); g.stroke(); g.fillStyle = 'rgba(250,222,190,.95)'; rr(-.3, -.4, .58, .56, .14); g.fill(); g.fillStyle = 'rgba(236,232,220,.9)'; g.fillRect(-.26, -1.4, .5, 1.02); g.restore(); };

const S = {};
// hook: the rat swims in lamp light; then we fall into its eye, and somebody is standing in it
S.hook = (t, u) => { const tk = wx('h2', 'tungkol'), z2 = sm(t, tk - .5, tk + 1.3), bob = Math.sin(t * 2.2) * 7;
  cam(lerp(lerp(560, 540, sm(u, 0, 3)), 668, z2), lerp(lerp(960, 930, sm(u, 0, 3)), 892 + bob, z2), lerp(lerp(1.5, 1.22, sm(u, 0, 3)), 4.2, z2 * z2), 0, 0, t);
  labBase(t, { secs: u * 6 }); jarSet(t, { inside: () => swimRat(t, { r: { dens: 1 + z2 * 1.6, eyeRefl: z2 > .1 ? eyeMe : null } }), rip: [[RX + 110, 1]], bub: [RX - 60, JAR.yb - 40, 8], label: 'Grupo 1' });
  labLight(t); };
// jar: the whole bench; paws slip on the glass; the camera climbs the wall of the jar; then the stopwatch starts
S.jar = (t, u) => { const mk_ = wx('j1', 'makakapitan'), lb = wx('j1', 'labasan'), ga = T('j2'), a = sm(t, mk_ - .25, mk_ + .3) * (1 - sm(t, lb - .3, lb + .2)), b = sm(t, lb - .3, lb + .5) * (1 - sm(t, ga - .4, ga + .2)), c = sm(t, ga - .3, ga + .5);
  let cx_ = lerp(540, 520, sm(u, 0, 4)), cy_ = lerp(980, 940, sm(u, 0, 4)), z = lerp(.92, 1.0, sm(u, 0, 4));
  cx_ = lerp(cx_, 700, a); cy_ = lerp(cy_, 990, a); z = lerp(z, 2.5, a); cx_ = lerp(cx_, 540, b); cy_ = lerp(cy_, lerp(900, 560, sm(t, lb - .2, lb + 1.2)), b); z = lerp(z, 1.5, b); cx_ = lerp(cx_, 250, c); cy_ = lerp(cy_, 1500, c); z = lerp(z, 2.7, c);
  cam(cx_, cy_, z, 0, 0, t); labBase(t, { secs: Math.max(0, t - ga - .5) * 1 });
  jarSet(t, { inside: (J) => { swimRat(t, { x: RX + a * 60, rate: 9 + a * 6 }); if (a > .05) { g.save(); g.lineCap = 'round'; for (let i = 0; i < 9; i++) { const p = (t * 2.2 + i * .37) % 1, x0 = J.x + 245 + hash(i) * 30, y0 = WY + 40 + hash(i * 3) * 120; g.strokeStyle = `rgba(235,250,246,${.75 * a * (1 - p)})`; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + 6, y0 + 30 * p, x0 - 4, y0 + 70 * p); g.stroke(); } g.restore(); } }, rip: [[RX + 110 + a * 60, 1 + a]], bub: [RX - 60, JAR.yb - 40, 8], label: 'Grupo 1', amp: 1 + a });
  labLight(t);
  if (c > .6) { reset(); tag('GAANO KATAGAL?', CX, 470, YEL, C.amb, back(seg(t, ga + .4, ga + .7), 2)); } };
// sink: minutes on the watch; the paddling stops; the body goes down through its own bubbles
S.sink = (t, u) => { const mn = wx('s1', 'minuto'), tg = wx('s1', 'tumigil'), lu = wx('s1', 'lumubog'), stop = sm(t, tg - .2, tg + .5), dn = sm(t, lu - .15, lu + .95);
  cam(lerp(540, 520, dn), lerp(960, 1160, dn), lerp(1.15, 1.32, sm(u, 0, 5)), 0, 0, t); labBase(t, { secs: 40 + u * 190, lampOn: 1 - .25 * dn });
  jarSet(t, { inside: (J) => { rat(RX + dn * 30, WY + 60 + Math.sin(t * 2.2) * 7 * (1 - stop) + stop * 26 + dn * 440, RS, { t, swim: stop < 1 ? t * 9 * (1 - stop * .8) : undefined, wet: 1, rot: -.24 + stop * .1 + dn * .75, tailDroop: 1.3 - dn * .9, limp: stop * .7 + dn * .3, eye: 1 - stop * .55 - dn * .45, tailSway: 1 - stop }); if (dn > 0) bubbles(RX + 200, WY + 100 + dn * 400, WY, t, 12, 5, 50, 1 - dn * .5); }, rip: stop < .9 ? [[RX + 110, 1 - stop]] : null, amp: 1 - stop * .8, label: 'Grupo 1' });
  labLight(t, { k: 1 - .3 * dn, amb: mixC('#3a3644', '#22202e', dn) });
  reset(); const k = back(seg(t, mn - .2, mn + .1), 1.8); if (k > 0 && t < lu) { g.save(); g.translate(CX, 420); g.scale(k, k); glass(-330, -100, 660, 200, 30, 'rgba(255,60,80,.85)', 4); const m_ = Math.floor(lerp(0, 9, sm(t, mn, lu))), s_ = Math.floor((t * 37) % 60); text(`${String(m_).padStart(2, '0')}:${String(s_).padStart(2, '0')}`, -70, 4, 120, '#ff5068', 'Anton', 'center', 8); text('MINUTO', 200, 14, 44, '#fff', 'Anton'); g.restore(); }
  if (t > lu - .05) stamp('SUMUKO', CX, 470, seg(t, lu - .05, lu + .2), -.07, '#ff2a3a', 130); };
// why: the body on the bottom; two bars: what it could do, and what it did
S.why = (t, u) => { const tk = wx('w1', 'teka'), np = wx('w1', 'napakaraming'), bk = wx('w1', 'bakit'); cam(520, lerp(1160, 1100, sm(u, 0, 5)), lerp(1.32, 1.2, sm(u, 0, 5)), 0, 0, t); labBase(t, { secs: 230, lampOn: .75 });
  jarSet(t, { inside: () => rat(RX + 30, WY + 60 + 26 + 440, RS, { t: 0, wet: 1, rot: .61, tailDroop: .4, limp: 1, eye: 0, tailSway: 0 }), amp: .15, label: 'Grupo 1' }); labLight(t, { k: .7, amb: '#22202e' });
  reset(); g.fillStyle = `rgba(6,4,10,${.45 * sm(t, tk, tk + .4)})`; g.fillRect(0, 0, W, H);
  const k1 = sm(t, np - .5, np + .5), k2 = sm(t, np + .3, np + .9); if (k1 > 0) { g.save(); g.translate(CX, 540); g.scale(1.08, 1.25); glass(-470, -210, 940, 420, 34, 'rgba(255,255,255,.5)', 3); text('KAYA NIYANG LUMANGOY:', -430, -152, 52, '#cfe', 'Anton', 'left'); rr(-430, -110, 860 * k1, 70, 10); fs(lg(-430, 0, 430, 0, ['#2ad070', '#8affb0']), 3, '#0a2a14'); if (k1 > .9) text('NAPAKARAMING ORAS', 0, -72, 54, '#06200e', 'Anton');
    text('GINAWA NIYA:', -430, 28, 52, '#fcc', 'Anton', 'left'); rr(-430, 70, Math.max(14, 34 * k2), 70, 8); fs('#ff3a50', 3, '#2a060a'); if (k2 > .9) text('ILANG MINUTO', -360, 108, 58, '#ff8090', 'Anton', 'left', 6); g.restore(); }
  if (t > bk - .1) stamp('BAKIT?', CX, 1000, seg(t, bk - .1, bk + .15), -.08, '#ffb040', 170); };
// again: a second jar; the hand lowers a new rat in by the scruff and lets go
S.again = (t, u) => { const bn = wx('a1', 'binago'), dr = sm(t, T('a1') + .3, bn - .3), rel = bn - .2, d = t - rel, hy = lerp(-260, 600, dr), fall = d > 0 ? Math.min(1, d / .28) : 0, ry = d > 0 ? lerp(hy + 250, WY + 60, fall * fall) : hy + 250;
  cam(540, lerp(820, 940, sm(u, 0, 3)), lerp(1.05, 1.15, sm(u, 0, 4)), 0, 0, t); labBase(t, { secs: Math.max(0, d) * 1, notes: ['Grupo 2 —', 'tubig: 35°C', 'oras:'], tally: 0 });
  jarSet(t, { inside: () => { if (fall < 1) rat(RX + 20, ry, RS, { t, wet: 0, rot: -.5 + fall * .26, limp: .45 * (1 - fall), tailDroop: .9, fore: .2, hind: -.2 }); else swimRat(t, { x: RX + 20 * Math.max(0, 1 - (d - .28)), rate: 11 });
      handDown(RX + 150, hy - (d > 0 ? Math.min(400, d * 500) : 0), 300, { curl: d > 0 ? .25 : .62, rot: .12 }); }, rip: fall >= 1 ? [[RX + 110, 1.4]] : null, amp: fall >= 1 ? 1.6 : .4, bub: fall >= 1 ? [RX, JAR.yb - 200, 12, 110] : null, label: 'Grupo 2' });
  splash(RX + 60, WY, rel + .28, t, 20, 1); labLight(t);
  reset(); tag('GRUPO 2', CX, 380, YEL, C.amb, back(seg(t, T('a1') + .2, T('a1') + .5), 2)); };
// rescue: going under; the hand comes down through the surface and lifts; then a towel, then just being held
S.rescue = (t, u) => { const hn = wx('r1', 'hinango'), pt = wx('r1', 'pinatuyo'), hw = wx('r1', 'hinawakan');
  if (t < pt - .2) { const sink = sm(t, T('r1'), hn - .2), rch = sm(t, hn - .45, hn - .05), lift = sm(t, hn, hn + .7), ry = WY + 60 + sink * 190 - lift * 560, hy = lerp(-200, WY - 60 + sink * 190, rch) - lift * 560;
    cam(540, lerp(980, 760, lift), lerp(1.2, 1.12, lift), 0, 0, t); labBase(t, { secs: 300 + u * 3, notes: ['Grupo 2 —', 'tubig: 35°C', 'oras:'] });
    jarSet(t, { inside: () => { rat(RX + 10, ry, RS, { t, swim: t * 9 * (1 - sink * .75), wet: 1, rot: -.24 + sink * .3 - lift * .3, tailDroop: 1.3, limp: sink * .5, eye: 1 - sink * .4 + lift * .4 }); if (sink > .2 && lift < .3) bubbles(RX + 190, WY + 60 + sink * 190, WY, t, 10, 5, 40);
        handDown(RX + 120, hy, 300, { curl: .15 + rch * .5, rot: .1 }); if (lift > .15) drips(RX + 40, ry + 80, t, 9, 360); }, rip: [[RX + 110, 1 - sink * .6 + lift]], amp: 1 - sink * .6 + lift * 1.4, label: 'Grupo 2' });
    splash(RX + 100, WY, hn - .1, t, 14, .8); splash(RX + 60, WY, hn + .12, t, 18, 1); labLight(t); return; }
  const v = t - (pt - .2), dry = sm(t, pt, hw), hold = sm(t, hw - .2, hw + .5); cam(lerp(560, 540, sm(v, 0, 4)), lerp(930, 900, sm(v, 0, 4)), lerp(1.0, 1.08, sm(v, 0, 4)), 0, 0, t);
  g.save(); g.translate(-420, -560); g.scale(1.5, 1.5); labBase(t, { secs: 300 }); g.restore(); dof(5); g.fillStyle = 'rgba(14,10,8,.35)'; g.fillRect(-400, -400, 1900, 2700);
  towelHold(t, { dry, hold, v });
  motes(100, 300, 980, 1300, 30, t, '255,225,170', .5, 2); L(520, 880, 780, C.warm, 1, .3 + .1 * hold); lightPass('#3e3640'); };
// back: he holds it over the water. He lets go.
S.back = (t, u) => { const tb = wx('b1', 'tubig'), low = sm(u, 0, tb - T('b1') + .3), rel = tb - .05, d = t - rel, fall = d > 0 ? Math.min(1, d / .26) : 0, hy = lerp(240, 520, low), ry = d > 0 ? lerp(hy + 250, WY + 60, fall * fall) : hy + 250;
  cam(540, lerp(760, 900, sm(u, 0, 3)), lerp(1.18, 1.34, sm(u, 0, 3)), 0, d > 0 && d < .5 ? 6 : 0, t); labBase(t, { secs: 0, lampOn: .92 + .08 * Math.sin(t * 40) * (low > .5 ? 1 : 0), notes: ['Grupo 2 —', 'tubig: 35°C', 'oras:'] });
  jarSet(t, { inside: () => { if (fall < 1) rat(RX + 20, ry, RS, { t, wet: .35, rot: -.42 + fall * .18, limp: .2, tailDroop: .9, fore: -.5 + Math.sin(t * 16) * .3, hind: -.9 + Math.sin(t * 14) * .3, tailSway: 1.6 }); else swimRat(t, { x: RX + 20, rate: 13 });
      handDown(RX + 150, hy - (d > 0 ? Math.min(500, d * 700) : 0), 300, { curl: d > 0 ? .2 : .62, rot: .12 }); }, rip: fall >= 1 ? [[RX + 110, 1.5]] : null, amp: fall >= 1 ? 1.8 : .3, bub: fall >= 1 ? [RX, JAR.yb - 200, 14, 120] : null, label: 'Grupo 2' });
  splash(RX + 60, WY, rel + .26, t, 24, 1.15); labLight(t, { k: .85, amb: '#2a2434' }); };
// guess: it swims; the watch starts again from zero
S.guess = (t, u) => { cam(lerp(520, 540, sm(u, 0, 3)), lerp(980, 940, sm(u, 0, 3)), lerp(1.3, 1.12, sm(u, 0, 3)), 0, 0, t); labBase(t, { secs: u * 1, notes: ['Grupo 2 —', 'tubig: 35°C', 'oras: ?'] });
  jarSet(t, { inside: () => swimRat(t, { rate: 11 }), rip: [[RX + 110, 1.3]], amp: 1.3, bub: [RX - 60, JAR.yb - 40, 8], label: 'Grupo 2' }); labLight(t);
  reset(); const k = back(seg(t, T('g1') + .1, T('g1') + .4), 1.8); if (k > 0) { g.save(); g.translate(CX, 430); g.scale(k, k); glass(-360, -110, 720, 220, 34, 'rgba(255,201,77,.85)', 4); text('GAANO KATAGAL', 0, -40, 66, '#fff', 'Anton', 'center', 8); text('NGAYON ?', 0, 44, 84, YEL, 'Anton', 'center', 8); g.restore(); } };
// days + same: the clock spins, night and day pass over the bench, and it is still swimming
function longSwim(t, v, o = {}) { const hrs = 3 + v * 26, dayk = .5 - .5 * Math.cos(hrs / 24 * TAU + 1.2); labBase(t, { hrs, secs: v * 300, lampOn: .4 + .6 * (1 - dayk), notes: ['Grupo 2 —', 'tubig: 35°C', 'oras: ...'], tally: Math.min(34, Math.floor(v * 9)) });
  jarSet(t, { inside: () => swimRat(t, { rate: 10, r: o.r }), rip: [[RX + 110, 1.2]], amp: 1.2, bub: [RX - 60, JAR.yb - 40, 8], label: 'Grupo 2' });
  L(520, 900, 900, C.warm, .5 + .5 * (1 - dayk), .2 * (1 - dayk)); L(250, 400, 500, C.warm, .9 * (1 - dayk), .2 * (1 - dayk)); L(540, 700, 1500, '210,225,255', dayk * .95, 0); lightPass(mixC('#3a3644', '#6a6a78', dayk)); return hrs; }
S.days = (t, u) => { const ar = wx('g2', 'araw'); cam(540, 940, lerp(1.0, 1.06, sm(u, 0, 3)), 0, 0, t); longSwim(t, u);
  reset(); const d = 1 + Math.floor(clamp(seg(t, ar - .3, ar + 1.1)) * 2.99), k = back(seg(t, T('g2') + .1, T('g2') + .35), 1.8); g.save(); g.translate(CX, 420); g.scale(k, k); glass(-300, -110, 600, 220, 34, 'rgba(120,255,170,.85)', 4); if (t < ar - .3) { text('MINUTO', 0, 6, 110, 'rgba(255,255,255,.5)', 'Anton'); line([[-200, 6], [200, 6]], 12, '#ff3a50'); } else text(`ARAW ${d}`, 0, 6, 130, '#7affb0', 'Anton', 'center', 10); g.restore(); };
S.same = (t, u) => { const v0 = T('p1') - T('g2'); cam(lerp(540, 520, sm(u, 0, 4)), lerp(940, 960, sm(u, 0, 4)), lerp(1.06, 1.22, sm(u, 0, 4)), 0, 0, t); longSwim(t, v0 + u);
  reset(); const lab_ = (s, x, y, tx, ty, t0) => { const k = back(seg(t, t0 - .1, t0 + .15), 1.8); if (k <= 0) return; line([[x, y], [lerp(x, tx, sm(t, t0, t0 + .3)), lerp(y, ty, sm(t, t0, t0 + .3))]], 5, '#fff'); circ(tx, ty, 9 * sm(t, t0 + .2, t0 + .35), '#fff'); tag(s, x, y - 40, YEL, C.amb, k); };
  lab_('PAREHONG DAGA', 300, 560, 480, 880, wx('p1', 'daga')); lab_('PAREHONG TUBIG', 780, 1120, 700, 1280, wx('p1', 'tubig')); lab_('PAREHONG PAGOD', 760, 640, 690, 870, wx('p1', 'pagod')); };
// eye: so close that the lamp and a hand coming down are both in it
S.eye = (t, u) => { const km = wx('p2', 'kamay'), k = sm(t, km - .9, km + .8), s = 1900, bob = Math.sin(t * 2.2) * 12, hx = 640 - .494 * s, hy = 860 + .178 * s + bob;
  cam(lerp(560, 620, sm(u, 0, 4)), lerp(930, 880, sm(u, 0, 4)), lerp(.95, 1.5, sm(u, 0, 4.5)), 0, 0, t);
  g.save(); g.translate(-700, -900); g.scale(1.9, 1.9); lab(t); g.restore(); dof(7); g.fillStyle = 'rgba(8,6,6,.5)'; g.fillRect(-400, -400, 1900, 2700);
  const wy = 1250 + bob * .4; g.fillStyle = lg(0, wy, 0, 2100, ['rgba(40,96,96,.9)', 'rgba(10,34,40,.98)']); g.fillRect(-400, wy, 1900, 1000);
  rat(hx, hy, s, { t, swim: t * 9, wet: 1, rot: -.24, dens: 4, tailDroop: 1.3, eyeRefl: eyeHand(k) });
  g.save(); g.beginPath(); g.moveTo(-400, wy); for (let i = 0; i <= 30; i++) g.lineTo(-400 + i * 64, wy + Math.sin(i * .9 + t * 4) * 9 + Math.sin(i * 2.3 - t * 6) * 4); g.lineTo(1500, 2400); g.lineTo(-400, 2400); g.closePath(); g.fillStyle = lg(0, wy, 0, 2000, ['rgba(60,128,124,.42)', 'rgba(14,48,54,.78)']); g.fill(); g.strokeStyle = 'rgba(225,248,240,.8)'; g.lineWidth = 6; g.beginPath(); for (let i = 0; i <= 30; i++) { const x = -400 + i * 64, y = wy + Math.sin(i * .9 + t * 4) * 9 + Math.sin(i * 2.3 - t * 6) * 4; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore();
  for (let r = 0; r < 3; r++) { const p = (t * .6 + r / 3) % 1; g.strokeStyle = `rgba(230,250,244,${.5 * (1 - p)})`; g.lineWidth = 6 - p * 4; g.beginPath(); g.ellipse(700, wy + 6, 120 + p * 520, (120 + p * 520) * .16, 0, 0, TAU); g.stroke(); }
  L(560, 800, 1000, C.warm, 1, .12 + .16 * k); lightPass('#3a3440'); };
// truth: both jars on the bench; one went dark
S.truth = (t, u) => { const tb = wx('k1', 'tubig'), kw = wx('k1', 'kawalan'); cam(540, lerp(1000, 960, sm(u, 0, 4)), lerp(.84, .9, sm(u, 0, 4)), 0, 0, t); lab(t); wallClock(960, 420, 90, 9.2); lamp(t, 540, 1500, 700, 330, 1);
  const J1 = { x: 250, yb: 1530, w: 400, h: 700 }, J2 = { x: 830, yb: 1530, w: 400, h: 700 }, wy = 1090;
  jarSet(t, { J: J1, wy, inside: () => rat(240, 1450, 250, { t: 0, wet: 1, rot: .55, tailDroop: .3, limp: 1, eye: 0, tailSway: 0 }), amp: .1, label: 'Grupo 1' });
  jarSet(t, { J: J2, wy, inside: () => rat(790, wy + 40 + Math.sin(t * 2.2) * 5, 250, { t, swim: t * 10, wet: 1, rot: -.24, tailDroop: 1.3 }), rip: [[870, 1.2]], amp: 1.1, bub: [780, 1500, 6, 40], label: 'Grupo 2' });
  L(860, 1000, 760, C.warm, 1, .25); L(700, 420, 460, C.warm, .9, .2); L(250, 1200, 420, '120,140,200', .35, 0); lightPass('#2c2836');
  reset(); if (t > tb - .3) { const k = back(seg(t, tb - .3, tb - .05), 1.8); g.save(); g.translate(250, 600); g.scale(k, k); text('TUBIG', 0, 0, 110, 'rgba(255,255,255,.75)', 'Anton', 'center', 8); line([[-150, 0], [lerp(-150, 150, sm(t, tb + .1, tb + .4)), 0]], 14, '#ff3a50'); g.restore(); }
  if (t > kw - .1) stamp('KAWALAN NG PAG-ASA', CX, 440, seg(t, kw - .1, kw + .15), -.05, '#ff2a3a', 84); };
