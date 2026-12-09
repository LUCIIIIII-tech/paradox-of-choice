# Lucii Roblox Short 004: "What If Your Sister Sold Your Roblox Account?" 2.5D, 1440x2560, 60fps.
# Run: python probe.py  (test sheet)     python short.py --render  (full render)
# Editing follows hard cuts with objects popping in; big wipes are saved for the biggest moments.
# All characters, usernames and the story are original to this channel.
import json, math, os, random, subprocess, sys
import skia
import s2
import s1
import base
import engine as E
import arena as A
import fx
import world4 as Wd
from base import C, sh, mix, clamp, sm, back, lin, rad, RR, OV, PG, soft, stroke, text, W, H, OUT
from engine import shaded
from arena import plane, neon, NEON, YEL, WHT, PNK, CYN
from s1 import t_zoom, t_star, t_flash, burst, RED, GRN, BRN, cookie
from s2 import t_pix, t_spinner, t_rubber, GL, WH, DG, VW, SP, ST, SL, IN, grade, lines
from fx import P, fill, cam, pj, quad, actor, lit, glowdot, shaft, ring, spikes, BIG
from cast import nico
from world4 import sis, toast, hacker, tag, plaza, wood_floor_room, panel, account_card, stamp, day_title, lair, hdesk, PAL, avatar

base.TF[0] = skia.Typeface.MakeFromFile('C:/Windows/Fonts/ARLRDBD.TTF')
base.FONTS.clear()
Wd.ROUND = base.TF[0]
TL = json.load(open('timeline.json'))
END = round(TL[-1]['end'] + .3, 2)
DAYK, ROSE, TEAL = ((255, 240, 200), 70, -1), ((255, 120, 190), 90, 1), ((90, 240, 200), 110, 1)
GREENK = ((60, 255, 170), 100, 1)


def w(i, k):
    return TL[i]['words'][k][1]


def L(i):
    return TL[i]['start']


def pop(t, t0, d=.16):
    return back(clamp((t - t0) / d)) if t >= t0 else 0


def coin(c, x, y, r, spin=0.0):
    k = abs(math.cos(spin)) * .86 + .14
    p = OV(x, y, r * k, r)
    c.drawPath(p, skia.Paint(AntiAlias=True, Shader=lin(x - r, y - r, x + r, y + r, [(255, 244, 170), (255, 200, 60), (214, 130, 30)])))
    fx.base.stroke(c, p, max(3, r * .12), (120, 66, 20))
    fx.base.stroke(c, OV(x, y, r * k * .68, r * .68), max(2, r * .07), (255, 236, 150), 220)
    fill(c, OV(x - r * k * .34, y - r * .36, r * k * .2, r * .14), (255, 255, 255), 190)


def pet(c, x, y, s, col, t, seed=0):
    b = abs(math.sin(t * 6 + seed)) * 18 * s
    c.save()
    c.translate(x, y - b)
    c.scale(s, s)
    for sx in (-1, 1):
        shaded(c, OV(sx * 44, -148, 24, 40), col, 6)
    shaded(c, OV(0, -74, 86, 78), col, 8)
    fill(c, OV(0, -46, 54, 40), (255, 255, 255), 170)
    for sx in (-1, 1):
        fill(c, OV(sx * 28, -92, 12, 15), OUT)
        fill(c, OV(sx * 28 + 4, -97, 4, 5), (255, 255, 255))
    fx.base.stroke(c, skia.Path().moveTo(-12, -64).quadTo(0, -54, 12, -64), 5)
    c.restore()


def crowd(c, t, rows=6, y0=860, dy=170, s0=.8, mia=0.0, seed=2, signs=True):
    r = random.Random(seed)
    words = ('BID!', '1M!', 'MINE!', 'SELL!', '2M!', 'ME!', 'HERE!')
    for j in range(rows):
        s = s0 * (1 + j * .22)
        n = int(1200 / (150 * s)) + 2
        for i in range(n):
            x = -60 + (i + (j % 2) * .5) * 1250 / (n - 1)
            b = abs(math.sin(t * 7 + i * 1.3 + j)) * 30 * s
            y = y0 + j * dy - b
            body = (255, 110, 170) if (mia and (i * 7 + j * 3) % 10 / 10 < mia) else PAL[(i + j * 2) % 7]
            hair = (120, 60, 40) if body == (255, 110, 170) else PAL[(i * 3 + j + 2) % 7]
            if signs and (i + j) % 3 == 0:
                fx.base.stroke(c, P((x + 48 * s, y - 60 * s), (x + 48 * s, y - 250 * s)), 8 * s, (150, 96, 60))
                shaded(c, RR(x - 44 * s, y - 330 * s, 184 * s, 100 * s, 10 * s), (255, 252, 240), max(3, 6 * s), .3)
                wd = words[(i * 2 + j) % 7]
                ff = skia.Font(base.TF[0], 40 * s)
                c.drawString(wd, x + 48 * s - ff.measureText(wd) / 2, y - 264 * s, ff, skia.Paint(AntiAlias=True, Color=C((230, 40, 70))))
            s1.mini(c, x, y, s, body, hair, 90 + 50 * math.sin(t * 8 + i), False, i + j * 9)


# ---------- shots ----------

def soft_bg(c, fn, r=12):
    c.saveLayer(None, skia.Paint(ImageFilter=skia.ImageFilters.Blur(r, r)))
    fn()
    c.restore()


def nico_head_shot(c, t, bg, y=70, s=1.0, z=540, key=DAYK, **kw):
    bg()
    actor(c, z, 0, y, lambda: nico(c, only_head=True, **kw), s, key, None, shadow=0, ao=0)


def room(c, t, z=250, y=-700, x=0, bed=True):
    cam(x, y, z, 1000, 1.2)
    wood_floor_room(c, t, bed_on=bed)


def h1(c, t):
    room(c, t, 460, -640)
    actor(c, 1500, 360, 0, lambda: sis(c, up=120, mouth=.5, smug=1), .92, DAYK, ROSE)
    p = pj(360, -830, 1500)
    coin(c, p[0] + 70, p[1], 70, t * 6)
    actor(c, 880, -130, 40, lambda: nico(c, scared=1, mouth=1, up=140, tilt=-6), 1.0, DAYK, None, ao=40)
    lines(c, t, 540, 800, 22, (255, 255, 255), 60, (640, 880))


def h2(c, t):
    u = t - w(0, 4)
    soft_bg(c, lambda: room(c, 3.0, 300), 10)
    grade(c, (40, 20, 110), 90)
    account_card(c, 540, 880, 1.18, 'NicoNine', 500, '5', 'Mia_Sells')
    stamp(c, 'SOLD', 282, 790, pop(t, w(0, 5)), (255, 40, 70), 76, plate=True)


def h3(c, t):
    u = t - w(0, 11)
    plaza(c, t, 0, -640, 300 + 60 * u)
    crowd(c, t, 5, 960, 170, .9)
    if t > w(0, 14):
        k = pop(t, w(0, 14))
        c.save()
        c.translate(540, 560)
        c.scale(k, k)
        text(c, 'WHY?!', 230, 0, 0, (255, 255, 255), 44, grad=RED)
        c.restore()


def d1(c, t):
    u = t - L(1)
    room(c, t, 170)
    actor(c, 1280, -220, 0, lambda: nico(c, ph=t * 4, up=8, look=(.8, 0)), 1.0, DAYK, None)
    tag(c, 'NicoNine', *pj(-220, -760, 1280), (255, 255, 255), 36)
    day_title(c, 'DAY 1', u)


def login(c, t):
    u = t - L(2)
    soft_bg(c, lambda: room(c, 3.0, 1500, -760), 16)
    shaded(c, RR(30, 170, 1020, 1300, 40), (34, 30, 56), 10, .5)
    c.drawRect(skia.Rect.MakeXYWH(66, 206, 948, 1228), skia.Paint(Shader=lin(0, 206, 0, 1434, [(70, 150, 250), (150, 220, 255)])))
    for x, y, s_ in ((200, 1320, 1), (820, 1280, .8)):
        E.cloud(c, x, y, s_)
    shaded(c, RR(430, 1470, 220, 110, 10), (40, 36, 66), 7, .5)
    shaded(c, RR(280, 1570, 520, 34, 12), (60, 56, 90), 6, .5)
    shaded(c, RR(40, 1650, 1000, 150, 26), (60, 56, 96), 8, .5)
    for j in range(2):
        for i in range(13):
            fill(c, RR(70 + i * 73 + j * 16, 1668 + j * 60, 62, 48, 10), (120, 116, 170))
    Wd.panel(c, 110, 260, 860, 1080, 'LOGIN', (255, 70, 90))
    text(c, 'Username', 44, 170, 520, (120, 110, 160), 0, left=True)
    fx.base.stroke(c, RR(170, 540, 740, 100, 22), 5, (160, 156, 200))
    text(c, 'NicoNine', 60, 200, 610, OUT, 0, left=True)
    text(c, 'Password', 44, 170, 720, (120, 110, 160), 0, left=True)
    fx.base.stroke(c, RR(170, 740, 740, 100, 22), 5, (160, 156, 200))
    for i in range(9):
        fill(c, OV(214 + i * 44, 790, 13, 13), OUT)
    shaded(c, RR(280, 910, 520, 120, 50), (70, 200, 120), 8)
    text(c, 'LOG IN', 66, 540, 992, (255, 255, 255), 0)
    if t > w(2, 1):
        k = pop(t, w(2, 1))
        c.save()
        c.translate(540, 1210)
        c.scale(k, k)
        shaded(c, RR(-380, -90, 760, 180, 34), (255, 60, 90), 9)
        text(c, 'ACCOUNT', 56, 0, -12, (255, 255, 255), 0)
        text(c, 'NOT FOUND', 56, 0, 56, (255, 255, 255), 0)
        c.restore()
    c.save()
    c.translate(600 + 60 * math.sin(t * 7), 1000 + 30 * math.sin(t * 9))
    c.rotate(-20)
    c.scale(1.5, 1.5)
    fill(c, PG([(0, 0), (0, 96), (26, 74), (44, 112), (60, 104), (42, 68), (76, 66)]), (255, 255, 255))
    fx.base.stroke(c, PG([(0, 0), (0, 96), (26, 74), (44, 112), (60, 104), (42, 68), (76, 66)]), 6)
    c.restore()


def nico_yell(c, t):
    room(c, t, 800, -640)
    actor(c, 1350, 0, 0, lambda: nico(c, mouth=1, up=70, scared=.8, tilt=5 * math.sin(t * 12)), 1.05, DAYK, ROSE)


def sis_door(c, t):
    u = t - L(3)
    room(c, t, 800, -640)
    actor(c, 1420, 0, 0, lambda: sis(c, mouth=.1 + .5 * abs(math.sin(t * 9)), smug=1, up=4), 1.08, DAYK, TEAL)
    tag(c, 'Mia_Sells', *pj(0, -800, 1420), (255, 214, 240), 34)
    if t > w(3, 4):
        k = pop(t, w(3, 4))
        p = pj(250, -470, 1400)
        coin(c, p[0], p[1], 90 * k, t * 7)
        ring(c, w(3, 4), t, p[0], p[1], 300, (255, 240, 170))


def five(c, t):
    u = t - L(4)
    burst(c, t, (240, 60, 40), (255, 120, 40), 540, 980, 18, .6)
    cam(0, -520, 0, 480, 0)
    actor(c, 470, 0, 350, lambda: nico(c, only_head=True, mouth=1, scared=1, tilt=4 * math.sin(t * 40)), 1.7, None, None, shadow=0, ao=0)
    spikes(c, L(4), t, 540, 1050, 900, (255, 240, 150))


def toast_card(c, t):
    u = t - L(5)
    plaza(c, t, 60 * math.sin(u), -560, 200 + 60 * u)
    actor(c, 1120, 0, 60, lambda: toast(c, mouth=.8, up=132), 1.0, DAYK, ROSE)
    tag(c, 'ToastLord99', *pj(0, -880, 1120), (255, 226, 120), 52)
    k = pop(t, w(5, 4))
    if k:
        c.save()
        c.translate(540, 500)
        c.scale(k, k)
        shaded(c, RR(-400, -66, 800, 132, 40), (70, 200, 120), 8)
        text(c, 'NEW OWNER!', 76, 0, 26, (255, 255, 255), 0)
        c.restore()


def toast_pets(c, t):
    u = t - L(6)
    plaza(c, t, 0, -640, 420)
    for i, (x, z, col) in enumerate(((-520, 1700, PAL[4]), (500, 1620, PAL[3]), (-320, 1250, PAL[1]), (340, 1180, PAL[5]))):
        plane(c, z, lambda x=x, col=col, i=i: pet(c, x, 0, 1.6, col, t, i))
    actor(c, 1300, 0, 0, lambda: toast(c, mouth=.3 + .7 * abs(math.sin(t * 11)), up=60 + 30 * math.sin(t * 8)), 1.0, DAYK, ROSE)
    for i, (x, col) in enumerate(((-420, PAL[0]), (390, PAL[2]))):
        plane(c, 800 + 140, lambda x=x, col=col, i=i: pet(c, x, 40, 1.5, col, t, i + 7))


def bid_card(price, seller, t0, day, col):
    def f(c, t):
        u = t - t0
        soft_bg(c, lambda: plaza(c, 3.0, 0, -700, 300), 9)
        grade(c, col, 80)
        for i, (x, cl) in enumerate(((120, PAL[3]), (960, PAL[0]))):
            s1.mini(c, x, 1860, 3.0, cl, PAL[(i * 3 + 2) % 7], 110, False, i)
        account_card(c, 540, 1010, 1.05, 'NicoNine', 500, price, seller)
        stamp(c, 'SOLD', 310, 930, pop(t, t0 + .42), (255, 40, 70), 72, plate=True)
        day_title(c, day, min(u, .8), 520)
    return f


def bidders(c, t):
    u = t - w(9, 2)
    plaza(c, t, 0, -760, 260 + 60 * u)
    crowd(c, t, 7, 760, 170, .72)
    k = pop(t, w(9, 3))
    c.save()
    c.translate(540, 500)
    c.rotate(-3)
    c.scale(k, k)
    text(c, '1,000,000', 170, 0, 0, (255, 255, 255), 34, grad=YEL)
    c.restore()
    if u < .5:
        day_title(c, 'DAY 4', u, 800)


def sub_shot(c, t):
    u = t - L(10)
    soft_bg(c, lambda: plaza(c, 3.0, 0, -700, 300), 9)
    grade(c, (255, 150, 30), 70)
    crowd(c, t, 3, 1440, 170, 1.0, 0, 6, False)
    dn = 32 * sm(.2, .25, u) * (1 - sm(.35, .55, u))
    c.save()
    c.translate(540, 780)
    fill(c, RR(-420, -130 + 52, 840, 260, 76), (130, 0, 40))
    shaded(c, RR(-420, -130 + dn, 840, 260, 76), (255, 44, 70), 11)
    text(c, 'SUBSCRIBE', 110, 0, 40 + dn, (255, 255, 255), 0)
    c.restore()
    ring(c, L(10) + .25, t, 540, 800, 620)
    k = pop(t, w(10, 3))
    if k:
        c.save()
        c.translate(540, 1180)
        c.scale(k, k)
        shaded(c, RR(-340, -74, 680, 148, 50), (40, 26, 100), 10)
        text(c, 'BID: 1 ROBUX', 64, 0, 22, (255, 255, 255), 0, grad=YEL)
        c.restore()


def lair_door(c, t):
    u = t - L(11)
    lair(c, t, 0, -560, 220 + 240 * sm(0, 1.4, u))
    plane(c, 1500, lambda: (c.save(), c.translate(0, 0), hdesk(c, t), c.restore()))
    actor(c, fx.V.z + 700, -300, 120, lambda: nico(c, scared=.8, mouth=.4, look=(.9, 0), tilt=4), 1.0, GREENK, None, ao=60)
    day_title(c, 'DAY 5', min(u, .85))


def hacker_turn(c, t):
    u = t - L(12)
    lair(c, t, 0, -520, 760)
    plane(c, 1800, lambda: (c.save(), c.scale(1.2, 1.2), hdesk(c, t), c.restore()))
    actor(c, 1360, 0, 60, lambda: hacker(c, t, 6), 1.1, None, GREENK, ao=0)
    tag(c, 'x_ZeroLock_x', *pj(0, -800, 1360), (120, 255, 200), 34)


def wall_pan(c, t):
    u = t - L(13)
    lair(c, t, -700 + 1400 * sm(0, 1.9, u), -900, 360)
    k = pop(t, w(13, 3))
    if k:
        c.save()
        c.translate(540, 1150)
        c.rotate(-3)
        c.scale(k, k)
        text(c, '10,000', 240, 0, 0, (255, 255, 255), 40, grad=RED)
        text(c, 'STOLEN ACCOUNTS', 74, 0, 110, (255, 255, 255), 18, grad=YEL)
        c.restore()


def nico_lunge(c, t):
    u = t - L(14)
    lair(c, t, 0, -300, 540)
    actor(c, 1100, 0, 70, lambda: nico(c, mouth=1, up=125, tilt=-5, ph=t * 16, walk=.7), 1.08, GREENK, ROSE)
    lines(c, t, 540, 800, 24, (255, 255, 255), 70, (640, 880))


def hacker_close(c, t):
    u = t - L(15)
    lair(c, t, 0, -470, 840)
    actor(c, 1280, 0, 150, lambda: hacker(c, t, 0, True), 1.3, None, GREENK, shadow=0, ao=0)
    k = pop(t, w(15, 6))
    if k:
        stamp(c, 'FOREVER', 540, 1120, k, (255, 50, 80), 130)


def sis_is_it(c, t):
    u = t - L(16)
    lair(c, t, 0, -520, 760 + 90 * u)
    shaft(c, 540, 0, 540, 1650, 150, 520, (255, 214, 240), 120)
    actor(c, 1360, 0, 60, lambda: sis(c, mouth=.4, smug=1, up=20, tilt=-3), 1.08, ((255, 240, 240), 80, -1), ROSE)


def disguise(c, t):
    u = t - L(17)
    plaza(c, 3.0, 0, -480, 340)
    k = sm(.5, .85, u)
    if k < .5:
        actor(c, 1200, 0, 0, lambda: toast(c, mouth=.2, up=155), 1.0, DAYK, None)
    else:
        actor(c, 1200, 0, 0, lambda: sis(c, mouth=.7, up=150, smug=1), 1.0, DAYK, ROSE)
        p = pj(0, -560, 1200)
        ring(c, L(17) + .68, t, p[0], p[1], 700, (255, 255, 255), 34)
        fx.dust(c, L(17) + .68, t, p[0], p[1] + 300, 16, 1.1, (255, 214, 240))
        c.save()
        c.translate(p[0] + 330, p[1] - 340 - 300 * (u - .68))
        c.rotate(30 * (u - .68) * 8)
        Wd.toast_hat(c)
        c.restore()


def all_sis(c, t):
    u = t - w(18, 1)
    plaza(c, 3.0, 0, -760, 300)
    crowd(c, t, 7, 760, 170, .72, clamp(u / 1.1), 3, False)
    k = pop(t, w(18, 6))
    if k:
        stamp(c, 'ALL MIA!', 540, 520, k, (255, 40, 130), 130, -4)


def bait(c, t):
    u = t - L(19)
    lair(c, t, 0, -640, 520)
    fx.base.stroke(c, P((940, -40), (640, 500)), 16, (150, 96, 60))
    fx.base.stroke(c, P((640, 500), (560, 880 + 16 * math.sin(t * 4))), 5, (240, 240, 255))
    account_card(c, 540, 1150 + 16 * math.sin(t * 4), .62, 'NicoNine', 500, '1M')
    shaded(c, OV(560, 880 + 16 * math.sin(t * 4), 18, 18), (214, 220, 240), 5)
    k = pop(t, w(19, 2))
    if k:
        stamp(c, 'BAIT', 540, 500, k, (235, 150, 0), 170, -6, plate=True)
    c.save()
    c.translate(200, 1560)
    c.scale(.84, .84)
    lit(c, lambda: sis(c, mouth=.2 + .6 * abs(math.sin(t * 10)), smug=1, up=4), None, ROSE, 0)
    c.restore()


def banned(c, t):
    u = t - L(20)
    lair(c, t, 0, -900, 420, 1.0)
    for i in range(22):
        r = random.Random(i)
        k = (u * 1.1 + r.random()) % 1
        x = r.uniform(40, 1040) + 240 * math.sin(i) * k
        y = 960 + 900 * r.uniform(-1, 1) * k
        s = .12 + .3 * k
        c.save()
        c.translate(x, y)
        c.rotate(r.uniform(-30, 30) + 300 * k)
        c.scale(s, s)
        shaded(c, RR(-300, -200, 600, 400, 40), (250, 250, 255), 12, .3)
        fill(c, OV(-150, 0, 110, 110), PAL[i % 7])
        fill(c, RR(10, -60, 240, 40, 12), (120, 110, 160))
        fill(c, RR(10, 20, 170, 30, 12), (190, 186, 214))
        c.restore()
    stamp(c, 'BANNED', 540, 860, pop(t, L(20)), (255, 40, 60), 160, -5, plate=True)


def hug(c, t):
    u = t - L(21)
    room(c, t, 660, -540)
    actor(c, 1360, -200, 40, lambda: nico(c, mouth=.8, up=30, look=(.9, 0), tilt=4), 1.0, DAYK, None)
    actor(c, 1300, 240, 20, lambda: sis(c, mouth=.3, smug=1, lookv=(-.8, 0), tilt=-3), .9, DAYK, ROSE)


def pay(c, t):
    u = t - L(22)
    room(c, t, 900, -470)
    actor(c, 1350, 0, 60, lambda: sis(c, mouth=.3 + .6 * abs(math.sin(t * 9)), smug=1, up=70), 1.1, DAYK, ROSE)
    k = pop(t, w(22, 2))
    if k:
        c.save()
        c.translate(540, 1240)
        c.rotate(-3)
        c.scale(k, k)
        shaded(c, RR(-320, -74, 640, 148, 50), (70, 200, 120), 9)
        text(c, 'THAT\'S 5 ROBUX', 58, 0, 22, (255, 255, 255), 0)
        c.restore()


def comment_shot(c, t):
    u = t - L(23)
    soft_bg(c, lambda: room(c, 3.0, 300), 9)
    grade(c, (255, 90, 170), 70)
    c.save()
    c.translate(320, 1880)
    c.scale(1.05, 1.05)
    nico(c, mouth=.7, up=120, look=(.6, -.6))
    c.restore()
    c.save()
    c.translate(790, 1860)
    c.scale(.95, .95)
    sis(c, mouth=.3, smug=1, up=4, lookv=(-.6, -.4))
    c.restore()
    k = back(clamp(u / .18))
    c.save()
    c.translate(540, 760)
    c.scale(k, k)
    c.rotate(-2)
    q = RR(-460, -190, 920, 380, 60)
    fill(c, q, (255, 255, 255))
    fx.base.stroke(c, q, 10)
    avatar(c, -350, -100, 62, E.HOOD, E.HAIR)
    text(c, 'YOU', 54, -270, -82, (96, 86, 140), 0, left=True)
    text(c, 'just now', 36, 120, -82, (150, 146, 180), 0, left=True)
    c.translate(0, 20)
    if False:
        pass
    text(c, '', 44, -390, -96, (120, 110, 160), 0, left=True)
    n = min(4, int((t - w(23, 1)) * 16)) if t > w(23, 1) else 0
    text(c, 'FIVE'[:n] + ('|' if int(t * 6) % 2 else ''), 170, -390, 60, (255, 255, 255), 0, left=True, grad=RED)
    c.restore()


def bed_gone(c, t):
    u = t - L(24)
    room(c, t, 240, -640, 0, False)
    bx = 620 + 900 * sm(.15, 1.5, u)

    def carried():
        c.save()
        c.translate(bx, -230 + 14 * math.sin(t * 12))
        shaded(c, RR(-430, -120, 860, 180, 40), (190, 130, 90), 9)
        shaded(c, RR(-410, -180, 820, 130, 50), (100, 170, 255), 8)
        shaded(c, RR(-380, -220, 280, 96, 44), (255, 252, 244), 7)
        c.restore()
        for i, x in enumerate((-360, 0, 360)):
            s1.mini(c, bx + x, 0, 1.3, PAL[(i * 2 + 1) % 7], PAL[(i * 3) % 7], 150, False, i + 3)
        tag(c, 'BedBuyer22', bx, -480, (255, 226, 120), 52)
    plane(c, 1700, carried)
    actor(c, 1320, -300, 0, lambda: sis(c, mouth=.7, smug=1, up=60), 1.0, DAYK, ROSE)
    if t > w(24, 2):
        stamp(c, 'SOLD', 780, 860, pop(t, w(24, 2)), (255, 40, 70), 130, plate=True)
    if t > w(24, 3):
        actor(c, fx.V.z + 620, -60, 70, lambda: nico(c, only_head=True, mouth=1, scared=1, look=(.8, -.4)), 1.0, DAYK, None, shadow=0, ao=0)


# (start, shot, transition into it, its length, motion blur)
S = [(0.0, h1, None, 0, 0),
     (w(0, 4) - .03, h2, None, 0, 0),
     (w(0, 11) - .03, h3, GL(1), .1, 0),
     (L(1) - .03, d1, t_pix, .16, 0),
     (L(2) - .02, login, None, 0, 0),
     (w(2, 3) - .03, nico_yell, None, 0, 0),
     (L(3) - .03, sis_door, WH(1), .16, 1),
     (L(4) - .02, five, IN(540, 700), .1, 0),
     (L(5) - .02, toast_card, None, 0, 0),
     (L(6) - .02, toast_pets, None, 0, 0),
     (L(7) - .03, bid_card('100', 'ToastLord99', L(7), 'DAY 2', (40, 170, 110)), SL([(255, 255, 255), (60, 220, 150)]), .18, 0),
     (L(8) - .02, bid_card('1,000', 'PixelPip', L(8), 'DAY 3', (150, 80, 230)), None, 0, 0),
     (L(9) - .02, bidders, DG([(255, 255, 255), (255, 214, 60), (255, 72, 110)]), .18, 0),
     (L(10) - .02, sub_shot, None, 0, 0),
     (L(11) - .03, lair_door, t_spinner, .2, 0),
     (L(12) - .02, hacker_turn, None, 0, 0),
     (L(13) - .02, wall_pan, None, 0, 1),
     (L(14) - .02, nico_lunge, None, 0, 1),
     (L(15) - .02, hacker_close, None, 0, 0),
     (L(16) - .03, sis_is_it, t_flash, .08, 0),
     (L(17) - .03, disguise, WH(-1), .16, 1),
     (w(18, 1) - .03, all_sis, None, 0, 0),
     (L(19) - .03, bait, GL(2), .1, 0),
     (L(20) - .03, banned, t_flash, .08, 1),
     (L(21) - .03, hug, ST((255, 214, 60)), .22, 0),
     (L(22) - .02, pay, None, 0, 0),
     (L(23) - .03, comment_shot, None, 0, 0),
     (L(24) - .02, bed_gone, None, 0, 0),
     (END - .08, h1, None, 0, 0)]

IMPACTS = [(.02, 26), (w(0, 5), 30), (L(4), 46), (L(5) + .9, 12), (L(7) + .42, 26), (L(8) + .42, 26), (w(9, 3), 34), (L(10) + .25, 20), (L(12), 24), (w(13, 3), 22), (w(15, 6), 34), (L(16), 18),
           (L(17) + .68, 30), (w(18, 6), 24), (w(19, 2), 22), (L(20), 46), (w(24, 4) - .05, 34)]
INK = [L(4), L(20)]
VAL = [(L(0), None), (L(7), 100), (L(8), 1000), (w(9, 3), 1000000), (L(11), None)]


def hud(c, t):
    v = None
    for a, x in VAL:
        if t >= a:
            v = x
    if v is None:
        return
    c.save()
    c.translate(540, 236)
    p = RR(-340, -56, 680, 112, 46)
    fill(c, p, (22, 12, 56), 225)
    fx.base.stroke(c, p, 7, (255, 200, 60))
    coin(c, -278, 0, 38, t * 3)
    text(c, f'VALUE {v:,}', 58, 30, 22, (255, 255, 255), 0, grad=YEL)
    c.restore()


EMPH = {'sister': PNK, 'sold': RED, 'roblox': YEL, 'account': CYN, '5': YEL, 'five': YEL, 'robux': YEL, 'why': CYN, 'day': YEL, 'one': YEL, 'two': YEL, 'three': YEL, 'four': YEL, 'level': CYN, '500': YEL, 'toastlord99': GRN, 'toastlord': GRN,
        'loser': RED, 'pets': PNK, 'hundred': YEL, 'thousand': YEL, 'million': YEL, 'server': CYN, 'fighting': RED, 'subscribe': RED, 'bid': YEL, 'buyer': RED, 'mine': RED, 'hacker': RED, 'stolen': RED, 'back': RED, 'late': RED,
        'gone': RED, 'forever': RED, 'disguise': PNK, 'bidders': CYN, 'bait': YEL, 'expensive': YEL, 'banned': RED, 'home': GRN, 'saved': GRN, 'yep': PNK, 'comment': CYN, 'bed': RED, 'also': PNK}


def caps():
    out = []
    for l in TL:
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
            out.append((word.strip(), a, min(nxt, b + .22), EMPH.get(key, WHT)))
            i = j
    return out


s2.S, s2.IMPACTS, s2.INK, s2.GLITCH, s2.END, s2.TL = S, IMPACTS, INK, [], END, TL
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
