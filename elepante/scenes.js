
// ================= scenes =================
const S = {};
const chip = (s, x, y, t, t0, col = YEL, rgb = C.amb) => tag(s, x, y, col, rgb, back(seg(t, t0 - .1, t0 + .15), 2));
const STAND = { hip: [0, 0], kn: [.02, .23], ft: [0, .46], kn2: [-.02, .23], ft2: [-.05, .46], sh: [0, -.3], nk: [.01, -.345], hd: [.02, -.425], el: [.08, -.15], ha: [.1, 0], el2: [-.06, -.15], ha2: [-.07, 0], tilt: 0 };
const TRY = { hip: [0, 0], kn: [.14, .2], ft: [.2, .46], kn2: [-.12, .2], ft2: [-.26, .44], sh: [.12, -.27], nk: [.15, -.31], hd: [.2, -.38], el: [.24, -.18], ha: [.34, -.1], el2: [.02, -.16], ha2: [.06, -.02], tilt: -.2 };
const HUG = { hip: [0, 0], kn: [.2, -.08], ft: [.22, .2], kn2: [.16, -.06], ft2: [.18, .2], sh: [.08, -.28], nk: [.12, -.31], hd: [.2, -.3], el: [.22, -.12], ha: [.24, -.02], el2: [.2, -.1], ha2: [.22, 0], tilt: .9 };
function scene(t, o = {}) { camp(t); L(760, 880, 900, '255,200,110', .8, .15); L(200, 120, 1600, C.moon, .9, .1); }
function tiedElephant(t, x, y, s, o = {}) { const sx = o.stakeX === undefined ? x - s * .8 : o.stakeX; const pp = stake(sx, y, o.stakeH || s * .34, t); const A = elephant(x, y, s, { t, ...o }); const pts = rope(pp, A.ankle, o.ropeW || s * .02, o.tension === undefined ? .4 : o.tension, t); anklet(A.ankle, s * .03, o.wound || 0, t); return { pp, A, pts }; }
// hook: the big one, then the little rope; the contradiction on screen
S.hook = (t, u) => { const lb = wx('h1', 'lubid'), dl = wx('h1', 'daliri'), z = sm(t, lb - .6, lb + .6); cam(lerp(540, 230, z), lerp(1060, 1380, z), lerp(1.0, 2.0, z), 0, 0, t); scene(t);
  tiedElephant(t, 500, 1500, 640, { droop: .4, tension: .35, stakeX: 140, stakeH: 210, ropeW: 10 }); lightPass('#2a2a40');
  reset(); chip('4 TONELADA', 330, 330, t, wx('h1', 'puno'), YEL, C.amb); if (t > dl - .1) stamp('KASING-NIPIS NG DALIRI', CX, 760, seg(t, dl - .1, dl + .15), -.05, '#ff2a3a', 76); };
// baby: small, tied, the keeper walks off with the lantern
S.baby = (t, u) => { cam(560, lerp(1240, 1300, sm(u, 0, 5)), lerp(1.2, 1.32, sm(u, 0, 5)), 0, 0, t); scene(t);
  const kx = lerp(1000, 1500, sm(u, .5, 4)); g.save(); g.translate(kx, 1440); figure(0, 0, 640, STAND, { lx: -1, ly: -1, rim: 'rgba(255,200,110,.8)', body: '#3a2a20', leg: '#1e1810', skin: '#6a4a34' }); g.restore(); glow(kx + 60, 1220, 160, '255,200,110', .5); L(kx + 60, 1220, 500, '255,200,110', .8, .2);
  tiedElephant(t, 560, 1500, 460, { baby: 1, tension: .3, stakeX: 220, stakeH: 200, ropeW: 9 }); lightPass('#2a2a40');
  reset(); chip('BABY ELEPHANT', CX, 330, t, wx('b1', 'baby')); if (t > wx('b1', 'poste') - .1) chip('MALIIT NA POSTE', CX, 450, t, wx('b1', 'poste')); };
// pull: it heaves; the rope bites; days pass, tally scratches on the post
S.pull = (t, u) => { const ns = wx('b2', 'nagsugat'), aa = T('b3'), cyc = .5 + .5 * Math.sin(t * 5), wound = sm(t, ns - .2, ns + .4), days = Math.max(0, Math.floor((t - aa) * 3.2));
  const close = sm(t, ns - .4, ns + .2) * (1 - sm(t, aa - .3, aa + .3)); cam(lerp(560, 330, close), lerp(1300, 1480, close), lerp(1.3, 2.6, close), 0, cyc * 3, t);
  const dk = aa < t ? .5 - .5 * Math.cos((t - aa) * 3.2 * TAU) : 0; scene(t); if (dk > 0) { g.fillStyle = `rgba(255,200,140,${.25 * dk})`; g.fillRect(-400, -400, 1900, 2800); }
  const T_ = tiedElephant(t, 560 + cyc * 20, 1500, 460, { baby: 1, pull: .5 + .5 * cyc, tension: 1, wound, stakeX: 220, stakeH: 200, ropeW: 9, walk: t * 4 }); dustKick(T_.A.ankle[0], 1500, cyc, t);
  for (let i = 0; i < Math.min(30, days); i++) line([[200 + (i % 5) * 9 - (i % 5 === 4 ? 30 : 0), 1360 - Math.floor(i / 5) * 26], [200 + (i % 5) * 9 + (i % 5 === 4 ? 10 : 0), 1380 - Math.floor(i / 5) * 26]], 3, 'rgba(240,230,200,.85)');
  lightPass('#2a2a40'); reset(); chip('HILA!', 300, 330, t, wx('b2', 'hinila')); if (t > wx('b2', 'todo') - .1) chip('TODO NA', 760, 330, t, wx('b2', 'todo'), RED, C.red); if (t > aa - .1) { const k = back(seg(t, aa - .1, aa + .2), 1.8); g.save(); g.translate(CX, 470); g.scale(k, k); glass(-230, -80, 460, 160, 26, 'rgba(255,60,80,.85)', 4); text(`ARAW ${days + 1}`, -60, 4, 70, '#ff5068', 'Anton', 'center', 8); text('TALO', 130, 6, 50, '#fff', 'Anton'); g.restore(); } };
// quit: it lies down; the rope goes slack; a tear
S.quit = (t, u) => { const sk = wx('b4', 'sumuko'), q = sm(t, sk - .3, sk + .8); cam(560, 1360, lerp(1.35, 1.6, sm(u, 0, 3)), 0, 0, t); scene(t); g.fillStyle = 'rgba(10,10,30,.3)'; g.fillRect(-400, -400, 1900, 2800);
  tiedElephant(t, 560, 1500 + q * 20, 460, { baby: 1, pull: 0, droop: q, tension: .1, wound: 1, tear: q > .5, stakeX: 220, stakeH: 200, ropeW: 9 }); lightPass('#1e2034');
  reset(); if (t > sk - .1) stamp('SUMUKO', CX, 380, seg(t, sk - .1, sk + .15), -.06, '#ff2a3a', 130); };
// grown: it grows across a blur of days into four tonnes; the ground shakes when it steps
S.grown = (t, u) => { const sm_ = wx('g1', 'sampung'), tn = wx('g1', 'tonelada'), gk = sm(t, sm_ - .3, tn), yrs = Math.round(lerp(0, 10, gk)); cam(lerp(560, 600, gk), lerp(1300, 1060, gk), lerp(1.3, .95, gk), 0, t > tn && t < tn + .5 ? 10 : 0, t); scene(t);
  const sky = (Math.sin(t * 9) * .5 + .5) * (1 - gk) * (gk > 0 ? 1 : 0); g.fillStyle = `rgba(255,200,140,${.2 * sky})`; g.fillRect(-400, -400, 1900, 2800);
  tiedElephant(t, lerp(560, 500, gk), 1500, lerp(460, 660, gk), { baby: gk < .5 ? 1 : 0, droop: .5, tension: .3, wound: 1 - gk, stakeX: 150, stakeH: 200, ropeW: 9 }); if (t > tn) dustKick(500, 1500, 1 - sm(t, tn, tn + 1), t, 16);
  lightPass('#2a2a40'); reset(); const k = back(seg(t, sm_ - .2, sm_ + .1), 1.8); if (k > 0) { g.save(); g.translate(CX, 330); g.scale(k, k); glass(-240, -80, 480, 160, 26, 'rgba(255,201,77,.85)', 4); text(`${yrs} TAON`, 0, 4, 80, '#ffd060', 'Anton', 'center', 8); g.restore(); } if (t > tn - .1) chip('4 TONELADA', CX, 470, t, tn); };
// tied: same rope, same post, and it does not even try
S.tied = (t, u) => { const lb = wx('g2', 'lubid'), ps = wx('g2', 'poste'), ss_ = wx('g3', 'sinusubukan'); cam(lerp(540, 520, sm(t, lb - .4, lb + .3)), lerp(1080, 1180, sm(t, lb - .4, lb + .3)), lerp(1.0, 1.1, sm(t, lb - .4, lb + .3)), 0, 0, t); scene(t);
  tiedElephant(t, 500, 1500, 660, { droop: .7, tension: .15, eye: .5, stakeX: 140, stakeH: 200, ropeW: 9 }); lightPass('#2a2a40');
  reset(); if (t > lb - .1) chip('PAREHONG LUBID', 330, 330, t, lb); if (t > ps - .1) chip('PAREHONG POSTE', 760, 330, t, ps); if (t > ss_ - .1) stamp('HINDI NA SINUSUBUKAN', CX, 520, seg(t, ss_ - .1, ss_ + .15), -.05, '#ff2a3a', 80); };
// memory: the rope fades to nothing; a ghost of the baby still pulls at its feet
S.memory = (t, u) => { const al = wx('g4', 'alaala'), f = sm(t, al - .6, al + .4); cam(520, 1250, 1.25, 0, 0, t); scene(t);
  const pp = stake(140, 1500, 200, t), A = elephant(500, 1500, 660, { t, droop: .7, eye: .5 }); g.save(); g.globalAlpha = 1 - f * .85; rope(pp, A.ankle, 9, .15, t); anklet(A.ankle, 22, 0, t); g.restore();
  if (f > 0) { g.save(); g.globalAlpha = .5 * f; g.globalCompositeOperation = 'screen'; elephant(330, 1500, 360, { t, baby: 1, pull: .5 + .5 * Math.sin(t * 5) }); g.restore(); }
  lightPass('#2a2a40'); reset(); if (t > al - .1) stamp('ALAALA NA LANG', CX, 380, seg(t, al - .1, al + .15), -.05, '#ffb040', 104); };
// mid CTA: everything holds; the card asks
S.cta = (t, u) => { const tk = wx('m1', 'teka'), cm = wx('m1', 'icomment'); cam(540, 1180, 1.05, 0, 0, t); scene(T('m1')); tiedElephant(T('m1'), 500, 1500, 660, { droop: .7, tension: .15, eye: .5, stakeX: 140, stakeH: 200, ropeW: 9 }); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(-400, -400, 1900, 2800); lightPass('#2a2a40');
  reset(); stamp('TEKA LANG', CX, 300, seg(t, tk - .1, tk + .15), -.06, '#ffb040', 110); bigCard(t, cm - .1, TX.q1, TX.q2, YEL, 'rgba(255,170,80,1)'); if (t > cm + .3) { const k = back(seg(t, cm + .3, cm + .6), 2); g.save(); g.translate(CX, 1080); g.scale(k, k); rr(-220, -60, 440, 120, 60); g.fillStyle = 'rgba(255,255,255,.95)'; g.fill(); text('💬  "_____"', 0, 4, 54, '#222', 'Anton'); g.restore(); } };
// kid: a little one at a blackboard; the words chalk themselves on; a rope round the ankle to a peg in the floor
function chalkboard(t, lines_) { rr(80, 300, 920, 620, 10); fs('#24382e', 14, '#5a3a20'); g.save(); g.beginPath(); g.rect(94, 314, 892, 592); g.clip(); grain(94, 314, 892, 592, 300, 'rgba(255,255,255,A)', 0, 171); for (let i = 0; i < 6; i++) { ell(200 + hash(i * 3) * 700, 400 + hash(i * 5) * 400, 140, 40); g.fillStyle = 'rgba(255,255,255,.04)'; g.fill(); }
  lines_.forEach(([s, y, k, col]) => { if (k <= 0) return; g.save(); g.beginPath(); g.rect(110, y - 70, 860 * k, 120); g.clip(); g.font = '600 78px Caveat'; g.fillStyle = col || 'rgba(245,245,235,.92)'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(s, 130, y); g.restore(); }); g.restore(); rr(80, 920, 920, 24, 4); fs('#6a4a2a', 3, INKC); }
function classroom(t) { g.fillStyle = lg(0, -400, 0, 2200, ['#3a3226', '#1e1a14']); g.fillRect(-400, -400, 1900, 2800); grain(-400, -400, 1900, 1800, 600, 'rgba(0,0,0,A)', 1, 173); g.fillStyle = lg(0, 1360, 0, 2200, ['#4a3a28', '#20180e']); g.fillRect(-400, 1360, 1900, 900); for (let k = 0; k < 12; k++) line([[-400, 1380 + k * k * 8], [1500, 1380 + k * k * 8]], 2, 'rgba(0,0,0,.4)'); g.save(); g.globalCompositeOperation = 'screen'; glow(900, 200, 700, '255,220,170', .35); g.restore(); }
S.kid = (t, u) => { const bb = wx('k1', 'bobo'), dp = wx('k1', "'di"), mh = wx('k1', 'mahirap'), sb = wx('k2', 'sinubukan'), pp_ = wx('k2', 'pumalpak'), nw = wx('k2', 'naniwala'), tr = sm(t, sb - .1, sb + .4) * (1 - sm(t, pp_ - .1, pp_ + .3)), sit = sm(t, nw - .3, nw + .5);
  cam(540, lerp(1060, 1100, sm(u, 0, 8)), lerp(1.05, 1.1, sm(u, 0, 8)), 0, 0, t); classroom(t);
  chalkboard(t, [['"Ang bobo mo."', 420, sm(t, bb - .3, bb + .5)], ['"\'Di para sa \'yo \'yan."', 580, sm(t, dp - .3, dp + .6)], ['"Mahirap lang tayo, anak."', 740, sm(t, mh - .3, mh + .7), 'rgba(255,190,170,.95)']]);
  const P = sit > 0 ? poseMix(STAND, HUG, sit) : poseMix(STAND, TRY, tr); const kx = 520 + tr * 40, ky = 1660; figure(kx, ky, 640, P, { lx: 1, ly: -1, rim: 'rgba(255,220,170,.8)', body: '#e8e4dc', leg: '#2a3a6a', skin: '#a87048' });
  const pg = stake(200, 1680, 90, t), ank = [kx + P.ft2[0] * 640, ky + P.ft2[1] * 640 - 6]; rope(pg, ank, 6, tr > .3 ? 1 : .3, t); anklet(ank, 10, 0, t);
  L(540, 900, 1200, '255,220,170', .7, .05); L(kx, ky - 200, 500, '255,220,170', .6, 0); lightPass('#3a3430');
  reset(); if (t > pp_ - .1 && t < nw - .2) chip('PUMALPAK', 800, 860, t, pp_, RED, C.red); if (t > nw - .1) chip('NANIWALA', 800, 860, t, nw, '#c8c8c8', '200,200,200'); };
// adult: the same room years later; grown, the rope still on; the words faded on the board
S.adult = (t, u) => { const pt = wx('k3', 'pito'), gk = sm(u, 0, 1.6); cam(540, 1060, lerp(1.08, 1.0, sm(u, 0, 5)), 0, 0, t); classroom(t);
  chalkboard(t, [['"Ang bobo mo."', 420, 1, 'rgba(245,245,235,.35)'], ['"\'Di para sa \'yo \'yan."', 580, 1, 'rgba(245,245,235,.35)'], ['"Mahirap lang tayo, anak."', 740, 1, 'rgba(255,190,170,.4)']]);
  const h = lerp(520, 900, gk), kx = 560, ky = 1660; figure(kx, ky, h, STAND, { lx: 1, ly: -1, rim: 'rgba(255,220,170,.8)', body: lerp(0, 1, gk) > .5 ? '#2a3448' : '#e8e4dc', leg: '#1e2232', skin: '#a87048' });
  const pg = stake(200, 1680, 90, t), ank = [kx + STAND.ft2[0] * h, ky + STAND.ft2[1] * h - 6]; rope(pg, ank, 6, .3, t); anklet(ank, 10, 0, t);
  L(540, 900, 1200, '255,220,170', .7, .05); lightPass('#3a3430'); reset(); if (t > wx('k3', 'kaya') - .1) chip('KAYA MO NA', 330, 1180, t, wx('k3', 'kaya'), GRN, C.grn); if (t > pt - .1) chip('PERO NAKATALI PA RIN', 700, 1290, t, pt, RED, C.red); };
// post: the camera follows the rope to its end; the end is in his own hand
const HOLD = { ...STAND, el: [.06, -.1], ha: [.04, .04], el2: [-.12, -.14], ha2: [-.16, .02] };
S.post = (t, u) => { const kd = wx('p1', 'kadena'), ps = wx('p1', 'poste'), rv = sm(t, kd - .3, ps + .2); cam(lerp(540, 560, rv), lerp(1300, 1120, rv), lerp(1.3, 1.0, rv), 0, 0, t); classroom(t);
  const h = 900, kx = 560, ky = 1660; figure(kx, ky, h, HOLD, { lx: 1, ly: -1, rim: 'rgba(255,220,170,.8)', body: '#2a3448', leg: '#1e2232', skin: '#a87048' });
  const ank = [kx + HOLD.ft2[0] * h, ky + HOLD.ft2[1] * h - 6], hand = [kx + HOLD.ha2[0] * h, ky + HOLD.ha2[1] * h]; const pg = [lerp(200, hand[0], rv), lerp(1620, hand[1], rv)];
  if (rv < .95) { g.save(); g.globalAlpha = 1 - rv; stake(200, 1680, 90, t); g.restore(); } rope(pg, ank, 6, .3, t); anklet(ank, 10, 0, t); if (rv > .5) { circ(hand[0], hand[1], 16, '#a87048'); circ(hand[0], hand[1], 16, INKC, 3); }
  L(560, 1200, 800, '255,220,170', .8, .1); lightPass('#3a3430'); reset(); if (t > ps - .1) stamp('IKAW ANG POSTE', CX, 380, seg(t, ps - .1, ps + .15), -.05, '#ff2a3a', 110); };
// snap: back at the camp; it pulls, the rope frays and parts in slow motion; dust
S.snap = (t, u) => { const hl = wx('e1', 'hilahin'), mp = wx('e1', 'mapuputol'), pull = sm(t, hl - .2, hl + .4), brk = mp + .1, d = t - brk, broken = d > 0;
  cam(lerp(560, 600, sm(u, 0, 6)), lerp(1300, 1220, sm(u, 0, 6)), lerp(1.2, 1.05, sm(u, 0, 6)), 0, pull * (broken ? 0 : 6), t); scene(t);
  const pp = stake(140, 1500, 200, t), A = elephant(480 + (broken ? Math.min(140, d * 160) : pull * 20), 1500, 640, { t, pull: broken ? .3 : pull, droop: 0, walk: broken ? t * 4 : undefined, eye: 1 });
  if (!broken) { const pts = rope(pp, A.ankle, 9, 1, t); if (t > mp - .6) frayedEnd(pts[15], Math.PI / 2, 9, sm(t, mp - .6, brk), t); }
  else { const mid = [(pp[0] + A.ankle[0]) / 2, (pp[1] + A.ankle[1]) / 2], rec = Math.min(1, d * 2.5); rope(pp, [lerp(mid[0], pp[0] + 30, rec), lerp(mid[1], pp[1] + 90, rec)], 9, .2, t); rope([lerp(mid[0], A.ankle[0] - 30, rec), lerp(mid[1], A.ankle[1] + 40, rec)], A.ankle, 9, .2, t); frayedEnd([lerp(mid[0], pp[0] + 30, rec), lerp(mid[1], pp[1] + 90, rec)], 0, 9, 1, t); dustKick(mid[0], 1500, Math.max(0, 1 - d), t, 18); }
  anklet(A.ankle, 22, 0, t); lightPass('#2a2a40'); reset(); if (broken) stamp('NAPUTOL', CX, 380, seg(t, brk, brk + .2), -.06, '#2ad070', 130); };
