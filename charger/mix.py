"""Sound for CHARGER SA UNAN -> out/mix.wav (48 kHz stereo).
Frame 0: a low drone, a clock ticking, the soft charging chime; music playing faint from the phone. On "hindi na siya nagising": a sharp pop, then dead silence.
Then the morning (quiet room tone), the sizzle of the cell, fire crackle on the rooftops, the reveal hit, a spark when the plug is pulled, CTA pops.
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

mus = load(f'{KIT}/music/echoes.mp3'); mus = np.tile(mus, N // len(mus) + 1)[:N]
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
hn = W('h1', 'hindi')
# the clock: a tick every second (a short filtered click), all through the night scenes
tk = np.zeros(int(.04 * SR)); tk[:200] = np.sin(np.linspace(0, 60, 200)) * np.exp(-np.linspace(0, 8, 200)); clk = np.zeros(N)
for s_ in np.arange(0, N / SR, 1.0): put(clk, tk, s_, .25)
sfx += clk * envelope([(0, 1), (hn, 1), (hn + .02, 0), (T0('h2'), .7), (E('h2'), .7), (E('h2') + .3, 0), (T0('r4'), .7), (DUR, .7)])
# the charging chime and faint music from the phone (a soft two-note loop)
tone(880, 1320, .25, .2, .08); tone(660, 990, .3, .5, .06)
mu = np.zeros(N); n_ = int((hn - .2) * SR); tm = np.arange(n_) / SR; mel = sum(np.sin(2 * np.pi * f * tm) * (np.floor(tm * 2 + i) % 2) for i, f in enumerate([440, 554, 659])) * .02 * np.exp(-((tm * 2) % 1) * 3); mu[:n_] = mel; sfx += mu
# the pop and the silence
put(sfx, kit('mk-glass-hit'), hn - .02, .5); put(sfx, real('drumimpact'), hn, .7); put(sfx, kit('mk-big-impact'), hn - 1.6, .45); put(sfx, kit('mk-s-hard-pop'), hn, .5)
# shock layer: a hit on frame 0, the phone sparks, then the blast on "hindi" with an ear-ring tail instead of a long silence
put(sfx, kit('mk-intro-impact'), 0, .75); put(sfx, kit('mk-electro-hit'), .02, .55); put(sfx, kit('mk-buzz-glitch'), .05, .35)
put(sfx, kit('mk-electro-hit'), W('h1', 'siya') - .03, .4); put(sfx, kit('mk-glitch-small'), W('h1', 'pero') - .03, .35)
put(sfx, kit('mk-metal-explosion'), hn - .02, .7); put(sfx, kit('mk-shockwave'), hn, .6); put(sfx, kit('mk-bass-hit'), hn, .6)
rt = np.arange(int(1.6 * SR)) / SR; ring = np.sin(2 * np.pi * 3800 * rt) * .05 * np.exp(-rt * 2.2) * np.minimum(1, rt / .03); put(sfx, ring, hn + .1, 1)
put(sfx, kit('mk-suspense-hit'), W('h2', 'fourteen') - .03, .45); put(sfx, kit('mk-s-zoom-impact'), W('h2', 'unan') - .03, .35)
put(sfx, kit('mk-metal-explosion'), W('h3', 'sumabog') - .03, .5); put(sfx, kit('mk-shockwave'), W('h3', 'sumabog'), .4)
# the case: a heartbeat under the date and the age
put(sfx, real('heartslow'), T0('h2'), .35)
# the morning: a soft room tone and a rooster far off is cliche; a single low swell instead
put(sfx, kit('mk-intense-hum'), T0('h3'), .3); put(sfx, kit('mk-s-bass-hit'), W('h3', 'sumabog') - .05, .5)
# the outlet: a faint electrical buzz
pm = np.arange(int(5 * SR)) / SR; buzz = (np.sin(2 * np.pi * 120 * pm) + .4 * np.sin(2 * np.pi * 240 * pm)) * .025 * np.minimum(1, pm / .5); put(sfx, buzz, T0('h4'), 1)
# the battery: a rising sizzle (filtered noise) and a vent whoosh at the end
rng = np.random.default_rng(5); nz = rng.normal(0, 1, int((E('h5') - T0('h5')) * SR)); nz = np.convolve(nz, np.ones(6) / 6, 'same') * np.linspace(.0, .08, len(nz)); put(sfx, nz, T0('h5'), 1); put(sfx, kit('mk-fire-swoosh'), E('h5') - 1.2, .4)
# the rooftops: crackle from noise bursts, a low roar
cr = np.zeros(int((E('h6') - T0('h6') + .5) * SR)); 
for i in range(400): j = int(rng.random() * (len(cr) - 400)); cr[j:j + 300] += rng.normal(0, 1, 300) * np.exp(-np.linspace(0, 6, 300)) * (.1 + .2 * rng.random())
put(sfx, cr * .2, T0('h6'), 1); put(sfx, real('fire')[:int((E('h6') - T0('h6') + .5) * SR)], T0('h6'), .5); put(sfx, real('rumble'), T0('h6'), .4)
# reveal: the street, a hit on the X
put(sfx, kit('mk-s-zoom-impact'), W('x1', 'quality') - .05, .5); put(sfx, kit('mk-mystery-drum'), W('x1', 'bangketa') - .05, .4)
# rules: the phone set down, the tick and the cross, the plug yanked with a spark, the clock
put(sfx, kit('mk-s-paper-slide'), W('r1', 'huwag') + .8, .3); put(sfx, kit('mk-success'), W('r2', 'original'), .25); put(sfx, kit('mk-click-error'), W('r2', 'certified'), .3)
put(sfx, kit('mk-electro-hit'), W('r3', 'tanggalin'), .45)
for lid in ('c1', 'c2', 'z1'): put(sfx, kit('mk-s-pop-whoosh'), T0(lid) + .1, .4); put(sfx, kit('mk-msg-pop'), T0(lid) + 1.5, .35)
for lid in ('r1', 'r2', 'r3', 'r4'): put(sfx, kit('mk-s-msg-pop'), T0(lid) + .1, .18)
for lid in ('h2', 'h3', 'h4', 'h5', 'h6', 'c1', 'x1', 'r1', 'r2', 'r3', 'r4', 'c2', 'z1'): put(sfx, real('sweep')[:int(1.2 * SR)], T0(lid) - .3, .12)

def dip(t0, t1, depth, ramp=.25):
    a, b = int(t0 * SR), int(t1 * SR); r = int(ramp * SR); m = np.ones(N)
    m[max(0, a):max(0, b)] = 1 - depth
    if a - r > 0: m[a - r:a] = np.linspace(1, 1 - depth, r)
    if b + r < N: m[b:b + r] = np.linspace(1 - depth, 1, r)
    return m
bed *= .85 * dip(0, hn + .5, .85, .3)
sfx *= (1 - .6 * duck)

hk = np.zeros(N)
def cut_at(y, t):
    y = y[:int(t * SR)].copy(); f = int(.02 * SR); y[-f:] *= np.linspace(1, 0, f); return y
def land(name, peak, t, gain, cut=False):
    y = kit(name); y = cut_at(y, peak) if cut else y; put(hk, y, t - peak, gain)
land('mk-drama-riser', 2.03, hn - .02, .35, cut=True)
land('mk-stutter-riser', 2.67, W('h4', 'sasabihin') - .02, .3, cut=True)
land('mk-trailer-riser', 1.66, W('x1', 'bangketa') - .02, .4, cut=True); land('mk-power-bass', .55, W('x1', 'bangketa'), .4)
for lid in ('r1', 'r2', 'r3', 'r4'):
    put(hk, kit('mk-s-tr-swoosh'), T0(lid) - .25, .28); land('mk-zoom-impact', .33, T0(lid), .28)
land('mk-trailer-whoosh-impact', 2.57, T0('z1'), .35)
sfx += hk * (1 - .5 * duck)
sil = dip(hn + .9, hn + 1.15, .9, .05)           # a short hush after the blast; the ear-ring carries the gap
sfx *= sil; bed *= sil

mix = voice * 1.8 + bed + sfx
pk = np.abs(mix).max(); mix = mix / max(pk, 1e-9) * .89
st2 = np.stack([mix, mix], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
with wave.open(os.path.join(HERE, 'out', 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st2 * 32767).astype('<i2').tobytes())
print('mix', round(DUR, 2), 's, peak before norm', round(pk, 2))
