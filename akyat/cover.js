// ---- the reel cover (thumb.mjs -> thumbnail.png): the CCTV frame: the family asleep, the thief at the bedside table with their phone; the line below ----
function coverText(s, y, size, col, o = {}) { reset(); g.save(); g.font = `${size}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineJoin = 'round'; g.lineWidth = size * .16; g.strokeStyle = '#050405'; g.shadowColor = 'rgba(0,0,0,.9)'; g.shadowBlur = 30; g.strokeText(s, CX, y); g.shadowBlur = 0;
  if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = 40; } g.fillStyle = col; g.fillText(s, CX, y); g.restore(); }
function coverBar(s, y, size, bg, fg) { reset(); g.save(); g.font = `${size}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(s).width + 70, h = size * 1.45;
  g.translate(CX, y); g.rotate(-.02); g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 30; g.fillStyle = bg; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 16); g.fill(); g.shadowBlur = 0; g.fillStyle = fg; g.fillText(s, 0, 4); g.restore(); }
window.thumbDraw = () => { const t = 2.0; reset(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); LIGHTS = []; ZK = 1;
  cam(840, 1060, 1.25, 0, 0, 0); akBedroom(t, { noPhone: 1 }); snA('akyat', AKX, AKY, 1.05, t, { expr: 'smirk', R: 'holdUp', propR: 'phone', look: -1 }, { bob: 0 }); L(1100, 1000, 500, '150,200,255', 1, .2); lit('#5a6a8a'); akCCTV(t, { sec: 47 });
  bloom(); vignette(.6); reset(); g.globalAlpha = .2; g.drawImage(HATCHTEX, 0, 0); reset();
  reset(); const gr = g.createLinearGradient(0, 1050, 0, 1920); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(.35, 'rgba(4,8,6,.8)'); gr.addColorStop(1, 'rgba(4,8,6,.95)'); g.fillStyle = gr; g.fillRect(0, 1050, W, 870);
  reset(); g.strokeStyle = 'rgba(255,40,60,.85)'; g.lineWidth = 26; g.strokeRect(13, 13, W - 26, H - 26);
  coverText('NINANAKAWAN', 1270, 150, '#f4f1ea'); coverText('NA PALA KAYO', 1430, 150, BY, { glow: 'rgba(255,200,60,.5)' });
  coverBar('HABANG TULOG KAYO', 1630, 80, BR, '#fff');
  watermark(0); };
