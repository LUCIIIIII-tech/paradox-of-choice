# Sound: score bed + room + foley, all placed from timing.json and events.json, ducked under the narrator.
import json, os, sys
import numpy as np, soundfile as sf
from scipy.signal import fftconvolve

LIB = os.environ.get('LIB', 'C:/Users/Luciiii/lemo-opuscar')
sys.path.insert(0, f'{LIB}/core/audio')
import sfx
from sfx import SR, add, bp, lp, hp, noise, compress, limit

H = os.path.dirname(os.path.abspath(__file__))
T = json.load(open(f'{H}/timing.json'))
EV = json.load(open(f'{H}/events.json'))['ev']
LN = {l['id']: l for l in T['lines']}
DUR = T['dur']; N = int(DUR * SR); t = np.arange(N) / SR
at = lambda i, w=0: T['words'][LN[i]['w0'] + w]['t']
end = lambda i: LN[i]['t'] + LN[i]['dur']
rng = np.random.default_rng(7)

v, sr = sf.read(f'{H}/voice.wav'); assert sr == SR
v = np.pad(v, (0, max(0, N - len(v))))[:N]
v = hp(v, 80); v = compress(v / np.abs(v).max() * .85, thr=.18, ratio=2.8); v *= .66 / np.abs(v).max()

# tension curve 0..1 through the film
pts = [(0, .2), (at('h1'), .3), (at('h11'), .5), (LN['r1a']['t'], .35), (LN['r2f']['t'], .7), (LN['r3a']['t'], .4), (LN['s1']['t'], .5), (LN['s8']['t'], .85), (LN['r4e']['t'], .95), (LN['r5a']['t'], .6), (LN['r5i']['t'], 1), (LN['r6a']['t'], .35), (LN['r6i']['t'], .2), (LN['r7a']['t'], .12), (LN['r7i']['t'], .4), (LN['v1']['t'], .6), (LN['v8']['t'], 1), (LN['v10']['t'], 1), (LN['v11']['t'], .15), (DUR, .2)]
ten = np.interp(t, [p[0] for p in pts], [p[1] for p in pts])

# score: dark minor pad, slow beating lows, a pulse that wakes with the tension
def pad(freqs):
    o = np.zeros(N)
    for f, a in freqs:
        for d in (-.35, .35):
            ph = 2 * np.pi * (f + d) * t + .9 * np.sin(2 * np.pi * .11 * t)
            o += a * (np.sin(ph) + .3 * np.sin(2 * ph) + .12 * np.sin(3 * ph))
    return o
A = pad([(55, 1), (82.4, .5), (110, .5), (130.8, .35), (164.8, .22)])
Bm = pad([(49, 1), (73.4, .5), (98, .5), (116.5, .35), (146.8, .22)])
swap = .5 + .5 * np.sin(2 * np.pi * t / 37)
bed = A * swap + Bm * (1 - swap)
bed = lp(bed, 900) / np.abs(bed).max()
air = bp(noise(DUR)[:N], 200, 900); air /= np.abs(air).max()
day = np.interp(t, [LN['r7b']['t'] - .3, LN['r7b']['t'] + .4, LN['v1']['t'] - .4, LN['v1']['t']], [0, 1, 1, 0])
pulse = np.zeros(N); step = 1.04
for x in np.arange(at('h1'), DUR, step):
    i = int(x * SR); n = int(.5 * SR)
    if i + n < N:
        tt = np.arange(n) / SR; pulse[i:i + n] += np.sin(2 * np.pi * 46 * tt) * np.exp(-tt / .1)
music = (bed * (.34 + .5 * ten) + air * .07 + pulse * .55 * np.clip(ten - .3, 0, 1) / .7) * (1 - .75 * day)
# morning: a thin, wrong-feeling high tone, far away
music += .05 * day * np.sin(2 * np.pi * 880 * t) * (.6 + .4 * np.sin(2 * np.pi * .33 * t))
# room: refrigerator hum and house tick at night, birds by day
room = (.05 * np.sin(2 * np.pi * 120 * t) + .03 * np.sin(2 * np.pi * 240 * t)) * (1 - day)
birds = np.zeros(N)
for x in np.arange(LN['r7b']['t'], LN['v1']['t'] - 1, .7):
    x += rng.uniform(0, .5); i = int(x * SR); n = int(.14 * SR)
    if i + n < N:
        tt = np.arange(n) / SR; f = rng.uniform(2600, 4200); birds[i:i + n] += np.sin(2 * np.pi * (f + 900 * np.sin(2 * np.pi * 14 * tt)) * tt) * np.hanning(n) * rng.uniform(.3, .7)

# duck under the voice
e = np.abs(v); k = int(.14 * SR); e = np.convolve(e, np.ones(k) / k, 'same')
duck = 1 - .68 * np.clip(e / (e.max() + 1e-9) * 2.6, 0, 1)
bedL = (music + room + birds * .1) * duck * .3
buf = np.zeros((N, 2)); fx = np.zeros((N, 2))
buf[:, 0] += bedL; buf[:, 1] += bedL

# foley
def metal(vv=1.0, f0=3100):
    n = int(.5 * SR); tt = np.arange(n) / SR; o = np.zeros(n)
    for r, a, tau in ((1, 1, .07), (1.51, .7, .05), (2.13, .5, .035), (2.87, .3, .02)):
        o += a * np.sin(2 * np.pi * f0 * r * tt) * np.exp(-tt / tau)
    return o / np.abs(o).max() * vv
def jingle(at_, dur=.5, g=.5):
    for _ in range(9):
        add(fx, metal(rng.uniform(.3, .7), rng.uniform(2600, 5200)), at_ + rng.uniform(0, dur), g, rng.uniform(-.3, .3))
def thud(at_, g=1, f=48): add(fx, sfx.thump(1.0, f), at_, g, 0)
def click(at_, g=.3, p=1.0): add(fx, sfx.click(p, 1.0), at_, g, 0)
def static(at_, d, g=.26):
    x = hp(noise(d + .05), 900); gate = np.repeat(rng.uniform(.25, 1, len(x) // 700 + 1), 700)[:len(x)]
    add(fx, x / np.abs(x).max() * gate * np.minimum(1, np.linspace(6, 0, len(x))), at_, g, 0)
def whoosh(at_, d, g=.2): add(fx, sfx.whoosh(max(.2, d * 1.3), .7), at_ - d * .6, g, 0)
def paw(at_, g=.07): add(fx, sfx.click(1.6, .6), at_, g, rng.uniform(-.2, .2))
def foot(at_, g=.12): add(fx, lp(noise(.09), 300) * np.exp(-np.arange(int(round(.09 * SR))) / SR / .03), at_, g, 0)
def engine(a, b, g, lo=38):
    n = int((b - a) * SR); tt = np.arange(n) / SR
    x = sum(np.sin(2 * np.pi * lo * m * tt + rng.uniform(0, 6)) / m for m in (1, 2, 3, 4)) * np.hanning(n) * (1 + .3 * np.sin(2 * np.pi * 11 * tt))
    add(fx, x / np.abs(x).max(), a, g, .2)

for ev in EV:
    a, ty = ev['t'], ev['type']
    if ty == 'whoosh': whoosh(a, ev['d'])
    elif ty == 'flash': whoosh(a, .3, .3); thud(a, .35, 60)
    elif ty == 'glitch': static(a, ev['dur']); thud(a, .6, 52)
    elif ty == 'rule': thud(a, 1, 44); click(a + 1.05, .34, 1.1); click(a + .02, .1)
    elif ty == 'tick': click(a, .2, .7)
    elif ty == 'carflash':
        click(a, .4, 1.4)
        n = int(.09 * SR); tt = np.arange(n) / SR; add(fx, np.sin(2 * np.pi * 2300 * tt) * np.hanning(n), a, .22, .25)

# keys
k = at('h1', 16); add(fx, metal(.55), k, 1, -.2); add(fx, metal(.3, 3620), k + .09, 1, -.2)
jingle(at('r2e', 3), .5, .55)
add(fx, metal(.3, 2800), at('h3') + .7, .5, 0)
add(fx, metal(.3, 3400), at('r6g') + .9, .6, 0); add(fx, lp(noise(.3), 500), at('r6g') + .7, .1, 0)
# hand closing: cloth and muffle
add(fx, bp(noise(.5), 300, 1600) * np.hanning(int(round(.5 * SR))), at('r2c') + .2, .05, 0)
# what answers: two distant knocks
thud(end('r2f') + .1, .5, 70); thud(end('r2f') + .42, .42, 70)
# stair-soft paws and bare feet on the long take
for x in np.arange(at('r3e') + .3, at('r3k', 4), .3): paw(x); foot(x + .15, .1)
for x in np.arange(at('h5') + .1, at('h6') - .1, .28): paw(x, .09)
for x in np.arange(at('r3c'), at('r3d') - .1, .3): paw(x, .09)
# headlights: relay clunk, a hum that should not be there
thud(at('s3') - .05, .45, 90); click(at('s3') - .05, .4, .8)
hum = np.sin(2 * np.pi * 180 * np.arange(int((end('s8') - at('s4')) * SR)) / SR); add(fx, hum * np.hanning(len(hum)), at('s4'), .03, .2)
# phone
for w in (at('r5c'), at('r5e')):
    n = int(.42 * SR); tt = np.arange(n) / SR; add(fx, np.sin(2 * np.pi * 170 * tt) * (np.sin(2 * np.pi * 9 * tt) > 0) * np.hanning(n), w, .34, 0)
    add(fx, metal(.28, 1800), w + .02, .5, 0)
click(at('r5g', 4), .25, 1.2)
# the reveal: car out, car back, door, steps, the lock
engine(at('v4') + .1, LN['v5']['t'] - .2, .24); engine(at('v6') - .4, at('v7') + .1, .24)
add(fx, sfx.clack(.7, 1.0), at('v7') + .2, .4, .3)
for x in np.arange(at('v8') + .1, at('v9') - .2, .52): foot(x, .3)
a0 = at('v9') + .75
for x in np.arange(a0, end('v10') + .05, .11):
    add(fx, sfx.clack(rng.uniform(.9, 1.5), .9), x, .34, 0); add(fx, metal(.14, rng.uniform(2200, 3400)), x, .5, 0)
# morning
for x in np.arange(LN['r7h']['t'], LN['r7i']['t'] - .1, .36): foot(x, .1)
n = int(.1 * SR)
for i in range(16):
    x = at('r7i', 9) + i * .135
    click(x, .1, 1.3)
thud(end('r7i') - .1, .9, 44)

# a small dark room on the effects
ir = rng.standard_normal(int(.9 * SR)) * np.exp(-np.arange(int(.9 * SR)) / SR / .22); ir /= np.abs(ir).sum() ** .5 * 12
wet = np.stack([fftconvolve(fx[:, c], ir)[:N] for c in (0, 1)], 1) * .5
buf += fx + wet
buf[:, 0] += v; buf[:, 1] += v

# the one second of nothing, then black
s1 = int((LN['v11']['t'] - .2) * SR); s0 = s1 - SR
fade = int(.03 * SR)
buf[s0 - fade:s0] *= np.linspace(1, 0, fade)[:, None]; buf[s0:s1] = 0
buf[s1:s1 + fade] *= np.linspace(0, 1, fade)[:, None]

buf = np.stack([limit(buf[:, c], .8) for c in (0, 1)], 1)
buf[-int(.5 * SR):] *= np.linspace(1, 0, int(.5 * SR))[:, None]
sf.write(f'{H}/mix.wav', buf, SR, subtype='PCM_24')
rv = lambda a: 20 * np.log10(np.sqrt((a ** 2).mean()) + 1e-9)
print('mix', round(N / SR, 2), 'voice rms', round(rv(v[np.abs(v) > .01]), 1), 'bed rms', round(rv(bedL), 1), 'peak', round(float(np.abs(buf).max()), 3))
