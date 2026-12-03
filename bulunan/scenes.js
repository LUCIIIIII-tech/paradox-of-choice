// ================= scenes: BULUNAN. Paano pag nabulunan ka nang mag-isa? Jerome, 3 AM, a rented room. The countdown runs from the moment the piece goes down the wrong road.
// Frame 0 is the worst moment (his choking face, a hand at the throat, the timer, a red flash and shake). Then the story, the anatomy, the mistakes, what to do. =================
const S = {};
let CAPY = 1330;
const SCN = { h1: 'hook', h2: 'clock', b1: 'room', b2: 'eat', b3: 'bite', b4: 'nosound', c1: 'save', x1: 'roads', x2: 'water', x3: 'door', s1: 'cough', s2: 'fist', s3: 'chair', r1: 'out', s4: 'others', c2: 'comment', z1: 'cta' };
const CHIPY = 300, BY = '#ffd040', BR = '#ff4a5a', BG = '#2ee07a';
const subAt = (t, cuts) => { let k = 0; for (let i = 0; i < cuts.length; i++) if (t >= cuts[i]) k = i + 1; return [k, k ? cuts[k - 1] : -1]; };
const wNth = (id, w, n) => { const l = LN[id]; let c = 0; for (const v of (l && l.words) || []) if (v[0].toLowerCase().replace(/[^a-z0-9']/g, '').startsWith(w)) { if (c++ === n) return v[1]; } return l ? l.t0 : 0; };
const lit = amb => { const k_ = keep(); lightPass(amb || '#2a2a34'); k_(); };
const flash = (t, t0, d = .3, col = '255,255,255') => { const q = t - t0; if (q < 0 || q > d) return; reset(); g.fillStyle = `rgba(${col},${1 - q / d})`; g.fillRect(0, 0, W, H); };
const dimAll = a => { reset(); g.fillStyle = `rgba(0,0,0,${a})`; g.fillRect(0, 0, W, H); };
const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const bgc = c => { g.fillStyle = c; g.fillRect(-600, -600, 2280, 3200); };
function shot(t, t0, dur, A, B, o = {}) { const p = eio(clamp((t - t0) / dur)), d = t - t0, hand = o.hand || 0, wh = o.whip ? o.whip * Math.exp(-d * 14) : 0;
  const hx = (Math.sin(t * 1.7) + Math.sin(t * 2.9 + 1) * .5) * hand, hy = (Math.cos(t * 1.3) + Math.sin(t * 3.7) * .4) * hand * .8;
  cam(lerp(A[0], B[0], p) + hx + wh, lerp(A[1], B[1], p) + hy, lerp(A[2], B[2], p), lerp(A[3] || 0, B[3] || 0, p) + (o.whip ? Math.exp(-d * 14) * .03 : 0), o.shake || 0, t); }
// the story clock: starts when the piece goes down (b3 "maling"), runs ~2.8x real time, stops at the first breath (r1 "lumabas")
const clockStart = () => wx('b3', 'maling'), clockStop = () => wx('r1', 'lumabas');
const clockAt = t => t < clockStart() ? 240 : 240 - (Math.min(t, clockStop()) - clockStart()) * 2.8;
const redPulse = (t, a = .18) => { reset(); g.fillStyle = `rgba(160,0,0,${a * (.5 + .5 * Math.sin(t * 7))})`; g.fillRect(0, 0, W, H); };
// the room wide: the bulb, the fan, the table, Jerome at it (backlit)
function blRoom(t, o = {}) { bgc('#0e1210'); g.drawImage(blRoomC(), 0, 0); blBulb(380, 260, t); blFan(860, 1000, .9, t); blTable(440, 1300, .9, t, o); if (!o.empty) { g.save(); g.translate(150, 1230); g.scale(-1, 1); pkPut(jrSitC(), 0, 0, .62); g.restore(); } L(540, 1100, 900, '255,214,150', .8, .12); }
// the hand at the throat (five digits), over the choking profile
function blClaw(t, x, y, s) { ysHand(x + Math.sin(t * 30) * 4, y, 260 * s, t, { rot: 2.4 + Math.sin(t * 9) * .08, curl: [.55, .6, .65, .7], thumbA: 1, sleeve: true }); }

// ---- hook: the worst moment first ----
S.hook = (t, u) => { const mi = wx('h1', 'mag-isa') || wNth('h1', 'at', 0), [k, k0] = subAt(t, [wNth('h1', 'at', 0) - .05]);
  if (k === 0) { CAPY = 1700; shot(t, -.1, 2.6, [560, 900, 1.5], [580, 880, 1.75], { hand: 12, shake: 8 }); bgc('#1a0c0a'); g.fillStyle = rg(500, 700, 40, 900, ['#5a2a20', '#120806']); g.fillRect(-300, -300, 1700, 2400);
    jrProfile(560, 880, 1.3, t, { expr: 'choke' }); blClaw(t, 600, 1300, 1.1); L(420, 700, 800, '255,140,110', 1, .25); lit('#5a2a2a'); redPulse(t, .22); flash(t, -.1, .3, '255,60,60');
    blTimer(t, 240 - t * 6, CX, 560, 1.05); chip('MAY 4 NA MINUTO KA', CX, CHIPY, t, -.3, BR, 76, { out: k0 > 0 ? k0 - .1 : E('h1') }); return; }
  CAPY = 1760; shot(t, k0, 2.4, [500, 1050, 1.25], [500, 1000, 1.1], { whip: 280 }); blRoom(t); L(380, 260, 900, '255,214,150', 1, .3); lit('#3a3a40'); amCut(t, k0); blTimer(t, 240 - t * 6, CX, 560, .8, .9);
  chip('AT MAG-ISA KA', CX, CHIPY, t, k0 + .05, BR, 84, { out: E('h1') + .3 }); };

// ---- four minutes: the timer large over the plate of the throat ----
S.clock = (t, u) => { const ut = wx('h2', 'utak'); CAPY = 1760; shot(t, T('h2'), 4, [540, 1000, .95], [540, 940, 1.1]); blAnat(t); blBolus(t, 1); lit('#5a6070'); redPulse(t, .12);
  blTimer(t, 240, CX, 560, 1.2); chip('4 MINUTO', CX, CHIPY, t, T('h2') + .05, BY, 92, { out: ut - .15 }); chip('UTAK ANG NASISIRA', CX, CHIPY, t, ut - .1, BR, 70, { out: E('h2') + .3 }); };

// ---- 3 AM: the phone clock; the room; Jerome sits ----
S.room = (t, u) => { const at = wx('b1', 'alas-tres') || wx('b1', 'alas'), [k, k0] = subAt(t, [at - .1]); CAPY = 1760;
  if (k === 0) { shot(t, T('b1'), 3, [540, 980, 1.3], [540, 960, 1.45], { whip: -240 }); bgc('#0c0c10'); g.fillStyle = rg(540, 900, 30, 700, ['#2a3a5a', '#0c0c10']); g.fillRect(-300, -300, 1700, 2400);
    rr(330, 560, 420, 820, 50); g.fillStyle = '#0a0a0e'; g.fill(); g.strokeStyle = N3.ink; g.lineWidth = 6; g.stroke(); rr(350, 590, 380, 760, 30); g.fillStyle = lg(0, 590, 0, 1350, ['#1a2a5a', '#0a1430']); g.fill(); g.save(); g.font = '150px Anton'; g.textAlign = 'center'; g.fillStyle = '#eef2ff'; g.fillText('3:00', 540, 860); g.font = '46px Anton'; g.fillText('AM', 540, 930); g.restore(); L(540, 900, 600, '150,190,255', 1, .3); lit('#22263a'); amCut(t, T('b1'));
    chip('SI JEROME, 24, CALL CENTER', CX, CHIPY, t, T('b1') + .05, BY, 58, { out: at - .15 }); return; }
  shot(t, k0, 3, [540, 1100, 1.0], [480, 1100, 1.15]); blRoom(t); lit('#4a4a48'); amCut(t, k0); chip('3:00 AM, KAKAUWI LANG', CX, CHIPY, t, at - .05, BY, 64, { out: E('b1') + .3 }); };

// ---- alone, tired, eating with the phone ----
S.eat = (t, u) => { const cp = wx('b2', 'cellphone'), [k, k0] = subAt(t, [wx('b2', 'pagod') - .05, cp - .2]); CAPY = 1760;
  if (k === 0) { shot(t, T('b2'), 3, [420, 1150, 1.15], [440, 1120, 1.3], { whip: 240 }); blRoom(t); lit('#4a4a48'); amCut(t, T('b2')); }
  if (k === 1) { shot(t, k0, 2.4, [520, 900, 1.2], [540, 880, 1.35], { whip: -240 }); bgc('#0e0e12'); jrProfile(560, 880, 1.25, t, { expr: 'eat' }); L(300, 880, 600, '150,190,255', .9, .25); lit('#2a2a34'); amCut(t, k0); }
  if (k === 2) { shot(t, k0, 3, [400, 1270, 2.0], [440, 1260, 2.3]); blRoom(t); lit('#4a4a48'); amCut(t, k0); }
  chip('MAG-ISA SA KWARTO', CX, CHIPY, t, T('b2') + .05, BY, 70, { out: wx('b2', 'pagod') - .1 }); chip('PAGOD, GUTOM, NAGMAMADALI', CX, CHIPY, t, wx('b2', 'pagod') - .05, BY, 56, { out: E('b2') + .3 }); };

// ---- one big bite; he laughs; the piece goes down the wrong road ----
S.bite = (t, u) => { const nt = wx('b3', 'natawa'), ml = wx('b3', 'maling'), [k, k0] = subAt(t, [nt - .05, ml - .1]); CAPY = 1760;
  if (k === 0) { shot(t, T('b3'), 2.5, [370, 1290, 2.4], [360, 1280, 2.7]); blRoom(t, { bite: 1 }); lit('#4a4a48'); amCut(t, T('b3')); }
  if (k === 1) { shot(t, k0, 2, [520, 900, 1.3], [540, 900, 1.45], { whip: 240 }); bgc('#0e0e12'); jrProfile(560, 880, 1.25, t, { expr: 'relief', tilt: -.08 }); L(300, 880, 600, '150,190,255', .9, .25); lit('#2a2a34'); amCut(t, k0); }
  if (k === 2) { const d = t - k0; shot(t, k0, 2.4, [560, 900, 1.3], [520, 980, 1.8], { shake: d < .5 ? 6 : 0 }); blAnat(t); blBolus(t, clamp(d / 1.2)); lit('#5a6070'); flash(t, k0 + 1.1, .25, '255,40,40'); amCut(t, k0); if (t > clockStart()) blTimer(t, clockAt(t), CX, 560, .8); }
  chip('ISANG SUBO', CX, CHIPY, t, T('b3') + .05, BY, 84, { out: nt - .1 }); chip('NATAWA SIYA', CX, CHIPY, t, nt - .05, BY, 80, { out: ml - .15 }); chip('MALING DAAN', CX, CHIPY, t, ml - .1, BR, 92, { out: E('b3') + .3 }); };

// ---- no sound, no air ----
S.nosound = (t, u) => { const hu = wx('b4', 'huminga'), [k, k0] = subAt(t, [hu - .1]); CAPY = 1760;
  if (k === 0) { shot(t, T('b4'), 2.5, [540, 900, 1.35], [560, 880, 1.6], { hand: 10, shake: 5 }); bgc('#140808'); jrProfile(560, 880, 1.25, t, { expr: 'choke' }); blClaw(t, 600, 1300, 1.0); L(400, 760, 700, '255,140,110', 1, .25); lit('#4a2a2a'); redPulse(t); amCut(t, T('b4')); }
  else { shot(t, k0, 2.5, [500, 980, 1.8], [500, 980, 2.2], { hand: 4 }); blAnat(t); blBolus(t, 1); lit('#5a5060'); redPulse(t); amCut(t, k0); }
  blTimer(t, clockAt(t), CX, 560, .8); chip('WALANG TUNOG', CX, CHIPY, t, T('b4') + .05, BR, 84, { out: hu - .15 }); chip('WALANG HANGIN', CX, CHIPY, t, hu - .1, BR, 84, { out: E('b4') + .3 }); };

// ---- save CTA over the frozen moment ----
S.save = (t, u) => { CAPY = 1560; shot(t, T('c1'), 4, [540, 900, 1.2], [540, 900, 1.3]); bgc('#140808'); jrProfile(560, 880, 1.25, T('c1'), { expr: 'choke' }); lit('#3a2222'); dimAll(.45); blTimer(t, clockAt(t), CX, 560, .7, .8);
  railIcon('save', t, T('c1') + .05, 1560); chip("I-SAVE MO 'TO NGAYON", CX, CHIPY, t, T('c1') + .05, BY, 70, { out: E('c1') + .3 }); };

// ---- the two roads ----
S.roads = (t, u) => { const bg_ = wx('x1', 'baga'), ti = wx('x1', 'tiyan'), ka = wx('x1', 'kapag'), [k, k0] = subAt(t, [bg_ - .1, ti - .1, ka - .1]); CAPY = 1760;
  const F = [[540, 1000, .95], [480, 1260, 1.3], [700, 1260, 1.3], [520, 900, 1.4]][k]; shot(t, Math.max(T('x1'), k0), 2.4, F, [F[0], F[1] - 20, F[2] * 1.08], { whip: k ? 220 : 0 }); blAnat(t);
  if (k === 1) { g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgba(120,200,255,.25)'; g.fillRect(AX(405), AY(720), AX(490) - AX(405), AY(1100) - AY(720)); g.restore(); } if (k === 2) { g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgba(255,200,120,.25)'; g.fillRect(AX(495), AY(720), AX(560) - AX(495), AY(1100) - AY(720)); g.restore(); }
  if (k === 3) blBolus(t, clamp((t - k0) / 2)); lit('#5a6070'); amCut(t, Math.max(T('x1'), k0)); blTimer(t, clockAt(t), CX, 520, .6, .7);
  chip('DALAWANG DAAN', CX, CHIPY, t, T('x1') + .05, BY, 80, { out: bg_ - .15 }); chip('SA BAGA', CX, CHIPY, t, bg_ - .1, BY, 88, { out: ti - .15 }); chip('SA TIYAN', CX, CHIPY, t, ti - .1, BY, 88, { out: ka - .15 }); chip('TUMAWA HABANG KUMAKAIN', CX, CHIPY, t, ka - .1, BR, 60, { out: E('x1') + .3 }); };

// ---- mistake one: water ----
S.water = (t, u) => { const ml = wx('x2', 'mali'), [k, k0] = subAt(t, [ml - .1]); CAPY = 1760; shot(t, Math.max(T('x2'), k0), 2.4, k ? [200, 1300, 2.2] : [300, 1280, 1.8], k ? [180, 1300, 2.5] : [260, 1280, 2.0], { whip: k ? 260 : -240, shake: k ? 6 : 0 });
  blRoom(t, { spill: k ? clamp((t - k0) / .5) : 0 }); lit('#4a4a48'); amCut(t, Math.max(T('x2'), k0)); if (k) flash(t, k0, .2, '255,60,60'); blTimer(t, clockAt(t), CX, 560, .7, .85);
  chip('UNA: UMINOM NG TUBIG', CX, CHIPY, t, T('x2') + .05, BY, 62, { out: ml - .15 }); chip('MALI', CX, CHIPY, t, ml - .1, BR, 110, { out: E('x2') + .3 }); };

// ---- mistake two: the door, too far ----
S.door = (t, u) => { CAPY = 1760; shot(t, T('x3'), 3.5, [500, 1000, 1.1], [880, 850, 1.6], { hand: 8 }); blRoom(t, { empty: 1 }); g.save(); g.globalAlpha = .9; g.save(); g.translate(lerp(200, 600, eio(clamp(u / 3))), 1230); g.scale(-1, 1); pkPut(jrSitC(), 0, 0, .62); g.restore(); g.restore(); L(910, 850, 500, '255,214,150', .8, .2); lit('#4a4a48'); redPulse(t, .14); amCut(t, T('x3'));
  blTimer(t, clockAt(t), CX, 560, .8); chip('PANGALAWA: TUMAKBO SA PINTO', CX, CHIPY, t, T('x3') + .05, BY, 56, { out: wx('x3', 'sayang') - .1 }); chip('SAYANG ANG SEGUNDO', CX, CHIPY, t, wx('x3', 'sayang') - .05, BR, 70, { out: E('x3') + .3 }); };

// ---- what to do: cough if you can ----
S.cough = (t, u) => { const ku = wx('s1', 'kung'), [k, k0] = subAt(t, [ku - .1]); CAPY = 1760;
  if (k === 0) { shot(t, T('s1'), 2.5, [540, 960, 1.2], [540, 940, 1.3], { whip: 260 }); bgc('#0c140e'); g.fillStyle = rg(540, 900, 40, 900, ['#1a4a2a', '#0c140e']); g.fillRect(-300, -300, 1700, 2400); reset(); g.save(); g.font = '120px Anton'; g.textAlign = 'center'; g.fillStyle = BG; g.shadowColor = 'rgba(46,224,122,.8)'; g.shadowBlur = 40; g.fillText('ANG GAGAWIN MO', CX, 960); g.restore(); cam(540, 960, 1, 0, 0, t); amCut(t, T('s1')); }
  else { shot(t, k0, 3, [540, 900, 1.3], [560, 890, 1.45], { hand: 6 }); bgc('#140808'); jrProfile(560, 880, 1.25, t, { expr: 'choke' }); L(400, 760, 700, '255,170,130', 1, .25); lit('#3a2a2a'); amCut(t, k0); }
  blTimer(t, clockAt(t), CX, 560, .7, .85); chip('KAYA PANG UMUBO? UMUBO!', CX, CHIPY, t, ku - .05, BG, 62, { out: E('s1') + .3 }); };

// ---- the fist: above the navel, the other hand over it, in and up, five times ----
S.fist = (t, u) => { const pz = wx('s2', 'pusod'), pt = wx('s2', 'pataas'), lm = wx('s2', 'limang'), [k, k0] = subAt(t, [pz - .1, pt - .2]); CAPY = 1760; bgc('#101014');
  const beats = []; for (let b = lm - .1; b < E('s2') + .5; b += .38) beats.push(b); let push = 0; for (const b of beats) { const q = (t - b) / .3; if (q > 0 && q < 1) push = Math.sin(q * Math.PI); }
  shot(t, Math.max(T('s2'), k0), 2.4, [540, 1000, 1.1], [540, 980, 1.2], { whip: k ? 240 : 0, shake: push * 6 });
  // his front torso in the hoodie, the navel line, the fist and the covering hand
  n3Piece([[220, 300], [860, 300], [900, 1900, 1], [180, 1900, 1]], JRH, { gx: [180, 900], sh: 18, sw: 50, lw: 6, inner: () => { n3Fold([[400, 400], [380, 1200]], 10, .25); n3Fold([[700, 400], [720, 1200]], 10, .25); nvLine([[300, 1260], [780, 1260]], 3, 'rgba(255,255,255,.15)'); } });
  if (k >= 1) { g.save(); g.setLineDash([14, 10]); g.strokeStyle = BY; g.lineWidth = 5; g.beginPath(); g.arc(540, 1260, 34, 0, TAU); g.stroke(); g.setLineDash([]); g.restore(); }
  const fy = 1180 - push * 70, fx = 540; ysHand(fx - 70, fy, 300, t, { rot: -1.45, curl: [1, 1, 1, 1], thumbA: 1.1, sleeve: true }); ysHand(fx + 90, fy - 20, 320, t, { rot: 1.5, curl: [.75, .8, .85, .9], thumbA: .6, sleeve: true });
  if (k >= 2) { g.save(); g.translate(fx, fy - 200); g.fillStyle = `rgba(255,214,120,${.5 + .5 * push})`; g.beginPath(); g.moveTo(-40, 0); g.lineTo(40, 0); g.lineTo(40, -120); g.lineTo(90, -120); g.lineTo(0, -230); g.lineTo(-90, -120); g.lineTo(-40, -120); g.closePath(); g.fill(); g.restore(); }
  L(540, 900, 900, '255,226,190', 1, .2); lit('#3a3640'); amCut(t, Math.max(T('s2'), k0)); blTimer(t, clockAt(t), CX, 560, .6, .8);
  chip('KAMAO SA ITAAS NG PUSOD', CX, CHIPY, t, T('s2') + .05, BY, 60, { out: pt - .25 }); chip('PAPASOK AT PATAAS', CX, CHIPY, t, pt - .2, BG, 70, { out: lm - .15 }); chip('5 BESES, MABILIS', CX, CHIPY, t, lm - .1, BG, 76, { out: E('s2') + .3 }); };

// ---- the chair back: drop your weight on it, again and again ----
S.chair = (t, u) => { const ib = wx('s3', 'ibagsak'), [k, k0] = subAt(t, [wx('s3', 'hanapin') - .1, ib - .1]); CAPY = 1760; const beats = []; for (let b = ib; b < E('s3') + .5; b += .7) beats.push(b); let drop = 0; for (const b of beats) { const q = (t - b) / .4; if (q > 0 && q < 1) drop = Math.sin(q * Math.PI); }
  shot(t, Math.max(T('s3'), k0), 2.6, [540, 1150, 1.05], [540, 1150, 1.18], { whip: k ? 240 : 0, shake: drop * 8 }); blRoom(t, { empty: 1 }); blChair(540, 1640, 1.1);
  if (k >= 2) pkPut(jrChairC(), 470, 1120 + drop * 40, .9); L(540, 1000, 800, '255,214,150', 1, .2); lit('#4a4a48'); amCut(t, Math.max(T('s3'), k0)); if (k >= 2 && drop > .9) flash(t, t - .01, .08, '255,240,200'); blTimer(t, clockAt(t), CX, 560, .7, .85);
  chip('HINDI PA RIN?', CX, CHIPY, t, T('s3') + .05, BR, 84, { out: wx('s3', 'hanapin') - .1 }); chip('SANDALAN NG UPUAN', CX, CHIPY, t, wx('s3', 'hanapin') - .05, BY, 70, { out: ib - .15 }); chip('IBAGSAK ANG BIGAT MO', CX, CHIPY, t, ib - .1, BG, 66, { out: E('s3') + .3 }); };

// ---- out: the piece flies; the timer stops; the first breath ----
S.out = (t, u) => { const lb = wx('r1', 'lumabas'), hi = wx('r1', 'hininga'), [k, k0] = subAt(t, [lb - .1, hi - .3]); CAPY = 1760;
  if (k === 0) { const beats = [T('r1') + .3, T('r1') + 1.0, lb - .2]; let drop = 0; for (const b of beats) { const q = (t - b) / .4; if (q > 0 && q < 1) drop = Math.sin(q * Math.PI); } shot(t, T('r1'), 2.5, [540, 1150, 1.1], [540, 1150, 1.25], { shake: drop * 10 }); blRoom(t, { empty: 1 }); blChair(540, 1640, 1.1); pkPut(jrChairC(), 470, 1120 + drop * 40, .9); lit('#4a4a48'); }
  if (k === 1) { const d = t - k0; shot(t, k0, 2, [480, 900, 1.2], [420, 860, 1.0], { shake: d < .4 ? 12 : 0 }); blAnat(t); blBolus(t, 1, clamp(d / .6)); lit('#5a6070'); flash(t, k0, .35); }
  if (k === 2) { shot(t, k0, 3.5, [540, 900, 1.5], [540, 900, 1.25]); bgc('#0e1418'); g.fillStyle = rg(500, 800, 40, 900, ['#2a4a5a', '#0e1418']); g.fillRect(-300, -300, 1700, 2400); jrProfile(560, 880, 1.25, t, { expr: 'relief' }); L(400, 700, 900, '200,226,255', 1, .25); lit('#3a4048'); }
  amCut(t, Math.max(T('r1'), k0)); blTimer(t, clockAt(t), CX, 560, .8, k === 2 ? .5 : .9);
  chip('IKATLONG BAGSAK', CX, CHIPY, t, T('r1') + .05, BY, 80, { out: lb - .15 }); chip('LUMABAS', CX, CHIPY, t, lb - .1, BG, 110, { out: hi - .35 }); chip('ANG UNANG HININGA', CX, CHIPY, t, hi - .3, BG, 76, { out: E('r1') + .3 }); };

// ---- someone else: five blows on the back, five pushes on the belly ----
S.others = (t, u) => { const lk = wx('s4', 'likod'), ti = wx('s4', 'tiyan'), [k, k0] = subAt(t, [lk - .3, ti - .3]); CAPY = 1760; shot(t, Math.max(T('s4'), k0), 2.4, [540, 1000, 1.05], [540, 980, 1.15], { whip: k ? 240 : 0 });
  blRoom(t, { empty: 1 }); pkPut(jrSitC(), 560, 1230, .8); const beats = []; for (let b = k0; b < k0 + 3; b += .45) beats.push(b); let hit = 0; for (const b of beats) { const q = (t - b) / .25; if (q > 0 && q < 1) hit = Math.sin(q * Math.PI); }
  if (k === 1) { ysHand(820 - hit * 70, 980, 200, t, { rot: 1.3, curl: [.1, .1, .1, .15], thumbA: .4, sleeve: true }); } if (k === 2) blPush(t, (t - k0) / .45 % 1); L(540, 900, 900, '255,214,150', 1, .2); lit('#4a4a48'); amCut(t, Math.max(T('s4'), k0));
  chip('KUNG IBA ANG NABULUNAN', CX, CHIPY, t, T('s4') + .05, BY, 62, { out: lk - .35 }); chip('5 HAMPAS SA LIKOD', CX, CHIPY, t, lk - .3, BG, 72, { out: ti - .35 }); chip('5 TULAK SA TIYAN', CX, CHIPY, t, ti - .3, BG, 72, { out: E('s4') + .3 }); };

S.comment = (t, u) => { CAPY = 1560; shot(t, T('c2'), 4, [540, 1050, 1.1], [540, 1000, 1.2]); blRoom(t, { empty: 1 }); lit('#4a4a48'); dimAll(.35); railIcon('comment', t, wx('c2', 'comment') - .1, 1290); chip('NABULUNAN KA NA BA?', CX, CHIPY, t, T('c2') + .05, BY, 70, { out: wx('c2', 'oo') - .1 }); chip('OO O HINDI?', CX, CHIPY, t, wx('c2', 'oo') - .05, BG, 92, { out: E('c2') + .3 }); };

S.cta = (t, u) => { const sn = wx('z1', 'send'), dk = wx('z1', 'dark'), [k, k0] = subAt(t, [dk - .1]);
  if (k === 0) { CAPY = 1560; shot(t, T('z1'), 5, [540, 1000, 1.05], [540, 960, 1.15]); blRoom(t, { empty: 1 }); lit('#4a4a48'); if (t > sn - .1) railIcon('share', t, sn - .1, 1430);
    chip('ANG ALAM MO ANG SASAGIP SA\'YO', CX, CHIPY, t, T('z1') + .05, BY, 54, { out: sn - .1 }); chip('I-SEND SA KUMAKAIN MAG-ISA', CX, CHIPY, t, sn - .05, BY, 58, { out: dk - .15 }); return; }
  CAPY = 1500; cam(540, 960, lerp(1.0, 1.08, eio(clamp((t - k0) / 3))), 0, 0, t); blRoom(t, { empty: 1 }); dof(7); cam(540, 960, 1, 0, 0, t); lit('#3a3a44'); amHost(t, 540, 3900, 1.5, { enter: k0, lean: k0 + 1.2 }); amCut(t, k0); bigCard(t, k0, 'DARK PSYCHE', 'NANDITO AKO PARA SABIHIN', BY); };
