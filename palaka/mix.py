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
def bed_layer(name, pts, fade=.4):
    """a real recording looped under the scene; pts = [(time, gain), ...] drawn as a straight-line envelope"""
    y = real(name); y = np.tile(y, int(np.ceil(N / max(1, len(y)))) + 1)[:N]
    ts = np.array([p[0] for p in pts]) * SR; gs = np.array([p[1] for p in pts]); env = np.interp(np.arange(N), ts, gs, left=0, right=0)
    return y * env
hb = W('h1', 'tatalon'); A = W('f1', 'apoy')
# boiling water: loud in the hook, silent in the cold pot, then it climbs with the thermometer
sfx += bed_layer('boil.mp3', [(0, .55), (T0('h2') - .3, .5), (T0('h2') + .1, 0), (A + .5, 0), (T0('d1'), .05), (T0('d2'), .14), (T0('d3'), .3), (T0('d4'), .55), (T0('d5'), .7), (E('d5'), .5), (T0('t1'), .08), (T0('t3'), .12), (E('t3'), .45), (T0('q1'), .3), (T0('q2'), .12), (DUR, .05)])
# the fire: crackle from the match onward, louder as it builds
sfx += bed_layer('fire.mp3', [(0, .25), (T0('h2'), 0), (A - .2, 0), (A + .3, .3), (T0('d3'), .4), (E('d5'), .45), (T0('t1'), 0), (T0('t3'), .2), (E('t3'), .3), (T0('q1'), .2), (DUR, .1)])
def bubbles_between(t0, t1, n, v):
    out = []
    for k in range(n):
        tt = t0 + (t1 - t0) * (k + .5) / n + (((k * 37) % 11) / 11 - .5) * (t1 - t0) / n * .8
        out.append((['bubble', 'liquidbubble'][k % 2], tt, v * (.7 + .3 * ((k * 13) % 7) / 7)))
    return out
RCUES = [('splash', 1.1, .6), ('jumpwater', hb - .05, .7), ('match', A - .55, .7), ('firewhoosh', A, .45),
         ('croak', W('i1', 'komportable') - .2, .55), ('croak2', W('d1', 'sarap') - .1, .45), ('croak2', W('d3', 'huminga') + .2, .25),
         *bubbles_between(T0('d1'), E('d1'), 4, .3), *bubbles_between(T0('d2'), E('d2'), 9, .35), *bubbles_between(T0('d3'), E('d3'), 18, .4), *bubbles_between(T0('d4'), E('d4'), 14, .45),
         ('steam', T0('d3') + .5, .45), ('steam', T0('d4'), .5), ('steam', T0('d5') + .4, .45), ('potrattle', T0('d4') + .2, .55), ('potrattle', T0('d4') + 1.1, .5), ('potrattle', T0('d4') + 1.9, .45),
         ('jumpwater', W('d4', 'tumalon') - .1, .35), ('deepbubbles', T0('d5') + .3, .45), ('lidclose', W('d5', 'kaya') - .05, .55),
         ('jumpwater', S('cta') + .3, .7), ('splash', S('cta') + .45, .55), ('croak', S('cta2') + .2, .4)]
for n_, t_, v_ in RCUES:
    put(sfx, real(n_ + ('.wav' if n_.startswith('croak') else '.mp3')), t_, v_)
# heartbeats: slow from the struggle, fast at the failed jump, then nothing
put(sfx, real('heartslow.mp3')[:int(7 * SR)] * np.linspace(0, 1, int(7 * SR)), T0('d3'), .5)
put(sfx, real('heartfast.mp3')[:int(4 * SR)], W('d4', 'tumalon') - .3, .5)
CUES = [('mk-trailer-whoosh-impact', 1.45, .25), ('mk-metal-plate', W('h2', 'lutuin') - .05, .45), ('mk-suspense-hit', W('h2', 'lumalaban'), .35),
        ('mk-tr-swoosh', S('pot') - .2, .25), ('mk-s-msg-pop', W('i1', 'malamig'), .25), ('mk-s-msg-pop', W('i1', 'komportable'), .25),
        ('mk-s-hard-pop', W('d1', 'degree'), .3), ('mk-s-msg-pop', W('d1', 'sarap'), .25), ('mk-s-msg-pop', W('d2', 'kaya'), .3), ('mk-s-msg-pop', W('d2', 'masasanay'), .3),
        ('mk-click-error', W('d3', 'pagtalon'), .35), ('mk-reverse-impact', W('d4', 'lakas') - .7, .35), ('mk-metal-plate', W('d4', 'lakas') - .05, .5), ('mk-big-impact', W('d4', 'lakas'), .35),
        ('mk-suspense-hit', W('d5', 'pagtitiis'), .35), ('mk-metal-plate', W('d5', 'kaya') - .05, .5),
        ('mk-tr-vacuum', S('love') - .2, .3), ('mk-s-msg-pop', W('t1', 'selos'), .3), ('mk-glass-hit', W('t1', 'sigaw'), .45), ('mk-bass-hit', W('t1', 'sigaw'), .35), ('mk-text-glitch', W('t1', 'sarili'), .35),
        ('mk-slow-typing', T0('t2'), .3), ('mk-tech-alert', W('t2', 'overtime'), .3), ('mk-tech-alert', W('t2', 'overtime') + .4, .25), ('mk-tech-alert', W('t2', 'overtime') + .8, .2), ('mk-brass-hum', W('t2', 'buhay'), .2),
        ('mk-metal-plate', W('t3', 'dahandahan') - .05, .5), ('mk-heartbeat', E('t3') - .5, .35),
        ('mk-s-msg-pop', W('q1', 'trabaho'), .3), ('mk-s-msg-pop', W('q1', 'relasyon'), .3), ('mk-s-msg-pop', W('q1', 'barkada'), .3), ('mk-s-msg-pop', W('q1', 'bisyo'), .3),
        ('mk-sparkle-sweep', S('cta2'), .3), ('mk-s-msg-pop', T0('q2') + .15, .3), ('mk-s-msg-pop', W('q2', 'i-share'), .3)]
def dip(t0, t1, depth, ramp=.25):
    a, b = int(t0 * SR), int(t1 * SR); r = int(ramp * SR); m = np.ones(N)
    m[max(0, a):max(0, b)] = 1 - depth
    if a - r > 0: m[a - r:a] = np.linspace(1, 1 - depth, r)
    if b + r < N: m[b:b + r] = np.linspace(1 - depth, 1, r)
    return m
bed *= .75 * dip(W('d4', 'lakas') - .4, W('d4', 'lakas') + .8, .9, .15) * dip(W('d5', 'kaya') - .5, W('d5', 'kaya') + .5, .9, .15)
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
