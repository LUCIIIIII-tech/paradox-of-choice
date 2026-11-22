
// ---------- an engraved science plate: aged paper, ink borders, handwriting ----------
const PLATETEX = paint(mk(1600, 2600), (w, h) => { g.translate(260, 300);
  g.fillStyle = lg(0, -300, 0, 2300, ['#e8dcc0', '#dccca8', '#cdb98e']); g.fillRect(-260, -300, 1600, 2600);
  grain(-260, -300, 1600, 2600, 2400, 'rgba(90,60,20,A)', 0, 71); grain(-260, -300, 1600, 2600, 900, 'rgba(90,60,20,A)', 1, 73);
  for (let i = 0; i < 26; i++) { const x = -260 + hash(i * 3.1) * 1600, y = -300 + hash(i * 5.7) * 2600, r = 20 + 90 * hash(i * 2.3); g.fillStyle = rg(x, y, 0, r, ['rgba(140,90,30,.22)', 'rgba(140,90,30,0)']); g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  g.fillStyle = rg(540, 900, 600, 1500, ['rgba(0,0,0,0)', 'rgba(110,70,20,.35)']); g.fillRect(-260, -300, 1600, 2600);
  g.strokeStyle = '#2a1a0c'; g.lineWidth = 6; g.strokeRect(30, 40, 1020, 1840); g.lineWidth = 2; g.strokeRect(46, 56, 988, 1808);
  for (const [cx, cy, sx, sy] of [[46, 56, 1, 1], [1034, 56, -1, 1], [46, 1864, 1, -1], [1034, 1864, -1, -1]]) { g.save(); g.translate(cx, cy); g.scale(sx, sy); g.strokeStyle = '#2a1a0c'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(10, 60); g.quadraticCurveTo(10, 10, 60, 10); g.moveTo(20, 80); g.quadraticCurveTo(24, 24, 80, 20); g.stroke(); circ(30, 30, 7, '#2a1a0c'); g.restore(); }
  // a scale bar and a north-south arrow, like an old atlas
  g.save(); g.translate(120, 1790); for (let k = 0; k < 4; k++) { rr(k * 60, 0, 60, 14, 0); g.fillStyle = k % 2 ? '#e8dcc0' : '#2a1a0c'; g.fill(); } g.strokeStyle = '#2a1a0c'; g.lineWidth = 2; g.strokeRect(0, 0, 240, 14); g.font = '600 30px Caveat'; g.fillStyle = '#2a1a0c'; g.textAlign = 'left'; g.fillText('0', -6, -8); g.fillText('2,000 km', 190, -8); g.restore();
  g.save(); g.translate(960, 1760); line([[0, 60], [0, -50]], 3, '#2a1a0c'); path([[-14, -30], [0, -64], [14, -30]]); g.closePath(); g.fillStyle = '#2a1a0c'; g.fill(); g.font = '600 32px Caveat'; g.fillStyle = '#2a1a0c'; g.textAlign = 'center'; g.fillText('N', 0, -74); g.restore();
});
function plate(t) { g.drawImage(PLATETEX, -260, -300); }
// the Earth cut in half, engraved: crust strata, mantle plumes, outer-core currents, inner-core crystals
const ER = 560, EARTHTEX = paint(mk(2 * ER + 40, 2 * ER + 40), (w, h) => { g.translate(ER + 20, ER + 20); const R = ER;
  const ring = (r0, r1, c0, c1) => { g.beginPath(); g.arc(0, 0, r1 * R, 0, TAU); g.arc(0, 0, r0 * R, 0, TAU, true); g.fillStyle = rg(0, 0, r0 * R, r1 * R, [c0, c1]); g.fill(); };
  ring(.546, .985, '#e0703a', '#8a3018'); ring(.19, .546, '#f8c040', '#d07a18'); circ(0, 0, .19 * R, rg(0, 0, 0, .19 * R, ['#fffbe6', '#ffe38a', '#f6b83a']));
  // mantle: plumes rising from the core, sinking slabs, stippled rock
  g.save(); g.beginPath(); g.arc(0, 0, .985 * R, 0, TAU); g.arc(0, 0, .546 * R, 0, TAU, true); g.clip();
  for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + .2; g.save(); g.rotate(a); g.beginPath(); g.moveTo(.55 * R, -18); g.bezierCurveTo(.68 * R, -40, .72 * R, 30, .84 * R, 0); g.bezierCurveTo(.9 * R, -30, .93 * R, -60, .96 * R, -90); g.lineTo(.96 * R, 90); g.bezierCurveTo(.92 * R, 60, .88 * R, 40, .84 * R, 40); g.bezierCurveTo(.72 * R, 70, .66 * R, 30, .55 * R, 18); g.closePath(); g.fillStyle = 'rgba(255,190,90,.35)'; g.fill(); g.strokeStyle = 'rgba(70,16,4,.6)'; g.lineWidth = 2.5; g.stroke(); g.restore(); }
  for (let i = 0; i < 6; i++) { const a = (i + .5) / 6 * TAU; g.save(); g.rotate(a); g.beginPath(); g.moveTo(.98 * R, -30); g.quadraticCurveTo(.8 * R, -10, .6 * R, -50); g.lineTo(.6 * R, -20); g.quadraticCurveTo(.8 * R, 20, .98 * R, 20); g.closePath(); g.fillStyle = 'rgba(70,20,10,.35)'; g.fill(); g.restore(); }
  for (let i = 0; i < 2600; i++) { const a = hash(i * 1.37) * TAU, r = (.55 + .43 * hash(i * 2.11)) * R; circ(Math.cos(a) * r, Math.sin(a) * r, .8 + 1.6 * hash(i * 3.3), `rgba(50,10,2,${.25 + .3 * hash(i)})`); }
  for (let k = 0; k < 14; k++) { g.beginPath(); g.arc(0, 0, (.57 + k * .03) * R, 0, TAU); g.strokeStyle = 'rgba(60,14,4,.12)'; g.lineWidth = 1.5; g.stroke(); } g.restore();
  // outer core: molten iron spiralling currents
  g.save(); g.beginPath(); g.arc(0, 0, .546 * R, 0, TAU); g.arc(0, 0, .19 * R, 0, TAU, true); g.clip(); g.lineCap = 'round';
  for (let i = 0; i < 70; i++) { const a0 = hash(i * 3.7) * TAU, r0 = (.21 + .32 * hash(i * 5.3)) * R; g.beginPath(); for (let k = 0; k <= 20; k++) { const a = a0 + k * .06, r = r0 + Math.sin(k * .5 + i) * 10; k ? g.lineTo(Math.cos(a) * r, Math.sin(a) * r) : g.moveTo(Math.cos(a) * r, Math.sin(a) * r); } g.strokeStyle = i % 3 ? 'rgba(140,60,6,.45)' : 'rgba(255,250,220,.6)'; g.lineWidth = 2 + 3 * hash(i); g.stroke(); }
  g.restore();
  // inner core: iron crystals
  g.save(); g.beginPath(); g.arc(0, 0, .19 * R, 0, TAU); g.clip(); for (let i = 0; i < 40; i++) { const x = (hash(i * 3.1) - .5) * .38 * R, y = (hash(i * 7.3) - .5) * .38 * R, s = 10 + 16 * hash(i); g.beginPath(); for (let k = 0; k < 6; k++) { const a = k / 6 * TAU + i; k ? g.lineTo(x + Math.cos(a) * s, y + Math.sin(a) * s) : g.moveTo(x + Math.cos(a) * s, y + Math.sin(a) * s); } g.closePath(); g.strokeStyle = 'rgba(180,120,20,.5)'; g.lineWidth = 2; g.stroke(); } g.restore();
  // crust: thin band of strata with mountains and ocean dips, then ink rings
  g.beginPath(); g.arc(0, 0, R, 0, TAU); g.arc(0, 0, .985 * R, 0, TAU, true); g.fillStyle = '#6a5a44'; g.fill(); for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(0, 0, (.988 + k * .004) * R, 0, TAU); g.strokeStyle = ['#8a6a44', '#a88a5a', '#4a3a2a'][k]; g.lineWidth = 2; g.stroke(); }
  for (let i = 0; i < 70; i++) { const a = i / 70 * TAU, up = hash(i * 2.9) > .55; if (up) { g.save(); g.rotate(a); path([[R - 2, -14], [R + 10 + 14 * hash(i), 0], [R - 2, 14]]); g.closePath(); g.fillStyle = '#5a4a36'; g.fill(); g.strokeStyle = INKC; g.lineWidth = 1.5; g.stroke(); g.restore(); } else { g.save(); g.rotate(a); rr(R - 6, -16, 8, 32, 2); g.fillStyle = '#2a5a8a'; g.fill(); g.restore(); } }
  [[.546, 5], [.19, 4], [.985, 3], [1, 6]].forEach(([r, lw]) => circ(0, 0, r * R, INKC, lw));
  g.save(); g.beginPath(); g.arc(0, 0, R, 0, TAU); g.clip(); hatch(-R, -R, R, R, 9, .65, 'rgba(30,8,0,.16)', 1.3); hatch(-R, 0, R, R, 9, -.65, 'rgba(30,8,0,.12)', 1.3); g.restore();
});
// layer callouts written by hand on the plate
function handNote(s, x, y, tx, ty, size = 40) { g.strokeStyle = '#2a1a0c'; g.lineWidth = 2.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + tx) / 2, y - 30, tx, ty); g.stroke(); circ(tx, ty, 6, '#2a1a0c'); g.font = `600 ${size}px Caveat`; g.fillStyle = '#2a1a0c'; g.textAlign = x < tx ? 'right' : 'left'; g.textBaseline = 'middle'; g.fillText(s, x + (x < tx ? -10 : 10), y); }
