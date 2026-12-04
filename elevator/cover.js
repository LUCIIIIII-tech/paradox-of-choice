// ---- the reel cover (thumb.mjs -> thumbnail.png): Ella sitting in the dark car, lit by her phone; the question on top, the warning below ----
function coverText(s, y, size, col, o = {}) { reset(); g.save(); g.font = `${size}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineJoin = 'round'; g.lineWidth = size * .16; g.strokeStyle = '#050405'; g.shadowColor = 'rgba(0,0,0,.9)'; g.shadowBlur = 30; g.strokeText(s, CX, y); g.shadowBlur = 0;
  if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = 40; } g.fillStyle = col; g.fillText(s, CX, y); g.restore(); }
function coverBar(s, y, size, bg, fg) { reset(); g.save(); g.font = `${size}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(s).width + 70, h = size * 1.45;
  g.translate(CX, y); g.rotate(-.02); g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 30; g.fillStyle = bg; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 16); g.fill(); g.shadowBlur = 0; g.fillStyle = fg; g.fillText(s, 0, 4); g.restore(); }
window.thumbDraw = () => { const t = 30; reset(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); LIGHTS = []; ZK = 1;
  cam(360, 1300, 1.34, 0, 0, 0); elCar(t, false); elSit(330, 1700, .72, t, { flip: 1 });
  L(420, 1450, 620, '150,190,255', 1, .25); L(540, 700, 900, '255,70,60', .45, .15); lit('#141420');
  // the dead floor display above the doors, still showing 12 in red
  reset(); g.save(); g.fillStyle = 'rgba(10,4,4,.85)'; g.beginPath(); g.roundRect(CX - 150, 640, 300, 170, 18); g.fill(); g.strokeStyle = 'rgba(160,165,175,.5)'; g.lineWidth = 5; g.stroke(); g.restore(); elDigits('12', CX, 725, 18, 1);
  bloom(); vignette(.7); reset(); g.globalAlpha = .3; g.drawImage(HATCHTEX, 0, 0); reset();
  g.globalCompositeOperation = 'overlay'; g.globalAlpha = .1; g.drawImage(TEX.paper, 0, 0, W, H); reset();
  coverText('NA-STUCK KA', 360, 150, '#f4f1ea'); coverText('SA ELEVATOR?', 520, 150, BY, { glow: 'rgba(255,200,60,.5)' });
  coverBar('HUWAG PILITIN ANG PINTO', 1500, 76, BR, '#fff');
  watermark(0); };
