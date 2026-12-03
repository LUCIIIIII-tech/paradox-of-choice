// ================= scenes: SALAMIN. A maya fights its own reflection in Mang Ben's side mirror from dawn to dusk. Then the truth (birds do this), then us (projection).
// Direction: every shot has a motivated, eased camera move (cubic in-out), a handheld drift on the fight, whip-ins on hard cuts, rack focus with depth of field,
// and the light follows the day: dawn, morning, noon, afternoon, dusk. Text on the CX axis, one chip at a time. =================
const S = {};
let CAPY = 1330;
const SCN = { h1: 'hook', h2: 'dawn', b1: 'park', b2: 'land', b3: 'fight', b4: 'mimic', b5: 'day', b6: 'dusk', x1: 'empty', s1: 'plate', p1: 'proj', p2: 'mirrors', p3: 'spent', r1: 'ask', z1: 'cta' };
const CHIPY = 300, SY = '#ffd040', SR = '#ff4a5a', SG = '#2ee07a';
const subAt = (t, cuts) => { let k = 0; for (let i = 0; i < cuts.length; i++) if (t >= cuts[i]) k = i + 1; return [k, k ? cuts[k - 1] : -1]; };
const wNth = (id, w, n) => { const l = LN[id]; let c = 0; for (const v of (l && l.words) || []) if (v[0].toLowerCase().replace(/[^a-z0-9']/g, '').startsWith(w)) { if (c++ === n) return v[1]; } return l ? l.t0 : 0; };
const lit = amb => { const k_ = keep(); lightPass(amb || '#2a2a34'); k_(); };
const flash = (t, t0, d = .3, col = '255,255,255') => { const q = t - t0; if (q < 0 || q > d) return; reset(); g.fillStyle = `rgba(${col},${1 - q / d})`; g.fillRect(0, 0, W, H); };
const dimAll = a => { reset(); g.fillStyle = `rgba(0,0,0,${a})`; g.fillRect(0, 0, W, H); };
const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
// the director's camera: from A to B over dur with cubic in-out; a handheld drift; a whip-in on the cut (the frame slides in fast and settles)
function shot(t, t0, dur, A, B, o = {}) { const p = eio(clamp((t - t0) / dur)), d = t - t0, hand = o.hand || 0, wh = o.whip ? o.whip * Math.exp(-d * 14) : 0;
  const hx = (Math.sin(t * 1.7) + Math.sin(t * 2.9 + 1) * .5) * hand, hy = (Math.cos(t * 1.3) + Math.sin(t * 3.7) * .4) * hand * .8;
  cam(lerp(A[0], B[0], p) + hx + wh, lerp(A[1], B[1], p) + hy, lerp(A[2], B[2], p), lerp(A[3] || 0, B[3] || 0, p) + (o.whip ? Math.exp(-d * 14) * .03 : 0), o.shake || 0, t); }
// lunges: a pulse toward the glass on each beat
const lunge = (t, beats, w = .35) => { let v = 0; for (const b of beats) { const q = (t - b) / w; if (q > -.2 && q < 1) v = Math.max(v, q < 0 ? 0 : Math.sin(Math.min(1, q) * Math.PI)); } return v; };
// feathers knocked loose, drifting down from the glass edge
function puff(t, t0, x, y, n = 8) { const d = t - t0; if (d < 0 || d > 2.2) return; for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (hash(i * 3 + t0) - .5) * 2.4, v = 260 + 260 * hash(i * 5 + t0); myFeather(x + Math.cos(a) * v * Math.min(d, .4) + Math.sin(d * 3 + i) * 30 * d, y + Math.sin(a) * v * Math.min(d, .4) + d * d * 140, 1.3, d * 3 + i, i % 2 ? '#8a6440' : '#d8ccb6'); } }
// fine dust in the light: life in every frame
function slMotes(t, tod, n = 40) { for (let i = 0; i < n; i++) { const x = (hash(i * 1.3) * 1300 + t * (8 + 14 * hash(i))) % 1300 - 100, y = (hash(i * 2.9) * 2000 + Math.sin(t * .5 + i) * 40) % 2000; circ(x, y, 1.6 + 2 * hash(i * 7), `rgba(${tod.key},${.25 + .3 * Math.sin(t * 2 + i) ** 2})`); } }

// ---- hook: the fight at its worst; its eye; the other bird is itself ----
S.hook = (t, u) => { const kl = wx('h1', 'kalaban'), [k, k0] = subAt(t, [kl - .06]), tod = todMix('afternoon');
  if (k === 0) { CAPY = 1700; const beats = [.0, .42, .84, 1.26, 1.68, 2.1, 2.52], dd = lunge(t, beats, .3); shot(t, -.1, 3, [800, 980, 1.2], [760, 960, 1.42], { hand: 10, shake: dd * 6 });
    const R = slMirrorShot(t, tod, { d: dd, pose: 'lunge', ph: t * 30, rot: -dd * .15, px: -20 }); for (const b of beats) puff(t, b + .12, R.edge, R.by - 120, 5); slMotes(t, tod); lit('#5a4c4c'); flash(t, -.2, .35);
    chip('1 IBON. 0 KALABAN. BUONG ARAW.', CX, CHIPY, t, -.3, SY, 58, { out: kl - .1 }); return; }
  CAPY = 1700; const d = t - k0, R0 = { edge: 430 + 250 * 1.15, by: 1000 }, ex = R0.edge + 364 - 244, ey = R0.by - 187; shot(t, k0, 2.4, [ex - 120, ey, 3.2], [R0.edge - 10, ey, 2.6], { hand: 3, whip: 260 });
  slMirrorShot(t, tod, { d: .3, pose: 'perch', eye: 1 }); dof(lerp(0, 3, clamp(d / 1.5))); lit('#4a4040'); amCut(t, k0);
  chip('ANG KALABAN NIYA...', CX, CHIPY, t, kl - .02, SR, 72, { out: wx('h1', 'siya') - .1 }); chip('SIYA RIN PALA', CX, CHIPY, t, wx('h1', 'siya') - .05, SY, 84, { out: E('h1') + .3 }); };

// ---- dawn: the old sedan under the mango tree; the maya comes in ----
S.dawn = (t, u) => { CAPY = 1760; const tod = todMix('dawn', 'morning', clamp(u / 6)), px = lerp(60, -60, eio(clamp(u / 4.5))); shot(t, T('h2'), 4.5, [540, 1150, 1.05], [560, 1100, 1.16]); slWide(t, tod, { px });
  const fk = clamp((t - wx('h2', 'maya') + .4) / 1.4); if (fk > 0) maya(lerp(1200, 540 + px * .7 - 160, eio(fk)), lerp(500, 1120, eio(fk)), 110, t, { pose: fk < 1 ? 'fly' : 'perch', flip: 1 }); slMotes(t, tod, 30); lit(tod.amb); amCut(t, T('h2'));
  chip('ANG MAYA', CX, CHIPY, t, wx('h2', 'maya') - .05, SY, 80, { out: wx('h2', 'salamin') - .1 }); chip('ANG SALAMIN NI MANG BEN', CX, CHIPY, t, wx('h2', 'salamin') - .05, SY, 62, { out: E('h2') + .3 }); };

// ---- every morning: Mang Ben parks and walks off; tilt up into the mango ----
S.park = (t, u) => { const mg = wx('b1', 'mangga'), [k, k0] = subAt(t, [mg - .3]), tod = todMix('morning');
  if (k === 0) { CAPY = 1760; const p = eio(clamp(u / 3.6)); shot(t, T('b1'), 3.6, [600, 1180, 1.12], [480, 1220, 1.22], { whip: -220 }); slWide(t, tod, { px: lerp(0, 40, p) }); mrFig(lerp(780, 160, p), 1830 + Math.sin(t * 8) * 4, .66, t, {}); slMotes(t, tod, 30); lit(tod.amb); amCut(t, T('b1'));
    chip('SI MANG BEN', CX, CHIPY, t, T('b1') + .05, SY, 80, { out: mg - .35 }); return; }
  CAPY = 1760; shot(t, k0, 2.4, [540, 900, 1.15], [560, 520, 1.35]); slWide(t, tod, { px: 40 }); slMotes(t, tod, 50); lit(tod.amb); amCut(t, k0); chip('SA ILALIM NG MANGGA', CX, CHIPY, t, mg - .05, SY, 66, { out: E('b1') + .3 }); };

// ---- the maya lands on the door; looks into the glass; there is another bird ----
S.land = (t, u) => { const dp = wx('b2', 'dumapong'), sl = wx('b2', 'salamin'), ib = wx('b2', 'ibang'), [k, k0] = subAt(t, [sl - .05, ib - .1]), tod = todMix('morning');
  if (k === 0) { CAPY = 1760; shot(t, T('b2'), 3, [700, 980, 1.0], [760, 990, 1.12], { whip: 220 }); const fk = clamp((t - dp + .5) / 1.2); slMirrorShot(t, tod, { noBird: fk < 1, noRefl: fk < 1, d: 0, pose: fk < 1 ? 'fly' : 'perch', px: 30 }); if (fk > 0 && fk < 1) { const bx = 430 + 288 + 364; maya(lerp(1300, bx, eio(fk)), lerp(400, 1000, eio(fk)), 520, t, { pose: 'fly', flip: 1 }); }
    slMotes(t, tod); lit(tod.amb); amCut(t, T('b2')); chip('ISANG UMAGA', CX, CHIPY, t, T('b2') + .05, SY, 76, { out: sl - .1 }); return; }
  CAPY = 1760; const d = t - k0; shot(t, k0, 3, [700, 960, 1.3], [700, 960, 1.6], { hand: 2 }); slMirrorShot(t, tod, { d: .1 + .05 * Math.sin(t * 3), pose: 'perch', rot: k === 2 ? -.08 : Math.sin(t * 2) * .04, px: 20 }); if (k === 2) { dof(0); reset(); g.fillStyle = `rgba(255,60,60,${.12 * clamp((t - k0) / .4)})`; g.fillRect(0, 0, W, H); }
  slMotes(t, tod); lit(tod.amb); amCut(t, k0); chip('TUMINGIN SA SALAMIN', CX, CHIPY, t, sl - .02, SY, 66, { out: ib - .15 }); chip('IBANG IBON?', CX, CHIPY, t, ib - .08, SR, 88, { out: E('b2') + .3 }); };

// ---- the fight: a cut on every verb; the real bird, the reflection, both ----
S.fight = (t, u) => { const V = [wx('b3', 'tinuka'), wx('b3', 'tumuka'), wNth('b3', 'sinugod', 0), wNth('b3', 'sinugod', 1)], [k, k0] = subAt(t, V.map(v => v - .04)), tod = todMix('morning', 'noon', clamp(u / 5));
  const ed = 430 + 288, dd = lunge(t, V.map(v => v + .02), .32), bx = ed + 364 - dd * 156, rx = 2 * ed - bx; const A = [[bx - 100, 960, 1.9], [rx + 80, 940, 1.9], [ed, 980, 1.3], [ed, 960, 2.3], [ed + 60, 1000, 1.1]][k];
  CAPY = 1760; shot(t, Math.max(0, k0), .6, A, [A[0], A[1] - 10, A[2] * 1.06], { hand: 8, shake: dd * 10, whip: k ? (k % 2 ? -280 : 280) : 0 }); slMirrorShot(t, tod, { d: dd, pose: 'lunge', ph: t * 34, rot: -dd * .2 }); for (const v of V) puff(t, v + .1, ed, 880, 6); slMotes(t, tod);
  lit(tod.amb); if (k) flash(t, k0, .12, '255,240,220');
  const C = ['TUKA', 'TUKA RIN', 'SUGOD', 'SUGOD RIN']; for (let i = 0; i < 4; i++) chip(C[i], CX, CHIPY, t, V[i] - .05, i % 2 ? SR : SY, 96, { out: i < 3 ? V[i + 1] - .08 : E('b3') + .3 }); };

// ---- every move copied: the camera sits on the glass edge, both birds in one rhythm ----
S.mimic = (t, u) => { const tod = todMix('noon'), beats = []; for (let b = T('b4'); b < E('b4') + .3; b += .55) beats.push(b); const dd = lunge(t, beats, .4), ed = 430 + 288;
  CAPY = 1760; shot(t, T('b4'), 4.5, [ed, 980, 1.25], [ed, 960, 1.55], { hand: 4 }); slMirrorShot(t, tod, { d: dd, pose: dd > .2 ? 'lunge' : 'perch', ph: t * 30, rot: -dd * .12 });
  // a thin bright line on the glass edge where the two meet
  g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = lg(ed - 20, 0, ed + 20, 0, ['rgba(255,255,255,0)', `rgba(255,250,230,${.3 + .4 * dd})`, 'rgba(255,255,255,0)']); g.fillRect(ed - 20, 600, 40, 700); g.restore(); slMotes(t, tod); lit(tod.amb); amCut(t, T('b4'));
  chip('GINAGAYA ANG BAWAT GALAW', CX, CHIPY, t, T('b4') + .05, SY, 60, { out: wx('b4', 'bawat') > T('b4') + .5 ? wNth('b4', 'bawat', 1) - .1 : E('b4') }); chip('SINASALUBONG ANG BAWAT ATAKE', CX, CHIPY, t, wNth('b4', 'bawat', 1) - .05, SR, 56, { out: E('b4') + .3 }); };

// ---- the day passes: noon to afternoon; the bird still fighting, slower ----
S.day = (t, u) => { const tg = wx('b5', 'tanghali'), hp = wx('b5', 'hapon'), hd = wNth('b5', 'hindi', 0), [k, k0] = subAt(t, [hp - .05, hd - .05]), kk = clamp(u / Math.max(1, E('b5') - T('b5'))), tod = todMix('noon', 'afternoon', eio(kk)), ed = 430 + 288;
  const slow = lerp(.5, 1.1, kk), beats = []; for (let b = T('b5'); b < E('b5') + .5; b += slow) beats.push(b); const dd = lunge(t, beats, .45) * lerp(1, .5, kk);
  CAPY = 1760; const A = [[ed + 100, 1000, 1.1], [ed - 40, 980, 1.35], [ed + 180, 980, 1.8]][k]; shot(t, Math.max(T('b5'), k0), 2.5, A, [A[0] + 30, A[1], A[2] * 1.08], { hand: 3, whip: k ? 220 : 0 });
  slMirrorShot(t, tod, { d: dd, pose: dd > .15 ? 'lunge' : 'perch', ph: t * lerp(30, 14, kk), eye: lerp(1, .7, kk), smudge: kk * .6, px: lerp(-60, 60, kk) });
  // the shadow of the mango sweeps across with the sun
  g.save(); g.globalAlpha = .35; g.fillStyle = '#000'; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(lerp(-200, 1300, kk) + i * 90 - 300, 700 + i * 130, 160, 50, .4, 0, TAU); g.fill(); } g.restore(); slMotes(t, tod, 60); lit(tod.amb); amCut(t, k0 > 0 ? k0 : T('b5'));
  chip('TANGHALI', CX, CHIPY, t, tg - .05, SY, 92, { out: hp - .1 }); chip('HAPON', CX, CHIPY, t, hp - .05, SY, 92, { out: hd - .1 }); chip('HINDI KUMAIN. HINDI UMALIS.', CX, CHIPY, t, hd - .05, SR, 58, { out: E('b5') + .3 }); };

// ---- dusk: Mang Ben comes back; feathers on the glass; blood on the bill; the bird on the cement ----
S.dusk = (t, u) => { const pb = wx('b6', 'pagbalik'), bl = wx('b6', 'balahibo'), dg = wx('b6', 'dugo'), nk = wx('b6', 'nakahiga'), [k, k0] = subAt(t, [bl - .05, dg - .05, nk - .05]), tod = todMix('dusk'), ed = 430 + 288;
  CAPY = 1760;
  if (k === 0) { shot(t, T('b6'), 3, [540, 1200, 1.1], [540, 1150, 1.2]); slWide(t, tod, { px: -30 }); mrFig(lerp(120, 330, eio(clamp(u / 2.6))), 1830, .66, t, { sil: 1 }); slMotes(t, tod, 20); lit(tod.amb); amCut(t, T('b6')); }
  if (k === 1) { shot(t, k0, 2.4, [ed + 40, 900, 1.6], [ed + 80, 900, 2.0], { whip: 260 }); slMirrorShot(t, tod, { noBird: 1, noRefl: 1, smudge: 1 }); lit(tod.amb); amCut(t, k0); }
  if (k === 2) { shot(t, k0, 2, [700, 1420, 1.7], [740, 1460, 2.0], { whip: -240 }); slGround(t, tod); maya(560, 1260, 560, t, { pose: 'down', eye: .35, blood: 1 }); lit(tod.amb); amCut(t, k0); }
  if (k === 3) { shot(t, k0, 3, [540, 1200, 1.4], [540, 1220, 1.15]); slGround(t, tod); maya(560 + Math.sin(t * 9) * 2, 1260, 560, t, { pose: 'down', eye: .3, blood: 1 }); lit(tod.amb); amCut(t, k0); }
  chip('PAGBALIK NI MANG BEN', CX, CHIPY, t, pb - .05, SY, 64, { out: bl - .1 }); chip('BALAHIBO SA SALAMIN', CX, CHIPY, t, bl - .05, SR, 66, { out: dg - .1 }); chip('DUGO SA TUKA', CX, CHIPY, t, dg - .05, SR, 80, { out: nk - .1 }); chip('HINDI NA MAKALIPAD', CX, CHIPY, t, nk - .05, SR, 72, { out: E('b6') + .3 }); };

// ---- no other bird: the empty glass; the narrator on "repleksyon" ----
S.empty = (t, u) => { const rp = wx('x1', 'repleksyon'), [k, k0] = subAt(t, [rp - .1]), tod = todMix('dusk'), ed = 430 + 288;
  if (k === 0) { CAPY = 1760; shot(t, T('x1'), 4, [500, 900, 1.25], [460, 900, 1.6]); slMirrorShot(t, tod, { noBird: 1, noRefl: 1 }); lit(tod.amb); amCut(t, T('x1'));
    chip('WALANG IBANG IBON', CX, CHIPY, t, T('x1') + .05, SY, 72, { out: wx('x1', 'ang') - .1 }); chip('BUONG ARAW, NILABANAN...', CX, CHIPY, t, wx('x1', 'ang') - .05, SY, 60, { out: rp - .12 }); return; }
  CAPY = 1500; cam(540, 960, lerp(1.0, 1.06, eio(clamp((t - k0) / 3))), 0, 0, t); slMirrorShot(t, tod, { noBird: 1, noRefl: 1 }); dof(7); cam(540, 960, 1, 0, 0, t); lit('#4a4258'); amHost(t, 540, 3900, 1.5, { enter: k0, lean: rp + .2 }); amCut(t, k0);
  chip('ANG SARILI NIYANG REPLEKSYON', CX, CHIPY, t, rp - .05, SR, 56, { out: E('x1') + .3 }); };

// ---- it's real: the field-guide plate ----
S.plate = (t, u) => { const tr = wx('s1', 'teritoryo'), [k, k0] = subAt(t, [tr - .3]); CAPY = 1760;
  if (k === 0) shot(t, T('s1'), 4, [540, 820, 1.25], [540, 860, 1.4], { whip: 240 }); else shot(t, k0, 2.2, [540, 1200, 1.3], [540, 1380, 1.6]);
  g.drawImage(slPlateC(), 0, 0); L(540, 700, 1300, '255,236,200', 1, .1); lit('#9a8c74'); amCut(t, Math.max(T('s1'), k0));
  chip('TOTOO ITO', CX, CHIPY, t, T('s1') + .05, SG, 88, { out: tr - .35 }); chip('AKALA NILA: KARIBAL SA TERITORYO', CX, CHIPY, t, tr - .3, SY, 52, { out: E('s1') + .3 }); };

// ---- projection: a man at the bathroom mirror, his reflection darker than he is ----
S.proj = (t, u) => { const pj = wx('p1', 'projection'), at = wx('p1', 'atin'), [k, k0] = subAt(t, [pj - .1, at - .2]); CAPY = 1760; bg('#0c0c10');
  const A = [[540, 1000, 1.0], [540, 820, 1.3], [540, 700, 1.9]][k]; shot(t, Math.max(T('p1'), k0), 3, A, [A[0], A[1] - 20, A[2] * 1.1], { whip: k ? 200 : 0 });
  g.fillStyle = lg(0, 0, 0, 1920, ['#2a2e34', '#16181c']); g.fillRect(-400, -400, 1900, 2800); for (let i = 0; i < 12; i++) for (let j = 0; j < 18; j++) { g.strokeStyle = 'rgba(255,255,255,.04)'; g.lineWidth = 3; g.strokeRect(-200 + i * 130, -200 + j * 130, 130, 130); }
  slWallMirror(540, 760, 560, 700, t, () => { slShadowPerson(540, 1000, 1.5, 1, k ? .9 : .4); }); mrFig(540, 2250, 1.05, t, {}); L(540, 400, 700, '230,236,255', 1, .2); lit('#3a3e48'); amCut(t, Math.max(T('p1'), k0));
  if (k >= 1) { reset(); g.save(); const kk = back(clamp((t - pj + .1) / .3), 1.6); g.translate(CX, 1500); g.scale(kk, kk); g.font = '150px Anton'; g.textAlign = 'center'; g.fillStyle = '#fff'; g.shadowColor = 'rgba(255,60,60,.8)'; g.shadowBlur = 40; g.fillText('PROJECTION', 0, 0); g.restore(); }
  chip('HINDI LANG IBON', CX, CHIPY, t, T('p1') + .05, SY, 76, { out: pj - .12 }); chip('ANG KINAIINISAN MO SA IBA', CX, CHIPY, t, wx('p1', 'ang') - .05, SR, 58, { out: at - .25 }); chip('MADALAS, NASA ATIN DIN', CX, CHIPY, t, at - .2, SY, 64, { out: E('p1') + .3 }); };

// ---- three mirrors: the one you envy, the co-worker, the feed; all of them show you ----
S.mirrors = (t, u) => { const kt = wx('p2', 'katrabahong'), so = wx('p2', 'social'), ms = wx('p2', 'minsan'), [k, k0] = subAt(t, [kt - .05, so - .05, ms - .05]); CAPY = 1760; bg('#0c0c10');
  shot(t, Math.max(T('p2'), k0), 2.6, [540, 960, 1.05], [540, 940, 1.16], { whip: k ? (k % 2 ? 240 : -240) : 0 });
  if (k === 0) { g.fillStyle = lg(0, 0, 0, 1920, ['#3a2e24', '#120e0a']); g.fillRect(-400, -400, 1900, 2800); slWallMirror(540, 820, 560, 760, t, () => { slShadowPerson(540, 1060, 1.4, 1, .3); g.fillStyle = 'rgba(255,214,120,.5)'; g.beginPath(); g.moveTo(470, 640); g.lineTo(500, 590); g.lineTo(540, 630); g.lineTo(580, 590); g.lineTo(610, 640); g.closePath(); g.fill(); }, ['#e6c25a', '#b08a2a', '#6a4a0e']); L(540, 600, 700, '255,220,160', 1, .2); lit('#3a3026'); }
  if (k === 1) { g.fillStyle = lg(0, 0, 0, 1920, ['#1a2430', '#0a0e14']); g.fillRect(-400, -400, 1900, 2800); n3Piece(pkR(150, 520, 780, 520), ['#2a2e34', '#16181c', '#08090a'], { lw: 5, inner: () => { g.fillStyle = lg(0, 540, 0, 1020, ['#2a4a7a', '#101a2a']); g.fillRect(170, 540, 740, 480); slShadowPerson(540, 1000, 1.1, .9, .5); } }); n3Piece(pkR(470, 1040, 140, 120), ['#3a3e44', '#1a1c20', '#08090a'], { lw: 4 }); n3Piece(pkR(60, 1160, 960, 60), ['#6a4a2a', '#4a321a', '#20140a'], { lw: 4 }); L(540, 780, 700, '150,190,255', 1, .25); lit('#22262e'); }
  if (k === 2) { g.fillStyle = '#0a0a0e'; g.fillRect(-400, -400, 1900, 2800); n3Piece([[330, 420, 1], [750, 420, 1], [750, 1300, 1], [330, 1300, 1]], ['#2a2a30', '#141418', '#060608'], { lw: 6, inner: () => { g.fillStyle = lg(0, 440, 0, 1280, ['#f0f2f6', '#c8ccd4']); g.fillRect(350, 440, 380, 840); for (let i = 0; i < 3; i++) { g.fillStyle = '#d8dce4'; g.fillRect(370, 470 + i * 270, 340, 240); slShadowPerson(540, 650 + i * 270, .45, .9, .4); } } }); L(540, 860, 700, '220,230,255', 1, .25); lit('#2a2c34'); }
  if (k === 3) { g.fillStyle = lg(0, 0, 0, 1920, ['#1c1a20', '#08080a']); g.fillRect(-400, -400, 1900, 2800); for (let i = 0; i < 3; i++) slWallMirror(200 + i * 340, 900, 240, 420, t, () => slShadowPerson(200 + i * 340, 1050, .7, 1, .6)); L(540, 800, 900, '230,236,255', 1, .2); lit('#2a2a34'); }
  amCut(t, Math.max(T('p2'), k0));
  chip('ANG KINAIINGGITAN MO', CX, CHIPY, t, T('p2') + .05, SY, 66, { out: kt - .1 }); chip('ANG KATRABAHONG KINAKALABAN', CX, CHIPY, t, kt - .05, SR, 56, { out: so - .1 }); chip('ANG HINDI MO MATIIS ONLINE', CX, CHIPY, t, so - .05, SR, 58, { out: ms - .1 }); chip('SALAMIN LANG SILA', CX, CHIPY, t, ms - .05, SY, 80, { out: E('p2') + .3 }); };

// ---- spent: the maya on the cement; the mirror without a scratch ----
S.spent = (t, u) => { const pr = wx('p3', 'pero'), wl = wx('p3', 'wala'), [k, k0] = subAt(t, [pr - .05, wl - .1]), tod = todMix('dusk'); CAPY = 1760;
  if (k === 0) { shot(t, T('p3'), 4, [560, 1240, 1.6], [560, 1260, 1.9]); slGround(t, tod); maya(560 + Math.sin(t * 9) * 2, 1260, 560, t, { pose: 'down', eye: .4, blood: 1 }); }
  else { shot(t, k0, 3, [520, 900, k === 1 ? 1.3 : 1.6], [480, 900, k === 1 ? 1.45 : 2.1], { whip: k === 1 ? 240 : 0 }); slMirrorShot(t, tod, { noBird: 1, noRefl: 1 }); }
  lit(tod.amb); amCut(t, Math.max(T('p3'), k0));
  chip('PAGOD KA, SUGATAN KA', CX, CHIPY, t, wx('p3', 'pagod') - .05, SR, 64, { out: pr - .1 }); chip('ANG KALABAN MO: HINDI NAPAGOD', CX, CHIPY, t, pr - .05, SY, 54, { out: wl - .12 }); chip('KASI WALA SIYA', CX, CHIPY, t, wl - .08, SY, 84, { out: E('p3') + .3 }); };

// ---- ask yourself: your own shape appears in the glass ----
S.ask = (t, u) => { const ak = wx('r1', 'ako'), tod = todMix('dusk'), ed = 430 + 288; CAPY = 1760; shot(t, T('r1'), 5, [460, 920, 1.3], [430, 900, 1.9]);
  slMirrorShot(t, tod, { noBird: 1, noRefl: 1, ghost: () => slShadowPerson(430, 1040, .9, clamp((t - T('r1') - .8) / 2), clamp((t - ak + .3) / .4)) }); lit(tod.amb); amCut(t, T('r1'));
  chip('KALABAN BA TALAGA?', CX, CHIPY, t, T('r1') + .2, SY, 72, { out: ak - .3 }); chip('O AKO LANG \'TO?', CX, CHIPY, t, ak - .25, SR, 84, { out: E('r1') + .3 }); };

// ---- the next morning the maya flies off; comment, send; the narrator's closing line ----
S.cta = (t, u) => { const dk = wx('z1', 'dark'), [k, k0] = subAt(t, [dk - .1]), tod = todMix('dawn', 'morning', clamp(u / 4));
  if (k === 0) { CAPY = 1560; shot(t, T('z1'), 5, [620, 980, 1.2], [600, 880, 1.05]); const fk = clamp(u / 3.5), ed = 430 + 288; slMirrorShot(t, tod, { noBird: 1, noRefl: 1 }); maya(lerp(ed + 364, 1300, eio(fk)), lerp(1000, 200, eio(fk)), lerp(520, 300, fk), t, { pose: 'fly', flip: 0, rot: -.3 }); slMotes(t, tod); lit(tod.amb);
    railIcon('comment', t, wx('z1', 'comment') - .1, 1290); if (t > wx('z1', 'send') - .1) railIcon('share', t, wx('z1', 'send') - .1, 1430);
    chip('MAY SALAMIN KA BANG KINAKALABAN?', CX, CHIPY, t, T('z1') + .05, SY, 52, { out: wx('z1', 'oo') - .1 }); chip('OO O HINDI?', CX, CHIPY, t, wx('z1', 'oo') - .05, SG, 88, { out: wx('z1', 'send') - .1 }); chip('I-SEND SA LAGING MAY KAAWAY', CX, CHIPY, t, wx('z1', 'send') - .05, SY, 56, { out: dk - .15 }); return; }
  CAPY = 1500; cam(540, 960, lerp(1.0, 1.08, eio(clamp((t - k0) / 3))), 0, 0, t); slMirrorShot(t, tod, { noBird: 1, noRefl: 1 }); dof(7); dimAll(.2); cam(540, 960, 1, 0, 0, t); lit('#3a3a48'); amHost(t, 540, 3900, 1.5, { enter: k0, lean: k0 + 1.2 }); amCut(t, k0); bigCard(t, k0, 'DARK PSYCHE', 'NANDITO AKO PARA SABIHIN', SY); };
const bg = c => { g.fillStyle = c; g.fillRect(-600, -600, 2280, 3200); };
