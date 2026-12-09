# Sample mix: drone (ducked under the voice) + foley from events.json + compressed voice -> mix.wav
import json, os, sys
import numpy as np, soundfile as sf, soxr

LIB = os.environ.get('LIB', 'C:/Users/Luciiii/lemo-opuscar')
sys.path.insert(0, f'{LIB}/core/audio')
import sfx
from sfx import SR, add, bp, lp, hp, noise, env_exp, t_, compress, limit, brown

H = os.path.dirname(os.path.abspath(__file__))
T = json.load(open(f'{H}/timing.json'))
EV = json.load(open(f'{H}/events.json'))['ev']
DUR = T['dur']
N = int(DUR * SR)
buf = np.zeros((N, 2))

# voice
v, sr = sf.read(f'{H}/out/voice.wav')
v = soxr.resample(v, sr, SR)
v = hp(v, 70)
v = compress(v / np.abs(v).max() * .8, thr=.2, ratio=3)
v *= .62 / np.abs(v).max()
vb = np.zeros(N)
s = int(T['start'] * SR)
n = min(len(v), N - s)
vb[s:s + n] = v[:n]

# drone: two detuned lows with harmonics, a slow beat, a thin dark air bed
t = np.arange(N) / SR
d = np.zeros(N)
for f, a in ((55, 1), (55.4, .8), (82.6, .34), (110.3, .22), (165.2, .1)):
    d += a * np.sin(2 * np.pi * f * t + 2 * np.sin(2 * np.pi * .13 * t))
d *= .75 + .25 * np.sin(2 * np.pi * .4 * t)
air = bp(noise(DUR)[:N], 180, 700) * .35
d = d / np.abs(d).max() * .5 + air / np.abs(air).max() * .08

# duck the drone under the voice (slow follower)
e = np.abs(vb)
k = int(.12 * SR)
e = np.convolve(e, np.ones(k) / k, 'same')
duck = 1 - .55 * np.clip(e / (e.max() + 1e-9) * 2.2, 0, 1)
fade = np.clip(t / .25, 0, 1)
d = d * duck * fade * .13
buf[:, 0] += d
buf[:, 1] += d


def metal(v=1.0, f0=3100):
    o = np.zeros(int(.5 * SR))
    tt = np.arange(len(o)) / SR
    for r, a, tau in ((1, 1, .07), (1.51, .7, .05), (2.13, .5, .035), (2.87, .3, .02)):
        o += a * np.sin(2 * np.pi * f0 * r * tt) * np.exp(-tt / tau)
    return o / np.abs(o).max() * v


for e_ in EV:
    at = e_['t']
    if e_['type'] == 'clink':
        add(buf, metal(.5), at, 1, -.25)
    elif e_['type'] == 'clink2':
        add(buf, metal(.3, 3620), at, 1, -.25)
    elif e_['type'] == 'cut':
        add(buf, sfx.whoosh(.22, .5), at - .1, .22, 0)
    elif e_['type'] == 'thud':
        add(buf, sfx.thump(1.0, 52), at, .95, 0)
    elif e_['type'] == 'glitch':
        g = hp(noise(e_['dur'] + .05), 900)
        gate = np.repeat(np.random.default_rng(3).uniform(.25, 1, len(g) // 700 + 1), 700)[:len(g)]
        tail = np.minimum(1, np.linspace(6, 0, len(g)))
        add(buf, g / np.abs(g).max() * gate * tail, at, .34, 0)

rv = lambda a: 20 * np.log10(np.sqrt((a ** 2).mean()) + 1e-9)
print('voice rms (voiced)', round(rv(vb[np.abs(vb) > .01]), 1), 'drone rms', round(rv(d), 1))
buf[:, 0] += vb
buf[:, 1] += vb
buf = limit(buf, .95) if buf.ndim == 1 else np.stack([limit(buf[:, 0], .95), limit(buf[:, 1], .95)], 1)
buf[-int(.04 * SR):] *= np.linspace(1, 0, int(.04 * SR))[:, None]
sf.write(f'{H}/mix.wav', buf, SR, subtype='PCM_24')
print('mix', len(buf) / SR, 'peak', np.abs(buf).max())
