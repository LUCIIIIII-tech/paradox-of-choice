window.renderAt = (t) => { reset(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); LIGHTS = []; cam(CX, 960, 1, 0, 0, t);
  enclosure(t); ironDoor(t > 1.5 ? .7 : 0); valve(t, 0, t > 1.5 ? 1 : 0); bananas(540, 300, 1, t);
  monkey(560, 1150, 260, MPOSE.climb, { t, seed: 5, back: 1, grip: 1 });
  monkey(180, 1760, 300, MPOSE.sit, { t, seed: 1, turn: .4 }); monkey(400, 1840, 320, MPOSE.lookup, { t, seed: 2, turn: .2, look: [0, -1] });
  monkey(880, 1770, 300, MPOSE.sit, { t, seed: 3, turn: -.4, dir: -1 }); monkey(700, 1870, 330, MPOSE.sit, { t, seed: 4, turn: -.2, threat: 1, mouth: 1 });
  if (t < 1.5) spray(t, 1); puddle(t < 1.5 ? 1 : 0, t);
  lightPass('#2a2620'); };
window.fontsReady = Promise.all([document.fonts.load('80px Anton')]).then(() => true);
