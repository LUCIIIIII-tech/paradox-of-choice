// both figures on the blurred lab, 2160x1920: the man (left), the narrator (right)
window.thumbDraw = () => { const BW = 2160, BH = 1920, A = bodyFigure({ dress: 'briefs' }), N = bodyFigure({ dress: 'suit' });
  const B = paint(mk(BW, BH), (w, h) => { g.save(); g.filter = 'blur(7px)'; g.drawImage(LABTEX, 0, 200, 1600, 1422, -40, -40, BW + 80, BH + 80); g.restore(); g.fillStyle = 'rgba(8,6,10,.55)'; g.fillRect(0, 0, w, h);
    g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = rg(700, 500, 40, 1300, ['rgba(255,200,130,.35)', 'rgba(0,0,0,0)']); g.fillRect(0, 0, w, h); g.restore();
    for (const [C, cx] of [[A, 540], [N, 1620]]) { g.fillStyle = 'rgba(0,0,0,.55)'; g.beginPath(); g.ellipse(cx, 1890, 230, 26, 0, 0, TAU); g.fill(); g.drawImage(C, cx - 390, 30, 780, 1872); }
    g.fillStyle = rg(w / 2, h / 2, 600, 1400, ['rgba(0,0,0,0)', 'rgba(0,0,0,.6)']); g.fillRect(0, 0, w, h); });
  const c = document.getElementById('c'); c.width = BW; c.height = BH; c.getContext('2d').drawImage(B, 0, 0); };
