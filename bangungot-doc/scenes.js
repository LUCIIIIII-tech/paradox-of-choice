// ================= scenes: BANGUNGOT, the documentary. Bright and clean; a visual change every 2-3 s =================
const S = {};
let CAPY = 1330;
const SCN = { h1: 'hook', h2: 'hook', h3: 'map', h4: 'title', h5: 'title', a1: 'word', a2: 'word', a3: 'lola', b1: 'records', b2: 'records', b3: 'records', c1: 'world', c2: 'world', c3: 'world', c4: 'world',
  d1: 'ecg', d2: 'ecg', d3: 'heart', d4: 'heart', d5: 'heart', e1: 'family', e2: 'family', f1: 'clinic', f2: 'clinic', f3: 'clinic', z1: 'end' };
function camK(t, K, shake = 0) { let i = 0; while (i < K.length - 1 && t > K[i + 1][0]) i++; const a = K[i], b = K[Math.min(K.length - 1, i + 1)], u = b[0] > a[0] ? ss(clamp((t - a[0]) / (b[0] - a[0]))) : 1; cam(lerp(a[1], b[1], u), lerp(a[2], b[2], u), lerp(a[3], b[3], u), 0, shake, t); return [lerp(a[1], b[1], u), lerp(a[2], b[2], u), lerp(a[3], b[3], u)]; }
function parchment(t, seed = 1) { g.fillStyle = rg(540, 860, 100, 1300, ['#f6ecd6', '#eadcbc', '#cdb88e']); g.fillRect(-600, -600, 2300, 3200); grain(-600, -600, 2300, 3200, 900, 'rgba(110,80,40,A)', 0, seed); grain(-600, -600, 2300, 3200, 800, 'rgba(255,255,255,A)', 1, seed + 2);
  for (let k = 0; k < 6; k++) { ell(100 + hash(k * 3 + seed) * 900, 200 + hash(k * 7 + seed) * 1500, 60 + 80 * hash(k), 40 + 60 * hash(k * 2)); g.fillStyle = 'rgba(160,120,60,.06)'; g.fill(); } }

// the bedroom at dawn, side view, lit like the daga lab: one warm lamp, cool window, deep shadow
function bedRoom2(t, o = {}) { g.drawImage(BEDTEX, -HR.ox, -HR.oy); candle(520, 608, t, .9); dawnShaft(t, o.dawn === undefined ? 1 : o.dawn);
  nightstand(170, 1520, t, { ring: o.ring === undefined ? 1 : o.ring, lamp: o.lamp }); const b = sleepBed(300, 1520, 760, t, { expr: o.expr, still: o.still }); standFan(1010, 1640, .75, t, 1); tsinelas(420, 1640, .9); tsinelas(560, 1665, .9, '#2a6ab0');
  L(460, 1280, 520, '255,214,160', .55, .08); return b; }
const DAMB = '#2e2a38';

S.hook = (t, u) => { const h2 = T('h2'), hi = wx('h1', 'hindi'), d = wx('h2', 'dalawampu'), sk = wx('h2', 'sakit'), sy = wx('h2', 'sintomas');
  if (t < h2) camK(t, [[0, 520, 1230, 1.42], [hi, 500, 1250, 1.6], [h2, 480, 1260, 1.75]]); else camK(t, [[h2, 520, 1260, 2.0], [T('h3'), 520, 1260, 2.2]]);
  const b = bedRoom2(t, {});
  const ak = ss(seg(t, hi - .4, hi + .4)); if (ak > 0) momArm(lerp(b.shoulder[0] - 200, b.shoulder[0] + 10, ak), lerp(b.shoulder[1] - 330, b.shoulder[1] - 120, ak), t, t > hi + .4 ? .8 : 0, { rot: -.35, u: 66 });
  lightPass(DAMB);
  if (t < h2) bigCard(t, -1, 'HINDI NA NAGISING', 'ANG TOTOO SA BANGUNGOT', '#ff4a5a', 'rgba(255,60,70,1)');
  chip('28 TAONG GULANG', 470, 330, t, d, '#ffd040', 64); chip('WALANG SAKIT', 470, 470, t, sk - .1, '#5aff9a', 58); chip('WALANG SINTOMAS', 470, 600, t, sy - .1, '#5aff9a', 58); };

// ---- the board: the investigation lives on a cork board leaning on the lab wall ----
const BD = { x: 150, y: 420, w: 780, h: 1020 };
function boardSet(t) { labSet(t); corkboard(BD.x, BD.y, BD.w, BD.h); }
S.map = (t, u) => { const h3 = T('h3'), pi = wx('h3', 'pilipino'), tt = wx('h3', 'taon');
  camK(t, [[h3, 470, 900, 1.9], [pi, 520, 930, 1.05], [T('h4'), 520, 930, 1.0]]); boardSet(t); const P = phPaper(BD.x + 40, BD.y + 50, BD.w - 80, BD.h - 100, t, { S: 66 });
  PHDOTS.forEach((d, i) => { const k = seg(t, pi - .2 + i * .14, pi + i * .14); if (k <= 0) return; const [x, y] = P(d), pu = (t - pi - i * .14) % 1.3; g.save(); g.globalAlpha = Math.max(0, 1 - pu / 1.3) * .7; circ(x, y, 14 + pu * 44, 'rgba(255,60,60,.9)', 4); g.restore(); g.save(); g.translate(x, y); g.scale(back(k, 2), back(k, 2)); pin(0, 0); g.restore(); });
  [[BD.x + 30, BD.y + 30], [BD.x + BD.w - 30, BD.y + 30], [BD.x + 30, BD.y + BD.h - 30], [BD.x + BD.w - 30, BD.y + BD.h - 30]].forEach(([x, y]) => pin(x, y, '#c8a050'));
  labLit({ extra: () => L(540, 930, 600, WARM, .7, .08) }); chip('PILIPINAS', 470, 300, t, h3 + .1, '#ffffff', 60, { out: tt - .2 }); chip('TAON-TAON', 470, 300, t, tt, '#ff4a5a', 72); };

S.title = (t, u) => { const h4 = T('h4'), bg = wx('h4', 'bangungot'), pn = wx('h4', 'panaginip'), mu = wx('h4', 'multo'), h5 = T('h5'), si = wx('h5', 'siyensya'), du = wx('h5', 'dugo');
  if (t < h5) { camK(t, [[h4, 540, 900, 1.12], [h5, 540, 920, 1.2]]); boardSet(t); phPaper(BD.x + 40, BD.y + 50, BD.w - 80, BD.h - 100, t, { S: 66 });
    polaroid(320, 640, -.08, t); indexCard(330, 1150, 300, 190, .05, ['PANAGINIP'], { k: back(seg(t, pn - .1, pn + .2), 2), size: 58 }); indexCard(740, 1150, 260, 190, -.06, ['MULTO'], { k: back(seg(t, mu - .1, mu + .2), 2), size: 58 });
    labLit(); crossOut(330, 1160, 280, seg(t, pn + .35, pn + .8)); crossOut(740, 1160, 240, seg(t, mu + .35, mu + .8));
    reset(); stamp('BANGUNGOT', 470, 760, seg(t, bg - .1, bg + .25), -.06, '#d8202a', 120); }
  else { camK(t, [[h5, 540, 1040, 1.05], [du, 560, 1000, 1.18], [T('a1'), 580, 980, 1.22]]); labSet(t); monitor(640, 300, 340, 200, t, { bpm: 62 }); heartJar(470, 1530, t, { pulse: true });
    const dk = ss(seg(t, du - .5, du + .3)); if (dk > 0) dna(860, 1050, 560, t, dk); labLit({ extra: () => { L(470, 1180, 500, '255,140,120', .7, .1); if (dk > 0) L(860, 1050, 500, '255,90,90', dk, .2); } });
    chip('ANG SIYENSYA', 470, 300, t, si - .2, '#7affb0', 60, { out: du - .3 }); chip('NASA DUGO MO?', 470, 300, t, du, '#ff4a5a', 72); } };

// ---- a1: the word on index cards; a2: the night, the moan, then silence ----
S.word = (t, u) => { const a2 = T('a2'), bo = wx('a1', 'bangon'), un = wx('a1', 'ungol');
  if (t < a2) { camK(t, [[T('a1'), 540, 960, 1.1], [a2, 540, 980, 1.18]]); boardSet(t); polaroid(770, 600, .08, t);
    const kb = back(seg(t, bo - .1, bo + .2), 2), ku = back(seg(t, un - .1, un + .2), 2), kw = back(seg(t, un + .5, un + .8), 2);
    indexCard(330, 860, 340, 230, -.05, ['BANGON', 'bumangon, gumising'], { k: kb, size: 76 }); indexCard(720, 900, 320, 230, .06, ['UNGOL', 'daing sa tulog'], { k: ku, size: 76 });
    if (kw > 0) { yarn([330, 950], [540, 1150], seg(t, un + .4, un + .9)); yarn([720, 990], [540, 1150], seg(t, un + .4, un + .9)); } indexCard(540, 1190, 480, 200, 0, ['BANGUNGOT'], { k: kw, size: 84, col: '#b8181e' }); labLit(); }
  else { const um = wx('a2', 'umuungol'), hi = wx('a2', 'hirap'), ta = wx('a2', 'tahimik'), still = t > ta - .1;
    camK(t, [[a2, 520, 1220, 1.5], [ta, 470, 1290, 2.1], [T('a3'), 470, 1290, 2.2]], still ? 0 : .4); const b = bedRoom2(t, { ring: 0, lamp: 0, dawn: 0, expr: 'worried', still: still ? 1 : 0 });
    if (!still) { const hx = b.head[0], hy = b.head[1]; g.save(); for (let k = 0; k < 4; k++) { const p = (t * .9 + k / 4) % 1; g.globalAlpha = Math.sin(p * Math.PI) * .8; g.font = `600 ${44 + p * 20}px Caveat`; g.fillStyle = '#e8eef8'; g.fillText(k % 2 ? 'mmh...' : 'hhh...', hx + 40 + p * 160, hy - 90 - p * 150); } g.restore();
      if (t > hi) for (let k = 0; k < 3; k++) curve([hx + 70, hy - 10 + k * 10], [hx + 110, hy - 30 + k * 12], [hx + 150, hy - 10 + k * 14], 3, 'rgba(220,230,250,.5)'); }
    L(760, 520, 800, '150,180,250', .9, .14); L(b.head[0], b.head[1], 380, '170,190,240', .7, .05); lightPass('#1c2034');
    chip('HIRAP HUMINGA', 470, 330, t, hi, '#9ab8ff', 58, { out: ta - .2 }); chip('TAHIMIK NA.', 470, 330, t, ta, '#ff4a5a', 70); } };

S.lola = (t, u) => { const a3 = T('a3'), bu = wx('a3', 'busog'); camK(t, [[a3, 540, 1000, 1.05], [bu, 470, 1080, 1.35], [T('b1'), 460, 1090, 1.4]]); kitchenSet(t); lightPass('#2a2434');
  reset(); bubble(470, 380, 1, pop(t, a3 + .3), 'HUWAG MATULOG NANG BUSOG!', '#fff8e8', '#2a1a0a'); chip('SABI NG MATATANDA', 470, 540, t, a3 + .7, '#ffd040', 46); };

// ---- the records: Manila, 1948 to 1982 ----
S.records = (t, u) => { const b1 = T('b1'), y1 = wx('b1', '1948'), b2 = T('b2'), la = wx('b2', 'lalaki'), ed = wx('b2', 'edad'), b3 = T('b3'), da = wx('b3', 'dahilan');
  if (t < b3) { camK(t, [[b1, 520, 1080, 1.0], [b2, 520, 1060, 1.06], [b3, 520, 1060, 1.1]]); labSet(t); fileBox(470, 1500, t, 6, { k: seg(t, b1, b1 + 1.6) }); clipboard(860, 1530, .62, t, 3, { tally: Math.floor(clamp((t - b2) / 3) * 12) }); stopwatch(170, 1560, 70, 0, { rot: -.2 }); labLit();
    if (t < b2) { const yr = Math.round(lerp(1948, 1982, ss(seg(t, y1, y1 + 2.4)))); timerCard(470, 340, t, String(yr), 'MAYNILA', '#ffd040', back(seg(t, b1, b1 + .3), 2)); }
    else { const k = back(seg(t, b2, b2 + .3), 2); if (k > 0) { reset(); g.save(); g.translate(470, 420); g.scale(k, k); glass(-400, -190, 800, 380, 30, '#7ab8ff', 4, '#7ab8ff'); for (let i = 0; i < 20; i++) { const ki = seg(t, b2 + .2 + i * .05, b2 + .4 + i * .05); manIcon(-315 + (i % 10) * 70, -40 + Math.floor(i / 10) * 150, ki * .95, i === 13 ? '#6a6a7a' : (t > la ? '#7ab8ff' : '#f4efe2')); } g.restore(); }
      chip('EDAD 20 HANGGANG 40', 470, 700, t, ed, '#ffd040', 58); } }
  else { camK(t, [[b3, 540, 980, 1.05], [da, 540, 960, 1.15], [T('c1'), 540, 960, 1.18]]); labSet(t); paperSheet(540, 960, 660, 880, -.02, ['Puso: normal', 'Utak: normal', 'Baga: normal', 'Lason: wala', 'Sanhi: ???'], { title: 'ULAT NG AUTOPSY', fs: 62 }); labLit({ extra: () => L(540, 960, 600, WARM, .8, .05) });
    reset(); stamp('WALANG DAHILAN', 470, 1100, seg(t, da - .1, da + .25), -.08, '#d8202a', 90); } };

// ---- the world: the same death in other countries ----
S.world = (t, u) => { const c1 = T('c1'), am = wx('c1', 'amerika'), c2 = T('c2'), c3 = T('c3'), pa = wx('c3', 'pareho'), c4 = T('c4'), po = wx('c4', 'pokkuri'), ii = wx('c4', 'iisang');
  camK(t, [[c1, 470, 880, 1.25], [c2, 520, 840, 1.1], [c3, 540, 900, 1.05], [c4, 600, 820, 1.2], [ii - .3, 540, 930, 1.0], [T('d1'), 540, 930, 1.0]]); boardSet(t); const P = asiaPaper(BD.x + 40, BD.y + 50, BD.w - 80, BD.h - 100, t, { S: 15, c0: [120, 22] });
  const pm = P([121, 14.6]), pl = P([102.6, 19]), pj = P([139.7, 35.7]); pin(pm[0], pm[1]); pin(pl[0], pl[1], '#2a6ad0'); if (t > po - .3) pin(pj[0], pj[1], '#e8b020');
  indexCard(720, 580, 300, 170, .05, ['AMERIKA', 'dekada 80'], { k: back(seg(t, am - .2, am + .1), 2), size: 56, pinc: '#2a6ad0' }); yarn(pl, [720, 520], seg(t, am, am + .6), '#2a6ad0');
  indexCard(330, 1080, 300, 170, -.04, ['PILIPINAS', 'bangungot'], { k: back(seg(t, c1 + .2, c1 + .5), 2), size: 52 }); indexCard(770, 900, 260, 170, .05, ['JAPAN', 'pokkuri'], { k: back(seg(t, po - .2, po + .1), 2), size: 52, pinc: '#e8b020' });
  const kk = seg(t, ii - .2, ii + .8); yarn(pm, pl, kk); yarn(pl, pj, kk); yarn(pj, pm, kk); labLit();
  if (t > c2 && t < c3 + .1) { const k = back(seg(t, c2, c2 + .3), 2); reset(); g.save(); g.translate(470, 360); g.scale(k, k); glass(-400, -140, 800, 280, 30, '#ffd040', 4, '#ffd040'); text('100+', -230, 0, 130, '#ffd040', 'Anton'); text('REFUGEE', 120, -40, 56, '#fff', 'Anton'); text('NAMATAY SA TULOG', 120, 34, 40, '#fff', 'Anton'); g.restore(); }
  reset(); stamp('PAREHO', 470, 760, seg(t, pa - .1, pa + .25) * (1 - seg(t, c4 - .2, c4)), -.08, '#d8202a', 110); chip('IISANG PARAAN', 470, 330, t, ii, '#ff4a5a', 70); };

// ---- the ECG and the discovery ----
S.ecg = (t, u) => { const d1 = T('d1'), y9 = wx('d1', '1992'), gu = wx('d1', 'guhit'), d2 = T('d2'), ku = wx('d2', 'kuryente'), br = wx('d2', 'brugada');
  camK(t, [[d1, 540, 980, 1.0], [gu, 560, 960, 1.15], [d2, 560, 960, 1.2], [T('d3'), 560, 960, 1.25]]); labSet(t); const ex = 140, ey = 720, ew = 800, eh = 480;
  const draw = () => { ecgPaper(ex, ey, ew, eh); txt('V1', ex + 40, ey + 40, 32, '#7a2a2a'); txt('V2', ex + 40, ey + 280, 32, '#7a2a2a'); ecgTrace(ex + 20, ey + 160, ew - 40, 90, t, { type: 'b', per: 250, rev: seg(t, d1, d1 + 2.5) }); ecgTrace(ex + 20, ey + 400, ew - 40, 80, t, { type: 'b', per: 250, rev: seg(t, d1 + .3, d1 + 2.8) }); };
  draw(); const lk = ss(seg(t, gu - .5, gu + .3)); labLit();
  if (lk > 0) { const lx = lerp(1100, ex + 20 + 250 * 1.42, lk), ly = ey + 150; lens(lx, ly, 150, t, draw, 2); if (t > gu + .3) { g.save(); g.globalAlpha = seg(t, gu + .3, gu + .8); circ(lx, ly, 175, '#ff3a4a', 6); g.restore(); } }
  timerCard(470, 340, t, '1992', 'ECG', '#ffd040', back(seg(t, y9 - .1, y9 + .2), 2) * (1 - seg(t, br - .3, br))); reset(); stamp('BRUGADA SYNDROME', 470, 380, seg(t, br - .1, br + .25), -.05, '#d8202a', 84);
  chip('DEPEKTO SA KURYENTE NG PUSO', 470, 1170, t, ku, '#ffd040', 50); };

// ---- the heart stops beating and starts trembling ----
S.heart = (t, u) => { const d3 = T('d3'), ng = wx('d3', 'nagugulo'), d4 = T('d4'), na = wx('d4', 'nanginginig'), mi = wx('d4', 'minuto'), d5 = T('d5');
  if (t < d5) { const vf = t > ng - .1; camK(t, [[d3, 540, 1060, 1.0], [ng, 520, 1100, 1.2], [d4, 500, 1120, 1.35], [d5, 500, 1120, 1.45]], vf ? .6 : 0); labSet(t); monitor(640, 300, 340, 200, t, vf ? { vf: 1, vfFrom: 0, col: '#ff5a5a', bpm: '---' } : { bpm: 48 }); heartJar(470, 1530, t, { vf, pulse: !vf, wires: true });
    labLit({ extra: () => { L(470, 1170, 520, vf ? '255,80,80' : '255,140,120', .8, vf ? .25 : .1); } });
    chip('BUMABAGAL ANG TIBOK', 470, 330, t, d3 + .4, '#9ab8ff', 54, { out: ng - .2 }); chip('NAGUGULO ANG KURYENTE', 470, 330, t, ng, '#ff4a5a', 60, { out: d4 - .1 }); chip('FIBRILLATION', 470, 330, t, na, '#ff4a5a', 72);
    if (t > mi - .2) { const left = Math.max(0, 180 - (t - mi) * 40); timerCard(470, 520, t, '0' + Math.floor(left / 60) + ':' + String(Math.floor(left % 60)).padStart(2, '0'), 'MINUTO', '#ff4a5a', back(seg(t, mi - .2, mi + .1), 2)); } }
  else { const un = wx('d5', 'ungol'), hu = wx('d5', 'huminto'); camK(t, [[d5, 500, 1240, 1.6], [hu, 470, 1290, 2.1], [T('e1'), 470, 1290, 2.2]]); const b = bedRoom2(t, { ring: 0, lamp: 0, dawn: 0, expr: 'worried', still: t > hu ? 1 : 0 });
    if (t < hu) { const hx = b.head[0], hy = b.head[1]; g.save(); for (let k = 0; k < 3; k++) { const p = (t * .8 + k / 3) % 1; g.globalAlpha = Math.sin(p * Math.PI) * .7; g.font = `600 ${44 + p * 16}px Caveat`; g.fillStyle = '#e8eef8'; g.fillText('hhh...', hx + 40 + p * 140, hy - 90 - p * 130); } g.restore(); }
    L(760, 520, 800, '150,180,250', .9, .14); L(b.head[0], b.head[1], 380, '170,190,240', .7, .05); lightPass('#1c2034'); chip('HINDI UNGOL. HINGAL.', 470, 330, t, un + .3, '#ff4a5a', 64); } };

// ---- the family wall: it runs in the blood ----
S.family = (t, u) => { const e1 = T('e1'), nm = wx('e1', 'namamana'), e2 = T('e2'), ka = wx('e2', 'kamaganak'), du = wx('e2', 'dugo');
  camK(t, [[e1, 540, 640, 1.45], [ka, 540, 900, 1.2], [du, 680, 1150, 1.55], [T('f1'), 690, 1160, 1.6]]); plasterWall(-400, -400, 1500, 1500, '#4a4238', 81); rr(-400, 1480, 1900, 30, 0); fs('#2a1e14', 3, INKC); tileFloor(-400, 1510, 1500, 2600, '#4a3e32', '180,170,150', 83);
  const rb = ss(seg(t, ka, ka + .6)); portrait(540, 450, 210, 260, t, { sepia: 1, grey: 1, mus: 1, ribbon: rb, label: 'LOLO' }); portrait(320, 820, 200, 250, t, { sepia: 1, mus: 1, ribbon: seg(t, ka + .3, ka + .9), label: 'TITO', shirt: '#c8d0d8' }); portrait(760, 820, 200, 250, t, { label: 'TATAY', shirt: '#d8c8b0' });
  portrait(320, 1170, 190, 240, t, { label: 'KUYA', shirt: '#b8c8e0' }); const qk = seg(t, du - .3, du + .2); portrait(760, 1170, 190, 240, t, { empty: 1, label: 'IKAW?' });
  const yk = seg(t, nm, nm + 1.2); yarn([540, 590], [320, 690], yk); yarn([540, 590], [760, 690], yk); yarn([320, 950], [320, 1050], seg(t, nm + .5, nm + 1.4)); yarn([760, 950], [760, 1050], seg(t, nm + .5, nm + 1.4));
  rr(180, 1400, 720, 40, 4); fs('#4a2e18', 4, INKC); candle(260, 1400, t, 1); candle(820, 1400, t, 1); stoNino(540, 1400, .7); for (let k = 0; k < 5; k++) circ(420 + k * 20, 1385, 12, ['#f4f0e6', '#e8c8d0'][k % 2]);
  if (qk > 0) { glow(760, 1170, 300, '255,60,60', .5 * qk); L(760, 1170, 400, '255,80,80', qk, .2); } L(540, 700, 900, WARM, .6, .05); lightPass('#221e28'); chip('NAMAMANA', 470, 300, t, nm, '#ff4a5a', 72, { out: du - .3 }); chip('NASA DUGO MO RIN?', 470, 300, t, du, '#ff4a5a', 66); };

// ---- what to do ----
S.clinic = (t, u) => { const f1 = T('f1'), ec = wx('f1', 'ecg'), f2 = T('f2'), al = wx('f2', 'alak'), bu = wx('f2', 'busog'), lgr = wx('f2', 'lagnat'), f3 = T('f3'), dv = wx('f3', 'device');
  if (t < f2) { camK(t, [[f1, 540, 1000, 1.0], [ec, 540, 900, 1.12], [f2, 540, 900, 1.15]]); labSet(t); monitor(170, 640, 740, 420, t, { bpm: 68 }); labLit({ extra: () => L(540, 850, 600, '80,255,160', .6, .1) });
    chip('ANG MAGANDANG BALITA', 470, 330, t, f1 + .1, '#7affb0', 56, { out: ec - .2 }); chip('SIMPLENG ECG', 470, 330, t, ec, '#7affb0', 76); }
  else if (t < f3) { camK(t, [[f2, 540, 1200, 1.0], [f3, 540, 1200, 1.05]]); labSet(t); bottle(260, 1470, 120, 360, 1, 'rgba(160,100,20,.8)', .7, 1); ell(540, 1462, 150, 20); fs('#f4f4f0', 4, INKC); g.beginPath(); g.moveTo(410, 1458); g.bezierCurveTo(420, 1300, 660, 1300, 670, 1458); g.closePath(); fs(rg(520, 1370, 10, 180, ['#ffffff', '#ece8e0', '#c8c4b8']), 4, INKC); thermo(830, 1420, 1, .9); labLit();
    for (const [x, t0, s] of [[260, al, 'ALAK'], [540, bu, 'BUSOG'], [830, lgr, 'LAGNAT']]) { const k = back(seg(t, t0 - .1, t0 + .2), 2); if (k <= 0) continue; reset(); g.save(); g.translate(Math.min(x, 760), 1010); g.scale(k, k); glass(-120, -60, 240, 120, 20, '#ff4a5a', 4, '#ff4a5a'); text(s, 0, 4, 54, '#fff', 'Anton'); g.restore(); g.save(); g.translate(Math.min(x, 760), 880); g.scale(k, k); line([[-40, -40], [40, 40]], 16, '#ff3a4a'); line([[40, -40], [-40, 40]], 16, '#ff3a4a'); g.restore(); }
    chip('BAGO MATULOG', 470, 330, t, f2 + .2, '#ffd040', 64); }
  else { camK(t, [[f3, 540, 960, 1.0], [dv, 520, 820, 1.25], [T('z1'), 520, 820, 1.3]]); labSet(t); xrayBox(190, 360, 700, 980, t, { k: seg(t, dv - .3, dv + .4) }); labLit({ amb: '#262230' }); chip('ICD: NAGRE-RESTART NG PUSO', 470, 1180, t, dv + .2, '#9ad8ff', 50); } };

S.end = (t, u) => { const z1 = T('z1'), gu = wx('z1', 'gumising'), wake = t > gu; camK(t, [[z1, 500, 1250, 1.6], [gu, 480, 1270, 1.8], [z1 + 8, 480, 1270, 1.85]]); const b = bedRoom2(t, { expr: wake ? 'hope' : 'sleep' });
  momArm(b.shoulder[0] + 10, b.shoulder[1] - 120, t, 0, { rot: -.35, u: 66 }); lightPass(DAMB);
  chip('I-SEND MO SA LALAKING MAHAL MO', 470, 330, t, z1 + .2, '#ffd040', 56); chip('BAKA ITO ANG GUMISING SA KANYA', 470, 470, t, gu - .2, '#7affb0', 50); };
