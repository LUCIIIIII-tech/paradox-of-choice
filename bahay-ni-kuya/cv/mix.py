"""Sound for Bakit Nga Ba Panget Pumasok sa Bahay ni Kuya -> out/mix.wav (48 kHz stereo).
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

voice = np.zeros(N)
for l in TL['lines']:
    y = load(os.path.join(HERE, '..', 'voices', l['id'] + '.wav'))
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
CUES = [('mk-heartbeat', 0.0, .5), ('mk-lens-af', .35, .6), ('mk-tech-alert', 1.05, .35),
        *[('mk-staple', S('audition') + .5 + k * .42, .5) for k in range(5)],
        ('mk-success', word('s2', 'nakapasok'), .45), ('mk-sparkle-poof', S('family') + .1, .35),
        ('mk-suspense-hit', word('s3', 'pero'), .5),
        ('mk-suspense-hit', LN['r1']['t0'], .55), *[('mk-scifi-click', LN['r1']['t0'] + .5 + k * .18, .3) for k in range(10)],
        ('mk-heartbeat', S('blanket'), .4),
        ('mk-suspense-hit', LN['r2']['t0'], .55), ('mk-tape-rewind', word('s7', 'umiyak') - .2, .4),
        *[('mk-glitch-small', word('s7', 'ipinalabas') - .5 + k * .2, .35) for k in range(4)],
        ('mk-suspense-hit', LN['r3']['t0'], .55), ('mk-heartbeat', word('s8', 'ospital'), .5), ('mk-metal-lock', word('s9', 'bawal'), .5),
        ('mk-suspense-hit', LN['r4']['t0'], .55), *[('mk-camera-classic', S('exit') + .3 + k * .33, .35) for k in range(6)],
        *[('mk-msg-pop', word('s10', 'libu') + k * .17, .3) for k in range(9)],
        ('mk-page-turn', S('fade') + .3, .45), ('mk-page-turn', S('fade') + 1.0, .4), ('mk-page-turn', S('fade') + 1.7, .35),
        ('mk-bubble-click', S('counter') + .3, .3),
        ('mk-reverse-impact', S('cta') - .6, .45), ('mk-heartbeat', S('cta') + .3, .5), ('mk-lens-af', S('cta') + .4, .5)]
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
