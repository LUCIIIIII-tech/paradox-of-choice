# Lucii Roblox Short 005: "What If Roblox Shut Down FOREVER In 60 Seconds?" 2.5D, 1440x2560, 60fps.
# Run: python probe.py  (test sheet)     python short.py --render  (full render)
# A real countdown runs on screen from the first frame. The last frame matches the first, so the video loops.
# All characters, usernames, games and the story are original to this channel.
import json, math, os, random, subprocess, sys
import skia
import s2
import s1
import base
import engine as E
import arena as A
import fx
import world4 as Wd
import world5 as X
from base import C, sh, mix, clamp, sm, back, lin, rad, RR, OV, PG, soft, stroke, text, W, H, OUT
from engine import shaded
from arena import plane, neon, NEON, YEL, WHT, PNK, CYN
from s1 import t_zoom, t_star, t_flash, burst, RED, GRN
from s2 import t_pix, t_spinner, GL, WH, DG, VW, SP, ST, SL, IN, grade, lines
from fx import P, fill, cam, pj, quad, actor, lit, glowdot, shaft, ring, spikes, BIG
from cast import nico
from world4 import sis, tag, plaza, wood_floor_room, stamp, PAL
from world5 import beans, chest, coin, coins_burst, coin_rain, void_bg, holo, digits, plate

base.TF[0] = skia.Typeface.MakeFromFile('C:/Windows/Fonts/ARLRDBD.TTF')
base.FONTS.clear()
Wd.ROUND = base.TF[0]
TL = json.load(open('timeline.json'))
END = round(TL[-1]['end'] + .3, 2)
DAY, ROSE, TEAL = ((255, 240, 200), 70, -1), ((255, 120, 190), 90, 1), ((90, 240, 200), 110, 1)
REDK, VOIDK, CYANR = ((255, 60, 70), 110, 1), ((170, 130, 255), 80, -1), ((90, 240, 255), 120, 1)


def w(i, k):
    return TL[i]['words'][k][1]


def L(i):
    return TL[i]['start']


def Z(i):
    return TL[i]['end']


DROP, ZERO = L(16), L(29)


def pop(t, t0, d=.16):
    return back(clamp((t - t0) / d)) if t >= t0 else 0


def talk(t, i):
    return .25 + .75 * abs(math.sin(t * 12)) if L(i) <= t < Z(i) else .12


def rem(t):
    """Seconds left. Mia's sale takes ten away in a quick roll, then the clock carries on in real time."""
    return max(0.0, 60 - t - 10 * sm(DROP, DROP + .3, t))


def person(c, fn, x, hy, s, key=None, rim=None, ao=50, rot=0, flip=False):
    """Place a character by the centre of their head, in screen pixels."""
    c.save()
    c.translate(x, hy + 525 * s)
    c.rotate(rot)
    c.scale(-s if flip else s, s)
    lit(c, fn, key, rim, ao)
    c.restore()


def soft_bg(c, fn, r=12):
    c.saveLayer(None, skia.Paint(ImageFilter=skia.ImageFilters.Blur(r, r)))
    fn()
    c.restore()


def crowd(c, t, rows=6, y0=860, dy=170, s0=.8, seed=2, signs=True):
    words = ('HELP!', 'NOOO!', 'RUN!', 'WHY?!', 'SAVE!', 'MOM!', 'NOT YET!')
    for j in range(rows):
        s = s0 * (1 + j * .22)
        n = int(1200 / (150 * s)) + 2
        for i in range(n):
            x = -60 + (i + (j % 2) * .5) * 1250 / (n - 1)
            b = abs(math.sin(t * 7 + i * 1.3 + j)) * 30 * s
            y = y0 + j * dy - b
            body, hair = PAL[(i + j * 2 + seed) % 7], PAL[(i * 3 + j + 2) % 7]
            if signs and (i + j) % 3 == 0:
                fx.base.stroke(c, P((x + 48 * s, y - 60 * s), (x + 48 * s, y - 250 * s)), 8 * s, (150, 96, 60))
                shaded(c, RR(x - 54 * s, y - 330 * s, 204 * s, 100 * s, 10 * s), (255, 252, 240), max(3, 6 * s), .3)
                wd = words[(i * 2 + j) % 7]
                ff = skia.Font(base.TF[0], 38 * s)
                c.drawString(wd, x + 48 * s - ff.measureText(wd) / 2, y - 264 * s, ff, skia.Paint(AntiAlias=True, Color=C((230, 40, 70))))
            s1.mini(c, x, y, s, body, hair, 90 + 50 * math.sin(t * 8 + i), False, i + j * 9)


def confetti(c, t, n=70, seed=8):
    q = random.Random(seed)
    for i in range(n):
        x, ph, sp, col = q.uniform(-20, 1100), q.random(), q.uniform(.5, 1.0), PAL[i % 7]
        y = ((t * sp * .5 + ph) % 1) * 2100 - 100
        c.save()
        c.translate(x + 40 * math.sin(t * 3 + i), y)
        c.rotate(t * 200 + i * 40)
        fill(c, RR(-13, -7, 26, 14, 4), col)
        c.restore()


def panic_row(c, t):
    for i in range(8):
        s1.mini(c, -10 + i * 158, 1880 - abs(math.sin(t * 9 + i)) * 40 + (i % 2) * 24, 2.5, PAL[(i + 2) % 7], PAL[(i * 3 + 1) % 7], 140 + 30 * math.sin(t * 11 + i), False, i)


def sad_minis(c, t, y=1800, s=2.0):
    for i in range(7):
        s1.mini(c, 40 + i * 170, y + (i % 2) * 30, s, PAL[i], PAL[(i * 3 + 2) % 7], 8 + 6 * math.sin(t * 3 + i), False, i)


# ---------- opening ----------

def h_sky(c, t, tt=None, show=1.0):
    tt = t if tt is None else tt
    u = max(0.0, tt)
    plaza(c, tt, 20 * u, -760, 260 + 70 * u)
    crowd(c, tt, 4, 1270, 165, .92, 3, False)
    for sx in (-1, 1):
        shaft(c, 540 + sx * 430, 1500, 540 + sx * (430 - 330 * math.sin(tt * 3 + sx)), -120, 60, 360, (255, 60, 80), 80)
    grade(c, (255, 20, 60), 44)
    if show:
        c.save()
        c.translate(540, 700)
        c.scale(show, show)
        c.translate(-540, -700)
        holo(c, '60', 540, 800, 500, tt)
        c.restore()
    plate(c, 'ROBLOX SHUTS DOWN', 540, 930, (255, 40, 60), 66, show)
    person(c, lambda: nico(c, mouth=1, scared=1, up=130, look=(0, -.9), tilt=3 * math.sin(tt * 9)), 540, 1200, 1.0, ((255, 80, 80), 80, 1), ROSE)


def h_close(c, t):
    u = t - w(0, 5)
    soft_bg(c, lambda: plaza(c, 3.0, 0, -900, 320), 12)
    grade(c, (255, 20, 60), 90)
    q = random.Random(4)
    for i in range(5):
        x, y = q.uniform(60, 1020), 60
        pts = [(x, y)]
        for k in range(6):
            x += q.uniform(-120, 120)
            y += q.uniform(60, 130)
            pts.append((x, y))
        n = 1 + int(clamp(u / .4) * 6)
        neon(c, P(*pts[:n + 1]), (255, 255, 255), 6)
    person(c, lambda: nico(c, mouth=1, scared=1, tilt=5 * math.sin(t * 22)), 540, 860, 2.0, REDK, ROSE, 0)


def h_flat(c, t):
    u = t - w(0, 7)
    c.drawRect(BIG, skia.Paint(Shader=lin(0, 0, 0, 1920, [(16, 18, 56), (30, 16, 80)])))
    shaded(c, RR(50, 400, 980, 860, 50), (44, 44, 70), 12, .4)
    fill(c, RR(84, 500, 912, 620, 24), (8, 22, 30))
    for i in range(13):
        fx.base.stroke(c, P((84 + i * 76, 500), (84 + i * 76, 1120)), 2, (30, 80, 90))
    for i in range(9):
        fx.base.stroke(c, P((84, 500 + i * 77), (996, 500 + i * 77)), 2, (30, 80, 90))
    text(c, 'ROBLOX HEALTH', 62, 540, 472, (255, 255, 255), 0)
    panic_row(c, t)
    head = 110 + 1500 * clamp(u / .55)
    p = skia.Path()
    p.moveTo(100, 810)
    x = 100
    beats = (240, 420, 560)
    amp = (1, .6, .3)
    while x < min(head, 985):
        hit = next((amp[i] for i, b in enumerate(beats) if abs(x - b) < 44), 0)
        if hit:
            b0 = next(b for b in beats if abs(x - b) < 44)
            p.lineTo(b0 - 34, 810)
            p.lineTo(b0 - 12, 810 + 90 * hit)
            p.lineTo(b0 + 4, 810 - 230 * hit)
            p.lineTo(b0 + 24, 810 + 130 * hit)
            p.lineTo(b0 + 44, 810)
            x = b0 + 46
        else:
            x += 8
            p.lineTo(x, 810)
    neon(c, p, (255, 60, 80) if head > 600 else (60, 255, 170), 7)
    fill(c, RR(84, 1140, 912, 84, 18), (255, 50, 70))
    text(c, 'PLAYERS ONLINE: 0', 58, 540, 1202, (255, 255, 255), 0)
    if t > w(0, 8):
        stamp(c, 'OFFLINE', 540, 830, pop(t, w(0, 8)), (255, 50, 80), 150, -6, plate=True)


def games_wall(c, t):
    c.drawRect(BIG, skia.Paint(Shader=lin(0, 0, 0, 1920, [(40, 20, 120), (110, 30, 170)])))
    for i in range(16):
        an = i * .3927 + t * .2
        fill(c, PG([(540, 860), (540 + 2400 * math.cos(an), 860 + 2400 * math.sin(an)), (540 + 2400 * math.cos(an + .17), 860 + 2400 * math.sin(an + .17))]), (255, 255, 255), 16)
    for i in range(6):
        x, y = (48, 550)[i % 2], 345 + (i // 2) * 340
        X.gamecard(c, x, y, 482, 330, i, t, pop(t, L(1) + .12 + i * .24))
    panic_row(c, t)


def nico_wait(c, t):
    plaza(c, t, 0, -640, 660)
    for i in range(6):
        x = (i * 230 + t * (300 + i * 40)) % 1400 - 150
        s1.mini(c, x, 1500 + (i % 2) * 60, 2.2, PAL[i], PAL[(i * 3 + 2) % 7], 110 + 40 * math.sin(t * 12 + i), False, i)
    lk = -.9 if t < w(2, 1) else .9
    person(c, lambda: nico(c, mouth=talk(t, 2), up=70, scared=.8, look=(lk, 0), tilt=6 * math.sin(t * 8)), 540, 880, 1.9, DAY, ROSE)


def inv_shot(c, t):
    soft_bg(c, lambda: plaza(c, 3.0, 0, -800, 300), 10)
    grade(c, (40, 20, 110), 120)
    X.inventory(c, t, sm(w(3, 3), w(3, 5) + .1, t))
    if t > w(3, 4):
        stamp(c, 'ONLY 1', 540, 1250, pop(t, w(3, 4)), (255, 50, 80), 120, -5, plate=True)


def count(s, a, b, t0):
    def f(c, t):
        u = t - t0
        burst(c, t, a, b, 540, 900, 18, .6)
        lines(c, t, 540, 900, 30, (255, 255, 255), 90, (560, 900))
        k = back(clamp(u / .16))
        c.save()
        c.translate(540, 1110)
        c.rotate(-4)
        c.scale(k, k)
        for dy in range(54, 0, -6):
            text(c, s, 640, 0, dy, OUT, 60)
        text(c, s, 640, 0, 0, OUT, 60)
        text(c, s, 640, 0, 0, (255, 255, 255), 0, grad=YEL)
        c.restore()
        spikes(c, t0, t, 540, 900, 900, (255, 240, 150))
        for i in range(9):
            s1.mini(c, (i * 150 + u * 900) % 1400 - 140, 1830 - (i % 3) * 44, 2.4, PAL[i % 7], PAL[(i * 3 + 2) % 7], 120 + 40 * math.sin(t * 12 + i), False, i)
    return f


def map_shot(c, t):
    X.mapscreen(c, t, t - L(5), sm(L(5) + .1, Z(5) - .1, t))


def nico_run(c, t):
    u = t - L(6)
    plaza(c, t, -900 + 1100 * u, -520, 620)
    lines(c, t, 540, 800, 26, (255, 255, 255), 70, (620, 900))
    fx.dust(c, L(6), t, 540, 1560, 16, 1.2)
    person(c, lambda: nico(c, ph=t * 18, walk=1, mouth=talk(t, 6), up=30, tilt=-5, look=(.7, 0)), 540, 880, 1.3, DAY, ROSE)


def obby_fall(c, t):
    u = t - L(7)
    old = fx.slab

    def fall(cc, x, y, z, w_, d, col, stripe=None, h=90):
        i = round((6050 - z) / 1000)
        k = max(0.0, u - .1 - i * .34)
        if z <= 1500:
            old(cc, x, y, z, w_, d, (40, 220, 190), (150, 255, 230), h)
        elif 1500 * k * k < 3000:
            old(cc, x, y + 1500 * k * k, z, w_, d, col, stripe, h)
    fx.slab = fall
    cam(0, -760, 380 + 60 * u, 1300, 1.0)
    fx.obby(c, t, False, 0, False)
    fx.slab = old
    r = random.Random(3)
    for i in range(30):
        k = (u * r.uniform(.5, 1.1) + r.random()) % 1
        x, sz = r.uniform(-20, 1100), r.uniform(14, 40)
        c.save()
        c.translate(x, 300 + 1300 * k)
        c.rotate(k * 300)
        shaded(c, RR(-sz, -sz * .7, sz * 2, sz * 1.4, sz * .4), PAL[i % 7], 4)
        c.restore()
    actor(c, 1300, -40, 0, lambda: nico(c, ph=t * 18, walk=1, mouth=.8, up=40, scared=.7, look=(.5, -.5)), 1.0, ((255, 190, 170), 60, -1), ROSE)
    plate(c, 'CHECKPOINT GONE', 540, 470, (255, 110, 40), 62, pop(t, w(7, 2)))


def tycoon_boom(c, t):
    u = t - L(8)
    tb = w(8, 2)
    X.tycoon(c, t, -40 + 70 * u, -640, 320, clamp((t - tb) * 3))
    X.explosion(c, tb, t, 540, 700, 640)
    hit = clamp((t - tb) / .3)
    person(c, lambda: nico(c, ph=t * 18, walk=1 - hit, mouth=.9 if hit else .3, up=30 + 120 * hit, scared=hit, tilt=-16 * hit), 640 + 170 * hit, 1040 - 120 * hit, 1.05, DAY if not hit else ((255, 170, 60), 120, 1), ROSE)


def sky_del(c, t):
    k = .66 * sm(L(10) - .1, L(11), t)
    plaza(c, t, 0, -560, 300)
    crowd(c, t, 3, 1340, 170, .92, 5, False)
    X.holes(c, k, t)
    person(c, lambda: nico(c, mouth=.7, up=90, scared=.9, look=(0, -.9)), 540, 1100, 1.05, DAY, CYANR)


def void_fall(c, t):
    u = t - L(11)
    void_bg(c, t)
    for i, (x, y, s, kind, g, r, n) in enumerate(((250, 420, .62, 'castle', 260, 10, 7), (840, 660, .72, 'burger', 340, -14, 12), (300, 1040, .54, 'ferris', 380, 16, 3))):
        yy = y + g * u * u + 120 * u
        X.isle(c, x, yy, s, kind, t, r * u)
    q = random.Random(2)
    for i in range(16):
        x, y0, rr = q.uniform(20, 1060), q.uniform(200, 900), q.uniform(-260, 260)
        c.save()
        c.translate(x + 26 * math.sin(t * 3 + i), y0 + 420 * u + 160 * u * u)
        c.rotate(rr * u)
        s1.mini(c, 0, 0, 1.1, PAL[i % 7], PAL[(i * 3 + 1) % 7], 130, False, i)
        c.restore()
    for x, y, s, g, n in ((250, 420, .62, 260, 7), (840, 660, .72, 340, 12), (300, 1040, .54, 380, 3)):
        tag(c, f'SERVER {n} OFFLINE', x if x > 300 else 290, y + g * u * u + 120 * u - 330 * s, (255, 170, 180), 36)


def stampede(c, t):
    u = t - L(12)
    plaza(c, t, 0, -640, 500 + 120 * u)
    crowd(c, t, 4, 1080, 170, 1.0, 7, True)
    person(c, lambda: nico(c, ph=t * 20, walk=1, mouth=talk(t, 12), up=60, tilt=4 * math.sin(t * 10)), 540, 880, 1.75, DAY, ROSE)
    for t0, sx, col in ((w(12, 0), -1, PAL[3]), (w(12, 1), 1, PAL[0])):
        v = t - t0
        if v > 0:
            c.save()
            c.translate(540 + sx * (260 + 1100 * v), 980 - 900 * v + 800 * v * v)
            c.rotate(sx * 700 * v)
            s1.mini(c, 0, 80, 2.6, col, PAL[5], 140, False, 3)
            c.restore()
            ring(c, t0, t, 540 + sx * 260, 980, 300, (255, 255, 255), 22)


def chest_far(c, t):
    u = t - L(13)
    void_bg(c, t)
    shaft(c, 720, -80, 720, 690, 120, 300, (255, 226, 130), 120)
    X.isle(c, 720, 720, .5, 'none', t)
    c.save()
    c.translate(720, 700)
    c.scale(1 + .05 * math.sin(t * 8), 1 + .05 * math.sin(t * 8))
    glowdot(c, 0, -90, 300, (255, 226, 130), 200)
    chest(c, .46, 0, t, False)
    c.restore()
    for i, (x, y, s) in enumerate(((560, 880, .34), (420, 1010, .44), (230, 1190, .6))):
        shaded(c, RR(x - 170 * s * 2, y + 8 * math.sin(t * 2 + i), 340 * s * 2, 60 * s * 2, 26 * s * 2), PAL[i * 2], 7)
    person(c, lambda: nico(c, mouth=.5, up=40, look=(.9, -.7)), 310, 900, 1.35, VOIDK, CYANR)


def leap(c, t):
    u = t - L(14)
    p = clamp(u / 1.85)
    void_bg(c, t)
    lines(c, t, 540, 900, 22, (255, 255, 255), 70, (640, 900))
    X.isle(c, 40 - 500 * p, 1300, .9, 'none', t)
    X.isle(c, 1400 - 500 * p, 1240, .9, 'none', t)
    c.save()
    c.translate(1400 - 500 * p, 1210)
    chest(c, .62, 0, t, False)
    c.restore()
    person(c, lambda: nico(c, ph=2.2, walk=.9, mouth=.9, up=150, tilt=-12 + 24 * p, look=(.9, 0)), 270 + 460 * p, 880 - 420 * math.sin(math.pi * p) + 200, 1.25, VOIDK, CYANR, rot=-8 + 16 * p)


def clock_close(c, t):
    u = t - L(15)
    hot = t >= DROP
    c.drawRect(BIG, skia.Paint(Shader=lin(0, 0, 0, 1920, [(30, 26, 70), (70, 24, 96)] if not hot else [(110, 10, 40), (40, 6, 40)])))
    for y in (250, 1570):
        for i in range(-2, 16):
            fill(c, PG([(i * 96, y), (i * 96 + 48, y), (i * 96 + 108, y + 110), (i * 96 + 60, y + 110)]), (255, 200, 60))
            fill(c, PG([(i * 96 + 48, y), (i * 96 + 96, y), (i * 96 + 156, y + 110), (i * 96 + 108, y + 110)]), (30, 26, 50))
    shaded(c, RR(40, 560, 1000, 700, 70), (70, 74, 110), 13, .5)
    fill(c, RR(84, 640, 912, 540, 40), (10, 8, 24))
    for x, y in ((84, 600), (996, 600), (84, 1220), (996, 1220)):
        shaded(c, OV(x, y, 20, 20), (190, 196, 226), 5)
    v = rem(t)
    if DROP <= t < DROP + .3:
        q = random.Random(int(t * 40))
        s = f'{q.randrange(19, 30)}.{q.randrange(10, 99)}'
    else:
        s = f'{v:05.2f}'
    digits(c, s, 540, 1020, 300, (255, 255, 255), 0, grad=[(255, 240, 200), (255, 90, 80), (214, 20, 70)] if hot else [(220, 255, 240), (90, 255, 180), (20, 190, 130)])
    if hot:
        if t < DROP + .4:
            X.explosion(c, DROP, t, 540, 900, 180, 4)
        stamp(c, '-10', 830, 1290, pop(t, DROP + .05), (255, 50, 80), 170, -8, plate=True)
        plate(c, 'SECONDS MISSING', 430, 500, (255, 40, 60), 64, pop(t, DROP + .2))


def nico_hey(c, t):
    void_bg(c, t)
    X.isle(c, 540, 1560, 1.6, 'none', t)
    person(c, lambda: nico(c, mouth=talk(t, 17), up=120 if t < w(17, 1) else 60, tilt=5 * math.sin(t * 9), look=(0, -.7)), 540, 880, 1.9, VOIDK, CYANR)


def mia_sold(c, t):
    cam(0, -640, 820, 1000, 1.2)
    wood_floor_room(c, t)
    person(c, lambda: sis(c, mouth=talk(t, 18), smug=1, up=8, lookv=(.7, 0)), 300, 960, 1.45, DAY, TEAL)
    tag(c, 'Mia_Sells', 300, 590, (255, 214, 240), 40)
    k = pop(t, w(18, 1))
    if k:
        X.receipt(c, 770, 860, 1.0, k)
    if t > w(18, 4):
        v = pop(t, w(18, 4))
        coin(c, 300, 1290, 80 * v, t * 7)
        ring(c, w(18, 4), t, 300, 1290, 280, (255, 240, 170))


def chest_open(c, t):
    u = t - L(19)
    void_bg(c, t)
    glowdot(c, 540, 900, 900 * sm(.1, .4, u), (255, 226, 130), 220)
    X.isle(c, 540, 1380, 1.5, 'none', t)
    c.save()
    c.translate(540, 1360)
    chest(c, 1.2, sm(.05, .35, u), t)
    c.restore()
    coins_burst(c, L(19) + .2, t, 540, 960, 54, 3)


def rich(c, t):
    void_bg(c, t)
    glowdot(c, 540, 900, 900, (255, 226, 130), 200)
    shaded(c, OV(540, 1900, 960, 560), (255, 200, 60), 10)
    q = random.Random(7)
    for i in range(120):
        an = q.uniform(math.pi, 2 * math.pi)
        rr = q.uniform(.1, 1) ** .5
        coin(c, 540 + 900 * rr * math.cos(an), 1880 + 520 * rr * math.sin(an), q.uniform(30, 52), q.uniform(0, 6))
    person(c, lambda: nico(c, mouth=talk(t, 20), up=165, tilt=4 * math.sin(t * 9)), 540, 860, 1.55, ((255, 226, 130), 90, -1), ROSE)
    coin_rain(c, t, 34, 4, 34, 1.2)


def beans_sad(c, t):
    u = t - L(21)
    void_bg(c, t)
    grade(c, (20, 30, 130), 110)
    c.save()
    c.translate(540, 960)
    c.scale(1 + .06 * u, 1 + .06 * u)
    c.translate(-540, -960)
    X.block(c, 540, 1330, 1.25, t)
    person(c, lambda: beans(c, mouth=(.1 + .2 * abs(math.sin(t * 8))) if t < Z(21) else 0, sad=1, t=t), 540, 750, 1.1, VOIDK, CYANR)
    tag(c, 'beans_noob7', 540, 470, (255, 240, 170), 44)
    c.restore()
    plate(c, 'FRIENDS: 0', 800, 1240, (70, 120, 240), 58, pop(t, w(21, 2)), 4)


def last_block(c, t):
    u = t - L(23)
    void_bg(c, t)
    for i, (x, y, s, kind, r) in enumerate(((180, 700, .3, 'castle', 14), (900, 900, .34, 'burger', -18), (820, 480, .24, 'ferris', 22))):
        X.isle(c, x, y + 260 * u * u, s, kind, t, r * u)
    z = .5 + .3 * sm(0, 2.5, u)
    X.block(c, 540, 1100, z, t)
    person(c, lambda: beans(c, sad=1, t=t, up=60 + 60 * math.sin(t * 8)), 540, 1100 - 525 * z * .8, z * .8, VOIDK, CYANR)
    k = pop(t, w(23, 1))
    if k:
        c.save()
        c.translate(250, 860 + 16 * math.sin(t * 9))
        c.rotate(-24)
        c.scale(k, k)
        shaded(c, PG([(-130, -38), (40, -38), (40, -90), (150, 0), (40, 90), (40, 38), (-130, 38)]), (255, 214, 60), 8)
        c.restore()
        plate(c, 'THE LAST BLOCK', 540, 520, (255, 60, 130), 62, pop(t, w(23, 2)))


def versus(c, t):
    u = t - L(24)
    a = PG([(-10, -10), (760, -10), (320, 1930), (-10, 1930)])
    b = PG([(760, -10), (1090, -10), (1090, 1930), (320, 1930)])
    c.save()
    c.clipPath(a, skia.ClipOp.kIntersect, True)
    burst(c, t, (255, 170, 40), (255, 214, 90), 300, 900, 16, .5)
    c.save()
    c.translate(300, 1120)
    chest(c, .78, 1, t, False)
    c.restore()
    coin_rain(c, t, 14, 2, 26)
    text(c, '1,000,000', 84, 290, 560, OUT, 20)
    text(c, '1,000,000', 84, 290, 560, (255, 255, 255), 0)
    c.restore()
    c.save()
    c.clipPath(b, skia.ClipOp.kIntersect, True)
    void_bg(c, t)
    grade(c, (30, 60, 180), 70)
    X.block(c, 780, 1240, .62, t)
    person(c, lambda: beans(c, sad=1, t=t), 780, 900, .66, VOIDK, CYANR)
    text(c, '1 FRIEND', 74, 840, 560, OUT, 18)
    text(c, '1 FRIEND', 74, 840, 560, (255, 255, 255), 0, grad=CYN)
    c.restore()
    fx.base.stroke(c, P((760, -10), (320, 1930)), 34, (255, 255, 255))
    fx.base.stroke(c, P((760, -10), (320, 1930)), 12, OUT)
    k = pop(t, L(24) + .05)
    c.save()
    c.translate(540, 900)
    c.rotate(-8 + 4 * math.sin(t * 9))
    c.scale(k, k)
    shaded(c, OV(0, 0, 170, 170), (255, 50, 80), 11)
    text(c, 'VS', 150, 0, 54, (255, 255, 255), 12)
    c.restore()


def regret(c, t):
    void_bg(c, t)
    X.isle(c, 540, 1560, 1.6, 'none', t)
    lk = math.sin(t * 7) * .9
    person(c, lambda: nico(c, mouth=talk(t, 25), scared=.9, tilt=4 * math.sin(t * 14), look=(lk, 0), up=50), 540, 880, 2.0, VOIDK, CYANR, 20)
    for i in range(3):
        d = (t * 2 + i * .33) % 1
        x = (250, 830, 780)[i]
        fill(c, OV(x, 700 + 280 * d, 16, 22), (120, 214, 255), 240 * (1 - d))


def chest_drop(c, t):
    u = t - Z(25)
    void_bg(c, t)
    s = 1.2 * (1 - .78 * sm(0, .9, u))
    c.save()
    c.translate(540, 720 + 460 * u)
    c.rotate(70 * u)
    glowdot(c, 0, -160 * s, 460 * s, (255, 226, 130), 180)
    chest(c, s, 0, t)
    c.restore()
    coins_burst(c, Z(25), t, 540, 720, 36, 6, 800, -900, 26)
    plate(c, 'BYE BYE ROBUX', 540, 500, (255, 170, 30), 70, pop(t, Z(25) + .1))


def three(c, t):
    u = t - L(26)
    void_bg(c, t)
    holo(c, '3', 540, 860, 620, t)
    lines(c, t, 540, 900, 26, (255, 255, 255), 80, (640, 900))
    X.block(c, 790, 1240, .6, t)
    person(c, lambda: beans(c, sad=.6, t=t, up=120, mouth=.5, lookv=(-.9, -.4)), 790, 920, .62, VOIDK, CYANR)
    person(c, lambda: nico(c, ph=2.2, walk=.9, mouth=.9, up=150, tilt=-10, look=(.9, .4)), 120 + 330 * u, 620 + 260 * u, 1.1, VOIDK, ROSE, rot=-14)


def two(c, t):
    u = t - L(27)
    void_bg(c, t)
    holo(c, '2', 540, 740, 520, t)
    g = sm(0, .35, u)
    for sx, sleeve, skin in ((-1, (255, 142, 60), (255, 208, 170)), (1, (70, 130, 240), (255, 214, 84))):
        c.save()
        c.translate(540 + sx * (420 - 340 * g), 1040 + sx * 30 * (1 - g))
        c.rotate(sx * 12)
        shaded(c, RR(0 if sx > 0 else -760, -76, 760, 152, 60), sleeve, 9)
        shaded(c, RR(-20 if sx > 0 else -60, -92, 80, 184, 30), sh(sleeve, .8), 8, .5)
        shaded(c, OV(-sx * 70, 0, 92, 84), skin, 9, .8)
        c.restore()
    if u > .3:
        ring(c, L(27) + .3, t, 540, 1040, 560, (255, 255, 255), 30)
        fx.spikes(c, L(27) + .3, t, 540, 1040, 620, (255, 240, 170))


def one(c, t):
    u = t - L(28)
    void_bg(c, t)
    X.holes(c, .4 + .6 * u, t, 6)
    c.save()
    c.translate(540, 1140)
    fx.portal(c, t, 340 + 200 * u)
    c.restore()
    holo(c, '1', 540, 720, 380, t)
    person(c, lambda: nico(c, mouth=.8, up=40, tilt=8, look=(.8, 0), scared=.8), 430, 1020, .86, VOIDK, ROSE)
    person(c, lambda: beans(c, mouth=.8, up=40, tilt=-8, lookv=(-.8, 0), scared=.8, t=t), 660, 1060, .76, VOIDK, ROSE)
    if u > .8:
        c.drawRect(BIG, skia.Paint(Color=C((255, 255, 255), 255 * clamp((u - .8) / .2))))


def zero(c, t):
    u = t - L(29)
    c.drawRect(BIG, skia.Paint(Color=C((6, 4, 16))))
    a = .75 + .25 * math.sin(t * 40) * math.sin(t * 13)
    c.drawRect(BIG, skia.Paint(Shader=rad(540, 900, 720, [((255, 30, 60), 70 * a), ((255, 30, 60), 0)])))
    digits(c, '00.00', 540, 1010, 280, (255, 255, 255), 0, grad=[(255, 200, 190), (255, 60, 80), (190, 10, 50)])
    fx.spinner(c, 540, 1240, 60, t, (255, 90, 110))
    text(c, 'SHUTTING DOWN', 54, 540, 620, (255, 120, 130), 0)
    for k in range(70):
        fill(c, RR(0, k * 28 + (t * 90) % 28, 1080, 4, 0), (255, 255, 255), 8)


def update_shot(c, t):
    u = t - (L(30) - .05)
    plaza(c, t, 0, -620, 260)
    crowd(c, t, 3, 1400, 170, .92, 4, False)
    confetti(c, t)
    k = back(clamp(u / .18))
    c.save()
    c.translate(540, 900)
    c.scale(k, k)
    c.translate(-540, -900)
    X.update_panel(c, t, sm(.1, .7, u), u)
    c.restore()


def deleted_shot(c, t):
    soft_bg(c, lambda: plaza(c, 3.0, 0, -800, 300), 10)
    grade(c, (120, 20, 60), 100)
    X.inventory(c, t, sm(L(31) + .1, w(31, 3), t), False)
    sad_minis(c, t, 1760)
    if t > w(31, 3):
        stamp(c, 'DELETED', 540, 830, pop(t, w(31, 3)), (255, 40, 60), 150, -7, plate=True)


def friend_win(c, t):
    tl = w(31, 7)
    plaza(c, t, 0, -640, 400)
    confetti(c, t, 50, 3)
    v = (t - w(31, 4)) / max(.1, tl - w(31, 4))
    y = -300 + 1490 * clamp(v) ** 2
    if t >= tl:
        fx.dust(c, tl, t, 540, 1260, 22, 1.6)
    c.save()
    c.translate(810, y)
    chest(c, .74, 1 if t >= tl + .1 else 0, t, False)
    c.restore()
    coins_burst(c, tl, t, 810, 1160, 54, 5)
    person(c, lambda: nico(c, mouth=.8, up=150, look=(.7, 0)), 245, 830, 1.05, DAY, ROSE)
    person(c, lambda: beans(c, mouth=.8, up=150, lookv=(.7, 0), t=t), 590, 900, .92, DAY, ROSE)
    tag(c, "FRIENDS: 1", 420, 520, (120, 255, 180), 50)


def half(c, t):
    soft_bg(c, lambda: plaza(c, 3.0, 0, -760, 620), 9)
    grade(c, (255, 190, 90), 40)
    person(c, lambda: nico(c, mouth=.1, look=(-.9, 0), tilt=-4), 900, 960, 1.5, DAY, ROSE)
    person(c, lambda: beans(c, mouth=talk(t, 32), sly=1, lookv=(.7, 0), t=t, tilt=3 * math.sin(t * 5)), 400, 880, 1.8, DAY, ROSE, 20)
    if t > w(32, 4):
        coin(c, 180, 1240, 80, t * 6)


def poll_shot(c, t):
    soft_bg(c, lambda: plaza(c, 3.0, 0, -800, 300), 10)
    grade(c, (255, 60, 130), 80)
    k = back(clamp((t - L(33)) / .18))
    c.save()
    c.translate(540, 880)
    c.scale(k, k)
    c.translate(-540, -880)
    X.poll(c, t, t - L(33))
    c.restore()


def next_shot(c, t):
    h_sky(c, t, t - END, pop(t, w(34, 3), .2))


# (start, shot, transition into it, its length, motion blur)
S = [(0.0, h_sky, None, 0, 0),
     (w(0, 5) - .03, h_close, None, 0, 0),
     (w(0, 7) - .03, h_flat, GL(1), .08, 0),
     (L(1) - .03, games_wall, SL([(255, 255, 255), (255, 60, 80)]), .16, 0),
     (L(2) - .02, nico_wait, None, 0, 0),
     (L(3) - .02, inv_shot, WH(1), .14, 0),
     (L(4) - .02, count('50', (255, 150, 40), (255, 90, 40), L(4)), t_flash, .08, 0),
     (Z(4) + .02, map_shot, IN(540, 900), .1, 0),
     (L(6) - .02, nico_run, WH(-1), .14, 1),
     (L(7) - .02, obby_fall, t_pix, .14, 0),
     (L(8) - .02, tycoon_boom, None, 0, 0),
     (L(9) - .02, count('40', (240, 40, 120), (255, 70, 90), L(9)), t_flash, .08, 0),
     (Z(9) + .02, sky_del, DG([(255, 255, 255), (120, 240, 255), (70, 90, 255)]), .16, 0),
     (L(11) - .02, void_fall, GL(2), .1, 0),
     (L(12) - .02, stampede, WH(1), .14, 1),
     (L(13) - .02, chest_far, None, 0, 0),
     (L(14) - .03, leap, IN(720, 700), .12, 1),
     (L(15) - .02, clock_close, t_flash, .08, 0),
     (L(17) - .02, nico_hey, None, 0, 0),
     (L(18) - .02, mia_sold, ST((255, 110, 190)), .18, 0),
     (L(19) - .02, chest_open, SP(1), .14, 0),
     (L(20) - .02, rich, None, 0, 0),
     (L(21) - .03, beans_sad, GL(3), .08, 0),
     (L(22) - .02, count('10', (200, 20, 60), (255, 50, 70), L(22)), t_flash, .08, 0),
     (Z(22) + .02, last_block, None, 0, 0),
     (L(24) - .02, versus, SL([(255, 255, 255), (255, 214, 60)]), .14, 0),
     (L(25) - .02, regret, None, 0, 0),
     (Z(25) + .01, chest_drop, None, 0, 1),
     (L(26) - .02, three, t_flash, .06, 1),
     (L(27) - .02, two, None, 0, 0),
     (L(28) - .02, one, None, 0, 0),
     (L(29), zero, None, 0, 0),
     (L(30) - .05, update_shot, t_flash, .1, 0),
     (L(31) - .02, deleted_shot, None, 0, 0),
     (w(31, 4) - .03, friend_win, WH(1), .14, 0),
     (L(32) - .02, half, None, 0, 0),
     (L(33) - .02, poll_shot, GL(4), .08, 0),
     (L(34) - .02, next_shot, DG([(255, 255, 255), (255, 214, 60), (255, 72, 110)]), .16, 0)]

IMPACTS = [(.02, 26), (w(0, 7), 24), (w(0, 8), 30), (L(2), 12), (w(3, 4), 22), (L(4), 34), (w(8, 2), 54), (L(9), 34), (L(12), 14), (w(12, 1), 14), (L(15), 34), (DROP, 50), (w(18, 1), 18),
           (L(19) + .2, 26), (L(22), 40), (L(24), 22), (Z(25), 18), (L(26), 34), (L(27) + .3, 30), (L(28), 34), (ZERO, 30), (L(30), 24), (w(31, 3), 34), (w(31, 7), 50), (w(31, 8), 18), (w(34, 3), 34)]
INK = [w(8, 2), DROP, w(31, 7)]
GLITCH = [(DROP, DROP + .28)]


def hud(c, t):
    """The countdown stays on screen for the whole run. It hides only while the clock itself fills the frame."""
    back_on = t >= w(34, 3)
    if (t >= ZERO and not back_on) or L(15) - .02 <= t < L(17) - .02:
        return
    v = 60.0 if back_on else rem(t)
    hot = v <= 10.0 and not back_on
    fr = v - math.floor(v)
    k = 1 + (.12 if hot else .05) * fr ** 4
    if hot:
        a = 120 * fr ** 2
        c.drawRect(skia.Rect.MakeWH(W, H), skia.Paint(Shader=rad(540, 960, 1240, [((255, 20, 50), 0), ((255, 20, 50), 0), ((255, 20, 50), a)], [0, .62, 1])))
    c.save()
    c.translate(540, 214)
    c.scale(k, k)
    q = RR(-300, -84, 600, 168, 66)
    c.drawPath(q, skia.Paint(AntiAlias=True, Shader=lin(0, -84, 0, 84, [(255, 70, 80), (200, 16, 60)] if hot else [(44, 26, 110), (20, 12, 60)])))
    fx.base.stroke(c, q, 9, (255, 255, 255) if hot else (255, 200, 60))
    shaded(c, OV(-214, 0, 52, 52), (255, 252, 244), 6, .4)
    an = v * 6.2832
    fx.base.stroke(c, P((-214, 0), (-214 + 34 * math.sin(an), -34 * math.cos(an))), 7, (255, 40, 60))
    fill(c, OV(-214, 0, 7, 7), OUT)
    digits(c, f'{v:05.2f}', 62, 46, 122, (255, 255, 255), 0, grad=None if hot else YEL)
    c.restore()


EMPH = {'60 seconds': YEL, 'roblox': YEL, 'died': RED, 'forever': RED, 'every': CYN, 'game': CYN, 'message': RED, 'wait': WHT, 'all': RED, 'save': CYN, 'one': YEL, 'thing': YEL, 'million': YEL, 'robux': YEL, 'chest': YEL,
        'map': CYN, 'mine': YEL, 'coming': CYN, 'obby': PNK, 'crumbles': RED, 'tycoon': GRN, 'blows': RED, 'sky': CYN, 'deleting': RED, 'servers': CYN, 'nothing': RED, 'sorry': PNK, 'close': YEL, 'jump': CYN,
        'hey': RED, 'ten': YEL, 'seconds': YEL, 'sold': RED, 'five': YEL, 'rich': YEL, 'friend': CYN, 'noob': CYN, 'alone': PNK, 'last': RED, 'block': CYN, 'regret': RED, 'update': GRN, 'stuff': YEL, 'deleted': RED,
        'keep': GRN, 'everything': GRN, 'half': YEL, 'next': RED}
SKIP = {4, 9, 15, 16, 22, 26, 27, 28, 29}


def caps():
    out = []
    for l in TL:
        if l['i'] in SKIP:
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
            nxt = ws[j][1] if j < len(ws) else b + .22
            out.append((word.strip(), a, min(nxt, b + .26), EMPH.get(key, WHT)))
            i = j
    return out


s2.S, s2.IMPACTS, s2.INK, s2.GLITCH, s2.END, s2.TL = S, IMPACTS, INK, GLITCH, END, TL
s2.CAPS, s2.hud = caps(), hud
base.scene = s2.scene
E.real_caption = s2.overlay
frame = s2.frame


def main():
    os.makedirs('chunks', exist_ok=True)
    n = math.ceil(END * 60 / 300)
    for k in range(n):
        s2.chunk(k)
    with open('chunks/list.txt', 'w') as f:
        for k in range(n):
            f.write(f"file 'c{k:02d}.mp4'\n")
    subprocess.check_call(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', 'chunks/list.txt', '-c', 'copy', 'video.mp4'])


if __name__ == '__main__' and '--render' in sys.argv:
    main()
