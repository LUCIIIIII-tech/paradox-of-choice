// ================= scenes: BAKIT NANINIGARILYO KAHIT NAKAKAMATAY. Daga look: one hero per shot on the lamp-lit lab bench, the set softened behind; all text on the CX axis, one chip at a time. =================
const S = {};
let CAPY = 1330;
const SCN = { h1: 'hook', h2: 'store', h3: 'smoke', c1: 'save', b1: 'brain', b2: 'graph', b3: 'loop', c2: 'comment', b4: 'hundred', b5: 'heal', b6: 'dial', z1: 'cta' };
const CHIPY = 300;
const wNth = (id, w, n) => { const l = LN[id]; let c = 0; for (const v of (l && l.words) || []) if (v[0].toLowerCase().replace(/[^a-z0-9']/g, '').startsWith(w)) { if (c++ === n) return v[1]; } return l ? l.t0 : 0; };
// the ashtray with one cigarette resting on its notch, burning (or stubbed when out > 0)
function ysTray(t, x, y, s, o = {}) { ysAshtray(x, y, s, t, { n: o.n || 9 }); const out = o.out || 0; g.save(); g.translate(x + 30 * s, y - 40 * s); g.rotate(-.45 + .5 * out); ysCigT(0, 0, s * .95, 0, t, { len: lerp(300, 190, out), lit: 1 - out }); g.restore();
  const tx = x + 30 * s + Math.cos(-.45 + .5 * out) * lerp(300, 190, out) * s * .95, ty = y - 40 * s + Math.sin(-.45 + .5 * out) * lerp(300, 190, out) * s * .95; if (out < 1) { L(tx, ty, 300, '255,120,40', .9 * (1 - out), .35); ysSmoke(tx, ty, t, (o.smoke || 1) * (1 - out * .7), o.sh || 800); } return [tx, ty]; }

// ---- hook: frame 0 the lighter strikes under the hand; on "sinindihan" the tip catches ----
S.hook = (t, u) => { CAPY = 1330; const sn = wx('h1', 'sinindihan'), p = ss(clamp(u / 4)); const cm = () => cam(lerp(500, 470, p), lerp(640, 600, p), lerp(1.7, 1.9, p), 0, t < .25 ? 5 * (1 - t / .25) : 0, t); cm();   // tight on the hand and the tip, as the user framed it
  ysSet(t, { lamp: .25, blur: 7 });
  const lit = sm(t, sn, sn + .35), ap = sm(t, .3, sn), fl = sm(t, -.2, .1) * (1 - sm(t, sn + .5, sn + .9));
  const tip = ysCigHand2(760, 520, 560, t, { rot: 1.15, lit });
  ysFistLighter(lerp(tip[0] + 120, tip[0] + 4, ap), lerp(tip[1] + 640, tip[1] + 500, ap), 440, t, { flame: fl, spark: t < .5 ? t / .5 : 0 });
  if (lit > 0) { L(tip[0], tip[1], 420 * lit, '255,120,40', 1.1 * lit, .4); ysSmoke(tip[0], tip[1], t, lit, 900); }
  const k_ = keep(); ysLight(t, { k: .55, x: tip[0], y: tip[1] + 200, amb: '#1e1a24' }); k_();
  if (t < .2) { reset(); g.fillStyle = `rgba(255,230,190,${.45 * (1 - t / .2)})`; g.fillRect(0, 0, W, H); }
  chip('ALAM NIYA', CX, CHIPY, t, -.3, '#ffd040', 84, { out: sn - .1 }); chip('PERO SININDIHAN PA RIN', CX, CHIPY, t, sn - .05, '#ff4a5a', 66, { out: E('h1') + .3 }); };

// ---- the sari-sari window: the jar of loose sticks, a hand on the counter, one stick handed over ----
S.store = (t, u) => { CAPY = 1330; const hd = wx('h2', 'hundred'), al = wNth('h2', 'alam', 0), p = ss(clamp(u / 7)); cam(lerp(560, 640, p), lerp(800, 900, p), lerp(1.25, 1.5, p), 0, 0, t);
  ysStore(t, { reach: seg(t, T('h2'), T('h2') + 1.2), take: seg(t, hd + .6, hd + 1.8) }); const k_ = keep(); lightPass('#2a2018'); k_();
  chip('SA PILIPINAS', CX, CHIPY, t, T('h2') + .1, '#ffd040', 76, { out: hd - .3 }); chip('100,000+ PATAY KADA TAON', CX, CHIPY, t, hd - .25, '#ff4a5a', 66, { out: al - .1 }); chip('ALAM NILA', CX, CHIPY, t, al - .05, '#ffd040', 84, { out: E('h2') + .3 }); };

// ---- why: the ashtray on the bench, the smoke gathering into a brain outline; a stopwatch for the ten seconds ----
S.smoke = (t, u) => { CAPY = 1330; const tn = wx('h3', 'ten'), ut = wx('h3', 'utak'), p = ss(clamp(u / 6)); cam(540, lerp(1120, 1000, p), lerp(1.25, 1.08, p), 0, 0, t);
  ysSet(t); ysTray(t, 540, 1430, 1.45, { sh: 1000, smoke: 1.3 });
  const b = sm(t, ut - .4, ut + .6); if (b > 0) { L(540, 620, 800, '220,220,240', .8 * b, .2); g.save(); g.globalAlpha = b * .8; g.translate(540, 640); g.scale(1.05, 1.05); g.strokeStyle = 'rgba(225,225,235,.85)'; g.lineWidth = 12; g.lineCap = 'round'; g.setLineDash([26, 14]); g.lineDashOffset = -t * 40; g.stroke(SP(BRAINP, 3)); g.restore(); }
  if (t > tn - .1) stopwatch(860, 1180, 120, 10 * sm(t, tn - .1, tn + 9.9), { rot: .15 });
  const k_ = keep(); ysLight(t, { x: 540, y: 1200 }); k_();
  chip('BAKIT?', CX, CHIPY, t, T('h3') + .05, '#ff4a5a', 96, { out: wx('h3', 'hindi') - .1 }); chip('HINDI DAHIL MAHINA', CX, CHIPY, t, wx('h3', 'hindi') - .05, '#ffd040', 70, { out: wx('h3', 'may') - .1 }); chip('MAY NANGYAYARI SA UTAK', CX, CHIPY, t, wx('h3', 'may') - .05, '#ffd040', 64, { out: E('h3') + .3 }); };

// ---- save ----
S.save = (t, u) => { CAPY = 1330; cam(540, lerp(1000, 1040, ss(clamp(u / 3))), lerp(1.08, 1.15, ss(clamp(u / 3))), 0, 0, t); ysSet(t); ysTray(t, 540, 1430, 1.45); dof(4); const k_ = keep(); ysLight(t, { x: 540, y: 1200 }); k_();
  reset(); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(0, 0, W, H); railIcon('save', t, T('c1') + .05, 1560); chip("I-SAVE MO 'TO", CX, CHIPY, t, T('c1') + .05, '#ffd040', 80, { out: E('c1') + .3 }); };

// ---- ten seconds: nicotine up the vessel, the brain plate, the reward path lights ----
S.brain = (t, u) => { CAPY = 1330; const nc = wx('b1', 'nicotine'), dp = wx('b1', 'dopamine'), p = ss(clamp(u / 7)); cam(lerp(560, 500, p), lerp(960, 900, p), lerp(1.02, 1.22, p), 0, 0, t);
  ysSet(t, { blur: 6 }); const run = sm(t, nc - .2, dp - .3); ysVessel(t, run, 200, 2000, 700, 1460); ysBrainPlate(560, 900, 1.4, t, { nic: run, reward: sm(t, dp - .3, dp + .4) });
  if (t < dp + 1) stopwatch(220, 1500, 110, run * 10, { rot: -.2 });
  const k_ = keep(); ysLight(t, { x: 520, y: 860 }); k_();
  chip('NICOTINE: 10 SEGUNDO', CX, CHIPY, t, T('b1') + .1, '#2ee07a', 68, { out: dp - .1 }); chip('DOPAMINE: "GUSTO KO PA"', CX, CHIPY, t, dp - .05, '#ffd040', 64, { out: E('b1') + .3 }); };

// ---- the drop: ink sawtooth on graph paper, the red withdrawal band hatched in ----
S.graph = (t, u) => { CAPY = 1420; const ir = wx('b2', 'iritable'), sd = wx('b2', 'sindi'), p = ss(clamp(u / 7)); cam(lerp(560, 600, p), lerp(1000, 960, p), lerp(1.05, 1.18, p), 0, 0, t);
  ysSet(t); ysPaper(540, 990, 960, 1000, -.025, 31); ysInkGraph(t, clamp(.15 + .85 * seg(t, T('b2'), E('b2'))), { band: sm(t, ir - .3, ir + .3) }); const k_ = keep(); ysLight(t, { x: 600, y: 960 }); k_();
  chip('MABILIS MAWALA', CX, CHIPY, t, T('b2') + .1, '#ffd040', 76, { out: ir - .1 }); chip('IRITABLE · BALISA', CX, CHIPY, t, ir - .05, '#ff4a5a', 72, { out: sd - .1 }); chip('KAYA SINDI ULIT', CX, CHIPY, t, sd - .05, '#ffd040', 76, { out: E('b2') + .3 }); };

// ---- the reveal: the loop around the full ashtray goes red ----
S.loop = (t, u) => { CAPY = 1420; const tt = wx('b3', 'totoo'), p = ss(clamp(u / 8)); cam(540, lerp(960, 920, p), lerp(1.0, 1.12, p), 0, t > tt && t < tt + .4 ? 4 * Math.exp(-(t - tt) * 8) : 0, t);
  ysSet(t); ysTray(t, 540, 960, .95, { n: 16, sh: 500, smoke: .7 }); ysLoop(t, sm(t, tt, tt + .6), { t0: T('b3') + .2 }); const k_ = keep(); ysLight(t, { x: 540, y: 920 }); k_();
  chip('AKALA: PINAPAKALMA', CX, CHIPY, t, T('b3') + .1, '#2ee07a', 70, { out: tt - .1 }); chip('YOSI RIN ANG GUMAWA', CX, CHIPY, t, tt - .05, '#ff4a5a', 70, { out: E('b3') + .3 }); };

// ---- comment ----
S.comment = (t, u) => { CAPY = 1420; cam(540, 920, lerp(1.12, 1.18, ss(clamp(u / 4))), 0, 0, t); ysSet(t); ysTray(t, 540, 960, .95, { n: 16, sh: 500, smoke: .7 }); ysLoop(t, 1, { t0: -9 }); dof(4); const k_ = keep(); ysLight(t, { x: 540, y: 920 }); k_();
  reset(); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(0, 0, W, H); railIcon('comment', t, T('c2') + .05, 1290); chip('ILANG TAON NA?', CX, CHIPY, t, T('c2') + .05, '#ffd040', 80, { out: E('c2') + .3 }); };

// ---- the quit numbers: a carton of 100, half pushed down, six ringed green ----
S.hundred = (t, u) => { CAPY = 1560; const kl = wx('b4', 'kalahati'), sx = wx('b4', 'six'), p = ss(clamp(u / 8)); cam(lerp(540, 560, p), lerp(1000, 960, p), lerp(1.0, 1.1, p), 0, 0, t);
  ysSet(t); ysCarton(t, sm(t, kl, kl + .8), sm(t, sx, sx + .5), u * 1.2); const k_ = keep(); ysLight(t, { x: 560, y: 960, r: 1100 }); k_();
  chip('ANG HIRAP TUMIGIL', CX, CHIPY, t, T('b4') + .1, '#ffd040', 72, { out: kl - .1 }); chip('50% SUMUSUBOK', CX, CHIPY, t, kl - .05, '#ffd040', 76, { out: sx - .1 }); chip('6% LANG NAGTATAGUMPAY', CX, CHIPY, t, sx - .05, '#2ee07a', 66, { out: E('b4') + .3 }); };

// ---- the body heals: the bedside monitor on the bench, the heartbeat slowing ----
S.heal = (t, u) => { CAPY = 1330; const tw = wx('b5', 'twenty'), it = wx('b5', 'isang'), p = ss(clamp(u / 8)); cam(lerp(540, 560, p), lerp(880, 840, p), lerp(1.05, 1.2, p), 0, 0, t);
  ysSet(t); cshadow(540, 1150, 500, 50, .6); ysECG(t, sm(t, tw, it)); const k_ = keep(); ysLight(t, { x: 540, y: 840 }); k_();
  chip('HINDI IMPOSIBLE', CX, CHIPY, t, T('b5') + .1, '#2ee07a', 76, { out: tw - .1 }); chip('20 MINUTO: BUMABABA ANG HEART RATE', CX, CHIPY, t, tw - .05, '#2ee07a', 52, { out: it - .1 }); chip('1 TAON: KALAHATI ANG RISK SA PUSO', CX, CHIPY, t, it - .05, '#2ee07a', 52, { out: E('b5') + .3 }); };

// ---- the quitline: the hand taps 1 5 5 8 on the words ----
S.dial = (t, u) => { CAPY = 1560; const taps = [[wx('b6', 'one'), '1'], [wNth('b6', 'five', 0), '5'], [wNth('b6', 'five', 1), '5'], [wx('b6', 'eight'), '8']];
  cam(540, lerp(1000, 960, ss(clamp(u / 6))), lerp(1.0, 1.08, ss(clamp(u / 6))), 0, 0, t); ysSet(t);
  let typed = '', press = null, pk = 0; for (const [tt, d] of taps) { if (t >= tt) { typed += d; const q = t - tt; if (q < .3) { press = d; pk = 1 - q / .3; } } }
  const nx = taps.find(x => x[0] > t), goal = nx ? KEYPOS[nx[1]] : KEYPOS['8'], prev = [...taps].reverse().find(x => x[0] <= t), from = prev ? KEYPOS[prev[1]] : [200, 600];
  const mv = nx ? ss(seg(t, (prev ? prev[0] : T('b6')), nx[0])) : 1, fx = 540 + lerp(from[0], goal[0], mv), fy = 1000 + lerp(from[1], goal[1], mv) - (1 - Math.abs(mv * 2 - 1)) * 40;
  ysDial(t, typed, { press, pk }); ysPointHand(fx, fy, 380, t, 2.51);
  const k_ = keep(); ysLight(t, { x: 540, y: 900 }); k_();
  chip('LIBRE ANG TULONG', CX, CHIPY, t, T('b6') + .1, '#2ee07a', 76, { out: wx('b6', 'one') - .1 }); chip('QUITLINE 1558', CX, CHIPY, t, wx('b6', 'one') - .05, '#ffd040', 90, { out: E('b6') + .3 }); };

// ---- share: the cigarette stubbed out, the last thread of smoke ----
S.cta = (t, u) => { CAPY = 1330; cam(540, lerp(1120, 1060, ss(clamp(u / 4))), lerp(1.2, 1.3, ss(clamp(u / 4))), 0, 0, t); ysSet(t); ysTray(t, 540, 1430, 1.45, { out: sm(t, T('z1'), T('z1') + .8), sh: 600 }); const k_ = keep(); ysLight(t, { x: 540, y: 1200 }); k_(); railIcon('share', t, T('z1') + .05, 1430);
  bigCard(t, T('z1') + .2, 'I-SEND SA TAONG', 'GUSTO MONG MAKASAMANG TUMANDA', '#ffd040'); };
