"""Sound for OFW (Tatay Ramon comes home after twelve years; his daughter does not know him) -> out/mix.wav (48 kHz stereo).
The original felt-piano score (score.py) carries it; real room sounds under it, quiet; no hits, no risers, no alarms.
Usage: python score.py && python mix.py"""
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

mus = load(os.path.join(HERE, 'out', 'score.wav')); mus = np.pad(mus, (0, max(0, N - len(mus))))[:N]
env = np.abs(voice); hop = 480
fr = np.array([env[i:i + hop].max() if i < N else 0 for i in range(0, N, hop)])
act = (fr > .02).astype(float); duck = np.zeros_like(act); gg = 0.0
for i, a in enumerate(act):
    gg = gg + (a - gg) * (.33 if a > gg else .022); duck[i] = gg
duck = np.repeat(duck, hop)[:N]
bed = mus * (0.42 - 0.22 * duck)
fade = np.ones(N); fi, fo = int(.8 * SR), int(2.5 * SR); fade[:fi] = np.linspace(0, 1, fi); fade[-fo:] = np.linspace(1, 0, fo); bed *= fade

REAL = os.path.join(HERE, 'sfx_real'); _rc = {}
def real(name):
    if name not in _rc: _rc[name] = load(os.path.join(REAL, name + '.mp3'))
    return _rc[name]
def kit(name): return load(f'{KIT}/sfx/{name}.wav')
def bed_layer(name, pts):
    y = real(name); y = np.tile(y, int(np.ceil(N / max(1, len(y)))) + 1)[:N]
    ts = np.array([p[0] for p in pts]) * SR; gs = np.array([p[1] for p in pts]); return y * np.interp(np.arange(N), ts, gs, left=0, right=0)

def tone(f1, f2, d, t, gain=.25):        # a phone tone: two sines, soft edges
    tt = np.arange(int(d * SR)) / SR; y = (np.sin(2 * np.pi * f1 * tt) + np.sin(2 * np.pi * f2 * tt)) * .5 * np.minimum(1, np.minimum(tt / .01, (d - tt) / .02)); put(sfx, y, t, gain)

def cut(name, d, fade=.15):
    y = real(name)[:int(d * SR)].copy(); f = min(len(y), int(fade * SR)); y[-f:] *= np.linspace(1, 0, f); return y
sfx = np.zeros(N)
ED = TL["dur"]
def chime(t, g=.12):   # the soft airport PA chime: three falling sine notes
    for k, f in enumerate((784, 659, 523)): tt = np.arange(int(.9 * SR)) / SR; put(sfx, np.sin(2 * np.pi * f * tt) * np.exp(-tt * 4) * np.minimum(1, tt / .01), t + k * .32, g)
# ---- beds: room tone throughout; wind in the desert; the fan and a far clock in the bunk; crickets and the clock in the night sala ----
sfx += bed_layer('roomtone', [(0, .2), (ED, .2)])
sfx += bed_layer('wind', [(0, 0), (T0('b2'), 0), (T0('b2') + .3, .3), (W('b2', 'lahat') - .1, .3), (W('b2', 'lahat') + .3, 0), (ED, 0)])
sfx += bed_layer('fan', [(0, 0), (T0('x1'), 0), (T0('x1') + .3, .22), (E('c1'), .22), (E('c1') + .3, 0), (ED, 0)])
sfx += bed_layer('crickets', [(0, 0), (T0('r2'), 0), (T0('r2') + .4, .22), (T0('r3'), .22), (T0('r3') + .4, 0), (ED, 0)])
put(sfx, cut('clock', 4.5), T0('r2') + .3, .3)
# ---- the arrival: the PA chime, the trolley steps; on "hindi" one low soft boom ----
chime(.15, .1); put(sfx, cut('steps', 2.4), .4, .18)
put(sfx, kit('pro-sub-01'), W('h1', 'hindi') - .05, .32)
# ---- the flashback and the work ----
put(sfx, kit('mk-tape-rewind')[:int(1.0 * SR)], T0('b1') - .3, .12); chime(T0('b1') + .2, .06)
put(sfx, cut('engine', 3), T0('b2'), .25)
put(sfx, kit('mk-s-paper-slide'), W('b2', 'lahat'), .25)
for i in range(5): put(sfx, kit('mk-s-paper-flick'), W('b2', 'padala') + i * .16, .12)
# ---- the call: the ring, his voice, the hang-up pop ----
put(sfx, cut('deskring', 1.0), T0('c1') - .1, .2); put(sfx, kit('mk-s-bubble-click'), W('c1', 'anak') + .45, .25)
# ---- the drawings: paper ----
put(sfx, real('paper'), W('r3', 'maleta') + .2, .35); put(sfx, real('paper'), W('r3', 'drawing'), .35); put(sfx, kit('pro-paper-03'), W('r3', 'nakatupi'), .3)
put(sfx, cut('steps', 1.5), T0('c2') + .1, .14)
put(sfx, kit('mk-msg-pop'), W('z1', 'isend'), .25)
put(sfx, kit('pro-sub-01'), W('z1', 'dark') - .02, .3)
bed *= 1.0
sfx *= (1 - .5 * duck)
mix = voice * 1.8 + bed + sfx
for a in list(np.arange(0, 6, 1.0)) + [T0('b1') + 1, T0('r2') + 1, W('c2', 'salamat'), T0('z1') + 1]:
    i = int(a * SR); v = np.sqrt(((voice[i:i + SR] * 1.8) ** 2).mean() + 1e-12); r = np.sqrt(((bed + sfx)[i:i + SR] ** 2).mean() + 1e-12); print(f'{a:5.1f}s voice-rest {20 * np.log10(v / r):+5.1f} dB')
pk = np.abs(mix).max(); mix = mix / max(pk, 1e-9) * .89
st2 = np.stack([mix, mix], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
with wave.open(os.path.join(HERE, 'out', 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st2 * 32767).astype('<i2').tobytes())
print('mix', round(DUR, 2), 's, peak before norm', round(pk, 2))
