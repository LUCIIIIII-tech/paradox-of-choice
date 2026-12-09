# Lucii Roblox Short 005 world: Beans the noob, treasure chest, game screens, factory, the void and the countdown clock.
# All characters, usernames, games and places here are original to this channel.
import math, random
import skia
import base
import engine as E
import arena as A
import fx
import s1
import world4 as Wd
from base import C, sh, mix, clamp, sm, back, lin, rad, RR, OV, PG, soft, stroke, text, OUT, W, H
from engine import shaded
from fx import P, fill, cam, pj, quad, glowdot, shaft, plane, BIG
from arena import neon, NEON, YEL
from world4 import look, PAL, panel, avatar, stud_ground, sky_day, tag


def coin(c, x, y, r, spin=0.0):
    k = abs(math.cos(spin)) * .86 + .14
    p = OV(x, y, r * k, r)
    c.drawPath(p, skia.Paint(AntiAlias=True, Shader=lin(x - r, y - r, x + r, y + r, [(255, 244, 170), (255, 200, 60), (214, 130, 30)])))
    fx.base.stroke(c, p, max(3, r * .12), (120, 66, 20))
    fx.base.stroke(c, OV(x, y, r * k * .68, r * .68), max(2, r * .07), (255, 236, 150), 220)
    fill(c, OV(x - r * k * .34, y - r * .36, r * k * .2, r * .14), (255, 255, 255), 190)


def coins_burst(c, t0, t, x, y, n=40, seed=1, v=1100, g=1700, r=28):
    u = t - t0
    if u < 0:
        return
    q = random.Random(seed)
    for i in range(n):
        an, sp, rr, sn = q.uniform(-2.95, -.2), q.uniform(.35, 1) * v, r * q.uniform(.7, 1.25), q.uniform(6, 15)
        coin(c, x + math.cos(an) * sp * u, y + math.sin(an) * sp * u + .5 * g * u * u, rr, u * sn + i)


def coin_rain(c, t, n=34, seed=4, r=30, speed=1.0):
    q = random.Random(seed)
    for i in range(n):
        x, ph, sp, rr = q.uniform(-30, 1110), q.random(), q.uniform(.7, 1.2), r * q.uniform(.6, 1.3)
        y = ((t * sp * speed * .55 + ph) % 1) * 2200 - 140
        coin(c, x + 30 * math.sin(t * 2 + i), y, rr, t * 8 + i)


# ---------- Beans the noob ----------

def beans_hair():
    p = skia.Path()
    p.moveTo(-16, -640)
    p.cubicTo(-34, -704, 22, -736, 40, -702)
    p.cubicTo(12, -704, 8, -670, 16, -640)
    p.close()
    return p


def bean_badge(c, x, y, s):
    shaded(c, OV(x, y + 12, 30 * s, 22 * s), (170, 104, 60), 5)
    fx.base.stroke(c, skia.Path().moveTo(x - 12 * s, y + 18).quadTo(x, y + 4, x + 12 * s, y + 16), 3, (110, 62, 36))


def beans(c, ph=0.0, walk=0.0, lookv=(0, 0), blink=False, up=0.0, mouth=0.0, tilt=0.0, scared=0.0, sad=0.0, head=False, t=0.0, sly=0.0):
    """Beans: bald yellow noob, blue hoodie, green trousers, a propeller cap that never quite fits."""
    c.save()
    with look((70, 130, 240), (60, 190, 100), (226, 176, 50), skin=(255, 214, 84), hairfn=beans_hair, badge=bean_badge):
        E.lucii(c, ph=ph, walk=walk, look=lookv, blink=blink, up=up, mouth=mouth, tilt=tilt, scared=scared, only_head=head)
    c.translate(0, -420)
    c.rotate(tilt)
    c.translate(0, 420)
    cap = skia.Path()
    cap.moveTo(-70, -640)
    cap.cubicTo(-70, -716, 70, -716, 70, -640)
    cap.close()
    shaded(c, cap, (255, 90, 110), 8)
    c.save()
    c.clipPath(cap, skia.ClipOp.kIntersect, True)
    fill(c, PG([(-24, -720), (24, -720), (24, -630), (-24, -630)]), (255, 226, 90))
    c.restore()
    shaded(c, RR(-76, -650, 152, 20, 9), (255, 90, 110), 6)
    fx.base.stroke(c, P((0, -700), (0, -742)), 9)
    k = math.cos(t * 16)
    for sx in (-1, 1):
        shaded(c, OV(sx * 44 * k, -748, 46 * abs(k) + 8, 13), (84, 200, 255) if sx > 0 else (255, 226, 90), 5)
    shaded(c, OV(0, -746, 11, 11), (255, 255, 255), 4)
    if sad:
        for sx in (-1, 1):
            fx.base.stroke(c, skia.Path().moveTo(sx * 104, -574).quadTo(sx * 60, -610, sx * 20, -606), 12)
            d = (t * 1.3 + (.5 if sx > 0 else 0)) % 1
            x, y = sx * 74, -500 + 120 * d
            q = skia.Path()
            q.moveTo(x, y - 26)
            q.cubicTo(x + 18, y - 4, x + 14, y + 14, x, y + 14)
            q.cubicTo(x - 14, y + 14, x - 18, y - 4, x, y - 26)
            fill(c, q, (120, 214, 255), 240 * (1 - d * .5))
            fill(c, OV(x - 4, y + 2, 4, 6), (255, 255, 255), 220)
    if sly:
        for sx in (-1, 1):
            fx.base.stroke(c, skia.Path().moveTo(sx * 104, -596).quadTo(sx * 60, -618, sx * 20, -574), 13)
    c.restore()


# ---------- treasure ----------

def chest(c, s=1.0, opened=0.0, t=0.0, label=True):
    """Treasure chest with plank sides, gold bands and a heavy lock. Opened, it pours light and coins."""
    c.save()
    c.scale(s, s)
    soft(c, 0, 8, 360, 40, (8, 2, 30), 170, 20)
    lid_y = 1 - 1.72 * sm(0, 1, opened)

    def lid():
        c.save()
        c.translate(0, -300)
        c.scale(1, lid_y)
        d = skia.Path()
        d.moveTo(-320, 0)
        d.cubicTo(-320, -250, 320, -250, 320, 0)
        d.close()
        shaded(c, d, (182, 108, 60), 9)
        for k in range(-3, 4):
            fx.base.stroke(c, skia.Path().moveTo(k * 92, -8).quadTo(k * 96, -120, k * 62, -182), 5, (120, 66, 36), 220)
        for x in (-240, 240):
            q = skia.Path()
            q.moveTo(x - 30, 0)
            q.cubicTo(x * .96 - 30, -170, x * .5 - 30, -196, x * .42 - 20, -196)
            q.lineTo(x * .42 + 24, -196)
            q.cubicTo(x * .5 + 30, -196, x * .96 + 30, -170, x + 30, 0)
            q.close()
            shaded(c, q, (255, 200, 60), 6)
        shaded(c, RR(-336, -24, 672, 42, 16), (255, 200, 60), 7)
        c.restore()
    if opened > .45:
        glowdot(c, 0, -420, 520, (255, 226, 130), 240)
        lid()
        q = random.Random(3)
        for i in range(70):
            coin(c, q.uniform(-270, 270), -300 - abs(q.gauss(0, 46)), q.uniform(22, 36), q.uniform(0, 6))
    body = RR(-310, -310, 620, 310, 36)
    shaded(c, body, (170, 96, 52), 9)
    c.save()
    c.clipPath(body, skia.ClipOp.kIntersect, True)
    for k in range(1, 6):
        fx.base.stroke(c, P((-310, -310 + k * 52), (310, -310 + k * 52)), 5, (112, 60, 34), 230)
    q = random.Random(9)
    for i in range(18):
        x, y = q.uniform(-290, 290), q.uniform(-300, -20)
        fx.base.stroke(c, skia.Path().moveTo(x, y).quadTo(x + 20, y + 6, x + 44, y), 3, (130, 76, 44), 200)
    c.restore()
    for x in (-236, 236):
        shaded(c, RR(x - 32, -316, 64, 322, 12), (255, 200, 60), 6)
        for y in (-280, -190, -100, -30):
            shaded(c, OV(x, y, 10, 10), (255, 240, 170), 3)
    shaded(c, RR(-326, -44, 652, 44, 16), (255, 200, 60), 7)
    if opened <= .45:
        lid()
    shaded(c, RR(-62, -316, 124, 136, 26), (255, 214, 90), 8)
    fill(c, OV(0, -262, 19, 19), (70, 40, 20))
    fill(c, PG([(-11, -258), (11, -258), (17, -214), (-17, -214)]), (70, 40, 20))
    if label:
        shaded(c, RR(-230, -150, 460, 92, 26), (30, 18, 70), 6, .3)
        text(c, '1,000,000', 66, 0, -82, (255, 255, 255), 0, grad=YEL)
    c.restore()


def item(c, kind, x, y, s=1.0):
    """Small inventory icons, each drawn with the same soft shading as the characters."""
    c.save()
    c.translate(x, y)
    c.scale(s, s)
    if kind == 'chest':
        c.save()
        c.translate(0, 58)
        chest(c, .2, 0, 0, False)
        c.restore()
    elif kind == 'sword':
        c.rotate(35)
        shaded(c, PG([(-13, -78), (0, -100), (13, -78), (13, 26), (-13, 26)]), (214, 226, 246), 5)
        fx.base.stroke(c, P((0, -88), (0, 22)), 3, (150, 170, 210))
        shaded(c, RR(-40, 24, 80, 18, 8), (255, 200, 60), 5)
        shaded(c, RR(-10, 42, 20, 40, 7), (150, 90, 50), 5)
    elif kind == 'crown':
        shaded(c, PG([(-62, 40), (-72, -40), (-30, -6), (0, -62), (30, -6), (72, -40), (62, 40)]), (255, 200, 60), 6)
        for x0, col in ((-34, (255, 80, 110)), (0, (84, 200, 255)), (34, (90, 230, 150))):
            shaded(c, OV(x0, 20, 11, 11), col, 3)
    elif kind == 'pet':
        for sx in (-1, 1):
            shaded(c, OV(sx * 34, -48, 18, 30), (255, 150, 190), 5)
        shaded(c, OV(0, 6, 62, 58), (255, 150, 190), 6)
        for sx in (-1, 1):
            fill(c, OV(sx * 22, -4, 9, 11), OUT)
            fill(c, OV(sx * 22 + 3, -8, 3, 4), (255, 255, 255))
        fx.base.stroke(c, skia.Path().moveTo(-9, 14).quadTo(0, 24, 9, 14), 4)
    elif kind == 'potion':
        shaded(c, OV(0, 26, 48, 50), (150, 90, 250), 6)
        shaded(c, RR(-18, -56, 36, 46, 8), (214, 226, 246), 5)
        shaded(c, RR(-22, -74, 44, 22, 8), (190, 130, 90), 5)
        for i in range(3):
            fill(c, OV(-16 + i * 16, 18 + (i % 2) * 18, 6, 6), (255, 255, 255), 190)
    elif kind == 'gem':
        shaded(c, PG([(-58, -20), (-26, -56), (26, -56), (58, -20), (0, 66)]), (70, 214, 255), 6)
        for a, b in (((-58, -20), (58, -20)), ((-26, -56), (-18, -20)), ((26, -56), (18, -20)), ((-18, -20), (0, 66)), ((18, -20), (0, 66))):
            fx.base.stroke(c, P(a, b), 3, (220, 250, 255))
    elif kind == 'rocket':
        c.rotate(30)
        shaded(c, PG([(-30, 44), (-34, -24), (0, -82), (34, -24), (30, 44)]), (240, 244, 255), 6)
        shaded(c, OV(0, -14, 15, 15), (84, 200, 255), 5)
        for sx in (-1, 1):
            shaded(c, PG([(sx * 30, 10), (sx * 58, 56), (sx * 30, 44)]), (255, 80, 110), 5)
        shaded(c, PG([(-16, 44), (16, 44), (0, 84)]), (255, 170, 50), 4)
    else:
        shaded(c, PG([(-52, -54), (52, -54), (44, 26), (0, 66), (-44, 26)]), (84, 160, 255), 6)
        base.star(c, 0, -2, 28, (255, 240, 170))
    c.restore()


# ---------- game screens ----------

def clip_card(c, x, y, w, h, fn):
    q = RR(x, y, w, h, 34)
    c.save()
    c.clipPath(q, skia.ClipOp.kIntersect, True)
    fn()
    c.restore()
    fx.base.stroke(c, q, 10)


def sky_box(c, x, y, w, h, a, b):
    c.drawRect(skia.Rect.MakeXYWH(x, y, w, h), skia.Paint(Shader=lin(0, y, 0, y + h, [a, b])))


def gamecard(c, x, y, w, h, kind, t, k):
    """One tiny game, each with its own world, and the same warning slammed over all of them."""
    def art():
        cx, by = x + w / 2, y + h
        if kind == 0:
            sky_box(c, x, y, w, h, (90, 170, 255), (220, 240, 255))
            E.cloud(c, x + 100, y + 90, .55)
            for i, (px, py, col) in enumerate(((60, 260, PAL[0]), (190, 200, PAL[1]), (320, 250, PAL[2]), (420, 150, PAL[4]))):
                shaded(c, RR(x + px - 56, y + py, 112, 34, 14), col, 5)
            s1.mini(c, x + 190, y + 200, .8, PAL[3], PAL[0], 60 + 40 * math.sin(t * 6), False, 2)
            shaded(c, RR(x + 410, y + 80, 20, 72, 6), (240, 240, 250), 4)
            fill(c, PG([(x + 430, y + 82), (x + 480, y + 100), (x + 430, y + 120)]), (255, 80, 110))
        elif kind == 1:
            sky_box(c, x, y, w, h, (255, 214, 150), (255, 170, 110))
            shaded(c, RR(x + 40, y + 120, 280, 180, 12), (120, 130, 170), 5)
            for i in range(3):
                shaded(c, RR(x + 66 + i * 84, y + 56 - i * 10, 44, 80 + i * 10, 8), (255, 110, 110) if i % 2 else (240, 240, 250), 4)
            for i in range(4):
                fill(c, RR(x + 66 + i * 60, y + 160, 40, 50, 6), (255, 240, 170))
            shaded(c, RR(x, y + 298, w, 34, 8), (60, 60, 90), 4)
            for i in range(5):
                shaded(c, RR(x + (i * 110 + t * 90) % (w + 60) - 40, y + 256, 44, 42, 8), (255, 200, 60), 4)
            shaded(c, OV(x + 400, y + 170, 56, 56), (90, 220, 130), 5)
            text(c, '$', 62, x + 400, y + 192, (255, 255, 255), 0)
        elif kind == 2:
            sky_box(c, x, y, w, h, (255, 170, 190), (255, 230, 200))
            shaded(c, RR(x + 70, y + 240, 340, 90, 10), (200, 140, 90), 5)
            aw = PG([(x + 50, y + 130), (x + 430, y + 130), (x + 460, y + 200), (x + 20, y + 200)])
            shaded(c, aw, (255, 90, 110), 5)
            for i in range(0, 8, 2):
                fill(c, PG([(x + 50 + i * 47, y + 130), (x + 97 + i * 47, y + 130), (x + 80 + i * 55, y + 200), (x + 25 + i * 55, y + 200)]), (255, 255, 255))
            b = 12 * math.sin(t * 5)
            shaded(c, RR(cx - 84, y + 40 + b, 168, 44, 30), (240, 170, 80), 5)
            shaded(c, RR(cx - 92, y + 84 + b, 184, 12, 6), (100, 210, 110), 3)
            shaded(c, RR(cx - 86, y + 96 + b, 172, 20, 8), (130, 76, 44), 4)
            shaded(c, RR(cx - 80, y + 116 + b, 160, 22, 10), (240, 170, 80), 5)
        elif kind == 3:
            sky_box(c, x, y, w, h, (130, 230, 200), (230, 255, 220))
            fill(c, OV(cx, by + 40, 420, 150), (100, 214, 130))
            for i, (px, col, s_) in enumerate(((110, PAL[4], .7), (250, PAL[1], 1.0), (380, PAL[3], .75))):
                c.save()
                c.translate(x + px, y + 225 - abs(math.sin(t * 6 + i)) * 26)
                c.scale(s_ * 1.2, s_ * 1.2)
                for sx in (-1, 1):
                    shaded(c, OV(sx * 36, -74, 20, 34), col, 5)
                shaded(c, OV(0, 0, 72, 66), col, 6)
                for sx in (-1, 1):
                    fill(c, OV(sx * 26, -10, 10, 13), OUT)
                c.restore()
        elif kind == 4:
            sky_box(c, x, y, w, h, (60, 40, 150), (250, 110, 150))
            fill(c, PG([(cx - 26, y + 130), (cx + 26, y + 130), (x + w + 60, by), (x - 60, by)]), (60, 60, 96))
            for i in range(6):
                k2 = ((i / 6 + t * .9) % 1) ** 2
                fill(c, RR(cx - 5 - 20 * k2, y + 130 + 220 * k2, 10 + 40 * k2, 8 + 40 * k2, 4), (255, 226, 90))
            shaded(c, RR(cx - 96, y + 226, 192, 74, 26), (255, 70, 90), 6)
            shaded(c, RR(cx - 64, y + 192, 128, 58, 22), (120, 214, 255), 5)
            for sx in (-1, 1):
                shaded(c, RR(cx + sx * 88 - 20, y + 282, 40, 36, 10), (40, 40, 60), 4)
            fill(c, OV(cx, y + 130, 74, 40), (255, 214, 120), 90)
        else:
            sky_box(c, x, y, w, h, (60, 100, 200), (170, 150, 240))
            fill(c, OV(x + 380, y + 90, 52, 52), (255, 250, 220))
            shaded(c, RR(x + 90, y + 150, 300, 190, 8), (150, 150, 186), 5)
            for i in range(5):
                shaded(c, RR(x + 92 + i * 62, y + 122, 44, 36, 5), (150, 150, 186), 4)
            for sx in (x + 80, x + 400):
                shaded(c, RR(sx - 46, y + 80, 92, 260, 8), (130, 130, 170), 5)
                fill(c, PG([(sx - 56, y + 84), (sx + 56, y + 84), (sx, y + 12)]), (255, 90, 110))
            shaded(c, RR(cx - 44, y + 230, 88, 110, 40), (120, 76, 50), 5)
    clip_card(c, x, y, w, h, art)
    label = ('OBBY LAND', 'CASH TYCOON', 'BURGER RUSH', 'PET PARK', 'TURBO RACE', 'CASTLE WARS')[kind]
    shaded(c, RR(x + 14, y + 12, 250, 46, 16), (20, 14, 50), 4, .3)
    text(c, label, 30, x + 139, y + 46, (255, 255, 255), 0)
    if k:
        c.save()
        c.translate(x + w / 2, y + h - 70)
        c.rotate(-4)
        c.scale(k, k)
        shaded(c, RR(-w / 2 - 6, -46, w + 12, 92, 18), (255, 40, 60), 6, .6)
        text(c, 'SHUTTING DOWN', 44, 0, 16, (255, 255, 255), 0)
        c.restore()


def inventory(c, t, gone=0.0, pick=True, hot=0.0):
    """Inventory grid. Slots lock or get wiped as `gone` rises, and the chest slot keeps pulsing."""
    x, y, w, h = 80, 370, 920, 960
    panel(c, x, y, w, h, 'INVENTORY', (120, 80, 240))
    kinds = ['crown', 'sword', 'pet', 'gem', 'rocket', 'chest', 'potion', 'shield', 'pet', 'gem', 'sword', 'crown']
    for i, kd in enumerate(kinds):
        cx, cy = x + 140 + (i % 4) * 214, y + 240 + (i // 4) * 232
        col = PAL[i % 7]
        sl = RR(cx - 96, cy - 100, 192, 200, 28)
        c.drawPath(sl, skia.Paint(AntiAlias=True, Shader=lin(0, cy - 100, 0, cy + 100, [mix(col, (255, 255, 255), .55), mix(col, (255, 255, 255), .25)])))
        fx.base.stroke(c, sl, 7)
        item(c, kd, cx, cy, 1.0)
        if pick and kd == 'chest':
            k = 1 + .06 * math.sin(t * 9)
            c.save()
            c.translate(cx, cy)
            c.scale(k, k)
            neon(c, RR(-108, -112, 216, 224, 34), (255, 214, 60), 9)
            c.restore()
        elif gone > (i * 7 % 12) / 12:
            fill(c, sl, (30, 20, 60), 170)
            fx.base.stroke(c, P((cx - 54, cy - 54), (cx + 54, cy + 54)), 22, (255, 50, 80))
            fx.base.stroke(c, P((cx + 54, cy - 54), (cx - 54, cy + 54)), 22, (255, 50, 80))


def mapscreen(c, t, u, k):
    """World map: islands, a dotted route and the chest on the far side. k draws the route."""
    c.drawRect(BIG, skia.Paint(Shader=lin(0, 200, 0, 1900, [(40, 170, 240), (40, 120, 230), (30, 90, 200)])))
    q = random.Random(5)
    for i in range(46):
        x, y = q.uniform(0, 1080), q.uniform(320, 1900)
        fx.base.stroke(c, skia.Path().moveTo(x - 34, y).quadTo(x, y - 14 + 5 * math.sin(t * 3 + i), x + 34, y), 5, (150, 220, 255), 150)

    def land(x, y, rx, ry, col=(120, 220, 130)):
        fill(c, OV(x, y + 12, rx + 18, ry + 14), (226, 214, 150))
        shaded(c, OV(x, y, rx, ry), col, 7)

    land(200, 1240, 200, 140)
    land(860, 1160, 210, 150, (255, 200, 130))
    land(240, 790, 200, 130, (180, 150, 240))
    land(830, 560, 220, 150, (255, 226, 110))
    # little landmarks on each island
    E.tree(c, 130, 1230, .36)
    E.tree(c, 260, 1290, .3)
    for i, col in enumerate((PAL[0], PAL[1], PAL[2])):
        shaded(c, RR(180 + i * 54, 760 - i * 24, 60, 22, 8), col, 4)
    shaded(c, RR(800, 1090, 130, 92, 10), (120, 130, 170), 5)
    for i in range(2):
        shaded(c, RR(816 + i * 54, 1040, 30, 56, 6), (255, 110, 110), 4)
    pts = [(200, 1300), (360, 1290), (620, 1210), (760, 1130), (640, 960), (420, 880), (300, 780), (520, 660), (760, 560)]
    n = int(46 * k)
    pos = None
    for i in range(n + 1):
        g = i / 46 * 4
        sg = min(3, int(g))
        f = g - sg
        p0, p1, p2 = pts[2 * sg], pts[2 * sg + 1], pts[2 * sg + 2]
        pos = tuple((1 - f) ** 2 * p0[m] + 2 * f * (1 - f) * p1[m] + f * f * p2[m] for m in (0, 1))
        fill(c, OV(pos[0], pos[1], 11, 11), (255, 255, 255))
        fx.base.stroke(c, OV(pos[0], pos[1], 11, 11), 3)
    for x, y, s in ((200, 1160, 'START'), (860, 1010, 'TYCOON'), (240, 680, 'OBBY')):
        shaded(c, RR(x - 104, y - 44, 208, 62, 22), (255, 252, 240), 5, .3)
        text(c, s, 40, x, y, OUT, 0)
    c.save()
    c.translate(800, 520)
    bb = 1 + .05 * math.sin(t * 8)
    c.scale(.56 * bb, .56 * bb)
    glowdot(c, 0, -150, 320, (255, 226, 130), 200)
    chest(c, .8, 0, t, False)
    c.restore()
    shaded(c, RR(610, 374, 390, 86, 28), (30, 18, 70), 6, .3)
    text(c, '1,000,000', 60, 805, 438, (255, 255, 255), 0, grad=YEL)
    if pos is not None:
        avatar(c, pos[0], pos[1] - 66, 58, (255, 142, 60), (62, 112, 236))
        fill(c, PG([(pos[0] - 18, pos[1] - 14), (pos[0] + 18, pos[1] - 14), (pos[0], pos[1] + 12)]), OUT)


# ---------- factory ----------

def day_back(c, t):
    sky_day(c)
    plane(c, 7000, lambda: (E.cloud(c, -1800, -2100, 6), E.cloud(c, 1300, -2500, 5), E.cloud(c, 2700, -1700, 4)))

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


def tycoon(c, t, x=0, y=-560, z=0, shake=0.0):
    """Cash factory: sawtooth roof, striped chimneys, droppers over a running conveyor, buy pads and stacks of cash."""
    cam(x, y, z, 1300, 1.0)
    day_back(c, t)
    stud_ground(c, 5200, (150, 196, 220))

    def works():
        c.save()
        c.translate(shake * 30 * math.sin(t * 60), 0)
        for i, (sx, h) in enumerate(((-1300, 2300), (-900, 2600), (900, 2500))):
            shaded(c, RR(sx - 120, -h, 240, h, 18), (200, 80, 80), 8)
            for k in range(int(h / 300)):
                fill(c, RR(sx - 120, -h + 60 + k * 300, 240, 110, 0), (250, 246, 240))
            shaded(c, RR(sx - 150, -h - 40, 300, 70, 20), (70, 70, 96), 7)
        shaded(c, RR(-1800, -1400, 3600, 1400, 24), (140, 150, 190), 10)
        for i in range(8):
            shaded(c, PG([(-1800 + i * 450, -1400), (-1800 + i * 450, -1700), (-1350 + i * 450, -1400)]), (120, 130, 176), 8)
            fill(c, PG([(-1760 + i * 450, -1420), (-1760 + i * 450, -1630), (-1450 + i * 450, -1420)]), (170, 226, 255))
        for r_ in range(2):
            for i in range(9):
                wx, wy = -1650 + i * 370, -1250 + r_ * 400
                shaded(c, RR(wx, wy, 260, 280, 14), (60, 66, 110), 6, .4)
                c.drawPath(RR(wx + 14, wy + 14, 232, 252, 8), skia.Paint(AntiAlias=True, Shader=lin(0, wy, 0, wy + 280, [(255, 240, 170), (255, 196, 110)])))
                fx.base.stroke(c, P((wx + 130, wy + 14), (wx + 130, wy + 266)), 8, (60, 66, 110))
                fx.base.stroke(c, P((wx + 14, wy + 140), (wx + 246, wy + 140)), 8, (60, 66, 110))
        shaded(c, RR(-1100, -1980, 2200, 420, 60), (30, 18, 70), 12, .4)
        neon(c, RR(-1060, -1940, 2120, 340, 44), (90, 240, 150), 12)
        text(c, 'CASH TYCOON', 250, 0, -1680, (255, 255, 255), 14, grad=YEL)
        shaded(c, RR(-420, -560, 840, 560, 24), (70, 76, 120), 9, .5)
        for k in range(9):
            fx.base.stroke(c, P((-420, -520 + k * 58), (420, -520 + k * 58)), 7, (46, 50, 90))
        c.restore()
    plane(c, 3300, works)

    def belt():
        c.save()
        c.translate(shake * 40 * math.sin(t * 50), 0)
        shaded(c, RR(-2000, -430, 4000, 150, 26), (58, 58, 92), 9, .5)
        for i in range(44):
            xx = -2000 + ((i * 110 + t * 420) % 4000)
            fx.base.stroke(c, P((xx, -420), (xx - 40, -290)), 9, (34, 34, 60))
        for i in range(8):
            xx = -1800 + ((i * 520 + t * 420) % 3800)
            shaded(c, RR(xx - 90, -610, 180, 180, 22), PAL[i % 7], 7)
            base.star(c, xx, -520, 50, (255, 255, 255))
        for i, xx in enumerate((-1200, -300, 700, 1500)):
            shaded(c, RR(xx - 100, -1260, 200, 520, 26), (214, 220, 240), 8)
            shaded(c, RR(xx - 150, -780, 300, 80, 24), (255, 170, 50), 8)
            for k in range(4):
                fill(c, OV(xx, -1160 + k * 100, 26, 26), PAL[(i + k) % 7])
        for xx in (-1800, -600, 600, 1800):
            shaded(c, RR(xx - 40, -290, 80, 290, 16), (84, 84, 120), 7)
        c.restore()
    plane(c, 2600, belt)

    def pads():
        for i, (xx, col, lab) in enumerate(((-1000, (90, 220, 130), '+$5'), (-340, (255, 200, 60), '+$50'), (340, (84, 170, 255), 'x2'), (1000, (255, 110, 190), 'MAX'))):
            shaded(c, OV(xx, -40, 240, 60), col, 8)
            shaded(c, RR(xx - 170, -340, 340, 160, 26), (255, 252, 240), 7, .3)
            text(c, lab, 96, xx, -226, OUT, 0)
            fx.base.stroke(c, P((xx, -180), (xx, -40)), 12, (120, 110, 150))
    plane(c, 1960, pads)

    def cash():
        for i, (xx, n) in enumerate(((-1450, 5), (1450, 7))):
            for k in range(n):
                shaded(c, RR(xx - 170 + (k % 2) * 8, -40 - k * 44, 340, 50, 10), (120, 214, 130), 6)
                fill(c, OV(xx, -16 - k * 44, 32, 16), (240, 255, 230))
    plane(c, 1500, cash)


def explosion(c, t0, t, x, y, R=900, seed=2):
    """Cartoon fireball: white flash, stacked flame puffs, a shock ring, flying parts and sparks."""
    u = t - t0
    if u < 0:
        return
    k = clamp(u / .28)
    if u < .12:
        c.drawRect(BIG, skia.Paint(Color=C((255, 255, 255), 255 * (1 - u / .12))))
    fx.ring(c, t0, t, x, y, R * 1.5, (255, 240, 200), 40, .4)
    q = random.Random(seed)
    for layer, col, sc in (((0), (120, 60, 70), 1.12), (1, (255, 90, 40), 1.0), (2, (255, 170, 50), .76), (3, (255, 240, 150), .5)):
        for i in range(12):
            an = i * .5236 + q.uniform(-.2, .2)
            d = q.uniform(.35, .68) * R * k * sc
            r = q.uniform(.26, .4) * R * k * sc * (1 + .05 * math.sin(t * 20 + i))
            fy = -u * 120 * (1 + layer * .2)
            p = OV(x + d * math.cos(an), y + d * math.sin(an) * .8 + fy, r, r)
            fill(c, p, col)
            if layer == 0:
                fx.base.stroke(c, p, 14, (60, 24, 40))
    for i in range(22):
        an, sp, s_, sn = q.uniform(0, 6.28), q.uniform(.7, 1.5) * R * 1.3, q.uniform(.5, 1.3), q.uniform(-500, 500)
        px, py = x + math.cos(an) * sp * u, y + math.sin(an) * sp * u + 900 * u * u
        c.save()
        c.translate(px, py)
        c.rotate(sn * u)
        c.scale(s_, s_)
        if i % 3 == 0:
            for b in range(8):
                c.save()
                c.rotate(b * 45)
                fill(c, RR(-13, -68, 26, 30, 6), (120, 124, 160))
                c.restore()
            shaded(c, OV(0, 0, 46, 46), (150, 154, 190), 6)
            fill(c, OV(0, 0, 15, 15), (40, 36, 66))
        elif i % 3 == 1:
            shaded(c, RR(-44, -44, 88, 88, 16), PAL[i % 7], 6)
        else:
            shaded(c, RR(-70, -26, 140, 52, 12), (120, 214, 130), 6)
        c.restore()


# ---------- the void ----------

def void_bg(c, t, sway=0.0):
    """What is left when a world is deleted: violet haze, neon grid far below, drifting shards of sky."""
    c.drawRect(BIG, skia.Paint(Shader=lin(0, -100, 0, 2000, [(16, 10, 70), (56, 24, 150), (150, 40, 190), (255, 90, 160), (255, 170, 110)], [0, .32, .6, .84, 1])))
    q = random.Random(11)
    for i in range(130):
        fill(c, OV(q.uniform(-40, 1120), q.uniform(-40, 1500), q.uniform(1.5, 4.5), q.uniform(1.5, 4.5)), (255, 255, 255), q.uniform(110, 245))
    for x, y, r, col in ((200, 500, 460, (70, 200, 255)), (900, 900, 520, (255, 80, 200)), (420, 1300, 480, (120, 90, 255))):
        c.drawRect(BIG, skia.Paint(Shader=rad(x + 40 * math.sin(t * .7 + y), y, r, [(col, 110), (col, 0)])))
    hy = 1560
    for i in range(-12, 13):
        c.drawPath(P((540 + i * 40, hy), (540 + i * 300, 2000)), skia.Paint(AntiAlias=True, Style=skia.Paint.kStroke_Style, StrokeWidth=3, Color=C((120, 240, 255), 150)))
    for i in range(9):
        k = ((i / 9 + t * .12) % 1) ** 2
        c.drawPath(P((-40, hy + 440 * k), (1120, hy + 440 * k)), skia.Paint(AntiAlias=True, Style=skia.Paint.kStroke_Style, StrokeWidth=3, Color=C((120, 240, 255), 150)))
    q = random.Random(4)
    for i in range(26):
        x, ph, sz, sp = q.uniform(-20, 1100), q.random(), q.uniform(16, 64), q.uniform(.08, .2)
        y = 1900 - ((t * sp + ph) % 1) * 2100
        c.save()
        c.translate(x + 30 * math.sin(t + i), y)
        c.rotate(t * 40 + i * 37)
        p = RR(-sz / 2, -sz / 2, sz, sz, sz * .24)
        c.drawPath(p, skia.Paint(AntiAlias=True, Shader=lin(0, -sz / 2, 0, sz / 2, [(150, 220, 255), (70, 150, 250)])))
        fx.base.stroke(c, p, 3, (230, 250, 255), 200)
        c.restore()


def holes(c, k, t, seed=3):
    """The sky blinks out in tiles from the top down, and the void shows through."""
    n, sz = 9, 120
    q = random.Random(seed)
    path = skia.Path()
    edge = []
    for j in range(13):
        for i in range(n):
            o = j / 13 * .8 + q.random() * .2
            if k > o:
                path.addRect(skia.Rect.MakeXYWH(i * sz, j * sz, sz + 1, sz + 1))
                edge.append((i * sz, j * sz, k - o))
    c.save()
    c.clipPath(path, skia.ClipOp.kIntersect, True)
    void_bg(c, t)
    c.restore()
    for x, y, a in edge:
        if a < .22:
            f = a / .22
            s = 1 - f
            c.save()
            c.translate(x + 60, y + 60 - 180 * f)
            c.rotate(60 * f)
            c.scale(s, s)
            p = RR(-58, -58, 116, 116, 20)
            c.drawPath(p, skia.Paint(AntiAlias=True, Shader=lin(0, -58, 0, 58, [(90, 190, 255), (150, 220, 255)])))
            fx.base.stroke(c, p, 6, (220, 250, 255))
            c.restore()
            fx.base.stroke(c, RR(x, y, sz, sz, 0), 5, (120, 250, 255), 255 * (1 - f))


def isle(c, x, y, s, kind, t, rot=0.0):
    """A floating piece of a game world with rock strata, roots and its own building."""
    c.save()
    c.translate(x, y)
    c.rotate(rot)
    c.scale(s, s)
    q = skia.Path()
    q.moveTo(-520, 0)
    q.cubicTo(-420, 180, -260, 240, -200, 360)
    q.cubicTo(-120, 330, -90, 480, -20, 560)
    q.cubicTo(30, 470, 110, 420, 170, 330)
    q.cubicTo(250, 300, 420, 190, 520, 0)
    q.close()
    shaded(c, q, (170, 116, 92), 10)
    c.save()
    c.clipPath(q, skia.ClipOp.kIntersect, True)
    for i, (yy, col) in enumerate(((90, (140, 92, 76)), (210, (196, 140, 110)), (340, (130, 84, 74)))):
        fx.base.stroke(c, skia.Path().moveTo(-540, yy).quadTo(0, yy + 70, 540, yy - 20), 26, col, 220)
    r = random.Random(int(s * 90) + 3)
    for i in range(14):
        shaded(c, OV(r.uniform(-400, 400), r.uniform(40, 420), r.uniform(18, 40), r.uniform(12, 28)), (214, 170, 140), 4)
    c.restore()
    shaded(c, RR(-546, -46, 1092, 92, 40), (100, 214, 130), 9)
    for i in range(-5, 6):
        shaded(c, OV(i * 96, 42, 40, 26), (84, 190, 112), 5)
    if kind == 'castle':
        shaded(c, RR(-240, -360, 480, 330, 10), (176, 176, 212), 8)
        for sx in (-1, 1):
            shaded(c, RR(sx * 240 - 74, -470, 148, 440, 12), (160, 160, 200), 8)
            fill(c, PG([(sx * 240 - 90, -462), (sx * 240 + 90, -462), (sx * 240, -600)]), (255, 90, 110))
        shaded(c, RR(-70, -190, 140, 160, 60), (120, 76, 50), 7)
    elif kind == 'burger':
        shaded(c, RR(-250, -270, 500, 240, 12), (255, 214, 150), 8)
        shaded(c, PG([(-290, -270), (290, -270), (330, -180), (-330, -180)]), (255, 90, 110), 7)
        shaded(c, RR(-110, -470, 220, 66, 40), (240, 170, 80), 6)
        shaded(c, RR(-120, -404, 240, 18, 8), (100, 210, 110), 4)
        shaded(c, RR(-110, -386, 220, 44, 14), (240, 170, 80), 6)
    elif kind == 'ferris':
        c.save()
        c.translate(0, -300)
        for i in range(8):
            an = i * .785 + t
            fx.base.stroke(c, P((0, 0), (250 * math.cos(an), 250 * math.sin(an))), 10, (214, 220, 240))
            shaded(c, OV(250 * math.cos(an), 250 * math.sin(an), 40, 40), PAL[i % 7], 6)
        fx.base.stroke(c, OV(0, 0, 250, 250), 12, (214, 220, 240))
        c.restore()
        for sx in (-1, 1):
            fx.base.stroke(c, P((0, -300), (sx * 150, -30)), 18, (150, 156, 196))
    elif kind == 'home':
        E.tree(c, -240, -30, 1.3)
        E.tree(c, 260, -30, 1.1)
        shaded(c, RR(-110, -250, 220, 220, 12), (255, 214, 130), 7)
        fill(c, PG([(-146, -250), (0, -370), (146, -250)]), (255, 90, 110))
    c.restore()


def block(c, x, y, s, t):
    """The last piece of the game: one rounded grass block floating alone, its edges flaking away."""
    c.save()
    c.translate(x, y)
    c.scale(s, s)
    q = RR(-250, 0, 500, 300, 46)
    shaded(c, q, (170, 116, 92), 9)
    shaded(c, RR(-268, -30, 536, 86, 36), (100, 214, 130), 9)
    for i in range(-3, 4):
        shaded(c, OV(i * 70, 50, 30, 20), (84, 190, 112), 4)
    r = random.Random(6)
    for i in range(16):
        k = (t * r.uniform(.2, .5) + r.random()) % 1
        px, sz = r.uniform(-260, 260), r.uniform(10, 26)
        fill(c, RR(px, 300 + 420 * k, sz, sz, 5), (170, 116, 92), 255 * (1 - k))
    c.restore()


# ---------- countdown ----------

def digits(c, s, x, y, size, col=(255, 255, 255), ow=0, grad=None):
    """Fixed-width digits so the countdown never jitters sideways."""
    f = skia.Font(base.TF[0], size)
    cw = f.measureText('0') * 1.02
    tot = sum(cw * (.5 if ch == '.' else 1) for ch in s)
    px = x - tot / 2
    for ch in s:
        ww = cw * (.5 if ch == '.' else 1)
        text(c, ch, size, px + ww / 2, y, col, ow, grad=grad)
        px += ww


def holo(c, s, x, y, size, t, col=(255, 40, 70)):
    """Giant hologram number hanging in the sky, with a glow, scanlines and a flicker."""
    a = .86 + .14 * math.sin(t * 31) * math.sin(t * 7)
    c.drawRect(BIG, skia.Paint(Shader=rad(x, y - size * .3, size * 1.3, [(col, 150 * a), (col, 0)])))
    digits(c, s, x, y, size, OUT, size * .1)
    digits(c, s, x, y, size, (255, 255, 255), 0, grad=[(255, 244, 240), mix(col, (255, 255, 255), .25), sh(col, .8)])
    c.save()
    c.clipRect(skia.Rect.MakeXYWH(0, y - size, 1080, size * 1.1))
    for k in range(int(size / 12)):
        yy = y - size + k * 14 + (t * 60) % 14
        fill(c, RR(x - size, yy, size * 2, 3, 0), (255, 255, 255), 30)
    c.restore()


def plate(c, s, x, y, col=(255, 40, 60), size=76, k=1.0, rot=-3):
    """Rounded alert ribbon that pops into place."""
    if k <= 0:
        return
    f = skia.Font(base.TF[0], size)
    w = f.measureText(s) + size * 1.1
    c.save()
    c.translate(x, y)
    c.rotate(rot)
    c.scale(k, k)
    shaded(c, RR(-w / 2, -size * .95, w, size * 1.6, size * .5), col, 9, .7)
    text(c, s, size, 0, size * .28, (255, 255, 255), 0)
    c.restore()


def receipt(c, x, y, s, k):
    """Sale receipt from Mia's shop, with a torn zigzag edge."""
    c.save()
    c.translate(x, y)
    c.rotate(5)
    c.scale(s * k, s * k)
    w, h = 460, 620
    q = skia.Path()
    q.moveTo(-w / 2, -h / 2)
    q.lineTo(w / 2, -h / 2)
    q.lineTo(w / 2, h / 2)
    for i in range(12):
        q.lineTo(w / 2 - (i + .5) * w / 12, h / 2 + (20 if i % 2 == 0 else 0))
    q.lineTo(-w / 2, h / 2)
    q.close()
    soft(c, 12, 18, w * .52, h * .52, (10, 4, 40), 120, 20)
    c.drawPath(q, skia.Paint(AntiAlias=True, Shader=lin(0, -h / 2, 0, h / 2, [(255, 255, 255), (238, 236, 246)])))
    fx.base.stroke(c, q, 8)
    text(c, 'MIA SHOP', 54, 0, -220, (255, 60, 130), 0)
    fx.base.stroke(c, P((-190, -188), (190, -188)), 5, (190, 186, 214))
    text(c, 'SOLD', 44, -190, -120, (96, 86, 140), 0, left=True)
    text(c, '10', 170, 0, 40, (255, 50, 80), 0)
    text(c, 'SECONDS', 64, 0, 112, OUT, 0)
    fx.base.stroke(c, P((-190, 146), (190, 146)), 5, (190, 186, 214))
    text(c, 'PRICE', 44, -190, 214, (96, 86, 140), 0, left=True)
    f = skia.Font(base.TF[0], 66)
    c.drawString('5 R$', 190 - f.measureText('5 R$'), 220, f, skia.Paint(AntiAlias=True, Color=C((30, 170, 100))))
    c.restore()


def update_panel(c, t, k, u):
    """System window: the bar hits 100 percent and the tick pops in."""
    panel(c, 110, 620, 860, 560, 'SYSTEM', (40, 180, 110))
    text(c, 'UPDATE', 120, 540, 870, OUT, 0)
    text(c, 'COMPLETE', 120, 540, 990, (30, 170, 100), 0)
    fill(c, RR(190, 1040, 700, 66, 30), (214, 216, 236))
    c.drawPath(RR(190, 1040, 700 * clamp(k), 66, 30), skia.Paint(AntiAlias=True, Shader=lin(190, 0, 890, 0, [(90, 240, 150), (40, 190, 120)])))
    fx.base.stroke(c, RR(190, 1040, 700, 66, 30), 7)
    text(c, f'{int(clamp(k) * 100)}%', 46, 540, 1090, OUT, 0)


def poll(c, t, u):
    """A two-button vote. The bars keep sliding so the screen stays alive."""
    panel(c, 80, 500, 920, 770, 'WHAT DO YOU SAVE?', (255, 60, 130))
    for i, (lab, col, val, kind) in enumerate((('ROBUX', (255, 190, 50), .46 + .05 * math.sin(t * 3), 0), ('A FRIEND', (70, 150, 250), .54 - .05 * math.sin(t * 3), 1))):
        y = 680 + i * 280
        shaded(c, RR(140, y, 800, 220, 44), mix(col, (255, 255, 255), .55), 8, .4)
        c.drawPath(RR(140, y, 800 * val * sm(0, .5, u), 220, 44), skia.Paint(AntiAlias=True, Shader=lin(0, y, 0, y + 220, [sh(col, 1.14), sh(col, .86)])))
        fx.base.stroke(c, RR(140, y, 800, 220, 44), 8)
        if kind == 0:
            coin(c, 240, y + 110, 70, t * 4)
        else:
            c.save()
            c.translate(240, y + 200)
            c.scale(.34, .34)
            c.translate(0, 330)
            beans(c, head=True, mouth=.4, t=t)
            c.restore()
        text(c, lab, 88, 340, y + 140, OUT, 0, left=True)
