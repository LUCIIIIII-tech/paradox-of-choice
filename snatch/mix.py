"""Sound for SNATCH (Paolo's phone grabbed at the back of the jeep, the GCash drained) -> out/mix.wav (48 kHz stereo). Real Mixkit SFX (sfx_real/) + the kit, a rainy Recto street/jeep bed, the music bed ducked under the voice.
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

def cut(name, d, fade=.15):
    y = real(name)[:int(d * SR)].copy(); f = min(len(y), int(fade * SR)); y[-f:] *= np.linspace(1, 0, f); return y
sfx = np.zeros(N)
ED = TL["dur"]; ub = W('h1', 'ubos')
# ---- the bed: rainy Recto at night; the jeep engine under the jeep beats; a room fan for the at-home steps; the street again at the end ----
sfx += bed_layer('nightcity', [(0, .3), (T0('c1'), .3), (T0('c1') + .4, .08), (T0('z1'), .08), (T0('z1') + .5, .3), (ED, .3)])
sfx += bed_layer('rain', [(0, .22), (T0('h2'), .22), (T0('b1'), .1), (T0('b2'), .22), (E('b2'), .22), (E('b2') + .4, 0), (ED, 0)])
sfx += bed_layer('moto', [(0, 0), (T0('b1') - .1, 0), (T0('b1') + .2, .22), (E('b1'), .22), (E('b1') + .3, 0), (ED, 0)])
sfx += bed_layer('roomtone', [(0, 0), (T0('r1') - .2, 0), (T0('r1'), .2), (E('c2'), .2), (E('c2') + .3, 0), (ED, 0)])
# ---- frame 0: the grab: whoosh, hit, the alert; the balance drains in pings and coins; P0.00 slams on "ubos" ----
put(sfx, kit('mk-tech-alert'), 0, .45); put(sfx, kit('mk-s-bass-hit'), .02, .6); put(sfx, kit('mk-s-tr-swoosh'), .05, .55); put(sfx, real('punch'), .1, .45)
for i, a in enumerate(np.arange(.8, ub - .2, .32)): put(sfx, kit('mk-s-msg-pop'), a, .28); put(sfx, real('coins'), a + .05, .18)
put(sfx, kit('mk-big-impact'), ub - .03, .6); put(sfx, kit('mk-tech-alert'), ub + .05, .3)
put(sfx, cut('steps', 3.5), T0('h2') + .1, .55); put(sfx, real('whistle')[:int(1.2 * SR)], W('h2', 'laman') + .3, .12); put(sfx, kit('mk-suspense-hit'), W('h2', 'laman') - .02, .45)
# ---- the true case: the jeep, the pickpocket, the two withdrawals, the loan, the SIM and the OTP ----
put(sfx, kit('mk-s-tr-swoosh'), W('b1', 'nadukutan') - .1, .4); put(sfx, real('crinkle')[:int(1.2 * SR)], W('b1', 'nadukutan'), .35)
put(sfx, kit('mk-click-error'), W('b1', 'forty') - .05, .35); put(sfx, real('coins'), W('b1', 'forty'), .35)
put(sfx, kit('mk-click-error'), W('b1', 'tapos') + .3, .35); put(sfx, real('coins'), W('b1', 'tapos') + .35, .35)
put(sfx, kit('mk-s-msg-pop'), W('b2', 'nagloan') - .05, .35); put(sfx, kit('mk-s-bass-hit'), W('b2', 'twenty') - .02, .5); put(sfx, cut('heartmx', E('b2') - W('b2', 'twenty') + .3), W('b2', 'twenty'), .3)
put(sfx, kit('mk-scifi-click'), W('b3', 'susi') - .05, .35); put(sfx, kit('mk-metal-lock'), W('b3', 'susi'), .3)
for i in range(3): put(sfx, kit('mk-s-msg-pop'), W('b3', 'dumarating') + i * .35, .3)
# ---- don't chase: steps fade, the money keeps leaving ----
put(sfx, cut('steps', 2.5), T0('x1') + .1, .4); put(sfx, kit('mk-s-bass-hit'), W('x1', 'huwag') - .02, .5)
for i in range(4): put(sfx, real('coins'), W('x1', 'bawat') + .1 + i * .45, .25)
put(sfx, kit('mk-s-pop-whoosh'), T0('c1') + .1, .4); put(sfx, kit('mk-msg-pop'), T0('c1') + 1.2, .3)
# ---- the four steps: a dial and ringback, the lock click, the SIM cut, the erase, the police desk ----
put(sfx, kit('mk-s-swipe-zoom'), T0('r1'), .35); put(sfx, cut('dialtone', 1.6), W('r1', 'tawagan') + .1, .2)
for i in range(4): put(sfx, kit('mk-s-bubble-click'), W('r1', 'two') + i * .22, .3)
put(sfx, real('lock'), W('r1', 'ipalock'), .6); put(sfx, kit('mk-success'), W('r1', 'ipalock') + .3, .25)
put(sfx, kit('mk-s-swipe-zoom'), T0('r2'), .35); put(sfx, kit('mk-metal-lock'), W('r2', 'ipablock'), .45); put(sfx, kit('mk-glitch-small'), W('r2', 'wala'), .3)
put(sfx, kit('mk-s-swipe-zoom'), T0('r3'), .35); put(sfx, kit('mk-text-glitch'), W('r3', 'burahin'), .35); put(sfx, kit('mk-scifi-confirm'), W('r3', 'find') + .3, .3)
put(sfx, kit('mk-s-swipe-zoom'), T0('r4'), .35); put(sfx, real('deskring'), W('r4', 'ireport'), .4); put(sfx, kit('mk-staple'), W('r4', 'pulis') + .2, .45)
put(sfx, real('ding'), T0('c2') + .1, .35); put(sfx, kit('mk-msg-pop'), W('c2', 'oo'), .35); put(sfx, kit('mk-msg-pop'), W('z1', 'isend'), .35)
put(sfx, kit('mk-s-bass-hit'), W('z1', 'dark') - .02, .6); put(sfx, kit('mk-suspense-hit'), W('z1', 'dark'), .35)
bed *= .75
sfx *= (1 - .5 * duck)
hk = np.zeros(N)
def cut_at(y, t):
    y = y[:int(t * SR)].copy(); f = int(.02 * SR); y[-f:] *= np.linspace(1, 0, f); return y
def land(name, peak, t, gain, cut=False):
    y = kit(name); y = cut_at(y, peak) if cut else y; put(hk, y, t - peak, gain)
land('mk-trailer-riser', 1.66, T0('b1') - .02, .3, cut=True)
land('mk-drama-riser', 2.03, T0('x1') - .02, .35, cut=True)
land('mk-stutter-riser', 2.67, T0('r1') - .02, .25, cut=True)
land('mk-trailer-whoosh-impact', 2.57, T0('z1'), .35)
sfx += hk * (1 - .5 * duck)

mix = voice * 1.8 + bed + sfx
for a in list(np.arange(0, 6, 1.0)) + [ub, T0('b1') + 1, T0('r1') + 1, W('r1', 'ipalock')]:
    i = int(a * SR); v = np.sqrt(((voice[i:i + SR] * 1.8) ** 2).mean() + 1e-12); r = np.sqrt(((bed + sfx)[i:i + SR] ** 2).mean() + 1e-12); print(f'{a:5.1f}s voice-rest {20 * np.log10(v / r):+5.1f} dB')
pk = np.abs(mix).max(); mix = mix / max(pk, 1e-9) * .89
st2 = np.stack([mix, mix], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
with wave.open(os.path.join(HERE, 'out', 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st2 * 32767).astype('<i2').tobytes())
print('mix', round(DUR, 2), 's, peak before norm', round(pk, 2))
