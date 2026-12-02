// ================= THE NARRATOR, full body, drawn the way the daga lab props are drawn: clean shapes, gradient fills lit from the left, grain and hatch texture, a 5 px ink outline (#0a0806).
// Pose: weight on his right leg, both hands in his trouser pockets, jacket open and pushed back by the forearms; waistcoat, tie, fedora with the brim's shadow over his eyes.
// The clothes are cut as clothes: each garment is its own shape with seams, folds pulling toward the pockets, a trouser crease and break. narratorVec(x, y, s, t, {talk}) puts his feet at (x, y); s = 1 is 2350 px tall. =================
const NV = { ink: '#0a0806' };
const nvP = (pts, smooth = 0) => smooth ? SP(pts, smooth) : (() => { const P = new Path2D(); pts.forEach((p, i) => i ? P.lineTo(p[0], p[1]) : P.moveTo(p[0], p[1])); P.closePath(); return P; })();
const nvBox = pts => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [x, y] of pts) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); } return [a, b, c, d]; };
// one piece: gradient lit from the left, texture (grain, stripes along an angle), hatch on the shadow side, extra shading, then the ink edge
function nvPiece(pts, cols, o = {}) { const P = nvP(pts, o.smooth === undefined ? 2 : o.smooth), [x0, y0, x1, y1] = nvBox(pts);
  g.save(); g.fillStyle = lg(x0, 0, x1, 0, cols); g.fill(P); g.clip(P);
  if (o.grain !== false) { grain(x0, y0, x1 - x0, y1 - y0, Math.round((x1 - x0) * (y1 - y0) / 900), 'rgba(0,0,0,A)', o.vert ? 1 : 0, x0 + y0); grain(x0, y0, x1 - x0, y1 - y0, Math.round((x1 - x0) * (y1 - y0) / 6000), 'rgba(255,240,220,A)', o.vert ? 1 : 0, x0 * 3 + y0); }
  if (o.stripes) for (const [cy0, cy1, ang] of o.stripes) { g.save(); g.beginPath(); g.rect(x0 - 50, cy0, x1 - x0 + 100, cy1 - cy0); g.clip(); hatch(x0 - 60, cy0 - 60, x1 + 60, cy1 + 60, 24, ang, 'rgba(205,205,222,.16)', 1.6); g.restore(); }
  if (o.dark !== false) { g.fillStyle = lg(x0 + (x1 - x0) * (o.dk || .55), 0, x1, 0, ['rgba(0,0,0,0)', `rgba(0,0,0,${o.darkA || .38})`]); g.fillRect(x0, y0, x1 - x0, y1 - y0); hatch(x0 + (x1 - x0) * .62, y0, x1, y1, 8, .9, o.hatchCol || 'rgba(0,0,0,.22)', 1.8); }
  if (o.lit) { g.globalCompositeOperation = 'screen'; g.fillStyle = lg(x0, 0, x0 + (x1 - x0) * .35, 0, [`rgba(255,226,180,${o.lit})`, 'rgba(255,226,180,0)']); g.fillRect(x0, y0, x1 - x0, y1 - y0); g.globalCompositeOperation = 'source-over'; }
  if (o.inner) o.inner();
  g.restore(); g.strokeStyle = NV.ink; g.lineWidth = o.lw || 5; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(P); return P; }
const nvLine = (pts, w = 3, col = 'rgba(0,0,0,.55)') => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length - 1; i++) g.quadraticCurveTo(pts[i][0], pts[i][1], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2); g.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]); g.stroke(); };
// a fold: a dark crease with a light ridge beside it (cloth catching the lamp)
const nvFold = (pts, w = 3) => { nvLine(pts, w + 3, 'rgba(0,0,0,.35)'); nvLine(pts, w * .55, 'rgba(0,0,0,.75)'); g.save(); g.translate(-3, -2); nvLine(pts, 2, 'rgba(210,210,230,.2)'); g.restore(); };
const WOOL = ['#4a4a5e', '#30303e', '#1c1c26'], WOOLD = ['#3c3c4c', '#262632', '#15151c'], SKINC = ['#f0d0ae', '#d6ab86', '#a2755a'];

const NARV = paint(mk(1000, 2400), (w, h) => {
  // ---- shoes: polished oxfords, the right foot turned out ----
  for (const [pts, cx] of [[[[372, 2242], [478, 2242], [494, 2290], [504, 2330], [490, 2352], [370, 2354], [358, 2318]], 430], [[[548, 2242], [640, 2242], [672, 2282], [704, 2322], [698, 2350], [562, 2354], [546, 2318]], 615]]) {
    nvPiece(pts, ['#5a3a24', '#2a1a10', '#0c0604'], { grain: false, smooth: 2, dark: false, inner: () => { g.fillStyle = 'rgba(255,230,200,.35)'; g.beginPath(); g.ellipse(cx - 10, 2300, 36, 9, -.1, 0, TAU); g.fill(); nvLine([[cx - 40, 2262], [cx, 2256], [cx + 40, 2264]], 2.4, 'rgba(0,0,0,.6)'); g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(cx - 70, 2340, 150, 14); } }); }
  // ---- trousers: weight on his right (viewer's left) leg, the other relaxed; crease down each, folds at the knee, the break over the shoe ----
  nvPiece([[342, 1108], [502, 1108], [498, 1320], [486, 1720], [480, 2252], [370, 2252], [362, 1720], [342, 1320]], WOOL, { smooth: 1, stripes: [[1100, 2260, Math.PI / 2 + .01]], dk: .5,
    inner: () => { nvLine([[428, 1130], [426, 1700], [428, 2244]], 2.2, 'rgba(220,220,240,.28)'); nvFold([[380, 2196], [428, 2214], [474, 2196]]); nvFold([[386, 1712], [420, 1730]], 2.4); nvFold([[460, 1720], [440, 1744]], 2.4); } });
  nvPiece([[500, 1108], [660, 1108], [662, 1320], [638, 1720], [646, 2252], [542, 2252], [524, 1720], [504, 1320]], WOOL, { smooth: 1, stripes: [[1100, 1720, Math.PI / 2 - .02], [1720, 2260, Math.PI / 2 + .02]], dk: .45,
    inner: () => { nvLine([[578, 1130], [580, 1720], [594, 2244]], 2.2, 'rgba(220,220,240,.22)'); nvFold([[548, 2190], [594, 2212], [640, 2190]]); nvFold([[534, 1690], [566, 1716], [600, 1700]], 2.6); nvFold([[540, 1760], [580, 1770]], 2.2); } });
  nvPiece([[444, 320], [556, 320], [566, 420], [500, 432], [434, 420]], SKINC, { smooth: 2, grain: false, darkA: .3, lw: 4.5, inner: () => { g.fillStyle = lg(0, 330, 0, 400, ['rgba(60,30,20,.6)', 'rgba(60,30,20,0)']); g.fillRect(430, 320, 140, 90); } });
  // ---- waistcoat with its pointed hem and buttons, the shirt and tie in the V ----
  nvPiece([[430, 412], [570, 412], [560, 700], [500, 640]], ['#f4ede0', '#dcd2bc', '#b2a890'], { smooth: 0, grain: false, darkA: .2, lw: 4 });
  nvPiece([[486, 418], [514, 418], [512, 450], [488, 450]], ['#a82a30', '#7a1820', '#4a0a10'], { smooth: 0, grain: false, dark: false, lw: 3.5 });
  nvPiece([[488, 450], [512, 450], [526, 620], [500, 660], [474, 620]], ['#9a2228', '#6a1218', '#3e080c'], { smooth: 0, grain: false, dark: false, lw: 3.5, inner: () => hatch(460, 440, 540, 680, 18, -.7, 'rgba(0,0,0,.35)', 6) });
  for (const sd of [-1, 1]) nvPiece([[500, 422], [500 + sd * 46, 398], [500 + sd * 68, 424], [500 + sd * 50, 470], [500 + sd * 14, 450]], ['#f8f2e6', '#e2d8c2', '#bcb29a'], { smooth: 0, grain: false, dark: false, lw: 3.5 });   // collar points
  nvPiece([[372, 470], [452, 470], [500, 640], [548, 470], [628, 470], [652, 720], [656, 1110], [580, 1176], [500, 1140], [420, 1176], [344, 1110], [348, 720]], WOOLD, { smooth: 0, stripes: [[400, 1200, Math.PI / 2]], darkA: .3,
    inner: () => { for (let k = 0; k < 5; k++) { g.fillStyle = '#0c0c10'; g.beginPath(); g.arc(500, 690 + k * 90, 9, 0, TAU); g.fill(); g.strokeStyle = 'rgba(210,210,226,.4)'; g.lineWidth = 1.6; g.stroke(); } nvLine([[500, 640], [500, 1140]], 2, 'rgba(0,0,0,.6)');
      for (const sd of [-1, 1]) { nvLine([[500 + sd * 30, 880], [500 + sd * 110, 874]], 2.6, 'rgba(0,0,0,.6)'); nvFold([[500 + sd * 20, 760], [500 + sd * 120, 820], [500 + sd * 150, 980]], 2); } } });
  // ---- jacket: two front panels, open and pushed back behind the forearms; peak lapels; flap pockets; folds pulling toward the pockets ----
  for (const sd of [-1, 1]) { const X = v => 500 + sd * (v - 500);
    nvPiece([[X(452), 404], [X(330), 432], [X(236), 470], [X(208), 540], [X(200), 720], [X(214), 940], [X(232), 1120], [X(226), 1300], [X(214), 1430], [X(340), 1446], [X(330), 1330], [X(300), 1190], [X(330), 1080], [X(372), 1000], [X(410), 780], [X(450), 560]].map(p => p),
      sd < 0 ? WOOL : WOOLD, { smooth: 1, stripes: [[400, 1460, Math.PI / 2 + sd * .03]], dk: sd < 0 ? .6 : .3, darkA: sd < 0 ? .3 : .45, lit: sd < 0 ? .12 : 0,
        inner: () => { nvFold([[X(300), 640], [X(330), 900], [X(350), 1180]], 2.4); nvFold([[X(330), 1090], [X(300), 1180], [X(296), 1300]], 2.2); } });
    // the lapel: from the collar round the peak and down to the roll point
    nvPiece([[X(458), 404], [X(400), 418], [X(352), 470], [X(320), 520], [X(372), 512], [X(356), 560], [X(410), 790], [X(436), 640], [X(464), 470]], sd < 0 ? ['#56566c', '#3a3a4a', '#24242e'] : ['#44445a', '#2c2c3a', '#18181f'], { smooth: 0, darkA: .3, lw: 4,
      inner: () => nvLine([[X(456), 420], [X(430), 560], [X(412), 760]], 2, 'rgba(230,230,246,.25)') });
    if (sd > 0) nvPiece([[640, 610], [720, 600], [724, 616], [644, 626]], ['#f4ede0', '#cfc6b0', '#a89e86'], { smooth: 0, grain: false, dark: false, lw: 2.5 });   // pocket square
  }
  // ---- sleeves: shoulder, elbow out, forearm in to the trouser pocket; the cuff of the shirt shows at the pocket ----
  for (const sd of [-1, 1]) { const X = v => 500 + sd * (v - 500);
    // trouser pocket opening the hand has gone into
    nvPiece([[X(262), 462], [X(222), 500], [X(196), 600], [X(184), 760], [X(178), 880], [X(196), 970], [X(240), 1070], [X(284), 1146], [X(314), 1194], [X(378), 1172], [X(338), 1088], [X(294), 990], [X(262), 892], [X(268), 772], [X(292), 640], [X(312), 540]],
      sd < 0 ? WOOL : WOOLD, { smooth: 1, stripes: [[440, 900, Math.PI / 2 + sd * .1], [880, 1210, Math.PI / 2 - sd * .5]], dk: sd < 0 ? .55 : .25, darkA: sd < 0 ? .32 : .48, lit: sd < 0 ? .14 : 0,
        inner: () => { nvFold([[X(266), 880], [X(232), 900], [X(214), 940]], 2.6); nvFold([[X(258), 920], [X(236), 960]], 2.2); nvFold([[X(290), 1110], [X(320), 1096]], 2); nvFold([[X(230), 560], [X(214), 700]], 1.8);
          nvLine([[X(198), 540], [X(232), 492], [X(284), 470]], 2.6, 'rgba(0,0,0,.5)'); } });   // the shoulder seam
    nvPiece([[X(312), 1186], [X(376), 1166], [X(382), 1184], [X(318), 1204]], ['#f6efe0', '#d8cfba', '#aaa08a'], { smooth: 0, grain: false, dark: false, lw: 3 });   // shirt cuff at the pocket mouth
    nvLine([[X(320), 1204], [X(352), 1196], [X(384), 1184]], 6, NV.ink); nvFold([[X(330), 1214], [X(344), 1262], [X(352), 1320]], 2); nvFold([[X(372), 1206], [X(400), 1250], [X(420), 1300]], 2); nvFold([[X(360), 1214], [X(372), 1280]], 1.6);
  }
  // ---- neck and head ----
  for (const sd of [-1, 1]) nvPiece([[500 + sd * 96, 214], [500 + sd * 118, 220], [500 + sd * 124, 260], [500 + sd * 112, 294], [500 + sd * 96, 290]], SKINC, { smooth: 2, grain: false, darkA: .3, lw: 4 });   // ears
  nvPiece([[404, 160], [596, 160], [606, 236], [600, 296], [578, 336], [540, 362], [500, 368], [460, 362], [422, 336], [400, 296], [394, 236]], SKINC, { smooth: 2, grain: false, dk: .5, darkA: .34, lw: 5,
    inner: () => { // the brim's shadow over the eyes, then the lit lower face
      g.fillStyle = lg(0, 160, 0, 272, ['rgba(16,8,6,.96)', 'rgba(16,8,6,.9)', 'rgba(16,8,6,0)']); g.fillRect(380, 150, 240, 130);
      for (let i = 0; i < 900; i++) { const a = hash(i * 1.3) * Math.PI, r = 70 + 40 * hash(i * 2.2), x = 500 + Math.cos(a) * r * 1.2, y = 290 + Math.sin(a) * r * .7; if (y < 312 && Math.abs(x - 500) < 46) continue; g.fillStyle = `rgba(60,30,20,${.18 + .2 * hash(i * 3)})`; g.fillRect(x, y, 1.6, 1.6); }   // stubble
      g.fillStyle = 'rgba(255,236,214,.4)'; g.beginPath(); g.ellipse(476, 344, 26, 8, 0, 0, TAU); g.fill(); } });   // chin catch
  // nose: the ball and the nostrils just below the shadow line; the mouth; the jaw muscle
  g.fillStyle = 'rgba(255,236,214,.45)'; g.beginPath(); g.ellipse(492, 270, 10, 7, 0, 0, TAU); g.fill();
  nvLine([[478, 268], [470, 282], [482, 290]], 2.6, 'rgba(80,40,24,.8)'); nvLine([[522, 268], [530, 282], [518, 290]], 2.6, 'rgba(80,40,24,.8)');
  g.fillStyle = '#3a1a10'; for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(500 + sd * 11, 288, 7, 3.4, sd * .25, 0, TAU); g.fill(); }
  nvLine([[512, 258], [518, 274]], 2, 'rgba(80,40,24,.5)');
  g.fillStyle = '#9a5a48'; g.beginPath(); g.moveTo(466, 320); g.quadraticCurveTo(486, 310, 500, 314); g.quadraticCurveTo(514, 310, 534, 320); g.quadraticCurveTo(500, 324, 466, 320); g.fill();
  g.fillStyle = '#b87060'; g.beginPath(); g.moveTo(468, 321); g.quadraticCurveTo(500, 342, 532, 321); g.quadraticCurveTo(500, 326, 468, 321); g.fill();
  nvLine([[464, 320], [500, 324], [536, 320]], 3, '#2a100a'); nvLine([[482, 342], [500, 346], [518, 342]], 2, 'rgba(80,40,24,.45)');
  nvLine([[574, 286], [580, 318]], 2.2, 'rgba(80,40,24,.4)'); nvLine([[426, 286], [420, 318]], 2.2, 'rgba(80,40,24,.4)');
  // ---- the fedora: brim with its snap and roll, crown with the centre dent and pinches, a grosgrain band ----
  nvPiece([[268, 172], [304, 150], [400, 138], [500, 136], [600, 138], [696, 150], [732, 172], [704, 196], [600, 208], [500, 210], [400, 208], [296, 196]], ['#4e4a56', '#2e2b34', '#16141a'], { smooth: 2, darkA: .35, lw: 5,
    inner: () => { nvLine([[290, 178], [400, 196], [500, 200], [600, 196], [712, 176]], 3, 'rgba(0,0,0,.6)'); nvLine([[300, 160], [400, 146], [500, 144]], 2.4, 'rgba(230,226,240,.28)'); } });
  nvPiece([[384, 164], [386, 104], [398, 66], [436, 42], [480, 46], [500, 62], [520, 46], [564, 42], [602, 66], [614, 104], [616, 164]], ['#55505e', '#38343e', '#1a181e'], { smooth: 2, darkA: .38, lw: 5,
    inner: () => { nvLine([[500, 66], [504, 110], [500, 138]], 4, 'rgba(0,0,0,.6)'); nvLine([[440, 70], [430, 110]], 3, 'rgba(0,0,0,.4)'); nvLine([[560, 70], [570, 110]], 3, 'rgba(0,0,0,.5)'); nvLine([[404, 80], [396, 140]], 3, 'rgba(230,226,240,.25)');
      g.fillStyle = lg(0, 126, 0, 162, ['#141218', '#0a090c']); g.fillRect(380, 128, 240, 34); nvLine([[384, 130], [616, 128]], 2, 'rgba(200,196,210,.3)'); g.fillStyle = '#0c0b0e'; g.fillRect(560, 122, 28, 44); } });
});
// put him in a scene; talk 0..1 opens the mouth
function narratorVec(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); g.translate(-500, -2354); const SW = 1.16, CUT = 1120, LEG = .86, top = 2354 - (2354 - CUT) * LEG - CUT;
  g.drawImage(NARV, 0, 0, 1000, 440, 500 - 500 * 1.04, top, 1000 * 1.04, 440); g.drawImage(NARV, 0, 440, 1000, CUT - 440, 500 - 500 * SW, top + 440, 1000 * SW, CUT - 440); g.drawImage(NARV, 0, CUT, 1000, 2400 - CUT, 500 - 500 * SW, top + CUT, 1000 * SW, (2400 - CUT) * LEG); g.translate(0, top);
  const op = clamp(o.talk || 0) * 10; if (op > .5) { g.fillStyle = '#1a0806'; g.beginPath(); g.ellipse(500, 322 + op * .3, 28, op * .55, 0, 0, TAU); g.fill(); } g.restore(); }
