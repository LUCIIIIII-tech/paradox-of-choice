
// ---------- the story: event times come from words in the script, so the picture follows the narrator ----------
function T(id) { return LN[id].t0; } function E(id) { return LN[id].t1; }
const wx = (id, w) => wordT(id, w);
const mixHex = (a, b, u) => { const p = h => h[0] === '#' ? [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)) : h.match(/\d+/g).map(Number), A = p(a), B = p(b); u = clamp(u); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * u)).join(',')})`; };
const flick = t => .86 + .09 * Math.sin(t * 13) + .05 * Math.sin(t * 31 + 1);
const sm = (t, a, b) => ss(seg(t, a, b));                      // a smooth 0..1 between two times
const YOU = { hood: ['#d8784a', '#b0552e', '#5a2a14'], legs: ['#3a3e4a', '#26282f', '#121318'], skin: ['#c48a64', '#9a6444', '#5a3624'], hair: HAIRC };
const ASAWA = { hood: ['#4a9a9a', '#2e7474', '#164040'], legs: ['#2a2a3a', '#1a1a24', '#0a0a10'], skin: ['#d0a080', '#a87656', '#62402a'], hair: ['#2a1a14', '#140c08', '#4a3424'], longHair: 1 };
const ANAK = { hood: ['#f4f2ea', '#c8c6bc', '#7a786e'], legs: ['#2a3a6a', '#1c2850', '#0e1428'], skin: ['#d0a080', '#a87656', '#62402a'], hair: HAIRC };
const LOLO = { hood: ['#8a8272', '#625a4a', '#2e2a20'], legs: ['#4a4438', '#2e2a22', '#14120e'], skin: ['#b07a58', '#86563a', '#4a2c1a'], hair: ['#e0dcd4', '#b0aca4', '#6a6660'] };
const COP = { hood: ['#2e3a5a', '#1e2840', '#0c1220'], legs: ['#22283a', '#141826', '#08090f'], skin: SKIN, hair: HAIRC, cap: ['#2e3a5a', '#1e2840', '#0c1220'] };
const CREW = { hood: ['#e8c030', '#c0981a', '#5a4808'], legs: ['#3a3a44', '#22222a', '#0e0e12'], skin: ['#b88060', '#8a5a3e', '#4e3020'], hair: HAIRC, cap: ['#3a6aa8', '#24508a', '#102848'] };

// ---------- small pieces ----------
function headOf(x, y, h) { return [x, y - h * .855, h * .14]; }
function tears(x, y, r, t, a = 1) { for (const sg of [-1, 1]) { const p = ((t * .5) + (sg > 0 ? .5 : 0)) % 1; g.save(); g.globalAlpha = a * (1 - p * .5); g.beginPath(); const tx = x + sg * r * .36, ty = y + r * .2 + p * r * .7; g.moveTo(tx, ty - r * .08); g.quadraticCurveTo(tx + r * .06, ty + r * .04, tx, ty + r * .07); g.quadraticCurveTo(tx - r * .06, ty + r * .04, tx, ty - r * .08); g.fillStyle = '#bfe6ff'; g.fill(); g.restore(); } }
function sky(t, o = {}) {
  const n = o.night || 0, d = o.dusk || 0, h = o.haze || 0;
  grad(mixHex(mixHex(mixHex('#7ab0e0', '#e0784a', d), '#0a1028', n), '#d8c8a8', h), mixHex(mixHex(mixHex('#d8eaf4', '#f6b060', d), '#1c2448', n), '#f0e0c0', h), -400, 1300);
  if (n > .5) for (let i = 0; i < 140; i++) circ(hash(i * 3.7) * W, hash(i * 5.1) * 1000 - 100, 1 + 1.5 * hash(i), `rgba(225,232,255,${.3 + .5 * hash(i + 1)})`);
  if (o.sun) { const [sx, sy] = o.sun, r = o.sr || 70; glow(sx, sy, r * 6, '255,220,150', .5); circ(sx, sy, r, '#fff4d8'); L(sx, sy, r * 16, C.warm, .95, .2); }
}
function road(t, y0 = 1380, o = {}) {
  g.fillStyle = lg(0, y0, 0, 2300, ['#4a4a50', '#2a2a2e']); g.fillRect(-500, y0, 2100, 1000);
  g.save(); g.globalAlpha = .25; g.globalCompositeOperation = 'overlay'; g.drawImage(TEX.lino, -500, y0, 2100, 1000); g.restore();
  for (let k = -6; k < 8; k++) { const x = 540 + k * 300; path([[x - 10, y0 + 40], [x + 10, y0 + 40], [x * 1.6 - 324 + 30, 2300], [x * 1.6 - 324 - 30, 2300]]); g.closePath(); g.fillStyle = 'rgba(240,230,200,.0)'; g.fill(); }
  for (let k = 0; k < 7; k++) { const yy = y0 + 120 + k * k * 22; rr(500 - k * 6, yy, 80 + k * 12, 10 + k * 3, 4); g.fillStyle = 'rgba(240,230,190,.55)'; g.fill(); }
  g.fillStyle = '#6a6a6e'; g.fillRect(-500, y0 - 30, 2100, 34); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(-500, y0 + 4, 2100, 10);
  if (o.trash) for (let i = 0; i < 26; i++) { const x = -100 + hash(i * 3.3) * 1300, y = y0 + 20 + hash(i * 5.1) * 500; rr(x, y, 20 + 30 * hash(i), 10 + 16 * hash(i + 1), 4); g.fillStyle = ['#d8d0b0', '#8a9a6a', '#c86a5a', '#e8e8e0', '#5a6aa0'][i % 5]; g.fill(); }
}
// the LRT viaduct over the avenue: concrete pillars, the deck, a train passing
function viaduct(t, o = {}) {
  const y = o.y || 280, train = o.train !== 0;
  for (const x of [-60, 520, 1100]) { rr(x - 70, y + 120, 140, 1400, 10); fs(lg(x - 70, 0, x + 70, 0, ['#8a8a86', '#b8b8b2', '#6a6a66']), 4); g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(x - 70, y + 120, 30, 1400); }
  rr(-500, y, 2100, 130, 4); fs(lg(0, y, 0, y + 130, ['#c8c8c0', '#8a8a84']), 4); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(-500, y + 110, 2100, 20);
  for (let k = -10; k < 30; k++) line([[k * 80, y], [k * 80, y - 30]], 4, '#5a5a58'); line([[-500, y - 30], [1600, y - 30]], 4, '#5a5a58');
  if (train) { const tx = ((t * 260) % 3600) - 1800; for (let c = 0; c < 4; c++) { const x = tx + c * 420; rr(x, y - 170, 400, 150, 22); fs(lg(0, y - 170, 0, y - 20, ['#e8e8e8', '#a8a8b0']), 4); g.fillStyle = '#3a6ab8'; g.fillRect(x, y - 80, 400, 18); for (let w = 0; w < 5; w++) { rr(x + 24 + w * 74, y - 150, 56, 50, 6); g.fillStyle = '#2a3446'; g.fill(); } } }
}
function building(x, top, w, base, col, i, o = {}) {
  g.fillStyle = col; g.fillRect(x, top, w, base - top); g.save(); g.globalAlpha = .4; g.globalCompositeOperation = 'overlay'; g.drawImage(TEX.brick, x, top, w, base - top); g.restore();
  g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x + w - 16, top, 16, base - top);
  for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) { const wy = top + 40 + r * 120; if (wy > base - 260) continue; rr(x + 24 + c * (w - 60) / 3, wy, (w - 90) / 3, 70, 3); g.fillStyle = hash(i * 9 + r * 3 + c) > .6 ? '#ffd890' : '#2a2e3a'; g.fill(); line([[x + 20 + c * (w - 60) / 3, wy + 74], [x + 30 + (c + 1) * (w - 60) / 3 - 10, wy + 74]], 6, 'rgba(0,0,0,.35)'); }
  // aircon units, a sign, wires
  for (let k = 0; k < 2; k++) { rr(x + 20 + k * (w - 120), top + 300 + k * 120, 70, 50, 4); fs('#d8d8d0', 3); }
  if (o.sign) { rr(x + 10, base - 250, w - 20, 70, 6); fs(o.signCol || '#c0302a', 4); text(o.sign, x + w / 2, base - 214, 36, '#fff', 'Anton'); }
  if (!o.noShop) { rr(x + 20, base - 170, w - 40, 170, 4); fs(o.closed ? '#5a5a62' : '#2a2018', 3); if (o.closed) { for (let k = 0; k < 12; k++) line([[x + 20, base - 165 + k * 14], [x + w - 20, base - 165 + k * 14]], 3, '#3a3a40'); rr(x + w / 2 - 60, base - 120, 120, 50, 4); fs('#f4f0e4', 3); text('CLOSED', x + w / 2, base - 94, 30, '#c0302a', 'Anton'); }
    else { g.fillStyle = '#ffe0a0'; g.fillRect(x + 30, base - 160, w - 60, 150); for (let k = 0; k < 4; k++) { rr(x + 40 + k * (w - 80) / 4, base - 120, (w - 100) / 4, 60, 3); g.fillStyle = ['#c86a3a', '#6a9a4a', '#d8b04a', '#8a6aaa'][(i + k) % 4]; g.fill(); } L(x + w / 2, base - 90, 260, C.warm, .7, .12); } }
}
function wires(t, y = 420) { for (let k = 0; k < 7; k++) curve([-200, y + k * 18], [540, y + 100 + k * 26 + Math.sin(t * .5 + k) * 4], [1300, y - 10 + k * 20], 2.5, '#121216'); }
function streetBG(t, o = {}) {        // the avenue under the LRT, Baclaran-like: shops, signs, wires
  sky(t, { haze: .35, ...(o.sky || {}) });
  [[-120, 380, 300, '#8a6a5a', 'PAWNSHOP'], [180, 470, 240, '#6a7a8a', 'BAKERY'], [420, 420, 280, '#9a7a5a', 'TELA'], [700, 460, 260, '#7a6a8a', 'CELLPHONE'], [960, 400, 300, '#6a8a7a', 'BOTIKA']].forEach(([x, top, w, col, sign], i) =>
    building(x, top, w, 1360, o.paint ? mixHex(col, '#f4ead8', .55) : col, i, { sign, closed: o.closed && i !== 4, signCol: ['#c0302a', '#2a6aa8', '#8a2a8a', '#2a8a4a', '#d06a1a'][i] }));
  wires(t); viaduct(t, { train: o.train });
  road(t, 1380, { trash: o.trash });
}
function kariton(x, y, s, t, o = {}) {        // the fishball cart: wheels, a wok of oil, skewers, sauces, an umbrella
  g.save(); g.translate(x, y); g.scale(s, s);
  for (const wx_ of [-120, 120]) { circ(wx_, -40, 46, '#1a1a1e'); circ(wx_, -40, 46, OL, 5); circ(wx_, -40, 16, '#8a8a8a'); for (let k = 0; k < 6; k++) { const a = k / 6 * TAU + (o.roll || 0); line([[wx_, -40], [wx_ + Math.cos(a) * 40, -40 + Math.sin(a) * 40]], 4, '#5a5a5a'); } }
  rr(-190, -260, 380, 200, 14); fs(lg(-190, 0, 190, 0, ['#2a6ab0', '#3a82c8', '#1c4a80']), 6); text('FISHBALL', 0, -150, 50, '#fff', 'Anton', 'center', 6); text('KIKIAM · KWEK-KWEK', 0, -96, 24, '#ffe08a', 'Anton');
  rr(-200, -290, 400, 40, 8); fs('#c8c8c0', 5);
  ell(-60, -300, 110, 34); fs('#3a3a40', 5); ell(-60, -306, 96, 24); g.fillStyle = '#c8901a'; g.fill();
  if (!o.cold) { for (let k = 0; k < 14; k++) circ(-110 + (k % 7) * 18, -308 + Math.floor(k / 7) * 12 + Math.sin(t * 6 + k) * 2, 9, '#d8a050'); for (let k = 0; k < 3; k++) { const p = ((t * .6) + k / 3) % 1; curve([-80 + k * 30, -330], [-80 + k * 30 + Math.sin(t + k) * 30, -400 - 80 * p], [-70 + k * 30, -480 - 140 * p], 10, `rgba(240,240,250,${.3 * (1 - p)})`); } L(-60, -320, 380, C.fire, .6, .2); }
  for (let k = 0; k < 3; k++) { rr(70 + k * 36, -360, 26, 70, 6); fs(['#c0402a', '#5a3a1a', '#e0c060'][k], 3); }
  if (o.umbrella !== 0) { line([[160, -290], [160, -620]], 8, '#e0e0e0'); g.beginPath(); g.moveTo(-60, -560); g.quadraticCurveTo(160, -760, 380, -560); g.closePath(); fs(lg(-60, 0, 380, 0, ['#e0503a', '#f0d040', '#3a90d0']), 5); }
  g.restore();
}
function truck(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s);
  rr(-420, -420, 560, 340, 10); fs(lg(0, -420, 0, -80, ['#e8e8e0', '#b8b8b0']), 6); text('OPERASYON', -140, -320, 54, '#2a4a8a', 'Anton'); text('CLEARING', -140, -250, 54, '#c0302a', 'Anton'); text('LINIS-KALSADA', -140, -180, 34, '#2a4a8a', 'Anton');
  rr(140, -330, 260, 250, 30); fs(lg(0, -330, 0, -80, ['#2a4a8a', '#1a2e5a']), 6); rr(180, -300, 180, 100, 10); g.fillStyle = '#9ac0e0'; g.fill();
  for (const wx_ of [-300, 0, 280]) { circ(wx_, -70, 66, '#14141a'); circ(wx_, -70, 22, '#7a7a7a'); }
  const bl = Math.sin(t * 10) > 0; circ(260, -350, 18, bl ? '#ff3a3a' : '#3a2a2a'); if (bl) L(260, -350, 200, C.red, .9, .4); g.restore(); }
function vest(x, y, h) { const [hx, hy, r] = headOf(x, y, h); rr(x - h * .12, hy + r * 1.3, h * .24, h * .26, h * .04); g.fillStyle = 'rgba(255,170,30,.85)'; g.fill(); line([[x - h * .12, hy + r * 2.1], [x + h * .12, hy + r * 2.1]], h * .012, '#e8f0f0'); }
function footbridge(t, o = {}) {      // the yellow footbridge, a lamp, the city behind
  sky(t, { night: o.night ?? 1 }); g.save(); g.globalAlpha = .6; g.drawImage(TEX.city, -600, 500, 2400, 900); g.restore();
  g.fillStyle = lg(0, 1150, 0, 1900, ['#5a5a58', '#3a3a3a']); path([[-300, 1150], [1380, 1150], [1600, 2300], [-500, 2300]]); g.closePath(); g.fill();
  g.save(); g.globalAlpha = .3; g.globalCompositeOperation = 'overlay'; g.drawImage(TEX.lino, -500, 1150, 2100, 1200); g.restore();
  for (const sg of [-1, 1]) { const x0 = sg < 0 ? -40 : 1120; for (let k = 0; k < 6; k++) line([[x0 + sg * k * -10, 700 + k * 100], [x0 + sg * k * -10, 1150 + k * 160]], 0, '#000'); }
  for (let k = 0; k < 4; k++) { const y = 820 + k * 90; line([[-300, y + 300], [1380, y]], 10, '#f0c020'); } for (let k = 0; k < 14; k++) { const x = -300 + k * 130; line([[x, 1180 - k * 2], [x, 820 - k * 0]], 8, '#d8a810'); }
  line([[900, 300], [900, 1150]], 12, '#3a3a40'); curve([900, 300], [940, 260], [1000, 290], 12, '#3a3a40'); ell(1000, 300, 40, 14); g.fillStyle = '#fff2c0'; g.fill(); L(1000, 320, 900, '255,220,150', .9 * flick(t), .25);
}
// the green wall: tall painted panels with a welcome banner; behind it, the houses it hides
function shanties(t, y = 1360, o = {}) {
  [[-100, 760, 240, '#8a6a4a'], [130, 820, 220, '#6a7a8a'], [330, 740, 260, '#9a8a6a'], [580, 800, 220, '#7a5a5a'], [790, 760, 240, '#6a8a7a'], [1010, 820, 200, '#8a7a6a']].forEach(([x, top, w, col], i) => {
    g.fillStyle = col; g.fillRect(x, top, w, y - top); g.save(); g.globalAlpha = .5; g.globalCompositeOperation = 'overlay'; g.drawImage(TEX.brick, x, top, w, y - top); g.restore();
    path([[x - 20, top + 10], [x + w * .5, top - 50 - 20 * hash(i)], [x + w + 20, top + 10]]); g.closePath(); g.fillStyle = ['#8a8a8a', '#9a6a4a', '#7a8a9a'][i % 3]; g.fill(); for (let k = 0; k < 6; k++) line([[x + k * w / 6, top - 20], [x + k * w / 6 + 10, top + 10]], 3, 'rgba(0,0,0,.25)');
    rr(x + w * .25, top + 90, w * .3, 90, 4); g.fillStyle = hash(i * 5) > .4 ? '#ffd890' : '#2a2a34'; g.fill(); if (hash(i * 5) > .4) L(x + w * .4, top + 135, 200, C.warm, .7, .15);
    if (o.laundry !== 0) { curve([x + 10, top + 60], [x + w / 2, top + 90], [x + w - 10, top + 60], 2, '#222'); for (let k = 0; k < 4; k++) { rr(x + 30 + k * (w - 60) / 4, top + 70 + Math.sin(t + k + i) * 3, 30, 40, 3); g.fillStyle = ['#c84a4a', '#4a8ac8', '#e8e0c0', '#6ab06a'][(k + i) % 4]; g.fill(); } } });
}
function greenWall(t, k = 1, o = {}) { if (k <= 0) return; const y0 = o.y || 1380, top = lerp(y0, o.top || 700, k);
  for (let p = 0; p < 9; p++) { const x = -200 + p * 180; rr(x, top, 176, y0 - top, 2); fs(lg(x, 0, x + 176, 0, ['#2f8a4a', '#3aa058', '#24703a']), 3, '#164a24'); line([[x + 4, top + 20], [x + 172, top + 20]], 3, 'rgba(255,255,255,.18)'); }
  if (o.banner !== 0 && k > .8) { rr(60, top + 60, 960, 210, 10); fs('#f4f0e4', 5); g.fillStyle = '#c0302a'; g.fillRect(60, top + 60, 960, 18); g.fillStyle = '#2a4aa0'; g.fillRect(60, top + 252, 960, 18);
    text('WELCOME TO THE', 540, top + 130, 52, '#2a4aa0', 'Anton'); text('PHILIPPINES', 540, top + 200, 84, '#c0302a', 'Anton'); star(140, top + 165, 34, '#f0c030'); star(940, top + 165, 34, '#f0c030'); text('ASEAN 2026', 540, top + 248, 22, '#555', 'Anton'); }
  if (o.torn) { g.fillStyle = 'rgba(30,30,30,.0)'; } }
function suv(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); rr(-200, -150, 400, 110, 30); fs(lg(0, -150, 0, -40, ['#2a2a30', '#0a0a0e']), 5); rr(-150, -220, 290, 90, 24); fs('#1a1a20', 5); rr(-130, -205, 250, 60, 10); g.fillStyle = '#3a4050'; g.fill();
  for (const wx_ of [-120, 120]) circ(wx_, -40, 40, '#08080a'); const b = Math.sin(t * 14 + x) > 0; circ(-60, -226, 10, b ? '#ff3030' : '#3030ff'); circ(60, -226, 10, b ? '#3030ff' : '#ff3030'); L(0, -226, 220, b ? C.red : '60,90,255', .9, .5); circ(190, -100, 14, '#fff6d8'); L(200, -100, 240, C.warm, .8, .2); g.restore(); }
function barricade(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); for (const dx of [-160, 160]) { g.fillStyle = '#5a5a5a'; g.fillRect(dx - 8, -140, 16, 140); } rr(-200, -150, 400, 60, 6); fs('#f4f0e4', 4); for (let k = 0; k < 6; k++) { path([[-200 + k * 70, -150], [-160 + k * 70, -150], [-200 + k * 70 + 30, -90], [-240 + k * 70 + 30, -90]]); g.closePath(); g.fillStyle = '#d8302a'; g.fill(); } text('SARADO', 0, -40, 44, '#fff', 'Anton', 'center', 6); g.restore(); }
function chandelier(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); line([[0, -600], [0, 0]], 4, '#c8a040'); ell(0, 20, 200, 40); g.strokeStyle = '#d8b050'; g.lineWidth = 8; g.stroke(); for (let k = 0; k < 12; k++) { const a = k / 12 * TAU, xx = Math.cos(a) * 200, yy = 20 + Math.sin(a) * 40; line([[xx, yy], [xx, yy + 70]], 2, '#e8d8a0'); circ(xx, yy + 76, 8, '#fff8e0'); } for (let k = 0; k < 5; k++) circ(-80 + k * 40, 90, 10, '#fffae8'); g.restore(); L(x, y + 60, 900, '255,236,190', 1, .5); for (let k = 0; k < 8; k++) { const a = k * .8 + t; glow(x + Math.cos(a) * 160 * s, y + 40 + Math.sin(a) * 30 * s, 40, '255,250,220', .6); } }
function dish(x, y, s, col) { ell(x, y, 90 * s, 26 * s); fs('#e8e8e8', 3); ell(x, y - 8 * s, 70 * s, 20 * s); g.fillStyle = col; g.fill(); rr(x - 80 * s, y - 70 * s, 160 * s, 60 * s, 30 * s); g.fillStyle = 'rgba(220,220,230,.5)'; g.fill(); }

// ---------- shots ----------
const S = {}, dim = { day: '#9a8a7a', warm: '#a8886a', night: '#262c56', cold: '#5a6474', dusk: '#8a6a6a' };
// hook: the avenue, freshly painted, a welcome tarp; you stand where your cart used to be
S.hook = (t, u) => { const D = span('h1') + span('h2') + .6; cam(CX, lerp(900, 960, sm(u, 0, D)), lerp(1.0, 1.12, sm(u, 0, D)), 0, 0, t);
  streetBG(t, { paint: 1, sky: { dusk: .3 } }); greenWall(t, 1, { top: 820, banner: 1 });
  person(800, 2000, 900, { t, ...YOU, back: 1, lx: 1, rim: 'rgba(255,220,170,.5)' });
  for (let k = 0; k < 5; k++) { const x = 140 + k * 200; line([[x, 1380], [x, 1250]], 6, '#e8e8e0'); g.beginPath(); g.moveTo(x - 30, 1250); g.lineTo(x + 30, 1250); g.lineTo(x, 1210); g.closePath(); g.fillStyle = ['#c0302a', '#2a4aa0', '#f0c030'][k % 3]; g.fill(); }
  L(540, 400, 1400, C.warm, .7, .1); lightPass(dim.dusk); };
// prep: crews painting the walls, plants going in, the tarp going up
S.prep = (t, u) => { const tar = wx('p2', 'tarpaulin'), pin = wx('p2', 'pintura'); cam(lerp(500, 580, sm(u, 0, 8)), 900, lerp(1.0, 1.06, sm(u, 0, 8)), 0, 0, t);
  streetBG(t, { paint: sm(t, pin - .5, pin + 1.2) });
  for (let i = 0; i < 3; i++) { const x = 180 + i * 360, rol = Math.sin(t * 4 + i) * 60; person(x, 1720, 760, { t: t + i, ...CREW, arms: 'up', eyes: 'open', lx: 1 }); vest(x, 1720, 760); const hy = 1720 - 760 * 1.02 + rol * .3; line([[x + 62, hy], [x + 62, hy - 170]], 10, '#8a6a3a'); rr(x + 22, hy - 210, 80, 46, 8); fs('#f4ead8', 3); circ(x + 62, hy, 12, '#c48a64'); }
  for (let k = 0; k < 6; k++) { const x = 60 + k * 190, k2 = sm(t, T('p2') + k * .25, T('p2') + .6 + k * .25); if (k2 <= 0) continue; g.save(); g.translate(x, 1420); g.scale(k2, k2); rr(-40, -60, 80, 60, 8); fs('#8a5a3a', 3); for (let j = 0; j < 5; j++) { ell((j - 2) * 14, -90, 14, 40, (j - 2) * .3); fs(j % 2 ? '#2f8a3c' : '#3aa04a', 2); } g.restore(); }
  const tk = sm(t, tar - .3, tar + .6); if (tk > 0) { g.save(); g.translate(540, lerp(-200, 700, eo(tk))); rr(-420, -110, 840, 220, 10); fs('#f4f0e4', 5); g.fillStyle = '#c0302a'; g.fillRect(-420, -110, 840, 16); text('WELCOME TO THE', 0, -40, 50, '#2a4aa0', 'Anton'); text('PHILIPPINES', 0, 40, 84, '#c0302a', 'Anton'); g.restore(); }
  L(540, 300, 1500, C.warm, .9, .08); lightPass(dim.day); };
// vendor: your cart at the corner, ten years; the truck; the cart taken
S.vendor = (t, u) => { const trk = wx('v2', 'truck'), baw = wx('v2', 'bawal'), kin = wx('v3', 'kinuha'), take = sm(t, kin - .2, kin + 1.6);
  cam(lerp(560, 600, sm(t, trk - .5, trk + 1)), lerp(920, 900, sm(u, 0, 4)), lerp(1.08, 1.0, sm(t, trk - .5, trk + 1)), 0, Math.max(0, Math.sin(Math.PI * seg(t, trk, trk + .6))) * 6, t);
  streetBG(t, {});
  const tx = lerp(1700, 860, eo(seg(t, trk - .4, trk + .9))) + take * 300; if (t > trk - .5) truck(tx, 1560, .9, t);
  kariton(lerp(300, 820, take), 1660, 1.0, t, { cold: t > baw, roll: take * 6 });
  person(260, 1880, 980, { t, ...YOU, eyes: t > baw ? 'wide' : 'open', smile: t < trk ? 1 : 0, sad: t > baw ? 1 : 0, mouth: t > baw && t < kin ? .25 : 0, arms: t > kin ? 'reach' : 'down', look: t > trk ? .7 : 0, lx: 1, rim: 'rgba(255,220,170,.4)' });
  if (t > baw - .3) { person(700, 1820, 900, { t, ...COP, eyes: 'open', arms: t > kin ? 'reach' : 'out', look: -.6, lx: -1 }); vest(700, 1820, 900); }
  if (t > T('v3') + .5) { const [hx, hy, r] = headOf(260, 1880, 980); tears(hx, hy, r, t, sm(t, T('v3') + .5, T('v3') + 1.2)); }
  L(540, 300, 1500, C.warm, .9, .08); lightPass(dim.day);
  if (t > baw - .1 && t < kin + .5) { reset(); tag('BAWAL NA DITO', 700, 560, RED, C.red, back(seg(t, baw - .1, baw + .25), 2)); } };
// lolo: the footbridge at night, his cardboard bed; a van, then the empty spot
S.lolo = (t, u) => { const van = wx('l2', 'van'), gone = sm(t, van + .2, van + 1.4), hid = wx('l3', 'itinago'); cam(lerp(520, 560, sm(u, 0, 10)), lerp(1060, 1100, sm(u, 0, 10)), lerp(1.25, 1.35, sm(u, 0, 10)), 0, 0, t);
  footbridge(t, {});
  rr(160, 1360, 700, 80, 4); fs('#b8986a', 3, '#6a5030'); text('KARTON', 560, 1400, 30, 'rgba(90,60,30,.6)', 'Anton'); L(520, 1300, 700, '255,220,150', .9, .15);
  if (gone < 1) { g.save(); g.globalAlpha = 1 - gone; g.save(); g.translate(300, 1300); g.rotate(-Math.PI / 2 + .1); face(0, 0, 110, { t, eyes: 'shut', tired: .8, skin: LOLO.skin, hair: LOLO.hair, lx: 1 }); g.restore();
    g.beginPath(); g.moveTo(380, 1290); g.quadraticCurveTo(600, 1250, 840, 1300); g.lineTo(840, 1370); g.lineTo(380, 1370); g.closePath(); fs('#6a5a4a', 4); for (let k = 0; k < 4; k++) curve([420 + k * 100, 1300], [450 + k * 100, 1330], [480 + k * 100, 1300], 3, 'rgba(0,0,0,.3)'); g.restore(); }
  rr(880, 1300, 110, 80, 10); fs('#3a6a3a', 4); circ(935, 1290, 22, '#3a6a3a');
  if (t > van - .8 && t < van + 2.4) { const vx = lerp(1600, 860, eo(seg(t, van - .8, van + .2))) - lerp(0, 1500, ei(seg(t, van + 1.4, van + 2.4))); g.save(); g.translate(vx, 1700); rr(-260, -240, 520, 200, 30); fs(lg(0, -240, 0, -40, ['#e8e8e8', '#a8a8b0']), 5); rr(-200, -220, 380, 80, 10); g.fillStyle = '#14161c'; g.fill(); for (const x of [-170, 170]) circ(x, -40, 46, '#0a0a0c'); g.restore(); }
  L(1000, 320, 1200, '255,220,150', .9, .12); lightPass('#4a5080');
  if (t > hid - .2) { reset(); tag('ITINAGO', 540, 560, RED, C.red, back(seg(t, hid - .2, hid + .2), 2)); } };
// the green wall goes up in front of your house; you watch from the window side
S.wall = (t, u) => { const har = wx('w1', 'harang'), up = sm(t, har - .8, har + .8); cam(CX, lerp(950, 880, sm(u, 0, 8)), lerp(1.12, 1.0, sm(u, 0, 8)), 0, 0, t);
  sky(t, { dusk: .5 }); shanties(t, 1380); road(t, 1380, {});
  greenWall(t, up, { top: 640 });
  person(300, 1900, 900, { t, ...ANAK, back: 1, lx: 1 }); person(680, 1950, 1060, { t, ...YOU, back: 1, lx: 1 });
  L(540, 300, 1400, C.warm, .8, .1); lightPass(dim.dusk); };
// commute: the road closed for the convoy; your wife among hundreds, three hours in the heat
S.commute = (t, u) => { const con = wx('c2', 'convoy'), tat = wx('c3', 'tatlong'), heat = sm(t, tat - .4, tat + 1.5); cam(CX, lerp(900, 860, heat), lerp(1.0, 1.1, heat), 0, 0, t);
  sky(t, { haze: .8, sun: [840, 260], sr: 90 }); g.save(); g.globalAlpha = .7; g.drawImage(TEX.city, -600, 480, 2400, 900); g.restore(); viaduct(t, { y: 380, train: 0 }); road(t, 1300, {});
  if (t > con - .6) for (let k = 0; k < 4; k++) suv(lerp(1600, -800, seg(t, con - .4 + k * .5, con + 2.5 + k * .5)), 1450, .9, t);
  barricade(300, 1420, 1.0); barricade(800, 1420, 1.0); person(560, 1420, 520, { t, ...COP, arms: 'out', eyes: 'open', lx: 1 });
  for (let i = 0; i < 8; i++) { const x = -60 + i * 160, y = 1640 + (i % 2) * 60; person(x, y, 600 + (i % 3) * 40, { t: t + i, hood: [HOODC, REDHOOD, GRNHOOD, ['#8a7a6a', '#6a5a4a', '#3a2a1a']][i % 4], skin: SKIN, eyes: 'open', tired: .5 + .3 * heat, sweat: heat, lx: 1 }); }
  person(560, 2000, 1100, { t, ...ASAWA, walk: heat > .5 ? t * 3 : null, eyes: 'open', tired: .4 + .5 * heat, sweat: .4 + .6 * heat, sad: 1, lx: 1, rim: 'rgba(255,230,180,.6)' });
  for (let k = 0; k < 8; k++) { const y = 1200 + k * 30; g.save(); g.globalAlpha = .06 * heat; line([[-200, y + Math.sin(t * 6 + k) * 6], [1300, y + Math.sin(t * 6 + k + 1) * 6]], 14, '#fff'); g.restore(); }
  lightPass('#b89a7a');
  if (t > tat - .2) { reset(); tag('3 ORAS', 540, 560, AMB, C.amb, back(seg(t, tat - .2, tat + .2), 2)); } };
// budget: 22.7 billion; what it could have been
S.budget = (t, u) => { const b2 = T('b2'), b3 = wx('b3', 'pampaganda'); cam(CX, 900, 1, 0, 0, t);
  grad('#1a1820', '#0a0a10', -400, 2300); for (let i = 0; i < 40; i++) { const p = ((t * .2 + hash(i)) % 1); coin(-100 + hash(i * 3) * 1280, -200 + p * 2300, 14 + 10 * hash(i), t * 4 + i); }
  const n = 22.7 * ss(seg(t, T('b1') + .5, wx('b1', 'bilyong') + .4)); reset(); g.save(); g.translate(CX, 640); glass(-470, -170, 940, 340, 40, 'rgba(255,200,90,.7)', 4, 'rgba(255,200,90,.6)');
  g.shadowColor = 'rgba(255,200,90,.9)'; g.shadowBlur = 30; text(`₱${n.toFixed(1)}`, 0, -20, 190, YEL, 'Anton', 'center', 12); g.shadowBlur = 0; text('BILYON · ASEAN 2026', 0, 110, 50, '#fff', 'Anton', 'center', 6); text('ayon sa mga ulat', 0, 160, 26, '#a8a8b8', 'Anton'); g.restore();
  const items = [['🏫', 'CLASSROOM', 'classroom'], ['💊', 'GAMOT', 'gamot'], ['💵', 'SAHOD', 'sahod']];
  items.forEach(([ic, s, w], i) => { const k = back(seg(t, wx('b2', w) - .1, wx('b2', w) + .25), 2); if (k <= 0) return; reset(); g.save(); g.translate(200 + i * 340, 1060); g.scale(k, k); glass(-150, -120, 300, 240, 30, 'rgba(255,255,255,.5)', 3);
    icon(i, 0, -30); text(s, 0, 70, 40, '#fff', 'Anton'); g.restore(); });
  if (t > b3 - .2) { const k = back(seg(t, b3 - .2, b3 + .2), 2); reset(); g.save(); g.translate(CX, 1060); g.scale(k, k); g.globalAlpha = .95; rr(-470, -120, 940, 240, 30); fs('rgba(192,48,42,.92)', 4, '#fff'); text('PAMPAGANDA NG IMAHE', 0, 0, 70, '#fff', 'Anton', 'center', 8); g.restore(); }
  cam(CX, 900, 1, 0, 0, t); L(540, 640, 900, '255,200,90', .6, .1); lightPass('#8a8070'); };
// hotel vs. home: the chandelier and buffet above, a candle and one can of sardines below
S.hotel = (t, u) => { const sar = wx('d2', 'sardinas'), half = sm(t, T('d2') - .3, T('d2') + .6); cam(CX, 900, 1, 0, 0, t);
  const yS = lerp(2400, 1100, half); g.save(); g.beginPath(); g.rect(-400, -400, 1900, yS + 400); g.clip(); g.translate(0, -560 * half);
  grad('#5a2a2a', '#2a1414', -400, 2300); g.drawImage(TEX.floorFront, -410, 1280, 1900, 1000); g.save(); g.globalAlpha = .25; g.globalCompositeOperation = 'overlay'; g.drawImage(TEX.wall, -400, -400, 1900, 1700); g.restore();
  chandelier(540, 200, 1.0, t); rr(40, 760, 1000, 70, 10); fs('#f4ecd8', 4); g.fillStyle = '#3a1a10'; g.fillRect(60, 830, 960, 400);
  dish(160, 740, 1, '#c8602a'); dish(380, 740, 1, '#e8c060'); dish(600, 740, 1, '#8a3a2a'); dish(830, 740, 1, '#6aa040');
  path([[420, 1300], [660, 1300], [900, 2300], [180, 2300]]); g.closePath(); g.fillStyle = '#a8202a'; g.fill();
  for (let i = 0; i < 4; i++) { const x = 120 + i * 280; person(x, 1750, 760, { t: t + i, outfit: 'shirt', hood: SUIT, legs: SUIT, skin: SKIN, smile: 1, eyes: 'open', lx: 1, ground: 0 }); }
  g.restore();
  if (half > 0) { const y0 = yS; g.save(); g.beginPath(); g.rect(-400, y0, 1900, 2000); g.clip();
    grad('#2a2a34', '#14141a', y0, 2300); g.save(); g.globalAlpha = .4; g.globalCompositeOperation = 'overlay'; g.drawImage(TEX.brick, -400, y0, 1900, 1200); g.restore();
    rr(140, 1500, 800, 60, 8); fs('#6a5040', 4); circ(540, 1460, 50, '#c8c8d0'); circ(540, 1460, 50, OL, 4); text('SARDINAS', 540, 1460, 20, '#c0302a', 'Anton'); line([[240, 1440], [240, 1500]], 12, '#f4ecd8'); ell(240, 1420, 10, 22); g.fillStyle = '#ffcf60'; g.fill(); L(240, 1420, 900, C.fire, .95 * flick(t), .45); L(540, 1700, 700, C.fire, .6 * flick(t), .1);
    person(300, 1980, 640, { t, ...YOU, eyes: 'open', sad: 1, arms: 'lap', sit: 1, lx: 1 }); person(560, 2000, 600, { t, ...ASAWA, eyes: 'open', sad: 1, arms: 'lap', sit: 1, lx: 1 }); person(800, 2000, 460, { t, ...ANAK, eyes: 'open', arms: 'lap', sit: 1, look: -.5, lookY: .5, lx: -1 });
    g.restore(); line([[-400, y0], [1500, y0]], 14, '#3aa058'); }
  lightPass('#6a5658'); };
// after: the wall comes down, the trash and traffic come back; your corner, empty
S.after = (t, u) => { const tin = wx('a2', 'tinanggal'), down = sm(t, tin - .2, tin + 1.2), hin = wx('a3', 'hindi'); cam(lerp(CX, 400, sm(t, hin - 1, hin + 1)), lerp(900, 960, sm(t, hin - 1, hin + 1)), lerp(1.0, 1.25, sm(t, hin - 1, hin + 1)), 0, 0, t);
  streetBG(t, { trash: down, closed: 1 }); greenWall(t, 1 - down, { top: 820 });
  if (down > .5) for (let k = 0; k < 6; k++) { const x = ((t * 120 + k * 380) % 2200) - 600; const cols = ['#e8c030', '#c0302a', '#2a6ab0', '#e8e8e8']; rr(x, 1460 + (k % 2) * 140, 300, 120, 20); fs(cols[k % 4], 4); for (const wx_ of [60, 240]) circ(x + wx_, 1580 + (k % 2) * 140, 30, '#0a0a0c'); }
  g.save(); g.setLineDash([18, 14]); rr(160, 1620, 380, 120, 10); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 6; g.stroke(); g.restore(); text('dati kong puwesto', 350, 1800, 30, 'rgba(255,255,255,.6)', 'Caveat');
  person(700, 1980, 980, { t, ...YOU, eyes: 'open', sad: 1, tired: .6, look: -.7, lookY: .4, lx: -1 });
  if (t > hin) { const [hx, hy, r] = headOf(700, 1980, 980); tears(hx, hy, r, t, sm(t, hin, hin + .6)); }
  L(540, 300, 1500, C.warm, .8, .08); lightPass(dim.dusk); };
// twist: the camera pulls back: the bright welcome front, and the dark houses behind it
S.twist = (t, u) => { const bis = wx('x2', 'bisita'); cam(CX, lerp(1050, 900, sm(u, 0, 4)), lerp(1.5, 1.0, sm(u, 0, 4)), 0, 0, t);
  sky(t, { night: .8 }); shanties(t, 1380); greenWall(t, 1, { top: 900 }); road(t, 1380, {});
  for (let k = 0; k < 3; k++) L(200 + k * 340, 1000, 520, '255,240,200', .9, .2);
  person(540, 1950, 900, { t, ...YOU, back: 1, lx: 1, rim: 'rgba(255,230,190,.5)' });
  lightPass('#2a2e48');
  if (t > bis - .2) { reset(); tag('PARA SA MGA BISITA LANG', 540, 560, RED, C.red, back(seg(t, bis - .2, bis + .2), 2)); } };
S.cta = (t, u) => { cam(CX, 900, lerp(1.08, 1.0, sm(u, 0, 3)), 0, 0, t); streetBG(t, { trash: 1, closed: 1, sky: { dusk: .6 } });
  person(540, 1950, 940, { t, ...YOU, eyes: 'open', sad: 1, lx: 1 }); lightPass(dim.dusk); bigCard(t, T('cta') + .1, TX.q1, TX.q2, RED, 'rgba(255,49,80,1)'); };
function icon(k, x, y) { g.save(); g.translate(x, y);
  if (k === 0) { path([[-70, -10], [0, -60], [70, -10]]); g.closePath(); fs('#c0302a', 4); rr(-60, -10, 120, 70, 4); fs('#f0e0b0', 4); rr(-14, 20, 28, 40, 3); fs('#7a5030', 3); rr(-48, 4, 22, 20, 2); fs('#9ac0e0', 2); rr(26, 4, 22, 20, 2); fs('#9ac0e0', 2); line([[0, -60], [0, -86]], 4, '#ddd'); path([[0, -86], [24, -78], [0, -70]]); g.closePath(); g.fillStyle = '#3a6ad0'; g.fill(); }
  else if (k === 1) { g.rotate(-.6); rr(-60, -24, 120, 48, 24); fs('#e8e8f0', 4); g.save(); rr(-60, -24, 60, 48, [24, 0, 0, 24]); g.fillStyle = '#d84a4a'; g.fill(); g.restore(); rr(-60, -24, 120, 48, 24); g.strokeStyle = OL; g.lineWidth = 4; g.stroke(); }
  else { for (let j = 0; j < 3; j++) { rr(-70 + j * 8, -40 + j * 12, 130, 64, 6); fs('#7ab06a', 3, '#2a5a2a'); circ(-5 + j * 8, -8 + j * 12, 16, '#5a8a4a'); text('₱', -5 + j * 8, -8 + j * 12, 22, '#e8f0d8', 'Anton'); } }
  g.restore(); }
function coin(x, y, r, rot = 0) { g.save(); g.translate(x, y); g.scale(Math.max(.15, Math.abs(Math.cos(rot))), 1); circ(0, 0, r, lg(-r, -r, r, r, ['#fff0a0', '#e0b030', '#8a6010'])); circ(0, 0, r, '#5a3a08', r * .12); g.restore(); }

// ---------- overlays ----------
function bigCard(t, t0, top, bottom, col = YEL, glowc = 'rgba(255,170,80,1)') {
  const k = back(seg(t, t0, t0 + .3), 1.7); if (k <= 0) return; reset(); g.save(); g.translate(CX, 360); g.scale(k, k);
  glass(-470, -150, 940, 300, 44, 'rgba(255,255,255,.65)', 4, 'rgba(255,255,255,.45)');
  g.font = '86px Anton'; const s1 = Math.min(1, 840 / g.measureText(top).width); g.save(); g.translate(0, -44); g.scale(s1, s1); g.shadowColor = glowc; g.shadowBlur = 24; text(top, 0, 0, 86, col, 'Anton', 'center', 10); g.restore();
  g.font = '64px Anton'; const s2 = Math.min(1, 820 / g.measureText(bottom).width); g.save(); g.translate(0, 66); g.scale(s2, s2); text(bottom, 0, 0, 64, '#fff', 'Anton', 'center', 8); g.restore(); g.restore();
}
function bloom() { reset(); g.globalCompositeOperation = 'screen'; g.globalAlpha = .24; g.filter = 'blur(16px)'; g.drawImage(cv, 0, 0); reset(); }
function vignette(a = .55) { reset(); g.fillStyle = rg(CX, H * .45, H * .22, H * .78, ['rgba(0,0,0,0)', `rgba(2,2,10,${a})`]); g.fillRect(0, 0, W, H); }
const SHOTS = []; { const ls = TL.lines; for (let i = 0; i < ls.length; i++) {
  const end = i < ls.length - 1 ? ls[i + 1].t0 : TL.dur;
  if (i && ls[i].shot === ls[i - 1].shot) { SHOTS[SHOTS.length - 1][1] = end; continue; }
  SHOTS.push([i ? SHOTS[SHOTS.length - 1][1] : 0, end, ls[i].shot]); } }
window.renderAt = (t) => {
  reset(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); LIGHTS = [];
  const sh = SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1], u = t - sh[0];
  ZK = 1; S[sh[2]](t, u);
  bloom(); vignette(.55);
  reset(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .07; g.drawImage(TEX.paper, 0, 0, W, H); reset();
  // a short dip at every cut so shots flow instead of jumping
  const dip = Math.max(0, 1 - u / .22); if (sh[0] > 0 && dip > 0) { reset(); g.fillStyle = `rgba(0,0,0,${.55 * dip})`; g.fillRect(0, 0, W, H); }
  if (sh[2] === 'hook') title(t, 1);
  if (sh[2] !== 'cta') captions(t);
};
window.fontsReady = Promise.all([document.fonts.load('80px Anton'), document.fonts.load('600 40px Caveat')]).then(() => true);
