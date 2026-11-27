// ================= scenes: BAKIT NANINIGARILYO KAHIT NAKAKAMATAY. Hook on frame 0 (the lighter strikes), the PH numbers, the brain in ten seconds, the loop reveal, the quit numbers, the quitline. Daga look; all text on the CX axis, one chip at a time. =================
const S = {};
let CAPY = 1330;
const SCN = { h1: 'hook', h2: 'store', h3: 'smoke', c1: 'save', b1: 'brain', b2: 'graph', b3: 'loop', c2: 'comment', b4: 'hundred', b5: 'heal', b6: 'dial', z1: 'cta' };
const CHIPY = 300, NDIM = '#16121a';
const wNth = (id, w, n) => { const l = LN[id]; let c = 0; for (const v of (l && l.words) || []) if (v[0].toLowerCase().replace(/[^a-z0-9']/g, '').startsWith(w)) { if (c++ === n) return v[1]; } return l ? l.t0 : 0; };

// ---- hook: frame 0 the lighter strikes (spark), the flame comes up; on "sinindihan" the tip catches and glows ----
S.hook = (t, u) => { CAPY = 1640; const sn = wx('h1', 'sinindihan'), p = ss(clamp(u / 4.5)); cam(lerp(520, 600, p), lerp(1040, 980, p), lerp(1.0, 1.5, p), 0, t < .25 ? 5 * (1 - t / .25) : 0, t);
  const fl = sm(t, -.2, .12), ap = sm(t, .4, sn), lit = sm(t, sn, sn + .35);
  L(300, 900, 800, '255,190,130', .9, .2); ysLighterShot(t, { flame: fl * (1 - sm(t, sn + .5, sn + .9)), spark: t < .5 ? t / .5 : 0, approach: ap, lit }); const k_ = keep(); lightPass(NDIM); k_();
  if (t < .2) { reset(); g.fillStyle = `rgba(255,230,190,${.45 * (1 - t / .2)})`; g.fillRect(0, 0, W, H); }
  chip('ALAM NIYA', CX, CHIPY, t, -.3, '#ffd040', 84, { out: sn - .1 }); chip('PERO SININDIHAN PA RIN', CX, CHIPY, t, sn - .05, '#ff4a5a', 66, { out: E('h1') + .3 }); };

// ---- the sari-sari window: a hand on the counter, one loose stick handed over ----
S.store = (t, u) => { CAPY = 1330; const hd = wx('h2', 'hundred'), al = wNth('h2', 'alam', 0), p = ss(clamp(u / 9)); cam(lerp(540, 680, p), lerp(900, 1020, p), lerp(1.0, 1.3, p), 0, 0, t);
  ysStore(t, { reach: seg(t, T('h2'), T('h2') + 1.2), take: seg(t, hd + .6, hd + 1.8) }); dof(2); const k_ = keep(); lightPass('#1a1410'); k_();
  chip('SA PILIPINAS', CX, CHIPY, t, T('h2') + .1, '#ffd040', 76, { out: hd - .3 }); chip('100,000+ PATAY KADA TAON', CX, CHIPY, t, hd - .25, '#ff4a5a', 66, { out: al - .1 }); chip('ALAM NILA', CX, CHIPY, t, al - .05, '#ffd040', 84, { out: E('h2') + .3 }); };

// ---- why: the smoke from a lit stick in the ashtray rises and gathers into a brain outline; a ten-second ring ----
S.smoke = (t, u) => { CAPY = 1330; const tn = wx('h3', 'ten'), p = ss(clamp(u / 6)); cam(540, lerp(1100, 960, p), lerp(1.15, 1.0, p), 0, 0, t);
  ysPlate(t, '18,16,22'); ysAshtray(540, 1250, 1.2, t, { n: 7 }); g.save(); g.translate(560, 1215); g.rotate(-.5); ysCig(0, 0, .9, 0, t, { len: 300, lit: 1, smokeH: 900, smokeK: 1.4 }); g.restore();
  const b = sm(t, wx('h3', 'utak') - .4, wx('h3', 'utak') + .6); if (b > 0) { L(540, 560, 800, '220,220,240', .9 * b, .2); g.save(); g.globalAlpha = b * .8; g.translate(540, 560); g.scale(1.1, 1.1); g.strokeStyle = 'rgba(220,220,230,.8)'; g.lineWidth = 10; g.setLineDash([30, 16]); g.lineDashOffset = -t * 40; g.stroke(SP(BRAINP, 3)); g.restore(); }
  if (t > tn - .1) ysTimer(540, 940, 110, '10', sm(t, tn - .1, E('h3') + .3));
  const k_ = keep(); lightPass('#14121a'); k_();
  chip('BAKIT?', CX, CHIPY, t, T('h3') + .05, '#ff4a5a', 96, { out: wx('h3', 'hindi') - .1 }); chip('HINDI DAHIL MAHINA', CX, CHIPY, t, wx('h3', 'hindi') - .05, '#ffd040', 70, { out: wx('h3', 'may') - .1 }); chip('MAY NANGYAYARI SA UTAK', CX, CHIPY, t, wx('h3', 'may') - .05, '#ffd040', 64, { out: E('h3') + .3 }); };

// ---- save ----
S.save = (t, u) => { CAPY = 1330; cam(540, 1000, 1.05, 0, 0, t); ysPlate(t, '18,16,22'); ysAshtray(540, 1250, 1.2, t, { n: 7 }); g.save(); g.translate(560, 1215); g.rotate(-.5); ysCig(0, 0, .9, 0, t, { len: 300, lit: 1, smokeH: 900 }); g.restore(); dof(5); const k_ = keep(); lightPass('#14121a'); k_();
  reset(); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 0, W, H); railIcon('save', t, T('c1') + .05, 1560); chip("I-SAVE MO 'TO", CX, CHIPY, t, T('c1') + .05, '#ffd040', 80, { out: E('c1') + .3 }); };

// ---- ten seconds: nicotine up the vessel to the brain, the reward path lights, dopamine ----
S.brain = (t, u) => { CAPY = 1330; const nc = wx('b1', 'nicotine'), dp = wx('b1', 'dopamine'), p = ss(clamp(u / 8)); cam(lerp(540, 520, p), lerp(900, 820, p), lerp(1.0, 1.15, p), 0, 0, t);
  ysPlate(t); const run = sm(t, nc - .2, dp - .3); ysVessel(t, run, 120, 1750, 655, 1150); ysBrain(560, 760, 1.1, t, { nic: run, reward: sm(t, dp - .3, dp + .4) });
  if (t < dp) ysTimer(220, 1180, 90, String(Math.max(0, 10 - Math.floor(run * 10))), run);
  const k_ = keep(); lightPass('#12141c'); k_();
  chip('NICOTINE: 10 SEGUNDO', CX, CHIPY, t, T('b1') + .1, '#2ee07a', 68, { out: dp - .1 }); chip('DOPAMINE: "GUSTO KO PA"', CX, CHIPY, t, dp - .05, '#ffd040', 64, { out: E('b1') + .3 }); };

// ---- the drop: the sawtooth, the red withdrawal band ----
S.graph = (t, u) => { CAPY = 1360; const ir = wx('b2', 'iritable'), sd = wx('b2', 'sindi'); cam(540, 920, lerp(1.0, 1.06, ss(clamp(u / 7))), 0, 0, t);
  ysPlate(t); ysGraph(t, clamp(.18 + .82 * seg(t, T('b2'), E('b2'))), { band: sm(t, ir - .3, ir + .3) }); const k_ = keep(); lightPass('#12141c'); k_();
  chip('MABILIS MAWALA', CX, CHIPY, t, T('b2') + .1, '#ffd040', 76, { out: ir - .1 }); chip('IRITABLE · BALISA', CX, CHIPY, t, ir - .05, '#ff4a5a', 72, { out: sd - .1 }); chip('KAYA SINDI ULIT', CX, CHIPY, t, sd - .05, '#ffd040', 76, { out: E('b2') + .3 }); };

// ---- the reveal: the ring closes on itself, goes red; the full ashtray in the middle ----
S.loop = (t, u) => { CAPY = 1360; const tt = wx('b3', 'totoo'), p = ss(clamp(u / 8)); cam(540, 900, lerp(1.0, 1.12, p), 0, t > tt && t < tt + .4 ? 4 * Math.exp(-(t - tt) * 8) : 0, t);
  ysPlate(t, '22,14,18'); ysAshtray(540, 930, .62, t, { n: 14 }); ysLoop(t, sm(t, tt, tt + .6), { t0: T('b3') + .2 }); const k_ = keep(); lightPass('#140e12'); k_();
  chip('AKALA: PINAPAKALMA', CX, CHIPY, t, T('b3') + .1, '#2ee07a', 70, { out: tt - .1 }); chip('YOSI RIN ANG GUMAWA', CX, CHIPY, t, tt - .05, '#ff4a5a', 70, { out: E('b3') + .3 }); };

// ---- comment ----
S.comment = (t, u) => { CAPY = 1360; cam(540, 900, 1.08, 0, 0, t); ysPlate(t, '22,14,18'); ysAshtray(540, 930, .62, t, { n: 14 }); ysLoop(t, 1, { t0: -9 }); dof(5); const k_ = keep(); lightPass('#140e12'); k_();
  reset(); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 0, W, H); railIcon('comment', t, T('c2') + .05, 1290); chip('ILANG TAON NA?', CX, CHIPY, t, T('c2') + .05, '#ffd040', 80, { out: E('c2') + .3 }); };

// ---- the quit numbers: 100 sticks, half bend (tried), six snap green ----
S.hundred = (t, u) => { CAPY = 1400; const kl = wx('b4', 'kalahati'), sx = wx('b4', 'six'); cam(540, lerp(980, 940, ss(clamp(u / 8))), lerp(.98, 1.04, ss(clamp(u / 8))), 0, 0, t);
  ysPlate(t); g.save(); ysHundred(t - T('b4'), sm(t, kl, kl + .8), sm(t, sx, sx + .5)); g.restore(); const k_ = keep(); lightPass('#12141c'); k_();
  chip('ANG HIRAP TUMIGIL', CX, CHIPY, t, T('b4') + .1, '#ffd040', 72, { out: kl - .1 }); chip('50% SUMUSUBOK', CX, CHIPY, t, kl - .05, '#ffd040', 76, { out: sx - .1 }); chip('6% LANG NAGTATAGUMPAY', CX, CHIPY, t, sx - .05, '#2ee07a', 66, { out: E('b4') + .3 }); };

// ---- the body heals: the heartbeat slows ----
S.heal = (t, u) => { CAPY = 1360; const tw = wx('b5', 'twenty'), it = wx('b5', 'isang'); cam(540, 860, lerp(1.0, 1.08, ss(clamp(u / 9))), 0, 0, t);
  ysPlate(t, '12,22,20'); ysECG(t, sm(t, tw, it)); const k_ = keep(); lightPass('#0e1614'); k_();
  chip('HINDI IMPOSIBLE', CX, CHIPY, t, T('b5') + .1, '#2ee07a', 76, { out: tw - .1 }); chip('20 MINUTO: BUMABABA ANG HEART RATE', CX, CHIPY, t, tw - .05, '#2ee07a', 52, { out: it - .1 }); chip('1 TAON: KALAHATI ANG RISK SA PUSO', CX, CHIPY, t, it - .05, '#2ee07a', 52, { out: E('b5') + .3 }); };

// ---- the quitline: the hand taps 1 5 5 8 on the beats of the words ----
S.dial = (t, u) => { CAPY = 1500; const taps = [[wx('b6', 'one'), '1'], [wNth('b6', 'five', 0), '5'], [wNth('b6', 'five', 1), '5'], [wx('b6', 'eight'), '8']];
  cam(540, lerp(1000, 960, ss(clamp(u / 6))), lerp(.95, 1.0, ss(clamp(u / 6))), 0, 0, t); ysPlate(t); tableTop(1560, 7);
  let typed = '', press = null, pk = 0, tgt = [300, 700]; for (const [tt, d] of taps) { if (t >= tt) { typed += d; const q = t - tt; if (q < .3) { press = d; pk = 1 - q / .3; } } }
  const nx = taps.find(x => x[0] > t); const goal = nx ? KEYPOS[nx[1]] : KEYPOS['8']; const prev = [...taps].reverse().find(x => x[0] <= t); const from = prev ? KEYPOS[prev[1]] : [200, 600];
  const mv = nx ? ss(seg(t, (prev ? prev[0] : T('b6')), nx[0])) : 1; const fx = 540 + lerp(from[0], goal[0], mv), fy = 1000 + lerp(from[1], goal[1], mv) - (1 - Math.abs(mv * 2 - 1)) * 40;
  ysDial(t, typed, { press, pk }); { const a = -2.2, hs = 1.1, lx = 200 * hs, ly = -38 * hs; pointHand(fx - (Math.cos(a) * lx - Math.sin(a) * ly), fy - (Math.sin(a) * lx + Math.cos(a) * ly), hs, a, t, { skin: 1 }); }
  const k_ = keep(); lightPass('#14161c'); k_();
  chip('LIBRE ANG TULONG', CX, CHIPY, t, T('b6') + .1, '#2ee07a', 76, { out: wx('b6', 'one') - .1 }); chip('QUITLINE 1558', CX, CHIPY, t, wx('b6', 'one') - .05, '#ffd040', 90, { out: E('b6') + .3 }); };

// ---- share: the cigarette stubbed out, the last thread of smoke ----
S.cta = (t, u) => { CAPY = 1330; cam(540, lerp(1060, 1000, ss(clamp(u / 4))), 1.25, 0, 0, t); ysPlate(t, '18,16,22'); ysAshtray(540, 1150, 1.1, t, { n: 9 });
  const out = sm(t, T('z1'), T('z1') + .8); g.save(); g.translate(560, 1120); g.rotate(-1.1 + .5 * out); ysCig(0, 0, .95, 0, t, { len: lerp(300, 200, out), lit: 1 - out, smoke: false }); g.restore(); ysSmoke(600, 1080, t, .6 * (1 - sm(t, T('z1') + 1, E('z1') + 1)), 600);
  const k_ = keep(); lightPass('#14121a'); k_(); railIcon('share', t, T('z1') + .05, 1430);
  bigCard(t, T('z1') + .2, 'I-SEND SA TAONG', 'GUSTO MONG MAKASAMANG TUMANDA', '#ffd040'); };
