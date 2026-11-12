"""Sound for Welcome sa Pilipinas -> out/mix.wav (48 kHz stereo).
Voices from ../voices at their timeline positions; a sad music bed that ducks under every line (fast attack, slow release),
so the voice always sits on top; SFX on the picture's beats (camera beeps, stamps, hits on each reason, flashes, pings, heartbeats).
Usage: python mix.py"""
import os, json, subprocess, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); SR = 48000
KIT = 'C:/Users/Luciiii/.claude/skills/ai-update-styles/kit'
TL = json.load(open(os.path.join(HERE, 'timeline.json'), encoding='utf-8')); LN = {l['id']: l for l in TL['lines']}
DUR = TL['dur'] + 1.6; N = int(DUR * SR)


def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)


def put(buf, y, t, gain=1.0):
    i = int(max(0, t) * SR); y = y[:max(0, N - i)]; buf[i:i + len(y)] += y * gain


def word(lid, w):
    for x in LN[lid]['words']:
        if x[0].lower().strip('.,!?\'"').startswith(w): return x[1]
    return LN[lid]['t0']


first = {}
for l in TL['lines']: first.setdefault(l['shot'], l['t0'])
S = lambda shot: first[shot]
T0 = lambda lid: LN[lid]['t0']

voice = np.zeros(N)
for l in TL['lines']:
    y = load(os.path.join(HERE, 'voices', l['id'] + '.wav'))
    put(voice, y, l['wav0'], 1.0)

# ---- music bed, ducked by the voice's envelope
mus = load(f'{KIT}/music/fallen.mp3')[:N]
mus = np.pad(mus, (0, N - len(mus)))
env = np.abs(voice); hop = 480
fr = np.array([env[i:i + hop].max() if i < N else 0 for i in range(0, N, hop)])
act = (fr > .02).astype(float)
duck = np.zeros_like(act); g = 0.0
for i, a in enumerate(act):                     # attack 30 ms, release 450 ms (per 10 ms frame)
    g = g + (a - g) * (.33 if a > g else .022); duck[i] = g
duck = np.repeat(duck, hop)[:N]
bed = mus * (0.30 - 0.20 * duck)                  # 0.30 in the gaps, 0.10 under the voice
fade = np.ones(N); fi, fo = int(1.5 * SR), int(2.5 * SR); fade[:fi] = np.linspace(0, 1, fi); fade[-fo:] = np.linspace(1, 0, fo)
bed *= fade

# ---- SFX on the beats
sfx = np.zeros(N)
CUES = [('mk-light-sweep', 0.0, .35), ('mk-suspense-hit', word('h2', 'kaninong'), .5),
        ('mk-sparkle-sweep', word('p2', 'bagong'), .3), ('mk-paper-slide', word('p2', 'tarpaulin'), .4),
        ('mk-big-impact', word('v2', 'truck'), .45), ('mk-metal-hammer', word('v2', 'pinasara'), .35), ('mk-metal-plate', word('v3', 'kinuha'), .35),
        ('mk-heartbeat', S('lolo'), .4), ('mk-rocket-whoosh', word('l2', 'van'), .25), ('mk-suspense-hit', word('l3', 'itinago'), .5),
        ('mk-metal-lock', word('w1', 'harang'), .45), ('mk-tech-alert', word('c2', 'convoy'), .3), ('mk-jet-whoosh', word('c2', 'convoy') + .6, .3),
        ('mk-suspense-hit', T0('b1'), .5), *[('mk-bubble-pop', word('b2', w), .35) for w in ('classroom', 'gamot', 'sahod')], ('mk-glass-hit', word('b3', 'pampaganda'), .35),
        ('mk-sparkle-poof', T0('d1'), .3), ('mk-heartbeat', T0('d2'), .4),
        ('mk-paper-flick', word('a2', 'tinanggal'), .4), ('mk-suspense-hit', word('a3', 'hindi'), .45),
        ('mk-drama-riser', T0('x1') - .2, .3), ('mk-intro-impact', word('x2', 'bisita'), .45), ('mk-heartbeat', S('cta') + .2, .4)]
for f, t, v in CUES:
    put(sfx, load(f'{KIT}/sfx/{f}.wav'), t, v)
sfx *= 1 - .45 * duck                              # SFX step back a little under the voice too

mix = voice + bed + sfx
pk = np.abs(mix).max(); mix = mix / max(pk, 1e-9) * .89
st = np.stack([mix, mix], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
import wave
with wave.open(os.path.join(HERE, 'out', 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())
print('mix', round(DUR, 2), 's, peak before norm', round(pk, 2))
