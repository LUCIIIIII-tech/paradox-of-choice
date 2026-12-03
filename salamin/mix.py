"""Sound for GAS (Mario and the LPG leak). Old header: BAKIT NANINIGARILYO -> out/mix.wav (48 kHz stereo).
Frame 0: an impact with the lighter strike (flint spark, flame whoosh). "Sinindihan": the tip crackles on the first drag, a bass hit.
Then the store, a ten-second clock, nicotine up the vessel, dopamine shimmer, the withdrawal glitch, the loop reveal hit, the quitline tones, CTA pops.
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

sfx = np.zeros(N)
def dip(t0, t1, depth, ramp=.25):
    a, b = int(t0 * SR), int(t1 * SR); r = int(ramp * SR); m = np.ones(N)
    m[max(0, a):max(0, b)] = 1 - depth
    if a - r > 0: m[a - r:a] = np.linspace(1, 1 - depth, r)
    if b + r < N: m[b:b + r] = np.linspace(1 - depth, 1, r)
    return m
rng = np.random.default_rng(9)
def noise(d, smooth=1): y = rng.normal(0, 1, int(d * SR)); return np.convolve(y, np.ones(smooth) / smooth, 'same') if smooth > 1 else y
def strike(t, g=1.0):   # the lighter: a metal click, the flint rasp, then the gas catching
    n = int(.03 * SR); ck = np.sin(np.linspace(0, 260, n)) * np.exp(-np.linspace(0, 9, n)); put(sfx, ck, t, .5 * g)
    rs = noise(.12) * np.exp(-np.linspace(0, 5, int(.12 * SR))) * .25; put(sfx, rs, t + .01, g)
    gs = noise(.9, 8) * np.minimum(1, np.linspace(0, 6, int(.9 * SR))) * np.exp(-np.linspace(0, 2.5, int(.9 * SR))) * .35; put(sfx, gs, t + .06, g)
def crackle(t, d, g=1.0):   # paper and tobacco burning on a drag
    y = np.zeros(int(d * SR))
    for i in range(int(d * 90)): j = int(rng.random() * (len(y) - 300)); y[j:j + 200] += rng.normal(0, 1, 200) * np.exp(-np.linspace(0, 7, 200)) * (.1 + .3 * rng.random())
    put(sfx, y * np.sin(np.linspace(0, np.pi, len(y))) ** .5, t, g)
def dtmf(d, t, g=.25):
    F = {'1': (697, 1209), '5': (770, 1336), '8': (852, 1336)}; f1, f2 = F[d]; tt = np.arange(int(.18 * SR)) / SR; y = (np.sin(2 * np.pi * f1 * tt) + np.sin(2 * np.pi * f2 * tt)) * .5 * np.minimum(1, np.minimum(tt / .005, (.18 - tt) / .02)); put(sfx, y, t, g)
def Wn(lid, w, n):
    c = 0
    for x in LN[lid]['words']:
        if x[0].lower().strip('.,!?\'"').replace('-', '').startswith(w):
            if c == n: return x[1]
            c += 1
    return LN[lid]['t0']

kl = W('h1', 'kalaban'); ug = W('x1', 'repleksyon'); pj = W('p1', 'projection'); ak = W('r1', 'ako')
def flutter(t, d, g_=.3):   # wings beating: short bursts of soft noise
    n = int(d * SR); tt = np.arange(n) / SR; y = noise(d, 3)[:n] * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 14 * tt))) * np.minimum(1, np.minimum(tt / .05, (d - tt) / .1)); put(sfx, y * .25, t, g_)
def tap(t, g_=.5):   # a beak on glass: a bright click with a tiny ring
    n = int(.08 * SR); tt = np.arange(n) / SR; y = (np.sin(2 * np.pi * 3200 * tt) * .6 + np.sin(2 * np.pi * 5100 * tt) * .4) * np.exp(-tt * 60); put(sfx, y, t, g_)
# ---- frame 0: the fight already going: taps on the glass, wings, a hit ----
put(sfx, kit('mk-s-bass-hit'), 0, .7); flutter(0, 2.8, .45)
for i in range(7): tap(i * .42 + .05, .55)
put(sfx, kit('mk-suspense-hit'), kl - .02, .45); put(sfx, kit('mk-s-bass-hit'), W('h1', 'siya') - .02, .5)
# ---- the day: birds and the morning, the car door, steps ----
put(sfx, real('crickets')[:int((T0('b1') - T0('h2')) * SR)], T0('h2'), .1); flutter(W('h2', 'maya') - .3, 1.2, .3)
put(sfx, real('steps')[:int(2.5 * SR)], T0('b1') + .3, .35); put(sfx, kit('mk-metal-lock'), T0('b1') + .1, .3)
flutter(W('b2', 'dumapong') - .4, 1.0, .35); put(sfx, kit('mk-suspense-hit'), W('b2', 'ibang') - .05, .35)
# ---- the fight: a tap and a hit on each verb, wings throughout ----
flutter(T0('b3'), E('b3') - T0('b3'), .4)
for w, n in (('tinuka', 0), ('tumuka', 0), ('sinugod', 0), ('sinugod', 1)): t0 = Wn('b3', w, n); tap(t0, .6); tap(t0 + .12, .4); put(sfx, kit('mk-s-hard-pop'), t0, .35)
flutter(T0('b4'), E('b4') - T0('b4'), .3)
for i in range(int((E('b4') - T0('b4')) / .55) + 1): tap(T0('b4') + i * .55 + .1, .4)
# ---- the day passes: slower taps; the clock ----
for i in range(int((E('b5') - T0('b5')) / .8) + 1): tap(T0('b5') + i * .8, .35 - i * .02)
put(sfx, kit('mk-tape'), W('b5', 'tanghali') - .05, .2); put(sfx, kit('mk-tape'), W('b5', 'hapon') - .05, .2)
# ---- dusk ----
put(sfx, real('crickets')[:int((E('b6') - T0('b6')) * SR)], T0('b6'), .16); put(sfx, real('steps')[:int(1.8 * SR)], T0('b6') + .2, .3); put(sfx, kit('mk-suspense-hit'), W('b6', 'dugo') - .05, .35); put(sfx, real('heartslow')[:int(3 * SR)], W('b6', 'nakahiga'), .35)
put(sfx, kit('mk-s-bass-hit'), ug - .02, .55); put(sfx, kit('mk-glass-hit'), ug, .25)
# ---- the truth and the psychology ----
put(sfx, kit('mk-page-turn'), T0('s1'), .4); put(sfx, kit('mk-pencil'), T0('s1') + .8, .25)
put(sfx, kit('mk-s-bass-hit'), pj - .02, .55); put(sfx, kit('mk-glitch-small'), pj + .05, .3)
for w in ('katrabahong', 'social', 'minsan'): put(sfx, kit('mk-s-tr-swoosh'), W('p2', w) - .2, .3)
put(sfx, real('heartslow')[:int(3 * SR)], T0('p3'), .3); put(sfx, kit('mk-suspense-hit'), W('p3', 'wala') - .05, .35)
put(sfx, kit('mk-mystery-drum'), T0('r1') + .1, .35); put(sfx, kit('mk-s-bass-hit'), ak - .02, .5)
# ---- CTAs and the closing ----
flutter(T0('z1') + .1, 2.5, .3); put(sfx, kit('mk-msg-pop'), W('z1', 'comment'), .35); put(sfx, kit('mk-msg-pop'), W('z1', 'send'), .35)
for lid in ('h2', 'b2', 'b5', 'b6', 's1', 'p1', 'p2', 'p3', 'r1', 'z1'): put(sfx, real('sweep')[:int(1.2 * SR)], T0(lid) - .3, .12)
put(sfx, kit('mk-s-bass-hit'), W('z1', 'dark') - .02, .6); put(sfx, kit('mk-suspense-hit'), W('z1', 'dark'), .35)
sb = kl; sn = sb; al = sb; bg = sb
bed *= .85
sfx *= (1 - .6 * duck)
hk = np.zeros(N)
def cut_at(y, t):
    y = y[:int(t * SR)].copy(); f = int(.02 * SR); y[-f:] *= np.linspace(1, 0, f); return y
def land(name, peak, t, gain, cut=False):
    y = kit(name); y = cut_at(y, peak) if cut else y; put(hk, y, t - peak, gain)
land('mk-trailer-riser', 1.66, ug - .02, .3, cut=True)
land('mk-drama-riser', 2.03, pj - .02, .3, cut=True)
land('mk-stutter-riser', 2.67, ak - .02, .25, cut=True)
land('mk-trailer-whoosh-impact', 2.57, T0('z1'), .35)
sfx += hk * (1 - .5 * duck)

mix = voice * 1.8 + bed + sfx
for a in np.arange(0, 6, 1.0):
    i = int(a * SR); v = np.sqrt(((voice[i:i + SR] * 1.8) ** 2).mean() + 1e-12); r = np.sqrt(((bed + sfx)[i:i + SR] ** 2).mean() + 1e-12); print(f'{a:3.0f}s voice-rest {20 * np.log10(v / r):+5.1f} dB')
pk = np.abs(mix).max(); mix = mix / max(pk, 1e-9) * .89
st2 = np.stack([mix, mix], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
with wave.open(os.path.join(HERE, 'out', 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st2 * 32767).astype('<i2').tobytes())
print('mix', round(DUR, 2), 's, peak before norm', round(pk, 2))
