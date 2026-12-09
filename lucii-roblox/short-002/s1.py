# Lucii Roblox Short 001: "What If You Lost To Your Grandma?" 2.5D, 1440x2560, 60fps, about 50 seconds.
# Run: python short.py 3.2 21.4        (test sheet)
#      python short.py --render        (5-second chunks, skips finished ones, then joins them)
# All characters, worlds, graphics and the story are original to this channel.
import json, math, os, random, subprocess, sys
from multiprocessing import Pool
import skia
import base
import engine as E
import arena as A
from base import C, sh, mix, clamp, sm, back, lin, rad, RR, OV, PG, soft, stroke, star, text, W, H, OUT, PAL, SKIN, HOOD
from engine import shaded, flat, lucii, lucii_back, petals, rays, tree, balloon, birds, OW, OH, K
from arena import V, plane, neon, SCR, NEON, YEL, WHT, PNK, CYN, gran_head, gran_front, gran_back, controller, trophy_draw

FPS, END = 60, 49.6
TL = json.load(open('timeline_s1.json'))
RED = [(255, 190, 170), (255, 72, 92), (214, 20, 70)]
GRN = [(220, 255, 200), (90, 240, 130), (20, 170, 110)]
BRN = [(255, 236, 190), (240, 170, 90), (190, 100, 50)]
LAV = (176, 124, 255)
LIN = skia.SamplingOptions(skia.FilterMode.kLinear)


def wf(i, word):
    for w, a, b in TL[i]['words']:
        if w.lower().strip('.,?!') == word:
            return a
    return TL[i]['start']


def P(*p):
    q = skia.Path()
    q.moveTo(*p[0])
    for a in p[1:]:
        q.lineTo(*a)
    return q


def fill(c, path, col, a=255):
    c.drawPath(path, skia.Paint(AntiAlias=True, Color=C(col, a)))


def bokeh(c, t, top, bot, seed=1, n=26):
    c.drawRect(skia.Rect.MakeWH(W, H), skia.Paint(Shader=lin(0, 0, 0, H, [top, mix(top, bot, .55), bot])))
    r = random.Random(seed)
    for i in range(n):
        x, y, s, v = r.uniform(-60, 1140), r.uniform(0, 1920), r.uniform(40, 150), r.uniform(-18, 18)
        col = NEON[i % 5]
        x += v * t
        c.drawPath(OV(x, y, s, s), skia.Paint(AntiAlias=True, Color=C(col, 70 + 50 * math.sin(t * 2 + i)), BlendMode=SCR))
        stroke(c, OV(x, y, s, s), 4, col, 80)


def burst(c, t, a, b, cx=540, cy=900, n=16, spin=.5):
    c.drawRect(skia.Rect.MakeWH(W, H), skia.Paint(Color=C(a)))
    for i in range(n):
        an = i * 6.2832 / n + t * spin
        w = 3.1416 / n
        fill(c, PG([(cx, cy), (cx + 2600 * math.cos(an), cy + 2600 * math.sin(an)), (cx + 2600 * math.cos(an + w), cy + 2600 * math.sin(an + w))]), b)


def cookie(c, x, y, r, rot=0.0, bite=False):
    c.save()
    c.translate(x, y)
    c.rotate(rot)
    p = OV(0, 0, r, r)
    if bite:
        q = OV(r * .84, -r * .62, r * .46, r * .46)
        p = skia.Op(p, q, skia.PathOp.kDifference_PathOp)
    shaded(c, p, (226, 158, 84), max(3, r * .07))
    c.save()
    c.clipPath(p, skia.ClipOp.kIntersect, True)
    rr = random.Random(5)
    for i in range(9):
        a, d = rr.uniform(0, 6.28), rr.uniform(.08, .78) * r
        s = rr.uniform(.1, .17) * r
        cx, cy = d * math.cos(a), d * math.sin(a)
        c.drawPath(OV(cx, cy, s, s * .86), skia.Paint(AntiAlias=True, Shader=lin(cx, cy - s, cx, cy + s, [(112, 60, 40), (54, 26, 24)])))
        fill(c, OV(cx - s * .3, cy - s * .32, s * .24, s * .16), (190, 140, 110))
    for i in range(16):
        a, d = rr.uniform(0, 6.28), rr.uniform(.1, .92) * r
        fill(c, OV(d * math.cos(a), d * math.sin(a), r * .018, r * .018), (170, 104, 50))
    c.restore()
    c.restore()


def tea(c):
    fill(c, OV(0, 34, 58, 13), (246, 240, 255))
    stroke(c, OV(0, 34, 58, 13), 5)
    cup = RR(-40, -24, 80, 56, 24)
    shaded(c, cup, (255, 246, 250), 6)
    stroke(c, OV(50, 2, 17, 19), 7)
    stroke(c, OV(50, 2, 17, 19), 3, (255, 246, 250))
    fill(c, OV(0, 8, 13, 13), (255, 120, 170))


def steam(c, x, y, t, s=1.0):
    for k in range(3):
        q = skia.Path()
        ph = t * 2.2 + k * 1.3
        q.moveTo(x + (k - 1) * 22 * s, y)
        q.cubicTo(x + (k - 1) * 22 * s + 22 * math.sin(ph) * s, y - 40 * s, x + (k - 1) * 22 * s - 22 * math.sin(ph) * s, y - 70 * s, x + (k - 1) * 22 * s, y - 110 * s)
        stroke(c, q, 9 * s, (255, 255, 255), 130)


def purse(c):
    h = skia.Path()
    h.moveTo(-54, 0)
    h.cubicTo(-54, -92, 54, -92, 54, 0)
    stroke(c, h, 19)
    stroke(c, h, 8, (255, 214, 60))
    b = RR(-96, -4, 192, 138, 42)
    shaded(c, b, (214, 56, 120), 8)
    stroke(c, RR(-82, 10, 164, 110, 30), 3, (255, 210, 230), 150)
    q = P((-96, 44), (96, 44))
    stroke(c, q, 5, (130, 24, 80))
    shaded(c, OV(0, 44, 24, 24), (255, 214, 60), 6)


def tray(c, t):
    soft(c, 0, -60, 300, 200, (255, 220, 130), 170, 60)
    p = OV(0, 0, 214, 42)
    shaded(c, p, (214, 220, 240), 8)
    stroke(c, OV(0, -4, 182, 30), 4, (150, 156, 196))
    for x, y, r in ((-114, -44, 52), (0, -56, 58), (116, -44, 52), (-58, -92, 50), (60, -94, 50), (0, -132, 46)):
        cookie(c, x, y, r, x)


def sword(c, x, y, ang, L=360, glow=0.0):
    c.save()
    c.translate(x, y)
    c.rotate(ang)
    b = PG([(-20, 0), (20, 0), (15, -L + 32), (0, -L), (-15, -L + 32)])
    if glow:
        soft(c, 0, -L / 2, 62, L * .56, NEON[1], 190 * glow, 26)
    c.drawPath(b, skia.Paint(AntiAlias=True, Shader=lin(-20, 0, 20, 0, [(255, 255, 255), (170, 214, 255), (106, 130, 214)])))
    stroke(c, b, 7)
    fill(c, P((0, -10), (0, -L + 34)), (255, 255, 255), 0)
    stroke(c, P((-5, -12), (-5, -L + 40)), 5, (255, 255, 255), 220)
    shaded(c, RR(-60, -12, 120, 26, 12), (255, 196, 40), 6)
    shaded(c, RR(-13, 10, 26, 72, 10), (130, 70, 200), 6)
    shaded(c, OV(0, 92, 18, 18), (255, 214, 60), 5)
    c.restore()


def gran_stand(c, t, armL=12, armR=12, itemL=None, itemR=None, wink=0.0, glint=-1.0, refl=False, tilt=0.0, eyes=True):
    soft(c, 0, 6, 170, 26, (24, 10, 60), 120, 14)
    for sx in (-1, 1):
        shaded(c, RR(sx * 62 - 36, -120, 72, 84, 20), (255, 120, 170), 8, .7)
        for k in range(3):
            fill(c, RR(sx * 62 - 31, -112 + k * 26, 62, 12, 5), (255, 255, 255), 225)
        shaded(c, RR(sx * 62 - 60, -48, 122, 52, 24), NEON[4], 8, .9)
        shaded(c, RR(sx * 62 - 64, -18, 130, 24, 11), (252, 252, 255), 6)
    sk = RR(-164, -226, 328, 134, 54)
    shaded(c, sk, (255, 110, 170), 10)
    c.save()
    c.clipPath(sk, skia.ClipOp.kIntersect, True)
    rr = random.Random(2)
    for i in range(15):
        x, y = rr.uniform(-160, 160), rr.uniform(-214, -100)
        for k in range(5):
            a = k * 1.256
            fill(c, OV(x + 10 * math.cos(a), y + 10 * math.sin(a), 7, 7), (255, 240, 150))
        fill(c, OV(x, y, 5, 5), (255, 255, 255))
    c.restore()
    shaded(c, RR(-128, -392, 256, 200, 62), LAV, 10)
    shaded(c, RR(-44, -390, 88, 198, 20), (255, 244, 220), 7, .5)
    for k in range(4):
        fill(c, OV(-58, -340 + k * 44, 10, 10), (255, 214, 60))
    for i in range(11):
        an = math.pi * (.12 + i * .076)
        shaded(c, OV(88 * math.cos(an), -392 + 62 * math.sin(an), 14, 14), (252, 246, 255), 4)
    star(c, 74, -320, 24, NEON[2])
    for sx, ang, item in ((-1, armL, itemL), (1, armR, itemR)):
        c.save()
        c.translate(sx * 142, -368)
        c.rotate(sx * ang)
        shaded(c, RR(-40, 0, 80, 174, 34), LAV, 9)
        shaded(c, RR(-46, 142, 92, 26, 12), sh(LAV, .8), 6, .5)
        shaded(c, RR(-34, 160, 68, 58, 26), (255, 214, 182), 8, .8)
        c.restore()
    c.save()
    c.translate(0, -390)
    c.rotate(tilt)
    c.translate(0, 390)
    gran_head(c, wink, glint, refl, 1, eyes)
    c.restore()
    for sx, ang, item in ((-1, armL, itemL), (1, armR, itemR)):
        if item:
            c.save()
            c.translate(sx * 142, -368)
            c.rotate(sx * ang)
            c.translate(0, 206)
            c.rotate(-sx * ang)
            item(c)
            c.restore()


def mini(c, x, y, s, col, hair, arm=0.0, sit=False, seed=0, sw=False):
    c.save()
    c.translate(x, y)
    c.scale(s, s)
    ol = 5
    if sit:
        flat(c, RR(-36, -22, 72, 24, 10), (70, 70, 120), ol)
    else:
        for sx in (-1, 1):
            flat(c, RR(sx * 15 - 11, -36, 22, 38, 8), (70, 70, 120), ol)
    b = -30 if not sit else -18
    flat(c, RR(-30, b - 64, 60, 66, 18), col, ol)
    for sx in (-1, 1):
        c.save()
        c.translate(sx * 36, b - 54)
        c.rotate(sx * -arm)
        flat(c, RR(-10, 0, 20, 48, 9), col, ol)
        c.restore()
    if sw:
        sword(c, 58, b - 112, 18 + math.sin(seed) * 16, 96)
    flat(c, RR(-35, b - 124, 70, 62, 22), (255, 214, 176) if seed % 3 else (150, 100, 76), ol)
    flat(c, RR(-37, b - 134, 74, 30, 14), hair, ol)
    if s > .22:
        for sx in (-1, 1):
            fill(c, OV(sx * 14, b - 92, 5.5, 7.5), OUT)
    c.restore()


def sky_world(c, t, vpx, vpy, z=0.0, arch='GO!'):
    base.sky(c, (20, 110, 255), (110, 210, 255), (255, 240, 196), .54)
    par = lambda k: 540 + (vpx - 540) * k
    sx = par(.7) + 210
    soft(c, sx, vpy - 330, 380, 380, (255, 244, 200), 220, 110)
    soft(c, sx, vpy - 330, 120, 120, (255, 252, 226), 255, 30)
    base.cloud(c, par(.15) + 120 - t * 6 % 80, 240, 1.0, 235)
    base.cloud(c, par(.2) + 880 - t * 9 % 80, 370, .8, 230)
    balloon(c, par(.3) + 230, 520 + math.sin(t * 1.2) * 10, .5, PAL[4], PAL[1])
    for ox, h, col in ((-520, 420, (130, 150, 236)), (-160, 330, (150, 170, 240)), (260, 470, (120, 140, 230)), (640, 340, (150, 176, 244))):
        x = par(.34) + ox
        m = skia.Path()
        m.moveTo(x - 340, vpy + 30)
        m.cubicTo(x - 120, vpy - h * .5, x - 60, vpy - h, x, vpy - h)
        m.cubicTo(x + 60, vpy - h, x + 120, vpy - h * .5, x + 340, vpy + 30)
        m.close()
        c.drawPath(m, skia.Paint(AntiAlias=True, Shader=lin(0, vpy - h, 0, vpy, [mix(col, (255, 255, 255), .25), mix(col, (255, 226, 200), .5)])))
        cap = skia.Path()
        cap.moveTo(x - 56, vpy - h * .8)
        cap.quadTo(x, vpy - h * 1.08, x + 56, vpy - h * .8)
        cap.quadTo(x + 18, vpy - h * .7, x, vpy - h * .8)
        cap.quadTo(x - 18, vpy - h * .7, x - 56, vpy - h * .8)
        fill(c, cap, (255, 255, 255), 230)
    for x, y, s, col in ((par(.46) - 370, vpy - 340, .6, (88, 214, 130)), (par(.5) + 400, vpy - 420, .74, (70, 200, 150))):
        p = skia.Path()
        p.moveTo(x - 180 * s, y)
        p.cubicTo(x - 120 * s, y + 130 * s, x + 120 * s, y + 130 * s, x + 180 * s, y)
        p.close()
        flat(c, p, (176, 120, 90), 5 * s)
        flat(c, RR(x - 190 * s, y - 26 * s, 380 * s, 42 * s, 20 * s), col, 5 * s)
        tree(c, x - 60 * s, y - 20 * s, .5 * s, PAL[2])
    c.drawRect(skia.Rect.MakeLTRB(-400, vpy, W + 400, H + 400), skia.Paint(Shader=lin(0, vpy, 0, H, [(190, 246, 150), (96, 220, 120), (36, 170, 116)])))
    Pt = lambda lx, d: (vpx + lx / d, vpy + 620 / d)
    lanes = [(255, 92, 120), (255, 170, 60), (255, 226, 80), (90, 220, 150), (80, 170, 255), (170, 110, 255)]
    n = len(lanes)
    for k, col in enumerate(lanes):
        a, b = -360 + k * 120, -360 + (k + 1) * 120
        q = PG([Pt(a, 60), Pt(b, 60), Pt(b, .14), Pt(a, .14)])
        c.drawPath(q, skia.Paint(AntiAlias=True, Shader=lin(0, vpy, 0, H, [mix(col, (255, 255, 255), .5), col, sh(col, .78)])))
    for sd in (-1, 1):
        q = PG([Pt(sd * 360, 60), Pt(sd * 392, 60), Pt(sd * 392, .14), Pt(sd * 360, .14)])
        fill(c, q, (255, 255, 255))
    for k in range(26):
        d = 13 - ((k * .5 + z) % 13)
        if d > .2:
            fill(c, PG([Pt(-360, d), Pt(360, d), Pt(360, d + .05), Pt(-360, d + .05)]), (255, 255, 255), 120)
    for k in range(9, -1, -1):
        d = (k * 2.4 + 1.2 - z) % 24
        if d < .8:
            continue
        s = 1 / d
        for sd in (-1, 1):
            x, y = Pt(sd * 470, d)
            soft(c, x + 26 * s, y + 4 * s, 110 * s, 18 * s, (10, 90, 70), 90, 9 * s)
            tree(c, x, y, s * 1.6, PAL[2] if k % 2 else (84, 214, 110))
            x, y = Pt(sd * 760, d + .9)
            bu = OV(x, y - 70 / (d + .9), 150 / (d + .9), 90 / (d + .9))
            flat(c, bu, (58, 200, 120), 6 / (d + .9))
            r = random.Random(k * 2 + sd)
            for i in range(6):
                fill(c, OV(x + r.uniform(-120, 120) / (d + .9), y - r.uniform(30, 140) / (d + .9), 11 / (d + .9), 11 / (d + .9)), PAL[(i + k) % 7])
        if k % 3 == 0:
            x0, y0 = Pt(-430, d)
            x1, y1 = Pt(430, d)
            top = y0 - 980 * s
            for x in (x0, x1):
                shaded(c, RR(x - 26 * s, top, 52 * s, y0 - top, 20 * s), PAL[5], 7 * s)
            bn = RR(x0 - 40 * s, top - 40 * s, x1 - x0 + 80 * s, 170 * s, 40 * s)
            shaded(c, bn, (255, 72, 110), 8 * s)
            if s > .1:
                c.save()
                c.translate((x0 + x1) / 2, top + 88 * s)
                c.scale(s, s)
                text(c, arch, 112, 0, 0, (255, 255, 255), 10)
                c.restore()
    petals(c, t, 18, 4, 1.1)


def speed(c, t, cx, cy, n=46, col=(255, 255, 255), a=170):
    r = random.Random(int(t * 30))
    for i in range(n):
        an = r.uniform(0, 6.283)
        r0, r1 = r.uniform(430, 760), r.uniform(900, 1500)
        stroke(c, P((cx + r0 * math.cos(an), cy + r0 * math.sin(an)), (cx + r1 * math.cos(an), cy + r1 * math.sin(an))), r.uniform(3, 12), col, a)


def card(c, t, tl, big, sub, a, b, grad, icon=None):
    burst(c, t, a, b, 540, 860, 18, .6)
    for i in range(10):
        y = (i * 240 + tl * 900) % 2200 - 140
        fill(c, PG([(-40, y), (1120, y - 190), (1120, y - 120), (-40, y + 70)]), (255, 255, 255), 26)
    k = back(tl / .2)
    c.save()
    c.translate(540, 860)
    c.rotate(-5 + 2 * math.sin(tl * 3))
    c.scale(.5 + .5 * k + .05 * tl, .5 + .5 * k + .05 * tl)
    if icon:
        c.save()
        c.translate(0, -420)
        icon()
        c.restore()
    size = 172 if len(big) < 9 else 128
    text(c, big, size, 0, 22, OUT, 54)
    text(c, big, size, 0, 0, OUT, 38)
    text(c, big, size, 0, 0, (255, 255, 255), 0, grad=grad)
    c.restore()
    k2 = back((tl - .16) / .2)
    if k2 > .1:
        c.save()
        c.translate(540, 1090)
        c.rotate(3)
        c.scale(k2, k2)
        shaded(c, RR(-430, -86, 860, 172, 58), (40, 26, 100), 11)
        neon(c, RR(-408, -66, 816, 132, 44), NEON[1], 6)
        fs = 98 if len(sub) <= 11 else (80 if len(sub) <= 13 else 66)
        text(c, sub, fs, 0, fs * .36, (255, 255, 255), 0, grad=YEL)
        c.restore()
    r = random.Random(3)
    for i in range(34):
        x, y, sp = r.uniform(0, 1080), r.uniform(-200, 1900), r.uniform(240, 700)
        fill(c, RR(x, (y + sp * tl) % 2000 - 40, 22, 13, 4), PAL[i % 7])


def hook_board(c, t):
    u = clamp(t / 1.5)
    bokeh(c, t, (22, 10, 90), (120, 20, 150), 4)
    z = 1 + .05 * t
    c.save()
    c.translate(540, 920)
    c.rotate(-2 + 2.4 * u)
    c.scale(z, z)
    c.translate(-540, -920)
    p = RR(70, 300, 940, 1160, 70)
    c.drawPath(p, skia.Paint(AntiAlias=True, Shader=lin(0, 300, 0, 1460, [(44, 22, 130), (16, 10, 70)])))
    neon(c, p, NEON[1], 13)
    text(c, 'ALL-TIME WINS', 74, 540, 408, OUT, 14)
    text(c, 'ALL-TIME WINS', 74, 540, 408, (255, 255, 255), 0, grad=YEL)
    n = 999999 if u >= 1 else int(999999 * (1 - (1 - u) ** 3))
    s1 = RR(120, 470, 840, 430, 60)
    shaded(c, s1, (255, 190, 40), 10, .9)
    c.save()
    c.translate(244, 660)
    c.scale(.32, .32)
    c.translate(0, 480)
    gran_head(c, 0, -1, False, 1, True)
    c.restore()
    text(c, 'GRANDMA', 70, 372, 610, (255, 255, 255), 12, left=True)
    text(c, f'{n:,}', 142, 540, 836, OUT, 26)
    text(c, f'{n:,}', 142, 540, 836, (255, 255, 255), 0, grad=[(255, 255, 255), (255, 244, 170), (255, 170, 40)])
    s2 = RR(120, 950, 840, 430, 60)
    shaded(c, s2, (92, 56, 170), 10, .7)
    c.save()
    c.translate(244, 1136)
    c.scale(.34, .34)
    c.translate(0, 520)
    lucii(c, only_head=True, scared=.7, mouth=.6, look=(.3, 0))
    c.restore()
    text(c, 'YOU', 70, 372, 1090, (255, 255, 255), 12, left=True)
    text(c, '0', 170, 540, 1326, OUT, 28)
    text(c, '0', 170, 540, 1326, (255, 255, 255), 0, grad=RED)
    c.restore()


def hook_lucii(c, t):
    tl = t - 1.7
    u = tl / 2.45
    bokeh(c, t, (28, 12, 100), (96, 18, 120), 7)
    c.save()
    c.translate(540, 960)
    z = 1 + .07 * u
    c.scale(z, z)
    c.translate(-540, -960)
    m = RR(150, 250, 780, 560, 46)
    shaded(c, m, (34, 30, 80), 13)
    sc = RR(182, 282, 716, 496, 26)
    c.drawPath(sc, skia.Paint(AntiAlias=True, Shader=lin(0, 282, 0, 778, [(255, 70, 90), (130, 16, 70)])))
    fl = 1 if int(t * 12) % 2 else .86
    text(c, 'YOU', 150, 540, 490, OUT, 22)
    text(c, 'YOU', 150, 540, 490, (255, 255, 255), 0)
    text(c, 'LOSE', 190, 540, 680, OUT, 26)
    text(c, 'LOSE', 190, 540, 680, mix((255, 230, 120), (255, 255, 255), fl - .86), 0)
    shaded(c, RR(474, 806, 132, 70, 14), (46, 40, 96), 9)
    rise = sm(3.3, 3.62, t)
    c.save()
    c.translate(540, 2140 - 170 * rise + math.sin(t * 40) * 3 * (1 - rise))
    c.rotate(7 * (1 - rise))
    c.scale(1.62, 1.62)
    lucii(c, up=0, scared=.5 + .5 * rise, mouth=.35 + .5 * rise, look=(rise, .5 - .7 * rise), blink=(1 - rise) > .9, tilt=-6 * (1 - rise))
    c.restore()
    shaded(c, RR(-80, 1500, 1240, 520, 56), (72, 46, 150), 12)
    fill(c, RR(-80, 1500, 1240, 16, 8), (160, 130, 240))
    controller(c, t, 250, 1450, 1.1)
    if rise < .6:
        for sx in (-1, 1):
            for k in range(4):
                u2 = (t * 1.5 + k * .25) % 1
                x, y = 540 + sx * (90 + 14 * k), 1190 + u2 * 300
                d = skia.Path()
                d.moveTo(x, y - 22)
                d.cubicTo(x + 18, y + 6, x + 10, y + 20, x, y + 20)
                d.cubicTo(x - 10, y + 20, x - 18, y + 6, x, y - 22)
                d.close()
                shaded(c, d, (110, 214, 255), 4, 1.3)
    r = random.Random(5)
    for i in range(11):
        at = 1.78 + i * .135
        x, y, rot = r.choice((r.uniform(120, 300), r.uniform(790, 960))), r.uniform(150, 1400), r.uniform(-20, 20)
        if t >= at:
            k = 1 + 1.3 * math.exp(-(t - at) * 18)
            c.save()
            c.translate(x, y)
            c.rotate(rot)
            c.scale(k, k)
            q = RR(-120, -52, 240, 104, 22)
            fill(c, q, (255, 40, 80), 225)
            stroke(c, q, 8, (255, 230, 230))
            text(c, 'LOSS', 62, 0, 23, (255, 255, 255), 0)
            c.restore()
    if rise > .5:
        k = back((t - 3.5) / .16)
        c.save()
        c.translate(830, 1120)
        c.scale(k, k)
        text(c, '?', 260, 0, 40, OUT, 30)
        text(c, '?', 260, 0, 40, (255, 255, 255), 0, grad=YEL)
        c.restore()
    c.restore()


def reveal(c, t):
    tt = t - 1.55
    A.s4(c, tt, clamp((tt - 2.75) / 2.2))


def gag(c, t):
    tl = t - 6.4
    bokeh(c, t, (70, 16, 150), (214, 40, 150), 12)
    ear = sm(1.5, 1.72, tl)
    c.save()
    c.translate(540 + math.sin(t * 1.4) * 8, 1760 + 40 * tl)
    z = 2.2 + .1 * tl
    c.scale(z, z)
    ctl = lambda cc: (cc.save(), cc.rotate(180 * (1 - ear)), controller(cc, t, 0, 0, 1.0), cc.restore())
    mag = lambda cc: (stroke(cc, P((0, 40), (0, 196)), 26), stroke(cc, P((0, 40), (0, 196)), 14, (255, 196, 60)), cc.drawPath(OV(0, -46, 96, 96), skia.Paint(AntiAlias=True, Color=C((200, 236, 255), 110))), stroke(cc, OV(0, -46, 96, 96), 20), stroke(cc, OV(0, -46, 96, 96), 10, (255, 214, 60)), stroke(cc, P((-44, -82), (-14, -112)), 8, (255, 255, 255), 220))
    if ear < .5:
        gran_stand(c, t, 76, 30, None, None, tilt=5, glint=-1)
        c.save()
        c.translate(-6, -212)
        ctl(c)
        c.restore()
        c.save()
        c.translate(70 + 12 * math.sin(t * 5), -200)
        c.scale(.74, .74)
        mag(c)
        c.restore()
    else:
        gran_stand(c, t, 16, 150, None, None, tilt=-9, eyes=False)
        c.save()
        c.translate(138, -486)
        c.rotate(84)
        controller(c, t, 0, 0, .8)
        c.restore()
    c.restore()
    if ear < .5:
        r = random.Random(3)
        for i in range(5):
            k = back((tl - .14 - i * .2) / .14)
            if k > .05:
                x, y = r.choice((130, 200, 880, 950)), 420 + i * 200
                c.save()
                c.translate(x, y + 8 * math.sin(t * 7 + i))
                c.rotate(r.uniform(-18, 18))
                c.scale(k, k)
                text(c, '?', 150, 0, 0, OUT, 20)
                text(c, '?', 150, 0, 0, (255, 255, 255), 0, grad=YEL)
                c.restore()
    else:
        k = back((tl - 1.72) / .16)
        c.save()
        c.translate(300, 420)
        c.rotate(-6)
        c.scale(k, k)
        p = RR(-230, -96, 460, 192, 66)
        shaded(c, p, (255, 255, 255), 10, .5)
        fill(c, PG([(50, 80), (140, 80), (170, 160)]), (255, 255, 255))
        stroke(c, P((50, 92), (170, 160), (140, 92)), 10)
        text(c, 'HELLO?', 96, 0, 34, (232, 52, 120), 0)
        c.restore()


def versus(c, t):
    tl = t - 8.9
    k = back(tl / .26)
    burst(c, t, (34, 80, 240), (20, 56, 200), 300, 700, 14, .8)
    c.save()
    c.translate(310 - 200 * (1 - k), 1520)
    c.scale(1.5, 1.5)
    soft(c, 0, 8, 150, 24, (10, 10, 60), 130, 14)
    lucii(c, ph=t * 3, up=120 + 10 * math.sin(t * 9), look=(.7, 0), mouth=.5, tilt=-3)
    c.restore()
    right = skia.Path()
    right.moveTo(760, -40)
    right.lineTo(1160, -40)
    right.lineTo(1160, 1960)
    right.lineTo(330, 1960)
    right.close()
    c.save()
    c.clipPath(right, skia.ClipOp.kIntersect, True)
    burst(c, t, (232, 40, 130), (190, 24, 110), 800, 1100, 14, -.8)
    c.save()
    c.translate(790 + 200 * (1 - k), 1420)
    c.scale(1.3, 1.3)
    gran_stand(c, t, 12, 106, None, tea, eyes=False)
    c.restore()
    steam(c, 700, 720, t, 1.2)
    c.restore()
    stroke(c, P((760, -40), (330, 1960)), 40, (255, 255, 255))
    stroke(c, P((760, -40), (330, 1960)), 16, (255, 214, 60))
    kk = back((tl - .12) / .2)
    c.save()
    c.translate(528, 1150)
    c.rotate(-8)
    c.scale(kk * (1 + .04 * math.sin(t * 22)), kk * (1 + .04 * math.sin(t * 22)))
    star(c, 0, 0, 250, (255, 214, 60))
    text(c, 'VS', 170, 0, 62, OUT, 34)
    text(c, 'VS', 170, 0, 62, (255, 255, 255), 0, grad=RED)
    c.restore()


def shoe_icon():
    return lambda c: None


def ic_wing(c):
    def f():
        c.scale(1.7, 1.7)
        shaded(c, RR(-120, -40, 240, 92, 40), NEON[1], 9)
        shaded(c, RR(-128, 36, 260, 32, 14), (255, 255, 255), 7)
        for k in range(3):
            stroke(c, P((-40 + k * 34, -30), (-22 + k * 34, -4)), 7, (255, 255, 255))
        for k in range(3):
            q = skia.Path()
            q.moveTo(-124, -8 + k * 18)
            q.quadTo(-200, -46 + k * 20, -260 + k * 22, -24 + k * 30)
            stroke(c, q, 14)
            stroke(c, q, 7, (255, 255, 255))
    return f


def ic_swords(c):
    def f():
        sword(c, -60, 70, 28, 300)
        sword(c, 60, 70, -28, 300)
    return f


def ic_army(c):
    def f():
        for i, (x, y, s) in enumerate(((-190, 90, 1.1), (190, 90, 1.1), (-96, 110, 1.3), (96, 110, 1.3), (0, 130, 1.6))):
            mini(c, x, y, s, PAL[i + 1], PAL[(i + 4) % 7], 20, seed=i + 1, sw=True)
    return f


def ic_crown(c):
    def f():
        p = PG([(-170, 80), (-210, -80), (-90, 0), (0, -130), (90, 0), (210, -80), (170, 80)])
        shaded(c, p, (255, 196, 40), 11)
        for x, y, col in ((-120, 40, NEON[0]), (0, 34, NEON[1]), (120, 40, NEON[4])):
            shaded(c, OV(x, y, 26, 26), col, 6)
    return f


def race_lucii(c, t):
    tl = t - 12.2
    sky_world(c, t, 540 + 40 * math.sin(tl * 3), 900, t * 7.5)
    speed(c, t, 540, 900, 40)
    c.save()
    c.translate(540 + math.sin(t * 13) * 18, 1600)
    c.rotate(math.sin(t * 13) * 3)
    z = 1.68 + .1 * tl
    c.scale(z, z)
    soft(c, 0, 8, 150, 24, (10, 70, 60), 120, 14)
    lucii(c, ph=t * 22, walk=1, up=46 + 22 * math.sin(t * 22), look=(0, -.2), mouth=.6, tilt=math.sin(t * 22) * 3)
    c.restore()
    r = random.Random(int(t * 20))
    for i in range(8):
        x, y, s = 540 + r.uniform(-280, 280), 1650 + r.uniform(-20, 80), r.uniform(24, 62)
        fill(c, OV(x, y, s, s * .8), (255, 240, 220), 200)


def race_tea(c, t):
    tl = t - 13.25
    sky_world(c, t, 500 - 40 * tl, 960, 2.4)
    c.save()
    c.translate(520, 1570)
    z = 1.6 + .1 * tl
    c.scale(z, z)
    gran_stand(c, t, 12, 106, None, tea, eyes=False, tilt=-3)
    c.restore()
    steam(c, 400, 800, t, 1.3)
    x = 880 + tl * 90
    c.save()
    c.translate(x, 500 + 16 * math.sin(t * 9))
    w = abs(math.cos(t * 16))
    for sx in (-1, 1):
        fill(c, OV(sx * 22 * w, -6, 24 * w + 2, 30), NEON[2])
    fill(c, RR(-5, -24, 10, 42, 5), OUT)
    c.restore()


def race_step(c, t):
    tl = t - 14.4
    wstep = wf(5, 'step') - 14.4
    down = sm(wstep - .25, wstep + .02, tl)
    sky_world(c, t, 540, 860, 3.0)
    c.drawRect(skia.Rect.MakeWH(W, H), skia.Paint(Color=C((20, 10, 70), 80)))
    y = 1040 + 470 * down
    if down >= 1:
        p = (tl - wstep) / .34
        for r0, col in ((1.0, NEON[1]), (1.5, NEON[2]), (2.1, NEON[0])):
            r = 760 * p * r0
            neon(c, OV(540, 1560, r, r * .24), col, 9, 255 * max(0, 1 - p * .9))
    c.save()
    c.translate(540, y)
    z = 3.9
    c.scale(z, z)
    shaded(c, RR(-58, -240, 116, 180, 26), (255, 120, 170), 9, .7)
    for k in range(5):
        fill(c, RR(-52, -226 + k * 34, 104, 15, 6), (255, 255, 255), 225)
    shaded(c, RR(-100, -74, 200, 84, 36), NEON[4], 9, .9)
    shaded(c, RR(-108, -2, 216, 34, 15), (252, 252, 255), 7)
    for k in range(3):
        stroke(c, P((-26 + k * 30, -66), (-10 + k * 30, -38)), 8, (255, 255, 255))
    c.restore()
    if tl > wstep:
        p = (tl - wstep) / .3
        r = random.Random(4)
        for i in range(30):
            an = r.uniform(3.14, 6.28)
            l = 880 * p * r.uniform(.5, 1.2)
            star(c, 540 + l * math.cos(an), 1500 + l * math.sin(an) * .7, 22 * r.uniform(.5, 1.2), NEON[i % 5])


def race_finish(c, t):
    tl = t - 15.4
    sky_world(c, t, 540, 960, 2.4 + .9, 'FINISH')
    c.save()
    c.translate(720, 1420)
    c.scale(1.2, 1.2)
    fill(c, RR(-250, -14, 500, 26, 10), (214, 180, 90))
    for sx in (-1, 1):
        stroke(c, P((sx * 190, -240), (sx * 220, 14)), 18)
        stroke(c, P((sx * 190, -240), (sx * 220, 14)), 9, (255, 214, 90))
    shaded(c, RR(-220, -300, 440, 150, 30), (84, 190, 255), 9)
    for k in range(5):
        fill(c, RR(-204 + k * 84, -294, 42, 138, 8), (255, 255, 255), 190)
    gran_stand(c, t, 12, 106, None, tea, eyes=False)
    c.restore()
    steam(c, 650, 840, t, 1.0)
    k = sm(.86, 1.24, tl)
    if k > 0:
        c.save()
        c.translate(-220 + 470 * k, 1690)
        z = .7 + .42 * k
        c.scale(z, z)
        soft(c, 0, 8, 150, 24, (10, 70, 60), 120, 14)
        lucii(c, ph=t * 20, walk=1 - sm(1.3, 1.5, tl), up=30 + 110 * sm(1.25, 1.42, tl), scared=sm(1.2, 1.34, tl), mouth=sm(1.2, 1.34, tl), look=(.8, 0), shrink=1 - .36 * sm(1.2, 1.34, tl))
        c.restore()
    A.confetti(c, t - 15.42 + 3.0, 3.0, 200, 22, 0, 1200)


def courtyard(c, t, vx=0, vy=0, vz=0, roll=0, ap=3):
    base.sky(c, (64, 54, 200), (250, 96, 150), (255, 200, 110), .58)
    V.x, V.y, V.z, V.roll, V.f, V.ap, V.fg = vx, vy, vz, roll, 800, ap, False

    def far():
        soft(c, 300, -210, 330, 330, (255, 232, 160), 220, 100)
        for x, h in ((-1300, 700), (-720, 980), (620, 860), (1300, 720)):
            shaded(c, RR(x - 150, -h, 300, h + 500, 40), (150, 100, 200), 8)
            p = PG([(x - 190, -h + 20), (x, -h - 300), (x + 190, -h + 20)])
            shaded(c, p, (220, 60, 130), 8)
            for r in range(3):
                shaded(c, RR(x - 26, -h + 90 + r * 180, 52, 92, 26), (255, 214, 120), 5)
    plane(c, 2200, far)

    def wall():
        p = RR(-2600, -560, 5200, 1200, 0)
        c.drawPath(p, skia.Paint(AntiAlias=True, Shader=lin(0, -560, 0, 640, [(226, 190, 160), (170, 120, 150)])))
        r = random.Random(3)
        for row in range(11):
            x = -2600 + (row % 2) * 110
            while x < 2600:
                w = r.uniform(170, 250)
                fill(c, RR(x + 6, -552 + row * 108, w - 12, 96, 20), mix((236, 200, 170), (176, 130, 160), row / 11), 255)
                fill(c, RR(x + 16, -546 + row * 108, w - 34, 12, 6), (255, 240, 220), 120)
                x += w
        for i in range(-13, 14):
            shaded(c, RR(i * 200 - 72, -660, 144, 124, 16), (210, 170, 160), 7)
        for x in (-560, 560):
            a = skia.Path()
            a.addRoundRect(skia.Rect.MakeLTRB(x - 170, -310, x + 170, 700), 170, 170)
            c.drawPath(a, skia.Paint(AntiAlias=True, Shader=lin(0, -310, 0, 640, [(44, 24, 96), (90, 40, 130)])))
            stroke(c, a, 12)
        for i, x in enumerate((-1140, -130, 130, 1140)):
            q = skia.Path()
            sw = 18 * math.sin(t * 2.2 + i)
            q.moveTo(x - 80, -520)
            q.lineTo(x + 80, -520)
            q.lineTo(x + 80 + sw, 60)
            q.lineTo(x + sw, 0)
            q.lineTo(x - 80 + sw, 60)
            q.close()
            shaded(c, q, PAL[(i * 2 + 3) % 7], 8)
            star(c, x + sw * .5, -240, 50, (255, 226, 110))
        for x in (-860, 860):
            shaded(c, RR(x - 22, -150, 44, 100, 14), (90, 70, 110), 6)
            f = 1 + .12 * math.sin(t * 19 + x)
            soft(c, x, -190, 70, 90 * f, (255, 170, 60), 220, 26)
            fill(c, OV(x, -192, 22, 44 * f), (255, 244, 180))
    plane(c, 1500, wall)

    def ground():
        c.drawRect(skia.Rect.MakeLTRB(-3000, 520, 3000, 2600), skia.Paint(Shader=lin(0, 520, 0, 1700, [(244, 196, 150), (200, 130, 130), (130, 76, 130)])))
        for i, (r, col) in enumerate(((1500, (190, 120, 130)), (1180, (240, 190, 150)), (820, (120, 150, 220)), (480, (255, 214, 120)))):
            shaded(c, OV(0, 820, r, r * .24), col, 8, .3)
        for i in range(32):
            an = i * .196
            stroke(c, P((820 * math.cos(an), 820 + 197 * math.sin(an)), (1180 * math.cos(an), 820 + 283 * math.sin(an))), 5, (150, 90, 110), 170)
    plane(c, 1000, ground)


def duel_lucii(c, t):
    tl = t - 19.5
    u = tl / 1.1
    courtyard(c, t, -60 + 120 * u, 40, 160 + 120 * u, 3 - 5 * u)
    swing = sm(.48, .8, u)
    c.save()
    c.translate(450 + 40 * u, 1720 + 40 * math.sin(tl * 9))
    c.concat(skia.Matrix.MakeAll(1, 0, 0, 0, 1, 0, 0, -.00022, 1))
    z = 1.4 + .36 * u
    c.scale(z, z)
    soft(c, 0, 8, 150, 26, (20, 10, 60), 130, 14)
    up = 150 - 110 * swing
    lucii(c, ph=t * 8, walk=.4, up=up, look=(0, 0), mouth=.75, tilt=-4 + 8 * swing)
    a = math.radians(-(4 + up))
    hx, hy = 116 + 214 * math.sin(-a), -396 + 214 * math.cos(a)
    sword(c, hx, hy, 30 - 100 * swing + 40, 420, .9)
    c.restore()
    if 0 < swing < 1:
        q = skia.Path()
        q.addArc(skia.Rect.MakeLTRB(90, 520, 1010, 1440), 200, 190 * swing)
        neon(c, q, NEON[1], 18)


def duel_purse(c, t):
    tl = t - 20.6
    hit = wf(7, 'purse') - 20.6 + .04
    courtyard(c, t, 40, 60, 260, -3, 2)
    wind = sm(0, hit, tl)
    ang = 120 - 280 * wind * wind
    impact = 0 <= tl - hit < .1
    if impact:
        c.saveLayer(None, skia.Paint(ColorFilter=skia.ColorFilters.Matrix([-1.2, -.6, -.2, 0, 1.3, -1.2, -.6, -.2, 0, 1.3, -1.2, -.6, -.2, 0, 1.3, 0, 0, 0, 1, 0])))
    c.save()
    c.translate(650, 1510)
    c.scale(1.58, 1.58)
    gran_stand(c, t, 12, ang, None, purse, eyes=True, glint=clamp(tl / .4) if tl < .4 else -1)
    c.restore()
    if tl < hit + .02:
        c.save()
        c.translate(250, 1650)
        c.scale(1.34, 1.34)
        lucii(c, up=100, look=(1, 0), mouth=.2 + .7 * wind, scared=wind, shrink=1 - .3 * wind, tilt=5)
        c.restore()
    if impact:
        c.restore()
        speed(c, t, 340, 1000, 70, (255, 255, 255), 255)
    if tl >= hit:
        p = tl - hit
        f = clamp(p / .68)
        c.save()
        c.translate(250 - 330 * f + 620 * f * f, 1250 - 1020 * f)
        c.rotate(760 * f)
        z = 1.1 * (1 - .92 * f)
        c.scale(z, z)
        lucii(c, up=150, mouth=1, scared=1)
        c.restore()
        k = back(p / .16)
        c.save()
        c.translate(320, 1020)
        c.rotate(-10)
        c.scale(k, k)
        star(c, 0, 0, 300, (255, 214, 60))
        text(c, 'BONK!', 124, 0, 42, OUT, 28)
        text(c, 'BONK!', 124, 0, 42, (255, 255, 255), 0, grad=RED)
        c.restore()
        if f >= 1:
            k = 1 + .5 * math.sin((p - .68) * 22)
            star(c, 300, 200, 56 * k, (255, 255, 255))


def hills(c, t, vx, vy, vz, roll=0, ap=2):
    base.sky(c, (92, 40, 190), (255, 110, 120), (255, 214, 120), .56)
    V.x, V.y, V.z, V.roll, V.f, V.ap, V.fg = vx, vy, vz, roll, 900, ap, False

    def far():
        soft(c, -240, -120, 360, 360, (255, 232, 170), 230, 110)
        fill(c, OV(-240, -120, 120, 120), (255, 248, 210))
        for x, y, s in ((-900, -560, 1.4), (500, -660, 1.1), (1200, -420, 1.5), (-300, -760, 1.0)):
            base.cloud(c, x + t * 7, y, s, 225)
        for x in (-860, -640, -420):
            shaded(c, RR(x, -60 - (x % 7) * 20, 150, 330, 22), (130, 90, 170), 7)
            shaded(c, PG([(x - 26, -50), (x + 75, -240), (x + 176, -50)]), (214, 60, 130), 7)
    plane(c, 3000, far)
    for z, y, col, amp in ((2400, 40, (150, 200, 150), 120), (1800, 120, (96, 200, 130), 150), (1300, 240, (70, 196, 120), 170)):
        def lay(y=y, col=col, amp=amp):
            p = skia.Path()
            p.moveTo(-5000, 3000)
            p.lineTo(-5000, y)
            for i in range(-10, 11):
                x = i * 500
                p.quadTo(x - 250, y - amp * (1 + math.sin(i * 1.7)), x, y)
            p.lineTo(5000, 3000)
            p.close()
            c.drawPath(p, skia.Paint(AntiAlias=True, Shader=lin(0, y - amp * 2, 0, y + 800, [mix(col, (255, 220, 150), .4), col, sh(col, .6)])))
            stroke(c, p, 7, sh(col, .55))
        plane(c, z, lay)

    def near():
        c.drawRect(skia.Rect.MakeLTRB(-4000, 330, 4000, 3200), skia.Paint(Shader=lin(0, 330, 0, 1500, [(140, 226, 110), (60, 190, 110), (24, 130, 100)])))
        r = random.Random(6)
        for i in range(120):
            x, y = r.uniform(-2600, 2600), r.uniform(360, 1500)
            s = (y - 300) / 900
            for k in (-1, 0, 1):
                stroke(c, P((x + k * 11 * s, y), (x + k * 24 * s, y - 34 * s)), 6 * s + 1, (40, 170, 100))
            if i % 3 == 0:
                fill(c, OV(x, y - 40 * s, 12 * s, 12 * s), PAL[i % 7])
    plane(c, 900, near)


def army(c, t):
    tl = t - 23.55
    hills(c, t, 0, -40, 40 + 80 * tl / 1.45, 0)
    V.ap = 0
    k = sm(.05, 1.3, tl)
    r = random.Random(8)
    rows = []
    for row in range(9):
        s = .22 + row * .1
        y = 900 + row * 60 + (k * 330)
        for i in range(30):
            x = (i - 15) * (92 + row * 22) + r.uniform(-24, 24)
            rows.append((y, x, s, i))
    for y, x, s, i in rows:
        jog = abs(math.sin(t * 11 + i)) * 22 * s
        mini(c, 540 + x, y - jog, s, PAL[i % 7], PAL[(i + 3) % 7], 150, seed=i + 1, sw=i % 3 == 0)
    c.save()
    c.translate(540, 1780)
    c.scale(1.2, 1.2)
    c.scale(1, 1)
    p = RR(-160, -640, 320, 660, 110)
    gran_back_stand(c, t)
    c.restore()
    n = int(1000 * sm(.1, 1.3, tl))
    c.save()
    c.translate(540, 300)
    k2 = back(tl / .2)
    c.scale(k2, k2)
    shaded(c, RR(-360, -96, 720, 192, 60), (40, 26, 110), 10)
    neon(c, RR(-338, -74, 676, 148, 46), NEON[0], 6)
    text(c, f'{n:,} PLAYERS', 72, 0, 26, (255, 255, 255), 0, grad=YEL)
    c.restore()


def gran_back_stand(c, t):
    for sx in (-1, 1):
        shaded(c, RR(sx * 62 - 36, -120, 72, 84, 20), (255, 120, 170), 8, .7)
        shaded(c, RR(sx * 62 - 60, -48, 122, 52, 24), NEON[4], 8, .9)
    shaded(c, RR(-164, -226, 328, 134, 54), (255, 110, 170), 10)
    shaded(c, RR(-140, -398, 280, 210, 66), LAV, 10)
    for sx in (-1, 1):
        shaded(c, RR(sx * 158 - 40, -372, 80, 196, 34), LAV, 9)
    shaded(c, OV(0, -708, 66, 56), (246, 240, 255), 9, .7)
    fill(c, RR(-66, -700, 132, 22, 10), NEON[0])
    h = base_hair()
    stroke(c, h, 18)
    shaded(c, h, (246, 240, 255), 0, .7)
    hb = RR(-130, -600, 260, 220, 90)
    shaded(c, hb, (246, 240, 255), 9, .6)
    c.save()
    c.clipPath(hb, skia.ClipOp.kIntersect, True)
    for x, y in ((-70, -560), (10, -580), (80, -540), (-92, -470), (-16, -490), (60, -450), (-40, -410), (30, -400)):
        q = skia.Path()
        q.addArc(skia.Rect.MakeLTRB(x - 44, y - 44, x + 44, y + 44), 200, 150)
        stroke(c, q, 6, (196, 186, 236), 220)
    c.restore()
    band = skia.Path()
    band.moveTo(-146, -520)
    band.cubicTo(-132, -716, 132, -716, 146, -520)
    stroke(c, band, 28)
    stroke(c, band, 16, (40, 34, 90))
    neon(c, band, NEON[1], 5)
    for sx in (-1, 1):
        shaded(c, RR(sx * 144 - 26, -530, 52, 96, 24), (40, 34, 90), 8, .7)


def base_hair():
    return A.hair_cloud()


def army2(c, t):
    tl = t - 25.0
    hills(c, t, 40 - 40 * tl, 200, 420, 4, 2)
    r = random.Random(13)
    items = []
    for i in range(70):
        depth = r.uniform(0, 1)
        items.append((depth, (r.uniform(-1, 1)) * 760, i))
    items.sort()
    for d, x, i in items:
        dd = (d + tl * .42) % 1
        s = .3 + dd * dd * 3.7
        y = 1040 + dd * dd * 980
        mini(c, 540 + x * (.4 + dd * 1.5), y - abs(math.sin(t * 13 + i)) * 28 * s, s, PAL[i % 7], PAL[(i + 3) % 7], 150, seed=i + 1, sw=i % 2 == 0)
    speed(c, t, 540, 1000, 28, (255, 255, 255), 110)


def cookies_shot(c, t):
    tl = t - 26.35
    hills(c, t, 0, 260, 460 + 40 * tl, -3, 2)
    glow = sm(.2, .6, tl)
    rays(c, 540, 500, t, (255, 226, 150), 90 * glow)
    r = random.Random(22)
    for i in range(16):
        x = r.uniform(30, 1050)
        y = r.uniform(700, 1500)
        s = r.uniform(.8, 1.5)
        frozen = 1 - .96 * glow
        mini(c, x, y + math.sin(t * 9 * frozen + i) * 18, s, PAL[i % 7], PAL[(i + 3) % 7], 150, seed=i + 1, sw=True)
    c.save()
    c.translate(540, 1740)
    c.concat(skia.Matrix.MakeAll(1, 0, 0, 0, 1, 0, 0, -.00024, 1))
    c.scale(1.9, 1.9)
    arm = 26 + 140 * back(tl / .34)
    gran_stand(c, t, 18, arm, None, lambda cc: (cc.save(), cc.translate(-96, -250), tray(cc, t), cc.restore()), glint=clamp((tl - .5) / .4) if tl > .5 else -1)
    c.restore()
    r = random.Random(2)
    for i in range(22):
        x, y = r.uniform(120, 960), r.uniform(150, 900)
        k = abs(math.sin(t * 3 + i))
        star(c, x, y, 18 * k * glow, (255, 240, 170))


def picnic(c, t):
    tl = t - 28.0
    hills(c, t, 0, 90 - 60 * tl / 2.1, 200 + 70 * tl / 2.1, 0, 1.5)
    sit = sm(.2, .76, tl)
    r = random.Random(30)
    rows = 8
    for row in range(rows):
        s = .34 + row * .15
        y = 900 + row * row * 12 + row * 56
        for i in range(10 - row // 2):
            x = 60 + i * (118 + row * 24) + r.uniform(-20, 20) + (row % 2) * 40
            if row == 4 and 3 <= i <= 5:
                continue
            b = RR(x - 76 * s, y - 16 * s, 152 * s, 40 * s, 12 * s)
            if sit > .3:
                fill(c, b, PAL[(i + row) % 7], 220)
                for k in range(4):
                    fill(c, RR(x - 76 * s + k * 40 * s, y - 16 * s, 16 * s, 40 * s, 3 * s), (255, 255, 255), 150)
            jump = (1 - sit) * abs(math.sin(t * 11 + i)) * 30 * s
            mini(c, x, y - jump, s, PAL[(i * 3 + row) % 7], PAL[(i + row + 3) % 7], 150 * (1 - sit) + 62 * sit + 8 * math.sin(t * 7 + i) * sit, sit > .5, i + row + 1, sw=sit < .3)
            if sit > .6:
                cookie(c, x + 26 * s, y - 92 * s + 4 * math.sin(t * 7 + i) * s, 19 * s, i * 20, True)
    c.save()
    c.translate(540, 1270)
    c.scale(1.06, 1.06)
    gran_stand(c, t, 18, 58, None, lambda cc: (cc.save(), cc.translate(10, 10), cc.scale(.56, .56), tray(cc, t), cc.restore()), eyes=False)
    c.restore()
    rr = random.Random(5)
    for i in range(16):
        ph = (t * .5 + rr.random()) % 1
        x, y = rr.uniform(40, 1040), 1500 - ph * 1100
        base.heart(c, x + 20 * math.sin(t * 2 + i), y, .62 * (1 - ph) + .22)


def subscribe(c, t):
    tl = t - 30.1
    c.drawRect(skia.Rect.MakeWH(W, H), skia.Paint(Shader=lin(0, 0, 0, H, [(255, 214, 130), (255, 130, 110), (214, 60, 130)])))
    r = random.Random(9)
    for i in range(18):
        x, y, s, v = r.uniform(-40, 1120), r.uniform(0, 1920), r.uniform(26, 100), r.uniform(40, 170)
        cookie(c, x, (y + v * tl) % 2000 - 40, s, t * 40 + i * 30)
    press = sm(.9, 1.0, tl) * (1 - sm(1.06, 1.22, tl))
    done = tl >= 1.0
    c.save()
    c.translate(540, 560)
    k = back(tl / .26) * (1 - .08 * press)
    c.scale(k, k)
    col = (232, 42, 66) if not done else (90, 90, 120)
    shaded(c, RR(-440, -140, 880, 280, 92), col, 13)
    label = 'SUBSCRIBE' if not done else 'SUBSCRIBED'
    text(c, label, 110 if not done else 100, 54, 40, (255, 255, 255), 0)
    b = skia.Path()
    b.moveTo(-340, 44)
    b.cubicTo(-300, 30, -316, -60, -270, -60)
    b.cubicTo(-224, -60, -240, 30, -200, 44)
    b.close()
    shaded(c, b, (255, 214, 60), 8)
    shaded(c, OV(-270, 58, 18, 15), (255, 214, 60), 6)
    c.restore()
    if tl < 1.26:
        cx, cy = 1000 - 300 * sm(.3, .9, tl), 960 - 340 * sm(.3, .9, tl)
        c.save()
        c.translate(cx, cy)
        c.rotate(-16)
        cur = PG([(0, 0), (0, 150), (40, 116), (72, 188), (106, 172), (74, 104), (122, 100)])
        shaded(c, cur, (255, 255, 255), 9, .4)
        c.restore()
    if done:
        p = (tl - 1.0)
        y = -240 + min(1, p / .3) ** 2 * 1560
        if p >= .3:
            y = 1320 - abs(math.sin((p - .3) * 7)) * 110 * math.exp(-(p - .3) * 3.5)
        cookie(c, 640, y, 210, p * 180)
        if p >= .3:
            rr = random.Random(2)
            for i in range(18):
                an = rr.uniform(3.2, 6.2)
                l = 460 * min(1, (p - .3) * 2.4)
                fill(c, OV(640 + l * rr.uniform(.4, 1.1) * math.cos(an), 1500 + l * rr.uniform(.4, 1.1) * math.sin(an) + 400 * (p - .3) ** 2, 18, 15), (214, 148, 80))
    c.save()
    c.translate(190, 2120 - 180 * sm(.1, .4, tl))
    c.scale(1.12, 1.12)
    lucii(c, up=20, look=(.8, -.5), mouth=.5 if done else 0, only_head=False)
    c.restore()


def final_hit(c, t):
    tl = t - 33.4
    th = wf(12, 'hit') - 33.4 + .05
    k = clamp(tl / th)
    V.x, V.y, V.z, V.roll, V.f, V.ap, V.fg = 40 - 80 * k, -40 + 40 * k, 400 + 120 * k, 3 - 6 * k, 700, 4, False

    def chair():
        c.save()
        c.translate(0, 420)
        c.scale(1.2, 1.2)
        gran_front(c, t, 0, -1, 0)
        c.restore()

    impact = 0 <= tl - th < .12
    if impact:
        c.saveLayer(None, skia.Paint(ColorFilter=skia.ColorFilters.Matrix([-1.2, -.6, -.2, 0, 1.3, -1.2, -.6, -.2, 0, 1.3, -1.2, -.6, -.2, 0, 1.3, 0, 0, 0, 1, 0])))
    A.arena(c, t + 20, 1, 1, .55, .9, chair)
    if tl < th + .12:
        x, y = 90 + 420 * k * k, 1500 - 520 * math.sin(k * 3.0) * .9 + 60 * k
        c.save()
        c.translate(x, y)
        c.rotate(14 * k)
        z = 1.5 - .5 * k
        c.scale(z, z)
        lucii(c, up=150, look=(.8, 0), mouth=.8, tilt=6)
        a = math.radians(-(4 + 150))
        sword(c, 116 + 214 * math.sin(-a), -396 + 214 * math.cos(a), 30 + 110 * k, 430, 1)
        c.restore()
    if impact:
        c.restore()
        speed(c, t, 560, 900, 80, (255, 255, 255), 255)
    if tl >= th + .12:
        c.save()
        c.translate(560, 1000)
        c.scale(1.3, 1.3)
        for i in range(10):
            an = i * .628 + tl * 2
            fill(c, OV(300 * math.cos(an), 300 * math.sin(an), 13, 13), (255, 214, 60), 200)
        c.restore()
        c.save()
        c.translate(220, 1560)
        c.rotate(-8)
        c.scale(1.26, 1.26)
        lucii(c, look=(.8, -.2), scared=.6, mouth=.5)
        c.restore()


def hp_bar(c, y, frac, hit, t):
    shaded(c, RR(46, y, 988, 170, 60), (36, 24, 90), 11)
    in_ = RR(70, y + 24, 940, 122, 44)
    fill(c, in_, (18, 10, 50))
    c.save()
    c.clipPath(in_, skia.ClipOp.kIntersect, True)
    c.drawRect(skia.Rect.MakeXYWH(70, y + 24, 940 * frac, 122), skia.Paint(Shader=lin(0, y + 24, 0, y + 146, [(150, 255, 170), (40, 220, 120), (14, 150, 100)])))
    fill(c, RR(70, y + 34, 940 * frac, 22, 11), (255, 255, 255), 120)
    c.restore()
    stroke(c, in_, 6, (255, 255, 255), 90)
    text(c, 'GRANNY_B', 58, 110, y - 26, (255, 255, 255), 10, left=True)
    text(c, 'HP 999,999 / 999,999', 56, 540, y + 106, (255, 255, 255), 9)


def health(c, t):
    tl = t - 35.3
    c.drawRect(skia.Rect.MakeWH(W, H), skia.Paint(Shader=lin(0, 0, 0, H, [(14, 8, 66), (90, 16, 130), (190, 30, 130)])))
    c.save()
    c.translate(560, 1880)
    z = 1.9 + .1 * tl
    c.scale(z, z)
    gran_stand(c, t, 12, 106, None, tea, eyes=False, tilt=-3)
    c.restore()
    steam(c, 420, 1010, t, 1.4)
    hp_bar(c, 250, 1, tl, t)
    if .22 < tl < .7:
        p = (tl - .22) / .48
        text(c, '-1', 130, 880, 560 - 110 * p, OUT, 20)
        text(c, '-1', 130, 880, 560 - 110 * p, (255, 255, 255), 0, grad=RED)
    if tl > .72:
        k = back((tl - .72) / .16)
        c.save()
        c.translate(240, 640)
        c.rotate(-7)
        c.scale(k, k)
        text(c, '+1', 120, 0, 0, OUT, 20)
        text(c, '+1', 120, 0, 0, (255, 255, 255), 0, grad=GRN)
        c.restore()
    c.save()
    c.translate(150, 1780)
    c.rotate(-16)
    p = 1
    sword(c, 0, 0, 12, 300)
    fill(c, PG([(-60, -180), (60, -210), (60, -360), (-60, -360)]), (130, 22, 130), 0)
    c.restore()


def cable_path(x):
    return 840 + 120 * math.sin(x * .0042) + 50 * math.sin(x * .011)


def cable(c, t):
    tl = t - 36.95
    u = tl / 2.55
    cam = 1700 * u * u * (3 - 2 * u) * .95 + 160 * u
    c.drawRect(skia.Rect.MakeWH(W, H), skia.Paint(Shader=lin(0, 0, 0, H, [(10, 6, 40), (34, 14, 90), (16, 8, 56)])))
    for i in range(40):
        x = i * 120 - (cam * .5) % 120
        stroke(c, P((x, 500), (540 + (x - 540) * 3.6, 1960)), 3, (100, 70, 200), 90)
    for k in range(9):
        y = 500 + k * k * 18
        stroke(c, P((-20, y), (1100, y)), 3, (100, 70, 200), 90)
    c.drawRect(skia.Rect.MakeWH(W, 500), skia.Paint(Shader=lin(0, 0, 0, 500, [(24, 12, 90), (70, 20, 130)])))
    for i in range(16):
        x = (i * 160 - cam * .3) % 1400 - 160
        on = math.sin(t * 6 + i) > 0
        fill(c, OV(x, 450, 12, 12), NEON[i % 5] if on else (50, 36, 110))
    if tl < .9:
        c.save()
        c.translate(190 - cam * 1.0, 880)
        c.scale(1.14, 1.14)
        gran_back(c, t)
        c.restore()
    q = skia.Path()
    x0 = -100
    q.moveTo(x0, cable_path(x0 + cam))
    end = 2100 - cam
    x = x0
    while x < min(1200, end):
        x += 26
        q.lineTo(x, cable_path(x + cam))
    stroke(c, q, 40)
    stroke(c, q, 25, (60, 54, 110))
    neon(c, q, NEON[1], 5, 220)
    pulse = (t * 500) % 1200
    soft(c, pulse - 60, cable_path(pulse - 60 + cam), 44, 44, NEON[1], 240, 14)
    if end < 1200:
        ey = cable_path(2100)
        c.save()
        c.translate(end, ey)
        shaded(c, RR(-14, -44, 110, 88, 24), (84, 78, 140), 8)
        for k in (-20, 20):
            shaded(c, RR(92, k - 10, 76, 20, 8), (255, 214, 120), 6)
        c.restore()
    c.save()
    bob = abs(math.sin(t * 7)) * 22
    c.translate(320 + 60 * u, 1800 - bob)
    c.scale(1.08, 1.08)
    soft(c, 0, 8, 150, 24, (0, 0, 20), 170, 14)
    lucii(c, ph=t * 7, walk=.7, up=30, look=(.9, -.5), mouth=.3, scared=.4)
    c.restore()
    c.drawRect(skia.Rect.MakeWH(W, H), skia.Paint(Shader=rad(620, 1050, 1000, [((0, 0, 0), 0), ((0, 0, 0), 0), ((0, 0, 20), 170)], [0, .6, 1])))


def plug(c, t):
    tl = t - 39.5
    c.drawRect(skia.Rect.MakeWH(W, H), skia.Paint(Color=C((6, 4, 26))))
    fill(c, PG([(460, -40), (640, -40), (980, 1500), (120, 1500)]), (214, 214, 255), 34)
    z = 1 + .08 * tl
    c.save()
    c.translate(540, 960)
    c.scale(z, z)
    c.translate(-540, -960)
    fill(c, RR(-40, 1320, 1200, 700, 0), (22, 12, 60))
    w = RR(660, 330, 320, 460, 56)
    shaded(c, w, (214, 214, 236), 13, .7)
    for y in (470, 650):
        shaded(c, OV(820, y, 74, 74), (246, 246, 255), 7)
        for sx in (-1, 1):
            fill(c, RR(820 + sx * 24 - 8, y - 28, 16, 56, 5), OUT)
    q = skia.Path()
    q.moveTo(-60, 1160)
    q.cubicTo(180, 1130, 240, 1320, 360, 1240)
    stroke(c, q, 50)
    stroke(c, q, 32, (60, 54, 110))
    neon(c, q, NEON[1], 6)
    c.save()
    c.translate(360, 1220)
    c.rotate(-24)
    c.scale(2.1, 2.1)
    shaded(c, RR(-14, -44, 110, 88, 24), (84, 78, 140), 8)
    for k in (-20, 20):
        shaded(c, RR(92, k - 10, 76, 20, 8), (255, 214, 120), 6)
    c.restore()
    dust = random.Random(4)
    for i in range(30):
        x, y = dust.uniform(160, 960), dust.uniform(40, 1500)
        fill(c, OV(x + 16 * math.sin(t + i), y - t * 8 % 60, 4, 4), (255, 255, 255), 120)
    c.restore()


def lucii_shock(c, t):
    tl = t - 40.45
    bokeh(c, t, (6, 4, 40), (60, 10, 90), 18, 14)
    z = 3.25 + .35 * tl
    c.save()
    c.translate(540 + math.sin(t * 60) * 6, 900)
    c.scale(z, z)
    c.translate(0, 530)
    lucii(c, only_head=True, scared=1, mouth=1, shrink=.46, look=(0, 0))
    c.restore()


def creator1(c, t):
    tl = t - 41.4
    bokeh(c, t, (40, 16, 130), (190, 40, 150), 20, 18)
    z = 3.05 + .3 * tl
    c.save()
    c.translate(540, 990)
    c.scale(z, z)
    c.translate(0, 480)
    shaded(c, RR(-190, -360, 380, 330, 90), LAV, 10)
    gran_head(c, 0, clamp((tl - .4) / .4) if .4 < tl < .8 else -1, False, 1, tl < .3 or tl > .9)
    c.restore()


def creator2(c, t):
    tl = t - 42.7
    u = tl / 2.15
    c.drawRect(skia.Rect.MakeWH(W, H), skia.Paint(Shader=lin(0, 0, 0, H, [(10, 40, 120), (30, 90, 200), (16, 40, 120)])))
    z = 1 + .06 * u
    for i in range(-2, 30):
        x = i * 90 + (t * 26) % 90
        stroke(c, P((x, -20), (x, 1960)), 2.5, (130, 200, 255), 110)
    for i in range(-2, 40):
        y = i * 90 + (t * 26) % 90
        stroke(c, P((-20, y), (1100, y)), 2.5, (130, 200, 255), 110)
    r = random.Random(3)
    for i in range(30):
        x, y, w = r.uniform(-20, 900), r.uniform(0, 1880), r.uniform(120, 300)
        col = NEON[i % 5]
        fill(c, RR(x, (y - t * 60) % 2000 - 40, w, 15, 7), col, 170)
        fill(c, RR(x + w + 16, (y - t * 60) % 2000 - 40, w * .4, 15, 7), (255, 255, 255), 130)
    for i, (x, y) in enumerate(((180, 500), (900, 460), (130, 1170), (950, 1190))):
        k = back((tl - .1 - i * .13) / .24)
        if k <= .05:
            continue
        c.save()
        c.translate(x, y + 16 * math.sin(t * 2 + i))
        c.scale(k, k)
        stroke(c, RR(-130, -130, 260, 260, 40), 6, (200, 240, 255), 200)
        if i == 0:
            sword(c, 0, 90, 30, 200)
        elif i == 1:
            cookie(c, 0, 0, 90, 20)
        elif i == 2:
            mini(c, 0, 100, 1.5, PAL[1], PAL[4], 30, seed=2)
        else:
            tree(c, 0, 110, .8, PAL[2])
        c.restore()
    rise = sm(.05, .8, tl)
    rays(c, 540, 1000, t, (255, 236, 170), 66 * rise)
    c.save()
    c.translate(540, 1610 - 170 * rise)
    c.scale(1.4, 1.4)
    soft(c, 0, 60, 420, 60, NEON[1], 240, 28)
    gran_front(c, t, 0, -1, 0)
    c.restore()
    k = back((tl - .86) / .2)
    if k > .05:
        c.save()
        c.translate(540, 290)
        c.rotate(-3)
        c.scale(k, k)
        shaded(c, RR(-430, -112, 860, 224, 70), (255, 190, 40), 12)
        text(c, 'CREATOR', 136, 0, 50, OUT, 22)
        text(c, 'CREATOR', 136, 0, 50, (255, 255, 255), 0)
        c.restore()


def comment(c, t):
    tl = t - 44.85
    c.drawRect(skia.Rect.MakeWH(W, H), skia.Paint(Shader=lin(0, 0, 0, H, [(60, 30, 200), (220, 60, 170)])))
    r = random.Random(7)
    for i in range(16):
        x, y, s, v = r.uniform(-40, 1120), r.uniform(0, 1900), r.uniform(26, 92), r.uniform(100, 280)
        cookie(c, x, (y + v * tl) % 2000 - 60, s, t * 50 + i * 20)
    k = back(tl / .26)
    c.save()
    c.translate(540, 830)
    c.rotate(-2)
    c.scale(k, k)
    p = RR(-470, -420, 940, 840, 80)
    shaded(c, p, (248, 246, 255), 13, .4)
    text(c, 'Comments', 62, -410, -320, (60, 40, 110), 0, left=True)
    stroke(c, P((-430, -280), (430, -280)), 5, (210, 200, 240))
    names = (('ToastyFan', 'she is unbeatable'), ('Pip_07', 'give me a cookie pls'))
    for i, (n, m) in enumerate(names):
        y = -200 + i * 170
        shaded(c, OV(-380, y + 20, 52, 52), PAL[i * 2 + 1], 6, .7)
        text(c, n, 44, -300, y + 2, (60, 40, 110), 0, left=True)
        text(c, m, 40, -300, y + 58, (120, 110, 150), 0, left=True)
    full = 'COOKIE'
    n = int(clamp((tl - .6) / .7) * 6)
    q = RR(-430, 160, 860, 200, 60)
    fill(c, q, (232, 228, 250))
    stroke(c, q, 8, (100, 70, 210))
    if n:
        text(c, full[:n], 108, -388, 298, (232, 40, 110), 0, left=True)
    if int(t * 4) % 2 and n < 6:
        fill(c, RR(-380 + n * 82, 214, 10, 92, 4), (100, 70, 210))
    c.restore()
    c.save()
    c.translate(880, 1820 - 200 * sm(.2, .5, tl))
    c.scale(1.08, 1.08)
    gran_stand(c, t, 16, 44, None, lambda cc: cookie(cc, 0, -6, 76, t * 20), wink=1 if 1.5 < tl < 1.95 else 0)
    c.restore()


def lose_again(c, t):
    tl = t - 47.3
    V.x, V.y, V.z, V.roll, V.f, V.ap, V.fg = 0, -100, 300, 0, 500, 7, False
    A.arena(c, t + 20, 1, 1)
    k = sm(1.2, 1.9, tl)
    c.save()
    c.translate(540, 1910)
    z = 2.3 + .2 * tl
    c.scale(z, z)
    gran_stand(c, t, 16, 26, None, None, wink=1 if .55 < tl < .9 else 0, glint=clamp((tl - 1) / .3) if tl > 1 else -1)
    c.restore()
    zc = 1.5 + 6.5 * k * k
    c.save()
    c.translate(540, 1300 - 280 * k)
    c.rotate(-7 + 7 * k)
    c.scale(zc, zc)
    controller(c, t, 0, 0, 1.0)
    c.restore()


SHOTS = [(0.0, 1.7, hook_board), (1.7, 4.15, hook_lucii), (4.15, 6.4, reveal), (6.4, 8.9, gag), (8.9, 10.35, versus),
         (10.35, 12.2, lambda c, t: card(c, t, t - 10.35, 'ROUND 1', 'SPEED RACE', (20, 150, 240), (10, 110, 220), YEL, ic_wing(c))),
         (12.2, 13.25, race_lucii), (13.25, 14.4, race_tea), (14.4, 15.4, race_step), (15.4, 17.6, race_finish),
         (17.6, 19.5, lambda c, t: card(c, t, t - 17.6, 'ROUND 2', 'SWORD FIGHT', (232, 50, 110), (190, 30, 90), YEL, ic_swords(c))),
         (19.5, 20.6, duel_lucii), (20.6, 22.2, duel_purse),
         (22.2, 23.55, lambda c, t: card(c, t, t - 22.2, 'ROUND 3', 'THE WHOLE SERVER', (120, 60, 230), (90, 40, 200), YEL, ic_army(c))),
         (23.55, 25.0, army), (25.0, 26.35, army2), (26.35, 28.0, cookies_shot), (28.0, 30.1, picnic), (30.1, 32.25, subscribe),
         (32.25, 33.4, lambda c, t: card(c, t, t - 32.25, 'FINAL ROUND', 'YOU VS GRANNY', (30, 12, 70), (70, 14, 110), RED, ic_crown(c))),
         (33.4, 35.3, final_hit), (35.3, 36.95, health), (36.95, 39.5, cable), (39.5, 40.45, plug), (40.45, 41.4, lucii_shock),
         (41.4, 42.7, creator1), (42.7, 44.85, creator2), (44.85, 47.3, comment), (47.3, 49.35, lose_again),
         (49.35, 49.7, lambda c, t: hook_board(c, t - 49.35))]


def star_path(cx, cy, R, rot=0.0):
    pts = []
    for i in range(10):
        r = R if i % 2 == 0 else R * .5
        a = -1.5708 + i * .6283 + rot
        pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return PG(pts)


def img(c, im, a=255, x=0.0, y=0.0, s=1.0):
    c.save()
    c.translate(540 + x, 960 + y)
    c.scale(s, s)
    c.translate(-540, -960)
    c.drawImageRect(im, skia.Rect.MakeWH(OW, OH), skia.Rect.MakeWH(W, H), LIN, skia.Paint(Alphaf=a / 255))
    c.restore()


def t_whip(c, a, b, p, d):
    e = p * p * (3 - 2 * p)
    bl = 90 * math.sin(p * math.pi)
    c.saveLayer(None, skia.Paint(ImageFilter=skia.ImageFilters.Blur(bl + .1, 1)))
    img(c, a, 255, -d * W * e)
    img(c, b, 255, d * W * (1 - e))
    c.restore()


def t_zoom(c, a, b, p):
    e = p * p * (3 - 2 * p)
    bl = 34 * math.sin(p * math.pi)
    c.saveLayer(None, skia.Paint(ImageFilter=skia.ImageFilters.Blur(bl + .1, bl + .1)))
    img(c, b, 255, 0, 0, .7 + .3 * e)
    img(c, a, 255 * (1 - e), 0, 0, 1 + 1.7 * e * e)
    c.restore()


def t_star(c, a, b, p, col=(255, 214, 60), cx=540, cy=900):
    img(c, a)
    R = 2500 * p ** 2.2
    s = star_path(cx, cy, R, p * 2.2)
    c.save()
    c.clipPath(s, skia.ClipOp.kIntersect, True)
    img(c, b)
    c.restore()
    stroke(c, s, 44)
    stroke(c, s, 28, col)


def t_close(c, a, b, p, cx=300, cy=200):
    if p < .5:
        R = 2500 * (1 - p * 2) ** 2.2
        c.drawRect(skia.Rect.MakeWH(W, H), skia.Paint(Color=C((10, 6, 40))))
        s = star_path(cx, cy, R + 1, p * 3)
        c.save()
        c.clipPath(s, skia.ClipOp.kIntersect, True)
        img(c, a)
        c.restore()
        stroke(c, s, 24, (255, 255, 255))
    else:
        R = 2500 * (p * 2 - 1) ** 2.2
        c.drawRect(skia.Rect.MakeWH(W, H), skia.Paint(Color=C((10, 6, 40))))
        s = star_path(540, 900, R + 1, p * 3)
        c.save()
        c.clipPath(s, skia.ClipOp.kIntersect, True)
        img(c, b)
        c.restore()
        stroke(c, s, 24, (255, 255, 255))


def t_diag(c, a, b, p, cols):
    img(c, a)
    e = p * p * (3 - 2 * p)
    x = -700 + e * 2500
    edge = [(x + 300, -40), (x - 500, 1960)]
    q = PG([(-900, -40), edge[0], edge[1], (-900, 1960)])
    c.save()
    c.clipPath(q, skia.ClipOp.kIntersect, True)
    img(c, b)
    c.restore()
    for i, col in enumerate(cols):
        o = i * 56
        fill(c, PG([(x + 300 + o, -40), (x + 346 + o, -40), (x - 454 + o, 1960), (x - 500 + o, 1960)]), col)


def t_slam(c, a, b, p, cols):
    n = 8
    w = W / n
    img(c, a if p < .5 else b)
    for i in range(n):
        d = (i % 2) * .08 + i * .012
        k = 1 - abs(2 * clamp((p - d) / (1 - .18)) - 1)
        h = (H + 40) * k ** .55
        y = -20 if i % 2 == 0 else H + 20 - h
        fill(c, RR(i * w - 2, y, w + 4, h, 0), cols[i % len(cols)])
        fill(c, RR(i * w + w * .4, y, 8, h, 0), (255, 255, 255), 90)


def t_glitch(c, a, b, p, seed):
    r = random.Random(seed)
    img(c, a if p < .5 else b)
    y = 0
    while y < H:
        h = r.uniform(26, 190)
        c.save()
        c.clipRect(skia.Rect.MakeXYWH(-40, y, W + 80, h))
        src = b if r.random() < p else a
        off = r.uniform(-150, 150) * math.sin(p * math.pi)
        img(c, src, 255, off)
        if r.random() < .36:
            fill(c, RR(-40, y, W + 80, h, 0), NEON[r.randrange(5)], 80)
        c.restore()
        y += h


def t_cookie(c, a, b, p):
    e = p * p * (3 - 2 * p)
    cx = -980 + e * 3060
    img(c, a)
    c.save()
    c.clipRect(skia.Rect.MakeLTRB(-40, -40, cx, 1960))
    img(c, b)
    c.restore()
    cookie(c, cx, 960, 1040, e * 420)
    r = random.Random(4)
    for i in range(40):
        x = cx - r.uniform(900, 1400)
        y = r.uniform(0, 1920)
        s = r.uniform(10, 38)
        fill(c, OV(x, y, s, s * .8), (214, 148, 80))


def t_flash(c, a, b, p, col=(255, 255, 255)):
    img(c, a if p < .5 else b)
    c.drawRect(skia.Rect.MakeWH(W, H), skia.Paint(Color=C(col, 255 * (1 - abs(2 * p - 1)))))


def t_tear(c, a, b, p):
    img(c, a)
    e = p * p * (3 - 2 * p)
    y = 2100 - e * 2360
    r = random.Random(6)
    pts = [(-40, y)]
    x = -40
    while x < W + 40:
        x += r.uniform(50, 120)
        pts.append((x, y + r.uniform(-62, 62) + (x - 540) * .12))
    q = PG(pts + [(W + 40, 2000), (-40, 2000)])
    c.save()
    c.clipPath(q, skia.ClipOp.kIntersect, True)
    img(c, b)
    c.restore()
    e2 = P(*pts)
    stroke(c, e2, 58, (40, 20, 70), 90)
    stroke(c, e2, 34, (255, 252, 244))


BLU, PNKS, GLD = [(20, 110, 240), (40, 220, 255)], [(232, 40, 130), (255, 214, 60)], [(255, 190, 40), (255, 90, 90)]
TR = [(1.7, .24, lambda c, a, b, p: t_glitch(c, a, b, p, 1)), (4.15, .3, lambda c, a, b, p: t_whip(c, a, b, p, 1)), (6.4, .3, t_zoom),
      (8.9, .36, lambda c, a, b, p: t_star(c, a, b, p)), (10.35, .36, lambda c, a, b, p: t_slam(c, a, b, p, BLU)),
      (12.2, .3, lambda c, a, b, p: t_diag(c, a, b, p, [(255, 255, 255), (255, 214, 60), (255, 72, 110)])), (13.25, .28, lambda c, a, b, p: t_whip(c, a, b, p, -1)),
      (14.4, .12, t_flash), (15.4, .34, t_tear), (17.6, .36, lambda c, a, b, p: t_slam(c, a, b, p, PNKS)),
      (19.5, .3, lambda c, a, b, p: t_diag(c, a, b, p, [(255, 255, 255), (255, 72, 110), (120, 60, 230)])), (20.6, .1, t_flash),
      (22.2, .5, lambda c, a, b, p: t_close(c, a, b, p, 300, 200)), (23.55, .3, lambda c, a, b, p: t_diag(c, a, b, p, [(255, 214, 60), (255, 255, 255), (232, 40, 130)])),
      (25.0, .1, t_flash), (26.35, .3, t_zoom), (28.0, .28, lambda c, a, b, p: t_whip(c, a, b, p, 1)), (30.1, .48, t_cookie),
      (32.25, .36, lambda c, a, b, p: t_slam(c, a, b, p, [(30, 12, 70), (232, 40, 90)])), (33.4, .3, lambda c, a, b, p: t_diag(c, a, b, p, [(232, 40, 90), (255, 255, 255), (60, 30, 130)])),
      (35.3, .12, t_flash), (36.95, .34, t_zoom), (40.45, .1, t_flash), (41.4, .24, lambda c, a, b, p: t_glitch(c, a, b, p, 2)), (42.7, .34, t_tear),
      (44.85, .46, t_cookie), (47.3, .36, lambda c, a, b, p: t_star(c, a, b, p, (255, 90, 170))), (49.35, .22, lambda c, a, b, p: t_star(c, a, b, p, (60, 226, 255), 540, 1000))]


def shot_at(t):
    for a, b, f in SHOTS:
        if a <= t < b:
            return f
    return SHOTS[-1][2]


def raw(fn, t):
    s = skia.Surface(OW, OH)
    c = s.getCanvas()
    c.scale(K, K)
    fn(c, t)
    return s.makeImageSnapshot()


def scene(c, t):
    for b, d, fn in TR:
        if b - d / 2 <= t < b + d / 2:
            p = (t - (b - d / 2)) / d
            fn(c, raw(shot_at(b - .001), t), raw(shot_at(b + .001), t), p)
            break
    else:
        shot_at(t)(c, t)
    c.drawRect(skia.Rect.MakeWH(W, H), skia.Paint(Shader=rad(540, 900, 1270, [((0, 0, 0), 0), ((0, 0, 0), 0), ((12, 0, 44), 120)], [0, .62, 1])))


EMPH = {'lost': RED, 'grandma': PNK, 'million': YEL, 'why': CYN, 'top': YEL, 'player': YEL, 'power': CYN, 'button': CYN, 'challenge': RED, 'sprint': CYN, 'tea': GRN, 'step': YEL,
        'finish': YEL, 'swing': CYN, 'swings': PNK, 'purse': PNK, 'server': RED, 'attacks': RED, 'thousand': YEL, 'cookies': BRN, 'cookie': BRN, 'sits': GRN, 'subscribe': RED, 'hit': RED,
        'health': GRN, 'cable': CYN, 'never': RED, 'plugged': RED, 'sweetie': PNK, 'made': YEL, 'game': YEL, 'lose': RED, 'again': RED}
CARDS = [(10.35, 12.2), (17.6, 19.5), (22.2, 23.55), (32.25, 33.4)]


def captions():
    out = []
    for l in TL:
        ws = l['words']
        i = 0
        while i < len(ws):
            w, a, b = ws[i]
            word = w.upper().strip()
            key = w.lower().strip('.,?!')
            j = i + 1
            if key not in EMPH and j < len(ws) and ws[j][0].lower().strip('.,?!') not in EMPH and len(word) + len(ws[j][0]) < 11:
                word += ' ' + ws[j][0].upper()
                b = ws[j][2]
                j += 1
            nxt = ws[j][1] if j < len(ws) else b + .3
            if not any(p <= a < q for p, q in CARDS):
                g = EMPH.get(key, WHT)
                out.append((word.strip(), a, min(nxt, b + .3), g, (-3, 2, -2, 3)[len(out) % 4]))
            i = j
    return out


base.WORDS = captions()
base.scene = scene
base.chat = lambda c, t: None


def frame(i):
    return E.render(i / FPS).toarray(colorType=skia.kRGBA_8888_ColorType).tobytes()


def chunk(k, size=300):
    fn = f'chunks/c{k:02d}.mp4'
    if os.path.exists(fn):
        return
    n0, n1 = k * size, min((k + 1) * size, int(END * FPS))
    p = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', f'{OW}x{OH}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-crf', '15', '-preset', 'medium',
                          '-pix_fmt', 'yuv420p', fn + '.tmp.mp4'], stdin=subprocess.PIPE)
    with Pool(10) as pool:
        for b in pool.imap(frame, range(n0, n1), chunksize=2):
            p.stdin.write(b)
    p.stdin.close()
    p.wait()
    os.replace(fn + '.tmp.mp4', fn)
    print('chunk', k, 'done', flush=True)


def main():
    if '--render' in sys.argv:
        os.makedirs('chunks', exist_ok=True)
        n = math.ceil(END * FPS / 300)
        for k in range(n):
            chunk(k)
        with open('chunks/list.txt', 'w') as f:
            for k in range(n):
                f.write(f"file 'c{k:02d}.mp4'\n")
        subprocess.check_call(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', 'chunks/list.txt', '-c', 'copy', 'video.mp4'])
        return
    only = [float(a) for a in sys.argv[1:]]
    from PIL import Image
    ims = [Image.fromarray(E.render(tt).toarray(colorType=skia.kRGBA_8888_ColorType)).convert('RGB').resize((270, 480), Image.LANCZOS) for tt in only]
    w, h = ims[0].size
    cols = 8
    s = Image.new('RGB', (w * min(cols, len(ims)), h * math.ceil(len(ims) / cols)))
    for i, x in enumerate(ims):
        s.paste(x, ((i % cols) * w, (i // cols) * h))
    s.save('sheet.png')


if __name__ == '__main__':
    main()
