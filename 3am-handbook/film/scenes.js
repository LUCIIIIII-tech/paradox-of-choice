/* Every location in the film. Each draws in 1920x1080 world space; the camera lives in film.js. */
const NIGHT = '#0A1230';
function fillAll(c) { ctx.fillStyle = c; ctx.fillRect(-1500, -1500, 6000, 4500); }
function textC(s, x, y, font, col, sp = 0, al = 'center') { ctx.font = font; ctx.letterSpacing = sp + 'px'; ctx.textAlign = al; ctx.fillStyle = col; ctx.fillText(s, x, y); }

/* ---------- hallway, one-point, front door at the far end ---------- */
function hall(t, st = {}) {
  persp(960, 470, 1000, 2.4, 1.25);
  const W = 1.05, H = 2.55, ZN = -1.8, ZE = 8;
  Q([[-W, H, ZN], [W, H, ZN], [W, H, ZE], [-W, H, ZE]], lg(0, 0, 0, 400, '#6E7DA3', '#8E9CBE'));
  Q([[-W, 0, ZN], [-W, 0, ZE], [-W, H, ZE], [-W, H, ZN]], lg(-300, 0, 840, 0, '#7F92BA', '#A5B3D0'));
  Q([[W, 0, ZN], [W, 0, ZE], [W, H, ZE], [W, H, ZN]], lg(1080, 0, 2200, 0, '#B7C3DB', '#92A3C6'));
  Q([[-W, 0, ZN], [W, 0, ZN], [W, 0, ZE], [-W, 0, ZE]], lg(0, 560, 0, 1200, '#8D7768', '#B19A86'));
  for (let x = -W; x <= W; x += .15) Ln([x, 0, ZN], [x, 0, ZE], 'rgba(60,40,35,.28)', 1.2);
  const r = mulberry(14);
  for (let x = -W; x < W; x += .15) for (let k = 0; k < 5; k++) { const z = ZN + r() * (ZE - ZN); Ln([x, 0, z], [x + .15, 0, z], 'rgba(60,40,35,.2)', 1); }
  // wainscot, rail, baseboard, crown
  for (const k of [-1, 1]) {
    Q(wallX(k * W, ZN, ZE, 0, .92), k < 0 ? '#BCC7DC' : '#D2DAEA'); Q(wallX(k * W, ZN, ZE, .92, .97), '#E8ECF4'); Q(wallX(k * W, ZN, ZE, 0, .12), '#E3E8F2'); Q(wallX(k * W, ZN, ZE, H - .1, H), '#E3E8F2');
    for (let z = ZN; z < ZE; z += .55) Q(wallX(k * W, z + .06, z + .49, .18, .84), k < 0 ? '#AAB6CF' : '#C2CCDF');
  }
  // ceiling fixtures, smoke alarm with its tiny LED
  for (const z of [.6, 3.4, 6]) { const p = pr(0, H, z), s = 1000 / (z + 2.4); E(ell(p[0], p[1], .2 * s, .05 * s), '#CDD5E6'); E(ell(p[0], p[1] + 1, .13 * s, .03 * s), '#EDF0F6'); }
  { const p = pr(0, H, 4.7); E(ell(p[0], p[1], 15, 5), '#E3E8F2'); if (Math.floor(t * 1.2) % 3 === 0) { S(ell(p[0], p[1] + 1, 1.6, 1.6), RED, { ink: 0 }); glow(p[0], p[1] + 1, 12, 'rgba(225,37,27,.8)'); } }
  // left: photos, bathroom door
  for (const [z, w, y, h, c] of [[.25, .42, 1.25, .5, '#7FB3C8'], [.82, .34, 1.32, .42, '#D9A441'], [1.32, .42, 1.22, .55, '#C4564A'], [1.9, .34, 1.36, .4, '#3F7E8E']]) { Q(wallX(-W, z, z + w, y, y + h), '#3A3F55'); Q(wallX(-W + .005, z + .03, z + w - .03, y + .04, y + h - .04), '#EFEADD'); Q(wallX(-W + .005, z + .08, z + w - .08, y + .1, y + h - .1), c); }
  Q(wallX(-W, 2.75, 3.65, 0, 2.08), '#E3E8F2'); Q(wallX(-W + .005, 2.82, 3.58, 0, 2.02), '#2C3656');
  Q([[-W, 0, 2.82], [-W + .55, 0, 2.5], [-W + .55, 2.02, 2.5], [-W, 2.02, 2.82]], lg(600, 0, 760, 0, '#91A0C2', '#7C8CB0'));
  // light switch, the first thing your hand wants
  Q(wallX(-W + .003, -.3, -.12, 1.08, 1.28), '#EDF0F6');
  // right: console, hook rack, laundry door, coats
  box3(W - .32, W, 0, .78, .9, 2.1, { front: '#8A5A36', side: '#73492C', top: '#A06C44' });
  Q(wallZ(.9, W - .3, W - .02, .1, .7), '#7A4E2E');
  for (const z of [1.1, 1.5, 1.85]) { Q(wallX(W - .32, z, z + .32, .42, .72), '#7A4E2E'); { const p = pr(W - .32, .57, z + .16); E(ell(p[0], p[1], 2.5, 2.5), YEL); } }
  { const a = pr(W - .16, .78, 1.3); E(ell(a[0], a[1], 34, 10), '#D7DEEA'); E(ell(a[0], a[1] - 2, 24, 6), '#9AA7BE'); }
  Q(wallX(W, 1, 1.9, 1.3, 1.46), '#8A5A36');
  for (const z of [1.12, 1.35, 1.58, 1.8]) { const p = pr(W, 1.36, z); S(`M${p[0]} ${p[1]}l-5 0l0 10`, 0, { ink: '#D6DCE8', lw: 2.4 }); }
  Q(wallX(W, 3.9, 4.8, 0, 2.08), '#E3E8F2'); Q(wallX(W - .005, 3.97, 4.73, 0, 2.02), '#B2BED6');
  for (const [a, b] of [[.2, .95], [1.1, 1.9]]) Q(wallX(W - .006, 4.06, 4.64, a, b), '#A3B0CB');
  { const p = pr(W - .01, 1, 4.1); E(ell(p[0], p[1], 3, 3), YEL); }
  Q(wallX(W, 5.3, 6.5, 1.72, 1.8), '#8A5A36');
  for (const [z, c, l] of [[5.45, '#3F5E78', .85], [5.8, '#8E3B38', .75], [6.15, '#4A5668', .9]]) Q(wallX(W - .08, z, z + .26, 1.72 - l, 1.72), c);
  // runner, the door, sidelights with moon in them
  Q(flat(.003, -.42, .42, ZN, ZE - .25), '#3D6AA0'); Q(flat(.004, -.34, .34, ZN, ZE - .25), '#8E3B38'); Q(flat(.005, -.26, .26, ZN, ZE - .25), '#CDB98A');
  for (let z = ZN; z < ZE; z += .6) Q(flat(.006, -.26, .26, z, z + .22), '#8E3B38', { ink: 0 });
  Q(wallZ(ZE, -W, W, 0, H), lg(0, 340, 0, 620, '#AAB6D0', '#8E9CBE'));
  Q(wallZ(ZE, -.5, .5, 0, 2.15), '#E3E8F2'); Q(wallZ(ZE, -.44, .44, 0, 2.1), lg(0, 340, 0, 620, '#B8423C', '#94302E'));
  for (const [a, b] of [[.15, .85], [1.05, 1.95]]) for (const k of [-1, 1]) Q(wallZ(ZE, k > 0 ? .04 : -.38, k > 0 ? .38 : -.04, a, b), 'rgba(50,10,14,.18)');
  { const p = pr(-.33, 1.02, ZE), q = pr(-.33, 1.2, ZE); E(ell(p[0], p[1], 3.4, 3.4), YEL); S(box(q[0] - 3, q[1] - 3, 6, 7, 1), '#D9B04A', { ink: 0 }); }
  for (const k of [-1, 1]) { Q(wallZ(ZE, k * .58, k * .84, .3, 2.1), '#E3E8F2'); Q(wallZ(ZE, k * .61, k * .81, .34, 2.06), lg(0, 340, 0, 620, '#2C4F9A', '#6F9BDD')); }
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  for (const k of [-1, 1]) { ctx.fillStyle = lg(0, 620, 0, 1000, 'rgba(150,185,255,.34)', 'rgba(150,185,255,.02)'); ctx.fill(poly([pr(k * .61, 0, ZE), pr(k * .81, 0, ZE), pr(k * 1.02, 0, 2), pr(k * .5, 0, 2)])); }
  ctx.restore();
  { const a = pr(-.61, 2.06, ZE); glow(a[0] + 15, a[1] + 60, 90, 'rgba(120,160,255,.5)'); const b = pr(.71, 1.2, ZE); glow(b[0], b[1], 90, 'rgba(120,160,255,.5)'); }
  soft(poly([pr(-W, 0, ZE), pr(W, 0, ZE), pr(W, 0, ZE - 1), pr(-W, 0, ZE - 1)]), 'rgba(16,14,34,.28)', 8);
  if (st.keyLight) glow(...pr(W - .16, 1.1, 1.4), 150, 'rgba(255,214,120,.25)');
  // who is in the hall
  if (st.dog) { const s = 1000 / (st.dogZ + 2.4); dogBack(960, pr(0, 0, st.dogZ)[1], s * .0046, { earA: st.earA }); }
  if (st.you) { const s = 1000 / (st.youZ + 2.4); personBack(pr(-.66, 0, st.youZ)[0], pr(0, 0, st.youZ)[1], s * .0052, st.ph || 0); }
  if (st.fg) { // near door frame, out of focus: depth in the frame
    soft('M-40-40L190-40L250 1120L-40 1120Z', 'rgba(14,16,30,.92)', 12);
  }
  dust(t);
}

/* ---------- the house in section: one long tracking shot ---------- */
const CUT_FLOOR = 770, ROOMS = [['BEDROOM', 240, 1040, '#AEBBD6'], ['HALLWAY', 1040, 1560, '#BCC7DD'], ['LAUNDRY', 1560, 2240, '#B9D0D2'], ['BACK BEDROOM', 2240, 2960, '#C9BEDA'], ['BATHROOM', 2960, 3480, '#BFD6E0']];
function cutaway(t, st) {
  fillAll('#0A1A40');
  ctx.fillStyle = lg(0, -300, 0, 340, '#081435', '#1F3F8E'); ctx.fillRect(-500, -600, 5000, 1000);
  const q = mulberry(19); for (let i = 0; i < 130; i++) { const x = q() * 4300 - 300, y = q() * 300 - 260; ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fillRect(x, y, 2, 2); }
  // earth and foundation
  ctx.fillStyle = lg(0, CUT_FLOOR, 0, 1200, '#4A3B36', '#221A1C'); ctx.fillRect(-500, CUT_FLOOR, 5000, 800);
  const g = mulberry(23); for (let i = 0; i < 300; i++) { ctx.fillStyle = `rgba(20,14,14,${.2 + g() * .3})`; ctx.fillRect(g() * 4400 - 400, CUT_FLOOR + 40 + g() * 300, 4 + g() * 16, 2); }
  S(box(200, CUT_FLOOR + 6, 3320, 56), lg(0, CUT_FLOOR, 0, CUT_FLOOR + 60, '#8A8F9E', '#676C7C'), { ink: EL });
  for (let x = 220; x < 3500; x += 80) E(`M${x} ${CUT_FLOOR + 6}l0 56`, 0);
  // roof with rafters and insulation
  S('M120 320L1860 40L3600 320Z', lg(0, 40, 0, 320, '#4C5573', '#39415E'), { ink: EL });
  for (let x = 240; x < 3520; x += 110) { const yy = 320 - (x < 1860 ? (x - 120) : (3600 - x)) * .161; E(`M${x} 320L${x} ${yy}`, 0, { ink: 'rgba(200,170,130,.4)' }); }
  S(box(200, 304, 3320, 20), '#D9C49A', { ink: EL });
  for (let x = 200; x < 3520; x += 22) E(`M${x} 304q11 10 22 0`, 0, { ink: 'rgba(120,90,50,.5)' });
  // rooms
  for (const [n, a, b, c] of ROOMS) {
    S(box(a, 324, b - a, CUT_FLOOR - 324), lg(0, 324, 0, CUT_FLOOR, c, '#8F9DBB'), { ink: 0 });
    soft(box(a, 324, b - a, 40), 'rgba(16,18,44,.2)', 12); soft(box(a, CUT_FLOOR - 40, b - a, 40), 'rgba(16,18,44,.24)', 12);
    S(box(a, CUT_FLOOR - 26, b - a, 26), '#E3E8F2', { ink: EL });
    textC(n, (a + b) / 2, 360, `700 16px ${FONT}`, 'rgba(30,34,54,.62)', 5);
  }
  // bedroom: bed, nightstand, window
  S(box(320, 420, 170, 190, 2), '#E3E8F2', { ink: EL }); S(box(332, 432, 146, 166), lg(0, 432, 0, 600, '#102B6E', '#4A7BC8'), { ink: EL }); S(ell(420, 480, 20, 20), YEL, { ink: 0 });
  for (let y = 432; y < 510; y += 12) E(box(332, y, 146, 7), '#D7DEEA');
  E(box(560, 600, 26, 170), '#7A4E30'); E(box(560, 690, 400, 44, 8), '#E9E6DC'); E(box(586, 660, 300, 40, 10), '#2F5892'); E(box(856, 662, 96, 34, 14), '#FBF9F3'); E(box(590, 734, 370, 18), '#8A5A36'); E(box(960, 730, 60, 40), '#8A5A36');
  // hallway: side table, photos, the door you do not take
  E(box(1090, 680, 170, 90), '#8A5A36'); E(box(1120, 650, 40, 30, 4), '#D9A441');
  for (const [x, c] of [[1120, '#7FB3C8'], [1210, '#C4564A'], [1300, '#3F7E8E']]) { E(box(x, 470, 62, 80), '#3A3F55'); E(box(x + 8, 478, 46, 64), c); }
  E(box(1400, 470, 120, 300), '#E3E8F2'); E(box(1410, 480, 100, 290), lg(0, 480, 0, 770, '#B8423C', '#94302E')); E(ell(1426, 626, 6, 6), YEL);
  textC('FRONT DOOR', 1460, 454, `800 15px ${FONT}`, RED, 2);
  // laundry: washer, dryer, shelf of bottles
  for (const [x, c] of [[1720, '#E9ECF3'], [1880, '#DDE2EC']]) { E(box(x, 610, 150, 160, 6), c); E(ell(x + 75, 696, 50, 50), '#3A4A6E'); E(ell(x + 75, 696, 40, 40), '#7F93B8'); E(box(x + 10, 620, 80, 12, 3), '#AAB3C8'); }
  E(box(1700, 500, 360, 10), '#8A5A36'); for (let i = 0; i < 12; i++) { const c = BK[i % 8]; E(box(1712 + i * 28, 452 + (i % 3) * 6, 22, 48 - (i % 3) * 6, 5), c); }
  // back bedroom: desk, chair, boxes
  E(box(2340, 640, 260, 18), '#8A5A36'); E(box(2352, 658, 14, 112), '#73492C'); E(box(2574, 658, 14, 112), '#73492C'); E(box(2400, 590, 90, 50, 3), '#2A2C38'); E(box(2660, 650, 110, 120, 2), '#B9A175'); E(box(2680, 570, 86, 80, 2), '#C8B285'); E('M2680 610l86 0M2720 650l0 120', 0);
  // bath: tub, sink, mirror
  E('M3040 680L3360 680L3340 770L3060 770Z', '#EDF0F6'); E(box(3020, 668, 360, 14, 6), '#FAFBFD'); E(box(3100, 450, 110, 130, 50), '#BCD3E6'); E(box(3290, 480, 12, 200), '#C8CDDA');
  // internal walls, section-cut in solid
  for (const x of [240, 1040, 1560, 2240, 2960, 3480]) S(box(x - 11, 324, 22, CUT_FLOOR - 324), '#2E3346', { ink: 0 });
  for (const [x, w] of [[1040, 1], [1560, 1], [2240, 1], [2960, 1]]) S(box(x - 11, 520, 22, CUT_FLOOR - 520), '#98A6C2', { ink: 0 });
  S(box(200, CUT_FLOOR - 4, 3320, 10), '#6E5546', { ink: 0 });
  // floorboards: white are quiet, red creak
  const br = mulberry(31), bw = 46;
  for (let x = 250, i = 0; x < 3470; x += bw, i++) {
    const creak = br() < .42; const on = st.boards ?? 1;
    S(box(x, CUT_FLOOR - 4, bw - 3, 7), creak ? `rgba(225,37,27,${on})` : `rgba(242,242,242,${.25 + .75 * on})`, { ink: 0 });
    st._b = st._b || []; st._b[i] = creak;
  }
  // the safe path, drawn behind the dog
  ctx.save(); ctx.setLineDash([3, 18]); ctx.lineCap = 'round'; S(`M${st.youX} ${CUT_FLOOR - 16}L${st.dogX} ${CUT_FLOOR - 16}`, 0, { ink: W, lw: 5 }); ctx.restore();
  dogStand(st.dogX, CUT_FLOOR - 4, .62, st.ph, { still: st.stop, a: .06 });
  personSide(st.youX, CUT_FLOOR - 4, .62, st.ph * .9, YOU, { still: st.stop, tip: 1, hand: st.fist ? [40, -200] : undefined });
  youTag(st.youX + 8, CUT_FLOOR - 310, t);
}
function youTag(x, y, t) {
  const b = 5 * Math.sin(t * 3);
  ctx.save(); ctx.strokeStyle = YEL; ctx.fillStyle = YEL; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  S(`M${x} ${y + b - 26}L${x} ${y + b}M${x - 10} ${y + b - 10}L${x} ${y + b}L${x + 10} ${y + b - 10}`, 0, { ink: YEL, lw: 5 });
  S(box(x - 40, y + b - 62, 84, 34, 6), 'rgba(10,12,24,.82)', { ink: 0 });
  textC('YOU', x + 2, y + b - 36, `800 26px ${FONT}`, YEL, 3); ctx.restore();
}

/* ---------- close-ups ---------- */
function switchClose(t, st) {
  ctx.fillStyle = lg(0, 0, 1920, 1080, '#7F92BA', '#5A6C94'); ctx.fillRect(-300, -300, 2600, 1700);
  strokes(4, 60, 0, 0, 1920, 1080, 1.57, 200, 'rgba(255,255,255,.012)', 3);
  soft('M-200 700L2200 620L2200 1300L-200 1300Z', 'rgba(16,18,44,.25)', 40);
  S(box(-300, 806, 2600, 26), '#E8ECF4', { ink: EL }); S(box(-300, 832, 2600, 500), lg(0, 832, 0, 1100, '#BCC7DC', '#9CA9C4'), { ink: EL });
  soft(box(796, 276, 340, 500, 26), 'rgba(10,12,30,.55)', 22);
  S(box(780, 250, 340, 500, 22), lg(780, 250, 1120, 750, '#F8F9FC', '#C9D0DE'), { ink: INK, lw: 7 });
  for (const y of [282, 716]) { S(ell(950, y, 13, 13), '#AEB4C4', { ink: INK, lw: 4 }); S(`M938 ${y}L962 ${y}`, 0, { ink: INK, lw: 3 }); }
  S(box(890, 390, 120, 220, 8), '#BEC5D4', { ink: INK, lw: 5 });
  S(st.on ? 'M902 400L998 400L986 500L914 500Z' : 'M914 500L986 500L998 600L902 600Z', lg(0, 400, 0, 600, '#FBFCFE', '#D0D6E2'), { ink: INK, lw: 5 });
  // a finger arriving, then stopped
  const p = st.reach ?? 0;
  if (p > 0) { const x = lerp(1960, 1090, p); limb(x + 420, 690, x + 120, 590, 86, 64, '#7BA2C0', 7); limb(x + 120, 590, x, 540, 40, 28, lg(x, 0, x + 130, 0, '#F6D2B2', '#E4B38E'), 7); S(`M${x + 54} 534q10 20 2 44M${x + 90} 544q10 20 2 44`, 0, { ink: 'rgba(140,76,64,.55)', lw: 3 }); S(box(x - 26, 518, 34, 40, 13), '#F7DED0', { ink: 'rgba(120,70,60,.6)', lw: 2.4 }); }
  if (st.x > 0) redX(950, 500, 330, st.x);
}
function redX(x, y, r, p) {
  ctx.save(); ctx.lineCap = 'butt';
  for (const [a, b, c, d] of [[-1, -1, 1, 1], [1, -1, -1, 1]]) {
    const q = clampv(p * 2 - (a < 0 ? 0 : 1), 0, 1), ex = x + lerp(a, c, q) * r, ey = y + lerp(b, d, q) * r;
    if (q <= 0) continue;
    ctx.strokeStyle = '#7E0F0B'; ctx.lineWidth = r * .2; ctx.beginPath(); ctx.moveTo(x + a * r, y + b * r); ctx.lineTo(ex, ey); ctx.stroke();
    ctx.strokeStyle = RED; ctx.lineWidth = r * .15; ctx.beginPath(); ctx.moveTo(x + a * r, y + b * r); ctx.lineTo(ex, ey); ctx.stroke();
  }
  ctx.restore();
}
function hookClose(t, st) {
  ctx.fillStyle = lg(0, 0, 0, 1080, '#92A3C6', '#7486AC'); ctx.fillRect(-300, -300, 2600, 1700);
  soft(box(380, 330, 1200, 230, 14), 'rgba(10,12,30,.42)', 24);
  S(box(360, 300, 1200, 220, 14), lg(0, 300, 0, 520, '#A06C44', '#7A4E30'), { ink: INK, lw: 7 });
  strokes(6, 40, 380, 310, 1540, 510, .02, 180, 'rgba(50,28,16,.3)', 2);
  textC('KEYS', 960, 390, `800 48px ${FONT}`, '#F0E6CF', 14);
  for (const x of [560, 760, 960, 1160, 1360]) { S(`M${x} 440L${x} 560Q${x} 620 ${x + 44} 596`, 0, { ink: INK, lw: 30 }); S(`M${x} 440L${x} 560Q${x} 620 ${x + 44} 596`, 0, { ink: '#D6DCE8', lw: 19 }); S(`M${x - 5} 450L${x - 5} 560`, 0, { ink: '#FFFFFF', lw: 4 }); S(ell(x, 440, 18, 18), lg(x - 16, 424, x + 16, 456, '#F2F4F8', '#9098AA'), { ink: INK, lw: 5 }); }
  const p = st.p ?? 0;
  if (p > 0) { const y = lerp(1320, 720, eo(p)); keysArt(980, y, 4.2, 1.2 + .1 * Math.sin(t * 2)); }
  if (st.x > 0) redX(980, 600, 300, st.x);
}
function keysOnBed(t, st) {
  S(box(-300, -300, 2600, 1700), lg(0, 0, 0, 1080, '#3E6FB2', '#254878'), { ink: 0 });
  strokes(8, 26, -100, -100, 2000, 1180, .9, 700, 'rgba(14,26,56,.26)', 6); strokes(9, 26, -100, -100, 2000, 1180, .9, 700, 'rgba(170,200,245,.13)', 4);
  ctx.save(); ctx.setLineDash([16, 12]); for (let y = 90; y < 1100; y += 240) S(`M-200 ${y}Q960 ${y - 80} 2200 ${y + 20}`, 0, { ink: 'rgba(225,232,246,.34)', lw: 4 }); ctx.restore();
  soft(ell(960, 650, 300, 56), 'rgba(10,14,40,.5)', 20);
  keysArt(910, 560, st.s ?? 5, st.r ?? -.15);
}
function keysHand(t, st) {
  S(box(-300, -300, 2600, 1700), rg(960, 440, 1150, '#34456F', '#11182F'), { ink: 0 });
  strokes(12, 16, -100, 700, 2000, 1180, .2, 500, 'rgba(120,150,210,.1)', 7);
  bigHand(960, 560, 1.9, st.c, { keys: () => { const q = 1 - .3 * st.c; keysArt(-34, 22, 1.3 * q, -.5 + st.c * .3); } });
}
function bars(x, y, w, h, level, red, t) {
  const n = 41, bw = w / n;
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1) * 2 - 1, env = Math.exp(-u * u * 3), v = .5 + .5 * Math.sin(i * 1.7 + t * 19) * Math.sin(i * .53 + t * 7), hh = Math.max(4, env * level * h * (.35 + .65 * v));
    S(box(x + i * bw + 2, y - hh / 2, bw - 5, hh, 3), red ? RED : '#F2F2F2', { ink: 0 });
  }
}
function earsClose(t, st) {
  S(box(-300, -300, 2600, 1700), lg(0, 0, 0, 1080, '#5D6F99', '#35426A'), { ink: 0 });
  // window glow behind, soft
  soft(box(1160, 160, 460, 560), 'rgba(90,130,220,.35)', 34);
  ctx.save(); ctx.translate(980, 660); ctx.scale(3.5, 3.5); dogHeadArt(4.4 / 3.5, st.earA ?? 0, false, true); ctx.restore();
  ctx.save(); ctx.translate(660, 1040); ctx.scale(3.4, 3.4); ctx.restore();
}
function blinds(t, st) {
  const p = st.p ?? 1;
  fillAll('#141B33');
  // the wall the light lands on
  S(box(-300, -300, 2600, 1700), lg(0, 0, 1920, 0, '#2E3B60', '#1A2240'), { ink: 0 });
  S(box(250, 110, 900, 800, 3), '#D7DEEA', { ink: INK, lw: 4 });
  const pane = box(280, 140, 840, 740);
  S(pane, '#091233', { ink: 0 });
  within(pane, () => {
    ctx.fillStyle = rg(st.sx ?? 760, 760, 740, `rgba(255,250,235,${p})`, `rgba(210,225,255,${.65 * p})`, 'rgba(90,130,220,0)'); ctx.fillRect(280, 140, 840, 740);
    for (let y = 150; y < 880; y += 46) { S(box(270, y, 860, 33, 2), lg(0, y, 0, y + 33, '#F4F6FA', '#BAC3D6'), { ink: 'rgba(20,24,44,.6)', lw: 1.3 }); }
    for (const x of [430, 960]) S(box(x, 140, 6, 740), '#E8ECF4', { ink: 0 });
  });
  S(box(230, 900, 940, 22, 3), '#E3E8F2', { ink: INK, lw: 3 });
  S('M1100 180L1100 620', 0, { ink: '#E3E8F2', lw: 4 }); S(ell(1100, 628, 9, 14), '#E3E8F2', { ink: INK, lw: 2 });
  // bars of light rake across the room
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  const r = st.sweep ?? 0;
  for (let i = 0; i < 16; i++) {
    const y = 160 + i * 46, ax = 1120, bx = 2200, y1 = y + 60 + (i - 8) * 80 + r * 240;
    ctx.fillStyle = lg(ax, 0, bx, 0, `rgba(255,248,226,${.42 * p})`, `rgba(255,248,226,${.05 * p})`);
    ctx.beginPath(); ctx.moveTo(ax, y); ctx.lineTo(ax, y + 13); ctx.lineTo(bx, y1 + 56); ctx.lineTo(bx, y1); ctx.fill();
  }
  ctx.restore();
  glow(st.sx ?? 760, 640, 640, `rgba(235,240,255,${.5 * p})`);
  dust(t + 3);
}
function winEyes(t, st) {
  nightBand(-300, -150, 2520, 760);
  ctx.fillStyle = '#26324F'; ctx.fillRect(-400, 560, 2800, 1100);
  ctx.fillStyle = '#1D3A5A'; ctx.fillRect(-400, 720, 2800, 900);
  for (let x = -100; x < 2200; x += 200) { ctx.fillStyle = 'rgba(232,212,120,.7)'; ctx.fillRect(x, 640, 100, 6); }
  lamp(330, 170, 390, 1.3);
  E('M-200 800L-200 520L320 500L640 520L640 800Z', '#203058', { ink: 0 }); E('M1000 800L1000 540L1560 520L2200 560L2200 800Z', '#223460', { ink: 0 });
  E(box(240, 450, 14, 120), '#6E4F3C'); E('M196 380Q196 352 226 352L286 352Q308 352 308 380L308 452L196 452Z', '#3E4A6A'); E(box(1640, 490, 56, 76, 3), '#2F5D94');
  S('M-200 150Q700 240 2200 120', 0, { ink: 'rgba(6,10,30,.85)', lw: 1.6 });
  // the hedge across the street, and what is in it
  for (let i = 0; i < 22; i++) { const x = 560 + i * 44 + (i % 2) * 10, y = 548 - (i % 3) * 10; E(ell(x, y, 58, 54), lg(0, y - 50, 0, y + 50, '#16304A', '#0C1C30'), { ink: 'rgba(4,8,20,.7)' }); }
  const bl = Math.floor(t * .8 + .3) % 4 === 0 && (t * .8 % 1) < .1, x0 = st.ex ?? 980;
  if ((st.eyes ?? 1) > 0 && !bl) for (const k of [-1, 1]) { glow(x0 + k * 34, 520, 70, `rgba(255,210,63,${.7 * st.eyes})`); S(ell(x0 + k * 34, 520, 15, 10, k * .2), `rgba(255,210,63,${st.eyes})`, { ink: 0 }); S(ell(x0 + k * 34, 520, 3.4, 8), '#1A1208', { ink: 0 }); }
  // sightline to the window you are in
  if (st.line > 0) { ctx.save(); ctx.setLineDash([12, 12]); S(`M${x0} 536L${lerp(x0, 960, st.line)} ${lerp(536, 1100, st.line)}`, 0, { ink: RED, lw: 4 }); ctx.restore(); }
  // window frame you are behind
  const fr = new Path2D(); fr.rect(-400, -400, 2800, 1900); fr.rect(120, 70, 1680, 810); ctx.fillStyle = lg(0, 0, 0, 1080, '#3A4768', '#2A3556'); ctx.fill(fr, 'evenodd');
  S(box(120, 70, 1680, 810), 0, { ink: '#D7DEEA', lw: 18 }); S(box(1430, 70, 10, 810), '#D7DEEA', { ink: 0 });
  S(box(70, 878, 1780, 26, 3), '#E3E8F2', { ink: INK, lw: 3 });
}

/* ---------- outside: the house and the car ---------- */
function carLights(cx, cy, s, l) {
  if (l <= 0) return;
  l = Math.min(l, 1.25);
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  for (const k of [-1, 1]) {
    const x = cx + k * 238 * s, y = cy + 46 * s;
    ctx.fillStyle = lg(x, y, x, y + 520, `rgba(255,248,226,${.34 * l})`, 'rgba(255,248,226,0)'); ctx.beginPath(); ctx.moveTo(x - 66 * s, y); ctx.lineTo(x + 66 * s, y); ctx.lineTo(x + 380 * s + k * 240 * s, y + 560); ctx.lineTo(x - 300 * s + k * 240 * s, y + 560); ctx.fill();
    ctx.fillStyle = rg(x, y, 300 * s, `rgba(255,250,235,${.9 * l})`, `rgba(225,232,255,${.26 * l})`, 'rgba(0,0,0,0)'); ctx.fillRect(x - 320 * s, y - 320 * s, 640 * s, 640 * s);
    ctx.fillStyle = `rgba(255,255,255,${Math.min(1, l)})`; ctx.beginPath(); ctx.ellipse(x, y, 74 * s, 30 * s, 0, 0, 7); ctx.fill();
  }
  // anamorphic streak across the lamps
  ctx.fillStyle = lg(cx - 1200 * s, 0, cx + 1200 * s, 0, 'rgba(160,190,255,0)', `rgba(205,222,255,${.55 * l})`, 'rgba(160,190,255,0)'); ctx.fillRect(cx - 1200 * s, cy + 40 * s, 2400 * s, 11 * s);
  ctx.restore();
}
function drive(t, st = {}) {
  house(st.day);
  if (st.sun) { S(ell(300, 180, 74, 74), 0, { ink: '#FFFFFF', lw: 7 }); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; S(`M${300 + Math.cos(a) * 92} ${180 + Math.sin(a) * 92}L${300 + Math.cos(a) * 120} ${180 + Math.sin(a) * 120}`, 0, { ink: '#FFFFFF', lw: 6 }); } }
  if (st.nocar) return;
  car(1480, 760, .86);
  if (st.seat > 0) { // the shape in the driver's seat
    ctx.save(); ctx.globalAlpha = st.seat; S(ell(1400, 660, 34, 40), '#07080E', { ink: 0 }); S('M1350 722C1356 690 1444 690 1450 722L1456 740L1344 740Z', '#07080E', { ink: 0 }); ctx.restore();
  }
  carLights(1480, 760, .86, st.lights ?? 0);
}
function carClose(t, st) {
  // windshield close: the seat behind the glass
  house(false);
  car(1480, 760, .86);
  if (st.seat > 0) { ctx.save(); ctx.globalAlpha = st.seat; S(ell(1400, 660, 34, 40), '#07080E', { ink: 0 }); S('M1350 722C1356 690 1444 690 1450 722L1456 740L1344 740Z', '#07080E', { ink: 0 }); ctx.restore(); }
  carLights(1480, 760, .86, st.lights ?? 0);
}

/* ---------- the phone ---------- */
function phoneFrame(cx, cy, s, screen) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  soft(box(-226, -436, 480, 900, 60), 'rgba(0,0,0,.5)', 26);
  // fingers behind the phone edge
  for (let i = 0; i < 4; i++) { const y = -40 + i * 86; limb(-250, y + 40, -216, y, 38, 34, lg(-280, 0, -200, 0, '#E0AE88', '#F2CCAA'), 6); }
  const body = box(-218, -440, 436, 880, 62);
  S(body, lg(-218, 0, 218, 0, '#E9ECF3', '#B9C0CF'), { ink: INK, lw: 7 });
  const scr = box(-204, -426, 408, 852, 50);
  S(scr, '#05060C', { ink: 0 });
  within(scr, () => screen());
  S(box(-60, -414, 120, 30, 15), '#05060C', { ink: 0 }); S(ell(36, -399, 7, 7), '#1A2038', { ink: 0 });
  soft('M-204-426L40-426L-204 200Z', 'rgba(255,255,255,.05)', 3);
  // thumb
  limb(310, 320, 215, 150, 66, 46, lg(190, 0, 330, 0, '#E4B38E', '#F6D2B2'), 7); S(box(180, 110, 62, 74, 24), '#F7DED0', { ink: 'rgba(120,70,60,.6)', lw: 2.6 });
  ctx.restore();
}
function bell(x, y, s, c) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); S('M0-14C-9-14-11-6-11 0C-11 6-14 8-15 11L15 11C14 8 11 6 11 0C11-6 9-14 0-14Z', c, { ink: 0 }); S(ell(0, 14, 4, 3), c, { ink: 0 }); ctx.restore(); }
function note(y, a, title, body, p) {
  if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.translate(0, (1 - eo(p)) * -60);
  S(box(-188, y, 376, 112, 24), 'rgba(238,241,247,.96)', { ink: 0 });
  S(box(-172, y + 18, 56, 56, 14), RED, { ink: 0 }); bell(-144, y + 46, 1.2, '#fff');
  textC(title, -104, y + 40, `800 19px ${FONT}`, '#14141C', 0, 'left');
  textC(a, 170, y + 40, `600 15px ${FONT}`, '#6A7080', 0, 'right');
  textC(body, -104, y + 72, `600 18px ${FONT}`, '#2A2A38', 0, 'left');
  ctx.restore();
}
function lockScreen(t, st) {
  ctx.fillStyle = lg(0, -430, 0, 430, '#0F1E4C', '#050A1E'); ctx.fillRect(-204, -426, 408, 852);
  soft(ell(70, 260, 150, 110), 'rgba(60,90,190,.5)', 40);
  textC(st.clock || '3:11', 0, -250, `700 96px ${FONT}`, '#F2F4FA', 0); textC('Wednesday', 0, -330, `600 21px ${FONT}`, 'rgba(242,244,250,.8)', 1);
  note(-190, 'now', 'Front Door', 'Motion detected at Front Door', st.n1 ?? 0);
  note(-66, 'now', 'Front Door', 'Someone is at your door', st.n2 ?? 0);
  if (st.thumb > 0) {
    ctx.save(); ctx.globalAlpha = st.thumb; S(box(-172, 62, 344, 200, 14), '#06080E', { ink: 'rgba(240,240,250,.3)', lw: 1.5 }); S(ell(0, 162, 26, 26), 'rgba(255,255,255,.14)', { ink: 0 }); S('M-8 148L14 162L-8 176Z', 'rgba(255,255,255,.7)', { ink: 0 }); textC('LIVE', -152, 92, `800 15px ${FONT}`, RED, 2, 'left'); ctx.restore();
  }
  if (st.tap > 0) { S(ell(0, 162, 60 * st.tap, 60 * st.tap), `rgba(255,255,255,${.4 * (1 - st.tap)})`, { ink: 0 }); }
  S(box(-60, 398, 120, 6, 3), 'rgba(255,255,255,.7)', { ink: 0 });
}
function phoneScene(t, st) {
  S(box(-300, -300, 2600, 1700), rg(960, 560, 1100, '#2B3A63', '#0B1022'), { ink: 0 });
  strokes(12, 12, -100, 700, 2000, 1180, .2, 500, 'rgba(120,150,210,.08)', 7);
  glow(960, 540, 620, `rgba(120,150,235,${.34})`);
  phoneFrame(960, 560, st.s ?? 1.02, () => {
    if (st.video) {
      ctx.save(); ctx.translate(-204, -426); ctx.scale(.4254, .79); ctx.translate(0, 0); doorcam(t, { you: 1, dimOnly: 0 }); ctx.restore();
      cctvBits(t, -204, -426, 408, 852, .5);
    } else lockScreen(t, st);
  });
}
function cctvBits(t, x, y, w, h, s) {
  ctx.fillStyle = 'rgba(8,16,14,.16)'; for (let i = y + (Math.round(t * 30) % 4); i < y + h; i += 4) ctx.fillRect(x, i, w, 1.6);
  ctx.fillStyle = 'rgba(57,255,136,.08)'; ctx.fillRect(x, y, w, h);
}

/* ---------- laundry room ---------- */
function laundry(t, st) {
  persp(960, 440, 1000, 2.4, 1.1);
  const W = 1.6, H = 2.4, ZB = 3.2, ZN = -1.4;
  Q([[-W, H, ZN], [W, H, ZN], [W, H, ZB], [-W, H, ZB]], lg(0, 0, 0, 300, '#83A0AA', '#A4BCC2'));
  Q([[-W, 0, ZN], [-W, 0, ZB], [-W, H, ZB], [-W, H, ZN]], lg(-300, 0, 760, 0, '#8CA8B4', '#AECCD2'));
  Q([[W, 0, ZN], [W, 0, ZB], [W, H, ZB], [W, H, ZN]], lg(1160, 0, 2200, 0, '#C2D8DC', '#9FBAC2'));
  Q(wallZ(ZB, -W, W, 0, H), lg(0, 240, 0, 640, '#BFD3D8', '#A9C4CB'));
  Q([[-W, 0, ZN], [W, 0, ZN], [W, 0, ZB], [-W, 0, ZB]], '#C6C9CF');
  for (let x = -W; x <= W + .01; x += .4) Ln([x, 0, ZN], [x, 0, ZB], 'rgba(40,46,70,.28)', 1.2);
  for (let z = ZN; z <= ZB; z += .4) Ln([-W, 0, z], [W, 0, z], 'rgba(40,46,70,.28)', 1.2);
  { const r = mulberry(5); for (let x = -W; x < W; x += .4) for (let z = ZN; z < ZB; z += .4) if (r() < .5) Q(flat(.001, x, x + .4, z, z + .4), '#B2B7C0', { ink: 0 }); }
  for (let y = .14; y < H; y += .24) Ln([-W, y, ZB], [W, y, ZB], 'rgba(255,255,255,.2)', 1);
  Q(wallZ(ZB, -W, W, 0, .1), '#E3E8F2');
  soft(poly([pr(-W, 0, ZB), pr(W, 0, ZB), pr(W, 0, ZB - .6), pr(-W, 0, ZB - .6)]), 'rgba(16,14,34,.24)', 9);
  // shelf of detergents: the colour of the room
  Q(wallZ(ZB - .2, -1.45, 1.45, 1.52, 1.56), '#8A5A36'); Q(flat(1.56, -1.45, 1.45, ZB - .2, ZB), '#A06C44');
  const r = mulberry(29);
  for (let x = -1.4; x < 1.36;) { const w = .1 + r() * .1, h = .18 + r() * .22, c = BK[Math.floor(r() * BK.length)]; Q(wallZ(ZB - .12, x, x + w, 1.56, 1.56 + h), c, { ink: 'rgba(20,20,35,.45)', lw: 1 }); Q(wallZ(ZB - .12, x + .015, x + w - .015, 1.6, 1.6 + h * .5), '#F2EFE3', { ink: 0 }); Q(wallZ(ZB - .12, x + w * .3, x + w * .7, 1.56 + h, 1.6 + h), '#E8E4DA', { lw: .8 }); x += w + .02; }
  // rod with hanging shirts
  Ln([-1.45, 2.02, ZB - .3], [1.45, 2.02, ZB - .3], '#8A8FA2', 3);
  for (const [x, c] of [[-1.1, '#7BA2C0'], [-.74, '#D9A441'], [.9, '#C4564A']]) { const a = pr(x, 2.02, ZB - .3), s = 1000 / (ZB + 2.1); E(`M${a[0]} ${a[1]}L${a[0] - .24 * s} ${a[1] + .1 * s}L${a[0] - .2 * s} ${a[1] + .62 * s}L${a[0] + .2 * s} ${a[1] + .62 * s}L${a[0] + .24 * s} ${a[1] + .1 * s}Z`, c); }
  // washer and dryer
  for (const [x, c] of [[-.8, '#E9ECF3'], [.02, '#DDE2EC']]) {
    box3(x, x + .78, .06, 1, ZB - .75, ZB - .05, { front: lg(0, 400, 0, 720, c, '#BCC3D2'), side: '#AEB6C8', top: '#F2F4F8' });
    const a = pr(x + .39, .52, ZB - .75), s = 1000 / (ZB - .75 + 2.4);
    S(ell(a[0], a[1], .29 * s, .29 * s), '#D0D6E2', { ink: EL }); S(ell(a[0], a[1], .23 * s, .23 * s), lg(0, a[1] - 50, 0, a[1] + 50, '#26324F', '#6078A8'), { ink: EL });
    S(ell(a[0] - 12, a[1] - 16, 20, 9, -.5), 'rgba(255,255,255,.35)', { ink: 0 });
    Q(wallZ(ZB - .75, x + .06, x + .72, .84, .96), '#BEC5D4'); for (let k = 0; k < 3; k++) { const p = pr(x + .16 + k * .1, .9, ZB - .75); E(ell(p[0], p[1], 3.6, 3.6), '#5A6078'); }
    const q = pr(x + .6, .9, ZB - .75); S(box(q[0] - 16, q[1] - 7, 32, 14, 2), '#16243E', { ink: EL });
  }
  // the gap under the dryer
  Q(wallZ(ZB - .75, .02, .8, 0, .06), '#05060C');
  // basket, window with moon
  box3(-1.5, -1.0, 0, .5, 1.3, 1.8, { front: lg(0, 560, 0, 800, '#EDF0F6', '#C9D0DE'), side: '#BDC5D6', top: '#D7DEEA' });
  for (let y = .06; y < .48; y += .07) Ln([-1.5, y, 1.3], [-1, y, 1.3], 'rgba(40,46,74,.34)', 1);
  { const p = pr(-1.25, .54, 1.5); E(ell(p[0], p[1], 90, 24, -.04), '#E9E6DC'); E(ell(p[0] + 20, p[1] - 8, 56, 18), '#5B8FBF'); }
  Q(wallX(W, 1.6, 2.5, 1.2, 2), '#E3E8F2'); Q(wallX(W - .005, 1.66, 2.44, 1.26, 1.94), lg(0, 200, 0, 500, '#1A3A86', '#5B8ACF'));
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgba(165,195,255,.2)'; ctx.fill(poly(flat(.01, -.4, 1.3, .6, 2).map(q => pr(...q)))); ctx.restore();
  if (st.dog) { const s = 1000 / (st.dogZ + 2.4); dogBack(pr(st.dogX ?? .41, 0, st.dogZ)[0], pr(0, 0, st.dogZ)[1], s * .0052, {}); }
  if (st.you) { const s = 1000 / (st.youZ + 2.4); personBack(pr(st.youX ?? -.5, 0, st.youZ)[0], pr(0, 0, st.youZ)[1], s * .0052, 0); }
  if (st.stare > 0) { const a = pr(.41, .2, 1.4), b = pr(.41, .03, ZB - .75); ctx.save(); ctx.setLineDash([3, 16]); ctx.lineCap = 'round'; S(`M${a[0]} ${a[1]}L${lerp(a[0], b[0], st.stare)} ${lerp(a[1], b[1], st.stare)}`, 0, { ink: '#fff', lw: 5 }); ctx.restore(); }
  dust(t + 7);
}
function gapClose(t, st) {
  // floor level: the dark slot, the keys going in
  ctx.fillStyle = lg(0, 0, 0, 500, '#BFC6D4', '#969EB0'); ctx.fillRect(-300, -300, 2600, 900);
  S(box(-300, 120, 2600, 8), 'rgba(40,46,74,.3)', { ink: 0 }); strokes(3, 10, 0, 0, 1920, 480, 0, 300, 'rgba(40,46,74,.05)', 3);
  { const a = [960, -80]; S(ell(a[0], a[1], 420, 420), '#D0D6E2', { ink: EL }); }
  ctx.fillStyle = '#04050A'; ctx.fillRect(-300, 480, 2600, 130);
  soft(box(-300, 470, 2600, 16), 'rgba(0,0,0,.6)', 5);
  for (const x of [190, 1650]) S(`M${x} 480L${x + 60} 480L${x + 46} 620L${x + 14} 620Z`, '#1B1F30', { ink: EL });
  // floor rushing toward camera
  ctx.fillStyle = lg(0, 610, 0, 1200, '#A6ABB6', '#D4D7DE'); ctx.fillRect(-300, 608, 2600, 700);
  const vx = 960, vy = 380;
  for (let x = -6000; x < 8000; x += 500) { S(`M${lerp(x, vx, .52)} 610L${x} 1400`, 0, { ink: 'rgba(40,46,70,.32)', lw: 1.6 }); }
  for (const [y] of [[640], [700], [800], [960], [1200]]) S(`M-300 ${y}L2300 ${y}`, 0, { ink: 'rgba(40,46,70,.32)', lw: 1.6 });
  soft(box(-300, 606, 2600, 22), 'rgba(10,10,20,.5)', 8);
  const p = st.p ?? 0, y = lerp(980, 575, eo(p)), sc = lerp(3.4, 1.05, eo(p));
  if (p < .98) {
    soft(ell(960, y + 30 * sc, 70 * sc, 12 * sc), 'rgba(10,12,30,.4)', 8);
    keysArt(960, y, sc, -.1);
    if (st.hand) { const hy = lerp(1160, 780, eo(p)); bigHandFlat(980, hy, lerp(1.4, .7, eo(p))); }
  }
  if (st.dust) { for (let i = 0; i < 16; i++) { const r = mulberry(i + 3), a = r() * 6.28, d = st.dust * 160 * r(); S(ell(960 + Math.cos(a) * d, 590 + Math.sin(a) * d * .3, 3, 3), `rgba(120,124,140,${.6 * (1 - st.dust)})`, { ink: 0 }); } }
}
function bigHandFlat(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  S(box(-120, 40, 240, 340, 60), lg(-120, 0, 120, 0, '#F2CCAA', '#DDAC86'), { ink: INK, lw: 7 });
  for (const [dx, l] of [[-84, 96], [-28, 118], [28, 112], [84, 86]]) { S(box(dx - 27, 56 - l, 54, l + 40, 25), lg(dx - 27, 0, dx + 27, 0, '#F6D2B2', '#E4B38E'), { ink: INK, lw: 7 }); S(box(dx - 16, 60 - l, 32, 30, 12), '#F7DED0', { ink: 'rgba(120,70,60,.6)', lw: 2 }); S(`M${dx - 17} ${56 - l * .4}q17 6 34 0`, 0, { ink: 'rgba(140,76,64,.5)', lw: 2.6 }); }
  S('M-140 260L140 260L150 420L-150 420Z', lg(-140, 0, 140, 0, '#7BA2C0', '#5A7F9A'), { ink: INK, lw: 7 });
  ctx.restore();
}
function floorRest(t, st) {
  // side-on, floor level, beside the dryer
  ctx.fillStyle = lg(0, 0, 0, 760, '#A9C4CB', '#8EA9B4'); ctx.fillRect(-500, -300, 3000, 1100);
  for (let y = 60; y < 760; y += 90) S(`M-500 ${y}L2500 ${y}`, 0, { ink: 'rgba(255,255,255,.14)', lw: 1 });
  S(box(1420, 110, 620, 640, 8), lg(0, 110, 0, 750, '#E0E4EC', '#AEB6C8'), { ink: EL }); S(ell(1730, 420, 216, 216), '#D0D6E2', { ink: EL }); S(ell(1730, 420, 170, 170), lg(0, 260, 0, 590, '#26324F', '#6078A8'), { ink: EL }); S(box(1420, 750, 620, 16), '#05060C', { ink: 0 });
  S(box(-500, 738, 2100, 26), '#E3E8F2', { ink: EL });
  ctx.fillStyle = lg(0, 760, 0, 1140, '#B9BDC6', '#8F949F'); ctx.fillRect(-500, 760, 3000, 500);
  for (let x = -2000; x < 4000; x += 300) S(`M${lerp(x, 960, .6)} 764L${x} 1300`, 0, { ink: 'rgba(40,46,70,.28)', lw: 1.5 });
  for (const y of [790, 860, 980]) S(`M-500 ${y}L2500 ${y}`, 0, { ink: 'rgba(40,46,70,.28)', lw: 1.5 });
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = lg(0, 0, 1000, 0, 'rgba(165,195,255,.05)', 'rgba(165,195,255,.26)'); ctx.beginPath(); ctx.moveTo(100, 760); ctx.lineTo(1300, 760); ctx.lineTo(1700, 1140); ctx.lineTo(300, 1140); ctx.fill(); ctx.restore();
  dogLie(1140, 860, 1.14, st.dogA ?? .05, { shut: st.shut, earA: st.earA });
  soft(ell(420, 950, 330, 18), 'rgba(16,14,34,.42)', 9);
  personLie(690, 906, 1.12);
  dust(t + 11);
}
function insertProp(t, st) {
  S(box(-300, -300, 2600, 1700), rg(960, 520, 1000, '#46577F', '#11182F'), { ink: 0 });
  if (st.kind === 'drawer') {
    S(box(260, 90, 1400, 330), lg(0, 90, 0, 420, '#A06C44', '#7A4E30'), { ink: INK, lw: 6 }); S(ell(960, 256, 34, 34), YEL, { ink: INK, lw: 5 });
    strokes(6, 40, 280, 110, 1640, 400, .02, 200, 'rgba(50,28,16,.3)', 2);
    S('M210 470L1710 470L1820 950L100 950Z', lg(0, 470, 0, 950, '#3B2A22', '#6A4A36'), { ink: INK, lw: 6 });
    S('M160 950L1760 950L1760 1120L160 1120Z', lg(0, 950, 0, 1120, '#A06C44', '#7A4E30'), { ink: INK, lw: 6 });
    for (const [x, y, c] of [[560, 720, '#7BA2C0'], [840, 760, '#E9E6DC'], [1120, 710, '#C4564A'], [1400, 780, '#4A5668']]) { S(ell(x, y, 130, 86, .1), lg(0, y - 86, 0, y + 86, c, '#333F58'), { ink: INK, lw: 5 }); S(`M${x - 100} ${y}q100 26 200 0`, 0, { ink: 'rgba(20,20,40,.3)', lw: 3 }); }
  } else {
    S('M-300 760L2300 760L2300 1400L-300 1400Z', lg(0, 760, 0, 1200, '#8D7768', '#6A5448'), { ink: 0 });
    for (let x = -1800; x < 3800; x += 300) S(`M${lerp(x, 960, .55)} 760L${x} 1400`, 0, { ink: 'rgba(60,40,35,.3)', lw: 1.6 });
    soft(ell(980, 860, 620, 40), 'rgba(10,8,20,.5)', 16);
    S('M380 840C380 700 420 560 520 520L800 500C820 600 920 660 1080 690C1320 730 1520 760 1540 820C1548 846 1540 862 1500 864L440 864C400 864 382 860 380 840Z', lg(0, 500, 0, 864, '#EDEAE0', '#C9C4B4'), { ink: INK, lw: 7 });
    S('M380 820L1540 820L1540 866L380 866Z', '#F7F4EC', { ink: INK, lw: 5 });
    S('M510 520C560 500 760 490 800 500C800 570 760 640 690 650C600 650 540 590 510 520Z', '#17171F', { ink: INK, lw: 5 });
    for (const [x, y] of [[850, 600], [900, 630], [950, 655], [1000, 672]]) S(`M${x} ${y}l44 -44`, 0, { ink: RED, lw: 6 });
  }
}

/* ---------- morning ---------- */
function dash(t, st) {
  ctx.fillStyle = lg(0, 0, 0, 420, '#DCEAF6', '#F7E6C4'); ctx.fillRect(-300, -300, 2600, 800);
  S('M-300 410L700 300L1400 340L2300 280L2300 520L-300 520Z', '#B8C6AC', { ink: 0 });
  S(box(-300, 480, 2600, 900), lg(0, 470, 0, 1100, '#3A3E4C', '#14151C'), { ink: 0 }); S(box(-300, 462, 2600, 22), '#23252E', { ink: INK, lw: 3 });
  S(box(320, 500, 1280, 470, 60), lg(0, 500, 0, 970, '#17181F', '#0B0C11'), { ink: INK, lw: 6 });
  soft(box(340, 508, 1240, 30, 20), 'rgba(255,255,255,.08)', 8);
  const gauge = (x, y, r, lab, a) => {
    S(ell(x, y, r, r), lg(0, y - r, 0, y + r, '#22242E', '#101118'), { ink: '#4A4E5C', lw: 4 });
    for (let i = 0; i <= 10; i++) { const q = -2.4 + i * .48, r0 = r * (i % 2 ? .86 : .8); S(`M${x + Math.cos(q) * r0} ${y + Math.sin(q) * r0}L${x + Math.cos(q) * r * .92} ${y + Math.sin(q) * r * .92}`, 0, { ink: '#E6E9F0', lw: i % 2 ? 2 : 4 }); }
    S(`M${x} ${y}L${x + Math.cos(a) * r * .74} ${y + Math.sin(a) * r * .74}`, 0, { ink: RED, lw: 6 }); S(ell(x, y, 13, 13), '#3A3E4C', { ink: '#6A7080', lw: 3 });
    textC(lab, x, y + r * .56, `700 17px ${FONT}`, '#AEB4C4', 3);
  };
  gauge(560, 720, 180, 'MPH', -2.4); gauge(1360, 720, 180, 'RPM', -2.4);
  S(box(790, 616, 340, 200, 14), '#0E1A1E', { ink: '#4A4E5C', lw: 3 });
  textC('ODOMETER', 960, 658, `700 18px ${FONT}`, '#7AE4C8', 4);
  const base = 48217, p = st.p ?? 0, v = Math.round(base + 43 * ss(p));
  textC(String(v).padStart(6, '0'), 960, 730, `800 66px ${FONT}`, p >= 1 ? '#FFFFFF' : '#CFFFEE', 4);
  textC('MI', 1110, 790, `700 18px ${FONT}`, '#7AE4C8', 1);
  textC('LAST NIGHT 048217', 960, 782, `600 16px ${FONT}`, 'rgba(122,228,200,.75)', 2);
  if (st.tag > 0) { const k = eo(st.tag); ctx.save(); ctx.translate(960, 480); ctx.scale(lerp(1.3, 1, k), lerp(1.3, 1, k)); ctx.globalAlpha = k; S(box(-180, -62, 360, 110, 8), '#0E0E12', { ink: RED, lw: 7 }); textC('+43 MI', 0, 20, `900 66px ${FONT}`, RED, 2); ctx.restore(); }
  // wheel rim across the foreground
  S('M180 1200C300 780 1620 780 1740 1200L1600 1220C1500 900 420 900 320 1220Z', lg(0, 840, 0, 1200, '#2C2E38', '#0E0F14'), { ink: INK, lw: 7 });
  soft('M360 960C560 830 1360 830 1560 960', 'rgba(255,255,255,.1)', 8);
}
function dayStreet(t, st) {
  ctx.fillStyle = lg(0, 0, 0, 560, '#8EC1EE', '#E9F2F7'); ctx.fillRect(-300, -300, 2600, 900);
  S(ell(1560, 180, 74, 74), 0, { ink: '#FFFFFF', lw: 7 });
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; S(`M${1560 + Math.cos(a) * 92} ${180 + Math.sin(a) * 92}L${1560 + Math.cos(a) * 120} ${180 + Math.sin(a) * 120}`, 0, { ink: '#fff', lw: 6 }); }
  for (const [x, y, s] of [[300, 150, 1], [760, 110, .7], [1180, 220, .8]]) { S(ell(x, y, 120 * s, 34 * s), 'rgba(255,255,255,.85)', { ink: 0 }); S(ell(x - 60 * s, y + 8 * s, 80 * s, 26 * s), 'rgba(255,255,255,.85)', { ink: 0 }); }
  for (const [x, w, c] of [[-60, 460, '#D8C7A8'], [420, 380, '#C4D4C2'], [820, 480, '#E2C9BE'], [1320, 420, '#C8D0E0'], [1760, 400, '#D9CFB6']]) {
    E(`M${x} 560L${x} 420L${x + w / 2} 340L${x + w} 420L${x + w} 560Z`, c); E(`M${x - 18} 424L${x + w / 2} 330L${x + w + 18} 424`, 0, { ink: '#6E5546', lw: 7 });
    E(box(x + 60, 450, 70, 66), '#7FB3C8'); E(box(x + w - 130, 450, 70, 66), '#7FB3C8'); E(box(x + w / 2 - 34, 450, 68, 110), '#8E3B38');
  }
  for (let x = 20; x < 2000; x += 300) { E('M' + x + ' 560L' + x + ' 470', 0, { ink: '#6E4F3C', lw: 8 }); E(ell(x, 450, 56, 62), lg(0, 390, 0, 510, '#6CB48C', '#3F8E68')); }
  ctx.fillStyle = '#C9CCD3'; ctx.fillRect(-300, 560, 2600, 90); ctx.fillStyle = '#6E7484'; ctx.fillRect(-300, 650, 2600, 500);
  for (let x = -200; x < 2200; x += 260) { ctx.fillStyle = '#F2EFD8'; ctx.fillRect(x, 800, 130, 10); }
  ctx.fillStyle = '#E3E5EA'; ctx.fillRect(-300, 640, 2600, 14);
  if (st.bus) {
    const bx = st.bx ?? 1200;
    S(box(bx - 420, 470, 840, 270, 26), lg(0, 470, 0, 740, '#F2C14E', '#D79B2E'), { ink: INK, lw: 5 });
    for (let i = 0; i < 6; i++) S(box(bx - 396 + i * 132, 500, 116, 100, 8), lg(0, 500, 0, 600, '#2A3C66', '#6F9BDD'), { ink: INK, lw: 3 });
    S(box(bx - 420, 650, 840, 16), '#E9E6DC', { ink: INK, lw: 2 }); for (const k of [-270, 270]) { S(ell(bx + k, 740, 56, 56), '#14161E', { ink: INK, lw: 4 }); S(ell(bx + k, 740, 28, 28), '#D0D6E2', { ink: INK, lw: 3 }); }
    textC('ROUTE 7', bx, 640, `800 26px ${FONT}`, '#14141C', 3);
  }
  if (st.stop) { S(box(250, 370, 12, 280), '#6A7080', { ink: EL }); S(box(200, 330, 112, 62, 8), '#2F5D94', { ink: EL }); textC('BUS', 256, 372, `800 28px ${FONT}`, '#fff', 3); }
  if (st.you) personSide(st.yx ?? 560, st.yy ?? 648, st.ys ?? .9, st.ph ?? 0, YOU, { still: st.still });
}
function dayWalk(t, st) {
  persp(960, 440, 1000, 2.4, 1.5);
  ctx.fillStyle = lg(0, 0, 0, 460, '#8EC1EE', '#F4EAD4'); ctx.fillRect(-300, -300, 2600, 800);
  ctx.fillStyle = lg(0, 440, 0, 1100, '#7BC08E', '#4F9A68'); ctx.fillRect(-300, 440, 2600, 900);
  Q([[-1.4, 0, -1.5], [1.4, 0, -1.5], [1.4, 0, 40], [-1.4, 0, 40]], lg(0, 440, 0, 1100, '#C9CCD3', '#E9EAED'));
  Q([[1.4, 0, -1.5], [3.2, 0, -1.5], [3.2, 0, 40], [1.4, 0, 40]], '#6E7484');
  Q([[-6, 0, -1.5], [-1.4, 0, -1.5], [-1.4, 0, 40], [-6, 0, 40]], lg(0, 440, 0, 1100, '#7BC08E', '#4F9A68'));
  Q([[3.2, 0, -1.5], [9, 0, -1.5], [9, 0, 40], [3.2, 0, 40]], lg(0, 440, 0, 1100, '#7BC08E', '#4F9A68'));
  const off = (t * .9) % 1.2;
  for (let z = 40 - off; z > -1; z -= 1.2) Ln([-1.4, 0, z], [1.4, 0, z], 'rgba(40,46,70,.3)', 1.3);
  for (let z = 34; z > 0; z -= 4) { for (const x of [-3.2, 4.4]) { const a = pr(x, 0, z - off), b = pr(x, 1.6, z - off), s = 1000 / (z + 2.4); E(`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`, 0, { ink: '#6E4F3C', lw: .14 * s }); E(ell(b[0], b[1] - .5 * s, .9 * s, 1 * s), lg(0, b[1] - 1.5 * s, 0, b[1] + .4 * s, '#6CB48C', '#3F8E68')); } }
  personBack(960, 960, 1.28, t * 7);
}
function rideScreen(t) {
  ctx.fillStyle = '#E9EDF2'; ctx.fillRect(-204, -426, 408, 852);
  for (const [a, b, c, d] of [[-204, -120, 204, -40], [-204, 120, 204, 60], [-60, -426, 20, 426], [110, -426, 150, 426]]) S(`M${a} ${b}L${c} ${d}`, 0, { ink: '#CFD6E0', lw: 20 });
  ctx.save(); ctx.setLineDash([]); S('M-120 220L-60 60L80 -20L120 -200', 0, { ink: '#2E7DBF', lw: 8 }); ctx.restore();
  S(ell(-120, 220, 13, 13), '#2E7DBF', { ink: '#fff', lw: 4 }); S(ell(120, -200, 13, 13), RED, { ink: '#fff', lw: 4 });
  S(box(-188, 240, 376, 160, 22), '#fff', { ink: 0 }); textC('Your ride', -164, 288, `800 24px ${FONT}`, '#14141C', 0, 'left'); textC('Arriving in 4 min', -164, 322, `600 18px ${FONT}`, '#5A6070', 0, 'left');
  S(box(-164, 340, 328, 44, 12), '#14141C', { ink: 0 }); textC('Confirm', 0, 370, `700 19px ${FONT}`, '#fff');
}
function rideScene(t, st) {
  ctx.fillStyle = lg(0, 0, 0, 1080, '#F4EAD4', '#C8D6E2'); ctx.fillRect(-300, -300, 2600, 1700);
  soft(ell(420, 300, 420, 240), 'rgba(255,250,235,.8)', 40);
  phoneFrame(960, 560, 1.02, () => rideScreen(t));
}

/* ---------- the doorbell camera ---------- */
function doorcam(t, st = {}) {
  // looking out from the front door: porch, walk, driveway, street
  nightBand(-300, -160, 2520, 660);
  ctx.fillStyle = '#2F6B4B'; ctx.fillRect(-300, 430, 2600, 800);
  const g = mulberry(3); ctx.strokeStyle = 'rgba(14,50,34,.4)'; ctx.lineWidth = 1.6;
  for (let i = 0; i < 260; i++) { const x = g() * 2100 - 90, v = g(), y = 460 + v * v * 480, h = 5 + v * 10; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 2, y - h); ctx.stroke(); }
  // street and houses opposite
  ctx.fillStyle = '#39445F'; ctx.fillRect(-300, 412, 2600, 62);
  for (let x = -100; x < 2200; x += 180) { ctx.fillStyle = 'rgba(232,212,120,.7)'; ctx.fillRect(x, 440, 80, 4); }
  ctx.fillStyle = '#B9BEC9'; ctx.fillRect(-300, 470, 2600, 12);
  for (const [x, w, c] of [[80, 300, '#3C4F7C'], [620, 280, '#475A86'], [1120, 300, '#425682'], [1600, 300, '#3A4C78']]) { E(`M${x} 412L${x} 330L${x + w / 2} 280L${x + w} 330L${x + w} 412Z`, c, { ink: 'rgba(12,20,50,.5)' }); E(box(x + 40, 350, 44, 36), '#22325A'); E(box(x + w - 84, 350, 44, 36), '#22325A'); }
  lamp(420, 150, 268, .9);
  // walkway to camera, driveway to the right
  E('M860 482L1000 482L1260 1100L560 1100Z', lg(0, 482, 0, 1100, '#8E93A2', '#BFC3CE'));
  for (const [y, u] of [[520, .08], [580, .16], [680, .32], [840, .58]]) { const a = lerp(860, 560, (y - 482) / 618), b = lerp(1000, 1260, (y - 482) / 618); E(`M${a} ${y}L${b} ${y}`, 0); }
  E('M1180 482L1420 482L2240 1100L1460 1100Z', lg(0, 482, 0, 1100, '#737989', '#A8AEBC'));
  E('M1300 482L1820 1100', 0);
  ctx.fillStyle = lg(0, 480, 0, 1000, 'rgba(10,30,24,.0)', 'rgba(10,30,24,.34)'); ctx.fillRect(-300, 480, 2600, 700);
  for (const [x, y, s] of [[300, 640, 1], [120, 720, 1.3], [640, 560, .7]]) { E(ell(x, y, 96 * s, 66 * s), lg(0, y - 66 * s, 0, y + 66 * s, '#2F7D5B', '#17523E'), { ink: 'rgba(8,36,28,.5)' }); E(ell(x + 60 * s, y + 18 * s, 66 * s, 46 * s), '#246A4E', { ink: 'rgba(8,36,28,.5)' }); }
  for (const [u, k] of [[.14, -1], [.32, -1], [.58, -1], [.14, 1], [.32, 1], [.58, 1]]) { const y = 482 + 618 * u, x = k < 0 ? lerp(860, 560, u) - 30 : lerp(1000, 1260, u) + 30, s = .4 + u * 1.4; S(box(x - 3 * s, y - 34 * s, 6 * s, 34 * s), '#3A3F55', { ink: 0 }); S(ell(x, y - 36 * s, 9 * s, 6 * s), '#F5E2A0', { ink: 0 }); glow(x, y - 36 * s, 34 * s, 'rgba(255,226,150,.6)'); }
  E(box(1090, 410, 10, 70), '#6E4F3C'); E('M1060 376Q1060 352 1088 352L1130 352Q1150 352 1150 376L1150 414L1060 414Z', '#3E4A6A');
  // car on the driveway, nose to the house
  const cp = st.carP ?? 0;     // 0 parked, 1 at the street
  if (cp < 1.6) {
    const k = clampv(cp, 0, 1), x = lerp(1660, 1286, Math.pow(k, .7)) + Math.max(0, cp - 1) * 2200 * (1), y = lerp(760, 446, Math.pow(k, .7)), s = lerp(.62, .1, Math.pow(k, .55));
    if (st.door > 0) { S(`M${x - 300 * s} ${y - 80 * s}L${x - (300 + 190 * st.door) * s} ${y - 96 * s}L${x - (300 + 190 * st.door) * s} ${y + 86 * s}L${x - 300 * s} ${y + 100 * s}Z`, '#8C2A2C', { ink: INK, lw: 3 }); }
    car(x, y, s);
  }
  // who is walking up
  if (st.fig !== undefined && st.fig >= 0) {
    const f = st.fig, path = u => u < .2 ? [lerp(1380, 1100, u / .2), lerp(740, 800, u / .2)] : [lerp(1100, 960, (u - .2) / .8), lerp(800, 1190, Math.pow((u - .2) / .8, 1.5))];
    const q = path(f), s = lerp(.72, 1.9, Math.pow(f, 2));
    personSide(q[0], q[1], s, t * 5.6, SHAPE, { hand: f > .55 ? [52, -270] : [30, -200] });
    if (f > .2) { const h = [q[0] + 56 * s, q[1] - 268 * s]; keysArt(h[0], h[1], .4 * s + .2, .4); }
  }
  // porch rail and steps, close to the lens
  E('M-300 900L-300 1200L2300 1200L2300 900L1320 900L1260 980L680 980L620 900Z', lg(0, 900, 0, 1200, '#A08A78', '#6F5C50'));
  for (const x of [-150, 40, 230, 1700, 1900, 2100]) E(box(x, 800, 22, 200), lg(x, 0, x + 22, 0, '#EEF1F7', '#AEB4C4'));
  E(box(-300, 786, 610, 20), '#EEF1F7'); E(box(1640, 786, 760, 20), '#EEF1F7');
  if (st.you) { // you, on your porch, holding your keys
    ctx.save(); ctx.translate(960, 300); ctx.scale(.84, .84); ctx.translate(-960, -180); you(t, 1, 0, { noBlanket: 1 }); ctx.restore();
    soft(ell(960, 1040, 300, 30), 'rgba(10,10,20,.5)', 14);
    keysArt(1090, 860, 1.5, .3); limb(1240, 1120, 1120, 900, 60, 34, YOU.skin, 7); for (const k of [-1, 0, 1]) limb(1124, 900 + k * 18, 1076, 866 + k * 14, 14, 11, YOU.skin, 4);
  }
}
function lockClose(t, st) {
  const r = st.rattle ?? 0, jx = r * Math.sin(t * 90) * 7, jy = r * Math.cos(t * 73) * 4;
  S(box(-300, -300, 2600, 1700), lg(0, 0, 1920, 0, '#94302E', '#B8423C'), { ink: 0 });
  for (const [x, w] of [[120, 500], [1300, 520]]) { S(box(x, -100, w, 1300, 8), 'rgba(50,10,14,.16)', { ink: 'rgba(40,10,14,.6)', lw: 2 }); S(box(x + 30, -60, w - 60, 1220, 6), 0, { ink: 'rgba(40,10,14,.35)', lw: 2 }); }
  soft(ell(960, 420, 240, 240), 'rgba(30,6,10,.5)', 20);
  S(ell(960, 400, 200, 200), lg(760, 200, 1160, 600, '#F7DE86', '#B8862A'), { ink: INK, lw: 8 });
  S(ell(960, 400, 150, 150), lg(800, 240, 1120, 560, '#E6C056', '#A47620'), { ink: INK, lw: 5 });
  S('M944 320L976 320L972 470L948 470Z', '#14141C', { ink: 0 }); S(ell(960, 320, 30, 30), '#14141C', { ink: 0 });
  soft(ell(880, 300, 56, 22, -.6), 'rgba(255,255,255,.7)', 6);
  S(box(800, 700, 320, 270, 26), lg(800, 700, 1120, 970, '#E6C056', '#A47620'), { ink: INK, lw: 7 }); S(ell(960, 830, 70, 70), lg(890, 760, 1030, 900, '#F7DE86', '#B8862A'), { ink: INK, lw: 6 }); S(box(1020, 810, 240, 44, 20), lg(0, 810, 0, 854, '#F7DE86', '#B8862A'), { ink: INK, lw: 6 });
  // the wrong key, trying
  const p = eo(st.p ?? 1), x = lerp(1800, 1040, p) + jx, y = 400 + jy;
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI + .02 * Math.sin(t * 31) * r);
  S('M-120-34L120-34L130-20L110-10L120 6L100 16L112 34L-120 34Z', lg(0, -34, 0, 34, '#E7EBF3', '#8F97A8'), { ink: INK, lw: 6 });
  S(ell(-230, 0, 120, 120), lg(-340, -110, -120, 110, '#F2F4F8', '#9098AA'), { ink: INK, lw: 7 }); S(ell(-270, 0, 30, 30), '#94302E', { ink: INK, lw: 5 });
  ctx.restore();
  // a dark hand on the key
  limb(x + 900, y + 260, x + 360, y + 110, 150, 100, SHAPE.shirt, 8); limb(x + 360, y + 110, x + 200, y + 40, 90, 74, SHAPE.skin, 8);
  for (const k of [-1, 0, 1]) limb(x + 210, y + 40 + k * 44, x + 80, y + 10 + k * 32, 28, 22, SHAPE.skin, 6);
}

/* ---------- cards ---------- */
function openCard(t, st) {
  fillAll('#0A0A0A');
  soft(ell(560, 620, 520, 420), 'rgba(50,70,130,.26)', 60);
  mascot(560, 930, .94);
  const p = st.p;
  textC('THE 3AM', 1320, 370, `900 112px ${FONT}`, W, 2);
  textC('HANDBOOK', 1320, 490, `900 112px ${FONT}`, W, 2);
  S(box(1020, 526, 600 * eo(seg(p, .1, .5)), 6), RED, { ink: 0 });
  textC('ADVISORY 001', 1320, 596, `800 42px ${FONT}`, YEL, 10);
  textC('ISSUED BY THE BUREAU OF HOUSEHOLD ANOMALIES', 1320, 660, `600 22px ${FONT}`, 'rgba(242,242,242,.82)', 3.5);
}
function wrapC(text, x, y, big, small, lh, wt = 800) {
  if (!window.VERTICAL) { textC(text, x, y, `${wt} ${big}px ${FONT}`, W, 3); return; }
  const ws = text.split(' '), rows = [[]]; ctx.font = `${wt} ${small}px ${FONT}`;
  for (const w of ws) { const r = rows[rows.length - 1]; if (ctx.measureText([...r, w].join(' ')).width > 540 && r.length) rows.push([w]); else r.push(w); }
  rows.forEach((r, i) => textC(r.join(' '), x, y + i * (small + 12), `${wt} ${small}px ${FONT}`, W, 1));
}
function tracker(x, y, n, s = 1, pop = 1) {
  for (let i = 0; i < 7; i++) {
    const bx = x + i * 52 * s, on = i < n, cur = i === n - 1;
    ctx.save(); ctx.translate(bx + 21 * s, y + 21 * s); const k = cur ? lerp(1.5, 1, eo(pop)) : 1; ctx.scale(k, k);
    S(box(-21 * s, -21 * s, 42 * s, 42 * s, 2), on ? (cur ? RED : W) : 0, { ink: on ? (cur ? RED : W) : 'rgba(242,242,242,.6)', lw: 3 });
    textC(on ? String(i + 1) : '?', 0, 8 * s, `800 ${22 * s}px ${FONT}`, on ? (cur ? '#fff' : '#0A0A0A') : 'rgba(242,242,242,.7)');
    ctx.restore();
  }
}
function ruleCard(t, st) {
  fillAll('#0A0A0A');
  soft(ell(960, 520, 800, 420), `rgba(225,37,27,${.09 + .04 * Math.sin(t * 3)})`, 60);
  const p = st.p, a = eo(seg(p, 0, .22));
  ctx.save(); ctx.globalAlpha = a;
  textC('R U L E', 960, 240, `700 34px ${FONT}`, 'rgba(242,242,242,.8)', 14);
  ctx.restore();
  ctx.save(); ctx.translate(960, 540); const k = lerp(1.22, 1, eo(seg(p, 0, .3))); ctx.scale(k, k);
  textC(String(st.n).padStart(2, '0'), 0, 120, `900 340px ${FONT}`, W, -6);
  ctx.restore();
  S(box(960 - 230 * eo(seg(p, .1, .5)), 700, 460 * eo(seg(p, .1, .5)), 6), RED, { ink: 0 });
  ctx.save(); ctx.globalAlpha = eo(seg(p, .2, .45));
  wrapC(st.text, 960, 784, 46, 34, 62);
  ctx.restore();
  tracker(960 - 182, 870, st.n, 1, seg(p, .05, .3));
}
function titleCard(t, st) {
  fillAll('#0A0A0A');
  const p = st.p;
  ctx.save(); ctx.globalAlpha = eo(seg(p, 0, .25));
  textC(st.kicker, 960, 430, `700 28px ${FONT}`, st.col || YEL, 12);
  wrapC(st.text, 960, 540, 76, 54, 74, 900);
  ctx.restore();
  S(box(960 - 300 * eo(seg(p, .1, .5)), 590, 600 * eo(seg(p, .1, .5)), 6), RED, { ink: 0 });
}
function endCard(t, st) {
  fillAll('#0A0A0A');
  soft(ell(560, 620, 520, 420), 'rgba(50,70,130,.26)', 60);
  mascot(560, 930, .94);
  textC('FOLLOW EVERY RULE.', 1320, 450, `900 76px ${FONT}`, W, 1);
  S(box(1020, 492, 600, 6), RED, { ink: 0 });
  textC('SUBSCRIBE FOR THE', 1320, 572, `800 44px ${FONT}`, 'rgba(242,242,242,.9)', 2);
  textC('NEXT ADVISORY.', 1320, 628, `800 44px ${FONT}`, YEL, 2);
  textC('@The3AMHandbook', 1320, 700, `600 26px ${FONT}`, 'rgba(242,242,242,.7)', 2);
}
