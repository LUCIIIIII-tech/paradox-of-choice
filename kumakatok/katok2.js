// ================= kumakatok, part 2: three close-ups at the door.
// gapShot: camera on the floor, 10 cm up, 1 m from the door: the light strip, the boots outside, the ID card slid in under the door.
// peepView: the porch through the door viewer, an equidistant fisheye of a flat render.
// chainShot: the door open a crack on its chain, pushed from outside until the chain goes taut. =================

// ---- floor-level projection: camera 5 cm off the floor, the door 0.6 m away; the gap under it is 2 cm ----
const FH_ = .05, HOR_ = 860, FOC_ = 1400, GAPH = .02, DZ = .6;
const fp = (X, Z, Y = 0) => [540 + FOC_ * X / Z, HOR_ + FOC_ * (FH_ - Y) / Z];
// the ID card texture: white PVC, orange header, a photo of a man in a cap (in shadow), name lines, barcode, number
const CARDC = paint(mk(856, 540), (w, h) => { rr(0, 0, w, h, 34); g.fillStyle = '#f2efe6'; g.fill(); g.save(); rr(0, 0, w, h, 34); g.clip();
  g.fillStyle = lg(0, 0, w, 0, ['#e86a14', '#f08a2a']); g.fillRect(0, 0, w, 120); g.fillStyle = '#fff'; g.font = '64px Anton'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('SERVICE PERSONNEL', 40, 64);
  rr(40, 160, 230, 300, 10); g.fillStyle = '#8aa0b8'; g.fill(); g.fillStyle = '#1a2230'; g.beginPath(); g.ellipse(155, 290, 64, 76, 0, 0, TAU); g.fill(); g.beginPath(); g.moveTo(40, 460); g.quadraticCurveTo(155, 330, 270, 460); g.fill();
  g.fillStyle = '#10141c'; rr(85, 210, 140, 44, 20); g.fill(); rr(70, 240, 190, 22, 10); g.fill();                                                                     // the cap on the photo
  g.fillStyle = '#2a2a2a'; g.font = '40px Anton'; g.fillText('PANGALAN', 310, 190); for (let i = 0; i < 3; i++) { g.fillStyle = 'rgba(40,40,40,.75)'; g.fillRect(310, 240 + i * 52, 440 - i * 90, 18); }
  g.font = '34px Anton'; g.fillStyle = '#2a2a2a'; g.fillText('ID NO. 0482-1173', 310, 410); for (let i = 0; i < 46; i++) { g.fillStyle = '#111'; g.fillRect(310 + i * 10 + (hash(i) > .5 ? 2 : 0), 440, hash(i * 3) > .5 ? 6 : 3, 70); }
  g.fillStyle = 'rgba(0,0,0,.06)'; for (let i = 0; i < 300; i++) g.fillRect(hash(i * 1.3) * w, hash(i * 2.9) * h, 2, 2); g.restore();
  rr(w / 2 - 50, 20, 100, 22, 11); g.fillStyle = 'rgba(0,0,0,.6)'; g.fill(); });
// the card on the floor: slid in under the door with friction, spinning a little
function floorCard(t, t0) { const u = Math.max(0, t - t0), d = .42 * (1 - Math.exp(-4.4 * u)), rot = .5 * (1 - Math.exp(-4 * u)) - .1;
  const cz = DZ + .05 - d * .6, cx = -.03 + d * .08, hw = .0428, hd = .027, c = Math.cos(rot), s = Math.sin(rot);
  const P = (a, b) => fp(cx + a * c - b * s, cz + a * s + b * c); const A = P(-hw, hd), B = P(hw, hd), C = P(-hw, -hd);   // far edge is +b (toward the door)
  g.save(); g.transform((B[0] - A[0]) / 856, (B[1] - A[1]) / 856, (C[0] - A[0]) / 540, (C[1] - A[1]) / 540, A[0], A[1]);
  g.fillStyle = 'rgba(0,0,0,.5)'; rr(10, 30, 856, 540, 34); g.fill(); g.drawImage(CARDC, 0, 0); g.fillStyle = lg(0, 0, 856, 540, ['rgba(255,220,170,.35)', 'rgba(255,220,170,0)', 'rgba(0,0,0,.25)']); rr(0, 0, 856, 540, 34); g.fill(); g.restore(); }
// the door's bottom rail and the panel above it, painted once (horizontal grain, kick scuffs, the bevel of the panel moulding)
const GAPDOOR = paint(mk(1600, 1000), (w, h) => { woodPiece(0, 0, 1600, 560, 1, 21); raisedPanel(120, -200, 640, 700, 24); raisedPanel(840, -200, 640, 700, 25); woodPiece(0, 560, 1600, 440, 0, 22);
  line([[0, 560], [1600, 560]], 3, 'rgba(10,3,0,.7)'); line([[0, 564], [1600, 564]], 2, 'rgba(255,220,170,.25)');
  for (let i = 0; i < 90; i++) { const sx = hash(i * 3.3) * 1600, sy = 760 + hash(i * 5.1) * 220; line([[sx, sy], [sx + 14 + 50 * hash(i), sy + (hash(i * 7) - .5) * 12]], 2 + 3 * hash(i * 2), `rgba(${hash(i * 9) > .5 ? '220,190,150' : '20,8,2'},.45)`); }
  g.fillStyle = lg(0, 940, 0, 1000, ['rgba(0,0,0,0)', 'rgba(0,0,0,.55)']); g.fillRect(0, 940, 1600, 60); });
// a work boot's toe seen through the gap: rubber sole, the toe cap, the welt stitching; X across, Z its tip's distance
function gapBoot(X, Z, wd, ang = 0) { const n = 24, P = []; for (let i = 0; i <= n; i++) { const a = Math.PI * i / n, bx = X + Math.cos(a) * wd / 2, bz = Z + .02 + Math.sin(a) * -.02 + .14 * (1 - Math.sin(a)) * 0; P.push(fp(bx, Z + .05 - Math.sin(a) * .05, 0)); }
  const [lx, ly] = fp(X - wd / 2, Z + .25, 0), [rx, ry] = fp(X + wd / 2, Z + .25, 0);
  // the sole: a dark band on the porch floor
  g.beginPath(); g.moveTo(lx, ly); P.forEach(p => g.lineTo(p[0], p[1])); g.lineTo(rx, ry); g.closePath(); g.fillStyle = '#121010'; g.fill();
  // the upper above the sole, rising out of the gap
  g.beginPath(); g.moveTo(lx, fp(0, Z + .25, .05)[1]); P.forEach(p => g.lineTo(p[0], p[1] - FOC_ * .012 / Z)); g.lineTo(rx, fp(0, Z + .25, .05)[1]); g.closePath(); g.fillStyle = lg(lx, 0, rx, 0, ['#0a0806', '#2a2018', '#4a3a2a', '#1a140e']); g.fill();
  g.strokeStyle = 'rgba(200,170,120,.35)'; g.lineWidth = 2; g.setLineDash([6, 6]); g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p[0], p[1] - FOC_ * .006 / Z) : g.moveTo(p[0], p[1] - FOC_ * .006 / Z)); g.stroke(); g.setLineDash([]);
  g.fillStyle = 'rgba(255,230,190,.3)'; const m = P[Math.round(n * .35)]; ell(m[0], m[1] - FOC_ * .02 / Z, 30, 8, -.2); g.fill(); }
// the shot from the floor
function gapShot(t, o = {}) { const sh = Math.sin(t * 1.3) * .004 - (o.back || 0) * .05, f = flick(t * .5);
  g.fillStyle = '#0c0a0a'; g.fillRect(-400, -400, 1900, 2800);
  const gy0 = fp(0, DZ, GAPH)[1], gy1 = fp(0, DZ, 0)[1];
  // outside, through the gap: the porch's concrete, bright under the bulb, receding; the boots on it
  g.save(); g.beginPath(); g.rect(-400, gy0, 1900, gy1 - gy0 + 1); g.clip();
  g.fillStyle = lg(0, gy0, 0, gy1, ['#f8e8c8', '#e8c890', '#c8a070']); g.fillRect(-400, gy0, 1900, gy1 - gy0); speckle(-400, gy0, 1900, gy1 - gy0, 3);
  gapBoot(-.07 + sh, DZ + .1, .11); gapBoot(.08 + sh * .7, DZ + .12, .105); g.restore();
  // the door above
  g.drawImage(GAPDOOR, 540 - 800, gy0 - 1000, 1600, 1000);
  // the floor toward us: glazed tiles, grout to the vanishing point, the strip of light mirrored on the glaze
  g.fillStyle = lg(0, gy1, 0, 2300, ['#6a5e50', '#4a4038', '#241e1a']); g.fillRect(-400, gy1, 1900, 2400);
  g.save(); g.beginPath(); g.rect(-400, gy1, 1900, 2400); g.clip();
  g.globalCompositeOperation = 'screen'; g.fillStyle = lg(0, gy1, 0, gy1 + 260, [`rgba(255,220,170,${.45 * f})`, 'rgba(255,200,140,0)']); g.fillRect(-400, gy1, 1900, 260); g.globalCompositeOperation = 'source-over';
  for (let i = -10; i <= 10; i++) { const a = fp(i * .3 + .12, DZ), b = fp(i * .3 + .12, .02); line([a, b], 3, 'rgba(18,14,10,.8)'); }
  for (const z of [.3, .1, .045]) { const y = fp(0, z)[1]; line([[-400, y], [1500, y]], 2 + .12 / z, 'rgba(18,14,10,.75)'); }
  speckle(-400, gy1, 1900, 1100, 91);
  for (let i = 0; i < 26; i++) { const [x, y] = fp(-.3 + hash(i * 3.3) * .6, .1 + hash(i * 5.5) * .45); g.fillStyle = `rgba(255,240,220,${.04 + .04 * hash(i)})`; ell(x, y, 40 + 60 * hash(i * 2), 5); g.fill(); }
  for (let i = 0; i < 4; i++) { const [x, y] = fp(-.3 + hash(i * 3.3) * .6, DZ - .03 - hash(i * 5.5) * .05); g.fillStyle = 'rgba(160,150,140,.5)'; for (let k = 0; k < 16; k++) { ell(x + (hash(k + i) - .5) * 50, y + (hash(k * 2 + i) - .5) * 10, 10, 3); g.fill(); } }   // dust bunnies against the door
  g.restore();
  // the boots' shadows thrown in by the porch light, fanning toward us
  for (const [X, wd] of [[-.07 + sh, .11], [.08 + sh * .7, .105]]) { const a = fp(X - wd / 2, DZ), b = fp(X + wd / 2, DZ), c = fp(X * 2.2 + wd * .9, .12), d = fp(X * 2.2 - wd * .9, .12);
    poly([a, b, c, d]); g.fillStyle = lg(0, a[1], 0, c[1], ['rgba(6,4,2,.8)', 'rgba(6,4,2,.35)', 'rgba(6,4,2,0)']); g.fill(); }
  if (o.card !== undefined) floorCard(t, o.card);
  L(540, gy1, 800, '255,200,130', 1, .25); L(540, gy1 + 600, 900, null, .5); }

// ---- the porch, flat, for the viewer. The man stands ~60 cm out: cap, a utility polo, lanyard and ID, a clipboard. The porch bulb is above the door,
// so the cap's brim throws his face into shadow down to the chin. ----
const OUTC = mk(1000, 1000), OUTG = OUTC.getContext('2d');
function porchFlat(t, o = {}) { const old = g; g = OUTG; g.setTransform(1, 0, 0, 1, 0, 0); const br = Math.sin(t * 1.6) * 3, look = o.look || 0;
  g.fillStyle = lg(0, 0, 0, 1000, ['#0a0c14', '#141824', '#2a2620']); g.fillRect(0, 0, 1000, 1000);
  // the gate and the street lamp far behind him
  for (let i = 0; i < 11; i++) { rr(20 + i * 92, 300, 14, 520, 4); g.fillStyle = '#1a2420'; g.fill(); } g.fillStyle = '#121a16'; g.fillRect(0, 330, 1000, 16); g.fillRect(0, 700, 1000, 16);
  g.fillStyle = rg(820, 170, 4, 140, ['rgba(255,190,110,.9)', 'rgba(255,170,90,.2)', 'rgba(0,0,0,0)']); g.fillRect(660, 20, 320, 300); circ(820, 170, 10, '#fff0c8');
  // porch floor
  g.fillStyle = lg(0, 760, 0, 1000, ['#5a5248', '#7a6e5e']); g.fillRect(0, 760, 1000, 240); speckle(0, 760, 1000, 240, 5);
  // him
  g.save(); g.translate(500 + Math.sin(t * .7) * 6, 120 + br); g.rotate(look * .06);
  const body = new Path2D(); body.moveTo(150, 980); body.bezierCurveTo(150, 640, 170, 560, 260, 520); body.quadraticCurveTo(320, 480, 360, 470); body.lineTo(-360, 470); body.quadraticCurveTo(-320, 480, -260, 520); body.bezierCurveTo(-170, 560, -150, 640, -150, 980);
  g.translate(0, 0); const sh = new Path2D(); sh.moveTo(-430, 1000); sh.bezierCurveTo(-420, 640, -360, 520, -200, 480); sh.lineTo(200, 480); sh.bezierCurveTo(360, 520, 420, 640, 430, 1000); sh.closePath();
  g.fillStyle = lg(-430, 0, 430, 0, ['#1e2838', '#4a5a72', '#5a6c86', '#2a3446']); g.fill(sh); g.save(); g.clip(sh); grain(-430, 470, 860, 530, 600, 'rgba(10,14,22,A)', 1, 3);
  for (let k = 0; k < 6; k++) { g.strokeStyle = 'rgba(10,14,24,.4)'; g.lineWidth = 6; g.beginPath(); g.moveTo(-300 + k * 110, 520); g.quadraticCurveTo(-280 + k * 110, 760, -320 + k * 120, 1000); g.stroke(); }
  g.fillStyle = 'rgba(255,220,170,.18)'; ell(-60, 520, 300, 60); g.fill(); g.restore(); g.strokeStyle = '#05070c'; g.lineWidth = 5; g.stroke(sh);
  // collar, placket and buttons
  poly([[-120, 480], [0, 560], [120, 480], [70, 470], [0, 520], [-70, 470]]); g.fillStyle = '#3a4a62'; g.fill(); g.strokeStyle = '#05070c'; g.lineWidth = 3; g.stroke(); line([[0, 560], [0, 760]], 3, '#05070c'); for (let k = 0; k < 3; k++) circ(10, 600 + k * 60, 6, '#c8ccd0');
  // the neck and jaw: lit only below the brim's shadow line
  rr(-70, 360, 140, 140, 40); g.fillStyle = lg(0, 360, 0, 500, ['#0a0806', '#3a2418', '#24160e']); g.fill();
  const head = new Path2D(); head.ellipse(0, 270, 118, 150, 0, 0, TAU); g.fillStyle = lg(0, 120, 0, 420, ['#050404', '#080606', '#0e0a08', '#2a1a12']); g.fill(head); g.strokeStyle = '#05040a'; g.lineWidth = 4; g.stroke(head);
  g.save(); g.clip(head); g.fillStyle = rg(-10, 420, 4, 90, ['rgba(255,200,150,.45)', 'rgba(255,200,150,0)']); g.fillRect(-120, 330, 240, 100); g.strokeStyle = 'rgba(255,210,160,.35)'; g.lineWidth = 6; g.beginPath(); g.ellipse(0, 270, 114, 146, 0, .2, .9); g.stroke(); g.restore();                                                                            // the chin catches the bulb
  for (const ex of [-120, 116]) { ell(ex, 280, 20, 36); g.fillStyle = '#140c08'; g.fill(); }                                                                                              // ears in shadow
  // the cap: crown and a curved brim pulled low
  const cap = new Path2D(); cap.moveTo(-128, 214); cap.bezierCurveTo(-130, 80, 130, 80, 128, 214); cap.closePath(); g.fillStyle = lg(-130, 0, 130, 0, ['#1a2232', '#3a4a66', '#1a2232']); g.fill(cap); g.strokeStyle = '#05070c'; g.lineWidth = 4; g.stroke(cap);
  for (let k = -2; k <= 2; k++) line([[k * 40, 104 + Math.abs(k) * 6], [k * 52, 212]], 2, 'rgba(5,7,12,.6)'); circ(0, 98, 9, '#2a364a');
  const brim = new Path2D(); brim.moveTo(-150, 214); brim.quadraticCurveTo(0, 196, 150, 214); brim.quadraticCurveTo(160, 252, 120, 262); brim.quadraticCurveTo(0, 290, -120, 262); brim.quadraticCurveTo(-160, 252, -150, 214); g.fillStyle = lg(0, 196, 0, 290, ['#4a5a76', '#1a2232']); g.fill(brim); g.stroke(brim);
  line([[-140, 218], [140, 218]], 3, 'rgba(255,220,170,.45)');
  // lanyard, the ID on his chest (the same card), the clipboard in his left hand
  g.strokeStyle = '#c8501a'; g.lineWidth = 10; g.beginPath(); g.moveTo(-70, 480); g.lineTo(-10, 700); g.moveTo(70, 480); g.lineTo(10, 700); g.stroke();
  g.save(); g.translate(-60, 700); g.rotate(.06 + Math.sin(t * 1.3) * .03); g.drawImage(CARDC, 0, 0, 150, 95); g.strokeStyle = '#05070c'; g.lineWidth = 2; g.strokeRect(0, 0, 150, 95); g.restore();
  g.save(); g.translate(260, 760); g.rotate(-.2); rr(-90, -130, 180, 250, 8); g.fillStyle = '#7a5a34'; g.fill(); g.strokeStyle = '#1a0e04'; g.lineWidth = 3; g.stroke(); rr(-76, -110, 152, 220, 4); g.fillStyle = '#e8e4d8'; g.fill(); for (let k = 0; k < 7; k++) g.fillStyle = 'rgba(40,40,40,.5)', g.fillRect(-60, -84 + k * 28, 120 - (k % 3) * 20, 6); rr(-30, -140, 60, 26, 5); g.fillStyle = '#9aa0a8'; g.fill(); g.restore();
  g.restore();
  // the bulb above the door, right above us: a hot glare at the top of the view
  g.globalCompositeOperation = 'screen'; g.fillStyle = rg(500, -60, 10, 520, ['rgba(255,220,160,.55)', 'rgba(255,200,140,.12)', 'rgba(0,0,0,0)']); g.fillRect(0, 0, 1000, 600); g.globalCompositeOperation = 'source-over';
  g = old; }
// the viewer: equidistant fisheye (r_src = tan(r·θ) / tan(θ)) drawn in 40x40 tiles, inside a black tube with a soft round edge
function peepView(t, cx, cy, R, o = {}) { porchFlat(t, o); g.fillStyle = '#000'; g.fillRect(-400, -400, 1900, 2800); const N = 72, th = 1.0, tt = Math.tan(th);
  g.save(); g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.clip();
  const M = v => { const r = Math.hypot(v[0], v[1]), f = r < 1e-5 ? th / tt : Math.tan(Math.min(1.08, r) * th) / tt / r; return [(v[0] * f * .5 + .5) * 1000, (v[1] * f * .5 + .5) * 1000]; };
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const ox = -1 + 2 * i / N, oy = -1 + 2 * j / N, cs = 2 / N; if (Math.hypot(ox + cs / 2, oy + cs / 2) > 1.06) continue;
    const a = M([ox, oy]), b = M([ox + cs, oy + cs]); g.drawImage(OUTC, a[0], a[1], Math.max(.5, b[0] - a[0]), Math.max(.5, b[1] - a[1]), cx + ox * R - .6, cy + oy * R - .6, cs * R + 1.2, cs * R + 1.2); }
  // lens: edge darkening, a faint chromatic ring, smudge
  g.fillStyle = rg(cx, cy, R * .55, R, ['rgba(0,0,0,0)', 'rgba(0,0,0,.35)', 'rgba(0,0,0,.95)']); g.fillRect(cx - R, cy - R, 2 * R, 2 * R);
  g.strokeStyle = 'rgba(120,160,255,.18)'; g.lineWidth = 10; g.beginPath(); g.arc(cx, cy, R * .93, 0, TAU); g.stroke(); g.strokeStyle = 'rgba(255,140,80,.12)'; g.beginPath(); g.arc(cx, cy, R * .9, 0, TAU); g.stroke();
  g.fillStyle = 'rgba(255,255,255,.04)'; ell(cx - R * .3, cy + R * .2, R * .35, R * .2, .6); g.fill(); g.restore();
  g.strokeStyle = 'rgba(0,0,0,.9)'; g.lineWidth = 30; g.beginPath(); g.arc(cx, cy, R + 12, 0, TAU); g.stroke(); }

// ---- the chain close-up: the latch edge of the door, the casing on the right, the crack between them, the chain across it.
// The door opens inward, toward us, so the edge moves left as it opens. Gap px: 40 ajar, taut when the chain's span reaches its length. ----
const CHL2 = 520, ANC2 = [930, 980];
function chainShot(t, tk, o = {}) { const u = t - tk, pre = Math.min(1, Math.max(0, (t - (o.t0 || 0)) / .9));
  // the gap: ajar (40) until the push; the push slams it open till the chain stops it, a damped bounce on the chain
  const taut = CHL2 - (ANC2[0] - 470) + 40; let gap = 18 + 22 * ss(pre);
  if (u > 0) { const k = Math.min(1, u / .12); gap = u < .12 ? lerp(40, taut, k * k) : taut - 26 * Math.exp(-u * 7) * Math.abs(Math.sin((u - .12) * 26)); }
  const strain = u > .12 ? Math.exp(-(u - .12) * 1.5) * .6 + .4 : 0, edgeX = 640 - gap;
  g.fillStyle = '#0a0a0e'; g.fillRect(-400, -400, 1900, 2800);
  // outside, through the crack: the porch bulb's glare, then him, close: the blue-grey polo, the orange lanyard, the card on his chest
  g.save(); g.beginPath(); g.rect(edgeX, -400, 760 - edgeX, 2800); g.clip(); g.fillStyle = lg(0, 0, 0, 1920, ['#3a3020', '#1a1810', '#0e0c0a']); g.fillRect(edgeX, -400, 900, 2800);
  g.fillStyle = rg(700, 120, 10, 700, ['rgba(255,226,170,.85)', 'rgba(255,200,140,.2)', 'rgba(0,0,0,0)']); g.fillRect(edgeX, -400, 900, 1300);
  const bx = 560 + Math.sin(t * .9) * 8; g.fillStyle = lg(bx - 200, 0, bx + 200, 0, ['#141a26', '#3a4a62', '#2a3446']); g.fillRect(bx - 260, 520, 520, 1900); g.save(); g.beginPath(); g.rect(bx - 260, 520, 520, 1900); g.clip(); grain(bx - 260, 520, 520, 1900, 500, 'rgba(8,10,16,A)', 1, 9); g.restore();
  line([[bx - 30, 520], [bx + 10, 1180]], 14, '#c8501a'); line([[bx - 30, 520], [bx + 10, 1180]], 3, 'rgba(255,200,150,.5)');
  g.save(); g.translate(bx - 50, 1180); g.rotate(.05); g.drawImage(CARDC, 0, 0, 230, 145); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 0, 230, 145); g.restore();
  g.restore();
  // the casing on the right, with the chain anchor
  g.fillStyle = lg(760, 0, 1100, 0, ['#4a4030', '#c8bca0', '#e0d4b8', '#8a8070']); g.fillRect(760, -400, 700, 2800); g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(760, -400, 14, 2800); speckle(760, -400, 700, 2800, 13);
  for (let i = 0; i < 30; i++) { const y = hash(i * 3.3) * 2400 - 300; g.fillStyle = 'rgba(70,56,36,.55)'; ell(770 + hash(i) * 60, y, 3 + 6 * hash(i * 4), 2 + 3 * hash(i * 6)); g.fill(); }
  // the door's edge: end grain of the stile, 45 mm, seen as a strip that widens as the door swings toward us
  const ew = 18 + gap * .35; woodPiece(edgeX - ew, -400, ew, 2800, 1, 31); g.fillStyle = 'rgba(255,220,170,.2)'; g.fillRect(edgeX - ew, -400, ew, 2800); line([[edgeX, -400], [edgeX, 2400]], 3, '#1a0a04');
  // the latch bolt sticking out of the edge
  rr(edgeX - 4, 1330, 26, 70, 4); fs(lg(0, 1330, 0, 1400, ['#e8ecf0', '#8a8e94']), 2, '#1a1a1e');
  // the door face, foreshortened, with the track and knob
  g.save(); g.beginPath(); g.rect(-400, -400, edgeX - ew + 400, 2800); g.clip(); woodPiece(-400, -400, edgeX - ew + 400, 2800, 1, 32);
  raisedPanel(-400, 1520, edgeX - ew + 400 - 210, 700, 33); g.fillStyle = lg(-400, 0, edgeX, 0, ['rgba(0,0,0,.45)', 'rgba(0,0,0,0)']); g.fillRect(-400, -400, edgeX + 400, 2800);
  g.translate(0, 0); brassKnob(edgeX - ew - 120, 1360, 1.6); g.restore();
  const tx1 = edgeX - ew - 40, tx0 = tx1 - 260; g.save(); g.translate(0, 0); chainTrack(tx0, tx1, ANC2[1], strain);
  // gloved fingers curling round the door edge from outside, between the chain and the knob
  if (o.hand) { const hk = ss(clamp((t - o.hand) / .5)); for (let i = 0; i < 4; i++) { const fy = 1060 + i * 64, ex = edgeX - ew - 8 - hk * (36 - Math.abs(i - 1.5) * 6);
    const F = new Path2D(); F.moveTo(edgeX + 10, fy); F.lineTo(ex + 14, fy - 2); F.quadraticCurveTo(ex - 10, fy + 24, ex + 14, fy + 50); F.lineTo(edgeX + 10, fy + 48); F.closePath(); g.globalAlpha = hk; g.fillStyle = lg(ex, 0, edgeX, 0, ['#2a2a30', '#141418']); g.fill(F); g.strokeStyle = '#050508'; g.lineWidth = 3; g.stroke(F);
    line([[ex + 4, fy + 14], [ex + 16, fy + 10]], 2, 'rgba(120,120,130,.5)'); g.globalAlpha = 1; } }
  // the chain across the crack: sags while slack, a straight line when taut
  const kn = [tx0 + 40, ANC2[1]]; chainLinks(chainCurve(ANC2, kn, CHL2, u > 0 && u < .12 ? 0 : 0), 44); chainKnob(kn[0], kn[1], 20); g.restore(); chainAnchor(ANC2[0], ANC2[1]);
  if (u > .1 && u < .5) { g.save(); g.globalCompositeOperation = 'screen'; for (let i = 0; i < 6; i++) circ(tx0 + 10 + hash(i) * 20, ANC2[1] - 30 - (u - .1) * 400 * hash(i * 3), 2.5, `rgba(230,200,150,${.8 - u})`); g.restore(); }
  L(edgeX + 60, 300, 900, '255,210,150', 1, .2); L(400, 1100, 700, '255,190,120', .7, .1); return { gap, taut: gap >= taut - 1 }; }
