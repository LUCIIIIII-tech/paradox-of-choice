// ================= tuta, part 4: the dark versions: night porch, the glass at the bedside, flashback film, cork-board facts =================
function nightWash(a) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(40,46,90,${a})`; g.fillRect(-1000, -1000, 4000, 5000); g.restore(); }
// a bare porch bulb on a cord, moths circling
function porchBulb(x, y, t, a = 1) { line([[x, -500], [x, y - 40]], 4, '#1a1a1a'); rr(x - 16, y - 46, 32, 26, 4); fs('#3a3a3a', 3, INKC); ell(x, y, 30, 38); fs(rg(x, y - 6, 4, 40, ['#fffbe8', '#ffd890', '#e8a050']), 3, INKC); glow(x, y, 260, '255,210,140', .7 * a);
  for (let i = 0; i < 5; i++) { const an = t * (2 + i * .3) + i * 1.3, r = 60 + 30 * hash(i); circ(x + Math.cos(an) * r, y + Math.sin(an * 1.3) * r * .6, 3, 'rgba(240,230,200,.8)'); } L(x, y, 1100 * a, '255,200,130', a, .3); }
function nightYard(t, o = {}) { yardSet(t); nightWash(.82); porchBulb(o.bx || 380, o.by || 380, t, o.bulb === undefined ? 1 : o.bulb); }
// the flashback look: warm sepia, flicker, grain lines
function flashback(t, a = 1) { reset(); g.save(); g.globalCompositeOperation = 'color'; g.fillStyle = `rgba(170,120,60,${.55 * a})`; g.fillRect(0, 0, W, H); g.restore(); g.fillStyle = `rgba(255,240,210,${(.03 + .03 * Math.sin(t * 37)) * a})`; g.fillRect(0, 0, W, H);
  for (let k = 0; k < 4; k++) { const x = hash(k + Math.floor(t * 12)) * W; g.fillStyle = `rgba(30,20,10,${.25 * a})`; g.fillRect(x, 0, 2, H); } }
// the glass held at the bedside by an adult hand, for the close-up in bed
function bedsideGlass(x, y, s, t, k) { g.save(); g.translate(x, y); g.scale(s, s); const sh = Math.sin(t * 30) * 3 * k;
  clothTube([[-360, 220], [-220, 160], [-110, 70]], [80, 70, 60], ['#d8a882', '#b88a62', '#8a6040'], { folds: 0, hatch: .2 }); ell(-90, 50, 50, 60); fs('#c89a72', 3, INKC);
  const G_ = new Path2D(); G_.moveTo(-80, -140); G_.lineTo(80, -140); G_.lineTo(62, 110); G_.lineTo(-62, 110); G_.closePath(); g.fillStyle = 'rgba(210,235,245,.3)'; g.fill(G_); g.save(); g.clip(G_); const wl = -50 + Math.sin(t * 5) * 5 + sh; g.fillStyle = lg(0, wl, 0, 110, ['rgba(150,200,230,.7)', 'rgba(70,130,180,.85)']); g.beginPath(); g.moveTo(-90, wl); for (let xx = -90; xx <= 90; xx += 10) g.lineTo(xx, wl + Math.sin(xx * .08 + t * 9) * 4 * (1 + k * 2)); g.lineTo(90, 130); g.lineTo(-90, 130); g.closePath(); g.fill(); g.restore();
  g.strokeStyle = 'rgba(240,250,255,.85)'; g.lineWidth = 5; g.stroke(G_); line([[-52, -120], [-44, 80]], 6, 'rgba(255,255,255,.45)'); glow(30, -40, 80, '255,220,160', .5); g.restore(); }
// the sick child in bed, with the child's own skin tones
function kidBed(t, o = {}) { const os = IK.skin; IK.skin = KID.skin; const b = sickBed(t, o); IK.skin = os; return b; }
