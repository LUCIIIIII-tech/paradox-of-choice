// Bakit Mahirap ang Pilipinas? (a data reel: the ₱96 poverty line, Korea in 1960, corruption, schools, OFWs; profile walkers, three-quarter faces, parallax): a painterly Pinoy reel, 1080x1920. Engine from ../nanay.
// The timeline (timeline.json) comes from the narrator: every shot starts when its line starts, so there is no dead air.
// Look and engine from ../elnino and ../presidente: every scene is drawn in its true colours, then darkened, and only the lights
// (the kitchen bulb, the gasera, the sunset, phone screens, the numbers over everyone's head) bring the colour back. Smooth camera, no glitches.
const W = 1080, H = 1920, CX = W / 2, TAU = Math.PI * 2;
const cv = document.getElementById('c'); let g = cv.getContext('2d');
const LANG = new URLSearchParams(location.search).get('lang') || 'tl';     // tl (default) | en
const SUF = LANG === 'tl' ? '' : '.' + LANG;
const TL = await (await fetch(new URLSearchParams(location.search).get('fake') ? 'timeline_fake.json' : `timeline${SUF}.json`)).json();
const ANCH = SUF ? await (await fetch(`anchors${SUF}.json`)).json() : {};
const LN = Object.fromEntries(TL.lines.map(l => [l.id, l]));
const TX = {
  tl: { t1: 'ANG UNGGOY', t2: 'SA HAGDAN', q1: 'ANONG PATAKARAN SA INYO?', q2: 'ISANG SALITA LANG 👇' },
}[LANG];
window.DUR = TL.dur;
// ---------- helpers ----------
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const ss = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const eo = t => 1 - Math.pow(1 - clamp(t), 3);
const ei = t => Math.pow(clamp(t), 3);
const back = (t, s = 1.7) => { t = clamp(t) - 1; return 1 + t * t * ((s + 1) * t + s); };
const hash = n => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); };
const OL = '#07080f', INK = '#f4f1ea', RED = '#ff3150', AMB = '#ffb357', YEL = '#ffc94d', CYAN = '#52d8ff', MAG = '#ff4f9a', MOON = '#a9c2ff', GRN = '#6dffa8', PUR = '#9a7bff';
const C = { amb: '255,170,80', warm: '255,214,160', cyan: '82,216,255', mag: '255,79,154', moon: '140,170,255', red: '255,49,80', grn: '109,255,168', pur: '154,123,255', white: '255,255,255' };
const SKIN = ['#f3d3b6', '#d5a385', '#93634e'], HAIRC = ['#14111c', '#2a2436', '#4c4364'], HOODC = ['#5a86c8', '#34558f', '#1c2d55'], JEANC = ['#43547c', '#2a3452', '#161c30'];
const REDHOOD = ['#d4545e', '#a2343f', '#5e1a24'], GRNHOOD = ['#5fb08a', '#3b7d60', '#1f4836'];
const DIM = { night: '#323a6c', warm: '#5a4566', dawn: '#6a4a72', purple: '#3c2c5c', red: '#5c1c2c', teal: '#2a4a5c', deep: '#262c56' };
const RIMM = 'rgba(150,180,255,.55)';
const wordAt = (id, t) => { const l = LN[id]; if (!l || !l.words) return -1; let k = -1; l.words.forEach((w, i) => { if (t >= w[1] - .02) k = i; }); return k; };
const wordT = (id, w) => { w = ANCH[`${id}:${w}`] || w; const l = LN[id]; const x = l && l.words && l.words.find(v => v[0].toLowerCase().replace(/[^a-z0-9']/g, '').startsWith(w.toLowerCase())); return x ? x[1] : (l ? l.t0 : 0); };
const wordTx = (id, w) => { w = ANCH[`${id}:${w}`] || w; const l = LN[id]; const x = l && l.words && l.words.find(v => v[0].toLowerCase().replace(/[^a-z0-9']/g, '') === w.toLowerCase()); return x ? x[1] : (l ? l.t0 : 0); };
const span = id => LN[id].t1 - LN[id].t0;

let ZK = 1, BLACK = 0;      // ZK: a smooth push-in on the second half of long lines; BLACK: a blackout over everything but the captions
function reset() { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.shadowBlur = 0; g.shadowColor = 'transparent'; g.filter = 'none'; g.setLineDash([]); }
function cam(cx, cy, z = 1, rot = 0, shake = 0, t = 0) {     // shake is smooth (sines), never random per frame
  reset(); g.translate(CX, 900);
  if (shake) g.translate(Math.sin(t * 43) * shake + Math.sin(t * 27) * shake * .5, Math.cos(t * 37) * shake * .8);
  g.scale(z * ZK, z * ZK); if (rot) g.rotate(rot); g.translate(-cx, -cy);
}
function fill(c) { reset(); g.fillStyle = c; g.fillRect(0, 0, W, H); }
function grad(top, bot, y0 = -700, y1 = 2300) { g.fillStyle = lg(0, y0, 0, y1, [top, bot]); g.fillRect(-900, y0 - 900, W + 1800, y1 - y0 + 1800); }
function lg(x0, y0, x1, y1, cols) { const gr = g.createLinearGradient(x0, y0, x1, y1); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); return gr; }
function rg(x, y, r0, r1, cols, x1 = x, y1 = y) { const gr = g.createRadialGradient(x, y, r0, x1, y1, r1); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); return gr; }
function path(pts) { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); }
function line(pts, w = 10, c = INK) { path(pts); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = c; g.lineWidth = w; g.stroke(); }
function curve(p0, c, p1, w, col = INK) { g.beginPath(); g.moveTo(...p0); g.quadraticCurveTo(...c, ...p1); g.lineCap = 'round'; g.strokeStyle = col; g.lineWidth = w; g.stroke(); }
function circ(x, y, r, c, stroke = 0) { g.beginPath(); g.arc(x, y, Math.max(.1, r), 0, TAU); if (stroke) { g.strokeStyle = c; g.lineWidth = stroke; g.stroke(); } else { g.fillStyle = c; g.fill(); } }
function ell(x, y, rx, ry, rot = 0) { g.beginPath(); g.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot, 0, TAU); }
function rr(x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
function fs(fillc, lw = 0, sc = OL) { g.fillStyle = fillc; g.fill(); if (lw) { g.strokeStyle = sc; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke(); } }
function glow(x, y, r, c, a) { if (a <= 0 || r <= 0) return; g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = rg(x, y, 0, r, [`rgba(${c},${a})`, `rgba(${c},${a * .3})`, `rgba(${c},0)`]); g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore(); }
function beam(pts, x0, y0, x1, y1, c, a) { g.save(); g.globalCompositeOperation = 'screen'; path(pts); g.closePath(); g.fillStyle = lg(x0, y0, x1, y1, [`rgba(${c},${a})`, `rgba(${c},0)`]); g.fill(); g.restore(); }
function cshadow(x, y, rx, ry, a = .5) { g.save(); g.translate(x, y); g.scale(1, ry / rx); g.fillStyle = rg(0, 0, 0, rx, [`rgba(0,0,0,${a})`, 'rgba(0,0,0,0)']); g.fillRect(-rx, -rx, 2 * rx, 2 * rx); g.restore(); }
function motes(x0, y0, x1, y1, n, t, c, a, seed = 0) { g.save(); g.globalCompositeOperation = 'screen'; for (let i = 0; i < n; i++) { const p = (hash(i * 3.1 + seed) + t * .025 * (1 + hash(i + seed))) % 1, x = lerp(x0, x1, hash(i * 7.3 + seed)) + Math.sin(t * .6 + i) * 18, y = lerp(y0, y1, p); circ(x, y, 1.4 + 2.2 * hash(i + 1 + seed), `rgba(${c},${a * Math.sin(Math.PI * p) * (.5 + .5 * Math.sin(t * 1.3 + i))})`); } g.restore(); }
function text(s, x, y, size, c = INK, font = 'Anton', align = 'center', stroke = 0, alpha = 1, sc = OL) {
  g.save(); g.globalAlpha *= alpha; g.font = `${size}px ${font}`; g.textAlign = align; g.textBaseline = 'middle';
  if (stroke) { g.lineWidth = stroke; g.strokeStyle = sc; g.lineJoin = 'round'; g.strokeText(s, x, y); }
  g.fillStyle = c; g.fillText(s, x, y); g.restore();
}
function star(x, y, r, c, n = 5) { g.beginPath(); for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + i * Math.PI / n, q = i % 2 ? r * .45 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.fillStyle = c; g.fill(); }
function moon(x, y, r, c = '#fff1c4') { g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.clip(); g.beginPath(); g.rect(x - r, y - r, 2 * r, 2 * r); g.arc(x + r * .45, y - r * .3, r * .85, 0, TAU); g.fillStyle = c; g.fill('evenodd'); g.restore(); }
function fullMoon(x, y, r) { glow(x, y, r * 4, C.moon, .35); circ(x, y, r, rg(x - r * .3, y - r * .3, r * .1, r, ['#fbf6e8', '#d9dcef'])); for (const [a, b, c] of [[.3, -.2, .18], [-.35, .1, .14], [.05, .4, .1], [-.1, -.45, .08]]) circ(x + a * r, y + b * r, c * r, 'rgba(150,155,185,.45)'); }

// ---------- lighting: draw lit, darken, let the lights bring the colour back ----------
let LIGHTS = [];
function L(x, y, r, c = null, a = 1, ga = .2) { const m = g.getTransform(), s = Math.hypot(m.a, m.b); LIGHTS.push({ x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f, r: r * s, c, a, ga }); }
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const LIT = mk(W, H), MASK = mk(W, H), lc = LIT.getContext('2d'), mc = MASK.getContext('2d');
function lightPass(dim = DIM.night) {
  lc.globalCompositeOperation = 'copy'; lc.drawImage(cv, 0, 0); lc.globalCompositeOperation = 'source-over';
  reset(); g.globalCompositeOperation = 'multiply'; g.fillStyle = dim; g.fillRect(0, 0, W, H); reset();
  mc.globalCompositeOperation = 'source-over'; mc.clearRect(0, 0, W, H);
  for (const l of LIGHTS) { const gr = mc.createRadialGradient(l.x, l.y, 0, l.x, l.y, l.r); gr.addColorStop(0, `rgba(0,0,0,${l.a})`); gr.addColorStop(.4, `rgba(0,0,0,${l.a * .7})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); mc.fillStyle = gr; mc.fillRect(l.x - l.r, l.y - l.r, 2 * l.r, 2 * l.r); }
  mc.globalCompositeOperation = 'source-in'; mc.drawImage(LIT, 0, 0); mc.globalCompositeOperation = 'source-over';
  g.drawImage(MASK, 0, 0);
  for (const l of LIGHTS) if (l.c) { reset(); glow(l.x, l.y, l.r, l.c, l.ga); }
  LIGHTS = [];
}
function keep() { const m = g.getTransform(); return () => g.setTransform(m); }   // remember the camera for the post-light pass

// ---------- textures, painted once ----------
function paint(c, fn) { const old = g; g = c.getContext('2d'); fn(c.width, c.height); g = old; return c; }
const TEX = {};
TEX.floorTop = paint(mk(1600, 2700), (w, h) => {     // walnut planks seen from above
  for (let i = 0, x = 0; x < w; x += 130, i++) {
    g.fillStyle = `hsl(${20 + 7 * hash(i)},${34 + 10 * hash(i + 1)}%,${27 + 7 * hash(i + 2)}%)`; g.fillRect(x, 0, 130, h);
    for (let k = 0; k < 17; k++) { const ph = hash(i * 17 + k) * 6, xx = x + 5 + k * 7.3; g.beginPath(); for (let y = 0; y <= h; y += 30) g.lineTo(xx + Math.sin(y * .004 + ph) * 5 + Math.sin(y * .015 + ph * 2) * 1.8, y); g.strokeStyle = `rgba(${hash(k + i) > .5 ? '255,220,180' : '25,10,5'},${.05 + .07 * hash(k * 3 + i)})`; g.lineWidth = 1 + 2.2 * hash(k + i * 5); g.stroke(); }
    for (let k = 0; k < 2; k++) { const kx = x + 30 + hash(i * 3 + k) * 70, ky = hash(i * 7 + k) * h; for (let r = 3; r < 24; r += 4) { ell(kx, ky, r * .7, r * 1.7); g.strokeStyle = 'rgba(25,10,5,.2)'; g.lineWidth = 1.6; g.stroke(); } }
    for (let y = hash(i) * 700; y < h; y += 700 + 500 * hash(i + y)) { g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(x, y, 130, 3); g.fillStyle = 'rgba(255,220,180,.07)'; g.fillRect(x, y + 3, 130, 2); }
    g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(x, 0, 3, h); g.fillStyle = 'rgba(255,220,180,.07)'; g.fillRect(x + 3, 0, 2, h);
  }
});
TEX.wall = paint(mk(1800, 1800), (w, h) => {         // damask wallpaper with faint stripes and a fine paper grain
  g.fillStyle = '#3a4266'; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 90) { g.fillStyle = 'rgba(255,255,255,.03)'; g.fillRect(x, 0, 30, h); g.fillStyle = 'rgba(0,0,0,.05)'; g.fillRect(x + 30, 0, 4, h); }
  for (let y = 40, r = 0; y < h; y += 150, r++) for (let x = (r % 2) * 75 + 20; x < w; x += 150) {
    g.save(); g.translate(x, y); g.strokeStyle = 'rgba(220,225,255,.09)'; g.lineWidth = 3;
    for (const sg of [-1, 1]) { g.beginPath(); g.moveTo(0, -42); g.bezierCurveTo(sg * 44, -30, sg * 32, 14, 0, 42); g.stroke(); g.beginPath(); g.moveTo(0, -12); g.quadraticCurveTo(sg * 22, 0, 0, 16); g.stroke(); g.beginPath(); g.moveTo(sg * 10, 30); g.quadraticCurveTo(sg * 40, 40, sg * 30, 60); g.stroke(); }
    circ(0, -50, 4, 'rgba(220,225,255,.1)'); g.restore();
  }
  for (let i = 0; i < 60000; i++) { g.fillStyle = `rgba(${hash(i) > .5 ? '255,255,255' : '0,0,0'},.035)`; g.fillRect(hash(i * 1.3) * w, hash(i * 2.7) * h, 2, 2); }
});
TEX.floorFront = paint(mk(1900, 1000), (w, h) => {   // boards running toward a vanishing point, with grain
  g.fillStyle = lg(0, 0, 0, h, ['#3b2a21', '#4a3428']); g.fillRect(0, 0, w, h);
  const vx = w / 2, vy = -1600;
  for (let k = -16; k <= 16; k++) { const xb = vx + k * 150; for (let j = 0; j < 6; j++) { g.beginPath(); g.moveTo(lerp(vx, xb + j * 22, (0 - vy) / (h - vy)), 0); g.lineTo(xb + j * 22 + Math.sin(k + j) * 6, h); g.strokeStyle = `rgba(${(j + k) % 2 ? '255,220,180' : '20,8,4'},.06)`; g.lineWidth = 1 + 2 * hash(k * 7 + j); g.stroke(); } g.beginPath(); g.moveTo(lerp(vx, xb, (0 - vy) / (h - vy)), 0); g.lineTo(xb, h); g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = 3; g.stroke(); }
  for (let r = 0, y = 30; y < h; r++, y += 40 + r * 18) for (let k = -16; k <= 16; k++) if (hash(r * 31 + k) > .6) { const u = (y - vy) / (h - vy), x0 = vx + (k * 150 - (w / 2 - vx)) * u, x1 = x0 + 150 * u; g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(x0, y, x1 - x0, 2 + u * 2); }
  for (let i = 0; i < 30000; i++) { g.fillStyle = `rgba(${hash(i) > .5 ? '255,230,200' : '0,0,0'},.04)`; g.fillRect(hash(i * 1.7) * w, hash(i * 3.1) * h, 2, 2); }
});
TEX.rugTop = paint(mk(1000, 560), (w, h) => {        // an oval rug with a border pattern and fringe
  const cx = w / 2, cy = h / 2;
  for (const sg of [-1, 1]) for (let k = 0; k < 40; k++) { const a = (k / 40 - .5) * 1.2, x = cx + sg * 470 * Math.cos(a), y = cy + 240 * Math.sin(a); line([[x, y], [x + sg * 22, y + Math.sin(k) * 3]], 3, '#cbb894'); }
  ell(cx, cy, 470, 240); g.fillStyle = '#6a2a3c'; g.fill();
  const cols = ['#c49a45', '#273556', '#e2d3b0', '#6a2a3c', '#c49a45', '#3a4d7a'];
  cols.forEach((c, k) => { ell(cx, cy, 455 - k * 52, 228 - k * 26); g.strokeStyle = c; g.lineWidth = k % 2 ? 10 : 16; g.stroke(); });
  for (let k = 0; k < 36; k++) { const a = k / 36 * TAU; g.save(); g.translate(cx + Math.cos(a) * 395, cy + Math.sin(a) * 198); g.rotate(a); path([[0, -12], [9, 0], [0, 12], [-9, 0]]); g.closePath(); g.fillStyle = '#e2d3b0'; g.fill(); g.restore(); }
  ell(cx, cy, 160, 72); g.fillStyle = '#273556'; g.fill(); ell(cx, cy, 100, 40); g.strokeStyle = '#c49a45'; g.lineWidth = 8; g.stroke();
  g.save(); ell(cx, cy, 470, 240); g.clip(); for (let i = 0; i < 26000; i++) { g.fillStyle = `rgba(${hash(i) > .5 ? '255,240,220' : '0,0,0'},.07)`; g.fillRect(hash(i * 1.9) * w, hash(i * 4.3) * h, 2, 2); } g.restore();
});
TEX.city = paint(mk(2400, 900), (w, h) => {           // a far skyline with a few lit windows
  let x = 0, i = 0;
  while (x < w) { const bw = 80 + 150 * hash(i * 1.7), bh = 220 + 600 * hash(i * 3.3), top = h - bh;
    g.fillStyle = `rgb(${16 + 10 * hash(i)},${19 + 10 * hash(i)},${38 + 16 * hash(i)})`; g.fillRect(x, top, bw, bh); g.fillStyle = 'rgba(160,180,255,.08)'; g.fillRect(x, top, 3, bh);
    if (hash(i * 5) > .6) { const ah = 40 + 60 * hash(i); line([[x + bw / 2, top], [x + bw / 2, top - ah]], 3, '#151a30'); circ(x + bw / 2, top - ah, 4, 'rgba(255,70,70,.9)'); }
    for (let wy = top + 14; wy < h - 10; wy += 22) for (let wx = x + 8; wx < x + bw - 12; wx += 16) { const r = hash(wx * 1.31 + wy * 7.13); if (r > .8) { g.fillStyle = r > .95 ? 'rgba(130,220,255,.75)' : `rgba(255,${185 + 45 * hash(wx)},${105 + 50 * hash(wy)},${.55 + .4 * hash(wx + wy)})`; g.fillRect(wx, wy, 8, 11); } }
    x += bw + 3; i++; }
});
TEX.brick = paint(mk(900, 1300), (w, h) => {          // old brick for the street
  g.fillStyle = '#3a2228'; g.fillRect(0, 0, w, h);
  for (let r = 0, y = 0; y < h; y += 34, r++) for (let x = (r % 2) * -45; x < w; x += 90) { const v = hash(x * 3.1 + y * 1.7); g.fillStyle = `rgb(${92 + 40 * v},${46 + 18 * v},${44 + 14 * v})`; g.fillRect(x + 3, y + 3, 84, 28); g.fillStyle = 'rgba(255,220,200,.08)'; g.fillRect(x + 3, y + 3, 84, 4); }
  for (let i = 0; i < 30000; i++) { g.fillStyle = `rgba(${hash(i) > .5 ? '255,230,220' : '0,0,0'},.06)`; g.fillRect(hash(i * 1.3) * w, hash(i * 2.9) * h, 2, 2); }
});
TEX.paper = paint(mk(540, 960), (w, h) => { const id = g.createImageData(w, h); for (let i = 0; i < id.data.length; i += 4) { const v = 128 + (hash(i * .0731) - .5) * 70; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; } g.putImageData(id, 0, 0); });


// ---------- more palette ----------
const ZSKIN = ['#bcc6a8', '#8c9a7e', '#4c5846'], SHIRT = ['#ecebe4', '#b9b7ae', '#6e6c66'], SUIT = ['#4a4a58', '#2c2c36', '#15151b'], COAT = ['#9a6a86', '#6a4260', '#3a2236'];
C.fluo = '205,245,228'; C.blue = '70,120,255'; C.fire = '255,130,40';
TEX.tiles = paint(mk(1200, 900), (w, h) => {          // white metro tiles, grimy
  g.fillStyle = '#5a5e62'; g.fillRect(0, 0, w, h);
  for (let y = 0, r = 0; y < h; y += 46, r++) for (let x = (r % 2) * -40; x < w; x += 80) { const v = hash(x * 1.7 + y * 3.1); rr(x + 3, y + 3, 74, 40, 4); g.fillStyle = `rgb(${205 + 30 * v},${210 + 28 * v},${206 + 26 * v})`; g.fill(); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(x + 6, y + 6, 66, 5); }
  for (let i = 0; i < 40; i++) { const x = hash(i * 3.3) * w, y = hash(i * 5.1) * h; g.fillStyle = rg(x, y, 0, 60 + 80 * hash(i), ['rgba(60,50,30,.25)', 'rgba(60,50,30,0)']); g.fillRect(x - 140, y - 140, 280, 280); }
  for (let i = 0; i < 30000; i++) { g.fillStyle = `rgba(${hash(i) > .5 ? '255,255,255' : '0,0,0'},.05)`; g.fillRect(hash(i * 1.3) * w, hash(i * 2.9) * h, 2, 2); }
});
TEX.lino = paint(mk(1900, 800), (w, h) => {           // speckled train / store floor
  g.fillStyle = lg(0, 0, 0, h, ['#5c6266', '#6e7478']); g.fillRect(0, 0, w, h);
  for (let i = 0; i < 70000; i++) { const v = hash(i); g.fillStyle = v > .66 ? 'rgba(230,235,240,.35)' : v > .33 ? 'rgba(20,24,30,.35)' : 'rgba(120,140,150,.3)'; g.fillRect(hash(i * 1.7) * w, hash(i * 3.3) * h, 2 + 2 * hash(i * 9), 2); }
});

// ---------- characters ----------
function shape(P, x0, x1, cols, o = {}) {
  const { lx = -1, rim = null, rw = 6, ol = 4 } = o;
  P(); g.fillStyle = lg(lx < 0 ? x0 : x1, 0, lx < 0 ? x1 : x0, 0, cols); g.fill();
  if (rim) { g.save(); P(); g.clip(); g.translate(lx * rw, 0); P(); g.lineWidth = rw * 2; g.strokeStyle = rim; g.stroke(); g.restore(); }
  if (ol) { P(); g.lineWidth = ol; g.strokeStyle = OL; g.lineJoin = 'round'; g.stroke(); }
}
function limb(pts, w, cols, lx = -1) { line(pts, w + w * .26 + 4, OL); line(pts, w, cols[1]); g.save(); g.translate(lx * w * .2, -w * .04); line(pts, w * .34, cols[0]); g.restore(); g.save(); g.translate(-lx * w * .3, 0); line(pts, w * .2, cols[2]); g.restore(); }
function hand(x, y, r, ang, o = {}) {
  const { sg = 1, grip = 0, skin = SKIN, twitch = 0 } = o;
  g.save(); g.translate(x, y); g.rotate(ang);
  for (let i = 0; i < 4; i++) { const fy = (i - 1.5) * r * .38, Lf = r * (1.05 - Math.abs(i - 1.3) * .17) * (1 - grip * .5) * (1 + twitch * .25 * Math.sin(i * 2.1 + 1)); g.save(); g.translate(r * .3, fy); g.rotate(twitch * .35 * Math.sin(i * 1.7)); rr(0, -r * .17, Lf, r * .34, r * .17); fs(skin[1], r * .1); g.restore(); }
  ell(0, 0, r * .72, r * .8); fs(lg(-r, -r, r, r, [skin[0], skin[2]]), r * .1);
  g.save(); g.rotate(-sg * .95); rr(r * .15, -r * .16, r * .72, r * .32, r * .16); fs(skin[1], r * .1); g.restore();
  g.restore();
}
function shoe(x, y, s, col = ['#525873', '#23263a']) {
  g.save(); g.translate(x, y);
  rr(-s, -s * .3, s * 2, s * .34, s * .16); fs('#c9c2b6', s * .12);
  g.beginPath(); g.moveTo(-s * .92, -s * .26); g.quadraticCurveTo(-s * .85, -s * .95, 0, -s * .98); g.quadraticCurveTo(s * .85, -s * .95, s * .92, -s * .26); g.closePath(); fs(lg(0, -s, 0, 0, col), s * .12);
  for (let k = 0; k < 3; k++) line([[-s * .28, -s * (.76 - k * .16)], [s * .28, -s * (.76 - k * .16)]], s * .07, 'rgba(230,230,240,.6)');
  g.restore();
}
// a detailed eye. eyes: open | wide | shut | dead (milky, veined, no life)
function eye(ex, ey, er, sg, o) {
  const { eyes = 'open', look = 0, lookY = 0, tired = 0, lid = null, iris = '#6a4a33', skin = SKIN } = o, dead = eyes === 'dead';
  g.fillStyle = rg(ex, ey, er * .4, er * 1.9, [`rgba(70,30,55,${.12 + .35 * tired + (dead ? .35 : 0)})`, 'rgba(70,30,55,0)']); g.fillRect(ex - er * 2, ey - er * 2, er * 4, er * 4);
  if (tired > .05) for (let k = 0; k < (tired > .5 ? 2 : 1); k++) {
    const yy = ey + er * (.95 + k * .4), dep = er * (.32 + .32 * tired);
    g.save(); g.globalAlpha = clamp(tired * 1.4) * (k ? .55 : .9); g.beginPath(); g.moveTo(ex - er, yy); g.quadraticCurveTo(ex, yy + dep * 1.6, ex + er, yy); g.quadraticCurveTo(ex, yy + dep * .5, ex - er, yy); g.fillStyle = dead ? '#3a3448' : '#5b3a6e'; g.fill(); g.restore();
    curve([ex - er * .85, yy + er * .06], [ex, yy + dep * 1.45], [ex + er * .85, yy + er * .06], er * .07, `rgba(55,20,55,${.65 * tired})`);
  }
  if (eyes === 'shut') {
    g.beginPath(); g.moveTo(ex - er * 1.05, ey); g.quadraticCurveTo(ex, ey + er * .75, ex + er * 1.05, ey); g.lineWidth = er * .15; g.strokeStyle = OL; g.lineCap = 'round'; g.stroke();
    for (let k = 0; k < 4; k++) { const u = .2 + k * .2, px = ex - er * 1.05 + 2.1 * er * u, py = ey + er * .75 * 2 * u * (1 - u); line([[px, py], [px + sg * er * .06, py + er * .24]], er * .06, OL); }
    return;
  }
  const Hh = er * (eyes === 'wide' || dead ? 1.0 : .76);
  const A = () => { g.beginPath(); g.moveTo(ex - er * 1.05, ey + er * .05); g.bezierCurveTo(ex - er * .6, ey - Hh * 1.25, ex + er * .6, ey - Hh * 1.25, ex + er * 1.05, ey - er * .02); g.bezierCurveTo(ex + er * .6, ey + Hh * 1.0, ex - er * .6, ey + Hh * 1.0, ex - er * 1.05, ey + er * .05); g.closePath(); };
  A(); g.fillStyle = rg(ex, ey, er * .15, er * 1.2, dead ? ['#efe9d2', '#a8987c'] : ['#f7f2eb', '#cdbfb6']); g.fill();
  g.save(); A(); g.clip();
  if (tired > .45 || dead) { g.strokeStyle = `rgba(190,30,50,${dead ? .75 : (tired - .45) * 1.3})`; g.lineWidth = er * (dead ? .035 : .025); for (let i = 0; i < (dead ? 14 : 8); i++) { const sd = i % 2 ? -1 : 1, yy = ey + (hash(i * 3 + sg) - .5) * er * .9; g.beginPath(); g.moveTo(ex + sd * er, yy); g.quadraticCurveTo(ex + sd * er * .6, yy + (hash(i) - .5) * er * .4, ex + sd * er * .3, yy + (hash(i + 2) - .5) * er * .6); g.stroke(); } }
  const ir = er * (eyes === 'wide' ? .47 : dead ? .5 : .54), ix = ex + look * er * .42, iy = ey + lookY * er * .3 + er * .03;
  circ(ix, iy, ir, rg(ix, iy, ir * .12, ir, dead ? ['#ffffff', '#d4dde2', '#93a0aa'] : ['#c79058', iris, '#1e130c']));
  if (!dead) for (let k = 0; k < 16; k++) { const a = k / 16 * TAU; line([[ix + Math.cos(a) * ir * .38, iy + Math.sin(a) * ir * .38], [ix + Math.cos(a) * ir * .86, iy + Math.sin(a) * ir * .86]], er * .022, 'rgba(255,220,170,.22)'); }
  circ(ix, iy, ir, dead ? 'rgba(120,130,140,.5)' : 'rgba(20,10,5,.7)', er * .05);
  circ(ix, iy, ir * (dead ? .14 : eyes === 'wide' ? .3 : .44), dead ? '#7a848e' : '#050305');
  if (dead) circ(ix - ir * .3, iy - ir * .3, ir * .1, 'rgba(255,255,255,.5)'); else { circ(ix - ir * .36, iy - ir * .38, ir * .22, 'rgba(255,255,255,.95)'); circ(ix + ir * .32, iy + ir * .3, ir * .09, 'rgba(255,255,255,.7)'); }
  g.fillStyle = lg(0, ey - Hh, 0, ey - Hh * .15, ['rgba(40,18,30,.55)', 'rgba(40,18,30,0)']); g.fillRect(ex - er * 1.2, ey - Hh * 1.3, er * 2.4, Hh * 1.2);
  const dr = eyes === 'wide' || dead ? 0 : clamp(lid ?? tired * .55);
  if (dr > 0) { const ly = ey - Hh * 1.0 + Hh * 1.9 * dr; g.beginPath(); g.moveTo(ex - er * 1.3, ey - Hh * 1.5); g.lineTo(ex + er * 1.3, ey - Hh * 1.5); g.lineTo(ex + er * 1.3, ly); g.quadraticCurveTo(ex, ly + Hh * .28, ex - er * 1.3, ly); g.closePath(); g.fillStyle = lg(0, ey - Hh, 0, ly, [skin[1], skin[2]]); g.fill(); g.beginPath(); g.moveTo(ex - er * 1.3, ly); g.quadraticCurveTo(ex, ly + Hh * .28, ex + er * 1.3, ly); g.strokeStyle = OL; g.lineWidth = er * .13; g.stroke(); }
  g.restore();
  g.beginPath(); g.moveTo(ex - er * 1.05, ey + er * .05); g.bezierCurveTo(ex - er * .6, ey - Hh * 1.25, ex + er * .6, ey - Hh * 1.25, ex + er * 1.05, ey - er * .02); g.strokeStyle = OL; g.lineWidth = er * .15; g.lineCap = 'round'; g.stroke();
  for (let k = 0; k < 3; k++) { const ox = ex + sg * er * (1.0 - k * .16), oy = ey - er * (.05 + k * .22); line([[ox, oy], [ox + sg * er * .22, oy - er * .14]], er * .06, OL); }
  g.beginPath(); g.moveTo(ex - er, ey + er * .08); g.bezierCurveTo(ex - er * .6, ey + Hh * .98, ex + er * .6, ey + Hh * .98, ex + er, ey); g.strokeStyle = dead ? 'rgba(150,30,40,.8)' : 'rgba(60,20,30,.75)'; g.lineWidth = er * (dead ? .09 : .06); g.stroke();
  curve([ex - er * .8, ey - Hh * 1.15], [ex, ey - Hh * 1.6], [ex + er * .9, ey - Hh * 1.05], er * .05, 'rgba(110,55,55,.55)');
}
// the face: egg-shaped head, light from lx, a coloured rim on the far side, ears, nose, mouth, tousled hair; zombie = grey veins and blood
function face(x, y, r, o = {}) {
  const { t = 0, tired = 0, eyes = 'open', mouth = 0, smile = 0, sweat = 0, lx = -1, rim = null, ears = 1, hair = HAIRC, skin = SKIN, zombie = 0 } = o;
  if (o.back) {      // seen from behind: ears, the nape, a full head of hair with a lit edge
    for (const sg of [-1, 1]) { ell(x + sg * r * .95, y + r * .12, r * .17, r * .25, sg * .15); fs(skin[1], r * .05); }
    ell(x, y + r * .05, r * 1.0, r * 1.02); g.fillStyle = rg(x + lx * r * .35, y - r * .6, r * .1, r * 1.4, [hair[1], hair[0], '#06050a']); g.fill(); g.strokeStyle = OL; g.lineWidth = r * .055; g.stroke();
    for (let i = 0; i < 16; i++) { const a = Math.PI * (1.05 + .9 * hash(i * 3.3)); curve([x + Math.cos(a) * r * .2, y - r * .7], [x + Math.cos(a) * r * .7, y - r * .2 + Math.sin(a) * r * .3], [x + Math.cos(a) * r * .9, y + r * .55], r * .03, `rgba(0,0,5,${.3 + .3 * hash(i)})`); }
    if (rim) { g.save(); ell(x, y + r * .05, r * 1.0, r * 1.02); g.clip(); g.translate(lx * r * .06, 0); ell(x, y + r * .05, r * 1.0, r * 1.02); g.lineWidth = r * .1; g.strokeStyle = rim; g.stroke(); g.restore(); }
    if (o.cap) cap(x, y, r, o.cap, lx, 1);
    return;
  }
  g.save(); g.translate(x, y); g.scale(o.fw || 1, o.fh || 1); g.translate(-x, -y);
  const tn = clamp(o.turn || 0, -1, 1), fx = tn * r * .3, sq = 1 - .22 * Math.abs(tn);
  const P = () => { g.beginPath(); g.moveTo(x, y - r); g.bezierCurveTo(x + r * .6, y - r, x + r, y - r * .6, x + r, y - r * .05); g.bezierCurveTo(x + r, y + r * .55, x + r * .55, y + r * .98, x, y + r * .98); g.bezierCurveTo(x - r * .55, y + r * .98, x - r, y + r * .55, x - r, y - r * .05); g.bezierCurveTo(x - r, y - r * .6, x - r * .6, y - r, x, y - r); g.closePath(); };
  if (ears) for (const sg of [-1, 1]) { if (tn * sg > .35) continue; const ex = x + sg * r * .95 - tn * r * .08, ey = y + r * .12; ell(ex, ey, r * .17, r * .25, sg * .15); fs(sg === lx ? skin[1] : skin[2], r * .05); curve([ex - sg * r * .02, ey - r * .14], [ex + sg * r * .1, ey], [ex - sg * r * .01, ey + r * .14], r * .035, 'rgba(90,40,40,.6)'); }
  P(); g.fillStyle = rg(x + lx * r * .4, y - r * .4, r * .1, r * 1.3, [skin[0], skin[1], skin[2]]); g.fill();
  g.save(); P(); g.clip();
  g.beginPath(); g.rect(x - 2 * r, y - 2 * r, 4 * r, 4 * r); g.arc(x + lx * r * .25, y - r * .15, r * 1.0, 0, TAU); g.fillStyle = 'rgba(70,25,45,.3)'; g.fill('evenodd');
  g.fillStyle = lg(0, y + r * .7, 0, y + r, ['rgba(70,25,45,0)', 'rgba(70,25,45,.25)']); g.fillRect(x - r, y + r * .7, 2 * r, r * .3);
  if (zombie) {
    for (const sg of [-1, 1]) { g.fillStyle = rg(x + sg * r * .5, y + r * .42, 0, r * .3, ['rgba(40,30,40,.45)', 'rgba(40,30,40,0)']); g.fillRect(x + sg * r * .5 - r * .35, y + r * .1, r * .7, r * .7); }
    for (let i = 0; i < 8; i++) { const sg = i % 2 ? 1 : -1; let px = x + sg * r * (.95 - .1 * hash(i)), py = y - r * (.3 - .25 * hash(i * 3)); const pts = [[px, py]]; for (let k = 0; k < 5; k++) { px -= sg * r * (.07 + .04 * hash(i + k)); py += (hash(i * 7 + k) - .5) * r * .14; pts.push([px, py]); } line(pts, r * .022, 'rgba(60,20,60,.5)'); }
    for (let i = 0; i < 9; i++) { ell(x + (hash(i * 4.4) - .5) * r * 1.4, y + (hash(i * 2.2) - .5) * r * 1.2, r * (.05 + .07 * hash(i)), r * (.04 + .05 * hash(i + 1)), i); g.fillStyle = 'rgba(70,60,40,.22)'; g.fill(); }
  }
  if (rim) { g.globalAlpha = .8; g.translate(lx * r * .045, 0); P(); g.lineWidth = r * .08; g.strokeStyle = rim; g.stroke(); }
  g.restore();
  P(); g.strokeStyle = OL; g.lineWidth = r * .055; g.stroke();
  if (!zombie) for (const sg of [-1, 1]) { const bx = x + sg * r * .55, by = y + r * .38; g.fillStyle = rg(bx, by, 0, r * .26, ['rgba(230,90,100,.26)', 'rgba(230,90,100,0)']); g.fillRect(bx - r * .3, by - r * .3, r * .6, r * .6); }
  curve([x + fx * 1.25 - lx * r * .02, y + r * .14], [x + fx * 1.25 - lx * r * .14 + tn * r * .12, y + r * .34], [x + fx * 1.25 + lx * r * .07, y + r * .37], r * .045, 'rgba(110,55,50,.85)');
  circ(x + lx * r * .04, y + r * .26, r * .035, 'rgba(255,240,225,.45)');
  for (const sg of [-1, 1]) {
    const ex = x + fx + sg * r * .37 * sq * (1 - .25 * tn * sg), ey = y + r * .03, er = r * .21 * (1 - .18 * Math.max(0, tn * sg));
    eye(ex, ey, er, sg, o);
    const wor = eyes === 'wide' || tired > .65 || o.sad ? 1 : 0, by = ey - er * (eyes === 'wide' || eyes === 'dead' ? 1.95 : 1.7), ix = ex - sg * er * .95, ox = ex + sg * er * 1.1;
    g.beginPath(); g.moveTo(ix, by + (wor ? -er * .35 : eyes === 'dead' ? er * .25 : er * .1)); g.quadraticCurveTo(ex, by - er * .35, ox, by + er * (.2 + .15 * wor)); g.strokeStyle = o.browC || hair[0]; g.lineWidth = r * .085 * (o.browW || 1); g.lineCap = 'round'; g.stroke();
  }
  if (o.glasses) { for (const sg of [-1, 1]) { ell(x + sg * r * .37, y + r * .04, r * .29, r * .24); g.fillStyle = 'rgba(180,210,255,.12)'; g.fill(); g.strokeStyle = OL; g.lineWidth = r * .05; g.stroke(); } line([[x - r * .09, y], [x + r * .09, y]], r * .045, OL); }
  const my = y + r * .6; x += fx * 1.1;
  if (mouth > .05) {
    const mw = r * (.15 + .07 * mouth), mh = r * (.06 + .26 * mouth), mc_ = my + mh * .3;
    ell(x, mc_, mw, mh); g.fillStyle = '#2a0812'; g.fill();
    g.save(); ell(x, mc_, mw, mh); g.clip();
    if (zombie) { g.fillStyle = '#c8c0a8'; for (let k = 0; k < 7; k++) { const tx = x - mw + (k + .5) * mw * 2 / 7; path([[tx - mw * .13, mc_ - mh], [tx + mw * .13, mc_ - mh], [tx + (hash(k) - .5) * mw * .1, mc_ - mh * (.45 + .2 * hash(k + 3))]]); g.closePath(); g.fill(); path([[tx - mw * .12, mc_ + mh], [tx + mw * .12, mc_ + mh], [tx, mc_ + mh * (.5 + .2 * hash(k + 7))]]); g.closePath(); g.fill(); } }
    else { g.fillStyle = '#efe6da'; g.fillRect(x - mw, mc_ - mh, mw * 2, mh * .34); ell(x, mc_ + mh * .85, mw * .7, mh * .45); g.fillStyle = '#b8455a'; g.fill(); }
    g.restore();
    ell(x, mc_, mw, mh); g.strokeStyle = zombie ? '#3a1018' : OL; g.lineWidth = r * .05; g.stroke();
  } else if (smile) { curve([x - r * .2, my - r * .05], [x, my + r * .14], [x + r * .2, my - r * .05], r * .055, '#4a1a22'); curve([x - r * .08, my + r * .13], [x, my + r * .17], [x + r * .08, my + r * .13], r * .03, 'rgba(150,60,60,.5)'); }
  else { const dn = tired * r * .05; g.beginPath(); g.moveTo(x - r * .17, my + dn); g.quadraticCurveTo(x, my - r * .04, x + r * .17, my + dn); g.strokeStyle = zombie ? '#2a1418' : '#4a1a22'; g.lineWidth = r * .05; g.lineCap = 'round'; g.stroke(); curve([x - r * .08, my + r * .08], [x, my + r * .12], [x + r * .08, my + r * .08], r * .03, 'rgba(120,50,50,.45)'); }
  // hair: tousled clumps over the crown, a side-swept fringe, irregular strands, a soft lit edge
  const HP = () => {
    g.beginPath(); g.moveTo(x - r * 1.04, y - r * .02);
    const NB = 9; for (let i = 1; i <= NB; i++) { const a0 = Math.PI * (1 + (i - .5) / NB), a1 = Math.PI * (1 + i / NB), bump = 1.3 + .12 * hash(i * 3.7);
      g.quadraticCurveTo(x + Math.cos(a0) * r * (1.18 + .08 * hash(i)), y - r * .06 + Math.sin(a0) * r * bump, x + Math.cos(a1) * r * 1.05, y - r * .06 + Math.sin(a1) * r * 1.2); }
    g.quadraticCurveTo(x + r * 1.0, y - r * .38, x + r * .82, y - r * .5);
    const F = 7, st = 1.68 / F; for (let i = 0; i < F; i++) { const u0 = .82 - i * st, u2 = u0 - st; g.quadraticCurveTo(x + r * (u0 - .02), y - r * .47, x + r * (u0 - .13 - .05 * hash(i)), y - r * (.37 + .09 * hash(i * 2.3))); g.quadraticCurveTo(x + r * (u2 + .03), y - r * .5, x + r * u2, y - r * .57); }
    g.quadraticCurveTo(x - r * .98, y - r * .42, x - r * 1.04, y - r * .02); g.closePath(); };
  faceExtras(x, y, r, o, skin, hair, lx, t); x -= fx * 1.1;
  if (!o.hairStyle || o.hairStyle === 'tousled') {
  HP(); g.fillStyle = rg(x + lx * r * .35, y - r * .95, r * .1, r * 1.4, [hair[1], hair[0], '#08070c']); g.fill();
  g.save(); HP(); g.clip();
  for (let i = 0; i < 22; i++) { const a = Math.PI * (1.02 + .96 * hash(i * 5.3)), ln = .55 + .35 * hash(i * 2.1), ox = x + r * .08 * Math.cos(i), oy = y - r * 1.05; curve([ox, oy], [ox + Math.cos(a) * r * ln * .55 + r * .1, oy + Math.sin(a) * r * ln * .3 + r * .35], [x + Math.cos(a) * r * (.95 + .1 * hash(i)), y - r * .1 + Math.sin(a) * r * .55], r * (.02 + .02 * hash(i)), `rgba(0,0,5,${.35 + .3 * hash(i + 9)})`); }
  for (let i = 0; i < 9; i++) { const a = Math.PI * (lx < 0 ? 1.12 + .3 * hash(i) : 1.58 + .3 * hash(i)), ox = x + Math.cos(a) * r * .55, oy = y - r * .62 + Math.sin(a) * r * .5; curve([ox, oy], [ox + Math.cos(a) * r * .2, oy + Math.sin(a) * r * .18], [ox + Math.cos(a + .3) * r * .34, oy + Math.sin(a + .3) * r * .3], r * .022, `rgba(150,145,190,${.25 + .2 * hash(i)})`); }
  if (rim) { g.globalAlpha = .45; g.translate(lx * r * .05, 0); HP(); g.lineWidth = r * .07; g.strokeStyle = rim; g.stroke(); }
  g.restore();
  HP(); g.strokeStyle = OL; g.lineWidth = r * .05; g.lineJoin = 'round'; g.stroke();
  } else hairStyle(x, y, r, o, hair, lx, rim, t);
  if (o.cap) cap(x, y, r, o.cap, lx);
  if (tired > .55) for (let k = 0; k < 4; k++) { const a = -2.5 + k * .45; curve([x + Math.cos(a) * r * 1.05, y - r * .1 + Math.sin(a) * r * 1.15], [x + Math.cos(a) * r * 1.32, y - r * .1 + Math.sin(a) * r * 1.38 + Math.sin(t * 2 + k) * 3], [x + Math.cos(a + .22) * r * 1.4, y - r * .1 + Math.sin(a + .22) * r * 1.42], r * .03, hair[0]); }
  if (sweat > 0) for (let i = 0; i < 2; i++) {
    const p = ((t * .4 + i * .5) % 1), sx = x + (i ? .8 : -.76) * r, sy = y - r * .4 + p * r * .7;
    g.save(); g.globalAlpha = sweat * (1 - p); g.beginPath(); g.moveTo(sx, sy - r * .13); g.quadraticCurveTo(sx + r * .08, sy, sx, sy + r * .05); g.quadraticCurveTo(sx - r * .08, sy, sx, sy - r * .13); fs('#a9d8ff', r * .025); circ(sx - r * .02, sy - r * .02, r * .015, '#fff'); g.restore();
  }
  g.restore();
}
// ---------- face variety: beards, age lines, freckles, moles, lipstick, earrings; then the hair styles ----------
function faceExtras(x, y, r, o, skin, hair, lx, t) {
  const my = y + r * .6, dk = 'rgba(30,18,14,';
  if (o.wrinkles) { const a = o.wrinkles; for (let k = 0; k < 3; k++) curve([x - r * .45, y - r * (.42 - k * .1)], [x, y - r * (.5 - k * .1)], [x + r * .45, y - r * (.42 - k * .1)], r * .025, `rgba(110,60,50,${.35 * a})`);
    for (const sg of [-1, 1]) { curve([x + sg * r * .2, y + r * .3], [x + sg * r * .32, y + r * .5], [x + sg * r * .24, y + r * .7], r * .03, `rgba(110,60,50,${.4 * a})`); for (let k = 0; k < 3; k++) line([[x + sg * r * .62, y + r * (-.02 + k * .07)], [x + sg * r * .78, y + r * (-.06 + k * .1)]], r * .02, `rgba(110,60,50,${.35 * a})`); } }
  if (o.freckles) for (let k = 0; k < 14; k++) { const sg = k % 2 ? 1 : -1; circ(x + sg * r * (.32 + .22 * hash(k * 3.1)), y + r * (.22 + .2 * hash(k * 5.3)), r * .022, 'rgba(140,70,40,.55)'); }
  if (o.mole) circ(x + o.mole[0] * r, y + o.mole[1] * r, r * .035, '#3a2018');
  if (o.beard) { const b = o.beard, c = o.beardC || hair[0];
    if (b === 'stubble' || b === 'full') { const x0 = x - clamp(o.turn || 0, -1, 1) * r * .33; g.save(); ell(x0, y + r * .55, r * .78, r * .46); g.clip(); g.beginPath(); g.arc(x0, y, r * .97, 0, TAU); g.clip(); for (let k = 0; k < 160; k++) { const px = x + (hash(k * 1.7) - .5) * r * 1.6, py = y + r * (.3 + .6 * hash(k * 3.3)); circ(px, py, r * .014, b === 'full' ? c : `${dk}.45)`); } g.restore(); }
    if (b === 'full') { g.beginPath(); g.moveTo(x - r * .92, y + r * .1); g.quadraticCurveTo(x - r * .85, y + r * 1.0, x, y + r * 1.12); g.quadraticCurveTo(x + r * .85, y + r * 1.0, x + r * .92, y + r * .1); g.quadraticCurveTo(x + r * .6, y + r * .78, x, y + r * .8); g.quadraticCurveTo(x - r * .6, y + r * .78, x - r * .92, y + r * .1); g.closePath(); fs(c, r * .03); }
    if (b === 'mustache' || b === 'goatee' || b === 'full') { g.beginPath(); g.moveTo(x - r * .3, my - r * .02); g.quadraticCurveTo(x - r * .15, my - r * .2, x, my - r * .12); g.quadraticCurveTo(x + r * .15, my - r * .2, x + r * .3, my - r * .02); g.quadraticCurveTo(x, my - r * .08, x - r * .3, my - r * .02); g.closePath(); fs(c, r * .02); }
    if (b === 'goatee') { ell(x, my + r * .26, r * .17, r * .14); fs(c, r * .02); } }
  if (o.lips && !o.mouth) { const c = o.lips; if (o.smile) curve([x - r * .2, my - r * .05], [x, my + r * .16], [x + r * .2, my - r * .05], r * .085, c); else { ell(x, my, r * .17, r * .065); fs(c, r * .02); } }
  if (o.earrings) for (const sg of [-1, 1]) { circ(x + sg * r * .98, y + r * .42, r * .07, o.earrings); circ(x + sg * r * .98, y + r * .42, r * .07, OL, r * .02); }
}
function hairStyle(x, y, r, o, hair, lx, rim, t) {
  const st = o.hairStyle, fill = () => { g.fillStyle = rg(x + lx * r * .35, y - r * .95, r * .1, r * 1.5, [hair[1], hair[0], '#08070c']); g.fill(); g.strokeStyle = OL; g.lineWidth = r * .05; g.lineJoin = 'round'; g.stroke(); };
  const dome = (top = 1.3, edge = .3) => { g.beginPath(); g.moveTo(x - r * 1.06, y - r * edge + r * .25); g.lineTo(x - r * 1.06, y - r * edge); g.bezierCurveTo(x - r * 1.06, y - r * top, x + r * 1.06, y - r * top, x + r * 1.06, y - r * edge); g.lineTo(x + r * 1.06, y - r * edge + r * .25); };
  if (st === 'buzz') { dome(1.22, .25); g.quadraticCurveTo(x + r * .9, y - r * .62, x, y - r * .66); g.quadraticCurveTo(x - r * .9, y - r * .62, x - r * 1.06, y); g.closePath(); g.save(); g.globalAlpha = .9; fill(); g.restore();
    for (let k = 0; k < 60; k++) { const a = Math.PI * (1.05 + .9 * hash(k)), d = .7 + .3 * hash(k + 1); circ(x + Math.cos(a) * r * d, y - r * .3 + Math.sin(a) * r * d * .85, r * .02, 'rgba(255,255,255,.08)'); } }
  else if (st === 'bald') { for (const sg of [-1, 1]) { g.beginPath(); g.moveTo(x + sg * r * .9, y - r * .35); g.quadraticCurveTo(x + sg * r * 1.12, y - r * .1, x + sg * r * 1.0, y + r * .2); g.lineTo(x + sg * r * .9, y + r * .15); g.quadraticCurveTo(x + sg * r * 1.0, y - r * .1, x + sg * r * .82, y - r * .3); g.closePath(); fill(); }
    ell(x - lx * -r * .3, y - r * .72, r * .22, r * .1, -.4); g.fillStyle = 'rgba(255,255,255,.35)'; g.fill(); }
  else if (st === 'parted' || st === 'ponytail' || st === 'bun') { dome(1.32, .3); g.quadraticCurveTo(x + r * .7, y - r * .78, x - r * .2, y - r * .74); g.quadraticCurveTo(x - r * .85, y - r * .6, x - r * .95, y + r * .1); g.closePath(); fill();
    for (let k = 0; k < 8; k++) curve([x - r * .25, y - r * 1.0], [x + r * (.1 + k * .1), y - r * .95], [x + r * (.3 + k * .09), y - r * .6], r * .02, 'rgba(255,255,255,.12)');
    if (st === 'ponytail') { circ(x + r * .95, y - r * .55, r * .14, o.tie || '#d84a6a'); g.beginPath(); g.moveTo(x + r * 1.0, y - r * .5); g.quadraticCurveTo(x + r * 1.45, y - r * .2, x + r * 1.25, y + r * .5); g.quadraticCurveTo(x + r * 1.1, y, x + r * .95, y - r * .4); g.closePath(); fill(); }
    if (st === 'bun') { circ(x, y - r * 1.32, r * .34, hair[1]); circ(x, y - r * 1.32, r * .34, OL, r * .05); curve([x - r * .2, y - r * 1.4], [x, y - r * 1.2], [x + r * .22, y - r * 1.36], r * .03, 'rgba(255,255,255,.2)'); } }
  else if (st === 'spiky') { g.beginPath(); g.moveTo(x - r * 1.06, y - r * .05); const N = 9; for (let k = 0; k <= N; k++) { const a = Math.PI * (1 + k / N), tip = 1.45 + .15 * hash(k); g.lineTo(x + Math.cos(a - .1) * r * 1.05, y - r * .25 + Math.sin(a - .1) * r * 1.0); g.lineTo(x + Math.cos(a) * r * tip, y - r * .25 + Math.sin(a) * r * tip); }
    g.lineTo(x + r * 1.06, y - r * .05); g.quadraticCurveTo(x + r * .6, y - r * .55, x, y - r * .62); g.quadraticCurveTo(x - r * .6, y - r * .55, x - r * 1.06, y - r * .05); g.closePath(); fill(); }
  else if (st === 'curly') { for (let k = 0; k < 15; k++) { const a = Math.PI * (.92 + 1.16 * k / 14), d = 1.02 + .08 * hash(k); circ(x + Math.cos(a) * r * d, y - r * .2 + Math.sin(a) * r * d * .95, r * (.28 + .05 * hash(k + 3)), hair[k % 2]); circ(x + Math.cos(a) * r * d, y - r * .2 + Math.sin(a) * r * d * .95, r * (.28 + .05 * hash(k + 3)), OL, r * .03); }
    for (let k = 0; k < 7; k++) { circ(x - r * .7 + k * r * .23, y - r * .62 - (k % 2) * r * .06, r * .2, hair[1]); circ(x - r * .7 + k * r * .23, y - r * .62 - (k % 2) * r * .06, r * .2, OL, r * .03); } }
  else if (st === 'long' || st === 'bangs' || st === 'pigtails') { const len = st === 'long' ? 1.25 : .85;
    for (const sg of [-1, 1]) { g.beginPath(); g.moveTo(x + sg * r * .7, y - r * .7); g.quadraticCurveTo(x + sg * r * 1.25, y - r * .2, x + sg * r * 1.18, y + r * len); g.lineTo(x + sg * r * .9, y + r * len); g.quadraticCurveTo(x + sg * r * .98, y - r * .1, x + sg * r * .62, y - r * .45); g.closePath(); fill(); }
    dome(1.32, .3); if (st === 'long') { g.quadraticCurveTo(x + r * .4, y - r * .9, x, y - r * .78); g.quadraticCurveTo(x - r * .4, y - r * .9, x - r * 1.06, y); }
    else { g.lineTo(x + r * .8, y - r * .38); for (let k = 0; k < 6; k++) { g.lineTo(x + r * (.8 - (k + .5) * .27), y - r * .3); g.lineTo(x + r * (.8 - (k + 1) * .27), y - r * .4); } g.lineTo(x - r * 1.06, y); }
    g.closePath(); fill(); if (st === 'pigtails') for (const sg of [-1, 1]) { circ(x + sg * r * 1.2, y + r * .05, r * .12, o.tie || '#e84a5a'); ell(x + sg * r * 1.38, y + r * .4, r * .22, r * .42, sg * .3); fill(); } }
}
// a cap (the guard's): a dome over the hair, a brim and a badge (back = no brim or badge)
function cap(x, y, r, cc, lx, back = 0) {
  g.beginPath(); g.ellipse(x, y - r * .42, r * 1.08, r * .72, 0, Math.PI, TAU); g.closePath(); fs(lg(x - r, 0, x + r, 0, lx < 0 ? cc : [cc[2], cc[1], cc[0]]), r * .05);
  if (back) return; ell(x, y - r * .4, r * 1.14, r * .16); fs(cc[2], r * .04); circ(x, y - r * .74, r * .13, '#d9b45a'); circ(x, y - r * .74, r * .13, OL, r * .03);
}
// a person in profile. dir 1 faces right, -1 left. walk = phase (null stands). arms: swing | carry | point | down
function personSide(x, y, h, o = {}) {
  const { t = 0, walk = null, dir = 1, hood = HOODC, legs = JEANC, skin = SKIN, hair = HAIRC, lean = 0, arms = 'swing', ground = 1, rim = null } = o;
  const ph = walk === null ? 0 : walk, sw = walk === null ? 0 : Math.sin(ph), bob = walk === null ? 0 : Math.abs(Math.sin(ph)) * h * .018;
  const br = Math.sin(t * 2.1) * h * .004;
  g.save(); g.translate(x, y); g.scale(dir, 1);
  if (ground) { g.save(); g.scale(dir, 1); cshadow(0, 0, h * .16, h * .025, .55); g.restore(); }
  const hip = [lean * h * .03, -h * .44 + bob], sh = [hip[0] + lean * h * .06 + h * .01, -h * .73 + bob - br], hc = [sh[0] + h * .03 + lean * h * .04, -h * .865 + bob - br];
  const lw = h * .055, far = (c) => c.map(v => mixHexB(v, '#000000', .28));
  const leg = (s1, cols) => { const a = s1 * .5, kneeBend = Math.max(0, -Math.sin(ph * 1 + (s1 > 0 ? 0 : Math.PI))) * .7 * (walk === null ? 0 : 1);
    const k = [hip[0] + Math.sin(a) * h * .22, hip[1] + Math.cos(a) * h * .22], f = [k[0] + Math.sin(a - kneeBend) * h * .22, k[1] + Math.cos(a - kneeBend) * h * .22];
    const fy = Math.min(0, f[1]); limb([hip, k, [f[0], fy]], lw * 1.2, cols, 1); g.save(); g.translate(f[0] + h * .02, fy); rr(-h * .035, -h * .035, h * .1, h * .04, h * .015); fs('#2a2c3a', h * .005); g.restore(); };
  leg(-sw * .55, far(legs)); leg(sw * .55, legs);
  const arm = (s1, cols) => { let e, hd; const a0 = [sh[0], sh[1] + h * .04];
    if (arms === 'point' && s1 > 0) { e = [a0[0] + h * .14, a0[1] - h * .02]; hd = [a0[0] + h * .28, a0[1] - h * .05]; }
    else if (arms === 'carry' && s1 > 0) { e = [a0[0] + h * .08, a0[1] + h * .12]; hd = [a0[0] + h * .17, a0[1] + h * .08]; }
    else { const a = (arms === 'down' ? 0 : -s1 * sw * .6); e = [a0[0] + Math.sin(a) * h * .15, a0[1] + Math.cos(a) * h * .15]; hd = [e[0] + Math.sin(a - .25) * h * .14, e[1] + Math.cos(a - .25) * h * .14]; }
    limb([a0, e, hd], lw * .95, cols, 1); hand(hd[0], hd[1], h * .03, Math.atan2(hd[1] - e[1], hd[0] - e[0]), { sg: 1, skin }); };
  arm(-1, far(hood));
  // torso in profile: a rounded slab, chest forward, back curve, hood fold at the neck
  const P = () => { g.beginPath(); g.moveTo(sh[0] - h * .07, sh[1] - h * .01); g.quadraticCurveTo(sh[0] + h * .02, sh[1] - h * .035, sh[0] + h * .085, sh[1] + h * .02); g.quadraticCurveTo(sh[0] + h * .1, sh[1] + h * .16, hip[0] + h * .075, hip[1] + h * .04);
    g.lineTo(hip[0] - h * .08, hip[1] + h * .05); g.quadraticCurveTo(sh[0] - h * .11, sh[1] + h * .16, sh[0] - h * .07, sh[1] - h * .01); g.closePath(); };
  shape(P, sh[0] - h * .1, sh[0] + h * .1, hood, { lx: 1, rim, rw: h * .011, ol: h * .008 });
  g.save(); P(); g.clip(); g.fillStyle = 'rgba(0,0,10,.2)'; g.fillRect(hip[0] - h * .15, hip[1] + h * .01, h * .3, h * .06); curve([sh[0] - h * .02, sh[1] + h * .06], [sh[0] + h * .03, sh[1] + h * .14], [sh[0] - h * .01, hip[1] - h * .02], h * .005, 'rgba(0,0,10,.3)'); g.restore();
  ell(sh[0] - h * .03, sh[1] + h * .005, h * .07, h * .04, -.3); fs(hood[2], h * .006);
  rr(sh[0] - h * .005, sh[1] - h * .06, h * .05, h * .07, h * .015); g.fillStyle = skin[2]; g.fill();
  sideHead(hc[0], hc[1], h * (o.headK || .14), { ...o, skin, hair, t });
  arm(1, hood);
  g.restore();
}
function mixHexB(a, b, u) { const p = q => q[0] === '#' ? [1, 3, 5].map(i => parseInt(q.slice(i, i + 2), 16)) : q.match(/\d+/g).map(Number); const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * u)).join(',')})`; }
// a head in profile facing +x: skull, brow, nose, lips, chin, one eye, an ear, the hair by style
function sideHead(x, y, r, o = {}) {
  const { skin = SKIN, hair = HAIRC, t = 0, eyes = 'open', smile = 0, mouth = 0 } = o, hs = o.hairStyle || 'tousled';
  const S = () => { g.beginPath(); g.moveTo(x - r * .9, y - r * .1); g.bezierCurveTo(x - r * .95, y - r * .95, x + r * .55, y - r * 1.15, x + r * .82, y - r * .35);
    g.quadraticCurveTo(x + r * .9, y - r * .12, x + r * .86, y - r * .02); g.lineTo(x + r * 1.06, y + r * .22); g.quadraticCurveTo(x + r * 1.04, y + r * .3, x + r * .9, y + r * .32);
    g.quadraticCurveTo(x + r * .94, y + r * .45, x + r * .9, y + r * .52); g.quadraticCurveTo(x + r * .96, y + r * .62, x + r * .86, y + r * .72); g.quadraticCurveTo(x + r * .7, y + r * .98, x + r * .2, y + r * .9);
    g.quadraticCurveTo(x - r * .1, y + r * 1.05, x - r * .3, y + r * .7); g.bezierCurveTo(x - r * .7, y + r * .6, x - r * .9, y + r * .35, x - r * .9, y - r * .1); g.closePath(); };
  S(); g.fillStyle = rg(x + r * .4, y - r * .4, r * .1, r * 1.4, [skin[0], skin[1], skin[2]]); g.fill(); S(); g.strokeStyle = OL; g.lineWidth = r * .055; g.lineJoin = 'round'; g.stroke();
  ell(x - r * .18, y + r * .12, r * .17, r * .24); fs(skin[1], r * .045); curve([x - r * .2, y], [x - r * .1, y + r * .12], [x - r * .2, y + r * .26], r * .035, 'rgba(90,40,40,.6)');
  const ex = x + r * .55, ey = y - r * .02; if (eyes === 'shut') curve([ex - r * .1, ey], [ex, ey + r * .06], [ex + r * .08, ey], r * .04, OL);
  else { ell(ex, ey, r * .1, r * .13); fs('#f7f2eb', r * .03); circ(ex + r * .04, ey, r * .065, '#3a2416'); circ(ex + r * .05, ey, r * .03, '#050305'); circ(ex + r * .02, ey - r * .03, r * .02, '#fff'); }
  line([[ex - r * .14, ey - r * .2 - (o.sad ? r * .05 : 0)], [ex + r * .12, ey - r * .22]], r * .07 * (o.browW || 1), o.browC || hair[0]);
  if (smile) curve([x + r * .74, y + r * .55], [x + r * .82, y + r * .62], [x + r * .9, y + r * .55], r * .04, '#4a1a22');
  else if (mouth > .05) { ell(x + r * .86, y + r * .56, r * .06, r * .04 + r * .1 * mouth); g.fillStyle = '#2a0812'; g.fill(); }
  else line([[x + r * .76, y + r * .56], [x + r * .9, y + r * .55]], r * .04, '#4a1a22');
  if (o.beard === 'stubble' || o.beard === 'full') { g.save(); S(); g.clip(); for (let k = 0; k < 70; k++) circ(x + r * (.1 + .8 * hash(k * 2.1)), y + r * (.45 + .45 * hash(k * 3.7)), r * .014, o.beard === 'full' ? hair[0] : 'rgba(30,18,14,.45)'); g.restore(); }
  if (o.beard === 'mustache' || o.beard === 'full') { rr(x + r * .7, y + r * .44, r * .24, r * .07, r * .03); fs(o.beardC || hair[0], r * .015); }
  if (o.glasses) { ell(ex + r * .02, ey, r * .17, r * .14); g.strokeStyle = OL; g.lineWidth = r * .045; g.stroke(); line([[ex - r * .15, ey - r * .02], [x - r * .1, y - r * .05]], r * .04, OL); }
  if (hs === 'bald') { g.beginPath(); g.moveTo(x - r * .85, y + r * .05); g.quadraticCurveTo(x - r * .95, y - r * .2, x - r * .6, y - r * .3); g.lineTo(x - r * .55, y - r * .15); g.closePath(); g.fillStyle = hair[1]; g.fill(); return; }
  const top = hs === 'buzz' ? .92 : 1.12;
  g.beginPath(); g.moveTo(x - r * .95, y + (hs === 'long' ? r * 1.0 : r * .2)); g.bezierCurveTo(x - r * 1.1, y - r * top, x + r * .55, y - r * (top + .2), x + r * .8, y - r * .42);
  if (hs === 'buzz') g.quadraticCurveTo(x + r * .3, y - r * .6, x - r * .3, y - r * .1); else if (hs === 'spiky') { for (let k = 0; k < 5; k++) { g.lineTo(x + r * (.6 - k * .25), y - r * (.75 + .3 * (k % 2))); } g.lineTo(x - r * .3, y - r * .2); }
  else { g.quadraticCurveTo(x + r * .55, y - r * .55, x + r * .35, y - r * .45); g.quadraticCurveTo(x + r * .05, y - r * .35, x - r * .35, y - r * .2); }
  g.quadraticCurveTo(x - r * .6, y + r * .1, x - r * (hs === 'long' ? .5 : .62), y + (hs === 'long' ? r * 1.0 : r * .35)); g.closePath();
  g.fillStyle = rg(x, y - r * .8, r * .1, r * 1.4, [hair[1], hair[0], '#08070c']); g.fill(); g.strokeStyle = OL; g.lineWidth = r * .05; g.stroke();
  for (let k = 0; k < 6; k++) curve([x - r * .6 + k * r * .2, y - r * .9], [x - r * .3 + k * r * .2, y - r * .6], [x - r * .5 + k * r * .18, y - r * .3], r * .02, 'rgba(255,255,255,.1)');
  if (hs === 'bun' || hs === 'ponytail') { circ(x - r * .95, y - r * .45, r * .3, hair[1]); circ(x - r * .95, y - r * .45, r * .3, OL, r * .05); if (hs === 'ponytail') { curve([x - r * 1.1, y - r * .4], [x - r * 1.45, y], [x - r * 1.2, y + r * .6], r * .25, hair[0]); } }
  if (hs === 'curly') for (let k = 0; k < 8; k++) { const a = Math.PI * (1.1 + .8 * k / 7); circ(x - r * .1 + Math.cos(a) * r * .9, y - r * .3 + Math.sin(a) * r * .8, r * .25, hair[k % 2]); }
  if (o.cap) { g.beginPath(); g.ellipse(x - r * .05, y - r * .45, r * 1.0, r * .62, 0, Math.PI, TAU); g.closePath(); fs(o.cap[1], r * .05); rr(x + r * .6, y - r * .5, r * .55, r * .1, r * .05); fs(o.cap[2], r * .04); }
}
// a person, front view. (x, y) = feet. outfit hoodie | shirt (white shirt + tie). arms: down | out | phone | reach | rub | up.
// sit 0..1, walk = phase or null, slump 0..1 (head bowed), bandage = a bloody bandage on the right hand, longHair, twitch (fingers)
function person(x, y, h, o = {}) {
  if (o.t !== undefined && !o.noBlink && (!o.eyes || o.eyes === 'open')) { const bp = (o.t * .31 + hash(x * .013 + h * .007)) % 1; if (bp < .035) o = { ...o, eyes: 'shut' }; }
  if (o.t !== undefined && o.sway === undefined && o.walk == null) o = { ...o, sway: .25 * Math.sin(o.t * .9 + x * .01) };
  const { t = 0, walk = null, arms = 'down', sit = 0, sway = 0, hood = HOODC, lx = -1, rim = null, ground = 1, skin = SKIN, outfit = 'hoodie', slump = 0, bandage = 0, longHair = 0, legs = JEANC, twitch = 0, zombie = 0 } = o;
  const bk = o.back, lw = h * .052, sw = walk === null ? 0 : Math.sin(walk), bob = walk === null ? 0 : Math.abs(Math.cos(walk)) * h * .012, br = zombie ? 0 : Math.sin(t * 2.1) * h * .004;
  const hip = [x, y - h * .42 + sit * h * .16 - bob], neck = [x + sway * h * .04, y - h * .71 - bob + sit * h * .1 - br], hc = [x + sway * h * .09, y - h * .855 - bob + sit * h * .1 - br + slump * h * .05];
  if (ground) cshadow(x, y, h * .2, h * .028, .6);
  for (const sg of [-1, 1]) {
    let k, f;
    if (sit) { k = [x + sg * h * .1, hip[1] + h * .06]; f = [x + sg * h * .12, hip[1] + h * .3]; }
    else { f = [x + sg * h * .07 + sg * sw * h * .1, y - Math.max(0, -sg * sw) * h * .03]; k = [(hip[0] + f[0]) / 2 + sg * h * .015, (hip[1] + f[1]) / 2]; }
    limb([[hip[0] + sg * h * .055, hip[1]], k, f], lw * 1.2, legs, lx);
    line([[k[0] - h * .02, k[1]], [k[0] + h * .02, k[1] + h * .01]], h * .004, 'rgba(0,0,10,.35)');
    shoe(f[0] + sg * h * .012, f[1], h * .05, outfit === 'shirt' ? ['#3a2a22', '#140c08'] : undefined);
  }
  if (outfit === 'hoodie') { ell(neck[0], neck[1] + h * .012, h * .105, h * .05); fs(hood[2], h * .007); }
  rr(neck[0] - h * .032, neck[1] - h * .05, h * .064, h * .08, h * .02); g.fillStyle = skin[2]; g.fill();
  const P = () => { g.beginPath(); g.moveTo(neck[0] - h * .125, neck[1] + h * .03); g.quadraticCurveTo(neck[0], neck[1] - h * .025, neck[0] + h * .125, neck[1] + h * .03); g.quadraticCurveTo(neck[0] + h * .15, neck[1] + h * .06, hip[0] + h * .13, hip[1] + h * .02); g.lineTo(hip[0] + h * .125, hip[1] + h * .05); g.quadraticCurveTo(hip[0], hip[1] + h * .075, hip[0] - h * .125, hip[1] + h * .05); g.lineTo(hip[0] - h * .13, hip[1] + h * .02); g.quadraticCurveTo(neck[0] - h * .15, neck[1] + h * .06, neck[0] - h * .125, neck[1] + h * .03); g.closePath(); };
  shape(P, x - h * .15, x + h * .15, hood, { lx, rim, rw: h * .011, ol: h * .008 });
  g.save(); P(); g.clip();
  for (const sg of [-1, 1]) curve([neck[0] + sg * h * .1, neck[1] + h * .08], [neck[0] + sg * h * .05, neck[1] + h * .16], [neck[0] + sg * h * .085, neck[1] + h * .24], h * .006, 'rgba(0,0,10,.35)');
  curve([x - h * .06, hip[1] - h * .02], [x, hip[1] - h * .035], [x + h * .07, hip[1] - h * .015], h * .005, 'rgba(0,0,10,.3)');
  if (outfit === 'hoodie') {
    if (bk) { for (const sg of [-1, 1]) curve([x + sg * h * .02, neck[1] + h * .1], [x + sg * h * .05, neck[1] + h * .2], [x + sg * h * .03, hip[1] - h * .03], h * .004, 'rgba(0,0,10,.25)'); }
    g.fillStyle = 'rgba(0,0,10,.22)'; g.fillRect(x - h * .2, hip[1] + h * .015, h * .4, h * .07);
    for (let k = -10; k <= 10; k++) line([[x + k * h * .012, hip[1] + h * .02], [x + k * h * .012, hip[1] + h * .07]], h * .002, 'rgba(0,0,10,.25)');
    if (!bk) { g.beginPath(); g.moveTo(x - h * .085, hip[1] - h * .095); g.lineTo(x + h * .085, hip[1] - h * .095); g.lineTo(x + h * .1, hip[1] - h * .01); g.lineTo(x - h * .1, hip[1] - h * .01); g.closePath(); g.fillStyle = 'rgba(0,0,10,.12)'; g.fill(); g.strokeStyle = 'rgba(0,0,10,.45)'; g.lineWidth = h * .004; g.stroke(); }
  } else {
    if (!bk) for (let k = 0; k < 5; k++) circ(neck[0] + h * .004, neck[1] + h * (.09 + k * .05), h * .005, 'rgba(0,0,0,.35)');
    if (zombie) for (let k = 0; k < 6; k++) { ell(x + (hash(k * 3.1) - .5) * h * .2, neck[1] + h * (.06 + .2 * hash(k * 1.7)), h * (.012 + .02 * hash(k)), h * (.01 + .03 * hash(k + 2)), k); g.fillStyle = `rgba(110,10,20,${.5 + .3 * hash(k)})`; g.fill(); }
    g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x - h * .2, hip[1] + h * .01, h * .4, h * .02);
  }
  g.restore();
  if (bk) { if (outfit === 'hoodie') { ell(neck[0], neck[1] + h * .045, h * .09, h * .062); fs(lg(neck[0] - h * .09, 0, neck[0] + h * .09, 0, hood), h * .006); } else { rr(neck[0] - h * .05, neck[1] + h * .005, h * .1, h * .03, h * .01); fs(SHIRT[1], h * .004); } }
  else if (outfit === 'hoodie') for (const sg of [-1, 1]) { const a = [neck[0] + sg * h * .025, neck[1] + h * .035], b = [neck[0] + sg * h * .032 + Math.sin(t * 2 + sg) * h * .003, neck[1] + h * .13]; line([a, b], h * .006, '#d8d4cc'); rr(b[0] - h * .004, b[1], h * .008, h * .016, h * .003); g.fillStyle = '#9a968e'; g.fill(); }
  else { for (const sg of [-1, 1]) { path([[neck[0], neck[1] + h * .035], [neck[0] + sg * h * .06, neck[1] + h * .005], [neck[0] + sg * h * .045, neck[1] + h * .06]]); g.closePath(); fs(SHIRT[0], h * .005); }
    path([[neck[0] - h * .014, neck[1] + h * .045], [neck[0] + h * .014, neck[1] + h * .045], [neck[0] + h * .022 + sway * h * .01, neck[1] + h * .2], [neck[0] + sway * h * .01, neck[1] + h * .23], [neck[0] - h * .022 + sway * h * .01, neck[1] + h * .2]]); g.closePath(); fs(lg(neck[0] - h * .02, 0, neck[0] + h * .02, 0, ['#8a2a34', '#4a1018']), h * .004); }
  const shs = [[neck[0] - h * .115, neck[1] + h * .06], [neck[0] + h * .115, neck[1] + h * .06]], wv = Math.sin(t * 7) * h * .02;
  const drawArms = () => [-1, 1].forEach((sg, i) => {
    const s0 = shs[i]; let e, hd;
    if (arms === 'out') { e = [s0[0] + sg * h * .15, s0[1] + h * .03 + sg * wv]; hd = [s0[0] + sg * h * .3, s0[1] - h * .01 + sg * wv * 1.5]; }
    else if (arms === 'reach') { const r2 = Math.sin(t * 3 + sg) * h * .015; e = [s0[0] + sg * h * .1, s0[1] - h * .02 + r2]; hd = [s0[0] + sg * h * .18, s0[1] - h * .1 + r2]; }
    else if (arms === 'phone' && sg > 0) { e = [s0[0] + h * .1, s0[1] + h * .13]; hd = [hc[0] + h * .12, hc[1] + h * .03]; }
    else if (arms === 'up') { e = [s0[0] + sg * h * .1, s0[1] - h * .13]; hd = [s0[0] + sg * h * .08, s0[1] - h * .3]; }
    else if (arms === 'rub') { e = [s0[0] + sg * h * .09, s0[1] + h * .08]; hd = [hc[0] + sg * h * .055, hc[1] + h * .02]; }
    else if (arms === 'offer' && sg > 0) { e = [s0[0] + h * .13, s0[1] + h * .07]; hd = [s0[0] + h * .27, s0[1] + h * .05]; }
    else if (arms === 'shh' && sg > 0) { e = [s0[0] + h * .07, s0[1] + h * .15]; hd = [hc[0] + h * .02, hc[1] + h * .07]; }
    else if (arms === 'oath') { if (sg < 0) { e = [s0[0] - h * .12, s0[1] - h * .02]; hd = [s0[0] - h * .12, s0[1] - h * .21]; } else { e = [s0[0] + h * .03, s0[1] + h * .15]; hd = [s0[0] - h * .03, s0[1] + h * .24]; } }   // right hand up, left hand on the Bible
    else if (arms === 'lap') { e = [s0[0] + sg * h * .05, s0[1] + h * .15]; hd = [x + sg * h * .07, hip[1] + h * .02]; }
    else { const s2 = walk === null ? 0 : -sg * sw; e = [s0[0] + sg * h * .04 + s2 * h * .05, s0[1] + h * .15]; hd = [s0[0] + sg * h * .05 + s2 * h * .1, s0[1] + h * .3]; }
    limb([s0, e, hd], lw, hood, lx);
    const dx = hd[0] - e[0], dy = hd[1] - e[1], d = Math.hypot(dx, dy) || 1, c0 = [hd[0] - dx / d * h * .028, hd[1] - dy / d * h * .028];
    line([c0, hd], lw + 5, OL); line([c0, hd], lw * .92, hood[outfit === 'shirt' ? 0 : 2]);
    const hx_ = hd[0] + dx / d * h * .015, hy_ = hd[1] + dy / d * h * .015;
    hand(hx_, hy_, h * .03, Math.atan2(dy, dx), { sg: sg * (dy > 0 ? 1 : -1), skin, twitch: sg > 0 ? twitch : 0 });
    if (bandage && sg > 0) { g.save(); g.translate(hx_, hy_); g.rotate(Math.atan2(dy, dx)); for (let k = 0; k < 3; k++) { rr(-h * .025 + k * h * .012, -h * .03, h * .014, h * .06, h * .005); fs(k === 1 ? '#d8d2c4' : '#ece6da', h * .003); } ell(h * .004, -h * .006, h * .016, h * .013); g.fillStyle = 'rgba(150,10,25,.85)'; g.fill(); g.restore(); }
    if (arms === 'phone' && sg > 0) { rr(hx_ - h * .02, hy_ - h * .05, h * .04, h * .075, h * .008); fs('#15161f', h * .004); }
  });
  if (arms !== 'rub' && arms !== 'shh') drawArms();
  if (longHair) { rr(hc[0] - h * .155, hc[1] - h * .08, h * .31, h * .27, h * .1); g.fillStyle = lg(0, hc[1] - h * .08, 0, hc[1] + h * .19, [o.hair ? o.hair[1] : HAIRC[1], '#08070c']); g.fill(); g.strokeStyle = OL; g.lineWidth = h * .006; g.stroke(); }
  if (slump > 0) {
    g.save(); g.translate(hc[0], hc[1]); g.scale(1, 1 - .16 * slump); face(0, 0, h * (o.headK || .14), { ...o, lx, rim, eyes: slump > .5 ? 'shut' : o.eyes });
    g.fillStyle = lg(0, -h * .04, 0, h * .14, ['rgba(5,6,12,0)', `rgba(5,6,12,${.85 * slump})`]); g.beginPath(); g.ellipse(0, h * .02, h * .145, h * .14, 0, 0, TAU); g.fill(); g.restore();
  } else if (o.croc) crocHead(hc[0], hc[1], h * .14, { ...o, lx, rim }); else face(hc[0], hc[1], h * (o.headK || .14), { ...o, lx, rim });
  if (arms === 'rub' || arms === 'shh') drawArms();
}
// a passenger running past: a solid silhouette with a lit edge, seen from the side
function runner(x, y, h, ph, o = {}) {
  const { col = '#0b0d16', rim = 'rgba(205,245,228,.55)', dir = -1, lean = .22, alpha = 1 } = o; if (alpha <= 0) return;
  const s = Math.sin(ph);
  const draw = (c, ox, oy) => {
    g.save(); g.translate(x + ox, y + oy); g.scale(dir, 1); g.strokeStyle = c; g.fillStyle = c; g.lineCap = 'round'; g.lineJoin = 'round';
    const hip = [0, -h * .47], sh = [h * lean * .4, -h * .78];
    for (const sg of [-1, 1]) { const a = sg * s * .75, k = [hip[0] + Math.sin(a) * h * .24, hip[1] + Math.cos(a) * h * .24], f = [k[0] + Math.sin(a - .6 - Math.max(0, sg * s) * .9) * h * .25, k[1] + Math.cos(a - .6) * h * .25]; g.lineWidth = h * .075; path([hip, k, f]); g.stroke(); g.lineWidth = h * .06; path([f, [f[0] + h * .07, f[1]]]); g.stroke(); }
    path([[sh[0] - h * .09, sh[1] - h * .02], [sh[0] + h * .08, sh[1]], [hip[0] + h * .08, hip[1] + h * .04], [hip[0] - h * .1, hip[1] + h * .04]]); g.closePath(); g.fill();
    for (const sg of [-1, 1]) { const a = -sg * s * .9, e = [sh[0] + Math.sin(a) * h * .16, sh[1] + Math.cos(a) * h * .16], hd = [e[0] + Math.sin(a + 1.2) * h * .15, e[1] + Math.cos(a + 1.2) * h * .12]; g.lineWidth = h * .058; path([sh, e, hd]); g.stroke(); }
    circ(sh[0] + h * .05, sh[1] - h * .1, h * .075, c);
    g.restore();
  };
  g.save(); g.globalAlpha *= alpha; if (rim) draw(rim, -3, -2); draw(col, 0, 0); g.restore();
}
// a zombie shuffling: hunched silhouette, arms forward, pale eyes
function shambler(x, y, h, t, o = {}) {
  const { col = '#0a0a10', eyes = 1, alpha = 1, rim = null, ph = 0 } = o; if (alpha <= 0) return;
  const sw = Math.sin(t * 2.2 + ph), tilt = .2 + .08 * Math.sin(t * 1.3 + ph);
  const draw = (c, ox, oy) => {
    g.save(); g.translate(x + ox, y + oy); g.fillStyle = c; g.strokeStyle = c; g.lineCap = 'round';
    for (const sg of [-1, 1]) { g.lineWidth = h * .075; path([[sg * h * .05, -h * .46], [sg * h * .07 + sg * sw * h * .03, -h * .24], [sg * h * .08 + sg * sw * h * .05, 0]]); g.stroke(); }
    path([[-h * .13, -h * .78], [h * .13, -h * .76], [h * .1, -h * .44], [-h * .11, -h * .44]]); g.closePath(); g.fill();
    for (const sg of [-1, 1]) { g.lineWidth = h * .055; path([[sg * h * .12, -h * .74], [sg * h * .16, -h * .62 + sg * sw * h * .02], [sg * h * .12, -h * .55 - h * .06]]); g.stroke(); }
    g.save(); g.translate(0, -h * .86); g.rotate(tilt); ell(0, 0, h * .075, h * .085); g.fill(); for (let k = 0; k < 5; k++) { g.lineWidth = h * .01; path([[-h * .06 + k * h * .03, -h * .06], [-h * .07 + k * h * .03 + Math.sin(t + k) * h * .01, h * .04]]); g.stroke(); } g.restore();
    g.restore();
  };
  g.save(); g.globalAlpha *= alpha; if (rim) draw(rim, -3, -2); draw(col, 0, 0);
  if (eyes > 0) for (const sg of [-1, 1]) { const ex = x + Math.cos(tilt) * sg * h * .028 - Math.sin(tilt) * 0, ey = y - h * .87 + sg * tilt * h * .028; glow(ex, ey, h * .05, '230,240,220', .5 * eyes); circ(ex, ey, h * .009, '#f0f4e8'); }
  g.restore();
}

// ---------- overlays: the frame-1 title, the counter, the stat cards, name tags ----------
function glass(x, y, w, h, r, border, bw = 4, glowc = null) {
  rr(x, y, w, h, r); g.fillStyle = 'rgba(8,10,22,.78)'; g.fill();
  g.save(); if (glowc) { g.shadowColor = glowc; g.shadowBlur = 26; } rr(x, y, w, h, r); g.strokeStyle = border; g.lineWidth = bw; g.stroke(); g.restore();
  rr(x + bw, y + bw, w - 2 * bw, h * .45, r * .8); g.fillStyle = 'rgba(255,255,255,.04)'; g.fill();
}
function title(t, a = 1) {
  if (a <= 0) return; reset(); g.globalAlpha = a; const k = 1 + .015 * Math.sin(t * 3);
  g.save(); g.translate(CX, 300); g.scale(k, k);
  glass(-480, -150, 960, 300, 36, 'rgba(255,179,87,.55)', 3, 'rgba(255,179,87,.6)');
  g.font = '90px Anton'; const s1 = Math.min(1, 880 / g.measureText(TX.t1).width); g.font = '150px Anton'; const s2 = Math.min(1, 880 / g.measureText(TX.t2).width);
  g.save(); g.translate(0, -62); g.scale(s1, s1); text(TX.t1, 0, 0, 90, '#f4f1ea', 'Anton', 'center', 12); g.restore();
  g.save(); g.translate(0, 62); g.scale(s2, s2); g.shadowColor = 'rgba(255,60,80,.9)'; g.shadowBlur = 34; text(TX.t2, 0, 0, 150, '#ff5068', 'Anton', 'center', 14); g.restore();
  g.restore(); g.globalAlpha = 1;
}
const STATC = [[AMB, C.amb], [RED, C.red], [PUR, C.pur], [CYAN, C.cyan], [GRN, C.grn], [MAG, C.mag], [AMB, C.amb], [CYAN, C.cyan]];
function statCard(t) {
  let i = -1;
  TL.lines.forEach((l, k) => { if (!l.stat) return; i++; const nx = TL.lines[k + 1], end = nx ? nx.t0 : TL.dur; if (t >= l.t0 && t < end) draw(l, i); });
  function draw(l, idx) {
    const p = t - l.t0, k = back(seg(p, .05, .35), 1.8), [lab, big, src] = l.stat, [col, rgbc] = STATC[idx % STATC.length];
    reset(); g.save(); g.translate(CX, 380); g.scale(k, k); g.globalAlpha = clamp(seg(p, .05, .2) * 1.5);
    glass(-450, -105, 900, 210, 26, `rgba(${rgbc},.7)`, 3, `rgba(${rgbc},.6)`);
    rr(-450, -105, 12, 210, [26, 0, 0, 26]); g.fillStyle = col; g.fill();
    text(lab, 8, -62, 38, '#c9cde0', 'Anton');
    g.font = '96px Anton'; const sc = Math.min(1, 800 / g.measureText(big).width) * lerp(1.18, 1, eo(seg(p, .2, .5)));
    g.save(); g.translate(8, 12); g.scale(sc, sc); g.shadowColor = `rgba(${rgbc},.9)`; g.shadowBlur = 30; text(big, 0, 0, 96, col, 'Anton'); g.restore();
    g.font = '500 27px sans-serif'; g.fillStyle = '#8f95ad'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(src, 8, 76);
    g.restore();
  }
}
function tag(s, x, y, col, rgbc, k = 1) {
  if (k <= 0) return;
  g.save(); g.translate(x, y); g.scale(k, k); g.font = '50px Anton'; const w = g.measureText(s).width + 50;
  glass(-w / 2, -38, w, 76, 22, col, 3, `rgba(${rgbc},.7)`); path([[-14, 38], [0, 62], [14, 38]]); g.closePath(); g.fillStyle = col; g.fill();
  text(s, 0, 3, 50, col, 'Anton'); g.restore();
}
// ---------- captions: word by word, the current word pops, key words amber (red on the scary lines) ----------
const REDCAP = ['hook', 'water', 'still', 'climb'];
// captions: the line is cut into phrases (a new phrase after . , ? ! : or at 3 words), the whole phrase sits centred on CX,
// words not yet spoken are dim, the word being spoken pops; one axis for every caption so they never wander
const CAPCH = {};
function capChunks(l) { if (CAPCH[l.id]) return CAPCH[l.id]; g.font = '96px Anton'; const out = []; let cur = [];
  l.words.forEach((w, i) => { const wd = cur.concat([w]).map(x => g.measureText(x[0].toUpperCase()).width).reduce((s, v) => s + v, 0) + 44 * cur.length;
    if (cur.length && (cur.length >= 3 || wd > 820)) { out.push(cur); cur = []; } cur.push([...w, i]); if (/[.,?!:;]$/.test(w[0]) && i < l.words.length - 1) { out.push(cur); cur = []; } });
  if (cur.length) out.push(cur); return (CAPCH[l.id] = out); }
function captions(t) {
  let last = null; for (const l of TL.lines) { if (l.t0 - .02 > t) break; last = l; }
  const l = last; if (!l || !l.words || t < l.t0 - .02 || t > l.t1 + .25) return;
  const k = wordAt(l.id, t); if (k < 0) return;
  const ws = capChunks(l).find(c => c.some(w => w[3] === k)); if (!ws) return;
  const keys = (l.key || []).map(x => x.toLowerCase().replace(/[^a-z0-9':-]/g, ''));
  const kc = REDCAP.includes(l.shot) ? RED : YEL, kg = REDCAP.includes(l.shot) ? 'rgba(255,49,80,.85)' : 'rgba(255,170,80,.8)';
  const size = 96, gap = 40; reset(); g.font = `${size}px Anton`;
  const up = w => w.toUpperCase().replace(/[,;:]$/, ''), widths = ws.map(w => g.measureText(up(w[0])).width), total = widths.reduce((s, v) => s + v, 0) + gap * (ws.length - 1);
  const sc = Math.min(1, 780 / total), t0 = ws[0][1], ink = back(seg(t, t0 - .04, t0 + .14), 1.6);
  let x = CX - total * sc / 2; const y = CAPY;
  ws.forEach((w, i) => { const idx = w[3], said = idx <= k, now = idx === k;
    const isKey = keys.some(kk => w[0].toLowerCase().replace(/[^a-z0-9':-]/g, '').startsWith(kk));
    const s = sc * ink * (now ? lerp(1.1, 1, seg(t, w[1], w[1] + .16)) : 1);
    g.save(); g.translate(x + widths[i] * sc / 2, y); g.scale(s, s); g.globalAlpha = said ? 1 : .42;
    g.font = `${size}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 18; g.lineWidth = 16; g.strokeStyle = OL; g.lineJoin = 'round'; g.strokeText(up(w[0]), 0, 0); g.shadowBlur = 0;
    if (isKey && said) { g.shadowColor = kg; g.shadowBlur = 26; }
    g.fillStyle = isKey && said ? kc : '#ffffff'; g.fillText(up(w[0]), 0, 0);
    g.restore(); x += (widths[i] + gap) * sc; }); }



// ---------- ink + fur toolkit: everything is drawn stroke by stroke, like an old natural-history plate ----------
function T(id) { return LN[id].t0; } function E(id) { return LN[id].t1; }
const wx = (id, w) => wordT(id, w);
const sm = (t, a, b) => ss(seg(t, a, b));
const INKC = '#130c08';
const flick = t => .9 + .06 * Math.sin(t * 13) + .04 * Math.sin(t * 31 + 1);
function mixC(a, b, u) { u = clamp(u); const p = q => [1, 3, 5].map(i => parseInt(q.slice(i, i + 2), 16)), A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * u)).join(',')})`; }
function bez(p0, p1, p2, p3, n, out) { for (let i = 1; i <= n; i++) { const u = i / n, a = 1 - u; out.push([a * a * a * p0[0] + 3 * a * a * u * p1[0] + 3 * a * u * u * p2[0] + u * u * u * p3[0], a * a * a * p0[1] + 3 * a * a * u * p1[1] + 3 * a * u * u * p2[1] + u * u * u * p3[1]]); } return out; }
function poly(pts) { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); }
// hatching: parallel ink lines inside the current clip
function hatch(x0, y0, x1, y1, gap, ang, col, w = 1.5) { g.save(); g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, R = Math.hypot(x1 - x0, y1 - y0) / 2; g.translate(cx, cy); g.rotate(ang); g.beginPath(); for (let y = -R; y <= R; y += gap) { g.moveTo(-R, y); g.lineTo(R, y); } g.stroke(); g.restore(); }

// ---------- the rat (profile, facing +x; unit = body length) ----------
const RAT_OUT = (() => { const s = [
  [[-.5, .0], [-.54, -.16], [-.4, -.3], [-.2, -.31]], [[-.2, -.31], [-.02, -.32], [.14, -.27], [.28, -.19]],
  [[.28, -.19], [.34, -.165], [.4, -.16], [.46, -.135]], [[.46, -.135], [.54, -.1], [.62, -.04], [.685, .02]],
  [[.685, .02], [.69, .05], [.66, .075], [.6, .085]], [[.6, .085], [.54, .1], [.5, .12], [.44, .135]],
  [[.44, .135], [.36, .16], [.3, .2], [.2, .22]], [[.2, .22], [.05, .26], [-.15, .27], [-.3, .24]],
  [[-.3, .24], [-.42, .22], [-.5, .13], [-.5, .0]]];
  const pts = [[-.5, 0]]; s.forEach(q => bez(q[0], q[1], q[2], q[3], 14, pts)); return pts; })();
const NB = 11, FURSETS = {};
const gs = (x, y, cx, cy, r2) => Math.exp(-((x - cx) * (x - cx) + (y - cy) * (y - cy)) / r2);
function ratShade(x, y, nz) { const yt = lerp(-.31, -.02, sm(x, .15, .68)), yb = lerp(.26, .07, sm(x, .2, .68)), u = clamp((y - yt) / (yb - yt));
  let v = .8 - .78 * u + (nz - .5) * .42;
  v += .2 * gs(x, y, -.27, -.06, .025) + .14 * gs(x, y, .13, -.07, .02) + .12 * gs(x, y, .47, -.03, .006);   // haunch, shoulder, cheek catch the lamp
  v -= .16 * gs(x, 0, -.06, 0, .003) * sm(u, .25, .6) + .12 * gs(x, 0, .31, 0, .002) * sm(u, .2, .6);      // the folds behind the haunch and at the neck
  v -= .2 * sm(x, -.38, -.52);                                                                              // the rump turns away
  return clamp(v); }
function furSet(n) { if (FURSETS[n]) return FURSETS[n]; const B = []; for (let i = 0; i <= NB; i++) B.push([]);
  for (let i = 0; i < n; i++) { const x = -.55 + hash(i * 1.37) * 1.25, y = -.33 + hash(i * 2.11 + 5) * .62, nz = hash(i * 7.7 + 2);
    const head = sm(x, .3, .62), l = (.016 + .024 * hash(i * 3.3)) * (1 - .5 * head) * Math.pow(9500 / n, .3);
    const a = Math.PI + .3 + .55 * y - .5 * sm(x, -.3, -.52) * (y < 0 ? -1.6 : 1) + (hash(i * 5.1) - .5) * .5;
    const v = ratShade(x, y, nz), belly = sm(y, .12, .22) * (1 - head * .5);
    const b = belly > .55 && nz > .3 ? NB : Math.min(NB - 1, Math.floor(v * NB));
    B[b].push(x, y, x + Math.cos(a) * l, y + Math.sin(a) * l); }
  return FURSETS[n] = B.map(v => new Float32Array(v)); }
const FURCOL = ['#120c08', '#1c140e', '#281d14', '#35281c', '#443325', '#55412f', '#67503a', '#7b6248', '#917658', '#a88c6c', '#c0a584', '#a89a86'];
const FURW = ['#6e665e', '#857c72', '#9a9186', '#aea59a', '#c0b8ad', '#d0c9be', '#ddd7cd', '#e8e3da', '#f0ece4', '#f7f4ee', '#fdfbf7', '#f2ede6'];
const LPB = { far: '#241a12', near: '#4a3828', hi: '#6b543c', tf: '#3a2c20', tn: '#927858' }, LPW = { far: '#8a8278', near: '#c4bcb0', hi: '#e6e0d6', tf: '#9a9288', tn: '#f4f0e8' };
let LP = LPB, TAILC = '#84665c', EYEC = ['#2e1c12', '#0a0605', '#000'];
function furLimb(pts, w0, w1, far, s) { const Q = [], n = pts.length; for (let i = 0; i < n - 1; i++) for (let k = 0; k < 5; k++) Q.push([lerp(pts[i][0], pts[i + 1][0], k / 5), lerp(pts[i][1], pts[i + 1][1], k / 5)]); Q.push(pts[n - 1]);
  const ink = Math.max(2.4, s * .007), W_ = i => lerp(w0, w1, i / (Q.length - 1)); g.lineCap = 'round';
  for (let i = 0; i < Q.length - 1; i++) line([Q[i], Q[i + 1]], W_(i) + ink, INKC);
  for (let i = 0; i < Q.length - 1; i++) line([Q[i], Q[i + 1]], W_(i), far ? LP.far : LP.near);
  if (!far) for (let i = 0; i < Q.length - 1; i++) line([[Q[i][0] - W_(i) * .16, Q[i][1] - W_(i) * .1], [Q[i + 1][0] - W_(i) * .16, Q[i + 1][1] - W_(i) * .1]], W_(i) * .4, LP.hi);
  g.strokeStyle = far ? LP.tf : LP.tn; g.lineWidth = Math.max(1, s * .0026); g.beginPath(); for (let i = 0; i < 26; i++) { const f = hash(i * 3.1) * (Q.length - 1), k = Math.min(Q.length - 2, Math.floor(f)), u = f - k, w = W_(k), x = lerp(Q[k][0], Q[k + 1][0], u) + (hash(i * 7) - .5) * w * .7, y = lerp(Q[k][1], Q[k + 1][1], u) + (hash(i * 9) - .5) * w * .6; g.moveTo(x, y); g.lineTo(x - .01 * s, y + .013 * s); } g.stroke(); }
function ratPaw(x, y, r, ang, far) { g.save(); g.translate(x, y); g.rotate(ang); const c0 = far ? '#8a6258' : '#d2a094', c1 = far ? '#9a7268' : '#e2b6aa'; g.lineCap = 'round';
  for (let k = 0; k < 4; k++) { const a = -.5 + k * .33; line([[r * .5, 0], [r * .5 + Math.cos(a) * r * 1.5, Math.sin(a) * r * 1.5]], r * .42, INKC); }
  ell(r * .3, 0, r * .8, r * .52); fs(c0, Math.max(1.2, r * .12), INKC);
  for (let k = 0; k < 4; k++) { const a = -.5 + k * .33; line([[r * .5, 0], [r * .5 + Math.cos(a) * r * 1.46, Math.sin(a) * r * 1.46]], r * .26, c1); circ(r * .5 + Math.cos(a) * r * 1.55, Math.sin(a) * r * 1.55, r * .07, '#3a2622'); }
  g.restore(); }
function ratTail(t, s, o) { const N = 30, P = [], sway = o.tailSway === undefined ? 1 : o.tailSway, droop = o.tailDroop || 0, len = .98;
  for (let k = 0; k <= N; k++) { const u = k / N; P.push([(-.455 - u * len * Math.cos(droop * u * 1.25)) * s, (.0 + .08 * Math.sin(u * 4.2 - t * 3.2) * u * sway + Math.sin(droop * u * 1.25) * u * len * .8 + .04 * u) * s]); }
  const W_ = u => lerp(.036, .0045, Math.pow(u, .7)) * s, L1 = [], R1 = []; for (let k = 0; k <= N; k++) { const a = P[Math.max(0, k - 1)], b = P[Math.min(N, k + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d, w = W_(k / N); L1.push([P[k][0] + nx * w, P[k][1] + ny * w]); R1.unshift([P[k][0] - nx * w, P[k][1] - ny * w]); }
  poly(L1.concat(R1)); g.fillStyle = TAILC; g.fill(); g.save(); g.clip();
  g.strokeStyle = 'rgba(196,160,146,.4)'; g.lineWidth = Math.max(1.5, s * .008); g.lineCap = 'round'; g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p[0], p[1] - W_(i / N) * .45) : g.moveTo(p[0], p[1] - W_(0) * .45)); g.stroke();
  g.strokeStyle = 'rgba(40,22,18,.5)'; g.lineWidth = Math.max(1, s * .002); g.beginPath(); const M = N * 5; for (let k = 1; k < M; k++) { const u = k / M, i = Math.min(N - 1, Math.floor(u * N)), f = u * N - i, x = lerp(P[i][0], P[i + 1][0], f), y = lerp(P[i][1], P[i + 1][1], f), a = P[i], b = P[i + 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d, w = W_(u) * 1.2; g.moveTo(x + nx * w, y + ny * w); g.quadraticCurveTo(x + (b[0] - a[0]) / d * w * .5, y + (b[1] - a[1]) / d * w * .5, x - nx * w, y - ny * w); } g.stroke(); g.restore();
  poly(L1.concat(R1)); g.strokeStyle = INKC; g.lineWidth = Math.max(1.3, s * .0036); g.lineJoin = 'round'; g.stroke(); }
function ratEye(s, o) { const ex = .522 * s, ey = -.056 * s, r = .029 * s, open = o.eye === undefined ? 1 : o.eye;
  ell(ex, ey, r * 1.55, r * 1.35, -.25); g.fillStyle = 'rgba(200,172,136,.3)'; g.fill();
  g.save(); ell(ex, ey, r, r * Math.max(.08, open), -.2); g.clip();
  circ(ex, ey, r * 1.1, rg(ex - r * .2, ey - r * .2, r * .1, r * 1.2, EYEC));
  if (o.eyeRefl) { g.save(); g.translate(ex, ey); g.scale(r, r); o.eyeRefl(); g.restore(); }
  if (!o.eyeDull) { g.fillStyle = 'rgba(255,250,235,.95)'; ell(ex - r * .3, ey - r * .4, r * .3, r * .19, -.5); g.fill(); } if (!o.eyeDull) circ(ex + r * .38, ey + r * .32, r * .1, 'rgba(255,240,210,.5)');
  g.strokeStyle = 'rgba(255,220,160,.3)'; g.lineWidth = r * .09; g.beginPath(); g.arc(ex, ey, r * .8, .5, 2.3); g.stroke(); g.restore();
  g.lineCap = 'round'; g.strokeStyle = INKC; g.lineWidth = Math.max(1.5, r * .17); ell(ex, ey, r, r * Math.max(.08, open), -.2); g.stroke();
  if (open < .3) for (let k = 0; k < 4; k++) line([[ex - r * .6 + k * r * .4, ey + r * .1], [ex - r * .7 + k * r * .4, ey + r * .4]], Math.max(1, r * .08), INKC); }
function rat(x, y, s, o = {}) {
  const t = o.t || 0, gait = o.walk !== undefined, ph = gait ? o.walk : (o.swim === undefined ? null : o.swim), ga = gait ? .5 : 1, white = o.coat === 'white', FC = white ? FURW : FURCOL, wet = o.wet || 0, dens = o.dens || 1, limp = o.limp || 0, dir = o.dir || 1;
  LP = white ? LPW : LPB; TAILC = white ? '#d2a8a0' : '#84665c'; EYEC = white ? ['#d8404a', '#6a0c16', '#2a0408'] : ['#2e1c12', '#0a0605', '#000']; if (o.redEye) EYEC = ['#ff5a4a', '#b8101a', '#3a0006'];
  g.save(); g.translate(x, y + (gait ? Math.abs(Math.sin(ph)) * -.012 * s : 0)); g.scale(dir, 1); g.rotate(o.rot || 0);
  const pad = ph === null ? 0 : 1, br = Math.sin(t * 5) * .004 * s;
  const fore = (k, far) => { const a = pad ? .2 + Math.sin(ph + k) * .85 * ga : (o.fore === undefined ? .35 : o.fore) + limp * .4, sh = [.25 * s, .15 * s], el = [sh[0] + Math.sin(a) * .075 * s, sh[1] + Math.cos(a) * .075 * s], a2 = a + .8 - limp * .6 + (pad ? Math.cos(ph + k) * .55 * ga : 0), pw = [el[0] + Math.sin(a2) * .07 * s, el[1] + Math.cos(a2) * .07 * s];
    furLimb([sh, el, pw], .05 * s, .022 * s, far, s); ratPaw(pw[0], pw[1], .017 * s, Math.PI / 2 - a2 + .15, far); };
  const hind = (k, far) => { const a = pad ? (gait ? -.1 : -.55) + Math.sin(ph + k) * .75 * ga : (o.hind === undefined ? -.5 : o.hind) - limp * .4, hp = [-.3 * s, .17 * s], kn = [hp[0] + Math.sin(a) * .1 * s, hp[1] + Math.cos(a) * .1 * s], a2 = a - (gait ? .8 : 1.25) + (pad ? Math.cos(ph + k) * .6 * ga : 0) + limp * .9, ft = [kn[0] + Math.sin(a2) * .075 * s, kn[1] + Math.cos(a2) * .075 * s];
    furLimb([hp, kn, ft], .085 * s, .028 * s, far, s);
    const a3 = Math.PI / 2 - a2 - 1.1 + limp * .7 + (pad ? Math.sin(ph + k) * .3 : 0); g.save(); g.translate(ft[0], ft[1]); g.rotate(a3); const c0 = far ? '#8a6258' : '#d2a094';
    g.beginPath(); g.moveTo(-.01 * s, -.014 * s); g.quadraticCurveTo(.06 * s, -.022 * s, .11 * s, -.008 * s); g.lineTo(.11 * s, .01 * s); g.quadraticCurveTo(.05 * s, .02 * s, -.01 * s, .014 * s); g.closePath(); fs(c0, Math.max(1.2, s * .0035), INKC);
    for (let j = -1; j <= 2; j++) { line([[.105 * s, (j - .5) * .007 * s], [.15 * s, (j - .5) * .014 * s]], Math.max(2, s * .0085), INKC); line([[.105 * s, (j - .5) * .007 * s], [.148 * s, (j - .5) * .014 * s]], Math.max(1.2, s * .005), far ? '#9a7268' : '#e2b6aa'); } g.restore(); };
  ratTail(t, s, { tailSway: (o.tailSway === undefined ? 1 : o.tailSway) * (1 - limp), tailDroop: (o.tailDroop || 0) + limp * .8 });
  hind(2.4, 1); fore(2.1, 1);
  // far ear
  g.save(); g.translate(.378 * s, -.168 * s); g.rotate(-.5 + Math.sin(t * 2.3) * .03); ell(0, -.03 * s, .036 * s, .052 * s); fs(white ? '#c49890' : '#5a4038', Math.max(1.5, s * .0045), INKC); g.restore();
  // body: base tone, then fur strokes clipped to the silhouette, then form shading
  const O = RAT_OUT.map(p => [p[0] * s, p[1] * s + (p[0] < .3 ? br : 0)]);
  poly(O); g.fillStyle = lg(0, -.3 * s, 0, .26 * s, white ? ['#cfc8bc', '#a39b8f', '#d6d0c6'] : [mixC('#4a3828', '#1c140e', wet * .5), mixC('#2c2118', '#120c08', wet * .5), mixC('#5a4a3a', '#2a2018', wet * .6)]); g.fill();
  g.save(); poly(O); g.clip();
  const F = furSet(Math.round(9500 * dens)); g.lineCap = 'round'; g.lineWidth = Math.max(1, s * .003 / Math.sqrt(dens)) * (1 + wet * .35);
  for (let b = 0; b <= NB; b++) { const v = F[b]; g.strokeStyle = wet ? mixC(FC[b], '#0c0806', wet * (b > 8 ? .3 : .45)) : FC[b]; g.beginPath(); for (let i = 0; i < v.length; i += 4) { g.moveTo(v[i] * s, v[i + 1] * s); g.lineTo(v[i + 2] * s, v[i + 3] * s); } g.stroke(); }
  g.globalCompositeOperation = 'multiply'; g.fillStyle = lg(0, .02 * s, 0, .27 * s, ['rgba(255,255,255,1)', 'rgba(120,100,90,1)']); g.fillRect(-.6 * s, -.4 * s, 1.4 * s, .8 * s);
  g.globalCompositeOperation = 'screen'; g.fillStyle = lg(0, -.32 * s, 0, -.16 * s, [`rgba(255,206,140,${.3 + wet * .12})`, 'rgba(255,206,140,0)']); g.fillRect(-.6 * s, -.4 * s, 1.4 * s, .8 * s);
  g.globalCompositeOperation = 'source-over';
  if (wet) { g.strokeStyle = `rgba(255,238,210,${.45 * wet})`; g.lineWidth = Math.max(1, s * .0026); g.beginPath(); for (let i = 0; i < 120; i++) { const xx = (-.45 + hash(i * 3.1) * .95) * s, yy = (-.3 + hash(i * 5.3) * .15 + Math.max(0, (xx / s - .1)) * .25) * s; g.moveTo(xx, yy); g.lineTo(xx - .02 * s, yy + .008 * s); } g.stroke(); }
  if (o.dirt) { g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(150,128,100,${o.dirt})`; g.fillRect(-.6 * s, -.4 * s, 1.4 * s, .8 * s); for (let i = 0; i < 14; i++) circ((-.45 + hash(i * 3.3 + 1) * .9) * s, (-.2 + hash(i * 5.1) * .4) * s, (.02 + .04 * hash(i)) * s, `rgba(110,90,70,${o.dirt * .7})`); g.globalCompositeOperation = 'source-over'; }
  if (o.scars) { g.lineCap = 'round'; for (let i = 0; i < o.scars; i++) { const sx = (-.4 + hash(i * 4.7 + 2) * .7) * s, sy = (-.24 + hash(i * 2.9) * .3) * s, a_ = hash(i * 9.1) * 2; for (let k = 0; k < 3; k++) line([[sx + k * .012 * s, sy], [sx + k * .012 * s + Math.cos(a_) * .05 * s, sy + Math.sin(a_) * .05 * s]], Math.max(1.5, s * .006), 'rgba(140,30,30,.8)'); } }
  g.restore();
  // broken fur edge: short ink hairs along the outline instead of a hard line
  g.lineCap = 'round'; g.strokeStyle = white ? '#6e665e' : (wet ? '#0c0806' : '#150e09'); g.lineWidth = Math.max(1, s * .003); g.beginPath();
  for (let i = 0; i < O.length; i++) { const a = O[i], b = O[(i + 1) % O.length], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, nx = dy / d, ny = -dx / d, head = a[0] > .44 * s;
    for (let k = 0; k < (head ? 3 : 6); k++) { const f = hash(i * 3 + k), px = a[0] + dx * f, py = a[1] + dy * f, l = (head ? .006 : .01 + .014 * hash(i + k * 7)) * s * (1 + wet * .8); g.moveTo(px - nx * l * .4, py - ny * l * .4); g.lineTo(px + nx * l * .45 - .8 * l, py + ny * l * .45 + .2 * l); } }
  g.stroke();
  g.strokeStyle = INKC; g.lineWidth = Math.max(1.3, s * .0036); g.beginPath(); O.forEach((p, i) => { if (p[0] > .47 * s) { (i && O[i - 1][0] > .47 * s) ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } }); g.stroke();
  // near ear: thin, cupped, lamp shining through, fine hairs at the root
  g.save(); g.translate(.395 * s, -.15 * s); g.rotate(-.3 + Math.sin(t * 2.3 + 1) * .04 - limp * .5); const es = .82 * s;
  g.beginPath(); g.moveTo(-.045 * es, .02 * es); g.bezierCurveTo(-.1 * es, -.06 * es, -.05 * es, -.14 * es, .01 * es, -.125 * es); g.bezierCurveTo(.075 * es, -.11 * es, .075 * es, -.02 * es, .04 * es, .03 * es); g.closePath();
  g.fillStyle = lg(-.05 * es, 0, .06 * es, 0, white ? ['#d8aaa0', '#f0c8be'] : ['#5e4238', '#8a6254']); g.fill(); g.strokeStyle = INKC; g.lineWidth = Math.max(1.5, s * .0045); g.stroke();
  g.beginPath(); g.moveTo(-.022 * es, .005 * es); g.bezierCurveTo(-.06 * es, -.05 * es, -.03 * es, -.105 * es, .008 * es, -.098 * es); g.bezierCurveTo(.05 * es, -.085 * es, .05 * es, -.02 * es, .025 * es, .012 * es); g.closePath(); g.fillStyle = rg(.005 * es, -.06 * es, 0, .075 * es, white ? ['#fbe0d8', '#eab4aa', '#cc8e84'] : ['#d0a090', '#9a6c5e', '#6e4a40']); g.fill();
  g.strokeStyle = 'rgba(70,36,32,.55)'; g.lineWidth = Math.max(1, s * .002); g.beginPath(); for (let k = 0; k < 6; k++) { g.moveTo((-.012 + k * .007) * es, 0); g.quadraticCurveTo((-.034 + k * .013) * es, -.04 * es, (-.022 + k * .011) * es, -.088 * es); } g.stroke();
  g.strokeStyle = white ? '#b8b0a4' : '#231910'; g.lineWidth = Math.max(1, s * .003); g.beginPath(); for (let k = 0; k < 12; k++) { g.moveTo((-.052 + k * .009) * es, (.036 - k * .001) * es); g.lineTo((-.066 + k * .009) * es, (.002 - hash(k) * .02) * es); } g.stroke(); g.restore();
  ratEye(s, o);
  // nose, mouth, whisker pad, whiskers
  ell(.682 * s, .03 * s, .018 * s, .016 * s, .3); g.fillStyle = rg(.678 * s, .024 * s, 0, .02 * s, ['#eab4ac', '#b87870']); g.fill(); g.strokeStyle = INKC; g.lineWidth = Math.max(1.3, s * .0032); g.stroke(); circ(.688 * s, .036 * s, .0035 * s, '#4a2420'); circ(.676 * s, .023 * s, .0035 * s, 'rgba(255,255,255,.75)');
  curve([.67 * s, .05 * s], [.635 * s, .07 * s], [.585 * s, .078 * s], Math.max(1.3, s * .0036), INKC);
  for (let k = 0; k < 8; k++) circ((.6 + (k % 4) * .016) * s, (.026 + Math.floor(k / 4) * .016) * s, .0024 * s, '#140c08');
  g.lineCap = 'round'; for (let k = 0; k < 12; k++) { const a = -.8 + k * .16 + Math.sin(t * 13 + k * 1.7) * .035 * (1 - limp), l = (.2 + .15 * hash(k * 3.3)) * s, ox = (.6 + (k % 4) * .016) * s, oy = (.026 + (k % 2) * .016) * s, bk = k > 7 ? -.75 : 1;
    g.beginPath(); g.moveTo(ox, oy); g.quadraticCurveTo(ox + Math.cos(a) * l * .5 * bk, oy + Math.sin(a) * l * .5 - .02 * s, ox + Math.cos(a) * l * bk, oy + Math.sin(a) * l + limp * .1 * s); g.strokeStyle = 'rgba(12,8,6,.45)'; g.lineWidth = Math.max(1.6, s * .004); g.stroke(); g.strokeStyle = 'rgba(238,228,212,.92)'; g.lineWidth = Math.max(.9, s * .002); g.stroke(); }
  fore(0, 0); hind(.3, 0);
  g.restore();
}

// ---------- glass, water ----------
function jarBack(x, yb, w, h, o = {}) { const rx = w / 2, ry = w * .1, yt = yb - h;
  g.save(); cshadow(x, yb + ry * .4, rx * 1.25, ry * 1.5, .6);
  g.fillStyle = lg(x - rx, 0, x + rx, 0, ['rgba(160,190,185,.16)', 'rgba(60,80,80,.06)', 'rgba(60,80,80,.06)', 'rgba(170,200,195,.18)']); g.beginPath(); g.moveTo(x - rx, yt); g.lineTo(x - rx, yb); g.ellipse(x, yb, rx, ry, 0, Math.PI, 0, true); g.lineTo(x + rx, yt); g.ellipse(x, yt, rx, ry, 0, 0, Math.PI, true); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(200,225,220,.5)'; g.lineWidth = 4; g.beginPath(); g.ellipse(x, yt, rx, ry, 0, Math.PI, TAU); g.stroke();
  g.strokeStyle = 'rgba(200,225,220,.25)'; g.lineWidth = 3; g.beginPath(); g.ellipse(x, yb, rx, ry, 0, Math.PI, TAU); g.stroke(); g.restore(); }
function waterBack(x, yb, w, h, wy, t, o = {}) { const rx = w / 2 - 5, ry = w * .1, col = o.col || [18, 52, 58];
  g.save(); g.beginPath(); g.moveTo(x - rx, wy); g.lineTo(x - rx, yb); g.ellipse(x, yb, rx, ry, 0, Math.PI, 0, true); g.lineTo(x + rx, wy); g.ellipse(x, wy, rx, ry, 0, 0, Math.PI, true); g.closePath();
  g.fillStyle = lg(0, wy - ry, 0, yb + ry, [`rgba(${col[0] + 40},${col[1] + 50},${col[2] + 45},.9)`, `rgba(${col},.95)`, `rgba(${col.map(v => v * .35 | 0)},.98)`]); g.fill();
  g.strokeStyle = 'rgba(210,240,235,.5)'; g.lineWidth = 3; g.beginPath(); g.ellipse(x, wy, rx, ry, 0, Math.PI, TAU); g.stroke(); g.restore(); }
function waterFront(x, yb, w, h, wy, t, o = {}) { const rx = w / 2 - 5, ry = w * .1, col = o.col || [18, 52, 58], amp = o.amp === undefined ? 1 : o.amp;
  g.save(); g.beginPath(); g.moveTo(x - rx, wy); for (let i = 0; i <= 24; i++) { const u = i / 24; g.lineTo(x - rx + u * 2 * rx, wy + (Math.sin(u * 14 + t * 5) * 5 + Math.sin(u * 31 - t * 7) * 2.5) * amp); } g.lineTo(x + rx, yb); g.ellipse(x, yb, rx, ry, 0, 0, Math.PI); g.closePath(); g.save(); g.clip();
  g.fillStyle = lg(0, wy, 0, yb + ry, [`rgba(${col[0] + 30},${col[1] + 44},${col[2] + 40},.34)`, `rgba(${col},.52)`, `rgba(${col.map(v => v * .3 | 0)},.74)`]); g.fillRect(x - rx - 10, wy - 20, 2 * rx + 20, yb - wy + ry + 40);
  // caustic threads of lamp light and suspended specks
  g.globalCompositeOperation = 'screen'; g.lineCap = 'round';
  for (let i = 0; i < 9; i++) { const xx = x - rx + ((hash(i * 3.7) + t * .02 * (1 + hash(i))) % 1) * 2 * rx; g.strokeStyle = `rgba(190,235,220,${.07 + .05 * Math.sin(t * 2 + i)})`; g.lineWidth = 10 + 16 * hash(i + 2); g.beginPath(); g.moveTo(xx, wy); g.quadraticCurveTo(xx + Math.sin(t + i) * 40, (wy + yb) / 2, xx - 60 + 120 * hash(i + 5), yb); g.stroke(); }
  for (let i = 0; i < 46; i++) { const p = (hash(i * 5.1) + t * .012 * (1 + hash(i))) % 1; circ(x - rx + hash(i * 9.3) * 2 * rx + Math.sin(t * .7 + i) * 8, lerp(yb, wy, p), 1 + 2 * hash(i), `rgba(200,235,225,${.22 * Math.sin(Math.PI * p)})`); }
  g.restore();
  // the surface seen from slightly above: a pale sheet with ripples
  g.beginPath(); g.ellipse(x, wy, rx, ry, 0, 0, Math.PI); g.lineTo(x - rx, wy); g.closePath(); g.fillStyle = 'rgba(170,215,205,.13)'; g.fill();
  g.strokeStyle = 'rgba(225,248,240,.75)'; g.lineWidth = 3.5; g.beginPath(); g.ellipse(x, wy, rx, ry, 0, 0, Math.PI); g.stroke();
  if (o.rip) for (const [rxp, k] of o.rip) for (let r = 0; r < 3; r++) { const p = (t * .7 * (k || 1) + r / 3) % 1; g.strokeStyle = `rgba(230,250,244,${.6 * (1 - p) * amp})`; g.lineWidth = 3 - p * 2; g.beginPath(); g.ellipse(rxp, wy, 30 + p * 170, (30 + p * 170) * .2, 0, 0, TAU); g.stroke(); }
  g.restore(); g.restore(); }
function bubbles(x, y0, y1, t, n, seed = 0, spread = 60, a = 1) { for (let i = 0; i < n; i++) { const p = (hash(i * 3.3 + seed) + t * (.25 + .3 * hash(i + seed))) % 1, bx = x + (hash(i * 7.1 + seed) - .5) * spread * 2 + Math.sin(t * 3 + i) * 8, by = lerp(y0, y1, p), r = 3 + 7 * hash(i * 2.2 + seed); circ(bx, by, r, `rgba(215,245,238,${.5 * a * (1 - p * .5)})`, 2); circ(bx - r * .3, by - r * .3, r * .22, `rgba(255,255,255,${.8 * a})`); } }
function jarFront(x, yb, w, h, t, o = {}) { const rx = w / 2, ry = w * .1, yt = yb - h;
  g.save();
  // wall thickness at both edges, then long reflections of the lamp
  for (const sg of [-1, 1]) { g.fillStyle = lg(x + sg * rx, 0, x + sg * (rx - 26), 0, ['rgba(220,240,235,.55)', 'rgba(40,60,60,.28)', 'rgba(200,225,220,.0)']); g.fillRect(Math.min(x + sg * rx, x + sg * (rx - 26)), yt, 26, h); line([[x + sg * rx, yt], [x + sg * rx, yb]], 4, 'rgba(225,245,240,.7)'); }
  g.globalCompositeOperation = 'screen'; g.filter = 'blur(7px)';
  g.fillStyle = lg(x - rx * .78, 0, x - rx * .5, 0, ['rgba(255,240,205,0)', 'rgba(255,240,205,.32)', 'rgba(255,240,205,0)']); g.beginPath(); g.moveTo(x - rx * .78, yt + 40); g.quadraticCurveTo(x - rx * .82, (yt + yb) / 2, x - rx * .78, yb - 30); g.lineTo(x - rx * .5, yb - 20); g.quadraticCurveTo(x - rx * .56, (yt + yb) / 2, x - rx * .5, yt + 50); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,245,220,.2)'; g.beginPath(); g.moveTo(x + rx * .62, yt + 60); g.quadraticCurveTo(x + rx * .7, (yt + yb) / 2, x + rx * .62, yb - 60); g.lineTo(x + rx * .7, yb - 60); g.quadraticCurveTo(x + rx * .79, (yt + yb) / 2, x + rx * .7, yt + 60); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(x - rx * .42, yt + 100); g.quadraticCurveTo(x - rx * .32, yt + 92, x - rx * .24, yt + 104); g.lineTo(x - rx * .25, yt + 220); g.quadraticCurveTo(x - rx * .33, yt + 212, x - rx * .41, yt + 226); g.closePath(); g.fillStyle = 'rgba(255,240,205,.26)'; g.fill();
  g.filter = 'none'; g.globalCompositeOperation = 'source-over';
  // base and rolled rim
  g.strokeStyle = 'rgba(225,245,240,.6)'; g.lineWidth = 5; g.beginPath(); g.ellipse(x, yb, rx, ry, 0, 0, Math.PI); g.stroke(); g.strokeStyle = 'rgba(20,30,30,.5)'; g.lineWidth = 3; g.beginPath(); g.ellipse(x, yb - 10, rx - 8, ry - 2, 0, .1, Math.PI - .1); g.stroke();
  g.strokeStyle = 'rgba(235,250,246,.9)'; g.lineWidth = 9; g.beginPath(); g.ellipse(x, yt, rx, ry, 0, 0, Math.PI); g.stroke(); g.strokeStyle = 'rgba(30,45,45,.55)'; g.lineWidth = 3; g.beginPath(); g.ellipse(x, yt + 9, rx - 4, ry, 0, .05, Math.PI - .05); g.stroke();
  g.strokeStyle = 'rgba(235,250,246,.55)'; g.lineWidth = 5; g.beginPath(); g.ellipse(x, yt, rx, ry, 0, Math.PI, TAU); g.stroke();
  for (let i = 0; i < 5; i++) circ(x - rx * .7 + i * 22, yt + ry * .75 - i * 3, 3 - i * .4, 'rgba(255,255,255,.8)');
  if (o.label) { g.save(); g.translate(x + rx * .28, yb - 170); g.rotate(-.03); rr(-90, -50, 180, 100, 4); fs('#e6dcc4', 3, '#3a2c1c'); g.font = '600 46px Caveat'; g.fillStyle = '#2a1c10'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.label, 0, -4); line([[-60, 28], [60, 28]], 2, 'rgba(60,40,20,.5)'); g.restore(); }
  g.restore(); }

// ---------- the laboratory, 1957: painted once to a texture, lit every frame ----------
function grain(x, y, w, h, n, col, vert = 0, seed = 0) { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.lineCap = 'round'; for (let i = 0; i < n; i++) { const a = hash(i * 3.3 + seed), b = hash(i * 7.1 + seed), l = (.15 + .5 * hash(i * 1.7 + seed)) * (vert ? h : w); g.strokeStyle = col.replace('A', (.05 + .16 * hash(i * 5.3 + seed)).toFixed(3)); g.lineWidth = 1 + 2 * hash(i + seed); g.beginPath();
  if (vert) { const px = x + a * w, py = y + b * h; g.moveTo(px, py); g.quadraticCurveTo(px + (hash(i) - .5) * 14, py + l / 2, px + (hash(i + 1) - .5) * 8, py + l); } else { const px = x + a * w, py = y + b * h; g.moveTo(px, py); g.quadraticCurveTo(px + l / 2, py + (hash(i) - .5) * 12, px + l, py + (hash(i + 1) - .5) * 6); } g.stroke(); } g.restore(); }
function bottle(x, yb, w, h, kind, liq, lvl, lbl) { g.save(); g.translate(x, yb); const nk = w * .28, sh = h * (kind === 2 ? .5 : .72);
  const P = () => { g.beginPath(); if (kind === 1) { g.moveTo(-nk, -h); g.lineTo(-nk, -sh); g.quadraticCurveTo(-w * .5, -sh * .9, -w * .5, -sh * .55); g.lineTo(-w * .5, -8); g.quadraticCurveTo(-w * .5, 0, -w * .5 + 8, 0); g.lineTo(w * .5 - 8, 0); g.quadraticCurveTo(w * .5, 0, w * .5, -8); g.lineTo(w * .5, -sh * .55); g.quadraticCurveTo(w * .5, -sh * .9, nk, -sh); g.lineTo(nk, -h); }
    else if (kind === 2) { g.moveTo(-nk, -h); g.lineTo(-nk, -sh); g.lineTo(-w * .62, -6); g.quadraticCurveTo(-w * .64, 0, -w * .56, 0); g.lineTo(w * .56, 0); g.quadraticCurveTo(w * .64, 0, w * .62, -6); g.lineTo(nk, -sh); g.lineTo(nk, -h); }
    else { g.moveTo(-w * .5, -h); g.lineTo(-w * .5, -6); g.quadraticCurveTo(-w * .5, 0, -w * .5 + 6, 0); g.lineTo(w * .5 - 6, 0); g.quadraticCurveTo(w * .5, 0, w * .5, -6); g.lineTo(w * .5, -h); } g.closePath(); };
  P(); g.fillStyle = 'rgba(150,180,170,.16)'; g.fill(); g.save(); P(); g.clip(); g.fillStyle = liq; g.fillRect(-w, -h * lvl, 2 * w, h); g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(-w, -h * lvl, 2 * w, 4);
  g.fillStyle = lg(-w * .5, 0, w * .5, 0, ['rgba(255,255,255,.3)', 'rgba(255,255,255,0)', 'rgba(0,0,0,.25)']); g.fillRect(-w, -h, 2 * w, h); g.fillStyle = 'rgba(255,245,220,.35)'; g.fillRect(-w * .36, -sh * .8, w * .09, sh * .6); g.restore();
  P(); g.strokeStyle = '#0e0c0a'; g.lineWidth = 3.5; g.lineJoin = 'round'; g.stroke();
  if (kind) { rr(-nk - 4, -h - 16, 2 * nk + 8, 22, 4); fs(kind === 1 ? '#7a5a3a' : '#3a342c', 3, '#0e0c0a'); } else { rr(-w * .5 - 5, -h - 12, w + 10, 16, 4); fs('#6a5e4a', 3, '#0e0c0a'); }
  if (lbl) { rr(-w * .34, -sh * .52, w * .68, sh * .3, 2); fs('#d8ccb0', 2, '#2a2014'); for (let k = 0; k < 3; k++) line([[-w * .26, -sh * .46 + k * sh * .08], [w * (.05 + .2 * hash(x + k)), -sh * .46 + k * sh * .08]], 2, 'rgba(40,28,16,.7)'); }
  g.restore(); }
function books(x, yb, n, seed) { let cx = x; for (let i = 0; i < n; i++) { const w = 30 + 26 * hash(i + seed), h = 150 + 70 * hash(i * 3 + seed), lean = i === n - 1 ? .14 : 0, c = ['#5a2a22', '#2a3a34', '#3a3020', '#40222a', '#28303e'][Math.floor(hash(i * 7 + seed) * 5)];
  g.save(); g.translate(cx, yb); g.rotate(lean); rr(0, -h, w, h, 3); fs(c, 3, '#0e0c0a'); g.fillStyle = 'rgba(210,180,110,.6)'; g.fillRect(3, -h + 18, w - 6, 5); g.fillRect(3, -h + 30, w - 6, 3); g.fillRect(3, -34, w - 6, 5); g.fillStyle = 'rgba(255,255,255,.07)'; g.fillRect(2, -h, 5, h); g.restore(); cx += w + 2; } }
function cageBox(x, yb, w, h) { g.save(); g.translate(x, yb); rr(0, -h, w, h, 4); g.fillStyle = 'rgba(10,8,6,.55)'; g.fill(); rr(-6, -14, w + 12, 14, 3); fs('#4a4238', 3, '#0e0c0a'); rr(-6, -h - 10, w + 12, 14, 3); fs('#4a4238', 3, '#0e0c0a');
  for (let i = 0; i <= 14; i++) line([[i * w / 14, -h], [i * w / 14, -12]], 3, '#8a8474'); line([[0, -h * .5], [w, -h * .5]], 3, '#8a8474'); line([[w * .4, -h - 10], [w * .5, -h - 40], [w * .6, -h - 10]], 4, '#8a8474');
  ell(w * .55, -40, 60, 30); g.fillStyle = '#2a2018'; g.fill(); ell(w * .82, -44, 22, 18); g.fill(); circ(w * .88, -48, 3, '#c0a070'); g.restore(); }
function microscope(x, yb, s) { g.save(); g.translate(x, yb); g.scale(s, s); const br = lg(-60, 0, 60, 0, ['#8a6a2a', '#d8b860', '#6a4c18']);
  rr(-90, -22, 180, 22, 8); fs('#1a1814', 4, '#0a0806'); rr(-70, -40, 110, 20, 4); fs('#24201a', 3, '#0a0806');
  g.beginPath(); g.moveTo(40, -30); g.quadraticCurveTo(100, -150, 30, -250); g.lineTo(8, -240); g.quadraticCurveTo(64, -150, 14, -40); g.closePath(); fs('#1e1a16', 4, '#0a0806');
  rr(-60, -120, 100, 12, 3); fs('#2e2a24', 3, '#0a0806'); g.save(); g.translate(0, -250); g.rotate(.35); rr(-20, -150, 40, 190, 6); g.fillStyle = br; g.fill(); g.strokeStyle = '#0a0806'; g.lineWidth = 4; g.stroke(); rr(-24, -170, 48, 26, 5); fs('#1a1814', 3, '#0a0806'); rr(-14, 40, 28, 40, 4); fs('#2a2620', 3, '#0a0806'); g.restore(); circ(52, -190, 22, '#2a2620'); circ(52, -190, 22, '#0a0806', 4); circ(52, -190, 8, '#c8a850'); g.restore(); }
const LAB = { ox: 260, oy: 300, w: 1600, h: 2600 };
const LABTEX = paint(mk(LAB.w, LAB.h), (w, h) => { g.translate(LAB.ox, LAB.oy);
  // plaster wall above, panelled wainscot below
  g.fillStyle = lg(0, -300, 0, 1500, ['#3a3a30', '#2e2c24', '#221f18']); g.fillRect(-260, -300, 1600, 1900);
  grain(-260, -300, 1600, 1500, 900, 'rgba(0,0,0,A)', 1, 3); grain(-260, -300, 1600, 1500, 300, 'rgba(255,240,200,A)', 0, 9);
  for (let i = 0; i < 26; i++) { const x = -260 + hash(i * 3.1) * 1600, y = -300 + hash(i * 5.7) * 1300; g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) g.lineTo(x + (hash(i + k) - .5) * 90, y + k * 30 + hash(i * k) * 20); g.stroke(); }
  g.fillStyle = lg(0, 1120, 0, 1500, ['#33261a', '#1e160e']); g.fillRect(-260, 1120, 1600, 400); grain(-260, 1120, 1600, 400, 700, 'rgba(0,0,0,A)', 1, 5); grain(-260, 1120, 1600, 400, 240, 'rgba(230,170,100,A)', 1, 8);
  for (let i = 0; i < 9; i++) { const x = -240 + i * 190; g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 5; g.strokeRect(x, 1170, 160, 300); g.strokeStyle = 'rgba(255,220,160,.1)'; g.lineWidth = 2; g.strokeRect(x + 5, 1175, 160, 300); }
  rr(-260, 1100, 1600, 30, 2); fs('#3e2e1e', 3, '#0e0a06'); g.fillStyle = 'rgba(255,220,160,.14)'; g.fillRect(-260, 1102, 1600, 5);
  // a framed plate: the anatomy of a rat, in ink
  g.save(); g.translate(820, 160); g.rotate(.012); rr(-150, -190, 300, 380, 4); fs('#2a1e12', 5, '#0a0806'); rr(-126, -166, 252, 332, 2); fs('#cdbf9e', 3, '#3a2a18'); g.save(); g.beginPath(); g.rect(-126, -166, 252, 332); g.clip(); grain(-126, -166, 252, 332, 120, 'rgba(90,60,20,A)', 0, 4);
  g.strokeStyle = 'rgba(40,24,10,.85)'; g.lineWidth = 2.5; g.lineCap = 'round'; g.beginPath(); g.ellipse(-10, -60, 70, 34, -.1, 0, TAU); g.stroke(); g.beginPath(); g.ellipse(64, -72, 26, 18, -.2, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(-78, -52); g.quadraticCurveTo(-120, -20, -100, 30); g.stroke();
  for (let k = 0; k < 9; k++) { g.beginPath(); g.moveTo(-50 + k * 11, -84 + Math.abs(k - 4) * 3); g.quadraticCurveTo(-56 + k * 11, -56, -48 + k * 11, -34); g.stroke(); } for (let k = 0; k < 5; k++) line([[-110 + (k % 2) * 6, 60 + k * 22], [20 + 70 * hash(k), 60 + k * 22]], 2, 'rgba(40,24,10,.6)'); g.font = '600 30px Caveat'; g.fillStyle = 'rgba(40,24,10,.9)'; g.textAlign = 'center'; g.fillText('Rattus norvegicus', 0, -120); g.restore(); g.restore();
  // shelves, brackets, and what a 1950s physiology lab keeps on them
  const shelf = (y) => { for (const bx of [-160, 420]) { path([[bx, y + 36], [bx, y + 120], [bx + 90, y + 36]]); g.closePath(); fs('#1c1610', 4, '#0a0806'); } rr(-260, y, 860, 38, 3); fs(lg(0, y, 0, y + 38, ['#5a4028', '#33241a']), 4, '#0a0806'); grain(-260, y, 860, 38, 60, 'rgba(0,0,0,A)', 0, y); g.fillStyle = 'rgba(255,220,160,.16)'; g.fillRect(-260, y + 2, 860, 4); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(-260, y + 38, 860, 26); };
  shelf(330); shelf(760);
  bottle(-190, 330, 96, 230, 1, 'rgba(120,60,30,.75)', .55, 1); bottle(-70, 330, 70, 170, 0, 'rgba(60,110,90,.6)', .7, 1); bottle(40, 330, 120, 200, 2, 'rgba(150,120,40,.6)', .35, 0); books(130, 330, 5, 2); microscope(470, 330, .82);
  cageBox(-220, 760, 300, 210); bottle(140, 760, 84, 250, 1, 'rgba(40,70,110,.6)', .62, 1); bottle(250, 760, 110, 150, 0, 'rgba(170,150,120,.35)', .8, 1); bottle(370, 760, 66, 210, 1, 'rgba(110,40,40,.65)', .4, 0); books(440, 760, 3, 7);
  // the bench: thick top, apron, a drawer with a brass pull
  g.fillStyle = lg(0, 1440, 0, 1640, ['#6a4a2c', '#4a321e']); path([[-260, 1470], [1340, 1470], [1340, 1650], [-260, 1650]]); g.closePath(); g.fill(); grain(-260, 1470, 1600, 180, 520, 'rgba(0,0,0,A)', 0, 11); grain(-260, 1470, 1600, 180, 200, 'rgba(255,200,130,A)', 0, 13);
  for (let i = 0; i < 5; i++) { ell(hash(i * 3) * 1300 - 200, 1510 + hash(i * 5) * 110, 34 + 30 * hash(i), 9 + 6 * hash(i)); g.strokeStyle = 'rgba(0,0,0,.22)'; g.lineWidth = 3; g.stroke(); }
  g.fillStyle = 'rgba(255,225,170,.2)'; g.fillRect(-260, 1470, 1600, 5); rr(-260, 1650, 1600, 36, 0); fs(lg(0, 1650, 0, 1686, ['#3a2818', '#241810']), 0); g.fillStyle = 'rgba(255,220,160,.2)'; g.fillRect(-260, 1650, 1600, 4);
  g.fillStyle = lg(0, 1686, 0, 2300, ['#2c2016', '#140e08']); g.fillRect(-260, 1686, 1600, 620); grain(-260, 1686, 1600, 620, 600, 'rgba(0,0,0,A)', 0, 17); grain(-260, 1686, 1600, 620, 160, 'rgba(230,170,100,A)', 0, 19);
  g.strokeStyle = 'rgba(0,0,0,.7)'; g.lineWidth = 6; g.strokeRect(240, 1730, 600, 230); g.strokeStyle = 'rgba(255,220,160,.1)'; g.lineWidth = 2; g.strokeRect(246, 1736, 600, 230);
  rr(470, 1826, 140, 20, 10); fs(lg(0, 1826, 0, 1846, ['#d8b860', '#7a5a1c']), 4, '#0a0806'); circ(480, 1836, 12, '#b89440'); circ(600, 1836, 12, '#b89440'); circ(480, 1836, 12, '#0a0806', 3); circ(600, 1836, 12, '#0a0806', 3);
});
function lab(t) { g.drawImage(LABTEX, -LAB.ox, -LAB.oy); }
// a wall clock whose hands can be driven fast for the long swim
function wallClock(x, y, r, hrs) { g.save(); g.translate(x, y); circ(6, 10, r + 12, 'rgba(0,0,0,.4)'); circ(0, 0, r + 12, lg(-r, -r, r, r, ['#6a4a22', '#2e1e0e'])); circ(0, 0, r + 12, '#0a0806', 4); circ(0, 0, r, '#d6caae'); circ(0, 0, r, '#1a120a', 3);
  for (let k = 0; k < 60; k++) { const a = k / 60 * TAU, l = k % 5 ? .93 : .84; line([[Math.cos(a) * r * l, Math.sin(a) * r * l], [Math.cos(a) * r * .97, Math.sin(a) * r * .97]], k % 5 ? 1.5 : 4, '#1a120a'); }
  g.font = `${r * .22}px Anton`; g.fillStyle = '#1a120a'; g.textAlign = 'center'; g.textBaseline = 'middle'; [12, 3, 6, 9].forEach((n, i) => g.fillText(n, Math.sin(i * TAU / 4) * r * .66, -Math.cos(i * TAU / 4) * r * .66 + 2));
  const ah = hrs / 12 * TAU - Math.PI / 2, am = (hrs % 1) * TAU - Math.PI / 2; line([[0, 0], [Math.cos(ah) * r * .48, Math.sin(ah) * r * .48]], 8, '#140c06'); line([[0, 0], [Math.cos(am) * r * .76, Math.sin(am) * r * .76]], 5, '#140c06'); circ(0, 0, 8, '#8a2a1c');
  g.globalCompositeOperation = 'screen'; g.beginPath(); g.arc(0, 0, r * .9, -2.4, -1.2); g.strokeStyle = 'rgba(255,245,220,.3)'; g.lineWidth = r * .1; g.stroke(); g.restore(); }
// a brass desk lamp reaching in from the left, with a visible cone of light
function lamp(t, bx, by, hx, hy, on = 1) { const f = flick(t) * on, el = [bx + 40, (by + hy) / 2 - 120];
  ell(bx, by, 100, 22); fs(lg(bx - 100, 0, bx + 100, 0, ['#5a4216', '#c8a850', '#4a340e']), 4, '#0a0806'); rr(bx - 14, by - 40, 28, 40, 4); fs('#8a6a2a', 3, '#0a0806');
  line([[bx, by - 36], el, [hx - 60, hy - 60]], 20, '#0a0806'); line([[bx, by - 36], el, [hx - 60, hy - 60]], 12, '#a8843a'); line([[bx - 3, by - 36], [el[0] - 3, el[1]], [hx - 63, hy - 62]], 3, 'rgba(255,240,190,.5)'); circ(el[0], el[1], 16, '#c8a850'); circ(el[0], el[1], 16, '#0a0806', 4);
  g.save(); g.translate(hx, hy); g.rotate(.5);
  if (f > .05) { g.save(); g.globalCompositeOperation = 'screen'; g.beginPath(); g.moveTo(-70, 40); g.lineTo(-560, 1500); g.lineTo(760, 1500); g.lineTo(70, 40); g.closePath(); g.fillStyle = lg(0, 40, 0, 1400, [`rgba(255,220,150,${.3 * f})`, `rgba(255,220,150,${.07 * f})`, 'rgba(255,220,150,0)']); g.fill(); g.restore(); }
  g.beginPath(); g.moveTo(-40, -70); g.quadraticCurveTo(-120, -20, -130, 46); g.lineTo(130, 46); g.quadraticCurveTo(120, -20, 40, -70); g.closePath(); g.fillStyle = lg(-130, 0, 130, 0, ['#1e3a30', '#3e6a58', '#16281f']); g.fill(); g.strokeStyle = '#0a0806'; g.lineWidth = 5; g.stroke();
  rr(-34, -96, 68, 30, 8); fs('#a8843a', 4, '#0a0806'); ell(0, 46, 130, 20); g.fillStyle = `rgba(255,236,190,${.25 + .75 * f})`; g.fill(); g.strokeStyle = '#0a0806'; g.lineWidth = 4; g.stroke(); if (f > .05) { glow(0, 60, 260, '255,220,150', .5 * f); circ(0, 54, 26, `rgba(255,250,230,${f})`); }
  g.globalCompositeOperation = 'screen'; g.beginPath(); g.moveTo(-60, -40); g.quadraticCurveTo(-100, -4, -104, 30); g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 8; g.lineCap = 'round'; g.stroke(); g.restore(); }
function stopwatch(x, y, r, secs, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0); const br = lg(-r, -r, r, r, ['#f0d890', '#b08a30', '#5a3e10', '#c8a850']);
  cshadow(8, r * .95, r * 1.1, r * .22, .5); g.strokeStyle = '#0a0806'; g.lineWidth = 5; g.beginPath(); g.arc(0, -r * 1.42, r * .2, 0, TAU); g.stroke(); g.strokeStyle = '#c8a850'; g.lineWidth = r * .07; g.stroke();
  rr(-r * .13, -r * 1.3, r * .26, r * .3, 4); fs(br, 4, '#0a0806'); for (let k = 0; k < 5; k++) line([[-r * .11 + k * r * .055, -r * 1.28], [-r * .11 + k * r * .055, -r * 1.06]], 2, 'rgba(0,0,0,.4)');
  circ(0, 0, r * 1.08, br); circ(0, 0, r * 1.08, '#0a0806', 5); circ(0, 0, r * .95, '#3a2a10', 3); circ(0, 0, r * .93, rg(-r * .2, -r * .3, 0, r * 1.2, ['#f4ecd6', '#d8ccae']));
  for (let k = 0; k < 60; k++) { const a = k / 60 * TAU - Math.PI / 2, l = k % 5 ? .86 : .78; line([[Math.cos(a) * r * l, Math.sin(a) * r * l], [Math.cos(a) * r * .9, Math.sin(a) * r * .9]], k % 5 ? Math.max(1, r * .012) : Math.max(2, r * .03), '#1a120a'); }
  g.font = `${r * .17}px Anton`; g.fillStyle = '#1a120a'; g.textAlign = 'center'; g.textBaseline = 'middle'; [60, 15, 30, 45].forEach((n, i) => g.fillText(n, Math.sin(i * TAU / 4) * r * .62, -Math.cos(i * TAU / 4) * r * .62 + 2));
  circ(0, r * .34, r * .2, '#1a120a', Math.max(1.5, r * .015)); const am = secs / 60 / 30 * TAU - Math.PI / 2; line([[0, r * .34], [Math.cos(am) * r * .16, r * .34 + Math.sin(am) * r * .16]], Math.max(2, r * .02), '#1a120a');
  const a = secs / 60 * TAU - Math.PI / 2; line([[-Math.cos(a) * r * .2, -Math.sin(a) * r * .2], [Math.cos(a) * r * .84, Math.sin(a) * r * .84]], Math.max(2.5, r * .03), '#9a1c14'); circ(0, 0, r * .06, '#1a120a'); circ(0, 0, r * .025, '#c8a850');
  g.globalCompositeOperation = 'screen'; g.beginPath(); g.arc(0, 0, r * .8, -2.5, -1.1); g.strokeStyle = 'rgba(255,250,235,.35)'; g.lineWidth = r * .12; g.lineCap = 'round'; g.stroke(); g.restore(); }
function clipboard(x, y, s, t, rows = 3, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || -.1); g.scale(s, s); cshadow(10, 16, 190, 40, .5); rr(-160, -210, 320, 420, 10); fs('#5a3c20', 5, '#0a0806'); rr(-140, -186, 280, 380, 3); fs('#e2d8be', 3, '#3a2a18'); rr(-56, -230, 112, 50, 8); fs(lg(0, -230, 0, -180, ['#d8d8d0', '#7a7a74']), 4, '#0a0806');
  g.strokeStyle = 'rgba(60,90,130,.35)'; g.lineWidth = 2; g.beginPath(); for (let k = 0; k < 9; k++) { g.moveTo(-126, -120 + k * 36); g.lineTo(126, -120 + k * 36); } g.stroke();
  g.font = '600 40px Caveat'; g.fillStyle = '#1e1a2a'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillText('Eksperimento', -122, -134); g.font = '600 34px Caveat'; const L_ = o.lines || ['Grupo 1 —', 'tubig: 35°C', 'oras:']; L_.slice(0, rows).forEach((s_, i) => g.fillText(s_, -122, -90 + i * 36));
  if (o.tally) for (let k = 0; k < o.tally; k++) { const bx = -118 + Math.floor(k / 5) * 60 + (k % 5) * 9; if (k % 5 === 4) line([[bx - 42, 66], [bx - 2, 30]], 3, '#1e1a2a'); else line([[bx, 30], [bx + 1, 66]], 3, '#1e1a2a'); }
  g.save(); g.translate(150, 120); g.rotate(-.9); rr(-150, -9, 300, 18, 4); fs('#d8a830', 3, '#0a0806'); path([[150, -9], [186, 0], [150, 9]]); g.closePath(); fs('#e8d0a8', 3, '#0a0806'); path([[174, -3], [186, 0], [174, 3]]); g.closePath(); fs('#1a1a1a'); rr(-150, -9, 26, 18, 4); fs('#c86a6a', 3, '#0a0806'); g.restore(); g.restore(); }

// ---------- a hand, drawn joint by joint ----------
const SKH = { hi: '#f0d0ae', mid: '#d6ab86', lo: '#a2755a', ink: '#2a160e', nail: '#eccfc2' };
function seg3(a, b, w0, w1, o = {}) { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d, lx = o.lx === undefined ? -1 : o.lx;
  const P = () => { g.beginPath(); g.moveTo(a[0] + nx * w0 / 2, a[1] + ny * w0 / 2); g.lineTo(b[0] + nx * w1 / 2, b[1] + ny * w1 / 2); g.arc(b[0], b[1], w1 / 2, Math.atan2(ny, nx), Math.atan2(-ny, -nx), true); g.lineTo(a[0] - nx * w0 / 2, a[1] - ny * w0 / 2); g.arc(a[0], a[1], w0 / 2, Math.atan2(-ny, -nx), Math.atan2(ny, nx), true); g.closePath(); };
  P(); g.fillStyle = lg(a[0] + nx * w0 * .5 * lx, a[1] + ny * w0 * .5 * lx, a[0] - nx * w0 * .5 * lx, a[1] - ny * w0 * .5 * lx, o.far ? ['#b08462', '#8a6248', '#5e4030'] : [SKH.hi, SKH.mid, SKH.lo]); g.fill(); g.strokeStyle = SKH.ink; g.lineWidth = o.ol || 3.5; g.lineJoin = 'round'; g.stroke(); }
function chaikin(P, n = 2) { for (let k = 0; k < n; k++) { const Q = [P[0]]; for (let i = 0; i < P.length - 1; i++) { Q.push([P[i][0] * .75 + P[i + 1][0] * .25, P[i][1] * .75 + P[i + 1][1] * .25], [P[i][0] * .25 + P[i + 1][0] * .75, P[i][1] * .25 + P[i + 1][1] * .75]); } Q.push(P[P.length - 1]); P = Q; } return P; }
// one finger as a single smooth tapered form: bones set the bend, the skin is one outline with creases at the joints
function finger(base, ang, lens, bends, w, o = {}) { let p = base, a = ang; const J = [base], A = []; for (let i = 0; i < lens.length; i++) { a += bends[i]; A.push(a); p = [p[0] + Math.cos(a) * lens[i], p[1] + Math.sin(a) * lens[i]]; J.push(p); }
  const tot = lens.reduce((s_, v) => s_ + v, 0), C_ = chaikin(J, 3), n = C_.length, D = [0]; for (let i = 1; i < n; i++) D.push(D[i - 1] + Math.hypot(C_[i][0] - C_[i - 1][0], C_[i][1] - C_[i - 1][1]));
  const len = D[n - 1], uj = []; let acc = 0; for (let i = 0; i < lens.length - 1; i++) { acc += lens[i]; uj.push(acc / tot); }
  const W_ = u => { let v = w * (1 - .3 * u); for (const q of uj) v += w * .07 * Math.exp(-Math.pow((u - q) / .07, 2)); return v; };
  const Lf = [], Rt = [], N_ = i => { const a_ = C_[Math.max(0, i - 1)], b_ = C_[Math.min(n - 1, i + 1)], d = Math.hypot(b_[0] - a_[0], b_[1] - a_[1]) || 1; return [-(b_[1] - a_[1]) / d, (b_[0] - a_[0]) / d]; };
  for (let i = 0; i < n; i++) { const [nx, ny] = N_(i), ww = W_(D[i] / len) / 2; Lf.push([C_[i][0] + nx * ww, C_[i][1] + ny * ww]); Rt.unshift([C_[i][0] - nx * ww, C_[i][1] - ny * ww]); }
  const tip = C_[n - 1], [tnx, tny] = N_(n - 1), tw = W_(1) / 2, ta = Math.atan2(tny, tnx), lx = o.lx === undefined ? -1 : o.lx, pal = o.far ? ['#b88c6a', '#8e664c', '#5e4030'] : [SKH.hi, SKH.mid, SKH.lo];
  const P = () => { g.beginPath(); Lf.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.arc(tip[0], tip[1], tw, ta, ta - Math.PI, true); Rt.forEach(q => g.lineTo(q[0], q[1])); g.closePath(); };
  P(); g.fillStyle = pal[1]; g.fill(); g.save(); P(); g.clip(); g.lineCap = 'round'; g.lineJoin = 'round';
  const off = (k, col, lw) => { g.beginPath(); for (let i = 0; i < n; i++) { const [nx, ny] = N_(i), ww = W_(D[i] / len) * k * -lx; i ? g.lineTo(C_[i][0] + nx * ww, C_[i][1] + ny * ww) : g.moveTo(C_[i][0] + nx * ww, C_[i][1] + ny * ww); } g.strokeStyle = col; g.lineWidth = lw; g.stroke(); };
  off(-.42, pal[2], w * .42); off(-.26, 'rgba(120,70,48,.25)', w * .3); off(.3, pal[0], w * .34); off(.36, 'rgba(255,244,228,.35)', w * .1); g.restore();
  P(); g.strokeStyle = SKH.ink; g.lineWidth = o.ol || 3.5; g.lineJoin = 'round'; g.stroke();
  g.strokeStyle = 'rgba(70,36,22,.55)'; g.lineWidth = Math.max(1.5, w * .035); g.lineCap = 'round';
  for (let j = 0; j < J.length - 1; j++) { if (j === 0 && !o.knuckle) continue; const q = J[j], aa = (j ? (A[j - 1] + A[j]) / 2 : A[0]) + Math.PI / 2, ww = w * (1 - .3 * (j ? uj[j - 1] : 0)); for (let k = -1; k <= 1; k++) { const cx_ = q[0] + Math.cos(aa - Math.PI / 2) * k * ww * .1, cy_ = q[1] + Math.sin(aa - Math.PI / 2) * k * ww * .1; g.beginPath(); g.moveTo(cx_ + Math.cos(aa) * ww * .36, cy_ + Math.sin(aa) * ww * .36); g.quadraticCurveTo(cx_ + Math.cos(aa - Math.PI / 2) * ww * .06 * (k || 1), cy_ + Math.sin(aa - Math.PI / 2) * ww * .06 * (k || 1), cx_ - Math.cos(aa) * ww * (o.nail ? .36 : .1), cy_ - Math.sin(aa) * ww * (o.nail ? .36 : .1)); g.stroke(); } }
  if (o.nail) { const d = A[A.length - 1], ww = W_(.92); g.save(); g.translate(tip[0], tip[1]); g.rotate(d); rr(-ww * .7, -ww * .3, ww * .86, ww * .6, ww * .24); g.fillStyle = lg(0, -ww * .3, 0, ww * .3, ['#f6e2d8', SKH.nail, '#c8a294']); g.fill(); g.strokeStyle = 'rgba(70,36,22,.65)'; g.lineWidth = Math.max(1.5, ww * .05); g.stroke(); line([[-ww * .56, -ww * .12], [-ww * .06, -ww * .14]], Math.max(1.5, ww * .06), 'rgba(255,255,255,.6)'); g.restore(); }
  return J; }
function sleeve(x0, y0, x1, y1, w, o = {}) { const dx = x1 - x0, dy = y1 - y0, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx); g.save(); g.translate(x0, y0); g.rotate(a);
  rr(0, -w / 2, d, w, 8); g.fillStyle = lg(0, -w / 2, 0, w / 2, ['#f2ede0', '#d8d0bc', '#9a927e']); g.fill(); g.strokeStyle = '#1a140e'; g.lineWidth = 4; g.stroke();
  g.save(); rr(0, -w / 2, d, w, 8); g.clip(); g.strokeStyle = 'rgba(60,50,36,.5)'; g.lineWidth = 3; g.lineCap = 'round'; for (let k = 0; k < 7; k++) { const fx = d * (.08 + k * .13); g.beginPath(); g.moveTo(fx, -w * .5); g.quadraticCurveTo(fx + w * .22 * (k % 2 ? 1 : -1), 0, fx + w * .1, w * .5); g.stroke(); } hatch(0, w * .1, d, w * .5, 9, .5, 'rgba(60,50,36,.28)', 2); g.restore();
  rr(d - w * .22, -w * .56, w * .22, w * 1.12, 6); fs(lg(0, -w / 2, 0, w / 2, ['#fbf7ee', '#e2dac8', '#a8a08c']), 4, '#1a140e'); circ(d - w * .11, w * .3, w * .035, '#5a5446'); g.restore(); }
// back of the right hand hanging from a sleeve, fingers down; curl 0 = open, 1 = closed around something
function handDown(x, y, u, o = {}) { const curl = o.curl || 0, rot = o.rot || 0; g.save(); g.translate(x, y); g.rotate(rot);
  if (o.sleeve !== false) sleeve(0, -u * 2.6, 0, -u * .1, u * .6);
  // thumb first: it sits behind the palm edge
  finger([-u * .17, u * .12], Math.PI / 2 + .8 - curl * .4, [u * .25, u * .21], [0, -.35 - curl * .5], u * .16, { nail: 1 });
  const P = () => { g.beginPath(); g.moveTo(-u * .16, -u * .2); g.bezierCurveTo(-u * .2, u * .02, -u * .29, u * .2, -u * .25, u * .46); g.quadraticCurveTo(0, u * .56, u * .245, u * .43); g.bezierCurveTo(u * .26, u * .2, u * .17, u * .02, u * .16, -u * .2); g.closePath(); };
  P(); g.fillStyle = lg(-u * .26, 0, u * .25, 0, [SKH.hi, SKH.mid, SKH.lo]); g.fill(); g.strokeStyle = SKH.ink; g.lineWidth = 4; g.lineJoin = 'round'; g.stroke();
  g.save(); P(); g.clip(); g.strokeStyle = 'rgba(120,76,54,.4)'; g.lineWidth = Math.max(2, u * .012); g.lineCap = 'round'; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(-u * .06 + k * u * .035, u * .0); g.quadraticCurveTo(-u * .12 + k * u * .09, u * .26, -u * .17 + k * u * .123, u * .46); g.stroke(); }
  g.strokeStyle = 'rgba(90,110,130,.22)'; g.lineWidth = u * .016; g.beginPath(); g.moveTo(u * .04, u * .08); g.quadraticCurveTo(u * .12, u * .2, u * .06, u * .34); g.moveTo(u * .07, u * .22); g.quadraticCurveTo(u * .15, u * .28, u * .16, u * .38); g.stroke();
  g.strokeStyle = 'rgba(90,50,34,.4)'; g.lineWidth = Math.max(1.5, u * .008); for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(-u * .14, -u * .1 + k * u * .025); g.quadraticCurveTo(0, -u * .07 + k * u * .025, u * .14, -u * .1 + k * u * .025); g.stroke(); }
  hatch(u * .04, 0, u * .26, u * .5, Math.max(6, u * .026), .9, 'rgba(90,50,34,.3)', 2); g.restore();
  // four fingers, little to index; each bends more as the hand closes
  const F = [[u * .185, u * .4, u * .36, .13, u * .105], [u * .07, u * .46, u * .46, .04, u * .122], [-u * .05, u * .48, u * .5, -.02, u * .128], [-u * .17, u * .45, u * .45, -.1, u * .124]];
  F.forEach(([fx, fy, L, sp, w], i) => { const k = 1 - curl * (.5 + i * .03); finger([fx, fy], Math.PI / 2 + sp, [L * .44 * k, L * .31 * k, L * .25 * k], [0, sp * .4, sp * .4], w, { nail: curl < .8, knuckle: 1 }); ell(fx, fy, w * .46, w * .3); g.fillStyle = 'rgba(255,236,214,.45)'; g.fill(); });
  g.restore(); }
// an open palm seen from the side, coming in from the left: something small can rest in it
function handPalm(x, y, u, o = {}) { const cup = o.cup === undefined ? .5 : o.cup; g.save(); g.translate(x, y); g.rotate(o.rot || 0);
  if (o.layer !== 'front') { if (o.sleeve !== false) sleeve(-u * 2.8, u * .1, -u * .58, u * .09, u * .6);
    for (let i = 3; i >= 1; i--) finger([u * .34, u * .02 - i * u * .042], -.04 - i * .015, [u * (.25 - i * .012), u * .19, u * .15], [0, -.16 - cup * .3, -.2 - cup * .4], u * .12, { far: 1, lx: -1 });
    const P = () => { g.beginPath(); g.moveTo(-u * .66, -u * .07); g.bezierCurveTo(-u * .4, -u * .1, -u * .1, -u * .15, u * .36, -u * .08); g.quadraticCurveTo(u * .46, u * .04, u * .38, u * .15); g.bezierCurveTo(u * .2, u * .26, -u * .1, u * .34, -u * .34, u * .27); g.quadraticCurveTo(-u * .5, u * .24, -u * .66, u * .25); g.closePath(); };
    P(); g.fillStyle = lg(0, -u * .14, 0, u * .3, [SKH.hi, SKH.mid, SKH.lo]); g.fill(); g.strokeStyle = SKH.ink; g.lineWidth = 4; g.lineJoin = 'round'; g.stroke();
    g.save(); P(); g.clip(); g.strokeStyle = 'rgba(110,60,42,.5)'; g.lineWidth = Math.max(2, u * .012); g.lineCap = 'round'; g.beginPath(); g.moveTo(-u * .28, -u * .08); g.quadraticCurveTo(-u * .02, u * .05, u * .3, -u * .03); g.moveTo(-u * .2, u * .0); g.quadraticCurveTo(u * .05, u * .13, u * .34, u * .05); g.moveTo(-u * .4, -u * .04); g.quadraticCurveTo(-u * .36, u * .1, -u * .42, u * .24); g.stroke(); hatch(-u * .7, u * .12, u * .45, u * .34, Math.max(6, u * .026), .3, 'rgba(90,50,34,.38)', 2); g.restore(); }
  if (o.layer !== 'back') { finger([u * .35, u * .08], .05, [u * .27, u * .2, u * .16], [0, -.18 - cup * .34, -.24 - cup * .44], u * .135, { lx: -1 });
    finger([-u * .22, -u * .0], -.55 + cup * .15, [u * .24, u * .2], [0, .3 + cup * .25], u * .16, { lx: -1 }); }
  g.restore(); }

const DOFC = document.createElement('canvas'), DOFG = DOFC.getContext('2d');
function dof(px = 3) { const m = g.getTransform(); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); const k = 1 / (1 + px * .7); DOFC.width = Math.round(W * k); DOFC.height = Math.round(H * k); DOFG.imageSmoothingQuality = 'high'; DOFG.drawImage(cv, 0, 0, DOFC.width, DOFC.height); g.imageSmoothingQuality = 'high'; g.drawImage(DOFC, 0, 0, W, H); g.restore(); g.setTransform(m); }
function stamp(s, x, y, k, rot, col = '#e8303a', size = 80) { if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); const sc = lerp(2.6, 1, eo(k)); g.scale(sc, sc); g.globalAlpha *= clamp(k * 3);
  g.font = `${size}px Anton`; const w = g.measureText(s).width + 60; rr(-w / 2, -size * .7, w, size * 1.4, 12); g.fillStyle = 'rgba(236,226,204,.92)'; g.fill(); g.strokeStyle = col; g.lineWidth = 10; g.stroke(); text(s, 0, 4, size, col, 'Anton'); g.restore(); }
// ---------- a person, drawn dark against the light ----------
const POSE = {
  sit: { hip: [0, 0], kn: [.25, -.01], ft: [.27, .27], kn2: [.22, .0], ft2: [.2, .27], sh: [.13, -.265], nk: [.165, -.3], hd: [.235, -.345], el: [.25, -.11], ha: [.34, -.03], el2: [.21, -.1], ha2: [.33, -.02], tilt: .75 },
  look: { hip: [0, 0], kn: [.25, -.01], ft: [.27, .27], kn2: [.22, .0], ft2: [.2, .27], sh: [.07, -.29], nk: [.085, -.335], hd: [.1, -.41], el: [.2, -.14], ha: [.3, -.05], el2: [.16, -.13], ha2: [.27, -.04], tilt: -.35 },
  rise: { hip: [0, 0], kn: [.06, .23], ft: [-.02, .45], kn2: [-.03, .24], ft2: [-.12, .44], sh: [.03, -.3], nk: [.045, -.345], hd: [.07, -.425], el: [.1, -.5], ha: [.15, -.69], el2: [-.07, -.17], ha2: [-.13, -.02], tilt: -.6 } };
function poseMix(a, b, k) { const o = {}; for (const key in a) o[key] = Array.isArray(a[key]) ? [lerp(a[key][0], b[key][0], k), lerp(a[key][1], b[key][1], k)] : lerp(a[key], b[key], k); return o; }
function figureOld(x, y, h, P, o = {}) { const rim = o.rim || 'rgba(170,200,255,.75)', lx = o.lx === undefined ? 1 : o.lx, ly = o.ly === undefined ? -.4 : o.ly, sc = (p) => [p[0] * h, p[1] * h], body = o.body || '#1b2130', leg_ = o.leg || '#141824', skin = o.skin || '#3a2c26';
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
let RAINK = 1;
function room(t) { g.drawImage(ROOMTEX, -260, -300);
  // the window: city lights smeared by rain, a curtain breathing
  const wx_ = 560, wy_ = 300, ww = 380, wh = 620; g.save(); rr(wx_, wy_, ww, wh, 4); g.clip(); g.fillStyle = lg(0, wy_, 0, wy_ + wh, ['#141c34', '#2a3a5a', '#3a3040']); g.fillRect(wx_, wy_, ww, wh);
  for (let i = 0; i < 9; i++) { const bx = wx_ + i * 46 - 10, bh = 180 + 260 * hash(i * 3.7); g.fillStyle = '#0c1020'; g.fillRect(bx, wy_ + wh - bh, 40, bh); for (let k = 0; k < bh / 26; k++) for (let c = 0; c < 2; c++) if (hash(i * 31 + k * 7 + c) > .55) { g.fillStyle = `rgba(255,${200 + 40 * hash(k + i)},140,${.5 + .4 * Math.sin(t * .7 + i + k) ** 2})`; g.fillRect(bx + 7 + c * 16, wy_ + wh - bh + 10 + k * 26, 9, 12); } }
  g.globalCompositeOperation = 'screen'; for (let i = 0; i < 12; i++) circ(wx_ + hash(i * 5.1) * ww, wy_ + wh * (.45 + .5 * hash(i * 3.3)), 16 + 22 * hash(i), `rgba(${[255, 120, 255][i % 3]},${[190, 200, 110][i % 3]},${[120, 255, 140][i % 3]},.16)`); g.globalCompositeOperation = 'source-over';
  g.lineCap = 'round'; for (let i = 0; i < 46; i++) { const p = (hash(i * 3.3) + t * (.12 + .25 * hash(i))) % 1, x = wx_ + hash(i * 7.7) * ww + Math.sin(p * 9 + i) * 5, y = wy_ + p * wh; g.strokeStyle = `rgba(210,225,255,${.5 * (1 - p * .4) * RAINK})`; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x, y - 30 - 50 * hash(i)); g.lineTo(x, y); g.stroke(); circ(x, y, 4, `rgba(220,235,255,${.75 * RAINK})`); }
  g.restore(); g.strokeStyle = '#05060a'; g.lineWidth = 16; g.strokeRect(wx_, wy_, ww, wh); g.strokeStyle = '#1e2434'; g.lineWidth = 8; g.strokeRect(wx_, wy_, ww, wh); line([[wx_ + ww / 2, wy_], [wx_ + ww / 2, wy_ + wh]], 10, '#12141e'); line([[wx_, wy_ + wh * .45], [wx_ + ww, wy_ + wh * .45]], 10, '#12141e');
  for (const sg of [0, 1]) { const cx_ = sg ? wx_ + ww + 20 : wx_ - 20, sw = Math.sin(t * .8 + sg) * 8; g.beginPath(); g.moveTo(cx_ - 70, wy_ - 50); g.lineTo(cx_ + 70, wy_ - 50); g.quadraticCurveTo(cx_ + 60 + sw, wy_ + wh * .5, cx_ + 84 + sw, wy_ + wh + 80); g.lineTo(cx_ - 84 + sw, wy_ + wh + 80); g.quadraticCurveTo(cx_ - 60 + sw, wy_ + wh * .5, cx_ - 70, wy_ - 50); g.closePath(); g.fillStyle = lg(cx_ - 80, 0, cx_ + 80, 0, ['#262a3e', '#3a4058', '#1e2232']); g.fill(); g.strokeStyle = '#05060a'; g.lineWidth = 5; g.stroke(); for (let k = 0; k < 5; k++) curve([cx_ - 50 + k * 25, wy_ - 40], [cx_ - 46 + k * 25 + sw, wy_ + wh * .5], [cx_ - 60 + k * 30 + sw, wy_ + wh + 70], 3, 'rgba(0,0,0,.4)'); }
  line([[wx_ - 110, wy_ - 54], [wx_ + ww + 110, wy_ - 54]], 12, '#0a0c12');
  // the clock on the nightstand
  rr(990, 1052, 130, 62, 8); fs('#0a0a0e', 4, '#05060a'); g.save(); g.shadowColor = '#ff3030'; g.shadowBlur = 16; text(Math.floor(t * 1.2) % 2 ? '3:07' : '3 07', 1055, 1085, 44, '#ff4a40', 'Anton'); g.restore(); L(1055, 1085, 200, '255,60,50', .5, .12);
  g.save(); g.globalCompositeOperation = 'screen'; path([[wx_, wy_ + wh], [wx_ + ww, wy_ + wh], [wx_ + ww + 260, 1900], [wx_ - 420, 1900]]); g.closePath(); g.fillStyle = lg(0, wy_ + wh, 0, 1900, ['rgba(120,150,220,.16)', 'rgba(120,150,220,0)']); g.fill(); g.restore(); L(wx_ + ww / 2, wy_ + wh / 2, 780, C.moon, .95, .16); }

// ---------- the colony: each mouse is drawn once per pose into a sprite, then stamped ----------
const SPR = {};
function mouseSprite(key, fn, S_ = 170) { if (SPR[key]) return SPR[key]; const c = mk(Math.round(S_ * 2.6), Math.round(S_ * 1.15)); paint(c, () => fn(S_ * 1.55, S_ * .62, S_)); c.ox = S_ * 1.55; c.oy = S_ * .62; c.s = S_; return SPR[key] = c; }
function mouseSpr(x, y, s, o = {}) { const kind = o.kind || 'walk', f = Math.floor((((o.ph || 0) / TAU) % 1 + 1) % 1 * 8), key = `${kind}${kind === 'walk' ? f : ''}${o.dirty ? 'd' : ''}${o.scar ? 's' : ''}`;
  const c = mouseSprite(key, (cx, cy, S_) => { const base = { coat: 'white', dens: .55, dirt: o.dirty ? .5 : 0, scars: o.scar ? 5 : 0, tailDroop: .25 };
    if (kind === 'walk') rat(cx, cy, S_, { ...base, t: f * .4, walk: f / 8 * TAU });
    else if (kind === 'dead') rat(cx, cy + S_ * .12, S_, { ...base, limp: 1, eye: 0, rot: .1, fore: 1.3, hind: 1.25, tailSway: 0, tailDroop: .1 });
    else if (kind === 'sleep') rat(cx, cy + S_ * .1, S_, { ...base, eye: 0, rot: .06, fore: 1.25, hind: 1.0, tailSway: 0, tailDroop: .9 });
    else rat(cx, cy, S_, { ...base, t: 0, fore: .35, hind: -.1 }); });
  const k = s / c.s; g.save(); g.globalAlpha *= o.a === undefined ? 1 : o.a; g.translate(x, y); g.scale((o.dir || 1) * k, k); g.drawImage(c, -c.ox, -c.oy); g.restore(); }
const TIERS = [[520, 112], [820, 116], [1120, 120], [1500, 128], [1590, 148], [1690, 172]];
// n mice on screen; mood 0 calm .. 1 frantic; dead = fraction lying still; still = fraction not moving
function colony(t, n, o = {}) { const mood = o.mood || 0, dead = o.dead || 0, still = o.still === undefined ? .22 : o.still, seed = o.seed || 0, rows = o.rows || [0, 1, 2, 3, 4, 5];
  for (const r of rows) { const [fy, s] = TIERS[r]; for (let i = 0; i < n; i++) { const h0 = hash(i * 7.31 + seed); if (Math.min(5, Math.floor(h0 * 6)) !== r) continue;
      const h1 = hash(i * 3.17 + seed + 1), h2 = hash(i * 5.71 + seed + 2), dir = h1 > .5 ? 1 : -1, y = fy - s * .3;
      if (h2 < dead) { mouseSpr(-200 + h1 * 1480, y, s, { kind: 'dead', dir, dirty: 1, scar: h0 > .5 }); continue; }
      if (h2 < dead + still) { mouseSpr(-200 + h1 * 1480, y, s, { kind: h0 > .6 ? 'sleep' : 'still', dir, dirty: h0 > .3 && mood > .3, scar: mood > .5 && h0 > .7 }); continue; }
      const sp = (.018 + .03 * h2) * (1 + mood * 2.2), x = ((h1 + t * sp * dir) % 1 + 1) % 1 * 1700 - 310 + (mood > .5 ? Math.sin(t * 17 + i) * 6 * mood : 0);
      mouseSpr(x, y + (mood > .5 ? Math.abs(Math.sin(t * 13 + i)) * -5 * mood : 0), s, { ph: t * (7 + 6 * h2) * (1 + mood) + i, dir, dirty: mood > .3 && h0 > .35, scar: mood > .5 && h0 > .6 }); } } }
function pups(x, y, n, t, s = 1) { for (let i = 0; i < n; i++) { g.save(); g.translate(x + (i - n / 2) * 46 * s + hash(i) * 10, y + hash(i * 3) * 14 * s); g.rotate((hash(i * 5) - .5) * 1.2 + Math.sin(t * 5 + i * 2) * .12); g.scale(s, s);
  ell(0, 0, 34, 17); g.fillStyle = rg(-8, -6, 0, 36, ['#f6c2ba', '#e09c94', '#b8726c']); g.fill(); g.strokeStyle = '#3a1814'; g.lineWidth = 2.5; g.stroke(); ell(28, -2, 15, 13); g.fillStyle = '#eeb0a8'; g.fill(); g.stroke();
  curve([30, -4], [34, -6], [38, -4], 2, '#3a1814'); circ(41, 2, 2.5, '#c06a66'); for (const lx of [-14, 12]) line([[lx, 12], [lx + Math.sin(t * 9 + i + lx) * 4, 24]], 5, '#e09c94'); curve([-32, 2], [-48, 8], [-58, 0 + Math.sin(t * 6 + i) * 5], 3.5, '#d08a84'); g.restore(); } }
function dustPuff(x, y, r, t, n = 9, a = .5) { for (let i = 0; i < n; i++) { const p = (t * 1.4 + i / n) % 1, an = i / n * TAU + t; circ(x + Math.cos(an) * r * (.3 + p), y + Math.sin(an) * r * (.2 + p * .6) - p * r * .4, r * (.25 + .35 * p), `rgba(190,170,130,${a * (1 - p)})`); } }
// ---------- the habitat: one wall of Universe 25, seen straight on ----------
const HAB = { ox: 260, oy: 300 };
function hopper(x, yb, w, h, fill = .8) { g.save(); g.translate(x, yb); path([[-w / 2, -h], [w / 2, -h], [w * .32, 0], [-w * .32, 0]]); g.closePath(); g.fillStyle = 'rgba(14,16,16,.75)'; g.fill(); g.save(); g.clip();
  for (let i = 0; i < 150; i++) { const px = (hash(i * 3.3) - .5) * w, py = -hash(i * 5.7) * h * fill; g.save(); g.translate(px, py); g.rotate(hash(i * 7.1) * 3); rr(-13, -7, 26, 14, 6); g.fillStyle = ['#8a6a3a', '#a07e48', '#6e5228'][i % 3]; g.fill(); g.strokeStyle = 'rgba(30,18,6,.7)'; g.lineWidth = 2; g.stroke(); g.restore(); } g.restore();
  g.strokeStyle = '#b8beb8'; g.lineWidth = 3; g.beginPath(); for (let k = 0; k <= 12; k++) { const u = k / 12; g.moveTo(lerp(-w / 2, w / 2, u), -h); g.lineTo(lerp(-w * .32, w * .32, u), 0); } for (let k = 1; k < 4; k++) { const u = k / 4, ww = lerp(w / 2, w * .32, u); g.moveTo(-ww, -h + u * h); g.lineTo(ww, -h + u * h); } g.stroke();
  path([[-w / 2, -h], [w / 2, -h], [w * .32, 0], [-w * .32, 0]]); g.closePath(); g.strokeStyle = '#0a0c0c'; g.lineWidth = 5; g.stroke(); rr(-w / 2 - 8, -h - 14, w + 16, 16, 4); fs('#8a908c', 3, '#0a0c0c'); g.restore(); }
function waterBottle(x, yt, s, lvl = .7) { g.save(); g.translate(x, yt); g.scale(s, s); const P = () => { g.beginPath(); g.moveTo(-34, 0); g.lineTo(34, 0); g.lineTo(34, 150); g.quadraticCurveTo(34, 186, 10, 196); g.lineTo(10, 214); g.lineTo(-10, 214); g.lineTo(-10, 196); g.quadraticCurveTo(-34, 186, -34, 150); g.closePath(); };
  P(); g.fillStyle = 'rgba(170,200,205,.22)'; g.fill(); g.save(); P(); g.clip(); g.fillStyle = 'rgba(70,140,170,.6)'; g.fillRect(-40, 214 - 214 * lvl, 80, 214); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(-26, 10, 9, 170); g.restore(); P(); g.strokeStyle = '#0a0c0c'; g.lineWidth = 4; g.stroke();
  rr(-38, -12, 76, 14, 4); fs('#6a706c', 3, '#0a0c0c'); line([[0, 214], [14, 250], [34, 262]], 11, '#0a0c0c'); line([[0, 214], [14, 250], [34, 262]], 6, '#c8ccc8'); circ(36, 264, 5, '#e8f4ff'); g.restore(); }
const HABTEX = paint(mk(1600, 2600), (w, h) => { g.translate(HAB.ox, HAB.oy);
  g.fillStyle = lg(0, -300, 0, 1500, ['#566060', '#434c4a', '#30363a']); g.fillRect(-260, -300, 1600, 1810); grain(-260, -300, 1600, 1810, 1400, 'rgba(0,0,0,A)', 0, 31); grain(-260, -300, 1600, 1810, 500, 'rgba(255,255,255,A)', 0, 33); grain(-260, -300, 1600, 1810, 300, 'rgba(0,0,0,A)', 1, 35);
  for (let i = 0; i < 5; i++) { const x = -260 + i * 400; g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x - 3, -300, 6, 1810); g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(x + 4, -300, 3, 1810); for (let k = 0; k < 12; k++) { circ(x - 16, -260 + k * 150, 7, '#222826'); circ(x - 17, -262 + k * 150, 3, 'rgba(255,255,255,.3)'); circ(x + 18, -260 + k * 150, 7, '#222826'); } }
  for (let i = 0; i < 16; i++) { const x = -260 + hash(i * 3.9) * 1600, y = -200 + hash(i * 5.3) * 1300; g.fillStyle = lg(0, y, 0, y + 260, ['rgba(60,40,20,.28)', 'rgba(60,40,20,0)']); g.fillRect(x, y, 10 + 20 * hash(i), 260); }
  // mesh stair tunnels between the columns of nest boxes
  for (const tx of [250, 770]) { rr(tx - 44, -300, 88, 1800, 4); g.fillStyle = '#141818'; g.fill(); g.save(); g.beginPath(); g.rect(tx - 40, -300, 80, 1800); g.clip(); g.strokeStyle = 'rgba(190,200,196,.6)'; g.lineWidth = 2.5; g.beginPath(); for (let k = -10; k < 130; k++) { g.moveTo(tx - 40, -300 + k * 16); g.lineTo(tx + 40, -300 + k * 16 + 80); g.moveTo(tx + 40, -300 + k * 16); g.lineTo(tx - 40, -300 + k * 16 + 80); } g.stroke(); g.restore(); g.strokeStyle = '#0a0c0c'; g.lineWidth = 6; g.strokeRect(tx - 44, -300, 88, 1800); g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(tx - 40, -300, 5, 1800); }
  // three tiers of nest boxes, each with its number stencilled on
  [520, 820, 1120].forEach((ly, r) => { for (let i = 0; i < 6; i++) { const bx = [-200, 30, 330, 550, 860, 1090][i], bw = 180, bh = 170; rr(bx, ly - bh, bw, bh, 6); g.fillStyle = lg(bx, 0, bx + bw, 0, ['#6a7270', '#8a928e', '#4e5654']); g.fill(); g.strokeStyle = '#0a0c0c'; g.lineWidth = 5; g.stroke(); grain(bx, ly - bh, bw, bh, 40, 'rgba(0,0,0,A)', 0, bx + r);
      circ(bx + bw / 2, ly - bh * .5, 50, '#050606'); circ(bx + bw / 2, ly - bh * .5, 50, '#0a0c0c', 6); g.strokeStyle = 'rgba(255,255,255,.2)'; g.lineWidth = 3; g.beginPath(); g.arc(bx + bw / 2, ly - bh * .5, 54, .4, 2.2); g.stroke();
      g.strokeStyle = '#b8a060'; g.lineWidth = 2.5; g.lineCap = 'round'; g.beginPath(); for (let k = 0; k < 12; k++) { const a = .3 + hash(k + i + r) * 2.5; g.moveTo(bx + bw / 2 + Math.cos(a) * 30, ly - bh * .5 + Math.sin(a) * 34); g.lineTo(bx + bw / 2 + Math.cos(a) * (52 + 20 * hash(k * 3)), ly - bh * .5 + Math.sin(a) * (50 + 16 * hash(k))); } g.stroke();
      g.font = '26px Anton'; g.fillStyle = 'rgba(10,12,12,.75)'; g.textAlign = 'left'; g.fillText('ABC'[r] + (i + 1), bx + 10, ly - bh + 30); for (const [cx_, cy_] of [[10, 10], [bw - 10, 10], [10, bh - 10], [bw - 10, bh - 10]]) circ(bx + cx_, ly - bh + cy_, 4, '#1c2220'); }
    g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(-260, ly + 30, 1600, 34); rr(-260, ly, 1600, 30, 2); g.fillStyle = lg(0, ly, 0, ly + 30, ['#a8b0ac', '#6a726e', '#3e4644']); g.fill(); g.strokeStyle = '#0a0c0c'; g.lineWidth = 4; g.stroke(); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(-260, ly + 2, 1600, 4); for (let k = 0; k < 22; k++) circ(-240 + k * 74, ly + 17, 4, '#262c2a'); for (const bx of [-120, 400, 900, 1280]) { path([[bx, ly + 30], [bx, ly + 110], [bx + 70, ly + 30]]); g.closePath(); fs('#3a4240', 4, '#0a0c0c'); } });
  // feeders and bottles that never run out
  hopper(60, 1470, 230, 230, .85); hopper(540, 1470, 230, 230, .9); hopper(1020, 1470, 230, 230, .8); waterBottle(380, 1180, 1.05, .75); waterBottle(900, 1180, 1.05, .8); waterBottle(-150, 1180, 1.05, .7);
  // the name plate
  rr(330, 250 - 300 + 80, 420, 86, 6); fs(lg(0, 30, 0, 116, ['#c8ccc4', '#8a908a']), 5, '#0a0c0c'); for (const [cx_, cy_] of [[346, 46], [734, 46], [346, 100], [734, 100]]) circ(cx_, cy_, 6, '#3a403e'); g.font = '56px Anton'; g.fillStyle = '#1a1e1c'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('UNIVERSE 25', 540, 76);
  // floor: bedding, then the front rim of the pen
  g.fillStyle = lg(0, 1500, 0, 1800, ['#8c7c58', '#6a5c40', '#463c2a']); g.fillRect(-260, 1500, 1600, 320); for (let i = 0; i < 2600; i++) { const x = -260 + hash(i * 1.37) * 1600, y = 1502 + hash(i * 2.71) * 310, d = (y - 1500) / 310; g.save(); g.translate(x, y); g.rotate(hash(i * 3.3) * 3); g.fillStyle = ['#b8a476', '#9a8658', '#6e5e3c', '#d0bc8c'][i % 4]; g.fillRect(-3 - 5 * d, -2, 6 + 9 * d, 3 + 3 * d); g.restore(); }
  g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(-260, 1500, 1600, 22); rr(-260, 1800, 1600, 60, 0); g.fillStyle = lg(0, 1800, 0, 1860, ['#b0b8b4', '#6a726e', '#2e3432']); g.fill(); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(-260, 1802, 1600, 5); for (let k = 0; k < 22; k++) circ(-240 + k * 74, 1832, 6, '#222826'); g.fillStyle = '#0a0b0c'; g.fillRect(-260, 1860, 1600, 500);
});
function habitat(t, o = {}) { g.drawImage(HABTEX, -HAB.ox, -HAB.oy); const on = o.light === undefined ? 1 : o.light;
  for (const lx of [200, 880]) { rr(lx - 170, 150, 340, 26, 12); g.fillStyle = `rgba(240,248,240,${.25 + .75 * on})`; g.fill(); g.strokeStyle = '#0a0c0c'; g.lineWidth = 4; g.stroke(); if (on > .05) { glow(lx, 170, 420, o.lc || '255,240,205', .35 * on); L(lx, 300, 1100, o.lc || C.warm, .9 * on, .1 * on); } }
  if (o.grime) { g.save(); g.globalAlpha = o.grime; for (let i = 0; i < 160; i++) { const x = -260 + hash(i * 3.1 + 4) * 1600, r = Math.floor(hash(i * 9.7) * 4), y = [520, 820, 1120, 1500][r] - 4 + (r === 3 ? hash(i * 2.2) * 280 : 0); ell(x, y, 8 + 7 * hash(i), 4 + 2 * hash(i * 5)); g.fillStyle = '#1e160c'; g.fill(); } for (let i = 0; i < 26; i++) { const x = -260 + hash(i * 6.1) * 1600, y = -100 + hash(i * 4.3) * 1500; g.fillStyle = lg(0, y, 0, y + 320, ['rgba(40,26,10,.5)', 'rgba(40,26,10,0)']); g.fillRect(x, y, 14 + 26 * hash(i), 320); } g.restore(); }
  if (o.webs) { g.save(); g.globalAlpha = o.webs; g.strokeStyle = 'rgba(230,236,232,.5)'; g.lineWidth = 2; for (const [cx_, cy_, sg] of [[-60, 160, 1], [1140, 160, -1], [-60, 540, 1], [1140, 840, -1]]) { for (let k = 0; k < 7; k++) { const a = k / 6 * 1.57; g.beginPath(); g.moveTo(cx_, cy_); g.lineTo(cx_ + sg * Math.cos(a) * 240, cy_ + Math.sin(a) * 240); g.stroke(); } for (let r = 1; r < 5; r++) { g.beginPath(); for (let k = 0; k < 7; k++) { const a = k / 6 * 1.57, rr_ = r * 52 + (k % 2) * 10; k ? g.lineTo(cx_ + sg * Math.cos(a) * rr_, cy_ + Math.sin(a) * rr_) : g.moveTo(cx_ + sg * Math.cos(a) * rr_, cy_ + Math.sin(a) * rr_); } g.stroke(); } } g.restore(); } }
// population curve on a glass card: k 0..1 the rise, fall 0..1 the collapse
function popCard(x, y, k, fall, num, lbl, col = '#7affb0') { g.save(); g.translate(x, y); glass(-440, -150, 880, 300, 30, 'rgba(255,255,255,.55)', 3); text(num, -416, -66, 110, col, 'Anton', 'left', 8); text(lbl, -412, 20, 32, '#e8ecf0', 'Anton', 'left');
  const gx = 60, gw = 340, gy = 110, gh = 220, f = u => u <= 1 ? 1 / (1 + Math.exp(-9 * (u - .55))) : (1 / (1 + Math.exp(-9 * .45))) * (1 - ss(u - 1)); line([[gx, gy - gh], [gx, gy], [gx + gw, gy]], 3, 'rgba(255,255,255,.6)'); g.beginPath(); const end = k + fall; for (let i = 0; i <= 60; i++) { const u = i / 60 * end, px = gx + u / 2 * gw, py = gy - f(u) * gh * .98; i ? g.lineTo(px, py) : g.moveTo(px, py); } g.strokeStyle = fall > 0 ? '#ff5068' : col; g.lineWidth = 7; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); circ(gx + end / 2 * gw, gy - f(end) * gh * .98, 10, '#fff'); g.restore(); }
// ---------- the blueprint ----------
function blueprint(x, y, s, k, t) { g.save(); g.translate(x, y); g.rotate(-.03); g.scale(s, s); cshadow(14, 30, 520, 60, .5); rr(-470, -470, 940, 940, 6); g.fillStyle = lg(0, -470, 0, 470, ['#24507a', '#1a3c60']); g.fill(); g.strokeStyle = '#0a141e'; g.lineWidth = 6; g.stroke();
  g.strokeStyle = 'rgba(200,225,255,.12)'; g.lineWidth = 1.5; g.beginPath(); for (let i = -440; i <= 440; i += 40) { g.moveTo(i, -470); g.lineTo(i, 470); g.moveTo(-470, i); g.lineTo(470, i); } g.stroke();
  const ink = 'rgba(225,240,255,.92)', dr = (pts, k0, k1, w = 4) => { const u = clamp((k - k0) / (k1 - k0)); if (u <= 0) return; const n = pts.length - 1, m = u * n, P = pts.slice(0, Math.floor(m) + 1); if (m < n) { const i = Math.floor(m), f = m - i; P.push([lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]); } line(P, w, ink); };
  dr([[-300, -300], [300, -300], [300, 300], [-300, 300], [-300, -300]], 0, .3, 6); dr([[-270, -270], [270, -270], [270, 270], [-270, 270], [-270, -270]], .1, .35, 2.5);
  for (let sd = 0; sd < 4; sd++) for (let i = 0; i < 4; i++) { const u = -210 + i * 140, k0 = .3 + (sd * 4 + i) * .02; g.save(); g.rotate(sd * Math.PI / 2); dr([[u - 34, -300], [u - 34, -390], [u + 34, -390], [u + 34, -300]], k0, k0 + .08, 3.5); if (k > k0 + .08) { for (let j = 0; j < 4; j++) line([[u - 34, -322 - j * 20], [u + 34, -322 - j * 20]], 1.5, 'rgba(225,240,255,.5)'); } g.restore(); }
  if (k > .7) { const a = clamp((k - .7) / .15); g.globalAlpha = a; circ(0, 0, 60, ink, 3); line([[-60, 0], [60, 0]], 2, ink); line([[0, -60], [0, 60]], 2, ink); g.font = '600 44px Caveat'; g.fillStyle = ink; g.textAlign = 'center'; g.fillText('2.7 m', 0, 436); line([[-300, 400], [300, 400]], 2.5, ink); line([[-300, 386], [-300, 414]], 2.5, ink); line([[300, 386], [300, 414]], 2.5, ink); g.textAlign = 'left'; g.fillText('256 pugad', -250, -180); g.fillText('pagkain: walang ubos', -250, -120); g.fillText('tubig: walang ubos', -250, 130); g.fillText('kaaway: 0', -250, 190); g.font = '50px Anton'; g.fillText('UNIVERSE 25', -452, -416); g.globalAlpha = 1; }
  g.restore(); }
// ---------- the apartment block: the same wall, with people ----------
let SITSPR = null;
function sitSprite() { if (SITSPR) return SITSPR; const c = mk(360, 360); paint(c, () => { figure(120, 210, 420, POSE.sit, { lx: 1, ly: -.5, rim: 'rgba(120,170,255,.9)' }); g.save(); g.translate(120 + .34 * 420, 210 - .04 * 420); g.rotate(-.5); rr(-9, -22, 18, 44, 4); g.fillStyle = '#bfe0ff'; g.fill(); g.strokeStyle = '#05060a'; g.lineWidth = 3; g.stroke(); g.restore(); }); return SITSPR = c; }
function cellBlock(t, o = {}) { const cw = 330, ch = 350, cols = 5, rows = 7, x0 = 540 - cols * cw / 2, y0 = 900 - rows * ch / 2; g.fillStyle = '#0c0e14'; g.fillRect(-1400, -1500, 3900, 4900); const spr = sitSprite();
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const x = x0 + c * cw, y = y0 + r * ch, h0 = hash(r * 7 + c * 3.1), mid = r === 3 && c === 2;
    rr(x + 14, y + 14, cw - 28, ch - 40, 4); g.fillStyle = lg(0, y, 0, y + ch, ['#343c58', '#20263a']); g.fill(); g.strokeStyle = '#05060a'; g.lineWidth = 5; g.stroke();
    rr(x + cw - 120, y + 50, 76, 110, 3); g.fillStyle = lg(0, y + 50, 0, y + 160, ['#1c2848', '#3a4470']); g.fill(); g.strokeStyle = '#05060a'; g.lineWidth = 4; g.stroke(); for (let k = 0; k < 5; k++) if (hash(k + r * 5 + c) > .4) { g.fillStyle = 'rgba(255,220,150,.7)'; g.fillRect(x + cw - 112 + (k % 2) * 30, y + 64 + Math.floor(k / 2) * 30, 10, 12); }
    rr(x + 30, y + ch - 110, 190, 26, 6); fs('#2c3248', 3, '#05060a'); rr(x + 24, y + ch - 150, 30, 66, 6); fs('#1c2030', 3, '#05060a');
    const fl = .7 + .3 * Math.sin(t * (2 + 3 * h0) + r * 3 + c); g.drawImage(spr, x + 40, y + ch - 318, 250, 250); glow(x + 196, y + ch - 190, 120, '120,180,255', .5 * fl); L(x + 190, y + ch - 190, 210, '130,180,255', .9 * fl, 0);
    g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(x + 14, y + ch - 26, cw - 28, 12);
    g.font = '24px Anton'; g.fillStyle = 'rgba(200,210,230,.5)'; g.textAlign = 'left'; g.fillText('ABCDEFG'[r] + (c + 1), x + 26, y + 46);
    if (mid && o.mark) { g.strokeStyle = `rgba(255,201,77,${o.mark})`; g.lineWidth = 8; g.strokeRect(x + 10, y + 10, cw - 20, ch - 32); } }
  for (let r = 0; r <= rows; r++) { const y = y0 + r * ch - 12; rr(x0 - 60, y, cols * cw + 120, 24, 2); g.fillStyle = lg(0, y, 0, y + 24, ['#8a928e', '#4a524e', '#2a302e']); g.fill(); g.strokeStyle = '#05060a'; g.lineWidth = 3; g.stroke(); for (let k = 0; k < 24; k++) circ(x0 - 40 + k * 76, y + 12, 3.5, '#1a1e1c'); }
  for (let c = 0; c <= cols; c++) { const x = x0 + c * cw; rr(x - 13, y0 - 30, 26, rows * ch + 60, 2); g.fillStyle = '#10141a'; g.fill(); g.save(); g.beginPath(); g.rect(x - 11, y0 - 30, 22, rows * ch + 60); g.clip(); g.strokeStyle = 'rgba(170,184,190,.5)'; g.lineWidth = 2; g.beginPath(); for (let k = -4; k < 190; k++) { g.moveTo(x - 11, y0 - 30 + k * 14); g.lineTo(x + 11, y0 - 30 + k * 14 + 22); g.moveTo(x + 11, y0 - 30 + k * 14); g.lineTo(x - 11, y0 - 30 + k * 14 + 22); } g.stroke(); g.restore(); } }

// ---------- an engraved science plate: aged paper, ink borders, handwriting ----------
const PLATETEX = paint(mk(1600, 2600), (w, h) => { g.translate(260, 300);
  g.fillStyle = lg(0, -300, 0, 2300, ['#e8dcc0', '#dccca8', '#cdb98e']); g.fillRect(-260, -300, 1600, 2600);
  grain(-260, -300, 1600, 2600, 2400, 'rgba(90,60,20,A)', 0, 71); grain(-260, -300, 1600, 2600, 900, 'rgba(90,60,20,A)', 1, 73);
  for (let i = 0; i < 26; i++) { const x = -260 + hash(i * 3.1) * 1600, y = -300 + hash(i * 5.7) * 2600, r = 20 + 90 * hash(i * 2.3); g.fillStyle = rg(x, y, 0, r, ['rgba(140,90,30,.22)', 'rgba(140,90,30,0)']); g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  g.fillStyle = rg(540, 900, 600, 1500, ['rgba(0,0,0,0)', 'rgba(110,70,20,.35)']); g.fillRect(-260, -300, 1600, 2600);
  g.strokeStyle = '#2a1a0c'; g.lineWidth = 6; g.strokeRect(30, 40, 1020, 1840); g.lineWidth = 2; g.strokeRect(46, 56, 988, 1808);
  for (const [cx, cy, sx, sy] of [[46, 56, 1, 1], [1034, 56, -1, 1], [46, 1864, 1, -1], [1034, 1864, -1, -1]]) { g.save(); g.translate(cx, cy); g.scale(sx, sy); g.strokeStyle = '#2a1a0c'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(10, 60); g.quadraticCurveTo(10, 10, 60, 10); g.moveTo(20, 80); g.quadraticCurveTo(24, 24, 80, 20); g.stroke(); circ(30, 30, 7, '#2a1a0c'); g.restore(); }
  // a scale bar and a north-south arrow, like an old atlas
  g.save(); g.translate(120, 1790); for (let k = 0; k < 4; k++) { rr(k * 60, 0, 60, 14, 0); g.fillStyle = k % 2 ? '#e8dcc0' : '#2a1a0c'; g.fill(); } g.strokeStyle = '#2a1a0c'; g.lineWidth = 2; g.strokeRect(0, 0, 240, 14); g.font = '600 30px Caveat'; g.fillStyle = '#2a1a0c'; g.textAlign = 'left'; g.fillText('0', -6, -8); g.fillText('2,000 km', 190, -8); g.restore();
  g.save(); g.translate(960, 1760); line([[0, 60], [0, -50]], 3, '#2a1a0c'); path([[-14, -30], [0, -64], [14, -30]]); g.closePath(); g.fillStyle = '#2a1a0c'; g.fill(); g.font = '600 32px Caveat'; g.fillStyle = '#2a1a0c'; g.textAlign = 'center'; g.fillText('N', 0, -74); g.restore();
});
function plate(t) { g.drawImage(PLATETEX, -260, -300); }
// the Earth cut in half, engraved: crust strata, mantle plumes, outer-core currents, inner-core crystals
const ER = 560, EARTHTEX = paint(mk(2 * ER + 40, 2 * ER + 40), (w, h) => { g.translate(ER + 20, ER + 20); const R = ER;
  const ring = (r0, r1, c0, c1) => { g.beginPath(); g.arc(0, 0, r1 * R, 0, TAU); g.arc(0, 0, r0 * R, 0, TAU, true); g.fillStyle = rg(0, 0, r0 * R, r1 * R, [c0, c1]); g.fill(); };
  ring(.546, .985, '#e0703a', '#8a3018'); ring(.19, .546, '#f8c040', '#d07a18'); circ(0, 0, .19 * R, rg(0, 0, 0, .19 * R, ['#fffbe6', '#ffe38a', '#f6b83a']));
  // mantle: plumes rising from the core, sinking slabs, stippled rock
  g.save(); g.beginPath(); g.arc(0, 0, .985 * R, 0, TAU); g.arc(0, 0, .546 * R, 0, TAU, true); g.clip();
  for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + .2; g.save(); g.rotate(a); g.beginPath(); g.moveTo(.55 * R, -18); g.bezierCurveTo(.68 * R, -40, .72 * R, 30, .84 * R, 0); g.bezierCurveTo(.9 * R, -30, .93 * R, -60, .96 * R, -90); g.lineTo(.96 * R, 90); g.bezierCurveTo(.92 * R, 60, .88 * R, 40, .84 * R, 40); g.bezierCurveTo(.72 * R, 70, .66 * R, 30, .55 * R, 18); g.closePath(); g.fillStyle = 'rgba(255,190,90,.35)'; g.fill(); g.strokeStyle = 'rgba(70,16,4,.6)'; g.lineWidth = 2.5; g.stroke(); g.restore(); }
  for (let i = 0; i < 6; i++) { const a = (i + .5) / 6 * TAU; g.save(); g.rotate(a); g.beginPath(); g.moveTo(.98 * R, -30); g.quadraticCurveTo(.8 * R, -10, .6 * R, -50); g.lineTo(.6 * R, -20); g.quadraticCurveTo(.8 * R, 20, .98 * R, 20); g.closePath(); g.fillStyle = 'rgba(70,20,10,.35)'; g.fill(); g.restore(); }
  for (let i = 0; i < 2600; i++) { const a = hash(i * 1.37) * TAU, r = (.55 + .43 * hash(i * 2.11)) * R; circ(Math.cos(a) * r, Math.sin(a) * r, .8 + 1.6 * hash(i * 3.3), `rgba(50,10,2,${.25 + .3 * hash(i)})`); }
  for (let k = 0; k < 14; k++) { g.beginPath(); g.arc(0, 0, (.57 + k * .03) * R, 0, TAU); g.strokeStyle = 'rgba(60,14,4,.12)'; g.lineWidth = 1.5; g.stroke(); } g.restore();
  // outer core: molten iron spiralling currents
  g.save(); g.beginPath(); g.arc(0, 0, .546 * R, 0, TAU); g.arc(0, 0, .19 * R, 0, TAU, true); g.clip(); g.lineCap = 'round';
  for (let i = 0; i < 70; i++) { const a0 = hash(i * 3.7) * TAU, r0 = (.21 + .32 * hash(i * 5.3)) * R; g.beginPath(); for (let k = 0; k <= 20; k++) { const a = a0 + k * .06, r = r0 + Math.sin(k * .5 + i) * 10; k ? g.lineTo(Math.cos(a) * r, Math.sin(a) * r) : g.moveTo(Math.cos(a) * r, Math.sin(a) * r); } g.strokeStyle = i % 3 ? 'rgba(140,60,6,.45)' : 'rgba(255,250,220,.6)'; g.lineWidth = 2 + 3 * hash(i); g.stroke(); }
  g.restore();
  // inner core: iron crystals
  g.save(); g.beginPath(); g.arc(0, 0, .19 * R, 0, TAU); g.clip(); for (let i = 0; i < 40; i++) { const x = (hash(i * 3.1) - .5) * .38 * R, y = (hash(i * 7.3) - .5) * .38 * R, s = 10 + 16 * hash(i); g.beginPath(); for (let k = 0; k < 6; k++) { const a = k / 6 * TAU + i; k ? g.lineTo(x + Math.cos(a) * s, y + Math.sin(a) * s) : g.moveTo(x + Math.cos(a) * s, y + Math.sin(a) * s); } g.closePath(); g.strokeStyle = 'rgba(180,120,20,.5)'; g.lineWidth = 2; g.stroke(); } g.restore();
  // crust: thin band of strata with mountains and ocean dips, then ink rings
  g.beginPath(); g.arc(0, 0, R, 0, TAU); g.arc(0, 0, .985 * R, 0, TAU, true); g.fillStyle = '#6a5a44'; g.fill(); for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(0, 0, (.988 + k * .004) * R, 0, TAU); g.strokeStyle = ['#8a6a44', '#a88a5a', '#4a3a2a'][k]; g.lineWidth = 2; g.stroke(); }
  for (let i = 0; i < 70; i++) { const a = i / 70 * TAU, up = hash(i * 2.9) > .55; if (up) { g.save(); g.rotate(a); path([[R - 2, -14], [R + 10 + 14 * hash(i), 0], [R - 2, 14]]); g.closePath(); g.fillStyle = '#5a4a36'; g.fill(); g.strokeStyle = INKC; g.lineWidth = 1.5; g.stroke(); g.restore(); } else { g.save(); g.rotate(a); rr(R - 6, -16, 8, 32, 2); g.fillStyle = '#2a5a8a'; g.fill(); g.restore(); } }
  [[.546, 5], [.19, 4], [.985, 3], [1, 6]].forEach(([r, lw]) => circ(0, 0, r * R, INKC, lw));
  g.save(); g.beginPath(); g.arc(0, 0, R, 0, TAU); g.clip(); hatch(-R, -R, R, R, 9, .65, 'rgba(30,8,0,.16)', 1.3); hatch(-R, 0, R, R, 9, -.65, 'rgba(30,8,0,.12)', 1.3); g.restore();
});
// layer callouts written by hand on the plate
function handNote(s, x, y, tx, ty, size = 40) { g.strokeStyle = '#2a1a0c'; g.lineWidth = 2.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + tx) / 2, y - 30, tx, ty); g.stroke(); circ(tx, ty, 6, '#2a1a0c'); g.font = `600 ${size}px Caveat`; g.fillStyle = '#2a1a0c'; g.textAlign = x < tx ? 'right' : 'left'; g.textBaseline = 'middle'; g.fillText(s, x + (x < tx ? -10 : 10), y); }

// ================= object 3: a person in profile, smooth limbs, clothes with folds, a real face =================
function tube(J, ws, pal, o = {}) { const C_ = chaikin(J, 3), n = C_.length, D = [0]; for (let i = 1; i < n; i++) D.push(D[i - 1] + Math.hypot(C_[i][0] - C_[i - 1][0], C_[i][1] - C_[i - 1][1])); const len = D[n - 1] || 1;
  const Wf = u => { const k = u * (ws.length - 1), i = Math.min(ws.length - 2, Math.floor(k)), f = k - i; return lerp(ws[i], ws[i + 1], f * f * (3 - 2 * f)); };
  const N_ = i => { const a = C_[Math.max(0, i - 1)], b = C_[Math.min(n - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]; };
  const Lf = [], Rt = []; for (let i = 0; i < n; i++) { const [nx, ny] = N_(i), w = Wf(D[i] / len) / 2; Lf.push([C_[i][0] + nx * w, C_[i][1] + ny * w]); Rt.unshift([C_[i][0] - nx * w, C_[i][1] - ny * w]); }
  const tip = C_[n - 1], [tnx, tny] = N_(n - 1), tw = Wf(1) / 2, ta = Math.atan2(tny, tnx), b0 = C_[0], [bnx, bny] = N_(0), bw = Wf(0) / 2, ba = Math.atan2(bny, bnx);
  const P = () => { g.beginPath(); Lf.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.arc(tip[0], tip[1], tw, ta, ta - Math.PI, true); Rt.forEach(q => g.lineTo(q[0], q[1])); g.arc(b0[0], b0[1], bw, ba + Math.PI, ba, true); g.closePath(); };
  P(); g.fillStyle = pal[1]; g.fill(); g.save(); P(); g.clip(); g.lineCap = 'round'; const W0 = Math.max(...ws);
  const off = (k, col, lw) => { g.beginPath(); for (let i = 0; i < n; i++) { const [nx, ny] = N_(i), w = Wf(D[i] / len) * k; i ? g.lineTo(C_[i][0] + nx * w, C_[i][1] + ny * w) : g.moveTo(C_[i][0] + nx * w, C_[i][1] + ny * w); } g.strokeStyle = col; g.lineWidth = lw; g.stroke(); };
  off(.4, pal[2], W0 * .42); off(-.32, pal[0], W0 * .26); if (o.rim) off(-.46, o.rim, W0 * .08);
  if (o.folds) for (let i = 2; i < n - 2; i += 3) { const [nx, ny] = N_(i), w = Wf(D[i] / len) / 2; g.beginPath(); g.moveTo(C_[i][0] + nx * w * .8, C_[i][1] + ny * w * .8); g.quadraticCurveTo(C_[i][0] + (C_[i + 1][0] - C_[i][0]) * 2, C_[i][1] + (C_[i + 1][1] - C_[i][1]) * 2, C_[i][0] - nx * w * .5, C_[i][1] - ny * w * .5); g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = Math.max(1, W0 * .04); g.stroke(); }
  g.restore(); P(); g.strokeStyle = INKC; g.lineWidth = Math.max(1.5, W0 * .06); g.lineJoin = 'round'; g.stroke(); return { tip, dir: Math.atan2(tip[1] - C_[n - 2][1], tip[0] - C_[n - 2][0]) }; }
const shade3 = c => [mixHexB(c, '#ffffff', .25), c, mixHexB(c, '#000000', .45)];
function hand2(p, dir, r, skin, o = {}) { g.save(); g.translate(p[0], p[1]); g.rotate(dir); ell(r * .3, 0, r * .75, r * .55); g.fillStyle = lg(0, -r * .6, 0, r * .6, skin); g.fill(); g.strokeStyle = INKC; g.lineWidth = Math.max(1.5, r * .12); g.stroke();
  const fist = o.fist; for (let k = 0; k < 4; k++) { const y = -r * .35 + k * r * .24; if (fist) { ell(r * .95, y, r * .26, r * .14); g.fillStyle = skin[1]; g.fill(); g.strokeStyle = INKC; g.lineWidth = Math.max(1, r * .08); g.stroke(); } else { line([[r * .8, y], [r * 1.55 - k * r * .1, y + r * .05]], r * .26, INKC); line([[r * .8, y], [r * 1.52 - k * r * .1, y + r * .05]], r * .17, skin[1]); } }
  line([[r * .2, -r * .4], [r * .75, -r * .8]], r * .3, INKC); line([[r * .2, -r * .4], [r * .74, -r * .78]], r * .2, skin[0]); g.restore(); }
// pose = the same joint dict the figure() poses use (units of height h, origin at hip)
function person2(x, y, h, P, o = {}) { const sk = shade3(o.skin || '#b07a58'), sh_ = shade3(o.shirt || '#e8e4dc'), pa = shade3(o.pants || '#2a3a6a'), shoe = shade3(o.shoes || '#2a2420'), rim = o.rim || 'rgba(255,220,170,.55)'; const sc = p => [p[0] * h, p[1] * h];
  g.save(); g.translate(x, y); g.scale(o.dir || 1, 1); g.lineCap = 'round';
  const shorts = o.shorts; const leg = (hip, kn, ft, far) => { const pal = far ? pa.map(c => mixHexB(c, '#000000', .3)) : pa; if (shorts) { tube([hip, kn.map((v, i) => lerp(hip[i], v, .55))], [h * .13, h * .11], pal, { folds: 1 }); tube([kn.map((v, i) => lerp(hip[i], v, .5)), kn, ft], [h * .065, h * .06, h * .045], far ? sk.map(c => mixHexB(c, '#000000', .3)) : sk, { rim: far ? null : rim }); } else tube([hip, kn, ft], [h * .12, h * .1, h * .08], pal, { folds: 1, rim: far ? null : rim });
    g.save(); g.translate(ft[0], ft[1]); rr(-h * .03, -h * .035, h * .13, h * .05, h * .02); g.fillStyle = lg(0, -h * .035, 0, h * .015, far ? shoe.map(c => mixHexB(c, '#000000', .3)) : shoe); g.fill(); g.strokeStyle = INKC; g.lineWidth = Math.max(1.5, h * .006); g.stroke(); line([[-h * .03, h * .012], [h * .1, h * .012]], Math.max(1.5, h * .006), '#e8e4dc'); g.restore(); };
  const arm = (shp, el, ha, far) => { const pal = far ? sh_.map(c => mixHexB(c, '#000000', .3)) : sh_; tube([shp, el.map((v, i) => lerp(shp[i], v, .7))], [h * .085, h * .072], pal, { folds: 1 }); const R = tube([el.map((v, i) => lerp(shp[i], v, .62)), el, ha], [h * .05, h * .045, h * .04], far ? sk.map(c => mixHexB(c, '#000000', .3)) : sk, { rim: far ? null : rim }); hand2(ha, R.dir, h * .038, far ? sk.map(c => mixHexB(c, '#000000', .3)) : sk, { fist: o.fist }); };
  const hip = sc(P.hip), shp = sc(P.sh); leg(hip, sc(P.kn2), sc(P.ft2), 1); arm([shp[0] - h * .02, shp[1] + h * .02], sc(P.el2), sc(P.ha2), 1);
  // torso: a shirt with a hem, collar, shoulder seam and folds; shoulders round, chest forward
  const dx = shp[0] - hip[0], dy = shp[1] - hip[1], ang = Math.atan2(dy, dx) + Math.PI / 2; g.save(); g.translate(hip[0], hip[1]); g.rotate(ang); const L_ = Math.hypot(dx, dy), w = h * .15;
  const TP = () => { g.beginPath(); g.moveTo(-w * .5, h * .04); g.bezierCurveTo(-w * .6, -L_ * .3, -w * .7, -L_ * .75, -w * .46, -L_ * 1.0); g.quadraticCurveTo(-w * .1, -L_ * 1.12, w * .3, -L_ * 1.04); g.bezierCurveTo(w * .62, -L_ * .95, w * .7, -L_ * .65, w * .55, -L_ * .4); g.quadraticCurveTo(w * .46, -L_ * .15, w * .5, h * .04); g.quadraticCurveTo(0, h * .07, -w * .5, h * .04); g.closePath(); };
  TP(); g.fillStyle = lg(-w * .6, 0, w * .6, 0, [sh_[2], sh_[1], sh_[0]]); g.fill(); g.save(); TP(); g.clip(); for (let k = 0; k < 5; k++) curve([-w * .4 + k * w * .18, -L_ * .1], [-w * .3 + k * w * .2, -L_ * .45], [-w * .35 + k * w * .19, -L_ * .8], Math.max(1, h * .004), 'rgba(0,0,0,.18)'); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(-w, -L_ * .06, 2 * w, h * .1); line([[-w * .6, -L_ * .02], [w * .6, -L_ * .02]], Math.max(1.5, h * .005), 'rgba(0,0,0,.35)'); g.restore();
  TP(); g.strokeStyle = INKC; g.lineWidth = Math.max(2, h * .007); g.stroke(); g.restore();
  leg(hip, sc(P.kn), sc(P.ft), 0);
  // neck and the head: profile skull, brow, nose, lips, chin, ear, eye, hair
  const nk = sc(P.nk), hd = sc(P.hd), r = h * (o.headK || .085); tube([[shp[0] + h * .01, shp[1] - h * .01], [nk[0], nk[1]], [hd[0] - r * .2, hd[1] + r * .5]], [h * .05, h * .045, h * .045], sk);
  g.save(); g.translate(hd[0], hd[1]); g.rotate(P.tilt || 0); sideHead(0, 0, r, { skin: sk, hair: o.hair || ['#1a141c', '#2a2232', '#4c4364'], hairStyle: o.hairStyle || 'tousled', eyes: o.eyes || 'open', mouth: o.mouth || 0, smile: o.smile || 0, t: o.t || 0 }); g.restore();
  arm([shp[0] + h * .01, shp[1] + h * .02], sc(P.el), sc(P.ha), 0);
  g.restore(); return { ank: [x + (o.dir || 1) * P.ft2[0] * h, y + P.ft2[1] * h - h * .02], hand: [x + (o.dir || 1) * P.ha2[0] * h, y + P.ha2[1] * h] }; }

// ================= object 1: the trapo - a generic Filipino politician, nobody in particular =================
// white barong with embroidery, slicked side-parted hair, the tarpaulin grin, a thumbs-up
const TP = { skin: ['#e0b08a', '#c8926a', '#9a6a48', '#6a4630'], hair: ['#0c0a0c', '#1e1a22', '#4a4458'], barong: ['#fbf8ee', '#e8e2d0', '#c4bca4'], under: '#efe9da' };
function thumbsUp(x, y, r, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0); const sk = TP.skin, lw = Math.max(2, r * .08);
  rr(-r * .55, -r * .2, r * 1.1, r * .95, r * .3); fs(lg(-r * .5, 0, r * .5, 0, [sk[0], sk[1], sk[2]]), lw, INKC);
  for (let k = 0; k < 4; k++) { const yy = -r * .05 + k * r * .22; line([[-r * .45, yy], [r * .2, yy]], lw * .7, 'rgba(90,50,30,.6)'); }
  rr(-r * .32, -r * 1.05, r * .42, r * .95, r * .2); fs(lg(-r * .3, 0, r * .1, 0, [sk[0], sk[1]]), lw, INKC); ell(-r * .11, -r * .9, r * .12, r * .08); g.fillStyle = 'rgba(255,240,230,.7)'; g.fill();
  rr(-r * .7, r * .6, r * 1.4, r * .6, r * .1); fs(lg(0, r * .6, 0, r * 1.2, TP.barong), lw, INKC); g.restore(); }
// the head, front view, at the origin; r = half the face height
function trapoHead(r, o = {}) { const sk = TP.skin, lw = Math.max(2, r * .035), smile = o.cold ? 0 : (o.smile === undefined ? 1 : o.smile), cold = o.cold || 0;
  // ears
  for (const sd of [-1, 1]) { ell(sd * r * .82, r * .05, r * .14, r * .22); fs(sk[1], lw, INKC); ell(sd * r * .84, r * .06, r * .06, r * .12); g.fillStyle = 'rgba(110,60,40,.5)'; g.fill(); }
  // face: a broad jaw, full cheeks, a soft second chin
  const F = () => { g.beginPath(); g.moveTo(-r * .78, -r * .3); g.bezierCurveTo(-r * .82, r * .35, -r * .62, r * .88, 0, r * .98); g.bezierCurveTo(r * .62, r * .88, r * .82, r * .35, r * .78, -r * .3); g.bezierCurveTo(r * .74, -r * .95, -r * .74, -r * .95, -r * .78, -r * .3); g.closePath(); };
  F(); g.fillStyle = rg(-r * .25, -r * .2, r * .1, r * 1.1, [sk[0], sk[1], sk[2]]); g.fill(); g.save(); F(); g.clip();
  hatch(r * .3, -r, r * 1, r, Math.max(3, r * .05), .9, 'rgba(90,50,30,.22)', Math.max(1, r * .012));
  curve([-r * .34, r * .9], [0, r * 1.02], [r * .34, r * .9], lw * .7, 'rgba(90,50,30,.4)');
  if (cold) { g.fillStyle = `rgba(10,6,10,${.55 * cold})`; g.fillRect(0, -r * 1.2, r * 1.2, r * 2.4); }
  g.restore(); F(); g.strokeStyle = INKC; g.lineWidth = lw; g.stroke();
  // hair: slicked back with a hard side part, glossy
  const Hh = () => { g.beginPath(); g.moveTo(-r * .82, -r * .1); g.bezierCurveTo(-r * .9, -r * .75, -r * .55, -r * 1.12, -r * .05, -r * 1.12); g.bezierCurveTo(r * .55, -r * 1.14, r * .92, -r * .8, r * .82, -r * .12); g.quadraticCurveTo(r * .74, -r * .55, r * .4, -r * .66); g.quadraticCurveTo(-r * .05, -r * .78, -r * .3, -r * .62); g.quadraticCurveTo(-r * .62, -r * .5, -r * .7, -r * .05); g.closePath(); };
  Hh(); g.fillStyle = lg(0, -r * 1.12, 0, -r * .2, TP.hair); g.fill(); g.save(); Hh(); g.clip(); g.lineCap = 'round';
  for (let k = 0; k < 14; k++) { const x0 = -r * .7 + k * r * .11; curve([x0, -r * .55], [x0 + r * .15, -r * 1.0], [x0 + r * .45, -r * 1.05], Math.max(1, r * .012), 'rgba(140,140,170,.35)'); }
  curve([-r * .4, -r * .98], [-r * .1, -r * 1.08], [r * .3, -r * 1.02], r * .06, 'rgba(230,230,255,.35)'); g.restore(); Hh(); g.strokeStyle = INKC; g.lineWidth = lw; g.stroke();
  line([[-r * .38, -r * .66], [-r * .2, -r * 1.06]], lw * .8, 'rgba(230,220,210,.5)');                // the part
  // brows: thick, raised in the grin, flat and low when cold
  for (const sd of [-1, 1]) { const by = -r * (.32 - .08 * cold) - r * .04 * smile; line([[sd * r * .12, by + sd * 0], [sd * r * .3, by - r * .06 * (1 - cold)], [sd * r * .52, by + r * .02]], r * .07, '#1a1216'); }
  // eyes: crescents when he grins for the camera, a flat cold stare when he does not
  for (const sd of [-1, 1]) { const ex = sd * r * .31, ey = -r * .14;
    if (smile > .5 && !cold) { curve([ex - r * .15, ey + r * .02], [ex, ey - r * .1], [ex + r * .15, ey + r * .02], lw * 1.2, '#1a1216'); curve([ex - r * .12, ey + r * .1], [ex, ey + r * .14], [ex + r * .12, ey + r * .1], lw * .5, 'rgba(90,50,30,.5)'); }
    else { ell(ex, ey, r * .14, r * .07 * (1 - .3 * cold)); g.fillStyle = '#f4ece0'; g.fill(); circ(ex + sd * -r * .02, ey, r * .055, '#2a1a10'); circ(ex + sd * -r * .02, ey, r * .03, '#000'); if (!cold) circ(ex - r * .03, ey - r * .02, r * .015, '#fff'); ell(ex, ey, r * .14, r * .07 * (1 - .3 * cold)); g.strokeStyle = INKC; g.lineWidth = lw * .8; g.stroke(); line([[ex - r * .16, ey - r * .06], [ex + r * .16, ey - r * .08]], lw * 1.2, '#1a1216'); } }
  // nose, cheeks, mouth
  curve([-r * .04, -r * .1], [-r * .1, r * .18], [-r * .14, r * .26], lw * .8, 'rgba(90,50,30,.6)'); ell(0, r * .28, r * .16, r * .08); g.fillStyle = 'rgba(150,90,60,.35)'; g.fill(); for (const sd of [-1, 1]) { ell(sd * r * .07, r * .3, r * .035, r * .022); g.fillStyle = '#4a2a1a'; g.fill(); }
  if (smile > .05 && !cold) { for (const sd of [-1, 1]) { ell(sd * r * .42, r * .3, r * .14, r * .08); g.fillStyle = 'rgba(220,120,100,.25)'; g.fill(); }
    const w = r * (.3 + .1 * smile); g.beginPath(); g.moveTo(-w, r * .44); g.quadraticCurveTo(0, r * (.44 + .38 * smile), w, r * .44); g.quadraticCurveTo(0, r * .52, -w, r * .44); g.closePath(); fs('#5a1a14', lw, INKC);
    g.save(); g.beginPath(); g.moveTo(-w, r * .44); g.quadraticCurveTo(0, r * (.44 + .38 * smile), w, r * .44); g.quadraticCurveTo(0, r * .52, -w, r * .44); g.closePath(); g.clip(); g.fillStyle = '#fbf6ea'; g.fillRect(-w, r * .4, 2 * w, r * .14); for (let k = -3; k <= 3; k++) line([[k * w / 4, r * .44], [k * w / 4, r * .54]], 1.2, 'rgba(120,100,80,.5)'); g.restore();
    for (const sd of [-1, 1]) curve([sd * w * 1.05, r * .38], [sd * w * 1.2, r * .44], [sd * w * 1.1, r * .52], lw * .6, 'rgba(90,50,30,.55)'); }
  else { line([[-r * .24, r * .5], [r * .24, r * .48]], lw * 1.2, '#3a1a14'); curve([-r * .3, r * .6], [0, r * .66], [r * .3, r * .6], lw * .5, 'rgba(90,50,30,.4)'); }
  line([[-r * .2, r * .38], [r * .2, r * .38]], lw * 1.6, 'rgba(26,18,22,.75)');            // a thin moustache
}
// bust: y = bottom edge, s = height; o.thumb shows the thumbs-up, o.cold drops the smile
function trapo(x, y, s, o = {}) { const r = s * .21, hy = -s * .63; g.save(); g.translate(x, y);
  // shoulders in a barong: sheer white over the camisa de chino, embroidery down the front
  const B = () => { g.beginPath(); g.moveTo(-s * .5, 0); g.bezierCurveTo(-s * .5, -s * .28, -s * .36, -s * .36, -s * .14, -s * .4); g.lineTo(s * .14, -s * .4); g.bezierCurveTo(s * .36, -s * .36, s * .5, -s * .28, s * .5, 0); g.closePath(); };
  B(); g.fillStyle = lg(-s * .5, 0, s * .5, 0, [TP.barong[2], TP.barong[0], TP.barong[1], TP.barong[2]]); g.fill(); g.save(); B(); g.clip();
  g.fillStyle = 'rgba(200,190,170,.35)'; g.fillRect(-s * .06, -s * .4, s * .12, s * .4); g.strokeStyle = 'rgba(150,140,120,.6)'; g.lineWidth = Math.max(1, s * .004);
  for (const sd of [-1, 1]) for (let k = 0; k < 8; k++) { const yy = -s * .36 + k * s * .045, xx = sd * s * .1; g.beginPath(); g.ellipse(xx, yy, s * .02, s * .012, sd * .6, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(xx, yy); g.quadraticCurveTo(xx + sd * s * .05, yy + s * .02, xx + sd * s * .03, yy + s * .04); g.stroke(); }
  for (let k = 0; k < 4; k++) circ(0, -s * .32 + k * s * .08, s * .008, '#cfc6b0');
  hatch(s * .2, -s * .4, s * .5, 0, Math.max(3, s * .012), .8, 'rgba(120,110,90,.25)', 1); g.restore(); B(); g.strokeStyle = INKC; g.lineWidth = Math.max(2, s * .008); g.stroke();
  // collar and neck
  rr(-r * .42, hy + r * .6, r * .84, s * .26, r * .1); fs(TP.skin[1], Math.max(2, s * .006), INKC); path([[-s * .12, -s * .4], [0, -s * .3], [s * .12, -s * .4]]); g.strokeStyle = INKC; g.lineWidth = Math.max(2, s * .008); g.stroke();
  g.save(); g.translate(0, hy); g.rotate(o.tilt || 0); trapoHead(r, o); g.restore();
  if (o.thumb) thumbsUp(s * .34, -s * .22, s * .1, { rot: -.1 });
  g.restore(); }
// ================= object 2: the tarpaulin =================
function tarp(x, y, w, h, t, o = {}) { const wave = o.wave === undefined ? 1 : o.wave; g.save(); g.translate(x, y);
  for (const [cx, cy] of [[-w / 2, -h / 2], [w / 2, -h / 2], [-w / 2, h / 2], [w / 2, h / 2]]) line([[cx, cy], [cx * 1.08, cy * 1.25]], 3, '#3a3020');
  const P = () => { g.beginPath(); g.moveTo(-w / 2, -h / 2); for (let k = 0; k <= 10; k++) g.lineTo(-w / 2 + k * w / 10, -h / 2 + Math.sin(k * .8 + t * 2) * 4 * wave); for (let k = 0; k <= 10; k++) g.lineTo(w / 2 - k * w / 10, h / 2 + Math.sin(k * .9 + t * 2.2) * 5 * wave); g.closePath(); };
  P(); g.fillStyle = lg(0, -h / 2, 0, h / 2, ['#1c4fa0', '#2a6ad0', '#1c4fa0']); g.fill(); g.save(); P(); g.clip();
  g.fillStyle = '#e8c020'; g.beginPath(); g.moveTo(-w / 2, h * .2); g.quadraticCurveTo(0, h * .05, w / 2, h * .25); g.lineTo(w / 2, h / 2); g.lineTo(-w / 2, h / 2); g.closePath(); g.fill();
  g.fillStyle = '#d02a30'; g.beginPath(); g.moveTo(-w / 2, h * .32); g.quadraticCurveTo(0, h * .18, w / 2, h * .37); g.lineTo(w / 2, h / 2); g.lineTo(-w / 2, h / 2); g.closePath(); g.fill();
  for (let i = 0; i < 9; i++) star5(-w * .45 + i * w * .11, -h * .4, h * .03, '#f8e060');
  trapo(-w * .25, h * .5, h * .95, { thumb: 1, smile: 1, cold: o.cold || 0 });
  g.font = `${Math.round(h * .16)}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = h * .03; g.strokeStyle = '#0a1a40'; g.fillStyle = '#ffffff';
  const t1 = o.t1 || 'PARA SA INYO,', t2 = o.t2 || 'MULA SA AKIN'; g.strokeText(t1, w * .2, -h * .14); g.fillText(t1, w * .2, -h * .14); g.fillStyle = '#ffe060'; g.strokeText(t2, w * .2, h * .06); g.fillText(t2, w * .2, h * .06);
  grain(-w / 2, -h / 2, w, h, 300, 'rgba(255,255,255,A)', 0, 41); g.fillStyle = lg(-w / 2, 0, w / 2, 0, ['rgba(0,0,0,.25)', 'rgba(255,255,255,.08)', 'rgba(0,0,0,.25)']); g.fillRect(-w / 2, -h / 2 - 10, w, h + 20);
  g.restore(); P(); g.strokeStyle = INKC; g.lineWidth = 4; g.stroke(); for (const [cx, cy] of [[-w / 2 + 12, -h / 2 + 12], [w / 2 - 12, -h / 2 + 12], [-w / 2 + 12, h / 2 - 12], [w / 2 - 12, h / 2 - 12]]) { circ(cx, cy, 7, '#c8c0a8'); circ(cx, cy, 7, INKC, 2); }
  g.restore(); }
function star5(x, y, r, col) { g.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr_ = k % 2 ? r * .45 : r; g.lineTo(x + Math.cos(a) * rr_, y + Math.sin(a) * rr_); } g.closePath(); g.fillStyle = col; g.fill(); }
// ================= object 3: the barangay at dusk =================
const STR = { ox: 300, oy: 300, w: 1700, h: 2700 };
const STREETTEX = paint(mk(STR.w, STR.h), (w, h) => { g.translate(STR.ox, STR.oy);
  g.fillStyle = lg(0, -300, 0, 1000, ['#1a1430', '#4a2a48', '#c0603a', '#f0a050']); g.fillRect(-300, -300, 1700, 1300);
  // houses: hollow-block walls, GI roofs, a sari-sari store window, laundry
  const house = (x, y, w_, h_, col, roof) => { rr(x, y - h_, w_, h_, 0); fs(lg(0, y - h_, 0, y, [col, mixHexB(col, '#000000', .35)]), 4, INKC); grain(x, y - h_, w_, h_, 120, 'rgba(0,0,0,A)', 1, x);
    g.fillStyle = roof; g.beginPath(); g.moveTo(x - 30, y - h_); g.lineTo(x + w_ / 2, y - h_ - 90); g.lineTo(x + w_ + 30, y - h_); g.closePath(); g.fill(); g.strokeStyle = INKC; g.lineWidth = 4; g.stroke(); for (let k = 0; k < 12; k++) line([[x - 20 + k * (w_ + 40) / 12, y - h_ - 4], [x + w_ / 2 + (k - 6) * 4, y - h_ - 84]], 2, 'rgba(0,0,0,.35)');
    rr(x + w_ * .2, y - h_ * .7, w_ * .26, h_ * .3, 2); fs('#ffd890', 4, INKC); rr(x + w_ * .58, y - h_ * .55, w_ * .26, h_ * .55, 2); fs('#2a1e14', 4, INKC); };
  house(-280, 1180, 380, 420, '#8a9a8a', '#5a6a72'); house(150, 1180, 340, 360, '#b88a6a', '#6a5a52'); house(540, 1180, 400, 460, '#9a8ab0', '#4a5a6a'); house(990, 1180, 380, 400, '#c0a070', '#5a5a5a');
  rr(160, 1000, 300, 60, 4); fs('#d02a30', 4, INKC); g.font = '40px Anton'; g.textAlign = 'center'; g.fillStyle = '#fff'; g.fillText('SARI-SARI', 310, 1044);
  // poles and the tangle of wires
  for (const px of [-120, 820]) { rr(px - 12, 200, 24, 1000, 3); fs(lg(px - 12, 0, px + 12, 0, ['#7a7a72', '#4a4a44']), 3, INKC); line([[px - 60, 260], [px + 60, 260]], 10, INKC); }
  for (let k = 0; k < 9; k++) { g.beginPath(); g.moveTo(-300, 240 + k * 14); g.quadraticCurveTo(350, 360 + k * 22 + hash(k) * 40, 1400, 250 + k * 12); g.strokeStyle = '#141018'; g.lineWidth = 3; g.stroke(); }
  // the road
  g.fillStyle = lg(0, 1180, 0, 2400, ['#5a5450', '#2a2622']); g.fillRect(-300, 1180, 1700, 1300); line([[-300, 1180], [1400, 1180]], 6, INKC); grain(-300, 1180, 1700, 1300, 1500, 'rgba(0,0,0,A)', 0, 61);
  for (let i = 0; i < 7; i++) { ell(-100 + hash(i * 3) * 1400, 1300 + hash(i * 7) * 900, 60 + 90 * hash(i), 14 + 18 * hash(i * 2)); fs('rgba(20,16,14,.55)', 3, 'rgba(0,0,0,.6)'); }
});
function street(t, o = {}) { g.drawImage(STREETTEX, -STR.ox, -STR.oy); for (let k = 0; k < 2; k++) { const y0 = 330 + k * 120; g.beginPath(); g.moveTo(-300, y0); g.quadraticCurveTo(540, y0 + 140, 1400, y0); g.strokeStyle = '#2a2018'; g.lineWidth = 2; g.stroke(); for (let i = 0; i < 22; i++) { const u = i / 21, x = lerp(-300, 1400, u), y = y0 + Math.sin(u * Math.PI) * 70 + 4, sw = Math.sin(t * 3 + i) * .15; g.save(); g.translate(x, y); g.rotate(sw); g.beginPath(); g.moveTo(-26, 0); g.lineTo(26, 0); g.lineTo(0, 46); g.closePath(); g.fillStyle = ['#d02a30', '#f0c020', '#2a6ad0', '#f4f0e8', '#2aa050'][i % 5]; g.fill(); g.strokeStyle = INKC; g.lineWidth = 2; g.stroke(); g.restore(); } }
  L(310, 900, 700, '255,200,120', .8, .1); L(540, 1500, 1200, '255,190,130', .6, .1); }
// ================= object 4: props =================
function waitingShed(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); for (const px of [-220, 220]) { rr(px - 12, -360, 24, 360, 3); fs('#6a6a62', 3, INKC); } g.beginPath(); g.moveTo(-280, -360); g.lineTo(280, -360); g.lineTo(250, -420); g.lineTo(-250, -420); g.closePath(); fs('#4a6a8a', 4, INKC); rr(-200, -120, 400, 24, 4); fs('#8a6a4a', 3, INKC); g.restore(); tarp(x, y - 300 * s, 400 * s, 150 * s, t); }
function ambulance(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); rr(-300, -260, 600, 220, 24); fs(lg(0, -260, 0, -40, ['#ffffff', '#d8d8d0']), 5, INKC); rr(150, -250, 140, 100, 10); fs('#8ab0c8', 4, INKC); g.fillStyle = '#d02a30'; g.fillRect(-300, -120, 600, 22); rr(-40, -300, 80, 40, 8); fs(Math.sin(t * 12) > 0 ? '#ff4040' : '#4060ff', 4, INKC); for (const wx_ of [-180, 180]) { circ(wx_, -40, 46, '#1a1a1a'); circ(wx_, -40, 20, '#9a9a9a'); circ(wx_, -40, 46, INKC, 4); } g.font = '44px Anton'; g.textAlign = 'center'; g.fillStyle = '#d02a30'; g.fillText('AMBULANSYA', -60, -150); g.restore(); g.save(); g.translate(x - 120 * s, y - 70 * s); g.scale(.55 * s, .55 * s); trapo(0, 0, 230, { thumb: 0 }); g.restore(); }
function hoop(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); rr(-14, -760, 28, 760, 4); fs('#3a3a3a', 3, INKC); rr(-260, -1000, 520, 320, 8); fs('#f4f0e8', 5, INKC); g.restore(); g.save(); g.translate(x, y - 840 * s); trapo(0, 150 * s, 300 * s, { thumb: 1 }); g.restore(); g.save(); g.translate(x, y); g.scale(s, s); ell(0, -680, 90, 18); g.strokeStyle = '#e05020'; g.lineWidth = 8; g.stroke(); for (let k = -4; k <= 4; k++) line([[k * 20, -680], [k * 12, -600]], 2, '#e8e8e8'); g.restore(); }
function schoolBag(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); rr(-180, -420, 360, 420, 40); fs(lg(0, -420, 0, 0, ['#e04040', '#a02020']), 5, INKC); g.beginPath(); g.arc(0, -420, 90, Math.PI, 0); g.strokeStyle = INKC; g.lineWidth = 22; g.stroke(); g.strokeStyle = '#a02020'; g.lineWidth = 14; g.stroke(); rr(-130, -200, 260, 150, 20); fs('#c03030', 4, INKC); g.restore(); g.save(); g.translate(x, y - 230 * s); trapo(0, 70 * s, 200 * s, { thumb: 0 }); g.restore(); }
function archSign(x, y, w, t, o = {}) { g.save(); g.translate(x, y); for (const sd of [-1, 1]) { rr(sd * w / 2 - 30, -520, 60, 520, 6); fs(lg(sd * w / 2 - 30, 0, sd * w / 2 + 30, 0, ['#c8c0b0', '#8a8478']), 4, INKC); } rr(-w / 2 - 40, -640, w + 80, 170, 14); fs(lg(0, -640, 0, -470, ['#2a6ad0', '#1c4fa0']), 5, INKC);
  g.font = '46px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText('ANG KALSADANG ITO AY', 0, -598); g.fillStyle = '#ffe060'; g.font = '62px Anton'; g.fillText('HANDOG NI ______', 0, -520); g.restore(); }
function pesoBill(x, y, s, flip = 0, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s * Math.max(.04, Math.abs(Math.cos(flip * Math.PI))), s); const back = flip > .5; rr(-160, -75, 320, 150, 10); fs(back ? lg(-160, 0, 160, 0, ['#e8d070', '#c8a840']) : lg(-160, 0, 160, 0, ['#f0d880', '#d8b850', '#c8a040']), 4, INKC);
  g.textAlign = 'center'; g.textBaseline = 'middle'; if (!back) { g.font = '64px Anton'; g.fillStyle = '#6a4a10'; g.fillText('₱500', -50, 0); ell(90, 0, 46, 56); g.strokeStyle = 'rgba(106,74,16,.6)'; g.lineWidth = 3; g.stroke(); } else { g.font = '58px Anton'; g.fillStyle = '#a02020'; g.fillText('BUWIS MO', 0, 4); } g.restore(); }
function ayudaBag(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s);
  const k1 = o.rice === undefined ? 1 : o.rice, k2 = o.can === undefined ? 1 : o.can; if (k1 > 0) { g.save(); g.translate(-80, -300 - 60 * (1 - k1)); g.globalAlpha = clamp(k1 * 2); rr(-90, -150, 180, 220, 20); fs(lg(0, -150, 0, 70, ['#f4f0e0', '#d8d0b8']), 4, INKC); g.font = '40px Anton'; g.textAlign = 'center'; g.fillStyle = '#2a6a2a'; g.fillText('BIGAS', 0, -30); g.restore(); }
  if (k2 > 0) for (let i = 0; i < 3; i++) { g.save(); g.translate(60 + i * 60 - 60, -230 - 40 * (1 - k2) - (i === 1 ? 50 : 0)); g.globalAlpha = clamp(k2 * 2); rr(-36, -60, 72, 100, 8); fs(lg(-36, 0, 36, 0, ['#9a9a9a', '#e8e8e8', '#8a8a8a']), 3, INKC); g.fillStyle = '#d02a30'; g.fillRect(-36, -30, 72, 40); g.restore(); }
  g.beginPath(); g.moveTo(-200, -260); g.lineTo(200, -260); g.lineTo(170, 0); g.lineTo(-170, 0); g.closePath(); fs(lg(0, -260, 0, 0, ['rgba(250,250,250,.9)', 'rgba(220,220,220,.9)']), 5, INKC);
  for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * 120, -280, 50, 70, 0, Math.PI, 0); g.strokeStyle = INKC; g.lineWidth = 14; g.stroke(); g.strokeStyle = '#f4f4f0'; g.lineWidth = 8; g.stroke(); }
  g.restore(); g.save(); g.translate(x, y - 120 * s); trapo(0, 90 * s, 190 * s, { thumb: 1 }); g.restore(); }
function ballotBox(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); rr(-220, -320, 440, 320, 10); fs(lg(-220, 0, 220, 0, ['rgba(200,220,240,.7)', 'rgba(240,250,255,.85)', 'rgba(190,210,230,.7)']), 5, INKC); rr(-240, -350, 480, 40, 6); fs('#3a3a4a', 4, INKC); rr(-90, -340, 180, 14, 4); fs('#0a0a0a', 0); for (let i = 0; i < 9; i++) { g.save(); g.translate(-150 + hash(i) * 300, -60 - hash(i * 3) * 180); g.rotate(hash(i * 5) - .5); rr(-40, -26, 80, 52, 3); fs('#f4f0e0', 2, '#3a3a3a'); g.restore(); } g.font = '50px Anton'; g.textAlign = 'center'; g.fillStyle = '#1a1a2a'; g.fillText('BALOTA', 0, -150); g.restore(); }
function bigNum(n, t, t0, title, col = '#ffd040') { const k = back(seg(t, t0 - .05, t0 + .25), 2.2), fa = 1 - sm(t, t0 + 2.2, t0 + 2.7); if (k <= 0 || fa <= 0) return; reset(); g.globalAlpha = fa; g.save(); g.translate(470, 640); g.scale(k, k); g.rotate(-.05);
  g.shadowColor = 'rgba(0,0,0,.85)'; g.shadowBlur = 30; text('#' + n, 0, -40, 330, col, 'Anton', 'center', 20); g.shadowBlur = 0; g.restore();
  if (title) { const k2 = back(seg(t, t0 + .2, t0 + .45), 2); if (k2 > 0) { g.save(); g.translate(470, 900); g.scale(k2, k2); g.font = '84px Anton'; const s1 = Math.min(1, 740 / g.measureText(title).width); g.scale(s1, s1); text(title, 0, 0, 84, '#ffffff', 'Anton', 'center', 12); g.restore(); } } }
// the safe-zone card: everything stays between y 230 and 1440 and clear of the right 230 px
function card(s, t, t0, y = 300, col = '#ffffff', size = 88, bg = 'rgba(10,8,12,.72)') { const k = back(seg(t, t0 - .05, t0 + .2), 2); if (k <= 0) return; reset(); g.save(); g.translate(470, y); g.scale(k, k); g.font = `${size}px Anton`; const tw = Math.min(760, g.measureText(s).width), sc = tw / g.measureText(s).width;
  rr(-tw / 2 - 30, -size * .7, tw + 60, size * 1.35, 18); g.fillStyle = bg; g.fill(); g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 3; g.stroke(); g.scale(sc, sc); text(s, 0, 4, size, col, 'Anton', 'center', 8); g.restore(); }
function catmull(P, closed = true, n = 8) { const out = [], m = P.length, L_ = closed ? m : m - 1;
  for (let i = 0; i < L_; i++) { const p0 = P[closed ? (i - 1 + m) % m : Math.max(0, i - 1)], p1 = P[i], p2 = P[(i + 1) % m], p3 = P[closed ? (i + 2) % m : Math.min(m - 1, i + 2)];
    for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; out.push([0, 1].map(j => .5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3))); } }
  if (!closed) out.push(P[m - 1]); return out; }
function polyPath(Q) { g.beginPath(); Q.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); }
function qmark(x, y, k, size = 160, col = '#ffffff') { if (k <= 0) return; reset(); g.save(); g.translate(x, y); const s = back(clamp(k), 2); g.scale(s, s); g.rotate(-.08); g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 20; text('?', 0, 0, size, col, 'Anton', 'center', 12); g.restore(); }

// ================= object 1 (detailed): the trapo, a generic Filipino politician, nobody in particular =================
// mid-fifties, slicked hair greying at the temples, heavy brows, jowls, a neat moustache, a white barong over a camisa de chino,
// dark slacks, shined shoes, a gold watch. Light from the upper left, ink outlines, hatching in the shadows.
const TQ = { skin: ['#ecc4a0', '#d6a47c', '#b07c58', '#7a5034'], lip: '#a0584a', hair: ['#0e0c10', '#24202a', '#4c4858'], grey: '#a8a4a0',
  bar: ['#ffffff', '#f4efe2', '#ddd5c2', '#b4ab96'], sando: 'rgba(170,160,140,.35)', pants: ['#3a3e4a', '#262a34', '#14161c'], shoe: ['#5a3a2a', '#2a1a12', '#0a0606'], gold: ['#f8e090', '#d0a840', '#806020'] };
function tubeQ(J, ws) { const C_ = chaikin(J, 3), n = C_.length, D = [0]; for (let i = 1; i < n; i++) D.push(D[i - 1] + Math.hypot(C_[i][0] - C_[i - 1][0], C_[i][1] - C_[i - 1][1])); const len = D[n - 1] || 1;
  const Wf = u => { const k = u * (ws.length - 1), i = Math.min(ws.length - 2, Math.floor(k)), f = k - i; return lerp(ws[i], ws[i + 1], f * f * (3 - 2 * f)); };
  const N_ = i => { const a = C_[Math.max(0, i - 1)], b = C_[Math.min(n - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]; };
  const Lf = [], Rt = [], HW = []; for (let i = 0; i < n; i++) { const [nx, ny] = N_(i), w = Wf(D[i] / len) / 2; HW.push(w); Lf.push([C_[i][0] + nx * w, C_[i][1] + ny * w]); Rt.push([C_[i][0] - nx * w, C_[i][1] - ny * w]); }
  const cap = (c, w, a0) => { const out = []; for (let k = 1; k < 8; k++) { const a = a0 - Math.PI * k / 8; out.push([c[0] + Math.cos(a) * w, c[1] + Math.sin(a) * w]); } return out; };
  const [tnx, tny] = N_(n - 1), [bnx, bny] = N_(0);
  return { Q: [...Lf, ...cap(C_[n - 1], HW[n - 1], Math.atan2(tny, tnx)), ...Rt.slice().reverse(), ...cap(C_[0], HW[0], Math.atan2(bny, bnx) + Math.PI)], C: C_, HW, Lf, Rt, dir: Math.atan2(C_[n - 1][1] - C_[n - 2][1], C_[n - 1][0] - C_[n - 2][0]) }; }
// a cloth or skin tube: base, a lit edge on the lamp side, hatching on the far side, ink outline, optional fold marks
function clothTube(J, ws, pal, o = {}) { const T_ = tubeQ(J, ws), { Q, C, Lf, Rt } = T_, W0 = Math.max(...ws); polyPath(Q); g.fillStyle = pal[1]; g.fill(); g.save(); polyPath(Q); g.clip();
  const side = (pts, col, w) => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.strokeStyle = col; g.lineWidth = w; g.stroke(); };
  const lit = (Lf[0][0] < Rt[0][0]) ? Lf : Rt, shd = lit === Lf ? Rt : Lf; side(lit, pal[0], W0 * .5); side(shd, pal[2], W0 * .6);
  const [x0, y0, x1, y1] = bbox(Q); hatchR(lerp(x0, x1, .5), y0, x1, y1, Math.max(3, W0 * .09), .9, `rgba(30,20,14,${o.hatch === undefined ? .18 : o.hatch})`, Math.max(1, W0 * .02));
  g.restore(); g.save(); polyPath(Q); g.clip();
  if (o.folds) for (let i = 4; i < C.length - 4; i += Math.max(3, Math.floor(C.length / o.folds))) { const a = Lf[i], b = Rt[i]; curve([lerp(a[0], b[0], .15), lerp(a[1], b[1], .15)], [lerp(a[0], b[0], .5) + (C[i + 1][0] - C[i][0]) * 3, lerp(a[1], b[1], .5) + (C[i + 1][1] - C[i][1]) * 3], [lerp(a[0], b[0], .8), lerp(a[1], b[1], .8)], Math.max(1, W0 * .035), 'rgba(80,70,50,.35)'); }
  g.restore(); polyPath(Q); g.strokeStyle = INKC; g.lineWidth = Math.max(1.8, W0 * .055); g.lineJoin = 'round'; g.stroke(); return T_; }
function hatchR(x0, y0, x1, y1, gap, ang, col, w) { g.save(); g.beginPath(); g.rect(x0, y0, x1 - x0, y1 - y0); g.clip(); hatch(x0, y0, x1, y1, gap, ang, col, w); g.restore(); }
function bbox(Q) { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of Q) { if (x < x0) x0 = x; if (y < y0) y0 = y; if (x > x1) x1 = x; if (y > y1) y1 = y; } return [x0, y0, x1, y1]; }
// a hand at p pointing along ang; kind: relax | thumb | open | shake | point
function tHand(p, ang, r, kind = 'relax', flip = 1) { const sk = TQ.skin, lw = Math.max(1.4, r * .09); g.save(); g.translate(p[0], p[1]); if (kind === 'thumb') { g.translate(0, -r * .3); } else { g.rotate(ang); g.scale(1, flip); }
  const finger = (pts, w) => { line(pts, w + lw * 2, INKC); line(pts, w, sk[1]); line(pts.slice(0, 2).map(q => [q[0], q[1] - w * .2]), w * .35, 'rgba(255,235,215,.5)'); const e = pts[pts.length - 1], d = pts[pts.length - 2], a = Math.atan2(e[1] - d[1], e[0] - d[0]); g.save(); g.translate(e[0], e[1]); g.rotate(a); ell(-w * .15, -w * .05, w * .28, w * .22); g.fillStyle = '#f0d0bc'; g.fill(); g.restore(); };
  const palm = () => { g.beginPath(); g.moveTo(-r * .2, -r * .42); g.quadraticCurveTo(r * .55, -r * .5, r * .62, -r * .1); g.quadraticCurveTo(r * .62, r * .4, r * .1, r * .45); g.quadraticCurveTo(-r * .3, r * .4, -r * .32, 0); g.closePath(); g.fillStyle = lg(0, -r * .5, 0, r * .5, [sk[0], sk[1], sk[2]]); g.fill(); g.strokeStyle = INKC; g.lineWidth = lw; g.stroke(); };
  if (kind === 'thumb') { // a fist, thumb up
    rr(-r * .35, -r * .45, r * 1.0, r * .95, r * .3); g.fillStyle = lg(-r * .35, 0, r * .65, 0, [sk[0], sk[1], sk[2]]); g.fill(); g.strokeStyle = INKC; g.lineWidth = lw; g.stroke();
    for (let k = 0; k < 4; k++) { const y = -r * .3 + k * r * .23; curve([r * .62, y], [r * .72, y + r * .1], [r * .6, y + r * .2], lw, INKC); line([[r * .1, y + r * .2], [r * .55, y + r * .2]], lw * .5, 'rgba(110,60,40,.45)'); }
    finger([[-r * .2, -r * .4], [-r * .28, -r * .85], [-r * .25, -r * 1.2]], r * .32); }
  else if (kind === 'open') { palm(); for (let k = 0; k < 4; k++) { const a = -.5 + k * .3, L1 = r * (.95 - Math.abs(k - 1.3) * .12); finger([[r * .5 * Math.cos(a) + r * .1, r * .5 * Math.sin(a)], [r * .1 + Math.cos(a) * (r * .5 + L1 * .5), Math.sin(a) * (r * .5 + L1 * .5)], [r * .1 + Math.cos(a) * (r * .5 + L1), Math.sin(a) * (r * .5 + L1)]], r * .22); } finger([[-r * .1, -r * .35], [r * .1, -r * .75], [r * .35, -r * .95]], r * .26); palm(); }
  else if (kind === 'point') { palm(); finger([[r * .5, -r * .25], [r * 1.0, -r * .28], [r * 1.45, -r * .3]], r * .23); for (let k = 1; k < 4; k++) curve([r * .55, -r * .25 + k * r * .2], [r * .8, -r * .2 + k * r * .2], [r * .6, -r * .05 + k * r * .2], r * .2, sk[2]); finger([[-r * .1, -r * .35], [r * .2, -r * .55], [r * .4, -r * .5]], r * .25); }
  else { palm(); for (let k = 0; k < 4; k++) { const y = -r * .32 + k * r * .22, L1 = r * (.8 - Math.abs(k - 1.3) * .1), c = kind === 'shake' ? 0 : .5; finger([[r * .55, y], [r * .55 + L1 * .6, y + r * .05], [r * .55 + L1 * (1 - c * .4), y + r * (.1 + c * .3)]], r * .21); } finger([[-r * .1, -r * .38], [r * .25, -r * .62], [r * .5, -r * .6]], r * .25); }
  g.restore(); }
// the face, front view, at the origin; r = half the head height. expr: grin | smile | sing | cold
function tFace(r, o = {}) { const sk = TQ.skin, lw = Math.max(1.8, r * .03), ex = o.expr || 'grin', grin = ex === 'grin' ? 1 : 0, sing = ex === 'sing' ? 1 : 0, smile = ex === 'smile' ? 1 : 0, cold = ex === 'cold' ? 1 : 0, happy = grin || sing || smile, sq = grin * .6 + sing * .7 + smile * .3;
  // ears
  for (const sd of [-1, 1]) { g.save(); g.translate(sd * r * .76, r * .02); g.scale(sd, 1); g.beginPath(); g.moveTo(0, -r * .2); g.bezierCurveTo(r * .2, -r * .32, r * .26, r * .05, r * .14, r * .26); g.quadraticCurveTo(r * .06, r * .36, -r * .02, r * .26); g.closePath(); g.fillStyle = lg(0, -r * .3, r * .25, r * .3, [sk[1], sk[2]]); g.fill(); g.strokeStyle = INKC; g.lineWidth = lw; g.stroke(); curve([r * .04, -r * .14], [r * .18, -r * .12], [r * .1, r * .14], lw * .8, 'rgba(100,50,30,.7)'); g.restore(); }
  // the head: temples, cheekbones, heavy jowls, a soft chin
  const F = catmull([[-.68, -.4], [-.72, .02], [-.7, .4], [-.58, .7], [-.34, .92], [0, 1.0], [.34, .92], [.58, .7], [.7, .4], [.72, .02], [.68, -.4], [.56, -.8], [.3, -.98], [0, -1.02], [-.3, -.98], [-.56, -.8]].map(([x, y]) => [x * r, y * r]), true, 6);
  polyPath(F); g.fillStyle = rg(-r * .3, -r * .3, r * .1, r * 1.3, [sk[0], sk[1], sk[2]]); g.fill(); g.save(); polyPath(F); g.clip();
  g.fillStyle = 'rgba(220,120,100,.18)'; for (const sd of [-1, 1]) { ell(sd * r * .42, r * .28, r * .2, r * .14); g.fill(); }                                  // the warm of the cheeks
  g.fillStyle = lg(r * .2, 0, r * .8, 0, ['rgba(120,60,30,0)', 'rgba(120,60,30,.28)']); g.fillRect(0, -r, r, r * 2.2); hatchR(r * .48, -r * .6, r * .9, r * .9, Math.max(4, r * .055), .85, 'rgba(90,46,24,.22)', Math.max(1, r * .01));                                            // the side away from the lamp
  hatchR(-r * .5, r * .8, r * .7, r * 1.1, Math.max(4, r * .05), -.6, 'rgba(90,46,24,.2)', Math.max(1, r * .01));                                                  // under the jaw
  curve([-r * .55, r * .62], [-r * .45, r * .82], [-r * .25, r * .9], lw * .6, 'rgba(110,60,40,.45)'); curve([r * .55, r * .62], [r * .45, r * .82], [r * .25, r * .9], lw * .6, 'rgba(110,60,40,.45)');   // jowls
  if (cold) { g.fillStyle = 'rgba(14,8,10,.6)'; g.fillRect(r * .02, -r * 1.2, r * 1.2, r * 2.4); }
  g.restore(); polyPath(F); g.strokeStyle = INKC; g.lineWidth = lw; g.stroke();
  curve([-r * .3, r * 1.0], [0, r * 1.08], [r * .3, r * 1.0], lw * .7, 'rgba(90,46,24,.55)');                                                               // the second chin
  // hair: slicked back from a hard part on his right, grey at the temples, combed lines, a wet shine
  const Hh = catmull([[-.71, -.2], [-.78, -.56], [-.64, -.92], [-.3, -1.16], [.08, -1.2], [.46, -1.1], [.72, -.84], [.78, -.5], [.71, -.18], [.64, -.48], [.48, -.68], [.22, -.75], [-.05, -.74], [-.28, -.7], [-.36, -.73], [-.5, -.66], [-.64, -.46]].map(([x, y]) => [x * r, y * r]), true, 5);
  polyPath(Hh); g.fillStyle = lg(0, -r * 1.12, 0, -r * .2, TQ.hair); g.fill(); g.save(); polyPath(Hh); g.clip(); g.lineCap = 'round';
  for (let k = 0; k < 26; k++) { const x0 = -r * .36 + (k - 8) * r * .06, sd = x0 < -r * .36 ? -1 : 1; curve([x0, -r * .6], [x0 + sd * r * .25, -r * .95], [x0 + sd * r * .55, -r * 1.05], Math.max(1, r * .011), k % 3 ? 'rgba(120,120,150,.35)' : 'rgba(0,0,0,.5)'); }
  for (const sd of [-1, 1]) { g.fillStyle = lg(sd * r * .8, -r * .2, sd * r * .58, -r * .55, ['rgba(170,166,160,.75)', 'rgba(170,166,160,0)']); g.fillRect(sd > 0 ? r * .5 : -r * .85, -r * .75, r * .35, r * .6); }      // grey temples
  curve([-r * .2, -r * .96], [r * .15, -r * 1.06], [r * .5, -r * .9], r * .07, 'rgba(240,240,255,.3)'); g.restore(); polyPath(Hh); g.strokeStyle = INKC; g.lineWidth = lw; g.stroke();
  line([[-r * .36, -r * .72], [-r * .3, -r * 1.12]], lw * .8, 'rgba(230,210,190,.6)');                                                                     // the part

  // brows: thick, hair by hair; raised in the grin, lowered and pinched when cold
  for (const sd of [-1, 1]) { const by = -r * .3 - r * .06 * happy + r * .06 * cold, inner = cold ? r * .06 : 0; const P = [[sd * r * .1, by + inner], [sd * r * .3, by - r * .06], [sd * r * .52, by + r * .02]];
    line(P, r * .08, '#241a18'); g.strokeStyle = '#3a2c28'; g.lineWidth = Math.max(1, r * .012); g.beginPath(); for (let k = 0; k < 12; k++) { const u = k / 11, x = lerp(P[0][0], P[2][0], u), y = lerp(P[0][1], P[2][1], u) - Math.sin(u * Math.PI) * r * .05; g.moveTo(x, y + r * .03); g.lineTo(x + sd * r * .05, y - r * .03); } g.stroke(); }
  // eyes: lids, an amber-brown iris, bags beneath; crow's feet when he smiles
  for (const sd of [-1, 1]) { const ex_ = sd * r * .3, ey = -r * .12, open = 1 - sq * .7 - cold * .35;
    curve([ex_ - r * .17, ey - r * .02], [ex_, ey - r * .17], [ex_ + r * .17, ey - r * .02], lw * .7, 'rgba(90,46,24,.6)');                                // the crease
    g.save(); g.beginPath(); g.moveTo(ex_ - r * .15, ey); g.quadraticCurveTo(ex_, ey - r * .11 * open, ex_ + r * .15, ey); g.quadraticCurveTo(ex_, ey + r * .07 * open, ex_ - r * .15, ey); g.closePath(); g.fillStyle = '#f4ece0'; g.fill(); g.clip();
    circ(ex_ + (cold ? -sd * r * .02 : 0), ey - r * .01, r * .07, '#4a2a14'); circ(ex_ + (cold ? -sd * r * .02 : 0), ey - r * .01, r * .035, '#0a0604'); if (!cold) circ(ex_ - r * .03, ey - r * .04, r * .016, '#fff');
    g.fillStyle = 'rgba(80,40,20,.35)'; g.fillRect(ex_ - r * .2, ey - r * .15, r * .4, r * .06); g.restore();
    g.beginPath(); g.moveTo(ex_ - r * .15, ey); g.quadraticCurveTo(ex_, ey - r * .11 * open, ex_ + r * .15, ey); g.strokeStyle = INKC; g.lineWidth = lw * 1.2; g.stroke();
    curve([ex_ - r * .12, ey + r * .1], [ex_, ey + r * .15], [ex_ + r * .12, ey + r * .09], lw * .5, 'rgba(110,60,40,.5)');                                  // the bag
    if (happy) for (let k = 0; k < 3; k++) curve([ex_ + sd * r * .17, ey - r * .03 + k * r * .05], [ex_ + sd * r * .24, ey - r * .02 + k * r * .07], [ex_ + sd * r * .28, ey + k * r * .1], lw * .45, 'rgba(110,60,40,.5)'); }
  // nose: bridge shading, a round tip, wings and nostrils, the folds down to the mouth
  curve([-r * .07, -r * .1], [-r * .1, r * .1], [-r * .14, r * .2], lw * .6, 'rgba(110,60,40,.5)'); g.save(); g.beginPath(); g.moveTo(r * .05, -r * .1); g.lineTo(r * .14, r * .2); g.lineTo(r * .02, r * .2); g.closePath(); g.fillStyle = 'rgba(110,60,40,.18)'; g.fill(); g.restore();
  ell(0, r * .24, r * .1, r * .08); g.fillStyle = rg(-r * .03, r * .2, 0, r * .1, ['rgba(255,225,200,.6)', 'rgba(180,110,80,0)']); g.fill();
  for (const sd of [-1, 1]) { curve([sd * r * .08, r * .18], [sd * r * .2, r * .24], [sd * r * .1, r * .32], lw * .8, 'rgba(90,46,24,.8)'); ell(sd * r * .07, r * .3, r * .035, r * .02); g.fillStyle = '#3a1a10'; g.fill(); }
  const fold = .6 + .5 * happy; for (const sd of [-1, 1]) curve([sd * r * .2, r * .26], [sd * r * (.32 + .04 * happy), r * .42], [sd * r * (.28 + .06 * happy), r * .6], lw * fold * .8, 'rgba(110,60,40,.55)');
  // moustache
  g.beginPath(); g.moveTo(-r * .2, r * .41); g.quadraticCurveTo(0, r * .35, r * .2, r * .41); g.quadraticCurveTo(0, r * .385, -r * .2, r * .41); g.closePath(); g.fillStyle = '#2a2024'; g.fill(); g.strokeStyle = '#2a2024'; g.lineWidth = r * .02; g.stroke();
  // the mouth
  const my = r * .53;
  if (grin || sing) { const w = r * (grin ? .3 : .19), h = r * (grin ? .17 : .24); g.beginPath(); g.moveTo(-w, my - r * .03 * grin); g.quadraticCurveTo(0, my + h * 1.2, w, my - r * .03 * grin); g.quadraticCurveTo(0, my + (sing ? -h * .5 : r * .015), -w, my - r * .03 * grin); g.closePath(); g.fillStyle = '#5a1a16'; g.fill();
    g.save(); g.clip(); g.fillStyle = '#fbf6ea'; g.fillRect(-w, my - h, w * 2, h * (grin ? 1.25 : .7)); for (let k = -3; k <= 3; k++) line([[k * w / 4, my - h], [k * w / 4, my + r * .05]], 1.1, 'rgba(140,120,100,.5)'); ell(0, my + h * .9, w * .55, h * .4); g.fillStyle = '#b04a48'; g.fill(); g.restore();
    g.beginPath(); g.moveTo(-w, my - r * .03 * grin); g.quadraticCurveTo(0, my + h * 1.2, w, my - r * .03 * grin); g.strokeStyle = INKC; g.lineWidth = lw; g.stroke(); curve([-w * .7, my + h * 1.1], [0, my + h * 1.35], [w * .7, my + h * 1.1], lw * .7, TQ.lip); }
  else if (smile) { curve([-r * .26, my - r * .03], [0, my + r * .1], [r * .26, my - r * .03], lw * 1.2, INKC); curve([-r * .14, my + r * .1], [0, my + r * .14], [r * .14, my + r * .1], lw * .9, TQ.lip); for (const sd of [-1, 1]) curve([sd * r * .3, my - r * .06], [sd * r * .33, my], [sd * r * .3, my + r * .05], lw * .6, 'rgba(110,60,40,.5)'); }
  else { line([[-r * .22, my + r * .02], [0, my], [r * .22, my + r * .03]], lw * 1.2, INKC); curve([-r * .14, my + r * .1], [0, my + r * .12], [r * .14, my + r * .1], lw * .8, TQ.lip); }
  curve([-r * .06, r * .78], [0, r * .82], [r * .06, r * .78], lw * .5, 'rgba(110,60,40,.4)'); }
// poses: units of h, origin on the ground between the feet; 1 = his right (screen left), 2 = his left (screen right)
const TPOSE = {
  stand: { hd: [0, -.905], sh: -.795, hip: -.47, e1: [-.175, -.62], h1: [-.19, -.47], e2: [.175, -.62], h2: [.19, -.47], k1: [-.06, -.25], f1: [-.07, -.015], k2: [.06, -.25], f2: [.07, -.015], hand1: 'relax', hand2: 'relax', tilt: 0 },
  thumb: { hd: [0, -.905], sh: -.795, hip: -.47, e1: [-.175, -.62], h1: [-.19, -.47], e2: [.21, -.64], h2: [.23, -.78], k1: [-.06, -.25], f1: [-.07, -.015], k2: [.06, -.25], f2: [.07, -.015], hand1: 'relax', hand2: 'thumb', tilt: -.04 },
  wave: { hd: [0, -.905], sh: -.795, hip: -.47, e1: [-.175, -.62], h1: [-.19, -.47], e2: [.25, -.86], h2: [.27, -1.02], k1: [-.06, -.25], f1: [-.07, -.015], k2: [.06, -.25], f2: [.07, -.015], hand1: 'relax', hand2: 'open', tilt: -.06 },
  dance: { hd: [.02, -.9], sh: -.79, hip: -.465, e1: [-.24, -.86], h1: [-.15, -1.0], e2: [.25, -.68], h2: [.31, -.8], k1: [-.08, -.24], f1: [-.12, -.015], k2: [.1, -.22], f2: [.07, -.04], hand1: 'open', hand2: 'point', tilt: .08 },
  shake: { hd: [0, -.905], sh: -.795, hip: -.47, e1: [-.175, -.62], h1: [-.19, -.47], e2: [.22, -.62], h2: [.33, -.57], k1: [-.06, -.25], f1: [-.07, -.015], k2: [.06, -.25], f2: [.07, -.015], hand1: 'relax', hand2: 'shake', tilt: .05 },
};
function trapoFull(x, y, h, P, o = {}) { const sc = p => [p[0] * h, p[1] * h], r = h * .078, shw = h * .118, hipw = h * .108; g.save(); g.translate(x, y); g.scale(o.dir || 1, 1); g.lineCap = 'round';
  cshadow(0, 0, h * .22, h * .03, .5);
  // legs in dark slacks with a pressed crease, shined shoes
  for (const [k, f, sd] of [[P.k1, P.f1, -1], [P.k2, P.f2, 1]]) { const hp = [sd * hipw * .55, P.hip * h + h * .02], K = sc(k), F = sc(f);
    clothTube([hp, K, [F[0], F[1] - h * .03]], [h * .095, h * .075, h * .06], TQ.pants, { folds: 3, hatch: .25 }); line([[lerp(hp[0], K[0], .1), lerp(hp[1], K[1], .1)], K, [F[0], F[1] - h * .04]], Math.max(1, h * .002), 'rgba(160,170,190,.35)');
    g.save(); g.translate(F[0], F[1]); g.scale(sd, 1); g.beginPath(); g.moveTo(-h * .035, -h * .04); g.quadraticCurveTo(-h * .045, 0, -h * .02, h * .005); g.lineTo(h * .075, h * .005); g.quadraticCurveTo(h * .09, -h * .015, h * .05, -h * .035); g.closePath(); g.fillStyle = lg(0, -h * .04, 0, h * .005, TQ.shoe); g.fill(); g.strokeStyle = INKC; g.lineWidth = Math.max(1.5, h * .003); g.stroke(); ell(h * .03, -h * .022, h * .02, h * .006); g.fillStyle = 'rgba(255,240,220,.6)'; g.fill(); g.restore(); }
  // the barong: a sheer shirt, the sando under it, embroidery panels, a belly, a hem at the thigh
  const sy = P.sh * h, hy = P.hip * h, hem = hy + h * .09, bel = o.belly === undefined ? 1 : o.belly;
  const B = catmull([[-shw * .5, sy - h * .02], [-shw * .92, sy + h * .015], [-shw * 1.02, sy + h * .07], [-shw * .94, sy + h * .19], [-shw * (.96 + .1 * bel), hy - h * .05], [-hipw * 1.12, hem - h * .01], [-hipw * .5, hem + h * .012], [0, hem + h * .016], [hipw * .5, hem + h * .012], [hipw * 1.12, hem - h * .01], [shw * (.96 + .1 * bel), hy - h * .05], [shw * .94, sy + h * .19], [shw * 1.02, sy + h * .07], [shw * .92, sy + h * .015], [shw * .5, sy - h * .02], [0, sy - h * .01]], true, 6);
  polyPath(B); g.fillStyle = lg(-shw, 0, shw, 0, [TQ.bar[1], TQ.bar[0], TQ.bar[1], TQ.bar[2]]); g.fill(); g.save(); polyPath(B); g.clip();
  g.fillStyle = TQ.sando; g.beginPath(); g.moveTo(-shw * .55, sy + h * .02); g.quadraticCurveTo(0, sy + h * .09, shw * .55, sy + h * .02); g.lineTo(shw * .7, hem); g.lineTo(-shw * .7, hem); g.closePath(); g.fill();            // the camisa showing through
  g.strokeStyle = 'rgba(150,140,115,.75)'; g.lineWidth = Math.max(1, h * .0016); for (const sd of [-1, 1]) { const px = sd * shw * .32; for (let k = 0; k < 16; k++) { const yy = sy + h * .03 + k * (hem - sy - h * .05) / 16; g.beginPath(); g.ellipse(px, yy, h * .009, h * .006, sd * .7 + k, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(px, yy); g.bezierCurveTo(px + sd * h * .02, yy + h * .004, px + sd * h * .024, yy + h * .012, px + sd * h * .012, yy + h * .018); g.stroke(); if (k % 2) { g.beginPath(); g.moveTo(px - sd * h * .004, yy); g.quadraticCurveTo(px - sd * h * .02, yy + h * .01, px - sd * h * .01, yy + h * .02); g.stroke(); } } }
  for (let k = 0; k < 6; k++) circ(0, sy + h * .05 + k * h * .05, h * .0035, '#d8d0bc');
  for (let k = 0; k < 5; k++) curve([-shw * .8 + k * shw * .1, hy - h * .08], [-shw * .2 + k * shw * .1, hy - h * .02], [shw * .1 + k * shw * .1, hy - h * .07], Math.max(1, h * .0016), 'rgba(140,130,100,.4)');   // belly folds
  hatchR(shw * .45, sy, shw * 1.3, hem, Math.max(3, h * .007), .85, 'rgba(110,100,80,.22)', Math.max(1, h * .0014)); g.restore();
  polyPath(B); g.strokeStyle = INKC; g.lineWidth = Math.max(2, h * .004); g.stroke();
  // neck and the mandarin collar
  rr(-r * .45, sy - h * .06, r * .9, h * .07, r * .2); g.fillStyle = lg(-r * .45, 0, r * .45, 0, [TQ.skin[1], TQ.skin[2]]); g.fill(); g.strokeStyle = INKC; g.lineWidth = Math.max(1.5, h * .003); g.stroke();
  g.beginPath(); g.moveTo(-r * .62, sy - h * .012); g.quadraticCurveTo(0, sy + h * .025, r * .62, sy - h * .012); g.lineTo(r * .55, sy - h * .032); g.quadraticCurveTo(0, sy + h * .002, -r * .55, sy - h * .032); g.closePath(); g.fillStyle = TQ.bar[0]; g.fill(); g.strokeStyle = INKC; g.lineWidth = Math.max(1.5, h * .003); g.stroke();
  // arms: sheer sleeves to a buttoned cuff, a gold watch on the left wrist
  const arm = (sd, e, ha, kind) => { const sp = [sd * shw * .86, sy + h * .035], E_ = sc(e), H_ = sc(ha), cuff = [lerp(E_[0], H_[0], .82), lerp(E_[1], H_[1], .82)];
    const T_ = clothTube([sp, E_, cuff], [h * .062, h * .052, h * .044], [TQ.bar[0], TQ.bar[1], TQ.bar[3]], { folds: 4, hatch: .15 }); const ca = T_.dir;
    g.save(); g.translate(cuff[0], cuff[1]); g.rotate(ca); rr(-h * .012, -h * .027, h * .022, h * .054, h * .006); fs(TQ.bar[0], Math.max(1.5, h * .003), INKC); if (sd > 0 && !o.noWatch) { rr(h * .011, -h * .024, h * .012, h * .048, h * .003); fs(lg(0, -h * .024, 0, h * .024, TQ.gold), Math.max(1, h * .002), INKC); } g.restore();
    tHand([cuff[0] + Math.cos(ca) * h * .02, cuff[1] + Math.sin(ca) * h * .02], ca, h * .04, kind, sd < 0 ? -1 : 1); };
  arm(-1, P.e1, P.h1, P.hand1); arm(1, P.e2, P.h2, P.hand2);
  g.save(); g.translate(P.hd[0] * h, P.hd[1] * h); g.rotate(P.tilt + (o.tilt || 0)); tFace(r, { expr: o.expr || 'grin' }); g.restore();
  g.restore(); }
// the bust for tarpaulins and close-ups: y = bottom edge, s = height
function trapoBust(x, y, s, o = {}) { const h = s * 2.55; g.save(); g.beginPath(); g.rect(x - s * 1.2, y - s * 1.1, s * 2.4, s * 1.1); g.clip(); trapoFull(x, y + h * .6, h, o.pose || (o.thumb ? TPOSE.thumb : TPOSE.stand), { ...o, noShadow: 1 }); g.restore(); }

// ================= object 2: "ikaw" - an ordinary Filipino guy, early thirties =================
// faded shirt with a stretched collar, a bimpo towel on the shoulder, maong pants, rubber tsinelas; short tousled hair, light stubble
const IK = { skin: ['#dca47c', '#c08860', '#94603e', '#6a3e24'], hair: ['#100c0c', '#221a18', '#3e3430'], shirt: ['#8a9cac', '#6a7e90', '#46566a'], jeans: ['#5a6c8a', '#3e4e6c', '#26324a'], towel: ['#f4f0e6', '#d8d0c0', '#a89c88'], slip: ['#3a8ad0', '#2a5a9a'] };
function iFace(r, o = {}) { const sk = IK.skin, lw = Math.max(1.8, r * .03), ex = o.expr || 'neutral', wor = ex === 'worried' ? 1 : 0, tired = ex === 'tired' ? 1 : 0, hope = ex === 'hope' ? 1 : 0, up = o.lookUp || 0;
  if (o.back) { const B = catmull([[-.7, -.2], [-.74, .3], [-.5, .8], [0, .95], [.5, .8], [.74, .3], [.7, -.2], [.56, -.8], [0, -1.04], [-.56, -.8]].map(([x, y]) => [x * r, y * r]), true, 6); for (const sd of [-1, 1]) { ell(sd * r * .76, r * .05, r * .13, r * .22); fs(sk[1], lw, INKC); }
    polyPath(B); g.fillStyle = lg(0, -r, 0, r, IK.hair); g.fill(); g.save(); polyPath(B); g.clip(); g.lineCap = 'round'; for (let k = 0; k < 60; k++) { const a = hash(k * 3.1) * TAU, d = hash(k * 5.7) * r * .9; const x = Math.cos(a) * d, y = Math.sin(a) * d * .9 - r * .1; line([[x, y], [x + Math.cos(a) * r * .14, y + Math.sin(a) * r * .14 + r * .05]], Math.max(1, r * .015), k % 2 ? 'rgba(90,80,80,.45)' : 'rgba(0,0,0,.5)'); }
    g.fillStyle = sk[2]; g.fillRect(-r * .5, r * .55, r, r * .5); g.restore(); polyPath(B); g.strokeStyle = INKC; g.lineWidth = lw; g.stroke(); return; }
  for (const sd of [-1, 1]) { g.save(); g.translate(sd * r * .72, r * .02); g.scale(sd, 1); g.beginPath(); g.moveTo(0, -r * .18); g.bezierCurveTo(r * .18, -r * .3, r * .24, r * .04, r * .13, r * .24); g.quadraticCurveTo(r * .05, r * .32, -r * .02, r * .24); g.closePath(); g.fillStyle = lg(0, -r * .3, r * .25, r * .3, [sk[1], sk[2]]); g.fill(); g.strokeStyle = INKC; g.lineWidth = lw; g.stroke(); curve([r * .04, -r * .12], [r * .16, -r * .1], [r * .09, r * .12], lw * .8, 'rgba(100,50,30,.7)'); g.restore(); }
  // a leaner face than the trapo: cheekbones, a narrow jaw, a firm chin
  const F = catmull([[-.66, -.4], [-.68, .05], [-.6, .44], [-.42, .76], [-.18, .94], [0, .98], [.18, .94], [.42, .76], [.6, .44], [.68, .05], [.66, -.4], [.54, -.8], [.28, -.98], [0, -1.02], [-.28, -.98], [-.54, -.8]].map(([x, y]) => [x * r, y * r]), true, 6);
  polyPath(F); g.fillStyle = rg(-r * .3, -r * .3, r * .1, r * 1.3, [sk[0], sk[1], sk[2]]); g.fill(); g.save(); polyPath(F); g.clip();
  g.fillStyle = lg(r * .2, 0, r * .75, 0, ['rgba(110,50,20,0)', 'rgba(110,50,20,.3)']); g.fillRect(0, -r, r, r * 2.2); hatchR(r * .46, -r * .6, r * .9, r * .9, Math.max(4, r * .055), .85, 'rgba(80,40,18,.22)', Math.max(1, r * .01));
  if (!o.fem) for (let i = 0; i < 90; i++) { const a = Math.PI * (.15 + .7 * hash(i * 3.7)), d = r * (.55 + .4 * hash(i * 5.3)); circ(Math.cos(a) * d * .9, Math.sin(a) * d * .95 + r * .05, Math.max(.6, r * .008), 'rgba(40,24,16,.35)'); }
  for (const sd of [-1, 1]) curve([sd * r * .3, r * .1], [sd * r * .4, r * .3], [sd * r * .34, r * .5], lw * .5, 'rgba(110,60,30,.35)');
  g.restore(); polyPath(F); g.strokeStyle = INKC; g.lineWidth = lw; g.stroke();
  // hair: short, tousled, a ragged fringe
  const Hh = []; for (let k = 0; k <= 26; k++) { const u = k / 26, a = Math.PI * (1.08 + .84 * u), rad = 1.04 + (k % 2 ? .06 : -.02) + .05 * Math.sin(u * 9); Hh.push([Math.cos(a) * r * rad * .74, Math.sin(a) * r * rad - r * .1]); }
  const fr = []; for (let k = 0; k <= 10; k++) { const u = k / 10; fr.push([lerp(.66, -.66, u) * r, -r * (.48 + .08 * Math.sin(u * 14) + .06 * (k % 2))]); }
  const HQ = catmull([[-.7 * r, -.2 * r], ...Hh, [.7 * r, -.2 * r], ...fr], true, 3); polyPath(HQ); g.fillStyle = lg(0, -r * 1.12, 0, -r * .3, IK.hair); g.fill(); g.save(); polyPath(HQ); g.clip(); g.lineCap = 'round';
  for (let k = 0; k < 50; k++) { const x = (hash(k * 2.3) - .5) * r * 1.4, y = -r * (.5 + .55 * hash(k * 4.1)); line([[x, y], [x + (hash(k * 7) - .5) * r * .25, y + r * .16]], Math.max(1, r * .014), k % 3 ? 'rgba(110,100,100,.4)' : 'rgba(0,0,0,.55)'); } g.restore(); polyPath(HQ); g.strokeStyle = INKC; g.lineWidth = lw; g.stroke();
  // brows: worried pulls the inner ends up; tired lets the lids drop
  for (const sd of [-1, 1]) { const by = -r * .28 - r * .03 * hope, inner = -r * .08 * wor; line([[sd * r * .1, by + inner], [sd * r * .28, by - r * .04 + inner * .3], [sd * r * .48, by + r * .03]], r * .06, '#1e1614'); }
  if (ex === 'sleep') { for (const sd of [-1, 1]) { const ex_ = sd * r * .28, ey = -r * .08; curve([ex_ - r * .14, ey - r * .01], [ex_, ey + r * .06], [ex_ + r * .14, ey - r * .01], lw * 1.3, INKC); for (let k = -2; k <= 2; k++) line([[ex_ + k * r * .05, ey + r * .035], [ex_ + k * r * .06, ey + r * .07]], lw * .5, 'rgba(30,20,16,.7)'); curve([ex_ - r * .1, ey + r * .1], [ex_, ey + r * .14], [ex_ + r * .1, ey + r * .09], lw * .5, 'rgba(90,46,24,.4)'); } } else for (const sd of [-1, 1]) { const ex_ = sd * r * .28, ey = -r * .1, open = 1 - .45 * tired, lx = o.look ? o.look[0] * r * .03 : 0, ly = -up * r * .035;
    g.save(); g.beginPath(); g.moveTo(ex_ - r * .14, ey); g.quadraticCurveTo(ex_, ey - r * .1 * open, ex_ + r * .14, ey); g.quadraticCurveTo(ex_, ey + r * .065, ex_ - r * .14, ey); g.closePath(); g.fillStyle = '#f4ece0'; g.fill(); g.clip();
    circ(ex_ + lx, ey - r * .005 + ly, r * .065, '#3a2210'); circ(ex_ + lx, ey - r * .005 + ly, r * .032, '#050302'); circ(ex_ + lx - r * .025, ey - r * .03 + ly, r * .014, '#fff'); if (tired) { g.fillStyle = 'rgba(120,60,40,.45)'; g.fillRect(ex_ - r * .2, ey - r * .12, r * .4, r * .07); } g.restore();
    g.beginPath(); g.moveTo(ex_ - r * .14, ey); g.quadraticCurveTo(ex_, ey - r * .1 * open, ex_ + r * .14, ey); g.strokeStyle = INKC; g.lineWidth = lw * 1.1; g.stroke(); curve([ex_ - r * .16, ey - r * .03], [ex_, ey - r * .15], [ex_ + r * .16, ey - r * .03], lw * .55, 'rgba(90,46,24,.55)');
    curve([ex_ - r * .1, ey + r * .09], [ex_, ey + r * (.13 + .04 * tired)], [ex_ + r * .1, ey + r * .08], lw * .5, `rgba(90,46,24,${.4 + .3 * tired})`); }
  curve([-r * .05, -r * .08], [-r * .08, r * .12], [-r * .11, r * .2], lw * .6, 'rgba(100,50,30,.5)'); for (const sd of [-1, 1]) { curve([sd * r * .07, r * .17], [sd * r * .17, r * .22], [sd * r * .08, r * .28], lw * .75, 'rgba(80,40,20,.8)'); ell(sd * r * .06, r * .26, r * .028, r * .017); g.fillStyle = '#2a1208'; g.fill(); }
  const my = r * .5; if (hope) curve([-r * .17, my - r * .02], [0, my + r * .06], [r * .17, my - r * .02], lw * 1.1, INKC); else if (wor) curve([-r * .16, my + r * .03], [0, my - r * .03], [r * .16, my + r * .03], lw * 1.1, INKC); else line([[-r * .15, my], [r * .15, my + r * .01]], lw * 1.1, INKC);
  curve([-r * .1, my + r * .08], [0, my + r * .11], [r * .1, my + r * .08], lw * .7, '#8a4a3a'); }
const IPOSE = {
  stand: { hd: [0, -.9], sh: -.79, hip: -.47, e1: [-.15, -.62], h1: [-.16, -.47], e2: [.15, -.62], h2: [.16, -.47], k1: [-.05, -.25], f1: [-.06, -.015], k2: [.05, -.25], f2: [.06, -.015], hand1: 'relax', hand2: 'relax', tilt: 0 },
  lookup: { hd: [0, -.905], sh: -.79, hip: -.47, e1: [-.15, -.62], h1: [-.16, -.47], e2: [.15, -.62], h2: [.16, -.47], k1: [-.05, -.25], f1: [-.06, -.015], k2: [.05, -.25], f2: [.06, -.015], hand1: 'relax', hand2: 'relax', tilt: 0, up: 1 },
  slump: { hd: [.02, -.86], sh: -.765, hip: -.46, e1: [-.13, -.6], h1: [-.13, -.45], e2: [.14, -.6], h2: [.14, -.45], k1: [-.05, -.25], f1: [-.06, -.015], k2: [.05, -.25], f2: [.06, -.015], hand1: 'relax', hand2: 'relax', tilt: .15 },
  reach: { hd: [0, -.9], sh: -.8, hip: -.48, e1: [-.17, -.95], h1: [-.13, -1.12], e2: [.18, -.97], h2: [.15, -1.14], k1: [-.05, -.25], f1: [-.06, -.015], k2: [.05, -.25], f2: [.06, -.015], hand1: 'open', hand2: 'open', tilt: 0, up: 1 },
  hold: { hd: [0, -.9], sh: -.79, hip: -.47, e1: [-.15, -.62], h1: [-.06, -.55], e2: [.15, -.62], h2: [.06, -.55], k1: [-.05, -.25], f1: [-.06, -.015], k2: [.05, -.25], f2: [.06, -.015], hand1: 'shake', hand2: 'shake', tilt: .05 },
  climb: { hd: [0, -.9], sh: -.8, hip: -.48, e1: [-.17, -.95], h1: [-.12, -1.1], e2: [.16, -.8], h2: [.13, -.92], k1: [-.08, -.38], f1: [-.06, -.22], k2: [.05, -.25], f2: [.06, -.015], hand1: 'open', hand2: 'open', tilt: 0, up: 1 },
};
function ikaw(x, y, h, P, o = {}) { const sc = p => [p[0] * h, p[1] * h], r = h * .072, shw = h * .1, hipw = h * .085, back = o.back, SH = o.shirt || IK.shirt; g.save(); g.translate(x, y); g.scale(o.dir || 1, 1); g.lineCap = 'round'; cshadow(0, 0, h * .18, h * .025, .5);
  for (const [k, f, sd] of [[P.k1, P.f1, -1], [P.k2, P.f2, 1]]) { const hp = [sd * hipw * .55, P.hip * h + h * .02], K = sc(k), F = sc(f);
    clothTube([hp, K, [F[0], F[1] - h * .035]], [h * .085, h * .068, h * .058], IK.jeans, { folds: 4, hatch: .22 }); line([[F[0] - h * .03, F[1] - h * .05], [F[0] + h * .03, F[1] - h * .045]], h * .012, 'rgba(40,50,70,.8)');
    g.save(); g.translate(F[0], F[1]); rr(-h * .04, -h * .008, h * .08, h * .014, h * .006); fs(IK.slip[0], Math.max(1.2, h * .002), INKC); ell(0, -h * .02, h * .028, h * .02); fs(lg(0, -h * .04, 0, 0, [IK.skin[1], IK.skin[2]]), Math.max(1.2, h * .002), INKC); for (let k = -2; k <= 2; k++) circ(k * h * .009, -h * .006, h * .004, IK.skin[2]); line([[-h * .02, -h * .01], [0, -h * .03], [h * .02, -h * .01]], h * .006, IK.slip[1]); g.restore(); }
  const sy = P.sh * h, hy = P.hip * h, hem = hy + h * .03;
  const B = catmull([[-shw * .5, sy - h * .015], [-shw * .95, sy + h * .02], [-shw * 1.0, sy + h * .09], [-shw * .9, sy + h * .22], [-hipw * 1.0, hem], [0, hem + h * .01], [hipw * 1.0, hem], [shw * .9, sy + h * .22], [shw * 1.0, sy + h * .09], [shw * .95, sy + h * .02], [shw * .5, sy - h * .015], [0, sy - h * .005]], true, 6);
  polyPath(B); g.fillStyle = lg(-shw, 0, shw, 0, [SH[0], SH[1], SH[2]]); g.fill(); g.save(); polyPath(B); g.clip();
  for (let k = 0; k < 6; k++) curve([-shw * .7 + k * shw * .25, sy + h * .05], [-shw * .6 + k * shw * .26, sy + h * .15], [-shw * .65 + k * shw * .24, hy], Math.max(1, h * .0016), 'rgba(30,40,50,.25)');
  grain(-shw, sy, shw * 2, hem - sy, 140, 'rgba(255,255,255,A)', 1, 7); hatchR(shw * .3, sy, shw * 1.1, hem, Math.max(3, h * .007), .85, 'rgba(20,30,40,.25)', Math.max(1, h * .0014));
  if (!back) { ell(shw * .35, hy - h * .08, h * .008, h * .006); g.fillStyle = 'rgba(20,24,30,.8)'; g.fill(); }
  g.restore(); polyPath(B); g.strokeStyle = INKC; g.lineWidth = Math.max(2, h * .004); g.stroke();
  rr(-r * .42, sy - h * .06, r * .84, h * .07, r * .2); g.fillStyle = lg(-r * .45, 0, r * .45, 0, [IK.skin[1], IK.skin[2]]); g.fill(); g.strokeStyle = INKC; g.lineWidth = Math.max(1.5, h * .003); g.stroke();
  if (!back) { g.beginPath(); g.moveTo(-r * .6, sy - h * .012); g.quadraticCurveTo(0, sy + h * .045, r * .6, sy - h * .012); g.strokeStyle = SH[2]; g.lineWidth = h * .01; g.stroke(); g.strokeStyle = INKC; g.lineWidth = Math.max(1.2, h * .002); g.stroke(); }
  const arm = (sd, e, ha, kind) => { const sp = [sd * shw * .85, sy + h * .03], E_ = sc(e), H_ = sc(ha), sl = [lerp(sp[0], E_[0], .55), lerp(sp[1], E_[1], .55)];
    clothTube([sp, sl], [h * .066, h * .058], SH, { folds: 1, hatch: .2 }); const T_ = clothTube([sl, E_, [lerp(E_[0], H_[0], .85), lerp(E_[1], H_[1], .85)]], [h * .04, h * .036, h * .03], IK.skin, { hatch: .2 });
    tHand(H_, T_.dir, h * .036, kind, sd < 0 ? -1 : 1); };
  if (back) { g.save(); g.translate(P.hd[0] * h, P.hd[1] * h); iFace(r, { back: 1 }); g.restore(); arm(-1, P.e1, P.h1, P.hand1); arm(1, P.e2, P.h2, P.hand2); }
  else { arm(-1, P.e1, P.h1, P.hand1); arm(1, P.e2, P.h2, P.hand2);
    g.save(); g.translate(shw * .62, sy + h * .005); const TW = () => { g.beginPath(); g.moveTo(-h * .035, -h * .008); g.quadraticCurveTo(0, -h * .022, h * .04, -h * .006); g.quadraticCurveTo(h * .045, h * .05, h * .03, h * .1); g.lineTo(h * .034, h * .108); g.lineTo(h * .022, h * .104); g.lineTo(h * .016, h * .11); g.lineTo(-h * .004, h * .1); g.quadraticCurveTo(-h * .01, h * .05, -h * .035, -h * .008); g.closePath(); }; TW(); g.fillStyle = lg(-h * .03, 0, h * .04, 0, IK.towel); g.fill(); g.save(); TW(); g.clip(); for (let k = 0; k < 5; k++) curve([-h * .02 + k * h * .012, h * .0], [-h * .012 + k * h * .012, h * .05], [-h * .002 + k * h * .008, h * .1], 1, 'rgba(140,130,110,.5)'); g.fillStyle = 'rgba(200,60,60,.6)'; g.fillRect(-h * .05, h * .085, h * .1, h * .006); g.restore(); TW(); g.strokeStyle = INKC; g.lineWidth = Math.max(1.5, h * .003); g.stroke(); g.restore();
    g.save(); g.translate(P.hd[0] * h, P.hd[1] * h); g.rotate(P.tilt + (o.tilt || 0)); iFace(r, { expr: o.expr, lookUp: P.up || o.lookUp || 0, look: o.look, fem: o.fem }); g.restore(); }
  g.restore(); }

// ================= object 3: the barangay at dusk - one long street the camera can travel along =================
// world x from -300 to 3300; the houses' footing at y 1180; the road below it
const SB = { ox: 300, oy: 300, w: 4300, h: 2700, base: 1180 };
// slots the scenes use: where the tarp wall, the waiting shed, the ambulance, the court and the kid stand
const SLOT = { tarp: 540, shed: 1250, amb: 1900, court: 2520, kid: 3050 };
function hbHouse(x, b, w, h, o = {}) { const wall = o.wall || '#9a9688', paint_ = o.paint;
  // hollow blocks, half plastered, half painted
  rr(x, b - h, w, h, 0); g.fillStyle = lg(0, b - h, 0, b, [wall, mixHexB(wall, '#000000', .3)]); g.fill(); g.save(); rr(x, b - h, w, h, 0); g.clip();
  g.strokeStyle = 'rgba(40,36,30,.35)'; g.lineWidth = 1.6; g.beginPath(); for (let yy = b; yy > b - h; yy -= 22) { g.moveTo(x, yy); g.lineTo(x + w, yy); const off = ((b - yy) / 22) % 2 ? 0 : 22; for (let xx = x + off; xx < x + w; xx += 44) { g.moveTo(xx, yy); g.lineTo(xx, yy - 22); } } g.stroke();
  if (paint_) { g.fillStyle = paint_; g.beginPath(); g.moveTo(x, b - h); g.lineTo(x + w * .7, b - h); g.bezierCurveTo(x + w * .6, b - h * .6, x + w * .75, b - h * .4, x + w * .55, b - h * .15); g.lineTo(x, b - h * .2); g.closePath(); g.fill(); g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 2; g.stroke(); }
  for (let i = 0; i < 6; i++) { const sx = x + hash(x * .01 + i) * w; g.fillStyle = lg(0, b - h, 0, b, ['rgba(60,40,20,.25)', 'rgba(60,40,20,0)']); g.fillRect(sx, b - h, 6 + 10 * hash(i + x), h * (.4 + .5 * hash(i * 3 + x))); }
  g.fillStyle = lg(0, b - 80, 0, b, ['rgba(40,50,30,0)', 'rgba(40,50,30,.45)']); g.fillRect(x, b - 80, w, 80);                                 // damp at the foot
  grain(x, b - h, w, h, 160, 'rgba(0,0,0,A)', 1, x); hatchR(x + w * .6, b - h, x + w, b, 7, .85, 'rgba(20,16,10,.25)', 1.2); g.restore();
  rr(x, b - h, w, h, 0); g.strokeStyle = INKC; g.lineWidth = 4; g.stroke();
  // window: wooden frame, jalousie slats, an iron grill with a curl pattern
  const wx_ = x + w * (o.winX || .14), wy = b - h * .72, ww = w * .32, wh = h * .36; rr(wx_ - 8, wy - 8, ww + 16, wh + 16, 3); fs('#5a4030', 3, INKC); rr(wx_, wy, ww, wh, 2); fs(o.lit ? lg(0, wy, 0, wy + wh, ['#ffe0a0', '#f0b060']) : '#2a3038', 3, INKC);
  for (let k = 1; k < 8; k++) { line([[wx_, wy + k * wh / 8], [wx_ + ww, wy + k * wh / 8 - 4]], 3, 'rgba(200,210,220,.35)'); }
  g.strokeStyle = '#1a1a1a'; g.lineWidth = 3; for (let k = 0; k <= 4; k++) { g.beginPath(); g.moveTo(wx_ + k * ww / 4, wy); g.lineTo(wx_ + k * ww / 4, wy + wh); g.stroke(); } for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(wx_ + ww / 8 + k * ww / 4, wy + wh / 2, ww / 10, 0, Math.PI * 1.5); g.stroke(); }
  // door with a curtain
  const dx = x + w * (o.doorX || .6), dw = w * .24, dh = h * .62; rr(dx, b - dh, dw, dh, 2); fs('#3a2a1e', 3, INKC); g.fillStyle = o.curtain || '#c84a4a'; g.beginPath(); g.moveTo(dx + 6, b - dh + 6); for (let k = 0; k <= 8; k++) g.lineTo(dx + 6 + k * (dw - 12) / 8, b - dh + 6 + (k % 2 ? 10 : 0) + h * .4); g.lineTo(dx + dw - 6, b - dh + 6); g.closePath(); g.fill(); for (let k = 1; k < 6; k++) line([[dx + k * dw / 6, b - dh + 8], [dx + k * dw / 6 + 3, b - dh + h * .42]], 2, 'rgba(0,0,0,.25)');
  // the roof: corrugated GI, rust streaks, old tyres and a hollow block weighing it down
  const ry = b - h, rh = o.roofH || 70; g.beginPath(); g.moveTo(x - 30, ry + 6); g.lineTo(x + w + 30, ry + 6); g.lineTo(x + w + 10, ry - rh); g.lineTo(x - 10, ry - rh); g.closePath(); g.fillStyle = lg(0, ry - rh, 0, ry, ['#8a8a86', '#5a5a56']); g.fill(); g.save(); g.clip();
  for (let xx = x - 30; xx < x + w + 30; xx += 14) line([[xx, ry + 6], [xx + 4, ry - rh]], 3, 'rgba(0,0,0,.25)'); for (let i = 0; i < 8; i++) { const sx = x + hash(i * 3.3 + x) * w; g.fillStyle = 'rgba(140,70,30,.45)'; g.fillRect(sx, ry - rh, 12 + 20 * hash(i), rh + 10); } g.restore();
  g.beginPath(); g.moveTo(x - 30, ry + 6); g.lineTo(x + w + 30, ry + 6); g.lineTo(x + w + 10, ry - rh); g.lineTo(x - 10, ry - rh); g.closePath(); g.strokeStyle = INKC; g.lineWidth = 4; g.stroke();
  for (const [tx, k] of [[x + w * .25, 0], [x + w * .7, 1]]) { if (o.tyres === 0) break; ell(tx, ry - rh - 6, 40, 14); fs('#1a1a1a', 3, INKC); ell(tx, ry - rh - 8, 20, 6); g.fillStyle = '#3a3a3a'; g.fill(); }
  if (o.antenna) { line([[x + w * .5, ry - rh], [x + w * .5, ry - rh - 160]], 4, INKC); for (let k = 0; k < 4; k++) line([[x + w * .5 - 50 + k * 8, ry - rh - 140 + k * 26], [x + w * .5 + 50 - k * 8, ry - rh - 140 + k * 26]], 3, INKC); }
}
function sariSari(x, b) { const w = 460, h = 380; hbHouse(x, b, w, h, { wall: '#c8b890', paint: '#d8c8a0', winX: .05, doorX: .7, tyres: 1 });
  // the store window: a mesh with a small hatch, the counter, jars, chichirya strips hanging in rows, the sign
  const sx = x + 30, sy = b - h * .78, sw = 280, sh = 220; rr(sx - 10, sy - 10, sw + 20, sh + 20, 4); fs('#4a3020', 4, INKC); rr(sx, sy, sw, sh, 2); fs(lg(0, sy, 0, sy + sh, ['#ffe2a8', '#e8a860']), 3, INKC);
  const strip = (x0, y0, n, cols) => { for (let i = 0; i < n; i++) { rr(x0 + i * 26, y0, 22, 34, 3); fs(cols[i % cols.length], 1.5, INKC); line([[x0 + i * 26 + 4, y0 + 10], [x0 + i * 26 + 18, y0 + 10]], 2, 'rgba(255,255,255,.6)'); } };
  for (let r = 0; r < 3; r++) { line([[sx + 6, sy + 16 + r * 50], [sx + sw - 6, sy + 16 + r * 50]], 2, '#3a2a1a'); strip(sx + 10 + (r % 2) * 12, sy + 18 + r * 50, 9 - (r % 2), ['#e04040', '#f0c020', '#2a8ad0', '#30a050', '#e07020']); }
  for (let i = 0; i < 4; i++) { const jx = sx + 30 + i * 62, jy = sy + sh - 16; rr(jx - 22, jy - 52, 44, 52, 8); fs('rgba(220,235,240,.65)', 2, INKC); for (let k = 0; k < 6; k++) circ(jx - 12 + hash(i * 7 + k) * 24, jy - 10 - hash(i + k * 3) * 30, 5, ['#e06060', '#f0d040', '#70c070', '#a070d0'][k % 4]); rr(jx - 18, jy - 60, 36, 10, 3); fs('#c84040', 2, INKC); }
  g.strokeStyle = 'rgba(40,40,40,.55)'; g.lineWidth = 1.4; g.beginPath(); for (let k = 0; k <= sw; k += 12) { g.moveTo(sx + k, sy); g.lineTo(sx + k, sy + sh); } for (let k = 0; k <= sh; k += 12) { g.moveTo(sx, sy + k); g.lineTo(sx + sw, sy + k); } g.stroke(); rr(sx + 90, sy + sh - 70, 100, 70, 3); g.fillStyle = 'rgba(255,230,180,.85)'; g.fill(); g.strokeStyle = INKC; g.lineWidth = 3; g.stroke();
  rr(sx - 20, sy + sh + 4, sw + 40, 24, 3); fs('#6a4a2a', 3, INKC);
  rr(sx - 10, sy - 90, sw + 20, 64, 6); fs(lg(0, sy - 90, 0, sy - 26, ['#e84040', '#b02020']), 4, INKC); 
  // a bench, a cooler, empty bottle crates
  rr(x + 20, b - 70, 240, 18, 4); fs('#8a6a40', 3, INKC); for (const lx of [x + 40, x + 240]) rr(lx - 6, b - 54, 12, 54, 2), fs('#5a4026', 2, INKC);
  rr(x + 300, b - 110, 120, 110, 10); fs(lg(0, b - 110, 0, b, ['#3a7ad0', '#1a4a90']), 4, INKC); rr(x + 300, b - 118, 120, 22, 8); fs('#e8e8e8', 3, INKC);
  for (let k = 0; k < 2; k++) { rr(x - 100, b - 60 - k * 62, 110, 60, 4); fs('#c8a020', 3, INKC); for (let i = 0; i < 4; i++) { rr(x - 92 + i * 26, b - 54 - k * 62 - 30, 16, 40, 5); fs('rgba(90,50,20,.85)', 2, INKC); } } }
function ePole(x, b, h) { rr(x - 14, b - h, 28, h, 4); g.fillStyle = lg(x - 14, 0, x + 14, 0, ['#8a8478', '#5a564e', '#3a3832']); g.fill(); g.strokeStyle = INKC; g.lineWidth = 4; g.stroke(); for (let i = 0; i < 9; i++) { rr(x - 12, b - 200 - i * 30 - hash(x + i) * 200, 24, 18, 2); fs(['#f4f0e0', '#e8e040', '#e86040'][i % 3], 1.5, 'rgba(0,0,0,.5)'); }       // old posters stapled on
  line([[x - 90, b - h + 40], [x + 90, b - h + 40]], 14, INKC); line([[x - 88, b - h + 40], [x + 88, b - h + 40]], 8, '#5a5650'); for (const ix of [-70, -20, 30, 80]) { rr(x + ix - 7, b - h + 16, 14, 22, 4); fs('#d8d0c0', 2, INKC); }
  ell(x + 44, b - h + 120, 34, 52); fs(lg(x + 10, 0, x + 78, 0, ['#9a9a96', '#5a5a56']), 4, INKC); line([[x + 20, b - h + 80], [x + 68, b - h + 80]], 6, INKC); }
function tricycle(x, b, s, o = {}) { g.save(); g.translate(x, b); g.scale(s * (o.dir || 1), s);
  for (const [wx_, r] of [[-170, 48], [60, 48], [210, 40]]) { circ(wx_, -r, r, '#141414'); circ(wx_, -r, r * .45, '#9a9a9a'); circ(wx_, -r, r, INKC, 4); for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; line([[wx_, -r], [wx_ + Math.cos(a) * r * .8, -r + Math.sin(a) * r * .8]], 2, '#6a6a6a'); } }
  g.beginPath(); g.moveTo(-260, -70); g.lineTo(-260, -250); g.quadraticCurveTo(-250, -300, -180, -310); g.lineTo(-20, -310); g.lineTo(0, -220); g.lineTo(0, -70); g.closePath(); g.fillStyle = lg(0, -310, 0, -70, ['#2a8ad0', '#1a5a9a']); g.fill(); g.strokeStyle = INKC; g.lineWidth = 5; g.stroke();
  rr(-240, -280, 200, 90, 8); fs('rgba(190,220,240,.7)', 3, INKC); g.font = '34px Anton'; g.textAlign = 'center'; g.fillStyle = '#ffe060'; g.fillText('JESUS IS LORD', -130, -105); line([[-260, -140], [0, -140]], 6, '#f0c020');
  rr(-280, -330, 300, 26, 8); fs('#d02a30', 4, INKC); g.beginPath(); g.moveTo(10, -150); g.lineTo(150, -170); g.lineTo(230, -110); g.lineTo(60, -90); g.closePath(); fs(lg(0, -170, 0, -90, ['#d03030', '#901818']), 4, INKC); line([[150, -170], [190, -250], [240, -250]], 8, INKC); ell(150, -120, 40, 22); fs('#2a2a2a', 3, INKC); circ(250, -160, 14, '#ffe8a0'); circ(250, -160, 14, INKC, 3); g.restore(); }
function laundry(x0, y0, x1, y1, t) { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + 40, x1, y1); g.strokeStyle = '#2a2420'; g.lineWidth = 2; g.stroke();
  const items = [['#e8e4d8', 70, 90], ['#c84040', 80, 100], ['#3a6ab0', 60, 120], ['#f0d040', 50, 60], ['#e8e4d8', 90, 70], ['#6a9a5a', 70, 110]];
  items.forEach(([c, w, h], i) => { const u = (i + .5) / items.length, x = lerp(x0, x1, u), y = lerp(y0, y1, u) + Math.sin(u * Math.PI) * 40 * 0.95, sw = Math.sin(t * 1.4 + i) * .06; g.save(); g.translate(x, y); g.rotate(sw); g.beginPath(); g.moveTo(-w / 2, 0); g.lineTo(w / 2, 0); g.lineTo(w / 2 - 4, h); g.lineTo(-w / 2 + 4, h); g.closePath(); fs(c, 3, INKC); line([[-w / 2 + 6, h * .3], [w / 2 - 6, h * .35]], 1.5, 'rgba(0,0,0,.2)'); circ(-w / 3, 0, 4, '#8a6a4a'); circ(w / 3, 0, 4, '#8a6a4a'); g.restore(); }); }
function canPlant(x, b, s, seed) { g.save(); g.translate(x, b); g.scale(s, s); rr(-30, -60, 60, 60, 4); fs(lg(-30, 0, 30, 0, ['#9a9a9a', '#d8d8d8', '#7a7a7a']), 3, INKC); g.fillStyle = 'rgba(140,60,30,.5)'; g.fillRect(-30, -30, 60, 10);
  for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (hash(seed + k) - .5) * 1.8, L1 = 50 + 60 * hash(seed * 3 + k); g.save(); g.translate(0, -58); g.rotate(a + Math.PI / 2); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(18, -L1 * .5, 0, -L1); g.quadraticCurveTo(-18, -L1 * .5, 0, 0); g.closePath(); fs(['#3a7a3a', '#4a9a4a', '#2a5a2a'][k % 3], 2, INKC); line([[0, 0], [0, -L1 * .9]], 1.5, 'rgba(200,240,180,.5)'); g.restore(); } g.restore(); }
function drum(x, b, s) { g.save(); g.translate(x, b); g.scale(s, s); rr(-50, -130, 100, 130, 8); fs(lg(-50, 0, 50, 0, ['#2a5aa0', '#4a8ad0', '#1a3a70']), 4, INKC); for (const yy of [-100, -40]) line([[-50, yy], [50, yy]], 3, 'rgba(0,0,0,.4)'); ell(0, -130, 50, 12); fs('#1a3a70', 3, INKC); g.restore(); }
const STREET2TEX = paint(mk(SB.w, SB.h), (w, h) => { g.translate(SB.ox, SB.oy); const B = SB.base;
  // dusk sky: violet overhead to a burnt orange at the roofline, long clouds lit from below
  g.fillStyle = lg(0, -300, 0, 1000, ['#1e1838', '#4a2c52', '#a85a48', '#f09a50']); g.fillRect(-300, -300, 4300, 1400);
  for (let i = 0; i < 14; i++) { const cx = -300 + hash(i * 3.3) * 4300, cy = 40 + hash(i * 5.1) * 380, cw = 300 + 500 * hash(i * 7); g.fillStyle = `rgba(${200 + 40 * hash(i)},${110 + 40 * hash(i * 2)},${90},.35)`; ell(cx, cy, cw, 22 + 18 * hash(i * 9)); g.fill(); g.fillStyle = 'rgba(40,24,50,.35)'; ell(cx + 20, cy - 10, cw * .9, 14); g.fill(); }
  // far roofs and a church tower in silhouette
  g.fillStyle = '#3a2a3c'; for (let i = 0; i < 34; i++) { const x = -300 + i * 130, hh = 60 + 80 * hash(i * 2.7); g.beginPath(); g.moveTo(x, B - 380); g.lineTo(x, B - 380 - hh); g.lineTo(x + 65, B - 420 - hh); g.lineTo(x + 130, B - 380 - hh); g.lineTo(x + 130, B - 380); g.closePath(); g.fill(); } rr(2200, B - 760, 90, 400, 0); g.fill(); g.beginPath(); g.moveTo(2190, B - 760); g.lineTo(2245, B - 860); g.lineTo(2300, B - 760); g.closePath(); g.fill(); line([[2245, B - 860], [2245, B - 920]], 6, '#3a2a3c'); line([[2225, B - 900], [2265, B - 900]], 6, '#3a2a3c');
  // the street front, left to right
  hbHouse(-300, B, 380, 470, { wall: '#9aa092', paint: '#a8c0b0', lit: 1, antenna: 1 }); hbHouse(110, B, 600, 560, { wall: '#a8a294', paint: '#e8d8b0', winX: .08, doorX: .7, roofH: 80, lit: 1 });              // the big wall for the tarp (x 540)
  sariSari(760, B); hbHouse(1260, B, 420, 430, { wall: '#9a9488', paint: '#c09a9a', lit: 0, curtain: '#4a7ab0' }); hbHouse(1720, B, 520, 500, { wall: '#a09a8a', paint: '#b8b0d0', lit: 1, antenna: 1 });
  hbHouse(2290, B, 380, 420, { wall: '#968f80', paint: '#d0b890', curtain: '#5a9a5a' }); hbHouse(2700, B, 600, 520, { wall: '#a49c8e', paint: '#c8a8a0', lit: 1 }); hbHouse(3340, B, 420, 460, { wall: '#9a968a', paint: '#a8b8c8', curtain: '#c87a3a', antenna: 1 }); hbHouse(3800, B, 300, 500, { wall: '#a09888', lit: 1 });
  // gutters, a concrete curb, the road with its slabs, cracks and potholes
  g.fillStyle = '#2a2622'; g.fillRect(-300, B, 4300, 36); line([[-300, B], [4000, B]], 5, INKC); line([[-300, B + 36], [4000, B + 36]], 4, INKC); for (let x = -300; x < 4000; x += 60) line([[x, B + 6], [x + 30, B + 30]], 2, 'rgba(120,110,90,.3)');
  g.fillStyle = lg(0, B + 36, 0, 2400, ['#7a7468', '#55504a', '#2c2a26']); g.fillRect(-300, B + 36, 4300, 1300); grain(-300, B + 36, 4300, 1300, 3400, 'rgba(0,0,0,A)', 0, 61); grain(-300, B + 36, 4300, 1300, 1000, 'rgba(255,240,220,A)', 0, 63);
  for (let x = -300; x < 4000; x += 420) line([[x, B + 36], [x - 160, 2400]], 3, 'rgba(30,26,22,.55)'); line([[-300, B + 380], [4000, B + 380]], 3, 'rgba(30,26,22,.4)');
  for (let i = 0; i < 40; i++) { const x = -300 + hash(i * 4.4) * 4300, y = B + 60 + hash(i * 6.6) * 1100; g.strokeStyle = 'rgba(20,16,12,.6)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) g.lineTo(x + (k + 1) * 30, y + (hash(i + k) - .5) * 30); g.stroke(); }
  for (let i = 0; i < 12; i++) { const x = -200 + hash(i * 3.9) * 4100, y = B + 160 + hash(i * 7.3) * 900, rw = 70 + 110 * hash(i), rh = 18 + 20 * hash(i * 2); ell(x, y, rw, rh); fs('#2a2622', 3, INKC); ell(x, y + 3, rw * .86, rh * .7); g.fillStyle = lg(0, y - rh, 0, y + rh, ['#c07a50', '#4a2c52']); g.fill(); line([[x - rw * .5, y], [x + rw * .3, y - 2]], 2, 'rgba(255,220,180,.5)'); }
});
function street2(t, o = {}) { g.drawImage(STREET2TEX, -SB.ox, -SB.oy); const B = SB.base;
  for (const px of [380, 1690, 2950]) ePole(px, B + 10, 980);
  for (let k = 0; k < 10; k++) { g.beginPath(); g.moveTo(-300, 240 + k * 11); for (const [a, c] of [[380, 1690], [1690, 2950], [2950, 4000]]) { g.quadraticCurveTo((a + c) / 2, 300 + k * 18 + hash(k * 3 + a) * 50, c, 230 + k * 11); } g.strokeStyle = '#140e16'; g.lineWidth = 2.5 + (k % 3); g.stroke(); }
  laundry(1270, B - 470, 1650, B - 440, t); laundry(2300, B - 450, 2660, B - 470, t + 2);
  for (const [x, s, sd] of [[60, 1.1, 1], [1240, .9, 5], [1700, 1, 9], [2280, 1.05, 13], [3260, 1, 17]]) canPlant(x, B + 8, s, sd); drum(700, B + 6, 1); drum(2690, B + 6, .9);
  if (!o.noTrike) tricycle(1600, B + 200, .9, { dir: -1 });
  // a sodium streetlight on each pole, and the lit windows
  for (const px of [380, 1690, 2950]) { line([[px, B - 820], [px + 120, B - 860]], 8, INKC); ell(px + 130, B - 850, 30, 12); fs('#f8e0a0', 3, INKC); L(px + 130, B - 840, 700, '255,190,110', .9, .25); }
  g.font = '44px Anton'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = '#fff4d0'; g.fillText("ALING NENA'S STORE", 930, B - 380 * .78 - 42); L(910, B - 220, 500, '255,200,120', .7, .1); L(400, 360, 1700, '255,170,110', .45, .1); }

// ================= object 4: props, detailed =================
const FONTOK = () => document.fonts && document.fonts.check('40px Anton');
function txt(s, x, y, size, col, o = {}) { g.save(); g.font = `${size}px Anton`; g.textAlign = o.align || 'center'; g.textBaseline = 'middle'; if (o.stroke) { g.lineWidth = o.stroke; g.strokeStyle = o.sc || INKC; g.lineJoin = 'round'; g.strokeText(s, x, y); } g.fillStyle = col; g.fillText(s, x, y); g.restore(); }
// the tarpaulin: vinyl with a print of his face, grommets, ropes, a sag, rain streaks; fade 0..1 = years in the sun
function tarp2(x, y, w, h, t, o = {}) { const fade = o.fade || 0, sag = o.sag === undefined ? 1 : o.sag; g.save(); g.translate(x, y);
  for (const [cx, cy] of [[-w / 2 + 14, -h / 2 + 14], [w / 2 - 14, -h / 2 + 14], [-w / 2 + 14, h / 2 - 14], [w / 2 - 14, h / 2 - 14]]) line([[cx, cy], [cx + Math.sign(cx) * 40, cy + Math.sign(cy) * 30]], 4, '#3a3020');
  const P = () => { g.beginPath(); g.moveTo(-w / 2, -h / 2); for (let k = 0; k <= 12; k++) { const u = k / 12; g.lineTo(-w / 2 + u * w, -h / 2 + Math.sin(u * Math.PI) * 10 * sag + Math.sin(u * 9 + t * 1.5) * 2); } for (let k = 0; k <= 12; k++) { const u = k / 12; g.lineTo(w / 2 - u * w, h / 2 + Math.sin(u * Math.PI) * 16 * sag + Math.sin(u * 8 + t * 1.7) * 2); } g.closePath(); };
  P(); g.fillStyle = lg(0, -h / 2, 0, h / 2, ['#1c4fa0', '#2a6ad0', '#2258b0']); g.fill(); g.save(); P(); g.clip();
  g.fillStyle = '#e8c020'; g.beginPath(); g.moveTo(-w / 2, h * .22); g.quadraticCurveTo(0, h * .06, w / 2, h * .26); g.lineTo(w / 2, h); g.lineTo(-w / 2, h); g.closePath(); g.fill();
  g.fillStyle = '#d02a30'; g.beginPath(); g.moveTo(-w / 2, h * .34); g.quadraticCurveTo(0, h * .2, w / 2, h * .38); g.lineTo(w / 2, h); g.lineTo(-w / 2, h); g.closePath(); g.fill();
  for (let i = 0; i < 9; i++) star5(-w * .46 + i * w * .115, -h * .4, h * .03, '#f8e060');
  trapoBust(-w * .26, h * .56, h * 1.0, { thumb: 1, expr: o.expr || 'grin' });
  txt(o.t1 || 'PARA SA INYO,', w * .2, -h * .14, h * .15, '#ffffff', { stroke: h * .03, sc: '#0a1a40' }); txt(o.t2 || 'MULA SA AKIN', w * .2, h * .06, h * .15, '#ffe060', { stroke: h * .03, sc: '#0a1a40' }); txt('#SERBISYO', w * .2, h * .28, h * .08, '#ffffff', { stroke: h * .02, sc: '#0a1a40' });
  g.fillStyle = lg(-w / 2, 0, w / 2, 0, ['rgba(0,0,0,.3)', 'rgba(255,255,255,.12)', 'rgba(0,0,0,.25)', 'rgba(255,255,255,.08)', 'rgba(0,0,0,.3)']); g.fillRect(-w / 2, -h, w, h * 2);
  for (let i = 0; i < 18; i++) { const sx = -w / 2 + hash(i * 3.7) * w; g.fillStyle = lg(0, -h / 2, 0, h / 2, ['rgba(40,30,20,.25)', 'rgba(40,30,20,0)']); g.fillRect(sx, -h / 2, 3 + 4 * hash(i), h * (.3 + .6 * hash(i * 5))); }
  if (fade) { g.fillStyle = `rgba(230,220,200,${.55 * fade})`; g.fillRect(-w / 2, -h, w, h * 2); for (let i = 0; i < 6; i++) { const cx = -w / 2 + hash(i * 9.1) * w, cy = -h / 2 + hash(i * 4.3) * h; g.fillStyle = `rgba(60,50,40,${.35 * fade})`; ell(cx, cy, 30 + 50 * hash(i), 14 + 20 * hash(i * 2)); g.fill(); } }
  g.restore(); P(); g.strokeStyle = INKC; g.lineWidth = 4; g.stroke(); if (fade > .5) { g.beginPath(); g.moveTo(w * .3, -h / 2); g.lineTo(w * .36, -h * .2); g.lineTo(w * .28, h * .1); g.strokeStyle = INKC; g.lineWidth = 4; g.stroke(); }
  for (const [cx, cy] of [[-w / 2 + 14, -h / 2 + 14], [w / 2 - 14, -h / 2 + 14], [-w / 2 + 14, h / 2 - 14], [w / 2 - 14, h / 2 - 14]]) { circ(cx, cy, 7, '#c8c0a8'); circ(cx, cy, 7, INKC, 2); } g.restore(); }
function shed2(x, b, t) { g.save(); g.translate(x, b); for (const px of [-250, 250]) { rr(px - 16, -420, 32, 420, 3); fs(lg(px - 16, 0, px + 16, 0, ['#b8b0a0', '#8a8478', '#5a564e']), 4, INKC); hatchR(px, -420, px + 16, 0, 6, .85, 'rgba(0,0,0,.25)', 1.2); }
  g.beginPath(); g.moveTo(-320, -420); g.lineTo(320, -420); g.lineTo(290, -480); g.lineTo(-290, -480); g.closePath(); fs(lg(0, -480, 0, -420, ['#5a7a9a', '#3a5a7a']), 4, INKC); for (let k = -300; k < 300; k += 16) line([[k, -420], [k + 4, -478]], 2, 'rgba(0,0,0,.25)');
  rr(-230, -150, 460, 26, 4); fs('#8a6a44', 3, INKC); rr(-230, -124, 460, 14, 3); fs('#6a4e30', 2, INKC); for (const lx of [-200, 200]) { rr(lx - 8, -110, 16, 110, 2); fs('#4a4a44', 2, INKC); }
  for (let i = 0; i < 8; i++) { rr(-240 + i * 60, -360 + (i % 2) * 20, 40, 50, 2); fs(['#f4f0e0', '#e8d040', '#e87060', '#90c0e0'][i % 4], 1.5, 'rgba(0,0,0,.5)'); }
  g.restore(); tarp2(x, b - 450, 560, 150, t, { sag: .3 }); }
function ambulance2(x, b, t, s = 1) { g.save(); g.translate(x, b); g.scale(s, s);
  g.beginPath(); g.moveTo(-380, -60); g.lineTo(-380, -330); g.quadraticCurveTo(-378, -350, -350, -352); g.lineTo(200, -352); g.lineTo(300, -230); g.lineTo(380, -200); g.quadraticCurveTo(400, -190, 400, -150); g.lineTo(400, -60); g.closePath(); g.fillStyle = lg(0, -352, 0, -60, ['#ffffff', '#e8e6de', '#bcb8ac']); g.fill(); g.strokeStyle = INKC; g.lineWidth = 5; g.stroke();
  g.beginPath(); g.moveTo(210, -330); g.lineTo(290, -235); g.lineTo(210, -235); g.closePath(); fs(lg(210, -330, 290, -235, ['#a8c8e0', '#5a7a98']), 4, INKC); rr(60, -330, 130, 95, 6); fs(lg(0, -330, 0, -235, ['#a8c8e0', '#5a7a98']), 4, INKC);
  g.fillStyle = '#d02a30'; g.fillRect(-380, -190, 780, 26); g.fillStyle = '#2a5ab0'; g.fillRect(-380, -164, 780, 10); line([[40, -340], [40, -62]], 3, 'rgba(0,0,0,.4)'); rr(30, -220, 22, 10, 3); fs('#5a5a5a', 2, INKC);
  txt('BRGY. AMBULANSYA', -170, -110, 46, '#d02a30'); rr(-90, -400, 180, 48, 12); fs(Math.sin(t * 10) > 0 ? '#ff4a4a' : '#4a6aff', 4, INKC); glow(0, -376, 120, Math.sin(t * 10) > 0 ? '255,80,80' : '80,110,255', .5);
  for (const wx_ of [-240, 250]) { circ(wx_, -60, 60, '#141414'); circ(wx_, -60, 34, '#b8b8b8'); circ(wx_, -60, 14, '#5a5a5a'); circ(wx_, -60, 60, INKC, 5); ell(wx_, -128, 80, 20); g.fillStyle = 'rgba(0,0,0,.25)'; g.fill(); }
  g.save(); g.beginPath(); g.rect(-360, -340, 380, 140); g.clip(); trapoBust(-170, -200, 150, { thumb: 1 }); g.restore(); txt('HANDOG NI', -40, -300, 26, '#1a3a7a', { align: 'left' }); txt('MAYOR ______', -40, -266, 30, '#1a3a7a', { align: 'left' });
  hatchR(0, -352, 400, -60, 8, .85, 'rgba(0,0,0,.12)', 1.2); g.restore(); }
function court2(x, b, t) { g.save(); g.translate(x, b);
  g.strokeStyle = 'rgba(40,40,40,.6)'; g.lineWidth = 2; for (let k = -500; k <= 500; k += 26) { g.beginPath(); g.moveTo(k, -360); g.lineTo(k + 180, 0); g.moveTo(k + 180, -360); g.lineTo(k, 0); g.stroke(); } for (const fx of [-500, 0, 500]) { rr(fx - 6, -380, 12, 380, 2); fs('#5a5a5a', 2, INKC); } line([[-500, -370], [500, -370]], 6, INKC);
  rr(-16, -900, 32, 900, 4); fs(lg(-16, 0, 16, 0, ['#5a6a7a', '#2a3a4a']), 4, INKC); line([[0, -820], [140, -860]], 18, INKC); line([[0, -820], [140, -860]], 12, '#3a4a5a');
  rr(-60, -1120, 420, 280, 8); fs('#f4f0e6', 6, INKC); g.save(); rr(-50, -1110, 400, 260, 6); g.clip(); trapoBust(150, -860, 260, { thumb: 1 }); txt('PARA SA KABATAAN', 150, -1080, 30, '#1a3a7a', { stroke: 4, sc: '#ffffff' }); g.restore();
  rr(100, -940, 100, 70, 2); g.strokeStyle = '#e04020'; g.lineWidth = 5; g.stroke(); ell(150, -860, 70, 14); g.strokeStyle = '#e05020'; g.lineWidth = 8; g.stroke(); for (let k = -5; k <= 5; k++) line([[150 + k * 13, -860], [150 + k * 8, -780 + Math.sin(t * 2 + k) * 3]], 2, '#e8e8e8'); for (let k = 0; k < 3; k++) line([[90 + k * 6, -840 + k * 24], [210 - k * 6, -840 + k * 24]], 1.5, '#e8e8e8');
  g.restore(); }
function archSign2(x, b, t, o = {}) { g.save(); g.translate(x, b); for (const sd of [-1, 1]) { rr(sd * 420 - 40, -620, 80, 620, 6); fs(lg(sd * 420 - 40, 0, sd * 420 + 40, 0, ['#d8d0c0', '#a8a090', '#7a7468']), 5, INKC); hatchR(sd * 420, -620, sd * 420 + 40, 0, 7, .85, 'rgba(0,0,0,.22)', 1.2); rr(sd * 420 - 56, -60, 112, 60, 4); fs('#8a8478', 4, INKC); }
  rr(-500, -800, 1000, 220, 18); fs(lg(0, -800, 0, -580, ['#2a6ad0', '#1c4fa0']), 6, INKC); rr(-480, -780, 960, 180, 12); g.strokeStyle = '#f0c020'; g.lineWidth = 5; g.stroke();
  txt('ANG KALSADANG ITO AY', 0, -738, 50, '#ffffff'); txt('HANDOG NI MAYOR ______', 0, -660, 70, '#ffe060', { stroke: 6, sc: '#0a1a40' }); g.save(); rr(-470, -790, 160, 200, 8); g.clip(); trapoBust(-390, -580, 190, {}); g.restore(); g.restore(); }
function ribbon(x, y, w, cut, t) { g.save(); const sag = 30; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(x + sd * w / 2, y); g.quadraticCurveTo(x + sd * w / 4, y + sag, x + sd * 10 * (1 - cut) + sd * cut * 60, y + sag * .6 + cut * 80); g.strokeStyle = INKC; g.lineWidth = 22; g.stroke(); g.strokeStyle = '#d02a30'; g.lineWidth = 16; g.stroke(); } if (cut < .5) { ell(x, y + 20, 40, 26); fs('#d02a30', 4, INKC); } g.restore(); }
function scissors(x, y, s, open) { g.save(); g.translate(x, y); g.scale(s, s); for (const sd of [-1, 1]) { g.save(); g.rotate(sd * open * .4); g.beginPath(); g.moveTo(0, 0); g.lineTo(180, -sd * 8); g.lineTo(0, sd * 14); g.closePath(); fs(lg(0, -10, 0, 10, ['#e8e8f0', '#9a9aa8']), 3, INKC); ell(-60, sd * 26, 36, 22); g.strokeStyle = INKC; g.lineWidth = 16; g.stroke(); g.strokeStyle = '#f0c020'; g.lineWidth = 10; g.stroke(); g.restore(); } circ(0, 0, 8, '#5a5a5a'); g.restore(); }
// the rally: a truss stage, an LED wall with his face, par lights, speakers, smoke
function rallyStage(t, o = {}) { g.fillStyle = lg(0, -400, 0, 2200, ['#08060e', '#1a1026', '#0e0a14']); g.fillRect(-500, -500, 2100, 3000);
  for (let i = 0; i < 6; i++) { const x = 40 + i * 200, a = Math.sin(t * 1.3 + i * 1.7) * .3; g.save(); g.globalCompositeOperation = 'screen'; g.translate(x, 200); g.rotate(a); g.fillStyle = lg(0, 0, 0, 1300, [`rgba(${['255,190,90', '255,80,130', '110,190,255'][i % 3]},.32)`, 'rgba(0,0,0,0)']); g.beginPath(); g.moveTo(-14, 0); g.lineTo(-230, 1300); g.lineTo(230, 1300); g.lineTo(14, 0); g.closePath(); g.fill(); g.restore(); }
  for (const tx of [-60, 1140]) { for (let k = 0; k < 14; k++) { line([[tx - 30, 160 + k * 70], [tx + 30, 230 + k * 70]], 4, '#5a5a62'); line([[tx + 30, 160 + k * 70], [tx - 30, 230 + k * 70]], 4, '#5a5a62'); } line([[tx - 30, 160], [tx - 30, 1140]], 8, '#3a3a42'); line([[tx + 30, 160], [tx + 30, 1140]], 8, '#3a3a42'); }
  line([[-90, 170], [1170, 170]], 16, '#3a3a42'); for (let k = 0; k < 8; k++) { const px = 60 + k * 140; rr(px - 22, 180, 44, 50, 6); fs('#1a1a1a', 3, INKC); circ(px, 230, 16, ['#ffd080', '#ff6a9a', '#8ad0ff'][k % 3]); }
  rr(180, 260, 720, 420, 8); fs('#0a0a10', 6, INKC); g.save(); rr(190, 270, 700, 400, 4); g.clip(); g.fillStyle = lg(0, 270, 0, 670, ['#1c4fa0', '#2a6ad0']); g.fillRect(190, 270, 700, 400); trapoBust(400, 680, 420, { expr: o.expr || 'grin', thumb: 1 }); txt('IBOTO!', 720, 400, 90, '#ffe060', { stroke: 10, sc: '#0a1a40' }); txt('#1', 720, 520, 110, '#ffffff', { stroke: 10, sc: '#0a1a40' });
  g.fillStyle = 'rgba(0,0,0,.25)'; for (let y = 270; y < 670; y += 6) g.fillRect(190, y, 700, 2); g.restore();
  rr(-200, 1080, 1500, 70, 0); fs(lg(0, 1080, 0, 1150, ['#4a3a2a', '#2a1e14']), 4, INKC); g.fillStyle = '#100c08'; g.fillRect(-200, 1150, 1500, 400); for (let k = 0; k < 14; k++) { g.fillStyle = ['#d02a30', '#f0c020', '#2a6ad0'][k % 3]; g.beginPath(); g.moveTo(-200 + k * 110, 1150); g.lineTo(-90 + k * 110, 1150); g.lineTo(-145 + k * 110, 1210); g.closePath(); g.fill(); }
  for (const sx of [70, 1010]) { rr(sx - 90, 720, 180, 360, 10); fs(lg(sx - 90, 0, sx + 90, 0, ['#2a2a2a', '#141414']), 5, INKC); for (const yy of [820, 980]) { circ(sx, yy, 66, '#2a2a2a'); circ(sx, yy, 66, INKC, 5); circ(sx, yy, 26 + Math.abs(Math.sin(t * 14)) * 8, '#5a5a5a'); } }
  g.save(); g.globalAlpha = .25; for (let i = 0; i < 8; i++) { g.fillStyle = rg(100 + i * 130, 1050, 0, 260, ['rgba(220,200,240,.6)', 'rgba(220,200,240,0)']); g.fillRect(-200, 780, 1500, 520); } g.restore(); }
// crowd from behind: heads, shoulders, a few phones held up glowing
function crowdBack(x0, x1, y, s, t, o = {}) { const n = Math.round((x1 - x0) / (s * .62)); for (let row = 0; row < 2; row++) for (let i = 0; i < n; i++) { const x = x0 + (i + (row ? .5 : 0)) * (x1 - x0) / n, yy = y + row * s * .35, sc = s * (1 + row * .18), bob = Math.sin(t * (o.dance ? 8 : 2) + i * 1.3) * sc * (o.dance ? .05 : .01), col = row ? '#0a080c' : '#16121a';
    g.fillStyle = col; g.beginPath(); g.moveTo(x - sc * .5, yy + sc); g.quadraticCurveTo(x - sc * .48, yy + sc * .25 + bob, x, yy + sc * .2 + bob); g.quadraticCurveTo(x + sc * .48, yy + sc * .25 + bob, x + sc * .5, yy + sc); g.closePath(); g.fill(); ell(x, yy + bob, sc * .22, sc * .26); g.fill();
    g.strokeStyle = 'rgba(255,200,150,.25)'; g.lineWidth = 2; g.beginPath(); g.ellipse(x, yy + bob, sc * .22, sc * .26, 0, Math.PI * 1.1, Math.PI * 1.6); g.stroke();
    if (o.phones && hash(i * 3.3 + row) > .65) { const px = x + sc * .2, py = yy - sc * .35 + bob; line([[x + sc * .25, yy + sc * .3], [px, py + sc * .1]], sc * .1, col); rr(px - sc * .07, py - sc * .12, sc * .14, sc * .24, 3); fs('#d8e8ff', 2, INKC); glow(px, py, sc * .3, '200,220,255', .3); }
    if (o.arms && hash(i * 7.7 + row) > .5) { const a = Math.sin(t * 8 + i) * .2; line([[x - sc * .25, yy + sc * .4], [x - sc * (.35 + a * .3), yy - sc * .5 + bob]], sc * .1, col); } } }
function flyerMud(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-.12); ell(0, 40, 380, 70); g.fillStyle = 'rgba(40,30,20,.6)'; g.fill(); g.beginPath(); g.moveTo(-260, -150); g.lineTo(240, -170); g.quadraticCurveTo(260, 0, 250, 140); g.lineTo(-250, 160); g.quadraticCurveTo(-270, 0, -260, -150); g.closePath(); fs(lg(0, -170, 0, 160, ['#e8e0c8', '#c8bc9c']), 5, INKC);
  g.save(); g.clip(); txt('PLATAPORMA', 0, -110, 56, '#2a2a3a'); for (let i = 0; i < 4; i++) { txt(`${i + 1}.`, -200, -40 + i * 50, 34, '#4a4a5a'); line([[-160, -38 + i * 50], [200, -42 + i * 50]], 2, 'rgba(70,70,90,.35)'); } g.fillStyle = 'rgba(70,50,30,.55)'; ell(80, 60, 160, 70); g.fill(); g.fillStyle = 'rgba(60,40,24,.5)'; for (let i = 0; i < 6; i++) { ell(-120 + i * 50, 100 + Math.sin(i) * 20, 40, 18); g.fill(); }
  g.beginPath(); g.moveTo(-60, 120); g.quadraticCurveTo(40, 70, 160, 100); g.lineTo(170, 160); g.lineTo(-70, 170); g.closePath(); g.fillStyle = 'rgba(40,30,20,.7)'; g.fill(); g.restore(); g.restore(); }
function raffle2(x, b, s, t) { g.save(); g.translate(x, b); g.scale(s, s); line([[-160, 0], [0, -260], [160, 0]], 18, INKC); line([[-160, 0], [0, -260], [160, 0]], 12, '#b89440'); g.save(); g.translate(0, -260); g.rotate(t * 2.5); g.beginPath(); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; g.lineTo(Math.cos(a) * 170, Math.sin(a) * 170); } g.closePath(); fs('rgba(230,240,250,.55)', 6, INKC); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; line([[0, 0], [Math.cos(a) * 170, Math.sin(a) * 170]], 3, 'rgba(180,150,60,.8)'); }
  for (let i = 0; i < 18; i++) { const a = hash(i) * TAU, r = hash(i * 3) * 130; g.save(); g.translate(Math.cos(a) * r, Math.sin(a) * r); g.rotate(hash(i * 5) * 3); rr(-20, -12, 40, 24, 3); fs(['#f4f0e0', '#ffd040', '#ff8a9a', '#9ad0ff'][i % 4], 2, INKC); g.restore(); } g.restore(); line([[0, -260], [230, -300]], 10, INKC); circ(230, -300, 16, '#d02a30'); g.restore(); }
function moneyVan(x, b, t, load) { g.save(); g.translate(x, b); g.beginPath(); g.moveTo(-300, -40); g.lineTo(-300, -330); g.lineTo(220, -330); g.lineTo(300, -200); g.lineTo(300, -40); g.closePath(); fs(lg(0, -330, 0, -40, ['#2a2a30', '#141418']), 5, INKC); rr(-280, -310, 300, 250, 4); fs('#08080a', 3, INKC); for (const wx_ of [-180, 200]) { circ(wx_, -40, 50, '#0a0a0a'); circ(wx_, -40, 20, '#4a4a4a'); circ(wx_, -40, 50, INKC, 4); }
  for (let i = 0; i < 6; i++) { if (i / 6 > load) break; const sx = -240 + (i % 3) * 90, sy = -110 - Math.floor(i / 3) * 90; g.save(); g.translate(sx, sy); ell(0, 0, 44, 50); fs(lg(-44, 0, 44, 0, ['#6a5030', '#a88a50', '#6a5030']), 4, INKC); rr(-16, -64, 32, 22, 6); fs('#5a4026', 3, INKC); txt('₱', 0, 6, 50, '#1a3a10'); g.restore(); } g.restore(); }
function lockBox(x, y, s, open, t) { g.save(); g.translate(x, y); g.scale(s, s); cshadow(0, 130, 300, 40, .6); rr(-240, -150, 480, 280, 16); fs(lg(0, -150, 0, 130, ['#4a3420', '#24180c']), 6, INKC); for (let k = 0; k < 5; k++) line([[-230, -100 + k * 50], [230, -100 + k * 50]], 2, 'rgba(0,0,0,.4)'); for (const sd of [-1, 1]) { rr(sd * 170 - 20, -160, 40, 300, 4); fs(lg(0, -160, 0, 140, ['#7a7a7a', '#3a3a3a']), 4, INKC); for (let k = 0; k < 5; k++) circ(sd * 170, -130 + k * 62, 6, '#2a2a2a'); }
  g.save(); g.translate(0, -150); g.rotate(-open * 1.0); rr(-250, -110, 500, 120, 30); fs(lg(0, -110, 0, 10, ['#5a4028', '#2a1c10']), 6, INKC); g.restore();
  if (open < .3) { g.lineCap = 'round'; for (let k = 0; k < 10; k++) { ell(-230 + k * 51, -20 + Math.sin(k * .8) * 12, 28, 17); g.strokeStyle = INKC; g.lineWidth = 13; g.stroke(); g.strokeStyle = '#8a8a86'; g.lineWidth = 8; g.stroke(); } rr(-55, -10, 110, 100, 14); fs(lg(0, -10, 0, 90, ['#e0c060', '#7a5a1c']), 5, INKC); g.beginPath(); g.arc(0, -10, 34, Math.PI, TAU); g.strokeStyle = INKC; g.lineWidth = 16; g.stroke(); g.strokeStyle = '#9a9a96'; g.lineWidth = 10; g.stroke(); circ(0, 40, 9, INKC); }
  else { g.save(); g.globalCompositeOperation = 'screen'; glow(0, -180, 420, '255,40,60', .7 * open); g.restore(); } g.restore(); }
// the campaign jeep: a tarp on the side, a loudspeaker horn on the roof
function jeep(x, b, t, s = 1) { g.save(); g.translate(x, b); g.scale(s, s); g.beginPath(); g.moveTo(-460, -70); g.lineTo(-460, -300); g.lineTo(-300, -310); g.lineTo(-260, -420); g.lineTo(300, -420); g.lineTo(330, -300); g.lineTo(460, -290); g.lineTo(470, -70); g.closePath(); fs(lg(0, -420, 0, -70, ['#d8d8d0', '#9a9a92', '#6a6a62']), 5, INKC);
  for (let k = 0; k < 6; k++) rr(-230 + k * 88, -400, 70, 90, 4), fs('#141418', 3, INKC); for (let k = 0; k < 6; k++) { g.fillStyle = ['#d02a30', '#f0c020', '#2a6ad0'][k % 3]; g.fillRect(-460 + k * 155, -300, 155, 16); }
  for (const wx_ of [-300, 320]) { circ(wx_, -70, 62, '#0a0a0a'); circ(wx_, -70, 26, '#8a8a8a'); circ(wx_, -70, 62, INKC, 5); }
  g.restore(); g.save(); g.translate(x, b - 230 * s); tarp2(0, 0, 640 * s, 120 * s, t, { sag: 0, t1: 'IBOTO MULI', t2: 'SI MAYOR!' }); g.restore();
  g.save(); g.translate(x + 120 * s, b - 480 * s); g.rotate(-.15 + Math.sin(t * 18) * .015); g.scale(s, s); g.beginPath(); g.moveTo(-40, -30); g.lineTo(140, -90); g.lineTo(140, 90); g.lineTo(-40, 30); g.closePath(); fs(lg(0, -90, 0, 90, ['#f4f0e0', '#b8b0a0']), 5, INKC); ell(140, 0, 26, 90); fs('#2a2a2a', 4, INKC); rr(-70, -40, 40, 80, 6); fs('#5a5a5a', 4, INKC); line([[-40, 40], [-40, 70]], 10, INKC);
  for (let k = 0; k < 3; k++) { const p = (t * 2 + k / 3) % 1; g.beginPath(); g.arc(170, 0, 40 + p * 120, -.6, .6); g.strokeStyle = `rgba(255,230,180,${.6 * (1 - p)})`; g.lineWidth = 6; g.stroke(); } g.restore(); }
// the barangay hall: a facade, a flag, the sign, a long queue at the door
function brgyHall(x, b, t) { g.save(); g.translate(x, b); rr(-520, -700, 1040, 700, 0); fs(lg(0, -700, 0, 0, ['#e8e0c8', '#b8ac90']), 5, INKC); hatchR(200, -700, 520, 0, 8, .85, 'rgba(0,0,0,.18)', 1.2); for (const cx of [-420, -140, 140, 420]) { rr(cx - 30, -640, 60, 640, 4); fs(lg(cx - 30, 0, cx + 30, 0, ['#f4f0e0', '#c8bca0']), 4, INKC); }
  g.beginPath(); g.moveTo(-580, -700); g.lineTo(0, -900); g.lineTo(580, -700); g.closePath(); fs(lg(0, -900, 0, -700, ['#9a3a2a', '#6a2418']), 5, INKC); rr(-380, -690, 760, 90, 6); fs('#1c4fa0', 4, INKC); txt('BARANGAY HALL', 0, -644, 64, '#ffffff', { stroke: 5, sc: '#0a1a40' });
  rr(-110, -420, 220, 420, 4); fs('#3a2a1a', 4, INKC); for (const wx_ of [-300, 300]) { rr(wx_ - 70, -500, 140, 160, 4); fs('#2a3038', 4, INKC); for (let k = 1; k < 4; k++) line([[wx_ - 70, -500 + k * 40], [wx_ + 70, -500 + k * 40]], 3, 'rgba(200,210,220,.3)'); }
  line([[560, -700], [560, -1150]], 8, INKC); g.save(); g.translate(560, -1140); const wv = Math.sin(t * 3) * .1; g.fillStyle = '#1c3fa0'; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(80, 10 + wv * 40, 170, 0); g.lineTo(170, 60); g.quadraticCurveTo(80, 70 - wv * 40, 0, 60); g.closePath(); g.fill(); g.fillStyle = '#d02a30'; g.beginPath(); g.moveTo(0, 60); g.quadraticCurveTo(80, 70 - wv * 40, 170, 60); g.lineTo(170, 120); g.quadraticCurveTo(80, 130 + wv * 40, 0, 120); g.closePath(); g.fill(); g.fillStyle = '#f4f0e8'; g.beginPath(); g.moveTo(0, 0); g.lineTo(80, 60); g.lineTo(0, 120); g.closePath(); g.fill(); circ(28, 60, 12, '#f0c020'); g.strokeStyle = INKC; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(80, 10 + wv * 40, 170, 0); g.lineTo(170, 120); g.quadraticCurveTo(80, 130 + wv * 40, 0, 120); g.closePath(); g.stroke(); g.restore();
  g.restore(); }
// the ayuda pack: a clear plastic bag with his sticker, rice, sardines, noodles; the 500 inside
function ayuda2(x, b, s, t, o = {}) { g.save(); g.translate(x, b); g.scale(s, s); const kr = o.rice === undefined ? 1 : o.rice, kc = o.can === undefined ? 1 : o.can;
  if (kr > 0) { g.save(); g.translate(-90, -280 - 80 * (1 - eo(kr))); g.globalAlpha = clamp(kr * 3); rr(-95, -170, 190, 250, 22); fs(lg(-95, 0, 95, 0, ['#e8e2d0', '#f8f4ea', '#d0c8b0']), 5, INKC); for (let k = 0; k < 9; k++) line([[-80, -150 + k * 26], [80, -150 + k * 26]], 1.5, 'rgba(120,110,80,.4)'); rr(-70, -80, 140, 80, 8); fs('#2a7a3a', 3, INKC); txt('BIGAS', 0, -42, 40, '#ffffff'); txt('5 KG', 0, 30, 30, '#2a7a3a'); g.restore(); }
  if (kc > 0) for (let i = 0; i < 3; i++) { g.save(); g.translate(50 + i * 64 - 40, -220 - 60 * (1 - eo(kc)) - (i === 1 ? 64 : 0)); g.globalAlpha = clamp(kc * 3); rr(-36, -64, 72, 104, 8); fs(lg(-36, 0, 36, 0, ['#9a9a9a', '#f0f0f0', '#8a8a8a']), 3, INKC); g.fillStyle = '#d02a30'; g.fillRect(-36, -34, 72, 46); txt('SARDINAS', 0, -12, 16, '#ffffff'); ell(0, -64, 36, 8); fs('#c8c8c8', 2, INKC); g.restore(); }
  if (kc > 0) { g.save(); g.translate(150, -200 - 60 * (1 - eo(kc))); g.globalAlpha = clamp(kc * 3); rr(-55, -70, 110, 140, 6); fs(lg(-55, 0, 55, 0, ['#f0c020', '#e09010']), 3, INKC); txt('NOODLES', 0, -10, 20, '#a02020'); g.restore(); }
  g.beginPath(); g.moveTo(-230, -290); g.lineTo(230, -290); g.lineTo(200, 0); g.lineTo(-200, 0); g.closePath(); g.fillStyle = 'rgba(240,244,248,.55)'; g.fill(); g.strokeStyle = INKC; g.lineWidth = 5; g.stroke(); for (let k = 0; k < 5; k++) line([[-200 + k * 90, -280], [-180 + k * 85, -10]], 2, 'rgba(255,255,255,.5)');
  for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * 140, -310, 56, 80, 0, Math.PI, 0); g.strokeStyle = INKC; g.lineWidth = 15; g.stroke(); g.strokeStyle = 'rgba(240,244,248,.9)'; g.lineWidth = 9; g.stroke(); }
  g.save(); circ(0, -140, 92, '#ffffff'); circ(0, -140, 92, INKC, 5); g.beginPath(); g.arc(0, -140, 86, 0, TAU); g.clip(); g.fillStyle = '#1c4fa0'; g.fillRect(-90, -230, 180, 180); trapoBust(0, -50, 150, { thumb: 1 }); g.restore(); txt('MULA SA AKIN', 0, -20, 30, '#1c4fa0', { stroke: 6, sc: '#ffffff' });
  g.restore(); }
function bill500(x, y, s, flip = 0, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0); const fx = Math.cos(flip * Math.PI); g.scale(s * Math.max(.03, Math.abs(fx)), s); const back = flip > .5;
  rr(-200, -90, 400, 180, 10); fs(lg(-200, 0, 200, 0, back ? ['#e0c870', '#c8a840', '#b89430'] : ['#f2dc88', '#e0c060', '#c8a040']), 5, INKC); g.save(); rr(-200, -90, 400, 180, 10); g.clip(); for (let k = 0; k < 20; k++) { g.beginPath(); g.arc(back ? 0 : -60, 0, 20 + k * 12, 0, TAU); g.strokeStyle = 'rgba(120,90,20,.15)'; g.lineWidth = 2; g.stroke(); } g.restore();
  if (!back) { txt('500', -110, -40, 60, '#6a4a10'); txt('LIMANDAANG PISO', -40, 50, 26, '#6a4a10'); ell(110, -5, 60, 70); fs('rgba(255,250,230,.4)', 3, 'rgba(106,74,16,.6)'); rr(150, -80, 34, 160, 4); g.fillStyle = 'rgba(140,110,40,.4)'; g.fill(); txt('500', 150, 60, 40, '#6a4a10'); }
  else { txt('BUWIS MO', 0, 0, 80, '#a01818', { stroke: 6, sc: '#f8ecc0' }); } g.restore(); }
function ballot2(x, b, s, t) { g.save(); g.translate(x, b); g.scale(s, s); cshadow(0, 0, 260, 30, .5); rr(-240, -340, 480, 340, 10); fs(lg(-240, 0, 240, 0, ['rgba(190,215,235,.75)', 'rgba(240,250,255,.85)', 'rgba(180,205,225,.75)']), 6, INKC);
  for (let i = 0; i < 12; i++) { g.save(); g.translate(-170 + hash(i) * 340, -40 - hash(i * 3) * 220); g.rotate(hash(i * 5) - .5); rr(-46, -30, 92, 60, 3); fs('#f4f0e0', 2, '#3a3a3a'); for (let k = 0; k < 3; k++) line([[-34, -16 + k * 14], [30, -16 + k * 14]], 1.5, 'rgba(60,60,80,.4)'); g.restore(); }
  rr(-260, -370, 520, 44, 8); fs('#3a3a4a', 5, INKC); rr(-100, -360, 200, 16, 4); fs('#0a0a0a', 0); rr(-180, -240, 360, 110, 8); g.fillStyle = 'rgba(255,255,255,.6)'; g.fill(); txt('BALOTA', 0, -186, 70, '#1a1a3a'); line([[-200, -330], [-120, -20]], 6, 'rgba(255,255,255,.4)'); g.restore(); }
function calendar2(x, y, s, k) { g.save(); g.translate(x, y); g.scale(s, s); cshadow(10, 360, 320, 40, .5); rr(-320, -340, 640, 690, 14); fs('#f4f0e6', 6, INKC); rr(-320, -340, 640, 110, 14); fs('#c82a30', 6, INKC); for (const cx of [-200, 200]) { rr(cx - 12, -370, 24, 60, 8); fs('#5a5a5a', 3, INKC); }
  txt(k > .5 ? '3 TAON' : '1 ARAW', 0, -284, 70, '#ffffff'); const n = Math.round(lerp(1, 1095, Math.pow(clamp(k * 1.3 - .15), 1.8))); for (let i = 0; i < n; i++) { const c = i % 37, r = Math.floor(i / 37); g.fillStyle = i === 0 ? '#c82a30' : 'rgba(40,40,60,.8)'; g.fillRect(-296 + c * 16, -210 + r * 18.5, 12, 14); } if (n < 3) { g.fillStyle = '#c82a30'; g.fillRect(-296, -210, 120, 120); txt('1', -236, -150, 90, '#ffffff'); } g.restore(); }
// the well: a stone lip, a deep shaft, a man at the bottom
function well(t, o = {}) { g.fillStyle = lg(0, -500, 0, 760, ['#140e1e', '#2a1c2e', '#4a2e2a']); g.fillRect(-500, -500, 2100, 1260); grain(-500, -500, 2100, 1260, 600, 'rgba(255,255,255,A)', 0, 9);
  g.fillStyle = lg(0, 700, 0, 2400, ['#4a3a28', '#20160c']); g.fillRect(-500, 700, 2100, 1800); grain(-500, 700, 2100, 1800, 1600, 'rgba(0,0,0,A)', 0, 81); for (let i = 0; i < 60; i++) { const x = -400 + hash(i * 2.2) * 1900, y = 720 + hash(i * 4.4) * 1100; ell(x, y, 10 + 30 * hash(i), 6 + 14 * hash(i * 3)); fs('rgba(80,64,46,.8)', 2, 'rgba(0,0,0,.5)'); }
  const X0 = 300, X1 = 780, TOP = 700, BOT = 1500; g.fillStyle = lg(0, TOP, 0, BOT, ['#100a06', '#020100']); g.fillRect(X0, TOP, X1 - X0, BOT - TOP + 200);
  for (let r = 0; r < 14; r++) for (const sd of [0, 1]) { const y = TOP + 20 + r * 60, x = sd ? X1 - 34 : X0; rr(x, y, 34, 52, 6); fs(`rgba(${70 - r * 3},${60 - r * 3},${50 - r * 3},1)`, 2, INKC); }
  g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(X0 + 34, TOP, 60, BOT - TOP + 200); ell((X0 + X1) / 2, BOT + 100, (X1 - X0) / 2 - 34, 40); g.fillStyle = 'rgba(60,70,80,.6)'; g.fill();
  for (let k = 0; k < 7; k++) { rr(X0 - 120 + k * 0, TOP - 70, 0, 0, 0); } for (let k = 0; k < 9; k++) { const sx = X0 - 140 + k * 92; rr(sx, TOP - 70, 86, 70, 10); fs(lg(sx, TOP - 70, sx, TOP, ['#9a9284', '#6a6458']), 3, INKC); hatchR(sx + 40, TOP - 70, sx + 86, TOP, 6, .85, 'rgba(0,0,0,.25)', 1); }
  g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = lg(0, TOP, 0, BOT, ['rgba(255,220,170,.25)', 'rgba(255,220,170,0)']); g.beginPath(); g.moveTo(X0 + 60, TOP); g.lineTo(X1 - 20, TOP); g.lineTo(X1 - 60, BOT + 100); g.lineTo(X0 + 120, BOT + 100); g.closePath(); g.fill(); g.restore(); }
function board(x, y, t, items, k0) { g.save(); g.translate(x, y); rr(-420, -560, 840, 1120, 12); fs(lg(0, -560, 0, 560, ['#8a5a30', '#5a3a1c']), 8, INKC); rr(-390, -530, 780, 1060, 6); fs(lg(0, -530, 0, 530, ['#c8a070', '#a8804e']), 4, INKC); grain(-390, -530, 780, 1060, 400, 'rgba(0,0,0,A)', 0, 5);
  txt('ANNOUNCEMENT', 0, -470, 56, '#2a1a0a'); items.forEach((s, i) => { const k = back(clamp((t - k0 - i * .35) / .3), 2); if (k <= 0) return; g.save(); g.translate(-10 + (i % 2) * 20, -360 + i * 130); g.rotate((hash(i) - .5) * .06); g.scale(k, k); rr(-350, -50, 700, 104, 4); fs('#f4f0e2', 3, INKC); circ(-320, -28, 10, '#d02a30'); circ(-320, -28, 10, INKC, 2); txt(String(7 - i), -260, 2, 64, '#c82a30'); txt(s, 40, 2, 46, '#1a1a2a'); g.restore(); }); g.restore(); }
const pop = (t, t0, d = .25) => back(seg(t, t0 - .05, t0 + d), 2);
function notes(t, x, y, n = 10) { for (let i = 0; i < n; i++) { const p = (t * .6 + hash(i * 3.1)) % 1, xx = x + (hash(i * 5.3) - .5) * 700 + Math.sin(t * 2 + i) * 40, yy = y - p * 800; g.save(); g.globalAlpha = Math.sin(p * Math.PI); g.translate(xx, yy); g.rotate(Math.sin(t + i) * .3); g.font = '90px Anton'; g.textAlign = 'center'; g.fillStyle = ['#ffd040', '#ff6a7a', '#9ad8ff'][i % 3]; g.strokeStyle = INKC; g.lineWidth = 6; g.strokeText('♪', 0, 0); g.fillText('♪', 0, 0); g.restore(); } }
function bubble(x, y, s, k, s_, col = '#ffffff', tc = '#1a1a1a') { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k * s, k * s); g.font = '52px Anton'; const tw = g.measureText(s_).width, sc = Math.min(1, 640 / tw), w = Math.min(700, tw * sc + 70); rr(-w / 2, -62, w, 124, 32); fs(col, 5, INKC); path([[-40, 60], [-80, 118], [14, 60]]); g.closePath(); fs(col, 0); g.save(); g.scale(sc, sc); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = tc; g.fillText(s_, 0, 4); g.restore(); g.restore(); }

// ================= horror objects: a Filipino house at 3 AM =================
const HR = { ox: 300, oy: 300, w: 1700, h: 2700, floor: 1380 };
function plasterWall(x0, y0, x1, y1, col, seed) { g.fillStyle = lg(0, y0, 0, y1, [col, mixHexB(col, '#000000', .35)]); g.fillRect(x0, y0, x1 - x0, y1 - y0); grain(x0, y0, x1 - x0, y1 - y0, 1400, 'rgba(0,0,0,A)', 1, seed); grain(x0, y0, x1 - x0, y1 - y0, 400, 'rgba(255,255,255,A)', 0, seed + 1);
  for (let i = 0; i < 14; i++) { const x = x0 + hash(i * 3.3 + seed) * (x1 - x0), y = y0 + hash(i * 5.7 + seed) * (y1 - y0) * .6, L_ = 80 + 400 * hash(i * 7 + seed); g.fillStyle = lg(0, y, 0, y + L_, [`rgba(60,50,30,${.12 + .14 * hash(i)})`, 'rgba(60,50,30,0)']); g.fillRect(x, y, 6 + 26 * hash(i * 2 + seed), L_); }
  for (let i = 0; i < 6; i++) { const x = x0 + hash(i * 9.1 + seed) * (x1 - x0), y = y0 + hash(i * 4.3 + seed) * (y1 - y0); g.strokeStyle = 'rgba(30,26,20,.4)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 7; k++) g.lineTo(x + (hash(i + k * 3) - .5) * 60, y + k * 24); g.stroke(); } }
function tileFloor(x0, y0, x1, y1, c1, c2, seed) { g.fillStyle = lg(0, y0, 0, y1, [c1, mixHexB(c1, '#000000', .45)]); g.fillRect(x0, y0, x1 - x0, y1 - y0); for (let r = 0; r < 12; r++) { const yy = y0 + Math.pow(r / 12, 1.6) * (y1 - y0), yy2 = y0 + Math.pow((r + 1) / 12, 1.6) * (y1 - y0); for (let c = -8; c < 20; c++) { const sp = 90 + r * 18, xa = 540 + (c - 6) * sp, xb = 540 + (c - 5) * sp; if ((r + c) % 2) { g.fillStyle = `rgba(${c2},.18)`; g.beginPath(); g.moveTo(540 + (c - 6) * 90, yy); g.lineTo(540 + (c - 5) * 90, yy); g.lineTo(xb, yy2); g.lineTo(xa, yy2); g.closePath(); g.fill(); } } line([[x0, yy], [x1, yy]], 2, 'rgba(0,0,0,.35)'); }
  for (let c = -12; c < 24; c++) line([[540 + (c - 6) * 90, y0], [540 + (c - 6) * 300, y1]], 2, 'rgba(0,0,0,.3)'); grain(x0, y0, x1 - x0, y1 - y0, 900, 'rgba(0,0,0,A)', 0, seed); }
function jalousie(x, y, w, h, open = .6) { rr(x - 14, y - 14, w + 28, h + 28, 4); fs('#3a2a1e', 4, INKC); g.save(); rr(x, y, w, h, 2); g.clip(); g.fillStyle = lg(0, y, 0, y + h, ['#0e1830', '#1c2c50', '#2a3c64']); g.fillRect(x, y, w, h); for (let i = 0; i < 40; i++) circ(x + hash(i * 3.1) * w, y + hash(i * 5.3) * h * .6, 1 + 1.5 * hash(i), 'rgba(220,230,255,.8)');
  ell(x + w * .7, y + h * .25, 46, 46); g.fillStyle = '#e8eef8'; g.fill(); ell(x + w * .7 + 12, y + h * .25 - 6, 46, 46); g.fillStyle = 'rgba(14,24,48,.9)'; g.fill();
  for (let k = 0; k < 9; k++) { const sy = y + 20 + k * (h - 30) / 9; g.save(); g.translate(x, sy); g.beginPath(); g.moveTo(0, 0); g.lineTo(w, 0); g.lineTo(w, 22 * open + 4); g.lineTo(0, 22 * open + 4); g.closePath(); g.fillStyle = 'rgba(170,190,220,.32)'; g.fill(); g.strokeStyle = 'rgba(10,14,24,.85)'; g.lineWidth = 2.5; g.stroke(); line([[0, 2], [w, 2]], 2, 'rgba(230,240,255,.4)'); g.restore(); } g.restore();
  for (const sd of [0, 1]) { rr(x + (sd ? w - 6 : -6), y, 12, h, 3); fs('#5a4a3a', 2, INKC); } line([[x - 30, y - 40], [x + w + 30, y - 40]], 8, '#2a2018');
  for (const sd of [-1, 1]) { const cx = sd < 0 ? x - 10 : x + w + 10; g.beginPath(); g.moveTo(cx, y - 40); for (let k = 0; k <= 10; k++) g.lineTo(cx + sd * (60 + Math.sin(k * 1.4) * 14), y - 40 + k * (h + 120) / 10); g.lineTo(cx, y + h + 80); g.closePath(); fs(lg(cx, 0, cx + sd * 70, 0, ['#5a2a34', '#7a3a44']), 3, INKC); for (let k = 0; k < 8; k++) circ(cx + sd * 34, y + k * 70, 9, 'rgba(230,200,120,.35)'); } }
function wClock(x, y, r, t) { circ(x, y, r + 10, '#3a2a1e'); circ(x, y, r, '#f0ead8'); circ(x, y, r + 10, INKC, 4); for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; line([[x + Math.cos(a) * r * .82, y + Math.sin(a) * r * .82], [x + Math.cos(a) * r * .94, y + Math.sin(a) * r * .94]], k % 3 ? 2 : 5, '#2a2018'); }
  const s = (t * 6) % 60; line([[x, y], [x, y - r * .7]], 6, '#1a1210'); line([[x, y], [x + r * .5, y]], 7, '#1a1210'); line([[x, y], [x + Math.sin(s / 60 * TAU) * r * .85, y - Math.cos(s / 60 * TAU) * r * .85]], 2, '#a02020'); circ(x, y, 6, '#1a1210'); ell(x - r * .3, y - r * .35, r * .4, r * .2); g.fillStyle = 'rgba(255,255,255,.18)'; g.fill(); }
function candle(x, y, t, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); rr(-12, -70, 24, 70, 4); fs(lg(-12, 0, 12, 0, ['#f4ecd8', '#d8ccb0']), 2, INKC); for (let k = 0; k < 3; k++) { ell(-6 + k * 6, -70 + k * 10, 4, 10); g.fillStyle = '#f8f0e0'; g.fill(); } const f = 1 + .15 * Math.sin(t * 13) + .1 * Math.sin(t * 29); g.beginPath(); g.moveTo(0, -112 * f + 30); g.quadraticCurveTo(12, -84, 0, -72); g.quadraticCurveTo(-12, -84, 0, -112 * f + 30); g.closePath(); g.fillStyle = rg(0, -84, 2, 28, ['#fffbe0', '#ffc040', 'rgba(255,120,20,.4)']); g.fill(); line([[0, -72], [0, -78]], 2, '#2a1a10'); g.restore(); L(x, y - 80 * s, 360 * s * (1 + .08 * Math.sin(t * 11)), '255,180,90', .95, .35); }
function stoNino(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(-40, 0); g.lineTo(-26, -150); g.quadraticCurveTo(0, -170, 26, -150); g.lineTo(40, 0); g.closePath(); fs(lg(-40, 0, 40, 0, ['#8a1a1a', '#c82a2a', '#7a1414']), 3, INKC); for (let k = 0; k < 6; k++) circ(-22 + k * 9, -40 - (k % 2) * 30, 3, '#f0c040');
  ell(0, -178, 18, 22); fs('#e0b890', 2, INKC); g.beginPath(); g.moveTo(-18, -196); g.lineTo(-14, -224); g.lineTo(-6, -206); g.lineTo(0, -230); g.lineTo(6, -206); g.lineTo(14, -224); g.lineTo(18, -196); g.closePath(); fs('#f0c040', 2, INKC); circ(30, -110, 12, '#d8c060'); circ(30, -110, 12, INKC, 2); line([[30, -122], [30, -134]], 3, '#d8c060'); g.restore(); }
function standFan(x, y, s, t, on = 1) { g.save(); g.translate(x, y); g.scale(s, s); ell(0, 0, 110, 26); fs('#2a2a2e', 4, INKC); rr(-10, -470, 20, 470, 6); fs(lg(-10, 0, 10, 0, ['#9a9aa0', '#5a5a60']), 3, INKC); g.translate(0, -540); g.rotate(Math.sin(t * .5) * .3 * 0);
  circ(0, 0, 150, 'rgba(30,30,36,.2)'); for (let k = 0; k < 3; k++) { g.save(); g.rotate(t * 30 * on + k * TAU / 3); g.beginPath(); g.ellipse(0, -70, 40, 74, 0, 0, TAU); g.fillStyle = on ? 'rgba(90,150,200,.35)' : 'rgba(90,150,200,.85)'; g.fill(); g.restore(); } circ(0, 0, 30, '#3a3a40'); circ(0, 0, 30, INKC, 3);
  g.strokeStyle = 'rgba(200,200,210,.85)'; g.lineWidth = 2.5; for (let k = 0; k < 24; k++) { const a = k / 24 * TAU; g.beginPath(); g.moveTo(Math.cos(a) * 34, Math.sin(a) * 34); g.lineTo(Math.cos(a) * 150, Math.sin(a) * 150); g.stroke(); } for (const rr_ of [80, 150]) { g.beginPath(); g.arc(0, 0, rr_, 0, TAU); g.stroke(); } circ(0, 0, 150, INKC, 4); g.restore(); }
function aparador(x, y, w, h) { rr(x, y, w, h, 4); fs(lg(x, 0, x + w, 0, ['#5a3a22', '#3a2414']), 5, INKC); for (let k = 0; k < 14; k++) line([[x + 10 + k * (w - 20) / 14, y + 10], [x + 14 + k * (w - 20) / 14, y + h - 10]], 1.5, 'rgba(0,0,0,.3)'); line([[x + w / 2, y + 10], [x + w / 2, y + h - 10]], 4, INKC);
  rr(x + w / 2 + 16, y + 40, w / 2 - 36, h * .6, 6); fs(lg(x + w / 2, y, x + w, y + h * .6, ['#2a3448', '#141a26', '#3a4458']), 4, INKC); line([[x + w / 2 + 30, y + 70], [x + w - 40, y + 200]], 6, 'rgba(255,255,255,.12)'); for (const kx of [x + w / 2 - 20, x + w / 2 + 20]) circ(kx, y + h * .55, 8, '#c8a060'); rr(x - 10, y - 30, w + 20, 34, 4); fs('#4a2e18', 4, INKC); }
function bedSide(x, y, w, t, o = {}) { rr(x - 20, y - 330, 40, 360, 6); fs('#4a2e18', 4, INKC); rr(x + w - 20, y - 220, 40, 250, 6); fs('#4a2e18', 4, INKC); rr(x, y - 140, w, 70, 6); fs('#5a3a22', 4, INKC);
  rr(x + 10, y - 190, w - 20, 60, 16); fs(lg(0, y - 190, 0, y - 130, ['#e8e0d0', '#b8b0a0']), 3, INKC); ell(x + 110, y - 205, 90, 34); fs(lg(0, y - 240, 0, y - 170, ['#f4f0e6', '#c8c0b0']), 3, INKC);
  g.beginPath(); g.moveTo(x + 210, y - 195); g.bezierCurveTo(x + 300, y - 240, x + w - 160, y - 230, x + w - 20, y - 195); g.lineTo(x + w - 20, y - 120); g.lineTo(x + 200, y - 120); g.closePath(); fs(lg(0, y - 240, 0, y - 120, ['#6a7aa8', '#3a4a78']), 3, INKC); for (let k = 0; k < 6; k++) circ(x + 260 + k * 70, y - 180 + (k % 2) * 16, 10, 'rgba(240,220,160,.4)');
  if (o.net !== 0) { const sw = Math.sin(t * .7) * 6; g.save(); g.globalAlpha = .55; g.fillStyle = 'rgba(210,220,230,.18)'; g.beginPath(); g.moveTo(x - 10, y - 560); g.lineTo(x + w + 10 + sw, y - 560); g.lineTo(x + w + 24 + sw * 1.4, y - 130); g.lineTo(x - 24, y - 130); g.closePath(); g.fill(); g.strokeStyle = 'rgba(220,230,240,.35)'; g.lineWidth = 1; for (let k = 0; k < 60; k++) { const u = k / 60; line([[lerp(x - 10, x + w + 10 + sw, u), y - 560], [lerp(x - 24, x + w + 24 + sw * 1.4, u), y - 130]], 1, 'rgba(220,230,240,.25)'); } for (let k = 0; k < 30; k++) { const yy = y - 560 + k * 14.5; line([[x - 10 - k * .5, yy], [x + w + 10 + sw + k * .5, yy]], 1, 'rgba(220,230,240,.18)'); } g.restore();
    for (const cx of [x - 10, x + w + 10]) line([[cx, y - 560], [cx + (cx < x ? -20 : 20), y - 760]], 2, 'rgba(200,200,200,.6)'); } }
function clothesChair(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); for (const lx of [-90, 90]) { rr(lx - 8, -260, 16, 260, 3); fs('#4a3020', 3, INKC); } rr(-110, -280, 220, 30, 6); fs('#5a3a24', 3, INKC); rr(-100, -560, 20, 300, 4); fs('#4a3020', 3, INKC); rr(80, -560, 20, 300, 4); fs('#4a3020', 3, INKC); rr(-110, -580, 220, 26, 6); fs('#5a3a24', 3, INKC);
  // a heap that, in the dark, reads as a body: a jacket on the hook above, a hood, a towel
  g.beginPath(); g.moveTo(-130, -280); g.quadraticCurveTo(-150, -520, -90, -640); g.quadraticCurveTo(-60, -760, 0, -770); g.quadraticCurveTo(60, -760, 90, -640); g.quadraticCurveTo(150, -520, 130, -280); g.closePath(); fs(lg(-130, 0, 130, 0, ['#2a2a34', '#3a3a48', '#1e1e28']), 4, INKC);
  for (let k = 0; k < 7; k++) curve([-110 + k * 34, -320], [-90 + k * 30, -500], [-60 + k * 20, -680], 2, 'rgba(0,0,0,.4)'); ell(0, -800, 70, 80); fs(lg(-70, 0, 70, 0, ['#2a2a34', '#3a3a48', '#1e1e28']), 4, INKC); g.beginPath(); g.ellipse(0, -790, 46, 54, 0, 0, TAU); g.fillStyle = '#08080c'; g.fill();
  rr(-160, -420, 60, 200, 20); fs('#5a6a8a', 3, INKC); rr(110, -460, 70, 240, 20); fs('#7a5a4a', 3, INKC); line([[-20, -880], [0, -900], [20, -880]], 5, '#8a8a8a'); g.restore(); }
// the faceless one: tall, thin, too-long arms, two pale points where eyes should be
function shade(x, y, h, t, o = {}) { const a = o.alpha === undefined ? 1 : o.alpha; if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); const sw = Math.sin(t * .8) * h * .004;
  const P = () => { g.beginPath(); g.moveTo(-h * .07, 0); g.bezierCurveTo(-h * .09, -h * .3, -h * .11, -h * .6, -h * .09, -h * .78); g.quadraticCurveTo(-h * .07, -h * .84, -h * .05, -h * .85); g.bezierCurveTo(-h * .07, -h * .95, -h * .04, -h * 1.0, sw, -h * 1.0); g.bezierCurveTo(h * .04, -h * 1.0, h * .07, -h * .95, h * .05, -h * .85); g.quadraticCurveTo(h * .07, -h * .84, h * .09, -h * .78); g.bezierCurveTo(h * .11, -h * .6, h * .09, -h * .3, h * .07, 0); g.closePath(); };
  g.filter = `blur(${Math.max(1, h * .006)}px)`; P(); g.fillStyle = 'rgba(4,4,8,.92)'; g.fill(); g.filter = 'none';
  for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * h * .08, -h * .76); g.bezierCurveTo(sd * h * .14, -h * .5, sd * h * .13, -h * .3, sd * h * .1 + sw, -h * .12); g.strokeStyle = 'rgba(4,4,8,.9)'; g.lineWidth = h * .028; g.lineCap = 'round'; g.stroke(); for (let k = 0; k < 4; k++) line([[sd * h * .1 + sw, -h * .12], [sd * h * (.095 + k * .01) + sw, -h * (.06 - k * .005)]], h * .006, 'rgba(4,4,8,.9)'); }
  g.save(); P(); g.clip(); hatchR(-h * .2, -h * 1.1, h * .2, 0, Math.max(3, h * .012), .9, 'rgba(60,70,100,.35)', 1); g.restore();
  if (o.eyes !== 0) for (const sd of [-1, 1]) { ell(sd * h * .016 + sw, -h * .925, h * .006, h * .004); g.fillStyle = `rgba(230,240,255,${.9 * (o.eyes === undefined ? 1 : o.eyes)})`; g.fill(); glow(sd * h * .016 + sw, -h * .925, h * .03, '200,220,255', .4 * (o.eyes === undefined ? 1 : o.eyes)); }
  g.restore(); }
// the askal: a thin street dog sitting on its haunches, head thrown back to howl
function askal(x, y, s, t, howl = 1) { g.save(); g.translate(x, y); g.scale(s, s); const C3 = ['#d8b07a', '#a87e4c', '#6a4a28'], hw = howl;
  const body = catmull([[-150, 0], [-175, -60], [-160, -150], [-110, -210], [-30, -250], [40, -300], [70, -360], [96, -380], [120, -350], [110, -280], [90, -200], [80, -110], [70, 0], [30, 0], [20, -110], [-20, -100], [-60, -20], [-90, 0]], true, 5);
  // far legs
  line([[40, -150], [52, -60], [48, 0]], 26, INKC); line([[40, -150], [52, -60], [48, 0]], 18, mixHexB(C3[1], '#000000', .3)); ell(54, -2, 22, 8); fs(C3[2], 2, INKC);
  // tail curled on the ground
  g.beginPath(); g.moveTo(-160, -20); g.quadraticCurveTo(-240, 0, -250, -50); g.strokeStyle = INKC; g.lineWidth = 22; g.lineCap = 'round'; g.stroke(); g.strokeStyle = C3[1]; g.lineWidth = 14; g.stroke();
  polyPath(body); g.fillStyle = lg(-150, -380, 100, 0, [C3[0], C3[1], C3[2]]); g.fill(); g.save(); polyPath(body); g.clip(); for (let k = 0; k < 6; k++) curve([-20 + k * 18, -230 + k * 8], [-6 + k * 18, -180], [-18 + k * 18, -130], 2.5, 'rgba(70,40,18,.5)'); hatchR(-180, -200, -60, 0, 6, .85, 'rgba(60,36,16,.3)', 1.2); g.restore(); polyPath(body); g.strokeStyle = INKC; g.lineWidth = 5; g.stroke();
  // near front leg, straight
  line([[86, -200], [96, -100], [92, 0]], 36, INKC); line([[86, -200], [96, -100], [92, 0]], 27, C3[0]); ell(100, -2, 24, 9); fs(C3[1], 2, INKC);
  // the head: long snout pointing up, ears laid back, mouth open on the howl
  g.save(); g.translate(104, -372); g.rotate(-1.05 * hw - .1); const Hd = catmull([[-34, 30], [-44, -10], [-30, -46], [10, -58], [60, -52], [130, -40], [150, -26], [140, -10], [60, 6], [20, 30]], true, 5);
  polyPath(Hd); g.fillStyle = lg(0, -60, 0, 30, [C3[0], C3[1]]); g.fill(); g.strokeStyle = INKC; g.lineWidth = 4; g.stroke();
  if (hw > .3) { g.beginPath(); g.moveTo(70, -2); g.lineTo(146, -16); g.lineTo(130, 20); g.lineTo(70, 18); g.closePath(); fs('#4a1414', 3, INKC); g.beginPath(); g.moveTo(80, 0); g.lineTo(84, 8); g.lineTo(88, 0); g.closePath(); fs('#f4f0e0', 1, INKC); }
  ell(146, -32, 10, 8); g.fillStyle = '#1a0e0a'; g.fill(); ell(30, -30, 9, 6); g.fillStyle = '#0a0604'; g.fill(); circ(28, -32, 2.5, '#fff'); curve([16, -40], [30, -46], [44, -38], 2, 'rgba(50,30,14,.7)');
  g.beginPath(); g.moveTo(-14, -40); g.quadraticCurveTo(-60, -60, -82, -30); g.quadraticCurveTo(-50, -26, -20, -18); g.closePath(); fs(C3[2], 3, INKC); g.restore();
  g.restore(); if (hw > .3) for (let k = 0; k < 3; k++) { const p = (t * .8 + k / 3) % 1; g.save(); g.translate(x + 210 * s, y - 520 * s); g.rotate(-1.15); g.beginPath(); g.arc(0, 0, 40 + p * 200, -.45, .45); g.strokeStyle = `rgba(220,230,255,${.45 * (1 - p)})`; g.lineWidth = 4; g.stroke(); g.restore(); } }
// the pale face in the corner, for #1: half out of the dark, long black hair hanging either side
function paleFace(x, y, r, k, t) { if (k <= 0) return; g.save(); g.globalAlpha = k; g.translate(x, y); g.fillStyle = rg(0, 0, r * .2, r * 1.8, ['rgba(170,185,205,.14)', 'rgba(0,0,0,0)']); g.fillRect(-r * 2, -r * 2, r * 4, r * 4);
  const F = catmull([[-.5, -.7], [-.56, -.1], [-.46, .5], [-.22, .86], [0, .92], [.22, .86], [.46, .5], [.56, -.1], [.5, -.7], [.2, -.9], [-.2, -.9]].map(([a, b]) => [a * r, b * r]), true, 6);
  polyPath(F); g.fillStyle = rg(-r * .15, -r * .2, r * .1, r * 1.1, ['#cfd4d8', '#8e949c', '#2a2e36']); g.fill(); g.save(); polyPath(F); g.clip(); g.fillStyle = lg(r * .05, 0, r * .6, 0, ['rgba(0,0,0,0)', 'rgba(0,0,6,.8)']); g.fillRect(0, -r, r, r * 2); hatchR(r * .1, -r, r * .6, r, 5, .85, 'rgba(0,0,10,.35)', 1); g.restore();
  for (const sd of [-1, 1]) { ell(sd * r * .2, -r * .1, r * .12, r * .1); g.fillStyle = '#040406'; g.fill(); ell(sd * r * .2, -r * .11, r * .028, r * .024); g.fillStyle = 'rgba(230,236,245,.85)'; g.fill(); curve([sd * r * .08, r * .02], [sd * r * .2, r * .08], [sd * r * .32, r * .02], 1.5, 'rgba(20,24,30,.6)'); }
  curve([-r * .04, r * .06], [-r * .07, r * .26], [-r * .02, r * .32], 1.5, 'rgba(30,34,40,.6)'); g.beginPath(); g.moveTo(-r * .14, r * .5); g.quadraticCurveTo(0, r * (.54 + .05 * Math.sin(t * 2)), r * .14, r * .5); g.quadraticCurveTo(0, r * .6, -r * .14, r * .5); g.closePath(); g.fillStyle = '#0a0a0e'; g.fill();
  polyPath(F); g.strokeStyle = 'rgba(10,10,16,.8)'; g.lineWidth = 2; g.stroke();
  for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * r * .1, -r * .95); g.bezierCurveTo(sd * r * .65, -r * 1.05, sd * r * .72, -r * .3, sd * r * .66, r * 1.6); g.lineTo(sd * r * .46, r * 1.6); g.bezierCurveTo(sd * r * .5, r * .2, sd * r * .5, -r * .5, sd * r * .02, -r * .8); g.closePath(); g.fillStyle = '#040406'; g.fill(); for (let i = 0; i < 6; i++) curve([sd * r * (.3 + i * .05), -r * .7], [sd * r * (.55 + i * .03), r * .3], [sd * r * (.5 + i * .03), r * 1.5], 1.2, 'rgba(60,64,80,.4)'); }
  g.restore(); }
const BEDTEX = paint(mk(HR.w, HR.h), (w, h) => { g.translate(HR.ox, HR.oy); const F = HR.floor;
  plasterWall(-300, -300, 1400, F, '#7a8a78', 11); rr(-300, F - 30, 1700, 30, 0); fs('#3a2a1e', 3, INKC); tileFloor(-300, F, 1400, 2400, '#7a6a58', '200,190,170', 13);
  jalousie(600, 300, 340, 420); rr(300, 610, 300, 22, 3); fs('#5a3a22', 3, INKC); stoNino(400, 610, .9); for (let k = 0; k < 9; k++) circ(470 + Math.cos(k * .7) * 30, 560 + Math.sin(k * .7) * 30, 4, '#3a2a1a');
  rr(-200, 460, 220, 300, 4); fs('#f0e8d8', 3, INKC); g.fillStyle = '#c82a30'; g.fillRect(-200, 460, 220, 60); for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) g.fillRect(-190 + c * 30, 540 + r * 40, 22, 30); g.fillStyle = 'rgba(240,232,216,.9)'; for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) g.fillRect(-188 + c * 30, 542 + r * 40, 18, 26);
  aparador(1000, 560, 320, 820);
});
function bedroom(t, o = {}) { g.drawImage(BEDTEX, -HR.ox, -HR.oy); wClock(430, 300, 78, t); bedSide(80, 1500, 720, t); standFan(920, 1560, .8, t, o.fanOn === undefined ? 1 : o.fanOn); if (!o.noChair) clothesChair(130, 1440, .95, t); candle(520, 608, t, .9);
  g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgba(120,150,210,.16)'; g.beginPath(); g.moveTo(600, 300); g.lineTo(940, 300); g.lineTo(1100, 2000); g.lineTo(380, 2000); g.closePath(); g.fill(); g.restore(); L(770, 900, 900, '150,180,240', .55, .1); }
// the sala and the kitchen: a sofa, a ref, a sink with a dripping tap
const SALATEX = paint(mk(HR.w, HR.h), (w, h) => { g.translate(HR.ox, HR.oy); const F = HR.floor; plasterWall(-300, -300, 1400, F, '#8a7a6a', 21); rr(-300, F - 30, 1700, 30, 0); fs('#3a2a1e', 3, INKC); tileFloor(-300, F, 1400, 2400, '#6a6050', '210,200,180', 23);
  rr(-120, 420, 420, 240, 6); fs('#3a2a18', 8, INKC); rr(-100, 440, 380, 200, 3); fs(lg(0, 440, 0, 640, ['#6a4a2a', '#3a2614']), 3, INKC); for (let k = 0; k < 13; k++) { circ(-70 + k * 27, 560 - Math.abs(k - 6) * 3, 11, '#c89a6a'); ell(-70 + k * 27, 590, 12, 30); g.fillStyle = '#5a3a2a'; g.fill(); } rr(-100, 600, 380, 14, 2); fs('#8a6a4a', 2, INKC);
  // the ref
  rr(820, 560, 320, 820, 16); fs(lg(820, 0, 1140, 0, ['#e8e8e4', '#c8c8c4', '#9a9a96']), 5, INKC); line([[820, 820], [1140, 820]], 4, INKC); for (const hy of [640, 900]) { rr(1100, hy, 16, 120, 6); fs('#8a8a8a', 2, INKC); } for (let k = 0; k < 7; k++) { rr(860 + (k % 3) * 70, 860 + Math.floor(k / 3) * 90, 50, 40, 6); fs(['#e04040', '#f0c020', '#3a8ad0', '#40a050'][k % 4], 2, INKC); }
  // the sink and the tap
  rr(380, 1000, 380, 380, 4); fs(lg(0, 1000, 0, 1380, ['#a8a090', '#7a7264']), 4, INKC); rr(360, 980, 420, 40, 4); fs('#c8c0b0', 4, INKC); line([[560, 980], [560, 900], [620, 900], [620, 930]], 14, INKC); line([[560, 980], [560, 900], [620, 900], [620, 930]], 9, '#b8b8c0');
  // sofa
  rr(-260, 1180, 560, 200, 20); fs(lg(0, 1180, 0, 1380, ['#7a4a3a', '#4a2a20']), 5, INKC); rr(-260, 1060, 560, 150, 20); fs('#8a5a46', 5, INKC); for (const ax of [-280, 280]) { rr(ax, 1100, 40, 280, 14); fs('#6a3a2c', 4, INKC); } rr(-160, 1080, 140, 90, 14); fs('#f4f0e8', 3, INKC);
});
function sala(t, o = {}) { g.drawImage(SALATEX, -HR.ox, -HR.oy); const d = (t * .9) % 1; ell(620, 935 + d * 70, 5, 8); g.fillStyle = `rgba(200,220,240,${1 - d})`; g.fill(); standFan(1000, 1500, .7, t, 1); if (o.refOpen) { g.save(); g.globalCompositeOperation = 'screen'; glow(980, 900, 400, '220,240,255', .5); g.restore(); }
  L(980, 700, 500, '200,220,255', .35, .05); }
// the front door from inside, the clock at 3:00
const DOORTEX = paint(mk(HR.w, HR.h), (w, h) => { g.translate(HR.ox, HR.oy); const F = HR.floor; plasterWall(-300, -300, 1400, F, '#8a8470', 31); rr(-300, F - 30, 1700, 30, 0); fs('#3a2a1e', 3, INKC); tileFloor(-300, F, 1400, 2400, '#6a6050', '210,200,180', 33);
  rr(250, 330, 600, 1060, 6); fs('#2a1a10', 6, INKC); rr(1000, 760, 70, 110, 8); fs('#e8e0d0', 3, INKC); rr(1022, 790, 26, 44, 4); fs('#c8c0b0', 2, INKC);
  for (let k = 0; k < 5; k++) { rr(-200, 1290 - k * 0, 0, 0, 0); } rr(-240, 1240, 360, 18, 3); fs('#6a4a2a', 3, INKC); rr(-240, 1320, 360, 18, 3); fs('#6a4a2a', 3, INKC); for (let k = 0; k < 4; k++) { ell(-190 + k * 90, 1232, 36, 10); fs(['#2a5a9a', '#c84040', '#3a3a3a', '#2a7a3a'][k], 2, INKC); }
});
function frontDoor(t, open = 0, o = {}) { g.drawImage(DOORTEX, -HR.ox, -HR.oy); wClock(150, 400, 70, t);
  if (open > 0) { g.fillStyle = '#020204'; g.fillRect(270, 350, 560, 1030); for (let i = 0; i < 20; i++) circ(300 + hash(i * 3.3) * 500, 400 + hash(i * 5.1) * 300, 1.2, 'rgba(200,210,240,.5)'); }
  const sh = o.knock || 0; g.save(); g.translate(270 + (Math.sin(t * 80) * 4 * sh), 350); g.scale(Math.max(.05, 1 - open * .92), 1);
  rr(0, 0, 560, 1030, 4); fs(lg(0, 0, 560, 0, ['#7a5434', '#5a3a22', '#4a2e18']), 5, INKC); for (const [px, py, pw, ph] of [[60, 60, 190, 400], [310, 60, 190, 400], [60, 540, 190, 420], [310, 540, 190, 420]]) { rr(px, py, pw, ph, 6); fs(lg(px, py, px + pw, py + ph, ['#6a4a2c', '#4a3018']), 3, INKC); line([[px + 10, py + 10], [px + pw - 10, py + 10]], 2, 'rgba(255,220,180,.18)'); }
  circ(480, 560, 22, '#c8a060'); circ(480, 560, 22, INKC, 3); rr(470, 600, 20, 40, 4); fs('#8a6a3a', 2, INKC); g.restore();
  if (sh) for (let i = 0; i < 12; i++) { const p = (t * 2 + hash(i)) % 1; circ(300 + hash(i * 3) * 500, 360 + p * 300, 2, `rgba(220,210,190,${.6 * (1 - p) * sh})`); } }
// "ikaw" in bed seen from above, eyes open, frozen
function bedTop(x, y, t, o = {}) { g.save(); g.translate(x, y); rr(-330, -620, 660, 1240, 18); fs('#4a2e18', 6, INKC); rr(-300, -590, 600, 1180, 14); fs(lg(-300, 0, 300, 0, ['#e8e0d0', '#c8c0b0']), 4, INKC); rr(-200, -560, 400, 180, 40); fs(lg(0, -560, 0, -380, ['#f8f4ea', '#d0c8b8']), 4, INKC);
  g.save(); g.rotate(0); ikaw(0, 430, 940, IPOSE.stand, { expr: o.expr || 'worried', shirt: o.shirt }); g.restore();
  g.beginPath(); g.moveTo(-310, 20); g.bezierCurveTo(-200, -20, 200, 0, 310, 30); g.lineTo(310, 600); g.lineTo(-310, 600); g.closePath(); fs(lg(0, 0, 0, 600, ['#6a7aa8', '#3a4a78']), 5, INKC); for (let k = 0; k < 8; k++) curve([-280 + k * 80, 60], [-260 + k * 80, 300], [-280 + k * 80, 580], 2, 'rgba(0,0,0,.25)'); g.restore(); }
// ================= bangungot documentary: bright, clean props in the DARK PSYCHE ink style =================
const SUN = '255,226,170', COOL = '170,200,255';

// ---- the bedroom floor seen from above: narra planks, a rug, slippers, morning sun through the jalousie ----
const FLOORTEX = paint(mk(1600, 2400), (w, h) => {
  for (let i = 0; i < 16; i++) { const x = i * 100, c = ['#b07a48', '#a4703f', '#b8844f', '#9c6a3c'][i % 4]; g.fillStyle = lg(x, 0, x + 100, 0, [c, mixHexB(c, '#000000', .12)]); g.fillRect(x, 0, 100, h);
    for (let k = 0; k < 14; k++) { const gx = x + 8 + hash(i * 9 + k) * 84; g.beginPath(); g.moveTo(gx, 0); for (let y = 0; y <= h; y += 60) g.lineTo(gx + Math.sin(y * .004 + k + i) * 5, y); g.strokeStyle = `rgba(70,40,18,${.12 + .12 * hash(k * 3 + i)})`; g.lineWidth = 1.4; g.stroke(); }
    for (let k = 0; k < 4; k++) { const yy = hash(i * 7.7 + k) * h; line([[x, yy], [x + 100, yy]], 3, 'rgba(50,28,12,.55)'); ell(x + 30 + hash(k + i) * 40, yy + 200, 10, 26); g.strokeStyle = 'rgba(80,46,20,.35)'; g.lineWidth = 2; g.stroke(); }
    line([[x, 0], [x, h]], 3, 'rgba(40,22,10,.7)'); }
  grain(0, 0, w, h, 2600, 'rgba(0,0,0,A)', 1, 3); grain(0, 0, w, h, 900, 'rgba(255,240,210,A)', 1, 5);
});
function floorTop(t) { g.drawImage(FLOORTEX, -260, -240); }
function rugTop(x, y, w, h) { cshadow(x, y + 8, w * .55, h * .5, .3); rr(x - w / 2, y - h / 2, w, h, 14); fs(lg(x - w / 2, 0, x + w / 2, 0, ['#9a3a32', '#b24a3e', '#9a3a32']), 4, INKC);
  rr(x - w / 2 + 26, y - h / 2 + 26, w - 52, h - 52, 8); g.strokeStyle = '#e8c88a'; g.lineWidth = 6; g.stroke(); rr(x - w / 2 + 44, y - h / 2 + 44, w - 88, h - 88, 6); g.strokeStyle = 'rgba(30,20,40,.5)'; g.lineWidth = 3; g.stroke();
  for (let k = 0; k < 5; k++) { g.save(); g.translate(x, y - h * .3 + k * h * .15); g.rotate(Math.PI / 4); rr(-22, -22, 44, 44, 4); fs('#e8c88a', 2, 'rgba(30,20,10,.6)'); g.restore(); }
  for (let k = 0; k < 30; k++) { const fx = x - w / 2 + 10 + k * (w - 20) / 29; for (const sd of [-1, 1]) line([[fx, y + sd * h / 2], [fx, y + sd * (h / 2 + 18)]], 3, '#e0c088'); } }
function slipperTop(x, y, rot, col = '#2a6ab0') { g.save(); g.translate(x, y); g.rotate(rot); cshadow(4, 6, 40, 70, .35); ell(0, 0, 36, 74); fs(lg(-36, 0, 36, 0, [col, mixHexB(col, '#000000', .3)]), 4, INKC); ell(0, 6, 24, 58); fs('rgba(255,255,255,.18)'); line([[-30, -18], [0, -42], [30, -18]], 12, '#e8e0d0'); line([[-30, -18], [0, -42], [30, -18]], 3, INKC); g.restore(); }
// nightstand from above, with a glass of water, a rosary and the phone
function standTop(x, y, t, o = {}) { cshadow(x + 12, y + 16, 190, 160, .45); rr(x - 170, y - 150, 340, 300, 12); fs(lg(x - 170, y - 150, x + 170, y + 150, ['#7a4a26', '#5a3418']), 5, INKC);
  for (let k = 0; k < 6; k++) curve([x - 160, y - 120 + k * 50], [x, y - 110 + k * 50 + 12], [x + 160, y - 120 + k * 50], 1.5, 'rgba(30,14,4,.35)'); rr(x - 150, y - 130, 300, 260, 8); g.strokeStyle = 'rgba(255,220,170,.25)'; g.lineWidth = 3; g.stroke();
  // glass of water
  circ(x + 90, y - 70, 46, 'rgba(210,235,245,.55)'); circ(x + 90, y - 70, 46, INKC, 4); circ(x + 90, y - 70, 34, 'rgba(160,210,230,.6)'); curve([x + 62, y - 92], [x + 70, y - 104], [x + 90, y - 108], 4, 'rgba(255,255,255,.8)');
  // rosary
  g.save(); for (let k = 0; k < 28; k++) { const a = k / 28 * TAU, bx = x - 70 + Math.cos(a) * 54, by = y + 70 + Math.sin(a) * 38; circ(bx, by, 7, '#5a2a1a'); circ(bx - 2, by - 2, 2.5, 'rgba(255,220,180,.6)'); }
  line([[x - 70, y + 108], [x - 70, y + 140]], 5, '#c8a050'); line([[x - 84, y + 122], [x - 56, y + 122]], 5, '#c8a050'); g.restore();
  phoneTop(x + 40, y + 40, 1, t, o.ring || 0, o.time || '6:00'); }
function phoneTop(x, y, s, t, ring, time = '6:00') { const jx = ring ? Math.sin(t * 70) * 4 * ring : 0, jy = ring ? Math.cos(t * 63) * 3 * ring : 0;
  g.save(); g.translate(x + jx, y + jy); g.scale(s, s); g.rotate(-.12); cshadow(6, 10, 80, 120, .5); rr(-62, -118, 124, 236, 18); fs('#16161c', 5, INKC); rr(-54, -106, 108, 212, 12);
  g.fillStyle = ring ? lg(0, -106, 0, 106, ['#ffd27a', '#ff8a4a']) : '#1e2230'; g.fill(); circ(0, -98, 4, '#000');
  if (ring) { text(time, 0, -30, 50, '#2a1608', 'Anton'); text('ALARM', 0, 18, 20, '#2a1608', 'Anton'); rr(-36, 64, 72, 20, 10); fs('rgba(255,255,255,.75)'); circ(-26, 74, 9, '#fff'); }
  g.restore();
  if (ring) { g.save(); g.globalAlpha = .55 + .4 * Math.sin(t * 20); for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(x, y, 120 + k * 22, sd > 0 ? -.5 : Math.PI - .5, sd > 0 ? .5 : Math.PI + .5); g.strokeStyle = 'rgba(255,240,200,.9)'; g.lineWidth = 6 - k * 1.5; g.lineCap = 'round'; g.stroke(); } g.restore(); L(x, y, 260, '255,190,110', .9, .25); } }
// slanted sun bars from the jalousie, warm and soft
function sunBars(x, y, t, n = 6, a = 1) { g.save(); g.globalCompositeOperation = 'screen'; g.filter = 'blur(10px)'; for (let k = 0; k < n; k++) { const yy = y + k * 70, f = .85 + .15 * Math.sin(t * .8 + k);
    g.beginPath(); g.moveTo(x, yy); g.lineTo(x + 900, yy + 520); g.lineTo(x + 900, yy + 556); g.lineTo(x, yy + 36); g.closePath(); g.fillStyle = `rgba(${SUN},${.32 * a * f})`; g.fill(); } g.restore(); }
// a mother's arm reaching in from the left edge; the hand rests on (or shakes) a shoulder
function momArm(x, y, t, shake, o = {}) { const sx = shake ? Math.sin(t * 24) * 14 * shake : 0; g.save(); g.translate(x + sx, y);
  g.rotate(o.rot === undefined ? -Math.PI / 2 - .12 : o.rot); handDown(0, 0, o.u || 92, { curl: .25, sleeve: false });
  // her sleeve: a faded floral duster
  g.save(); const U = o.u || 92; g.translate(0, -U * 3.4); const SP = new Path2D(); SP.moveTo(-U * .42, 0); SP.lineTo(U * .42, 0); SP.lineTo(U * .3, U * 3.25); SP.lineTo(-U * .3, U * 3.25); SP.closePath(); g.save(); g.fillStyle = lg(-U * .4, 0, U * .4, 0, ['#5a6a8a', '#7a8aa8', '#4a5672']); g.fill(SP); g.clip(SP); for (let k = 0; k < 14; k++) { const fx = (hash(k * 3) - .5) * U * .7, fy = hash(k * 5) * U * 3.2; circ(fx, fy, U * .05, 'rgba(240,230,210,.55)'); } hatchR(0, 0, U * .5, U * 3.3, 6, .9, 'rgba(10,10,30,.3)', 1.2); g.restore(); g.strokeStyle = INKC; g.lineWidth = 4; g.stroke(SP); rr(-U * .33, U * 3.05, U * .66, U * .22, 6); fs('#e8e0cc', 3, INKC); g.restore();
  g.restore(); }

// ---- the Philippines, from rough coastlines (lon, lat) ----
const PH = {
  luzon: [[120.6, 18.5], [121.1, 18.6], [122.2, 18.5], [122.3, 17.6], [122.5, 17.1], [122.2, 16.3], [121.6, 15.9], [121.5, 15.2], [121.7, 14.6], [122.0, 14.2], [122.6, 14.3], [123.1, 13.8], [123.8, 13.8], [124.1, 13.0], [123.9, 12.6], [123.3, 13.0], [122.6, 13.2], [122.0, 13.6], [121.5, 13.8], [120.9, 13.7], [120.6, 14.3], [120.9, 14.6], [120.6, 14.8], [120.2, 14.8], [120.0, 15.3], [119.8, 16.2], [120.3, 16.1], [120.4, 16.6], [120.4, 17.5]],
  mindoro: [[120.4, 13.5], [121.2, 13.4], [121.5, 12.6], [121.2, 12.2], [120.8, 12.5], [120.4, 13.0]],
  palawan: [[119.3, 11.4], [119.6, 11.0], [119.5, 10.2], [118.8, 9.4], [117.8, 8.6], [117.2, 8.3], [117.6, 8.9], [118.4, 9.7], [119.0, 10.5]],
  panay: [[121.9, 11.9], [122.6, 11.6], [123.1, 11.2], [122.6, 10.6], [122.0, 10.5], [121.9, 11.0]],
  negros: [[122.9, 10.9], [123.5, 10.8], [123.3, 9.6], [123.1, 9.1], [122.6, 9.6], [122.4, 10.4]],
  cebu: [[123.9, 11.2], [124.1, 10.6], [123.7, 9.8], [123.3, 9.5], [123.5, 10.3]],
  bohol: [[123.8, 10.0], [124.3, 10.1], [124.6, 9.7], [124.1, 9.6], [123.8, 9.7]],
  leyte: [[124.3, 11.5], [125.0, 11.2], [125.3, 10.3], [124.9, 10.0], [124.7, 10.3], [124.4, 10.9]],
  samar: [[124.3, 12.5], [125.3, 12.5], [125.7, 11.3], [125.0, 11.0], [124.6, 11.4], [124.3, 12.0]],
  masbate: [[123.2, 12.4], [123.8, 12.3], [124.0, 12.0], [123.4, 11.9]],
  mindanao: [[122.0, 7.0], [122.3, 8.0], [123.0, 8.6], [123.8, 8.5], [124.2, 8.2], [124.8, 8.9], [125.5, 9.8], [126.0, 9.3], [126.6, 7.6], [126.3, 6.6], [125.6, 6.0], [125.3, 6.0], [124.9, 5.6], [124.2, 6.2], [124.0, 6.9], [123.6, 7.6], [123.0, 7.5], [122.5, 7.4]],
};
const PHDOTS = [[121.0, 14.6], [120.6, 16.4], [123.9, 10.3], [125.6, 7.1], [122.6, 10.7], [124.6, 8.5], [121.2, 13.9], [120.9, 15.5], [125.0, 11.2], [123.2, 13.6], [122.9, 9.3], [124.2, 7.2], [121.7, 17.6], [118.7, 9.7], [123.0, 7.8], [121.4, 14.2], [124.0, 12.4], [126.0, 8.3]];
function phXY(p, cx, cy, S) { return [cx + (p[0] - 121.8) * S, cy - (p[1] - 12) * S]; }
function seaBG(x0, y0, w, h, t) { g.fillStyle = lg(0, y0, 0, y0 + h, ['#2e6a7e', '#24576a', '#1c4656']); g.fillRect(x0, y0, w, h); g.save(); g.globalAlpha = .25; for (let k = 0; k < 90; k++) { const x = x0 + hash(k * 3.3) * w, y = y0 + hash(k * 7.1) * h, d = Math.sin(t * .8 + k) * 6; curve([x - 22 + d, y], [x + d, y - 8], [x + 22 + d, y], 2.5, '#bfe6ee'); } g.restore();
  g.save(); g.strokeStyle = 'rgba(220,240,240,.12)'; g.lineWidth = 2; for (let x = x0; x < x0 + w; x += 120) { g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y0 + h); g.stroke(); } for (let y = y0; y < y0 + h; y += 120) { g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + w, y); g.stroke(); } g.restore(); }
function landFill(Q, S) { polyPath(Q); g.save(); g.shadowColor = 'rgba(0,20,30,.6)'; g.shadowBlur = 18; g.shadowOffsetY = 8; g.fillStyle = '#d8c89a'; g.fill(); g.restore(); polyPath(Q); g.fillStyle = lg(0, -600, 0, 600, ['#c8d0a0', '#b8c48a', '#a8b478']); g.fill();
  g.save(); polyPath(Q); g.clip(); hatch(-1400, -1400, 1400, 1400, 9, .8, 'rgba(60,70,30,.16)', 1.4); g.restore(); polyPath(Q); g.strokeStyle = '#eef4e4'; g.lineWidth = 8; g.stroke(); polyPath(Q); g.strokeStyle = INKC; g.lineWidth = 3.5; g.stroke(); }
function phMap(cx, cy, S, t, o = {}) { for (const k in PH) landFill(catmull(PH[k].map(p => phXY(p, cx, cy, S)), true, 6), S);
  if (o.dots) PHDOTS.forEach((p, i) => { const k = seg(t, o.dots + i * .18, o.dots + i * .18 + .25); if (k <= 0) return; const [x, y] = phXY(p, cx, cy, S), pu = (t - o.dots - i * .18) % 1.4;
    g.save(); g.globalAlpha = Math.max(0, 1 - pu / 1.4) * .8; circ(x, y, 14 + pu * 40, 'rgba(255,70,70,.9)', 4); g.restore(); circ(x, y, 13 * back(k, 2), '#ff4a4a'); circ(x, y, 13 * back(k, 2), INKC, 3); circ(x - 4, y - 4, 4, 'rgba(255,255,255,.8)'); }); }

// ---- DNA helix ----
function dna(x, y, h, t, a = 1, col = '255,90,90') { g.save(); g.globalAlpha *= a; const n = 26; for (let i = 0; i < n; i++) { const u = i / (n - 1), yy = y - h / 2 + u * h, ph = u * 7 + t * 2.2, x1 = x + Math.sin(ph) * 90, x2 = x - Math.sin(ph) * 90, front = Math.cos(ph);
    line([[x1, yy], [x2, yy]], 6, `rgba(${col},${.35 + .25 * Math.abs(front)})`); circ(x1, yy, 13 + 4 * front, front > 0 ? `rgb(${col})` : '#7a2a3a'); circ(x2, yy, 13 - 4 * front, front < 0 ? `rgb(${col})` : '#7a2a3a'); } g.restore(); glow(x, y, h * .6, col, .2 * a); }

// ---- ECG strip on pink graph paper; type 1 Brugada: coved ST rise in V1-V2 ----
function ecgPaper(x, y, w, h) { cshadow(x + w / 2, y + h + 10, w * .52, 30, .4); rr(x, y, w, h, 6); fs('#fbeee8', 4, INKC); g.save(); rr(x, y, w, h, 6); g.clip(); for (let gx = 0; gx <= w; gx += 16) line([[x + gx, y], [x + gx, y + h]], gx % 80 ? 1 : 2.4, gx % 80 ? 'rgba(230,120,120,.35)' : 'rgba(220,90,90,.6)'); for (let gy = 0; gy <= h; gy += 16) line([[x, y + gy], [x + w, y + gy]], gy % 80 ? 1 : 2.4, gy % 80 ? 'rgba(230,120,120,.35)' : 'rgba(220,90,90,.6)'); g.restore(); }
// one beat, u in [0,1) -> offset in "mm"; type: 'n' normal, 'b' brugada
function beat(u, type) { const gs = (c, w, a) => a * Math.exp(-((u - c) * (u - c)) / (2 * w * w)); let v = gs(.12, .025, .15) - gs(.26, .008, .12) + gs(.28, .01, 1.2) - gs(.30, .01, .35);
  if (type === 'b') v += (u > .3 && u < .62 ? .55 * Math.pow(Math.sin((u - .3) / .32 * Math.PI * .5 + Math.PI * .5), 1) * (1 - Math.pow((u - .3) / .32, 2)) + .1 : 0) - gs(.6, .04, .25); else v += gs(.5, .05, .3);
  return v; }
function ecgTrace(x, y, w, amp, t, o = {}) { const per = o.per || 260, type = o.type || 'n', rev = o.rev === undefined ? 1 : o.rev, n = Math.floor(w * clamp(rev)); g.beginPath();
  for (let i = 0; i <= n; i++) { const xx = x + i, ph = ((i + (o.scroll || 0)) % per) / per; let v = beat(ph, type); if (o.vf) { const k = clamp((i - w * o.vfFrom) / 60); v = lerp(v, Math.sin(i * .09 + t * 9) * .5 + Math.sin(i * .23 + t * 5) * .35, k); } if (o.flat && i > w * o.flat) v = 0;
    const yy = y - v * amp; i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.strokeStyle = o.col || '#1a1a2a'; g.lineWidth = o.lw || 4; g.lineJoin = 'round'; g.stroke(); return n; }
function monitor(x, y, w, h, t, o = {}) { cshadow(x + w / 2, y + h + 14, w * .5, 30, .5); rr(x - 20, y - 20, w + 40, h + 40, 26); fs(lg(0, y - 20, 0, y + h + 20, ['#d8dce0', '#9aa2aa']), 5, INKC); rr(x, y, w, h, 14); fs('#06120e', 4, INKC);
  g.save(); rr(x, y, w, h, 14); g.clip(); for (let gx = 0; gx < w; gx += 40) line([[x + gx, y], [x + gx, y + h]], 1, 'rgba(60,200,140,.12)'); for (let gy = 0; gy < h; gy += 40) line([[x, y + gy], [x + w, y + gy]], 1, 'rgba(60,200,140,.12)');
  const sweep = (t * 260) % (w + 80); g.save(); g.shadowColor = o.col || '#39ff9a'; g.shadowBlur = 14; ecgTrace(x + 10, y + h * .58, w - 20, h * .32, t, { ...o, scroll: Math.floor(t * 260), col: o.col || '#39ff9a', lw: 5 }); g.restore();
  g.fillStyle = 'rgba(6,18,14,.9)'; g.fillRect(x + sweep, y, 60, h); g.restore();
  if (o.bpm !== undefined) text(String(o.bpm), x + w - 70, y + 50, 56, o.col || '#39ff9a', 'Anton'); L(x + w / 2, y + h / 2, w * .8, '80,255,160', .7, .12); }

// ---- the heart, anatomical but clean: chambers, aorta, vessels, and the electrical path ----
function heart(x, y, s, t, o = {}) { const beatK = o.vf ? .015 * Math.sin(t * 40) + .01 * Math.sin(t * 57) : .05 * Math.pow(Math.max(0, Math.sin(t * 7.3)), 6); g.save(); g.translate(x, y); g.scale(s * (1 + beatK), s * (1 - beatK * .6)); g.rotate(-.18);
  // aorta + pulmonary trunk
  g.beginPath(); g.moveTo(-40, -150); g.bezierCurveTo(-60, -300, 120, -330, 140, -210); g.lineTo(100, -190); g.bezierCurveTo(90, -270, -10, -260, 10, -150); g.closePath(); fs(lg(-60, -320, 140, -150, ['#e86a5a', '#b83a34']), 6, INKC);
  for (const [bx, bh] of [[-10, 90], [30, 100], [70, 80]]) { rr(bx, -300 - bh * .4, 30, bh, 14); fs('#d0544a', 5, INKC); }
  g.beginPath(); g.moveTo(40, -140); g.bezierCurveTo(60, -240, -110, -260, -130, -190); g.lineTo(-96, -170); g.bezierCurveTo(-80, -210, 10, -200, 0, -130); g.closePath(); fs(lg(-130, -250, 40, -130, ['#6a8ad8', '#3a5aa8']), 6, INKC);
  // body of the heart
  const B = catmull([[-150, -120], [-60, -170], [60, -160], [160, -110], [200, 10], [170, 140], [80, 260], [0, 330], [-60, 250], [-170, 120], [-210, 0]], true, 8);
  polyPath(B); g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 30; g.shadowOffsetY = 14; g.fillStyle = rg(-60, -60, 20, 360, ['#f0806a', '#d04a40', '#8a2228']); g.fill(); g.restore();
  g.save(); polyPath(B); g.clip(); g.fillStyle = 'rgba(255,240,220,.2)'; ell(-70, -70, 90, 60, -.4); g.fill(); hatchR(40, -160, 220, 340, 9, .9, 'rgba(70,10,10,.22)', 2);
  // coronary vessels and fat
  curve([-20, -150], [-40, 60], [10, 320], 7, '#e8c070'); curve([-20, -150], [-40, 60], [10, 320], 2, 'rgba(90,40,10,.6)'); curve([-30, -60], [-120, 20], [-150, 110], 4, '#7a2a6a'); curve([0, 0], [100, 60], [140, 170], 4, '#7a2a6a'); curve([-10, 120], [60, 180], [70, 250], 3, '#7a2a6a'); g.restore();
  polyPath(B); g.strokeStyle = INKC; g.lineWidth = 6; g.stroke();
  // conduction: SA node -> AV node -> bundle branches; pulses travel along
  const P = [[-110, -110], [-60, -40], [-20, 30], [-10, 160], [10, 300]], P2 = [[-20, 30], [80, 110], [150, 120]];
  if (o.wires !== false) { for (const Q of [P, P2]) { line(Q, 10, 'rgba(255,240,120,.35)'); line(Q, 4, 'rgba(255,250,200,.9)'); } circ(-110, -110, 14, '#fff8a0'); circ(-110, -110, 14, INKC, 3); circ(-20, 30, 12, '#fff8a0'); circ(-20, 30, 12, INKC, 3); }
  if (o.vf) { g.save(); g.globalCompositeOperation = 'screen'; for (let k = 0; k < 16; k++) { const a = hash(k * 3 + Math.floor(t * 14)) * TAU, r0 = 40 + hash(k * 5 + Math.floor(t * 14)) * 160, cx = Math.cos(a) * r0 * .8, cy = Math.sin(a) * r0 + 60; const pts = [[cx, cy]]; for (let j = 0; j < 4; j++) pts.push([cx + (hash(k * 9 + j + Math.floor(t * 14)) - .5) * 90, cy + (hash(k * 11 + j + Math.floor(t * 14)) - .5) * 90]); line(pts, 5, 'rgba(255,240,120,.95)'); } g.restore(); }
  else if (o.pulse !== false) { const u = (t * 1.16) % 1; for (const [Q, d] of [[P, 0], [P2, .35]]) { const v = clamp((u - d) / .5); if (v <= 0 || v >= 1) continue; const f = v * (Q.length - 1), i = Math.floor(f), w = f - i, px = lerp(Q[i][0], Q[Math.min(i + 1, Q.length - 1)][0], w), py = lerp(Q[i][1], Q[Math.min(i + 1, Q.length - 1)][1], w); glow(px, py, 70, '255,250,170', .9); circ(px, py, 10, '#fffbe0'); } }
  g.restore(); L(x, y, 520 * s, '255,140,120', .9, .12); }

// ---- documentary paper props ----
function folder(x, y, w, h, rot, label, col = '#d8b878') { g.save(); g.translate(x, y); g.rotate(rot); cshadow(10, h / 2 + 10, w * .55, 24, .45); rr(-w / 2, -h / 2 - 30, w * .38, 50, 10); fs(col, 4, INKC); rr(-w / 2, -h / 2, w, h, 8); fs(lg(0, -h / 2, 0, h / 2, [col, mixHexB(col, '#000000', .18)]), 4, INKC);
  rr(-w / 2 + 18, -h / 2 - 16, w - 36, 30, 3); fs('#f4efe2', 2, 'rgba(0,0,0,.4)'); if (label) txt(label, 0, -h * .1, 54, '#3a2410'); g.restore(); }
function paperSheet(x, y, w, h, rot, rows, o = {}) { g.save(); g.translate(x, y); g.rotate(rot); cshadow(8, h / 2 + 8, w * .55, 20, .4); rr(-w / 2, -h / 2, w, h, 4); fs('#f4efe2', 3, INKC); g.save(); rr(-w / 2, -h / 2, w, h, 4); g.clip(); grain(-w / 2, -h / 2, w, h, 300, 'rgba(120,90,50,A)', 0, 7); g.restore();
  if (o.title) txt(o.title, 0, -h / 2 + (o.fs ? 80 : 50), o.fs ? 64 : 40, '#2a1a0a'); (rows || []).forEach((r, i) => { const yy = -h / 2 + (o.fs ? 170 : 110) + i * (o.fs ? o.fs * 1.45 : 58); if (typeof r === 'string') { g.save(); g.font = `600 ${o.fs || 38}px Caveat`; g.fillStyle = '#1a2a5a'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(r, -w / 2 + 34, yy); g.restore(); } else line([[-w / 2 + 34, yy], [-w / 2 + 34 + (w - 68) * r, yy]], 4, 'rgba(40,40,60,.35)'); });
  g.restore(); }
// small pictogram of a man, to count people
function manIcon(x, y, s, col = '#f4efe2') { g.save(); g.translate(x, y); g.scale(s, s); circ(0, -60, 18, col); rr(-22, -38, 44, 56, 12); g.fillStyle = col; g.fill(); rr(-20, 14, 16, 48, 6); g.fill(); rr(4, 14, 16, 48, 6); g.fill(); g.restore(); }
function crossOut(x, y, w, k, col = '#ff3a4a') { if (k <= 0) return; g.save(); g.lineCap = 'round'; g.strokeStyle = col; g.lineWidth = 14; g.beginPath(); g.moveTo(x - w / 2, y + 10); g.lineTo(x - w / 2 + w * clamp(k * 2), y - 10 + 20 * (1 - clamp(k * 2))); g.stroke(); g.restore(); }
// clean documentary lower-third / info chip
function chip(s, x, y, t, t0, col = '#ffd040', size = 54, o = {}) { const k = back(seg(t, t0, t0 + .25), 2); if (k <= 0) return; const fa = o.out ? 1 - sm(t, o.out - .28, o.out - .06) : 1; /* fades out before the next chip pops in: never two at once */ if (fa <= 0) return; reset(); g.save(); g.globalAlpha = fa; g.translate(x, y); g.scale(k, k); g.font = `${size}px Anton`;
  const w = Math.min(760, g.measureText(s).width + 64), sc = Math.min(1, 700 / g.measureText(s).width); glass(-w / 2, -size * .78, w, size * 1.56, 18, col, 4, col); g.save(); g.scale(sc, sc); text(s, 0, 4, size, o.tc || '#fff', 'Anton'); g.restore(); g.restore(); }

// ================= v2: the daga look. Side-view sets, lamp pools, deep shadow =================
// a wooden bed seen from the side with a man asleep on his side, facing us, under a plaid kumot
function sleepBed(x, y, w, t, o = {}) { const top = y - 150, breathe = o.still ? 0 : Math.sin(t * 1.6) * 4;
  // headboard + footboard, narra with carved rails
  rr(x - 30, y - 470, 46, 500, 8); fs(lg(x - 30, 0, x + 16, 0, ['#6a4022', '#3a2010']), 5, INKC); rr(x - 40, y - 490, 66, 34, 10); fs('#5a3418', 4, INKC); for (let k = 0; k < 4; k++) line([[x - 22, y - 420 + k * 90], [x + 8, y - 420 + k * 90]], 3, 'rgba(255,210,160,.18)');
  rr(x + w - 16, y - 330, 40, 360, 8); fs(lg(x + w - 16, 0, x + w + 24, 0, ['#6a4022', '#3a2010']), 5, INKC); rr(x + w - 26, y - 350, 60, 30, 10); fs('#5a3418', 4, INKC);
  rr(x, y - 90, w, 70, 6); fs(lg(0, y - 90, 0, y - 20, ['#6a4224', '#3e2412']), 4, INKC); grain(x, y - 90, w, 70, 120, 'rgba(0,0,0,A)', 0, 41); line([[x + 10, y - 84], [x + w - 10, y - 84]], 2, 'rgba(255,210,160,.2)');
  rr(x + 8, top, w - 16, 66, 18); fs(lg(0, top, 0, top + 66, ['#ece6da', '#bdb4a2']), 4, INKC); for (let k = 0; k < 12; k++) curve([x + 30 + k * (w - 60) / 11, top + 10], [x + 40 + k * (w - 60) / 11, top + 34], [x + 30 + k * (w - 60) / 11, top + 60], 1.5, 'rgba(90,80,60,.25)');
  // pillow
  const px = x + 140, py = top - 40; ell(px, py, 130, 52, -.04); fs(lg(0, py - 52, 0, py + 52, ['#fbf8f0', '#d8d0c0', '#a8a090']), 4, INKC); curve([px - 100, py + 10], [px - 20, py + 34], [px + 90, py + 12], 2, 'rgba(110,100,80,.35)'); for (let k = 0; k < 9; k++) circ(px - 100 + k * 25, py - 34 + Math.abs(k - 4) * 2, 2, 'rgba(160,120,120,.5)');
  // the sleeper: ikaw tipped onto his side, head on the pillow, feet toward the footboard
  const h = o.h || 700, hx = px - 10, hy = py - 34 + breathe * .3; g.save(); g.beginPath(); g.rect(hx - 200, hy - 300, 330, 600); g.clip(); g.translate(hx + .9 * h, hy + 6); g.rotate(-Math.PI / 2); ikaw(0, 0, h, IPOSE.stand, { expr: o.expr || 'sleep', fem: o.fem, shirt: o.fem ? ['#e8b8c8', '#c890a4', '#9a6478'] : ['#d8d4cc', '#b8b2a6', '#8a8478'] }); g.restore();
  // kumot: a plaid blanket pulled to the shoulder, the hip a soft hill
  const bx0 = hx + 60, bt = hy - 96 - breathe, BP = new Path2D(); BP.moveTo(bx0 - 10, top + 20); BP.bezierCurveTo(bx0 - 30, bt + 40, bx0 + 10, bt - 6, bx0 + 110, bt + 6); BP.bezierCurveTo(bx0 + 200, bt + 20, bx0 + 230, bt + 50, bx0 + 300, bt + 30); BP.bezierCurveTo(bx0 + 380, bt + 6, bx0 + 440, bt + 20, bx0 + 500, bt + 56); BP.bezierCurveTo(x + w - 150, bt + 80, x + w - 60, bt + 90, x + w - 30, top + 30); BP.lineTo(x + w - 20, top + 110); BP.quadraticCurveTo(lerp(bx0, x + w, .5), top + 128, bx0 - 30, top + 100); BP.closePath();
  g.save(); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 20; g.shadowOffsetY = 8; g.fillStyle = lg(0, bt - 20, 0, top + 120, ['#b04c42', '#8a342e', '#561c18']); g.fill(BP); g.restore(); g.save(); g.clip(BP); g.globalAlpha = .55;
  for (let k = 0; k < 30; k++) { const xx = bx0 - 40 + k * 34; line([[xx, bt - 40], [xx + 30, top + 140]], k % 3 ? 3 : 8, k % 3 ? 'rgba(240,200,140,.35)' : 'rgba(30,20,40,.45)'); }
  for (let k = 0; k < 8; k++) { const yy = bt + k * 30; line([[bx0 - 60, yy], [x + w + 20, yy + 10]], k % 3 ? 3 : 8, k % 3 ? 'rgba(240,200,140,.3)' : 'rgba(30,20,40,.4)'); } g.globalAlpha = 1;
  for (let k = 0; k < 6; k++) curve([bx0 + 60 + k * 90, bt + 20], [bx0 + 90 + k * 90, bt + 80], [bx0 + 70 + k * 90, top + 100], 3, 'rgba(30,10,10,.35)'); hatchR(bx0 - 60, top + 10, x + w + 20, top + 140, 9, .8, 'rgba(20,6,6,.3)', 1.6);
  g.fillStyle = 'rgba(255,220,170,.14)'; g.fillRect(bx0 - 40, bt - 10, w, 26); g.restore(); g.strokeStyle = INKC; g.lineWidth = 5; g.stroke(BP);
  // his top arm rests on the blanket
  if (o.arm) { const ax = hx + 110, ay = hy + 60; g.save(); clothTube([[ax, ay - 20], [ax + 150, ay + 10 - breathe], [ax + 300, ay + 40 - breathe]], [40, 34, 28], IK.skin, { folds: 0, hatch: .15 }); g.restore(); clothTube([[ax - 10, ay - 30], [ax + 90, ay - 6 - breathe]], [52, 44], ['#d8d4cc', '#b8b2a6', '#8a8478'], { folds: 2, hatch: .2 }); ell(ax + 316, ay + 44 - breathe, 30, 20, .2); fs(lg(0, ay + 20, 0, ay + 70, [IK.skin[0], IK.skin[2]]), 3, INKC); }
  return { head: [hx, hy], shoulder: [hx + 90, hy + 30] }; }
// a small bedside table with a lamp and the phone propped against it
function nightstand(x, y, t, o = {}) { rr(x - 120, y - 300, 240, 300, 6); fs(lg(x - 120, 0, x + 120, 0, ['#6a4224', '#3a2210']), 5, INKC); rr(x - 136, y - 320, 272, 30, 6); fs('#7a4c28', 4, INKC); rr(x - 100, y - 270, 200, 110, 4); fs('#5a361c', 3, INKC); circ(x, y - 215, 10, '#c8a060'); circ(x, y - 215, 10, INKC, 2); grain(x - 120, y - 300, 240, 300, 160, 'rgba(0,0,0,A)', 1, 51);
  rr(x + 30, y - 400, 44, 80, 6); fs('rgba(200,225,235,.5)', 3, INKC); rr(x + 34, y - 370, 36, 46, 4); fs('rgba(150,200,220,.6)');
  // the lamp: brass stem, pleated shade
  const ly = y - 320, on = o.lamp === undefined ? 1 : o.lamp; ell(x - 40, ly - 8, 50, 12); fs('#8a6a2a', 3, INKC); rr(x - 48, ly - 190, 16, 180, 6); fs(lg(x - 48, 0, x - 32, 0, ['#e0c070', '#8a6a2a']), 3, INKC);
  g.beginPath(); g.moveTo(x - 120, ly - 180); g.lineTo(x + 40, ly - 180); g.lineTo(x + 10, ly - 300); g.lineTo(x - 90, ly - 300); g.closePath(); fs(on ? lg(0, ly - 300, 0, ly - 180, ['#f8e2b0', '#e8b870']) : '#7a6a54', 4, INKC); for (let k = 1; k < 8; k++) line([[lerp(x - 90, x + 10, k / 8), ly - 298], [lerp(x - 120, x + 40, k / 8), ly - 182]], 1.5, 'rgba(120,70,20,.35)');
  if (on) { L(x - 40, ly - 200, 760, '255,200,130', 1, .3); glow(x - 40, ly - 170, 120, '255,220,160', .5); }
  // the phone, propped up, screen toward us
  const ring = o.ring || 0, jx = ring ? Math.sin(t * 70) * 3 : 0; g.save(); g.translate(x + 60 + jx, ly - 6); g.rotate(-.2); rr(-38, -140, 76, 144, 12); fs('#141418', 4, INKC); rr(-32, -132, 64, 128, 8); g.fillStyle = ring ? lg(0, -132, 0, 0, ['#ffcf78', '#ff7a40']) : '#141a26'; g.fill();
  if (ring) { text(o.time || '6:00', 0, -80, 34, '#2a1206', 'Anton'); text('ALARM', 0, -46, 13, '#2a1206', 'Anton'); rr(-22, -28, 44, 12, 6); fs('rgba(255,255,255,.8)'); } g.restore();
  if (ring) { L(x + 60, ly - 80, 300, '255,150,80', .9, .3); g.save(); g.globalAlpha = .5 + .4 * Math.sin(t * 22); for (let k = 0; k < 3; k++) for (const sd of [-1, 1]) { g.beginPath(); g.arc(x + 60, ly - 80, 90 + k * 18, sd > 0 ? -.6 : Math.PI - .6, sd > 0 ? .6 : Math.PI + .6); g.strokeStyle = 'rgba(255,230,190,.9)'; g.lineWidth = 5 - k * 1.4; g.lineCap = 'round'; g.stroke(); } g.restore(); } }
// cool dawn spilling through the jalousie onto the wall and bed
function dawnShaft(t, a = 1) { g.save(); g.globalCompositeOperation = 'screen'; g.filter = 'blur(14px)'; for (let k = 0; k < 6; k++) { const y0 = 330 + k * 66; g.beginPath(); g.moveTo(620, y0); g.lineTo(930, y0); g.lineTo(1200, y0 + 900); g.lineTo(700, y0 + 900); g.closePath(); g.fillStyle = `rgba(150,180,240,${.07 * a})`; g.fill(); } g.restore(); L(760, 520, 700, '160,190,250', .7 * a, .12); }

function tsinelas(x, y, s, col = '#2a6ab0') { g.save(); g.translate(x, y); g.scale(s, s); cshadow(0, 4, 120, 14, .55); rr(-104, -26, 208, 28, 12); fs(lg(0, -26, 0, 2, [col, mixHexB(col, '#000000', .4)]), 4, INKC); rr(-100, -30, 200, 10, 5); fs('#e8e4da', 3, INKC); g.beginPath(); g.moveTo(-50, -30); g.quadraticCurveTo(-14, -78, 30, -30); g.lineWidth = 12; g.strokeStyle = INKC; g.stroke(); g.lineWidth = 7; g.strokeStyle = '#3a8ad0'; g.stroke(); g.restore(); }
// ================= v2 props: the investigation, in the daga lab look =================
const WARM = '255,214,160';
function labSet(t, o = {}) { lab(t); wallClock(960, 420, 90, o.hrs === undefined ? 10.2 + t * .002 : o.hrs); lamp(t, 60, 1500, 250, 330, 1); }
function labLit(o = {}) { L(520, 900, o.r || 900, WARM, 1, .22); L(250, 400, 500, WARM, .9, .2); if (o.extra) o.extra(); lightPass(o.amb || '#2c2838'); }
// a cork board leaning on the wall, standing on the bench
function corkboard(x, y, w, h) { cshadow(x + w / 2 + 20, y + h + 10, w * .55, 30, .6); rr(x - 26, y - 26, w + 52, h + 52, 10); fs(lg(x, y, x + w, y + h, ['#7a4a26', '#4a2a12']), 6, INKC); g.fillStyle = 'rgba(255,210,160,.18)'; g.fillRect(x - 22, y - 22, w + 44, 5);
  rr(x, y, w, h, 4); fs(lg(0, y, 0, y + h, ['#c49a64', '#a87e4c']), 4, INKC); g.save(); rr(x, y, w, h, 4); g.clip(); for (let i = 0; i < 1600; i++) circ(x + hash(i * 1.37) * w, y + hash(i * 2.91) * h, 1.2 + 2.2 * hash(i * 4.1), i % 3 ? 'rgba(90,56,24,.35)' : 'rgba(240,210,160,.3)'); g.fillStyle = lg(x, 0, x + 60, 0, ['rgba(0,0,0,.35)', 'rgba(0,0,0,0)']); g.fillRect(x, y, 60, h); g.restore(); }
function pin(x, y, col = '#d0262e') { cshadow(x + 6, y + 10, 12, 6, .5); circ(x, y, 13, col); circ(x, y, 13, INKC, 3); circ(x - 4, y - 4, 4, 'rgba(255,255,255,.75)'); }
function yarn(a, b, k = 1, col = '#c8202a') { if (k <= 0) return; const e = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)], m = [(a[0] + e[0]) / 2, (a[1] + e[1]) / 2 + 30 * k]; curve(a, m, e, 7, 'rgba(0,0,0,.35)'); curve(a, m, e, 4.5, col); }
function indexCard(x, y, w, h, rot, lines, o = {}) { const ks = o.k === undefined ? 1 : o.k; if (ks <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.scale(ks, ks); cshadow(8, h / 2 + 6, w * .5, 14, .45); rr(-w / 2, -h / 2, w, h, 4); fs(o.bg || '#f4efe0', 3, INKC); g.save(); rr(-w / 2, -h / 2, w, h, 4); g.clip(); grain(-w / 2, -h / 2, w, h, 120, 'rgba(120,90,50,A)', 0, 3); g.restore();
  line([[-w / 2 + 12, -h / 2 + 46], [w / 2 - 12, -h / 2 + 46]], 2.5, 'rgba(200,40,40,.6)'); for (let k = 1; k < 6; k++) { const yy = -h / 2 + 46 + k * 40; if (yy < h / 2 - 8) line([[-w / 2 + 12, yy], [w / 2 - 12, yy]], 1.5, 'rgba(60,90,160,.25)'); }
  lines.forEach((s, i) => { const big = i === 0; g.save(); g.font = big ? `${o.size || 52}px Anton` : `600 ${o.hsize || 44}px Caveat`; const tw = g.measureText(s).width, sc = Math.min(1, (w - 30) / tw); g.translate(0, big ? -h / 2 + 22 + (o.size || 52) * .5 : -h / 2 + 46 + i * 42 + 6); g.scale(sc, sc); g.fillStyle = big ? (o.col || '#1a1410') : '#1a2a5a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 0); g.restore(); });
  g.restore(); if (o.pin !== false) pin(x, y - h / 2 * ks + 18, o.pinc || '#d0262e'); }
// a small polaroid with an ink sketch of the bed
function polaroid(x, y, rot, t) { g.save(); g.translate(x, y); g.rotate(rot); cshadow(6, 150, 140, 16, .5); rr(-130, -150, 260, 300, 4); fs('#f6f2e8', 3, INKC); rr(-110, -130, 220, 210, 2); fs('#1c1a22', 2, INKC);
  g.save(); rr(-110, -130, 220, 210, 2); g.clip(); glow(-80, -60, 140, '255,200,130', .5); rr(-90, 20, 190, 30, 4); fs('#4a2a16'); ell(-50, 4, 40, 18); fs('#d8d0c0'); circ(-40, -14, 18, '#b07850'); g.beginPath(); g.moveTo(-20, 20); g.bezierCurveTo(-10, -20, 60, -10, 100, 10); g.lineTo(100, 24); g.closePath(); fs('#8a2a24'); g.restore();
  g.font = '600 30px Caveat'; g.fillStyle = '#2a2a5a'; g.textAlign = 'center'; g.fillText('6:00 AM', 0, 120); g.restore(); pin(x, y - 132, '#2a6ad0'); }
// Asia on paper: rough coasts (lon, lat)
const ASIA = {
  main: [[88, 47], [130, 47], [131, 43], [129, 41], [129.5, 37], [126.5, 34.5], [126, 37.5], [125, 39.5], [121.5, 39], [122, 40.5], [119, 39.2], [118, 38.2], [119, 37], [122.5, 37], [120.5, 36], [119.5, 35], [121.8, 31.5], [121.5, 28.5], [119.5, 25.5], [117, 23.5], [114, 22.3], [110.5, 21], [110, 20.3], [109, 21.5], [106.5, 20.5], [105.8, 19], [106.7, 17.3], [108.8, 15.4], [109.3, 12.3], [108.4, 11], [106.6, 10.4], [104.8, 8.6], [104.5, 10.4], [103.3, 10.9], [102.2, 12.3], [100.9, 12.7], [100, 13.5], [99.2, 10.3], [100.3, 8.4], [101.3, 6.9], [102.6, 6.1], [103.4, 4.5], [103.5, 2.5], [104.2, 1.4], [103.4, 1.3], [101.3, 2.8], [100.4, 5], [100.3, 6.6], [98.5, 8.2], [98.3, 10], [98.7, 11.8], [97.7, 16], [96.5, 16.6], [94.3, 16], [94, 18.8], [92, 21.5], [88, 22]],
  hainan: [[108.6, 19.2], [110.2, 20.1], [111, 19.6], [110, 18.2], [109, 18.4]], taiwan: [[121.5, 25.2], [122, 24.5], [120.8, 22], [120.1, 23], [120.4, 24.4]],
  honshu: [[130.9, 34], [132.5, 35.4], [135.5, 35.6], [136.5, 37], [138, 37.8], [139.5, 38.5], [140, 40.5], [141.4, 41.5], [142, 39.5], [141, 37.5], [140.8, 35.7], [139.8, 35], [138.8, 34.6], [137, 34.6], [135.8, 33.5], [135, 34.6], [133.5, 34.3], [132, 33.9]],
  kyushu: [[129.8, 33.5], [131, 34], [132, 33.2], [131.4, 31.4], [130.6, 31.1], [130.2, 32.3], [129.6, 32.8]], shikoku: [[132.6, 33.9], [134.7, 34.2], [134.3, 33.3], [133.2, 32.8], [132.5, 33.2]],
  hokkaido: [[140, 41.5], [140.2, 43.2], [141.6, 45.4], [143.5, 44.2], [145.6, 43.3], [143.3, 42], [141.2, 41.8]],
  borneo: [[109, 1.5], [109.6, 2], [111, 1.6], [113, 3.2], [115.5, 5.2], [117, 7], [118.5, 5.5], [119, 5], [118, 4.3], [117.8, 1], [116.5, -1.2], [116.4, -2], [114, -2], [111, -2], [110, -1.5], [109.2, 0.2]],
  sumatra: [[95.3, 5.6], [97.5, 5.2], [100.3, 2.3], [103.8, -1], [104, -2], [101, -2], [98, 1.5], [95.5, 4]],
  sulawesi: [[119.5, -2], [119.3, 0], [120.5, 1.3], [124.9, 1.5], [123, 0.5], [120.6, 0.6], [121, -1.5], [120.5, -2]] };
function geoXY(p, cx, cy, S, c0) { c0 = c0 || [118, 22]; return [cx + (p[0] - c0[0]) * S, cy - (p[1] - c0[1]) * S]; }
function paperLand(Q, fill) { const P = new Path2D(); Q.forEach((q, i) => i ? P.lineTo(q[0], q[1]) : P.moveTo(q[0], q[1])); P.closePath(); g.save(); g.fillStyle = fill || '#d8c8a0'; g.fill(P); g.clip(P); hatch(-1400, -1400, 2400, 3000, 8, .8, 'rgba(90,70,40,.22)', 1.3); g.restore(); g.strokeStyle = '#3a2a1a'; g.lineWidth = 3; g.stroke(P); }
function seaPaper(x, y, w, h, seed) { rr(x, y, w, h, 3); fs('#efe4c8', 3, INKC); g.save(); rr(x, y, w, h, 3); g.clip(); g.fillStyle = '#b4c6c0'; g.fillRect(x, y, w, h); grain(x, y, w, h, 500, 'rgba(60,80,80,A)', 0, seed || 9);
  for (let k = 0; k < 9; k++) line([[x, y + k * h / 8], [x + w, y + k * h / 8]], 1.2, 'rgba(60,70,80,.25)'); for (let k = 0; k < 9; k++) line([[x + k * w / 8, y], [x + k * w / 8, y + h]], 1.2, 'rgba(60,70,80,.25)'); }
function asiaPaper(x, y, w, h, t, o = {}) { cshadow(x + w / 2, y + h + 6, w * .5, 18, .5); seaPaper(x, y, w, h, 9);
  const cx = x + w / 2, cy = y + h / 2, S = o.S || 16, c0 = o.c0 || [118, 22]; for (const k in ASIA) paperLand(catmull(ASIA[k].map(p => geoXY(p, cx, cy, S, c0)), true, 5)); for (const k in PH) paperLand(catmull(PH[k].map(p => geoXY(p, cx, cy, S, c0)), true, 5), '#e4d0a0');
  g.restore(); rr(x, y, w, h, 3); g.strokeStyle = INKC; g.lineWidth = 3; g.stroke(); return (p) => geoXY(p, cx, cy, S, c0); }
function phPaper(x, y, w, h, t, o = {}) { cshadow(x + w / 2, y + h + 6, w * .5, 18, .5); seaPaper(x, y, w, h, 19); const cx = x + w / 2, cy = y + h / 2, S = o.S || 66;
  for (const k in PH) paperLand(catmull(PH[k].map(p => geoXY(p, cx, cy, S, [121.8, 12])), true, 6), '#e4d0a0'); g.restore(); rr(x, y, w, h, 3); g.strokeStyle = INKC; g.lineWidth = 3; g.stroke(); return (p) => geoXY(p, cx, cy, S, [121.8, 12]); }
// a cardboard file box with year tabs
function fileBox(x, yb, t, n, o = {}) { const w = 460, h = 260; cshadow(x, yb + 6, w * .6, 20, .6); for (let i = 0; i < n; i++) { const fx = x - w / 2 + 20 + i * ((w - 150) / (n - 1)), k = o.k === undefined ? 1 : clamp((o.k - i * .1) * 3), yy = yb - h - 40 - 50 * k + (i % 2) * 12; rr(fx, yy, 130, h + 40, 6); fs(['#d8b878', '#c8a868', '#e0c488'][i % 3], 3, INKC); rr(fx + 26, yy - 32, 80, 38, 6); fs('#f4efe2', 2.5, INKC); txt(String([1948, 1955, 1962, 1969, 1976, 1982][i % 6]), fx + 66, yy - 13, 26, '#3a1a0a'); }
  rr(x - w / 2, yb - h, w, h, 6); fs(lg(0, yb - h, 0, yb, ['#b88a50', '#8a6234']), 5, INKC); grain(x - w / 2, yb - h, w, h, 200, 'rgba(0,0,0,A)', 1, 61); rr(x - 90, yb - h + 50, 180, 56, 4); fs('#f4efe2', 3, INKC); txt('MAYNILA', x, yb - h + 79, 32, '#2a1408'); }
// the heart in a specimen jar, the daga way
function heartJar(x, yb, t, o = {}) { const w = 520, h = 780, wy = yb - h + 110; jarBack(x, yb, w, h); waterBack(x, yb, w, h, wy, t, { col: [62, 44, 38] }); heart(x, yb - 360, .74, t, o); waterFront(x, yb, w, h, wy, t, { col: [62, 44, 38], amp: .5 }); bubbles(x - 140, yb - 40, wy + 10, t, 6, 3, 40, .7); jarFront(x, yb, w, h, t, { label: o.label || 'Cor humanum' }); }
// magnifying lens over something
function lens(x, y, r, t, draw, zoom = 2.2) { g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.clip(); g.translate(x, y); g.scale(zoom, zoom); g.translate(-x, -y); draw(); g.restore(); circ(x, y, r, 'rgba(200,230,255,.1)'); g.save(); g.globalCompositeOperation = 'screen'; curve([x - r * .6, y - r * .5], [x - r * .2, y - r * .85], [x + r * .3, y - r * .8], 8, 'rgba(255,255,255,.35)'); g.restore();
  circ(x, y, r + 12, '#2a2a2e', 18); circ(x, y, r + 12, '#b89a5a', 8); g.save(); g.translate(x + r * .72, y + r * .72); g.rotate(-Math.PI / 4); rr(-20, 10, 40, 220, 14); fs(lg(-20, 0, 20, 0, ['#3a2414', '#7a4a26', '#2a1808']), 4, INKC); g.restore(); }
// family portrait frames above a little altar
function portrait(x, y, w, h, t, o = {}) { cshadow(x, y + h / 2 + 10, w * .5, 12, .4); rr(x - w / 2 - 18, y - h / 2 - 18, w + 36, h + 36, 6); fs(lg(x - w / 2, y - h / 2, x + w / 2, y + h / 2, ['#c8a050', '#7a5a20']), 4, INKC); rr(x - w / 2, y - h / 2, w, h, 2); fs(o.sepia ? lg(0, y - h / 2, 0, y + h / 2, ['#c8b090', '#8a7050']) : lg(0, y - h / 2, 0, y + h / 2, ['#8a9aa8', '#4a5a6a']), 3, INKC);
  g.save(); rr(x - w / 2, y - h / 2, w, h, 2); g.clip(); if (o.empty) { g.fillStyle = '#16161c'; g.fillRect(x - w / 2, y - h / 2, w, h); txt('?', x, y + h * .04, h * .55, '#ff4a5a'); } else {
    const oh = IK.hair, os = IK.skin; if (o.grey) IK.hair = ['#d8d4d0', '#a8a4a0', '#6a6662']; if (o.skin) IK.skin = o.skin; g.save(); g.translate(x, y + h * .5); const sw = w * .92; g.beginPath(); g.moveTo(-sw / 2, 0); g.quadraticCurveTo(-sw / 2, -h * .3, 0, -h * .32); g.quadraticCurveTo(sw / 2, -h * .3, sw / 2, 0); g.closePath(); fs(o.shirt || '#e8e2d4', 3, INKC); line([[0, -h * .32], [0, 0]], 2, 'rgba(0,0,0,.3)'); g.translate(0, -h * .5); iFace(w * .25, { expr: o.expr || 'neutral' });
    if (o.mus) { g.beginPath(); g.moveTo(-w * .08, w * .1); g.quadraticCurveTo(0, w * .06, w * .08, w * .1); g.lineWidth = w * .03; g.strokeStyle = o.grey ? '#c8c4c0' : '#1a1210'; g.stroke(); } g.restore(); IK.hair = oh; IK.skin = os;
    if (o.sepia) { g.globalCompositeOperation = 'color'; g.fillStyle = 'rgba(160,120,70,.75)'; g.fillRect(x - w / 2, y - h / 2, w, h); g.globalCompositeOperation = 'source-over'; } }
  g.restore(); if (o.ribbon) { g.save(); g.globalAlpha = clamp(o.ribbon); for (const sd of [-1, 1]) { g.save(); g.translate(x + sd * (w / 2 + 4), y - h / 2 - 4); g.rotate(sd * Math.PI / 4); rr(-60, -14, 120, 28, 2); fs('#0c0c10', 2, '#000'); g.restore(); } circ(x, y - h / 2 - 10, 22, '#0c0c10'); g.restore(); }
  if (o.label) txt(o.label, x, y + h / 2 + 50, 34, '#f4efe2', { stroke: 6 }); }
// kitchen table, side view, under a bare bulb
function kitchenSet(t) { plasterWall(-400, -400, 1500, 1480, '#6a5a46', 71); rr(-400, 1450, 1900, 30, 0); fs('#3a2a1e', 3, INKC); tileFloor(-400, 1480, 1500, 2600, '#5a4a3a', '200,190,170', 73);
  rr(640, 420, 260, 340, 4); fs('#f0e8d8', 3, INKC); g.fillStyle = '#2a7a3a'; g.fillRect(640, 420, 260, 70); txt('DISYEMBRE', 770, 455, 30, '#fff'); for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { rr(654 + c * 41, 510 + r * 58, 34, 46, 2); fs('rgba(40,30,20,.08)', 1, 'rgba(40,30,20,.25)'); }
  wClock(260, 520, 80, t); line([[540, -400], [540, 560]], 4, '#1a1a1a'); rr(520, 560, 40, 40, 6); fs('#3a3a3a', 3, INKC); ell(540, 640, 46, 56); fs(rg(540, 630, 4, 60, ['#fffbe8', '#ffd890', '#e8a050']), 3, INKC); glow(540, 640, 200, '255,220,150', .8); L(540, 700, 1000, '255,210,150', 1, .3);
  rr(40, 1180, 1000, 50, 6); fs('#5a3a22', 4, INKC); for (const lx of [90, 960]) { rr(lx, 1230, 40, 400, 4); fs('#4a2e18', 4, INKC); } g.beginPath(); g.moveTo(20, 1170); g.lineTo(1060, 1170); g.lineTo(1080, 1290); g.lineTo(0, 1290); g.closePath(); fs(lg(0, 1170, 0, 1290, ['#f4f0e6', '#d8d0c0']), 4, INKC);
  for (let k = 0; k < 12; k++) { const fx = 60 + k * 86; for (let p = 0; p < 5; p++) circ(fx + Math.cos(p / 5 * TAU) * 12, 1230 + Math.sin(p / 5 * TAU) * 12, 8, 'rgba(210,60,70,.55)'); circ(fx, 1230, 6, '#e8b030'); }
  ell(380, 1168, 170, 22); fs('#f4f4f0', 4, INKC); g.beginPath(); g.moveTo(240, 1162); g.bezierCurveTo(250, 990, 510, 990, 520, 1162); g.closePath(); fs(rg(360, 1060, 10, 200, ['#ffffff', '#ece8e0', '#c8c4b8']), 4, INKC); for (let i = 0; i < 80; i++) { const a = Math.PI * (1 + hash(i * 3)), d = 20 + 100 * hash(i * 5); ell(380 + Math.cos(a) * d * 1.15, 1150 + Math.sin(a) * d * .9, 6, 3.5, a); g.strokeStyle = 'rgba(150,140,120,.6)'; g.lineWidth = 1.2; g.stroke(); }
  g.save(); g.translate(660, 1150); g.rotate(-.05); ell(0, 14, 150, 18); fs('#f4f4f0', 4, INKC); g.beginPath(); g.moveTo(-120, 4); g.quadraticCurveTo(-20, -60, 90, -6); g.lineTo(130, -30); g.lineTo(126, 20); g.lineTo(90, 8); g.quadraticCurveTo(-20, 30, -120, 4); g.closePath(); fs(lg(0, -50, 0, 30, ['#d8a050', '#a8682a']), 3, INKC); circ(-90, -2, 7, '#fff'); circ(-90, -2, 3.5, '#000'); for (let k = 0; k < 5; k++) curve([-50 + k * 26, -26], [-40 + k * 26, -4], [-50 + k * 26, 16], 2, 'rgba(90,40,10,.6)'); g.restore();
  rr(840, 1060, 150, 110, 20); fs(lg(840, 0, 990, 0, ['#9aa0a8', '#5a6068']), 4, INKC); ell(915, 1060, 75, 14); fs('#c8a050', 3, INKC); for (let k = 0; k < 4; k++) curve([880 + k * 18, 1040], [870 + k * 18, 1000], [890 + k * 18, 960], 3, 'rgba(255,255,255,.35)');
  rr(130, 1070, 60, 100, 6); fs('rgba(200,230,240,.5)', 3, INKC); rr(134, 1100, 52, 66, 4); fs('rgba(150,200,220,.55)'); }
// a glowing x-ray lightbox on the wall
function xrayBox(x, y, w, h, t, o = {}) { rr(x - 20, y - 20, w + 40, h + 40, 10); fs('#c8ccd0', 5, INKC); rr(x, y, w, h, 4); fs(lg(0, y, 0, y + h, ['#e8f2ff', '#c8dcf0']), 3, INKC); g.save(); rr(x + 20, y + 20, w - 40, h - 40, 2); g.clip(); g.fillStyle = '#0a1420'; g.fillRect(x, y, w, h);
  const cx = x + w / 2, cy = y + h * .52; g.globalCompositeOperation = 'screen'; for (let k = 0; k < 8; k++) for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(cx + sd * 20, cy - 220 + k * 62, 230 - Math.abs(k - 3) * 12, 60, sd * .2, sd > 0 ? -Math.PI * .5 : Math.PI * .5, sd > 0 ? Math.PI * .45 : Math.PI * 1.55, sd < 0); g.strokeStyle = 'rgba(200,220,240,.55)'; g.lineWidth = 12; g.stroke(); }
  for (let k = 0; k < 12; k++) { rr(cx - 16, cy - 300 + k * 50, 32, 40, 8); g.fillStyle = 'rgba(210,225,240,.6)'; g.fill(); } line([[cx - 200, cy - 290], [cx - 40, cy - 250]], 14, 'rgba(210,225,240,.6)'); line([[cx + 200, cy - 290], [cx + 40, cy - 250]], 14, 'rgba(210,225,240,.6)');
  ell(cx + 40, cy + 40, 120, 140, -.4); g.fillStyle = 'rgba(180,200,220,.35)'; g.fill();
  if (o.icd !== false) { const k = o.k === undefined ? 1 : o.k; g.save(); g.globalAlpha = k; rr(cx - 230, cy - 230, 110, 80, 26); g.fillStyle = 'rgba(255,255,255,.95)'; g.fill(); g.beginPath(); g.moveTo(cx - 130, cy - 200); g.bezierCurveTo(cx - 40, cy - 220, cx - 20, cy - 80, cx + 30, cy + 40); g.bezierCurveTo(cx + 60, cy + 110, cx + 80, cy + 120, cx + 90, cy + 130); g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 7; g.stroke(); g.restore(); glow(cx - 175, cy - 190, 160, '160,220,255', .5 * k); }
  g.restore(); L(x + w / 2, y + h / 2, w * 1.1, '200,225,255', 1, .25); }
function thermo(x, y, s, val) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-.5); rr(-16, -260, 32, 300, 16); fs('rgba(230,240,245,.8)', 3, INKC); circ(0, 50, 30, '#e02a30'); circ(0, 50, 30, INKC, 3); rr(-6, -200 + 200 * (1 - val), 12, 240 - 200 * (1 - val), 6); fs('#e02a30'); for (let k = 0; k < 9; k++) line([[10, -220 + k * 26], [16, -220 + k * 26]], 2, INKC); g.restore(); }
// a daga-style timer card
function timerCard(x, y, t, str, lbl, col = '#ff4a5a', k = 1) { if (k <= 0) return; reset(); g.save(); g.translate(x, y); g.scale(k, k); glass(-330, -90, 660, 180, 26, col, 4, col); text(str, -60, 6, 120, col, 'Anton'); text(lbl, 200, 8, 44, '#fff', 'Anton'); g.restore(); }
// ================= ANG BALON: one snake, a hundred rats. Objects drawn one at a time =================

// ---- object 1: the snake. A reticulated python, drawn for realism: golden-brown body, black net, pale lateral eyespots,
//      round volume shading, overlapping scales over the whole body, cream belly scutes, a wet sheen; a plated head with lip pits ----
const SN = { dark: '#2e2410', mid: '#8a6e3a', light: '#c8a868', gold: '#d8b870', net: '#1a1208', belly: '#e8dcb8', spot: '#e8e0c8' };
function resample(P, step) { const out = [P[0]]; let acc = 0; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]); let u = (step - acc) / Math.max(d, 1e-6); while (u <= 1) { out.push([lerp(a[0], b[0], u), lerp(a[1], b[1], u)]); u += step / Math.max(d, 1e-6); } acc = (acc + d) % step; } out.push(P[P.length - 1]); return out; }
function snake(spine, w, t, o = {}) {
  const C = resample(chaikin(spine, 3), 4), n = C.length; if (n < 4) return;
  const wid = (i) => { const u = i / (n - 1); return w * (u < .06 ? .5 + u * 5 : u < .14 ? .8 + (u - .06) * 2.5 : u < .66 ? 1 : Math.max(.04, 1 - Math.pow((u - .66) / .34, 1.3))); };
  const N = C.map((p, i) => { const a = C[Math.max(0, i - 2)], b = C[Math.min(n - 1, i + 2)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [-dy / l, dx / l]; });
  const at = (i, k) => [C[i][0] + N[i][0] * wid(i) * k / 2, C[i][1] + N[i][1] * wid(i) * k / 2];
  const pathRange = (i0, i1, closeCaps) => { const P = new Path2D(); for (let i = i0; i <= i1; i++) { const q = at(i, 1); i === i0 ? P.moveTo(q[0], q[1]) : P.lineTo(q[0], q[1]); } for (let i = i1; i >= i0; i--) { const q = at(i, -1); P.lineTo(q[0], q[1]); } P.closePath(); return P; };
  const band = (i0, i1, k, col, lw) => { g.beginPath(); for (let i = i0; i <= i1; i++) { const q = at(i, k); i === i0 ? g.moveTo(q[0], q[1]) : g.lineTo(q[0], q[1]); } g.strokeStyle = col; g.lineWidth = lw; g.stroke(); };
  const sStep = Math.max(5, Math.round(w * .62 / 4)), scStep = Math.max(3, Math.round(w * .085 / 4)), scuteStep = Math.max(2, Math.round(w * .06 / 4));
  function drawRange(i0, i1, edgesOnly) {
    const B = pathRange(i0, i1); g.save(); g.fillStyle = SN.mid; g.fill(B); g.clip(B); g.lineCap = 'round'; g.lineJoin = 'round';
    const a0 = Math.max(0, i0 - 3), a1 = Math.min(n - 1, i1 + 3);
    band(a0, a1, -.85, '#3a2c14', w * .5); band(a0, a1, -.4, '#6a5228', w * .4); band(a0, a1, .15, SN.light, w * .45); band(a0, a1, .45, SN.gold, w * .22); band(a0, a1, .95, SN.belly, w * .16);
    for (let i = Math.floor(n * .06); i < n - 8; i += sStep) { if (i < i0 - sStep || i > i1 + sStep) continue; const ww = wid(i), j = hash(i * 3.7), ang = Math.atan2(N[i][1], N[i][0]) + Math.PI / 2, c = at(i, .12 + (j - .5) * .2);
      const Q = []; for (let k = 0; k < 11; k++) { const th = k / 11 * TAU, r = ww * (.22 + .11 * hash(i * 9 + k)); Q.push([Math.cos(th) * r * 1.35, Math.sin(th) * r * .95]); } const P1 = catmull(Q, true, 4);
      g.save(); g.translate(c[0], c[1]); g.rotate(ang + (j - .5) * .5); polyPath(P1); g.fillStyle = SN.net; g.fill(); g.scale(.8, .76); polyPath(P1); g.fillStyle = '#5a4420'; g.fill(); g.scale(.7, .7); polyPath(P1); g.fillStyle = 'rgba(120,96,52,.6)'; g.fill(); g.restore();
      for (const sd of [-1, 1]) { const e = at(Math.min(n - 1, i + 3), sd * .68); g.save(); g.translate(e[0], e[1]); g.rotate(ang); ell(0, 0, ww * .13, ww * .09); g.fillStyle = SN.net; g.fill(); ell(0, 0, ww * .08, ww * .05); g.fillStyle = sd < 0 ? 'rgba(232,224,200,.75)' : SN.spot; g.fill(); g.restore(); } }
    for (let i = 2; i < n - 2; i += scStep) { if (i < i0 - 2 || i > i1 + 2) continue; const ww = wid(i), rows = 9, off = (Math.floor(i / scStep) % 2) * .5;
      for (let k = 0; k < rows; k++) { const kk = -1 + (k + off + .5) * 2 / (rows + .5); if (Math.abs(kk) > .95) continue; const q = at(i, kk), r = ww * .07, a = Math.atan2(N[i][1], N[i][0]);
        g.save(); g.translate(q[0], q[1]); g.rotate(a); g.beginPath(); g.moveTo(-r, 0); g.quadraticCurveTo(0, -r * .9, r, 0); g.quadraticCurveTo(0, r * .9, -r, 0); g.strokeStyle = 'rgba(16,10,4,' + (.22 + .14 * (kk < 0)) + ')'; g.lineWidth = Math.max(.8, r * .14); g.stroke();
        g.beginPath(); g.moveTo(-r * .6, -r * .25); g.quadraticCurveTo(0, -r * .7, r * .6, -r * .25); g.strokeStyle = 'rgba(255,240,200,' + (kk > 0 ? .2 : .07) + ')'; g.lineWidth = Math.max(.6, r * .1); g.stroke(); g.restore(); } }
    for (let i = 3; i < n - 3; i += scuteStep) { if (i < i0 || i > i1) continue; line([at(i, .78), at(i, 1)], Math.max(1, w * .015), 'rgba(120,100,60,.5)'); }
    g.save(); g.globalCompositeOperation = 'screen'; g.filter = 'blur(4px)'; band(a0, a1, .3, 'rgba(255,240,210,.22)', w * .08); g.restore();
    // a soft contact shadow where this piece lies on the piece behind it
    if (edgesOnly) { g.save(); g.globalCompositeOperation = 'multiply'; g.filter = 'blur(6px)'; band(a0, a1, -1, 'rgba(0,0,0,.5)', w * .2); g.restore(); }
    g.restore(); g.strokeStyle = '#0e0a04'; g.lineWidth = Math.max(2.5, w * .045); g.lineJoin = 'round'; g.lineCap = 'round';
    if (edgesOnly) { for (const k of [1, -1]) { g.beginPath(); for (let i = i0; i <= i1; i++) { const q = at(i, k); i === i0 ? g.moveTo(q[0], q[1]) : g.lineTo(q[0], q[1]); } g.stroke(); } } else g.stroke(B); }
  if (o.shadow !== false) { const SB = pathRange(0, n - 1); g.save(); g.translate(8, 18); g.fillStyle = 'rgba(0,0,0,.45)'; g.filter = 'blur(10px)'; g.fill(SB); g.restore(); }
  if (o.segs) { const L_ = 22, chunks = []; for (let i = 0; i < n - 1; i += L_) { const i1 = Math.min(n - 1, i + L_ + 1); let my = 0; for (let k = i; k <= i1; k++) my += C[k][1]; chunks.push([i, i1, my / (i1 - i + 1)]); }
    chunks.sort((a, b) => a[2] - b[2]); for (const [a, b] of chunks) drawRange(a, b, true); const tail = n - 1; }
  else drawRange(0, n - 1, false);
  const h0 = C[0], h1 = C[Math.min(8, n - 1)], ang = Math.atan2(h0[1] - h1[1], h0[0] - h1[0]); snakeHeadBlend(h0[0], h0[1], w, ang, t, o); return C; }
// the head is painted off-screen, then its back is faded so it melts into the neck instead of ending in a hard edge
const HEADC = document.createElement('canvas');
function snakeHeadBlend(x, y, w, ang, t, o) { const s = w * 1.2, W_ = Math.ceil(s * 2.4), H_ = Math.ceil(s * 1.6); HEADC.width = W_; HEADC.height = H_;
  paint(HEADC, () => { g.translate(s * .7, H_ / 2); const fl = Math.cos(ang) < 0 ? -1 : 1; snakeHead(0, 0, w, 0, t, o); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'destination-out'; g.fillStyle = (() => { const gr = g.createLinearGradient(s * .1, 0, s * .55, 0); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); return gr; })(); g.fillRect(0, 0, s * .55, H_); });
  g.save(); g.translate(x, y); g.rotate(ang); if (Math.cos(ang) < 0) g.scale(1, -1); g.drawImage(HEADC, -s * .7, -H_ / 2); g.restore(); }
function snakeHead(x, y, w, ang, t, o = {}) { g.save(); g.translate(x, y); g.rotate(ang); const s = w * 1.2;
  if (o.tongue) { const f = Math.max(0, Math.sin(t * 9)); if (f > .15) { g.save(); g.translate(s * 1.02, s * .1); g.lineCap = 'round'; line([[0, 0], [s * .38 * f, s * .02]], s * .04, '#b8182a'); line([[s * .36 * f, s * .02], [s * .54 * f, -s * .09 * f]], s * .028, '#b8182a'); line([[s * .36 * f, s * .02], [s * .54 * f, s * .12 * f]], s * .028, '#b8182a'); g.restore(); } }
  const H = new Path2D(); H.moveTo(-s * .5, -s * .36); H.bezierCurveTo(-s * .1, -s * .5, s * .5, -s * .44, s * .86, -s * .22); H.quadraticCurveTo(s * 1.06, -s * .1, s * 1.04, s * .06); H.quadraticCurveTo(s * 1.0, s * .2, s * .82, s * .26); H.bezierCurveTo(s * .5, s * .38, s * .1, s * .42, -s * .5, s * .36); H.closePath();
  g.save(); g.fillStyle = lg(0, -s * .5, 0, s * .4, ['#a88a50', '#7a5e30', '#5a4220']); g.fill(H); g.clip(H);
  g.fillStyle = 'rgba(236,224,190,.9)'; g.beginPath(); g.moveTo(-s * .5, s * .22); g.quadraticCurveTo(s * .3, s * .3, s * 1.02, s * .1); g.lineTo(s * 1.1, s * .5); g.lineTo(-s * .5, s * .5); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(s * .58, -s * .1); g.quadraticCurveTo(s * .2, -s * .02, -s * .5, s * .06); g.lineTo(-s * .5, s * .16); g.quadraticCurveTo(s * .2, s * .06, s * .58, -s * .02); g.closePath(); g.fillStyle = 'rgba(26,18,8,.85)'; g.fill(); line([[-s * .5, -s * .3], [s * .6, -s * .36]], s * .03, 'rgba(26,18,8,.55)');
  for (let k = 0; k < 6; k++) { const px = s * (.42 + k * .1); g.beginPath(); g.moveTo(px, -s * .44); g.lineTo(px + s * .02, -s * .26); g.strokeStyle = 'rgba(20,14,6,.45)'; g.lineWidth = 1.4; g.stroke(); } curve([s * .42, -s * .3], [s * .7, -s * .34], [s * .95, -s * .18], 1.4, 'rgba(20,14,6,.45)');
  for (let i = 0; i < 70; i++) { const px = -s * .45 + hash(i * 3.1) * s * 1.2, py = -s * .4 + hash(i * 5.3) * s * .6; g.beginPath(); g.arc(px, py, s * .03, 0, Math.PI); g.strokeStyle = 'rgba(20,14,6,.25)'; g.lineWidth = 1; g.stroke(); }
  for (let k = 0; k < 8; k++) { const px = s * (-.1 + k * .14), py = s * (.18 - k * .012); g.beginPath(); g.moveTo(px, py + s * .1); g.quadraticCurveTo(px + s * .01, py + s * .02, px + s * .05, py); g.strokeStyle = 'rgba(60,44,20,.45)'; g.lineWidth = 1.2; g.stroke(); if (k > 2 && k < 7) { ell(px + s * .07, py + s * .06, s * .014, s * .022); g.fillStyle = 'rgba(26,18,8,.7)'; g.fill(); } }
  g.restore(); const HO = new Path2D(); HO.moveTo(-s * .3, -s * .43); HO.bezierCurveTo(-s * .05, -s * .5, s * .5, -s * .44, s * .86, -s * .22); HO.quadraticCurveTo(s * 1.06, -s * .1, s * 1.04, s * .06); HO.quadraticCurveTo(s * 1.0, s * .2, s * .82, s * .26); HO.bezierCurveTo(s * .5, s * .38, s * .1, s * .42, -s * .3, s * .4); g.lineCap = 'round'; g.strokeStyle = '#0e0a04'; g.lineWidth = Math.max(2.5, s * .045); g.stroke(HO);
  curve([-s * .1, s * .3], [s * .5, s * .32], [s * .96, s * .13], Math.max(2, s * .028), '#0e0a04');
  const ex = s * .62, ey = -s * .14, er = s * .105; circ(ex, ey, er * 1.3, '#1a1208'); circ(ex, ey, er, o.glow ? '#ffc840' : '#c8782a'); g.save(); g.beginPath(); g.arc(ex, ey, er, 0, TAU); g.clip(); for (let k = 0; k < 14; k++) { const a = k / 14 * TAU; line([[ex, ey], [ex + Math.cos(a) * er, ey + Math.sin(a) * er]], 1, 'rgba(90,40,10,.4)'); } g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(ex - er, ey + er * .2, er * 2, er); g.restore();
  if (o.glow) glow(ex, ey, er * 5, '255,190,70', .55 * o.glow); ell(ex, ey, er * .18, er * .82); g.fillStyle = '#050302'; g.fill(); circ(ex - er * .4, ey - er * .42, er * .2, 'rgba(255,255,255,.9)'); circ(ex + er * .35, ey + er * .35, er * .08, 'rgba(255,255,255,.5)');
  g.beginPath(); g.moveTo(ex - er * 1.5, ey - er * .8); g.quadraticCurveTo(ex, ey - er * 1.9, ex + er * 1.6, ey - er * .6); g.lineWidth = Math.max(2.5, s * .045); g.strokeStyle = '#0e0a04'; g.stroke();
  ell(s * .93, -s * .1, s * .03, s * .02); g.fillStyle = '#0a0604'; g.fill(); g.restore(); }

// ---- object 2: the well, cut open like the daga jar: stone shaft, moonlit mouth, a dirt floor ----
const WL = { x0: 170, x1: 910, top: 330, floor: 1560, ox: 400, oy: 400, w: 1900, h: 2900 };
const WELLTEX = paint(mk(WL.w, WL.h), (w, h) => { g.translate(WL.ox, WL.oy); const { x0, x1, top, floor } = WL, cx = (x0 + x1) / 2;
  // earth around the shaft, cut in section
  g.fillStyle = lg(0, top - 200, 0, 2400, ['#3a2c1e', '#2a2016', '#1a140e']); g.fillRect(-400, top - 120, 1900, 2800); grain(-400, top - 120, 1900, 2800, 2200, 'rgba(0,0,0,A)', 0, 5);
  for (let i = 0; i < 160; i++) { const x = -400 + hash(i * 3.1) * 1900, y = top + hash(i * 5.7) * 2300; if (x > x0 - 70 && x < x1 + 70) continue; ell(x, y, 8 + 22 * hash(i), 6 + 14 * hash(i * 2), hash(i) * 3); fs(['#5a4a36', '#4a3c2c', '#6a5a44'][i % 3], 2, 'rgba(0,0,0,.5)'); }
  for (let i = 0; i < 18; i++) { const sx = hash(i * 7) > .5 ? x0 - 60 - hash(i) * 300 : x1 + 60 + hash(i) * 300, sy = top + 40 + hash(i * 9) * 900; g.beginPath(); g.moveTo(sx, sy); for (let k = 0; k < 6; k++) g.lineTo(sx + (hash(i * 3 + k) - .5) * 80, sy + k * 40); g.strokeStyle = 'rgba(120,90,60,.5)'; g.lineWidth = 3; g.stroke(); }
  // sky + grass above ground
  g.fillStyle = lg(0, -400, 0, top - 110, ['#0a1226', '#1a2a4a']); g.fillRect(-400, -400, 1900, top - 110 + 400); for (let i = 0; i < 60; i++) circ(-400 + hash(i * 2.2) * 1900, -400 + hash(i * 4.4) * (top + 250), 1.6, 'rgba(230,235,255,.7)');
  g.fillStyle = '#1a2a14'; g.fillRect(-400, top - 130, 1900, 30); for (let i = 0; i < 300; i++) { const x = -400 + hash(i * 1.9) * 1900; if (x > x0 - 30 && x < x1 + 30) continue; line([[x, top - 110], [x + (hash(i) - .5) * 14, top - 130 - hash(i * 3) * 40]], 3, ['#2a4a1e', '#3a5a26', '#1a3012'][i % 3]); }
  // the shaft wall: curved back, stones shaded darker toward the edges
  g.fillStyle = lg(x0, 0, x1, 0, ['#0e0c0a', '#2e2820', '#3a3226', '#2e2820', '#0e0c0a']); g.fillRect(x0, top - 110, x1 - x0, floor - top + 160);
  // deep mortar, then each stone: an irregular hand-cut block, lit from the moon above, speckled, cracked, mossy
  g.fillStyle = '#0c0a08'; g.fillRect(x0, top - 110, x1 - x0, floor - top + 160);
  let rowY = top - 106, r = 0; while (rowY < floor + 40) { const rh = 46 + hash(r * 5.3) * 22; let xx = x0 - 40 - hash(r * 2.1) * 60;
    while (xx < x1 + 20) { const sw = 64 + hash(r * 13.1 + xx * .07) * 90, u = clamp((xx + sw / 2 - x0) / (x1 - x0)), sh = Math.pow(Math.sin(u * Math.PI), .8), sd = r * 97 + Math.floor(xx);
      const Q = []; const cxs = xx + sw / 2, cys = rowY + rh / 2; for (let k = 0; k < 16; k++) { const th = k / 16 * TAU, c_ = Math.cos(th), s_ = Math.sin(th), rx = sw / 2 - 2 - hash(sd + k) * 5, ry = rh / 2 - 2 - hash(sd * 2 + k) * 4; Q.push([cxs + Math.sign(c_) * Math.pow(Math.abs(c_), .3) * rx, cys + Math.sign(s_) * Math.pow(Math.abs(s_), .3) * ry]); } const P = catmull(Q, true, 3);
      const tn = (hash(sd * .37) - .5) * 30, base = [92 + 56 * sh + tn, 84 + 48 * sh + tn * .9, 70 + 38 * sh + tn * .7].map(v => Math.max(0, Math.min(255, v | 0)));
      g.save(); g.translate(3, 4); polyPath(P); g.fillStyle = 'rgba(0,0,0,.6)'; g.fill(); g.restore();
      polyPath(P); g.fillStyle = lg(cxs - sw / 2, cys - rh / 2, cxs + sw / 2, cys + rh / 2, [`rgb(${base.map(v => Math.min(255, v + 26))})`, `rgb(${base})`, `rgb(${base.map(v => v * .62 | 0)})`]); g.fill();
      g.save(); polyPath(P); g.clip(); for (let k = 0; k < sw * rh / 40; k++) circ(xx + hash(sd + k * 1.7) * sw, rowY + hash(sd * 3 + k * 2.3) * rh, .8 + 1.6 * hash(k + sd), hash(k * 5 + sd) > .5 ? 'rgba(255,245,225,.16)' : 'rgba(20,14,8,.3)');
      if (hash(sd * 1.9) > .6) { g.beginPath(); let px = xx + sw * (.2 + .5 * hash(sd)), py = rowY + 4; g.moveTo(px, py); for (let k = 0; k < 4; k++) { px += (hash(sd + k * 9) - .4) * 16; py += rh / 4; g.lineTo(px, py); } g.strokeStyle = 'rgba(10,6,4,.7)'; g.lineWidth = 1.6; g.stroke(); }
      if (hash(sd * 2.7) > .72) { g.filter = 'blur(3px)'; for (let k = 0; k < 18; k++) circ(xx + sw * (.1 + .8 * hash(sd + k * 3)), rowY + rh * (.55 + .45 * hash(sd + k * 5)), 4 + 6 * hash(k + sd), `rgba(${50 + 30 * hash(k)},${80 + 30 * hash(k * 2)},40,.55)`); g.filter = 'none'; }
      g.strokeStyle = `rgba(255,240,210,${.18 * sh})`; g.lineWidth = 2; g.beginPath(); Q.slice(9, 15).forEach((q, k) => k ? g.lineTo(q[0], q[1] + 2) : g.moveTo(q[0], q[1] + 2)); g.stroke(); g.restore();
      polyPath(P); g.strokeStyle = 'rgba(8,6,4,.9)'; g.lineWidth = 2.2; g.stroke(); xx += sw + 2 + hash(sd) * 3; }
    for (let k = 0; k < 6; k++) { const wx_ = x0 + hash(r * 11 + k) * (x1 - x0); if (hash(r * 3 + k) > .85) { g.beginPath(); g.moveTo(wx_, rowY + rh); g.quadraticCurveTo(wx_ + 6, rowY + rh + 60, wx_ - 2, rowY + rh + 120 * hash(k + r)); g.strokeStyle = 'rgba(30,20,12,.45)'; g.lineWidth = 3; g.stroke(); } }
    rowY += rh + 2; r++; }
  // water stains running down from the top
  for (let k = 0; k < 7; k++) { const sx = x0 + 60 + hash(k * 7.7) * (x1 - x0 - 120); g.fillStyle = lg(0, top - 100, 0, top + 500 + hash(k) * 600, ['rgba(20,26,18,.45)', 'rgba(20,26,18,0)']); g.fillRect(sx - 20 - 20 * hash(k * 2), top - 100, 40 + 40 * hash(k * 2), 600 + hash(k) * 700); }
  g.fillStyle = lg(x0, 0, x1, 0, ['rgba(0,0,0,.75)', 'rgba(0,0,0,0)', 'rgba(0,0,0,0)', 'rgba(0,0,0,.75)']); g.fillRect(x0, top - 110, x1 - x0, floor - top + 160);
  // cut faces of the wall on both sides (the stone ring in section)
  for (const [ax, bx] of [[x0 - 70, x0], [x1, x1 + 70]]) { for (let r = 0; r < 26; r++) { rr(ax, top - 110 + r * 54, bx - ax, 52, 6); fs(lg(ax, 0, bx, 0, ['#8a7a62', '#6a5c48']), 3, INKC); } }
  // the rim above ground
  for (const [ax, bx] of [[x0 - 90, x0 + 20], [x1 - 20, x1 + 90]]) for (let r = 0; r < 3; r++) { rr(ax, top - 230 + r * 40, bx - ax, 40, 8); fs(lg(0, top - 230 + r * 40, 0, top - 190 + r * 40, ['#9a8a70', '#6a5c48']), 3, INKC); }
  // the floor: packed dirt, straw, a few old bones
  g.fillStyle = lg(0, floor, 0, floor + 300, ['#6a5638', '#4a3a26']); g.beginPath(); g.moveTo(x0, floor + 40); g.quadraticCurveTo(cx, floor - 30, x1, floor + 40); g.lineTo(x1, 2500); g.lineTo(x0, 2500); g.closePath(); g.fill();
  for (let i = 0; i < 500; i++) { circ(x0 + hash(i * 1.3) * (x1 - x0), floor + 10 + hash(i * 2.9) * 400, 1 + 3 * hash(i * 4), ['rgba(30,20,10,.5)', 'rgba(150,120,80,.4)', 'rgba(90,70,40,.5)'][i % 3]); } for (let i = 0; i < 220; i++) { const x = x0 + hash(i * 2.7) * (x1 - x0), y = floor + 10 + hash(i * 3.9) * 260; line([[x, y], [x + (hash(i) - .5) * 50, y + (hash(i * 2) - .5) * 14]], 2.5, ['rgba(200,170,90,.55)', 'rgba(160,130,70,.5)'][i % 2]); }
  for (let i = 0; i < 4; i++) { const bx = x0 + 120 + i * 170, by = floor + 80 + (i % 2) * 40; g.save(); g.translate(bx, by); g.rotate(hash(i) * 2); rr(-40, -6, 80, 12, 6); fs('#d8d0b8', 2, INKC); circ(-40, -6, 9, '#d8d0b8'); circ(-40, 6, 9, '#d8d0b8'); circ(40, -6, 9, '#d8d0b8'); circ(40, 6, 9, '#d8d0b8'); g.restore(); }
});
function wellSet(t) { g.drawImage(WELLTEX, -WL.ox, -WL.oy); }
function moonShaft(t, a = 1) { const { x0, x1, top, floor } = WL; g.save(); g.globalCompositeOperation = 'screen'; g.filter = 'blur(20px)'; g.beginPath(); g.moveTo(x0 + 140, top - 200); g.lineTo(x1 - 140, top - 200); g.lineTo(x1 - 40, floor + 60); g.lineTo(x0 + 40, floor + 60); g.closePath(); g.fillStyle = lg(0, top, 0, floor, [`rgba(170,190,240,${.22 * a})`, `rgba(170,190,240,${.08 * a})`]); g.fill(); g.restore();
  for (let i = 0; i < 26; i++) { const p = (hash(i * 3) + t * .02 * (1 + hash(i))) % 1; circ(lerp(x0 + 120, x1 - 120, hash(i * 7)) + Math.sin(t + i) * 10, lerp(top, floor, p), 1.6, `rgba(220,230,255,${.4 * Math.sin(p * Math.PI) * a})`); }
  L((x0 + x1) / 2, top + 200, 700, '170,190,240', .9 * a, .1); L((x0 + x1) / 2, floor - 60, 600, '170,190,240', .7 * a, .05); }

// ---- object 3: the rats, as cached sprites of the daga rat so a hundred can share one frame ----
function ratSpr(x, y, s, o = {}) { const ph = o.ph || 0, f = o.still ? 's' : String(Math.floor((((ph / TAU) % 1) + 1) % 1 * 6)), key = 'rat' + f + (o.cower ? 'c' : '');
  const c = mouseSprite(key, (ox, oy, S_) => rat(ox, oy, S_, o.still ? { t: 0, fore: o.cower ? .9 : .35, dens: 1 } : { t: 0, walk: f * TAU / 6, dens: 1 }), 170);
  const k = s / c.s; g.save(); g.translate(x, y); g.scale((o.dir || 1) * k, k); g.drawImage(c, -c.ox, -c.oy); g.restore();
  if (o.eyes) { const ex = x + (o.dir || 1) * s * .46, ey = y - s * .2; circ(ex, ey, Math.max(1.5, s * .035), `rgba(255,220,180,${o.eyes})`); glow(ex, ey, s * .14, '255,200,150', .35 * o.eyes); } }
// a crowd packed into a region; returns the positions so scenes can pick individuals
function ratCrowd(n, x0, x1, yb, depth, t, o = {}) { const R = []; for (let i = 0; i < n; i++) { const dz = hash(i * 4.1 + (o.seed || 0)), x = lerp(x0, x1, Math.pow(hash(i * 2.3 + (o.seed || 0)), o.bias || 1)), y = yb - dz * depth; R.push({ i, x, y, s: lerp(o.sFar || 70, o.sNear || 110, 1 - dz), dir: hash(i * 7.7) > (o.right === undefined ? .5 : o.right) ? 1 : -1 }); }
  R.sort((a, b) => a.y - b.y); for (const r of R) { if (o.skip && o.skip(r)) continue; const jit = o.shiver ? Math.sin(t * 30 + r.i) * 1.5 * o.shiver : 0; ratSpr(r.x + jit, r.y, r.s, { dir: r.dir, still: !o.walk, ph: t * 8 + r.i, cower: o.cower, eyes: o.eyes }); } return R; }
// ================= SINUSUKAT KA NIYA: grooming, told through the python that measured its owner =================
// long hair spilling over the pillow, for the sleeper (drawn after sleepBed, around its head point)
function longHair(hx, hy, t, o = {}) { g.save(); const sw = Math.sin(t * .6) * 4;
  // a solid fan of hair spread over the pillow behind her crown (the crown points left in the sleeping pose)
  const P = new Path2D(); P.moveTo(hx + 10, hy - 58); P.bezierCurveTo(hx - 80, hy - 120, hx - 200, hy - 90, hx - 250 + sw, hy - 10); P.bezierCurveTo(hx - 270, hy + 40, hx - 200, hy + 70, hx - 120, hy + 52); P.bezierCurveTo(hx - 70, hy + 60, hx - 30, hy + 56, hx + 6, hy + 44); P.bezierCurveTo(hx - 40, hy + 10, hx - 40, hy - 30, hx + 10, hy - 58); P.closePath();
  g.fillStyle = lg(hx - 250, 0, hx, 0, ['#0e0a0a', '#1e1614', '#120c0c']); g.fill(P); g.save(); g.clip(P); g.lineCap = 'round'; for (let k = 0; k < 30; k++) { const yy = hy - 90 + k * 5.5; curve([hx, yy * .3 + hy * .7 - 20], [hx - 120, yy - 10 + sw * .5], [hx - 250, yy + 20], 1.4, k % 3 ? 'rgba(120,100,100,.28)' : 'rgba(0,0,0,.4)'); } g.restore(); g.strokeStyle = INKC; g.lineWidth = 3; g.stroke(P); g.restore(); }
function hairBack(x, y, w, h) { const P = new Path2D(); P.moveTo(x - w * .42, y); P.bezierCurveTo(x - w * .55, y + h * .4, x - w * .5, y + h * .8, x - w * .3, y + h); P.quadraticCurveTo(x, y + h * 1.06, x + w * .3, y + h); P.bezierCurveTo(x + w * .5, y + h * .8, x + w * .55, y + h * .4, x + w * .42, y); P.quadraticCurveTo(x, y - h * .12, x - w * .42, y); P.closePath();
  g.fillStyle = lg(0, y, 0, y + h, ['#1e1614', '#0e0a0a']); g.fill(P); g.save(); g.clip(P); for (let k = 0; k < 14; k++) curve([x - w * .35 + k * w * .05, y], [x - w * .38 + k * w * .055, y + h * .5], [x - w * .3 + k * w * .045, y + h], 1.5, 'rgba(130,110,110,.3)'); g.restore(); g.strokeStyle = INKC; g.lineWidth = 3; g.stroke(P); }
// a yellow measuring tape laid from a to b; k reveals it
function tapeMeasure(a, b, k, t) { if (k <= 0) return; const e = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)], ang = Math.atan2(e[1] - a[1], e[0] - a[0]), L_ = Math.hypot(e[0] - a[0], e[1] - a[1]); g.save(); g.translate(a[0], a[1]); g.rotate(ang);
  cshadow(L_ / 2, 30, L_ / 2, 10, .4); rr(0, -22, L_, 44, 4); fs(lg(0, -22, 0, 22, ['#ffe070', '#f0c030', '#c89a18']), 3, INKC);
  for (let x = 0, i = 0; x < L_ - 4; x += 18, i++) { line([[x, -22], [x, i % 5 ? -12 : 0]], i % 5 ? 2 : 3, '#2a1a08'); if (i % 10 === 0 && x > 0) { g.font = '20px Anton'; g.fillStyle = '#2a1a08'; g.textAlign = 'center'; g.fillText(String(i), x, 16); } }
  rr(L_ - 6, -30, 60, 60, 12); fs(lg(0, -30, 0, 30, ['#e04040', '#a02020']), 4, INKC); circ(L_ + 24, 0, 12, '#f4f0e8'); g.restore(); }
// a phone held up, dark-mode chat; msgs: [{t0, me, s}] appear one by one; o.name, o.typing
function phoneChat(x, y, s, t, msgs, o = {}) { const W_ = 560, H_ = 1000; g.save(); g.translate(x, y); g.scale(s, s); cshadow(0, H_ / 2 + 20, 300, 30, .5);
  rr(-W_ / 2 - 18, -H_ / 2 - 18, W_ + 36, H_ + 36, 64); fs(lg(-W_ / 2, 0, W_ / 2, 0, ['#2a2a30', '#4a4a52', '#1a1a1e']), 5, INKC); rr(-W_ / 2, -H_ / 2, W_, H_, 50); fs('#0e1116', 0);
  g.save(); rr(-W_ / 2, -H_ / 2, W_, H_, 50); g.clip(); g.fillStyle = '#161b22'; g.fillRect(-W_ / 2, -H_ / 2, W_, 150); circ(-W_ / 2 + 80, -H_ / 2 + 95, 34, o.avatar || '#7a5ac8'); txt((o.name || 'M')[0], -W_ / 2 + 80, -H_ / 2 + 97, 34, '#fff');
  g.font = '34px Anton'; g.fillStyle = '#f4f4f8'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(o.name || 'Miguel', -W_ / 2 + 130, -H_ / 2 + 80); g.font = '22px Anton'; g.fillStyle = '#5ad08a'; g.fillText('Active now', -W_ / 2 + 130, -H_ / 2 + 114);
  let yy = -H_ / 2 + 190; const vis = msgs.filter(m => t >= m.t0); const shown = vis.slice(-7);
  for (const m of shown) { const k = back(seg(t, m.t0, m.t0 + .25), 1.8); g.font = '30px Anton'; const lines = []; let cur = ''; for (const w of m.s.split(' ')) { const tr = cur ? cur + ' ' + w : w; if (g.measureText(tr).width > 360) { lines.push(cur); cur = w; } else cur = tr; } lines.push(cur);
    const bw = Math.max(...lines.map(l => g.measureText(l).width)) + 48, bh = lines.length * 40 + 30, bx = m.me ? W_ / 2 - 30 - bw : -W_ / 2 + 30; g.save(); g.translate(bx + bw / 2, yy + bh / 2); g.scale(k, k);
    rr(-bw / 2, -bh / 2, bw, bh, 26); g.fillStyle = m.me ? '#2e6cf6' : (m.red ? '#5a1e24' : '#2a2f38'); g.fill(); g.fillStyle = '#f4f4f8'; g.textAlign = 'left'; lines.forEach((l, i) => g.fillText(l, -bw / 2 + 24, -bh / 2 + 34 + i * 40)); g.restore(); yy += bh + 18; }
  if (o.typing && t > o.typing) { rr(-W_ / 2 + 30, yy, 110, 56, 28); g.fillStyle = '#2a2f38'; g.fill(); for (let k = 0; k < 3; k++) circ(-W_ / 2 + 60 + k * 26, yy + 28, 8, `rgba(220,220,230,${.4 + .6 * Math.max(0, Math.sin(t * 7 - k))})`); }
  g.restore(); rr(-W_ / 2, -H_ / 2, W_, H_, 50); g.strokeStyle = 'rgba(255,255,255,.08)'; g.lineWidth = 3; g.stroke(); g.restore(); L(x, y, 700 * s, '120,160,255', .9, .15); }
// a lock-screen notification card
function notifCard(x, y, k, name, s_, t) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); rr(-400, -90, 800, 180, 34); g.fillStyle = 'rgba(240,242,248,.94)'; g.fill(); circ(-330, -20, 34, '#7a5ac8'); txt(name[0], -330, -18, 34, '#fff');
  g.font = '30px Anton'; g.fillStyle = '#1a1a22'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(name, -280, -40); g.font = '36px Anton'; g.fillText(s_, -280, 14); g.font = '22px Anton'; g.fillStyle = '#7a7a88'; g.fillText('ngayon', 270, -40); g.restore(); }
// friends' photos on a wall; a = how visible each still is
function friendPhoto(x, y, rot, a, seed, t) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(rot); cshadow(6, 120, 120, 12, .4); rr(-110, -130, 220, 250, 4); fs('#f4f0e6', 3, INKC); rr(-92, -112, 184, 170, 2); fs(lg(0, -112, 0, 58, ['#f0b070', '#c86a4a']), 2, INKC);
  for (let i = 0; i < 3; i++) { const px = -50 + i * 50, h = 70 + 10 * hash(seed + i); circ(px, 40 - h, 18, '#2a1a14'); rr(px - 20, 42 - h + 18, 40, h - 10, 12); g.fillStyle = ['#3a5a9a', '#9a3a4a', '#3a8a5a'][(i + seed) % 3]; g.fill(); }
  g.font = '600 28px Caveat'; g.fillStyle = '#2a2a5a'; g.textAlign = 'center'; g.fillText(['barkada', 'pamilya', 'besties', 'outing'][seed % 4], 0, 96); g.restore(); pin(x, y - 118, '#d0262e'); }
function giftBox(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); cshadow(0, 10, 90, 14, .5); rr(-80, -100, 160, 100, 6); fs(lg(0, -100, 0, 0, ['#e04060', '#a02040']), 4, INKC); rr(-90, -126, 180, 34, 6); fs('#e85070', 4, INKC); rr(-12, -126, 24, 126, 2); fs('#f8d060', 2, INKC); for (const sd of [-1, 1]) { ell(sd * 30, -140, 32, 18, sd * .4); fs('#f8d060', 3, INKC); } g.restore(); }
// ================= sunod, part 1: the street at night. A real one-point perspective: the two house fronts and the asphalt
// are painted flat (in metres), then projected column by column / row by row into one world plate, once. =================
const VPX = 540, VPY = 760, FOC = 900, EYE = 1.6, HW = 2.8, Z0 = 2.3, Z1 = 44, PXM = 150, FH = 7;   // eye 1.6 m, street 5.6 m wide
const PW = { ox: 300, oy: 260, w: 1680, h: 2500 };                     // the plate covers world x -300..1380, y -260..2240
const proj = (X, Y, Z) => [VPX + X * FOC / Z, VPY - (Y - EYE) * FOC / Z];
const sc_ = Z => FOC / Z;                                                // screen px per metre at depth Z
const WIN = [];                                                          // lit windows: [X, Y, Z, colour] for the light pass
const rgbA = (r, gg, b) => `rgba(${r},${gg},${b},A)`;

// ---- texture helpers (texture space: x = metres along the street * PXM, y = (FH - height) * PXM) ----
const tx = z => (z - Z0) * PXM, ty = Y => (FH - Y) * PXM, mm = v => v * PXM;
function stains(x, y, w, h, n, seed) { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); for (let i = 0; i < n; i++) { const sx = x + hash(i * 3.7 + seed) * w, sy = y + hash(i * 5.1 + seed) * h * .4, l = h * (.2 + .7 * hash(i * 2.3 + seed)), ww = 3 + 14 * hash(i + seed);
  g.fillStyle = lg(0, sy, 0, sy + l, [`rgba(20,18,12,${.1 + .18 * hash(i * 9 + seed)})`, 'rgba(20,18,12,0)']); g.fillRect(sx, sy, ww, l); } g.restore(); }
function speckle(x, y, w, h, seed) { const n = Math.round(w * h / 90); for (let i = 0; i < n; i++) { const px = x + hash(i * 1.37 + seed) * w, py = y + hash(i * 2.71 + seed) * h, v = hash(i * 7.3 + seed); g.fillStyle = v > .5 ? `rgba(20,18,14,${.12 + .2 * hash(i + seed)})` : `rgba(235,228,210,${.06 + .1 * hash(i * 3)})`; g.fillRect(px, py, 2 + 3 * hash(i * 5), 2 + 2 * hash(i * 9)); } }
function cracks(x, y, w, h, n, seed, col = 'rgba(14,12,10,.7)') { g.save(); g.strokeStyle = col; g.lineCap = 'round'; for (let i = 0; i < n; i++) { let px = x + hash(i * 4.1 + seed) * w, py = y + hash(i * 6.3 + seed) * h; g.lineWidth = 1.2 + 1.5 * hash(i + seed); g.beginPath(); g.moveTo(px, py);
  for (let k = 0; k < 7; k++) { px += (hash(i * 13 + k + seed) - .5) * 40; py += 8 + 22 * hash(i * 17 + k + seed); g.lineTo(px, py); } g.stroke(); } g.restore(); }
// hollow-block fence: rendered blocks, mortar, a cement cap, stains and moss at the foot
function blockWall(x0, x1, h, col, seed) { const y1 = ty(0), y0 = ty(h); g.fillStyle = col; g.fillRect(x0, y0, x1 - x0, y1 - y0);
  const bw = mm(.4), bh = mm(.2); g.strokeStyle = 'rgba(30,26,20,.45)'; g.lineWidth = 2; g.beginPath();
  for (let r = 0, y = y1; y > y0; y -= bh, r++) { g.moveTo(x0, y); g.lineTo(x1, y); for (let x = x0 + (r % 2) * bw / 2; x < x1; x += bw) { g.moveTo(x, y); g.lineTo(x, Math.max(y0, y - bh)); } } g.stroke();
  speckle(x0, y0, x1 - x0, y1 - y0, seed);
  stains(x0, y0, x1 - x0, y1 - y0, Math.round((x1 - x0) / 25), seed); cracks(x0, y0, x1 - x0, y1 - y0, 3, seed);
  g.fillStyle = lg(0, y1 - mm(.35), 0, y1, ['rgba(40,60,30,0)', 'rgba(40,60,30,.55)']); g.fillRect(x0, y1 - mm(.35), x1 - x0, mm(.35));     // moss
  g.fillStyle = '#a8a294'; g.fillRect(x0 - 6, y0 - mm(.08), x1 - x0 + 12, mm(.1)); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x0 - 6, y0 + mm(.02), x1 - x0 + 12, 6); }
// painted house front above the fence: a window with grills (lit or dark), an eave and the corrugated roof edge
function houseFront(x0, x1, yb, yt, col, o, seed, side) { g.fillStyle = col; g.fillRect(x0, ty(yt), x1 - x0, ty(yb) - ty(yt));
  grain(x0, ty(yt), x1 - x0, ty(yb) - ty(yt), Math.round((x1 - x0) * .7), rgbA(30, 26, 20), 1, seed); stains(x0, ty(yt), x1 - x0, ty(yb) - ty(yt), Math.round((x1 - x0) / 30), seed + 3);
  for (const wnd of o.win || []) { const wx0 = x0 + (x1 - x0) * wnd[0], ww = mm(wnd[1]), wy = ty(wnd[2]), wh = mm(wnd[3]);
    g.fillStyle = wnd[4] ? lg(0, wy, 0, wy + wh, ['#ffd88a', '#e8a050', '#a86028']) : '#141820'; g.fillRect(wx0, wy, ww, wh);
    if (wnd[4]) { g.fillStyle = 'rgba(60,30,10,.5)'; g.fillRect(wx0, wy + wh * .55, ww, wh * .45); g.fillStyle = 'rgba(255,240,200,.25)'; g.fillRect(wx0 + ww * .1, wy + 4, ww * .25, wh * .5);    // curtain line, inner glow
      WIN.push([side * HW, wnd[2] + wnd[3] / 2, Z0 + (wx0 + ww / 2) / PXM, wnd[5] || '255,190,110']); }
    g.strokeStyle = '#1c1a16'; g.lineWidth = 5; g.strokeRect(wx0, wy, ww, wh); g.lineWidth = 3; g.beginPath();                                                          // grills
    for (let k = 1; k < 6; k++) { g.moveTo(wx0 + ww * k / 6, wy); g.lineTo(wx0 + ww * k / 6, wy + wh); } for (let k = 1; k < 3; k++) { g.moveTo(wx0, wy + wh * k / 3); g.lineTo(wx0 + ww, wy + wh * k / 3); } g.stroke();
    g.strokeStyle = 'rgba(28,26,22,.8)'; g.lineWidth = 2.5; for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(wx0 + ww * (k + .5) / 6, wy + wh * .5, ww / 14, 0, TAU); g.stroke(); }
    g.fillStyle = '#6e6a60'; g.fillRect(wx0 - 8, wy + wh, ww + 16, 10); }
  const ey = ty(yt); g.fillStyle = '#2a2622'; g.fillRect(x0 - 10, ey - mm(.12), x1 - x0 + 20, mm(.22));                                                                    // eave
  g.fillStyle = '#5a5850'; g.beginPath(); g.moveTo(x0 - 20, ey - mm(.12)); for (let x = x0 - 20; x <= x1 + 20; x += mm(.08)) g.lineTo(x, ey - mm(.12) - (Math.floor((x - x0) / mm(.08)) % 2 ? mm(.05) : 0)); g.lineTo(x1 + 20, ey - mm(.5)); g.lineTo(x0 - 20, ey - mm(.5)); g.closePath(); g.fill();
  stains(x0 - 20, ey - mm(.5), x1 - x0 + 40, mm(.45), 14, seed + 5);   // rust on the roof edge
  g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x0, ey + mm(.1), x1 - x0, mm(.25)); }
// a steel gate: frame, vertical bars, a sheet panel at the bottom, rust, the padlock hasp
function steelGate(x0, x1, h, col, seed) { const y0 = ty(h), y1 = ty(0), w = x1 - x0; g.fillStyle = '#0c0d10'; g.fillRect(x0, y0, w, y1 - y0);
  g.fillStyle = col; g.fillRect(x0, y1 - mm(.9), w, mm(.9)); grain(x0, y1 - mm(.9), w, mm(.9), 260, rgbA(20, 30, 20), 1, seed); stains(x0, y1 - mm(.9), w, mm(.9), 18, seed + 2);
  g.strokeStyle = col; g.lineWidth = mm(.05); g.beginPath(); for (let x = x0 + mm(.12); x < x1; x += mm(.12)) { g.moveTo(x, y0); g.lineTo(x, y1 - mm(.9)); } g.stroke();
  g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 2; g.beginPath(); for (let x = x0 + mm(.12) - mm(.015); x < x1; x += mm(.12)) { g.moveTo(x, y0); g.lineTo(x, y1 - mm(.9)); } g.stroke();
  g.strokeStyle = col; g.lineWidth = mm(.08); g.strokeRect(x0, y0, w, y1 - y0); g.beginPath(); g.moveTo(x0 + w / 2, y0); g.lineTo(x0 + w / 2, y1); g.moveTo(x0, y0 + mm(.35)); g.lineTo(x1, y0 + mm(.35)); g.stroke();
  for (let i = 0; i < 9; i++) { const rx = x0 + hash(i * 3 + seed) * w, ry = y0 + hash(i * 7 + seed) * (y1 - y0); g.fillStyle = lg(0, ry, 0, ry + 60, ['rgba(120,60,20,.55)', 'rgba(120,60,20,0)']); g.fillRect(rx, ry, 4 + 6 * hash(i), 60); } }
function meterBox(x, Y) { const y = ty(Y); rr(x, y, mm(.32), mm(.42), 6); fs('#7c7a70', 3, '#1a1814'); circ(x + mm(.16), y + mm(.16), mm(.09), '#c8d0c8'); circ(x + mm(.16), y + mm(.16), mm(.09), '#1a1814', 2); line([[x + mm(.16), y + mm(.42)], [x + mm(.16), ty(0) + 4]], 5, '#1a1814'); line([[x + mm(.16), y], [x + mm(.16), ty(FH)]], 4, '#141210'); }
function potPlant(x, Y0, s, seed) { const y = ty(Y0); rr(x - mm(.14) * s, y - mm(.3) * s, mm(.28) * s, mm(.3) * s, 4); fs('#8a6a3a', 2, '#1a1410'); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x - mm(.14) * s, y - mm(.12) * s, mm(.28) * s, mm(.12) * s);
  for (let i = 0; i < 16; i++) { const a = -Math.PI / 2 + (hash(i * 3 + seed) - .5) * 2.4, l = mm(.3 + .45 * hash(i * 5 + seed)) * s, bx = x + (hash(i + seed) - .5) * mm(.1) * s, by = y - mm(.28) * s, ex = bx + Math.cos(a) * l, ey = by + Math.sin(a) * l;
    g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(bx + Math.cos(a) * l * .5 + mm(.06), by + Math.sin(a) * l * .5, ex, ey); g.quadraticCurveTo(bx + Math.cos(a) * l * .5 - mm(.06), by + Math.sin(a) * l * .5, bx, by); g.fillStyle = `hsl(${95 + 30 * hash(i + seed)},${30 + 15 * hash(i)}%,${16 + 12 * hash(i * 2 + seed)}%)`; g.fill(); g.strokeStyle = 'rgba(8,12,6,.6)'; g.lineWidth = 1.5; g.stroke(); } }
// the sari-sari store front: a grilled counter window, warm bulb, hanging sachet strips, a hand-painted sign
function storeFront(x0, x1, seed, side) { const w = x1 - x0; blockWall(x0, x1, 1.0, '#8c8676', seed); const wy0 = ty(2.3), wy1 = ty(1.0);
  g.fillStyle = lg(0, wy0, 0, wy1, ['#ffe0a0', '#f0a858', '#a85a26']); g.fillRect(x0 + mm(.1), wy0, w - mm(.2), wy1 - wy0);
  for (let i = 0; i < 26; i++) { const sx = x0 + mm(.2) + (i / 26) * (w - mm(.4)), l = mm(.35 + .4 * hash(i + seed)); for (let k = 0; k < l; k += mm(.07)) { rr(sx, wy0 + mm(.05) + k, mm(.06), mm(.06), 3); g.fillStyle = `hsl(${hash(i * 3) * 360},${55 + 20 * hash(i)}%,${45 + 15 * hash(i * 2)}%)`; g.fill(); } }
  for (let k = 0; k < 4; k++) { rr(x0 + mm(.25) + k * mm(.28), wy1 - mm(.38), mm(.2), mm(.38), 6); g.fillStyle = ['#d8e8f0', '#c83030', '#e8c040', '#3a8a40'][k]; g.globalAlpha = .75; g.fill(); g.globalAlpha = 1; }     // jars on the counter
  g.strokeStyle = '#1a1612'; g.lineWidth = 3; g.beginPath(); for (let x = x0 + mm(.1); x < x1; x += mm(.07)) { g.moveTo(x, wy0); g.lineTo(x, wy1); } for (let y = wy0; y < wy1; y += mm(.07)) { g.moveTo(x0 + mm(.1), y); g.lineTo(x1 - mm(.1), y); } g.stroke();
  rr(x0 - mm(.05), ty(3.0), w + mm(.1), mm(.55), 4); fs('#d8d0b0', 3, '#1a1612'); g.save(); g.font = `bold ${mm(.36)}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#b02a2a'; g.fillText("ALING NENA STORE", x0 + w / 2, ty(2.72)); g.restore();
  stains(x0, ty(3.0), w, mm(.55), 10, seed); houseFront(x0, x1, 3.05, 5.4, '#7a8a82', { win: [[.3, 1.1, 4.8, 1.0, 0]] }, seed + 4, side);
  WIN.push([side * HW, 1.7, Z0 + (x0 + w / 2) / PXM, '255,200,120']); }

// ---- the left and right fronts, painted flat ----
const FAC_W = Math.ceil((Z1 - Z0) * PXM), FAC_H = FH * PXM;
const SEGL = [[2.3, 7.5, 'gate', '#3a5a48', '#c9b79a'], [7.5, 13, 'fence', '#9a9484', '#8aa0a8'], [13, 17.5, 'gate', '#5a3a32', '#d6c8a8'], [17.5, 24, 'fence', '#8a8678', '#a89880'], [24, 30, 'gate', '#2e4a5a', '#b8b0a0'], [30, 44, 'fence', '#857f70', '#9aa49a']];
const SEGR = [[2.3, 8.5, 'fence', '#948e7e', '#b8a890'], [8.5, 14, 'gate', '#4a4a52', '#a8b4b0'], [14, 19, 'store', '', ''], [19, 26, 'fence', '#8e8878', '#c0a888'], [26, 44, 'gate', '#3a4a3a', '#a0a8a0']];
function paintFront(segs, seed, side) { return paint(mk(FAC_W, FAC_H), (w, h) => { segs.forEach((s, i) => { const x0 = tx(s[0]), x1 = tx(s[1]), sd = seed + i * 11;
    if (s[2] === 'store') { storeFront(x0, x1, sd, side); return; }
    houseFront(x0, x1, s[2] === 'gate' ? 2.2 : 2.3, 5.2 + hash(sd) * .9, s[4], { win: [[.18, 1.3, 4.4, 1.1, hash(sd + 1) > .45], [.6, 1.1, 4.4, 1.1, hash(sd + 2) > .7]] }, sd, side);
    if (s[2] === 'gate') { const gx0 = x0 + mm(.6), gx1 = x1 - mm(1.4); blockWall(x0, gx0, 2.2, s[3] === '#5a3a32' ? '#988e7a' : '#928c7c', sd + 1); steelGate(gx0, gx1, 2.1, s[3], sd); blockWall(gx1, x1, 2.2, '#928c7c', sd + 2); meterBox(gx1 + mm(.4), 1.6); potPlant(gx1 + mm(.9), 0, 1.2, sd); }
    else { blockWall(x0, x1, 2.3, s[3], sd); potPlant(x0 + mm(1.2), 0, 1, sd + 3); potPlant(x0 + mm(1.6), 0, .8, sd + 4); if (i % 2) meterBox(x1 - mm(1.4), 1.7); }
    line([[x1 - 2, ty(0)], [x1 - 2, ty(5.6)]], 6, 'rgba(10,9,8,.6)'); });
  g.fillStyle = lg(0, ty(.5), 0, ty(0), ['rgba(0,0,0,0)', 'rgba(0,0,0,.5)']); g.fillRect(0, ty(.5), w, mm(.5)); }); }
const FACL = paintFront(SEGL, 1, -1), FACR = paintFront(SEGR, 50, 1);
// ---- the asphalt, painted flat: x = across (-HW..HW), y = depth ----
const GZ0 = .9, GR = paint(mk(Math.round(2 * HW * PXM), Math.ceil((Z1 - GZ0) * PXM)), (w, h) => { g.fillStyle = '#2c2c30'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 60; i++) { const px = hash(i * 3.1) * w, py = hash(i * 5.7) * h, pw = mm(.6 + 1.4 * hash(i)), ph = mm(.8 + 2 * hash(i * 2)); g.fillStyle = `rgba(${hash(i) > .5 ? '60,60,64' : '18,18,22'},.5)`; g.fillRect(px, py, pw, ph); }     // patches
  const id = g.getImageData(0, 0, w, h), d = id.data; for (let i = 0; i < d.length; i += 4) { const n = (hash(i * .37) - .5) * 34; d[i] += n; d[i + 1] += n; d[i + 2] += n; } g.putImageData(id, 0, 0);        // aggregate
  cracks(0, 0, w, h, 90, 7, 'rgba(8,8,10,.8)');
  for (const sd of [-1, 1]) { const gx = sd < 0 ? 0 : w - mm(.35); g.fillStyle = '#5a5850'; g.fillRect(gx, 0, mm(.35), h); g.fillStyle = '#0a0a0c'; g.fillRect(sd < 0 ? mm(.28) : w - mm(.35), 0, mm(.07), h);
    for (let y = 0; y < h; y += mm(6)) { g.fillStyle = '#1a1a1c'; g.fillRect(gx + 4, y, mm(.35) - 8, mm(.6)); g.strokeStyle = '#4a4a48'; g.lineWidth = 3; for (let k = 0; k < mm(.6); k += 12) { g.beginPath(); g.moveTo(gx + 6, y + k); g.lineTo(gx + mm(.35) - 6, y + k); g.stroke(); } } }   // gutters and grates
  for (let y = mm(1); y < h; y += mm(4)) { g.fillStyle = 'rgba(210,200,170,.28)'; g.fillRect(w / 2 - 6, y, 12, mm(1.6)); } });
// puddles, in the same flat ground space; reflections show only here
const PUD = [[-.9, 4.2, 1.1, .5], [.6, 6.5, 1.3, .7], [-1.6, 9, .9, .5], [1.2, 11, 1.4, .6], [-.3, 15, 1.6, .7], [.9, 21, 1.2, .6], [-1.2, 27, 1.5, .6]];

// ---- project everything into one world plate ----
const PLATE = paint(mk(PW.w, PW.h), (w, h) => { g.translate(PW.ox, PW.oy);
  g.fillStyle = lg(0, -PW.oy, 0, VPY, ['#0a0c16', '#161a2a']); g.fillRect(-PW.ox, -PW.oy, w, h);
  for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(60,64,90,${.08 + .06 * hash(i)})`; ell(-200 + hash(i * 3) * 1500, -100 + hash(i * 5) * 600, 300 + 200 * hash(i), 60 + 40 * hash(i * 2)); g.fill(); }       // cloud banks lit by the city
  for (let sx = -PW.ox; sx < VPX - 2; sx += 2) { const z = HW * FOC / (VPX - sx), z2 = HW * FOC / (VPX - sx - 2); if (z < Z0 || z > Z1) continue; const [, y0] = proj(-HW, FH, z), [, y1] = proj(-HW, 0, z); g.drawImage(FACL, tx(z), 0, Math.max(1, (z2 - z) * PXM), FAC_H, sx, y0, 2.6, y1 - y0); }
  for (let sx = VPX + 2; sx < w - PW.ox; sx += 2) { const z = HW * FOC / (sx - VPX), z2 = HW * FOC / (sx + 2 - VPX); if (z < Z0 || z > Z1) continue; const [, y0] = proj(HW, FH, z), [, y1] = proj(HW, 0, z); g.drawImage(FACR, tx(z2), 0, Math.max(1, (z - z2) * PXM), FAC_H, sx, y0, 2.6, y1 - y0); }
  for (let sy = VPY + 1; sy < h - PW.oy; sy += 2) { const z = EYE * FOC / (sy - VPY), z2 = EYE * FOC / (sy + 2 - VPY); if (z > Z1 || z < GZ0) continue; const [xl] = proj(-HW, 0, z), [xr] = proj(HW, 0, z), v = (z - GZ0) * PXM;
    g.drawImage(GR, 0, v, GR.width, Math.max(1, (z - z2) * PXM), xl, sy, xr - xl, 2.6); }
  // the far end: the street bends away into the dark; a far lamp
  
  // puddles: smooth dark water with a slight sky sheen
  for (const p of PUD) { g.beginPath(); for (let k = 0; k <= 24; k++) { const a = k / 24 * TAU, X = p[0] + Math.cos(a) * p[2] * (1 + .15 * Math.sin(a * 3 + p[1])), Z = p[1] + Math.sin(a) * p[3] * (1 + .2 * Math.cos(a * 2 + p[0])), [x, y] = proj(X, 0, Z); k ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); g.filter = 'blur(3px)'; g.fillStyle = 'rgba(16,18,26,.6)'; g.fill(); g.filter = 'none'; g.strokeStyle = 'rgba(150,150,160,.14)'; g.lineWidth = 1.5; g.stroke(); }
});
const PUDMASK = paint(mk(PW.w, PW.h), (w, h) => { g.translate(PW.ox, PW.oy); g.fillStyle = '#fff';
  for (const p of PUD) { g.beginPath(); for (let k = 0; k <= 24; k++) { const a = k / 24 * TAU, X = p[0] + Math.cos(a) * p[2] * (1 + .15 * Math.sin(a * 3 + p[1])), Z = p[1] + Math.sin(a) * p[3] * (1 + .2 * Math.cos(a * 2 + p[0])), [x, y] = proj(X, 0, Z); k ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); g.fill(); }
  g.globalCompositeOperation = 'source-over'; g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(-PW.ox, VPY, w, h); });       // the whole wet road reflects a little
const REFL = mk(PW.w / 2, PW.h / 2), RG = REFL.getContext('2d');
// a soft ellipse, painted once per colour: what blur(6px) on a filled ellipse looked like
const BLOBS = {}; function blobOf(col) { return BLOBS[col] || (BLOBS[col] = paint(mk(64, 64), (w, h) => { g.fillStyle = rg(32, 32, 0, 32, [`rgba(${col},1)`, `rgba(${col},.85)`, `rgba(${col},.35)`, `rgba(${col},0)`]); g.fillRect(0, 0, 64, 64); })); }

// ---- the concrete post, the sodium lamp, the wires ----
const POLE = { X: -2.35, Z: 8.5 }, LAMPP = { X: -.9, Y: 6.1, Z: 8.5 };
function polePlate() { const [bx, by] = proj(POLE.X, 0, POLE.Z), [, ty_] = proj(POLE.X, 9.5, POLE.Z), s = sc_(POLE.Z), pw = .28 * s;
  g.save(); rr(bx - pw / 2, ty_, pw, by - ty_, 4); g.fillStyle = lg(bx - pw / 2, 0, bx + pw / 2, 0, ['#4a4844', '#8a8678', '#5a5852', '#2a2826']); g.fill();
  g.save(); g.clip(); grain(bx - pw / 2, ty_, pw, by - ty_, 300, rgbA(20, 18, 14), 1, 4); stains(bx - pw / 2, ty_, pw, by - ty_, 18, 9); for (let y = ty_ + 40; y < by; y += 26) { g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(bx - pw / 2, y, pw, 2); } g.restore();
  g.strokeStyle = '#141210'; g.lineWidth = 3; g.stroke();
  for (let k = 0; k < 7; k++) { const py = lerp(by - s * 1.2, by - s * 2.4, k / 6); rr(bx - pw / 2 - 2, py, pw + 4, s * .1, 2); fs(['#d8d0c0', '#c84030', '#e8d040'][k % 3], 2, '#141210'); }       // posters, half torn
  const [lx, ly] = proj(LAMPP.X, LAMPP.Y, LAMPP.Z), [ax, ay] = proj(POLE.X, 6.5, POLE.Z);
  line([[ax, ay], [lx - 20, ly - 26], [lx, ly - 18]], 14, '#1c1a18'); line([[ax, ay - 3], [lx - 20, ly - 29]], 4, 'rgba(160,150,130,.5)');
  g.save(); g.translate(lx, ly); ell(0, 0, 58, 20); fs(lg(0, -20, 0, 20, ['#3a3834', '#1a1816']), 3, '#0a0908'); ell(0, 12, 44, 11); g.fillStyle = '#fff3c0'; g.fill(); g.restore();
  const [cx_, cy_] = proj(POLE.X, 8.2, POLE.Z); rr(cx_ + 14, cy_, 46, 90, 8); fs(lg(cx_ + 14, 0, cx_ + 60, 0, ['#6a6a64', '#3a3a36']), 3, '#0a0908');                                // transformer can
  // wires: sagging spans to posts further down and across, a tangle at the post
  const tops = [[-2.35, 9, 8.5], [-2.35, 8.6, 8.5], [-2.35, 8.2, 8.5]], far = [[-2.35, 9, 26], [-2.35, 8.6, 26], [2.4, 8.4, 30], [2.4, 7.6, 16]];
  g.lineCap = 'round'; for (const a of tops) for (const b of far) { const [x0, y0] = proj(...a), [x1, y1] = proj(...b), sag = 40 + 30 * hash(x1); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1); g.strokeStyle = '#08080a'; g.lineWidth = 2.5; g.stroke(); }
  for (const b of [[2.4, 8.4, 4], [2.4, 7.6, 3]]) { const [x0, y0] = proj(-2.35, 8.4, 8.5), [x1, y1] = proj(...b); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + 70, x1, y1); g.strokeStyle = '#08080a'; g.lineWidth = 4; g.stroke(); }
  for (let k = 0; k < 8; k++) { const [x0, y0] = proj(-2.35, 8 + hash(k) * 1.2, 8.5); g.beginPath(); g.moveTo(x0, y0); g.bezierCurveTo(x0 + 60 * (hash(k * 3) - .2), y0 + 40, x0 - 30, y0 + 60 * hash(k * 5), x0 + 20 * hash(k), y0 + 90); g.strokeStyle = '#0a0a0c'; g.lineWidth = 2; g.stroke(); }       // the tangle
  g.restore(); }
paint(PLATE, () => { g.setTransform(1, 0, 0, 1, PW.ox, PW.oy); polePlate(); fogEnd(); });

// the far end dissolves into fog and dark, no hard wall
function fogEnd() { for (let k = 0; k < 14; k++) { const z = lerp(16, Z1, k / 13), [xl, yt] = proj(-HW - .2, 7.5, z), [xr, yb] = proj(HW + .2, 0, z); g.fillStyle = `rgba(10,12,20,${.09 + .05 * k / 13})`; g.fillRect(xl, yt, xr - xl, yb - yt); }
  const [cx, cy] = proj(0, 2, Z1); g.fillStyle = rg(cx, cy, 0, 260, ['rgba(8,9,14,1)', 'rgba(8,9,14,.8)', 'rgba(8,9,14,0)']); g.fillRect(cx - 260, cy - 260, 520, 520); }
// ---- per frame: the plate, wet reflections, drizzle, lamp + window lights ----
function streetSet(t, o = {}) { const k = o.lamp === undefined ? flick(t) : o.lamp;
  g.drawImage(PLATE, -PW.ox, -PW.oy);
  // reflections: the lamp and the lit windows smeared down the wet road, only on wet ground
  // half resolution, soft pre-made blobs instead of a blur filter per stroke (the blur filter cost ~25 s a frame)
  RG.setTransform(1, 0, 0, 1, 0, 0); RG.globalCompositeOperation = 'source-over'; RG.clearRect(0, 0, REFL.width, REFL.height); RG.setTransform(.5, 0, 0, .5, PW.ox * .5, PW.oy * .5);
  const streak = (X, Y, Z, col, a, wd) => { const [x, y] = proj(X, Y, Z), [, yg] = proj(X, 0, Z), len = Math.min(1400, (yg - y) * 1.6 + 200), B = blobOf(col);
    for (let i = 0; i < 10; i++) { const yy = yg + len * i / 10, wv = Math.sin(t * 2.3 + i * 1.3) * 6 * (1 + i * .3), ww = wd * (1 - i / 14) + 14, hh = len / 9 + 14; RG.globalAlpha = Math.min(1, a * (1 - i / 11)); RG.drawImage(B, x + wv - ww / 2, yy + len / 20 - hh / 2, ww, hh); } RG.globalAlpha = 1; };
  streak(LAMPP.X, LAMPP.Y, LAMPP.Z, '255,214,150', .85 * k, 90);
  for (const w_ of WIN) if (w_[2] < 30) streak(w_[0] * .97, w_[1], w_[2], w_[3], .5, 40 * sc_(w_[2]) / 60);
  RG.setTransform(1, 0, 0, 1, 0, 0); RG.globalCompositeOperation = 'destination-in'; RG.drawImage(PUDMASK, 0, 0, REFL.width, REFL.height);
  g.save(); g.globalCompositeOperation = 'screen'; g.drawImage(REFL, -PW.ox, -PW.oy, PW.w, PW.h); g.restore();
  // lights for the light pass
  const [lx, ly] = proj(LAMPP.X, LAMPP.Y, LAMPP.Z), [px, py] = proj(LAMPP.X + .4, 0, LAMPP.Z + .5);
  L(lx, ly + 20, 300, '255,214,150', k, .4 * k); L(px, py, 480, null, .95 * k); L(px, py + 300, 560, null, .45 * k); L(px - 120, py - 300, 420, null, .5 * k);
  for (const w_ of WIN) { const [x, y] = proj(w_[0] * .99, w_[1], w_[2]), r = 1.6 * sc_(w_[2]); L(x, y, Math.max(40, r), w_[3], .8, .22); }
  if (o.rain !== 0) drizzle(t, lx, ly, o.rain || 1);
}
// drizzle: only the drops inside the lamp's cone catch light
function drizzle(t, lx, ly, a = 1) { g.save(); g.lineCap = 'round'; for (let i = 0; i < 260; i++) { const sx = lx + (hash(i * 3.3) - .5) * 900, p = (hash(i * 5.7) + t * (1.1 + .5 * hash(i))) % 1, sy = ly - 100 + p * 1500, d = Math.hypot(sx - lx, (sy - ly) * .55), v = clamp(1 - d / 520);
  if (v <= 0) continue; g.strokeStyle = `rgba(255,230,190,${.42 * v * a})`; g.lineWidth = 1.4 + hash(i) * 1.2; g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx - 4, sy + 26 + 20 * hash(i * 2)); g.stroke(); } g.restore(); }
// ================= sunod, part 2: the two walkers. Backlit silhouettes (no faces), a warm rim where the lamp catches the edge,
// fabric folds as faint strokes inside, and a long shadow thrown across the wet road. Units: metres, origin at the feet, y up = negative. =================
const FIG = mk(900, 1500), FG = FIG.getContext('2d'), RIM = mk(900, 1500), RMG = RIM.getContext('2d');
// one smooth limb as a tapered capsule through 3 points
function capsule(c, P, w0, w1) { const n = P.length, L_ = [], R_ = []; for (let i = 0; i < n; i++) { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d, w = lerp(w0, w1, i / (n - 1)) / 2; L_.push([P[i][0] + nx * w, P[i][1] + ny * w]); R_.unshift([P[i][0] - nx * w, P[i][1] - ny * w]); }
  c.beginPath(); c.moveTo(...L_[0]); for (let i = 1; i < n; i++) c.lineTo(...L_[i]); c.arc(P[n - 1][0], P[n - 1][1], w1 / 2, 0, TAU); c.lineTo(...R_[0]); for (let i = 1; i < n; i++) c.lineTo(...R_[i]); c.arc(P[0][0], P[0][1], w0 / 2, 0, TAU); c.fill(); }
// the walker's pose: front view (toward camera) or back view; ph = walk phase, st = 0 standing .. 1 striding
function walkPose(ph, st, h) { const sw = Math.sin(ph) * st, k = h / 1.62, bob = -.022 * Math.abs(Math.cos(ph)) * st * k;
  const hip = [0, -.9 * k + bob], legs = [-1, 1].map(sd => { const f = sd * sw, lift = Math.max(0, -f) * .09 * k; return { hip: [sd * .085 * k, hip[1]], knee: [sd * .09 * k, (-.48 + lift * .6) * k + bob * .5], foot: [sd * .095 * k, -lift + f * .035 * k], fwd: f }; });
  const arms = [-1, 1].map(sd => { const f = -sd * sw; return { sh: [sd * .19 * k, -1.31 * k + bob], el: [sd * .215 * k, (-1.07 + f * .02) * k + bob], hand: [sd * (.22 + .02 * f) * k, (-.84 + f * .05) * k + bob], fwd: f }; });
  return { k, bob, hip, legs, arms }; }
// closed smooth outline: chaikin on a closed ring
function ring(c, P, n = 3) { let Q = P.concat([P[0]]); for (let k = 0; k < n; k++) { const R = []; for (let i = 0; i < Q.length - 1; i++) { R.push([Q[i][0] * .75 + Q[i + 1][0] * .25, Q[i][1] * .75 + Q[i + 1][1] * .25], [Q[i][0] * .25 + Q[i + 1][0] * .75, Q[i][1] * .25 + Q[i + 1][1] * .75]); } R.push(R[0]); Q = R; }
  c.beginPath(); Q.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fill(); }
// a leg contour (one side), from crotch down the inside, round the shoe, up the outside to the hip. sd = -1 left, 1 right
function legRing(sd, P, l, W) { const k = P.k, b = P.bob, f = l.fwd, lift = Math.max(0, -f), dy = (y, w) => y * k + b * (1 - w) + (f * .035 - lift * .07) * k * w, dx = (x, w) => sd * x * k + sd * lift * .01 * k * w;
  const toe = .1 + .02 * f;
  return [[dx(.005, 0), dy(-.745, 0)], [dx(W.in1, .3), dy(-.6, .3)], [dx(W.knI, .55), dy(-.46, .55)], [dx(W.knI - .005, .7), dy(-.3, .7)], [dx(.04, .92), dy(-.085, .92)], [dx(.03, 1), dy(-.03, 1)],
    [dx(.03, 1), dy(.005, 1)], [dx(toe, 1), dy(.01 + .01 * f, 1)], [dx(toe + .02, 1), dy(-.035, 1)], [dx(.085, .95), dy(-.07, .95)], [dx(W.calf, .75), dy(-.27, .75)], [dx(W.knO, .55), dy(-.46, .55)], [dx(W.th, .25), dy(-.68, .25)], [dx(W.hip, .05), dy(-.84, .05)]]; }
function armRing(sd, P, a, W) { const k = P.k, b = P.bob, f = a.fwd, sx = sd * W.sh, sy = -1.31, rot = -sd * .05 + f * .0, swing = f;
  const R = (x, y, w) => { const yy = sy + (y - sy) * (1 - .12 * Math.abs(swing) * w) - swing * .045 * w; return [sd * x * k, yy * k + b]; };
  return [R(W.sh - .02, -1.345, 0), R(W.sh + .035, -1.29, .1), R(W.sh + .04, -1.16, .4), R(W.sh + .045, -1.06, .6), R(W.sh + .04, -.94, .85), R(W.sh + .045, -.86, 1), R(W.sh + .02, -.8, 1.05), R(W.sh - .02, -.81, 1.05), R(W.sh - .025, -.88, 1), R(W.sh - .02, -.98, .8), R(W.sh - .025, -1.08, .6), R(W.sh - .04, -1.2, .3)]; }
// woman: jeans, a fitted shirt, a low ponytail, a tote bag on the right shoulder
const WWO = { in1: .03, knI: .035, calf: .1, knO: .105, th: .155, hip: .17, sh: .205 };
function womanParts(c, P, o = {}) { const k = P.k, b = P.bob;
  for (const sd of [-1, 1]) ring(c, legRing(sd, P, P.legs[sd < 0 ? 0 : 1], WWO), 3);
  const T = (x, y) => [x * k, y * k + b]; ring(c, [T(0, -1.37), T(.06, -1.365), T(.14, -1.35), T(.19, -1.315), T(.175, -1.22), T(.165, -1.13), T(.128, -1.02), T(.15, -.93), T(.175, -.84), T(.15, -.76), T(0, -.745), T(-.15, -.76), T(-.175, -.84), T(-.15, -.93), T(-.128, -1.02), T(-.165, -1.13), T(-.175, -1.22), T(-.19, -1.315), T(-.14, -1.35), T(-.06, -1.365)], 3);
  for (const sd of [-1, 1]) { const ao = o.armOverride && o.armOverride[sd < 0 ? 0 : 1]; if (ao) { ring(c, ao, 2); continue; } ring(c, armRing(sd, P, P.arms[sd < 0 ? 0 : 1], WWO), 3); }
  ring(c, [T(-.034, -1.33), T(.034, -1.33), T(.036, -1.42), T(-.036, -1.42)], 1);
  ring(c, [T(0, -1.632), T(.06, -1.618), T(.092, -1.57), T(.09, -1.5), T(.07, -1.44), T(.03, -1.405), T(0, -1.4), T(-.03, -1.405), T(-.07, -1.44), T(-.09, -1.5), T(-.092, -1.57), T(-.06, -1.618)], 3);   // head + hair
  const pt = Math.sin((o.t || 0) * 4.6) * .015; ring(c, [T(.06, -1.52), T(.1 + pt, -1.47), T(.105 + pt * 2, -1.38), T(.085 + pt * 2.4, -1.3), T(.07 + pt, -1.39), T(.05, -1.47)], 3);                     // ponytail
  ring(c, [T(.11, -1.345), T(.125, -1.345), T(.215, -1.03), T(.2, -1.02)], 1);                                                                                                                       // strap
  ring(c, [T(.2, -1.06), T(.33, -1.045), T(.345, -.78), T(.205, -.79)], 1); }                                                                                                                  // tote
// the follower: broad, hooded, hands in the front pocket, heavy jeans
const WMO = { in1: .04, knI: .045, calf: .115, knO: .12, th: .175, hip: .19, sh: .245 };
function manParts(c, P, o = {}) { const k = P.k, b = P.bob, T = (x, y) => [x * k, y * k + b];
  for (const sd of [-1, 1]) ring(c, legRing(sd, P, P.legs[sd < 0 ? 0 : 1], WMO), 3);
  ring(c, [T(0, -1.38), T(.1, -1.385), T(.21, -1.35), T(.255, -1.29), T(.245, -1.12), T(.225, -.95), T(.22, -.8), T(.2, -.74), T(0, -.73), T(-.2, -.74), T(-.22, -.8), T(-.225, -.95), T(-.245, -1.12), T(-.255, -1.29), T(-.21, -1.35), T(-.1, -1.385)], 3);
  for (const sd of [-1, 1]) ring(c, [T(sd * .2, -1.34), T(sd * .275, -1.28), T(sd * .29, -1.12), T(sd * .27, -1.02), T(sd * .14, -.93), T(sd * .08, -.92), T(sd * .08, -.97), T(sd * .2, -1.06), T(sd * .21, -1.2)], 3);
  if (o.cap) { ring(c, [T(0, -1.7), T(.075, -1.68), T(.098, -1.6), T(.092, -1.5), T(.06, -1.43), T(.05, -1.37), T(-.05, -1.37), T(-.06, -1.43), T(-.092, -1.5), T(-.098, -1.6), T(-.075, -1.68)], 3);       // head and neck, short hair
    ring(c, [T(-.105, -1.62), T(-.1, -1.7), T(-.06, -1.77), T(0, -1.785), T(.06, -1.77), T(.1, -1.7), T(.105, -1.62), T(.17 * o.cap, -1.615), T(.17 * o.cap, -1.6), T(-.105, -1.6)], 2); return; }   // cap; o.cap = brim direction (1 right, -1 left, 0 seen from behind)
  ring(c, [T(0, -1.79), T(.07, -1.77), T(.125, -1.69), T(.135, -1.56), T(.15, -1.43), T(.1, -1.37), T(0, -1.36), T(-.1, -1.37), T(-.15, -1.43), T(-.135, -1.56), T(-.125, -1.69), T(-.07, -1.77)], 3); }   // hood
// folds and seams: faint strokes inside the silhouette so it is cloth, not a cut-out
function figFolds(c, P, kind) { const k = P.k, b = P.bob; c.save(); c.globalCompositeOperation = 'source-atop'; c.lineCap = 'round';
  c.strokeStyle = 'rgba(70,64,84,.55)'; c.lineWidth = Math.max(1.2 / c._s, .005 * k);
  const st = (pts) => { c.beginPath(); c.moveTo(...pts[0]); c.quadraticCurveTo(...pts[1], ...pts[2]); c.stroke(); };
  for (const l of P.legs) { st([[l.hip[0] - .02 * k, l.hip[1] + .05 * k], [l.knee[0] + .02 * k, l.knee[1] - .12 * k], [l.knee[0], l.knee[1]]]); st([[l.knee[0] - .03 * k, l.knee[1] + .02 * k], [l.knee[0] + .02 * k, l.knee[1] + .06 * k], [l.knee[0] + .03 * k, l.knee[1] + .02 * k]]); }
  for (let i = 0; i < 4; i++) { const x0 = (-.11 + i * .075 + .02 * hash(i)) * k, y0 = (-1.25 + .08 * hash(i * 3)) * k + b; st([[x0, y0], [x0 + .03 * k, y0 + .1 * k], [x0 + .01 * k, y0 + (.16 + .08 * hash(i * 5)) * k]]); }
  if (kind === 'man') { st([[-.12 * k, -1.0 * k + b], [0, -.96 * k + b], [.12 * k, -1.0 * k + b]]); st([[-.06 * k, -1.62 * k + b], [-.1 * k, -1.5 * k + b], [-.08 * k, -1.38 * k + b]]); }
  c.restore(); }
// draw a walker at ground point (X, Z); returns its screen box for the rim pass. o.back = seen from behind
function walker(kind, X, Z, t, o = {}) { const [fx, fy] = proj(X, 0, Z); return figAt(kind, fx, fy, sc_(Z) * (o.zs || 1), t, o); }
// a walker in screen space: feet at (fx, fy), s = px per metre
function figAt(kind, fx, fy, s, t, o = {}) { const h = kind === 'man' ? 1.66 : 1.6, P = walkPose(o.ph === undefined ? t * 7.2 : o.ph, o.st === undefined ? 1 : o.st, h);
  const ps = Math.min(s, 520), cw = Math.ceil(.9 * ps), ch = Math.ceil(2 * ps), ox = cw / 2, oy = ch - .05 * ps;
  FIG.width = cw; FIG.height = ch; RIM.width = cw; RIM.height = ch;
  const parts = kind === 'man' ? manParts : womanParts;
  FG.setTransform(ps, 0, 0, ps, ox, oy); FG._s = ps; FG.fillStyle = o.col || '#0e0c12'; parts(FG, P, { t, ...o }); figFolds(FG, P, kind);
  RMG.setTransform(ps, 0, 0, ps, ox, oy); RMG.fillStyle = `rgba(${o.rimc || '255,206,140'},1)`; parts(RMG, P, { t, ...o });
  RMG.globalCompositeOperation = 'destination-out'; RMG.setTransform(ps * .955, 0, 0, ps * .99, ox + (o.rimx || 0) * ps, oy + .014 * ps); RMG.fillStyle = '#000'; parts(RMG, P, { t, ...o }); RMG.globalCompositeOperation = 'destination-in'; RMG.setTransform(1, 0, 0, 1, 0, 0); RMG.fillStyle = lg(0, oy - 1.75 * ps, 0, oy, ['rgba(0,0,0,1)', 'rgba(0,0,0,.55)', 'rgba(0,0,0,.12)', 'rgba(0,0,0,0)']); RMG.fillRect(0, 0, cw, ch); RMG.globalCompositeOperation = 'source-over';
  const sk = s / ps; if (o.shadow !== false) cshadow(fx, fy, .3 * s, .07 * s, .7);
  g.drawImage(FIG, fx - ox * sk, fy - oy * sk, cw * sk, ch * sk);
  const rc = RIMPOOL[o.slot || 0] || (RIMPOOL[o.slot || 0] = mk(10, 10)); rc.width = cw; rc.height = ch; rc.getContext('2d').drawImage(RIM, 0, 0);
  return { x: fx - ox * sk, y: fy - oy * sk, w: cw * sk, h: ch * sk, rim: rc, P, s }; }
const RIMPOOL = [];
// the rim pass, after the light pass, so the edge glows
function rimLight(box, a = 1) { if (!box || a <= 0) return; g.save(); g.globalAlpha = a; g.globalCompositeOperation = 'screen'; g.filter = 'blur(1.2px)'; g.drawImage(box.rim, box.x, box.y, box.w, box.h); g.filter = 'none'; g.globalAlpha = a * .4; g.filter = 'blur(10px)'; g.drawImage(box.rim, box.x, box.y, box.w, box.h); g.restore(); }
// a long shadow thrown from a low light lt = {X, Y, Z} across the ground: the silhouette, sheared so its feet stay put and its head lands on the road
function longShadow(kind, X, Z, t, lt, o = {}) { const h = kind === 'man' ? 1.66 : 1.6, f = lt.Y / Math.max(.3, lt.Y - h), HX = lt.X + (X - lt.X) * f, HZ = Math.max(o.minZ || 1.1, lt.Z + (Z - lt.Z) * f);
  const P = walkPose(o.ph === undefined ? t * 7.2 : o.ph, o.st === undefined ? 1 : o.st, h), parts = kind === 'man' ? manParts : womanParts, q = 380 / h;
  FIG.width = 400; FIG.height = 820; FG.setTransform(q, 0, 0, q, 200, 780); FG.fillStyle = '#000'; parts(FG, P, { t, ...o });
  const [fx, fy] = proj(X, 0, Z), [hx, hy] = proj(HX, 0, HZ), ux = hx - fx, uy = hy - fy;
  SHB.width = 400; SHB.height = 820; const sb = SHB.getContext('2d'); sb.filter = `blur(${o.blur || 4}px)`; sb.drawImage(FIG, 0, 0);   // blur once in the small canvas, not on the sheared draw
  g.save(); g.globalAlpha = o.a === undefined ? .85 : o.a; g.transform(sc_(Z) / q, 0, -ux / 380, -uy / 380, fx, fy); g.drawImage(SHB, -200, -780); g.restore(); }
const SHB = mk(400, 820);
// ================= sunod, part 3: the gate. Seen from inside the yard: wet steel bars, a brass padlock on the hasp,
// her hand reaching through the bars with the key. Screen space, drawn like a plate: base tone, texture, shade, lamp catch, edge. =================
const GSK = { hi: '#e8c6a2', mid: '#c89a76', lo: '#8a6248', ink: '#22140c' };
// a wet painted steel bar: chipped green paint, rust blooms, a highlight down the lit edge, drops running down
function wetBar(x, y0, y1, w, t, seed) { g.save(); rr(x - w / 2, y0, w, y1 - y0, w * .2); const P = new Path2D(); P.roundRect(x - w / 2, y0, w, y1 - y0, w * .2);
  g.fillStyle = lg(x - w / 2, 0, x + w / 2, 0, ['#1a2a22', '#3a5a48', '#2a4436', '#0c1410']); g.fill(P); g.save(); g.clip(P);
  for (let i = 0; i < 26; i++) { const ry = y0 + hash(i * 3.1 + seed) * (y1 - y0), rh = 12 + 60 * hash(i * 5.3 + seed), rx = x - w / 2 + hash(i * 7.7 + seed) * w * .8; g.fillStyle = `rgba(${120 + 40 * hash(i)},${60 + 20 * hash(i * 2)},24,${.35 + .3 * hash(i * 4 + seed)})`; ell(rx, ry, w * (.12 + .2 * hash(i * 9 + seed)), rh / 2); g.fill(); }   // rust where paint chipped
  grain(x - w / 2, y0, w, y1 - y0, Math.round((y1 - y0) / 4), 'rgba(10,16,12,A)', 1, seed);
  g.fillStyle = lg(x - w / 2, 0, x + w / 2, 0, ['rgba(255,214,160,0)', 'rgba(255,214,160,.0)', 'rgba(255,226,180,.55)', 'rgba(255,214,160,0)']); g.fillRect(x - w / 2, y0, w, y1 - y0);                      // the lamp catches the right edge
  for (let i = 0; i < 4; i++) { const p = (hash(i * 2.3 + seed) + t * (.08 + .06 * hash(i + seed))) % 1, dy = y0 + p * (y1 - y0), dx = x + (hash(i * 4.4 + seed) - .3) * w * .5;                            // drops sliding down
    line([[dx, dy - 40], [dx, dy]], 2, 'rgba(230,240,235,.25)'); circ(dx, dy, w * .09, 'rgba(220,235,230,.7)'); circ(dx - w * .03, dy - w * .03, w * .03, 'rgba(255,255,255,.9)'); }
  g.restore(); g.strokeStyle = '#05080a'; g.lineWidth = 3; g.stroke(P); g.restore(); }
// a welded hasp plate with a round hole
function haspPlate(x, y, w, h, rot) { g.save(); g.translate(x, y); g.rotate(rot); rr(-w / 2, -h / 2, w, h, 6); fs(lg(0, -h / 2, 0, h / 2, ['#4a5a50', '#26302a', '#121814']), 3, '#05080a');
  g.save(); rr(-w / 2, -h / 2, w, h, 6); g.clip(); grain(-w / 2, -h / 2, w, h, 80, 'rgba(120,60,24,A)', 0, x); g.restore(); circ(w * .22, 0, h * .2, '#05070a'); circ(w * .22, 0, h * .2, 'rgba(255,220,170,.4)', 2); g.restore(); }
// the brass padlock: body, worn edges, keyhole, a steel shackle; o.open lifts the shackle
function padlock(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); const op = o.open || 0;
  // shackle: polished steel U
  const sh = new Path2D(); sh.moveTo(-58, -40 - op * 50); sh.lineTo(-58, -150 - op * 50); sh.arc(0, -150 - op * 50, 58, Math.PI, 0); sh.lineTo(58, -40 - (op > .2 ? op * 50 : 0));
  g.lineCap = 'butt'; g.strokeStyle = '#05070a'; g.lineWidth = 34; g.stroke(sh); g.strokeStyle = lg(-60, 0, 60, 0, ['#3a3e44', '#c8ccd0', '#6a6e74', '#e8ecf0', '#4a4e54']); g.lineWidth = 26; g.stroke(sh);
  g.strokeStyle = 'rgba(255,240,210,.7)'; g.lineWidth = 4; g.beginPath(); g.arc(0, -150 - op * 50, 50, Math.PI * 1.15, Math.PI * 1.6); g.stroke();
  // body
  const B = new Path2D(); B.roundRect(-92, -56, 184, 200, 26); g.fillStyle = lg(-92, 0, 92, 0, ['#5a3a10', '#c8962e', '#f0c860', '#b8862a', '#4a300c']); g.fill(B);
  g.save(); g.clip(B); grain(-92, -56, 184, 200, 220, 'rgba(60,34,6,A)', 1, 7); grain(-92, -56, 184, 200, 90, 'rgba(255,240,190,A)', 0, 3);       // brushed brass, scratches
  for (let i = 0; i < 14; i++) { const a = hash(i * 3.3) * 160 - 80, b_ = hash(i * 5.5) * 180 - 50; line([[a, b_], [a + 20 + 30 * hash(i), b_ + (hash(i * 7) - .5) * 14]], 1.5, 'rgba(255,246,210,.5)'); }
  g.fillStyle = lg(0, -56, 0, 144, ['rgba(255,240,200,.5)', 'rgba(255,240,200,0)', 'rgba(0,0,0,0)', 'rgba(20,10,0,.55)']); g.fillRect(-92, -56, 184, 200);
  g.fillStyle = 'rgba(30,60,40,.35)'; ell(-60, 120, 40, 22); g.fill(); ell(70, 100, 26, 30); g.fill();                                                                                    // verdigris at the bottom
  for (let i = 0; i < 9; i++) { const dx = -70 + hash(i * 4.1) * 140, dy = -40 + hash(i * 6.7) * 170; circ(dx, dy, 3 + 4 * hash(i), 'rgba(220,235,230,.55)'); circ(dx - 1.5, dy - 1.5, 1.5, '#fff'); }                    // rain beads
  g.restore(); g.strokeStyle = '#1a0e02'; g.lineWidth = 5; g.stroke(B); line([[-84, -44], [84, -44]], 3, 'rgba(255,240,200,.6)');
  for (let k = 0; k < 3; k++) line([[-50, -8 + k * 12], [50, -8 + k * 12]], 2, 'rgba(70,40,8,.35)');
  // keyhole plate
  circ(0, 78, 30, lg(-30, 0, 30, 0, ['#8a8e94', '#e0e4e8', '#6a6e74'])); circ(0, 78, 30, '#1a1c20', 3); g.fillStyle = '#05060a'; rr(-6, 64, 12, 34, 4); g.fill(); circ(0, 66, 9, '#05060a');
  g.restore(); }
// a key ring: brass and steel keys hanging, swinging slightly
function keyRing(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); const sw = Math.sin(t * 2.6) * .12;
  for (let i = 0; i < 3; i++) { g.save(); g.rotate(.4 + i * .5 + sw * (1 + i * .3)); const col = i === 1 ? ['#6a6e74', '#d0d4d8', '#5a5e64'] : ['#6a4a14', '#d8a84a', '#5a3a10'];
    g.translate(0, 70); rr(-26, -26, 52, 52, 22); fs(lg(-26, 0, 26, 0, col), 3, '#140c04'); circ(0, -10, 8, '#05060a'); rr(-9, 26, 18, 90, 3); fs(lg(-9, 0, 9, 0, col), 3, '#140c04');
    for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(9, 50 + k * 16); g.lineTo(20, 56 + k * 16); g.lineTo(9, 62 + k * 16); g.fillStyle = col[1]; g.fill(); g.strokeStyle = '#140c04'; g.lineWidth = 2; g.stroke(); } g.restore(); }
  g.beginPath(); g.arc(0, 0, 42, 0, TAU); g.strokeStyle = '#140c04'; g.lineWidth = 12; g.stroke(); g.strokeStyle = lg(-40, -40, 40, 40, ['#e8ecf0', '#6a6e74', '#c8ccd0']); g.lineWidth = 7; g.stroke(); g.restore(); }
// the hand reaching through the bars from the right: dark sleeve, the back of the hand, thumb and index pinching the key
function keyHand(x, y, u, t, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0); const tr = Math.sin(t * 11) * .6 * (o.shake || 0);
  g.translate(tr, tr * .5);
  // sleeve: a dark jacket cuff
  const SL = new Path2D(); SL.moveTo(u * .3, -u * .32); SL.quadraticCurveTo(u * 1.4, -u * .45, u * 2.6, -u * .4); SL.lineTo(u * 2.6, u * .55); SL.quadraticCurveTo(u * 1.4, u * .5, u * .35, u * .36); SL.closePath();
  g.fillStyle = lg(0, -u * .4, 0, u * .5, ['#3a3a48', '#1c1c26', '#0a0a10']); g.fill(SL); g.save(); g.clip(SL); for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(u * (.5 + k * .35), -u * .4); g.quadraticCurveTo(u * (.62 + k * .35), 0, u * (.5 + k * .35), u * .5); g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = u * .02; g.stroke(); } g.restore(); g.strokeStyle = '#05050a'; g.lineWidth = 4; g.stroke(SL);
  // curled middle, ring, little fingers under the palm
  for (let i = 0; i < 3; i++) finger([-u * .05 + i * u * .02, u * .1 + i * u * .09], Math.PI * .92, [u * .2, u * .14, u * .11], [0, -1.25, -1.1], u * .12, { lx: 1, knuckle: 1 });
  // back of the hand
  const P = new Path2D(); P.moveTo(u * .38, -u * .3); P.bezierCurveTo(u * .1, -u * .34, -u * .12, -u * .22, -u * .2, -u * .05); P.quadraticCurveTo(-u * .22, u * .2, -u * .1, u * .34); P.bezierCurveTo(u * .1, u * .42, u * .3, u * .38, u * .4, u * .34); P.closePath();
  g.fillStyle = lg(0, -u * .34, 0, u * .4, [GSK.hi, GSK.mid, GSK.lo]); g.fill(P); g.save(); g.clip(P);
  g.strokeStyle = 'rgba(110,64,44,.45)'; g.lineWidth = u * .012; g.lineCap = 'round'; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(u * .3, -u * .2 + k * u * .14); g.quadraticCurveTo(u * .08, -u * .14 + k * u * .12, -u * .12, -u * .08 + k * u * .1); g.stroke(); }   // tendons
  g.strokeStyle = 'rgba(80,100,130,.25)'; g.lineWidth = u * .018; g.beginPath(); g.moveTo(u * .34, u * .1); g.quadraticCurveTo(u * .18, u * .02, u * .06, u * .12); g.stroke();                                                               // a vein
  hatch(-u * .25, u * .05, u * .45, u * .45, Math.max(5, u * .03), .8, 'rgba(90,50,34,.28)', 1.6); g.fillStyle = 'rgba(255,230,190,.25)'; ell(u * .1, -u * .2, u * .22, u * .08, -.2); g.fill(); g.restore();
  g.strokeStyle = GSK.ink; g.lineWidth = 3.5; g.stroke(P);
  // index finger bent around the key bow, thumb pressing on top
  finger([-u * .16, -u * .12], Math.PI * 1.02, [u * .24, u * .17, u * .13], [0, -.75, -.7], u * .13, { lx: 1, knuckle: 1, nail: 1 });
  finger([-u * .02, -u * .3], Math.PI * 1.1, [u * .24, u * .2], [0, .25], u * .15, { lx: -1, nail: 1 });
  g.restore(); }
// the lower sheet panel of the gate: dented, rust-streaked, rain sheeting down it
function sheetPanel(x, y, w, h, t) { const P = new Path2D(); P.rect(x, y, w, h); g.fillStyle = lg(0, y, 0, y + h, ['#2e4a3c', '#1e3228', '#0c1410']); g.fill(P); g.save(); g.clip(P);
  for (let i = 0; i < 9; i++) { const dx = x + 80 + i * 150; g.fillStyle = lg(dx - 30, 0, dx + 30, 0, ['rgba(0,0,0,.25)', 'rgba(255,220,170,.12)', 'rgba(0,0,0,.25)']); g.fillRect(dx - 30, y, 60, h); }                       // pressed ribs
  stains(x, y, w, h * .6, 40, 31); grain(x, y, w, h, 500, 'rgba(10,16,12,A)', 1, 5);
  for (let i = 0; i < 16; i++) { const rx = x + hash(i * 3.3) * w, ry = y + hash(i * 6.1) * h * .7; g.fillStyle = lg(0, ry, 0, ry + 140, ['rgba(140,70,24,.55)', 'rgba(140,70,24,0)']); g.fillRect(rx, ry, 5 + 8 * hash(i), 140); }
  for (let i = 0; i < 12; i++) { const p = (hash(i * 4.4) + t * .1 * (1 + hash(i))) % 1, rx = x + hash(i * 8.8) * w; line([[rx, y + p * h - 60], [rx + 2, y + p * h]], 2.5, 'rgba(220,235,230,.3)'); }
  g.restore(); line([[x, y], [x + w, y]], 6, 'rgba(255,220,170,.35)'); }
// the key in the lock: steel blade into the keyhole, the bow out toward her fingers
function insertedKey(x, y, s, t, turn) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-turn * .5);
  rr(0, -8, 56, 16, 3); fs(lg(0, -8, 0, 8, ['#e0e4e8', '#8a8e94', '#5a5e64']), 2.5, '#141418');
  g.save(); g.translate(80, 0); rr(-26, -30, 56, 60, 22); fs(lg(-26, 0, 30, 0, ['#5a5e64', '#d8dce0', '#6a6e74']), 3, '#141418'); circ(8, 0, 8, '#05060a'); g.restore(); g.restore(); }
// the whole close-up: inside the yard looking out; bars, rail, hasp, padlock, the hand and keys
function gateClose(t, o = {}) { const turn = o.turn || 0;
  // the yard side: dark concrete underfoot, the plants by the gate
  for (let i = 0; i < 7; i++) { const x = -40 + i * 200; wetBar(x, -200, 2200, 54, t, i * 7); }
  for (const y of [520, 1620]) { rr(-100, y - 22, 1300, 44, 6); g.fillStyle = lg(0, y - 22, 0, y + 22, ['#4a6a58', '#2a4436', '#0c1410']); g.fill(); g.strokeStyle = '#05080a'; g.lineWidth = 3; g.stroke(); grain(-100, y - 22, 1300, 44, 200, 'rgba(120,60,24,A)', 0, y); }
  haspPlate(440, 1000, 150, 64, 0); haspPlate(600, 1000, 150, 64, Math.PI);
  sheetPanel(-100, 1330, 1300, 900, t);
  if (o.hand !== false) keyRing(600 + 40, 1150, 1.05, t);
  padlock(520, 1060, 1.25, t, { open: turn });
  if (o.hand !== false) insertedKey(520, 1157, 1.25, t, o.turn || 0);
  if (o.hand !== false) keyHand(720, 1225, 300, t, { rot: -.32, shake: o.shake || 0 });
  // porch bulb light from the top left
  L(260, 380, 900, '255,206,140', 1, .25); L(560, 1100, 520, null, .9); }
// ================= sunod, part 4: 1981. A prison room, an old CRT on a metal cart; on the screen, grainy footage of people
// walking a city sidewalk; three inmates watch from the dark, backs to us, the screen's cold light on their heads. =================
const TVS = mk(640, 480), TVG = TVS.getContext('2d');
// the footage: a sidewalk in perspective, a shop wall, pedestrians walking toward the camera; black and white, grain, roll bar
function tvFootage(t, o = {}) { const c = TVG; c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.filter = 'none';
  c.fillStyle = '#8a8a8a'; c.fillRect(0, 0, 640, 480); c.fillStyle = lg(0, 0, 0, 220, ['#b8b8b8', '#7a7a7a']); c.fillRect(0, 0, 640, 220);
  c.fillStyle = '#4a4a4a'; c.beginPath(); c.moveTo(0, 0); c.lineTo(250, 0); c.lineTo(290, 200); c.lineTo(0, 300); c.closePath(); c.fill();                        // building on the left
  for (let i = 0; i < 6; i++) { c.fillStyle = '#2a2a2a'; c.beginPath(); const x0 = 20 + i * 40, x1 = x0 + 26; c.moveTo(x0, 40 + i * 6); c.lineTo(x1, 44 + i * 6); c.lineTo(x1, 120 + i * 4); c.lineTo(x0, 126 + i * 4); c.closePath(); c.fill(); }
  c.fillStyle = '#9a9a9a'; c.beginPath(); c.moveTo(0, 300); c.lineTo(290, 200); c.lineTo(640, 200); c.lineTo(640, 480); c.lineTo(0, 480); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(60,60,60,.6)'; c.lineWidth = 2; for (let k = 0; k < 9; k++) { c.beginPath(); c.moveTo(290 + k * 40, 200); c.lineTo(-200 + k * 120, 480); c.stroke(); } for (let k = 0; k < 6; k++) { const y = 210 + k * k * 9; c.beginPath(); c.moveTo(0, y + 60); c.lineTo(640, y); c.stroke(); }
  const W_ = [[160, 330, 1.0, 0, 'woman'], [330, 260, .62, 1.7, 'man'], [470, 300, .8, 3.1, 'woman'], [560, 235, .48, 4.4, 'man']];
  for (const [x, y, s, ph, kind] of W_) { const P = walkPose(t * 7 + ph, 1, 1.6); c.save(); c.setTransform(s * 150, 0, 0, s * 150, x, y); c.fillStyle = kind === 'man' ? '#202020' : '#303030'; (kind === 'man' ? manParts : womanParts)(c, P, { t }); c.restore();
    c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(x, y + 2, s * 40, s * 8, 0, 0, TAU); c.fill(); }
  const id = c.getImageData(0, 0, 640, 480), d = id.data, fr = Math.floor(t * 24); for (let i = 0; i < d.length; i += 4) { const n = (hash(i * .013 + fr * 7.1) - .5) * 70, l = (d[i] + d[i + 1] + d[i + 2]) / 3 + n; d[i] = l * 1.02; d[i + 1] = l; d[i + 2] = l * .96; } c.putImageData(id, 0, 0);
  const rb = (t * .35 % 1) * 560 - 40; c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(0, rb, 640, 40); for (let y = 0; y < 480; y += 3) { c.fillStyle = 'rgba(0,0,0,.22)'; c.fillRect(0, y, 640, 1.2); }
  if (o.mark) { const [x, y, s] = W_[o.mark - 1], k = o.markK; c.strokeStyle = `rgba(255,60,70,${k})`; c.lineWidth = 4; c.strokeRect(x - s * 60, y - s * 270, s * 120, s * 280); c.fillStyle = `rgba(255,60,70,${k})`; c.font = 'bold 22px "Courier New"'; c.fillText('?', x + s * 64, y - s * 250); }
  c.fillStyle = 'rgba(255,255,255,.9)'; c.font = 'bold 22px "Courier New"'; c.fillText('PLAY ▶', 22, 34); c.fillText('1981', 560, 458); }
// the CRT on its cart: a moulded plastic case, the bulging glass, knobs and a speaker grille, the cart's steel shelf
function crtTV(x, y, s, t, o = {}) { tvFootage(t, o); g.save(); g.translate(x, y); g.scale(s, s);
  // cart
  for (const sx of [-300, 300]) { rr(sx - 12, 230, 24, 520, 6); fs(lg(sx - 12, 0, sx + 12, 0, ['#2a2c30', '#7a7e84', '#2a2c30']), 3, '#06070a'); circ(sx, 770, 26, '#111216'); circ(sx, 770, 26, '#000', 3); circ(sx, 770, 9, '#5a5e64'); }
  rr(-340, 220, 680, 34, 6); fs(lg(0, 220, 0, 254, ['#8a8e94', '#4a4e54']), 3, '#06070a'); rr(-340, 560, 680, 30, 6); fs(lg(0, 560, 0, 590, ['#6a6e74', '#3a3e44']), 3, '#06070a');
  rr(-200, 470, 300, 90, 8); fs(lg(0, 470, 0, 560, ['#2a2a2e', '#141416']), 3, '#06070a'); rr(-170, 500, 150, 14, 4); fs('#050506'); circ(60, 515, 10, '#3a0a0a'); circ(60, 515, 4, `rgba(255,40,40,${.6 + .4 * Math.sin(t * 3)})`);   // the VCR
  // case
  const C_ = new Path2D(); C_.roundRect(-330, -300, 660, 520, 40); g.fillStyle = lg(-330, -300, 330, 220, ['#5a5650', '#3a3632', '#1e1c1a']); g.fill(C_); g.save(); g.clip(C_); grain(-330, -300, 660, 520, 400, 'rgba(10,8,6,A)', 0, 3); g.fillStyle = lg(-330, 0, -200, 0, ['rgba(160,200,255,.18)', 'rgba(160,200,255,0)']); g.fillRect(-330, -300, 140, 520); g.restore(); g.strokeStyle = '#06070a'; g.lineWidth = 5; g.stroke(C_);
  for (let k = 0; k < 9; k++) rr(200, -200 + k * 22, 100, 8, 4), fs('#141210');                                                                         // speaker grille
  for (let k = 0; k < 2; k++) { circ(250, 40 + k * 70, 24, lg(226, 0, 274, 0, ['#6a6660', '#2a2622'])); circ(250, 40 + k * 70, 24, '#06070a', 3); line([[250, 40 + k * 70], [250 + Math.cos(k * 2 + 1) * 18, 40 + k * 70 + Math.sin(k * 2 + 1) * 18]], 4, '#0a0a0a'); }
  // screen: the footage, bulged glass, bezel
  const SC = new Path2D(); SC.moveTo(-280, -250); SC.quadraticCurveTo(-70, -268, 140, -250); SC.quadraticCurveTo(158, -40, 140, 170); SC.quadraticCurveTo(-70, 188, -280, 170); SC.quadraticCurveTo(-298, -40, -280, -250); SC.closePath();
  g.save(); g.clip(SC); g.drawImage(TVS, -298, -268, 456, 456); g.fillStyle = rg(-70, -40, 60, 330, ['rgba(255,255,255,0)', 'rgba(0,0,0,.6)']); g.fillRect(-300, -270, 460, 460);
  g.fillStyle = 'rgba(255,255,255,.08)'; ell(-150, -170, 120, 50, -.3); g.fill(); g.restore(); g.strokeStyle = '#020203'; g.lineWidth = 14; g.stroke(SC); g.strokeStyle = 'rgba(200,220,255,.18)'; g.lineWidth = 3; g.stroke(SC);
  g.restore(); }
// a prison room: rough cinderblock, a high barred window with a cold moon slice, a pipe
function cellRoom(t) { g.fillStyle = '#26262a'; g.fillRect(-300, -300, 1700, 2600); g.save(); const bw = 120, bh = 60; g.strokeStyle = 'rgba(8,8,10,.6)'; g.lineWidth = 3; g.beginPath(); for (let r = 0, y = -300; y < 2300; y += bh, r++) { g.moveTo(-300, y); g.lineTo(1400, y); for (let x = -300 + (r % 2) * bw / 2; x < 1400; x += bw) { g.moveTo(x, y); g.lineTo(x, y + bh); } } g.stroke(); g.restore();
  speckle(-300, -300, 1700, 2000, 4); stains(-300, -300, 1700, 1500, 60, 9);
  rr(700, 120, 260, 180, 4); fs('#0c1018', 6, '#0a0a0c'); for (let k = 0; k < 6; k++) line([[720 + k * 44, 120], [720 + k * 44, 300]], 9, '#141418'); g.fillStyle = lg(700, 120, 960, 300, ['rgba(140,170,220,.35)', 'rgba(140,170,220,0)']); g.fillRect(700, 120, 260, 180);
  line([[-300, 420], [1400, 420]], 18, '#1a1a1e'); line([[-300, 414], [1400, 414]], 4, 'rgba(160,170,190,.25)');
  g.fillStyle = '#18181c'; g.fillRect(-300, 1480, 1700, 900); g.fillStyle = lg(0, 1480, 0, 1560, ['rgba(0,0,0,.6)', 'rgba(0,0,0,0)']); g.fillRect(-300, 1480, 1700, 80); }
// an inmate from behind: shaved head, ears, thick neck, shoulders in a prison shirt; the screen light rims him
function inmateBack(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(o.rot || 0); const br = Math.sin(t * 1.6 + (o.ph || 0)) * 2;
  const T_ = (a, b) => [a, b + br]; g.fillStyle = '#0c0c10';
  ring(g, [T_(-260, 220), T_(-250, 120), T_(-180, 40), T_(-70, 10), T_(70, 10), T_(180, 40), T_(250, 120), T_(260, 220)], 3);                                     // shoulders
  g.fillRect(-60, -60 + br, 120, 90); ring(g, [[0, -230], [70, -205], [95, -140], [88, -70], [55, -20], [0, -5], [-55, -20], [-88, -70], [-95, -140], [-70, -205]], 3);   // neck, head
  for (const sd of [-1, 1]) { ell(sd * 96, -120, 16, 30); g.fill(); }
  g.save(); g.globalCompositeOperation = 'source-atop'; g.strokeStyle = 'rgba(70,70,84,.6)'; g.lineWidth = 2; for (let k = 0; k < 40; k++) { const a = hash(k * 3.1) * TAU, r = 60 + 30 * hash(k); g.beginPath(); g.moveTo(Math.cos(a) * r * .9, -140 + Math.sin(a) * r); g.lineTo(Math.cos(a) * r * .9 + 2, -140 + Math.sin(a) * r + 3); g.stroke(); } g.restore();   // stubble
  g.restore(); }
// cold rim on an inmate: the silhouette minus itself shifted down, screened on, so only the lit top edge glows
const IMR = mk(700, 700), IMG_ = IMR.getContext('2d');
function inmateRim(x, y, s, a, dir = 0, t = 0, ph = 0) { const old = g; IMR.width = 700; g = IMG_; g.setTransform(1, 0, 0, 1, 0, 0);
  inmateBack(350, 450, 1, t, { ph }); g.fillStyle = '#b4ccff'; g.globalCompositeOperation = 'source-in'; g.fillRect(0, 0, 700, 700);
  g.globalCompositeOperation = 'destination-out'; g.translate(350 + dir * 14, 450 + 12); g.scale(.965, .975); g.translate(-350, -450); inmateBack(350, 450, 1, t, { ph }); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'destination-in'; g.fillStyle = lg(0, 210, 0, 520, ['rgba(0,0,0,1)', 'rgba(0,0,0,.6)', 'rgba(0,0,0,.08)', 'rgba(0,0,0,0)']); g.fillRect(0, 0, 700, 700); g = old;
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(dir * .3); g.globalCompositeOperation = 'screen'; g.globalAlpha = .9 * a; g.drawImage(IMR, -350, -450); g.globalAlpha = .45 * a; g.filter = 'blur(9px)'; g.drawImage(IMR, -350, -450); g.restore(); }
// ================= sunod, part 5: the walk, at ankle height. Jeans and canvas sneakers in side view, a real 2-bone leg,
// wet asphalt with a puddle that mirrors the legs, splashes on each heel strike, bokeh of the street behind. =================
const GY = 1560;                                   // the ground line on screen
// two-bone IK: hip -> knee -> ankle, the knee always bends forward (+x)
function ik2(h, a, l1, l2) { const dx = a[0] - h[0], dy = a[1] - h[1], d = Math.min(l1 + l2 - .01, Math.hypot(dx, dy)), ang = Math.atan2(dy, dx), c1 = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)); return [h[0] + Math.cos(ang - c1) * l1, h[1] + Math.sin(ang - c1) * l1]; }
// the gait: stride length, lift, how the foot rolls; 'meek' = short shuffling steps, eyes down; 'sure' = long, even, heel-to-toe
function gaitFoot(ph, G) { const p = ((ph % TAU) + TAU) % TAU, swing = p < Math.PI * G.duty ? 0 : 1, u = swing ? (p - Math.PI * G.duty) / (TAU - Math.PI * G.duty) : p / (Math.PI * G.duty);
  const x = swing ? lerp(-G.stride / 2, G.stride / 2, ss(u)) : lerp(G.stride / 2, -G.stride / 2, u), y = swing ? -Math.sin(u * Math.PI) * G.lift : 0;
  const pitch = swing ? lerp(.45, -.25, u) * G.roll : (u < .15 ? -.25 * G.roll * (1 - u / .15) : u > .7 ? .6 * G.roll * (u - .7) / .3 : 0); return { x, y, pitch, swing, u }; }
const GAIT = { meek: { stride: 330, lift: 26, roll: .5, duty: 1.25, speed: 6.2 }, sure: { stride: 560, lift: 60, roll: 1.1, duty: 1.15, speed: 5.4 } };
// a canvas sneaker in side view, toe to +x: rubber sole with tread, toe cap, canvas upper, eyelets and laces, heel tab
function sneaker(x, y, s, pitch, far) { g.save(); g.translate(x, y); g.rotate(pitch); g.scale(s, s); const dk = far ? .55 : 1, C = (r, gg, b) => `rgb(${r * dk | 0},${gg * dk | 0},${b * dk | 0})`;
  // sole
  const SO = new Path2D(); SO.moveTo(-120, -6); SO.lineTo(150, -6); SO.quadraticCurveTo(205, -6, 210, -30); SO.lineTo(214, 4); SO.quadraticCurveTo(205, 22, 150, 22); SO.lineTo(-115, 22); SO.quadraticCurveTo(-136, 20, -134, 0); SO.closePath();
  g.fillStyle = lg(0, -6, 0, 22, [C(238, 232, 218), C(200, 192, 176)]); g.fill(SO); g.strokeStyle = '#140e08'; g.lineWidth = 3; g.stroke(SO);
  g.strokeStyle = far ? 'rgba(40,30,20,.5)' : 'rgba(60,46,30,.6)'; g.lineWidth = 2; for (let k = -110; k < 200; k += 14) { g.beginPath(); g.moveTo(k, 14); g.lineTo(k + 6, 22); g.stroke(); }                 // tread
  line([[-125, 4], [205, 4]], 2, 'rgba(60,40,20,.5)'); stains(-130, -6, 340, 28, 6, 3);
  // upper
  const UP = new Path2D(); UP.moveTo(-118, -6); UP.quadraticCurveTo(-130, -70, -100, -112); UP.lineTo(-40, -118); UP.quadraticCurveTo(30, -96, 90, -60); UP.quadraticCurveTo(160, -40, 200, -26); UP.lineTo(150, -6); UP.closePath();
  g.fillStyle = lg(0, -118, 0, -6, [C(52, 56, 70), C(34, 36, 48), C(22, 24, 32)]); g.fill(UP); g.save(); g.clip(UP);
  g.strokeStyle = 'rgba(255,255,255,.05)'; g.lineWidth = 1.5; for (let k = -140; k < 220; k += 6) { g.beginPath(); g.moveTo(k, -120); g.lineTo(k + 30, 0); g.stroke(); }                                          // canvas weave
  g.fillStyle = lg(0, -60, 0, -6, [C(220, 212, 196), C(190, 180, 164)]); g.beginPath(); g.moveTo(110, -52); g.quadraticCurveTo(170, -40, 205, -26); g.lineTo(150, -6); g.lineTo(100, -6); g.closePath(); g.fill();   // rubber toe cap
  g.fillStyle = 'rgba(255,220,170,.18)'; ell(-20, -96, 80, 14, -.15); g.fill(); g.restore(); g.strokeStyle = '#100c08'; g.lineWidth = 3.5; g.stroke(UP);
  line([[-100, -112], [-98, -20]], 2.5, 'rgba(0,0,0,.5)'); rr(-128, -110, 22, 50, 6); fs(C(160, 40, 40), 2.5, '#100c08');                                                                                  // heel seam, tab
  for (let k = 0; k < 5; k++) { const ex = -30 + k * 24, ey = -112 + k * 12; circ(ex, ey, 5, C(200, 200, 204)); circ(ex, ey, 2.5, '#0a0a0c'); line([[ex - 4, ey - 4], [ex + 20, ey + 8]], 4, C(236, 232, 222)); }    // eyelets and laces
  line([[-24, -116], [-60, -134], [-70, -150]], 4, C(236, 232, 222)); g.restore(); }
// jeans: a tapered tube through hip, knee, ankle; folds behind the knee and stacked above the hem
function jeansLeg(h, k, a, far, t) { const P = [h, k, a], wd = [190, 150, 122], n = 3; const L_ = [], R_ = [];
  for (let i = 0; i < n; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[Math.min(n - 1, i + 1)], d = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) || 1, nx = -(p1[1] - p0[1]) / d, ny = (p1[0] - p0[0]) / d; L_.push([P[i][0] + nx * wd[i] / 2, P[i][1] + ny * wd[i] / 2]); R_.unshift([P[i][0] - nx * wd[i] / 2, P[i][1] - ny * wd[i] / 2]); }
  const J = new Path2D(); J.moveTo(...L_[0]); J.quadraticCurveTo(L_[1][0], L_[1][1], (L_[1][0] + L_[2][0]) / 2, (L_[1][1] + L_[2][1]) / 2); J.lineTo(...L_[2]); J.lineTo(...R_[0]); J.quadraticCurveTo(R_[1][0], R_[1][1], (R_[1][0] + R_[2][0]) / 2, (R_[1][1] + R_[2][1]) / 2); J.lineTo(...R_[2]); J.closePath();
  const dk = far ? .5 : 1; g.fillStyle = lg(k[0] - 60, 0, k[0] + 60, 0, [`rgb(${24 * dk | 0},${36 * dk | 0},${60 * dk | 0})`, `rgb(${46 * dk | 0},${66 * dk | 0},${104 * dk | 0})`, `rgb(${30 * dk | 0},${44 * dk | 0},${74 * dk | 0})`]); g.fill(J);
  g.save(); g.clip(J); g.strokeStyle = `rgba(${far ? '20,26,40' : '140,160,200'},.12)`; g.lineWidth = 1.5; for (let i = -40; i < 60; i++) { g.beginPath(); g.moveTo(a[0] - 300 + i * 10, a[1] + 100); g.lineTo(a[0] - 100 + i * 10, h[1] - 100); g.stroke(); }   // twill
  g.strokeStyle = far ? 'rgba(0,0,0,.4)' : 'rgba(10,16,30,.6)'; g.lineWidth = 3; g.lineCap = 'round';
  for (let i = 0; i < 4; i++) { const yy = a[1] - 30 - i * 22; g.beginPath(); g.moveTo(a[0] - 46, yy); g.quadraticCurveTo(a[0], yy - 14 + (i % 2) * 10, a[0] + 46, yy - 4); g.stroke(); }                     // stacked hem folds
  for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(k[0] - 30 + i * 8, k[1] - 40 + i * 20); g.quadraticCurveTo(k[0] - 70, k[1] + i * 10, k[0] - 40, k[1] + 30 + i * 12); g.stroke(); }                          // behind-the-knee folds
  g.strokeStyle = 'rgba(200,170,90,.55)'; g.lineWidth = 2; g.setLineDash([7, 6]); g.beginPath(); g.moveTo(h[0] + 20, h[1]); g.quadraticCurveTo(k[0] + 34, k[1], a[0] + 30, a[1] - 10); g.stroke(); g.setLineDash([]);   // outseam stitch
  g.fillStyle = far ? 'rgba(0,0,0,0)' : 'rgba(255,214,160,.16)'; g.fillRect(k[0] + 10, h[1], 60, a[1] - h[1]); g.restore();
  g.strokeStyle = '#06080c'; g.lineWidth = 3.5; g.stroke(J); rr(a[0] - 64, a[1] - 20, 128, 26, 8); fs(far ? '#141a26' : '#24324c', 3, '#06080c'); }
// the whole low shot: ground, reflection, the two legs, splashes; returns nothing. o.gait = GAIT.x, o.ph = phase
function lowWalk(t, o = {}) { const G = o.gait || GAIT.meek, ph = o.ph === undefined ? t * G.speed : o.ph, scroll = (o.dist === undefined ? t * G.speed / TAU * G.stride * 2 : o.dist);
  // behind: the street, out of focus: dark walls, the lamp and windows as bokeh
  g.fillStyle = lg(0, 0, 0, GY, ['#0a0b12', '#16182a', '#24222a']); g.fillRect(-300, -300, 1700, GY + 300);
  for (let i = 0; i < 26; i++) { const bx = ((hash(i * 3.3) * 1600 - scroll * .15) % 1600 + 1600) % 1600 - 260, by = 300 + hash(i * 5.1) * 1050, r = 30 + 70 * hash(i * 7.7), warm = hash(i * 2.2) > .35;
    g.fillStyle = rg(bx, by, r * .6, r, [`rgba(${warm ? '255,196,120' : '150,180,230'},${.18 + .2 * hash(i)})`, 'rgba(0,0,0,0)']); g.beginPath(); g.arc(bx, by, r, 0, TAU); g.fill(); g.strokeStyle = `rgba(${warm ? '255,210,150' : '170,200,240'},${.12 * hash(i * 9)})`; g.lineWidth = 2; g.stroke(); }
  // ground in perspective toward the horizon, wet, scrolling with the walk
  g.fillStyle = lg(0, GY - 160, 0, 2200, ['#1a1a20', '#2a2a30', '#141418']); g.fillRect(-300, GY - 160, 1700, 900);
  for (let i = 0; i < 260; i++) { const zz = hash(i * 4.4), yy = GY - 160 + Math.pow(zz, 1.8) * 600, sp = .3 + zz * 1.6, xx = ((hash(i * 1.9) * 1800 - scroll * sp) % 1800 + 1800) % 1800 - 360; g.fillStyle = `rgba(${hash(i) > .5 ? '90,90,96' : '6,6,8'},${.25 + .3 * hash(i * 3)})`; g.fillRect(xx, yy, 3 + 9 * zz, 2 + 3 * zz); }
  // the puddle band under the feet: mirror
  const PZ = new Path2D(); PZ.ellipse(540 - ((scroll * 1.0) % 2200) + 1100, GY + 120, 620, 90, 0, 0, TAU); PZ.ellipse(540 - (((scroll + 1100) * 1.0) % 2200) + 1100, GY + 140, 520, 80, 0, 0, TAU);
  g.save(); g.clip(PZ); g.fillStyle = 'rgba(10,12,18,.9)'; g.fillRect(-300, GY - 20, 1700, 400); g.save(); g.translate(0, 2 * GY + 40); g.scale(1, -1); g.globalAlpha = .45; legsPair(t, ph, G, o, true); g.restore();
  for (let r = 0; r < 6; r++) { const p = (t * .6 + r / 6) % 1, rx = 200 + hash(r * 3.1 + Math.floor(t * .6 + r / 6)) * 700; g.strokeStyle = `rgba(220,230,240,${.35 * (1 - p)})`; g.lineWidth = 2; g.beginPath(); g.ellipse(rx, GY + 130, 10 + p * 90, (10 + p * 90) * .18, 0, 0, TAU); g.stroke(); }
  g.restore(); g.strokeStyle = 'rgba(200,210,230,.18)'; g.lineWidth = 2; g.stroke(PZ);
  legsPair(t, ph, G, o, false);
  L(700, 300, 800, '255,206,140', .6, .12); L(540, GY - 300, 760, null, .9); L(560, GY + 260, 820, null, .75); }
function legsPair(t, ph, G, o, mirror) { const HIP = [o.hipX || 520, GY - 1150 + Math.sin(ph * 2) * 10 * G.roll], LT = 610, LS = 560;
  for (const far of [1, 0]) { const f = gaitFoot(ph + (far ? Math.PI : 0), G), ank = [HIP[0] + f.x + 30, GY - 70 + f.y], kn = ik2(HIP, ank, LT, LS);
    sneaker(ank[0] - 40, GY - 18 + f.y, 1.3, -f.pitch, far); jeansLeg([HIP[0] + (far ? -18 : 0), HIP[1]], kn, ank, far, t);
    if (!mirror && !f.swing && f.u < .12) { const d = f.u / .12; for (let i = 0; i < 9; i++) { const vx = (hash(i * 3.7 + Math.floor(ph / TAU)) - .3) * 260, vy = -(120 + 160 * hash(i * 5.3)); circ(ank[0] + 80 + vx * d, GY + vy * d + 300 * d * d, 4 + 4 * (1 - d), `rgba(220,235,240,${.7 * (1 - d)})`); } } } }
// ================= sunod, part 6: the sari-sari store close up; the phone in her hand (the loud call, then 9-1-1). =================
// the store, painted once at screen scale: the front from storeFront(), an awning, a bench, a crate of bottles
const STOREC = paint(mk(1200, 1700), (w, h) => { const k = 1.35, nW = WIN.length; g.save(); g.translate(600 - 375 * k, 1500 - FH * PXM * k); g.scale(k, k); storeFront(0, 750, 21, 1); g.restore(); WIN.length = nW;
  g.fillStyle = '#3a3a36'; g.beginPath(); g.moveTo(40, 470); g.lineTo(1160, 470); g.lineTo(1200, 600); g.lineTo(0, 600); g.closePath(); g.fill();                                                   // awning
  for (let x = 0; x < 1200; x += 26) { g.fillStyle = x % 52 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.25)'; g.beginPath(); g.moveTo(40 + x * .93, 470); g.lineTo(x, 600); g.lineTo(x + 26, 600); g.lineTo(40 + (x + 26) * .93, 470); g.fill(); }
  stains(0, 470, 1200, 130, 40, 4); line([[0, 600], [1200, 600]], 6, '#141410');
  rr(120, 1330, 360, 26, 4); fs('#6a4a2a', 3, '#120a04'); for (const lx of [140, 460]) { rr(lx - 8, 1350, 16, 150, 3); fs('#4a3420', 3, '#120a04'); }                                                // bench
  rr(760, 1380, 220, 120, 6); fs('#b8402a', 3, '#1a0a04'); for (let i = 0; i < 6; i++) { rr(774 + i * 34, 1300, 26, 90, 8); fs(lg(0, 1300, 0, 1390, ['rgba(120,70,20,.95)', 'rgba(60,30,10,.95)']), 2, '#1a0a04'); circ(787 + i * 34, 1300, 9, '#c8c0a8'); }   // crate of bottles
  grain(0, 1500, 1200, 200, 400, 'rgba(10,10,12,A)', 0, 8); });
function storeClose(t, o = {}) { g.fillStyle = '#121218'; g.fillRect(-300, -300, 1700, 2600); g.drawImage(STOREC, -60, 0);
  g.fillStyle = lg(0, 1500, 0, 2200, ['#26262c', '#141418']); g.fillRect(-300, 1500, 1700, 800); for (let i = 0; i < 160; i++) g.fillStyle = `rgba(${hash(i) > .5 ? '80,80,86' : '8,8,10'},.4)`, g.fillRect(hash(i * 3.3) * 1400 - 200, 1500 + hash(i * 5.7) * 500, 4 + 8 * hash(i), 2 + 3 * hash(i * 2));
  // the bare bulb over the counter, swinging a little; moths
  const bx = 600 + Math.sin(t * 1.3) * 8, by = 640; line([[600, 470], [bx, by - 26]], 3, '#0a0a0a'); ell(bx, by, 20, 26); fs(rg(bx, by - 4, 2, 26, ['#fffbe8', '#ffd890', '#e8a050']), 2, '#1a1208');
  for (let i = 0; i < 4; i++) { const an = t * (2.4 + i * .4) + i * 1.7, r = 50 + 20 * hash(i); circ(bx + Math.cos(an) * r, by + Math.sin(an * 1.2) * r * .6, 3, 'rgba(240,230,200,.85)'); }
  // wet ground reflection of the shop light
  g.save(); g.globalCompositeOperation = 'screen'; g.filter = 'blur(14px)'; g.fillStyle = 'rgba(255,190,110,.28)'; ell(600, 1620, 420, 60); g.fill(); g.filter = 'none'; g.restore();
  L(bx, by, 260, '255,214,150', 1, .45); L(600, 1150, 760, '255,190,110', 1, .18); L(600, 1600, 700, null, .7); }

// ---- the phone: a hand holding it screen-out, four fingertips round the left edge, thumb on the right ----
function phoneScreen(c, w, h, t, o) { c.fillStyle = lg(0, 0, 0, h, ['#0c1422', '#14223a', '#0a0e18']); c.fillRect(0, 0, w, h); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(255,255,255,.8)'; c.font = 'bold 26px Anton'; c.textAlign = 'left'; c.fillText(o.clock || '9:47', 30, 34); c.textAlign = 'right'; c.fillText('▮▮▮ 42%', w - 26, 34); c.textAlign = 'center';
  if (o.mode === 'call') { c.fillStyle = 'rgba(255,255,255,.12)'; c.beginPath(); c.arc(w / 2, 220, 90, 0, TAU); c.fill(); c.fillStyle = '#e8eef8'; c.font = '90px Anton'; c.fillText('K', w / 2, 224); c.font = '64px Anton'; c.fillText('KUYA', w / 2, 380);
    const s = Math.floor(o.sec || 0); c.font = '34px Anton'; c.fillStyle = 'rgba(200,220,255,.85)'; c.fillText(o.sec > 0 ? `00:${String(s).padStart(2, '0')}` : 'Tumatawag...', w / 2, 440);
    for (let i = 0; i < 3; i++) { c.fillStyle = 'rgba(255,255,255,.14)'; c.beginPath(); c.arc(w / 2 + (i - 1) * 140, 640, 52, 0, TAU); c.fill(); } c.fillStyle = '#e8383a'; c.beginPath(); c.arc(w / 2, 840, 64, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.font = '40px Anton'; c.fillText('✕', w / 2, 842);
    // a voice waveform while she talks
    for (let i = 0; i < 24; i++) { const a = (o.talk || 0) * (.3 + .7 * Math.abs(Math.sin(t * 9 + i * .7))) * 40; c.fillStyle = 'rgba(120,200,255,.7)'; c.fillRect(w / 2 - 180 + i * 15, 510 - a / 2, 8, a + 2); } }
  else if (o.mode === 'lock') { c.fillStyle = lg(0, 0, 0, h, ['#1a2a5a', '#3a2a6a', '#0a1022']); c.fillRect(0, 50, w, h); c.fillStyle = '#fff'; c.font = '150px Anton'; c.fillText('2:47', w / 2, 240); c.font = '30px Anton'; c.fillStyle = 'rgba(255,255,255,.8)'; c.fillText('MARTES, NOBYEMBRE 24', w / 2, 340);
    ['Reels: 12 bagong video', 'Messenger: gising ka pa?', 'Shopee: 11.11 sale', 'YouTube: panoorin ulit'].forEach((s_, i) => { const y = 440 + i * 130; c.fillStyle = 'rgba(255,255,255,.16)'; c.beginPath(); c.roundRect(30, y, w - 60, 110, 22); c.fill(); c.fillStyle = 'rgba(255,255,255,.9)'; c.font = '30px Anton'; c.textAlign = 'left'; c.fillText(s_, 60, y + 56); c.textAlign = 'center'; }); }
  else { const num = o.num || ''; c.font = '96px Anton'; c.fillStyle = '#fff'; c.fillText(num, w / 2, 190); if (num.length < 3 && Math.sin(t * 7) > 0) c.fillRect(w / 2 + c.measureText(num).width / 2 + 8, 150, 5, 80);
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#']; keys.forEach((kk, i) => { const kx = w / 2 + ((i % 3) - 1) * 150, ky = 360 + Math.floor(i / 3) * 140, hot = o.press === kk;
      c.fillStyle = hot ? 'rgba(160,210,255,.55)' : 'rgba(255,255,255,.12)'; c.beginPath(); c.arc(kx, ky, 58, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.font = '60px Anton'; c.fillText(kk, kx, ky + 2); });
    c.fillStyle = '#2ec46a'; c.beginPath(); c.arc(w / 2, 930, 62, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.font = '46px Anton'; c.fillText('✆', w / 2, 932); } }
const PHS = mk(540, 1040), PHG = PHS.getContext('2d');
function phoneHand(x, y, s, t, o = {}) { PHG.setTransform(1, 0, 0, 1, 0, 0); phoneScreen(PHG, 540, 1040, t, o);
  g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s);
  // wrist and the heel of the palm, from the lower right, behind the phone; a dark jacket cuff
  const SL = new Path2D(); SL.moveTo(150, 520); SL.quadraticCurveTo(300, 700, 470, 1100); SL.lineTo(170, 1180); SL.quadraticCurveTo(90, 860, 0, 600); SL.closePath(); g.fillStyle = lg(0, 520, 300, 1100, ['#2a2a36', '#0c0c12']); g.fill(SL); g.strokeStyle = '#05050a'; g.lineWidth = 4; g.stroke(SL);
  const PA = new Path2D(); PA.moveTo(-120, 200); PA.bezierCurveTo(-140, 330, -60, 470, 40, 560); PA.quadraticCurveTo(150, 640, 230, 560); PA.bezierCurveTo(260, 420, 230, 280, 200, 180); PA.closePath(); g.fillStyle = lg(-120, 0, 240, 0, [GSK.lo, GSK.mid, GSK.hi]); g.fill(PA);
  g.save(); g.clip(PA); hatch(-140, 200, 260, 600, 9, .7, 'rgba(90,50,34,.25)', 1.6); g.strokeStyle = 'rgba(110,64,44,.5)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-40, 300); g.quadraticCurveTo(60, 420, 150, 560); g.moveTo(40, 260); g.quadraticCurveTo(120, 330, 200, 380); g.stroke(); g.restore(); g.strokeStyle = GSK.ink; g.lineWidth = 4; g.stroke(PA);
  // the phone: body, bezel, screen with the UI, glass glare, rain beads
  const B = new Path2D(); B.roundRect(-160, -420, 320, 640, 44); g.fillStyle = '#0a0a0e'; g.fill(B); g.strokeStyle = lg(-160, 0, 160, 0, ['#5a5e66', '#c8ccd4', '#3a3e46']); g.lineWidth = 6; g.stroke(B);
  g.save(); const SCR = new Path2D(); SCR.roundRect(-146, -406, 292, 612, 34); g.clip(SCR); g.drawImage(PHS, -146, -406, 292, 612);
  g.fillStyle = lg(-146, -406, 146, 206, ['rgba(255,255,255,.12)', 'rgba(255,255,255,0)', 'rgba(255,255,255,.05)']); g.fillRect(-146, -406, 292, 612);
  if (!o.dry) for (let i = 0; i < 16; i++) { const dx = -130 + hash(i * 3.1) * 260, dy = -390 + hash(i * 5.3) * 580, r = 3 + 7 * hash(i * 7); circ(dx, dy, r, 'rgba(210,230,255,.25)'); circ(dx - r * .3, dy - r * .3, r * .3, 'rgba(255,255,255,.8)'); g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 1; g.beginPath(); g.arc(dx, dy + 1, r, .2, Math.PI - .2); g.stroke(); }
  g.restore(); rr(-40, -398, 80, 18, 9); fs('#000');
  // four fingers curled round the left edge: the middle joints seen end-on, the tips just over the bezel
  for (let i = 0; i < 4; i++) { const fy = -170 + i * 92, fh = 74 - i * 6; const F = new Path2D(); F.roundRect(-196, fy, 70, fh, fh * .45);
    g.fillStyle = lg(-196, 0, -126, 0, [GSK.lo, GSK.mid, GSK.hi]); g.fill(F); g.save(); g.clip(F); g.strokeStyle = 'rgba(110,64,44,.5)'; g.lineWidth = 2.5; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(-176 + k * 4, fy + fh * .2); g.quadraticCurveTo(-170 + k * 4, fy + fh * .5, -176 + k * 4, fy + fh * .8); g.stroke(); }
    g.fillStyle = 'rgba(255,230,200,.3)'; ell(-150, fy + fh * .3, 16, fh * .18); g.fill(); g.restore(); g.strokeStyle = GSK.ink; g.lineWidth = 3.5; g.stroke(F); }
  const th = o.thumb || [0, 0]; finger([190, 260], -1.9 + th[0], [150, 120], [0, .3 + th[1]], 78, { lx: -1, nail: 1 });
  g.restore(); }
// soft street bokeh behind a close-up
function bokehBG(t, seed = 0) { g.fillStyle = lg(0, -300, 0, 2200, ['#08090e', '#14162a', '#0c0c12']); g.fillRect(-300, -300, 1700, 2600);
  for (let i = 0; i < 34; i++) { const bx = hash(i * 3.3 + seed) * 1400 - 160 + Math.sin(t * .3 + i) * 10, by = hash(i * 5.1 + seed) * 2000 - 50, r = 40 + 110 * hash(i * 7.7 + seed), warm = hash(i * 2.2 + seed) > .4;
    g.fillStyle = rg(bx, by, r * .55, r, [`rgba(${warm ? '255,190,110' : '140,170,230'},${.16 + .2 * hash(i + seed)})`, 'rgba(0,0,0,0)']); g.beginPath(); g.arc(bx, by, r, 0, TAU); g.fill(); }
  for (let i = 0; i < 90; i++) { const p = (hash(i * 4.7) + t * (.9 + .4 * hash(i))) % 1; line([[hash(i * 2.9) * 1300 - 100, p * 2200 - 200], [hash(i * 2.9) * 1300 - 104, p * 2200 - 170]], 1.5, 'rgba(200,210,230,.18)'); } }
// ================= kumakatok, part 1: the front door from inside, 2 AM. Screen-scale world, ~950 px per metre.
// Door 170..930 x 0..1800 (0.8 x 1.9 m), floor at y 1800. Knob 0.95 m, deadbolt 1.15 m, chain 1.35 m, peephole 1.5 m above the floor.
// Everything physical is driven by closed-form functions of t (knock impulses, damped springs, gravity), so any frame renders alone. =================
const DX0 = 170, DX1 = 930, DFL = 1800, KNOB = [872, 900], BOLT = [872, 720], PEEP = [550, 375], CHY = 520;
const WOOD = { hi: '#a8683a', mid: '#7a4426', lo: '#4a2412', ink: '#1a0a04' };
const BRASS = ['#4a300c', '#b8862a', '#f4d27a', '#c8962e', '#3a2408'];
// the knocks: three quick ones on frame 0, then more as the line goes on. Same list in mix.py.
function knocks() { const b = wx('h1', 'buksan'); return [.02, .3, .58, b + .45, b + .7, T('h2') + 2.2, T('h2') + 2.45].filter(x => x > -1); }
// a knock rings the door like a struck panel: fast, tiny, gone in 0.15 s
function doorRing(t) { let v = 0; for (const k of knocks()) { const u = t - k; if (u >= 0 && u < .3) v += Math.exp(-u * 28) * Math.sin(u * 2 * Math.PI * 17); } return v; }
// slower things the knock sets moving: the chain sways, the calendar lifts
function doorSway(t, f = 1.6, d = 2.4) { let v = 0; for (const k of knocks()) { const u = t - k; if (u >= 0) v += Math.exp(-u * d) * Math.sin(u * 2 * Math.PI * f); } return v; }

// wood: base tone, grain strokes along the piece, knots, then a shade gradient; vertical pieces get vertical grain
function woodPiece(x, y, w, h, vert, seed) { const P = new Path2D(); P.rect(x, y, w, h); g.save(); g.clip(P);
  g.fillStyle = vert ? lg(x, 0, x + w, 0, [WOOD.lo, WOOD.mid, WOOD.hi, WOOD.mid, WOOD.lo]) : lg(0, y, 0, y + h, [WOOD.hi, WOOD.mid, WOOD.lo]); g.fillRect(x, y, w, h);
  g.lineCap = 'round'; const n = Math.round((vert ? w : h) / 3.2), len = vert ? h : w;
  for (let i = 0; i < n; i++) { const o = (i + hash(i * 1.7 + seed) * .8) / n * (vert ? w : h), a = .1 + .25 * hash(i * 3.1 + seed), wv = 2 + 6 * hash(i * 5.3 + seed), ph = hash(i * 7.9 + seed) * 6;
    g.strokeStyle = hash(i * 2.2 + seed) > .7 ? `rgba(255,214,160,${a * .45})` : `rgba(30,10,2,${a})`; g.lineWidth = .8 + 1.6 * hash(i * 4.4 + seed); g.beginPath();
    for (let s = 0; s <= 24; s++) { const q = s / 24 * len, d = o + Math.sin(q / len * 6 + ph) * wv; vert ? (s ? g.lineTo(x + d, y + q) : g.moveTo(x + d, y + q)) : (s ? g.lineTo(x + q, y + d) : g.moveTo(x + q, y + d)); } g.stroke(); }
  for (let i = 0; i < 2; i++) if (hash(seed + i * 9.1) > .55) { const kx = x + w * (.2 + .6 * hash(seed + i)), ky = y + h * (.2 + .6 * hash(seed * 2 + i)); for (let r = 4; r < 26; r += 5) { g.strokeStyle = `rgba(30,10,2,${.35 - r * .01})`; g.lineWidth = 1.5; ell(kx, ky, r * (vert ? .6 : 1.6), r * (vert ? 1.6 : .6)); g.stroke(); } }
  g.restore(); }
// a raised panel: the bevel catches the lamp on its top and left faces, falls dark on the bottom and right
function raisedPanel(x, y, w, h, seed) { const b = 34; woodPiece(x, y, w, h, 1, seed);
  const face = (pts, col) => { poly(pts); g.fillStyle = col; g.fill(); };
  face([[x, y], [x + w, y], [x + w - b, y + b], [x + b, y + b]], 'rgba(255,214,160,.22)'); face([[x, y], [x + b, y + b], [x + b, y + h - b], [x, y + h]], 'rgba(255,214,160,.12)');
  face([[x, y + h], [x + b, y + h - b], [x + w - b, y + h - b], [x + w, y + h]], 'rgba(20,6,0,.45)'); face([[x + w, y], [x + w, y + h], [x + w - b, y + h - b], [x + w - b, y + b]], 'rgba(20,6,0,.32)');
  g.strokeStyle = 'rgba(20,6,0,.55)'; g.lineWidth = 2; g.strokeRect(x + b, y + b, w - 2 * b, h - 2 * b); g.strokeStyle = 'rgba(10,3,0,.8)'; g.lineWidth = 3; g.strokeRect(x, y, w, h);
  line([[x + 2, y + 2], [x + w - 2, y + 2]], 1.5, 'rgba(255,226,180,.35)'); }
// the door leaf, painted once: stiles, rails, four raised panels, wear by the knob, scuffs at the kick height
const DOORC = paint(mk(DX1 - DX0, DFL), (w, h) => { g.save(); g.translate(-DX0, 0);
  woodPiece(DX0, 0, 110, DFL, 1, 1); woodPiece(DX1 - 110, 0, 110, DFL, 1, 2); woodPiece(520, 0, 60, DFL, 1, 3);
  for (const [y0, y1, s] of [[0, 110, 4], [780, 930, 5], [1650, DFL, 6]]) woodPiece(DX0 + 110, y0, DX1 - DX0 - 220, y1 - y0, 0, s);
  raisedPanel(280, 110, 240, 670, 11); raisedPanel(580, 110, 240, 670, 12); raisedPanel(280, 930, 240, 720, 13); raisedPanel(580, 930, 240, 720, 14);
  for (const x of [280, 520, 580, 820]) line([[x, 0], [x, DFL]], 2, 'rgba(10,3,0,.5)');
  g.fillStyle = rg(KNOB[0], KNOB[1], 10, 150, ['rgba(20,8,2,.55)', 'rgba(20,8,2,.2)', 'rgba(20,8,2,0)']); g.fillRect(DX0, 700, 760, 400);                                     // hand grime round the knob
  for (let i = 0; i < 40; i++) { const sx = DX0 + 80 + hash(i * 3.3) * 600, sy = 1660 + hash(i * 5.1) * 130; line([[sx, sy], [sx + 10 + 30 * hash(i), sy + (hash(i * 7) - .5) * 8]], 1.5 + 2 * hash(i * 2), `rgba(${hash(i * 9) > .5 ? '200,170,130' : '20,8,2'},.35)`); }   // shoe scuffs
  g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(DX0, 0, 6, DFL); g.fillRect(DX1 - 6, 0, 6, DFL); g.restore(); });

// the painted wall and the casing round the door, painted once; the blessed palm (palaspas) tucked over the frame
const WALLC = paint(mk(1500, 2300), (w, h) => { g.save(); g.translate(210, 200);
  g.fillStyle = lg(-210, 0, 1290, 0, ['#8a8270', '#b8ae96', '#a8a088', '#7a7262']); g.fillRect(-210, -200, 1500, 2300);
  stains(-210, -200, 1500, 900, 30, 41); speckle(-210, -200, 1500, 2000, 43); cracks(-200, -150, 300, 500, 3, 47, 'rgba(40,34,26,.45)');
  g.fillStyle = 'rgba(60,50,36,.18)'; g.fillRect(-210, 1560, 1500, 240);                                                                                                             // the dirty band where feet and mops hit
  // casing: 80 px wide, mitred at the top corners, glossy paint chipped at the edges
  const cs = (pts, c) => { poly(pts); g.fillStyle = c; g.fill(); g.strokeStyle = '#1a1208'; g.lineWidth = 2.5; g.stroke(); };
  cs([[DX0 - 80, -80], [DX0, 0], [DX0, DFL], [DX0 - 80, DFL]], lg(DX0 - 80, 0, DX0, 0, ['#d8ccb0', '#b8aa8a', '#6a5e46'])); cs([[DX1 + 80, -80], [DX1, 0], [DX1, DFL], [DX1 + 80, DFL]], lg(DX1, 0, DX1 + 80, 0, ['#5a4e38', '#c8bca0', '#e0d4b8']));
  cs([[DX0 - 80, -80], [DX1 + 80, -80], [DX1, 0], [DX0, 0]], lg(0, -80, 0, 0, ['#e8dcc0', '#9a8e72']));
  for (let i = 0; i < 26; i++) { const side = hash(i * 2.1) > .5, x = side ? DX1 + 4 + 72 * hash(i * 3.3) : DX0 - 76 + 72 * hash(i * 3.3), y = hash(i * 5.7) * DFL; g.fillStyle = 'rgba(70,56,36,.6)'; ell(x, y, 2 + 5 * hash(i * 4), 1.5 + 3 * hash(i * 6)); g.fill(); }
  g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(DX0 - 4, 0, 4, DFL); g.fillRect(DX1, 0, 4, DFL);                                                                                       // the stop shadow
  // the palm cross above the door: woven strips, dried to straw
  g.save(); g.translate(550, -150); g.rotate(-.12); for (let i = 0; i < 9; i++) { const a = -.5 + i * .12; g.strokeStyle = i % 2 ? '#b89a5a' : '#8a6e36'; g.lineWidth = 7; g.beginPath(); g.moveTo(-120 + i * 4, 10); g.quadraticCurveTo(0, -18 + i * 3, 150, -40 + a * 30); g.stroke(); }
  for (let i = 0; i < 4; i++) { rr(-22 + i * 12, -30, 10, 70, 3); g.fillStyle = i % 2 ? '#c8aa66' : '#9a7c40'; g.fill(); } g.strokeStyle = 'rgba(40,26,8,.6)'; g.lineWidth = 1.2; for (let i = 0; i < 30; i++) { const x = -110 + i * 8.5; line([[x, 4 + Math.sin(i) * 3], [x + 4, -2 + Math.sin(i) * 3]], 1, 'rgba(40,26,8,.5)'); } g.restore();
  // the light switch, left of the door, old cream plastic with a yellowed edge
  rr(-120, 820, 74, 118, 8); fs(lg(-120, 0, -46, 0, ['#e8e0c8', '#c8bea0']), 2.5, '#3a3020'); rr(-96, 846, 26, 66, 5); fs('#f0e8d0', 2, '#5a4e38'); line([[-94, 878], [-72, 878]], 2, 'rgba(0,0,0,.3)');
  circ(-83, 830, 3, '#7a7058'); circ(-83, 928, 3, '#7a7058');
  g.restore(); });

// brass knob on a round rose, keyhole in the centre; the lamp makes a hot spot top-left
function brassKnob(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s);
  circ(4, 8, 66, 'rgba(0,0,0,.45)'); circ(0, 0, 62, lg(-62, -62, 62, 62, BRASS)); circ(0, 0, 62, '#1a1004', 3); circ(0, 0, 50, 'rgba(0,0,0,.25)', 3);                          // rose
  circ(6, 12, 46, 'rgba(0,0,0,.5)'); g.fillStyle = rg(-14, -16, 4, 48, ['#fff2c0', '#e8b850', '#a87420', '#4a300c']); g.beginPath(); g.arc(0, 0, 46, 0, TAU); g.fill(); g.strokeStyle = '#1a1004'; g.lineWidth = 3; g.stroke();
  g.save(); g.beginPath(); g.arc(0, 0, 46, 0, TAU); g.clip(); grain(-46, -46, 92, 92, 70, 'rgba(70,40,8,A)', 0, 3); for (let i = 0; i < 10; i++) { const a = hash(i * 3.1) * TAU, r = 10 + 30 * hash(i * 4.4); line([[Math.cos(a) * r, Math.sin(a) * r], [Math.cos(a + .3) * r, Math.sin(a + .3) * r]], 1.2, 'rgba(255,246,210,.6)'); } g.restore();
  circ(-16, -18, 9, 'rgba(255,252,230,.9)'); circ(-6, -24, 3, '#fff');
  g.fillStyle = '#0a0602'; rr(-4, -12, 8, 26, 3); g.fill(); circ(0, -10, 6, '#0a0602'); g.restore(); }
// deadbolt thumb-turn: a slim lever on a round plate; turn 0 = vertical (open), 1 = horizontal (locked)
function thumbTurn(x, y, s, turn) { g.save(); g.translate(x, y); g.scale(s, s); circ(3, 6, 48, 'rgba(0,0,0,.4)'); circ(0, 0, 46, lg(-46, -46, 46, 46, BRASS)); circ(0, 0, 46, '#1a1004', 3);
  g.rotate(-Math.PI / 2 * (1 - turn)); rr(-40, -11, 80, 22, 10); fs(lg(0, -11, 0, 11, ['#f8e0a0', '#c8962e', '#5a3a10']), 2.5, '#1a1004'); line([[-30, -5], [30, -5]], 2, 'rgba(255,250,220,.7)'); g.restore(); }
// door viewer: a brass ring with a domed lens; the lens shows a tiny bright dot of the porch light outside
function peephole(x, y, s, lit = 1) { g.save(); g.translate(x, y); g.scale(s, s); circ(2, 4, 30, 'rgba(0,0,0,.45)'); circ(0, 0, 28, lg(-28, -28, 28, 28, BRASS)); circ(0, 0, 28, '#1a1004', 2.5);
  circ(0, 0, 15, rg(-4, -4, 1, 15, [`rgba(255,240,200,${.5 * lit})`, '#1a2030', '#05070a'])); circ(0, 0, 15, '#0a0602', 2); circ(-5, -5, 3, `rgba(255,255,240,${.9 * lit})`); g.restore(); }
// a butt hinge on the casing side: two leaves, knuckles, four screws
function hinge(x, y) { rr(x - 22, y - 70, 44, 140, 4); fs(lg(x - 22, 0, x + 22, 0, BRASS), 2, '#1a1004'); for (let k = 0; k < 5; k++) { rr(x - 7, y - 70 + k * 28, 14, 26, 6); fs(lg(x - 7, 0, x + 7, 0, ['#5a3a10', '#e8c068', '#5a3a10']), 1.5, '#1a1004'); }
  for (const dy of [-46, -16, 16, 46]) for (const dx of [-14, 14]) { circ(x + dx, y + dy, 4.5, '#8a6420'); line([[x + dx - 3, y + dy - 1], [x + dx + 3, y + dy + 1]], 1.2, '#2a1804'); } }
// screw head with a slot, for plates
function screw(x, y, r, a = .4) { circ(x, y, r, lg(x - r, y - r, x + r, y + r, ['#f0e0b0', '#8a6420', '#3a2408'])); circ(x, y, r, '#1a1004', 1.2); line([[x - Math.cos(a) * r * .8, y - Math.sin(a) * r * .8], [x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8]], r * .35, '#1a1004'); }

// ---- the door chain. Links ~26 px (2.7 cm). The chain is a curve; links alternate face-on (an oval ring) and edge-on (a bar). ----
const CH_LEN = 230;
// the hanging shape between two points for a chain of length Lc: a parabola with sag h from the arc-length rule L = s + 8h^2/(3s)
function chainCurve(a, b, Lc, extra = 0) { const s = Math.hypot(b[0] - a[0], b[1] - a[1]), h = Math.sqrt(Math.max(0, 3 * s * (Lc - s) / 8)) + extra, P = [];
  for (let i = 0; i <= 40; i++) { const u = i / 40; P.push([lerp(a[0], b[0], u), lerp(a[1], b[1], u) + 4 * h * u * (1 - u)]); } return P; }
// walk the curve and drop a link every `step` px of arc length
function chainLinks(P, step = 25, lit = [255, 220, 160]) { let acc = 0, k = 0; const pts = [P[0]]; for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); acc += d; while (acc >= step) { acc -= step; const f = 1 - acc / d; pts.push([lerp(P[i - 1][0], P[i][0], f), lerp(P[i - 1][1], P[i][1], f)]); } }
  for (let i = 0; i < pts.length - 1; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], a = Math.atan2(y1 - y0, x1 - x0); g.save(); g.translate((x0 + x1) / 2, (y0 + y1) / 2); g.rotate(a);
    const q = step / 25, ry = 9 * q, wv = 4.5 * q;
    if (k++ % 2 === 0) { g.lineWidth = wv + 3; g.strokeStyle = '#1a1004'; ell(0, 0, step * .62, ry); g.stroke(); g.lineWidth = wv; g.strokeStyle = lg(0, -ry, 0, ry, ['#fff0c0', '#c8962e', '#5a3a10']); ell(0, 0, step * .62, ry); g.stroke(); g.lineWidth = 1.5 * q; g.strokeStyle = `rgba(${lit},.85)`; g.beginPath(); g.ellipse(0, 0, step * .62, ry, 0, Math.PI * 1.1, Math.PI * 1.6); g.stroke(); }
    else { rr(-step * .62, -wv * .9, step * 1.24, wv * 1.8, wv); fs(lg(0, -wv, 0, wv, ['#f8e0a0', '#a87420', '#3a2408']), 2, '#1a1004'); line([[-step * .4, -wv * .4], [step * .4, -wv * .4]], q, 'rgba(255,250,220,.6)'); }
    g.restore(); } return pts; }
// the slide track screwed to the door and the knob that runs in it; o.strain lifts the plate (screws pulling out)
function chainTrack(x0, x1, y, strain = 0) { const lift = strain * 5; rr(x0, y - 22 - lift * .2, x1 - x0, 44, 6); fs(lg(0, y - 22, 0, y + 22, BRASS), 2.5, '#1a1004'); rr(x0 + 16, y - 5, x1 - x0 - 40, 10, 5); fs('#1a1004');
  for (const sx of [x0 + 10, x1 - 12]) { screw(sx, y - 12 - lift, 5.5, sx * .1); screw(sx, y + 12 - lift * .3, 5.5, sx * .2); if (strain > .2) { g.fillStyle = `rgba(230,200,150,${strain * .8})`; for (let i = 0; i < 4; i++) ell(sx + (hash(i + sx) - .5) * 18, y - 20 - lift + hash(i * 3 + sx) * 6, 3, 1.5), g.fill(); } } }
function chainKnob(x, y, r = 12) { circ(x + 2, y + 3, r + 1, 'rgba(0,0,0,.45)'); circ(x, y, r, rg(x - r * .3, y - r * .3, 1, r, ['#fff4c8', '#d8a848', '#5a3a10'])); circ(x, y, r, '#1a1004', 2); circ(x - r * .35, y - r * .35, r * .2, '#fffbe8'); }
function chainAnchor(x, y) { rr(x - 26, y - 34, 52, 68, 6); fs(lg(x - 26, 0, x + 26, 0, BRASS), 2.5, '#1a1004'); screw(x, y - 20, 5.5, 1); screw(x, y + 20, 5.5, .3); circ(x, y, 9, '#1a1004'); circ(x, y, 6, '#c8962e'); }

// light leaking under the door from the porch, and the shadows of the two feet standing out there.
// feet: [{x, w, a}] screen x of each shoe; the shadow fans out across the floor toward us
function underDoor(y, x0, x1, feet, t, k = 1) { const f = flick(t * .5) * k;
  g.save(); g.globalCompositeOperation = 'screen';
  // the gap itself
  g.fillStyle = `rgba(255,214,150,${.95 * f})`; g.fillRect(x0, y - 9, x1 - x0, 9);
  // the spill: a fan of light along the floor, brightest at the gap
  poly([[x0, y], [x1, y], [x1 + 160, y + 320], [x0 - 160, y + 320]]); g.fillStyle = lg(0, y, 0, y + 320, [`rgba(255,200,130,${.55 * f})`, `rgba(255,190,120,${.16 * f})`, 'rgba(255,190,120,0)']); g.fill(); g.restore();
  // the feet block it: the dark wedge widens with distance from the door, edges soft
  for (const ft of feet) { if (ft.a <= 0) continue; g.save(); g.globalAlpha = ft.a; g.fillStyle = 'rgba(6,4,2,.92)'; g.fillRect(ft.x - ft.w / 2, y - 9, ft.w, 9);
    poly([[ft.x - ft.w / 2, y], [ft.x + ft.w / 2, y], [ft.x + ft.w * .9 + (ft.x - CX) * .35, y + 320], [ft.x - ft.w * .9 + (ft.x - CX) * .35, y + 320]]); g.fillStyle = lg(0, y, 0, y + 320, ['rgba(6,4,2,.85)', 'rgba(6,4,2,.35)', 'rgba(6,4,2,0)']); g.fill(); g.restore(); } }
// the feet outside: they shift weight, step closer before a knock, step back at "labas"
function feetNow(t, back = 0) { const sw = Math.sin(t * 1.3) * 6; return [{ x: 470 + sw - back * 40, w: 96, a: 1 - back * .6 }, { x: 650 + sw * .6 + back * 30, w: 92, a: 1 - back * .6 }]; }

// the floor: glazed ceramic tiles in perspective, grout lines to one vanishing point, the lamp's hot spot sliding on the glaze
function kTileFloor(y0, y1, t, vpx = 540, vpy = 700) { g.fillStyle = lg(0, y0, 0, y1, ['#4a4038', '#6a5e50', '#5a5046']); g.fillRect(-400, y0, 1900, y1 - y0);
  g.save(); g.beginPath(); g.rect(-400, y0, 1900, y1 - y0); g.clip();
  for (let i = -14; i <= 14; i++) { const xb = vpx + i * 230; g.strokeStyle = 'rgba(20,16,12,.65)'; g.lineWidth = 3; g.beginPath(); g.moveTo(vpx + (xb - vpx) * (y0 - vpy) / (y1 + 600 - vpy), y0); g.lineTo(vpx + (xb - vpx) * (y1 - vpy) / (y1 + 600 - vpy), y1); g.stroke(); }
  for (let j = 0; j < 10; j++) { const z = 1 + j * .55, y = vpy + (y0 - vpy) * 1 + (y1 + 600 - vpy) * (1 - 1 / z) * .9; if (y > y1) break; line([[-400, y], [1500, y]], 2 + j, 'rgba(20,16,12,.55)'); }
  speckle(-400, y0, 1900, y1 - y0, 71); for (let i = 0; i < 18; i++) { const x = hash(i * 3.3) * 1500 - 200, y = y0 + hash(i * 5.1) * (y1 - y0); g.fillStyle = 'rgba(255,240,220,.05)'; ell(x, y, 60, 6); g.fill(); }
  g.restore(); }
// rubber slippers by the door, the household's: a pair, one flipped
function kTsinelas(x, y, s, rot, col, flip = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s * .55);      // lying on the floor: the long axis across, foreshortened in depth
  const sole = new Path2D(); sole.moveTo(-120, 0); sole.bezierCurveTo(-120, -50, -40, -52, 0, -40); sole.bezierCurveTo(50, -30, 125, -48, 125, 0); sole.bezierCurveTo(125, 48, 50, 34, 0, 42); sole.bezierCurveTo(-40, 52, -120, 50, -120, 0);
  g.fillStyle = 'rgba(0,0,0,.5)'; g.save(); g.translate(6, 14); g.fill(sole); g.restore();
  g.fillStyle = '#e8e0d0'; g.save(); g.translate(0, 10); g.fill(sole); g.restore();                                                      // the white sole edge under the colour
  g.fillStyle = flip ? '#1e2a3a' : col; g.fill(sole); g.strokeStyle = '#0a0a0a'; g.lineWidth = 3; g.stroke(sole);
  g.save(); g.clip(sole); grain(-125, -55, 250, 110, 50, 'rgba(0,0,0,A)', 0, x); g.fillStyle = 'rgba(255,255,255,.14)'; ell(-30, -18, 70, 16); g.fill(); g.restore();
  if (!flip) { g.strokeStyle = '#141414'; g.lineWidth = 11; g.lineCap = 'round'; g.beginPath(); g.moveTo(-10, -34); g.quadraticCurveTo(40, -4, -10, 34); g.stroke(); line([[40, 0], [80, 0]], 9, '#141414'); circ(80, 0, 7, '#202020'); }
  g.restore(); }
// the whole room view of the door. o: {chain:'on'|'hang', boltTurn, feet:true, door: px the door has opened (r1 uses its own shot)}
function doorSet(t, o = {}) { const ring = doorRing(t) * 1.6, sway = doorSway(t);
  g.fillStyle = '#121014'; g.fillRect(-400, -400, 1900, 2800); g.drawImage(WALLC, -210, -200);
  kTileFloor(DFL, 2400, t);
  // the door leaf rattles in its frame on each knock
  g.save(); g.translate(ring, ring * .3); g.drawImage(DOORC, DX0, 0);
  for (const y of [260, 900, 1540]) hinge(DX0 + 6, y);
  peephole(PEEP[0], PEEP[1], 1, 1); thumbTurn(BOLT[0], BOLT[1], 1, o.boltTurn === undefined ? 1 : o.boltTurn); brassKnob(KNOB[0], KNOB[1], 1);
  const trk = [780, 905]; chainTrack(trk[0], trk[1], CHY); g.restore();
  // the chain: from the anchor on the casing to the knob in the track; each knock bounces the sag
  const an = [DX1 + 42, CHY + 8];
  if (o.chain !== 'hang') { const kn = [trk[0] + 26 + ring, CHY]; chainLinks(chainCurve(an, kn, CH_LEN, sway * 7)); chainKnob(kn[0], kn[1]); }
  else { const th = sway * .18, P = []; for (let i = 0; i <= 20; i++) { const r = i / 20 * CH_LEN; P.push([an[0] + Math.sin(th * (r / CH_LEN)) * r, an[1] + Math.cos(th * r / CH_LEN) * r]); } chainLinks(P); const e = P[P.length - 1]; chainKnob(e[0], e[1] + 8); }
  chainAnchor(an[0], an[1]);
  // dust shaken off the top of the frame by each knock: falls under gravity with drag, drifts, fades
  for (const k of knocks()) { const u = t - k; if (u < 0 || u > 1.6) continue; for (let i = 0; i < 14; i++) { const x0 = DX0 + hash(i * 3.3 + k) * (DX1 - DX0), vy = 60 + 120 * hash(i * 5.7 + k), dr = 2.2;
      const y = -4 + vy * u + 900 * (u - (1 - Math.exp(-dr * u)) / dr) / dr, x = x0 + Math.sin(u * 3 + i) * 12 * u; circ(x, y, 1.6 + 1.8 * hash(i * 7 + k), `rgba(230,215,190,${.7 * (1 - u / 1.6)})`); } }
  // the slippers left at the door
  kTsinelas(260, 1960, 1.05, -.25, '#2a6aa8'); kTsinelas(360, 1990, 1.05, .15, '#2a6aa8', 1);
  if (o.feet !== false) underDoor(DFL, DX0 + 4, DX1 - 4, feetNow(t, o.back || 0), t);
  // light: the porch light under the door, a warm lamp off to the left, the TV glow from behind us
  L(540, DFL + 40, 520, '255,200,130', .9, .12); L(-160, 520, 1000, '255,190,120', 1, .18); L(540, 2100, 900, '140,170,230', .45, .08); }
// ================= bystander, part 1: people. A standing commuter seen from behind, drawn as a plate: anatomy first
// (8-head canon, metres), then clothes over it (jacket, pants, shoes, bag), then folds and seams, then shade, then a rim light.
// Feet at (x, y), s = px per metre. Everything is one smooth bezier contour per garment so nothing reads as tubes. =================

const SKINS = [['#e0b48e', '#b88660', '#7a5236'], ['#c8946a', '#9a6a46', '#5e3c24'], ['#d8a87e', '#aa7a54', '#6a4630']];
const PEOPLE_PAL = {
  jackets: ['#2a3040', '#3a3a3e', '#1e2a22', '#4a3a2a', '#2a2a2e', '#34405a', '#5a5a60', '#3a2a34'],
  pants: ['#1e2a44', '#2a2a2e', '#3a3a3e', '#2a3446', '#1a1a1e', '#4a4236'],
  hair: ['#0c0a0a', '#1a120e', '#0e0c0c', '#2a1c14']
};
// smooth closed outline from control points (Chaikin, n passes), as a Path2D
function SP(P, n = 3) { let Q = P.concat([P[0]]); for (let k = 0; k < n; k++) { const R = []; for (let i = 0; i < Q.length - 1; i++) R.push([Q[i][0] * .75 + Q[i + 1][0] * .25, Q[i][1] * .75 + Q[i + 1][1] * .25], [Q[i][0] * .25 + Q[i + 1][0] * .75, Q[i][1] * .25 + Q[i + 1][1] * .75]); R.push(R[0]); Q = R; }
  const p = new Path2D(); Q.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); p.closePath(); return p; }
// a person from behind, standing, weight on one leg. Units: metres scaled to a 1.7 m body; feet at (x, y); s = px per metre.
// o: {h, build 0..1, fem, hair 'short'|'pony'|'long'|'cap'|'hood', jacket, pants, shoe, bag 'back'|'sling', bagc, capc, turn -1..1, lit -1|1, rimc, skin 0..2, ph, cp (contrapposto 0..1)}
function personBack(x, y, s, t, o = {}) { const h = o.h || 1.68, bd = o.build === undefined ? .5 : o.build, fem = !!o.fem, lit = o.lit || -1, ph = o.ph || 0, sway = Math.sin(t * .6 + ph) * .004;
  g.save(); g.translate(x, y); g.scale(s * h / 1.7, s * h / 1.7); g.rotate(sway); g.lineJoin = 'round'; g.lineCap = 'round'; const k = 1.7 / (s * h);
  const Y = f => -1.7 * f, cp = o.cp === undefined ? 1 : o.cp, hip = .014 * cp;
  const shW = fem ? .172 : .19 + bd * .03, waW = fem ? .118 : .14 + bd * .025, hpW = fem ? .165 : .15 + bd * .02;
  const jc = o.jacket || '#2a3040', pc = o.pants || '#1e2a44', hc = o.hairc || '#0c0a0a', sk = SKINS[o.skin || 0], ink = '#06060a';
  const shade = (x0, x1) => lg(x0, 0, x1, 0, lit < 0 ? ['rgba(255,236,210,.18)', 'rgba(0,0,0,0)', 'rgba(0,0,0,.45)'] : ['rgba(0,0,0,.45)', 'rgba(0,0,0,0)', 'rgba(255,236,210,.18)']);
  const rc = o.rimc || '255,214,160', RIMG = lg(lit * .3, 0, lit * .05, 0, [`rgba(${rc},.95)`, `rgba(${rc},0)`]);
  const paint_ = (P, fill, x0, x1, extra) => { g.fillStyle = fill; g.fill(P); g.save(); g.clip(P); g.fillStyle = shade(x0, x1); g.fillRect(-.5, -2, 1, 2.1); if (extra) extra(); if (o.rim !== false) { g.globalCompositeOperation = 'screen'; g.strokeStyle = RIMG; g.lineWidth = 4.5 * k; g.stroke(P); } g.restore(); g.strokeStyle = ink; g.lineWidth = 2.2 * k; g.stroke(P); };
  const strokes = (n, x0, x1, y0, y1, seed, a) => { g.lineWidth = 1.2 * k; for (let i = 0; i < n; i++) { const xx = x0 + (x1 - x0) * hash(i * 1.7 + seed), yy = y0 + (y1 - y0) * hash(i * 4.3 + seed); g.strokeStyle = hash(i * 2.2 + seed) > .6 ? `rgba(255,255,255,${a * .5})` : `rgba(0,0,0,${a})`; g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx + .006, yy + .025); g.stroke(); } };
  // ---- legs (jeans): the weight leg straight, the free leg's knee a touch bent ----
  for (const sd of [-1, 1]) { const w8 = sd < 0 ? 1 : 0, dy = sd < 0 ? -hip : 0, kb = w8 ? 0 : .012;
    const pts = [[sd * .008, Y(.47) + dy], [sd * .016, Y(.38) + dy], [sd * (.028 + kb), Y(.29)], [sd * .034, Y(.21)], [sd * .044, Y(.12)], [sd * .05, Y(.06)],
      [sd * .108, Y(.055)], [sd * .118, Y(.13)], [sd * (.138 + kb * .5), Y(.21)], [sd * (.128 + kb), Y(.29)], [sd * .152, Y(.37)], [sd * (hpW + .008), Y(.47) + dy]];
    const L_ = SP(pts, 2); paint_(L_, pc, sd * .02, sd * .16, () => { g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1.6 * k; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(sd * .05, Y(.3) + i * .02); g.quadraticCurveTo(sd * .085, Y(.29) + i * .02, sd * .115, Y(.305) + i * .02); g.stroke(); }
      g.strokeStyle = 'rgba(255,255,255,.07)'; g.beginPath(); g.moveTo(sd * .085, Y(.47)); g.quadraticCurveTo(sd * .09, Y(.3), sd * .078, Y(.06)); g.stroke(); strokes(30, sd * .03, sd * .13, Y(.47), Y(.06), sd + ph, .14);
      g.strokeStyle = 'rgba(0,0,0,.3)'; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(sd * .055, Y(.075) + i * .012); g.lineTo(sd * .1, Y(.07) + i * .012); g.stroke(); } });
    // the shoe from behind: rounded heel counter, sole band, a heel tab
    const S_ = SP([[sd * .045, Y(.06)], [sd * .04, -.02], [sd * .05, -.004], [sd * .078, 0], [sd * .105, -.004], [sd * .118, -.02], [sd * .112, Y(.06)]], 2);
    g.fillStyle = o.shoe || '#e8e4dc'; g.fill(S_); g.save(); g.clip(S_); g.fillStyle = shade(sd * .04, sd * .12); g.fillRect(-.3, Y(.08), .6, .2); g.fillStyle = '#c8c4bc'; g.fillRect(-.3, -.016, .6, .016); g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(sd * .074, Y(.065), .01 * sd, .03); g.restore(); g.strokeStyle = ink; g.lineWidth = 2 * k; g.stroke(S_); }
  // ---- backpack behind the arms ----
  if (o.bag === 'back') { const B = SP([[-.15, Y(.8)], [.15, Y(.8)], [.165, Y(.66)], [.155, Y(.56)], [-.155, Y(.56)], [-.165, Y(.66)]], 2); paint_(B, o.bagc || '#1a1a1e', -.16, .16, () => { g.strokeStyle = 'rgba(255,255,255,.14)'; g.lineWidth = 2 * k; g.beginPath(); g.moveTo(-.13, Y(.75)); g.quadraticCurveTo(0, Y(.77), .13, Y(.75)); g.stroke(); g.strokeStyle = 'rgba(0,0,0,.5)'; g.strokeRect(-.1, Y(.67), .2, .14); strokes(30, -.15, .15, Y(.8), Y(.56), 7, .12); }); }
  // ---- torso (jacket): the trapezius slope from the neck, shoulder caps, ribcage, waist, hips, hem ----
  const T_ = SP([[-.06, Y(.865)], [-.12, Y(.85)], [-shW + .02, Y(.825)], [-shW, Y(.8)], [-shW + .01, Y(.74)], [-waW - .02, Y(.66)], [-waW, Y(.6)], [-hpW - .005, Y(.5)], [-hpW, Y(.465) - hip], [0, Y(.46)], [hpW, Y(.465)], [hpW + .005, Y(.5)], [waW, Y(.6)], [waW + .02, Y(.66)], [shW - .01, Y(.74)], [shW, Y(.8)], [shW - .02, Y(.825)], [.12, Y(.85)], [.06, Y(.865)]], 3);
  if (o.bag !== 'back') paint_(T_, jc, -shW, shW, () => { g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 1.8 * k; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * .05, Y(.82)); g.quadraticCurveTo(sd * .11, Y(.74), sd * .085, Y(.62)); g.stroke(); g.beginPath(); g.moveTo(sd * .12, Y(.78)); g.quadraticCurveTo(sd * .15, Y(.74), sd * .14, Y(.69)); g.stroke(); }
    g.beginPath(); g.moveTo(0, Y(.86)); g.lineTo(0, Y(.46)); g.stroke(); g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(-.3, Y(.485) - hip, .6, .025); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(-.07, Y(.875), .14, .03); strokes(60, -shW, shW, Y(.85), Y(.47), ph, .16); });
  else { g.save(); g.clip(T_); g.fillStyle = jc; g.fillRect(-.4, Y(.9), .8, Y(.44) - Y(.9)); g.restore(); const B = SP([[-.15, Y(.8)], [.15, Y(.8)], [.165, Y(.66)], [.155, Y(.56)], [-.155, Y(.56)], [-.165, Y(.66)]], 2); paint_(B, o.bagc || '#1a1a1e', -.16, .16, () => { g.strokeStyle = 'rgba(255,255,255,.14)'; g.lineWidth = 2 * k; g.beginPath(); g.moveTo(-.13, Y(.75)); g.quadraticCurveTo(0, Y(.77), .13, Y(.75)); g.stroke(); g.strokeStyle = 'rgba(0,0,0,.5)'; g.strokeRect(-.1, Y(.67), .2, .14); strokes(30, -.15, .15, Y(.8), Y(.56), 7, .12); }); g.strokeStyle = ink; g.lineWidth = 2.2 * k; g.stroke(T_); }
  if (o.bag === 'sling') { g.strokeStyle = '#2a1a10'; g.lineWidth = .022; g.beginPath(); g.moveTo(.1, Y(.855)); g.lineTo(-.15, Y(.55)); g.stroke(); g.strokeStyle = ink; g.lineWidth = 1.4 * k; g.stroke(); const SB = SP([[-.25, Y(.57)], [-.1, Y(.57)], [-.095, Y(.49)], [-.255, Y(.49)]], 1); paint_(SB, '#3a2416', -.25, -.1); }
  // ---- arms: shoulder cap, upper arm, elbow, forearm, cuff; each its own shape over the torso edge ----
  for (const sd of [-1, 1]) { const A = SP([[sd * (shW - .03), Y(.83)], [sd * (shW + .015), Y(.805)], [sd * (shW + .03), Y(.74)], [sd * (shW + .035), Y(.66)], [sd * (shW + .03), Y(.6)], [sd * (shW + .02), Y(.53)], [sd * (shW - .01), Y(.505)],
      [sd * (shW - .055), Y(.51)], [sd * (shW - .05), Y(.58)], [sd * (shW - .045), Y(.645)], [sd * (shW - .04), Y(.72)], [sd * (shW - .05), Y(.78)]], 3);
    paint_(A, jc, sd * (shW - .06), sd * (shW + .04), () => { g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1.6 * k; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(sd * (shW - .045), Y(.65) + i * .018); g.quadraticCurveTo(sd * (shW - .005), Y(.645) + i * .018, sd * (shW + .03), Y(.655) + i * .018); g.stroke(); }
      g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(-.5, Y(.525), 1, .02); strokes(20, sd * (shW - .05), sd * (shW + .03), Y(.82), Y(.51), sd * 3 + ph, .16); });
    if (o.bag === 'back') { const ST = SP([[sd * .06, Y(.86)], [sd * .1, Y(.845)], [sd * .125, Y(.76)], [sd * .12, Y(.66)], [sd * .095, Y(.66)], [sd * .098, Y(.76)], [sd * .078, Y(.83)]], 2); paint_(ST, o.bagc || '#1a1a1e', -.2, .2); }
    // the hand below the cuff: back of the hand turned a little in, fingers loosely together and curled
    const hx = sd * (shW - .015), hy = Y(.505); const HP = SP([[hx - sd * .028, hy], [hx + sd * .028, hy], [hx + sd * .034, hy + .03], [hx + sd * .033, hy + .065], [hx + sd * .03, hy + .09], [hx + sd * .022, hy + .1], [hx + sd * .016, hy + .092], [hx + sd * .01, hy + .104], [hx + sd * .003, hy + .096], [hx - sd * .004, hy + .106], [hx - sd * .011, hy + .095], [hx - sd * .018, hy + .1], [hx - sd * .026, hy + .085], [hx - sd * .036, hy + .06], [hx - sd * .044, hy + .05], [hx - sd * .04, hy + .03]], 1);
    g.fillStyle = lg(hx - .035, 0, hx + .035, 0, lit * sd < 0 ? [sk[0], sk[1], sk[2]] : [sk[2], sk[1], sk[0]]); g.fill(HP); g.save(); g.clip(HP); g.strokeStyle = 'rgba(90,50,30,.55)'; g.lineWidth = 1.2 * k;
    for (let i = 0; i < 3; i++) { const fx = hx - sd * .014 + sd * i * .013; g.beginPath(); g.moveTo(fx, hy + .062); g.quadraticCurveTo(fx + sd * .002, hy + .08, fx - sd * .001, hy + .098); g.stroke(); } g.beginPath(); g.moveTo(hx - sd * .026, hy + .04); g.quadraticCurveTo(hx - sd * .034, hy + .055, hx - sd * .04, hy + .052); g.stroke(); for (let i = 0; i < 4; i++) { g.fillStyle = 'rgba(255,230,200,.3)'; g.beginPath(); g.ellipse(hx - sd * .02 + sd * i * .013, hy + .058, .005, .003, 0, 0, TAU); g.fill(); }
    g.beginPath(); g.moveTo(hx - sd * .028, hy + .052); g.quadraticCurveTo(hx, hy + .045, hx + sd * .03, hy + .055); g.stroke(); g.fillStyle = 'rgba(255,230,200,.25)'; g.beginPath(); g.ellipse(hx, hy + .025, .02, .012, 0, 0, TAU); g.fill(); g.restore(); g.strokeStyle = '#1a0e06'; g.lineWidth = 1.8 * k; g.stroke(HP); }
  // ---- neck and head: the back of the skull (wide at the crown, narrowing to the jaw), small ears, then the hair ----
  const tu = o.turn || 0, NK = SP([[-.045, Y(.86)], [-.04, Y(.89)], [.04, Y(.89)], [.045, Y(.86)], [.06, Y(.845)], [-.06, Y(.845)]], 2); g.fillStyle = lg(0, Y(.9), 0, Y(.84), [sk[2], sk[1]]); g.fill(NK); g.strokeStyle = '#1a0e06'; g.lineWidth = 1.6 * k; g.stroke(NK);
  const hd = [[0, Y(1.0)], [.055, Y(.997)], [.08, Y(.975)], [.088, Y(.945)], [.084, Y(.915)], [.07, Y(.895)], [.05, Y(.882)], [-.05, Y(.882)], [-.07, Y(.895)], [-.084, Y(.915)], [-.088, Y(.945)], [-.08, Y(.975)], [-.055, Y(.997)]].map(q => [q[0] + tu * .01, q[1]]);
  const hair = o.hair || 'short';
  if (hair !== 'hood') for (const sd of [-1, 1]) { const ex = sd * .084 + tu * .015; const EP = SP([[ex, Y(.935)], [ex + sd * .016, Y(.93)], [ex + sd * .018, Y(.912)], [ex + sd * .008, Y(.9)], [ex, Y(.905)]], 2); g.fillStyle = sk[1]; g.fill(EP); g.strokeStyle = '#1a0e06'; g.lineWidth = 1.4 * k; g.stroke(EP); g.strokeStyle = 'rgba(80,40,24,.6)'; g.beginPath(); g.moveTo(ex + sd * .006, Y(.928)); g.quadraticCurveTo(ex + sd * .013, Y(.918), ex + sd * .006, Y(.906)); g.stroke(); }
  const HD = SP(hd, 3); g.fillStyle = sk[1]; g.fill(HD);
  if (hair === 'hood') { const HO = SP([[-.12, Y(.83)], [-.115, Y(.93)], [-.07, Y(1.01)], [0, Y(1.025)], [.07, Y(1.01)], [.115, Y(.93)], [.12, Y(.83)]], 3); paint_(HO, jc, -.12, .12, () => { g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1.6 * k; g.beginPath(); g.moveTo(0, Y(1.02)); g.lineTo(0, Y(.85)); g.stroke(); strokes(30, -.11, .11, Y(1.0), Y(.84), 5, .16); }); }
  else { const hb = hair === 'cap' ? .905 : .893, HR = SP(hd.slice(0, 6).concat([[.068 + tu * .01, Y(hb)], [-.068 + tu * .01, Y(hb)]], hd.slice(8)), 3);
    g.save(); g.clip(HD); g.fillStyle = hc; g.fill(HR); g.save(); g.clip(HR); g.lineWidth = 1.2 * k; for (let i = 0; i < 90; i++) { const a = -Math.PI + i / 89 * Math.PI, sx = Math.cos(a) * .088; g.strokeStyle = hash(i * 3.1) > .72 ? 'rgba(130,104,86,.4)' : 'rgba(0,0,0,.55)'; g.beginPath(); g.moveTo(sx * .2, Y(1.0)); g.quadraticCurveTo(sx * .85, Y(.97), sx * 1.05, Y(hb) + .002); g.stroke(); } g.restore();
    g.strokeStyle = hc; g.lineWidth = 1.4 * k; for (let i = 0; i < 24; i++) { const xx = -.066 + i / 23 * .132; g.beginPath(); g.moveTo(xx, Y(hb) - .006); g.lineTo(xx + (hash(i) - .5) * .006, Y(hb) + .006 + .004 * hash(i * 2)); g.stroke(); } g.restore();
    g.strokeStyle = ink; g.lineWidth = 2 * k; g.stroke(HD);
    if (hair === 'pony') { const sw2 = Math.sin(t * 1.3 + ph) * .008; const PT = SP([[-.022, Y(.955)], [-.04 + sw2, Y(.9)], [-.03 + sw2, Y(.84)], [-.004 + sw2 * 1.5, Y(.8)], [.018 + sw2, Y(.84)], [.035, Y(.9)], [.022, Y(.955)]], 3); g.fillStyle = hc; g.fill(PT); g.save(); g.clip(PT); g.lineWidth = 1.2 * k; for (let i = 0; i < 14; i++) { g.strokeStyle = i < 4 ? 'rgba(130,104,86,.45)' : 'rgba(0,0,0,.5)'; g.beginPath(); g.moveTo(-.02 + i * .003, Y(.95)); g.quadraticCurveTo(-.03 + i * .004 + sw2, Y(.87), -.006 + i * .0015 + sw2 * 1.5, Y(.8)); g.stroke(); } g.restore(); g.strokeStyle = ink; g.lineWidth = 1.6 * k; g.stroke(PT);
      g.fillStyle = '#5a1a2a'; g.beginPath(); g.ellipse(0, Y(.955), .026, .009, 0, 0, TAU); g.fill(); }
    if (hair === 'long') { const LH = SP([[-.088, Y(.95)], [-.1, Y(.88)], [-.11, Y(.8)], [-.1, Y(.74)], [0, Y(.735)], [.1, Y(.74)], [.11, Y(.8)], [.1, Y(.88)], [.088, Y(.95)], [.06, Y(.99)], [-.06, Y(.99)]], 3); g.fillStyle = hc; g.fill(LH); g.save(); g.clip(LH); g.lineWidth = 1.2 * k; for (let i = 0; i < 50; i++) { const xx = -.1 + i * .004; g.strokeStyle = hash(i) > .72 ? 'rgba(130,104,86,.4)' : 'rgba(0,0,0,.45)'; g.beginPath(); g.moveTo(xx * .5, Y(.99)); g.bezierCurveTo(xx * 1.1, Y(.92), xx * 1.05, Y(.82), xx, Y(.74)); g.stroke(); } g.restore(); g.strokeStyle = ink; g.lineWidth = 1.8 * k; g.stroke(LH); }
    if (hair === 'cap') { const CP = SP([[-.091, Y(.93)], [-.088, Y(.985)], [-.05, Y(1.012)], [0, Y(1.02)], [.05, Y(1.012)], [.088, Y(.985)], [.091, Y(.93)]], 3); paint_(CP, o.capc || '#1a2a4a', -.09, .09, () => { g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1.4 * k; for (const sx of [-.05, 0, .05]) { g.beginPath(); g.moveTo(sx * .3, Y(1.018)); g.quadraticCurveTo(sx, Y(.99), sx * 1.1, Y(.935)); g.stroke(); } });
      g.fillStyle = 'rgba(0,0,0,.55)'; g.beginPath(); g.roundRect(-.032, Y(.945), .064, .016, .005); g.fill(); } }
  // ---- rim light on the lit edge ----
  if (o.rim !== false) { g.save(); g.globalCompositeOperation = 'screen'; const rc = o.rimc || '255,214,160', rg_ = lg(lit * .25, 0, 0, 0, [`rgba(${rc},.95)`, `rgba(${rc},0)`]);
    for (const P of [HD]) { g.save(); g.clip(P); g.strokeStyle = rg_; g.lineWidth = 4 * k; g.stroke(P); g.restore(); } g.restore(); }
  g.restore(); }

// ---- skin plate helpers: fill a closed outline with a 3-tone gradient, then interior lines, then the ink edge ----
function skinFill(P, sk, x0, y0, x1, y1) { g.fillStyle = lg(x0, y0, x1, y1, [sk[0], sk[1], sk[2]]); g.fill(P); }
function inkLine(pts, w = 1.6, c = 'rgba(90,50,30,.55)') { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); pts.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke(); }
function nailAt(x, y, a, w, h) { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.ellipse(0, 0, w, h, 0, 0, TAU); g.fillStyle = 'rgba(246,222,210,.85)'; g.fill(); g.strokeStyle = 'rgba(110,64,50,.55)'; g.lineWidth = 1.2; g.stroke(); g.fillStyle = 'rgba(255,255,255,.45)'; g.beginPath(); g.ellipse(-w * .2, -h * .3, w * .4, h * .2, 0, 0, TAU); g.fill(); g.restore(); }
// ---- a hand lying palm down on the floor, limp. One outline: wrist, the back of the hand, four fingers lying together, tips curled to the floor. Fingers point to +x. ----
function limpHand(x, y, s, t, o = {}) { const sk = SKINS[o.skin || 1]; g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s);
  g.fillStyle = 'rgba(0,0,0,.5)'; g.beginPath(); g.ellipse(50, 30, 190, 46, 0, 0, TAU); g.fill();
  const SL = SP([[-440, -70], [-200, -78], [-70, -60], [-58, 0], [-66, 62], [-200, 80], [-440, 90]], 2); g.fillStyle = lg(0, -78, 0, 90, ['#3a4258', '#22283a', '#10141e']); g.fill(SL);
  g.save(); g.clip(SL); for (let k = 0; k < 6; k++) inkLine([[-420 + k * 62, -76], [-396 + k * 62, 0], [-424 + k * 66, 90]], 3, 'rgba(0,0,0,.4)'); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(-100, -90, 40, 190); g.restore(); g.strokeStyle = '#05050a'; g.lineWidth = 3; g.stroke(SL);
  // the thumb, under and to the near side
  const TH = SP([[-10, 34], [30, 40], [62, 58], [80, 72], [78, 84], [60, 86], [24, 70], [-14, 56]], 2); skinFill(TH, sk, 0, 30, 0, 90); g.save(); g.clip(TH); inkLine([[46, 52], [44, 72]], 1.4); g.restore(); nailAt(70, 76, .6, 9, 6); g.strokeStyle = '#24140a'; g.lineWidth = 2.4; g.stroke(TH);
  // the hand: one contour, fingers together, notches between the tips
  const H = SP([[-60, -40], [0, -48], [60, -50], [104, -50], [146, -48], [162, -40], [162, -28], [148, -22], [132, -20], [150, -16], [172, -10], [178, 0], [170, 10], [150, 12], [134, 12], [150, 16], [166, 24], [166, 36], [152, 40], [134, 38], [146, 46], [144, 56], [128, 58], [100, 56], [60, 52], [10, 48], [-60, 44]], 1);
  skinFill(H, sk, 0, -50, 0, 54); g.save(); g.clip(H);
  inkLine([[132, -20], [104, -20], [80, -18]], 2.6, 'rgba(70,36,20,.8)'); inkLine([[134, 12], [108, 10], [82, 6]], 2.6, 'rgba(70,36,20,.8)'); inkLine([[134, 38], [108, 36], [80, 30]], 2.6, 'rgba(70,36,20,.8)');      // where the fingers press together
  for (const [x0, y0, y1] of [[118, -44, -26], [126, -22, 4], [122, 8, 30], [116, 34, 52]]) { inkLine([[x0, y0], [x0 + 4, (y0 + y1) / 2], [x0, y1]], 1.3, 'rgba(90,50,30,.4)'); inkLine([[x0 + 24, y0 + 2], [x0 + 27, (y0 + y1) / 2], [x0 + 24, y1 - 2]], 1.2, 'rgba(90,50,30,.35)'); }   // joint creases
  for (const [kx, ky] of [[84, -36], [88, -10], [86, 16], [80, 40]]) { g.fillStyle = 'rgba(255,232,205,.24)'; g.beginPath(); g.ellipse(kx, ky, 12, 8, 0, 0, TAU); g.fill(); }                                                    // knuckles catching light
  inkLine([[-50, -20], [20, -24], [78, -34]], 2.4, 'rgba(110,64,40,.3)'); inkLine([[-50, 0], [24, -2], [84, -8]], 2.4, 'rgba(110,64,40,.3)'); inkLine([[-50, 20], [24, 18], [82, 20]], 2.4, 'rgba(110,64,40,.3)');   // tendons
  inkLine([[-58, 8], [-20, -4], [12, 14], [40, 4]], 4, 'rgba(70,90,130,.25)');                                                                                                                              // a vein
  g.fillStyle = lg(0, -50, 0, 54, ['rgba(255,232,205,.18)', 'rgba(0,0,0,0)', 'rgba(0,0,0,.3)']); g.fillRect(-70, -60, 260, 120); g.restore();
  nailAt(154, -34, .2, 9, 6.5); nailAt(168, -2, .1, 9, 6.5); nailAt(158, 28, 0, 8.5, 6); nailAt(138, 50, -.1, 7.5, 5.5);
  g.strokeStyle = '#24140a'; g.lineWidth = 2.6; g.stroke(H); g.restore(); }
// ---- the pointing hand, seen from the thumb side: a fist with the index straight out, the thumb lying across the curled middle finger. Points along +x. ----
function pointHand(x, y, s, ang, t, o = {}) { const sk = SKINS[o.skin || 0]; g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
  const SL = SP([[-520, -96], [-260, -100], [-112, -76], [-96, 10], [-104, 96], [-260, 120], [-520, 130]], 2); g.fillStyle = lg(0, -100, 0, 130, ['#5a5e70', '#2a2e3a', '#14161e']); g.fill(SL);
  g.save(); g.clip(SL); for (let k = 0; k < 7; k++) inkLine([[-500 + k * 64, -96], [-470 + k * 64, 10], [-500 + k * 66, 130]], 4, 'rgba(0,0,0,.4)'); g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(-160, -110, 64, 250); g.restore(); g.strokeStyle = '#05050a'; g.lineWidth = 3.5; g.stroke(SL);
  // the fist and the index in one outline
  const H = SP([[-96, -52], [-20, -62], [40, -60], [110, -52], [180, -44], [204, -40], [214, -30], [206, -20], [180, -16], [110, -14], [82, -12], [96, 4], [96, 24], [84, 36], [88, 50], [82, 66], [68, 76], [70, 88], [60, 100], [40, 106], [0, 108], [-50, 100], [-96, 84]], 2);
  skinFill(H, sk, 0, -62, 0, 108); g.save(); g.clip(H);
  inkLine([[82, -12], [66, -6]], 1.8); inkLine([[84, 36], [62, 34], [40, 38]], 1.8); inkLine([[68, 76], [48, 72], [24, 76]], 1.8);                         // the curled fingers' edges against each other
  for (const jx of [118, 168]) { inkLine([[jx, -50], [jx + 3, -32], [jx, -16]], 1.4); inkLine([[jx + 5, -48], [jx + 8, -32], [jx + 5, -18]], 1.1, 'rgba(90,50,30,.35)'); }   // index joints
  inkLine([[90, 2], [80, 18], [86, 32]], 1.4, 'rgba(90,50,30,.4)'); inkLine([[80, 44], [72, 58], [76, 70]], 1.4, 'rgba(90,50,30,.4)');                         // curled middle-joint creases
  g.fillStyle = 'rgba(255,232,205,.3)'; g.beginPath(); g.ellipse(150, -42, 60, 6, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(40, -50, 50, 8, 0, 0, TAU); g.fill();      // light along the top edge
  g.fillStyle = lg(0, -62, 0, 108, ['rgba(0,0,0,0)', 'rgba(0,0,0,0)', 'rgba(0,0,0,.32)']); g.fillRect(-100, -70, 320, 190); g.restore();
  nailAt(196, -38, 0, 12, 6); g.strokeStyle = '#24140a'; g.lineWidth = 2.8; g.stroke(H);
  // the thumb on top, tip resting against the middle finger's middle joint
  const TH = SP([[-40, -10], [10, -24], [52, -18], [76, -8], [80, 4], [70, 10], [40, 10], [0, 14], [-40, 20]], 2); skinFill(TH, sk, 0, -24, 0, 20); g.save(); g.clip(TH); inkLine([[28, -18], [26, 10]], 1.4); g.fillStyle = 'rgba(255,232,205,.3)'; g.beginPath(); g.ellipse(20, -16, 34, 4, 0, 0, TAU); g.fill(); g.restore();
  nailAt(68, -6, .1, 10, 6); g.strokeStyle = '#24140a'; g.lineWidth = 2.4; g.stroke(TH);
  g.restore(); }

// ================= lindol, part 0: shared bits from the bystander reel (right-rail icons, the wooden tabletop) =================
function railIcon(kind, t, t0, ty) { const u = t - t0; if (u < 0 || u > 3.2) return; reset(); const k = clamp(u / .5), out = 1 - sm(t, t0 + 2.7, t0 + 3.2), p = ss(clamp((u - .6) / .9)), x = lerp(CX, 980, p), y = lerp(860, ty, p), sc = lerp(1.5, .7, p) * back(k, 1.6);
  g.save(); g.globalAlpha = out; g.translate(x, y + Math.sin(u * 9) * 8 * (1 - p)); g.scale(sc, sc); glass(-90, -90, 180, 180, 40, '#ffd040', 4, '#ffd040'); g.strokeStyle = '#ffffff'; g.lineWidth = 10; g.lineJoin = 'round'; g.lineCap = 'round';
  if (kind === 'save') { g.beginPath(); g.moveTo(-34, -50); g.lineTo(34, -50); g.lineTo(34, 54); g.lineTo(0, 24); g.lineTo(-34, 54); g.closePath(); g.stroke(); }
  if (kind === 'comment') { g.beginPath(); g.ellipse(0, -6, 52, 42, 0, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(-24, 30); g.lineTo(-40, 56); g.lineTo(-2, 36); g.stroke(); }
  if (kind === 'share') { g.beginPath(); g.moveTo(-46, 40); g.quadraticCurveTo(-40, -20, 20, -20); g.lineTo(20, -46); g.lineTo(56, -6); g.lineTo(20, 32); g.lineTo(20, 6); g.quadraticCurveTo(-20, 6, -46, 40); g.stroke(); }
  g.restore();
  if (p > .95) { g.save(); g.globalAlpha = out * (.5 + .5 * Math.sin(u * 10)); g.strokeStyle = '#ffd040'; g.lineWidth = 6; g.beginPath(); g.arc(980, ty, 80 + 20 * Math.sin(u * 6), 0, TAU); g.stroke(); g.restore(); } }
function tableTop(y, seed = 3) { g.fillStyle = lg(0, y, 0, 2400, ['#5a3218', '#3a1e0c', '#1e0e06']); g.fillRect(-400, y, 1900, 2400 - y);
  for (let i = 0; i < 160; i++) { const yy = y + Math.pow(hash(i * 1.7 + seed), 1.6) * (2400 - y), a = .1 + .25 * hash(i * 3.3); g.strokeStyle = hash(i * 2.2) > .78 ? `rgba(255,200,140,${a * .5})` : `rgba(14,6,2,${a})`; g.lineWidth = 1 + 2.5 * hash(i * 4.4); g.beginPath(); for (let s = 0; s <= 30; s++) { const x = -400 + s * 64, d = Math.sin(s * .3 + i) * 4; s ? g.lineTo(x, yy + d) : g.moveTo(x, yy + d); } g.stroke(); }
  line([[-400, y], [1500, y]], 4, 'rgba(255,220,170,.3)'); }

// ================= charger, part 1: the bedroom at night. The pillow, the phone charging on it, the cable to the wall; the sleeper from behind; the flare; the morning after. =================

// the bedroom, painted once: a wall with a curtained window (street light behind), a wooden headboard, the bed with its sheet, a nightstand
const BEDC = paint(mk(1500, 2300), (w, h) => { g.save(); g.translate(210, 200);
  g.fillStyle = lg(-210, 0, 1290, 0, ['#2a2e3a', '#3a3e4c', '#323646', '#22262e']); g.fillRect(-210, -200, 1500, 1500); stains(-210, -200, 1500, 900, 24, 111); speckle(-210, -200, 1500, 1500, 113);
  // the window: frame, the curtain folds, the street light coming through the gap
  rr(640, 60, 560, 620, 6); fs('#141820', 8, '#0a0c10'); g.fillStyle = lg(860, 0, 980, 0, ['rgba(255,190,110,0)', 'rgba(255,190,110,.55)', 'rgba(255,190,110,0)']); g.fillRect(860, 70, 120, 600);
  for (const [x0, x1] of [[600, 900], [940, 1240]]) { for (let i = 0; i < 12; i++) { const x = x0 + i * (x1 - x0) / 12; g.fillStyle = i % 2 ? '#3a2a44' : '#2a1e34'; g.fillRect(x, 20, (x1 - x0) / 12 + 1, 700); } g.fillStyle = lg(x0, 0, x1, 0, ['rgba(0,0,0,.4)', 'rgba(0,0,0,0)', 'rgba(0,0,0,.4)']); g.fillRect(x0, 20, x1 - x0, 700); }
  line([[580, 20], [1260, 20]], 10, '#8a8e94');
  // headboard
  woodPiece(-160, 520, 900, 420, 0, 117); g.strokeStyle = '#0c0604'; g.lineWidth = 4; g.strokeRect(-160, 520, 900, 420); for (let i = 0; i < 5; i++) { rr(-120 + i * 170, 570, 140, 300, 10); g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = 4; g.stroke(); }
  // the bed: mattress, the fitted sheet, the floor
  g.fillStyle = lg(0, 940, 0, 1300, ['#c8c4d4', '#9a96a8', '#6a6678']); g.fillRect(-200, 940, 1100, 360); g.fillStyle = '#1a1820'; g.fillRect(-210, 1300, 1500, 900);
  // the nightstand on the right with a lamp switched off and an alarm clock
  rr(940, 980, 300, 320, 8); fs(lg(940, 0, 1240, 0, ['#4a2a14', '#6a3e1e', '#3a2010']), 4, '#0c0604'); rr(960, 1100, 260, 70, 4); g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 3; g.stroke(); circ(1090, 1135, 9, '#c8962e');
  g.restore(); });
// the blanket over the bed: a patterned kumot in folds, the body's shape under it (a rise for the shoulder and hip)
function blanket(t, o = {}) { const br = Math.sin(t * 1.4) * 4 * (o.breathe === undefined ? 1 : o.breathe); const B = SP([[-200, 1180], [40, 1120 - br], [250, 1090 - br], [420, 1150], [600, 1110 - br * .6], [820, 1160], [940, 1190], [940, 1500], [-200, 1500]], 3);
  g.fillStyle = lg(0, 1080, 0, 1500, ['#7a3a4a', '#5a2a38', '#2a121c']); g.fill(B); g.save(); g.clip(B);
  for (let i = 0; i < 26; i++) { line([[-200 + i * 50, 1080], [-240 + i * 56, 1500]], 3, 'rgba(255,200,180,.12)'); } for (let i = 0; i < 10; i++) line([[-200, 1120 + i * 40], [940, 1140 + i * 40 + Math.sin(i) * 10]], 3, 'rgba(255,200,180,.1)');
  for (let i = 0; i < 7; i++) { g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 8; g.beginPath(); g.moveTo(-150 + i * 160, 1160); g.quadraticCurveTo(-110 + i * 160, 1300, -160 + i * 170, 1500); g.stroke(); } g.restore(); g.strokeStyle = '#0c0608'; g.lineWidth = 3; g.stroke(B); }
// the pillow: a soft rounded slab with a seam and folds
function pillow(x, y, s, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); const P = SP([[-300, -40], [-120, -80], [120, -78], [300, -40], [320, 30], [300, 90], [100, 110], [-120, 112], [-300, 90], [-320, 30]], 3);
  g.fillStyle = 'rgba(0,0,0,.4)'; g.save(); g.translate(14, 20); g.fill(P); g.restore(); g.fillStyle = lg(0, -80, 0, 112, ['#f0ece4', '#d8d4cc', '#a8a49c']); g.fill(P); g.save(); g.clip(P);
  for (let i = 0; i < 6; i++) inkLine([[-260 + i * 100, -60], [-240 + i * 100, 20], [-270 + i * 104, 100]], 2, 'rgba(90,86,80,.35)'); g.fillStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.ellipse(-80, -30, 160, 30, 0, 0, TAU); g.fill();
  if (o.scorch) { const k = o.scorch; g.fillStyle = rg(o.sx || 120, o.sy || 10, 4, 190 * k, ['rgba(10,6,4,.95)', 'rgba(40,20,10,.85)', 'rgba(120,70,30,.5)', 'rgba(160,110,60,0)']); g.fillRect(-320, -90, 640, 210); for (let i = 0; i < 18; i++) { const a = hash(i * 3.3) * TAU, r = 120 * k * (.8 + .4 * hash(i)); circ((o.sx || 120) + Math.cos(a) * r, (o.sy || 10) + Math.sin(a) * r * .5, 4 + 6 * hash(i * 2), 'rgba(255,140,60,.5)'); } }
  g.restore(); g.strokeStyle = '#4a4640'; g.lineWidth = 3; g.stroke(P); g.restore(); }
// the phone lying face up: case, screen (music player), the cable going off to the wall; heat shimmer above it; o.flare 0..1 bursts into flame
function pillowPhone(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || -.25); g.scale(s, s * .62);
  if (!o.burnt) { g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.roundRect(-70, -128, 152, 268, 26); g.fill(); }
  g.beginPath(); g.roundRect(-76, -140, 152, 280, 26); g.fillStyle = o.burnt ? '#0a0806' : '#1a1a20'; g.fill(); g.strokeStyle = '#05050a'; g.lineWidth = 3; g.stroke();
  if (!o.burnt) { g.beginPath(); g.roundRect(-66, -130, 132, 260, 18); g.fillStyle = lg(0, -130, 0, 130, ['#2a1a4a', '#5a2a6a', '#1a1a3a']); g.fill(); rr(-40, -100, 80, 80, 8); g.fillStyle = lg(-40, -100, 40, -20, ['#e86a4a', '#8a2a6a']); g.fill();
    for (let i = 0; i < 14; i++) { const hh = 6 + 26 * Math.abs(Math.sin(t * 6 + i * .9)); g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(-52 + i * 7.6, 20 - hh / 2, 4, hh); } g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(-50, 60, 100, 4); g.fillStyle = '#ff6a4a'; g.fillRect(-50, 60, 100 * ((t * .02) % 1), 4);
    g.fillStyle = '#fff'; g.font = '14px Anton'; g.textAlign = 'right'; g.fillText((o.batt || 100) + '%', 58, -112); g.fillStyle = '#4ae07a'; g.fillRect(-58, -120, 10, 12); }
  else { g.fillStyle = 'rgba(60,30,10,.6)'; g.beginPath(); g.moveTo(-60, -40); g.lineTo(20, -120); g.lineTo(60, 40); g.lineTo(-10, 120); g.closePath(); g.fill(); for (let i = 0; i < 6; i++) inkLine([[-50 + i * 20, -100], [-40 + i * 18, 0], [-50 + i * 22, 110]], 2, 'rgba(255,120,40,.35)'); }
  g.restore();
  // the cable from the bottom of the phone, across the pillow, to the wall outlet off to the left
  if (o.cable !== false) { g.strokeStyle = '#e8e8ec'; g.lineWidth = 7 * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 30 * s, y + 70 * s * .62); g.bezierCurveTo(x - 160 * s, y + 160 * s, x - 400 * s, y + 40 * s, x - 700 * s, y - 120 * s); g.stroke(); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 2; g.stroke(); }
  // heat shimmer: wavy transparent strokes rising
  if (o.heat) { g.save(); g.globalCompositeOperation = 'screen'; for (let i = 0; i < 6; i++) { g.strokeStyle = `rgba(255,140,60,${.12 * o.heat})`; g.lineWidth = 10; g.beginPath(); for (let k = 0; k <= 20; k++) { const u = k / 20, yy = y - u * 260, xx = x - 60 + i * 24 + Math.sin(u * 8 + t * 5 + i) * 12; k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); } g.restore(); L(x, y, 300 * o.heat, '255,110,40', .8 * o.heat, .3); }
  // the flare: an orange burst, sparks thrown out ballistically, then smoke
  if (o.flare) { const u = o.flare; g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = rg(x, y, 10, 420 * Math.min(1, u * 3), ['rgba(255,240,200,1)', 'rgba(255,150,40,.8)', 'rgba(255,60,20,.3)', 'rgba(0,0,0,0)']); g.fillRect(x - 500, y - 500, 1000, 1000);
      for (let i = 0; i < 40; i++) { const a = -Math.PI * hash(i * 3.3) - .1, v = 400 + 900 * hash(i * 5.7), tt = u * 1.2, sx = x + Math.cos(a) * v * tt, sy = y + Math.sin(a) * v * tt + .5 * 2400 * tt * tt; circ(sx, sy, 3 + 3 * hash(i), `rgba(255,${180 + 60 * hash(i * 2) | 0},80,${Math.max(0, 1 - u * 1.4)})`); } g.restore();
    for (let i = 0; i < 10; i++) { const r = 80 + 200 * u + 40 * hash(i); g.fillStyle = `rgba(40,36,34,${.4 * Math.min(1, u * 2)})`; g.beginPath(); g.arc(x + (hash(i) - .5) * 200, y - 200 * u - 160 * hash(i * 3), r, 0, TAU); g.fill(); }
    L(x, y, 1200 * Math.min(1, u * 2), '255,140,40', 1.4 * Math.max(0, 1 - u * .6), .5); } }
// the sleeper, from behind: the back of her head on the pillow, hair spread, an earbud wire, the shoulder under the blanket
function sleeper(x, y, s, t, o = {}) { const br = Math.sin(t * 1.4) * .01; g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-.12); g.lineJoin = 'round';
  const HD = SP([[0, -120], [80, -110], [118, -60], [120, 10], [96, 70], [40, 100], [-40, 100], [-96, 70], [-120, 10], [-118, -60], [-80, -110]], 3); g.fillStyle = '#0c0a0c'; g.fill(HD);
  g.save(); g.clip(HD); for (let i = 0; i < 70; i++) { const y0 = -120 + i * 3.2, w_ = Math.sqrt(Math.max(0, 1 - ((y0 + 10) / 115) ** 2)) * 120; g.strokeStyle = hash(i * 3.1) > .82 ? 'rgba(130,104,120,.3)' : 'rgba(0,0,0,.45)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-w_, y0); g.bezierCurveTo(-w_ * .3, y0 - 14, w_ * .3, y0 + 10, w_ + 30, y0 + 20); g.stroke(); } g.restore(); g.strokeStyle = '#05050a'; g.lineWidth = 3; g.stroke(HD);
  // hair fanned out on the pillow
  for (let i = 0; i < 30; i++) { const a = -.4 + i * .05; g.strokeStyle = i % 5 ? 'rgba(10,8,10,.85)' : 'rgba(90,70,80,.6)'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(Math.cos(a) * 100, Math.sin(a) * 60 - 20); g.quadraticCurveTo(Math.cos(a) * 180, Math.sin(a) * 120 - 40 + Math.sin(i) * 10, Math.cos(a) * 240, Math.sin(a) * 150 - 50); g.stroke(); }
  // the earbud wire from the ear to the phone
  g.strokeStyle = '#f0f0f4'; g.lineWidth = 4; g.beginPath(); g.moveTo(108, 0); g.bezierCurveTo(170, 60, 200, 30, o.toX || 260, o.toY || 20); g.stroke(); circ(110, 0, 10, '#f8f8fc'); circ(110, 0, 10, '#2a2a2e', 2);
  g.restore();
  // shoulder rising under the blanket
  const SHD = SP([[x - 260 * s, y + 80 * s], [x - 80 * s, y - 10 * s - br * 400], [x + 160 * s, y + 20 * s], [x + 320 * s, y + 120 * s], [x - 260 * s, y + 200 * s]], 3); g.fillStyle = lg(0, y - 20 * s, 0, y + 200 * s, ['#7a3a4a', '#4a2030']); g.fill(SHD); g.strokeStyle = '#0c0608'; g.lineWidth = 3; g.stroke(SHD); }
// the whole bed shot
function cgBedroom(t, o = {}) { g.fillStyle = '#0c0c10'; g.fillRect(-400, -400, 1900, 2800); g.drawImage(BEDC, -210, -200);
  // the wall outlet left of the headboard
  rr(-170, 840, 90, 130, 8); fs('#e8e4d8', 2, '#3a3a36'); for (const dy of [880, 930]) { g.fillStyle = '#1a1a1a'; g.fillRect(-140, dy, 8, 18); g.fillRect(-118, dy, 8, 18); }
  blanket(t, { breathe: o.sleeper ? 1 : 0 }); pillow(380, 1010, 1.05, { scorch: o.scorch, sx: 140, sy: 0 });
  if (o.sleeper) sleeper(300, 1000, .95, t, { toX: 160, toY: 20 });
  if (o.phone !== false) pillowPhone(560, 1000, 1.0, t, { heat: o.heat || 0, flare: o.flare || 0, burnt: o.burnt, batt: o.batt });
  L(920, 300, 900, '255,190,110', .7, .12); if (!o.morning) L(560, 1000, 520, '170,120,255', .9, .25); }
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
// ================= yosi, part 1: the hand, the cigarette, the lighter; the sari-sari window. Daga look: hero object, ink lines, lamp-lit, hands only. =================
const wN = (id, i) => { const l = LN[id]; return l && l.words && l.words[i] ? l.words[i][1] : (l ? l.t0 : 0); };   // the i-th spoken word (for repeated words like "five")

// a cigarette pointing along +x: white paper, the gold filter with its speckle, the burn line; lit 0..1 makes the tip an ember with ash
function ysCig(x, y, s, ang, t, o = {}) { const len = o.len || 300, lit = o.lit || 0, burnt = (o.burnt || 0) * len * .5; g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s); const r = 13, L2 = len - burnt;
  g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(4, r + 2, L2, 6);
  // filter
  rr(0, -r, 92, r * 2, 4); g.fillStyle = lg(0, -r, 0, r, ['#f0c070', '#d8962e', '#8a5a18']); g.fill(); g.save(); g.clip(); for (let i = 0; i < 70; i++) circ(4 + hash(i * 1.3) * 86, -r + hash(i * 2.7) * r * 2, 1.4, 'rgba(120,60,10,.45)'); g.restore(); g.strokeStyle = '#3a2008'; g.lineWidth = 2; g.stroke();
  line([[90, -r], [90, r]], 3, 'rgba(200,170,90,.9)');
  // paper
  rr(92, -r, L2 - 92, r * 2, 2); g.fillStyle = lg(0, -r, 0, r, ['#ffffff', '#ece8e0', '#a8a49c']); g.fill(); g.strokeStyle = '#4a4640'; g.lineWidth = 2; g.stroke();
  inkLine([[100, -4], [L2 - 10, -4]], 1, 'rgba(120,116,108,.35)');
  if (lit > 0) { // ash cap and ember
    g.fillStyle = '#6a6460'; rr(L2 - 22, -r + 1, 22, r * 2 - 2, 3); g.fill(); for (let i = 0; i < 8; i++) line([[L2 - 20 + i * 3, -r + 2], [L2 - 18 + i * 3, r - 2]], 1, 'rgba(30,28,26,.5)');
    const fl = .7 + .3 * Math.sin(t * 9) * Math.sin(t * 5.3); g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = rg(L2 - 4, 0, 1, 40 * lit, [`rgba(255,240,180,${lit})`, `rgba(255,110,30,${.9 * lit * fl})`, 'rgba(255,40,0,0)']); g.fillRect(L2 - 50, -50, 100, 100); g.restore();
    g.fillStyle = `rgba(255,${120 + 80 * fl | 0},40,${lit})`; g.beginPath(); g.ellipse(L2 - 2, 0, 6, r - 2, 0, 0, TAU); g.fill(); }
  g.restore();
  if (lit > 0) { const m = g.getTransform(); const tx = x + Math.cos(ang) * (L2 - 4) * s, ty = y + Math.sin(ang) * (L2 - 4) * s; L(tx, ty, 260 * lit, '255,120,40', .9 * lit, .35); if (o.smoke !== false) ysSmoke(tx, ty, t, lit * (o.smokeK || 1), o.smokeH || 700); } }

// smoke: thin ribbons rising and curling from a point, drifting right
function ysSmoke(x, y, t, k = 1, hgt = 700) { if (k <= 0) return; g.save(); g.lineCap = 'round';
  for (let i = 0; i < 5; i++) { const ph = (t * .18 + i * .2) % 1; g.strokeStyle = `rgba(210,208,214,${.22 * k * Math.sin(ph * Math.PI)})`; g.lineWidth = 4 + 18 * ph; g.beginPath();
    for (let j = 0; j <= 30; j++) { const v = j / 30, yy = y - v * hgt * (.5 + ph * .7), xx = x + Math.sin(v * 7 + t * 1.2 + i * 1.7) * 30 * v + v * v * 80 * Math.sin(i * 2.1 + t * .3); j ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); }
  g.strokeStyle = `rgba(230,230,236,${.5 * k})`; g.lineWidth = 3; g.beginPath(); for (let j = 0; j <= 20; j++) { const v = j / 20, yy = y - v * 220, xx = x + Math.sin(v * 9 + t * 2) * 10 * v; j ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); g.restore(); }

// the hand from the side holding the cigarette between index and middle finger (the limp hand, tips to +x), the cigarette poking out past the knuckles
function ysSmokingHand(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0); limpHand(0, 0, s, t, { skin: o.skin || 1 }); g.restore();
  const a = (o.rot || 0) - .08, px = x + Math.cos(o.rot || 0) * 118 * s - Math.sin(o.rot || 0) * -18 * s, py = y + Math.sin(o.rot || 0) * 118 * s + Math.cos(o.rot || 0) * -18 * s;
  ysCig(px - Math.cos(a) * 40 * s, py - Math.sin(a) * 40 * s, s, a, t, { lit: o.lit, len: 320, burnt: o.burnt, smokeK: o.smokeK, smokeH: o.smokeH });
  // the index finger closing over the filter so it reads as held
  g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s); const sk = SKINS[o.skin || 1]; const F = SP([[60, -52], [110, -54], [150, -50], [166, -40], [160, -28], [120, -26], [70, -30]], 2); skinFill(F, sk, 0, -54, 0, -26); nailAt(156, -40, .1, 8, 6); g.strokeStyle = '#24140a'; g.lineWidth = 2.4; g.stroke(F); g.restore(); }

// the lighter in a fist from below: a disposable lighter (red), the steel hood and wheel; the thumb on the wheel; flame 0..1, spark at the strike
function ysLighter(x, y, s, t, o = {}) { const fl = o.flame || 0; g.save(); g.translate(x, y); g.scale(s, s); g.rotate(o.rot || 0);
  g.fillStyle = 'rgba(0,0,0,.4)'; rr(-50, -100, 112, 300, 22); g.fill();
  rr(-56, -110, 112, 300, 22); g.fillStyle = lg(-56, 0, 56, 0, ['#5a0c10', '#c82028', '#e84850', '#8a1418']); g.fill(); g.strokeStyle = '#1a0406'; g.lineWidth = 3; g.stroke();
  g.fillStyle = 'rgba(255,255,255,.25)'; rr(-36, -100, 14, 270, 7); g.fill();
  // steel hood, wheel, fork
  rr(-50, -176, 100, 70, 8); g.fillStyle = lg(-50, 0, 50, 0, ['#5a5e66', '#d8dce4', '#7a7e86', '#3a3e46']); g.fill(); g.strokeStyle = '#14161a'; g.lineWidth = 3; g.stroke(); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) circ(-30 + i * 20, -160 + j * 22, 5, '#22252a');
  g.save(); g.translate(18, -186); g.rotate(t * 2); circ(0, 0, 22, '#8a8e96'); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; line([[Math.cos(a) * 14, Math.sin(a) * 14], [Math.cos(a) * 22, Math.sin(a) * 22]], 2, '#3a3e46'); } circ(0, 0, 22, '#22252a', 3); g.restore();
  // fingers wrapped around the body (four curled fingertips on the near side), the thumb on the wheel
  const sk = SKINS[o.skin || 1]; for (let i = 0; i < 4; i++) { const yy = -60 + i * 58; const Fg = SP([[-90, yy - 26], [-40, yy - 30], [-6, yy - 22], [6, yy], [-4, yy + 22], [-40, yy + 28], [-90, yy + 26]], 2); skinFill(Fg, sk, 0, yy - 30, 0, yy + 28); g.save(); g.clip(Fg); inkLine([[-30, yy - 26], [-26, yy], [-30, yy + 24]], 1.4); g.restore(); nailAt(-4, yy, 1.57, 7, 10); g.strokeStyle = '#24140a'; g.lineWidth = 2.4; g.stroke(Fg); }
  const TH = SP([[90, -60], [60, -120], [40, -170], [30, -205], [44, -222], [62, -210], [80, -160], [110, -90]], 2); skinFill(TH, sk, 30, -220, 110, -60); nailAt(42, -210, -.3, 8, 11); g.strokeStyle = '#24140a'; g.lineWidth = 2.4; g.stroke(TH);
  g.restore();
  const fx = x - 10 * s, fy = y - 200 * s;
  if (o.spark) { const u = o.spark; for (let i = 0; i < 18; i++) { const a = -Math.PI * hash(i * 2.3), v = 200 + 400 * hash(i * 4.1); circ(fx + Math.cos(a) * v * u, fy + Math.sin(a) * v * u + 600 * u * u, 3, `rgba(255,220,120,${Math.max(0, 1 - u * 2)})`); } L(fx, fy, 300 * (1 - u), '255,200,120', 1.2 * (1 - u), .4); }
  if (fl > 0) { const fk = 1 + .08 * Math.sin(t * 23) + .05 * Math.sin(t * 37), hh = 110 * fl * fk * s; g.save(); g.globalCompositeOperation = 'screen';
    g.fillStyle = rg(fx, fy - hh * .5, 2, hh * 1.4, [`rgba(255,200,120,${.5 * fl})`, 'rgba(255,120,30,0)']); g.fillRect(fx - 300, fy - 400, 600, 600);
    g.beginPath(); g.moveTo(fx - 20 * s, fy); g.bezierCurveTo(fx - 28 * s, fy - hh * .5, fx - 4 * s, fy - hh * .8, fx + Math.sin(t * 7) * 6 * s, fy - hh); g.bezierCurveTo(fx + 10 * s, fy - hh * .7, fx + 28 * s, fy - hh * .4, fx + 20 * s, fy); g.closePath();
    g.fillStyle = lg(0, fy - hh, 0, fy, ['rgba(255,240,180,.95)', 'rgba(255,160,50,.95)', 'rgba(80,120,255,.9)']); g.fill(); g.restore(); L(fx, fy - hh * .4, 700 * fl, '255,170,80', 1.3 * fl, .45); } }

// the hook shot: a dark room, the lighter strikes on frame 0, the flame comes up to the cigarette; on "sinindihan" the tip catches
function ysLighterShot(t, o = {}) { g.fillStyle = lg(0, 0, 0, 2000, ['#0c0a0e', '#16121a', '#0a080a']); g.fillRect(-400, -400, 1900, 2800);
  for (let i = 0; i < 40; i++) { const a = .03 + .05 * hash(i * 3.1); g.fillStyle = `rgba(255,200,150,${a})`; g.beginPath(); g.arc(hash(i) * 1080, hash(i * 7.7) * 1920, 40 + 120 * hash(i * 2.2), 0, TAU); g.fill(); }   // out-of-focus bokeh behind
  const lit = o.lit || 0, ap = o.approach || 0;
  ysSmokingHand(lerp(80, 120, ap), lerp(930, 900, ap), 1.25, t, { rot: -.22, lit, smokeK: lit, smokeH: 900 });
  if (o.lighter !== false) ysLighter(lerp(820, 640, ap), lerp(1500, 1330, ap), 1.15, t, { flame: o.flame || 0, spark: o.spark || 0, rot: -.12 }); }

// ---- the sari-sari window: the wooden counter, the grill, racks of packs behind, a glass jar of loose sticks (tingi), coins ----
const YSTOREC = paint(mk(1500, 2300), (w, h) => { g.save(); g.translate(210, 200);
  g.fillStyle = lg(0, -200, 0, 1100, ['#2a2018', '#3a2c1e', '#1a120c']); g.fillRect(-210, -200, 1500, 1300); stains(-210, -200, 1500, 1300, 30, 201);
  // shelves with packs: plain coloured boxes, no brands
  const COLS = ['#d83a2e', '#f0ece0', '#2a5aa8', '#e8b030', '#2e8a4a', '#f0ece0', '#8a2a2a'];
  for (let r = 0; r < 4; r++) { const sy = 60 + r * 210; woodPiece(-160, sy + 150, 1300, 30, 0, 203 + r);
    for (let i = 0; i < 16; i++) { const px = -140 + i * 80, c = COLS[(i * 3 + r * 5) % COLS.length]; rr(px, sy + 30, 66, 120, 4); g.fillStyle = lg(px, 0, px + 66, 0, [c, c, 'rgba(0,0,0,.4)']); g.fill(); g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 2; g.stroke();
      g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(px + 8, sy + 46, 50, 16); g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(px + 8, sy + 96, 50, 40); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(px + 12, sy + 104, 42, 4); g.fillRect(px + 12, sy + 114, 30, 4); } }
  // counter
  woodPiece(-210, 1000, 1500, 400, 0, 211); line([[-210, 1000], [1290, 1000]], 6, 'rgba(255,220,170,.35)'); g.fillStyle = '#100a06'; g.fillRect(-210, 1400, 1500, 900);
  g.restore(); });
function ysGrill(t) { // the iron grill in front, with a serving gap at the counter
  for (let i = 0; i < 12; i++) { const x = -160 + i * 120; line([[x, -200], [x, 820]], 14, '#1a1c20'); line([[x - 4, -200], [x - 4, 820]], 3, 'rgba(200,210,230,.25)'); }
  for (const y of [100, 460, 820]) { line([[-210, y], [1290, y]], 16, '#1a1c20'); line([[-210, y - 5], [1290, y - 5]], 3, 'rgba(200,210,230,.25)'); } }
function ysJar(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s);
  for (let i = 0; i < 14; i++) { const a = -.35 + i * .05; if (o.taken && i === 7) continue; g.save(); g.translate(-80 + i * 12, 60); g.rotate(-Math.PI / 2 + a); ysCig(0, 0, .9, 0, t, { len: 300, smoke: false }); g.restore(); }
  // the glass: a thick-walled jar, highlights, the red plastic lid set aside
  g.beginPath(); g.moveTo(-130, -120); g.lineTo(-130, 120); g.quadraticCurveTo(-130, 150, -100, 150); g.lineTo(100, 150); g.quadraticCurveTo(130, 150, 130, 120); g.lineTo(130, -120);
  g.fillStyle = 'rgba(180,220,230,.14)'; g.fill(); g.strokeStyle = 'rgba(220,240,250,.6)'; g.lineWidth = 5; g.stroke(); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(-110, -100, 12, 220); g.fillRect(90, -60, 6, 160);
  g.beginPath(); g.ellipse(0, -120, 130, 20, 0, 0, TAU); g.strokeStyle = 'rgba(220,240,250,.7)'; g.lineWidth = 4; g.stroke(); g.restore(); }
function ysCoin(x, y, r, t) { g.beginPath(); g.ellipse(x, y, r, r * .45, 0, 0, TAU); g.fillStyle = lg(x - r, y, x + r, y, ['#8a7a5a', '#e8dcb0', '#9a8a64']); g.fill(); g.strokeStyle = '#3a3020'; g.lineWidth = 2; g.stroke(); g.beginPath(); g.ellipse(x, y, r * .7, r * .3, 0, 0, TAU); g.strokeStyle = 'rgba(60,50,30,.5)'; g.stroke(); }
function ysStore(t, o = {}) { g.fillStyle = '#0a0806'; g.fillRect(-400, -400, 1900, 2800); g.drawImage(YSTOREC, -210, -200); dof(4);
  ysJar(540, 880, 1.2, t, { taken: o.take > 0 });
  // a bare bulb hanging inside
  line([[540, -200], [540, 150]], 3, '#0a0a0a'); circ(540, 180, 34, 'rgba(255,230,170,.95)'); L(540, 180, 1200, '255,200,120', 1.1, .3);
  ysGrill(t);
  // the buyer's hand on the counter (from the right), coins under the fingers; the stick slides out to it
  const tk = o.take || 0; ysHand(lerp(1300, 940, ss(clamp(o.reach || 0))), 1110, 300, t, { rot: Math.PI / 2 + .08, curl: [.1, .12, .18, .25], thumbA: .3 });
  L(720, 1120, 700, '255,210,150', 1.0, .2); ysCoin(780, 1150, 26, t); ysCoin(820, 1170, 26, t); ysCoin(760, 1185, 22, t);
  if (tk > 0) { g.save(); g.translate(lerp(540, 680, ss(tk)), lerp(820, 1080, ss(tk))); g.rotate(lerp(-Math.PI / 2, -.1, ss(tk))); ysCig(-150, 0, 1.08, 0, t, { len: 300, smoke: false }); g.restore(); } }
// ================= yosi, part 2: the brain and the reward path, the nicotine graph, the loop, 100 cigarettes, the heart slowing, the quitline dial, the ashtray. =================

// the dark lab plate everything sits on: a deep blue-black slab with a faint grid and a lamp pool
function ysPlate(t, hue = '20,24,34') { g.fillStyle = lg(0, -400, 0, 2400, [`rgb(${hue})`, '#0a0c12', '#050608']); g.fillRect(-400, -400, 1900, 2800);
  g.strokeStyle = 'rgba(140,170,220,.05)'; g.lineWidth = 2; g.beginPath(); for (let x = -400; x < 1500; x += 60) { g.moveTo(x, -400); g.lineTo(x, 2400); } for (let y = -400; y < 2400; y += 60) { g.moveTo(-400, y); g.lineTo(1500, y); } g.stroke();
  speckle(-400, -400, 1900, 2800, 301); L(540, 800, 1500, '235,225,215', .75, .12); }

// the brain from the side (facing left): cortex outline, gyri as ink curves, cerebellum, brain stem; the reward path (VTA to nucleus accumbens) as a glowing tract
const BRAINP = [[-300, 40], [-310, -60], [-260, -170], [-160, -240], [-30, -270], [100, -258], [210, -210], [290, -130], [320, -30], [300, 60], [250, 110], [160, 120], [90, 150], [20, 130], [-60, 140], [-170, 130], [-260, 100]];
function ysBrain(x, y, s, t, o = {}) { const rw = o.reward || 0, nic = o.nic || 0; g.save(); g.translate(x, y); g.scale(s, s);
  const B = SP(BRAINP, 3); g.fillStyle = 'rgba(0,0,0,.5)'; g.save(); g.translate(16, 22); g.fill(B); g.restore();
  g.fillStyle = lg(0, -270, 0, 150, ['#e8b4b0', '#c88a8a', '#8a5258']); g.fill(B); g.save(); g.clip(B);
  // gyri: wandering folded curves, each drawn twice (dark crease, light ridge)
  for (let i = 0; i < 34; i++) { const cx = -280 + hash(i * 3.1) * 560, cy = -240 + hash(i * 5.3) * 360, a = hash(i * 7.7) * TAU; const pts = []; for (let k = 0; k < 9; k++) { const aa = a + k * .7 + Math.sin(k * 1.9 + i) * .6; pts.push([cx + Math.cos(aa) * (22 + k * 7), cy + Math.sin(aa) * (14 + k * 5)]); }
    g.lineCap = 'round'; g.strokeStyle = 'rgba(90,30,40,.55)'; g.lineWidth = 5; g.beginPath(); pts.forEach((q, j) => j ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke(); g.strokeStyle = 'rgba(255,220,214,.28)'; g.lineWidth = 2; g.save(); g.translate(-3, -3); g.stroke(); g.restore(); }
  inkLine([[-230, -10], [-100, -20], [40, 10], [150, -10]], 6, 'rgba(70,20,30,.7)');   // the lateral sulcus
  inkLine([[30, -265], [10, -150], [40, -40]], 5, 'rgba(70,20,30,.6)');                // the central sulcus
  g.fillStyle = lg(0, -270, 0, 150, ['rgba(255,240,230,.22)', 'rgba(0,0,0,0)', 'rgba(0,0,0,.3)']); g.fillRect(-320, -280, 650, 440); g.restore(); g.strokeStyle = '#3a1418'; g.lineWidth = 4; g.stroke(B);
  // cerebellum and stem
  const CB = SP([[150, 110], [260, 100], [310, 150], [280, 210], [180, 220], [120, 180]], 3); g.fillStyle = lg(0, 100, 0, 220, ['#c88a8a', '#7a4248']); g.fill(CB); g.save(); g.clip(CB); for (let i = 0; i < 10; i++) inkLine([[110, 120 + i * 11], [320, 110 + i * 12]], 2, 'rgba(70,20,30,.5)'); g.restore(); g.strokeStyle = '#3a1418'; g.lineWidth = 3; g.stroke(CB);
  const ST = SP([[60, 130], [120, 140], [130, 260], [110, 360], [70, 360], [60, 250]], 2); g.fillStyle = lg(60, 0, 130, 0, ['#b07074', '#7a4248']); g.fill(ST); g.strokeStyle = '#3a1418'; g.lineWidth = 3; g.stroke(ST);
  // the reward path: the VTA in the midbrain up and forward to the nucleus accumbens; dopamine dots ride it when rw > 0
  const PATH = [[80, 120], [30, 70], [-40, 40], [-110, 30], [-150, 40]];
  if (rw > 0 || nic > 0) { g.save(); g.globalCompositeOperation = 'screen'; g.lineCap = 'round'; g.strokeStyle = `rgba(255,200,80,${.35 + .5 * rw})`; g.lineWidth = 16 + 14 * rw; g.shadowColor = 'rgba(255,180,60,1)'; g.shadowBlur = 40 * rw; g.beginPath(); PATH.forEach((q, j) => j ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke(); g.restore();
    for (let i = 0; i < 26; i++) { const ph = ((t * .8 + i / 26) % 1), seg_ = ph * (PATH.length - 1), k = Math.floor(seg_), f = seg_ - k, a = PATH[k], b = PATH[Math.min(k + 1, PATH.length - 1)]; circ(lerp(a[0], b[0], f) + Math.sin(i * 3) * 8, lerp(a[1], b[1], f) + Math.cos(i * 5) * 8, 6, `rgba(255,230,120,${rw})`); }
    g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = rg(-150, 40, 4, 120 * (.5 + rw), [`rgba(255,240,160,${rw})`, 'rgba(255,120,40,0)']); g.fillRect(-300, -110, 300, 300); g.restore(); }
  g.restore(); L(x - 150 * s, y + 40 * s, 600 * rw, '255,190,80', 1.2 * rw, .4); }

// the bloodstream: a vessel climbing from the lungs (bottom) to the brain, nicotine specks racing up; k 0..1 progress
function ysVessel(t, k, x0, y0, x1, y1) { g.save(); g.lineCap = 'round'; g.strokeStyle = '#5a1418'; g.lineWidth = 46; g.beginPath(); g.moveTo(x0, y0); g.bezierCurveTo(x0 + 200, y0 - 300, x1 - 200, y1 + 300, x1, y1); g.stroke(); g.strokeStyle = '#a8282e'; g.lineWidth = 34; g.stroke(); g.strokeStyle = 'rgba(255,160,160,.3)'; g.lineWidth = 8; g.stroke();
  const bz = (u) => { const a = 1 - u; return [a * a * a * x0 + 3 * a * a * u * (x0 + 200) + 3 * a * u * u * (x1 - 200) + u * u * u * x1, a * a * a * y0 + 3 * a * a * u * (y0 - 300) + 3 * a * u * u * (y1 + 300) + u * u * u * y1]; };
  for (let i = 0; i < 30; i++) { const u = (i / 30) * k; if (u <= 0) continue; const p = bz(Math.min(1, u + (t * .4 % (1 / 30)))); circ(p[0] + Math.sin(i * 7) * 8, p[1] + Math.cos(i * 3) * 8, 6, 'rgba(160,255,190,.9)'); }
  g.restore(); }

// a ring timer: the countdown arc and the seconds in the middle (drawn live, Anton)
function ysTimer(x, y, r, secs, k) { g.save(); circ(x, y, r, 'rgba(10,12,18,.85)'); circ(x, y, r, 'rgba(255,255,255,.18)', 8); g.strokeStyle = '#ffd040'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(k)); g.stroke(); text(secs, x, y + r * .32, r * .9, '#fff', 'Anton', 'center'); g.restore(); }

// the nicotine graph: a sawtooth (spike on each cigarette, decay into the withdrawal band), drawn up to time k (0..1); the band in red; cigarette ticks under each spike
function ysGraph(t, k, o = {}) { const X0 = 120, X1 = 960, Y0 = 1180, Y1 = 640, BAND = 1060; g.save();
  rr(60, 560, 960, 720, 24); g.fillStyle = 'rgba(8,10,16,.85)'; g.fill(); g.strokeStyle = 'rgba(255,255,255,.15)'; g.lineWidth = 3; g.stroke();
  g.fillStyle = `rgba(255,50,60,${.12 + .18 * (o.band || 0)})`; g.fillRect(X0, BAND, X1 - X0, Y0 - BAND); line([[X0, BAND], [X1, BAND]], 3, 'rgba(255,80,90,.6)');
  line([[X0, Y1 - 20], [X0, Y0], [X1 + 20, Y0]], 4, 'rgba(255,255,255,.5)');
  const N = 5, f = (u) => { const c = u * N, i = Math.floor(c), v = c - i; return v < .06 ? lerp(.15, 1, v / .06) : 1 - .85 * (1 - Math.exp(-(v - .06) * 4)) / (1 - Math.exp(-3.76)); };
  g.strokeStyle = '#ffd040'; g.lineWidth = 8; g.lineJoin = 'round'; g.shadowColor = 'rgba(255,200,60,.8)'; g.shadowBlur = 16; g.beginPath(); const M = 300; let last = null;
  for (let j = 0; j <= M * k; j++) { const u = j / M, px = lerp(X0, X1, u), py = lerp(Y0, Y1, f(u)); j ? g.lineTo(px, py) : g.moveTo(px, py); last = [px, py]; } g.stroke(); g.shadowBlur = 0;
  if (last) circ(last[0], last[1], 12, '#fff');
  for (let i = 0; i < N; i++) { const u = i / N + .01; if (u > k) break; const px = lerp(X0, X1, u); g.save(); g.translate(px, Y0 + 40); ysCig(-30, 0, .22, 0, t, { len: 300, lit: 1, smoke: false }); g.restore(); }
  g.restore(); }

// the loop: three stations on a ring with arrows chasing round; reveal 0..1 turns the ring red and stamps the last arrow
function ysLoop(t, rv, o = {}) { const cx = 540, cy = 900, R = 300; g.save();
  g.strokeStyle = rv > 0 ? `rgba(${lerp(255, 255, rv) | 0},${lerp(208, 60, rv) | 0},${lerp(64, 70, rv) | 0},.9)` : 'rgba(255,208,64,.9)'; g.lineWidth = 14; g.setLineDash([40, 24]); g.lineDashOffset = -t * 120; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.stroke(); g.setLineDash([]);
  for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + i * TAU / 3 + t * .9; g.save(); g.translate(cx + Math.cos(a) * R, cy + Math.sin(a) * R); g.rotate(a + Math.PI); g.fillStyle = rv > .5 ? '#ff4a5a' : '#ffd040'; g.beginPath(); g.moveTo(0, -30); g.lineTo(28, 18); g.lineTo(-28, 18); g.closePath(); g.fill(); g.restore(); }
  L(cx, cy, 900, rv > .5 ? '255,80,90' : '255,210,120', .9, .25);
  const ST = [['YOSI', -Math.PI / 2, '#ffd040'], ['GINHAWA', -Math.PI / 2 + TAU / 3, '#2ee07a'], ['WITHDRAWAL', -Math.PI / 2 + 2 * TAU / 3, '#ff4a5a']];
  ST.forEach(([s, a, c], i) => { const k = back(seg(t, (o.t0 || 0) + i * .4, (o.t0 || 0) + i * .4 + .3), 1.8); if (k <= 0) return; g.save(); g.translate(cx + Math.cos(a) * R, cy + Math.sin(a) * R); g.scale(k, k); g.font = '58px Anton'; const w = g.measureText(s).width + 60; glass(-w / 2, -50, w, 100, 30, c, 4, c); text(s, 0, 20, 58, '#fff', 'Anton', 'center'); g.restore(); });
  g.restore(); }

// an ashtray, three-quarter view: glass dish, butts in it, ash; o.n butts, o.out stubs a fresh one
function ysAshtray(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = 'rgba(0,0,0,.5)'; g.beginPath(); g.ellipse(20, 60, 300, 70, 0, 0, TAU); g.fill();
  g.beginPath(); g.ellipse(0, 20, 290, 90, 0, 0, TAU); g.fillStyle = lg(0, -70, 0, 110, ['rgba(160,190,200,.5)', 'rgba(60,80,90,.6)']); g.fill(); g.strokeStyle = 'rgba(220,240,250,.7)'; g.lineWidth = 5; g.stroke();
  g.beginPath(); g.ellipse(0, 10, 230, 64, 0, 0, TAU); g.fillStyle = '#4a4644'; g.fill(); g.save(); g.clip(); for (let i = 0; i < 160; i++) circ(-230 + hash(i * 1.7) * 460, -50 + hash(i * 3.9) * 120, 3 + 6 * hash(i), `rgba(${120 + 80 * hash(i * 2) | 0},${118 + 70 * hash(i * 2) | 0},${114 + 60 * hash(i * 2) | 0},.6)`); g.restore();
  for (let i = 0; i < (o.n || 9); i++) { const a = hash(i * 4.4) * TAU, r = 60 + 120 * hash(i * 6.1); g.save(); g.translate(Math.cos(a) * r, Math.sin(a) * r * .3); g.rotate(a + 1.2); ysCig(-50, 0, .5, 0, t, { len: 150 + 40 * hash(i), smoke: false }); g.fillStyle = '#2a2624'; g.fillRect(-50 + (150 + 40 * hash(i)) * .5 - 14, -7, 14, 14); g.restore(); }
  for (const [nx, ny] of [[-290, 10], [290, 10], [0, -78]]) { g.beginPath(); g.ellipse(nx, ny, 24, 12, 0, 0, TAU); g.fillStyle = '#1a1c20'; g.fill(); }
  g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(-150, -40, 90, 10, -.15, 0, TAU); g.fill(); g.restore(); L(x - 120 * s, y - 200 * s, 700 * s, '255,215,170', 1.0, .2); }

// 100 cigarettes standing in a 10x10 grid; try 0..1 bends half of them (tried to quit), win 0..1 snaps 6 and turns them green
function ysHundred(t, tr, wn) { const WIN = [7, 23, 41, 58, 76, 92], TRY = i => hash(i * 3.7) < .5 || WIN.includes(i);
  for (let i = 0; i < 100; i++) { const c = i % 10, r = Math.floor(i / 10), x = 150 + c * 87, y = 600 + r * 84, isW = WIN.includes(i), isT = TRY(i);
    const pop = back(seg(t, (i % 10) * .02 + r * .03, (i % 10) * .02 + r * .03 + .3), 1.6); if (pop <= 0) continue;
    g.save(); g.translate(x, y + 30); g.scale(pop, pop);
    const bend = isT ? ss(tr) * (isW ? 0 : .5) : 0, w = isW ? ss(wn) : 0;
    g.globalAlpha = isT || tr <= 0 ? 1 : 1 - .55 * ss(tr);
    if (w > 0) { g.save(); g.rotate(-.35 * w); ysCig(0, 0, .26, -Math.PI / 2, t, { len: 160, smoke: false }); g.restore(); g.save(); g.translate(0, -34); g.rotate(.5 * w); ysCig(0, 0, .26, -Math.PI / 2, t, { len: 140, smoke: false }); g.restore(); g.save(); g.globalCompositeOperation = 'screen'; circ(0, -30, 46 * w, `rgba(46,224,122,${.45 * w})`); g.restore(); }
    else { g.rotate(bend); ysCig(0, 0, .26, -Math.PI / 2, t, { len: 300, smoke: false }); if (!isT || tr <= 0) circ(0, -76, 4, 'rgba(255,120,40,.95)'); }
    g.restore(); } }

// an ECG monitor: the trace sweeping left to right, bpm on the right; rate eases from 96 to 72 by k
function ysECG(t, k, o = {}) { const X0 = 110, X1 = 970, Y = 820; g.save(); rr(70, 560, 940, 560, 30); g.fillStyle = '#070b0a'; g.fill(); g.strokeStyle = '#2a3430'; g.lineWidth = 10; g.stroke();
  g.strokeStyle = 'rgba(46,224,122,.08)'; g.lineWidth = 2; g.beginPath(); for (let x = X0; x < X1; x += 40) { g.moveTo(x, 600); g.lineTo(x, 1080); } for (let y = 600; y < 1080; y += 40) { g.moveTo(X0, y); g.lineTo(X1, y); } g.stroke();
  const bpm = lerp(96, 72, ss(k)), per = 60 / bpm, sweep = (t * 260) % (X1 - X0);
  g.strokeStyle = '#2ee07a'; g.lineWidth = 6; g.shadowColor = 'rgba(46,224,122,.9)'; g.shadowBlur = 18; g.beginPath();
  for (let x = 0; x <= X1 - X0; x += 3) { if (Math.abs(x - sweep) < 30) { g.stroke(); g.beginPath(); continue; } const tt = (t - (sweep - x) / 260 + (x > sweep ? (X1 - X0) / 260 : 0)), ph = ((tt % per) + per) % per / per; let v = 0;
    if (ph > .1 && ph < .14) v = -30 * Math.sin((ph - .1) / .04 * Math.PI); else if (ph > .2 && ph < .22) v = 20; else if (ph > .22 && ph < .25) v = -180; else if (ph > .25 && ph < .28) v = 60; else if (ph > .4 && ph < .5) v = -40 * Math.sin((ph - .4) / .1 * Math.PI);
    g.lineTo(X0 + x, Y + v); } g.stroke(); g.shadowBlur = 0;
  text(String(Math.round(bpm)), 900, 1060, 90, '#2ee07a', 'Anton', 'right'); text('BPM', 900, 960, 34, 'rgba(46,224,122,.7)', 'Anton', 'right');
  const hb = Math.pow(Math.max(0, Math.sin((t % per) / per * Math.PI)), 8); g.save(); g.translate(170, 1000); g.scale(1 + .15 * hb, 1 + .15 * hb); g.fillStyle = '#ff4a5a'; g.beginPath(); g.moveTo(0, 20); g.bezierCurveTo(-50, -10, -30, -50, 0, -26); g.bezierCurveTo(30, -50, 50, -10, 0, 20); g.fill(); g.restore();
  g.restore(); L(540, 820, 700, '46,224,122', .7, .2); }

// a phone face up on the table: the dialer, digits typed so far, the call button; the pointing hand taps
function ysDial(t, typed, o = {}) { const PX = 540, PY = 1000; g.save(); g.translate(PX, PY);
  g.fillStyle = 'rgba(0,0,0,.5)'; rr(-300, -520, 620, 1080, 70); g.fill();
  rr(-310, -540, 620, 1080, 70); g.fillStyle = '#16161c'; g.fill(); g.strokeStyle = '#05050a'; g.lineWidth = 5; g.stroke();
  rr(-286, -516, 572, 1032, 52); g.fillStyle = lg(0, -516, 0, 516, ['#14181e', '#0c0e12']); g.fill();
  text(typed, 0, -300, 120, '#fff', 'Anton', 'center');
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
  keys.forEach((kk, i) => { const cx = -170 + (i % 3) * 170, cy = -150 + Math.floor(i / 3) * 150; const on = o.press === kk ? o.pk : 0; circ(cx, cy, 62, `rgba(${60 + 160 * on | 0},${64 + 150 * on | 0},${74 + 40 * on | 0},.9)`); text(kk, cx, cy + 24, 64, '#fff', 'Anton', 'center'); });
  circ(0, 440, 64, '#2ee07a'); g.save(); g.translate(0, 440); g.rotate(.8); g.fillStyle = '#fff'; rr(-30, -10, 60, 20, 10); g.fill(); rr(-36, -26, 18, 30, 8); g.fill(); rr(18, -26, 18, 30, 8); g.fill(); g.restore();
  g.restore(); L(PX, PY - 200, 1000, '200,220,255', 1.0, .25); }
const KEYPOS = { '1': [-170, -150], '5': [0, 0], '8': [0, 150] };
// ================= yosi, part 3 (daga look): the lab bench set, a hand built finger by finger holding the cigarette, a textured brain plate, graph paper, the carton of 100 filters, the bedside monitor. =================

// the set: daga's lab (shelves, bottles, books, bench), the wall clock and the brass lamp; softened so the hero is the only sharp thing
function ysSet(t, o = {}) { lab(t); wallClock(960, 420, 90, 11.4 + t * .003); lamp(t, 60, 1500, 250, 330, o.lamp === undefined ? 1 : o.lamp); dof(o.blur === undefined ? 5 : o.blur); }
function ysLight(t, o = {}) { const k = o.k === undefined ? 1 : o.k; L(o.x || 540, o.y || 900, o.r || 950, C.warm, k, .2 * k); L(250, 400, 500, C.warm, .8 * k, .2 * k); lightPass(o.amb || '#3a3644'); }

// ---- the smoking hand: back of the right hand, fingers along +y; index and middle straight with the cigarette between them, ring and little curled ----
function ysCigHand(x, y, u, t, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0);
  sleeve(0, -u * 2.6, 0, -u * .1, u * .6);
  finger([-u * .17, u * .12], Math.PI / 2 + .9, [u * .25, u * .21], [0, -.25], u * .16, { nail: 1 });                                   // thumb
  const P = () => { g.beginPath(); g.moveTo(-u * .16, -u * .2); g.bezierCurveTo(-u * .2, u * .02, -u * .29, u * .2, -u * .25, u * .46); g.quadraticCurveTo(0, u * .56, u * .245, u * .43); g.bezierCurveTo(u * .26, u * .2, u * .17, u * .02, u * .16, -u * .2); g.closePath(); };
  P(); g.fillStyle = lg(-u * .26, 0, u * .25, 0, [SKH.hi, SKH.mid, SKH.lo]); g.fill(); g.strokeStyle = SKH.ink; g.lineWidth = 4; g.lineJoin = 'round'; g.stroke();
  g.save(); P(); g.clip(); g.strokeStyle = 'rgba(120,76,54,.4)'; g.lineWidth = Math.max(2, u * .012); g.lineCap = 'round'; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(-u * .06 + k * u * .035, 0); g.quadraticCurveTo(-u * .12 + k * u * .09, u * .26, -u * .17 + k * u * .123, u * .46); g.stroke(); }
  g.strokeStyle = 'rgba(90,110,130,.22)'; g.lineWidth = u * .016; g.beginPath(); g.moveTo(u * .04, u * .08); g.quadraticCurveTo(u * .12, u * .2, u * .06, u * .34); g.stroke();
  hatch(u * .04, 0, u * .26, u * .5, Math.max(6, u * .026), .9, 'rgba(90,50,34,.3)', 2); g.restore();
  // little and ring curled into the palm
  const F = [[u * .185, u * .4, u * .36, .13, u * .105, .95], [u * .07, u * .46, u * .46, .04, u * .122, .85]];
  F.forEach(([fx, fy, Lh, sp, w, c]) => { const k = 1 - c * .55; finger([fx, fy], Math.PI / 2 + sp, [Lh * .44 * k, Lh * .31 * k, Lh * .25 * k], [0, .9 * c, .9 * c], w, { knuckle: 1 }); ell(fx, fy, w * .46, w * .3); g.fillStyle = 'rgba(255,236,214,.45)'; g.fill(); });
  // middle finger straight
  finger([-u * .05, u * .48], Math.PI / 2 - .02, [u * .5 * .44, u * .5 * .31, u * .5 * .25], [0, -.04, -.04], u * .128, { nail: 1, knuckle: 1 }); ell(-u * .05, u * .48, u * .06, u * .04); g.fillStyle = 'rgba(255,236,214,.45)'; g.fill();
  // the cigarette across, pinched at the middle knuckle; filter toward the palm side
  g.save(); g.translate(-u * .11, u * .74); g.rotate(-.35); ysCigT(-u * .32, 0, u / 300 * .92, 0, t, { lit: o.lit || 0, len: 300, smoke: false }); g.restore();
  // index finger over it
  finger([-u * .17, u * .45], Math.PI / 2 - .1, [u * .45 * .44, u * .45 * .31, u * .45 * .25], [0, -.06, -.06], u * .124, { nail: 1, knuckle: 1 }); ell(-u * .17, u * .45, u * .06, u * .04); g.fillStyle = 'rgba(255,236,214,.45)'; g.fill();
  g.restore();
  // the tip position in world space for the ember light and the smoke
  const c = Math.cos(o.rot || 0), s = Math.sin(o.rot || 0), lx = -u * .11 + Math.cos(-.35) * (-u * .32 + u * .92 * 1.0), ly = u * .74 + Math.sin(-.35) * (-u * .32 + u * .92 * 1.0);
  return [x + c * lx - s * ly, y + s * lx + c * ly]; }

// the cigarette with paper fibres and the tobacco end showing; lit 0..1 gives the ember and ash
function ysCigT(x, y, s, ang, t, o = {}) { const len = o.len || 300, lit = o.lit || 0; g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s); const r = 14;
  g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(6, r, len, 8);
  rr(0, -r, 96, r * 2, 5); g.fillStyle = lg(0, -r, 0, r, ['#f6cf84', '#dc9a34', '#8a5414']); g.fill(); g.save(); g.clip(); for (let i = 0; i < 160; i++) circ(2 + hash(i * 1.3) * 92, -r + hash(i * 2.7) * r * 2, .8 + 1.2 * hash(i * 5.1), `rgba(${110 + 40 * hash(i) | 0},50,10,${.3 + .4 * hash(i * 4)})`); g.restore(); g.strokeStyle = '#3a2008'; g.lineWidth = 2.2; g.stroke();
  line([[96, -r], [96, r]], 4, 'rgba(210,180,100,.9)'); line([[86, -r], [86, r]], 1.5, 'rgba(160,110,40,.6)');
  rr(96, -r, len - 96, r * 2, 2); g.fillStyle = lg(0, -r, 0, r, ['#ffffff', '#efebe3', '#a9a59c']); g.fill(); g.save(); g.clip(); for (let i = 0; i < 90; i++) { const fx = 100 + hash(i * 3.3) * (len - 110), fy = -r + hash(i * 7.1) * r * 2; line([[fx, fy], [fx + 6 + 10 * hash(i), fy + (hash(i * 2) - .5) * 2]], 1, 'rgba(120,116,108,.22)'); } g.restore(); g.strokeStyle = '#4a4640'; g.lineWidth = 2; g.stroke();
  inkLine([[104, -5], [len - 12, -5]], 1, 'rgba(120,116,108,.3)');
  if (lit > 0) { const fl = .7 + .3 * Math.sin(t * 9) * Math.sin(t * 5.3); g.fillStyle = '#7a746e'; rr(len - 26, -r + 1, 26, r * 2 - 2, 4); g.fill(); for (let i = 0; i < 12; i++) line([[len - 24 + i * 2, -r + 2], [len - 22 + i * 2, r - 2]], 1, 'rgba(30,28,26,.5)');
    g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = rg(len - 2, 0, 1, 46 * lit, [`rgba(255,240,180,${lit})`, `rgba(255,110,30,${.9 * lit * fl})`, 'rgba(255,40,0,0)']); g.fillRect(len - 60, -60, 120, 120); g.restore();
    g.fillStyle = `rgba(255,${120 + 80 * fl | 0},40,${lit})`; g.beginPath(); g.ellipse(len, 0, 6, r - 2, 0, 0, TAU); g.fill(); }
  else { g.fillStyle = '#6a4220'; g.beginPath(); g.ellipse(len, 0, 4, r - 2, 0, 0, TAU); g.fill(); for (let i = 0; i < 8; i++) circ(len - 1, -r + 3 + i * 3.2, 1.4, 'rgba(40,20,6,.8)'); }
  g.restore(); }

// the lighter held in a fist from below: the daga hand hanging down rotated up, fingers closed round the body
function ysLighterFist(x, y, u, t, o = {}) { const fl = o.flame || 0; g.save(); g.translate(x, y);
  // lighter body first, standing up out of the fist
  g.save(); g.scale(u / 300, u / 300); g.translate(0, -110);
  rr(-56, -110, 112, 300, 22); g.fillStyle = lg(-56, 0, 56, 0, ['#5a0c10', '#c82028', '#f05058', '#8a1418']); g.fill(); g.save(); g.clip(); for (let i = 0; i < 60; i++) line([[-56 + hash(i) * 112, -110], [-56 + hash(i) * 112 + 2, 190]], 1, `rgba(${hash(i * 3) > .5 ? '255,200,200' : '40,0,0'},.08)`); g.restore(); g.strokeStyle = '#1a0406'; g.lineWidth = 3; g.stroke();
  g.fillStyle = 'rgba(255,255,255,.3)'; rr(-38, -100, 12, 200, 6); g.fill();
  rr(-50, -176, 100, 70, 8); g.fillStyle = lg(-50, 0, 50, 0, ['#4a4e56', '#e8ecf4', '#7a7e86', '#2a2e36']); g.fill(); g.strokeStyle = '#14161a'; g.lineWidth = 3; g.stroke(); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) circ(-30 + i * 20, -160 + j * 22, 5, '#22252a');
  g.save(); g.translate(18, -186); circ(0, 0, 22, '#8a8e96'); for (let i = 0; i < 18; i++) { const a = i / 18 * TAU + t * (o.spark ? 20 : 0); line([[Math.cos(a) * 14, Math.sin(a) * 14], [Math.cos(a) * 22, Math.sin(a) * 22]], 2, '#3a3e46'); } circ(0, 0, 22, '#22252a', 3); g.restore();
  g.restore();
  // the fist: daga hand, closed, turned so the fingers wrap round the front of the lighter
  handDown(0, 0, u, { curl: 1, rot: Math.PI, sleeve: true });
  // the thumb on top, pressing the wheel
  finger([u * .2, -u * .25], -Math.PI / 2 - .5, [u * .22, u * .18], [0, .5], u * .15, { nail: 1 });
  g.restore();
  const fx = x - 4 * u / 300, fy = y - 320 * u / 300;
  if (o.spark) { const sp = o.spark; for (let i = 0; i < 22; i++) { const a = -Math.PI * hash(i * 2.3), v = 200 + 500 * hash(i * 4.1); circ(fx + Math.cos(a) * v * sp, fy + Math.sin(a) * v * sp + 700 * sp * sp, 3.5, `rgba(255,220,120,${Math.max(0, 1 - sp * 2)})`); } L(fx, fy, 400 * (1 - sp), '255,200,120', 1.4 * (1 - sp), .45); }
  if (fl > 0) { const s = u / 300, fk = 1 + .08 * Math.sin(t * 23) + .05 * Math.sin(t * 37), hh = 130 * fl * fk * s; g.save(); g.globalCompositeOperation = 'screen';
    g.fillStyle = rg(fx, fy - hh * .5, 2, hh * 1.6, [`rgba(255,200,120,${.5 * fl})`, 'rgba(255,120,30,0)']); g.fillRect(fx - 400, fy - 500, 800, 800);
    g.beginPath(); g.moveTo(fx - 22 * s, fy); g.bezierCurveTo(fx - 30 * s, fy - hh * .5, fx - 4 * s, fy - hh * .8, fx + Math.sin(t * 7) * 6 * s, fy - hh); g.bezierCurveTo(fx + 10 * s, fy - hh * .7, fx + 30 * s, fy - hh * .4, fx + 22 * s, fy); g.closePath();
    g.fillStyle = lg(0, fy - hh, 0, fy, ['rgba(255,244,190,.96)', 'rgba(255,160,50,.95)', 'rgba(80,120,255,.9)']); g.fill(); g.restore(); L(fx, fy - hh * .4, 900 * fl, '255,170,80', 1.4 * fl, .5); }
  return [fx, fy]; }

// ---- the brain plate: painted once. Per-pixel folds (gyri lit from the upper left, sulci dark), then a few thousand ink strokes along the folds, a broken edge ----
const BRAINTEX = paint(mk(900, 900), (w, h) => { const cx = 450, cy = 470, S_ = 1.25; g.save(); g.translate(cx, cy); g.scale(S_, S_); const B = SP(BRAINP, 3); g.restore();
  const img = g.createImageData(w, h), d = img.data; g.setTransform(S_, 0, 0, S_, cx, cy); const isIn = (x, y) => g.isPointInPath(B, x, y);
  const fold = (x, y) => Math.sin(x * .05 + 2.6 * Math.sin(y * .028) + 1.4 * Math.sin((x + y) * .017)) * Math.cos(y * .046 + 2.2 * Math.sin(x * .021));
  for (let y = 0; y < h; y += 1) for (let x = 0; x < w; x += 1) { if (!isIn(x, y)) continue; const v = fold(x, y), ridge = Math.pow(Math.abs(v), .6), lx = (fold(x - 2, y) - fold(x + 2, y)), ly = (fold(x, y - 2) - fold(x, y + 2)), lit = clamp(.55 + (lx * -.7 + ly * -.7) * 2.2, 0, 1), ed = clamp(1 - Math.hypot((x - cx) / 420, (y - cy) / 360), 0, 1);
    const k = (.25 + .75 * ridge) * (.45 + .55 * lit) * (.55 + .45 * Math.pow(ed, .4)), i = (y * w + x) * 4; d[i] = 120 + 125 * k; d[i + 1] = 60 + 120 * k; d[i + 2] = 70 + 110 * k; d[i + 3] = 255; }
  g.setTransform(1, 0, 0, 1, 0, 0); g.putImageData(img, 0, 0);
  g.save(); g.translate(cx, cy); g.scale(S_, S_); g.clip(B); g.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 5200; i++) { const x = hash(i * 1.37) * w, y = hash(i * 2.91) * h, v = fold(x, y), gx = fold(x + 1, y) - fold(x - 1, y), gy = fold(x, y + 1) - fold(x, y - 1), a = Math.atan2(gy, gx) + Math.PI / 2, l = 5 + 8 * hash(i * 4.4);
    g.strokeStyle = Math.abs(v) < .18 ? `rgba(70,16,26,${.55 + .3 * hash(i)})` : (v > 0 ? `rgba(255,226,220,${.18 + .2 * hash(i * 2)})` : `rgba(120,40,52,${.25 + .2 * hash(i * 3)})`); g.lineWidth = Math.abs(v) < .18 ? 2 : 1.2; g.beginPath(); g.moveTo(x - Math.cos(a) * l, y - Math.sin(a) * l); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  g.globalCompositeOperation = 'multiply'; g.fillStyle = lg(0, 0, w, h, ['rgba(255,255,255,1)', 'rgba(220,200,200,1)', 'rgba(120,90,100,1)']); g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = 'screen'; g.fillStyle = rg(cx - 200, cy - 220, 10, 360, ['rgba(255,220,180,.35)', 'rgba(255,220,180,0)']); g.fillRect(0, 0, w, h); g.restore();
  // broken edge: short ink hairs along the outline
  g.save(); g.translate(cx, cy); g.scale(S_, S_); g.strokeStyle = 'rgba(60,14,22,.85)'; g.lineWidth = 2.2; g.setLineDash([9, 5, 3, 6]); g.stroke(B); g.restore(); });
function ysBrainPlate(x, y, s, t, o = {}) { const rw = o.reward || 0; g.save(); g.translate(x, y); g.scale(s, s);
  cshadow(20, 330, 380, 50, .6);
  // stem and cerebellum behind
  const ST = SP([[60, 130], [120, 140], [130, 300], [110, 420], [64, 420], [56, 260]], 2); g.fillStyle = lg(56, 0, 130, 0, ['#c88a8a', '#8a4a50']); g.fill(ST); g.save(); g.clip(ST); for (let i = 0; i < 24; i++) inkLine([[56, 150 + i * 11], [130, 146 + i * 11]], 1.2, 'rgba(90,30,40,.35)'); g.restore(); g.strokeStyle = '#3a1418'; g.lineWidth = 3; g.stroke(ST);
  const CB = SP([[150, 110], [270, 98], [330, 160], [290, 230], [180, 236], [118, 186]], 3); g.fillStyle = lg(0, 100, 0, 236, ['#d89a9a', '#7a4248']); g.fill(CB); g.save(); g.clip(CB); for (let i = 0; i < 20; i++) inkLine([[110, 110 + i * 7], [330, 100 + i * 7.6]], 1.6, 'rgba(70,20,30,.55)'); g.restore(); g.strokeStyle = '#3a1418'; g.lineWidth = 3; g.stroke(CB);
  g.drawImage(BRAINTEX, -450 / 1.25, -470 / 1.25, 900 / 1.25, 900 / 1.25);
  // the reward path
  const PATH = [[80, 120], [30, 70], [-40, 40], [-110, 30], [-160, 44]];
  if (rw > 0 || o.nic > 0) { const a = Math.max(rw, (o.nic || 0) * .35); g.save(); g.globalCompositeOperation = 'screen'; g.lineCap = 'round'; g.strokeStyle = `rgba(255,200,80,${.3 + .6 * a})`; g.lineWidth = 14 + 16 * a; g.shadowColor = 'rgba(255,180,60,1)'; g.shadowBlur = 50 * a; g.beginPath(); PATH.forEach((q, j) => j ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke(); g.restore();
    for (let i = 0; i < 30; i++) { const ph = ((t * .8 + i / 30) % 1), sg = ph * (PATH.length - 1), k = Math.floor(sg), f = sg - k, p = PATH[k], q = PATH[Math.min(k + 1, PATH.length - 1)]; circ(lerp(p[0], q[0], f) + Math.sin(i * 3) * 9, lerp(p[1], q[1], f) + Math.cos(i * 5) * 9, 5, `rgba(255,236,140,${a})`); }
    g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = rg(-160, 44, 4, 150 * (.5 + rw), [`rgba(255,240,160,${rw})`, 'rgba(255,120,40,0)']); g.fillRect(-340, -130, 360, 360); g.restore(); }
  g.restore(); if (rw > 0) L(x - 160 * s, y + 44 * s, 700 * rw, '255,190,80', 1.2 * rw, .4); }

// ---- graph paper on the bench: cream sheet, blue grid, pencil shading, a red ink sawtooth drawn up to k ----
function ysPaper(x, y, w, h, rot, seed) { g.save(); g.translate(x, y); g.rotate(rot); cshadow(16, h / 2 + 10, w * .55, 40, .55);
  g.beginPath(); g.moveTo(-w / 2, -h / 2); g.lineTo(w / 2, -h / 2 + 4); g.lineTo(w / 2 - 3, h / 2); g.lineTo(-w / 2 + 2, h / 2 - 3); g.closePath(); g.fillStyle = lg(0, -h / 2, 0, h / 2, ['#efe6cf', '#e2d6ba', '#c8b998']); g.fill(); g.save(); g.clip();
  g.strokeStyle = 'rgba(70,110,170,.22)'; g.lineWidth = 1.5; g.beginPath(); for (let i = -w / 2; i < w / 2; i += 30) { g.moveTo(i, -h / 2); g.lineTo(i, h / 2); } for (let j = -h / 2; j < h / 2; j += 30) { g.moveTo(-w / 2, j); g.lineTo(w / 2, j); } g.stroke();
  g.strokeStyle = 'rgba(70,110,170,.4)'; g.lineWidth = 2.5; g.beginPath(); for (let i = -w / 2; i < w / 2; i += 150) { g.moveTo(i, -h / 2); g.lineTo(i, h / 2); } for (let j = -h / 2; j < h / 2; j += 150) { g.moveTo(-w / 2, j); g.lineTo(w / 2, j); } g.stroke();
  for (let i = 0; i < 900; i++) { const px = -w / 2 + hash(i * 1.7 + seed) * w, py = -h / 2 + hash(i * 3.1 + seed) * h; circ(px, py, .8 + hash(i) * 1.4, `rgba(120,96,60,${.08 + .1 * hash(i * 5)})`); }
  stains(-w / 2, -h / 2, w, h, 8, seed); g.fillStyle = lg(-w / 2, 0, w / 2, 0, ['rgba(0,0,0,.18)', 'rgba(0,0,0,0)', 'rgba(0,0,0,.12)']); g.fillRect(-w / 2, -h / 2, w, h); g.restore();
  g.strokeStyle = 'rgba(80,60,30,.6)'; g.lineWidth = 2; g.stroke(); g.restore(); }
function ysInkGraph(t, k, o = {}) { const X0 = 150, X1 = 930, Y0 = 1300, Y1 = 640, BAND = 1150; g.save();
  hatch(X0, BAND, X1, Y0, 12, .8, `rgba(200,40,50,${.25 + .35 * (o.band || 0)})`, 2.5); line([[X0, BAND], [X1, BAND]], 3, 'rgba(190,40,50,.75)');
  line([[X0, Y1 - 30], [X0 + 2, Y0], [X1 + 30, Y0 - 2]], 5, '#1e1a2a');
  const N = 5, f = (u) => { const c = u * N, i = Math.floor(c), v = c - i; return v < .06 ? lerp(.12, 1, v / .06) : 1 - .88 * (1 - Math.exp(-(v - .06) * 4)) / (1 - Math.exp(-3.76)); };
  g.strokeStyle = '#b8141e'; g.lineWidth = 7; g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath(); const M = 320; let last = null;
  for (let j = 0; j <= M * k; j++) { const u = j / M, px = lerp(X0, X1, u) + Math.sin(j * 1.7) * 1.2, py = lerp(Y0, Y1, f(u)) + Math.sin(j * 2.3) * 1.5; j ? g.lineTo(px, py) : g.moveTo(px, py); last = [px, py]; } g.stroke();
  g.strokeStyle = 'rgba(120,10,16,.4)'; g.lineWidth = 2; g.stroke();
  if (last && o.pen !== false) { g.save(); g.translate(last[0], last[1]); g.rotate(-.7); rr(0, -9, 300, 18, 4); fs('#1e2a4a', 3, '#0a0806'); path([[0, -9], [-30, 0], [0, 9]]); g.closePath(); fs('#c8c0b0', 3, '#0a0806'); g.restore(); }
  for (let i = 0; i < N; i++) { const u = i / N + .012; if (u > k) break; const px = lerp(X0, X1, u); g.save(); g.translate(px, Y0 + 50); ysCigT(-35, 0, .23, 0, t, { len: 300 }); g.restore(); }
  g.restore(); }

// ---- the carton of 100, top down: cardboard tray, 10x10 filter ends with cork speckle; tried 0..1 pushes half down into shadow, win 0..1 rings six in green ----
const CARTTIPS = paint(mk(110, 110), (w, h) => { circ(55, 55, 48, '#2a1a0a'); circ(55, 55, 44, rg(40, 40, 4, 50, ['#f6d494', '#d8963a', '#9a5a1a'])); for (let i = 0; i < 260; i++) { const a = hash(i) * TAU, r = 44 * Math.sqrt(hash(i * 3.1)); circ(55 + Math.cos(a) * r, 55 + Math.sin(a) * r, .8 + 1.2 * hash(i * 2), `rgba(110,50,10,${.3 + .4 * hash(i * 5)})`); }
  circ(55, 55, 40, 'rgba(255,255,255,.0)'); g.strokeStyle = 'rgba(255,240,210,.6)'; g.lineWidth = 3; g.beginPath(); g.arc(55, 55, 42, 3.4, 5.2); g.stroke(); g.strokeStyle = 'rgba(60,30,8,.8)'; g.lineWidth = 2; g.beginPath(); g.arc(55, 55, 44, 0, TAU); g.stroke(); });
function ysCarton(t, tr, wn, u0) { const WIN = [7, 23, 41, 58, 76, 92], TRY = i => hash(i * 3.7) < .5 || WIN.includes(i), X0 = 135, Y0 = 520, D = 90;
  cshadow(560, 1510, 520, 60, .6); rr(80, 460, 920, 1020, 18); g.fillStyle = lg(80, 460, 1000, 1480, ['#c8a878', '#a88a5c', '#7a6240']); g.fill(); g.save(); g.clip(); for (let i = 0; i < 300; i++) line([[80 + hash(i) * 920, 460], [80 + hash(i) * 920 + 4, 1480]], 1, 'rgba(90,60,30,.12)'); g.restore(); g.strokeStyle = '#2a1a0a'; g.lineWidth = 5; g.stroke();
  rr(110, 490, 860, 960, 10); g.fillStyle = '#1a100a'; g.fill();
  for (let i = 0; i < 100; i++) { const c = i % 10, r = Math.floor(i / 10), x = X0 + c * D, y = Y0 + r * D + 20, isW = WIN.includes(i), isT = TRY(i), pop = clamp((u0 - (c * .015 + r * .03)) / .25); if (pop <= 0) continue;
    const dn = isT && !isW ? ss(tr) : 0; g.save(); g.translate(x + D / 2 - 10, y + D / 2 - 20); const sc = (1 - .18 * dn) * (.6 + .4 * back(pop, 1.4)); g.scale(sc, sc); g.drawImage(CARTTIPS, -55, -55); if (dn > 0) circ(0, 0, 48, `rgba(10,6,4,${.6 * dn})`);
    if (isW && wn > 0) { const w_ = ss(wn); g.save(); g.globalCompositeOperation = 'screen'; circ(0, 0, 70 * w_, `rgba(46,224,122,${.5 * w_})`); g.restore(); g.strokeStyle = `rgba(46,224,122,${w_})`; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, 52, 0, TAU * w_); g.stroke(); }
    g.restore(); }
  if (wn > 0) L(540, 980, 900, '46,224,122', .5 * wn, .2); }
// ================= yosi, part 4: hands with all five digits, anatomically placed. Back of the right hand, fingers along +y (daga handDown frame).
// A curled finger is drawn foreshortened (short segments folding toward the palm), never bent sideways in the picture plane. =================

// one hand. o.curl = [index, middle, ring, little] 0 straight .. 1 folded; o.spread splays the straight ones; o.mid(u) draws between the middle and the index (a cigarette)
function ysHand(x, y, u, t, o = {}) { const cu = o.curl || [0, 0, 0, 0], sp = o.spread || 0; g.save(); g.translate(x, y); g.rotate(o.rot || 0);
  if (o.sleeve !== false) sleeve(0, -u * 2.6, 0, -u * .1, u * .6);
  if (o.thumbBehind) { const tc = o.thumbCurl || 0; finger([-u * .19, u * .14], Math.PI / 2 + (o.thumbA === undefined ? .7 : o.thumbA), [u * .27 * (1 - tc * .3), u * .22 * (1 - tc * .4)], [0, -.18 - tc * .9], u * .165, { nail: 1, knuckle: 1 }); }
  const P = () => { g.beginPath(); g.moveTo(-u * .17, -u * .2); g.bezierCurveTo(-u * .21, u * .02, -u * .3, u * .2, -u * .26, u * .46); g.quadraticCurveTo(0, u * .57, u * .25, u * .43); g.bezierCurveTo(u * .27, u * .2, u * .18, u * .02, u * .17, -u * .2); g.closePath(); };
  // thumb: from the near side of the palm, out and forward; drawn behind the palm edge so its root is hidden
  P(); g.fillStyle = lg(-u * .26, 0, u * .25, 0, [SKH.hi, SKH.mid, SKH.lo]); g.fill(); g.strokeStyle = SKH.ink; g.lineWidth = 4; g.lineJoin = 'round'; g.stroke();
  g.save(); P(); g.clip(); g.strokeStyle = 'rgba(120,76,54,.4)'; g.lineWidth = Math.max(2, u * .012); g.lineCap = 'round'; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(-u * .06 + k * u * .035, 0); g.quadraticCurveTo(-u * .12 + k * u * .09, u * .26, -u * .17 + k * u * .123, u * .46); g.stroke(); }   // tendons
  g.strokeStyle = 'rgba(90,110,130,.22)'; g.lineWidth = u * .016; g.beginPath(); g.moveTo(u * .04, u * .08); g.quadraticCurveTo(u * .12, u * .2, u * .06, u * .34); g.moveTo(u * .07, u * .22); g.quadraticCurveTo(u * .15, u * .28, u * .16, u * .38); g.stroke();   // veins
  g.strokeStyle = 'rgba(90,50,34,.4)'; g.lineWidth = Math.max(1.5, u * .008); for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(-u * .14, -u * .1 + k * u * .025); g.quadraticCurveTo(0, -u * .07 + k * u * .025, u * .14, -u * .1 + k * u * .025); g.stroke(); }   // wrist creases
  hatch(u * .04, 0, u * .27, u * .5, Math.max(6, u * .026), .9, 'rgba(90,50,34,.3)', 2); g.restore();
  if (!o.thumbBehind) {
  { const tc = o.thumbCurl || 0; finger([-u * .19, u * .14], Math.PI / 2 + (o.thumbA === undefined ? .7 : o.thumbA), [u * .27 * (1 - tc * .3), u * .22 * (1 - tc * .4)], [0, -.18 - tc * .9], u * .165, { nail: 1, knuckle: 1 }); }
  }
  // fingers: little, ring, middle, [between], index. [base x, base y, length, splay, width]
  const F = [[u * .185, u * .4, u * .36, .13, u * .105], [u * .07, u * .46, u * .46, .04, u * .122], [-u * .05, u * .48, u * .5, -.02, u * .128], [-u * .17, u * .45, u * .45, -.1, u * .124]];
  const tips = []; const drawF = (i) => { const [fx, fy, Lh, s0, w] = F[i], c = cu[3 - i], a = Math.PI / 2 + s0 * (c < .5 ? 1 - 7 * sp : 1);
    const lens = c > .55 ? [Lh * .44 * (1 - c * .45), Lh * .3 * (1 - c * .7)] : [Lh * .44, Lh * .31 * (1 - c * .5), Lh * .25 * (1 - c * .8)];
    const J = finger([fx, fy], a, lens, lens.map(() => 0), w, { nail: c < .5, knuckle: 1 });
    if (c > .55) { const e = J[J.length - 1], b = J[J.length - 2], ang = Math.atan2(e[1] - b[1], e[0] - b[0]); g.save(); g.translate(e[0], e[1]); g.rotate(ang); ell(w * .05, 0, w * .36, w * .5); g.fillStyle = lg(0, -w * .5, 0, w * .5, [SKH.mid, SKH.lo, '#7a5440']); g.fill(); g.strokeStyle = SKH.ink; g.lineWidth = 3; g.stroke(); g.restore(); }   // the fold: the next segment turning under, seen end-on
    if (c < .5) { ell(fx, fy, w * .4, w * .26); g.fillStyle = 'rgba(255,236,214,.22)'; g.fill(); } tips[i] = J[J.length - 1]; };
  if (o.mid) o.mid(u); drawF(0); drawF(1); drawF(2); drawF(3);
  g.restore();
  const c = Math.cos(o.rot || 0), s = Math.sin(o.rot || 0), w = (p) => [x + c * p[0] - s * p[1], y + s * p[0] + c * p[1]];
  return { index: w(tips[3]), middle: w(tips[2]), toWorld: w }; }

// the smoking hand: index and middle straight and slightly apart, the cigarette across between them; ring and little folded, thumb relaxed
function ysCigHand2(x, y, u, t, o = {}) { let tip = null;
  const H = ysHand(x, y, u, t, { rot: o.rot, curl: [0, .05, .45, .5], spread: .3, thumbA: 1.0, thumbCurl: .2, mid: (uu) => { g.save(); g.translate(-uu * .1, uu * .84); g.rotate(-.35); ysCigT(-uu * .3, 0, uu / 300 * .95, 0, t, { lit: o.lit || 0, len: 300 }); g.restore(); } });
  const len = 300 * u / 300 * .95, a = -.35, lx = -u * .1 + Math.cos(a) * (-u * .3 + len), ly = u * .84 + Math.sin(a) * (-u * .3 + len);
  return H.toWorld([lx, ly]); }

// the lighter in a fist seen from the finger side: four fingers wrap the body as stacked bars, nails at the far edge; the thumb comes over the top to the wheel
function ysFistLighter(x, y, u, t, o = {}) { const fl = o.flame || 0, s = u / 300; g.save(); g.translate(x, y);
  sleeve(u * 1.8, u * 1.6, u * .3, u * .25, u * .6);
  // back of the hand (behind the lighter, to the right)
  const P = () => { g.beginPath(); g.moveTo(u * .12, -u * .3); g.bezierCurveTo(u * .34, -u * .36, u * .48, -u * .1, u * .46, u * .2); g.bezierCurveTo(u * .44, u * .42, u * .3, u * .52, u * .1, u * .5); g.lineTo(u * .1, -u * .3); g.closePath(); };
  P(); g.fillStyle = lg(u * .1, 0, u * .46, 0, [SKH.mid, SKH.lo, '#7a5440']); g.fill(); g.strokeStyle = SKH.ink; g.lineWidth = 4; g.stroke(); g.save(); P(); g.clip(); hatch(u * .2, -u * .3, u * .48, u * .5, Math.max(6, u * .026), .9, 'rgba(90,50,34,.3)', 2); g.restore();
  // the lighter
  g.save(); g.scale(s, s); g.translate(0, -60);
  rr(-56, -110, 112, 300, 22); g.fillStyle = lg(-56, 0, 56, 0, ['#5a0c10', '#c82028', '#f05058', '#8a1418']); g.fill(); g.save(); g.clip(); for (let i = 0; i < 60; i++) line([[-56 + hash(i) * 112, -110], [-56 + hash(i) * 112 + 2, 190]], 1, `rgba(${hash(i * 3) > .5 ? '255,200,200' : '40,0,0'},.08)`); g.restore(); g.strokeStyle = '#1a0406'; g.lineWidth = 3; g.stroke(); g.fillStyle = 'rgba(255,255,255,.3)'; rr(-38, -100, 12, 200, 6); g.fill();
  rr(-50, -176, 100, 70, 8); g.fillStyle = lg(-50, 0, 50, 0, ['#4a4e56', '#e8ecf4', '#7a7e86', '#2a2e36']); g.fill(); g.strokeStyle = '#14161a'; g.lineWidth = 3; g.stroke(); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) circ(-30 + i * 20, -160 + j * 22, 5, '#22252a');
  g.save(); g.translate(18, -186); circ(0, 0, 22, '#8a8e96'); for (let i = 0; i < 18; i++) { const a = i / 18 * TAU + t * (o.spark ? 20 : 0); line([[Math.cos(a) * 14, Math.sin(a) * 14], [Math.cos(a) * 22, Math.sin(a) * 22]], 2, '#3a3e46'); } circ(0, 0, 22, '#22252a', 3); g.restore(); g.restore();
  // four fingers across the front: index on top, little at the bottom, each from the knuckle on the right to the tip curling round the left edge
  const FW = [[-u * .02, .5, u * .118], [u * .11, .52, u * .124], [u * .24, .48, u * .116], [u * .36, .4, u * .1]];
  FW.forEach(([fy, Lr, w], i) => { const Lh = u * Lr; finger([u * .24 - i * u * .015, fy], Math.PI + .06, [Lh * .5, Lh * .3, Lh * .2], [0, .12, .35], w, { nail: 1, knuckle: 1 }); ell(u * .24 - i * u * .015, fy, w * .42, w * .46); g.fillStyle = 'rgba(255,236,214,.35)'; g.fill(); });
  // the thumb over the top, its pad on the wheel
  finger([u * .26, -u * .28], -Math.PI / 2 - .55, [u * .3, u * .24], [0, -.35], u * .16, { nail: 1, knuckle: 1 });
  g.restore();
  const fx = x - 4 * s, fy = y - 236 * s;
  if (o.spark) { const sp = o.spark; for (let i = 0; i < 22; i++) { const a = -Math.PI * hash(i * 2.3), v = 200 + 500 * hash(i * 4.1); circ(fx + Math.cos(a) * v * sp, fy + Math.sin(a) * v * sp + 700 * sp * sp, 3.5, `rgba(255,220,120,${Math.max(0, 1 - sp * 2)})`); } L(fx, fy, 400 * (1 - sp), '255,200,120', 1.4 * (1 - sp), .45); }
  if (fl > 0) { const fk = 1 + .08 * Math.sin(t * 23) + .05 * Math.sin(t * 37), hh = 130 * fl * fk * s; g.save(); g.globalCompositeOperation = 'screen';
    g.fillStyle = rg(fx, fy - hh * .5, 2, hh * 1.6, [`rgba(255,200,120,${.5 * fl})`, 'rgba(255,120,30,0)']); g.fillRect(fx - 400, fy - 500, 800, 800);
    g.beginPath(); g.moveTo(fx - 22 * s, fy); g.bezierCurveTo(fx - 30 * s, fy - hh * .5, fx - 4 * s, fy - hh * .8, fx + Math.sin(t * 7) * 6 * s, fy - hh); g.bezierCurveTo(fx + 10 * s, fy - hh * .7, fx + 30 * s, fy - hh * .4, fx + 22 * s, fy); g.closePath();
    g.fillStyle = lg(0, fy - hh, 0, fy, ['rgba(255,244,190,.96)', 'rgba(255,160,50,.95)', 'rgba(80,120,255,.9)']); g.fill(); g.restore(); L(fx, fy - hh * .4, 900 * fl, '255,170,80', 1.4 * fl, .5); } }

// the pointing hand: index straight, middle/ring/little folded, thumb tucked along the side. Returns nothing; aim with the index tip at (tx, ty)
function ysPointHand(tx, ty, u, t, rot) { const loc = [-u * .17 + Math.cos(Math.PI / 2 - .1) * u * .45 * 1.0, u * .45 + Math.sin(Math.PI / 2 - .1) * u * .45 * 1.0], c = Math.cos(rot), s = Math.sin(rot);
  ysHand(tx - (c * loc[0] - s * loc[1]), ty - (s * loc[0] + c * loc[1]), u, t, { rot, curl: [0, .9, .9, .9], thumbA: .12, thumbCurl: .8 }); }
// ================= THE NARRATOR: an original DARK PSYCHE character, in the daga look. A man in a fedora, front on, eyes lost in the brim's shadow; nose, mouth and jaw lit by a warm lamp from the left, a cool rim from the right.
// Every part: base tone gradient, then hatch strokes clipped to it (thicker where darker), then the lamp catch, then a broken ink edge.
// narrator(x, y, s, t, {talk 0..1}) draws him with the tie knot at (x, y); s = 1 is 1000 px tall. The body is painted once; the mouth is live so he can speak. =================
const NAR = { w: 1000, h: 1000, ink: '#1a100c' };
// hatch one region: base fill, then lines from gen() whose width follows shade(x, y) (0 light .. 1 dark)
function engrave(P, gen, shade, o = {}) { g.save(); g.clip(P); g.fillStyle = o.base; g.fill(P); g.strokeStyle = o.ink || 'rgba(0,0,0,.5)'; g.lineCap = 'round';
  for (const pts of gen()) { for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], s_ = clamp(shade((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)); const w = (o.min || .3) + (o.max || 3.4) * s_ * s_; if (w < .35) continue; g.lineWidth = w; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } }
  g.restore(); }
const ngs = (x, y, cx_, cy_, rx, ry) => Math.exp(-(((x - cx_) / rx) ** 2) - (((y - cy_) / ry) ** 2));
const lineSet = (n, f) => { const L_ = []; for (let i = 0; i < n; i++) L_.push(f(i)); return L_; };
const along = (k, f) => { const p = []; for (let j = 0; j <= k; j++) p.push(f(j / k)); return p; };
const edge = (P, w = 3) => { g.save(); g.strokeStyle = NAR.ink; g.lineWidth = w; g.lineJoin = 'round'; g.setLineDash([14, 3, 5, 4]); g.stroke(P); g.restore(); };   // broken ink edge
const felt = (P, x0, y0, w, h, n, seed) => { g.save(); g.clip(P); for (let i = 0; i < n; i++) { const x = x0 + hash(i * 1.37 + seed) * w, y = y0 + hash(i * 2.71 + seed) * h, a = hash(i * 4.1 + seed) * TAU; g.strokeStyle = hash(i * 5 + seed) > .62 ? 'rgba(150,140,160,.16)' : 'rgba(0,0,0,.3)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 4, y + Math.sin(a) * 4); g.stroke(); } g.restore(); };

const NARC = paint(mk(NAR.w, NAR.h), (w, h) => { const cx = 500;
  // ---- jacket: broad shoulders, peaked lapels, pinstripes ----
  const JK = SP([[30, 1000], [40, 900], [90, 820], [200, 760], [330, 722], [420, 706], [500, 760], [580, 706], [670, 722], [800, 760], [910, 820], [960, 900], [970, 1000]], 2);
  engrave(JK, () => lineSet(150, i => along(30, v => [-200 + i * 9 + v * 260 * (i * 9 - 400 < 500 ? .4 : -.4), 700 + v * 320])), (x, y) => .45 + .35 * Math.abs(x - cx) / 470 + .2 * ((y - 700) / 300), { base: lg(30, 0, 970, 0, ['#3c3c48', '#2a2a34', '#1a1a22']), ink: 'rgba(6,6,10,.6)', max: 3.4 });
  felt(JK, 30, 700, 940, 300, 4000, 21);
  g.save(); g.clip(JK); g.strokeStyle = 'rgba(210,210,225,.16)'; g.lineWidth = 1.6; for (let i = -8; i <= 8; i++) { if (Math.abs(i) < 2) continue; g.beginPath(); g.moveTo(cx + i * 55, 1000); g.quadraticCurveTo(cx + i * 55 * .9, 860, cx + i * 50 * .8, 720); g.stroke(); } g.restore();   // pinstripes
  for (const sd of [-1, 1]) { const LP = SP([[cx + sd * 40, 1000], [cx + sd * 20, 900], [cx + sd * 70, 790], [cx + sd * 160, 760], [cx + sd * 120, 735], [cx + sd * 150, 712], [cx + sd * 70, 730], [cx + sd * 30, 800], [cx + sd * 10, 1000]], 1);
    engrave(LP, () => lineSet(40, i => along(16, v => [cx + sd * (10 + i * 4 + v * 40), 1000 - v * 290])), (x, y) => .4 + .35 * (y - 720) / 280 + (sd > 0 ? .15 : 0), { base: lg(0, 712, 0, 1000, ['#44444f', '#26262e']), ink: 'rgba(6,6,10,.55)', max: 3 }); edge(LP, 2.6); }
  edge(JK, 3.4);
  // ---- shirt and collar ----
  const SH = SP([[cx - 75, 1000], [cx - 72, 760], [cx - 40, 700], [cx + 40, 700], [cx + 72, 760], [cx + 75, 1000]], 1);
  engrave(SH, () => lineSet(30, i => along(12, v => [cx - 80 + v * 160, 700 + i * 10])), (x, y) => .15 + .45 * Math.pow(Math.abs(x - cx) / 75, 2), { base: lg(cx - 75, 0, cx + 75, 0, ['#f2ebdb', '#d8cfba', '#aaa08a']), ink: 'rgba(90,70,50,.4)', max: 2.6 });
  for (const sd of [-1, 1]) { const CL = SP([[cx + sd * 8, 760], [cx + sd * 92, 810], [cx + sd * 88, 735], [cx + sd * 64, 690], [cx + sd * 40, 700]], 1); engrave(CL, () => lineSet(14, i => along(10, v => [cx + sd * (10 + v * 90), 690 + i * 9 + v * 30])), (x, y) => .1 + .5 * ((y - 690) / 120) + (sd > 0 ? .2 : 0), { base: lg(0, 690, 0, 810, ['#f6efe0', '#cfc6b0']), ink: 'rgba(90,70,50,.4)', max: 2.6 }); edge(CL, 2.6); }
  // tie: knot and blade, diagonal stripes
  const KN = SP([[cx - 26, 752], [cx + 26, 752], [cx + 18, 796], [cx - 18, 796]], 1); const TB = SP([[cx - 18, 796], [cx + 18, 796], [cx + 36, 960], [cx, 1000], [cx - 36, 960]], 1);
  engrave(KN, () => lineSet(14, i => along(6, v => [cx - 30 + v * 60, 750 + i * 4])), (x, y) => .35 + .45 * Math.abs(x - cx) / 26, { base: lg(cx - 26, 0, cx + 26, 0, ['#a82a30', '#7a1820', '#4a0a10']), ink: 'rgba(30,4,6,.55)', max: 3 }); edge(KN, 2.6);
  engrave(TB, () => lineSet(80, i => along(8, v => [cx - 40 + v * 80, 780 + i * 3 + v * 30])), (x, y) => ((Math.floor((y - (x - cx) * .7) / 22) % 2) ? .7 : .35), { base: lg(cx - 36, 0, cx + 36, 0, ['#9a2228', '#6a1218', '#3e080c']), ink: 'rgba(30,4,6,.55)', max: 3 }); edge(TB, 2.6);
  // ---- neck ----
  const NK = SP([[cx - 82, 600], [cx + 82, 600], [cx + 76, 712], [cx, 735], [cx - 76, 712]], 2);
  engrave(NK, () => lineSet(36, i => along(14, v => [cx - 90 + v * 180, 600 + i * 4 + 14 * Math.pow((v - .5) * 2, 2)])), (x, y) => .45 + .4 * Math.abs(x - cx) / 80 + .5 * (1 - sm(y, 620, 690)), { base: lg(cx - 82, 0, cx + 82, 0, [SKH.mid, SKH.lo, '#6a4430']), ink: 'rgba(60,28,16,.6)', max: 3.6 }); edge(NK, 3);
  // ---- ears ----
  for (const sd of [-1, 1]) { const E_ = SP([[cx + sd * 150, 430], [cx + sd * 186, 420], [cx + sd * 196, 470], [cx + sd * 184, 540], [cx + sd * 160, 560], [cx + sd * 148, 520]], 2);
    engrave(E_, () => lineSet(30, i => along(8, v => [cx + sd * (140 + v * 60), 410 + i * 5.5])), (x, y) => .4 + .5 * (1 - sm(y, 440, 480)) + (sd > 0 ? .2 : 0), { base: lg(0, 420, 0, 560, [SKH.mid, SKH.lo]), ink: 'rgba(60,28,16,.6)', max: 3.4 }); edge(E_, 2.6);
    inkLine([[cx + sd * 176, 440], [cx + sd * 184, 480], [cx + sd * 172, 530]], 2.4, 'rgba(70,36,22,.8)'); }
  // ---- the face ----
  const FC = SP([[cx - 158, 380], [cx + 158, 380], [cx + 160, 470], [cx + 148, 560], [cx + 118, 630], [cx + 62, 676], [cx, 688], [cx - 62, 676], [cx - 118, 630], [cx - 148, 560], [cx - 160, 470]], 2);
  const faceShade = (x, y) => { const dx = (x - cx) / 160; let s_ = .12 + .45 * dx * dx + .45 * Math.max(0, dx);   // lamp from the left: the right cheek turns away
    s_ -= .3 * ngs(x, y, cx - 6, 515, 20, 55);
    s_ += .5 * ngs(x, y, cx + 36, 525, 13, 42);
    s_ += .5 * ngs(x, y, cx, 584, 42, 9);
    s_ += .3 * (ngs(x, y, cx - 112, 600, 36, 55) + ngs(x, y, cx + 112, 600, 36, 55));
    s_ += .4 * sm(y, 630, 690) * (.4 + Math.abs(dx));
    s_ -= .25 * ngs(x, y, cx, 655, 34, 12);
    return s_; };
  engrave(FC, () => lineSet(80, i => along(40, v => [cx - 170 + v * 340, 376 + i * 4.2 + 12 * Math.pow((v - .5) * 2, 2)])), faceShade, { base: lg(cx - 160, 0, cx + 160, 0, [SKH.hi, SKH.mid, SKH.lo, '#7a5440']), ink: 'rgba(70,34,20,.7)', max: 4.2 });
  // the brim's shadow over the eyes: near black at the top, fading by the nose
  g.save(); g.clip(FC);
  for (let i = 0; i < 1100; i++) { const a = hash(i * 1.3) * TAU, r = 120 + 50 * hash(i * 2.1), x = cx + Math.cos(a) * r * 1.05, y = 560 + Math.abs(Math.sin(a)) * r * .8; if (y < 600) continue; circ(x, y, .8 + .7 * hash(i), 'rgba(40,22,14,.45)'); }   // stubble
  g.restore(); edge(FC, 3.4);
  // nose: bridge edge on the shadow side, the ball of the tip, nostril wings
  inkLine([[cx + 22, 484], [cx + 28, 530], [cx + 36, 556]], 2.4, 'rgba(70,36,22,.75)');
  g.strokeStyle = SKH.ink; g.lineWidth = 2.8; g.beginPath(); g.moveTo(cx - 40, 560); g.quadraticCurveTo(cx - 48, 574, cx - 28, 578); g.moveTo(cx + 40, 560); g.quadraticCurveTo(cx + 48, 574, cx + 28, 578); g.stroke();
  g.fillStyle = '#2a140c'; g.beginPath(); g.ellipse(cx - 17, 574, 10, 5, .15, 0, TAU); g.fill(); g.beginPath(); g.ellipse(cx + 17, 574, 10, 5, -.15, 0, TAU); g.fill();
  g.fillStyle = 'rgba(255,240,220,.45)'; g.beginPath(); g.ellipse(cx - 6, 548, 9, 6, 0, 0, TAU); g.fill();   // the lamp catch on the tip
  inkLine([[cx - 8, 584], [cx - 9, 600]], 1.8, 'rgba(70,36,22,.7)'); inkLine([[cx + 8, 584], [cx + 9, 600]], 1.8, 'rgba(70,36,22,.7)');
  g.strokeStyle = 'rgba(70,36,22,.7)'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(cx - 50, 572); g.quadraticCurveTo(cx - 70, 610, cx - 62, 640); g.moveTo(cx + 50, 572); g.quadraticCurveTo(cx + 70, 610, cx + 62, 640); g.stroke();
  inkLine([[cx, 662], [cx - 2, 676]], 2, 'rgba(70,36,22,.7)');
  // ---- the fedora ----
  const BR = new Path2D(); BR.ellipse(cx, 360, 390, 86, 0, 0, TAU);
  engrave(BR, () => lineSet(26, i => along(60, v => [cx + Math.cos(v * TAU) * (390 - i * 9), 360 + Math.sin(v * TAU) * (86 - i * 2)])), (x, y) => { const e = Math.hypot((x - cx) / 390, (y - 360) / 86); return .2 + .45 * (x - cx + 390) / 780 + .4 * sm(e, .82, 1); }, { base: lg(cx - 390, 0, cx + 390, 0, ['#36323c', '#211e26', '#0e0d11']), ink: 'rgba(0,0,0,.55)', max: 3.2 });
  felt(BR, cx - 390, 274, 780, 172, 3000, 5);
  g.save(); g.clip(BR); g.strokeStyle = '#0c0a0e'; g.lineWidth = 16; g.beginPath(); g.ellipse(cx, 356, 388, 84, 0, .08, Math.PI - .08); g.stroke(); g.restore();   // the rolled front edge
  edge(BR, 3.6);
  const CR = SP([[cx - 210, 352], [cx - 205, 260], [cx - 185, 160], [cx - 150, 112], [cx - 70, 96], [cx, 126], [cx + 70, 96], [cx + 150, 112], [cx + 185, 160], [cx + 205, 260], [cx + 210, 352]], 2);
  engrave(CR, () => lineSet(110, i => along(30, v => { const x0 = cx - 220 + i * 4; return [cx + (x0 - cx) * (1 - .12 * (1 - v)), 80 + v * 280]; })), (x, y) => { const d = (x - (cx - 70)) / 230; return .15 + .6 * d * d + .55 * ngs(x, y, cx + 4, 170, 14, 75) + .3 * (ngs(x, y, cx - 128, 190, 16, 55) + ngs(x, y, cx + 128, 190, 16, 55)) + .3 * (1 - sm(y, 100, 170)); }, { base: lg(cx - 210, 0, cx + 210, 0, ['#3e3a44', '#26232c', '#111014']), ink: 'rgba(0,0,0,.55)', max: 3.4 });
  felt(CR, cx - 210, 96, 420, 256, 5000, 7);
  edge(CR, 3.6);
  g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(cx, 126); g.quadraticCurveTo(cx + 6, 180, cx + 2, 236); g.stroke();
  const BD = SP([[cx - 207, 290], [cx + 207, 290], [cx + 210, 352], [cx - 210, 352]], 1);
  engrave(BD, () => lineSet(20, i => along(20, v => [cx - 215 + v * 430, 290 + i * 3.2 + 6 * Math.sin(v * Math.PI)])), (x, y) => .5 + .3 * (x - cx + 210) / 420, { base: '#141218', ink: 'rgba(0,0,0,.6)', max: 3 }); g.strokeStyle = 'rgba(180,170,190,.3)'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx - 205, 293); g.lineTo(cx + 205, 293); g.stroke(); edge(BD, 3);
  const BW = SP([[cx + 150, 286], [cx + 196, 280], [cx + 206, 360], [cx + 162, 356]], 1); engrave(BW, () => lineSet(20, i => along(8, v => [cx + 150 + i * 3, 280 + v * 84])), (x, y) => .45, { base: '#1c1a20', ink: 'rgba(0,0,0,.55)', max: 3 }); edge(BW, 2.6);
  // the brim's shadow over the eyes, laid last so nothing lifts it: clipped to the face, kept off the brim
  { const M = new Path2D(); M.rect(0, 0, w, h); M.ellipse(cx, 360, 390, 86, 0, 0, TAU); g.save(); g.clip(FC); g.clip(M, 'evenodd'); g.globalCompositeOperation = 'source-over';
    for (let k = 0; k < 60; k++) { const y0 = 420 + k * 2.2, a = y0 < 498 ? .97 : .97 * (1 - (y0 - 498) / 54) ** 1.3; g.globalAlpha = a; g.fillStyle = '#0e0808'; g.fillRect(cx - 200, y0, 400, 2.7); } g.globalAlpha = 1; g.restore(); }
  // ---- light over everything painted: warm lamp from the upper left, cool rim on the right edge, the lower body falling into dark ----
  g.save(); g.globalCompositeOperation = 'source-atop';
  g.fillStyle = rg(cx - 260, 300, 20, 760, ['rgba(255,206,150,.28)', 'rgba(255,190,130,.08)', 'rgba(0,0,0,0)']); g.fillRect(0, 0, w, h);
  g.fillStyle = lg(cx + 120, 0, cx + 420, 0, ['rgba(120,170,255,0)', 'rgba(120,170,255,.16)']); g.fillRect(0, 0, w, h);
  g.fillStyle = lg(0, 780, 0, 1000, ['rgba(0,0,0,0)', 'rgba(0,0,0,.55)']); g.fillRect(0, 0, w, h); g.restore();
});
// the live mouth: lips with colour; talk opens it
function narrator(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); g.translate(-500, -780); g.drawImage(NARC, 0, 0);
  const cx = 500, my = 618, op = clamp(o.talk || 0) * 16;
  g.fillStyle = '#8a4a3c'; g.beginPath(); g.moveTo(cx - 44, my + 2); g.quadraticCurveTo(cx - 20, my - 10, cx - 6, my - 6); g.lineTo(cx, my - 3); g.lineTo(cx + 6, my - 6); g.quadraticCurveTo(cx + 20, my - 10, cx + 44, my + 2); g.closePath(); g.fill();   // upper lip
  g.fillStyle = lg(0, my, 0, my + 24 + op * .7, ['#a8604e', '#7a3e30']); g.beginPath(); g.moveTo(cx - 44, my + 2 + op * .2); g.quadraticCurveTo(cx, my + 28 + op * .7, cx + 44, my + 2 + op * .2); g.closePath(); g.fill();   // lower lip
  if (op > 1) { g.fillStyle = '#1a0a08'; g.beginPath(); g.ellipse(cx, my + 2 + op * .35, 38, op * .5, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(236,226,210,.8)'; g.fillRect(cx - 22, my, 44, Math.min(5, op * .25)); }
  g.strokeStyle = SKH.ink; g.lineCap = 'round'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(cx - 46, my + 2); g.quadraticCurveTo(cx, my + 5 + op * .2, cx + 46, my + 2); g.stroke();
  g.fillStyle = 'rgba(255,230,210,.35)'; g.beginPath(); g.ellipse(cx - 10, my + 13 + op * .5, 14, 4, 0, 0, TAU); g.fill();   // wet catch on the lower lip
  g.strokeStyle = 'rgba(70,36,22,.6)'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx - 26, my + 32 + op * .7); g.quadraticCurveTo(cx, my + 38 + op * .7, cx + 26, my + 32 + op * .7); g.stroke();
  g.restore(); }
// ================= THE NARRATOR, full body, drawn the way the daga lab props are drawn: clean shapes, gradient fills lit from the left, grain and hatch texture, a 5 px ink outline (#0a0806).
// Pose: weight on his right leg, both hands in his trouser pockets, jacket open and pushed back by the forearms; waistcoat, tie, fedora with the brim's shadow over his eyes.
// The clothes are cut as clothes: each garment is its own shape with seams, folds pulling toward the pockets, a trouser crease and break. narratorVec(x, y, s, t, {talk}) puts his feet at (x, y); s = 1 is 2350 px tall. =================
const NV = { ink: '#0a0806' };
const nvP = (pts, smooth = 0) => smooth ? SP(pts, smooth) : (() => { const P = new Path2D(); pts.forEach((p, i) => i ? P.lineTo(p[0], p[1]) : P.moveTo(p[0], p[1])); P.closePath(); return P; })();
const nvBox = pts => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [x, y] of pts) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); } return [a, b, c, d]; };
// one piece: gradient lit from the left, texture (grain, stripes along an angle), hatch on the shadow side, extra shading, then the ink edge
function nvPiece(pts, cols, o = {}) { const P = nvP(pts, o.smooth === undefined ? 2 : o.smooth), [x0, y0, x1, y1] = nvBox(pts);
  g.save(); g.fillStyle = lg(x0, 0, x1, 0, cols); g.fill(P); g.clip(P);
  if (o.grain !== false) { grain(x0, y0, x1 - x0, y1 - y0, Math.round((x1 - x0) * (y1 - y0) / 900), 'rgba(0,0,0,A)', o.vert ? 1 : 0, x0 + y0); grain(x0, y0, x1 - x0, y1 - y0, Math.round((x1 - x0) * (y1 - y0) / 6000), 'rgba(255,240,220,A)', o.vert ? 1 : 0, x0 * 3 + y0); }
  if (o.stripes) for (const [cy0, cy1, ang] of o.stripes) { g.save(); g.beginPath(); g.rect(x0 - 50, cy0, x1 - x0 + 100, cy1 - cy0); g.clip(); hatch(x0 - 60, cy0 - 60, x1 + 60, cy1 + 60, 24, ang, 'rgba(205,205,222,.16)', 1.6); g.restore(); }
  if (o.dark !== false) { g.fillStyle = lg(x0 + (x1 - x0) * (o.dk || .55), 0, x1, 0, ['rgba(0,0,0,0)', `rgba(0,0,0,${o.darkA || .38})`]); g.fillRect(x0, y0, x1 - x0, y1 - y0); hatch(x0 + (x1 - x0) * .62, y0, x1, y1, 8, .9, o.hatchCol || 'rgba(0,0,0,.22)', 1.8); }
  if (o.lit) { g.globalCompositeOperation = 'screen'; g.fillStyle = lg(x0, 0, x0 + (x1 - x0) * .35, 0, [`rgba(255,226,180,${o.lit})`, 'rgba(255,226,180,0)']); g.fillRect(x0, y0, x1 - x0, y1 - y0); g.globalCompositeOperation = 'source-over'; }
  if (o.inner) o.inner();
  g.restore(); g.strokeStyle = NV.ink; g.lineWidth = o.lw || 5; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(P); return P; }
const nvLine = (pts, w = 3, col = 'rgba(0,0,0,.55)') => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length - 1; i++) g.quadraticCurveTo(pts[i][0], pts[i][1], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2); g.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]); g.stroke(); };
// a fold: a dark crease with a light ridge beside it (cloth catching the lamp)
const nvFold = (pts, w = 3) => { nvLine(pts, w + 3, 'rgba(0,0,0,.35)'); nvLine(pts, w * .55, 'rgba(0,0,0,.75)'); g.save(); g.translate(-3, -2); nvLine(pts, 2, 'rgba(210,210,230,.2)'); g.restore(); };
const WOOL = ['#4a4a5e', '#30303e', '#1c1c26'], WOOLD = ['#3c3c4c', '#262632', '#15151c'], SKINC = ['#f0d0ae', '#d6ab86', '#a2755a'];

const NARV = paint(mk(1000, 2400), (w, h) => {
  // ---- shoes: polished oxfords, the right foot turned out ----
  for (const [pts, cx] of [[[[372, 2242], [478, 2242], [494, 2290], [504, 2330], [490, 2352], [370, 2354], [358, 2318]], 430], [[[548, 2242], [640, 2242], [672, 2282], [704, 2322], [698, 2350], [562, 2354], [546, 2318]], 615]]) {
    nvPiece(pts, ['#5a3a24', '#2a1a10', '#0c0604'], { grain: false, smooth: 2, dark: false, inner: () => { g.fillStyle = 'rgba(255,230,200,.35)'; g.beginPath(); g.ellipse(cx - 10, 2300, 36, 9, -.1, 0, TAU); g.fill(); nvLine([[cx - 40, 2262], [cx, 2256], [cx + 40, 2264]], 2.4, 'rgba(0,0,0,.6)'); g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(cx - 70, 2340, 150, 14); } }); }
  // ---- trousers: weight on his right (viewer's left) leg, the other relaxed; crease down each, folds at the knee, the break over the shoe ----
  nvPiece([[342, 1108], [502, 1108], [498, 1320], [486, 1720], [480, 2252], [370, 2252], [362, 1720], [342, 1320]], WOOL, { smooth: 1, stripes: [[1100, 2260, Math.PI / 2 + .01]], dk: .5,
    inner: () => { nvLine([[428, 1130], [426, 1700], [428, 2244]], 2.2, 'rgba(220,220,240,.28)'); nvFold([[380, 2196], [428, 2214], [474, 2196]]); nvFold([[386, 1712], [420, 1730]], 2.4); nvFold([[460, 1720], [440, 1744]], 2.4); } });
  nvPiece([[500, 1108], [660, 1108], [662, 1320], [638, 1720], [646, 2252], [542, 2252], [524, 1720], [504, 1320]], WOOL, { smooth: 1, stripes: [[1100, 1720, Math.PI / 2 - .02], [1720, 2260, Math.PI / 2 + .02]], dk: .45,
    inner: () => { nvLine([[578, 1130], [580, 1720], [594, 2244]], 2.2, 'rgba(220,220,240,.22)'); nvFold([[548, 2190], [594, 2212], [640, 2190]]); nvFold([[534, 1690], [566, 1716], [600, 1700]], 2.6); nvFold([[540, 1760], [580, 1770]], 2.2); } });
  nvPiece([[444, 320], [556, 320], [566, 420], [500, 432], [434, 420]], SKINC, { smooth: 2, grain: false, darkA: .3, lw: 4.5, inner: () => { g.fillStyle = lg(0, 330, 0, 400, ['rgba(60,30,20,.6)', 'rgba(60,30,20,0)']); g.fillRect(430, 320, 140, 90); } });
  // ---- waistcoat with its pointed hem and buttons, the shirt and tie in the V ----
  nvPiece([[430, 412], [570, 412], [560, 700], [500, 640]], ['#f4ede0', '#dcd2bc', '#b2a890'], { smooth: 0, grain: false, darkA: .2, lw: 4 });
  nvPiece([[486, 418], [514, 418], [512, 450], [488, 450]], ['#a82a30', '#7a1820', '#4a0a10'], { smooth: 0, grain: false, dark: false, lw: 3.5 });
  nvPiece([[488, 450], [512, 450], [526, 620], [500, 660], [474, 620]], ['#9a2228', '#6a1218', '#3e080c'], { smooth: 0, grain: false, dark: false, lw: 3.5, inner: () => hatch(460, 440, 540, 680, 18, -.7, 'rgba(0,0,0,.35)', 6) });
  for (const sd of [-1, 1]) nvPiece([[500, 422], [500 + sd * 46, 398], [500 + sd * 68, 424], [500 + sd * 50, 470], [500 + sd * 14, 450]], ['#f8f2e6', '#e2d8c2', '#bcb29a'], { smooth: 0, grain: false, dark: false, lw: 3.5 });   // collar points
  nvPiece([[372, 470], [452, 470], [500, 640], [548, 470], [628, 470], [652, 720], [656, 1110], [580, 1176], [500, 1140], [420, 1176], [344, 1110], [348, 720]], WOOLD, { smooth: 0, stripes: [[400, 1200, Math.PI / 2]], darkA: .3,
    inner: () => { for (let k = 0; k < 5; k++) { g.fillStyle = '#0c0c10'; g.beginPath(); g.arc(500, 690 + k * 90, 9, 0, TAU); g.fill(); g.strokeStyle = 'rgba(210,210,226,.4)'; g.lineWidth = 1.6; g.stroke(); } nvLine([[500, 640], [500, 1140]], 2, 'rgba(0,0,0,.6)');
      for (const sd of [-1, 1]) { nvLine([[500 + sd * 30, 880], [500 + sd * 110, 874]], 2.6, 'rgba(0,0,0,.6)'); nvFold([[500 + sd * 20, 760], [500 + sd * 120, 820], [500 + sd * 150, 980]], 2); } } });
  // ---- jacket: two front panels, open and pushed back behind the forearms; peak lapels; flap pockets; folds pulling toward the pockets ----
  for (const sd of [-1, 1]) { const X = v => 500 + sd * (v - 500);
    nvPiece([[X(452), 404], [X(330), 432], [X(236), 470], [X(208), 540], [X(200), 720], [X(214), 940], [X(232), 1120], [X(226), 1300], [X(214), 1430], [X(340), 1446], [X(330), 1330], [X(300), 1190], [X(330), 1080], [X(372), 1000], [X(410), 780], [X(450), 560]].map(p => p),
      sd < 0 ? WOOL : WOOLD, { smooth: 1, stripes: [[400, 1460, Math.PI / 2 + sd * .03]], dk: sd < 0 ? .6 : .3, darkA: sd < 0 ? .3 : .45, lit: sd < 0 ? .12 : 0,
        inner: () => { nvFold([[X(300), 640], [X(330), 900], [X(350), 1180]], 2.4); nvFold([[X(330), 1090], [X(300), 1180], [X(296), 1300]], 2.2); } });
    // the lapel: from the collar round the peak and down to the roll point
    nvPiece([[X(458), 404], [X(400), 418], [X(352), 470], [X(320), 520], [X(372), 512], [X(356), 560], [X(410), 790], [X(436), 640], [X(464), 470]], sd < 0 ? ['#56566c', '#3a3a4a', '#24242e'] : ['#44445a', '#2c2c3a', '#18181f'], { smooth: 0, darkA: .3, lw: 4,
      inner: () => nvLine([[X(456), 420], [X(430), 560], [X(412), 760]], 2, 'rgba(230,230,246,.25)') });
    if (sd > 0) nvPiece([[640, 610], [720, 600], [724, 616], [644, 626]], ['#f4ede0', '#cfc6b0', '#a89e86'], { smooth: 0, grain: false, dark: false, lw: 2.5 });   // pocket square
  }
  // ---- sleeves: shoulder, elbow out, forearm in to the trouser pocket; the cuff of the shirt shows at the pocket ----
  for (const sd of [-1, 1]) { const X = v => 500 + sd * (v - 500);
    // trouser pocket opening the hand has gone into
    nvPiece([[X(262), 462], [X(222), 500], [X(196), 600], [X(184), 760], [X(178), 880], [X(196), 970], [X(240), 1070], [X(284), 1146], [X(314), 1194], [X(378), 1172], [X(338), 1088], [X(294), 990], [X(262), 892], [X(268), 772], [X(292), 640], [X(312), 540]],
      sd < 0 ? WOOL : WOOLD, { smooth: 1, stripes: [[440, 900, Math.PI / 2 + sd * .1], [880, 1210, Math.PI / 2 - sd * .5]], dk: sd < 0 ? .55 : .25, darkA: sd < 0 ? .32 : .48, lit: sd < 0 ? .14 : 0,
        inner: () => { nvFold([[X(266), 880], [X(232), 900], [X(214), 940]], 2.6); nvFold([[X(258), 920], [X(236), 960]], 2.2); nvFold([[X(290), 1110], [X(320), 1096]], 2); nvFold([[X(230), 560], [X(214), 700]], 1.8);
          nvLine([[X(198), 540], [X(232), 492], [X(284), 470]], 2.6, 'rgba(0,0,0,.5)'); } });   // the shoulder seam
    nvPiece([[X(312), 1186], [X(376), 1166], [X(382), 1184], [X(318), 1204]], ['#f6efe0', '#d8cfba', '#aaa08a'], { smooth: 0, grain: false, dark: false, lw: 3 });   // shirt cuff at the pocket mouth
    nvLine([[X(320), 1204], [X(352), 1196], [X(384), 1184]], 6, NV.ink); nvFold([[X(330), 1214], [X(344), 1262], [X(352), 1320]], 2); nvFold([[X(372), 1206], [X(400), 1250], [X(420), 1300]], 2); nvFold([[X(360), 1214], [X(372), 1280]], 1.6);
  }
  // ---- neck and head ----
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
// put him in a scene; talk 0..1 opens the mouth
function narratorVec(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); g.translate(-500, -2354); const SW = 1.16, CUT = 1120, LEG = .86, top = 2354 - (2354 - CUT) * LEG - CUT;
  g.drawImage(NARV, 0, 0, 1000, 440, 500 - 500 * 1.04, top, 1000 * 1.04, 440); g.drawImage(NARV, 0, 440, 1000, CUT - 440, 500 - 500 * SW, top + 440, 1000 * SW, CUT - 440); g.drawImage(NARV, 0, CUT, 1000, 2400 - CUT, 500 - 500 * SW, top + CUT, 1000 * SW, (2400 - CUT) * LEG); g.translate(0, top);
  const op = clamp(o.talk || 0) * 10; if (op > .5) { g.fillStyle = '#1a0806'; g.beginPath(); g.ellipse(500, 322 + op * .3, 28, op * .55, 0, 0, TAU); g.fill(); } g.restore(); }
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
// ================= 3AM, part 1: the hero alarm clock, the sleep-cycle chart, the glass, the shadow at the foot of the bed, the host narrator's lip movement. Daga look. =================
// the narrator talks while a word is being spoken in the current line
function amTalk(t) { for (const l of TL.lines) { if (t < l.t0 - .05 || t > l.t1 + .05 || !l.words) continue; for (const w of l.words) if (t >= w[1] && t <= w[2]) return .45 + .55 * Math.abs(Math.sin(t * 19 + w[1] * 7)); } return 0; }
// the host: the narrator drawn with his own lamp, feet at (x, y)
function amHost(t, x, y, s, o = {}) { const fl = o.flick ? (Math.sin(t * 31) > .7 ? .55 : 1) : 1;
  // movement: he steps in (from smaller and darker), breathes, sways from the hips, and leans toward camera on a key word
  const en = o.enter === undefined ? 1 : ss(clamp((t - o.enter) / .55)), lean = o.lean === undefined ? 0 : sm(t, o.lean - .2, o.lean + .3) * (1 - sm(t, o.lean + 1.6, o.lean + 2.3)), br = Math.sin(t * 1.6) * .006;
  const sc = s * lerp(.86, 1, en) * (1 + .05 * lean), sway = Math.sin(t * .9) * .012 + lean * .02;
  g.save(); g.globalAlpha = (o.a === undefined ? 1 : o.a) * lerp(0, 1, en); g.translate(x, y); g.rotate(sway); g.scale(1, 1 + br); g.translate(-x, -y); narratorVec3(x, y + lerp(60, 0, en) * s + lean * 40 * s, sc, t, { talk: amTalk(t) }); g.restore();
  if (o.light !== false) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = rg(x - 300 * s, y - 1700 * s, 50 * s, 1500 * s, [`rgba(255,255,255,${fl})`, 'rgba(120,110,130,1)']); g.fillRect(x - 900 * s, y - 2500 * s, 1800 * s, 2600 * s); g.restore(); } }
// a red seven-segment digit
const SEG7 = { 0: 'abcdef', 1: 'bc', 2: 'abdeg', 3: 'abcdg', 4: 'bcfg', 5: 'acdfg', 6: 'acdefg', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
function amDigit(d, x, y, h, on, off) { const w = h * .55, th = h * .12, S = { a: [[0, 0], [w, 0]], b: [[w, 0], [w, h / 2]], c: [[w, h / 2], [w, h]], d: [[0, h], [w, h]], e: [[0, h / 2], [0, h]], f: [[0, 0], [0, h / 2]], g: [[0, h / 2], [w, h / 2]] };
  for (const k in S) { const lit = (SEG7[d] || '').includes(k); g.strokeStyle = lit ? on : off; g.lineWidth = th; g.lineCap = 'round'; if (lit) { g.shadowColor = 'rgba(255,40,30,.9)'; g.shadowBlur = h * .25; } g.beginPath(); g.moveTo(x + S[k][0][0], y + S[k][0][1]); g.lineTo(x + S[k][1][0], y + S[k][1][1]); g.stroke(); g.shadowBlur = 0; } }
// the alarm clock on the nightstand: black plastic case, smoked face, red digits; o.txt like '2:59'
function amClock(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s);
  cshadow(10, 150, 300, 30, .6);
  rr(-300, -150, 600, 300, 60); g.fillStyle = lg(-300, -150, 300, 150, ['#2a2a30', '#16161a', '#0a0a0c']); g.fill(); g.strokeStyle = '#000'; g.lineWidth = 6; g.stroke();
  g.save(); rr(-300, -150, 600, 300, 60); g.clip(); grain(-300, -150, 600, 300, 300, 'rgba(255,255,255,A)', 0, 3); g.fillStyle = lg(-300, -150, -300, 150, ['rgba(255,255,255,.12)', 'rgba(255,255,255,0)']); g.fillRect(-300, -150, 600, 120); g.restore();
  rr(-250, -100, 500, 200, 26); g.fillStyle = '#100506'; g.fill(); g.strokeStyle = '#000'; g.lineWidth = 4; g.stroke();
  const txt = o.txt || '3:00', H = 140; let cx = -txt.length * 58 + 30; for (const ch of txt) { if (ch === ':') { if (Math.sin(t * 6) > -.2) { g.fillStyle = '#ff3a2a'; g.shadowColor = 'rgba(255,40,30,.9)'; g.shadowBlur = 20; circ(cx + 10, -30, 9, '#ff3a2a'); circ(cx + 10, 30, 9, '#ff3a2a'); g.shadowBlur = 0; } cx += 40; continue; } amDigit(ch, cx, -H / 2, H, '#ff3a2a', 'rgba(255,60,40,.07)'); cx += 116; }
  g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgba(255,255,255,.08)'; g.beginPath(); g.moveTo(-250, -100); g.lineTo(60, -100); g.lineTo(-60, 100); g.lineTo(-250, 100); g.closePath(); g.fill(); g.globalCompositeOperation = 'source-over';
  g.fillStyle = '#ff3a2a'; g.font = '26px Anton'; g.textAlign = 'left'; g.fillText('AM', 196, -72);
  g.restore(); L(x, y, 700 * s, '255,50,40', 1.3, .5); }

// the hypnogram on graph paper: sleep stages over the night; deep troughs early, shallow by three; a red marker at 3 AM
function amCycle(t, k, o = {}) { ysPaper(540, 940, 940, 860, -.02, 17); const X0 = 150, X1 = 930, Ytop = 640, Ybot = 1240; g.save();
  g.font = '600 40px Caveat'; g.fillStyle = '#1e1a2a'; g.textAlign = 'center'; ['10PM', '12AM', '2AM', '4AM', '6AM'].forEach((s_, i) => g.fillText(s_, X0 + i * (X1 - X0) / 4, Ybot + 52)); g.textAlign = 'left'; g.fillText('gising', X0 - 10, Ytop - 20); g.fillText('malalim', X0 - 10, Ybot + 100);
  line([[X0, Ytop], [X0, Ybot], [X1, Ybot]], 4, '#1e1a2a');
  const depth = u => { const c = u * 5.3, ph = c % 1, amp = .95 - .17 * Math.floor(c); return Math.max(0, amp) * Math.pow(Math.sin(ph * Math.PI), 1.6); };
  g.strokeStyle = '#1e3a8a'; g.lineWidth = 6; g.lineJoin = 'round'; g.beginPath(); const N = 300; for (let j = 0; j <= N * k; j++) { const u = j / N, x = lerp(X0, X1, u) + Math.sin(j * 1.9) * 1.2, y = Ytop + 30 + depth(u) * (Ybot - Ytop - 60); j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
  if (o.mark > 0) { const mx = lerp(X0, X1, 5 / 8); g.strokeStyle = `rgba(200,30,30,${o.mark})`; g.lineWidth = 5; g.setLineDash([16, 10]); g.beginPath(); g.moveTo(mx, Ytop - 30); g.lineTo(mx, Ybot); g.stroke(); g.setLineDash([]);
    g.fillStyle = `rgba(200,30,30,${o.mark})`; g.font = '600 54px Caveat'; g.textAlign = 'center'; g.fillText('3:00', mx, Ytop - 44); circ(mx, Ytop + 30 + depth(5 / 8) * (Ybot - Ytop - 60), 14, `rgba(200,30,30,${o.mark})`); }
  g.restore(); }

// a tumbler with a finger of rum and melting ice, on the nightstand
function amGlass(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); cshadow(10, 10, 130, 22, .55);
  const W0 = 110, W1 = 92, H = 230; g.beginPath(); g.moveTo(-W0, -H); g.lineTo(-W1, 0); g.quadraticCurveTo(0, 18, W1, 0); g.lineTo(W0, -H); g.closePath(); g.fillStyle = 'rgba(200,220,230,.12)'; g.fill();
  g.save(); g.clip(); const lv = -90; g.fillStyle = lg(0, lv, 0, 0, ['rgba(200,120,40,.75)', 'rgba(120,60,20,.85)']); g.fillRect(-W0, lv, W0 * 2, 40 - lv);
  for (let i = 0; i < 3; i++) { const ix = -50 + i * 48 + Math.sin(t + i) * 3, iy = lv - 16 + (i % 2) * 18, sz = 46 - (o.melt || 0) * 18; rr(ix - sz / 2, iy - sz / 2, sz, sz, 10); g.fillStyle = 'rgba(230,240,245,.55)'; g.fill(); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 3; g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(-W0 + 14, -H + 10, 12, H - 20); g.restore();
  g.strokeStyle = 'rgba(230,240,250,.8)'; g.lineWidth = 4; g.beginPath(); g.moveTo(-W0, -H); g.lineTo(-W1, 0); g.quadraticCurveTo(0, 18, W1, 0); g.lineTo(W0, -H); g.stroke(); g.beginPath(); g.ellipse(0, -H, W0, 16, 0, 0, TAU); g.stroke();
  for (let i = 0; i < 12; i++) circ(-W0 + 20 + hash(i) * 180, -H * .6 + hash(i * 3) * H * .5, 3, 'rgba(220,240,255,.5)');
  g.restore(); L(x, y - 100 * s, 300, '255,170,90', .6, .2); }

// the shadow at the foot of the bed: a tall standing silhouette with smoky edges; k 0..1 fades it in
function amShadow(x, y, s, t, k) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha = k;
  const B = SP([[-60, -760], [0, -800], [60, -760], [70, -660], [130, -600], [160, -400], [150, -120], [120, 0], [-120, 0], [-150, -120], [-160, -400], [-130, -600], [-70, -660]], 3);
  g.save(); g.filter = 'blur(10px)'; g.fillStyle = 'rgba(0,0,0,.95)'; g.fill(B); g.restore(); g.fillStyle = 'rgba(4,2,6,.97)'; g.fill(B);
  for (let i = 0; i < 40; i++) { const a = hash(i) * TAU, r = 120 + 60 * hash(i * 2); g.fillStyle = `rgba(0,0,0,${.15 * k})`; g.beginPath(); g.arc(Math.cos(a) * r * .9, -400 + Math.sin(a) * r * 2.4 + Math.sin(t + i) * 10, 40, 0, TAU); g.fill(); }
  g.restore(); }
// ================= 3AM, part 2: more shots. The apartment block lighting up at 3, the doorway with the shadow, worries floating over the sleeper, sound rings, the breathing blanket. =================
// a cut inside a shot: a quick dark flash so sub-shots read as cuts
function amCut(t, t0) { const d = t - t0; if (d < 0 || d > .18) return; reset(); g.fillStyle = `rgba(0,0,0,${.7 * (1 - d / .18)})`; g.fillRect(0, 0, W, H); }
// an apartment block at night: windows go on one by one as it turns three
function amBuilding(t, k) { g.fillStyle = lg(0, -400, 0, 2400, ['#0a0e1a', '#141a2a', '#06080e']); g.fillRect(-400, -400, 1900, 2800);
  for (let i = 0; i < 60; i++) circ(hash(i) * 1080, hash(i * 3) * 500, 1.5 + hash(i * 5) * 1.5, `rgba(230,235,255,${.3 + .5 * hash(i * 7)})`);   // stars
  circ(860, 260, 70, 'rgba(230,236,255,.9)'); L(860, 260, 500, '170,190,255', .8, .3); L(540, 1100, 1300, '130,150,210', .75, .1);   // moon
  rr(140, 420, 800, 1700, 6); g.fillStyle = lg(140, 0, 940, 0, ['#2a2e3a', '#1c1f28', '#12141a']); g.fill(); g.strokeStyle = '#05060a'; g.lineWidth = 6; g.stroke(); g.save(); rr(140, 420, 800, 1700, 6); g.clip(); grain(140, 420, 800, 1700, 1500, 'rgba(0,0,0,A)', 1, 7); g.restore();
  for (let r = 0; r < 12; r++) for (let c = 0; c < 6; c++) { const x = 190 + c * 126, y = 480 + r * 134, on = hash(r * 7.1 + c * 3.3) < k; rr(x, y, 86, 92, 4); g.fillStyle = on ? lg(0, y, 0, y + 92, ['#ffcf7a', '#e8913a']) : '#0a0c12'; g.fill(); g.strokeStyle = '#05060a'; g.lineWidth = 4; g.stroke();
    if (on) { L(x + 43, y + 46, 160, '255,190,100', .7, .25); g.fillStyle = 'rgba(0,0,0,.55)'; if (hash(r + c * 9) > .6) { g.beginPath(); g.ellipse(x + 30 + 30 * hash(r * c), y + 70, 12, 22, 0, 0, TAU); g.fill(); } }
    line([[x, y + 46], [x + 86, y + 46]], 3, '#05060a'); line([[x + 43, y], [x + 43, y + 92]], 3, '#05060a'); } }
// the bedroom door ajar: frame, the door slab swung in, darkness beyond, the shadow standing in it
function amDoor(t, k) { g.fillStyle = lg(0, -400, 0, 2400, ['#1e1c26', '#14121a']); g.fillRect(-400, -400, 1900, 2800); grain(-400, -400, 1900, 2800, 1600, 'rgba(0,0,0,A)', 1, 9);
  rr(300, 300, 480, 1400, 6); g.fillStyle = '#020204'; g.fill(); amShadow(540, 1700, 1.25, t, k);
  woodPiece(260, 260, 40, 1460, 1, 3); woodPiece(780, 260, 40, 1460, 1, 5); woodPiece(260, 240, 560, 40, 0, 7); g.strokeStyle = '#0a0806'; g.lineWidth = 5; g.strokeRect(260, 240, 560, 1480);
  g.save(); g.beginPath(); g.moveTo(780, 300); g.lineTo(980, 200); g.lineTo(980, 1860); g.lineTo(780, 1700); g.closePath(); g.fillStyle = lg(780, 0, 980, 0, ['#3a2a1c', '#5a4028']); g.fill(); g.clip(); grain(780, 200, 200, 1660, 300, 'rgba(0,0,0,A)', 1, 11); g.restore(); g.strokeStyle = '#0a0806'; g.lineWidth = 5; g.beginPath(); g.moveTo(780, 300); g.lineTo(980, 200); g.lineTo(980, 1860); g.lineTo(780, 1700); g.closePath(); g.stroke();
  circ(810, 1000, 14, '#c8a850'); L(900, 700, 900, '150,170,230', .8, .12); L(300, 1900, 700, '255,190,120', .5, .1); woodPiece(-400, 1720, 1900, 700, 0, 13); g.fillStyle = 'rgba(160,180,255,.08)'; g.beginPath(); g.moveTo(300, 1720); g.lineTo(780, 1720); g.lineTo(1000, 2200); g.lineTo(80, 2200); g.closePath(); g.fill(); }
// worries floating above the sleeper, handwritten
function amWorries(t, t0) { const W_ = ['bayarin', 'trabaho bukas', 'bakit hindi siya nag-reply', 'deadline', 'utang', 'paano kung...'];
  W_.forEach((w, i) => { const a = sm(t, t0 + i * .35, t0 + i * .35 + .4); if (a <= 0) return; const x = 200 + hash(i * 3.1) * 680, y = 520 + hash(i * 5.7) * 360 - (t - t0) * 12; g.save(); g.globalAlpha = a * .9; g.translate(x, y); g.rotate((hash(i) - .5) * .2); g.font = '600 64px Caveat'; g.textAlign = 'center'; g.fillStyle = '#f2e6c8'; g.shadowColor = 'rgba(255,200,120,.6)'; g.shadowBlur = 16; g.fillText(w, 0, 0); g.restore(); }); }
// rings of sound spreading from a point
function amRings(x, y, t, t0, col = '220,230,255') { for (let i = 0; i < 4; i++) { const p = ((t - t0) * .9 + i * .25) % 1; if (t < t0) return; g.strokeStyle = `rgba(${col},${.6 * (1 - p)})`; g.lineWidth = 5; g.beginPath(); g.arc(x, y, 30 + p * 360, 0, TAU); g.stroke(); } }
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
// ================= THE NARRATOR v3 (high detail). A heavy-set man in a long charcoal overcoat over a slate pinstripe suit, hands deep in the overcoat pockets, red tie, fedora tilted a touch.
// Only the lower face shows; the brim throws the eyes into shadow, with two faint glints.
// Drawn like the daga props, but with full form: every piece gets (1) a shared lamp gradient across the whole figure, (2) its cloth texture, (3) cast shadows from the pieces above it,
// (4) a soft dark band inside its right and lower edges and a warm band inside its left and upper edges, (5) folds as soft shadow + crisp crease + light ridge, (6) a 5 px ink outline.
// Corners are sharp where tailoring is sharp (points flagged [x, y, 1]) and round elsewhere. The head is a separate layer so it can nod and turn slightly.
// narratorVec3(x, y, s, t, {talk, nod}) puts his feet at (x, y); s = 1 is about 2350 px tall. =================
const N3 = { ink: '#0c0907' };
function n3Path(pts) { const P = new Path2D(), n = pts.length, mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const s0 = pts[0][2] ? pts[0] : (pts[n - 1][2] ? pts[n - 1] : mid(pts[n - 1], pts[0])); P.moveTo(s0[0], s0[1]);
  for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n]; if (p[2]) P.lineTo(p[0], p[1]); else { const m = q[2] ? q : mid(p, q); P.quadraticCurveTo(p[0], p[1], m[0], m[1]); } }
  P.closePath(); return P; }
const n3M = pts => pts.map(p => [1000 - p[0], p[1], p[2]]).reverse();
const n3Cast = (P, dx, dy, a = .5, blur = 10) => { g.save(); g.translate(dx, dy); g.filter = `blur(${blur}px)`; g.fillStyle = `rgba(0,0,0,${a})`; g.fill(P); g.restore(); };
const n3Soft = (fn, blur) => { g.save(); g.filter = `blur(${blur}px)`; fn(); g.restore(); };
function n3Fold(pts, w = 10, a = .5) { n3Soft(() => nvLine(pts, w * 2.2, `rgba(0,0,0,${a})`), 6); nvLine(pts, 2.2, 'rgba(0,0,0,.7)'); g.save(); g.translate(-w * .9, -2); n3Soft(() => nvLine(pts, w * .8, 'rgba(255,240,220,.11)'), 3); g.restore(); }
function n3Speck(x0, y0, x1, y1, n, seed, dark = 1) { for (let i = 0; i < n; i++) { g.fillStyle = dark ? `rgba(0,0,0,${.08 + .12 * hash(i * 3.1 + seed)})` : `rgba(255,244,230,${.03 + .06 * hash(i * 3.1 + seed)})`; g.fillRect(x0 + hash(i * 1.7 + seed) * (x1 - x0), y0 + hash(i * 2.9 + seed) * (y1 - y0), 1.4, 1.4); } }
function n3Piece(pts, cols, o = {}) { const P = n3Path(pts), [x0, y0, x1, y1] = nvBox(pts), gx = o.gx || [x0, x1];
  g.save(); g.fillStyle = lg(gx[0], 0, gx[1], 0, cols); g.fill(P); g.clip(P);
  if (o.tex === 'wool') { hatch(x0 - 20, y0 - 20, x1 + 20, y1 + 20, 5, .9, 'rgba(0,0,0,.10)', 1.2); hatch(x0 - 20, y0 - 20, x1 + 20, y1 + 20, 5, -.9, 'rgba(255,255,255,.03)', 1);
    const [ax, ay] = o.pinAt || [500, 1200]; g.save(); g.translate(ax, ay); g.rotate(o.pin || 0); g.strokeStyle = 'rgba(214,220,242,.2)'; g.lineWidth = 1.6; g.beginPath(); for (let k = -40; k <= 40; k++) { g.moveTo(k * 30, -1600); g.lineTo(k * 30, 1600); } g.stroke(); g.restore(); }
  if (o.tex === 'coat') { hatch(x0 - 20, y0 - 20, x1 + 20, y1 + 20, 7, 1.1, 'rgba(0,0,0,.13)', 1.4); hatch(x0 - 20, y0 - 20, x1 + 20, y1 + 20, 7, -1.1, 'rgba(255,240,225,.04)', 1.2); n3Speck(x0, y0, x1, y1, Math.round((x1 - x0) * (y1 - y0) / 220), x0 + y0); }
  if (o.tex === 'felt') { n3Speck(x0, y0, x1, y1, Math.round((x1 - x0) * (y1 - y0) / 60), x0 + y0); n3Speck(x0, y0, x1, y1, Math.round((x1 - x0) * (y1 - y0) / 240), x0 * 2 + y0, 0); }
  if (o.inner) o.inner(P);
  if (!o.flat) { const sh = o.sh === undefined ? 16 : o.sh; g.save(); g.translate(-sh, -sh * .5); g.filter = `blur(${o.blur || 14}px)`; g.strokeStyle = `rgba(0,0,0,${o.sa === undefined ? .5 : o.sa})`; g.lineWidth = o.sw || 44; g.stroke(P); g.restore();
    g.save(); g.translate(10, 5); g.filter = 'blur(7px)'; g.strokeStyle = `rgba(255,234,204,${o.la === undefined ? .15 : o.la})`; g.lineWidth = 16; g.stroke(P); g.restore(); }
  g.restore(); g.strokeStyle = N3.ink; g.lineWidth = o.lw || 5; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(P); return P; }

// ---------------- the body ----------------
const NAR3B = paint(mk(1000, 2400), () => { const COAT = ['#6a625a', '#453f39', '#25211e', '#141211'], SUIT = ['#69708f', '#444a66', '#2a2e42', '#1a1c28'], GX = [120, 880];
  const wool = (pts, o = {}) => n3Piece(pts, SUIT, { gx: GX, tex: 'wool', ...o }), coat = (pts, o = {}) => n3Piece(pts, COAT, { gx: GX, tex: 'coat', ...o });
  const coatL = [[446, 536, 1], [336, 562], [236, 604], [196, 700], [180, 1000], [166, 1400], [154, 1766, 1], [350, 1780, 1], [358, 1400], [378, 1040], [410, 760], [438, 610]], coatR = n3M(coatL);
  const jackL = [[452, 548, 1], [330, 590], [304, 760], [312, 1000], [322, 1250], [334, 1340, 1], [440, 1350], [480, 1300], [497, 1140], [503, 1012, 1], [480, 800], [460, 650]], jackR = n3M(jackL);
  const PcoatL = n3Path(coatL), PjackL = n3Path(jackL), PjackR = n3Path(jackR);
  const lapL = [[454, 548, 1], [420, 566], [394, 612], [342, 602, 1], [352, 680], [400, 800], [458, 930], [501, 1008, 1], [479, 800], [461, 650]], PlapL = n3Path(lapL), PlapR = n3Path(n3M(lapL));
  const clapL = [[446, 536, 1], [404, 548], [306, 612], [262, 700, 1], [300, 744], [356, 900], [378, 1040, 1], [404, 780], [436, 612]], PclapL = n3Path(clapL);
  // the coat's collar standing behind the neck
  n3Piece([[404, 516, 1], [596, 516, 1], [632, 584, 1], [368, 584, 1]], ['#2e2925', '#1a1715', '#0e0c0b'], { tex: 'coat', sa: .6 });
  // ---- shoes: black oxfords, cap toes, the right foot turned out ----
  for (const [pts, cx, tw] of [[[[334, 2258, 1], [484, 2258, 1], [496, 2300], [498, 2332], [476, 2348], [340, 2350], [312, 2334], [318, 2296]], 408, 0], [[[526, 2258, 1], [680, 2258, 1], [708, 2292], [744, 2322], [740, 2346], [556, 2350], [528, 2334], [522, 2296]], 620, 14]])
    n3Piece(pts, ['#5a4636', '#2a1c14', '#0c0806'], { sh: 10, sw: 26, sa: .6, la: .1, inner: () => { g.fillStyle = 'rgba(255,238,214,.5)'; g.beginPath(); g.ellipse(cx - 16 + tw, 2306, 34, 8, -.06, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.ellipse(cx - 26 + tw, 2302, 10, 3, -.06, 0, TAU); g.fill();
      nvLine([[cx - 52 + tw, 2292], [cx + tw, 2284], [cx + 56 + tw, 2294]], 2.6, 'rgba(0,0,0,.7)'); for (let i = 0; i < 3; i++) nvLine([[cx - 16, 2266 + i * 7], [cx + 16, 2266 + i * 7]], 2, 'rgba(210,200,190,.45)'); g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(cx - 90, 2338, 200, 12); } });
  // ---- trousers: a pressed crease, soft folds at the knee, the break over the shoe, the jacket's shadow at the top ----
  const leg = (pts, cx, kx, out) => wool(pts, { inner: () => { g.fillStyle = lg(0, 1300, 0, 1560, ['rgba(0,0,0,.6)', 'rgba(0,0,0,0)']); g.fillRect(300, 1300, 400, 260);
    n3Soft(() => nvLine([[cx + 26 * out, 1420], [cx + 30 * out, 1800], [cx + 22 * out, 2250]], 44, 'rgba(0,0,0,.2)'), 14);            // the far side of the leg turning away
    nvLine([[cx, 1380], [cx + 2, 1800], [cx + 4 * out, 2256]], 2.4, 'rgba(232,236,255,.32)'); nvLine([[cx + 4, 1380], [cx + 6, 1800], [cx + 4 * out + 4, 2256]], 2, 'rgba(0,0,0,.4)');   // the crease: a lit ridge and its shadow
    n3Fold([[kx - 46, 1790], [kx, 1812], [kx + 40, 1796]], 7, .35); n3Fold([[kx - 30, 1846], [kx + 10, 1858]], 5, .25);                // knee
    n3Fold([[cx - 58, 2206], [cx, 2232], [cx + 58, 2208]], 9, .45); n3Fold([[cx - 50, 2158], [cx - 6, 2178], [cx + 30, 2166]], 6, .3); } });   // the break
  leg([[498, 1300, 1], [318, 1300, 1], [306, 1500], [318, 1800], [330, 2000], [330, 2272, 1], [486, 2272, 1], [484, 2000], [492, 1700], [498, 1420, 1]], 408, 406, -1);
  leg([[502, 1300, 1], [684, 1300, 1], [698, 1500], [692, 1800], [684, 2000], [684, 2272, 1], [524, 2272, 1], [518, 2000], [508, 1700], [502, 1420, 1]], 604, 606, 1);
  // ---- neck: thick, the jaw's shadow across it, the sternomastoids, the Adam's apple ----
  n3Piece([[424, 430, 1], [576, 430, 1], [590, 560], [500, 584], [410, 560]], ['#e6c2a0', '#c99a78', '#93664c'], { sa: .45, inner: () => { g.fillStyle = lg(0, 440, 0, 540, ['rgba(40,18,10,.85)', 'rgba(40,18,10,.55)', 'rgba(40,18,10,0)']); g.fillRect(420, 430, 160, 120);
    nvLine([[462, 470], [476, 520], [492, 552]], 2.4, 'rgba(90,46,30,.5)'); nvLine([[538, 470], [524, 520], [508, 552]], 2.4, 'rgba(90,46,30,.5)'); g.fillStyle = 'rgba(255,232,206,.25)'; g.beginPath(); g.ellipse(497, 520, 9, 14, 0, 0, TAU); g.fill(); } });
  // ---- shirt, tie ----
  n3Piece([[440, 540, 1], [560, 540, 1], [506, 1016, 1], [494, 1016, 1]], ['#fbf6ea', '#e6dcc6', '#b6ac94'], { sa: .25, sw: 24, inner: () => { n3Cast(PlapL, 12, 8, .45, 8); nvLine([[500, 600], [500, 1000]], 1.6, 'rgba(120,108,88,.45)'); for (let i = 0; i < 4; i++) circ(500, 660 + i * 84, 4, 'rgba(150,138,116,.8)'); } });
  n3Piece([[486, 604, 1], [514, 604, 1], [534, 900], [500, 968, 1], [468, 900]], ['#b02a32', '#7c161e', '#4a0a10'], { sa: .4, sw: 20, sh: 8, inner: () => { hatch(440, 590, 560, 980, 20, -.72, 'rgba(0,0,0,.3)', 7); hatch(440, 590, 560, 980, 20, -.72, 'rgba(255,170,160,.14)', 1.6); g.fillStyle = lg(0, 600, 0, 660, ['rgba(0,0,0,.45)', 'rgba(0,0,0,0)']); g.fillRect(460, 600, 80, 60); } });
  rr(466, 772, 70, 9, 4); g.fillStyle = lg(466, 0, 536, 0, ['#f6e2a0', '#c8a04a', '#7a5a1c']); g.fill(); g.strokeStyle = N3.ink; g.lineWidth = 2; g.stroke();   // tie bar
  // ---- the suit jacket: two fronts fastened at one button, cut away below it; then the peak lapels ----
  const jk = (pts, pin) => wool(pts, { pin, pinAt: [500, 1000], inner: () => { n3Cast(PcoatL, 22, 10, .5, 14); n3Fold([[500, 1012], [440, 968], [372, 944]], 7, .35); n3Fold([[500, 1016], [450, 1090], [420, 1170]], 6, .28); } });
  jk(jackL, .015); n3Piece(jackR, SUIT, { gx: GX, tex: 'wool', pin: -.015, pinAt: [500, 1000], inner: () => { n3Cast(PjackL, 8, 4, .35, 6); n3Fold([[500, 1012], [560, 968], [628, 944]], 7, .35); n3Fold([[500, 1016], [550, 1090], [580, 1170]], 6, .28); } });
  for (const sd of [-1, 1]) { const X = v => 500 + sd * (v - 500); nvLine([[X(336), 1196], [X(440), 1188]], 4.5, N3.ink); nvLine([[X(338), 1206], [X(440), 1198]], 1.6, 'rgba(220,226,246,.25)'); }   // flap pockets
  n3Piece(lapL, ['#868db2', '#5a6082', '#383c54'], { gx: [300, 700], tex: 'wool', pin: .34, pinAt: [400, 800], lw: 4, sh: 8, sw: 22, sa: .4, inner: () => nvLine([[394, 612], [432, 638]], 3.4, N3.ink) });
  n3Piece(n3M(lapL), ['#868db2', '#5a6082', '#383c54'], { gx: [300, 700], tex: 'wool', pin: -.34, pinAt: [600, 800], lw: 4, sh: 8, sw: 22, sa: .5, inner: () => { n3Cast(PlapL, 10, 6, .3, 6); nvLine([[606, 612], [568, 638]], 3.4, N3.ink); } });
  g.fillStyle = '#0c0c10'; g.beginPath(); g.arc(500, 1014, 12, 0, TAU); g.fill(); g.strokeStyle = 'rgba(214,220,242,.5)'; g.lineWidth = 2; g.stroke(); for (const [dx, dy] of [[-4, -4], [4, -4], [-4, 4], [4, 4]]) circ(500 + dx, 1014 + dy, 1.6, 'rgba(200,206,230,.6)');
  // shirt collar leaves and the tie knot with its dimple
  for (const sd of [-1, 1]) n3Piece([[500, 566, 1], [500 + sd * 50, 526, 1], [500 + sd * 68, 560], [500 + sd * 52, 618, 1], [500 + sd * 12, 592]], ['#fffaf0', '#ece2cc', '#c2b8a0'], { gx: [430, 570], sa: .25, sw: 14, sh: 5, lw: 3.5 });
  n3Piece([[480, 562, 1], [520, 562, 1], [515, 606, 1], [485, 606, 1]], ['#b8303a', '#84181f', '#520c12'], { sa: .35, sw: 12, sh: 5, lw: 3.5, inner: () => nvLine([[500, 580], [500, 606]], 3, 'rgba(40,0,4,.6)') });
  n3Piece([[598, 662, 1], [690, 650, 1], [693, 668, 1], [601, 680, 1]], ['#fbf6ea', '#d8ceb6', '#b0a68c'], { flat: 1, lw: 2.5 }); nvLine([[601, 676], [693, 664]], 4, N3.ink);   // pocket square
  // ---- the overcoat: two long fronts hanging open, deep folds from the shoulders, a slanted welt pocket each side ----
  const cpanel = (pts, sd) => coat(pts, { sw: 60, sh: 20, inner: () => { const X = v => 500 + sd * (v - 500);
    n3Fold([[X(250), 700], [X(236), 1100], [X(214), 1600]], 16, .4); n3Fold([[X(318), 760], [X(310), 1200], [X(290), 1700]], 12, .3); n3Fold([[X(380), 1060], [X(366), 1400], [X(356), 1760]], 8, .3);
    g.fillStyle = lg(0, 1560, 0, 1780, ['rgba(0,0,0,0)', 'rgba(0,0,0,.4)']); g.fillRect(140, 1560, 720, 230); nvLine([[X(158), 1742], [X(348), 1754]], 2, 'rgba(255,240,220,.14)'); } });
  cpanel(coatL, 1); cpanel(coatR, -1);
  for (const sd of [-1, 1]) { const X = v => 500 + sd * (v - 500); for (const by of [1090, 1290, 1490]) { if (sd > 0) { nvLine([[X(396), by], [X(372), by + 2]], 3, 'rgba(0,0,0,.75)'); } else { g.fillStyle = '#17130f'; g.beginPath(); g.arc(X(388), by, 17, 0, TAU); g.fill(); g.strokeStyle = 'rgba(190,176,160,.45)'; g.lineWidth = 2.4; g.stroke(); for (const [dx, dy] of [[-5, -5], [5, -5], [-5, 5], [5, 5]]) circ(X(388) + dx, by + dy, 2, 'rgba(180,166,150,.6)'); } } }
  // the coat's wide lapels
  n3Piece(clapL, ['#7a7168', '#514a43', '#2c2824'], { gx: [200, 800], tex: 'coat', lw: 4.5, sh: 10, sw: 30, sa: .45, inner: () => nvLine([[306, 612], [352, 650]], 4, N3.ink) });
  n3Piece(n3M(clapL), ['#7a7168', '#514a43', '#2c2824'], { gx: [200, 800], tex: 'coat', lw: 4.5, sh: 10, sw: 30, sa: .55, inner: () => nvLine([[694, 612], [648, 650]], 4, N3.ink) });
  // ---- sleeves: arms in the coat, elbows a little out, the hands pushed into the pockets ----
  for (const sd of [-1, 1]) { const X = v => 500 + sd * (v - 500), S = [[240, 600, 1], [200, 628], [170, 800], [160, 960], [170, 1100], [204, 1232], [234, 1296, 1], [318, 1254, 1], [292, 1130], [270, 1000], [272, 860], [286, 720], [298, 652, 1]].map(p => [X(p[0]), p[1], p[2]]);
    // the pocket mouth and the fist pushing the cloth out below it
    n3Soft(() => { g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(X(292), 1352, 62, 50, 0, 0, TAU); g.fill(); }, 14); n3Soft(() => { g.fillStyle = 'rgba(255,236,210,.08)'; g.beginPath(); g.ellipse(X(280), 1334, 40, 30, 0, 0, TAU); g.fill(); }, 10);
    coat(S, { lw: 4, sw: 50, sh: 18, sa: sd > 0 ? .5 : .62, inner: () => { n3Fold([[X(150), 940], [X(196), 968], [X(248), 952]], 9, .45); n3Fold([[X(160), 1004], [X(204), 1024], [X(250), 1012]], 7, .35); n3Fold([[X(176), 880], [X(216), 900]], 6, .3);
      n3Fold([[X(222), 1160], [X(262), 1150], [X(292), 1166]], 6, .3);  nvLine([[X(238), 1270], [X(312), 1236]], 2.4, 'rgba(0,0,0,.55)'); circ(X(248), 1244, 7, '#17130f'); } });
    nvLine([[X(214), 1300], [X(330), 1246]], 6, N3.ink); nvLine([[X(218), 1312], [X(332), 1258]], 2, 'rgba(255,240,220,.16)'); }
  // light over the whole figure: the lamp from the upper left, a cool rim from the right, the legs falling into the dark
  g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = rg(260, 500, 40, 1300, ['rgba(255,214,160,.22)', 'rgba(255,200,140,.06)', 'rgba(0,0,0,0)']); g.fillRect(0, 0, 1000, 2400);
  g.fillStyle = lg(700, 0, 900, 0, ['rgba(130,170,255,0)', 'rgba(130,170,255,.13)']); g.fillRect(0, 0, 1000, 2400); g.fillStyle = lg(0, 1500, 0, 2400, ['rgba(0,0,0,0)', 'rgba(0,0,0,.45)']); g.fillRect(0, 0, 1000, 2400); g.restore(); });

// ---------------- the head and the hat (a separate layer, same coordinates) ----------------
const NAR3H = paint(mk(1000, 640), () => { const SK = ['#f0d2b0', '#d4a682', '#9c6e52'];
  // ears
  for (const sd of [-1, 1]) n3Piece([[500 + sd * 112, 318], [500 + sd * 134, 310], [500 + sd * 140, 346], [500 + sd * 132, 392], [500 + sd * 112, 400]], SK, { gx: [370, 630], sh: 6, sw: 14, sa: .5, lw: 4, inner: () => { nvLine([[500 + sd * 128, 326], [500 + sd * 132, 356], [500 + sd * 124, 384]], 2.4, 'rgba(100,50,34,.6)'); g.fillStyle = 'rgba(70,30,20,.45)'; g.beginPath(); g.ellipse(500 + sd * 122, 360, 5, 14, 0, 0, TAU); g.fill(); } });
  // the face: broad cheekbones, a square jaw, a strong chin
  n3Piece([[388, 250], [384, 340], [392, 402], [414, 444], [454, 478], [500, 490], [546, 478], [586, 444], [608, 402], [616, 340], [612, 250]], SK, { gx: [384, 616], sh: 12, sw: 36, sa: .42, inner: () => {
    // planes: the hollow under each cheekbone, the jaw muscle, the shadow side of the nose, under the lower lip, the chin's ball
    n3Soft(() => { g.fillStyle = 'rgba(120,64,44,.4)'; g.beginPath(); g.ellipse(432, 418, 20, 38, .5, 0, TAU); g.fill(); g.fillStyle = 'rgba(100,52,36,.5)'; g.beginPath(); g.ellipse(572, 418, 22, 40, -.5, 0, TAU); g.fill();
      g.fillStyle = 'rgba(110,58,40,.45)'; g.beginPath(); g.ellipse(520, 372, 9, 26, -.1, 0, TAU); g.fill(); g.beginPath(); g.ellipse(500, 456, 26, 6, 0, 0, TAU); g.fill();
      g.fillStyle = 'rgba(255,238,216,.4)'; g.beginPath(); g.ellipse(494, 474, 20, 9, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(430, 388, 16, 12, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(492, 366, 6, 22, 0, 0, TAU); g.fill(); }, 7);
    // stubble: a blue-grey shade over the jaw and the upper lip, then the dots
    n3Soft(() => { g.fillStyle = 'rgba(60,66,84,.2)'; g.beginPath(); g.moveTo(396, 404); g.quadraticCurveTo(420, 470, 500, 488); g.quadraticCurveTo(580, 470, 604, 404); g.quadraticCurveTo(560, 448, 500, 452); g.quadraticCurveTo(440, 448, 396, 404); g.fill(); g.beginPath(); g.ellipse(500, 416, 42, 8, 0, 0, TAU); g.fill(); }, 6);
    for (let i = 0; i < 1700; i++) { const x = 394 + hash(i * 1.3) * 212, y = 402 + hash(i * 2.7) * 88, ax = Math.abs(x - 500), lim = 488 - 60 * (ax / 110) ** 2; if (y > lim) continue; const ok = y > 452 || (y > 408 && y < 424 && ax < 46) || (ax > 60 + (452 - y) * .5 && y > 404); if (!ok) continue; g.fillStyle = `rgba(40,30,30,${.2 + .3 * hash(i * 5.1)})`; g.fillRect(x, y, 1.5, 1.5); }
    // the brim's shadow: black over the eyes, its edge curved like the brim, fading out over the nose
    n3Soft(() => { g.fillStyle = 'rgba(14,7,6,.96)'; g.beginPath(); g.moveTo(370, 230); g.lineTo(630, 230); g.lineTo(630, 346); g.quadraticCurveTo(500, 392, 370, 346); g.closePath(); g.fill(); }, 9);
    g.fillStyle = 'rgba(255,214,170,.5)'; g.beginPath(); g.ellipse(452, 334, 4, 2.4, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(546, 334, 4, 2.4, 0, 0, TAU); g.fill();   // two glints in the dark
    nvLine([[436, 342], [454, 346], [470, 342]], 1.6, 'rgba(120,70,50,.3)'); nvLine([[530, 342], [546, 346], [564, 342]], 1.6, 'rgba(120,70,50,.3)'); } });
  // nose: the ball, the wings, the nostrils; the philtrum; the folds from the nose to the mouth
  nvLine([[478, 386], [470, 398], [480, 408]], 3, 'rgba(90,44,28,.85)'); nvLine([[522, 386], [530, 398], [520, 408]], 3, 'rgba(90,44,28,.85)'); nvLine([[484, 408], [500, 414], [516, 408]], 2.4, 'rgba(90,44,28,.6)');
  g.fillStyle = '#3a1a10'; for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(500 + sd * 11, 404, 7, 3.6, sd * .3, 0, TAU); g.fill(); }
  g.fillStyle = 'rgba(255,240,222,.55)'; g.beginPath(); g.ellipse(492, 392, 8, 6, 0, 0, TAU); g.fill();
  nvLine([[494, 416], [493, 424]], 1.8, 'rgba(100,50,34,.5)'); nvLine([[506, 416], [507, 424]], 1.8, 'rgba(100,50,34,.5)');
  nvLine([[468, 404], [452, 430], [450, 452]], 2.4, 'rgba(100,50,34,.5)'); nvLine([[532, 404], [548, 430], [550, 452]], 2.6, 'rgba(100,50,34,.6)');
  // mouth: a firm line with a slight smirk on his left, the upper lip thin and dark, the lower lip fuller with a catch of light
  g.fillStyle = '#8e5444'; g.beginPath(); g.moveTo(462, 433); g.quadraticCurveTo(484, 423, 500, 427); g.quadraticCurveTo(516, 423, 540, 430); g.quadraticCurveTo(500, 437, 462, 433); g.fill();
  g.fillStyle = '#b07060'; g.beginPath(); g.moveTo(466, 435); g.quadraticCurveTo(500, 454, 537, 432); g.quadraticCurveTo(500, 440, 466, 435); g.fill();
  nvLine([[460, 434], [500, 437], [542, 429]], 3, '#2a100a'); nvLine([[542, 429], [548, 425]], 2.4, '#2a100a'); g.fillStyle = 'rgba(255,236,220,.4)'; g.beginPath(); g.ellipse(492, 443, 14, 3, 0, 0, TAU); g.fill();
  nvLine([[482, 458], [500, 461], [518, 458]], 2, 'rgba(100,50,34,.5)'); nvLine([[500, 472], [499, 484]], 2, 'rgba(100,50,34,.45)');
  nvLine([[404, 400], [414, 442]], 2.2, 'rgba(100,50,34,.35)'); nvLine([[596, 400], [586, 442]], 2.4, 'rgba(100,50,34,.45)');
  // ---- the fedora, tilted a touch: the brim, the crown with its centre crease and front pinches, a grosgrain band with a flat bow ----
  g.save(); g.translate(500, 270); g.rotate(-.045); g.translate(-500, -270); const FELT = ['#6e665e', '#48413b', '#26221f', '#151312'];
  const BR = new Path2D(); BR.ellipse(500, 264, 268, 52, 0, 0, TAU);
  g.save(); g.fillStyle = lg(232, 0, 768, 0, FELT); g.fill(BR); g.clip(BR); n3Speck(232, 212, 768, 316, 2600, 5); n3Speck(232, 212, 768, 316, 600, 9, 0);
  n3Soft(() => { g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 30; g.beginPath(); g.ellipse(500, 262, 262, 46, 0, Math.PI, TAU); g.stroke(); g.strokeStyle = 'rgba(255,236,210,.2)'; g.lineWidth = 14; g.beginPath(); g.ellipse(500, 270, 250, 40, 0, .5, 2.6); g.stroke(); }, 8);
  g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = 2.4; g.beginPath(); g.ellipse(500, 264, 256, 44, 0, 0, TAU); g.stroke(); g.restore(); g.strokeStyle = N3.ink; g.lineWidth = 5; g.stroke(BR);
  n3Piece([[304, 262, 1], [308, 176], [330, 106], [380, 70], [440, 62], [500, 86], [560, 62], [620, 70], [670, 106], [692, 176], [696, 262, 1], [600, 288], [500, 296], [400, 288]], FELT, { gx: [300, 700], tex: 'felt', sh: 18, sw: 50, sa: .5, inner: () => {
    n3Soft(() => { g.fillStyle = 'rgba(0,0,0,.5)'; g.beginPath(); g.ellipse(502, 130, 16, 64, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(0,0,0,.38)'; g.beginPath(); g.ellipse(404, 140, 22, 50, .25, 0, TAU); g.fill(); g.beginPath(); g.ellipse(598, 140, 22, 50, -.25, 0, TAU); g.fill();
      g.fillStyle = 'rgba(255,238,214,.16)'; g.beginPath(); g.ellipse(452, 110, 18, 44, .1, 0, TAU); g.fill(); g.beginPath(); g.ellipse(352, 150, 14, 50, .12, 0, TAU); g.fill(); }, 9);
    nvLine([[500, 88], [505, 130], [500, 176]], 2.6, 'rgba(0,0,0,.65)');
    // the band
    g.beginPath(); g.moveTo(300, 204); g.quadraticCurveTo(500, 240, 700, 204); g.lineTo(700, 270); g.quadraticCurveTo(500, 304, 300, 270); g.closePath(); g.fillStyle = lg(300, 0, 700, 0, ['#2a2622', '#141210', '#080706']); g.fill();
    for (let i = 0; i < 9; i++) { g.strokeStyle = 'rgba(255,240,220,.05)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(300, 210 + i * 6); g.quadraticCurveTo(500, 246 + i * 6, 700, 210 + i * 6); g.stroke(); }
    g.strokeStyle = 'rgba(210,200,190,.3)'; g.lineWidth = 2; g.beginPath(); g.moveTo(300, 206); g.quadraticCurveTo(500, 242, 700, 206); g.stroke(); } });
  n3Piece([[322, 214, 1], [366, 222, 1], [362, 280, 1], [320, 270, 1]], ['#26221e', '#12100e', '#080706'], { flat: 1, lw: 3 }); nvLine([[344, 218], [342, 276]], 3, 'rgba(0,0,0,.8)'); nvLine([[330, 222], [328, 268]], 1.6, 'rgba(255,240,220,.12)');   // the bow
  g.restore();
  // lamp and rim over the head
  g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = rg(330, 240, 30, 420, ['rgba(255,214,160,.2)', 'rgba(0,0,0,0)']); g.fillRect(0, 0, 1000, 640); g.fillStyle = lg(640, 0, 780, 0, ['rgba(130,170,255,0)', 'rgba(130,170,255,.16)']); g.fillRect(0, 0, 1000, 640); g.restore(); });

function narratorVec3(x, y, s, t, o = {}) { const talk = clamp(o.talk || 0), HS = 1.17, CUT = 1790, LEG = .88, top = (2350 - CUT) * (1 - LEG);   // the head a little larger, the legs a little shorter: a heavier man
  g.save(); g.translate(x, y); g.scale(s, s); g.translate(-500, -2350); g.drawImage(NAR3B, 0, CUT, 1000, 2400 - CUT, 0, top + CUT, 1000, (2400 - CUT) * LEG); g.drawImage(NAR3B, 0, 0, 1000, CUT, 0, top, 1000, CUT);
  g.translate(500, top + 520); g.rotate(Math.sin(t * .7) * .008 + (o.nod || 0) * .03); g.scale(HS, HS); g.translate(-500, -520 + talk * 1.5); g.drawImage(NAR3H, 0, 0);
  if (talk > .06) { const op = talk * 9; g.fillStyle = '#1c0806'; g.beginPath(); g.ellipse(500, 436 + op * .35, 26, op * .6, 0, 0, TAU); g.fill(); g.strokeStyle = '#2a100a'; g.lineWidth = 2.4; g.beginPath(); g.ellipse(500, 436 + op * .35, 26, op * .6, 0, 0, Math.PI); g.stroke(); }
  g.restore(); }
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
const TOON = (() => {
const INK = "#241726";
const SKIN = "#ffe2c2";
const WHITE = "#ffffff";
const MOUTH = "#5a1e28";
const TONGUE = "#e86e78";
const SH_SKIN = [
    0.96,
    0.86,
    0.84
];
const SH_CLOTH = [
    0.64,
    0.66,
    0.74
];
const SH_FELT = [
    0.62,
    0.62,
    0.7
];
const rad = (d)=>d * Math.PI / 180;
const clamp = (x, a, b)=>Math.max(a, Math.min(b, x));
const mul = (c, m)=>{
    const n = parseInt(c.slice(1), 16);
    const ch = (v, k)=>Math.min(255, Math.round(v * k)).toString(16).padStart(2, "0");
    return `#${ch(n >> 16 & 255, m[0])}${ch(n >> 8 & 255, m[1])}${ch(n & 255, m[2])}`;
};
const shade = (c, k)=>mul(c, [
        k,
        k,
        k
    ]);
const mix = (a, b, t)=>{
    const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16);
    const ch = (s)=>Math.round((A >> s & 255) * (1 - t) + (B >> s & 255) * t).toString(16).padStart(2, "0");
    return `#${ch(16)}${ch(8)}${ch(0)}`;
};
const rnd = (seed, k)=>{
    const x = Math.sin(seed * 127.1 + k * 311.7) * 43758.5453;
    return x - Math.floor(x);
};
const rotPts = (pts, a, cx, cy)=>pts.map(([x, y])=>[
            cx + (x - cx) * Math.cos(a) - (y - cy) * Math.sin(a),
            cy + (x - cx) * Math.sin(a) + (y - cy) * Math.cos(a)
        ]);
const rotAbout = (q, a, c)=>rotPts([
        q
    ], a, c[0], c[1])[0];
const lerp2 = (a, b, t)=>[
        a[0] + (b[0] - a[0]) * t,
        a[1] + (b[1] - a[1]) * t
    ];
const curve = (a, k, b, n = 10)=>{
    const c = [
        2 * k[0] - (a[0] + b[0]) / 2,
        2 * k[1] - (a[1] + b[1]) / 2
    ], out = [];
    for(let i = 0; i <= n; i++){
        const t = i / n, s = 1 - t;
        out.push([
            s * s * a[0] + 2 * s * t * c[0] + t * t * b[0],
            s * s * a[1] + 2 * s * t * c[1] + t * t * b[1]
        ]);
    }
    return out;
};
const RIFLEMAN = {
    jacket: "#357650",
    pants: "#3d4440",
    boots: INK,
    hat: "shako",
    belt: "#f1efe6",
    buttons: "#d9dde0",
    rifle: true
};
const OFFICER = {
    ...RIFLEMAN,
    hat: "shako_tall",
    buttons: "#e8c45a",
    sash: "#c0353a",
    sword: true,
    moustache: "#4a3020",
    rifle: false,
    belt: null,
    build: "stout"
};
const KID = {
    jacket: "#f08a2c",
    pants: "#3b5b9a",
    boots: "#f4f1ea",
    hat: "cap",
    cap: "#e2453c",
    build: "kid"
};
const PARENT = {
    jacket: "#7b5ac9",
    pants: "#3b3f52",
    boots: "#5a3b2a",
    hat: "hair",
    hair: "#5a3b2a"
};
const SKINS = [
    SKIN,
    "#f5c9a0",
    "#ecd0b6",
    "#c99067"
];
const soldier = (v = 0, extra = {})=>{
    const o = {
        ...RIFLEMAN,
        skin: SKINS[v % 4]
    };
    if (v % 4 === 1) o.moustache = "#4a3426";
    if (v % 4 === 3) o.moustache = "#2a201a";
    return {
        ...o,
        ...extra
    };
};
const townsfolk = (v = 0)=>{
    const coats = [
        "#3f6fb5",
        "#8c3b4a",
        "#5d7a3a",
        "#b5653f",
        "#2f5f6a",
        "#7b5ac9"
    ];
    const o = {
        jacket: coats[v % 6],
        pants: "#3b3f52",
        boots: "#4a3426",
        skin: SKINS[v % 4]
    };
    return v % 2 ? {
        ...o,
        hat: "bonnet",
        dress: [
            "#d9a441",
            "#c25a7a",
            "#5a8fc2"
        ][v % 3]
    } : {
        ...o,
        hat: "tophat"
    };
};
class Pen {
    g;
    ol = 12;
    rot = null;
    constructor(g){
        this.g = g;
    }
    P(x, y) {
        if (!this.rot) return [
            x,
            y
        ];
        const r = this.rot, a = r[0], cx = r[1], cy = r[2], dx = r.length > 3 ? r[3] : 0, dy = r.length > 4 ? r[4] : 0, c = Math.cos(a), s = Math.sin(a);
        return [
            cx + (x - cx) * c - (y - cy) * s + dx,
            cy + (x - cx) * s + (y - cy) * c + dy
        ];
    }
    path(pts, close) {
        const g = this.g;
        g.beginPath();
        pts.forEach((p, i)=>{
            const [x, y] = this.P(p[0], p[1]);
            if (i) g.lineTo(x, y);
            else g.moveTo(x, y);
        });
        if (close) g.closePath();
    }
    poly(pts, fill, ol) {
        const g = this.g, w = ol ?? this.ol;
        this.path(pts, true);
        if (fill) {
            g.fillStyle = fill;
            g.fill();
        }
        if (w) {
            g.lineWidth = w;
            g.strokeStyle = INK;
            g.lineJoin = "round";
            g.stroke();
        }
    }
    ell(cx, cy, rx, ry, fill, ol, a0 = 0, a1 = 360, rot = 0) {
        this.poly(ellPts(cx, cy, rx, ry, a0, a1, rot), fill, ol);
    }
    line(pts, fill, w, ink = true) {
        const g = this.g;
        g.lineCap = "round";
        g.lineJoin = "round";
        if (ink) {
            this.path(pts, false);
            g.strokeStyle = INK;
            g.lineWidth = w + 2 * this.ol * 0.9;
            g.stroke();
        }
        this.path(pts, false);
        g.strokeStyle = fill;
        g.lineWidth = w;
        g.stroke();
    }
    stroke(pts, w, fill = INK) {
        const g = this.g;
        g.lineCap = "round";
        g.lineJoin = "round";
        this.path(pts, false);
        g.strokeStyle = fill;
        g.lineWidth = w;
        g.stroke();
    }
    arc(cx, cy, rx, ry, a0, a1, w, fill = INK) {
        const pts = [];
        for(let i = 0; i <= 24; i++)pts.push([
            cx + rx * Math.cos(rad(a0 + (a1 - a0) * i / 24)),
            cy + ry * Math.sin(rad(a0 + (a1 - a0) * i / 24))
        ]);
        this.stroke(pts, w, fill);
    }
    dot(cx, cy, r, fill = INK) {
        const [x, y] = this.P(cx, cy);
        this.g.beginPath();
        this.g.arc(x, y, r, 0, Math.PI * 2);
        this.g.fillStyle = fill;
        this.g.fill();
    }
    clip(pts, fn) {
        const g = this.g;
        g.save();
        this.path(pts, true);
        g.clip();
        fn();
        g.restore();
    }
    shadedFill(pts, base, shadow, light, R, shift = 0.45, r0 = 1.05, r1 = 1.25) {
        const g = this.g, n = pts.length;
        let cx = 0, cy = 0;
        for (const [x, y] of pts){
            cx += x / n;
            cy += y / n;
        }
        const [gx, gy] = this.P(cx + Math.cos(light) * shift * R, cy + Math.sin(light) * shift * R);
        const gr = g.createRadialGradient(gx, gy, 0, gx, gy, r1 * R);
        gr.addColorStop(0, base);
        gr.addColorStop(r0 / r1, base);
        gr.addColorStop(1, shadow);
        this.path(pts, true);
        g.fillStyle = gr;
        g.fill();
    }
    gradFill(pts, base, shadow, light, flat = 0.22) {
        const g = this.g, dx = Math.cos(light), dy = Math.sin(light), n = pts.length;
        let cx = 0, cy = 0, lo = Infinity, hi = -Infinity;
        for (const [x, y] of pts){
            cx += x / n;
            cy += y / n;
            const d = x * dx + y * dy;
            lo = Math.min(lo, d);
            hi = Math.max(hi, d);
        }
        const dc = cx * dx + cy * dy;
        const [ax, ay] = this.P(cx + dx * (hi - dc), cy + dy * (hi - dc)), [bx, by] = this.P(cx + dx * (lo - dc), cy + dy * (lo - dc));
        const gr = g.createLinearGradient(ax, ay, bx, by);
        gr.addColorStop(0, base);
        gr.addColorStop(flat, base);
        gr.addColorStop(1, shadow);
        this.path(pts, true);
        g.fillStyle = gr;
        g.fill();
    }
    inkRing(pts, w0, thick, k = 0.45, col = INK) {
        const n = pts.length;
        let cx = 0, cy = 0;
        for (const [x, y] of pts){
            cx += x / n;
            cy += y / n;
        }
        const out = [], inn = [];
        pts.forEach((q, i)=>{
            const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n];
            let nx = b[1] - a[1], ny = a[0] - b[0];
            const l = Math.hypot(nx, ny) || 1;
            nx /= l;
            ny /= l;
            const h = 0.5 * w0 * (1 + k * Math.cos(Math.atan2(q[1] - cy, q[0] - cx) - thick));
            out.push([
                q[0] + nx * h,
                q[1] + ny * h
            ]);
            inn.push([
                q[0] - nx * h,
                q[1] - ny * h
            ]);
        });
        const g = this.g;
        const trace = (r)=>{
            r.forEach(([x0, y0], i)=>{
                const [x, y] = this.P(x0, y0);
                if (i) g.lineTo(x, y);
                else g.moveTo(x, y);
            });
            g.closePath();
        };
        g.beginPath();
        trace(out);
        trace(inn.reverse());
        g.fillStyle = col;
        g.fill("evenodd");
    }
    band(pts, fill, w, rim, cap = "butt") {
        const g = this.g;
        g.lineCap = cap;
        g.lineJoin = "round";
        this.path(pts, false);
        g.strokeStyle = INK;
        g.lineWidth = w + 2 * rim;
        g.stroke();
        this.path(pts, false);
        g.strokeStyle = fill;
        g.lineWidth = w;
        g.stroke();
        g.lineCap = "round";
    }
}
const ellPts = (cx, cy, rx, ry, a0 = 0, a1 = 360, rot = 0, n = 48)=>{
    const r = rad(rot), pts = [];
    for(let i = 0; i <= n; i++){
        const a = rad(a0 + (a1 - a0) * i / n), x = rx * Math.cos(a), y = ry * Math.sin(a);
        pts.push([
            cx + x * Math.cos(r) - y * Math.sin(r),
            cy + x * Math.sin(r) + y * Math.cos(r)
        ]);
    }
    return pts;
};
const rrect = (x0, y0, x1, y1, r, n = 8)=>{
    const pts = [];
    for (const [cx, cy, a] of [
        [
            x1 - r,
            y0 + r,
            -90
        ],
        [
            x1 - r,
            y1 - r,
            0
        ],
        [
            x0 + r,
            y1 - r,
            90
        ],
        [
            x0 + r,
            y0 + r,
            180
        ]
    ])for(let i = 0; i <= n; i++)pts.push([
        cx + r * Math.cos(rad(a + 90 * i / n)),
        cy + r * Math.sin(rad(a + 90 * i / n))
    ]);
    return pts;
};
const taper = (p, a, b, wa, wb, col = INK)=>{
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
    p.poly([
        [
            a[0] + nx * wa / 2,
            a[1] + ny * wa / 2
        ],
        [
            b[0] + nx * wb / 2,
            b[1] + ny * wb / 2
        ],
        [
            b[0] - nx * wb / 2,
            b[1] - ny * wb / 2
        ],
        [
            a[0] - nx * wa / 2,
            a[1] - ny * wa / 2
        ]
    ], col, 0);
    p.dot(a[0], a[1], wa / 2, col);
    p.dot(b[0], b[1], wb / 2, col);
};
const blobPts = (cx, cy, B, n = 72)=>{
    const ph = [
        rnd(B.seed, 11),
        rnd(B.seed, 12),
        rnd(B.seed, 13)
    ].map((v)=>v * Math.PI * 2);
    const pts = [];
    for(let i = 0; i < n; i++){
        const t = i / n * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), e = 2 / (s < 0 ? B.nTop : B.nBot);
        let X = Math.sign(c) * Math.abs(c) ** e;
        const Y = Math.sign(s) * Math.abs(s) ** e;
        X *= (1 + B.egg * Y) * (1 + B.asym * Math.sign(X));
        const r = 1 + B.noise * (Math.cos(2 * t + ph[0]) + 0.7 * Math.cos(3 * t + ph[1]) + 0.5 * Math.cos(4 * t + ph[2]));
        const x = B.a * X * r, y = B.b * Y * r;
        pts.push([
            cx + x * Math.cos(B.rot) - y * Math.sin(B.rot),
            cy + x * Math.sin(B.rot) + y * Math.cos(B.rot)
        ]);
    }
    return pts;
};
const headBlob = (seed, a = 118, facing = 0)=>({
        a,
        b: a * (0.94 + 0.08 * (rnd(seed, 1) - 0.5)),
        nTop: 1.75 + 0.3 * (rnd(seed, 2) - 0.5),
        nBot: 2.3 + 0.3 * (rnd(seed, 3) - 0.5),
        egg: -0.12 + 0.06 * (rnd(seed, 4) - 0.5),
        asym: (0.06 + 0.04 * rnd(seed, 5)) * (facing || (rnd(seed, 6) < 0.5 ? -1 : 1)),
        rot: rad(8 * (rnd(seed, 7) - 0.5)),
        noise: 0.008,
        seed
    });
const thickAngle = (light)=>Math.atan2(-Math.sin(light) + 0.8, -Math.cos(light));
const DEF_LIGHT = rad(-120);
const FACE = {
    neutral: {
        eye: [
            "lid",
            "lid"
        ],
        brow: [
            0,
            -1
        ],
        mouth: "dash"
    },
    stern: {
        eye: [
            "lid",
            "lid"
        ],
        brow: [
            3,
            -2
        ],
        mouth: "frown"
    },
    grin: {
        eye: [
            "happy",
            "happy"
        ],
        brow: [
            -3,
            -3
        ],
        mouth: "grin"
    },
    laugh: {
        eye: [
            "squeeze",
            "squeeze"
        ],
        brow: [
            -4,
            -4
        ],
        mouth: "laugh"
    },
    whistle: {
        eye: [
            "dash",
            "dash"
        ],
        brow: [
            -2,
            -4
        ],
        mouth: "o"
    },
    nervous: {
        eye: [
            "small",
            "small"
        ],
        brow: [
            -3,
            2
        ],
        mouth: "wave"
    },
    shock: {
        eye: [
            "shock",
            "shock"
        ],
        brow: [
            -7,
            -6
        ],
        mouth: "O"
    },
    relief: {
        eye: [
            "happy",
            "happy"
        ],
        brow: [
            -2,
            1
        ],
        mouth: "smileWide"
    },
    relief_open: {
        eye: [
            "happy",
            "happy"
        ],
        brow: [
            -2,
            1
        ],
        mouth: "grin"
    },
    dazed: {
        eye: [
            "spiral",
            "spiral"
        ],
        brow: [
            -3,
            2
        ],
        mouth: "wave"
    },
    pained: {
        eye: [
            "squeeze",
            "lid"
        ],
        brow: [
            -3,
            2
        ],
        mouth: "teeth"
    },
    smile: {
        eye: [
            "dot",
            "dot"
        ],
        brow: [
            0,
            -1
        ],
        mouth: "smirk"
    },
    smile_closed: {
        eye: [
            "happy",
            "happy"
        ],
        brow: [
            0,
            -1
        ],
        mouth: "smile"
    },
    lick: {
        eye: [
            "dot",
            "dot"
        ],
        brow: [
            0,
            -1
        ],
        mouth: "lick"
    }
};
const halfLid = (k)=>k === "dot" || k === "small" ? "lid" : k === "lid" ? "slit" : k === "shock" ? "shockHalf" : k;
const eyeKind = (k, lid)=>lid >= 1 && k !== "happy" && k !== "squeeze" && k !== "spiral" ? "dash" : lid > 0 ? halfLid(k) : k;
const lidOf = (b)=>b === true ? 1 : Number(b) || 0;
const eye = (p, kind, x, ey, u, side, look, skin)=>{
    const lx = x + look * 3 * u, lw = 3.8 * u;
    switch(kind){
        case "dot":
            p.ell(lx, ey, 3.8 * u, 5.5 * u, INK, 0);
            break;
        case "small":
            p.ell(lx, ey, 3 * u, 4.4 * u, INK, 0);
            break;
        case "lid":
            p.ell(lx, ey - u, 7 * u, 6 * u, INK, 0, 0, 180);
            p.stroke([
                [
                    x - 9 * u,
                    ey - u
                ],
                [
                    x + 9 * u,
                    ey - u
                ]
            ], lw);
            break;
        case "slit":
            p.ell(lx, ey, 7 * u, 2.6 * u, INK, 0, 0, 180);
            p.stroke([
                [
                    x - 9 * u,
                    ey
                ],
                [
                    x + 9 * u,
                    ey
                ]
            ], lw);
            break;
        case "happy":
            p.arc(x, ey + 3 * u, 8 * u, 6 * u, 200, 340, lw);
            break;
        case "dash":
            p.stroke([
                [
                    x - 8.5 * u,
                    ey
                ],
                [
                    x + 8.5 * u,
                    ey
                ]
            ], lw);
            break;
        case "squeeze":
            p.stroke([
                [
                    x + 6 * u * side,
                    ey - 5 * u
                ],
                [
                    x - 6 * u * side,
                    ey
                ],
                [
                    x + 6 * u * side,
                    ey + 5 * u
                ]
            ], lw);
            break;
        case "shock":
        case "shockHalf":
            p.ell(x, ey, 11 * u, 11 * u, WHITE, 2.6 * u);
            p.dot(lx - side * 1.5 * u, ey + 1.5 * u, 3 * u);
            if (kind === "shockHalf") {
                p.ell(x, ey, 11 * u, 11 * u, skin, 0, 180, 360);
                p.stroke([
                    [
                        x - 11 * u,
                        ey
                    ],
                    [
                        x + 11 * u,
                        ey
                    ]
                ], 2.6 * u);
            }
            break;
        default:
            {
                const s = [];
                for(let t = 1; t < 15; t++)s.push([
                    x + Math.cos(t * 0.9) * t * 0.55 * u,
                    ey + Math.sin(t * 0.9) * t * 0.55 * u
                ]);
                p.stroke(s, 2.4 * u);
            }
    }
};
const dmouth = (p, mx, y, rx, ry, u, tongue = false)=>{
    p.ell(mx, y, rx, ry, MOUTH, 0, 0, 180);
    p.clip([
        [
            mx - rx,
            y
        ],
        [
            mx + rx,
            y
        ],
        [
            mx + rx,
            y + 3 * u
        ],
        [
            mx - rx,
            y + 3 * u
        ]
    ], ()=>p.ell(mx, y, rx, ry, WHITE, 0, 0, 180));
    if (tongue) p.ell(mx + 2 * u, y + 0.62 * ry, 0.4 * rx, 0.28 * ry, TONGUE, 0);
    p.ell(mx, y, rx, ry, null, 3 * u, 0, 180);
};
const mouth = (p, kind, mx, my, u, k = 1)=>{
    const mw = 4 * u;
    switch(kind){
        case "dash":
            p.stroke([
                [
                    mx - 5.5 * u * k,
                    my
                ],
                [
                    mx + 5.5 * u * k,
                    my - 0.8 * u
                ]
            ], mw);
            break;
        case "frown":
            p.arc(mx, my + 3 * u, 6.5 * u * k, 3.5 * u, 200, 340, mw);
            break;
        case "smirk":
            p.arc(mx + u, my - 3 * u, 7 * u * k, 4 * u, 10, 150, mw);
            break;
        case "smile":
            p.arc(mx, my - 3 * u, 8 * u * k, 4.5 * u, 20, 160, mw);
            break;
        case "smileWide":
            p.arc(mx, my - 4 * u, 11 * u * k, 6 * u, 15, 165, mw);
            break;
        case "grin":
            dmouth(p, mx, my - u, 12 * u * k, 8 * u, u);
            break;
        case "laugh":
            dmouth(p, mx, my, 16 * u * k, 11 * u, u, true);
            break;
        case "o":
            p.ell(mx + 4 * u, my, 3.5 * u, 4 * u, MOUTH, 2.8 * u);
            break;
        case "O":
            p.ell(mx, my + 2 * u, 9 * u * k, 11 * u, MOUTH, 3.2 * u);
            break;
        case "wave":
            {
                const s = [];
                for(let i = 0; i <= 12; i++)s.push([
                    mx - 9 * u * k + i * 1.5 * u * k,
                    my + 1.5 * u * Math.sin(i * 1.3)
                ]);
                p.stroke(s, 3 * u);
                break;
            }
        case "teeth":
            p.poly([
                [
                    mx - 12 * u * k,
                    my - 4 * u
                ],
                [
                    mx + 12 * u * k,
                    my - 4 * u
                ],
                [
                    mx + 11 * u * k,
                    my + 4 * u
                ],
                [
                    mx - 11 * u * k,
                    my + 4 * u
                ]
            ], WHITE, 3 * u);
            for (const j of [
                -1,
                0,
                1
            ])p.stroke([
                [
                    mx + j * 6 * u * k,
                    my - 4 * u
                ],
                [
                    mx + j * 6 * u * k,
                    my + 4 * u
                ]
            ], 1.5 * u);
            break;
        case "lick":
            p.arc(mx, my - 3 * u, 8 * u * k, 4.5 * u, 20, 160, mw);
            p.ell(mx + 6 * u * k, my + 3 * u, 3.6 * u, 4.6 * u, TONGUE, 2.4 * u);
            break;
    }
};
const faceFront = (p, cx, cy, W, expr, facing, look, lid, brim, skin, moustache, stout = false)=>{
    const u = W / 100, F = FACE[expr], fx = cx + 7 * u * facing;
    const ex = (F.eye[0] === "shock" ? 12 : 13) * u, ey = cy;
    for (const side of [
        -1,
        1
    ]){
        const x = fx + side * ex;
        const kind = eyeKind(F.eye[(facing ? side === facing : side > 0) ? 1 : 0], lid);
        eye(p, kind, x, ey, u, side, look, skin);
        const [dI, dO] = F.brow, by = ey - (brim ? 17 : 20) * u;
        if (kind === "shock" || kind === "shockHalf") p.arc(x, by - 6 * u, 9 * u, 3 * u, 200, 340, 4 * u);
        else taper(p, [
            x - side * 8.5 * u,
            by + dI * u
        ], [
            x + side * 8.5 * u,
            by + dO * u
        ], 5 * u, 2.5 * u);
    }
    const mx = cx + 8 * u * facing, my = cy + 20 * u;
    mouth(p, F.mouth, mx, my, u);
    if (moustache) for (const s of [
        -1,
        1
    ])taper(p, [
        mx + s * 1.5 * u,
        cy + 12.5 * u
    ], [
        mx + s * (stout ? 19 : 15) * u,
        cy + (stout ? 10.5 : 15) * u
    ], stout ? 5.5 * u : 4.5 * u, 1.6 * u, moustache);
    if (expr === "nervous") p.ell(cx + 40 * u * (facing || 1), cy - 22 * u, 3 * u, 5 * u, "#9fd4ff", 2 * u);
};
const faceSide = (p, hx, hy, W, expr, lid, brim, skin, moustache, stout = false)=>{
    const u = W / 100, F = FACE[expr], ex = hx + 27 * u, ey = hy;
    const kind = eyeKind(F.eye[1], lid);
    eye(p, kind, ex, ey, u, 1, 0.6, skin);
    const by = ey - (brim ? 17 : 20) * u, [dI, dO] = F.brow;
    if (kind === "shock" || kind === "shockHalf") p.arc(ex, by - 6 * u, 9 * u, 3 * u, 200, 340, 4 * u);
    else taper(p, [
        ex + 8 * u,
        by + dI * u
    ], [
        ex - 7 * u,
        by - u + dO * u
    ], 5 * u, 2.5 * u);
    p.stroke([
        [
            hx + 44 * u,
            hy + 4 * u
        ],
        [
            hx + 47.5 * u,
            hy + 9 * u
        ],
        [
            hx + 43 * u,
            hy + 10 * u
        ]
    ], 3 * u);
    mouth(p, F.mouth, hx + 33 * u, hy + 21 * u, u, 0.62);
    if (moustache) taper(p, [
        hx + 41 * u,
        hy + 13.5 * u
    ], [
        hx + 25 * u,
        hy + (stout ? 11.5 : 16) * u
    ], stout ? 5.5 * u : 4.5 * u, 1.6 * u, moustache);
    if (expr === "nervous") p.ell(hx - 30 * u, hy - 24 * u, 3 * u, 5 * u, "#9fd4ff", 2 * u);
};
const BONNET = "#e9cf8f", BONNET_BRIM = "#d6b46a";
const hatBehind = (p, o, H, cx, hc, light, thick, ow, side)=>{
    if (o.hat !== "bonnet") return;
    const bb = blobPts(cx - (side ? 12 : 0) * (H.a / 50), hc - 0.07 * 2 * H.b, {
        ...H,
        a: H.a * 1.17,
        b: H.b * 1.13,
        asym: 0,
        egg: 0.04,
        seed: H.seed + 3
    });
    p.shadedFill(bb, BONNET, mul(BONNET, SH_CLOTH), light, H.a * 1.17);
    p.inkRing(bb, ow * 0.85, thick);
};
const hatOn = (p, o, hp, H, cx, hc, light, seed, facing, side)=>{
    const W = 2 * H.a, HH = 2 * H.b, u = W / 100, crown = hc - H.b, ow = 0.85 * 5 * u;
    const a = H.rot + rad(4 * (rnd(seed, 20) - 0.5));
    const R = (pts)=>rotPts(pts, a, cx, hc);
    const sag = (yb, wb)=>{
        const base = [];
        for(let i = 0; i <= 12; i++){
            const t = i / 12;
            base.push([
                cx + wb * (2 * t - 1),
                yb + 3 * u * (1 - (2 * t - 1) ** 2)
            ]);
        }
        return base;
    };
    if (o.hat === "shako" || o.hat === "shako_tall") {
        const tall = o.hat === "shako_tall", yb = crown + 0.25 * HH, ht = (tall ? 0.66 : 0.56) * HH, wb = 46 * u, wt = 52 * u;
        const body = R([
            ...sag(yb, wb).reverse(),
            [
                cx - wt,
                yb - ht
            ],
            [
                cx + wt,
                yb - ht
            ]
        ]);
        p.shadedFill(body, "#3a3d47", "#24262d", light, wt, 0.4);
        if (tall) p.clip(body, ()=>p.band(R([
                [
                    cx - wt - 5 * u,
                    yb - ht + 0.07 * HH
                ],
                [
                    cx + wt + 5 * u,
                    yb - ht + 0.07 * HH
                ]
            ]), "#e8c45a", 0.06 * HH, 1.5 * u));
        p.poly(body, null, ow);
        const deg = a * 180 / Math.PI;
        if (side) {
            p.poly(R([
                [
                    cx + 36 * u,
                    yb - 1 * u
                ],
                [
                    cx + 60 * u,
                    yb + 8 * u
                ],
                [
                    cx + 34 * u,
                    yb + 6 * u
                ]
            ]), "#16171b", 2.5 * u);
            const [tx, ty] = R([
                [
                    cx + 24 * u,
                    yb - ht - 6 * u
                ]
            ])[0];
            p.ell(tx, ty, 7 * u, 7 * u, "#2b7a4b", 2.5 * u);
        } else {
            const [px, py] = R([
                [
                    cx + 3 * u * facing,
                    yb + 3 * u
                ]
            ])[0];
            p.ell(px, py, 34 * u, 0.045 * HH, "#16171b", 2.5 * u, 0, 180, deg);
            const [bx, by] = R([
                [
                    cx,
                    yb - 0.45 * ht
                ]
            ])[0];
            p.ell(bx, by, 7 * u, 6 * u, tall ? "#e8c45a" : "#c9ccd2", 2 * u, 0, 360, deg);
            p.arc(bx, by, 3.5 * u, 2.8 * u, 200, 500, 1.6 * u);
            const [tx, ty] = R([
                [
                    cx,
                    yb - ht - 6 * u
                ]
            ])[0];
            p.ell(tx, ty, 7 * u, 7 * u, "#2b7a4b", 2.5 * u);
        }
    } else if (o.hat === "cap" || o.hat === "hair") {
        const cut = crown + (o.hat === "cap" ? 0.3 : 0.42) * HH;
        const keep = (x, y)=>y < cut || side && o.hat === "hair" && x < cx - 6 * u && y < hc + 0.42 * H.b;
        const n = hp.length, startIdx = Math.max(0, hp.findIndex(([x, y], i)=>keep(x, y) && !keep(hp[(i + n - 1) % n][0], hp[(i + n - 1) % n][1])));
        const arc = [
            ...hp.slice(startIdx),
            ...hp.slice(0, startIdx)
        ].filter(([x, y])=>keep(x, y)).map(([x, y])=>[
                cx + (x - cx) * 1.03,
                hc + (y - hc) * 1.03
            ]);
        if (arc.length < 3) return;
        if (o.hat === "hair") {
            const [x0, y0] = arc[arc.length - 1], [x1, y1] = arc[0];
            for(let i = 1; i < 6; i++)arc.push([
                x0 + (x1 - x0) * i / 6,
                y0 + (y1 - y0) * i / 6 + (i % 2 ? 4 * u : 0)
            ]);
        }
        const col = o.hat === "cap" ? o.cap : o.hair;
        p.shadedFill(arc, col, mul(col, SH_FELT), light, H.a, 0.35);
        p.poly(arc, null, ow);
        if (o.hat === "hair") {
            const s = side ? -1 : facing || 1;
            p.stroke([
                [
                    cx + s * 10 * u,
                    cut - 30 * u
                ],
                [
                    cx + s * 2 * u,
                    cut - 12 * u
                ]
            ], 1.2 * u);
        }
        if (o.hat === "cap") {
            const deg = a * 180 / Math.PI;
            if (side) p.poly(R([
                [
                    cx + 40 * u,
                    cut - 2 * u
                ],
                [
                    cx + 74 * u,
                    cut + 4 * u
                ],
                [
                    cx + 40 * u,
                    cut + 6 * u
                ]
            ]), shade(col, 0.8), ow);
            else {
                const s = facing || (rnd(seed, 21) < 0.5 ? -1 : 1), [px, py] = R([
                    [
                        cx + s * 4 * u,
                        cut + 1.5 * u
                    ]
                ])[0];
                p.ell(px, py, 32 * u, 0.06 * HH, shade(col, 0.8), ow, 0, 180, deg);
            }
        }
    } else if (o.hat === "tophat") {
        const yb = crown + 0.22 * HH, ht = 0.8 * HH, wb = 0.31 * W, wt = 0.33 * W, col = "#2e2a36";
        const body = R([
            ...sag(yb, wb).reverse(),
            [
                cx - wt,
                yb - ht
            ],
            [
                cx + wt,
                yb - ht
            ]
        ]);
        p.shadedFill(body, col, mul(col, SH_FELT), light, wt, 0.4);
        p.clip(body, ()=>p.band(R([
                [
                    cx - wt - 4 * u,
                    yb - 0.13 * HH
                ],
                [
                    cx + wt + 4 * u,
                    yb - 0.13 * HH
                ]
            ]), shade(o.jacket, 0.9), 0.14 * HH, 0.8 * u));
        p.poly(body, null, ow);
        const [bx, by] = R([
            [
                cx,
                yb + 1 * u
            ]
        ])[0];
        p.ell(bx, by, 0.45 * W, 0.05 * HH, "#1d1b22", ow, 0, 360, a * 180 / Math.PI);
    } else if (o.hat === "bonnet") {
        const [bx, by] = R([
            [
                cx + (side ? 6 * u : 0),
                crown + 0.16 * HH
            ]
        ])[0];
        p.arc(bx, by, 0.5 * W, 0.2 * HH, 200, 340, 7 * u, BONNET_BRIM);
        p.arc(bx, by, 0.5 * W + 3.5 * u, 0.2 * HH + 3.5 * u, 200, 340, 1.2 * u);
        const cy = hc + H.b * 0.98;
        p.stroke([
            [
                cx - 14 * u,
                cy - 4 * u
            ],
            [
                cx,
                cy + 2 * u
            ],
            [
                cx + 14 * u,
                cy - 4 * u
            ]
        ], 2 * u, BONNET_BRIM);
    }
};
const BUILD = {
    adult: {
        a: 118,
        torso: 1.1,
        legs: 1.4,
        tw: 0.8
    },
    stout: {
        a: 118,
        torso: 1.15,
        legs: 1.32,
        tw: 0.92
    },
    kid: {
        a: 112,
        torso: 0.85,
        legs: 1.0,
        tw: 0.72
    }
};
const footStroke = (p, a, b, w, col)=>{
    if (col !== INK) p.stroke([
        a,
        b
    ], w + 3, INK);
    p.stroke([
        a,
        b
    ], w, col);
};
const bodyFront = (p, o, opts)=>{
    const { phase = 0, expr = "neutral", mode = "march", look = 0, blink = false, lift = 60, prop = null, tilt = 0, headTilt = 0, wave, light = DEF_LIGHT, facing = 0, seed = 1 } = opts;
    const Bd = BUILD[o.build ?? "adult"], skin = o.skin ?? SKIN, two = Math.PI * 2, lid = lidOf(blink);
    const H = headBlob(seed, Bd.a, facing), W = 2 * H.a, HH = 2 * H.b, u = W / 100;
    const tall = (1 + Bd.torso + Bd.legs) * HH, sole = 975;
    const bob = mode === "march" ? 0.025 * tall * Math.cos(2 * two * phase) : mode === "stroll" ? 0.015 * tall * Math.cos(2 * two * phase) : 0;
    const torsoBot = mode === "sit" ? sole - 0.2 * HH : sole - Bd.legs * HH + bob;
    const chin = torsoBot - Bd.torso * HH, hc = chin - H.b, crown = hc - H.b, hipY = torsoBot - 0.12 * HH;
    const thick = thickAngle(light), ow = 5 * u;
    const legCol = mix(o.pants, INK, 0.55), armCol = mix(o.jacket, INK, 0.5), footCol = o.boots;
    const legW = 5.8 * u, footW = 7.5 * u;
    p.rot = null;
    if (mode === "sit") {
        for (const side of [
            -1,
            1
        ]){
            const h = [
                300 + side * 15 * u,
                hipY
            ], k = [
                300 + side * 36 * u,
                hipY + 0.2 * HH
            ], f = [
                300 + side * 44 * u,
                sole - 8 * u
            ];
            p.stroke(curve(h, k, f), legW, legCol);
            footStroke(p, [
                f[0] - side * 2 * u,
                f[1]
            ], [
                f[0] + side * 12 * u,
                f[1] - 5 * u
            ], footW, footCol);
        }
    } else if (mode === "fall") {
        const legs = [
            [
                [
                    300 - 15 * u,
                    hipY
                ],
                [
                    300 - 46 * u,
                    hipY + 0.5 * HH
                ],
                [
                    300 - 70 * u,
                    hipY + 0.72 * HH
                ]
            ],
            [
                [
                    300 + 15 * u,
                    hipY
                ],
                [
                    300 + 50 * u,
                    hipY + 0.45 * HH
                ],
                [
                    300 + 76 * u,
                    hipY + 0.22 * HH
                ]
            ]
        ];
        legs.forEach(([h, k, f], i)=>{
            p.stroke(curve(h, k, f), legW, legCol);
            footStroke(p, f, [
                f[0] + (i ? 14 : -14) * u,
                f[1] + (i ? -6 : 4) * u
            ], footW, footCol);
        });
    } else if (o.dress) {
        for (const side of [
            -1,
            1
        ]){
            const fx = 300 + side * 12 * u, fy = sole - 4 * u;
            p.stroke([
                [
                    fx,
                    sole - 0.4 * HH
                ],
                [
                    fx + side * u,
                    fy
                ]
            ], legW, legCol);
            footStroke(p, [
                fx - side * 3 * u,
                fy
            ], [
                fx + side * 12 * u,
                fy + u
            ], footW, footCol);
        }
    } else {
        const L = mode === "march" ? lift * 1.25 : mode === "stroll" ? lift * 0.55 : 0;
        for (const [side, ph] of [
            [
                -1,
                0
            ],
            [
                1,
                0.5
            ]
        ]){
            const up = Math.max(0, Math.sin(two * (phase + ph))) * L;
            const hx = 300 + side * 15 * u, fx = 300 + side * 22 * u, fy = sole - 4 * u - up;
            const k = [
                (hx + fx) / 2 + side * (1.5 * u + up * 0.16),
                (hipY + fy) / 2 - up * 0.08
            ];
            p.stroke(curve([
                hx,
                hipY
            ], k, [
                fx,
                fy
            ]), legW, legCol);
            footStroke(p, [
                fx - side * 3 * u,
                fy
            ], [
                fx + side * 13 * u,
                fy + 0.5 * u
            ], footW, footCol);
        }
    }
    const sway = mode === "march" ? 1.6 * Math.sin(two * phase) : mode === "stroll" ? 1.0 * Math.sin(two * phase) : 0;
    const A = tilt + sway;
    p.rot = A ? [
        rad(A),
        300,
        hipY
    ] : null;
    const dress = !!o.dress && mode !== "sit" && mode !== "fall";
    const T = {
        a: Bd.tw / 2 * W / 1.06,
        b: 0.5 * (torsoBot - (chin - 0.25 * HH)),
        nTop: 2.2,
        nBot: 2.6,
        egg: o.build === "stout" ? 0.17 : 0.12,
        asym: 0.04 * facing,
        rot: 0,
        noise: 0.006,
        seed: seed + 7
    };
    const tcx = 300 + 3 * u * facing, tcy = torsoBot - T.b, tp = blobPts(tcx, tcy, T);
    const sh = (side)=>[
            tcx + side * 0.85 * T.a,
            chin + 0.12 * HH
        ];
    const hang = (side, fwd)=>{
        const S = sh(side), ex = tcx + side * (1.12 * T.a + 4 * u);
        const hx = ex + side * 3 * u - side * 6 * u * Math.max(0, fwd) + side * 4 * u * Math.max(0, -fwd);
        return [
            S,
            [
                ex,
                S[1] + 0.48 * HH
            ],
            [
                hx,
                chin + 1.04 * HH - Math.abs(fwd) * 9 * u
            ]
        ];
    };
    const sw = mode === "march" || mode === "stroll" ? Math.sin(two * phase) : 0;
    const R0 = [
        300 + 47 * u,
        torsoBot + 0.12 * HH
    ], R1 = [
        300 + 64 * u,
        crown - 0.32 * HH
    ];
    const rifle = !!o.rifle && (mode === "march" || mode === "stand" || mode === "stroll");
    const arms = [];
    if (mode === "sit") for (const side of [
        -1,
        1
    ])arms.push({
        pts: [
            sh(side),
            [
                tcx + side * (1.1 * T.a + 6 * u),
                sh(side)[1] + 0.4 * HH
            ],
            [
                tcx + side * (1.2 * T.a + 10 * u),
                torsoBot + 0.04 * HH
            ]
        ],
        front: false
    });
    else if (mode === "fall") for (const side of [
        -1,
        1
    ])arms.push({
        pts: [
            sh(side),
            [
                tcx + side * (1.15 * T.a + 12 * u),
                sh(side)[1] - 0.25 * HH
            ],
            [
                tcx + side * (1.3 * T.a + 24 * u),
                sh(side)[1] - 0.68 * HH
            ]
        ],
        front: false
    });
    else {
        arms.push({
            pts: prop === "shako" ? hang(-1, 0) : hang(-1, -sw),
            front: false
        });
        if (rifle) {
            const G = lerp2(R0, R1, 0.1);
            arms.push({
                pts: [
                    sh(1),
                    [
                        tcx + 1.12 * T.a + 5 * u,
                        sh(1)[1] + 0.45 * HH
                    ],
                    G
                ],
                front: false
            });
        } else if (wave !== undefined) {
            const S = sh(1);
            arms.push({
                pts: [
                    S,
                    [
                        tcx + 1.1 * T.a + 10 * u + 3 * u * wave,
                        S[1] - 0.22 * HH
                    ],
                    [
                        tcx + 1.18 * T.a + 16 * u + 12 * u * wave,
                        S[1] - 0.6 * HH
                    ]
                ],
                front: false
            });
        } else if (prop === "icecream") {
            const S = sh(1);
            arms.push({
                pts: [
                    S,
                    [
                        tcx + 1.05 * T.a + 4 * u,
                        S[1] + 0.45 * HH
                    ],
                    [
                        tcx + 0.5 * T.a,
                        S[1] + 0.4 * HH
                    ]
                ],
                front: true
            });
        } else if (Array.isArray(prop)) {
            const S = sh(1), k = clamp(prop[1], 0, 1);
            const E = lerp2([
                tcx + 1.1 * T.a + 10 * u,
                S[1] - 0.15 * HH
            ], [
                tcx + 1.2 * T.a + 10 * u,
                S[1] + 0.3 * HH
            ], k);
            const Hd = lerp2([
                tcx + 1.15 * T.a + 14 * u,
                S[1] - 0.55 * HH
            ], [
                tcx + 1.45 * T.a + 22 * u,
                S[1] + 0.35 * HH
            ], k);
            arms.push({
                pts: [
                    S,
                    E,
                    Hd
                ],
                front: true
            });
        } else arms.push({
            pts: hang(1, sw),
            front: false
        });
    }
    const drawArm = (a)=>{
        p.stroke(curve(a.pts[0], a.pts[1], a.pts[2]), 5.2 * u, armCol);
        p.dot(a.pts[2][0], a.pts[2][1], 5.5 * u);
    };
    if (rifle) {
        p.band([
            R0,
            R1
        ], "#7a4b2a", 5 * u, 1.5 * u, "round");
        p.band([
            lerp2(R0, R1, 0.6),
            R1
        ], "#8d949c", 2.4 * u, 1.2 * u, "round");
    }
    if (o.sword && mode !== "sit") {
        const s0 = [
            tcx - 0.75 * T.a,
            torsoBot - 0.2 * HH
        ];
        p.band([
            s0,
            [
                s0[0] - Math.sin(rad(25)) * 0.8 * HH,
                s0[1] + Math.cos(rad(25)) * 0.8 * HH
            ]
        ], "#c9ccd2", 3 * u, 1.2 * u, "round");
    }
    for (const a of arms)if (!a.front) drawArm(a);
    if (dress) {
        const D = {
            a: 0.5 * W * 0.98,
            b: 0.5 * (sole - 0.35 * HH - (chin - 0.2 * HH)),
            nTop: 2.0,
            nBot: 3.0,
            egg: 0.35,
            asym: 0.03 * facing,
            rot: 0,
            noise: 0.006,
            seed: seed + 9
        };
        const dp = blobPts(300, sole - 0.35 * HH - D.b, D);
        p.gradFill(dp, o.dress, mul(o.dress, SH_CLOTH), light);
        p.inkRing(dp, ow, thick);
        const Sw = {
            a: 0.37 * W,
            b: 0.3 * HH,
            nTop: 2.2,
            nBot: 2.4,
            egg: 0.1,
            asym: 0,
            rot: 0,
            noise: 0.006,
            seed: seed + 8
        };
        const sp = blobPts(300, chin + 0.12 * HH, Sw);
        p.gradFill(sp, o.jacket, mul(o.jacket, SH_CLOTH), light);
        p.inkRing(sp, ow * 0.9, thick);
    } else {
        p.gradFill(tp, o.jacket, mul(o.jacket, SH_CLOTH), light);
        p.clip(tp, ()=>{
            if (o.belt) {
                for (const s of [
                    -1,
                    1
                ])p.band([
                    [
                        tcx - s * 0.75 * T.a,
                        chin - 0.05 * HH
                    ],
                    [
                        tcx + s * 0.8 * T.a,
                        torsoBot - 0.1 * HH
                    ]
                ], o.belt, 5.5 * u, 1.8 * u);
                const xc = tcx + 0.025 * T.a, yc = chin - 0.05 * HH + (torsoBot - 0.1 * HH - (chin - 0.05 * HH)) * (0.75 / 1.55);
                p.poly([
                    [
                        xc - 3.5 * u,
                        yc - 3.5 * u
                    ],
                    [
                        xc + 3.5 * u,
                        yc - 3.5 * u
                    ],
                    [
                        xc + 3.5 * u,
                        yc + 3.5 * u
                    ],
                    [
                        xc - 3.5 * u,
                        yc + 3.5 * u
                    ]
                ], "#d9dde0", 1.5 * u);
            }
            if (o.sash) p.band([
                [
                    tcx - 1.3 * T.a,
                    torsoBot - 0.32 * HH
                ],
                [
                    tcx + 1.3 * T.a,
                    torsoBot - 0.32 * HH
                ]
            ], o.sash, 0.13 * HH, 1.8 * u);
            for(let i = 0; i < 4; i++){
                const y = chin + 0.12 * HH + i * 0.2 * HH;
                if (o.sash && Math.abs(y - (torsoBot - 0.32 * HH)) < 0.08 * HH) continue;
                p.dot(tcx + 2 * u * facing, y, 2.2 * u + 0.8 * u, INK);
                p.dot(tcx + 2 * u * facing, y, 2.2 * u, o.buttons ?? shade(o.jacket, 0.7));
            }
        });
        if (o.sash) {
            const s = facing || 1;
            p.poly([
                [
                    tcx + s * 0.55 * T.a,
                    torsoBot - 0.3 * HH
                ],
                [
                    tcx + s * 0.75 * T.a,
                    torsoBot + 0.05 * HH
                ],
                [
                    tcx + s * 0.45 * T.a,
                    torsoBot + 0.02 * HH
                ]
            ], o.sash, 1.6 * u);
        }
        p.inkRing(tp, ow, thick);
    }
    for (const a of arms)if (a.front) {
        drawArm(a);
        const [hx, hy] = a.pts[2];
        if (prop === "icecream") {
            p.poly([
                [
                    hx - 8 * u,
                    hy - 12 * u
                ],
                [
                    hx + 8 * u,
                    hy - 12 * u
                ],
                [
                    hx,
                    hy + 7 * u
                ]
            ], "#e0a35a", 1.8 * u);
            p.ell(hx, hy - 19 * u, 11 * u, 10 * u, "#f7c6d9", 2.2 * u);
            p.dot(hx, hy, 5.5 * u);
        } else if (Array.isArray(prop)) {
            const ang = rad(-70 + 105 * clamp(prop[1], 0, 1));
            const Rh = (pts)=>rotPts(pts, ang, hx, hy);
            p.band(Rh([
                [
                    hx,
                    hy + 12 * u
                ],
                [
                    hx,
                    hy - 44 * u
                ]
            ]), "#8a5a34", 5 * u, 1.5 * u, "round");
            p.poly(Rh([
                [
                    hx - 12 * u,
                    hy - 58 * u
                ],
                [
                    hx + 20 * u,
                    hy - 58 * u
                ],
                [
                    hx + 20 * u,
                    hy - 42 * u
                ],
                [
                    hx - 12 * u,
                    hy - 42 * u
                ]
            ]), "#7d848c", 2.2 * u);
            p.dot(hx, hy, 5.5 * u);
        }
    }
    if (prop === "shako") {
        const [hx, hy] = arms[0].pts[2];
        p.poly([
            [
                hx - 14 * u,
                hy + 3 * u
            ],
            [
                hx + 14 * u,
                hy + 3 * u
            ],
            [
                hx + 16 * u,
                hy + 30 * u
            ],
            [
                hx - 16 * u,
                hy + 30 * u
            ]
        ], "#3a3d47", 2.2 * u);
        p.ell(hx, hy + 31 * u, 3.5 * u, 3.5 * u, "#2b7a4b", 1.5 * u);
        p.dot(hx, hy, 5.5 * u);
    }
    const Ah = A + headTilt, [cpx, cpy] = rotAbout([
        300,
        chin
    ], rad(A), [
        300,
        hipY
    ]);
    p.rot = Ah ? [
        rad(Ah),
        300,
        chin,
        cpx - 300,
        cpy - chin
    ] : null;
    hatBehind(p, o, H, 300, hc, light, thick, ow, false);
    const hp = blobPts(300, hc, H);
    p.shadedFill(hp, skin, mul(skin, SH_SKIN), light, H.a);
    p.inkRing(hp, ow, thick);
    hatOn(p, o, hp, H, 300, hc, light, seed, facing, false);
    const brim = !!o.hat && o.hat !== "hair" && o.hat !== "bonnet" && o.hat !== "cap";
    faceFront(p, 300, hc, W, expr, facing, look, lid, brim, skin, o.moustache, o.build === "stout");
    p.rot = null;
};
const ik = (hip, ank, l1, l2)=>{
    const dx = ank[0] - hip[0], dy = ank[1] - hip[1], d = clamp(Math.hypot(dx, dy), 1, l1 + l2 - 0.01);
    const A = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)), k = Math.atan2(dy, dx) - A;
    return [
        hip[0] + l1 * Math.cos(k),
        hip[1] + l1 * Math.sin(k)
    ];
};
const SWING_HIP = 733;
const bodySide = (p, o, opts)=>{
    const { phase = 0, expr = "neutral", mode = "march", blink = false, stomp = 1, pose = 0, stride = 1, light = DEF_LIGHT, seed = 1 } = opts;
    const Bd = BUILD[o.build ?? "adult"], skin = o.skin ?? SKIN, two = Math.PI * 2, lid = lidOf(blink);
    const H = {
        ...headBlob(seed, Bd.a, 1),
        asym: 0.12,
        rot: rad(3 + 3 * (rnd(seed, 7) - 0.5))
    };
    const W = 2 * H.a, HH = 2 * H.b, u = W / 100, sole = 975, ankY = sole - 4 * u;
    const thick = thickAngle(light), ow = 5 * u;
    const legLen = (Bd.legs + 0.12) * HH - 4 * u, l1 = legLen / 2, l2 = legLen / 2;
    const nearCol = mix(o.pants, INK, 0.55), farCol = mix(o.pants, INK, 0.75), footCol = o.boots;
    const legs = [];
    let hipY = ankY - legLen * 0.995, lean = 0, nearFwd = 0;
    if (mode === "march") {
        const S = 370 * stride, liftH = Math.max(22, 40 + 70 * (stomp - 1));
        const st = (ph)=>{
            const c = ((phase + ph) % 1 + 1) % 1;
            if (c < 0.5) {
                const s = c / 0.5;
                return {
                    x: S / 2 - S * s,
                    h: 0,
                    stance: true,
                    s
                };
            }
            const s = (c - 0.5) / 0.5;
            return {
                x: -S / 2 + S * s - S / Math.PI * Math.sin(2 * Math.PI * s),
                h: liftH * Math.sin(Math.PI * s),
                stance: false,
                s
            };
        };
        const nL = st(0), fL = st(0.5), stance = nL.stance ? nL : fL;
        const Leff = legLen * (1 - 0.035 * Math.sin(Math.PI * stance.s));
        hipY = ankY - Math.sqrt(Math.max(1, Leff * Leff - stance.x * stance.x));
        for (const [L, near] of [
            [
                fL,
                false
            ],
            [
                nL,
                true
            ]
        ])legs.push({
            ank: [
                300 + L.x,
                ankY - L.h
            ],
            pitch: L.stance ? 0 : rad(35 * Math.sin(Math.PI * L.s) * (1 - 1.6 * L.s)),
            near
        });
        lean = 4 + 3 * Math.cos(2 * two * phase);
        nearFwd = nL.x / (S / 2);
    } else if (mode === "push") {
        hipY = ankY - 0.87 * legLen;
        legs.push({
            ank: [
                300 - 0.5 * legLen,
                ankY
            ],
            pitch: rad(-8),
            near: false
        }, {
            ank: [
                300 + 0.32 * legLen,
                ankY
            ],
            pitch: 0,
            near: true
        });
        lean = 14 * pose;
    } else if (mode === "swing") {
        hipY = SWING_HIP;
        const a = rad(60 * pose);
        for (const [dx, near] of [
            [
                -6,
                false
            ],
            [
                0,
                true
            ]
        ]){
            const knee = [
                300 + l1 * 0.98 + dx * u,
                hipY + 6 * u
            ];
            legs.push({
                ank: [
                    knee[0] + l2 * Math.sin(a),
                    knee[1] + l2 * Math.cos(a)
                ],
                pitch: -a * 0.5,
                near
            });
        }
    } else {
        legs.push({
            ank: [
                300 - 4 * u,
                ankY
            ],
            pitch: 0,
            near: false
        }, {
            ank: [
                300 + 4 * u,
                ankY
            ],
            pitch: 0,
            near: true
        });
    }
    const torsoBot = hipY + 0.12 * HH, chin = torsoBot - Bd.torso * HH, hc = chin - H.b, crown = hc - H.b, hip = [
        300,
        hipY
    ];
    p.rot = null;
    for (const L of legs){
        const knee = mode === "swing" ? [
            300 + l1 * 0.98 + (L.near ? 0 : -6 * u),
            hipY + 6 * u
        ] : ik(hip, L.ank, l1, l2);
        const hp0 = [
            300 + (L.near ? 0 : -5 * u),
            hipY
        ];
        p.stroke([
            hp0,
            knee,
            L.ank
        ], 5.8 * u, L.near ? nearCol : farCol);
        const c = Math.cos(L.pitch), s = Math.sin(L.pitch);
        footStroke(p, [
            L.ank[0] - 3 * u * c,
            L.ank[1] - 3 * u * s
        ], [
            L.ank[0] + 13 * u * c,
            L.ank[1] + 13 * u * s + 0.5 * u
        ], 7.5 * u, L.near ? footCol : footCol === INK ? INK : shade(footCol, 0.82));
    }
    p.rot = lean ? [
        rad(lean),
        300,
        hipY
    ] : null;
    const T = {
        a: (o.build === "stout" ? 0.36 : 0.31) * W,
        b: 0.5 * (torsoBot - (chin - 0.25 * HH)),
        nTop: 2.2,
        nBot: 2.5,
        egg: 0.1,
        asym: 0.06,
        rot: 0,
        noise: 0.006,
        seed: seed + 7
    };
    const tcx = 300 + 2 * u, tcy = torsoBot - T.b, tp = blobPts(tcx, tcy, T);
    const armCol = mix(o.jacket, INK, 0.5), farArm = mix(o.jacket, INK, 0.68);
    const S = [
        tcx + 0.05 * T.a,
        chin + 0.14 * HH
    ], aLen = 0.95 * HH;
    const swingArm = (ang)=>{
        const e = [
            S[0] + Math.sin(ang) * aLen * 0.5,
            S[1] + Math.cos(ang) * aLen * 0.5
        ], a2 = ang + rad(16) * Math.sign(ang || 1);
        return [
            S,
            e,
            [
                e[0] + Math.sin(a2) * aLen * 0.5,
                e[1] + Math.cos(a2) * aLen * 0.5
            ]
        ];
    };
    const rifle = !!o.rifle && (mode === "march" || mode === "stand");
    const B0 = [
        tcx + 0.72 * T.a,
        chin + 0.58 * HH
    ], B1 = [
        tcx - 0.95 * T.a - 22 * u,
        crown - 0.4 * HH
    ];
    let near, far;
    if (mode === "swing") {
        near = [
            S,
            [
                S[0] + 12 * u,
                S[1] - 0.16 * HH
            ],
            [
                300 + 6 * u,
                chin - 0.3 * HH
            ]
        ];
        far = [
            S,
            [
                S[0] + 8 * u,
                S[1] - 0.18 * HH
            ],
            [
                300 + 2 * u,
                chin - 0.36 * HH
            ]
        ];
    } else if (mode === "push") {
        const reach = 0.55 * HH + 0.45 * HH * pose;
        let hN = [
            S[0] + reach,
            S[1] + 0.06 * HH
        ];
        if (opts.hand) {
            const th = -rad(lean), dx = opts.hand[0] - 300, dy = opts.hand[1] - hipY;
            const tg = [
                300 + dx * Math.cos(th) - dy * Math.sin(th),
                hipY + dx * Math.sin(th) + dy * Math.cos(th)
            ];
            hN = [
                hN[0] + (tg[0] - hN[0]) * pose,
                hN[1] + (tg[1] - hN[1]) * pose
            ];
        }
        near = [
            S,
            [
                (S[0] + hN[0]) / 2,
                (S[1] + hN[1]) / 2 + 0.06 * HH
            ],
            hN
        ];
        far = [
            S,
            [
                (S[0] + hN[0]) / 2 - 4 * u,
                (S[1] + hN[1]) / 2 - 0.02 * HH
            ],
            [
                hN[0] - 6 * u,
                hN[1] - 0.08 * HH
            ]
        ];
    } else if (rifle) {
        near = [
            S,
            [
                S[0] - 4 * u,
                S[1] + 0.42 * HH
            ],
            B0
        ];
        far = mode === "march" ? swingArm(rad(30) * nearFwd) : swingArm(0);
    } else {
        near = swingArm(rad(-30) * nearFwd);
        far = mode === "march" ? swingArm(rad(30) * nearFwd) : null;
    }
    if (far) {
        p.stroke(curve(far[0], far[1], far[2]), 5.2 * u, farArm);
        p.dot(far[2][0], far[2][1], 5.5 * u);
    }
    p.gradFill(tp, o.jacket, mul(o.jacket, SH_CLOTH), light);
    p.clip(tp, ()=>{
        if (o.belt) p.band([
            [
                tcx - 0.65 * T.a,
                chin - 0.05 * HH
            ],
            [
                tcx + 0.75 * T.a,
                torsoBot - 0.1 * HH
            ]
        ], o.belt, 5.5 * u, 1.8 * u);
        if (o.sash) p.band([
            [
                tcx - 1.3 * T.a,
                torsoBot - 0.32 * HH
            ],
            [
                tcx + 1.3 * T.a,
                torsoBot - 0.32 * HH
            ]
        ], o.sash, 0.13 * HH, 1.8 * u);
        if (!o.dress) for(let i = 0; i < 3; i++){
            const y = chin + 0.16 * HH + i * 0.24 * HH;
            p.dot(tcx + 0.8 * T.a, y, 3 * u, INK);
            p.dot(tcx + 0.8 * T.a, y, 2.2 * u, o.buttons ?? shade(o.jacket, 0.7));
        }
    });
    p.inkRing(tp, ow, thick);
    if (rifle) {
        p.band([
            B0,
            B1
        ], "#7a4b2a", 5 * u, 1.5 * u, "round");
        p.band([
            lerp2(B0, B1, 0.6),
            B1
        ], "#8d949c", 2.4 * u, 1.2 * u, "round");
    }
    p.stroke(curve(near[0], near[1], near[2]), 5.2 * u, armCol);
    p.dot(near[2][0], near[2][1], 5.5 * u);
    const hx = 300 + 4 * u;
    hatBehind(p, o, H, hx, hc, light, thick, ow, true);
    const hp = blobPts(hx, hc, H);
    p.shadedFill(hp, skin, mul(skin, SH_SKIN), light, H.a);
    p.inkRing(hp, ow, thick);
    hatOn(p, o, hp, H, hx, hc, light, seed, 1, true);
    const brim = !!o.hat && o.hat !== "hair" && o.hat !== "bonnet" && o.hat !== "cap";
    faceSide(p, hx, hc, W, expr, lid, brim, skin, o.moustache, o.build === "stout");
    p.rot = null;
};
const swingKid = (p, o, kick, expr, light = DEF_LIGHT, blink = 0)=>{
    const rope = 1830, k = 1.1, HH = 2 * headBlob(5, BUILD[o.build ?? "adult"].a, 1).b;
    const seat = rope + 18, x0 = 150, x1 = 550;
    p.line([
        [
            350,
            20
        ],
        [
            x0 + 16,
            seat + 4
        ]
    ], "#a07a4c", 10);
    p.poly(rrect(x0, seat, x1, seat + 36, 10), "#b5653f", 9);
    const g = p.g;
    g.save();
    g.translate(350 - 300 * k, rope + 18 - (SWING_HIP + 0.12 * HH) * k);
    g.scale(k, k);
    bodySide(new Pen(g), o, {
        expr,
        mode: "swing",
        pose: kick,
        light,
        seed: 5,
        blink
    });
    g.restore();
    p.line([
        [
            350,
            20
        ],
        [
            x1 - 16,
            seat + 4
        ]
    ], "#a07a4c", 10);
};
const fxNote = (p, kind, col = "#1f2a44")=>{
    p.ell(70, 200, 46, 34, col, 8, 0, 360, -20);
    p.stroke([
        [
            110,
            190
        ],
        [
            110,
            40
        ]
    ], 14);
    if (kind === 0) p.poly([
        [
            110,
            40
        ],
        [
            170,
            70
        ],
        [
            170,
            110
        ],
        [
            110,
            82
        ]
    ], col, 8);
    else {
        p.ell(150, 170, 40, 30, col, 8, 0, 360, -20);
        p.stroke([
            [
                186,
                160
            ],
            [
                186,
                20
            ]
        ], 14);
        p.poly([
            [
                110,
                40
            ],
            [
                186,
                20
            ],
            [
                186,
                50
            ],
            [
                110,
                70
            ]
        ], col, 8);
    }
};
const fxBurst = (p, t, col = "#fff3b0", rays = 10, r0 = 40, r1 = 230)=>{
    const c = 250, e = 1 - (1 - t) ** 3;
    for(let i = 0; i < rays; i++){
        const a = rad(i * 360 / rays + 7 * (i % 2)), ra = r0 + (r1 - r0) * e * (0.75 + 0.25 * (i % 2));
        p.poly([
            [
                c + r0 * 0.5 * Math.cos(a + 0.18),
                c + r0 * 0.5 * Math.sin(a + 0.18)
            ],
            [
                c + ra * Math.cos(a),
                c + ra * Math.sin(a)
            ],
            [
                c + r0 * 0.5 * Math.cos(a - 0.18),
                c + r0 * 0.5 * Math.sin(a - 0.18)
            ]
        ], col, Math.max(3, 8 * (1 - t)));
    }
    if (t < 0.5) p.ell(c, c, r0 * (1.4 - t), r0 * (1.4 - t), WHITE, 8);
};
const fxSplash = (p, t)=>{
    const c = 400, size = 800, rise = Math.sin(Math.min(1, t * 1.3) * Math.PI);
    const blue = "#bfe8ff", deep = "#6cc0f0";
    if (rise > 0.02) {
        const pts = [];
        for(let i = 0; i < 19; i++){
            const h = (i % 2 ? 260 : 130) * rise * (0.7 + 0.3 * Math.sin(i * 1.7));
            pts.push([
                c - 330 + 660 * i / 18,
                size - 120 - h
            ]);
        }
        p.poly([
            ...pts,
            [
                c + 330,
                size - 90
            ],
            [
                c - 330,
                size - 90
            ]
        ], blue, 10);
        p.ell(c, size - 100, 360, 46, deep, 10);
    }
    for(let i = 0; i < 8; i++){
        const a = rad(200 + i * 18), d = 120 + 380 * t, y = size - 160 + d * Math.sin(a) + 520 * t * t, r = 26 * (1 - t) + 6;
        if (t > 0.08 && y < size - 40) p.ell(c + d * Math.cos(a), y, r, r * 1.25, blue, 7);
    }
};
const fxPuff = (p, t)=>{
    for(let i = 0; i < 5; i++){
        const a = rad(160 + i * 55), d = 40 + 70 * t, r = (34 + 20 * (i % 2)) * (1 - 0.6 * t);
        p.ell(150 + d * Math.cos(a), 180 + d * 0.45 * Math.sin(a), r, r * 0.8, `rgba(238,225,205,${(1 - t).toFixed(3)})`, 0);
    }
};
const fxStars = (p, t)=>{
    for(let i = 0; i < 4; i++){
        const a = t * Math.PI * 2 + i * Math.PI / 2, x = 210 + 150 * Math.cos(a), y = 110 + 40 * Math.sin(a), pts = [];
        for(let k = 0; k < 10; k++){
            const r = k % 2 ? 14 : 34, b = rad(k * 36 - 90);
            pts.push([
                x + r * Math.cos(b),
                y + r * Math.sin(b)
            ]);
        }
        p.poly(pts, "#ffd84a", 6);
    }
};
const fxCreak = (p, t)=>{
    const j = 6 * Math.sin(t * 40);
    for (const a of [
        -30,
        0,
        30
    ]){
        const b = rad(a - 90);
        p.stroke([
            [
                150 + 70 * Math.cos(b) + j,
                230 + 70 * Math.sin(b)
            ],
            [
                150 + 100 * Math.cos(b) + 10 + j,
                230 + 100 * Math.sin(b)
            ],
            [
                150 + 130 * Math.cos(b) + j,
                230 + 130 * Math.sin(b)
            ]
        ], 10);
    }
};
const fxRing = (p, t)=>{
    const g = p.g;
    for(let k = 0; k < 3; k++){
        const u = t - k * 0.22;
        if (u <= 0 || u >= 1) continue;
        g.beginPath();
        g.ellipse(300, 300, 60 + 230 * u, 60 + 230 * u, 0, 0, Math.PI * 2);
        g.strokeStyle = k === 0 ? "#f6fcff" : "#cfe8fa";
        g.lineWidth = 9 * (1 - u) + 3;
        g.stroke();
    }
};
const fxSign = (p)=>{
    const g = p.g, RED = "#d42f2f";
    p.poly(rrect(14, 14, 686, 506, 40), "#f6ecd2", 0);
    p.poly(rrect(14, 14, 686, 506, 40), null, 14);
    p.poly(rrect(70, 352, 630, 384, 8), "#8a5a3a", 9);
    g.beginPath();
    g.moveTo(112, 470);
    g.quadraticCurveTo(350, 300, 588, 470);
    g.strokeStyle = INK;
    g.lineWidth = 16;
    g.lineCap = "round";
    g.stroke();
    for (const x of [
        88,
        612
    ])p.poly(rrect(x - 16, 384, x + 16, 470, 4), "#8a5a3a", 9);
    for (const x of [
        150,
        278,
        406,
        534
    ]){
        p.poly(rrect(x - 30, 150, x + 30, 214, 14), "#357650", 9);
        p.stroke([
            [
                x - 8,
                210
            ],
            [
                x + 34,
                262
            ],
            [
                x + 46,
                338
            ]
        ], 15, INK);
        p.stroke([
            [
                x + 6,
                210
            ],
            [
                x - 12,
                274
            ],
            [
                x - 36,
                336
            ]
        ], 15, INK);
        p.poly(rrect(x + 30, 330, x + 74, 350, 9), INK, 0);
        p.poly(rrect(x - 52, 328, x - 8, 348, 9), INK, 0);
    }
    for (const [a, b] of [
        [
            [
                96,
                70
            ],
            [
                604,
                452
            ]
        ],
        [
            [
                604,
                70
            ],
            [
                96,
                452
            ]
        ]
    ]){
        p.stroke([
            a,
            b
        ], 58, "#ffffff");
        p.stroke([
            a,
            b
        ], 42, RED);
    }
};
const fxCloud = (p, seed)=>{
    const blobs = [
        [
            150,
            190,
            80
        ],
        [
            250,
            150,
            105
        ],
        [
            360,
            160,
            95
        ],
        [
            450,
            195,
            70
        ],
        [
            300,
            210,
            90
        ]
    ];
    for (const [x, y, r] of blobs)p.ell(x + seed * 37 % 20 - 10, y, r, r * 0.8, "#ffffff", 0);
    p.ell(300, 235, 230, 40, "#ffffff", 0);
};
const fxShadow = (p, col)=>{
    const g = p.g;
    g.fillStyle = WHITE;
    g.fillRect(0, 0, 128, 256);
    g.save();
    g.filter = "blur(9px)";
    const lg = g.createLinearGradient(0, 205, 0, 22);
    lg.addColorStop(0, mix(col, WHITE, 0.08));
    lg.addColorStop(0.55, mix(col, WHITE, 0.3));
    lg.addColorStop(1, mix(col, WHITE, 0.85));
    g.fillStyle = lg;
    g.beginPath();
    g.moveTo(40, 205);
    g.bezierCurveTo(36, 120, 46, 50, 64, 30);
    g.bezierCurveTo(82, 50, 92, 120, 88, 205);
    g.closePath();
    g.fill();
    g.fillStyle = col;
    g.beginPath();
    g.ellipse(64, 205, 30, 17, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();
};
const fxContact = (p, col)=>{
    const g = p.g;
    g.fillStyle = WHITE;
    g.fillRect(0, 0, 128, 128);
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    for (const [r, k] of [
        [
            0,
            0
        ],
        [
            0.32,
            0.02
        ],
        [
            0.5,
            0.22
        ],
        [
            0.66,
            0.58
        ],
        [
            0.82,
            0.88
        ],
        [
            1,
            1
        ]
    ])gr.addColorStop(r, mix(col, WHITE, k));
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
};
const fxPlank = (p)=>{
    p.poly(rrect(14, 30, 306, 78, 10), "#a8744a", 9);
    p.line([
        [
            40,
            46
        ],
        [
            150,
            44
        ],
        [
            270,
            50
        ]
    ], "#7d5234", 4);
    p.line([
        [
            60,
            62
        ],
        [
            200,
            64
        ],
        [
            284,
            60
        ]
    ], "#7d5234", 4);
    p.dot(36, 54, 5, INK);
    p.dot(284, 54, 5, INK);
};
const fxDrum = (p)=>{
    p.poly(rrect(40, 70, 220, 190, 16), "#f1ece0", 9);
    p.poly(rrect(32, 58, 228, 86, 12), "#c9373a", 8);
    p.poly(rrect(32, 176, 228, 204, 12), "#c9373a", 8);
    p.line([
        [
            52,
            88
        ],
        [
            82,
            172
        ],
        [
            112,
            88
        ],
        [
            142,
            172
        ],
        [
            172,
            88
        ],
        [
            202,
            172
        ]
    ], INK, 6);
    p.ell(130, 58, 98, 18, "#f7f3ea", 8);
};
const fxBlob = (p, col)=>{
    const g = p.g;
    g.fillStyle = WHITE;
    g.fillRect(0, 0, 128, 128);
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    for (const [r, k] of [
        [
            0,
            0
        ],
        [
            0.5,
            0.04
        ],
        [
            0.64,
            0.18
        ],
        [
            0.76,
            0.42
        ],
        [
            0.87,
            0.72
        ],
        [
            0.95,
            0.92
        ],
        [
            1,
            1
        ]
    ])gr.addColorStop(r, mix(col, WHITE, k));
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
};

// ---------------- Ricks Clips style character renderer — LOCKED STYLE (matched to Ricks Clips frames) ----------------
// White round head (slightly wider than tall), THICK near-black brown brush outline heavier at the bottom (~6% of head width),
// pear-shaped pill body with clothes painted on, chunky brown limbs with small dark hands, small dark shoe ovals,
// big expressive face: dark oval / dash / ring / half-lid / >< eyes, thick arched brows high on the forehead,
// wide dark D-grin with a white tooth row, heavy frowns. Hats sit on the crown so the brows always show.
// Units: head radius = 100. Origin = between the feet on the ground (0, 0); pose "sit" origin = the seat. Up is negative y.
// Usage: rick(ctx2d, outfitObject, { pose, expr, look, L, R, propL, propR, headTilt }) after ctx.translate(x, y) + ctx.scale(s, s).

const LINE = "#2c1c27", HEAD = "#f8f6f2", HEAD_SH = "#dcd4e0", LW = 6;
const D2R = Math.PI / 180;
const mulc = (hex, k) => { const n = parseInt(hex.slice(1), 16), c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v, i) => Math.max(0, Math.min(255, Math.round(v * (Array.isArray(k) ? k[i] : k))))); return "#" + c.map((v) => v.toString(16).padStart(2, "0")).join(""); };

// path helpers
const P = (g, pts, close = true) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); if (close) g.closePath(); };
const fillLine = (g, fill, lw = LW, col = LINE) => { if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = col; g.lineJoin = "round"; g.lineCap = "round"; g.stroke(); } };
const ell = (g, x, y, rx, ry, fill, lw = LW, rot = 0) => { g.beginPath(); g.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, Math.PI * 2); fillLine(g, fill, lw); };
const line = (g, pts, lw = LW, col = LINE) => { P(g, pts, false); g.lineWidth = lw; g.strokeStyle = col; g.lineCap = "round"; g.lineJoin = "round"; g.stroke(); };
const qc = (a, c, b, n = 14) => { const o = []; for (let i = 0; i <= n; i++) { const t = i / n, s = 1 - t; o.push([s * s * a[0] + 2 * s * t * c[0] + t * t * b[0], s * s * a[1] + 2 * s * t * c[1] + t * t * b[1]]); } return o; };
const sup = (cx, cy, rx, ry, nT = 2.6, nB = 2.6, n = 64) => { const o = []; for (let i = 0; i < n; i++) { const t = i / n * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), e = 2 / (s < 0 ? nT : nB); o.push([cx + rx * Math.sign(c) * Math.abs(c) ** e, cy + ry * Math.sign(s) * Math.abs(s) ** e]); } return o; };
const clip = (g, pts, fn) => { g.save(); P(g, pts); g.clip(); fn(); g.restore(); };
const softShade = (g, pts, cx, cy, r, base, sh) => { const gr = g.createRadialGradient(cx - 0.35 * r, cy - 0.4 * r, 0.1 * r, cx, cy, 1.25 * r); gr.addColorStop(0, base); gr.addColorStop(0.62, base); gr.addColorStop(1, sh); P(g, pts); g.fillStyle = gr; g.fill(); };


const inkRing = (g, pts, w0 = 7, k = 0.6, ang = Math.PI * 0.32, col = LINE) => {
  const n = pts.length; let cx = 0, cy = 0; for (const [x, y] of pts) { cx += x / n; cy += y / n; }
  const out = [], inn = [];
  pts.forEach((q, i) => { const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n]; let nx = b[1] - a[1], ny = a[0] - b[0]; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
    const h = 0.5 * w0 * (1 + k * Math.cos(Math.atan2(q[1] - cy, q[0] - cx) - ang)) * (1 + 0.08 * Math.sin(i * 1.7));
    out.push([q[0] + nx * h, q[1] + ny * h]); inn.push([q[0] - nx * h, q[1] - ny * h]); });
  g.beginPath(); out.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); inn.reverse().forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath();
  g.fillStyle = col; g.fill("evenodd");
};
// tapered brush stroke for limbs
const limbStroke = (g, pts, w0, w1, col = LINE) => { const n = pts.length; for (let i = 0; i < n - 1; i++) { const t = i / (n - 1); line(g, [pts[i], pts[i + 1]], w0 + (w1 - w0) * t, col); } };

// ---------- HD detail helpers ----------
let HSEED = 1; const hrnd = () => ((HSEED = (HSEED * 1664525 + 1013904223) >>> 0) / 4294967296);
// hair strands + wet/gloss band, clipped to the hair shape. mode 'cap' = strands fan from the crown, 'down' = hang straight
const hairDetail = (g, pts, c, cx, cy, r = 100, mode = 'cap', gloss = 0.22) => { g.save(); P(g, pts); g.clip(); HSEED = 7 + Math.round(Math.abs(cx * 3 + cy * 5 + r));
  const dark = mulc(c, 0.45), lite = mulc(c, c === '#000000' ? 1 : 2.1);
  for (let i = 0; i < 64; i++) { const t = hrnd() * 2 - 1, w = 1.2 + hrnd() * 2.2; g.globalAlpha = 0.35 + hrnd() * 0.4;
    let a, k, b; if (mode === 'cap') { a = [cx + t * r * 0.22, cy - r * 1.12]; k = [cx + t * r * 1.05, cy - r * (0.95 + hrnd() * 0.1)]; b = [cx + t * r * 1.2, cy - r * (0.05 + hrnd() * 0.5)]; }
    else { const x = cx + t * r * 1.15; a = [x, cy - r * 0.6]; k = [x + (hrnd() - 0.5) * 30, cy + r * 0.8]; b = [x + (hrnd() - 0.5) * 40, cy + r * 3.6]; }
    line(g, qc(a, k, b, 12), w, i % 3 ? dark : lite); }
  g.globalAlpha = 1; g.globalCompositeOperation = 'screen';
  if (mode === 'cap') { line(g, qc([cx - r * 0.7, cy - r * 0.62], [cx - r * 0.1, cy - r * 1.18], [cx + r * 0.55, cy - r * 0.8]), 13, `rgba(255,255,255,${gloss * 0.5})`); line(g, qc([cx - r * 0.55, cy - r * 0.7], [cx - r * 0.1, cy - r * 1.08], [cx + r * 0.4, cy - r * 0.84]), 4, `rgba(255,255,255,${gloss})`); }
  else for (const dx of [-0.6, -0.15, 0.45]) line(g, qc([cx + dx * r, cy - r * 0.2], [cx + dx * r - 8, cy + r * 1.2], [cx + dx * r + 4, cy + r * 2.6]), 5, `rgba(200,220,255,${gloss * 0.6})`);
  g.restore(); };
// cloth tube over a limb (sleeve / trouser leg): ink edge, fabric, shade on the right, light on the left, hem
const tube = (g, pts, w, col, k = 1) => { const m = Math.max(2, Math.round((pts.length - 1) * k) + 1), q = pts.slice(0, m);
  line(g, q, w + 7, FC); line(g, q, w, col);
  g.save(); g.globalAlpha = 0.30; line(g, q.map(([x, y]) => [x + w * 0.24, y + 2]), w * 0.34, '#1e1428'); g.globalAlpha = 0.25; line(g, q.map(([x, y]) => [x - w * 0.24, y]), w * 0.2, '#ffffff');
  g.globalAlpha = 0.22; for (let i = 2; i < m - 1; i += 3) { const [x, y] = q[i]; line(g, qc([x - w * 0.4, y - 4], [x, y + 3], [x + w * 0.4, y - 2]), 2, '#1e1428'); } g.restore();
  const [x1, y1] = q[m - 1], [x0, y0] = q[m - 2], dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1, nx = -dy / l * (w / 2 + 2), ny = dx / l * (w / 2 + 2);
  line(g, [[x1 + nx, y1 + ny], [x1 - nx, y1 - ny]], 3.5, FC); };
// footwear: shoe (default/leather/sneaker), tsinelas (flip-flops), bare, float (none)
const foot = (g, x, y, s, o, w = 1) => { const k = o.feet, sk = o.limb ?? FC;
  if (k === 'float') return;
  if (k === 'tsinelas') { const c = o.shoes ?? '#3d6fb6'; ell(g, x + s * 13, y + 8, 27 * w, 6.5 * w, c, 3); line(g, [[x - s * 8, y + 12], [x + s * 36, y + 12]], 2.5, mulc(c, 0.55));
    ell(g, x + s * 11, y + 1, 18 * w, 7.5 * w, sk, 0); for (let i = 0; i < 4; i++) ell(g, x + s * (24 + i * 3), y - 1 + i * 2.2, 3, 2.6, sk, 0);
    line(g, qc([x + s * 2, y + 6], [x + s * 16, y - 7], [x + s * 26, y + 6]), 5, FC); line(g, qc([x + s * 2, y + 6], [x + s * 16, y - 7], [x + s * 26, y + 6]), 3, mulc(c, 1.3)); return; }
  if (k === 'bare') { ell(g, x + s * 12, y + 2, 19 * w, 8 * w, sk, 0); for (let i = 0; i < 4; i++) ell(g, x + s * (27 + i * 2.5), y - 1 + i * 2.4, 3.2, 2.8, sk, 0); return; }
  const c = o.shoes ?? FC; ell(g, x + s * 12, y + 1, 22 * w, 10.5 * w, c, k === 'leather' ? 3 : 0);
  line(g, [[x - s * 9, y + 9], [x + s * 33, y + 9]], 4, k === 'sneaker' ? '#f4f1ea' : mulc(c, 0.5));
  if (k === 'sneaker') { line(g, [[x + s * 6, y - 4], [x + s * 16, y - 6]], 2, '#f4f1ea'); line(g, [[x + s * 8, y - 1], [x + s * 18, y - 3]], 2, '#f4f1ea'); }
  ell(g, x + s * 20, y - 3, 7, 2.6, `rgba(255,255,255,${k === 'leather' ? 0.6 : 0.35})`, 0); };
// hands: palm + thumb nub + glint; claws = long thin fingers
const hand = (g, x, y, s, o, w = 1) => { const c = o.limb ?? FC;
  if (o.claws) { for (let i = 0; i < 4; i++) { const dx = (i - 1.5) * 5; line(g, qc([x + dx, y + 4], [x + dx * 1.6 + s * 4, y + 22], [x + dx * 1.2 - s * 2, y + 40 + (i === 1 || i === 2 ? 6 : 0)]), 3.6, c); } ell(g, x, y, 9 * w, 10 * w, c, 0); return; }
  ell(g, x, y, 10.5 * w, 10.5 * w, c, 0); ell(g, x - s * 8, y - 6, 4.6 * w, 4 * w, c, 0); ell(g, x - 3, y - 4, 3, 2, 'rgba(255,255,255,0.35)', 0); };
// ink age lines (faces stay white: these are drawing, not tint)
const ageLines = (g, cx, cy, o) => { const a = (al) => `rgba(42,26,37,${al})`, ey = cy - 10;
  if (o.wrinkles) { for (let i = 0; i < 3; i++) line(g, qc([cx - 34 + i * 4, cy - 74 + i * 10], [cx, cy - 80 + i * 10], [cx + 34 - i * 4, cy - 74 + i * 10]), 3, a(0.45));
    for (const s of [-1, 1]) { for (let i = -1; i <= 1; i++) line(g, [[cx + s * 50, ey + i * 7], [cx + s * 62, ey + i * 11]], 2.4, a(0.45)); line(g, qc([cx + s * 18, cy + 8], [cx + s * 36, cy + 26], [cx + s * 36, cy + 44]), 2.8, a(0.38)); } }
  if (o.eyebags || o.wrinkles) for (const s of [-1, 1]) line(g, qc([cx + s * 16, ey + 18], [cx + s * 27, ey + 26], [cx + s * 40, ey + 17]), 2.4, a(0.4));
  if (o.stubble) { HSEED = 11; for (let i = 0; i < 46; i++) { const t = 0.15 + hrnd() * (Math.PI - 0.3), r = 50 + hrnd() * 14; const x = cx + Math.cos(t) * r * 1.05, y = cy + 30 + Math.sin(t) * r * 0.55; if (Math.abs(x - cx) < 40 && y < cy + 46) continue; ell(g, x, y, 1.1, 1.1, a(0.2), 0); } } };
// spooky wet strand (tapered)
const strand = (g, x0, y0, x1, y1, bend, w0, c) => { const L = qc([x0 - w0 / 2, y0], [(x0 + x1) / 2 + bend - w0 / 3, (y0 + y1) / 2], [x1, y1], 14), R = qc([x1, y1], [(x0 + x1) / 2 + bend + w0 / 3, (y0 + y1) / 2], [x0 + w0 / 2, y0], 14);
  P(g, [...L, ...R]); g.fillStyle = c; g.fill(); line(g, qc([x0 - w0 * 0.15, y0 + 6], [(x0 + x1) / 2 + bend - w0 * 0.2, (y0 + y1) / 2], [x1, y1 - 10]), 1.6, 'rgba(170,190,220,0.35)'); };

// ---------- faces (measured from his close-ups; units: head radius 100) ----------
const FC = "#2a1a25";
const EYES = {
  dot: (g, x, y) => { ell(g, x, y, 8, 12.5, FC, 0); ell(g, x - 2.5, y - 5, 2.6, 3.2, "#ffffff", 0); },
  dash: (g, x, y) => line(g, [[x - 15, y], [x + 15, y]], 8, FC),
  ring: (g, x, y) => { ell(g, x, y, 18, 18, "#fff", 6); ell(g, x, y, 5.5, 5.5, FC, 0); ell(g, x - 2, y - 2.5, 1.6, 1.6, "#fff", 0); },
  half: (g, x, y, s) => { g.save(); g.beginPath(); g.rect(x - 20, y - 2, 40, 30); g.clip(); ell(g, x, y - 1, 10, 11, FC, 0); g.restore(); line(g, [[x - 13, y - 2], [x + 13, y - 2]], 6, FC); },
  smug: (g, x, y, s) => { g.save(); g.beginPath(); g.rect(x - 20, y, 40, 30); g.clip(); ell(g, x + 2, y + 1, 10, 9, FC, 0); g.restore(); line(g, qc([x - 14, y + 2], [x, y - 3], [x + 14, y + 1]), 6, FC); },
  happy: (g, x, y) => line(g, qc([x - 15, y + 5], [x, y - 11], [x + 15, y + 5]), 7.5, FC),
  wink: (g, x, y) => line(g, qc([x - 14, y - 2], [x, y + 8], [x + 14, y - 2]), 7.5, FC),
  hollow: (g, x, y, s) => { const gr = g.createRadialGradient(x, y + 2, 6, x, y + 2, 36); gr.addColorStop(0, 'rgba(30,24,44,0.7)'); gr.addColorStop(1, 'rgba(30,24,44,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(x, y + 2, 34, 40, 0, 0, 7); g.fill();
    ell(g, x, y + 2, 17, 23, '#060408', 0); ell(g, x + 3 * s, y + 5, 2.4, 2.4, '#eef3e8', 0); line(g, qc([x - 3 * s, y + 22], [x - 1 * s, y + 46], [x - 5 * s, y + 74]), 3.6, 'rgba(6,4,8,0.8)'); },
  chev: (g, x, y, s) => line(g, [[x + 13 * s, y - 10], [x - 11 * s, y], [x + 13 * s, y + 10]], 7.5, FC),
};
// brow: [innerDy, outerDy, arch] ; arched thick strokes well above the eyes
const FACES = {
  neutral:   { eyes: ["dot", "dot"],   brows: [[0, 0, 6], [0, 0, 6]],       mouth: "small" },
  grin:      { eyes: ["dot", "dot"],   brows: [[-4, -2, 9], [-4, -2, 9]],   mouth: "grin" },
  beam:      { eyes: ["dash", "dash"], brows: [[-6, -4, 9], [-6, -4, 9]],   mouth: "grin" },
  smile:     { eyes: ["dot", "dot"],   brows: [[-3, -1, 7], [-3, -1, 7]],   mouth: "smile" },
  smugsmile: { eyes: ["happy", "happy"], brows: [[-4, -2, 7], [-4, -2, 7]], mouth: "smile" },
  smirk:     { eyes: ["smug", "smug"], brows: [[3, -1, 4], [-6, -10, 8]],   mouth: "smirk" },
  sly:       { eyes: ["smug", "dot"],  brows: [[6, 0, 3], [-8, -12, 9]],    mouth: "smirk" },
  bored:     { eyes: ["dash", "dash"], brows: [[-2, 0, 7], [-2, 0, 7]],     mouth: "flat" },
  sleepy:    { eyes: ["dash", "dash"], brows: [[2, 4, 3], [2, 4, 3]],       mouth: "tiny" },
  stern:     { eyes: ["half", "half"], brows: [[8, -3, 2], [8, -3, 2]],     mouth: "frown" },
  angry:     { eyes: ["half", "half"], brows: [[12, -6, 0], [12, -6, 0]],   mouth: "tinyfrown" },
  shock:     { eyes: ["ring", "ring"], brows: [[-10, -8, 8], [-10, -8, 8]], mouth: "o" },
  nervous:   { eyes: ["ring", "ring"], brows: [[-12, 2, 4], [-12, 2, 4]],   mouth: "squiggle", sweat: true },
  think:     { eyes: ["dot", "dot"],   brows: [[-8, 0, 6], [4, -6, 6]],     mouth: "tinyfrown" },
  laugh:     { eyes: ["chev", "chev"], brows: [[-6, -4, 8], [-6, -4, 8]],   mouth: "open" },
  multo:     { eyes: ["hollow", "hollow"], brows: [[0, 0, 0], [0, 0, 0]], noBrows: true, mouth: "gape" },
  wink:      { eyes: ["wink", "dot"],  brows: [[0, -2, 7], [-6, -8, 9]],    mouth: "grin" },
};
const RMOUTH = {
  small: (g, x, y) => line(g, [[x - 9, y + 2], [x + 9, y + 2]], 6.5, FC),
  tiny: (g, x, y) => line(g, [[x - 5, y + 4], [x + 6, y + 2]], 6, FC),
  flat: (g, x, y) => line(g, [[x - 14, y + 4], [x + 14, y + 3]], 6.5, FC),
  smile: (g, x, y) => line(g, qc([x - 30, y - 6], [x, y + 18], [x + 30, y - 6]), 7, FC),
  smirk: (g, x, y) => line(g, qc([x - 22, y + 6], [x + 4, y + 12], [x + 26, y - 6]), 7, FC),
  frown: (g, x, y) => line(g, qc([x - 30, y + 18], [x, y - 12], [x + 30, y + 18]), 7.5, FC),
  tinyfrown: (g, x, y) => { P(g, [...qc([x - 12, y + 8], [x, y - 2], [x + 12, y + 8]), ...qc([x + 12, y + 8], [x, y + 4], [x - 12, y + 8])]); fillLine(g, FC, 5, FC); },
  o: (g, x, y) => ell(g, x, y + 8, 11, 13, FC, 0),
  gape: (g, x, y) => { const pts = [...qc([x - 10, y - 4], [x - 22, y + 30], [x - 3, y + 56]), ...qc([x - 3, y + 56], [x + 16, y + 36], [x + 9, y - 2]), ...qc([x + 9, y - 2], [x, y - 8], [x - 10, y - 4])]; P(g, pts); fillLine(g, '#060408', 3, FC); },
  squiggle: (g, x, y) => { const p = []; for (let i = 0; i <= 10; i++) p.push([x - 10 + i * 2, y + 6 + 2.6 * Math.sin(i * 1.6)]); line(g, p, 4.5, FC); },
  grin: (g, x, y) => { const top = qc([x - 50, y - 8], [x, y + 4], [x + 50, y - 8], 18), bot = qc([x + 50, y - 8], [x, y + 60], [x - 50, y - 8], 18);
    P(g, [...top, ...bot]); fillLine(g, FC, 0);
    g.save(); P(g, [...top, ...bot]); g.clip(); g.fillStyle = "#ffffff"; for (let i = -3; i <= 3; i++) { const tx = x + i * 13; g.fillRect(tx - 5, y - 10, 10, 14); } g.restore();
    P(g, [...top, ...bot]); fillLine(g, null, 6, FC); },
  open: (g, x, y) => { const top = qc([x - 42, y - 6], [x, y + 2], [x + 42, y - 6], 18), bot = qc([x + 42, y - 6], [x, y + 80], [x - 42, y - 6], 18);
    P(g, [...top, ...bot]); fillLine(g, FC, 0); g.save(); P(g, [...top, ...bot]); g.clip(); g.fillStyle = "#fff"; for (let i = -2; i <= 2; i++) g.fillRect(x + i * 12 - 5, y - 10, 10, 13); ell(g, x + 4, y + 34, 18, 10, "#d8566a", 0); g.restore(); P(g, [...top, ...bot]); fillLine(g, null, 6, FC); },
};
const face = (g, cx, cy, expr, look = 0, o = {}) => {
  const F = FACES[expr] ?? FACES.neutral, ey = cy - 10, ex = 27, lx = look * 8;
  [-1, 1].forEach((s, i) => {
    const ek = o.blink && !['dash', 'happy', 'chev', 'wink'].includes(F.eyes[i]) ? 'dash' : F.eyes[i];
    EYES[ek](g, cx + s * ex + lx, ey, s);
    if (!o.noBrows && !F.noBrows) { const [di, dout, arch] = F.brows[i], by = ey - 38, a = [cx + s * 12 + lx, by + di], b = [cx + s * 46 + lx, by + dout];
      line(g, qc(a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - arch], b), 7.5, o.browCol ?? FC); }
  });
  if (F.sweat) { P(g, [[cx + 62, cy - 52], [cx + 54, cy - 36], [cx + 62, cy - 28], [cx + 70, cy - 36]]); fillLine(g, "#8fd0f5", 3.5, FC); }
  const mx = cx + lx * 0.6, my = cy + 28;
  if (o.moustache) { for (const s of [-1, 1]) { P(g, [...qc([mx + s * 2, my - 12], [mx + s * 22, my - 18], [mx + s * 34, my - 2]), ...qc([mx + s * 34, my - 2], [mx + s * 38, my - 14], [mx + s * 30, my - 16]), [mx + s * 36, my - 12], ...qc([mx + s * 30, my - 6], [mx + s * 16, my - 4], [mx + s * 2, my - 4])]); fillLine(g, o.moustache, 3, FC); } }
  RMOUTH[o.talk ? (o.talk > 0.5 ? 'o' : 'small') : F.mouth](g, mx, my + (o.moustache ? 4 : 0));
  ageLines(g, cx, cy, o);
  if (o.goatee) { P(g, [[mx - 9, my + 18], [mx + 9, my + 18], [mx + 5, my + 38], [mx, my + 44], [mx - 5, my + 38]]); fillLine(g, o.goatee, 3, FC); }
};

// ---------- hats & hair ----------
const HATS = {
  cap: (g, cx, cy, o) => { const c = o.hatCol ?? "#d9433a"; g.save(); g.translate(cx, cy); g.rotate(-7 * D2R);
    const dome = [[-80, -60], ...qc([-80, -60], [-88, -132], [0, -132]), ...qc([0, -132], [88, -132], [80, -60]), ...qc([80, -60], [0, -78], [-80, -60])];
    softShade(g, dome, 0, -100, 90, c, mulc(c, 0.7)); clip(g, dome, () => { for (const dx of [-38, 0, 38]) { g.setLineDash([6, 5]); line(g, qc([dx * 0.15, -128], [dx * 1.05, -112], [dx * 1.5, -66]), 2.6, mulc(c, 1.35)); g.setLineDash([]); line(g, qc([dx * 0.15, -128], [dx * 1.05, -112], [dx * 1.5, -66]), 2, mulc(c, 0.62)); } });
    inkRing(g, dome, 9, 0.3, Math.PI * 0.5, FC); ell(g, 0, -131, 9, 6, mulc(c, 0.85), 4);
    const vis = [...qc([-70, -70], [0, -82], [78, -70]), ...qc([78, -70], [10, -40], [-70, -70])];
    softShade(g, vis, 0, -64, 70, mulc(c, 0.9), mulc(c, 0.65)); g.setLineDash([6, 5]); line(g, qc([-56, -66], [8, -52], [64, -66]), 2.4, mulc(c, 1.35)); g.setLineDash([]); inkRing(g, vis, 8, 0.3, Math.PI * 0.5, FC); g.restore(); },
  hair: (g, cx, cy, o) => { const c = o.hair ?? "#3a2a22"; const pts = [...qc([cx - 99, cy - 10], [cx - 112, cy - 120], [cx - 10, cy - 116]), ...qc([cx - 10, cy - 116], [cx + 108, cy - 118], [cx + 99, cy - 20]), ...qc([cx + 99, cy - 20], [cx + 70, cy - 64], [cx + 20, cy - 66]), ...qc([cx + 20, cy - 66], [cx - 40, cy - 48], [cx - 58, cy - 74]), ...qc([cx - 58, cy - 74], [cx - 80, cy - 40], [cx - 99, cy - 10])]; softShade(g, pts, cx, cy - 70, 100, c, mulc(c, 0.7)); hairDetail(g, pts, c, cx, cy, 100, 'cap'); P(g, pts); fillLine(g, null); },
  fedora: (g, cx, cy, o) => { const c = o.hatCol ?? "#3e3943", b = o.band ?? "#7c2630"; g.save(); g.translate(cx, cy - 18); g.rotate(-6 * D2R); const cr = [[-92, -48], ...qc([-92, -48], [-96, -150], [-60, -150]), ...qc([-60, -150], [0, -134], [60, -150]), ...qc([60, -150], [96, -150], [92, -48])]; softShade(g, cr, 0, -100, 100, c, mulc(c, 0.7)); clip(g, cr, () => { g.fillStyle = b; g.fillRect(-120, -82, 240, 30); line(g, [[-120, -82], [120, -82]], 2.5); }); P(g, cr); fillLine(g, null); line(g, qc([-40, -136], [0, -124], [40, -136]), 3, mulc(c, 0.6)); const br = [...qc([-150, -44], [0, -70], [150, -50]), ...qc([150, -50], [0, -14], [-150, -44])]; softShade(g, br, 0, -40, 150, mulc(c, 1.05), mulc(c, 0.72)); P(g, br); fillLine(g, null); g.restore(); },
  hardhat: (g, cx, cy, o) => { const c = o.hatCol ?? "#f5c02e"; const d = [[cx - 102, cy - 30], ...qc([cx - 102, cy - 30], [cx - 104, cy - 140], [cx, cy - 138]), ...qc([cx, cy - 138], [cx + 104, cy - 140], [cx + 102, cy - 30])]; softShade(g, d, cx, cy - 90, 100, c, mulc(c, [0.8, 0.7, 0.55])); clip(g, d, () => { g.fillStyle = mulc(c, [1.04, 1.02, 0.86]); g.fillRect(cx - 14, cy - 150, 28, 130); }); P(g, d); fillLine(g, null); P(g, [[cx - 122, cy - 32], [cx + 122, cy - 32], [cx + 116, cy - 16], [cx - 116, cy - 16]]); fillLine(g, mulc(c, 0.9)); },
  straw: (g, cx, cy, o) => { const c = "#e9c86f"; const br = sup(cx, cy - 40, 172, 30, 2, 2); softShade(g, br, cx, cy - 40, 170, c, mulc(c, [0.8, 0.72, 0.6])); clip(g, br, () => { for (let i = -10; i <= 10; i++) line(g, [[cx + i * 18, cy - 70], [cx + i * 22, cy - 10]], 1.6, "#c99b42"); }); P(g, br); fillLine(g, null); const cr = [[cx - 82, cy - 46], ...qc([cx - 82, cy - 46], [cx - 84, cy - 132], [cx, cy - 130]), ...qc([cx, cy - 130], [cx + 84, cy - 132], [cx + 82, cy - 46])]; softShade(g, cr, cx, cy - 90, 90, c, mulc(c, [0.8, 0.72, 0.6])); clip(g, cr, () => { g.fillStyle = "#c0392b"; g.fillRect(cx - 100, cy - 78, 200, 22); }); P(g, cr); fillLine(g, null); },
  pilot: (g, cx, cy, o) => { const c = "#28324f"; const top = [[cx - 92, cy - 40], [cx - 118, cy - 112], ...qc([cx - 118, cy - 112], [cx, cy - 140], [cx + 118, cy - 112]), [cx + 92, cy - 40]]; softShade(g, top, cx, cy - 90, 110, c, mulc(c, 0.7)); P(g, top); fillLine(g, null); P(g, [[cx - 94, cy - 64], [cx + 94, cy - 64], [cx + 92, cy - 40], [cx - 92, cy - 40]]); fillLine(g, "#1a2238"); line(g, [[cx - 90, cy - 58], [cx + 90, cy - 58]], 3.5, "#e5c158"); P(g, [...qc([cx - 80, cy - 42], [cx, cy - 52], [cx + 80, cy - 42]), ...qc([cx + 80, cy - 42], [cx, cy - 14], [cx - 80, cy - 42])]); fillLine(g, "#14182a"); ell(g, cx, cy - 92, 10, 10, "#e5c158", 3); for (const s of [-1, 1]) { P(g, [[cx + s * 8, cy - 96], [cx + s * 40, cy - 104], [cx + s * 34, cy - 88], [cx + s * 8, cy - 86]]); fillLine(g, "#e5c158", 2.5); } },
  beanie: (g, cx, cy, o) => { const c = o.hatCol ?? "#c0392b"; const d = [[cx - 101, cy - 34], ...qc([cx - 101, cy - 34], [cx - 104, cy - 150], [cx, cy - 146]), ...qc([cx, cy - 146], [cx + 104, cy - 150], [cx + 101, cy - 34])]; softShade(g, d, cx, cy - 90, 100, c, mulc(c, 0.7)); clip(g, d, () => { for (let i = -6; i <= 6; i++) line(g, [[cx + i * 16, cy - 40], [cx + i * 13, cy - 150]], 2, mulc(c, 0.8)); }); P(g, d); fillLine(g, null); P(g, sup(cx, cy - 40, 106, 20, 2.2, 2.2)); fillLine(g, mulc(c, 0.88)); ell(g, cx, cy - 152, 18, 16, mulc(c, 1.15)); },
  tophat: (g, cx, cy, o) => { const c = "#24222a"; P(g, [[cx - 68, cy - 70], [cx - 74, cy - 230], [cx + 74, cy - 230], [cx + 68, cy - 70]]); fillLine(g, c); g.fillStyle = "#7c2630"; g.fillRect(cx - 69, cy - 104, 138, 26); line(g, [[cx - 69, cy - 104], [cx + 69, cy - 104]], 2.5); line(g, [[cx - 69, cy - 78], [cx + 69, cy - 78]], 2.5); P(g, sup(cx, cy - 70, 112, 16, 2, 2)); fillLine(g, c); line(g, [[cx - 50, cy - 210], [cx - 46, cy - 120]], 5, "#4a4752"); },
  laurel: (g, cx, cy) => { for (const s of [-1, 1]) for (let i = 0; i < 7; i++) { const a = (205 + i * 20) * D2R, x = cx + s * -Math.cos(a) * 98, y = cy - 20 + Math.sin(a) * 92; ell(g, x, y, 15, 7, i % 2 ? "#79a53e" : "#5f8a30", 2.6, s * (0.7 + i * 0.3)); } },
  bald: (g, cx, cy, o) => { for (const s of [-1, 1]) ell(g, cx + s * 94, cy - 6, 20, 30, o.hair ?? "#f2f0ea", 3.5); },
  bun: (g, cx, cy, o) => { HATS.hair(g, cx, cy, o); },
  long: (g, cx, cy, o) => { HATS.hair(g, cx, cy, o); },
  pigtails: (g, cx, cy, o) => { HATS.hair(g, cx, cy, o); },
  curly: (g, cx, cy, o) => { const c = o.hair ?? "#1e1714"; for (let i = 0; i < 9; i++) { const a = (195 + i * 19) * D2R; const x = cx + Math.cos(a) * 92, y = cy - 30 + Math.sin(a) * 86; ell(g, x, y, 30, 28, i % 2 ? c : mulc(c, 1.2), 3.5); g.beginPath(); g.arc(x - 2, y + 2, 13, 3.6, 6.4); g.strokeStyle = mulc(c, 2.2); g.lineWidth = 2.6; g.stroke(); g.beginPath(); g.arc(x + 4, y + 6, 7, 0.2, 2.6); g.strokeStyle = 'rgba(0,0,0,0.35)'; g.stroke(); } },
  ghost: (g, cx, cy, o) => { const c = o.hair ?? "#0c0a10"; HATS.hair(g, cx, cy, { ...o, hair: c });
    for (const [x0, x1, y1, bend, w] of [[-80, -94, 160, -6, 30], [-56, -60, 176, 8, 26], [-34, -40, 120, -4, 16], [72, 88, 150, 8, 22], [90, 102, 116, -4, 18]]) strand(g, cx + x0, cy - 92, cx + x1, cy + y1, bend, w, c); },
  spiky: (g, cx, cy, o) => { const c = o.hair ?? "#f2f0ea", pts = []; for (let i = 0; i <= 12; i++) { const a = (188 + i * 164 / 12) * D2R, r = i % 2 ? 100 : 140; pts.push([cx + Math.cos(a) * r, cy - 22 + Math.sin(a) * r * 0.95]); } softShade(g, pts, cx, cy - 80, 120, c, mulc(c, 0.8)); P(g, pts); fillLine(g, null); },
};
const HAIR_BEHIND = {
  bun: (g, cx, cy, o) => { const c = o.hair ?? "#2b211c"; ell(g, cx + 10, cy - 116, 40, 34, c); for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(cx + 10, cy - 116, 12 + i * 6, 3.4 + i * 0.3, 5.6 + i * 0.4); g.strokeStyle = i % 2 ? mulc(c, 2.2) : 'rgba(0,0,0,0.4)'; g.lineWidth = 2.2; g.stroke(); } },
  long: (g, cx, cy, o) => { const c = o.hair ?? "#6b4226", pts = sup(cx, cy + 40, 110, 128, 2.2, 3); softShade(g, pts, cx, cy, 130, c, mulc(c, 0.7)); hairDetail(g, pts, c, cx, cy - 20, 100, 'down', 0.18); P(g, pts); fillLine(g, null); },
  pigtails: (g, cx, cy, o) => { for (const s of [-1, 1]) { ell(g, cx + s * 118, cy + 6, 30, 46, o.hair ?? "#5a3b2a", LW, s * -0.4); ell(g, cx + s * 96, cy - 30, 9, 9, "#e2453c", 3); } },
  ghost: (g, cx, cy, o) => { const c = o.hair ?? "#0c0a10", pts = [...qc([cx - 98, cy - 60], [cx - 124, cy + 100], [cx - 106, cy + 250])]; for (let i = 0; i <= 14; i++) pts.push([cx - 106 + i * 212 / 14, cy + 250 + (i % 2 ? -30 : 8) + (i % 3) * 7]); pts.push(...qc([cx + 106, cy + 250], [cx + 124, cy + 100], [cx + 98, cy - 60]));
    softShade(g, pts, cx, cy + 80, 200, c, '#000000'); hairDetail(g, pts, '#2a2833', cx, cy, 100, 'down', 0.35); P(g, pts); fillLine(g, null, 5, FC); },
  curly: (g, cx, cy, o) => { const c = o.hair ?? "#1e1714"; for (let i = 0; i < 12; i++) { const a = (150 + i * 22) * D2R; ell(g, cx + Math.cos(a) * 108, cy - 10 + Math.sin(a) * 100, 36, 34, c, 3.5); } },
};

// ---------- clothes painted on the pill body ----------
const OUTFIT = {
  overalls: (g, b, o) => { const sl = o.top ?? "#f2b733"; for (const sd of [-1, 1]) { P(g, sup(b.cx + sd * (b.w / 2 - 6), b.y0 + 44, 26, 40, 2, 2)); fillLine(g, mulc(sl, 0.92), 3); }
    OUTFIT._overalls(g, b, o);
    g.setLineDash([7, 6]); line(g, [[b.cx - 30, b.y0 + 72], [b.cx + 30, b.y0 + 72], [b.cx + 30, b.y0 + 116], [b.cx - 30, b.y0 + 116], [b.cx - 30, b.y0 + 72]], 2.2, "#f2c14e"); line(g, [[b.x0 - 10, b.y0 + 124], [b.x1 + 10, b.y0 + 128]], 2.2, "#f2c14e"); g.setLineDash([]);
    for (let i = 0; i < 3; i++) line(g, qc([b.cx - 40 + i * 30, b.y1 - 70], [b.cx - 36 + i * 30, b.y1 - 40], [b.cx - 42 + i * 30, b.y1 - 12]), 2.2, mulc(o.pants ?? "#5d86b8", 0.75)); },
  _overalls: (g, b, o) => { g.fillStyle = o.top ?? "#f2b733"; g.fillRect(b.x0 - 20, b.y0 - 20, b.w + 40, b.h + 40); const den = o.pants ?? "#5d86b8"; P(g, [[b.cx - 46, b.y0 + 62], [b.cx + 46, b.y0 + 62], [b.cx + 50, b.y0 + 116], [b.x1 + 20, b.y0 + 120], [b.x1 + 20, b.y1 + 20], [b.x0 - 20, b.y1 + 20], [b.x0 - 20, b.y0 + 120], [b.cx - 50, b.y0 + 116]]); fillLine(g, den, 3); for (const s of [-1, 1]) { line(g, [[b.cx + s * 40, b.y0 + 64], [b.cx + s * 52, b.y0 - 5]], 14, LINE); line(g, [[b.cx + s * 40, b.y0 + 64], [b.cx + s * 52, b.y0 - 5]], 9, den); ell(g, b.cx + s * 38, b.y0 + 70, 6, 6, "#e5c158", 2.5); } P(g, [[b.cx - 26, b.y0 + 80], [b.cx + 26, b.y0 + 80], [b.cx + 26, b.y0 + 112], [b.cx - 26, b.y0 + 112]]); fillLine(g, mulc(den, 0.92), 2.5); g.setLineDash([5, 5]); line(g, [[b.cx - 22, b.y0 + 84], [b.cx + 22, b.y0 + 84]], 1.6, "#e5c158"); g.setLineDash([]); if (o.patch) { P(g, [[b.cx - 12, b.y0 + 88], [b.cx + 12, b.y0 + 88], [b.cx + 12, b.y0 + 108], [b.cx - 12, b.y0 + 108]]); fillLine(g, o.patch, 2); } },
  suit: (g, b, o) => { const c = o.top ?? "#2b2f3d"; g.fillStyle = c; g.fillRect(b.x0 - 20, b.y0 - 20, b.w + 40, b.h + 40); P(g, [[b.cx - 30, b.y0 - 10], [b.cx + 30, b.y0 - 10], [b.cx, b.y0 + 96]]); fillLine(g, o.shirt ?? "#f6f3ee", 3); if (o.tie) { P(g, [[b.cx - 7, b.y0 + 8], [b.cx + 7, b.y0 + 8], [b.cx + 12, b.y0 + 74], [b.cx, b.y0 + 90], [b.cx - 12, b.y0 + 74]]); fillLine(g, o.tie, 3); } for (const s of [-1, 1]) { P(g, [[b.cx + s * 30, b.y0 - 10], [b.cx + s * 60, b.y0 + 4], [b.cx + s * 38, b.y0 + 44], [b.cx + s * 6, b.y0 + 110]]); fillLine(g, mulc(c, 1.15), 3); } if (o.trim) for (const s of [-1, 1]) line(g, [[b.cx + s * 31, b.y0 - 6], [b.cx + s * 5, b.y0 + 108]], 3, o.trim); ell(g, b.cx, b.y0 + 132, 4.5, 4.5, LINE, 0); ell(g, b.cx, b.y0 + 168, 4.5, 4.5, LINE, 0); },
  trench: (g, b, o) => { OUTFIT.suit(g, b, { ...o, top: o.top ?? "#c09257" }); g.fillStyle = mulc(o.top ?? "#c09257", 0.75); g.fillRect(b.x0 - 20, b.y0 + 150, b.w + 40, 16); line(g, [[b.x0 - 20, b.y0 + 150], [b.x1 + 20, b.y0 + 150]], 2.5); line(g, [[b.x0 - 20, b.y0 + 166], [b.x1 + 20, b.y0 + 166]], 2.5); for (const s of [-1, 1]) for (const k of [118, 186]) ell(g, b.cx + s * 26, b.y0 + k, 5, 5, "#4a3222", 2); },
  lab: (g, b, o) => { OUTFIT.suit(g, b, { ...o, top: "#f4f6f8", shirt: o.shirt ?? "#8dbbe4" }); P(g, [[b.cx + 22, b.y0 + 96], [b.cx + 52, b.y0 + 96], [b.cx + 52, b.y0 + 120], [b.cx + 22, b.y0 + 120]]); fillLine(g, "#e9edf1", 2.5); line(g, [[b.cx + 30, b.y0 + 86], [b.cx + 30, b.y0 + 104]], 4, "#3d6fb5"); line(g, [[b.cx + 41, b.y0 + 84], [b.cx + 41, b.y0 + 104]], 4, "#c0392b"); },
  toga: (g, b, o) => { g.fillStyle = "#f3eee2"; g.fillRect(b.x0 - 20, b.y0 - 20, b.w + 40, b.h + 40); P(g, [[b.x0 - 20, b.y0 + 4], [b.x0 + 10, b.y0 - 20], [b.x1 + 20, b.y1 - 40], [b.x1 + 20, b.y1 + 10]]); fillLine(g, o.sash ?? "#6b3c8f", 3); for (let i = 0; i < 3; i++) line(g, qc([b.x0, b.y0 + 70 + i * 40], [b.cx - 10, b.y0 + 84 + i * 40], [b.cx + 30, b.y0 + 110 + i * 40]), 2.2, "#cfc6b2"); },
  hoodie: (g, b, o) => { const c = o.top ?? "#3f8f6f"; g.fillStyle = c; g.fillRect(b.x0 - 20, b.y0 - 20, b.w + 40, b.h + 40); P(g, sup(b.cx, b.y0 + 4, 52, 20, 2, 2)); fillLine(g, mulc(c, 0.86), 3); for (const s of [-1, 1]) line(g, [[b.cx + s * 12, b.y0 + 18], [b.cx + s * 14, b.y0 + 62]], 3, "#f4f1ea"); P(g, [[b.cx - 44, b.y0 + 140], [b.cx + 44, b.y0 + 140], [b.cx + 52, b.y0 + 186], [b.cx - 52, b.y0 + 186]]); fillLine(g, mulc(c, 0.92), 3); if (o.print) ell(g, b.cx, b.y0 + 96, 20, 20, o.print, 3); },
  vest: (g, b, o) => { g.fillStyle = o.top ?? "#5c6b7a"; g.fillRect(b.x0 - 20, b.y0 - 20, b.w + 40, b.h + 40); for (const s of [-1, 1]) { P(g, [[b.cx + s * 12, b.y0 - 20], [b.cx + s * 90, b.y0 - 20], [b.cx + s * 90, b.y1 + 20], [b.cx + s * 10, b.y1 + 20]]); fillLine(g, "#ff8a1f", 3); } for (const y of [b.y0 + 100, b.y0 + 140]) { g.fillStyle = "#eef3f5"; g.fillRect(b.x0 - 20, y, b.w + 40, 12); line(g, [[b.x0 - 20, y], [b.x1 + 20, y]], 2); line(g, [[b.x0 - 20, y + 12], [b.x1 + 20, y + 12]], 2); } },
  pilot: (g, b, o) => { OUTFIT.suit(g, b, { ...o, top: "#28324f", tie: "#1a2238", trim: "#e5c158" }); for (const s of [-1, 1]) { P(g, [[b.cx + s * 40, b.y0 - 2], [b.cx + s * 74, b.y0 + 4], [b.cx + s * 72, b.y0 + 16], [b.cx + s * 40, b.y0 + 12]]); fillLine(g, "#e5c158", 2.5); } },
  school: (g, b, o) => { g.fillStyle = o.top ?? "#ffffff"; g.fillRect(b.x0 - 20, b.y0 - 20, b.w + 40, b.h + 40); for (const s of [-1, 1]) { P(g, [[b.cx, b.y0 + 4], [b.cx + s * 34, b.y0 - 6], [b.cx + s * 24, b.y0 + 22]]); fillLine(g, "#ffffff", 2.5); } if (o.tie) { P(g, [[b.cx - 7, b.y0 + 8], [b.cx + 7, b.y0 + 8], [b.cx + 11, b.y0 + 70], [b.cx, b.y0 + 84], [b.cx - 11, b.y0 + 70]]); fillLine(g, o.tie, 3); } g.fillStyle = o.pants ?? "#3b5b9a"; g.fillRect(b.x0 - 20, b.y1 - 46, b.w + 40, 80); line(g, [[b.x0 - 20, b.y1 - 46], [b.x1 + 20, b.y1 - 46]], 3); if (o.backpack) for (const s of [-1, 1]) line(g, [[b.cx + s * 50, b.y0 - 10], [b.cx + s * 56, b.y1 - 50]], 12, o.backpack); },
  tee: (g, b, o) => { g.fillStyle = o.top ?? "#4f7fb8"; g.fillRect(b.x0 - 20, b.y0 - 20, b.w + 40, b.h + 40); line(g, qc([b.cx - 26, b.y0 - 4], [b.cx, b.y0 + 20], [b.cx + 26, b.y0 - 4]), 3); g.fillStyle = o.pants ?? "#3b3f52"; g.fillRect(b.x0 - 20, b.y1 - 46, b.w + 40, 80); line(g, [[b.x0 - 20, b.y1 - 46], [b.x1 + 20, b.y1 - 46]], 3); },
};

// ---------- props (thin outline style) ----------
const PROPS = {
  pipe: (g, x, y) => { line(g, qc([x, y], [x + 22, y + 14], [x + 40, y + 14]), 9); line(g, qc([x, y], [x + 22, y + 14], [x + 40, y + 14]), 5, "#3a271c"); P(g, [[x + 34, y - 10], [x + 60, y - 10], [x + 57, y + 20], [x + 46, y + 26], [x + 37, y + 20]]); fillLine(g, "#6a3f22", 3.5); ell(g, x + 47, y - 10, 13, 4, "#ff8a3d", 3); },
  clipboard: (g, x, y) => { P(g, [[x - 28, y - 40], [x + 28, y - 40], [x + 28, y + 34], [x - 28, y + 34]]); fillLine(g, "#b07a45", 3.5); P(g, [[x - 21, y - 30], [x + 21, y - 30], [x + 21, y + 27], [x - 21, y + 27]]); fillLine(g, "#fff", 2); for (let i = 0; i < 4; i++) line(g, [[x - 14, y - 18 + i * 11], [x + 14, y - 18 + i * 11]], 2, "#8a8a9a"); },
  flask: (g, x, y) => { const f = [[x - 7, y - 40], [x + 7, y - 40], [x + 7, y - 18], [x + 26, y + 18], [x - 26, y + 18], [x - 7, y - 18]]; P(g, f); fillLine(g, "#e9f6ff", 0); clip(g, f, () => { g.fillStyle = "#55e08a"; g.fillRect(x - 30, y - 2, 60, 24); }); P(g, f); fillLine(g, null, 3.5); ell(g, x + 6, y - 54, 6, 6, "#9cf0b8", 2.5); ell(g, x - 4, y - 70, 4, 4, "#9cf0b8", 2.5); },
  pitchfork: (g, x, y) => { line(g, [[x, y + 150], [x, y - 140]], 9); line(g, [[x, y + 150], [x, y - 140]], 5, "#a8743f"); line(g, [[x - 22, y - 140], [x + 22, y - 140]], 6); for (const dx of [-22, 0, 22]) line(g, [[x + dx, y - 140], [x + dx, y - 186]], 4.5); },
  wrench: (g, x, y) => { line(g, [[x, y], [x + 10, y - 60]], 13); line(g, [[x, y], [x + 10, y - 60]], 8, "#b6bec7"); ell(g, x + 12, y - 70, 17, 17, "#b6bec7", 3.5); ell(g, x + 12, y - 82, 7, 9, "#7a4a12", 0); },
  briefcase: (g, x, y) => { P(g, [[x - 36, y + 8], [x + 36, y + 8], [x + 36, y + 56], [x - 36, y + 56]]); fillLine(g, "#5a3524", 3.5); line(g, qc([x - 12, y + 8], [x, y - 10], [x + 12, y + 8]), 4); P(g, [[x - 5, y + 20], [x + 5, y + 20], [x + 5, y + 30], [x - 5, y + 30]]); fillLine(g, "#e5c158", 2); },
  scroll: (g, x, y) => { P(g, sup(x, y, 11, 36, 4, 4)); fillLine(g, "#f2e2b8", 3); for (const s of [-1, 1]) ell(g, x, y + s * 36, 15, 6, "#d9c08a", 3); },
  phone: (g, x, y) => { P(g, sup(x, y, 12, 22, 4, 4)); fillLine(g, "#22232b", 3); P(g, sup(x, y - 1, 9, 17, 4, 4)); fillLine(g, "#7cc4ff", 0); },
  book: (g, x, y) => { P(g, [[x - 32, y - 22], [x, y - 16], [x + 32, y - 22], [x + 32, y + 22], [x, y + 28], [x - 32, y + 22]]); fillLine(g, "#fff", 3); line(g, [[x, y - 16], [x, y + 28]], 2.5); },
  magnifier: (g, x, y) => { line(g, [[x, y], [x + 20, y - 24]], 10); line(g, [[x, y], [x + 20, y - 24]], 6, "#5a3524"); ell(g, x + 34, y - 44, 22, 22, "rgba(200,235,255,0.6)", 4.5); },
  coffee: (g, x, y) => { P(g, [[x - 14, y - 20], [x + 14, y - 20], [x + 11, y + 20], [x - 11, y + 20]]); fillLine(g, "#fff", 3); g.fillStyle = "#b0784a"; g.fillRect(x - 12, y - 6, 24, 10); P(g, [[x - 17, y - 27], [x + 17, y - 27], [x + 17, y - 19], [x - 17, y - 19]]); fillLine(g, "#5a3524", 2.5); },
  coin: (g, x, y) => { ell(g, x, y, 22, 22, "#f2c14e", 3.5); ell(g, x, y, 15, 15, null, 2); },
};

// ---------- the character ----------
// o: { kid, top, pants, shoes, outfit, tie, shirt, trim, hat, hatCol, band, hair, hairStyle, glasses, beard, moustache, goatee, backpack, sash, print, patch, laurel }
// opts: { pose: "stand"|"sit", expr, look, L, R, propL, propR, lean, headTilt, flip }
// ---------- cloth finish: fabric weave, folds, bean-volume shading, rim light, head shadow (measured on Ricks torsos: lit 1.0 -> shadow 0.55-0.66, rim 0.8-0.97) ----------
const FAB = {};
const fabricPattern = (g, kind) => {
  if (FAB[kind]) return FAB[kind];
  const S = 96, cv = document.createElement('canvas'); cv.width = cv.height = S; const c = cv.getContext('2d'); let sd = 7 + kind.length * 13;
  const r = () => ((sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296);
  const ln = (x0, y0, x1, y1, w, col) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
  if (kind === 'knit') { for (let x = 0; x < S; x += 8) { ln(x + 1, 0, x + 1, S, 2.4, 'rgba(25,10,35,0.16)'); ln(x + 4.5, 0, x + 4.5, S, 2, 'rgba(255,255,255,0.10)'); }
    for (let y = 0; y < S; y += 4) for (let x = 0; x < S; x += 8) { ln(x + 1, y, x + 3, y + 2, 1, 'rgba(25,10,35,0.10)'); ln(x + 6, y, x + 4, y + 2, 1, 'rgba(25,10,35,0.10)'); } }
  else if (kind === 'denim' || kind === 'twill') { for (let k = -S; k < 2 * S; k += 4) ln(k, 0, k + S, S, 1.3, kind === 'denim' ? 'rgba(255,255,255,0.13)' : 'rgba(25,10,35,0.09)'); }
  else if (kind === 'mesh') { for (let y = 2; y < S; y += 6) for (let x = (y / 6 % 2) * 3 + 2; x < S; x += 6) { c.fillStyle = 'rgba(25,10,35,0.20)'; c.beginPath(); c.arc(x, y, 1.3, 0, 7); c.fill(); } }
  else if (kind === 'weave') { for (let y = 0; y < S; y += 3) ln(0, y + 0.5, S, y + 0.5, 0.8, 'rgba(25,10,35,0.06)'); for (let x = 0; x < S; x += 3) ln(x + 0.5, 0, x + 0.5, S, 0.8, 'rgba(255,255,255,0.07)'); }
  // slub / grain on every fabric
  for (let i = 0; i < 520; i++) { const v = r() < 0.5; c.fillStyle = v ? `rgba(25,10,35,${0.025 + 0.04 * r()})` : `rgba(255,255,255,${0.04 + 0.06 * r()})`; c.fillRect(Math.floor(r() * S), Math.floor(r() * S), 1 + (r() < 0.2 ? 2 : 0), 1); }
  return (FAB[kind] = g.createPattern(cv, 'repeat'));
};
const FABRIC_OF = { barbero: 'weave', kapa: 'satin', sando: 'mesh', elite: 'satin', daster: 'weave', apron: 'knit', tee: 'knit', hoodie: 'knit', vest: 'mesh', suit: 'twill', trench: 'twill', lab: 'weave', uniform: 'twill', pilot: 'twill', dress: 'weave', _overalls: 'denim', overalls: 'denim' };
const clothFinish = (g, b, o, bcy) => {
  const BW = b.w / 2, top = b.y0, H = b.h, kind = o.fabric ?? FABRIC_OF[o.outfit ?? 'tee'] ?? 'weave';
  g.save();
  // fabric weave
  g.fillStyle = fabricPattern(g, kind); g.translate(0, top); g.fillRect(-BW - 20, -20, 2 * BW + 40, H + 40); g.translate(0, -top);
  // satin sheen: two soft diagonal streaks
  if (kind === 'satin') { g.globalCompositeOperation = 'screen'; for (const [dx, a] of [[-0.35, 0.30], [0.25, 0.14]]) { const x = dx * BW, gr = g.createLinearGradient(x - 26, 0, x + 26, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, `rgba(255,255,255,${a})`); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.save(); g.translate(x, bcy); g.rotate(0.22); g.translate(-x, -bcy); g.fillRect(x - 30, top - 30, 60, H + 60); g.restore(); } g.globalCompositeOperation = 'source-over'; }
  // fold creases: from the arm sockets, at the waist, under the collar
  const crease = (pts, w, a) => { line(g, pts, w, `rgba(30,14,40,${a})`); };
  for (const s of [-1, 1]) { crease(qc([s * (BW - 12), top + 60], [s * (BW - 34), top + 92], [s * (BW - 30), top + 128]), 3, 0.20); crease(qc([s * (BW - 6), top + 96], [s * (BW - 24), top + 120], [s * (BW - 20), top + 150]), 2.2, 0.13);
    crease(qc([s * 18, b.y1 - 40], [s * 30, b.y1 - 26], [s * 46, b.y1 - 30]), 2.4, 0.16); }
  crease(qc([-26, top + 36], [0, top + 46], [26, top + 36]), 2.4, 0.14);
  // bean volume: soft multiply falloff away from the upper-left key
  g.globalCompositeOperation = 'multiply';
  const vr = g.createRadialGradient(-0.38 * BW, top + 0.3 * H, 0.1 * BW, -0.1 * BW, bcy, 1.25 * Math.max(BW, H / 2)); vr.addColorStop(0, '#ffffff'); vr.addColorStop(0.42, '#fbf9fc'); vr.addColorStop(0.8, '#d3ccd9'); vr.addColorStop(1, '#ada4b8');
  g.fillStyle = vr; g.fillRect(-BW - 20, top - 20, 2 * BW + 40, H + 40);
  const hz = g.createLinearGradient(-BW, 0, BW, 0); hz.addColorStop(0, '#ffffff'); hz.addColorStop(0.5, '#fdfcfe'); hz.addColorStop(1, '#c2b9cb'); g.fillStyle = hz; g.fillRect(-BW - 20, top - 20, 2 * BW + 40, H + 40);
  // head shadow on the chest
  const ao = g.createRadialGradient(4, top - 6, 4, 4, top - 6, 1.05 * BW); ao.addColorStop(0, '#9d90a6'); ao.addColorStop(0.55, '#ddd6e2'); ao.addColorStop(1, '#ffffff');
  g.fillStyle = ao; g.save(); g.translate(0, top); g.scale(1, 0.5); g.translate(0, -top); g.fillRect(-BW - 20, top - BW, 2 * BW + 40, 2 * BW); g.restore();
  // rim light just inside the shadow edge + soft lit-shoulder highlight
  g.globalCompositeOperation = 'screen';
  const rim = g.createLinearGradient(0.58 * BW, 0, 1.02 * BW, 0); rim.addColorStop(0, 'rgba(255,246,236,0)'); rim.addColorStop(0.72, 'rgba(255,246,236,0.30)'); rim.addColorStop(1, 'rgba(255,246,236,0)');
  g.fillStyle = rim; g.fillRect(-BW - 20, top + 0.25 * H, 2 * BW + 40, 0.75 * H + 20);
  const hl = g.createRadialGradient(-0.5 * BW, top + 0.22 * H, 2, -0.5 * BW, top + 0.22 * H, 0.75 * BW); hl.addColorStop(0, 'rgba(255,255,255,0.20)'); hl.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = hl; g.fillRect(-BW - 20, top - 20, 2 * BW + 40, H + 40);
  g.restore();
};
const rickBody = (g, o, opts = {}) => {
  const { pose = "stand", expr = "neutral", look = 0, L = "hang", R = "hang", propL = null, propR = null, headTilt = 0, weight = 1 } = opts;
  const kid = !!o.kid, BW = kid ? 62 : 66, BH = kid ? 170 : 225, LL = kid ? 175 : 255;
  const bodyBot = pose === "sit" ? 0 : -LL, bodyTop = bodyBot - BH;
  const hcy = bodyTop - 92 + 30, hcx = 0;
  const limbC = o.limb ?? FC, limb = 11.5 * weight; let legCol = limbC;
  if (o.fade) { const lg = g.createLinearGradient(0, bodyBot - 20, 0, 0); lg.addColorStop(0, limbC); lg.addColorStop(0.75, limbC + '40'); lg.addColorStop(1, limbC + '00'); legCol = lg; }
  const b = { cx: 0, x0: -BW, x1: BW, y0: bodyTop, y1: bodyBot, w: 2 * BW, h: BH };
  // legs
  if (pose === "sit") {
    for (const s of [-1, 1]) { const hx = s * 22, kx = s * 30, ky = bodyBot + 8, fy = bodyBot + LL * 0.66; limbStroke(g, qc([hx, bodyBot - 10], [kx + s * 2, ky - 4], [kx, ky + 6], 6), limb, limb, legCol); limbStroke(g, qc([kx, ky + 6], [kx + s * 4, (ky + fy) / 2], [kx + s * 2, fy], 10), limb, limb * 0.92, legCol); if (o.legs) { tube(g, qc([hx, bodyBot - 10], [kx + s * 2, ky - 4], [kx, ky + 6], 6), kid ? 22 : 26, o.pants ?? '#3b3a44'); if (o.legs === 'long') tube(g, qc([kx, ky + 6], [kx + s * 4, (ky + fy) / 2], [kx + s * 2, fy - 14], 10), kid ? 20 : 24, o.pants ?? '#3b3a44'); } foot(g, kx, fy + 2, s, o, weight); }
  } else {
    for (const s of [-1, 1]) { const ph = opts.walk == null ? 0 : Math.sin(2 * Math.PI * (opts.walk + (s > 0 ? 0.5 : 0))), up = Math.max(0, ph) * 34, sw = ph * 10;
      const hx = s * 24, fx = hx + s * 2 + sw, fy = -6 - up, lp = qc([hx, bodyBot - 10], [hx + s * 4 + sw * 0.5 + up * 0.4 * s, bodyBot + LL * 0.5 - up * 0.3], [fx, fy], 12); if (o.fade) line(g, lp, limb, legCol); else limbStroke(g, lp, limb, limb * 0.92, legCol);
      if (o.legs) tube(g, o.legs === 'long' ? lp.slice(0, 12) : lp, kid ? 22 : 26, o.pants ?? '#3b3a44', o.legs === 'long' ? 1 : 0.42); foot(g, fx, fy + 1, s, o, weight); }
  }
  const hairEarly = ['long', 'ghost'].includes(o.hairStyle) && !["hardhat", "pilot"].includes(o.hat);
  if (hairEarly) { g.save(); if (headTilt) { g.translate(hcx, hcy + 90); g.rotate(headTilt * D2R); g.translate(-hcx, -(hcy + 90)); } HAIR_BEHIND[o.hairStyle](g, hcx, hcy, o); g.restore(); }
  // backpack / long hair behind
  if (o.backpack) { P(g, sup(0, bodyTop + BH * 0.42, BW + 20, BH * 0.4, 3, 3)); fillLine(g, o.backpack, LW); }
  // arms (behind-the-body ones first)
  const sh = (s) => [s * (BW - 8), bodyTop + 52];
  const ARM = {
    hang: (s) => [sh(s), [s * (BW + 16), bodyTop + 120], [s * (BW + 12), bodyTop + 190]],
    hip: (s) => [sh(s), [s * (BW + 50), bodyTop + 110], [s * (BW - 2), bodyTop + 150]],
    wave: (s) => [sh(s), [s * (BW + 52), bodyTop + 20], [s * (BW + 62), bodyTop - 70]],
    up: (s) => [sh(s), [s * (BW + 40), bodyTop - 20], [s * (BW + 34), bodyTop - 110]],
    point: (s) => [sh(s), [s * (BW + 60), bodyTop + 50], [s * (BW + 120), bodyTop + 34]],
    hold: (s) => [sh(s), [s * (BW + 26), bodyTop + 130], [s * (BW - 30), bodyTop + 118]],
    holdUp: (s) => [sh(s), [s * (BW + 40), bodyTop + 120], [s * (BW + 34), bodyTop + 50]],
    staff: (s) => [sh(s), [s * (BW + 30), bodyTop + 120], [s * (BW + 34), bodyTop + 96]],
    chin: (s) => [sh(s), [s * (BW + 20), bodyTop + 110], [s * 20, hcy + 92]],
    mouth: (s) => [sh(s), [s * (BW + 34), bodyTop + 90], [s * 44, hcy + 56]],
    cross: (s) => [sh(s), [s * (BW + 10), bodyTop + 110], [-s * 26, bodyTop + 96]],
    thumb: (s) => [sh(s), [s * (BW + 44), bodyTop + 80], [s * (BW + 70), bodyTop + 34]],
  };
  const front = new Set(["hold", "chin", "mouth", "cross"]);
  const armPts = (s, pose) => { if (pose && typeof pose === 'object') { const A = (ARM[pose.a] ?? ARM.hang)(s), B = (ARM[pose.b] ?? ARM.hang)(s), t = pose.t; return A.map((p, i) => [p[0] + (B[i][0] - p[0]) * t, p[1] + (B[i][1] - p[1]) * t]); } return (ARM[pose] ?? ARM.hang)(s); };
  const pname = (p) => (p && typeof p === 'object' ? (p.t < 0.5 ? p.a : p.b) : p);
  const drawArm = (s, pose0, prop) => {
    const [a, k, h] = armPts(s, pose0), pose = pname(pose0);
    const ap = qc(a, k, h, 10); limbStroke(g, ap, limb, limb * 0.9, limbC);
    if (o.sleeve) tube(g, ap, kid ? 21 : 24, o.sleeveCol ?? o.top ?? '#888888', o.sleeve === 'long' ? 0.86 : 0.4);
    if (prop && PROPS[prop] && prop !== "pipe") PROPS[prop](g, h[0], h[1]);
    hand(g, h[0], h[1], s, o, weight);
    if (pose === "point") line(g, [[h[0], h[1]], [h[0] + s * 22, h[1] - 3]], 7, limbC);
    if (pose === "thumb") line(g, [[h[0], h[1]], [h[0] + s * 4, h[1] - 22]], 7, limbC);
  };
  [[-1, L, propL], [1, R, propR]].forEach(([s, p, pr]) => { if (!front.has(pname(p))) drawArm(s, p, pr); });
  // body pill
  const bcy = (bodyTop + bodyBot) / 2, pill = sup(0, bcy, BW, BH / 2, 2.2, 2.5).map(([x, y]) => [x * (1 + 0.13 * (y - bcy) / (BH / 2)), y]);
  g.save(); P(g, pill); g.clip(); (OUTFIT[o.outfit ?? "tee"])(g, b, o);
  clothFinish(g, b, o, bcy);
  g.restore();
  inkRing(g, pill, 11 * weight, 0.35, Math.PI * 0.5, FC);
  [[-1, L, propL], [1, R, propR]].forEach(([s, p, pr]) => { if (front.has(pname(p))) drawArm(s, p, pr); });
  // head
  g.save(); if (headTilt) { g.translate(hcx, hcy + 90); g.rotate(headTilt * D2R); g.translate(-hcx, -(hcy + 90)); }
  if (!hairEarly && HAIR_BEHIND[o.hairStyle] && !["hardhat", "pilot"].includes(o.hat)) HAIR_BEHIND[o.hairStyle](g, hcx, hcy, o);
  const hp = sup(hcx, hcy, 102, 95, 2.05, 2.25, 80);
  if (o.glow) { g.save(); g.shadowColor = o.glow; g.shadowBlur = 46; P(g, hp); g.fillStyle = o.skin ?? HEAD; g.fill(); g.fill(); g.restore(); }
  softShade(g, hp, hcx, hcy, 100, o.skin ?? HEAD, o.skinSh ?? HEAD_SH);
  if (o.veins) { g.save(); P(g, hp); g.clip(); HSEED = 5; for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { let x = hcx + s * (96 - hrnd() * 10), y = hcy - 40 + i * 30; const pts = [[x, y]]; for (let k = 0; k < 5; k++) { x -= s * (8 + hrnd() * 10); y += (hrnd() - 0.5) * 20; pts.push([x, y]); } line(g, pts, 1.8, 'rgba(70,86,120,0.45)'); } g.restore(); } inkRing(g, hp, 12 * weight, 0.35, Math.PI * 0.5, FC);
  if (o.beard) { const bc = o.beard, top = hcy + 62;
    const bp = [[hcx - 72, top - 18], ...qc([hcx - 72, top - 18], [hcx - 92, top + 70], [hcx - 40, top + 104]), ...qc([hcx - 40, top + 104], [hcx - 20, top + 92], [hcx, top + 118]), ...qc([hcx, top + 118], [hcx + 20, top + 92], [hcx + 40, top + 104]), ...qc([hcx + 40, top + 104], [hcx + 92, top + 70], [hcx + 72, top - 18]), ...qc([hcx + 72, top - 18], [hcx, top + 20], [hcx - 72, top - 18])];
    softShade(g, bp, hcx, top + 40, 90, bc, mulc(bc, 0.82)); inkRing(g, bp, 9 * weight, 0.3, Math.PI * 0.5, FC);
    for (const dx of [-36, -12, 12, 36]) line(g, qc([hcx + dx, top + 34], [hcx + dx * 1.15, top + 62], [hcx + dx * 0.9, top + 88]), 3, mulc(bc, 0.78)); }
  g.save(); g.translate(hcx, hcy - 8); g.scale(1.2, 1.2); g.translate(-hcx, -(hcy - 8));
  face(g, hcx, hcy, expr, look, { blink: opts.blink, talk: opts.talk, moustache: o.moustache, goatee: o.goatee, wrinkles: o.wrinkles, eyebags: o.eyebags, stubble: o.stubble, browCol: o.beard && o.hairStyle === "bald" ? "#9a958c" : LINE });
  g.restore();
  
  if (o.glasses === "goggles") { line(g, [[hcx - 100, hcy + 6], [hcx + 100, hcy + 6]], 9, "#3b3f52"); for (const s of [-1, 1]) ell(g, hcx + s * 30, hcy + 10, 22, 20, "rgba(190,232,255,0.55)", 5); }
  else if (o.glasses === "aviator") { for (const s of [-1, 1]) { P(g, [[hcx + s * 6, hcy - 4], [hcx + s * 54, hcy - 6], [hcx + s * 50, hcy + 20], [hcx + s * 30, hcy + 28], [hcx + s * 10, hcy + 16]]); fillLine(g, "#2a2f3a", 3.5); } line(g, [[hcx - 6, hcy - 2], [hcx + 6, hcy - 2]], 3.5); }
  else if (o.glasses === "round") { for (const s of [-1, 1]) ell(g, hcx + s * 30, hcy + 10, 20, 18, "rgba(255,255,255,0.25)", 4); line(g, [[hcx - 10, hcy + 8], [hcx + 10, hcy + 8]], 4); }
  const hk = o.hat ?? o.hairStyle ?? (o.hair ? "hair" : null);
  const FIT = { cap: [14, 1], fedora: [30, 0.9], hardhat: [28, 0.84], straw: [30, 0.95], pilot: [16, 0.86], beanie: [26, 0.84], tophat: [24, 0.95], hair: [10, 1], bun: [10, 1], long: [10, 1], pigtails: [10, 1], spiky: [6, 1], curly: [10, 1], ghost: [10, 1] };
  if (hk && HATS[hk]) { const [dy, sx] = FIT[hk] ?? [0, 1]; g.save(); g.translate(hcx, hcy - dy); g.scale(sx, 1); HATS[hk](g, 0, 0, o); g.restore(); }
  if (o.laurel) HATS.laurel(g, hcx, hcy, o);
  if (propL === "pipe" || propR === "pipe") PROPS.pipe(g, hcx + 30, hcy + 30);
  g.restore();
};
const SIT_LIFT = (kid) => 0; // in pose "sit" the origin is the seat (bottom of the body)

// squash & stretch around the feet; everything else lives in rickBody
const rick = (g, o, opts = {}) => { const q = opts.squash || 0, body = o.real ? humanBody : rickBody; if (!q) return body(g, o, opts); g.save(); g.scale(1 + q, 1 - q); body(g, o, opts); g.restore(); };


// ---------- story additions, same locked look (thick FC ink, soft shade, painted detail) ----------
OUTFIT.dress = (g, b, o) => {
  const c = o.top ?? "#8a4f7d"; g.fillStyle = c; g.fillRect(b.x0 - 20, b.y0 - 20, b.w + 40, b.h + 40);
  // white collar, buttons, belt, skirt pleats
  for (const s of [-1, 1]) { P(g, [[b.cx, b.y0 + 6], [b.cx + s * 40, b.y0 - 6], [b.cx + s * 30, b.y0 + 26]]); fillLine(g, "#f6f1e6", 3); }
  for (const k of [50, 80]) ell(g, b.cx, b.y0 + k, 5, 5, "#f6f1e6", 2.5);
  g.fillStyle = mulc(c, 0.7); g.fillRect(b.x0 - 20, b.y0 + 108, b.w + 40, 14); line(g, [[b.x0 - 20, b.y0 + 108], [b.x1 + 20, b.y0 + 108]], 2.5); line(g, [[b.x0 - 20, b.y0 + 122], [b.x1 + 20, b.y0 + 122]], 2.5);
  for (let i = -2; i <= 2; i++) line(g, [[b.cx + i * 22, b.y0 + 130], [b.cx + i * 30, b.y1 + 10]], 2.2, mulc(c, 0.72));
};
HATS.flatcap = (g, cx, cy, o) => { const c = o.hatCol ?? "#6b5a48"; g.save(); g.translate(cx, cy - 12); g.rotate(-5 * D2R);
  const top = [[-84, -62], ...qc([-84, -62], [-92, -128], [10, -126]), ...qc([10, -126], [104, -120], [96, -62]), ...qc([96, -62], [10, -74], [-84, -62])];
  softShade(g, top, 0, -100, 95, c, mulc(c, 0.7)); clip(g, top, () => { for (let i = -5; i <= 5; i++) line(g, [[i * 18, -130], [i * 20, -60]], 1.6, mulc(c, 0.8)); });
  inkRing(g, top, 9, 0.3, Math.PI * 0.5, FC); ell(g, 6, -124, 8, 5, mulc(c, 0.85), 3.5);
  const vis = [...qc([-66, -66], [10, -78], [86, -66]), ...qc([86, -66], [20, -46], [-66, -66])]; softShade(g, vis, 0, -60, 70, mulc(c, 0.9), mulc(c, 0.62)); inkRing(g, vis, 8, 0.3, Math.PI * 0.5, FC); g.restore(); };
HATS.bowler = (g, cx, cy, o) => { const c = o.hatCol ?? "#2a2428"; g.save(); g.translate(cx, cy - 14); g.rotate(-4 * D2R);
  const dome = [[-74, -70], ...qc([-74, -70], [-80, -170], [0, -168]), ...qc([0, -168], [80, -170], [74, -70])];
  softShade(g, dome, 0, -120, 85, c, mulc(c, 0.6)); clip(g, dome, () => { g.fillStyle = "#4a2a2e"; g.fillRect(-90, -96, 180, 22); line(g, [[-30, -150], [-20, -110]], 6, mulc(c, 1.8)); }); inkRing(g, dome, 9, 0.3, Math.PI * 0.5, FC);
  const br = sup(0, -70, 112, 15, 2, 2); softShade(g, br, 0, -70, 110, mulc(c, 1.1), mulc(c, 0.7)); inkRing(g, br, 8, 0.3, Math.PI * 0.5, FC); g.restore(); };
HATS.gendarme = (g, cx, cy, o) => { const c = "#26304d"; g.save(); g.translate(cx, cy - 10);
  const top = [[-82, -62], [-90, -146], ...qc([-90, -146], [0, -158], [90, -146]), [82, -62]]; softShade(g, top, 0, -110, 95, c, mulc(c, 0.65));
  clip(g, top, () => { g.fillStyle = "#b52a32"; g.fillRect(-100, -150, 200, 16); g.fillStyle = "#e5c158"; g.fillRect(-100, -86, 200, 8); }); inkRing(g, top, 9, 0.3, Math.PI * 0.5, FC);
  ell(g, 0, -114, 11, 13, "#e5c158", 4);
  const vis = [...qc([-70, -64], [0, -72], [70, -64]), ...qc([70, -64], [0, -40], [-70, -64])]; softShade(g, vis, 0, -58, 70, "#141826", "#0b0d16"); inkRing(g, vis, 8, 0.3, Math.PI * 0.5, FC); g.restore(); };
OUTFIT.uniform = (g, b, o) => { OUTFIT.suit(g, b, { ...o, top: "#26304d", tie: "#141826", trim: "#e5c158" }); for (const k of [120, 150, 180]) ell(g, b.cx, b.y0 + k, 5, 5, "#e5c158", 2.5); P(g, [[b.cx + 30, b.y0 + 40], [b.cx + 52, b.y0 + 40], [b.cx + 52, b.y0 + 62], [b.cx + 41, b.y0 + 70], [b.cx + 30, b.y0 + 62]]); fillLine(g, "#e5c158", 2.5); };
OUTFIT.apron = (g, b, o) => { OUTFIT.tee(g, b, o); P(g, [[b.cx - 46, b.y0 + 40], [b.cx + 46, b.y0 + 40], [b.cx + 56, b.y1 + 20], [b.cx - 56, b.y1 + 20]]); fillLine(g, "#f1ece0", 3); line(g, [[b.cx - 46, b.y0 + 40], [b.cx - 40, b.y0 - 10]], 3); line(g, [[b.cx + 46, b.y0 + 40], [b.cx + 40, b.y0 - 10]], 3); P(g, [[b.cx - 22, b.y0 + 110], [b.cx + 22, b.y0 + 110], [b.cx + 22, b.y0 + 140], [b.cx - 22, b.y0 + 140]]); fillLine(g, "#e6dfd0", 2.5); };
PROPS.envelope = (g, x, y) => { P(g, [[x - 34, y - 22], [x + 34, y - 22], [x + 34, y + 22], [x - 34, y + 22]]); fillLine(g, "#efe3c4", 4, FC); line(g, [[x - 34, y - 22], [x, y + 4], [x + 34, y - 22]], 3.5, FC); ell(g, x, y + 4, 7, 7, "#b52a32", 2.5); P(g, [[x - 20, y - 30], [x + 18, y - 30], [x + 18, y - 22], [x - 20, y - 22]]); fillLine(g, "#7fae5a", 2.5, FC); };
PROPS.bill = (g, x, y) => { P(g, [[x - 26, y - 30], [x + 26, y - 30], [x + 30, y + 190], [x - 22, y + 196]]); fillLine(g, "#fbf6e8", 4, FC); for (let i = 0; i < 12; i++) line(g, [[x - 16, y - 14 + i * 16], [x + 16 + (i % 3) * 3, y - 14 + i * 16]], 3, "#8a8a9a"); g.fillStyle = "#c0392b"; g.font = "bold 30px sans-serif"; g.fillText("$$$", x - 22, y + 184); ell(g, x, y - 32, 30, 8, "#e8dfc8", 3.5); };
PROPS.cash = (g, x, y) => { for (let i = 0; i < 3; i++) { P(g, [[x - 34, y - 14 + i * 7], [x + 34, y - 18 + i * 7], [x + 36, y + 10 + i * 7], [x - 32, y + 14 + i * 7]]); fillLine(g, "#8fbf6a", 3.5, FC); } ell(g, x, y + 4, 9, 9, "#5f8a3c", 2.5); };
PROPS.cigar = (g, x, y) => { line(g, [[x, y], [x + 34, y + 6]], 11, FC); line(g, [[x, y], [x + 34, y + 6]], 6.5, "#7a4a2a"); ell(g, x + 36, y + 6, 5, 5, "#ff8a3d", 0); };

// ---------- semi-realistic human (o.real): full anatomy, same ink + shading language as rick ----------
// Same call signature and poses as rick (stand/sit/walk, L/R arm poses, props, expr, talk, blink, look, headTilt).
// Origin = between the feet (stand) or the seat (sit). Adult ~725 units tall, kid ~525.
const HSKIN = { morena: ['#c68b62', '#8a5638'], kayumanggi: ['#a8714a', '#6e4129'], light: ['#e0b28c', '#a9785a'] };
const HLINE = '#2c1c27', HLW = 4.2;
const limbPoly = (pts, w0, w1) => { const n = pts.length, L = [], R = []; let a0 = 0, a1 = 0;
  for (let i = 0; i < n; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)]; let dx = b[0] - a[0], dy = b[1] - a[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
    if (i === 0) a0 = Math.atan2(dy, dx); if (i === n - 1) a1 = Math.atan2(dy, dx); const w = (w0 + (w1 - w0) * i / (n - 1)) / 2; L.push([pts[i][0] - dy * w, pts[i][1] + dx * w]); R.push([pts[i][0] + dy * w, pts[i][1] - dx * w]); }
  const cap = (p, ang, w, start) => { const o = []; for (let k = 1; k < 8; k++) { const t = start ? ang - Math.PI / 2 - k * Math.PI / 8 : ang + Math.PI / 2 - k * Math.PI / 8; o.push([p[0] + Math.cos(t) * w, p[1] + Math.sin(t) * w]); } return o; };
  return [...L, ...cap(pts[n - 1], a1, w1 / 2, false), ...R.reverse(), ...cap(pts[0], a0, w0 / 2, true)]; };
// shaded limb / sleeve / trouser leg: base fill, shade on the far side, soft light on the near side, ink outline
const shadedLimb = (g, pts, w0, w1, col, sh, ink = true) => { const poly = limbPoly(pts, w0, w1); P(g, poly); g.fillStyle = col; g.fill();
  g.save(); P(g, poly); g.clip(); const wm = (w0 + w1) / 2;
  g.globalAlpha = 0.55; line(g, pts.map(([x, y]) => [x + wm * 0.42, y + 2]), wm * 0.55, sh); g.globalAlpha = 0.22; line(g, pts.map(([x, y]) => [x - wm * 0.26, y]), wm * 0.22, '#ffffff'); g.restore();
  if (ink) { P(g, poly); g.lineWidth = HLW; g.strokeStyle = HLINE; g.lineJoin = 'round'; g.stroke(); } return poly; };
const hlerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const seg = (a, j, b, n = 6) => { const o = []; for (let i = 0; i < n; i++) o.push(hlerp(a, j, i / n)); for (let i = 0; i <= n; i++) o.push(hlerp(j, b, i / n)); return o; };
const jointLimb = (g, a, j, b, w0, w2, col, sh) => shadedLimb(g, seg(a, j, b), w0, w2, col, sh);
const HEXP = {
  neutral: { eye: 'open', brow: [0, 0], mouth: 'flat' }, smile: { eye: 'open', brow: [-2, -2], mouth: 'smile' }, grin: { eye: 'open', brow: [-3, -3], mouth: 'grin' }, beam: { eye: 'happy', brow: [-4, -4], mouth: 'grin' },
  laugh: { eye: 'happy', brow: [-5, -5], mouth: 'grin' }, smugsmile: { eye: 'half', brow: [-3, -1], mouth: 'smirk' }, smirk: { eye: 'half', brow: [2, -4], mouth: 'smirk' }, sly: { eye: 'half', brow: [4, -6], mouth: 'smirk' },
  bored: { eye: 'half', brow: [0, 1], mouth: 'flat' }, sleepy: { eye: 'sleepy', brow: [2, 3], mouth: 'flat' }, stern: { eye: 'half', brow: [7, -3], mouth: 'frown' }, angry: { eye: 'half', brow: [10, -5], mouth: 'frown' },
  shock: { eye: 'wide', brow: [-9, -7], mouth: 'o' }, nervous: { eye: 'wide', brow: [-8, 3], mouth: 'tense', sweat: true }, scared: { eye: 'wide', brow: [-10, 4], mouth: 'tense' }, sad: { eye: 'open', brow: [-8, 4], mouth: 'frown' },
  think: { eye: 'open', brow: [-6, 2], mouth: 'flat', look: -1 }, wink: { eye: 'open', brow: [-2, -3], mouth: 'smile' }, blank: { eye: 'stare', brow: [0, 0], mouth: 'flat' }, multo: { eye: 'hollow', brow: null, mouth: 'gape' },
};
const humanFace = (g, cx, cy, u, o, opts, skin, sh) => { const E = HEXP[opts.expr ?? 'neutral'] ?? HEXP.neutral, look = (opts.look ?? E.look ?? 0) * 3 * u, ey = cy - 4 * u, ink = HLINE;
  // cheek + under-brow volume (skin tone, multiply)
  g.save(); g.globalCompositeOperation = 'multiply'; for (const s of [-1, 1]) { const r = g.createRadialGradient(cx + s * 32 * u, cy + 24 * u, 2, cx + s * 32 * u, cy + 24 * u, 24 * u); r.addColorStop(0, o.ghost ? 'rgba(150,170,190,0.35)' : 'rgba(214,120,100,0.30)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(cx - 80 * u, cy - 40 * u, 160 * u, 120 * u); } g.restore();
  // eyes
  for (const s of [-1, 1]) { const x = cx + s * 20 * u, y = ey, w = 13 * u;
    if (E.eye === 'hollow') { const r = g.createRadialGradient(x, y + 2, 4, x, y + 2, 22 * u); r.addColorStop(0, 'rgba(20,16,30,0.85)'); r.addColorStop(1, 'rgba(20,16,30,0)'); g.fillStyle = r; g.beginPath(); g.ellipse(x, y + 2, 22 * u, 25 * u, 0, 0, 7); g.fill();
      ell(g, x, y + 2, 11 * u, 14 * u, '#050307', 0); ell(g, x + s * 2 * u, y + 4 * u, 1.8 * u, 1.8 * u, '#eef3e8', 0); line(g, qc([x - s * 2 * u, y + 14 * u], [x, y + 30 * u], [x - s * 4 * u, y + 52 * u]), 2.8 * u, 'rgba(5,3,7,0.8)'); continue; }
    if (opts.blink || E.eye === 'happy') { line(g, qc([x - w, y + 1], [x, y + (E.eye === 'happy' ? -8 : 4) * u], [x + w, y + 1]), 3.4 * u, ink); continue; }
    const up = (E.eye === 'wide' ? 12 : E.eye === 'stare' ? 10 : 9) * u, dn = (E.eye === 'wide' ? 8 : 6) * u;
    const top = qc([x - w, y + 1], [x - s * 1 * u, y - up * 1.3], [x + w, y - 1]), bot = qc([x + w, y - 1], [x, y + dn * 1.2], [x - w, y + 1]), alm = [...top, ...bot];
    g.save(); g.globalCompositeOperation = 'multiply'; const so = g.createRadialGradient(x, y - 4 * u, 2, x, y - 4 * u, 20 * u); so.addColorStop(0, o.ghost ? 'rgba(120,130,150,0.5)' : 'rgba(150,90,80,0.35)'); so.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = so; g.fillRect(x - 24 * u, y - 24 * u, 48 * u, 40 * u); g.restore();
    P(g, alm); g.fillStyle = '#f7f2ec'; g.fill(); g.save(); P(g, alm); g.clip();
    const ir = (E.eye === 'wide' ? 5.6 : E.eye === 'stare' ? 7.6 : 6.6) * u, ix = x + look, iy = y + (E.eye === 'wide' ? 0.5 : 1) * u;
    ell(g, ix, iy, ir, ir, o.eyeCol ?? '#3d2418', 0); ell(g, ix, iy, ir * 0.48, ir * 0.48, '#0c0806', 0); ell(g, ix - 2.2 * u, iy - 2.4 * u, 1.7 * u, 1.7 * u, '#ffffff', 0);
    g.fillStyle = 'rgba(60,30,30,0.18)'; g.fillRect(x - w, y - up * 1.4, 2 * w, up * 0.55);
    if (E.eye === 'half' || E.eye === 'sleepy') { P(g, [[x - w - 2, y - up * 2], [x + w + 2, y - up * 2], [x + w + 2, y + (E.eye === 'sleepy' ? 2 : -1.5) * u], [x - w - 2, y + (E.eye === 'sleepy' ? 2 : -1.5) * u]]); g.fillStyle = skin; g.fill(); line(g, [[x - w, y + (E.eye === 'sleepy' ? 2 : -1.5) * u], [x + w, y + (E.eye === 'sleepy' ? 2 : -1.5) * u]], 2.6 * u, ink); }
    g.restore(); line(g, top, 3.2 * u, ink); line(g, bot, 1.2 * u, 'rgba(44,28,39,0.5)');
    if (o.fem) line(g, [[x + s * w, y - 1], [x + s * (w + 5 * u), y - 5 * u]], 2.4 * u, ink);
    line(g, qc([x - w * 0.8, y - up * 1.25 - 3 * u], [x, y - up * 1.55 - 3 * u], [x + w * 0.8, y - up * 1.25 - 3 * u]), 1.2 * u, 'rgba(44,28,39,0.35)'); }
  // brows
  if (E.brow) for (const s of [-1, 1]) { const [di, dout] = E.brow, a = [cx + s * 8 * u, ey - 18 * u + di * u], b = [cx + s * 33 * u, ey - 19 * u + dout * u];
    const bc = o.browCol ?? mulc(o.hair ?? '#2b211c', 0.9); P(g, [...qc(a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 5 * u], b), ...qc(b, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 1 * u], [a[0], a[1] + 4.5 * u])]); g.fillStyle = bc; g.fill(); }
  // nose
  line(g, qc([cx + 3 * u, ey + 6 * u], [cx + 6 * u, ey + 20 * u], [cx + 2 * u, ey + 28 * u]), 2 * u, sh);
  line(g, qc([cx - 9 * u, ey + 27 * u], [cx - 5 * u, ey + 33 * u], [cx - 1 * u, ey + 30 * u]), 2.4 * u, ink); line(g, qc([cx + 9 * u, ey + 27 * u], [cx + 5 * u, ey + 33 * u], [cx + 1 * u, ey + 30 * u]), 2.4 * u, ink);
  ell(g, cx - 1 * u, ey + 24 * u, 3.2 * u, 2.2 * u, 'rgba(255,255,255,0.35)', 0);
  // age / fatigue lines
  const al = (a) => `rgba(60,30,30,${a})`;
  if (o.mole) { const ms = o.mole === 'L' ? -1 : 1; ell(g, cx + ms * 25 * u, ey + 27 * u, 3.4 * u, 3.4 * u, '#3a2018', 0); ell(g, cx + ms * 24.2 * u, ey + 26.2 * u, 1.1 * u, 1.1 * u, 'rgba(255,255,255,0.35)', 0); }   // beauty mark ('R' = viewer's right)
  if (o.eyebags || o.wrinkles) for (const s of [-1, 1]) line(g, qc([cx + s * 11 * u, ey + 11 * u], [cx + s * 20 * u, ey + 16 * u], [cx + s * 30 * u, ey + 10 * u]), 1.8 * u, al(0.45));
  if (o.wrinkles) { for (let i = 0; i < 3; i++) line(g, qc([cx - 24 * u, cy - 44 * u + i * 6 * u], [cx, cy - 48 * u + i * 6 * u], [cx + 24 * u, cy - 44 * u + i * 6 * u]), 1.8 * u, al(0.4));
    for (const s of [-1, 1]) { for (let i = -1; i <= 1; i++) line(g, [[cx + s * 35 * u, ey + i * 4 * u], [cx + s * 42 * u, ey + i * 7 * u]], 1.6 * u, al(0.45)); line(g, qc([cx + s * 11 * u, ey + 30 * u], [cx + s * 22 * u, ey + 42 * u], [cx + s * 22 * u, ey + 54 * u]), 2 * u, al(0.4)); } }
  // mouth
  const my = cy + 44 * u, lip = o.ghost ? '#59606c' : (o.lip ?? mulc(skin, [0.78, 0.55, 0.55])), m = opts.talk ? (opts.talk > 0.5 ? 'talk' : 'talkS') : E.mouth;
  if (o.stubble) { g.save(); HSEED = 23; g.fillStyle = 'rgba(40,30,30,0.22)'; for (let i = 0; i < 90; i++) { const t = 0.25 + hrnd() * (Math.PI - 0.5), r = 20 + hrnd() * 14; const x = cx + Math.cos(t) * r * u * 1.25, y = my - 8 * u + Math.sin(t) * r * u * 0.8; g.fillRect(x, y, 1.4, 1.4); } g.restore(); }
  if (o.moustache) { P(g, [...qc([cx - 22 * u, my - 6 * u], [cx, my - 16 * u], [cx + 22 * u, my - 6 * u]), ...qc([cx + 22 * u, my - 6 * u], [cx, my - 9 * u], [cx - 22 * u, my - 6 * u])]); g.fillStyle = typeof o.moustache === 'string' ? o.moustache : '#2b211c'; g.fill(); }
  const lips = (top, bot, open) => { if (open) { P(g, [...top, ...bot]); g.fillStyle = '#2a0e12'; g.fill(); g.save(); P(g, [...top, ...bot]); g.clip(); g.fillStyle = '#f4efe6'; g.fillRect(cx - 30 * u, top[0][1] - 20 * u, 60 * u, 20 * u + 3 * u); g.restore(); }
    line(g, top, 2.6 * u, ink); line(g, bot, open ? 2 * u : 1.2 * u, open ? ink : lip); };
  if (m === 'flat') { line(g, qc([cx - 14 * u, my], [cx, my + 2 * u], [cx + 14 * u, my]), 2.6 * u, ink); ell(g, cx, my + 6 * u, 9 * u, 3 * u, lip, 0); }
  else if (m === 'smile') { line(g, qc([cx - 18 * u, my - 4 * u], [cx, my + 8 * u], [cx + 18 * u, my - 4 * u]), 2.8 * u, ink); ell(g, cx, my + 9 * u, 8 * u, 2.6 * u, lip, 0); }
  else if (m === 'smirk') { line(g, qc([cx - 14 * u, my + 2 * u], [cx + 2 * u, my + 4 * u], [cx + 18 * u, my - 5 * u]), 2.8 * u, ink); ell(g, cx + 2 * u, my + 8 * u, 8 * u, 2.6 * u, lip, 0); }
  else if (m === 'frown') { line(g, qc([cx - 16 * u, my + 5 * u], [cx, my - 3 * u], [cx + 16 * u, my + 5 * u]), 2.8 * u, ink); ell(g, cx, my + 7 * u, 8 * u, 2.4 * u, lip, 0); }
  else if (m === 'tense') { const p = []; for (let i = 0; i <= 8; i++) p.push([cx - 14 * u + i * 3.5 * u, my + 2 * u + Math.sin(i * 1.7) * 1.6 * u]); line(g, p, 2.4 * u, ink); }
  else if (m === 'grin') lips(qc([cx - 20 * u, my - 4 * u], [cx, my + 2 * u], [cx + 20 * u, my - 4 * u]), qc([cx + 20 * u, my - 4 * u], [cx, my + 18 * u], [cx - 20 * u, my - 4 * u]), true);
  else if (m === 'o') { ell(g, cx, my + 4 * u, 7 * u, 9 * u, '#2a0e12', 2.4 * u); }
  else if (m === 'talk' || m === 'talkS') { const h = (m === 'talk' ? 12 : 6) * u; lips(qc([cx - 13 * u, my], [cx, my - 2 * u], [cx + 13 * u, my]), qc([cx + 13 * u, my], [cx, my + h], [cx - 13 * u, my]), true); }
  else if (m === 'gape') { const gy = my - 10 * u, pts = [...qc([cx - 8 * u, gy - 4 * u], [cx - 15 * u, gy + 14 * u], [cx - 2 * u, gy + 26 * u]), ...qc([cx - 2 * u, gy + 26 * u], [cx + 11 * u, gy + 15 * u], [cx + 7 * u, gy - 3 * u]), ...qc([cx + 7 * u, gy - 3 * u], [cx, gy - 7 * u], [cx - 8 * u, gy - 4 * u])]; P(g, pts); g.fillStyle = '#050307'; g.fill(); g.lineWidth = 2; g.strokeStyle = HLINE; g.stroke(); }
  if (E.sweat) { P(g, [[cx + 44 * u, cy - 34 * u], [cx + 39 * u, cy - 22 * u], [cx + 44 * u, cy - 16 * u], [cx + 49 * u, cy - 22 * u]]); fillLine(g, '#bfe6fb', 2, HLINE); }
};
// realistic hair: back layer (behind head) and front layer (over the scalp/face)
// wet hair clump: tapered ribbon to a pointed tip, dark core, wet glint, fine strands
const wetClump = (g, x0, y0, x1, y1, bend, w, c) => { const mx = (x0 + x1) / 2 + bend, my = (y0 + y1) / 2;
  const poly = [...qc([x0 - w / 2, y0], [mx - w * 0.42, my], [x1, y1], 16), ...qc([x1, y1], [mx + w * 0.42, my], [x0 + w / 2, y0], 16)];
  P(g, poly); const gr = g.createLinearGradient(mx - w / 2, 0, mx + w / 2, 0); gr.addColorStop(0, mulc(c, 2.2)); gr.addColorStop(0.45, c); gr.addColorStop(1, '#000000'); g.fillStyle = gr; g.fill();
  g.save(); P(g, poly); g.clip(); for (let i = -2; i <= 2; i++) line(g, qc([x0 + i * w * 0.18, y0], [mx + i * w * 0.14, my], [x1 + i * 1.2, y1]), 0.9, i % 2 ? 'rgba(125,140,165,0.4)' : 'rgba(0,0,0,0.55)');
  line(g, qc([x0 - w * 0.12, y0 + 10], [mx - w * 0.16, my], [x1 - 1, y1 - 18]), 1.7, 'rgba(195,215,240,0.5)'); g.restore(); P(g, poly); g.lineWidth = 1.4; g.strokeStyle = '#000'; g.stroke(); };
const HHAIR = {
  back: {
    long: (g, cx, cy, rx, ry, c, o) => { const p = [...qc([cx - rx + 4, cy - ry * 0.5], [cx - rx - 22, cy + ry * 0.6], [cx - rx - 8, cy + ry * 1.9]), ...qc([cx - rx - 8, cy + ry * 1.9], [cx, cy + ry * 2.1], [cx + rx + 8, cy + ry * 1.9]), ...qc([cx + rx + 8, cy + ry * 1.9], [cx + rx + 22, cy + ry * 0.6], [cx + rx - 4, cy - ry * 0.5])]; softShade(g, p, cx, cy + ry, ry * 1.6, c, mulc(c, 0.6)); hairDetail(g, p, c, cx, cy + ry * 0.2, ry * 0.7, 'down', 0.2); P(g, p); fillLine(g, null, HLW, HLINE); },
    ghost: (g, cx, cy, rx, ry, c, o) => { const top = cy - ry * 0.75, bot = cy + ry * 3.5, mass = [...qc([cx - rx * 0.7, top], [cx - rx - 40, cy + ry * 0.8], [cx - rx - 22, bot - 30]), ...qc([cx - rx - 22, bot - 30], [cx, bot + 10], [cx + rx + 22, bot - 30]), ...qc([cx + rx + 22, bot - 30], [cx + rx + 40, cy + ry * 0.8], [cx + rx * 0.7, top])];
      const gr = g.createLinearGradient(0, top, 0, bot); gr.addColorStop(0, mulc(c, 1.6)); gr.addColorStop(1, '#000000'); P(g, mass); g.fillStyle = gr; g.fill(); HSEED = 41;
      for (let i = 0; i < 15; i++) { const t = i / 14, x0 = cx + (t - 0.5) * 2 * (rx + 10), x1 = cx + (t - 0.5) * 2 * (rx + 30) + (hrnd() - 0.5) * 16; wetClump(g, x0, cy - ry * 0.1 + Math.abs(t - 0.5) * 30, x1, bot - 40 + hrnd() * 90, (hrnd() - 0.5) * 26 + (t - 0.5) * 30, 26 + hrnd() * 10, c); } },

    bun: (g, cx, cy, rx, ry, c) => { const bx = cx + 6, by = cy - ry - 4; ell(g, bx, by, 26, 22, c, HLW); for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(bx, by, 8 + i * 4.5, 3.4 + i * 0.3, 5.6 + i * 0.4); g.strokeStyle = i % 2 ? mulc(c, 2.2) : 'rgba(0,0,0,0.4)'; g.lineWidth = 1.8; g.stroke(); } },
    pigtails: (g, cx, cy, rx, ry, c) => { for (const s of [-1, 1]) { const p = [...qc([cx + s * (rx - 4), cy - 10], [cx + s * (rx + 34), cy + 20], [cx + s * (rx + 20), cy + ry + 30]), ...qc([cx + s * (rx + 20), cy + ry + 30], [cx + s * (rx + 2), cy + 30], [cx + s * (rx - 4), cy + 4])]; softShade(g, p, cx + s * (rx + 14), cy + 30, 40, c, mulc(c, 0.6)); hairDetail(g, p, c, cx + s * (rx + 14), cy, 30, 'down', 0.2); P(g, p); fillLine(g, null, HLW, HLINE); ell(g, cx + s * (rx + 4), cy - 6, 7, 6, '#e2453c', 2); } },
  },
  front: {
    short: (g, cx, cy, rx, ry, c, o) => { const p = [...qc([cx - rx - 3, cy - 2], [cx - rx - 8, cy - ry - 16], [cx + 4, cy - ry - 10]), ...qc([cx + 4, cy - ry - 10], [cx + rx + 10, cy - ry - 12], [cx + rx + 3, cy - 4]), ...qc([cx + rx + 3, cy - 4], [cx + rx - 6, cy - ry * 0.5], [cx + rx * 0.4, cy - ry * 0.62]), ...qc([cx + rx * 0.4, cy - ry * 0.62], [cx - rx * 0.3, cy - ry * 0.45], [cx - rx * 0.62, cy - ry * 0.55]), ...qc([cx - rx * 0.62, cy - ry * 0.55], [cx - rx + 2, cy - ry * 0.3], [cx - rx - 3, cy - 2])];
      softShade(g, p, cx, cy - ry * 0.7, ry, c, mulc(c, 0.6)); hairDetail(g, p, c, cx, cy + ry * 0.1, ry * 0.95, 'cap'); P(g, p); fillLine(g, null, HLW, HLINE); },
    fem: (g, cx, cy, rx, ry, c, o) => { const p = [...qc([cx - rx - 4, cy + 8], [cx - rx - 10, cy - ry - 16], [cx, cy - ry - 10]), ...qc([cx, cy - ry - 10], [cx + rx + 10, cy - ry - 16], [cx + rx + 4, cy + 8]), ...qc([cx + rx + 4, cy + 8], [cx + rx - 4, cy - ry * 0.45], [cx + 4, cy - ry * 0.7]), [cx, cy - ry * 0.62], ...qc([cx - 4, cy - ry * 0.7], [cx - rx + 4, cy - ry * 0.45], [cx - rx - 4, cy + 8])];
      softShade(g, p, cx, cy - ry * 0.7, ry, c, mulc(c, 0.6)); hairDetail(g, p, c, cx, cy + ry * 0.1, ry * 0.95, 'cap'); P(g, p); fillLine(g, null, HLW, HLINE); },
    curly: (g, cx, cy, rx, ry, c) => { for (let i = 0; i < 11; i++) { const a = (180 + i * 18) * D2R, x = cx + Math.cos(a) * (rx + 2), y = cy - ry * 0.35 + Math.sin(a) * (ry * 0.78); ell(g, x, y, 19, 17, i % 2 ? c : mulc(c, 1.25), HLW); g.beginPath(); g.arc(x - 1, y + 1, 8, 3.6, 6.4); g.strokeStyle = mulc(c, 2.2); g.lineWidth = 2; g.stroke(); } },
    bald: (g, cx, cy, rx, ry, c) => { for (const s of [-1, 1]) { const p = [...qc([cx + s * (rx - 6), cy - 24], [cx + s * (rx + 12), cy - 8], [cx + s * (rx + 4), cy + 22]), ...qc([cx + s * (rx + 4), cy + 22], [cx + s * (rx - 4), cy + 4], [cx + s * (rx - 6), cy - 24])]; softShade(g, p, cx + s * rx, cy, 30, c, mulc(c, 0.75)); hairDetail(g, p, mulc(c, 0.8), cx + s * rx, cy - 10, 26, 'down', 0.2); P(g, p); fillLine(g, null, 3, HLINE); }
      g.save(); g.globalCompositeOperation = 'screen'; ell(g, cx - rx * 0.35, cy - ry * 0.72, 16, 8, 'rgba(255,255,255,0.35)', 0, -0.4); g.restore(); },
    ghost: (g, cx, cy, rx, ry, c, o) => { const cap = [...qc([cx - rx - 4, cy + 4], [cx - rx - 10, cy - ry - 16], [cx, cy - ry - 8]), ...qc([cx, cy - ry - 8], [cx + rx + 10, cy - ry - 16], [cx + rx + 4, cy + 4]), ...qc([cx + rx + 4, cy + 4], [cx + rx * 0.7, cy - ry * 0.6], [cx + 3, cy - ry * 0.86]), [cx, cy - ry * 0.8], ...qc([cx - 3, cy - ry * 0.86], [cx - rx * 0.7, cy - ry * 0.6], [cx - rx - 4, cy + 4])];
      softShade(g, cap, cx, cy - ry * 0.8, ry, mulc(c, 1.5), '#000000'); hairDetail(g, cap, '#3a3a48', cx, cy + ry * 0.1, ry * 0.95, 'cap', 0.4); P(g, cap); fillLine(g, null, 2.5, '#000');
      HSEED = 77; for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const rx0 = cx + s * (rx * 0.42 + i * rx * 0.2), ry0 = cy - ry * 0.82 + i * ry * 0.2, tip = [cx + s * rx * (0.62 + i * 0.14) + (hrnd() - 0.5) * 8, cy + ry * (1.75 + hrnd() * 0.7 + (s > 0 ? -0.2 : 0))];
        wetClump(g, rx0, ry0, tip[0], tip[1], s * rx * (0.3 + i * 0.05), i === 0 ? 10 : 15 + hrnd() * 6, c); }
      for (const [x0, x1, y1, w] of [[0.08, 0.3, 1.2, 4.5], [-0.12, -0.36, 1.0, 4], [-0.3, -0.5, 1.4, 5]]) wetClump(g, cx + x0 * rx, cy - ry * 0.8, cx + x1 * rx, cy + y1 * ry, x1 * 8, w, c);
      softShade(g, cap, cx, cy - ry * 0.8, ry, mulc(c, 1.5), '#000000'); hairDetail(g, cap, '#3a3a48', cx, cy + ry * 0.1, ry * 0.95, 'cap', 0.4); P(g, cap); fillLine(g, null, 2.5, '#000'); },
    curlers: (g, cx, cy, rx, ry, c, o) => { HHAIR.front.fem(g, cx, cy, rx, ry, c, o); for (const [dx, dy] of [[-0.62, -0.95], [-0.2, -1.12], [0.24, -1.12], [0.64, -0.95], [-0.92, -0.55], [0.92, -0.55]]) { P(g, sup(cx + dx * rx, cy + dy * ry, 14, 9, 2, 2)); fillLine(g, '#f08fb3', 3, HLINE); line(g, [[cx + dx * rx - 9, cy + dy * ry], [cx + dx * rx + 9, cy + dy * ry]], 1.4, '#c25c84'); } },
    cap: (g, cx, cy, rx, ry, c, o) => { HHAIR.front.short(g, cx, cy, rx, ry, o.hair ?? '#2b211c', o); const hc = o.hatCol ?? '#d8262f', d = [[cx - rx - 6, cy - ry * 0.45], ...qc([cx - rx - 6, cy - ry * 0.45], [cx - rx, cy - ry * 1.32], [cx, cy - ry * 1.3]), ...qc([cx, cy - ry * 1.3], [cx + rx, cy - ry * 1.32], [cx + rx + 6, cy - ry * 0.45]), ...qc([cx + rx + 6, cy - ry * 0.45], [cx, cy - ry * 0.62], [cx - rx - 6, cy - ry * 0.45])];
      softShade(g, d, cx, cy - ry, rx, hc, mulc(hc, 0.6)); clip(g, d, () => { for (const dx of [-0.5, 0, 0.5]) line(g, qc([cx + dx * 0.2 * rx, cy - ry * 1.28], [cx + dx * rx, cy - ry * 1.1], [cx + dx * 1.4 * rx, cy - ry * 0.5]), 1.8, mulc(hc, 0.6)); }); P(g, d); fillLine(g, null, HLW, HLINE); ell(g, cx, cy - ry * 1.29, 6, 4, mulc(hc, 0.8), 2.5);
      const v = [...qc([cx - rx * 0.9, cy - ry * 0.52], [cx, cy - ry * 0.66], [cx + rx * 0.95, cy - ry * 0.52]), ...qc([cx + rx * 0.95, cy - ry * 0.52], [cx + 6, cy - ry * 0.22], [cx - rx * 0.9, cy - ry * 0.52])]; softShade(g, v, cx, cy - ry * 0.45, rx, mulc(hc, 0.9), mulc(hc, 0.55)); P(g, v); fillLine(g, null, HLW, HLINE); },
  },
};
const humanBody = (g, o, opts = {}) => {
  const { pose = 'stand', L = 'hang', R = 'hang', propL = null, propR = null, headTilt = 0 } = opts;
  const kid = !!o.kid, k = kid ? 0.72 : 1, [skin, sh] = o.skin ? [o.skin, o.skinSh ?? mulc(o.skin, 0.65)] : (HSKIN[o.skinTone ?? 'morena'] ?? HSKIN.morena);
  const hipY0 = kid ? -250 : -360, oy = pose === 'sit' ? -hipY0 : 0;
  const Y = { knee: (kid ? -130 : -190) + oy, hip: hipY0 + oy, waist: (kid ? -300 : -432) + oy, sh: (kid ? -385 : -556) + oy, neck: (kid ? -398 : -572) + oy };
  const rx = kid ? 53 : 56, ry = kid ? 64 : 71, hcx = 0, hcy = Y.neck - (kid ? 56 : 64), u = ry / 68;
  const sw = kid ? 44 : 60, ww = kid ? 36 : 44, hw = kid ? 38 : 50, pantsC = o.pants ?? '#3b3a44', limbSk = o.limb ?? skin, limbSh = o.limb ? mulc(o.limb, 0.6) : sh;
  const skirt = o.skirt ? (pose === 'sit' ? Y.hip + (o.skirt === 'long' ? (kid ? 120 : 160) : (kid ? 62 : 92)) : o.skirt === 'long' ? (kid ? -40 : -70) + oy : Y.knee + (kid ? 14 : 22)) : null;
  const tilt = (fn) => { g.save(); if (headTilt) { g.translate(hcx, hcy + ry); g.rotate(headTilt * D2R); g.translate(-hcx, -(hcy + ry)); } fn(); g.restore(); };
  const hairC = o.hair ?? '#2b211c', hs = o.hairStyle ?? 'short';
  // hair behind everything
  if (HHAIR.back[hs]) { if (hs === 'ghost') HHAIR.back[hs](g, hcx, hcy, rx, ry, hairC, o); else tilt(() => HHAIR.back[hs](g, hcx, hcy, rx, ry, hairC, o)); }
  // legs
  const legW = kid ? [26, 19, 14] : [34, 24, 17];
  for (const s of [-1, 1]) { const ph = opts.walk == null ? 0 : Math.sin(2 * Math.PI * (opts.walk + (s > 0 ? 0.5 : 0))), up = Math.max(0, ph) * 30 * k, sw2 = ph * 9 * k;
    let hip = [s * (kid ? 16 : 22), Y.hip - 6], knee, ank;
    if (pose === 'sit') { knee = [s * (kid ? 27 : 36), Y.hip + (kid ? 52 : 74)]; ank = [s * (kid ? 22 : 28), Y.hip + (kid ? 132 : 186)]; }
    else { knee = [s * (kid ? 17 : 23) + sw2 * 0.6, Y.knee - up * 0.5]; ank = [s * (kid ? 16 : 22) + sw2, -16 * k - up]; }
    const thigh = qc(hip, hlerp(hip, knee, 0.5), knee, 6), shin = qc(knee, [hlerp(knee, ank, 0.5)[0] + s * 2, hlerp(knee, ank, 0.5)[1]], ank, 6);
    const legC = o.legs === 'long' ? pantsC : limbSk, legS = o.legs === 'long' ? mulc(pantsC, 0.55) : limbSh, thC = o.legs ? pantsC : limbSk, thS = o.legs ? mulc(pantsC, 0.55) : limbSh;
    const kneeM = [knee[0] + s * 2, knee[1]]; jointLimb(g, hip, kneeM, ank, legW[0], legW[2], legC, legS);
    if (o.legs === 'shorts') { const hm = hlerp(hip, knee, 0.85); shadedLimb(g, [hip, hlerp(hip, hm, 0.5), hm], legW[0] + 4, legW[1] + 8, thC, thS); }
    if (o.legs === 'long') line(g, [[knee[0] - legW[1] * 0.3, knee[1] + 6], [knee[0] + legW[1] * 0.2, knee[1] + 14]], 1.6, 'rgba(30,20,30,0.35)');
    foot(g, ank[0] - s * 4, ank[1] + 10 * k, s, { ...o, limb: limbSk }, kid ? 0.85 : 1.05); }
  // arms
  const S = (s) => [s * (sw - 3), Y.sh + 16], UA = (kid ? 84 : 112), FA = (kid ? 78 : 104);
  const ARMH = { reach: [[0.42, 0.95], [0.95, 1.85]], lap: [[0.18, 1.0], [-0.3, 1.9]], hang: [[0.14, 1], [0.16, 1.98]], hip: [[0.5, 0.82], [0.06, 1.38]], wave: [[0.52, -0.2], [0.66, -1.1]], up: [[0.24, -0.92], [0.26, -1.9]], point: [[0.76, 0.28], [1.7, 0.1]], hold: [[0.24, 0.98], [-0.36, 1.02]],
    holdUp: [[0.62, 0.8], [0.42, 0.02]], staff: [[0.3, 0.98], [0.42, 1.36]], cross: [[0.16, 0.92], [-0.48, 0.98]], thumb: [[0.48, 0.66], [0.74, 0.08]], chin: [[0.72, 0.72], null], mouth: [[0.8, 0.62], null] };
  const armPts = (s, p0) => { const sp = S(s), pa = (name) => { const A = ARMH[name] ?? ARMH.hang; const e = [sp[0] + s * A[0][0] * UA, sp[1] + A[0][1] * UA];
      const h = A[1] ? [sp[0] + s * A[1][0] * UA, sp[1] + A[1][1] * UA] : name === 'chin' ? [hcx + s * 14, hcy + ry * 0.95] : [hcx + s * 16, hcy + ry * 0.62]; return [e, h]; };
    if (p0 && typeof p0 === 'object') { const [ea, ha] = pa(p0.a), [eb, hb] = pa(p0.b); return [sp, hlerp(ea, eb, p0.t), hlerp(ha, hb, p0.t)]; } const [e, h] = pa(p0); return [sp, e, h]; };
  const pname = (p) => (p && typeof p === 'object' ? (p.t < 0.5 ? p.a : p.b) : p), front = new Set(['hold', 'chin', 'mouth', 'cross', 'lap']);
  const aw = kid ? [23, 19, 14] : [30, 24, 17];
  const drawArm = (s, p0, prop) => { const [a, e, h] = armPts(s, p0), pose = pname(p0), upper = qc(a, hlerp(a, e, 0.5), e, 6), fore = qc(e, hlerp(e, h, 0.5), h, 6);
    const sc = o.sleeveCol ?? o.top ?? '#888888', ss = mulc(sc, 0.6);
    jointLimb(g, a, e, h, aw[0], aw[2], o.sleeve === 'long' ? sc : limbSk, o.sleeve === 'long' ? ss : limbSh);
    if (prop && PROPS[prop] && prop !== 'pipe') PROPS[prop](g, h[0], h[1]);
    // hand: palm, thumb, finger creases (claws for the ghost)
    const d = [h[0] - e[0], h[1] - e[1]], ang = Math.atan2(d[1], d[0]); g.save(); g.translate(h[0], h[1]); g.rotate(ang - Math.PI / 2); const hk = kid ? 0.8 : 1;
    if (o.claws) { for (let i = 0; i < 4; i++) { const dx = (i - 1.5) * 4.6 * hk; line(g, qc([dx, 4], [dx * 1.5, 22 * hk], [dx * 1.1, (38 + (i === 1 || i === 2 ? 7 : 0)) * hk]), 3.4 * hk, limbSk); line(g, [[dx * 1.1, (36 + (i === 1 || i === 2 ? 7 : 0)) * hk], [dx * 1.1, (42 + (i === 1 || i === 2 ? 7 : 0)) * hk]], 2.6, '#1a1418'); } ell(g, 0, 0, 10 * hk, 11 * hk, limbSk, 2.5); }
    else { ell(g, 0, 4 * hk, 10.5 * hk, 12.5 * hk, limbSk, 3); ell(g, -s * 9 * hk, -1 * hk, 4.2 * hk, 7 * hk, limbSk, 2.6, s * 0.5); for (const dx of [-4, 0, 4]) line(g, [[dx * hk, 9 * hk], [dx * hk, 14 * hk]], 1.2, 'rgba(60,30,30,0.45)');
      if (pose === 'point') { g.restore(); line(g, [[h[0], h[1]], [h[0] + s * 24 * hk, h[1] - 2]], 8 * hk, HLINE); line(g, [[h[0], h[1]], [h[0] + s * 23 * hk, h[1] - 2]], 5 * hk, limbSk); g.save(); } }
    g.restore(); };
  [[-1, L, propL], [1, R, propR]].forEach(([s, p, pr]) => { if (!front.has(pname(p))) drawArm(s, p, pr); });
  // ghost: legs + back arms fade out toward the floor
  if (o.fade) { g.save(); g.globalCompositeOperation = 'destination-out'; const fg = g.createLinearGradient(0, Y.knee - 40, 0, 10); fg.addColorStop(0, 'rgba(0,0,0,0)'); fg.addColorStop(1, 'rgba(0,0,0,1)'); g.fillStyle = fg; g.fillRect(-hw - 70, Y.knee - 40, 2 * hw + 140, 300); g.restore(); }
  // neck
  const nw = kid ? 13 : 16, neck = [[-nw, hcy + ry * 0.6], [nw, hcy + ry * 0.6], [nw + 3, Y.neck + 8], [-nw - 3, Y.neck + 8]]; P(g, neck); g.fillStyle = skin; g.fill();
  g.save(); P(g, neck); g.clip(); g.fillStyle = sh; g.globalAlpha = 0.6; g.beginPath(); g.ellipse(0, hcy + ry * 0.7, rx * 0.7, 16, 0, 0, 7); g.fill(); g.globalAlpha = 0.35; g.fillRect(nw * 0.2, hcy, nw, 200); g.restore(); P(g, neck); fillLine(g, null, 3.5, HLINE);
  // torso (+ skirt)
  const bot = skirt ?? Y.hip + 10, flare = skirt ? (kid ? 16 : 22) : 0;
  const torso = [[-16, Y.neck + 2], ...qc([-16, Y.neck + 2], [-sw + 6, Y.sh - 6], [-sw, Y.sh + 22]), ...qc([-sw, Y.sh + 22], [-sw + 2, Y.sh + 70], [-ww, Y.waist]),
    ...(skirt ? qc([-ww, Y.waist], [-hw - 4, Y.hip], [-hw - flare, skirt]) : qc([-ww, Y.waist], [-hw - 2, Y.hip - 30], [-hw, Y.hip + 8])), ...(skirt ? qc([-hw - flare, skirt], [0, skirt + 8], [hw + flare, skirt]) : qc([-hw, Y.hip + 8], [0, Y.hip + 16], [hw, Y.hip + 8])),
    ...(skirt ? qc([hw + flare, skirt], [hw + 4, Y.hip], [ww, Y.waist]) : qc([hw, Y.hip + 8], [hw + 2, Y.hip - 30], [ww, Y.waist])), ...qc([ww, Y.waist], [sw - 2, Y.sh + 70], [sw, Y.sh + 22]), ...qc([sw, Y.sh + 22], [sw - 6, Y.sh - 6], [16, Y.neck + 2])];
  const b = { cx: 0, x0: -sw, x1: sw, y0: Y.neck - 2, y1: bot, w: 2 * sw, h: bot - Y.neck + 2 }, bcy = (b.y0 + b.y1) / 2;
  g.save(); P(g, torso); g.clip(); (OUTFIT[o.outfit ?? 'tee'])(g, b, o); clothFinish(g, b, o, bcy);
  if (!skirt && o.outfit !== 'kamison') { g.fillStyle = 'rgba(30,20,30,0.25)'; g.fillRect(-sw, Y.waist + 6, 2 * sw, 3); }
  g.restore(); P(g, torso); fillLine(g, null, HLW + 0.8, HLINE);
  // seated lap: thighs come toward the viewer, seen slightly from above (front view of a sitting person)
  if (pose === 'sit') { const lapTop = Y.hip - 8, kY = Y.hip + (kid ? 52 : 74);
    if (!skirt) { for (const s of [-1, 1]) { const cx = s * (kid ? 19 : 25), w = (kid ? 30 : 40);
        const th = [[cx - w / 2, lapTop], [cx + w / 2, lapTop], ...qc([cx + w / 2 + s * 2, lapTop + 30], [cx + w / 2 + 4, kY + 4], [cx, kY + 12]), ...qc([cx, kY + 12], [cx - w / 2 - 4, kY + 4], [cx - w / 2 - s * 2, lapTop + 30])];
        P(g, th); const gr = g.createLinearGradient(0, lapTop, 0, kY + 12); gr.addColorStop(0, mulc(pantsC, 1.35)); gr.addColorStop(0.7, pantsC); gr.addColorStop(1, mulc(pantsC, 0.8)); g.fillStyle = gr; g.fill();
        g.save(); P(g, th); g.clip(); line(g, qc([cx + s * w * 0.3, lapTop + 6], [cx + s * w * 0.42, (lapTop + kY) / 2], [cx + s * w * 0.2, kY + 6]), w * 0.3, 'rgba(20,10,30,0.18)');
        line(g, qc([cx - w * 0.3, kY - 6], [cx, kY - 12], [cx + w * 0.3, kY - 6]), 1.6, 'rgba(30,20,30,0.35)'); g.restore(); P(g, th); fillLine(g, null, HLW, HLINE); }
      g.fillStyle = mulc(o.top ?? '#888888', 0.95); }
    else { const sc = o.skirtCol ?? o.top ?? '#888888';
      g.save(); P(g, torso); g.clip(); const gr = g.createLinearGradient(0, lapTop - 10, 0, skirt); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.18)'); gr.addColorStop(1, 'rgba(0,0,0,0.12)'); g.fillStyle = gr; g.fillRect(-hw - 40, lapTop - 10, 2 * hw + 80, skirt - lapTop + 20);
      line(g, qc([-4, lapTop + 4], [0, (lapTop + skirt) / 2], [-2, skirt - 2]), 6, 'rgba(30,20,30,0.18)');
      for (const s of [-1, 1]) { line(g, qc([s * (hw - 6), lapTop + 20], [s * (hw - 2), (lapTop + skirt) / 2], [s * (hw + 6), skirt - 10]), 2, 'rgba(30,20,30,0.22)'); } g.restore();
      for (const s of [-1, 1]) { const kx = s * (kid ? 20 : 27); line(g, qc([kx - 18, skirt - 2], [kx, skirt + 7], [kx + 18, skirt - 2]), HLW, HLINE); } } }
  if (o.sleeve) { const sc = o.sleeveCol ?? o.top ?? '#888888'; for (const [s, p] of [[-1, L], [1, R]]) { if (front.has(pname(p))) continue; const [a, e] = armPts(s, p), m = hlerp(a, e, o.sleeve === 'long' ? 0.35 : 0.48);
      const st = [hlerp(a, [0, a[1]], 0.3), a, m]; shadedLimb(g, st, aw[0] + 6, aw[0] + 5, sc, mulc(sc, 0.6)); } }
  [[-1, L, propL], [1, R, propR]].forEach(([s, p, pr]) => { if (front.has(pname(p))) { drawArm(s, p, pr); if (o.sleeve) { const sc = o.sleeveCol ?? o.top ?? '#888888', [a, e] = armPts(s, p); shadedLimb(g, [hlerp(a, [0, a[1]], 0.3), a, hlerp(a, e, o.sleeve === 'long' ? 0.35 : 0.48)], aw[0] + 6, aw[0] + 5, sc, mulc(sc, 0.6)); } } });
  // head
  tilt(() => {
    for (const s of [-1, 1]) { ell(g, hcx + s * (rx - 2), hcy + 4, 9, 15, skin, 3); line(g, qc([hcx + s * (rx + 1), hcy - 4], [hcx + s * (rx + 5), hcy + 4], [hcx + s * (rx + 1), hcy + 12]), 1.6, sh); }
    const hp = []; for (let i = 0; i < 72; i++) { const t = i / 72 * Math.PI * 2, sy = Math.sin(t); hp.push([hcx + rx * Math.cos(t) * (1 - 0.16 * Math.max(0, sy) * Math.max(0, sy)), hcy + ry * sy]); }
    if (o.glow) { g.save(); g.shadowColor = o.glow; g.shadowBlur = 50; P(g, hp); g.fillStyle = skin; g.fill(); g.fill(); g.restore(); }
    softShade(g, hp, hcx, hcy, ry, skin, sh);
    if (o.veins) { g.save(); P(g, hp); g.clip(); HSEED = 5; for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { let x = hcx + s * (rx - 4 - hrnd() * 6), y = hcy - 30 + i * 20; const pts = [[x, y]]; for (let q = 0; q < 5; q++) { x -= s * (5 + hrnd() * 6); y += (hrnd() - 0.5) * 12; pts.push([x, y]); } line(g, pts, 1.3, 'rgba(70,86,120,0.5)'); } g.restore(); }
    P(g, hp); fillLine(g, null, HLW + 0.6, HLINE);
    humanFace(g, hcx, hcy + 4, u, { ...o, ghost: !!o.veins }, opts, skin, sh);
    if (o.glasses === 'round') { for (const s of [-1, 1]) { ell(g, hcx + s * 20 * u, hcy, 15 * u, 13 * u, 'rgba(255,255,255,0.18)', 2.6); } line(g, [[hcx - 5 * u, hcy - 1], [hcx + 5 * u, hcy - 1]], 2.4); for (const s of [-1, 1]) line(g, [[hcx + s * 35 * u, hcy - 2], [hcx + s * (rx - 2), hcy - 4]], 2.2); }
    const front = o.hat ?? (hs === 'long' || hs === 'bun' || hs === 'pigtails' ? 'fem' : hs); if (HHAIR.front[front]) HHAIR.front[front](g, hcx, hcy, rx, ry, hairC, o);
  });
  // hand-to-face gestures go OVER the face: redraw those arms after the head
  [[-1, L, propL], [1, R, propR]].forEach(([s, p, pr]) => { const n = pname(p); if (n === 'mouth' || n === 'chin') { drawArm(s, p, pr); const [, e] = armPts(s, p); ell(g, e[0], e[1], aw[1] * 0.5, aw[1] * 0.5, o.limb ?? skin, 0); } });
};

// "Palit" (Kwentong Kilabot ep 7): NEW cast in the locked Ricks style (human.js renderer). All characters are fictional.
// Outfits: daster (Lorna's floral house dress), pjkid (Bea's pink star pajamas). Props: supotblk (tied black bag), papel (small note).

HEXP.titig = { eye: 'stare', brow: [0, 0], mouth: 'flat' };          // fake Bea: no blink, no feeling
HEXP.ngisi = { eye: 'stare', brow: [-3, -3], mouth: 'smile' };       // the second Lorna
HEXP.kaba = { eye: 'wide', brow: [-7, 4], mouth: 'tense', sweat: true };
HEXP.patay = { eye: 'hollow', brow: null, mouth: 'flat' };        // final scare: empty doll sockets
HEXP.ngisih = { eye: 'hollow', brow: null, mouth: 'flat' };       // second Lorna reveal (wide grin drawn by the hair overlay)

// ---- uncanny overlays (drawn after the face, then the long front hair) ----
// a too-wide thin smile that does not reach the eyes; 'w' = how far toward the ears
function wideSmile(g, cx, cy, rx, ry, w, teeth) { const my = cy + ry * 0.5, wd = rx * w;
  const top = qc([cx - wd, my - ry * 0.18], [cx, my + ry * 0.06], [cx + wd, my - ry * 0.18]), bot = qc([cx + wd, my - ry * 0.18], [cx, my + ry * (teeth ? 0.3 : 0.14)], [cx - wd, my - ry * 0.18]);
  const mouth = [...top, ...bot]; P(g, mouth); g.fillStyle = '#14070a'; g.fill();
  if (teeth) { g.save(); P(g, mouth); g.clip(); for (let i = -11; i <= 11; i++) { const x = cx + i * wd / 11.5, tw = wd / 13; P(g, [[x - tw, my - ry * 0.2], [x + tw, my - ry * 0.2], [x + tw * 0.6, my - ry * 0.02], [x - tw * 0.6, my - ry * 0.02]]); fillLine(g, '#dcd4c0', 1, '#3a2a2a'); } g.restore(); }
  line(g, top, 2.6, '#1a0c10'); line(g, bot, 1.6, '#1a0c10');
  for (const s of [-1, 1]) line(g, [[cx + s * wd, my - ry * 0.18], [cx + s * (wd + rx * 0.06), my - ry * 0.3]], 1.8, '#1a0c10'); }
// sunken porcelain sockets + a crack running through one eye
function dollMarks(g, cx, cy, rx, ry) { g.save(); g.globalCompositeOperation = 'multiply';
  for (const s of [-1, 1]) { const r = g.createRadialGradient(cx + s * rx * 0.36, cy + ry * 0.02, 2, cx + s * rx * 0.36, cy + ry * 0.02, rx * 0.34); r.addColorStop(0, 'rgba(70,50,70,0.55)'); r.addColorStop(1, 'rgba(70,50,70,0)'); g.fillStyle = r; g.fillRect(cx - rx, cy - ry, rx * 2, ry * 2); }
  g.restore(); line(g, [[cx - rx * 0.55, cy - ry * 0.55], [cx - rx * 0.42, cy - ry * 0.2], [cx - rx * 0.36, cy + ry * 0.05], [cx - rx * 0.44, cy + ry * 0.3], [cx - rx * 0.3, cy + ry * 0.55]], 2.2, '#3a2a30'); }
HHAIR.back.longwide = (g, cx, cy, rx, ry, c, o) => HHAIR.back.long(g, cx, cy, rx, ry, c, o);
HHAIR.front.longwide = (g, cx, cy, rx, ry, c, o) => { dollMarks(g, cx, cy, rx, ry); wideSmile(g, cx, cy, rx, ry, 0.82, true); HHAIR.front.fem(g, cx, cy, rx, ry, c, o); };
HHAIR.back.longdoll = (g, cx, cy, rx, ry, c, o) => HHAIR.back.long(g, cx, cy, rx, ry, c, o);
HHAIR.front.longdoll = (g, cx, cy, rx, ry, c, o) => { dollMarks(g, cx, cy, rx, ry); wideSmile(g, cx, cy, rx, ry, 0.5, false); HHAIR.front.fem(g, cx, cy, rx, ry, c, o); };
HHAIR.back.longcrack = (g, cx, cy, rx, ry, c, o) => HHAIR.back.long(g, cx, cy, rx, ry, c, o);
HHAIR.front.longcrack = (g, cx, cy, rx, ry, c, o) => { dollMarks(g, cx, cy, rx, ry); HHAIR.front.fem(g, cx, cy, rx, ry, c, o); };

// ---- props ----
PROPS.supotblk = (g, x, y) => { P(g, [[x - 30, y - 70], [x + 30, y - 70], [x + 36, y + 4], [x - 36, y + 4]]); fillLine(g, '#16161a', 3, FC);
  P(g, [[x - 8, y - 70], [x - 14, y - 96], [x + 14, y - 96], [x + 8, y - 70]]); fillLine(g, '#16161a', 3, FC); ell(g, x, y - 80, 10, 5, '#26262c', 2); };
PROPS.papel = (g, x, y) => { P(g, [[x - 18, y - 30], [x + 20, y - 34], [x + 22, y - 4], [x - 16, y]]); fillLine(g, '#f6f2e6', 2.5, FC);
  line(g, [[x - 10, y - 18], [x + 12, y - 20]], 3, '#c21f1f'); };

// ---- outfits ----
// Lorna: faded floral daster (house dress) with a pocket
OUTFIT.daster = (g, b, o) => { const c = o.top ?? '#6a8ab8'; g.fillStyle = c; g.fillRect(b.x0 - 20, b.y0 - 20, b.w + 40, b.h + 90);
  for (let i = 0; i < 22; i++) { const x = b.cx + Math.sin(i * 2.3) * 64, y = b.y0 + 10 + i * 11; ell(g, x, y, 7, 7, '#e8eef6', 1); ell(g, x, y, 2.5, 2.5, '#f2c14e', 0); }
  P(g, [[b.cx + 18, b.y0 + 120], [b.cx + 54, b.y0 + 120], [b.cx + 54, b.y0 + 150], [b.cx + 18, b.y0 + 150]]); fillLine(g, mulc(c, 0.85), 2, FC);
  line(g, [[b.cx - 22, b.y0 + 2], [b.cx, b.y0 + 22], [b.cx + 22, b.y0 + 2]], 3, mulc(c, 0.6)); };
// Bea: pink pajamas with yellow stars
OUTFIT.pjkid = (g, b, o) => { const c = o.top ?? '#f2a8c0'; g.fillStyle = c; g.fillRect(b.x0 - 20, b.y0 - 20, b.w + 40, b.h + 40);
  for (let i = 0; i < 9; i++) { const x = b.cx + Math.sin(i * 2.7) * 50, y = b.y0 + 20 + i * 22; ell(g, x, y, 5, 5, '#f6d84a', 1); }
  for (let i = 0; i < 4; i++) ell(g, b.cx, b.y0 + 24 + i * 34, 3.5, 3.5, '#ffffff', 1.5);
  g.fillStyle = o.pants ?? c; g.fillRect(b.x0 - 20, b.y1 - 6, b.w + 40, 40); line(g, [[b.x0 - 20, b.y1 - 6], [b.x1 + 20, b.y1 - 6]], 3); };


// "Parehong Bench": NEW cast in the locked human style (o.real). All characters are fictional.
// Outfits: barong (Jun's embroidered barong Tagalog), sundress (young Mia), cardigan (old Mia), polo (old Jun).
// Props: ringbox (open red box with a ring), rosa (one long-stem red rose).
HEXP.lungkot = { eye: 'half', brow: [-7, 5], mouth: 'frown' };
HEXP.ngiti = { eye: 'happy', brow: [-4, -2], mouth: 'smile' };
HEXP.luha = { eye: 'happy', brow: [-8, 4], mouth: 'smile' };
PROPS.ringbox = (g, x, y) => { P(g, [[x - 20, y - 6], [x + 20, y - 6], [x + 20, y + 18], [x - 20, y + 18]]); fillLine(g, '#9e1b2c', 3, FC);
  P(g, [[x - 20, y - 6], [x + 20, y - 6], [x + 24, y - 34], [x - 16, y - 34]]); fillLine(g, '#c22a3e', 3, FC);
  P(g, [[x - 14, y - 4], [x + 14, y - 4], [x + 14, y + 6], [x - 14, y + 6]]); fillLine(g, '#f4e8ea', 1.5, FC);
  g.beginPath(); g.ellipse(x, y - 10, 9, 8, 0, 0, Math.PI * 2); g.lineWidth = 3.4; g.strokeStyle = '#e8c24a'; g.stroke(); ell(g, x, y - 19, 4, 3.4, '#e9f6ff', 1.5); };
PROPS.rosa = (g, x, y) => { line(g, qc([x, y + 6], [x + 6, y - 50], [x + 2, y - 100]), 4.5, '#2f6b2a');
  for (const [dx, dy, s] of [[-1, -46, -1], [1, -70, 1]]) { P(g, [[x + dx * 2, y + dy], [x + s * 22, y + dy - 10], [x + s * 10, y + dy + 6]]); fillLine(g, '#3d8a34', 2, FC); }
  ell(g, x + 2, y - 112, 16, 15, '#b3122a', 3); ell(g, x + 2, y - 114, 9, 8, '#d42a40', 2); line(g, qc([x - 6, y - 118], [x + 2, y - 108], [x + 10, y - 118]), 2, '#7a0c1c'); };
const embroid = (g, b, col) => { for (let i = 0; i < 7; i++) { const y = b.y0 + 18 + i * 20; for (const s of [-1, 1]) { line(g, qc([b.cx + s * 8, y], [b.cx + s * 20, y - 8], [b.cx + s * 30, y + 2]), 1.6, col); g.beginPath(); g.arc(b.cx + s * 32, y + 4, 3, 0, Math.PI * 2); g.lineWidth = 1.4; g.strokeStyle = col; g.stroke(); } } };
OUTFIT.barong = (g, b, o) => { const c = o.top ?? '#f1e8d2'; g.fillStyle = c; g.fillRect(b.x0 - 20, b.y0 - 20, b.w + 40, b.h + 40);
  g.fillStyle = 'rgba(255,255,255,0.35)'; for (let x = b.x0 - 20; x < b.x1 + 20; x += 6) g.fillRect(x, b.y0 - 20, 1.2, b.h + 40);
  embroid(g, b, '#c9b78e'); for (let k = 0; k < 5; k++) ell(g, b.cx, b.y0 + 20 + k * 26, 3, 3, '#ffffff', 1.4);
  line(g, qc([b.cx - 26, b.y0 - 4], [b.cx, b.y0 + 8], [b.cx + 26, b.y0 - 4]), 3);
  g.fillStyle = o.pants ?? '#22232c'; g.fillRect(b.x0 - 20, b.y1 + 6, b.w + 40, 60); };
OUTFIT.polo = (g, b, o) => { const c = o.top ?? '#7d97b5'; g.fillStyle = c; g.fillRect(b.x0 - 20, b.y0 - 20, b.w + 40, b.h + 40);
  for (const s of [-1, 1]) { P(g, [[b.cx, b.y0 + 4], [b.cx + s * 34, b.y0 - 8], [b.cx + s * 26, b.y0 + 18]]); fillLine(g, mulc(c, 1.15), 2.5); }
  for (const k of [22, 42]) ell(g, b.cx, b.y0 + k, 3.5, 3.5, '#f4f0e6', 1.5); P(g, [[b.cx + 22, b.y0 + 50], [b.cx + 50, b.y0 + 50], [b.cx + 50, b.y0 + 76], [b.cx + 22, b.y0 + 76]]); fillLine(g, mulc(c, 0.9), 2);
  g.fillStyle = o.pants ?? '#5a5244'; g.fillRect(b.x0 - 20, b.y1 + 6, b.w + 40, 60); line(g, [[b.x0 - 20, b.y1 + 6], [b.x1 + 20, b.y1 + 6]], 2.5); };
OUTFIT.sundress = (g, b, o) => { const c = o.top ?? '#f2c94c'; g.fillStyle = c; g.fillRect(b.x0 - 20, b.y0 - 20, b.w + 40, b.h + 90);
  for (let i = 0; i < 26; i++) { const x = b.cx + Math.sin(i * 2.1) * 66, y = b.y0 + 8 + i * 10; ell(g, x, y, 5, 5, '#ffffff', 0); ell(g, x, y, 2, 2, '#e07a2e', 0); }
  g.fillStyle = mulc(c, 0.8); g.fillRect(b.x0 - 20, b.y0 + 104, b.w + 40, 10); line(g, [[b.cx - 26, b.y0 - 2], [b.cx, b.y0 + 18], [b.cx + 26, b.y0 - 2]], 2.6, mulc(c, 0.55)); };
OUTFIT.cardigan = (g, b, o) => { const c = o.top ?? '#b9a3c9', ins = o.inner ?? '#f3ece0'; g.fillStyle = ins; g.fillRect(b.x0 - 20, b.y0 - 20, b.w + 40, b.h + 90);
  for (const s of [-1, 1]) { P(g, [[b.cx + s * 14, b.y0 - 20], [b.cx + s * (b.w / 2 + 30), b.y0 - 20], [b.cx + s * (b.w / 2 + 30), b.y1 + 90], [b.cx + s * 30, b.y1 + 90], [b.cx + s * 22, b.y0 + 60]]); fillLine(g, c, 2.6);
    for (let k = 0; k < 4; k++) ell(g, b.cx + s * 26, b.y0 + 70 + k * 28, 3.4, 3.4, mulc(c, 0.6), 1.2); }
  g.fillStyle = 'rgba(0,0,0,0.06)'; for (let y = b.y0 - 20; y < b.y1 + 90; y += 5) g.fillRect(b.x0 - 20, y, b.w + 40, 1.5); };
Object.assign(FABRIC_OF, { barong: 'weave', polo: 'knit', sundress: 'weave', cardigan: 'knit' });
// tears: a hair style variant that draws wet streaks + drops under both eyes, then the normal front hair
const tears = (g, cx, cy, ry) => { const u = ry / 68, ey = cy - 4 * u;
  for (const s of [-1, 1]) { const x = cx + s * 22 * u; line(g, qc([x, ey + 10 * u], [x + s * 3 * u, ey + 26 * u], [x + s * 1 * u, ey + 42 * u]), 3.2 * u, 'rgba(190,225,250,0.75)');
    P(g, [[x + s * 1 * u, ey + 38 * u], [x - 4 * u + s * u, ey + 47 * u], [x + s * u, ey + 52 * u], [x + 5 * u + s * u, ey + 47 * u]]); fillLine(g, '#cdeafc', 1.6, '#2c1c27'); } };
for (const hs of ['bun', 'long']) { HHAIR.back[hs + 'tear'] = (g, cx, cy, rx, ry, c, o) => HHAIR.back[hs](g, cx, cy, rx, ry, c, o);
  HHAIR.front[hs + 'tear'] = (g, cx, cy, rx, ry, c, o) => { tears(g, cx, cy, ry); HHAIR.front.fem(g, cx, cy, rx, ry, c, o); }; }

// "OFW" (DARK PSYCHE): additions in the same locked human style. All characters are fictional.
// Outfits: school (Bea's white blouse, navy skirt, ribbon). Props: drawings (bundle of crayon drawings), photo (a small family photo), maleta (a suitcase handle in hand).
HEXP.pagod = { eye: 'half', brow: [-3, 3], mouth: 'flat' };
HEXP.takot = { eye: 'dot', brow: [-8, 6], mouth: 'tinyfrown' };
HHAIR.back.shorttear = (g, cx, cy, rx, ry, c, o) => (HHAIR.back.short ? HHAIR.back.short(g, cx, cy, rx, ry, c, o) : 0);
HHAIR.front.shorttear = (g, cx, cy, rx, ry, c, o) => { tears(g, cx, cy, ry); HHAIR.front.short(g, cx, cy, rx, ry, c, o); };
OUTFIT.school = (g, b, o) => { const c = o.top ?? '#f4f4f0', sk = o.skirtCol ?? '#26335a'; g.fillStyle = c; g.fillRect(b.x0 - 20, b.y0 - 20, b.w + 40, b.h + 40);
  for (const s of [-1, 1]) { P(g, [[b.cx, b.y0 + 6], [b.cx + s * 36, b.y0 - 8], [b.cx + s * 26, b.y0 + 22]]); fillLine(g, '#ffffff', 2.5); }
  P(g, [[b.cx - 12, b.y0 + 8], [b.cx + 12, b.y0 + 8], [b.cx + 6, b.y0 + 40], [b.cx, b.y0 + 30], [b.cx - 6, b.y0 + 40]]); fillLine(g, '#2c4a8a', 2, FC);
  ell(g, b.cx - 30, b.y0 + 60, 9, 5, '#26335a', 1.5);
  const wy = Math.min(b.y1 - 40, b.y0 + 190); g.fillStyle = sk; g.fillRect(b.x0 - 30, wy, b.w + 60, b.y1 - wy + 40); line(g, [[b.x0 - 30, wy], [b.x1 + 30, wy]], 3, FC); for (let x = b.x0 - 8; x < b.x1 + 20; x += 20) line(g, [[x, wy + 8], [x + (x - b.cx) * 0.12, b.y1 + 30]], 2.2, mulc(sk, 0.62)); };
Object.assign(FABRIC_OF, { school: 'weave' });
PROPS.drawings = (g, x, y) => { for (let i = 0; i < 4; i++) { const dx = i * 4 - 6, dy = -i * 5; P(g, [[x - 40 + dx, y - 30 + dy], [x + 40 + dx, y - 34 + dy], [x + 42 + dx, y + 26 + dy], [x - 38 + dx, y + 30 + dy]]); fillLine(g, ['#fbf6e8', '#f6efdc', '#fffaf0', '#f2ead4'][i], 2.4, FC); }
  const X = x + 6, Y = y - 15; line(g, [[X - 26, Y + 14], [X - 26, Y - 2]], 3, '#2c6bd0'); ell(g, X - 26, Y - 8, 6, 6, null, 2.5); line(g, [[X - 6, Y + 14], [X - 6, Y]], 3, '#d0402c'); ell(g, X - 6, Y - 6, 5, 5, null, 2.5);
  P(g, [[X + 18, Y - 6], [X + 24, Y - 12], [X + 30, Y - 6], [X + 24, Y + 4]]); fillLine(g, '#e8405a', 1.5, '#a01a30'); line(g, [[X - 34, Y + 22], [X + 34, Y + 20]], 2, '#3d8a34');
  line(g, [[x - 2, y - 40], [x - 2, y + 24]], 4, '#c9a45a'); };
PROPS.photo = (g, x, y) => { P(g, [[x - 26, y - 20], [x + 26, y - 22], [x + 27, y + 18], [x - 25, y + 20]]); fillLine(g, '#ffffff', 2.5, FC); P(g, [[x - 21, y - 15], [x + 21, y - 17], [x + 22, y + 10], [x - 20, y + 12]]); fillLine(g, '#8fb2d0', 1.5, FC);
  for (const [dx, h, c] of [[-10, 14, '#3a5a8a'], [2, 12, '#c0405a'], [11, 7, '#e8b040']]) { ell(g, x + dx, y + 2 - h, 3.5, 3.5, '#c58a5a', 1); line(g, [[x + dx, y + 10], [x + dx, y + 4 - h]], 4, c); } };
PROPS.maleta = (g, x, y) => { P(g, [[x - 8, y - 6], [x + 8, y - 6], [x + 8, y + 70], [x - 8, y + 70]]); fillLine(g, '#3a3c44', 2.5, FC);
  P(g, [[x - 60, y + 70], [x + 60, y + 70], [x + 64, y + 230], [x - 64, y + 230]]); fillLine(g, '#5a2e3a', 3.5, FC); line(g, [[x - 60, y + 110], [x + 62, y + 110]], 3, '#3e1e28'); line(g, [[x - 62, y + 190], [x + 63, y + 190]], 3, '#3e1e28');
  for (const s of [-1, 1]) ell(g, x + s * 44, y + 236, 9, 9, '#1c1c20', 2); };
return { rick };
})();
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
const S = {};
let CAPY = 1330;
const SCN = { h1: 'hook', h2: 'hide', b1: 'left', b2: 'driver', b3: 'built', x1: 'bunk', c1: 'call', r1: 'missed', r2: 'night', r3: 'found', r4: 'understand', c2: 'hug', z1: 'cta' };
const CHIPY = 300, BY = '#ffd040', BR = '#ff4a5a', BG = '#2ee07a', BB = '#7cc4ff';
const subAt = (t, cuts) => { let k = 0; for (let i = 0; i < cuts.length; i++) if (t >= cuts[i]) k = i + 1; return [k, k ? cuts[k - 1] : -1]; };
const lit = amb => { const k_ = keep(); lightPass(amb || '#8a8aa8'); k_(); };
const flash = (t, t0, d = .3, col = '255,255,255') => { const q = t - t0; if (q < 0 || q > d) return; reset(); g.fillStyle = `rgba(${col},${1 - q / d})`; g.fillRect(0, 0, W, H); };
const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const bgc = c => { g.fillStyle = c; g.fillRect(-900, -1400, 2880, 5000); };
function shot(t, t0, dur, A, B, o = {}) { const p = eio(clamp((t - t0) / dur)), d = t - t0, hand = o.hand === undefined ? 4 : o.hand, wh = o.whip ? o.whip * Math.exp(-d * 14) : 0;
  const hx = (Math.sin(t * 1.7) + Math.sin(t * 2.9 + 1) * .5) * hand, hy = (Math.cos(t * 1.3) + Math.sin(t * 3.7) * .4) * hand * .8;
  cam(lerp(A[0], B[0], p) + hx + wh, lerp(A[1], B[1], p) + hy, lerp(A[2], B[2], p), lerp(A[3] || 0, B[3] || 0, p) + (o.whip ? Math.exp(-d * 14) * .03 : 0), o.shake || 0, t); }
const jolt = (t, t0, amp = 30) => t < t0 ? 0 : amp * Math.exp(-(t - t0) * 5);
function bigX(t, t0, x = CX, y = 1000, s = 1) { const q = (t - t0) / .35; if (q < 0) return; reset(); g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = BR; g.lineWidth = 46; g.lineCap = 'round'; g.shadowColor = BR; g.shadowBlur = 30; const a = clamp(q * 2), b = clamp(q * 2 - 1);
  g.beginPath(); g.moveTo(-260, -260); g.lineTo(lerp(-260, 260, a), lerp(-260, 260, a)); if (b > 0) { g.moveTo(260, -260); g.lineTo(lerp(260, -260, b), lerp(-260, 260, b)); } g.stroke(); g.restore(); }
// speed lines behind a fast move
function snSpeed(t, a = 1) { reset(); g.save(); g.globalAlpha = a; g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 5; g.beginPath(); for (let i = 0; i < 18; i++) { const y = snH(i) * H, x = ((snH(i + 3) * 1600 - t * 2600) % 1600 + 1600) % 1600 - 300; g.moveTo(x, y); g.lineTo(x + 220, y); } g.stroke(); g.restore(); }
// OTP bubbles popping next to a point
function snOtp(t, t0, x, y) { for (let k = 0; k < 4; k++) { const a = ss(clamp((t - t0 - k * .35) / .2)); if (a <= 0) continue; const by = y - k * 110; g.save(); g.translate(x + (k % 2) * 30, by); g.scale(a, a); snR(0, -40, 300, 80, '#fff', 5, 24); snT('OTP: ' + ['4••9•7', '•3•51•', '7•2••4', '•6•8•1'][k], 150, 2, 36, '#2f7de1'); g.restore(); } }

// ---- h1: the balance drains on frame 1; then the grab at the back of the jeep ----
// the thief's arm whipping the phone out of frame: a dark sleeve, a hand, the lit phone, ghost trails behind
function snWhip(t, t0) { const q = clamp((t - t0) / .42), e = 1 - Math.pow(1 - q, 3);
  for (let gI = 3; gI >= 0; gI--) { const ee = 1 - Math.pow(1 - clamp(q - gI * .07), 3), x = lerp(780, 1400, ee), y = lerp(860, 700, ee); g.save(); g.globalAlpha = gI ? .22 : 1;
    line([[1500, 560], [x, y]], 96, SNK); line([[1500, 560], [x, y]], 82, '#2b2d36'); circ(x, y, 50, SNK); circ(x, y, 44, '#a8714a');
    g.translate(x - 20, y - 70); g.rotate(-.35); snR(-34, -64, 68, 128, '#1f2230', 6, 12); snR(-26, -54, 52, 104, '#2f7de1', 0, 8); g.restore(); }
  reset(); g.save(); g.globalAlpha = .7 * (1 - q); g.strokeStyle = '#fff'; g.lineWidth = 7; g.beginPath(); for (let i = 0; i < 14; i++) { const y = 520 + i * 50, x0 = 700 + snH(i) * 200; g.moveTo(x0, y); g.lineTo(x0 + 400 + snH(i + 4) * 300, y - 40); } g.stroke(); g.restore(); }
// a stamp slammed onto the frame
function snSlam(t, t0, s1, col, y = 900, size = 190) { const q = t - t0; if (q < 0) return; const k = 1 + 2.2 * (1 - ss(clamp(q / .16))); reset(); g.save(); g.translate(CX, y); g.rotate(-.08); g.scale(k, k); g.globalAlpha = clamp(q / .06);
  g.font = `${size}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = size * .14; g.strokeStyle = '#120608'; g.strokeText(s1, 0, 0); g.shadowColor = col; g.shadowBlur = 50; g.fillStyle = col; g.fillText(s1, 0, 0); g.restore(); }

// ================= scenes: OFW. Twelve years siyang nag-abroad; pag-uwi niya, hindi na siya kilala ng anak niya. Ramon, Liza, Bea. Sad, slow, no alarms. =================
const SOFT = '#f4ecdc';
// a quiet title: fades and drifts up, no slam
function ofTitle(t, t0, s1, y = 330, size = 92, col = SOFT, out = 99) { const a = ss(clamp((t - t0) / .5)) * (1 - ss(clamp((t - out) / .4))); if (a <= 0) return; reset(); g.save(); g.globalAlpha = a; g.translate(CX, y + 16 * (1 - a));
  g.font = `${size}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = size * .16; g.strokeStyle = 'rgba(8,6,10,.9)'; g.strokeText(s1, 0, 0); g.shadowColor = 'rgba(255,220,170,.6)'; g.shadowBlur = 24; g.fillStyle = col; g.fillText(s1, 0, 0); g.restore(); }
const soft = (t, t0, d = .5) => { const q = t - t0; if (q < 0 || q > d) return; reset(); g.fillStyle = `rgba(0,0,0,${.85 * (1 - q / d)})`; g.fillRect(0, 0, W, H); };   // a slow dip on cuts, never a flash
const FY = 1660;

// ---- h1: the arrival gate. He comes in with the box, arms opening; on "hindi" Bea steps behind her mother ----
S.hook = (t, u) => { const kH = wx('h1', 'hindi'), kP = wx('h1', 'paguwi'), [k, k0] = subAt(t, [kH - .15]); CAPY = 1760;
  const rx = lerp(140, 330, ss(clamp((t - .2) / 2.6))), arms = ofPose(t, [[0, 'hang'], [kP, 'reach'], [kH + .5, { a: 'reach', b: 'hang', t: .35 }]], .7);
  if (!k) { shot(t, 0, 4, [560, 1080, .98], [520, 1060, 1.08], { hand: 2 }); ofAirport(t);
    ofA('liza', 790, FY, 1.05, t, { expr: 'lungkot', L: 'hang', R: 'hold', look: -1 }); ofA('bea', 930, FY, .98, t, { expr: 'nervous', L: 'hang', R: 'hang', look: -1.2 });
    ofA('ramO', rx, FY, 1.12, t, { expr: 'ngiti', L: arms, R: arms, walk: t < 2.8 ? (t * .9) % 1 : undefined, look: 1 }); ofTrolley(rx + 60, FY + 40, .85);
    lit('#6a7898'); ofTitle(t, .3, 'TWELVE YEARS', 330, 100); return; }
  shot(t, k0, 3, [790, 1150, 1.55], [760, 1130, 1.7], { hand: 2 }); ofAirport(t);
  const bx = lerp(930, 830, ss(clamp((t - k0) / .9)));
  ofA('bea', bx, FY, .98, t, { expr: 'lungkot', L: 'hang', R: { a: 'hang', b: 'hold', t: ss(clamp((t - k0) / .6)) }, look: -1.2, headTilt: -5 });
  ofA('liza', 760, FY, 1.05, t, { expr: 'lungkot', L: 'hang', R: 'hip', look: -1 });
  ofA('ramO', 300, FY, 1.12, t, { expr: t > kH + .6 ? 'lungkot' : 'ngiti', L: arms, R: arms, look: 1 }); lit('#5a6888'); soft(t, k0, .35);
  ofTitle(t, kH + .1, 'HINDI NA SIYA KILALA', 330, 86); };

// ---- h2: close on his face, arms lowering; then Bea's eyes peeking from behind her mother ----
S.hide = (t, u) => { const kL = wx('h2', 'likod'), [k, k0] = subAt(t, [kL - .1]); CAPY = 1780;
  if (!k) { shot(t, T('h2'), 3, [330, 980, 2.0], [330, 960, 2.25], { hand: 1.5 }); ofAirport(t, { rail: false }); dof(4);
    ofA('ramO', 330, FY, 1.12, t, { expr: t < T('h2') + .5 ? 'ngiti' : 'lungkot', L: { a: 'reach', b: 'hang', t: ss(clamp((t - T('h2')) / 1.4)) }, R: { a: 'reach', b: 'hang', t: ss(clamp((t - T('h2')) / 1.4)) }, look: 1, headTilt: 4 * ss(clamp((t - T('h2') - .6) / 1)) }, { slow: 2 }); lit('#58668a'); soft(t, T('h2'), .4); return; }
  shot(t, k0, 3, [800, 960, 2.2], [790, 950, 2.4], { hand: 1.2 }); ofAirport(t, { rail: false }); dof(4);
  ofA('bea', 840, FY, .98, t, { expr: 'lungkot', L: 'hang', R: 'hold', look: -1.4, headTilt: -8 }); ofA('liza', 760, FY, 1.05, t, { expr: 'lungkot', L: 'hang', R: 'hip', look: -1 }); lit('#58668a'); soft(t, k0, .35); };

// ---- b1: years ago, sepia. Young Ramon at the departure glass with his suitcase; Liza holding baby Bea, crying ----
S.left = (t, u) => { const kT = wx('b1', 'two'), [k, k0] = subAt(t, [kT - .1]); CAPY = 1780;
  if (!k) { shot(t, T('b1'), 3.5, [540, 1060, 1.0], [540, 1040, 1.1], { hand: 1.5 }); ofAirport(t, { rail: false });
    ofA('ramY', 300, FY, 1.1, t, { expr: 'lungkot', R: 'hold', propR: 'maleta', L: ofPose(t, [[0, 'hang'], [T('b1') + .6, 'wave']], .8), look: 1 });
    snR(520, 300, 24, 1400, 'rgba(200,220,255,.35)', 4, 0, '#8aa0c0');   // the glass between them
    ofA('lizaY', 800, FY, 1.05, t, { expr: 'lungkot', L: 'hold', R: 'hold', look: -1 }, { o: tearO('lizaY') }); ofBaby(800, FY - 470, 1.0, t);
    lit('#b09070'); ofSepia(.5); soft(t, T('b1'), .5); ofTitle(t, T('b1') + .3, 'TWELVE YEARS AGO', 300, 70, '#f8e8c8'); return; }
  shot(t, k0, 3, [760, 1130, 2.0], [760, 1120, 2.2], { hand: 1 }); ofAirport(t, { rail: false });
  ofA('lizaY', 800, FY, 1.05, t, { expr: 'lungkot', L: 'hold', R: 'hold', look: -1 }, { o: tearO('lizaY') }); ofBaby(800, FY - 470, 1.0, t);
  lit('#b09070'); ofSepia(.5); soft(t, k0, .35); ofTitle(t, kT + .1, 'TWO YEARS OLD', 300, 76, '#f8e8c8'); };

// ---- b2: the desert road and his truck; then the padala slip and the bills stacking up ----
S.driver = (t, u) => { const kL = wx('b2', 'lahat'), [k, k0] = subAt(t, [kL - .1]); CAPY = 1780;
  if (!k) { shot(t, T('b2'), 3, [600, 1100, 1.0], [480, 1100, 1.06], { hand: 2 }); ofDesert(t); lit('#e0b890'); soft(t, T('b2'), .4); ofTitle(t, T('b2') + .2, 'DRIVER SA SAUDI', 300, 80); return; }
  shot(t, k0, 3, [540, 980, 1.0], [540, 960, 1.1], { hand: 1.5 }); bgc('#2a2430'); g.fillStyle = lg(0, 0, 0, 1900, ['#3a3040', '#1a1620']); g.fillRect(-900, -900, 2900, 3000);
  g.save(); g.translate(540, 760); g.rotate(-.05); snR(-300, -260, 600, 520, '#fbfaf4', 6, 8); snT('REMITTANCE', 0, -190, 56, '#2a3a5a'); line([[-250, -140], [250, -140]], 3, '#ccc');
  [['TO:', 'LIZA SANTOS'], ['FROM:', 'RAMON SANTOS'], ['AMOUNT:', '₱25,000.00']].forEach(([a, b], i) => { snT(a, -250, -70 + i * 80, 38, '#777', 'Anton', 'left'); snT(b, 250, -70 + i * 80, 40, '#1c1f2c', 'Anton', 'right'); });
  snT('BUWAN-BUWAN', 0, 200, 46, '#c9302c', 'Anton'); g.restore();
  const n = Math.min(14, Math.floor((t - k0) * 7)); for (let i = 0; i < n; i++) pesoBill(540 + (ofH(i) - .5) * 60, 1500 - i * 16, 1.3, 0, { rot: (ofH(i + 4) - .5) * .2 });
  lit('#a89098'); soft(t, k0, .35); };

// ---- b3: the house going up; Bea in her uniform; the new phone; then all of it together ----
S.built = (t, u) => { const kT = wx('b3', 'tuition'), kC = wx('b3', 'cellphone'), kL = wx('b3', 'lahat'), [k, k0] = subAt(t, [kT - .1, kC - .1, kL - .1]); CAPY = 1780;
  if (!k) { shot(t, T('b3'), 3, [540, 1000, .95], [540, 980, 1.02], { hand: 1.5 }); ofHouse(t, (t - T('b3')) / 1.3); lit('#d8d0c0'); soft(t, T('b3'), .4); return; }
  if (k === 1) { shot(t, k0, 2.5, [540, 1180, 1.25], [540, 1160, 1.35], { hand: 1.5 }); ofMoment(t, 1); ofA('bea', 540, FY, 1.15, t, { expr: 'smile', L: 'hang', R: 'hang' }, { o: { kid: true, outfit: 'school' } }); lit('#c8ccd8'); soft(t, k0, .3); return; }
  if (k === 2) { shot(t, k0, 2.5, [540, 900, 1.6], [540, 890, 1.75], { hand: 1.5 }); bgc('#e8dcc8'); snR(-200, -100, 1500, 2400, '#e8d8c0', 0);
    ofA('bea', 540, FY, 1.15, t, { expr: 'smile', R: 'holdUp', propR: 'phone', L: 'hang', look: .6 }); lit('#d8ccc0'); soft(t, k0, .3); return; }
  shot(t, k0, 3, [540, 1050, 1.08], [540, 1030, 1.0], { hand: 1.5 }); ofHouse(t, 1);
  ofA('liza', 380, FY + 40, .9, t, { expr: 'smile', L: 'hang', R: 'hip' }); ofA('bea', 640, FY + 40, .86, t, { expr: 'smile', L: 'wave', R: 'hang' }); lit('#d8d0c0'); soft(t, k0, .3);
  ofTitle(t, kL + .1, 'LAHAT GALING SA KANYA', 240, 72); };

// ---- x1: the bunk room in Saudi; he sits on the lower bunk with the family photo; then close on the pancit and his face ----
S.bunk = (t, u) => { const kP = wx('x1', 'pancit'), [k, k0] = subAt(t, [kP - .1]); CAPY = 1780;
  if (!k) { shot(t, T('x1'), 3.5, [540, 1000, 1.15], [540, 1010, 1.25], { hand: 1.5 }); ofBunk(t); ofCrate(540, 1300, 300, 260); ofA('ramS', 540, 1300, 1.2, t, { pose: 'sit', expr: 'pagod', R: 'holdUp', propR: 'photo', L: 'lap', look: .4 }, { slow: 2 });
    lit('#6a5a62'); soft(t, T('x1'), .4); ofTitle(t, T('x1') + .3, '1 KWARTO, 6 LALAKI', 300, 76); return; }
  shot(t, k0, 4, [600, 900, 1.8], [600, 890, 2.0], { hand: 1 }); ofBunk(t); dof(3); ofCrate(540, 1300, 300, 260);
  ofA('ramS', 540, 1300, 1.2, t, { pose: 'sit', expr: 'lungkot', R: 'holdUp', propR: 'photo', L: 'lap', look: .6, headTilt: 5 }, { slow: 2 }); ofNoodles(800, 1300, 1.2, t);
  lit('#6a5a62'); soft(t, k0, .35); };

// ---- c1: the video call, all smiles; then the screen goes dark and the smile drops ----
S.call = (t, u) => { const kA = wx('c1', 'anak'), [k, k0] = subAt(t, [kA + .35]); CAPY = 1780;
  if (!k) { shot(t, T('c1'), 3, [540, 960, 1.0], [540, 950, 1.06], { hand: 1.5 }); bgc('#1a1620'); g.fillStyle = lg(0, 0, 0, 1900, ['#2a2234', '#0e0c14']); g.fillRect(-900, -900, 2900, 3000);
    ofPhoneCall(t, T('c1'), () => { g.fillStyle = '#6a5a48'; g.fillRect(-300, -600, 600, 1200); ofA('ramS', 0, 760, 1.25, t, { expr: 'ngiti', L: 'wave', R: 'hang', talk: ofTalk(t, [[wx('c1', 'okay') - .05, E('c1')]]), look: 0 });
      const blk = Math.sin(t * 3) > .6; if (blk) { g.fillStyle = 'rgba(80,70,60,.85)'; for (let i = 0; i < 6; i++) g.fillRect(-200 + ofH(i + Math.floor(t * 4)) * 380, -300 + ofH(i * 2) * 500, 70, 70); }
      snR(-250, 380, 500, 110, 'rgba(0,0,0,.4)', 0, 30); circ(0, 435, 42, '#e8404a'); snT('TATAY', 0, -480, 46, '#fff'); });
    lit('#9a90a0'); soft(t, T('c1'), .4); return; }
  shot(t, k0, 3, [540, 900, 1.9], [540, 890, 2.1], { hand: 1 }); ofBunk(t); ofCrate(540, 1300, 300, 260); ofA('ramS', 540, 1300, 1.2, t, { pose: 'sit', expr: ofPick(t, [[k0, 'ngiti'], [k0 + .5, 'lungkot']]), R: 'holdUp', propR: 'phone', L: 'lap', look: .3, headTilt: 3 + 4 * ss(clamp((t - k0 - .5) / 1)) }, { slow: 2 });
  lit('#2a2436'); reset(); L(600, 820, 380, '150,180,255', .9); soft(t, k0, .25); };

// ---- r1: the three moments he missed, each with an empty chair in the light ----
S.missed = (t, u) => { const kA = wx('r1', 'araw'), kG = wx('r1', 'graduation'), [k, k0] = subAt(t, [kA - .1, kG - .1]); CAPY = 1780; const t0 = k ? k0 : T('r1');
  shot(t, t0, 3, [540, 1080, 1.0], [540, 1060, 1.08], { hand: 1.2 }); ofMoment(t, k);
  if (k === 0) { ofA('liza', 760, FY, 1.0, t, { expr: 'smile', L: 'reach', R: 'reach', look: -1 }); const q = (t - t0) * 1.3; ofA('beaK', 420 + q * 40, FY, .62, t, { expr: 'smile', L: 'up', R: 'up', walk: q % 1 }); }
  if (k === 1) { ofA('liza', 380, FY, 1.0, t, { expr: 'smile', L: 'hang', R: 'hip' }); ofA('beaK', 560, FY, .7, t, { expr: 'smile', L: 'wave', R: 'hang' }, { o: { outfit: 'school' } }); }
  if (k === 2) { ofA('bea', 540, 1110, .9, t, { expr: 'smile', R: 'holdUp', propR: 'scroll', L: 'hang', look: .5 }, { o: { outfit: 'sundress', top: '#f4f1ea', skirtCol: '#f4f1ea' } }); }
  const cx = k === 2 ? 860 : 900, cy = k === 2 ? 1640 : FY; ofChair(cx, cy, 1.1); lit(k === 2 ? '#3a3050' : '#c8c0b0'); reset(); const m = keep(); L(cx, cy - 300, 260, '255,240,210', .8);
  soft(t, t0, .3); ofTitle(t, t0 + .3, ['UNANG HAKBANG', 'UNANG ARAW SA SCHOOL', 'GRADUATION'][k], 300, 78); };

// ---- r2: night, the sala of the house he built; he lies on the sofa, too short for him, the box unopened ----
S.night = (t, u) => { const kN = wx('r2', 'nagpatayo'), [k, k0] = subAt(t, [kN - .1]); CAPY = 1780;
  if (!k) { shot(t, T('r2'), 4, [540, 1080, 1.0], [540, 1100, 1.1], { hand: 1 }); ofSala(t, { hour: 2 }); ofSofa(1500); ofLie('ramO', 20, 1300, .92, t, { expr: 'lungkot', L: 'hang', R: 'hang' }, { slow: 2.5 }); ofBox(980, 1560, 240, 190);
    lit('#3a4670'); soft(t, T('r2'), .5); return; }
  shot(t, k0, 4, [640, 1240, 2.3], [640, 1230, 2.55], { hand: .8 }); ofSala(t, { hour: 2 }); ofSofa(1500); ofLie('ramO', 20, 1300, .92, t, { expr: 'lungkot', L: 'hang', R: 'hang' }, { slow: 2.5, o: tearO('ramO') });
  lit('#3a4670'); soft(t, k0, .4); };

// ---- r3: morning. Bea at his open suitcase; the drawings; the rubber band; her face ----
S.found = (t, u) => { const kD = wx('r3', 'drawing'), kN = wx('r3', 'nakatupi'), kT = wx('r3', 'twelve'), [k, k0] = subAt(t, [kD - .1, kN - .1, kT - .1]); CAPY = 1780;
  if (!k) { shot(t, T('r3'), 3, [540, 1100, 1.0], [540, 1080, 1.08], { hand: 1.2 }); ofMaleta(t, 0); ofCrate(830, 1380, 200, 180); ofA('bea', 830, 1380, 1.0, t, { pose: 'sit', expr: 'nervous', L: ofPose(t, [[0, 'lap'], [T('r3') + 1.2, 'reach']], .8), R: 'lap', look: -.8 }); lit('#a89880'); soft(t, T('r3'), .5); return; }
  if (k === 1) { shot(t, k0, 3, [540, 960, 1.0], [540, 950, 1.06], { hand: 1 }); bgc('#6a4a32'); snR(-200, -100, 1500, 2400, '#7a5a3e', 0); for (let i = 0; i < 12; i++) line([[-200, i * 180], [1300, i * 180]], 3, 'rgba(0,0,0,.15)');
    for (let i = 0; i < 3; i++) { const a = ss(clamp((t - k0 + .3 - i * .3) / .4)); ofDrawing(540 + (i - 1) * 140, 620 + i * 360, .55 + .4 * a, (i - 1) * .12 + (1 - a) * .3, i, a); } lit('#c0a890'); soft(t, k0, .3); return; }
  if (k === 2) { shot(t, k0, 3, [540, 960, 1.15], [540, 950, 1.3], { hand: .8 }); bgc('#6a4a32'); snR(-200, -100, 1500, 2400, '#7a5a3e', 0);
    for (let i = 3; i >= 0; i--) ofDrawing(540 + i * 6, 940 - i * 10, 1.4, -.04 + i * .02, i % 3); g.save(); line([[200, 760], [880, 760]], 14, '#c9a45a'); line([[540, 560], [540, 1320]], 14, '#c9a45a'); g.restore();
    lit('#c0a890'); soft(t, k0, .3); return; }
  shot(t, k0, 3, [820, 1060, 2.4], [820, 1050, 2.6], { hand: .8 }); ofMaleta(t, 1); ofCrate(830, 1380, 200, 180); ofA('bea', 830, 1380, 1.0, t, { pose: 'sit', expr: 'lungkot', L: 'lap', R: 'holdUp', propR: 'drawings', look: .2, headTilt: 6 }, { o: tearO('bea') });
  lit('#a89880'); soft(t, k0, .3); ofTitle(t, kT + .1, 'TWELVE YEARS', 300, 92); };

// ---- r4: she looks around the house: each thing his work paid for lights up, one by one ----
S.understand = (t, u) => { const kW = wx('r4', 'nawala'), kL = wx('r4', 'lahat'), [k, k0] = subAt(t, [kW - .1]); CAPY = 1780;
  shot(t, k ? k0 : T('r4'), 4, k ? [540, 1060, 1.0] : [540, 900, 1.5], k ? [540, 1040, 1.08] : [540, 900, 1.62], { hand: 1 }); ofSala(t, { morning: 1, hour: 7 }); ofSofa(1500, 0); ofBox(980, 1560, 240, 190, false);
  ofA('bea', 540, FY + 60, 1.05, t, { expr: k ? 'luha' : 'lungkot', L: 'hang', R: 'hang', look: Math.sin((t - T('r4')) * 1.2) * 1.2 }, { o: k ? tearO('bea') : {} });
  lit('#c8b898'); reset(); if (k) { const m = keep(); [[810, 390], [280, 760], [980, 1460]].forEach(([x, y], i) => { const a = ss(clamp((t - kL + .3 - i * .35) / .4)); if (a > 0) { g.save(); g.globalAlpha = a * .7; g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgba(255,220,150,.45)'; g.beginPath(); g.arc(x, y, 200, 0, TAU); g.fill(); g.restore(); } }); }
  soft(t, k ? k0 : T('r4'), .35); };

// ---- c2: morning. He sits on the sofa; she comes up behind him and holds him; "Tay... salamat po." ----
S.hug = (t, u) => { const kT = wx('c2', 'tay'), [k, k0] = subAt(t, [kT - .15]); CAPY = 1800;
  const bx = lerp(1000, 640, ss(clamp((t - T('c2')) / 1.6)));
  if (!k) { shot(t, T('c2'), 3, [540, 1100, 1.05], [560, 1080, 1.15], { hand: 1 }); ofSala(t, { morning: 1, hour: 7 }); ofA('bea', bx, 1500, 1.0, t, { expr: 'lungkot', L: 'hang', R: 'hang', look: -1, walk: t < T('c2') + 1.6 ? (t * .9) % 1 : undefined });
    ofSofa(1500, 0); ofA('ramO', 420, 1385, 1.0, t, { pose: 'sit', expr: 'lungkot', L: 'lap', R: 'lap', look: .2 }, { slow: 2 }); lit('#c8b898'); soft(t, T('c2'), .4); return; }
  shot(t, k0, 3.5, [520, 1080, 1.75], [520, 1070, 1.9], { hand: .7 }); ofSala(t, { morning: 1, hour: 7 }); ofA('bea', 600, 1500, 1.0, t, { expr: 'luha', L: 'hold', R: 'hold', look: -.6, headTilt: -12, talk: ofTalk(t, [[kT, kT + .3], [wx('c2', 'salamat'), E('c2')]]) }, { o: tearO('bea') });
  ofSofa(1500, 0); ofA('ramO', 420, 1385, 1.0, t, { pose: 'sit', expr: ofPick(t, [[k0, 'lungkot'], [wx('c2', 'salamat') + .2, 'luha']]), L: 'lap', R: ofPose(t, [[k0, 'lap'], [wx('c2', 'salamat') + .3, 'chin']], .9), look: .5, headTilt: 6 + ofNod(t, E('c2') - .2, 3, 1.2) }, { slow: 2, o: t > wx('c2', 'salamat') + .2 ? tearO('ramO') : {} });
  lit('#d0bc98'); soft(t, k0, .35); ofTitle(t, wx('c2', 'salamat') + .1, 'SALAMAT PO, TAY', 240, 90, '#fff0d0'); };

// ---- z1: the family together at the table with the drawings; the share; then the narrator ----
S.cta = (t, u) => { const sn = wx('z1', 'isend'), dk = wx('z1', 'dark'), [k, k0] = subAt(t, [dk - .1]);
  if (!k) { CAPY = 1780; shot(t, T('z1'), 4, [540, 1080, 1.1], [540, 1060, 1.2], { hand: 1 }); ofSala(t, { morning: 1, hour: 8 }); ofSofa(1500, 0);
    ofA('liza', 230, 1385, .95, t, { pose: 'sit', expr: 'ngiti', L: 'lap', R: 'lap', look: 1 }); ofA('ramO', 450, 1385, 1.0, t, { pose: 'sit', expr: 'ngiti', L: 'lap', R: 'holdUp', propR: 'drawings', look: .6 }); ofA('bea', 670, 1385, .95, t, { pose: 'sit', expr: 'ngiti', L: 'lap', R: 'lap', look: -1, headTilt: -10 });
    snR(-100, 1500, 1280, 60, '#8a6a4a', 6, 6); snR(-100, 1560, 1280, 600, '#6a4a32', 6); for (let i = 0; i < 3; i++) ofDrawing(260 + i * 280, 1660, .45, (i - 1) * .15, i);
    lit('#d0bc98'); soft(t, T('z1'), .4); railIcon('share', t, sn - .1, 1430); ofTitle(t, T('z1') + .1, 'TAWAGAN MO SI TATAY', 300, 84, '#fff0d0', sn - .2); return; }
  CAPY = 1500; cam(540, 960, lerp(1.0, 1.06, eio(clamp((t - k0) / 3))), 0, 0, t); ofSala(t, { hour: 11 }); ofSofa(1500); dof(7); cam(540, 960, 1, 0, 0, t); lit('#3a4060');
  amHost(t, 540, 3900, 1.5, { enter: k0, lean: k0 + 1.4 }); soft(t, k0, .4); bigCard(t, k0, 'DARK PSYCHE', 'NANDITO AKO PARA SABIHIN', '#f4e0b0'); };
function coverText(s, y, size, col, o = {}) { reset(); g.save(); g.font = `${size}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineJoin = 'round'; g.lineWidth = size * .16; g.strokeStyle = '#050405'; g.shadowColor = 'rgba(0,0,0,.9)'; g.shadowBlur = 30; g.strokeText(s, CX, y); g.shadowBlur = 0;
  if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = 40; } g.fillStyle = col; g.fillText(s, CX, y); g.restore(); }
window.thumbDraw = () => { const t = 3.0; reset(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); LIGHTS = []; ZK = 1;
  cam(560, 1180, 1.3, 0, 0, 0); ofAirport(t); ofA('bea', 850, FY, .98, t, { expr: 'lungkot', L: 'hang', R: 'hold', look: -1.4, headTilt: -8 }); ofA('liza', 760, FY, 1.05, t, { expr: 'lungkot', L: 'hang', R: 'hip', look: -1 });
  ofA('ramO', 330, FY, 1.12, t, { expr: 'lungkot', L: 'reach', R: 'reach', look: 1 }, { o: { hairStyle: 'shorttear' } }); ofTrolley(390, FY + 40, .85); lit('#7888b0');
  bloom(); vignette(.6); reset(); g.globalAlpha = .15; g.drawImage(HATCHTEX, 0, 0); reset();
  reset(); const gr = g.createLinearGradient(0, 1150, 0, 1920); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(.35, 'rgba(6,6,12,.82)'); gr.addColorStop(1, 'rgba(6,6,12,.96)'); g.fillStyle = gr; g.fillRect(0, 1150, W, 770);
  coverText('12 YEARS SA ABROAD', 1330, 118, '#f4ecdc'); coverText('HINDI NA SIYA KILALA', 1480, 124, '#ffd8a0', { glow: 'rgba(255,200,140,.5)' });
  coverText('NG SARILI NIYANG ANAK', 1620, 84, '#f4ecdc');
  watermark(0); };

// ---------- overlays ----------
function bigCard(t, t0, top, bottom, col = YEL, glowc = 'rgba(255,170,80,1)') {
  const k = back(seg(t, t0, t0 + .3), 1.7); if (k <= 0) return; reset(); g.save(); g.translate(CX, 380); g.scale(k, k);
  glass(-470, -150, 940, 300, 44, 'rgba(255,255,255,.65)', 4, 'rgba(255,255,255,.45)');
  g.font = '86px Anton'; const s1 = Math.min(1, 840 / g.measureText(top).width); g.save(); g.translate(0, -44); g.scale(s1, s1); g.shadowColor = glowc; g.shadowBlur = 24; text(top, 0, 0, 86, col, 'Anton', 'center', 10); g.restore();
  g.font = '64px Anton'; const s2 = Math.min(1, 820 / g.measureText(bottom).width); g.save(); g.translate(0, 66); g.scale(s2, s2); text(bottom, 0, 0, 64, '#fff', 'Anton', 'center', 8); g.restore(); g.restore();
}
function bloom() { reset(); g.globalCompositeOperation = 'screen'; g.globalAlpha = .22; g.filter = 'blur(16px)'; g.drawImage(cv, 0, 0); reset(); }
function vignette(a = .55) { reset(); g.fillStyle = rg(CX, H * .45, H * .22, H * .78, ['rgba(0,0,0,0)', `rgba(4,2,2,${a})`]); g.fillRect(0, 0, W, H); }
// engraver's cross-hatching that only bites in the corners, where the plate is darkest
const HATCHTEX = paint(mk(W, H), (w, h) => { g.strokeStyle = 'rgba(8,5,4,.5)'; g.lineWidth = 1.6; for (const a of [.7, -.7]) { g.save(); g.translate(w / 2, h / 2); g.rotate(a); g.beginPath(); for (let y = -1400; y < 1400; y += 9) { g.moveTo(-1400, y); g.lineTo(1400, y); } g.stroke(); g.restore(); }
  g.globalCompositeOperation = 'destination-out'; g.fillStyle = rg(w / 2, h * .46, h * .2, h * .62, ['rgba(0,0,0,1)', 'rgba(0,0,0,0)']); g.fillRect(0, 0, w, h); });
const SHOTS = []; { const ls = TL.lines; for (let i = 0; i < ls.length; i++) {
  const end = i < ls.length - 1 ? ls[i + 1].t0 : TL.dur;
  const sc = SCN[ls[i].shot] || ls[i].shot; if (i && sc === (SCN[ls[i - 1].shot] || ls[i - 1].shot)) { SHOTS[SHOTS.length - 1][1] = end; continue; }
  SHOTS.push([i ? SHOTS[SHOTS.length - 1][1] : 0, end, sc]); } }
window.renderAt = (t) => {
  reset(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); LIGHTS = [];
  const sh = SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1], u = t - sh[0];
  ZK = 1; (S[sh[2]] || S.hook)(t, u);
  bloom(); vignette(.42); reset(); g.globalAlpha = .1; g.drawImage(HATCHTEX, 0, 0); reset();
  g.globalCompositeOperation = 'overlay'; g.globalAlpha = .1; g.drawImage(TEX.paper, 0, 0, W, H); reset();
  const dip = Math.max(0, 1 - u / .22); if (sh[0] > 0 && dip > 0) { reset(); g.fillStyle = `rgba(0,0,0,${.6 * dip})`; g.fillRect(0, 0, W, H); }
  if (sh[2] !== 'cta') captions(t);
  watermark(t);
};
window.fontsReady = Promise.all([document.fonts.load('80px Anton'), document.fonts.load('600 40px Caveat')]).then(() => true);

// the channel mark: small, steady, top centre, above the title card
function watermark(t) { reset(); g.save(); g.globalAlpha = .62; g.font = '34px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; const s = 'D A R K   P S Y C H E', w = g.measureText(s).width;
  g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 10; g.fillStyle = '#f4f1ea'; g.fillText(s, CX + 22, 52);
  const ex = CX - w / 2 - 12, ey = 52; g.beginPath(); g.moveTo(ex - 22, ey); g.quadraticCurveTo(ex, ey - 16, ex + 22, ey); g.quadraticCurveTo(ex, ey + 16, ex - 22, ey); g.closePath(); g.lineWidth = 3; g.strokeStyle = '#f4f1ea'; g.stroke(); circ(ex, ey, 7, '#ff3a4a'); g.restore(); }
