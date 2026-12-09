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
