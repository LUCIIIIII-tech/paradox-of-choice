# Lucii Roblox clip 005: "Someone Joined". Original 2D vector scene, smooth gradient shading, 60fps.
# Characters, town, shots and graphics are original to this channel.
import math, random, subprocess, sys
from multiprocessing import Pool
import skia

W, H, FPS, DUR = 1080, 1920, 60, 5.0
OUT = (36, 20, 48)
SKIN, HOOD, PANT, HAIR = (255, 204, 160), (28, 212, 176), (86, 66, 200), (150, 70, 238)
PAL = [(255, 104, 112), (255, 196, 60), (56, 210, 170), (84, 160, 255), (255, 122, 192), (164, 112, 252), (255, 150, 70)]
FONTS = {}


def C(c, a=255):
    return skia.Color(int(c[0]), int(c[1]), int(c[2]), int(a))


def sh(c, k):
    return tuple(max(0, min(255, x * k)) for x in c)


def mix(a, b, k):
    return tuple(x + (y - x) * k for x, y in zip(a, b))


def clamp(v, a=0.0, b=1.0):
    return max(a, min(b, v))


def sm(a, b, x):
    v = clamp((x - a) / (b - a))
    return v * v * (3 - 2 * v)


def back(v):
    v = clamp(v)
    return 1 + 2.9 * (v - 1) ** 3 + 1.9 * (v - 1) ** 2


def lin(x0, y0, x1, y1, cols, pos=None):
    return skia.GradientShader.MakeLinear([skia.Point(x0, y0), skia.Point(x1, y1)], [C(*c) if isinstance(c[0], tuple) else C(c) for c in cols], pos)


def rad(x, y, r, cols, pos=None):
    return skia.GradientShader.MakeRadial(skia.Point(x, y), r, [C(*c) if isinstance(c[0], tuple) else C(c) for c in cols], pos)


def RR(x, y, w, h, r):
    p = skia.Path()
    p.addRoundRect(skia.Rect.MakeXYWH(x, y, w, h), r, r)
    return p


def OV(x, y, rx, ry):
    p = skia.Path()
    p.addOval(skia.Rect.MakeLTRB(x - rx, y - ry, x + rx, y + ry))
    return p


def PG(pts):
    p = skia.Path()
    p.moveTo(*pts[0])
    for q in pts[1:]:
        p.lineTo(*q)
    p.close()
    return p


def soft(c, x, y, rx, ry, col, a, blur):
    c.drawPath(OV(x, y, rx, ry), skia.Paint(AntiAlias=True, Color=C(col, a), MaskFilter=skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, blur)))


def stroke(c, path, w=9, col=OUT, a=255):
    c.drawPath(path, skia.Paint(AntiAlias=True, Style=skia.Paint.kStroke_Style, StrokeWidth=w, StrokeJoin=skia.Paint.kRound_Join,
                                StrokeCap=skia.Paint.kRound_Cap, Color=C(col, a)))


def shaded(c, path, base, ow=9, hi=1.0, oc=OUT):
    """Gradient body, soft core shadow, soft highlight, then the dark outline."""
    b = path.getBounds()
    x, y, w, h = b.left(), b.top(), b.width(), b.height()
    m = max(4, min(w, h))
    c.save()
    c.clipPath(path, skia.ClipOp.kIntersect, True)
    c.drawPath(path, skia.Paint(AntiAlias=True, Shader=lin(x, y, x + w * .8, y + h, [sh(base, 1.2), base, sh(base, .74)], [0, .48, 1])))
    soft(c, x + w * 1.02, y + h * .98, w * .62, h * .55, sh(base, .42), 150, m * .22)
    soft(c, x + w * .3, y + h * .17, w * .3, h * .13, (255, 255, 255), 120 * hi, m * .1)
    c.restore()
    if ow:
        stroke(c, path, ow, oc)


def limb(c, px, py, ang, w, l, col, end=None, r=None):
    c.save()
    c.translate(px, py)
    c.rotate(ang)
    shaded(c, RR(-w / 2, 0, w, l, r or w * .42), col)
    if end:
        shaded(c, RR(-w / 2 - 2, l - w * .42, w + 4, w * .8, w * .38), end)
    c.restore()


def heart(c, x, y, s):
    p = skia.Path()
    p.moveTo(x, y + 26 * s)
    p.cubicTo(x - 46 * s, y - 6 * s, x - 26 * s, y - 34 * s, x, y - 12 * s)
    p.cubicTo(x + 26 * s, y - 34 * s, x + 46 * s, y - 6 * s, x, y + 26 * s)
    p.close()
    shaded(c, p, (255, 74, 138), 5)


def star(c, x, y, R, col=(255, 214, 60)):
    pts = []
    for i in range(10):
        r = R if i % 2 == 0 else R * .48
        a = -math.pi / 2 + i * math.pi / 5
        pts.append((x + r * math.cos(a), y + r * math.sin(a)))
    shaded(c, PG(pts), col, 6)


def hair_path():
    p = skia.Path()
    p.moveTo(-146, -468)
    p.cubicTo(-176, -622, -112, -694, 0, -694)
    p.cubicTo(112, -694, 176, -622, 146, -468)
    p.cubicTo(136, -440, 112, -442, 106, -470)
    p.cubicTo(104, -520, 98, -556, 82, -578)
    p.quadTo(52, -538, 32, -584)
    p.quadTo(0, -532, -30, -588)
    p.quadTo(-66, -528, -94, -574)
    p.cubicTo(-106, -540, -108, -500, -108, -470)
    p.cubicTo(-114, -442, -138, -440, -146, -468)
    p.close()
    return p


def face(c, look, scared, blink, mouth, shrink, reflect):
    lx, ly = look
    for sx in (-1, 1):
        ex, ey = sx * 60, -528
        rx, ry = 37 + 8 * scared, 46 + 9 * scared
        if blink:
            stroke(c, PG([(ex - rx, ey + 4), (ex + rx, ey + 4)]), 9)
            continue
        e = OV(ex, ey, rx, ry)
        c.drawPath(e, skia.Paint(AntiAlias=True, Shader=lin(ex, ey - ry, ex, ey + ry, [(226, 232, 250), (255, 255, 255)])))
        c.save()
        c.clipPath(e, skia.ClipOp.kIntersect, True)
        ir = 30 * shrink
        # Small values are fractions of the eye, larger ones are pixels. Either way the pupil stays inside.
        ix = ex + max(-16, min(16, lx * 12 if abs(lx) <= 1.5 else lx))
        iy = ey + max(-16, min(16, ly * 12 if abs(ly) <= 1.5 else ly))
        c.drawPath(OV(ix, iy, ir, ir * 1.2), skia.Paint(AntiAlias=True, Shader=rad(ix, iy + ir * .4, ir * 1.3, [(120, 220, 250), (70, 92, 220), (34, 26, 96)], [0, .55, 1])))
        c.drawPath(OV(ix, iy, ir * .55, ir * .68), skia.Paint(AntiAlias=True, Color=C((16, 10, 34))))
        if reflect:
            soft(c, ix, iy + 2, ir * .5, ir * .5, (255, 30, 60), 230 * reflect, 5)
        c.drawPath(OV(ix + ir * .36, iy - ir * .48, ir * .3, ir * .34), skia.Paint(AntiAlias=True, Color=C((255, 255, 255))))
        c.drawPath(OV(ix - ir * .32, iy + ir * .46, ir * .15, ir * .16), skia.Paint(AntiAlias=True, Color=C((255, 255, 255), 210)))
        c.restore()
        stroke(c, e, 7)
        by = ey - ry - 16 - 12 * scared
        b = skia.Path()
        b.moveTo(ex - 28, by + 5 - sx * 9 * scared)
        b.quadTo(ex, by - 8, ex + 28, by + 5 + sx * 9 * scared)
        stroke(c, b, 8)
    for sx in (-1, 1):
        soft(c, sx * 92, -470, 30, 15, (255, 104, 120), 150, 9)
    if mouth > .25:
        m = OV(0, -452, 15 + 9 * mouth, 9 + 22 * mouth)
        c.drawPath(m, skia.Paint(AntiAlias=True, Shader=lin(0, -480, 0, -424, [(120, 22, 56), (214, 60, 90)])))
        stroke(c, m, 6)
    else:
        q = skia.Path()
        q.moveTo(-20, -456)
        q.quadTo(0, -438, 20, -456)
        stroke(c, q, 7)


def lucii(c, ph=0.0, walk=0.0, look=(0, 0), scared=0.0, blink=False, up=0.0, mouth=0.0, shrink=1.0, reflect=0.0, tilt=0.0, only_head=False):
    if not only_head:
        for sx, off in ((-1, 0), (1, math.pi)):
            lift = max(0, math.sin(ph + off)) * walk
            sw = math.cos(ph + off) * 7 * walk
            c.save()
            c.translate(sx * 44, -196)
            c.rotate(sw + sx * -4 * scared)
            shaded(c, RR(-40, 0, 80, 172 - 44 * lift, 28), PANT)
            shaded(c, RR(-46, 150 - 44 * lift, 96, 48, 22), (250, 250, 255))
            shaded(c, RR(-44, 178 - 44 * lift, 92, 16, 8), (255, 82, 120), 5)
            c.restore()
        bob = abs(math.sin(ph)) * 7 * walk
        c.translate(0, -bob)
    if not only_head:
        limb(c, -116, -396, 4 + up, 68, 186, HOOD, SKIN)
        limb(c, 116, -396, -4 - up, 68, 186, HOOD, SKIN)
        body = RR(-98, -420, 196, 236, 46)
        shaded(c, body, HOOD)
        pk = RR(-62, -282, 124, 70, 24)
        shaded(c, pk, sh(HOOD, .86), 6, .4)
        heart(c, 0, -340, 1.05)
        for sx in (-1, 1):
            d = skia.Path()
            d.moveTo(sx * 18, -412)
            d.lineTo(sx * 20, -374)
            stroke(c, d, 7, (250, 250, 255))
    c.save()
    c.translate(0, -420)
    c.rotate(tilt)
    c.translate(0, 420)
    shaded(c, RR(-146, -650, 292, 250, 92), sh(HAIR, .74))
    shaded(c, RR(-128, -646, 256, 232, 86), SKIN, 9, .5)
    face(c, look, scared, blink, mouth, shrink, reflect)
    hp = hair_path()
    shaded(c, hp, HAIR)
    c.save()
    c.clipPath(hp, skia.ClipOp.kIntersect, True)
    a = skia.Path()
    a.moveTo(-104, -618)
    a.quadTo(-20, -672, 84, -632)
    stroke(c, a, 15, (214, 164, 255), 190)
    c.restore()
    star(c, 104, -610, 31)
    c.restore()


def lucii_back(c, ph=0.0, tilt=0.0):
    shaded(c, RR(-250, -270, 500, 620, 140), HOOD)
    shaded(c, RR(-152, -292, 304, 120, 60), sh(HOOD, .84), 8, .5)
    c.save()
    c.rotate(tilt)
    p = skia.Path()
    p.moveTo(-250, -210)
    p.cubicTo(-300, -520, -170, -660, 0, -660)
    p.cubicTo(170, -660, 300, -520, 250, -210)
    p.cubicTo(236, -160, 120, -140, 0, -140)
    p.cubicTo(-120, -140, -236, -160, -250, -210)
    p.close()
    shaded(c, p, HAIR)
    c.save()
    c.clipPath(p, skia.ClipOp.kIntersect, True)
    for k, a in ((.0, 180), (70, 120)):
        q = skia.Path()
        q.moveTo(-190, -440 + k)
        q.quadTo(-20, -560 + k, 170, -470 + k)
        stroke(c, q, 22, (214, 164, 255), a)
    c.restore()
    star(c, 188, -500, 50)
    c.restore()


def guest(c, eyes=1.0, ph=0.0, walk=0.0, backview=False, glow=1.0):
    body, rim = (32, 26, 62), (150, 80, 255)
    for sx, off in ((-1, 0), (1, math.pi)):
        lift = max(0, math.sin(ph + off)) * walk
        shaded(c, RR(sx * 46 - 40, -210, 80, 210 - 40 * lift, 26), body, 8, .25, rim)
    limb_c = lambda s: (c.save(), c.translate(s * 122, -470), c.rotate(-s * 3), shaded(c, RR(-34, 0, 68, 280, 28), body, 8, .25, rim), c.restore())
    limb_c(-1)
    limb_c(1)
    shaded(c, RR(-100, -500, 200, 300, 42), body, 8, .25, rim)
    shaded(c, RR(-124, -734, 248, 226, 74), sh(body, .84), 8, .25, rim)
    if not backview:
        for sx in (-1, 1):
            soft(c, sx * 52, -616, 40, 36, (255, 20, 50), 170 * eyes * glow, 18)
            c.drawPath(OV(sx * 52, -616, 21, 27 * eyes + .1), skia.Paint(AntiAlias=True, Shader=rad(sx * 52, -616, 27, [(255, 255, 230), (255, 60, 70), (210, 0, 40)], [0, .4, 1])))


def glitched(c, fn, amount, seed, top, bot, n=7):
    r = random.Random(seed)
    if amount <= 0:
        fn()
        return
    ys = sorted(r.uniform(top, bot) for _ in range(n - 1))
    ys = [top] + ys + [bot]
    for a, b in zip(ys, ys[1:]):
        c.save()
        c.clipRect(skia.Rect.MakeLTRB(-3000, a, 3000, b))
        c.translate(r.uniform(-1, 1) * amount, 0)
        fn()
        c.restore()


def cloud(c, x, y, s, a=255):
    p = skia.Path()
    for ox, oy, rx, ry in [(0, 0, 150, 58), (-90, -8, 76, 52), (84, -14, 88, 60), (-14, -56, 88, 68), (54, -44, 58, 46)]:
        p.addOval(skia.Rect.MakeLTRB(x + (ox - rx) * s, y + (oy - ry) * s, x + (ox + rx) * s, y + (oy + ry) * s))
    c.save()
    c.clipPath(p, skia.ClipOp.kIntersect, True)
    c.drawRect(skia.Rect.MakeLTRB(x - 300 * s, y - 180 * s, x + 300 * s, y + 90 * s),
               skia.Paint(Shader=lin(x, y - 120 * s, x, y + 64 * s, [((255, 255, 255), a), ((255, 248, 250), a), ((190, 200, 250), a)], [0, .55, 1])))
    c.restore()


def sky(c, top=(28, 104, 250), mid=(96, 196, 255), low=(255, 232, 186), horizon=.62):
    c.drawRect(skia.Rect.MakeWH(W, H), skia.Paint(Shader=lin(0, -200, 0, H * horizon, [top, mid, low], [0, .62, 1])))


def tree(c, x, y, s, col=(66, 204, 120)):
    shaded(c, RR(x - 16 * s, y - 120 * s, 32 * s, 120 * s, 12 * s), (150, 96, 74), 6 * s)
    p = skia.Path()
    for ox, oy, r in [(0, -190, 86), (-58, -146, 62), (58, -146, 62)]:
        p.addOval(skia.Rect.MakeLTRB(x + (ox - r) * s, y + (oy - r) * s, x + (ox + r) * s, y + (oy + r) * s))
    shaded(c, p, col, 0)
    for ox, oy, r in [(0, -190, 86), (-58, -146, 62), (58, -146, 62)]:
        pass
    stroke(c, p, 7 * s)


def ferris(c, x, y, r, t):
    w = OV(x, y, r, r)
    stroke(c, w, r * .05, (255, 255, 255), 230)
    for i in range(10):
        a = t * .35 + i * math.pi / 5
        px, py = x + r * math.cos(a), y + r * math.sin(a)
        d = skia.Path()
        d.moveTo(x, y)
        d.lineTo(px, py)
        stroke(c, d, r * .018, (255, 255, 255), 200)
        shaded(c, RR(px - r * .09, py - r * .02, r * .18, r * .16, r * .05), PAL[i % 7], r * .018)
    d = PG([(x - r * .7, y + r * 1.32), (x, y), (x + r * .7, y + r * 1.32), (x + r * .56, y + r * 1.32), (x, y + r * .22), (x - r * .56, y + r * 1.32)])
    shaded(c, d, (250, 250, 255), r * .015)


def street(c, vpx, vpy, zoom=1.0, z=0.0, t=0.0, lamps=1.0, redk=0.0):
    sky(c, mix((28, 104, 250), (70, 8, 60), redk), mix((96, 196, 255), (190, 26, 70), redk), mix((255, 232, 186), (255, 120, 80), redk), .56)
    soft(c, vpx, vpy - 120 * zoom, 300, 300, mix((255, 244, 200), (255, 90, 70), redk), 220, 90)
    cloud(c, 170 - t * 14, 330, 1.1)
    cloud(c, 860 - t * 20, 200, .8)
    cloud(c, 640 - t * 9, 560, .62, 230)
    ferris(c, vpx + 230 * zoom, vpy - 250 * zoom, 190 * zoom, t)
    for ox, r, col in ((-340, 300, (118, 220, 170)), (150, 340, (86, 200, 150)), (520, 280, (110, 214, 160))):
        p = OV(vpx + ox * zoom, vpy + 90 * zoom, r * 1.6 * zoom, r * .55 * zoom)
        c.drawPath(p, skia.Paint(AntiAlias=True, Shader=lin(0, vpy - 100 * zoom, 0, vpy + 80 * zoom, [col, sh(col, .78)])))
    c.drawRect(skia.Rect.MakeLTRB(-400, vpy, W + 400, H + 400), skia.Paint(Shader=lin(0, vpy, 0, H, [(255, 214, 160), (255, 176, 130), (236, 130, 120)])))

    def Pt(side, d, lx, ly):
        return vpx + side * lx * zoom / d, vpy + ly * zoom / d

    road = PG([(vpx - 2, vpy), (vpx + 2, vpy), Pt(1, .12, 300, 620), Pt(-1, .12, 300, 620)])
    c.drawPath(road, skia.Paint(AntiAlias=True, Shader=lin(0, vpy, 0, H, [(150, 136, 224), (96, 84, 190), (66, 54, 150)])))
    for k in range(16):
        d0 = 9 - ((k * .6 + z * 1.0) % 9.6)
        if d0 > .22:
            q = PG([Pt(1, d0, 14, 620), Pt(1, d0 + .3, 14, 620), Pt(-1, d0 + .3, 14, 620), Pt(-1, d0, 14, 620)])
            c.drawPath(q, skia.Paint(AntiAlias=True, Color=C((255, 226, 120))))

    for i in range(9, -1, -1):
        d = i + .55 - z
        if d <= .16:
            continue
        for side in (-1, 1):
            col = PAL[(i * 2 + (side > 0) * 3) % 7]
            a, b = Pt(side, d, 380, -780), Pt(side, d + 1, 380, -780)
            e, f = Pt(side, d + 1, 380, 620), Pt(side, d, 380, 620)
            wall = PG([a, b, e, f])
            c.drawPath(wall, skia.Paint(AntiAlias=True, Shader=lin(a[0], 0, b[0], 0, [sh(col, .78), sh(col, 1.02)])))
            stroke(c, wall, max(2, 9 / d))
            for u in (.14, .56):
                for v in (-620, -300):
                    w4 = [Pt(side, d + u, 380, v), Pt(side, d + u + .27, 380, v), Pt(side, d + u + .27, 380, v + 220), Pt(side, d + u, 380, v + 220)]
                    wp = PG(w4)
                    lit = (255, 238, 150) if (i + int(u * 9) + v) % 3 else (150, 220, 255)
                    c.drawPath(wp, skia.Paint(AntiAlias=True, Shader=lin(w4[0][0], w4[0][1], w4[2][0], w4[2][1], [sh(lit, 1.05), sh(lit, .76)])))
                    stroke(c, wp, max(1.5, 6 / d))
            aw = [Pt(side, d + .08, 380, 200), Pt(side, d + .92, 380, 200), Pt(side, d + .92, 340, 310), Pt(side, d + .08, 340, 310)]
            shaded(c, PG(aw), PAL[(i + 4) % 7], max(1.5, 6 / d))
            n = Pt(side, d, 380, -780)
            m = Pt(side, d, 2400, 620)
            front = RR(min(n[0], m[0]), n[1], abs(m[0] - n[0]), m[1] - n[1], 26 / d)
            shaded(c, front, sh(col, 1.05), max(2, 9 / d))
            for lx, ly in ((560, -560), (820, -560), (560, -180), (820, -180)):
                q = Pt(side, d, lx, ly)
                s = zoom / d
                x0 = q[0] - (0 if side > 0 else 170 * s)
                wn = RR(x0, q[1], 170 * s, 230 * s, 34 * s)
                c.drawPath(wn, skia.Paint(AntiAlias=True, Shader=lin(x0, q[1], x0 + 170 * s, q[1] + 230 * s, [(255, 246, 170), (255, 186, 90)])))
                stroke(c, wn, max(1.5, 7 / d))
        for side in (-1, 1):
            s = zoom / d
            bx, by = Pt(side, d, 340, 620)
            if i % 2:
                tree(c, bx, by, s * 1.25, PAL[2] if i % 4 == 1 else (92, 210, 110))
            else:
                shaded(c, RR(bx - 9 * s, by - 500 * s, 18 * s, 500 * s, 8 * s), (120, 96, 220), 5 * s)
                soft(c, bx, by - 520 * s, 70 * s, 70 * s, (255, 220, 120), 190 * lamps, 26 * s)
                shaded(c, OV(bx, by - 520 * s, 32 * s, 32 * s), mix((90, 70, 120), (255, 240, 170), lamps), 5 * s, 1)


def ground_at(vpy, d, zoom=1.0):
    return vpy + 620 * zoom / d


def house(c, x, y, w, h, col, roof):
    soft(c, x + w * .62, y + h + 8, w * .7, 26, (30, 70, 60), 120, 14)
    shaded(c, RR(x, y, w, h, 22), col, 7)
    p = skia.Path()
    p.moveTo(x - 20, y + 24)
    p.quadTo(x + w / 2, y - h * .9, x + w + 20, y + 24)
    p.close()
    shaded(c, p, roof, 7)
    shaded(c, RR(x + w * .38, y + h * .46, w * .25, h * .54, 14), sh(roof, .8), 5)
    for k in (.12, .7):
        shaded(c, RR(x + w * k, y + h * .22, w * .19, h * .24, 8), (255, 236, 150), 4)


def aerial(c, t, u):
    sky(c)
    c.save()
    c.translate(540, 1000)
    c.concat(skia.Matrix.MakeAll(1, 0, 0, 0, 1, 0, 0, -.00032, 1))
    c.rotate(-5 + 7 * u)
    z = .74 + .34 * u
    c.scale(z, z)
    c.translate(-540, -1000)
    c.drawRect(skia.Rect.MakeLTRB(-1600, -1000, 2700, 3400), skia.Paint(Shader=lin(0, -300, 0, 2200, [(160, 240, 130), (92, 214, 120), (46, 170, 120)])))
    rr = random.Random(3)
    for i in range(70):
        x, y = rr.uniform(-900, 1900), rr.uniform(-500, 2300)
        soft(c, x, y, rr.uniform(70, 170), rr.uniform(30, 60), (214, 255, 150), 60, 26)
    for pth, wd in ((((-500, 1720), (300, 1490), (540, 1100)), 150), (((1700, 300), (900, 560), (540, 1100)), 130), (((-300, 240), (250, 660), (540, 1100)), 120)):
        p = skia.Path()
        p.moveTo(*pth[0])
        p.quadTo(*pth[1], *pth[2])
        stroke(c, p, wd + 18, OUT)
        stroke(c, p, wd, (255, 226, 170))
    for r, col in ((470, (255, 214, 160)), (390, (255, 138, 170)), (300, (255, 226, 190)), (200, (120, 170, 255))):
        shaded(c, OV(540, 1100, r * 1.14, r * .84), col, 9, .4)
    shaded(c, OV(540, 1100, 96, 66), (240, 244, 255), 8)
    shaded(c, OV(540, 1094, 66, 42), (66, 186, 255), 6, 1.3)
    wave = 1 + .08 * math.sin(t * 8)
    soft(c, 540, 1058, 22, 48 * wave, (255, 255, 255), 230, 8)
    hs = [(-80, 200, 230, 180), (260, 90, 240, 190), (640, 90, 260, 190), (970, 230, 230, 180), (-160, 640, 230, 190), (1040, 680, 240, 190),
          (-200, 1120, 230, 190), (1120, 1120, 240, 190), (-80, 1640, 250, 200), (330, 1760, 260, 200), (760, 1720, 260, 200), (1090, 1580, 240, 190)]
    for i, (x, y, w, h) in enumerate(hs):
        house(c, x, y, w, h, PAL[(i * 3 + 1) % 7], PAL[(i * 3 + 4) % 7])
    for i in range(22):
        tree(c, rr.choice([rr.uniform(-500, 100), rr.uniform(1000, 1500)]), rr.uniform(0, 2200), rr.uniform(.8, 1.15), PAL[2] if i % 3 else (92, 214, 110))
    lx, ly = 540 + 150 - 120 * u, 1300 - 70 * u
    q = skia.Path()
    q.moveTo(lx, ly)
    q.lineTo(lx + 90, ly + 44)
    stroke(c, q, 34, (40, 26, 70), 90)
    c.save()
    c.translate(lx, ly)
    c.scale(.3, .3)
    lucii(c, t * 12, 1, (0, 0))
    c.restore()
    c.restore()
    c.saveLayer(None, skia.Paint(ImageFilter=skia.ImageFilters.Blur(14, 14)))
    cloud(c, 1320 - u * 520, 1880, 2.6, 245)
    cloud(c, -280 + u * 720, 170, 2.5, 225)
    c.restore()


def looking_up(c, t, u):
    sky(c, (18, 84, 240), (70, 170, 255), (190, 236, 255), .95)
    soft(c, 880, 280, 300, 300, (255, 250, 210), 240, 80)
    cloud(c, 230 + u * 40, 330, 1.25)
    cloud(c, 830 - u * 30, 620, .9)
    vx, vy = 540, -560
    for i, (side, off, col) in enumerate(((-1, 0, PAL[4]), (1, 0, PAL[3]), (-1, 330, PAL[1]), (1, 330, PAL[0]))):
        e = -180 - off if side < 0 else W + 180 + off
        ix = 240 + off * .1 if side < 0 else W - 240 - off * .1
        a, b = (ix, H + 200), (e, H + 200)
        k = .63
        p = [a, b, (b[0] + (vx - b[0]) * k, b[1] + (vy - b[1]) * k), (a[0] + (vx - a[0]) * k, a[1] + (vy - a[1]) * k)]
        shaded(c, PG(p), col, 10)
        for r in range(5):
            f0, f1 = .08 + r * .11, .15 + r * .11
            for q0, q1 in ((.2, .44), (.58, .82)):
                def pt(q, f):
                    x = a[0] + (b[0] - a[0]) * q
                    return x + (vx - x) * f, a[1] + (vy - a[1]) * f
                w = PG([pt(q0, f0), pt(q1, f0), pt(q1, f1), pt(q0, f1)])
                c.drawPath(w, skia.Paint(AntiAlias=True, Shader=lin(0, 1500, 0, 300, [(255, 240, 150), (160, 224, 255)])))
                stroke(c, w, 6)
    c.drawPath(OV(540, 2010, 860, 310), skia.Paint(AntiAlias=True, Shader=lin(0, 1700, 0, 1920, [(255, 214, 160), (236, 140, 120)])))
    stroke(c, OV(540, 2010, 860, 310), 10)
    c.save()
    c.translate(540 + math.sin(t * 3) * 10, 1790)
    c.concat(skia.Matrix.MakeAll(1, 0, 0, 0, 1, 0, 0, -.00034, 1))
    s = 2.2 + .22 * u
    c.scale(s, s)
    soft(c, 0, 8, 150, 26, (30, 16, 50), 130, 16)
    lucii(c, t * 9.4, 1, (.1 * math.sin(t * 3), -.42), .0, 3.05 < t < 1 or (1.54 < t < 1.6), tilt=math.sin(t * 9.4) * 2)
    c.restore()
    c.saveLayer(None, skia.Paint(ImageFilter=skia.ImageFilters.Blur(16, 16)))
    for x, y, r, col in ((60, 1800, 112, PAL[4]), (210, 1890, 84, PAL[1]), (1010, 1820, 118, PAL[0]), (850, 1910, 88, PAL[5])):
        for k in range(6):
            a = k * math.pi / 3
            shaded(c, OV(x + r * .62 * math.cos(a), y + r * .62 * math.sin(a), r * .55, r * .55), col, 0)
        shaded(c, OV(x, y, r * .36, r * .36), (255, 232, 110), 0)
    c.restore()


def chat(c, tl):
    k = back(tl / .16)
    if k <= .05:
        return
    c.save()
    c.translate(540, 306)
    c.scale(k, k)
    soft(c, 0, 16, 440, 76, (20, 10, 44), 120, 18)
    p = RR(-440, -78, 880, 156, 42)
    c.drawPath(p, skia.Paint(AntiAlias=True, Shader=lin(0, -78, 0, 78, [(255, 255, 255), (232, 234, 255)])))
    stroke(c, p, 9)
    shaded(c, OV(-364, 0, 48, 48), (46, 38, 96), 6, .4)
    for sx in (-1, 1):
        c.drawPath(OV(-364 + sx * 18, -2, 8, 11), skia.Paint(AntiAlias=True, Color=C((255, 40, 70))))
    text(c, 'Guest_0', 38, -294, -8, (232, 34, 74), 0, left=True)
    text(c, 'joined the game', 38, -294, 34, OUT, 0, left=True)
    c.restore()


def over_shoulder(c, t, tl):
    k = sm(.28, .46, tl)
    c.saveLayer(None, skia.Paint(ImageFilter=skia.ImageFilters.Blur(1 + 6 * (1 - k), 1 + 6 * (1 - k))))
    vpx, vpy = 660, 980
    street(c, vpx, vpy, 1.0, .16 * tl, t)
    if tl >= .4:
        d = 5.0
        s = 1 / d
        c.save()
        c.translate(vpx, ground_at(vpy, d))
        c.scale(s, s)
        gl = 90 * (1 - sm(.4, .58, tl))
        glitched(c, lambda: guest(c, sm(.6, .72, tl)), gl, int(t * 30), -760, 10)
        c.restore()
    c.restore()
    c.saveLayer(None, skia.Paint(ImageFilter=skia.ImageFilters.Blur(1 + 5 * k, 1 + 5 * k)))
    c.save()
    c.translate(290 + math.sin(t * 2.2) * 8, 1520 + math.sin(t * 7) * 6)
    c.scale(1.15, 1.15)
    lucii_back(c, tilt=-3 + 8 * sm(.3, .5, tl))
    c.restore()
    c.restore()
    if tl >= .4:
        chat(c, (tl - .4) * .9)


def pov(c, t, tl):
    n = lambda a: math.sin(t * 19 * a) + .6 * math.sin(t * 33 * a + 1)
    c.save()
    c.translate(540, 960)
    c.rotate(n(1) * 1.2)
    c.scale(1 + .08 * tl, 1 + .08 * tl)
    c.translate(-540 + n(.9) * 12, -960 + n(1.2) * 12)
    vpx, vpy = 540, 950
    street(c, vpx, vpy, 1.0, .3 + .4 * tl, t, 1 - .85 * sm(.2, .8, tl))
    d = 2.6 - .8 * tl
    s = 1 / d
    c.save()
    c.translate(vpx, ground_at(vpy, d))
    c.scale(s, s)
    guest(c, 1, t * 5, .5)
    c.restore()
    for sx in (-1, 1):
        c.save()
        c.translate(540 + sx * 360 + n(1.5) * 6, 2060 - 240 * sm(0, .3, tl))
        c.rotate(-sx * 16)
        c.scale(1.32, 1.32)
        shaded(c, RR(-96, -120, 192, 420, 64), HOOD)
        shaded(c, RR(-108, -86, 216, 48, 22), sh(HOOD, .84), 7, .4)
        shaded(c, RR(-88, -252, 176, 182, 66), SKIN, 9, .9)
        c.restore()
    c.restore()


def closeup(c, t, tl):
    c.saveLayer(None, skia.Paint(ImageFilter=skia.ImageFilters.Blur(22, 22)))
    street(c, 520, 1030, 1.5, .6, t, .2)
    c.restore()
    z = 3.3 + .55 * tl
    jit = sm(.42, .5, tl)
    c.save()
    c.translate(540 + math.sin(t * 60) * 7 * jit, 900 + math.cos(t * 72) * 6 * jit)
    c.scale(z, z)
    c.translate(0, 530)
    sc = sm(.34, .46, tl)
    lucii(c, look=(.0, -.08), scared=.25 + .75 * sc, mouth=.8 * sc, shrink=1 - .5 * sc, reflect=sc, blink=.14 < tl < .22, only_head=True)
    if sc > .1:
        y = -610 + 110 * ((tl * 2.2) % 1)
        p = skia.Path()
        p.moveTo(136, y - 28)
        p.cubicTo(162, y + 6, 148, y + 28, 136, y + 28)
        p.cubicTo(124, y + 28, 110, y + 6, 136, y - 28)
        p.close()
        shaded(c, p, (110, 214, 255), 6, 1.3)
    c.restore()
    c.drawRect(skia.Rect.MakeWH(W, H), skia.Paint(Shader=lin(W, 0, 0, 0, [((255, 20, 60), 120 * sc), ((255, 20, 60), 0)], [0, .7])))


def dutch(c, t, tl):
    c.save()
    c.translate(540, 960)
    c.rotate(10 + 5 * tl)
    c.scale(1.2, 1.2)
    c.translate(-540, -960)
    vpx, vpy = 500, 1000
    zoom = 1 + .9 * tl
    street(c, vpx, vpy, zoom, .1, t, .12 + .3 * (math.sin(t * 40) > .2), 1)
    c.save()
    c.translate(vpx - 10 + math.sin(t * 74) * 7, ground_at(vpy, 1.3))
    c.scale(.92, .92)
    soft(c, 0, 8, 150, 24, (40, 0, 30), 170, 16)
    lucii(c, look=(.5, -.2), scared=1, up=140, mouth=1, shrink=.5, reflect=1)
    c.restore()
    c.restore()
    c.save()
    c.translate(1000 - 80 * tl, 2280)
    c.rotate(10)
    c.scale(2.75 + .35 * tl, 2.75 + .35 * tl)
    guest(c, 0, backview=True)
    c.restore()
    c.drawRect(skia.Rect.MakeWH(W, H), skia.Paint(Color=C((255, 44, 66), 62)))


def text(c, s, size, x, y, fill, ow, left=False, grad=None):
    if size not in FONTS:
        FONTS[size] = skia.Font(TF[0], size)
    f = FONTS[size]
    w = f.measureText(s)
    px = x if left else x - w / 2
    if ow:
        c.drawString(s, px, y, f, skia.Paint(AntiAlias=True, Style=skia.Paint.kStroke_Style, StrokeWidth=ow, StrokeJoin=skia.Paint.kRound_Join, Color=C(OUT)))
    p = skia.Paint(AntiAlias=True, Color=C(fill))
    if grad:
        p = skia.Paint(AntiAlias=True, Shader=lin(0, y - size * .78, 0, y + size * .06, grad))
    c.drawString(s, px, y, f, p)


TF = [None]
YEL = [(255, 248, 150), (255, 216, 54), (255, 140, 30)]
WHT = [(255, 255, 255), (255, 255, 255), (200, 216, 255)]
REDG = [(255, 190, 170), (255, 72, 92), (214, 20, 70)]
WORDS = [('WHAT IF', .05, .32, WHT, -2), ('YOU WERE', .32, .65, WHT, 2), ('THE LAST', .65, .99, YEL, -3), ('PLAYER', .99, 1.35, YEL, 3),
         ('ON ROBLOX', 1.35, 2.3, WHT, -2), ('AND THEN', 2.68, 3.14, WHT, 2), ('SOMEONE', 3.14, 3.48, REDG, -3), ('JOINED?', 3.48, 4.86, REDG, 3)]


def caption(c, t):
    for word, a, b, g, tilt in WORDS:
        if a <= t < b:
            age = t - a
            k = .62 + .38 * back(age / .1)
            c.save()
            c.translate(540, 1640)
            c.rotate(tilt * (1 - .4 * clamp(age / .2)))
            c.scale(k, k)
            size = 138 if len(word) < 9 else (116 if len(word) < 11 else 96)
            text(c, word, size, 0, 14, OUT, 42)
            text(c, word, size, 0, 0, OUT, 30)
            text(c, word, size, 0, 0, (255, 255, 255), 0, grad=g)
            c.restore()


def finish(c, t, red):
    c.drawRect(skia.Rect.MakeWH(W, H), skia.Paint(Shader=rad(540, 900, 1250, [((0, 0, 0), 0), ((0, 0, 0), 0), ((22, 0, 46), 120)], [0, .58, 1])))
    if red:
        c.drawRect(skia.Rect.MakeWH(W, H), skia.Paint(Shader=rad(540, 960, 1200, [((120, 0, 40), 0), ((180, 0, 40), int(190 * red))], [.4, 1])))


def scene(c, t):
    if t < 1.0:
        aerial(c, t, t / 1.0)
    elif t < 2.2:
        looking_up(c, t, (t - 1.0) / 1.2)
    elif t < 3.1:
        over_shoulder(c, t, (t - 2.2) / .9)
    elif t < 3.6:
        pov(c, t, (t - 3.1) / .5)
    elif t < 4.2:
        closeup(c, t, (t - 3.6) / .6)
    elif t < 4.86:
        dutch(c, t, (t - 4.2) / .66)
    else:
        c.drawRect(skia.Rect.MakeWH(W, H), skia.Paint(Color=C((4, 2, 8))))
        c.save()
        c.translate(540, 1330)
        k = sm(4.88, 4.96, t)
        c.scale(1.5, 1.5)
        guest_eyes = lambda: [(soft(c, sx * 52, -616, 50, 44, (255, 20, 50), 200 * k, 22),
                               c.drawPath(OV(sx * 52, -616, 21, 27 * k + .1), skia.Paint(AntiAlias=True, Shader=rad(sx * 52, -616, 27, [(255, 255, 230), (255, 60, 70), (210, 0, 40)], [0, .4, 1])))) for sx in (-1, 1)]
        guest_eyes()
        c.restore()
    red = .5 * (t >= 3.9 and t < 4.86) + .3 * (3.1 <= t < 3.6)
    if t < 4.86:
        finish(c, t, red)
    for b in (1.0, 2.2, 3.1, 3.6, 4.2):
        if b <= t < b + .03:
            c.drawRect(skia.Rect.MakeWH(W, H), skia.Paint(Color=C((255, 255, 255), 90)))
    caption(c, t)


def init():
    TF[0] = skia.Typeface.MakeFromFile('C:/Windows/Fonts/ariblk.ttf')


def render(t):
    if TF[0] is None:
        init()
    s = skia.Surface(W, H)
    c = s.getCanvas()
    scene(c, t)
    return s


def frame(i):
    a = render(i / FPS).toarray(colorType=skia.kRGBA_8888_ColorType)
    return a.tobytes()


def main():
    only = [float(a) for a in sys.argv[1:]]
    if only:
        from PIL import Image
        ims = []
        for tt in only:
            a = render(tt).toarray(colorType=skia.kRGBA_8888_ColorType)
            ims.append(Image.fromarray(a).convert('RGB').resize((W * 3 // 10, H * 3 // 10), Image.LANCZOS))
        w, h = ims[0].size
        s = Image.new('RGB', (w * len(ims), h))
        for i, x in enumerate(ims):
            s.paste(x, (i * w, 0))
        s.save('sheet.png')
        return
    n = int(FPS * DUR)
    p = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', f'{W}x{H}', '-r', str(FPS),
                          '-i', '-', '-c:v', 'libx264', '-crf', '16', '-preset', 'medium', '-pix_fmt', 'yuv420p', 'video.mp4'], stdin=subprocess.PIPE)
    with Pool(6) as pool:
        for i, b in enumerate(pool.imap(frame, range(n), chunksize=2)):
            p.stdin.write(b)
            if i % 60 == 0:
                print(i, flush=True)
    p.stdin.close()
    p.wait()


if __name__ == '__main__':
    main()
