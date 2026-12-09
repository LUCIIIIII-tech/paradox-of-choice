# Lucii Roblox Short 002: world building and cartoon effects. All art here is original to this channel.
import math, random
import skia
import base
import engine as E
import arena as A
from base import C, sh, mix, clamp, sm, back, lin, rad, RR, OV, PG, soft, stroke, star, text, W, H, OUT
from engine import shaded, flat
from arena import V, plane, neon, SCR, NEON

ATOP = skia.BlendMode.kSrcATop
BIG = skia.Rect.MakeLTRB(-4000, -4000, 4000, 4000)


def thin(w0):
    # Finer ink lines than Short 001, so forms read as lit volumes and not stickers.
    def f(c, p, w=9, col=OUT, a=255):
        base.stroke(c, p, w * w0, col, a)
    return f


E.stroke = thin(.72)
A.stroke = thin(.72)


def fill(c, path, col, a=255):
    c.drawPath(path, skia.Paint(AntiAlias=True, Color=C(col, a)))


def P(*p):
    q = skia.Path()
    q.moveTo(*p[0])
    for a in p[1:]:
        q.lineTo(*a)
    return q


def cam(x=0, y=-420, z=0, f=1100, ap=0):
    V.x, V.y, V.z, V.roll, V.f, V.ap = x, y, z, 0.0, f, ap


def pj(x, y, z):
    s = 900 / max(z - V.z, 40)
    return (540 + (x - V.x) * s, 960 + (y - V.y) * s)


def quad(c, pts, cols=None, col=None, a=255):
    q = [pj(*p) for p in pts]
    path = PG(q)
    if cols:
        ya = (q[0][1] + q[1][1]) / 2
        yb = (q[2][1] + q[3][1]) / 2
        xa = (q[0][0] + q[3][0]) / 2
        xb = (q[1][0] + q[2][0]) / 2
        if abs(ya - yb) >= abs(xa - xb):
            sd = lin(0, ya, 0, yb, cols)
        else:
            sd = lin(xa, 0, xb, 0, cols)
        c.drawPath(path, skia.Paint(AntiAlias=True, Shader=sd))
    else:
        fill(c, path, col, a)
    return path


def lit(c, fn, key=None, rim=None, ao=70):
    """Draw a character in its own layer, then let the scene's light fall on it."""
    c.saveLayer(None, None)
    fn()
    if key:
        col, a, side = key
        c.drawRect(BIG, skia.Paint(BlendMode=ATOP, Shader=lin(side * 240, -700, -side * 160, -100, [(col, a), (col, a * .5), (col, 0)], [0, .5, 1])))
    if rim:
        col, a, side = rim
        c.drawRect(BIG, skia.Paint(BlendMode=ATOP, Shader=lin(side * 190, 0, side * 90, 0, [(col, a), (col, 0)])))
    if ao:
        c.drawRect(BIG, skia.Paint(BlendMode=ATOP, Shader=lin(0, -330, 0, 10, [((14, 6, 50), 0), ((14, 6, 50), ao)])))
    c.restore()


def actor(c, z, x, y, fn, s=1.0, key=None, rim=None, flip=False, shadow=.7, ao=70, rot=0):
    def d():
        c.save()
        c.translate(x, y)
        if shadow:
            soft(c, 0, 10 - y * 0, 200 * s, 30 * s, (8, 2, 30), 190 * shadow, 18)
        c.rotate(rot)
        c.scale(-s if flip else s, s)
        lit(c, fn, key, rim, ao)
        c.restore()
    plane(c, z, d)


def glowdot(c, x, y, r, col, a=200):
    c.drawPath(OV(x, y, r, r), skia.Paint(AntiAlias=True, Shader=rad(x, y, r, [(col, a), (col, a * .32), (col, 0)], [0, .35, 1]), BlendMode=SCR))


def shaft(c, x0, y0, x1, y1, w0, w1, col, a):
    """Soft light beam from one point to another."""
    dx, dy = x1 - x0, y1 - y0
    n = math.hypot(dx, dy) or 1
    nx, ny = -dy / n, dx / n
    p = PG([(x0 + nx * w0, y0 + ny * w0), (x1 + nx * w1, y1 + ny * w1), (x1 - nx * w1, y1 - ny * w1), (x0 - nx * w0, y0 - ny * w0)])
    c.drawPath(p, skia.Paint(AntiAlias=True, Shader=lin(x0, y0, x1, y1, [(col, a), (col, 0)]), BlendMode=SCR, MaskFilter=skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 26)))


def motes(c, t, n, seed, col=(255, 240, 200), a=150, s=1.0):
    r = random.Random(seed)
    for i in range(n):
        x, y, d, ph = r.uniform(0, W), r.uniform(0, H), r.uniform(2, 7) * s, r.uniform(0, 6.28)
        x += math.sin(t * .7 + ph) * 34
        y = (y - t * 26 * (d / 4)) % H
        glowdot(c, x, y, d * 3.4, col, a * (.5 + .5 * math.sin(t * 1.6 + ph)))


def dust(c, t0, t, x, y, n=16, s=1.0, col=(255, 240, 220), seed=3):
    """Cartoon dust puffs that roll out from an impact."""
    u = t - t0
    if u < 0 or u > .8:
        return
    r = random.Random(seed)
    for i in range(n):
        an = r.uniform(math.pi, 2 * math.pi)
        sp = r.uniform(240, 760)
        e = 1 - (1 - u / .8) ** 3
        px, py = x + math.cos(an) * sp * e * s * 1.4, y + math.sin(an) * sp * .3 * e * s
        rr = r.uniform(26, 74) * s * (1 - u / .8) ** .6
        p = OV(px, py, rr, rr * .86)
        fill(c, p, col, 235 * (1 - u / .8))
        fill(c, OV(px - rr * .25, py - rr * .3, rr * .55, rr * .45), (255, 255, 255), 120 * (1 - u / .8))


def ring(c, t0, t, x, y, R, col=(255, 255, 255), w=26, dur=.34):
    u = (t - t0) / dur
    if 0 <= u <= 1:
        e = 1 - (1 - u) ** 3
        stroke(c, OV(x, y, R * e, R * e * .92), w * (1 - u) + 1, col, 235 * (1 - u))


def spikes(c, t0, t, x, y, R, col=(255, 240, 150), n=11, dur=.26, seed=2):
    """Hand-style impact star: tapered ink spikes, gone in a quarter second."""
    u = (t - t0) / dur
    if not 0 <= u <= 1:
        return
    r = random.Random(seed)
    for i in range(n):
        an = i * 6.2832 / n + r.uniform(-.16, .16)
        r0 = R * (.26 + .5 * u)
        r1 = R * r.uniform(.8, 1.25) * (.5 + .7 * u)
        w = R * .07 * (1 - u)
        ca, sa = math.cos(an), math.sin(an)
        p = PG([(x + r0 * ca - sa * w, y + r0 * sa + ca * w), (x + r1 * ca, y + r1 * sa), (x + r0 * ca + sa * w, y + r0 * sa - ca * w)])
        fill(c, p, col)
        base.stroke(c, p, 5, OUT)


def lines(c, t, cx, cy, n=40, col=(255, 255, 255), a=170, r0=(460, 780), seed=0):
    """Anime focus lines, redrawn at 15 fps as they would be on paper."""
    r = random.Random(int(t * 15) + seed)
    for i in range(n):
        an = r.uniform(0, 6.283)
        q0, q1 = r.uniform(*r0), r.uniform(1100, 1700)
        w = r.uniform(4, 16)
        ca, sa = math.cos(an), math.sin(an)
        fill(c, PG([(cx + q0 * ca, cy + q0 * sa), (cx + q1 * ca - sa * w, cy + q1 * sa + ca * w), (cx + q1 * ca + sa * w, cy + q1 * sa - ca * w)]), col, a)


def spinner(c, x, y, R, t, col=(255, 255, 255), n=9, dot=.15):
    for i in range(n):
        an = i * 6.2832 / n + int(t * 14) * 6.2832 / n
        k = i / n
        fill(c, OV(x + R * math.cos(an), y + R * math.sin(an), R * dot * (.5 + .7 * k), R * dot * (.5 + .7 * k)), col, 60 + 195 * k)


def blob_path(t, R, n=14, wob=.13, seed=1, sq=1.0):
    r = random.Random(seed)
    ph = [r.uniform(0, 6.28) for _ in range(n)]
    pts = []
    for i in range(n):
        an = i * 6.2832 / n
        k = 1 + wob * math.sin(t * 3.1 + ph[i]) + wob * .6 * math.sin(t * 5.3 + ph[(i + 3) % n])
        pts.append((R * k * math.cos(an), R * k * sq * math.sin(an)))
    p = skia.Path()
    m = ((pts[-1][0] + pts[0][0]) / 2, (pts[-1][1] + pts[0][1]) / 2)
    p.moveTo(*m)
    for i in range(n):
        a, b = pts[i], pts[(i + 1) % n]
        p.quadTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
    p.close()
    return p


def lag(c, t, R=300, eyes=1.0, grin=1.0):
    """The Lag: a soft plasma creature with loading rings for eyes."""
    r = random.Random(5)
    for i in range(16):
        an = i * .39 + t * (.5 + .05 * i)
        d = R * (1.16 + .22 * math.sin(t * 2 + i))
        s = R * r.uniform(.035, .075)
        p = RR(d * math.cos(an) - s, d * math.sin(an) - s, s * 2, s * 2, s * .5)
        fill(c, p, (255, 60, 150))
        c.drawPath(p, skia.Paint(AntiAlias=True, Color=C((255, 40, 120), 150), BlendMode=SCR, MaskFilter=skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 12)))
    soft(c, 0, 0, R * 1.14, R * 1.14, (255, 30, 120), 150, R * .2)
    for i in range(5):
        an = 2.2 + i * .42
        c.save()
        c.translate(R * .86 * math.cos(an), R * .86 * math.sin(an))
        c.rotate(math.degrees(an) - 90 + 10 * math.sin(t * 4 + i))
        p = skia.Path()
        L = R * (.62 + .1 * math.sin(t * 3 + i * 2))
        p.moveTo(-R * .17, 0)
        p.cubicTo(-R * .12, L * .5, R * .1 * math.sin(t * 3 + i), L * .7, 0, L)
        p.cubicTo(R * .14, L * .6, R * .13, L * .4, R * .17, 0)
        p.close()
        c.drawPath(p, skia.Paint(AntiAlias=True, Shader=lin(0, 0, 0, L, [(120, 12, 110), (255, 50, 150)])))
        base.stroke(c, p, 7, (40, 4, 50))
        c.restore()
    p = blob_path(t, R)
    c.save()
    c.clipPath(p, skia.ClipOp.kIntersect, True)
    c.drawPath(p, skia.Paint(AntiAlias=True, Shader=rad(-R * .25, -R * .35, R * 1.5, [(255, 90, 170), (176, 18, 130), (64, 8, 92)], [0, .5, 1])))
    soft(c, R * .5, R * .6, R * .8, R * .6, (20, 2, 50), 190, R * .25)
    soft(c, -R * .36, -R * .56, R * .36, R * .15, (255, 220, 240), 170, R * .08)
    for i in range(7):
        an = t * .8 + i * .9
        soft(c, R * .6 * math.cos(an), R * .6 * math.sin(an * 1.3), R * .1, R * .08, (255, 150, 220), 120, R * .05)
    c.restore()
    base.stroke(c, p, 9, (40, 4, 50))
    for sx in (-1, 1):
        ex, ey = sx * R * .36, -R * .14
        fill(c, OV(ex, ey, R * .25 * eyes, R * .25 * eyes), (20, 2, 44))
        spinner(c, ex, ey, R * .17 * eyes, t + sx * .1, (255, 255, 255), 9, .18)
    if grin:
        q = skia.Path()
        q.moveTo(-R * .4, R * .28)
        q.quadTo(0, R * (.28 + .42 * grin), R * .4, R * .28)
        q.quadTo(0, R * .4, -R * .4, R * .28)
        q.close()
        fill(c, q, (20, 2, 44))
        for i in range(5):
            x = -R * .25 + i * R * .125
            fill(c, PG([(x - R * .045, R * .34), (x + R * .045, R * .34), (x, R * .44)]), (255, 240, 250))


def mom(c, t=0.0, mouth=.6, blink=False, ladle=True, look=(0, 0), scared=0.0):
    """Lucii's mom: warm orange cardigan, apron, ginger bob. Same family face as Lucii."""
    CARD, APR, HAIRM, DRESS = (255, 150, 70), (250, 246, 255), (200, 92, 44), (56, 150, 240)
    for sx in (-1, 1):
        shaded(c, RR(sx * 48 - 34, -180, 68, 150, 24), (255, 204, 160), 8, .7)
        shaded(c, RR(sx * 48 - 50, -56, 104, 56, 24), (240, 70, 100), 8, .9)
        shaded(c, RR(sx * 48 - 54, -14, 114, 20, 9), (252, 252, 255), 6)
    sk = skia.Path()
    sk.moveTo(-104, -420)
    sk.lineTo(104, -420)
    sk.quadTo(150, -280, 168, -160)
    sk.quadTo(0, -118, -168, -160)
    sk.quadTo(-150, -280, -104, -420)
    sk.close()
    shaded(c, sk, DRESS, 9)
    for k in (-110, -54, 0, 54, 110):
        stroke(c, P((k * .55, -300), (k, -150)), 5, sh(DRESS, .7), 170)
    ap = RR(-84, -392, 168, 248, 40)
    shaded(c, ap, APR, 7, .4)
    stroke(c, RR(-54, -270, 108, 74, 20), 5, (214, 206, 236))
    A.stroke(c, P((-74, -392), (-92, -440)), 12, APR)
    A.stroke(c, P((74, -392), (92, -440)), 12, APR)
    base.heart(c, 0, -330, .62)
    for sx, ang in ((-1, 8), (1, -66)):
        c.save()
        c.translate(sx * 122, -400)
        c.rotate(ang)
        shaded(c, RR(-34, 0, 68, 170, 28), CARD)
        shaded(c, RR(-40, 150, 80, 24, 11), sh(CARD, .8), 7, .5)
        shaded(c, RR(-29, 164, 58, 52, 22), (255, 204, 160), 8, .8)
        if sx == 1 and ladle:
            c.translate(0, 196)
            c.rotate(-26)
            stroke(c, RR(-9, -150, 18, 180, 8), 7)
            shaded(c, RR(-9, -150, 18, 180, 8), (200, 214, 236), 0)
            shaded(c, OV(0, -176, 44, 34), (200, 214, 236), 8)
        c.restore()
    shaded(c, RR(-160, -640, 320, 300, 110), HAIRM)
    shaded(c, RR(-128, -646, 256, 232, 86), (255, 204, 160), 9, .5)
    c.save()
    c.translate(0, 13)
    E.face(c, look, scared, blink, mouth, 1.0, 0.0)
    c.restore()
    h = skia.Path()
    h.moveTo(-150, -520)
    h.cubicTo(-160, -720, 160, -720, 150, -520)
    h.cubicTo(130, -600, 60, -628, -30, -600)
    h.cubicTo(-80, -590, -120, -570, -150, -520)
    h.close()
    shaded(c, h, HAIRM)
    a = skia.Path()
    a.moveTo(-96, -610)
    a.quadTo(-10, -664, 84, -622)
    stroke(c, a, 13, (255, 176, 120), 200)
    stroke(c, RR(-140, -622, 40, 12, 6), 12, (255, 214, 60))


def dog(c, t=0.0, run=1.0, tongue=True, stretch=1.0):
    """Biscuit the corgi: a side-view run cycle, facing right."""
    COAT, CREAM = (246, 160, 74), (255, 240, 214)
    c.save()
    c.scale(stretch, 1 / max(.6, stretch ** .4))
    bob = abs(math.sin(t * 14)) * 14 * run
    c.translate(0, -bob)
    wag = 22 * math.sin(t * 22)
    c.save()
    c.translate(-190, -196)
    c.rotate(-40 + wag)
    shaded(c, OV(0, -44, 30, 58), COAT, 8)
    c.restore()
    for lx, ph in ((-140, 0), (-90, 2.2), (120, 3.1), (170, 5.2)):
        c.save()
        c.translate(lx, -104)
        c.rotate(30 * run * math.sin(t * 14 + ph))
        shaded(c, RR(-24, 0, 48, 96, 20), COAT if lx < 0 else CREAM, 7, .7)
        shaded(c, RR(-28, 76, 58, 28, 12), CREAM, 6)
        c.restore()
    body = RR(-210, -226, 410, 150, 72)
    shaded(c, body, COAT, 9)
    c.save()
    c.clipPath(body, skia.ClipOp.kIntersect, True)
    fill(c, OV(10, -60, 240, 70), CREAM)
    soft(c, 10, -226, 200, 30, (255, 214, 150), 150, 16)
    c.restore()
    c.save()
    c.translate(200, -220)
    c.rotate(-6 + 4 * math.sin(t * 14))
    for ex, er in ((-54, -14), (46, 10)):
        c.save()
        c.translate(ex, -112)
        c.rotate(er)
        e = PG([(-40, 10), (0, -92), (40, 10)])
        shaded(c, e, COAT, 8)
        fill(c, PG([(-20, 4), (0, -56), (20, 4)]), (255, 170, 160))
        c.restore()
    shaded(c, RR(-100, -120, 210, 180, 80), COAT, 9)
    fill(c, OV(40, 18, 76, 44), CREAM)
    shaded(c, RR(40, -30, 130, 80, 38), CREAM, 8, .6)
    fill(c, OV(158, -18, 24, 18), OUT)
    fill(c, OV(152, -24, 8, 5), (255, 255, 255))
    fill(c, OV(26, -46, 18, 23), OUT)
    fill(c, OV(32, -54, 7, 8), (255, 255, 255))
    stroke(c, P((70, 28), (120, 34), (160, 18)), 6)
    if tongue:
        shaded(c, RR(96, 26, 42, 58, 18), (255, 110, 130), 6)
    c.restore()
    shaded(c, RR(118, -196, 120, 30, 12), (56, 120, 255), 6)
    fill(c, OV(182, -158, 17, 17), (255, 214, 60))
    stroke(c, OV(182, -158, 17, 17), 5)
    c.restore()


def bus(c, t=0.0):
    """Side-view city bus, about 1200 wide."""
    Y, D = (255, 190, 40), (46, 56, 90)
    for x in (-360, 340):
        fill(c, OV(x, -10, 120, 18), (8, 2, 30), 120)
    body = RR(-600, -560, 1200, 460, 74)
    shaded(c, body, Y, 10, .9)
    c.save()
    c.clipPath(body, skia.ClipOp.kIntersect, True)
    fill(c, RR(-620, -250, 1240, 50, 0), (240, 80, 90))
    fill(c, RR(-620, -196, 1240, 16, 0), (255, 255, 255), 200)
    soft(c, 0, -130, 700, 60, (150, 70, 10), 130, 30)
    c.restore()
    for i in range(6):
        x = -540 + i * 172
        w = RR(x, -500, 150, 190, 24)
        c.drawPath(w, skia.Paint(AntiAlias=True, Shader=lin(x, -500, x + 150, -310, [(190, 240, 255), (90, 170, 240), (50, 90, 200)])))
        fill(c, PG([(x + 22, -310), (x + 58, -310), (x + 120, -500), (x + 84, -500)]), (255, 255, 255), 90)
        stroke(c, w, 8)
    shaded(c, RR(500, -470, 86, 360, 20), D, 8, .5)
    for x in (-360, 340):
        shaded(c, OV(x, -100, 104, 104), (40, 36, 60), 10, .5)
        shaded(c, OV(x, -100, 54, 54), (220, 224, 240), 7)
        for k in range(5):
            an = k * 1.256 + t * 12
            fill(c, OV(x + 32 * math.cos(an), -100 + 32 * math.sin(an), 7, 7), (90, 90, 120))
    shaded(c, RR(560, -230, 44, 60, 16), (255, 248, 190), 6)
    text(c, '42', 70, -440, -210, (255, 255, 255), 0)


# ---------- environments ----------

def monitor(c, x, y, w, h, fn, t, glow=(90, 180, 255)):
    soft(c, x, y, w * .9, h * .9, glow, 120, 90)
    shaded(c, RR(x - 70, y + h / 2 - 6, 140, 110, 12), (40, 36, 70), 6, .5)
    shaded(c, RR(x - 150, y + h / 2 + 92, 300, 30, 13), (56, 50, 92), 6, .6)
    shaded(c, RR(x - w / 2 - 22, y - h / 2 - 22, w + 44, h + 44, 30), (30, 26, 56), 8, .5)
    s = RR(x - w / 2, y - h / 2, w, h, 12)
    c.save()
    c.clipPath(s, skia.ClipOp.kIntersect, True)
    c.translate(x, y)
    fn(c, w, h)
    c.restore()
    fill(c, PG([(x - w * .32, y + h / 2), (x - w * .14, y + h / 2), (x + w * .1, y - h / 2), (x - w * .08, y - h / 2)]), (255, 255, 255), 22)


def mini_game(t, red=0.0):
    def f(c, w, h):
        c.drawRect(skia.Rect.MakeXYWH(-w / 2, -h / 2, w, h), skia.Paint(Shader=lin(0, -h / 2, 0, h / 2, [(70, 30, 170), (240, 80, 170), (255, 180, 80)])))
        fill(c, OV(w * .26, -h * .1, 56, 56), (255, 240, 170))
        for i, (px, py, pw, col) in enumerate(((-.42, .36, .3, (40, 220, 190)), (-.04, .22, .2, (255, 214, 60)), (.3, .08, .2, (255, 90, 140)))):
            shaded(c, RR(px * w, py * h, pw * w, 26, 10), col, 4)
        c.save()
        c.translate(-w * .17, h * .1 - 16 * math.sin(t * 2))
        c.scale(.12, .12)
        E.lucii(c, walk=0)
        c.restore()
        text(c, 'LEVEL 999', 46, 0, -h * .3, (255, 255, 255), 8)
        if red:
            c.drawRect(skia.Rect.MakeXYWH(-w / 2, -h / 2, w, h), skia.Paint(Color=C((230, 20, 90), 190 * red)))
    return f


def bedroom(c, t, red=0.0, screen=None):
    """Night bedroom with LED strip and the gaming desk on the back wall."""
    X0, X1, TOP, FAR, n = -1500, 1500, -1560, 2500, V.z + 60
    wall = mix((58, 46, 150), (120, 20, 80), red)
    quad(c, [(X0, TOP, FAR), (X1, TOP, FAR), (X1, 0, FAR), (X0, 0, FAR)], cols=[sh(wall, 1.1), sh(wall, .78)])
    quad(c, [(X0, TOP, n), (X0, TOP, FAR), (X0, 0, FAR), (X0, 0, n)], cols=[sh(wall, .5), sh(wall, .95)])
    quad(c, [(X1, TOP, FAR), (X1, TOP, n), (X1, 0, n), (X1, 0, FAR)], cols=[sh(wall, .95), sh(wall, .5)])
    quad(c, [(X0, TOP, n), (X1, TOP, n), (X1, TOP, FAR), (X0, TOP, FAR)], cols=[sh(wall, .3), sh(wall, .62)])
    fl = mix((96, 58, 120), (120, 30, 70), red)
    quad(c, [(X0, 0, FAR), (X1, 0, FAR), (X1, 0, n), (X0, 0, n)], cols=[sh(fl, 1.1), sh(fl, .5)])
    for i in range(-9, 10):
        a, b = pj(i * 170, 0, FAR), pj(i * 170, 0, n)
        c.drawPath(P(a, b), skia.Paint(AntiAlias=True, Style=skia.Paint.kStroke_Style, StrokeWidth=3, Color=C(sh(fl, .55), 170)))
    led = (255, 40, 140) if red else (60, 226, 255)
    led2 = (255, 90, 60) if red else (255, 60, 200)
    for pts, col in (((pj(X0, TOP, FAR), pj(X1, TOP, FAR)), led2), ((pj(X0, TOP, FAR), pj(X0, TOP, n)), led), ((pj(X1, TOP, FAR), pj(X1, TOP, n)), led)):
        neon(c, P(*pts), col, 9)

    def wallstuff():
        # shelf with little trophies, framed drawings, window
        shaded(c, RR(-1320, -1080, 620, 26, 8), (150, 100, 200), 5, .6)
        for i, col in enumerate(((255, 214, 60), (60, 226, 255), (255, 110, 170))):
            shaded(c, RR(-1270 + i * 190, -1190, 90, 110, 22), col, 5)
        for x, y, w, h, col in ((640, -1240, 300, 400, (255, 110, 170)), (1000, -1120, 240, 280, (60, 200, 255))):
            shaded(c, RR(x, y, w, h, 12), (40, 30, 80), 5, .4)
            c.drawPath(RR(x + 16, y + 16, w - 32, h - 32, 6), skia.Paint(AntiAlias=True, Shader=lin(x, y, x, y + h, [sh(col, 1.2), sh(col, .6)])))
            star(c, x + w / 2, y + h / 2, w * .24)
        win = RR(-640, -1320, 440, 520, 20)
        c.drawPath(win, skia.Paint(AntiAlias=True, Shader=lin(0, -1320, 0, -800, [(16, 16, 70), (70, 40, 150), (255, 110, 150)])))
        c.save()
        c.clipPath(win, skia.ClipOp.kIntersect, True)
        fill(c, OV(-340, -1190, 56, 56), (255, 246, 210))
        fill(c, OV(-316, -1204, 50, 50), (26, 22, 86))
        r = random.Random(4)
        for i in range(26):
            fill(c, OV(r.uniform(-640, -200), r.uniform(-1320, -990), 3, 3), (255, 255, 255), 220)
        for i in range(9):
            x, h = -650 + i * 56, r.uniform(70, 200)
            fill(c, RR(x, -800 - h, 54, h, 4), (30, 20, 80))
            for k in range(4):
                fill(c, RR(x + 12, -790 - h + k * 40, 12, 18, 2), (255, 214, 110), 220)
        c.restore()
        stroke(c, win, 18, (150, 120, 220))
        stroke(c, P((-420, -1320), (-420, -800)), 9, (150, 120, 220))
        stroke(c, P((-640, -1060), (-200, -1060)), 9, (150, 120, 220))
    plane(c, FAR - 4, wallstuff)

    def desk():
        shaded(c, RR(-900, -460, 1800, 46, 14), (120, 80, 190), 7, .7)
        for x in (-840, 790):
            shaded(c, RR(x, -420, 50, 420, 12), (80, 54, 150), 6, .5)
        shaded(c, RR(560, -780, 170, 320, 22), (34, 30, 64), 6, .5)
        for i in range(3):
            neon(c, OV(645, -720 + i * 84, 40, 40), NEON[i], 5)
        for i in range(2):
            shaded(c, RR(-760, -640 + i * 40, 140, 180 - i * 40, 16), (60, 50, 110), 5, .4)
        monitor(c, -40, -800, 900, 520, screen or mini_game(t, red), t, (255, 40, 120) if red else (100, 190, 255))
        shaded(c, RR(-360, -500, 560, 40, 12), (40, 36, 74), 5, .5)
        for i in range(14):
            fill(c, RR(-342 + i * 38, -494, 30, 10, 3), NEON[i % 5], 230)
        soft(c, -40, -600, 620, 120, (255, 40, 120) if red else (100, 190, 255), 70, 60)
    plane(c, 2020, desk)
    # the monitor's light pooling on the floor
    p0 = pj(-40, 0, 2020)
    soft(c, p0[0], p0[1] + 30, 620 * 900 / max(2020 - V.z, 60), 80, (255, 40, 120) if red else (100, 190, 255), 80, 50)


def hall(c, t, red=0.0, far=3800):
    """Warm family hallway leading to the front door."""
    X0, X1, TOP, n = -560, 560, -1320, V.z + 60
    wall = mix((255, 222, 170), (255, 150, 140), red)
    wain = mix((40, 160, 160), (190, 60, 110), red)
    quad(c, [(X0, TOP, far), (X1, TOP, far), (X1, 0, far), (X0, 0, far)], cols=[sh(wall, 1.02), sh(wall, .86)])
    for s, xx in ((1, X0), (-1, X1)):
        a = [(xx, TOP, n), (xx, TOP, far), (xx, -420, far), (xx, -420, n)] if s == 1 else [(xx, TOP, far), (xx, TOP, n), (xx, -420, n), (xx, -420, far)]
        quad(c, a, cols=[sh(wall, .62), sh(wall, 1.0)] if s == 1 else [sh(wall, 1.0), sh(wall, .62)])
        b = [(xx, -420, n), (xx, -420, far), (xx, 0, far), (xx, 0, n)] if s == 1 else [(xx, -420, far), (xx, -420, n), (xx, 0, n), (xx, 0, far)]
        quad(c, b, cols=[sh(wain, .55), sh(wain, 1.0)] if s == 1 else [sh(wain, 1.0), sh(wain, .55)])
        for z in range(600, far, 420):
            if z > V.z + 70:
                q = [pj(xx, -380, z), pj(xx, -380, z + 300), pj(xx, -50, z + 300), pj(xx, -50, z)]
                stroke(c, PG(q), 5, sh(wain, .66), 220)
        c.drawPath(P(pj(xx, -420, n), pj(xx, -420, far)), skia.Paint(AntiAlias=True, Style=skia.Paint.kStroke_Style, StrokeWidth=9, Color=C((255, 250, 235))))
    quad(c, [(X0, TOP, n), (X1, TOP, n), (X1, TOP, far), (X0, TOP, far)], cols=[(250, 230, 200), (255, 244, 220)])
    fl = (184, 110, 66)
    quad(c, [(X0, 0, far), (X1, 0, far), (X1, 0, n), (X0, 0, n)], cols=[sh(fl, 1.14), sh(fl, .7)])
    for i in range(-3, 4):
        c.drawPath(P(pj(i * 160, 0, far), pj(i * 160, 0, n)), skia.Paint(AntiAlias=True, Style=skia.Paint.kStroke_Style, StrokeWidth=3, Color=C(sh(fl, .6), 180)))
    quad(c, [(-270, -1, far - 300), (270, -1, far - 300), (270, -1, n), (-270, -1, n)], cols=[(240, 60, 110), (170, 30, 90)])
    for z in range(400, far - 300, 300):
        if z > V.z + 70:
            quad(c, [(-210, -2, z + 150), (210, -2, z + 150), (210, -2, z), (-210, -2, z)], col=(255, 214, 110), a=210)
    # frames on the walls
    for i, z in enumerate(range(700, far - 200, 620)):
        for xx, s in ((X0 + 1, 1), (X1 - 1, -1)):
            if z > V.z + 80:
                col = E.PAL[(i * 2 + (s > 0)) % 7]
                q = [pj(xx, -980, z), pj(xx, -980, z + 300), pj(xx, -620, z + 300), pj(xx, -620, z)]
                fill(c, PG(q), (120, 76, 46))
                base.stroke(c, PG(q), 6, OUT)
                k = [pj(xx, -940, z + 30), pj(xx, -940, z + 270), pj(xx, -660, z + 270), pj(xx, -660, z + 30)]
                c.drawPath(PG(k), skia.Paint(AntiAlias=True, Shader=lin(k[0][0], k[0][1], k[2][0], k[2][1], [sh(col, 1.25), sh(col, .7)])))
    # ceiling lamps and the pools of light they drop
    for z in range(900, far, 900):
        if z > V.z + 90:
            a = pj(0, TOP + 16, z)
            s = 900 / (z - V.z)
            shaft(c, a[0], a[1], pj(0, 0, z)[0], pj(0, 0, z)[1], 40 * s, 420 * s, (255, 236, 190), 60)
            fill(c, OV(a[0], a[1], 90 * s, 24 * s), (255, 255, 236))
            glowdot(c, a[0], a[1], 300 * s, (255, 226, 160), 200)

    def door():
        shaded(c, RR(-250, -1020, 500, 1020, 16), (210, 70, 70), 8, .6)
        for x, y, w, h in ((-190, -950, 160, 340), (30, -950, 160, 340), (-190, -520, 160, 400), (30, -520, 160, 400)):
            stroke(c, RR(x, y, w, h, 10), 7, (140, 40, 50))
        shaded(c, OV(190, -480, 26, 26), (255, 214, 60), 6)
        win = RR(-110, -1000, 220, 0, 0)
        del win
    plane(c, far - 2, door)


def kitchen(c, t, red=0.0):
    X0, X1, TOP, FAR, n = -1500, 1500, -1500, 2600, V.z + 60
    wall = mix((255, 200, 130), (255, 90, 130), red)
    quad(c, [(X0, TOP, FAR), (X1, TOP, FAR), (X1, 0, FAR), (X0, 0, FAR)], cols=[sh(wall, 1.02), sh(wall, .86)])
    quad(c, [(X0, TOP, n), (X0, TOP, FAR), (X0, 0, FAR), (X0, 0, n)], cols=[sh(wall, .5), sh(wall, .92)])
    quad(c, [(X1, TOP, FAR), (X1, TOP, n), (X1, 0, n), (X1, 0, FAR)], cols=[sh(wall, .92), sh(wall, .5)])
    quad(c, [(X0, TOP, n), (X1, TOP, n), (X1, TOP, FAR), (X0, TOP, FAR)], cols=[(180, 120, 90), (240, 190, 140)])
    quad(c, [(X0, 0, FAR), (X1, 0, FAR), (X1, 0, n), (X0, 0, n)], cols=[(244, 226, 196), (150, 120, 120)])
    for i in range(9):
        z0, z1 = FAR - i * 300, FAR - (i + 1) * 300
        if z1 < V.z + 70:
            break
        for k in range(-5, 5):
            if (i + k) % 2 == 0:
                quad(c, [(k * 300, 0, z0), (k * 300 + 300, 0, z0), (k * 300 + 300, 0, z1), (k * 300, 0, z1)], col=(70, 170, 170), a=130)

    def back():
        r = random.Random(3)
        for y in range(-860, -420, 62):
            for x in range(-1500, 1500, 62):
                fill(c, RR(x + 2, y + 2, 58, 58, 8), mix((226, 250, 244), (120, 220, 214), r.random() * .5))
        for x, w in ((-1460, 620), (-790, 560), (640, 820)):
            shaded(c, RR(x, -1380, w, 500, 18), (40, 170, 170), 7, .7)
            for k in range(2):
                ww = w / 2 - 20
                stroke(c, RR(x + 12 + k * (ww + 16), -1362, ww, 462, 12), 5, (24, 120, 130))
                shaded(c, OV(x + (ww + 8) * (k + 1) - (6 if k == 0 else ww), -930, 12, 12), (255, 214, 60), 4)
        win = RR(-200, -1340, 760, 480, 24)
        c.drawPath(win, skia.Paint(AntiAlias=True, Shader=lin(0, -1340, 0, -860, [(84, 70, 200), (255, 120, 140), (255, 200, 120)])))
        stroke(c, win, 18, (255, 250, 236))
        stroke(c, P((180, -1340), (180, -860)), 9, (255, 250, 236))
        shaded(c, RR(-1500, -440, 3000, 440, 8), (40, 150, 150), 7, .6)
        shaded(c, RR(-1520, -470, 3040, 42, 12), (250, 240, 226), 6, .7)
        shaded(c, RR(-460, -420, 460, 420, 14), (70, 74, 110), 7, .6)
        ov = RR(-420, -310, 380, 220, 16)
        c.drawPath(ov, skia.Paint(AntiAlias=True, Shader=rad(-230, -200, 260, [(255, 180, 70), (150, 50, 30)])))
        stroke(c, ov, 8)
        shaded(c, RR(-400, -370, 340, 22, 10), (220, 224, 240), 5)
        for k in range(4):
            shaded(c, OV(-390 + k * 110, -402, 16, 16), (255, 90, 110), 4)
    plane(c, FAR - 4, back)
    for x, z in ((-520, 1500), (520, 1500)):
        a = pj(x, TOP, z)
        b = pj(x, -930, z)
        s = 900 / max(z - V.z, 60)
        c.drawPath(P(a, b), skia.Paint(AntiAlias=True, Style=skia.Paint.kStroke_Style, StrokeWidth=7 * s, Color=C(OUT)))
        p = skia.Path()
        p.moveTo(b[0] - 130 * s, b[1] + 110 * s)
        p.quadTo(b[0], b[1] - 130 * s, b[0] + 130 * s, b[1] + 110 * s)
        p.close()
        shaded(c, p, (255, 120, 90), int(7 * s), .9)
        shaft(c, b[0], b[1] + 100 * s, b[0], b[1] + 1000 * s, 120 * s, 560 * s, (255, 226, 170), 80)
        glowdot(c, b[0], b[1] + 110 * s, 260 * s, (255, 230, 170), 240)


def slab(c, x, y, z, w, d, col, stripe=None, h=90):
    """A chunky rounded obby platform in true perspective."""
    a, b = (x - w / 2, y, z + d), (x + w / 2, y, z + d)
    e, f = (x + w / 2, y, z), (x - w / 2, y, z)
    pa, pb, pe, pf = pj(*a), pj(*b), pj(*e), pj(*f)
    s = 900 / max(z - V.z, 60)
    hh = h * s
    # underside glow, then the side faces and the top
    if pf[0] > 540:
        fill(c, PG([pa, pf, (pf[0], pf[1] + hh), (pa[0], pa[1] + hh * .7)]), sh(col, .42))
    if pe[0] < 540:
        fill(c, PG([pb, pe, (pe[0], pe[1] + hh), (pb[0], pb[1] + hh * .7)]), sh(col, .42))
    front = RR(pf[0], pf[1], pe[0] - pf[0], hh, min(hh * .4, 30))
    c.drawPath(front, skia.Paint(AntiAlias=True, Shader=lin(0, pf[1], 0, pf[1] + hh, [sh(col, .95), sh(col, .5)])))
    top = PG([pa, pb, pe, pf])
    c.drawPath(top, skia.Paint(AntiAlias=True, Shader=lin(0, pa[1], 0, pf[1], [sh(col, 1.3), sh(col, 1.06)])))
    if stripe:
        n = 6
        for i in range(n):
            if i % 2 == 0:
                k0, k1 = i / n, (i + 1) / n
                q = [(x - w / 2 + w * k0, y, z + d), (x - w / 2 + w * k1, y, z + d), (x - w / 2 + w * k1, y, z), (x - w / 2 + w * k0, y, z)]
                quad(c, q, col=stripe, a=210)
    stroke(c, top, max(2, 7 * s), (255, 255, 255), 130)
    base.stroke(c, front, max(2, 6 * s), OUT, 210)


def portal(c, t, R=520):
    for i in range(3):
        soft(c, 0, 0, R * (1.4 - i * .16), R * (1.4 - i * .16), NEON[i], 70, 80)
    d = OV(0, 0, R, R)
    c.save()
    c.clipPath(d, skia.ClipOp.kIntersect, True)
    c.drawPath(d, skia.Paint(AntiAlias=True, Shader=rad(0, 0, R, [(255, 255, 255), (120, 240, 255), (70, 90, 255), (180, 40, 230)], [0, .25, .6, 1])))
    for i in range(7):
        an = t * 2 + i * .9
        p = skia.Path()
        p.moveTo(0, 0)
        p.quadTo(R * .6 * math.cos(an + .9), R * .6 * math.sin(an + .9), R * math.cos(an), R * math.sin(an))
        stroke(c, p, 20, (255, 255, 255), 80)
    c.restore()
    neon(c, d, NEON[1], 24)
    neon(c, OV(0, 0, R + 40, R + 40), NEON[0], 12)


def obby(c, t, sign=True, sunk=0.0, finish=True):
    """Level 999: a sky course at sunset above a lava sea."""
    c.drawRect(BIG, skia.Paint(Shader=lin(0, -260, 0, 1880, [(20, 10, 96), (96, 30, 190), (240, 70, 170), (255, 150, 80), (255, 216, 110)], [0, .3, .58, .78, 1])))
    r = random.Random(9)
    for i in range(60):
        fill(c, OV(r.uniform(-40, 1120), r.uniform(-60, 620), r.uniform(1.5, 4), r.uniform(1.5, 4)), (255, 255, 255), r.uniform(120, 240))
    sp = pj(800, -1500, 16000)
    glowdot(c, sp[0], sp[1], 700, (255, 200, 120), 230)
    fill(c, OV(sp[0], sp[1], 120, 120), (255, 240, 190))

    def far():
        rr = random.Random(5)
        for i in range(9):
            x, y, s = -6000 + i * 1500 + rr.uniform(-300, 300), rr.uniform(-1600, 300), rr.uniform(.8, 1.6)
            q = skia.Path()
            q.moveTo(x - 560 * s, y)
            q.cubicTo(x - 500 * s, y - 180 * s, x + 500 * s, y - 180 * s, x + 560 * s, y)
            q.cubicTo(x + 300 * s, y + 340 * s, x + 90 * s, y + 800 * s, x, y + 900 * s)
            q.cubicTo(x - 110 * s, y + 760 * s, x - 330 * s, y + 340 * s, x - 560 * s, y)
            q.close()
            c.drawPath(q, skia.Paint(AntiAlias=True, Shader=lin(0, y - 180 * s, 0, y + 900 * s, [(150, 70, 190), (240, 90, 150, ) if False else (230, 90, 150)])))
    plane(c, 11000, far)

    def cl(seed, n, spread, a):
        def f():
            rr = random.Random(seed)
            for i in range(n):
                x, y, s = rr.uniform(-spread, spread) + t * 30, rr.uniform(-1500, 700), rr.uniform(1.4, 3.2)
                for k in range(5):
                    soft(c, x + (k - 2) * 150 * s, y + rr.uniform(-20, 20) * s, 170 * s, 90 * s, (255, 214, 220), a, 40)
                    soft(c, x + (k - 2) * 150 * s, y - 34 * s, 120 * s, 50 * s, (255, 250, 245), a, 26)
        return f
    plane(c, 8500, cl(2, 9, 6000, 150))
    # lava sea
    n = V.z + 120
    quad(c, [(-9000, 1500, 12000), (9000, 1500, 12000), (9000, 1500, n), (-9000, 1500, n)], cols=[(255, 170, 60), (255, 40, 60)])
    rr = random.Random(7)
    for i in range(40):
        z = rr.uniform(V.z + 400, 9000)
        p = pj(rr.uniform(-5000, 5000) + 40 * math.sin(t + i), 1500, z)
        s = 900 / (z - V.z)
        fill(c, OV(p[0], p[1], 300 * s, 40 * s), (255, 240, 150), 170)
    if sign:
        def sg():
            shaded(c, RR(-760, -2440, 1520, 500, 70), (30, 16, 90), 12, .4)
            neon(c, RR(-720, -2400, 1440, 420, 50), NEON[0], 14)
            base.text(c, 'LEVEL 999', 216, 0, -2110, (255, 255, 255), 16, grad=A.YEL)
            for x in (-520, 520):
                shaded(c, RR(x - 26, -1940, 52, 1900, 16), (60, 40, 140), 7, .5)
        plane(c, 7200, sg)
    if finish:
        plane(c, 6800, lambda: (c.save(), c.translate(0, -560), portal(c, t), c.restore()))
    cols = [(40, 220, 190), (255, 196, 40), (255, 90, 140), (90, 130, 255), (180, 90, 255), (255, 130, 60)]
    plats = [(0, 0, 6050, 1100, 760), (-620, 40, 5200, 760, 520), (560, -60, 4300, 720, 520), (-460, 60, 3350, 760, 520), (420, 0, 2300, 760, 560), (-40, sunk, 1050, 900, 640)]
    for i, (x, y, z, w, d) in enumerate(plats):
        if z + d < V.z + 60:
            continue
        if z < V.z + 80:
            continue
        slab(c, x, y + 8 * math.sin(t * 1.5 + i), z, w, d, cols[i], sh(cols[i], 1.26), 120)
    # sweeping spike bar over the third jump
    def bar():
        c.save()
        c.translate(420, -240)
        c.rotate(t * 70)
        shaded(c, RR(-560, -30, 1120, 60, 26), (255, 60, 90), 7)
        for sx in (-1, 1):
            shaded(c, OV(sx * 560, 0, 70, 70), (255, 214, 60), 7)
        c.restore()
    plane(c, 4460, bar)


def lens(c, x, y, a=255):
    glowdot(c, x, y, 420, (255, 200, 150), a * .7)
    for k, (d, r, col) in enumerate(((.5, 60, (255, 120, 170)), (.9, 34, (120, 220, 255)), (1.4, 90, (255, 214, 120)))):
        px, py = x + (540 - x) * d, y + (960 - y) * d
        fill(c, OV(px, py, r, r), col, a * .1)
        stroke(c, OV(px, py, r, r), 3, col, a * .2)
