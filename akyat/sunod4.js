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
