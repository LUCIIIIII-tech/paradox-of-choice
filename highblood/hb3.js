// ================= high blood: the cover (9:16). One hero: the monitor reading 140/90, flagged HIGH, in a dark room; the title on the CX axis. =================
window.thumbDraw = () => { const t = 2.4; reset(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); LIGHTS = [];
  cam(700, 640, 1.25, 0, 0, t); bpSet(t, { res: [140, 90, 88], warn: 1 });
  L(700, 820, 700, '255,60,60', .9, .35); const k_ = keep(); lightPass('#1e1416'); k_();
  bloom(); vignette(.75); reset(); g.globalAlpha = .38; g.drawImage(HATCHTEX, 0, 0); reset(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .1; g.drawImage(TEX.paper, 0, 0, W, H); reset();
  // dark band behind the title so it reads on a phone grid
  g.fillStyle = lg(0, 0, 0, 760, ['rgba(0,0,0,.85)', 'rgba(0,0,0,.6)', 'rgba(0,0,0,0)']); g.fillRect(0, 0, W, 760);
  g.fillStyle = lg(0, 1380, 0, H, ['rgba(0,0,0,0)', 'rgba(0,0,0,.8)']); g.fillRect(0, 1380, W, H - 1380);
  const T_ = (s, y, size, col, glowc) => { g.save(); g.font = `${size}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(s).width, sc = Math.min(1, 960 / w); g.translate(CX, y); g.scale(sc, sc);
    g.lineJoin = 'round'; g.lineWidth = size * .16; g.strokeStyle = '#000'; g.shadowColor = 'rgba(0,0,0,.9)'; g.shadowBlur = 30; g.strokeText(s, 0, 0); g.shadowBlur = 0; if (glowc) { g.shadowColor = glowc; g.shadowBlur = 40; } g.fillStyle = col; g.fillText(s, 0, 0); g.restore(); };
  T_('TAHIMIK', 250, 210, '#ffffff'); T_('NA PUMAPATAY', 440, 170, '#ff3a48', 'rgba(255,40,60,.8)');
  chip('HIGH BLOOD', CX, 610, 99, 0, '#ffd040', 72);
  T_('ALAM MO BA ANG BP MO?', 1680, 92, '#ffd040', 'rgba(255,170,80,.7)');
  watermark(99); };
