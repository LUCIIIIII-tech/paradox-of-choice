// ================= 3AM, part 2: more shots. The apartment block lighting up at 3, the doorway with the shadow, worries floating over the sleeper, sound rings, the breathing blanket. =================
// a cut inside a shot: a quick dark flash so sub-shots read as cuts
function amCut(t, t0) { const d = t - t0; if (d < 0 || d > .18) return; reset(); g.fillStyle = `rgba(0,0,0,${.7 * (1 - d / .18)})`; g.fillRect(0, 0, W, H); }
// an apartment block at night: windows go on one by one as it turns three
function amBuilding(t, k) { g.fillStyle = lg(0, -400, 0, 2400, ['#0a0e1a', '#141a2a', '#06080e']); g.fillRect(-400, -400, 1900, 2800);
  for (let i = 0; i < 60; i++) circ(hash(i) * 1080, hash(i * 3) * 500, 1.5 + hash(i * 5) * 1.5, `rgba(230,235,255,${.3 + .5 * hash(i * 7)})`);   // stars
  circ(860, 260, 70, 'rgba(230,236,255,.9)'); L(860, 260, 500, '170,190,255', .8, .3); L(540, 1100, 1300, '130,150,210', .75, .1);   // moon
  rr(140, 420, 800, 1700, 6); g.fillStyle = lg(140, 0, 940, 0, ['#2a2e3a', '#1c1f28', '#12141a']); g.fill(); g.strokeStyle = '#05060a'; g.lineWidth = 6; g.stroke(); g.save(); rr(140, 420, 800, 1700, 6); g.clip(); grain(140, 420, 800, 1700, 1500, 'rgba(0,0,0,A)', 1, 7); g.restore();
  for (let r = 0; r < 12; r++) for (let c = 0; c < 6; c++) { const x = 190 + c * 126, y = 480 + r * 134, on = hash(r * 7.1 + c * 3.3) < k; rr(x, y, 86, 92, 4); g.fillStyle = on ? lg(0, y, 0, y + 92, ['#ffcf7a', '#e8913a']) : '#0a0c12'; g.fill(); g.strokeStyle = '#05060a'; g.lineWidth = 4; g.stroke();
    if (on) { L(x + 43, y + 46, 160, '255,190,100', .7, .25); g.fillStyle = 'rgba(0,0,0,.55)'; if (hash(r + c * 9) > .6) { g.beginPath(); g.ellipse(x + 30 + 30 * hash(r * c), y + 70, 12, 22, 0, 0, TAU); g.fill(); } }
    line([[x, y + 46], [x + 86, y + 46]], 3, '#05060a'); line([[x + 43, y], [x + 43, y + 92]], 3, '#05060a'); } }
// the bedroom door ajar: frame, the door slab swung in, darkness beyond, the shadow standing in it
function amDoor(t, k) { g.fillStyle = lg(0, -400, 0, 2400, ['#1e1c26', '#14121a']); g.fillRect(-400, -400, 1900, 2800); grain(-400, -400, 1900, 2800, 1600, 'rgba(0,0,0,A)', 1, 9);
  rr(300, 300, 480, 1400, 6); g.fillStyle = '#020204'; g.fill(); amShadow(540, 1700, 1.25, t, k);
  woodPiece(260, 260, 40, 1460, 1, 3); woodPiece(780, 260, 40, 1460, 1, 5); woodPiece(260, 240, 560, 40, 0, 7); g.strokeStyle = '#0a0806'; g.lineWidth = 5; g.strokeRect(260, 240, 560, 1480);
  g.save(); g.beginPath(); g.moveTo(780, 300); g.lineTo(980, 200); g.lineTo(980, 1860); g.lineTo(780, 1700); g.closePath(); g.fillStyle = lg(780, 0, 980, 0, ['#3a2a1c', '#5a4028']); g.fill(); g.clip(); grain(780, 200, 200, 1660, 300, 'rgba(0,0,0,A)', 1, 11); g.restore(); g.strokeStyle = '#0a0806'; g.lineWidth = 5; g.beginPath(); g.moveTo(780, 300); g.lineTo(980, 200); g.lineTo(980, 1860); g.lineTo(780, 1700); g.closePath(); g.stroke();
  circ(810, 1000, 14, '#c8a850'); L(900, 700, 900, '150,170,230', .8, .12); L(300, 1900, 700, '255,190,120', .5, .1); woodPiece(-400, 1720, 1900, 700, 0, 13); g.fillStyle = 'rgba(160,180,255,.08)'; g.beginPath(); g.moveTo(300, 1720); g.lineTo(780, 1720); g.lineTo(1000, 2200); g.lineTo(80, 2200); g.closePath(); g.fill(); }
// worries floating above the sleeper, handwritten
function amWorries(t, t0) { const W_ = ['bayarin', 'trabaho bukas', 'bakit hindi siya nag-reply', 'deadline', 'utang', 'paano kung...'];
  W_.forEach((w, i) => { const a = sm(t, t0 + i * .35, t0 + i * .35 + .4); if (a <= 0) return; const x = 200 + hash(i * 3.1) * 680, y = 520 + hash(i * 5.7) * 360 - (t - t0) * 12; g.save(); g.globalAlpha = a * .9; g.translate(x, y); g.rotate((hash(i) - .5) * .2); g.font = '600 64px Caveat'; g.textAlign = 'center'; g.fillStyle = '#f2e6c8'; g.shadowColor = 'rgba(255,200,120,.6)'; g.shadowBlur = 16; g.fillText(w, 0, 0); g.restore(); }); }
// rings of sound spreading from a point
function amRings(x, y, t, t0, col = '220,230,255') { for (let i = 0; i < 4; i++) { const p = ((t - t0) * .9 + i * .25) % 1; if (t < t0) return; g.strokeStyle = `rgba(${col},${.6 * (1 - p)})`; g.lineWidth = 5; g.beginPath(); g.arc(x, y, 30 + p * 360, 0, TAU); g.stroke(); } }
