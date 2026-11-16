
// ---------- the laboratory, 1957: painted once to a texture, lit every frame ----------
function grain(x, y, w, h, n, col, vert = 0, seed = 0) { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.lineCap = 'round'; for (let i = 0; i < n; i++) { const a = hash(i * 3.3 + seed), b = hash(i * 7.1 + seed), l = (.15 + .5 * hash(i * 1.7 + seed)) * (vert ? h : w); g.strokeStyle = col.replace('A', (.05 + .16 * hash(i * 5.3 + seed)).toFixed(3)); g.lineWidth = 1 + 2 * hash(i + seed); g.beginPath();
  if (vert) { const px = x + a * w, py = y + b * h; g.moveTo(px, py); g.quadraticCurveTo(px + (hash(i) - .5) * 14, py + l / 2, px + (hash(i + 1) - .5) * 8, py + l); } else { const px = x + a * w, py = y + b * h; g.moveTo(px, py); g.quadraticCurveTo(px + l / 2, py + (hash(i) - .5) * 12, px + l, py + (hash(i + 1) - .5) * 6); } g.stroke(); } g.restore(); }
function bottle(x, yb, w, h, kind, liq, lvl, lbl) { g.save(); g.translate(x, yb); const nk = w * .28, sh = h * (kind === 2 ? .5 : .72);
  const P = () => { g.beginPath(); if (kind === 1) { g.moveTo(-nk, -h); g.lineTo(-nk, -sh); g.quadraticCurveTo(-w * .5, -sh * .9, -w * .5, -sh * .55); g.lineTo(-w * .5, -8); g.quadraticCurveTo(-w * .5, 0, -w * .5 + 8, 0); g.lineTo(w * .5 - 8, 0); g.quadraticCurveTo(w * .5, 0, w * .5, -8); g.lineTo(w * .5, -sh * .55); g.quadraticCurveTo(w * .5, -sh * .9, nk, -sh); g.lineTo(nk, -h); }
    else if (kind === 2) { g.moveTo(-nk, -h); g.lineTo(-nk, -sh); g.lineTo(-w * .62, -6); g.quadraticCurveTo(-w * .64, 0, -w * .56, 0); g.lineTo(w * .56, 0); g.quadraticCurveTo(w * .64, 0, w * .62, -6); g.lineTo(nk, -sh); g.lineTo(nk, -h); }
    else { g.moveTo(-w * .5, -h); g.lineTo(-w * .5, -6); g.quadraticCurveTo(-w * .5, 0, -w * .5 + 6, 0); g.lineTo(w * .5 - 6, 0); g.quadraticCurveTo(w * .5, 0, w * .5, -6); g.lineTo(w * .5, -h); } g.closePath(); };
  P(); g.fillStyle = 'rgba(150,180,170,.16)'; g.fill(); g.save(); P(); g.clip(); g.fillStyle = liq; g.fillRect(-w, -h * lvl, 2 * w, h); g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(-w, -h * lvl, 2 * w, 4);
  g.fillStyle = lg(-w * .5, 0, w * .5, 0, ['rgba(255,255,255,.3)', 'rgba(255,255,255,0)', 'rgba(0,0,0,.25)']); g.fillRect(-w, -h, 2 * w, h); g.fillStyle = 'rgba(255,245,220,.35)'; g.fillRect(-w * .36, -sh * .8, w * .09, sh * .6); g.restore();
  P(); g.strokeStyle = '#0e0c0a'; g.lineWidth = 3.5; g.lineJoin = 'round'; g.stroke();
  if (kind) { rr(-nk - 4, -h - 16, 2 * nk + 8, 22, 4); fs(kind === 1 ? '#7a5a3a' : '#3a342c', 3, '#0e0c0a'); } else { rr(-w * .5 - 5, -h - 12, w + 10, 16, 4); fs('#6a5e4a', 3, '#0e0c0a'); }
  if (lbl) { rr(-w * .34, -sh * .52, w * .68, sh * .3, 2); fs('#d8ccb0', 2, '#2a2014'); for (let k = 0; k < 3; k++) line([[-w * .26, -sh * .46 + k * sh * .08], [w * (.05 + .2 * hash(x + k)), -sh * .46 + k * sh * .08]], 2, 'rgba(40,28,16,.7)'); }
  g.restore(); }
function books(x, yb, n, seed) { let cx = x; for (let i = 0; i < n; i++) { const w = 30 + 26 * hash(i + seed), h = 150 + 70 * hash(i * 3 + seed), lean = i === n - 1 ? .14 : 0, c = ['#5a2a22', '#2a3a34', '#3a3020', '#40222a', '#28303e'][Math.floor(hash(i * 7 + seed) * 5)];
  g.save(); g.translate(cx, yb); g.rotate(lean); rr(0, -h, w, h, 3); fs(c, 3, '#0e0c0a'); g.fillStyle = 'rgba(210,180,110,.6)'; g.fillRect(3, -h + 18, w - 6, 5); g.fillRect(3, -h + 30, w - 6, 3); g.fillRect(3, -34, w - 6, 5); g.fillStyle = 'rgba(255,255,255,.07)'; g.fillRect(2, -h, 5, h); g.restore(); cx += w + 2; } }
function cageBox(x, yb, w, h) { g.save(); g.translate(x, yb); rr(0, -h, w, h, 4); g.fillStyle = 'rgba(10,8,6,.55)'; g.fill(); rr(-6, -14, w + 12, 14, 3); fs('#4a4238', 3, '#0e0c0a'); rr(-6, -h - 10, w + 12, 14, 3); fs('#4a4238', 3, '#0e0c0a');
  for (let i = 0; i <= 14; i++) line([[i * w / 14, -h], [i * w / 14, -12]], 3, '#8a8474'); line([[0, -h * .5], [w, -h * .5]], 3, '#8a8474'); line([[w * .4, -h - 10], [w * .5, -h - 40], [w * .6, -h - 10]], 4, '#8a8474');
  ell(w * .55, -40, 60, 30); g.fillStyle = '#2a2018'; g.fill(); ell(w * .82, -44, 22, 18); g.fill(); circ(w * .88, -48, 3, '#c0a070'); g.restore(); }
function microscope(x, yb, s) { g.save(); g.translate(x, yb); g.scale(s, s); const br = lg(-60, 0, 60, 0, ['#8a6a2a', '#d8b860', '#6a4c18']);
  rr(-90, -22, 180, 22, 8); fs('#1a1814', 4, '#0a0806'); rr(-70, -40, 110, 20, 4); fs('#24201a', 3, '#0a0806');
  g.beginPath(); g.moveTo(40, -30); g.quadraticCurveTo(100, -150, 30, -250); g.lineTo(8, -240); g.quadraticCurveTo(64, -150, 14, -40); g.closePath(); fs('#1e1a16', 4, '#0a0806');
  rr(-60, -120, 100, 12, 3); fs('#2e2a24', 3, '#0a0806'); g.save(); g.translate(0, -250); g.rotate(.35); rr(-20, -150, 40, 190, 6); g.fillStyle = br; g.fill(); g.strokeStyle = '#0a0806'; g.lineWidth = 4; g.stroke(); rr(-24, -170, 48, 26, 5); fs('#1a1814', 3, '#0a0806'); rr(-14, 40, 28, 40, 4); fs('#2a2620', 3, '#0a0806'); g.restore(); circ(52, -190, 22, '#2a2620'); circ(52, -190, 22, '#0a0806', 4); circ(52, -190, 8, '#c8a850'); g.restore(); }
const LAB = { ox: 260, oy: 300, w: 1600, h: 2600 };
const LABTEX = paint(mk(LAB.w, LAB.h), (w, h) => { g.translate(LAB.ox, LAB.oy);
  // plaster wall above, panelled wainscot below
  g.fillStyle = lg(0, -300, 0, 1500, ['#3a3a30', '#2e2c24', '#221f18']); g.fillRect(-260, -300, 1600, 1900);
  grain(-260, -300, 1600, 1500, 900, 'rgba(0,0,0,A)', 1, 3); grain(-260, -300, 1600, 1500, 300, 'rgba(255,240,200,A)', 0, 9);
  for (let i = 0; i < 26; i++) { const x = -260 + hash(i * 3.1) * 1600, y = -300 + hash(i * 5.7) * 1300; g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) g.lineTo(x + (hash(i + k) - .5) * 90, y + k * 30 + hash(i * k) * 20); g.stroke(); }
  g.fillStyle = lg(0, 1120, 0, 1500, ['#33261a', '#1e160e']); g.fillRect(-260, 1120, 1600, 400); grain(-260, 1120, 1600, 400, 700, 'rgba(0,0,0,A)', 1, 5); grain(-260, 1120, 1600, 400, 240, 'rgba(230,170,100,A)', 1, 8);
  for (let i = 0; i < 9; i++) { const x = -240 + i * 190; g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 5; g.strokeRect(x, 1170, 160, 300); g.strokeStyle = 'rgba(255,220,160,.1)'; g.lineWidth = 2; g.strokeRect(x + 5, 1175, 160, 300); }
  rr(-260, 1100, 1600, 30, 2); fs('#3e2e1e', 3, '#0e0a06'); g.fillStyle = 'rgba(255,220,160,.14)'; g.fillRect(-260, 1102, 1600, 5);
  // a framed plate: the anatomy of a rat, in ink
  g.save(); g.translate(820, 160); g.rotate(.012); rr(-150, -190, 300, 380, 4); fs('#2a1e12', 5, '#0a0806'); rr(-126, -166, 252, 332, 2); fs('#cdbf9e', 3, '#3a2a18'); g.save(); g.beginPath(); g.rect(-126, -166, 252, 332); g.clip(); grain(-126, -166, 252, 332, 120, 'rgba(90,60,20,A)', 0, 4);
  g.strokeStyle = 'rgba(40,24,10,.85)'; g.lineWidth = 2.5; g.lineCap = 'round'; g.beginPath(); g.ellipse(-10, -60, 70, 34, -.1, 0, TAU); g.stroke(); g.beginPath(); g.ellipse(64, -72, 26, 18, -.2, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(-78, -52); g.quadraticCurveTo(-120, -20, -100, 30); g.stroke();
  for (let k = 0; k < 9; k++) { g.beginPath(); g.moveTo(-50 + k * 11, -84 + Math.abs(k - 4) * 3); g.quadraticCurveTo(-56 + k * 11, -56, -48 + k * 11, -34); g.stroke(); } for (let k = 0; k < 5; k++) line([[-110 + (k % 2) * 6, 60 + k * 22], [20 + 70 * hash(k), 60 + k * 22]], 2, 'rgba(40,24,10,.6)'); g.font = '600 30px Caveat'; g.fillStyle = 'rgba(40,24,10,.9)'; g.textAlign = 'center'; g.fillText('Rattus norvegicus', 0, -120); g.restore(); g.restore();
  // shelves, brackets, and what a 1950s physiology lab keeps on them
  const shelf = (y) => { for (const bx of [-160, 420]) { path([[bx, y + 36], [bx, y + 120], [bx + 90, y + 36]]); g.closePath(); fs('#1c1610', 4, '#0a0806'); } rr(-260, y, 860, 38, 3); fs(lg(0, y, 0, y + 38, ['#5a4028', '#33241a']), 4, '#0a0806'); grain(-260, y, 860, 38, 60, 'rgba(0,0,0,A)', 0, y); g.fillStyle = 'rgba(255,220,160,.16)'; g.fillRect(-260, y + 2, 860, 4); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(-260, y + 38, 860, 26); };
  shelf(330); shelf(760);
  bottle(-190, 330, 96, 230, 1, 'rgba(120,60,30,.75)', .55, 1); bottle(-70, 330, 70, 170, 0, 'rgba(60,110,90,.6)', .7, 1); bottle(40, 330, 120, 200, 2, 'rgba(150,120,40,.6)', .35, 0); books(130, 330, 5, 2); microscope(470, 330, .82);
  cageBox(-220, 760, 300, 210); bottle(140, 760, 84, 250, 1, 'rgba(40,70,110,.6)', .62, 1); bottle(250, 760, 110, 150, 0, 'rgba(170,150,120,.35)', .8, 1); bottle(370, 760, 66, 210, 1, 'rgba(110,40,40,.65)', .4, 0); books(440, 760, 3, 7);
  // the bench: thick top, apron, a drawer with a brass pull
  g.fillStyle = lg(0, 1440, 0, 1640, ['#6a4a2c', '#4a321e']); path([[-260, 1470], [1340, 1470], [1340, 1650], [-260, 1650]]); g.closePath(); g.fill(); grain(-260, 1470, 1600, 180, 520, 'rgba(0,0,0,A)', 0, 11); grain(-260, 1470, 1600, 180, 200, 'rgba(255,200,130,A)', 0, 13);
  for (let i = 0; i < 5; i++) { ell(hash(i * 3) * 1300 - 200, 1510 + hash(i * 5) * 110, 34 + 30 * hash(i), 9 + 6 * hash(i)); g.strokeStyle = 'rgba(0,0,0,.22)'; g.lineWidth = 3; g.stroke(); }
  g.fillStyle = 'rgba(255,225,170,.2)'; g.fillRect(-260, 1470, 1600, 5); rr(-260, 1650, 1600, 36, 0); fs(lg(0, 1650, 0, 1686, ['#3a2818', '#241810']), 0); g.fillStyle = 'rgba(255,220,160,.2)'; g.fillRect(-260, 1650, 1600, 4);
  g.fillStyle = lg(0, 1686, 0, 2300, ['#2c2016', '#140e08']); g.fillRect(-260, 1686, 1600, 620); grain(-260, 1686, 1600, 620, 600, 'rgba(0,0,0,A)', 0, 17); grain(-260, 1686, 1600, 620, 160, 'rgba(230,170,100,A)', 0, 19);
  g.strokeStyle = 'rgba(0,0,0,.7)'; g.lineWidth = 6; g.strokeRect(240, 1730, 600, 230); g.strokeStyle = 'rgba(255,220,160,.1)'; g.lineWidth = 2; g.strokeRect(246, 1736, 600, 230);
  rr(470, 1826, 140, 20, 10); fs(lg(0, 1826, 0, 1846, ['#d8b860', '#7a5a1c']), 4, '#0a0806'); circ(480, 1836, 12, '#b89440'); circ(600, 1836, 12, '#b89440'); circ(480, 1836, 12, '#0a0806', 3); circ(600, 1836, 12, '#0a0806', 3);
});
function lab(t) { g.drawImage(LABTEX, -LAB.ox, -LAB.oy); }
// a wall clock whose hands can be driven fast for the long swim
function wallClock(x, y, r, hrs) { g.save(); g.translate(x, y); circ(6, 10, r + 12, 'rgba(0,0,0,.4)'); circ(0, 0, r + 12, lg(-r, -r, r, r, ['#6a4a22', '#2e1e0e'])); circ(0, 0, r + 12, '#0a0806', 4); circ(0, 0, r, '#d6caae'); circ(0, 0, r, '#1a120a', 3);
  for (let k = 0; k < 60; k++) { const a = k / 60 * TAU, l = k % 5 ? .93 : .84; line([[Math.cos(a) * r * l, Math.sin(a) * r * l], [Math.cos(a) * r * .97, Math.sin(a) * r * .97]], k % 5 ? 1.5 : 4, '#1a120a'); }
  g.font = `${r * .22}px Anton`; g.fillStyle = '#1a120a'; g.textAlign = 'center'; g.textBaseline = 'middle'; [12, 3, 6, 9].forEach((n, i) => g.fillText(n, Math.sin(i * TAU / 4) * r * .66, -Math.cos(i * TAU / 4) * r * .66 + 2));
  const ah = hrs / 12 * TAU - Math.PI / 2, am = (hrs % 1) * TAU - Math.PI / 2; line([[0, 0], [Math.cos(ah) * r * .48, Math.sin(ah) * r * .48]], 8, '#140c06'); line([[0, 0], [Math.cos(am) * r * .76, Math.sin(am) * r * .76]], 5, '#140c06'); circ(0, 0, 8, '#8a2a1c');
  g.globalCompositeOperation = 'screen'; g.beginPath(); g.arc(0, 0, r * .9, -2.4, -1.2); g.strokeStyle = 'rgba(255,245,220,.3)'; g.lineWidth = r * .1; g.stroke(); g.restore(); }
// a brass desk lamp reaching in from the left, with a visible cone of light
function lamp(t, bx, by, hx, hy, on = 1) { const f = flick(t) * on, el = [bx + 40, (by + hy) / 2 - 120];
  ell(bx, by, 100, 22); fs(lg(bx - 100, 0, bx + 100, 0, ['#5a4216', '#c8a850', '#4a340e']), 4, '#0a0806'); rr(bx - 14, by - 40, 28, 40, 4); fs('#8a6a2a', 3, '#0a0806');
  line([[bx, by - 36], el, [hx - 60, hy - 60]], 20, '#0a0806'); line([[bx, by - 36], el, [hx - 60, hy - 60]], 12, '#a8843a'); line([[bx - 3, by - 36], [el[0] - 3, el[1]], [hx - 63, hy - 62]], 3, 'rgba(255,240,190,.5)'); circ(el[0], el[1], 16, '#c8a850'); circ(el[0], el[1], 16, '#0a0806', 4);
  g.save(); g.translate(hx, hy); g.rotate(.5);
  if (f > .05) { g.save(); g.globalCompositeOperation = 'screen'; g.beginPath(); g.moveTo(-70, 40); g.lineTo(-560, 1500); g.lineTo(760, 1500); g.lineTo(70, 40); g.closePath(); g.fillStyle = lg(0, 40, 0, 1400, [`rgba(255,220,150,${.3 * f})`, `rgba(255,220,150,${.07 * f})`, 'rgba(255,220,150,0)']); g.fill(); g.restore(); }
  g.beginPath(); g.moveTo(-40, -70); g.quadraticCurveTo(-120, -20, -130, 46); g.lineTo(130, 46); g.quadraticCurveTo(120, -20, 40, -70); g.closePath(); g.fillStyle = lg(-130, 0, 130, 0, ['#1e3a30', '#3e6a58', '#16281f']); g.fill(); g.strokeStyle = '#0a0806'; g.lineWidth = 5; g.stroke();
  rr(-34, -96, 68, 30, 8); fs('#a8843a', 4, '#0a0806'); ell(0, 46, 130, 20); g.fillStyle = `rgba(255,236,190,${.25 + .75 * f})`; g.fill(); g.strokeStyle = '#0a0806'; g.lineWidth = 4; g.stroke(); if (f > .05) { glow(0, 60, 260, '255,220,150', .5 * f); circ(0, 54, 26, `rgba(255,250,230,${f})`); }
  g.globalCompositeOperation = 'screen'; g.beginPath(); g.moveTo(-60, -40); g.quadraticCurveTo(-100, -4, -104, 30); g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 8; g.lineCap = 'round'; g.stroke(); g.restore(); }
function stopwatch(x, y, r, secs, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0); const br = lg(-r, -r, r, r, ['#f0d890', '#b08a30', '#5a3e10', '#c8a850']);
  cshadow(8, r * .95, r * 1.1, r * .22, .5); g.strokeStyle = '#0a0806'; g.lineWidth = 5; g.beginPath(); g.arc(0, -r * 1.42, r * .2, 0, TAU); g.stroke(); g.strokeStyle = '#c8a850'; g.lineWidth = r * .07; g.stroke();
  rr(-r * .13, -r * 1.3, r * .26, r * .3, 4); fs(br, 4, '#0a0806'); for (let k = 0; k < 5; k++) line([[-r * .11 + k * r * .055, -r * 1.28], [-r * .11 + k * r * .055, -r * 1.06]], 2, 'rgba(0,0,0,.4)');
  circ(0, 0, r * 1.08, br); circ(0, 0, r * 1.08, '#0a0806', 5); circ(0, 0, r * .95, '#3a2a10', 3); circ(0, 0, r * .93, rg(-r * .2, -r * .3, 0, r * 1.2, ['#f4ecd6', '#d8ccae']));
  for (let k = 0; k < 60; k++) { const a = k / 60 * TAU - Math.PI / 2, l = k % 5 ? .86 : .78; line([[Math.cos(a) * r * l, Math.sin(a) * r * l], [Math.cos(a) * r * .9, Math.sin(a) * r * .9]], k % 5 ? Math.max(1, r * .012) : Math.max(2, r * .03), '#1a120a'); }
  g.font = `${r * .17}px Anton`; g.fillStyle = '#1a120a'; g.textAlign = 'center'; g.textBaseline = 'middle'; [60, 15, 30, 45].forEach((n, i) => g.fillText(n, Math.sin(i * TAU / 4) * r * .62, -Math.cos(i * TAU / 4) * r * .62 + 2));
  circ(0, r * .34, r * .2, '#1a120a', Math.max(1.5, r * .015)); const am = secs / 60 / 30 * TAU - Math.PI / 2; line([[0, r * .34], [Math.cos(am) * r * .16, r * .34 + Math.sin(am) * r * .16]], Math.max(2, r * .02), '#1a120a');
  const a = secs / 60 * TAU - Math.PI / 2; line([[-Math.cos(a) * r * .2, -Math.sin(a) * r * .2], [Math.cos(a) * r * .84, Math.sin(a) * r * .84]], Math.max(2.5, r * .03), '#9a1c14'); circ(0, 0, r * .06, '#1a120a'); circ(0, 0, r * .025, '#c8a850');
  g.globalCompositeOperation = 'screen'; g.beginPath(); g.arc(0, 0, r * .8, -2.5, -1.1); g.strokeStyle = 'rgba(255,250,235,.35)'; g.lineWidth = r * .12; g.lineCap = 'round'; g.stroke(); g.restore(); }
function clipboard(x, y, s, t, rows = 3, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || -.1); g.scale(s, s); cshadow(10, 16, 190, 40, .5); rr(-160, -210, 320, 420, 10); fs('#5a3c20', 5, '#0a0806'); rr(-140, -186, 280, 380, 3); fs('#e2d8be', 3, '#3a2a18'); rr(-56, -230, 112, 50, 8); fs(lg(0, -230, 0, -180, ['#d8d8d0', '#7a7a74']), 4, '#0a0806');
  g.strokeStyle = 'rgba(60,90,130,.35)'; g.lineWidth = 2; g.beginPath(); for (let k = 0; k < 9; k++) { g.moveTo(-126, -120 + k * 36); g.lineTo(126, -120 + k * 36); } g.stroke();
  g.font = '600 40px Caveat'; g.fillStyle = '#1e1a2a'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillText('Eksperimento', -122, -134); g.font = '600 34px Caveat'; const L_ = o.lines || ['Grupo 1 —', 'tubig: 35°C', 'oras:']; L_.slice(0, rows).forEach((s_, i) => g.fillText(s_, -122, -90 + i * 36));
  if (o.tally) for (let k = 0; k < o.tally; k++) { const bx = -118 + Math.floor(k / 5) * 60 + (k % 5) * 9; if (k % 5 === 4) line([[bx - 42, 66], [bx - 2, 30]], 3, '#1e1a2a'); else line([[bx, 30], [bx + 1, 66]], 3, '#1e1a2a'); }
  g.save(); g.translate(150, 120); g.rotate(-.9); rr(-150, -9, 300, 18, 4); fs('#d8a830', 3, '#0a0806'); path([[150, -9], [186, 0], [150, 9]]); g.closePath(); fs('#e8d0a8', 3, '#0a0806'); path([[174, -3], [186, 0], [174, 3]]); g.closePath(); fs('#1a1a1a'); rr(-150, -9, 26, 18, 4); fs('#c86a6a', 3, '#0a0806'); g.restore(); g.restore(); }

// ---------- a hand, drawn joint by joint ----------
const SKH = { hi: '#f0d0ae', mid: '#d6ab86', lo: '#a2755a', ink: '#2a160e', nail: '#eccfc2' };
function seg3(a, b, w0, w1, o = {}) { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d, lx = o.lx === undefined ? -1 : o.lx;
  const P = () => { g.beginPath(); g.moveTo(a[0] + nx * w0 / 2, a[1] + ny * w0 / 2); g.lineTo(b[0] + nx * w1 / 2, b[1] + ny * w1 / 2); g.arc(b[0], b[1], w1 / 2, Math.atan2(ny, nx), Math.atan2(-ny, -nx), true); g.lineTo(a[0] - nx * w0 / 2, a[1] - ny * w0 / 2); g.arc(a[0], a[1], w0 / 2, Math.atan2(-ny, -nx), Math.atan2(ny, nx), true); g.closePath(); };
  P(); g.fillStyle = lg(a[0] + nx * w0 * .5 * lx, a[1] + ny * w0 * .5 * lx, a[0] - nx * w0 * .5 * lx, a[1] - ny * w0 * .5 * lx, o.far ? ['#b08462', '#8a6248', '#5e4030'] : [SKH.hi, SKH.mid, SKH.lo]); g.fill(); g.strokeStyle = SKH.ink; g.lineWidth = o.ol || 3.5; g.lineJoin = 'round'; g.stroke(); }
function chaikin(P, n = 2) { for (let k = 0; k < n; k++) { const Q = [P[0]]; for (let i = 0; i < P.length - 1; i++) { Q.push([P[i][0] * .75 + P[i + 1][0] * .25, P[i][1] * .75 + P[i + 1][1] * .25], [P[i][0] * .25 + P[i + 1][0] * .75, P[i][1] * .25 + P[i + 1][1] * .75]); } Q.push(P[P.length - 1]); P = Q; } return P; }
// one finger as a single smooth tapered form: bones set the bend, the skin is one outline with creases at the joints
function finger(base, ang, lens, bends, w, o = {}) { let p = base, a = ang; const J = [base], A = []; for (let i = 0; i < lens.length; i++) { a += bends[i]; A.push(a); p = [p[0] + Math.cos(a) * lens[i], p[1] + Math.sin(a) * lens[i]]; J.push(p); }
  const tot = lens.reduce((s_, v) => s_ + v, 0), C_ = chaikin(J, 3), n = C_.length, D = [0]; for (let i = 1; i < n; i++) D.push(D[i - 1] + Math.hypot(C_[i][0] - C_[i - 1][0], C_[i][1] - C_[i - 1][1]));
  const len = D[n - 1], uj = []; let acc = 0; for (let i = 0; i < lens.length - 1; i++) { acc += lens[i]; uj.push(acc / tot); }
  const W_ = u => { let v = w * (1 - .3 * u); for (const q of uj) v += w * .07 * Math.exp(-Math.pow((u - q) / .07, 2)); return v; };
  const Lf = [], Rt = [], N_ = i => { const a_ = C_[Math.max(0, i - 1)], b_ = C_[Math.min(n - 1, i + 1)], d = Math.hypot(b_[0] - a_[0], b_[1] - a_[1]) || 1; return [-(b_[1] - a_[1]) / d, (b_[0] - a_[0]) / d]; };
  for (let i = 0; i < n; i++) { const [nx, ny] = N_(i), ww = W_(D[i] / len) / 2; Lf.push([C_[i][0] + nx * ww, C_[i][1] + ny * ww]); Rt.unshift([C_[i][0] - nx * ww, C_[i][1] - ny * ww]); }
  const tip = C_[n - 1], [tnx, tny] = N_(n - 1), tw = W_(1) / 2, ta = Math.atan2(tny, tnx), lx = o.lx === undefined ? -1 : o.lx, pal = o.far ? ['#b88c6a', '#8e664c', '#5e4030'] : [SKH.hi, SKH.mid, SKH.lo];
  const P = () => { g.beginPath(); Lf.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.arc(tip[0], tip[1], tw, ta, ta - Math.PI, true); Rt.forEach(q => g.lineTo(q[0], q[1])); g.closePath(); };
  P(); g.fillStyle = pal[1]; g.fill(); g.save(); P(); g.clip(); g.lineCap = 'round'; g.lineJoin = 'round';
  const off = (k, col, lw) => { g.beginPath(); for (let i = 0; i < n; i++) { const [nx, ny] = N_(i), ww = W_(D[i] / len) * k * -lx; i ? g.lineTo(C_[i][0] + nx * ww, C_[i][1] + ny * ww) : g.moveTo(C_[i][0] + nx * ww, C_[i][1] + ny * ww); } g.strokeStyle = col; g.lineWidth = lw; g.stroke(); };
  off(-.42, pal[2], w * .42); off(-.26, 'rgba(120,70,48,.25)', w * .3); off(.3, pal[0], w * .34); off(.36, 'rgba(255,244,228,.35)', w * .1); g.restore();
  P(); g.strokeStyle = SKH.ink; g.lineWidth = o.ol || 3.5; g.lineJoin = 'round'; g.stroke();
  g.strokeStyle = 'rgba(70,36,22,.55)'; g.lineWidth = Math.max(1.5, w * .035); g.lineCap = 'round';
  for (let j = 0; j < J.length - 1; j++) { if (j === 0 && !o.knuckle) continue; const q = J[j], aa = (j ? (A[j - 1] + A[j]) / 2 : A[0]) + Math.PI / 2, ww = w * (1 - .3 * (j ? uj[j - 1] : 0)); for (let k = -1; k <= 1; k++) { const cx_ = q[0] + Math.cos(aa - Math.PI / 2) * k * ww * .1, cy_ = q[1] + Math.sin(aa - Math.PI / 2) * k * ww * .1; g.beginPath(); g.moveTo(cx_ + Math.cos(aa) * ww * .36, cy_ + Math.sin(aa) * ww * .36); g.quadraticCurveTo(cx_ + Math.cos(aa - Math.PI / 2) * ww * .06 * (k || 1), cy_ + Math.sin(aa - Math.PI / 2) * ww * .06 * (k || 1), cx_ - Math.cos(aa) * ww * (o.nail ? .36 : .1), cy_ - Math.sin(aa) * ww * (o.nail ? .36 : .1)); g.stroke(); } }
  if (o.nail) { const d = A[A.length - 1], ww = W_(.92); g.save(); g.translate(tip[0], tip[1]); g.rotate(d); rr(-ww * .7, -ww * .3, ww * .86, ww * .6, ww * .24); g.fillStyle = lg(0, -ww * .3, 0, ww * .3, ['#f6e2d8', SKH.nail, '#c8a294']); g.fill(); g.strokeStyle = 'rgba(70,36,22,.65)'; g.lineWidth = Math.max(1.5, ww * .05); g.stroke(); line([[-ww * .56, -ww * .12], [-ww * .06, -ww * .14]], Math.max(1.5, ww * .06), 'rgba(255,255,255,.6)'); g.restore(); }
  return J; }
function sleeve(x0, y0, x1, y1, w, o = {}) { const dx = x1 - x0, dy = y1 - y0, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx); g.save(); g.translate(x0, y0); g.rotate(a);
  rr(0, -w / 2, d, w, 8); g.fillStyle = lg(0, -w / 2, 0, w / 2, ['#f2ede0', '#d8d0bc', '#9a927e']); g.fill(); g.strokeStyle = '#1a140e'; g.lineWidth = 4; g.stroke();
  g.save(); rr(0, -w / 2, d, w, 8); g.clip(); g.strokeStyle = 'rgba(60,50,36,.5)'; g.lineWidth = 3; g.lineCap = 'round'; for (let k = 0; k < 7; k++) { const fx = d * (.08 + k * .13); g.beginPath(); g.moveTo(fx, -w * .5); g.quadraticCurveTo(fx + w * .22 * (k % 2 ? 1 : -1), 0, fx + w * .1, w * .5); g.stroke(); } hatch(0, w * .1, d, w * .5, 9, .5, 'rgba(60,50,36,.28)', 2); g.restore();
  rr(d - w * .22, -w * .56, w * .22, w * 1.12, 6); fs(lg(0, -w / 2, 0, w / 2, ['#fbf7ee', '#e2dac8', '#a8a08c']), 4, '#1a140e'); circ(d - w * .11, w * .3, w * .035, '#5a5446'); g.restore(); }
// back of the right hand hanging from a sleeve, fingers down; curl 0 = open, 1 = closed around something
function handDown(x, y, u, o = {}) { const curl = o.curl || 0, rot = o.rot || 0; g.save(); g.translate(x, y); g.rotate(rot);
  if (o.sleeve !== false) sleeve(0, -u * 2.6, 0, -u * .1, u * .6);
  // thumb first: it sits behind the palm edge
  finger([-u * .17, u * .12], Math.PI / 2 + .8 - curl * .4, [u * .25, u * .21], [0, -.35 - curl * .5], u * .16, { nail: 1 });
  const P = () => { g.beginPath(); g.moveTo(-u * .16, -u * .2); g.bezierCurveTo(-u * .2, u * .02, -u * .29, u * .2, -u * .25, u * .46); g.quadraticCurveTo(0, u * .56, u * .245, u * .43); g.bezierCurveTo(u * .26, u * .2, u * .17, u * .02, u * .16, -u * .2); g.closePath(); };
  P(); g.fillStyle = lg(-u * .26, 0, u * .25, 0, [SKH.hi, SKH.mid, SKH.lo]); g.fill(); g.strokeStyle = SKH.ink; g.lineWidth = 4; g.lineJoin = 'round'; g.stroke();
  g.save(); P(); g.clip(); g.strokeStyle = 'rgba(120,76,54,.4)'; g.lineWidth = Math.max(2, u * .012); g.lineCap = 'round'; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(-u * .06 + k * u * .035, u * .0); g.quadraticCurveTo(-u * .12 + k * u * .09, u * .26, -u * .17 + k * u * .123, u * .46); g.stroke(); }
  g.strokeStyle = 'rgba(90,110,130,.22)'; g.lineWidth = u * .016; g.beginPath(); g.moveTo(u * .04, u * .08); g.quadraticCurveTo(u * .12, u * .2, u * .06, u * .34); g.moveTo(u * .07, u * .22); g.quadraticCurveTo(u * .15, u * .28, u * .16, u * .38); g.stroke();
  g.strokeStyle = 'rgba(90,50,34,.4)'; g.lineWidth = Math.max(1.5, u * .008); for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(-u * .14, -u * .1 + k * u * .025); g.quadraticCurveTo(0, -u * .07 + k * u * .025, u * .14, -u * .1 + k * u * .025); g.stroke(); }
  hatch(u * .04, 0, u * .26, u * .5, Math.max(6, u * .026), .9, 'rgba(90,50,34,.3)', 2); g.restore();
  // four fingers, little to index; each bends more as the hand closes
  const F = [[u * .185, u * .4, u * .36, .13, u * .105], [u * .07, u * .46, u * .46, .04, u * .122], [-u * .05, u * .48, u * .5, -.02, u * .128], [-u * .17, u * .45, u * .45, -.1, u * .124]];
  F.forEach(([fx, fy, L, sp, w], i) => { const k = 1 - curl * (.5 + i * .03); finger([fx, fy], Math.PI / 2 + sp, [L * .44 * k, L * .31 * k, L * .25 * k], [0, sp * .4, sp * .4], w, { nail: curl < .8, knuckle: 1 }); ell(fx, fy, w * .46, w * .3); g.fillStyle = 'rgba(255,236,214,.45)'; g.fill(); });
  g.restore(); }
// an open palm seen from the side, coming in from the left: something small can rest in it
function handPalm(x, y, u, o = {}) { const cup = o.cup === undefined ? .5 : o.cup; g.save(); g.translate(x, y); g.rotate(o.rot || 0);
  if (o.layer !== 'front') { if (o.sleeve !== false) sleeve(-u * 2.8, u * .1, -u * .58, u * .09, u * .6);
    for (let i = 3; i >= 1; i--) finger([u * .34, u * .02 - i * u * .042], -.04 - i * .015, [u * (.25 - i * .012), u * .19, u * .15], [0, -.16 - cup * .3, -.2 - cup * .4], u * .12, { far: 1, lx: -1 });
    const P = () => { g.beginPath(); g.moveTo(-u * .66, -u * .07); g.bezierCurveTo(-u * .4, -u * .1, -u * .1, -u * .15, u * .36, -u * .08); g.quadraticCurveTo(u * .46, u * .04, u * .38, u * .15); g.bezierCurveTo(u * .2, u * .26, -u * .1, u * .34, -u * .34, u * .27); g.quadraticCurveTo(-u * .5, u * .24, -u * .66, u * .25); g.closePath(); };
    P(); g.fillStyle = lg(0, -u * .14, 0, u * .3, [SKH.hi, SKH.mid, SKH.lo]); g.fill(); g.strokeStyle = SKH.ink; g.lineWidth = 4; g.lineJoin = 'round'; g.stroke();
    g.save(); P(); g.clip(); g.strokeStyle = 'rgba(110,60,42,.5)'; g.lineWidth = Math.max(2, u * .012); g.lineCap = 'round'; g.beginPath(); g.moveTo(-u * .28, -u * .08); g.quadraticCurveTo(-u * .02, u * .05, u * .3, -u * .03); g.moveTo(-u * .2, u * .0); g.quadraticCurveTo(u * .05, u * .13, u * .34, u * .05); g.moveTo(-u * .4, -u * .04); g.quadraticCurveTo(-u * .36, u * .1, -u * .42, u * .24); g.stroke(); hatch(-u * .7, u * .12, u * .45, u * .34, Math.max(6, u * .026), .3, 'rgba(90,50,34,.38)', 2); g.restore(); }
  if (o.layer !== 'back') { finger([u * .35, u * .08], .05, [u * .27, u * .2, u * .16], [0, -.18 - cup * .34, -.24 - cup * .44], u * .135, { lx: -1 });
    finger([-u * .22, -u * .0], -.55 + cup * .15, [u * .24, u * .2], [0, .3 + cup * .25], u * .16, { lx: -1 }); }
  g.restore(); }
