"""Sound for 7 Multo Moments -> out/mix.wav (48 kHz stereo).
Voices from ../voices at their timeline positions; a sad music bed that ducks under every line (fast attack, slow release),
so the voice always sits on top; SFX on the picture's beats (camera beeps, stamps, hits on each reason, flashes, pings, heartbeats).
Usage: python mix.py"""
import os, json, subprocess, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); SR = 48000
KIT = 'C:/Users/Luciiii/.claude/skills/ai-update-styles/kit'
TL = json.load(open(os.path.join(HERE, 'timeline.json'), encoding='utf-8')); LN = {l['id']: l for l in TL['lines']}
DUR = TL['dur'] + 1.6; N = int(DUR * SR)


def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)


def put(buf, y, t, gain=1.0):
    i = int(max(0, t) * SR); y = y[:max(0, N - i)]; buf[i:i + len(y)] += y * gain


def word(lid, w):
    for x in LN[lid]['words']:
        if x[0].lower().strip('.,!?\'"').startswith(w): return x[1]
    return LN[lid]['t0']


first = {}
for l in TL['lines']: first.setdefault(l['shot'], l['t0'])
S = lambda shot: first[shot]
T0 = lambda lid: LN[lid]['t0']
E = lambda lid: LN[lid]['t1']

voice = np.zeros(N)
for l in TL['lines']:
    y = load(os.path.join(HERE, 'voices', l['id'] + '.wav'))
    put(voice, y, l['wav0'], 1.0)

# ---- music bed, ducked by the voice's envelope
mus = load(f'{KIT}/music/silent-descent.mp3')[:N]
mus = np.pad(mus, (0, N - len(mus)))
env = np.abs(voice); hop = 480
fr = np.array([env[i:i + hop].max() if i < N else 0 for i in range(0, N, hop)])
act = (fr > .02).astype(float)
duck = np.zeros_like(act); g = 0.0
for i, a in enumerate(act):                     # attack 30 ms, release 450 ms (per 10 ms frame)
    g = g + (a - g) * (.33 if a > g else .022); duck[i] = g
duck = np.repeat(duck, hop)[:N]
bed = mus * (0.30 - 0.20 * duck)                  # 0.30 in the gaps, 0.10 under the voice
fade = np.ones(N); fi, fo = int(1.5 * SR), int(2.5 * SR); fade[:fi] = np.linspace(0, 1, fi); fade[-fo:] = np.linspace(1, 0, fo)
bed *= fade

# ---- SFX on the beats
sfx = np.zeros(N)
W = word
REAL = os.path.join(HERE, 'sfx_real')
_rc = {}
def real(name):
    if name not in _rc: _rc[name] = load(os.path.join(REAL, name + '.mp3'))
    return _rc[name]
def bed_layer(name, pts):
    y = real(name); y = np.tile(y, int(np.ceil(N / max(1, len(y)))) + 1)[:N]
    ts = np.array([p[0] for p in pts]) * SR; gs = np.array([p[1] for p in pts]); return y * np.interp(np.arange(N), ts, gs, left=0, right=0)
sfx += bed_layer('ambience', [(0, .3), (W('g2', 'sino') - .5, .3), (W('g2', 'sino'), .05), (W('g3', 'sumagot') + .4, .05), (W('g3', 'sumagot') + 1.2, .35), (DUR, .3)])
sfx += bed_layer('crickets', [(0, .22), (T0('a1') - .3, .22), (T0('a1'), 0), (T0('d1') - .2, 0), (T0('d1'), .22), (T0('d4') - .3, .22), (T0('d4'), 0)])
sfx += bed_layer('windin', [(T0('a1'), 0), (T0('a1') + .5, .12), (T0('d1') - .3, .12), (T0('d1'), 0), (T0('d4'), .12), (W('g2', 'sino') - .5, .12), (W('g2', 'sino'), 0), (W('g3', 'sumagot') + 1, 0), (W('g3', 'sumagot') + 2, .14)])
sfx += bed_layer('drips', [(T0('a1') - .2, 0), (T0('a1'), .28), (E('a2') + .3, .28), (E('a2') + .6, 0)])
RC = [('sweep', 0, .35), ('whispers', W('h2', 'paliwanag') - .2, .3), ('whispers', W('a1', 'pangalan'), .55), ('whispers', W('a2', 'boses') - .3, .3),
      ('switch', W('b2', 'ilaw') - .05, .65), ('switch', T0('b3') - .15, .5), ('sweep', T0('c2') - .2, .35), ('howl', W('d1', 'umalulong'), .55), ('howl', T0('d3') + 1.5, .4),
      ('breath', T0('e2'), .5), ('breath', T0('e2') + 4.5, .4), ('knock', W('f1', 'katok'), .9), ('knock', W('f1', 'katok') + .45, .9), ('knock', W('f1', 'katok') + .9, .95),
      ('doorcreak', T0('f2') + .2, .55), ('lock', T0('f4') + 1.0, .45), ('whispers', W('g3', 'sumagot') - .1, .75), ('hit', W('g3', 'sumagot'), .5), ('transition', W('g3', 'sumagot') + .2, .35), ('switch', E('g4') - .4, .55)]
for n_, t_, v_ in RC: put(sfx, real(n_), t_, v_)
for n_, t_, v_, d_ in [('heartslow', T0('c1'), .35, 9.0), ('heartfx', T0('d4'), .5, 4.5), ('heartfast', T0('e2'), .35, 8.0), ('heartslow', T0('g2'), .4, 4.0)]: put(sfx, real(n_)[:int(d_ * SR)], t_, v_)
NUMS = [T0(i) for i in ('a1', 'b1', 'c1', 'd1', 'e1', 'f1', 'g1')]
for t_ in NUMS: put(sfx, real('hit'), t_ - .05, .4)
CUES = [('mk-reverse-impact', W('b3', 'pareidolia') - .6, .25), ('mk-metal-plate', W('e3', 'bangungot') - .05, .3), ('mk-mouse-click', T0('z1') + .7, .35), ('mk-phone-typing', T0('z1') + .9, .2)]
def dip(t0, t1, depth, ramp=.25):
    a, b = int(t0 * SR), int(t1 * SR); r = int(ramp * SR); m = np.ones(N)
    m[max(0, a):max(0, b)] = 1 - depth
    if a - r > 0: m[a - r:a] = np.linspace(1, 1 - depth, r)
    if b + r < N: m[b:b + r] = np.linspace(1 - depth, 1, r)
    return m
bed *= .55 * dip(T0('d4') - .2, E('d4') + .2, .8, .2) * dip(W('g2', 'sino') - .6, W('g3', 'sumagot') + 1.0, .97, .15) * dip(W('f1', 'katok') - .3, W('f1', 'katok') + 1.3, .9, .1)
for f, t, v in CUES:
    put(sfx, load(f'{KIT}/sfx/{f}.wav'), t, v)
sfx *= 1 - .45 * duck                              # SFX step back a little under the voice too

mix = voice + bed + sfx
pk = np.abs(mix).max(); mix = mix / max(pk, 1e-9) * .89
st = np.stack([mix, mix], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
import wave
with wave.open(os.path.join(HERE, 'out', 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())
print('mix', round(DUR, 2), 's, peak before norm', round(pk, 2))
