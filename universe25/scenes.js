
// ---------- Universe 25 ----------
const S = {};
const camAgain = (a) => cam(a[0], a[1], a[2], 0, 0, 0);
const chip = (s, x, y, t, t0, col = YEL, rgb = C.amb) => tag(s, x, y, col, rgb, back(seg(t, t0 - .1, t0 + .15), 2));
// hook: everything they need, all of them alive; then the same wall, cold, and nobody moving
S.hook = (t, u) => { const nm = wx('h2', 'namatay'), dk = sm(t, nm - .2, nm + .2);
  cam(lerp(500, 560, sm(u, 0, 6)), lerp(1280, 1200, sm(u, 0, 6)), lerp(1.4, 1.16, sm(u, 0, 6)), 0, 0, t);
  habitat(t, { light: 1 - dk * .45, grime: dk * .85, webs: dk * .8, lc: dk > .5 ? '150,170,255' : undefined });
  if (dk < .5) { colony(t, 60, { mood: 0 }); rat(470, 1500 - .3 * 200, 200, { t, coat: 'white', fore: 1.5 + Math.sin(t * 10) * .15, hind: -.1, rot: -.1, tailDroop: .3 }); }
  else { colony(t, 60, { dead: 1, seed: 3 }); rat(470, 1500 - .16 * 200, 200, { t: 0, coat: 'white', dirt: .5, limp: 1, eye: 0, rot: .1, fore: 1.3, hind: 1.25, tailSway: 0, tailDroop: .1 }); }
  if (dk < .5) motes(0, 400, 1080, 1500, 30, t, '255,235,190', .5, 2); lightPass(mixC('#8a8274', '#343a54', dk));
  reset(); if (dk < .5) { chip('PAGKAIN ✓', 300, 560, t, wx('h1', 'pagkain'), GRN, C.grn); chip('TUBIG ✓', 780, 560, t, wx('h1', 'tubig'), GRN, C.grn); chip('TIRAHAN ✓', 300, 690, t, wx('h1', 'tirahan'), GRN, C.grn); chip('KAAWAY: 0', 780, 690, t, wx('h1', 'walang'), GRN, C.grn); }
  else stamp('NAMATAY LAHAT', CX, 620, seg(t, nm - .05, nm + .2), -.06, '#ff2a3a', 120); };
// build: the plan draws itself on blue paper; eight mice walk onto it
S.build = (t, u) => { const pk = wx('i1', 'paraiso'), i2 = T('i2'), k = sm(t, T('i1') + .3, pk + 2.6);
  cam(540, lerp(980, 900, sm(u, 0, 9)), lerp(1.0, 1.1, sm(u, 0, 9)), 0, 0, t);
  g.save(); g.translate(-420, -560); g.scale(1.5, 1.5); lab(t); lamp(t, 60, 1500, 250, 330, 1); g.restore(); dof(4); g.fillStyle = 'rgba(10,8,6,.4)'; g.fillRect(-400, -400, 1900, 2700);
  blueprint(540, 940, .98, k, t);
  if (t > i2 - .2) for (let i = 0; i < 8; i++) { const a = sm(t, i2 + i * .1, i2 + .7 + i * .1), row = i < 4 ? 0 : 1; mouseSpr(lerp(-260, 330 + (i % 4) * 140, a), 880 + row * 150, 122, { ph: t * 13 + i, kind: a < 1 ? 'walk' : 'still' }); }
  if (t > i2 + 1.2) { g.font = '600 50px Caveat'; g.fillStyle = 'rgba(225,240,255,.95)'; g.textAlign = 'left'; g.fillText('4 ♂', 800, 900); g.fillText('4 ♀', 800, 1050); }
  L(540, 900, 1000, C.warm, 1, .15); lightPass('#3a3644');
  reset(); chip('1968 · LAB SA AMERIKA', CX, 380, t, T('i1') + .3); if (t > i2) stamp('8 DAGA', CX, 1690, seg(t, i2, i2 + .25), -.05, '#2ad070', 110); };
// grow: the wall fills up while the curve climbs
S.grow = (t, u) => { const dl = wx('g2', 'dalawang'), k = sm(t, T('g1'), dl + .9), n = Math.round(lerp(8, 190, k * k));
  cam(540, lerp(1240, 980, k), lerp(1.36, .98, k), 0, 0, t); habitat(t); colony(t, n, { mood: k * .3 }); motes(0, 200, 1080, 1500, 30, t, '255,235,190', .4, 2); lightPass('#8a8274');
  reset(); popCard(CX, 400, k, 0, Math.round(lerp(8, 2200, k * k * k)).toLocaleString('en-US'), 'BILANG NG DAGA'); };
// crowd: the feeders are still full; two males tear at each other; a mother walks off and leaves the litter
S.crowd = (t, u) => { const lu = wx('c1', 'lugar'), aw = wx('c2', 'nagaway'), iw = wx('c2', 'iniwan'), f = sm(t, aw - .5, aw + .1) * (1 - sm(t, iw - .7, iw - .2)), m = sm(t, iw - .7, iw - .1);
  let cx_ = lerp(540, 520, sm(u, 0, 4)), cy_ = lerp(1000, 1060, sm(u, 0, 4)), z = lerp(.98, 1.08, sm(u, 0, 4)); cx_ = lerp(cx_, 560, f); cy_ = lerp(cy_, 1500, f); z = lerp(z, 1.75, f); cx_ = lerp(cx_, 640, m); cy_ = lerp(cy_, 760, m); z = lerp(z, 1.9, m);
  const C_ = [cx_, cy_, z]; cam(cx_, cy_, z, 0, f * 5, t); habitat(t, { grime: .55, lc: '255,190,150' }); colony(t, 230, { mood: .9, seed: 5, rows: [0, 1, 2, 3, 4] });
  pups(560, 800, 5, t, 1.15); mouseSpr(lerp(640, 1400, sm(t, iw - .4, iw + 2.2)), 820 - 116 * .3, 122, { ph: t * 9, dir: 1, dirty: 1 });
  colony(t, 60, { mood: .9, seed: 9, rows: [5] });
  if (f > .02) { const lg_ = Math.sin(t * 9) * 46; dustPuff(560, 1640, 150, t, 10, .5 * f); rat(430 + lg_, 1690 - .3 * 250 - Math.abs(Math.sin(t * 9)) * 16, 250, { t, coat: 'white', dirt: .5, scars: 6, swim: t * 20, rot: -.25, tailDroop: .2 }); rat(700 - lg_, 1690 - .3 * 250 - Math.abs(Math.cos(t * 9)) * 16, 250, { t: t + 2, coat: 'white', dirt: .4, scars: 5, dir: -1, swim: t * 22, rot: -.22, tailDroop: .2 });
    g.save(); g.lineCap = 'round'; for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + t * 3; line([[565 + Math.cos(a) * 60, 1590 + Math.sin(a) * 40], [565 + Math.cos(a) * 120, 1590 + Math.sin(a) * 80]], 5, `rgba(255,240,220,${.7 * f})`); } g.restore(); }
  L(540, 1300, 1300, '255,150,120', .5, 0); lightPass('#7a5a50');
  camAgain(C_); if (f < .5 && m < .5) { chip('PUNO PA ANG PAGKAIN', 540, 1200, t, wx('c1', 'pagkain'), GRN, C.grn); }
  reset(); if (t > lu - .1 && f < .5 && m < .5) stamp('WALA NANG LUGAR', CX, 520, seg(t, lu - .1, lu + .15), -.06, '#ff2a3a', 104);
  if (m > .6) chip('INIWAN', CX, 520, t, iw, RED, C.red); };
// beauty: the top shelf; clean, quiet, perfect coats
S.beauty = (t, u) => { const bt = wx('b1', 'beautiful'), k1 = wx('b2', 'kumakain'), k2 = wx('b2', 'natutulog'), k3 = wx('b2', 'balahibo'), C_ = [lerp(700, 730, sm(u, 0, 10)), lerp(640, 600, sm(u, 0, 4)), lerp(1.1, 1.2, sm(u, 0, 10))];
  camAgain(C_); habitat(t, { grime: .5 }); colony(t, 200, { mood: .85, seed: 5, rows: [1, 2, 3] });
  g.fillStyle = 'rgba(255,250,235,.06)'; g.fillRect(-300, 200, 1700, 320);
  rat(420, 520 - .3 * 235 - 8, 235, { t, coat: 'white', fore: 1.8 + Math.sin(t * 9) * .2, hind: .25, rot: -.26 + Math.sin(t * 9) * .025, tailDroop: .5 });
  rat(720, 520 - .17 * 225, 225, { t, coat: 'white', eye: 0, fore: 1.25, hind: 1.0, tailDroop: .9, rot: .05 + Math.sin(t * 1.6) * .012, tailSway: 0 });
  rat(1030, 520 - .3 * 225, 225, { t: t + 3, coat: 'white', dir: -1, fore: 1.45 + Math.sin(t * 12) * .1, hind: -.05, rot: -.12, tailDroop: .4 }); g.save(); g.translate(950, 500); rr(-13, -7, 26, 14, 6); fs('#a07e48', 2, '#2a1806'); g.restore();
  L(640, 380, 760, '255,250,235', 1, .22); L(540, 1100, 800, '255,130,110', .45, 0); lightPass('#40384a');
  camAgain(C_); chip('KAIN', 1030, 250, t, k1); chip('TULOG', 720, 290, t, k2); chip('AYOS-BALAHIBO', 430, 215, t, k3);
  reset(); if (t > bt - .1 && t < k1 - .4) tag('"THE BEAUTIFUL ONES"', CX, 1090, YEL, C.amb, back(seg(t, bt - .1, bt + .2), 2)); };
// dead: one of them, very close; nothing in the eye
S.dead = (t, u) => { const pt = wx('b3', 'patay'), s = 1900, hx = 620 - .522 * s, hy = 880 + .056 * s; cam(lerp(560, 610, sm(u, 0, 4)), lerp(930, 890, sm(u, 0, 4)), lerp(.95, 1.45, sm(u, 0, 4.5)), 0, 0, t);
  g.save(); g.translate(-700, -200); g.scale(2.2, 2.2); g.drawImage(HABTEX, -HAB.ox, -HAB.oy); g.restore(); dof(8); g.fillStyle = 'rgba(8,8,12,.55)'; g.fillRect(-400, -400, 1900, 2700);
  rat(hx, hy, s, { t, coat: 'white', dens: 4, eyeDull: 1, tailDroop: .3, fore: .35, hind: -.1 });
  L(560, 800, 1000, '235,240,255', 1, .1); lightPass(mixC('#5a5a6a', '#343846', sm(t, pt - .3, pt + .5)));
  reset(); if (t > pt - .1) stamp('PATAY NA SA LOOB', CX, 470, seg(t, pt - .1, pt + .15), -.05, '#ff2a3a', 96); };
// decline: day 920; the curve falls; food and water still there
S.decline = (t, u) => { const tm = wx('d1', 'tumigil'), fall = sm(t, tm - .3, E('d2')), C_ = [540, lerp(1040, 1100, sm(u, 0, 8)), lerp(.98, 1.06, sm(u, 0, 8))];
  camAgain(C_); habitat(t, { grime: .95, webs: .5 + .4 * fall, light: .75 - .25 * fall, lc: '200,210,255' }); colony(t, Math.round(lerp(90, 22, fall)), { dead: .25 + .3 * fall, still: .5, mood: 0, seed: 11 });
  lightPass(mixC('#5c5c68', '#3a3c4c', fall));
  camAgain(C_); chip('MAY PAGKAIN PA ✓', 540, 1210, t, wx('d2', 'pagkain'), GRN, C.grn); chip('MAY TUBIG PA ✓', 900, 1130, t, wx('d2', 'tubig'), GRN, C.grn);
  reset(); popCard(CX, 400, 1, fall * .98, t < tm - .3 ? 'ARAW 920' : Math.round(lerp(2200, 27, fall)).toLocaleString('en-US'), t < tm - .3 ? 'HULING PAGBUBUNTIS' : 'BILANG NG DAGA', fall > .05 ? '#ff5068' : '#ffd040');
  const mb = wx('d2', 'mabuhay'); if (t > mb - .6) stamp('WALANG MARUNONG MABUHAY', CX, 720, seg(t, mb - .6, mb - .35), -.04, '#ff2a3a', 66); };
// last: one old mouse under the only light left; it lies down; the light goes
S.last = (t, u) => { const nt = wx('d3', 'natira'), lie = sm(t, T('d3') + .2, nt), off = sm(t, nt + .2, nt + 1.3);
  cam(540, lerp(1560, 1600, sm(u, 0, 4)), lerp(1.55, 1.8, sm(u, 0, 4)), 0, 0, t); habitat(t, { grime: 1, webs: .9, light: 0 }); colony(t, 26, { dead: 1, seed: 13, rows: [3, 4, 5] });
  g.save(); g.globalCompositeOperation = 'screen'; path([[480, 700], [600, 700], [900, 1800], [180, 1800]]); g.closePath(); g.fillStyle = lg(0, 700, 0, 1750, [`rgba(255,240,205,${.3 * (1 - off)})`, 'rgba(255,240,205,0)']); g.fill(); g.restore();
  rat(540, 1600 - lerp(.3, .16, lie) * 240, 240, { t, coat: 'white', dirt: .6, scars: 3, limp: lie, eye: 1 - lie, rot: lie * .1, fore: lerp(.35, 1.3, lie), hind: lerp(-.1, 1.25, lie), tailSway: 1 - lie, tailDroop: .3 - lie * .2 });
  L(540, 1500, 620, C.warm, 1 - off, .12 * (1 - off)); lightPass(mixC('#232634', '#06060a', off));
  reset(); const k = back(seg(t, T('d3') + .1, T('d3') + .35), 1.8); g.save(); g.translate(CX, 430); g.scale(k, k); glass(-200, -110, 400, 220, 30, 'rgba(255,60,80,.85)', 4); text(t < nt ? '1' : '0', 0, 6, 150, '#ff5068', 'Anton', 'center', 10); g.restore(); };
// you: the same loop, in a bedroom, by the light of a phone
function meRoom(t, P, o = {}) { const day = o.day || 0; RAINK = 1 - day; room(t);
  if (day > 0) { g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = `rgba(255,190,110,${.55 * day})`; g.fillRect(560, 300, 380, 620); path([[560, 920], [940, 920], [1300, 1900], [-100, 1900]]); g.closePath(); g.fillStyle = lg(0, 920, 0, 1900, [`rgba(255,200,130,${.4 * day})`, 'rgba(255,200,130,0)']); g.fill(); g.restore(); L(750, 610, 1200, C.warm, day, .25 * day); }
  for (const [bx, by, bw, bh, c] of [[760, 1540, 230, 40, '#6a4a2c'], [790, 1500, 170, 40, '#7a5a34'], [1030, 1520, 70, 110, '#b03a30'], [690, 1560, 50, 76, '#c8c0b0']]) { rr(bx, by, bw, bh, 5); fs(c, 4, '#05060a'); g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(bx + 6, by + 5, bw - 12, 5); }
  figure(330, 1175, 1040, P, { lx: 1, ly: -.5, rim: day > .3 ? `rgba(255,210,150,.9)` : 'rgba(150,190,255,.8)' });
  const hx = 330 + P.ha[0] * 1040, hy = 1175 + P.ha[1] * 1040, ph = 1 - (o.phoneOff || 0); g.save(); g.translate(hx + 14, hy - 30 + (o.phoneOff || 0) * 60); g.rotate(-.45 + (o.phoneOff || 0) * 1.6); rr(-26, -52, 52, 104, 9); g.fillStyle = '#05060a'; g.fill(); rr(-21, -46, 42, 92, 5); g.fillStyle = `rgba(${150 + 60 * Math.sin(t * 3)},210,255,${.25 + .7 * ph})`; g.fill(); for (let k = 0; k < 4; k++) { g.fillStyle = `rgba(255,255,255,${.5 * ph})`; g.fillRect(-15, -38 + ((k * 22 + t * 60) % 84), 30, 12); } g.restore();
  if (ph > .05) { L(hx, hy - 60, 520, '130,185,255', .95 * ph * (.85 + .15 * Math.sin(t * 7)), .14 * ph); } }
S.you = (t, u) => { const W_ = ['kain', 'scroll', 'tulog', 'ulit'].map(w => wx('t1', w)), dh = wx('t2', 'dahilan'), z = sm(t, T('t2') - .2, dh + 1.2);
  cam(lerp(lerp(560, 540, sm(u, 0, 5)), 600, z), lerp(lerp(1060, 1000, sm(u, 0, 5)), 900, z), lerp(lerp(1.02, 1.1, sm(u, 0, 5)), 1.55, z), 0, 0, t); meRoom(t, POSE.sit); lightPass('#262a40');
  reset(); if (z < .5) ['KAIN', 'SCROLL', 'TULOG', 'ULIT ↻'].forEach((s, i) => { const on = t > W_[i] - .1; if (on) tag(s, 170 + i * 248, 430, i === 3 ? RED : YEL, i === 3 ? C.red : C.amb, back(seg(t, W_[i] - .1, W_[i] + .15), 2)); });
  if (t > dh - .1) tag('MAY DAHILAN KA PA BA?', CX, 430, YEL, C.amb, back(seg(t, dh - .1, dh + .2), 2)); };
// cells: pull back. Every room is a nest box.
S.cells = (t, u) => { const kw = wx('t3', 'kawalan'), bt = wx('x1', 'beautiful'), z = sm(u, 0, 3.4); cam(540, 900, lerp(2.7, .64, z), 0, 0, t); cellBlock(t, { mark: sm(t, bt - .3, bt + .2) }); lightPass('#343c5a');
  reset(); if (t > kw - .1 && t < T('x1') - .1) stamp('KAWALAN NG LAYUNIN', CX, 430, seg(t, kw - .1, kw + .15), -.05, '#ff2a3a', 88);
  if (t > bt - .1) tag('"THE BEAUTIFUL ONES"?', CX, 430, YEL, C.amb, back(seg(t, bt - .1, bt + .2), 2)); };
// end + cta: morning; the phone goes down; he looks at the window
S.end = (t, u) => { const day = sm(u, 0, 3.5), lk = sm(u, .8, 3); cam(lerp(600, 560, sm(u, 0, 5)), lerp(940, 900, sm(u, 0, 5)), lerp(1.3, 1.12, sm(u, 0, 5)), 0, 0, t); meRoom(t, poseMix(POSE.sit, POSE.look, lk), { day, phoneOff: lk }); lightPass(mixC('#262a40', '#6a5648', day));
  reset(); const sd = wx('q1', 'isend'); tag('I-SEND MO SA KANYA ❤', CX, 430, RED, C.red, back(seg(t, sd, sd + .3), 2)); };
S.cta = (t, u) => { cam(560, 900, lerp(1.12, 1.06, sm(u, 0, 4)), 0, 0, t); meRoom(t, POSE.look, { day: 1, phoneOff: 1 }); lightPass('#6a5648'); bigCard(t, T('q2') + .1, TX.q1, TX.q2, YEL, 'rgba(255,170,80,1)'); };
