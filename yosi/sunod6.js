// ================= sunod, part 6: the sari-sari store close up; the phone in her hand (the loud call, then 9-1-1). =================
// the store, painted once at screen scale: the front from storeFront(), an awning, a bench, a crate of bottles
const STOREC = paint(mk(1200, 1700), (w, h) => { const k = 1.35, nW = WIN.length; g.save(); g.translate(600 - 375 * k, 1500 - FH * PXM * k); g.scale(k, k); storeFront(0, 750, 21, 1); g.restore(); WIN.length = nW;
  g.fillStyle = '#3a3a36'; g.beginPath(); g.moveTo(40, 470); g.lineTo(1160, 470); g.lineTo(1200, 600); g.lineTo(0, 600); g.closePath(); g.fill();                                                   // awning
  for (let x = 0; x < 1200; x += 26) { g.fillStyle = x % 52 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.25)'; g.beginPath(); g.moveTo(40 + x * .93, 470); g.lineTo(x, 600); g.lineTo(x + 26, 600); g.lineTo(40 + (x + 26) * .93, 470); g.fill(); }
  stains(0, 470, 1200, 130, 40, 4); line([[0, 600], [1200, 600]], 6, '#141410');
  rr(120, 1330, 360, 26, 4); fs('#6a4a2a', 3, '#120a04'); for (const lx of [140, 460]) { rr(lx - 8, 1350, 16, 150, 3); fs('#4a3420', 3, '#120a04'); }                                                // bench
  rr(760, 1380, 220, 120, 6); fs('#b8402a', 3, '#1a0a04'); for (let i = 0; i < 6; i++) { rr(774 + i * 34, 1300, 26, 90, 8); fs(lg(0, 1300, 0, 1390, ['rgba(120,70,20,.95)', 'rgba(60,30,10,.95)']), 2, '#1a0a04'); circ(787 + i * 34, 1300, 9, '#c8c0a8'); }   // crate of bottles
  grain(0, 1500, 1200, 200, 400, 'rgba(10,10,12,A)', 0, 8); });
function storeClose(t, o = {}) { g.fillStyle = '#121218'; g.fillRect(-300, -300, 1700, 2600); g.drawImage(STOREC, -60, 0);
  g.fillStyle = lg(0, 1500, 0, 2200, ['#26262c', '#141418']); g.fillRect(-300, 1500, 1700, 800); for (let i = 0; i < 160; i++) g.fillStyle = `rgba(${hash(i) > .5 ? '80,80,86' : '8,8,10'},.4)`, g.fillRect(hash(i * 3.3) * 1400 - 200, 1500 + hash(i * 5.7) * 500, 4 + 8 * hash(i), 2 + 3 * hash(i * 2));
  // the bare bulb over the counter, swinging a little; moths
  const bx = 600 + Math.sin(t * 1.3) * 8, by = 640; line([[600, 470], [bx, by - 26]], 3, '#0a0a0a'); ell(bx, by, 20, 26); fs(rg(bx, by - 4, 2, 26, ['#fffbe8', '#ffd890', '#e8a050']), 2, '#1a1208');
  for (let i = 0; i < 4; i++) { const an = t * (2.4 + i * .4) + i * 1.7, r = 50 + 20 * hash(i); circ(bx + Math.cos(an) * r, by + Math.sin(an * 1.2) * r * .6, 3, 'rgba(240,230,200,.85)'); }
  // wet ground reflection of the shop light
  g.save(); g.globalCompositeOperation = 'screen'; g.filter = 'blur(14px)'; g.fillStyle = 'rgba(255,190,110,.28)'; ell(600, 1620, 420, 60); g.fill(); g.filter = 'none'; g.restore();
  L(bx, by, 260, '255,214,150', 1, .45); L(600, 1150, 760, '255,190,110', 1, .18); L(600, 1600, 700, null, .7); }

// ---- the phone: a hand holding it screen-out, four fingertips round the left edge, thumb on the right ----
function phoneScreen(c, w, h, t, o) { c.fillStyle = lg(0, 0, 0, h, ['#0c1422', '#14223a', '#0a0e18']); c.fillRect(0, 0, w, h); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(255,255,255,.8)'; c.font = 'bold 26px Anton'; c.textAlign = 'left'; c.fillText(o.clock || '9:47', 30, 34); c.textAlign = 'right'; c.fillText('▮▮▮ 42%', w - 26, 34); c.textAlign = 'center';
  if (o.mode === 'call') { c.fillStyle = 'rgba(255,255,255,.12)'; c.beginPath(); c.arc(w / 2, 220, 90, 0, TAU); c.fill(); c.fillStyle = '#e8eef8'; c.font = '90px Anton'; c.fillText('K', w / 2, 224); c.font = '64px Anton'; c.fillText('KUYA', w / 2, 380);
    const s = Math.floor(o.sec || 0); c.font = '34px Anton'; c.fillStyle = 'rgba(200,220,255,.85)'; c.fillText(o.sec > 0 ? `00:${String(s).padStart(2, '0')}` : 'Tumatawag...', w / 2, 440);
    for (let i = 0; i < 3; i++) { c.fillStyle = 'rgba(255,255,255,.14)'; c.beginPath(); c.arc(w / 2 + (i - 1) * 140, 640, 52, 0, TAU); c.fill(); } c.fillStyle = '#e8383a'; c.beginPath(); c.arc(w / 2, 840, 64, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.font = '40px Anton'; c.fillText('✕', w / 2, 842);
    // a voice waveform while she talks
    for (let i = 0; i < 24; i++) { const a = (o.talk || 0) * (.3 + .7 * Math.abs(Math.sin(t * 9 + i * .7))) * 40; c.fillStyle = 'rgba(120,200,255,.7)'; c.fillRect(w / 2 - 180 + i * 15, 510 - a / 2, 8, a + 2); } }
  else if (o.mode === 'lock') { c.fillStyle = lg(0, 0, 0, h, ['#1a2a5a', '#3a2a6a', '#0a1022']); c.fillRect(0, 50, w, h); c.fillStyle = '#fff'; c.font = '150px Anton'; c.fillText('2:47', w / 2, 240); c.font = '30px Anton'; c.fillStyle = 'rgba(255,255,255,.8)'; c.fillText('MARTES, NOBYEMBRE 24', w / 2, 340);
    ['Reels: 12 bagong video', 'Messenger: gising ka pa?', 'Shopee: 11.11 sale', 'YouTube: panoorin ulit'].forEach((s_, i) => { const y = 440 + i * 130; c.fillStyle = 'rgba(255,255,255,.16)'; c.beginPath(); c.roundRect(30, y, w - 60, 110, 22); c.fill(); c.fillStyle = 'rgba(255,255,255,.9)'; c.font = '30px Anton'; c.textAlign = 'left'; c.fillText(s_, 60, y + 56); c.textAlign = 'center'; }); }
  else { const num = o.num || ''; c.font = '96px Anton'; c.fillStyle = '#fff'; c.fillText(num, w / 2, 190); if (num.length < 3 && Math.sin(t * 7) > 0) c.fillRect(w / 2 + c.measureText(num).width / 2 + 8, 150, 5, 80);
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#']; keys.forEach((kk, i) => { const kx = w / 2 + ((i % 3) - 1) * 150, ky = 360 + Math.floor(i / 3) * 140, hot = o.press === kk;
      c.fillStyle = hot ? 'rgba(160,210,255,.55)' : 'rgba(255,255,255,.12)'; c.beginPath(); c.arc(kx, ky, 58, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.font = '60px Anton'; c.fillText(kk, kx, ky + 2); });
    c.fillStyle = '#2ec46a'; c.beginPath(); c.arc(w / 2, 930, 62, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.font = '46px Anton'; c.fillText('✆', w / 2, 932); } }
const PHS = mk(540, 1040), PHG = PHS.getContext('2d');
function phoneHand(x, y, s, t, o = {}) { PHG.setTransform(1, 0, 0, 1, 0, 0); phoneScreen(PHG, 540, 1040, t, o);
  g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s);
  // wrist and the heel of the palm, from the lower right, behind the phone; a dark jacket cuff
  const SL = new Path2D(); SL.moveTo(150, 520); SL.quadraticCurveTo(300, 700, 470, 1100); SL.lineTo(170, 1180); SL.quadraticCurveTo(90, 860, 0, 600); SL.closePath(); g.fillStyle = lg(0, 520, 300, 1100, ['#2a2a36', '#0c0c12']); g.fill(SL); g.strokeStyle = '#05050a'; g.lineWidth = 4; g.stroke(SL);
  const PA = new Path2D(); PA.moveTo(-120, 200); PA.bezierCurveTo(-140, 330, -60, 470, 40, 560); PA.quadraticCurveTo(150, 640, 230, 560); PA.bezierCurveTo(260, 420, 230, 280, 200, 180); PA.closePath(); g.fillStyle = lg(-120, 0, 240, 0, [GSK.lo, GSK.mid, GSK.hi]); g.fill(PA);
  g.save(); g.clip(PA); hatch(-140, 200, 260, 600, 9, .7, 'rgba(90,50,34,.25)', 1.6); g.strokeStyle = 'rgba(110,64,44,.5)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-40, 300); g.quadraticCurveTo(60, 420, 150, 560); g.moveTo(40, 260); g.quadraticCurveTo(120, 330, 200, 380); g.stroke(); g.restore(); g.strokeStyle = GSK.ink; g.lineWidth = 4; g.stroke(PA);
  // the phone: body, bezel, screen with the UI, glass glare, rain beads
  const B = new Path2D(); B.roundRect(-160, -420, 320, 640, 44); g.fillStyle = '#0a0a0e'; g.fill(B); g.strokeStyle = lg(-160, 0, 160, 0, ['#5a5e66', '#c8ccd4', '#3a3e46']); g.lineWidth = 6; g.stroke(B);
  g.save(); const SCR = new Path2D(); SCR.roundRect(-146, -406, 292, 612, 34); g.clip(SCR); g.drawImage(PHS, -146, -406, 292, 612);
  g.fillStyle = lg(-146, -406, 146, 206, ['rgba(255,255,255,.12)', 'rgba(255,255,255,0)', 'rgba(255,255,255,.05)']); g.fillRect(-146, -406, 292, 612);
  if (!o.dry) for (let i = 0; i < 16; i++) { const dx = -130 + hash(i * 3.1) * 260, dy = -390 + hash(i * 5.3) * 580, r = 3 + 7 * hash(i * 7); circ(dx, dy, r, 'rgba(210,230,255,.25)'); circ(dx - r * .3, dy - r * .3, r * .3, 'rgba(255,255,255,.8)'); g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 1; g.beginPath(); g.arc(dx, dy + 1, r, .2, Math.PI - .2); g.stroke(); }
  g.restore(); rr(-40, -398, 80, 18, 9); fs('#000');
  // four fingers curled round the left edge: the middle joints seen end-on, the tips just over the bezel
  for (let i = 0; i < 4; i++) { const fy = -170 + i * 92, fh = 74 - i * 6; const F = new Path2D(); F.roundRect(-196, fy, 70, fh, fh * .45);
    g.fillStyle = lg(-196, 0, -126, 0, [GSK.lo, GSK.mid, GSK.hi]); g.fill(F); g.save(); g.clip(F); g.strokeStyle = 'rgba(110,64,44,.5)'; g.lineWidth = 2.5; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(-176 + k * 4, fy + fh * .2); g.quadraticCurveTo(-170 + k * 4, fy + fh * .5, -176 + k * 4, fy + fh * .8); g.stroke(); }
    g.fillStyle = 'rgba(255,230,200,.3)'; ell(-150, fy + fh * .3, 16, fh * .18); g.fill(); g.restore(); g.strokeStyle = GSK.ink; g.lineWidth = 3.5; g.stroke(F); }
  const th = o.thumb || [0, 0]; finger([190, 260], -1.9 + th[0], [150, 120], [0, .3 + th[1]], 78, { lx: -1, nail: 1 });
  g.restore(); }
// soft street bokeh behind a close-up
function bokehBG(t, seed = 0) { g.fillStyle = lg(0, -300, 0, 2200, ['#08090e', '#14162a', '#0c0c12']); g.fillRect(-300, -300, 1700, 2600);
  for (let i = 0; i < 34; i++) { const bx = hash(i * 3.3 + seed) * 1400 - 160 + Math.sin(t * .3 + i) * 10, by = hash(i * 5.1 + seed) * 2000 - 50, r = 40 + 110 * hash(i * 7.7 + seed), warm = hash(i * 2.2 + seed) > .4;
    g.fillStyle = rg(bx, by, r * .55, r, [`rgba(${warm ? '255,190,110' : '140,170,230'},${.16 + .2 * hash(i + seed)})`, 'rgba(0,0,0,0)']); g.beginPath(); g.arc(bx, by, r, 0, TAU); g.fill(); }
  for (let i = 0; i < 90; i++) { const p = (hash(i * 4.7) + t * (.9 + .4 * hash(i))) % 1; line([[hash(i * 2.9) * 1300 - 100, p * 2200 - 200], [hash(i * 2.9) * 1300 - 104, p * 2200 - 170]], 1.5, 'rgba(200,210,230,.18)'); } }
