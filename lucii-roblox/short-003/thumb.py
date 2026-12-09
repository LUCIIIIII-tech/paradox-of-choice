# Thumbnails for Short 003: 1280x720 for YouTube, 1080x1920 as the Shorts cover. Drawn at 2x, then reduced.
import skia
from PIL import Image
import short
import s1
import fx
from short import coin, E, GOLD, rain, fountain, lit, C, lin, rad, mix, nico, boss, text, OUT, fx as _fx
from base import sh

YEL = [(255, 252, 170), (255, 216, 54), (255, 130, 20)]


def backdrop(c, w, h, cx, cy):
    c.drawRect(skia.Rect.MakeWH(w, h), skia.Paint(Shader=rad(cx, cy, max(w, h) * .8, [(255, 226, 110), (255, 130, 30), (190, 20, 70), (70, 8, 90)], [0, .3, .68, 1])))
    for i in range(20):
        an = i * .31416 + .1
        a, b = cx + 2400 * __import__('math').cos(an), cy + 2400 * __import__('math').sin(an)
        a2, b2 = cx + 2400 * __import__('math').cos(an + .13), cy + 2400 * __import__('math').sin(an + .13)
        c.drawPath(fx.PG([(cx, cy), (a, b), (a2, b2)]), skia.Paint(AntiAlias=True, Color=C((255, 240, 170), 46)))


def coins(c, w, h, n, seed, cx, cy, keep=()):
    import random, math
    r = random.Random(seed)
    for i in range(n):
        an = r.uniform(0, 6.283)
        d = r.uniform(.14, 1) * max(w, h) * .62
        s = r.uniform(.5, 1.5) * (.5 + d / (max(w, h) * .5)) * 30
        x, y = cx + math.cos(an) * d, cy + math.sin(an) * d * .8
        if any(math.hypot(x - a, y - b) < q + s for a, b, q in keep):
            continue
        coin(c, x, y, s, r.uniform(0, 6))


def word(c, s, size, x, y, grad=YEL, rot=0):
    c.save()
    c.translate(x, y)
    c.rotate(rot)
    text(c, s, size, 0, size * .1, OUT, size * .34)
    text(c, s, size, 0, 0, OUT, size * .22)
    text(c, s, size, 0, 0, (255, 255, 255), 0, grad=grad)
    c.restore()


def wide():
    s = skia.Surface(2560, 1440)
    c = s.getCanvas()
    c.scale(2, 2)
    backdrop(c, 1280, 720, 640, 250)
    coins(c, 1280, 720, 46, 3, 640, 280)
    c.save()
    c.translate(985, 925)
    c.scale(1.12, 1.12)
    boss(c, 0, 20, 108, glow=1)
    c.restore()
    fx.glowdot(c, 300, 310, 330, (255, 255, 220), 200)
    c.save()
    c.translate(300, 1010)
    c.scale(1.22, 1.22)
    nico(c, scared=0, mouth=1, up=150, look=(12, -6), tilt=-5)
    c.restore()
    coins(c, 1280, 720, 12, 8, 640, 470, ((300, 300, 270), (985, 330, 260)))
    word(c, '1 BILLION ROBUX', 118, 640, 668, rot=-2)
    return s, (1280, 720), 'thumbnail-youtube.png'


def tall():
    s = skia.Surface(2160, 3840)
    c = s.getCanvas()
    c.scale(2, 2)
    backdrop(c, 1080, 1920, 540, 760)
    coins(c, 1080, 1920, 70, 3, 540, 860)
    c.save()
    c.translate(740, 1090)
    c.scale(1.15, 1.15)
    boss(c, 0, 20, 108, glow=1)
    c.restore()
    c.save()
    c.translate(320, 1500)
    c.scale(1.4, 1.4)
    nico(c, scared=0, mouth=1, up=150, look=(12, -6), tilt=-5)
    c.restore()
    word(c, '1 BILLION', 176, 540, 1620, rot=-2)
    word(c, 'ROBUX', 176, 540, 1800, rot=-2)
    return s, (1080, 1920), 'thumbnail-shorts.png'


if __name__ == '__main__':
    for f in (wide, tall):
        s, size, name = f()
        Image.fromarray(s.toarray(colorType=skia.kRGBA_8888_ColorType)).convert('RGB').resize(size, Image.LANCZOS).save(name, optimize=True)
        print(name)
