"""Sound for Ang Unggoy sa Hagdan -> out/mix.wav (48 kHz stereo).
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
# the room: slow drips in a tiled cage under every monkey shot; off in the house
sfx += bed_layer('drips', [(0, .18), (S('people') - .3, .18), (S('people'), 0), (S('climb') - .3, 0), (S('climb'), .18), (DUR, .15)])
ml = W('s2', 'malamig'); lh = W('s2', 'lahat')
sfx += bed_layer('shower', [(ml - .4, 0), (ml - .1, .75), (lh + 1.2, .7), (lh + 1.8, 0)])
RC = []
def climb(t0, t1, g=.32):
    k = 0
    while t0 + k * .55 < t1: RC.append(('creak', t0 + k * .55, g * (.8 + .2 * (k % 2)))); k += 1
def beat(t0, n=4):      # a beating: screech before, punches, grunts, a chest thump after
    RC.extend([('screech', t0 - .25, .5), ('punches', t0, .6), ('hit', t0 + .7, .5), ('punch', t0 + 1.0, .45), ('grunt', t0 + .4, .35), ('screech2', t0 + 1.2, .35), ('chestcall', t0 + 1.7, .3)][:n + 3])
hb = W('h1', 'binubugbog'); climb(.2, hb - .4); beat(hb + .2); RC.append(('woodhit', hb - .1, .5))
climb(T0('s2') + .3, ml - .3); RC.extend([('shutlock', ml - .45, .35), ('splash', ml, .6), ('splash', ml + .6, .45), ('screech', ml + .2, .5), ('screech2', ml + .7, .45), ('chest', lh - .1, .4)])
ht = W('s3', 'humihila'); nb = W('s3', 'nambubugbog'); climb(T0('s3'), ht - .2); RC.extend([('screech', ht - .15, .5), ('woodhit', ht + .2, .45)]); beat(nb)
tn = W('t1', 'tinanggal'); pl = W('t1', 'pinalitan'); RC.extend([('shutlock', tn + .15, .45), ('lock', tn + .65, .5), ('slidedoor', pl + .05, .45), ('metaldoor', E('t1') + .1, .4), ('grunt', W('t1', 'bago'), .3)])
um = W('t2', 'umakyat'); bg = W('t2', 'binugbog'); climb(um - .2, bg - .4); beat(bg)
climb(T0('r2'), W('r2', 'binubugbog') - .4); beat(W('r2', 'binubugbog'), 3)
RC.extend([('grunt', W('r3', 'ewan') - .1, .3)])
eb = W('e1', 'bakit'); ak = W('e1', 'aakyat'); RC.extend([('screech2', W('e1', 'humila'), .35)]); climb(eb + .5, ak + .2, .38)
for n_, t_, v_ in RC: put(sfx, real(n_), t_, v_)
for n_, t_, v_ in [('drumimpact', W('h1', 'bakit') - .05, .45), ('heartslow', W('t2', 'bakit') - .2, .4), ('drumimpact', W('r2', 'bakit') - .05, .4), ('drumroll', eb - 1.4, .3), ('drumimpact', eb - .05, .5), ('rumble', ak - .3, .3)]:
    y = real(n_); put(sfx, y[:int(6 * SR)] if n_ == 'heartslow' else y, t_, v_)
rw = [lerp_ for lerp_ in np.linspace(T0('r1') + .2, W('r1', 'lima'), 5)]
CUES = [('mk-trailer-whoosh-impact', 1.45, .26), ('mk-suspense-hit', W('h1', 'bakit'), .3),
        ('mk-tr-swoosh', S('cage') - .2, .25), *[('mk-s-msg-pop', W('s1', 'limang') + .12 * i, .25) for i in range(5)], ('mk-s-msg-pop', W('s1', 'hagdan'), .3), ('mk-sparkle-poof', W('s1', 'saging') - .1, .3),
        ('mk-click-error', W('s2', 'malamig'), .3), ('mk-metal-plate', lh - .05, .5),
        ('mk-s-msg-pop', W('s3', 'natuto'), .3), ('mk-metal-plate', W('s3', 'mismo') - .05, .45),
        ('mk-tape-rewind', S('swap') - .2, .25), ('mk-s-msg-pop', W('t1', 'wala'), .3), ('mk-s-hard-pop', W('t1', 'bago') + .1, .3),
        ('mk-s-msg-pop', W('t2', 'saging'), .25), ('mk-reverse-impact', W('t2', 'bakit') - .6, .3), ('mk-s-msg-pop', W('t2', 'natuto'), .3),
        ('mk-glitch-small', T0('m1') - .1, .35), ('mk-metal-plate', W('m1', 'teka') - .05, .45), ('mk-s-msg-pop', W('m1', 'i-comment'), .35), ('mk-mouse-click', W('m1', 'salita'), .4), ('mk-phone-typing', W('m1', 'salita') + .2, .25),
        *[('mk-sparkle-poof', t_ - .1, .25) for t_ in rw], *[('mk-s-msg-pop', t_ + .1, .28) for t_ in rw], ('mk-metal-plate', W('r1', 'nakaranas') - .05, .45),
        ('mk-reverse-impact', W('r2', 'bakit') - .6, .3), ('mk-s-msg-pop', W('r3', 'ganyan') + .1, .3),
        ('mk-tape-rewind', S('people') - .2, .25), ('mk-pencil', W('p1', 'bawal') - .2, .35), ('mk-pencil', W('p1', "wag") - .2, .35), ('mk-pencil', W('p1', 'trabaho') - .7, .35), ('mk-brass-hum', W('p1', 'tiisin'), .2),
        ('mk-suspense-hit', W('p2', 'nagsimula'), .3), ('mk-tr-swoosh', W('p2', 'sinusunod'), .3), ('mk-tr-swoosh', W('p2', 'pinapasa'), .3),
        ('mk-tape-rewind', S('climb') - .2, .25), ('mk-metal-plate', eb - .05, .45), ('mk-success', ak + .1, .3), ('mk-sparkle-poof', ak, .3)]
def dip(t0, t1, depth, ramp=.25):
    a, b = int(t0 * SR), int(t1 * SR); r = int(ramp * SR); m = np.ones(N)
    m[max(0, a):max(0, b)] = 1 - depth
    if a - r > 0: m[a - r:a] = np.linspace(1, 1 - depth, r)
    if b + r < N: m[b:b + r] = np.linspace(1 - depth, 1, r)
    return m
bed *= .8 * dip(W('h1', 'bakit') - .4, W('h1', 'bakit') + .8, .9, .15) * dip(W('t2', 'bakit') - .4, W('t2', 'bakit') + .9, .85, .15) * dip(eb - .5, eb + .6, .95, .1)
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
