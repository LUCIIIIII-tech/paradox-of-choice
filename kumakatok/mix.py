"""Sound for MAY KUMAKATOK -> out/mix.wav (48 kHz stereo).
Hook sound from frame 0: three knocks on a wooden door at 2 AM, crickets, a dog far off.
Then the chain going taut, the tape recorder, the hotline and 9-1-1 keypad tones (DTMF, generated: that is what a phone plays).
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
def W0(lid, w):     # exact word match (for short words like "pa")
    for x in LN[lid]['words']:
        if x[0].lower().strip(".,!?:'\"") == w: return x[1]
    return LN[lid]['t0']
sfx += bed_layer('crickets', [(0, .22), (DUR, .22)]) + bed_layer('ambience', [(0, .15), (DUR, .15)])
put(sfx, real('dog')[:int(3 * SR)], 1.6, .12)
# the knocks: the same times the picture uses (katok1.js knocks()); each a little different in weight
b = W('h1', 'buksan'); KN = [.02, .3, .58, b + .45, b + .7, T0('h2') + 2.2, T0('h2') + 2.45]
for i, k in enumerate(KN): y = real('knock'); y = slow(y, .94 + .1 * ((i * 7) % 3) / 2); put(sfx, y, k - .058, [1.0, .9, 1.05, .8, .85, .7, .75][i])
put(sfx, real('heartslow')[:int(4 * SR)], .8, .3)
# the card sliding in under the door: a short scrape
put(sfx, kit('mk-s-paper-slide'), W('h2', 'id') - .35, .5)
# the case file: the tape recorder running, a page
put(sfx, kit('mk-tape'), T0('h3') + .1, .25); put(sfx, kit('mk-s-page-turn'), T0('h3') + .2, .3)
# rule 1: the shove; the chain snaps taut, the screws creak
kd = W('r1', 'kadena'); put(sfx, real('drumimpact'), kd, .55); put(sfx, kit('mk-metal-plate'), kd + .1, .5); put(sfx, real('doorcreak')[int(.9 * SR):int(2.2 * SR)], kd - .3, .35); put(sfx, real('lock'), kd + .12, .4)
# rule 2: the viewer: a soft fish-eye whoosh
put(sfx, kit('mk-lens-af'), T0('r2') + .05, .3)
# rule 3 and 5: the keypad (DTMF) for 16211 and 911, then the ringback
dt = {'1': (697, 1209), '2': (697, 1336), '6': (770, 1477), '9': (852, 1477)}
n = W('r3', '16211')
for i, d in enumerate('16211'): tone(*dt[d], .15, n - .6 + i * .3, .2)
tone(440, 480, 1.0, n + 1.2, .1)
n9 = W('r5', '911')
for i, d in enumerate('911'): tone(*dt[d], .16, [n9 - .5, n9 - .1, n9 + .3][i], .22)
# rule 4: the feet outside shuffle back
put(sfx, real('breath'), W0('r4', 'pa') - .4, .25)
# the answer: the house goes dead quiet (beds dip), then the TV and the lights; his steps going away
th, ay, lp = W('x1', 'tumahimik'), W('x1', 'ayon'), W('x1', 'lumilipat')
put(sfx, real('switch'), th, .4); put(sfx, real('switch'), ay + 1.2, .4); put(sfx, real('rumble'), th - .2, .3)
# CTA: the bolt thrown, the chain on
put(sfx, real('lock'), T0('z1') + .05, .5); put(sfx, kit('mk-msg-pop'), W('z1', 'isend'), .3)
for lid in ('h1', 'r1', 'r2', 'r3', 'r4', 'r5'): put(sfx, kit('mk-s-msg-pop'), T0(lid) + .1, .2)
for lid in ('h2', 'h3', 'h4', 'r1', 'r2', 'r3', 'r4', 'r5', 'x1', 'z1'): put(sfx, real('sweep')[:int(1.2 * SR)], T0(lid) - .3, .12)

def dip(t0, t1, depth, ramp=.25):
    a, b = int(t0 * SR), int(t1 * SR); r = int(ramp * SR); m = np.ones(N)
    m[max(0, a):max(0, b)] = 1 - depth
    if a - r > 0: m[a - r:a] = np.linspace(1, 1 - depth, r)
    if b + r < N: m[b:b + r] = np.linspace(1 - depth, 1, r)
    return m
ky = ay
bed *= .85 * dip(0, E('h1') + .3, .35, .3) * dip(th, ay, .85, .2)
bed *= 1 + .3 * np.clip((np.arange(N) / SR - ay) / 1.5, 0, 1)
sfx *= 1 - .45 * duck

# hook layer: knocks carry frame 0; a sub pulse that speeds up until the answer; risers into the key words
hk = np.zeros(N)
def cut_at(y, t):
    y = y[:int(t * SR)].copy(); f = int(.02 * SR); y[-f:] *= np.linspace(1, 0, f); return y
def land(name, peak, t, gain, cut=False):
    y = kit(name); y = cut_at(y, peak) if cut else y; put(hk, y, t - peak, gain)
land('mk-big-impact', 1.66, b, .35)
bt, beats = 1.0, []
while bt < th - .2:
    beats.append(bt); bt += 60 / (70 + 26 * bt / th)
tt = np.arange(int(.35 * SR)) / SR; thump = np.sin(2 * np.pi * (48 + 30 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 9)
for bb in beats:
    put(hk, thump, bb, .45); put(hk, thump, bb + .22, .26)
put(hk, kit('mk-glitch-static'), T0('h3') - .1, .2)
land('mk-drama-riser', 2.03, W('h3', 'kumakatok') - .02, .45, cut=True); land('mk-mystery-drum', .07, W('h3', 'kumakatok'), .5)
land('mk-stutter-riser', 2.67, W('h4', 'pagkakamali') - .02, .3, cut=True)
land('mk-trailer-riser', 1.66, kd - .02, .4, cut=True)
for lid in ('r1', 'r2', 'r3', 'r4', 'r5'):
    put(hk, kit('mk-s-tr-swoosh'), T0(lid) - .25, .28); land('mk-zoom-impact', .33, T0(lid), .28)
land('mk-power-bass', .55, ay + 1.2, .4)
land('mk-trailer-whoosh-impact', 2.57, T0('z1'), .4)
sil = dip(th + .3, ay - .05, .8, .1)       # the quiet house: almost nothing but the voice
sfx *= sil
sfx += hk * (1 - .3 * duck)

mix = voice + bed + sfx
pk = np.abs(mix).max(); mix = mix / max(pk, 1e-9) * .89
st = np.stack([mix, mix], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
with wave.open(os.path.join(HERE, 'out', 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())
print('mix', round(DUR, 2), 's, peak before norm', round(pk, 2))
