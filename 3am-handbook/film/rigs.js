/* Character rigs. Same ink, same finish as the sample: 2D cutouts with real joints. */
function limb(x0, y0, x1, y1, w0, w1, fill, lw = 4, ink = INK) {
  const a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a), ny = Math.cos(a), p = new Path2D();
  p.moveTo(x0 + nx * w0, y0 + ny * w0); p.lineTo(x1 + nx * w1, y1 + ny * w1); p.arc(x1, y1, w1, a + Math.PI / 2, a - Math.PI / 2, true);
  p.lineTo(x0 - nx * w0, y0 - ny * w0); p.arc(x0, y0, w0, a - Math.PI / 2, a + Math.PI / 2, true); p.closePath();
  S(p, fill, { ink, lw }); return p;
}
function ik(x0, y0, x1, y1, l1, l2, bend) {
  const dx = x1 - x0, dy = y1 - y0, d = Math.min(Math.hypot(dx, dy), l1 + l2 - .01), a = Math.atan2(dy, dx);
  const c = Math.acos(clampv((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
  return [x0 + Math.cos(a + bend * c) * l1, y0 + Math.sin(a + bend * c) * l1];
}

/* ---------- dog, walking or standing, facing right ---------- */
const DOGW = {
  torso: P('M-156-182C-134-216-70-228 8-226C42-230 62-246 80-268L128-222C126-188 104-150 72-128C24-110-60-120-122-108C-156-112-172-150-156-182Z'),
  tail: P('M-154-176C-190-160-214-120-226-84C-234-62-236-50-228-46C-216-48-204-74-190-104C-178-130-160-148-142-156Z'),
};
function dogLeg(hx, hy, fx, fy, back, col, lw, s) {
  const gr = lg(hx - 20, hy, hx + 20, fy, col, '#A4652C');
  if (back) {
    const hockx = fx - 26, hocky = fy - 54, k = ik(hx, hy, hockx, hocky, 56, 50, -1);
    limb(hx, hy, k[0], k[1], 34, 19, gr, lw); limb(k[0], k[1], hockx, hocky, 19, 10, gr, lw); limb(hockx, hocky, fx, fy - 8, 10, 8.5, '#C4843F', lw);
    S(`M${hockx - 8} ${hocky - 2}q-6 8 2 14`, 0, { ink: 'rgba(42,42,56,.6)', lw: lw * .5 });
  } else {
    const k = ik(hx, hy, fx - 6, fy - 44, 54, 50, 1);
    limb(hx, hy, k[0], k[1], 26, 15, gr, lw); limb(k[0], k[1], fx - 6, fy - 44, 15, 9.5, '#D0985C', lw); limb(fx - 6, fy - 44, fx, fy - 8, 9.5, 9, '#E2BE90', lw);
    S(`M${k[0] - 11} ${k[1]}l-5 3`, 0, { ink: 'rgba(42,42,56,.6)', lw: lw * .55 });
  }
  S(`M${fx - 14} ${fy}C${fx - 16} ${fy - 12} ${fx + 18} ${fy - 16} ${fx + 24} ${fy - 2}Q${fx + 24} ${fy} ${fx + 20} ${fy}Z`, '#E2BE90', { ink: INK, lw });
  S(`M${fx + 6} ${fy - 1}l1-7M${fx + 13} ${fy - 1}l1-6`, 0, { ink: INK, lw: lw * .5 });
}
function dogStand(x, y, s, ph, o = {}) {
  const lw = 4.4 / s, st = o.still ? 0 : 1, bob = st * 3 * Math.sin(ph * 2), A = 46 * st;
  const foot = (p) => [Math.sin(p) * A, -Math.max(0, Math.cos(p)) * 15 * st];
  ctx.save(); ctx.translate(x, y); ctx.scale(o.flip ? -s : s, s);
  soft(ell(-20, 4, 190, 13), 'rgba(16,14,34,.45)', 6);
  ctx.save(); ctx.shadowColor = 'rgba(255,255,255,.75)'; ctx.shadowBlur = 11; ctx.fillStyle = '#fff'; ctx.fill(DOGW.torso); ctx.restore();
  ctx.translate(0, bob);
  // far legs
  { const f = foot(ph + Math.PI), g = foot(ph); dogLeg(84, -140, 112 + f[0], f[1] - bob, 0, '#8A5A30', lw, s); dogLeg(-112, -146, -124 + g[0], g[1] - bob, 1, '#8A5A30', lw, s); }
  S(DOGW.tail, lg(-230, 0, -150, 0, '#2E2220', '#8A5A30'), { ink: INK, lw }); within(DOGW.tail, () => strokes(9, 34, -236, -170, -140, -46, 1.9, 20, 'rgba(20,14,14,.5)', 1.2));
  S(DOGW.torso, lg(-140, -226, 40, -110, '#D59A5A', '#C4843F', '#A4652C'), { ink: 0 });
  within(DOGW.torso, () => {
    S('M-190-150C-130-168-60-182 -4-180C30-184 56-204 76-236L90-300L-200-300Z', lg(-100, -230, -60, -160, '#3F3030', '#231B1E'), { ink: 0 });
    { const r = mulberry(41); ctx.save(); ctx.strokeStyle = '#2B2124'; ctx.lineWidth = 2.6; ctx.lineCap = 'round'; for (let i = 0; i < 60; i++) { const u = r(), xx = lerp(-170, 60, u), yy = lerp(-152, -200, u * u) - 2, l = 8 + r() * 12; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx - 2 + r() * 4, yy + l); ctx.stroke(); } ctx.restore(); }
    strokes(21, 80, -170, -230, 70, -170, .1, 22, 'rgba(120,96,92,.45)', 1.1);
    S('M76-250C60-210 44-160 62-120L140-120L140-250Z', lg(50, -240, 90, -120, '#F3D9B0', '#DDB98A'), { ink: 0 });
    strokes(22, 40, 60, -230, 110, -130, 1.6, 20, 'rgba(160,112,70,.5)', 1.1);
    soft('M-160-120C-90-138 -10-132 60-120L60-90L-160-90Z', 'rgba(70,34,22,.34)', 9);
    soft(ell(-104, -160, 46, 30), 'rgba(255,214,160,.3)', 12);
    strokes(23, 60, -150, -170, 40, -120, 1.2, 16, 'rgba(104,62,30,.42)', 1);
  });
  S(DOGW.torso, 0, { ink: INK, lw });
  S('M46-214C34-186 36-160 54-140', 0, { ink: 'rgba(42,42,56,.5)', lw: lw * .55 });
  S('M-60-150C-40-138-24-132-6-128', 0, { ink: 'rgba(42,42,56,.3)', lw: lw * .5 });
  // near legs
  { const f = foot(ph), g = foot(ph + Math.PI); dogLeg(-96, -146, -106 + g[0], g[1] - bob, 1, '#C4843F', lw, s); dogLeg(72, -140, 92 + f[0], f[1] - bob, 0, '#D0985C', lw, s); }
  S('M60-264L128-226L120-206L46-246Z', lg(60, -264, 120, -206, '#D04A3E', '#A02E28'), { ink: INK, lw: lw * .85 });
  S(ell(116, -194, 10, 10), lg(106, -204, 126, -184, '#F7D768', '#C8962A'), { ink: INK, lw: lw * .7 });
  ctx.save(); ctx.translate(102, -282); ctx.rotate(o.a ?? .08); dogHeadArt(lw, o.earA ?? 0, o.shut); ctx.restore();
  ctx.restore();
}

/* ---------- dog, lying down, chin up or chin on paws ---------- */
const DOGL = {
  body: P('M-196 0C-214-40-184-96-120-112C-60-126 10-128 54-110C74-100 86-78 88-54L150-24C176-16 196-10 196-3C196 0 192 0 186 0L70 0C40 2-20 4-50 0Z'),
};
function dogLie(x, y, s, a, o = {}) {
  const lw = 4.4 / s;
  ctx.save(); ctx.translate(x, y); ctx.scale(o.flip ? -s : s, s);
  soft(ell(-10, 4, 214, 13), 'rgba(16,14,34,.45)', 6);
  ctx.save(); ctx.shadowColor = 'rgba(255,255,255,.7)'; ctx.shadowBlur = 11; ctx.fillStyle = '#fff'; ctx.fill(DOGL.body); ctx.restore();
  S('M-186-12C-230-16-268-10-290-2C-270 6-226 8-180 2Z', lg(-290, 0, -180, 0, '#2E2220', '#8A5A30'), { ink: INK, lw });
  S(DOGL.body, lg(-180, -120, 100, 0, '#D59A5A', '#C4843F', '#A4652C'), { ink: 0 });
  within(DOGL.body, () => {
    S('M-230-40C-160-78-60-92 20-84C46-82 70-92 96-110L90-160L-240-160Z', lg(-100, -120, -80, -70, '#3F3030', '#231B1E'), { ink: 0 });
    { const r = mulberry(55); ctx.save(); ctx.strokeStyle = '#2B2124'; ctx.lineWidth = 2.6; ctx.lineCap = 'round'; for (let i = 0; i < 50; i++) { const u = r(), xx = lerp(-210, 80, u), yy = lerp(-54, -92, u) - 2, l = 8 + r() * 12; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx - 2 + r() * 4, yy + l); ctx.stroke(); } ctx.restore(); }
    strokes(21, 60, -190, -116, 70, -80, .1, 20, 'rgba(120,96,92,.45)', 1.1);
    S('M60-120C40-70 50-30 76-10L220 10L220-120Z', lg(60, -110, 120, 0, '#F3D9B0', '#DDB98A'), { ink: 0 });
    soft(ell(-120, -40, 66, 34), 'rgba(255,214,160,.4)', 14);
    soft('M-210 12C-120-10-20-14 70-6L60 14Z', 'rgba(70,34,22,.34)', 8);
    strokes(23, 80, -200, -70, 60, -6, 1.3, 16, 'rgba(104,62,30,.42)', 1);
  });
  S(DOGL.body, 0, { ink: INK, lw });
  S('M-46-2C-40-34-70-62-112-64C-140-64-164-50-176-30', 0, { ink: 'rgba(42,42,56,.6)', lw: lw * .6 });   // folded thigh
  S('M70-40C50-30 40-16 44-2', 0, { ink: 'rgba(42,42,56,.5)', lw: lw * .55 });
  S('M166-2l1-9M176-2l1-8M154-2l1-9', 0, { ink: INK, lw: lw * .5 });
  S('M42-104L100-74L92-58L34-90Z', lg(42, -104, 92, -58, '#D04A3E', '#A02E28'), { ink: INK, lw: lw * .85 });
  ctx.save(); ctx.translate(74, -116); ctx.rotate(a); dogHeadArt(lw, o.earA ?? .1, o.shut); ctx.restore();
  ctx.restore();
}

/* ---------- dog from behind: sitting, facing the door ---------- */
function dogBack(x, y, s, o = {}) {
  const lw = 4.4 / s, body = P('M-118 0C-146-32-140-92-96-132C-72-156-56-190-52-226C-44-262 44-262 52-226C56-190 72-156 96-132C140-92 146-32 118 0Z');
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  soft(ell(0, 4, 150, 15), 'rgba(16,14,34,.45)', 7);
  ctx.save(); ctx.shadowColor = 'rgba(255,255,255,.8)'; ctx.shadowBlur = 12; ctx.fillStyle = '#fff'; ctx.fill(body); ctx.restore();
  // tail flat along the floor: it is not moving
  S('M-20-12C-70-12-130-8-170 4C-180 10-176 16-166 14C-120 12-60 12-10 10Z', lg(-176, 0, -20, 0, '#2E2220', '#8A5A30'), { ink: INK, lw });
  S(body, lg(-130, -240, 130, 0, '#CF9354', '#B87A3C'), { ink: 0 });
  within(body, () => {
    S('M-160-250L160-250L136-62C92-40 40-30 0-30C-40-30-92-40-136-62Z', lg(0, -250, 0, -30, '#3F3030', '#2A2022'), { ink: 0 });
    { const r = mulberry(70); ctx.save(); ctx.strokeStyle = '#2B2124'; ctx.lineWidth = 2.6; ctx.lineCap = 'round'; for (let i = 0; i < 70; i++) { const u = r() * 2 - 1, xx = u * 132, yy = -34 - 28 * u * u - 2, l = 8 + r() * 14; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + u * 3, yy + l); ctx.stroke(); } ctx.restore(); }
    strokes(71, 130, -120, -250, 120, -46, 1.57, 24, 'rgba(120,96,92,.4)', 1.1);
    soft('M-30-250L30-250L20-40L-20-40Z', 'rgba(14,10,12,.34)', 12);
    strokes(72, 40, -130, -30, 130, -2, 1.6, 12, 'rgba(104,62,30,.42)', 1);
  });
  S(body, 0, { ink: INK, lw });
  S('M-80-8C-60-30-40-30-20-14M80-8C60-30 40-30 20-14', 0, { ink: 'rgba(42,42,56,.45)', lw: lw * .55 });
  S('M-64-210C-30-200 30-200 64-210L60-186C30-178-30-178-60-186Z', lg(0, -210, 0, -180, '#D04A3E', '#A02E28'), { ink: INK, lw: lw * .85 });
  // head from behind, ears up
  const hd = P('M-46-250C-52-292-26-322 0-322C26-322 52-292 46-250C30-238-30-238-46-250Z');
  const e = o.earA ?? 0;
  for (const k of [-1, 1]) { ctx.save(); ctx.translate(k * 30, -304); ctx.rotate(k * (.22 + e)); S('M-22 12Q-26-50-4-76Q24-44 22 12Z', lg(0, -76, 0, 12, '#3F3030', '#201A1C'), { ink: INK, lw }); strokes(73 + k, 12, -14, -40, 14, 8, -1.57, 14, 'rgba(120,96,92,.5)', 1); ctx.restore(); }
  S(hd, lg(0, -322, 0, -240, '#3F3030', '#2A2022'), { ink: INK, lw });
  strokes(75, 40, -40, -316, 40, -246, 1.57, 16, 'rgba(120,96,92,.45)', 1);
  ctx.restore();
}

/* ---------- dog, face to camera: the stare ---------- */
function dogFace(x, y, s, o = {}) {
  const lw = 6 / s, lk = o.look ?? 0, e = o.earA ?? 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * 1.1, s * .9);
  S('M-210 380C-200 200-150 120-90 90L90 90C150 120 200 200 210 380Z', lg(0, 90, 0, 380, '#3F3030', '#201A1C'), { ink: INK, lw }); strokes(89, 120, -200, 120, 200, 370, 1.57, 34, 'rgba(120,96,92,.4)', 1.4);
  for (const k of [-1, 1]) {
    ctx.save(); ctx.translate(k * 92, -112); ctx.rotate(k * (.26 + e)); S('M-46 34Q-52-110-8-172Q46-104 48 34Z', lg(0, -170, 0, 34, '#3F3030', '#1F191B'), { ink: INK, lw }); S('M-26 24Q-30-72-6-124Q24-70 28 24Z', lg(0, -120, 0, 24, '#A56E62', '#5E3A32'), { ink: 0 }); strokes(90 + k, 22, -20, -40, 24, 24, -1.57, 26, 'rgba(240,214,190,.5)', 1.4); ctx.restore();
  }
  const sk = P('M-168-40C-160-150-70-178 0-178C70-178 160-150 168-40C172 10 130 60 96 104C74 150 40 190 0 192C-40 190-74 150-96 104C-130 60-172 10-168-40Z');
  S(sk, lg(0, -178, 0, 192, '#C98B4C', '#B87A3C'), { ink: 0 });
  within(sk, () => {
    S('M-200-200L200-200L170-40C110-96 60-60 34-10L30 60L-30 60L-34-10C-60-60-110-96-170-40Z', lg(0, -180, 0, 40, '#3A2C2C', '#1F191B'), { ink: 0 });
    S('M-30-20C-46 50-52 90-40 120L40 120C52 90 46 50 30-20Z', lg(0, 0, 0, 120, '#2C2224', '#16121A'), { ink: 0 }); soft(ell(0, 168, 74, 34), 'rgba(246,222,186,.75)', 9);
    soft(ell(-124, 40, 44, 54), 'rgba(246,222,186,.6)', 14); soft(ell(124, 40, 44, 54), 'rgba(246,222,186,.5)', 14);
    strokes(91, 120, -170, -170, 170, 50, 1.57, 24, 'rgba(120,88,60,.45)', 1.3);
    strokes(92, 60, -160, 20, -60, 130, .9, 22, 'rgba(90,56,30,.5)', 1.2); strokes(93, 60, 60, 20, 160, 130, 2.2, 22, 'rgba(90,56,30,.5)', 1.2);
  });
  S(sk, 0, { ink: INK, lw });
  for (const k of [-1, 1]) {
    const ex = k * 74, ey = -30, eye = P(`M${ex - k * 36} ${ey + 12}Q${ex} ${ey - 26} ${ex + k * 36} ${ey - 6}Q${ex} ${ey + 22} ${ex - k * 36} ${ey + 12}Z`);
    S(eye, '#E7D7A8', { ink: 0 });
    within(eye, () => { S(ell(ex + lk, ey, 21, 21), lg(0, ey - 20, 0, ey + 20, '#6A3A14', '#D8972E'), { ink: '#1A1214', lw: 2.4 }); S(ell(ex + lk, ey, 10.5, 10.5), '#07070B', { ink: 0 }); S(ell(ex + lk + 7, ey - 8, 5, 5), '#fff', { ink: 0 }); S(ell(ex + lk - 6, ey + 8, 2.4, 2.4), 'rgba(255,255,255,.65)', { ink: 0 }); });
    S(eye, 0, { ink: '#14101A', lw: 6 });
    S(`M${ex - k * 42} ${ey + 14}Q${ex} ${ey - 40} ${ex + k * 42} ${ey - 10}`, 0, { ink: '#1A1418', lw: 6 });
    S(ell(ex + k * 6, ey - 46, 13, 8), '#D59A5A', { ink: 0 });
  }
  S('M-34 118C-44 94-22 84 0 84C22 84 44 94 34 118C24 138 10 140 0 150C-10 140-24 138-34 118Z', lg(0, 84, 0, 150, '#34323C', '#08080C'), { ink: INK, lw: 4 / s });
  soft(ell(-12, 100, 11, 5), 'rgba(215,225,245,.95)', 2); S(ell(-13, 122, 6, 4), '#000', { ink: 0 }); S(ell(13, 122, 6, 4), '#000', { ink: 0 });
  S('M0 150L0 172M-46 182C-22 176-8 174 0 172C8 174 22 176 46 182', 0, { ink: '#140F14', lw: 4.5 });
  for (const [a, b] of [[-50, 140], [-62, 124], [-42, 158], [50, 140], [62, 124], [42, 158]]) S(ell(a, b, 1.7, 1.7), '#EDE4D4', { ink: 0 });
  S('M-60 136Q-120 140-174 170M-66 122Q-124 114-180 126M60 136Q120 140 174 170M66 122Q124 114 180 126', 0, { ink: 'rgba(240,234,224,.55)', lw: 1.2 });
  S('M-156 214C-70 262 70 262 156 214L166 252C70 306-70 306-166 252Z', lg(0, 214, 0, 300, '#D04A3E', '#A02E28'), { ink: INK, lw });
  S(ell(0, 304, 18, 18), lg(-16, 288, 16, 320, '#F7D768', '#C8962A'), { ink: INK, lw });
  ctx.restore();
}

/* ---------- person, full body side view ---------- */
const YOU = { shirt: '#7BA2C0', shirt2: '#5A7F9A', pant: '#46536E', pant2: '#333F58', skin: '#F2CCAA', skin2: '#DDAC86', hair: '#2B2433', dark: false };
const SHAPE = { shirt: '#15151E', shirt2: '#0E0E15', pant: '#12121A', pant2: '#0C0C12', skin: '#1B1B24', skin2: '#141419', hair: '#0C0C12', dark: true };
function headProfile(s, o, awake = true) {
  const IK = INK, lw = 3.4 / s;
  ctx.save(); ctx.scale(s, s);
  const fp = P('M6-40C28-42 40-22 38-2C38 12 30 20 20 26C12 32 2 36-8 34C-16 36-23 33-25 27C-26 23-27 20-24 17C-28 15-28 12-26 10C-30 7-37 5-37 1C-36-2-32-6-30-12C-30-30-14-40 6-40Z');
  ctx.save(); ctx.scale(-1, 1);
  S(fp, lg(-36, 0, 38, 0, o.skin, o.skin2), { ink: IK, lw });
  if (!o.dark) within(fp, () => { soft('M38-10L40 30L6 34Z', 'rgba(150,84,80,.28)', 4); });
  S('M-30-14C-30-44 28-54 42-14C44 2 36 12 28 6C30-8 14-20-6-22C-16-24-26-22-30-14Z', o.hair, { ink: IK, lw });
  if (!o.dark) {
    S('M-22-30C-6-44 20-42 32-20M-10-26C4-36 18-30 26-14', 0, { ink: 'rgba(130,122,160,.55)', lw: 1.4 / s });
    S('M12-4C20-10 26 0 22 8C20 14 14 14 12 10Z', o.skin2, { ink: IK, lw: 2.4 / s });
    S('M-26-16Q-16-22-6-16', 0, { ink: '#2C2535', lw: 3 / s });
    if (awake) { S('M-27-6Q-18-13-8-6Q-18-1-27-6Z', '#FBF7EF', { ink: IK, lw: 1.5 / s }); S(ell(-20, -6, 3.6, 3.6), '#2A1A14', { ink: 0 }); } else S('M-27-6Q-18-1-8-6', 0, { ink: IK, lw: 2.2 / s });
    S('M-26 16Q-20 17-14 15', 0, { ink: 'rgba(90,44,40,.8)', lw: 1.8 / s });
  }
  ctx.restore(); ctx.restore();
}
function personSide(x, y, s, ph, o = YOU, q = {}) {
  // facing right, body height about 380 units
  const lw = 4 / s, A = q.still ? 0 : 54, bob = q.still ? 0 : 4 * Math.sin(ph * 2);
  const hip = [0, -196 - bob], sh = [6, -322 - bob], foot = p => [Math.sin(p) * A, -Math.max(0, Math.cos(p)) * 20 - (q.tip ? 6 : 0)];
  ctx.save(); ctx.translate(x, y); ctx.scale(q.flip ? -s : s, s);
  if (!q.noShadow) soft(ell(0, 4, 90, 9), 'rgba(16,14,34,.45)', 5);
  const leg = (p, c1, c2) => { const f = foot(p), k = ik(hip[0], hip[1], f[0], f[1] - 8, 100, 100, -1); limb(hip[0], hip[1], k[0], k[1], 30, 21, c1, lw); limb(k[0], k[1], f[0], f[1] - 10, 21, 13, c2, lw); S(`M${f[0] - 14} ${f[1]}C${f[0] - 16} ${f[1] - 16} ${f[0] - 2} ${f[1] - 20} ${f[0] + 6} ${f[1] - 16}C${f[0] + 22} ${f[1] - 10} ${f[0] + 40} ${f[1] - 8} ${f[0] + 40} ${f[1]}Z`, o.skin, { ink: INK, lw }); if (!o.dark) S(`M${f[0] + 30} ${f[1] - 1}l0-6M${f[0] + 22} ${f[1] - 1}l0-6`, 0, { ink: INK, lw: lw * .4 }); };
  const arm = (p, c1, c2) => { const sw = Math.sin(p) * (q.reach ?? 34), hd = q.hand ?? [sh[0] + sw + 12, sh[1] + 150], k = ik(sh[0], sh[1] + 6, hd[0], hd[1], 78, 76, 1); limb(sh[0], sh[1] + 6, k[0], k[1], 24, 17, c1, lw); limb(k[0], k[1], hd[0], hd[1], 16, 11, c2, lw); S(ell(hd[0] + 3, hd[1] + 6, 13, 15), o.skin, { ink: INK, lw }); };
  arm(ph, o.shirt2, o.skin2); leg(ph + Math.PI, o.pant2, o.pant2);
  S('M-34-336C-44-300-38-230-34-186L38-186C46-240 52-300 44-340C26-352-14-352-34-336Z', lg(-40, 0, 50, 0, o.shirt, o.shirt2), { ink: INK, lw });
  if (!o.dark) S('M-20-240C0-232 20-232 38-240M24-310C30-280 30-260 26-230', 0, { ink: 'rgba(24,36,66,.34)', lw: lw * .55 });
  leg(ph, o.pant, o.pant2);
  S('M-8-352L-6-336L22-336L24-352Z', o.skin2, { ink: INK, lw });
  ctx.save(); ctx.translate(10, -384 - bob + (q.bow ?? 0)); ctx.rotate(q.tilt ?? .06); headProfile(1.04, o, true); ctx.restore();
  arm(ph + Math.PI, o.shirt, o.skin);
  ctx.restore();
}
function personBack(x, y, s, ph, o = YOU) {
  const lw = 4 / s, A = 16, bob = 4 * Math.abs(Math.sin(ph));
  ctx.save(); ctx.translate(x, y - bob * s); ctx.scale(s, s);
  soft(ell(0, bob + 4, 86, 11), 'rgba(16,14,34,.45)', 6);
  for (const k of [-1, 1]) {
    const up = k * Math.sin(ph) * A;
    limb(k * 28, -190, k * 30, -96 + up, 30, 21, k < 0 ? YOU.pant : YOU.pant2, lw); limb(k * 30, -96 + up, k * 30, -6 + up * .6, 21, 13, k < 0 ? YOU.pant : YOU.pant2, lw);
    S(`M${k * 30 - 15} ${up * .6 + 2}C${k * 30 - 17} ${-20 + up * .6} ${k * 30 + 17} ${-20 + up * .6} ${k * 30 + 15} ${up * .6 + 2}Z`, YOU.skin, { ink: INK, lw });
    S(`M${k * 26} -150q${k * 8} 30 ${k * 2} 60`, 0, { ink: 'rgba(20,28,50,.4)', lw: lw * .55 });
    limb(k * 62, -316, k * 76, -240, 25, 18, YOU.shirt, lw); limb(k * 76, -240, k * 74, -168, 17, 12, YOU.skin, lw); S(ell(k * 74, -156, 13, 17), YOU.skin, { ink: INK, lw });
  }
  S('M-62-344C-26-362 26-362 62-344C72-290 62-230 58-180L-58-180C-62-230-72-290-62-344Z', lg(-62, 0, 62, 0, YOU.shirt, YOU.shirt2), { ink: INK, lw });
  S('M0-348L0-300M-50-320C-30-300-14-292-4-290M50-320C30-300 14-292 4-290M-44-240C-20-226 20-226 44-240M-50-200C-20-190 20-190 50-200', 0, { ink: 'rgba(24,36,66,.34)', lw: lw * .55 });
  S('M-16-374L-14-348L14-348L16-374Z', YOU.skin2, { ink: INK, lw });
  S(ell(-34, -402, 7, 14), YOU.skin2, { ink: INK, lw }); S(ell(34, -402, 7, 14), YOU.skin2, { ink: INK, lw });
  S(ell(0, -408, 36, 42), lg(0, -450, 0, -366, '#3E3449', '#201A29'), { ink: INK, lw });
  strokes(77, 30, -30, -444, 30, -380, 1.57, 18, 'rgba(130,122,160,.42)', 1.1);
  ctx.restore();
}
function personLie(x, y, s, q = {}) {
  // on the back, head left (or right with flip), staring at the ceiling
  ctx.save(); ctx.translate(x, y); ctx.scale(q.flip ? -1 : 1, 1); ctx.rotate(-Math.PI / 2);
  personSide(0, 0, s, 0, YOU, { still: 1, noShadow: 1, hand: [20, -170], tilt: .02 });
  ctx.restore();
}

/* ---------- big hand: opens and closes, palm to camera ---------- */
function bigHand(x, y, s, c, o = {}) {
  const IK = INK, lw = 7 / s, sk = lg(-120, -200, 120, 120, '#F6D2B2', '#E2AE88');
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0); ctx.scale(s, s);
  S('M-92 90L-110 330L110 330L96 90Z', lg(-110, 0, 110, 0, '#EDC29C', '#D8A67E'), { ink: IK, lw });
  S('M-120 230L120 230L128 340L-128 340Z', lg(-120, 0, 120, 0, '#7BA2C0', '#5A7F9A'), { ink: IK, lw }); S('M-122 252Q0 268 122 252', 0, { ink: 'rgba(24,36,66,.5)', lw: 3 });
  const palm = P('M-120-60C-126-10-118 60-92 104C-50 124 50 124 92 104C118 60 132-10 118-70C70-96-70-92-120-60Z');
  S(palm, sk, { ink: IK, lw });
  within(palm, () => { soft(ell(-70, 50, 54, 62), 'rgba(226,150,120,.42)', 16); soft(ell(66, 40, 40, 54), 'rgba(226,150,120,.3)', 16); soft(ell(0, -10, 70, 30), 'rgba(140,84,70,.2)', 14); });
  S('M-108-34C-50-6 40-10 112-46M-96 6C-40 26 20 22 64 -10M-34 104C-50 50-46 0-20-46', 0, { ink: 'rgba(140,76,64,.55)', lw: 3 });
  if (o.keys) o.keys();
  // four fingers: length runs through zero as they fold over the palm
  const L = [150, 176, 168, 128], X = [-92, -32, 30, 88];
  for (let i = 0; i < 4; i++) {
    const l = L[i] * (1 - 1.72 * c), bx = X[i], by = -66 - (i === 1 || i === 2 ? 8 : 0), w = 31, top = by - l;
    const f = box(bx - w, Math.min(by + 8, top) - (l < 0 ? 12 : 0), w * 2, Math.abs(l) + 20, w);
    S(f, lg(bx - w, 0, bx + w, 0, '#F6D2B2', '#E4B38E'), { ink: IK, lw });
    for (const k of [.36, .68]) { const yy = by - l * k; S(`M${bx - w * .7} ${yy}q${w * .7} 6 ${w * 1.4} 0`, 0, { ink: 'rgba(140,76,64,.55)', lw: 2.6 }); }
    if (c > .55) S(box(bx - 18, top + (l < 0 ? -18 : 2), 36, 26, 11), lg(0, top - 18, 0, top + 10, '#F9E4D8', '#EFC9B8'), { ink: 'rgba(120,70,60,.6)', lw: 2.2 });
  }
  // thumb swings across
  const a = lerp(-.9, .9, c);
  ctx.save(); ctx.translate(-116, 40); ctx.rotate(a); S(box(-34, -176, 68, 200, 32), lg(-34, 0, 34, 0, '#F6D2B2', '#E4B38E'), { ink: IK, lw }); S('M-22-72q22 7 44 0', 0, { ink: 'rgba(140,76,64,.55)', lw: 2.6 }); S(box(-22, -170, 44, 36, 14), '#F7DED0', { ink: 'rgba(120,70,60,.6)', lw: 2.2 }); ctx.restore();
  ctx.restore();
}

/* ---------- the mascot: a clock for a head, the handbook in hand ---------- */
function mascot(x, y, s, tt = 0) {
  const lw = 5 / s, sc = '#23283A', sc2 = '#171A28';
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  soft(ell(0, 6, 150, 15), 'rgba(0,0,0,.7)', 8);
  for (const k of [-1, 1]) { limb(k * 44, -226, k * 48, -120, 40, 28, k < 0 ? sc : sc2, lw); limb(k * 48, -120, k * 50, -18, 28, 20, k < 0 ? sc : sc2, lw); S(`M${k * 50 - 28} 2C${k * 50 - 28} -30 ${k * 50 + 26} -30 ${k * 50 + 34} 2Z`, '#0D0E14', { ink: INK, lw }); }
  S('M-100-440C-60-470 60-470 100-440C112-370 96-290 84-210L-84-210C-96-290-112-370-100-440Z', lg(-100, 0, 100, 0, sc, sc2), { ink: INK, lw });
  S('M-30-460L0-380L30-460L14-470L-14-470Z', '#E8E4DA', { ink: INK, lw: lw * .8 }); S('M-11-444L11-444L16-340L0-316L-16-340Z', RED, { ink: INK, lw: lw * .8 });
  S('M-30-460L-58-430L-32-404L-14-420M30-460L58-430L32-404L14-420', 0, { ink: 'rgba(240,240,250,.34)', lw: 2.6 });
  limb(-108, -420, -132, -320, 36, 26, sc, lw); limb(-132, -320, -92, -240, 26, 18, sc, lw);
  limb(108, -420, 128, -320, 36, 26, sc2, lw); limb(128, -320, 80, -250, 26, 18, sc2, lw);
  // handbook
  ctx.save(); ctx.translate(-8, -272); ctx.rotate(-.05);
  S(box(-96, -74, 192, 148, 8), lg(-96, 0, 96, 0, '#EDE7D6', '#CFC8B4'), { ink: INK, lw }); S('M-84-74L-84 74', 0, { ink: 'rgba(60,50,40,.5)', lw: 3 });
  S('M0-46L46 34L-46 34Z', RED, { ink: INK, lw: lw * .9 }); S('M-5-16L5-16L3 14L-3 14Z', '#fff', { ink: 0 }); S(ell(0, 23, 5, 5), '#fff', { ink: 0 });
  ctx.fillStyle = '#2A2A38'; ctx.font = `800 13px ${FONT}`; ctx.textAlign = 'center'; ctx.letterSpacing = '2px'; ctx.fillText('THE 3AM HANDBOOK', 4, 58);
  ctx.restore();
  S(ell(-94, -238, 22, 17), '#23283A', { ink: INK, lw }); S(ell(78, -246, 22, 17), '#23283A', { ink: INK, lw });
  // head: an analog clock, stopped
  S('M-24-500L-20-458L20-458L24-500Z', '#12131C', { ink: INK, lw });
  S(ell(0, -592, 104, 104), lg(-90, -680, 90, -500, '#D7DAE2', '#8E94A6'), { ink: INK, lw });
  S(ell(0, -592, 88, 88), lg(0, -680, 0, -504, '#FAF7EC', '#E4DFCE'), { ink: INK, lw: lw * .8 });
  for (let i = 0; i < 12; i++) { const a2 = i * Math.PI / 6, r0 = i % 3 ? 76 : 68; S(`M${Math.sin(a2) * r0} ${-592 - Math.cos(a2) * r0}L${Math.sin(a2) * 82} ${-592 - Math.cos(a2) * 82}`, 0, { ink: '#22222C', lw: i % 3 ? 3 : 6 }); }
  S('M0-592L0-668', 0, { ink: '#14141C', lw: 7 }); S('M0-592L52-592', 0, { ink: '#14141C', lw: 10 }); S(ell(0, -592, 9, 9), RED, { ink: INK, lw: 2.6 });
  soft(ell(-34, -644, 34, 15, -.4), 'rgba(255,255,255,.8)', 5);
  ctx.restore();
}
