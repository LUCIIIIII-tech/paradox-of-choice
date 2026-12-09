
// ==================== Huminto ang Oras: the shots ====================
// The world has its own clock (tw): it runs until "huminto", stands still, and starts again on "bumalik". You move on the real clock (t).
// So the rain, the horn, the coins, the crowd all freeze mid-motion, while you, the old man and the camera keep moving.
function T(id) { return LN[id] ? LN[id].t0 : 0; } function E(id) { return LN[id] ? LN[id].t1 : 0; }
const mixHex = (a, b, u) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); u = clamp(u); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * u)).join(',')})`; };
const FREEZE = wordT('h1', 'huminto'), RESUME = wordT('s8', 'bumalik');
const tw = t => t < FREEZE ? t : t < RESUME ? FREEZE : FREEZE + (t - RESUME);
const frozenK = t => ss(seg(t, FREEZE - .05, FREEZE + .4)) * (1 - ss(seg(t, RESUME, RESUME + .5)));
const S = {};
const ME = { skin: 'morena', hc: HAIRT.black, seed: 3, wetHair: .25, stubble: .2, iris: '#3a2210' };
const OLDMAN = { skin: 'old', hc: HAIRT.white, seed: 21, age: 1, stubble: .9, hood: 1, iris: '#5a5048', browHair: HAIRT.white, browThick: 1.3, beard: .2 };
const LOLA = { skin: 'old', hc: HAIRT.salt, female: 1, age: .9, seed: 13, hair: 'short', iris: '#3a2416' };
const THIEF = { skin: 'kayumanggi', hc: HAIRT.black, seed: 17, stubble: .3, hood: 1, coat: ['#3a3a3e', '#202024', '#0a0a0c'], iris: '#2a1810' };
const blurPx = px => (px * SC).toFixed(1);

// ---------- the street at night in the rain ----------
function skyCity(t, o = {}) {
  grad('#05070e', '#1a1424', -700, 1600); towers(t, 1250, 9, 7, { lit: .5 });
  for (let i = 0; i < 9; i++) { const x = 80 + i * 120 + 30 * hash(i), y = 860 + 60 * hash(i * 3), c = [C.mag, C.cyan, C.amb, C.red][i % 4]; rr(x - 50, y - 18, 100, 36, 8); g.fillStyle = `rgba(${c},.85)`; g.fill(); L(x, y, 220, c, .7, .25); }
}
function road(y0, o = {}) {        // wet asphalt to the bottom of the frame: lane lines, puddles that mirror every light
  g.fillStyle = lg(0, y0, 0, H + 400, ['#1a1c24', '#0c0d12']); g.fillRect(-900, y0, W + 1800, H + 1000);
  for (let k = 0; k < 7; k++) { const yy = y0 + 40 + k * k * 30; rr(CX - 6 - k * 2, yy, 12 + k * 4, 40 + k * 18, 4); g.fillStyle = 'rgba(230,220,180,.45)'; g.fill(); }
  for (let i = 0; i < 14; i++) { const px = hash(i * 3.1) * W, py = y0 + 60 + hash(i * 7.3) * (H - y0); ell(px, py, 60 + 120 * hash(i), 12 + 20 * hash(i * 2), 0); g.fillStyle = 'rgba(120,140,190,.12)'; g.fill(); }
}
// rain: streaks while time runs; when it stops, every drop hangs where it was, a bead of light with a tiny highlight
function rainAt(t, o = {}) {
  const k = frozenK(t), T_ = tw(t), n = o.n || 260;
  if (k < 1) rainFx(T_, { n, a: .35 * (1 - k), ang: .12, sp: 1, big: 1.2 });
  if (k > 0) { reset(); g.save(); g.globalAlpha = k;
    for (let i = 0; i < n; i++) { const z = hash(i * 1.37), hh = H + 400, v = 1300 + 1900 * z, y = -200 + ((hash(i * 7.7) * hh + T_ * v) % hh), x = -200 + hash(i * 3.11) * (W + 400) + (y) * .12;
      const len = 6 + 26 * z * z, r = .8 + 3.2 * z * z; g.strokeStyle = `rgba(205,220,255,${.25 + .5 * z})`; g.lineWidth = r; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x - len * .12, y - len); g.stroke();
      if (z > .7) { circ(x, y, r * 1.6, `rgba(220,235,255,${.25 * z})`); circ(x - r * .4, y - r * .4, r * .5, 'rgba(255,255,255,.9)'); } }
    g.restore(); }
}
// big drops hanging right in front of the lens (time stopped): each a little lens with the world upside down in it
function lensDrops(t, n = 14, seed = 1) { const k = frozenK(t); if (k <= 0) return; reset();
  for (let i = 0; i < n; i++) { const x = hash(i * 3.3 + seed) * W, y = hash(i * 5.1 + seed) * H, r = 10 + 34 * hash(i * 7.9 + seed), dy = Math.sin(t * .4 + i) * 2;
    g.save(); g.globalAlpha = k; g.filter = `blur(${blurPx(r > 30 ? 3 : 0)}px)`;
    g.beginPath(); g.ellipse(x, y + dy, r, r * 1.15, 0, 0, TAU); g.fillStyle = rg(x - r * .3, y - r * .3 + dy, r * .1, r * 1.2, ['rgba(255,255,255,.35)', 'rgba(160,190,240,.15)', 'rgba(40,60,90,.4)']); g.fill();
    g.strokeStyle = 'rgba(230,240,255,.5)'; g.lineWidth = r * .08; g.stroke(); circ(x - r * .35, y - r * .4 + dy, r * .2, 'rgba(255,255,255,.95)'); g.restore(); } }
function grade(t, extra = 0) {     // stopped time: the world cools and loses a little colour
  const k = frozenK(t) * .55 + extra; if (k <= 0) return; reset(); g.globalCompositeOperation = 'saturation'; g.fillStyle = `rgba(128,128,128,${.45 * k})`; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = 'soft-light'; g.fillStyle = `rgba(80,120,200,${.35 * k})`; g.fillRect(0, 0, W, H); reset(); }
function coin(x, y, r, a) { g.save(); g.translate(x, y); g.scale(Math.cos(a), 1); circ(0, 0, r, lg(-r, -r, r, r, ['#fff2b0', '#c8a040', '#7a5a1a'])); circ(0, 0, r * .78, 'rgba(120,90,30,.5)', r * .08); g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.ellipse(-r * .3, -r * .35, r * .3, r * .12, -.5, 0, TAU); g.fill(); g.restore(); }
function wristWatch(x, y, s, o = {}) {    // a steel watch: case, bezel, crown, dial, hands at 11:59, drops on the crystal
  const { sec = 0, back = 0, name = '' } = o; g.save(); g.translate(x, y);
  rr(-s * .5, -s * 1.9, s, s * 1.2, s * .2); g.fillStyle = lg(-s * .5, 0, s * .5, 0, ['#1a1a1c', '#38383c', '#141416']); g.fill(); rr(-s * .5, s * .7, s, s * 1.2, s * .2); g.fill();
  for (let k = 0; k < 8; k++) { g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(-s * .5, -s * 1.85 + k * s * .14, s, s * .03); g.fillRect(-s * .5, s * .75 + k * s * .14, s, s * .03); }
  circ(0, 0, s * .82, lg(-s, -s, s, s, ['#f4f6f8', '#9aa2a8', '#3a4044'])); circ(0, 0, s * .82, 'rgba(0,0,0,.5)', s * .03);
  rr(s * .78, -s * .12, s * .14, s * .24, s * .04); g.fillStyle = '#b8bec4'; g.fill();
  if (back) { circ(0, 0, s * .7, rg(-s * .2, -s * .2, s * .1, s * .8, ['#e8ecee', '#a8b0b6', '#6a7278']));
    for (let k = 0; k < 60; k++) { const a = k / 60 * TAU; line([[Math.cos(a) * s * .55, Math.sin(a) * s * .55], [Math.cos(a) * s * .68, Math.sin(a) * s * .68]], s * .008, 'rgba(60,66,70,.35)'); }
    g.save(); g.font = `${s * .16}px Caveat`; g.textAlign = 'center'; g.fillStyle = 'rgba(40,44,48,.85)'; g.fillText(name, 0, -s * .05); g.font = `${s * .12}px Caveat`; g.fillText('11:59', 0, s * .2); g.restore();
  } else { circ(0, 0, s * .7, rg(0, -s * .2, s * .1, s * .75, ['#1c2a3a', '#0c141e']));
    for (let k = 0; k < 60; k++) { const a = k / 60 * TAU - Math.PI / 2, l = k % 5 ? .06 : .14; line([[Math.cos(a) * s * (.64 - l), Math.sin(a) * s * (.64 - l)], [Math.cos(a) * s * .64, Math.sin(a) * s * .64]], s * (k % 5 ? .01 : .025), '#e8eef4'); }
    const hand = (a, len, w, c) => { line([[0, 0], [Math.cos(a - Math.PI / 2) * s * len, Math.sin(a - Math.PI / 2) * s * len]], s * w, c); };
    hand((11 + 59 / 60) / 12 * TAU, .38, .05, '#f4f8fc'); hand(59 / 60 * TAU, .56, .035, '#f4f8fc'); hand(sec / 60 * TAU, .6, .012, '#ff5040'); circ(0, 0, s * .05, '#ff5040'); }
  g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.ellipse(-s * .2, -s * .3, s * .45, s * .2, -.6, 0, TAU); g.fill();
  for (let i = 0; i < 9; i++) { const dx = (hash(i * 3.3) - .5) * s * 1.2, dy = (hash(i * 5.7) - .5) * s * 1.2; if (Math.hypot(dx, dy) > s * .7) continue; const r = s * (.03 + .05 * hash(i)); circ(dx, dy, r, 'rgba(220,235,250,.3)'); circ(dx - r * .3, dy - r * .3, r * .3, 'rgba(255,255,255,.9)'); }
  g.restore();
}
function umbrella(x, y, s, col, ang = 0) { g.save(); g.translate(x, y); g.rotate(ang); g.beginPath(); g.moveTo(-s, 0); for (let k = 0; k <= 8; k++) { const a = Math.PI + k / 8 * Math.PI; g.quadraticCurveTo(Math.cos(a - Math.PI / 16) * s * 1.05, Math.sin(a - Math.PI / 16) * s * .62, Math.cos(a) * s, Math.sin(a) * s * .55 + (k % 2 ? 0 : s * .06)); }
  g.closePath(); g.fillStyle = lg(-s, -s * .5, s, 0, col); g.fill(); for (let k = 1; k < 8; k++) { const a = Math.PI + k / 8 * Math.PI; line([[0, -s * .55], [Math.cos(a) * s, Math.sin(a) * s * .55]], s * .012, 'rgba(0,0,0,.3)'); } line([[0, -s * .55], [0, s * .9]], s * .025, '#1a1a1a'); g.restore(); }
function jeep(x, y, s, t) {     // a jeepney side-on: chrome, the painted body, round headlights, passengers' silhouettes
  g.save(); g.translate(x, y);
  rr(-2.6 * s, -1.5 * s, 5.2 * s, 1.1 * s, .12 * s); g.fillStyle = lg(0, -1.5 * s, 0, -.4 * s, ['#e8eaee', '#9aa0a8']); g.fill();
  rr(-2.6 * s, -.9 * s, 5.2 * s, .55 * s, .06 * s); g.fillStyle = lg(-2.6 * s, 0, 2.6 * s, 0, ['#c42a2a', '#e8b030', '#2a6ac4', '#c42a2a']); g.fill();
  for (let k = 0; k < 6; k++) { rr(-2.3 * s + k * .78 * s, -1.4 * s, .62 * s, .45 * s, .05 * s); g.fillStyle = '#0c0e14'; g.fill(); circ(-2.0 * s + k * .78 * s, -1.08 * s, .1 * s, 'rgba(60,50,40,.9)'); }
  rr(-2.9 * s, -1.75 * s, 5.8 * s, .25 * s, .1 * s); g.fillStyle = '#b8bec6'; g.fill(); for (let k = 0; k < 9; k++) circ(-2.4 * s + k * .6 * s, -1.85 * s, .06 * s, '#e8ecf0');
  for (const sx of [-1.8, 1.8]) { circ(sx * s, -.3 * s, .42 * s, '#0a0a0c'); circ(sx * s, -.3 * s, .22 * s, '#a8aeb6'); }
  circ(2.55 * s, -.8 * s, .14 * s, '#fff6d8'); L(2.6 * s, -.8 * s, 1.6 * s, C.warm, .6, .3); g.restore();
}

// ---------- the shots ----------
// HOOK: your face, lit white by headlights that are almost on you, rain in streaks; on "huminto" everything stops dead
S.hook = (t, u) => {
  const k = frozenK(t), T_ = tw(t), near = ss(seg(T_, 0, FREEZE));
  setCam({ x: 540, y: 900, z: 1 + .06 * ss(seg(t, 0, 6)), focus: 1, dof: 18, shake: 1.6 * (1 - k), t });
  layer(4, () => { skyCity(t); road(1050); truckFront(CX + 40, 1220, lerp(180, 330, near), T_, { lights: 1 }); L(CX - 140, 1060, 600, C.warm, 1, .3); L(CX + 220, 1060, 600, C.warm, 1, .3); });
  layer(1, () => { bustReal(470, 1880, 900, { ...ME, wear: 'jacket', t, lx: .3, top: 0, rim: 'rgba(255,240,210,.28)', look: .25, lookY: -.2, open: lerp(1.0, 1.32, near), worry: .6, browUp: .6, mouth: .25, sweat: 1, flush: .2 }); L(470, 1000, 900, C.warm, 1, .2); });
  lightPass('#4a4c62'); rainAt(t); flares(); lensDrops(t, 10, 3); grade(t);
  if (u > T('h2') - .2) { reset(); const a = ss(seg(t, T('h2'), T('h2') + 1.2)); g.save(); g.globalAlpha = .55 * a; g.filter = `blur(${blurPx(2)}px)`; const mx = 840 + Math.sin(t * 2) * 3; manReal(mx, 1180, 230, { t, cloth: { skin: SKT.old, shirt: ['#3a4a3e', '#24302a', '#0e1410'], pants: ['#1a1a1c', '#101012', '#060608'] }, lx: -1, walk: t * 3 }); g.restore(); }
};
// FROZEN: the grille and the headlights fill the frame; a metre away, your face; the drops between you hang in the air
S.frozen = (t, u, s) => {
  const k = ss(seg(u, 0, s[1] - s[0]));
  setCam({ x: 540 + 60 * k, y: 900, z: 1.15 - .1 * k, focus: .6, dof: 22, t });
  layer(2.5, () => { skyCity(t); road(1000); truckFront(CX, 1500, 560, FREEZE, { lights: 1 }); L(CX - 560, 870, 900, C.warm, 1, .3); L(CX + 560, 870, 900, C.warm, 1, .3); });
  layer(.6, () => { bustReal(260, 2050, 760, { ...ME, wear: 'jacket', t, lx: .8, rim: 'rgba(255,240,210,.28)', look: .6, lookY: -.3, open: 1.3, worry: .7, browUp: .7, mouth: .3, sweat: 1, blink: 0 }); L(300, 1300, 700, C.warm, .9, .1); });
  lightPass('#4a4c62'); rainAt(t, { n: 320 }); flares(); lensDrops(t, 18, 7); grade(t);
};
// STEP: you step back out of the light; drops meet your shoulder and stop there, beading on the jacket
S.step = (t, u, s) => {
  const k = ss(seg(u, .2, 2.4));
  setCam({ x: 540 - 80 * k, y: 900, z: 1.05, focus: 1, dof: 14, t });
  layer(3, () => { skyCity(t); road(1080); truckFront(CX + 260, 1500, 420, FREEZE, { lights: 1 }); L(CX + 260 - 420, 960, 700, C.warm, 1, .4); });
  layer(1, () => { bustReal(lerp(560, 420, k), 1820 + 40 * Math.sin(k * Math.PI), 960, { ...ME, wear: 'jacket', t, lx: .6, rim: 'rgba(255,240,210,.28)', look: -.3, lookY: .2, open: 1.1, worry: .5, frown: .2, sweat: 1, turn: -.2 });
    for (let i = 0; i < 26; i++) { const dx = 180 + 380 * hash(i * 1.3), dy = 1350 + 120 * hash(i * 2.1); circ(lerp(560, 420, k) + dx - 280, dy, 4 + 6 * hash(i), 'rgba(220,235,250,.45)'); circ(lerp(560, 420, k) + dx - 282, dy - 2, 2, 'rgba(255,255,255,.95)'); }
    L(500, 1200, 800, C.warm, .8, .1); });
  lightPass('#4a4c62'); rainAt(t); flares(); grade(t);
};
// CROWD: the whole street stopped: people mid-stride under umbrellas, a jeepney, the vendor's coins hanging; the camera drifts through
S.crowd = (t, u, s) => {
  const k = ss(seg(u, 0, s[1] - s[0])), cy = wordT('s3', 'barya');
  setCam({ x: 400 + 260 * k, y: 900, z: 1.0, focus: 1.2, dof: 16, t });
  layer(5, () => { skyCity(t); road(1150); jeep(CX - 80, 1240, 70, FREEZE); });
  layer(2.2, () => { for (let i = 0; i < 7; i++) { const x = -120 + i * 230, h = 520 + 60 * hash(i), c = [['#5a3a4a', '#3a2430', '#1a0e14'], ['#3a4a5a', '#24303a', '#0e141a'], ['#6a5a3a', '#4a3e24', '#1e180e']][i % 3];
      manReal(x, 1480, h, { t: FREEZE, cloth: { skin: [SKT.morena, SKT.kayumanggi, SKT.pale][i % 3], shirt: c, pants: ['#2a2a30', '#1a1a20', '#0a0a10'] }, lx: -1, walk: 1.2 + i * 1.7, female: i % 2, rim: 'rgba(200,180,255,.28)' });
      umbrella(x + 10, 1480 - h * .98, 130, [['#c43a3a', '#8a2020'], ['#2a5a9a', '#1a3a6a'], ['#e8c040', '#a88020'], ['#2a2a2a', '#0a0a0a']][i % 4], (hash(i) - .5) * .4); L(x, 1480 - h * .6, 260, C.mag, .4, 0); } });
  layer(1, () => { // the vendor's hands and the coins hanging between them
    const vx = 760, vy = 1520; bustReal(vx, vy + 520, 820, { skin: 'kayumanggi', hc: HAIRT.salt, age: .5, seed: 31, wear: 'vest', t: FREEZE, lx: -.6, look: -.4, lookY: .4, open: .9, blink: 0, mustache: 1, stubble: .5 });
    for (let i = 0; i < 9; i++) { const cx = 520 + 220 * hash(i * 1.3), y = 1180 + 260 * hash(i * 2.7) - 120 * ss(seg(t, cy - 3, cy)) * hash(i), r = 18 + 6 * hash(i * 3.1); coin(cx, y, r, hash(i) * 3); L(cx, y, 80, C.amb, .7, .3); } });
  lightPass('#4a4c62'); rainAt(t, { n: 300 }); flares(); lensDrops(t, 8, 11); grade(t);
};
// WATCH: your wrist: 11:59, the second hand stuck on its tick; drops sitting on the crystal
S.watch = (t, u, s) => {
  setCam({ x: 540, y: 900, z: 1 + .08 * ss(seg(u, 0, 5)), focus: 1, dof: 10, t });
  layer(3, () => { skyCity(t); road(1000); });
  layer(1, () => { g.save(); g.translate(560, 980); g.rotate(-.35);
    g.fillStyle = lg(0, -200, 0, 200, ['#c48a62', '#9a6844', '#5e3e28']); rr(-700, -170, 1400, 340, 160); g.fill(); blob(0, -60, 600, 60, 0, '255,230,210', .25);
    g.fillStyle = lg(0, -230, 0, 230, ['#3c4250', '#232833', '#0c0e14']); rr(-900, -230, 380, 460, 80); g.fill(); for (let k = 0; k < 6; k++) line([[-560 - k * 40, -220], [-540 - k * 40, 220]], 6, 'rgba(255,255,255,.06)');
    wristWatch(40, 0, 230, { sec: 1 }); g.restore(); L(560, 980, 700, '220,230,255', 1, .15); });
  lightPass('#4a4c62'); rainAt(t, { n: 180 }); flares(); grade(t);
};
// THIEF: a pickpocket's hand inside an old woman's bag, both frozen; your hand takes the wallet and puts it back
S.thief = (t, u, s) => {
  const back = ss(seg(t, wordT('s5', 'Ibinalik') - .3, wordT('s5', 'Ibinalik') + 1.2)), k = ss(seg(u, 0, s[1] - s[0]));
  setCam({ x: 540, y: 900, z: 1.0 + .06 * k, focus: 1, dof: 14, t });
  layer(3, () => { skyCity(t); road(1150); });
  layer(1.6, () => { bustReal(330, 1500, 700, { ...LOLA, wear: 'blouse', t: FREEZE, lx: .5, look: .4, lookY: .1, open: .8, blink: 0, smile: .1 }); umbrella(330, 360, 330, ['#2a5a9a', '#1a3a6a']);
    bustReal(820, 1450, 720, { ...THIEF, wear: 'jacket', col: ['#3a3a3e', '#202024', '#0a0a0c'], t: FREEZE, lx: -.5, look: -.6, lookY: .5, open: .7, frown: .3, blink: 0 }); });
  layer(1, () => { // the bag, the thief's hand in it, the wallet, your hand
    g.save(); g.translate(440, 1500); rr(-200, -150, 400, 330, 50); g.fillStyle = lg(-200, 0, 200, 0, ['#7a3a2a', '#5a2a1e', '#2a120c']); g.fill(); g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 4; g.stroke();
    line([[-150, -150], [-120, -320], [120, -320], [150, -150]], 16, '#4a2418'); rr(-180, -150, 360, 40, 10); g.fillStyle = '#3a1a10'; g.fill(); g.restore();
    const wx = lerp(560, 450, back), wy = lerp(1380, 1430, back); rr(wx - 70, wy - 45, 140, 90, 12); g.fillStyle = lg(0, wy - 45, 0, wy + 45, ['#4a3020', '#2a180c']); g.fill(); line([[wx - 60, wy - 10], [wx + 60, wy - 10]], 3, 'rgba(255,220,180,.3)');
    handReal(700, 1360, 150, Math.PI + .3, { skin: SKT.kayumanggi.slice(1, 4).map(String), curl: .6 });
    handReal(lerp(900, 640, back), lerp(1700, 1460, back), 170, -2.4, { skin: ['#dcae8a', '#b78261', '#7c5039'], curl: .5 });
    L(520, 1400, 600, '220,230,255', .9, .1); });
  lightPass('#4a4c62'); rainAt(t); flares(); grade(t);
};
// PHONE: in a stopped man's hand, a message nobody has read yet
S.phone = (t, u, s) => {
  const k = ss(seg(u, 0, s[1] - s[0]));
  setCam({ x: 540, y: 900, z: 1.0 + .1 * k, focus: 1, dof: 12, t });
  layer(3, () => { skyCity(t); road(1050); });
  layer(1, () => { phone(560, 960, 560, 1100, -.08, (w, h) => {
      g.fillStyle = lg(0, 0, w, h, ['#2a3a5a', '#4a2a4a']); g.fillRect(0, 0, w, h); text('11:59', w / 2, 230, 170, '#f4f6fa', 'Anton'); text('Martes, Nobyembre 11', w / 2, 330, 36, 'rgba(240,244,250,.8)', 'Anton');
      rr(30, 430, w - 60, 200, 34); g.fillStyle = 'rgba(240,244,250,.88)'; g.fill(); text('NANAY', 90, 480, 32, '#2a2a3a', 'Anton', 'left'); text('Nasaan ka na, anak?', 90, 560, 44, '#1a1a24', 'Caveat', 'left');
      for (let i = 0; i < 16; i++) { const x = hash(i * 3.1) * w, y = hash(i * 5.3) * h, r = 6 + 16 * hash(i); circ(x, y, r, 'rgba(220,235,255,.25)'); circ(x - r * .3, y - r * .3, r * .3, 'rgba(255,255,255,.8)'); } });
    handReal(460, 1520, 300, -1.7, { skin: ['#c99570', '#a16c4c', '#68402b'], curl: .8 }); });
  lightPass('#4a4c62'); rainAt(t, { n: 160 }); flares(); grade(t);
};
// OLDMAN: through the stopped crowd, someone is walking: a hooded old man, coming toward you
S.oldman = (t, u, s) => {
  const k = ss(seg(u, 0, s[1] - s[0])), app = ss(seg(t, wordT('s7', 'matandang') - 1, s[1]));
  setCam({ x: 540, y: 900, z: 1.0 + .15 * k, focus: lerp(3, 1.6, app), dof: 18, t });
  layer(5, () => { skyCity(t); road(1150); });
  layer(3, () => { for (let i = 0; i < 6; i++) { const x = 60 + i * 200 + 40 * hash(i), h = 380; manReal(x, 1400, h, { t: FREEZE, cloth: { skin: [SKT.morena, SKT.pale][i % 2], shirt: [['#4a3a5a', '#2e2438', '#140e18'], ['#3a5a4a', '#24382e', '#0e1812']][i % 2], pants: ['#2a2a30', '#1a1a20', '#0a0a10'] }, walk: i * 1.9, female: i % 2, rim: 'rgba(200,180,255,.28)' }); umbrella(x, 1400 - h * .98, 100, [['#c43a3a', '#8a2020'], ['#2a2a2a', '#0a0a0a']][i % 2]); } });
  layer(lerp(3, 1.6, app), () => { const w = t * 2.6; manReal(CX + 20 * Math.sin(t * .5), 1500, 420, { t, cloth: { skin: SKT.old, shirt: ['#4a5a4c', '#2c3a30', '#101812'], pants: ['#1a1a1c', '#101012', '#060608'] }, walk: w, lx: -1, rim: 'rgba(255,220,180,.28)' });
    L(CX, 1250, 400, C.amb, .7, .1); });
  layer(1, () => { manReal(-60, 2300, 1100, { t: FREEZE, cloth: { skin: SKT.kayumanggi, shirt: ['#3c4250', '#232833', '#0c0e14'], pants: ['#1a1a20', '#101014', '#060608'] }, walk: 2, rim: null }); });
  lightPass('#4a4c62'); rainAt(t, { n: 300 }); flares(); lensDrops(t, 6, 19); grade(t);
};
// OLDMAN2: his face under the hood, close: white stubble, the eyes of someone who has waited thirty years
S.oldman2 = (t, u, s) => {
  const k = ss(seg(u, 0, s[1] - s[0])), talk = id => { const l = LN[id]; return l && t > l.t0 && t < l.t1 ? .22 + .2 * Math.abs(Math.sin(t * 9)) : 0; };
  setCam({ x: 540, y: 900, z: 1.0 + .12 * k, focus: 1, dof: 16, t });
  layer(3, () => { skyCity(t); road(1150); });
  layer(1, () => { bustReal(560, 1880, 1000, { ...OLDMAN, wear: 'raincoat', t, lx: -.6, top: .2, rim: 'rgba(255,220,180,.28)', look: -.15, lookY: .1, open: .75, worry: .35 + .3 * seg(t, T('m2'), E('m2')), sad: .3, mouth: Math.max(talk('m1'), talk('m2')), wet: .9, sweat: .7 }); L(380, 900, 800, C.amb, .9, .1); });
  lightPass('#4a4c62'); rainAt(t, { n: 220 }); flares(); lensDrops(t, 8, 23); grade(t, .1);
};
// CTA: you, looking at the light that is a metre away, deciding
S.cta = (t, u, s) => {
  setCam({ x: 540, y: 900, z: 1.05, focus: 1, dof: 20, t });
  layer(3, () => { skyCity(t); road(1000); truckFront(CX + 300, 1500, 480, FREEZE, { lights: 1 }); L(CX - 180, 900, 800, C.warm, 1, .5); });
  layer(1, () => { bustReal(430, 1950, 900, { ...ME, wear: 'jacket', t, lx: .7, rim: 'rgba(255,240,210,.28)', look: .5, lookY: -.2, open: .95, worry: .6, press: .5, sweat: 1 }); });
  lightPass('#4a4c62'); rainAt(t); flares(); grade(t);
  reset(); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 0, W, H);
};
// CHOICE: you step to the kerb; time comes back: the rain falls again, the truck roars through where you stood
S.choice = (t, u, s) => {
  const back = ss(seg(t, RESUME - .2, RESUME + .3)), T_ = tw(t), pass = ss(seg(T_, FREEZE, FREEZE + 1.4));
  setCam({ x: 540, y: 900, z: 1.0, focus: 1, dof: 14, shake: 2.5 * back * (1 - pass * .6), t });
  layer(4, () => { skyCity(t); road(1080); if (pass < .98) { truckFront(lerp(CX, CX + 1400, pass), lerp(1500, 1700, pass), lerp(520, 900, pass), T_, { lights: 1 }); L(lerp(CX, CX + 1400, pass), 900, 900, C.warm, 1 - pass, .5); } });
  layer(1, () => { bustReal(260, 1950, 820, { ...ME, wear: 'jacket', t, lx: .7, rim: 'rgba(255,240,210,.28)', look: .7, lookY: 0, open: 1.2, worry: .7, browUp: .5, mouth: .2, sweat: 1 }); });
  lightPass('#4a4c62'); rainAt(t, { n: 320 }); flares(); grade(t);
  if (pass > 0 && pass < .9) { reset(); g.globalCompositeOperation = 'screen'; for (let i = 0; i < 30; i++) { const y = 600 + 900 * hash(i), x = lerp(-200, W + 200, (hash(i * 3) + pass * 2) % 1); g.strokeStyle = `rgba(255,230,190,${.15 * (1 - pass)})`; g.lineWidth = 3 + 6 * hash(i); g.beginPath(); g.moveTo(x, y); g.lineTo(x - 400, y); g.stroke(); } reset(); }
};
// AFTER: the street again, the rain falling; on the wet asphalt at your feet, a watch
S.after = (t, u, s) => {
  const k = ss(seg(u, 0, s[1] - s[0]));
  setCam({ x: 540, y: lerp(800, 1100, k), z: lerp(1.0, 1.25, k), focus: 1, dof: 14, t });
  layer(4, () => { skyCity(t); road(1000); for (let i = 0; i < 2; i++) { circ(CX - 300 + i * 80, 1060, 14, '#ff3040'); L(CX - 300 + i * 80, 1060, 160, C.red, .7, .4); } });
  layer(1, () => { road(1300); g.save(); g.translate(560, 1560); g.rotate(.4); wristWatch(0, 0, 150, { sec: 0 }); g.restore(); L(560, 1560, 500, '200,220,255', .9, .1);
    for (let i = 0; i < 20; i++) { const x = 200 + 680 * hash(i), y = 1380 + 380 * hash(i * 2); ell(x, y, 30, 8, 0); g.strokeStyle = `rgba(200,220,255,${.3 * (1 - ((t * 1.5 + hash(i)) % 1))})`; g.lineWidth = 2; g.stroke(); } });
  lightPass('#4a4c62'); rainAt(t, { n: 280 }); flares(); grade(t);
};
// NAME: the watch turned over in your hand: an engraving, and the name on it
S.name = (t, u, s) => {
  const k = ss(seg(u, 0, s[1] - s[0])), flip = ss(seg(t, wordT('s10', 'Binaligtad') - .1, wordT('s10', 'Binaligtad') + .8));
  setCam({ x: 540, y: 900, z: 1.0 + .2 * k, focus: 1, dof: 12, t });
  layer(3, () => { skyCity(t); road(1000); });
  layer(1, () => { handReal(380, 1300, 520, -1.3, { skin: ['#dcae8a', '#b78261', '#7c5039'], curl: .2 }); g.save(); g.translate(560, 1000); g.scale(Math.max(.05, Math.abs(Math.cos(flip * Math.PI))), 1); wristWatch(0, 0, 260, { back: flip > .5, name: 'JUAN DELA CRUZ' }); g.restore(); L(560, 1000, 700, '220,230,255', 1, .15); });
  lightPass('#4a4c62'); rainAt(t, { n: 200 }); flares();
};
// FINAL: your own watch; as the whisper ends, its second hand stops at 11:59, and the rain hangs again
S.final = (t, u, s) => {
  const stop = ss(seg(t, wordT('m3', 'maghihintay') - .2, wordT('m3', 'maghihintay') + .4)), sec = stop > .5 ? 59 : (t * 1) % 60;
  setCam({ x: 540, y: 900, z: 1.05 + .1 * ss(seg(u, 0, 3)), focus: 1, dof: 12, t });
  layer(3, () => { skyCity(t); road(1000); });
  layer(1, () => { g.save(); g.translate(560, 980); g.rotate(-.35); g.fillStyle = lg(0, -200, 0, 200, ['#c48a62', '#9a6844', '#5e3e28']); rr(-700, -170, 1400, 340, 160); g.fill(); g.fillStyle = lg(0, -230, 0, 230, ['#3c4250', '#232833', '#0c0e14']); rr(-900, -230, 380, 460, 80); g.fill(); wristWatch(40, 0, 230, { sec: Math.floor(sec) }); g.restore(); L(560, 980, 700, '220,230,255', 1, .15); });
  lightPass('#4a4c62');
  if (stop < 1) rainFx(t, { n: 240, a: .35 * (1 - stop), ang: .12 }); if (stop > 0) { const keep = FREEZE; reset(); g.save(); g.globalAlpha = stop; for (let i = 0; i < 200; i++) { const z = hash(i * 1.37), x = hash(i * 3.11) * W, y = hash(i * 7.7) * H; circ(x, y, .8 + 3 * z * z, `rgba(205,220,255,${.3 + .5 * z})`); } g.restore(); }
  flares(); grade(t, .3 * stop);
};
S.end = (t, u, s) => { reset(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); };

// ---------- the painterly pass: the finished frame repainted in short strokes along its forms (12 times a second) ----------
const POW = 540, POH = 960, PO = mk(POW, POH), POc = PO.getContext('2d', { willReadFrequently: true });
function paintover(t, amt = .55, n = 36000) {
  if (amt <= 0) return;
  POc.drawImage(cv, 0, 0, POW, POH); const d = POc.getImageData(0, 0, POW, POH).data;
  const lum = (x, y) => { const i = (Math.min(POH - 1, Math.max(0, y)) * POW + Math.min(POW - 1, Math.max(0, x))) * 4; return d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11; };
  const f = Math.floor(t * 12), sx = W / POW; reset(); g.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const px = Math.floor(hash(i * 1.37 + f * .618) * POW), py = Math.floor(hash(i * 2.71 + f * .414) * POH), k = (py * POW + px) * 4;
    const gx = lum(px + 1, py) - lum(px - 1, py), gy = lum(px, py + 1) - lum(px, py - 1), gm = Math.hypot(gx, gy); if (gm > 22) continue;
    const ang = Math.atan2(gy, gx) + Math.PI / 2 + (hash(i * 5.3) - .5) * .35, len = sx * (gm > 10 ? 2.2 : 4.2) * (.7 + .6 * hash(i * 3.9));
    const j = (hash(i * 7.7 + f) - .5) * 14, x = (px + .5) * sx, y = (py + .5) * sx;
    g.strokeStyle = `rgb(${d[k] + j},${d[k + 1] + j},${d[k + 2] + j})`; g.globalAlpha = amt * (gm > 10 ? .4 : .7); g.lineWidth = sx * (gm > 10 ? .7 : 1.3);
    g.beginPath(); g.moveTo(x - Math.cos(ang) * len, y - Math.sin(ang) * len); g.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len); g.stroke();
  }
  reset();
}
function titleCard(a) {
  if (a <= 0) return; reset(); g.globalAlpha = a; g.save(); g.translate(CX, 430);
  text('HUMINTO', 0, -50, 170, '#f4f1ea', 'Anton', 'center', 14); g.save(); g.shadowColor = 'rgba(120,180,255,.8)'; g.shadowBlur = 34; text('ANG ORAS', 0, 110, 120, '#a8ccff', 'Anton', 'center', 12); g.restore();
  g.restore(); g.globalAlpha = 1;
}
function ctaCard(a) { if (a <= 0) return; reset(); g.globalAlpha = a; text('BABALIK KA BA?', CX, 520, 110, '#f4f1ea', 'Anton', 'center', 12); g.save(); g.shadowColor = 'rgba(120,180,255,.8)'; g.shadowBlur = 30; text('O MANANATILI?', CX, 660, 110, '#a8ccff', 'Anton', 'center', 12); g.restore(); text('I-COMMENT MO', CX, 1000, 74, '#ffd27a', 'Anton', 'center', 10); g.globalAlpha = 1; }
function grain(t) { reset(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .08; const f = Math.floor(t * 24), ox = -hash(f) * 300, oy = -hash(f * 1.7) * 300; g.drawImage(TEX.paper, ox, oy, W + 300, H + 300); reset(); }
function bloom() { g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'screen'; g.globalAlpha = .26; g.filter = `blur(${blurPx(18)}px)`; g.drawImage(cv, 0, 0); g.filter = 'none'; reset(); }
function vignette(a = .55) { reset(); g.fillStyle = rg(CX, H * .45, H * .2, H * .78, ['rgba(0,0,0,0)', `rgba(2,4,8,${a})`]); g.fillRect(0, 0, W, H); }

const SHOTS = []; { const ls = TL.lines; for (let i = 0; i < ls.length; i++) {
  const end = i < ls.length - 1 ? ls[i + 1].t0 : TL.dur;
  if (i && ls[i].shot === ls[i - 1].shot) { SHOTS[SHOTS.length - 1][1] = end; continue; }
  SHOTS.push([i ? SHOTS[SHOTS.length - 1][1] : 0, end, ls[i].shot]); } }
window.SHOTS = SHOTS;
window.renderAt = (t) => {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.filter = 'none'; g.fillStyle = '#000'; g.fillRect(0, 0, W * SC, H * SC); reset(); LIGHTS = []; FLARES.length = 0;
  const sh = SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1], u = t - sh[0];
  S[sh[2]](t, u, sh);
  if (sh[2] !== 'end') paintover(t, .5);
  bloom(); vignette(.55); grain(t); reset(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .3; g.drawImage(TEX.brush, 0, 0, W, H); reset();
  if (sh[0] > 0) { const d = 1 - ss(seg(u, 0, .28)); if (d > 0) { reset(); g.fillStyle = `rgba(0,0,0,${.8 * d})`; g.fillRect(0, 0, W, H); } }      // a soft dip at every cut
  if (sh[2] === 'hook') titleCard(ss(seg(t, FREEZE, FREEZE + .5)) * (1 - ss(seg(t, sh[1] - .4, sh[1]))));
  if (sh[2] === 'cta') ctaCard(ss(seg(u, .3, .9)) * (1 - ss(seg(t, sh[1] - .4, sh[1]))));
  if (sh[2] === 'end') { const a = ss(seg(u, .4, 1.2)) * (1 - ss(seg(t, TL.dur - .5, TL.dur))); reset(); g.globalAlpha = a; text('HUMINTO ANG ORAS', CX, H * .45, 110, '#d8d4cc', 'Anton', 'center', 10); g.globalAlpha = 1; }
  if (sh[2] !== 'end' && sh[2] !== 'cta') captions(t);
};
window.fontsReady = Promise.all([document.fonts.load('80px Anton'), document.fonts.load('600 40px Caveat')]).then(() => true);
