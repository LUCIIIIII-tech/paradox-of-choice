
// ================= Ang Balde ng Talangka =================
const S = {};
const chip = (s, x, y, t, t0, col = YEL, rgb = C.amb) => tag(s, x, y, col, rgb, back(seg(t, t0 - .1, t0 + .15), 2));
// ---------- palengke at four in the morning: wet concrete, a bulb, a stall, the bucket ----------
function fishOnIce(x, y, s, r) { g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s); g.beginPath(); g.moveTo(-90, 0); g.bezierCurveTo(-60, -34, 40, -36, 80, 0); g.bezierCurveTo(40, 30, -60, 30, -90, 0); g.closePath(); g.fillStyle = lg(0, -30, 0, 30, ['#c8d4dc', '#8a9aa8', '#e8eef2']); g.fill(); g.strokeStyle = INKC; g.lineWidth = 3; g.stroke();
  path([[-86, 0], [-120, -26], [-112, 0], [-120, 26]]); g.closePath(); fs('#7a8a98', 3, INKC); circ(56, -6, 7, '#0a0a0a'); circ(54, -8, 2.5, '#fff'); curve([30, -24], [36, 0], [30, 22], 2.5, INKC); g.save(); g.beginPath(); g.moveTo(-90, 0); g.bezierCurveTo(-60, -34, 40, -36, 80, 0); g.bezierCurveTo(40, 30, -60, 30, -90, 0); g.clip(); for (let i = 0; i < 30; i++) { g.beginPath(); g.arc(-70 + (i % 10) * 12, -14 + Math.floor(i / 10) * 12, 7, .2, Math.PI - .2); g.strokeStyle = 'rgba(40,50,60,.4)'; g.lineWidth = 1.5; g.stroke(); } g.fillStyle = 'rgba(255,255,255,.4)'; ell(0, -14, 50, 6); g.fill(); g.restore(); g.restore(); }
const MKTEX = paint(mk(1600, 2600), (w, h) => { g.translate(260, 300);
  g.fillStyle = lg(0, -300, 0, 1200, ['#0c0e14', '#1a1a22', '#2a2420']); g.fillRect(-260, -300, 1600, 1500);
  // the stall behind: tarp roof, a wooden frame, hanging bananas, a hand-painted sign
  path([[-260, 120], [1340, 60], [1340, 220], [-260, 280]]); g.closePath(); fs(lg(0, 60, 0, 280, ['#2a5a8a', '#1a3a5a']), 5, INKC); for (let k = 0; k < 16; k++) curve([-260 + k * 100, 120 - k * 3.6], [-210 + k * 100, 180], [-160 + k * 100, 120 - (k + 1) * 3.6], 2, 'rgba(0,0,0,.4)');
  for (const x of [-100, 560, 1180]) { rr(x, 200, 30, 1000, 4); fs('#4a3020', 4, INKC); grain(x, 200, 30, 1000, 30, 'rgba(0,0,0,A)', 1, x); }
  rr(200, 280, 380, 90, 6); fs('#e8d8b0', 4, INKC); g.font = '600 64px Caveat'; g.fillStyle = '#a82a1a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText("Aling Rosa's", 390, 312); g.font = '600 40px Caveat'; g.fillStyle = '#1a3a6a'; g.fillText('isda · talangka · hipon', 390, 352);
  for (let b = 0; b < 2; b++) { const bx = 820 + b * 160; line([[bx, 220], [bx, 300]], 3, INKC); for (let k = 0; k < 9; k++) { g.save(); g.translate(bx + (k % 3 - 1) * 22, 320 + Math.floor(k / 3) * 46); g.rotate((k % 3 - 1) * .3); g.beginPath(); g.moveTo(0, -30); g.quadraticCurveTo(24, 0, 6, 34); g.quadraticCurveTo(-6, 0, 0, -30); g.closePath(); fs(k % 2 ? '#d8b830' : '#b89820', 2.5, INKC); g.restore(); } }
  // the table: planks, banana leaves, fish on crushed ice, a steel tray of shrimp
  rr(-240, 900, 1560, 40, 4); fs(lg(0, 900, 0, 940, ['#8a6440', '#4a3020']), 5, INKC); rr(-240, 940, 1560, 300, 0); g.fillStyle = '#2e2014'; g.fill(); grain(-240, 940, 1560, 300, 200, 'rgba(0,0,0,A)', 0, 101); for (let k = 0; k < 8; k++) line([[-240 + k * 200, 940], [-240 + k * 200, 1240]], 3, 'rgba(0,0,0,.5)');
  for (let k = 0; k < 5; k++) { g.save(); g.translate(-120 + k * 300, 880); g.rotate((k % 2 - .5) * .2); g.beginPath(); g.ellipse(0, 0, 200, 50, 0, 0, TAU); g.fillStyle = '#2e6a2a'; g.fill(); g.strokeStyle = INKC; g.lineWidth = 3; g.stroke(); line([[-190, 0], [190, 0]], 3, '#5a9a3a'); for (let j = 0; j < 12; j++) line([[-170 + j * 30, 0], [-160 + j * 30, -40]], 1.5, 'rgba(0,0,0,.35)'); g.restore(); }
  for (let i = 0; i < 140; i++) { const x = -200 + hash(i * 3.3) * 1100, y = 820 + hash(i * 5.1) * 70; g.save(); g.translate(x, y); g.rotate(hash(i) * 3); rr(-10, -7, 20, 14, 3); g.fillStyle = 'rgba(220,240,250,.85)'; g.fill(); g.strokeStyle = 'rgba(120,150,170,.8)'; g.lineWidth = 1.5; g.stroke(); g.restore(); }
  for (let i = 0; i < 7; i++) fishOnIce(-120 + i * 140, 830 + (i % 2) * 22, .8, (i % 2 - .5) * .3);
  rr(900, 800, 360, 90, 10); fs(lg(0, 800, 0, 890, ['#d8dde4', '#7a8088']), 4, INKC); for (let i = 0; i < 26; i++) { g.save(); g.translate(930 + (i % 9) * 36, 820 + Math.floor(i / 9) * 22); g.rotate(i); g.beginPath(); g.arc(0, 0, 14, .4, Math.PI * 1.6); g.strokeStyle = INKC; g.lineWidth = 9; g.stroke(); g.strokeStyle = '#e8907a'; g.lineWidth = 6; g.stroke(); g.restore(); }
  // a hanging spring scale
  line([[700, 220], [700, 420]], 3, INKC); circ(700, 470, 52, '#d8d8d0'); circ(700, 470, 52, INKC, 4); for (let k = 0; k < 12; k++) line([[700 + Math.cos(k / 12 * TAU) * 40, 470 + Math.sin(k / 12 * TAU) * 40], [700 + Math.cos(k / 12 * TAU) * 48, 470 + Math.sin(k / 12 * TAU) * 48]], 2, INKC); line([[700, 470], [726, 450]], 3, '#a82a1a'); line([[700, 522], [700, 600]], 3, INKC); path([[650, 600], [750, 600], [730, 640], [670, 640]]); g.closePath(); fs('#9aa0a8', 3, INKC);
  // wet concrete floor with puddles reflecting the bulb
  g.fillStyle = lg(0, 1240, 0, 2300, ['#3a3a3e', '#1e1e22']); g.fillRect(-260, 1240, 1600, 1100); grain(-260, 1240, 1600, 1000, 1200, 'rgba(0,0,0,A)', 0, 103); grain(-260, 1240, 1600, 1000, 300, 'rgba(255,255,255,A)', 0, 105);
  for (let i = 0; i < 9; i++) { ell(-100 + hash(i * 3.1) * 1300, 1400 + hash(i * 7.3) * 700, 120 + 140 * hash(i), 20 + 20 * hash(i * 2)); g.fillStyle = 'rgba(90,100,120,.35)'; g.fill(); }
  for (let i = 0; i < 30; i++) { const x = -240 + hash(i * 9.3) * 1560, y = 1300 + hash(i * 4.7) * 800; g.save(); g.translate(x, y); g.rotate(hash(i) * 3); rr(-8, -5, 16, 10, 3); g.fillStyle = 'rgba(220,240,250,.6)'; g.fill(); g.restore(); }
});
function bulb(x, y, t, k = 1) { line([[x, -300], [x, y - 40]], 3, INKC); rr(x - 16, y - 46, 32, 30, 4); fs('#3a3a3a', 3, INKC); circ(x, y, 30, `rgba(255,240,200,${.6 + .4 * k})`); circ(x, y, 30, INKC, 3); glow(x, y, 520, '255,210,140', .55 * k * flick(t)); }
// a blue palengke bucket, side view, with the inside rim visible
function bucketSide(x, yb, w, h, t, o = {}) { const rx = w / 2, ry = w * .14, yt = yb - h, rb = rx * .82;
  cshadow(x, yb + 10, rx * 1.2, ry * 1.2, .6);
  ell(x, yt, rx, ry); g.fillStyle = '#0c1a28'; g.fill();
  if (o.inside) o.inside(x, yt, rx, ry);
  g.beginPath(); g.moveTo(x - rx, yt); g.lineTo(x - rb, yb); g.ellipse(x, yb, rb, ry * .8, 0, Math.PI, 0, true); g.lineTo(x + rx, yt); g.ellipse(x, yt, rx, ry, 0, 0, Math.PI); g.closePath();
  g.fillStyle = lg(x - rx, 0, x + rx, 0, ['#1a3e6a', '#3a74b0', '#5a94d0', '#2a5a90', '#14304e']); g.fill(); g.strokeStyle = INKC; g.lineWidth = 5; g.stroke();
  g.save(); g.clip(); for (let k = 0; k < 4; k++) { const y = yt + 60 + k * (h - 80) / 4; g.beginPath(); g.ellipse(x, y, lerp(rx, rb, (y - yt) / h), ry * .9, 0, 0, Math.PI); g.strokeStyle = 'rgba(10,20,40,.35)'; g.lineWidth = 4; g.stroke(); }
  for (let i = 0; i < 40; i++) line([[x - rx + hash(i * 3.3) * 2 * rx, yt + hash(i * 5.1) * h], [x - rx + hash(i * 3.3) * 2 * rx + (hash(i) - .5) * 40, yt + hash(i * 5.1) * h + 8]], 1.5, 'rgba(200,220,240,.35)');
  for (let i = 0; i < 9; i++) { const p = (t * .2 + hash(i * 7)) % 1, dx = x - rx * .8 + hash(i * 2.2) * rx * 1.6; line([[dx, yt + 20 + p * h * .6], [dx, yt + 40 + p * h * .6]], 3, `rgba(220,235,255,${.6 * (1 - p)})`); }
  g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(x - rx * .55, yt, rx * .12, h); g.restore();
  g.lineWidth = 12; g.strokeStyle = '#3a74b0'; g.beginPath(); g.ellipse(x, yt, rx, ry, 0, 0, TAU); g.stroke(); g.lineWidth = 3; g.strokeStyle = INKC; g.beginPath(); g.ellipse(x, yt, rx + 6, ry + 5, 0, 0, TAU); g.stroke(); g.beginPath(); g.ellipse(x, yt, rx - 6, ry - 5, 0, 0, TAU); g.stroke();
  curve([x - rx - 4, yt + 30], [x, yt - ry * 4], [x + rx + 4, yt + 30], 6, INKC); curve([x - rx - 4, yt + 30], [x, yt - ry * 4], [x + rx + 4, yt + 30], 3, '#9aa0a8'); }
// ---------- inside the bucket: the wet wall, droplets, the rim and the light above ----------
const WALLT = paint(mk(1080, 3600), (w, h) => { g.fillStyle = lg(0, 0, 0, h, ['#3a6aa0', '#24507e', '#123050', '#0a1a2c']); g.fillRect(0, 0, w, h);
  grain(0, 0, w, h, 2200, 'rgba(0,0,0,A)', 1, 111); for (let i = 0; i < 160; i++) { const x = hash(i * 3.3) * w, y = hash(i * 5.7) * h; line([[x, y], [x + (hash(i) - .5) * 80, y + 4 + hash(i * 2) * 10]], 1.5 + hash(i), 'rgba(170,200,230,.4)'); }
  for (let i = 0; i < 70; i++) { const x = hash(i * 9.1) * w, y = hash(i * 4.4) * h, l = 80 + 260 * hash(i); g.fillStyle = lg(0, y, 0, y + l, ['rgba(200,225,255,.0)', 'rgba(200,225,255,.22)', 'rgba(200,225,255,0)']); g.fillRect(x, y, 6 + 8 * hash(i * 3), l); circ(x + 6, y + l, 6 + 4 * hash(i), 'rgba(220,240,255,.55)'); }
  for (let i = 0; i < 500; i++) { const x = hash(i * 1.7) * w, y = hash(i * 2.3) * h, r = 2 + 6 * hash(i * 3.9); circ(x, y, r, 'rgba(200,225,255,.35)'); circ(x - r * .3, y - r * .3, r * .3, 'rgba(255,255,255,.7)'); }
  for (let i = 0; i < 30; i++) { const x = hash(i * 6.6) * w, y = h * .6 + hash(i * 8.8) * h * .4; ell(x, y, 30 + 40 * hash(i), 10 + 10 * hash(i)); g.fillStyle = 'rgba(60,70,30,.35)'; g.fill(); } });
// the wall world: y = 0 is the rim; positive is down into the bucket
function wallView(t, o = {}) { g.drawImage(WALLT, 0, 0, 1080, 3600);
  // the rim and the outside: warm bulb light spilling over the lip
  g.fillStyle = lg(0, -900, 0, 0, ['#2a2018', '#6a4a2a', '#c89a5a']); g.fillRect(-400, -1200, 1900, 1200); glow(540, -260, 700, '255,210,140', .7 * (o.light === undefined ? 1 : o.light));
  rr(-400, -40, 1900, 70, 16); g.fillStyle = lg(0, -40, 0, 30, ['#6aa4e0', '#3a74b0', '#1a3e6a']); g.fill(); g.strokeStyle = INKC; g.lineWidth = 6; g.stroke(); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(-400, -30, 1900, 6);
  g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = lg(0, 0, 0, 900, [`rgba(255,200,130,${.35 * (o.light === undefined ? 1 : o.light)})`, 'rgba(255,200,130,0)']); g.fillRect(-400, 0, 1900, 900); g.restore(); }
function pile(t, y0, n, o = {}) { for (let i = 0; i < n; i++) { const x = -150 + hash(i * 3.1) * 1380, y = y0 + hash(i * 5.3) * 520, ph = t * (1.5 + hash(i)) * (o.calm ? .3 : 1) + i; crabSpr(x + Math.sin(ph) * 6, y, 160 + 60 * hash(i * 2), { ph, rot: (hash(i * 7.7) - .5) * 1.4 - (y < y0 + 100 ? .0 : 0) }); } }
// the hero climbs: walk gait while moving up; claws reach over each other
function hero(t, x, y, o = {}) { talangka(x, y, o.s || 330, { t, walk: o.walk === undefined ? t * 6 : o.walk, claw: o.claw === undefined ? .3 + .25 * Math.sin(t * 3) : o.claw, rot: o.rot || 0, reachL: o.reachL, reachR: o.reachR, bubbles: o.bubbles, eyesUp: o.eyesUp }); }
// a claw from below that grabs a leg: an arm segment, a palm, a finger that closes
function grabClaw(x, y, s, close, rot = 0, t = 0) { talangka(x + s * .42, y + s * .62, s * 1.15, { t, walk: t * 8, claw: .9 - close * .9, reachL: 1, reachR: .3, rot: rot + .25, eyesUp: 1 }); if (close > .6) { g.save(); g.lineCap = 'round'; for (let i = 0; i < 5; i++) { const a = -2.6 + i * .3; line([[x + Math.cos(a) * 50, y + Math.sin(a) * 50], [x + Math.cos(a) * 90, y + Math.sin(a) * 90]], 5, `rgba(255,240,210,${close - .4})`); } g.restore(); } }

// ---------- shots ----------
S.hook = (t, u) => { const h2 = T('h2'), ky = wx('h2', 'kaya'), push = sm(u, 0, 6); cam(lerp(540, 560, push), lerp(1100, 1180, push), lerp(1.0, 1.35, push), 0, 0, t);
  g.drawImage(MKTEX, -260, -300); bulb(540, 520, t);
  bucketSide(560, 1560, 560, 520, t, { inside: (x, yt, rx, ry) => { g.save(); g.beginPath(); g.ellipse(x, yt, rx - 8, ry - 6, 0, 0, TAU); g.clip(); for (let i = 0; i < 9; i++) crabSpr(x - rx + 60 + i * 60, yt + 20 + (i % 2) * 18, 120, { ph: t * 3 + i, rot: (hash(i) - .5) * 2 }); g.restore(); } });
  // claws and legs poking over the rim; one climbs out on "kaya"
  for (let i = 0; i < 4; i++) { const cx_ = 360 + i * 130, k = .5 + .5 * Math.sin(t * 3 + i * 2); g.save(); g.translate(cx_, 1040 - 10 * k); g.rotate(-.3 + i * .2); claw([0, 0], i % 2 ? 1 : -1, 120, k, .6, {}); g.restore(); }
  const out = sm(t, ky - .4, ky + .8); if (t > ky - .5) hero(t, lerp(700, 760, out), lerp(1080, 980, out), { s: 190, rot: lerp(-.3, .4, out) });
  L(540, 520, 1200, '255,210,140', 1, .25); lightPass('#4a4048'); };
S.inside = (t, u) => { const md = wx('i1', 'madilim'), ms = wx('i1', 'masikip'), dk = sm(t, md - .2, md + .4); cam(540, lerp(1100, 1200, sm(u, 0, 5)), lerp(1.0, 1.1, sm(u, 0, 5)), 0, 0, t);
  // POV from the floor of the bucket: a ring of light far above, walls closing in
  g.fillStyle = '#060a10'; g.fillRect(-400, -400, 1900, 2800); g.save(); g.translate(540, 520); for (let r = 9; r >= 0; r--) { const R = 140 + r * 110; ell(0, r * 30, R, R * .45); g.fillStyle = mixC('#3a6aa0', '#06101c', r / 9); g.fill(); g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = 3; g.stroke(); } ell(0, 0, 140, 63); g.fillStyle = `rgba(255,214,150,${1 - dk * .5})`; g.fill(); glow(0, 0, 300, '255,210,140', .8 - dk * .4); g.restore();
  for (let i = 0; i < 26; i++) { const p = (t * .4 + hash(i * 3.3)) % 1; circ(540 + (hash(i * 7) - .5) * 600, 600 + p * 900, 3 + 3 * hash(i), `rgba(200,225,255,${.6 * (1 - p)})`); }
  pile(t, 1150 - sm(t, ms - .2, ms + .4) * 120, 26);
  L(540, 520, 900, '255,210,140', 1 - dk * .5, .1); lightPass(mixC('#384660', '#141c2c', dk));
  reset(); if (t > md - .1) chip('MADILIM', 300, 1260, t, md, '#9ab8e0', C.cyan); if (t > ms - .1) chip('MASIKIP', 780, 1260, t, ms, RED, C.red); };
// climb: the hero goes up the wall; the camera rides with it toward the rim and the light
const CLIMB = (t) => { const a = T('c1') + .3, b = wx('c1', 'labi') + .3; return sm(t, a, b); };
S.climb = (t, u) => { const k = CLIMB(t), hy = lerp(1500, 190, k), sp = wx('c1', 'sipit'), lw = wx('c2', 'liwanag'), lk = sm(t, lw - .3, lw + .6);
  cam(540, lerp(hy - 120, -60, lk), lerp(1.15, 1.25, lk), 0, 0, t); wallView(t, { light: .6 + .6 * lk }); pile(t, 1750, 14);
  hero(t, 540, hy, { walk: k < 1 ? t * 6 : 0, reachL: t > sp ? .5 + .5 * Math.sin(t * 6) : 0, reachR: t > sp ? .5 + .5 * Math.cos(t * 6) : 0, eyesUp: 1 });
  L(540, -200, 1300, '255,210,140', .8 + .4 * lk, .15 * lk); L(540, hy, 500, '255,230,190', .5, 0); lightPass('#28344a');
  reset(); if (t > sp - .1 && t < lw - .3) chip('SIPIT SA GILID', CX, 360, t, sp); };
// pull: a claw closes on the hind leg; the hero strains; three tags, the last one red
S.pull = (t, u) => { const hm = wx('p1', 'humila'), ks = wx('p2', 'kapwa'), close = sm(t, hm - .25, hm + .05), tug = close * (8 + 6 * Math.sin(t * 9)), hy = 190 + tug;
  cam(540, lerp(160, 360, sm(t, hm - .4, hm + .4)), lerp(1.25, 1.55, sm(t, hm - .4, hm + .4)), 0, close > .5 ? 4 : 0, t); wallView(t, { light: 1 }); pile(t, 1750, 14);
  hero(t, 540, hy, { walk: t * 12, claw: .9, reachL: .8 + .2 * Math.sin(t * 14), reachR: .8 + .2 * Math.cos(t * 14), eyesUp: 1 });
  grabClaw(400, lerp(760, 400, sm(t, hm - .9, hm - .2)), 240, close, -.05, t);
  L(540, -200, 1300, '255,210,140', 1, .15); lightPass('#28344a');
  reset(); chip('HINDI ANG TINDERO ✕', CX, 330, t, wx('p2', 'tindero'), '#c8c8c8', '200,200,200'); chip('HINDI ANG MAMIMILI ✕', CX, 450, t, wx('p2', 'mamimili'), '#c8c8c8', '200,200,200'); if (t > ks - .1) chip('KAPWA NIYA TALANGKA', CX, 570, t, ks, RED, C.red); };
// fall: torn off the wall, tumbling down, slow at first, landing in the pile with a splash
S.fall = (t, u) => { const bg = wx('f1', 'bumagsak'), d = Math.max(0, t - bg + .2), y = 200 + Math.min(1550, d * d * 1300), land = d * d * 1300 > 1550, rot = Math.min(d, 1.1) * 7;
  cam(540, lerp(300, 1500, sm(d, 0, 1.2)), lerp(1.3, 1.0, sm(d, 0, 1.2)), 0, land && d < 1.6 ? 8 : 0, t); wallView(t, { light: 1 - sm(d, 0, 1.2) * .3 }); L(540, y, 600, '255,230,190', .9, 0); pile(t, 1750, 16);
  hero(t, 540 + Math.sin(d * 3) * 40, y, { walk: t * 18, claw: .9, rot: land ? 3.2 : rot, s: 300 });
  if (land) { const q = Math.min(1, (d - Math.sqrt(1550 / 1300)) * 2); for (let i = 0; i < 14; i++) { const a = -Math.PI / 2 + (hash(i) - .5) * 2.4, v = 300 + 300 * hash(i * 3); circ(540 + Math.cos(a) * v * q, 1750 + Math.sin(a) * v * q + 900 * q * q, 7 * (1 - q) + 2, `rgba(210,230,255,${1 - q})`); } }
  L(540, -200, 1300, '255,210,140', .8, .1); lightPass(mixC('#28344a', '#1c2638', sm(d, 0, 1.2)));
  reset(); if (t > wx('f1', 'ilalim') - .1) chip('SA ILALIM NG LAHAT', CX, 330, t, wx('f1', 'ilalim'), RED, C.red); };
// again: the same climb and fall, faster each time, three times
S.again = (t, u) => { const per = Math.max(.9, (E('r1') - T('r1') + .4) / 3), c = Math.floor(u / per), p = (u % per) / per, up = sm(p, 0, .62), dn = sm(p, .7, 1), hy = lerp(1500, 250 + c * 160, up) + dn * (1300 - c * 160);
  cam(540, lerp(900, hy, .6), 1.0, 0, dn > 0 && dn < .5 ? 5 : 0, t); wallView(t, { light: .8 - c * .15 }); pile(t, 1750, 16);
  hero(t, 540 + (c - 1) * 120, hy, { walk: t * 10, rot: dn > 0 ? dn * 6 : 0, eyesUp: 1 }); if (p > .45 && p < .75) grabClaw(420 + (c - 1) * 120, hy + 230, 220, sm(p, .55, .68), 0, t);
  L(540, -200, 1300, '255,210,140', .8 - c * .15, .1); lightPass('#202a3e');
  reset(); ['UMAKYAT', 'HINILA', 'PAULIT-ULIT'].forEach((s_, i) => { const w = wx('r1', ['umakyat', 'hinila', 'paulitulit'][i]); if (t > w - .1) chip(s_, 210 + i * 330, 330, t, w, i === 2 ? RED : YEL, i === 2 ? C.red : C.amb); }); };
// stop: on the bottom, the light far above, he no longer moves
S.stop = (t, u) => { const tg = wx('s1', 'tumigil'), k = sm(t, tg - .3, tg + 1); cam(540, lerp(1700, 1760, k), lerp(1.2, 1.45, k), 0, 0, t); wallView(t, { light: .5 - .3 * k }); pile(t, 1680, 22, { calm: 1 });
  hero(t, 540, 1830, { walk: lerp(t * 4, 0, k), claw: lerp(.4, .05, k), eyesUp: lerp(.6, -.3, k), s: 300, rot: .1 });
  L(540, -200, 1300, '255,210,140', .4 - .3 * k, 0); L(540, 1800, 500, '150,180,220', .3, 0); lightPass(mixC('#202a3e', '#0c1220', k)); };
// lid: from above, the bucket mouth; a ghost lid becomes the crabs' own claws
S.lid = (t, u) => { const tk = wx('l1', 'takip'), sl = wx('l1', 'sila'), k = sm(t, sl - .2, sl + 1); cam(540, 900, lerp(1.0, 1.1, sm(u, 0, 5)), 0, 0, t);
  g.drawImage(MKTEX, -260, -300); g.fillStyle = 'rgba(10,12,20,.55)'; g.fillRect(-400, -400, 1900, 2800);
  circ(540, 980, 470, '#0a1624'); circ(540, 980, 470, rg(540, 980, 100, 470, ['#06101c', '#1a3e6a'])); circ(540, 980, 470, '#3a74b0', 26); circ(540, 980, 483, INKC, 4); circ(540, 980, 457, INKC, 4);
  g.save(); g.beginPath(); g.arc(540, 980, 456, 0, TAU); g.clip(); for (let i = 0; i < 30; i++) { const a = hash(i * 3.3) * TAU, r = 80 + 340 * Math.sqrt(hash(i * 5.1)); crabSpr(540 + Math.cos(a) * r, 980 + Math.sin(a) * r, 150 + 40 * hash(i), { ph: t * 2 + i, rot: Math.atan2(Math.sin(a), Math.cos(a)) + Math.PI / 2 + (hash(i) - .5) }); }
  for (let i = 0; i < 14; i++) { const a = i / 14 * TAU + t * .05, r0 = 300, r1 = lerp(300, 120, k); g.save(); g.translate(540 + Math.cos(a) * r1, 980 + Math.sin(a) * r1); g.rotate(a + Math.PI / 2 + Math.PI); claw([0, 0], i % 2 ? 1 : -1, 150, .5 + .4 * Math.sin(t * 4 + i), .4, {}); g.restore(); } g.restore();
  if (t > tk - .3 && k < .5) { g.save(); g.globalAlpha = .6 * (1 - k * 2); g.setLineDash([24, 18]); circ(540, 980, 500, '#fff', 6); g.restore(); }
  L(540, 400, 1200, '255,210,140', .7, .1); lightPass('#30364a');
  reset(); if (t > tk - .1 && t < sl - .1) chip('WALANG TAKIP', CX, 330, t, tk); if (t > sl - .1) stamp('SILA ANG TAKIP', CX, 330, seg(t, sl - .1, sl + .15), -.05, '#ff2a3a', 100); };
// people: a dark stair; someone climbs; hands from below take the ankle; the words they said
const CP = { hip: [0, 0], kn: [.14, -.16], ft: [.26, .02], kn2: [-.06, .22], ft2: [-.1, .46], sh: [.06, -.3], nk: [.08, -.345], hd: [.1, -.42], el: [.2, -.42], ha: [.3, -.56], el2: [-.06, -.18], ha2: [-.02, -.02], tilt: -.25 };
function stairs(t) { g.fillStyle = lg(0, -300, 0, 2200, ['#141826', '#0a0c14']); g.fillRect(-400, -400, 1900, 2800); g.save(); g.globalCompositeOperation = 'screen'; glow(1000, -100, 900, '255,214,150', .6); g.restore();
  for (let k = 0; k < 14; k++) { const x = -200 + k * 110, y = 1900 - k * 150; rr(x, y, 900, 150, 0); g.fillStyle = mixC('#3a3e4e', '#1a1c26', k / 14); g.fill(); line([[x, y], [x + 900, y]], 5, mixC('#8a8ea0', '#3a3e4e', 1 - k / 14)); line([[x, y], [x, y + 150]], 4, INKC); } }
function handUp(x, y, u, rot, curl) { g.save(); g.translate(x, y); g.rotate(Math.PI + rot); handDown(0, 0, u, { curl, sleeve: true }); g.restore(); }
S.people = (t, u) => { const yb = wx('t2', 'yabang'), tw = wx('t2', 'tumawa'), mg = wx('t3', 'mangarap'), grab = sm(t, T('t2') - .3, T('t2') + .4), climb = sm(u, 0, 2);
  cam(lerp(560, 600, sm(u, 0, 8)), lerp(1050, 1150, sm(u, 0, 8)), lerp(1.0, 1.12, sm(u, 0, 8)), 0, 0, t); stairs(t);
  const px = lerp(380, 560, climb * (1 - grab * .3)), py = lerp(1420, 1240, climb * (1 - grab * .3)); figure(px, py, 820, CP, { lx: 1, ly: -1, rim: 'rgba(255,214,150,.9)', body: '#2a3448', leg: '#1e2232', skin: '#7a5440' });
  const ax = px + .26 * 820, ay = py + .02 * 820; for (let i = 0; i < 3; i++) handUp(ax - 90 + i * 70 - (1 - grab) * 260, ay + 80 + (1 - grab) * 500 + i * 30, 170, -.2 + i * .15, grab * .7);
  L(1000, -100, 1500, '255,214,150', 1, .1); lightPass('#2a2e40');
  reset(); if (t > yb - .1) chip('"ANG YABANG MO NAMAN"', 330, 360, t, yb, '#e8e8e8', '230,230,230'); if (t > tw - .1) chip('"HAHAHA, NEGOSYO?"', 740, 500, t, tw, '#e8e8e8', '230,230,230'); if (t > mg - .3) chip('"SINO KA PARA MANGARAP?"', CX, 640, t, mg - .3, RED, C.red); };
// kapwa: closer on the hands: ordinary sleeves, a watch, a ring; these are people you know
S.kapwa = (t, u) => { const kp = wx('t4', 'kapwa'); cam(lerp(560, 600, sm(u, 0, 4)), lerp(1300, 1260, sm(u, 0, 4)), lerp(1.7, 2.0, sm(u, 0, 4)), 0, 0, t); stairs(t);
  figure(550, 1260, 820, CP, { lx: 1, ly: -1, rim: 'rgba(255,214,150,.9)', body: '#2a3448', leg: '#1e2232', skin: '#7a5440' });
  for (let i = 0; i < 3; i++) handUp(680 - 90 + i * 70, 1360 + i * 30, 170, -.2 + i * .15, .7 + .05 * Math.sin(t * 5 + i));
  L(1000, -100, 1500, '255,214,150', 1, .1); L(700, 1300, 400, '255,214,150', .6, 0); lightPass('#2a2e40');
  reset(); chip('HINDI SILA ANG TINDERO', CX, 330, t, wx('t4', 'tindero')); if (t > kp - .1) stamp('KAPWA MO', CX, 470, seg(t, kp - .1, kp + .15), -.05, '#ff2a3a', 110); };
// you: point of view: your own sleeve, your own hand around someone's ankle
S.you = (t, u) => { const pd = wx('t5', 'pinakamadilim'), ik = wx('t5', 'ikaw'), hu = wx('t5', 'humihila'), rv = sm(t, ik - .3, ik + .5); cam(lerp(540, 520, rv), lerp(1000, 1220, rv), lerp(1.0, 1.45, rv), 0, 0, t); stairs(t);
  figure(600, 900, 900, CP, { lx: 1, ly: -1, rim: 'rgba(255,214,150,.9)', body: '#3a2a3a', leg: '#241a24', skin: '#8a5a44' });
  g.save(); g.translate(560, 1330); g.rotate(-1.2); fist(0, 0, 230, 0, {}); g.restore();
  L(1000, -100, 1500, '255,214,150', 1, .1); L(780, 1300, 600, '255,214,150', .7 * rv, 0); lightPass(mixC('#2a2e40', '#3a2028', rv));
  reset(); if (t > pd - .1 && t < ik - .1) chip('ANG PINAKAMADILIM...', CX, 330, t, pd, '#c8c8c8', '200,200,200'); if (t > ik - .1) stamp('IKAW ANG HUMIHILA', CX, 330, seg(t, ik - .1, ik + .15), -.05, '#ff2a3a', 92); };
// out: one of them over the lip; beyond the palengke, dawn on the sea
function dawnSea(t) { g.fillStyle = lg(0, -300, 0, 1100, ['#2a2a50', '#c86a5a', '#f8c080']); g.fillRect(-400, -400, 1900, 1500); glow(540, 980, 600, '255,220,160', .8); circ(540, 1010, 110, '#fff2d0');
  g.fillStyle = lg(0, 1000, 0, 1900, ['#e8a070', '#4a4a6a', '#1a1e30']); g.fillRect(-400, 1000, 1900, 1000); for (let i = 0; i < 40; i++) { const y = 1010 + i * i * .6 + 6, w = 40 + 260 * hash(i); line([[540 - w / 2 + Math.sin(t + i) * 20, y], [540 + w / 2 + Math.sin(t + i) * 20, y]], 3 + i * .1, `rgba(255,220,170,${.7 * (1 - i / 40)})`); }
  for (let k = 0; k < 4; k++) { g.save(); g.translate(120 + k * 260, 1000); path([[-40, 0], [40, 0], [30, 14], [-30, 14]]); g.closePath(); g.fillStyle = '#1a1420'; g.fill(); line([[0, 0], [0, -70]], 3, '#1a1420'); path([[0, -70], [36, -10], [0, -10]]); g.closePath(); g.fillStyle = 'rgba(26,20,32,.9)'; g.fill(); g.restore(); } }
S.out = (t, u) => { const pg = wx('q1', 'pagakyat'), k = sm(t, T('q1'), pg); cam(540, lerp(1500, 1300, k), lerp(1.2, 1.0, k), 0, 0, t); dawnSea(t);
  rr(-400, 1560, 1900, 60, 20); g.fillStyle = lg(0, 1560, 0, 1620, ['#6aa4e0', '#3a74b0', '#1a3e6a']); g.fill(); g.strokeStyle = INKC; g.lineWidth = 6; g.stroke(); g.fillStyle = '#0c1a28'; g.fillRect(-400, 1620, 1900, 600);
  hero(t, 540, lerp(1720, 1480, k), { walk: k < 1 ? t * 6 : 0, eyesUp: 1, claw: .3, s: 360 });
  L(540, 1000, 1500, '255,220,160', 1, .2); lightPass('#7a5a6a'); };
S.cta = (t, u) => { cam(540, 1300, 1.0, 0, 0, t); dawnSea(t); rr(-400, 1560, 1900, 60, 20); g.fillStyle = lg(0, 1560, 0, 1620, ['#6aa4e0', '#3a74b0', '#1a3e6a']); g.fill(); g.strokeStyle = INKC; g.lineWidth = 6; g.stroke(); g.fillStyle = '#0c1a28'; g.fillRect(-400, 1620, 1900, 600);
  hero(t, 540, 1480, { walk: 0, eyesUp: 1, claw: .3 + .15 * Math.sin(t * 2), s: 360 }); L(540, 1000, 1500, '255,220,160', 1, .2); lightPass('#7a5a6a');
  bigCard(t, T('q2') + .1, TX.q1, TX.q2, YEL, 'rgba(255,170,80,1)'); reset(); const sd = wx('q2', 'isend'); if (t > sd) tag('I-SEND MO SA UMAAKYAT PA ❤', CX, 640, RED, C.red, back(seg(t, sd, sd + .3), 2)); };
