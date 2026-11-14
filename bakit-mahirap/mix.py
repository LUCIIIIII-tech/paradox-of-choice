"""Sound for Bakit Hindi Mo na Ramdam ang Pasko -> out/mix.wav (48 kHz stereo).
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
mus = load(f'{KIT}/music/silent-descent.mp3')[:N]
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
CUES = [('mk-intro-impact', .05, .45), ('mk-s-bubble-pop', .15, .3), *[('mk-s-hard-pop', word('h1', w) , .25) for w in ('siyamnapu', 'anim', 'piso')],
        ('mk-metal-plate', word('h2', 'mahirap') - .05, .55), ('mk-bass-hit', word('h2', 'mahirap'), .4), ('mk-trailer-whoosh-impact', 1.85, .3),
        ('mk-tr-swoosh', S('poverty') - .2, .3), ('mk-s-scifi-expand', T0('p1') + .1, .35), ('mk-glitch-small', word('p2', 'luma') - .1, .4), ('mk-s-metal-plate', word('p2', 'luma'), .4),
        ('mk-tape-rewind', S('korea') - .3, .35), ('mk-camera-classic', T0('k1') + .2, .35), ('mk-s-sweep-short', T0('k1') + .5, .3), ('mk-synth-riser', T0('k2') - .8, .3), ('mk-s-zoom-impact', T0('k2') + .3, .4),
        ('mk-thunder', S('corrupt') - .1, .45), ('mk-storm-wind', S('corrupt') + .4, .25), ('mk-fast-paging', T0('c1') + .4, .3), ('mk-suspense-hit', word('c1', 'pang'), .4), ('mk-metal-plate', word('c2', 'pinakamababang') - .05, .45), ('mk-water-spell', word('c2', 'flood'), .35),
        ('mk-page-turn', S('school') - .1, .35), ('mk-pencil', T0('e1') + .6, .3), ('mk-pencil', T0('e1') + 1.2, .3), ('mk-s-msg-pop', T0('e1') + .2, .3), ('mk-click-error', word('e1', 'pinakamababa'), .35), ('mk-s-bubble-pop', word('e2', 'labing'), .35),
        ('mk-jet-whoosh', S('ofw') - .2, .35), ('mk-s-scifi-expand', T0('o1') + .3, .35), ('mk-success', word('o1', 'rekord'), .3), ('mk-heartbeat', word('o2', 'kapalit'), .4),
        ('mk-drama-riser', T0('t1') - .6, .3), ('mk-metal-plate', word('t1', 'tamad') - .05, .45), ('mk-metal-hammer', T0('t2') + .5, .25), ('mk-metal-hammer', T0('t2') + 1.1, .25), ('mk-big-impact', word('t2', 'nagpapayaman') + .5, .4),
        ('mk-sparkle-sweep', S('cta'), .35), ('mk-s-msg-pop', S('cta') + .15, .35)]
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
