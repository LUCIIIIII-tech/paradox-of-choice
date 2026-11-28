// ================= DARK PSYCHE page profile picture: the narrator in the daga lab, lamp-lit, the set softened behind; square y 420..1500 (circle-crop safe). =================
window.thumbDraw = () => { const t = 2; reset(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); LIGHTS = [];
  cam(540, 1000, 1.0, 0, 0, t); lab(t); wallClock(960, 620, 90, 11.4); lamp(t, 60, 1500, 230, 560, 1); dof(7);
  narrator(540, 1420, 1.04, t, { talk: 0 });
  L(470, 1010, 700, C.warm, 1.1, .2); L(250, 640, 500, C.warm, .8, .2); L(900, 900, 600, '140,180,255', .35, .1); const k_ = keep(); lightPass('#2e2c38'); k_();
  bloom(); reset(); g.fillStyle = rg(540, 960, 260, 760, ['rgba(0,0,0,0)', 'rgba(4,3,6,.75)']); g.fillRect(0, 420, 1080, 1080);
  reset(); g.globalAlpha = .3; g.drawImage(HATCHTEX, 0, 0); reset(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .1; g.drawImage(TEX.paper, 0, 0, W, H); reset();
  g.fillStyle = '#000'; g.fillRect(0, 0, 1080, 420); g.fillRect(0, 1500, 1080, 420); };
