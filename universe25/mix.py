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
CUES = [('mk-sparkle-sweep', .1, .3), *[('mk-s-hard-pop', W('h1', w) - .08, .3) for w in ('pagkain', 'tubig', 'tirahan', 'walang')], ('mk-trailer-whoosh-impact', 1.45, .26),
        ('mk-reverse-impact', W('h2', 'namatay') - .7, .35), ('mk-metal-plate', W('h2', 'namatay') - .05, .5), ('mk-big-impact', W('h2', 'namatay'), .45), ('mk-bass-rumble', W('h2', 'namatay') + .1, .35),
        ('mk-tape-rewind', S('build') - .25, .3), ('mk-s-msg-pop', T0('i1') + .3, .3), *[('mk-pencil', T0('i1') + .6 + k * .55, .25) for k in range(7)], ('mk-paper-slide', T0('i1') + .2, .3), ('mk-s-bubble-pop', T0('i2') + .1, .3), *[('mk-s-bubble-click', T0('i2') + .2 + k * .1, .22) for k in range(8)], ('mk-metal-plate', T0('i2') + .05, .35),
        ('mk-tr-swoosh', S('grow') - .2, .3), ('mk-synth-riser', T0('g1') + .3, .28), ('mk-fast-paging', T0('g2') - .2, .28), ('mk-success', W('g2', 'libo'), .3),
        ('mk-glitch-small', S('crowd') - .1, .4), ('mk-suspense-hit', W('c1', 'nasira'), .4), ('mk-s-msg-pop', W('c1', 'pagkain'), .3), ('mk-metal-plate', W('c1', 'lugar') - .05, .45), ('mk-sword-armor', W('c2', 'nag-away') - .1, .3), ('mk-rocks', W('c2', 'nag-away') + .1, .3), ('mk-s-blow', W('c2', 'nag-away') + .5, .3), ('mk-heartbeat', W('c2', 'iniwan'), .4),
        ('mk-light-sweep', S('beauty') - .1, .4), ('mk-sparkle-poof', W('b1', 'beautiful'), .35), *[('mk-s-bubble-pop', W('b2', w) - .05, .3) for w in ('kumakain', 'natutulog', 'balahibo')],
        ('mk-scifi-zoom', S('dead'), .3), ('mk-metal-plate', W('b3', 'patay') - .05, .5), ('mk-bass-hit', W('b3', 'patay'), .4),
        ('mk-tr-cine-fast', S('decline') - .2, .3), ('mk-tech-alert', T0('d1') + .2, .3), ('mk-click-error', W('d1', 'tumigil'), .4), ('mk-brass-hum', W('d1', 'tumigil') + .3, .25), ('mk-s-msg-pop', W('d2', 'pagkain'), .3), ('mk-s-msg-pop', W('d2', 'tubig'), .3), ('mk-metal-plate', W('d2', 'mabuhay') - .6, .4),
        ('mk-wind-swoosh', S('last'), .3), ('mk-heartbeat', T0('d3') + .2, .4), ('mk-machine-on', W('d3', 'natira') + .2, .3), ('mk-bass-hit', W('d3', 'natira') + .25, .4),
        ('mk-storm-wind', S('you'), .2), *[('mk-s-hard-pop', W('t1', w) - .08, .32) for w in ('kain', 'scroll', 'tulog', 'ulit')], ('mk-phone-typing', T0('t1') + .2, .2), ('mk-suspense-hit', W('t2', 'dahilan'), .35),
        ('mk-tr-vacuum', S('cells') - .1, .35), ('mk-metal-plate', W('t3', 'kawalan') - .05, .5), ('mk-big-impact', W('t3', 'kawalan'), .4), ('mk-s-msg-pop', W('x1', 'beautiful'), .35),
        ('mk-light-sweep', S('end'), .4), ('mk-sparkle-whoosh', S('end') + .8, .3), ('mk-s-msg-pop', W('q1', 'i-send'), .35),
        ('mk-sparkle-sweep', S('cta'), .35), ('mk-s-msg-pop', T0('q2') + .15, .35)]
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
