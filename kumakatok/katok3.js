// ================= kumakatok, part 3: the case file on the desk; her, from behind, at the door; the house from the street. =================

// ---- the desk, seen from above: an open case folder with a typed interview page, a cassette recorder, a mugshot-style photo, a pen ----
const DESKW = { hi: '#6a3e22', mid: '#4a2814', lo: '#2a1408' };
const PAGEC = paint(mk(760, 1000), (w, h) => { g.fillStyle = '#ece6d6'; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(120,100,70,${.05 + .06 * hash(i)})`; g.fillRect(hash(i * 1.3) * w, hash(i * 2.9) * h, 2, 2); }
  g.fillStyle = '#1e1c1a'; g.textAlign = 'left'; g.textBaseline = 'top'; g.font = 'bold 30px "Courier New", monospace'; g.fillText('INTERVIEW  #07', 60, 60); g.font = '22px "Courier New", monospace'; g.fillText('Kaso: akyat-bahay      Taon: ____', 60, 104);
  line([[60, 140], [700, 140]], 2, '#1e1c1a');
  const L_ = [['T:', 'Paano mo pinipili ang bahay?'], ['S:', 'Kumakatok muna ako.'], ['', 'Kapag walang sumagot,'], ['', 'doon na ako papasok.'], ['T:', 'At kapag may sumagot?'], ['S:', 'Kunwari nagtatanong lang'], ['', 'ako ng address. Tapos'], ['', 'lipat sa ibang bahay.']];
  g.font = '28px "Courier New", monospace'; L_.forEach(([a, b], i) => { g.fillStyle = 'rgba(30,28,26,.92)'; g.fillText(a, 60, 190 + i * 56); g.fillText(b, 120, 190 + i * 56); });
  for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(30,28,26,.55)'; g.fillRect(60, 680 + i * 46, 560 - (i % 3) * 120, 12); }
  g.strokeStyle = 'rgba(160,30,30,.75)'; g.lineWidth = 3; g.beginPath(); g.ellipse(560, 900, 110, 46, -.08, 0, TAU); g.stroke(); g.fillStyle = 'rgba(160,30,30,.75)'; g.font = 'bold 30px "Courier New", monospace'; g.fillText('CONFIDENTIAL', 455, 884); });
function deskTop(t) { g.fillStyle = lg(-300, 0, 1400, 0, [DESKW.lo, DESKW.mid, DESKW.hi, DESKW.mid]); g.fillRect(-400, -400, 1900, 2800);
  g.save(); for (let i = 0; i < 260; i++) { const y = -400 + i * 11 + hash(i) * 6, a = .1 + .25 * hash(i * 3.3); g.strokeStyle = hash(i * 2.2) > .75 ? `rgba(255,200,140,${a * .4})` : `rgba(14,6,2,${a})`; g.lineWidth = 1 + 2 * hash(i * 4.4); g.beginPath(); for (let s = 0; s <= 30; s++) { const x = -400 + s * 64, d = Math.sin(s * .35 + i * .7) * 5 * hash(i * 5.5); s ? g.lineTo(x, y + d) : g.moveTo(x, y + d); } g.stroke(); } g.restore();
  g.strokeStyle = 'rgba(40,20,8,.45)'; g.lineWidth = 6; g.beginPath(); g.arc(880, 1640, 90, .3, 5.6); g.stroke(); g.lineWidth = 2; g.beginPath(); g.arc(884, 1646, 82, 1, 4); g.stroke(); }   // coffee ring
function folderOpen(x, y, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(-470, -560, 980, 1150);
  rr(-480, -580, 960, 1140, 10); g.fillStyle = lg(-480, 0, 480, 0, ['#b89858', '#d8bc80', '#c8a868', '#a88848']); g.fill(); g.save(); g.clip(); grain(-480, -580, 960, 1140, 400, 'rgba(90,60,20,A)', 0, 4); g.restore(); g.strokeStyle = '#3a2810'; g.lineWidth = 3; g.stroke();
  line([[0, -580], [0, 560]], 4, 'rgba(90,60,20,.6)'); rr(-460, -630, 220, 60, 8); g.fillStyle = '#c8a868'; g.fill(); g.strokeStyle = '#3a2810'; g.stroke(); g.fillStyle = '#2a1e10'; g.font = '34px Anton'; g.textAlign = 'center'; g.fillText('KASO 1-04', -350, -588);
  g.save(); g.rotate(.02); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(-424, -514, 760, 1000); g.drawImage(PAGEC, -430, -520); g.restore(); g.restore(); }
// a cassette recorder: black plastic, a window with two reels turning, the red REC lamp
function recorder(x, y, rot, t) { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = 'rgba(0,0,0,.5)'; rr(-220, -130, 460, 290, 20); g.fill();
  rr(-230, -150, 460, 290, 22); g.fillStyle = lg(0, -150, 0, 140, ['#3a3a3e', '#1c1c20', '#0c0c0e']); g.fill(); g.strokeStyle = '#000'; g.lineWidth = 3; g.stroke(); g.save(); rr(-230, -150, 460, 290, 22); g.clip(); grain(-230, -150, 460, 290, 300, 'rgba(255,255,255,A)', 0, 8); g.restore();
  for (let i = 0; i < 26; i++) for (let j = 0; j < 4; j++) circ(-200 + i * 8 + (j % 2) * 4, 80 + j * 12, 2.4, '#050506');                                                  // speaker grille
  rr(-150, -110, 300, 130, 10); g.fillStyle = '#2a2420'; g.fill(); rr(-140, -100, 280, 110, 8); g.fillStyle = lg(0, -100, 0, 10, ['#5a4a3a', '#3a2e24']); g.fill();
  for (const rx of [-70, 70]) { circ(rx, -45, 40, '#c8beac'); circ(rx, -45, 40, '#1a1410', 2); g.save(); g.translate(rx, -45); g.rotate(t * (rx < 0 ? 2.2 : 1.8)); for (let k = 0; k < 6; k++) { g.rotate(TAU / 6); rr(8, -4, 18, 8, 3); g.fillStyle = '#1a1410'; g.fill(); } g.restore(); circ(rx, -45, 9, '#f0ece4'); }
  g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(-140, -100, 280, 30);
  ['◀◀', '▶', '▶▶', '■', '●'].forEach((s, i) => { rr(-200 + i * 82, -190, 70, 46, 6); g.fillStyle = i === 4 ? '#5a1a1a' : '#4a4a50'; g.fill(); g.strokeStyle = '#000'; g.lineWidth = 2; g.stroke(); g.fillStyle = '#d8d8d8'; g.font = '24px Anton'; g.textAlign = 'center'; g.fillText(s, -165 + i * 82, -158); });
  const on = Math.sin(t * 4) > -.3; circ(180, -110, 9, on ? '#ff3a2a' : '#4a1410'); if (on) glow(180, -110, 40, '255,60,40', .6);
  g.restore(); }
// the photo: a man from behind in a hood against a height chart, shot at a station
function photo(x, y, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(-150, -170, 320, 380); rr(-160, -190, 320, 380, 4); g.fillStyle = '#f4f0e6'; g.fill();
  g.fillStyle = '#8a8a86'; g.fillRect(-140, -170, 280, 280); for (let k = 0; k < 9; k++) line([[-140, -160 + k * 32], [-100, -160 + k * 32]], 2, 'rgba(20,20,20,.6)');
  g.fillStyle = '#141416'; g.beginPath(); g.moveTo(-110, 110); g.bezierCurveTo(-110, 0, -70, -20, -50, -30); g.bezierCurveTo(-60, -120, 60, -120, 50, -30); g.bezierCurveTo(70, -20, 110, 0, 110, 110); g.closePath(); g.fill();
  g.fillStyle = '#1e1e22'; g.font = '30px "Caveat", cursive'; g.textAlign = 'center'; g.fillText('suspek #07', 0, 160); g.restore();
  g.save(); g.translate(x - 60, y - 190); rr(-14, -40, 28, 80, 12); g.strokeStyle = '#b8bcc4'; g.lineWidth = 5; g.stroke(); g.restore(); }
function pen(x, y, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = 'rgba(0,0,0,.4)'; rr(-200, 6, 400, 22, 11); g.fill(); rr(-200, -11, 360, 22, 11); g.fillStyle = lg(0, -11, 0, 11, ['#3a5aa8', '#1a2a5a']); g.fill(); g.beginPath(); g.moveTo(160, -11); g.lineTo(210, 0); g.lineTo(160, 11); g.fillStyle = '#c8ccd4'; g.fill(); line([[-180, -6], [100, -6]], 2, 'rgba(255,255,255,.4)'); g.restore(); }
// a highlighter stroke laid over a typed line, growing left to right
function highlight(x, y, w, k, col = 'rgba(255,230,60,.45)') { if (k <= 0) return; g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = col; rr(x, y, w * k, 40, 6); g.fill(); g.restore(); }
function caseDesk(t, o = {}) { deskTop(t); photo(860, 380, .14); folderOpen(500, 1000, -.04); recorder(780, 1650, .1, t); pen(220, 1680, -.5);
  g.save(); g.translate(500, 1000); g.rotate(-.04); g.translate(-430, -520); highlight(110, 236, 380, o.hl1 || 0); highlight(110, 460, 560, o.hl2 || 0, 'rgba(255,120,80,.4)'); g.restore();
  L(380, 700, 900, '255,214,150', 1, .2); L(520, 1100, 700, null, .7); }

// ---- her, from behind: head, ponytail, shoulders in a loose shirt. Dark; the lamp rims her left side. o.turn: head turns to profile (calls out) ----
function herBack(x, y, s, t, o = {}) { const br = Math.sin(t * 1.9) * 4, tu = o.turn || 0, mo = o.mouth || 0; g.save(); g.translate(x, y + br); g.scale(s, s);
  const B = new Path2D(); B.moveTo(-470, 700); B.bezierCurveTo(-470, 360, -420, 230, -250, 190); B.quadraticCurveTo(-150, 168, -96, 120); B.lineTo(96, 120); B.quadraticCurveTo(150, 168, 250, 190); B.bezierCurveTo(420, 230, 470, 360, 470, 700); B.closePath();
  g.fillStyle = lg(-470, 0, 470, 0, ['#2a2a36', '#16161e', '#0c0c12']); g.fill(B); g.save(); g.clip(B); for (let k = 0; k < 7; k++) { g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = 6; g.beginPath(); g.moveTo(-300 + k * 100, 200); g.quadraticCurveTo(-280 + k * 100, 450, -320 + k * 110, 700); g.stroke(); } grain(-470, 120, 940, 580, 500, 'rgba(255,255,255,A)', 1, 3); g.restore();
  // neck
  rr(-70, 40, 140, 120, 40); g.fillStyle = '#1a120e'; g.fill();
  // head: from the back (tu 0) turning to a left profile (tu 1): the nose and lips grow out of the outline
  const H = new Path2D(), nx = -tu * 150; H.moveTo(0, -250); H.bezierCurveTo(130, -250, 150, -110, 130, -10); H.bezierCurveTo(115, 70, 60, 100, 0, 100);
  if (tu > .05) { H.bezierCurveTo(-60, 100, -90 - tu * 20, 80, -100 - tu * 20, 40); H.lineTo(-100 - tu * 30, 20); H.lineTo(-96 - tu * 30 - mo * 6, 4 + mo * 8); H.lineTo(-104 - tu * 34, -14); H.lineTo(-112 + nx * .3, -60); H.lineTo(-104 + nx * .25, -96); H.bezierCurveTo(-120, -170, -80, -250, 0, -250); }
  else { H.bezierCurveTo(-60, 100, -115, 70, -130, -10); H.bezierCurveTo(-150, -110, -130, -250, 0, -250); }
  g.fillStyle = lg(-140, -250, 140, 100, ['#1e181c', '#100c10', '#08060a']); g.fill(H); g.save(); g.clip(H);
  // hair pulled back to the tie: strands converge from the hairline to the crown-back, the lamp catches some on the left
  const tx = 0 + tu * 50, ty_ = -40; for (let i = 0; i < 90; i++) { const a = -Math.PI * .98 + i / 89 * Math.PI * .96, sx = Math.cos(a) * 128, sy = -70 + Math.sin(a) * 176, lit = sx < -30 && hash(i * 3.1) > .45;
    g.strokeStyle = lit ? `rgba(150,110,80,${.25 + .3 * hash(i)})` : `rgba(${hash(i) > .6 ? '60,46,40' : '0,0,0'},.55)`; g.lineWidth = 1 + 1.4 * hash(i * 2.7); g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(sx * .55 + tx * .45, sy * .3 + ty_ * .7 - 30, tx + sx * .12, ty_); g.stroke(); }
  g.restore();
  // ponytail: from the tie, hanging down her back and swaying; strands, the lit edge
  const sw = Math.sin(t * 1.4) * 10 + tu * 40; const PT = new Path2D(); PT.moveTo(-30 + tx, ty_); PT.bezierCurveTo(-64 + sw + tu * 20, -40, -46 + sw + tu * 30, 140, -6 + sw * 1.5 + tu * 40, 300); PT.bezierCurveTo(26 + sw + tu * 40, 160, 52 + tu * 20, -40, 30 + tx, ty_); PT.closePath(); g.fillStyle = '#0c0a0c'; g.fill(PT);
  g.save(); g.clip(PT); for (let i = 0; i < 26; i++) { const o = -34 + i * 2.7; g.strokeStyle = `rgba(${i < 7 ? '140,100,72' : '50,40,36'},${.3 + .3 * hash(i)})`; g.lineWidth = 1.4; g.beginPath(); g.moveTo(tx + o * .6, ty_); g.bezierCurveTo(o - 20 + sw + tu * 20, -40, o + sw + tu * 30, 140, o * .3 + sw * 1.5 + tu * 40, 300); g.stroke(); } g.restore();
  // the hair tie: a dark band wrapped round, seen from behind
  g.save(); g.translate(tx, ty_ + 6); for (let k = 0; k < 3; k++) { ell(0, k * 7 - 7, 34 - k * 2, 9); g.fillStyle = k === 1 ? '#3a1420' : '#24101a'; g.fill(); } g.restore();
  g.restore(); return { x, y, s }; }
// her rim: the lamp from the left catches the left edge of her hair, cheek and shoulder
function herRim(b, a = 1) { g.save(); g.translate(b.x, b.y); g.scale(b.s, b.s); g.globalCompositeOperation = 'screen'; g.globalAlpha = a; g.strokeStyle = 'rgba(255,200,140,.7)'; g.lineWidth = 7; g.filter = 'blur(2px)'; g.beginPath(); g.moveTo(-10, -246); g.bezierCurveTo(-120, -240, -150, -110, -130, -10); g.moveTo(-250, 194); g.bezierCurveTo(-420, 232, -466, 360, -468, 600); g.stroke(); g.filter = 'none'; g.restore(); }

// ---- the house from across the street: a concrete bungalow, GI roof, a grilled window, the door with its porch bulb, the gate in front.
// o.lights 0..1 (room lights), o.tv 0..1 (TV flicker), returns nothing; the man is drawn by the scene. ----
const HOUSEC = paint(mk(1300, 1500), (w, h) => { g.save(); g.translate(110, 0);
  g.fillStyle = '#2a2a2e'; poly([[-110, 320], [1190, 320], [1080, 120], [0, 120]]); g.fill(); for (let x = -110; x < 1190; x += 34) line([[x, 320], [x * .85 + 80, 120]], 3, 'rgba(255,255,255,.07)');   // GI roof, corrugations
  stains(-110, 120, 1300, 200, 30, 9); line([[-120, 322], [1200, 322]], 10, '#121216');
  g.fillStyle = lg(0, 330, 0, 1380, ['#9a9484', '#8a8472', '#6a6456']); g.fillRect(-60, 330, 1200, 1050); stains(-60, 330, 1200, 700, 40, 19); speckle(-60, 330, 1200, 1050, 23); cracks(-50, 400, 1180, 900, 6, 29, 'rgba(30,26,20,.5)');
  // window frame and grill (the glass is drawn live, lit or dark)
  rr(60, 520, 420, 420, 4); g.fillStyle = '#1a1814'; g.fill(); g.strokeStyle = '#d8d0c0'; g.lineWidth = 16; g.strokeRect(60, 520, 420, 420);
  // door frame
  rr(640, 560, 300, 760, 2); g.fillStyle = '#1a1612'; g.fill(); g.strokeStyle = '#d8d0c0'; g.lineWidth = 18; g.strokeRect(640, 560, 300, 760);
  // the house number, the meter box by the door, the step
  rr(980, 640, 90, 120, 6); g.fillStyle = '#5a5e64'; g.fill(); g.strokeStyle = '#121214'; g.lineWidth = 3; g.stroke(); circ(1025, 690, 28, '#d8dce0'); circ(1025, 690, 28, '#121214', 3);
  g.fillStyle = '#6a6458'; g.fillRect(600, 1320, 380, 60); line([[600, 1320], [980, 1320]], 3, 'rgba(255,240,210,.3)'); g.restore(); });
function houseNight(t, o = {}) { const lt = o.lights || 0, tv = o.tv || 0;
  g.fillStyle = lg(0, -400, 0, 2400, ['#06070e', '#0e1220', '#141420']); g.fillRect(-400, -400, 1900, 2800);
  for (let i = 0; i < 40; i++) circ(hash(i * 3.3) * 1500 - 200, hash(i * 7.7) * 400 - 300, .8 + hash(i) * 1.4, `rgba(220,230,255,${.3 + .4 * hash(i * 2)})`);
  g.drawImage(HOUSEC, -110 + 30, 260);
  // window glass: warm room light and the blue flicker of the TV behind a thin curtain
  const wx0 = 110 + 30 - 110 + 60 + 0, wy0 = 260 + 520; g.save(); g.beginPath(); g.rect(wx0 + 8, wy0 + 8, 404, 404); g.clip();
  const fl = .7 + .3 * Math.sin(t * 17) * Math.sin(t * 5.3); g.fillStyle = `rgba(255,190,110,${.85 * lt})`; g.fillRect(wx0, wy0, 420, 420); g.fillStyle = `rgba(120,160,255,${.55 * tv * fl})`; g.fillRect(wx0, wy0, 420, 420);
  for (let k = 0; k < 9; k++) { g.fillStyle = `rgba(255,255,255,${.06 + .05 * lt})`; g.fillRect(wx0 + k * 48, wy0, 22, 420); } g.restore();
  for (let k = 1; k < 7; k++) line([[wx0 + k * 60, wy0], [wx0 + k * 60, wy0 + 420]], 7, '#0c0c0e'); for (let k = 1; k < 4; k++) line([[wx0, wy0 + k * 105], [wx0 + 420, wy0 + k * 105]], 7, '#0c0c0e');
  // the door, shut, with a slit of light at its foot when the lights are on
  const dx0 = 30 + 640, dy0 = 260 + 560; woodPiece(dx0 + 10, dy0 + 10, 280, 740, 1, 51); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(dx0 + 10, dy0 + 10, 280, 740); circ(dx0 + 250, dy0 + 420, 11, '#c8962e');
  // the porch bulb over the door
  const bx = dx0 + 150, by = dy0 - 60; ell(bx, by, 16, 20); fs('#fff4d8', 2, '#2a2010'); L(bx, by, 700, '255,214,150', 1, .3); L(bx, dy0 + 600, 600, null, .6);
  if (lt > 0) { L(wx0 + 210, wy0 + 210, 520 * lt, '255,190,110', lt, .3); }
  if (tv > 0) L(wx0 + 210, wy0 + 210, 420, '120,160,255', tv * fl * .8, .2);
  // the street: wet asphalt, a puddle catching the bulb
  g.fillStyle = lg(0, 1640, 0, 2400, ['#1a1a20', '#0c0c10']); g.fillRect(-400, 1640, 1900, 800); speckle(-400, 1640, 1900, 500, 61);
  g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = rg(bx, 1900, 10, 260, ['rgba(255,210,150,.4)', 'rgba(0,0,0,0)']); g.fillRect(bx - 300, 1700, 600, 400); if (lt > 0) { g.fillStyle = rg(wx0 + 210, 1900, 10, 300, [`rgba(255,190,110,${.35 * lt})`, 'rgba(0,0,0,0)']); g.fillRect(wx0 - 100, 1700, 620, 400); } g.restore(); }
// the gate across the front, close to us, out of focus
function frontGate(t) { for (let i = 0; i < 9; i++) wetBar(-60 + i * 150, 1100, 2400, 40, t, i * 5); rr(-200, 1560, 1500, 34, 4); g.fillStyle = '#1a2a22'; g.fill(); }
