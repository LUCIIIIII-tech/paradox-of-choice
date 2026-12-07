// ================= lindol, part 0: shared bits from the bystander reel (right-rail icons, the wooden tabletop) =================
function railIcon(kind, t, t0, ty) { const u = t - t0; if (u < 0 || u > 3.2) return; reset(); const k = clamp(u / .5), out = 1 - sm(t, t0 + 2.7, t0 + 3.2), p = ss(clamp((u - .6) / .9)), x = lerp(CX, 980, p), y = lerp(860, ty, p), sc = lerp(1.5, .7, p) * back(k, 1.6);
  g.save(); g.globalAlpha = out; g.translate(x, y + Math.sin(u * 9) * 8 * (1 - p)); g.scale(sc, sc); glass(-90, -90, 180, 180, 40, '#ffd040', 4, '#ffd040'); g.strokeStyle = '#ffffff'; g.lineWidth = 10; g.lineJoin = 'round'; g.lineCap = 'round';
  if (kind === 'save') { g.beginPath(); g.moveTo(-34, -50); g.lineTo(34, -50); g.lineTo(34, 54); g.lineTo(0, 24); g.lineTo(-34, 54); g.closePath(); g.stroke(); }
  if (kind === 'comment') { g.beginPath(); g.ellipse(0, -6, 52, 42, 0, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(-24, 30); g.lineTo(-40, 56); g.lineTo(-2, 36); g.stroke(); }
  if (kind === 'share') { g.beginPath(); g.moveTo(-46, 40); g.quadraticCurveTo(-40, -20, 20, -20); g.lineTo(20, -46); g.lineTo(56, -6); g.lineTo(20, 32); g.lineTo(20, 6); g.quadraticCurveTo(-20, 6, -46, 40); g.stroke(); }
  g.restore();
  if (p > .95) { g.save(); g.globalAlpha = out * (.5 + .5 * Math.sin(u * 10)); g.strokeStyle = '#ffd040'; g.lineWidth = 6; g.beginPath(); g.arc(980, ty, 80 + 20 * Math.sin(u * 6), 0, TAU); g.stroke(); g.restore(); } }
function tableTop(y, seed = 3) { g.fillStyle = lg(0, y, 0, 2400, ['#5a3218', '#3a1e0c', '#1e0e06']); g.fillRect(-400, y, 1900, 2400 - y);
  for (let i = 0; i < 160; i++) { const yy = y + Math.pow(hash(i * 1.7 + seed), 1.6) * (2400 - y), a = .1 + .25 * hash(i * 3.3); g.strokeStyle = hash(i * 2.2) > .78 ? `rgba(255,200,140,${a * .5})` : `rgba(14,6,2,${a})`; g.lineWidth = 1 + 2.5 * hash(i * 4.4); g.beginPath(); for (let s = 0; s <= 30; s++) { const x = -400 + s * 64, d = Math.sin(s * .3 + i) * 4; s ? g.lineTo(x, yy + d) : g.moveTo(x, yy + d); } g.stroke(); }
  line([[-400, y], [1500, y]], 4, 'rgba(255,220,170,.3)'); }

