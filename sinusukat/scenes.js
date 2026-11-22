// ================= scenes: SINUSUKAT KA NIYA. Hook built on the bangungot formula; a share trigger at the end =================
const S = {};
let CAPY = 1330;
const SCN = { k1: 'hook', k2: 'hook', k3: 'eye', k4: 'stamp', k5: 'phone0', a1: 's1', a2: 's2', a3: 's3', a4: 's4', a5: 's5', b1: 'leave', c1: 'end', c2: 'end', z1: 'cta' };
function camK(t, K, shake = 0) { let i = 0; while (i < K.length - 1 && t > K[i + 1][0]) i++; const a = K[i], b = K[Math.min(K.length - 1, i + 1)], u = b[0] > a[0] ? ss(clamp((t - a[0]) / (b[0] - a[0]))) : 1; cam(lerp(a[1], b[1], u), lerp(a[2], b[2], u), lerp(a[3], b[3], u), 0, shake, t); return [lerp(a[1], b[1], u), lerp(a[2], b[2], u), lerp(a[3], b[3], u)]; }
const NAME = 'Miguel';
const SPINE = [[470, 1188], [600, 1176], [720, 1190], [840, 1178], [960, 1192], [1070, 1184], [1150, 1196]];
const HEADP = [470, 1188];
// her bedroom at night: moon through the jalousie, lamp off, the python stretched dead straight beside her
function nightRoom(t, o = {}) { g.drawImage(BEDTEX, -HR.ox, -HR.oy); candle(520, 608, t, .8); nightstand(170, 1520, t, { ring: 0, lamp: 0 }); const b = sleepBed(300, 1520, 760, t, { fem: 1, expr: 'sleep' }); longHair(b.head[0] - 20, b.head[1], t);
  standFan(1010, 1640, .75, t, 1); if (o.snake !== false) snake(SPINE.map(([x, y]) => [x + (o.dx || 0), y + Math.sin(t * .8 + x * .01) * 2]), 50, t, { tongue: o.tongue, glow: o.glow, shadow: true });
  L(760, 520, 800, '150,180,250', .85, .14); L(520, 1250, 420, '170,190,240', .6, .05); if (o.phone) { L(200, 1100, 300, '140,170,255', .9, .25); } return b; }
function nightLight() { lightPass('#1c2036'); }
// a blurred room behind a phone, for the chat beats
function phoneBG(t, tint = '#141826') { nightRoom(t, { snake: true }); nightLight(); dof(7); reset(); g.fillStyle = 'rgba(6,8,16,.55)'; g.fillRect(0, 0, W, H); }

S.hook = (t, u) => { const k2 = T('k2'), si = wx('k2', 'sinusukat');
  camK(t, [[0, 470, 1230, 2.3], [k2, 520, 1220, 1.9], [si + .4, 760, 1230, 1.25], [T('k3'), 760, 1230, 1.2]]);
  nightRoom(t, { tongue: 1, glow: .4 + .6 * ss(seg(t, .2, .9)), phone: 1 }); tapeMeasure([SPINE[0][0] - 10, SPINE[0][1] + 46], [SPINE[6][0] + 20, SPINE[6][1] + 52], ss(seg(t, si - .2, si + 1.2)), t);
  nightLight(); reset(); notifCard(470, 640, .78, NAME, 'Gising ka pa? 🙂', t);
  bigCard(t, -1, 'SINUSUKAT KA NIYA', 'AKALA NIYA, LAMBING LANG', '#ff4a5a', 'rgba(255,60,70,1)'); chip('SINUSUKAT', 470, 790, t, si - .1, '#ffd040', 70); };

S.eye = (t, u) => { const k3 = T('k3'), li = wx('k3', 'linggong'), ga = wx('k3', 'gabigabi'), ka = wx('k3', 'kasya');
  camK(t, [[k3, HEADP[0] + 10, HEADP[1] - 10, 4.2], [ga, HEADP[0] + 40, HEADP[1] - 10, 3.4], [ka, 640, 1220, 1.8], [T('k4'), 660, 1225, 1.7]]); nightRoom(t, { glow: 1, tongue: 1 }); nightLight();
  chip('ILANG LINGGONG HINDI KUMAIN', 470, 330, t, li - .2, '#ffd040', 52, { out: ga - .2 }); chip('GABI-GABI, SA TABI NIYA', 470, 330, t, ga - .1, '#ffffff', 56, { out: ka - .2 }); chip('KASYA BA SIYA?', 470, 330, t, ka - .1, '#ff4a5a', 70); };

S.stamp = (t, u) => { const k4 = T('k4'), ku = wx('k4', 'kuwento'), ta = wx('k4', 'tao'); camK(t, [[k4, 700, 1200, 1.2], [ta, 640, 1220, 1.35]]); nightRoom(t, {}); tapeMeasure([SPINE[0][0] - 10, SPINE[0][1] + 46], [SPINE[6][0] + 20, SPINE[6][1] + 52], 1, t); nightLight();
  chip('KUWENTO LANG DAW', 470, 330, t, ku - .1, '#ffffff', 58, { out: ta - .3 }); reset(); stamp('GINAGAWA RIN NG TAO', 470, 380, seg(t, ta - .2, ta + .1), -.05, '#d8202a', 74); };

S.phone0 = (t, u) => { const k5 = T('k5'), ng = wx('k5', 'ngayon'), gr = wx('k5', 'grooming'); camK(t, [[k5, 540, 960, 1.0], [gr, 540, 900, 1.08]]); phoneBG(t);
  phoneChat(540, 860, 1.22, t, [{ t0: k5, s: 'Good morning 🙂' }, { t0: k5 + .4, s: 'Kumain ka na?' }, { t0: k5 + .8, s: 'Ingat ka ha' }, { t0: k5 + 1.2, s: 'Ikaw lang talaga nakakaintindi sakin' }, { t0: k5 + 1.7, s: 'Gising ka pa? 🙂' }], { name: NAME, typing: k5 + 2 });
  chip('IKAW BA?', 470, 330, t, ng - .1, '#ff4a5a', 76, { out: gr - .2 }); reset(); stamp('GROOMING', 470, 360, seg(t, gr - .15, gr + .15), -.05, '#d8202a', 110); };

S.s1 = (t, u) => { const a1 = T('a1'), pi = wx('a1', 'pinipili'), na = wx('a1', 'nagiisa'); camK(t, [[a1, 600, 900, 1.15], [na, 620, 880, 1.3]]); g.drawImage(BEDTEX, -HR.ox, -HR.oy); candle(520, 608, t, .8);
  ikaw(760, 1560, 760, IPOSE.slump, { back: 1, fem: 1, shirt: ['#e8b8c8', '#c890a4', '#9a6478'] }); hairBack(762, 905, 130, 270);
  const eg = .5 + .5 * Math.sin(t * 2); for (const sd of [-1, 1]) { glow(150 + sd * 14, 1380, 30, '255,200,80', .6 * eg); circ(150 + sd * 14, 1380, 4, `rgba(255,220,120,${eg})`); }
  L(770, 520, 800, '150,180,250', .95, .16); L(150, 1380, 120, '255,200,80', .5 * eg, .1); nightLight(); chip('1. PINIPILI KA', 470, 330, t, pi - .2, '#ffd040', 70); chip('MALUNGKOT. NAG-IISA.', 470, 470, t, na - .5, '#ffffff', 50); };

S.s2 = (t, u) => { const a2 = T('a2'), la = wx('a2', 'lambing'), re = wx('a2', 'regalo'); camK(t, [[a2, 540, 960, 1.0], [a2 + 4, 540, 940, 1.06]]); phoneBG(t);
  phoneChat(540, 860, 1.2, t, [{ t0: a2 + .2, s: 'Para sayo 🎁' }, { t0: re, s: 'Sana magustuhan mo' }, { t0: re + .6, s: 'Tatawag ako mamaya ha' }, { t0: re + 1.2, s: 'Ikaw lang iniisip ko buong araw' }], { name: NAME }); giftBox(800, 1500, 1.2 * back(seg(t, re - .2, re + .1), 2));
  chip('2. LAMBING', 470, 330, t, la - .2, '#ffd040', 70); };

S.s3 = (t, u) => { const a3 = T('a3'), il = wx('a3', 'inilalayo'), ak = wx('a3', 'ako'); camK(t, [[a3, 540, 900, 1.05], [ak, 540, 900, 1.12]]); g.drawImage(BEDTEX, -HR.ox, -HR.oy); corkboard(150, 440, 780, 720);
  [[320, 620, -.08], [700, 600, .06], [330, 960, .05], [710, 980, -.05]].forEach(([x, y, r], i) => friendPhoto(x, y, r, 1 - ss(seg(t, il + i * .5, il + .4 + i * .5)), i, t));
  L(540, 800, 900, '255,214,160', .7, .1); lightPass('#262236'); notifCard(470, 1240, back(seg(t, wx('a3', 'hindi') - .2, wx('a3', 'hindi') + .1), 2), NAME, 'Hindi ka nila naiintindihan. Ako lang.', t);
  chip('3. INILALAYO KA', 470, 330, t, il - .2, '#ffd040', 70); };

S.s4 = (t, u) => { const a4 = T('a4'), ti = wx('a4', 'tinitest'), ma = wx('a4', 'maliit'), pa = wx('a4', 'palaki'); camK(t, [[a4, 540, 960, 1.0], [pa, 540, 940, 1.06]]); phoneBG(t);
  phoneChat(540, 840, 1.2, t, [{ t0: ma - .2, s: 'Pwede mo ba ako tawagan mamaya?' }, { t0: ma + .6, s: 'Bakit mo siya kinakausap?' }, { t0: pa - .2, s: 'Send mo nga location mo', red: 1 }, { t0: pa + .5, s: 'Picture mo ngayon. Please 🙏', red: 1 }], { name: NAME });
  tapeMeasure([120, 1560], [960, 1560], ss(seg(t, ti, pa + 1)), t); chip('4. TINITEST KA', 470, 330, t, ti - .2, '#ffd040', 70); };

S.s5 = (t, u) => { const a5 = T('a5'), si = wx('a5', 'sikreto'), at = wx('a5', 'atin'); camK(t, [[a5, 540, 960, 1.0], [a5 + 3, 540, 960, 1.1]]); phoneBG(t, '#0c0e18');
  phoneChat(540, 860, 1.2, t, [{ t0: a5 + .1, s: 'Wag mo na sabihin sa kanila ha' }, { t0: at - .1, s: "Atin lang 'to 🤫", red: 1 }], { name: NAME, typing: at + .8 }); chip('5. SIKRETO', 470, 330, t, si - .2, '#ffd040', 70); };

S.leave = (t, u) => { const b1 = T('b1'), um = wx('b1', 'umalis'), hu = wx('b1', 'huwag'); camK(t, [[b1, 540, 960, 1.0], [hu, 540, 980, 1.15], [T('c1'), 540, 990, 1.2]]); g.fillStyle = lg(0, 0, 0, 1920, ['#0a0c18', '#1a1430']); g.fillRect(-500, -500, 2100, 3000);
  const ck = ss(seg(t, b1, hu + 1)); snake(coilSpine2(540, 1060, 330, t, ck), 70, t, { glow: 1, tongue: 1, segs: true });
  notifCard(470, 960, back(seg(t, hu - .2, hu + .1), 2), NAME, 'Huwag kang umalis. Mahal lang kita.', t); L(540, 960, 700, '170,150,255', .8, .15); lightPass('#1a1428');
  chip('KAPAG AALIS KA NA...', 470, 330, t, b1 + .2, '#ffffff', 56, { out: hu - .2 }); };
// a loose ring that tightens around the notification as k goes 0 to 1
function coilSpine2(cx, cy, r, t, k) { const P = []; const rr_ = lerp(r * 1.5, r, k); P.push([cx - rr_ * .2, cy - rr_ * .9]); for (let i = 0; i <= 44; i++) { const a = -Math.PI / 2 - .3 + i / 44 * TAU * 1.05, q = rr_ * (1 + .05 * Math.sin(i)); P.push([cx + Math.cos(a) * q * 1.25, cy + Math.sin(a) * q * .62]); } return P; }

S.end = (t, u) => { const c1 = T('c1'), bi = wx('c1', 'bilis'), c2 = T('c2'), su = wx('c2', 'sinusukat');
  camK(t, [[c1, 760, 1230, 1.2], [c2, 620, 1225, 1.5], [su, 500, 1220, 2.1], [T('z1'), 490, 1215, 2.2]]); nightRoom(t, { glow: 1, tongue: 1 }); tapeMeasure([SPINE[0][0] - 10, SPINE[0][1] + 46], [SPINE[6][0] + 20, SPINE[6][1] + 52], 1, t); nightLight();
  chip('SOBRANG BILIS MAGMAHAL', 470, 330, t, bi - .2, '#ffffff', 52, { out: c2 - .1 }); chip('INILALAYO KA', 470, 450, t, wx('c1', 'inilalayo') - .1, '#ffffff', 52, { out: c2 - .1 }); chip('HUMIHINGI NG SIKRETO', 470, 570, t, wx('c1', 'sikreto') - .1, '#ffffff', 52, { out: c2 - .1 });
  reset(); stamp('SINUSUKAT KA NIYA', 470, 380, seg(t, su - .15, su + .15), -.05, '#d8202a', 84); };

S.cta = (t, u) => { const z1 = T('z1'); camK(t, [[z1, 540, 960, 1.0], [z1 + 3, 540, 950, 1.05]]); phoneBG(t);
  phoneChat(540, 880, 1.2, t, [{ t0: z1 + .3, me: 1, s: 'Bes, panoorin mo to 👇' }, { t0: z1 + .9, me: 1, s: 'Yung bago mong ka-chat... ingat ka ha ❤️' }], { name: 'Bestie', avatar: '#e85a8a' });
  chip("I-SEND MO 'TO", 470, 330, t, z1 + .1, '#ffd040', 70); chip('SA KAIBIGAN MONG MAY BAGONG KA-CHAT', 470, 450, t, z1 + .5, '#ffffff', 42); };
