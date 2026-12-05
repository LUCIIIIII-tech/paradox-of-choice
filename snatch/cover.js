// ---- the reel cover (thumb.mjs -> thumbnail.png): Paolo's face as the phone is whipped out of his hand on rainy Recto; the question below, the P0.00 warning bar ----
function coverText(s, y, size, col, o = {}) { reset(); g.save(); g.font = `${size}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineJoin = 'round'; g.lineWidth = size * .16; g.strokeStyle = '#050405'; g.shadowColor = 'rgba(0,0,0,.9)'; g.shadowBlur = 30; g.strokeText(s, CX, y); g.shadowBlur = 0;
  if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = 40; } g.fillStyle = col; g.fillText(s, CX, y); g.restore(); }
function coverBar(s, y, size, bg, fg) { reset(); g.save(); g.font = `${size}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(s).width + 70, h = size * 1.45;
  g.translate(CX, y); g.rotate(-.02); g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 30; g.fillStyle = bg; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 16); g.fill(); g.shadowBlur = 0; g.fillStyle = fg; g.fillText(s, 0, 4); g.restore(); }
window.thumbDraw = () => { const t = .24; reset(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); LIGHTS = []; ZK = 1;
  cam(540, 930, 1.3, 0, 0, 0); snStreet(t, 2600, { rain: true }); dof(6); g.fillStyle = 'rgba(255,40,60,.16)'; g.fillRect(-900, -900, 2900, 3800);
  snA('paolo', 470, 2330, 2.75, t, { expr: 'shock', L: 'up', R: 'holdUp' }, { bob: 0 }); L(540, 650, 900, '255,220,190', 1, .25); L(1000, 700, 600, '255,60,70', .9, .35); lit('#7a6a88');
  // the thief's arm from the right edge, his hand closing on the glowing phone just out of Paolo's reach
  reset(); g.save(); line([[1180, 560], [900, 700]], 120, SNK); line([[1180, 560], [900, 700]], 104, '#2b2d36'); line([[1060, 610], [1010, 640]], 6, '#4a4d5a');
  g.translate(840, 690); g.rotate(-.42); g.shadowColor = 'rgba(80,160,255,.9)'; g.shadowBlur = 60; snR(-60, -110, 120, 220, '#1f2230', 8, 18); g.shadowBlur = 0; snR(-48, -96, 96, 192, '#2f7de1', 0, 12);
  snR(-36, -70, 72, 34, 'rgba(255,255,255,.85)', 0, 6); snT('₱0.00', 0, 10, 34, '#fff'); g.restore();
  reset(); circ(905, 720, 62, SNK); circ(905, 720, 55, '#a8714a'); for (let i = 0; i < 4; i++) { circ(860 + i * 6, 660 + i * 34, 20, SNK); circ(860 + i * 6, 660 + i * 34, 15, '#b47d55'); }
  reset(); g.save(); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 8; g.beginPath(); for (let i = 0; i < 7; i++) { const y = 600 + i * 40; g.moveTo(960 + i * 8, y); g.lineTo(1080, y - 30); } g.stroke(); g.restore();
  bloom(); vignette(.6); reset(); g.globalAlpha = .25; g.drawImage(HATCHTEX, 0, 0); reset();
  g.globalCompositeOperation = 'overlay'; g.globalAlpha = .1; g.drawImage(TEX.paper, 0, 0, W, H); reset();
  reset(); const gr = g.createLinearGradient(0, 1050, 0, 1920); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(.35, 'rgba(8,2,4,.8)'); gr.addColorStop(1, 'rgba(8,2,4,.95)'); g.fillStyle = gr; g.fillRect(0, 1050, W, 870);
  reset(); g.strokeStyle = 'rgba(255,40,60,.85)'; g.lineWidth = 26; g.strokeRect(13, 13, W - 26, H - 26);
  coverText('NA-SNATCH ANG', 1270, 140, '#f4f1ea'); coverText('PHONE MO?', 1430, 160, BY, { glow: 'rgba(255,200,60,.5)' });
  coverBar('10 MINUTO: ₱0.00 ANG GCASH', 1630, 72, BR, '#fff');
  watermark(0); };
