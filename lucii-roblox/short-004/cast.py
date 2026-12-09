# Lucii Roblox Short 003 cast. Same smooth, rounded body and soft shading as Lucii, with a few small extra details.
# Nico (new lead) and The Boss (a made-up masked CEO) are original characters. The Boss is not based on any real person.
import math
import skia
import base
import engine as E
import arena as A
from base import C, sh, mix, clamp, lin, rad, RR, OV, PG, soft, stroke, OUT
from engine import shaded

NICO = dict(HOOD=(255, 142, 60), PANT=(52, 84, 190), HAIR=(62, 112, 236), SKIN=(255, 208, 170))


def fill(c, p, col, a=255):
    c.drawPath(p, skia.Paint(AntiAlias=True, Color=C(col, a)))


def nico_hair():
    """Soft side-swept hair with one rounded curl, no spikes."""
    p = skia.Path()
    p.moveTo(-150, -520)
    p.cubicTo(-176, -720, 150, -742, 156, -530)
    p.cubicTo(150, -590, 112, -618, 66, -612)
    p.cubicTo(30, -574, -40, -566, -84, -596)
    p.cubicTo(-112, -586, -136, -560, -150, -520)
    p.close()
    return p


def sun_badge(c, x, y, s):
    shaded(c, OV(x, y + 16, 34 * s, 34 * s), (255, 226, 110), 5)
    fill(c, OV(x - 9 * s, y + 7, 9 * s, 7 * s), (255, 255, 255), 170)


class swap:
    """Reuse Lucii's exact drawing with Nico's colours, hair and badge."""
    def __enter__(self):
        self.old = {k: getattr(E, k) for k in ('HOOD', 'PANT', 'HAIR', 'SKIN', 'hair_path', 'star', 'heart')}
        for k, v in NICO.items():
            setattr(E, k, v)
        E.hair_path = nico_hair
        E.star = lambda *a, **k: None
        E.heart = lambda c, x, y, s: sun_badge(c, x, y, s)

    def __exit__(self, *a):
        for k, v in self.old.items():
            setattr(E, k, v)


def phones(c):
    band = skia.Path()
    band.moveTo(-136, -520)
    band.cubicTo(-130, -744, 130, -744, 136, -520)
    stroke(c, band, 26)
    stroke(c, band, 14, (244, 246, 255))
    for sx in (-1, 1):
        shaded(c, RR(sx * 140 - 34, -566, 68, 104, 32), (60, 200, 190), 7, .9)
        fill(c, OV(sx * 140, -514, 15, 26), (235, 255, 250), 200)


def nico(c, ph=0.0, walk=0.0, look=(0, 0), scared=0.0, blink=False, up=0.0, mouth=0.0, tilt=0.0, only_head=False):
    c.save()
    with swap():
        E.lucii(c, ph=ph, walk=walk, look=look, scared=scared, blink=blink, up=up, mouth=mouth, tilt=tilt, only_head=only_head)
    c.translate(0, -420)
    c.rotate(tilt)
    c.translate(0, 420)
    phones(c)
    for k, (x, y) in enumerate(((-92, -474), (-74, -462), (92, -474), (74, -462))):
        fill(c, OV(x, y, 3.4, 3.4), (222, 140, 110), 220)
    c.restore()


def mask(c, glow=1.0):
    m = RR(-132, -650, 264, 244, 104)
    shaded(c, m, (255, 200, 60), 9, 1.1)
    for sx in (-1, 1):
        e = OV(sx * 62, -538, 40, 30)
        fill(c, e, (40, 18, 70))
        stroke(c, e, 6)
        soft(c, sx * 62, -538, 22, 14, (120, 240, 255), 230 * glow, 8)
        fill(c, OV(sx * 62, -538, 11, 8), (240, 255, 255), 255 * glow)
    s = skia.Path()
    s.moveTo(-58, -470)
    s.quadTo(0, -428, 58, -470)
    stroke(c, s, 11, (150, 90, 20))


def tophat(c):
    shaded(c, RR(-170, -706, 340, 40, 20), (64, 40, 120), 8)
    shaded(c, RR(-110, -850, 220, 150, 36), (64, 40, 120), 8)
    shaded(c, RR(-112, -748, 224, 38, 14), (255, 200, 60), 6)


def boss(c, t=0.0, up=0.0, up2=None, masked=True, wink=0.0, hat=True, glow=1.0):
    """Stout masked boss: soft violet coat, gold trim, round belly. Sized so Grandma fits inside."""
    SU, GOLD = (120, 76, 226), (255, 200, 60)
    up2 = up if up2 is None else up2
    soft(c, 0, 6, 190, 26, (24, 10, 60), 110, 14)
    for sx in (-1, 1):
        shaded(c, RR(sx * 62 - 42, -130, 84, 100, 30), sh(SU, .7), 8)
        shaded(c, RR(sx * 62 - 58, -48, 116, 52, 24), (64, 40, 120), 8, .9)
        shaded(c, RR(sx * 62 - 62, -16, 124, 22, 10), GOLD, 6)
    shaded(c, RR(-186, -420, 372, 330, 130), SU, 10)
    shaded(c, RR(-64, -416, 128, 180, 40), (250, 248, 255), 6, .4)
    shaded(c, PG([(-18, -404), (18, -404), (26, -300), (0, -268), (-26, -300)]), (255, 90, 130), 5)
    for sx in (-1, 1):
        l = skia.Path()
        l.moveTo(sx * 60, -416)
        l.quadTo(sx * 96, -330, sx * 30, -250)
        stroke(c, l, 22)
        stroke(c, l, 12, GOLD)
    for k in range(3):
        shaded(c, OV(0, -222 + k * 44, 12, 12), GOLD, 4)
    sv = {k: getattr(E, k) for k in ('HOOD', 'SKIN')}
    E.HOOD, E.SKIN = SU, (250, 248, 255)
    E.arm(c, -158, -402, 4 + up)
    E.arm(c, 158, -402, -4 - up2)
    E.HOOD, E.SKIN = sv['HOOD'], sv['SKIN']
    if masked:
        shaded(c, RR(-140, -652, 280, 250, 104), (255, 220, 190), 8, .5)
        mask(c, glow)
        if hat:
            tophat(c)
    else:
        c.save()
        c.translate(0, -60)
        A.gran_head(c, wink, -1, False, 1.0, True)
        c.restore()


if __name__ == '__main__':
    from PIL import Image
    s = skia.Surface(2160, 1000)
    c = s.getCanvas()
    c.clear(C((96, 170, 245)))
    fs = (lambda: E.lucii(c), lambda: nico(c), lambda: nico(c, up=150, scared=1, mouth=1, look=(0, -8)), lambda: nico(c, ph=1, walk=1, mouth=.6, up=30),
          lambda: boss(c), lambda: boss(c, masked=False, wink=1))
    for i, f in enumerate(fs):
        c.save()
        c.translate(180 + i * 360, 960)
        c.scale(1.05, 1.05)
        f()
        c.restore()
    Image.fromarray(s.toarray(colorType=skia.kRGBA_8888_ColorType)).convert('RGB').resize((1620, 750), Image.LANCZOS).save('model.png')
