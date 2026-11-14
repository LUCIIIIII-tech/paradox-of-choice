
// motion test page: a walk cycle strip, profile heads by hair style, and three-quarter turns
const PROFS = [{ hood: ['#3a5a4a', '#284234', '#121e18'], skin: ['#c48a64', '#9a6444', '#5a3624'], hair: ['#1a141c', '#2a2232', '#4c4364'], hairStyle: 'parted', beard: 'stubble' },
  { hood: ['#c86a8a', '#a04a6a', '#4a1a30'], skin: ['#d8a882', '#b07a58', '#6a4430'], hair: ['#1a141c', '#2a2232', '#4c4364'], hairStyle: 'long' },
  { hood: ['#e8e2d0', '#c0b8a4', '#6a6454'], skin: ['#c48a64', '#9a6444', '#5a3624'], hair: ['#e0dcd4', '#b0aca4', '#6a6660'], hairStyle: 'bald', beard: 'mustache', beardC: '#ddd' },
  { hood: ['#f2c430', '#c89a20', '#6a5010'], skin: ['#f3d3b6', '#d5a385', '#93634e'], hair: ['#3a2418', '#1e120a', '#6a4a30'], hairStyle: 'curly' }];
window.DUR = 4;
window.renderAt = (t) => {
  reset(); g.fillStyle = '#d8ccb4'; g.fillRect(0, 0, W, H); LIGHTS = [];
  for (let i = 0; i < 4; i++) personSide(140 + i * 270, 640, 520, { t, ...PROFS[0], walk: i * Math.PI / 2, dir: 1 });
  for (let i = 0; i < 4; i++) personSide(140 + i * 270, 1220, 520, { t, ...PROFS[i], walk: null, dir: i % 2 ? -1 : 1 });
  [-1, -.5, .5, 1].forEach((tn, i) => person(140 + i * 270, 1860, 520, { t, ...PROFS[i % 4], turn: tn, eyes: 'open', smile: 1, lx: 1, noBlink: 1 }));
};
window.fontsReady = Promise.all([document.fonts.load('80px Anton')]).then(() => true);
