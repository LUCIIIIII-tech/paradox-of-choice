"""Sound for BYSTANDER -> out/mix.wav (48 kHz stereo).
Hook sound from frame 0: a train pulling through the station, a body hitting the tiles, the phone sliding away.
Then the intercom static (1968), the shoes, the keypad (DTMF, generated), footsteps stepping in, the icon pops.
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

def tone(f1, f2, d, t, gain=.25):        # a phone tone: two sines, soft edges
    tt = np.arange(int(d * SR)) / SR; y = (np.sin(2 * np.pi * f1 * tt) + np.sin(2 * np.pi * f2 * tt)) * .5 * np.minimum(1, np.minimum(tt / .01, (d - tt) / .02)); put(sfx, y, t, gain)
def slow(y, f): return np.interp(np.arange(0, len(y), 1 / f), np.arange(len(y)), y)
def steps(t0, t1, gain, rate=1.0, pitch=1.0):   # footsteps looped from t0 to t1 with a 0.15 s fade at the end
    y = slow(real('steps'), pitch * rate) if (pitch * rate) != 1 else real('steps'); n = int((t1 - t0) * SR); y = np.tile(y, n // len(y) + 1)[:n]; fo = min(len(y), int(.15 * SR)); y[-fo:] *= np.linspace(1, 0, fo); put(sfx, y, t0, gain)

sfx = np.zeros(N)
def W0(lid, w):
    for x in LN[lid]['words']:
        if x[0].lower().strip(".,!?:'\"%") == w: return x[1]
    return LN[lid]['t0']
# hook: the train already passing at frame 0, the fall, the phone sliding on the tiles
put(sfx, kit('mk-tr-tunnel'), 0, .7); put(sfx, real('rumble'), 0, .6); put(sfx, kit('mk-rocket-rumble')[:int(3 * SR)], 0, .25)
put(sfx, real('drumimpact'), .02, .65); put(sfx, kit('mk-s-paper-slide'), .1, .5); put(sfx, kit('mk-s-hard-pop'), .05, .25)
put(sfx, real('heartslow')[:int(3.5 * SR)], 1.0, .3)
# 1968: intercom static, the two bars
put(sfx, real('static'), T0('h2') - .1, .4); put(sfx, kit('mk-tape'), T0('h2') + .1, .2)
put(sfx, kit('mk-s-scifi-expand'), W('h2', '85') - .2, .4); put(sfx, kit('mk-s-scifi-expand'), W('h2', '31') - .2, .4); put(sfx, kit('mk-s-bass-hit'), W('h2', '31'), .45)
# the ring: heartbeat, a few shuffles
put(sfx, real('heartslow'), T0('h3'), .35)
for k in range(3): put(sfx, real('steps')[:int(.4 * SR)], T0('h3') + .4 + k * .7, .25)
# CTA icons
put(sfx, kit('mk-s-pop-whoosh'), T0('c1') + .1, .4); put(sfx, kit('mk-msg-pop'), T0('c1') + 1.5, .35)
put(sfx, kit('mk-s-pop-whoosh'), T0('c2') + .1, .4); put(sfx, kit('mk-msg-pop'), T0('c2') + 1.5, .35)
put(sfx, kit('mk-s-pop-whoosh'), T0('z1') + .1, .4); put(sfx, kit('mk-msg-pop'), T0('z1') + 1.5, .35)
# rule 1: the word breaking into noise
put(sfx, kit('mk-reverse-impact'), W('r1', 'tulong') - .3, .35); put(sfx, kit('mk-glitch-static'), W('r1', 'tulong') + .3, .3)
# rule 2: the spotlight finding him
put(sfx, kit('mk-light-sweep'), W('r2', 'ituro') - .2, .4); put(sfx, kit('mk-s-zoom-impact'), W('r2', 'ituro'), .35)
# rule 3: 9-1-1
dt = {'9': (852, 1477), '1': (697, 1209)}; n9 = W('r3', '911')
for i, d in enumerate('911'): tone(*dt[d], .16, [n9 - .5, n9 - .1, n9 + .3][i], .22)
# rule 4: one step in, then many
km, sn = W('r4', 'kumilos'), W('r4', 'susunod'); put(sfx, real('steps')[:int(.8 * SR)], km, .5)
for k in range(5): put(sfx, real('steps')[:int(.6 * SR)], sn + k * .12, .3)
# the reveal
put(sfx, real('heartfast')[:int(3 * SR)], T0('x1'), .3)
for lid in ('h1', 'r1', 'r2', 'r3', 'r4'): put(sfx, kit('mk-s-msg-pop'), T0(lid) + .1, .18)
for lid in ('h2', 'h3', 'c1', 'r1', 'r2', 'r3', 'r4', 'x1', 'c2', 'z1'): put(sfx, real('sweep')[:int(1.2 * SR)], T0(lid) - .3, .12)

def dip(t0, t1, depth, ramp=.25):
    a, b = int(t0 * SR), int(t1 * SR); r = int(ramp * SR); m = np.ones(N)
    m[max(0, a):max(0, b)] = 1 - depth
    if a - r > 0: m[a - r:a] = np.linspace(1, 1 - depth, r)
    if b + r < N: m[b:b + r] = np.linspace(1 - depth, 1, r)
    return m
bed *= .85 * dip(0, E('h1') + .2, .7, .3)
sfx *= 1 - .45 * duck

hk = np.zeros(N)
def cut_at(y, t):
    y = y[:int(t * SR)].copy(); f = int(.02 * SR); y[-f:] *= np.linspace(1, 0, f); return y
def land(name, peak, t, gain, cut=False):
    y = kit(name); y = cut_at(y, peak) if cut else y; put(hk, y, t - peak, gain)
land('mk-big-impact', 1.66, W('h1', 'walang'), .4)
land('mk-drama-riser', 2.03, W('h2', '31') - .02, .4, cut=True); land('mk-mystery-drum', .07, W('h2', '31'), .45)
land('mk-stutter-riser', 2.67, W('h3', 'pangungusap') - .02, .3, cut=True)
for lid in ('r1', 'r2', 'r3', 'r4'):
    put(hk, kit('mk-s-tr-swoosh'), T0(lid) - .25, .28); land('mk-zoom-impact', .33, T0(lid), .28)
land('mk-trailer-riser', 1.66, W('x1', 'ikaw') - .02, .4, cut=True); land('mk-power-bass', .55, W('x1', 'ikaw'), .4)
land('mk-trailer-whoosh-impact', 2.57, T0('z1'), .35)
sfx += hk * (1 - .3 * duck)

mix = voice + bed + sfx
pk = np.abs(mix).max(); mix = mix / max(pk, 1e-9) * .89
st2 = np.stack([mix, mix], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
with wave.open(os.path.join(HERE, 'out', 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st2 * 32767).astype('<i2').tobytes())
print('mix', round(DUR, 2), 's, peak before norm', round(pk, 2))
