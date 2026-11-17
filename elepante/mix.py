"""Sound for Bakit Hindi Mo na Ramdam ang Pasko -> out/mix.wav (48 kHz stereo).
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
def real(name): return load(os.path.join(REAL, name))
def bed_layer(name, pts):
    y = real(name); y = np.tile(y, int(np.ceil(N / max(1, len(y)))) + 1)[:N]
    ts = np.array([p[0] for p in pts]) * SR; gs = np.array([p[1] for p in pts]); return y * np.interp(np.arange(N), ts, gs, left=0, right=0)
# night camp: crickets and a little wind under every elephant scene; off in the classroom
sfx += bed_layer('crickets.mp3', [(0, .22), (S('cta') - .3, .22), (S('cta'), .08), (S('kid') - .3, .08), (S('kid'), 0), (S('snap') - .4, 0), (S('snap'), .22), (DUR, .2)])
sfx += bed_layer('wind.mp3', [(0, .12), (S('kid'), .12), (S('kid') + .3, .04), (S('snap'), .04), (S('snap') + .4, .14), (DUR, .12)])
pulls = [T0('b2') + .2 + k * .55 for k in range(7)] + [T0('b3') + k * .5 for k in range(6)]
RC = [('stomp', .1, .5), ('ropecreak', W('h1', 'lubid') - .2, .5), ('drumimpact', W('h1', 'daliri'), .45),
      *[('ropecreak', p, .38) for p in pulls[::2]], *[('woodcreak', p + .25, .35) for p in pulls], ('stomp', W('b2', 'todo'), .45), ('drumimpact', W('b2', 'nagsugat'), .35),
      ('rumble', W('g1', 'sampung') - .3, .4), ('stomp', W('g1', 'tonelada'), .6), ('stomp', W('g1', 'tonelada') + .7, .5), ('drumimpact', W('g1', 'puno') + .1, .35),
      ('woodcreak', W('g2', 'lubid'), .3), ('woodcreak', W('g2', 'poste'), .3),
      ('drumroll', W('e1', 'hilahin') - .2, .35), ('ropecreak', W('e1', 'hilahin'), .6), ('ropecreak', W('e1', 'hilahin') + 1.0, .6), ('snap', W('e1', 'mapuputol') + .05, .9), ('breakapart', W('e1', 'mapuputol') + .1, .55), ('stomp', W('e1', 'mapuputol') + .5, .5), ('rumble', W('e1', 'mapuputol') + .2, .35)]
for n_, t_, v_ in RC:
    put(sfx, real(n_ + ('.wav' if n_ == 'snap' else '.mp3')), t_, v_)
put(sfx, real('heartslow.mp3')[:int(6 * SR)], T0('b4') - .5, .45)
CUES = [('mk-trailer-whoosh-impact', 1.45, .26), ('mk-s-msg-pop', W('h1', 'puno'), .25),
        ('mk-tr-swoosh', S('baby') - .2, .25), ('mk-s-msg-pop', W('b1', 'baby'), .25), ('mk-s-msg-pop', W('b1', 'poste'), .25), ('mk-s-hard-pop', W('b2', 'hinila'), .3), ('mk-s-msg-pop', W('b2', 'todo'), .3), ('mk-fast-paging', T0('b3'), .25), ('mk-click-error', W('b3', 'talo'), .35),
        ('mk-reverse-impact', W('b4', 'sumuko') - .7, .35), ('mk-metal-plate', W('b4', 'sumuko') - .05, .5),
        ('mk-tape-rewind', S('grown') - .2, .3), ('mk-s-msg-pop', W('g1', 'sampung'), .3), ('mk-s-msg-pop', W('g2', 'lubid'), .3), ('mk-s-msg-pop', W('g2', 'poste'), .3), ('mk-metal-plate', W('g3', 'sinusubukan') - .05, .45),
        ('mk-sparkle-poof', W('g4', 'alaala') - .3, .3), ('mk-metal-plate', W('g4', 'alaala') - .05, .4),
        ('mk-glitch-small', T0('m1') - .1, .35), ('mk-metal-plate', W('m1', 'teka') - .05, .45), ('mk-s-msg-pop', W('m1', 'i-comment'), .35), ('mk-mouse-click', W('m1', 'salita'), .4), ('mk-phone-typing', W('m1', 'salita') + .2, .25),
        ('mk-pencil', W('k1', 'bobo') - .3, .35), ('mk-pencil', W('k1', "'di") - .3, .35), ('mk-pencil', W('k1', 'mahirap') - .3, .35), ('mk-plank-drop', W('k2', 'pumalpak'), .35), ('mk-brass-hum', W('k2', 'naniwala'), .2),
        ('mk-tape-rewind', S('adult') - .2, .25), ('mk-s-msg-pop', W('k3', 'kaya'), .3), ('mk-s-msg-pop', W('k3', 'pito'), .3),
        ('mk-reverse-impact', W('p1', 'pinakamasakit') - .5, .35), ('mk-suspense-hit', W('p1', 'kadena'), .35), ('mk-metal-plate', W('p1', 'poste') - .05, .5), ('mk-big-impact', W('p1', 'poste'), .35),
        ('mk-success', W('e1', 'mapuputol') + .6, .3)]
def dip(t0, t1, depth, ramp=.25):
    a, b = int(t0 * SR), int(t1 * SR); r = int(ramp * SR); m = np.ones(N)
    m[max(0, a):max(0, b)] = 1 - depth
    if a - r > 0: m[a - r:a] = np.linspace(1, 1 - depth, r)
    if b + r < N: m[b:b + r] = np.linspace(1 - depth, 1, r)
    return m
bed *= .8 * dip(W('b4', 'sumuko') - .4, W('b4', 'sumuko') + .9, .9, .15) * dip(W('p1', 'poste') - .5, W('p1', 'poste') + .5, .9, .15) * dip(W('e1', 'mapuputol') - .6, W('e1', 'mapuputol') + .1, .95, .1)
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
