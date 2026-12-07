"""Sound for KURYENTE (Liza stuck on a broken extension, Paolo grabs her, the four steps) -> out/mix.wav (48 kHz stereo). Real Mixkit SFX (sfx_real/) + the kit, a rain bed with room tone, an electric hum while she is stuck, the music bed ducked under the voice.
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
ED = TL["dur"]; gh = W('h1', 'hinawakan'); dl = W('h1', 'dalawa')
def zap(t, g=.5, d=1.2): put(sfx, cut('sparks', d), t, g); put(sfx, kit('mk-electro-hit'), t, g * .8)
# ---- the bed: rain all through the story, softer on the cards and the steps; room tone; the stuck hum while the current runs ----
sfx += bed_layer('rain', [(0, .3), (T0('h2'), .3), (T0('h2') + .3, .1), (T0('b1'), .1), (T0('b1') + .3, .34), (T0('c1'), .34), (T0('c1') + .4, .12), (T0('c2'), .12), (T0('c2') + .4, .25), (ED, .25)])
sfx += bed_layer('roomtone', [(0, .12), (ED, .12)])
sfx += bed_layer('hum', [(0, 0), (.4, .3), (T0('h2'), .3), (T0('h2') + .2, 0), (W('b1', 'basa') + .3, 0), (W('b2', 'dumaloy'), .32), (E('x1'), .32), (E('x1') + .2, 0), (T0('r1'), 0), (W('r1', 'patayin') + .2, .22), (W('r1', 'patayin') + .45, 0), (T0('r2'), 0), (T0('r2') + .3, .15), (E('r2'), .15), (E('r2') + .3, 0), (ED, 0)])
put(sfx, kit('mk-thunder'), T0('b1') + .1, .35)
# ---- frame 0: the BABALA card: the emergency-alert two-tone, an impact, a sub drop, static; then the zap as Liza locks up ----
for i in range(3): tone(853, 960, .12, i * .14, .22)
put(sfx, kit('mk-intro-impact'), 0, .55); put(sfx, kit('pro-sub-02'), 0, .5); put(sfx, kit('mk-radio-static')[:int(.4 * SR)], 0, .2); put(sfx, kit('mk-buzz-glitch')[:int(.3 * SR)], .36, .4); put(sfx, kit('mk-tech-alert'), .42, .3)
for i in range(4): tone(853, 960, .08, .5 + i * .28, .06)
zap(.42, .55); put(sfx, kit('mk-intense-hum')[:int(1.6 * SR)], .42, .2)
# "hinawakan": the grab, a second zap through both; "dalawa": the slam
zap(gh + .05, .6); put(sfx, kit('mk-suspense-hit'), gh, .35); put(sfx, kit('mk-lightning'), gh + .05, .3)
put(sfx, kit('mk-s-bass-hit'), dl - .03, .55); put(sfx, kit('mk-s-zoom-impact'), dl - .05, .35); put(sfx, kit('mk-text-glitch'), dl, .2)
# ---- h2: one tick, the slam ----
put(sfx, cut('clock', 1.2), T0('h2'), .4); put(sfx, kit('mk-s-bass-hit'), W('h2', 'segundo') - .03, .45); put(sfx, cut('heartslow', 1.5), W('h2', 'segundo'), .3)
# ---- the story: the plug, the broken wire, the clamp, Paolo runs, the jump, the flatline ----
put(sfx, kit('mk-s-tr-swoosh'), T0('b1') - .1, .3); put(sfx, real('switch'), W('b1', 'nagsaksak') + .4, .45); put(sfx, kit('mk-s-paper-slide'), W('b1', 'basa'), .2)
zap(T0('b2') + .05, .5); put(sfx, kit('mk-scifi-zoom'), W('b2', 'sira') - .1, .25)
put(sfx, kit('mk-energy-flow'), W('b2', 'dumaloy') - .05, .35); zap(W('b2', 'dumaloy'), .35, .8)
put(sfx, kit('mk-s-bass-hit'), W('b2', 'hindi') - .03, .45); put(sfx, cut('strain' if os.path.exists(os.path.join(REAL, 'strain.mp3')) else 'gasping', 1.5), W('b2', 'hindi'), .3)
put(sfx, kit('mk-s-tr-swoosh'), T0('b3') - .1, .3); put(sfx, cut('steps', 1.6), W('b3', 'tumakbo'), .5); put(sfx, cut('heartfast', 2.5), W('b3', 'tumakbo'), .3)
put(sfx, kit('mk-reverse-impact'), W('b3', 'hinawakan') - .2, .3)
put(sfx, kit('mk-scifi-zoom'), T0('x1') - .1, .3); zap(W('x1', 'dinadaanan'), .5); put(sfx, kit('mk-electro-hit'), W('x1', 'dinadaanan') + .4, .3)
put(sfx, cut('heartfast', 1.6), W('x1', 'katawan'), .3)
sus = W('x1', 'susunod'); put(sfx, kit('mk-s-bass-hit'), sus - .03, .42); put(sfx, kit('mk-suspense-hit'), sus, .35)
for i in range(3): tone(1000, 1000, .1, sus - 1.2 + i * .4, .08)   # monitor beeps, then the flatline
tone(1000, 1000, 1.6, sus + .05, .1)
put(sfx, kit('mk-s-pop-whoosh'), T0('c1') + .1, .4); put(sfx, kit('mk-msg-pop'), T0('c1') + 1.2, .3)
# ---- the four steps: the breaker clack, the walis push, the tsinelas, 911 and CPR ----
put(sfx, kit('mk-s-swipe-zoom'), T0('r1'), .35); put(sfx, kit('mk-click-error'), W('r1', 'huwag'), .25)
pt = W('r1', 'patayin'); put(sfx, kit('mk-metal-lock'), pt + .2, .55); put(sfx, real('switch'), pt + .2, .5); put(sfx, kit('mk-power-bass'), pt + .25, .3); put(sfx, kit('mk-success'), pt + .7, .2)
put(sfx, kit('mk-s-swipe-zoom'), T0('r2'), .35); put(sfx, kit('mk-plank-drop'), W('r2', 'ilayo') + .2, .35); put(sfx, kit('mk-s-paper-slide'), W('r2', 'ilayo') + .4, .3)
put(sfx, kit('mk-s-swipe-zoom'), T0('r3'), .35); put(sfx, cut('steps', .8), W('r3', 'tumayo'), .4); put(sfx, kit('mk-click-error'), W('r3', 'nakayapak'), .25)
put(sfx, kit('mk-s-swipe-zoom'), T0('r4'), .35)
for i in range(3): put(sfx, kit('mk-s-bubble-click'), W('r4', 'nine') + i * .25, .35)
put(sfx, cut('dialtone', 1.2), W('r4', 'nine') + .8, .18)
cp = W('r4', 'magcpr')
for i in range(4): put(sfx, kit('mk-s-bass-hit'), cp + i * .5, .18)
put(sfx, kit('mk-heartbeat')[:int(2 * SR)], cp + .2, .25)
put(sfx, kit('mk-tape')[:int(1 * SR)], W('c2', 'tape') - .1, .3); put(sfx, kit('mk-msg-pop'), W('c2', 'oo'), .35); put(sfx, kit('mk-msg-pop'), W('z1', 'isend'), .35)
put(sfx, kit('mk-s-bass-hit'), W('z1', 'dark') - .02, .6); put(sfx, kit('mk-suspense-hit'), W('z1', 'dark'), .35)
bed *= .75
sfx *= (1 - .5 * duck)
hk = np.zeros(N)
def cut_at(y, t):
    y = y[:int(t * SR)].copy(); f = int(.02 * SR); y[-f:] *= np.linspace(1, 0, f); return y
def land(name, peak, t, gain, cut=False):
    y = kit(name); y = cut_at(y, peak) if cut else y; put(hk, y, t - peak, gain)
land('mk-trailer-riser', 1.66, T0('b1') - .02, .3, cut=True)
land('mk-drama-riser', 2.03, sus + .03, .35, cut=True)
land('mk-stutter-riser', 2.67, T0('r1') - .02, .25, cut=True)
land('mk-trailer-whoosh-impact', 2.57, T0('z1'), .35)
sfx += hk * (1 - .5 * duck)

mix = voice * 1.8 + bed + sfx
for a in list(np.arange(0, 6, 1.0)) + [gh, T0('b2') + 1, sus, T0('r1') + 1, cp]:
    i = int(a * SR); v = np.sqrt(((voice[i:i + SR] * 1.8) ** 2).mean() + 1e-12); r = np.sqrt(((bed + sfx)[i:i + SR] ** 2).mean() + 1e-12); print(f'{a:5.1f}s voice-rest {20 * np.log10(v / r):+5.1f} dB')
pk = np.abs(mix).max(); mix = mix / max(pk, 1e-9) * .89
st2 = np.stack([mix, mix], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
with wave.open(os.path.join(HERE, 'out', 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st2 * 32767).astype('<i2').tobytes())
print('mix', round(DUR, 2), 's, peak before norm', round(pk, 2))
