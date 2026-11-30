// ================= 3AM, part 3: HER, the sleeper. A woman in her twenties lying on her side, head on the pillow, long dark hair spread out, the blanket up to her shoulder.
// Drawn like the narrator (vector pieces, gradient lit from the moon-window side, 4-5 px ink outline, grain). amWoman(x, y, s, rot, t, {open 0..1, fear 0..1, reflect}) draws her head upright
// in local units (face 280 wide, 400 tall, centre at 0,0) rotated by rot. =================
const WSK = ['#f2d4ba', '#d9aa88', '#a8765a'], WHAIR = ['#3a2416', '#22140c', '#0e0806'];
function amEyeW(x, y, sd, t, o) { const op = clamp(o.open || 0), wd = 48, hOp = 22 * op + 1.5 * (1 - op);
  g.save(); g.translate(x, y); g.scale(sd, 1);
  // socket shadow and the lid crease
  g.fillStyle = 'rgba(120,70,60,.18)'; g.beginPath(); g.ellipse(0, -6, 62, 34, 0, 0, TAU); g.fill();
  nvLine([[-46, -26 - 4 * op], [0, -40 - 6 * op], [48, -22 - 4 * op]], 2.2, 'rgba(110,60,44,.6)');
  if (op > .05) { const A = new Path2D(); A.moveTo(-wd, 2); A.quadraticCurveTo(-6, -2 * hOp - 4, wd, -2); A.quadraticCurveTo(4, hOp * .9 + 4, -wd, 2); A.closePath();
    g.save(); g.fillStyle = '#f2ece6'; g.fill(A); g.clip(A); g.fillStyle = 'rgba(150,170,220,.25)'; g.fillRect(-wd, -40, wd * 2, 80);
    const ix = 4 + (o.dart ? Math.sin(t * 9) * 3 : 0), ir = 19; circ(ix, -2, ir, rg(ix - 5, -7, 2, ir, ['#8a5a32', '#4a2a14', '#1a0c06'])); for (let i = 0; i < 40; i++) { const a = i / 40 * TAU; line([[ix + Math.cos(a) * 7, -2 + Math.sin(a) * 7], [ix + Math.cos(a) * (ir - 2), -2 + Math.sin(a) * (ir - 2)]], 1, hash(i) > .5 ? 'rgba(200,150,90,.35)' : 'rgba(20,8,4,.4)'); }
    circ(ix, -2, ir, 'rgba(10,4,2,.85)', 2.4); circ(ix, -2, 8 + 3 * (o.fear || 0), '#050302');
    if (o.reflect === 'clock') { g.fillStyle = 'rgba(255,60,40,.85)'; g.fillRect(ix + 3, -10, 9, 4); } if (o.reflect === 'shadow') { g.fillStyle = 'rgba(0,0,0,.9)'; g.beginPath(); g.ellipse(ix + 6, -4, 3, 7, 0, 0, TAU); g.fill(); }
    circ(ix + 8, -10, 4.5, 'rgba(255,255,255,.95)'); circ(ix - 6, 6, 2, 'rgba(255,255,255,.6)');
    g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(-wd, -2 * hOp - 6, wd * 2, 10); g.restore();
    g.strokeStyle = '#1a0c08'; g.lineWidth = 4.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(-wd, 2); g.quadraticCurveTo(-6, -2 * hOp - 4, wd, -2); g.stroke();
    g.strokeStyle = 'rgba(100,50,36,.6)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-wd + 4, 4); g.quadraticCurveTo(4, hOp * .9 + 4, wd, 0); g.stroke();
    for (let i = 0; i < 16; i++) { const u = .1 + i / 16 * .85, px = lerp(-wd, wd, u), py = -(2 * hOp + 4) * 2 * u * (1 - u) * 1.0 + lerp(2, -2, u), a = -Math.PI / 2 + (u - .5) * 1.4 + .3; g.strokeStyle = '#120806'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + Math.cos(a) * 8, py + Math.sin(a) * 10, px + Math.cos(a + .5) * 14, py + Math.sin(a + .5) * 15); g.stroke(); } }
  else { g.strokeStyle = '#1a0c08'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(-wd, 0); g.quadraticCurveTo(0, 12, wd, -2); g.stroke();   // closed: the lid line, lashes resting down
    for (let i = 0; i < 14; i++) { const u = .12 + i / 14 * .8, px = lerp(-wd, wd, u), py = 12 * 2 * u * (1 - u) * .9; g.strokeStyle = '#120806'; g.lineWidth = 2; g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + 3, py + 8, px + 7, py + 12); g.stroke(); } }
  g.restore(); }
function amWoman(x, y, s, rot, t, o = {}) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); const br = Math.sin(t * 1.3) * 1.2;
  // long hair spread behind the head across the pillow
  nvPiece([[-170, -150], [-120, -250], [0, -280], [130, -250], [190, -140], [230, 60], [300, 240], [260, 330], [150, 260], [110, 160], [-110, 160], [-170, 280], [-260, 300], [-230, 120]], WHAIR, { smooth: 3, darkA: .3, lw: 4.5,
    inner: () => { for (let i = 0; i < 70; i++) { const a = -2.6 + i / 70 * 3.4, r0 = 120 + 40 * hash(i), r1 = 230 + 90 * hash(i * 3); g.strokeStyle = hash(i * 5) > .7 ? 'rgba(160,110,70,.45)' : 'rgba(0,0,0,.4)'; g.lineWidth = 2; g.beginPath(); g.moveTo(Math.cos(a) * r0, Math.sin(a) * r0 * 1.1 - 20); g.quadraticCurveTo(Math.cos(a + .2) * (r0 + r1) / 2, Math.sin(a + .2) * (r0 + r1) / 2, Math.cos(a + .1) * r1, Math.sin(a + .1) * r1 * 1.1); g.stroke(); } } });
  // neck, then the face: soft jaw, narrow chin, high cheekbones
  nvPiece([[-58, 140], [58, 140], [62, 260], [-62, 260]], WSK, { smooth: 1, grain: false, darkA: .35, lw: 4 });
  nvPiece([[0, -205], [80, -190], [130, -130], [140, -40], [128, 50], [100, 120], [52, 172], [0, 190], [-52, 172], [-100, 120], [-128, 50], [-140, -40], [-130, -130], [-80, -190]], WSK, { smooth: 2, grain: false, dk: .55, darkA: .3, lw: 4.5,
    inner: () => { g.fillStyle = 'rgba(220,110,100,.16)'; g.beginPath(); g.ellipse(-82, 50, 38, 24, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(82, 50, 38, 24, 0, 0, TAU); g.fill();   // cheeks
      g.fillStyle = 'rgba(255,240,226,.35)'; g.beginPath(); g.ellipse(-6, -110, 50, 28, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(-4, 30, 9, 40, 0, 0, TAU); g.fill(); } });
  // brows: thin, arched, hair by hair
  for (const sd of [-1, 1]) for (let i = 0; i < 26; i++) { const u = i / 26, bx = sd * (30 + u * 74), by = -86 - 16 * Math.sin(u * Math.PI * .9) + (o.fear || 0) * -10 * (1 - u); g.strokeStyle = 'rgba(40,22,12,.85)'; g.lineWidth = 2.2 - u; g.beginPath(); g.moveTo(bx, by + 3); g.lineTo(bx + sd * 9, by - 2); g.stroke(); }
  amEyeW(-62, -32, -1, t, o); amEyeW(62, -32, 1, t, o);
  // nose: the bridge light, the soft tip, the nostrils
  nvLine([[14, -30], [18, 30], [26, 56]], 2.2, 'rgba(120,70,50,.5)'); nvLine([[-22, 60], [-14, 70], [-2, 68]], 2.6, 'rgba(110,56,40,.7)'); nvLine([[22, 60], [14, 70], [2, 68]], 2.6, 'rgba(110,56,40,.7)');
  g.fillStyle = 'rgba(60,24,16,.7)'; g.beginPath(); g.ellipse(-12, 70, 6, 3, .3, 0, TAU); g.fill(); g.beginPath(); g.ellipse(12, 70, 6, 3, -.3, 0, TAU); g.fill();
  // lips: a full lower lip, a cupid's bow, slightly parted when afraid
  const pa = (o.fear || 0) * 8; g.fillStyle = '#b86a62'; g.beginPath(); g.moveTo(-42, 112); g.quadraticCurveTo(-18, 96, 0, 102); g.quadraticCurveTo(18, 96, 42, 112); g.quadraticCurveTo(0, 116, -42, 112); g.fill();
  g.fillStyle = '#c87a70'; g.beginPath(); g.moveTo(-40, 113 + pa); g.quadraticCurveTo(0, 140 + pa, 40, 113 + pa); g.quadraticCurveTo(0, 118 + pa, -40, 113 + pa); g.fill(); if (pa > 1) { g.fillStyle = '#2a0c08'; g.beginPath(); g.ellipse(0, 114 + pa / 2, 26, pa / 2, 0, 0, TAU); g.fill(); }
  nvLine([[-44, 112], [0, 114 + pa * .5], [44, 112]], 2.6, '#3a1410'); g.fillStyle = 'rgba(255,236,226,.4)'; g.beginPath(); g.ellipse(-8, 126 + pa, 14, 4, 0, 0, TAU); g.fill();
  // front hair: a side-swept lock across the forehead and down past the cheek
  nvPiece([[-150, -150], [-80, -230], [40, -232], [140, -170], [120, -120], [40, -168], [-40, -150], [-108, -80], [-138, 40], [-150, 120], [-176, 60], [-176, -60]], WHAIR, { smooth: 3, darkA: .25, lw: 4,
    inner: () => { for (let i = 0; i < 26; i++) { const u = i / 26; nvLine([[lerp(-150, 120, u), -210 + 14 * Math.sin(u * 3)], [lerp(-160, 20, u), -120], [lerp(-170, -100, u), 80 * (1 - u)]], 1.6, hash(i) > .6 ? 'rgba(170,120,80,.4)' : 'rgba(0,0,0,.35)'); } } });
  g.restore(); }
// her close-up: the face on its side on the pillow, the blanket at her shoulder, moonlight from the window, red from the clock
function amHerClose(t, o = {}) { g.fillStyle = '#0c0e16'; g.fillRect(-400, -400, 1900, 2800);
  nvPiece([[-300, 300], [1400, 200], [1400, 2200], [-300, 2200]], ['#dfe2ec', '#b8bccb', '#7a7e90'], { smooth: 0, darkA: .2, lw: .1, inner: () => { for (let i = 0; i < 10; i++) nvLine([[-300, 500 + i * 160], [600, 560 + i * 150], [1400, 480 + i * 170]], 3, 'rgba(60,70,100,.25)'); } });   // pillow
  amWoman(540, 980, 1.9 + (o.push || 0), -1.25 + (o.tremble ? Math.sin(t * 40) * .004 : 0), t, o);
  nvPiece([[1400, 200], [1020, 380], [900, 760], [880, 1120], [760, 1500], [500, 1760], [-300, 1900], [-300, 2300], [1400, 2300]], ['#8a4a5a', '#5a2a38', '#2a121c'], { smooth: 2, darkA: .3, lw: 5, inner: () => { for (let i = 0; i < 18; i++) nvLine([[400 + i * 60, 400], [-200 + i * 100, 2300]], 2, 'rgba(255,200,180,.12)'); nvFold([[1000, 700], [960, 1000], [1040, 1300]], 3); nvFold([[700, 1600], [600, 1900]], 3); } });   // blanket over her shoulder and body
  L(980, 380, 1300, '150,170,255', .8, .15); L(1100, 1300, 700, '255,50,40', .6 * (o.red || 0), .3); }
