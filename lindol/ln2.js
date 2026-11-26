// ================= lindol, part 2: the drill, the doorway, the street, the shoes by the door. =================

// ---- one person, side view, facing right, morphing between poses. 25 landmark points round the body (head, front, legs, back), same order in every pose,
// so any blend is a clean outline. Metres, feet on y = 0. An arm is its own bone chain, drawn over the body. ----
const DPOSE = {
  stand: [[0, -1.70], [.07, -1.68], [.10, -1.62], [.115, -1.57], [.09, -1.51], [.05, -1.45], [.12, -1.32], [.10, -1.10], [.09, -.95], [.08, -.70], [.07, -.48], [.05, -.15], [.06, -.06], [.20, 0], [-.04, 0], [-.06, -.05], [-.07, -.30], [-.04, -.48], [-.08, -.75], [-.12, -.95], [-.08, -1.12], [-.11, -1.35], [-.05, -1.46], [-.09, -1.58], [-.06, -1.67]],
  drop: [[.52, -.66], [.58, -.64], [.62, -.58], [.63, -.53], [.59, -.50], [.50, -.50], [.40, -.42], [.20, -.38], [.02, -.42], [.02, -.25], [.04, -.06], [-.15, -.02], [-.38, -.02], [-.46, 0], [-.48, -.04], [-.44, -.10], [-.25, -.12], [-.08, -.14], [-.10, -.30], [-.12, -.45], [0, -.55], [.25, -.60], [.42, -.62], [.45, -.68], [.48, -.70]],
  cover: [[.52, -.34], [.59, -.31], [.62, -.24], [.61, -.17], [.56, -.14], [.46, -.18], [.34, -.22], [.16, -.26], [0, -.32], [.02, -.18], [.06, -.04], [-.12, -.02], [-.36, -.02], [-.44, 0], [-.46, -.04], [-.42, -.10], [-.24, -.12], [-.08, -.15], [-.12, -.30], [-.13, -.44], [0, -.52], [.2, -.52], [.38, -.46], [.44, -.42], [.48, -.38]] };
const ARM = { stand: [[0, -1.38], [.03, -1.1], [.06, -.85], [.07, -.72]], drop: [[.38, -.5], [.42, -.28], [.46, -.05], [.58, 0]], cover: [[.34, -.48], [.56, -.44], [.5, -.52], [.4, -.52]], hold: [[.34, -.48], [.5, -.55], [.62, -.6], [.7, -.62]] };
const mixP = (A, B, k) => A.map((p, i) => [lerp(p[0], B[i][0], k), lerp(p[1], B[i][1], k)]);
// draw: body outline (shirt above the waist landmarks 8 and 19, pants below), a few folds, hair on the head, the arm with a hand; lit edge from the rim colour
function drillPerson(x, y, s, body0, arm, t, o = {}) { const hc = [0, 1, 2, 3, 4, 22, 23, 24].reduce((a, i) => [a[0] + body0[i][0] / 8, a[1] + body0[i][1] / 8], [0, 0]); const body = body0.map((q, i) => [0, 1, 2, 3, 4, 22, 23, 24].includes(i) ? [hc[0] + (q[0] - hc[0]) * 1.22, hc[1] + (q[1] - hc[1]) * 1.22] : q); const sk = SKINS[o.skin || 1], rc = o.rimc || '255,80,70'; g.save(); g.translate(x, y); g.scale(s, s); const k = 1 / s; g.lineJoin = 'round'; g.lineCap = 'round';
  const legF = [body[9], body[10], body[11], body[12], body[13], body[14], body[15], body[16], body[17], body[18]].map(q => [q[0] - .05, q[1] - .02]); g.fillStyle = '#121a2c'; g.fill(SP(legF, 2)); g.strokeStyle = '#05060a'; g.lineWidth = 2 * k; g.stroke(SP(legF, 2));
  { const fa = arm.map(q => [q[0] - .06, q[1] + .01]); g.strokeStyle = '#05060a'; g.lineWidth = .1; g.beginPath(); fa.slice(0, 3).forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.stroke(); g.strokeStyle = '#5a5850'; g.lineWidth = .085; g.stroke(); g.fillStyle = SKINS[o.skin || 1][2]; g.beginPath(); g.ellipse(fa[3][0], fa[3][1], .045, .03, Math.atan2(fa[3][1] - fa[2][1], fa[3][0] - fa[2][0]), 0, TAU); g.fill(); }
  const B = SP(body, 2), W1 = body[8], W2 = body[19];
  g.fillStyle = o.shirt || '#9a968c'; g.fill(B); g.save(); g.clip(B);
  // the pants: everything on the leg side of the line through the waist landmarks
  const nx = W2[1] - W1[1], ny = W1[0] - W2[0]; g.beginPath(); g.moveTo(W1[0] + nx * 3, W1[1] + ny * 3); g.lineTo(W1[0] - (W2[0] - W1[0]) * 2, W1[1] - (W2[1] - W1[1]) * 2); g.lineTo(W2[0] + (W2[0] - W1[0]) * 2, W2[1] + (W2[1] - W1[1]) * 2); g.lineTo(W2[0] + nx * 3, W2[1] + ny * 3); g.closePath();
  g.fillStyle = o.pants || '#22345a'; g.fill();
  // the head: skin on the face side, dark hair on the crown and back
  const hd = [body[0], body[1], body[2], body[3], body[4], body[22], body[23], body[24]]; g.fillStyle = sk[2]; g.fill(SP(hd, 2)); g.fillStyle = '#0a0808'; g.fill(SP([body[0], body[1], [lerp(body[1][0], body[2][0], .5), lerp(body[1][1], body[2][1], .5)], [lerp(body[23][0], body[22][0], .3), lerp(body[23][1], body[22][1], .3)], body[23], body[24]], 2));
  { const ex = lerp(hc[0], body[22][0], .25), ey = lerp(hc[1], body[2][1], .1); g.fillStyle = sk[1]; g.beginPath(); g.ellipse(ex, ey, .02, .03, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(60,30,20,.7)'; g.lineWidth = 1.4 * k; g.stroke();
    g.strokeStyle = 'rgba(120,96,80,.45)'; g.lineWidth = 1.2 * k; for (let i = 0; i < 16; i++) { const a = body[0], b = body[23]; g.beginPath(); g.moveTo(lerp(a[0], b[0], i / 16), lerp(a[1], b[1], i / 16)); g.lineTo(lerp(a[0], b[0], i / 16) - .03, lerp(a[1], b[1], i / 16) + .04); g.stroke(); } }
  // folds: a few strokes along the torso and at the knee
  g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = 2 * k; for (let i = 0; i < 3; i++) { const a = body[6 + i], b = body[21 - i]; g.beginPath(); g.moveTo(lerp(a[0], b[0], .3), lerp(a[1], b[1], .3)); g.quadraticCurveTo(lerp(a[0], b[0], .5) + .02, lerp(a[1], b[1], .5), lerp(a[0], b[0], .7), lerp(a[1], b[1], .7)); g.stroke(); }
  const kn = body[10], kb = body[17]; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(lerp(kn[0], kb[0], .2), lerp(kn[1], kb[1], .2) - i * .02); g.lineTo(lerp(kn[0], kb[0], .7), lerp(kn[1], kb[1], .7) - i * .02); g.stroke(); }
  // the shading: lit from the right (the phone) and from above
  g.fillStyle = lg(-.6, 0, .8, 0, ['rgba(0,0,0,.45)', 'rgba(0,0,0,.1)', 'rgba(255,200,180,.12)']); g.fillRect(-1, -2, 2.2, 2.2);
  g.globalCompositeOperation = 'screen'; g.strokeStyle = lg(.8, 0, 0, 0, [`rgba(${rc},.9)`, `rgba(${rc},0)`]); g.lineWidth = 5 * k; g.stroke(B); g.restore();
  g.strokeStyle = '#05060a'; g.lineWidth = 2.4 * k; g.stroke(B);
  // shoes: a dark sole under the toe landmarks
  g.fillStyle = '#0c0c10'; g.beginPath(); g.ellipse(lerp(body[13][0], body[14][0], .5), lerp(body[13][1], body[14][1], .5) - .015, Math.abs(body[13][0] - body[14][0]) / 2 + .02, .03, Math.atan2(body[13][1] - body[14][1], body[13][0] - body[14][0]), 0, TAU); g.fill();
  // the arm: sleeve tube from shoulder to wrist, then the hand
  const C = chaikin(arm.slice(0, 3), 3), L_ = [], R_ = []; C.forEach((q, i) => { const n_ = C[Math.min(C.length - 1, i + 1)], p_ = C[Math.max(0, i - 1)], an = Math.atan2(n_[1] - p_[1], n_[0] - p_[0]), w = lerp(.055, .042, i / (C.length - 1)); L_.push([q[0] + Math.cos(an - Math.PI / 2) * w, q[1] + Math.sin(an - Math.PI / 2) * w]); R_.push([q[0] + Math.cos(an + Math.PI / 2) * w, q[1] + Math.sin(an + Math.PI / 2) * w]); });
  const A = new Path2D(); A.moveTo(...L_[0]); L_.forEach(q => A.lineTo(...q)); R_.slice().reverse().forEach(q => A.lineTo(...q)); A.closePath(); g.fillStyle = o.shirt || '#9a968c'; g.fill(A); g.save(); g.clip(A); g.fillStyle = lg(arm[0][0] - .1, 0, arm[0][0] + .1, 0, ['rgba(0,0,0,.4)', 'rgba(0,0,0,0)', 'rgba(255,220,200,.15)']); g.fillRect(-1, -2, 2.2, 2.2); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1.6 * k; for (let i = 0; i < 3; i++) { const q = arm[1]; g.beginPath(); g.arc(q[0], q[1] + (i - 1) * .02, .04, 0, Math.PI); g.stroke(); } g.globalCompositeOperation = 'screen'; g.strokeStyle = `rgba(${rc},.6)`; g.lineWidth = 4 * k; g.stroke(A); g.restore(); g.strokeStyle = '#05060a'; g.lineWidth = 2.2 * k; g.stroke(A);
  const wr = arm[2], tp = arm[3], ha = Math.atan2(tp[1] - wr[1], tp[0] - wr[0]), hl = Math.hypot(tp[0] - wr[0], tp[1] - wr[1]) + .02; g.save(); g.translate(wr[0], wr[1]); g.rotate(ha);
  const H = SP([[0, -.03], [hl * .55, -.036], [hl * .9, -.03], [hl, -.012], [hl * .98, .01], [hl * .8, .028], [hl * .45, .034], [0, .03]], 2); g.fillStyle = lg(0, -.04, 0, .04, [sk[0], sk[1], sk[2]]); g.fill(H); g.strokeStyle = 'rgba(90,50,30,.6)'; g.lineWidth = 1.2 * k; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(hl * .55, -.02 + i * .016); g.lineTo(hl * .95, -.016 + i * .013); g.stroke(); } g.strokeStyle = '#1a0e06'; g.lineWidth = 1.8 * k; g.stroke(H); g.restore();
  g.restore(); }

// ---- the room for the drill, side on: the wall, the floor line, a narra table with its legs; things on the floor jitter ----
function drillRoom(t, o = {}) { g.fillStyle = lg(0, -400, 0, 1500, ['#3a4038', '#4a5248', '#3a4038']); g.fillRect(-400, -400, 1900, 1900); stains(-400, -100, 1900, 900, 30, 61); speckle(-400, -400, 1900, 1900, 63);
  g.fillStyle = lg(0, 1500, 0, 2400, ['#7a7468', '#4a4438']); g.fillRect(-400, 1500, 1900, 900); for (let i = -6; i < 20; i++) line([[i * 110 - 400, 1500], [i * 160 - 600, 2400]], 3, 'rgba(30,26,20,.45)'); line([[-400, 1500], [1500, 1500]], 6, '#2a2620');
  // a window with the alert-red glow of the street outside, a wall clock that has stopped
  rr(80, 300, 300, 420, 6); fs('#1a1418', 6, '#3a3028'); g.fillStyle = 'rgba(255,60,50,.25)'; g.fillRect(90, 310, 280, 400); for (let k = 1; k < 4; k++) line([[80, 300 + k * 105], [380, 300 + k * 105]], 5, '#3a3028');
  // the table, side on: top, apron, two legs on this side; it hops with the floor
  const j = Math.abs(Math.sin(t * 23)) * 6 * QK, jx = Math.sin(t * 31) * 4 * QK; g.save(); g.translate(jx, -j);
  rr(560, 1110, 640, 42, 6); fs(lg(0, 1110, 0, 1152, ['#9a6a3a', '#7a4a24', '#4a2a14']), 3, '#120804'); g.save(); rr(560, 1110, 640, 42, 6); g.clip(); grain(560, 1110, 640, 42, 120, 'rgba(30,14,4,A)', 0, 7); g.restore(); rr(580, 1152, 600, 34, 3); fs('#5a3418', 2, '#120804');
  for (const lx of [590, 1130]) { rr(lx, 1186, 44, 314, 4); fs(lg(lx, 0, lx + 44, 0, ['#6a3e1e', '#8a5a2e', '#4a2a14']), 3, '#120804'); } g.restore();
  // things fallen on the floor: a book, a pillow, a mug on its side
  rr(200, 1460, 150, 34, 4); fs('#7a2a2a', 2, '#1a0606'); ell(1300, 1480, 90, 26); fs('#5a6a8a', 2, '#10141e');
  L(1300, 900, 900, '255,70,60', .8, .15); L(400, 260, 900, '255,214,160', .8, .15); L(700, 1400, 700, null, .7); }

// ---- outside: a two-storey concrete wall, the hollow-block parapet on top; at k blocks break off, fall (gravity, spin), hit the sidewalk and burst into chunks and dust ----
const STREETC = paint(mk(1500, 2300), (w, h) => { g.save(); g.translate(210, 200);
  g.fillStyle = lg(0, -200, 0, 1500, ['#1a1c24', '#2a2a30']); g.fillRect(-210, -200, 1500, 1700);
  g.fillStyle = lg(0, 200, 0, 1300, ['#8a8478', '#6a6458']); g.fillRect(-100, 200, 1300, 1150); stains(-100, 200, 1300, 800, 40, 71); cracks(-90, 300, 1280, 1000, 5, 73, 'rgba(30,26,20,.6)');
  for (let r = 0; r < 3; r++) for (let i = 0; i < 13; i++) { rr(-100 + i * 100 + (r % 2) * 50, 60 + r * 46, 96, 42, 2); g.fillStyle = r % 2 ? '#9a948a' : '#8a8478'; g.fill(); g.strokeStyle = '#3a3630'; g.lineWidth = 2; g.stroke(); for (const c of [24, 72]) { g.fillStyle = 'rgba(30,26,20,.6)'; g.fillRect(-100 + i * 100 + (r % 2) * 50 + c - 12, 66 + r * 46, 24, 30); } }   // the hollow-block parapet
  rr(160, 520, 500, 120, 6); fs('#c8281e', 4, '#2a0604');                       // the store sign
  rr(260, 760, 560, 560, 4); fs('#2a2a2e', 4, '#0a0a0e'); for (let i = 0; i < 12; i++) line([[260, 780 + i * 46], [820, 780 + i * 46]], 4, 'rgba(255,255,255,.08)');                          // the roll-up shutter
  g.fillStyle = lg(0, 1350, 0, 1500, ['#6a6660', '#4a4640']); g.fillRect(-210, 1350, 1500, 150); g.fillStyle = '#2a2a2e'; g.fillRect(-210, 1500, 1500, 600); line([[-210, 1350], [1290, 1350]], 5, '#8a8680');
  g.restore(); });
function streetFall(t, t0) { g.drawImage(STREETC, -210, -200); g.fillStyle = '#fff'; g.font = '86px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SARI-SARI', 410 - 210 + 210, 580);
  for (let i = 0; i < 9; i++) { const ti = t0 + i * .22 + hash(i) * .2, u = t - ti; const bx = 60 + i * 120 + hash(i * 3) * 40, by = 260; if (u < 0) continue;
    const yFall = by + .5 * 9.8 * 520 * u * u, land = 1520 + hash(i * 5) * 60, tl = Math.sqrt(2 * (land - by) / (9.8 * 520));
    if (u < tl) { g.save(); g.translate(bx + u * 40 * (hash(i) - .5), yFall); g.rotate(u * (3 + 4 * hash(i * 7))); rr(-48, -21, 96, 42, 2); fs('#9a948a', 2, '#3a3630'); g.fillStyle = 'rgba(30,26,20,.6)'; g.fillRect(-36, -15, 24, 30); g.fillRect(12, -15, 24, 30); g.restore(); }
    else { const v = u - tl; for (let c = 0; c < 6; c++) { const a = -Math.PI * hash(c * 3.3 + i), sp = 250 + 350 * hash(c * 5.1 + i), d = sp * (1 - Math.exp(-v * 4)) / 4, cy = land - Math.max(0, Math.sin(Math.min(Math.PI, v * 6)) * 90 * hash(c + i));
        g.save(); g.translate(bx + Math.cos(a) * d, cy); g.rotate(hash(c * 2 + i) * 6); poly([[-16, -10], [14, -14], [18, 8], [-10, 14]]); g.fillStyle = '#8a8478'; g.fill(); g.strokeStyle = '#3a3630'; g.lineWidth = 2; g.stroke(); g.restore(); }
      for (let p = 0; p < 10; p++) { const a = hash(p * 4.4 + i) * TAU, r = (40 + 160 * hash(p * 2 + i)) * Math.min(1, v * 2); g.fillStyle = `rgba(190,180,165,${.35 * Math.max(0, 1 - v * .6)})`; g.beginPath(); g.arc(bx + Math.cos(a) * r, land - 30 - Math.abs(Math.sin(a)) * r * .6, 30 + 40 * hash(p + i), 0, TAU); g.fill(); } } }
  L(410, 600, 700, '255,90,70', .7, .2); L(540, 1400, 900, null, .7); }

// ---- the interior doorway: a frame, the door swung open, a dark hall beyond; it racks with the shaking ----
function doorway(t, o = {}) { const rk = QK * Math.sin(t * 9) * .012; g.fillStyle = lg(0, -400, 0, 2400, ['#2a3028', '#3a4238', '#2a3028']); g.fillRect(-400, -400, 1900, 2800); stains(-400, -200, 1900, 1200, 30, 81); speckle(-400, -400, 1900, 2800, 83);
  g.fillStyle = lg(0, 1600, 0, 2400, ['#6a6458', '#3a3428']); g.fillRect(-400, 1600, 1900, 800);
  g.save(); g.translate(540, 1600); g.transform(1, 0, rk, 1, 0, 0); g.translate(-540, -1600);
  g.fillStyle = lg(0, 300, 0, 1600, ['#080808', '#0e0c0c', '#141210']); g.fillRect(320, 300, 440, 1300);                                                                // the dark hall
  g.fillStyle = '#1a1614'; g.fillRect(400, 520, 280, 900); woodPiece(470, 600, 140, 760, 1, 95); g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(400, 520, 280, 900); g.fillStyle = 'rgba(255,50,40,.1)'; g.fillRect(320, 300, 440, 1300);
  woodPiece(270, 250, 50, 1350, 1, 91); woodPiece(760, 250, 50, 1350, 1, 92); woodPiece(270, 210, 540, 50, 0, 93);                                                                  // the casing
  g.save(); g.beginPath(); g.moveTo(760, 300); g.lineTo(960, 250); g.lineTo(960, 1660); g.lineTo(760, 1600); g.closePath(); g.clip(); woodPiece(760, 240, 220, 1440, 1, 94); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(760, 240, 220, 1440); g.restore();  // the door, swung open toward us
  g.restore();
  if (o.debris) for (let i = 0; i < 12; i++) { const ti = o.debris + i * .18, u = t - ti; if (u < 0) continue; const x = 340 + hash(i * 3.3) * 400, y = 240 + .5 * 9.8 * 600 * u * u; if (y > 1600) continue; g.save(); g.translate(x, y); g.rotate(u * 4 * hash(i)); poly([[-20, -14], [22, -10], [16, 16], [-14, 12]]); g.fillStyle = '#d8d2c0'; g.fill(); g.strokeStyle = '#3a3628'; g.lineWidth = 2; g.stroke(); g.restore(); }
  L(540, 900, 800, '255,70,60', .9, .2); L(540, 200, 700, '255,214,160', .6, .15); }
