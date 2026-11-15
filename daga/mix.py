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
W = word
CUES = [('mk-water-spell', .1, .35), ('mk-bubbles', .3, .3), ('mk-suspense-hit', W('h1', 'naglunod'), .4), ('mk-trailer-whoosh-impact', 1.55, .28), ('mk-synth-riser', W('h2', 'tungkol') - .8, .3), ('mk-s-zoom-impact', W('h2', 'tungkol') + .9, .4),
        ('mk-tr-swoosh', S('jar') - .2, .3), ('mk-glass-hit', W('j1', 'makakapitan'), .3), ('mk-glass-hit', W('j1', 'makakapitan') + .35, .22), ('mk-air-woosh', W('j1', 'labasan') - .1, .3), ('mk-mouse-click', T0('j2') + .3, .45), ('mk-gear-turn', T0('j2') + .5, .25), ('mk-s-msg-pop', T0('j2') + .45, .3),
        ('mk-tech-alert', W('s1', 'minuto'), .3), ('mk-heartbeat', W('s1', 'tumigil'), .4), ('mk-metal-plate', W('s1', 'lumubog') - .05, .4), ('mk-bubbles', W('s1', 'lumubog'), .45), ('mk-bass-rumble', W('s1', 'lumubog'), .4),
        ('mk-tape-rewind', W('w1', 'teka') - .1, .35), ('mk-s-sweep-short', W('w1', 'napakaraming') - .4, .3), ('mk-click-error', W('w1', 'napakaraming') + .5, .35), ('mk-metal-plate', W('w1', 'bakit') - .05, .4), ('mk-big-impact', W('w1', 'bakit'), .4),
        ('mk-tr-swoosh', S('again') - .2, .3), ('mk-s-msg-pop', T0('a1') + .2, .3), ('mk-water-spell', W('a1', 'binago') + .08, .5), ('mk-bubbles', W('a1', 'binago') + .2, .35),
        ('mk-bubbles', T0('r1') + .3, .35), ('mk-drama-riser', W('r1', 'hinango') - .8, .3), ('mk-water-spell', W('r1', 'hinango') - .1, .5), ('mk-pop-whoosh', W('r1', 'hinango') + .1, .3), ('mk-paper-slide', W('r1', 'pinatuyo'), .3), ('mk-paper-slide', W('r1', 'pinatuyo') + .4, .25), ('mk-light-sweep', W('r1', 'hinawakan'), .35), ('mk-heartbeat', W('r1', 'hinawakan') + .3, .3),
        ('mk-bass-pulse', S('back'), .35), ('mk-reverse-impact', W('b1', 'tubig') - .6, .35), ('mk-water-spell', W('b1', 'tubig') + .2, .55), ('mk-bass-hit', W('b1', 'tubig') + .2, .4),
        ('mk-s-scifi-expand', T0('g1') + .1, .35), ('mk-mouse-click', T0('g1') + .2, .4), ('mk-gear-turn', T0('g1') + .6, .25),
        ('mk-tr-cine-fast', S('days'), .3), ('mk-click-error', T0('g2') + .4, .35), ('mk-fast-paging', W('g2', 'araw') - .3, .3), ('mk-success', W('g2', 'araw') + .5, .3),
        ('mk-s-hard-pop', W('p1', 'daga') - .1, .35), ('mk-s-hard-pop', W('p1', 'tubig') - .1, .35), ('mk-s-hard-pop', W('p1', 'pagod') - .1, .35),
        ('mk-scifi-zoom', S('eye'), .3), ('mk-light-sweep', W('p2', 'kamay') - .5, .4), ('mk-sparkle-sweep', W('p2', 'kamay'), .3),
        ('mk-suspense-hit', S('truth'), .4), ('mk-click-error', W('k1', 'tubig') + .1, .35), ('mk-metal-plate', W('k1', 'kawalan') - .05, .5), ('mk-big-impact', W('k1', 'kawalan'), .4),
        ('mk-storm-wind', S('people'), .2), ('mk-bubbles', W('t1', 'tahimik'), .3), ('mk-bass-rumble', W('t1', 'lumalaban'), .3), ('mk-glass-metal', T0('t2'), .3), ('mk-s-msg-pop', W('t2', 'humango'), .35),
        ('mk-drama-riser', T0('y1'), .3), ('mk-metal-plate', W('y1', 'ubos') - .05, .4), ('mk-power-up', W('y1', 'ubos'), .3), ('mk-bubbles', W('y1', 'akala'), .35),
        ('mk-light-sweep', S('hand'), .4), ('mk-synth-riser', W('c1', 'kamay') - .6, .3), ('mk-s-msg-pop', W('c1', 'kamay'), .35),
        ('mk-sparkle-poof', S('cta'), .4), ('mk-success', S('cta') + .1, .3), ('mk-s-msg-pop', T0('c2') + .6, .3)]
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
