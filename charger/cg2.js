// ================= charger, part 2: the outlet and the extension cord; the battery cutaway (thermal runaway); the rooftops burning; the sidewalk stall; the four rules. =================

// ---- a wall outlet with an overloaded extension strip: plugs crammed in, a cheap charger, the cord snaking off ----
function plugBlock(x, y, s, col, label) { g.save(); g.translate(x, y); g.scale(s, s); rr(-40, -56, 80, 100, 10); fs(lg(-40, 0, 40, 0, [col, '#ffffff', col]), 3, '#3a3a40'); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(-40, 20, 80, 24);
  if (label) { g.fillStyle = 'rgba(60,60,70,.8)'; g.font = '13px Anton'; g.textAlign = 'center'; g.fillText(label, 0, -10); } const d = (x - 540) / 140; g.strokeStyle = col === '#2a2a2e' || col === '#3a3a40' ? '#1a1a1e' : '#e8e8ec'; g.lineWidth = 10; g.beginPath(); g.moveTo(0, -56); g.bezierCurveTo(0, -150, 60 * d - 20, -170, 90 * d, -60); g.quadraticCurveTo(130 * d, 40, 160 * d + 20 * Math.sign(d || 1), 130); g.stroke(); g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 2; g.stroke(); g.restore(); }
function outletWall(t, o = {}) { g.fillStyle = lg(0, -400, 0, 2400, ['#2a2e3a', '#3a3e4c', '#22262e']); g.fillRect(-400, -400, 1900, 2800); stains(-400, -400, 1900, 1600, 30, 121); speckle(-400, -400, 1900, 2800, 123);
  g.fillStyle = lg(0, 1500, 0, 2400, ['#3a2a20', '#1a120c']); g.fillRect(-400, 1500, 1900, 900); woodPiece(-400, 1500, 1900, 60, 0, 125);
  // the wall socket, a scorch mark above one hole
  rr(400, 520, 280, 360, 14); fs('#e8e4d8', 3, '#3a3a36'); for (const [dx, dy] of [[470, 620], [570, 620], [470, 760], [570, 760]]) { g.fillStyle = '#141414'; g.fillRect(dx, dy, 14, 40); g.fillRect(dx + 30, dy, 14, 40); }
  g.fillStyle = rg(590, 590, 4, 90, ['rgba(20,14,10,.7)', 'rgba(40,30,20,.35)', 'rgba(0,0,0,0)']); g.fillRect(500, 500, 180, 180);
  // the extension strip on the floor
  rr(160, 1380, 760, 130, 24); fs(lg(0, 1380, 0, 1510, ['#f0ece4', '#c8c4bc']), 3, '#3a3a36'); for (let i = 0; i < 5; i++) { rr(200 + i * 140, 1410, 100, 70, 10); g.fillStyle = '#d8d4cc'; g.fill(); g.strokeStyle = '#6a6660'; g.lineWidth = 2; g.stroke(); }
  [[250, '#e8e4dc', ''], [390, '#2a2a2e', ''], [530, '#e8d8a0', '5V 2A'], [670, '#f0f0f4', ''], [810, '#3a3a40', '']].forEach(([x, c, lb], i) => plugBlock(x, 1440, 1, c, lb));
  g.strokeStyle = '#2a2a2e'; g.lineWidth = 16; g.beginPath(); g.moveTo(540, 880); g.bezierCurveTo(600, 1100, 100, 1200, 160, 1440); g.stroke();
  const hot = o.glow || 0; if (hot) { glow(530, 1400, 200, '255,90,30', .5 * hot * (.7 + .3 * Math.sin(t * 9))); L(530, 1400, 360, '255,90,30', .9 * hot, .3); }
  L(540, 400, 900, '180,190,230', .5, .1); L(540, 1300, 900, '255,200,150', .9, .15); }

// ---- the battery cutaway: the phone with its back off, the pouch cell inside (layers of anode, separator, cathode), heating up, swelling, venting, catching ----
function batteryCut(t, k, o = {}) { const sw = 1 + .14 * ss(clamp((k - .45) / .4)), heat = clamp(k * 1.3); g.fillStyle = lg(0, -400, 0, 2400, ['#0c0c12', '#16141c', '#0a0a0e']); g.fillRect(-400, -400, 1900, 2800);
  g.save(); g.translate(540, 980);
  // phone frame
  rr(-300, -560, 600, 1120, 70); fs(lg(-300, 0, 300, 0, ['#3a3e46', '#8a8e96', '#2a2e36']), 6, '#0a0a0e'); rr(-270, -530, 540, 1060, 54); g.fillStyle = '#1a1c22'; g.fill();
  rr(-240, -500, 480, 180, 20); g.fillStyle = '#2a3a2e'; g.fill(); for (let i = 0; i < 10; i++) { rr(-220 + i * 44, -480, 30, 40, 4); g.fillStyle = '#0a0a0c'; g.fill(); } circ(150, -410, 50, '#0a0a10'); circ(150, -410, 50, '#5a5e66', 4);   // board, camera
  // the pouch cell: puffing up as it heats
  g.save(); g.scale(sw, sw * .9 + .1); const PC = new Path2D(); PC.roundRect(-230, -290, 460, 760, 30); const hc = mixC('#c8ccd4', '#ff6a2a', heat * .8);
  g.fillStyle = lg(-230, 0, 230, 0, ['#8a8e96', hc, '#6a6e76']); g.fill(PC); g.save(); g.clip(PC);
  for (let i = 0; i < 30; i++) { const y = -270 + i * 25; g.fillStyle = i % 3 === 0 ? 'rgba(40,40,46,.55)' : i % 3 === 1 ? 'rgba(200,120,60,.35)' : 'rgba(240,240,250,.25)'; g.fillRect(-230, y, 460, 10); }   // the electrode layers, edge on
  g.fillStyle = `rgba(255,120,30,${.6 * heat})`; g.beginPath(); g.ellipse(0, 100, 260 * heat, 340 * heat, 0, 0, TAU); g.fill();                                                                  // the hot spot spreading out
  for (let i = 0; i < 20 * heat; i++) { const bx = (hash(i * 3.3) - .5) * 380, by = (hash(i * 5.1) - .5) * 660, r = 6 + 16 * hash(i) * heat; circ(bx, by, r, 'rgba(255,240,220,.35)'); }           // gas pockets
  g.restore(); g.strokeStyle = '#1a1a20'; g.lineWidth = 4; g.stroke(PC); g.restore();
  // thermal runaway, drawn as a loop of arrows: heat -> reaction -> more heat
  if (o.loop) { const a0 = t * 2; g.strokeStyle = `rgba(255,200,120,${o.loop})`; g.lineWidth = 10; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const a = a0 + i * TAU / 3; g.beginPath(); g.arc(0, 100, 170, a, a + 1.6); g.stroke(); const ex = Math.cos(a + 1.6) * 170, ey = 100 + Math.sin(a + 1.6) * 170; g.beginPath(); g.moveTo(ex, ey); g.lineTo(ex + Math.cos(a + 1.6 + 2.6) * 30, ey + Math.sin(a + 1.6 + 2.6) * 30); g.moveTo(ex, ey); g.lineTo(ex + Math.cos(a + 1.6 - 2.6) * 30, ey + Math.sin(a + 1.6 - 2.6) * 30); g.stroke(); } }
  // the pillow pressing down from above: the lid the heat can't get past
  if (o.lid) { const ly = lerp(-1300, -650, ss(o.lid)); const PL = SP([[-520, ly - 300], [520, ly - 300], [560, ly], [400, ly + 90], [-400, ly + 90], [-560, ly]], 3); g.fillStyle = lg(0, ly - 300, 0, ly + 90, ['#f0ece4', '#a8a49c']); g.fill(PL); g.strokeStyle = '#4a4640'; g.lineWidth = 3; g.stroke(PL);
    for (let i = 0; i < 5; i++) { const x = -240 + i * 120, y = -600 + Math.sin(t * 6 + i) * 20; g.strokeStyle = 'rgba(255,120,40,.8)'; g.lineWidth = 8; g.beginPath(); g.moveTo(x, -300); g.lineTo(x, y); g.lineTo(x - 18, y + 26); g.moveTo(x, y); g.lineTo(x + 18, y + 26); g.stroke(); } }
  // venting flame at the top seam
  if (k > .85) { const f = (k - .85) / .15; for (let i = 0; i < 9; i++) { const fx = -160 + i * 40, fh = (120 + 200 * hash(i)) * f * (.7 + .3 * Math.sin(t * 20 + i)); g.fillStyle = lg(0, -300, 0, -300 - fh, ['rgba(255,240,200,.95)', 'rgba(255,140,30,.8)', 'rgba(255,40,10,0)']); g.beginPath(); g.moveTo(fx - 24, -290); g.quadraticCurveTo(fx, -300 - fh, fx + 24, -290); g.fill(); } }
  g.restore(); L(540, 1080, 700 * (.3 + heat), '255,120,40', .9 * heat + .2, .3); L(540, 500, 900, null, .5); }

// ---- the rooftops at night: a row of houses (GI roofs, hollow-block walls), the fire spreading along them; o.k: how far the fire has spread ----
const ROOFC = paint(mk(1500, 2300), (w, h) => { g.save(); g.translate(210, 200); g.fillStyle = lg(0, -200, 0, 1300, ['#06060c', '#14101a', '#1a1218']); g.fillRect(-210, -200, 1500, 2300);
  for (let i = 0; i < 8; i++) { const x = -200 + i * 190, y = 700 + (i % 3) * 40, hh = 360 + (i % 2) * 60; g.fillStyle = i % 2 ? '#3a3632' : '#4a4440'; g.fillRect(x, y, 180, hh); stains(x, y, 180, hh, 8, i * 3);
    g.fillStyle = '#2a2a30'; poly([[x - 20, y], [x + 90, y - 120], [x + 200, y]]); g.fill(); for (let k = 0; k < 12; k++) line([[x - 20 + k * 18, y], [x + 90 + (k - 6) * 2, y - 120 + Math.abs(k - 6) * 18]], 2, 'rgba(255,255,255,.08)');
    rr(x + 50, y + 120, 70, 90, 3); g.fillStyle = '#0a0a0c'; g.fill(); for (let k = 1; k < 4; k++) line([[x + 50, y + 120 + k * 22], [x + 120, y + 120 + k * 22]], 3, '#2a2a2e'); }
  g.fillStyle = '#0c0c10'; g.fillRect(-210, 1150, 1500, 1200); for (let i = 0; i < 20; i++) line([[-210, 1160 + i * 50], [1290, 1180 + i * 50]], 2, 'rgba(255,255,255,.03)'); g.restore(); });
function roofFire(t, k) { g.drawImage(ROOFC, -210, -200); const n = 8 * k;
  for (let i = 0; i < 8; i++) { const f = clamp(n - i); if (f <= 0) continue; const x = -200 + i * 190 + 90, y = 700 + (i % 3) * 40 - 120;
    for (let j = 0; j < 7; j++) { const fx = x - 80 + j * 27, fh = (160 + 260 * hash(j + i * 7)) * f * (.75 + .25 * Math.sin(t * (9 + j) + i)); g.fillStyle = lg(0, y + 120, 0, y + 120 - fh, ['rgba(255,230,160,.95)', 'rgba(255,120,30,.85)', 'rgba(200,30,10,0)']); g.beginPath(); g.moveTo(fx - 26, y + 130); g.quadraticCurveTo(fx + Math.sin(t * 5 + j) * 20, y + 120 - fh, fx + 26, y + 130); g.fill(); }
    for (let j = 0; j < 5; j++) { const u = (t * .3 + hash(j + i)) % 1; g.fillStyle = `rgba(40,30,30,${.5 * (1 - u)})`; g.beginPath(); g.arc(x + Math.sin(u * 4 + j) * 60, y - 200 - u * 900, 60 + 140 * u, 0, TAU); g.fill(); }
    L(x, y + 60, 700 * f, '255,120,40', 1.2 * f, .35); }
  for (let i = 0; i < 40 * k; i++) { const u = (t * .5 + hash(i * 3.3)) % 1; circ(-100 + hash(i * 5.1) * 1300, 900 - u * 1100, 2 + 2 * hash(i), `rgba(255,${160 + 80 * hash(i) | 0},60,${1 - u})`); }   // embers
  L(540, 1500, 900, null, .4); }

// ---- the sidewalk stall: a folding table, chargers in plastic, a cardboard sign, a bare bulb on a cord, passers' legs out of focus ----
function stall(t, o = {}) { g.fillStyle = lg(0, -400, 0, 2400, ['#0e0e14', '#1a1a22', '#121216']); g.fillRect(-400, -400, 1900, 2800);
  for (let i = 0; i < 30; i++) { const bx = hash(i * 3.3) * 1500 - 200, by = hash(i * 5.1) * 900 - 200, r = 40 + 100 * hash(i * 7.7); g.fillStyle = rg(bx, by, r * .5, r, [`rgba(${hash(i) > .4 ? '255,190,110' : '140,170,230'},.16)`, 'rgba(0,0,0,0)']); g.beginPath(); g.arc(bx, by, r, 0, TAU); g.fill(); }
  g.fillStyle = lg(0, 1500, 0, 2400, ['#3a3a3c', '#1a1a1c']); g.fillRect(-400, 1500, 1900, 900); speckle(-400, 1500, 1900, 900, 131);
  // the table
  rr(60, 1060, 960, 40, 4); fs('#6a5a48', 3, '#1a140c'); g.fillStyle = '#2a4a8a'; g.fillRect(60, 1100, 960, 300); for (let i = 0; i < 16; i++) line([[60 + i * 60, 1100], [70 + i * 60, 1400]], 3, 'rgba(0,0,0,.25)');
  // chargers in clear plastic bags, a pile of cables
  for (let i = 0; i < 9; i++) { const x = 110 + (i % 5) * 180, y = 900 + Math.floor(i / 5) * 90, wht = hash(i) > .3; g.save(); g.translate(x, y); g.rotate((hash(i * 3) - .5) * .3); rr(-60, -70, 120, 150, 10); g.fillStyle = 'rgba(220,230,240,.18)'; g.fill(); g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 2; g.stroke();
    rr(-34, -30, 68, 80, 10); fs(wht ? '#e8e4dc' : '#2a2a2e', 2, '#3a3a40'); g.fillStyle = '#c8b030'; g.fillRect(-12, -50, 6, 20); g.fillRect(6, -50, 6, 20); g.strokeStyle = wht ? '#f0f0f4' : '#1a1a1e'; g.lineWidth = 6; g.beginPath(); g.arc(0, 60, 30, 0, Math.PI * 1.6); g.stroke(); g.restore(); }
  for (let i = 0; i < 14; i++) { g.strokeStyle = hash(i) > .5 ? '#e8e8ec' : '#1a1a1e'; g.lineWidth = 5; g.beginPath(); g.ellipse(800 + hash(i * 2) * 120, 1040, 60 + 30 * hash(i), 20, hash(i * 3), 0, TAU); g.stroke(); }
  // the cardboard sign
  g.save(); g.translate(560, 720); g.rotate(-.04); rr(-220, -110, 440, 220, 6); fs('#b8905a', 3, '#3a2810'); g.fillStyle = '#1a1008'; g.font = '120px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('₱50', 0, -6); g.font = '40px Anton'; g.fillText('CHARGER', 0, 80); g.restore();
  // the bulb on its cord
  const bx = 540 + Math.sin(t * 1.3) * 10; line([[540, -400], [bx, 420]], 3, '#0a0a0a'); ell(bx, 450, 22, 28); fs(rg(bx, 444, 2, 28, ['#fffbe8', '#ffd890', '#e8a050']), 2, '#1a1208');
  L(bx, 450, 900, '255,214,150', 1, .35); L(540, 1100, 800, null, .7); }

// ---- the rules ----
// rule 1: the phone lifts off the pillow and is set down on the nightstand (an arc, a little bounce), the cable follows
function ruleMove(t, t0) { cgBedroom(t, { phone: false }); const k = ss(clamp((t - t0) / 1.2)), x = lerp(560, 1090, k), y = lerp(1000, 960, k) - Math.sin(k * Math.PI) * 260; pillowPhone(x, y, 1.0, t, { rot: lerp(-.25, 0, k), cable: true });
  if (k >= 1) { reset(); } }
// rule 2: two chargers side by side: the certified one (clean, marks, solid prongs) and the fake (yellowed, crooked prongs, misprint)
function chargerPair(t, kOk, kBad) { g.fillStyle = lg(0, -400, 0, 2400, ['#141418', '#22222a', '#121216']); g.fillRect(-400, -400, 1900, 2800); tableTop(1300, 9);
  const ch = (x, good) => { g.save(); g.translate(x, 1050); rr(-130, -160, 260, 300, 34); fs(lg(-130, 0, 130, 0, good ? ['#c8ccd4', '#ffffff', '#b8bcc4'] : ['#c8b890', '#e8d8a8', '#a89870']), 4, '#3a3a40');
    g.fillStyle = good ? '#d8dce0' : '#b8a060'; g.fillRect(-50, -240, 24, 84); g.save(); if (!good) { g.translate(40, -200); g.rotate(.25); g.translate(-40, 200); } g.fillRect(26, -240, 24, 84); g.restore();
    g.fillStyle = good ? '#3a3e46' : '#5a4a2a'; g.font = '30px Anton'; g.textAlign = 'center'; g.fillText(good ? 'INPUT 100-240V' : 'IMPUT 100-24OV', 0, -40); g.fillText(good ? 'OUTPUT 5V 2A' : 'OUTPUT 5V 3.1A', 0, 0);
    if (good) { g.strokeStyle = '#3a3e46'; g.lineWidth = 3; g.strokeRect(-70, 40, 50, 50); g.strokeRect(10, 40, 60, 50); g.font = '22px Anton'; g.fillText('PS', -45, 74); g.fillText('ICC', 40, 74); }
    else { g.fillStyle = 'rgba(60,40,10,.35)'; g.beginPath(); g.ellipse(40, 60, 60, 30, 0, 0, TAU); g.fill(); for (let i = 0; i < 4; i++) line([[-100 + i * 50, 120], [-90 + i * 50, 140]], 2, 'rgba(0,0,0,.4)'); }
    g.restore(); };
  ch(300, true); ch(780, false);
  if (kOk > 0) { reset(); g.save(); g.translate(300, 760); g.scale(back(kOk, 1.6), back(kOk, 1.6)); circ(0, 0, 70, '#1a8a4a'); g.strokeStyle = '#fff'; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(-30, 0); g.lineTo(-6, 26); g.lineTo(34, -24); g.stroke(); g.restore(); }
  if (kBad > 0) { reset(); g.save(); g.translate(780, 760); g.scale(back(kBad, 1.6), back(kBad, 1.6)); circ(0, 0, 70, '#c8283a'); g.strokeStyle = '#fff'; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(-26, -26); g.lineTo(26, 26); g.moveTo(26, -26); g.lineTo(-26, 26); g.stroke(); g.restore(); }
  L(540, 700, 1000, '255,230,200', 1, .15); L(540, 1300, 800, null, .7); }
// rule 3: a swollen phone on the table, its back bulging, heat shimmer; the plug yanked out of the outlet with a spark
function swollen(t, tPull) { g.fillStyle = lg(0, -400, 0, 2400, ['#141418', '#22222a', '#121216']); g.fillRect(-400, -400, 1900, 2800); tableTop(1300, 11);
  g.save(); g.translate(560, 1080); g.rotate(-.1); const b = 1 + .04 * Math.sin(t * 2);
  g.fillStyle = 'rgba(0,0,0,.5)'; g.beginPath(); g.roundRect(-190, -330, 400, 690, 50); g.fill(); rr(-200, -340, 400, 680, 50); fs(lg(-200, 0, 200, 0, ['#3a3e46', '#8a8e96', '#2a2e36']), 5, '#05050a');                     // the frame
  // the swollen pouch showing in the gap: silver, puffed
  g.fillStyle = lg(-180, -320, 180, -200, ['#d8dce4', '#8a8e96', '#e8ecf0']); g.beginPath(); g.ellipse(0, -250, 170 * b, 60 * b, 0, Math.PI, TAU); g.fill(); g.strokeStyle = 'rgba(255,120,40,.6)'; g.lineWidth = 3; g.stroke();
  // the screen, lifted off at the top edge (rotated about its bottom edge), dark glass with a crack
  g.save(); g.translate(0, 310); g.transform(1, 0, 0, .96, 0, 0); g.rotate(-.06 * b); g.beginPath(); g.roundRect(-182, -630, 364, 620, 40); g.fillStyle = '#08080c'; g.fill(); g.strokeStyle = '#2a2a30'; g.lineWidth = 4; g.stroke();
  g.fillStyle = lg(-180, -630, 180, -10, ['rgba(255,255,255,.14)', 'rgba(255,255,255,0)', 'rgba(255,255,255,.06)']); g.beginPath(); g.roundRect(-182, -630, 364, 620, 40); g.fill(); g.strokeStyle = 'rgba(220,230,255,.5)'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(-120, -600); g.lineTo(-40, -420); g.lineTo(-90, -300); g.moveTo(-40, -420); g.lineTo(60, -380); g.stroke(); g.restore();
  g.fillStyle = rg(0, -240, 10, 260, ['rgba(255,120,40,.35)', 'rgba(0,0,0,0)']); g.fillRect(-200, -340, 400, 400); g.restore();
  g.save(); g.globalCompositeOperation = 'screen'; for (let i = 0; i < 6; i++) { g.strokeStyle = 'rgba(255,140,60,.15)'; g.lineWidth = 12; g.beginPath(); for (let k = 0; k <= 20; k++) { const u = k / 20, yy = 700 - u * 400, xx = 400 + i * 40 + Math.sin(u * 8 + t * 5 + i) * 14; k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); } g.restore();
  const p = ss(clamp((t - tPull) / .3)); g.strokeStyle = '#e8e8ec'; g.lineWidth = 10; g.beginPath(); g.moveTo(560, 1400); g.bezierCurveTo(700, 1500, 900, 1100, 920 + p * 60, 760 - p * 200); g.stroke();
  rr(860, 520, 140, 200, 10); fs('#e8e4d8', 3, '#3a3a36'); rr(890 + p * 60, 700 - p * 200, 80, 110, 10); fs('#f0f0f4', 3, '#3a3a40');
  if (t > tPull && t < tPull + .4) { const u = (t - tPull) / .4; for (let i = 0; i < 14; i++) { const a = hash(i * 3.3) * TAU, r = 120 * u; circ(930 + Math.cos(a) * r, 700 + Math.sin(a) * r, 4, `rgba(255,230,140,${1 - u})`); } glow(930, 700, 160, '255,220,140', .8 * (1 - u)); }
  L(560, 1000, 600, '255,120,40', .9, .3); L(540, 600, 900, null, .5); }
// rule 4: the nightstand at night, the phone face up, unplugged, 100%; the charger coiled; the clock ticking
function cgNightstand(t, o = {}) { cgBedroom(t, { phone: false }); pillowPhone(1090, 970, .9, t, { rot: 0, cable: false, batt: 100 }); g.save(); g.translate(1180, 1040); g.strokeStyle = '#e8e8ec'; g.lineWidth = 6; for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(0, 0, 40 + i * 6, 16 + i * 3, 0, 0, TAU); g.stroke(); } g.restore();
  rr(960, 880, 110, 70, 10); fs('#1a1a1e', 3, '#000'); g.fillStyle = '#ff3a2a'; g.font = '40px Anton'; g.textAlign = 'center'; g.fillText(o.clock || '11:30', 1015, 928); }
