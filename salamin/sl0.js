// ================= gas, part 2: MARIO. An office worker in his thirties coming home: short black hair, a light-blue polo, a sling bag, dark slacks.
// He is drawn three ways, each its own illustration (no rig, no tube limbs): standing seen from behind (also used dark, as a backlit shape in the doorway),
// his head in profile (the moment he smells it), and over his shoulder as his arm goes to the switch. Same piece recipe as the narrator (n3Piece). =================
const MRS = ['#f0d0ae', '#d6ab86', '#a2755a'], MRP = ['#c3d2e6', '#93a6c0', '#63748e', '#414d60'], MRT = ['#454b62', '#2c3142', '#1b1e2a', '#11131b'], MRH = ['#2c2018', '#18110c', '#0a0706'];
// ---- standing, from behind. phone = true lifts his right hand to his ear ----
function mrFigC(phone) { return pkC('mario' + (phone ? 'P' : ''), 700, 1500, () => { const M = pts => pts.map(p => [700 - p[0], p[1], p[2]]).reverse();
  // shoes (heels toward us)
  for (const pts of [[[236, 1400, 1], [336, 1400, 1], [340, 1468], [230, 1468]], [[370, 1400, 1], [468, 1400, 1], [474, 1468], [364, 1468]]]) n3Piece(pts, ['#4a3a2e', '#261a12', '#0e0906'], { sh: 6, sw: 16, lw: 4.5, inner: () => { g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(220, 1452, 270, 16); } });
  // slacks: his weight on the left leg
  const legL = [[350, 780, 1], [190, 730], [196, 1000], [224, 1200], [238, 1412, 1], [336, 1412, 1], [342, 1200], [352, 1000]], legR = [[350, 780, 1], [510, 730], [506, 1000], [484, 1200], [470, 1412, 1], [370, 1412, 1], [362, 1200], [350, 1000]];
  for (const [pts, cx] of [[legL, 286], [legR, 420]]) n3Piece(pts, MRT, { gx: [150, 550], tex: 'coat', sh: 12, sw: 34, inner: () => { n3Fold([[cx - 44, 1090], [cx, 1108], [cx + 40, 1094]], 6, .3); n3Fold([[cx - 40, 1370], [cx, 1388], [cx + 40, 1372]], 6, .35); nvLine([[cx - 46, 860], [cx - 10, 880], [cx + 30, 866]], 2.4, 'rgba(0,0,0,.5)'); g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 2.4; g.strokeRect(cx - 44, 800, 78, 70); } });
  // arms: the left hangs, the right hangs or goes up to the ear
  const arm = (pts, hand) => { n3Piece(pts, MRS, { gx: [100, 600], sh: 8, sw: 22, sa: .45, lw: 4.5, inner: () => nvLine([[pts[0][0] + 14, 520], [pts[0][0] + 20, 640]], 2, 'rgba(120,70,48,.35)') });
    n3Piece(hand, MRS, { gx: [100, 600], sh: 6, sw: 16, sa: .45, lw: 4, inner: () => { const hx = hand[0][0]; for (let i = 1; i < 4; i++) nvLine([[hx + i * 13, 838], [hx + i * 13 - 2, 890]], 1.8, 'rgba(110,60,40,.6)'); } }); };
  arm([[128, 470, 1], [206, 484, 1], [198, 630], [188, 782, 1], [140, 782, 1], [128, 630]], [[136, 778, 1], [192, 778, 1], [200, 846], [184, 898], [150, 900], [130, 852]]);
  if (!phone) arm(M([[128, 470, 1], [206, 484, 1], [198, 630], [188, 782, 1], [140, 782, 1], [128, 630]]), M([[136, 778, 1], [192, 778, 1], [200, 846], [184, 898], [150, 900], [130, 852]]));
  // the polo's back: collar, yoke seam, folds at the waist; then the short sleeves
  n3Piece([[296, 254], [404, 254], [522, 300], [514, 430], [500, 620], [512, 772, 1], [188, 772, 1], [200, 620], [186, 430], [178, 300]], MRP, { gx: [150, 550], sh: 14, sw: 44, inner: () => { nvLine([[190, 344], [350, 372], [510, 344]], 2.4, 'rgba(40,50,70,.5)'); n3Fold([[350, 380], [346, 560], [352, 760]], 7, .22); n3Fold([[230, 600], [300, 640], [330, 700]], 7, .28); n3Fold([[470, 600], [400, 640], [370, 700]], 7, .28); n3Fold([[210, 720], [280, 744]], 5, .25); nvLine([[190, 760], [510, 760]], 2, 'rgba(40,50,70,.45)'); } });
  for (const pts of phone ? [[[180, 298], [150, 332], [126, 472, 1], [208, 488, 1], [216, 340]]] : [[[180, 298], [150, 332], [126, 472, 1], [208, 488, 1], [216, 340]], M([[180, 298], [150, 332], [126, 472, 1], [208, 488, 1], [216, 340]])]) n3Piece(pts, MRP, { gx: [150, 550], sh: 8, sw: 22, lw: 4.5, inner: () => nvLine([[pts[2][0], pts[2][1] - 14], [pts[3][0], pts[3][1] - 14]], 2, 'rgba(40,50,70,.5)') });
  if (phone) { // the right arm: sleeve out to the elbow, forearm up, the hand at his ear holding the phone
    n3Piece([[520, 298, 1], [566, 320], [640, 430], [668, 500, 1], [600, 540, 1], [540, 440], [500, 380]], MRP, { gx: [150, 650], sh: 8, sw: 22, lw: 4.5 });
    n3Piece([[606, 536, 1], [666, 500, 1], [650, 380], [560, 210], [500, 190], [486, 232], [540, 300], [590, 420]], MRS, { gx: [300, 700], sh: 8, sw: 22, sa: .45, lw: 4.5 }); }
  // the sling bag: strap across the back, the bag on his left hip
  n3Piece([[462, 268, 1], [494, 280, 1], [236, 716, 1], [204, 700, 1]], ['#3a2e24', '#221a14', '#100c08'], { flat: 1, lw: 3.5, inner: () => nvLine([[478, 276], [220, 708]], 1.6, 'rgba(255,230,200,.14)') });
  n3Piece([[150, 690], [290, 680], [300, 840], [160, 852]], ['#4a3a2c', '#2c2018', '#14100a'], { sh: 8, sw: 22, lw: 4.5, inner: () => { nvLine([[166, 724], [288, 716]], 3, 'rgba(0,0,0,.6)'); nvLine([[166, 730], [288, 722]], 1.6, 'rgba(230,200,150,.3)'); circ(280, 720, 6, '#c8a850'); } });
  // neck, ears, the back of his head
  n3Piece([[304, 210, 1], [396, 210, 1], [406, 270], [294, 270]], MRS, { gx: [250, 450], sh: 6, sw: 18, sa: .5, lw: 4, inner: () => { g.fillStyle = lg(0, 210, 0, 250, ['rgba(60,30,20,.6)', 'rgba(60,30,20,0)']); g.fillRect(290, 210, 120, 44); } });
  for (const sd of [-1, 1]) n3Piece([[350 + sd * 84, 134], [350 + sd * 100, 130], [350 + sd * 104, 164], [350 + sd * 94, 190], [350 + sd * 82, 184]], MRS, { gx: [250, 450], sh: 3, sw: 8, lw: 3.5 });
  n3Piece([[264, 150], [272, 72], [350, 36], [428, 72], [436, 150], [432, 208], [398, 234], [302, 234], [268, 208]], MRH, { gx: [250, 450], sh: 10, sw: 30, lw: 5, inner: () => { for (let i = 0; i < 220; i++) { const x = 266 + hash(i * 1.3) * 168, y = 40 + hash(i * 2.9) * 190; nvLine([[x, y], [x + (x - 350) * .06, y + 16 + 10 * hash(i)]], 1.5, hash(i * 5) > .78 ? 'rgba(150,120,90,.35)' : 'rgba(0,0,0,.4)'); } nvLine([[300, 228], [350, 238], [400, 228]], 2, 'rgba(0,0,0,.5)'); } });
  if (phone) { n3Piece([[446, 96, 1], [484, 100, 1], [494, 210, 1], [456, 208, 1]], ['#2a2e36', '#14171c', '#08090c'], { flat: 1, lw: 3.5 });   // the phone at his ear, then the fingers over it
    n3Piece([[472, 176], [524, 170], [540, 220], [512, 250], [468, 232]], MRS, { gx: [300, 700], sh: 5, sw: 12, lw: 4, inner: () => { for (let i = 1; i < 4; i++) nvLine([[476 + i * 13, 180], [480 + i * 13, 232]], 1.8, 'rgba(110,60,40,.6)'); } }); } }); }
// the same figure as a dark backlit shape with a warm rim on the side the light comes from
function mrSilC() { return pkC('marioSil', 700, 1500, () => { const F = mrFigC(false), c = g.canvas; g.drawImage(F, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#0b0b10'; g.fillRect(0, 0, 700, 1500); g.globalCompositeOperation = 'source-over';
  const R = mk(700, 1500), rx = R.getContext('2d'); rx.drawImage(F, 0, 0); rx.globalCompositeOperation = 'source-in'; rx.fillStyle = '#ffd9a4'; rx.fillRect(0, 0, 700, 1500); rx.globalCompositeOperation = 'destination-out'; rx.drawImage(F, 12, 3); g.drawImage(R, 0, 0);
  g.globalCompositeOperation = 'source-atop'; g.globalAlpha = .16; g.drawImage(F, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }); }
function mrFig(x, y, s, t, o = {}) { const C = o.sil ? mrSilC() : mrFigC(!!o.phone); g.save(); g.translate(x, y); g.rotate(Math.sin(t * .8) * .006); g.scale((o.flip ? -1 : 1) * s, s * (1 + Math.sin(t * 1.5) * .004)); g.drawImage(C, -350, -1470); g.restore(); }

// ---- his head in profile, facing left: he has just smelled it. Brow up, eye wide, the mouth a little open ----
const mrProfileC = () => pkC('marioProfile', 900, 1100, () => {
  // face and neck in one piece
  n3Piece([[372, 208], [322, 250], [298, 320], [290, 372], [302, 398, 1], [268, 470], [246, 506], [258, 530], [290, 538, 1], [284, 562], [264, 588], [278, 602, 1], [270, 624], [292, 646], [284, 690], [312, 730], [376, 744], [388, 830], [400, 940, 1], [640, 940, 1], [624, 780], [612, 660], [650, 560], [664, 440], [640, 320], [560, 222], [460, 192]], MRS, { gx: [240, 720], sh: 14, sw: 44, sa: .42, lw: 5, inner: () => {
    n3Soft(() => { g.fillStyle = 'rgba(120,64,44,.22)'; g.beginPath(); g.ellipse(440, 570, 60, 100, .3, 0, TAU); g.fill(); g.fillStyle = 'rgba(100,52,36,.4)'; g.beginPath(); g.ellipse(500, 800, 130, 50, .1, 0, TAU); g.fill(); g.fillStyle = 'rgba(120,64,44,.25)'; g.beginPath(); g.ellipse(352, 420, 40, 26, 0, 0, TAU); g.fill();
      g.fillStyle = 'rgba(255,240,222,.4)'; g.beginPath(); g.ellipse(330, 300, 22, 50, .2, 0, TAU); g.fill(); g.beginPath(); g.ellipse(272, 490, 10, 26, .3, 0, TAU); g.fill(); g.beginPath(); g.ellipse(380, 500, 30, 20, 0, 0, TAU); g.fill(); }, 18);
    for (let i = 0; i < 700; i++) { const x = 290 + hash(i * 1.3) * 250, y = 560 + hash(i * 2.9) * 180; if (x < 300 + (y - 560) * .1 || y > 700 + (x - 300) * .12 || (x > 420 && y < 640 - (x - 420) * .5)) continue; g.fillStyle = `rgba(40,30,30,${.14 + .2 * hash(i * 5.1)})`; g.fillRect(x, y, 1.6, 1.6); } } });   // a little stubble
  // the polo's collar and shoulder
  n3Piece([[280, 900], [372, 800], [520, 776], [690, 800], [900, 900, 1], [900, 1100, 1], [200, 1100, 1]], MRP, { gx: [200, 900], sh: 14, sw: 40, lw: 5, inner: () => { n3Fold([[520, 800], [610, 920], [650, 1100]], 8, .3); nvLine([[372, 800], [440, 880], [420, 980]], 3, 'rgba(40,50,70,.6)'); nvLine([[440, 880], [520, 800]], 3, 'rgba(40,50,70,.5)'); } });
  // the jaw line, the cheek fold, the nostril and the wing of the nose
  nvLine([[310, 728], [420, 720], [520, 660], [556, 570]], 3, 'rgba(110,60,40,.55)'); nvLine([[320, 540], [336, 580], [330, 620]], 2.4, 'rgba(110,60,40,.5)');
  nvLine([[300, 494], [312, 516], [296, 534]], 3, 'rgba(90,44,28,.85)'); g.fillStyle = '#3a1a10'; g.beginPath(); g.ellipse(282, 524, 9, 5, .5, 0, TAU); g.fill();
  // the eye, wide: white, iris, the upper lid, lashes, the raised brow
  { const E = n3Path([[320, 408], [344, 394], [368, 400, 1], [366, 418], [344, 424], [326, 420]]); g.save(); g.fillStyle = '#f4efe8'; g.fill(E); g.clip(E); circ(334, 409, 12, rg(331, 406, 2, 12, ['#7a5230', '#3e2412', '#160a04'])); circ(332, 409, 5.5, '#050302'); circ(337, 404, 3, 'rgba(255,255,255,.95)'); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(310, 384, 70, 10); g.restore(); g.strokeStyle = N3.ink; g.lineWidth = 2.4; g.stroke(E); }
  nvLine([[316, 406], [342, 390], [372, 398]], 4.5, '#1a0e08'); nvLine([[322, 426], [346, 432], [368, 424]], 2, 'rgba(100,50,34,.6)'); nvLine([[330, 376], [356, 368], [384, 380]], 2, 'rgba(100,50,34,.45)');
  for (let i = 0; i < 60; i++) { const u = (i % 34) / 34 + (i > 33 ? .01 : 0), bx = 294 + u * 104, by = 352 - 16 * Math.sin(u * Math.PI * .8) - u * 6 + (hash(i * 2.1) - .5) * 6; g.strokeStyle = `rgba(24,14,8,${.6 + .35 * hash(i)})`; g.lineWidth = 2.6 - u; g.beginPath(); g.moveTo(bx, by + 4); g.lineTo(bx + 12, by - 3); g.stroke(); }
  nvLine([[310, 300], [350, 292]], 2, 'rgba(110,60,40,.4)'); nvLine([[306, 322], [352, 316]], 2, 'rgba(110,60,40,.35)');   // the brow lifting the forehead
  // lips, parted
  g.fillStyle = '#8e5444'; g.beginPath(); g.moveTo(266, 588); g.quadraticCurveTo(290, 578, 322, 596); g.quadraticCurveTo(294, 604, 276, 602); g.closePath(); g.fill(); g.fillStyle = '#2a0e0a'; g.beginPath(); g.moveTo(276, 602); g.quadraticCurveTo(300, 600, 322, 598); g.quadraticCurveTo(300, 616, 274, 612); g.closePath(); g.fill();
  g.fillStyle = '#b07060'; g.beginPath(); g.moveTo(272, 614); g.quadraticCurveTo(296, 616, 320, 600); g.quadraticCurveTo(306, 636, 276, 634); g.closePath(); g.fill(); nvLine([[322, 596], [334, 604]], 2.6, '#2a100a');
  // the ear
  n3Piece([[566, 420], [606, 408], [624, 460], [608, 524], [578, 534], [562, 480]], MRS, { gx: [540, 640], sh: 5, sw: 14, lw: 4, inner: () => { nvLine([[580, 432], [606, 436], [610, 480], [594, 512]], 2.6, 'rgba(100,50,34,.65)'); g.fillStyle = 'rgba(70,30,20,.5)'; g.beginPath(); g.ellipse(588, 474, 8, 20, .2, 0, TAU); g.fill(); } });
  // hair: short, combed back, a sideburn in front of the ear
  n3Piece([[372, 206], [430, 150], [540, 128], [650, 180], [708, 300], [710, 440], [690, 540], [650, 596], [626, 566], [622, 470], [606, 404], [570, 410], [560, 480, 1], [534, 404], [520, 330], [470, 290], [420, 252]], MRH, { gx: [360, 720], sh: 12, sw: 36, lw: 5, inner: () => { for (let i = 0; i < 420; i++) { const x = 372 + hash(i * 1.3) * 330, y = 130 + hash(i * 2.9) * 500, a = .5 + (x - 372) / 330 * .9; nvLine([[x, y], [x + Math.cos(a) * 22, y + Math.sin(a) * 22]], 1.6, hash(i * 5) > .76 ? 'rgba(160,126,96,.38)' : 'rgba(0,0,0,.4)'); } } });
  // night light over him: warm from the door at his face, cold behind
  g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = lg(240, 0, 760, 0, ['rgba(255,206,150,.28)', 'rgba(10,14,30,.12)', 'rgba(8,12,30,.42)', 'rgba(6,10,26,.55)']); g.fillRect(0, 0, 900, 1100); g.restore();
  // a cool rim down the back of his head and neck so the shape reads against the dark
  g.save(); g.globalCompositeOperation = 'source-atop'; g.strokeStyle = 'rgba(150,190,255,.3)'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(650, 184); g.quadraticCurveTo(716, 320, 706, 460); g.quadraticCurveTo(690, 560, 650, 596); g.lineTo(630, 700); g.lineTo(640, 900); g.stroke(); g.restore(); });
function mrProfile(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.rotate((o.tilt || 0) + Math.sin(t * 1.1) * .008); g.scale(s, s); g.drawImage(mrProfileC(), -450, -550);
  if (o.sniff) for (let i = 0; i < 3; i++) { const p = ((t * 1.4 + i / 3) % 1); g.strokeStyle = `rgba(214,236,150,${.7 * (1 - p) * o.sniff})`; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(-320 + p * 90, -10 + i * 22); g.quadraticCurveTo(-270 + p * 90, -30 + i * 22, -226 + p * 40, -24 + i * 10); g.stroke(); }
  g.restore(); }

// ---- over his shoulder: the back of his head, the shoulder, the arm going out to the switch; the hand is the five-finger kit ----
const mrReachC = () => pkC('marioReach', 1080, 1920, () => {
  // shoulder and upper back
  n3Piece([[-40, 1920, 1], [-40, 1380], [80, 1260], [300, 1220], [470, 1300], [560, 1500], [600, 1920, 1]], MRP, { gx: [-40, 700], sh: 16, sw: 50, lw: 6, inner: () => { n3Fold([[300, 1300], [360, 1500], [380, 1800]], 9, .28); n3Fold([[120, 1400], [160, 1700]], 8, .22); nvLine([[60, 1290], [250, 1250], [440, 1310]], 3, 'rgba(40,50,70,.5)'); nvLine([[130, 1300], [330, 1860]], 22, '#221a14'); } });
  // the sleeve, then the forearm rising to the right
  n3Piece([[400, 1260], [470, 1180], [600, 1090, 1], [676, 1190, 1], [600, 1300], [500, 1400]], MRP, { gx: [300, 760], sh: 10, sw: 30, lw: 5, inner: () => nvLine([[592, 1104], [664, 1196]], 2.4, 'rgba(40,50,70,.55)') });
  n3Piece([[606, 1098, 1], [672, 1186, 1], [770, 1040], [806, 940, 1], [744, 900, 1], [690, 980]], MRS, { gx: [560, 860], sh: 10, sw: 28, sa: .45, lw: 5, inner: () => nvLine([[660, 1100], [760, 960]], 2, 'rgba(120,70,48,.35)') });
  // neck, ear, the back of the head
  n3Piece([[170, 1080, 1], [330, 1080, 1], [350, 1250], [150, 1250]], MRS, { gx: [100, 400], sh: 10, sw: 26, sa: .5, lw: 5 });
  n3Piece([[388, 900], [420, 892], [432, 960], [414, 1020], [388, 1010]], MRS, { gx: [300, 450], sh: 5, sw: 12, lw: 4 });
  n3Piece([[90, 880], [110, 720], [250, 640], [380, 700], [410, 860], [400, 1020], [340, 1110], [160, 1110], [100, 1020]], MRH, { gx: [80, 420], sh: 16, sw: 46, lw: 6, inner: () => { for (let i = 0; i < 420; i++) { const x = 92 + hash(i * 1.3) * 316, y = 646 + hash(i * 2.9) * 460; nvLine([[x, y], [x + (x - 250) * .05, y + 26 + 14 * hash(i)]], 1.8, hash(i * 5) > .78 ? 'rgba(150,120,90,.35)' : 'rgba(0,0,0,.4)'); } } });
  g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = lg(0, 0, 900, 0, ['rgba(10,16,40,.28)', 'rgba(0,0,0,0)']); g.fillRect(0, 0, 1080, 1920); g.restore(); });
// reach k 0..1: the hand travels to the switch; stop < 1 holds it short
function mrReach(t, k, o = {}) { g.drawImage(mrReachC(), 0, 0); const u = ss(clamp(k)), tipX = lerp(700, 800, u), tipY = lerp(900, 770, u), rot = 3.79, hu = 300, c = Math.cos(rot), s_ = Math.sin(rot), lx = -hu * .17 + Math.cos(Math.PI / 2 - .1) * hu * .45, ly = hu * .45 + Math.sin(Math.PI / 2 - .1) * hu * .45;
  ysHand(tipX - (c * lx - s_ * ly), tipY - (s_ * lx + c * ly), hu, t, { rot, curl: [0, .9, .9, .9], thumbA: .12, thumbCurl: .8, sleeve: false }); return [tipX, tipY]; }
