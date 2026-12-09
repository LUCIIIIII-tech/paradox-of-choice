"""OFW original score: felt piano (3/4, 66 bpm) + string pad, from the Kwentong Pilipino 'Parehong Bench' score engine.
Follows the reel: arrival (sparse B minor) -> the flashback years (warm D major waltz + music box) -> Saudi, the call, the missed moments
(minor, strings) -> the night sala (held notes) -> the drawings (theme returns, minor, strings) -> "salamat po" (silence, then one D major chord)
-> the end (sparse major, unresolved).  python score.py -> out/score.wav (no loudness norm; mix.py ducks it under the voice)"""
import os, json, wave, numpy as np
from scipy.signal import fftconvolve, lfilter
HERE = os.path.dirname(os.path.abspath(__file__)); SR = 48000
TL = json.load(open(os.path.join(HERE, 'timeline.json'), encoding='utf-8')); LN = {l['id']: l for l in TL['lines']}
DUR = TL['dur'] + 1.6; N = int(DUR * SR)
T0 = lambda i: LN[i]['t0']; E = lambda i: LN[i]['t1']
def W(lid, w):
    for x in LN[lid]['words']:
        if x[0].lower().strip('.,!?\'"').replace('-', '').startswith(w): return x[1]
    return LN[lid]['t0']
out = np.zeros((N, 2), np.float32); rng = np.random.default_rng(2014)
def midi(n): return 440. * 2 ** ((n - 69) / 12)
def piano(n, vel=.6, dur=3.5):
    f = midi(n); L = int(dur * SR); t = np.arange(L) / SR; y = np.zeros(L); B = .0004
    for k in range(1, 12):
        fk = f * k * np.sqrt(1 + B * k * k)
        if fk > 16000: break
        y += np.sin(2 * np.pi * fk * t) * (1 / k ** 1.6) * np.exp(-t * (1.1 + k * .55 + f / 900))
    att = np.minimum(1, t / .006); y = lfilter([.35], [1, -.65], y * att)   # felt: soft hammer, darker top
    return (y * vel * .5).astype(np.float32)
def musicbox(n, vel=.3, dur=2.5):
    f = midi(n); L = int(dur * SR); t = np.arange(L) / SR
    y = (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * f * 4.2 * t) * np.exp(-t * 9)) * np.exp(-t * 2.6) * np.minimum(1, t / .002)
    return (y * vel * .22).astype(np.float32)
def place(y, t, pan=0., g=1.):
    i = int(t * SR); y = y[:max(0, N - i)]
    if i < 0 or not len(y): return
    out[i:i + len(y), 0] += y * g * (1 - pan) * .7; out[i:i + len(y), 1] += y * g * (1 + pan) * .7
def note(n, t, vel=.6, dur=3.5, pan=0.): place(piano(n, vel, dur), t, pan)
def pad(notes, t0, t1, g=.05):
    L = int((t1 - t0) * SR); t = np.arange(L) / SR; y = np.zeros(L)
    for n in notes:
        for det in (-.12, 0, .1): y += np.sin(2 * np.pi * midi(n) * (1 + det / 100) * t + rng.uniform(0, 6)) + .3 * np.sin(2 * np.pi * 2 * midi(n) * t)
    env = np.minimum(1, t / 2.0) * np.minimum(1, (L / SR - t) / 2.0)
    y = lfilter([.08], [1, -.92], y * env) * g; i = int(t0 * SR); y = y[:N - i]
    out[i:i + len(y), 0] += y; out[i:i + len(y), 1] += np.roll(y, 240)
BEAT = 60 / 66; BAR = BEAT * 3
Bm, G, D, A, Em, Fs = [35, 54, 59, 62], [31, 55, 59, 62], [38, 54, 57, 62], [33, 52, 57, 61], [40, 55, 59, 64], [42, 54, 58, 61]
MINOR = [Bm, G, D, A, Bm, Em, Fs, Bm]; MAJOR = [D, G, A, D, Bm, G, A, D]
THEME_m = [[74, 73, 71], [71, 69], [66, 69, 74], [73], [74, 76, 74], [71, 67], [66, 70, 73], [71]]
THEME_M = [[78, 76, 74], [74, 71], [73, 76, 81], [78], [78, 79, 78], [74, 71], [73, 76, 73], [74]]
def waltz(t, ch, mel, vel, box=False, sparse=False, strings=0.):
    note(ch[0], t, vel * .8, 3.2, -.3)
    if not sparse:
        for b in (1, 2):
            for n in ch[1:]: note(n, t + b * BEAT, vel * .38, 1.4, -.1)
    for k, n in enumerate(mel):
        tt = t + k * BAR / len(mel); note(n, tt, vel, 2.6, .2)
        if box: place(musicbox(n + 12, .8), tt + .01, .35)
    if strings: pad([n + 12 for n in ch[1:]], t, min(DUR, t + BAR + 1.6), strings)
sal = W('c2', 'salamat')
SEC = [(0, T0('b1'), 'arrive'), (T0('b1'), T0('x1'), 'gold'), (T0('x1'), T0('r2'), 'alone'), (T0('r2'), T0('r3'), 'night'), (T0('r3'), sal - .3, 'drawings'), (E('c2') + .2, DUR - 1.5, 'end')]
for a, b, kind in SEC:
    t = a + (.3 if kind == 'arrive' else 0); bar = 0
    while t < b - .3:
        i = bar % 8
        if kind == 'arrive': waltz(t, MINOR[i], THEME_m[i][:1], .34, sparse=True)
        elif kind == 'gold': waltz(t, MAJOR[i], THEME_M[i], .46, box=True)
        elif kind == 'alone': waltz(t, MINOR[i], THEME_m[i], .36, sparse=True, strings=.035)
        elif kind == 'night': note(MINOR[i][0], t, .28, 4.5, -.2); note(THEME_m[i][0], t + BEAT, .22, 4.5, .2)
        elif kind == 'drawings': waltz(t, MINOR[i], THEME_m[i], .42, strings=.05)
        else: waltz(t, MAJOR[i], THEME_M[i][:2], .32, box=bar % 2 == 0, sparse=True, strings=.04)
        t += BAR; bar += 1
for n, d in ((38, 0), (54, .25), (62, .5), (69, .8)): note(n, sal + .9 + d, .34, 5.0, -.1 + d * .3)   # after "salamat po": one open D chord
pad([62, 66, 69], sal + .9, sal + 6, .05)
L = int(2.6 * SR); ti = np.arange(L) / SR; ir = rng.standard_normal((L, 2)) * np.exp(-ti * 2.4)[:, None]; ir[0] = 1
mus = out + (np.stack([fftconvolve(out[:, c], ir[:, c])[:N] for c in (0, 1)], 1) * .12).astype(np.float32)
mus = mus / (np.abs(mus).max() + 1e-9) * .75
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
with wave.open(os.path.join(HERE, 'out', 'score.wav'), 'wb') as wf:
    wf.setnchannels(2); wf.setsampwidth(2); wf.setframerate(SR); wf.writeframes((np.clip(mus, -1, 1) * 32767).astype('<i2').tobytes())
print('score', round(DUR, 2), 's')
