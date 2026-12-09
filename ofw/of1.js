// ================= OFW art: the cast in the locked human toon style (Kwentong Pilipino renderer, cast/toon.js) + the sets =================
// acting layer (from the Kwentong Pilipino acting.js): breathing squash, blinks, eye darts, head sway, eased gestures {a,b,t}, talk flaps, decaying nods
const OFC = {
  ramY: { real: true, outfit: 'polo', top: '#d8c9a8', pants: '#2c3040', legs: 'long', hairStyle: 'short', hair: '#1a120e', feet: 'shoes', skinTone: 'morena' },
  ramO: { real: true, outfit: 'polo', top: '#5d7a9a', pants: '#3a3a44', legs: 'long', hairStyle: 'short', hair: '#4a4540', feet: 'shoes', skinTone: 'kayumanggi' },
  ramS: { real: true, outfit: 'polo', top: '#8a7a60', pants: '#3a3a44', legs: 'long', hairStyle: 'short', hair: '#3a3430', feet: 'shoes', skinTone: 'kayumanggi' },
  liza: { real: true, fem: true, outfit: 'daster', top: '#b86a8a', hairStyle: 'bun', hair: '#2b1d18', feet: 'shoes', skinTone: 'morena' },
  lizaY: { real: true, fem: true, outfit: 'daster', top: '#c98aa0', hairStyle: 'long', hair: '#1c120e', feet: 'shoes', skinTone: 'morena' },
  beaK: { real: true, fem: true, kid: true, outfit: 'pjkid', top: '#f2a8c0', hairStyle: 'long', hair: '#1c120e', feet: 'shoes', skinTone: 'morena' },
  bea: { real: true, fem: true, outfit: 'school', skirt: 'knee', skirtCol: '#26335a', hairStyle: 'long', hair: '#1c120e', feet: 'shoes', skinTone: 'morena' },
  beaG: { real: true, fem: true, outfit: 'sundress', top: '#f4f1ea', skirt: 'knee', skirtCol: '#f4f1ea', hairStyle: 'long', hair: '#1c120e', feet: 'shoes', skinTone: 'morena' },
};
const ofH = i => { const x = Math.sin(i * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
const ofBlink = (t, seed) => { const per = 3.1 + (seed * 0.37) % 1.6, ph = (t + seed * .7) % per; return ph < .11 ? 1 : 0; };
// gesture blend: keys [[time, pose], ...]; each move eases over dur seconds with a little overshoot
const ofPose = (t, keys, dur = .6) => { let cur = keys[0][1]; for (let i = 1; i < keys.length; i++) { const [k, p] = keys[i]; if (t < k) break; const q = (t - k) / dur; if (q < 1) return { a: cur, b: p, t: back(q, 1.2) }; cur = p; } return cur; };
const ofPick = (t, keys) => { let v = keys[0][1]; for (const [k, x] of keys) if (t >= k) v = x; return v; };
const ofTalk = (t, spans) => { for (const [a, b] of spans) if (t >= a && t < b) { const f = (t - a) * 24, x = Math.abs(Math.sin(f * .9) * Math.sin(f * .37 + 1)); return x > .15 ? x : 0; } return 0; };
const ofNod = (t, t0, amp = 4, decay = 1.6) => (t > t0 ? amp * Math.sin((t - t0) * 10) * Math.exp(-(t - t0) / decay) : 0);
// a character: feet (or, for pose 'sit', the seat) at (x, y); s = 1 is about 725 px tall. Breathes, blinks, sways, glances.
function ofA(k, x, y, s, t, opts = {}, o = {}) { const seed = ofH(k.length * 7 + x * .01) * 9, slow = o.slow || 1.4;
  const life = { blink: ofBlink(t, seed), squash: .006 * Math.sin((t + seed) * 2.2 / slow), sway: 1.6 * Math.sin((t + seed) * 1.1 / slow), dart: .25 * Math.sin((t + seed) * 1.4) };
  g.save(); g.translate(x, y); if (o.rot) g.rotate(o.rot); g.scale(s * (o.flip ? -1 : 1), s); if (o.alpha !== undefined) g.globalAlpha = o.alpha;
  const look = opts.look === undefined ? life.dart : opts.look + life.dart * .4;
  TOON.rick(g, { ...OFC[k], ...(o.o || {}) }, { blink: life.blink, squash: life.squash, ...opts, look, headTilt: (opts.headTilt || 0) + life.sway }); g.restore(); }
const tearO = k => ({ hairStyle: OFC[k].hairStyle + 'tear' });
// sepia flashback wash
function ofSepia(a = .55) { reset(); g.globalCompositeOperation = 'color'; g.fillStyle = `rgba(150,110,60,${a})`; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over';
  g.fillStyle = `rgba(255,220,160,${a * .25})`; g.fillRect(0, 0, W, H); const vg = g.createRadialGradient(CX, H / 2, 300, CX, H / 2, 1200); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(30,15,5,.6)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
}
// a balikbayan box
function ofBox(x, y, w = 260, h = 200, tape = true) { snR(x - w / 2, y - h, w, h, '#c9945a', 6, 4); g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(x + w / 2 - 40, y - h, 40, h);
  if (tape) { snR(x - w / 2, y - h + h * .42, w, 26, '#e8d8a0', 3); snR(x - 13, y - h, 26, h, '#e8d8a0', 3); } snT('BALIKBAYAN', x, y - h * .22, w * .1, '#3a2a1a'); }

// ---- NAIA arrival hall at night: glass wall, the ARRIVAL sign, the railing, waiting families as soft shapes ----
function ofAirport(t, o = {}) { bgc('#101828'); g.fillStyle = lg(0, -200, 0, 1300, ['#0c1424', '#1c2a44']); g.fillRect(-900, -900, 2900, 2300);
  for (let i = -3; i < 8; i++) { const x = i * 260; snR(x, 120, 250, 1100, 'rgba(90,130,180,.16)', 4, 0, '#2a3a5a'); line([[x + 40, 140], [x + 120, 700]], 6, 'rgba(255,255,255,.05)'); }
  for (let i = 0; i < 8; i++) { const x = -300 + i * 230 + ((t * 18) % 230); L(x, 380, 180, '255,180,90', .25); circ(x, 380, 6, '#ffd08a'); }  // planes' lights far outside
  snR(-900, 1220, 2900, 900, '#3a3e4c', 6); g.fillStyle = lg(0, 1220, 0, 2000, ['#4a4e5c', '#262836']); g.fillRect(-900, 1226, 2900, 900);
  for (let i = -4; i < 10; i++) line([[i * 200, 1226], [i * 260 - 300, 2100]], 3, 'rgba(255,255,255,.06)');
  snR(140, 60, 800, 120, '#1a2236', 6, 10); g.save(); g.shadowColor = '#ffd040'; g.shadowBlur = 20; snT('ARRIVAL  ✈', 540, 122, 66, '#ffd040'); g.restore(); L(540, 120, 500, '255,210,120', .6);
  // waiting families behind the rail: dark soft shapes
  for (let i = 0; i < 9; i++) { const x = -200 + i * 170 + ofH(i) * 40, h = 300 + ofH(i + 3) * 80, y = 1180; g.fillStyle = 'rgba(20,24,40,.85)'; g.beginPath(); g.ellipse(x, y - h, 42, 48, 0, 0, TAU); g.fill(); rr(x - 70, y - h + 40, 140, h, 40); g.fill(); }
  if (o.rail !== false) { snR(-900, 1080, 2900, 22, '#c9ccd4', 4, 8); for (let i = -4; i < 12; i++) snR(i * 160 - 6, 1100, 12, 140, '#a8acb6', 3); }
  for (let i = 0; i < 6; i++) L(-100 + i * 260, 160, 520, '210,230,255', .45); }
function ofTrolley(x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); line([[-150, -40], [-180, -330]], 10, '#9aa0ae'); snR(-170, -60, 340, 26, '#b4b8c4', 5, 6); for (const dx of [-120, 120]) circ(dx, -12, 22, '#2a2a30'); ofBox(0, -60, 300, 230); ofBox(-20, -290, 220, 160); g.restore(); }

// ---- the departure, years ago (warm, then sepia): the same terminal glass; young Ramon on one side, Liza with baby Bea on the other ----
function ofBaby(x, y, s, t, cry = 1) { g.fillStyle = '#f4c8d8'; g.beginPath(); g.ellipse(x, y + 20, 175 * s, 70 * s, -.08, 0, TAU); g.fill(); g.strokeStyle = SNK; g.lineWidth = 5; g.stroke(); ofA('beaK', x - 150 * s, y + 26, .46 * s, t, { expr: cry ? 'lungkot' : 'smile', L: 'up', R: 'hang' }, { rot: Math.PI / 2, o: { hairStyle: 'short', hair: '#1c120e', ...(cry ? { hairStyle: 'shorttear' } : {}) } }); return; g.save(); g.translate(x, y); g.scale(s, s); P2([[-70, -10], [70, -30], [80, 40], [-60, 60]], '#f2e8f0'); circ(-60, -6, 44, '#a8714a'); g.strokeStyle = SNK; g.lineWidth = 5; g.stroke(); circ(-60, -40, 34, '#1c120e');
  if (cry) { line([[-80, -8], [-70, -10]], 4, SNK); line([[-52, -10], [-42, -8]], 4, SNK); circ(-62, 16, 9 + 3 * Math.sin(t * 9), '#5a1e28'); line([[-78, 0], [-80, 18]], 3, 'rgba(180,220,255,.8)'); }
  g.restore(); }
function P2(pts, fill) { snP(pts, fill, 5); }

// ---- the desert road: his truck cab from the side, the heat shimmer, sun low ----
function ofDesert(t, o = {}) { bgc('#e8b070'); g.fillStyle = lg(0, -300, 0, 1200, ['#f0c890', '#f8dcaa', '#e8a860']); g.fillRect(-900, -900, 2900, 2200); circ(820, 520, 150, '#fff2c8'); L(820, 520, 700, '255,230,170', .8);
  for (let i = 0; i < 4; i++) { g.fillStyle = ['#d89a5a', '#c98a4a', '#b87a3a', '#a86a2e'][i]; g.beginPath(); g.moveTo(-900, 1000 + i * 80); for (let x = -900; x <= 2000; x += 100) g.lineTo(x, 980 + i * 80 - Math.sin(x * .004 + i) * 70); g.lineTo(2000, 2400); g.lineTo(-900, 2400); g.fill(); }
  snR(-900, 1380, 2900, 160, '#4a4440', 5); for (let i = -2; i < 10; i++) snR(i * 300 - (t * 500) % 300, 1450, 140, 16, '#e8e0c0', 0);
  const bx = 540 + Math.sin(t * 7) * 2; g.save(); g.translate(bx, 1400 + Math.sin(t * 13) * 2); // the truck
  snR(-520, -360, 620, 300, '#e8e6e0', 6, 10); snR(-520, -360, 620, 40, '#c9302c', 0); snT('CARGO', -210, -200, 80, '#b8b4ac');
  snP([[100, -60], [100, -330], [300, -330], [390, -190], [400, -60]], '#2f6fb0', 6); snP([[130, -300], [280, -300], [350, -190], [130, -190]], '#a8c8e8', 5);
  for (const dx of [-380, -150, 280]) { circ(dx, -40, 58, '#1e1e24'); circ(dx, -40, 24, '#8a8a90'); } g.restore(); }

// ---- the bunk room in Saudi: six men, three double bunks, a small fan, one bulb ----
function ofBunk(t, o = {}) { bgc('#2a2420'); snR(-200, -100, 1500, 1500, '#8a7a62', 0); g.fillStyle = 'rgba(0,0,0,.15)'; for (let i = 0; i < 12; i++) g.fillRect(-200 + i * 130, -100, 4, 1400);
  snR(380, 180, 320, 220, '#3a4a5a', 6, 4); snR(395, 195, 290, 190, '#1a2434', 0, 2); circ(600, 260, 30, '#e8e0c0'); // a small window, a moon
  for (const [x, flip] of [[-60, 0], [760, 1]]) { snR(x - 160, 300, 420, 30, '#6a5040', 5); snR(x - 160, 760, 420, 30, '#6a5040', 5); snR(x - 160, 240, 24, 1200, '#5a4030', 5); snR(x + 236, 240, 24, 1200, '#5a4030', 5);
    for (const yy of [300, 760]) { snR(x - 140, yy - 70, 380, 70, '#d8d0c0', 4, 10); g.fillStyle = 'rgba(40,30,30,.85)'; g.beginPath(); g.ellipse(x + 30, yy - 70, 150, 40, 0, Math.PI, TAU); g.fill(); circ(x + (flip ? 190 : -110), yy - 84, 30, '#2a1e18'); } }
  snR(-200, 1240, 1500, 900, '#5a4a3a', 6); snR(-200, 1240, 1500, 20, '#4a3a2a', 0);
  const fx = 900, fy = 1200; snR(fx - 10, fy - 200, 20, 200, '#d8d8d0', 4); circ(fx, fy - 230, 80, '#c8d8e0', 5); g.save(); g.translate(fx, fy - 230); g.rotate(t * 20); for (let i = 0; i < 3; i++) { g.rotate(TAU / 3); snP([[0, 0], [-18, -70], [18, -70]], 'rgba(120,150,170,.7)', 0); } g.restore();
  line([[540, -100], [540, 110]], 4, '#2a2a2a'); circ(540, 130, 26, '#ffe8a0'); L(540, 150, 900, '255,220,150', .9); }
function ofNoodles(x, y, s = 1, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); snP([[-60, -70], [60, -70], [46, 40], [-46, 40]], '#f2f0ea', 5); snR(-60, -40, 120, 40, '#e85a2a', 0); snT('PANCIT', 0, -20, 26, '#fff');
  for (let i = 0; i < 3; i++) { const q = (t * .5 + i / 3) % 1; g.globalAlpha = (1 - q) * .5; line([[-20 + i * 20, -80 - q * 120], [-10 + i * 20 + Math.sin(t * 3 + i) * 10, -120 - q * 120]], 6, '#fff'); } g.restore(); }

// ---- the house that his salary built: frame by frame it goes up ----
function ofHouse(t, k, o = {}) { bgc('#8ac0e8'); g.fillStyle = lg(0, -200, 0, 1300, ['#7ab4e4', '#cfe6f6']); g.fillRect(-900, -900, 2900, 2200);
  for (let i = 0; i < 4; i++) { const x = (i * 420 + t * 12) % 1700 - 300; g.fillStyle = 'rgba(255,255,255,.85)'; for (const [dx, r] of [[0, 50], [50, 70], [110, 46]]) circ(x + dx, 260 + i % 2 * 90, r, '#fff'); }
  snR(-900, 1300, 2900, 900, '#6aa050', 6); g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(-900, 1300, 2900, 40);
  const s1 = ss(clamp(k * 3)), s2 = ss(clamp(k * 3 - 1)), s3 = ss(clamp(k * 3 - 2)); g.save(); g.translate(540, 1300);
  if (s1 < 1) for (let i = 0; i < 5; i++) snR(-360 + i * 170, -700 * s1 - 40, 24, 700 * s1 + 40, '#8a8a8a', 4);
  g.globalAlpha = s1; snR(-380, -380, 760, 380, '#f2e2c4', 6); for (const dx of [-260, 120]) { snR(dx, -300, 150, 150, '#a8d0ec', 5, 4); line([[dx + 75, -300], [dx + 75, -150]], 4, '#fff'); } snR(-60, -230, 130, 230, '#8a4a2a', 5, 4);
  g.globalAlpha = s2; snR(-340, -720, 680, 340, '#e8d4b0', 6); for (const dx of [-240, 90]) snR(dx, -640, 150, 150, '#a8d0ec', 5, 4); snR(-400, -400, 800, 30, '#c9c0b0', 5);
  g.globalAlpha = s3; snP([[-420, -720], [0, -960], [420, -720]], '#c9452a', 6); g.globalAlpha = 1; g.restore(); }

// ---- the video call: his face in a phone, pixel blocks and a frozen frame ----
function ofPhoneCall(t, t0, inner) { g.save(); g.translate(540, 900); g.rotate(-.03); snR(-300, -600, 600, 1200, '#16171e', 8, 60); snR(-270, -540, 540, 1080, '#2a3a52', 0, 30); g.save(); rr(-270, -540, 540, 1080, 30); g.clip(); inner(); g.restore();
  snR(-120, -585, 240, 26, '#000', 0, 13); g.restore(); }

// ---- three missed moments, each with an empty chair in the light ----
function ofChair(x, y, s = 1, a = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha = a; snR(-70, -300, 140, 170, '#c9c4bc', 5, 10); snR(-80, -130, 160, 30, '#bdb8b0', 5, 6); snR(-70, -100, 14, 100, '#8a8680', 4); snR(56, -100, 14, 100, '#8a8680', 4); g.restore(); }
function ofMoment(t, i) { const bgs = [['#f4e4cc', '#e8c89a'], ['#e8eef4', '#b8c8d8'], ['#2a2440', '#4a3a6a']]; bgc(bgs[i][0]); g.fillStyle = lg(0, 0, 0, 1900, bgs[i]); g.fillRect(-900, -900, 2900, 3000);
  if (i === 0) { snR(-900, 1300, 2900, 900, '#c9a070', 6); for (let k = 0; k < 8; k++) line([[-900, 1330 + k * 60], [2000, 1330 + k * 60]], 3, 'rgba(0,0,0,.08)'); }
  if (i === 1) { snR(-900, 1300, 2900, 900, '#9a9a9a', 6); snR(60, 200, 960, 560, '#2a4a3a', 8, 6); snT('UNANG ARAW', 540, 420, 90, '#f4f4e8', 'Caveat'); snT('GRADE 1', 540, 560, 70, '#ffd040', 'Caveat'); }
  if (i === 2) { snR(-900, 1100, 2900, 220, '#6a4a3a', 6); snR(-900, 1310, 2900, 900, '#1a1626', 0); snR(-100, 400, 1280, 140, '#8a2a3a', 6); snT('COMMENCEMENT EXERCISES', 540, 470, 64, '#ffe8a0'); L(540, 700, 800, '255,230,180', .9);
    for (let k = 0; k < 14; k++) { const x = -200 + k * 110; g.fillStyle = 'rgba(10,8,20,.9)'; circ(x, 1500 + (k % 2) * 30, 50, 'rgba(10,8,20,.95)'); } } }
// ---- the new house sala at night (cold blue moon through the window): sofa, the unopened box, a wall clock ----
function ofSala(t, o = {}) { const n = o.morning ? 0 : 1; bgc(n ? '#121a2c' : '#e8d8b8'); snR(-200, -100, 1500, 1500, n ? '#3a4a6a' : '#e8d4ae', 0); g.fillStyle = 'rgba(0,0,0,.06)'; for (let i = 0; i < 14; i++) g.fillRect(-200 + i * 110, -100, 3, 1500);
  snR(620, 180, 380, 420, n ? '#1a2840' : '#bfe0f4', 7, 6); if (n) circ(860, 300, 46, '#f0ecd8'); else { L(810, 380, 900, '255,230,170', .9); } line([[810, 180], [810, 600]], 6, SNK); line([[620, 390], [1000, 390]], 6, SNK);
  g.save(); g.translate(250, 330); circ(0, 0, 80, '#f4f0e6'); g.strokeStyle = SNK; g.lineWidth = 7; g.stroke(); const hr = (o.hour ?? 2) + t * .002; line([[0, 0], [Math.sin(hr / 12 * TAU) * 42, -Math.cos(hr / 12 * TAU) * 42]], 8, SNK); line([[0, 0], [Math.sin(t * .1 * TAU) * 62, -Math.cos(t * .1 * TAU) * 62]], 4, '#c9302c'); g.restore();
  snR(80, 620, 400, 280, n ? '#2a3448' : '#f4efe4', 6, 4); snR(110, 650, 340, 220, n ? '#3a4a60' : '#c8dce8', 0); // a family photo frame on the wall, empty of him
  snR(-200, 1240, 1500, 900, n ? '#2a2a3a' : '#b8946a', 6); if (n) L(860, 300, 700, '170,190,255', .55); }
function ofSofa(y, n = 1) { snR(-60, y - 300, 900, 200, n ? '#3a5a6a' : '#5a8a7a', 7, 30); snR(-100, y - 130, 980, 150, n ? '#4a6a7a' : '#6a9a8a', 7, 26); snR(-120, y - 220, 110, 300, n ? '#3a5a6a' : '#5a8a7a', 7, 30); snR(770, y - 220, 110, 300, n ? '#3a5a6a' : '#5a8a7a', 7, 30); for (const dx of [-60, 780]) snR(dx, y + 20, 24, 60, SNK, 0); }

// ---- the suitcase on the floor, open: clothes, and the bundle of drawings tied with a rubber band ----
function ofMaleta(t, k) { bgc('#1e1a26'); snR(-200, 900, 1500, 1400, '#8a6a4a', 6); for (let i = 0; i < 10; i++) line([[-200, 950 + i * 110], [1300, 950 + i * 110]], 3, 'rgba(0,0,0,.12)');
  g.save(); g.translate(400, 1360); g.rotate(-.04); g.scale(.8, .8); snR(-430, -520, 860, 340, '#5a2e3a', 7, 20); snR(-400, -490, 800, 280, '#3e1e28', 0, 14); snR(-430, -170, 860, 520, '#5a2e3a', 7, 20); snR(-400, -140, 800, 460, '#2e1620', 0, 14);
  snR(-380, -110, 360, 180, '#4a6a8a', 5, 20); snR(-360, 90, 300, 190, '#5d7a9a', 5, 20); if (k !== 1) { snR(40, -60, 300, 220, '#fbf6e8', 5, 4); line([[190, -60], [190, 160]], 10, '#c9a45a'); snT('PARA KAY TATAY', 190, 40, 34, '#d0402c', 'Caveat'); } g.restore(); L(540, 1100, 800, '255,230,190', .8); }
function ofDrawing(x, y, s, rot, i, a = 1) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.globalAlpha = a; snR(-260, -190, 520, 380, ['#fbf6e8', '#fff8ec', '#f6efdc'][i % 3], 5, 4); g.fillStyle = 'rgba(0,0,0,.05)'; for (let k = 0; k < 5; k++) g.fillRect(-260, -190 + k * 80, 520, 2);
  const C = (pts, c, w = 9) => line(pts, w, c);
  if (i === 0) { snT('PARA KAY TATAY', 0, -130, 54, '#d0402c', 'Caveat'); for (const [dx, h, c] of [[-120, 170, '#2c6bd0'], [0, 140, '#c0405a'], [90, 90, '#e8a020']]) { C([[dx, 120], [dx, 120 - h]], c); circ(dx, 100 - h, 26, 'rgba(0,0,0,0)'); g.strokeStyle = c; g.lineWidth = 8; g.beginPath(); g.arc(dx, 96 - h, 26, 0, TAU); g.stroke(); }
    g.fillStyle = '#e8405a'; g.beginPath(); g.moveTo(180, -40); g.bezierCurveTo(150, -80, 110, -30, 180, 20); g.bezierCurveTo(250, -30, 210, -80, 180, -40); g.fill(); C([[-240, 150], [240, 146]], '#3d8a34', 7); }
  if (i === 1) { snT('MAHAL KITA TAY', 0, -140, 50, '#2c6bd0', 'Caveat'); C([[-180, 120], [-180, 0], [-60, -60], [60, 0], [60, 120]], '#c0405a'); C([[-180, 0], [60, 0]], '#c0405a'); circ(180, -60, 50, '#ffd040'); for (let k = 0; k < 8; k++) C([[180 + Math.cos(k) * 64, -60 + Math.sin(k) * 64], [180 + Math.cos(k) * 90, -60 + Math.sin(k) * 90]], '#ffb020', 6); snT('Bea, 6', 170, 150, 40, '#555', 'Caveat'); }
  if (i === 2) { snT('UWI KA NA PO', 0, -140, 54, '#3d8a34', 'Caveat'); C([[-200, 60], [200, 60]], '#2c6bd0'); C([[-120, 60], [-120, -40], [120, -40], [120, 60]], '#555'); snP([[-60, -40], [60, -40], [100, -100], [-100, -100]], 'rgba(0,0,0,0)', 7, '#2c6bd0'); snT('✈', 160, 120, 70, '#2c6bd0'); }
  g.restore(); }
// lying on his back on the sofa: the toon rotated a quarter turn (head to the left)
function ofLie(k, x, y, s, t, opts = {}, o = {}) { ofA(k, x, y, s, t, { ...opts, look: 0 }, { ...o, rot: Math.PI / 2 }); }

// a wooden crate / bangkito to sit on: top surface at (x, y)
function ofCrate(x, y, w = 260, h = 200) { snR(x - w / 2, y, w, h, '#9a7048', 6, 4); line([[x - w / 2, y + h / 2], [x + w / 2, y + h / 2]], 4, '#6a4a2a'); g.fillStyle = 'rgba(0,0,0,.15)'; g.fillRect(x + w / 2 - 30, y, 30, h); }
