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
E = lambda lid: LN[lid]['t1']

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
# the climb taps: claws ticking on plastic, a little uneven, like a real crab
taps = lambda t0, t1, gap=.17, v=.2: [('mk-s-bubble-click' if k % 3 else 'mk-mouse-click', t0 + k * gap + (k % 2) * .04, v * (.8 + .2 * (k % 3))) for k in range(int((t1 - t0) / gap))]
per = max(.9, (E('r1') - T0('r1') + .4) / 3); A0 = S('again')
CUES = [
        # cold open: splash, a claw snap, a heavy hit, then the title lands
        ('mk-intro-impact', .02, .5), ('mk-water-spell', .05, .45), ('mk-staple', .35, .4), ('mk-s-bubble-click', .5, .3), ('mk-staple', .75, .35), ('mk-bubbles', .9, .3),
        ('mk-stutter-riser', .7, .25), ('mk-logo-impact', 1.5, .4), ('mk-s-msg-pop', W('h1', 'talangka'), .3),
        ('mk-s-hard-pop', W('h2', 'kaya') - .05, .4), *taps(W('h2', 'kaya'), W('h2', 'kaya') + 1.0, .14, .25),
        # inside the bucket: the world goes muffled and close
        ('mk-tr-vacuum', S('inside') - .2, .35), ('mk-bubbles', T0('i1') + .3, .35), ('mk-bass-pulse', W('i1', 'madilim'), .4), ('mk-s-hard-pop', W('i1', 'masikip'), .35), *taps(W('i1', 'masikip') + .2, E('i1'), .3, .14),
        # the climb: taps all the way up, a riser into the light
        ('mk-tr-swoosh', S('climb') - .15, .3), *taps(T0('c1') + .3, W('c1', 'labi') + .3, .17, .22), ('mk-staple', W('c1', 'sipit'), .35), ('mk-synth-riser', W('c2', 'liwanag') - 1.0, .3), ('mk-light-sweep', W('c2', 'liwanag'), .4), ('mk-sparkle-sweep', W('c2', 'liwanag') + .2, .2),
        # the pull: a hard pinch, a hit, the three verdicts
        ('mk-reverse-impact', W('p1', 'humila') - .7, .35), ('mk-staple', W('p1', 'humila') - .05, .55), ('mk-sword-metal', W('p1', 'humila'), .3), ('mk-suspense-hit', W('p1', 'humila') + .05, .45),
        ('mk-click-error', W('p2', 'tindero'), .35), ('mk-click-error', W('p2', 'mamimili'), .35), ('mk-metal-plate', W('p2', 'kapwa') - .05, .5), ('mk-big-impact', W('p2', 'kapwa'), .35),
        # the fall: a long whoosh down, the splash, the thud in the pile
        ('mk-meteor', W('f1', 'bumagsak') - .25, .4), ('mk-air-woosh', W('f1', 'bumagsak'), .4), ('mk-water-spell', W('f1', 'bumagsak') + .95, .55), ('mk-bass-hit', W('f1', 'bumagsak') + .95, .45), ('mk-bubbles', W('f1', 'bumagsak') + 1.1, .35),
        # again, three times: taps up, a pinch, a fall, a splash
        *[c for k in range(3) for c in (*taps(A0 + k * per, A0 + k * per + per * .6, .12, .18), ('mk-staple', A0 + k * per + per * .6, .4), ('mk-air-woosh', A0 + k * per + per * .7, .35), ('mk-water-spell', A0 + k * per + per * .97, .3))],
        # stop: a slowing heartbeat, then nothing
        ('mk-heartbeat', W('s1', 'tumigil') - .5, .45), ('mk-heartbeat', W('s1', 'tumigil') + .5, .3),
        # lid: it shuts
        ('mk-scifi-zoom', S('lid') - .1, .3), ('mk-s-msg-pop', W('l1', 'takip'), .3), ('mk-metal-lock', W('l1', 'sila') - .05, .55), ('mk-big-impact', W('l1', 'sila'), .4),
        # people: wind on the stair, the words cut in like glitches
        ('mk-storm-wind', S('people'), .22), ('mk-text-glitch', W('t2', 'yabang'), .3), ('mk-text-glitch', W('t2', 'tumawa'), .3), ('mk-glitch-small', W('t3', 'mangarap') - .3, .35),
        ('mk-suspense-hit', S('kapwa'), .4), ('mk-metal-plate', W('t4', 'kapwa') - .05, .5),
        # you: everything drops out, then one hit
        ('mk-tape-rewind', W('t5', 'pinakamadilim') - .2, .3), ('mk-reverse-impact', W('t5', 'ikaw') - .7, .4), ('mk-metal-plate', W('t5', 'ikaw') - .05, .55), ('mk-big-impact', W('t5', 'ikaw'), .45), ('mk-heartbeat', W('t5', 'humihila'), .4),
        # out: light, air, the sea
        ('mk-light-sweep', S('out'), .45), ('mk-wind-swoosh', S('out') + .3, .3), *taps(T0('q1'), W('q1', 'pag-akyat'), .2, .18), ('mk-sparkle-whoosh', W('q1', 'pag-akyat') - .3, .35), ('mk-success', W('q1', 'pag-akyat') + .2, .35),
        ('mk-sparkle-sweep', S('cta'), .35), ('mk-s-msg-pop', T0('q2') + .15, .35), ('mk-s-msg-pop', W('q2', 'aakyat'), .3)]
# the music breathes with the story: it drops out on "tumigil" and on "ikaw", and swells when he climbs out
def dip(t0, t1, depth, ramp=.25):
    a, b = int(t0 * SR), int(t1 * SR); r = int(ramp * SR); m = np.ones(N)
    m[max(0, a):max(0, b)] = 1 - depth
    if a - r > 0: m[a - r:a] = np.linspace(1, 1 - depth, r)
    if b + r < N: m[b:b + r] = np.linspace(1 - depth, 1, r)
    return m
bed *= dip(W('s1', 'tumigil'), W('s1', 'tumigil') + 1.6, .9) * dip(W('t5', 'ikaw') - .7, W('t5', 'ikaw') + .4, .95, .15)
bed *= 1 + .5 * dip(S('out'), E('q1') + .5, -1, 1.2) - .5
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
