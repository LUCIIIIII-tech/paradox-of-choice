
// ---------- Butas sa Mundo ----------
const S = {};
const chip = (s, x, y, t, t0, col = YEL, rgb = C.amb) => tag(s, x, y, col, rgb, back(seg(t, t0 - .1, t0 + .15), 2));
const CAM = (a) => cam(a[0], a[1], a[2], 0, 0, 0);
// hook: a man with a shovel in a Manila yard; we dive into the hole; then the globe and the wrong answer
S.hook = (t, u) => { const lb = wx('h1', 'lalabas'), dive = sm(t, lb - .3, T('h2') - .05), h2 = T('h2'), am = wx('h2', 'amerika');
  if (t < h2) { cam(lerp(540, 600, dive), lerp(lerp(1080, 1040, sm(u, 0, 3)), 1520, dive), lerp(lerp(1.15, 1.05, sm(u, 0, 3)), 7, dive * dive), 0, 0, t);
    yard(t); holeTop(600, 1520, 120); const dig = Math.sin(t * 5);
    shovel(380 + dig * 14, 1280 - Math.max(0, dig) * 40, 1.05, .5 + dig * .12); faller(300, 1300, 760, poseMix(FPOSE.stand, FPOSE.leap, .15 + .1 * Math.max(0, dig)), { rim: 'rgba(255,200,130,.9)', lx: 1 });
    debris(600, 1500, t, 10, '#8a6a44', .6); L(760, 640, 1300, C.warm, 1, .2); lightPass('#a0786a'); return; }
  const v = t - h2; cam(540, 900, lerp(1.3, 1.0, sm(v, 0, 1.2)), 0, 0, t); plate(t);
  const P = globeTunnel(540, 980, 420, t, 1, { rot: -2.11 + .35 - v * .12 }); if (P.ph) { circ(540 + P.ph[0], 980 + P.ph[1], 26 + 6 * Math.sin(t * 6), '#ff5068', 5); text('PILIPINAS', 540 + P.ph[0], 980 + P.ph[1] - 70, 44, '#fff', 'Anton', 'center', 6); } if (P.ph) { circ(540 + P.ph[0], 980 + P.ph[1], 26 + 6 * Math.sin(t * 6), '#ff5068', 5); text('PILIPINAS', 540 + P.ph[0], 980 + P.ph[1] - 70, 44, '#fff', 'Anton', 'center', 6); } L(380, 600, 1200, C.warm, 1, .2); lightPass('#5a5e78');
  reset(); if (t > am - .1) stamp('HINDI SA AMERIKA', CX, 400, seg(t, am - .1, am + .15), -.06, '#ff2a3a', 78); };
// dig: the bit goes down through soil, stone, water; a ruler keeps count
S.dig = (t, u) => { const dur = T('k1') - T('d1'), dy = lerp(80, 1720, sm(u, .2, dur - .2)), q = .5 + .5 * Math.sin(t * 40);
  cam(540, dy - 120, 1.0, 0, 3 * q, t); strata(t);
  rr(485, -60, 110, dy + 60, 0); g.fillStyle = '#0a0604'; g.fill(); g.strokeStyle = INKC; g.lineWidth = 4; g.strokeRect(485, -60, 110, dy + 60);
  drillBit(540, dy, .8, t, 2); debris(540, dy - 10, t, 14, dy < 700 ? '#8a5a32' : (dy < 1300 ? '#c8b898' : '#8aa0b0'), .7); if (dy > 1300) { for (let i = 0; i < 10; i++) { const p = (t * 1.6 + i / 10) % 1; circ(560 + Math.sin(i * 2 + t * 4) * 40, dy - 40 - p * 300, 4 + 5 * hash(i), `rgba(190,225,245,${.8 * (1 - p)})`); } }
  ruler(150, dy - 900, dy + 600, t, (f) => `${Math.max(0, Math.round((dy - 900 + f * 1500) / 25))} m`, { n: 15 });
  L(540, dy - 300, 900, C.warm, 1, .1); lightPass('#7a6a5a');
  CAM([540, dy - 120, 1]); const lu = wx('d1', 'lupa'), bt = wx('d1', 'bato'), tb = wx('d1', 'tubig'); if (t > lu - .1 && t < bt - .1) chip('LUPA', 800, dy - 420, t, lu); if (t > bt - .1 && t < tb - .1) chip('BATO', 800, dy - 420, t, bt); if (t > tb - .1) chip('TUBIG', 800, dy - 420, t, tb, CYAN, C.cyan); };
// kola + crust: the deepest hole ever, next to the crust it never got through
function crustBoard(t, kk, k35, o = {}) { const top = 520, bot = 1700, x = 540, kh = (bot - top) * 12.262 / 35;
  plate(t);
  g.save(); g.beginPath(); g.rect(160, top, 760, bot - top); g.clip(); g.drawImage(STRATATEX, 160 - ST.ox, top, ST.w, (bot - top)); g.fillStyle = 'rgba(10,6,4,.25)'; g.fillRect(160, top, 760, bot - top); g.restore(); g.strokeStyle = INKC; g.lineWidth = 6; g.strokeRect(160, top, 760, bot - top);
  // the rig at the top: an ink lattice tower
  g.save(); g.translate(x, top); line([[-90, 0], [-20, -300]], 8, INKC); line([[90, 0], [20, -300]], 8, INKC); for (let k = 0; k < 7; k++) { const y = -k * 42, w = lerp(90, 20, k / 7); line([[-w, y], [w, y - 42]], 4, INKC); line([[w, y], [-w, y - 42]], 4, INKC); line([[-w, y], [w, y]], 4, INKC); } rr(-30, -330, 60, 34, 4); fs('#c84a3a', 4, INKC); rr(-140, -10, 280, 20, 4); fs('#6a6e74', 4, INKC); g.restore();
  text('KOLA, RUSSIA', x, top - 380, 50, '#2a1a0c', 'Anton', 'center');
  const kl = kh * kk; line([[x, top], [x, top + kl]], 10, '#0a0604'); line([[x, top], [x, top + kl]], 4, '#ffd060'); if (kk > 0 && kk < 1) sparks(x, top + kl, t, 8);
  if (kk > .98) { line([[x - 300, top + kh], [x + 300, top + kh]], 3, 'rgba(255,208,96,.9)'); text('12 KM', 600, top + kh - 40, 60, '#ffd060', 'Anton', 'left', 6); }
  if (k35 > 0) { g.save(); g.globalAlpha = k35; line([[110, top], [110, top + (bot - top) * k35]], 8, '#ff5068'); line([[90, top], [130, top]], 6, '#ff5068'); if (k35 > .98) { line([[90, bot], [130, bot]], 6, '#ff5068'); text('35 KM', 300, top + (bot - top) * .78, 80, '#ff5068', 'Anton', 'left', 8); } text('BALAT NG MUNDO', 300, top + (bot - top) * .78 + 70, 44, '#fff', 'Anton', 'left', 6); g.restore(); } }
S.kola = (t, u) => { const lb = wx('k1', 'labindalawang'), kk = sm(t, T('k1') + .2, lb + .6), yr = wx('k2', 'labinsiyam'); cam(540, lerp(840, 900, sm(u, 0, 5)), lerp(1.15, 1.0, sm(u, 0, 5)), 0, 0, t); crustBoard(t, kk, 0); L(540, 500, 1200, C.warm, 1, .1); lightPass('#7a6a58');
  reset(); if (t > yr - .2) { const k = back(seg(t, yr - .2, yr + .1), 1.8), y = Math.round(lerp(1970, 1989, sm(t, yr, yr + 1.2))); g.save(); g.translate(CX, 300); g.scale(k, k); glass(-300, -100, 600, 200, 30, 'rgba(255,201,77,.85)', 4); text(String(y), -80, 4, 110, '#ffd060', 'Anton', 'center', 8); text(y >= 1989 ? '19 TAON' : 'TAON', 170, 10, 50, '#fff', 'Anton', 'center', 6); g.restore(); } };
S.crust = (t, u) => { const k35 = sm(t, wx('c1', 'tatlumpu') - .3, wx('c1', 'limang') + .6), nl = wx('c2', 'nalalampasan'); cam(540, lerp(900, 1000, sm(u, 0, 5)), lerp(1.0, .92, sm(u, 0, 5)), 0, 0, t); crustBoard(t, 1, k35); L(540, 500, 1200, C.warm, 1, .1); lightPass('#7a6a58');
  reset(); if (t > nl - .3) stamp('HINDI PA NALALAMPASAN', CX, 300, seg(t, nl - .3, nl - .05), -.05, '#ff2a3a', 80); };
// mantle: slow convection, rock that flows; the thermometer climbs
S.mantle = (t, u) => { const ni = wx('m1', 'napakainit'), pt = wx('m1', 'putik'); cam(540, 900, lerp(1.08, 1.0, sm(u, 0, 6)), 0, 0, t);
  g.fillStyle = lg(0, -300, 0, 2200, ['#5a1a0a', '#a8300e', '#5a1206']); g.fillRect(-400, -400, 1900, 2800);
  for (let c = 0; c < 3; c++) { const cx_ = 180 + c * 360, cy_ = 900, dir = c % 2 ? -1 : 1; for (let r = 0; r < 9; r++) { const R = 60 + r * 52, ph = t * .25 * dir + r * .4; g.save(); g.translate(cx_, cy_); g.scale(1, 2.2); g.beginPath(); g.arc(0, 0, R, ph, ph + 4.6); g.strokeStyle = `rgba(255,${150 + r * 8},${60 + r * 6},${.35 + .04 * r})`; g.lineWidth = 16 - r; g.lineCap = 'round'; g.stroke(); g.strokeStyle = 'rgba(30,6,2,.45)'; g.lineWidth = 2.5; g.stroke(); g.restore(); } }
  for (let i = 0; i < 30; i++) { const c = i % 3, a = t * .25 * (c % 2 ? -1 : 1) + hash(i * 3.3) * TAU, R = 80 + 380 * hash(i * 7.1); pebble(180 + c * 360 + Math.cos(a) * R * .5, 900 + Math.sin(a) * R * 1.1, 10 + 18 * hash(i), mixC('#ff9a40', '#7a2a10', hash(i * 5)), a); }
  g.save(); g.globalCompositeOperation = 'screen'; for (let i = 0; i < 14; i++) glow(-200 + hash(i * 2.2) * 1500, 200 + ((hash(i * 4.4) + t * .03) % 1) * 1500, 160, '255,170,80', .3); g.restore(); hatch(-400, -400, 1500, 2400, 12, .7, 'rgba(30,6,2,.18)', 1.5);
  thermo(960, 1220, 900, sm(t, ni - .3, ni + 1.4) * .6, t > ni ? 'NAPAKAINIT' : ''); lightPass('#c87a5a');
  reset(); chip('MANTLE', CX, 330, t, wx('m1', 'mantle')); if (t > pt - .1) chip('PARANG MALAPOT NA PUTIK', CX, 450, t, pt, RED, C.red); };
// core: the planet cut open; the centre glows; same heat as the face of the sun
S.core = (t, u) => { const cr = wx('o1', 'core'), ar = wx('o1', 'araw'), z = sm(t, cr - .2, cr + 1.2); cam(lerp(540, 640, z), lerp(1000, 880, z), lerp(.95, 1.9, z), 0, 0, t);
  plate(t); earthCut(540, 1000, 440, t, { cut: 1 }); handNote('crust', 900, 520, 540 + Math.cos(-.5) * 440, 1000 + Math.sin(-.5) * 440); handNote('mantle', 940, 700, 540 + Math.cos(-.4) * 340, 1000 + Math.sin(-.4) * 340); handNote('outer core', 950, 880, 540 + Math.cos(-.25) * 170, 1000 + Math.sin(-.25) * 170); handNote('inner core', 660, 1270, 560, 1020); L(560, 980, 700, '255,220,150', 1, .4); lightPass('#5a4a50');
  reset(); if (t > ar - .4) { const k = back(seg(t, ar - .4, ar - .1), 1.8); g.save(); g.translate(CX, 330); g.scale(k, k); glass(-420, -120, 840, 240, 34, 'rgba(255,190,80,.9)', 4); text('≈ 5,500°C', -110, 0, 100, '#ffd060', 'Anton', 'center', 8); text('=', 150, 0, 80, '#fff', 'Anton'); circ(290, 0, 70, '#ffd060'); for (let k2 = 0; k2 < 12; k2++) line([[290 + Math.cos(k2 / 12 * TAU) * 80, Math.sin(k2 / 12 * TAU) * 80], [290 + Math.cos(k2 / 12 * TAU) * 100, Math.sin(k2 / 12 * TAU) * 100]], 6, '#ffd060'); text('ARAW', 290, 4, 34, '#5a2a06', 'Anton'); g.restore(); }
  else chip('BAKAL NA KUMUKULO', CX, 330, t, wx('o1', 'bakal'), RED, C.red); };
// jump: the hole is done; he runs, leaps, and drops in
S.jump = (t, u) => { const tm = wx('j1', 'tumalon'), lp = sm(t, tm - .3, tm + .2), dr = Math.max(0, t - tm - .2), fy = 1300 - Math.sin(Math.min(1, lp) * Math.PI) * 160 + dr * dr * 2600;
  cam(lerp(560, 600, lp), lerp(1100, 1300, sm(dr, 0, .6)), lerp(1.08, 1.3, sm(dr, 0, .6)), 0, 0, t); yard(t); g.save(); g.globalCompositeOperation = 'screen'; glow(600, 1520, 300, '255,180,90', .6 + .2 * Math.sin(t * 6)); g.restore(); holeTop(600, 1520, 170);
  const fx = lerp(300, 600, lp), P = lp < .5 ? poseMix(FPOSE.stand, FPOSE.leap, lp * 2) : poseMix(FPOSE.leap, FPOSE.fall, (lp - .5) * 2);
  if (fy < 1560) { g.save(); if (dr > 0) { g.beginPath(); g.rect(-400, -400, 1900, 1925); g.clip(); } faller(fx, fy, 760 - dr * 300, P, { rot: lp * .2 }); g.restore(); }
  L(760, 640, 1300, C.warm, 1, .2); L(600, 1500, 400, '255,180,90', 1, .1); lightPass('#a0786a'); reset(); chip('TUMALON KA', CX, 330, t, tm, RED, C.red); };
// fall: inside the tunnel, rings of rock rush past; the speed climbs past a bullet
S.fall = (t, u) => { const sp = sm(u, 0, E('f1') - T('f1')), bl = wx('f1', 'bala'); cam(540, 900, 1, Math.sin(t * .7) * .04, 6 * sp, t); tunnel(t, .6 + sp * 2.4, sp * .7);
  faller(540, 900 + Math.sin(t * 2) * 20, 560, FPOSE.fall, { rot: Math.sin(t * 1.3) * .25, rim: 'rgba(255,200,130,.95)' }); speedLines(t, .3 + sp * .7);
  if (t > bl - .6) { const p = sm(t, bl - .6, bl + .8); g.save(); g.translate(lerp(980, 820, p), lerp(1200, 1500, p)); g.rotate(Math.PI / 2); rr(-70, -22, 120, 44, 22); fs(lg(0, -22, 0, 22, ['#f0d080', '#b88a30', '#7a5a1a']), 4, INKC); rr(30, -22, 30, 44, 4); fs('#8a8e94', 4, INKC); g.restore(); text('BALA', lerp(980, 820, p) + 70, lerp(1200, 1500, p) - 40, 40, '#ffd060', 'Anton', 'center', 5); }
  L(540, 900, 900, '255,220,170', 1, .2); lightPass('#7a5a48'); gauge(Math.sin(sp * Math.PI / 2) * .85); const dk = Math.round(6371 * (1 - Math.cos(sp * Math.PI / 2 * .92))); reset(); g.save(); g.translate(CX, 1240); glass(-260, -60, 520, 120, 24, 'rgba(255,201,77,.8)', 3); text(`LALIM: ${dk.toLocaleString('en-US')} km`, 0, 2, 56, '#ffd060', 'Anton', 'center', 6); g.restore(); };
// center + rise + loop share one cross-section: PH at the top, Brazil at the bottom.
// Inside a (uniform) planet gravity is proportional to distance from the centre, so the motion is simple harmonic:
// y = c + A sin(theta); speed ~ cos(theta); the pull always points at the centre and is zero there.
const XR = 470, XC = 900;
function gauge(v, lbl = 'BILIS') { reset(); g.save(); g.translate(CX, 330); glass(-300, -110, 600, 220, 30, 'rgba(255,90,100,.85)', 4); g.beginPath(); g.arc(0, 60, 130, Math.PI, TAU); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 16; g.stroke(); g.beginPath(); g.arc(0, 60, 130, Math.PI, Math.PI * (1 + clamp(v) * .98)); g.strokeStyle = '#ff5068'; g.stroke(); const na = Math.PI * (1 + clamp(v) * .98); line([[0, 60], [Math.cos(na) * 110, 60 + Math.sin(na) * 110]], 7, '#fff'); circ(0, 60, 12, '#fff'); text(lbl, 0, -60, 40, '#fff', 'Anton'); g.restore(); }
function crossSection(t, py, o = {}) { const R = 560, cx = 540, cy = XC; plate(t);
  g.drawImage(EARTHTEX, cx - ER - 20, cy - ER - 20); g.save(); g.globalCompositeOperation = 'screen'; glow(cx, cy, R * .45, '255,240,180', .35 + .08 * Math.sin(t * 3)); for (let i = 0; i < 24; i++) { const rr_ = R * (.22 + .3 * hash(i * 3.1)), a = ((hash(i * 7.3) + t * .03) % 1) * TAU; g.beginPath(); g.arc(cx, cy, rr_, a, a + .25); g.strokeStyle = 'rgba(255,240,200,.25)'; g.lineWidth = 4; g.lineCap = 'round'; g.stroke(); } g.restore();
  rr(cx - 26, cy - R - 10, 52, 2 * R + 20, 6); g.fillStyle = '#0a0604'; g.fill(); g.strokeStyle = '#ffd060'; g.lineWidth = 3; g.stroke();
  g.save(); g.setLineDash([14, 14]); line([[cx + 70, cy - XR], [cx + 70, cy + XR]], 3, 'rgba(255,250,230,.6)'); g.restore(); line([[cx + 56, cy - XR], [cx + 84, cy - XR]], 3, 'rgba(255,250,230,.8)'); line([[cx + 56, cy + XR], [cx + 84, cy + XR]], 3, 'rgba(255,250,230,.8)');
  text('PILIPINAS', cx, cy - R - 60, 58, '#2a1a0c', 'Anton', 'center'); text('BRAZIL', cx, cy + R + 66, 58, '#1e5a2e', 'Anton', 'center');
  if (o.labels !== false) { handNote('crust · 0–35 km', 470, 165, cx + Math.cos(-2.2) * .995 * R, cy + Math.sin(-2.2) * .995 * R, 44); handNote('mantle · hanggang 2,890 km', 470, 228, cx + Math.cos(-.9) * .78 * R, cy + Math.sin(-.9) * .78 * R, 44); handNote('outer core · likidong bakal', 470, 1610, cx + Math.cos(2.3) * .38 * R, cy + Math.sin(2.3) * .38 * R, 44); handNote('inner core · 6,371 km ang lalim', 470, 1672, cx + Math.cos(.8) * .12 * R, cy + Math.sin(.8) * .12 * R, 44); }
  // motion streaks behind the body, length ~ speed
  const v = o.v || 0, dir = o.dir || 1; if (v > .05) for (let k = 0; k < 6; k++) line([[cx - 20 + k * 8, py - dir * 40], [cx - 20 + k * 8, py - dir * (40 + 260 * v)]], 3, `rgba(255,230,190,${.5 * v})`);
  faller(cx, py, 150, o.pose || FPOSE.fall, { rot: o.rot || 0 });
  // the pull of gravity: toward the centre, proportional to the distance, zero at the centre
  const d = cy - py, al = d * .42; if (Math.abs(al) > 6) { const x = cx - 110, y0 = py, y1 = py + al; line([[x, y0], [x, y1]], 10, '#7ad0ff'); path([[x - 20, y1 - Math.sign(al) * 26], [x + 20, y1 - Math.sign(al) * 26], [x, y1 + Math.sign(al) * 6]]); g.closePath(); g.fillStyle = '#7ad0ff'; g.fill(); text('GRAVITY', x - 20, (y0 + y1) / 2, 30, '#7ad0ff', 'Anton', 'right', 5); }
  else { circ(cx - 110, py, 16, '#7ad0ff', 4); text('GRAVITY = 0', cx - 140, py, 36, '#7ad0ff', 'Anton', 'right', 6); } }
const TH = (t) => { const a = wx('z1', 'gitna'), b = E('r1') + .2; return (t - a) / (b - a) * Math.PI / 2; };
S.center = (t, u) => { const th = Math.max(-1.2, TH(t)), py = XC + XR * Math.sin(th), v = Math.cos(th), gt = wx('z1', 'gitna');
  cam(540, lerp(XC, py, .8), lerp(1.2, 1.9, sm(t, T('z1'), gt)), 0, 0, t);
  crossSection(t, py, { pose: poseMix(FPOSE.fall, FPOSE.float, sm(t, gt - .4, gt + .3)), v, dir: 1, labels: false });
  for (let i = 0; i < 3; i++) { g.save(); g.translate(540 + 70 + i * 26, py - 60 + i * 50 + Math.sin(t * 2 + i) * 6); g.rotate(t * (.5 + i * .3)); [() => { rr(-12, -22, 24, 44, 6); fs('#1a1c22', 3, INKC); rr(-8, -17, 16, 34, 3); g.fillStyle = '#6ab0ff'; g.fill(); }, () => { ell(0, 0, 24, 10); fs('#2a8a4a', 3, INKC); }, () => { circ(0, 0, 12, '#d8b860'); circ(0, 0, 12, INKC, 3); }][i](); g.restore(); }
  L(540, XC, 700, '255,230,180', 1, .2); lightPass('#5a4a50'); gauge(v, 'BILIS: PINAKAMABILIS'); if (t > wx('z1', 'bigat') - .1) { reset(); chip('WALANG BIGAT', CX, 560, t, wx('z1', 'bigat'), CYAN, C.cyan); } };
S.rise = (t, u) => { const th = Math.min(Math.PI / 2, TH(t)), py = XC + XR * Math.sin(th), v = Math.cos(th); cam(540, lerp(XC, py, .8), lerp(1.9, 1.15, sm(u, 0, E('r1') - T('r1'))), 0, 0, t);
  crossSection(t, py, { pose: FPOSE.float, rot: .15 * Math.sin(t), v, dir: 1, labels: false }); L(540, XC, 700, '255,230,180', 1, .2); lightPass('#5a4a50'); gauge(v); reset(); chip('BUMABAGAL', CX, 560, t, wx('r1', 'babagal')); };
// loop: released at Brazil, it swings back to the Philippines and again: y = c + A cos(phi). Without air it never stops.
S.loop = (t, u) => { const bs = wx('l1', 'babagsak'), w = 1.9, ph = Math.max(0, t - bs + .2) * w, py = XC + XR * Math.cos(ph), v = Math.abs(Math.sin(ph)), dir = Math.sin(ph) > 0 ? -1 : 1; cam(540, XC, lerp(1.1, .98, sm(u, 0, 4)), 0, 0, t);
  crossSection(t, py, { pose: FPOSE.fall, v, dir });
  g.save(); g.lineCap = 'round'; for (const sg of [-1, 1]) { g.beginPath(); g.arc(540 + sg * 330, XC, 300, -1.1, 1.1); g.strokeStyle = 'rgba(255,208,96,.4)'; g.lineWidth = 8; g.stroke(); } g.restore();
  L(540, XC, 700, '255,230,180', 1, .2); lightPass('#5a4a50'); gauge(v);
  reset(); const hb = wx('l1', 'habambuhay'); if (t > hb - .1) { stamp('∞ HABAMBUHAY', CX, 560, seg(t, hb - .1, hb + .15), -.05, '#ff2a3a', 96); text('(kung walang hangin)', CX, 660, 40, '#f0e6d0', 'Anton', 'center', 6); } else chip('PAULIT-ULIT', CX, 560, t, wx('l1', 'pilipinas')); };
// Brazil: head out of a hole in red dirt under a Brazilian sky; the clock says about forty minutes
S.brazil = (t, u) => { const ap = wx('b1', 'apatnapung'), br = wx('b1', 'brazil'), pk = sm(t, br - .9, br - .2); cam(540, lerp(1150, 1080, sm(u, 0, 4)), lerp(1.2, 1.05, sm(u, 0, 4)), 0, 0, t); brazil(t); flagBR(860, 1400, 1.0, t);
  g.save(); g.beginPath(); g.rect(-400, -400, 1900, 1930); g.clip(); faller(560, lerp(1960, 1660, pk), 620, FPOSE.fall, { rot: 0, rim: 'rgba(255,240,200,.9)' }); g.restore(); holeTop(560, 1530, 150);
  L(700, 300, 1500, '255,250,230', 1, .1); lightPass('#b0a090');
  reset(); if (t > ap - .2) { const k = back(seg(t, ap - .2, ap + .1), 1.8); g.save(); g.translate(CX, 300); g.scale(k, k); glass(-300, -90, 600, 180, 30, 'rgba(255,201,77,.85)', 4); text(`≈ ${Math.round(lerp(0, 40, sm(t, ap, ap + 1)))} MINUTO`, 0, 4, 90, '#ffd060', 'Anton', 'center', 8); g.restore(); }
  if (t > br - .1) stamp('BRAZIL!', CX, 560, seg(t, br - .1, br + .15), -.06, '#2ad070', 130); };
// loop: back and forth, forever
S.loop = (t, u) => { const bs = wx('l1', 'babagsak'), ph = Math.max(0, t - bs + .3), py = 900 - Math.cos(ph * 1.6) * 470; cam(540, 900, lerp(1.1, .98, sm(u, 0, 4)), 0, 0, t);
  crossSection(t, t < bs - .3 ? 1370 : py, { pose: FPOSE.fall, rot: (Math.sin(ph * 1.6) > 0 ? 0 : Math.PI), trail: 1 });
  g.save(); g.lineCap = 'round'; for (const sg of [-1, 1]) { g.beginPath(); g.arc(540 + sg * 330, 900, 300, -1.1, 1.1); g.strokeStyle = 'rgba(255,208,96,.5)'; g.lineWidth = 8; g.stroke(); } g.restore();
  L(540, 900, 700, '255,230,180', 1, .2); lightPass('#5a4a50');
  reset(); const hb = wx('l1', 'habambuhay'); if (t > hb - .1) stamp('∞ HABAMBUHAY', CX, 300, seg(t, hb - .1, hb + .15), -.05, '#ff2a3a', 104); else chip('PAULIT-ULIT', CX, 300, t, wx('l1', 'pilipinas')); };
// cta: night yard; the hole glows; the question
S.cta = (t, u) => { cam(560, lerp(1200, 1150, sm(u, 0, 4)), lerp(1.1, 1.0, sm(u, 0, 4)), 0, 0, t); yard(t); g.fillStyle = 'rgba(10,14,40,.55)'; g.fillRect(-400, -400, 1900, 2800); g.save(); g.globalCompositeOperation = 'screen'; glow(600, 1520, 380, '255,170,80', .7 + .15 * Math.sin(t * 4)); g.restore(); holeTop(600, 1520, 170);
  g.save(); g.globalCompositeOperation = 'screen'; path([[480, 1520], [720, 1520], [900, -200], [300, -200]]); g.closePath(); g.fillStyle = lg(0, 1520, 0, -200, ['rgba(255,170,80,.35)', 'rgba(255,170,80,0)']); g.fill(); g.restore();
  L(600, 1500, 900, '255,170,80', 1, .2); lightPass('#3a3a5a'); bigCard(t, T('q1') + .1, TX.q1, TX.q2, YEL, 'rgba(255,170,80,1)'); reset(); if (t > wx('q2', 'ishare')) tag('I-SHARE MO SA KAIBIGAN MO', CX, 640, RED, C.red, back(seg(t, wx('q2', 'ishare'), wx('q2', 'ishare') + .3), 2)); };
