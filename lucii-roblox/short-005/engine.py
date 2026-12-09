# Lucii Roblox clip 006: "Someone Joined". Detailed 2.5D layered scene, 1440x2560, 60fps.
# Extends base.py (clip 005). Characters, town, shots and graphics are original to this channel.
import math, random, subprocess, sys
from multiprocessing import Pool
import skia
import base
from base import (C, sh, mix, clamp, sm, back, lin, rad, RR, OV, PG, soft, stroke, limb, heart, star, hair_path,
                  cloud, ferris, ground_at, OUT, SKIN, HOOD, PANT, HAIR, PAL, W, H, FPS, DUR)

K = 4 / 3
OW, OH = 1440, 2560
LIN = skia.SamplingOptions(skia.FilterMode.kLinear)


def shaded(c, path, col, ow=9, hi=1.0, oc=OUT):
    """Pillowy 2.5D volume: gradient, core shadow, bounce light, highlight, soft inner rim, outline."""
    b = path.getBounds()
    x, y, w, h = b.left(), b.top(), b.width(), b.height()
    m = max(4, min(w, h))
    c.save()
    c.clipPath(path, skia.ClipOp.kIntersect, True)
    c.drawPath(path, skia.Paint(AntiAlias=True, Shader=lin(x, y, x + w * .8, y + h, [sh(col, 1.24), col, sh(col, .7)], [0, .46, 1])))
    soft(c, x + w * 1.02, y + h * .98, w * .64, h * .56, sh(col, .4), 165, m * .22)
    soft(c, x + w * .12, y + h * 1.03, w * .5, h * .13, mix(col, (255, 190, 170), .6), 110, m * .1)
    soft(c, x + w * .3, y + h * .16, w * .3, h * .12, (255, 255, 255), 135 * hi, m * .09)
    if m > 26:
        c.drawPath(path, skia.Paint(AntiAlias=True, Style=skia.Paint.kStroke_Style, StrokeWidth=m * .1, Color=C(sh(col, 1.5), 70 * hi),
                                    MaskFilter=skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, m * .035)))
    c.restore()
    if ow:
        stroke(c, path, ow, oc)


def flat(c, path, col, ow=0, k=(1.14, .8), oc=OUT):
    b = path.getBounds()
    c.drawPath(path, skia.Paint(AntiAlias=True, Shader=lin(b.left(), b.top(), b.right(), b.bottom(), [sh(col, k[0]), sh(col, k[1])])))
    if ow:
        stroke(c, path, ow, oc)


def L2(a, b, k):
    return a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k


def bil(q, u, v):
    return L2(L2(q[0], q[1], u), L2(q[3], q[2], u), v)


def sub(q, u0, v0, u1, v1):
    return [bil(q, u0, v0), bil(q, u1, v0), bil(q, u1, v1), bil(q, u0, v1)]


def window(c, q, sz, lit=(255, 214, 120), detail=True, cur=(255, 120, 160), plants=False):
    wp = PG(q)
    c.drawPath(wp, skia.Paint(AntiAlias=True, Shader=lin(q[0][0], q[0][1], q[2][0], q[2][1], [(176, 232, 255), mix((176, 232, 255), lit, .55), lit], [0, .45, 1])))
    if detail:
        c.save()
        c.clipPath(wp, skia.ClipOp.kIntersect, True)
        c.drawPath(PG(sub(q, .12, -.1, .34, 1.1)), skia.Paint(AntiAlias=True, Color=C((255, 255, 255), 86)))
        c.drawPath(PG(sub(q, .46, -.1, .54, 1.1)), skia.Paint(AntiAlias=True, Color=C((255, 255, 255), 56)))
        c.drawPath(PG([bil(q, 0, 0), bil(q, .36, 0), bil(q, .1, .62), bil(q, 0, .7)]), skia.Paint(AntiAlias=True, Color=C(cur, 230)))
        c.drawPath(PG([bil(q, 1, 0), bil(q, .64, 0), bil(q, .9, .62), bil(q, 1, .7)]), skia.Paint(AntiAlias=True, Color=C(sh(cur, .86), 230)))
        c.restore()
        fw = sz * .5
        stroke(c, wp, sz * 1.5)
        stroke(c, wp, fw * 1.4, (255, 250, 240))
        for a, b in ((bil(q, .5, 0), bil(q, .5, 1)), (bil(q, 0, .46), bil(q, 1, .46))):
            d = skia.Path()
            d.moveTo(*a)
            d.lineTo(*b)
            stroke(c, d, fw, (255, 250, 240))
        s = sub(q, -.1, 1.0, 1.1, 1.12)
        flat(c, PG(s), (255, 250, 240), sz * .6)
        if plants:
            box = sub(q, -.04, 1.1, 1.04, 1.26)
            flat(c, PG(box), (200, 110, 86), sz * .6)
            for i in range(7):
                p = bil(q, .04 + i * .15, 1.06)
                r = sz * 1.3
                c.drawPath(OV(p[0], p[1], r * 1.2, r), skia.Paint(AntiAlias=True, Color=C((62, 186, 96))))
                c.drawPath(OV(p[0], p[1] - r * .4, r * .7, r * .7), skia.Paint(AntiAlias=True, Color=C(PAL[(i * 2) % 7])))
    else:
        stroke(c, wp, sz)


def balloon(c, x, y, s, a, b):
    p = skia.Path()
    p.moveTo(x, y + 120 * s)
    p.cubicTo(x - 150 * s, y + 10 * s, x - 118 * s, y - 130 * s, x, y - 130 * s)
    p.cubicTo(x + 118 * s, y - 130 * s, x + 150 * s, y + 10 * s, x, y + 120 * s)
    p.close()
    shaded(c, p, a, 6 * s)
    c.save()
    c.clipPath(p, skia.ClipOp.kIntersect, True)
    for ox in (-.62, 0, .62):
        q = skia.Path()
        q.moveTo(x, y - 140 * s)
        q.quadTo(x + ox * 170 * s, y, x, y + 130 * s)
        stroke(c, q, 26 * s, b, 225)
    c.restore()
    stroke(c, p, 6 * s)
    for ox in (-22, 22):
        d = skia.Path()
        d.moveTo(x + ox * .6 * s, y + 112 * s)
        d.lineTo(x + ox * s, y + 158 * s)
        stroke(c, d, 3 * s)
    flat(c, RR(x - 26 * s, y + 154 * s, 52 * s, 38 * s, 8 * s), (190, 120, 70), 5 * s)


def birds(c, t, x, y, s, n=4):
    for i in range(n):
        bx, by = x + i * 58 * s + math.sin(i * 2) * 22 + t * 34, y + (i % 2) * 34 * s
        f = math.sin(t * 11 + i) * 13 * s
        d = skia.Path()
        d.moveTo(bx - 24 * s, by - f)
        d.quadTo(bx - 10 * s, by - 8 * s, bx, by)
        d.quadTo(bx + 10 * s, by - 8 * s, bx + 24 * s, by - f)
        stroke(c, d, 5 * s, (46, 40, 90))


def tree(c, x, y, s, col=(66, 204, 120)):
    trunk = skia.Path()
    trunk.moveTo(x - 20 * s, y)
    trunk.quadTo(x - 8 * s, y - 70 * s, x - 13 * s, y - 130 * s)
    trunk.lineTo(x + 13 * s, y - 130 * s)
    trunk.quadTo(x + 8 * s, y - 70 * s, x + 20 * s, y)
    trunk.close()
    flat(c, trunk, (154, 98, 74), 6 * s)
    lobes = [(0, -214, 74), (-68, -176, 64), (68, -176, 64), (-34, -134, 60), (42, -128, 58), (0, -168, 70)]
    p = skia.Path()
    for ox, oy, r in lobes:
        p.addOval(skia.Rect.MakeLTRB(x + (ox - r) * s, y + (oy - r) * s, x + (ox + r) * s, y + (oy + r) * s))
    stroke(c, p, 14 * s)
    c.drawPath(p, skia.Paint(AntiAlias=True, Shader=lin(x - 90 * s, y - 280 * s, x + 90 * s, y - 80 * s, [sh(col, 1.3), col, sh(col, .6)], [0, .5, 1])))
    if s > .22:
        for ox, oy, r in lobes[:5]:
            c.drawPath(OV(x + (ox - r * .22) * s, y + (oy - r * .28) * s, r * .54 * s, r * .42 * s), skia.Paint(AntiAlias=True, Color=C(sh(col, 1.36), 120)))
            c.drawPath(OV(x + (ox - r * .34) * s, y + (oy - r * .44) * s, r * .2 * s, r * .14 * s), skia.Paint(AntiAlias=True, Color=C((255, 255, 220), 130)))
        r = random.Random(int(x) ^ 91)
        for i in range(8):
            ox, oy = r.uniform(-90, 90), r.uniform(-250, -110)
            c.drawPath(OV(x + ox * s, y + oy * s, 7 * s, 7 * s), skia.Paint(AntiAlias=True, Color=C((255, 120, 150), 220)))


def lamp(c, bx, by, s, on):
    pole = RR(bx - 9 * s, by - 500 * s, 18 * s, 500 * s, 8 * s)
    flat(c, pole, (112, 90, 214), 5 * s)
    flat(c, RR(bx - 22 * s, by - 34 * s, 44 * s, 34 * s, 9 * s), (86, 68, 180), 5 * s)
    flat(c, RR(bx - 16 * s, by - 480 * s, 32 * s, 14 * s, 6 * s), (255, 214, 90), 4 * s)
    soft(c, bx, by - 528 * s, 96 * s, 96 * s, (255, 216, 120), 170 * on, 34 * s)
    g = OV(bx, by - 528 * s, 34 * s, 34 * s)
    c.drawPath(g, skia.Paint(AntiAlias=True, Shader=rad(bx - 8 * s, by - 538 * s, 40 * s, [mix((120, 100, 140), (255, 255, 230), on), mix((90, 70, 120), (255, 208, 100), on)])))
    stroke(c, g, 5 * s)


def petals(c, t, n, seed, near=1.0, col=None):
    r = random.Random(seed)
    for i in range(n):
        x0, y0, sp, dr, ph = r.uniform(-100, 1180), r.uniform(0, 2000), r.uniform(70, 170), r.uniform(-60, 30), r.uniform(0, 6.28)
        y = (y0 + sp * t) % 2000 - 40
        x = (x0 + dr * t + 34 * math.sin(t * 1.7 + ph)) % 1280 - 100
        s = r.uniform(7, 15) * near
        k = abs(math.cos(t * 3 + ph))
        cc = col or r.choice([(255, 150, 190), (255, 214, 110), (255, 255, 255), (140, 240, 210)])
        c.save()
        c.translate(x, y)
        c.rotate(ph * 57 + t * 90)
        c.drawPath(OV(0, 0, s, s * (.3 + .7 * k)), skia.Paint(AntiAlias=True, Shader=lin(0, -s, 0, s, [sh(cc, 1.1), sh(cc, .82)])))
        c.restore()


def rays(c, sx, sy, t, col=(255, 240, 190), a=48):
    sdr = rad(sx, sy, 2100, [(col, a), (col, 0)])
    for i in range(10):
        an = i * .62 + .2 + math.sin(t * .4 + i) * .04
        w = .1 + .05 * math.sin(i * 3.1)
        c.drawPath(PG([(sx, sy), (sx + 2300 * math.cos(an), sy + 2300 * math.sin(an)), (sx + 2300 * math.cos(an + w), sy + 2300 * math.sin(an + w))]),
                   skia.Paint(AntiAlias=True, Shader=sdr, BlendMode=skia.BlendMode.kScreen))


NEAR = [.1]


def street(c, vpx, vpy, zoom=1.0, z=0.0, t=0.0, lamps=1.0, redk=0.0):
    hz = mix((255, 226, 200), (255, 96, 84), redk)
    base.sky(c, mix((14, 88, 244), (62, 6, 62), redk), mix((84, 190, 255), (196, 24, 72), redk), mix((255, 226, 176), (255, 124, 76), redk), .56)
    par = lambda k: 540 + (vpx - 540) * k
    sx, sy = par(.72) - 40, vpy - 300 * zoom
    soft(c, sx, sy, 420, 420, mix((255, 240, 190), (255, 80, 70), redk), 200, 130)
    soft(c, sx, sy, 150, 150, (255, 250, 214), 255, 40)
    cloud(c, par(.12) + 90 - t * 8, 250, 1.0, 235)
    cloud(c, par(.2) + 860 - t * 12, 150, .72, 225)
    cloud(c, par(.3) + 150 - t * 14, 620, .7, 240)
    cloud(c, par(.34) + 800 - t * 18, 500, 1.15, 250)
    balloon(c, par(.25) + 190, 430 + math.sin(t * 1.2) * 12, .62, PAL[0], PAL[1])
    balloon(c, par(.34) + 800, 300 + math.sin(t + 1) * 10, .44, PAL[3], (255, 255, 255))
    birds(c, t, par(.3) + 280, 250, .8)
    r = random.Random(7)
    x = -260
    while x < 1340:
        w, h = r.uniform(70, 150), r.uniform(150, 390)
        tc = mix(mix(PAL[r.randrange(7)], (176, 200, 250), .6), hz, .4)
        bx = par(.38) + (x - 540) * zoom * .9 + 540 - par(.38) + (vpx - 540) * .38
        flat(c, RR(bx, vpy - h * zoom, w * zoom, h * zoom + 20, 22 * zoom), tc)
        for wy in range(3):
            for wx in range(2):
                c.drawRect(skia.Rect.MakeXYWH(bx + (16 + wx * 34) * zoom, vpy - (h - 26 - wy * 56) * zoom, 16 * zoom, 26 * zoom), skia.Paint(Color=C((255, 250, 220), 120)))
        x += w + r.uniform(-12, 34)
    ferris(c, par(.5) + 250 * zoom, vpy - 250 * zoom, 190 * zoom, t)
    for ox, rr, col in ((-340, 300, (118, 220, 170)), (150, 340, (86, 200, 150)), (520, 280, (110, 214, 160))):
        col = mix(col, hz, .22)
        p = OV(par(.6) + ox * zoom, vpy + 90 * zoom, rr * 1.6 * zoom, rr * .55 * zoom)
        c.drawPath(p, skia.Paint(AntiAlias=True, Shader=lin(0, vpy - 100 * zoom, 0, vpy + 80 * zoom, [col, sh(col, .78)])))
    c.drawRect(skia.Rect.MakeLTRB(-500, vpy - 170 * zoom, W + 500, vpy + 30), skia.Paint(Shader=lin(0, vpy - 170 * zoom, 0, vpy + 20, [(hz, 0), (hz, 170)])))
    c.drawRect(skia.Rect.MakeLTRB(-500, vpy, W + 500, H + 500), skia.Paint(Shader=lin(0, vpy, 0, H, [(255, 226, 176), (255, 190, 140), (240, 138, 124)])))

    def Pt(side, d, lx, ly):
        return vpx + side * lx * zoom / d, vpy + ly * zoom / d

    road = PG([(vpx - 2, vpy), (vpx + 2, vpy), Pt(1, .12, 296, 620), Pt(-1, .12, 296, 620)])
    c.drawPath(road, skia.Paint(AntiAlias=True, Shader=lin(0, vpy, 0, H, [(172, 156, 236), (104, 90, 204), (62, 50, 152)])))
    for side in (-1, 1):
        cb = PG([Pt(side, .14, 296, 620), Pt(side, 14, 296, 620), Pt(side, 14, 322, 620), Pt(side, .14, 322, 620)])
        c.drawPath(cb, skia.Paint(AntiAlias=True, Color=C((255, 244, 226))))
        sd = PG([Pt(side, .14, 120 if side > 0 else 190, 620), Pt(side, 14, 296, 620), Pt(side, 14, 380, 620), Pt(side, .14, 380, 620)])
        c.drawPath(sd, skia.Paint(AntiAlias=True, Color=C((62, 28, 120), 54 if side > 0 else 34)))
        for dj in range(1, 24):
            d0 = dj * .42 - (z % .42)
            if d0 > .24:
                q = skia.Path()
                q.moveTo(*Pt(side, d0, 322, 620))
                q.lineTo(*Pt(side, d0, 380, 620))
                stroke(c, q, max(1, 3 / d0), (196, 120, 110), 130)
    for dc in (1.55 - z, 4.6 - z):
        if dc > .24:
            for j in range(-5, 6):
                q = PG([Pt(1, dc, j * 52 - 17, 620), Pt(1, dc, j * 52 + 17, 620), Pt(1, dc + .2, j * 52 + 17, 620), Pt(1, dc + .2, j * 52 - 17, 620)])
                c.drawPath(q, skia.Paint(AntiAlias=True, Color=C((255, 252, 240), 235)))
    for k in range(16):
        d0 = 9 - ((k * .6 + z) % 9.6)
        if d0 > .22:
            c.drawPath(PG([Pt(1, d0, 13, 620), Pt(1, d0 + .3, 13, 620), Pt(-1, d0 + .3, 13, 620), Pt(-1, d0, 13, 620)]), skia.Paint(AntiAlias=True, Color=C((255, 224, 110))))
    for lx, dd, rx in ((-180, 1.05, 120), (160, 2.1, 110), (-120, 3.4, 90)):
        d0 = dd - z
        if d0 > .3:
            p = Pt(1, d0, lx, 620)
            pd = OV(p[0], p[1], rx * zoom / d0, rx * .2 * zoom / d0)
            c.drawPath(pd, skia.Paint(AntiAlias=True, Shader=lin(0, p[1] - 30 / d0, 0, p[1] + 30 / d0, [mix((150, 226, 255), hz, redk), mix((90, 150, 250), (150, 20, 50), redk)])))
            c.drawPath(OV(p[0] - rx * .3 * zoom / d0, p[1] - rx * .05 * zoom / d0, rx * .3 * zoom / d0, rx * .03 * zoom / d0), skia.Paint(AntiAlias=True, Color=C((255, 255, 255), 170)))
    soft(c, vpx, vpy + 280 * zoom, 66 * zoom, 340 * zoom, mix((255, 226, 170), (255, 60, 60), redk), 90, 46)

    for i in range(11, -1, -1):
        d = i + .55 - z
        if d <= .16:
            continue
        hk = clamp((d - 1.4) / 9) * .62
        det = d < 4.2
        for side in (-1, 1):
            col = mix(PAL[(i * 2 + (side > 0) * 3) % 7], hz, hk)
            ac = mix(PAL[(i * 3 + 2 + (side > 0)) % 7], hz, hk)
            a, b = Pt(side, d, 380, -780), Pt(side, d + 1, 380, -780)
            e, f = Pt(side, d + 1, 380, 620), Pt(side, d, 380, 620)
            q = [a, b, e, f]
            wall = PG(q)
            c.drawPath(wall, skia.Paint(AntiAlias=True, Shader=lin(a[0], 0, b[0], 0, [sh(col, .8), sh(col, 1.06)])))
            ow = max(1.5, 9 / d)
            if det:
                for v in (.26, .52):
                    s2 = sub(q, 0, v, 1, v + .018)
                    c.drawPath(PG(s2), skia.Paint(AntiAlias=True, Color=C(sh(col, 1.28))))
                    c.drawPath(PG(sub(q, 0, v + .018, 1, v + .03)), skia.Paint(AntiAlias=True, Color=C(sh(col, .6), 170)))
            flat(c, PG(sub(q, -.02, -.012, 1.02, .05)), sh(ac, 1.1), ow * .8)
            for rv in (.075, .32):
                for u in (.08, .38, .68):
                    wq = sub(q, u, rv, u + .22, rv + .15)
                    window(c, wq, max(1.2, 5 / d), (255, 214, 120) if (i + int(u * 9)) % 3 else (150, 226, 255), det, PAL[(i + int(u * 10)) % 7], d < 2.8)
            store = sub(q, .08, .68, .92, .955)
            c.drawPath(PG(store), skia.Paint(AntiAlias=True, Shader=lin(store[0][0], store[0][1], store[2][0], store[2][1], [(255, 244, 170), (255, 170, 90)])))
            if det:
                for k in range(1, 5):
                    dd = skia.Path()
                    dd.moveTo(*bil(store, k / 5, 0))
                    dd.lineTo(*bil(store, k / 5, 1))
                    stroke(c, dd, max(1, 4 / d), (120, 70, 90))
                flat(c, PG(sub(q, .36, .77, .6, .955)), sh(ac, .86), max(1, 4 / d))
                c.drawPath(OV(*bil(q, .56, .87), 7 * zoom / d, 7 * zoom / d), skia.Paint(AntiAlias=True, Color=C((255, 220, 110))))
            stroke(c, PG(store), max(1.2, 6 / d))
            sign = sub(q, .14, .57, .86, .625)
            flat(c, PG(sign), ac, max(1.2, 5 / d))
            if det:
                for k in range(6):
                    p = bil(sign, .12 + k * .15, .5)
                    c.drawPath(OV(p[0], p[1], 7 * zoom / d, 11 * zoom / d), skia.Paint(AntiAlias=True, Color=C((255, 255, 255), 240)))
            aw0, aw1 = Pt(side, d + .06, 380, 245), Pt(side, d + .94, 380, 245)
            aw2, aw3 = Pt(side, d + .94, 326, 322), Pt(side, d + .06, 326, 322)
            aq = [aw0, aw1, aw2, aw3]
            n = 7 if det else 3
            for k in range(n):
                c.drawPath(PG(sub(aq, k / n, 0, (k + 1) / n, 1)), skia.Paint(AntiAlias=True, Color=C(ac if k % 2 else (255, 250, 240))))
            stroke(c, PG(aq), max(1.2, 5 / d))
            ao = sub(q, 0, .9, 1, 1)
            c.drawPath(PG(ao), skia.Paint(AntiAlias=True, Shader=lin(0, ao[0][1], 0, ao[3][1], [((40, 16, 80), 0), ((40, 16, 80), 110)])))
            stroke(c, wall, ow)
            n0, m0 = Pt(side, d, 380, -780), Pt(side, d, 2400, 620)
            front = RR(min(n0[0], m0[0]), n0[1], abs(m0[0] - n0[0]), m0[1] - n0[1], 26 / d)
            shaded(c, front, sh(col, 1.06), ow)
            s = zoom / d
            for lx, ly in ((560, -620), (820, -620), (560, -240), (820, -240)):
                p = Pt(side, d, lx, ly)
                x0 = p[0] - (0 if side > 0 else 170 * s)
                window(c, [(x0, p[1]), (x0 + 170 * s, p[1]), (x0 + 170 * s, p[1] + 240 * s), (x0, p[1] + 240 * s)], max(1.2, 6 / d), (255, 214, 120), det, PAL[(i + 3) % 7], d < 2.4)
        for side in (-1, 1):
            s = zoom / d
            bx, by = Pt(side, d, 338, 620)
            soft(c, bx + 40 * s, by + 4 * s, 90 * s, 18 * s, (50, 20, 90), 90, 10 * s)
            if d < NEAR[0]:
                continue
            if i % 2:
                tree(c, bx, by, s * 1.25, PAL[2] if i % 4 == 1 else (88, 214, 112))
            else:
                lamp(c, bx, by, s, lamps)
                if det:
                    px, py = Pt(side, d + .32, 350, 620)
                    s3 = zoom / (d + .32)
                    flat(c, RR(px - 44 * s3, py - 62 * s3, 88 * s3, 62 * s3, 12 * s3), (232, 128, 96), 5 * s3)
                    for k in range(5):
                        c.drawPath(OV(px - 36 * s3 + k * 18 * s3, py - 78 * s3 - (k % 2) * 14 * s3, 18 * s3, 18 * s3), skia.Paint(AntiAlias=True, Color=C(PAL[(k * 2 + i) % 7])))
        db = d + .5
        if i % 2 == 0 and db > .34:
            a, b = Pt(-1, db, 380, -430), Pt(1, db, 380, -430)
            mid = Pt(1, db, 0, -270)
            cord = skia.Path()
            cord.moveTo(*a)
            cord.quadTo(mid[0], mid[1], *b)
            stroke(c, cord, max(1.2, 5 / db))
            s = zoom / db
            for k in range(1, 14):
                u = k / 14
                x = (1 - u) ** 2 * a[0] + 2 * (1 - u) * u * mid[0] + u * u * b[0]
                y = (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * mid[1] + u * u * b[1]
                sway = math.sin(t * 5 + k) * 5 * s
                f = PG([(x - 21 * s, y), (x + 21 * s, y), (x + sway, y + 52 * s)])
                c.drawPath(f, skia.Paint(AntiAlias=True, Color=C(mix(PAL[(k + i) % 7], hz, clamp((db - 2) / 9) * .5))))
                stroke(c, f, max(1, 4 / db))
    rays(c, sx, sy, t, mix((255, 240, 190), (255, 90, 80), redk), 52)
    petals(c, t, 26, 5, 1.0, (255, 120, 90) if redk > .5 else None)


def face(c, look, scared, blink, mouth, shrink, reflect):
    base_face(c, look, scared, blink, mouth, shrink, reflect)
    if blink:
        return
    for sx in (-1, 1):
        ex, ey = sx * 60, -528
        rx, ry = 37 + 8 * scared, 46 + 9 * scared
        lid = skia.Path()
        lid.moveTo(ex - rx - 3, ey - ry * .42)
        lid.quadTo(ex, ey - ry * 1.42, ex + rx + 3, ey - ry * .42)
        stroke(c, lid, 8)
        w = skia.Path()
        ox = ex + sx * (rx + 2)
        w.moveTo(ox, ey - ry * .44)
        w.lineTo(ox + sx * 16, ey - ry * .74)
        stroke(c, w, 7)
    if mouth > .25:
        return
    n = skia.Path()
    n.moveTo(-6, -478)
    n.quadTo(0, -470, 7, -478)
    stroke(c, n, 4, (214, 136, 110))


def arm(c, px, py, ang):
    c.save()
    c.translate(px, py)
    c.rotate(ang)
    shaded(c, RR(-34, 0, 68, 170, 28), HOOD)
    d = skia.Path()
    d.moveTo(-14, 16)
    d.quadTo(-20, 80, -12, 140)
    stroke(c, d, 5, sh(HOOD, .72), 200)
    hand = RR(-30, 162, 60, 52, 22)
    shaded(c, hand, SKIN, 8, .8)
    shaded(c, OV(0, 176, 13, 19), SKIN, 5, .8) if False else None
    shaded(c, RR(-37, 150, 74, 26, 11), sh(HOOD, .8), 7, .5)
    for k in (-18, 0, 18):
        q = skia.Path()
        q.moveTo(k, 153)
        q.lineTo(k, 173)
        stroke(c, q, 3, sh(HOOD, .55), 200)
    c.restore()


def lucii(c, ph=0.0, walk=0.0, look=(0, 0), scared=0.0, blink=False, up=0.0, mouth=0.0, shrink=1.0, reflect=0.0, tilt=0.0, only_head=False):
    if not only_head:
        for sx, off in ((-1, 0), (1, math.pi)):
            lift = max(0, math.sin(ph + off)) * walk
            sw = math.cos(ph + off) * 7 * walk
            c.save()
            c.translate(sx * 44, -196)
            c.rotate(sw + sx * -4 * scared)
            L = 172 - 44 * lift
            shaded(c, RR(-40, 0, 80, L, 28), PANT)
            q = skia.Path()
            q.moveTo(sx * 10, 12)
            q.lineTo(sx * 10, L - 18)
            stroke(c, q, 4, sh(PANT, .66), 200)
            shaded(c, RR(-47, L - 24, 98, 52, 23), (255, 92, 124), 8, .9)
            shaded(c, RR(-49, L + 10, 104, 22, 10), (252, 252, 255), 7, .8)
            for k in (-16, 0, 16):
                d = skia.Path()
                d.moveTo(k - 7, L - 14)
                d.lineTo(k + 7, L - 8)
                stroke(c, d, 4, (255, 255, 255))
            c.restore()
        bob = abs(math.sin(ph)) * 7 * walk
        c.translate(0, -bob)
        arm(c, -116, -396, 4 + up)
        arm(c, 116, -396, -4 - up)
        shaded(c, RR(-112, -446, 224, 84, 38), sh(HOOD, .76))
        shaded(c, RR(-98, -420, 196, 236, 46), HOOD)
        shaded(c, RR(-100, -214, 200, 34, 14), sh(HOOD, .82), 7, .5)
        for k in range(-84, 90, 21):
            q = skia.Path()
            q.moveTo(k, -210)
            q.lineTo(k, -186)
            stroke(c, q, 3, sh(HOOD, .55), 190)
        pk = skia.Path()
        pk.moveTo(-70, -216)
        pk.lineTo(-52, -286)
        pk.quadTo(0, -296, 52, -286)
        pk.lineTo(70, -216)
        pk.close()
        shaded(c, pk, sh(HOOD, .88), 6, .4)
        heart(c, 0, -346, 1.1)
        for sx, ln in ((-1, 54), (1, 40)):
            d = skia.Path()
            d.moveTo(sx * 16, -414)
            d.quadTo(sx * 24, -414 + ln * .5, sx * 18, -414 + ln)
            stroke(c, d, 7, (252, 252, 255))
            c.drawPath(OV(sx * 18, -410 + ln, 7, 10), skia.Paint(AntiAlias=True, Color=C((255, 92, 124))))
    c.save()
    c.translate(0, -420)
    c.rotate(tilt)
    c.translate(0, 420)
    shaded(c, RR(-146, -650, 292, 250, 92), sh(HAIR, .72))
    shaded(c, RR(-128, -646, 256, 232, 86), SKIN, 9, .5)
    c.save()
    c.translate(0, 13)
    face(c, look, scared, blink, mouth, shrink, reflect)
    c.restore()
    hp = hair_path()
    shaded(c, hp, HAIR)
    c.save()
    c.clipPath(hp, skia.ClipOp.kIntersect, True)
    for x0, x1, cc, a, w in ((-120, -48, sh(HAIR, .66), 200, 6), (-66, -16, sh(HAIR, .66), 200, 6), (10, 26, sh(HAIR, .66), 200, 6), (64, 62, sh(HAIR, .66), 200, 6), (112, 96, sh(HAIR, .66), 200, 6)):
        q = skia.Path()
        q.moveTo(x0 * .55, -690)
        q.quadTo(x0, -640, x1, -566)
        stroke(c, q, w, cc, a)
    a = skia.Path()
    a.moveTo(-108, -622)
    a.quadTo(-20, -674, 88, -634)
    stroke(c, a, 17, (226, 182, 255), 205)
    a = skia.Path()
    a.moveTo(-82, -600)
    a.quadTo(-30, -626, 26, -616)
    stroke(c, a, 7, (255, 240, 255), 190)
    c.restore()
    star(c, 104, -610, 31)
    c.restore()


def lucii_back(c, ph=0.0, tilt=0.0):
    shaded(c, RR(-350, -170, 700, 760, 170), HOOD)
    for sx in (-1, 1):
        q = skia.Path()
        q.moveTo(sx * 300, -110)
        q.quadTo(sx * 250, 80, sx * 268, 420)
        stroke(c, q, 8, sh(HOOD, .66), 210)
    base_back(c, ph, tilt)
    for k in (-46, 0, 46):
        q = skia.Path()
        q.moveTo(k * 2.2, -120)
        q.quadTo(k * 1.4, 10, k, 140)
        stroke(c, q, 7, sh(HOOD, .68), 170)
    c.save()
    c.rotate(tilt)
    p = skia.Path()
    p.moveTo(-250, -210)
    p.cubicTo(-300, -520, -170, -660, 0, -660)
    p.cubicTo(170, -660, 300, -520, 250, -210)
    p.cubicTo(236, -160, 120, -140, 0, -140)
    p.cubicTo(-120, -140, -236, -160, -250, -210)
    p.close()
    c.clipPath(p, skia.ClipOp.kIntersect, True)
    for x in (-190, -120, -50, 30, 110, 180):
        q = skia.Path()
        q.moveTo(x * .3, -660)
        q.quadTo(x * 1.2, -420, x, -140)
        stroke(c, q, 7, sh(HAIR, .62), 190)
    stroke(c, p, 26, (255, 214, 170), 110)
    c.restore()


def guest(c, eyes=1.0, ph=0.0, walk=0.0, backview=False, glow=1.0):
    base_guest(c, eyes, ph, walk, backview, glow)
    r = random.Random(12)
    for pts in (((-60, -470), (-20, -400), (-52, -320), (-8, -240)), ((46, -486), (20, -420), (58, -350)), ((-100, -700), (-60, -660), (-84, -600)), ((86, -716), (60, -672))):
        p = skia.Path()
        p.moveTo(*pts[0])
        for q in pts[1:]:
            p.lineTo(*q)
        c.drawPath(p, skia.Paint(AntiAlias=True, Style=skia.Paint.kStroke_Style, StrokeWidth=9, Color=C((170, 70, 255), 170), MaskFilter=skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 7)))
        stroke(c, p, 3.5, (230, 190, 255))
    for i in range(16):
        a = r.uniform(0, 6.28)
        x, y = r.uniform(-170, 170), r.uniform(-780, -20) - (ph * 16 % 90)
        s = r.uniform(5, 13)
        c.drawPath(OV(x, y, s, s), skia.Paint(AntiAlias=True, Color=C((120, 60, 220), 150)))


def house3(c, x, y, w, dp, hg, col, roof, cx, cy, u):
    lx = (x + w / 2 - cx) / 900 * (.72 + .5 * u) * hg
    ly = -hg * .86 + (y - cy) / 900 * .3 * hg
    A, B, Cc, D = (x, y + dp), (x + w, y + dp), (x + w, y), (x, y)
    up = lambda p: (p[0] + lx, p[1] + ly)
    a, b, cc, d = up(A), up(B), up(Cc), up(D)
    c.drawPath(PG([A, B, (B[0] + hg * .9, B[1] + hg * .3), (A[0] + hg * .9, A[1] + hg * .3)]), skia.Paint(AntiAlias=True, Color=C((30, 70, 80), 74)))
    c.drawPath(PG([B, Cc, (Cc[0] + hg * .9, Cc[1] + hg * .3), (B[0] + hg * .9, B[1] + hg * .3)]), skia.Paint(AntiAlias=True, Color=C((30, 70, 80), 74)))
    if lx < 0:
        flat(c, PG([B, Cc, cc, b]), sh(col, .72), 6)
    else:
        flat(c, PG([A, D, d, a]), sh(col, .72), 6)
    q = [a, b, B, A]
    flat(c, PG(q), col, 7)
    for u0 in (.1, .68):
        window(c, sub(q, u0, .2, u0 + .22, .58), 2.4, (255, 214, 120), True, PAL[int(x) % 7])
    flat(c, PG(sub(q, .4, .36, .6, 1)), sh(roof, .78), 4)
    c.drawPath(PG(sub(q, 0, .9, 1, 1)), skia.Paint(AntiAlias=True, Color=C((40, 20, 80), 60)))
    r1, r2 = up(L2(A, D, .5)), up(L2(B, Cc, .5))
    r1, r2 = (r1[0] + lx * .3, r1[1] - dp * .32), (r2[0] + lx * .3, r2[1] - dp * .32)
    flat(c, PG([r1, r2, cc, d]), sh(roof, .78), 6)
    ch = (L2(r1, r2, .74)[0], L2(r1, r2, .74)[1] - 8)
    flat(c, RR(ch[0] - 11, ch[1] - 30, 22, 36, 6), (232, 128, 96), 4)
    flat(c, PG([a, b, r2, r1]), roof, 7)
    for k in range(1, 5):
        l = skia.Path()
        l.moveTo(*L2(a, r1, k / 5))
        l.lineTo(*L2(b, r2, k / 5))
        stroke(c, l, 2.5, sh(roof, .68), 170)


def aerial(c, t, u):
    base.sky(c)
    c.save()
    cx, cy = 540, 1100
    c.translate(540, 1000)
    c.concat(skia.Matrix.MakeAll(1, 0, 0, 0, 1, 0, 0, -.00032, 1))
    c.rotate(-5 + 7 * u)
    z = .74 + .34 * u
    c.scale(z, z)
    c.translate(-540, -1000)
    c.drawRect(skia.Rect.MakeLTRB(-1800, -1200, 2900, 3600), skia.Paint(Shader=lin(0, -300, 0, 2300, [(176, 244, 130), (92, 216, 122), (40, 170, 124)])))
    rr = random.Random(3)
    for i in range(60):
        soft(c, rr.uniform(-1000, 2000), rr.uniform(-600, 2500), rr.uniform(90, 200), rr.uniform(36, 70), (220, 255, 150) if i % 2 else (40, 170, 110), 62, 28)
    for i, (x, y, cl) in enumerate(((-720, 300, 4), (1240, -240, 1), (1300, 2000, 0), (-800, 1900, 5))):
        for k in range(9):
            q = RR(x, y + k * 42, 430, 24, 12)
            c.drawPath(q, skia.Paint(AntiAlias=True, Color=C(PAL[(cl + k % 2 * 3) % 7], 210)))
    rv = skia.Path()
    rv.moveTo(-1300, 1960)
    rv.cubicTo(-200, 2500, 600, 2300, 1000, 2640)
    stroke(c, rv, 300, OUT)
    stroke(c, rv, 282, (54, 150, 250))
    stroke(c, rv, 200, (96, 200, 255))
    stroke(c, rv, 46, (210, 246, 255), 170)
    roads = (((-700, 1760), (300, 1490), (540, 1100)), ((1900, 260), (900, 560), (540, 1100)), ((-500, 120), (250, 660), (540, 1100)), ((1800, 1720), (960, 1560), (540, 1100)))
    for pth in roads:
        p = skia.Path()
        p.moveTo(*pth[0])
        p.quadTo(*pth[1], *pth[2])
        stroke(c, p, 176, OUT)
        stroke(c, p, 158, (255, 232, 180))
        stroke(c, p, 112, (132, 116, 224))
        c.drawPath(p, skia.Paint(AntiAlias=True, Style=skia.Paint.kStroke_Style, StrokeWidth=7, Color=C((255, 230, 120)), PathEffect=skia.DashPathEffect.Make([38, 34], t * -60)))
    for r, col in ((480, (255, 220, 170)), (410, (255, 134, 170)), (342, (255, 232, 196)), (262, (255, 196, 90)), (200, (112, 170, 255))):
        shaded(c, OV(540, 1100, r * 1.14, r * .84), col, 9, .5)
    for i in range(48):
        a = i * math.pi / 24
        q = skia.Path()
        q.moveTo(540 + 262 * 1.14 * math.cos(a), 1100 + 262 * .84 * math.sin(a))
        q.lineTo(540 + 342 * 1.14 * math.cos(a), 1100 + 342 * .84 * math.sin(a))
        stroke(c, q, 4, (214, 150, 110), 170)
    for i in range(44):
        a = i * math.pi / 22
        x, y = 540 + 446 * 1.14 * math.cos(a), 1100 + 446 * .84 * math.sin(a)
        c.drawPath(OV(x, y, 17, 13), skia.Paint(AntiAlias=True, Color=C((46, 170, 100))))
        c.drawPath(OV(x, y - 4, 9, 8), skia.Paint(AntiAlias=True, Color=C(PAL[i % 7])))
    shaded(c, OV(540, 1100, 118, 80), (240, 244, 255), 8)
    shaded(c, OV(540, 1094, 90, 56), (66, 186, 255), 6, 1.3)
    shaded(c, OV(540, 1080, 44, 28), (240, 244, 255), 6)
    wr = random.Random(2)
    for i in range(30):
        ph = (t * 1.4 + wr.random()) % 1
        a = wr.uniform(0, 6.28)
        x = 540 + math.cos(a) * 84 * ph
        y = 1078 + math.sin(a) * 50 * ph - 130 * (ph - ph * ph) * 4
        c.drawPath(OV(x, y, 6, 6), skia.Paint(AntiAlias=True, Color=C((226, 248, 255), 240)))
    H3 = [(-120, 180, 240, 150, 118), (250, 60, 250, 160, 136), (660, 40, 260, 160, 126), (1010, 200, 240, 150, 150), (-250, 610, 240, 160, 130), (1120, 660, 250, 160, 120),
          (-300, 1110, 240, 160, 146), (1220, 1120, 250, 160, 132), (-200, 1640, 260, 170, 120), (250, 1730, 270, 170, 136), (760, 1700, 270, 170, 118), (1180, 1600, 250, 160, 148),
          (-640, 300, 240, 160, 120), (1460, 300, 240, 160, 130), (-700, 1300, 240, 160, 130), (1560, 1400, 250, 160, 120)]
    H3.sort(key=lambda v: v[1])
    tr = random.Random(8)
    objs = [('h', v[1] + v[3], i, v) for i, v in enumerate(H3)]
    for i in range(30):
        x = tr.choice([tr.uniform(-760, 60), tr.uniform(1020, 1620)])
        y = tr.uniform(-40, 2200)
        objs.append(('t', y, i + 100, (x, y, tr.uniform(.8, 1.2))))
    objs.sort(key=lambda o: (o[1], o[2]))
    for kind, _, i, v in objs:
        if kind == 'h':
            house3(c, *v, PAL[(i * 3 + 1) % 7], PAL[(i * 3 + 4) % 7], cx, cy, u)
        else:
            x, y, s = v
            soft(c, x + 42 * s, y + 8 * s, 74 * s, 22 * s, (20, 80, 70), 110, 8)
            tree(c, x, y, s, PAL[2] if i % 3 else (88, 216, 112))
    lx, ly = 690 - 120 * u, 1300 - 70 * u
    q = skia.Path()
    q.moveTo(lx, ly)
    q.lineTo(lx + 96, ly + 44)
    stroke(c, q, 36, (40, 26, 70), 90)
    c.save()
    c.translate(lx, ly)
    c.scale(.3, .3)
    lucii(c, t * 12, 1, (0, 0))
    c.restore()
    for x, y, rx, ry, sp in ((-260, 620, 420, 180, 120), (1000, 1420, 520, 220, -90)):
        soft(c, x + sp * t * 2.4, y, rx, ry, (20, 30, 90), 62, 70)
    c.restore()
    birds(c, t, 230 + u * 160, 520 - u * 120, 1.1, 5)
    cloud(c, 1000 - u * 330, 500 + u * 90, 1.25, 235)
    cloud(c, -60 + u * 240, 900 - u * 60, 1.0, 225)
    c.saveLayer(None, skia.Paint(ImageFilter=skia.ImageFilters.Blur(14, 14)))
    cloud(c, 1320 - u * 620, 1880, 2.6, 245)
    cloud(c, -280 + u * 760, 170, 2.5, 225)
    c.restore()
    rays(c, 880, -80, t, (255, 244, 200), 44)
    petals(c, t, 18, 3, 1.3)


def looking_up(c, t, u):
    base.sky(c, (10, 72, 236), (60, 164, 255), (196, 238, 255), .95)
    sx, sy = 860 - u * 50, 300
    soft(c, sx, sy, 330, 330, (255, 248, 200), 235, 90)
    soft(c, sx, sy, 110, 110, (255, 255, 236), 255, 28)
    cloud(c, 210 + u * 24, 300, 1.0, 235)
    cloud(c, 800 - u * 20, 150, .7, 225)
    balloon(c, 330 + u * 16, 610 - u * 18, .5, PAL[4], PAL[1])
    cloud(c, 240 + u * 60, 760, 1.2)
    cloud(c, 860 - u * 80, 640, 1.0)
    birds(c, t, 390, 210, 1.0, 5)
    vx, vy = 540 + (u - .5) * 70, -560
    k = .74
    for i, (side, off, col) in enumerate(((-1, 420, PAL[5]), (1, 420, PAL[2]), (-1, 0, PAL[4]), (1, 0, PAL[3]))):
        e = -200 - off if side < 0 else W + 200 + off
        ix = 250 - off * .5 if side < 0 else W - 250 + off * .5
        a, b = (ix, H + 220), (e, H + 220)
        top = lambda p: (p[0] + (vx - p[0]) * k, p[1] + (vy - p[1]) * k)
        q = [top(b if side < 0 else a), top(a if side < 0 else b), a if side < 0 else b, b if side < 0 else a]
        shaded(c, PG(q), col, 10)
        flat(c, PG(sub(q, -.02, -.012, 1.02, .022)), PAL[(i + 1) % 7], 7)
        rows = 8
        for r in range(rows):
            v0 = .05 + r * .118
            for u0 in (.1, .4, .7):
                f = 1 / (1 + (1 - v0) * 1.9)
                window(c, sub(q, u0, v0, u0 + .21, v0 + .088), 3 + 5 * v0, (255, 226, 130) if (r + int(u0 * 9)) % 3 else (160, 226, 255), True, PAL[(r + i) % 7], r > 4)
            ls = sub(q, 0, v0 + .1, 1, v0 + .106)
            c.drawPath(PG(ls), skia.Paint(AntiAlias=True, Color=C(sh(col, 1.3))))
    a, b = (120 + (u - .5) * 40, 600), (960 + (u - .5) * 40, 560)
    mid = (540, 800)
    cord = skia.Path()
    cord.moveTo(*a)
    cord.quadTo(*mid, *b)
    stroke(c, cord, 6)
    for i in range(1, 15):
        w = i / 15
        x = (1 - w) ** 2 * a[0] + 2 * (1 - w) * w * mid[0] + w * w * b[0]
        y = (1 - w) ** 2 * a[1] + 2 * (1 - w) * w * mid[1] + w * w * b[1]
        f = PG([(x - 21, y), (x + 21, y), (x + math.sin(t * 5 + i) * 6, y + 52)])
        c.drawPath(f, skia.Paint(AntiAlias=True, Color=C(PAL[i % 7])))
        stroke(c, f, 5)
    p = OV(540, 2010, 880, 330)
    c.drawPath(p, skia.Paint(AntiAlias=True, Shader=lin(0, 1680, 0, 1920, [(255, 226, 176), (236, 140, 120)])))
    stroke(c, p, 10)
    c.save()
    c.translate(540 + math.sin(t * 3) * 10, 1790)
    c.concat(skia.Matrix.MakeAll(1, 0, 0, 0, 1, 0, 0, -.00034, 1))
    s = 2.2 + .22 * u
    c.scale(s, s)
    soft(c, 0, 8, 150, 26, (30, 16, 50), 130, 16)
    lucii(c, t * 9.4, 1, (.1 * math.sin(t * 3), -.42), .0, 1.54 < t < 1.6, tilt=math.sin(t * 9.4) * 2)
    c.restore()
    rays(c, sx, sy, t, (255, 244, 200), 42)
    for i, (r, a) in enumerate(((76, 60), (42, 80), (120, 34))):
        k2 = .45 + i * .22
        fx, fy = sx + (540 - sx) * k2 * 2, sy + (1000 - sy) * k2 * 2
        c.drawPath(OV(fx, fy, r, r), skia.Paint(AntiAlias=True, Shader=rad(fx, fy, r, [((255, 220, 170), 0), ((255, 220, 170), a)], [.3, 1]), BlendMode=skia.BlendMode.kScreen))
    c.saveLayer(None, skia.Paint(ImageFilter=skia.ImageFilters.Blur(15, 15)))
    for x, y, r, col in ((60 - u * 60, 1800, 118, PAL[4]), (210 - u * 40, 1890, 88, PAL[1]), (1010 + u * 60, 1820, 124, PAL[0]), (850 + u * 40, 1910, 92, PAL[5])):
        for k in range(6):
            a = k * math.pi / 3
            base_shaded(c, OV(x + r * .62 * math.cos(a), y + r * .62 * math.sin(a), r * .55, r * .55), col, 0)
        base_shaded(c, OV(x, y, r * .36, r * .36), (255, 232, 110), 0)
    c.restore()
    petals(c, t, 22, 6, 1.4)


def over_shoulder(c, t, tl):
    k = sm(.28, .46, tl)
    c.saveLayer(None, skia.Paint(ImageFilter=skia.ImageFilters.Blur(1 + 6 * (1 - k), 1 + 6 * (1 - k))))
    vpx, vpy = 620 + 80 * tl, 980
    street(c, vpx, vpy, 1.0, .16 * tl, t)
    if tl >= .4:
        d = 5.0
        c.save()
        c.translate(vpx, ground_at(vpy, d))
        c.scale(1 / d, 1 / d)
        gl = 90 * (1 - sm(.4, .58, tl))
        base.glitched(c, lambda: guest(c, sm(.6, .72, tl)), gl, int(t * 30), -760, 10)
        c.restore()
    c.restore()
    c.saveLayer(None, skia.Paint(ImageFilter=skia.ImageFilters.Blur(1 + 2.5 * k, 1 + 2.5 * k)))
    c.save()
    c.translate(310 - 60 * tl + math.sin(t * 2.2) * 8, 1520 + math.sin(t * 7) * 6)
    c.scale(1.15, 1.15)
    lucii_back(c, tilt=-3 + 8 * sm(.3, .5, tl))
    c.restore()
    c.restore()
    c.saveLayer(None, skia.Paint(ImageFilter=skia.ImageFilters.Blur(13, 13)))
    tree(c, 1090 + 70 * tl, 760, 2.4, (88, 214, 112))
    c.restore()


def mitt(c):
    shaded(c, RR(-96, -120, 192, 420, 64), HOOD)
    shaded(c, RR(-108, -86, 216, 48, 22), sh(HOOD, .82), 7, .4)
    for k in range(-84, 90, 28):
        q = skia.Path()
        q.moveTo(k, -82)
        q.lineTo(k, -44)
        stroke(c, q, 4, sh(HOOD, .55), 200)
    shaded(c, RR(-90, -254, 180, 184, 64), SKIN, 9, .9)
    for k in (-34, 12):
        q = skia.Path()
        q.moveTo(k, -252)
        q.lineTo(k, -196)
        stroke(c, q, 6, (196, 120, 96))


def pov(c, t, tl):
    n = lambda a: math.sin(t * 19 * a) + .6 * math.sin(t * 33 * a + 1)
    c.save()
    c.translate(540, 960)
    c.rotate(n(1) * 1.2)
    c.scale(1 + .08 * tl, 1 + .08 * tl)
    c.translate(-540 + n(.9) * 12, -960 + n(1.2) * 12)
    vpx, vpy = 540, 950
    NEAR[0] = 1.5
    street(c, vpx, vpy, 1.0, .3 + .4 * tl, t, 1 - .85 * sm(.2, .8, tl), .25 * tl)
    NEAR[0] = .1
    d = 2.6 - .8 * tl
    c.save()
    c.translate(vpx, ground_at(vpy, d))
    c.scale(1 / d, 1 / d)
    soft(c, 0, 8, 190, 30, (30, 8, 60), 150, 18)
    guest(c, 1, t * 5, .5)
    c.restore()
    for sx in (-1, 1):
        c.save()
        c.translate(540 + sx * 360 + n(1.5) * 6, 2060 - 240 * sm(0, .3, tl))
        c.rotate(-sx * 16)
        c.scale(1.32, 1.32)
        mitt(c)
        c.restore()
    c.restore()


def render(t):
    s = skia.Surface(OW, OH)
    c = s.getCanvas()
    c.save()
    c.scale(K, K)
    base.scene(c, t)
    c.restore()
    snap = s.makeImageSnapshot()
    sat = 1.16
    a, b, d = .2126 * (1 - sat), .7152 * (1 - sat), .0722 * (1 - sat)
    c.drawImage(snap, 0, 0, LIN, skia.Paint(ColorFilter=skia.ColorFilters.Matrix([a + sat, b, d, 0, 0, a, b + sat, d, 0, 0, a, b, d + sat, 0, 0, 0, 0, 0, 1, 0])))
    snap = s.makeImageSnapshot()
    q = 4
    sm_s = skia.Surface(OW // q, OH // q)
    sc = sm_s.getCanvas()
    sc.scale(1 / q, 1 / q)
    sc.drawImage(snap, 0, 0, LIN, skia.Paint(ColorFilter=skia.ColorFilters.Matrix([1.9, 0, 0, 0, -1.12, 0, 1.9, 0, 0, -1.12, 0, 0, 1.9, 0, -1.12, 0, 0, 0, 1, 0])))
    sim = sm_s.makeImageSnapshot()
    c.drawImageRect(sim, skia.Rect.MakeWH(OW // q, OH // q), skia.Rect.MakeWH(OW, OH), LIN,
                    skia.Paint(ImageFilter=skia.ImageFilters.Blur(30, 30), BlendMode=skia.BlendMode.kScreen))
    c.save()
    c.scale(K, K)
    if 2.56 <= t < 3.1:
        base.chat(c, (t - 2.56))
    real_caption(c, t)
    c.restore()
    return s


base_face, base_back, base_guest, base_shaded, real_caption = base.face, base.lucii_back, base.guest, base.shaded, base.caption
base.TF[0] = skia.Typeface.MakeFromFile('C:/Windows/Fonts/ariblk.ttf')
base.shaded, base.tree, base.street, base.lucii, base.face = shaded, tree, street, lucii, face
base.lucii_back, base.guest, base.aerial, base.looking_up = lucii_back, guest, aerial, looking_up
base.over_shoulder, base.pov = over_shoulder, pov
base.caption = lambda c, t: None


def frame(i):
    return render(i / FPS).toarray(colorType=skia.kRGBA_8888_ColorType).tobytes()


def main():
    only = [float(a) for a in sys.argv[1:]]
    if only:
        from PIL import Image
        ims = []
        for tt in only:
            ims.append(Image.fromarray(render(tt).toarray(colorType=skia.kRGBA_8888_ColorType)).convert('RGB').resize((432, 768), Image.LANCZOS))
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
