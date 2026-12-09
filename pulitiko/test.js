window.renderAt = (t) => { reset(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); LIGHTS = []; cam(CX, 960, 1, 0, 0, t); const k = Math.floor(t);
  g.fillStyle = lg(0, 0, 0, 1920, ['#4a4038', '#2a241e']); g.fillRect(-400, -400, 1900, 2800);
  if (k === 1) { tarp2(540, 330, 900, 340, t); shed2(300, 1250, t); ambulance2(760, 1850, t, .7); }
  if (k === 2) { g.save(); g.translate(270, 1000); g.scale(.55, .55); court2(0, 0, t); g.restore(); g.save(); g.translate(780, 1000); g.scale(.5, .5); archSign2(0, 0, t); g.restore(); ribbon(540, 1300, 700, .3, t); scissors(540, 1300, 1, .5); ayuda2(300, 1880, .9, t); bill500(800, 1650, 1.1, 0); bill500(800, 1850, .8, 1); }
  if (k === 3) { g.save(); g.scale(.6, .6); rallyStage(t); g.restore(); crowdBack(-50, 700, 760, 120, t, { phones: 1, arms: 1 }); flyerMud(800, 900, .55, t); jeep(540, 1500, t, .8); lockBox(280, 1780, .5, 0, t); lockBox(800, 1780, .5, 1, t); }
  if (k === 4) { g.save(); g.scale(.55, .55); brgyHall(1000, 1500, t); g.restore(); ballot2(270, 1300, .7, t); calendar2(800, 1100, .55, 1); raffle2(780, 1500, .7, t); moneyVan(330, 1880, t, 1); }
  if (k === 5) { well(t); ikaw(540, 1480, 520, IPOSE.reach, { expr: 'worried' }); trapoFull(930, 700, 600, TPOSE.stand, { expr: 'cold' }); board(540, 400, 5, ['MUKHA SA LAHAT', 'PROYEKTO, PANGALAN NIYA'], 0); }
  L(400, 400, 1800, '255,220,180', .95, .05); lightPass('#4a4038'); };
window.fontsReady = Promise.all([document.fonts.load('80px Anton')]).then(() => true);
