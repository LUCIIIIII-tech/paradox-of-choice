w=open('world4.py').read()
bad=[]
def R(s,a,b):
    if a not in s: bad.append(a[:64]); return s
    return s.replace(a,b)
# clean white UI panels, no grey blotches
w=R(w,"""    shaded(c, RR(x, y, w, h, 40), (250, 250, 255), 10, .3)
    c.drawPath(RR(x, y, w, 110, 40)""","""    soft(c, x + w / 2, y + h + 8, w * .46, 26, (10, 4, 40), 110, 16)
    b = RR(x, y, w, h, 40)
    c.drawPath(b, skia.Paint(AntiAlias=True, Shader=lin(0, y, 0, y + h, [(255, 255, 255), (238, 240, 252)])))
    fx.base.stroke(c, b, 9, OUT)
    c.drawPath(RR(x, y, w, 110, 40)""")
w=R(w,"""    text(c, title, 60, x + w / 2, y + 78, (255, 255, 255), 0)
""","""    text(c, title, 60, x + w / 2, y + 78, (255, 255, 255), 0)
    fx.base.stroke(c, b, 9, OUT)
""")
# account card: bigger, clearer text
w=R(w,"""    text(c, name, 62, -70, -120, OUT, 0, left=True)
    text(c, f'Level {level}', 44, -70, -56, (120, 110, 160), 0, left=True)
    for i, col in enumerate(PAL[:5]):
        shaded(c, RR(-70 + i * 70, -30, 60, 60, 14), col, 5)
    fill(c, RR(-360, 80, 720, 2, 0), (214, 214, 230))
    text(c, 'PRICE', 44, -340, 150, (120, 110, 160), 0, left=True)""","""    text(c, name, 70, -70, -130, OUT, 0, left=True)
    text(c, f'Level {level}', 50, -70, -66, (96, 86, 140), 0, left=True)
    for i, col in enumerate(PAL[:5]):
        shaded(c, RR(-70 + i * 76, -36, 66, 66, 16), col, 5)
        fill(c, OV(-70 + i * 76 + 22, -16, 12, 8), (255, 255, 255), 190)
    fill(c, RR(-360, 80, 720, 4, 0), (214, 214, 230))
    text(c, 'PRICE', 54, -340, 160, (96, 86, 140), 0, left=True)""")
w=R(w,"text(c, f'Sold by {seller}', 40, 0, 262, (120, 110, 160), 0)","text(c, f'Sold by {seller}', 46, 0, 268, (96, 86, 140), 0)")
# stamp with optional plate; day title height
w=R(w,"""def stamp(c, s, x, y, k, col=(255, 50, 80), size=120, rot=-11):
    c.save()
    c.translate(x, y)
    c.rotate(rot)
    q = 2.1 - 1.1 * k
    c.scale(q, q)
    f = skia.Font(ROUND, size)
    w = f.measureText(s)
""","""def stamp(c, s, x, y, k, col=(255, 50, 80), size=120, rot=-11, plate=False):
    c.save()
    c.translate(x, y)
    c.rotate(rot)
    q = 2.1 - 1.1 * k
    c.scale(q, q)
    f = skia.Font(ROUND, size)
    w = f.measureText(s)
    if plate:
        fill(c, RR(-w / 2 - 40, -size * .95, w + 80, size * 1.3, 24), (255, 255, 255))
""")
w=R(w,"""def day_title(c, s, u):
""","""def day_title(c, s, u, y=640):
""")
w=R(w,"    c.translate(x, 640)\n    c.rotate(-5)\n    for dy in range(30, 0, -3):","    c.translate(x, y)\n    c.rotate(-5)\n    for dy in range(30, 0, -3):")
# bedroom: much higher ceiling so the wall fills the frame, plus upper-wall detail
w=R(w,"""def wood_floor_room(c, t, wallcol=(255, 196, 214)):""","""def wood_floor_room(c, t, wallcol=(255, 196, 214), bed_on=True):""")
w=R(w,"X0, X1, TOP, FAR, n = -1500, 1500, -1560, 2500, fx.V.z + 60\n    quad(c, [(X0, TOP, FAR), (X1, TOP, FAR), (X1, 0, FAR), (X0, 0, FAR)], cols=[sh(wallcol, 1.04), sh(wallcol, .9)])","X0, X1, TOP, FAR, n = -1500, 1500, -2900, 2500, fx.V.z + 60\n    quad(c, [(X0, TOP, FAR), (X1, TOP, FAR), (X1, 0, FAR), (X0, 0, FAR)], cols=[sh(wallcol, 1.04), sh(wallcol, .9)])")
w=R(w,"cols=[(236, 226, 236), (255, 250, 250)])\n    quad(c, [(X0, 0, FAR)","cols=[(214, 180, 196), (240, 214, 224)])\n    quad(c, [(X0, 0, FAR)")
w=R(w,"""    def wall():
        win = RR(-1240, -1340, 760, 680, 24)""","""    def wall():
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
        win = RR(-1240, -1340, 760, 680, 24)""")
w=R(w,"""        shaded(c, RR(620, -470, 340, 120, 50), (255, 252, 244), 7)
        for i in range(6):
            fill(c, OV(780 + i * 130, -340, 34, 34), (255, 255, 255), 90)
    plane(c, 1900, bed)""","""        shaded(c, RR(620, -470, 340, 120, 50), (255, 252, 244), 7)
        for i in range(6):
            fill(c, OV(780 + i * 130, -340, 34, 34), (255, 255, 255), 90)
    if bed_on:
        plane(c, 1900, bed)
    else:
        p0 = pj(1090, 0, 1900)
        s0 = 900 / max(1900 - fx.V.z, 80)
        fill(c, RR(p0[0] - 520 * s0, p0[1] - 30 * s0, 1040 * s0, 60 * s0, 10), (120, 76, 50), 150)""")
# plaza: bring the market close, fill the sky
w=R(w,"""    plane(c, 7000, lambda: (E.cloud(c, -1800, -2100, 6), E.cloud(c, 1300, -2500, 5), E.cloud(c, 2700, -1600, 4)))
""","""    plane(c, 7000, lambda: (E.cloud(c, -1800, -2100, 6), E.cloud(c, 1300, -2500, 5), E.cloud(c, 2700, -1600, 4), E.cloud(c, -300, -3100, 5)))
    plane(c, 5600, lambda: blimp(c, t, -700 + 40 * math.sin(t * .6), -2500))
    plane(c, 5000, lambda: (hot_air(c, 1200, -2700 + 30 * math.sin(t), 1.6, PAL[0]), hot_air(c, -2000, -2150 + 30 * math.sin(t + 2), 1.2, PAL[3])))
    plane(c, 4800, lambda: island(c, 2200, -2100, t))
""")
w=R(w,"""    for k, (sx, lab, col) in enumerate(((-1450, 'PETS', (255, 90, 120)), (-500, 'TRADES', (60, 170, 255)), (500, 'SKINS', (150, 90, 240)), (1450, 'HATS', (40, 190, 150)))):
        plane(c, 3000, lambda sx=sx, lab=lab, col=col, k=k: (c.save(), c.translate(sx, 0), stall(c, col, lab, k), c.restore()))
    plane(c, 2500, lambda: (c.save(), c.translate(-180, 0), fountain_obj(c, t), c.restore()))""","""    for k, (sx, lab, col) in enumerate(((-1560, 'PETS', (255, 90, 120)), (-560, 'TRADES', (60, 170, 255)), (560, 'SKINS', (150, 90, 240)), (1560, 'HATS', (40, 190, 150)))):
        plane(c, 2500, lambda sx=sx, lab=lab, col=col, k=k: (c.save(), c.translate(sx, 0), c.scale(1.3, 1.3), stall(c, col, lab, k), c.restore()))
    plane(c, 2150, lambda: (c.save(), c.translate(-180, 0), fountain_obj(c, t), c.restore()))""")
w=R(w,"""def wood_floor_room(c, t, wallcol""","""def blimp(c, t, x, y):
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


def wood_floor_room(c, t, wallcol""")
# lair: fill the top and the floor
w=R(w,"cols, rows, w, h = 13, 8, 250, 186","cols, rows, w, h = 13, 15, 250, 186")
w=R(w,"px, py = -1625 + i * w, -1640 + j * h","px, py = -1625 + i * w, -2940 + j * h")
w=R(w,"""    plane(c, 1700, cables)
    p = pj(0, -800, 2600)
    glowdot(c, p[0], p[1], 1000, (60, 200, 255), 120)
""","""    plane(c, 1700, cables)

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
""")
open('world4.py','w').write(w)

s=open('short.py').read()
s=R(s,"def room(c, t, z=250, y=-520, x=0):\n    cam(x, y, z, 1000, 1.2)\n    wood_floor_room(c, t)","def room(c, t, z=250, y=-700, x=0, bed=True):\n    cam(x, y, z, 1000, 1.2)\n    wood_floor_room(c, t, bed_on=bed)")
s=R(s,"""    room(c, t, 460)
    actor(c, 1500, 330, 0, lambda: sis(c, up=120, mouth=.5, smug=1), .86, DAYK, ROSE)
    p = pj(330, -780, 1500)
    coin(c, p[0] + 60, p[1], 60, t * 6)
    actor(c, 880, -60, 200, lambda: nico(c, scared=1, mouth=1, up=140, tilt=-6), 1.0, DAYK, None, ao=40)""","""    room(c, t, 460, -640)
    actor(c, 1500, 360, 0, lambda: sis(c, up=120, mouth=.5, smug=1), .92, DAYK, ROSE)
    p = pj(360, -830, 1500)
    coin(c, p[0] + 70, p[1], 70, t * 6)
    actor(c, 880, -130, 40, lambda: nico(c, scared=1, mouth=1, up=140, tilt=-6), 1.0, DAYK, None, ao=40)""")
s=R(s,"""    burst(c, t, (40, 150, 240), (70, 180, 255), 540, 900, 16, .3)
    account_card(c, 540, 930, 1.12, 'NicoNine', 500, '5', 'Mia_Sells')
    stamp(c, 'SOLD', 540, 800, pop(t, w(0, 5)), (255, 40, 70), 170)""","""    soft_bg(c, lambda: room(c, 3.0, 300), 10)
    grade(c, (40, 20, 110), 90)
    account_card(c, 540, 880, 1.18, 'NicoNine', 500, '5', 'Mia_Sells')
    stamp(c, 'SOLD', 560, 1040, pop(t, w(0, 5)), (255, 40, 70), 170, plate=True)""")
s=R(s,"""def nico_head_shot(""","""def soft_bg(c, fn, r=12):
    c.saveLayer(None, skia.Paint(ImageFilter=skia.ImageFilters.Blur(r, r)))
    fn()
    c.restore()


def nico_head_shot(""")
s=R(s,"""    c.drawRect(BIG, skia.Paint(Shader=lin(0, 0, 0, H, [(70, 150, 250), (150, 220, 255)])))
    Wd.panel(c, 110, 300, 860, 1080, 'LOGIN', (255, 70, 90))""","""    soft_bg(c, lambda: room(c, 3.0, 1500, -760), 16)
    shaded(c, RR(30, 170, 1020, 1300, 40), (34, 30, 56), 10, .5)
    c.drawRect(skia.Rect.MakeXYWH(66, 206, 948, 1228), skia.Paint(Shader=lin(0, 206, 0, 1434, [(70, 150, 250), (150, 220, 255)])))
    for x, y, s_ in ((200, 1320, 1), (820, 1280, .8)):
        E.cloud(c, x, y, s_)
    shaded(c, RR(430, 1470, 220, 110, 10), (40, 36, 66), 7, .5)
    shaded(c, RR(280, 1570, 520, 34, 12), (60, 56, 90), 6, .5)
    shaded(c, RR(40, 1650, 1000, 150, 26), (60, 56, 96), 8, .5)
    for j in range(2):
        for i in range(13):
            fill(c, RR(70 + i * 73 + j * 16, 1668 + j * 60, 62, 48, 10), (120, 116, 170))
    Wd.panel(c, 110, 260, 860, 1080, 'LOGIN', (255, 70, 90))""")
s=R(s,"shaded(c, RR(170, 540, 740, 100, 22), (236, 238, 250), 5, .2)","fx.base.stroke(c, RR(170, 540, 740, 100, 22), 5, (160, 156, 200))")
s=R(s,"shaded(c, RR(170, 740, 740, 100, 22), (236, 238, 250), 5, .2)","fx.base.stroke(c, RR(170, 740, 740, 100, 22), 5, (160, 156, 200))")
s=R(s,"""    room(c, t, 860)
    actor(c, 1350, 0, 60, lambda: nico(c, mouth=1, up=70""","""    room(c, t, 800, -640)
    actor(c, 1350, 0, 0, lambda: nico(c, mouth=1, up=70""")
s=R(s,"""    room(c, t, 880, -520)
    actor(c, 1420, 0, 40, lambda: sis""","""    room(c, t, 800, -640)
    actor(c, 1420, 0, 0, lambda: sis""")
s=R(s,"actor(c, 470, 0, -160, lambda: nico(c, only_head=True, mouth=1, scared=1, tilt=4 * math.sin(t * 40)), 1.0,","actor(c, 470, 0, 350, lambda: nico(c, only_head=True, mouth=1, scared=1, tilt=4 * math.sin(t * 40)), 1.7,")
s=R(s,"tag(c, 'ToastLord99', *pj(0, -880, 1120), (255, 226, 120), 40)","tag(c, 'ToastLord99', *pj(0, -880, 1120), (255, 226, 120), 52)")
s=R(s,"plaza(c, t, 0, -420, 420)","plaza(c, t, 0, -640, 420)")
s=R(s,"""        burst(c, t, col, sh(col, 1.2), 540, 960, 16, .4)
        account_card(c, 540, 1000, 1.05, 'NicoNine', 500, price, seller)
        stamp(c, 'SOLD', 540, 880, pop(t, t0 + .42), (255, 40, 70), 160)
        day_title(c, day, min(u, .8))""","""        soft_bg(c, lambda: plaza(c, 3.0, 0, -700, 300), 9)
        grade(c, col, 80)
        for i, (x, cl) in enumerate(((120, PAL[3]), (960, PAL[0]))):
            s1.mini(c, x, 1860, 3.0, cl, PAL[(i * 3 + 2) % 7], 110, False, i)
        account_card(c, 540, 1010, 1.05, 'NicoNine', 500, price, seller)
        stamp(c, 'SOLD', 560, 1170, pop(t, t0 + .42), (255, 40, 70), 150, plate=True)
        day_title(c, day, min(u, .8), 520)""")
s=R(s,"""    burst(c, t, (255, 150, 30), (255, 196, 60), 540, 900, 16, .3)
    dn = 32""","""    soft_bg(c, lambda: plaza(c, 3.0, 0, -700, 300), 9)
    grade(c, (255, 150, 30), 70)
    crowd(c, t, 3, 1440, 170, 1.0, 0, 6, False)
    dn = 32""")
s=R(s,"""    actor(c, 1360, 0, 60, lambda: hacker(c, t, 6), 1.1, None, GREENK, ao=0)
    plane(c, 1300, lambda: (c.save(), c.translate(0, 60), hdesk(c, t), c.restore()))""","""    plane(c, 1800, lambda: (c.save(), c.scale(1.2, 1.2), hdesk(c, t), c.restore()))
    actor(c, 1360, 0, 60, lambda: hacker(c, t, 6), 1.1, None, GREENK, ao=0)""")
s=R(s,"actor(c, 1280, 0, 170, lambda: hacker(c, t, 0, True), 1.15, None, GREENK, shadow=0, ao=0)","actor(c, 1280, 0, 150, lambda: hacker(c, t, 0, True), 1.3, None, GREENK, shadow=0, ao=0)")
s=R(s,"    stamp(c, 'BANNED', 540, 860, pop(t, L(20)), (255, 40, 60), 170, -5)","    stamp(c, 'BANNED', 540, 860, pop(t, L(20)), (255, 40, 60), 160, -5, plate=True)")
s=R(s,"""    c.translate(180, 1860)
    c.scale(.92, .92)
    lit(c, lambda: sis(c, mouth=.2""","""    c.translate(200, 1560)
    c.scale(.84, .84)
    lit(c, lambda: sis(c, mouth=.2""")
s=R(s,"""    burst(c, t, (255, 90, 170), (255, 130, 200), 540, 900, 18, .4)
    k = back(clamp(u / .18))""","""    soft_bg(c, lambda: room(c, 3.0, 300), 9)
    grade(c, (255, 90, 170), 70)
    c.save()
    c.translate(320, 1880)
    c.scale(1.05, 1.05)
    nico(c, mouth=.7, up=120, look=(.6, -.6))
    c.restore()
    c.save()
    c.translate(790, 1860)
    c.scale(.95, .95)
    sis(c, mouth=.3, smug=1, up=4, lookv=(-.6, -.4))
    c.restore()
    k = back(clamp(u / .18))""")
s=R(s,"""    room(c, t, 240, -520)
    actor(c, 1320, -40, 0, lambda: sis(c, mouth=.7, smug=1, up=60), 1.0, DAYK, ROSE)
    if t > w(24, 4) - .05:
        stamp(c, 'SOLD', 780, 1000, pop(t, w(24, 4) - .05), (255, 40, 70), 150)
    actor(c, fx.V.z + 620, 0, 240, lambda: nico(c, only_head=True, mouth=1, scared=1, look=(0, -1)), 1.0, DAYK, None, shadow=0, ao=0) if t > w(24, 2) else None""","""    room(c, t, 240, -640, 0, False)
    bx = 620 + 900 * sm(.15, 1.5, u)

    def carried():
        c.save()
        c.translate(bx, -230 + 14 * math.sin(t * 12))
        shaded(c, RR(-430, -120, 860, 180, 40), (190, 130, 90), 9)
        shaded(c, RR(-410, -180, 820, 130, 50), (100, 170, 255), 8)
        shaded(c, RR(-380, -220, 280, 96, 44), (255, 252, 244), 7)
        c.restore()
        for i, x in enumerate((-360, 0, 360)):
            s1.mini(c, bx + x, 0, 1.3, PAL[(i * 2 + 1) % 7], PAL[(i * 3) % 7], 150, False, i + 3)
        tag(c, 'BedBuyer22', bx, -480, (255, 226, 120), 52)
    plane(c, 1700, carried)
    actor(c, 1320, -300, 0, lambda: sis(c, mouth=.7, smug=1, up=60), 1.0, DAYK, ROSE)
    if t > w(24, 2):
        stamp(c, 'SOLD', 780, 860, pop(t, w(24, 2)), (255, 40, 70), 130, plate=True)
    if t > w(24, 3):
        actor(c, fx.V.z + 620, -60, 70, lambda: nico(c, only_head=True, mouth=1, scared=1, look=(.8, -.4)), 1.0, DAYK, None, shadow=0, ao=0)""")
open('short.py','w').write(s)
print('missed',bad)
