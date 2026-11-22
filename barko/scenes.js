// ================= scenes: ANG DILIM NG BARKONG PANGISDA. Hook: the body bag goes over the rail at frame 1 =================
const S = {};
let CAPY = 1330;
const SCN = { h1: 'hook', h2: 'sink', h3: 'alone', a1: 'news', a2: 'bunk', a3: 'dark', b1: 'taxi', b2: 'shots', b3: 'court', c1: 'map', c2: 'contract', z1: 'cta' };
function camK(t, K, shake = 0) { let i = 0; while (i < K.length - 1 && t > K[i + 1][0]) i++; const a = K[i], b = K[Math.min(K.length - 1, i + 1)], u = b[0] > a[0] ? ss(clamp((t - a[0]) / (b[0] - a[0]))) : 1; cam(lerp(a[1], b[1], u), lerp(a[2], b[2], u), lerp(a[3], b[3], u), 0, shake, t); return [lerp(a[1], b[1], u), lerp(a[2], b[2], u), lerp(a[3], b[3], u)]; }
const SEA = '#202a3a';
const CREW = (t, push) => { crewman(300 + push * 20, 1470, 470, t, 1, { dir: 1, reach: [120 + push * 30, -230 - push * 70] }); crewman(910 - push * 20, 1480, 480, t, 1, { dir: -1, reach: [120 + push * 30, -228 - push * 70] }); };

// ---- hook: lift, tip, gone; the splash; the rail in the rain; the men walk away ----
S.hook = (t, u) => { const tip = 1.3, gone = 2.0, kon = wx('h1', 'kontrata'), nak = wx('h1', 'nakauwi'), tat = wx('h1', 'tatlong');
  if (t < 2.7) { camK(t, [[0, 600, 1060, 1.25], [gone, 600, 1000, 1.15], [2.7, 600, 980, 1.2]], t > gone - .1 && t < gone + .4 ? 2.5 : 0); deckSet(t); floodCone(t);
    const k = ss(seg(t, 0, tip)), f = clamp((t - tip) / (gone - tip)); if (t < gone) { const by = lerp(1050, 860, k) + f * f * 320, bx = 600 + f * 40, rot = -.15 + k * .1 + f * 1.1, sc = 1 - .35 * f; g.save(); g.translate(bx, by); g.scale(sc, sc); bodyBag(0, 0, 420, rot, t); g.restore(); }
    CREW(t, k); splash(620, 1080, gone, t, 1.3); rainFall(t); lightPass(SEA); }
  else if (t < 4.8) { camK(t, [[2.7, 620, 1080, 2.2], [4.8, 640, 1090, 2.5]]); deckSet(t); floodCone(t); for (let r = 0; r < 3; r++) { const p = ((t - gone) * .5 + r / 3) % 1; g.strokeStyle = `rgba(220,235,250,${.5 * (1 - p)})`; g.lineWidth = 3; g.beginPath(); g.ellipse(640, 1060, 40 + p * 260, (40 + p * 260) * .15, 0, 0, TAU); g.stroke(); } rainFall(t); lightPass(SEA); }
  else { camK(t, [[4.8, 600, 1150, 1.1], [T('h2'), 620, 1180, 1.0]]); deckSet(t); floodCone(t); crewman(lerp(360, 120, ss(seg(t, 4.8, 7))), 1440, 560, t, 0, { dir: -1 }); crewman(lerp(860, 1100, ss(seg(t, 4.8, 7))), 1450, 570, t, 0, { dir: 1 }); rainFall(t); lightPass(SEA); }
  if (t < 2.7) bigCard(t, -1, 'ITINAPON SA DAGAT', 'ANG DILIM NG BARKONG PANGISDA', '#ff4a5a', 'rgba(255,60,70,1)');
  chip('BAGO KA PUMIRMA NG KONTRATA', 470, 330, t, Math.max(2.7, kon - .2), '#ffd040', 50, { out: tat - .3 }); timerCard(470, 330, t, '3', 'HINDI NAKAUWI', '#ff4a5a', back(seg(t, tat - .2, tat + .1), 2)); };

S.sink = (t, u) => { const h2 = T('h2'), pa = wx('h2', 'patay'); camK(t, [[h2, 540, 900, 1.15], [T('h3'), 540, 1000, 1.0]]); underwater(t, seg(t, h2, T('h3') + .5)); lightPass('#1a2a3a');
  chip('MANGINGISDA', 470, 330, t, h2 + .1, '#ffffff', 60, { out: pa - .3 }); chip('HINDI PINAUWI KAHIT PATAY', 470, 330, t, pa - .2, '#ff4a5a', 52); };

S.alone = (t, u) => { const h3 = T('h3'), pa = wx('h3', 'pati'), wb = wx('h3', 'batas');
  if (t < pa - .2) { camK(t, [[h3, 540, 960, 2.2], [pa, 540, 960, 1.0]]); aerialSea(t, { s: 1 }); lightPass('#141a26'); chip('WALANG PULIS', 470, 330, t, wx('h3', 'pulis') - .2, '#ffffff', 58, { out: wb - .2 }); chip('WALANG BATAS', 470, 330, t, wb - .1, '#ff4a5a', 66); }
  else { camK(t, [[pa - .2, 560, 900, 1.1], [T('a1'), 680, 820, 1.9]]); bunk(t); lightPass('#22222c'); chip('PATI PINOY?', 470, 330, t, wx('h3', 'pilipino') - .2, '#ff4a5a', 76); } };

S.news = (t, u) => { const a1 = T('a1'); camK(t, [[a1, 540, 960, 1.0], [T('a2'), 540, 940, 1.06]]); bunk(t); lightPass('#22222c'); dof(6); reset(); g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(0, 0, W, H); cam(540, 960, 1.0, 0, 0, t); newsPhone(540, 860, 1.25, t);
  timerCard(470, 330, t, '2020', 'LONG XING 629', '#ffd040', back(seg(t, a1, a1 + .3), 2)); };

S.bunk = (t, u) => { const a2 = T('a2'), tu = wx('a2', 'tulog'), pa = wx('a2', 'pahinga'), tb = wx('a2', 'tubigdagat');
  camK(t, [[a2, 520, 1000, 1.2], [pa, 300, 950, 1.7], [tb, 760, 1050, 1.6], [T('a3'), 760, 1060, 1.65]]); bunk(t); lightPass('#1e1e28');
  chip('HALOS WALANG TULOG', 470, 330, t, tu - .3, '#ffffff', 60, { out: pa - .2 }); timerCard(470, 330, t, '6', 'ORAS BAGO PAHINGA', '#ffd040', back(seg(t, pa - .1, pa + .2), 2) * (1 - seg(t, tb - .3, tb - .1))); chip('TUBIG-DAGAT NA SINALA', 470, 330, t, tb - .1, '#7ab8ff', 60); };

S.dark = (t, u) => { const a3 = T('a3'); camK(t, [[a3, 540, 960, 1.0], [T('b1'), 540, 960, 1.1]]); aerialSea(t, { s: .5 }); lightPass('#0c1018'); reset(); g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(0, 0, W, H); stamp('MAS MADILIM PA', 470, 900, seg(t, wx('a3', 'madilim') - .2, wx('a3', 'madilim') + .1), -.05, '#d8202a', 100); };

S.taxi = (t, u) => { const b1 = T('b1'), fi = wx('b1', 'fiji'); camK(t, [[b1, 540, 1000, 1.0], [fi, 560, 1150, 1.6], [T('b2'), 560, 1160, 1.7]]); taxiSeat(t, 1); lightPass('#14141e');
  timerCard(470, 330, t, '2014', 'FIJI', '#ffd040', back(seg(t, b1, b1 + .3), 2)); chip('ISANG CELLPHONE SA TAXI', 470, 480, t, wx('b1', 'cellphone') - .1, '#ffffff', 52); };

S.shots = (t, u) => { const b2 = T('b2'), ap = wx('b2', 'apat'), pg = wx('b2', 'pinagbabaril'), m4 = wx('b2', 'apatnapung');
  camK(t, [[b2, 560, 1000, 1.3], [ap, 520, 940, 1.8], [pg, 600, 1150, 1.15], [T('b3'), 600, 1160, 1.1]]); const fl = t > pg - .1 && Math.floor(t * 9) % 3 === 0; shotsAtSea(t, seg(t, pg, m4 + .5), fl); lightPass('#262c3a');
  chip('APAT NA LALAKI SA DAGAT', 470, 330, t, ap - .1, '#ffffff', 54, { out: pg - .2 }); const cnt = Math.round(40 * ss(seg(t, pg, m4 + .4))); if (t > pg - .1) timerCard(470, 330, t, cnt >= 40 ? '40+' : String(cnt), 'PUTOK', '#ff4a5a', back(seg(t, pg - .1, pg + .2), 2));
  chip('PINAGHINALAANG PIRATA, AYON SA KORTE', 470, 1180, t, pg + .4, '#9aa0aa', 34); };

S.court = (t, u) => { const b3 = T('b3'), ka = wx('b3', 'kapitan'), y21 = wx('b3', '2021'), an = wx('b3', 'anim');
  camK(t, [[b3, 540, 1000, 1.0], [y21, 540, 1060, 1.15], [T('c1'), 540, 1070, 1.2]]); g.fillStyle = lg(0, 0, 0, 1920, ['#2a1e14', '#140e0a']); g.fillRect(-500, -500, 2100, 3000); for (let x = -400; x < 1600; x += 120) line([[x, -500], [x, 2500]], 6, 'rgba(0,0,0,.35)');
  gavel(540, 1150, 1.4, t, ss(seg(t, y21 - .15, y21 + .05))); L(540, 900, 800, '255,214,160', 1, .2); lightPass('#2a2430');
  timerCard(470, 330, t, '8', 'TAON BAGO NAHULI', '#ffd040', back(seg(t, b3 + .1, b3 + .4), 2) * (1 - seg(t, y21 - .3, y21 - .1))); timerCard(470, 330, t, '26', 'TAON SA KULUNGAN', '#ff4a5a', back(seg(t, an - .3, an), 2)); chip('2021', 470, 480, t, y21 - .1, '#ffffff', 60); };

S.map = (t, u) => { const c1 = T('c1'), wa = wx('c1', 'walong'), ta = wx('c1', 'taiwan'); camK(t, [[c1, 540, 930, 1.0], [ta, 600, 860, 1.25]]); labSet(t); corkboard(150, 420, 780, 1020); const P = asiaPaper(190, 470, 700, 920, t, { S: 15, c0: [120, 22] });
  const ph = P([121, 14.6]), tw = P([121, 23.7]), pac = [880, 700]; const k = ss(seg(t, wa - .4, ta + .5)); pin(ph[0], ph[1]); if (k > .3) pin(tw[0], tw[1], '#2a6ad0'); yarn(ph, tw, clamp(k * 2), '#d8202a'); yarn(tw, pac, clamp(k * 2 - 1), '#d8202a'); labLit();
  const n = Math.round(7730 * ss(seg(t, wa - .2, wa + 1.6))); timerCard(470, 330, t, n.toLocaleString('en-US'), 'PILIPINO', '#ffd040', back(seg(t, wa - .3, wa), 2)); chip('SA BARKO NG TAIWAN, 2019', 470, 480, t, ta - .1, '#ffffff', 50); };

S.contract = (t, u) => { const c2 = T('c2'), ni = wx('c2', 'niloko'), hp = wx('c2', 'hindi'), si = wx('c2', 'sinaktan');
  camK(t, [[c2, 540, 960, 1.0], [ni, 520, 1150, 1.4], [hp, 700, 1350, 1.5], [si, 540, 960, 1.05]]); g.fillStyle = lg(0, 0, 0, 1920, ['#2a2622', '#16120e']); g.fillRect(-500, -500, 2100, 3000); contract(500, 920, 1.2, t, seg(t, ni - .3, ni + .4)); payslip(760, 1380, 1, back(seg(t, hp - .2, hp + .1), 2)); L(540, 900, 900, '255,214,160', 1, .2); lightPass('#2a2430');
  chip('NILOKO SA KONTRATA', 470, 330, t, ni - .2, '#ffd040', 58, { out: hp - .2 }); chip('HINDI PINASWELDO', 470, 330, t, hp - .1, '#ffd040', 60, { out: si - .2 }); reset(); stamp('SINAKTAN', 470, 600, seg(t, si - .1, si + .2), -.06, '#d8202a', 110); };

S.cta = (t, u) => { const z1 = T('z1'), ku = wx('z1', 'kung');
  if (t < ku - .1) { camK(t, [[z1, 540, 960, 1.4], [ku, 540, 960, .8]]); aerialSea(t, { s: 1 }); lightPass('#141a26'); chip('WALANG MATATAKBUHAN', 470, 330, t, z1 + .3, '#ff4a5a', 62); }
  else { camK(t, [[ku, 540, 960, 1.0], [ku + 4, 540, 950, 1.05]]); bunk(t); lightPass('#22222c'); dof(6); reset(); g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(0, 0, W, H); cam(540, 960, 1, 0, 0, t);
    phoneChat(540, 1040, 1.1, t, [{ t0: ku + .2, me: 1, s: 'Kuya, panoorin mo muna to 👇' }, { t0: ku + .9, me: 1, s: 'Basahin mo muna ang kontrata bago ka sumampa ha ❤️' }], { name: 'Kuya', avatar: '#2e6cf6' });
    chip("I-SEND MO 'TO", 470, 330, t, ku + .1, '#ffd040', 72); chip('SA AALIS PARA SUMAMPA SA BARKO', 470, 450, t, ku + .5, '#ffffff', 44); } };
