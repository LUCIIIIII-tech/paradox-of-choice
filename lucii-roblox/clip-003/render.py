# Lucii Roblox clip 003: fast-cut original 5-second scene, 60fps, drawn with Pillow.
# All characters, shots and graphics are original to this channel.
import math, random, subprocess, sys
from multiprocessing import Pool
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H, FPS, DUR, SS = 1080, 1920, 60, 5.0, 2
OUT = (43, 24, 44)
FONT = 'C:/Windows/Fonts/ariblk.ttf'
RED = (255, 44, 80)
fonts = {}


def font(sz):
    sz = max(8, int(sz))
    if sz not in fonts:
        fonts[sz] = ImageFont.truetype(FONT, sz)
    return fonts[sz]


def clamp(v, a=0.0, b=1.0):
    return max(a, min(b, v))


def ease(v):
    v = clamp(v)
    return v * v * (3 - 2 * v)


def back(v):
    v = clamp(v)
    c = 1.9
    return 1 + (c + 1) * (v - 1) ** 3 + c * (v - 1) ** 2


def shade(c, k):
    return tuple(int(clamp(x * k / 255) * 255) for x in c)


class Cam:
    x, y, z = 540.0, 960.0, 1.0
    local = None


def P(x, y):
    if Cam.local:
        k, ox, oy = Cam.local
        return (x + ox) * k, (y + oy) * k
    return ((x - Cam.x) * Cam.z + W / 2) * SS, ((y - Cam.y) * Cam.z + H / 2) * SS


def LW(v):
    return max(1, int(v * Cam.z * SS))


def poly(d, pts, fill, ow=9):
    q = [P(*p) for p in pts]
    d.polygon(q, fill=fill)
    if ow:
        w = LW(ow)
        d.line(q + q[:2], fill=OUT, width=w, joint='curve')
        for p in q:
            d.ellipse([p[0] - w / 2, p[1] - w / 2, p[0] + w / 2, p[1] + w / 2], fill=OUT)


def rect(d, x, y, w, h, fill, ow=0):
    poly(d, [(x, y), (x + w, y), (x + w, y + h), (x, y + h)], fill, ow)


def cuboid(d, x, y, w, h, dx, dy, col, ow=9, band=0.3, gloss=True):
    poly(d, [(x, y), (x + dx, y - dy), (x + w + dx, y - dy), (x + w, y)], shade(col, 1.18), ow)
    poly(d, [(x + w, y), (x + w + dx, y - dy), (x + w + dx, y + h - dy), (x + w, y + h)], shade(col, 0.66), ow)
    rect(d, x, y, w, h, col, ow)
    if band:
        rect(d, x + 5, y + h * (1 - band), w - 10, h * band - 5, shade(col, 0.84))
    if gloss:
        rect(d, x + 9, y + 9, w * .34, 7, shade(col, 1.32))
        rect(d, x + 9, y + 20, 7, h * .22, shade(col, 1.22))


def limb(d, px, py, w, l, ang, col, end=None):
    a = math.radians(ang)
    ux, uy = math.sin(a), math.cos(a)
    vx, vy = math.cos(a), -math.sin(a)

    def pt(u, v):
        return px + ux * u + vx * v, py + uy * u + vy * v

    poly(d, [pt(0, -w / 2), pt(0, w / 2), pt(l, w / 2), pt(l, -w / 2)], col)
    poly(d, [pt(4, w * .12), pt(4, w / 2 - 4), pt(l - 4, w / 2 - 4), pt(l - 4, w * .12)], shade(col, .8), 0)
    poly(d, [pt(8, -w / 2 + 7), pt(8, -w / 2 + 14), pt(l * .6, -w / 2 + 14), pt(l * .6, -w / 2 + 7)], shade(col, 1.25), 0)
    if end:
        poly(d, [pt(l - w * .72, -w / 2), pt(l - w * .72, w / 2), pt(l, w / 2), pt(l, -w / 2)], end)


def ellipse(d, x, y, rx, ry, fill, ow=0, outline=OUT):
    a, b = P(x - rx, y - ry), P(x + rx, y + ry)
    d.ellipse([a, b], fill=fill, outline=outline if ow else None, width=LW(ow) if ow else 0)


def label(d, x, y, text, sz, fill, bg, pad=14):
    f = font(sz * Cam.z * SS)
    b = f.getbbox(text)
    tw, th = (b[2] - b[0]) / (Cam.z * SS), (b[3] - b[1]) / (Cam.z * SS)
    a, c = P(x - tw / 2 - pad, y - th / 2 - pad * .7), P(x + tw / 2 + pad, y + th / 2 + pad * .7)
    d.rounded_rectangle([a, c], radius=LW(12), fill=bg, outline=OUT, width=LW(5))
    d.text(P(x, y), text, font=f, fill=fill, anchor='mm')


def eyes(d, xs, ey, r, look, lookv, blink, scared, wide=True):
    for ex in xs:
        if blink:
            q = [P(ex - r, ey), P(ex + r, ey)]
            d.line(q, fill=OUT, width=LW(7))
            continue
        ellipse(d, ex, ey, r, r * 1.15, (255, 255, 255), 5)
        pr = r * (.52 - .16 * scared)
        ox, oy = look * r * .42, lookv * r * .46
        ellipse(d, ex + ox, ey + oy, pr, pr * 1.2, OUT)
        ellipse(d, ex + ox + pr * .35, ey + oy - pr * .4, pr * .32, pr * .32, (255, 255, 255))


def lucii(d, s, t, scared, look, lookv, blink, armL, armR):
    skin, hood, pants, hair = (255, 214, 170), (46, 214, 180), (74, 60, 170), (152, 76, 232)
    S = lambda v: v * s
    hipy, sy = -S(112), -S(232)
    limb(d, -S(30), hipy, S(52), S(112), 3 - 9 * scared, pants, (255, 255, 255))
    limb(d, S(30), hipy, S(52), S(112), -3 + 9 * scared, pants, (255, 255, 255))
    limb(d, -S(78), sy + S(12), S(50), S(118), -armL, hood, skin)
    cuboid(d, -S(60), sy, S(120), S(124), S(16), S(11), hood, band=.28)
    rect(d, -S(60) + 5, sy + S(88), S(120) - 10, S(8), shade(hood, .66))
    for cx, cy in [(-18, 42), (-6, 42), (6, 42), (18, 42), (-18, 30), (18, 30), (-6, 54), (6, 54), (-6, 30), (6, 30), (0, 66), (-18, 54), (18, 54)]:
        rect(d, S(cx - 6), sy + S(cy - 6), S(12), S(12), (255, 92, 150))
    limb(d, S(78), sy + S(12), S(50), S(118), armR, hood, skin)
    hx, hy = -S(64), sy - S(116)
    cuboid(d, hx, hy, S(128), S(112), S(18), S(13), skin, band=.14, gloss=False)
    poly(d, [(hx - S(10), hy + S(34)), (hx - S(10), hy - S(16)), (hx + S(10), hy - S(32)), (hx + S(150), hy - S(32)),
             (hx + S(152), hy + S(46)), (hx + S(126), hy + S(46)), (hx + S(126), hy + S(20)), (hx + S(84), hy + S(20)),
             (hx + S(84), hy + S(34)), (hx + S(46), hy + S(34)), (hx + S(46), hy + S(16)), (hx + S(14), hy + S(16)),
             (hx + S(14), hy + S(34))], hair)
    rect(d, hx + S(20), hy - S(20), S(116), S(11), shade(hair, 1.34))
    rect(d, hx + S(20), hy - S(4), S(48), S(8), shade(hair, 1.18))
    cxs = hx + S(116)
    star = []
    for i in range(10):
        r = S(19) if i % 2 == 0 else S(8)
        an = -math.pi / 2 + i * math.pi / 5
        star.append((cxs + r * math.cos(an), hy + S(4) + r * math.sin(an)))
    poly(d, star, (255, 216, 66), 5)
    rx = S(16 + 8 * scared)
    eyes(d, (hx + S(40), hx + S(92)), hy + S(62), rx, look, lookv, blink, scared)
    for ex in (hx + S(22), hx + S(110)):
        ellipse(d, ex, hy + S(86), S(9), S(5), (255, 170, 160))
    if scared > .4:
        ellipse(d, hx + S(66), hy + S(95), S(10 + 3 * scared), S(11 + 4 * scared), (120, 30, 60), 4)
    else:
        q = [P(hx + S(52), hy + S(90)), P(hx + S(66), hy + S(97)), P(hx + S(80), hy + S(90))]
        d.line(q, fill=OUT, width=LW(5 * s), joint='curve')


def extra(d, s, scared, look, armL, armR, shirt, hat, skin):
    pants = (64, 72, 110)
    S = lambda v: v * s
    hipy, sy = -S(102), -S(214)
    limb(d, -S(26), hipy, S(46), S(102), 2 - 7 * scared, pants)
    limb(d, S(26), hipy, S(46), S(102), -2 + 7 * scared, pants)
    limb(d, -S(68), sy + S(10), S(44), S(106), -armL, shirt, skin)
    cuboid(d, -S(52), sy, S(104), S(112), S(14), S(10), shirt, 8)
    limb(d, S(68), sy + S(10), S(44), S(106), armR, shirt, skin)
    hx, hy = -S(54), sy - S(100)
    cuboid(d, hx, hy, S(108), S(96), S(15), S(11), skin, 8, .14, False)
    cuboid(d, hx - S(6), hy - S(26), S(120), S(34), S(14), S(9), hat, 7, 0)
    rx = S(9 + 6 * scared)
    eyes(d, (hx + S(34), hx + S(76)), hy + S(52), rx, look, -.3 * scared, False, scared)
    if scared > .4:
        ellipse(d, hx + S(55), hy + S(78), S(8), S(9), (120, 30, 60), 3)
    else:
        d.line([P(hx + S(44), hy + S(76)), P(hx + S(66), hy + S(76))], fill=OUT, width=LW(5 * s))


LWD, LHT, FX, FY = 680, 900, 340, 830


def sprite(img, fn, x, y, sx=1.0, sy=1.0, rot=0.0, tint=0.0, dis=0.0, seed=0):
    k = Cam.z * SS
    layer = Image.new('RGBA', (int(LWD * k), int(LHT * k)), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    Cam.local = (k, FX, FY)
    fn(d)
    Cam.local = None
    if tint or dis:
        a = np.asarray(layer).astype(np.float32)
        if tint:
            a[..., :3] = a[..., :3] * (1 - tint) + np.array([255, 235, 235], np.float32) * tint
        if dis:
            cell = max(4, int(15 * k))
            hh, ww = a.shape[0] // cell + 2, a.shape[1] // cell + 2
            n = np.random.default_rng(seed).random((hh, ww))
            n = np.kron(n, np.ones((cell, cell)))[:a.shape[0], :a.shape[1]]
            a[..., 3] *= (n > dis)
        layer = Image.fromarray(a.astype(np.uint8), 'RGBA')
    fx, fy = FX * k * sx, FY * k * sy
    if sx != 1 or sy != 1:
        layer = layer.resize((max(1, int(layer.width * sx)), max(1, int(layer.height * sy))), Image.BICUBIC)
    if rot:
        layer = layer.rotate(rot, resample=Image.BICUBIC, center=(fx, fy))
    px, py = P(x, y)
    img.paste(layer, (int(px - fx), int(py - fy)), layer)


def cloud(d, x, y, s, col=(255, 255, 255), low=(206, 226, 246)):
    for bx, by, bw, bh in [(0, 34, 230, 38), (34, 8, 120, 40), (88, -18, 86, 40), (150, 14, 56, 30)]:
        ax, ay = x + bx * s, y + by * s
        rect(d, ax, ay, bw * s, bh * s, col)
        rect(d, ax, ay + bh * s * .66, bw * s, bh * s * .34, low)


def far_island(d, x, y, s):
    g, dirt = (150, 224, 170), (176, 186, 214)
    rect(d, x, y, 220 * s, 24 * s, g)
    rect(d, x, y + 24 * s, 220 * s, 34 * s, dirt)
    rect(d, x + 34 * s, y + 58 * s, 150 * s, 30 * s, shade(dirt, .94))
    rect(d, x + 76 * s, y + 88 * s, 66 * s, 26 * s, shade(dirt, .88))
    rect(d, x + 40 * s, y - 56 * s, 24 * s, 56 * s, (168, 150, 170))
    rect(d, x + 10 * s, y - 104 * s, 84 * s, 58 * s, (134, 206, 170))


SKY = {}


def sky():
    if 'img' not in SKY:
        top, bot = np.array([52, 156, 248.]), np.array([190, 238, 255.])
        k = np.linspace(0, 1, H * SS)[:, None]
        col = (top * (1 - k) + bot * k).astype(np.uint8)
        SKY['img'] = Image.fromarray(np.repeat(col[:, None, :], W * SS, axis=1), 'RGB')
        yy, xx = np.mgrid[0:H // 4, 0:W // 4]
        r = np.hypot((xx - W / 8) / (W / 8), (yy - H / 8) / (H / 8))
        SKY['vig'] = np.clip((r - .55) / .75, 0, 1)
    return SKY['img'].copy()


def island(d, t, marks):
    x0, x1, yt, y = -500, 1600, 1236, 1320
    poly(d, [(x0 + 60, yt), (x1 - 60, yt), (x1, y), (x0, y)], (118, 220, 96), 0)
    for r in range(3):
        ya, yb = yt + r * 28, yt + (r + 1) * 28
        for i in range(30):
            if (i + r) % 2 == 0:
                xa = x0 + i * 74 + r * 8
                poly(d, [(xa, ya), (xa + 74, ya), (xa + 74, yb), (xa, yb)], (132, 230, 108), 0)
    for mx, my, rx in marks:
        ellipse(d, mx, my, rx, rx * .2, (66, 88, 58))
        ellipse(d, mx, my, rx * .55, rx * .1, (255, 120, 60) if t < 4 else (46, 60, 42))
    rect(d, x0, y, x1 - x0, 300, (168, 112, 74), 10)
    rnd = random.Random(4)
    for r in range(6):
        for c in range(26):
            bx, by = x0 + c * 84 + (r % 2) * 42, y + 58 + r * 44
            v = rnd.choice([.9, 1.0, 1.0, 1.1, .82])
            rect(d, bx + 3, by + 3, 78, 38, shade((168, 112, 74), v))
            rect(d, bx + 3, by + 3, 78, 5, shade((168, 112, 74), v * 1.16))
    rnd = random.Random(9)
    xx = x0
    while xx < x1:
        w = rnd.choice([48, 62, 84])
        hgt = rnd.choice([30, 46, 66, 86])
        rect(d, xx, y, w, hgt, (92, 190, 76))
        rect(d, xx, y + hgt - 10, w, 10, (64, 150, 60))
        rect(d, xx + 6, y + 4, w - 12, 7, (150, 236, 120))
        xx += w
    d.line([P(x0, y), P(x1, y)], fill=OUT, width=LW(9))
    for x, wd, hg in [(-340, 560, 70), (240, 420, 110), (760, 520, 80), (1280, 300, 90)]:
        rect(d, x, y + 300, wd, hg, (132, 86, 58))
    for i in range(12):
        cloud(d, -420 + i * 190, 1640 + (i % 3) * 26, 1.7)


# x, ground, scale, shirt, hat, skin, name, strike, id
CAST = [(470, 1262, .8, (90, 200, 120), (250, 200, 70), (240, 190, 140), '', 2.05, 1),
        (690, 1262, .8, (240, 120, 170), (80, 90, 200), (160, 110, 80), '', 2.45, 2),
        (880, 1262, .8, (90, 190, 240), (230, 90, 60), (255, 220, 190), '', 2.82, 3),
        (140, 1324, 1, (255, 92, 92), (70, 70, 88), (246, 200, 150), 'Rook_88', 1.05, 4),
        (790, 1324, 1, (255, 178, 54), (46, 130, 230), (150, 100, 70), 'Pip_07', 2.25, 5),
        (590, 1324, 1, (90, 136, 255), (230, 70, 140), (255, 220, 180), 'xNova', 2.65, 6),
        (975, 1324, 1, (200, 90, 220), (40, 170, 120), (222, 170, 120), 'Tofu_K', 2.98, 7)]
STRIKES = sorted(c[7] for c in CAST)
LX, BASE = 360, 1324
FINAL = 4.82


def flinch(t):
    v = 0.0
    for s in STRIKES:
        dt = t - s
        if dt >= 0:
            v += math.exp(-dt * 13) * math.cos(dt * 34)
    return v


def scene(t, cam=None):
    img = sky()
    n_done = sum(1 for s in STRIKES if t >= s)

    shake = 0.0
    for s, a in zip(STRIKES, [24, 13, 13, 13, 13, 13, 15]):
        dt = t - s
        if dt >= 0:
            shake += a * math.exp(-dt * 15)
    if t >= 3.92:
        shake += 20 * math.exp(-(t - 3.92) * 9) + 4
    pz = ease((t - 3.08) / .5)
    Z = 1.0 + .022 * t + .54 * pz + .16 * back((t - 3.92) / .16) * (t >= 3.92)
    CX = 540 + (LX - 540) * pz + math.sin(t * 71) * shake
    CY = 960 + 74 * pz + math.cos(t * 83) * shake * .7
    if cam:
        CX, CY, Z = cam[0] + math.sin(t * 71) * shake, cam[1] + math.cos(t * 83) * shake * .7, cam[2]

    # sun rays at quarter size
    ray = Image.new('RGBA', (W // 2, H // 2), (0, 0, 0, 0))
    rd = ImageDraw.Draw(ray)
    cx, cy = W * .39, H * .08
    for i in range(16):
        a = i * math.pi / 8 + t * .13
        rd.polygon([(cx, cy), (cx + 2100 * math.cos(a), cy + 2100 * math.sin(a)),
                    (cx + 2100 * math.cos(a + .17), cy + 2100 * math.sin(a + .17))], fill=(255, 255, 255, 28))
    ray = ray.resize(img.size, Image.BILINEAR)
    img.paste(ray, (0, 0), ray)
    d = ImageDraw.Draw(img)

    # parallax layers
    Cam.x, Cam.y, Cam.z = 540 + (CX - 540) * .2, 960 + (CY - 960) * .2, 1 + (Z - 1) * .2
    far_island(d, 690 - t * 3, 760, 1.0)
    far_island(d, 30 - t * 3, 980, .7)
    for cxp, cyp, s in [(40 - t * 10, 450, 1.1), (660 - t * 15, 300, .85)]:
        cloud(d, cxp, cyp, s, (250, 253, 255), (216, 232, 248))
    Cam.x, Cam.y, Cam.z = 540 + (CX - 540) * .55, 960 + (CY - 960) * .55, 1 + (Z - 1) * .55
    for cxp, cyp, s in [(820 - t * 24, 700, 1.35), (-60 - t * 20, 840, 1.0)]:
        cloud(d, cxp, cyp, s)
    Cam.x, Cam.y, Cam.z = CX, CY, Z

    marks = [(c[0], c[1] + 4, 118 * c[2]) for c in CAST if t >= c[7]]
    island(d, t, marks)

    fl = flinch(t)
    panic = ease((t - 1.12) / .18)

    def draw_extra(c):
        x, g, s, shirt, hat, skin, name, ts, idx = c
        dt = t - ts
        if dt > .24:
            return
        ellipse(d, x + 8, g + 3, 66 * s, 13 * s, (84, 176, 74))
        hop = abs(math.sin((t - 1.1) * 9.5 + idx * 1.3)) * 44 * s * panic if dt < 0 else 0
        arm = 8 + 150 * panic + math.sin(t * 26 + idx) * 12 * panic
        look = 1 if x < 500 else -1
        fn = lambda dd: extra(dd, s, panic, look * (1 - panic) + math.sin(t * 8 + idx) * panic, arm, arm, shirt, hat, skin)
        if dt >= 0:
            p = clamp(dt / .22)
            sprite(img, fn, x, g, 1 - .48 * p, 1 + .75 * p, 0, tint=.25 + .7 * p, dis=p ** 1.3, seed=idx)
        else:
            st = (1 - .1 * fl) if hop < 4 else 1.07
            sprite(img, fn, x, g - hop, 1 + (1 - st) * .7, st, math.sin(t * 13 + idx) * 4 * panic)
            if name:
                label(d, x, g - hop - 372, name, 24, (255, 255, 255), (60, 44, 80))

    for c in CAST[:3]:
        draw_extra(c)

    # Lucii acting
    sc = ease((t - 1.1) / .16) * .55 + ease((t - 3.5) / .3) * .45
    jolt = math.exp(-(t - 3.92) * 11) if t >= 3.92 else 0
    tremble = math.sin(t * 74) * 6 * ease((t - 3.92) / .1)
    breathe = 1 + .016 * math.sin(t * 5.2)
    hop = 0
    if 1.08 < t < 1.42:
        hop = math.sin((t - 1.08) / .34 * math.pi) * 60
    st = breathe - .1 * fl + .16 * jolt
    if t < 1.05:
        look, lookv = math.sin(t * 2.2) * .5, 0
    elif t < 2.05:
        look, lookv = -1, 0
    elif t < 3.1:
        look, lookv = 1, 0
    elif t < 3.5:
        look, lookv = -1 + 2 * ease((t - 3.1) / .22) - (2 * ease((t - 3.28) / .2)), 0
        look = math.sin((t - 3.1) * 14) * .9
    else:
        look, lookv = 0, -1
    blink = (.56 < t < .62) or (3.44 < t < 3.5)
    arms = 8 + 44 * ease((t - 1.1) / .15) * (1 - ease((t - 3.1) / .3)) + 152 * ease((t - 3.9) / .12)
    armL = arms + math.sin(t * 40) * 6 * ease((t - 3.92) / .1)
    armR = arms - math.sin(t * 40) * 6 * ease((t - 3.92) / .1)
    ellipse(d, LX + 10, BASE + 3, 88 - hop * .4, 16, (84, 176, 74))
    fn = lambda dd: lucii(dd, 1.1, t, sc, look, lookv, blink, armL, armR)
    sprite(img, fn, LX + tremble, BASE - hop, 1 + (1 - st) * .7, st, math.sin(t * 3) * 1.2 + (tremble * .2))
    label(d, LX + tremble, BASE - hop - 446 * st, 'Lucii', 28, (255, 240, 120), (60, 44, 80))
    if t >= 3.95:
        for i, (ox, ph) in enumerate([(-112, 0), (128, .33), (-138, .66)]):
            u = ((t * 1.8 + ph) % 1)
            sx_, sy_ = LX + ox + tremble, BASE - 410 + u * 120
            poly(d, [(sx_, sy_ - 22), (sx_ + 13, sy_), (sx_, sy_ + 12), (sx_ - 13, sy_)], (130, 220, 255), 4)

    for c in CAST[3:]:
        draw_extra(c)

    # voxel bursts and sparks
    for c in CAST:
        x, g, s, shirt, hat, skin, name, ts, idx = c
        dt = t - ts
        if 0 <= dt < 1.15:
            r = random.Random(idx * 37)
            for i in range(44):
                vx, vy = r.uniform(-340, 340), r.uniform(-1020, -240)
                px_ = x + r.uniform(-60, 60) + vx * dt
                py_ = g - r.uniform(20, 320) * s + vy * dt + 760 * dt * dt
                sz = r.uniform(12, 34) * (1 - dt / 1.15) * s
                col = r.choice([shirt, hat, skin, (255, 255, 255)])
                if sz > 2:
                    poly(d, [(px_, py_), (px_ + sz, py_), (px_ + sz, py_ + sz), (px_, py_ + sz)], col, 3)
        if 0 <= dt < .36:
            p = dt / .36
            rx = 70 + 320 * ease(p)
            ellipse(d, x, g + 4, rx, rx * .2, None, int(16 * (1 - p)) + 1, (255, 255, 255))
            r = random.Random(idx)
            for i in range(14):
                an = r.uniform(math.pi, 2 * math.pi)
                l0, l1 = 50 + 300 * p, 110 + 400 * p
                d.line([P(x + math.cos(an) * l0, g + math.sin(an) * l0 * .5), P(x + math.cos(an) * l1, g + math.sin(an) * l1 * .5)],
                       fill=(255, 236, 120), width=LW(8 * (1 - p) + 1))

    # beams on a quarter-size glow layer, core drawn sharp
    glow = Image.new('RGBA', (W // 4, H // 4), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)

    def gbox(x0, y0, x1, y1, col):
        a, b = P(x0, y0), P(x1, y1)
        gd.rectangle([a[0] / (4 * SS), a[1] / (4 * SS), b[0] / (4 * SS), b[1] / (4 * SS)], fill=col)

    any_glow = False
    for i, c in enumerate(sorted(CAST, key=lambda v: v[7])):
        x, g, s, ts = c[0], c[1], c[2], c[7]
        warn = .24 if i == 0 else .1
        if ts - warn <= t < ts:
            p = (t - ts + warn) / warn
            ellipse(d, x, g + 4, 120 * s * (1.3 - .3 * p), 24 * s * (1.3 - .3 * p), None, 8, RED)
            d.line([P(x, -300), P(x, g)], fill=RED, width=LW(5))
        dt = t - ts
        if 0 <= dt < .24:
            k = back(dt / .05) * (1 - clamp((dt - .1) / .14))
            gbox(x - 130 * k, -400, x + 130 * k, g + 8, (255, 40, 70, 150))
            a, b = P(x - 42 * k, -400), P(x + 42 * k, g + 6)
            d.rectangle([a, b], fill=(255, 245, 245))
            any_glow = True
    if t >= 3.55:
        p = .5 + .5 * math.sin(t * 18)
        gbox(LX - 150, -500, LX + 150, BASE + 8, (255, 40, 70, int(50 + 46 * p)))
        any_glow = True
    if any_glow:
        glow = glow.filter(ImageFilter.GaussianBlur(5)).resize(img.size, Image.BILINEAR)
        img.paste(glow, (0, 0), glow)
        d = ImageDraw.Draw(img)

    if 3.55 <= t < FINAL:
        r = 260 - 96 * ease((t - 3.55) / .34)
        cx_, cy_ = LX + tremble, BASE - 335
        ring = (255, 255, 255) if int(t * 16) % 2 and t > 3.92 else RED
        ellipse(d, cx_, cy_, r, r, None, 12, ring)
        rot = (t - 3.55) * 2.2
        for q in range(4):
            an = rot + q * math.pi / 2
            ca, sa = math.cos(an), math.sin(an)
            d.line([P(cx_ + ca * (r - 34), cy_ + sa * (r - 34)), P(cx_ + ca * (r + 40), cy_ + sa * (r + 40))], fill=ring, width=LW(12))

    if t >= FINAL:
        p = clamp((t - FINAL) / .08)
        a, b = P(LX - 40 - 700 * p, -600), P(LX + 40 + 700 * p, BASE + 8)
        d.rectangle([a, b], fill=(255, 245, 245))

    for s in STRIKES:
        if s <= t < s + .05:
            img = Image.blend(img, Image.new('RGB', img.size, (255, 255, 255)), .42)

    if t >= 3.9:
        k = (.32 + .24 * math.sin(t * 15)) * ease((t - 3.9) / .15)
        al = (SKY['vig'] * 255 * k).astype(np.uint8)
        v = np.zeros(al.shape + (4,), np.uint8)
        v[..., 0], v[..., 1], v[..., 2], v[..., 3] = 200, 10, 40, al
        v = Image.fromarray(v, 'RGBA').resize(img.size, Image.BILINEAR)
        img.paste(v, (0, 0), v)

    img = hud(img, t, n_done)
    if t >= FINAL + .04:
        img = Image.blend(img, Image.new('RGB', img.size, (255, 255, 255)), clamp((t - FINAL - .04) / .1))
    img = img.resize((W, H), Image.LANCZOS)

    if 4.42 <= t < FINAL:
        a = np.array(img)
        r = random.Random(int(t * 30))
        for i in range(r.randint(3, 6)):
            y0 = r.randint(180, H - 200)
            hgt = r.randint(10, 70)
            a[y0:y0 + hgt] = np.roll(a[y0:y0 + hgt], r.randint(-60, 60), axis=1)
        img = Image.fromarray(a)
    return img


def plate(d, t, n):
    day = max(1, n)
    left = 8 - n
    last = max([s for s in STRIKES if s <= t] or [-9])
    pop = 1 + .2 * math.exp(-(t - last) * 12) if last > 0 else 1
    k = back((t - .3) / .22) * pop
    if k < .3:
        return
    w, h = 660 * SS * k, 178 * SS * k
    x, y = (W * SS - w) / 2, (250 * SS - h / 2)
    col = (46, 146, 240) if left > 1 else (232, 52, 82)
    d.rounded_rectangle([x, y + 10 * SS, x + w, y + h + 10 * SS], radius=36 * SS, fill=shade(OUT, .6))
    d.rounded_rectangle([x, y, x + w, y + h], radius=36 * SS, fill=OUT)
    d.rounded_rectangle([x + 9 * SS, y + 9 * SS, x + w - 9 * SS, y + h - 9 * SS], radius=28 * SS, fill=col)
    d.rounded_rectangle([x + 22 * SS, y + 18 * SS, x + w - 22 * SS, y + 18 * SS + 14 * SS * k], radius=4 * SS, fill=shade(col, 1.24))
    d.text((W * SS / 2, y + h * .36), f'DAY {day}', font=font(38 * SS * k), fill=(255, 255, 255), anchor='mm', stroke_width=int(4 * SS), stroke_fill=OUT)
    txt = f'{left} PLAYER{"S" if left != 1 else ""} LEFT'
    d.text((W * SS / 2, y + h * .71), txt, font=font(58 * SS * k), fill=(255, 230, 90), anchor='mm', stroke_width=int(5 * SS), stroke_fill=OUT)


WORDS = [('WHAT IF', .08, .42, (255, 255, 255), -2), ('ROBLOX', .42, .95, (255, 255, 255), 2), ('DELETED', .95, 1.41, (255, 72, 92), -3),
         ('ONE', 1.41, 1.63, (255, 224, 74), 3), ('PLAYER', 1.63, 2.03, (255, 224, 74), -2), ('EVERY', 2.03, 2.27, (255, 255, 255), 2),
         ('DAY?', 2.27, 3.2, (255, 255, 255), -3), ("YOU'RE", 3.92, 4.08, (255, 72, 92), 3), ('NEXT.', 4.08, 5.1, (255, 72, 92), -3)]


def caption(img, word, col, tilt, age):
    k = .6 + .4 * back(age / .11)
    f = font(136 * k * SS)
    lw, lh = int(1060 * SS), int(330 * SS)
    layer = Image.new('RGBA', (lw, lh), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    c = (lw / 2, lh / 2)
    d.text((c[0], c[1] + 12 * SS), word, font=f, fill=shade(OUT, .6), anchor='mm', stroke_width=int(14 * k * SS), stroke_fill=shade(OUT, .6))
    d.text(c, word, font=f, fill=col, anchor='mm', stroke_width=int(14 * k * SS), stroke_fill=OUT)
    layer = layer.rotate(tilt * (1 - .4 * clamp(age / .2)), resample=Image.BICUBIC)
    img.paste(layer, (int((W * SS - lw) / 2), int(1590 * SS - lh / 2)), layer)


def hud(img, t, n):
    d = ImageDraw.Draw(img)
    if t >= .3:
        plate(d, t, n)
    for word, a, b, col, tilt in WORDS:
        if a <= t < b:
            caption(img, word, col, tilt, t - a)
    return img


def card(tl, t, day, left):
    hot = left == 1
    c1, c2 = ((232, 52, 82), (196, 28, 62)) if hot else ((255, 200, 66), (255, 168, 44))
    q = Image.new('RGB', (W // 2, H // 2), c1)
    qd = ImageDraw.Draw(q)
    cx, cy = W / 4, H * .23
    for i in range(14):
        a = i * math.pi / 7 + t * .7
        qd.polygon([(cx, cy), (cx + 1500 * math.cos(a), cy + 1500 * math.sin(a)),
                    (cx + 1500 * math.cos(a + .224), cy + 1500 * math.sin(a + .224))], fill=c2)
    img = q.resize((W * SS, H * SS), Image.BILINEAR)
    Cam.x, Cam.y, Cam.z = 540, 960, 1
    d = ImageDraw.Draw(img)
    r = random.Random(day)
    for i in range(36):
        x0, sp, sz = r.uniform(0, W), r.uniform(500, 1200), r.uniform(16, 36)
        y0 = (r.uniform(-300, H) + sp * tl) % (H + 100) - 50
        col = r.choice([(255, 255, 255), (46, 214, 180), (152, 76, 232), (255, 92, 150)])
        poly(d, [(x0, y0), (x0 + sz, y0), (x0 + sz, y0 + sz), (x0, y0 + sz)], col, 4)
    k = back(tl / .15)
    if k > .25:
        pw, ph = 760 * SS, 860 * SS
        L = Image.new('RGBA', (pw + 200 * SS, ph + 200 * SS), (0, 0, 0, 0))
        ld = ImageDraw.Draw(L)
        ox, oy = 100 * SS, 100 * SS
        ld.rounded_rectangle([ox + 16 * SS, oy + 20 * SS, ox + pw + 16 * SS, oy + ph + 20 * SS], radius=46 * SS, fill=shade(OUT, .6))
        ld.rounded_rectangle([ox, oy, ox + pw, oy + ph], radius=46 * SS, fill=OUT)
        ld.rounded_rectangle([ox + 12 * SS, oy + 12 * SS, ox + pw - 12 * SS, oy + ph - 12 * SS], radius=36 * SS, fill=(255, 250, 238))
        ld.rounded_rectangle([ox + 12 * SS, oy + 12 * SS, ox + pw - 12 * SS, oy + 210 * SS], radius=36 * SS, fill=(232, 52, 82))
        ld.rectangle([ox + 12 * SS, oy + 150 * SS, ox + pw - 12 * SS, oy + 210 * SS], fill=(232, 52, 82))
        ld.rectangle([ox + 12 * SS, oy + 196 * SS, ox + pw - 12 * SS, oy + 210 * SS], fill=(186, 32, 66))
        for rx in (190, 570):
            ld.rounded_rectangle([ox + (rx - 22) * SS, oy - 56 * SS, ox + (rx + 22) * SS, oy + 66 * SS], radius=20 * SS, fill=(220, 226, 240), outline=OUT, width=9 * SS)
        ld.text((ox + pw / 2, oy + 118 * SS), 'DAY', font=font(96 * SS), fill=(255, 255, 255), anchor='mm', stroke_width=6 * SS, stroke_fill=OUT)
        ld.text((ox + pw / 2, oy + 470 * SS), str(day), font=font(390 * SS), fill=(60, 44, 80), anchor='mm')
        ld.text((ox + pw / 2, oy + 755 * SS), f'{left} LEFT', font=font(78 * SS), fill=(232, 52, 82), anchor='mm', stroke_width=5 * SS, stroke_fill=OUT)
        xk = (tl - .3) / .07
        if xk > 0:
            g = 1.7 - .7 * back(xk)
            cxp, cyp, rr = ox + pw / 2, oy + 470 * SS, 215 * SS * g
            for sgn in (1, -1):
                seg = [(cxp - rr, cyp - rr * sgn), (cxp + rr, cyp + rr * sgn)]
                ld.line(seg, fill=OUT, width=52 * SS)
                ld.line(seg, fill=(255, 44, 80), width=32 * SS)
        L = L.resize((int(L.width * k), int(L.height * k)), Image.BICUBIC)
        L = L.rotate((-4 if day == 1 else 4) * (1 + 2 * math.exp(-tl * 12)), resample=Image.BICUBIC)
        jolt = 30 * math.exp(-(tl - .34) * 16) * math.sin(tl * 80) if tl > .34 else 0
        img.paste(L, (int((W * SS - L.width) / 2 + jolt * SS), int(790 * SS - L.height / 2)), L)
    for word, a, b, col, tilt in WORDS:
        if a <= t < b:
            caption(img, word, col, tilt, t - a)
    return img.resize((W, H), Image.LANCZOS)


def out(t):
    if 1.45 <= t < 2.03:
        return card(t - 1.45, t, 1, 7)
    if 3.1 <= t < 3.55:
        return card(t - 3.1, t, 7, 1)
    if t < .95:
        return scene(t, (LX + 30, 1060, 1.48 + .12 * t))
    if 2.03 <= t < 3.1:
        hit = [c for c in CAST if 2.0 < c[7] <= t + .03]
        c = max(hit, key=lambda v: v[7]) if hit else CAST[0]
        return scene(t, (min(max(c[0], 340), 760), c[1] - 240, 1.34))
    return scene(t)


def frame(i):
    return out(i / FPS).tobytes()


def main():
    only = [float(a) for a in sys.argv[1:]]
    if only:
        ims = [out(tt).resize((W // 4, H // 4), Image.LANCZOS) for tt in only]
        s = Image.new('RGB', (W // 4 * len(ims), H // 4))
        for i, x in enumerate(ims):
            s.paste(x, (i * (W // 4), 0))
        s.save('sheet.png')
        return
    n = int(FPS * DUR)
    p = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS),
                          '-i', '-', '-c:v', 'libx264', '-crf', '16', '-preset', 'medium', '-pix_fmt', 'yuv420p', 'video.mp4'],
                         stdin=subprocess.PIPE)
    with Pool(6) as pool:
        for i, b in enumerate(pool.imap(frame, range(n), chunksize=2)):
            p.stdin.write(b)
            if i % 60 == 0:
                print(i, flush=True)
    p.stdin.close()
    p.wait()


if __name__ == '__main__':
    main()
