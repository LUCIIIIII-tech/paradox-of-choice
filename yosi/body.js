// ================= ONE BODY (daga look). A realistic adult man drawn as ONE continuous form, never as pieces.
// Every part is filled into one silhouette with a material id; one height field (blurred silhouette = roundness, plus muscle bumps and grooves) shades it all,
// so joints never show as cut lines. Then: normals, a warm lamp from the upper left, a cool rim from the right, cavity darkening, colour ramps per material,
// contour hatching, a broken ink edge, and small details. bodyFigure({ dress: 'briefs' | 'suit' }) returns a 1000x2400 canvas, feet at y ~2360. =================
const BDW = 1000, BDH = 2400, BDN = BDW * BDH;
const MAT = { skin: 1, hair: 2, briefs: 3, wool: 4, shirt: 5, tie: 6, leather: 7, felt: 8, band: 9, lip: 10, lapel: 11 };
const bdProf = (pts, u) => { if (u <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (u <= pts[i][0]) { const k = ss((u - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0])); return lerp(pts[i - 1][1], pts[i][1], k); } return pts[pts.length - 1][1]; };
const bdQ = (a, c, b, u) => [(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1]];
// a limb along a bent centreline a-c-b; pOut is the radius on the +x side when travelling down (the outer side of a right-side limb), pIn the other side
function bdLimb(x, a, c, b, pOut, pIn, add = 0) { const N = 90, A = [], B = [];
  for (let i = 0; i <= N; i++) { const u = i / N, p = bdQ(a, c, b, u), q = bdQ(a, c, b, Math.min(1, u + .01)), r = bdQ(a, c, b, Math.max(0, u - .01)); let dx = q[0] - r[0], dy = q[1] - r[1]; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
    const ro = bdProf(pOut, u) + add, ri = bdProf(pIn, u) + add; A.push([p[0] + dy * ro, p[1] - dx * ro]); B.unshift([p[0] - dy * ri, p[1] + dx * ri]); }
  x.beginPath(); A.concat(B).forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.closePath(); x.fill();
  for (const [p, rr_] of [[a, (bdProf(pOut, 0) + bdProf(pIn, 0)) / 2 + add], [b, (bdProf(pOut, 1) + bdProf(pIn, 1)) / 2 + add]]) { x.beginPath(); x.arc(p[0], p[1], rr_, 0, TAU); x.fill(); } }
// symmetric outline: right half from the top centre round to the bottom centre, mirrored
const bdSym = R => R.concat(R.slice(1, -1).reverse().map(p => [1000 - p[0], p[1]]));
const bdBoth = (x, fn) => { fn(x); x.save(); x.translate(1000, 0); x.scale(-1, 1); fn(x); x.restore(); };

// ---- the skeleton's flesh (right side; mirrored) ----
const BD_ARM = { up: [[744, 528], [782, 712], [800, 918]], upOut: [[0, 64], [.1, 82], [.35, 72], [.5, 63], [.72, 64], [1, 50]], upIn: [[0, 58], [.25, 64], [.55, 70], [.8, 60], [1, 48]],
  fo: [[800, 918], [818, 1060], [824, 1192]], foOut: [[0, 58], [.2, 69], [.5, 56], [1, 37]], foIn: [[0, 54], [.25, 60], [.6, 47], [1, 34]] };
const BD_LEG = { th: [[598, 1110], [612, 1420], [600, 1715]], thOut: [[0, 108], [.1, 112], [.35, 106], [.7, 90], [.92, 74], [1, 66]], thIn: [[0, 112], [.2, 92], [.5, 82], [.78, 78], [.92, 64], [1, 60]],
  sh: [[600, 1715], [604, 1990], [594, 2272]], shOut: [[0, 64], [.18, 72], [.35, 72], [.6, 57], [.85, 41], [1, 35]], shIn: [[0, 60], [.15, 72], [.32, 82], [.55, 66], [.85, 41], [1, 36]] };
const BD_TORSO = bdSym([[500, 372], [556, 378], [584, 408], [640, 432], [700, 452], [752, 474], [776, 505], [778, 548], [756, 592], [708, 606], [698, 662], [692, 722], [680, 800], [664, 880], [660, 930], [672, 992], [688, 1050], [700, 1110], [672, 1170], [600, 1206], [540, 1216], [500, 1222]]);
const BD_HEAD = bdSym([[500, 60], [552, 66], [592, 90], [614, 126], [621, 166], [619, 200], [614, 230], [611, 256], [605, 282], [596, 306], [580, 330], [556, 349], [528, 360], [500, 364]]);
const BD_NECK = bdSym([[500, 300], [556, 310], [572, 360], [580, 398], [600, 420], [500, 430]]);
function bdHandR(x) { // relaxed, hanging, palm toward the thigh: back of the hand a little to the viewer, thumb in front
  x.save(); x.translate(824, 1190); x.scale(1.12, 1.12); x.translate(-810, -1190);
  x.fill(SP([[778, 1188], [842, 1188], [852, 1240], [848, 1300], [776, 1302], [770, 1246]], 2));
  const F = [[784, 1296, 92, -.08, 14.5], [810, 1300, 104, -.03, 15], [834, 1298, 98, .02, 14.5], [852, 1290, 78, .08, 13]];
  for (const [fx, fy, Ln, a, r] of F) bdLimb(x, [fx, fy], [fx + Math.sin(a) * Ln * .5 - 2, fy + Ln * .5], [fx + Math.sin(a) * Ln - 6, fy + Ln], [[0, r], [.5, r * .92], [1, r * .78]], [[0, r], [.5, r * .92], [1, r * .78]]);
  bdLimb(x, [782, 1222], [770, 1272], [778, 1326], [[0, 20], [1, 14]], [[0, 18], [1, 13]]); x.restore(); }   // thumb
function bdFootR(x) { x.fill(SP([[556, 2252], [628, 2252], [642, 2290], [664, 2318], [678, 2340], [672, 2358], [562, 2360], [546, 2334], [550, 2290]], 2)); }
function bdEarR(x) { x.beginPath(); x.ellipse(611, 228, 17, 40, .12, 0, TAU); x.fill(); }

function bdDraw(x, o) { const F = id => { x.fillStyle = `rgb(${id * 20},0,0)`; }, suit = o.dress === 'suit';
  F(MAT.skin); if (!suit) x.fill(SP(BD_TORSO, 2)); x.fill(SP(BD_NECK, 2)); x.fill(SP(BD_HEAD, 2));
  bdBoth(x, x => { bdEarR(x); if (suit) return; bdLimb(x, ...BD_ARM.up, BD_ARM.upOut, BD_ARM.upIn); bdLimb(x, ...BD_ARM.fo, BD_ARM.foOut, BD_ARM.foIn); bdLimb(x, ...BD_LEG.th, BD_LEG.thOut, BD_LEG.thIn); bdLimb(x, ...BD_LEG.sh, BD_LEG.shOut, BD_LEG.shIn); bdFootR(x); });
  if (!suit) { bdBoth(x, x => bdHandR(x));
    x.save(); x.globalCompositeOperation = 'source-atop'; F(MAT.briefs); x.fill(SP(bdSym([[500, 1074], [600, 1066], [696, 1080], [712, 1150], [708, 1262], [612, 1274], [556, 1258], [516, 1240], [500, 1242]]), 2)); x.restore();
    F(MAT.hair); x.fill(SP(bdSym([[500, 40], [566, 46], [610, 74], [630, 116], [630, 160], [620, 178], [612, 146], [596, 120], [560, 108], [500, 112]]), 3)); }
  if (suit) {
    // trousers, then the jacket body, sleeves, shirt V and collar, tie, lapels, cuffs, shoes, hands, hat
    F(MAT.wool); x.fill(SP(bdSym([[500, 1060], [650, 1056], [712, 1110], [716, 1200], [640, 1250], [500, 1256]]), 2));
    bdBoth(x, x => { bdLimb(x, [600, 1110], [612, 1420], [602, 1715], [[0, 116], [.5, 104], [1, 88]], [[0, 118], [.3, 96], [1, 84]]); bdLimb(x, [602, 1715], [604, 1990], [598, 2250], [[0, 88], [1, 82]], [[0, 84], [1, 80]]); });
    x.fill(SP(bdSym([[500, 396], [546, 394], [604, 418], [700, 448], [766, 470], [786, 520], [776, 604], [712, 618], [702, 760], [680, 900], [704, 1050], [716, 1200], [668, 1254], [560, 1266], [500, 1262]]), 2));
    bdBoth(x, x => { bdLimb(x, [748, 540], [784, 716], [800, 918], [[0, 74], [.2, 80], [.6, 74], [1, 62]], [[0, 64], [.5, 72], [1, 60]]); bdLimb(x, [800, 918], [818, 1056], [824, 1178], [[0, 64], [.3, 66], [1, 52]], [[0, 62], [.3, 60], [1, 50]]); });
    F(MAT.shirt); x.fill(SP(bdSym([[500, 380], [534, 384], [526, 560], [510, 700], [500, 742]]), 1));
    bdBoth(x, x => { x.fill(SP([[500, 384], [540, 366], [566, 392], [552, 444], [514, 432]], 1)); x.beginPath(); x.ellipse(824, 1186, 46, 14, 0, 0, TAU); x.fill(); });
    F(MAT.tie); x.fill(SP(bdSym([[500, 410], [518, 412], [514, 452], [526, 640], [512, 712], [500, 724]]), 1));
    F(MAT.lapel); bdBoth(x, x => x.fill(SP([[532, 398], [562, 404], [600, 470], [630, 540], [600, 552], [584, 562], [548, 650], [506, 744], [520, 600]], 1)));
    F(MAT.leather); bdBoth(x, x => x.fill(SP([[548, 2240], [636, 2240], [654, 2280], [684, 2318], [690, 2350], [674, 2366], [556, 2368], [538, 2338], [542, 2284]], 2)));
    F(MAT.skin); bdBoth(x, x => bdHandR(x));
    F(MAT.felt); x.fill(SP(bdSym([[500, 52], [540, 38], [578, 50], [602, 80], [612, 120], [616, 168], [500, 172]]), 2)); x.beginPath(); x.ellipse(500, 170, 222, 36, 0, 0, TAU); x.fill();
    F(MAT.band); x.fill(SP(bdSym([[500, 128], [612, 126], [616, 160], [500, 164]]), 1)); }
  F(MAT.lip); x.save(); x.globalCompositeOperation = 'source-atop'; x.fill(SP(bdSym([[500, 307], [514, 303], [528, 309], [538, 317], [528, 327], [514, 333], [500, 335]]), 2)); x.restore(); }

// ---- the height field: bumps (gaussians, optionally rotated) and grooves (along polylines). m: 1 = mirror to the left side. mats: which materials they move ----
const BD_SKIN = [MAT.skin, MAT.lip, MAT.briefs], BD_CLOTH = [MAT.wool, MAT.lapel, MAT.shirt, MAT.tie];
const BD_BUMPS = [
  // chest and shoulders
  [588, 588, 90, 58, .16, 1], [735, 525, 48, 74, .13, 1], [650, 440, 64, 20, .04, 1], [720, 480, 30, 30, .04, 1],
  // arms
  [765, 690, 32, 88, .11, 1], [800, 725, 18, 60, .04, 1], [813, 985, 26, 62, .09, 1], [792, 918, 22, 22, .04, 1],
  // abs, obliques, serratus
  [542, 748, 36, 32, .06, 1], [542, 826, 36, 32, .06, 1], [542, 902, 35, 30, .055, 1], [642, 930, 30, 72, .07, 1], [668, 690, 14, 10, .035, 1], [672, 726, 14, 10, .035, 1], [670, 762, 14, 10, .03, 1],
  // legs
  [602, 1380, 44, 150, .1, 1], [656, 1440, 26, 170, .075, 1], [552, 1612, 34, 54, .11, 1], [597, 1712, 28, 32, .08, 1], [548, 1862, 30, 86, .09, 1], [640, 1832, 22, 70, .065, 1], [604, 1950, 8, 140, .03, 1], [548, 2262, 10, 10, .04, 1], [636, 2256, 10, 10, .04, 1],
  // neck and face
  [500, 372, 12, 14, .04, 0], [548, 188, 40, 14, .055, 1], [548, 212, 34, 20, -.07, 1], [500, 238, 12, 50, .08, 0], [500, 280, 19, 15, .065, 0], [522, 286, 10, 10, .04, 1], [566, 242, 26, 16, .05, 1], [566, 286, 20, 22, -.03, 1],
  [500, 312, 27, 8, .03, 0], [500, 327, 22, 9, .045, 0], [500, 348, 25, 14, .045, 0], [582, 292, 14, 24, .03, 1], [600, 172, 14, 24, -.02, 1],
  // hands: the knuckle row and the thumb pad
  [810, 1296, 40, 10, .03, 1], [784, 1262, 14, 26, .04, 1]];
const BD_GROOVES = [
  [[[512, 650], [580, 668], [650, 640], [690, 600]], 15.3, -0.035, 1], [[[650, 470], [690, 540], [700, 592]], 13.6, -0.025, 1], [[[520, 440], [600, 446], [690, 462]], 15.3, 0.025, 1], [[[520, 458], [600, 464], [680, 478]], 11.9, -0.015, 1],
  [[[592, 305], [560, 360], [520, 425]], 20.4, 0.025, 1], [[[500, 700], [500, 1000]], 11.9, -0.0225, 0], [[[504, 786], [578, 780]], 8.5, -0.015, 1], [[[504, 864], [576, 860]], 8.5, -0.015, 1],
  [[[650, 1000], [600, 1080], [540, 1150]], 15.3, -0.025, 1], 
  [[[524, 291], [540, 322]], 8.5, -0.015, 1], [[[500, 319], [532, 318]], 5.1, -0.025, 1], [[[500, 336], [520, 338]], 5.1, -0.01, 1]];
const BD_FOLDS = [
  [[[505, 900], [600, 860]], 17, -0.015, 1], [[[505, 905], [612, 962]], 17, -0.015, 1], [[[770, 880], [806, 902]], 10.2, -0.02, 1], [[[764, 916], [812, 934]], 10.2, -0.02, 1], [[[790, 1100], [830, 1118]], 10.2, -0.015, 1],
  [[[540, 2222], [600, 2238], [652, 2222]], 11.9, -0.02, 1], [[[536, 410], [575, 520], [604, 560]], 20.4, 0.025, 1], [[[505, 770], [505, 1250]], 6.8, -0.025, 0], [[[560, 1700], [640, 1700]], 13.6, -0.01, 1]];
const BD_FOLDBUMPS = [[588, 600, 96, 64, .06, 1], [722, 492, 50, 30, .02, 1], [500, 166, 210, 10, .05, 0], [500, 100, 90, 60, .08, 0]];

function bdAddBump(Hf, mat, mats, x0, y0, rx, ry, a) { const X0 = Math.max(1, Math.floor(x0 - rx * 3)), X1 = Math.min(BDW - 2, Math.ceil(x0 + rx * 3)), Y0 = Math.max(1, Math.floor(y0 - ry * 3)), Y1 = Math.min(BDH - 2, Math.ceil(y0 + ry * 3));
  for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) { const i = y * BDW + x; if (!mats.includes(mat[i])) continue; Hf[i] += a * Math.exp(-(((x - x0) / rx) ** 2) - (((y - y0) / ry) ** 2)); } }
function bdAddGroove(Hf, mat, mats, pts, w, a) { for (let k = 0; k < pts.length - 1; k++) { const p = pts[k], q = pts[k + 1], n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / (w * .6)); for (let j = 0; j <= n; j++) { const u = j / n; bdAddBump(Hf, mat, mats, lerp(p[0], q[0], u), lerp(p[1], q[1], u), w, w, a * .34); } } }
const bdRamp = stops => { const L = new Uint8ClampedArray(256 * 3); for (let i = 0; i < 256; i++) { const v = i / 255; let k = 1; while (k < stops.length - 1 && v > stops[k][0]) k++; const a = stops[k - 1], b = stops[k], u = clamp((v - a[0]) / (b[0] - a[0])); for (let c = 0; c < 3; c++) L[i * 3 + c] = lerp(a[1][c], b[1][c], u); } return L; };
const BD_RAMPS = { [MAT.skin]: bdRamp([[0, [34, 18, 12]], [.28, [92, 52, 34]], [.52, [150, 104, 80]], [.72, [196, 148, 116]], [.88, [226, 186, 154]], [1, [244, 216, 190]]]),
  [MAT.lip]: bdRamp([[0, [40, 14, 12]], [.5, [140, 70, 60]], [1, [214, 140, 124]]]), [MAT.hair]: bdRamp([[0, [8, 5, 4]], [.7, [40, 26, 16]], [1, [100, 74, 54]]]),
  [MAT.briefs]: bdRamp([[0, [8, 8, 10]], [.6, [36, 36, 44]], [1, [90, 90, 104]]]), [MAT.wool]: bdRamp([[0, [6, 6, 9]], [.5, [28, 28, 36]], [.8, [52, 52, 64]], [1, [92, 92, 110]]]),
  [MAT.lapel]: bdRamp([[0, [6, 6, 9]], [.5, [32, 32, 42]], [.8, [60, 60, 74]], [1, [100, 100, 118]]]), [MAT.shirt]: bdRamp([[0, [70, 64, 56]], [.5, [190, 182, 164]], [1, [248, 242, 228]]]),
  [MAT.tie]: bdRamp([[0, [30, 4, 6]], [.55, [120, 22, 28]], [1, [200, 70, 76]]]), [MAT.leather]: bdRamp([[0, [5, 3, 2]], [.7, [40, 24, 16]], [1, [150, 120, 96]]]),
  [MAT.felt]: bdRamp([[0, [8, 8, 10]], [.55, [44, 42, 50]], [1, [120, 116, 128]]]), [MAT.band]: bdRamp([[0, [4, 4, 6]], [1, [50, 48, 56]]]) };
const BD_PAL = { [MAT.skin]: [[118, 80, 60], [158, 112, 86], [206, 162, 126], [228, 190, 154]], [MAT.lip]: [[106, 48, 40], [138, 74, 60], [180, 106, 92], [200, 128, 110]],
  [MAT.hair]: [[18, 10, 6], [36, 22, 12], [58, 38, 24], [90, 62, 42]], [MAT.briefs]: [[18, 18, 24], [30, 30, 38], [48, 48, 60], [74, 74, 90]],
  [MAT.wool]: [[16, 16, 22], [28, 28, 38], [44, 44, 58], [69, 69, 88]], [MAT.lapel]: [[18, 18, 24], [32, 32, 42], [50, 50, 66], [76, 76, 96]],
  [MAT.shirt]: [[138, 128, 112], [184, 174, 152], [226, 216, 190], [246, 239, 224]], [MAT.tie]: [[62, 8, 12], [106, 18, 24], [154, 34, 40], [184, 52, 58]],
  [MAT.leather]: [[10, 6, 4], [42, 26, 18], [74, 48, 32], [122, 90, 64]], [MAT.felt]: [[18, 16, 22], [36, 33, 42], [56, 52, 62], [85, 80, 92]], [MAT.band]: [[6, 5, 8], [14, 12, 16], [26, 24, 30], [42, 40, 48]] };
const BD_INK = { [MAT.skin]: '60,30,18', [MAT.lip]: '70,20,16', [MAT.hair]: '0,0,0', [MAT.briefs]: '0,0,0', [MAT.wool]: '0,0,0', [MAT.lapel]: '0,0,0', [MAT.shirt]: '90,80,64', [MAT.tie]: '30,0,0', [MAT.leather]: '0,0,0', [MAT.felt]: '0,0,0', [MAT.band]: '0,0,0' };
function bdBoxBlur(src, r) { const tmp = new Float32Array(BDN), out = new Float32Array(BDN), w = BDW, h = BDH, d = 2 * r + 1;
  for (let y = 0; y < h; y++) { let acc = 0; const o = y * w; for (let x = -r; x <= r; x++) acc += src[o + Math.min(w - 1, Math.max(0, x))]; for (let x = 0; x < w; x++) { tmp[o + x] = acc / d; acc += src[o + Math.min(w - 1, x + r + 1)] - src[o + Math.max(0, x - r)]; } }
  for (let x = 0; x < w; x++) { let acc = 0; for (let y = -r; y <= r; y++) acc += tmp[Math.min(h - 1, Math.max(0, y)) * w + x]; for (let y = 0; y < h; y++) { out[y * w + x] = acc / d; acc += tmp[Math.min(h - 1, y + r + 1) * w + x] - tmp[Math.max(0, y - r) * w + x]; } }
  return out; }

function bodyFigure(o = {}) { const suit = o.dress === 'suit';
  // 1. silhouette with material ids
  const MC = mk(BDW, BDH), mx = MC.getContext('2d'); bdDraw(mx, o); const md = mx.getImageData(0, 0, BDW, BDH).data;
  const mat = new Uint8Array(BDN), sil = new Float32Array(BDN); for (let i = 0; i < BDN; i++) { const a = md[i * 4 + 3]; if (a > 127) { mat[i] = Math.round(md[i * 4] / 20); sil[i] = 1; } }
  // 2. height: roundness from the blurred silhouette (big + small blur), then muscles / folds
  const b1 = bdBoxBlur(bdBoxBlur(sil, 14), 14), b2 = bdBoxBlur(bdBoxBlur(sil, 4), 4), Hf = new Float32Array(BDN);
  for (let i = 0; i < BDN; i++) Hf[i] = .62 * Math.sqrt(b1[i]) + .38 * b2[i];
  for (const [x0, y0, rx, ry, a, m] of BD_BUMPS) { bdAddBump(Hf, mat, BD_SKIN, x0, y0, rx, ry, a); if (m) bdAddBump(Hf, mat, BD_SKIN, 1000 - x0, y0, rx, ry, a); }
  for (const [pts, w, a, m] of BD_GROOVES) { bdAddGroove(Hf, mat, BD_SKIN, pts, w, a); if (m) bdAddGroove(Hf, mat, BD_SKIN, pts.map(p => [1000 - p[0], p[1]]), w, a); }
  if (suit) { for (const [pts, w, a, m] of BD_FOLDS) { bdAddGroove(Hf, mat, BD_CLOTH, pts, w, a); if (m) bdAddGroove(Hf, mat, BD_CLOTH, pts.map(p => [1000 - p[0], p[1]]), w, a); }
    for (const [x0, y0, rx, ry, a, m] of BD_FOLDBUMPS) { bdAddBump(Hf, mat, [...BD_CLOTH, MAT.felt], x0, y0, rx, ry, a); if (m) bdAddBump(Hf, mat, BD_CLOTH, 1000 - x0, y0, rx, ry, a); } }
  const Hb = bdBoxBlur(Hf, 9);
  // 3. daga shading: soft bands (deep / lo / mid / hi) like the daga hands, matte, fine diagonal hatch on the shadow side, a smooth continuous ink outline
  const out = mk(BDW, BDH), ox = out.getContext('2d'), img = ox.createImageData(BDW, BDH), px = img.data, S = new Float32Array(BDN);
  let lx = -.45, ly = -.55, lz = .7; const ll = Math.hypot(lx, ly, lz); lx /= ll; ly /= ll; lz /= ll; const K = 120;
  const bo = bdBoxBlur(bdBoxBlur(sil, 2), 2), me = new Float32Array(BDN);
  for (let y = 1; y < BDH - 1; y++) for (let x = 1; x < BDW - 1; x++) { const i = y * BDW + x, m = mat[i]; if (!m) continue; const p = mat[i + 1], q = mat[i + BDW]; if ((p && p !== m) || (q && q !== m)) me[i] = (m === MAT.lip || p === MAT.lip || q === MAT.lip) ? .45 : 1; }
  const meb = bdBoxBlur(me, 1), INK = [42, 22, 14], ca = Math.cos(.9), sa = Math.sin(.9);
  const mix = (c0, c1, u) => [c0[0] + (c1[0] - c0[0]) * u, c0[1] + (c1[1] - c0[1]) * u, c0[2] + (c1[2] - c0[2]) * u];
  for (let y = 1; y < BDH - 1; y++) for (let x = 1; x < BDW - 1; x++) { const i = y * BDW + x, m = mat[i], j = i * 4;
    const oa = 1 - sm(Math.abs(bo[i] - .5), .25, .36);                                             // outline band, straddling the edge
    if (!m) { if (oa > .01) { px[j] = INK[0]; px[j + 1] = INK[1]; px[j + 2] = INK[2]; px[j + 3] = oa * 255; } continue; }
    let nx = -(Hf[i + 1] - Hf[i - 1]) * .5 * K, ny = -(Hf[i + BDW] - Hf[i - BDW]) * .5 * K, nz = 1; const nl = Math.hypot(nx, ny, nz); nx /= nl; ny /= nl; nz /= nl;
    const nd = nx * lx + ny * ly + nz * lz, cloth = m !== MAT.skin && m !== MAT.lip; let s = clamp((nd + (cloth ? .15 : .45)) / (cloth ? 1.15 : 1.45));
    const cav = clamp((Hb[i] - Hf[i]) * 16); s *= 1 - .6 * cav; s *= lerp(1, .6, sm(y, 1250, 2380));
    if (suit && (m === MAT.skin || m === MAT.lip) && Math.abs(x - 500) < 140 && y < 290) s *= lerp(.08, 1, sm(y, 236, 280));   // the brim's shadow over the eyes
    if (m === MAT.skin) { const jy = 364 - Math.pow(Math.min(1, Math.abs(x - 500) / 112), 2) * 62; if (y > jy - 2 && y < jy + 90) s *= 1 - .45 * Math.exp(-(((x - 500) / 90) ** 2)) * sm(y, jy - 2, jy + 6) * (1 - sm(y, jy + 10, jy + 88));
      s *= 1 - .5 * Math.exp(-(((Math.abs(x - 500) - 47) / 36) ** 2) - (((y - 214) / 22) ** 2)); }   // jaw shadow on the neck, the eye sockets
    s = clamp(s); S[i] = s; const P_ = BD_PAL[m] || BD_PAL[MAT.skin];
    let c = mix(P_[0], P_[1], sm(s, .14, .22)); c = mix(c, P_[2], sm(s, .40, .48)); c = mix(c, P_[3], sm(s, .80, .88));
    const soft = .92 + .1 * s; let r = c[0] * soft, gg = c[1] * soft, b = c[2] * soft;
    if (!cloth && nd > .9) { const k = sm(nd, .92, .98) * .05; r += (255 - r) * k; gg += (245 - gg) * k; b += (230 - b) * k; }   // the pale stripe along the lit side
    if (m === MAT.wool && ((x + nx * 14) % 30 + 30) % 30 < 1.4) { r += 16; gg += 16; b += 20; }   // pinstripes bend with the form
    if (m === MAT.tie && ((x - y * .8) % 36 + 36) % 36 < 12) { r *= .74; gg *= .74; b *= .74; }
    const hp = ((x * ca + y * sa) % 7 + 7) % 7, hl = 1 - sm(Math.abs(hp - 1.2), .35, 1.05), ha = (cloth ? .3 : .26) * (1 - sm(s, .3, .56)) * hl;   // fine diagonal hatch, shadow side only
    r += (INK[0] - r) * ha; gg += (INK[1] - gg) * ha; b += (INK[2] - b) * ha;
    const la = Math.min(1, meb[i] * 1.8) * .8 + oa * (1 - Math.min(1, meb[i] * 1.8) * .8);   // lines where materials meet, then the outline
    r += (INK[0] - r) * la; gg += (INK[1] - gg) * la; b += (INK[2] - b) * la;
    px[j] = r; px[j + 1] = gg; px[j + 2] = b; px[j + 3] = 255; }
  ox.putImageData(img, 0, 0);
  // 4. ink creases along the anatomy, like the daga finger joints: furrows only, tapered
  ox.lineCap = 'round'; ox.lineJoin = 'round';
  const crease = (pts, w, a) => { for (let k = 0; k < 3; k++) { ox.strokeStyle = `rgba(70,36,22,${(a * [.35, .6, .35][k]).toFixed(3)})`; ox.lineWidth = w * [1.8, 1, .5][k]; ox.beginPath(); ox.moveTo(pts[0][0], pts[0][1]);
    for (let q = 1; q < pts.length - 1; q++) ox.quadraticCurveTo(pts[q][0], pts[q][1], (pts[q][0] + pts[q + 1][0]) / 2, (pts[q][1] + pts[q + 1][1]) / 2); ox.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]); ox.stroke(); } };
  if (!suit) { for (const [pts, w, a, mr] of BD_GROOVES) { if (a >= 0 || pts[0][1] < 380 || (pts[0][0] === 650 && pts[0][1] === 470)) continue; crease(pts, 2, .75); if (mr) crease(pts.map(p => [1000 - p[0], p[1]]), 2, .75); }
    for (const sd of [-1, 1]) { const X = v => 500 + sd * (v - 500); crease([[X(786), 924], [X(800), 932], [X(812), 930]], 2, .7); crease([[X(574), 1748], [X(598), 1756], [X(622), 1748]], 2, .6); crease([[X(560), 1600], [X(548), 1640], [X(560), 1680]], 1.8, .4); crease([[X(530), 442], [X(590), 448], [X(640), 456]], 1.6, .35); } }
  if (!suit) { const T = mk(BDW, 260), tx = T.getContext('2d'), hm = tx.createImageData(BDW, 260);   // hair strands, kept inside the hair
    for (let y = 0; y < 260; y++) for (let x = 0; x < BDW; x++) if (mat[y * BDW + x] === MAT.hair) hm.data[(y * BDW + x) * 4 + 3] = 255;
    tx.lineCap = 'round'; for (let n = 0; n < 260; n++) { const x0 = 396 + hash(n * 1.7) * 208, y0 = 112 - hash(n * 3.1) * 8, l = 30 + 40 * hash(n * 5.3), bend = (x0 - 500) * .005;
      tx.strokeStyle = hash(n * 7) > .7 ? 'rgba(130,96,70,.6)' : 'rgba(10,6,4,.55)'; tx.lineWidth = 1.5; tx.beginPath(); tx.moveTo(x0, y0); tx.quadraticCurveTo(x0 + bend * l * 2, y0 - l * .6, x0 + bend * l * 5, y0 - l); tx.stroke(); }
    const HM = mk(BDW, 260); HM.getContext('2d').putImageData(hm, 0, 0); tx.globalCompositeOperation = 'destination-in'; tx.drawImage(HM, 0, 0); ox.drawImage(T, 0, 0); }
  // 5. details
  const D = (fn) => { ox.save(); fn(); ox.restore(); }, ink = (c, w) => { ox.strokeStyle = c; ox.lineWidth = w; ox.lineCap = 'round'; };
  D(() => { ox.fillStyle = 'rgba(20,8,6,.85)'; for (const sd of [-1, 1]) { ox.beginPath(); ox.ellipse(500 + sd * 11, 291, 7, 3.6, sd * .25, 0, TAU); ox.fill(); }
    ink('rgba(40,12,10,.85)', 2.4); ox.beginPath(); ox.moveTo(470, 319); ox.quadraticCurveTo(500, 323, 530, 319); ox.stroke();
    for (const sd of [-1, 1]) { ink('rgba(60,30,18,.6)', 2); ox.beginPath(); ox.moveTo(500 + sd * 104, 205); ox.quadraticCurveTo(500 + sd * 122, 228, 500 + sd * 106, 252); ox.stroke(); } });
  if (!suit) D(() => { for (const sd of [-1, 1]) { ox.fillStyle = 'rgba(110,52,40,.55)'; ox.beginPath(); ox.ellipse(500 + sd * 88, 612, 10, 8, 0, 0, TAU); ox.fill();
      for (let n = 0; n < 80; n++) { const u = n / 80, bx = 500 + sd * (20 + u * 64), by = 196 - 8 * Math.sin(u * Math.PI) + (hash(n * 2.1) - .5) * 6; ink(`rgba(20,10,6,${.5 + .4 * hash(n)})`, 1.6); ox.beginPath(); ox.moveTo(bx, by); ox.lineTo(bx + sd * 10, by - 3); ox.stroke(); }   // brows
      const ex = 500 + sd * 46, ey = 216; ox.save(); ox.beginPath(); ox.moveTo(ex - 24, ey + 1); ox.quadraticCurveTo(ex - sd * 4, ey - 13, ex + 24, ey - 1); ox.quadraticCurveTo(ex + sd * 2, ey + 10, ex - 24, ey + 1); ox.closePath(); ox.fillStyle = 'rgb(150,136,124)'; ox.fill(); ox.clip();
      ox.fillStyle = 'rgb(58,34,20)'; ox.beginPath(); ox.arc(ex + sd * 2, ey - 1, 8.5, 0, TAU); ox.fill(); ox.fillStyle = '#0a0604'; ox.beginPath(); ox.arc(ex + sd * 2, ey - 1, 3.6, 0, TAU); ox.fill();
      ox.fillStyle = 'rgba(0,0,0,.45)'; ox.fillRect(ex - 26, ey - 14, 52, 7); ox.restore();
      ink('rgba(18,8,4,.95)', 3); ox.beginPath(); ox.moveTo(ex - 24, ey + 1); ox.quadraticCurveTo(ex - sd * 4, ey - 13, ex + 24, ey - 1); ox.stroke();
      ink('rgba(60,30,18,.5)', 1.4); ox.beginPath(); ox.moveTo(ex - 22, ey + 3); ox.quadraticCurveTo(ex + sd * 2, ey + 10, ex + 22, ey); ox.stroke(); ox.beginPath(); ox.moveTo(ex - 22, ey - 10); ox.quadraticCurveTo(ex - sd * 2, ey - 22, ex + 24, ey - 9); ox.stroke();
      ox.fillStyle = 'rgba(255,248,236,.85)'; ox.beginPath(); ox.arc(ex + sd * 4 - 3, ey - 4, 2, 0, TAU); ox.fill(); }
    ox.fillStyle = 'rgba(40,16,10,.8)'; ox.beginPath(); ox.ellipse(500, 958, 6, 11, 0, 0, TAU); ox.fill(); });
  D(() => { bdBoth(ox, x => { x.save(); x.translate(824, 1190); x.scale(1.12, 1.12); x.translate(-810, -1190); x.strokeStyle = 'rgba(60,28,18,.7)'; x.lineWidth = 1.8; for (const fx of [797, 822, 844]) { x.beginPath(); x.moveTo(fx, 1300); x.lineTo(fx - 4, 1380); x.stroke(); }   // between the fingers
      for (const [fx, fy] of [[779, 1380], [804, 1398], [829, 1392], [848, 1362], [775, 1318]]) { x.beginPath(); x.ellipse(fx, fy, 6, 8, 0, 0, TAU); x.fillStyle = '#eccfc2'; x.fill(); x.strokeStyle = 'rgba(70,36,22,.65)'; x.lineWidth = 1.4; x.stroke(); }   // nails
      x.restore(); if (!suit) { x.strokeStyle = 'rgba(60,28,18,.6)'; for (const tx of [596, 616, 634, 652]) { x.beginPath(); x.moveTo(tx, 2334); x.lineTo(tx + 3, 2358); x.stroke(); } } }); });
  if (suit) D(() => { for (const yy of [905, 1012]) { ox.fillStyle = '#0c0c10'; ox.beginPath(); ox.arc(506, yy, 10, 0, TAU); ox.fill(); ox.strokeStyle = 'rgba(200,200,214,.35)'; ox.lineWidth = 1.6; ox.stroke(); }
    ink('rgba(0,0,0,.7)', 2.4); ox.beginPath(); ox.moveTo(612, 640); ox.lineTo(690, 632); ox.stroke(); ox.fillStyle = '#e8e0cc'; ox.beginPath(); ox.moveTo(622, 640); ox.lineTo(636, 616); ox.lineTo(650, 638); ox.lineTo(664, 618); ox.lineTo(676, 638); ox.closePath(); ox.fill();
    bdBoth(ox, x => { x.strokeStyle = 'rgba(0,0,0,.75)'; x.lineWidth = 2.4; x.beginPath(); x.moveTo(590, 1120); x.lineTo(694, 1112); x.stroke(); x.strokeStyle = 'rgba(190,190,206,.2)'; x.beginPath(); x.moveTo(590, 1114); x.lineTo(694, 1106); x.stroke(); }); });
  return out; }
// draw a figure into the scene: feet at (x, y), s = 1 is 2360 px tall. Rendered once per dress and cached; talk 0..1 opens the mouth for narration.
const BD_CACHE = {};
function bodyDraw(x, y, s, t, o = {}) { const key = o.dress || 'briefs', C = BD_CACHE[key] || (BD_CACHE[key] = bodyFigure(o)); g.save(); g.translate(x, y); g.scale(s, s); g.translate(-500, -2360); g.drawImage(C, 0, 0);
  const op = clamp(o.talk || 0) * 9; if (op > .5) { g.fillStyle = '#1a0806'; g.beginPath(); g.ellipse(500, 320 + op * .3, 26, op * .5, 0, 0, TAU); g.fill(); } g.restore(); }
