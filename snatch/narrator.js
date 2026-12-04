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
