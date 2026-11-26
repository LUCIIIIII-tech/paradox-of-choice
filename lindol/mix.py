"""Sound for LINDOL -> out/mix.wav (48 kHz stereo).
Frame 0: the phone's emergency alert (853 + 960 Hz, generated, the standard alert pair), a sub-bass rumble, the house creaking, glass shattering, plaster falling.
Then the fault map drone, the drill (the rumble cuts dead on "tumigil"), the blocks crashing outside, the doorway debris, the CTA pops.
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
tt = np.arange(N) / SR
def envelope(pts): return np.interp(tt, [p[0] for p in pts], [p[1] for p in pts], left=0, right=0)
tg = W('r3', 'tumigil')
# the quake rumble: brown noise, low-passed (one-pole), with a slow wobble; strongest in the hook, back for the drill and the street, gone at "tumigil"
rng = np.random.default_rng(7); wn = rng.normal(0, 1, N); br = np.cumsum(wn); br -= np.convolve(br, np.ones(4801) / 4801, 'same'); br /= np.abs(br).max() + 1e-9
lp = np.zeros(N); a = .02
for i in range(1, N): lp[i] = lp[i - 1] + a * (br[i] - lp[i - 1])
lp /= np.abs(lp).max() + 1e-9; wob = .7 + .3 * np.sin(2 * np.pi * 1.7 * tt)
rumble = lp * wob * envelope([(0, 1.2), (E('h1'), .9), (E('h1') + .4, 0), (T0('h3'), .35), (E('c1'), .3), (T0('r1'), .9), (tg, .9), (tg + .15, 0), (T0('r4'), .8), (E('r4'), .8), (T0('x1'), .45), (E('x1'), .3), (E('x1') + .3, 0)])
sfx += rumble * .45; put(sfx, real('rumble'), 0, .7); put(sfx, kit('mk-bass-rumble'), 0, .5); put(sfx, kit('mk-rocket-rumble')[:int(4 * SR)], 0, .3)
# the emergency alert: both tones at once, pulsed 0.5 s on / 0.1 s off, from frame 0 for about 3.5 s, then ducking under the voice
al = np.zeros(N); n_ = int(3.6 * SR); ta = np.arange(n_) / SR; tone2 = (np.sin(2 * np.pi * 853 * ta) + np.sin(2 * np.pi * 960 * ta)) * .5 * ((ta % .6) < .5)
tone2 *= np.minimum(1, np.minimum(ta / .01, (3.6 - ta) / .2)); al[:n_] = tone2; sfx += al * .28
# the first jolt: a huge low hit, the house creaking, the glass, the plaster
put(sfx, kit('mk-big-impact'), 0, .7); put(sfx, real('drumimpact'), .02, .7); put(sfx, real('doorcreak'), .3, .45); put(sfx, kit('mk-glass-hit'), 1.2, .6); put(sfx, kit('mk-s-glass-metal'), 1.22, .4)
for k in range(5): put(sfx, kit('mk-rocks')[:int(1.2 * SR)], .5 + k * .4, .25)
put(sfx, real('dog')[:int(3 * SR)], 1.4, .15)
# the map: a deep drone, a hit on the count, the tape on 1658
put(sfx, kit('mk-intense-hum'), T0('h2'), .4); put(sfx, kit('mk-s-bass-hit'), W('h2', 'thirty') - .05, .55); put(sfx, kit('mk-mystery-drum'), W('h2', 'sixteen') - .05, .4)
# the doorway: a creak
put(sfx, real('doorcreak'), T0('h3') + .2, .4)
# CTA icons
for lid in ('c1', 'c2', 'z1'): put(sfx, kit('mk-s-pop-whoosh'), T0(lid) + .1, .4); put(sfx, kit('mk-msg-pop'), T0(lid) + 1.5, .35)
# the drill: hands hit the floor; the table rattles; silence on "tumigil"
put(sfx, real('drumimpact'), W('r1', 'dumapa') + .05, .45); put(sfx, kit('mk-s-hard-pop'), W('r1', 'dumapa') + .06, .35)
for k in range(6): put(sfx, kit('mk-s-metal-plate')[:int(.4 * SR)], T0('r2') + k * .55, .15)
# outside: the blocks hit the sidewalk
for k in range(9): put(sfx, kit('mk-rocks')[:int(1.4 * SR)], T0('r4') + .3 + k * .22 + .5, .3)
put(sfx, kit('mk-metal-explosion'), T0('r4') + 1.0, .25)
# the reveal: debris through the doorway, the X
put(sfx, kit('mk-rocks'), W('x1', 'pintuan') + .3, .3); put(sfx, kit('mk-s-zoom-impact'), W('x1', 'pintuan'), .45)
for lid in ('r1', 'r2', 'r3', 'r4'): put(sfx, kit('mk-s-msg-pop'), T0(lid) + .1, .18)
for lid in ('h2', 'h3', 'c1', 'r1', 'r2', 'r3', 'r4', 'x1', 'c2', 'z1'): put(sfx, real('sweep')[:int(1.2 * SR)], T0(lid) - .3, .12)

def dip(t0, t1, depth, ramp=.25):
    a, b = int(t0 * SR), int(t1 * SR); r = int(ramp * SR); m = np.ones(N)
    m[max(0, a):max(0, b)] = 1 - depth
    if a - r > 0: m[a - r:a] = np.linspace(1, 1 - depth, r)
    if b + r < N: m[b:b + r] = np.linspace(1 - depth, 1, r)
    return m
bed *= .85 * dip(0, E('h1') + .3, .9, .3) * dip(tg, tg + 1.2, .9, .1)
sfx *= (1 - .7 * duck)

hk = np.zeros(N)
def cut_at(y, t):
    y = y[:int(t * SR)].copy(); f = int(.02 * SR); y[-f:] *= np.linspace(1, 0, f); return y
def land(name, peak, t, gain, cut=False):
    y = kit(name); y = cut_at(y, peak) if cut else y; put(hk, y, t - peak, gain)
land('mk-drama-riser', 2.03, W('h2', 'thirty') - .02, .4, cut=True)
land('mk-stutter-riser', 2.67, W('h3', 'sasabihin') - .02, .3, cut=True)
for lid in ('r1', 'r2', 'r3', 'r4'):
    put(hk, kit('mk-s-tr-swoosh'), T0(lid) - .25, .28); land('mk-zoom-impact', .33, T0(lid), .28)
land('mk-trailer-riser', 1.66, W('x1', 'pintuan') - .02, .4, cut=True); land('mk-power-bass', .55, W('x1', 'pintuan'), .4)
land('mk-trailer-whoosh-impact', 2.57, T0('z1'), .35)
sfx += hk * (1 - .6 * duck)

voice[:int(5.2 * SR)] *= 1.35
mix = voice * 1.8 + bed + sfx
pk = np.abs(mix).max(); mix = mix / max(pk, 1e-9) * .89
st2 = np.stack([mix, mix], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
with wave.open(os.path.join(HERE, 'out', 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st2 * 32767).astype('<i2').tobytes())
print('mix', round(DUR, 2), 's, peak before norm', round(pk, 2))
