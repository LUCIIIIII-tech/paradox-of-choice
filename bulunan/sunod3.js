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
