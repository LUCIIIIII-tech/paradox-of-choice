# Lucii Roblox Short 003: "What If The CEO Of Roblox Gave You A Billion Robux?" 2.5D, 1440x2560, 60fps.
# Run: python probe.py              (test sheet, one frame per shot)
#      python short.py --render     (5-second chunks, skips finished ones, then joins them)
# Fictional story. The Boss is a made-up character, not any real person. Coins are generic, not official artwork.
import json, math, os, random, subprocess, sys
import skia
import s2
import s1
import base
import engine as E
import arena as A
import fx
from base import C, sh, mix, clamp, sm, back, lin, rad, RR, OV, PG, soft, stroke, text, W, H, OUT
from engine import shaded
from arena import plane, neon, NEON, YEL, WHT, PNK, CYN, gran_head
from s1 import t_zoom, t_star, t_cookie, t_flash, t_tear, cookie, burst, RED, GRN, BRN
from s2 import t_pix, t_spinner, t_rubber, GL, WH, DG, VW, SP, ST, SL, IN, grade, lines
from fx import P, fill, cam, pj, quad, actor, lit, glowdot, shaft, motes, dust, ring, spikes, spinner, bedroom, slab, BIG
from cast import nico, boss, mask, tophat

TL = json.load(open('timeline.json'))
END = round(TL[-1]['end'] + .35, 2)
GOLD = (255, 200, 60)
GOLDK, PINKR, CYANR = ((255, 214, 130), 100, -1), ((255, 70, 170), 130, 1), ((90, 220, 255), 130, 1)


def w(i, k):
    return TL[i]['words'][k][1]


def L(i):
    return TL[i]['start']


# ---------- props ----------

def coin(c, x, y, r, spin=0.0):
    k = abs(math.cos(spin)) * .86 + .14
    p = OV(x, y, r * k, r)
    c.drawPath(p, skia.Paint(AntiAlias=True, Shader=lin(x - r, y - r, x + r, y + r, [(255, 244, 170), (255, 200, 60), (214, 130, 30)])))
    fx.base.stroke(c, p, max(3, r * .12), (120, 66, 20))
    fx.base.stroke(c, OV(x, y, r * k * .7, r * .7), max(2, r * .07), (255, 236, 150), 220)
    fill(c, OV(x - r * k * .34, y - r * .36, r * k * .2, r * .14), (255, 255, 255), 190)


def rain(c, t, n=46, seed=1, s=1.0, sp=900):
    r = random.Random(seed)
    for i in range(n):
        d = r.uniform(.5, 1.6)
        x = r.uniform(-40, 1120) + 26 * math.sin(t * 2 + i)
        y = (r.uniform(0, 2300) + t * sp * d) % 2300 - 160
        coin(c, x, y, 34 * d * s, t * 6 * d + i)


def fountain(c, t0, t, x, y, n=60, seed=2, s=1.0):
    u = t - t0
    if u < 0:
        return
    r = random.Random(seed)
    for i in range(n):
        an = r.uniform(-2.8, -.3)
        v = r.uniform(700, 2100)
        px = x + math.cos(an) * v * u
        py = y + math.sin(an) * v * u + 1500 * u * u
        if py < 2100:
            coin(c, px, py, r.uniform(24, 60) * s, u * 10 + i)


def limo(c, t):
    """Front view of the gold limo, about 1300 wide."""
    for x in (-470, 470):
        shaded(c, RR(x - 86, -170, 172, 170, 50), (40, 34, 60), 9, .6)
    body = RR(-640, -470, 1280, 370, 120)
    shaded(c, body, GOLD, 11, 1.1)
    roof = skia.Path()
    roof.moveTo(-430, -450)
    roof.quadTo(-390, -760, 0, -770)
    roof.quadTo(390, -760, 430, -450)
    roof.close()
    shaded(c, roof, sh(GOLD, .92), 10)
    glass = skia.Path()
    glass.moveTo(-370, -470)
    glass.quadTo(-330, -710, 0, -716)
    glass.quadTo(330, -710, 370, -470)
    glass.close()
    c.drawPath(glass, skia.Paint(AntiAlias=True, Shader=lin(0, -716, 0, -470, [(120, 90, 240), (30, 20, 90)])))
    fill(c, PG([(-220, -470), (-120, -470), (40, -716), (-60, -716)]), (255, 255, 255), 60)
    fx.base.stroke(c, glass, 8, OUT)
    shaded(c, RR(-250, -340, 500, 170, 40), (90, 60, 40), 8, .4)
    for i in range(9):
        fill(c, RR(-226 + i * 52, -326, 26, 142, 10), (255, 236, 150))
    for sx in (-1, 1):
        shaded(c, OV(sx * 470, -300, 96, 76), (255, 250, 220), 9)
        glowdot(c, sx * 470, -300, 300, (255, 240, 180), 240)
    shaded(c, RR(-660, -150, 1320, 66, 30), (214, 140, 40), 9)
    fx.star(c, 0, -500, 58)
    shaded(c, RR(-130, -128, 260, 54, 12), (250, 248, 255), 6, .3)
    text(c, 'BOSS 1', 40, 0, -86, OUT, 0)


def debris(c, t0, t, cx, cy, n=30, seed=3):
    u = t - t0
    if u < 0 or u > 1.2:
        return
    r = random.Random(seed)
    for i in range(n):
        an = r.uniform(0, 6.28)
        v = r.uniform(500, 2200)
        s = r.uniform(12, 44) * (1 + u * 1.2)
        x = cx + math.cos(an) * v * u
        y = cy + math.sin(an) * v * u + 1100 * u * u
        c.save()
        c.translate(x, y)
        c.rotate(u * 400 * (1 if i % 2 else -1) + i * 30)
        shaded(c, RR(-s, -s * .7, s * 2, s * 1.4, s * .5), ((120, 96, 200), (250, 214, 170), (90, 70, 170))[i % 3], 6)
        c.restore()


def hat(c, kind, s=1.0):
    c.save()
    c.scale(s, s)
    if kind == 0:
        p = PG([(-110, 0), (-130, -120), (-60, -60), (0, -150), (60, -60), (130, -120), (110, 0)])
        shaded(c, p, GOLD, 8)
        shaded(c, RR(-120, -26, 240, 44, 20), (240, 70, 110), 7)
        for x, col in ((-60, NEON[1]), (0, NEON[4]), (60, NEON[3])):
            shaded(c, OV(x, -4, 14, 14), col, 4)
    elif kind == 1:
        shaded(c, OV(0, -46, 122, 92), (60, 170, 255), 8)
        shaded(c, RR(40, -32, 170, 36, 18), sh((60, 170, 255), .8), 7)
        shaded(c, OV(0, -130, 16, 14), (255, 255, 255), 5)
    elif kind == 2:
        p = skia.Path()
        p.moveTo(-120, 0)
        p.quadTo(-40, -130, 26, -250)
        p.quadTo(60, -120, 120, 0)
        p.close()
        shaded(c, p, (130, 70, 240), 8)
        shaded(c, OV(0, 2, 160, 28), (100, 50, 200), 7)
        fx.star(c, 0, -80, 34)
    else:
        c.translate(0, 760 * .5)
        c.scale(.5, .5)
        tophat(c)
    c.restore()


def day(c, t, x=0, y=-420, z=0, ap=1.2):
    cam(x, y, z, 1400, ap)
    c.drawRect(BIG, skia.Paint(Shader=lin(0, -200, 0, 1500, [(30, 100, 250), (100, 190, 255), (240, 240, 230)])))
    p = pj(700, -2000, 9000)
    glowdot(c, p[0], p[1], 620, (255, 244, 200), 240)
    fill(c, OV(p[0], p[1], 110, 110), (255, 252, 226))
    plane(c, 6000, lambda: (E.cloud(c, -1400, -1500, 5), E.cloud(c, 1400, -1800, 4.4), E.cloud(c, 100, -1100, 3)))

    def hills():
        for i, (y0, col) in enumerate(((-260, (120, 214, 180)), (-90, (90, 214, 130)))):
            q = skia.Path()
            q.moveTo(-6000, 500)
            for xx in range(-6000, 6100, 600):
                q.quadTo(xx + 300, y0 - 300 * math.sin(xx * .003 + i * 2), xx + 600, y0)
            q.lineTo(6000, 900)
            q.close()
            c.drawPath(q, skia.Paint(AntiAlias=True, Shader=lin(0, y0 - 300, 0, y0 + 600, [sh(col, 1.14), sh(col, .8)])))
    plane(c, 5000, hills)
    n = fx.V.z + 60
    quad(c, [(-9000, 0, 5000), (9000, 0, 5000), (9000, 0, n), (-9000, 0, n)], cols=[(120, 226, 130), (50, 170, 90)])
    r = random.Random(3)
    for i in range(40):
        zz = r.uniform(fx.V.z + 200, 3000)
        q = pj(r.uniform(-2600, 2600), 0, zz)
        s = 900 / (zz - fx.V.z)
        fill(c, OV(q[0], q[1], 36 * s, 8 * s), (40, 150, 80), 180)
        col = NEON[i % 5] if i % 3 == 0 else None
        if col:
            fill(c, OV(q[0], q[1] - 12 * s, 11 * s, 11 * s), (255, 255, 255))


def castle(c, t):
    STONE, ROOF = (226, 214, 250), (120, 70, 240)
    for x, h, rw in ((-720, 1500, 170), (720, 1500, 170), (-330, 1950, 190), (330, 1950, 190), (0, 2500, 220)):
        shaded(c, RR(x - rw, -h, rw * 2, h, 40), STONE, 11)
        r = skia.Path()
        r.moveTo(x - rw - 44, -h + 10)
        r.quadTo(x - rw * .3, -h - 180, x, -h - 460)
        r.quadTo(x + rw * .3, -h - 180, x + rw + 44, -h + 10)
        r.close()
        shaded(c, r, ROOF, 10)
        stroke(c, P((x, -h - 460), (x, -h - 640)), 12)
        shaded(c, PG([(x, -h - 640), (x + 150, -h - 590 + 14 * math.sin(t * 6 + x)), (x, -h - 530)]), (255, 70, 110), 6)
        for k in range(3):
            wy = -h + 170 + k * 300
            if wy < -180:
                wn = RR(x - 46, wy, 92, 150, 46)
                c.drawPath(wn, skia.Paint(AntiAlias=True, Shader=lin(0, wy, 0, wy + 150, [(255, 244, 170), (255, 170, 80)])))
                fx.base.stroke(c, wn, 7, OUT)
    shaded(c, RR(-960, -760, 1920, 760, 40), sh(STONE, .94), 11)
    for i in range(-8, 9):
        shaded(c, RR(i * 112 - 40, -830, 80, 90, 18), STONE, 8)
    d = skia.Path()
    d.moveTo(-180, 0)
    d.lineTo(-180, -260)
    d.quadTo(0, -470, 180, -260)
    d.lineTo(180, 0)
    d.close()
    shaded(c, d, (150, 90, 50), 10)
    for x in (-90, 0, 90):
        stroke(c, P((x, -6), (x, -360 + abs(x))), 7, (90, 50, 30))
    fx.star(c, 0, -540, 80)


def dragon(c, t, col=(60, 210, 150), belly=(255, 226, 150), fire=0.0):
    """Round friendly dragon, side view facing right, about 1100 wide."""
    fl = 26 * math.sin(t * 10)
    c.save()
    c.translate(-120, -320)
    c.rotate(-20 + fl)
    wing = skia.Path()
    wing.moveTo(0, 0)
    wing.quadTo(-120, -420, -420, -520)
    wing.quadTo(-320, -360, -400, -250)
    wing.quadTo(-280, -270, -270, -130)
    wing.quadTo(-160, -160, 0, 60)
    wing.close()
    shaded(c, wing, sh(col, .8), 9)
    c.restore()
    tail = skia.Path()
    tail.moveTo(-200, -210)
    tail.cubicTo(-460, -230, -560, -120, -700, -270)
    tail.lineTo(-780, -330)
    tail.lineTo(-640, -340)
    tail.cubicTo(-560, -240, -440, -330, -180, -340)
    tail.close()
    shaded(c, tail, col, 9)
    for x in (-130, 150):
        shaded(c, RR(x - 58, -190, 116, 190, 50), sh(col, .86), 9)
        for k in (-34, 0, 34):
            shaded(c, OV(x + k, -6, 16, 13), (255, 255, 255), 4)
    b = RR(-300, -430, 620, 330, 150)
    shaded(c, b, col, 10)
    c.save()
    c.clipPath(b, skia.ClipOp.kIntersect, True)
    fill(c, OV(40, -110, 280, 130), belly)
    for i in range(6):
        stroke(c, P((-160 + i * 76, -210), (-140 + i * 76, -110)), 5, sh(belly, .8))
    c.restore()
    for i in range(6):
        shaded(c, PG([(-250 + i * 80, -420), (-220 + i * 80, -490), (-180 + i * 80, -424)]), (255, 110, 120), 6)
    n = skia.Path()
    n.moveTo(180, -400)
    n.cubicTo(280, -540, 320, -600, 330, -660)
    n.lineTo(490, -640)
    n.cubicTo(470, -500, 420, -340, 300, -240)
    n.close()
    shaded(c, n, col, 9)
    hd = RR(250, -810, 430, 250, 120)
    shaded(c, hd, col, 10)
    shaded(c, RR(520, -730, 240, 150, 70), sh(col, 1.08), 9)
    for sx, l in ((300, -60), (390, -20)):
        hn = skia.Path()
        hn.moveTo(sx, -790)
        hn.quadTo(sx + l, -890, sx + l - 60, -940)
        hn.quadTo(sx + 50, -880, sx + 76, -796)
        hn.close()
        shaded(c, hn, (255, 226, 150), 7)
    fill(c, OV(452, -708, 58, 64), (255, 255, 255))
    stroke(c, OV(452, -708, 58, 64), 7)
    fill(c, OV(474, -704, 34, 40), (40, 30, 80))
    fill(c, OV(486, -722, 12, 14), (255, 255, 255))
    fill(c, OV(690, -690, 11, 8), OUT)
    m = skia.Path()
    m.moveTo(560, -610)
    m.quadTo(660, -590, 748, -640)
    stroke(c, m, 8)
    if fire:
        for i in range(16):
            k = (t * 3 + i / 16) % 1
            x, y = 760 + k * 900, -640 + 200 * k * math.sin(i * 2.1)
            r = (34 + 120 * k) * fire
            fill(c, OV(x, y, r, r), mix((255, 240, 150), (255, 90, 50), k), 235 * (1 - k * .7))


def stand(c, t):
    shaded(c, RR(-430, -470, 860, 470, 26), (214, 130, 80), 10)
    for i in range(-3, 4):
        stroke(c, P((i * 120, -440), (i * 120, -10)), 6, (170, 90, 60))
    shaded(c, RR(-470, -500, 940, 56, 24), (255, 226, 190), 9)
    for sx in (-1, 1):
        shaded(c, RR(sx * 410 - 20, -1040, 40, 560, 16), (200, 120, 80), 8)
    aw = skia.Path()
    aw.moveTo(-520, -940)
    aw.lineTo(520, -940)
    aw.lineTo(570, -760)
    aw.lineTo(-570, -760)
    aw.close()
    shaded(c, aw, (255, 90, 120), 10)
    c.save()
    c.clipPath(aw, skia.ClipOp.kIntersect, True)
    for i in range(-6, 7, 2):
        fill(c, PG([(i * 80, -950), (i * 80 + 80, -950), (i * 96 + 96, -750), (i * 96, -750)]), (255, 255, 255))
    c.restore()
    for i in range(-5, 6):
        shaded(c, OV(i * 104, -758, 54, 34), (255, 90, 120) if i % 2 else (255, 255, 255), 7)
    shaded(c, RR(-300, -340, 600, 200, 26), (255, 250, 236), 8, .3)
    text(c, 'COOKIE', 96, 0, -240, (214, 90, 60), 0)
    text(c, '1 ROBUX', 58, 0, -166, OUT, 0)


def keeper(c, t):
    """Hooded seller. Only a pair of round glasses shows: a clue for the twist."""
    shaded(c, RR(-190, -620, 380, 660, 150), (70, 50, 130), 10)
    h = OV(0, -520, 150, 150)
    fill(c, h, (24, 14, 50))
    fx.base.stroke(c, h, 8)
    for sx in (-1, 1):
        l = OV(sx * 62, -530, 46, 46)
        c.drawPath(l, skia.Paint(AntiAlias=True, Shader=lin(sx * 62 - 40, -570, sx * 62 + 40, -490, [(240, 250, 255), (180, 210, 255)])))
        fx.base.stroke(c, l, 12, (255, 92, 190))


def night(c, t, y=-420, z=0):
    cam(0, y, z, 1200, 1.2)
    c.drawRect(BIG, skia.Paint(Shader=lin(0, -200, 0, 1400, [(10, 8, 50), (46, 24, 120), (120, 50, 150)])))
    r = random.Random(4)
    for i in range(110):
        fill(c, OV(r.uniform(-40, 1120), r.uniform(-60, 1200), r.uniform(1.5, 5), r.uniform(1.5, 5)), (255, 255, 255), 130 + 120 * abs(math.sin(t * 2 + i)))
    p = pj(-600, -2100, 9000)
    glowdot(c, p[0], p[1], 500, (200, 210, 255), 200)
    fill(c, OV(p[0], p[1], 120, 120), (246, 244, 226))
    n = fx.V.z + 60
    quad(c, [(-9000, 0, 6000), (9000, 0, 6000), (9000, 0, n), (-9000, 0, n)], cols=[(70, 50, 140), (24, 16, 70)])


def mini_crowd(c, rows, y0, dy, s0, t, seed=2, jump=1.0):
    r = random.Random(seed)
    for j in range(rows):
        s = s0 * (1 + j * .24)
        n = int(1200 / (150 * s)) + 2
        for i in range(n):
            x = -60 + (i + (j % 2) * .5) * 1250 / (n - 1)
            b = abs(math.sin(t * 7 + i * 1.3 + j)) * 34 * s * jump
            s1.mini(c, x, y0 + j * dy - b, s, E.PAL[(i + j * 2) % 7], E.PAL[(i * 3 + j + 2) % 7], 80 + 50 * math.sin(t * 8 + i), False, i + j * 9)


# ---------- shots ----------

def h_boss(c, t):
    cam(0, -330, 180 + 80 * t, 800, 2)
    bedroom(c, t, .35)
    grade(c, (20, 8, 70), 110)
    for k, x in enumerate((-300, 300)):
        shaft(c, 540 + x * 2, -120, 540, 1100, 90, 480, (255, 214, 120), 110)
    actor(c, 1000, 0, 0, lambda: boss(c, t, 90, 150), 1.08, ((255, 214, 130), 70, -1), CYANR, ao=70)
    rain(c, t, 34, 1)
    lines(c, t, 540, 620, 26, (255, 230, 170), 80, (640, 880))


def h_nico(c, t):
    u = t - w(0, 6)
    burst(c, t, (250, 170, 30), (255, 214, 80), 540, 900, 18, .5)
    fountain(c, 0, u, 540, 1050, 70)
    c.save()
    c.translate(540, 1430)
    c.rotate(-3)
    c.scale(1.2, 1.2)
    nico(c, scared=1, mouth=1, up=150, look=(0, -6))
    c.restore()


def h_lose(c, t):
    u = t - w(0, 11)
    burst(c, t, (120, 6, 60), (170, 16, 80), 540, 900, 14, -.4)
    c.save()
    c.translate(540, 1420)
    c.rotate(6 * math.sin(t * 40) * max(0, 1 - u * 3))
    c.scale(1.05, 1.05)
    nico(c, scared=1, mouth=.9, up=60, look=(8, 2), tilt=5)
    c.restore()
    k = back(clamp(u / .16))
    c.save()
    c.translate(540, 440)
    c.rotate(-6)
    c.scale(k, k)
    shaded(c, RR(-430, -120, 860, 240, 40), (255, 50, 80), 11)
    text(c, 'ACCOUNT LOST', 88, 0, 32, (255, 255, 255), 0)
    c.restore()


def wall(c, t):
    t0 = w(1, 3) - .02
    u = t - t0
    cam(0, -560, 240, 1100, 1.2)
    bedroom(c, t)
    if u > 0:
        hole = fx.blob_path(0, 1, 16, .16, 3)
        p = pj(0, -560, 2480)
        k = (760 + 260 * back(clamp(u / .16))) * 900 / 2240
        c.save()
        c.translate(p[0], p[1])
        c.scale(k, k * 1.12)
        c.drawPath(hole, skia.Paint(AntiAlias=True, Shader=lin(0, -1, 0, 1, [(60, 130, 250), (255, 226, 170)])))
        c.restore()
    z = 2400 - 1200 * sm(0, .34, u) if u > 0 else 9000
    if u > 0:
        actor(c, z, 0, 0, lambda: limo(c, t), 1.0, None, None, ao=30, shadow=.9)
    e = sm(-.3, .05, u)
    actor(c, 1020, 0, 60, lambda: nico(c, scared=e, mouth=.2 + .8 * e, up=120 * e, look=(0, 0), tilt=-4 * e), 1.0, ((120, 200, 255), 80, 1), None, ao=60)
    debris(c, t0, t, 540, 820, 22)
    ring(c, t0, t, 540, 860, 1200, (255, 240, 190), 40)
    spikes(c, t0, t, 540, 860, 1000)


def room_boss(c, z=420, roll=0):
    cam(0, -480, z, 1000, 1.6)
    t = 3.0
    bedroom(c, t)
    p = pj(0, -560, 2480)
    k = 1020 * 900 / max(2480 - fx.V.z, 60)
    c.save()
    c.translate(p[0], p[1])
    c.scale(k, k * 1.12)
    c.drawPath(fx.blob_path(0, 1, 16, .16, 3), skia.Paint(AntiAlias=True, Shader=lin(0, -1, 0, 1, [(60, 130, 250), (255, 226, 170)])))
    c.restore()
    actor(c, 1300, 0, 0, lambda: limo(c, 0), 1.0, None, None, ao=30)


def boss_talk(c, t):
    u = t - L(2)
    room_boss(c, 330 + 60 * u)
    shaft(c, 540, 120, 540, 1700, 200, 620, (255, 226, 150), 90)
    actor(c, 1000, 0, -60, lambda: boss(c, t, 110 + 12 * math.sin(t * 7), 8, glow=1), 1.05, GOLDK, CYANR)
    rain(c, t, 16, 3, .9, 620)
    for i in range(10):
        pass


def timer(c, t):
    u = t - w(2, 3)
    burst(c, t, (30, 10, 90), (54, 18, 130), 540, 900, 16, .2)
    c.save()
    c.translate(540, 1000)
    k = back(clamp(u / .18))
    c.scale(k, k)
    shaded(c, OV(0, 0, 400, 400), (250, 248, 255), 14)
    shaded(c, OV(0, 0, 330, 330), (40, 26, 100), 9, .5)
    for i in range(12):
        an = i * .5236
        stroke(c, P((280 * math.cos(an), 280 * math.sin(an)), (312 * math.cos(an), 312 * math.sin(an))), 12, GOLD)
    a = -1.5708 + u * 9
    stroke(c, P((0, 0), (250 * math.cos(a), 250 * math.sin(a))), 18, (255, 70, 100))
    stroke(c, P((0, 0), (160 * math.cos(a / 4), 160 * math.sin(a / 4))), 26, GOLD)
    shaded(c, OV(0, 0, 40, 40), GOLD, 7)
    c.restore()
    text(c, '24 HOURS', 150, 540, 530, (255, 255, 255), 28, grad=YEL)


def nico_q(c, t):
    u = t - L(3)
    room_boss(c, 700)
    actor(c, 1180, 0, 60, lambda: nico(c, scared=.5, mouth=.7, look=(0, -6), up=10, tilt=4), 1.1, ((255, 226, 170), 70, -1), CYANR)


def boss_close(c, t):
    u = t - L(4)
    room_boss(c, 760 + 40 * u)
    grade(c, (60, 0, 50), 120)
    actor(c, 1270, 0, 170, lambda: (mask(c, 1), tophat(c)), 1.05, None, None, shadow=0, ao=0)
    if t >= w(4, 4) - .02:
        k = back(clamp((t - w(4, 4) + .02) / .14))
        c.save()
        c.translate(540, 1180)
        c.rotate(-8)
        c.scale(1.6 - .6 * k, 1.6 - .6 * k)
        stroke(c, RR(-380, -100, 760, 200, 26), 20, (255, 50, 80))
        text(c, 'DELETED', 130, 0, 46, (255, 50, 80), 0)
        c.restore()


def hour_card(n, a, b):
    def f(c, t):
        pass
    return f


def hats(c, t):
    u = t - L(5)
    cam(0, -520, 230, 1000, 1.4)
    bedroom(c, 3.0)
    grade(c, (255, 200, 100), 30)
    stack = int(clamp(u / 1.7) * 7)
    r = random.Random(3)
    for i in range(30):
        x = r.uniform(-40, 1120)
        y = (r.uniform(0, 2300) + u * 1000 * r.uniform(.7, 1.2)) % 2300 - 140
        c.save()
        c.translate(x, y)
        c.rotate(r.uniform(-30, 30) + u * 100 * (1 if i % 2 else -1))
        hat(c, i % 4, r.uniform(.35, .7))
        c.restore()

    def me():
        nico(c, mouth=.8, up=50, look=(0, -8), ph=t * 8, walk=0)
        for k in range(stack):
            c.save()
            c.translate(14 * math.sin(k * 1.7 + t * 3), -690 - k * 92)
            c.rotate(6 * math.sin(k * 2.2))
            hat(c, k % 4, .82)
            c.restore()
    actor(c, 1000, 0, 90, me, .95, GOLDK, PINKR)


def castle_shot(c, t):
    u = t - w(6, 2)
    day(c, t, 200 - 200 * sm(0, .9, u), -1250 + 200 * sm(0, .9, u), -900 + 300 * u, 1.2)
    plane(c, 3200, lambda: castle(c, t))
    actor(c, 1500, -260, 0, lambda: nico(c, up=150, mouth=.9), 1.0, GOLDK, None)
    rays = random.Random(1)
    rain(c, t, 12, 5, .8, 500)


def dragon1(c, t):
    u = t - w(6, 4)
    day(c, t, 100, -760, -100 + 80 * u, 1.2)
    plane(c, 3200, lambda: castle(c, t))
    y = -300 + 40 * math.sin(t * 5)
    actor(c, 1100, -200 + 200 * sm(0, .6, u), y, lambda: dragon(c, t), .84, GOLDK, None, shadow=0, ao=0)


def dragon2(c, t):
    u = t - w(6, 6)
    day(c, t, 0, -900, 100, 1.5)
    plane(c, 3200, lambda: castle(c, t))

    def big():
        c.save()
        c.translate(-300, 200)
        c.scale(2.2, 2.2)
        dragon(c, t, (255, 90, 80), (255, 226, 150), 1.0)
        c.restore()
    actor(c, 1300, 0, 160 + 30 * math.sin(t * 5), big, 1.0, None, None, shadow=0, ao=0)
    actor(c, 700, -100, 0, lambda: nico(c, scared=1, mouth=1, up=120, look=(8, -10)), .9, GOLDK, None)


def friends(c, t):
    u = t - w(7, 2)
    day(c, t, 0, -470, 200, 1.2)
    plane(c, 3200, lambda: castle(c, t))
    k = sm(0, .7, u)
    actor(c, 1100, 0, -60, lambda: nico(c, mouth=.7, up=150, look=(0, 0)), .9, GOLDK, None)
    c.save()
    c.translate(0, 620 * (1 - k))
    mini_crowd(c, 5, 1160, 170, .95, t)
    c.restore()
    if t > w(7, 5):
        q = back(clamp((t - w(7, 5)) / .16))
        c.save()
        c.translate(540, 480)
        c.rotate(-3)
        c.scale(q, q)
        text(c, '4,000', 200, 0, 0, (255, 255, 255), 34, grad=YEL)
        text(c, 'BEST FRIENDS', 76, 0, 96, (255, 255, 255), 16, grad=PNK)
        c.restore()


def sub_shot(c, t):
    u = t - L(8)
    burst(c, t, (40, 150, 240), (70, 180, 255), 540, 900, 16, .3)
    tp = .5
    dn = 32 * sm(tp - .05, tp, u) * (1 - sm(tp + .1, tp + .3, u))
    c.save()
    c.translate(540, 500)
    fill(c, RR(-420, -130 + 52, 840, 260, 76), (130, 0, 40))
    shaded(c, RR(-420, -130 + dn, 840, 260, 76), (255, 44, 70), 11)
    text(c, 'SUBSCRIBE', 114, 0, 40 + dn, (255, 255, 255), 0)
    c.restore()
    ring(c, L(8) + tp, t, 540, 520, 620)
    spikes(c, L(8) + tp, t, 540, 520, 560)
    c.save()
    c.translate(370, 1500)
    c.scale(.95, .95)
    nico(c, mouth=.7, up=140, look=(8, -8))
    c.restore()
    c.save()
    c.translate(730, 1500)
    c.scale(.95, .95)
    E.lucii(c, mouth=.8, up=120, look=(-8, -8))
    c.restore()
    if t > w(8, 3):
        q = back(clamp((t - w(8, 3)) / .16))
        c.save()
        c.translate(540, 890)
        c.rotate(3)
        c.scale(q, q)
        shaded(c, RR(-380, -74, 760, 148, 50), (40, 26, 100), 10)
        text(c, 'FRIEND #4,001', 72, 0, 26, (255, 255, 255), 0, grad=YEL)
        c.restore()


def pile20(c, t):
    u = t - L(9)
    cam(0, -520, 500 + 60 * u, 1100, 1.4)
    bedroom(c, 3.0)
    grade(c, (30, 14, 90), 90)
    r = random.Random(4)
    for i in range(170):
        k = r.uniform(-1, 1)
        hh = (1 - k * k) * 640
        coin(c, 540 + k * 800, 1500 - r.uniform(0, hh), r.uniform(44, 74), i)
    c.save()
    c.translate(540, 1010)
    c.scale(.72, .72)
    lit(c, lambda: nico(c, blink=int(t * 2.4) % 3 == 0, mouth=.3, up=10, look=(0, 8), tilt=9), GOLDK, None, 0)
    c.restore()
    r = random.Random(5)
    for i in range(70):
        k = r.uniform(-1, 1)
        coin(c, 540 + k * 760, 1560 + r.uniform(-120, 300), r.uniform(50, 86), i)


def buy_server(c, t):
    u = t - L(10)
    burst(c, t, (30, 10, 90), (60, 20, 140), 540, 840, 16, .4)
    c.save()
    c.translate(540, 840)
    c.scale(.95 + .1 * u, .95 + .1 * u)
    shaded(c, OV(0, 0, 330, 330), (50, 160, 250), 12)
    for x, y, rx, ry in ((-110, -90, 130, 96), (120, 40, 110, 140), (-140, 130, 70, 60)):
        shaded(c, OV(x, y, rx, ry), (90, 220, 130), 7)
    c.restore()
    if t > w(10, 5) - .02:
        k = back(clamp((t - w(10, 5) + .02) / .14))
        c.save()
        c.translate(540, 840)
        c.rotate(-10)
        c.scale(2 - k, 2 - k)
        stroke(c, RR(-360, -120, 720, 240, 30), 22, (255, 60, 90))
        text(c, 'SOLD', 180, 0, 62, (255, 60, 90), 0)
        c.restore()
    text(c, 'THE WHOLE SERVER', 86, 540, 470, (255, 255, 255), 18, grad=YEL)


def car(c, t):
    b = RR(-400, -220, 800, 150, 70)
    shaded(c, RR(-230, -330, 450, 170, 80), sh(GOLD, .92), 9)
    fill(c, RR(-190, -300, 170, 116, 40), (120, 170, 255))
    fill(c, RR(10, -300, 170, 116, 40), (120, 170, 255))
    shaded(c, b, GOLD, 10, 1.1)
    for x in (-240, 240):
        shaded(c, OV(x, -70, 72, 72), (40, 34, 60), 9, .5)
        shaded(c, OV(x, -70, 34, 34), (255, 236, 150), 6)
    glowdot(c, 400, -150, 200, (255, 240, 180), 220)


def parade(c, t):
    u = t - w(10, 6)
    s2.outside(c, t, 0, 240, -430)
    for i, (z, sp, off) in enumerate(((1900, 1500, 0), (1450, 2100, 800))):
        for k in range(3):
            x = ((u * sp + k * 1500 + off) % 4500) - 2250
            actor(c, z, x, 0, lambda: car(c, t), 1.0, None, None, ao=30, shadow=.7)
    c.save()
    c.translate(0, 0)
    mini_crowd(c, 2, 1560, 150, 1.0, t, 3)
    c.restore()
    rain(c, t, 16, 8, .8, 600)


def clock_shot(c, t):
    u = t - L(11)
    c.drawRect(BIG, skia.Paint(Shader=rad(540, 840, 1300, [(170, 30, 90), (40, 8, 60)])))
    r = 1 + .04 * abs(math.sin(u * 7))
    c.save()
    c.translate(540, 830)
    c.scale(r, r)
    shaded(c, OV(0, 0, 380, 380), GOLD, 13)
    shaded(c, OV(0, 0, 310, 310), (250, 248, 255), 9, .3)
    for i in range(12):
        an = i * .5236
        stroke(c, P((250 * math.cos(an), 250 * math.sin(an)), (288 * math.cos(an), 288 * math.sin(an))), 12)
    a = -1.5708 + int(u * 8) * .105
    stroke(c, P((0, 0), (250 * math.cos(a), 250 * math.sin(a))), 12, (255, 60, 90))
    stroke(c, P((0, 0), (0, -170)), 22)
    shaded(c, OV(0, 0, 34, 34), (255, 60, 90), 7)
    c.restore()


def empty_shop(c, t):
    u = t - w(11, 3)
    cam(0, -560, 420, 1000, 1.2)
    bedroom(c, 3.0)
    grade(c, (20, 10, 70), 170)
    c.save()
    c.translate(540, 480)
    shaded(c, RR(-440, -80, 880, 860, 50), (250, 248, 255), 11, .3)
    text(c, 'SHOP', 100, 0, 30, OUT, 0)
    items = (('HAT', '5,000'), ('SWORD', '900'), ('PET', '250'), ('SHOE', '75'), ('GUM', '2'))
    for i, (a, b) in enumerate(items):
        y = 150 + i * 130
        text(c, a, 62, -390, y, (90, 80, 130), 0, left=True)
        text(c, b, 62, 240, y, (255, 60, 90), 0)
        if t > w(11, 6) + i * .07:
            stroke(c, P((-400, y - 22), (400, y - 22)), 14, (255, 60, 90))
    c.restore()


def stand_shot(c, t):
    u = t - L(12)
    night(c, t, -600, 100 + 80 * u)
    k = back(clamp((u - .4) / .24))
    if u > .4:
        def sk():
            c.save()
            c.scale(k, k)
            keeper(c, t)
            c.restore()
        actor(c, 1520, 0, -30, sk, 1.0, None, None, shadow=0, ao=0)
        actor(c, 1420, 0, 0, lambda: (c.save(), c.scale(k, k), stand(c, t), c.restore()), .9, None, ((255, 214, 150), 90, -1), ao=0)
    p = pj(0, -300, 1420)
    if u > .34:
        fx.dust(c, .38, u, p[0], p[1] + 160, 22, 1.5, (240, 230, 255))
        spikes(c, .4, u, p[0], p[1], 700, (255, 240, 170))
    actor(c, 700, -210, 40, lambda: nico(c, scared=.5, mouth=.5, look=(8, -6)), .7, ((150, 140, 255), 70, -1), None)


def cookie_shot(c, t):
    u = t - L(13)
    night(c, t, -640, 700 + 40 * u)
    actor(c, 1520, 0, 60, lambda: keeper(c, t), 1.0, None, None, shadow=0, ao=0)
    actor(c, 1420, 0, 0, lambda: stand(c, t), .9, None, None, ao=0)
    a = pj(0, -660, 1400)
    r = 180 + 22 * math.sin(t * 6)
    glowdot(c, a[0], a[1], 460, (255, 214, 130), 180)
    cookie(c, a[0], a[1], r, t * 30)


def zero(c, t):
    u = t - L(14)
    burst(c, t, (20, 170, 100), (50, 210, 130), 540, 900, 18, .5)
    b = abs(math.sin(u * 7)) * 90
    c.save()
    c.translate(540, 1500 - b)
    c.rotate(5 * math.sin(u * 7))
    nico(c, mouth=1, up=155, ph=u * 12, walk=.4, look=(0, -6))
    c.restore()
    k = back(clamp(u / .16))
    c.save()
    c.translate(540, 560)
    c.scale(k, k)
    text(c, '0', 300, 0, 110, (255, 255, 255), 50, grad=GRN)
    c.restore()
    A.confetti(c, t, L(14), 120, 7, 0, 800) if False else None
    r = random.Random(int(9))
    for i in range(70):
        x = r.uniform(0, W)
        y = (r.uniform(-200, 500) + u * r.uniform(700, 1500)) % 2000
        c.save()
        c.translate(x, y)
        c.rotate(u * 300 + i * 30)
        fill(c, RR(-16, -9, 32, 18, 5), E.PAL[i % 7])
        c.restore()


ROWS = ['HAT x 8,000', 'GOLD SWORD', 'CASTLE', 'DRAGON', 'BIGGER DRAGON', '4,000 FRIENDS', 'WHOLE SERVER', 'GOLD CARS', 'ONE COOKIE']


def receipt_at(c, y, sel=-1, seller=0.0):
    c.drawRect(BIG, skia.Paint(Shader=rad(540, 900, 1300, [(90, 60, 200), (24, 12, 80)])))
    x0, x1 = 90, 990
    c.save()
    c.translate(0, y)
    pts = [(x0, -3000)] + [(x0, 4200), (x1, 4200), (x1, -3000)]
    p = PG(pts)
    soft(c, 540, 600, 500, 1500, (8, 2, 30), 170, 40)
    c.drawPath(p, skia.Paint(AntiAlias=True, Shader=lin(x0, 0, x1, 0, [(236, 232, 226), (255, 254, 248), (232, 228, 222)])))
    text(c, 'RECEIPT', 110, 540, 0, OUT, 0)
    for i, a in enumerate(ROWS):
        yy = 180 + i * 150
        if i == sel:
            fill(c, RR(120, yy - 74, 840, 104, 20), (255, 226, 110))
        text(c, a, 60, 130, yy, OUT, 0, left=True)
        fx.base.stroke(c, P((130, yy + 34), (950, yy + 34)), 3, (190, 186, 200))
    c.restore()


def receipt1(c, t):
    u = t - w(15, 3)
    receipt_at(c, 480 - 620 * sm(0, 1.2, u))


def receipt2(c, t):
    u = t - w(15, 5)
    receipt_at(c, 200 - 640 * sm(-.1, .9, u), 0 if t < w(15, 7) else 3)


def seller(c, t):
    u = t - L(16)
    receipt_at(c, -700)
    grade(c, (20, 8, 50), 110)
    k = back(clamp((u - .12) / .16))
    c.save()
    c.translate(540, 760)
    c.rotate(-7)
    c.scale(1.8 - .8 * k, 1.8 - .8 * k)
    stroke(c, RR(-420, -170, 840, 340, 40), 22, (255, 60, 90))
    text(c, 'SOLD BY', 92, 0, -40, (255, 60, 90), 0)
    text(c, 'THE BOSS', 130, 0, 100, (255, 60, 90), 0)
    c.restore()


def mask_off(c, t):
    u = t - L(17)
    room_boss(c, 560 + 90 * sm(0, 1.4, u))
    grade(c, (30, 10, 70), 80)
    k = sm(.9, 1.5, u)
    actor(c, 1020, 0, 0, lambda: boss(c, t, 30, 150 * (1 - .1 * k), masked=True, hat=True, glow=1 - k), 1.0, GOLDK, CYANR)
    lines(c, t, 540, 620, 22, (255, 255, 255), 90 * sm(.4, 1.2, u), (620, 860))


def gran_a(c, t):
    u = t - L(18)
    cam(0, -330, 260 + 100 * sm(0, 1.3, u), 800, 1.8)
    bedroom(c, 3.0)
    rays = 0
    for i in range(12):
        an = i * .5236 + t * .3
        shaft(c, 540, 660, 540 + 1600 * math.cos(an), 660 + 1600 * math.sin(an), 20, 200, (255, 214, 150), 70)

    def me():
        boss(c, t, 34, 150, masked=False, wink=1.0 if .9 < u < 1.2 else 0)
        c.save()
        c.translate(330, -860)
        c.rotate(14)
        c.scale(.72, .72)
        c.translate(0, 620)
        mask(c, 0)
        c.restore()
    actor(c, 1000, 0, 90, me, 1.06, GOLDK, PINKR)
    spikes(c, L(18), t, 540, 620, 900, (255, 240, 170))


def gran_b(c, t):
    u = t - L(19)
    burst(c, t, (120, 40, 200), (150, 70, 230), 540, 760, 16, .3)
    c.save()
    c.translate(540, 1280)
    c.scale(1.6, 1.6)
    s1.purse(c)
    c.restore()
    r = random.Random(4)
    for i in range(80):
        k = (u * 1.5 + r.uniform(0, 1)) % 1
        sx, sy = r.uniform(-100, 1180), -100
        x = sx + (540 - sx) * k ** 1.6
        y = sy + (1240 - sy) * k
        coin(c, x, y, r.uniform(26, 58) * (1 - .5 * k), u * 8 + i)
    c.save()
    c.translate(540, 800)
    c.scale(1.25, 1.25)
    c.translate(0, 300)
    gran_head(c, 1.0 if u > 1 else 0, -1, False, 1.0, True)
    c.restore()


def alone(c, t):
    u = t - L(20)
    night(c, t, -420, 300)
    actor(c, 1000, 0, 0, lambda: nico(c, blink=False, mouth=.1, look=(0, 8), up=68, tilt=3), 1.0, ((150, 140, 255), 70, -1), None)
    a = pj(0, -400, 930)
    cookie(c, a[0], a[1], 70, 20, True)
    fx.motes(c, t, 16, 3, (200, 210, 255), 120)


def comment_shot(c, t):
    u = t - L(21)
    burst(c, t, (250, 170, 30), (255, 214, 80), 540, 900, 18, .4)
    k = back(clamp(u / .2))
    c.save()
    c.translate(540, 720)
    c.scale(k, k)
    c.rotate(-2)
    shaded(c, RR(-460, -200, 920, 400, 60), (250, 248, 255), 11, .4)
    text(c, 'YOU', 44, -390, -100, (120, 110, 160), 0, left=True)
    n = min(4, int((t - w(21, 1)) * 14)) if t > w(21, 1) else 0
    text(c, 'RICH'[:n] + ('|' if int(t * 6) % 2 else ''), 170, -390, 60, (255, 255, 255), 0, left=True, grad=YEL)
    c.restore()
    c.save()
    c.translate(540, 1880)
    c.scale(1.1, 1.1)
    nico(c, mouth=.7, up=140, look=(0, -8))
    c.restore()


def loop_shot(c, t):
    u = t - L(22)
    room_boss(c, 500 + 200 * sm(0, 1.2, u))
    actor(c, 1020, 0, 0, lambda: boss(c, t, 120, 8, masked=False, wink=1.0 if u > .9 else 0), 1.0, GOLDK, PINKR)
    rain(c, t, 16, 4, .8, 700)


WHITE = [(255, 255, 255), (255, 214, 60), (255, 72, 110)]
GOLDS = [(255, 200, 60), (255, 255, 255)]
# (start, shot, transition into it, its length, motion blur)
S = [(0.0, h_boss, None, 0, 0),
     (w(0, 6) - .05, h_nico, ST(GOLD), .24, 1),
     (w(0, 11) - .05, h_lose, GL(1), .16, 0),
     (L(1) - .06, wall, t_pix, .24, 1),
     (L(2) - .1, boss_talk, SP(1), .2, 0),
     (w(2, 3) - .05, timer, IN(540, 620), .2, 0),
     (L(3) - .05, nico_q, WH(1), .2, 0),
     (L(4) - .05, boss_close, t_zoom, .18, 0),
     (L(5) - .05, hats, t_tear, .3, 1),
     (w(6, 2) - .1, castle_shot, VW(-1), .24, 1),
     (w(6, 4) - .05, dragon1, WH(-1), .2, 1),
     (w(6, 6) - .05, dragon2, IN(600, 760), .2, 1),
     (L(7) - .05, friends, DG(WHITE), .26, 1),
     (L(8) - .05, sub_shot, t_rubber, .28, 0),
     (L(9) - .04, pile20, SL([(255, 200, 60), (40, 16, 100)]), .28, 0),
     (L(10) - .04, buy_server, SP(-1), .2, 0),
     (w(10, 6) - .05, parade, WH(1), .2, 1),
     (L(11) - .05, clock_shot, t_spinner, .28, 0),
     (w(11, 3) - .05, empty_shop, VW(1), .2, 0),
     (L(12) - .05, stand_shot, t_pix, .24, 0),
     (L(13) - .05, cookie_shot, t_zoom, .2, 0),
     (L(14) - .03, zero, t_cookie, .34, 1),
     (w(15, 3) - .1, receipt1, t_tear, .28, 0),
     (w(15, 5) - .05, receipt2, VW(-1), .16, 0),
     (L(16) - .03, seller, t_flash, .1, 0),
     (L(17) - .06, mask_off, GL(2), .16, 0),
     (L(18) - .06, gran_a, t_flash, .1, 0),
     (L(19) - .04, gran_b, DG([GOLD, (255, 255, 255), (150, 70, 230)]), .24, 1),
     (L(20) - .04, alone, t_spinner, .28, 0),
     (L(21) - .12, comment_shot, ST(GOLD), .28, 0),
     (L(22) - .06, loop_shot, t_cookie, .34, 0),
     (END - .1, h_boss, ST((255, 60, 110)), .18, 0)]

WALL = w(1, 3) - .02
IMPACTS = [(.02, 30), (w(0, 6), 26), (w(0, 11), 30), (WALL, 60), (w(2, 3), 18), (w(4, 4), 34), (L(5), 14), (w(6, 2), 20), (w(6, 4), 18), (w(6, 6), 34), (L(8) + .5, 22), (w(10, 5), 40), (L(12) + .4, 30),
           (L(14), 38), (L(16) + .12, 36), (L(18), 44), (L(21), 14)]
INK = [WALL, w(4, 4), L(18)]
BAL = [(0, 0), (w(0, 9), 0), (w(0, 9) + .2, 1000000000), (L(5), 1000000000), (L(6), 990000000), (L(7), 950000000), (L(9), 900000000), (w(10, 5), 900000000), (L(11) - .1, 1), (L(14), 1), (L(14) + .05, 0), (99, 0)]
HOURS = [(0, ''), (L(2), '24:00'), (L(5), 'HOUR 1'), (L(6), 'HOUR 6'), (L(7), 'HOUR 12'), (L(9), 'HOUR 20'), (L(10), 'HOUR 23'), (L(11), '0:59 LEFT'), (L(14), 'DONE'), (L(15), '')]


def bal(t):
    for (a, x), (b, y) in zip(BAL, BAL[1:]):
        if a <= t < b:
            return int(x + (y - x) * (t - a) / max(b - a, 1e-6))
    return 0


def hud(c, t):
    if t >= w(15, 3) - .1 or t < w(0, 9):
        return
    v = bal(t)
    s = f'{v:,}'
    c.save()
    c.translate(540, 240)
    p = RR(-370, -60, 740, 120, 50)
    fill(c, p, (22, 12, 56), 225)
    fx.base.stroke(c, p, 7, GOLD)
    coin(c, -300, 0, 42, t * 3)
    text(c, s, 74, 40, 27, (255, 255, 255), 0, grad=YEL if v > 1 else RED)
    c.restore()
    h = ''
    for a, x in HOURS:
        if t >= a:
            h = x
    if h:
        c.save()
        c.translate(540, 340)
        fill(c, RR(-170, -34, 340, 68, 30), (255, 60, 90) if 'LEFT' in h else (40, 26, 100))
        text(c, h, 44, 0, 16, (255, 255, 255), 0)
        c.restore()


EMPH = {'ceo': YEL, 'roblox': YEL, 'billion': YEL, 'robux': YEL, 'why': CYN, 'gold': YEL, 'limo': YEL, 'crashes': RED, 'wall': RED, 'spend': CYN, '24': RED, 'hours': RED, "don't": RED, 'lose': RED, 'account': RED, 'forever': RED,
        'hour': CYN, 'hat': PNK, 'castle': CYN, 'dragon': GRN, 'bigger': RED, 'friends': PNK, 'subscribe': RED, 'friend': YEL, '900': YEL, 'million': YEL, 'server': CYN, 'car': YEL, 'minute': RED, 'nothing': RED,
        'stand': BRN, 'cookie': BRN, 'zero': GRN, 'receipt': CYN, 'seller': RED, 'mask': YEL, 'sweetie': PNK, 'made': YEL, 'game': YEL, 'back': RED, 'me': PNK, 'comment': CYN, 'rich': YEL, 'tomorrow': PNK}
NOCAP = []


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
            nxt = ws[j][1] if j < len(ws) else b + .3
            out.append((word.strip(), a, min(nxt, b + .3), EMPH.get(key, WHT)))
            i = j
    return out


s2.S, s2.IMPACTS, s2.INK, s2.GLITCH, s2.END, s2.TL = S, IMPACTS, INK, [(.1, .28), (WALL + .1, WALL + .3)], END, TL
s2.CAPS, s2.hud = caps(), hud
base.scene = s2.scene
E.real_caption = s2.overlay
frame = s2.frame


def main():
    os.makedirs('chunks2', exist_ok=True)
    n = math.ceil(END * 60 / 300)
    for k in range(n):
        s2.chunk(k)
    with open('chunks2/list.txt', 'w') as f:
        for k in range(n):
            f.write(f"file 'c{k:02d}.mp4'\n")
    subprocess.check_call(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', 'chunks2/list.txt', '-c', 'copy', 'video.mp4'])


if __name__ == '__main__' and '--render' in sys.argv:
    main()
