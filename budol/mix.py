"""Sound for AKYAT (a thief in the family's bedroom at 3 AM, the CCTV, the chase, the steps) -> out/mix.wav (48 kHz stereo). Real Mixkit SFX (sfx_real/) + the kit, a night bed of crickets, fan and room tone, the music bed ducked under the voice.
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
ED = TL["dur"]; tg = W('h1', 'tulog')
# ---- the bed: crickets and the fan all night; room tone; a far dog now and then; silence-ish on the morning beats ----
sfx += bed_layer('crickets', [(0, .26), (T0('h2'), .26), (T0('h2') + .3, .05), (T0('b1'), .05), (T0('b1') + .3, .26), (T0('c1'), .26), (T0('c1') + .4, .1), (T0('z1'), .1), (T0('z1') + .5, .26), (ED, .26)])
sfx += bed_layer('fan', [(0, .2), (T0('b1'), .2), (T0('b1') + .3, .08), (T0('b3'), .08), (T0('b3') + .2, .2), (T0('x1'), .2), (T0('x1') + .3, 0), (T0('r1'), 0), (T0('r1') + .3, .18), (E('r4'), .18), (E('r4') + .3, 0), (ED, 0)])
sfx += bed_layer('roomtone', [(0, .15), (ED, .15)])
put(sfx, cut('dog', 2.5), T0('b1') + .4, .18); put(sfx, cut('dog', 2.5), T0('x1') + .2, .25)
# ---- frame 0: the CCTV beep and alert, a bass hit; a soft step; the phone lifted; on "tulog" his face turns: a hit and a heartbeat ----
# the warning card: the emergency-alert two-tone (853 + 960 Hz, the broadcast attention signal) pulsing with the blinking card, a big impact, a sub drop, static; a glitch tear on the cut into the CCTV
for i in range(3): tone(853, 960, .12, i * .14, .22)
put(sfx, kit('mk-intro-impact'), 0, .55); put(sfx, kit('pro-sub-02'), 0, .5); put(sfx, kit('mk-radio-static')[:int(.4 * SR)], 0, .2); put(sfx, kit('mk-buzz-glitch')[:int(.3 * SR)], .36, .4); put(sfx, kit('mk-tech-alert'), .42, .35); put(sfx, kit('mk-glitch-static')[:int(.5 * SR)], .4, .25);
for i in range(4): tone(853, 960, .08, .5 + i * .28, .06)   # the banner keeps blinking, quietly under the voice
put(sfx, cut('steps', 1.2), .3, .3); put(sfx, real('switch'), .5, .3)
put(sfx, kit('mk-suspense-hit'), tg - .12, .4); put(sfx, kit('mk-text-glitch'), tg - .1, .2); put(sfx, kit('mk-s-zoom-impact'), tg - .1, .28); put(sfx, cut('heartslow', 2.5), tg, .4); put(sfx, kit('mk-tech-alert'), tg + .05, .25)
put(sfx, cut('clock', 2.5), T0('h2'), .35); put(sfx, kit('mk-s-tr-swoosh'), W('h2', 'kinabukasan') - .15, .4); put(sfx, kit('mk-tape-rewind')[:int(1.2 * SR)], W('h2', 'kinabukasan'), .25)
# ---- the story: the house, the CCTV, his path, the take, the haul stamps, nobody woke ----
put(sfx, kit('mk-s-tr-swoosh'), W('b1', 'nakunan') - .1, .35); put(sfx, kit('mk-glitch-small'), W('b1', 'nakunan'), .3); put(sfx, cut('steps', 2), W('b1', 'nakunan') + .2, .3)
put(sfx, kit('mk-scifi-zoom'), W('b1', 'loob') - .1, .3); put(sfx, cut('heartslow', 2), W('b1', 'loob'), .3)
put(sfx, cut('breath', 1.5), W('b2', 'kinuha'), .25); put(sfx, kit('mk-s-paper-slide'), W('b2', 'kinuha') + .2, .35)
for w in ('twenty', 'tatlong', 'dalawang'): put(sfx, kit('mk-s-bass-hit'), W('b2', w) - .03, .45); put(sfx, kit('mk-staple'), W('b2', w), .3)
put(sfx, cut('clock', 2.5), T0('b3'), .35); put(sfx, kit('mk-tape-rewind')[:int(1.0 * SR)], W('b3', 'nakita'), .25)
# ---- the second house: he wakes, the chase, the gun, the shot ----
put(sfx, kit('mk-s-bass-hit'), W('x1', 'nagising') - .03, .45); put(sfx, cut('heartfast', 3), W('x1', 'nagising'), .35)
put(sfx, cut('steps', 2.5), W('x1', 'hinabol'), .55); put(sfx, real('doorcreak')[:int(1.2 * SR)], W('x1', 'hinabol') - .2, .3)
put(sfx, kit('mk-metal-lock'), W('x1', 'baril') - .05, .4); put(sfx, kit('mk-suspense-hit'), W('x1', 'baril'), .4)
put(sfx, cut('gunshot', 2.5), W('x1', 'pinaputok') + .05, .8); put(sfx, kit('mk-glass-metal'), W('x1', 'pinaputok') + .1, .3)
put(sfx, kit('mk-s-pop-whoosh'), T0('c1') + .1, .4); put(sfx, kit('mk-msg-pop'), T0('c1') + 1.2, .3)
# ---- the four steps: still in the dark, the lock CLICK, 911 under the blanket, the text, the bolt ----
put(sfx, kit('mk-s-swipe-zoom'), T0('r1'), .35); put(sfx, cut('breath', 2), T0('r1') + .3, .3); put(sfx, kit('mk-success'), W('r1', 'ikaw'), .25)
put(sfx, kit('mk-s-swipe-zoom'), T0('r2'), .35); put(sfx, real('lock'), W('r2', 'ilock') + .3, .7)
put(sfx, kit('mk-s-swipe-zoom'), T0('r3'), .35)
for i in range(3): put(sfx, kit('mk-s-bubble-click'), W('r3', 'nine') + i * .25, .35)
put(sfx, cut('dialtone', 1.2), W('r3', 'nine') + .8, .18); put(sfx, kit('mk-s-msg-pop'), W('r3', 'itext') + .1, .35); put(sfx, kit('mk-s-msg-pop'), W('r3', 'itext') + .55, .35); put(sfx, kit('mk-msg-pop'), W('r3', 'itext') + 1.1, .3)
put(sfx, kit('mk-s-swipe-zoom'), T0('r4'), .35); put(sfx, real('shutlock'), W('r4', 'ilock') + .15, .6); put(sfx, kit('mk-s-paper-slide'), W('r4', 'ilayo'), .3)
put(sfx, real('lock'), T0('c2') + .2, .4); put(sfx, kit('mk-msg-pop'), W('c2', 'oo'), .35); put(sfx, kit('mk-msg-pop'), W('z1', 'isend'), .35)
put(sfx, kit('mk-s-bass-hit'), W('z1', 'dark') - .02, .6); put(sfx, kit('mk-suspense-hit'), W('z1', 'dark'), .35)
bed *= .75
sfx *= (1 - .5 * duck)
hk = np.zeros(N)
def cut_at(y, t):
    y = y[:int(t * SR)].copy(); f = int(.02 * SR); y[-f:] *= np.linspace(1, 0, f); return y
def land(name, peak, t, gain, cut=False):
    y = kit(name); y = cut_at(y, peak) if cut else y; put(hk, y, t - peak, gain)
land('mk-trailer-riser', 1.66, T0('b1') - .02, .3, cut=True)
land('mk-drama-riser', 2.03, W('x1', 'pinaputok') + .03, .35, cut=True)
land('mk-stutter-riser', 2.67, T0('r1') - .02, .25, cut=True)
land('mk-trailer-whoosh-impact', 2.57, T0('z1'), .35)
sfx += hk * (1 - .5 * duck)

mix = voice * 1.8 + bed + sfx
for a in list(np.arange(0, 6, 1.0)) + [tg, T0('b1') + 1, W('x1', 'pinaputok'), T0('r1') + 1]:
    i = int(a * SR); v = np.sqrt(((voice[i:i + SR] * 1.8) ** 2).mean() + 1e-12); r = np.sqrt(((bed + sfx)[i:i + SR] ** 2).mean() + 1e-12); print(f'{a:5.1f}s voice-rest {20 * np.log10(v / r):+5.1f} dB')
pk = np.abs(mix).max(); mix = mix / max(pk, 1e-9) * .89
st2 = np.stack([mix, mix], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
with wave.open(os.path.join(HERE, 'out', 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st2 * 32767).astype('<i2').tobytes())
print('mix', round(DUR, 2), 's, peak before norm', round(pk, 2))
