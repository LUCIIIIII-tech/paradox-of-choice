"""Sound for ANG DILIM NG BARKONG PANGISDA -> out/mix.wav (48 kHz stereo).
Hook sound from frame 0: rough sea, rain, the ship's engine, the hull creaking; a real splash when the bag goes over.
Then underwater rumble, a taxi street hum, distant shots (a real gunshot slowed and softened), a gavel (wood hit).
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
fade = np.ones(N); fi, fo = int(.6 * SR), int(2.5 * SR); fade[:fi] = np.linspace(0, 1, fi); fade[-fo:] = np.linspace(1, 0, fo); bed *= fade

REAL = os.path.join(HERE, 'sfx_real'); _rc = {}
def real(name):
    if name not in _rc: _rc[name] = load(os.path.join(REAL, name + '.mp3'))
    return _rc[name]
def kit(name): return load(f'{KIT}/sfx/{name}.wav')
def bed_layer(name, pts):
    y = real(name); y = np.tile(y, int(np.ceil(N / max(1, len(y)))) + 1)[:N]
    ts = np.array([p[0] for p in pts]) * SR; gs = np.array([p[1] for p in pts]); return y * np.interp(np.arange(N), ts, gs, left=0, right=0)
def slow(y, f): return np.interp(np.arange(0, len(y), 1 / f), np.arange(len(y)), y)
def lowpass(y, a=.08):
    out = np.zeros_like(y); acc = 0.0
    for i in range(0, len(y)): acc += a * (y[i] - acc); out[i] = acc
    return out

sfx = np.zeros(N)
SEA_ON = [(0, T0('h2')), (T0('h3'), T0('a1')), (T0('a3'), T0('b1')), (T0('b2'), T0('b3')), (T0('z1'), DUR)]
pts = [(0, 0)]
for a, b in SEA_ON: pts += [(a, 0), (a + .15, .55), (b - .15, .55), (b, 0)]
sfx += bed_layer('waves', sorted(pts)); sfx += bed_layer('rain', [(0, .35), (T0('h2') - .1, .35), (T0('h2'), 0)])
sfx += bed_layer('engine', [(0, .3), (T0('h2'), .3), (T0('h2') + .2, 0), (T0('h3'), 0), (T0('h3') + .2, .25), (T0('a3'), .25), (T0('a3') + .2, 0), (T0('a2'), 0)])
# hook: creak and strain while they lift, the splash on frame 2.0, a hit
put(sfx, real('ropecreak'), .1, .45); put(sfx, real('woodcreak'), .6, .35); put(sfx, kit('mk-suspense-hit'), 0.0, .45)
put(sfx, real('splash'), 1.95, .85); put(sfx, kit('mk-s-bass-hit'), 1.95, .4); put(sfx, kit('mk-s-msg-pop'), W('h1', 'tatlong') - .2, .3)
# underwater: a muffled version of the sea and a slow heartbeat
put(sfx, lowpass(real('waves')[:int(4 * SR)]) * 2.0, T0('h2'), .6); put(sfx, real('heartslow')[:int(4 * SR)], T0('h2') + .3, .35)
put(sfx, real('heartslow')[:int(3 * SR)], W('h3', 'pilipino') - .3, .45)
# the news, the bunk, the dark
put(sfx, kit('mk-mouse-click'), T0('a1') + .2, .35); put(sfx, kit('mk-s-msg-pop'), W('a2', 'pahinga') - .1, .3); put(sfx, real('woodhit'), W('a3', 'madilim') - .2, .7); put(sfx, kit('mk-s-bass-hit'), W('a3', 'madilim') - .2, .45)
# Fiji: a phone buzz on the seat
for k in range(2): d = .4; tt = np.arange(int(d * SR)) / SR; put(sfx, np.sin(2 * np.pi * 160 * tt) * np.minimum(1, np.minimum(tt / .02, (d - tt) / .04)), W('b1', 'cellphone') + k * .6, .3)
# the shots: one real gunshot, slowed and softened so it reads as far off across water, repeated
gs = lowpass(slow(real('gunshot'), 1.25), .25)
pg, m4 = W('b2', 'pinagbabaril'), W('b2', 'apatnapung')
rng = np.random.default_rng(4); t_ = pg - .05
while t_ < m4 + .6: put(sfx, gs, t_, .32 + .1 * rng.random()); t_ += .14 + .2 * rng.random()
# court and the rest
put(sfx, real('woodhit'), W('b3', '2021') - .05, .9); put(sfx, real('woodhit'), W('b3', '2021') + .25, .6)
put(sfx, kit('mk-fast-paging'), W('c1', 'walong') - .2, .3); put(sfx, kit('mk-s-paper-slide'), T0('c2'), .35); put(sfx, real('woodhit'), W('c2', 'sinaktan') - .1, .7)
put(sfx, kit('mk-phone-typing'), W('z1', 'kung'), .25); put(sfx, kit('mk-msg-pop'), W('z1', 'kung') + .2, .3); put(sfx, kit('mk-msg-pop'), W('z1', 'kung') + .9, .3)
for lid in ('h2', 'h3', 'a1', 'a2', 'a3', 'b1', 'b2', 'b3', 'c1', 'c2', 'z1'): put(sfx, kit('mk-s-sweep-short'), T0(lid) - .25, .14)

def dip(t0, t1, depth, ramp=.25):
    a, b = int(t0 * SR), int(t1 * SR); r = int(ramp * SR); m = np.ones(N)
    m[max(0, a):max(0, b)] = 1 - depth
    if a - r > 0: m[a - r:a] = np.linspace(1, 1 - depth, r)
    if b + r < N: m[b:b + r] = np.linspace(1 - depth, 1, r)
    return m
bed *= .55 * dip(pg - .3, m4 + 1, .85, .15) * dip(1.8, 2.6, .6, .1)
sfx *= 1 - .45 * duck

mix = voice + bed + sfx
pk = np.abs(mix).max(); mix = mix / max(pk, 1e-9) * .89
st = np.stack([mix, mix], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
with wave.open(os.path.join(HERE, 'out', 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())
print('mix', round(DUR, 2), 's, peak before norm', round(pk, 2))
