const ST = { hip: [0, 0], kn: [.03, .23], ft: [.01, .46], kn2: [-.02, .23], ft2: [-.06, .46], sh: [.02, -.3], nk: [.03, -.345], hd: [.05, -.43], el: [.08, -.15], ha: [.1, -.02], el2: [-.05, -.15], ha2: [-.06, -.01], tilt: 0 };
const HUG_ = { hip: [0, 0], kn: [.2, -.08], ft: [.22, .2], kn2: [.16, -.06], ft2: [.18, .2], sh: [.08, -.28], nk: [.12, -.31], hd: [.2, -.3], el: [.22, -.12], ha: [.24, -.02], el2: [.2, -.1], ha2: [.22, 0], tilt: .9 };
window.renderAt = (t) => { reset(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); LIGHTS = []; cam(CX, 900, 1, 0, 0, t);
  g.fillStyle = lg(0, -400, 0, 2200, ['#4a4236', '#2a241c']); g.fillRect(-400, -400, 1900, 2800);
  person2(260, 1300, 620, ST, { t: 1, shirt: '#e8e4dc', pants: '#2a3a6a', shorts: 1, headK: .095, hairStyle: 'tousled' });
  person2(700, 1350, 980, ST, { t: 1, shirt: '#3a4a6a', pants: '#24242c', hairStyle: 'parted' });
  person2(320, 1820, 600, HUG_, { t: 1, shirt: '#e8e4dc', pants: '#2a3a6a', shorts: 1, headK: .095 });
  L(540, 700, 1300, '255,220,170', .9, .05); lightPass('#4a4038'); };
window.fontsReady = Promise.all([document.fonts.load('80px Anton')]).then(() => true);
