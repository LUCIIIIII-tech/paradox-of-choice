
// ---------- overlays ----------
function bigCard(t, t0, top, bottom, col = YEL, glowc = 'rgba(255,170,80,1)') {
  const k = back(seg(t, t0, t0 + .3), 1.7); if (k <= 0) return; reset(); g.save(); g.translate(CX, 380); g.scale(k, k);
  glass(-470, -150, 940, 300, 44, 'rgba(255,255,255,.65)', 4, 'rgba(255,255,255,.45)');
  g.font = '86px Anton'; const s1 = Math.min(1, 840 / g.measureText(top).width); g.save(); g.translate(0, -44); g.scale(s1, s1); g.shadowColor = glowc; g.shadowBlur = 24; text(top, 0, 0, 86, col, 'Anton', 'center', 10); g.restore();
  g.font = '64px Anton'; const s2 = Math.min(1, 820 / g.measureText(bottom).width); g.save(); g.translate(0, 66); g.scale(s2, s2); text(bottom, 0, 0, 64, '#fff', 'Anton', 'center', 8); g.restore(); g.restore();
}
function bloom() { reset(); g.globalCompositeOperation = 'screen'; g.globalAlpha = .22; g.filter = 'blur(16px)'; g.drawImage(cv, 0, 0); reset(); }
function vignette(a = .55) { reset(); g.fillStyle = rg(CX, H * .45, H * .22, H * .78, ['rgba(0,0,0,0)', `rgba(4,2,2,${a})`]); g.fillRect(0, 0, W, H); }
// engraver's cross-hatching that only bites in the corners, where the plate is darkest
const HATCHTEX = paint(mk(W, H), (w, h) => { g.strokeStyle = 'rgba(8,5,4,.5)'; g.lineWidth = 1.6; for (const a of [.7, -.7]) { g.save(); g.translate(w / 2, h / 2); g.rotate(a); g.beginPath(); for (let y = -1400; y < 1400; y += 9) { g.moveTo(-1400, y); g.lineTo(1400, y); } g.stroke(); g.restore(); }
  g.globalCompositeOperation = 'destination-out'; g.fillStyle = rg(w / 2, h * .46, h * .2, h * .62, ['rgba(0,0,0,1)', 'rgba(0,0,0,0)']); g.fillRect(0, 0, w, h); });
const SHOTS = []; { const ls = TL.lines; for (let i = 0; i < ls.length; i++) {
  const end = i < ls.length - 1 ? ls[i + 1].t0 : TL.dur;
  if (i && ls[i].shot === ls[i - 1].shot) { SHOTS[SHOTS.length - 1][1] = end; continue; }
  SHOTS.push([i ? SHOTS[SHOTS.length - 1][1] : 0, end, ls[i].shot]); } }
window.renderAt = (t) => {
  reset(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); LIGHTS = [];
  const sh = SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1], u = t - sh[0];
  ZK = 1; (S[sh[2]] || S.hook)(t, u);
  bloom(); vignette(.6); reset(); g.globalAlpha = .38; g.drawImage(HATCHTEX, 0, 0); reset();
  g.globalCompositeOperation = 'overlay'; g.globalAlpha = .1; g.drawImage(TEX.paper, 0, 0, W, H); reset();
  const dip = Math.max(0, 1 - u / .22); if (sh[0] > 0 && dip > 0) { reset(); g.fillStyle = `rgba(0,0,0,${.6 * dip})`; g.fillRect(0, 0, W, H); }
  if (sh[2] === 'hook') title(t, ss(seg(t, 1.5, 1.9)) * (1 - ss(seg(t, T('b1') - .3, T('b1')))));
  if (sh[2] !== 'cta') captions(t);
  watermark(t);
};
window.fontsReady = Promise.all([document.fonts.load('80px Anton'), document.fonts.load('600 40px Caveat')]).then(() => true);

// the channel mark: small, steady, top centre, above the title card
function watermark(t) { reset(); g.save(); g.globalAlpha = .62; g.font = '34px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; const s = 'D A R K   P S Y C H E', w = g.measureText(s).width;
  g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 10; g.fillStyle = '#f4f1ea'; g.fillText(s, CX + 22, 52);
  const ex = CX - w / 2 - 12, ey = 52; g.beginPath(); g.moveTo(ex - 22, ey); g.quadraticCurveTo(ex, ey - 16, ex + 22, ey); g.quadraticCurveTo(ex, ey + 16, ex - 22, ey); g.closePath(); g.lineWidth = 3; g.strokeStyle = '#f4f1ea'; g.stroke(); circ(ex, ey, 7, '#ff3a4a'); g.restore(); }
