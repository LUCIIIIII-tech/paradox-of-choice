// ================= snatch art: toon sets (clean ink outline, flat fills, soft shading) in the salamin cast style =================
const SNK = '#241726';
function snP(pts, fill, lw = 5, ink = SNK) { path(pts); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineJoin = 'round'; g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); } }
function snR(x, y, w, h, fill, lw = 5, r = 0, ink = SNK) { rr(x, y, w, h, r); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); } }
function snT(s, x, y, size, col, font = 'Anton', align = 'center') { g.font = `${size}px ${font}`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); }
const snH = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ---- the cast (same as snatch/cast/cast_list.js) ----
const SNPA = { real: true, outfit: 'polo', top: '#8fb8de', lace: '#c9302c', belt: '#2a1d18', pants: '#2c2f3a', legs: 'long', sleeve: 'short', hairStyle: 'short', hair: '#1e1714', feet: 'leather', shoes: '#2a1d18', skinTone: 'kayumanggi' };
const SNC = {
  paolo: { real: 1, ...SNPA }, snatcher: { real: true, outfit: 'hood', top: '#2b2d36', hat: 'cap', hatCol: '#14151a', hairStyle: 'short', hair: '#1e1714', stubble: true, pants: '#1f2028', legs: 'long', sleeve: 'long', sleeveCol: '#2b2d36', feet: 'sneaker', shoes: '#e9e4da', skinTone: 'kayumanggi' },
  nena: { real: true, fem: true, outfit: 'apron', top: '#d9577a', hairStyle: 'bun', hair: '#3a2a22', wrinkles: true, pants: '#3a3842', legs: 'long', sleeve: 'short', feet: 'tsinelas', shoes: '#4f9a5a', skinTone: 'kayumanggi' },
  ben: { real: true, outfit: 'sando', top: '#ecebe4', bimpo: '#e0b84a', hat: 'cap', hatCol: '#c9342f', hairStyle: 'short', hair: '#1e1714', stubble: true, moustache: '#1e1714', pants: '#3a3a30', legs: 'shorts', feet: 'tsinelas', shoes: '#2b2b30', skinTone: 'kayumanggi' },
  joy: { real: true, fem: true, outfit: 'school', top: '#f1ede4', backpack: '#2f6fb0', hairStyle: 'long', hair: '#2b211c', pants: '#3a4a6a', legs: 'long', sleeve: 'short', feet: 'sneaker', shoes: '#e9e4da', skinTone: 'light' },
  reyes: { real: true, outfit: 'uniform', sleeveCol: '#26304d', hat: 'cap', hatCol: '#1f2a44', hairStyle: 'short', hair: '#1e1714', moustache: '#1e1714', pants: '#1f2a44', legs: 'long', sleeve: 'short', feet: 'leather', shoes: '#141418', skinTone: 'kayumanggi' },
  lola: { real: true, fem: true, outfit: 'tee', top: '#4f9a8a', hairStyle: 'bun', hair: '#d9d4cc', wrinkles: true, glasses: 'round', pants: '#3a3842', legs: 'long', sleeve: 'short', feet: 'tsinelas', shoes: '#c9342f', skinTone: 'morena' },
  kuya: { real: true, outfit: 'tee', top: '#e0b84a', hairStyle: 'curly', hair: '#1e1714', pants: '#2a4f9c', legs: 'long', sleeve: 'short', feet: 'sneaker', shoes: '#2b2b30', skinTone: 'kayumanggi' },
};
// a character: feet at (x, y), s = scale (1 is about 725 px tall); blinks on its own, breathes a little
function snA(k, x, y, s, t, opts = {}, o = {}) { const c = SNC[k]; if (opts.pose === 'sit') { y += 360 * s; opts = { ...opts }; delete opts.pose; } g.save(); g.translate(x, y + (o.bob === 0 ? 0 : Math.sin(t * 2.1 + x * .01) * 2.5)); g.scale(s * (o.flip ? -1 : 1), s);
  const ph = (t + snH(x) * 3) % 3.4, bl = ph < .12 ? 1 : 0; TOON.rick(g, { ...c, ...(o.o || {}) }, { blink: bl, ...opts }); g.restore(); }

// ---- Recto at night: LRT viaduct, shop fronts with signs, a wet road; px scrolls the street ----
const SNSHOP = [['#2f7d8a', 'PAWNSHOP', '#ff4a5a'], ['#c9963a', 'LOTTO', '#ffd040'], ['#8a3a5a', 'BOTIKA', '#2ee07a'], ['#3a5a9a', 'CELLPHONE REPAIR', '#7cc4ff'], ['#9a5a3a', 'LUGAWAN', '#ffb060'], ['#5a7a3a', 'BIGASAN', '#fff2c0']];
function snStreet(t, px = 0, o = {}) { bgc('#0b0d22'); g.fillStyle = lg(0, -200, 0, 900, ['#090b1e', '#2a2350']); g.fillRect(-900, -900, 2900, 1800);
  const sw = 380, i0 = Math.floor(px / sw) - 3;
  for (let i = i0; i < i0 + 9; i++) { const x = i * sw - px, s = SNSHOP[((i % 6) + 6) % 6], top = 380 + snH(i) * 160;
    snR(x, top, sw, 1250 - top, s[0], 5); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x + sw - 40, top, 40, 1250 - top);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const on = snH(i * 9 + r * 3 + c) > .45; snR(x + 40 + c * 110, top + 40 + r * 120, 80, 86, on ? '#ffd98a' : '#1c2038', 4, 4); }
    snR(x + 30, 900, sw - 60, 70, '#16182a', 5, 8); g.save(); g.shadowColor = s[2]; g.shadowBlur = 24; snT(s[1], x + sw / 2, 937, s[1].length > 10 ? 34 : 48, s[2]); g.restore();
    snR(x + 40, 990, sw - 80, 260, '#20263e', 5); for (let k = 0; k < 6; k++) line([[x + 50 + k * 50, 995], [x + 50 + k * 50, 1245]], 3, 'rgba(160,170,200,.35)'); L(x + sw / 2, 940, 260, null, .7); }
  // the LRT viaduct overhead
  snR(-900, 250, 2900, 120, '#5a5e70', 6); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(-900, 330, 2900, 40); line([[-900, 270], [2000, 270]], 3, 'rgba(255,255,255,.18)');
  for (let i = Math.floor((px * 1.1) / 700) - 2; i < Math.floor((px * 1.1) / 700) + 4; i++) { const x = i * 700 - px * 1.1; snP([[x - 50, 370], [x + 50, 370], [x + 40, 1260], [x - 40, 1260]], '#6a6e80', 6); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x + 10, 370, 30, 890); }
  // sidewalk + road
  snR(-900, 1250, 2900, 60, '#4a4a58', 5); g.fillStyle = lg(0, 1310, 0, 2400, ['#1a1c2c', '#0c0d18']); g.fillRect(-900, 1310, 2900, 1200);
  for (let i = -2; i < 8; i++) { const x = i * 300 - (px * 1.4) % 300; snR(x, 1700, 150, 18, 'rgba(240,230,200,.55)', 0); }
  for (let i = i0; i < i0 + 9; i++) { const x = i * sw - px + sw / 2, s = SNSHOP[((i % 6) + 6) % 6]; g.fillStyle = lg(0, 1320, 0, 1900, [s[2] + '55', s[2] + '00']); g.fillRect(x - 60, 1320, 120, 600); }
  if (o.rain !== false) { g.strokeStyle = 'rgba(200,210,255,.28)'; g.lineWidth = 2; g.beginPath(); for (let i = 0; i < 140; i++) { const x = (snH(i) * 2400 - 700 + t * 60) % 2400 - 700, y = ((snH(i + 9) * 2600 + t * 1700) % 2600) - 500; g.moveTo(x, y); g.lineTo(x - 8, y + 46); } g.stroke(); } }

// ---- a jeepney seen from the side; origin = road under the middle; dir 1 faces right ----
function snJeep(x, y, s, t, o = {}) { g.save(); g.translate(x, y + Math.sin(t * 18) * 1.5); g.scale(s * (o.dir || 1), s);
  const body = '#d6d9e0', st = ['#c9302c', '#ffd040', '#2f6fb0'];
  snP([[-560, -120], [-560, -470], [420, -470], [470, -380], [470, -300], [640, -270], [660, -120]], body, 6);                 // body + hood
  for (let k = 0; k < 3; k++) { g.fillStyle = st[k]; g.fillRect(-556, -260 + k * 22, 1214, 14); }
  snP([[-600, -520], [470, -520], [500, -470], [-600, -470]], '#eef0f4', 6); snR(-380, -585, 600, 70, '#1c1f30', 5, 10); snT(o.sign || 'QUIAPO · RECTO', -80, -550, 44, '#ffd040');
  for (let k = 0; k < 7; k++) snR(-530 + k * 130, -450, 110, 150, '#20263e', 5, 10);
  if (o.heads) for (let k = 0; k < 6; k++) { ell(-475 + k * 130, -350, 30, 36); g.fillStyle = '#3a2a2a'; g.fill(); }
  snP([[470, -380], [520, -470], [530, -470], [490, -380]], '#9ad0ff', 4);
  for (const hx of [560, 610]) { snP([[hx, -270], [hx + 10, -330], [hx + 30, -340], [hx + 26, -300], [hx + 40, -270]], '#e5c158', 3.5); }       // the chrome horses
  snR(560, -250, 110, 90, '#b8bcc8', 5, 8); for (let k = 0; k < 5; k++) line([[570, -235 + k * 16], [660, -235 + k * 16]], 3, '#6a6e7a');
  snR(-590, -150, 1260, 40, '#9aa0ae', 5, 8);
  for (const wx_ of [-360, 420]) { circ(wx_, -70, 92, '#141418'); g.strokeStyle = SNK; g.lineWidth = 6; g.stroke(); circ(wx_, -70, 46, '#c9ccd4'); const a = t * 9; for (let k = 0; k < 6; k++) line([[wx_, -70], [wx_ + Math.cos(a + k) * 40, -70 + Math.sin(a + k) * 40]], 4, '#7a7e8a'); }
  g.restore(); }

// ---- the jeep's rear opening, seen from the street: two benches inside, a warm tube light, the step and the bumper ----
function snJeepBack(t, o = {}) { snR(80, 280, 920, 1080, '#d6d9e0', 6, 18);
  for (let k = 0; k < 3; k++) { g.fillStyle = ['#c9302c', '#ffd040', '#2f6fb0'][k]; g.fillRect(84, 1120 + k * 22, 912, 14); }
  snR(200, 360, 680, 720, '#3a2c22', 6, 10); g.fillStyle = lg(0, 360, 0, 1080, ['#8a6c44', '#4a3424']); g.fillRect(203, 363, 674, 714);
  snP([[200, 1080], [400, 620], [680, 620], [880, 1080]], '#4a3828', 4); snP([[400, 620], [680, 620], [660, 560], [420, 560]], '#5a4430', 4);
  snP([[205, 820], [400, 620], [400, 700], [205, 950]], '#8a2a2a', 4); snP([[875, 820], [680, 620], [680, 700], [875, 950]], '#8a2a2a', 4);
  snR(380, 372, 320, 22, '#fff4c8', 4, 10); L(540, 420, 700, '255,220,140', 1, .25);
  if (o.pass) { g.save(); rr(203, 363, 674, 714, 10); g.clip(); snA('lola', 330, 1020, .78, t, { pose: 'sit', expr: 'sleepy' }); snA('kuya', 760, 1020, .78, t, { pose: 'sit', expr: 'bored', R: 'holdUp', propR: 'cp' }); snR(203, 1020, 674, 70, '#8a2a2a', 4); g.restore(); }
  snR(160, 1200, 760, 50, '#9aa0ae', 6, 8); snR(120, 1250, 840, 90, '#b8bcc8', 6, 10); snT('GOD BLESS OUR TRIP', 540, 1295, 40, '#c9302c');
  for (const lx of [150, 930]) { snR(lx - 30, 1150, 60, 40, '#ff3a3a', 4, 6); L(lx, 1170, 160, '255,60,50', .8, .3); }
  line([[200, 360], [200, 1090]], 10, '#c9ccd4'); }

// ---- an alley: two walls in perspective, a pipe, laundry, one bulb ----
function snAlley(t) { bgc('#0e0f1a'); snP([[-200, -200], [400, 600], [400, 1300], [-200, 2200]], '#3a3a4a', 6); snP([[1280, -200], [680, 600], [680, 1300], [1280, 2200]], '#45434f', 6);
  snP([[400, 600], [680, 600], [680, 1300], [400, 1300]], '#1a1a2a', 5); snP([[-200, 2200], [400, 1300], [680, 1300], [1280, 2200]], '#22222e', 5);
  for (let k = 0; k < 9; k++) { const y = 200 + k * 160; line([[-100, y + k * 30], [400, 640 + k * 76]], 2, 'rgba(0,0,0,.25)'); }
  line([[700, 0], [700, 1500]], 14, '#6a6e7a'); line([[200, 450], [880, 450]], 3, '#8a8a8a');
  [['#d9577a', 280], ['#ffd040', 420], ['#4f9a8a', 560], ['#e9e4da', 700]].forEach(([c, x], i) => { const sw_ = Math.sin(t * 2 + i) * 6; snP([[x - 50, 455], [x + 50, 455], [x + 46 + sw_, 600], [x - 46 + sw_, 600]], c, 4); });
  line([[540, 520], [540, 640]], 3, '#2a2a2a'); circ(540, 660, 22, '#fff4c8'); L(540, 660, 700, '255,220,150', 1, .3);
  for (let i = 0; i < 3; i++) { ell(300 + i * 220, 1700 + i * 60, 120, 18); g.fillStyle = 'rgba(255,220,150,.12)'; g.fill(); } }

// ---- a sari-sari store window with its green mesh, shelves, hanging sachets and a sign ----
function snStore(t, o = {}) { bgc('#141626'); snR(-200, 200, 1500, 1500, '#3d7fae', 6); snR(-120, 240, 1340, 150, '#c9302c', 6, 10); g.save(); g.shadowColor = '#ffd040'; g.shadowBlur = 16; snT("NENA'S SARI-SARI STORE", 540, 316, 72, '#fff4c8'); g.restore();
  snR(20, 460, 1040, 760, '#2a1c14', 6, 6);
  for (let r = 0; r < 3; r++) { snR(40, 560 + r * 200, 1000, 20, '#8a5a3a', 4); for (let c = 0; c < 13; c++) { const col = ['#ffd040', '#c9302c', '#2f7de1', '#2ee07a', '#e9e4da', '#d9577a'][Math.floor(snH(r * 13 + c) * 6)]; snR(60 + c * 76, 470 + r * 200, 58, 88, col, 3.5, 4); } }
  for (let k = 0; k < 7; k++) { const x = 120 + k * 140, sw_ = Math.sin(t * 1.5 + k) * 4; for (let j = 0; j < 5; j++) snR(x - 22 + sw_, 470 + j * 52, 44, 46, ['#ffd040', '#d9577a', '#2ee07a'][(k + j) % 3], 3, 4); }
  snR(20, 1080, 1040, 160, '#7a5236', 6); L(540, 700, 900, '255,230,170', 1, .2);
  if (o.nena) { g.save(); rr(23, 463, 1034, 617, 6); g.clip(); o.nena(); g.restore(); }
  g.strokeStyle = 'rgba(60,140,90,.75)'; g.lineWidth = 3; g.beginPath(); for (let x = 20; x < 1060; x += 26) { g.moveTo(x, 460); g.lineTo(x, 1080); } for (let y = 460; y < 1080; y += 26) { if (y > 820 && y < 1080 && o.gap) continue; g.moveTo(20, y); g.lineTo(1060, y); } g.stroke();
  if (o.gap) snR(300, 820, 480, 260, null, 6, 6);
  snR(-200, 1240, 1500, 700, '#4a4a58', 6); }

// ---- the pisonet: a plywood coin PC in a dark room ----
function snPiso(t) { bgc('#0c0e1a'); snR(-200, 200, 1500, 1300, '#262a40', 0); for (let k = 0; k < 4; k++) { snR(-140 + k * 340, 520, 300, 700, '#8a5a3a', 6, 8); snR(-110 + k * 340, 560, 240, 180, k === 1 ? '#7cc4ff' : '#1a2a4a', 5, 6); snR(-60 + k * 340, 800, 140, 50, '#ffd040', 4, 6); snT('PISO NET', 10 + k * 340, 826, 30, '#141418'); }
  L(270, 650, 600, '120,190,255', 1, .3); snR(-200, 1220, 1500, 800, '#1a1a26', 5); }

// ---- a police station desk: pale green wall, a notice board, a fluorescent tube ----
function snDesk(t) { bgc('#1a2420'); snR(-200, -100, 1500, 1400, '#9ab8a2', 0); snR(-200, 120, 1500, 30, '#e9f4ee', 4); L(540, 140, 1200, '230,255,240', 1, .2);
  snR(80, 300, 400, 300, '#8a5a3a', 6, 6); for (let k = 0; k < 6; k++) snR(100 + (k % 3) * 125, 320 + Math.floor(k / 3) * 140, 105, 125, '#f4f1ea', 3, 2);
  snR(640, 280, 300, 300, '#f4f1ea', 6, 150); circ(790, 430, 110, '#1f2a44'); circ(790, 430, 70, '#e5c158'); snT('POLICE', 790, 430, 36, '#1f2a44');
  snR(-200, 1260, 1500, 900, '#5a5a66', 5); }
function snDeskFront() { snR(-60, 1000, 1200, 330, '#6a4a32', 7, 8); snR(-60, 1000, 1200, 40, '#8a6a4a', 6, 8); snR(380, 1120, 320, 80, '#e5c158', 5, 6); snT('DESK OFFICER', 540, 1162, 40, '#1f2a44'); }

// ---- a toon hand (the back of the hand, fingers wrapped round a phone edge) ----
function snHand(x, y, s, rot = 0, sk = '#a8714a', shd = '#6e4129') { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  snR(-80, 30, 160, 300, '#8fb8de', 6, 30); snP([[-95, 40], [95, 40], [100, 110], [-100, 110]], '#a6c8e8', 5);
  snP([[-70, 40], [-90, -60], [-60, -140], [60, -150], [90, -60], [70, 40]], sk, 5); g.fillStyle = shd + '66'; g.fillRect(30, -120, 40, 160);
  for (let k = 0; k < 4; k++) { snR(-80 + k * 2, -150 + k * 42, 70, 38, sk, 4.5, 18); } snP([[60, -40], [130, -110], [150, -90], [90, 0]], sk, 5); g.restore(); }

// ---- the phone, big, with its screen: bal, tx, loan, otp, dial, lock, find, home ----
function snPhone(t, mode, p = {}) { const x = 540, y = 900, w = 560, h = 1120; g.save(); g.translate(x, y); g.rotate(p.rot ?? Math.sin(t * .8) * .015);
  snR(-w / 2 - 8, -h / 2 - 8, w + 16, h + 16, '#1c1f2c', 7, 70); snR(-w / 2 + 18, -h / 2 + 18, w - 36, h - 36, '#f4f6fb', 0, 50); g.save(); rr(-w / 2 + 18, -h / 2 + 18, w - 36, h - 36, 50); g.clip();
  const X = -w / 2 + 18, Y = -h / 2 + 18, IW = w - 36;
  if (mode === 'home') { g.fillStyle = lg(0, Y, 0, -Y, ['#3a5aa0', '#8a4a9a']); g.fillRect(X, Y, IW, h); for (let k = 0; k < 12; k++) { const ix = X + 50 + (k % 4) * 118, iy = Y + 160 + Math.floor(k / 4) * 150; snR(ix, iy, 86, 86, k === 5 ? '#2f7de1' : ['#2ee07a', '#ffd040', '#ff4a5a', '#e9e4da'][k % 4], 4, 22); if (k === 5) { snT('₱', ix + 43, iy + 44, 54, '#fff'); if (p.lock) { g.save(); g.translate(ix + 76, iy + 6); g.scale(ss(p.lock), ss(p.lock)); circ(0, 0, 30, '#2ee07a'); snR(-12, -6, 24, 20, '#fff', 0, 3); g.strokeStyle = '#fff'; g.lineWidth = 5; g.beginPath(); g.arc(0, -8, 9, Math.PI, 0); g.stroke(); g.restore(); } } } }
  else if (mode === 'find') { g.fillStyle = '#e8ecdf'; g.fillRect(X, Y, IW, h); for (let k = 0; k < 9; k++) { line([[X, Y + 80 + k * 90], [X + IW, Y + 40 + k * 96]], 16, '#fff'); line([[X + 40 + k * 70, Y], [X + 70 + k * 64, Y + 700]], 12, '#fff'); }
    snR(X + 60, Y + 260, 120, 90, '#b8dcb0', 0); const pr = 1 + .3 * Math.sin(t * 6); circ(0, Y + 360, 40 * pr, 'rgba(47,125,225,.25)'); circ(0, Y + 360, 18, '#2f7de1'); g.strokeStyle = '#fff'; g.lineWidth = 5; g.stroke();
    snR(X, Y + 720, IW, h - 720, '#fff', 0); ['PLAY SOUND', 'SECURE DEVICE', 'ERASE DEVICE'].forEach((s, i) => { const on = i === 2 && p.k > 0; snR(X + 40, Y + 760 + i * 100, IW - 80, 80, on ? '#ff4a5a' : (i === 1 && p.sec ? '#2f7de1' : '#eef0f4'), 4, 16); snT(s, 0, Y + 800 + i * 100, 40, on || (i === 1 && p.sec) ? '#fff' : '#1c1f2c'); }); }
  else if (mode === 'dial') { g.fillStyle = '#fff'; g.fillRect(X, Y, IW, h); snT(p.s || '', 0, Y + 170, 96, '#1c1f2c'); const keys = '123456789*0#';
    for (let k = 0; k < 12; k++) { const cx = (k % 3 - 1) * 150, cy = Y + 380 + Math.floor(k / 3) * 140, on = p.hit === keys[k]; circ(cx, cy, 58, on ? '#2f7de1' : '#eef0f4'); snT(keys[k], cx, cy, 56, on ? '#fff' : '#1c1f2c'); }
    circ(0, Y + 960, 62, '#2ee07a'); snT('CALL', 0, Y + 960, 30, '#fff'); }
  else { g.fillStyle = '#eef2f8'; g.fillRect(X, Y, IW, h); g.fillStyle = '#2f7de1'; g.fillRect(X, Y, IW, 300); snT('WALLET', X + 40, Y + 80, 40, '#fff', 'Anton', 'left');
    if (mode === 'bal') { snT('Available Balance', X + 40, Y + 160, 32, 'rgba(255,255,255,.85)', 'Arial', 'left'); const v = p.v ?? 18450, red = v < 2000; snT('₱ ' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }), X + 40, Y + 235, 76, red ? '#ffd0d4' : '#fff', 'Anton', 'left');
      for (let k = 0; k < 6; k++) { const ry = Y + 360 + k * 110, a = clamp((p.n ?? 0) - k); if (a <= 0) continue; g.globalAlpha = a; snR(X + 30, ry, IW - 60, 90, '#fff', 3, 14); snT('Send Money', X + 60, ry + 45, 32, '#1c1f2c', 'Arial', 'left'); snT('-₱' + [3000, 5000, 2500, 4000, 3200, 750][k].toLocaleString('en-US') + '.00', X + IW - 60, ry + 45, 34, '#e0303a', 'Anton', 'right'); g.globalAlpha = 1; } }
    else if (mode === 'tx') { snT('Transactions', X + 40, Y + 190, 48, '#fff', 'Anton', 'left'); [[40000, '7:12 PM'], [49000, '7:15 PM']].forEach(([v, tm], k) => { const a = clamp((p.n ?? 0) - k); if (a <= 0) return; const ry = Y + 360 + k * 170 + (1 - ss(a)) * 40; g.globalAlpha = a;
      snR(X + 30, ry, IW - 60, 140, '#fff', 4, 16); snT('Transfer', X + 60, ry + 46, 30, '#1c1f2c', 'Arial', 'left'); snT(tm, X + 60, ry + 96, 26, '#7a7e8a', 'Arial', 'left'); snT('-₱' + v.toLocaleString('en-US'), X + IW - 50, ry + 72, 44, '#e0303a', 'Anton', 'right'); g.globalAlpha = 1; }); }
    else if (mode === 'loan') { snR(X + 30, Y + 340, IW - 60, 520, '#fff', 4, 18); snT('LOAN APPLICATION', 0, Y + 400, 44, '#1c1f2c'); snT('Name: PAOLO R.', X + 70, Y + 490, 34, '#1c1f2c', 'Arial', 'left'); snT('Amount:', X + 70, Y + 560, 34, '#1c1f2c', 'Arial', 'left'); snT('₱25,000.00', X + IW - 70, Y + 560, 50, '#1c1f2c', 'Anton', 'right'); snT('Pay in: 6 months', X + 70, Y + 630, 30, '#7a7e8a', 'Arial', 'left');
      if (p.st > 0) { const k = 1 + 1.4 * (1 - ss(clamp(p.st / .25))); g.save(); g.translate(0, Y + 760); g.rotate(-.18); g.scale(k, k); g.globalAlpha = clamp(p.st / .1); snR(-190, -55, 380, 110, null, 9, 12, '#e0303a'); snT('APPROVED', 0, 2, 76, '#e0303a'); g.restore(); } }
    else if (mode === 'otp') { g.fillStyle = '#eef2f8'; g.fillRect(X, Y, IW, h); snT('Messages', X + 40, Y + 80, 44, '#1c1f2c', 'Anton', 'left'); for (let k = 0; k < 5; k++) { const a = clamp((p.n ?? 0) - k); if (a <= 0) continue; const ry = Y + 160 + k * 170; g.globalAlpha = a;
      snR(X + 30, ry, IW - 120, 140, '#dfe6f2', 3, 26); snT('Your OTP is ' + ['48•9•7', '•3•51•', '7•2••4', '•6•8•1', '5••7•2'][k], X + 60, ry + 50, 32, '#1c1f2c', 'Arial', 'left'); snT('Do not share this code.', X + 60, ry + 98, 26, '#7a7e8a', 'Arial', 'left'); g.globalAlpha = 1; } }
    else if (mode === 'lock') { const k = ss(p.k ?? 0); circ(0, Y + 560, 160, k > .9 ? '#2ee07a' : '#e9ecf2'); g.strokeStyle = SNK; g.lineWidth = 6; g.stroke();
      snR(-70, Y + 540, 140, 110, '#fff', 6, 14); g.strokeStyle = SNK; g.lineWidth = 16; g.beginPath(); g.arc(0, Y + 540 - 40 * (1 - k), 48, Math.PI, 0); g.lineTo(48, Y + 540 - 40 * (1 - k) + (k > .9 ? 0 : -10)); g.stroke();
      if (k > .9) snT('ACCOUNT LOCKED', 0, Y + 820, 52, '#1a9a50'); } }
  g.restore(); g.save(); g.globalAlpha = .16; snP([[-w / 2 + 30, -h / 2 + 30], [-w / 2 + 200, -h / 2 + 30], [-w / 2 + 30, -h / 2 + 400]], '#fff', 0); g.restore(); snR(-60, -h / 2 + 32, 120, 26, '#1c1f2c', 0, 13);
  g.restore(); if (p.hand === true) snHand(330, 1400, 1.25, -.25); }

// ---- the x-ray of the phone: wallet, bank and SIM glowing through the glass ----
function snXray(t, k) { bgc('#06122a'); g.strokeStyle = 'rgba(80,160,255,.12)'; g.lineWidth = 2; g.beginPath(); for (let x = -400; x < 1500; x += 60) { g.moveTo(x, -400); g.lineTo(x, 2400); } for (let y = -400; y < 2400; y += 60) { g.moveTo(-400, y); g.lineTo(1500, y); } g.stroke();
  g.save(); g.shadowColor = '#5ab4ff'; g.shadowBlur = 30; snR(270, 360, 540, 1080, null, 8, 70, '#7cc8ff'); snR(310, 400, 460, 1000, null, 3, 46, 'rgba(124,200,255,.5)'); g.restore();
  [['₱', 'E-WALLET', '#2ee07a'], ['🏦', 'BANK', '#ffd040'], ['SIM', 'SIM CARD', '#ff4a5a']].forEach(([ic, lb, c], i) => { const a = ss(clamp((k - i * .3) / .3)), y = 600 + i * 280; if (a <= 0) return; g.globalAlpha = a; g.save(); g.shadowColor = c; g.shadowBlur = 40 + 20 * Math.sin(t * 6 + i);
    snR(440, y - 90, 200, 180, null, 7, 30, c); snT(ic === '🏦' ? '|||' : ic, 540, y, ic === 'SIM' ? 64 : 100, c); g.restore(); snT(lb, 540, y + 120, 38, c); g.globalAlpha = 1; }); }

// ---- the SIM card as the key; snap breaks it ----
function snSim(t, kk = 0, snap = 0) { bgc('#141626'); g.fillStyle = rg(540, 900, 50, 900, ['#3a3050', '#141626']); g.fillRect(-400, -400, 1900, 2800);
  const halves = [[-1, [[200, 500], [540, 500], [540, 1300], [200, 1300], [200, 640]]], [1, [[540, 500], [800, 500], [880, 580], [880, 1300], [540, 1300]]]];
  for (const [sd, pts] of halves) { g.save(); g.translate(sd * snap * 120, snap * 80 * sd); g.rotate(sd * snap * .25); snP(pts, '#e9ecf2', 8);
    g.save(); path(pts); g.closePath(); g.clip(); snR(330, 760, 420, 340, '#e5c158', 7, 30); for (const [a, b] of [[[330, 870], [750, 870]], [[330, 990], [750, 990]], [[540, 760], [540, 1100]]]) line([a, b], 6, '#a8862a'); g.restore(); g.restore(); }
  if (kk > 0) { g.save(); g.globalAlpha = ss(kk); g.translate(540, 1420); g.rotate(-.1); g.shadowColor = '#ffd040'; g.shadowBlur = 30; circ(-160, 0, 70, '#e5c158'); g.strokeStyle = SNK; g.lineWidth = 6; g.stroke(); circ(-160, 0, 26, '#141626'); snP([[-90, -18], [230, -18], [230, 18], [180, 18], [180, 60], [150, 60], [150, 18], [110, 18], [110, 50], [80, 50], [80, 18], [-90, 18]], '#e5c158', 6); g.restore(); } }

// ---- ten minutes running down, money draining out of a phone like an hourglass ----
function snClock(t, k0) { bgc('#1a0a10'); g.fillStyle = rg(540, 900, 60, 1000, ['#4a1020', '#14060a']); g.fillRect(-400, -400, 1900, 2800);
  const left = Math.max(0, 600 - (t - k0) * 140), mm = String(Math.floor(left / 60)).padStart(2, '0'), s_ = String(Math.floor(left % 60)).padStart(2, '0');
  g.save(); g.shadowColor = '#ff3a4a'; g.shadowBlur = 40; snT(mm + ':' + s_, 540, 520, 260, '#ff4a5a'); g.restore();
  snR(330, 760, 420, 760, '#1c1f2c', 7, 50); snR(355, 785, 370, 710, '#2a2e44', 0, 36);
  for (let i = 0; i < 26; i++) { const ph = ((t - k0) * 1.4 + snH(i)) % 1, x = 540 + (snH(i + 7) - .5) * 300, y = 1000 + ph * 800; g.globalAlpha = 1 - ph * .6; circ(x, y, 30, '#e5c158'); g.strokeStyle = SNK; g.lineWidth = 4; g.stroke(); snT('₱', x, y + 2, 34, '#8a6a1a'); g.globalAlpha = 1; } }

// ---- the save card: the order, in four lines ----
function snCard(t, k) { bgc('#141626'); g.save(); g.translate(540, 940); g.rotate(-.03); snR(-400, -560, 800, 1120, '#f4f1ea', 7, 24); snR(-400, -560, 800, 170, '#c9302c', 7, 24); snT('KAPAG NA-SNATCH:', 0, -476, 70, '#fff4c8');
  ['I-LOCK ANG GCASH + BANGKO', 'I-BLOCK ANG SIM', 'I-LOCK + I-ERASE ANG PHONE', 'REPORT: 1326 + PULIS'].forEach((s, i) => { const a = ss(clamp(k * 4 - i)); g.globalAlpha = a; circ(-320, -300 + i * 220, 50, ['#2f7de1', '#ff4a5a', '#2ee07a', '#ffd040'][i]); g.strokeStyle = SNK; g.lineWidth = 6; g.stroke(); snT(String(i + 1), -320, -298 + i * 220, 64, '#fff'); snT(s, -240, -300 + i * 220, 46, '#1c1f2c', 'Anton', 'left'); g.globalAlpha = 1; }); g.restore(); }

// ---- a small room at night for the new phone ----
function snRoom(t) { bgc('#1a1830'); snR(-200, -100, 1500, 1400, '#5a6a9a', 0); snR(620, 260, 360, 440, '#141a34', 7, 6); line([[800, 260], [800, 700]], 6, SNK); line([[620, 480], [980, 480]], 6, SNK); circ(900, 360, 40, '#fff4c8');
  snR(60, 300, 260, 200, '#e9e4da', 6, 6); snR(80, 320, 220, 160, '#d9577a', 0, 4); snR(-200, 1240, 1500, 800, '#6a4a3a', 6); L(300, 600, 900, '255,220,170', 1, .2); }

// ---- the jeep from inside: two benches, passengers, open windows with the city passing ----
function snJeepIn(t) { bgc('#1c1626'); snR(-200, 200, 1500, 900, '#2a2436', 0);
  for (let k = 0; k < 5; k++) { const x = -100 + k * 300; snR(x, 330, 220, 260, '#0e1024', 6, 14); g.save(); rr(x, 330, 220, 260, 14); g.clip(); for (let j = 0; j < 4; j++) { const lx = ((x + j * 90 - t * 500) % 1400 + 1400) % 1400 - 200; snR(lx, 380 + snH(j + k) * 120, 60, 40, ['#ff4a5a', '#ffd040', '#7cc4ff', '#2ee07a'][j], 0, 6); } g.restore(); }
  snR(-200, 620, 1500, 24, '#c9ccd4', 4); snR(-200, 1150, 1500, 140, '#8a2a2a', 6, 10); snR(-200, 1290, 1500, 800, '#3a2c22', 6);
  snR(300, 210, 480, 26, '#fff4c8', 4, 13); L(540, 230, 1100, '255,220,150', 1, .25); }

// the back of a laptop on a table, its logo glowing (Paolo sits behind it)
function snLaptop(t) { snR(-200, 1480, 1500, 70, '#6a4a32', 6, 6); snR(-200, 1550, 1500, 600, '#2a1e18', 0); snP([[330, 1480], [750, 1480], [720, 1180], [360, 1180]], '#3a3e4a', 6); circ(540, 1330, 34, '#bfe3ff'); L(540, 1100, 700, '120,190,255', 1, .35); }

// the front of a jeep bench, drawn over seated passengers' legs (the renderer has no sitting pose)
function snBench(y) { snR(-300, y - 10, 1700, 70, '#a83434', 6, 16); snR(-300, y + 50, 1700, 1000, '#6a2020', 6, 8); line([[-300, y + 50], [1400, y + 50]], 4, 'rgba(255,255,255,.15)'); }
