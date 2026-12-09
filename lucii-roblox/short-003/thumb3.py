# Short 003 thumbnail v3. Built like a retouched thumbnail: separate layers, cast shadow, rim light,
# depth blur, bloom and a colour grade, with tall condensed type on top.
import math, random
import numpy as np
import skia
from PIL import Image, ImageFilter
import short
import fx
import base
from base import C, sh, mix, lin, rad, RR, OV, PG, soft, stroke, OUT
from engine import shaded
from short import coin, nico, boss, E
from cast import mask, tophat, NICO

SS = 1.5
IMPACT = skia.Typeface.MakeFromFile('C:/Windows/Fonts/impact.ttf')
INK = (18, 8, 40)


def layer(w, h, fn):
    s = skia.Surface(int(w * SS), int(h * SS))
    c = s.getCanvas()
    c.clear(C((0, 0, 0), 0))
    c.scale(SS, SS)
    fn(c)
    return s.toarray(colorType=skia.kRGBA_8888_ColorType).astype(np.float32) / 255


def blur(a, r):
    if r <= 0:
        return a
    out = np.empty_like(a)
    for i in range(a.shape[2]):
        im = Image.fromarray((a[:, :, i] * 255).astype(np.uint8))
        out[:, :, i] = np.asarray(im.filter(ImageFilter.GaussianBlur(r * SS)), np.float32) / 255
    return out


def over(dst, src):
    return src[:, :, :3] + dst * (1 - src[:, :, 3:4])


def shift(m, dx, dy):
    out = np.zeros_like(m)
    y, x = int(dy * SS), int(dx * SS)
    h, w = m.shape[:2]
    out[max(y, 0):h + min(y, 0), max(x, 0):w + min(x, 0)] = m[max(-y, 0):h + min(-y, 0), max(-x, 0):w + min(-x, 0)]
    return out


def rim(rgb, a, col, dx, dy, width, gain=1.0):
    """Light that wraps the edge of a layer from one side, added on top of it."""
    soft_a = blur(a[:, :, None], width)[:, :, 0]
    edge = np.clip(a - shift(soft_a, dx, dy), 0, 1) * gain
    return np.clip(rgb + edge[:, :, None] * (np.array(col, np.float32) / 255), 0, 1)


def grade(rgb, cx, cy, w, h):
    bright = np.clip(rgb - .8, 0, 1) * 2.0
    bl = blur(bright, 30) * .8
    rgb = 1 - (1 - rgb) * (1 - np.clip(bl, 0, 1))
    g = rgb.mean(2, keepdims=True)
    rgb = np.clip(g + (rgb - g) * 1.2, 0, 1)
    rgb = rgb + .1 * np.sin((rgb - .5) * np.pi) * .9
    yy, xx = np.mgrid[0:rgb.shape[0], 0:rgb.shape[1]]
    d = np.hypot((xx / SS - cx) / (w * .72), (yy / SS - cy) / (h * .72))
    return np.clip(rgb * (1 - .42 * np.clip(d - .55, 0, 1) ** 1.5)[:, :, None], 0, 1)


def background(w, h, cx, cy):
    def f(c):
        c.drawRect(skia.Rect.MakeWH(w, h), skia.Paint(Shader=rad(cx, cy, max(w, h) * .78, [(255, 236, 130), (255, 90, 170), (150, 30, 230), (40, 14, 150)], [0, .2, .52, 1])))
        for i in range(16):
            a = i * .3927 + .12
            c.drawPath(PG([(cx, cy), (cx + 3000 * math.cos(a), cy + 3000 * math.sin(a)), (cx + 3000 * math.cos(a + .17), cy + 3000 * math.sin(a + .17))]), skia.Paint(AntiAlias=True, Color=C((255, 255, 255), 30)))
    return f


def far_coins(w, h, n, seed):
    def f(c):
        r = random.Random(seed)
        for i in range(n):
            coin(c, r.uniform(-40, w + 40), r.uniform(-40, h + 40), r.uniform(26, 74), r.uniform(0, 6))
    return f


def cheek_hand(c, x, y, rot, sx):
    """A soft rounded hand pressed to Nico's cheek, with the sleeve running off frame."""
    c.save()
    c.translate(x, y)
    c.rotate(rot)
    c.scale(sx, 1)
    shaded(c, RR(-112, 180, 224, 1000, 100), NICO['HOOD'], 16, .9)
    shaded(c, RR(-130, 170, 260, 90, 40), sh(NICO['HOOD'], .82), 14, .6)
    for i in range(4):
        shaded(c, RR(-104 + i * 54, -110 + abs(i - 1.4) * 12, 52, 170, 26), NICO['SKIN'], 11, .8)
    shaded(c, RR(-110, -10, 220, 200, 90), NICO['SKIN'], 13, .8)
    shaded(c, RR(92, 10, 62, 130, 30), NICO['SKIN'], 11, .8)
    c.restore()


def hero(cx, cy, s, tilt):
    def f(c):
        c.save()
        c.translate(cx, cy)
        c.rotate(tilt)
        c.scale(s, s)
        c.translate(0, 530)
        nico(c, only_head=True, scared=1, mouth=1, look=(0, -.2))
        # sweat and gold glints in the eyes sell the panic
        for x, y, q in ((-176, -640, 1),):
            d = skia.Path()
            d.moveTo(x, y - 34 * q)
            d.quadTo(x + 30 * q, y + 8 * q, x, y + 26 * q)
            d.quadTo(x - 30 * q, y + 8 * q, x, y - 34 * q)
            shaded(c, d, (150, 226, 255), 5)
        c.restore()
        cheek_hand(c, cx - 340 * s / 3, cy + 330 * s / 3, -14 + tilt, 1)
        cheek_hand(c, cx + 340 * s / 3, cy + 330 * s / 3, 14 + tilt, -1)
    return f


def villain(x, y, s):
    def f(c):
        c.save()
        c.translate(x, y)
        c.rotate(9)
        c.scale(s, s)
        c.translate(0, 530)
        boss(c, 0, 8, 8, glow=0)
        c.restore()
    return f


def eyes_glow(x, y, s):
    def f(c):
        c.save()
        c.translate(x, y)
        c.rotate(9)
        c.scale(s, s)
        c.translate(0, 530)
        for sx in (-1, 1):
            soft(c, sx * 62, -538, 26, 16, (255, 30, 60), 230, 7)
            c.drawPath(OV(sx * 62, -538, 12, 8), skia.Paint(AntiAlias=True, Color=C((255, 246, 230))))
        c.restore()
    return f


def hexpath(x, y, r, rot=0.0, k=.16):
    pts = [(x + r * math.cos(rot + i * 1.0472 + .5236), y + r * math.sin(rot + i * 1.0472 + .5236)) for i in range(6)]
    p = skia.Path()
    for i in range(6):
        v, a, b = pts[i], pts[i - 1], pts[(i + 1) % 6]
        s0 = (v[0] + (a[0] - v[0]) * k, v[1] + (a[1] - v[1]) * k)
        s1 = (v[0] + (b[0] - v[0]) * k, v[1] + (b[1] - v[1]) * k)
        (p.moveTo if i == 0 else p.lineTo)(*s0)
        p.quadTo(v[0], v[1], s1[0], s1[1])
    p.close()
    return p


def robux(c, x, y, r, rot=-.16):
    """Hand-drawn Robux-style hexagon, thick and glossy so it reads at feed size."""
    soft(c, x, y, r * .98, r * .98, (255, 190, 60), 120, r * .24)
    o = hexpath(x, y + r * .07, r, rot)
    fill_ = skia.Paint(AntiAlias=True, Color=C((150, 80, 10)))
    c.drawPath(o, fill_)
    o = hexpath(x, y, r, rot)
    c.drawPath(o, skia.Paint(AntiAlias=True, Shader=lin(x - r, y - r, x + r, y + r, [(255, 250, 190), (255, 206, 60), (232, 130, 20)])))
    base.stroke(c, o, r * .07, INK)
    i = hexpath(x, y, r * .6, rot)
    c.drawPath(i, skia.Paint(AntiAlias=True, Shader=lin(x, y - r, x, y + r, [(120, 66, 16), (70, 34, 10)])))
    base.stroke(c, i, r * .05, INK)
    k = hexpath(x, y, r * .3, rot)
    c.drawPath(k, skia.Paint(AntiAlias=True, Shader=lin(x - r * .3, y - r * .3, x + r * .3, y + r * .3, [(255, 250, 190), (255, 196, 50)])))
    c.save()
    c.clipPath(o, skia.ClipOp.kIntersect, True)
    c.drawPath(PG([(x - r * .8, y - r), (x - r * .45, y - r), (x + r * .05, y + r), (x - r * .3, y + r)]), skia.Paint(AntiAlias=True, Color=C((255, 255, 255), 70)))
    c.restore()


def near_coins(pts, logo=None):
    def f(c):
        for x, y, r, a in pts:
            coin(c, x, y, r, a)
    return f


def logo_layer(x, y, r):
    return lambda c: robux(c, x, y, r)


def type_block(lines, w):
    def f(c):
        for s, size, x, y, rot, g in lines:
            font = skia.Font(IMPACT, size)
            tw = font.measureText(s)
            if tw > w - 90:
                size = size * (w - 90) / tw
                font = skia.Font(IMPACT, size)
                tw = font.measureText(s)
            c.save()
            c.translate(x, y)
            c.rotate(rot)
            kw = dict(AntiAlias=True, Style=skia.Paint.kStroke_Style, StrokeJoin=skia.Paint.kRound_Join)
            for dy in range(int(size * .1), 0, -3):
                c.drawString(s, -tw / 2, dy, font, skia.Paint(StrokeWidth=size * .16, Color=C(INK), **kw))
            c.drawString(s, -tw / 2, 0, font, skia.Paint(StrokeWidth=size * .16, Color=C(INK), **kw))
            c.drawString(s, -tw / 2, 0, font, skia.Paint(StrokeWidth=size * .05, Color=C((255, 255, 255)), **kw))
            c.drawString(s, -tw / 2, 0, font, skia.Paint(AntiAlias=True, Shader=lin(0, -size * .8, 0, size * .05, g)))
            c.restore()
    return f


def arrow(pts, s=1.0):
    def f(c):
        p = skia.Path()
        (x0, y0), (x1, y1), (x2, y2) = pts
        p.moveTo(x0, y0)
        p.quadTo(x1, y1, x2, y2)
        an = math.atan2(y2 - y1, x2 - x1)
        hd = PG([(x2 + 70 * s * math.cos(an), y2 + 70 * s * math.sin(an)), (x2 + 62 * s * math.cos(an + 2.1), y2 + 62 * s * math.sin(an + 2.1)), (x2 + 62 * s * math.cos(an - 2.1), y2 + 62 * s * math.sin(an - 2.1))])
        for col, wd, g in ((INK, 44, 26), ((255, 255, 255), 34, 14), ((255, 40, 60), 22, 0)):
            base.stroke(c, p, wd * s, col)
            base.stroke(c, hd, g * s + 1, col) if g else None
            c.drawPath(hd, skia.Paint(AntiAlias=True, Color=C(col)))
    return f


def build(w, h, name, L):
    bg = layer(w, h, background(w, h, *L['ray']))[:, :, :3]
    bg = over(bg, blur(layer(w, h, far_coins(w, h, L['nf'], 5)), 7))
    v = layer(w, h, villain(*L['boss']))
    v[:, :, :3] *= np.array((.92, .84, .94), np.float32)
    shadow = blur(v[:, :, 3:4], 26) * .55
    out = bg * (1 - shadow * .8)
    vr = rim(v[:, :, :3], v[:, :, 3], (90, 230, 255), -12, 8, 12, 1.5)
    out = vr + out * (1 - v[:, :, 3:4])
    out = over(out, layer(w, h, eyes_glow(*L['boss'])))
    n = layer(w, h, hero(*L['hero']))
    a = n[:, :, 3]
    sd = blur(shift(a, 26, 30)[:, :, None], 26) * .7
    out = out * (1 - sd)
    nr = rim(n[:, :, :3], a, (255, 200, 110), 12, 10, 9, .7)
    nr = rim(nr, a, (255, 50, 180), -14, 6, 9, .7)
    out = nr + out * (1 - a[:, :, None])
    out = over(out, blur(layer(w, h, near_coins(L['near'])), 5))
    out = over(out, layer(w, h, logo_layer(*L['logo'])))
    out = grade(np.clip(out, 0, 1), L['ray'][0], L['ray'][1], w, h)
    t = layer(w, h, lambda c: (arrow(L['arrow'], L.get('as', 1))(c), type_block(L['text'], w)(c)))
    out = over(out, t)
    im = Image.fromarray((np.clip(out, 0, 1) * 255).astype(np.uint8)).resize((w, h), Image.LANCZOS)
    im.save(name, optimize=True)
    return im


WHT = [(255, 255, 255), (255, 255, 255), (210, 226, 255)]
YEL = [(255, 250, 150), (255, 214, 40), (255, 120, 20)]
TALL = dict(logo=(890, 1700, 170), ray=(540, 1050), nf=26, boss=(830, 900, 1.5), hero=(440, 1270, 2.72, -5),
            near=[(70, 1820, 170, .3), (40, 800, 76, 1.2)],
            arrow=[(330, 720), (470, 640), (640, 760)], text=[('1,000,000,000', 196, 540, 300, -2, WHT), ('TRAP?!', 300, 540, 570, -3, YEL)])
WIDE = dict(logo=(1165, 600, 100), ray=(760, 330), nf=18, boss=(1030, 330, 1.46), hero=(400, 420, 2.2, -5),
            near=[(660, 740, 96, 1)], arrow=[(640, 340), (720, 250), (810, 330)], **{'as': .8},
            text=[('1,000,000,000', 116, 880, 130, -2, WHT), ('TRAP?!', 190, 770, 640, -3, YEL)])

if __name__ == '__main__':
    a = build(1080, 1920, 'thumbnail-shorts-v3.png', TALL)
    b = build(1280, 720, 'thumbnail-youtube-v3.png', WIDE)
    s = Image.new('RGB', (1880, 720), (24, 24, 24))
    s.paste(b, (0, 0))
    s.paste(a.resize((405, 720), Image.LANCZOS), (1280, 0))
    s.paste(a.resize((170, 302), Image.LANCZOS), (1695, 0))
    s.save('thumbchk.png')
