"""Sound for PANAKIP (the distraction reel). Old header: BAKIT NANINIGARILYO -> out/mix.wav (48 kHz stereo).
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

bg = W('h1', 'biglang'); tg = Wn('h1', 'may', 2)
def beep(t, g_=.25, f=2900, d=.12):
    tt = np.arange(int(d * SR)) / SR; y = np.sin(2 * np.pi * f * tt) * np.minimum(1, np.minimum(tt / .004, (d - tt) / .01)); put(sfx, y, t, g_)
def coins(t, g_=.35):
    for i in range(5):
        tt = np.arange(int(.25 * SR)) / SR; f = 3200 + 900 * rng.random(); put(sfx, np.sin(2 * np.pi * f * tt) * np.exp(-tt * 22), t + i * .05 + rng.random() * .03, g_ * (.5 + .5 * rng.random()))
def rustle(t, d=.5, g_=.3):
    y = noise(d, 3) * np.sin(np.linspace(0, np.pi, int(d * SR))) ** 2 * .3; put(sfx, y, t, g_)
# ---- frame 0: the vault. A low hit, the money pulled out (paper rustle, a metal scrape), a heartbeat ----
put(sfx, kit('mk-s-bass-hit'), 0, .75); put(sfx, kit('mk-suspense-hit'), .02, .45); rustle(.15, .7, .5); rustle(1.0, .5, .35); put(sfx, kit('mk-s-metal-plate'), .3, .3); put(sfx, real('heartslow')[:int(bg * SR)], 0, .35)
# ---- the cut to the TV: a news sting ----
put(sfx, kit('mk-big-impact'), bg - .02, .65); put(sfx, kit('mk-tech-alert'), bg + .05, .35); put(sfx, kit('mk-glitch-static'), bg + .3, .2)
for i in range(3): beep(bg + .25 + i * .16, .16, 1800 + i * 300, .09)
put(sfx, kit('mk-mystery-drum'), W('h1', 'napansin') - .05, .4)
# ---- the narrator: a low hit, the lamp buzz ----
put(sfx, kit('mk-s-bass-hit'), tg - .02, .6); put(sfx, kit('mk-buzz-glitch'), tg + .05, .25)
# ---- phones: notification pings one after another; then the box in the dark ----
for i in range(9): put(sfx, kit('mk-s-msg-pop'), T0('h2') + .1 + i * .16, .22)
put(sfx, kit('mk-metal-lock'), W('h2', 'may') + .1, .4)
# ---- the dead cat: a whoosh, the thud on the table, papers ----
put(sfx, kit('mk-s-paper-slide'), T0('b1') + .1, .3); ps = W('b1', 'pusa') + .1; put(sfx, kit('mk-s-tr-swoosh'), ps - .4, .4)
put(sfx, kit('mk-plank-drop'), ps, .6); put(sfx, kit('mk-s-bass-hit'), ps, .5); rustle(ps + .05, .9, .5); put(sfx, kit('mk-s-paper-flick'), ps + .2, .35)
put(sfx, kit('mk-s-paper-slide'), W('b1', 'lahat') + .4, .3)
# ---- Rome: a crowd murmur made of noise swells, a drum, the phones' pings ----
cw = noise(E('b2') - T0('b2'), 40) * 6 * np.minimum(1, np.linspace(0, 3, int((E('b2') - T0('b2')) * SR))); put(sfx, cw * .05, T0('b2'), 1)
put(sfx, kit('mk-mystery-drum'), W('b2', 'two') - .05, .4); put(sfx, kit('mk-s-tr-swoosh'), W('b2', 'tinapay') - .2, .3)
for i in range(6): put(sfx, kit('mk-s-msg-pop'), W('b2', 'para') + .1 + i * .13, .2)
# ---- attention: a sweep of the light; cards slapping down; the one sliding off ----
put(sfx, kit('mk-light-sweep'), T0('b3') + .1, .3)
for i in range(5): put(sfx, kit('mk-s-paper-flick'), W('b3', 'iilang') + i * .55, .4)
put(sfx, kit('mk-s-paper-slide'), W('b3', 'iilang') + 1.5, .35)
# ---- tired: the TV's stings one after another, the drone, the remote hitting the floor, the reveal hit ----
dr = np.arange(int((E('x1') - T0('x1') + .5) * SR)) / SR; put(sfx, (np.sin(2 * np.pi * 41 * dr) + .5 * np.sin(2 * np.pi * 61.5 * dr)) * .08 * np.minimum(1, dr / 2), T0('x1'), 1)
for i in range(5): put(sfx, kit('mk-glitch-small'), W('x1', 'kapag') + i * .45, .25); beep(W('x1', 'kapag') + i * .45 + .05, .1, 1600 + 200 * i, .08)
put(sfx, kit('mk-plank-drop'), W('x1', 'susuko') + .95, .45); put(sfx, kit('mk-big-impact'), W('x1', 'doon') - .03, .65); put(sfx, kit('mk-shockwave'), W('x1', 'doon'), .35)
# ---- what to do: the TV clicking off, a pen scratch for the red line ----
put(sfx, real('switch'), W('r1', 'anong'), .5); put(sfx, kit('mk-pencil'), W('r1', 'sundan') + .1, .4); put(sfx, kit('mk-scifi-confirm'), W('r1', 'sundan') + 1.4, .25)
# ---- CTAs and the tagline ----
for lid in ('c1', 'c2', 'z1'): put(sfx, kit('mk-s-pop-whoosh'), T0(lid) + .1, .4); put(sfx, kit('mk-msg-pop'), T0(lid) + 1.5, .35)
for lid in ('h2', 'c1', 'b1', 'b2', 'b3', 'x1', 'c2', 'r1', 'z1'): put(sfx, real('sweep')[:int(1.2 * SR)], T0(lid) - .3, .12)
put(sfx, kit('mk-s-bass-hit'), W('z1', 'dark') - .02, .6); put(sfx, kit('mk-suspense-hit'), W('z1', 'dark'), .35)
sn = bg; al = bg
bed *= .85 * dip(0, sn + .4, .8, .3)
sfx *= (1 - .6 * duck)
hk = np.zeros(N)
def cut_at(y, t):
    y = y[:int(t * SR)].copy(); f = int(.02 * SR); y[-f:] *= np.linspace(1, 0, f); return y
def land(name, peak, t, gain, cut=False):
    y = kit(name); y = cut_at(y, peak) if cut else y; put(hk, y, t - peak, gain)
land('mk-drama-riser', 2.03, al - .02, .35, cut=True)
land('mk-stutter-riser', 2.67, W('b1', 'pusa') + .08, .22, cut=True)
land('mk-trailer-riser', 1.66, W('x1', 'doon') - .02, .4, cut=True); land('mk-power-bass', .55, W('x1', 'doon'), .4)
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
