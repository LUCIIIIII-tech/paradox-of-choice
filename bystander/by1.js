// ================= bystander, part 1: people. A standing commuter seen from behind, drawn as a plate: anatomy first
// (8-head canon, metres), then clothes over it (jacket, pants, shoes, bag), then folds and seams, then shade, then a rim light.
// Feet at (x, y), s = px per metre. Everything is one smooth bezier contour per garment so nothing reads as tubes. =================

const SKINS = [['#e0b48e', '#b88660', '#7a5236'], ['#c8946a', '#9a6a46', '#5e3c24'], ['#d8a87e', '#aa7a54', '#6a4630']];
const PEOPLE_PAL = {
  jackets: ['#2a3040', '#3a3a3e', '#1e2a22', '#4a3a2a', '#2a2a2e', '#34405a', '#5a5a60', '#3a2a34'],
  pants: ['#1e2a44', '#2a2a2e', '#3a3a3e', '#2a3446', '#1a1a1e', '#4a4236'],
  hair: ['#0c0a0a', '#1a120e', '#0e0c0c', '#2a1c14']
};
// smooth closed outline from control points (Chaikin, n passes), as a Path2D
function SP(P, n = 3) { let Q = P.concat([P[0]]); for (let k = 0; k < n; k++) { const R = []; for (let i = 0; i < Q.length - 1; i++) R.push([Q[i][0] * .75 + Q[i + 1][0] * .25, Q[i][1] * .75 + Q[i + 1][1] * .25], [Q[i][0] * .25 + Q[i + 1][0] * .75, Q[i][1] * .25 + Q[i + 1][1] * .75]); R.push(R[0]); Q = R; }
  const p = new Path2D(); Q.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); p.closePath(); return p; }
// a person from behind, standing, weight on one leg. Units: metres scaled to a 1.7 m body; feet at (x, y); s = px per metre.
// o: {h, build 0..1, fem, hair 'short'|'pony'|'long'|'cap'|'hood', jacket, pants, shoe, bag 'back'|'sling', bagc, capc, turn -1..1, lit -1|1, rimc, skin 0..2, ph, cp (contrapposto 0..1)}
function personBack(x, y, s, t, o = {}) { const h = o.h || 1.68, bd = o.build === undefined ? .5 : o.build, fem = !!o.fem, lit = o.lit || -1, ph = o.ph || 0, sway = Math.sin(t * .6 + ph) * .004;
  g.save(); g.translate(x, y); g.scale(s * h / 1.7, s * h / 1.7); g.rotate(sway); g.lineJoin = 'round'; g.lineCap = 'round'; const k = 1.7 / (s * h);
  const Y = f => -1.7 * f, cp = o.cp === undefined ? 1 : o.cp, hip = .014 * cp;
  const shW = fem ? .172 : .19 + bd * .03, waW = fem ? .118 : .14 + bd * .025, hpW = fem ? .165 : .15 + bd * .02;
  const jc = o.jacket || '#2a3040', pc = o.pants || '#1e2a44', hc = o.hairc || '#0c0a0a', sk = SKINS[o.skin || 0], ink = '#06060a';
  const shade = (x0, x1) => lg(x0, 0, x1, 0, lit < 0 ? ['rgba(255,236,210,.18)', 'rgba(0,0,0,0)', 'rgba(0,0,0,.45)'] : ['rgba(0,0,0,.45)', 'rgba(0,0,0,0)', 'rgba(255,236,210,.18)']);
  const rc = o.rimc || '255,214,160', RIMG = lg(lit * .3, 0, lit * .05, 0, [`rgba(${rc},.95)`, `rgba(${rc},0)`]);
  const paint_ = (P, fill, x0, x1, extra) => { g.fillStyle = fill; g.fill(P); g.save(); g.clip(P); g.fillStyle = shade(x0, x1); g.fillRect(-.5, -2, 1, 2.1); if (extra) extra(); if (o.rim !== false) { g.globalCompositeOperation = 'screen'; g.strokeStyle = RIMG; g.lineWidth = 4.5 * k; g.stroke(P); } g.restore(); g.strokeStyle = ink; g.lineWidth = 2.2 * k; g.stroke(P); };
  const strokes = (n, x0, x1, y0, y1, seed, a) => { g.lineWidth = 1.2 * k; for (let i = 0; i < n; i++) { const xx = x0 + (x1 - x0) * hash(i * 1.7 + seed), yy = y0 + (y1 - y0) * hash(i * 4.3 + seed); g.strokeStyle = hash(i * 2.2 + seed) > .6 ? `rgba(255,255,255,${a * .5})` : `rgba(0,0,0,${a})`; g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx + .006, yy + .025); g.stroke(); } };
  // ---- legs (jeans): the weight leg straight, the free leg's knee a touch bent ----
  for (const sd of [-1, 1]) { const w8 = sd < 0 ? 1 : 0, dy = sd < 0 ? -hip : 0, kb = w8 ? 0 : .012;
    const pts = [[sd * .008, Y(.47) + dy], [sd * .016, Y(.38) + dy], [sd * (.028 + kb), Y(.29)], [sd * .034, Y(.21)], [sd * .044, Y(.12)], [sd * .05, Y(.06)],
      [sd * .108, Y(.055)], [sd * .118, Y(.13)], [sd * (.138 + kb * .5), Y(.21)], [sd * (.128 + kb), Y(.29)], [sd * .152, Y(.37)], [sd * (hpW + .008), Y(.47) + dy]];
    const L_ = SP(pts, 2); paint_(L_, pc, sd * .02, sd * .16, () => { g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1.6 * k; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(sd * .05, Y(.3) + i * .02); g.quadraticCurveTo(sd * .085, Y(.29) + i * .02, sd * .115, Y(.305) + i * .02); g.stroke(); }
      g.strokeStyle = 'rgba(255,255,255,.07)'; g.beginPath(); g.moveTo(sd * .085, Y(.47)); g.quadraticCurveTo(sd * .09, Y(.3), sd * .078, Y(.06)); g.stroke(); strokes(30, sd * .03, sd * .13, Y(.47), Y(.06), sd + ph, .14);
      g.strokeStyle = 'rgba(0,0,0,.3)'; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(sd * .055, Y(.075) + i * .012); g.lineTo(sd * .1, Y(.07) + i * .012); g.stroke(); } });
    // the shoe from behind: rounded heel counter, sole band, a heel tab
    const S_ = SP([[sd * .045, Y(.06)], [sd * .04, -.02], [sd * .05, -.004], [sd * .078, 0], [sd * .105, -.004], [sd * .118, -.02], [sd * .112, Y(.06)]], 2);
    g.fillStyle = o.shoe || '#e8e4dc'; g.fill(S_); g.save(); g.clip(S_); g.fillStyle = shade(sd * .04, sd * .12); g.fillRect(-.3, Y(.08), .6, .2); g.fillStyle = '#c8c4bc'; g.fillRect(-.3, -.016, .6, .016); g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(sd * .074, Y(.065), .01 * sd, .03); g.restore(); g.strokeStyle = ink; g.lineWidth = 2 * k; g.stroke(S_); }
  // ---- backpack behind the arms ----
  if (o.bag === 'back') { const B = SP([[-.15, Y(.8)], [.15, Y(.8)], [.165, Y(.66)], [.155, Y(.56)], [-.155, Y(.56)], [-.165, Y(.66)]], 2); paint_(B, o.bagc || '#1a1a1e', -.16, .16, () => { g.strokeStyle = 'rgba(255,255,255,.14)'; g.lineWidth = 2 * k; g.beginPath(); g.moveTo(-.13, Y(.75)); g.quadraticCurveTo(0, Y(.77), .13, Y(.75)); g.stroke(); g.strokeStyle = 'rgba(0,0,0,.5)'; g.strokeRect(-.1, Y(.67), .2, .14); strokes(30, -.15, .15, Y(.8), Y(.56), 7, .12); }); }
  // ---- torso (jacket): the trapezius slope from the neck, shoulder caps, ribcage, waist, hips, hem ----
  const T_ = SP([[-.06, Y(.865)], [-.12, Y(.85)], [-shW + .02, Y(.825)], [-shW, Y(.8)], [-shW + .01, Y(.74)], [-waW - .02, Y(.66)], [-waW, Y(.6)], [-hpW - .005, Y(.5)], [-hpW, Y(.465) - hip], [0, Y(.46)], [hpW, Y(.465)], [hpW + .005, Y(.5)], [waW, Y(.6)], [waW + .02, Y(.66)], [shW - .01, Y(.74)], [shW, Y(.8)], [shW - .02, Y(.825)], [.12, Y(.85)], [.06, Y(.865)]], 3);
  if (o.bag !== 'back') paint_(T_, jc, -shW, shW, () => { g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 1.8 * k; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * .05, Y(.82)); g.quadraticCurveTo(sd * .11, Y(.74), sd * .085, Y(.62)); g.stroke(); g.beginPath(); g.moveTo(sd * .12, Y(.78)); g.quadraticCurveTo(sd * .15, Y(.74), sd * .14, Y(.69)); g.stroke(); }
    g.beginPath(); g.moveTo(0, Y(.86)); g.lineTo(0, Y(.46)); g.stroke(); g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(-.3, Y(.485) - hip, .6, .025); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(-.07, Y(.875), .14, .03); strokes(60, -shW, shW, Y(.85), Y(.47), ph, .16); });
  else { g.save(); g.clip(T_); g.fillStyle = jc; g.fillRect(-.4, Y(.9), .8, Y(.44) - Y(.9)); g.restore(); const B = SP([[-.15, Y(.8)], [.15, Y(.8)], [.165, Y(.66)], [.155, Y(.56)], [-.155, Y(.56)], [-.165, Y(.66)]], 2); paint_(B, o.bagc || '#1a1a1e', -.16, .16, () => { g.strokeStyle = 'rgba(255,255,255,.14)'; g.lineWidth = 2 * k; g.beginPath(); g.moveTo(-.13, Y(.75)); g.quadraticCurveTo(0, Y(.77), .13, Y(.75)); g.stroke(); g.strokeStyle = 'rgba(0,0,0,.5)'; g.strokeRect(-.1, Y(.67), .2, .14); strokes(30, -.15, .15, Y(.8), Y(.56), 7, .12); }); g.strokeStyle = ink; g.lineWidth = 2.2 * k; g.stroke(T_); }
  if (o.bag === 'sling') { g.strokeStyle = '#2a1a10'; g.lineWidth = .022; g.beginPath(); g.moveTo(.1, Y(.855)); g.lineTo(-.15, Y(.55)); g.stroke(); g.strokeStyle = ink; g.lineWidth = 1.4 * k; g.stroke(); const SB = SP([[-.25, Y(.57)], [-.1, Y(.57)], [-.095, Y(.49)], [-.255, Y(.49)]], 1); paint_(SB, '#3a2416', -.25, -.1); }
  // ---- arms: shoulder cap, upper arm, elbow, forearm, cuff; each its own shape over the torso edge ----
  for (const sd of [-1, 1]) { const A = SP([[sd * (shW - .03), Y(.83)], [sd * (shW + .015), Y(.805)], [sd * (shW + .03), Y(.74)], [sd * (shW + .035), Y(.66)], [sd * (shW + .03), Y(.6)], [sd * (shW + .02), Y(.53)], [sd * (shW - .01), Y(.505)],
      [sd * (shW - .055), Y(.51)], [sd * (shW - .05), Y(.58)], [sd * (shW - .045), Y(.645)], [sd * (shW - .04), Y(.72)], [sd * (shW - .05), Y(.78)]], 3);
    paint_(A, jc, sd * (shW - .06), sd * (shW + .04), () => { g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1.6 * k; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(sd * (shW - .045), Y(.65) + i * .018); g.quadraticCurveTo(sd * (shW - .005), Y(.645) + i * .018, sd * (shW + .03), Y(.655) + i * .018); g.stroke(); }
      g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(-.5, Y(.525), 1, .02); strokes(20, sd * (shW - .05), sd * (shW + .03), Y(.82), Y(.51), sd * 3 + ph, .16); });
    if (o.bag === 'back') { const ST = SP([[sd * .06, Y(.86)], [sd * .1, Y(.845)], [sd * .125, Y(.76)], [sd * .12, Y(.66)], [sd * .095, Y(.66)], [sd * .098, Y(.76)], [sd * .078, Y(.83)]], 2); paint_(ST, o.bagc || '#1a1a1e', -.2, .2); }
    // the hand below the cuff: back of the hand turned a little in, fingers loosely together and curled
    const hx = sd * (shW - .015), hy = Y(.505); const HP = SP([[hx - sd * .028, hy], [hx + sd * .028, hy], [hx + sd * .034, hy + .03], [hx + sd * .033, hy + .065], [hx + sd * .03, hy + .09], [hx + sd * .022, hy + .1], [hx + sd * .016, hy + .092], [hx + sd * .01, hy + .104], [hx + sd * .003, hy + .096], [hx - sd * .004, hy + .106], [hx - sd * .011, hy + .095], [hx - sd * .018, hy + .1], [hx - sd * .026, hy + .085], [hx - sd * .036, hy + .06], [hx - sd * .044, hy + .05], [hx - sd * .04, hy + .03]], 1);
    g.fillStyle = lg(hx - .035, 0, hx + .035, 0, lit * sd < 0 ? [sk[0], sk[1], sk[2]] : [sk[2], sk[1], sk[0]]); g.fill(HP); g.save(); g.clip(HP); g.strokeStyle = 'rgba(90,50,30,.55)'; g.lineWidth = 1.2 * k;
    for (let i = 0; i < 3; i++) { const fx = hx - sd * .014 + sd * i * .013; g.beginPath(); g.moveTo(fx, hy + .062); g.quadraticCurveTo(fx + sd * .002, hy + .08, fx - sd * .001, hy + .098); g.stroke(); } g.beginPath(); g.moveTo(hx - sd * .026, hy + .04); g.quadraticCurveTo(hx - sd * .034, hy + .055, hx - sd * .04, hy + .052); g.stroke(); for (let i = 0; i < 4; i++) { g.fillStyle = 'rgba(255,230,200,.3)'; g.beginPath(); g.ellipse(hx - sd * .02 + sd * i * .013, hy + .058, .005, .003, 0, 0, TAU); g.fill(); }
    g.beginPath(); g.moveTo(hx - sd * .028, hy + .052); g.quadraticCurveTo(hx, hy + .045, hx + sd * .03, hy + .055); g.stroke(); g.fillStyle = 'rgba(255,230,200,.25)'; g.beginPath(); g.ellipse(hx, hy + .025, .02, .012, 0, 0, TAU); g.fill(); g.restore(); g.strokeStyle = '#1a0e06'; g.lineWidth = 1.8 * k; g.stroke(HP); }
  // ---- neck and head: the back of the skull (wide at the crown, narrowing to the jaw), small ears, then the hair ----
  const tu = o.turn || 0, NK = SP([[-.045, Y(.86)], [-.04, Y(.89)], [.04, Y(.89)], [.045, Y(.86)], [.06, Y(.845)], [-.06, Y(.845)]], 2); g.fillStyle = lg(0, Y(.9), 0, Y(.84), [sk[2], sk[1]]); g.fill(NK); g.strokeStyle = '#1a0e06'; g.lineWidth = 1.6 * k; g.stroke(NK);
  const hd = [[0, Y(1.0)], [.055, Y(.997)], [.08, Y(.975)], [.088, Y(.945)], [.084, Y(.915)], [.07, Y(.895)], [.05, Y(.882)], [-.05, Y(.882)], [-.07, Y(.895)], [-.084, Y(.915)], [-.088, Y(.945)], [-.08, Y(.975)], [-.055, Y(.997)]].map(q => [q[0] + tu * .01, q[1]]);
  const hair = o.hair || 'short';
  if (hair !== 'hood') for (const sd of [-1, 1]) { const ex = sd * .084 + tu * .015; const EP = SP([[ex, Y(.935)], [ex + sd * .016, Y(.93)], [ex + sd * .018, Y(.912)], [ex + sd * .008, Y(.9)], [ex, Y(.905)]], 2); g.fillStyle = sk[1]; g.fill(EP); g.strokeStyle = '#1a0e06'; g.lineWidth = 1.4 * k; g.stroke(EP); g.strokeStyle = 'rgba(80,40,24,.6)'; g.beginPath(); g.moveTo(ex + sd * .006, Y(.928)); g.quadraticCurveTo(ex + sd * .013, Y(.918), ex + sd * .006, Y(.906)); g.stroke(); }
  const HD = SP(hd, 3); g.fillStyle = sk[1]; g.fill(HD);
  if (hair === 'hood') { const HO = SP([[-.12, Y(.83)], [-.115, Y(.93)], [-.07, Y(1.01)], [0, Y(1.025)], [.07, Y(1.01)], [.115, Y(.93)], [.12, Y(.83)]], 3); paint_(HO, jc, -.12, .12, () => { g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1.6 * k; g.beginPath(); g.moveTo(0, Y(1.02)); g.lineTo(0, Y(.85)); g.stroke(); strokes(30, -.11, .11, Y(1.0), Y(.84), 5, .16); }); }
  else { const hb = hair === 'cap' ? .905 : .893, HR = SP(hd.slice(0, 6).concat([[.068 + tu * .01, Y(hb)], [-.068 + tu * .01, Y(hb)]], hd.slice(8)), 3);
    g.save(); g.clip(HD); g.fillStyle = hc; g.fill(HR); g.save(); g.clip(HR); g.lineWidth = 1.2 * k; for (let i = 0; i < 90; i++) { const a = -Math.PI + i / 89 * Math.PI, sx = Math.cos(a) * .088; g.strokeStyle = hash(i * 3.1) > .72 ? 'rgba(130,104,86,.4)' : 'rgba(0,0,0,.55)'; g.beginPath(); g.moveTo(sx * .2, Y(1.0)); g.quadraticCurveTo(sx * .85, Y(.97), sx * 1.05, Y(hb) + .002); g.stroke(); } g.restore();
    g.strokeStyle = hc; g.lineWidth = 1.4 * k; for (let i = 0; i < 24; i++) { const xx = -.066 + i / 23 * .132; g.beginPath(); g.moveTo(xx, Y(hb) - .006); g.lineTo(xx + (hash(i) - .5) * .006, Y(hb) + .006 + .004 * hash(i * 2)); g.stroke(); } g.restore();
    g.strokeStyle = ink; g.lineWidth = 2 * k; g.stroke(HD);
    if (hair === 'pony') { const sw2 = Math.sin(t * 1.3 + ph) * .008; const PT = SP([[-.022, Y(.955)], [-.04 + sw2, Y(.9)], [-.03 + sw2, Y(.84)], [-.004 + sw2 * 1.5, Y(.8)], [.018 + sw2, Y(.84)], [.035, Y(.9)], [.022, Y(.955)]], 3); g.fillStyle = hc; g.fill(PT); g.save(); g.clip(PT); g.lineWidth = 1.2 * k; for (let i = 0; i < 14; i++) { g.strokeStyle = i < 4 ? 'rgba(130,104,86,.45)' : 'rgba(0,0,0,.5)'; g.beginPath(); g.moveTo(-.02 + i * .003, Y(.95)); g.quadraticCurveTo(-.03 + i * .004 + sw2, Y(.87), -.006 + i * .0015 + sw2 * 1.5, Y(.8)); g.stroke(); } g.restore(); g.strokeStyle = ink; g.lineWidth = 1.6 * k; g.stroke(PT);
      g.fillStyle = '#5a1a2a'; g.beginPath(); g.ellipse(0, Y(.955), .026, .009, 0, 0, TAU); g.fill(); }
    if (hair === 'long') { const LH = SP([[-.088, Y(.95)], [-.1, Y(.88)], [-.11, Y(.8)], [-.1, Y(.74)], [0, Y(.735)], [.1, Y(.74)], [.11, Y(.8)], [.1, Y(.88)], [.088, Y(.95)], [.06, Y(.99)], [-.06, Y(.99)]], 3); g.fillStyle = hc; g.fill(LH); g.save(); g.clip(LH); g.lineWidth = 1.2 * k; for (let i = 0; i < 50; i++) { const xx = -.1 + i * .004; g.strokeStyle = hash(i) > .72 ? 'rgba(130,104,86,.4)' : 'rgba(0,0,0,.45)'; g.beginPath(); g.moveTo(xx * .5, Y(.99)); g.bezierCurveTo(xx * 1.1, Y(.92), xx * 1.05, Y(.82), xx, Y(.74)); g.stroke(); } g.restore(); g.strokeStyle = ink; g.lineWidth = 1.8 * k; g.stroke(LH); }
    if (hair === 'cap') { const CP = SP([[-.091, Y(.93)], [-.088, Y(.985)], [-.05, Y(1.012)], [0, Y(1.02)], [.05, Y(1.012)], [.088, Y(.985)], [.091, Y(.93)]], 3); paint_(CP, o.capc || '#1a2a4a', -.09, .09, () => { g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1.4 * k; for (const sx of [-.05, 0, .05]) { g.beginPath(); g.moveTo(sx * .3, Y(1.018)); g.quadraticCurveTo(sx, Y(.99), sx * 1.1, Y(.935)); g.stroke(); } });
      g.fillStyle = 'rgba(0,0,0,.55)'; g.beginPath(); g.roundRect(-.032, Y(.945), .064, .016, .005); g.fill(); } }
  // ---- rim light on the lit edge ----
  if (o.rim !== false) { g.save(); g.globalCompositeOperation = 'screen'; const rc = o.rimc || '255,214,160', rg_ = lg(lit * .25, 0, 0, 0, [`rgba(${rc},.95)`, `rgba(${rc},0)`]);
    for (const P of [HD]) { g.save(); g.clip(P); g.strokeStyle = rg_; g.lineWidth = 4 * k; g.stroke(P); g.restore(); } g.restore(); }
  g.restore(); }

// ---- skin plate helpers: fill a closed outline with a 3-tone gradient, then interior lines, then the ink edge ----
function skinFill(P, sk, x0, y0, x1, y1) { g.fillStyle = lg(x0, y0, x1, y1, [sk[0], sk[1], sk[2]]); g.fill(P); }
function inkLine(pts, w = 1.6, c = 'rgba(90,50,30,.55)') { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); pts.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke(); }
function nailAt(x, y, a, w, h) { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.ellipse(0, 0, w, h, 0, 0, TAU); g.fillStyle = 'rgba(246,222,210,.85)'; g.fill(); g.strokeStyle = 'rgba(110,64,50,.55)'; g.lineWidth = 1.2; g.stroke(); g.fillStyle = 'rgba(255,255,255,.45)'; g.beginPath(); g.ellipse(-w * .2, -h * .3, w * .4, h * .2, 0, 0, TAU); g.fill(); g.restore(); }
// ---- a hand lying palm down on the floor, limp. One outline: wrist, the back of the hand, four fingers lying together, tips curled to the floor. Fingers point to +x. ----
function limpHand(x, y, s, t, o = {}) { const sk = SKINS[o.skin || 1]; g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s);
  g.fillStyle = 'rgba(0,0,0,.5)'; g.beginPath(); g.ellipse(50, 30, 190, 46, 0, 0, TAU); g.fill();
  const SL = SP([[-440, -70], [-200, -78], [-70, -60], [-58, 0], [-66, 62], [-200, 80], [-440, 90]], 2); g.fillStyle = lg(0, -78, 0, 90, ['#3a4258', '#22283a', '#10141e']); g.fill(SL);
  g.save(); g.clip(SL); for (let k = 0; k < 6; k++) inkLine([[-420 + k * 62, -76], [-396 + k * 62, 0], [-424 + k * 66, 90]], 3, 'rgba(0,0,0,.4)'); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(-100, -90, 40, 190); g.restore(); g.strokeStyle = '#05050a'; g.lineWidth = 3; g.stroke(SL);
  // the thumb, under and to the near side
  const TH = SP([[-10, 34], [30, 40], [62, 58], [80, 72], [78, 84], [60, 86], [24, 70], [-14, 56]], 2); skinFill(TH, sk, 0, 30, 0, 90); g.save(); g.clip(TH); inkLine([[46, 52], [44, 72]], 1.4); g.restore(); nailAt(70, 76, .6, 9, 6); g.strokeStyle = '#24140a'; g.lineWidth = 2.4; g.stroke(TH);
  // the hand: one contour, fingers together, notches between the tips
  const H = SP([[-60, -40], [0, -48], [60, -50], [104, -50], [146, -48], [162, -40], [162, -28], [148, -22], [132, -20], [150, -16], [172, -10], [178, 0], [170, 10], [150, 12], [134, 12], [150, 16], [166, 24], [166, 36], [152, 40], [134, 38], [146, 46], [144, 56], [128, 58], [100, 56], [60, 52], [10, 48], [-60, 44]], 1);
  skinFill(H, sk, 0, -50, 0, 54); g.save(); g.clip(H);
  inkLine([[132, -20], [104, -20], [80, -18]], 2.6, 'rgba(70,36,20,.8)'); inkLine([[134, 12], [108, 10], [82, 6]], 2.6, 'rgba(70,36,20,.8)'); inkLine([[134, 38], [108, 36], [80, 30]], 2.6, 'rgba(70,36,20,.8)');      // where the fingers press together
  for (const [x0, y0, y1] of [[118, -44, -26], [126, -22, 4], [122, 8, 30], [116, 34, 52]]) { inkLine([[x0, y0], [x0 + 4, (y0 + y1) / 2], [x0, y1]], 1.3, 'rgba(90,50,30,.4)'); inkLine([[x0 + 24, y0 + 2], [x0 + 27, (y0 + y1) / 2], [x0 + 24, y1 - 2]], 1.2, 'rgba(90,50,30,.35)'); }   // joint creases
  for (const [kx, ky] of [[84, -36], [88, -10], [86, 16], [80, 40]]) { g.fillStyle = 'rgba(255,232,205,.24)'; g.beginPath(); g.ellipse(kx, ky, 12, 8, 0, 0, TAU); g.fill(); }                                                    // knuckles catching light
  inkLine([[-50, -20], [20, -24], [78, -34]], 2.4, 'rgba(110,64,40,.3)'); inkLine([[-50, 0], [24, -2], [84, -8]], 2.4, 'rgba(110,64,40,.3)'); inkLine([[-50, 20], [24, 18], [82, 20]], 2.4, 'rgba(110,64,40,.3)');   // tendons
  inkLine([[-58, 8], [-20, -4], [12, 14], [40, 4]], 4, 'rgba(70,90,130,.25)');                                                                                                                              // a vein
  g.fillStyle = lg(0, -50, 0, 54, ['rgba(255,232,205,.18)', 'rgba(0,0,0,0)', 'rgba(0,0,0,.3)']); g.fillRect(-70, -60, 260, 120); g.restore();
  nailAt(154, -34, .2, 9, 6.5); nailAt(168, -2, .1, 9, 6.5); nailAt(158, 28, 0, 8.5, 6); nailAt(138, 50, -.1, 7.5, 5.5);
  g.strokeStyle = '#24140a'; g.lineWidth = 2.6; g.stroke(H); g.restore(); }
// ---- the pointing hand, seen from the thumb side: a fist with the index straight out, the thumb lying across the curled middle finger. Points along +x. ----
function pointHand(x, y, s, ang, t, o = {}) { const sk = SKINS[o.skin || 0]; g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
  const SL = SP([[-520, -96], [-260, -100], [-112, -76], [-96, 10], [-104, 96], [-260, 120], [-520, 130]], 2); g.fillStyle = lg(0, -100, 0, 130, ['#5a5e70', '#2a2e3a', '#14161e']); g.fill(SL);
  g.save(); g.clip(SL); for (let k = 0; k < 7; k++) inkLine([[-500 + k * 64, -96], [-470 + k * 64, 10], [-500 + k * 66, 130]], 4, 'rgba(0,0,0,.4)'); g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(-160, -110, 64, 250); g.restore(); g.strokeStyle = '#05050a'; g.lineWidth = 3.5; g.stroke(SL);
  // the fist and the index in one outline
  const H = SP([[-96, -52], [-20, -62], [40, -60], [110, -52], [180, -44], [204, -40], [214, -30], [206, -20], [180, -16], [110, -14], [82, -12], [96, 4], [96, 24], [84, 36], [88, 50], [82, 66], [68, 76], [70, 88], [60, 100], [40, 106], [0, 108], [-50, 100], [-96, 84]], 2);
  skinFill(H, sk, 0, -62, 0, 108); g.save(); g.clip(H);
  inkLine([[82, -12], [66, -6]], 1.8); inkLine([[84, 36], [62, 34], [40, 38]], 1.8); inkLine([[68, 76], [48, 72], [24, 76]], 1.8);                         // the curled fingers' edges against each other
  for (const jx of [118, 168]) { inkLine([[jx, -50], [jx + 3, -32], [jx, -16]], 1.4); inkLine([[jx + 5, -48], [jx + 8, -32], [jx + 5, -18]], 1.1, 'rgba(90,50,30,.35)'); }   // index joints
  inkLine([[90, 2], [80, 18], [86, 32]], 1.4, 'rgba(90,50,30,.4)'); inkLine([[80, 44], [72, 58], [76, 70]], 1.4, 'rgba(90,50,30,.4)');                         // curled middle-joint creases
  g.fillStyle = 'rgba(255,232,205,.3)'; g.beginPath(); g.ellipse(150, -42, 60, 6, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(40, -50, 50, 8, 0, 0, TAU); g.fill();      // light along the top edge
  g.fillStyle = lg(0, -62, 0, 108, ['rgba(0,0,0,0)', 'rgba(0,0,0,0)', 'rgba(0,0,0,.32)']); g.fillRect(-100, -70, 320, 190); g.restore();
  nailAt(196, -38, 0, 12, 6); g.strokeStyle = '#24140a'; g.lineWidth = 2.8; g.stroke(H);
  // the thumb on top, tip resting against the middle finger's middle joint
  const TH = SP([[-40, -10], [10, -24], [52, -18], [76, -8], [80, 4], [70, 10], [40, 10], [0, 14], [-40, 20]], 2); skinFill(TH, sk, 0, -24, 0, 20); g.save(); g.clip(TH); inkLine([[28, -18], [26, 10]], 1.4); g.fillStyle = 'rgba(255,232,205,.3)'; g.beginPath(); g.ellipse(20, -16, 34, 4, 0, 0, TAU); g.fill(); g.restore();
  nailAt(68, -6, .1, 10, 6); g.strokeStyle = '#24140a'; g.lineWidth = 2.4; g.stroke(TH);
  g.restore(); }

