// ================= THE NARRATOR, full body: the same head and hat (NARC), a three-piece pinstripe suit to the knees, arms down with five-digit hands, trousers, polished shoes. narratorFull(x, y, s, t, {talk}) puts his feet at (x, y); s = 1 is 2300 px tall. =================
const NARFULL = paint(mk(1000, 2300), (w, h) => { const cx = 500;
  const wool = (P, x0, y0, x1, y1, k = 0) => { engrave(P, () => lineSet(Math.ceil((x1 - x0) / 9), i => along(40, v => [x0 + i * 9 + Math.sin(v * 3 + i) * 3, y0 + v * (y1 - y0)])), (x, y) => .45 + .35 * Math.pow(Math.abs(x - cx) / 330, 1.4) + .2 * Math.max(0, (x - cx) / 330) + k, { base: lg(x0, 0, x1, 0, ['#3c3c48', '#2a2a34', '#18181f']), ink: 'rgba(6,6,10,.55)', max: 3.2 }); felt(P, x0, y0, x1 - x0, y1 - y0, Math.round((x1 - x0) * (y1 - y0) / 60), x0 + y0);
    g.save(); g.clip(P); g.strokeStyle = 'rgba(210,210,225,.14)'; g.lineWidth = 1.5; for (let xx = x0 + 20; xx < x1; xx += 46) { g.beginPath(); g.moveTo(xx, y0); g.lineTo(xx + (xx - cx) * .04, y1); g.stroke(); } g.restore(); edge(P, 3.2); };
  // trousers: two legs, a crease down each, the break over the shoe
  for (const sd of [-1, 1]) { const P = SP([[cx + sd * 6, 1330], [cx + sd * 200, 1330], [cx + sd * 190, 1700], [cx + sd * 178, 2150], [cx + sd * 40, 2150], [cx + sd * 30, 1700]], 1);
    wool(P, cx + (sd > 0 ? 0 : -205), 1325, cx + (sd > 0 ? 205 : 0), 2155, .05); ink([[cx + sd * 110, 1360], [cx + sd * 108, 2140]], 2, 'rgba(210,210,225,.25)'); crv([cx + sd * 40, 2110], [cx + sd * 110, 2130], [cx + sd * 178, 2110], 2, 'rgba(0,0,0,.5)');
    // shoe: a polished oxford, toe toward the viewer
    const SH = SP([[cx + sd * 30, 2140], [cx + sd * 190, 2140], [cx + sd * 230, 2200], [cx + sd * 220, 2262], [cx + sd * 20, 2262], [cx + sd * 14, 2200]], 2);
    g.fillStyle = lg(0, 2140, 0, 2262, ['#2a1a12', '#140c08', '#060403']); g.fill(SH); g.save(); g.clip(SH); g.fillStyle = 'rgba(255,230,200,.25)'; g.beginPath(); g.ellipse(cx + sd * 110, 2200, 60, 14, 0, 0, TAU); g.fill(); for (let i = 0; i < 4; i++) ink([[cx + sd * (80 + i * 14), 2150], [cx + sd * (86 + i * 14), 2172]], 2, 'rgba(230,210,180,.5)'); g.restore(); edge(SH, 3); }
  // the jacket body: padded shoulders, the waist taken in, a little flare at the hips, a rounded hem
  const JB = SP([[130, 760], [250, 726], [380, 712], [440, 706], [500, 760], [560, 706], [620, 712], [750, 726], [870, 760], [800, 900], [790, 1060], [770, 1160], [800, 1300], [810, 1400], [700, 1446], [cx + 16, 1452], [cx - 16, 1452], [300, 1446], [190, 1400], [200, 1300], [230, 1160], [210, 1060], [200, 900]], 2);
  wool(JB, 125, 700, 875, 1456);
  // sleeves first (arms hang a little away from the body, a soft bend at the elbow), cuffs, hands
  for (const sd of [-1, 1]) { const X = v => sd > 0 ? 1000 - v : v;
    const S_ = SP([[X(118), 770], [X(96), 1000], [X(104), 1200], [X(128), 1372], [X(244), 1372], [X(232), 1200], [X(252), 1000], [X(290), 800]], 2);
    g.save(); g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 24; g.shadowOffsetX = -sd * 10; g.fillStyle = '#18181f'; g.fill(S_); g.restore(); wool(S_, Math.min(X(90), X(296)), 765, Math.max(X(90), X(296)), 1378, .12); crv([X(160), 960], [X(140), 1080], [X(170), 1180], 2.2, 'rgba(0,0,0,.5)'); crv([X(230), 1080], [X(210), 1110], [X(236), 1140], 2, 'rgba(0,0,0,.45)');
    rr(X(sd > 0 ? 246 : 126), 1366, 120, 28, 6); g.fillStyle = lg(0, 1366, 0, 1394, ['#efe8d8', '#c8c0aa']); g.fill(); g.strokeStyle = NAR.ink; g.lineWidth = 2.4; g.stroke();
    g.save(); if (sd > 0) { g.translate(X(186), 0); g.scale(-1, 1); g.translate(-X(186), 0); } ysHand(X(186), 1400, 250, 0, { rot: .05, curl: [.12, .18, .28, .36], thumbA: .4, sleeve: false }); g.restore(); }
  const V = SP([[cx - 75, 760], [cx + 75, 760], [cx + 40, 1080], [cx, 1110], [cx - 40, 1080]], 1); engrave(V, () => lineSet(40, i => along(10, v => [cx - 80 + v * 160, 760 + i * 9])), (x, y) => .3 + .3 * Math.abs(x - cx) / 75, { base: lg(0, 760, 0, 1110, ['#4a4452', '#2a2630']), ink: 'rgba(0,0,0,.5)', max: 3 }); edge(V, 2.6);
  const TB = SP([[cx - 18, 790], [cx + 18, 790], [cx + 34, 1040], [cx, 1076], [cx - 34, 1040]], 1); engrave(TB, () => lineSet(110, i => along(8, v => [cx - 40 + v * 80, 770 + i * 3 + v * 30])), (x, y) => ((Math.floor((y - (x - cx) * .7) / 22) % 2) ? .7 : .35), { base: lg(cx - 36, 0, cx + 36, 0, ['#9a2228', '#6a1218', '#3e080c']), ink: 'rgba(30,4,6,.55)', max: 3 }); edge(TB, 2.4);
  for (const sd of [-1, 1]) crv([cx + sd * 75, 760], [cx + sd * 50, 1000], [cx + sd * 16, 1452], 3, '#0a0a0e');
  for (const sd of [-1, 1]) { crv([cx + sd * 75, 760], [cx + sd * 170, 860], [cx + sd * 120, 1000], 2.6, '#0a0a0e'); }   // lapel roll
  for (const yy of [1170, 1290]) { circ(cx + 18, yy, 13, '#121216'); circ(cx + 18, yy, 13, 'rgba(200,200,210,.3)', 2); }
  for (const sd of [-1, 1]) { rr(cx + sd * 175 - 75, 1290, 150, 24, 4); g.fillStyle = 'rgba(0,0,0,.35)'; g.fill(); g.strokeStyle = 'rgba(210,210,225,.2)'; g.lineWidth = 2; g.stroke(); }
  rr(cx + 140, 920, 110, 18, 3); g.fillStyle = 'rgba(0,0,0,.35)'; g.fill(); g.fillStyle = '#d8d0bc'; g.beginPath(); g.moveTo(cx + 158, 922); g.lineTo(cx + 176, 892); g.lineTo(cx + 194, 920); g.lineTo(cx + 212, 896); g.lineTo(cx + 226, 922); g.closePath(); g.fill();
  // light over it all: warm from the upper left, cool rim on the right, the legs fading into the dark
  g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = rg(cx - 300, 800, 20, 1200, ['rgba(255,206,150,.24)', 'rgba(0,0,0,0)']); g.fillRect(0, 0, w, h); g.fillStyle = lg(cx + 200, 0, cx + 460, 0, ['rgba(120,170,255,0)', 'rgba(120,170,255,.14)']); g.fillRect(0, 0, w, h); g.fillStyle = lg(0, 1500, 0, 2300, ['rgba(0,0,0,0)', 'rgba(0,0,0,.5)']); g.fillRect(0, 0, w, h); g.restore();
});
function narratorFull(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); g.translate(-500, -2262); g.drawImage(NARFULL, 0, 0);
  g.save(); g.beginPath(); g.rect(0, 0, 1000, 790); g.clip(); narrator(500, 780, 1, t, o); g.restore(); g.restore(); }
