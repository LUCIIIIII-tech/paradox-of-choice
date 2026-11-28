// ================= DARK PSYCHE page cover, 1640x624. The narrator under the lamp in the blurred lab, the title beside him. Everything that matters sits in the middle 1110 px (what phones show). =================
window.thumbDraw = () => { const BW = 1640, BH = 624, t = 2;
  const B = paint(mk(BW, BH), (w, h) => {
    // the lab, soft
    g.save(); g.filter = 'blur(6px)'; g.drawImage(LABTEX, 0, 470, 1600, 640, -20, -10, BW + 40, BH + 20); g.restore();
    g.fillStyle = 'rgba(8,6,10,.45)'; g.fillRect(0, 0, w, h);
    // the lamp's pool on the left of him, falling off to dark
    g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = rg(420, 160, 20, 620, ['rgba(255,200,130,.42)', 'rgba(255,170,90,.12)', 'rgba(0,0,0,0)']); g.fillRect(0, 0, w, h); g.restore();
    // a wall clock on the far right, out of focus
    g.save(); g.filter = 'blur(3px)'; wallClock(1480, 150, 80, 11.4); g.restore();
    // smoke drifting up behind him
    g.save(); g.lineCap = 'round'; for (let i = 0; i < 7; i++) { g.strokeStyle = `rgba(220,215,225,${.06 + .02 * i})`; g.lineWidth = 6 + i * 4; g.beginPath(); for (let j = 0; j <= 40; j++) { const v = j / 40, y = 640 - v * 680, x = 820 + Math.sin(v * 6 + i * 1.4) * 60 * v + (i - 3) * 30; j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } g.restore();
    // the narrator, head and shoulders, left of centre
    narrator(500, 492, .68, t, { talk: 0 });
    // the title column, centred on x 1080
    const TX = 1020;
    g.save(); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '118px Anton'; g.lineJoin = 'round'; g.lineWidth = 16; g.strokeStyle = 'rgba(0,0,0,.85)'; g.shadowColor = 'rgba(0,0,0,.9)'; g.shadowBlur = 30; g.strokeText('DARK PSYCHE', TX, 262); g.shadowBlur = 0;
    const tg = g.createLinearGradient(0, 190, 0, 330); tg.addColorStop(0, '#fff6e2'); tg.addColorStop(1, '#d8c8a4'); g.fillStyle = tg; g.fillText('DARK PSYCHE', TX, 262);
    g.fillStyle = '#c8202a'; g.fillRect(TX - 220, 340, 440, 5);
    g.font = '38px Anton'; g.lineWidth = 8; g.strokeStyle = 'rgba(0,0,0,.85)'; g.strokeText('MGA KATOTOHANANG AYAW MONG MALAMAN', TX, 384); g.fillStyle = '#ffd040'; g.fillText('MGA KATOTOHANANG AYAW MONG MALAMAN', TX, 384);
    g.restore();
    // vignette and paper grain, like the reels
    g.fillStyle = rg(w / 2, h / 2, 300, 900, ['rgba(0,0,0,0)', 'rgba(0,0,0,.7)']); g.fillRect(0, 0, w, h);
    for (let i = 0; i < 6000; i++) circ(hash(i * 1.7) * w, hash(i * 3.1) * h, .7 + .8 * hash(i), `rgba(255,240,220,${.03 * hash(i * 5)})`);
  });
  const c = document.getElementById('c'); c.width = BW; c.height = BH; c.getContext('2d').drawImage(B, 0, 0); };
