/* The film: shot list, camera, transitions, overlays, grade. Everything keys off timing.json. */
(async () => {
const out = document.getElementById('c');
const Q_ = new URLSearchParams(location.search), VERT = Q_.get('v') === '1', T0 = +(Q_.get('t0') || 0), T1 = +(Q_.get('t1') || 0);
if (VERT) { out.width = 1080; out.height = 1920; }
window.VERTICAL = VERT; let curVX = 960;
const octx = out.getContext('2d');
const A = mk(), B = mk(), F2 = mk(), a = A.getContext('2d'), b = B.getContext('2d'), f2 = F2.getContext('2d');
const TR = mk(), tr = TR.getContext('2d'), TC = mk(), tc = TC.getContext('2d');
const BL = mk(480, 270), bl = BL.getContext('2d');
const G = mk(), gx = G.getContext('2d');

const T = await (await fetch('timing.json')).json();
const LN = {}; T.lines.forEach(l => LN[l.id] = l);
const at = (id, w = 0) => { const l = LN[id]; return T.words[l.w0 + w].t; };
const end = id => LN[id].t + LN[id].dur;
const DUR = T.dur;

/* ---------- shot list ----------
   t: start. fn(t, u): u is 0..1 through the shot. cam: [z0,x0,y0,z1,x1,y1]. tr: how we arrive. */
const S_ = []; const shot = (t, fn, o = {}) => { S_.push({ t, fn, cam: o.cam, tr: o.tr || 'cut', d: o.d ?? .4, grade: o.g || 'night', hl: o.hl, ease: o.e || ss, hh: o.hh ?? 1, vx: o.vx ?? 960, raw: o.raw, name: o.n || '', cap: o.cap ?? 1, hud: o.hud ?? 1 }); };
const NAMES = { rule1: 'RULE 1 OF 7', rule2: 'RULE 2 OF 7', rule3: 'RULE 3 OF 7', lights: 'THE HEADLIGHTS', rule4: 'RULE 4 OF 7', rule5: 'RULE 5 OF 7', rule6: 'RULE 6 OF 7', rule7: 'RULE 7 OF 7', reveal: 'THE DOORBELL CAMERA', intro: 'INTRODUCTION' };

const DX = 980, DY = 842, DS = 1.1;
const sit = (a2, o = {}) => () => { dog(DX, DY, DS, a2, o); };
const withKeys = (a2) => ({ a: a2, keys: m => keysArt(m[0] + 2, m[1] + 10, .72, 1.25) });
const REST = [1176, 652];

/* opening */
shot(0, (t, u) => openCard(t, { p: seg(t, 0, 2) }), { raw: 1, hud: 0, cap: 0, g: 'none' });

/* hook */
shot(at('h1'), (t, u) => bedroom(t, withKeys(.24 + .02 * Math.sin(t * 3))), { tr: 'flash', d: .3, cam: [1, 960, 540, 1.14, 1050, 590], n: 'wide' , vx: 1100 });
shot(at('h1', 7), (t, u) => faceScene(t, { op: eo(seg(t, at('h1', 7), at('h1', 7) + .14)), look: -9 * eio(seg(t, at('h1', 7) + .42, at('h1', 7) + .62)) }), { cam: [1, 960, 480, 1.1, 960, 470], hl: 1, vx: 960 });
{
  const K = at('h1', 16), rel = K - .24;
  shot(at('h1', 12), (t, u) => {
    const a2 = lerp(.62, .72, eo(seg(t, at('h1', 12), rel))) - .34 * eio(seg(t, K + .12, K + .6));
    bedroom(t, { awake: true, a: a2, keys: m => {
      if (t < rel) keysArt(m[0] + 2, m[1] + 10, .74, 1.25);
      else if (t < K) { const q = seg(t, rel, K); keysArt(lerp(m[0] + 2, REST[0], q), lerp(m[1] + 10, REST[1], q * q), .74, lerp(1.25, -.15, q)); }
      else { keysArt(REST[0], REST[1] - 12 * Math.sin(Math.PI * seg(t, K, K + .16)), .74, -.15); }
      clink(REST[0] + 8, REST[1] - 6, seg(t, K, K + .4), 2.1);
    } });
  }, { tr: 'whip', d: .32, cam: [1.95, 1110, 620, 2.3, 1110, 620], vx: 1050 });
}
const KEYSBED = { a: -.03, awake: true, keys: () => keysArt(REST[0], REST[1], .74, -.15) };
shot(at('h1', 20), (t) => { drive(t, {}); plate(t, 'DO NOT DRIVE', at('h1', 20), [20, 21, 22].map(i => at('h1', i - 0 - 0 ) ), 'h1'); }, { tr: 'glitch', cam: [1, 1300, 620, 1.08, 1300, 620], g: 'cctv', vx: 1400 });
shot(at('h2'), (t, u) => hall(t, { fg: 0 }), { tr: 'blur', d: .3, cam: [1.25, 960, 480, 1.5, 960, 470], vx: 960 });
shot(at('h2', 3), (t, u) => switchClose(t, { reach: eo(seg(u, 0, .6)), x: seg(u, .55, .75) }), { cam: [1, 960, 540, 1.07, 960, 520], vx: 960 });
shot(at('h3'), (t, u) => hookClose(t, { p: seg(u, .05, .45), x: seg(u, .62, .85) }), { tr: 'whip', d: .3, cam: [1.06, 960, 540, 1, 960, 540], vx: 960 });
shot(at('h4'), (t, u) => drive(t, {}), { tr: 'push', d: .4, cam: [1.05, 1100, 620, 1.3, 1440, 700], g: 'tense', vx: 1460 });
shot(at('h4', 5), (t, u) => { drive(t, {}); }, { cam: [2.2, 1480, 720, 2.7, 1480, 720], g: 'tense', vx: 1480 });

shot(at('h5'), (t, u) => bedroom(t, { dogFn: () => dogStand(1000 + 220 * u, 842, .95, t * 8, { flip: 0, a: -.1 }), awake: 1 }), { tr: 'wipe', d: .5, cam: [1.1, 920, 560, 1.16, 1020, 560], vx: 1050 });
shot(at('h6'), (t, u) => { fillAll('#141A32'); dogFace(960, 500, 1.6 + .2 * u, { look: 0 }); }, { tr: 'cut', cam: [1, 960, 540, 1.1, 960, 520], g: 'tense', vx: 960 });
shot(at('h7'), (t, u) => bedroom(t, { awake: 1, dogFn: () => dog(DX, DY, DS, -.03) }), { cam: [2.6, 720, 830, 2.8, 720, 830], vx: 760 });
shot(at('h8'), (t, u) => bedroom(t, { awake: 1, a: -.03, keys: () => keysArt(REST[0], REST[1], .74, -.15) }), { tr: 'blur', d: .35, cam: [1.1, 1040, 570, 1.24, 1060, 600], vx: 1060 });
shot(at('h8', 5), (t, u) => keysOnBed(t, { s: 4.6 + u * .6 }), { cam: [1, 960, 540, 1.05, 960, 540], vx: 960 });
shot(at('h8', 9), (t, u) => hall(t, { dog: 1, dogZ: .9 }), { tr: 'whip', d: .32, cam: [1, 960, 560, 1.32, 960, 500], vx: 960 });
shot(at('h9'), (t, u) => faceScene(t, { op: 1, look: 7 }), { cam: [1.18, 960, 430, 1.26, 960, 430], hl: 1, vx: 960 });
shot(at('h10'), (t, u) => hall(t, { dog: 1, dogZ: .9 }), { cam: [1.5, 960, 470, 2.1, 960, 470], g: 'tense', vx: 960 });
{ const c0 = at('h11'), c1 = at('h11', 9);
  shot(c0, (t, u) => { hall(t, { dog: 1, dogZ: .9 }); }, { cam: [2.1, 960, 470, 2.6, 960, 470], g: 'tense', vx: 960 });
  counterOverlay.push([c0, at('h11', 11) + .1]);
}
shot(at('h11', 13), (t, u) => { fillAll('#0A0A0A'); tracker(960 - 182 * 1.6, 490, 0, 1.6); textC('SEVEN RULES', 960, 650, `900 62px ${FONT}`, W, 6); }, { tr: 'black', d: .3, raw: 1, g: 'none', hud: 0 });

/* rules: cards */
const RULETXT = ['DO NOT TURN ON ANY LIGHTS', "DON'T LET THE KEYS MAKE A SOUND", 'FOLLOW YOUR DOG, NOT THE HALLWAY', 'DO NOT LOOK AT YOUR CAR', 'DO NOT OPEN THE NOTIFICATION', 'HIDE THE KEYS WHERE YOUR DOG SHOWS YOU', 'DO NOT DRIVE TO WORK'];
const card = (id, n) => { const t0 = LN[id].t - .28; shot(t0, (t, u) => ruleCard(t, { n, text: RULETXT[n - 1], p: seg(t, t0, t0 + 1.5) }), { tr: 'cut', raw: 1, g: 'none', hud: 0, cap: 0 }); ruleHits.push(t0); };

/* RULE 1 */
card('r1a', 1);
shot(at('r1b'), (t, u) => switchClose(t, { x: seg(u, .4, .7) }), { tr: 'flash', d: .24, cam: [1.14, 960, 520, 1, 960, 540], vx: 960 });
shot(at('r1c'), (t, u) => faceScene(t, { op: 1, look: -5 }), { cam: [1.05, 960, 470, 1.12, 960, 470], hl: 1, vx: 960 });
shot(at('r1d'), (t, u) => switchClose(t, { reach: .86, x: 1 }), { cam: [1.3, 1040, 520, 1.3, 1040, 520], vx: 1040 });
shot(at('r1e'), (t, u) => bedroom(t, { awake: 1, a: -.03, keys: () => keysArt(REST[0], REST[1], .74, -.15) }), { tr: 'blur', d: .3, cam: [1.5, 1090, 620, 1.28, 1020, 580], g: 'tense', vx: 1060 });
shot(at('r1f'), (t, u) => winEyes(t, { eyes: seg(u, .55, .8), line: 0, ex: 980 }), { tr: 'push', d: .4, cam: [1, 960, 480, 1.28, 980, 500], g: 'tense', vx: 980 });
shot(at('r1f', 4), (t, u) => winEyes(t, { eyes: 1, line: seg(u, .1, .8), ex: 980 }), { cam: [1.9, 980, 520, 2.4, 980, 520], g: 'tense', vx: 980 });
shot(at('r1g'), (t, u) => { drive(t, { nocar: 0 }); }, { tr: 'black', d: .4, cam: [.92, 1120, 560, 1, 1160, 560], vx: 1160 });
shot(at('r1h'), (t, u) => winEyes(t, { eyes: 1, line: 0, ex: 980 }), { cam: [2.6, 980, 520, 3.4, 980, 520], g: 'tense', vx: 980 });

/* RULE 2 */
card('r2a', 2);
shot(at('r2b'), (t, u) => keysOnBed(t, { s: 4.2 }), { tr: 'flash', d: .24, cam: [1.1, 960, 560, 1, 960, 540], vx: 960 });
shot(at('r2b', 3), (t, u) => keysHand(t, { c: 0 }), { cam: [1, 960, 540, 1.05, 960, 520], vx: 960 });
shot(at('r2c'), (t, u) => keysHand(t, { c: eio(seg(u, .1, .85)) }), { cam: [1.05, 960, 520, 1.16, 960, 500], vx: 960 });
shot(at('r2d'), (t, u) => { earsClose(t, { earA: 0 }); bars(1040, 880, 760, 180, .35, false, t); }, { tr: 'whip', d: .3, cam: [1, 960, 540, 1.1, 1000, 540], vx: 1120 });
shot(at('r2d', 7), (t, u) => { winEyes(t, { eyes: .9, line: 0, ex: 1180 }); bars(240, 880, 760, 180, .3, false, t); }, { cam: [1.3, 1120, 520, 1.5, 1160, 520], g: 'tense', vx: 1150 });
shot(at('r2e'), (t, u) => { keysHand(t, { c: .3 + .05 * Math.sin(t * 30) }); bars(580, 930, 760, 200, .9, seg(u, .2, .3) > 0, t); }, { tr: 'cut', cam: [1, 960, 500, 1.04, 960, 500], vx: 960 });
{ const e = at('r2e', 6); shot(e, (t, u) => earsClose(t, { earA: -1.02 * eo(seg(t, e, e + .4)) }), { cam: [1.1, 1000, 500, 1.26, 1040, 500], g: 'tense', vx: 1100 }); }
shot(at('r2f'), (t, u) => { fillAll('#0D1226'); winEyes(t, { eyes: 1, line: 0, ex: 980 }); }, { tr: 'glitch', cam: [3.4, 980, 520, 3.0, 980, 520], g: 'tense', vx: 980 });
shot(at('r2f', 4), (t, u) => { hall(t, {}); }, { cam: [1.4, 960, 470, 2.4, 960, 450], g: 'tense', vx: 960 });

/* RULE 3 */
card('r3a', 3);
shot(at('r3b'), (t, u) => hall(t, { dog: 1, dogZ: 1.9 + 1.4 * u, you: 1, youZ: .4 + 1.4 * u, ph: t * 6 }), { tr: 'flash', d: .24, cam: [1, 960, 520, 1.08, 960, 520], vx: 960 });
shot(at('r3c'), (t, u) => bedroom(t, { awake: 1, dogFn: () => dogStand(980 - 180 * u, 842, 1.02, t * 6.5, { flip: 1, a: 0 }) }), { cam: [1.1, 960, 560, 1.2, 860, 560], vx: 880 });
shot(at('r3d'), (t, u) => { hall(t, {}); redX(960, 470, 120, seg(u, .3, .6)); }, { tr: 'whip', d: .3, cam: [1.8, 960, 460, 2.1, 960, 460], vx: 960 });
{ // the long take through the house: one continuous lateral track
  const c0 = at('r3e'), c1 = end('r3k') + .4, stopT = at('r3k', 4);
  const dx = t => lerp(1000, 3180, ss(seg(t, c0 + .2, stopT)));
  const ca = (t) => { const u = seg(t, c0, c1); };
  shot(c0, (t, u) => {
    const x = dx(t), stop = t > stopT + .05;
    cutaway(t, { dogX: x, youX: Math.max(760, x - 300 - (stop ? 0 : 0)), ph: stop ? 0 : t * 9, stop, boards: 1 });
  }, { tr: 'push', d: .4, track: 1, cam: null, vx: 960, g: 'cut' });
  S_[S_.length - 1].track = t => { const x = dx(t); return [1.28 + .12 * seg(t, stopT, c1), x - 130, 610]; };
}

/* HEADLIGHTS */
{ const t0 = LN.s1.t - .2; shot(t0, (t, u) => titleCard(t, { kicker: 'STORY', text: 'THE HEADLIGHTS IN THE DRIVEWAY', p: seg(t, t0, t0 + 1.6) }), { raw: 1, g: 'none', hud: 0, cap: 0, tr: 'black', d: .3 }); ruleHits.push(t0); }
shot(at('s2'), (t, u) => blinds(t, { p: .05 + .25 * u, sweep: .4 * u, sx: 300 + 400 * u }), { tr: 'blur', d: .4, cam: [1, 760, 520, 1.14, 760, 520], g: 'tense', vx: 760 });
shot(at('s3'), (t, u) => blinds(t, { p: 1, sweep: .4 + .6 * u, sx: 760 }), { tr: 'flash', d: .34, cam: [1.14, 760, 520, 1.3, 760, 520], g: 'none', vx: 760 });
shot(at('s4'), (t, u) => drive(t, { lights: .95 }), { tr: 'glitch', cam: [1, 1300, 620, 1.14, 1420, 660], g: 'tense', vx: 1440 });
shot(at('s5'), (t, u) => drive(t, { lights: .95 }), { cam: [.94, 1240, 600, 1.04, 1300, 620], g: 'tense', vx: 1400 });
shot(at('s6'), (t, u) => drive(t, { lights: .9 }), { cam: [2.6, 1480, 790, 2.9, 1480, 790], g: 'tense', vx: 1480 });
shot(at('s7'), (t, u) => keysHand(t, { c: 1 }), { cam: [1, 960, 520, 1.1, 960, 500], vx: 960 });
shot(at('s8'), (t, u) => drive(t, { lights: lerp(.9, 1.3, u) }), { tr: 'flash', d: .3, cam: [1.5, 1480, 740, 2.1, 1480, 760], g: 'tense', vx: 1480 });

/* RULE 4 */
card('r4a', 4);
shot(at('r4b'), (t, u) => faceScene(t, { op: 1, look: 8 * Math.sin(u * 3.1) }), { tr: 'flash', d: .24, cam: [1.1, 960, 440, 1.22, 960, 440], hl: 1, g: 'tense', vx: 960 });
{ const c = at('r4c'), f1 = at('r4c', 4), f2_ = at('r4c', 6);
  const fl = t => Math.max(1 - Math.abs(t - f1 - .06) / .1, 1 - Math.abs(t - f2_ - .06) / .1, 0) * 1.3;
  shot(c, (t, u) => drive(t, { lights: fl(t) }), { cam: [1.3, 1420, 700, 1.46, 1460, 720], g: 'tense', vx: 1460 });
  flashes.push(f1, f2_);
  shot(at('r4d'), (t, u) => drive(t, { lights: .22 + .1 * Math.sin(t * 5) }), { cam: [1.9, 1480, 700, 2.4, 1480, 690], g: 'tense', vx: 1480 });
  const e = at('r4e', 6), four = 4 / FPS;
  shot(at('r4e'), (t, u) => drive(t, { lights: .12, seat: t > e && t < e + four ? 1 : 0 }), { tr: 'cut', cam: [3.2, 1420, 640, 3.7, 1410, 650], g: 'tense', vx: 1420 });
  glitchAt.push(e);
}
shot(at('r4f'), (t, u) => hall(t, { dog: 1, dogZ: 1.9, you: 1, youZ: .5, ph: 0 }), { tr: 'whip', d: .3, cam: [1.02, 960, 540, 1.16, 960, 560], vx: 960 });

/* RULE 5 */
card('r5a', 5);
const buzz = (id) => phoneBuzz.push(at(id));
shot(at('r5b'), (t, u) => phoneScene(t, { n1: 0, s: 1.02 }), { tr: 'flash', d: .24, cam: [1, 960, 560, 1.08, 960, 540], vx: 960 });
shot(at('r5c'), (t, u) => phoneScene(t, { n1: seg(u, 0, .16) }), { cam: [1.3, 960, 330, 1.42, 960, 330], vx: 960 });
shot(at('r5d'), (t, u) => phoneScene(t, { n1: 1 }), { cam: [1.42, 960, 330, 1.46, 960, 340], vx: 960 });
shot(at('r5e'), (t, u) => phoneScene(t, { n1: 1, n2: seg(u, 0, .2) }), { cam: [1.46, 960, 370, 1.56, 960, 400], g: 'tense', vx: 960 });
shot(at('r5f'), (t, u) => phoneScene(t, { n1: 1, n2: 1, thumb: seg(u, 0, .3) }), { cam: [1.4, 960, 630, 1.62, 960, 660], g: 'tense', vx: 960 });
shot(at('r5g'), (t, u) => phoneScene(t, { n1: 1, n2: 1, thumb: 1, tap: seg(u, .24, .4) }), { cam: [1.62, 960, 660, 1.9, 960, 680], g: 'tense', vx: 960 });
shot(at('r5g', 5), (t, u) => { doorcam(t, { you: 1 }); cctvOver(t, 'CAM 01  FRONT DOOR', '03:11:48 AM'); }, { tr: 'glitch', cam: [1, 960, 620, 1.14, 960, 700], g: 'none', vx: 960, hud: 0 });
shot(at('r5h'), (t, u) => faceScene(t, { op: 1, look: 0 }), { tr: 'cut', cam: [1.3, 960, 420, 1.42, 960, 420], g: 'tense', hl: 1, vx: 960 });
{ shot(at('r5i'), (t, u) => { doorcam(t, { you: 1 }); cctvOver(t, 'CAM 01  FRONT DOOR', '03:11:53 AM'); plate(t, 'NOT YET', at('r5i')); }, { tr: 'glitch', cam: [1.3, 960, 720, 1.42, 960, 720], g: 'none', vx: 960, hud: 0 }); }

/* RULE 6 */
card('r6a', 6);
shot(at('r6b'), (t, u) => laundry(t, { dog: 1, dogZ: 1.1, you: 0 }), { tr: 'flash', d: .24, cam: [1.02, 960, 500, 1.14, 960, 520], vx: 960 });
shot(at('r6c'), (t, u) => laundry(t, { dog: 1, dogZ: 1.1, stare: seg(u, .2, .8) }), { cam: [1.3, 1040, 620, 1.6, 1080, 660], vx: 1060 });
shot(at('r6d'), (t, u) => insertProp(t, { kind: 'drawer' }), { tr: 'whip', d: .24, cam: [1, 960, 540, 1.07, 960, 540], vx: 960 });
shot(at('r6e'), (t, u) => insertProp(t, { kind: 'shoe' }), { tr: 'whip', d: .24, cam: [1.07, 960, 540, 1, 960, 600], vx: 960 });
shot(at('r6f'), (t, u) => gapClose(t, { p: 0 }), { tr: 'whip', d: .24, cam: [1, 960, 540, 1.16, 960, 560], vx: 960 });
shot(at('r6g'), (t, u) => gapClose(t, { p: seg(u, .05, .9), hand: 1, dust: seg(u, .85, 1) }), { cam: [1.16, 960, 560, 1.3, 960, 580], vx: 960 });
shot(at('r6h'), (t, u) => floorRest(t, { dogA: .05, shut: 0 }), { tr: 'black', d: .36, cam: [1, 880, 600, 1.1, 800, 640], vx: 640 });
shot(at('r6i'), (t, u) => floorRest(t, { dogA: lerp(.05, .42, ss(u)), shut: u > .72, earA: .3 * u }), { cam: [1.5, 1240, 760, 1.9, 1260, 770], g: 'tense', vx: 1260 });

/* RULE 7 */
card('r7a', 7);
shot(at('r7b'), (t, u) => drive(t, { day: 1, sun: 1 }), { tr: 'flash', d: .5, cam: [1, 1100, 560, 1.1, 1240, 610], g: 'day', vx: 1400, hl: 1 });
shot(at('r7c'), (t, u) => dayStreet(t, {}), { tr: 'blur', d: .3, cam: [1.08, 1280, 400, 1, 960, 540], g: 'day', hl: 1, vx: 1300 });
shot(at('r7d'), (t, u) => drive(t, { day: 1 }), { cam: [2.1, 1480, 700, 2.3, 1480, 700], g: 'day', vx: 1480, hl: 1 });
shot(at('r7e'), (t, u) => drive(t, { day: 1 }), { cam: [3, 1620, 800, 3.2, 1620, 800], g: 'day', vx: 1620, hl: 1 });
shot(at('r7f'), (t, u) => dayStreet(t, { bus: 1, bx: lerp(2600, 1250, eo(u)), stop: 1, you: 1, yx: 420, still: 1 }), { tr: 'whip', d: .26, cam: [1, 960, 540, 1.04, 960, 540], g: 'day', hl: 1, vx: 500 });
shot(at('r7g'), (t, u) => rideScene(t, {}), { tr: 'whip', d: .26, cam: [1, 960, 560, 1.07, 960, 540], g: 'day', hl: 1, vx: 960 });
shot(at('r7h'), (t, u) => dayWalk(t, {}), { tr: 'whip', d: .26, cam: [1, 960, 540, 1.05, 960, 540], g: 'day', hl: 1, vx: 960 });
{ const c = at('r7i'), d0 = at('r7i', 9);
  shot(c, (t, u) => dash(t, { p: seg(t, d0, d0 + 2.2), tag: seg(t, end('r7i') - .25, end('r7i') + .1) }), { tr: 'push', d: .4, cam: [1, 960, 620, 1.3, 960, 660], g: 'day2', vx: 960, hl: 1 }); }

/* REVEAL */
{ const t0 = LN.v1.t - .2; shot(t0, (t, u) => titleCard(t, { kicker: 'FINAL FOOTAGE', col: CCTV, text: 'WHAT THE DOORBELL CAMERA SHOWED', p: seg(t, t0, t0 + 1.6) }), { raw: 1, g: 'none', hud: 0, cap: 0, tr: 'black', d: .2 }); ruleHits.push(t0); }
const camF = (ts, f) => (t, u) => { f(t, u); cctvOver(t, 'CAM 01  FRONT DOOR', ts(t)); };
const clock = (h, m, s0, t0) => t => `0${h}:${String(m).padStart(2, '0')}:${String(s0 + Math.floor(t - t0)).padStart(2, '0')} AM`;
{ const a0 = at('v2'); shot(a0, camF(clock(3, 6, 41, a0), (t, u) => doorcam(t, { carP: 0 })), { tr: 'glitch', cam: [1, 960, 540, 1.03, 960, 540], g: 'none', hud: 0, vx: 1200 }); }
{ const a0 = at('v3'), a1 = at('v4'), a2 = at('v5');
  shot(a0, camF(clock(3, 7, 2, a0), (t, u) => doorcam(t, { carP: 1.5 * ss(seg(t, a1 + .2, a2 - .3)) })), { cam: [1.03, 1100, 560, 1.1, 1200, 520], g: 'none', hud: 0, vx: 1250 }); }
{ const a0 = at('v5'), a1 = at('v6'), a2 = at('v7');
  shot(a0, camF(clock(4, 52, 11, a0), (t, u) => doorcam(t, { carP: 1.5 - 1.5 * ss(seg(t, a1 - .2, a2 - .1)) })), { tr: 'glitch', cam: [1, 960, 540, 1.08, 1200, 580], g: 'none', hud: 0, vx: 1300 }); }
{ const a0 = at('v7'), a1 = at('v8');
  shot(a0, camF(clock(4, 52, 19, a0), (t, u) => doorcam(t, { carP: 0, door: seg(t, a0 + .1, a0 + .7), fig: t > a1 - .2 ? 0 : undefined })), { cam: [1.08, 1200, 580, 1.34, 1360, 660], g: 'none', hud: 0, vx: 1360 }); }
{ const a0 = at('v8'), a1 = at('v9');
  shot(a0, camF(clock(4, 52, 23, a0), (t, u) => doorcam(t, { carP: 0, door: 1, fig: seg(t, a0, a1 + .1) * .94 })), { cam: [1.05, 1040, 600, 1.2, 960, 660], g: 'none', hud: 0, vx: 1000 }); }
{ const a0 = at('v9'), a1 = LN.v10.t;
  shot(a0, (t, u) => { lockClose(t, { p: seg(t, a0, a0 + .7), rattle: seg(t, a0 + .7, a0 + .9) }); cctvOver(t, 'CAM 01  FRONT DOOR', '04:53:06 AM'); }, { tr: 'glitch', cam: [1, 1000, 540, 1.06, 960, 480], g: 'none', hud: 0, vx: 1000 }); }
{ const a0 = at('v10'), sil = end('v10');
  shot(a0, (t, u) => { lockClose(t, { p: 1, rattle: t < sil ? 1 : 0 }); cctvOver(t, 'CAM 01  FRONT DOOR', '04:53:09 AM'); }, { cam: [1.06, 960, 440, 1.3, 960, 400], g: 'none', hud: 0, vx: 960 });
  // one second of nothing, then black
  shot(LN.v11.t - .2, (t, u) => { fillAll('#000'); }, { raw: 1, g: 'none', hud: 0, cap: 1 });
}
shot(at('v11', 2), (t, u) => floorRest(t, { dogA: .42, shut: 1, earA: .3 }), { tr: 'blur', d: .6, cam: [1.7, 1260, 780, 1.5, 1220, 760], vx: 1240 });
shot(at('o1'), (t, u) => gapClose(t, { p: 1 }), { tr: 'blur', d: .4, cam: [1.3, 960, 580, 1.5, 960, 580], vx: 960 });
shot(at('o1', 6), (t, u) => { fillAll('#141A32'); dogFace(960, 500, 1.6, { look: 0 }); }, { tr: 'blur', d: .3, cam: [1, 960, 540, 1.14, 960, 520], vx: 960 });
shot(at('o2'), (t, u) => { drive(t, { lights: 0 }); plate(t, "DON'T DRIVE", at('o2')); }, { tr: 'glitch', cam: [1, 1300, 620, 1.07, 1300, 620], g: 'tense', vx: 1400 });
{ const t0 = end('o2') + .55; shot(t0, (t, u) => endCard(t, {}), { raw: 1, g: 'none', hud: 0, cap: 0, tr: 'black', d: .4 }); }
S_.sort((p, q) => p.t - q.t);

/* ---------- things that ride over the picture ---------- */
function plate(t, text, t0) {
  const BW = Math.min(1100, 180 + text.length * 62), BH = 128, bp = eo(seg(t, t0, t0 + .18));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(VERT ? curVX : 96 + BW / 2 + (text === 'NOT YET' ? 380 : 0), 364); { const q = VERT ? Math.min(1, 560 / BW) : 1; ctx.scale(lerp(.86, 1, bp) * q, lerp(.86, 1, bp) * q); } ctx.translate(-BW / 2, -BH / 2); ctx.globalAlpha = bp;
  const pl = box(0, 0, BW, BH, 8);
  S(pl, '#0E0E12', { ink: '#0E0E12', lw: 3 });
  within(pl, () => {
    for (const x0 of [0, BW - 56]) { ctx.save(); ctx.beginPath(); ctx.rect(x0, 0, 56, BH); ctx.clip(); ctx.fillStyle = YEL; ctx.fillRect(x0, 0, 56, BH); ctx.fillStyle = '#0E0E12'; for (let y = -BH; y < BH * 2; y += 44) { ctx.beginPath(); ctx.moveTo(x0 - 10, y); ctx.lineTo(x0 + 66, y - 60); ctx.lineTo(x0 + 66, y - 38); ctx.lineTo(x0 - 10, y + 22); ctx.fill(); } ctx.restore(); }
    for (const y of [0, BH - 10]) { ctx.fillStyle = YEL; ctx.fillRect(56, y, BW - 112, 10); ctx.fillStyle = '#0E0E12'; for (let x = 56; x < BW - 56; x += 44) { ctx.beginPath(); ctx.moveTo(x, y + 10); ctx.lineTo(x + 12, y); ctx.lineTo(x + 26, y); ctx.lineTo(x + 14, y + 10); ctx.fill(); } }
  });
  textC(text, BW / 2, BH / 2 + 30, `900 84px ${FONT}`, RED, 2);
  ctx.restore();
}
function cctvOver(t, cam, ts) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  tint('#39FF88', 'multiply', .22);
  ctx.fillStyle = 'rgba(8,16,14,.14)'; const off = Math.round(t * FPS) % 5; for (let y = off; y < 1080; y += 5) ctx.fillRect(0, y, 1920, 2);
  ctx.fillStyle = rg(960, 540, 1160, 'rgba(0,0,0,0)', 'rgba(0,0,0,.08)', 'rgba(0,0,0,.66)'); ctx.fillRect(0, 0, 1920, 1080);
  ctx.save(); ctx.strokeStyle = 'rgba(57,255,136,.28)'; ctx.lineWidth = 3; ctx.shadowColor = CCTV; ctx.shadowBlur = 18; ctx.stroke(box(26, 26, 1868, 1028, 34)); ctx.restore();
  const fr = new Path2D(); fr.rect(0, 0, 1920, 1080); fr.roundRect(14, 14, 1892, 1052, 34); ctx.fillStyle = '#0B0B10'; ctx.fill(fr, 'evenodd');
  if (Math.floor(t * 2.5) % 2 === 0) { ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(84, 80, 11, 0, 7); ctx.fill(); }
  textC('REC', 108, 91, `800 30px ${FONT}`, W, 4, 'left');
  textC(cam, 1848, 91, `800 30px ${FONT}`, W, 4, 'right');
  textC(ts, 1848, 1002, `800 30px ${FONT}`, W, 3, 'right');
  ctx.restore();
}
function countUp(t) {
  for (const [c0, c1] of counterOverlay) if (t >= c0 && t < c1) {
    const n = Math.min(10, 1 + Math.floor(seg(t, c0, c1) * 10));
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    const fr = (t - c0) / (c1 - c0) * 10 % 1, k = lerp(1.18, 1, eo(fr * 3));
    ctx.translate(VERT ? curVX : 1560, 300); ctx.scale(k, k);
    S(box(-110, -96, 220, 192, 10), 'rgba(10,10,14,.86)', { ink: RED, lw: 7 });
    textC(String(n), 0, 52, `900 150px ${FONT}`, W, 0);
    ctx.restore();
  }
}

/* ---------- post ---------- */
function hud(t, s) {
  const fr = Math.round(t * FPS), ss_ = Math.floor(t), tc_ = `00:${String(Math.floor(ss_ / 60)).padStart(2, '0')}:${String(ss_ % 60).padStart(2, '0')}:${String(fr % FPS).padStart(2, '0')}`;
  let ch = 'intro'; for (const [k, v] of Object.entries(T.chapters)) if (t >= v - .3) ch = k;
  ctx.save(); ctx.font = `600 20px ${FONT}`; ctx.letterSpacing = '5px'; ctx.fillStyle = s.hl || s.grade === 'day' ? 'rgba(30,34,52,.55)' : 'rgba(242,242,242,.6)';
  ctx.textAlign = 'left'; ctx.fillText(`ADVISORY 001  ·  THE KEYS  //  ${NAMES[ch]}`, 64, 66);
  ctx.textAlign = 'right'; ctx.fillText(tc_, 1856, 66); ctx.restore();
}
function grade(s) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = s.grade;
  if (g === 'night') { tint('#8FA2DA', 'multiply', .28); }
  if (g === 'cut') { tint('#8FA2DA', 'multiply', .16); }
  if (g === 'tense') { tint('#6E82C8', 'multiply', .5); }
  if (g === 'day') { tint('#FFE9C8', 'soft-light', .5); }
  if (g === 'day2') { tint('#FFE9C8', 'soft-light', .3); }
  if (g !== 'none' && g !== 'cctv') { ctx.fillStyle = rg(960, 540, 1200, 'rgba(0,0,0,0)', 'rgba(10,14,40,.04)', g === 'day' ? 'rgba(90,60,20,.2)' : 'rgba(6,8,26,.5)'); ctx.fillRect(0, 0, 1920, 1080); }
  ctx.restore();
}
function bloom() {
  bl.filter = 'brightness(.78) contrast(4.2)'; bl.drawImage(ctx.canvas, 0, 0, 480, 270); bl.filter = 'none';
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = .3; ctx.filter = 'blur(16px)'; ctx.drawImage(BL, 0, 0, 1920, 1080); ctx.restore();
}
function handheld(t, k) { return [(Math.sin(t * .9) * 4 + Math.sin(t * 2.3 + 1) * 2) * k, (Math.sin(t * .7 + 2) * 3 + Math.cos(t * 1.9) * 1.6) * k, (Math.sin(t * .5) * .0016) * k]; }
function drawShot(s, c, t) {
  setCtx(c); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.filter = 'none'; c.setLineDash([]);
  c.fillStyle = '#000'; c.fillRect(0, 0, 1920, 1080);
  const nxt = S_[S_.indexOf(s) + 1], t1 = nxt ? nxt.t : DUR, u = clampv((t - s.t) / Math.max(.05, t1 - s.t));
  c.save();
  let bodyCam = null;
  if (s.track) { const [z, x, y] = s.track(t); bodyCam = [z, x, y]; }
  else if (s.cam) { const e = s.ease(u); bodyCam = [lerp(s.cam[0], s.cam[3], e), lerp(s.cam[1], s.cam[4], e), lerp(s.cam[2], s.cam[5], e)]; }
  if (bodyCam) { const h = handheld(t, s.hh); c.translate(960 + h[0], 540 + h[1]); c.rotate(h[2]); c.scale(bodyCam[0], bodyCam[0]); c.translate(-bodyCam[1], -bodyCam[2]); }
  s.fn(t, u);
  c.restore(); c.setTransform(1, 0, 0, 1, 0, 0);
  if (s.grade !== 'none') grade(s);
  if (!s.raw) bloom();
  if (s.hud && !VERT) hud(t, s);
}
const shotAt = t => { let i = 0; for (let k = 0; k < S_.length; k++) if (S_[k].t <= t + 1e-6) i = k; return i; };
function motion(dst, src, dx, n = 7) { dst.save(); dst.globalAlpha = 1; dst.drawImage(src, 0, 0); dst.restore(); }
function compose(t) {
  const i = shotAt(t), s = S_[i], nx = S_[i + 1];
  // are we inside a transition? centred on the cut
  let tr = null;
  if (s.tr !== 'cut' && s.tr !== 'glitch' && t < s.t + s.d / 2 && i > 0) tr = [S_[i - 1], s, (t - (s.t - s.d / 2)) / s.d];
  else if (nx && nx.tr !== 'cut' && nx.tr !== 'glitch' && t >= nx.t - nx.d / 2) tr = [s, nx, (t - (nx.t - nx.d / 2)) / nx.d];
  f2.setTransform(1, 0, 0, 1, 0, 0); f2.globalAlpha = 1; f2.globalCompositeOperation = 'source-over'; f2.filter = 'none';
  if (!tr) { drawShot(s, a, t); f2.drawImage(A, 0, 0); return s; }
  const [p, q, k] = tr, type = q.tr;
  drawShot(p, a, t); drawShot(q, b, t);
  if (type === 'flash') {
    f2.drawImage(k < .5 ? A : B, 0, 0);
    const w = 1 - Math.abs(k - .5) * 2; f2.fillStyle = `rgba(255,255,255,${Math.pow(w, 1.6)})`; f2.fillRect(0, 0, 1920, 1080);
  } else if (type === 'black') {
    f2.drawImage(k < .5 ? A : B, 0, 0); f2.fillStyle = `rgba(0,0,0,${1 - Math.abs(k - .5) * 2})`; f2.fillRect(0, 0, 1920, 1080);
  } else if (type === 'blur') {
    const w = 1 - Math.abs(k - .5) * 2;
    f2.filter = `blur(${w * 26}px)`; f2.drawImage(A, 0, 0); f2.globalAlpha = ss(k); f2.drawImage(B, 0, 0); f2.filter = 'none'; f2.globalAlpha = 1;
  } else if (type === 'whip') {
    const e = eio(k), off = e * 1920, n = 9, sp = 150 * (1 - Math.abs(k - .5) * 2);
    f2.fillStyle = '#000'; f2.fillRect(0, 0, 1920, 1080);
    for (let j = 0; j < n; j++) { f2.globalAlpha = 1 / (j + 1); const o = (j / (n - 1) - .5) * sp; f2.drawImage(A, -off + o, 0); f2.drawImage(B, 1920 - off + o, 0); }
    f2.globalAlpha = 1;
  } else if (type === 'push') {
    const e = ei(k), z = 1 + e * 2.2, w = 1 - Math.abs(k - .5) * 2;
    f2.filter = `blur(${w * 12}px)`;
    f2.save(); f2.translate(960, 540); f2.scale(z, z); f2.translate(-960, -540); f2.drawImage(A, 0, 0); f2.restore();
    f2.globalAlpha = ss(seg(k, .35, .8)); f2.save(); f2.translate(960, 540); const z2 = lerp(.8, 1, eo(k)); f2.scale(z2 * 1.0001 + .0, z2); f2.translate(-960, -540); f2.drawImage(B, 0, 0); f2.restore();
    f2.filter = 'none'; f2.globalAlpha = 1;
  } else if (type === 'wipe') {
    // a dark shape passes close to the lens and carries the cut
    f2.drawImage(A, 0, 0); const x = lerp(-700, 2200, eio(k));
    f2.save(); f2.beginPath(); f2.rect(0, 0, x, 1080); f2.clip(); f2.drawImage(B, 0, 0); f2.restore();
    f2.filter = 'blur(20px)'; f2.fillStyle = '#0B0E1C'; f2.fillRect(x - 330, -60, 660, 1200); f2.filter = 'none';
  } else f2.drawImage(k < .5 ? A : B, 0, 0);
  return k < .5 ? p : q;
}
function caption(c, t) {
  // one short phrase at a time, the spoken word lit
  let wi = -1; for (let i = 0; i < PH.length; i++) if (t >= PH[i].t0 - .001 && t < PH[i].t1) wi = i;
  if (wi < 0) return;
  const ph = PH[wi], ws = ph.ws, big = VERT, fs = big ? 58 : 36;
  c.save(); c.font = `800 ${fs}px ${FONT}`; c.letterSpacing = '1px'; c.textAlign = 'left';
  const wide = c.canvas.width, y0 = big ? 1500 : 982, sp = c.measureText(' ').width;
  const text = ws.map(w => w.text.toUpperCase()), widths = text.map(w => c.measureText(w).width);
  const rows = []; let cur = [], cw = 0, MAX = big ? 900 : 1500;
  text.forEach((w, i) => { if (cw + widths[i] > MAX && cur.length) { rows.push(cur); cur = []; cw = 0; } cur.push(i); cw += widths[i] + sp; }); rows.push(cur);
  rows.forEach((r, ri) => {
    const full = r.reduce((s, i) => s + widths[i], 0) + sp * (r.length - 1), by = y0 + ri * (fs + 22), bh = fs + 22, bx = wide / 2 - full / 2 - 34;
    c.save(); c.filter = 'blur(10px)'; c.fillStyle = 'rgba(6,6,10,.72)'; c.fillRect(bx, by, full + 68, bh); c.restore();
    let x = wide / 2 - full / 2;
    r.forEach(i => { c.fillStyle = t >= ws[i].t - .001 ? '#FFFFFF' : 'rgba(255,255,255,.58)'; c.fillText(text[i], x, by + fs + 6); x += widths[i] + sp; });
  });
  c.restore();
}
const PH = [];
{ // phrases: break at punctuation, never more than 6 words
  for (const l of T.lines) {
    const ws = T.words.slice(l.w0, l.w0 + l.text.split(' ').length); let cur = [];
    ws.forEach((w, i) => { cur.push(w); const last = i === ws.length - 1, stop = /[,.…?!]$/.test(w.text) && cur.length >= 2; if (last || stop || cur.length === 6) { PH.push({ ws: cur, t0: cur[0].t }); cur = []; } });
  }
  PH.forEach((p, i) => { const nx = PH[i + 1], e = p.ws[p.ws.length - 1].t + .55; p.t1 = nx ? Math.min(nx.t0, e + .5) : e + .6; });
}
const GL = []; { for (const s of S_) if (s.tr === 'glitch') GL.push(s.t); GL.push(...glitchAt); }
function glitch(t) {
  let g0 = null; for (const g of GL) if (t >= g && t < g + 9 / FPS) g0 = g;
  gx.setTransform(1, 0, 0, 1, 0, 0); gx.globalCompositeOperation = 'source-over'; gx.globalAlpha = 1;
  if (g0 === null) { gx.drawImage(F2, 0, 0); return false; }
  const f = Math.round(t * FPS), r = mulberry(f * 7919 + 13), k = 1 - .6 * seg(t, g0, g0 + 9 / FPS), dx = (10 + 26 * r()) * k;
  for (const [c, col] of [[tr, '#ff0000'], [tc, '#00ffff']]) { c.globalCompositeOperation = 'source-over'; c.drawImage(F2, 0, 0); c.globalCompositeOperation = 'multiply'; c.fillStyle = col; c.fillRect(0, 0, 1920, 1080); }
  gx.fillStyle = '#000'; gx.fillRect(0, 0, 1920, 1080);
  gx.translate((r() - .5) * 26 * k, (r() - .5) * 18 * k); gx.globalCompositeOperation = 'lighter';
  gx.drawImage(TR, -dx, 0); gx.drawImage(TC, dx, 0);
  gx.setTransform(1, 0, 0, 1, 0, 0); gx.globalCompositeOperation = 'source-over';
  for (let i = 0; i < 7; i++) { const y = Math.floor(r() * 1000), h = 12 + Math.floor(r() * 64), o = (r() - .5) * 240 * k; gx.drawImage(G, 0, y, 1920, h, o, y, 1920, h); }
  for (let i = 0; i < 46; i++) { const y = Math.floor(r() * 1080), h = 1 + Math.floor(r() * 3), x = r() * 1500, w = 120 + r() * 900; gx.fillStyle = r() < .72 ? W : (r() < .5 ? RED : '#2AD4D4'); gx.globalAlpha = .25 + .6 * r(); gx.fillRect(x, y, w, h); }
  gx.globalAlpha = 1; return true;
}
window.DUR = T1 ? T1 - T0 : DUR;
window.EV = [
  ...S_.map(s => ({ t: s.t, type: 'shot', tr: s.tr })),
  ...S_.filter(s => s.tr === 'whip' || s.tr === 'push' || s.tr === 'wipe').map(s => ({ t: s.t, type: 'whoosh', d: s.d })),
  ...S_.filter(s => s.tr === 'flash').map(s => ({ t: s.t, type: 'flash' })),
  ...GL.map(t => ({ t, type: 'glitch', dur: 9 / FPS })),
  ...ruleHits.map(t => ({ t, type: 'rule' })),
  ...flashes.map(t => ({ t, type: 'carflash' })),
  ...counterOverlay.flatMap(([a0, a1]) => Array.from({ length: 10 }, (_, i) => ({ t: lerp(a0, a1, i / 10), type: 'tick' }))),
];
window.TIME = { lines: T.lines, words: T.words, shots: S_.map(s => [s.t, s.tr, s.grade]) };
window.render = t0 => {
  const t = t0 + T0;
  { const i = shotAt(t); curVX = clampv(S_[i].vx, 304, 1616); }
  const s = compose(t);
  setCtx(f2);
  countUp(t);
  if (!VERT && s.cap !== 0) caption(f2, t);
  glitch(t);
  octx.setTransform(1, 0, 0, 1, 0, 0);
  if (VERT) {
    const vx = clampv(s.vx, 304, 1616);
    octx.drawImage(G, vx - 304, 0, 608, 1080, 0, 0, 1080, 1920);
    if (s.cap !== 0) caption(octx, t);
  } else octx.drawImage(G, 0, 0);
};
await document.fonts.load(`800 40px 'Montserrat'`); await document.fonts.ready;
window.render(0);
window.READY = true;
})();
