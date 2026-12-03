// ================= bulunan, part 1: JEROME, 24, a call-centre agent eating alone at 3 AM. Drawn like Mario (piece recipe, one light):
// his head in profile with three faces (eating, choking, the first breath), and his whole body as a backlit shape at the table and over the chair back.
// Faces left. Skin warmer and redder when he chokes. =================
const JRS = ['#e8c4a0', '#c89a74', '#94664a'], JRSC = ['#e8a890', '#c8766a', '#8a4642'], JRH = ['#3a3a42', '#22222a', '#0e0e12'], JRHAIR = ['#2a1e16', '#140e0a', '#060403'];
function jrProfileC(expr) { return pkC('jr' + expr, 900, 1100, () => { const choke = expr === 'choke', S = choke ? JRSC : JRS;
  // face and neck in one piece
  n3Piece([[372, 208], [322, 250], [298, 320], [290, 372], [302, 398, 1], [268, 470], [246, 506], [258, 530], [290, 538, 1], [284, 562], [264, 588], [278, 602, 1], [270, 624], [292, 646], [284, 690], [312, 730], [376, 744], [388, 830], [400, 940, 1], [640, 940, 1], [624, 780], [612, 660], [650, 560], [664, 440], [640, 320], [560, 222], [460, 192]], S, { gx: [240, 720], sh: 14, sw: 44, sa: .42, lw: 5, inner: () => {
    n3Soft(() => { g.fillStyle = 'rgba(120,64,44,.22)'; g.beginPath(); g.ellipse(440, 570, 60, 100, .3, 0, TAU); g.fill(); g.fillStyle = 'rgba(100,52,36,.4)'; g.beginPath(); g.ellipse(500, 800, 130, 50, .1, 0, TAU); g.fill();
      g.fillStyle = 'rgba(255,240,222,.4)'; g.beginPath(); g.ellipse(330, 300, 22, 50, .2, 0, TAU); g.fill(); g.beginPath(); g.ellipse(272, 490, 10, 26, .3, 0, TAU); g.fill(); g.beginPath(); g.ellipse(380, 500, 30, 20, 0, 0, TAU); g.fill();
      if (choke) { g.fillStyle = 'rgba(200,40,50,.35)'; g.beginPath(); g.ellipse(400, 480, 120, 160, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(120,40,90,.3)'; g.beginPath(); g.ellipse(300, 640, 50, 40, 0, 0, TAU); g.fill(); } }, 18);
    if (choke) { for (const [a, b, c] of [[[470, 760], [500, 700], [480, 640]], [[540, 780], [560, 720], [570, 660]], [[350, 290], [372, 260], [366, 230]]]) { nvLine([a, b, c], 5, 'rgba(90,30,60,.55)'); nvLine([a, b, c], 2, 'rgba(255,160,160,.35)'); } for (let i = 0; i < 8; i++) { const x = 330 + hash(i * 3) * 200, y = 260 + hash(i * 5) * 200; mkEll2(x, y, 4, 7, 'rgba(255,255,255,.6)'); } }   // veins, sweat
    if (expr === 'relief') for (let i = 0; i < 10; i++) { const x = 320 + hash(i * 3) * 220, y = 260 + hash(i * 5) * 260; mkEll2(x, y, 4, 7, 'rgba(255,255,255,.55)'); } } });
  // the hoodie, the lanyard
  n3Piece([[280, 900], [372, 800], [520, 776], [690, 800], [900, 900, 1], [900, 1100, 1], [200, 1100, 1]], JRH, { gx: [200, 900], sh: 14, sw: 40, lw: 5, inner: () => { n3Fold([[520, 800], [610, 920], [650, 1100]], 8, .3); nvLine([[372, 800], [430, 900], [410, 1100]], 12, '#1a6ad8'); nvLine([[372, 800], [430, 900], [410, 1100]], 3, 'rgba(255,255,255,.3)'); for (let i = 0; i < 4; i++) nvLine([[300 + i * 20, 860 + i * 10], [340 + i * 20, 1100]], 6, 'rgba(0,0,0,.25)'); } });
  // jaw, cheek fold, nose
  nvLine([[310, 728], [420, 720], [520, 660], [556, 570]], 3, 'rgba(110,60,40,.55)'); nvLine([[320, 540], [336, 580], [330, 620]], 2.4, 'rgba(110,60,40,.5)');
  nvLine([[300, 494], [312, 516], [296, 534]], 3, 'rgba(90,44,28,.85)'); g.fillStyle = '#3a1a10'; g.beginPath(); g.ellipse(282, 524, 9, 5, .5, 0, TAU); g.fill();
  // the eye: normal / bulging / shut
  if (expr === 'relief') { nvLine([[318, 412], [344, 420], [370, 410]], 4, '#1a0e08'); for (let i = 0; i < 5; i++) nvLine([[322 + i * 10, 418], [318 + i * 10, 428]], 1.6, '#1a0e08'); }
  else { const big = choke ? 1.35 : 1, E = n3Path([[320 - 4 * big, 408], [344, 394 - 8 * (big - 1) * 10 / 3.5], [370, 400, 1], [366, 418 + 4 * (big - 1)], [344, 426 + 6 * (big - 1)], [324, 420]]); g.save(); g.fillStyle = '#f6f0ea'; g.fill(E); g.clip(E); const ir = choke ? 9 : 12; circ(334, 410, ir, rg(331, 406, 2, ir, ['#6a4428', '#3a2010', '#140a04'])); circ(332, 410, ir * .45, '#050302'); circ(336, 405, 3, 'rgba(255,255,255,.95)'); if (choke) for (let i = 0; i < 6; i++) nvLine([[366, 404 + i * 3], [352, 408 + i * 2]], 1, 'rgba(200,40,40,.5)'); g.restore(); g.strokeStyle = N3.ink; g.lineWidth = 2.4; g.stroke(E); nvLine([[316, 404], [342, 388 - (choke ? 8 : 0)], [372, 396]], 4.5, '#1a0e08'); }
  // the brow: raised and pinched when choking
  for (let i = 0; i < 60; i++) { const u = (i % 34) / 34, bx = 294 + u * 104, by = (choke ? 340 : 352) - 16 * Math.sin(u * Math.PI * .8) - u * (choke ? -10 : 6) + (hash(i * 2.1) - .5) * 6; g.strokeStyle = `rgba(24,14,8,${.6 + .35 * hash(i)})`; g.lineWidth = 2.6 - u; g.beginPath(); g.moveTo(bx, by + 4); g.lineTo(bx + 12, by - 3); g.stroke(); }
  if (choke) for (let i = 0; i < 4; i++) nvLine([[304, 300 + i * 14], [352, 296 + i * 14]], 2, 'rgba(110,40,40,.45)');
  // the mouth: chewing (closed, a bulge in the cheek), choking (gaping, tongue up), the first breath (open, soft)
  if (expr === 'eat') { g.fillStyle = '#9a5848'; g.beginPath(); g.moveTo(266, 596); g.quadraticCurveTo(292, 590, 322, 600); g.quadraticCurveTo(294, 612, 270, 606); g.fill(); nvLine([[266, 600], [322, 600]], 3, '#2a100a'); n3Soft(() => mkEll2(360, 600, 34, 26, 'rgba(110,50,30,.35)'), 6); }
  else { const op = choke ? 70 : 40; g.fillStyle = '#1a0606'; g.beginPath(); g.moveTo(262, 586); g.quadraticCurveTo(300, 574, 330, 592); g.quadraticCurveTo(320, 600 + op, 290, 604 + op); g.quadraticCurveTo(262, 600 + op * .6, 262, 586); g.fill(); if (choke) { mkEll2(300, 610 + op * .5, 24, 14, '#b05a5a'); g.fillStyle = '#f4ece0'; g.fillRect(270, 584, 44, 9); } g.strokeStyle = '#8e5444'; g.lineWidth = 7; g.beginPath(); g.moveTo(262, 586); g.quadraticCurveTo(300, 574, 330, 592); g.stroke(); g.beginPath(); g.moveTo(266, 600 + op * .6); g.quadraticCurveTo(292, 606 + op, 322, 600 + op * .5); g.stroke(); }
  // ear and hair
  n3Piece([[566, 420], [606, 408], [624, 460], [608, 524], [578, 534], [562, 480]], S, { gx: [540, 640], sh: 5, sw: 14, lw: 4, inner: () => { nvLine([[580, 432], [606, 436], [610, 480], [594, 512]], 2.6, 'rgba(100,50,34,.65)'); } });
  n3Piece([[372, 206], [400, 150], [470, 110], [560, 104], [660, 150], [716, 280], [712, 430], [690, 540], [650, 596], [626, 566], [622, 470], [606, 404], [570, 410], [560, 480, 1], [534, 404], [520, 330], [470, 270], [400, 240]], JRHAIR, { gx: [360, 720], sh: 12, sw: 36, lw: 5, inner: () => { for (let i = 0; i < 480; i++) { const x = 372 + hash(i * 1.3) * 340, y = 104 + hash(i * 2.9) * 500, a = -.6 + (x - 372) / 340 * 1.6; nvLine([[x, y], [x + Math.cos(a) * 24, y + Math.sin(a) * 24]], 1.6, hash(i * 5) > .78 ? 'rgba(160,126,96,.38)' : 'rgba(0,0,0,.4)'); } } });
  // the phone's cold light on his face, warm bulb behind
  g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = lg(240, 0, 760, 0, ['rgba(150,190,255,.3)', 'rgba(10,14,30,.1)', 'rgba(8,12,30,.4)', 'rgba(6,10,26,.55)']); g.fillRect(0, 0, 900, 1100); g.restore();
  g.save(); g.globalCompositeOperation = 'source-atop'; g.strokeStyle = 'rgba(255,200,140,.4)'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(650, 160); g.quadraticCurveTo(724, 300, 714, 450); g.quadraticCurveTo(696, 560, 650, 600); g.lineTo(630, 700); g.lineTo(640, 900); g.stroke(); g.restore(); }); }
function jrProfile(x, y, s, t, o = {}) { const ex = o.expr || 'eat'; g.save(); g.translate(x + (ex === 'choke' ? Math.sin(t * 40) * 3 : 0), y); g.rotate((o.tilt || 0) + Math.sin(t * 1.1) * .008); g.scale(s * (o.flip ? -1 : 1), s); g.drawImage(jrProfileC(ex), -450, -550); g.restore(); }
// ---- Jerome's whole body as a backlit shape (warm rim): seated at the table; standing bent over the chair back ----
function jrShape(pts, rim) { const P = n3Path(pts); g.fillStyle = '#0c0a0e'; g.fill(P); g.save(); g.clip(P); g.strokeStyle = rim; g.lineWidth = 14; g.filter = 'blur(4px)'; g.translate(-6, -4); g.stroke(P); g.filter = 'none'; g.restore(); g.strokeStyle = '#050406'; g.lineWidth = 4; g.stroke(P); }
const jrSitC = () => pkC('jrSit', 900, 1300, () => { // seated, facing left, leaning a little toward the plate
  const R = 'rgba(255,200,140,.85)';
  jrShape([[470, 1240, 1], [520, 1240, 1], [500, 900], [480, 760], [400, 760], [420, 900]], R);                       // far shin
  jrShape([[200, 1240, 1], [260, 1240, 1], [250, 960], [240, 790], [170, 790], [190, 960]], R);                       // near shin
  jrShape([[500, 690], [520, 780], [230, 820], [160, 800], [170, 730], [300, 700]], R);                               // thighs to the knees
  jrShape([[380, 330], [470, 320], [540, 380], [560, 520], [540, 720], [420, 740], [340, 700], [330, 520], [340, 400]], R); // torso, hunched forward
  jrShape([[350, 360], [400, 380], [330, 520], [220, 560], [150, 560], [150, 520], [210, 500], [300, 470]], R);        // the arm to the table
  jrShape([[380, 300], [420, 300], [430, 340], [380, 350]], R);                                                       // neck
  g.save(); g.translate(355, 240); g.rotate(-.25); jrShape([[0, -86], [60, -60], [74, 0], [60, 60], [0, 82], [-56, 60], [-72, 0], [-58, -60]], R); g.restore();   // head
  for (let i = 0; i < 40; i++) nvLine([[300 + hash(i) * 110, 160 + hash(i * 3) * 20], [306 + hash(i) * 110, 150 + hash(i * 3) * 20]], 2, 'rgba(255,200,140,.4)'); });
const jrChairC = () => pkC('jrChair', 900, 1300, () => { // bent at the waist over the chair back: head hanging left, arms down, legs to the floor
  jrShape([[300, 560], [420, 540], [560, 520], [660, 520], [720, 600], [740, 800], [760, 1240, 1], [690, 1240, 1], [670, 820], [640, 680], [560, 640], [440, 650], [320, 680]], 'rgba(255,200,140,.85)');
  jrShape([[230, 580], [290, 600], [300, 680], [250, 730], [180, 720], [160, 650], [180, 600]], 'rgba(255,200,140,.85)');
  jrShape([[330, 640], [380, 650], [350, 820], [330, 900], [296, 900], [306, 800]], 'rgba(255,200,140,.6)');
  jrShape([[420, 650], [470, 660], [450, 830], [430, 900], [396, 900], [404, 800]], 'rgba(255,200,140,.4)'); });
