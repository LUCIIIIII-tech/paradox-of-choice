bad=[]
def R(s,a,b):
    if a not in s: bad.append(a[:64]); return s
    return s.replace(a,b)
s=open('short.py').read()
s=R(s,"stamp(c, 'SOLD', 560, 1040, pop(t, w(0, 5)), (255, 40, 70), 170, plate=True)","stamp(c, 'SOLD', 350, 800, pop(t, w(0, 5)), (255, 40, 70), 112, plate=True)")
s=R(s,"stamp(c, 'SOLD', 560, 1170, pop(t, t0 + .42), (255, 40, 70), 150, plate=True)","stamp(c, 'SOLD', 330, 960, pop(t, t0 + .42), (255, 40, 70), 104, plate=True)")
s=R(s,"        spikes(c, L(17) + .68, t, p[0], p[1], 620, (255, 240, 170))\n","        ring(c, L(17) + .68, t, p[0], p[1], 700, (255, 255, 255), 34)\n        fx.dust(c, L(17) + .68, t, p[0], p[1] + 300, 16, 1.1, (255, 214, 240))\n")
s=R(s,"stamp(c, 'BAIT', 540, 500, k, (255, 214, 60), 170, -6)","stamp(c, 'BAIT', 540, 500, k, (235, 150, 0), 170, -6, plate=True)")
s=R(s,"    shaded(c, RR(-460, -190, 920, 380, 60), (250, 248, 255), 11, .4)\n    text(c, 'YOU', 44, -390, -96,","    q = RR(-460, -190, 920, 380, 60)\n    fill(c, q, (255, 255, 255))\n    fx.base.stroke(c, q, 10)\n    avatar(c, -350, -100, 62, E.HOOD, E.HAIR)\n    text(c, 'YOU', 54, -270, -82, (96, 86, 140), 0, left=True)\n    text(c, 'just now', 36, 120, -82, (150, 146, 180), 0, left=True)\n    c.translate(0, 20)\n    if False:\n        pass\n    text(c, '', 44, -390, -96,")
open('short.py','w').write(s)

w=open('world4.py').read()
w=R(w,"""    def cables():
        for i in range(9):
            q = skia.Path()
            q.moveTo(-1300 + i * 40, -8)
            q.cubicTo(-600, 40 + i * 12, 300, -40 - i * 10, 1300 - i * 44, 12)
            fx.base.stroke(c, q, 18, OUT)
            fx.base.stroke(c, q, 10, PAL[i % 7])
    plane(c, 1700, cables)
""","""    # glossy floor: the screens reflect in it
    for i in range(13):
        col = PAL[i % 7]
        x0 = -1625 + i * 250
        quad(c, [(x0, 0, FAR), (x0 + 230, 0, FAR), (x0 + 230, 0, FAR - 1500), (x0, 0, FAR - 1500)], cols=[(mix(col, (255, 40, 70), ban), 120), (col, 0)])
    # cable bundles running across the floor toward the camera
    for i in range(6):
        pts = [pj(-1500 + i * 70, 0, 2300), pj(-900 + i * 60, 0, 1500 - i * 40), pj(200 + i * 80, 0, 1250), pj(1400 - i * 40, 0, 2000)]
        q = skia.Path()
        q.moveTo(*pts[0])
        q.cubicTo(*pts[1], *pts[2], *pts[3])
        s0 = 900 / max(1400 - fx.V.z, 200)
        fx.base.stroke(c, q, 26 * s0, OUT)
        fx.base.stroke(c, q, 15 * s0, PAL[i])
        fx.base.stroke(c, q, 4 * s0, (255, 255, 255), 130)
""")
open('world4.py','w').write(w)

m=open('../short-003/mix.py').read()
m=m.replace('Short 003','Short 004')
m=m.replace("'daredevil.mp3'","'techno-fest.mp3'").replace('else 50.0','else 40.0')
m=m.replace("END = round(TL[-1]['end'] + .35, 2)","END = round(TL[-1]['end'] + .3, 2)")
m=m.replace("f'voice/{i:02d}.mp3'","f'voice/{i:02d}.wav'")
m=m.replace("equalizer=f=3200:t=q:w=1.2:g=2.2","equalizer=f=3000:t=q:w=1.2:g=3.5").replace("acompressor=threshold=-20dB:ratio=2.6:attack=8:release=120:makeup=2","acompressor=threshold=-24dB:ratio=4:attack=5:release=80:makeup=5")
a=m.index("a, b = L(17) - .1, L(18) - .02")
b=m.index("M = m * g[:, None]")
m=m[:a]+"a, b = L(15), L(16) + .3\nz = np.clip((t - a) / .1, 0, 1) * np.clip((b - t) / .03, 0, 1)\ng *= 1 - .45 * z\n"+m[b:]
a=m.index("WALL = T(1, 3) - .02")
b=m.index("seen = set()")
C='''# (time, sound, volume, pan, longest length in seconds)
CUES = [
    (.02, 'intro-impact', .54, 0, 1), (.04, 'bubble-pop', .3, .3, .2), (T(0, 4) - .03, 'shutter-hard', .46, 0, .2), (T(0, 5), 'metal-hammer', .5, 0, .4), (T(0, 9), 'success', .3, 0, .4), (T(0, 11) - .05, 'text-glitch', .34, 0, .25), (T(0, 11), 'wind-storm', .22, 0, .7), (T(0, 14), 'zoom-impact', .4, 0, .4),
    (L(1) - .1, 'swipe-zoom', .36, -.3, .3), (L(1) + .05, 'logo-impact', .42, 0, .5), (L(2), 'mouse-click', .44, .2, .15), (L(2) + .1, 'typing', .22, .2, .35), (T(2, 1), 'click-error', .46, 0, .4), (T(2, 3) - .03, 'hard-pop', .3, 0, .15), (T(2, 6), 'bubble-click', .3, -.3, .15),
    (L(3) - .1, 'tr-swoosh', .34, .4, .3), (T(3, 1), 'lens-af', .28, 0, .2), (T(3, 4), 'scifi-confirm', .36, .4, .25), (T(3, 4) + .02, 'sparkle-poof', .3, .4, .4),
    (L(4) - .02, 'electro-hit', .56, 0, .6), (L(4), 'space-impact', .4, 0, .6),
    (L(5) - .05, 'sparkle-sweep', .3, 0, .6), (T(5, 4), 'open-impact', .42, 0, .6), (L(6) - .03, 'pop-whoosh', .32, -.3, .25), (L(6) + .2, 'msg-pop', .28, .4, .15), (L(6) + .5, 'water-spell', .22, -.3, .4), (L(6) + .9, 'bubbles', .26, .3, .5),
    (L(7) - .12, 'tr-fast', .4, .5, .3), (L(7) + .02, 'logo-x', 0, 0, 0), (L(7) + .42, 'staple', .5, 0, .2), (L(7) + .44, 'bass-hit', .42, 0, .4),
    (L(8) - .05, 'paper-slide', .36, -.3, .3), (L(8) + .42, 'metal-lock', .46, 0, .3), (L(8) + .44, 'bass-pulse', .4, 0, .4),
    (L(9) - .12, 'tr-cine-fast', .38, .5, .3), (T(9, 3), 'big-impact', .56, 0, .8), (T(9, 3) + .02, 'trailer-whoosh-impact', .34, 0, .6), (T(9, 5), 'storm-wind', .2, 0, .9), (T(9, 8), 'sword-metal', .26, .4, .25), (T(9, 8) + .2, 'sword-armor', .26, -.4, .25),
    (L(10) + .23, 'plank-drop', .4, 0, .3), (L(10) + .25, 'power-bass', .4, 0, .4), (T(10, 3), 'scifi-click', .36, 0, .2),
    (L(11) - .14, 'tr-tunnel', .36, 0, .4), (L(11), 'gear-turn', .3, 0, .8), (L(11) + .3, 'buzz-glitch', .26, .3, .3), (L(11) + .8, 'heartbeat', .36, 0, .6),
    (L(12) - .05, 'suspense-hit', .5, 0, .7), (L(12) + .1, 'charge-hum', .24, 0, .8), (L(13) - .03, 'tr-windy', .34, -.4, .3), (L(13) + .2, 'elec-typing', .24, 0, .8), (T(13, 3), 'tech-alert', .36, 0, .6), (T(13, 3) + .02, 'metal-plate', .4, 0, .3),
    (L(14) - .05, 'fire-swoosh', .4, .3, .35), (L(14) + .3, 'air-woosh', .3, -.3, .3),
    (L(15) - .03, 'lens-shutter', .34, 0, .2), (L(15) + .4, 'intense-hum', .26, 0, 1.4), (T(15, 6) - .02, 'metal-explosion', .54, 0, .8), (T(15, 6), 'thunder', .3, 0, .7),
    (L(16) - .08, 'light-sweep', .4, 0, .5), (L(16) + .02, 'mystery-drum', .46, 0, .5),
    (L(17) - .1, 'tr-vacuum', .36, 0, .3), (L(17) + .68, 'glass-hit', .42, 0, .3), (L(17) + .7, 'reverse-impact', .4, 0, .4), (L(17) + .72, 'sparkle-whoosh', .34, 0, .5),
    (T(18, 1) - .03, 'static-whoosh', .3, 0, .3), (T(18, 1) + .1, 'plasma-up', .3, -.3, .4), (T(18, 3), 'power-up', .32, .3, .4), (T(18, 6), 'shockwave', .46, 0, .5), (T(18, 6) + .02, 'rocks', .24, 0, .3),
    (L(19) - .03, 'glitch-small', .3, 0, .25), (T(19, 2), 'logo-x2', 0, 0, 0), (T(19, 2) + .01, 'metal-woosh', .4, 0, .4), (T(19, 4), 'phone-typing', .22, 0, .6), (T(19, 7), 'spell-whoosh', .3, 0, .4),
    (L(20) - .04, 'metal-x', 0, 0, 0), (L(20) - .02, 'lightning', .4, 0, .7), (L(20), 'bomb-drop', .4, 0, .3), (L(20) + .02, 'shutter', .4, 0, .15), (L(20) + .4, 'rocket-whoosh', .34, .3, .6), (L(20) + .7, 'fast-paging', .34, -.3, .7),
    (L(21) - .12, 'sparkle-x', 0, 0, 0), (L(21) - .1, 'wind-swoosh', .34, 0, .35), (L(21) + .05, 'energy-flow', .22, 0, .7),
    (L(22) - .02, 'shutter-digital', .3, 0, .15), (T(22, 2), 'mk2', 0, 0, 0), (T(22, 2) + .01, 'tape', .3, 0, .2), (T(22, 3), 'glass-metal', .32, .3, .25),
    (L(23) - .1, 'sweep-short', .34, 0, .3), (T(23, 1), 'slow-typing', .32, 0, .3), (T(23, 4), 'autofocus', .26, 0, .2),
    (L(24) - .05, 'sweep-pass', .32, .4, .3), (L(24) + .1, 'pencil', .18, .4, .6), (T(24, 2), 'shutter-long', .44, 0, .25), (T(24, 2) + .02, 'zoom-x', 0, 0, 0), (T(24, 3), 'drama-riser', .26, 0, .4), (T(24, 4), 'hard-x', 0, 0, 0), (T(24, 4) + .02, 'blow', .36, 0, .3),
]
'''
import re
C=re.sub(r",? *\([^()]*(?:\([^()]*\))?[^()]*'[a-z0-9-]+-?x?2?', 0, 0, 0\)", "", C)
C=re.sub(r"\(T?L?\(\d+(?:, \d+)?\)(?: [+-] [.\d]+)?, '[a-z0-9-]+', 0, 0, 0\),? ?", "", C)
m=m[:a]+C+m[b:]
m=m.replace("# (time, sound, volume, pan, longest length in seconds)\n# (time, sound, volume, pan, longest length in seconds)\n","# (time, sound, volume, pan, longest length in seconds)\n")
open('mix.py','w').write(m)
print('missed',bad)
