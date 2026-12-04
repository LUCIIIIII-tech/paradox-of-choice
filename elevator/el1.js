// ================= elevator, part 1: ELLA, 26, a nurse going home after duty. Teal scrubs, white nurse shoes, a canvas tote, the hospital ID on a blue lace,
// black hair in a low bun with loose strands (a long shift). Drawn like Mario and Jerome: each pose its own illustration with the piece recipe (n3Piece), no rig.
// Poses: standing from behind; her head in profile with three faces (tired, afraid, relieved); sitting on the elevator floor lit only by her phone; her hands are the five-finger kit. =================
const ELS = ['#ecc6a0', '#cc9a72', '#966248'], ELP = ['#86c8c2', '#56a09c', '#33706e', '#1e4846'], ELH = ['#2a1e18', '#150e0a', '#070504'], ELW = ['#f6f4ee', '#d4d0c8', '#8e8a82'], ELB = ['#dccaa6', '#a89272', '#6a5842'];
const elEll = (x, y, rx, ry, c, r = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, r, 0, TAU); g.fill(); };
const elRing = (cx, cy, rx, ry, n = 14) => Array.from({ length: n }, (_, i) => [cx + Math.cos(i / n * TAU) * rx, cy + Math.sin(i / n * TAU) * ry]);

// ---- standing, from behind: weight on her left leg, the tote on her right shoulder ----
const elFigC = () => pkC('ellaBack', 700, 1500, () => { const M = pts => pts.map(p => [700 - p[0], p[1], p[2]]).reverse();
  // white nurse shoes, heels toward us
  for (const pts of [[[246, 1404, 1], [334, 1404, 1], [338, 1468], [240, 1468]], [[368, 1404, 1], [454, 1404, 1], [460, 1468], [362, 1468]]]) n3Piece(pts, ELW, { sh: 6, sw: 16, lw: 4.5, inner: () => { g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(230, 1454, 240, 14); } });
  // scrub pants: loose, a crease at the knee and the ankle
  const legL = [[350, 780, 1], [214, 760], [214, 1000], [234, 1200], [244, 1414, 1], [336, 1414, 1], [344, 1200], [350, 1000]], legR = M(legL);
  for (const [pts, cx] of [[legL, 290], [legR, 410]]) n3Piece(pts, ELP, { gx: [160, 540], sh: 12, sw: 34, inner: () => { n3Fold([[cx - 40, 1080], [cx, 1100], [cx + 36, 1086]], 6, .25); n3Fold([[cx - 40, 1372], [cx, 1392], [cx + 40, 1374]], 6, .3); n3Fold([[cx, 820], [cx - 6, 1000], [cx + 4, 1300]], 5, .2); } });
  // arms hang; the right hand holds the tote strap
  const arm = (pts, hand) => { n3Piece(pts, ELS, { gx: [100, 600], sh: 8, sw: 22, sa: .45, lw: 4.5, inner: () => nvLine([[pts[0][0] + 14, 520], [pts[0][0] + 18, 640]], 2, 'rgba(120,70,48,.3)') });
    n3Piece(hand, ELS, { gx: [100, 600], sh: 6, sw: 16, sa: .45, lw: 4, inner: () => { const hx = hand[0][0]; for (let i = 1; i < 4; i++) nvLine([[hx + i * 12, 834], [hx + i * 12 - 2, 882]], 1.6, 'rgba(110,60,40,.55)'); } }); };
  const aL = [[150, 466, 1], [222, 480, 1], [214, 630], [202, 776, 1], [160, 776, 1], [150, 630]], hL = [[156, 772, 1], [206, 772, 1], [212, 836], [198, 884], [168, 886], [150, 842]];
  arm(aL, hL); arm(M(aL), M(hL));
  // the scrub top: a tunic to the hips, side slits, a yoke seam, folds at the waist; short sleeves
  n3Piece([[300, 258], [400, 258], [500, 298], [492, 430], [472, 600], [506, 800, 1], [194, 800, 1], [228, 600], [208, 430], [200, 298]], ELP, { gx: [160, 540], sh: 14, sw: 44, inner: () => { nvLine([[204, 350], [350, 374], [496, 350]], 2.4, 'rgba(20,50,50,.5)'); n3Fold([[350, 384], [346, 560], [352, 790]], 7, .2); n3Fold([[236, 590], [300, 630], [330, 690]], 7, .25); n3Fold([[464, 590], [400, 630], [370, 690]], 7, .25);
    nvLine([[200, 790], [500, 790]], 2, 'rgba(20,50,50,.45)'); nvLine([[214, 740], [206, 800]], 2.4, 'rgba(20,50,50,.6)'); nvLine([[486, 740], [494, 800]], 2.4, 'rgba(20,50,50,.6)'); } });
  const slv = [[200, 296], [170, 330], [148, 468, 1], [224, 484, 1], [232, 340]]; for (const pts of [slv, M(slv)]) n3Piece(pts, ELP, { gx: [160, 540], sh: 8, sw: 22, lw: 4.5, inner: () => nvLine([[pts[2][0], pts[2][1] - 14], [pts[3][0], pts[3][1] - 14]], 2, 'rgba(20,50,50,.5)') });
  // the tote: strap over her right shoulder, the bag hanging past her hip
  n3Piece([[452, 270, 1], [488, 274, 1], [560, 640, 1], [528, 650, 1]], ELB, { flat: 1, lw: 3.5, inner: () => nvLine([[470, 274], [542, 646]], 1.6, 'rgba(255,240,210,.25)') });
  n3Piece([[470, 630, 1], [640, 618, 1], [664, 900, 1], [480, 912, 1]], ELB, { gx: [460, 670], tex: 'coat', sh: 10, sw: 26, lw: 4.5, inner: () => { n3Fold([[510, 660], [540, 800], [530, 900]], 6, .2); nvLine([[478, 650], [644, 640]], 2.6, 'rgba(60,40,20,.5)'); g.fillStyle = 'rgba(40,90,140,.55)'; g.fillRect(560, 610, 40, 70); g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = 2; g.strokeRect(560, 610, 40, 70); } });   // a folded blue cap peeking out
  // neck, ears, then the hair: pulled back to a low bun, loose strands at the nape
  n3Piece([[314, 210, 1], [386, 210, 1], [394, 268], [306, 268]], ELS, { gx: [270, 430], sh: 6, sw: 18, sa: .5, lw: 4, inner: () => { g.fillStyle = lg(0, 210, 0, 250, ['rgba(60,30,20,.6)', 'rgba(60,30,20,0)']); g.fillRect(300, 210, 100, 40); } });
  // the blue ID lace around the back of her neck
  nvLine([[300, 262], [350, 272], [400, 262]], 9, '#1a5ad0'); nvLine([[300, 262], [350, 272], [400, 262]], 2.4, 'rgba(255,255,255,.3)');
  for (const sd of [-1, 1]) n3Piece([[350 + sd * 74, 128], [350 + sd * 90, 126], [350 + sd * 92, 160], [350 + sd * 84, 182], [350 + sd * 72, 176]], ELS, { gx: [260, 440], sh: 3, sw: 8, lw: 3.5 });
  n3Piece([[270, 140], [282, 66], [350, 34], [418, 66], [430, 140], [424, 196], [392, 214], [308, 214], [276, 196]], ELH, { gx: [260, 440], sh: 10, sw: 30, lw: 5, inner: () => { for (let i = 0; i < 300; i++) { const x = 272 + hash(i * 1.3) * 156, y = 40 + hash(i * 2.9) * 170, d = Math.hypot(350 - x, 228 - y) || 1; nvLine([[x, y], [x + (350 - x) / d * 26, y + (228 - y) / d * 26]], 1.4, hash(i * 5) > .8 ? 'rgba(160,126,96,.38)' : 'rgba(0,0,0,.4)'); } } });
  n3Piece(elRing(350, 222, 48, 38), ELH, { gx: [300, 400], sh: 8, sw: 20, lw: 4.5, inner: () => { for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; nvLine([[350 + Math.cos(a) * 40, 222 + Math.sin(a) * 30], [350 + Math.cos(a + .9) * 14, 222 + Math.sin(a + .9) * 10]], 2, hash(i) > .6 ? 'rgba(160,126,96,.4)' : 'rgba(0,0,0,.5)'); } } });
  nvLine([[310, 204], [326, 196], [342, 204]], 5, '#7a2a36'); nvLine([[358, 204], [374, 196], [390, 204]], 5, '#7a2a36');   // the scrunchie
  for (const [a, b] of [[[316, 240], [306, 290]], [[384, 238], [396, 284]]]) nvLine([a, [lerp(a[0], b[0], .5) + 6, lerp(a[1], b[1], .5)], b], 1.6, 'rgba(10,6,4,.85)');   // loose strands
  // corridor light from above and her left: warm on the left of every piece, cool fall-off right
  g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = lg(140, 0, 620, 0, ['rgba(255,214,160,.18)', 'rgba(0,0,0,0)', 'rgba(6,10,26,.35)']); g.fillRect(0, 0, 700, 1500); g.restore(); });
function elSilC() { return pkC('ellaSil', 700, 1500, () => { const F = elFigC(); g.drawImage(F, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#0b0b10'; g.fillRect(0, 0, 700, 1500); g.globalCompositeOperation = 'source-over';
  const R = mk(700, 1500), rx = R.getContext('2d'); rx.drawImage(F, 0, 0); rx.globalCompositeOperation = 'source-in'; rx.fillStyle = '#ffd9a4'; rx.fillRect(0, 0, 700, 1500); rx.globalCompositeOperation = 'destination-out'; rx.drawImage(F, 12, 3); g.drawImage(R, 0, 0);
  g.globalCompositeOperation = 'source-atop'; g.globalAlpha = .16; g.drawImage(F, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }); }
function elFig(x, y, s, t, o = {}) { const C = o.sil ? elSilC() : elFigC(); g.save(); g.translate(x, y); g.rotate(Math.sin(t * .8) * .006); g.scale((o.flip ? -1 : 1) * s, s * (1 + Math.sin(t * 1.5) * .004)); g.drawImage(C, -350, -1470); g.restore(); }

// ---- her head in profile, facing left. expr: 'tired' (lids low, the warm car light), 'fear' (wide eyes, mouth open, sweat, only the phone's cold light), 'relief' (eyes shut, breathing out, a tear) ----
function elProfileC(expr) { return pkC('ella' + expr, 900, 1100, () => { const fear = expr === 'fear', relief = expr === 'relief';
  // face and neck in one piece: a softer brow, a small nose, a rounded chin, a slim neck
  n3Piece([[372, 210], [326, 250], [302, 318], [296, 370], [306, 400, 1], [282, 462], [264, 496], [274, 520], [298, 528, 1], [292, 552], [278, 576], [290, 592, 1], [286, 612], [294, 636], [308, 662], [342, 686], [392, 696], [404, 830], [410, 940, 1], [620, 940, 1], [604, 780], [596, 660], [640, 560], [660, 440], [640, 320], [560, 224], [460, 194]], ELS, { gx: [240, 720], sh: 14, sw: 44, sa: .42, lw: 5, inner: () => {
    n3Soft(() => { elEll(440, 560, 60, 90, 'rgba(120,64,44,.2)', .3); elEll(500, 800, 120, 50, 'rgba(100,52,36,.4)', .1); elEll(380, 520, 40, 26, fear ? 'rgba(200,60,60,.12)' : 'rgba(220,110,100,.22)');   // the cheek
      elEll(334, 300, 22, 50, 'rgba(255,240,222,.4)', .2); elEll(286, 480, 10, 24, 'rgba(255,240,222,.4)', .3); elEll(390, 490, 30, 20, 'rgba(255,240,222,.35)'); if (!relief) elEll(352, 440, 36, 16, 'rgba(90,50,60,.22)'); }, 18);   // the tired shadow under the eye
    if (fear || relief) for (let i = 0; i < 9; i++) elEll(320 + hash(i * 3) * 230, 250 + hash(i * 5) * 260, 3.5, 6.5, 'rgba(255,255,255,.6)');   // sweat
    if (relief) { nvLine([[352, 430], [350, 470], [356, 520]], 3, 'rgba(255,255,255,.55)'); elEll(356, 524, 4, 6, 'rgba(255,255,255,.7)'); } } });   // a tear
  // the scrub's V-neck and shoulder, the blue lace
  n3Piece([[290, 900], [380, 796], [520, 776], [690, 800], [900, 900, 1], [900, 1100, 1], [200, 1100, 1]], ELP, { gx: [200, 900], sh: 14, sw: 40, lw: 5, inner: () => { n3Fold([[520, 800], [610, 920], [650, 1100]], 8, .28); nvLine([[380, 800], [440, 900], [470, 1000]], 3, 'rgba(20,50,50,.6)'); nvLine([[470, 1000], [540, 860], [560, 790]], 3, 'rgba(20,50,50,.5)'); nvLine([[410, 800], [450, 920], [440, 1100]], 11, '#1a5ad0'); nvLine([[410, 800], [450, 920], [440, 1100]], 3, 'rgba(255,255,255,.3)'); } });
  // jaw, the nostril
  nvLine([[330, 688], [420, 684], [516, 640], [552, 566]], 2.6, 'rgba(110,60,40,.45)'); nvLine([[300, 488], [310, 508], [298, 524]], 2.6, 'rgba(90,44,28,.8)'); elEll(290, 516, 7, 4, '#3a1a10', .5);
  // the eye: almond, lashes; tired = half-lidded, fear = wide, relief = shut
  if (relief) { nvLine([[318, 414], [344, 424], [370, 414]], 4, '#1a0e08'); for (let i = 0; i < 6; i++) nvLine([[322 + i * 9, 420], [316 + i * 9, 432]], 1.6, '#1a0e08'); }
  else { const top = fear ? 388 : 404, E = n3Path([[318, 412], [342, top], [370, 404, 1], [366, 420], [344, 428], [324, 422]]); g.save(); g.fillStyle = '#f6f0ea'; g.fill(E); g.clip(E); const ir = fear ? 9 : 12, iy = fear ? 408 : 414; circ(336, iy, ir, rg(333, iy - 4, 2, ir, ['#6a4428', '#3a2010', '#140a04'])); circ(334, iy, ir * .45, '#050302'); circ(339, iy - 5, 3, 'rgba(255,255,255,.95)');
    if (fear) circ(331, iy + 3, 2, 'rgba(160,200,255,.9)'); g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(310, top - 6, 70, 10); g.restore(); g.strokeStyle = N3.ink; g.lineWidth = 2.4; g.stroke(E);
    nvLine([[314, 410], [342, top - 2], [372, 402]], fear ? 4 : 6, '#1a0e08'); for (let i = 0; i < 7; i++) { const u = i / 6, lx = lerp(316, 370, u), ly = lerp(410, 402, u) - Math.sin(u * Math.PI) * (412 - top); nvLine([[lx, ly], [lx - 8 - u * 4, ly - 8 + u * 2]], 1.6, '#120806'); }
    if (!fear) nvLine([[322, 398], [346, 392], [370, 398]], 1.8, 'rgba(100,50,34,.55)'); }   // the heavy upper lid
  // a thin brow: low and flat when tired, high and pinched when afraid
  for (let i = 0; i < 44; i++) { const u = (i % 26) / 26, bx = 300 + u * 92, by = (fear ? 344 : 362) - 12 * Math.sin(u * Math.PI * .8) - u * (fear ? -8 : 4) + (hash(i * 2.1) - .5) * 4; g.strokeStyle = `rgba(30,18,10,${.55 + .35 * hash(i)})`; g.lineWidth = 2.2 - u; g.beginPath(); g.moveTo(bx, by + 3); g.lineTo(bx + 11, by - 2); g.stroke(); }
  if (fear) for (let i = 0; i < 3; i++) nvLine([[310, 300 + i * 14], [352, 296 + i * 14]], 1.8, 'rgba(110,60,40,.4)');
  // the lips: closed and soft (tired), parted in a gasp (fear), open breathing out (relief)
  const op = fear ? 44 : relief ? 26 : 0;
  if (!op) { g.fillStyle = '#b0605a'; g.beginPath(); g.moveTo(276, 584); g.quadraticCurveTo(298, 574, 326, 590); g.quadraticCurveTo(300, 594, 280, 592); g.closePath(); g.fill(); g.fillStyle = '#c4706a'; g.beginPath(); g.moveTo(280, 594); g.quadraticCurveTo(302, 596, 326, 592); g.quadraticCurveTo(306, 616, 282, 610); g.closePath(); g.fill(); nvLine([[278, 592], [326, 591]], 2.6, '#3a1410'); }
  else { g.fillStyle = '#1a0606'; g.beginPath(); g.moveTo(272, 580); g.quadraticCurveTo(300, 570, 330, 588); g.quadraticCurveTo(318, 596 + op, 294, 600 + op); g.quadraticCurveTo(272, 596 + op * .6, 272, 580); g.fill(); if (fear) { g.fillStyle = '#f4ece0'; g.fillRect(278, 580, 40, 8); }
    g.strokeStyle = '#b0605a'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(272, 580); g.quadraticCurveTo(300, 570, 330, 588); g.stroke(); g.strokeStyle = '#c4706a'; g.beginPath(); g.moveTo(276, 596 + op * .6); g.quadraticCurveTo(296, 604 + op, 322, 596 + op * .5); g.stroke(); }
  // the ear with a small stud
  n3Piece([[566, 420], [602, 410], [618, 458], [604, 518], [578, 528], [562, 478]], ELS, { gx: [540, 640], sh: 5, sw: 14, lw: 4, inner: () => nvLine([[578, 432], [602, 438], [606, 480], [592, 508]], 2.4, 'rgba(100,50,34,.6)') }); circ(590, 528, 5, '#e8e0c8');
  // hair: from the brow back over the crown, down to a low bun at the nape; loose strands at the temple
  n3Piece([[330, 236], [360, 170], [440, 112], [560, 96], [670, 140], [740, 270], [752, 420], [736, 520], [690, 560], [640, 560], [624, 480], [606, 404], [572, 404], [556, 470, 1], [536, 392], [500, 350], [440, 320], [392, 296], [350, 270]], ELH, { gx: [360, 750], sh: 12, sw: 36, lw: 5, inner: () => { for (let i = 0; i < 620; i++) { const x = 336 + hash(i * 1.3) * 410, y = 100 + hash(i * 2.9) * 460, d = Math.hypot(720 - x, 560 - y) || 1; nvLine([[x, y], [x + (720 - x) / d * 26, y + (560 - y) / d * 26]], 1.5, hash(i * 5) > .78 ? 'rgba(160,126,96,.38)' : 'rgba(0,0,0,.4)'); } } });
  n3Piece(elRing(728, 580, 74, 64, 16), ELH, { gx: [650, 800], sh: 10, sw: 26, lw: 5, inner: () => { for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; nvLine([[728 + Math.cos(a) * 64, 580 + Math.sin(a) * 54], [728 + Math.cos(a + 1) * 20, 580 + Math.sin(a + 1) * 16]], 2.2, hash(i) > .6 ? 'rgba(160,126,96,.4)' : 'rgba(0,0,0,.5)'); } } });
  nvLine([[668, 520], [676, 560], [672, 610]], 9, '#7a2a36');   // the scrunchie
  for (const [a, b, c] of [[[560, 470], [570, 550], [556, 630]], [[580, 440], [596, 520], [588, 600]]]) nvLine([a, b, c], 1.8, 'rgba(12,8,6,.9)');   // loose strands
  // light: tired = the warm car light from the front; fear = the phone's cold light from below-front, the rest near black; relief = warm, from the open door
  g.save(); g.globalCompositeOperation = 'source-atop';
  if (fear) { g.fillStyle = lg(240, 0, 760, 0, ['rgba(150,190,255,.32)', 'rgba(10,14,30,.2)', 'rgba(6,8,22,.55)', 'rgba(4,6,18,.7)']); g.fillRect(0, 0, 900, 1100); g.fillStyle = lg(0, 1000, 0, 200, ['rgba(170,210,255,.22)', 'rgba(0,0,0,0)']); g.fillRect(0, 0, 900, 1100); }
  else { g.fillStyle = lg(240, 0, 760, 0, [relief ? 'rgba(255,214,150,.34)' : 'rgba(255,220,170,.22)', 'rgba(10,14,30,.1)', 'rgba(8,12,30,.38)', 'rgba(6,10,26,.5)']); g.fillRect(0, 0, 900, 1100); }
  g.restore();
  g.save(); g.globalCompositeOperation = 'source-atop'; g.strokeStyle = fear ? 'rgba(150,190,255,.3)' : 'rgba(255,200,140,.35)'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(660, 164); g.quadraticCurveTo(736, 290, 742, 430); g.quadraticCurveTo(790, 520, 790, 600); g.stroke(); g.beginPath(); g.moveTo(610, 640); g.lineTo(618, 940); g.stroke(); g.restore(); }); }
function elProfile(x, y, s, t, o = {}) { const ex = o.expr || 'tired'; g.save(); g.translate(x + (ex === 'fear' ? Math.sin(t * 31) * 1.5 : 0), y + (ex === 'relief' ? Math.sin(t * 1.6) * 4 : 0)); g.rotate((o.tilt || 0) + Math.sin(t * 1.1) * .008); g.scale(s * (o.flip ? -1 : 1), s); g.drawImage(elProfileC(ex), -450, -550); g.restore(); }

// ---- sitting on the elevator floor in the corner, knees up, back to the wall, the phone in both hands: a dark shape, the phone's cold light on her face and hands ----
function elShape(pts, rim) { const P = n3Path(pts); g.fillStyle = '#0c0b10'; g.fill(P); g.save(); g.clip(P); g.strokeStyle = rim; g.lineWidth = 14; g.filter = 'blur(4px)'; g.translate(7, 4); g.stroke(P); g.filter = 'none'; g.restore(); g.strokeStyle = '#050406'; g.lineWidth = 4; g.stroke(P); }
const elSitC = () => pkC('ellaSit', 900, 1100, () => {
  // 1. the body as ONE dark shape (no seams between the pieces)
  const U = mk(900, 1100), ux = U.getContext('2d'), fillP = pts => { ux.fill(n3Path(pts)); };
  paint(U, () => { g.fillStyle = '#000'; for (const pts of [
    [[560, 600], [640, 640], [660, 820], [650, 1040, 1], [500, 1040, 1], [480, 860], [470, 700]],     // torso against the wall
    [[650, 1040, 1], [520, 1040], [312, 800], [334, 730], [400, 742], [640, 960]],                   // thighs up to the knees
    [[300, 760], [380, 750], [372, 990], [392, 1040, 1], [248, 1040, 1], [290, 990]],                // shins
    [[280, 1040, 1], [236, 1014], [246, 990], [392, 1000], [400, 1040, 1]],                          // shoes
    [[540, 630], [590, 680], [440, 790], [350, 770], [262, 742], [254, 700], [340, 716], [470, 690]], // arms on the knees
    [[500, 560], [566, 556], [576, 640], [506, 650]]]) g.fill(n3Path(pts));                          // neck
    g.save(); g.translate(470, 500); g.rotate(-.45); g.fill(n3Path([[-10, -92], [-60, -72], [-80, -30, 1], [-86, -8], [-102, 8, 1], [-84, 16], [-88, 32, 1], [-80, 40], [-74, 60], [-40, 78], [30, 74], [72, 30], [74, -30], [44, -78]])); g.restore();
    g.fill(n3Path(elRing(540, 540, 40, 36, 12))); });
  g.drawImage(U, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = lg(200, 0, 700, 0, ['#1a1c26', '#0c0c12', '#08080c']); g.fillRect(0, 0, 900, 1100); g.globalCompositeOperation = 'source-over';
  // 2. one cool rim on the edges that face the phone (front and top), from the union
  const Rm = mk(900, 1100), rx = Rm.getContext('2d'); rx.drawImage(U, 0, 0); rx.globalCompositeOperation = 'source-in'; rx.fillStyle = '#b4d2ff'; rx.fillRect(0, 0, 900, 1100); rx.globalCompositeOperation = 'destination-out'; rx.drawImage(U, 9, 5);
  g.save(); g.filter = 'blur(1.5px)'; g.globalAlpha = .9; g.drawImage(Rm, 0, 0); g.restore();
  const Ra = mk(900, 1100), ax = Ra.getContext('2d'); ax.drawImage(U, 0, 0); ax.globalCompositeOperation = 'source-in'; ax.fillStyle = '#ff9a50'; ax.fillRect(0, 0, 900, 1100); ax.globalCompositeOperation = 'destination-out'; ax.drawImage(U, -7, -3);   // the dim amber emergency light behind her
  g.save(); g.filter = 'blur(2px)'; g.globalAlpha = .45; g.drawImage(Ra, 0, 0); g.restore();
  // 3. the phone's light falling on the face, the hands and the knees; folds in the scrubs; loose hair against the light
  g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = rg(262, 700, 10, 260, ['rgba(140,180,240,.55)', 'rgba(60,90,160,.16)', 'rgba(0,0,0,0)']); g.fillRect(0, 0, 900, 1100);
  for (const f of [[[470, 720], [560, 800], [600, 960]], [[360, 800], [470, 900]], [[520, 660], [600, 700]]]) nvLine(f, 3, 'rgba(120,150,210,.18)'); g.restore();
  for (let i = 0; i < 26; i++) { const x = 400 + hash(i) * 120, y = 410 + hash(i * 3) * 40; nvLine([[x, y], [x - 10, y + 18 + 14 * hash(i * 7)]], 1.4, 'rgba(180,210,255,.4)'); }
  // the phone and its glow
  g.save(); g.translate(262, 712); g.rotate(-.5); g.fillStyle = '#0a0c10'; g.fillRect(-26, -46, 52, 92); g.fillStyle = lg(0, -40, 0, 40, ['#dff0ff', '#8ab8ff']); g.fillRect(-21, -40, 42, 80); g.restore();
  g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = rg(262, 700, 10, 300, ['rgba(140,190,255,.38)', 'rgba(60,100,200,.1)', 'rgba(0,0,0,0)']); g.fillRect(0, 300, 700, 700); g.restore(); });
function elSit(x, y, s, t, o = {}) { g.save(); g.translate(x, y + Math.sin(t * 1.3) * 2); g.scale(s * (o.flip ? -1 : 1), s); g.drawImage(elSitC(), -450, -1040); g.restore(); }
// her forearm for the hand shots (cached: a live n3Piece blur on the main canvas can lose the GPU context)
const elArmC = () => pkC('ellaArm', 140, 380, () => n3Piece([[34, 20], [106, 20], [122, 370, 1], [18, 370, 1]], ELS, { gx: [10, 130], sh: 8, sw: 22, sa: .45, lw: 4.5, inner: () => nvLine([[60, 80], [56, 300]], 2, 'rgba(120,70,48,.3)') }));
