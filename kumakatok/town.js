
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
