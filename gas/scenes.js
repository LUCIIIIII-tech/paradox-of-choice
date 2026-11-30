// ================= scenes: GAS. Mario's scenario: he comes home, smells gas, reaches for the light. Then the true case, why it happens, and the rewind: what he should have done.
// Hook at frame 0, tagline after. Mario is on screen as a person (doorway, profile, over the shoulder, from behind). 2-5 shots per line. Text on the CX axis, one chip at a time. =================
const S = {};
let CAPY = 1330;
const SCN = { h1: 'hook', h2: 'reach', x1: 'blast', c1: 'save', b1: 'tanza', b2: 'heavy', c2: 'comment', r1: 'rewind', z1: 'cta' };
const CHIPY = 300, NGT = '#20222c';
const subAt = (t, cuts) => { let k = 0; for (let i = 0; i < cuts.length; i++) if (t >= cuts[i]) k = i + 1; return [k, k ? cuts[k - 1] : -1]; };
const wNth = (id, w, n) => { const l = LN[id]; let c = 0; for (const v of (l && l.words) || []) if (v[0].toLowerCase().replace(/[^a-z0-9']/g, '').startsWith(w)) { if (c++ === n) return v[1]; } return l ? l.t0 : 0; };
const lit = (amb) => { const k_ = keep(); lightPass(amb || NGT); k_(); };
const flash = (t, t0, d = .35, col = '255,255,255') => { const q = t - t0; if (q < 0 || q > d) return; reset(); g.fillStyle = `rgba(${col},${1 - q / d})`; g.fillRect(0, 0, W, H); };

// ---- hook: the dark kitchen and the gas; the door opens, Mario in the light; his face as he smells it; the narrator ----
S.hook = (t, u) => { const pb = wx('h1', 'pagbukas'), na = wx('h1', 'naamoy'), tg = wx('h1', 'may'), [k, k0] = subAt(t, [na - .05, tg - .08]);
  if (k === 0) { CAPY = 1700; const p = ss(clamp(u / 5)); cam(lerp(540, 520, p), lerp(1020, 980, p), lerp(1.0, 1.14, p), 0, t < .2 ? 4 * (1 - t / .2) : 0, t); gsDoor(t, clamp((t + .3) / .8)); lit('#22242e');
    chip('11:00 PM', CX, CHIPY, t, -.3, '#ffd040', 90, { out: wx('h1', 'umuwi') - .1 }); chip('UMUWI SI MARIO', CX, CHIPY, t, wx('h1', 'umuwi') - .05, '#ffd040', 76, { out: na - .1 }); return; }
  if (k === 1) { CAPY = 1560; const p = ss(clamp((t - k0) / 3)); cam(lerp(520, 480, p), lerp(960, 940, p), lerp(1.0, 1.18, p), 0, 0, t); g.fillStyle = lg(0, 0, 0, 1920, ['#0c0f16', '#151a24', '#07090d']); g.fillRect(-400, -400, 1900, 2800);
    g.fillStyle = rg(60, 700, 20, 900, ['rgba(255,214,150,.4)', 'rgba(0,0,0,0)']); g.fillRect(-400, -400, 1900, 2800); mrProfile(600, 1000, 1.3, t, { sniff: sm(t, k0, k0 + .4) }); gsHaze(t, -400, 1500, 1500, 2000, .9); L(200, 800, 900, '255,210,150', .8, .2); lit('#1e2030'); amCut(t, k0);
    chip('AMOY GAS', CX, CHIPY, t, na - .05, '#ff4a5a', 96, { out: tg - .12 }); return; }
  CAPY = 1500; cam(540, 960, lerp(1.0, 1.06, ss(clamp((t - k0) / 3))), 0, 0, t); gsKitchen(t, { haze: .25, blur: 7 }); lit('#1a1c26'); amHost(t, 540, 3900, 1.5, { enter: k0, lean: wx('h1', 'ayaw') }); amCut(t, k0);
  chip('MAY MGA BAGAY NA AYAW MONG MALAMAN', CX, CHIPY, t, tg - .05, '#ffd040', 52, { out: E('h1') + .3 }); };

// ---- the dark kitchen, the leaking tank; Mario from behind; his arm goes to the switch ----
S.reach = (t, u) => { const ky = wx('h2', 'kaya'), ia = wx('h2', 'inabot'), [k, k0] = subAt(t, [ky - .05, ia - .05]);
  if (k === 0) { CAPY = 1330; const p = ss(clamp(u / 3)); cam(lerp(620, 760, p), lerp(1100, 1180, p), lerp(1.1, 1.5, p), 0, 0, t); gsKitchen(t, { haze: .28, hiss: 1 }); lit('#1c1e28'); }
  if (k === 1) { CAPY = 1700; const p = ss(clamp((t - k0) / 3)); cam(540, lerp(1000, 960, p), lerp(1.0, 1.1, p), 0, 0, t); gsKitchen(t, { haze: .3, hiss: 1, blur: 3 }); mrFig(430, 1900, 1.0, t, {}); g.save(); gsHaze(t, -200, 1300, 1560, 1960, .8); g.restore(); L(430, 900, 700, '255,210,150', .6, .15); lit('#1e2030'); amCut(t, k0); }
  if (k === 2) { CAPY = 1640; const p = ss(clamp((t - k0) / 2.2)); cam(lerp(560, 700, p), lerp(1000, 900, p), lerp(1.0, 1.35, p), 0, 0, t); g.fillStyle = lg(0, 0, 0, 1920, ['#141922', '#1c222e', '#0c0f14']); g.fillRect(-400, -400, 1900, 2800); for (let i = 0; i < 12; i++) for (let j = 0; j < 14; j++) { g.strokeStyle = 'rgba(255,255,255,.03)'; g.lineWidth = 3; g.strokeRect(-100 + i * 150, -100 + j * 150, 150, 150); }
    pkPut(gsSwitchC(), 820, 700, .5); mrReach(t, clamp((t - k0) / 1.6) * .96); L(820, 700, 600, '200,215,255', .9, .2); L(400, 1200, 900, '255,214,160', .8, .15); lit('#2a2e3a'); amCut(t, k0); }
  chip('MADILIM ANG KUSINA', CX, CHIPY, t, T('h2') + .1, '#ffd040', 70, { out: ky - .1 }); chip('ANG GAGAWIN NG KAHIT SINO', CX, CHIPY, t, ky - .05, '#ffd040', 60, { out: ia - .1 }); chip('ANG SWITCH NG ILAW', CX, CHIPY, t, ia - .05, '#ff4a5a', 72, { out: E('h2') + .3 }); };

// ---- inside the switch: the contacts close, the arc; the house goes up ----
S.blast = (t, u) => { const sb = wx('x1', 'sumabog'), [k, k0] = subAt(t, [sb - .05]);
  if (k === 0) { CAPY = 1560; const p = clamp(u / Math.max(.6, sb - T('x1') - .1)); cam(540, lerp(960, 900, ss(p)), lerp(1.0, 1.25, ss(p)), 0, 0, t); g.fillStyle = '#0a0c10'; g.fillRect(-400, -400, 1900, 2800); gsSwitchCut(540, 900, 1.05, t, p * 1.15, sm(t, sb - .55, sb - .1)); L(540, 860, 900, '255,220,170', 1.0, .2); lit('#3a3c48');
    chip('ISANG MALIIT NA SPARK', CX, CHIPY, t, T('x1') + .05, '#ffd040', 68, { out: sb - .1 }); return; }
  CAPY = 1560; const d = t - k0, bk = clamp(d / 2.4); cam(540, 960, lerp(1.25, 1.0, ss(clamp(d / .5))), 0, d < .9 ? 16 * (1 - d / .9) : 0, t); gsHouse(t, Math.max(.02, bk)); lit('#1a1820'); flash(t, k0, .5);
  chip('SUMABOG ANG BUONG BAHAY', CX, CHIPY, t, sb + .2, '#ff4a5a', 64, { out: E('x1') + .3 }); };

S.save = (t, u) => { CAPY = 1560; cam(540, lerp(960, 940, ss(clamp(u / 3))), 1.08, 0, 0, t); gsHouse(t, .92); dof(4); lit('#1a1820');
  reset(); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 0, W, H); railIcon('save', t, T('c1') + .05, 1560); chip("I-SAVE MO 'TO", CX, CHIPY, t, T('c1') + .05, '#ffd040', 80, { out: E('c1') + .3 }); };

// ---- the true case: the house in Tanza; the regulator leaking; the closed house filling; the blast; after ----
S.tanza = (t, u) => { const tz = wx('b1', 'hulyo'), tm = wx('b1', 'tumagas'), np = wx('b1', 'naipon'), sb = wx('b1', 'sumabog'), dl = wx('b1', 'dalawang'), [k, k0] = subAt(t, [tm - .05, np - .05, sb - .05, dl - .05]);
  if (k === 0) { CAPY = 1560; const p = ss(clamp(u / 4)); cam(lerp(520, 560, p), lerp(980, 940, p), lerp(1.0, 1.12, p), 0, 0, t); gsHouse(t, 0); L(540, 1000, 1000, '190,205,255', .9, .15); lit('#33364a'); }
  if (k === 1) { CAPY = 1640; const p = ss(clamp((t - k0) / 3)); cam(lerp(560, 600, p), lerp(560, 520, p), lerp(1.7, 2.1, p), 0, 0, t); g.fillStyle = lg(0, 0, 0, 1920, ['#141a22', '#1e2630', '#0c1014']); g.fillRect(-400, -400, 1900, 2800); gsTank(540, 1000, 1.25, t, { hiss: 1 }); L(540, 560, 700, '255,214,160', .9, .2); lit('#22262e'); amCut(t, k0); }
  if (k === 2) { CAPY = 1330; const p = clamp((t - k0) / Math.max(.8, sb - np)); cam(540, lerp(1000, 940, ss(p)), lerp(1.0, 1.08, ss(p)), 0, 0, t); gsKitchen(t, { haze: lerp(.3, 1, p), hiss: 1 }); lit('#1e2028'); amCut(t, k0); }
  if (k === 3) { CAPY = 1560; const d = t - k0; cam(540, 960, 1.05, 0, d < .8 ? 14 * (1 - d / .8) : 0, t); gsHouse(t, Math.max(.02, clamp(d / 1.6))); lit('#1a1820'); flash(t, k0, .45); }
  if (k === 4) { CAPY = 1560; const p = ss(clamp((t - k0) / 3)); cam(540, lerp(960, 930, p), lerp(1.05, 1.15, p), 0, 0, t); gsHouse(t, .97); lit('#1a1820'); amCut(t, k0); }
  chip('HINDI KATHANG-ISIP', CX, CHIPY, t, T('b1') + .1, '#ffd040', 70, { out: tz - .1 }); chip('TANZA, CAVITE · HULYO 2025', CX, CHIPY, t, tz - .05, '#ffd040', 60, { out: tm - .1 }); chip('TUMAGAS ANG REGULATOR', CX, CHIPY, t, tm - .05, '#ff4a5a', 64, { out: np - .1 }); chip('NAIPON SA SARADONG BAHAY', CX, CHIPY, t, np - .05, '#ffd040', 60, { out: sb - .1 }); chip('2 MAGKAPATID, NASUGATAN', CX, CHIPY, t, dl - .05, '#ff4a5a', 62, { out: E('b1') + .3 }); };

// ---- why: the gas falls from the tank, crawls along the floor, pools; three things that can light it ----
S.heavy = (t, u) => { const gm = wx('b2', 'gumagapang'), ky = wx('b2', 'kaya'), sw = wx('b2', 'switch'), rf = wx('b2', 'ref'), cp = wx('b2', 'cellphone'), sp = wx('b2', 'sapat'), [k, k0] = subAt(t, [gm - .05, ky - .05]);
  if (k === 0) { CAPY = 1640; const p = ss(clamp(u / 3)); cam(540, lerp(700, 1000, p), lerp(1.5, 1.15, p), 0, 0, t); g.fillStyle = lg(0, 0, 0, 1920, ['#141a22', '#1e2630', '#0c1014']); g.fillRect(-400, -400, 1900, 2800); gsTank(540, 1000, 1.2, t, { hiss: .6 });
    for (let i = 0; i < 9; i++) { const ph = (t * .5 + i / 9) % 1, x = 560 + Math.sin(i * 2.3) * 70 + Math.sin(t + i) * 20; g.strokeStyle = `rgba(214,236,150,${.4 * Math.sin(ph * Math.PI)})`; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, 600 + ph * 800); g.bezierCurveTo(x + 30, 700 + ph * 800, x - 30, 800 + ph * 800, x + 10, 900 + ph * 800); g.stroke(); }
    gsHaze(t, -400, 1500, 1500, 2000, 1); L(540, 600, 700, '255,214,160', .8, .2); lit('#22262e'); }
  if (k === 1) { CAPY = 880; const p = ss(clamp((t - k0) / 3)); cam(lerp(700, 300, p), lerp(1560, 1500, p), lerp(1.9, 1.6, p), 0, 0, t); gsKitchen(t, { haze: lerp(.2, .42, p), hiss: 1 }); lit('#1e2028'); amCut(t, k0); }
  if (k === 2) { CAPY = 1700; cam(540, 960, 1, 0, 0, t); gsKitchen(t, { haze: .4, blur: 6 }); lit('#181a22'); reset(); g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(0, 0, W, H); const spk = sm(t, sp - .1, sp + .25) * (.7 + .3 * Math.sin(t * 30));
    gsCard(680, (t - sw + .1) / .3, () => pkPut(gsSwitchC(), -210, 0, .42), 'SWITCH', spk); gsCard(1030, (t - rf + .1) / .3, () => pkPut(gsMotorC(), -210, 10, .5), 'MOTOR NG REF', spk);
    gsCard(1380, (t - cp + .1) / .3, () => { g.save(); g.translate(-210, 0); g.rotate(-.12); rr(-70, -128, 140, 256, 24); g.fillStyle = '#0c0d10'; g.fill(); g.strokeStyle = N3.ink; g.lineWidth = 5; g.stroke(); rr(-60, -116, 120, 232, 16); g.fillStyle = lg(0, -116, 0, 116, ['#c8dcff', '#7a9ae0']); g.fill(); g.restore(); }, 'CELLPHONE', spk); amCut(t, k0); }
  chip('MAS MABIGAT SA HANGIN', CX, CHIPY, t, wx('b2', 'mabigat') - .15, '#ffd040', 66, { out: gm - .1 }); chip('GUMAGAPANG SA SAHIG', CX, CHIPY, t, gm - .05, '#ffd040', 66, { out: ky - .1 }); chip('SAPAT NA ANG ISANG SPARK', CX, CHIPY, t, sp - .05, '#ff4a5a', 62, { out: E('b2') + .3 }); };

S.comment = (t, u) => { CAPY = 1640; const p = ss(clamp(u / 3)); cam(540, lerp(980, 940, p), lerp(1.05, 1.15, p), 0, 0, t); g.fillStyle = lg(0, 0, 0, 1920, ['#141a22', '#1e2630', '#0c1014']); g.fillRect(-400, -400, 1900, 2800); gsTank(540, 1050, 1.1, t, {}); gsHaze(t, -400, 1500, 1540, 2000, .8); L(540, 800, 800, '255,214,160', .9, .2); lit('#22262e');
  railIcon('comment', t, T('c2') + .05, 1290); chip('NASAAN ANG TANGKE NINYO?', CX, CHIPY, t, T('c2') + .05, '#ffd040', 62, { out: E('c2') + .3 }); };

// ---- the rewind: Mario at the door again; his hand stops short of the switch; he shuts the regulator; opens the house; outside, he calls ----
S.rewind = (t, u) => { const hh = wx('r1', 'hindi'), is = wx('r1', 'isinara'), bn = wx('r1', 'binuksan'), lb = wx('r1', 'lumabas'), [k, k0] = subAt(t, [hh - .05, is - .05, bn - .05, lb - .05]);
  if (k === 0) { CAPY = 1700; const p = ss(clamp(u / 3)); cam(540, lerp(1000, 980, p), lerp(1.1, 1.0, p), 0, 0, t); gsDoor(t, 1); lit('#1c1e28'); reset(); g.fillStyle = 'rgba(60,110,255,.14)'; g.fillRect(0, 0, W, H); for (let i = 0; i < 7; i++) { const y = ((t * 900 + i * 300) % 2100) - 100; g.fillStyle = 'rgba(255,255,255,.10)'; g.fillRect(0, y, W, 10 + 26 * hash(i)); } g.font = '90px Anton'; g.textAlign = 'center'; g.fillStyle = 'rgba(255,255,255,.85)'; g.fillText('◀◀', 540, 1240); }
  if (k === 1) { CAPY = 1640; const d = t - k0, kk = d < .7 ? d / .7 * .55 : lerp(.55, .2, clamp((d - .7) / .6)); cam(620, 940, 1.2, 0, 0, t); g.fillStyle = lg(0, 0, 0, 1920, ['#141922', '#1c222e', '#0c0f14']); g.fillRect(-400, -400, 1900, 2800); for (let i = 0; i < 12; i++) for (let j = 0; j < 14; j++) { g.strokeStyle = 'rgba(255,255,255,.03)'; g.lineWidth = 3; g.strokeRect(-100 + i * 150, -100 + j * 150, 150, 150); }
    pkPut(gsSwitchC(), 820, 700, .5); mrReach(t, kk); const xk = back(clamp((d - .6) / .3), 1.8); if (xk > 0) { g.save(); g.translate(820, 700); g.scale(xk, xk); g.strokeStyle = '#ff3a48'; g.lineWidth = 30; g.lineCap = 'round'; g.shadowColor = 'rgba(255,40,60,.9)'; g.shadowBlur = 30; g.beginPath(); g.moveTo(-150, -190); g.lineTo(150, 190); g.moveTo(150, -190); g.lineTo(-150, 190); g.stroke(); g.restore(); } L(820, 700, 500, '200,215,255', .7, .2); lit('#1e2230'); amCut(t, k0); }
  if (k === 2) { CAPY = 1640; const d = t - k0, p = ss(clamp(d / 2)); cam(lerp(560, 580, p), lerp(560, 540, p), lerp(1.8, 2.1, p), 0, 0, t); g.fillStyle = lg(0, 0, 0, 1920, ['#141a22', '#1e2630', '#0c1014']); g.fillRect(-400, -400, 1900, 2800); gsTank(540, 1000, 1.25, t, { hiss: 1 - sm(t, k0 + .5, k0 + 1.1) });
    ysHand(lerp(900, 700, ss(clamp(d / .5))), lerp(180, 330, ss(clamp(d / .5))), 230, t, { rot: .95 + .5 * sm(t, k0 + .5, k0 + 1.1), curl: [.45, .5, .55, .6], thumbA: .7, sleeve: false }); L(540, 560, 700, '255,214,160', .9, .2); lit('#22262e'); amCut(t, k0); }
  if (k === 3) { CAPY = 1330; const p = clamp((t - k0) / Math.max(.8, lb - bn)); cam(lerp(500, 460, ss(p)), lerp(900, 860, ss(p)), lerp(1.0, 1.1, ss(p)), 0, 0, t); gsKitchen(t, { haze: lerp(.45, .05, ss(p)), moon: ss(p) }); L(460, 500, 900, '190,215,255', .9 * ss(p), .2); lit('#20242e'); amCut(t, k0); }
  if (k === 4) { CAPY = 1700; const p = ss(clamp((t - k0) / 3)); cam(lerp(540, 520, p), lerp(1000, 960, p), lerp(1.0, 1.1, p), 0, 0, t); gsHouse(t, 0); dof(3); mrFig(360, 1900, .95, t, { phone: 1 }); L(360, 1100, 800, '255,210,150', .9, .2); L(700, 1000, 900, '190,205,255', .7, .12); lit('#2c2e40'); amCut(t, k0); }
  chip('BALIKAN NATIN SI MARIO', CX, CHIPY, t, T('r1') + .1, '#ffd040', 66, { out: hh - .1 }); chip('HUWAG HAWAKAN ANG SWITCH', CX, CHIPY, t, hh - .05, '#ff4a5a', 60, { out: is - .1 }); chip('ISARA ANG REGULATOR', CX, CHIPY, t, is - .05, '#2ee07a', 68, { out: bn - .1 }); chip('BUKSAN ANG PINTO AT BINTANA', CX, CHIPY, t, bn - .05, '#2ee07a', 56, { out: lb - .1 }); chip('LUMABAS, DOON TUMAWAG', CX, CHIPY, t, lb - .05, '#2ee07a', 62, { out: E('r1') + .3 }); };

// ---- share, then the narrator's closing line ----
S.cta = (t, u) => { const dk = wx('z1', 'dark'), [k, k0] = subAt(t, [dk - .1]);
  if (k === 0) { CAPY = 1330; cam(540, lerp(980, 960, ss(clamp(u / 3))), lerp(1.0, 1.06, ss(clamp(u / 3))), 0, 0, t); gsKitchen(t, { haze: 0, moon: 1 }); lit('#20242e'); railIcon('share', t, T('z1') + .05, 1430); bigCard(t, T('z1') + .2, 'I-SEND SA NAGLULUTO', 'SA BAHAY NINYO', '#ffd040'); return; }
  CAPY = 1500; cam(540, 960, lerp(1.0, 1.08, ss(clamp((t - k0) / 3))), 0, 0, t); gsKitchen(t, { haze: 0, blur: 7 }); lit('#1a1c26'); amHost(t, 540, 3900, 1.5, { enter: k0, lean: k0 + 1.2 }); amCut(t, k0); bigCard(t, k0, 'DARK PSYCHE', 'NANDITO AKO PARA SABIHIN', '#ffd040'); };
