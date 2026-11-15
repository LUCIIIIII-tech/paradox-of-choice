
// ---------- held in a towel: the cloth, the rat, the fingers around it ----------
function towelHold(t, o = {}) { const dry = o.dry || 0, hold = o.hold || 0, v = o.v || 0, ink = '#1a140e', cl = ['#f4f0e4', '#d4cdb9', '#9c9480'];
  sleeve(470, 2400, 470, 1500, 400); seg3([470, 1560], [470, 1380], 300, 330, { ol: 4 });
  const folds = (pts) => { g.strokeStyle = 'rgba(70,60,44,.55)'; g.lineWidth = 3.5; g.lineCap = 'round'; for (const [a, b, c] of pts) { g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo(b[0], b[1], c[0], c[1]); g.stroke(); } };
  const Bk = () => { g.beginPath(); g.moveTo(110, 950); g.bezierCurveTo(280, 850, 780, 840, 980, 930); g.bezierCurveTo(1030, 1110, 830, 1350, 540, 1370); g.bezierCurveTo(250, 1360, 60, 1130, 110, 950); g.closePath(); };
  Bk(); g.fillStyle = lg(0, 850, 0, 1370, [cl[1], cl[2]]); g.fill(); g.strokeStyle = ink; g.lineWidth = 4.5; g.lineJoin = 'round'; g.stroke();
  rat(500, 955 + Math.sin(t * 6) * 1.5, 480, { t, wet: 1 - dry * .75, fore: 1.25, hind: 1.0, tailDroop: 1.2, rot: -.04, eye: .8 + .2 * hold, tailSway: .25 });
  const Fr = () => { g.beginPath(); g.moveTo(108, 965); g.bezierCurveTo(300, 1090, 720, 1100, 982, 950); g.bezierCurveTo(1030, 1110, 830, 1350, 540, 1370); g.bezierCurveTo(250, 1360, 60, 1130, 108, 965); g.closePath(); };
  Fr(); g.fillStyle = lg(0, 960, 0, 1370, [cl[0], cl[1], cl[2]]); g.fill(); g.strokeStyle = ink; g.lineWidth = 4.5; g.stroke();
  g.save(); Fr(); g.clip(); folds([[[230, 1040], [300, 1180], [420, 1330]], [[420, 1085], [450, 1210], [520, 1350]], [[640, 1088], [640, 1220], [600, 1350]], [[820, 1040], [790, 1180], [700, 1320]], [[150, 1010], [170, 1120], [260, 1250]], [[940, 990], [920, 1110], [830, 1250]]]); hatch(100, 1200, 1000, 1380, 10, .35, 'rgba(70,60,44,.32)', 2); g.restore();
  g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 5; g.beginPath(); g.moveTo(130, 975); g.bezierCurveTo(310, 1095, 710, 1105, 960, 962); g.stroke();
  for (let i = 3; i >= 0; i--) finger([610 + i * 88, 1395 - i * 12], -Math.PI / 2 - .12 + i * .07, [150 - i * 8, 110, 84], [0, -.18, -.22], 96 - i * 4, { lx: -1, knuckle: 1 });
  // the corner of the towel rubs along the back, then is lifted away
  const tw = 1 - sm(hold, 0, .5), wipe = Math.sin(v * 7.5) * 80 * (1 - hold); if (tw > 0) { g.save(); g.globalAlpha = tw; g.translate(410 + wipe, 850 - (1 - tw) * 300); g.beginPath(); g.moveTo(-230, 60); g.bezierCurveTo(-200, -70, 150, -110, 250, -10); g.bezierCurveTo(290, 60, 230, 120, 180, 90); g.bezierCurveTo(60, 130, -120, 140, -230, 60); g.closePath(); g.fillStyle = lg(0, -90, 0, 130, cl); g.fill(); g.strokeStyle = ink; g.lineWidth = 4.5; g.stroke(); folds([[[-150, -20], [-110, 40], [-140, 100]], [[-20, -60], [0, 20], [-30, 110]], [[120, -50], [130, 20], [90, 100]]]); g.restore(); }
  const th = hold * Math.sin(t * 3.2) * .1; finger([150, 1230], -1.02 + hold * .16 + th, [170, 140], [0, .5 + hold * .2 + th], 118, { nail: 1, lx: -1 }); }

// ---------- a person, drawn dark against the light ----------
const POSE = {
  sit: { hip: [0, 0], kn: [.25, -.01], ft: [.27, .27], kn2: [.22, .0], ft2: [.2, .27], sh: [.13, -.265], nk: [.165, -.3], hd: [.235, -.345], el: [.25, -.11], ha: [.34, -.03], el2: [.21, -.1], ha2: [.33, -.02], tilt: .75 },
  look: { hip: [0, 0], kn: [.25, -.01], ft: [.27, .27], kn2: [.22, .0], ft2: [.2, .27], sh: [.07, -.29], nk: [.085, -.335], hd: [.1, -.41], el: [.2, -.14], ha: [.3, -.05], el2: [.16, -.13], ha2: [.27, -.04], tilt: -.35 },
  rise: { hip: [0, 0], kn: [.06, .23], ft: [-.02, .45], kn2: [-.03, .24], ft2: [-.12, .44], sh: [.03, -.3], nk: [.045, -.345], hd: [.07, -.425], el: [.1, -.5], ha: [.15, -.69], el2: [-.07, -.17], ha2: [-.13, -.02], tilt: -.6 } };
function poseMix(a, b, k) { const o = {}; for (const key in a) o[key] = Array.isArray(a[key]) ? [lerp(a[key][0], b[key][0], k), lerp(a[key][1], b[key][1], k)] : lerp(a[key], b[key], k); return o; }
function figure(x, y, h, P, o = {}) { const rim = o.rim || 'rgba(170,200,255,.75)', lx = o.lx === undefined ? 1 : o.lx, ly = o.ly === undefined ? -.4 : o.ly, sc = (p) => [p[0] * h, p[1] * h], body = o.body || '#1b2130', leg_ = o.leg || '#141824', skin = o.skin || '#3a2c26';
  const limb_ = (pts, w, col, far) => { line(pts, w + 7, '#06060a'); line(pts, w, far ? '#0e1018' : col); if (!far) { g.save(); g.globalAlpha = .6; g.translate(lx * w * .44, ly * w * .44); line(pts, Math.max(2.5, w * .06), rim); g.restore(); g.save(); g.globalAlpha = .28; g.translate(-lx * w * .2, -ly * w * .2 + w * .1); line(pts, w * .3, '#05060a'); g.restore(); } };
  g.save(); g.translate(x, y); g.lineCap = 'round';
  limb_([sc(P.hip), sc(P.kn2), sc(P.ft2)], h * .075, leg_, 1); limb_([sc(P.sh), sc(P.el2), sc(P.ha2)], h * .05, body, 1);
  limb_([sc(P.hip), sc(P.sh)], h * .165, body); g.save(); const a = sc(P.hip), b = sc(P.sh); g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = 3; for (let k = 0; k < 5; k++) { const f = .2 + k * .16; g.beginPath(); g.moveTo(lerp(a[0], b[0], f) - h * .06, lerp(a[1], b[1], f) + h * .02); g.quadraticCurveTo(lerp(a[0], b[0], f), lerp(a[1], b[1], f) + h * .035, lerp(a[0], b[0], f) + h * .06, lerp(a[1], b[1], f)); g.stroke(); } g.restore();
  limb_([sc(P.hip), sc(P.kn), sc(P.ft)], h * .08, leg_); const f = sc(P.ft); g.save(); g.translate(f[0], f[1]); ell(h * .03, h * .012, h * .06, h * .024); fs('#2a2018', 3, '#06060a'); g.restore();
  limb_([sc(P.sh), sc(P.nk)], h * .06, skin);
  const hd = sc(P.hd), r = h * .07; g.save(); g.translate(hd[0], hd[1]); g.rotate(P.tilt);
  g.beginPath(); g.moveTo(-r * .9, 0); g.bezierCurveTo(-r * .95, -r * 1.1, r * .7, -r * 1.2, r * .85, -r * .25); g.lineTo(r * 1.12, r * .12); g.lineTo(r * .9, r * .2); g.lineTo(r * .92, r * .5); g.quadraticCurveTo(r * .8, r * .95, r * .2, r * .95); g.quadraticCurveTo(-r * .7, r * .85, -r * .9, 0); g.closePath(); g.fillStyle = skin; g.fill(); g.strokeStyle = '#06060a'; g.lineWidth = 4; g.stroke();
  g.beginPath(); g.moveTo(-r * .94, r * .1); g.bezierCurveTo(-r * 1.05, -r * 1.25, r * .8, -r * 1.35, r * .9, -r * .35); g.quadraticCurveTo(r * .3, -r * .6, r * .05, -r * .25); g.quadraticCurveTo(-r * .1, r * .3, -r * .5, r * .5); g.closePath(); g.fillStyle = '#0a0a10'; g.fill(); g.strokeStyle = 'rgba(60,70,100,.5)'; g.lineWidth = 2; for (let k = 0; k < 9; k++) { g.beginPath(); g.moveTo(-r * .8 + k * r * .19, -r * .95 + Math.abs(k - 4) * r * .06); g.quadraticCurveTo(-r * .85 + k * r * .19, -r * .5, -r * .7 + k * r * .15, -r * .1); g.stroke(); }
  ell(-r * .12, r * .08, r * .14, r * .2); fs('#2e221e', 2.5, '#06060a'); g.strokeStyle = rim; g.lineWidth = 3.5; g.beginPath(); g.moveTo(r * .86, -r * .25); g.lineTo(r * 1.12, r * .12); g.lineTo(r * .9, r * .2); g.lineTo(r * .92, r * .5); g.stroke(); g.restore();
  limb_([sc(P.sh), sc(P.el), sc(P.ha)], h * .055, body); const ha = sc(P.ha); circ(ha[0], ha[1], h * .028, skin); circ(ha[0], ha[1], h * .028, '#06060a', 3);
  g.restore(); }
// ---------- a bedroom at 3 a.m., rain on the glass ----------
const ROOMTEX = paint(mk(1600, 2600), (w, h) => { g.translate(260, 300);
  g.fillStyle = lg(0, -300, 0, 1500, ['#2a3044', '#1c2030']); g.fillRect(-260, -300, 1600, 1900); grain(-260, -300, 1600, 1900, 900, 'rgba(0,0,0,A)', 1, 21); for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(255,255,255,.018)'; g.fillRect(-260 + i * 120, -300, 50, 1900); }
  rr(-260, 1400, 1600, 34, 0); fs('#141620', 0); g.fillStyle = lg(0, 1434, 0, 2300, ['#2a2420', '#120e0c']); g.fillRect(-260, 1434, 1600, 900); for (let i = 0; i < 12; i++) line([[-260, 1470 + i * i * 6 + i * 30], [1340, 1470 + i * i * 6 + i * 30]], 3, 'rgba(0,0,0,.45)'); grain(-260, 1434, 1600, 900, 500, 'rgba(0,0,0,A)', 0, 23);
  // a frame on the wall, a shelf with a few things
  rr(40, 420, 190, 240, 3); fs('#0e1018', 6, '#05060a'); rr(60, 440, 150, 200, 2); fs('#39405a', 0); circ(110, 520, 26, '#20263a'); circ(160, 530, 22, '#20263a'); rr(84, 546, 52, 70, 12); fs('#20263a'); rr(140, 552, 44, 64, 12); fs('#20263a');
  // the bed: headboard, mattress, a blanket thrown back
  rr(-250, 880, 60, 560, 8); fs('#231a14', 5, '#05060a'); rr(-200, 1160, 720, 180, 20); fs(lg(0, 1160, 0, 1340, ['#3c4258', '#22263a']), 5, '#05060a'); rr(-200, 1320, 720, 110, 6); fs('#1a1410', 5, '#05060a');
  g.beginPath(); g.moveTo(-190, 1130); g.bezierCurveTo(-120, 1060, 40, 1070, 90, 1140); g.bezierCurveTo(60, 1190, -160, 1190, -190, 1130); g.closePath(); fs(lg(0, 1070, 0, 1190, ['#59607a', '#33384e']), 5, '#05060a');
  g.beginPath(); g.moveTo(-60, 1170); g.bezierCurveTo(60, 1120, 180, 1200, 260, 1160); g.bezierCurveTo(330, 1230, 300, 1330, 330, 1400); g.bezierCurveTo(200, 1420, 20, 1390, -80, 1330); g.closePath(); fs(lg(0, 1150, 0, 1400, ['#4a3a4a', '#2a2030']), 5, '#05060a');
  g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 4; g.lineCap = 'round'; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(-30 + k * 55, 1180 + (k % 2) * 16); g.quadraticCurveTo(10 + k * 55, 1270, -10 + k * 58, 1370); g.stroke(); }
  // nightstand, a glass, a phone face down
  rr(960, 1130, 280, 300, 6); fs(lg(0, 1130, 0, 1430, ['#2c221a', '#18120e']), 5, '#05060a'); rr(985, 1180, 230, 100, 4); fs('#211914', 4, '#05060a'); circ(1100, 1230, 12, '#8a7040'); rr(1150, 1040, 60, 90, 6); g.fillStyle = 'rgba(150,180,200,.25)'; g.fill(); g.strokeStyle = '#0a0c12'; g.lineWidth = 4; g.stroke(); rr(1000, 1112, 110, 18, 6); fs('#0c0e14', 3, '#05060a');
});
function room(t) { g.drawImage(ROOMTEX, -260, -300);
  // the window: city lights smeared by rain, a curtain breathing
  const wx_ = 560, wy_ = 300, ww = 380, wh = 620; g.save(); rr(wx_, wy_, ww, wh, 4); g.clip(); g.fillStyle = lg(0, wy_, 0, wy_ + wh, ['#141c34', '#2a3a5a', '#3a3040']); g.fillRect(wx_, wy_, ww, wh);
  for (let i = 0; i < 9; i++) { const bx = wx_ + i * 46 - 10, bh = 180 + 260 * hash(i * 3.7); g.fillStyle = '#0c1020'; g.fillRect(bx, wy_ + wh - bh, 40, bh); for (let k = 0; k < bh / 26; k++) for (let c = 0; c < 2; c++) if (hash(i * 31 + k * 7 + c) > .55) { g.fillStyle = `rgba(255,${200 + 40 * hash(k + i)},140,${.5 + .4 * Math.sin(t * .7 + i + k) ** 2})`; g.fillRect(bx + 7 + c * 16, wy_ + wh - bh + 10 + k * 26, 9, 12); } }
  g.globalCompositeOperation = 'screen'; for (let i = 0; i < 12; i++) circ(wx_ + hash(i * 5.1) * ww, wy_ + wh * (.45 + .5 * hash(i * 3.3)), 16 + 22 * hash(i), `rgba(${[255, 120, 255][i % 3]},${[190, 200, 110][i % 3]},${[120, 255, 140][i % 3]},.16)`); g.globalCompositeOperation = 'source-over';
  g.lineCap = 'round'; for (let i = 0; i < 46; i++) { const p = (hash(i * 3.3) + t * (.12 + .25 * hash(i))) % 1, x = wx_ + hash(i * 7.7) * ww + Math.sin(p * 9 + i) * 5, y = wy_ + p * wh; g.strokeStyle = `rgba(210,225,255,${.5 * (1 - p * .4)})`; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x, y - 30 - 50 * hash(i)); g.lineTo(x, y); g.stroke(); circ(x, y, 4, 'rgba(220,235,255,.75)'); }
  g.restore(); g.strokeStyle = '#05060a'; g.lineWidth = 16; g.strokeRect(wx_, wy_, ww, wh); g.strokeStyle = '#1e2434'; g.lineWidth = 8; g.strokeRect(wx_, wy_, ww, wh); line([[wx_ + ww / 2, wy_], [wx_ + ww / 2, wy_ + wh]], 10, '#12141e'); line([[wx_, wy_ + wh * .45], [wx_ + ww, wy_ + wh * .45]], 10, '#12141e');
  for (const sg of [0, 1]) { const cx_ = sg ? wx_ + ww + 20 : wx_ - 20, sw = Math.sin(t * .8 + sg) * 8; g.beginPath(); g.moveTo(cx_ - 70, wy_ - 50); g.lineTo(cx_ + 70, wy_ - 50); g.quadraticCurveTo(cx_ + 60 + sw, wy_ + wh * .5, cx_ + 84 + sw, wy_ + wh + 80); g.lineTo(cx_ - 84 + sw, wy_ + wh + 80); g.quadraticCurveTo(cx_ - 60 + sw, wy_ + wh * .5, cx_ - 70, wy_ - 50); g.closePath(); g.fillStyle = lg(cx_ - 80, 0, cx_ + 80, 0, ['#262a3e', '#3a4058', '#1e2232']); g.fill(); g.strokeStyle = '#05060a'; g.lineWidth = 5; g.stroke(); for (let k = 0; k < 5; k++) curve([cx_ - 50 + k * 25, wy_ - 40], [cx_ - 46 + k * 25 + sw, wy_ + wh * .5], [cx_ - 60 + k * 30 + sw, wy_ + wh + 70], 3, 'rgba(0,0,0,.4)'); }
  line([[wx_ - 110, wy_ - 54], [wx_ + ww + 110, wy_ - 54]], 12, '#0a0c12');
  // the clock on the nightstand
  rr(990, 1052, 130, 62, 8); fs('#0a0a0e', 4, '#05060a'); g.save(); g.shadowColor = '#ff3030'; g.shadowBlur = 16; text(Math.floor(t * 1.2) % 2 ? '3:07' : '3 07', 1055, 1085, 44, '#ff4a40', 'Anton'); g.restore(); L(1055, 1085, 200, '255,60,50', .5, .12);
  g.save(); g.globalCompositeOperation = 'screen'; path([[wx_, wy_ + wh], [wx_ + ww, wy_ + wh], [wx_ + ww + 260, 1900], [wx_ - 420, 1900]]); g.closePath(); g.fillStyle = lg(0, wy_ + wh, 0, 1900, ['rgba(120,150,220,.16)', 'rgba(120,150,220,0)']); g.fill(); g.restore(); L(wx_ + ww / 2, wy_ + wh / 2, 780, C.moon, .95, .16); }
function roomWater(t, lvl, a = 1) { if (lvl > 2000) return; g.save(); g.beginPath(); g.moveTo(-400, lvl); for (let i = 0; i <= 30; i++) g.lineTo(-400 + i * 64, lvl + Math.sin(i * .8 + t * 1.6) * 7 + Math.sin(i * 2.1 - t * 2.3) * 3); g.lineTo(1500, 2500); g.lineTo(-400, 2500); g.closePath(); g.save(); g.clip();
  g.fillStyle = lg(0, lvl, 0, 2000, [`rgba(60,130,140,${.34 * a})`, `rgba(16,60,76,${.6 * a})`, `rgba(6,26,38,${.8 * a})`]); g.fillRect(-400, lvl - 20, 1900, 2600); g.globalCompositeOperation = 'screen'; g.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const xx = -300 + ((hash(i * 3.7) + t * .015 * (1 + hash(i))) % 1) * 1700; g.strokeStyle = `rgba(150,220,230,${(.05 + .04 * Math.sin(t * 1.4 + i)) * a})`; g.lineWidth = 16 + 30 * hash(i + 2); g.beginPath(); g.moveTo(xx, lvl); g.quadraticCurveTo(xx + Math.sin(t * .7 + i) * 60, lvl + 500, xx - 100 + 200 * hash(i + 5), lvl + 1200); g.stroke(); }
  for (let i = 0; i < 60; i++) { const p = (hash(i * 5.1) + t * .01 * (1 + hash(i))) % 1; circ(-300 + hash(i * 9.3) * 1700 + Math.sin(t * .5 + i) * 10, lerp(2000, lvl, p), 1.5 + 2.5 * hash(i), `rgba(190,235,240,${.22 * Math.sin(Math.PI * p) * a})`); } g.restore();
  g.strokeStyle = `rgba(215,245,250,${.8 * a})`; g.lineWidth = 6; g.beginPath(); for (let i = 0; i <= 30; i++) { const x = -400 + i * 64, y = lvl + Math.sin(i * .8 + t * 1.6) * 7 + Math.sin(i * 2.1 - t * 2.3) * 3; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore(); }
function glassWalls(k) { if (k <= 0) return; reset(); g.globalAlpha = k; for (const sg of [0, 1]) { const x = sg ? W - 70 : 70; g.fillStyle = lg(sg ? W : 0, 0, x, 0, ['rgba(225,245,240,.5)', 'rgba(40,60,60,.25)', 'rgba(200,225,220,0)']); g.fillRect(sg ? x : 0, 0, 70, H); g.fillStyle = 'rgba(235,250,246,.8)'; g.fillRect(sg ? W - 8 : 0, 0, 8, H); }
  g.globalCompositeOperation = 'screen'; g.filter = 'blur(10px)'; g.fillStyle = 'rgba(255,240,205,.22)'; g.fillRect(120, 120, 70, 1500); g.fillStyle = 'rgba(255,245,220,.14)'; g.fillRect(880, 200, 44, 1300); g.filter = 'none'; g.globalCompositeOperation = 'source-over';
  g.strokeStyle = 'rgba(235,250,246,.85)'; g.lineWidth = 12; g.beginPath(); g.ellipse(CX, 130, CX - 6, 96, 0, 0, Math.PI); g.stroke(); g.strokeStyle = 'rgba(235,250,246,.45)'; g.lineWidth = 6; g.beginPath(); g.ellipse(CX, 130, CX - 6, 96, 0, Math.PI, TAU); g.stroke(); reset(); }

// people: a man on the edge of his bed at 3 a.m.; the water in the room is the same water
S.people = (t, u) => { const th = wx('t1', 'tahimik'), lm = wx('t1', 'lumalaban'), mh = T('t2'), hg = wx('t2', 'humango'), rise = sm(t, th - .6, lm + 1.2), out = sm(t, mh - .2, hg + .4);
  cam(lerp(lerp(600, 540, sm(u, 0, 5)), 540, out), lerp(lerp(1080, 980, sm(u, 0, 5)), lerp(980, 900, out), out), lerp(lerp(1.3, 1.12, sm(u, 0, 5)), .86, out), 0, 0, t);
  room(t); figure(330, 1175, 1040, POSE.sit, { lx: 1, ly: -.5 });
  roomWater(t, lerp(1420, 760, rise) - out * 330); if (rise > .4) bubbles(560, 900, lerp(1420, 760, rise), t, 5, 9, 20, .6);
  lightPass('#262a40'); glassWalls(out);
  reset(); if (t > hg - .1) tag('WALANG HUMANGO', CX, 470, RED, C.red, back(seg(t, hg - .1, hg + .2), 2)); };
// you: under the surface; he lifts his head; there is light up there; he pushes off
S.you = (t, u) => { const ub = wx('y1', 'ubos'), ak = wx('y1', 'akala'), lk = sm(t, T('y1') + .3, ub - .2), up = sm(t, ub - .1, ak + 1.2), P = up > 0 ? poseMix(POSE.look, POSE.rise, up) : poseMix(POSE.sit, POSE.look, lk);
  cam(lerp(560, 520, sm(u, 0, 4)), lerp(1040, 820, up), lerp(1.25, 1.1, sm(u, 0, 4)), 0, 0, t);
  room(t); g.save(); g.globalCompositeOperation = 'screen'; path([[380, -400], [700, -400], [1100, 1900], [-100, 1900]]); g.closePath(); g.fillStyle = lg(0, -300, 0, 1700, [`rgba(255,226,170,${.3 * Math.max(lk, up)})`, 'rgba(255,226,170,0)']); g.fill(); g.restore();
  figure(330 + up * 90, 1175 - up * 430, 1040, P, { lx: .3, ly: -1, rim: `rgba(255,226,170,${.5 + .4 * Math.max(lk, up)})` });
  roomWater(t, -260); bubbles(420 + up * 90, 900 - up * 400, 100 - up * 300, t, 9, 4, 50, .8); if (up > 0) bubbles(380 + up * 90, 1500 - up * 400, 700, t, 12, 8, 90, .6);
  L(540, 40, 1300, C.warm, Math.max(lk, up), .3 * Math.max(lk, up)); L(430 + up * 90, 800 - up * 380, 620, C.warm, .7 * Math.max(lk, up), 0); lightPass('#2c3a58');
  reset(); if (t > ub - .1) stamp('HINDI KA PA UBOS', CX, 460, seg(t, ub - .1, ub + .15), -.05, '#2ad070', 96); };
// hand: from below, looking up: light on the surface, a hand coming down, another going up
function upShot(t, gap, glowK) { grad('#f4e6b8', '#0a2c3c', -200, 1500); g.fillStyle = lg(0, 0, 0, 1900, ['rgba(255,238,190,.0)', 'rgba(10,50,66,.75)', 'rgba(4,18,28,.98)']); g.fillRect(-400, -400, 1900, 2800);
  g.save(); g.globalCompositeOperation = 'screen'; for (let i = 0; i < 9; i++) { const a = -.5 + i * .125 + Math.sin(t * .5 + i) * .03, x0 = 540 + a * 300; path([[x0 - 30, -200], [x0 + 30, -200], [540 + a * 2400 + 160, 2100], [540 + a * 2400 - 160, 2100]]); g.closePath(); g.fillStyle = lg(0, -200, 0, 1900, [`rgba(255,236,180,${.2 + .08 * Math.sin(t * 1.3 + i * 2)})`, 'rgba(255,236,180,0)']); g.fill(); }
  for (let r = 0; r < 4; r++) { const p = (t * .25 + r / 4) % 1; g.strokeStyle = `rgba(255,248,220,${.5 * (1 - p)})`; g.lineWidth = 8 - p * 6; g.beginPath(); g.ellipse(540, 150, 120 + p * 620, (120 + p * 620) * .28, 0, 0, TAU); g.stroke(); } glow(540, 120, 760, '255,236,180', .7); g.restore();
  // his arm, dark, from the bottom of the frame
  g.save(); g.translate(566, lerp(1440, 1760, gap)); g.rotate(Math.PI - .06); line([[0, -900], [0, -120]], 150, '#06060a'); line([[0, -900], [0, -120]], 136, '#141a28'); handDown(0, 0, 400, { curl: .08, sleeve: false }); g.restore();
  g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = lg(0, 900, 0, 1900, ['rgba(200,214,220,1)', 'rgba(70,104,130,1)']); g.fillRect(-400, 900, 1900, 1300); g.restore();
  // the hand that came down for him
  handDown(520, lerp(590, 180, gap), 400, { curl: .1, rot: .05 });
  g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = lg(0, 0, 0, 1300, ['rgba(255,236,180,.3)', 'rgba(60,150,170,.1)']); g.fillRect(-400, -400, 1900, 1900); if (glowK > 0) glow(540, 1020, 420 * glowK, '255,240,200', .9 * glowK); g.restore();
  bubbles(700, 1700, 200, t, 14, 6, 300, .7); bubbles(300, 1800, 300, t, 9, 12, 160, .5); }
S.hand = (t, u) => { const km = wx('c1', 'kamay'), gap = 1 - sm(u, 0, km - T('c1') + 1.6); cam(540, lerp(980, 940, sm(u, 0, 5)), lerp(1.12, 1.0, sm(u, 0, 5)), 0, 0, t); upShot(t, gap, sm(t, km + .6, km + 1.4) * .5); L(540, 200, 1400, C.warm, 1, .1); lightPass('#3a4a5a');
  reset(); if (t > km - .1) tag('BAKA IKAW ANG KAMAY', CX, 420, YEL, C.amb, back(seg(t, km - .1, km + .2), 2)); };
S.cta = (t, u) => { cam(540, 940, lerp(1.0, 1.06, sm(u, 0, 4)), 0, 0, t); upShot(t, 0, .5 + .5 * sm(u, 0, .6) + .08 * Math.sin(t * 3)); L(540, 200, 1400, C.warm, 1, .1); L(540, 1020, 700, C.warm, 1, .3); lightPass('#3a4a5a');
  bigCard(t, T('c2') + .1, TX.q1, TX.q2, YEL, 'rgba(255,170,80,1)'); reset(); tag('I-SEND MO SA KANYA ❤', CX, 640, RED, C.red, back(seg(t, T('c2') + .6, T('c2') + .9), 2)); };
