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

// ---- the chair back: the room first, then his giant shadow dropping onto it on "ibagsak" ----
S.chair = (t, u) => { const ib = wx('s3', 'ibagsak'), [k, k0] = subAt(t, [wx('s3', 'hanapin') - .1, ib - .1]); CAPY = 1760; const beats = []; for (let b = ib; b < E('s3') + .5; b += .7) beats.push(b); let drop = 0; for (const b of beats) { const q = (t - b) / .4; if (q > 0 && q < 1) drop = Math.sin(q * Math.PI); }
  if (k < 2) { shot(t, Math.max(T('s3'), k0), 2.6, [540, 1300, 1.3], [540, 1280, 1.5], { whip: k ? 240 : 0 }); blRoom(t, { empty: 1 }); blChair(540, 1640, 1.1); lit('#4a4a48'); }
  else { shot(t, k0, 3, [540, 1100, 1.0], [540, 1080, 1.1], { shake: drop * 10 }); blWallShadow(t, 'chair', { drop }); lit('#6a625a'); if (drop > .9) flash(t, t - .01, .08, '255,240,200'); }
  amCut(t, Math.max(T('s3'), k0)); blTimer(t, clockAt(t), CX, 520, .7, .85);
  chip('HINDI PA RIN?', CX, CHIPY, t, T('s3') + .05, BR, 84, { out: wx('s3', 'hanapin') - .1 }); chip('SANDALAN NG UPUAN', CX, CHIPY, t, wx('s3', 'hanapin') - .05, BY, 70, { out: ib - .15 }); chip('IBAGSAK ANG BIGAT MO', CX, CHIPY, t, ib - .1, BG, 66, { out: E('s3') + .3 }); };
// ---- out: the chair in the room, the third drop; the piece flies at us; dawn and the first breath ----
S.out = (t, u) => { const lb = wx('r1', 'lumabas'), hi = wx('r1', 'hininga'), [k, k0] = subAt(t, [lb - .1, hi - .3]); CAPY = 1760;
  if (k === 0) { const beats = [T('r1') + .3, T('r1') + 1.0, lb - .2]; let drop = 0; for (const b of beats) { const q = (t - b) / .4; if (q > 0 && q < 1) drop = Math.sin(q * Math.PI); } shot(t, T('r1'), 2.5, [540, 1150, 1.1], [540, 1150, 1.25], { shake: drop * 10 }); blRoom(t, { empty: 1 }); blChair(540, 1640, 1.1); pkPut(jrChairC(), 470, 1120 + drop * 40, .9); lit('#4a4a48'); }
  if (k === 1) { shot(t, k0, 2, [540, 900, 1.0], [540, 900, 1.15], { shake: (t - k0) < .4 ? 14 : 0 }); blBolusOut(t, clamp((t - k0) / 1.2)); lit('#4a4038'); flash(t, k0, .35); }
  if (k === 2) { shot(t, k0, 4, [540, 900, 1.3], [540, 880, 1.15]); blDawn(t, clamp((t - k0) / 2.5)); jrProfile(600, 1150, 1.15, t, { expr: 'relief' }); L(500, 700, 900, '255,214,170', 1, .25); lit('#4a4048'); }
  amCut(t, Math.max(T('r1'), k0)); blTimer(t, clockAt(t), CX, 520, .8, k === 2 ? .4 : .9);
  chip('IKATLONG BAGSAK', CX, CHIPY, t, T('r1') + .05, BY, 80, { out: lb - .15 }); chip('LUMABAS', CX, CHIPY, t, lb - .1, BG, 110, { out: hi - .35 }); chip('ANG UNANG HININGA', CX, CHIPY, t, hi - .3, BG, 76, { out: E('r1') + .3 }); };

// ================= SHOT LIST v2: one new picture per beat, no set more than twice, never twice in a row =================
// h1 profile-choke > wall-shadow | h2 brain | b1 room > clock | b2 fan > table-top | b3 spoon > phone > x-ray | b4 eye > POV | c1 brain-dim
// x1 x-ray roads | x2 glass slow-mo | x3 door dolly | s1 card > cough wave | s2 fist | s3 chair room > wall-shadow chair | r1 chair room > piece out > dawn
// s4 field plate | c2 table-top aftermath | z1 dawn window > narrator
const MKS = {};
function blPhoneMacro(t) { bgc('#08080c'); g.fillStyle = rg(540, 900, 30, 900, ['#3a2a1a', '#08080c']); g.fillRect(-300, -300, 1700, 2400);
  g.save(); g.translate(540, 960); g.rotate(-.06); rr(-330, -640, 660, 1280, 70); g.fillStyle = '#0a0a0e'; g.fill(); g.strokeStyle = '#2a2a30'; g.lineWidth = 14; g.stroke(); rr(-300, -600, 600, 1200, 48); g.fillStyle = lg(0, -600, 0, 600, ['#ffcf4a', '#ff7a5a', '#b8305a']); g.fill();
  g.save(); g.beginPath(); rr(-300, -600, 600, 1200, 48); g.clip(); for (let i = 0; i < 14; i++) { const p = (t * .5 + hash(i)) % 1; g.font = `${80 + 60 * hash(i * 3)}px serif`; g.textAlign = 'center'; g.globalAlpha = 1 - p; g.fillText(i % 2 ? '😂' : '🤣', -240 + hash(i * 5) * 480, 560 - p * 1200); } g.globalAlpha = 1;
  g.font = '300px serif'; g.fillText('😂', 0, 120 + Math.sin(t * 12) * 20); g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(-300, 440, 600, 160); g.fillStyle = '#fff'; g.font = '46px Anton'; g.fillText('HAHAHAHA', 0, 540); g.restore();
  g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.moveTo(-300, -600); g.lineTo(-60, -600); g.lineTo(-300, -100); g.fill(); g.restore(); L(540, 960, 900, '255,190,120', 1, .3); }
function blWave(t, t0) { bgc('#04100a'); g.fillStyle = rg(540, 960, 30, 900, ['#0e3a1e', '#04100a']); g.fillRect(-300, -300, 1700, 2400); for (let i = 0; i < 30; i++) nvLine([[0, i * 70], [1080, i * 70]], 1, 'rgba(46,224,122,.08)'); for (let i = 0; i < 16; i++) nvLine([[i * 70, 0], [i * 70, 1920]], 1, 'rgba(46,224,122,.08)');
  const d = t - t0, burst = Math.exp(-(((d % 1.1) - .15) ** 2) * 60); g.strokeStyle = '#2ee07a'; g.lineWidth = 8; g.shadowColor = 'rgba(46,224,122,.9)'; g.shadowBlur = 30; g.beginPath(); for (let x = 0; x <= 1080; x += 6) { const e = Math.exp(-(((x - 540) / 260) ** 2)); g.lineTo(x, 960 + Math.sin(x * .09 + t * 30) * 300 * e * burst + Math.sin(x * .03 + t * 4) * 12); } g.stroke(); g.shadowBlur = 0;
  reset(); g.save(); g.font = '120px Anton'; g.textAlign = 'center'; g.fillStyle = '#eafff2'; g.shadowColor = 'rgba(46,224,122,.8)'; g.shadowBlur = 30; g.fillText('UMUBO', CX, 1420); g.restore(); }
// the field plate for s4: two panels drawn in ink on parchment
const blPlateC = () => pkC('plate4', 1080, 1920, () => { g.fillStyle = lg(0, 0, 0, 1920, ['#efe3c8', '#e2d2b0', '#c8b48e']); g.fillRect(0, 0, 1080, 1920); for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(120,90,50,${.03 + .05 * hash(i)})`; g.fillRect(hash(i * 1.3) * 1080, hash(i * 2.1) * 1920, 2, 2); }
  g.strokeStyle = 'rgba(90,60,30,.6)'; g.lineWidth = 3; g.strokeRect(60, 60, 960, 1800); g.strokeRect(120, 420, 840, 600); g.strokeRect(120, 1120, 840, 600);
  g.save(); g.globalCompositeOperation = 'multiply'; g.translate(420, 950); g.scale(.55, .55); g.drawImage(jrChairC(), -450, -1300); g.restore(); g.save(); g.globalCompositeOperation = 'multiply'; g.translate(620, 1660); g.scale(.5, .5); g.drawImage(jrSitC(), -450, -1300); g.restore();
  g.fillStyle = '#4a3420'; g.font = '600 64px Caveat'; g.textAlign = 'center'; g.fillText('kung iba ang nabulunan', 540, 300); g.font = '600 54px Caveat'; g.fillText('I. limang hampas sa likod', 540, 500); g.fillText('II. limang tulak sa tiyan', 540, 1200); });
function blFieldPlate(t, k) { g.drawImage(blPlateC(), 0, 0); const beats = [0, .45, .9, 1.35, 1.8]; let hit = 0; for (const b of beats) { const q = ((t * 1) % 2.4 - b) / .25; if (q > 0 && q < 1) hit = Math.sin(q * Math.PI); }
  if (k === 0) ysHand(720 - hit * 80, 660, 200, t, { rot: 1.4, curl: [.1, .1, .1, .15], thumbA: .4, sleeve: true }); else { g.save(); g.translate(560, 1440 - hit * 40); g.fillStyle = `rgba(200,60,40,${.6 + .4 * hit})`; g.beginPath(); g.moveTo(-30, 80); g.lineTo(30, 80); g.lineTo(30, 0); g.lineTo(70, 0); g.lineTo(0, -90); g.lineTo(-70, 0); g.lineTo(-30, 0); g.closePath(); g.fill(); g.restore(); } L(540, 900, 1300, '255,236,200', 1, .1); }

S.hook = (t, u) => { const at = wNth('h1', 'at', 0), [k, k0] = subAt(t, [at - .05]);
  if (k === 0) { CAPY = 1700; shot(t, -.1, 2.6, [560, 900, 1.5], [580, 880, 1.75], { hand: 12, shake: 8 }); bgc('#1a0c0a'); g.fillStyle = rg(500, 700, 40, 900, ['#5a2a20', '#120806']); g.fillRect(-300, -300, 1700, 2400);
    jrProfile(560, 880, 1.3, t, { expr: 'choke' }); blClaw(t, 600, 1300, 1.1); L(420, 700, 800, '255,140,110', 1, .25); lit('#5a2a2a'); redPulse(t, .22); flash(t, -.1, .3, '255,60,60');
    blTimer(t, 240 - t * 6, CX, 560, 1.05); chip('MAY 4 NA MINUTO KA', CX, CHIPY, t, -.3, BR, 76, { out: at - .1 }); return; }
  CAPY = 1760; shot(t, k0, 2, [540, 1100, 1.0], [540, 1060, 1.15], { whip: 300, shake: 5 }); blWallShadow(t, 'claw'); lit('#6a625a'); redPulse(t, .1); amCut(t, k0); flash(t, k0, .1, '255,60,60'); blTimer(t, 240 - t * 6, CX, 560, .8, .9);
  chip('AT MAG-ISA KA', CX, CHIPY, t, k0 + .05, BR, 84, { out: E('h1') + .3 }); };
S.clock = (t, u) => { const ut = wx('h2', 'utak'); CAPY = 1760; shot(t, T('h2'), 4.5, [540, 1000, 1.0], [540, 980, 1.25]); blBrain(t, t < ut ? 1 : lerp(1, .25, clamp((t - ut) / 1.2))); lit('#4a4050');
  blTimer(t, 240, CX, 520, 1.0); chip('4 MINUTO', CX, CHIPY, t, T('h2') + .05, BY, 92, { out: ut - .15 }); chip('UTAK ANG NASISIRA', CX, CHIPY, t, ut - .1, BR, 70, { out: E('h2') + .3 }); };
S.room = (t, u) => { const at = wx('b1', 'alas'), [k, k0] = subAt(t, [at - .1]); CAPY = 1760;
  if (k === 0) { shot(t, T('b1'), 3.5, [560, 1150, 1.15], [480, 1120, 1.0], { whip: -260 }); blRoom(t); lit('#4a4a48'); amCut(t, T('b1')); chip('SI JEROME, 24, CALL CENTER', CX, CHIPY, t, T('b1') + .05, BY, 58, { out: at - .15 }); return; }
  shot(t, k0, 3, [540, 900, 1.05], [540, 900, 1.3], { whip: 260 }); blClock(t); lit('#4a4a48'); amCut(t, k0); chip('3:00 AM, KAKAUWI LANG', CX, CHIPY, t, at - .05, BY, 64, { out: E('b1') + .3 }); };
S.eat = (t, u) => { const pg = wx('b2', 'pagod'), [k, k0] = subAt(t, [pg - .05]); CAPY = 1760;
  if (k === 0) { shot(t, T('b2'), 3, [540, 960, 1.1], [520, 960, 1.35], { whip: 260 }); blFanMacro(t); lit('#3a4040'); amCut(t, T('b2')); chip('MAG-ISA SA KWARTO', CX, CHIPY, t, T('b2') + .05, BY, 70, { out: pg - .1 }); return; }
  shot(t, k0, 4, [540, 1000, 1.0], [600, 900, 1.2], { whip: -260 }); blTopTable(t, { hands: 1, lift: .3 + .3 * Math.sin(t * 2) }); lit('#5a5048'); amCut(t, k0); chip('PAGOD, GUTOM, NAGMAMADALI', CX, CHIPY, t, pg - .05, BY, 56, { out: E('b2') + .3 }); };
S.bite = (t, u) => { const nt = wx('b3', 'natawa'), ml = wx('b3', 'maling'), [k, k0] = subAt(t, [nt - .05, ml - .1]); CAPY = 1760;
  if (k === 0) { shot(t, T('b3'), 2.4, [540, 1000, 1.0], [540, 980, 1.1]); blSpoon(t, clamp((t - T('b3')) / Math.max(1, nt - T('b3')))); lit('#3a3030'); amCut(t, T('b3')); }
  if (k === 1) { shot(t, k0, 2, [540, 960, 1.1], [540, 940, 1.3], { whip: 280, shake: 4 }); blPhoneMacro(t); lit('#4a3a30'); amCut(t, k0); }
  if (k === 2) { const d = t - k0; shot(t, k0, 2.4, [560, 900, 1.3], [520, 980, 1.8], { shake: d < .5 ? 6 : 0 }); blAnat(t); blBolus(t, clamp(d / 1.2)); lit('#5a6070'); flash(t, k0 + 1.1, .25, '255,40,40'); amCut(t, k0); if (t > clockStart()) blTimer(t, clockAt(t), CX, 560, .8); }
  chip('ISANG SUBO', CX, CHIPY, t, T('b3') + .05, BY, 84, { out: nt - .1 }); chip('NATAWA SIYA', CX, CHIPY, t, nt - .05, BY, 80, { out: ml - .15 }); chip('MALING DAAN', CX, CHIPY, t, ml - .1, BR, 92, { out: E('b3') + .3 }); };
S.nosound = (t, u) => { const hu = wx('b4', 'huminga'), [k, k0] = subAt(t, [hu - .1]); CAPY = 1760;
  if (k === 0) { shot(t, T('b4'), 2.5, [540, 950, 1.0], [540, 950, 1.25], { hand: 6 }); blEye(t, { panic: clamp((t - T('b4')) / 1.5), look: Math.sin(t * 6) * .4 }); lit('#5a3a3a'); redPulse(t, .12); amCut(t, T('b4')); }
  else { shot(t, k0, 3, [540, 1100, 1.0], [540, 1050, 1.12], { hand: 14 }); blPOV(t, clamp((t - k0) / 2.5), () => blRoom(t, { empty: 1 })); amCut(t, k0); }
  blTimer(t, clockAt(t), CX, 560, .8); chip('WALANG TUNOG', CX, CHIPY, t, T('b4') + .05, BR, 84, { out: hu - .15 }); chip('WALANG HANGIN', CX, CHIPY, t, hu - .1, BR, 84, { out: E('b4') + .3 }); };
S.save = (t, u) => { CAPY = 1560; shot(t, T('c1'), 4, [540, 980, 1.1], [540, 980, 1.3]); blBrain(t, lerp(.6, .35, clamp(u / 4))); lit('#3a3040'); dimAll(.3); blTimer(t, clockAt(t), CX, 520, .7, .85);
  railIcon('save', t, T('c1') + .05, 1560); chip("I-SAVE MO 'TO NGAYON", CX, CHIPY, t, T('c1') + .05, BY, 70, { out: E('c1') + .3 }); };
S.roads = (t, u) => { const bg_ = wx('x1', 'baga'), ti = wx('x1', 'tiyan'), ka = wx('x1', 'kapag'), [k, k0] = subAt(t, [bg_ - .1, ti - .1, ka - .1]); CAPY = 1760;
  const F = [[540, 1300, 1.2], [470, 1260, 1.5], [720, 1260, 1.5], [440, 940, 1.6]][k]; shot(t, Math.max(T('x1'), k0), 2.4, F, [F[0], F[1] - 30, F[2] * 1.1], { whip: k ? (k % 2 ? 240 : -240) : 0 }); blAnat(t);
  if (k === 1) { g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgba(120,200,255,.35)'; g.fillRect(AX(405), AY(720), AX(490) - AX(405), AY(1100) - AY(720)); g.restore(); } if (k === 2) { g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgba(255,200,120,.35)'; g.fillRect(AX(495), AY(720), AX(560) - AX(495), AY(1100) - AY(720)); g.restore(); }
  if (k === 3) blBolus(t, clamp((t - k0) / 2)); lit('#5a6070'); amCut(t, Math.max(T('x1'), k0)); blTimer(t, clockAt(t), CX, 520, .6, .7);
  chip('DALAWANG DAAN', CX, CHIPY, t, T('x1') + .05, BY, 80, { out: bg_ - .15 }); chip('SA BAGA', CX, CHIPY, t, bg_ - .1, BY, 88, { out: ti - .15 }); chip('SA TIYAN', CX, CHIPY, t, ti - .1, BY, 88, { out: ka - .15 }); chip('TUMAWA HABANG KUMAKAIN', CX, CHIPY, t, ka - .1, BR, 60, { out: E('x1') + .3 }); };
S.water = (t, u) => { const ml = wx('x2', 'mali'), d = t - T('x2'); CAPY = 1760; shot(t, T('x2'), 5, [520, 1000, 1.05], [600, 1000, 1.25], { shake: t > ml && t < ml + .4 ? 10 : 0 }); blGlassSlow(t, clamp(d / 4)); lit('#3a4048'); amCut(t, T('x2'));
  if (t > ml - .05) { const kk = back(clamp((t - ml + .05) / .3), 2); reset(); g.save(); g.translate(CX, 960); g.scale(kk, kk); g.rotate(-.12); g.strokeStyle = '#ff2a3a'; g.lineWidth = 46; g.lineCap = 'round'; g.shadowColor = 'rgba(255,40,60,.9)'; g.shadowBlur = 40; g.beginPath(); g.moveTo(-260, -260); g.lineTo(260, 260); g.moveTo(260, -260); g.lineTo(-260, 260); g.stroke(); g.restore(); flash(t, ml, .2, '255,40,40'); }
  blTimer(t, clockAt(t), CX, 520, .7, .85); chip('UNA: UMINOM NG TUBIG', CX, CHIPY, t, T('x2') + .05, BY, 62, { out: ml - .15 }); chip('MALI', CX, CHIPY, t, ml - .1, BR, 110, { out: E('x2') + .3 }); };
S.door = (t, u) => { CAPY = 1760; shot(t, T('x3'), 4, [540, 980, 1.0], [540, 940, 1.05], { hand: 6 }); blDoorDolly(t, clamp(u / 4)); lit('#3a3a38'); redPulse(t, .14); amCut(t, T('x3'));
  blTimer(t, clockAt(t), CX, 520, .8); chip('PANGALAWA: TUMAKBO SA PINTO', CX, CHIPY, t, T('x3') + .05, BY, 56, { out: wx('x3', 'sayang') - .1 }); chip('SAYANG ANG SEGUNDO', CX, CHIPY, t, wx('x3', 'sayang') - .05, BR, 70, { out: E('x3') + .3 }); };
S.cough = (t, u) => { const ku = wx('s1', 'kung'), [k, k0] = subAt(t, [ku - .1]); CAPY = 1760;
  if (k === 0) { shot(t, T('s1'), 2.5, [540, 960, 1.2], [540, 940, 1.3], { whip: 260 }); bgc('#0c140e'); g.fillStyle = rg(540, 900, 40, 900, ['#1a4a2a', '#0c140e']); g.fillRect(-300, -300, 1700, 2400); reset(); g.save(); g.font = '120px Anton'; g.textAlign = 'center'; g.fillStyle = BG; g.shadowColor = 'rgba(46,224,122,.8)'; g.shadowBlur = 40; g.fillText('ANG GAGAWIN MO', CX, 960); g.restore(); cam(540, 960, 1, 0, 0, t); amCut(t, T('s1')); }
  else { shot(t, k0, 3, [540, 960, 1.0], [540, 960, 1.1], { shake: 4 }); blWave(t, k0); amCut(t, k0); }
  blTimer(t, clockAt(t), CX, 520, .7, .85); chip('KAYA PANG UMUBO? UMUBO!', CX, CHIPY, t, ku - .05, BG, 62, { out: E('s1') + .3 }); };
S.others = (t, u) => { const lk = wx('s4', 'likod'), ti = wx('s4', 'tiyan'), [k, k0] = subAt(t, [ti - .3]); CAPY = 1760; shot(t, Math.max(T('s4'), k0), 3, k ? [540, 1420, 1.3] : [540, 740, 1.3], k ? [540, 1400, 1.45] : [540, 720, 1.45], { whip: k ? 260 : 0 });
  blFieldPlate(t, k); lit('#9a8c74'); amCut(t, Math.max(T('s4'), k0));
  chip('KUNG IBA ANG NABULUNAN', CX, CHIPY, t, T('s4') + .05, BY, 62, { out: lk - .35 }); chip('5 HAMPAS SA LIKOD', CX, CHIPY, t, lk - .3, BG, 72, { out: ti - .35 }); chip('5 TULAK SA TIYAN', CX, CHIPY, t, ti - .3, BG, 72, { out: E('s4') + .3 }); };
S.comment = (t, u) => { CAPY = 1560; shot(t, T('c2'), 4, [540, 980, 1.2], [540, 960, 1.05]); blTopTable(t, { bite: 1 }); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(120,140,160,.5)'; g.beginPath(); g.ellipse(260, 700, 260, 140, .4, 0, TAU); g.fill(); g.restore(); lit('#4a4440'); dimAll(.25);
  railIcon('comment', t, wx('c2', 'comment') - .1, 1290); chip('NABULUNAN KA NA BA?', CX, CHIPY, t, T('c2') + .05, BY, 70, { out: wx('c2', 'oo') - .1 }); chip('OO O HINDI?', CX, CHIPY, t, wx('c2', 'oo') - .05, BG, 92, { out: E('c2') + .3 }); };
S.cta = (t, u) => { const sn = wx('z1', 'send'), dk = wx('z1', 'dark'), [k0_, k00] = subAt(t, [sn - .15]), [k, k0] = subAt(t, [dk - .1]);
  if (k === 0 && k0_ === 1) { CAPY = 1560; shot(t, k00, 2.5, [540, 960, 1.0], [540, 940, 1.2], { whip: 280 }); blPhoneMacro(t); lit('#4a3a30'); amCut(t, k00); railIcon('share', t, sn - .1, 1430); chip('I-SEND SA KUMAKAIN MAG-ISA', CX, CHIPY, t, sn - .05, BY, 58, { out: dk - .15 }); return; }
  if (k === 0) { CAPY = 1560; shot(t, T('z1'), 4, [540, 900, 1.3], [540, 820, 1.05]); blDawn(t, clamp(.6 + u / 6)); lit('#4a4048');
    chip('ANG ALAM MO ANG SASAGIP SA\'YO', CX, CHIPY, t, T('z1') + .05, BY, 54, { out: sn - .1 }); chip('I-SEND SA KUMAKAIN MAG-ISA', CX, CHIPY, t, sn - .05, BY, 58, { out: dk - .15 }); return; }
  CAPY = 1500; cam(540, 960, lerp(1.0, 1.08, eio(clamp((t - k0) / 3))), 0, 0, t); blDawn(t, 1); dof(7); cam(540, 960, 1, 0, 0, t); lit('#4a4048'); amHost(t, 540, 3900, 1.5, { enter: k0, lean: k0 + 1.2 }); amCut(t, k0); bigCard(t, k0, 'DARK PSYCHE', 'NANDITO AKO PARA SABIHIN', BY); };
