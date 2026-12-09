# Style test: Nico on a rounded-box Roblox body with smooth shading, beside his current body.
import skia, math
from PIL import Image
import short
from base import C, RR, OV, sh, soft, stroke
from engine import shaded
from short import nico, E
from cast import NICO, fill, phones

SK, HD, PT, HR = NICO['SKIN'], NICO['HOOD'], NICO['PANT'], NICO['HAIR']


def limb(c, x, y, w, h, ang, col, end, endh):
    c.save()
    c.translate(x, y)
    c.rotate(ang)
    shaded(c, RR(-w / 2, 0, w, h, 26), col, 8)
    shaded(c, RR(-w / 2 - 2, h - endh, w + 4, endh + 8, 24), end, 8, .8)
    c.restore()


def boxy(c, armL=4, armR=-4, mouth='smile'):
    soft(c, 0, 8, 190, 24, (20, 8, 50), 110, 14)
    limb(c, -56, -300, 104, 300, 2, PT, (255, 92, 124), 54)
    limb(c, 56, -300, 104, 300, -2, PT, (255, 92, 124), 54)
    limb(c, -172, -560, 104, 280, armL, HD, SK, 66)
    limb(c, 172, -560, 104, 280, armR, HD, SK, 66)
    shaded(c, RR(-120, -570, 240, 290, 30), HD, 9)
    shaded(c, RR(-74, -400, 148, 96, 22), sh(HD, .88), 6, .4)
    for sx, ln in ((-1, 54), (1, 42)):
        stroke(c, skia.Path().moveTo(sx * 20, -566).lineTo(sx * 20, -566 + ln), 7, (252, 252, 255))
    head = RR(-142, -850, 284, 270, 74)
    shaded(c, head, SK, 9, .6)
    for sx in (-1, 1):
        e = OV(sx * 62, -730, 42, 50)
        fill(c, e, (255, 255, 255))
        fill(c, OV(sx * 62 + 4, -722, 28, 33), (56, 92, 214))
        fill(c, OV(sx * 62 + 4, -722, 16, 19), (14, 8, 30))
        fill(c, OV(sx * 62 + 14, -738, 9, 11), (255, 255, 255))
        stroke(c, e, 7)
        stroke(c, skia.Path().moveTo(sx * 28, -802).quadTo(sx * 64, -822, sx * 104, -800), 13)
        soft(c, sx * 104, -668, 28, 15, (255, 110, 120), 150, 9)
    m = skia.Path()
    m.moveTo(-54, -662)
    m.quadTo(0, -650, 54, -662)
    m.quadTo(44, -596, 0, -596)
    m.quadTo(-44, -596, -54, -662)
    m.close()
    fill(c, m, (130, 30, 60))
    fill(c, RR(-44, -662, 88, 18, 6), (255, 255, 255))
    stroke(c, m, 7)
    h = skia.Path()
    h.moveTo(-154, -740)
    h.cubicTo(-168, -920, 168, -920, 154, -740)
    h.cubicTo(120, -800, 40, -812, -20, -792)
    h.cubicTo(-80, -806, -130, -790, -154, -740)
    h.close()
    shaded(c, h, HR, 9)
    stroke(c, skia.Path().moveTo(-100, -846).quadTo(-10, -890, 90, -852), 10, (190, 214, 255), 190)


s = skia.Surface(1500, 1000)
c = s.getCanvas()
c.drawRect(skia.Rect.MakeWH(1500, 1000), skia.Paint(Shader=short.lin(0, 0, 0, 1000, [(60, 160, 255), (170, 230, 255), (120, 226, 130)])))
for x, f, k in ((250, lambda: nico(c, mouth=.6), 1.15), (750, lambda: boxy(c), 1.0), (1220, lambda: boxy(c, 40, -150), 1.0)):
    c.save()
    c.translate(x, 960)
    c.scale(k, k)
    f()
    c.restore()
Image.fromarray(s.toarray(colorType=skia.kRGBA_8888_ColorType)).convert('RGB').save('body-compare.png')
