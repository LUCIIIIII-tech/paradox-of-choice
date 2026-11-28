// one figure on the lamp-lit lab, 1080x1920
window.thumbDraw = () => { const t = 2; reset(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); LIGHTS = []; cam(540, 960, 1, 0, 0, t); lab(t); wallClock(900, 380, 90, 11.4); lamp(t, 60, 1500, 230, 330, 1); dof(6);
  L(420, 800, 900, C.warm, 1.0, .2); L(250, 420, 500, C.warm, .8, .2); const k_ = keep(); lightPass('#3a3844'); k_();
  g.fillStyle = 'rgba(0,0,0,.55)'; g.beginPath(); g.ellipse(540, 1880, 230, 26, 0, 0, TAU); g.fill(); bodyDraw(540, 1890, .78, t, { dress: 'briefs' });
  bloom(); vignette(.55); reset(); g.globalAlpha = .3; g.drawImage(HATCHTEX, 0, 0); reset(); };
