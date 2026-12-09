# Lucii Roblox clip 001: 5-second original scene, drawn frame by frame with Pillow.
# Style technique: bright sky, voxel clouds, thick plum outlines, flat cel shading.
# Characters, scene and layout are original to this channel.
import math, os, random, subprocess, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H, FPS, DUR, SS = 1080, 1920, 30, 5.0, 2
OUT = (43, 24, 44)
FONT = 'C:/Windows/Fonts/ariblk.ttf'
fonts = {}


def font(sz):
    sz = max(8, int(sz))
    if sz not in fonts:
        fonts[sz] = ImageFont.truetype(FONT, sz)
    return fonts[sz]


def clamp(v, a=0.0, b=1.0):
    return max(a, min(b, v))


def ease(v):
    v = clamp(v)
    return v * v * (3 - 2 * v)


def back(v):
    v = clamp(v)
    c = 1.9
    return 1 + (c + 1) * (v - 1) ** 3 + c * (v - 1) ** 2


def shade(c, k):
    return tuple(int(clamp(x * k / 255) * 255) for x in c)


class Cam:
    x, y, z = 540.0, 960.0, 1.0


def P(x, y):
    return ((x - Cam.x) * Cam.z + W / 2) * SS, ((y - Cam.y) * Cam.z + H / 2) * SS


def poly(d, pts, fill, ow=9):
    q = [P(*p) for p in pts]
    d.polygon(q, fill=fill)
    if ow:
        w = max(1, int(ow * Cam.z * SS))
        d.line(q + q[:2], fill=OUT, width=w, joint='curve')
        for p in q:
            d.ellipse([p[0] - w / 2, p[1] - w / 2, p[0] + w / 2, p[1] + w / 2], fill=OUT)


def cuboid(d, x, y, w, h, dx, dy, col, ow=9, band=0.3):
    poly(d, [(x, y), (x + dx, y - dy), (x + w + dx, y - dy), (x + w, y)], shade(col, 1.16), ow)
    poly(d, [(x + w, y), (x + w + dx, y - dy), (x + w + dx, y + h - dy), (x + w, y + h)], shade(col, 0.68), ow)
    poly(d, [(x, y), (x + w, y), (x + w, y + h), (x, y + h)], col, ow)
    if band:
        poly(d, [(x + 5, y + h * (1 - band)), (x + w - 5, y + h * (1 - band)),
                 (x + w - 5, y + h - 5), (x + 5, y + h - 5)], shade(col, 0.84), 0)


def limb(d, px, py, w, l, ang, col, end=None):
    a = math.radians(ang)
    ux, uy = math.sin(a), math.cos(a)
    vx, vy = math.cos(a), -math.sin(a)

    def pt(u, v):
        return px + ux * u + vx * v, py + uy * u + vy * v

    poly(d, [pt(0, -w / 2), pt(0, w / 2), pt(l, w / 2), pt(l, -w / 2)], col)
    poly(d, [pt(4, w * 0.12), pt(4, w / 2 - 4), pt(l - 4, w / 2 - 4), pt(l - 4, w * 0.12)], shade(col, 0.8), 0)
    if end:
        poly(d, [pt(l - w * 0.72, -w / 2), pt(l - w * 0.72, w / 2), pt(l, w / 2), pt(l, -w / 2)], end)


def ellipse(d, x, y, rx, ry, fill, ow=0):
    a, b = P(x - rx, y - ry), P(x + rx, y + ry)
    d.ellipse([a, b], fill=fill, outline=OUT if ow else None, width=max(1, int(ow * Cam.z * SS)) if ow else 0)


def label(d, x, y, text, sz, fill, bg, pad=16):
    f = font(sz * Cam.z * SS)
    b = f.getbbox(text)
    tw, th = (b[2] - b[0]) / (Cam.z * SS), (b[3] - b[1]) / (Cam.z * SS)
    a, c = P(x - tw / 2 - pad, y - th / 2 - pad * .7), P(x + tw / 2 + pad, y + th / 2 + pad * .7)
    d.rounded_rectangle([a, c], radius=int(12 * Cam.z * SS), fill=bg, outline=OUT, width=int(5 * Cam.z * SS))
    q = P(x, y)
    d.text(q, text, font=f, fill=fill, anchor='mm')


def lucii(d, x, y, s, t, scared=0.0, look=0.0):
    skin, hood, pants, hair = (255, 214, 170), (46, 214, 180), (74, 60, 170), (152, 76, 232)
    bob = math.sin(t * 7) * 3 * (1 - scared)
    shake = math.sin(t * 70) * 5 * scared
    x += shake
    S = lambda v: v * s
    hipy, sy = y - S(112), y - S(232) + bob
    limb(d, x - S(30), hipy, S(52), S(112), 3 - 8 * scared, pants, (255, 255, 255))
    limb(d, x + S(30), hipy, S(52), S(112), -3 + 8 * scared, pants, (255, 255, 255))
    arm = 8 + 150 * ease(scared)
    limb(d, x - S(78), sy + S(12), S(50), S(118), -arm, hood, skin)
    cuboid(d, x - S(60), sy, S(120), S(124), S(16), S(11), hood, band=.28)
    # chest badge: a pixel heart
    for cx, cy in [(-18, 42), (-6, 42), (6, 42), (18, 42), (-18, 30), (18, 30), (-6, 54), (6, 54), (-6, 30), (6, 30), (0, 66)]:
        poly(d, [(x + S(cx - 6), sy + S(cy - 6)), (x + S(cx + 6), sy + S(cy - 6)),
                 (x + S(cx + 6), sy + S(cy + 6)), (x + S(cx - 6), sy + S(cy + 6))], (255, 92, 150), 0)
    limb(d, x + S(78), sy + S(12), S(50), S(118), arm, hood, skin)
    hx, hy = x - S(64), sy - S(116)
    cuboid(d, hx, hy, S(128), S(112), S(18), S(13), skin, band=.14)
    # hair: stepped purple fringe, side block and star clip
    poly(d, [(hx - S(10), hy + S(34)), (hx - S(10), hy - S(16)), (hx + S(10), hy - S(32)), (hx + S(150), hy - S(32)),
             (hx + S(152), hy + S(46)), (hx + S(126), hy + S(46)), (hx + S(126), hy + S(20)), (hx + S(84), hy + S(20)),
             (hx + S(84), hy + S(34)), (hx + S(46), hy + S(34)), (hx + S(46), hy + S(16)), (hx + S(14), hy + S(16)),
             (hx + S(14), hy + S(34))], hair)
    poly(d, [(hx + S(20), hy - S(20)), (hx + S(136), hy - S(20)), (hx + S(136), hy - S(8)), (hx + S(20), hy - S(8))], shade(hair, 1.3), 0)
    cxs = hx + S(116)
    star = []
    for i in range(10):
        r = S(19) if i % 2 == 0 else S(8)
        an = -math.pi / 2 + i * math.pi / 5
        star.append((cxs + r * math.cos(an), hy + S(4) + r * math.sin(an)))
    poly(d, star, (255, 216, 66), 5)
    # face
    ey = hy + S(62)
    er = S(16 + 7 * scared)
    for ex in (hx + S(40), hx + S(92)):
        ellipse(d, ex, ey, er, er * 1.15, (255, 255, 255), 5)
        ellipse(d, ex + look * S(7), ey + S(1), S(8 - 2 * scared), S(10 - 2 * scared), OUT)
        ellipse(d, ex + look * S(7) + S(3), ey - S(3), S(2.5), S(2.5), (255, 255, 255))
    if scared > .4:
        ellipse(d, hx + S(66), hy + S(94), S(11), S(13), (120, 30, 60), 4)
    else:
        q = [P(hx + S(52), hy + S(90)), P(hx + S(66), hy + S(97)), P(hx + S(80), hy + S(90))]
        d.line(q, fill=OUT, width=max(2, int(5 * s * Cam.z * SS)), joint='curve')


def extra(d, x, y, s, t, shirt, hat, skin, tint=0.0):
    mix = lambda c: tuple(int(a + (255 - a) * tint) for a in c)
    shirt, hat, skin = mix(shirt), mix(hat), mix(skin)
    pants = mix((64, 72, 110))
    S = lambda v: v * s
    bob = math.sin(t * 6 + x) * 3
    hipy, sy = y - S(102), y - S(214) + bob
    limb(d, x - S(26), hipy, S(46), S(102), 2, pants)
    limb(d, x + S(26), hipy, S(46), S(102), -2, pants)
    limb(d, x - S(68), sy + S(10), S(44), S(106), -6, shirt, skin)
    cuboid(d, x - S(52), sy, S(104), S(112), S(14), S(10), shirt, 8)
    limb(d, x + S(68), sy + S(10), S(44), S(106), 6, shirt, skin)
    hx, hy = x - S(54), sy - S(100)
    cuboid(d, hx, hy, S(108), S(96), S(15), S(11), skin, 8, .14)
    cuboid(d, hx - S(6), hy - S(26), S(120), S(34), S(14), S(9), hat, 7, 0)
    for ex in (hx + S(34), hx + S(76)):
        ellipse(d, ex, hy + S(52), S(8), S(11), OUT)
    q = [P(hx + S(44), hy + S(76)), P(hx + S(66), hy + S(76))]
    d.line(q, fill=OUT, width=max(2, int(5 * s * Cam.z * SS)))


def cloud(d, x, y, s, col=(255, 255, 255)):
    for bx, by, bw, bh in [(0, 34, 230, 38), (34, 8, 120, 40), (88, -18, 86, 40)]:
        ax, ay = x + bx * s, y + by * s
        poly(d, [(ax, ay), (ax + bw * s, ay), (ax + bw * s, ay + bh * s), (ax, ay + bh * s)], col, 0)
        poly(d, [(ax, ay + bh * s * .68), (ax + bw * s, ay + bh * s * .68), (ax + bw * s, ay + bh * s), (ax, ay + bh * s)], (206, 226, 246), 0)


def sky(img):
    top, bot = (64, 170, 250), (178, 234, 255)
    px = Image.new('RGB', (1, H * SS))
    for i in range(H * SS):
        k = i / (H * SS)
        px.putpixel((0, i), tuple(int(a + (b - a) * k) for a, b in zip(top, bot)))
    img.paste(px.resize(img.size))


def island(d, t):
    x0, x1, y = -420, 1500, 1320
    # grass top with studs, then dirt tiles fading to the cloud sea
    cuboid(d, x0, y, x1 - x0, 92, 0, 0, (112, 214, 92), 10, .22)
    for i in range(int((x1 - x0) / 90)):
        cx = x0 + 45 + i * 90
        ellipse(d, cx, y + 26, 22, 9, (146, 234, 118))
    cuboid(d, x0, y + 92, x1 - x0, 340, 0, 0, (168, 112, 74), 10, .25)
    random.seed(4)
    for i in range(46):
        cx, cy = random.randint(x0, x1), random.randint(y + 118, y + 400)
        poly(d, [(cx, cy), (cx + 58, cy), (cx + 58, cy + 30), (cx, cy + 30)], (142, 90, 60), 0)
    for i in range(9):
        cloud(d, -240 + i * 200, 1640 + (i % 2) * 30, 1.5)


def scene(t):
    img = Image.new('RGB', (W * SS, H * SS))
    sky(img)
    d = ImageDraw.Draw(img)

    # camera: slow push, then a hard move to Lucii when she is alone
    Cam.x, Cam.y, Cam.z = 540, 960, 1.0 + .03 * t
    pz = ease((t - 3.05) / .55)
    Cam.z += .62 * pz
    Cam.x += (360 - 540) * pz + (math.sin(t * 60) * 7 if 3.95 < t < 4.2 else 0)
    Cam.y += (1030 - 960) * pz

    # sun rays in screen space, voxel clouds with parallax
    ray = Image.new('RGBA', img.size, (0, 0, 0, 0))
    rd = ImageDraw.Draw(ray)
    cx, cy = W * SS * .78, H * SS * .16
    for i in range(16):
        a = i * math.pi / 8 + t * .12
        rd.polygon([(cx, cy), (cx + 4200 * math.cos(a), cy + 4200 * math.sin(a)),
                    (cx + 4200 * math.cos(a + .17), cy + 4200 * math.sin(a + .17))], fill=(255, 255, 255, 30))
    img.paste(ray, (0, 0), ray)
    d = ImageDraw.Draw(img)
    for cxp, cyp, s in [(60 - t * 12, 360, 1.1), (680 - t * 18, 250, .9), (820 - t * 8, 690, 1.3), (-30 - t * 6, 820, .9)]:
        cloud(d, cxp, cyp, s)
    island(d, t)

    # cast
    team = [(170, (255, 92, 92), (70, 70, 88), (246, 200, 150), 'Rook_88', 1.05, 2.05),
            (780, (255, 178, 54), (46, 130, 230), (150, 100, 70), 'Pip_07', 2.35, 2.55),
            (560, (90, 136, 255), (230, 70, 140), (255, 220, 180), 'xNova', 2.6, 2.8),
            (950, (200, 90, 220), (40, 170, 120), (222, 170, 120), 'Tofu_K', 2.85, 3.05)]
    LX = 360
    base = 1324
    parts = []
    for x, shirt, hat, skin, name, t0, t1 in team:
        if t < t1:
            k = clamp((t - t0) / (t1 - t0))
            extra(d, x, base, 1.0, t, shirt, hat, skin, tint=k * .9)
            label(d, x, base - 372, name, 25, (255, 255, 255), (60, 44, 80, 255))
        # flying voxels after deletion
        dt = t - t1
        if 0 <= dt < 1.1:
            random.seed(hash(name) & 999)
            for i in range(26):
                vx, vy = random.uniform(-210, 210), random.uniform(-760, -240)
                px_, py_ = x + random.uniform(-60, 60) + vx * dt, base - random.uniform(30, 320) + vy * dt + 420 * dt * dt
                sz = random.uniform(12, 30) * (1 - dt / 1.1)
                poly(d, [(px_, py_), (px_ + sz, py_), (px_ + sz, py_ + sz), (px_, py_ + sz)], random.choice([shirt, hat, skin]), 4)
    sc = ease((t - 3.45) / .4)
    lucii(d, LX, base, 1.1, t, scared=sc, look=1.0 if 1.1 < t < 3.1 else 0.0)
    label(d, LX, base - 432, 'Lucii', 28, (255, 240, 120), (60, 44, 80, 255))

    # beams: day-one strike, quick strikes, then the lock on Lucii
    glow = Image.new('RGBA', img.size, (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    for x, *_rest in team:
        t0, t1 = _rest[-2], _rest[-1]
        if t0 <= t < t1 + .12:
            a, b = P(x - 88, -200), P(x + 88, base + 8)
            gd.rectangle([a, b], fill=(255, 40, 70, 96))
            a, b = P(x - 30, -200), P(x + 30, base + 8)
            gd.rectangle([a, b], fill=(255, 240, 240, 190))
    if t >= 3.5:
        p = .5 + .5 * math.sin(t * 18)
        a, b = P(LX - 120, -300), P(LX + 120, base + 8)
        gd.rectangle([a, b], fill=(255, 40, 70, int(46 + 40 * p)))
    glow = glow.filter(ImageFilter.GaussianBlur(10 * SS))
    img.paste(glow, (0, 0), glow)
    d = ImageDraw.Draw(img)
    if t >= 3.55:
        # target ring locks onto the head
        r = 240 - 88 * ease((t - 3.55) / .35)
        cx_, cy_ = LX, base - 330
        a, b = P(cx_ - r, cy_ - r), P(cx_ + r, cy_ + r)
        d.ellipse([a, b], outline=(255, 44, 80), width=int(12 * Cam.z * SS))
        for an in range(0, 360, 90):
            ca, sa = math.cos(math.radians(an)), math.sin(math.radians(an))
            d.line([P(cx_ + ca * (r - 30), cy_ + sa * (r - 30)), P(cx_ + ca * (r + 34), cy_ + sa * (r + 34))],
                   fill=(255, 44, 80), width=int(12 * Cam.z * SS))

    # flash on each strike
    for t0 in (1.05, 2.35, 2.6, 2.85):
        if t0 <= t < t0 + .07:
            img = Image.blend(img, Image.new('RGB', img.size, (255, 255, 255)), .55)
            d = ImageDraw.Draw(img)

    return hud(img, t)


def plate(d, x, y, w, h, top, big, sub, col):
    d.rounded_rectangle([x, y, x + w, y + h], radius=34 * SS, fill=OUT)
    d.rounded_rectangle([x + 9 * SS, y + 9 * SS, x + w - 9 * SS, y + h - 9 * SS], radius=26 * SS, fill=col)
    d.text((x + w / 2, y + h * .34), top, font=font(34 * SS), fill=(255, 255, 255), anchor='mm', stroke_width=4 * SS, stroke_fill=OUT)
    d.text((x + w / 2, y + h * .7), big, font=font(58 * SS), fill=sub, anchor='mm', stroke_width=5 * SS, stroke_fill=OUT)


def caption(d, word, y, col, age, sz=132):
    k = .68 + .32 * back(age / .13)
    f = font(sz * k * SS)
    d.text((W * SS / 2, y * SS), word, font=f, fill=col, anchor='mm', stroke_width=int(13 * k * SS), stroke_fill=OUT)


WORDS = [('WHAT IF', .08, .42, (255, 255, 255)), ('ROBLOX', .42, .95, (255, 255, 255)), ('DELETED', .95, 1.41, (255, 72, 92)),
         ('ONE', 1.41, 1.63, (255, 224, 74)), ('PLAYER', 1.63, 2.03, (255, 224, 74)), ('EVERY', 2.03, 2.27, (255, 255, 255)),
         ('DAY?', 2.27, 3.2, (255, 255, 255)), ("YOU'RE", 3.92, 4.08, (255, 72, 92)), ('NEXT.', 4.08, 5.1, (255, 72, 92))]


def hud(img, t):
    d = ImageDraw.Draw(img)
    day = '1' if t < 2.35 else '2' if t < 2.6 else '3' if t < 2.85 else '4'
    left = 5 if t < 1.1 else 4 if t < 2.35 else 3 if t < 2.6 else 2 if t < 2.85 else 1
    if t >= .35:
        k = back((t - .35) / .22)
        w, h = int(640 * SS * k), int(170 * SS * k)
        col = (46, 146, 240) if left > 1 else (232, 52, 82)
        plate(d, (W * SS - w) // 2, 150 * SS, w, h, f'DAY {day}', f'{left} PLAYER{"S" if left != 1 else ""} LEFT', (255, 230, 90), col)
    for word, a, b, col in WORDS:
        if a <= t < b:
            caption(d, word, 1580, col, t - a)
    return img


def main():
    n = int(FPS * DUR)
    only = [float(a) for a in sys.argv[1:]]
    if only:
        for tt in only:
            scene(tt).resize((W // 2, H // 2), Image.LANCZOS).save(f'test_{tt:.2f}.png')
        return
    p = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS),
                          '-i', '-', '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p', 'video.mp4'],
                         stdin=subprocess.PIPE)
    for i in range(n):
        p.stdin.write(scene(i / FPS).resize((W, H), Image.LANCZOS).tobytes())
        if i % 30 == 0:
            print(i, flush=True)
    p.stdin.close()
    p.wait()


if __name__ == '__main__':
    main()
