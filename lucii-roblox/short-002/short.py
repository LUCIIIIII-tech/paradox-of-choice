# Lucii Roblox Short 002: "What If Your Lag Escaped Roblox?" 2.5D, 1440x2560, 60fps.
# Run: python short.py 3.2 21.4     (test sheet)
#      python short.py --render     (5-second chunks, skips finished ones, then joins them)
# All characters, worlds, graphics and the story are original to this channel.
import json, math, os, random, subprocess, sys
from multiprocessing import Pool
import numpy as np
import skia
import s1
import base
import engine as E
import arena as A
import fx
from base import C, sh, mix, clamp, sm, back, lin, rad, RR, OV, PG, soft, text, W, H, OUT
from engine import shaded, flat, lucii, lucii_back, OW, OH, K
from arena import plane, neon, SCR, NEON, YEL, WHT, PNK, CYN
from s1 import raw, img, t_whip, t_zoom, t_star, t_diag, t_slam, t_glitch, t_cookie, t_flash, t_tear, cookie, gran_stand, burst, RED, GRN, BRN
from fx import (P, fill, cam, pj, quad, lit, actor, glowdot, shaft, motes, dust, ring, spikes, lines, spinner, lag, mom, dog, bus, monitor, bedroom,
                hall, kitchen, slab, portal, obby, mini_game, lens, BIG)

FPS = 60
TL = json.load(open('timeline.json'))
END = round(TL[-1]['end'] + .4, 2)
NEAREST = skia.SamplingOptions(skia.FilterMode.kNearest)
LINS = skia.SamplingOptions(skia.FilterMode.kLinear)
BLUE_K, WARM_K, PINK_R, RED_K = ((100, 190, 255), 110, 1), ((255, 214, 150), 90, -1), ((255, 60, 170), 150, 1), ((255, 40, 110), 130, 1)


def w(i, k):
    return TL[i]['words'][k][1]


def L(i):
    return TL[i]['start']


READY = w(6, 1)
STUT = [READY, READY + .18, READY + .36, READY + .54]

PING = [(0, 999), (L(1) - .05, 999), (L(1), 38), (L(3), 38), (w(4, 0), 240), (L(5), 262), (L(6), 318), (L(7), 412), (L(8), 470), (L(9), 590), (w(9, 4), 680), (L(10), 700), (w(10, 5), 874),
        (L(11), 874), (w(11, 3), 874.1), (w(11, 3) + .05, 873), (L(12), 874), (L(13), 925), (L(14), 958), (L(15), 978), (L(16), 998), (w(18, 0), 998), (w(18, 0) + .12, 900), (w(18, 2), 900),
        (w(18, 2) + .12, 500), (w(18, 4), 500), (w(18, 4) + .12, 50), (w(18, 5), 50), (w(18, 5) + .12, 1), (w(22, 2), 1), (w(22, 3) + .5, 999), (99, 999)]


def ping(t):
    for (a, x), (b, y) in zip(PING, PING[1:]):
        if a <= t < b:
            return x + (y - x) * (t - a) / max(b - a, 1e-6)
    return 999


# ---------- shared pieces ----------

def ghosts(c, fn, offs, a=90):
    for dx, dy, col in offs:
        c.saveLayer(None, skia.Paint(Alphaf=a / 255, ColorFilter=skia.ColorFilters.Blend(C(col), skia.BlendMode.kSrcIn)))
        c.save()
        c.translate(dx, dy)
        fn()
        c.restore()
        c.restore()


def grade(c, col, a):
    c.drawRect(BIG, skia.Paint(Color=C(col, a)))


def redroom(c, u):
    c.drawRect(BIG, skia.Paint(Shader=rad(540, 800, 1300, [((255, 30, 110), 0), ((150, 0, 60), 130)])))


def big_head(c, z, x, y, s=1.0, key=None, rim=None, rot=0, **kw):
    actor(c, z, x, y, lambda: lucii(c, only_head=True, **kw), s, key, rim, shadow=0, ao=0, rot=rot)


def brows(c, x, y, s, angry=1.0):
    for sx in (-1, 1):
        fx.base.stroke(c, P((x + sx * 150 * s, y - 40 * s * angry), (x + sx * 40 * s, y + 14 * s * angry)), 26 * s, OUT)


def chair():
    shaded(c_[0], RR(-190, -600, 380, 400, 80), (40, 30, 80), 9, .6)
    neon(c_[0], RR(-146, -560, 292, 300, 56), NEON[0], 7)
    shaded(c_[0], RR(-60, -220, 120, 180, 20), (60, 56, 96), 7, .6)


c_ = [None]


def desk_view(c, t, z0, red=0.0, screen=None, head=(0, 0), tilt=0.0):
    cam(120, -780, z0, 780, 1.3)
    bedroom(c, t, red, screen)
    c_[0] = c
    actor(c, 1400, head[0] - 130, head[1] + 30, lambda: lucii_back(c, t * 3, tilt), 1.0, (((255, 60, 120) if red else (120, 200, 255)), 120, 1), None, shadow=0, ao=0)
    actor(c, 1330, -130, 0, chair, 1.0, (((255, 60, 120) if red else (120, 200, 255)), 70, 1), shadow=.9, ao=0)


# ---------- hook ----------

def h_leap(c, t):
    q = int(t * 12) / 12
    cam(30 * math.sin(q * 6), -240, -180 + q * 30, 900, 2.2)
    obby(c, q)
    fn = lambda: lucii(c, scared=1.0, mouth=1.0, up=150, look=(0, 8), walk=0)
    actor(c, 520, 0, 20 + 12 * math.sin(q * 30), fn, 1.0, ((255, 190, 120), 110, 1), PINK_R, shadow=0, ao=50, rot=-9)
    grade(c, (120, 0, 60), 40)


def h_burst(c, t):
    u = t - w(0, 4)
    desk_view(c, t, 620 + u * 150, 1.0)

    def lg():
        c.save()
        c.translate(-40, -840)
        k = 1.2 + 2.6 * back(clamp(u / .45))
        c.scale(k, k)
        lag(c, t, 300)
        c.restore()
    plane(c, 2000, lg)
    lines(c, t, 540, 800, 34, (255, 200, 230), 120)
    redroom(c, u)


def h_scream(c, t):
    u = t - w(0, 6)
    cam(0, -520, 40 - u * 120, 900, 2)
    hall(c, t, 1.0)
    actor(c, 1700, 280, 0, lambda: mom(c, 0, .7), 1.0, shadow=.4)
    actor(c, 1520, -360, 0, lambda: dog(c, 0, 0), .8, shadow=.4)
    grade(c, (150, 0, 80), 80)

    def lg():
        c.save()
        c.translate(0, -1000 + 40 * math.sin(t * 8))
        lag(c, t, 330)
        c.restore()
    plane(c, 2100, lg)
    big_head(c, 600, 0, 80, 1.0, ((255, 120, 170), 90, -1), RED_K, scared=1.0, mouth=1.0, tilt=5 * math.sin(t * 30))
    fx.base.text(c, 'WHY?', 240, 540, 560, (255, 255, 255), 30, grad=RED) if t > w(0, 10) - .05 else None


# ---------- level 999 ----------

def obby_fly(c, t):
    u = t - L(1)
    e = sm(0, 1.9, u)
    cam(-420 + 420 * e, -1350 + 520 * e, -700 + 1000 * e, 1150, 1.2)
    obby(c, t)
    actor(c, 1400, -40, 0, lambda: lucii(c, look=(0, -6), mouth=.3, up=8 + 6 * math.sin(t * 3), walk=0), 1.0, ((255, 170, 110), 120, -1), PINK_R)
    motes(c, t, 24, 3, (255, 220, 170), 170)
    p = pj(800, -1500, 16000)
    lens(c, p[0], p[1], 200)


def sign_shot(c, t):
    u = t - w(1, 5)
    cam(40 * math.sin(u * 3), -1920 + 30 * u, 5300 + 340 * sm(0, .5, u) + 90 * u, 1300, 1.2)
    obby(c, t, True)
    lines(c, t, 540, 960, 26, (255, 255, 255), 90, (640, 900))


def press1(c, t):
    u = t - (L(2) - .05)
    desk_view(c, t, 640 + 70 * u)
    motes(c, t, 16, 5, (160, 210, 255), 120)


def keys(c, t, tp, finger=True, red=False):
    """Close keyboard shot; the jump press happens at time tp."""
    u = t - tp
    c.drawRect(BIG, skia.Paint(Shader=lin(0, 0, 0, H, [(16, 12, 40), (40, 26, 90)])))
    c.translate(0, -240)
    glowdot(c, 540, 700, 900, (90, 150, 255), 170)
    dn = 26 * sm(-.05, 0, u) * (1 - sm(.1, .3, u))
    rows = ((520, 8, .68), (680, 7, .82), (870, 6, 1.0))
    for y, n, s in rows:
        ww = 196 * s
        for i in range(n + 2):
            x = 540 + (i - (n + 1) / 2) * ww
            col = NEON[(i + int(y)) % 5]
            kp = RR(x - ww * .45, y, ww * .9, 140 * s, 26 * s)
            fill(c, RR(x - ww * .45, y + 26 * s, ww * .9, 140 * s, 26 * s), sh(col, .5))
            c.drawPath(kp, skia.Paint(AntiAlias=True, Shader=lin(0, y, 0, y + 140 * s, [(70, 62, 120), (44, 38, 90)])))
            fx.base.stroke(c, kp, 4, col, 220)
    sy = 1120 + dn
    fill(c, RR(70, 1160, 940, 230, 54), (150, 40, 150))
    sp = RR(70, sy, 940, 230, 54)
    c.drawPath(sp, skia.Paint(AntiAlias=True, Shader=lin(0, sy, 0, sy + 230, [(120, 104, 190), (70, 58, 140)])))
    neon(c, sp, NEON[1], 10)
    text(c, 'JUMP', 118, 540, sy + 158, (255, 255, 255), 0, grad=YEL)
    if finger:
        y = -300 + 1190 * sm(-.3, 0, u) - 160 * sm(.12, .4, u) + dn
        fn = lambda: (shaded(c, RR(-96, -900, 192, 860, 60), E.HOOD), shaded(c, RR(-104, -130, 208, 56, 22), sh(E.HOOD, .8), 9, .5), shaded(c, RR(-82, -86, 164, 160, 62), E.SKIN, 9, .7))
        c.save()
        c.translate(600, y)
        c.rotate(-7)
        lit(c, fn, ((100, 190, 255), 90, 1), None, 0)
        c.restore()
    ring(c, tp, t, 540, 1230, 700, NEON[1], 30)
    spikes(c, tp, t, 540, 1190, 620, (255, 240, 150))


def k1(c, t):
    keys(c, t, w(2, 2) + .05)


def frozen(c, t):
    u = t - L(3)
    cam(0, -560, 210, 1000, 2)
    obby(c, 2.0)
    actor(c, 1300, 150, -420, lambda: lucii(c, scared=.3, mouth=.2, up=120, walk=0), 1.0, ((255, 170, 110), 100, -1), PINK_R, shadow=0, rot=-12)
    c.drawRect(BIG, skia.Paint(Color=C((14, 8, 44), 150)))
    spinner(c, 540, 540, 120, t, (255, 255, 255), 10, .17)
    fx.base.text(c, 'NOT RESPONDING', 62, 540, 1160, (255, 255, 255), 12)


def lagpop(c, t):
    u = t - w(4, 0)
    burst(c, t, (120, 0, 70), (210, 10, 90), 540, 830, 14, .3)
    k = back(clamp(u / .16))
    c.save()
    c.translate(540, 930)
    c.rotate(-7)
    c.scale(.3 + .8 * k, .3 + .8 * k)
    for dx, col in ((-16, (60, 226, 255)), (16, (255, 40, 150))):
        text(c, 'LAG', 300, dx, 100, col, 0)
    text(c, 'LAG', 300, 0, 100, (255, 255, 255), 54, grad=RED)
    c.restore()
    spikes(c, w(4, 0), t, 540, 860, 900, (255, 240, 150), 13, .34)


def falling(c, t):
    u = t - w(4, 1)
    c.drawRect(BIG, skia.Paint(Shader=lin(0, 0, 0, H, [(36, 16, 130), (190, 50, 190), (255, 150, 90)])))
    r = random.Random(4)
    for i in range(26):
        d = r.uniform(.3, 1.6)
        x, y = r.uniform(-120, 1200), r.uniform(0, 2600)
        y = (y - u * 3600 * d) % 2600 - 340
        sz = 90 * d
        if d < .9:
            fx.soft(c, x, y, sz * 2.2, sz, (255, 220, 230), 110, 24)
        else:
            col = E.PAL[i % 7]
            shaded(c, RR(x - sz * 1.8, y, sz * 3.6, sz * .7, 20 * d), col, 7, .9)
            text(c, str(max(2, 999 - int(u * 620) - i * 7)), int(sz * .52), x, y + sz * .5, (255, 255, 255), 8)
    for i in range(30):
        r2 = random.Random(int(t * 20) + i)
        x = r2.uniform(0, W)
        fill(c, PG([(x - 5, -20), (x + 5, -20), (x, r2.uniform(400, 1920))]), (255, 255, 255), 130)
    c.save()
    c.translate(540, 1130 + 30 * math.sin(t * 9))
    c.rotate(170 + u * 180)
    c.scale(.86, .86)
    c.translate(0, 340)
    lit(c, lambda: lucii(c, scared=1.0, mouth=1.0, up=160, walk=.8, ph=t * 20), ((255, 190, 140), 90, 1), PINK_R, 0)
    c.restore()
    n = max(1, 999 - int(998 * sm(0, 1.5, u)))
    fx.base.text(c, f'LEVEL {n}', 110, 540, 430, (255, 255, 255), 22, grad=YEL)


def thud(c, t):
    t0 = w(4, 9) - .02
    u = t - t0
    c.drawRect(BIG, skia.Paint(Shader=lin(0, 0, 0, H, [(40, 130, 250), (120, 210, 255), (220, 244, 255)])))
    cam(0, -420, 120, 900, 1.5)

    def hills():
        for i, (y, col) in enumerate(((-300, (120, 220, 170)), (-120, (90, 210, 130)))):
            p = skia.Path()
            p.moveTo(-3000, 400)
            for x in range(-3000, 3100, 300):
                p.quadTo(x + 150, y - 120 * math.sin(x * .01 + i * 2), x + 300, y)
            p.lineTo(3000, 900)
            p.close()
            c.drawPath(p, skia.Paint(AntiAlias=True, Shader=lin(0, y - 120, 0, y + 500, [sh(col, 1.1), sh(col, .8)])))
    plane(c, 3400, hills)
    plane(c, 3000, lambda: E.cloud(c, 600, -1100, 2.4))
    plane(c, 2800, lambda: E.cloud(c, -700, -900, 3.0))
    slab(c, 0, 0, 500, 2400, 1900, (70, 210, 110), (96, 230, 130), 160)

    def sg():
        shaded(c, RR(-40, -420, 80, 420, 14), (150, 96, 60), 7)
        shaded(c, RR(-320, -640, 640, 260, 34), (255, 196, 60), 9)
        text(c, 'LEVEL 1', 106, 0, -470, (255, 255, 255), 14)
    plane(c, 1900, lambda: (c.save(), c.translate(460, 0), sg(), c.restore()))
    sq = 1 - .46 * sm(0, .05, u) * (1 - sm(.1, .44, u))
    y0 = -2400 * (1 - sm(-.14, 0, u)) if u < 0 else 0

    def fall():
        c.save()
        c.translate(0, y0)
        c.scale(1 + (1 - sq) * .9, sq)
        lit(c, lambda: lucii(c, scared=.9 * (1 - sm(.3, .5, u)), mouth=.6, blink=u > .08 and u < .3, up=20), ((255, 240, 200), 60, -1), None, 40)
        c.restore()
        fx.dust(c, 0, u, 0, -10, 18, 1.1)
        spikes(c, 0, u, 0, -160, 700)
    plane(c, 1050, fall)


# ---------- the lag gets out ----------

def climb1(c, t):
    u = t - L(5)
    desk_view(c, t, 700 - 70 * u, sm(0, .8, u), head=(0, 0))

    def lg():
        k = sm(.1, 1.0, u)
        c.save()
        c.clipRect(skia.Rect.MakeLTRB(-490, -1060 - 800 * k, 410, -540))
        c.translate(-40, -560 - 300 * k)
        c.scale(.9 + .5 * k, .9 + .5 * k)
        lag(c, t, 260, 1, k)
        c.restore()
    plane(c, 2010, lg)


def climb2(c, t):
    u = t - w(5, 3)
    cam(0, -760, 560 + u * 40, 1300, 3)
    bedroom(c, t, 1.0)

    def lg():
        c.save()
        k = back(clamp(u / .4))
        c.translate(0, -1100)
        c.scale(1.5 * k, 1.5 * k)
        lag(c, t, 300)
        c.restore()
    plane(c, 2010, lg)
    actor(c, 1180, -60, -170, lambda: lucii(c, scared=1, mouth=.9, up=70, look=(4, -8), walk=.1), 1.0, ((255, 120, 170), 130, 1), RED_K, ao=80)
    lines(c, t, 540, 620, 30, (255, 180, 220), 90)
    redroom(c, u)


def mom_shot(c, t):
    cam(0, -500, 280, 1100, 2)
    hall(c, t)
    off = 0
    held = t
    for i, s in enumerate(STUT[:3]):
        if s <= t < s + .18:
            held = s
            off = -46 + 14 * i
    fn = lambda: mom(c, held, .9 if int(t * 16) % 2 else .25)
    if off:
        def g(dx=off):
            mom(c, held, .4)
        ghosts_actor(c, 1260, g, ((-40, 0, (60, 226, 255)), (40, 0, (255, 40, 150))))
    actor(c, 1260, off, 0, fn, 1.0, WARM_K, ((60, 226, 255), 60, 1))


def ghosts_actor(c, z, fn, offs):
    def d():
        ghosts(c, fn, offs, 120)
    plane(c, z, d)


def mom_buf(c, t):
    u = t - L(7)
    cam(0, -560, 790 + 40 * u, 1000, 3)
    hall(c, 2.0)
    actor(c, 1260, 0, 0, lambda: mom(c, 2.0, .95), 1.0, WARM_K)
    grade(c, (20, 12, 60), 70)
    spinner(c, 540, 260, 96, t, (255, 255, 255), 10, .18)
    shaded(c, RR(160, 1190, 760, 74, 34), (40, 26, 100), 9)
    k = .03 + .02 * sm(0, 1, u)
    fill(c, RR(176, 1206, 728 * k + 30, 42, 20), NEON[1])
    text(c, 'BUFFERING...', 64, 540, 1160, (255, 255, 255), 12)


def lounge(c, t):
    """Side-on living room. The camera tracks along it, so depth comes from parallax."""
    def wall():
        c.drawRect(skia.Rect.MakeLTRB(-3000, -1600, 3000, 40), skia.Paint(Shader=lin(0, -1600, 0, 40, [(120, 216, 214), (70, 180, 190)])))
        for x in range(-3000, 3000, 120):
            fill(c, RR(x, -1600, 8, 1640, 0), (255, 255, 255), 20)
        shaded(c, RR(-3000, -300, 6000, 340, 0), (246, 240, 226), 5, .4)
        shaded(c, RR(-3000, -320, 6000, 30, 8), (255, 252, 240), 4, .5)
        win = RR(-1320, -1240, 640, 720, 20)
        c.drawPath(win, skia.Paint(AntiAlias=True, Shader=lin(0, -1240, 0, -520, [(255, 150, 120), (255, 214, 140)])))
        stroke = fx.base.stroke
        stroke(c, win, 16, (255, 250, 236))
        stroke(c, P((-1000, -1240), (-1000, -520)), 9, (255, 250, 236))
        for sx in (-1, 1):
            p = skia.Path()
            p.moveTo(-1000 + sx * 400, -1290)
            p.quadTo(-1000 + sx * 240, -900, -1000 + sx * 400, -470)
            p.lineTo(-1000 + sx * 310, -470)
            p.quadTo(-1000 + sx * 170, -900, -1000 + sx * 300, -1290)
            p.close()
            shaded(c, p, (255, 120, 150), 6, .6)
        for i, (x, col) in enumerate(((-340, (255, 196, 60)), (-80, (255, 110, 170)))):
            shaded(c, RR(x, -1080, 220, 280, 10), (120, 76, 46), 5)
            fill(c, RR(x + 16, -1064, 188, 248, 6), col)
            base_star = fx.star
            base_star(c, x + 110, -940, 56)
        shaded(c, RR(760, -1120, 480, 1140, 16), (214, 76, 76), 9, .6)
        for x, y, ww, hh in ((810, -1070, 170, 420), (1020, -1070, 170, 420), (810, -570, 170, 460), (1020, -570, 170, 460)):
            stroke(c, RR(x, y, ww, hh, 10), 7, (140, 40, 50))
        shaded(c, OV(1190, -500, 28, 28), (255, 214, 60), 6)
        shaded(c, RR(-2400, -560, 900, 300, 80), (150, 100, 230), 8)
    plane(c, 1500, wall)
    quad(c, [(-5000, 0, 1500), (5000, 0, 1500), (5000, 0, V_near()), (-5000, 0, V_near())], cols=[(214, 150, 96), (130, 76, 56)])
    for i in range(-30, 30):
        c.drawPath(P(pj(i * 200, 0, 1500), pj(i * 200 - 60, 0, V_near())), skia.Paint(AntiAlias=True, Style=skia.Paint.kStroke_Style, StrokeWidth=3, Color=C((110, 60, 40), 170)))
    p = pj(-1000, 0, 1400)
    shaft(c, p[0], 200, p[0] + 240, 1500, 160, 420, (255, 226, 170), 90)


def V_near():
    return fx.V.z + 60


def dog_x(u, tb):
    """Run to the door, snap back, run, snap back. Times are relative to the shot."""
    s1_, r2 = tb - .22, tb + .34
    if u < s1_:
        return -900 + 1800 * sm(0, s1_, u) ** 1.1, 1 + .18 * math.sin(u * 28) * .4
    if u < tb:
        k = (u - s1_) / .22
        return 900 - 1800 * k ** 2.4, 1 + 1.5 * math.sin(k * 3.14)
    if u < r2:
        return -900 + 760 * (u - tb) / .34, 1.08
    if u < r2 + .16:
        k = (u - r2) / .16
        return -140 - 760 * k ** 2, 1 + 1 * math.sin(k * 3.14)
    return -900 + 30 * math.sin((u - r2) * 40) * max(0, 1 - (u - r2) * 2), 1.0


def dog_shot(c, t):
    u = t - L(8)
    tb = w(8, 7) - L(8) + .12
    x, st = dog_x(u, tb)
    cam(x * .86, -300, 240, 1100, 1.4)
    lounge(c, t)
    fn = lambda: dog(c, t, 1.0, True, st)
    actor(c, 1000, x, 0, fn, 1.05, WARM_K, ((60, 226, 255), 70, 1), flip=False)
    if st > 1.3:
        for i in range(10):
            yy = -200 + i * 22
            actor_line = pj(x - 900, yy, 1000), pj(x + 200, yy, 1000)
            fill(c, PG([actor_line[0], (actor_line[1][0], actor_line[1][1] - 6), (actor_line[1][0], actor_line[1][1] + 6)]), (255, 255, 255), 170)

    def plant():
        shaded(c, RR(-120, -240, 240, 240, 40), (255, 130, 90), 8)
        for i in range(7):
            an = -2.7 + i * .38
            p = skia.Path()
            p.moveTo(0, -220)
            p.quadTo(230 * math.cos(an), -220 + 300 * math.sin(an), 420 * math.cos(an), -220 + 420 * math.sin(an))
            p.quadTo(120 * math.cos(an) + 60, -220 + 120 * math.sin(an), 0, -220)
            shaded(c, p, (60, 190, 120), 6)
    fx.V.ap = 7
    fx.V.f = 1000
    plane(c, 500, lambda: (c.save(), c.translate(-260, 60), plant(), c.restore()))
    fx.V.ap = 1.4


def outside(c, t, x=0, z=0, y=-520):
    cam(x, y, z, 1500, 1.8)
    c.drawRect(BIG, skia.Paint(Shader=lin(0, -200, 0, 1500, [(60, 60, 200), (190, 90, 210), (255, 130, 130), (255, 206, 120)], [0, .36, .68, 1])))
    sp = pj(-500, -1300, 9000)
    glowdot(c, sp[0], sp[1], 620, (255, 214, 150), 240)
    fill(c, OV(sp[0], sp[1], 130, 130), (255, 244, 200))

    def far():
        for i, (y0, col) in enumerate(((-200, (150, 90, 200)), (-60, (120, 90, 190)))):
            p = skia.Path()
            p.moveTo(-5000, 300)
            for xx in range(-5000, 5100, 500):
                p.quadTo(xx + 250, y0 - 260 * math.sin(xx * .004 + i * 2), xx + 500, y0)
            p.lineTo(5000, 300)
            p.close()
            fill(c, p, col)
    plane(c, 7000, far)
    plane(c, 6200, lambda: (E.cloud(c, -1400, -1500, 5), E.cloud(c, 1500, -1700, 4)))

    def houses():
        cols = [(255, 170, 120), (120, 200, 230), (255, 214, 130), (170, 150, 240), (255, 140, 170)]
        for i in range(-3, 4):
            hx, hw, hh = i * 1020, 900, 720 + 120 * (i % 2)
            col = cols[i % 5]
            shaded(c, RR(hx - hw / 2, -hh, hw, hh, 12), col, 7, .5)
            roof = PG([(hx - hw / 2 - 70, -hh), (hx, -hh - 330), (hx + hw / 2 + 70, -hh)])
            shaded(c, roof, sh(col, .55) if i % 2 else (190, 70, 90), 7, .6)
            for k in (-1, 1):
                wn = RR(hx + k * 240 - 90, -hh + 110, 180, 200, 12)
                c.drawPath(wn, skia.Paint(AntiAlias=True, Shader=lin(0, -hh + 110, 0, -hh + 310, [(255, 240, 170), (255, 170, 90)])))
                fx.base.stroke(c, wn, 7, (255, 250, 236))
            shaded(c, RR(hx - 80, -340, 160, 340, 10), sh(col, .6), 6, .5)
    plane(c, 3000, houses)
    plane(c, 2700, lambda: [E.tree(c, x0, 0, 1.5) for x0 in (-1700, -300, 1100, 2300)])

    def fence():
        fill(c, RR(-4000, -70, 8000, 120, 0), (90, 200, 120))
        for i in range(-30, 30):
            shaded(c, RR(i * 130, -180, 60, 180, 14), (250, 244, 232), 4, .4)
        fill(c, RR(-4000, -130, 8000, 20, 4), (250, 244, 232))
    plane(c, 2240, fence)
    n = fx.V.z + 60
    quad(c, [(-9000, 0, 2200), (9000, 0, 2200), (9000, 0, 1900), (-9000, 0, 1900)], col=(226, 214, 216))
    quad(c, [(-9000, 0, 1900), (9000, 0, 1900), (9000, 0, n), (-9000, 0, n)], cols=[(86, 80, 110), (44, 40, 66)])
    for i in range(-14, 15):
        quad(c, [(i * 620, 0, 1300), (i * 620 + 340, 0, 1300), (i * 620 + 340, 0, 1250), (i * 620, 0, 1250)], col=(255, 226, 120))


def bus_shot(c, t):
    u = t - L(9)
    tp = w(9, 3) - L(9)
    outside(c, t, 90 * math.sin(u * .9), 300, -420)
    jumps = [(-1100, 0), (tp, 0), (tp + .28, 900), (tp + .52, -760), (tp + .76, 340)]
    bx = -1100 + (u * 420 if u < tp else 0)
    if u >= tp:
        bx = 0
        for j, x in jumps[2:]:
            if u >= j:
                bx = x
    if u >= tp and u < tp + .28:
        bx = -1100 + tp * 420
    fn = lambda: bus(c, int(t * 20) / 20)
    for j, x in jumps[2:]:
        if 0 <= u - j < .18:
            k = 1 - (u - j) / .18
            plane(c, 1560, lambda: (c.save(), c.translate(bx, 0), ghosts(c, fn, ((-180 * k, 0, (60, 226, 255)), (180 * k, 0, (255, 40, 150))), 160), c.restore()))
    actor(c, 1560, bx, 0, fn, 1.0, ((255, 190, 120), 80, -1), None, ao=50)


def birds_shot(c, t):
    u = t - w(9, 4)
    c.drawRect(BIG, skia.Paint(Shader=lin(0, 0, 0, H, [(70, 70, 220), (230, 110, 170), (255, 190, 120)])))
    glowdot(c, 260, 1320, 900, (255, 220, 170), 240)
    fx.soft(c, 700, 1560, 520, 120, (255, 220, 200), 220, 40)
    fx.soft(c, 120, 400, 300, 80, (255, 210, 220), 170, 40)
    r = random.Random(8)
    k = 1 + .05 * u
    c.save()
    c.translate(540, 900)
    c.scale(k, k)
    c.translate(-540, -900)
    for i in range(9):
        x, y, s = r.uniform(80, 1000), r.uniform(360, 1300), r.uniform(.8, 2.1)
        c.save()
        c.translate(x, y)
        c.scale(s, s)
        c.rotate(r.uniform(-14, 14))
        wing = skia.Path()
        wing.moveTo(0, 0)
        ang = r.uniform(-.5, .6)
        wing.quadTo(-60, -90 * ang - 50, -150, -110 * ang)
        wing.quadTo(-70, -10, 0, 10)
        wing.quadTo(70, -10, 150, -110 * ang)
        wing.quadTo(60, -90 * ang - 50, 0, 0)
        wing.close()
        shaded(c, wing, (250, 244, 255), 6, .5)
        shaded(c, OV(0, 8, 36, 22), (250, 244, 255), 6)
        shaded(c, PG([(32, 4), (60, 12), (32, 18)]), (255, 190, 60), 4)
        c.restore()
        spinner(c, x, y - 90 * s, 24 * s, t + i, (255, 255, 255), 8, .2)
    c.restore()


def ping_shot(c, t):
    u = t - L(10)
    outside(c, 3.0, 0, 200 + 40 * u, -560)
    grade(c, (120, 10, 80), 60 + 60 * u)

    def sg():
        v = str(int(ping(t)))
        fx.soft(c, 0, -1050, 620, 200, (255, 40, 90), 170, 70)
        text(c, v, 300, 0, -930, (255, 255, 255), 34, grad=RED)
        text(c, 'PING', 92, 0, -1250, (255, 255, 255), 16)
    plane(c, 1150, sg)
    actor(c, 1000, 0, 90, lambda: lucii(c, scared=.9, mouth=.5, look=(0, -14), up=20), 1.0, ((255, 170, 130), 110, -1), RED_K, ao=60)
    for i in range(3):
        x, y = 420 + i * 120, 760
        fill(c, OV(x, y + ((u * 500 + i * 90) % 300), 9, 15), (160, 230, 255))


def gauge(c, t):
    u = t - w(10, 5)
    burst(c, t, (20, 8, 70), (44, 14, 100), 540, 1000, 16, .08)
    cx, cy, R = 540, 1020, 420
    glowdot(c, cx, cy, 700, (255, 40, 110), 150)
    shaded(c, OV(cx, cy, R + 70, R + 70), (40, 28, 96), 12, .6)
    for i in range(41):
        k = i / 40
        an = math.radians(150 + 240 * k)
        col = mix((60, 240, 140), (255, 196, 40), k * 2) if k < .5 else mix((255, 196, 40), (255, 30, 90), k * 2 - 1)
        r0 = R - (58 if i % 5 == 0 else 28)
        fx.base.stroke(c, P((cx + r0 * math.cos(an), cy + r0 * math.sin(an)), (cx + R * math.cos(an), cy + R * math.sin(an))), 14 if i % 5 == 0 else 7, col)
    wob = 2.5 * math.sin(t * 50) * (1 if u > .4 else 0)
    an = math.radians(150 + 240 * clamp(.55 + .44 * back(clamp(u / .6))) + wob)
    n = PG([(cx - 30 * math.sin(an), cy + 30 * math.cos(an)), (cx + (R - 40) * math.cos(an), cy + (R - 40) * math.sin(an)), (cx + 30 * math.sin(an), cy - 30 * math.cos(an))])
    shaded(c, n, (255, 70, 100), 7)
    shaded(c, OV(cx, cy, 62, 62), (255, 214, 60), 9)
    text(c, 'PING', 90, cx, cy + 250, (255, 255, 255), 14)
    v = int(700 + 299 * sm(0, .7, u))
    text(c, str(v), 200, cx, 470, (255, 255, 255), 30, grad=RED)


def hand_fade(c, t):
    u = t - w(10, 7)
    outside(c, 3.0, 0, 200, -560)
    c.saveLayer(None, skia.Paint(ImageFilter=skia.ImageFilters.Blur(20, 20)))
    c.restore()
    grade(c, (60, 10, 90), 120)
    k = sm(0, 1.7, u)
    c.save()
    c.translate(540, 1920)
    c.rotate(5)
    c.clipRect(skia.Rect.MakeLTRB(-600, -1500 + 900 * k * .9, 600, 200))
    lit(c, lambda: (shaded(c, RR(-120, -1000, 240, 1100, 80), E.HOOD, 11), shaded(c, RR(-134, -1016, 268, 64, 28), sh(E.HOOD, .8), 10, .5),
                    shaded(c, RR(-118, -1240, 236, 240, 100), E.SKIN, 11, .8)), ((255, 90, 170), 100, 1), None, 0)
    c.restore()
    r = random.Random(11)
    for i in range(130):
        a0 = r.uniform(0, .95)
        v = clamp((k - a0 * .8) / .4)
        if v <= 0 or v >= 1:
            continue
        x = 540 + r.uniform(-140, 170) + v * r.uniform(40, 360)
        y = 1920 - 1500 + 900 * a0 - v * r.uniform(120, 620)
        s = r.uniform(10, 34) * (1 - v * .6)
        col = (E.SKIN, E.HOOD, (255, 90, 170), (255, 255, 255))[i % 4]
        p = RR(x - s, y - s, s * 2, s * 2, s * .4)
        fill(c, p, col, 255 * (1 - v))
        c.drawPath(p, skia.Paint(AntiAlias=True, Color=C(col, 120 * (1 - v)), BlendMode=SCR, MaskFilter=skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 14)))
    text(c, 'DISCONNECTING...', 74, 540, 460, (255, 255, 255), 14, grad=RED)


def sub_shot(c, t):
    u = t - L(11)
    cam(0, -500, 300, 1000, 1.6)
    outside(c, 3.0, 0, 300, -500)
    grade(c, (30, 10, 90), 130)
    tp = w(11, 0) - L(11) + .36
    dn = 34 * sm(tp - .05, tp, u) * (1 - sm(tp + .1, tp + .3, u))

    def btn():
        fill(c, RR(-430, -1010 + 60, 860, 280, 80), (120, 0, 40))
        b = RR(-430, -1010 + dn, 860, 280, 80)
        shaded(c, b, (255, 40, 70), 11)
        text(c, 'SUBSCRIBE', 120, 0, -824 + dn, (255, 255, 255), 0)
    plane(c, 1250, btn)
    f = lambda: lucii(c, scared=0, mouth=.6, up=136 + 20 * math.sin(u * 8), look=(0, -12))
    actor(c, 1100, 0, 40, f, 1.0, ((255, 150, 170), 100, 1), PINK_R, ao=60)
    ring(c, L(11) + tp, t, 540, 620, 620, (255, 255, 255), 26)
    spikes(c, L(11) + tp, t, 540, 600, 560)
    if t >= w(11, 3):
        k = back(clamp((t - w(11, 3)) / .16))
        c.save()
        c.translate(540, 1300)
        c.scale(k, k)
        c.rotate(-4)
        text(c, '-1 PING', 148, 0, 0, (255, 255, 255), 26, grad=GRN)
        c.restore()


def chase(c, t):
    u = t - L(12)
    z = 2100 - u * 420
    cam(44 * math.sin(u * 7), -470 + 18 * math.sin(u * 15), z, 1000, 2.2)
    hall(c, t, .3 + .3 * sm(0, 2, u))
    actor(c, 1260, 1100 * 0 + 300, 0, lambda: mom(c, 2, .95), 1.0, WARM_K)
    spinner(c, *pj(300, -820, 1260), 40, t, (255, 255, 255), 9, .2) if z < 1100 else None
    fn = lambda: lucii(c, ph=u * 19, walk=1.0, scared=.7, mouth=.5, up=-6 + 28 * math.sin(u * 19), tilt=4 * math.sin(u * 19))
    actor(c, z + 880, 0, 0, fn, 1.0, WARM_K, ((255, 90, 150), 110, 1))
    lines(c, t, 540, 800, 26, (255, 255, 255), 70, (620, 860))


def legs(c, t):
    u = t - w(12, 7)
    q = int(u * 7) / 7
    cam(0, -130, 1500 - q * 500, 420, 2)
    hall(c, q, .5)
    fn = lambda: lucii(c, ph=q * 22, walk=1.0, scared=.6)
    if int(t * 7) % 2:
        z0 = fx.V.z + 420
        ghosts_actor(c, z0, lambda: fn(), ((-90, 0, (60, 226, 255)), (90, 0, (255, 40, 150))))
    actor(c, fx.V.z + 420, 0, 0, fn, 1.0, WARM_K, None, ao=40)


def door_shot(c, t):
    u = t - L(13)
    cam(0, -520, 1500 + 1500 * sm(0, 1.9, u) ** 1.6, 1500, 1.5)
    hall(c, t, .7)
    p = pj(0, -520, 3780)
    s = 900 / max(3780 - fx.V.z, 60)
    fx.soft(c, p[0], p[1], 340 * s, 620 * s, (255, 60, 170), 170, 60 * s + 8)
    for i in range(9):
        an = -1.57 + (i - 4) * .36
        shaft(c, p[0], p[1], p[0] + 1300 * math.cos(an + 1.57 * 0), p[1] + 1300 * math.sin(an), 20, 110, (255, 170, 210), 80)
    r = random.Random(2)
    for i in range(12):
        x = p[0] + r.uniform(-260, 260) * s
        y = p[1] + ((r.uniform(0, 900) - u * 300) % 900 - 450) * s
        cookie(c, x, y, 34 * s + 8, r.uniform(0, 360))


# ---------- grandma ----------

def laptop(c, t, flow=1.0):
    shaded(c, RR(-250, -60, 500, 40, 14), (190, 196, 220), 7)
    shaded(c, RR(-230, -340, 460, 290, 24), (60, 60, 96), 8, .6)
    s = RR(-206, -320, 412, 246, 12)
    c.drawPath(s, skia.Paint(AntiAlias=True, Shader=rad(0, -200, 300, [(255, 240, 255), (255, 90, 190), (120, 30, 200)])))
    glowdot(c, 0, -200, 460, (255, 90, 190), 220)


def pour(c, t, x, y, n=26, s=1.0):
    r = random.Random(6)
    for i in range(n):
        ph = (t * r.uniform(.7, 1.2) + i / n) % 1
        vx = r.uniform(-1100, 1100) * s
        px = x + vx * ph
        py = y - 620 * s * math.sin(ph * 2.2) + 840 * s * ph * ph
        cookie(c, px, py, r.uniform(38, 66) * s, t * 300 + i * 40)


def pile(c, y, n=60, seed=4, s=1.0, w_=1300):
    r = random.Random(seed)
    for i in range(n):
        k = r.uniform(-1, 1)
        h = (1 - k * k) * 380
        cookie(c, k * w_, y - r.uniform(0, h) * s, r.uniform(46, 84) * s, r.uniform(0, 360))


def gran_room(c, t, z0=380, gran=True, wink=0.0, flow=1.0):
    cam(0, -720, z0, 1300, 2.2)
    kitchen(c, t, .15)
    plane(c, 1900, lambda: pile(c, 0, 46, 4, 1.0, 1400))
    if gran:
        actor(c, 1720, 210, -20, lambda: gran_stand(c, t, 30, 30, wink=wink), 1.3, ((255, 214, 150), 80, -1), PINK_R, shadow=.4)

    def table():
        shaded(c, RR(-760, -400, 1520, 44, 16), (214, 130, 80), 8, .7)
        fill(c, RR(-744, -356, 1488, 30, 0), (80, 30, 40), 90)
        for x in (-680, 640):
            shaded(c, RR(x, -360, 44, 360, 12), (170, 90, 60), 6, .6)
        c.save()
        c.translate(-270, -402)
        laptop(c, t)
        c.restore()
    plane(c, 1500, table)
    if flow:
        plane(c, 1400, lambda: pour(c, t, -270, -640, 22))


def gran1(c, t):
    u = t - L(14)
    gran_room(c, t, 640 + 180 * sm(0, 1.2, u), wink=1.0 if 0.25 < u < .5 else 0)
    motes(c, t, 18, 7, (255, 220, 170), 140)


def gran2(c, t):
    u = t - w(14, 2)
    cam(0, -300, 900, 800, 3)
    kitchen(c, t, .2)
    plane(c, 2000, lambda: pile(c, 0, 40, 5))

    def hd():
        c.save()
        c.translate(0, 80)
        A.gran_head(c, 0, clamp(u * 1.6) if u < .7 else -1, False, 1.0, True)
        c.restore()
    actor(c, 1450, 0, 0, hd, 1.0, ((255, 214, 150), 70, -1), PINK_R, shadow=0, ao=0)



def flood(c, t):
    u = t - L(15)
    gran_room(c, t, 500, True, 0, 1)
    r = random.Random(1)
    lvl = 1920 - 1500 * sm(0, 1.6, u)
    for layer, (s, n, a) in enumerate(((.8, 44, 0), (1.15, 30, 80), (1.7, 20, 190))):
        for i in range(n):
            x = r.uniform(-120, 1200) + 34 * math.sin(t * 3 + i)
            y = lvl + a + r.uniform(0, 1600) + 24 * math.sin(t * 5 + i * 1.7)
            if y < 2100:
                cookie(c, x, y, r.uniform(70, 110) * s, i * 30 + t * 30)
    k = back(clamp((t - w(15, 0)) / .2))
    c.save()
    c.translate(540, 500)
    c.rotate(-3)
    c.scale(k, k)
    text(c, '10,000,000,000', 112, 0, 0, (255, 255, 255), 24, grad=BRN)
    text(c, 'COOKIES', 110, 0, 130, (255, 255, 255), 22, grad=YEL)
    c.restore()


def chomper(c, x, y, r, t, seed):
    cookie(c, x, y, r, seed * 40)
    op = .5 + .5 * math.sin(t * 22 + seed)
    m = OV(x, y + r * .25, r * .62, r * (.14 + .34 * op))
    fill(c, m, (70, 14, 30))
    fx.base.stroke(c, m, 5, OUT)
    for i in range(4):
        px = x - r * .4 + i * r * .27
        fill(c, PG([(px - r * .1, y + r * .25 - r * (.12 + .3 * op)), (px + r * .1, y + r * .25 - r * (.12 + .3 * op)), (px, y + r * .25 - r * .04)]), (255, 255, 255))
    for sx in (-1, 1):
        fill(c, OV(x + sx * r * .3, y - r * .3, r * .16, r * .2), (255, 255, 255))
        fill(c, OV(x + sx * r * .28, y - r * .27, r * .08, r * .11), OUT)


def router_shot(c, t):
    u = t - w(15, 4)
    cam(0, -560, 900, 800, 8)
    kitchen(c, 2, .3)
    grade(c, (40, 10, 80), 120)
    shaded(c, RR(-30, 1380, 1140, 90, 20), (214, 130, 80), 9, .7)
    shaded(c, RR(220, 1200, 640, 190, 50), (50, 46, 90), 10, .7)
    for x, a in ((300, -12), (780, 12)):
        c.save()
        c.translate(x, 1220)
        c.rotate(a)
        shaded(c, RR(-20, -320, 40, 330, 18), (70, 64, 110), 7)
        c.restore()
    for i in range(5):
        fill(c, OV(340 + i * 100, 1296, 17, 17), (255, 40, 80))
        glowdot(c, 340 + i * 100, 1296, 54, (255, 40, 80), 220)
    for i in range(4):
        R = 280 + i * 170
        p = skia.Path()
        gap = 34 * sm(.1 + (3 - i) * .22, .5 + (3 - i) * .22, u)
        p.addArc(skia.Rect.MakeLTRB(540 - R, 1150 - R, 540 + R, 1150 + R), 222 + gap, 96 - gap * 2)
        neon(c, p, NEON[1], 15, 240)
    for i, (x, y, r) in enumerate(((180, 760, 96), (880, 700, 104), (380, 520, 84), (720, 430, 92), (150, 400, 76), (930, 960, 84))):
        chomper(c, x + 24 * math.sin(t * 5 + i), y + 18 * math.sin(t * 7 + i), r, t, i)


def fix_shot(c, t):
    u = t - L(16)
    cam(0, -520, 560 + 90 * u, 1200, 3)
    kitchen(c, t, .2)
    plane(c, 2000, lambda: pile(c, 0, 50, 2))
    big_head(c, 1130, 0, 90 + 0, 1.0, ((255, 214, 150), 80, -1), PINK_R, look=(0, 0), mouth=.1)
    a = pj(0, -470, 1130)
    s = 900 / max(1130 - fx.V.z, 60)
    brows(c, a[0], a[1], s * 1.0)
    lines(c, t, 540, 860, 22, (255, 255, 255), 90, (640, 880))


def bite(c, t):
    u = t - L(17)
    burst(c, t, (250, 170, 50), (255, 206, 90), 540, 900, 18, .4)
    k = sm(0, .5, u)
    cam(0, -520, 0, 700, 0)
    actor(c, 700, 0, -210, lambda: lucii(c, only_head=True, mouth=1.0, scared=.2), 1.0, None, None, shadow=0, ao=0)
    cookie(c, 540, 1760 - 460 * k, 300, 12, u > .46)
    spikes(c, w(17, 2) + .1, t, 540, 960, 900)


def eat(i, n, col, a, b):
    def f(c, t):
        u = t - i
        burst(c, t, a, b, 540, 820, 16, .35 * (1 if n > 100 else -1))
        ch = abs(math.sin(u * 16))
        s = 1.0 + .06 * ch
        cam(0, -520, 0, 640, 0)
        z = 640
        x = (-120, 120, -80, 0)[(0, 1, 2, 3)[{900: 0, 500: 1, 50: 2, 1: 3}[n]]]
        big_head(c, z, x, 30 + .5 * 530, s * 1.5, None, None, mouth=.2 + .8 * ch, tilt=7 * math.sin(u * 16), blink=n == 1 and u > .25)
        for j, (cx, cy, r) in enumerate(((150, 1260, 150), (930, 1200, 170), (240, 500, 110), (850, 480, 120))):
            if n > 40 or j < 1:
                cookie(c, cx + 20 * math.sin(t * 6 + j), cy, r * (1 - clamp(u * .8)), t * 60 + j * 90, True)
        r = random.Random(int(t * 30))
        for j in range(26):
            x0, y0 = 540 + r.uniform(-340, 340), 1100 + r.uniform(-120, 300)
            fill(c, OV(x0 + r.uniform(-200, 200) * u, y0 + 300 * u, r.uniform(8, 22), r.uniform(6, 16)), (190, 120, 60))
        k = back(clamp(u / .14))
        c.save()
        c.translate(540, 420)
        c.rotate((-4, 3, -3, 0)[{900: 0, 500: 1, 50: 2, 1: 3}[n]])
        c.scale(k, k)
        text(c, str(n), 300, 0, 80, (255, 255, 255), 44, grad=col)
        c.restore()
    return f


def restore_shot(c, t):
    u = t - L(19)
    panels = [PG([(-80, -80), (1160, -80), (1160, 520), (-80, 760)]), PG([(-80, 760), (1160, 520), (1160, 1210), (-80, 1440)]), PG([(-80, 1440), (1160, 1210), (1160, 2000), (-80, 2000)])]

    def pa():
        cam(0, -500, 400, 1100, 1.4)
        hall(c, t)
        actor(c, 1240, 0, 0, lambda: mom(c, t, abs(math.sin(t * 9)), look=(0, 0)), .9, WARM_K)

    def pb():
        cam(0, -560, 500, 1100, 1.2)
        lounge(c, t)
        actor(c, 1000, 200 * math.sin(t * 3), 180, lambda: dog(c, t, 1.0), 1.05, WARM_K)

    def pc():
        outside(c, t, 0, 0, -700)
        actor(c, 1560, 1500 - ((u * 1800) % 3000), -100, lambda: bus(c, t), 1.0)
    for i, (p, f) in enumerate(zip(panels, (pa, pb, pc))):
        k = back(clamp((u - i * .07) / .22))
        c.save()
        c.translate((1 - k) * (1200 if i % 2 else -1200), 0)
        c.clipPath(p, skia.ClipOp.kIntersect, True)
        c.translate(0, (-420, -250, 470)[i])
        f()
        c.restore()
        c.save()
        c.translate((1 - k) * (1200 if i % 2 else -1200), 0)
        fx.base.stroke(c, p, 22, (255, 255, 255))
        c.restore()


def obby_back(c, t):
    u = t - w(19, 2)
    cam(0, -800, 240 + 90 * u, 1150, 1.2)
    obby(c, t)
    actor(c, 1400, -40, 0, lambda: lucii(c, look=(0, 0), mouth=.7, up=150, walk=0), 1.0, ((255, 170, 110), 120, -1), ((90, 255, 170), 130, 1))
    lines(c, t, 540, 700, 22, (255, 255, 255), 70, (620, 860))


def k2(c, t):
    keys(c, t, w(19, 9) + .02)


def win(c, t):
    u = t - L(20) + .1
    z = 300 + 220 * sm(0, .7, u)
    cam(0, -800, 4800 + z, 1000, 1.2)
    obby(c, t, False)
    fx.V.y = -800
    y = -1100 - 360 * math.sin(clamp(u / .9) * 3.14)
    actor(c, 6030, 0, y + 800, lambda: lucii(c, up=155, mouth=.9, look=(0, 0), walk=.3, ph=t * 10), 1.0, ((255, 214, 150), 90, -1), ((90, 240, 255), 150, 1), shadow=0)
    for i, (x, y0, col, t0) in enumerate(((240, 420, NEON[0], .05), (840, 520, NEON[1], .2), (540, 300, NEON[2], .36), (160, 800, NEON[4], .5), (940, 860, NEON[3], .62))):
        A.firework(c, t, L(20) - .1 + t0, x, y0, col, 480)
    k = back(clamp(u / .2))
    c.save()
    c.translate(540, 480)
    c.rotate(-3)
    c.scale(k, k)
    text(c, 'YOU WIN!', 188, 0, 60, (255, 255, 255), 36, grad=YEL)
    c.restore()
    A.confetti(c, t, L(20) - .05, 130, 4, 0, fx.V.z + 800)


def comment_shot(c, t):
    u = t - L(21)
    desk_view(c, 4.0, 700)
    grade(c, (20, 10, 70), 190)
    k = back(clamp(u / .2))
    c.save()
    c.translate(540, 800)
    c.scale(k, k)
    c.rotate(-2)
    shaded(c, RR(-460, -220, 920, 440, 60), (250, 248, 255), 11, .4)
    fill(c, OV(-340, -90, 74, 74), E.HAIR)
    c.save()
    c.translate(-340, -66)
    c.scale(.2, .2)
    c.translate(0, 520)
    lucii(c, only_head=True, mouth=.6)
    c.restore()
    text(c, 'YOU', 44, -240, -110, (120, 110, 160), 0, left=True)
    n = min(3, int((t - w(21, 1)) * 12)) if t > w(21, 1) else 0
    s = 'LAG'[:max(0, n)]
    text(c, s + ('|' if int(t * 6) % 2 else ''), 170, -240, 40, (255, 255, 255), 0, left=True, grad=RED)
    if t > w(21, 4):
        q = back(clamp((t - w(21, 4)) / .16))
        c.save()
        c.translate(320, 130)
        c.scale(q * 1.6, q * 1.6)
        E.heart(c, 0, 0, 1.1)
        c.restore()
    c.restore()
    actor(c, 1000, 0, 0, lambda: None, shadow=0)
    c.save()
    c.translate(540, 1860)
    c.scale(1.12, 1.12)
    c.translate(0, 20 * math.sin(t * 4))
    lit(c, lambda: lucii(c, mouth=.6, up=132, look=(0, -8)), ((120, 190, 255), 90, 1), PINK_R, 0)
    c.restore()


def more(c, t):
    u = t - L(22)
    cam(0, -760, 500 + 300 * sm(0, 1.6, u), 1000, 2)
    kitchen(c, t, sm(.6, 1.4, u))
    plane(c, 1900, lambda: pile(c, 0, 20, 8))

    def trayc():
        def item(cc):
            A.shaded(cc, OV(0, 0, 240, 34), (214, 220, 240), 7) if False else shaded(cc, OV(0, 0, 240, 34), (214, 220, 240), 7)
            for i in range(7):
                cookie(cc, -160 + i * 54, -40 - 40 * (i % 2), 62, i * 50)
        gran_stand(c, t, 172, 130, item, None, wink=1.0 if u > .9 else 0)
    actor(c, 1560, 120, -20, trayc, 1.25, ((255, 214, 150), 70, -1), PINK_R, shadow=.4)
    actor(c, fx.V.z + 560, -270, 180, lambda: lucii(c, only_head=True, scared=1, mouth=.8, look=(12, -6)), 1.0, (((255, 80, 130), 100, 1)), None, shadow=0, ao=0)
    if u > .5:
        lines(c, t, 540, 700, 26, (255, 150, 180), 80 * sm(.5, 1.2, u))


def t_pix(c, a, b, p):
    k = 1 - abs(2 * p - 1)
    bs = 2 + int(k ** 1.4 * 110)
    im = a if p < .5 else b
    s = skia.Surface(max(2, OW // bs), max(2, OH // bs))
    s.getCanvas().drawImageRect(im, skia.Rect.MakeWH(OW, OH), skia.Rect.MakeWH(OW // bs, OH // bs), LINS, None)
    c.drawImageRect(s.makeImageSnapshot(), skia.Rect.MakeWH(OW // bs, OH // bs), skia.Rect.MakeWH(W, H), NEAREST, None)


def t_vwhip(c, a, b, p, d=1):
    e = p * p * (3 - 2 * p)
    bl = 90 * math.sin(p * math.pi)
    c.saveLayer(None, skia.Paint(ImageFilter=skia.ImageFilters.Blur(1, bl + .1)))
    img(c, a, 255, 0, -d * H * e)
    img(c, b, 255, 0, d * H * (1 - e))
    c.restore()


def t_spin(c, a, b, p, d=1):
    e = p * p * (3 - 2 * p)
    im, q = (a, e * 2) if p < .5 else (b, (e - 1) * 2)
    bl = 40 * math.sin(p * math.pi)
    c.saveLayer(None, skia.Paint(ImageFilter=skia.ImageFilters.Blur(bl + .1, bl + .1)))
    c.save()
    c.translate(540, 960)
    c.rotate(d * q * 62)
    c.scale(1.6 + abs(q) * 1.1, 1.6 + abs(q) * 1.1)
    c.translate(-540, -960)
    img(c, im)
    c.restore()
    c.restore()


def t_rubber(c, a, b, p):
    """The frame stretches like the dog does, then snaps into the next shot."""
    if p < .55:
        k = p / .55
        c.save()
        c.translate(540, 960)
        c.scale(1 + 1.4 * k * k, 1 - .3 * k)
        c.translate(-540, -960)
        img(c, a)
        c.restore()
    else:
        k = (p - .55) / .45
        c.save()
        c.translate(540, 960)
        s = 1 + .22 * (1 - k) * math.cos(k * 9)
        c.scale(s, 2 - s)
        c.translate(-540, -960)
        img(c, b)
        c.restore()


def t_into(c, a, b, p, cx=540, cy=800):
    """Fly into a point on the old shot; the new one opens from there."""
    e = p ** 2.2
    img(c, b, 255, 0, 0, .8 + .2 * e)
    c.save()
    c.translate(cx, cy)
    c.scale(1 + 7 * e, 1 + 7 * e)
    c.translate(-cx, -cy)
    img(c, a, 255 * clamp(1.6 - p * 1.8))
    c.restore()


def t_spinner(c, a, b, p):
    """Loading-ring iris: the new shot opens through a spinning ring."""
    img(c, a)
    R = 2300 * p ** 2.4
    s = OV(540, 900, R + 1, R + 1)
    c.save()
    c.clipPath(s, skia.ClipOp.kIntersect, True)
    img(c, b)
    c.restore()
    for i in range(14):
        an = i * .449 + p * 7
        fill(c, OV(540 + R * math.cos(an), 900 + R * math.sin(an), 32, 32), (255, 255, 255))


WHITE = [(255, 255, 255), (255, 214, 60), (255, 72, 110)]
GL = lambda s: (lambda c, a, b, p: t_glitch(c, a, b, p, s))
WH = lambda d: (lambda c, a, b, p: t_whip(c, a, b, p, d))
DG = lambda cols: (lambda c, a, b, p: t_diag(c, a, b, p, cols))
VW = lambda d: (lambda c, a, b, p: t_vwhip(c, a, b, p, d))
SP = lambda d: (lambda c, a, b, p: t_spin(c, a, b, p, d))
ST = lambda col: (lambda c, a, b, p: t_star(c, a, b, p, col))
SL = lambda cols: (lambda c, a, b, p: t_slam(c, a, b, p, cols))
IN = lambda x, y: (lambda c, a, b, p: t_into(c, a, b, p, x, y))

# (start, shot, transition into it, its length, motion blur)
S = [(0.0, h_leap, None, 0, 0),
     (w(0, 4) - .08, h_burst, GL(1), .16, 1),
     (w(0, 6) - .08, h_scream, SP(1), .2, 1),
     (L(1) - .05, obby_fly, t_pix, .3, 1),
     (w(1, 5) - .1, sign_shot, IN(540, 760), .24, 1),
     (L(2) - .1, press1, WH(1), .22, 1),
     (w(2, 2) - .32, k1, IN(540, 900), .2, 1),
     (L(3) - .1, frozen, t_pix, .2, 0),
     (w(4, 0) - .02, lagpop, GL(2), .08, 0),
     (w(4, 1) - .06, falling, VW(1), .24, 1),
     (w(4, 9) - .18, thud, VW(1), .14, 1),
     (L(5) - .05, climb1, t_spinner, .3, 0),
     (w(5, 3) - .03, climb2, SP(-1), .2, 1),
     (L(6) - .02, mom_shot, t_rubber, .3, 0),
     (L(7) - .05, mom_buf, t_zoom, .2, 0),
     (L(8) - .04, dog_shot, DG(WHITE), .26, 1),
     (L(9) - .04, bus_shot, t_rubber, .3, 1),
     (w(9, 4) - .06, birds_shot, VW(-1), .24, 0),
     (L(10) - .03, ping_shot, t_spinner, .28, 0),
     (w(10, 5) - .05, gauge, SL([(255, 40, 90), (40, 16, 100)]), .28, 0),
     (w(10, 7) - .05, hand_fade, IN(540, 1020), .2, 0),
     (L(11) - .05, sub_shot, t_tear, .3, 0),
     (L(12) - .03, chase, WH(-1), .24, 1),
     (w(12, 7) - .05, legs, VW(1), .2, 0),
     (L(13) - .03, door_shot, GL(3), .18, 1),
     (L(14) - .1, gran1, IN(540, 960), .28, 0),
     (w(14, 2) - .06, gran2, t_zoom, .2, 0),
     (L(15) - .03, flood, t_cookie, .4, 1),
     (w(15, 4) - .04, router_shot, VW(-1), .22, 0),
     (L(16) - .02, fix_shot, SP(1), .2, 0),
     (L(17) - .02, bite, DG([(255, 214, 60), (255, 255, 255), (232, 40, 130)]), .2, 1),
     (w(18, 0) - .02, eat(w(18, 0) - .02, 900, RED, (160, 10, 60), (210, 30, 80)), t_flash, .08, 0),
     (w(18, 2) - .02, eat(w(18, 2) - .02, 500, BRN, (210, 90, 30), (240, 130, 40)), WH(1), .14, 0),
     (w(18, 4) - .02, eat(w(18, 4) - .02, 50, YEL, (230, 180, 30), (250, 210, 70)), WH(-1), .14, 0),
     (w(18, 5) - .02, eat(w(18, 5) - .02, 1, GRN, (20, 170, 100), (50, 210, 130)), SL([(255, 255, 255), (60, 240, 140)]), .2, 0),
     (L(19) - .08, restore_shot, ST((90, 240, 140)), .3, 1),
     (w(19, 2) - .05, obby_back, t_tear, .28, 1),
     (w(19, 7) - .2, k2, IN(540, 800), .18, 1),
     (L(20) - .12, win, SL([(255, 214, 60), (255, 255, 255)]), .22, 1),
     (L(21) - .12, comment_shot, ST((255, 214, 60)), .3, 0),
     (L(22) - .08, more, t_cookie, .34, 0),
     (END - .12, h_leap, ST((255, 60, 110)), .2, 0)]

IMPACTS = [(0.02, 34), (w(0, 4), 26), (w(2, 2) + .05, 30), (w(4, 0), 40), (w(4, 9) - .02, 54), (w(5, 3), 26), (w(9, 3) + .28, 16), (w(9, 3) + .52, 16), (w(9, 3) + .76, 16), (w(10, 5), 22),
           (w(11, 0) + .36, 24), (w(14, 2), 12), (w(15, 0), 18), (w(17, 2) + .1, 44), (w(18, 0), 30), (w(18, 2), 30), (w(18, 4), 30), (w(18, 5), 44), (w(19, 9) + .02, 30), (L(20), 40)]
INK = [w(4, 0), w(4, 9) - .02, w(17, 2) + .1, w(18, 5), L(20)]
GLITCH = [(.14, .36), (L(5) + .5, L(5) + .9), (w(9, 3), w(9, 3) + .28), (w(12, 7), w(12, 7) + .25), (L(16) - .4, L(16) - .1)]


def shot_i(t):
    i = 0
    for k, s in enumerate(S):
        if t >= s[0]:
            i = k
    return i


def draw(c, t):
    i = shot_i(t)
    # transition windows sit across each cut
    for k, s in enumerate(S):
        if s[2] and s[0] - s[3] / 2 <= t < s[0] + s[3] / 2:
            p = (t - (s[0] - s[3] / 2)) / s[3]
            s[2](c, raw(S[k - 1][1], t), raw(s[1], t), p)
            return
    S[i][1](c, t)


def scene(c, t):
    amp = 0.0
    for t0, a in IMPACTS:
        u = t - t0
        if 0 <= u < .34:
            amp += a * (1 - u / .34) ** 2
    if amp:
        r = random.Random(int(t * 60))
        c.translate(540, 960)
        c.rotate(r.uniform(-1, 1) * amp * .03)
        k = 1.012 + amp * .0016
        c.scale(k, k)
        c.translate(-540 + r.uniform(-amp, amp), -960 + r.uniform(-amp, amp))
    ink = any(0 <= t - a < 2.5 / FPS for a in INK)
    if ink:
        m = 6.0
        off = -2.2
        c.saveLayer(None, skia.Paint(ColorFilter=skia.ColorFilters.Matrix([.2126 * m, .7152 * m, .0722 * m, 0, off, .2126 * m, .7152 * m, .0722 * m, 0, off,
                                                                           .2126 * m, .7152 * m, .0722 * m, 0, off + .12, 0, 0, 0, 1, 0])))
    if any(a <= t < b for a, b in GLITCH):
        im = raw(lambda cc, tt: draw(cc, tt), t)
        t_glitch(c, im, im, .5, int(t * 11))
    else:
        draw(c, t)
    if ink:
        c.restore()
    c.drawRect(BIG, skia.Paint(Shader=rad(540, 900, 1290, [((0, 0, 0), 0), ((0, 0, 0), 0), ((12, 0, 44), 128)], [0, .6, 1])))


EMPH = {'lag': RED, 'escaped': RED, 'roblox': YEL, 'why': CYN, 'jump': CYN, 'level': YEL, '999': RED, 'nothing': WHT, 'fall': RED, 'one': YEL, 'screen': RED, 'buffering': CYN, 'mom': PNK, 'dog': YEL,
        'rubberbands': CYN, 'bus': YEL, 'teleports': CYN, 'birds': CYN, 'stop': RED, 'ping': RED, 'climbing': RED, 'disconnect': RED, 'subscribe': RED, 'drops': GRN, 'chase': CYN, 'legs': YEL,
        'skipping': CYN, 'frames': CYN, 'kitchen': YEL, 'sweetie': PNK, 'never': RED, 'clear': CYN, 'cookies': BRN, 'billion': YEL, 'eating': RED, 'internet': CYN, 'fix': GRN, 'win': YEL,
        'comment': CYN, 'robbed': RED, 'more': PNK}
NOCAP = [(w(4, 0) - .02, w(4, 1) - .1), (w(18, 0) - .1, L(19) - .1), (L(20) - .1, L(21) - .1)]


def caps():
    out = []
    for l in TL:
        if l['i'] == 6:
            a = w(6, 0)
            out.append(("DINNER'S", a, READY, WHT))
            for s in STUT[:3]:
                out.append(('RE-', s, s + .18, PNK))
            out.append(('READY!', STUT[3], STUT[3] + .55, YEL))
            continue
        ws = l['words']
        i = 0
        while i < len(ws):
            wd, a, b = ws[i]
            word = wd.upper().strip()
            key = wd.lower().strip('.,?!')
            j = i + 1
            if key not in EMPH and j < len(ws) and ws[j][0].lower().strip('.,?!') not in EMPH and len(word) + len(ws[j][0]) < 11:
                word += ' ' + ws[j][0].upper()
                b = ws[j][2]
                j += 1
            nxt = ws[j][1] if j < len(ws) else b + .3
            if not any(p <= a < q for p, q in NOCAP):
                out.append((word.strip(), a, min(nxt, b + .3), EMPH.get(key, WHT)))
            i = j
    return out


CAPS = caps()


def hud(c, t):
    if t < L(1) - .05:
        k = back(clamp(t / .14))
        c.save()
        c.translate(540, 300)
        c.rotate(-3)
        c.scale(k, k)
        shaded(c, RR(-380, -112, 760, 220, 70), (40, 8, 60), 10, .4)
        text(c, '999 PING', 138, 0, 48, (255, 255, 255), 0, grad=RED)
        c.restore()
        return
    v = ping(t)
    n = int(round(v))
    col = (60, 240, 140) if n < 100 else ((255, 214, 60) if n < 400 else ((255, 140, 50) if n < 800 else (255, 50, 80)))
    pop = 1 + .22 * math.exp(-((t * 7) % 1) * 3) * (1 if n >= 800 else 0)
    if L(20) - .1 < t < L(21) + .1:
        return
    c.save()
    c.translate(190, 236)
    c.scale(pop, pop)
    p = RR(-136, -56, 272, 112, 44)
    fill(c, p, (22, 12, 56), 225)
    fx.base.stroke(c, p, 7, col)
    for i in range(4):
        fill(c, RR(-110 + i * 22, 20 - i * 15, 15, 12 + i * 15, 4), col, 255 if n < (800, 500, 200, 100)[i] or i == 0 else 60)
    text(c, str(n), 62, 54, 22, (255, 255, 255), 0)
    c.restore()


def overlay(c, t):
    hud(c, t)
    for i, (word, a, b, g) in enumerate(CAPS):
        if a <= t < b:
            age = t - a
            k = .55 + .45 * back(age / .09)
            c.save()
            c.translate(540, 1470)
            c.rotate((-3, 2, -2, 3)[i % 4] * (1 - .4 * clamp(age / .2)))
            c.scale(k, k)
            size = 150 if len(word) < 8 else (124 if len(word) < 11 else 100)
            text(c, word, size, 0, 15, OUT, 44)
            text(c, word, size, 0, 0, OUT, 30)
            text(c, word, size, 0, 0, (255, 255, 255), 0, grad=g)
            c.restore()


base.scene = scene
E.real_caption = overlay


def frame(i):
    t = i / FPS
    s = S[shot_i(t)]
    n = 2 if s[4] else 1
    if n == 1:
        return E.render(t).toarray(colorType=skia.kRGBA_8888_ColorType).tobytes()
    acc = None
    for k in range(n):
        a = E.render(t + k * .5 / (FPS * n)).toarray(colorType=skia.kRGBA_8888_ColorType).astype(np.uint16)
        acc = a if acc is None else acc + a
    return (acc // n).astype(np.uint8).tobytes()


FIX = (0, 2, 4, 5, 10, 11)


def chunk(k, size=300):
    fn = f'chunksfix/c{k:02d}.mp4' if k in FIX else f'chunks/c{k:02d}.mp4'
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
        os.makedirs('chunksfix', exist_ok=True)
        n = math.ceil(END * FPS / 300)
        for k in range(n):
            chunk(k)
        with open('chunks/list.txt', 'w') as f:
            for k in range(n):
                f.write(f"file 'c{k:02d}.mp4'\n")
        subprocess.check_call(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', 'chunks/list.txt', '-c', 'copy', 'video.mp4'])
        return
    if '--shots' in sys.argv:
        only = [(S[i][0] + (S[i + 1][0] if i + 1 < len(S) else END)) / 2 for i in range(len(S))]
    else:
        only = [float(a) for a in sys.argv[1:]]
    from PIL import Image
    ims = []
    for tt in only:
        try:
            ims.append(Image.fromarray(E.render(tt).toarray(colorType=skia.kRGBA_8888_ColorType)).convert('RGB').resize((216, 384), Image.LANCZOS))
        except Exception as e:
            import traceback
            print('FAIL', round(tt, 2), S[shot_i(tt)][1].__name__, repr(e), traceback.format_exc().strip().splitlines()[-3:])
            ims.append(Image.new('RGB', (216, 384), (255, 0, 0)))
    w_, h = ims[0].size
    cols = 9
    s = Image.new('RGB', (w_ * min(cols, len(ims)), h * math.ceil(len(ims) / cols)))
    for i, x in enumerate(ims):
        s.paste(x, ((i % cols) * w_, (i // cols) * h))
    s.save('sheet.png')
    print('sheet', len(ims), 'END', END)


if __name__ == '__main__':
    main()
