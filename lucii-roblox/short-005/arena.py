# Lucii Roblox clip 007: "Top Player". Original 2.5D neon arena, 1440x2560, 60fps.
# A pinhole camera flies through flat painted depth planes. All characters and graphics are original.
import math, random, subprocess, sys
from multiprocessing import Pool
import skia
import base
import engine as E
from base import C, sh, mix, clamp, sm, back, lin, rad, RR, OV, PG, soft, stroke, star, text, W, H, FPS, DUR, OUT, PAL
from engine import shaded, flat, lucii, lucii_back, OW, OH

SCR = skia.BlendMode.kScreen
NEON = [(255, 50, 170), (40, 220, 255), (255, 214, 60), (150, 90, 255), (60, 255, 170)]
YEL = [(255, 248, 150), (255, 216, 54), (255, 140, 30)]
WHT = [(255, 255, 255), (255, 255, 255), (200, 216, 255)]
PNK = [(255, 214, 240), (255, 90, 190), (190, 40, 220)]
CYN = [(220, 255, 255), (60, 226, 255), (40, 130, 255)]


class V:
    x, y, z, roll, f, ap, fg = 0.0, 0.0, 0.0, 0.0, 1200.0, 0.0, True


def plane(c, z, fn, minz=150):
    d = z - V.z
    if d < minz:
        return
    s = 900 / d
    bl = min(24, abs(d - V.f) / V.f * V.ap)
    if bl > .7:
        c.saveLayer(None, skia.Paint(ImageFilter=skia.ImageFilters.Blur(bl, bl)))
    c.save()
    c.translate(540, 960)
    c.rotate(V.roll)
    c.scale(s, s)
    c.translate(-V.x, -V.y)
    fn()
    c.restore()
    if bl > .7:
        c.restore()


def haze(c, col, a):
    c.drawRect(skia.Rect.MakeWH(W, H), skia.Paint(Shader=lin(0, 300, 0, 1500, [(col, a * .4), (col, a), (col, a * .3)])))


def neon(c, p, col, w=8, a=255):
    c.drawPath(p, skia.Paint(AntiAlias=True, Style=skia.Paint.kStroke_Style, StrokeWidth=w * 3, Color=C(col, a * .6), BlendMode=SCR,
                             MaskFilter=skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, w * 1.7)))
    stroke(c, p, w, col, a)
    stroke(c, p, w * .36, (255, 255, 255), a)


def board(c, t, k, slide=1.0):
    p = RR(-790, -1770, 1580, 1650, 76)
    c.drawPath(p, skia.Paint(AntiAlias=True, Shader=lin(0, -1770, 0, -120, [(44, 22, 130), (16, 10, 70)])))
    neon(c, p, NEON[1], 15)
    text(c, 'TOP PLAYERS', 128, 0, -1560, OUT, 22)
    text(c, 'TOP PLAYERS', 128, 0, -1560, (255, 255, 255), 0, grad=YEL)
    star(c, -650, -1600, 50)
    star(c, 650, -1600, 50)
    rows = [('???', '------'), ('xNova', '41,206'), ('Rook_88', '39,870'), ('Tofu_K', '35,512'), ('Pip_07', '31,044')]
    for i, (name, score) in enumerate(rows):
        y = -1470 + i * 262
        off = (1 - back(clamp(slide * 1.5 - (4 - i) * .13))) * 1700
        c.save()
        c.translate(off, 0)
        if i == 0:
            fl = math.cos(math.pi * clamp(k))
            c.translate(0, y + 110)
            c.scale(1 + .1 * math.exp(-max(0, k - .5) * 9) * (k > .5), max(.04, abs(fl)))
            c.translate(0, -y - 110)
            if k > .5:
                name, score = 'GRANNY_B', '999,999'
        gold = i == 0 and k > .5
        col = (255, 196, 40) if gold else PAL[(i * 2 + 3) % 7]
        shaded(c, RR(-710, y, 1420, 220, 66), mix(col, (30, 16, 90), 0 if gold else .46), 9, .8)
        shaded(c, OV(-590, y + 110, 76, 76), (255, 214, 60) if i == 0 else (214, 224, 250), 7)
        text(c, str(i + 1), 88, -590, y + 141, (255, 255, 255), 12)
        shaded(c, OV(-428, y + 110, 62, 62), (255, 226, 200) if gold else PAL[i + 1], 7, .7)
        if gold:
            soft(c, -428, y + 56, 60, 28, (255, 255, 255), 255, 8)
            stroke(c, OV(-452, y + 106, 21, 21), 6, (120, 60, 200))
            stroke(c, OV(-404, y + 106, 21, 21), 6, (120, 60, 200))
        text(c, name, 82, -340, y + 138, (255, 255, 255), 12, left=True)
        text(c, score, 60, 400, y + 132, (255, 236, 150), 9, left=True)
        c.restore()
    if k > .5:
        neon(c, RR(-726, -1486, 1452, 252, 74), (255, 214, 60), 11, 255 * (.6 + .4 * math.sin(t * 22)))


def firework(c, t, t0, x, y, col, r=700):
    dt = t - t0
    if not 0 <= dt < .9:
        return
    k = 1 - (1 - dt / .9) ** 3
    a = (1 - dt / .9) ** 1.2 * 255
    rr = random.Random(int(t0 * 100) + int(x))
    soft(c, x, y, r * .7, r * .7, col, 80 * (1 - dt / .9), r * .25)
    for i in range(46):
        an = i / 46 * 6.283 + rr.uniform(-.05, .05)
        l = r * k * rr.uniform(.72, 1.05)
        x1, y1 = x + l * math.cos(an), y + l * math.sin(an) + 240 * dt * dt
        x0, y0 = x + l * .78 * math.cos(an), y + l * .78 * math.sin(an) + 240 * dt * dt
        q = skia.Path()
        q.moveTo(x0, y0)
        q.lineTo(x1, y1)
        stroke(c, q, 10, col if i % 3 else (255, 255, 255), a)


def backwall(c, t, k, slide):
    c.drawRect(skia.Rect.MakeLTRB(-6000, -4600, 6000, 2400), skia.Paint(Shader=lin(0, -3300, 0, 700, [(14, 6, 60), (54, 12, 124), (190, 30, 160)])))
    for i, (r, col) in enumerate(((2100, NEON[0]), (2520, NEON[3]), (2960, NEON[1]), (3400, NEON[0]))):
        q = skia.Path()
        q.addArc(skia.Rect.MakeLTRB(-r, -r * 1.02 + 380, r, r * 1.02 + 380), 180, 180)
        neon(c, q, col, 20, 225)
    rr = random.Random(4)
    for i in range(80):
        x, y = rr.uniform(-4400, 4400), rr.uniform(-3600, -2100)
        tw = .5 + .5 * math.sin(t * 5 + i)
        soft(c, x, y, 26, 26, NEON[i % 5], 150 * tw + 60, 9)
        c.drawPath(OV(x, y, 10, 10), skia.Paint(AntiAlias=True, Color=C((255, 255, 255))))
    for sx in (-1, 1):
        x0 = sx * 1520 - 520
        p = RR(x0, -1560, 1040, 1160, 60)
        c.drawPath(p, skia.Paint(AntiAlias=True, Shader=lin(x0, -1560, x0 + 1040, -400, [(70, 20, 170), (200, 30, 160)])))
        c.save()
        c.clipPath(p, skia.ClipOp.kIntersect, True)
        for i in range(13):
            h = 240 + 520 * abs(math.sin(t * 7.3 + i * .8 + sx))
            c.drawPath(RR(x0 + 26 + i * 77, -400 - h, 56, h, 20), skia.Paint(AntiAlias=True, Shader=lin(0, -1100, 0, -400, [NEON[1], NEON[0]])))
        c.restore()
        neon(c, p, NEON[0 if sx < 0 else 3], 15)
    firework(c, t, 3.02, -1500, -2100, NEON[2], 860)
    firework(c, t, 3.16, 1460, -2260, NEON[0], 900)
    firework(c, t, 3.34, 180, -2620, NEON[1], 820)
    firework(c, t, 4.14, -1150, -2400, NEON[4], 900)
    firework(c, t, 4.3, 1320, -2100, NEON[2], 940)
    firework(c, t, 4.48, -120, -2700, NEON[0], 960)
    board(c, t, k, slide)


def person(c, x, y, s, col, rim, hand, stick, t):
    if hand:
        q = skia.Path()
        q.moveTo(x + hand * 54 * s, y + 30 * s)
        q.lineTo(x + hand * 78 * s, y - 112 * s)
        stroke(c, q, 34 * s, col)
        c.drawPath(OV(x + hand * 80 * s, y - 126 * s, 22 * s, 24 * s), skia.Paint(AntiAlias=True, Color=C(sh(col, 1.3))))
        if stick is not None:
            g = skia.Path()
            g.moveTo(x + hand * 72 * s, y - 136 * s)
            g.lineTo(x + hand * (112 + 26 * math.sin(t * 8 + x)) * s, y - 236 * s)
            stroke(c, g, 24 * s, stick, 90)
            stroke(c, g, 10 * s, sh(stick, 1.3))
    c.drawPath(RR(x - 66 * s, y - 16 * s, 132 * s, 210 * s, 46 * s), skia.Paint(AntiAlias=True, Shader=lin(0, y - 16 * s, 0, y + 170 * s, [sh(col, 1.3), sh(col, .6)])))
    c.drawPath(OV(x, y - 66 * s, 50 * s, 54 * s), skia.Paint(AntiAlias=True, Shader=lin(0, y - 122 * s, 0, y - 12 * s, [mix(col, rim, .7), col])))


def crowd(c, t, seed, rows, y0, dy, s, cols, rim, xr=3800, sp=132, tier=.2):
    r = random.Random(seed)
    for j in range(rows):
        y = y0 + j * dy
        x = -xr + r.uniform(0, sp)
        while x < xr:
            jump = abs(math.sin(t * 8.2 + r.uniform(0, 6.28))) * 26 * s
            tilt = max(0, abs(x) - 900) * tier
            person(c, x, y - jump - tilt, s * r.uniform(.92, 1.06), r.choice(cols), rim, r.choice((0, 1, -1, 1)), r.choice(NEON) if r.random() < .5 else None, t)
            x += sp * s * r.uniform(.8, 1.15)


def beams(c, t, n=7, on=1.0):
    bar = RR(-2900, -1610, 5800, 68, 24)
    flat(c, bar, (72, 66, 130), 7)
    flat(c, RR(-2900, -1480, 5800, 52, 20), (56, 50, 110), 7)
    x = -2860
    zig = skia.Path()
    zig.moveTo(x, -1548)
    i = 0
    while x < 2860:
        x += 94
        i += 1
        zig.lineTo(x, -1480 if i % 2 else -1548)
    stroke(c, zig, 9, (170, 164, 220))
    for i in range(n):
        bx = -2300 + i * 4600 / (n - 1)
        an = math.sin(t * 1.5 + i * 1.3) * .36
        ex, ey = bx + math.sin(an) * 2500, 1100
        col = NEON[i % 5]
        a = 150 * on
        c.drawPath(PG([(bx - 34, -1400), (bx + 34, -1400), (ex + 380, ey), (ex - 380, ey)]),
                   skia.Paint(AntiAlias=True, Shader=lin(0, -1400, 0, 1000, [(col, a), (col, 0)]), BlendMode=SCR))
        shaded(c, RR(bx - 60, -1462, 120, 92, 30), (46, 42, 96), 7, .6)
        soft(c, bx, -1378, 84, 56, col, 255 * max(.3, on), 22)
        c.drawPath(OV(bx, -1384, 42, 22), skia.Paint(AntiAlias=True, Color=C((255, 255, 255))))


def stageback(c, t):
    for i, r in enumerate((1000, 800, 610)):
        q = skia.Path()
        q.addArc(skia.Rect.MakeLTRB(-r * 1.34, -r * 1.25 + 330, r * 1.34, r * 1.25 + 330), 180, 180)
        stroke(c, q, 76, (34, 26, 90))
        neon(c, q, NEON[(i + int(t * 6)) % 5 if i == 2 else i], 19)
        for k in range(1, 24):
            an = math.pi + k / 24 * math.pi
            x, y = r * 1.34 * math.cos(an), 330 + r * 1.25 * math.sin(an)
            on = math.sin(t * 13 + k * .7 + i) > 0
            c.drawPath(OV(x, y, 12, 12), skia.Paint(AntiAlias=True, Color=C((255, 255, 255) if on else NEON[(k + i) % 5])))
    for sx in (-1, 1):
        for j in range(2):
            x, y = sx * (1500 + j * 150) - 150, -220 + j * 80
            shaded(c, RR(x, y, 300, 560, 44), (58, 50, 120), 9, .7)
            for k, r in ((0, 90), (1, 118)):
                cy = y + 130 + k * 260
                base_ring = OV(x + 150, cy, r, r)
                flat(c, base_ring, (24, 20, 60), 7)
                pulse = 1 + .08 * math.sin(t * 25)
                c.drawPath(OV(x + 150, cy, r * .56 * pulse, r * .56 * pulse), skia.Paint(AntiAlias=True, Shader=rad(x + 150, cy, r * .56, [NEON[1], (20, 40, 120)])))


def floor(c, t):
    c.drawRect(skia.Rect.MakeLTRB(-7000, 355, 7000, 3800), skia.Paint(Shader=lin(0, 355, 0, 1700, [(92, 22, 150), (34, 12, 90), (10, 6, 44)])))
    for i in range(8):
        x = -2800 + i * 800 + math.sin(t * 2 + i) * 120
        soft(c, x, 470, 300, 90, NEON[i % 5], 90, 60)


def fog(c, t, a=1.0):
    r = random.Random(9)
    for i in range(9):
        x = r.uniform(-1500, 1500) + math.sin(t * .7 + i) * 110
        soft(c, x, 480 + r.uniform(-30, 70), r.uniform(240, 460), r.uniform(50, 88), (232, 220, 255), 62 * a, 38)


def deck(c, t, spot):
    flat(c, OV(0, 556, 1205, 214), (18, 12, 58), 11)
    for i in range(70):
        an = i / 70 * math.pi
        x, y = 1160 * math.cos(an), 508 + 205 * math.sin(an) + 26
        on = math.sin(t * 12 + i * .5) > -.2
        c.drawPath(OV(x, y, 13, 13), skia.Paint(AntiAlias=True, Color=C(NEON[(i // 5) % 5] if on else (40, 30, 90))))
    p = OV(0, 430, 1205, 214)
    c.drawPath(p, skia.Paint(AntiAlias=True, Shader=lin(0, 216, 0, 644, [(112, 72, 220), (52, 28, 140), (26, 16, 90)])))
    c.save()
    c.clipPath(p, skia.ClipOp.kIntersect, True)
    for i in range(5):
        x = -900 + i * 450 + math.sin(t * 1.6 + i) * 140
        soft(c, x, 400, 230, 62, NEON[i % 5], 120, 42)
    for i in range(24):
        an = i * math.pi / 12 + t * .25
        q = skia.Path()
        q.moveTo(470 * math.cos(an), 430 + 84 * math.sin(an))
        q.lineTo(1205 * math.cos(an), 430 + 214 * math.sin(an))
        stroke(c, q, 5, (150, 130, 240), 70)
    c.restore()
    stroke(c, p, 11)
    neon(c, OV(0, 430, 1050, 182), NEON[1], 10)
    neon(c, OV(0, 430, 640, 112), NEON[0], 9)
    if spot:
        soft(c, 0, 440, 420, 86, (255, 246, 214), 200 * spot, 34)


def spotlight(c, a):
    if a > 0:
        c.drawPath(PG([(-90, -2300), (90, -2300), (500, 450), (-500, 450)]), skia.Paint(AntiAlias=True, Shader=lin(0, -2300, 0, 450, [((255, 248, 220), 210 * a), ((255, 248, 220), 36 * a)]), BlendMode=SCR))


def hair_cloud():
    p = skia.Path()
    for x, y, r in ((-108, -556, 58), (-58, -606, 66), (10, -624, 70), (72, -596, 62), (116, -546, 54), (-132, -500, 42), (136, -494, 40)):
        p.addOval(skia.Rect.MakeLTRB(x - r, y - r, x + r, y + r))
    return p


def gran_head(c, wink=0.0, glint=-1.0, refl=False, smile=1.0, eyes_open=True):
    W_, LAV, SK = (246, 240, 255), (176, 124, 255), (255, 214, 182)
    shaded(c, OV(0, -708, 66, 56), W_, 9, .7)
    q = RR(-66, -700, 132, 22, 10)
    flat(c, q, NEON[0], 6)
    for sx in (-1, 1):
        shaded(c, RR(sx * 144 - 26, -530, 52, 96, 24), (40, 34, 90), 8, .7)
        c.drawPath(OV(sx * 152, -484, 12, 34), skia.Paint(AntiAlias=True, Color=C(NEON[1])))
    shaded(c, RR(-124, -610, 248, 240, 88), SK, 9, .5)
    c.save()
    c.translate(0, 8)
    for sx in (-1, 1):
        soft(c, sx * 84, -420, 34, 18, (255, 110, 130), 165, 11)
    for sx in (-1, 1):
        l = skia.Path()
        l.moveTo(sx * 70, -392)
        l.quadTo(sx * 84, -402, sx * 88, -420)
        stroke(c, l, 4, (214, 136, 110), 190)
    m = skia.Path()
    m.moveTo(-46, -412)
    m.quadTo(0, -370 + 8 * (1 - smile), 46, -412)
    m.quadTo(0, -394, -46, -412)
    m.close()
    c.drawPath(m, skia.Paint(AntiAlias=True, Color=C((130, 36, 70))))
    stroke(c, m, 7)
    c.drawPath(RR(10, -405, 22, 14, 4), skia.Paint(AntiAlias=True, Color=C((255, 214, 60))))
    n = OV(0, -444, 15, 11)
    c.drawPath(n, skia.Paint(AntiAlias=True, Color=C((244, 176, 146))))
    for sx, wk in ((-1, 0.0), (1, wink)):
        cx, cy = sx * 62, -490
        lens = OV(cx, cy, 58, 58)
        c.drawPath(lens, skia.Paint(AntiAlias=True, Shader=lin(cx - 50, cy - 50, cx + 50, cy + 50, [((226, 244, 255), 240), ((190, 214, 255), 170)])))
        c.save()
        c.clipPath(lens, skia.ClipOp.kIntersect, True)
        if wk > .5:
            a = skia.Path()
            a.moveTo(cx - 30, cy + 8)
            a.quadTo(cx, cy - 18, cx + 30, cy + 8)
            stroke(c, a, 9)
        elif eyes_open:
            c.drawPath(OV(cx, cy + 4, 21, 26), skia.Paint(AntiAlias=True, Color=C((255, 255, 255))))
            c.drawPath(OV(cx, cy + 6, 13, 17), skia.Paint(AntiAlias=True, Shader=rad(cx, cy + 10, 18, [(120, 200, 255), (30, 34, 110)])))
            c.drawPath(OV(cx + 5, cy - 2, 5, 6), skia.Paint(AntiAlias=True, Color=C((255, 255, 255))))
        else:
            a = skia.Path()
            a.moveTo(cx - 28, cy + 10)
            a.quadTo(cx, cy - 18, cx + 28, cy + 10)
            stroke(c, a, 8)
        if refl:
            for i, col in enumerate(((255, 196, 40), NEON[3], NEON[0], NEON[1])):
                c.drawPath(RR(cx - 40, cy - 40 + i * 19, 78, 13, 6), skia.Paint(AntiAlias=True, Color=C(col, 165)))
        if glint >= 0:
            gx = cx - 130 + glint * 260
            c.drawPath(PG([(gx - 16, cy + 70), (gx + 30, cy + 70), (gx + 76, cy - 70), (gx + 30, cy - 70)]), skia.Paint(AntiAlias=True, Color=C((255, 255, 255), 225)))
        else:
            c.drawPath(PG([(cx - 44, cy + 22), (cx - 20, cy + 22), (cx + 8, cy - 46), (cx - 16, cy - 46)]), skia.Paint(AntiAlias=True, Color=C((255, 255, 255), 112)))
        c.restore()
        stroke(c, lens, 16)
        stroke(c, lens, 8, (255, 92, 190))
        b = skia.Path()
        b.moveTo(cx - 40, cy - 72)
        b.quadTo(cx, cy - 92, cx + 40, cy - 72)
        stroke(c, b, 11, (246, 240, 255))
    br = skia.Path()
    br.moveTo(-8, -496)
    br.quadTo(0, -506, 8, -496)
    stroke(c, br, 13)
    stroke(c, br, 6, (255, 92, 190))
    c.restore()
    hp = hair_cloud()
    stroke(c, hp, 18)
    shaded(c, hp, W_, 0, .7)
    c.save()
    c.clipPath(hp, skia.ClipOp.kIntersect, True)
    for x, y, r in ((-108, -556, 58), (-58, -606, 66), (10, -624, 70), (72, -596, 62), (116, -546, 54)):
        q = skia.Path()
        q.addArc(skia.Rect.MakeLTRB(x - r * .7, y - r * .7, x + r * .7, y + r * .7), 200, 150)
        stroke(c, q, 6, (196, 186, 236), 210)
    c.restore()
    band = skia.Path()
    band.moveTo(-146, -520)
    band.cubicTo(-132, -716, 132, -716, 146, -520)
    stroke(c, band, 28)
    stroke(c, band, 16, (40, 34, 90))
    neon(c, band, NEON[1], 5)
    mic = skia.Path()
    mic.moveTo(-150, -470)
    mic.quadTo(-142, -386, -66, -388)
    stroke(c, mic, 13)
    stroke(c, mic, 6, (120, 120, 170))
    soft(c, -60, -386, 26, 22, NEON[0], 220, 8)
    c.drawPath(OV(-60, -386, 13, 13), skia.Paint(AntiAlias=True, Color=C((255, 255, 255))))


def controller(c, t, x, y, s):
    c.save()
    c.translate(x, y)
    c.scale(s, s)
    p = skia.Path()
    p.moveTo(-108, -34)
    p.cubicTo(-52, -52, 52, -52, 108, -34)
    p.cubicTo(150, -18, 150, 74, 112, 78)
    p.cubicTo(84, 80, 72, 34, 44, 28)
    p.lineTo(-44, 28)
    p.cubicTo(-72, 34, -84, 80, -112, 78)
    p.cubicTo(-150, 74, -150, -18, -108, -34)
    p.close()
    shaded(c, p, (60, 52, 130), 8, .8)
    neon(c, RR(-30, -24, 60, 10, 5), NEON[0], 3)
    for i, (dx, dy) in enumerate(((72, -16), (94, 4), (50, 4), (72, 24))):
        c.drawPath(OV(dx, dy, 10, 10), skia.Paint(AntiAlias=True, Color=C(NEON[i])))
    j = math.sin(t * 30) * 3
    shaded(c, OV(-70 + j, 2, 20, 20), (120, 116, 190), 5)
    c.restore()


def gran_back(c, t):
    throne_base(c, t)
    shaded(c, OV(0, -706, 66, 56), (246, 240, 255), 9, .7)
    flat(c, RR(-66, -698, 132, 22, 10), NEON[0], 6)
    stroke(c, hair_cloud(), 18)
    shaded(c, hair_cloud(), (246, 240, 255), 0, .7)
    p = RR(-226, -600, 452, 650, 130)
    shaded(c, p, (214, 50, 170), 11)
    c.save()
    c.clipPath(p, skia.ClipOp.kIntersect, True)
    for x in (-100, 100):
        for y in (-470, -300, -130):
            q = skia.Path()
            q.moveTo(x - 90, y)
            q.quadTo(x, y + 28, x + 90, y)
            stroke(c, q, 6, (130, 20, 130), 180)
            c.drawPath(OV(x, y + 14, 15, 15), skia.Paint(AntiAlias=True, Color=C((255, 214, 60))))
    c.restore()
    neon(c, RR(-204, -578, 408, 606, 112), NEON[2], 6)
    r = random.Random(1)
    for i in range(13):
        x = -150 + i * 25
        c.drawPath(OV(x, -606, 22, 24), skia.Paint(AntiAlias=True, Color=C((252, 248, 255))))
    star(c, 0, -300, 86, (255, 214, 60))


def throne_base(c, t):
    soft(c, 0, 56, 380, 56, NEON[0], 190, 28)
    rk = skia.Path()
    rk.moveTo(-340, 16)
    rk.quadTo(0, 96, 340, 16)
    stroke(c, rk, 46)
    stroke(c, rk, 30, (255, 196, 60))
    stroke(c, rk, 7, (255, 244, 180))
    for sx in (-1, 1):
        q = skia.Path()
        q.moveTo(sx * 150, -40)
        q.lineTo(sx * 190, 46)
        stroke(c, q, 36)
        stroke(c, q, 21, (255, 196, 60))


def gran_front(c, t, wink=0.0, glint=-1.0, trophy=0.0):
    throne_base(c, t)
    LAV = (176, 124, 255)
    p = RR(-226, -640, 452, 660, 130)
    shaded(c, p, (214, 50, 170), 11)
    neon(c, RR(-204, -618, 408, 616, 112), NEON[2], 6)
    shaded(c, RR(-250, -140, 500, 150, 60), (190, 40, 150), 10)
    for sx in (-1, 1):
        c.save()
        c.translate(sx * 72, -60)
        shaded(c, RR(-52, 0, 104, 120, 34), (255, 120, 170), 9, .7)
        for k in range(3):
            c.drawPath(RR(-46, 18 + k * 32, 92, 15, 6), skia.Paint(AntiAlias=True, Color=C((255, 255, 255), 225)))
        shaded(c, RR(-62, 102, 132, 58, 26), NEON[4], 9, .9)
        shaded(c, RR(-66, 142, 140, 24, 11), (252, 252, 255), 7)
        c.restore()
    skirt = RR(-162, -210, 324, 170, 62)
    shaded(c, skirt, (255, 110, 170), 10)
    c.save()
    c.clipPath(skirt, skia.ClipOp.kIntersect, True)
    r = random.Random(2)
    for i in range(16):
        x, y = r.uniform(-150, 150), r.uniform(-200, -50)
        for k in range(5):
            a = k * 1.256
            c.drawPath(OV(x + 11 * math.cos(a), y + 11 * math.sin(a), 8, 8), skia.Paint(AntiAlias=True, Color=C((255, 240, 150))))
        c.drawPath(OV(x, y, 6, 6), skia.Paint(AntiAlias=True, Color=C((255, 255, 255))))
    c.restore()
    shaded(c, RR(-128, -392, 256, 232, 66), LAV, 10)
    shaded(c, RR(-44, -390, 88, 226, 22), (255, 244, 220), 7, .5)
    for k in range(4):
        c.drawPath(OV(-58, -340 + k * 48, 11, 11), skia.Paint(AntiAlias=True, Color=C((255, 214, 60))))
    for i in range(11):
        an = math.pi * (.12 + i * .076)
        x, y = 88 * math.cos(an), -392 + 62 * math.sin(an)
        shaded(c, OV(x, y, 14, 14), (252, 246, 255), 4, 1)
    star(c, 74, -320, 26, NEON[2])
    for sx in (-1, 1):
        raise_ = trophy if sx > 0 else 0
        c.save()
        c.translate(sx * 142, -368)
        c.rotate(sx * (34 - 200 * raise_))
        shaded(c, RR(-40, 0, 80, 174, 34), LAV, 9)
        shaded(c, RR(-46, 142, 92, 26, 12), sh(LAV, .8), 6, .5)
        shaded(c, RR(-34, 160, 68, 58, 26), (255, 214, 182), 8, .8)
        if raise_ > .6:
            c.translate(0, 216)
            c.rotate(sx * 200 * raise_ - sx * 34)
            trophy_draw(c, t)
        c.restore()
    controller(c, t, -6 + 80 * trophy, -212, 1.0)
    c.save()
    c.translate(0, -40)
    c.rotate(math.sin(t * 5) * 1.4)
    c.translate(0, 40)
    gran_head(c, wink, glint, False, 1, True)
    c.restore()


def trophy_draw(c, t):
    c.save()
    c.translate(0, -180)
    soft(c, 0, -60, 170, 170, (255, 226, 120), 140, 46)
    for sx in (-1, 1):
        h = skia.Path()
        h.moveTo(sx * 74, -112)
        h.cubicTo(sx * 150, -128, sx * 136, -24, sx * 58, -24)
        stroke(c, h, 28)
        stroke(c, h, 15, (255, 196, 40))
    cup = skia.Path()
    cup.moveTo(-96, -156)
    cup.lineTo(96, -156)
    cup.cubicTo(92, -40, 46, 16, 24, 28)
    cup.lineTo(24, 76)
    cup.lineTo(70, 96)
    cup.lineTo(70, 126)
    cup.lineTo(-70, 126)
    cup.lineTo(-70, 96)
    cup.lineTo(-24, 76)
    cup.lineTo(-24, 28)
    cup.cubicTo(-46, 16, -92, -40, -96, -156)
    cup.close()
    shaded(c, cup, (255, 196, 40), 9, 1.3)
    star(c, 0, -76, 44, (255, 246, 190))
    c.restore()


def confetti(c, t, t0, n, seed, ox=0, oz=1200, clear=None):
    dt = t - t0
    if dt < 0:
        return
    r = random.Random(seed)
    items = []
    for i in range(n):
        an, sp = r.uniform(-math.pi, 0), r.uniform(700, 2900)
        vx, vy, vz = math.cos(an) * sp * .75, math.sin(an) * sp, r.uniform(-1500, 300)
        x = ox + r.uniform(-900, 900) + vx * dt * math.exp(-dt * .8)
        y = 400 + vy * dt * math.exp(-dt * 1.1) + 460 * dt * dt
        z = oz + vz * dt * math.exp(-dt * .8)
        items.append((z, x, y, r.uniform(0, 6.28), r.choice(NEON + PAL), r.uniform(16, 38)))
    items.sort(key=lambda a: -a[0])
    for z, x, y, ph, col, sz in items:
        d = z - V.z
        if d < 300:
            continue
        s = min(1.5, 900 / d)
        sx, sy = 540 + (x - V.x) * 900 / d, 960 + (y - V.y) * 900 / d
        if clear and ((sx - clear[0]) / clear[2]) ** 2 + ((sy - clear[1]) / clear[3]) ** 2 < 1:
            continue
        if -80 < sx < 1160 and -80 < sy < 2000:
            c.save()
            c.translate(sx, sy)
            c.rotate(ph * 57 + t * 170 + V.roll)
            k = abs(math.cos(t * 7 + ph)) * .86 + .14
            w, h = sz * s, sz * .62 * s * k
            c.drawPath(RR(-w, -h, w * 2, h * 2, min(w, h) * .4), skia.Paint(AntiAlias=True, Shader=lin(0, -h, 0, h, [sh(col, 1.25), sh(col, .72)])))
            c.restore()


def pyro(c, t, t0, dur=.55):
    dt = t - t0
    if not 0 <= dt < dur:
        return
    k = math.sin(dt / dur * math.pi)
    for sx in (-1, 1):
        for j, x in enumerate((sx * 980, sx * 700)):
            h = 880 * k * (1 + .1 * math.sin(t * 50 + j))
            c.drawPath(RR(x - 64, 330 - h, 128, h + 30, 64), skia.Paint(AntiAlias=True, Shader=lin(0, 330 - h, 0, 340, [((255, 70, 40), 0), ((255, 150, 40), 230), ((255, 250, 210), 255)]), BlendMode=SCR))
            soft(c, x, 300, 180, 80, (255, 186, 60), 200 * k, 40)


def arena(c, t, board_k, slide, dim=0.0, spot=0.0, chair=None, extra=None):
    plane(c, 3400, lambda: backwall(c, t, board_k, slide), 200)
    haze(c, (120, 30, 190), 42)
    plane(c, 2720, lambda: crowd(c, t, 2, 6, 40, 98, 1.0, [(74, 34, 150), (104, 40, 170), (54, 34, 130), (132, 36, 150)], (255, 110, 220), 4400, 150), 200)
    haze(c, (150, 30, 180), 28)
    plane(c, 2200, lambda: beams(c, t, 7, 1 - .72 * dim), 480)
    plane(c, 1750, lambda: stageback(c, t), 200)
    plane(c, 1320, lambda: floor(c, t), 150)
    plane(c, 1200, lambda: (deck(c, t, spot), pyro(c, t, 3.02), pyro(c, t, 4.12, .62), spotlight(c, spot), chair() if chair else None, fog(c, t, .9)), 150)
    if extra:
        plane(c, 1040, extra, 150)
    if dim:
        c.drawRect(skia.Rect.MakeWH(W, H), skia.Paint(Color=C((8, 2, 34), 90 * dim)))
    if V.fg:
        plane(c, 560, lambda: crowd(c, t, 3, 2, 640, 170, 2.0, [(26, 14, 70), (38, 16, 90), (30, 12, 80)], (70, 30, 120), 2300, 118, 0), 130)
        plane(c, 250, lambda: crowd(c, t, 8, 1, 720, 0, 3.1, [(14, 8, 46), (20, 8, 56)], (40, 30, 90), 1800, 136, 0), 130)


def s1(c, t, u):
    e = u * u * (3 - 2 * u)
    V.x, V.y, V.z, V.roll, V.f, V.ap, V.fg = -80 + 90 * e, 110 - 190 * e, -360 + 470 * e, -2.5 + 2 * e, 1500, 3.2, True
    arena(c, t, 0, 1)
    confetti(c, t + 2.2, 0, 120, 6)


def s2(c, t, u):
    V.x, V.y, V.z, V.roll, V.f, V.ap, V.fg = -70 + 120 * u, -900 - 40 * u, 2070 + 80 * u, -3 + 5 * u, 1270, 10, False
    k = clamp((t - 1.18) / .24)
    arena(c, t, k, clamp(u * 1.9))


def s3(c, t, u):
    V.x, V.y, V.z, V.roll, V.f, V.ap, V.fg = 90 - 80 * u, 60 + 30 * u, 420 + 60 * u, 0, 760, 7 * sm(.1, .4, u), False
    sp = sm(.26, .34, u)
    arena(c, t, 1, 1, sp, sp, lambda: (c.save(), c.translate(0, 420), c.scale(1.2, 1.2), gran_back(c, t), c.restore()))
    c.saveLayer(None, skia.Paint(ImageFilter=skia.ImageFilters.Blur(2 + 3 * sp, 2 + 3 * sp), ColorFilter=skia.ColorFilters.Matrix([.86, 0, 0, 0, 0, 0, .78, 0, 0, 0, 0, 0, 1.0, 0, 0, 0, 0, 0, 1, 0])))
    c.save()
    c.translate(230 - 70 * u + math.sin(t * 2.4) * 8, 1570)
    c.scale(1.2, 1.2)
    lucii_back(c, tilt=-5 + 10 * sm(.15, .45, u))
    c.restore()
    c.restore()


def s4(c, t, u):
    V.x, V.y, V.z, V.roll, V.f, V.ap, V.fg = -80 + 150 * u, 170 - 90 * u, 590 + 90 * u, 4 - 6 * u, 560, 6, False
    p = clamp((t - 2.82) / .22)
    kx = max(.03, abs(math.cos(math.pi * p)))

    def chair():
        c.save()
        c.translate(0, 420)
        c.concat(skia.Matrix.MakeAll(1, 0, 0, 0, 1, 0, 0, -.00026, 1))
        c.scale(1.26 * kx, 1.26)
        if p < .5:
            gran_back(c, t)
        else:
            gran_front(c, t, 0, clamp((t - 3.1) / .28) if t > 3.1 else -1)
        c.restore()
        if 0 < p < 1:
            for r, col in ((420, NEON[1]), (520, NEON[0]), (620, NEON[2])):
                q = skia.Path()
                q.addArc(skia.Rect.MakeLTRB(-r, 60, r, 300), 20 + t * 900, 130)
                neon(c, q, col, 8)

    on = sm(2.98, 3.08, t)
    arena(c, t, 1, 1, 1 - on, 1, chair)
    confetti(c, t, 3.0, 300, 11, clear=(540, 760, 400, 620))
    if 3.0 <= t < 3.07:
        c.drawRect(skia.Rect.MakeWH(W, H), skia.Paint(Color=C((255, 255, 255), 170)))


def s5(c, t, u):
    V.x, V.y, V.z, V.roll, V.f, V.ap, V.fg = 60 - 120 * u, -140, 400, 0, 300, 9, False
    arena(c, t, 1, 1)
    confetti(c, t, 3.0, 150, 11)
    z = 3.05 + .6 * u
    c.save()
    c.translate(540 + 26 * (u - .5), 960)
    c.scale(z, z)
    c.translate(0, 478)
    c.rotate(-3 + 6 * u)
    shaded(c, RR(-190, -360, 380, 330, 90), (176, 124, 255), 10)
    wink = 1 if .58 < u < .84 else 0
    gran_head(c, wink, clamp((u - .2) / .34) if u > .2 else -1, True, 1, True)
    if .58 < u:
        k = back((u - .58) / .16)
        star(c, 124, -528, 20 * k * (1 + .1 * math.sin(t * 30)), (255, 246, 190))
    c.restore()


def s6(c, t, u):
    e = 1 - (1 - u) ** 2
    V.x, V.y, V.z, V.roll, V.f, V.ap, V.fg = 60 - 40 * e, -60 + 80 * e, 420 - 330 * e, -4 + 3 * e, 1100, 3.5, True
    tr = back(clamp((t - 4.14) / .22))

    def chair():
        c.save()
        c.translate(110, 420)
        c.scale(1.2, 1.2)
        gran_front(c, t, 0, -1, tr)
        c.restore()

    def luc():
        c.save()
        c.translate(-400 + math.sin(t * 60) * 3, 520)
        c.scale(.84, .84)
        soft(c, 0, 8, 150, 26, (10, 0, 40), 160, 16)
        lucii(c, look=(.7, -.15), scared=1, up=130 + math.sin(t * 26) * 10, mouth=1, shrink=.72, tilt=3)
        c.restore()

    arena(c, t, 1, 1, 0, .55, chair, luc)
    confetti(c, t, 3.0, 170, 11, clear=(640, 800, 300, 420))
    confetti(c, t, 4.14, 240, 15, 0, 900, clear=(640, 800, 300, 420))
    if 4.14 <= t < 4.19:
        c.drawRect(skia.Rect.MakeWH(W, H), skia.Paint(Color=C((255, 255, 255), 120)))


def scene(c, t):
    if t < .86:
        s1(c, t, t / .86)
    elif t < 1.84:
        s2(c, t, (t - .86) / .98)
    elif t < 2.75:
        s3(c, t, (t - 1.84) / .91)
    elif t < 3.5:
        s4(c, t, (t - 2.75) / .75)
    elif t < 4.1:
        s5(c, t, (t - 3.5) / .6)
    else:
        s6(c, t, (t - 4.1) / .9)
    c.drawRect(skia.Rect.MakeWH(W, H), skia.Paint(Shader=rad(540, 900, 1260, [((0, 0, 0), 0), ((0, 0, 0), 0), ((12, 0, 44), 150)], [0, .6, 1])))
    for b in (.86, 1.84, 2.75, 3.5, 4.1):
        if b <= t < b + .03:
            c.drawRect(skia.Rect.MakeWH(W, H), skia.Paint(Color=C((255, 255, 255), 80)))


base.WORDS = [('WHAT IF', .05, .41, WHT, -2), ('YOUR GRANDMA', .41, .86, PNK, 2), ('WAS THE', .86, 1.18, WHT, -3), ('TOP', 1.18, 1.44, YEL, 3), ('PLAYER', 1.44, 1.84, YEL, -2),
              ('ON ROBLOX', 1.84, 2.72, WHT, 2), ('SHE HAS', 2.9, 3.19, WHT, -3), ('NEVER', 3.19, 3.49, CYN, 3), ('LOST.', 3.49, 5.1, YEL, -3)]
base.scene = scene
base.chat = lambda c, t: None


def frame(i):
    return E.render(i / FPS).toarray(colorType=skia.kRGBA_8888_ColorType).tobytes()


def main():
    only = [float(a) for a in sys.argv[1:]]
    if only:
        from PIL import Image
        ims = [Image.fromarray(E.render(tt).toarray(colorType=skia.kRGBA_8888_ColorType)).convert('RGB').resize((400, 711), Image.LANCZOS) for tt in only]
        w, h = ims[0].size
        s = Image.new('RGB', (w * len(ims), h))
        for i, x in enumerate(ims):
            s.paste(x, (i * w, 0))
        s.save('sheet.png')
        return
    n = int(FPS * DUR)
    p = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', f'{OW}x{OH}', '-r', str(FPS),
                          '-i', '-', '-c:v', 'libx264', '-crf', '15', '-preset', 'medium', '-pix_fmt', 'yuv420p', 'video.mp4'], stdin=subprocess.PIPE)
    with Pool(10) as pool:
        for i, b in enumerate(pool.imap(frame, range(n), chunksize=2)):
            p.stdin.write(b)
            if i % 60 == 0:
                print(i, flush=True)
    p.stdin.close()
    p.wait()


if __name__ == '__main__':
    main()
