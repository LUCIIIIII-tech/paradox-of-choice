# Short 003 thumbnail v2, "Rich vs Broke". Drawn at 2x, then reduced. Grandma stays hidden.
import math, random
import skia
from PIL import Image
import short
import fx
from short import coin, hat, cookie, nico, text, OUT, C, lin, rad, soft, stroke, fill, OV, PG, P

YEL = [(255, 252, 170), (255, 216, 54), (255, 130, 20)]
PNK = [(255, 214, 240), (255, 70, 150), (214, 20, 110)]
RAIN = [(255, 50, 90), (255, 140, 40), (255, 226, 60), (70, 226, 120), (50, 180, 255), (150, 90, 255)]


def word(c, s, size, x, y, grad=YEL, rot=0, k=1.0):
    c.save()
    c.translate(x, y)
    c.rotate(rot)
    text(c, s, size, 0, size * .1 * k, OUT, size * .34 * k)
    text(c, s, size, 0, 0, OUT, size * .22 * k)
    text(c, s, size, 0, 0, (255, 255, 255), 0, grad=grad)
    c.restore()


def rich_sky(c, w, h, cx, cy, R):
    c.drawRect(skia.Rect.MakeWH(w, h), skia.Paint(Shader=lin(0, 0, 0, h, [(40, 170, 255), (130, 220, 255), (255, 214, 240), (255, 236, 150)])))
    for i, col in enumerate(RAIN):
        stroke(c, OV(cx, cy, R - i * R * .075, R - i * R * .075), R * .08, col, 240)
    for x, y, s in ((.1, .16, 1.2), (.46, .34, .9)):
        for k in range(4):
            fill(c, OV(w * x + (k - 1.5) * 44 * s, h * y + (k % 2) * 8, 44 * s, 32 * s), (255, 255, 255), 245)
    r = random.Random(4)
    for i in range(26):
        x, y, s = r.uniform(0, w), r.uniform(0, h * .7), r.uniform(5, 13)
        fill(c, PG([(x, y - s * 2), (x + s * .4, y - s * .4), (x + s * 2, y), (x + s * .4, y + s * .4), (x, y + s * 2), (x - s * .4, y + s * .4), (x - s * 2, y), (x - s * .4, y - s * .4)]), (255, 255, 255))


def mountain(c, cx, base, half, height, n, seed=3, s=1.0):
    r = random.Random(seed)
    pts = sorted(((r.uniform(-1, 1), r.random()) for _ in range(n)), key=lambda p: -(1 - p[0] ** 2) * p[1])
    for k, v in pts:
        coin(c, cx + k * half, base - (1 - k * k) * v * height, r.uniform(30, 52) * s, r.uniform(0, 6))


def broke_sky(c, w, h, cx, cy):
    c.drawRect(skia.Rect.MakeWH(w, h), skia.Paint(Shader=rad(cx, cy, max(w, h) * .62, [(255, 80, 200), (150, 40, 240), (60, 30, 200), (20, 14, 110)], [0, .3, .65, 1])))
    r = random.Random(6)
    for i in range(46):
        x, y = r.uniform(0, w), r.uniform(0, h)
        fx.base.stroke(c, P((x, y), (x - 12, y + 66)), 6, (120, 220, 255), 200)


def tears(c, x, y, s):
    for sx in (-1, 1):
        p = skia.Path()
        p.moveTo(x + sx * 62 * s, y)
        p.quadTo(x + sx * 104 * s, y + 120 * s, x + sx * 96 * s, y + 250 * s)
        fx.base.stroke(c, p, 40 * s, OUT)
        fx.base.stroke(c, p, 26 * s, (90, 210, 255))
        fx.base.stroke(c, p, 8 * s, (235, 252, 255))


def crack(c, pts):
    p = P(*pts)
    fx.base.stroke(c, p, 46, OUT)
    fx.base.stroke(c, p, 28, (255, 255, 255))
    fx.base.stroke(c, p, 10, (255, 214, 60))


def rich_nico(c, x, y, s):
    c.save()
    c.translate(x, y)
    c.scale(s, s)
    nico(c, mouth=1, up=150, look=(0, 1))
    c.translate(0, -640)
    c.rotate(-6)
    hat(c, 0, 1.05)
    c.restore()


def broke_nico(c, x, y, s):
    c.save()
    c.translate(x, y)
    c.scale(s, s)
    nico(c, mouth=.85, up=22, look=(0, 1), tilt=4)
    c.restore()
    tears(c, x, y - 500 * s, s)


def wide():
    s = skia.Surface(2560, 1440)
    c = s.getCanvas()
    c.scale(2, 2)
    edge = [(860, -30), (790, 170), (850, 240), (730, 450), (790, 520), (640, 750)]
    c.save()
    c.clipPath(PG([(-10, -30)] + edge + [(-10, 750)]), skia.ClipOp.kIntersect, True)
    rich_sky(c, 1280, 720, 330, 760, 760)
    rich_nico(c, 350, 840, .92)
    mountain(c, 340, 790, 540, 240, 110)
    c.restore()
    c.save()
    c.clipPath(PG([(1290, -30)] + edge + [(1290, 750)]), skia.ClipOp.kIntersect, True)
    broke_sky(c, 1280, 720, 1000, 380)
    broke_nico(c, 1010, 880, 1.04)
    fx.glowdot(c, 1000, 620, 200, (255, 214, 130), 220)
    cookie(c, 1000, 622, 92, 18, True)
    c.restore()
    crack(c, edge)
    word(c, '1,000,000,000', 92, 380, 122, rot=-3)
    word(c, '0', 200, 1180, 180, PNK, 6, .42)
    return s, (1280, 720), 'thumbnail-youtube-v2.png'


def tall():
    s = skia.Surface(2160, 3840)
    c = s.getCanvas()
    c.scale(2, 2)
    edge = [(-30, 1130), (260, 1050), (330, 1120), (620, 980), (690, 1050), (1110, 900)]
    c.save()
    c.clipPath(PG([(-30, -30), (1110, -30)] + edge[::-1]), skia.ClipOp.kIntersect, True)
    rich_sky(c, 1080, 1920, 540, 1180, 1050)
    rich_nico(c, 540, 1230, 1.2)
    mountain(c, 540, 1180, 720, 280, 150, 3, 1.3)
    c.restore()
    c.save()
    c.clipPath(PG(edge + [(1110, 1950), (-30, 1950)]), skia.ClipOp.kIntersect, True)
    broke_sky(c, 1080, 1920, 620, 1420)
    broke_nico(c, 620, 2010, 1.2)
    fx.glowdot(c, 620, 1700, 230, (255, 214, 130), 220)
    cookie(c, 620, 1704, 110, 18, True)
    c.restore()
    crack(c, edge)
    word(c, '1,000,000,000', 132, 540, 340, rot=-3)
    word(c, '0', 300, 190, 1400, PNK, -6, .42)
    return s, (1080, 1920), 'thumbnail-shorts-v2.png'


if __name__ == '__main__':
    ims = []
    for f in (wide, tall):
        s, size, name = f()
        im = Image.fromarray(s.toarray(colorType=skia.kRGBA_8888_ColorType)).convert('RGB').resize(size, Image.LANCZOS)
        im.save(name, optimize=True)
        ims.append(im)
    sheet = Image.new('RGB', (2005, 720), (30, 30, 30))
    sheet.paste(ims[0], (0, 0))
    sheet.paste(ims[1].resize((405, 720), Image.LANCZOS), (1280, 0))
    sheet.paste(ims[0].resize((320, 180), Image.LANCZOS), (1685, 0))
    sheet.save('thumbchk.png')
