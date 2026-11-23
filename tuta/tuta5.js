// ================= tuta, part 5: the cold open: eyes in the dark, a hand in a beam of light, the snap; typewriter title =================
function letterbox(k = 1) { reset(); const hb = 230 * k; g.fillStyle = '#000'; g.fillRect(0, 0, W, hb); g.fillRect(0, H - hb, W, hb); }
// eyeshine: two discs of tapetum glow, a slow blink
function eyesInDark(x, y, s, t, o = {}) { const blink = Math.max(0, Math.sin(t * 1.3 + 1)) > .985 ? .1 : 1, k = o.k === undefined ? 1 : o.k;
  for (const sd of [-1, 1]) { const ex = x + sd * 46 * s, ey = y; g.save(); g.globalCompositeOperation = 'screen'; glow(ex, ey, 70 * s, '200,230,140', .55 * k * blink); g.restore(); g.save(); g.translate(ex, ey); g.scale(1, blink); ell(0, 0, 16 * s, 12 * s); g.fillStyle = `rgba(220,245,170,${.95 * k})`; g.fill(); ell(0, 0, 5 * s, 10 * s); g.fillStyle = `rgba(20,30,10,${.9 * k})`; g.fill(); circ(-5 * s, -4 * s, 3 * s, `rgba(255,255,255,${k})`); g.restore(); } }
// a soft beam of light falling from above
function lightBeam(x, w, a = 1) { g.save(); g.globalCompositeOperation = 'screen'; g.filter = 'blur(26px)'; g.beginPath(); g.moveTo(x - w * .3, -200); g.lineTo(x + w * .3, -200); g.lineTo(x + w, 2200); g.lineTo(x - w, 2200); g.closePath(); g.fillStyle = lg(0, -200, 0, 2200, [`rgba(255,236,200,${.32 * a})`, `rgba(255,236,200,${.05 * a})`]); g.fill(); g.restore();
  for (let i = 0; i < 30; i++) { const p = (hash(i * 3.3) + performance.now() * 0 + i * .01) % 1; circ(x + (hash(i * 7) - .5) * w, -100 + hash(i * 5) * 2000, 1.5, `rgba(255,240,210,${.35 * a})`); } }
// a child's hand and forearm reaching in from the right
function reachingHand(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); clothTube([[520, 140], [280, 80], [40, 10]], [90, 80, 70], KID.skin, { folds: 0, hatch: .15 }); ell(0, 0, 66, 52); fs(lg(0, -52, 0, 52, [KID.skin[0], KID.skin[2]]), 4, INKC);
  for (let f = 0; f < 4; f++) { g.save(); g.translate(-30, -40 + f * 26); g.rotate(.08 * (f - 1.5) + Math.sin(t * 3 + f) * .03); rr(-70, -11, 76, 22, 11); fs(f % 2 ? KID.skin[0] : KID.skin[1], 3, INKC); g.restore(); } g.save(); g.translate(10, 46); g.rotate(.6); rr(-50, -12, 56, 24, 12); fs(KID.skin[1], 3, INKC); g.restore(); curve([10, -30], [30, 0], [10, 30], 2, 'rgba(120,60,30,.4)'); g.restore(); }
// thin typewriter lines, revealed character by character with a blinking cursor
function typeLine(s_, x, y, size, t, t0, cps = 22, col = '#ece6da') { if (t < t0) return; const n = Math.min(s_.length, Math.floor((t - t0) * cps)); reset(); g.save(); g.font = `bold ${size}px "Courier New", monospace`; g.textAlign = 'left'; g.textBaseline = 'middle'; const full = g.measureText(s_).width, sub = s_.slice(0, n);
  g.fillStyle = col; g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 8; g.fillText(sub, x - full / 2, y); if (n < s_.length || Math.sin(t * 8) > 0) { const cw = g.measureText(sub).width; g.fillRect(x - full / 2 + cw + 4, y - size * .45, size * .55, size * .9); } g.restore(); }

// eyeshine drawn in screen space exactly over the puppy's own eyes (positions recorded by puppy())
function pupEyeshine(k = 1) { reset(); for (const [x, y, sc] of PUPEYES) { g.save(); g.globalCompositeOperation = 'screen'; glow(x, y, 46 * sc, '200,235,140', .55 * k); g.restore();
  ell(x, y, 14 * sc, 16 * sc); g.fillStyle = `rgba(205,240,150,${.92 * k})`; g.fill(); circ(x + 1 * sc, y + 1 * sc, 7 * sc, `rgba(12,20,6,${.92 * k})`); circ(x - 4 * sc, y - 5 * sc, 3.6 * sc, `rgba(255,255,255,${k})`); circ(x + 4 * sc, y + 5 * sc, 1.6 * sc, `rgba(255,255,255,${.7 * k})`); } }
