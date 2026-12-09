// ================= panakip, part 1: props, painted once (after the fonts load) with the narrator's piece recipe, then placed per shot.
// The strongbox of public money, the gloved hand lifting a stack, the TV, the phones, the meeting table, the "dead cat", the ledger. =================
const PKC = {};
function pkC(key, w, h, fn) { return PKC[key] || (PKC[key] = paint(mk(w, h), fn)); }
const pkR = (x, y, w, h) => [[x, y, 1], [x + w, y, 1], [x + w, y + h, 1], [x, y + h, 1]];
const pkPut = (C, x, y, s, rot = 0, a = 1) => { g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); g.scale(s, s); g.drawImage(C, -C.width / 2, -C.height / 2); g.restore(); };
const STEEL = ['#aab2bc', '#727a84', '#434950', '#25292e'], BILL = ['#8fb6d8', '#5b86b0', '#34587c'];
// one banded stack of bills seen from the front and a little above: the top bill's face, the edge of the stack below it, a paper band
function pkStack(x, y, w, h, d, seed = 0) { n3Piece(pkR(x, y + h * .42, w, d), ['#dfe6ea', '#aab6bc', '#6c7a82'], { flat: 1, lw: 2.5, inner: () => { for (let i = 0; i < d / 3; i++) nvLine([[x, y + h * .42 + i * 3 + 1], [x + w, y + h * .42 + i * 3 + 1]], 1, 'rgba(40,60,80,.35)'); } });
  n3Piece([[x + 8, y, 1], [x + w - 8, y, 1], [x + w, y + h * .42, 1], [x, y + h * .42, 1]], BILL, { sh: 5, sw: 12, sa: .35, lw: 2.5, inner: () => { g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 1.4; g.beginPath(); g.ellipse(x + w * .5, y + h * .21, w * .12, h * .13, 0, 0, TAU); g.stroke(); for (let i = 0; i < 5; i++) nvLine([[x + w * .08, y + h * (.06 + i * .07)], [x + w * .3, y + h * (.06 + i * .07)]], 1, 'rgba(20,40,70,.45)');
    for (let i = 0; i < 5; i++) nvLine([[x + w * .7, y + h * (.06 + i * .07)], [x + w * .92, y + h * (.06 + i * .07)]], 1, 'rgba(20,40,70,.45)'); } });
  n3Piece([[x + w * .42 + 2, y, 1], [x + w * .58 - 2, y, 1], [x + w * .58, y + h * .42 + d, 1], [x + w * .42, y + h * .42 + d, 1]], ['#f4ecd6', '#d8ccae', '#a89a78'], { flat: 1, lw: 2 }); }
// ---- the strongbox: open lid, stacks of bills to the rim, rivets, a hasp with an open padlock, the stencil ----
function pkBoxC(open, cash) { return pkC('box' + open + cash, 1000, 820, () => {
  if (open) n3Piece([[150, 70, 1], [850, 70, 1], [880, 330, 1], [120, 330, 1]], ['#7e868e', '#525960', '#30353a', '#1a1d20'], { sh: 14, sw: 40, inner: () => { for (let i = 0; i < 5; i++) nvLine([[170 + i * 160, 90], [150 + i * 172, 320]], 3, 'rgba(0,0,0,.3)'); n3Speck(120, 70, 880, 330, 900, 3); g.fillStyle = lg(0, 200, 0, 330, ['rgba(0,0,0,0)', 'rgba(0,0,0,.5)']); g.fillRect(100, 200, 800, 130); } });
  // the inside
  n3Piece([[120, 330, 1], [880, 330, 1], [900, 440, 1], [100, 440, 1]], ['#1a1c20', '#0e1012', '#060708'], { flat: 1, lw: 4 });
  if (cash) for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) pkStack(130 + c * 188 + r * 10, 300 + r * 40 - (c % 2) * 8, 176, 150, 30 + (c + r) % 2 * 12, c + r * 4);
  // front and the near rim
  n3Piece([[100, 440, 1], [900, 440, 1], [880, 760, 1], [120, 760, 1]], STEEL, { sh: 16, sw: 46, inner: () => { n3Speck(100, 440, 900, 760, 1400, 7); for (let i = 0; i < 26; i++) { const x = 130 + hash(i * 3.1) * 740, y = 470 + hash(i * 5.7) * 260; nvLine([[x, y], [x + 30 + 60 * hash(i), y + (hash(i * 2) - .5) * 8]], 1, hash(i) > .5 ? 'rgba(255,255,255,.14)' : 'rgba(0,0,0,.2)'); }
    g.fillStyle = 'rgba(20,24,28,.85)'; g.font = '74px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.save(); g.translate(500, 640); g.fillText('KABAN NG BAYAN', 0, 0); g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(-300 + hash(i * 1.9) * 600, -40 + hash(i * 4.3) * 80, 2 + 6 * hash(i), 2); } g.restore(); } });
  n3Piece([[92, 424, 1], [908, 424, 1], [904, 470, 1], [96, 470, 1]], ['#c4ccd4', '#8a929c', '#555c64', '#30343a'], { sh: 5, sw: 14, sa: .4, lw: 4 });
  for (const x of [140, 300, 700, 860]) for (const y of [500, 730]) { circ(x, y, 9, '#30353a'); circ(x - 2, y - 2, 5, 'rgba(255,255,255,.35)'); circ(x, y, 9, N3.ink, 2); }
  // hasp and the padlock hanging open
  n3Piece(pkR(460, 440, 80, 90), ['#b8a060', '#8a7438', '#4e401c'], { sh: 5, sw: 14, lw: 3 }); circ(500, 500, 12, '#14100a');
  g.strokeStyle = N3.ink; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.arc(500, 548, 30, Math.PI * .9, Math.PI * 2.2); g.stroke(); g.strokeStyle = '#a8b0b8'; g.lineWidth = 9; g.stroke();
  n3Piece([[462, 560, 1], [540, 568, 1], [532, 640, 1], [454, 632, 1]], ['#d8b860', '#a88630', '#5e4812'], { sh: 6, sw: 16, lw: 3.5, inner: () => circ(496, 604, 7, '#14100a') }); }); }
function pkCashBox(x, y, s, t, o = {}) { pkPut(pkBoxC(o.open === 0 ? 0 : 1, o.cash === 0 ? 0 : 1), x, y, s); }

// ---- the gloved hand: black leather, a dark coat sleeve, four fingers over the front of a stack and the thumb under it ----
const pkGloveC = () => pkC('glove', 760, 900, () => { const LEA = ['#4a4640', '#2a2724', '#131110', '#080706'];
  n3Piece([[250, 0, 1], [520, 0, 1], [500, 300], [470, 430, 1], [290, 430, 1], [262, 300]], ['#4a443e', '#2e2a26', '#161412', '#0c0a09'], { tex: 'coat', sh: 14, sw: 40, inner: () => { n3Fold([[300, 120], [380, 150], [480, 130]], 8, .4); n3Fold([[290, 260], [380, 280], [480, 262]], 7, .35); } });
  n3Piece(pkR(280, 410, 200, 46), ['#efe8d6', '#cfc6ae', '#9a9078'], { sh: 4, sw: 10, sa: .35, lw: 3 });   // shirt cuff
  // thumb first (it goes under the stack), then the stack, then the back of the hand and the four fingers over the stack's front
  n3Piece([[250, 520], [214, 600], [208, 700], [236, 742], [272, 730], [282, 650], [296, 560]], LEA, { sh: 8, sw: 22, sa: .55, lw: 4, inner: () => nvLine([[240, 610], [262, 640]], 2, 'rgba(255,240,220,.18)') });
  g.save(); g.translate(380, 690); g.rotate(-.06); g.translate(-380, -690); pkStack(150, 600, 470, 190, 46, 2); g.restore();
  n3Piece([[276, 440], [484, 440], [520, 520], [524, 610], [250, 610], [246, 520]], LEA, { sh: 12, sw: 30, sa: .5, lw: 4.5, inner: () => { for (let i = 0; i < 3; i++) nvLine([[318 + i * 62, 470], [314 + i * 66, 600]], 2, 'rgba(0,0,0,.6)'); nvLine([[262, 500], [380, 478], [506, 500]], 2, 'rgba(255,240,220,.14)'); n3Soft(() => { g.fillStyle = 'rgba(255,240,220,.12)'; g.beginPath(); g.ellipse(340, 500, 70, 24, 0, 0, TAU); g.fill(); }, 8); } });
  for (let i = 0; i < 4; i++) { const fx = 252 + i * 68, L_ = [150, 172, 164, 136][i]; n3Piece([[fx, 596, 1], [fx + 62, 596, 1], [fx + 64, 600 + L_ * .6], [fx + 52, 600 + L_], [fx + 12, 600 + L_], [fx - 2, 600 + L_ * .6]], LEA, { sh: 7, sw: 18, sa: .5, lw: 4, inner: () => { nvLine([[fx + 8, 640], [fx + 54, 640]], 2, 'rgba(0,0,0,.55)'); nvLine([[fx + 10, 600 + L_ * .62], [fx + 52, 600 + L_ * .62]], 2, 'rgba(0,0,0,.5)'); n3Soft(() => { g.fillStyle = 'rgba(255,240,220,.16)'; g.beginPath(); g.ellipse(fx + 22, 616, 10, 14, 0, 0, TAU); g.fill(); }, 4); nvLine([[fx + 31, 600], [fx + 31, 600 + L_ - 8]], 1.2, 'rgba(255,240,220,.1)'); } }); } });
function pkGlove(x, y, s, rot, t) { pkPut(pkGloveC(), x, y, s, rot); }

// ---- the TV on a sideboard; the picture is drawn live ----
const pkTVC = () => pkC('tv', 1000, 900, () => {
  n3Piece(pkR(60, 620, 880, 250), ['#6a4a2e', '#48301c', '#2a1a0e', '#180e08'], { sh: 14, sw: 40, inner: () => { for (let i = 0; i < 60; i++) { const y = 630 + hash(i * 2.3) * 230; nvLine([[60, y], [500, y + (hash(i) - .5) * 10], [940, y + (hash(i * 3) - .5) * 8]], 1, hash(i * 5) > .7 ? 'rgba(255,210,150,.12)' : 'rgba(0,0,0,.25)'); }
    for (const x of [90, 380, 670]) { g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 4; g.strokeRect(x, 660, 240, 180); g.strokeStyle = 'rgba(255,220,160,.12)'; g.lineWidth = 2; g.strokeRect(x + 5, 665, 240, 180); circ(x + 120, 750, 9, '#c8a850'); } } });
  n3Piece(pkR(420, 560, 160, 62), ['#3a3e44', '#22252a', '#101214'], { sh: 5, sw: 14, lw: 3.5 }); n3Piece(pkR(300, 606, 400, 18), ['#4a4e54', '#2a2d32', '#141618'], { flat: 1, lw: 3 });
  n3Piece(pkR(70, 40, 860, 530), ['#3a3e44', '#1e2126', '#0c0e10', '#050607'], { sh: 8, sw: 20, sa: .5, lw: 5 }); n3Piece(pkR(92, 60, 816, 474), ['#0a0c10', '#06070a', '#030304'], { flat: 1, lw: 2.5 }); circ(500, 552, 4, '#c8303a'); });
function pkTV(x, y, s, t, o = {}) { const C = pkTVC(), on = o.on === undefined ? 1 : o.on; pkPut(C, x, y, s); if (!on) return; const fl = .82 + .18 * Math.sin(t * 23) * Math.sin(t * 7.3), sx = x - 408 * s, sy = y - 390 * s, sw = 816 * s, sh = 474 * s;
  g.save(); g.beginPath(); g.rect(sx, sy, sw, sh); g.clip(); const red = o.flash === undefined ? 1 : o.flash;
  g.fillStyle = lg(0, sy, 0, sy + sh, red > .5 ? ['#7a1016', '#c8202a', '#5e0a10'] : ['#1c2a40', '#2a4468', '#14203a']); g.globalAlpha = fl; g.fillRect(sx, sy, sw, sh); g.globalAlpha = 1;
  if (o.kind === 'talk') { g.fillStyle = 'rgba(6,8,14,.9)'; g.beginPath(); g.ellipse(sx + sw * .5, sy + sh * .42, sw * .1, sh * .2, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(sx + sw * .5, sy + sh * .95, sw * .24, sh * .36, 0, 0, TAU); g.fill(); }
  g.fillStyle = 'rgba(255,255,255,.96)'; g.fillRect(sx, sy + sh * .62, sw, sh * .22); g.fillStyle = '#b8101a'; g.font = `${sh * .19}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.text || 'BREAKING NEWS', sx + sw / 2, sy + sh * .735);
  g.fillStyle = '#ffd040'; g.fillRect(sx, sy + sh * .84, sw, sh * .1); g.fillStyle = '#14100a'; g.font = `${sh * .07}px Anton`; g.textAlign = 'left'; const tk = (o.ticker || 'BAGONG ISKANDALO  •  VIRAL NGAYON  •  PANOORIN  •  ') .repeat(3); g.fillText(tk, sx - ((t * 90 * s) % (sw * 1.2)), sy + sh * .892);
  g.globalAlpha = .12; for (let yy = sy; yy < sy + sh; yy += 5 * s) { g.fillStyle = '#000'; g.fillRect(sx, yy, sw, 2 * s); } g.globalAlpha = 1;
  g.fillStyle = lg(sx, sy, sx + sw * .5, sy + sh, ['rgba(255,255,255,.14)', 'rgba(255,255,255,0)']); g.fillRect(sx, sy, sw * .6, sh); g.restore();
  L(x, y - 150 * s, 900 * s, red > .5 ? '255,50,50' : '120,160,255', 1.2 * fl, .4); }

// ---- phones in the dark, lighting up one after another, each with a red badge ----
function pkPhones(t, k, o = {}) { for (let i = 0; i < 28; i++) { const c = i % 4, r = Math.floor(i / 4), x = 150 + c * 262 + (r % 2) * 60 + (hash(i * 3.3) - .5) * 60, y = 330 + r * 220 + (hash(i * 5.1) - .5) * 50, rot = (hash(i * 7.7) - .5) * .5, on = clamp((k * 30 - hash(i * 9.1) * 27) * 2), s = .8 + .3 * hash(i * 2.2);
    g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); rr(-62, -116, 124, 232, 22); g.fillStyle = '#0c0d10'; g.fill(); g.strokeStyle = N3.ink; g.lineWidth = 4; g.stroke(); rr(-54, -106, 108, 212, 16);
    g.fillStyle = on > 0 ? lg(0, -106, 0, 106, [`rgba(190,214,255,${on})`, `rgba(110,150,230,${on})`]) : '#08090c'; g.fill();
    if (on > .3) { g.fillStyle = `rgba(255,255,255,${on * .9})`; for (let j = 0; j < 4; j++) { rr(-42, -78 + j * 34, 84 - (j % 2) * 20, 12, 5); g.fill(); } circ(40, -92, 13, `rgba(230,40,50,${on})`); g.fillStyle = '#fff'; g.font = '16px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(1 + (i * 7) % 9), 40, -91); }
    g.restore(); if (on > .1) L(x, y, 220 * s, '150,180,255', .9 * on, .35); } }

// ---- the meeting table under one lamp: wood top in perspective, papers, chair backs in the dark ----
const pkTableC = () => pkC('table', 1080, 1920, () => { g.fillStyle = lg(0, 0, 0, 1920, ['#14110e', '#1c1814', '#0c0a08']); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 9; i++) { g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(i * 130 - 20, 0, 6, 900); }   // wall panelling
  for (const [x, y, s] of [[250, 760, .8], [540, 720, .78], [830, 760, .8]]) n3Piece([[x - 110 * s, y - 260 * s], [x + 110 * s, y - 260 * s], [x + 124 * s, y + 60 * s, 1], [x - 124 * s, y + 60 * s, 1]], ['#3a2e26', '#241c16', '#120e0a'], { sh: 10, sw: 30, sa: .6, lw: 4.5, inner: () => { for (let k = 0; k < 4; k++) circ(x - 60 * s + k * 40 * s, y - 180 * s, 4, 'rgba(0,0,0,.6)'); } });
  n3Piece([[150, 860, 1], [930, 860, 1], [1120, 1560, 1], [-40, 1560, 1]], ['#7a5232', '#5a3a20', '#3a2412', '#22140a'], { sh: 18, sw: 60, sa: .5, inner: () => { for (let i = 0; i < 90; i++) { const u = hash(i * 1.9), x0 = lerp(150, -40, u * 0 ) , y = 870 + Math.pow(hash(i * 3.3), 1.4) * 680, k = (y - 860) / 700, xa = lerp(150, -40, k) + 10, xb = lerp(930, 1120, k) - 10; nvLine([[xa, y], [(xa + xb) / 2, y + (hash(i) - .5) * 14], [xb, y + (hash(i * 5) - .5) * 10]], 1 + 2 * hash(i * 7), hash(i * 4.1) > .75 ? 'rgba(255,214,160,.14)' : 'rgba(20,10,4,.3)'); }
    n3Soft(() => { g.fillStyle = 'rgba(255,220,160,.2)'; g.beginPath(); g.ellipse(540, 1180, 380, 200, 0, 0, TAU); g.fill(); }, 30); } });
  n3Piece([[-40, 1560, 1], [1120, 1560, 1], [1120, 1640, 1], [-40, 1640, 1]], ['#5a3a20', '#3a2412', '#1c1008'], { flat: 1, lw: 4.5 }); g.fillStyle = '#080604'; g.fillRect(0, 1640, 1080, 280);
  for (const [x, y, r, sc] of [[300, 1060, -.2, 1], [760, 1100, .16, 1.05], [420, 1340, .1, 1.2], [700, 1380, -.12, 1.2], [560, 980, .04, .9]]) { g.save(); g.translate(x, y); g.rotate(r); g.scale(sc, sc * .62); n3Piece(pkR(-90, -120, 180, 240), ['#f4eedc', '#dcd4bc', '#b4aa90'], { sh: 5, sw: 12, sa: .3, lw: 3, inner: () => { for (let k = 0; k < 9; k++) nvLine([[-70, -96 + k * 22], [70 - (k % 3) * 30, -96 + k * 22]], 2, 'rgba(60,56,48,.5)'); } }); g.restore(); }
  // the hanging lamp
  nvLine([[540, 0], [540, 250]], 5, N3.ink); n3Piece([[470, 250], [610, 250], [700, 400, 1], [380, 400, 1]], ['#3e6a58', '#28483c', '#142820'], { sh: 8, sw: 24, lw: 4.5 }); g.fillStyle = '#fff4d0'; g.beginPath(); g.ellipse(540, 402, 150, 20, 0, 0, TAU); g.fill(); });
function pkTable(t) { g.drawImage(pkTableC(), 0, 0); g.save(); g.globalCompositeOperation = 'screen'; g.beginPath(); g.moveTo(400, 410); g.lineTo(-60, 1500); g.lineTo(1140, 1500); g.lineTo(680, 410); g.closePath(); g.fillStyle = lg(0, 410, 0, 1500, [`rgba(255,220,150,${.26 * flick(t)})`, 'rgba(255,220,150,.04)']); g.fill(); g.restore(); L(540, 1150, 900, C.warm, 1.1 * flick(t), .25); L(540, 410, 300, C.warm, 1, .5); }

// ---- the "dead cat": a limp, dark stuffed-toy cat with a stitched X for an eye ----
const pkCatC = () => pkC('cat', 760, 460, () => { const FUR = ['#4a443e', '#2a2622', '#141210', '#0a0908'];
  n3Piece([[560, 250], [640, 220], [700, 150], [716, 90], [700, 80], [680, 140], [620, 200], [560, 220]], FUR, { sh: 6, sw: 16, lw: 4.5 });   // tail
  for (const [x, a] of [[210, -.3], [300, .1], [470, -.1], [540, .3]]) { g.save(); g.translate(x, 290); g.rotate(a); n3Piece([[-26, 0], [26, 0], [22, 120], [0, 136], [-22, 120]], FUR, { sh: 6, sw: 16, lw: 4.5 }); g.restore(); }   // legs
  n3Piece([[150, 250], [200, 170], [330, 140], [480, 150], [580, 200], [600, 270], [540, 320], [360, 334], [200, 320]], FUR, { sh: 14, sw: 40, inner: () => { for (let i = 0; i < 500; i++) { const x = 150 + hash(i * 1.3) * 450, y = 140 + hash(i * 2.9) * 190, a = .3 + hash(i * 4.1) * .5; nvLine([[x, y], [x + Math.cos(a) * 14, y + Math.sin(a) * 14]], 1.4, hash(i * 5) > .7 ? 'rgba(170,160,150,.22)' : 'rgba(0,0,0,.35)'); }
    for (let i = 0; i < 9; i++) nvLine([[330 + i * 2, 160 + i * 18], [344 + i * 2, 166 + i * 18]], 2.4, 'rgba(200,190,170,.5)'); } });   // a stitched seam
  n3Piece([[70, 250], [60, 190], [50, 120], [96, 150], [150, 138], [196, 100], [208, 180], [214, 250], [170, 300], [104, 300]], FUR, { sh: 10, sw: 28, lw: 4.5, inner: () => { nvLine([[100, 196], [126, 222]], 5, '#e8e0cc'); nvLine([[126, 196], [100, 222]], 5, '#e8e0cc'); nvLine([[160, 200], [184, 204]], 4, '#0a0908'); g.fillStyle = '#b06a6a'; g.beginPath(); g.moveTo(130, 244); g.lineTo(148, 244); g.lineTo(139, 256); g.closePath(); g.fill(); nvLine([[139, 256], [130, 270]], 2.4, '#0a0908'); nvLine([[139, 256], [150, 270]], 2.4, '#0a0908'); } });
  for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) nvLine([[139 + sd * 12, 250 + i * 5], [139 + sd * 70, 240 + i * 14]], 1.4, 'rgba(230,224,210,.6)'); });
function pkCat(x, y, s, rot, t) { g.save(); g.translate(x, y + 40 * s); g.scale(1, .3); g.fillStyle = 'rgba(0,0,0,.45)'; g.beginPath(); g.arc(0, 0, 250 * s, 0, TAU); g.fill(); g.restore(); pkPut(pkCatC(), x, y, s, rot); }

// ---- the ledger: an open book of accounts, ruled columns, handwritten figures, one line circled in red ----
const pkLedgerC = () => pkC('ledger', 1000, 700, () => {
  n3Piece([[40, 90, 1], [500, 60, 1], [960, 90, 1], [972, 640, 1], [500, 668, 1], [28, 640, 1]], ['#4a2a1a', '#30180e', '#1a0c06'], { sh: 8, sw: 22, lw: 5 });
  for (const sd of [-1, 1]) { const X = v => 500 + sd * (v - 500); n3Piece([[X(500), 84, 1], [X(72), 104, 1], [X(60), 620, 1], [X(500), 644, 1]], ['#f6eed8', '#e2d8bc', '#bcb092'], { gx: [60, 940], sh: 6, sw: 18, sa: .3, lw: 3.5, inner: () => { g.fillStyle = lg(X(500), 0, X(430), 0, ['rgba(60,40,20,.45)', 'rgba(60,40,20,0)']); g.fillRect(60, 80, 880, 580);
      for (let i = 0; i < 16; i++) nvLine([[X(96), 140 + i * 30], [X(486), 132 + i * 31]], 1.4, 'rgba(70,110,170,.4)'); for (const cx of [300, 400]) nvLine([[X(cx), 110], [X(cx), 630]], 1.6, 'rgba(190,60,60,.45)');
      g.font = '600 30px Caveat'; g.fillStyle = '#1e1a2a'; g.textAlign = sd < 0 ? 'left' : 'right'; for (let i = 0; i < 15; i++) { const yy = 162 + i * 30.5; g.fillText(['Proyekto', 'Kalsada', 'Tulay', 'Gamot', 'Ayuda', 'Paaralan', 'Ilaw', 'Tubig'][(i + (sd > 0 ? 3 : 0)) % 8], sd < 0 ? 548 : 290, yy); g.fillText((12 + (i * 37) % 80) + ',' + String(100 + (i * 613) % 900) + ',000', sd < 0 ? 740 : 482, yy); } } }); }
  nvLine([[500, 84], [500, 644]], 4, 'rgba(40,20,10,.7)'); });
function pkLedger(x, y, s, rot, t, o = {}) { pkPut(pkLedgerC(), x, y, s, rot); const r = o.red || 0; if (r <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.strokeStyle = '#c81420'; g.lineWidth = 7; g.lineCap = 'round'; g.lineJoin = 'round';
  const P = [[-380, 150], [-300, 60], [-230, 110], [-150, -20], [-80, 40], [40, -110], [130, -60], [240, -200], [330, -150]]; g.beginPath(); const n = Math.max(1, Math.floor(P.length * clamp(r * 1.4))); for (let i = 0; i < n; i++) i ? g.lineTo(P[i][0], P[i][1]) : g.moveTo(P[i][0], P[i][1]); g.stroke();
  if (r > .7) { g.lineWidth = 6; g.beginPath(); g.ellipse(250, 96, 120 * clamp((r - .7) / .3), 30, -.04, 0, TAU * clamp((r - .7) / .3)); g.stroke(); } g.restore(); }
