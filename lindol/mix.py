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
QS_, QE_ = word('s1', 'yumanig'), word('r4', 'pagtigil')
CUES = [('mk-bass-rumble', 0, .55), ('mk-rocks', .2, .4), ('mk-glass-hit', .35, .35), ('mk-metal-plate', word('h1', 'tatakbo') - .05, .5), ('mk-big-impact', word('h1', 'tatakbo'), .4),
        ('mk-trailer-whoosh-impact', 1.85, .3), ('mk-tech-alert', word('h2', 'minuto'), .3), ('mk-heartbeat', word('h2', 'pinakadelikadong'), .35),
        ('mk-tr-swoosh', S('office') - .2, .25), ('mk-elec-typing', T0('o1') + .3, .2),
        ('mk-bass-rumble', QS_ - .2, .6), ('mk-rocks', QS_, .45), ('mk-glass-metal', word('s1', 'ilaw'), .45), ('mk-glass-hit', word('s1', 'salamin'), .5), ('mk-metal-explosion', word('s1', 'cabinet') + .4, .35),
        ('mk-bass-rumble', S('run'), .45), ('mk-rocks', S('run') + 1.5, .35), ('mk-plank-drop', S('run') + 2.4, .3),
        ('mk-tape-rewind', S('mistake') - .15, .35), ('mk-suspense-hit', T0('m1') + .1, .45), ('mk-s-zoom-impact', word('m2', 'nahuhulog') + .2, .4),
        ('mk-tr-cine-fast', S('fault') - .2, .3), ('mk-power-bass', word('f1', 'west'), .4), ('mk-bass-pulse', word('f1', 'tatlumpu'), .4), ('mk-electro-hit', word('f1', 'tatlumpu') + 1.6, .35),
        ('mk-bass-rumble', S('drop'), .45), ('mk-s-hard-pop', T0('r1') + .1, .35), ('mk-plank-drop', word('r1', 'dumapa') + .2, .35),
        ('mk-rocks', S('cover'), .35), ('mk-s-hard-pop', T0('r2') + .1, .35), *[('mk-plank-drop', T0('r2') + .9 + k * .6, .25) for k in range(4)],
        ('mk-bass-rumble', S('hold'), .45), ('mk-s-hard-pop', T0('r3') + .1, .35), *[('mk-plank-drop', T0('r3') + .6 + k * .5, .25) for k in range(5)], ('mk-click-error', word('r3', 'lalabas'), .35),
        ('mk-s-hard-pop', T0('r4') + .1, .35), ('mk-click-error', word('r4', 'elevator'), .4), ('mk-tech-alert', word('r4', 'aftershock'), .4), ('mk-bass-rumble', word('r4', 'aftershock'), .4),
        ('mk-camera-classic', S('baguio') + .1, .35), ('mk-metal-explosion', word('b1', 'gumuho') + .1, .5), ('mk-rocks', word('b1', 'gumuho') + .4, .45), ('mk-heartbeat', word('b2', 'labing'), .35), ('mk-light-sweep', word('b2', 'nabuhay') - .2, .45), ('mk-success', word('b2', 'nabuhay') + .2, .3),
        ('mk-wind-swoosh', S('beach'), .3), ('mk-bass-rumble', word('z1', 'yanig') - .2, .4), ('mk-water-spell', word('z1', 'alam'), .35), ('mk-drama-riser', word('z1', 'tumakbo') - .4, .3),
        ('mk-sparkle-sweep', S('cta'), .35), ('mk-s-msg-pop', S('cta') + .15, .35), ('mk-s-msg-pop', T0('q2') + .1, .3)]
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
