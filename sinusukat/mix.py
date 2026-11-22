"""Sound for SINUSUKAT KA NIYA -> out/mix.wav (48 kHz stereo).
Hook sound from frame 0: a phone buzzing on the nightstand (a real vibration motor is a low pulsed hum, synthesized here),
the python's hiss, a heartbeat; then message pops, typing, a tape-measure zip, stamps, crickets at night.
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
fade = np.ones(N); fi, fo = int(.8 * SR), int(2.5 * SR); fade[:fi] = np.linspace(0, 1, fi); fade[-fo:] = np.linspace(1, 0, fo); bed *= fade

REAL = os.path.join(HERE, 'sfx_real'); _rc = {}
def real(name):
    if name not in _rc: _rc[name] = load(os.path.join(REAL, name + '.mp3'))
    return _rc[name]
def kit(name): return load(f'{KIT}/sfx/{name}.wav')
def bed_layer(name, pts):
    y = real(name); y = np.tile(y, int(np.ceil(N / max(1, len(y)))) + 1)[:N]
    ts = np.array([p[0] for p in pts]) * SR; gs = np.array([p[1] for p in pts]); return y * np.interp(np.arange(N), ts, gs, left=0, right=0)
def buzz(t, n=2, gain=.35):              # phone on a wooden nightstand: two 0.4 s pulses of a ~160 Hz motor with a wood rattle
    for k in range(n):
        d = .42; tt = np.arange(int(d * SR)) / SR; y = (np.sin(2 * np.pi * 158 * tt) + .5 * np.sign(np.sin(2 * np.pi * 79 * tt)) * .3) * np.minimum(1, np.minimum(tt / .02, (d - tt) / .04))
        put(sfx, y, t + k * .62, gain)
def zip_(t, d, gain=.3):                  # a tape measure running out: fast clicks
    for k in range(int(d * 28)): n = int(.01 * SR); tt = np.arange(n) / SR; put(sfx, np.sin(2 * np.pi * 3200 * tt) * np.exp(-tt / .002), t + k / 28, gain)

sfx = np.zeros(N)
sfx += bed_layer('crickets', [(0, .2), (T0('k5'), .2), (T0('k5') + .3, .05), (T0('c1') - .3, .05), (T0('c1'), .2), (DUR, .2)])
sfx += bed_layer('windin', [(0, .1), (DUR, .1)])
# hook: buzz at frame 0, the hiss, the heartbeat; the tape runs out on "sinusukat"
buzz(0.0); put(sfx, kit('mk-suspense-hit'), 0.0, .45); put(sfx, real('hiss'), .5, .5); put(sfx, real('heartslow')[:int(4 * SR)], .3, .3)
put(sfx, kit('mk-s-bass-hit'), W('k2', 'sinusukat') - .05, .5); zip_(W('k2', 'sinusukat') - .1, 1.2)
# the eye, the stamp
put(sfx, real('hiss'), T0('k3') + .2, .4); for_ = None
put(sfx, kit('mk-s-msg-pop'), W('k3', 'linggong') - .2, .3); put(sfx, kit('mk-s-msg-pop'), W('k3', 'gabigabi') - .1, .3); put(sfx, kit('mk-suspense-hit'), W('k3', 'kasya') - .05, .4)
put(sfx, real('woodhit'), W('k4', 'tao') - .2, .7); put(sfx, kit('mk-s-bass-hit'), W('k4', 'tao') - .2, .45)
# the first chat: a stream of pops, then the GROOMING stamp
for k in range(5): put(sfx, kit('mk-msg-pop'), T0('k5') + k * .4, .3)
put(sfx, kit('mk-phone-typing'), T0('k5') + 2, .2); put(sfx, real('woodhit'), W('k5', 'grooming') - .15, .75); put(sfx, kit('mk-s-bass-hit'), W('k5', 'grooming') - .15, .5)
# the five stages
put(sfx, real('hiss'), T0('a1') + .5, .3); put(sfx, kit('mk-paper-flick'), W('a1', 'pinipili') - .2, .4)
put(sfx, kit('mk-sparkle-poof'), W('a2', 'regalo') - .2, .3)
for k in range(3): put(sfx, kit('mk-msg-pop'), W('a2', 'regalo') + k * .6, .25)
for k in range(4): put(sfx, kit('mk-glitch-small'), W('a3', 'inilalayo') + k * .5, .25)
put(sfx, kit('mk-msg-pop'), W('a3', 'hindi') - .2, .35)
for k, w_ in enumerate(['maliit', 'maliit', 'palaki', 'palaki']): put(sfx, kit('mk-msg-pop'), W('a4', w_) - .2 + (k % 2) * .7, .3)
zip_(W('a4', 'tinitest'), 2.0, .22)
put(sfx, kit('mk-msg-pop'), T0('a5') + .1, .3); put(sfx, kit('mk-msg-pop'), W('a5', 'atin') - .1, .35); put(sfx, real('whispers'), W('a5', 'atin') - .1, .35)
# when you try to leave: the coil tightens, the notification, the heart
put(sfx, real('hiss'), T0('b1') + .2, .5); buzz(W('b1', 'huwag') - .3, 2, .4); put(sfx, real('heartslow')[:int(4 * SR)], W('b1', 'huwag'), .4)
# the end
for k, w_ in enumerate(['bilis', 'inilalayo', 'sikreto']): put(sfx, kit('mk-s-msg-pop'), W('c1', w_) - .1, .3)
put(sfx, real('woodhit'), W('c2', 'sinusukat') - .15, .8); put(sfx, kit('mk-s-bass-hit'), W('c2', 'sinusukat') - .15, .55); put(sfx, real('hiss'), W('c2', 'sinusukat') + .3, .45)
put(sfx, kit('mk-phone-typing'), T0('z1'), .25); put(sfx, kit('mk-msg-pop'), T0('z1') + .3, .3); put(sfx, kit('mk-msg-pop'), T0('z1') + .9, .3)
for lid in ('k3', 'k4', 'k5', 'a1', 'a2', 'a3', 'a4', 'a5', 'b1', 'c1', 'z1'): put(sfx, kit('mk-s-sweep-short'), T0(lid) - .25, .14)

def dip(t0, t1, depth, ramp=.25):
    a, b = int(t0 * SR), int(t1 * SR); r = int(ramp * SR); m = np.ones(N)
    m[max(0, a):max(0, b)] = 1 - depth
    if a - r > 0: m[a - r:a] = np.linspace(1, 1 - depth, r)
    if b + r < N: m[b:b + r] = np.linspace(1 - depth, 1, r)
    return m
bed *= .6 * dip(T0('b1'), E('b1') + .3, .7, .2) * dip(T0('c2') - .2, E('c2') + .3, .6, .15)
sfx *= 1 - .45 * duck

mix = voice + bed + sfx
pk = np.abs(mix).max(); mix = mix / max(pk, 1e-9) * .89
st = np.stack([mix, mix], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
with wave.open(os.path.join(HERE, 'out', 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())
print('mix', round(DUR, 2), 's, peak before norm', round(pk, 2))
