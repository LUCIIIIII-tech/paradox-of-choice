"""Sound for TUTA LANG YAN -> out/mix.wav (48 kHz stereo).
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
sfx += bed_layer('crickets', [(0, .22), (DUR, .22)]) if os.path.exists(os.path.join(REAL, 'crickets.mp3')) else 0
# cold open: silence, a low growl (the puppy bark slowed way down), the hand, the snap, then nothing
def slow(y, f): return np.interp(np.arange(0, len(y), 1 / f), np.arange(len(y)), y)
put(sfx, slow(real('puppy')[:int(1.2 * SR)], 2.4), 0.0, .55); put(sfx, real('heartslow')[:int(2 * SR)], .2, .35)
snap = E('k1') + .15; put(sfx, kit('mk-s-bass-hit'), snap - .03, .7); put(sfx, kit('mk-hard-pop'), snap - .03, .45); put(sfx, real('puppy')[int(.0 * SR):int(.35 * SR)], snap, .6)
# typewriter title
for k in range(40): put(sfx, kit('mk-s-bubble-click'), T0('k2') - .2 + k * .045 + (.9 if k > 12 else 0) + (1.2 if k > 25 else 0), .12)
# flashback: rewind, the puppy, a giggle, the bite, the shrug
put(sfx, kit('mk-tape-rewind'), T0('k3') - .35, .35); put(sfx, real('puppy')[:int(2 * SR)], T0('k3'), .45); put(sfx, real('giggle'), T0('k3') + .2, .4)
put(sfx, kit('mk-s-bass-hit'), W('k3', 'kinagat') - .05, .55); put(sfx, kit('mk-s-msg-pop'), W('k3', 'hindi') - .1, .3)
put(sfx, kit('mk-fast-paging'), T0('k4') + .1, .3); put(sfx, real('heartslow')[:int(3 * SR)], W('k4', 'takot') - .2, .4); put(sfx, kit('mk-glass-hit'), W('k4', 'tubig') - .1, .25)
put(sfx, real('woodhit'), W('k4', 'wala') - .15, .75); put(sfx, kit('mk-s-bass-hit'), W('k4', 'wala') - .15, .5)
# facts on the board
for i in range(12): put(sfx, kit('mk-staple'), T0('a1') - .2 + i * .1, .12)
put(sfx, kit('mk-s-msg-pop'), W('a2', 'kalahati') - .2, .3); put(sfx, real('puppy')[int(3 * SR):int(4.5 * SR)], W('a2', 'alagang'), .3)
for w_ in ('nagtatago', 'buwan', 'taon'): put(sfx, kit('mk-paper-flick'), W('a3', w_) - .2, .35)
for w_ in ('tubig', 'hangin', 'lagnat'): put(sfx, kit('mk-paper-flick'), W('a4', w_) - .2, .35)
put(sfx, real('woodhit'), W('a4', 'kamatayan') - .3, .7); put(sfx, real('heartslow')[:int(2.5 * SR)], W('a4', 'kamatayan'), .35)
for w_ in ('bawang', 'pagsipsip', 'hintayin'): put(sfx, kit('mk-paper-flick'), W('a5', w_) - .2, .3); put(sfx, kit('mk-pencil'), W('a5', w_) + .2, .4)
put(sfx, real('faucet')[:int(4 * SR)], T0('b1'), .45); put(sfx, kit('mk-scifi-confirm'), W('b2', 'animal') - .2, .3); put(sfx, kit('mk-success'), W('b3', 'bakunahan'), .25); put(sfx, real('puppy')[:int(1.5 * SR)], W('b3', 'bakunahan') + .2, .35)
put(sfx, real('giggle'), T0('z1') + .2, .35); put(sfx, kit('mk-phone-typing'), W('z1', 'isend'), .25); put(sfx, kit('mk-msg-pop'), W('z1', 'isend') + .2, .3); put(sfx, kit('mk-msg-pop'), W('z1', 'isend') + .9, .3)
for lid in ('k3', 'k4', 'a1', 'a2', 'a3', 'a4', 'a5', 'b1', 'b2', 'b3', 'z1'): put(sfx, kit('mk-s-sweep-short'), T0(lid) - .25, .14)

def dip(t0, t1, depth, ramp=.25):
    a, b = int(t0 * SR), int(t1 * SR); r = int(ramp * SR); m = np.ones(N)
    m[max(0, a):max(0, b)] = 1 - depth
    if a - r > 0: m[a - r:a] = np.linspace(1, 1 - depth, r)
    if b + r < N: m[b:b + r] = np.linspace(1 - depth, 1, r)
    return m
bed *= .6 * dip(0, E('k2') + .2, .85, .3) * dip(W('k4', 'wala') - .2, E('k4') + .3, .7, .15)
sfx *= 1 - .45 * duck

mix = voice + bed + sfx
pk = np.abs(mix).max(); mix = mix / max(pk, 1e-9) * .89
st = np.stack([mix, mix], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
with wave.open(os.path.join(HERE, 'out', 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())
print('mix', round(DUR, 2), 's, peak before norm', round(pk, 2))
