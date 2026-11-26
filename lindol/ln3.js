// ================= lindol, part 3: the drill as three close-ups (daga rule: hands and silhouettes only).
// drop: both hands slap down on the tiles; cover: the back of her head under the table, hands locked over the nape; hold: a hand round the jumping table leg. =================

// ---- the floor at hand height: tiles in steep perspective, the table's legs and apron above, dust ----
function lowFloor(t) { g.fillStyle = lg(0, -400, 0, 900, ['#14161a', '#2a2a2c']); g.fillRect(-400, -400, 1900, 1300);
  g.fillStyle = lg(0, 860, 0, 2400, ['#5a5650', '#7a746a', '#4a4640']); g.fillRect(-400, 860, 1900, 1600);
  for (let i = -10; i <= 10; i++) line([[540 + i * 90, 860], [540 + i * 420, 2400]], 3, 'rgba(24,22,18,.6)'); for (const y of [900, 980, 1100, 1300, 1640, 2200]) line([[-400, y], [1500, y]], 3 + (y - 860) / 300, 'rgba(24,22,18,.55)'); speckle(-400, 860, 1900, 1600, 101); }
// two hands slapping flat on the floor: they drop from above the frame, hit at t0, the floor puffs dust
function handsDown(t, t0) { const u = t - t0, fall = u < 0 ? Math.max(0, 1 + u / .35) : 0, yOff = -900 * fall * fall;
  for (const [sd, x] of [[-1, 330], [1, 750]]) { g.save(); g.translate(x, 1420 + yOff); g.scale(sd, 1); g.rotate(-1.35); limpHand(0, 0, 1.9, t, { skin: 1 }); g.restore(); }
  if (u > 0 && u < 1.4) for (let i = 0; i < 26; i++) { const a = -Math.PI * hash(i * 3.3), r = (60 + 260 * hash(i * 5.1)) * (1 - Math.exp(-u * 4)), x = (i % 2 ? 330 : 750) + Math.cos(a) * r * 1.6, y = 1440 + Math.sin(a) * r * .5; g.fillStyle = `rgba(210,200,180,${.4 * (1 - u / 1.4)})`; g.beginPath(); g.arc(x, y, 14 + 30 * hash(i), 0, TAU); g.fill(); } }
// the table seen from under it: the top's underside, the apron, the four legs going away
function underTable(t, o = {}) { const j = Math.abs(Math.sin(t * 23)) * 8 * QK, jx = Math.sin(t * 31) * 6 * QK; g.save(); g.translate(jx, -j);
  g.fillStyle = lg(0, -400, 0, 400, ['#2a1608', '#4a2a14', '#3a2010']); g.fillRect(-400, -400, 1900, 760); g.save(); g.beginPath(); g.rect(-400, -400, 1900, 760); g.clip(); grain(-400, -400, 1900, 760, 400, 'rgba(20,8,2,A)', 0, 9); g.restore();
  rr(-400, 330, 1900, 70, 4); fs('#3a2010', 3, '#0c0402'); for (const [x, w] of [[-60, 120], [1020, 120], [260, 60], [760, 60]]) { rr(x, 380, w, 1400, 6); fs(lg(x, 0, x + w, 0, ['#4a2a14', '#7a4a24', '#3a2010']), 3, '#0c0402'); g.save(); rr(x, 380, w, 1400, 6); g.clip(); grain(x, 380, w, 1400, 160, 'rgba(20,8,2,A)', 1, x); g.restore(); }
  g.restore(); }
// the back of her head and shoulders, close, hands locked over the nape: hair from the crown, the ponytail tie, two hands with interlaced fingers
function nape(x, y, s, t, o = {}) { const sk = SKINS[1]; g.save(); g.translate(x, y + Math.sin(t * 2) * 3); g.scale(s, s); g.lineJoin = 'round'; g.lineCap = 'round';
  // shoulders and the back of the shirt
  const SH = SP([[-480, 520], [-460, 260], [-330, 150], [-140, 110], [140, 110], [330, 150], [460, 260], [480, 520]], 3); g.fillStyle = lg(-480, 0, 480, 0, ['#5a5850', '#9a968c', '#6a6860']); g.fill(SH); g.save(); g.clip(SH); for (let i = 0; i < 6; i++) inkLine([[-300 + i * 120, 140], [-280 + i * 120, 340], [-310 + i * 126, 520]], 4, 'rgba(0,0,0,.25)'); inkLine([[0, 120], [0, 520]], 3, 'rgba(0,0,0,.3)'); g.restore(); g.strokeStyle = '#05060a'; g.lineWidth = 4; g.stroke(SH);
  // neck and head, from behind, bowed forward
  const HD = SP([[0, -300], [120, -280], [175, -190], [180, -80], [150, 10], [100, 70], [60, 120], [-60, 120], [-100, 70], [-150, 10], [-180, -80], [-175, -190], [-120, -280]], 3); g.fillStyle = '#100c0c'; g.fill(HD);
  g.save(); g.clip(HD); for (let i = 0; i < 120; i++) { const a = -Math.PI * .95 + i / 119 * Math.PI * .9 - Math.PI * .05, sx = Math.cos(a) * 180, sy = -80 + Math.sin(a) * 220; g.strokeStyle = hash(i * 3.1) > .82 ? 'rgba(120,96,80,.28)' : 'rgba(0,0,0,.5)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(sx, sy); g.bezierCurveTo(sx * .8, sy * .5 - 30, sx * .25, -30, 0, -10); g.stroke(); } g.fillStyle = rg(-60, -180, 10, 220, ['rgba(255,214,170,.18)', 'rgba(0,0,0,0)']); g.fillRect(-200, -320, 400, 460); g.restore(); g.strokeStyle = '#05060a'; g.lineWidth = 4; g.stroke(HD);
  ell(0, -14, 44, 18); g.fillStyle = '#5a1a2a'; g.fill(); const PT = SP([[-30, -10], [-44, 60], [-20, 150], [10, 170], [30, 120], [36, 40], [30, -10]], 3); g.fillStyle = '#0c0a0a'; g.fill(PT); g.strokeStyle = '#05060a'; g.lineWidth = 3; g.stroke(PT);
  // the two hands over the nape: backs of the hands toward us, fingers interlaced across the middle
  for (const sd of [-1, 1]) { const BH = SP([[sd * 250, 150], [sd * 170, 70], [sd * 90, 60], [sd * 40, 90], [sd * 40, 170], [sd * 100, 210], [sd * 200, 220], [sd * 270, 210]], 3); g.fillStyle = lg(sd * 270, 0, sd * 40, 0, [sk[2], sk[1], sk[0]]); g.fill(BH); g.save(); g.clip(BH); for (let i = 0; i < 4; i++) inkLine([[sd * 220, 120 + i * 22], [sd * 120, 100 + i * 26], [sd * 60, 100 + i * 30]], 2.4, 'rgba(110,64,40,.35)'); g.restore(); g.strokeStyle = '#24140a'; g.lineWidth = 3; g.stroke(BH);
    for (let i = 0; i < 4; i++) { const fy = 80 + i * 34 + (sd > 0 ? 17 : 0), F = SP([[sd * 50, fy - 14], [-sd * 40, fy - 16], [-sd * 70, fy - 6], [-sd * 74, fy + 6], [-sd * 40, fy + 14], [sd * 50, fy + 14]], 2); g.fillStyle = lg(0, fy - 16, 0, fy + 14, [sk[0], sk[1], sk[2]]); g.fill(F); inkLine([[-sd * 10, fy - 14], [-sd * 6, fy], [-sd * 10, fy + 13]], 1.6); g.strokeStyle = '#24140a'; g.lineWidth = 2.4; g.stroke(F); nailAt(-sd * 62, fy, 0, 8, 6); }
    const sl = SP([[sd * 250, 150], [sd * 330, 110], [sd * 470, 160], [sd * 480, 330], [sd * 330, 300], [sd * 270, 220]], 2); g.fillStyle = '#7a7870'; g.fill(sl); g.strokeStyle = '#05060a'; g.lineWidth = 3; g.stroke(sl); }
  g.restore(); }
// a hand gripping the table leg: the leg is a vertical wooden post; four fingers wrap across its face, the thumb hooks round the near side
function gripLeg(t, o = {}) { const sk = SKINS[1], j = Math.abs(Math.sin(t * 23)) * 10 * QK, jx = Math.sin(t * 31) * 8 * QK; g.save(); g.translate(jx, -j);
  rr(400, -400, 280, 2800, 10); fs(lg(400, 0, 680, 0, ['#4a2a14', '#8a5a2e', '#a86a3a', '#5a3418']), 4, '#0c0402'); g.save(); rr(400, -400, 280, 2800, 10); g.clip(); grain(400, -400, 280, 2800, 300, 'rgba(20,8,2,A)', 1, 5); g.fillStyle = 'rgba(255,220,170,.12)'; g.fillRect(560, -400, 40, 2800); g.restore();
  // the sleeve and the back of the hand coming from the left
  const SL = SP([[-400, 700], [100, 720], [330, 780], [340, 1080], [100, 1140], [-400, 1180]], 2); g.fillStyle = lg(0, 700, 0, 1180, ['#9a968c', '#6a6860', '#3a3a36']); g.fill(SL); g.save(); g.clip(SL); for (let i = 0; i < 6; i++) inkLine([[-300 + i * 90, 700], [-280 + i * 90, 940], [-310 + i * 94, 1180]], 4, 'rgba(0,0,0,.3)'); g.restore(); g.strokeStyle = '#05060a'; g.lineWidth = 3.5; g.stroke(SL);
  const BH = SP([[320, 760], [420, 740], [450, 800], [452, 980], [430, 1110], [330, 1110], [300, 940]], 3); g.fillStyle = lg(300, 0, 452, 0, [sk[2], sk[1], sk[0]]); g.fill(BH); g.save(); g.clip(BH); for (let i = 0; i < 4; i++) inkLine([[310, 800 + i * 80], [380, 790 + i * 82], [440, 800 + i * 80]], 2.4, 'rgba(110,64,40,.35)'); g.restore(); g.strokeStyle = '#24140a'; g.lineWidth = 3; g.stroke(BH);
  // four fingers across the leg's face: each a band from the knuckle (left edge) bending round to the far edge, knuckle creases, tips going behind
  for (let i = 0; i < 4; i++) { const fy = 780 + i * 84, th = 76 - i * 6; const F = SP([[440, fy], [560, fy - 10], [650, fy - 4], [690, fy + 14], [690, fy + th - 10], [650, fy + th], [560, fy + th + 4], [440, fy + th]], 2);
    g.fillStyle = lg(0, fy, 0, fy + th, [sk[0], sk[1], sk[2]]); g.fill(F); g.save(); g.clip(F); inkLine([[540, fy - 6], [546, fy + th / 2], [540, fy + th]], 1.8); inkLine([[630, fy - 4], [636, fy + th / 2], [630, fy + th]], 1.6); g.fillStyle = 'rgba(255,232,205,.25)'; g.beginPath(); g.ellipse(560, fy + th * .25, 70, 8, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(660, fy, 40, th); g.restore(); g.strokeStyle = '#24140a'; g.lineWidth = 2.6; g.stroke(F); }
  // the knuckles straining white
  for (let i = 0; i < 4; i++) { g.fillStyle = 'rgba(255,240,225,.35)'; g.beginPath(); g.ellipse(452, 812 + i * 84, 16, 22, 0, 0, TAU); g.fill(); }
  // the thumb hooked round the near side, under the fingers
  const TH = SP([[330, 1090], [420, 1130], [500, 1150], [520, 1180], [490, 1200], [400, 1190], [320, 1160]], 2); g.fillStyle = lg(0, 1090, 0, 1200, [sk[0], sk[1], sk[2]]); g.fill(TH); g.strokeStyle = '#24140a'; g.lineWidth = 2.6; g.stroke(TH); nailAt(495, 1172, .2, 12, 8);
  g.restore(); }
// the floor seen from under the table, beyond the legs
function lowFloor2(t) { g.fillStyle = lg(0, 1300, 0, 2400, ['#5a5650', '#3a3630']); g.fillRect(-400, 1300, 1900, 1100); for (let i = -8; i <= 8; i++) line([[540 + i * 120, 1300], [540 + i * 380, 2400]], 3, 'rgba(24,22,18,.55)'); }
