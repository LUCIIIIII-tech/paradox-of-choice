"""Sound for ANG BALON -> out/mix.wav (48 kHz stereo).
Voices at their timeline positions; a low bed that ducks under every line; real SFX on the picture's beats:
the well (wind, drips, a far night forest), the snake (hiss), the rats (squeaks, rustle), counters and stamps.
Usage: python mix.py"""
import os, json, subprocess, wave, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); SR = 48000
KIT = 'C:/Users/Luciiii/.claude/skills/ai-update-styles/kit'
TL = json.load(open(os.path.join(HERE, 'timeline.json'), encoding='utf-8')); LN = {l['id']: l for l in TL['lines']}
DUR = TL['dur'] + 1.6; N = int(DUR * SR)


def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)


def put(buf, y, t, gain=1.0):
    i = int(max(0, t) * SR); y = y[:max(0, N - i)]; buf[i:i + len(y)] += y * gain


def W(lid, w):
    for x in LN[lid]['words']:
        if x[0].lower().strip('.,!?\'"').replace('-', '').startswith(w): return x[1]
    return LN[lid]['t0']


T0 = lambda lid: LN[lid]['t0']
E = lambda lid: LN[lid]['t1']

voice = np.zeros(N)
for l in TL['lines']:
    put(voice, load(os.path.join(HERE, 'voices', l['id'] + '.wav')), l['wav0'], 1.0)

mus = load(f'{KIT}/music/echoes.mp3')[:N]; mus = np.pad(mus, (0, N - len(mus)))
env = np.abs(voice); hop = 480
fr = np.array([env[i:i + hop].max() if i < N else 0 for i in range(0, N, hop)])
act = (fr > .02).astype(float); duck = np.zeros_like(act); gg = 0.0
for i, a in enumerate(act):
    gg = gg + (a - gg) * (.33 if a > gg else .022); duck[i] = gg
duck = np.repeat(duck, hop)[:N]
bed = mus * (0.30 - 0.20 * duck)
fade = np.ones(N); fi, fo = int(1.0 * SR), int(2.5 * SR); fade[:fi] = np.linspace(0, 1, fi); fade[-fo:] = np.linspace(1, 0, fo); bed *= fade

REAL = os.path.join(HERE, 'sfx_real'); _rc = {}
def real(name):
    if name not in _rc: _rc[name] = load(os.path.join(REAL, name + '.mp3'))
    return _rc[name]
def kit(name): return load(f'{KIT}/sfx/{name}.wav')
def bed_layer(name, pts):
    y = real(name); y = np.tile(y, int(np.ceil(N / max(1, len(y)))) + 1)[:N]
    ts = np.array([p[0] for p in pts]) * SR; gs = np.array([p[1] for p in pts]); return y * np.interp(np.arange(N), ts, gs, left=0, right=0)
def pitch(y, f): return np.interp(np.arange(0, len(y), f), np.arange(len(y)), y)      # f > 1 higher and shorter
def squeaks(t0, t1, n, gain, seed=0):
    rng = np.random.default_rng(seed)
    for k in range(n): put(sfx, pitch(real('squeak'), .85 + .5 * rng.random()), t0 + (t1 - t0) * rng.random(), gain * (.5 + .5 * rng.random()))

sfx = np.zeros(N)
sfx += bed_layer('windin', [(0, .16), (DUR, .16)])
sfx += bed_layer('drips', [(0, .2), (DUR, .2)])
sfx += bed_layer('nightforest', [(0, .08), (DUR, .08)])
# hook: a hit on frame 1, the hiss with the tongue, the tear-back to the ring of rats
put(sfx, kit('mk-suspense-hit'), 0.0, .55); put(sfx, real('hiss'), 0.25, .55); put(sfx, kit('mk-heartbeat'), 0.4, .35)
put(sfx, kit('mk-tr-swoosh'), W('k1', 'daga') - .4, .4); squeaks(W('k1', 'daga') - .1, W('k1', 'daga') + 1.2, 10, .3, 1); put(sfx, real('leaves')[:int(2 * SR)], W('k1', 'daga') - .1, .25)
# what if: a rush of rats, then the minute counter
put(sfx, real('leaves')[int(4 * SR):int(8 * SR)], W('h3', 'sabay'), .45); squeaks(W('h3', 'sabay'), W('h3', 'minuto'), 14, .25, 2); put(sfx, kit('mk-s-msg-pop'), W('h3', 'minuto') - .3, .35)
# a month later: silence, bones, the eye; the twist stamp; rewind
put(sfx, kit('mk-reverse-impact'), T0('h4') - .5, .3); put(sfx, kit('mk-s-msg-pop'), W('h4', 'buwan') - .2, .35); put(sfx, real('hiss'), W('h4', 'natira') - .2, .4)
put(sfx, real('woodhit'), W('k4', 'hindi') - .15, .75); put(sfx, kit('mk-s-bass-hit'), W('k4', 'hindi') - .15, .5); put(sfx, kit('mk-tape-rewind'), T0('k5'), .35)
# night one: huddled squeaks, the snake watching
squeaks(T0('a1'), E('a1'), 8, .2, 3); put(sfx, real('hiss'), W('a2', 'nanonood') - .3, .35); put(sfx, real('heartslow')[:int(5 * SR)], T0('a2'), .25)
put(sfx, kit('mk-s-msg-pop'), W('a3', 'nawala') - .3, .35); put(sfx, kit('mk-suspense-hit'), W('a3', 'walang') - .05, .3)
# the plan nobody carries out
squeaks(W('b1', 'sugurin') - .2, W('b1', 'sugurin') + .6, 4, .35, 4)
for i in range(4): put(sfx, kit('mk-s-bubble-pop'), W('b2', 'mauna') - .2 + i * .25, .3)
put(sfx, real('hiss'), W('b2', 'mamamatay') - .3, .4); put(sfx, kit('mk-s-msg-pop'), W('b3', 'naghintay') - .2, .3)
# week two: the counter falls, they push behind each other
put(sfx, kit('mk-fast-paging'), T0('c1'), .3); put(sfx, real('leaves')[int(10 * SR):int(13 * SR)], W('c2', 'nagtatago') - .2, .35); squeaks(W('c2', 'nagtatago'), E('c2'), 6, .2, 5)
# the young one: a squeak of courage, laughter, then gone
put(sfx, pitch(real('squeak'), 1.3), W('d1', 'kaya') - .5, .45)
for i in range(3): put(sfx, pitch(real('squeak'), 1.1 + .1 * i), W('d2', 'pinagtawanan') + i * .2, .3)
put(sfx, real('hiss'), W('d2', 'nawala') - .4, .45); put(sfx, kit('mk-suspense-hit'), W('d2', 'nawala') - .05, .35)
# week three: ten thought bubbles
put(sfx, kit('mk-s-msg-pop'), W('e1', 'sampung') - .2, .35)
for i in range(10): put(sfx, kit('mk-s-bubble-click'), W('e2', 'huwag') - .3 + i * .12, .2)
# the end and the lesson
put(sfx, real('woodhit'), W('f2', 'paghihintay') - .2, .7); put(sfx, kit('mk-s-bass-hit'), W('f2', 'paghihintay') - .2, .45)
put(sfx, real('leaves')[int(15 * SR):int(19 * SR)], T0('g2'), .4); squeaks(T0('g2'), W('g2', 'nagkakaisa'), 10, .25, 6); put(sfx, real('hiss'), W('g2', 'nagkakaisa'), .45)
put(sfx, real('hiss'), T0('z1') + .3, .35)
for i in range(2): put(sfx, kit('mk-s-msg-pop'), T0('z1') + .1 + i * .5, .25)
for lid in ('h3', 'h4', 'k5', 'a1', 'a3', 'b1', 'c1', 'd1', 'e1', 'f1', 'g1', 'z1'): put(sfx, kit('mk-s-sweep-short'), T0(lid) - .25, .14)

def dip(t0, t1, depth, ramp=.25):
    a, b = int(t0 * SR), int(t1 * SR); r = int(ramp * SR); m = np.ones(N)
    m[max(0, a):max(0, b)] = 1 - depth
    if a - r > 0: m[a - r:a] = np.linspace(1, 1 - depth, r)
    if b + r < N: m[b:b + r] = np.linspace(1 - depth, 1, r)
    return m
bed *= .6 * dip(T0('h4') - .2, E('k4') + .3, .7, .2) * dip(T0('f1') - .2, E('f1') + .4, .7, .2)
sfx *= 1 - .45 * duck

mix = voice + bed + sfx
pk = np.abs(mix).max(); mix = mix / max(pk, 1e-9) * .89
st = np.stack([mix, mix], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
with wave.open(os.path.join(HERE, 'out', 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())
print('mix', round(DUR, 2), 's, peak before norm', round(pk, 2))
