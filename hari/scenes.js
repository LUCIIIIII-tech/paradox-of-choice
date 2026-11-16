
// ================= scenes =================
const S = {};
const chip = (s, x, y, t, t0, col = YEL, rgb = C.amb) => tag(s, x, y, col, rgb, back(seg(t, t0 - .1, t0 + .15), 2));
const FLOOR = 1500;
function wellShaft(t, top) { g.drawImage(WELLTEX, -260, top); g.drawImage(WELLTEX, -260, top - 4200); }
function wellMouth(x, y, t) { // the stone ring above ground, seen from the side
  ell(x, y, 300, 70); g.fillStyle = '#050505'; g.fill();
  g.save(); g.beginPath(); g.moveTo(x - 300, y); g.lineTo(x - 300, y + 230); g.ellipse(x, y + 230, 300, 70, 0, Math.PI, 0, true); g.lineTo(x + 300, y); g.ellipse(x, y, 300, 70, 0, 0, Math.PI); g.closePath(); g.clip();
  for (let r = 0; r < 4; r++) for (let c = -1; c < 8; c++) stone(x - 330 + c * 92 + (r % 2) * 46, y + r * 66 - 10, 88, 62, r * 13 + c, 0); g.fillStyle = lg(x - 300, 0, x + 300, 0, ['rgba(0,0,0,.7)', 'rgba(0,0,0,0)', 'rgba(0,0,0,.8)']); g.fillRect(x - 320, y - 80, 640, 400); g.restore();
  g.lineWidth = 26; g.strokeStyle = '#5a564a'; g.beginPath(); g.ellipse(x, y, 300, 70, 0, 0, TAU); g.stroke(); g.lineWidth = 4; g.strokeStyle = INKC; g.beginPath(); g.ellipse(x, y, 314, 82, 0, 0, TAU); g.stroke(); g.beginPath(); g.ellipse(x, y, 286, 58, 0, 0, TAU); g.stroke();
  for (const sx of [-1, 1]) { line([[x + sx * 280, y], [x + sx * 280, y - 380]], 22, INKC); line([[x + sx * 280, y], [x + sx * 280, y - 380]], 14, '#4a3420'); } line([[x - 300, y - 370], [x + 300, y - 370]], 22, INKC); line([[x - 300, y - 370], [x + 300, y - 370]], 14, '#4a3420'); line([[x, y - 370], [x + Math.sin(t) * 6, y - 120]], 3, '#8a7a5a'); }
function farmer(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); const f = '#07080c';
  path([[-80, -440], [0, -520], [80, -440]]); g.closePath(); g.fillStyle = f; g.fill(); ell(0, -420, 40, 46); g.fill(); rr(-70, -380, 140, 220, 30); g.fill(); rr(-60, -170, 50, 170, 12); g.fill(); rr(10, -170, 50, 170, 12); g.fill();
  if (o.lamp) { line([[60, -330], [130, -240]], 18, f); line([[130, -240], [130, -200]], 3, '#6a5a3a'); rr(112, -200, 36, 50, 6); g.fillStyle = `rgba(255,200,110,${flick(t)})`; g.fill(); g.restore(); glow(x + 130 * s, y - 175 * s, 260 * s, '255,190,100', .6); L(x + 130 * s, y - 175 * s, 700 * s, '255,190,100', 1, .15); return; }
  if (o.sack) { line([[-60, -330], [-150, -250]], 18, f); ell(-200, -230, 90, 70); g.fillStyle = '#3a3020'; g.fill(); g.strokeStyle = INKC; g.lineWidth = 4; g.stroke(); g.save(); g.clip(); hatch(-290, -300, -110, -160, 8, .5, 'rgba(0,0,0,.4)', 1.5); g.restore(); }
  g.restore(); }
function bigEye(t, k = 1, o = {}) { // a macro of a rat's eye in the dark: the red one, glowing
  const s = 2600, x = 640 - .522 * s, y = 900 + .056 * s; rat(x, y, s, { t, dens: 4, redEye: o.red !== false, tailDroop: .3, fore: .35, hind: -.1, eye: o.open === undefined ? 1 : o.open });
  if (o.red !== false) { g.save(); g.globalCompositeOperation = 'screen'; glow(640, 900, 260 * k, '255,40,30', .7 * k * (.8 + .2 * Math.sin(t * 3))); g.restore(); } }
// hook: the red eye in the dark, then the field, the well, a farmer with a sack that moves
S.hook = (t, u) => { const sw = T('h1') + 2.4, h2 = T('h2');
  if (t < sw) { cam(lerp(640, 620, sm(u, 0, sw)), 900, lerp(1.35, 1.0, sm(u, 0, sw)), 0, 0, t); g.fillStyle = '#000'; g.fillRect(-400, -400, 1900, 2800); bigEye(t, sm(u, 0, .6)); L(640, 900, 700, '255,60,40', .9, 0); lightPass('#140808'); reset(); g.fillStyle = `rgba(0,0,0,${sm(u, sw - .3, sw)})`; g.fillRect(0, 0, W, H); return; }
  const v = t - sw; cam(lerp(540, 560, sm(v, 0, 5)), lerp(1050, 1150, sm(v, 0, 5)), lerp(1.0, 1.1, sm(v, 0, 5)), 0, 0, t); g.drawImage(FIELDTEX, -260, -300);
  wellMouth(560, 1320, t); farmer(860, 1500, .95, t, { sack: 1 });
  if (t > h2) { for (let i = 0; i < 14; i++) { const p = ((t - h2) * 1.2 + i * .13) % 1.4; if (p > 1) continue; ratSpr(lerp(640, 560 + (hash(i) - .5) * 160, p), 1240 + p * p * 260 - Math.sin(p * Math.PI) * 120, 70, { ph: t * 8 + i, rot: p * 4 + i, dir: hash(i) > .5 ? 1 : -1 }); } }
  eyeGlints(t, 12, 0, 3); L(820, 180, 1400, C.moon, .9, .1); lightPass('#1c2238'); };
// well: down the shaft with them, tumbling through the moonbeam
S.well = (t, u) => { const dur = T('f1') - T('w1'), d = sm(u, 0, dur), top = lerp(-200, -2500, d); cam(540, 900, 1.0, 0, 0, t); wellShaft(t, top); moonDisc(t, 1);
  if (d > .82) { g.save(); g.translate(0, (1 - d) * 2400); wellFloor(FLOOR); g.restore(); }
  for (let i = 0; i < 26; i++) { const ph = (hash(i * 3.3) + u * (.25 + .2 * hash(i))) % 1; ratSpr(200 + hash(i * 5.7) * 700 + Math.sin(u * 2 + i) * 30, -100 + ph * 2100, 90 + 70 * hash(i * 2), { ph: u * 10 + i, rot: u * (2 + 3 * hash(i)) + i, dir: hash(i) > .5 ? 1 : -1 }); }
  L(540, 200, 1600, C.moon, .9, .1); lightPass('#222a40');
  reset(); chip('DAAN-DAAN', CX, 330, t, wx('w1', 'daandaan')); if (t > wx('w1', 'balon') - .1) chip('MALALIM NA BALON', CX, 450, t, wx('w1', 'balon'), RED, C.red); };
// feast: the pig, and all of them around it, together
function crowdAround(t, n, o = {}) { for (let i = 0; i < n; i++) { const side = i % 2 ? 1 : -1, a = hash(i * 3.3), x = 540 + side * (60 + a * 460), y = FLOOR + 20 + hash(i * 5.1) * 360, eat = (o.eat === undefined ? 1 : o.eat) && Math.abs(x - 540) < 380 && y < FLOOR + 240;
  ratSpr(x, y, 110 + 50 * hash(i * 2), { kind: o.kind ? o.kind : (eat ? 'eat' : 'walk'), ph: t * (eat ? 6 : 3) + i, dir: side > 0 ? -1 : 1, thin: o.thin, a: o.a }); } }
S.feast = (t, u) => { const mk = wx('f1', 'magkakampi'); cam(540, lerp(1500, 1460, sm(u, 0, 5)), lerp(1.25, 1.12, sm(u, 0, 5)), 0, 0, t); wellShaft(t, -2500); wellFloor(FLOOR); moonDisc(t, .9);
  pig(540, FLOOR + 90, 1.0, { eaten: 0 }); crowdAround(t, 44);
  L(540, 900, 1200, C.moon, .8, .1); L(540, FLOOR, 700, '255,200,140', .35, 0); lightPass('#262c40');
  reset(); chip('PAGKAIN', 330, 360, t, wx('f1', 'baboy')); if (t > mk - .1) chip('MAGKAKAMPI', 750, 360, t, mk, GRN, C.grn); };
// empty: bones; the light goes thin; nobody moves much
S.empty = (t, u) => { const bt = wx('e1', 'buto'); cam(540, 1520, lerp(1.12, 1.3, sm(u, 0, 6)), 0, 0, t); wellShaft(t, -2500); wellFloor(FLOOR); moonDisc(t, .55);
  pig(540, FLOOR + 90, 1.0, { eaten: sm(t, T('e1') - .3, bt + .4) }); crowdAround(t, 30, { kind: 'still', thin: 1 }); eyeGlints(t, 10, 0, 7);
  L(540, 900, 1100, C.moon, .55, .05); lightPass('#1a2034');
  reset(); [['GUTOM', 'gutom', RED, C.red], ['WALANG LABASAN', 'labasan', YEL, C.amb], ['WALANG PAGKAIN', 'pagkain', YEL, C.amb]].forEach(([s_, w, col, rgb], i) => { const tt = wx('e2', w); if (t > tt - .1) chip(s_, CX, 330 + i * 120, t, tt, col, rgb); }); };
// bite: two of them, close; one lunges; the wall fills with fighting shadows
S.bite = (t, u) => { const km = wx('b1', 'kumagat'), lunge = sm(t, km - .15, km + .1), b2 = T('b2'), chaos = sm(t, b2, b2 + 1.2);
  cam(540, lerp(1350, 1300, chaos), lerp(1.6, 1.0, chaos), 0, lunge > .3 && lunge < 1 ? 10 : chaos * 4, t); wellShaft(t, -2500); wellFloor(FLOOR); moonDisc(t, .5);
  if (chaos < 1) { g.save(); g.globalAlpha = 1 - chaos; rat(330 + lunge * 120, FLOOR + 150, 300, { t, fore: lerp(.35, -.3, lunge), hind: lerp(-.1, -.6, lunge), rot: -lunge * .25, tailDroop: .2, dirt: .3 }); rat(760, FLOOR + 170, 300, { t, dir: -1, fore: .35, hind: -.1, rot: lunge * .3, eye: 1 - lunge * .6, tailDroop: .3, dirt: .3 }); g.restore(); }
  if (chaos > 0) { g.save(); g.globalAlpha = chaos; for (let i = 0; i < 9; i++) { const x = 100 + i * 110 + Math.sin(t * 7 + i) * 30, y = 700 + (i % 3) * 180; g.save(); g.translate(x, y); g.rotate(Math.sin(t * 9 + i * 2) * .6); g.scale(2.2, 2.2); g.filter = 'blur(3px)'; ratSpr(0, 0, 120, { ph: t * 14 + i, kind: 'walk', a: .55 }); g.filter = 'none'; g.restore(); } crowdAround(t * 3, 26, { kind: 'walk', thin: 1 }); g.restore(); eyeGlints(t, 24, chaos, 11); }
  L(540, 900, 1100, C.moon, .6, .05); L(540, FLOOR + 160, 800, C.moon, .9, .12); lightPass(mixC('#222a40', '#4a1018', lunge * .7 + chaos * .3));
  reset(); if (lunge > .3 && lunge < 1) { g.fillStyle = `rgba(160,0,10,${.45 * Math.sin(lunge * Math.PI)})`; g.fillRect(0, 0, W, H); }
  const pk = wx('b2', 'pagkain'); if (t > pk - .1) stamp('SIYA NA ANG PAGKAIN', CX, 380, seg(t, pk - .1, pk + .15), -.05, '#ff2a3a', 84); };
// fewer: weeks pass; the floor goes still; two left facing; then one
S.fewer = (t, u) => { const dl = wx('n1', 'dalawa'), is = wx('n1', 'isa'), one = sm(t, is - .2, is + .5); cam(540, 1560, lerp(1.15, 1.35, sm(u, 0, 5)), 0, 0, t); wellShaft(t, -2500); wellFloor(FLOOR); moonDisc(t, .4);
  moonDisc(t, .6); pig(380, FLOOR + 260, .55, { eaten: 1 }); crowdAround(t, 26, { kind: 'dead', a: .85 });
  rat(400, FLOOR + 140, 260, { t, fore: .35, hind: -.1, dirt: .5, scars: 3, eye: 1, tailDroop: .3 }); g.save(); g.globalAlpha = 1 - one; rat(720, FLOOR + 150, 250, { t, dir: -1, fore: .35, hind: -.1, dirt: .5, scars: 4, tailDroop: .3 }); g.restore();
  L(540, 900, 1000, C.moon, .6, .05); L(560, FLOOR + 150, 700, C.moon, .9, .1); lightPass('#1e2436');
  reset(); if (t > dl - .2) { const k = back(seg(t, dl - .2, dl + .1), 1.8); g.save(); g.translate(CX, 380); g.scale(k, k); glass(-140, -120, 280, 240, 30, 'rgba(255,60,80,.85)', 4); text(t < is ? '2' : '1', 0, 6, 180, '#ff5068', 'Anton', 'center', 10); g.restore(); } };
// you: the last one, in a shaft of moonlight; it looks up
S.you = (t, u) => { cam(560, 1500, lerp(1.6, 1.9, sm(u, 0, 2)), 0, 0, t); wellShaft(t, -2500); wellFloor(FLOOR); g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(-400, -400, 1900, 2800); moonDisc(t, 1);
  rat(500, FLOOR + 40, 300, { t, fore: .5, hind: -.1, rot: -.25, dirt: .6, scars: 5, tailDroop: .3 }); L(560, 1400, 500, C.moon, 1, .2); lightPass('#0c1020');
  reset(); stamp('IKAW', CX, 420, seg(t, T('y1') - .05, T('y1') + .2), -.06, '#ff2a3a', 160); };
// king: a hand comes down and lifts it; the eyes turn red; it wants only one thing
S.king = (t, u) => { const mg = wx('k1', 'magsasaka'), pl = wx('k1', 'pula'), dg = wx('k1', 'daga'), lift = sm(t, mg - .4, mg + 1.1), red = sm(t, pl - .2, pl + .4);
  if (t < pl - .3) { cam(540, lerp(1400, 1100, lift), lerp(1.3, 1.1, lift), 0, 0, t); wellShaft(t, -2500); wellFloor(FLOOR); moonDisc(t, 1);
    rat(520, lerp(FLOOR + 40, 1000, lift), 300, { t, fore: lerp(.5, 1.2, lift), hind: lerp(-.1, .9, lift), rot: -.25 + lift * .2, dirt: .6, scars: 5, tailDroop: .3 + lift * .9, limp: lift * .3 });
    handDown(600, lift > 0 ? lerp(FLOOR + 40, 1000, lift) - 250 : lerp(200, FLOOR - 210, sm(t, mg - 1, mg - .3)), 330, { curl: lift > 0 ? .55 : .15, rot: .1 }); L(560, 1300, 800, C.moon, 1, .2); lightPass('#1a2034'); return; }
  cam(lerp(640, 620, sm(t, pl, dg)), 900, lerp(1.0, 1.25, sm(t, pl, dg + 1)), 0, 0, t); g.fillStyle = '#000'; g.fillRect(-400, -400, 1900, 2800); bigEye(t, red, { red: red > .1 }); L(640, 900, 700, '255,60,40', .9 * red, 0); lightPass('#140808');
  reset(); if (t > dg - .1) stamp('DAGA LANG ANG GUSTO', CX, 1560, seg(t, dg - .1, dg + .15), -.05, '#ff2a3a', 84); };
// release: the field at night; it runs the dikes; the others scatter; the farmer watches with a lamp
S.release = (t, u) => { const ub = wx('r1', 'uubos'), pa = wx('r2', 'pagawayin'), run = sm(u, 0, 2.5); cam(lerp(540, 600, sm(u, 0, 8)), lerp(1150, 1250, sm(u, 0, 8)), lerp(1.05, 1.15, sm(u, 0, 8)), 0, 0, t); g.drawImage(FIELDTEX, -260, -300);
  wellMouth(180, 1180, t); farmer(260, 1420, .8, t, { lamp: 1 });
  for (let i = 0; i < 12; i++) { const p = (u * (.25 + .15 * hash(i)) + hash(i * 3.3)) % 1; ratSpr(lerp(560, 1400, p) + hash(i) * 200, 1300 + hash(i * 5.1) * 400, 80 + 40 * hash(i * 2), { ph: t * 14 + i, dir: 1 }); }
  rat(lerp(300, 620, run), 1660, 330, { t, walk: t * 14, redEye: 1, dirt: .5, scars: 5, tailDroop: .2 }); g.save(); g.globalCompositeOperation = 'screen'; glow(lerp(300, 620, run) + .52 * 330, 1660 - .05 * 330, 70, '255,40,30', .8); g.restore();
  L(820, 180, 1500, C.moon, .9, .1); lightPass('#1c2238');
  reset(); if (t > ub - .1) chip('SARILI NIYANG URI', CX, 330, t, ub, RED, C.red); if (t > pa - .1) stamp('PAG-AWAYIN LANG', CX, 470, seg(t, pa - .1, pa + .15), -.05, '#ff2a3a', 96); };
// divide: the building split down the middle; every flat a fight; the glass box on top
S.divide = (t, u) => { const wt = wx('p2', 'nanonood'), split = sm(u, .3, 2); cam(540, lerp(1150, 650, sm(t, wt - .6, wt + .6)), lerp(.95, 1.25, sm(t, wt - .6, wt + .8)), 0, 0, t); splitBuilding(t, { split }); lightPass('#2a2a3a');
  reset(); [['MAHIRAP VS MAHIRAP', 'mahirap'], ['EMPLEYADO VS EMPLEYADO', 'empleyado'], ['PINOY VS PINOY', 'pinoy']].forEach(([s_, w], i) => { const tt = wx('p1', w); if (t > tt - .1 && t < wt - .5) chip(s_, CX, 330 + i * 120, t, tt, RED, C.red); }); if (t > wt - .1) chip('NANONOOD LANG SILA', CX, 1560, t, wt); };
// used: he stands on the pile, arms up; then the strings come down to his wrists
S.used = (t, u) => { const nn = wx('u1', 'nanalo'), gm = wx('u1', 'ginagamit'), sk = sm(t, gm - .6, gm + .3); cam(540, lerp(1050, 900, sk), lerp(1.0, 1.08, sk), 0, 0, t);
  g.fillStyle = lg(0, -400, 0, 2200, ['#1a1420', '#0a080c']); g.fillRect(-400, -400, 1900, 2800); g.save(); g.globalCompositeOperation = 'screen'; path([[440, -400], [640, -400], [900, 1600], [180, 1600]]); g.closePath(); g.fillStyle = lg(0, -400, 0, 1600, ['rgba(255,214,150,.45)', 'rgba(255,214,150,0)']); g.fill(); g.restore();
  puppetWinner(t, 1, sk); L(540, 600, 1100, '255,214,150', 1, .15); lightPass('#2a2230');
  reset(); if (t > nn - .1 && t < gm - .6) chip('"NANALO AKO"', CX, 330, t, nn, YEL, C.amb); if (t > gm - .1) stamp('GINAGAMIT KA', CX, 330, seg(t, gm - .1, gm + .15), -.05, '#ff2a3a', 110); };
S.cta = (t, u) => { cam(640, 900, lerp(1.1, 1.0, sm(u, 0, 3)), 0, 0, t); g.fillStyle = '#000'; g.fillRect(-400, -400, 1900, 2800); bigEye(t, 1); L(640, 900, 700, '255,60,40', .9, 0); lightPass('#140808'); bigCard(t, T('q1') + .1, TX.q1, TX.q2, '#ff5068', 'rgba(255,60,80,1)'); };
