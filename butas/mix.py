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
mus = load(f'{KIT}/music/vastness.mp3')[:N]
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
W = word
CUES = [('mk-rocks', .05, .35), ('mk-plank-drop', .6, .25), ('mk-plank-drop', 1.6, .25), ('mk-trailer-whoosh-impact', 1.45, .26), ('mk-tr-tunnel', W('h1', 'lalabas') - .3, .4),
        ('mk-s-zoom-impact', T0('h2') - .05, .4), ('mk-metal-plate', W('h2', 'amerika') - .05, .5), ('mk-click-error', W('h2', 'amerika') + .05, .4),
        ('mk-machine-on', S('dig') - .1, .35), ('mk-gear-turn', S('dig') + .2, .3), ('mk-rocks', W('d1', 'lupa'), .35), ('mk-rocks', W('d1', 'bato'), .4), ('mk-water-spell', W('d1', 'tubig'), .4), ('mk-bubbles', W('d1', 'tubig') + .2, .3),
        ('mk-tr-swoosh', S('kola') - .2, .3), ('mk-s-msg-pop', T0('k1') + .2, .3), ('mk-intense-hum', T0('k1') + .3, .25), ('mk-s-hard-pop', W('k1', 'labindalawang') + .5, .35), ('mk-fast-paging', W('k2', 'labinsiyam'), .3), ('mk-success', W('k2', 'taon') + .4, .25),
        ('mk-s-sweep-short', W('c1', 'tatlumpu') - .2, .3), ('mk-s-hard-pop', W('c1', 'limang') + .4, .35), ('mk-metal-plate', W('c2', 'nalalampasan') - .3, .45),
        ('mk-bass-rumble', S('mantle'), .4), ('mk-fire-swoosh', W('m1', 'mantle'), .3), ('mk-charge-hum', W('m1', 'napakainit'), .25), ('mk-water-spell', W('m1', 'putik'), .25),
        ('mk-scifi-zoom', S('core') - .1, .3), ('mk-power-bass', W('o1', 'core'), .4), ('mk-fire-swoosh', W('o1', 'bakal'), .3), ('mk-big-impact', W('o1', 'araw') - .3, .4),
        ('mk-wind-swoosh', S('jump'), .25), ('mk-air-woosh', W('j1', 'tumalon') - .05, .45), ('mk-tr-vacuum', W('j1', 'tumalon') + .3, .35),
        ('mk-rocket-whoosh', S('fall'), .35), ('mk-wind-storm', S('fall') + .5, .3), ('mk-synth-riser', W('f1', 'pabilis') - .3, .3), ('mk-space-whizz', W('f1', 'bala') - .3, .4),
        ('mk-teleport', W('z1', 'gitna') - .1, .35), ('mk-sparkle-poof', W('z1', 'bigat'), .35),
        ('mk-tape-rewind', W('r1', 'babagal') - .1, .3), ('mk-air-woosh', W('r1', 'kabila'), .3),
        ('mk-tech-alert', W('b1', 'apatnapung'), .3), ('mk-pop-whoosh', W('b1', 'brazil') - .4, .35), ('mk-success', W('b1', 'brazil'), .35), ('mk-sparkle-sweep', W('b1', 'brazil') + .1, .3),
        ('mk-reverse-impact', W('l1', 'babagsak') - .6, .35), ('mk-air-woosh', W('l1', 'babagsak'), .35), ('mk-air-woosh', W('l1', 'pilipinas'), .3), ('mk-air-woosh', W('l1', 'paulit-ulit'), .3), ('mk-metal-plate', W('l1', 'habambuhay') - .05, .45),
        ('mk-sparkle-sweep', S('cta'), .35), ('mk-s-msg-pop', T0('q1') + .15, .35), ('mk-s-msg-pop', W('q2', 'i-share'), .3)]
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
