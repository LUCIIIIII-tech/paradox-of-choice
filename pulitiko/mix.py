"""Sound for 7 Trick ng Pulitiko -> out/mix.wav (48 kHz stereo).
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
sc = lambda shot: first.get(shot, 0)
sfx += bed_layer('nightcity', [(0, .3), (sc('n5') - .3, .3), (sc('n5'), 0), (sc('tease') - .3, 0), (sc('n3'), .3), (sc('n2') - .3, .3), (sc('n2'), 0), (sc('flood') - .2, 0), (sc('flood'), .3), (sc('pit') - .2, .3), (sc('pit'), 0)])
sfx += bed_layer('crickets', [(sc('n3'), 0), (sc('n3') + .3, .22), (sc('n2') - .3, .22), (sc('n2'), 0), (sc('pit'), 0), (sc('pit') + .3, .16), (sc('recap') - .3, .16), (sc('recap'), 0)])
sfx += bed_layer('fair', [(sc('n4') - .2, 0), (sc('n4'), .5), (sc('tease') - .5, .5), (sc('tease'), 0)])
c3 = T0('c3'); um = W('h2', 'umaasenso')
sfx += bed_layer('cheer', [(sc('n5') - .2, 0), (sc('n5'), .5), (c3 - .3, .4), (c3 + .3, .14), (sc('n4') - .3, .14), (sc('n4'), 0)])
sfx += bed_layer('rain', [(um - .3, 0), (um + .2, .32), (sc('n7') - .3, .32), (sc('n7'), 0), (sc('flood'), 0), (sc('flood') + .3, .32), (sc('pit') - .2, .32), (sc('pit'), 0)])
RC = [('splash', um, .45), ('moto', W('a2', 'ambulansya') - 1.5, .3), ('applause', T0('b3') + .3, .45), ('scissors', T0('b3') + .6, .5), ('whistle', T0('c1') + .3, .35), ('fireworks', T0('c4'), .35),
      ('moneybag', W('d2', 'pondo'), .5), ('coins', W('d2', 'pondo') + .4, .4), ('moto', T0('e1'), .35), ('dog', W('e2', 'nanalo') + .6, .3), ('dog', T0('e3') + 1.5, .22),
      ('coins', W('f2', 'limang'), .45), ('crinkle', W('f3', 'buwis') - .35, .5), ('shutlock', W('f3', 'utang'), .5), ('lock', W('f3', 'utang') + .4, .45), ('paper', W('f5', 'balota') - .45, .5),
      ('lock', T0('g1') + .3, .5), ('rumble', T0('g1') + .5, .4), ('drumroll', T0('g1') - .2, .0)]
for n_, t_, v_ in RC:
    if v_ > 0: put(sfx, real(n_), t_, v_)
for n_, t_, v_, d_ in [('heartslow', T0('d3'), .5, 4.5), ('heartslow', sc('pit'), .35, 5.0)]:
    put(sfx, real(n_)[:int(d_ * SR)], t_, v_)
NUMS = [T0(i) for i in ('a1', 'b1', 'c1', 'd1', 'e1', 'f1')] + [T0('g1') + .5]
for t_ in NUMS: put(sfx, real('drumimpact'), t_ - .05, .45)
CUES = [('mk-trailer-whoosh-impact', .15, .3), ('mk-reverse-impact', um - .6, .3),
        *[('mk-metal-plate', t_ - .05, .3) for t_ in NUMS],
        *[('mk-s-msg-pop', W('a2', w_), .25) for w_ in ('shed', 'ambulansya', 'court', 'supplies')], ('mk-sparkle-poof', W('a4', 'mere') - .1, .3),
        ('mk-tr-swoosh', T0('b2') - .2, .2), ('mk-metal-plate', W('b2', 'buwis') - .05, .5),
        ('mk-tr-swoosh', c3 - .2, .25), ('mk-plank-drop', W('c4', 'plano'), .25),
        *[('mk-s-msg-pop', W('d1', w_), .3) for w_ in ('pa-liga', 'pa-concert', 'pa-raffle')], ('mk-suspense-hit', T0('d3'), .3),
        ('mk-reverse-impact', T0('e3') - .6, .25), ('mk-brass-hum', T0('e3'), .2),
        *[('mk-s-hard-pop', W('f2', w_), .3) for w_ in ('bigas', 'lata', 'limang')], ('mk-fast-paging', W('f4', 'tatlong'), .35), ('mk-plank-drop', W('f5', 'balota'), .3),
        ('mk-reverse-impact', T0('g3') - .5, .3), ('mk-success', W('g4', 'sila'), .22), ('mk-metal-plate', W('g5', 'boto') - .05, .45),
        *[('mk-s-msg-pop', T0('z1') + .3 + .35 * i, .22) for i in range(7)], ('mk-mouse-click', T0('z2') + .6, .4), ('mk-phone-typing', T0('z2') + .8, .25)]
def dip(t0, t1, depth, ramp=.25):
    a, b = int(t0 * SR), int(t1 * SR); r = int(ramp * SR); m = np.ones(N)
    m[max(0, a):max(0, b)] = 1 - depth
    if a - r > 0: m[a - r:a] = np.linspace(1, 1 - depth, r)
    if b + r < N: m[b:b + r] = np.linspace(1 - depth, 1, r)
    return m
bed *= .75 * dip(T0('d3') - .2, E('d3') + .2, .85, .2) * dip(T0('g1') - .2, T0('g1') + 1.6, .85, .2) * dip(W('g5', 'boto') - .4, W('g5', 'boto') + .6, .9, .1) * dip(sc('n5') - .1, sc('n4') - .1, .5, .3)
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
