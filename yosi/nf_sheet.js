// the full-body narrator in the lab, 1080x1920
window.thumbDraw = () => { const t = 2; reset(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); LIGHTS = []; cam(540, 960, 1, 0, 0, t); lab(t); wallClock(900, 380, 90, 11.4); lamp(t, 60, 1500, 230, 330, 1); dof(6);
  narratorFull(540, 1840, .78, t, { talk: 0 }); L(420, 800, 900, C.warm, 1.1, .2); L(250, 420, 500, C.warm, .8, .2); const k_ = keep(); lightPass('#33313e'); k_(); bloom(); vignette(.6); reset(); g.globalAlpha = .35; g.drawImage(HATCHTEX, 0, 0); reset(); };
