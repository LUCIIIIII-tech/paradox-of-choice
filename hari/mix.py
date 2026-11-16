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
squeaks = lambda t0, t1, gap=.35, v=.18: [('mk-s-bubble-click' if k % 2 else 'mk-bubble-click', t0 + k * gap + (k % 3) * .05, v) for k in range(max(0, int((t1 - t0) / gap)))]
CUES = [
        # cold open: a low hit on the red eye, a heartbeat, a riser into the title
        ('mk-power-bass', .02, .5), ('mk-heartbeat', .3, .4), ('mk-heartbeat', 1.2, .35), ('mk-trailer-riser', .4, .25), ('mk-logo-impact', T0('h1') + 2.4, .4),
        ('mk-storm-wind', T0('h1') + 2.5, .2), ('mk-s-msg-pop', W('h1', 'hinahawakan'), .3), ('mk-reverse-impact', T0('h2') - .6, .35), ('mk-suspense-hit', T0('h2'), .45), *squeaks(T0('h2') + .3, E('h2') + .6, .18, .2),
        # the drop: a long fall down the shaft, then the floor
        ('mk-tr-tunnel', S('well') - .1, .4), ('mk-air-woosh', T0('w1') + .4, .3), ('mk-air-woosh', T0('w1') + 1.6, .25), ('mk-s-msg-pop', W('w1', 'daan-daan'), .3), ('mk-bass-hit', W('w1', 'balon') + .2, .4), ('mk-rocks', W('w1', 'balon') + .3, .3),
        # the feast: busy, squeaking, together
        *squeaks(S('feast'), E('f1'), .3, .16), ('mk-s-msg-pop', W('f1', 'baboy'), .3), ('mk-success', W('f1', 'magkakampi'), .25),
        # empty: bones, a hollow drone, silence creeping in
        ('mk-brass-hum', S('empty'), .22), ('mk-plank-drop', W('e1', 'buto'), .3), ('mk-click-error', W('e2', 'gutom'), .35), ('mk-s-hard-pop', W('e2', 'labasan'), .3), ('mk-s-hard-pop', W('e2', 'pagkain'), .3), ('mk-heartbeat', E('e2'), .35),
        # bite: the lunge, a hit, chaos
        ('mk-reverse-impact', W('b1', 'kumagat') - .6, .4), ('mk-sword-metal', W('b1', 'kumagat') - .05, .4), ('mk-big-impact', W('b1', 'kumagat'), .45), ('mk-glitch-static', T0('b2'), .3), ('mk-intense-hum', T0('b2') + .3, .25), *squeaks(T0('b2') + .2, W('b2', 'pagkain'), .12, .22), ('mk-metal-plate', W('b2', 'pagkain') - .05, .5),
        # fewer: two, then one
        ('mk-tape-rewind', S('fewer') - .2, .3), ('mk-s-hard-pop', W('n1', 'dalawa'), .4), ('mk-heartbeat', W('n1', 'isa') - .3, .4), ('mk-s-hard-pop', W('n1', 'isa'), .4),
        # you: silence, then one hit
        ('mk-metal-plate', T0('y1') - .05, .55), ('mk-bass-hit', T0('y1'), .45),
        # king: the lift, then the eyes turn
        ('mk-air-woosh', W('k1', 'magsasaka') - .2, .3), ('mk-power-up', W('k1', 'pula') - .5, .35), ('mk-electro-hit', W('k1', 'pula'), .4), ('mk-heartbeat', W('k1', 'pula') + .3, .4), ('mk-metal-plate', W('k1', 'daga') - .05, .5),
        # release: night field, a scatter, a stamp
        ('mk-wind-swoosh', S('release'), .3), *squeaks(S('release') + .3, W('r1', 'uubos') + .8, .2, .2), ('mk-suspense-hit', W('r1', 'uubos'), .4), ('mk-metal-plate', W('r2', 'pag-awayin') - .05, .5),
        # divide: the building cracks down the middle; glass clinks above
        ('mk-shockwave', S('divide') + .3, .35), ('mk-text-glitch', W('p1', 'mahirap'), .3), ('mk-text-glitch', W('p1', 'empleyado'), .3), ('mk-text-glitch', W('p1', 'pinoy'), .3), ('mk-glass-hit', W('p2', 'nanonood'), .3), ('mk-glass-metal', W('p2', 'nanonood') + .25, .25),
        # used: the cheer, then the strings
        ('mk-success', W('u1', 'nanalo'), .3), ('mk-reverse-impact', W('u1', 'ginagamit') - .7, .4), ('mk-metal-lock', W('u1', 'ginagamit') - .05, .5), ('mk-big-impact', W('u1', 'ginagamit'), .4),
        ('mk-power-bass', S('cta'), .35), ('mk-s-msg-pop', T0('q1') + .15, .35)]
def dip(t0, t1, depth, ramp=.25):
    a, b = int(t0 * SR), int(t1 * SR); r = int(ramp * SR); m = np.ones(N)
    m[max(0, a):max(0, b)] = 1 - depth
    if a - r > 0: m[a - r:a] = np.linspace(1, 1 - depth, r)
    if b + r < N: m[b:b + r] = np.linspace(1 - depth, 1, r)
    return m
bed *= dip(T0('y1') - .4, E('y1') + .6, .95, .15) * dip(W('u1', 'ginagamit') - .7, W('u1', 'ginagamit') + .2, .9, .15)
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
