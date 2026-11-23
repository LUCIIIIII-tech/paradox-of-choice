// ================= scenes: MAY SUMUSUNOD SA'YO. Daga look: one hero per shot, lamp-lit night, slow camera =================
const S = {};
let CAPY = 1330;
const SCN = { h1: 'hook', h2: 'gate', h3: 'tv', h4: 'shoes', r1: 'cross', r2: 'look', r3: 'store', r4: 'call', r5: 'dial', x1: 'walk', z1: 'cta' };
function camK(t, K, shake = 0) { let i = 0; while (i < K.length - 1 && t > K[i + 1][0]) i++; const a = K[i], b = K[Math.min(K.length - 1, i + 1)], u = b[0] > a[0] ? ss(clamp((t - a[0]) / (b[0] - a[0]))) : 1; cam(lerp(a[1], b[1], u), lerp(a[2], b[2], u), lerp(a[3], b[3], u), 0, shake, t); return [lerp(a[1], b[1], u), lerp(a[2], b[2], u), lerp(a[3], b[3], u)]; }
const NIGHT = '#1c1c2c', SHL = { X: -.9, Y: 3.0, Z: 12 };
// distance walked with a stride that can stop: eases out after stopAt
const walked = (u, speed, stopAt, dur = .5) => u < stopAt ? u * speed : (stopAt + (1 - Math.exp(-(u - stopAt) / dur * 2)) * dur * .5) * speed;

// ---- hook: she walks toward us under the lamp; behind her, a hooded man keeps the same pace. She stops. He stops. ----
S.hook = (t, u) => { const hw = wx('h1', 'huwag'), st = 1 - sm(t, hw - .15, hw + .35), stm = 1 - sm(t, hw + .25, hw + .75);
  cam(lerp(540, 520, ss(u / 4)), lerp(990, 1010, ss(u / 4)), lerp(1.12, 1.26, ss(u / 4)), 0, 0, t); streetSet(t);
  const zw = 2.95 - walked(u, .24, hw, .5), zm = 8.6 - walked(u, .3, hw + .25, .5), pw = t * 7.2, pm = t * 6.4 + 1;
  longShadow('man', .5, zm, t, SHL, { ph: pm, st: stm }); longShadow('woman', -.25, zw, t, SHL, { ph: pw, st });
  const bm = walker('man', .5, zm, t, { ph: pm, st: stm, slot: 1 }), bw = walker('woman', -.25, zw, t, { ph: pw, st });
  const k_ = keep(); lightPass(NIGHT); k_(); rimLight(bm, .75); rimLight(bw, 1);
  chip("MAY SUMUSUNOD SA'YO", CX, 330, t, -.3, '#ff4a5a', 72, { out: E('h1') + .2 }); };

// ---- gate: from inside the yard. Her hand through the bars, the key in the padlock. Out on the street, under the lamp, he has stopped. ----
S.gate = (t, u) => { const nk = wx('h2', 'nakatira'), bb = wx('h2', 'babalik');
  cam(lerp(620, 650, ss(u / 4)), lerp(900, 880, ss(u / 4)), .92, 0, 0, t); streetSet(t, { rain: .6 });
  const zm = lerp(10.5, 8.8, sm(t, T('h2') + .2, nk)), stm = 1 - sm(t, nk - .3, nk + .2); longShadow('man', -1.9, zm, t, SHL, { ph: t * 6.4, st: stm });
  const bm = walker('man', -1.9, zm, t, { ph: t * 6.4, st: stm, slot: 1 }); const k_ = keep();
  dof(7); cam(lerp(540, 560, ss(u / 4)), lerp(1000, 1060, ss(u / 4)), lerp(1.02, 1.16, ss(u / 4)), 0, 0, t);
  gateClose(t, { turn: sm(t, bb + .2, bb + .5), shake: 1 - sm(t, bb, bb + .4) });
  lightPass(NIGHT); k_(); rimLight(bm, .35); };

// ---- 1981: a prison room, the CRT, three inmates watching from the dark; the question; one walker gets a red box ----
S.tv = (t, u) => { const q = wx('h3', 'aatakihin'); cam(lerp(560, 540, ss(u / 6)), lerp(860, 900, ss(u / 6)), lerp(1.0, 1.14, ss(u / 6)), 0, 0, t);
  cellRoom(t); crtTV(540, 820, 1.05, t, { mark: t > q ? 1 : 0, markK: sm(t, q, q + .3) });
  const bx = 540 - 330 * 1.05 + (-70 + 330) * 1.05; L(bx, 760, 640, '150,180,230', 1, .3); L(bx, 1000, 900, null, .4); L(830, 210, 300, '150,170,220', .5, .1);
  dof(3); for (const [ix, iy, is, ph, rot] of [[180, 1640, 1.25, 0, -.08], [560, 1720, 1.4, 1.3, .02], [930, 1650, 1.2, 2.2, .1]]) inmateBack(ix, iy, is, t, { ph, rot });
  const k_ = keep(); lightPass('#202028'); k_(); for (const [ix, iy, is, d, ph] of [[180, 1640, 1.25, .25, 0], [560, 1720, 1.4, 0, 1.3], [930, 1650, 1.2, -.25, 2.2]]) inmateRim(ix, iy, is, 1, d, t, ph);
  timerCard(CX, 300, t, '1981', 'PAG-AARAL', '#ffd040', back(seg(t, T('h3') + .1, T('h3') + .4), 1.6) * (1 - sm(t, q - .6, q - .3))); };

// ---- the walk, at ankle height: short, unsure steps on wet asphalt ----
S.shoes = (t, u) => { const lk = wx('h4', 'lakad'); cam(lerp(540, 560, ss(u / 6)), lerp(1230, 1260, ss(u / 6)), lerp(1.02, 1.1, ss(u / 6)), 0, 0, t);
  lowWalk(t, { gait: GAIT.meek }); const k_ = keep(); lightPass('#22222e'); k_();
  chip('ANG LAKAD', CX, 330, t, lk - .1, '#ffd040', 64, { out: E('h4') }); };

// ---- rule 1: she crosses the street. Then so does he. ----
S.cross = (t, u) => { const dn = wx('r1', 'din'), tw = wx('r1', 'tumawid'), a = sm(t, tw - .2, tw + 2.2), b = sm(t, dn - .2, dn + 1.8);
  cam(lerp(560, 600, ss(u / 4)), lerp(960, 990, ss(u / 4)), lerp(1.12, 1.2, ss(u / 4)), 0, 0, t); streetSet(t);
  const wX = lerp(-1.6, 1.2, a), wZ = lerp(3.6, 3.1, a), mX = lerp(-1.4, 1.1, b), mZ = 9.2 - u * .05;
  longShadow('man', mX, mZ, t, SHL, { ph: t * 6.4 }); longShadow('woman', wX, wZ, t, SHL);
  const bm = walker('man', mX, mZ, t, { ph: t * 6.4, slot: 1 }), bw = walker('woman', wX, wZ, t);
  const k_ = keep(); lightPass(NIGHT); k_(); rimLight(bm, .75); rimLight(bw, 1);
  chip('1. TUMAWID KA', CX, 330, t, T('r1') + .1, '#ffd040', 66, { out: E('r1') }); };
// ---- rule 2: she turns and looks straight at him. He stops under the lamp. ----
S.look = (t, u) => { const mt = wx('r2', 'mata'), push = sm(t, mt - .3, mt + 1.2);
  cam(lerp(600, 560, push), lerp(930, 860, push), lerp(1.1, 1.5, push), 0, 0, t); streetSet(t);
  const mZ = 10 - Math.min(u, mt - T('r2')) * .25, stm = 1 - sm(t, mt - .2, mt + .3);
  longShadow('man', -.4, mZ, t, SHL, { ph: t * 6.4, st: stm }); const bm = walker('man', -.4, mZ, t, { ph: t * 6.4, st: stm, slot: 1 });
  const bw = walker('woman', .62, 1.6 - push * .1, t, { st: 0, ph: 0 }); const k_ = keep(); lightPass(NIGHT); k_(); rimLight(bm, .8); rimLight(bw, 1);
  chip('2. TINGNAN SIYA SA MATA', CX, 330, t, T('r2') + .1, '#ffd040', 62, { out: E('r2') }); };
// ---- rule 3: into the light: the corner store ----
S.store = (t, u) => { const td = wx('r3', 'tindahan'), wa = 1 - sm(t, td - .3, td + .3);
  cam(lerp(540, 560, ss(u / 5)), lerp(1060, 1010, ss(u / 5)), lerp(1.0, 1.1, ss(u / 5)), 0, 0, t); storeClose(t);
  const x = 120 + walked(u, 70, td - T('r3'), .5); const bw = figAt('woman', x, 1700, 470, t, { st: wa, rimx: .01 });
  const k_ = keep(); lightPass('#1e1e2a'); k_(); rimLight(bw, .9);
  chip('3. SA MALIWANAG, MARAMING TAO', CX, 330, t, T('r3') + .1, '#ffd040', 58, { out: E('r3') }); };
// ---- rule 4: the call, out loud ----
S.call = (t, u) => { const ls = wx('r4', 'nandito'), sh = Math.sin(t * 2.1) * 6;
  cam(540 + sh, lerp(960, 920, ss(u / 4)), lerp(1.0, 1.12, ss(u / 4)), 0, 0, t); bokehBG(t, 3); dof(5);
  phoneHand(560, 980, 1.2, t, { mode: 'call', rot: -.08, sec: Math.max(0, t - T('r4') - 1.1), talk: sm(t, ls - .1, ls + .2) * (1 - sm(t, E('r4'), E('r4') + .3)) });
  L(560, 900, 520, '170,200,255', 1, .3); L(560, 1300, 600, null, .6); lightPass('#1a1a28');
  chip('4. TUMAWAG, LAKASAN MO', CX, 330, t, T('r4') + .1, '#ffd040', 62, { out: E('r4') }); };
// ---- rule 5: 9-1-1 ----
S.dial = (t, u) => { const n9 = wx('r5', '911'), d = [n9 - .5, n9 - .1, n9 + .3], num = '911'.slice(0, d.filter(x => t > x).length), pr = d.findIndex(x => t > x && t < x + .25);
  cam(lerp(540, 520, ss(u / 4)), lerp(900, 980, ss(u / 4)), lerp(1.15, 1.4, ss(u / 4)), 0, 0, t); bokehBG(t, 9); dof(5);
  const tk = pr >= 0 ? [['9', '1', '1'][pr] === '9' ? [.18, -.1] : [-.05, .1]] [0] : [0, 0];
  phoneHand(540, 1130, 1.25, t, { mode: 'dial', num, press: pr >= 0 ? '911'[pr] : '', rot: .04, thumb: tk });
  L(540, 900, 560, '170,200,255', 1, .3); L(540, 1300, 600, null, .6); lightPass('#1a1a28');
  chip('5. TUMAWAG SA 911', CX, 300, t, T('r5') + .1, '#ff4a5a', 62, { out: E('r5') }); };
// ---- the answer: the walk they chose, then the walk that tells them no ----
S.walk = (t, u) => { const ky = wx('x1', 'kaya'), sure = t > ky, cp = wx('x1', 'cellphone');
  cam(lerp(540, 560, ss(u / 8)), lerp(1250, 1230, ss(u / 8)), lerp(1.08, 1.0, ss(u / 8)), 0, 0, t);
  lowWalk(t, sure ? { gait: GAIT.sure, ph: (t - ky) * GAIT.sure.speed + 1, dist: (t - ky) * GAIT.sure.speed / TAU * GAIT.sure.stride * 2 } : { gait: GAIT.meek }); const k_ = keep(); lightPass('#22222e'); k_();
  chip('HINDI BUO, HINDI SIGURADO', CX, 330, t, wx('x1', 'hindi') - .1, '#ff4a5a', 58, { out: ky - .1 });
  chip('LUMAKAD NANG SIGURADO', CX, 330, t, ky + .1, '#2ee07a', 62, { out: cp - .2 }); chip('BITAWAN ANG CELLPHONE', CX, 330, t, cp - .1, '#ffd040', 62, { out: E('x1') + .2 }); };
// ---- CTA: the gate, locked, the porch light on ----
S.cta = (t, u) => { cam(lerp(640, 620, ss(u / 5)), 900, .92, 0, 0, t); streetSet(t, { rain: .6 }); const k_ = keep(); dof(7);
  cam(540, lerp(1040, 1000, ss(u / 5)), lerp(1.12, 1.04, ss(u / 5)), 0, 0, t); gateClose(t, { hand: false }); lightPass(NIGHT); k_();
  bigCard(t, T('z1') + .2, "I-SEND MO SA KAPATID MO", 'O SA UMUUWI NANG MAG-ISA', '#ffd040'); };
