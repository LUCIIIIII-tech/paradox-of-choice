// ================= THE NARRATOR v2: one suit, one light. Every wool piece (jacket, sleeves, trousers, lapels) shares ONE fill: the same lamp gradient across the whole figure,
// the same world-aligned pinstripes, the same grain, so the garments read as one suit, not shapes pasted on. Form comes from a soft offset edge shadow inside each piece.
// Pose: standing square, hands clasped behind his back (only the sleeves show), two-button jacket fastened at the waist, peak lapels, white shirt, red tie, fedora.
// narratorVec2(x, y, s, t, {talk}) puts his feet at (x, y); s = 1 is about 2350 px tall. =================
function nv2Wool(pts, sm_ = 1, o = {}) { const P = nvP(pts, sm_), [x0, y0, x1, y1] = nvBox(pts); g.save(); g.fillStyle = lg(150, 0, 850, 0, ['#626278', '#44445a', '#2a2a36', '#17171e']); g.fill(P); g.clip(P);
  g.fillStyle = lg(0, 900, 0, 2350, ['rgba(0,0,0,0)', 'rgba(0,0,0,.35)']); g.fillRect(x0, y0, x1 - x0, y1 - y0);
  grain(x0, y0, x1 - x0, y1 - y0, Math.round((x1 - x0) * (y1 - y0) / 1400), 'rgba(0,0,0,A)', 1, x0 + y0);
  g.strokeStyle = 'rgba(214,214,232,.15)'; g.lineWidth = 1.5; g.beginPath(); for (let x = Math.floor(x0 / 26) * 26 + 6; x < x1; x += 26) { g.moveTo(x, y0); g.lineTo(x, y1); } g.stroke();   // pinstripes, the same on every piece
  g.save(); g.translate(14, 6); g.filter = 'blur(12px)'; g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 34; g.stroke(P); g.restore();             // the form turning away on the shadow side
  g.save(); g.translate(-10, -4); g.filter = 'blur(8px)'; g.strokeStyle = 'rgba(255,232,200,.13)'; g.lineWidth = 18; g.stroke(P); g.restore();    // the lamp catching the lit edges
  hatch(x0 + (x1 - x0) * .6, y0, x1, y1, 9, .9, 'rgba(0,0,0,.16)', 1.6);
  if (o.inner) o.inner(); g.restore(); g.strokeStyle = NV.ink; g.lineWidth = o.lw || 4.5; g.lineJoin = 'round'; g.stroke(P); return P; }

const NARV2 = paint(mk(1000, 2400), (w, h) => {
  // shoes
  for (const [pts, cx] of [[[[326, 2262], [482, 2262], [496, 2300], [500, 2334], [486, 2352], [322, 2354], [310, 2322]], 410], [[[518, 2262], [674, 2262], [690, 2322], [678, 2354], [514, 2352], [500, 2334], [504, 2300]], 590]])
    nvPiece(pts, ['#5a3a24', '#2a1a10', '#0c0604'], { grain: false, smooth: 2, dark: false, inner: () => { g.fillStyle = 'rgba(255,230,200,.35)'; g.beginPath(); g.ellipse(cx - 18, 2306, 40, 9, -.05, 0, TAU); g.fill(); nvLine([[cx - 44, 2280], [cx, 2274], [cx + 44, 2280]], 2.4, 'rgba(0,0,0,.6)'); } });
  // trousers: full, straight legs, a pressed crease, the break over the shoe
  for (const sd of [-1, 1]) { const X = v => 500 + sd * (v - 500);
    nv2Wool([[X(500), 1090], [X(300), 1090], [X(298), 1420], [X(316), 1820], [X(326), 2272], [X(490), 2272], [X(494), 1820], [X(502), 1420]], 0, {
      inner: () => { nvLine([[X(402), 1110], [X(406), 1800], [X(408), 2262]], 2.2, 'rgba(225,225,242,.26)'); nvFold([[X(330), 2214], [X(408), 2236], [X(486), 2214]], 2.4); nvFold([[X(340), 1780], [X(380), 1796]], 2); nvFold([[X(470), 1790], [X(440), 1806]], 2); } }); }
  // arms first (the jacket body lies over their lower ends, where the hands go behind the back)
  for (const sd of [-1, 1]) { const X = v => 500 + sd * (v - 500);
    nv2Wool([[X(214), 470], [X(176), 520], [X(160), 640], [X(160), 800], [X(172), 900], [X(196), 1010], [X(232), 1100], [X(312), 1080], [X(290), 980], [X(272), 880], [X(266), 760], [X(278), 620], [X(300), 520]], 1, {
      inner: () => { nvFold([[X(172), 880], [X(206), 900], [X(232), 930]], 2.2); nvFold([[X(190), 960], [X(214), 990]], 1.8); nvLine([[X(176), 520], [X(214), 480], [X(276), 470]], 2.6, 'rgba(0,0,0,.55)'); } }); }
  nvPiece([[444, 320], [556, 320], [566, 420], [500, 432], [434, 420]], SKINC, { smooth: 2, grain: false, darkA: .3, lw: 4.5, inner: () => { g.fillStyle = lg(0, 330, 0, 400, ['rgba(60,30,20,.6)', 'rgba(60,30,20,0)']); g.fillRect(430, 320, 140, 90); } });
  // shirt and tie in the V
  nvPiece([[448, 406], [552, 406], [500, 1072]], ['#f6efe2', '#ddd4be', '#b4aa92'], { smooth: 0, grain: false, darkA: .18, lw: 4 });
  nvPiece([[486, 420], [514, 420], [512, 452], [488, 452]], ['#a82a30', '#7a1820', '#4a0a10'], { smooth: 0, grain: false, dark: false, lw: 3.5 });
  nvPiece([[488, 452], [512, 452], [526, 900], [500, 1000], [474, 900]], ['#9a2228', '#6a1218', '#3e080c'], { smooth: 0, grain: false, dark: false, lw: 3.5, inner: () => hatch(450, 440, 550, 1010, 22, -.7, 'rgba(0,0,0,.32)', 7) });
  for (const sd of [-1, 1]) nvPiece([[500, 424], [500 + sd * 46, 398], [500 + sd * 70, 426], [500 + sd * 52, 472], [500 + sd * 14, 452]], ['#f8f2e6', '#e2d8c2', '#bcb29a'], { smooth: 0, grain: false, dark: false, lw: 3.5 });
  // the jacket: two fronts meeting at the button, the waist taken in, fronts cut away below the button, rounded hem corners
  for (const sd of [-1, 1]) { const X = v => 500 + sd * (v - 500);
    nv2Wool([[X(452), 402], [X(330), 428], [X(214), 470], [X(250), 560], [X(262), 760], [X(276), 900], [X(258), 1080], [X(250), 1240], [X(262), 1336], [X(330), 1352], [X(420), 1350], [X(462), 1290], [X(490), 1150], [X(500), 1070], [X(476), 820], [X(454), 560]], 0, {
      inner: () => { nvFold([[X(500), 1066], [X(430), 1000], [X(360), 960]], 2); nvFold([[X(498), 1076], [X(440), 1150], [X(410), 1220]], 1.8); nvLine([[X(286), 1190], [X(410), 1182]], 4, NV.ink); nvLine([[X(290), 1204], [X(408), 1196]], 1.6, 'rgba(214,214,232,.22)'); } });
    // peak lapel
    nv2Wool([[X(452), 404], [X(398), 436], [X(380), 516], [X(316), 496], [X(352), 600], [X(420), 820], [X(496), 1064], [X(474), 820], [X(456), 560]], 0, { lw: 4,
      inner: () => { g.fillStyle = 'rgba(255,240,220,.07)'; g.fillRect(300, 400, 400, 700); nvLine([[X(454), 420], [X(440), 600], [X(470), 900]], 2, 'rgba(230,230,246,.22)'); } }); }
  nvPiece([[600, 640], [690, 630], [694, 646], [604, 656]], ['#f4ede0', '#cfc6b0', '#a89e86'], { smooth: 0, grain: false, dark: false, lw: 2.5 });
  nvLine([[604, 652], [694, 642]], 3.5, NV.ink);
  g.fillStyle = '#0c0c10'; g.beginPath(); g.arc(500, 1072, 11, 0, TAU); g.fill(); g.strokeStyle = 'rgba(214,214,232,.45)'; g.lineWidth = 1.8; g.stroke();
  // head and hat (same as the bust)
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
function narratorVec2(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); g.translate(-500, -2354); const HS = 1.2, LEG = .9, CUT = 1350, top = (2354 - CUT) * (1 - LEG);   // a bigger head and neck, shorter legs: a heavier, more natural build
  g.drawImage(NARV2, 0, CUT, 1000, 2400 - CUT, 0, top + CUT, 1000, (2400 - CUT) * LEG); g.drawImage(NARV2, 0, 400, 1000, CUT - 400, 0, top + 400, 1000, CUT - 400);
  g.save(); g.beginPath(); g.rect(0, 0, 1000, top + 410 + 20); g.clip(); g.drawImage(NARV2, 0, 0, 1000, 440, 500 - 500 * HS, top + 440 - 440 * HS, 1000 * HS, 440 * HS); g.restore(); g.translate(0, top + 440 - 440 * HS); g.translate(500, 0); g.scale(HS, HS); g.translate(-500, 0);
  const op = clamp(o.talk || 0) * 10; if (op > .5) { g.fillStyle = '#1a0806'; g.beginPath(); g.ellipse(500, 322 + op * .3, 28, op * .55, 0, 0, TAU); g.fill(); } g.restore(); }
