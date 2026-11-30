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

na = W('h1', 'naamoy'); tg = W('h1', 'may'); sb = W('x1', 'sumabog')
def beep(t, g_=.25, f=2900, d=.12):
    tt = np.arange(int(d * SR)) / SR; y = np.sin(2 * np.pi * f * tt) * np.minimum(1, np.minimum(tt / .004, (d - tt) / .01)); put(sfx, y, t, g_)
def hiss(t, d, g_=.3):   # gas escaping: filtered noise with a slow swell
    y = noise(d, 2) - noise(d, 12); y = y * np.minimum(1, np.linspace(0, 4, len(y))) * np.minimum(1, np.linspace(4, 0, len(y))); put(sfx, y * .22, t, g_)
def boom(t, g_=1.0):
    n = int(2.6 * SR); tt = np.arange(n) / SR; y = (np.sin(2 * np.pi * (70 - 30 * tt) * tt) * np.exp(-tt * 1.6) + noise(2.6, 30)[:n] * 5 * np.exp(-tt * 2.4)) * .6; put(sfx, y, t, g_)
# ---- frame 0: a hit, the door creaking open, crickets outside, the gas hissing somewhere in the dark ----
put(sfx, kit('mk-s-bass-hit'), 0, .7); put(sfx, real('doorcreak'), .05, .6); put(sfx, real('crickets')[:int(na * SR)], 0, .14); hiss(.2, na + 1.2, .5)
put(sfx, kit('mk-suspense-hit'), W('h1', 'mario') - .05, .35); put(sfx, real('breath')[:int(1.1 * SR)], na - .05, .5); put(sfx, kit('mk-mystery-drum'), na + .1, .45)
put(sfx, kit('mk-s-bass-hit'), tg - .02, .6); put(sfx, kit('mk-buzz-glitch'), tg + .05, .25)
# ---- the kitchen, his steps, the reach ----
hiss(T0('h2'), E('h2') - T0('h2'), .6); put(sfx, real('steps')[:int(1.6 * SR)], W('h2', 'kaya'), .4); put(sfx, real('heartfast')[:int((E('h2') - W('h2', 'inabot') + .3) * SR)], W('h2', 'inabot') - .3, .45)
# ---- the switch: the click, the arc, then the blast ----
put(sfx, real('heartfast')[:int((sb - T0('x1')) * SR)], T0('x1'), .5); put(sfx, real('switch'), sb - .5, .8); put(sfx, kit('mk-electro-hit'), sb - .42, .6); put(sfx, kit('mk-lightning'), sb - .4, .3)
boom(sb, 1.0); put(sfx, kit('mk-metal-explosion'), sb - .02, .8); put(sfx, kit('mk-shockwave'), sb, .6); put(sfx, kit('mk-glass-hit'), sb + .12, .5); put(sfx, real('fire')[:int(5 * SR)], sb + .3, .45)
rt = np.arange(int(1.8 * SR)) / SR; put(sfx, np.sin(2 * np.pi * 3800 * rt) * .05 * np.exp(-rt * 2) * np.minimum(1, rt / .03), sb + .15, 1)
# ---- Tanza: the hiss, the room filling, the second blast, the fire after ----
put(sfx, kit('mk-mystery-drum'), W('b1', 'hulyo') - .05, .4); hiss(W('b1', 'tumagas') - .1, W('b1', 'sumabog') - W('b1', 'tumagas'), .7)
sb2 = W('b1', 'sumabog'); boom(sb2, .8); put(sfx, kit('mk-metal-explosion'), sb2 - .02, .6); put(sfx, kit('mk-glass-hit'), sb2 + .1, .4); put(sfx, real('fire')[:int(3 * SR)], sb2 + .3, .35)
# ---- why: the gas pouring, crawling; three clicks; the spark ----
hiss(T0('b2'), W('b2', 'kaya') - T0('b2'), .5); put(sfx, kit('mk-s-tr-swoosh'), W('b2', 'gumagapang') - .2, .3)
put(sfx, real('switch'), W('b2', 'switch'), .5); put(sfx, kit('mk-machine-on'), W('b2', 'ref'), .3); put(sfx, kit('mk-s-msg-pop'), W('b2', 'cellphone'), .4); put(sfx, kit('mk-electro-hit'), W('b2', 'sapat') - .03, .6); put(sfx, kit('mk-s-bass-hit'), W('b2', 'sapat'), .5)
# ---- rewind: tape rewind; the X; the regulator squeak and the hiss dying; the window; outside, calm ----
put(sfx, kit('mk-tape-rewind'), T0('r1'), .5); put(sfx, kit('mk-click-error'), W('r1', 'hindi') + .6, .4); hiss(W('r1', 'isinara') - .1, 1.3, .6); put(sfx, kit('mk-metal-lock'), W('r1', 'isinara') + 1.0, .45)
put(sfx, real('doorcreak'), W('r1', 'binuksan'), .4); put(sfx, kit('mk-wind-swoosh'), W('r1', 'binuksan') + .3, .3); put(sfx, real('crickets')[:int((E('r1') - W('r1', 'lumabas')) * SR)], W('r1', 'lumabas'), .2); put(sfx, kit('mk-success'), W('r1', 'lumabas') + .2, .25)
# ---- CTAs and the closing line ----
for lid in ('c1', 'c2', 'z1'): put(sfx, kit('mk-s-pop-whoosh'), T0(lid) + .1, .4); put(sfx, kit('mk-msg-pop'), T0(lid) + 1.5, .35)
for lid in ('h2', 'c1', 'b1', 'b2', 'c2', 'r1', 'z1'): put(sfx, real('sweep')[:int(1.2 * SR)], T0(lid) - .3, .12)
put(sfx, kit('mk-s-bass-hit'), W('z1', 'dark') - .02, .6); put(sfx, kit('mk-suspense-hit'), W('z1', 'dark'), .35)
sn = sb; al = sb; bg = sb
bed *= .85 * dip(0, na + .4, .8, .3)
sfx *= (1 - .6 * duck)
hk = np.zeros(N)
def cut_at(y, t):
    y = y[:int(t * SR)].copy(); f = int(.02 * SR); y[-f:] *= np.linspace(1, 0, f); return y
def land(name, peak, t, gain, cut=False):
    y = kit(name); y = cut_at(y, peak) if cut else y; put(hk, y, t - peak, gain)
land('mk-drama-riser', 2.03, sb - .5, .4, cut=True)
land('mk-trailer-riser', 1.66, W('b1', 'sumabog') - .02, .35, cut=True)
land('mk-stutter-riser', 2.67, W('b2', 'sapat') - .02, .25, cut=True)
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
