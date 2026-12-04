// ================= ELLA's character sheet (stand-in for scenes.js until the shots are built): every pose she has in the reel, on one page =================
const S = {}; let CAPY = 9000; const SCN = {};
S.sheet = (t, u) => { cam(540, 960, 1, 0, 0, t);
  g.fillStyle = rg(540, 900, 100, 1300, ['#3a322c', '#1c1814', '#0a0807']); g.fillRect(0, 0, W, H);
  // panels
  for (const [x, y, w, h] of [[40, 120, 520, 1170], [600, 120, 440, 1170], [40, 1330, 620, 560], [700, 1330, 340, 560]]) { g.fillStyle = 'rgba(255,240,220,.04)'; g.fillRect(x, y, w, h); g.strokeStyle = 'rgba(255,240,220,.22)'; g.lineWidth = 2; g.strokeRect(x, y, w, h); }
  // the floor shadow and the back view
  g.save(); g.translate(300, 1190); g.scale(1, .22); g.fillStyle = rg(0, 0, 10, 260, ['rgba(0,0,0,.6)', 'rgba(0,0,0,0)']); g.beginPath(); g.arc(0, 0, 260, 0, TAU); g.fill(); g.restore();
  elFig(300, 1200, .66, t);
  text('ELLA', 300, 200, 84, '#f4ece0', 'Anton', 'center', 8); text('26 taon, nurse', 300, 262, 46, '#ffd040', 'Caveat', 'center', 0);
  // three faces
  const F = [['tired', 'pagod'], ['fear', 'takot'], ['relief', 'ginhawa']];
  F.forEach(([e, lab], i) => { const y = 330 + i * 370; g.save(); g.beginPath(); g.rect(610, y - 190, 420, 340); g.clip(); g.fillStyle = e === 'fear' ? '#05070c' : '#1a1410'; g.fillRect(610, y - 190, 420, 340); elProfile(840, y + 10, .38, t, { expr: e }); g.restore(); text(lab, 640, y + 132, 40, '#ffd040', 'Caveat', 'left', 0); });
  // sitting on the floor, the phone's light
  g.save(); g.beginPath(); g.rect(40, 1330, 620, 560); g.clip(); g.fillStyle = '#07080c'; g.fillRect(40, 1330, 620, 560); g.fillStyle = '#121418'; g.fillRect(40, 1800, 620, 90); elSit(380, 1810, .48, t); g.restore();
  text('nakaupo sa sahig, ilaw ng phone', 350, 1370, 38, '#ffd040', 'Caveat', 'center', 0);
  // her hands, prying the doors
  g.save(); g.beginPath(); g.rect(700, 1330, 340, 560); g.clip(); g.fillStyle = '#2a2a2e'; g.fillRect(700, 1330, 340, 560); g.fillStyle = '#0a0a0c'; g.fillRect(862, 1330, 16, 560);
  for (const sd of [-1, 1]) { g.save(); g.translate(870 + sd * 78, 1560); g.scale(-sd, 1); g.drawImage(elArmC(), -70, 0); ysHand(0, 0, 170, t, { rot: Math.PI, curl: [.45, .4, .45, .5], thumbA: .5, sleeve: false }); g.restore(); }
  g.restore();
  text('kamay sa pinto', 870, 1370, 38, '#ffd040', 'Caveat', 'center', 0);
  };
for (const l of TL.lines) SCN[l.shot] = 'sheet';
