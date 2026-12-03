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
