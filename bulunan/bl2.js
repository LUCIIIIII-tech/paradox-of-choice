// ================= bulunan, part 2: the rented room at 3 AM (one bulb, a fan, a plastic table, a monobloc chair, the door far away), the plate,
// the glass of water, the phone, the countdown timer, and the hero: an anatomical plate of the throat (the two roads, the stuck piece, the diaphragm). =================
function mkEll2(x, y, rx, ry, col) { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill(); }
// ---- the room ----
const blRoomC = () => pkC('room', 1080, 1920, () => { g.fillStyle = lg(0, 0, 0, 1920, ['#3a4a44', '#2a3632', '#141a18']); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(0,0,0,${.05 + .08 * hash(i)})`; g.fillRect(hash(i * 1.3) * 1080, hash(i * 2.1) * 1300, 4, 4); }   // painted concrete
  for (let i = 0; i < 6; i++) nvLine([[100 + i * 170, 0], [90 + i * 170 + hash(i) * 30, 400 + hash(i * 3) * 300]], 2, 'rgba(0,0,0,.25)');   // cracks and stains
  // the door, far right, closed
  n3Piece(pkR(780, 420, 260, 860), ['#7a5a3a', '#5a3e24', '#2e1e10'], { lw: 5, inner: () => { for (let i = 0; i < 3; i++) g.strokeRect(810, 460 + i * 270, 200, 230); circ(1000, 860, 12, '#c8a050'); } });
  // a calendar, a uniform on a hanger, a small mirror
  n3Piece(pkR(120, 380, 180, 240), ['#f4eee0', '#e0d6c0', '#b0a488'], { lw: 3.5, inner: () => { g.fillStyle = '#2a5ad8'; g.fillRect(120, 380, 180, 50); g.fillStyle = '#4a3a2a'; for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) g.fillRect(134 + c * 23, 450 + r * 30, 14, 14); } });
  n3Piece([[420, 300, 1], [600, 300, 1], [640, 360], [630, 700, 1], [390, 700, 1], [380, 360]], ['#2a3a5a', '#1a2440', '#0a1020'], { lw: 4, inner: () => { nvLine([[510, 300], [510, 700]], 3, 'rgba(0,0,0,.4)'); rr(530, 380, 80, 50, 6); g.fillStyle = '#e8e4d8'; g.fill(); } }); nvLine([[470, 300], [510, 250], [550, 300]], 5, '#888');
  // the floor
  g.fillStyle = lg(0, 1300, 0, 1920, ['#4a3e34', '#2a221c', '#120e0a']); g.fillRect(0, 1300, 1080, 620); for (let i = 0; i < 9; i++) nvLine([[0, 1320 + i * 70 + i * i * 4], [1080, 1320 + i * 70 + i * i * 4]], 2, 'rgba(0,0,0,.35)'); });
function blFan(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); nvLine([[0, 0], [0, 420]], 18, '#8a8a90'); n3Piece([[-90, 420, 1], [90, 420, 1], [70, 450], [-70, 450]], ['#c8c8d0', '#8a8a90', '#4a4a50'], { lw: 4 });
  g.save(); g.rotate(Math.sin(t * .5) * .3); circ(0, 0, 170, 'rgba(220,226,240,.12)'); for (let i = 0; i < 3; i++) { g.save(); g.rotate(t * 26 + i * TAU / 3); g.fillStyle = 'rgba(120,170,230,.45)'; g.beginPath(); g.ellipse(0, -90, 50, 90, 0, 0, TAU); g.fill(); g.restore(); } g.strokeStyle = '#c8c8d0'; g.lineWidth = 3; for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(i / 12 * TAU) * 170, Math.sin(i / 12 * TAU) * 170); g.stroke(); } g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 170, 0, TAU); g.stroke(); circ(0, 0, 30, '#dadae2'); circ(0, 0, 30, N3.ink, 3); g.restore(); g.restore(); }
function blBulb(x, y, t) { nvLine([[x, -100], [x, y - 40]], 4, '#1a1208'); const f = .9 + .1 * Math.sin(t * 13) * Math.sin(t * 7); circ(x, y, 30, `rgba(255,236,180,${f})`); circ(x, y, 30, N3.ink, 3); circ(x - 8, y - 8, 8, 'rgba(255,255,255,.9)'); L(x, y, 900 * f, '255,214,150', 1, .3); }
// ---- the table with the plate (rice, a fried pork chop), the glass, the phone face up ----
function blTable(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s);
  n3Piece([[-420, 0, 1], [420, 0, 1], [460, 60, 1], [-460, 60, 1]], ['#e8e4d8', '#c8c2b0', '#8a8474'], { lw: 5, sh: 6, sw: 16 }); for (const lx of [-400, 400]) n3Piece([[lx - 16, 60, 1], [lx + 16, 60, 1], [lx + 20, 600, 1], [lx - 20, 600, 1]], ['#d8d4c8', '#a8a294', '#6a6458'], { lw: 4 });
  // plate
  g.save(); g.translate(-80, -10); g.beginPath(); g.ellipse(0, 0, 200, 56, 0, 0, TAU); g.fillStyle = '#f4f2ee'; g.fill(); g.strokeStyle = N3.ink; g.lineWidth = 4; g.stroke(); g.strokeStyle = 'rgba(40,80,160,.6)'; g.lineWidth = 6; g.beginPath(); g.ellipse(0, 0, 176, 46, 0, 0, TAU); g.stroke();
  for (let i = 0; i < 120; i++) mkEll2(-90 + hash(i) * 100, -20 + hash(i * 3) * 30, 6, 3, '#fbfaf4'); g.strokeStyle = 'rgba(0,0,0,.2)'; g.lineWidth = 1; for (let i = 0; i < 40; i++) { g.beginPath(); g.ellipse(-90 + hash(i) * 100, -20 + hash(i * 3) * 30, 6, 3, 0, 0, TAU); g.stroke(); }
  n3Piece([[10, -30], [130, -40], [160, 0], [120, 26], [20, 20]], ['#d8984a', '#a8642a', '#5a3010'], { lw: 3.5, inner: () => { for (let i = 0; i < 30; i++) nvLine([[20 + hash(i) * 130, -30 + hash(i * 3) * 50], [26 + hash(i) * 130, -26 + hash(i * 3) * 50]], 3, 'rgba(255,220,160,.5)'); } });
  if (o.bite) { mkEll2(110, -10, 26, 16, '#f4f2ee'); }
  g.restore();
  // spoon and fork
  nvLine([[160, 10], [300, -10]], 8, '#c8ccd4'); mkEll2(150, 12, 22, 12, '#c8ccd4');
  // the glass of water (tips over when o.spill)
  g.save(); g.translate(-330, -10); if (o.spill) g.rotate(Math.min(1.5, o.spill * 1.5)); n3Piece([[-40, -130, 1], [40, -130, 1], [32, 0, 1], [-32, 0, 1]], ['rgba(220,236,250,.5)', 'rgba(170,200,230,.35)', 'rgba(120,150,190,.5)'], { lw: 3.5, inner: () => { g.fillStyle = 'rgba(150,200,240,.35)'; g.fillRect(-40, -80, 80, 80); nvLine([[-26, -120], [-20, -10]], 5, 'rgba(255,255,255,.5)'); } }); g.restore();
  if (o.spill > .5) { mkEll2(-200, 20, 160 * (o.spill - .5) * 2, 16, 'rgba(150,200,240,.4)'); }
  // the phone, face up, a video playing
  g.save(); g.translate(260, -40); g.rotate(-.1); rr(-60, -24, 120, 48, 8); g.fillStyle = '#0a0a0e'; g.fill(); g.strokeStyle = N3.ink; g.lineWidth = 3; g.stroke(); rr(-54, -20, 108, 40, 5); g.fillStyle = lg(-54, 0, 54, 0, ['#e85a7a', '#5a7ae8']); g.fill(); g.restore(); L(260, -40, 220, '150,190,255', .9, .3);
  g.restore(); }
// ---- the monobloc chair ----
function blChair(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); const C = ['#f2f0ea', '#d0ccc0', '#8a8678'];
  n3Piece([[-150, -520], [150, -520], [170, -260, 1], [-170, -260, 1]], C, { lw: 5, sh: 8, sw: 20, inner: () => { for (let i = 0; i < 4; i++) rr(-110 + i * 60, -480, 36, 160, 14); g.fillStyle = 'rgba(0,0,0,.25)'; g.fill(); } }); n3Piece([[-190, -260, 1], [190, -260, 1], [200, -200, 1], [-200, -200, 1]], C, { lw: 5 });
  for (const lx of [-170, 170]) n3Piece([[lx - 18, -200, 1], [lx + 18, -200, 1], [lx + 30 * Math.sign(lx), 0, 1], [lx + 4 * Math.sign(lx), 0, 1]], C, { lw: 4 }); g.restore(); }
// ---- the countdown timer: red digits in a dark box; flashes under 1:00 ----
function blTimer(t, secs, x = CX, y = 520, sc = 1, a = 1) { const m = Math.floor(Math.max(0, secs) / 60), s = Math.floor(Math.max(0, secs) % 60), txt = `${m}:${String(s).padStart(2, '0')}`, pulse = 1 + .05 * Math.max(0, Math.sin(t * 8)); reset(); g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(sc * pulse, sc * pulse);
  rr(-230, -110, 460, 200, 28); g.fillStyle = 'rgba(10,4,4,.75)'; g.fill(); g.strokeStyle = 'rgba(255,60,60,.8)'; g.lineWidth = 5; g.stroke(); g.font = '170px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = 'rgba(255,40,40,.95)'; g.shadowBlur = 40; g.fillStyle = secs < 60 && Math.floor(t * 4) % 2 ? '#ffffff' : '#ff3a3a'; g.fillText(txt, 0, 6); g.restore(); }
// ---- the anatomical plate: Jerome's own profile turned to an x-ray; inside, the two roads (windpipe in front, food pipe behind), the lid, the lungs and the diaphragm ----
const AX = x => 540 + (x - 450) * 1.45, AY = y => 820 + (y - 550) * 1.45;   // profile canvas to world
const blAnatC = () => pkC('anat', 1080, 2100, () => { g.fillStyle = lg(0, 0, 0, 2100, ['#16202a', '#0a1016']); g.fillRect(0, 0, 1080, 2100);
  for (let i = 0; i < 40; i++) nvLine([[0, i * 52], [1080, i * 52]], 1, 'rgba(120,170,220,.06)'); for (let i = 0; i < 22; i++) nvLine([[i * 52, 0], [i * 52, 2100]], 1, 'rgba(120,170,220,.06)');
  // the chest under the neck, ghosted
  n3Piece([[AX(300), AY(1060)], [AX(700), AY(1040)], [980, 2100, 1], [80, 2100, 1]], ['rgba(170,210,240,.25)', 'rgba(90,130,170,.2)', 'rgba(40,60,90,.2)'], { lw: 3 });
  for (const sd of [-1, 1]) { const cx = 600 + sd * 150; n3Piece([[cx - 110, 1700], [cx - 40, 1640], [cx + 60, 1660], [cx + 120, 1780], [cx + 110, 1960], [cx - 120, 1960]], ['rgba(240,150,150,.55)', 'rgba(190,90,100,.5)', 'rgba(120,50,70,.5)'], { lw: 3, inner: () => { for (let i = 0; i < 12; i++) nvLine([[cx, 1680 + i * 20], [cx + sd * (40 + i * 5), 1700 + i * 22]], 1.6, 'rgba(255,255,255,.25)'); } }); }
  nvLine([[380, 2000], [600, 1960], [820, 2000]], 8, 'rgba(255,214,120,.7)');   // diaphragm
  // the head and neck: the character's profile as an x-ray
  g.save(); g.globalAlpha = .5; g.translate(540, 820); g.scale(1.45, 1.45); g.drawImage(jrProfileC('eat'), -450, -550); g.restore();
  g.save(); g.globalCompositeOperation = 'color'; g.fillStyle = 'rgba(120,180,230,.6)'; g.fillRect(0, 0, 1080, 1700); g.restore();
  // mouth cavity, tongue
  n3Piece([[AX(285), AY(590)], [AX(380), AY(560)], [AX(470), AY(590)], [AX(500), AY(660)], [AX(470), AY(700)], [AX(380), AY(680)], [AX(300), AY(640)]], ['#5a2026', '#3a0e14', '#1a0408'], { lw: 3.5 });
  n3Piece([[AX(300), AY(630)], [AX(380), AY(600)], [AX(460), AY(620)], [AX(480), AY(670)], [AX(420), AY(690)], [AX(330), AY(660)]], ['#f08a8a', '#c85a64', '#8a2a3a'], { lw: 3 });
  // the throat where the roads split
  n3Piece([[AX(470), AY(600)], [AX(540), AY(620)], [AX(560), AY(720)], [AX(420), AY(730)], [AX(460), AY(680)]], ['#c85a64', '#8a2a3a', '#4a1018'], { lw: 3.5 });
  // windpipe (front, ringed) and food pipe (behind)
  n3Piece([[AX(415), AY(720), 1], [AX(470), AY(720), 1], [AX(480), AY(1100), 1], [AX(425), AY(1100), 1]], ['#f4e6d6', '#d0b49a', '#8a6a50'], { lw: 4, inner: () => { for (let i = 0; i < 18; i++) nvLine([[AX(412), AY(740 + i * 20)], [AX(484), AY(740 + i * 20)]], 6, 'rgba(120,90,60,.55)'); } });
  n3Piece([[AX(500), AY(720), 1], [AX(548), AY(720), 1], [AX(556), AY(1100), 1], [AX(508), AY(1100), 1]], ['#f0a08e', '#c46a60', '#7a3a34'], { lw: 4, inner: () => { for (let i = 0; i < 12; i++) nvLine([[AX(502), AY(740 + i * 30)], [AX(554), AY(746 + i * 30)]], 2.4, 'rgba(90,30,30,.45)'); } });
  n3Piece([[AX(470), AY(704)], [AX(500), AY(690)], [AX(508), AY(714)], [AX(480), AY(730)]], ['#f8e0a8', '#d0a868', '#8a6a30'], { lw: 3 });   // the lid (epiglottis)
  // the brain, faint, at the top
  g.save(); g.globalAlpha = .35; n3Piece([[AX(380), AY(230)], [AX(520), AY(170)], [AX(660), AY(220)], [AX(700), AY(360)], [AX(620), AY(440)], [AX(450), AY(430)], [AX(360), AY(340)]], ['#f0b8c8', '#c88898', '#8a5060'], { lw: 3 }); g.restore();
  // labels
  g.fillStyle = '#e8f0ff'; g.font = '600 50px Caveat'; g.textAlign = 'center'; g.fillText('daan ng hangin', 300, 1560); g.fillText('daan ng pagkain', 820, 1560); g.font = '600 42px Caveat'; g.fillText('papunta sa baga', 300, 1610); g.fillText('papunta sa tiyan', 820, 1610);
  nvLine([[380, 1530], [AX(440), AY(1000)]], 2, 'rgba(232,240,255,.7)'); nvLine([[740, 1530], [AX(530), AY(1000)]], 2, 'rgba(232,240,255,.7)'); });
function blAnat(t) { bgc('#0a1016'); g.drawImage(blAnatC(), 0, 0); L(540, 1000, 1100, '170,210,255', 1, .15); }
const BOL = { mouth: [AX(400), AY(630)], throat: [AX(480), AY(700)], stuck: [AX(445), AY(790)] };
// the stuck piece; k: 0 in the mouth .. .5 at the throat .. 1 lodged in the windpipe; out: pushed up and out of the mouth (0..1)
function blBolus(t, k, out = 0) { const a = BOL.mouth, b = BOL.throat, c = BOL.stuck, kk = ss(clamp(k)); let x = kk < .5 ? lerp(a[0], b[0], kk * 2) : lerp(b[0], c[0], (kk - .5) * 2), y = kk < .5 ? lerp(a[1], b[1], kk * 2) : lerp(b[1], c[1], (kk - .5) * 2);
  if (out > 0) { const o = ss(out); x = lerp(c[0], 160, o); y = lerp(c[1], 760, o) - Math.sin(o * Math.PI) * 220; }
  g.save(); g.translate(x, y); g.rotate(out * 8); n3Piece([[-34, -26], [26, -30], [44, 0], [22, 30], [-30, 26], [-44, 0]], ['#d8984a', '#a8642a', '#5a3010'], { lw: 3.5 }); g.restore();
  if (k > .9 && out === 0) { g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = `rgba(255,40,40,${.3 + .3 * Math.sin(t * 8)})`; g.beginPath(); g.ellipse(c[0], c[1], 80, 60, 0, 0, TAU); g.fill(); g.restore(); } }
// the push from below: the diaphragm lifting, a gold arrow in and up
function blPush(t, k) { const p = Math.max(0, Math.sin(clamp(k) * Math.PI)); g.save(); g.strokeStyle = `rgba(255,214,120,${.5 + .5 * p})`; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(380, 2000 - p * 60); g.quadraticCurveTo(600, 1900 - p * 140, 820, 2000 - p * 60); g.stroke();
  g.translate(600, 2060); g.fillStyle = `rgba(255,214,120,${.6 + .4 * p})`; g.beginPath(); g.moveTo(-40, 120); g.lineTo(40, 120); g.lineTo(40, 20 - p * 60); g.lineTo(90, 20 - p * 60); g.lineTo(0, -90 - p * 80); g.lineTo(-90, 20 - p * 60); g.lineTo(-40, 20 - p * 60); g.closePath(); g.fill(); g.restore(); }
