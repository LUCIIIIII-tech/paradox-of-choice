# Lucii Roblox Short 004 world: cast, detailed props, game screens and a packed daylight plaza.
# All characters, usernames and places are original to this channel.
import math, random
import skia
import base
import engine as E
import arena as A
import fx
import s1
from base import C, sh, mix, clamp, sm, back, lin, rad, RR, OV, PG, soft, stroke, text, OUT
from engine import shaded
from fx import P, fill, cam, pj, quad, actor, glowdot, shaft, plane, BIG
from cast import nico, swap, NICO, sun_badge

ROUND = skia.Typeface.MakeFromFile('C:/Windows/Fonts/ariblk.ttf')
PAL = [(255, 104, 112), (255, 196, 60), (56, 210, 170), (84, 160, 255), (255, 122, 192), (164, 112, 252), (255, 150, 70)]


# ---------- cast ----------

class look:
    """Temporarily dress Lucii's rig as another character."""
    def __init__(self, hood, pant, hair, skin=(255, 208, 170), hairfn=None, badge=None):
        self.v = dict(HOOD=hood, PANT=pant, HAIR=hair, SKIN=skin)
        self.hairfn, self.badge = hairfn, badge

    def __enter__(self):
        self.old = {k: getattr(E, k) for k in ('HOOD', 'PANT', 'HAIR', 'SKIN', 'hair_path', 'star', 'heart')}
        for k, v in self.v.items():
            setattr(E, k, v)
        if self.hairfn:
            E.hair_path = self.hairfn
        E.star = lambda *a, **k: None
        E.heart = self.badge or (lambda c, x, y, s: None)

    def __exit__(self, *a):
        for k, v in self.old.items():
            setattr(E, k, v)


def sis_hair():
    p = skia.Path()
    p.moveTo(-150, -500)
    p.cubicTo(-176, -700, 170, -716, 150, -500)
    p.cubicTo(136, -566, 100, -606, 40, -600)
    p.cubicTo(0, -560, -70, -560, -100, -596)
    p.cubicTo(-126, -570, -142, -540, -150, -500)
    p.close()
    return p


def sis(c, ph=0.0, walk=0.0, lookv=(0, 0), blink=False, up=0.0, mouth=0.0, tilt=0.0, smug=0.0, head=False):
    """Mia, the little sister: pink hoodie, pigtails with yellow ties, one missing tooth."""
    HAIRC = (120, 60, 40)
    c.save()
    c.translate(0, -420)
    c.rotate(tilt)
    c.translate(0, 420)
    for sx in (-1, 1):
        q = skia.Path()
        q.moveTo(sx * 130, -610)
        q.cubicTo(sx * 250, -650, sx * 268, -470, sx * 196, -420)
        q.cubicTo(sx * 180, -480, sx * 150, -530, sx * 120, -560)
        q.close()
        shaded(c, q, HAIRC, 9)
        shaded(c, OV(sx * 132, -600, 26, 22), (255, 214, 60), 7)
    c.restore()
    with look((255, 110, 170), (120, 90, 220), HAIRC, hairfn=sis_hair, badge=lambda c, x, y, s: base.star(c, x, y, 34 * s, (255, 230, 120))):
        E.lucii(c, ph=ph, walk=walk, look=lookv, blink=blink, up=up, mouth=mouth, tilt=tilt, only_head=head)
    if smug:
        c.save()
        c.translate(0, -420)
        c.rotate(tilt)
        c.translate(0, 420)
        for sx in (-1, 1):
            fx.base.stroke(c, skia.Path().moveTo(sx * 104, -596).quadTo(sx * 60, -618, sx * 20, -574), 13, OUT)
        c.restore()


def toast_hat(c):
    """A slice of toast worn as a hat, with a butter pat."""
    t = skia.Path()
    t.moveTo(-96, -700)
    t.cubicTo(-140, -800, -60, -830, 0, -812)
    t.cubicTo(60, -830, 140, -800, 96, -700)
    t.close()
    shaded(c, t, (214, 150, 80), 9)
    i = skia.Path()
    i.moveTo(-74, -708)
    i.cubicTo(-108, -786, -50, -806, 0, -792)
    i.cubicTo(50, -806, 108, -786, 74, -708)
    i.close()
    shaded(c, i, (255, 226, 170), 0, .4)
    shaded(c, RR(-34, -770, 68, 44, 10), (255, 226, 90), 5)
    r = random.Random(2)
    for k in range(9):
        fill(c, OV(r.uniform(-60, 60), r.uniform(-790, -716), 4, 3), (214, 160, 90))


def toast(c, ph=0.0, walk=0.0, lookv=(0, 0), mouth=.6, up=0.0, tilt=0.0):
    with look((70, 190, 110), (70, 70, 96), (214, 120, 40), badge=lambda c, x, y, s: base.star(c, x, y, 30 * s, (255, 226, 120))):
        E.lucii(c, ph=ph, walk=walk, look=lookv, mouth=mouth, up=up, tilt=tilt)
    toast_hat(c)


def hacker(c, t=0.0, up=0.0, head=False):
    """Hooded hacker: dark hoodie, green visor, no visible face. Never drawn scary enough for nightmares."""
    with look((44, 44, 66), (30, 30, 46), (30, 30, 46), hairfn=lambda: OV(0, -560, 150, 138)):
        E.lucii(c, up=up, only_head=head, mouth=0)
    hood = skia.Path()
    hood.moveTo(-164, -440)
    hood.cubicTo(-210, -720, 210, -720, 164, -440)
    hood.cubicTo(110, -400, -110, -400, -164, -440)
    hood.close()
    shaded(c, hood, (44, 44, 66), 10, .6)
    f = OV(0, -520, 118, 96)
    fill(c, f, (12, 12, 24))
    v = RR(-96, -556, 192, 56, 26)
    c.drawPath(v, skia.Paint(AntiAlias=True, Shader=lin(-96, 0, 96, 0, [(60, 255, 170), (160, 255, 220), (60, 255, 170)])))
    glowdot(c, 0, -528, 190, (60, 255, 170), 170)
    for i in range(7):
        fill(c, RR(-84 + i * 25, -546 + (i * 13 % 3) * 10, 16, 5, 2), (10, 60, 40))
    fx.base.stroke(c, v, 6, (10, 40, 30))


def tag(c, s, x, y, col=(255, 255, 255), size=30):
    """Username plate above a player, always the same on-screen size per depth."""
    f = skia.Font(ROUND, size)
    w = f.measureText(s) + size * .9
    p = RR(x - w / 2, y - size * .95, w, size * 1.4, size * .5)
    fill(c, p, (20, 14, 40), 205)
    c.drawString(s, x - f.measureText(s) / 2, y, f, skia.Paint(AntiAlias=True, Color=C(col)))


# ---------- props ----------

def stall(c, col, label, seed):
    """Market stall with a striped awning, crates and hanging goods."""
    r = random.Random(seed)
    for sx in (-1, 1):
        shaded(c, RR(sx * 300 - 16, -640, 32, 640, 10), (170, 110, 70), 7)
    shaded(c, RR(-330, -300, 660, 300, 16), (200, 136, 86), 8)
    for i in range(-3, 4):
        stroke(c, P((i * 88, -290), (i * 88, -10)), 4, (150, 96, 60))
    shaded(c, RR(-350, -326, 700, 40, 16), (240, 200, 150), 7)
    for i in range(7):
        x = -280 + i * 92
        shaded(c, RR(x - 34, -396, 68, 72, 16), PAL[r.randrange(7)], 6)
        fill(c, OV(x - 12, -376, 10, 7), (255, 255, 255), 170)
    aw = PG([(-340, -760), (340, -760), (392, -620), (-392, -620)])
    shaded(c, aw, col, 8)
    c.save()
    c.clipPath(aw, skia.ClipOp.kIntersect, True)
    for i in range(-5, 6, 2):
        fill(c, PG([(i * 64, -770), (i * 64 + 64, -770), (i * 78 + 78, -610), (i * 78, -610)]), (255, 255, 255))
    c.restore()
    for i in range(-5, 6):
        shaded(c, OV(i * 72, -620, 38, 22), col if i % 2 else (255, 255, 255), 6)
    shaded(c, RR(-190, -856, 380, 96, 26), (255, 250, 236), 7, .3)
    text(c, label, 56, 0, -788, OUT, 0)
    shaded(c, RR(-250, -120, 170, 120, 12), (170, 110, 70), 6)
    for k in range(3):
        stroke(c, P((-246, -92 + k * 34), (-84, -92 + k * 34)), 4, (120, 76, 46))


def fountain_obj(c, t):
    shaded(c, OV(0, -60, 460, 86), (214, 220, 240), 9)
    fill(c, OV(0, -72, 400, 62), (90, 200, 250))
    for i in range(10):
        an = i * .63 + t
        fill(c, OV(280 * math.cos(an), -72 + 40 * math.sin(an), 32, 6), (220, 246, 255), 200)
    shaded(c, RR(-46, -360, 92, 300, 24), (214, 220, 240), 8)
    shaded(c, OV(0, -372, 210, 40), (214, 220, 240), 8)
    fill(c, OV(0, -380, 170, 26), (120, 214, 250))
    r = random.Random(3)
    for i in range(44):
        k = (t * .9 + r.random()) % 1
        an = r.uniform(0, 6.28)
        x = math.cos(an) * 280 * k
        y = -470 + 620 * k * k - 340 * k
        fill(c, OV(x, y, 9, 13), (190, 236, 255), 220 * (1 - k * .5))


def lamp2(c, t):
    shaded(c, RR(-16, -760, 32, 760, 12), (60, 60, 96), 7)
    shaded(c, RR(-34, -60, 68, 60, 14), (60, 60, 96), 6)
    shaded(c, OV(0, -800, 58, 58), (255, 244, 190), 7)
    for i in range(3):
        an = i * 2.1 + .3
    shaded(c, RR(-74, -640, 148, 34, 14), (255, 110, 150), 6)
    text(c, 'BID!', 26, 0, -614, (255, 255, 255), 0)


def balloons(c, t, x, y, s, seed):
    r = random.Random(seed)
    for i in range(5):
        px, py = x + r.uniform(-90, 90) * s, y + r.uniform(-120, 40) * s + 10 * math.sin(t * 2 + i)
        fx.base.stroke(c, P((px, py + 70 * s), (x, y + 230 * s)), 3, (250, 250, 255), 200)
        shaded(c, OV(px, py, 54 * s, 66 * s), PAL[r.randrange(7)], 6)


def stud_ground(c, far=5200, col=(96, 214, 120)):
    """Studded baseplate ground in true perspective, with rows of raised studs."""
    n = fx.V.z + 60
    quad(c, [(-9000, 0, far), (9000, 0, far), (9000, 0, n), (-9000, 0, n)], cols=[sh(col, 1.1), sh(col, .86)])
    z = fx.V.z + 120
    step = 110
    z = (int(z / step) + 1) * step
    while z < 2600:
        s = 900 / (z - fx.V.z)
        x0 = int((fx.V.x - 900 / s) / step) * step
        x = x0
        while x < fx.V.x + 900 / s:
            p = pj(x, 0, z)
            rx, ry = 34 * s, 14 * s
            if 0 < p[1] < 2000:
                fill(c, OV(p[0], p[1] + ry * .5, rx, ry), sh(col, .72))
                fill(c, OV(p[0], p[1], rx, ry), sh(col, 1.2))
            x += step
        z += step * (1 if s > .35 else 2)


def sky_day(c):
    c.drawRect(BIG, skia.Paint(Shader=lin(0, -200, 0, 1350, [(36, 120, 250), (96, 190, 255), (214, 240, 255)])))


def rainbow(c, x, y, R):
    for i, col in enumerate(((255, 60, 90), (255, 150, 50), (255, 226, 70), (80, 220, 130), (60, 170, 255), (160, 100, 250))):
        stroke(c, OV(x, y, R - i * R * .07, R - i * R * .07), R * .075, col)


def plaza(c, t, x=0, y=-460, z=0, ap=1.4, crowd=0):
    """The trading plaza: market stalls, fountain, ferris wheel, rainbow arch, flags and passers-by."""
    cam(x, y, z, 1300, ap)
    sky_day(c)
    p = pj(1600, -3200, 12000)
    glowdot(c, p[0], p[1], 560, (255, 250, 220), 230)
    fill(c, OV(p[0], p[1], 90, 90), (255, 254, 236))
    plane(c, 7000, lambda: (E.cloud(c, -1800, -2100, 6), E.cloud(c, 1300, -2500, 5), E.cloud(c, 2700, -1600, 4), E.cloud(c, -300, -3100, 5)))
    plane(c, 5600, lambda: blimp(c, t, -700 + 40 * math.sin(t * .6), -2500))
    plane(c, 5000, lambda: (hot_air(c, 1200, -2700 + 30 * math.sin(t), 1.6, PAL[0]), hot_air(c, -2000, -2150 + 30 * math.sin(t + 2), 1.2, PAL[3])))
    plane(c, 4800, lambda: island(c, 2200, -2100, t))

    def hills():
        for i, (y0, col) in enumerate(((-340, (120, 214, 190)), (-140, (100, 214, 140)))):
            q = skia.Path()
            q.moveTo(-7000, 500)
            for xx in range(-7000, 7100, 700):
                q.quadTo(xx + 350, y0 - 360 * math.sin(xx * .003 + i * 2), xx + 700, y0)
            q.lineTo(7000, 900)
            q.close()
            c.drawPath(q, skia.Paint(AntiAlias=True, Shader=lin(0, y0 - 300, 0, y0 + 500, [sh(col, 1.14), sh(col, .86)])))
    plane(c, 6000, hills)
    plane(c, 5300, lambda: rainbow(c, -500, 200, 1900))
    plane(c, 5200, lambda: E.ferris(c, 1900, -1100, 1000, t * .3))

    def towers():
        for i, (bx, h, col) in enumerate(((-2900, 1800, (255, 170, 120)), (-2100, 2400, (120, 200, 240)), (2800, 2100, (170, 150, 240)), (3500, 1500, (255, 214, 130)))):
            shaded(c, RR(bx - 280, -h, 560, h, 30), col, 8)
            for r_ in range(int(h / 220)):
                for k in (-1, 0, 1):
                    fill(c, RR(bx + k * 160 - 44, -h + 90 + r_ * 210, 88, 120, 12), (255, 244, 180) if (r_ + k) % 3 else (120, 170, 230))
    plane(c, 4600, towers)
    stud_ground(c)
    plane(c, 3800, lambda: [E.tree(c, x0, 0, 1.6) for x0 in (-2600, -1300, 1300, 2500)])
    for k, (sx, lab, col) in enumerate(((-1560, 'PETS', (255, 90, 120)), (-560, 'TRADES', (60, 170, 255)), (560, 'SKINS', (150, 90, 240)), (1560, 'HATS', (40, 190, 150)))):
        plane(c, 2500, lambda sx=sx, lab=lab, col=col, k=k: (c.save(), c.translate(sx, 0), c.scale(1.3, 1.3), stall(c, col, lab, k), c.restore()))
    plane(c, 2150, lambda: (c.save(), c.translate(-180, 0), fountain_obj(c, t), c.restore()))
    plane(c, 2300, lambda: [(c.save(), c.translate(q, 0), lamp2(c, t), c.restore()) for q in (-1200, 1000)])
    plane(c, 2200, lambda: (balloons(c, t, -1050, -1000, 1.5, 3), balloons(c, t, 1250, -900, 1.4, 5)))
    for i, (px, pz, nm) in enumerate(((-760, 2100, 'PixelPip'), (620, 2050, 'MossyMax'), (-250, 1800, 'JellyJo'), (900, 1650, 'KiwiKid'))):
        def walker(i=i, px=px, nm=nm):
            s1.mini(c, px, 0, 1.5, PAL[i * 2 % 7], PAL[(i * 3 + 1) % 7], 20, False, i + 4)
            tag(c, nm, px, -300, (255, 255, 255), 40)
        plane(c, pz, walker)


def blimp(c, t, x, y):
    shaded(c, OV(x, y, 760, 240), (255, 196, 60), 12)
    for k in (-300, 0, 300):
        fx.base.stroke(c, skia.Path().moveTo(x + k, y - 236).quadTo(x + k * 1.5, y, x + k, y + 236), 6, (214, 140, 40))
    shaded(c, PG([(x - 720, y - 40), (x - 960, y - 210), (x - 900, y), (x - 960, y + 210), (x - 720, y + 40)]), (255, 90, 110), 9)
    shaded(c, RR(x - 170, y + 226, 340, 110, 36), (84, 160, 255), 8)
    for i in range(4):
        fill(c, RR(x - 136 + i * 72, y + 250, 50, 44, 10), (220, 244, 255))
    shaded(c, RR(x - 380, y - 84, 760, 168, 40), (255, 252, 240), 7, .3)
    text(c, 'TRADE HUB', 112, x, y + 42, (230, 60, 80), 0)


def hot_air(c, x, y, s, col):
    c.save()
    c.translate(x, y)
    c.scale(s, s)
    b = skia.Path()
    b.moveTo(-70, 190)
    b.cubicTo(-260, 40, -220, -230, 0, -230)
    b.cubicTo(220, -230, 260, 40, 70, 190)
    b.close()
    shaded(c, b, col, 9)
    c.save()
    c.clipPath(b, skia.ClipOp.kIntersect, True)
    for i in (-1, 1):
        fill(c, OV(i * 120, -20, 44, 240), (255, 255, 255), 210)
    fill(c, OV(0, -20, 44, 250), PAL[1], 240)
    c.restore()
    for sx in (-1, 1):
        fx.base.stroke(c, P((sx * 66, 190), (sx * 44, 270)), 6)
    shaded(c, RR(-58, 264, 116, 90, 16), (190, 130, 80), 7)
    c.restore()


def island(c, x, y, t):
    y += 30 * math.sin(t * .8)
    q = skia.Path()
    q.moveTo(x - 520, y)
    q.cubicTo(x - 300, y + 300, x - 100, y + 520, x, y + 560)
    q.cubicTo(x + 120, y + 480, x + 320, y + 280, x + 520, y)
    q.close()
    shaded(c, q, (150, 110, 90), 9)
    shaded(c, RR(x - 540, y - 40, 1080, 90, 40), (100, 214, 130), 9)
    E.tree(c, x - 200, y - 20, 1.1)
    shaded(c, RR(x + 60, y - 240, 260, 210, 20), (255, 214, 130), 7)
    shaded(c, PG([(x + 30, y - 236), (x + 190, y - 370), (x + 350, y - 236)]), (255, 90, 110), 7)


def wood_floor_room(c, t, wallcol=(255, 196, 214), bed_on=True):
    """Bright kid's bedroom in daylight, full of objects."""
    X0, X1, TOP, FAR, n = -1500, 1500, -2900, 2500, fx.V.z + 60
    quad(c, [(X0, TOP, FAR), (X1, TOP, FAR), (X1, 0, FAR), (X0, 0, FAR)], cols=[sh(wallcol, 1.04), sh(wallcol, .9)])
    quad(c, [(X0, TOP, n), (X0, TOP, FAR), (X0, 0, FAR), (X0, 0, n)], cols=[sh(wallcol, .62), sh(wallcol, .96)])
    quad(c, [(X1, TOP, FAR), (X1, TOP, n), (X1, 0, n), (X1, 0, FAR)], cols=[sh(wallcol, .96), sh(wallcol, .62)])
    quad(c, [(X0, TOP, n), (X1, TOP, n), (X1, TOP, FAR), (X0, TOP, FAR)], cols=[(214, 180, 196), (240, 214, 224)])
    quad(c, [(X0, 0, FAR), (X1, 0, FAR), (X1, 0, n), (X0, 0, n)], cols=[(214, 160, 110), (150, 100, 70)])
    for i in range(-10, 11):
        c.drawPath(P(pj(i * 150, 0, FAR), pj(i * 150, 0, n)), skia.Paint(AntiAlias=True, Style=skia.Paint.kStroke_Style, StrokeWidth=3, Color=C((130, 84, 56), 170)))
    p = pj(0, 0, 1700)
    s = 900 / max(1700 - fx.V.z, 80)
    fill(c, OV(p[0], p[1], 760 * s, 150 * s), (120, 200, 220))
    fx.base.stroke(c, OV(p[0], p[1], 640 * s, 120 * s), 8 * s + 1, (255, 255, 255), 200)

    def wall():
        # upper wall: stripes, bunting, clock, floating shelf, framed drawings
        for i in range(-10, 11, 2):
            fill(c, RR(i * 150, -2900, 150, 1440, 0), (255, 255, 255), 44)
        shaded(c, RR(-1500, -1470, 3000, 26, 6), (255, 252, 244), 4, .4)
        q = skia.Path()
        q.moveTo(-1500, -2740)
        q.quadTo(0, -2360, 1500, -2740)
        fx.base.stroke(c, q, 8, (120, 90, 150))
        for i in range(19):
            k = i / 18
            x = -1500 + 3000 * k
            y = -2740 + 4 * k * (1 - k) * 190
            shaded(c, PG([(x - 60, y), (x + 60, y), (x, y + 130)]), PAL[i % 7], 5)
        shaded(c, OV(-860, -2020, 170, 170), (255, 252, 244), 10)
        for i in range(12):
            an = i * .5236
            fill(c, OV(-860 + 136 * math.cos(an), -2020 + 136 * math.sin(an), 9, 9), OUT)
        fx.base.stroke(c, P((-860, -2020), (-860 + 100 * math.cos(t * .4), -2020 + 100 * math.sin(t * .4))), 11)
        fx.base.stroke(c, P((-860, -2020), (-800, -2090)), 15)
        for x, y, ww, hh, col in ((-480, -2240, 300, 380, (84, 160, 255)), (-120, -2140, 260, 300, (255, 196, 60))):
            shaded(c, RR(x, y, ww, hh, 12), (120, 80, 60), 6)
            c.drawPath(RR(x + 18, y + 18, ww - 36, hh - 36, 6), skia.Paint(AntiAlias=True, Shader=lin(x, y, x, y + hh, [sh(col, 1.2), sh(col, .8)])))
            base.star(c, x + ww / 2, y + hh / 2, ww * .24, (255, 255, 255))
        shaded(c, RR(240, -1780, 900, 34, 12), (214, 160, 110), 6)
        for i, (x, col, hh) in enumerate(((280, (255, 196, 60), 190), (430, (255, 110, 170), 150), (600, (60, 210, 170), 210), (780, (120, 150, 255), 160), (960, (255, 150, 70), 190))):
            shaded(c, RR(x, -1780 - hh, 118, hh, 26), col, 6)
            fill(c, OV(x + 34, -1780 - hh + 34, 15, 22), (255, 255, 255), 170)
        shaded(c, OV(640, -2420, 210, 170), (60, 210, 170), 9)
        base.star(c, 640, -2420, 90)
        win = RR(-1240, -1340, 760, 680, 24)
        c.drawPath(win, skia.Paint(AntiAlias=True, Shader=lin(0, -1340, 0, -660, [(70, 170, 255), (200, 240, 255)])))
        c.save()
        c.clipPath(win, skia.ClipOp.kIntersect, True)
        E.cloud(c, -1000, -1200, 1.3)
        fill(c, OV(-860, -560, 620, 150), (110, 214, 130))
        E.tree(c, -640, -700, .7)
        c.restore()
        fx.base.stroke(c, win, 20, (255, 252, 240))
        fx.base.stroke(c, P((-860, -1340), (-860, -660)), 10, (255, 252, 240))
        for sx in (-1, 1):
            q = skia.Path()
            q.moveTo(-860 + sx * 420, -1400)
            q.quadTo(-860 + sx * 300, -1000, -860 + sx * 440, -620)
            q.lineTo(-860 + sx * 340, -620)
            q.quadTo(-860 + sx * 220, -1000, -860 + sx * 320, -1400)
            q.close()
            shaded(c, q, (255, 120, 170), 6, .6)
        shaded(c, RR(-1320, -1420, 920, 28, 12), (214, 180, 120), 5)
        # bookshelf
        shaded(c, RR(180, -1380, 900, 960, 16), (190, 130, 90), 8)
        r = random.Random(7)
        for row in range(4):
            y = -1350 + row * 230
            fill(c, RR(206, y, 848, 200, 6), (120, 76, 50))
            x = 220
            while x < 1000:
                bw = r.uniform(26, 58)
                bh = r.uniform(120, 186)
                shaded(c, RR(x, y + 200 - bh, bw, bh, 7), PAL[r.randrange(7)], 4, .5)
                fill(c, RR(x + 5, y + 214 - bh, bw - 10, 10, 3), (255, 255, 255), 170)
                x += bw + 3
        # posters and corkboard
        for x, y, w, h, col in ((-300, -1340, 380, 500, (255, 196, 60)),):
            shaded(c, RR(x, y, w, h, 12), col, 6)
            base.star(c, x + w / 2, y + 190, 110)
            text(c, 'LEVEL UP', 46, x + w / 2, y + 420, OUT, 0)
    plane(c, FAR - 4, wall)

    def desk():
        shaded(c, RR(-1050, -470, 1500, 46, 14), (214, 160, 110), 7, .7)
        for x in (-1000, 390):
            shaded(c, RR(x, -430, 46, 430, 12), (170, 120, 80), 6, .5)
        shaded(c, RR(-760, -1000, 760, 470, 24), (40, 36, 60), 8, .5)
        fill(c, RR(-736, -976, 712, 422, 12), (60, 170, 255))
        shaded(c, RR(-430, -530, 120, 62, 10), (60, 56, 90), 6)
        shaded(c, RR(-620, -492, 520, 26, 8), (60, 56, 90), 5)
        shaded(c, RR(-30, -560, 74, 96, 16), (255, 110, 170), 6)
        shaded(c, OV(190, -520, 56, 44), (120, 200, 255), 6)
        for x, col in ((-960, (255, 196, 60)), (-880, (255, 104, 112)), (-800, (56, 210, 170))):
            shaded(c, RR(x, -560, 60, 92, 10), col, 5)
    plane(c, 2080, desk)

    def bed():
        shaded(c, RR(560, -360, 1060, 360, 40), (190, 130, 90), 9)
        shaded(c, RR(580, -420, 1020, 170, 50), (100, 170, 255), 8)
        shaded(c, RR(620, -470, 340, 120, 50), (255, 252, 244), 7)
        for i in range(6):
            fill(c, OV(780 + i * 130, -340, 34, 34), (255, 255, 255), 90)
    if bed_on:
        plane(c, 1900, bed)
    else:
        p0 = pj(1090, 0, 1900)
        s0 = 900 / max(1900 - fx.V.z, 80)
        fill(c, RR(p0[0] - 520 * s0, p0[1] - 30 * s0, 1040 * s0, 60 * s0, 10), (120, 76, 50), 150)


# ---------- game screens ----------

def panel(c, x, y, w, h, title, col=(40, 150, 250)):
    soft(c, x + w / 2, y + h + 8, w * .46, 26, (10, 4, 40), 110, 16)
    b = RR(x, y, w, h, 40)
    c.drawPath(b, skia.Paint(AntiAlias=True, Shader=lin(0, y, 0, y + h, [(255, 255, 255), (238, 240, 252)])))
    fx.base.stroke(c, b, 9, OUT)
    c.drawPath(RR(x, y, w, 110, 40), skia.Paint(AntiAlias=True, Shader=lin(0, y, 0, y + 110, [sh(col, 1.14), sh(col, .86)])))
    fill(c, RR(x, y + 70, w, 40, 0), sh(col, .86))
    text(c, title, 60, x + w / 2, y + 78, (255, 255, 255), 0)
    fx.base.stroke(c, b, 9, OUT)


def avatar(c, x, y, r, col, hair):
    shaded(c, OV(x, y, r, r), mix(col, (255, 255, 255), .5), 6)
    c.save()
    c.translate(x, y + r * .95)
    c.scale(r / 330, r / 330)
    c.translate(0, 400)
    with look(col, (60, 60, 120), hair):
        E.lucii(c, only_head=True, mouth=.2)
    c.restore()


def account_card(c, x, y, s, name, level, price, seller=None, stamp=None, k=1.0):
    c.save()
    c.translate(x, y)
    c.scale(s, s)
    panel(c, -400, -330, 800, 660, 'ACCOUNT')
    avatar(c, -220, -80, 120, NICO['HOOD'], NICO['HAIR'])
    text(c, name, 70, -70, -130, OUT, 0, left=True)
    text(c, f'Level {level}', 50, -70, -66, (96, 86, 140), 0, left=True)
    for i, col in enumerate(PAL[:5]):
        shaded(c, RR(-70 + i * 76, -36, 66, 66, 16), col, 5)
        fill(c, OV(-70 + i * 76 + 22, -16, 12, 8), (255, 255, 255), 190)
    fill(c, RR(-360, 80, 720, 4, 0), (214, 214, 230))
    text(c, 'PRICE', 54, -340, 160, (96, 86, 140), 0, left=True)
    text(c, price, 92, 340, 170, (40, 180, 110), 0) if False else None
    f = skia.Font(ROUND, 92)
    c.drawString(price, 340 - f.measureText(price), 172, f, skia.Paint(AntiAlias=True, Color=C((30, 170, 100))))
    if seller:
        text(c, f'Sold by {seller}', 46, 0, 268, (96, 86, 140), 0)
    c.restore()
    if stamp:
        c.save()
        c.translate(x, y)
        c.rotate(-11)
        q = 2.2 - 1.2 * k
        c.scale(s * q, s * q)
        fx.base.stroke(c, RR(-330, -100, 660, 200, 26), 18, (255, 50, 80))
        text(c, stamp, 120, 0, 44, (255, 50, 80), 0)
        c.restore()


def stamp(c, s, x, y, k, col=(255, 50, 80), size=120, rot=-11, plate=False):
    c.save()
    c.translate(x, y)
    c.rotate(rot)
    q = 2.1 - 1.1 * k
    c.scale(q, q)
    f = skia.Font(ROUND, size)
    w = f.measureText(s)
    if plate:
        fill(c, RR(-w / 2 - 40, -size * .95, w + 80, size * 1.3, 24), (255, 255, 255))
    fx.base.stroke(c, RR(-w / 2 - 40, -size * .95, w + 80, size * 1.3, 24), 16, col)
    c.drawString(s, -w / 2, size * .1, f, skia.Paint(AntiAlias=True, Color=C(col)))
    c.restore()


def day_title(c, s, u, y=640):
    """Comic day title sliding in, sits, then flies out."""
    k = back(clamp(u / .2))
    x = -700 + 1240 * k + 1400 * sm(.9, 1.1, u)
    c.save()
    c.translate(x, y)
    c.rotate(-5)
    for dy in range(30, 0, -3):
        text(c, s, 210, 0, dy, OUT, 44)
    text(c, s, 210, 0, 0, OUT, 44)
    text(c, s, 210, 0, 0, (255, 255, 255), 0, grad=A.YEL)
    c.restore()


def server_rack(c, h=1200):
    shaded(c, RR(-170, -h, 340, h, 18), (36, 38, 60), 8, .5)
    r = random.Random(h)
    for i in range(int(h / 74)):
        y = -h + 24 + i * 72
        shaded(c, RR(-146, y, 292, 58, 8), (58, 60, 90), 3, .3)
        for k in range(6):
            fill(c, OV(-120 + k * 24, y + 28, 6, 6), (60, 255, 170) if r.random() > .3 else (255, 90, 90))
        for k in range(4):
            fill(c, RR(40, y + 12 + k * 10, 90, 4, 2), (24, 24, 40))


def lair(c, t, x=0, y=-500, z=0, ban=0.0):
    """Hacker's den: monitor wall of stolen accounts, cable bundles, racks, snacks. Lit by screens."""
    cam(x, y, z, 1200, 1.6)
    c.drawRect(BIG, skia.Paint(Shader=lin(0, 0, 0, H_, [(10, 10, 30), (20, 20, 50), (30, 24, 60)])))
    X0, X1, TOP, FAR, n = -1700, 1700, -1700, 2700, fx.V.z + 60
    quad(c, [(X0, 0, FAR), (X1, 0, FAR), (X1, 0, n), (X0, 0, n)], cols=[(40, 40, 76), (16, 16, 36)])
    for i in range(-12, 13):
        c.drawPath(P(pj(i * 150, 0, FAR), pj(i * 150, 0, n)), skia.Paint(AntiAlias=True, Style=skia.Paint.kStroke_Style, StrokeWidth=2, Color=C((60, 60, 110), 160)))

    def wall():
        r = random.Random(8)
        cols, rows, w, h = 13, 15, 250, 186
        for i in range(cols):
            for j in range(rows):
                px, py = -1625 + i * w, -2940 + j * h
                on = (i * 7 + j * 3 + int(t * 3)) % 11 != 0
                shaded(c, RR(px, py, w - 12, h - 12, 12), (26, 26, 40), 4, .3)
                col = mix(PAL[(i + j) % 7], (255, 40, 70), ban) if on else (40, 40, 60)
                fill(c, RR(px + 12, py + 12, w - 36, h - 36, 6), sh(col, .7))
                if on:
                    fill(c, OV(px + 58, py + 74, 34, 34), sh(col, 1.3))
                    fill(c, RR(px + 104, py + 48, 96, 14, 5), (255, 255, 255), 200)
                    fill(c, RR(px + 104, py + 76, 72, 11, 5), (255, 255, 255), 130)
                    fill(c, RR(px + 104, py + 102, 84, 11, 5), (60, 255, 170), 200)
                if ban > .5:
                    fx.base.stroke(c, P((px + 16, py + 16), (px + w - 28, py + h - 28)), 11, (255, 255, 255))
                    fx.base.stroke(c, P((px + w - 28, py + 16), (px + 16, py + h - 28)), 11, (255, 255, 255))
    plane(c, FAR - 4, wall)
    for sx in (-1, 1):
        plane(c, 2100, lambda sx=sx: (c.save(), c.translate(sx * 1420, 0), server_rack(c, 1500), c.restore()))

    # glossy floor: the screens reflect in it
    for i in range(13):
        col = PAL[i % 7]
        x0 = -1625 + i * 250
        quad(c, [(x0, 0, FAR), (x0 + 230, 0, FAR), (x0 + 230, 0, FAR - 1500), (x0, 0, FAR - 1500)], cols=[(mix(col, (255, 40, 70), ban), 120), (col, 0)])
    # cable bundles running across the floor toward the camera
    for i in range(6):
        pts = [pj(-1500 + i * 70, 0, 2300), pj(-900 + i * 60, 0, 1500 - i * 40), pj(200 + i * 80, 0, 1250), pj(1400 - i * 40, 0, 2000)]
        q = skia.Path()
        q.moveTo(*pts[0])
        q.cubicTo(*pts[1], *pts[2], *pts[3])
        s0 = 900 / max(1400 - fx.V.z, 200)
        fx.base.stroke(c, q, 26 * s0, OUT)
        fx.base.stroke(c, q, 15 * s0, PAL[i])
        fx.base.stroke(c, q, 4 * s0, (255, 255, 255), 130)

    def clutter():
        for x, ww, hh, col in ((-1150, 300, 230, (170, 120, 80)), (-860, 240, 160, (190, 140, 90)), (980, 330, 190, (170, 120, 80))):
            shaded(c, RR(x, -hh, ww, hh, 10), col, 6)
            fill(c, RR(x + ww * .44, -hh, ww * .12, hh, 0), (230, 200, 140), 200)
        shaded(c, RR(-1120, -300, 240, 72, 8), (250, 240, 226), 5)
        text(c, 'PIZZA', 40, -1000, -250, (214, 60, 60), 0)
        for i, x in enumerate((640, 700, 760, 820)):
            shaded(c, RR(x, -110, 52, 110, 12), PAL[i * 2 % 7], 5)
            fill(c, RR(x + 8, -96, 12, 56, 5), (255, 255, 255), 170)
    plane(c, 1560, clutter)
    for i in range(7):
        px = pj(-1300 + i * 430, 0, 1200)
        s0 = 900 / max(1200 - fx.V.z, 60)
        fill(c, OV(px[0], px[1], 190 * s0, 34 * s0), PAL[i], 60)
    p = pj(0, -800, 2600)
    glowdot(c, p[0], p[1], 1000, (60, 200, 255), 120)


def hdesk(c, t):
    shaded(c, RR(-760, -380, 1520, 44, 14), (58, 58, 92), 8, .6)
    for x in (-700, 650):
        shaded(c, RR(x, -340, 46, 340, 12), (40, 40, 66), 6, .5)
    for i, x in enumerate((-470, 0, 470)):
        shaded(c, RR(x - 210, -720, 420, 300, 20), (24, 24, 36), 7, .4)
        fill(c, RR(x - 192, -702, 384, 262, 10), (16, 60, 50))
        for k in range(9):
            fill(c, RR(x - 174, -686 + k * 26, 60 + (k * 53 + int(t * 8) * 17) % 280, 10, 4), (60, 255, 170))
        shaded(c, RR(x - 40, -420, 80, 40, 8), (40, 40, 60), 4)
    shaded(c, RR(-300, -404, 600, 26, 8), (40, 40, 66), 5)
    for i, x in enumerate((-640, -560)):
        shaded(c, RR(x, -480, 60, 100, 16), (255, 90, 90) if i else (70, 190, 255), 5)
    shaded(c, RR(540, -440, 180, 60, 14), (214, 170, 90), 5)


H_ = 1920
