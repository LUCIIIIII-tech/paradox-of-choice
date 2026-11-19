"""Sound for BANGUNGOT, the documentary -> out/mix.wav (48 kHz stereo).
Voices at their timeline positions; a low documentary bed that ducks under every line; real recorded SFX on the picture's beats
(stamps, pins, paper, heartbeats, breathing, crickets at night). The phone alarm and the ECG monitor are clean synthesized beeps,
which is what those devices really are.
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


def W(lid, w):
    for x in LN[lid]['words']:
        if x[0].lower().strip('.,!?\'"').replace('-', '').startswith(w): return x[1]
    return LN[lid]['t0']


T0 = lambda lid: LN[lid]['t0']
E = lambda lid: LN[lid]['t1']

voice = np.zeros(N)
for l in TL['lines']:
    put(voice, load(os.path.join(HERE, 'voices', l['id'] + '.wav')), l['wav0'], 1.0)

# ---- music bed, ducked by the voice's envelope
mus = load(f'{KIT}/music/echoes.mp3')[:N]; mus = np.pad(mus, (0, N - len(mus)))
env = np.abs(voice); hop = 480
fr = np.array([env[i:i + hop].max() if i < N else 0 for i in range(0, N, hop)])
act = (fr > .02).astype(float); duck = np.zeros_like(act); gg = 0.0
for i, a in enumerate(act):
    gg = gg + (a - gg) * (.33 if a > gg else .022); duck[i] = gg
duck = np.repeat(duck, hop)[:N]
bed = mus * (0.30 - 0.20 * duck)
fade = np.ones(N); fi, fo = int(1.0 * SR), int(2.5 * SR); fade[:fi] = np.linspace(0, 1, fi); fade[-fo:] = np.linspace(1, 0, fo); bed *= fade

REAL = os.path.join(HERE, 'sfx_real'); _rc = {}
def real(name):
    if name not in _rc:
        p = os.path.join(REAL, name + '.mp3'); _rc[name] = load(p if os.path.exists(p) else os.path.join(REAL, name + '.wav'))
    return _rc[name]
def kit(name): return load(f'{KIT}/sfx/{name}.wav')
def bed_layer(name, pts):
    y = real(name); y = np.tile(y, int(np.ceil(N / max(1, len(y)))) + 1)[:N]
    ts = np.array([p[0] for p in pts]) * SR; gs = np.array([p[1] for p in pts]); return y * np.interp(np.arange(N), ts, gs, left=0, right=0)
def tone(f, d, a=.5, rel=.02):
    n = int(d * SR); tt = np.arange(n) / SR; y = np.sin(2 * np.pi * f * tt) + .25 * np.sin(4 * np.pi * f * tt); e = np.minimum(1, np.minimum(tt / .004, (d - tt) / rel)); return y * e * a
def alarm(t0, t1, gain):                           # phone alarm: four quick beeps, a rest, repeat
    t = t0
    while t < t1:
        for k in range(4): put(sfx, tone(1760, .07), t + k * .12, gain)
        t += .9
def monitor(t0, t1, bpm, gain):                    # ECG monitor: one clean beep per beat
    t = t0
    while t < t1: put(sfx, tone(1000, .09, rel=.05), t, gain); t += 60 / bpm

sfx = np.zeros(N)
# beds: room tone always; crickets on the two night shots
sfx += bed_layer('ambience', [(0, .16), (DUR, .16)])
for a, b in [(T0('a2'), T0('a3')), (T0('d5'), T0('e1'))]:
    sfx += bed_layer('crickets', [(a - .2, 0), (a + .3, .3), (b - .3, .3), (b, 0)])

# the hook: the alarm rings, the mother shakes him, a heartbeat that is not his
alarm(0, T0('h3') - .2, .2); put(sfx, real('heartslow')[:int(6 * SR)], 0.3, .25)
put(sfx, kit('mk-suspense-hit'), W('h1', 'hindi') - .05, .35)
for w_, d_ in [('dalawampu', 0), ('sakit', -.1), ('sintomas', -.1)]: put(sfx, kit('mk-s-msg-pop'), W('h2', w_) + d_, .35)
# the map: pins go in
put(sfx, real('sweep'), T0('h3') - .25, .3)
for i in range(18): put(sfx, kit('mk-staple'), W('h3', 'pilipino') - .2 + i * .14, .12)
# title: the stamp, two cross-outs
put(sfx, real('woodhit'), W('h4', 'bangungot') - .02, .7); put(sfx, kit('mk-s-bass-hit'), W('h4', 'bangungot') - .02, .45)
for w_ in ('panaginip', 'multo'): put(sfx, kit('mk-paper-flick'), W('h4', w_) - .1, .4); put(sfx, kit('mk-pencil'), W('h4', w_) + .35, .45)
monitor(T0('h5') + .2, T0('a1') - .3, 62, .1); put(sfx, kit('mk-heartbeat'), W('h5', 'dugo') - .4, .55); put(sfx, kit('mk-sparkle-sweep'), W('h5', 'dugo') - .5, .25)
# the word, the night
for w_ in ('bangon', 'ungol'): put(sfx, kit('mk-paper-flick'), W('a1', w_) - .1, .45)
put(sfx, kit('mk-staple'), W('a1', 'ungol') + .5, .3)
put(sfx, real('breath'), W('a2', 'umuungol') - .2, .5); put(sfx, real('breath'), W('a2', 'hirap'), .4); put(sfx, kit('mk-suspense-hit'), W('a2', 'tahimik') - .05, .35)
put(sfx, kit('mk-s-paper-slide'), T0('a3') + .25, .3)
# the records
put(sfx, real('paper'), T0('b1') + .05, .5); put(sfx, kit('mk-fast-paging'), W('b1', '1948'), .35)
for i in range(20): put(sfx, kit('mk-s-bubble-click'), T0('b2') + .2 + i * .05, .14)
put(sfx, kit('mk-s-paper-slide'), T0('b3'), .4); put(sfx, real('woodhit'), W('b3', 'dahilan') - .02, .7); put(sfx, kit('mk-s-bass-hit'), W('b3', 'dahilan') - .02, .4)
# the world
put(sfx, real('sweep'), T0('c1') - .25, .3)
for lid, w_ in [('c1', 'amerika'), ('c4', 'pokkuri')]: put(sfx, kit('mk-paper-flick'), W(lid, w_) - .2, .45); put(sfx, kit('mk-staple'), W(lid, w_), .25)
put(sfx, kit('mk-suspense-hit'), T0('c2'), .4); put(sfx, real('woodhit'), W('c3', 'pareho') - .02, .65); put(sfx, kit('mk-swirl'), W('c4', 'iisang') - .2, .25)
# the ECG and the discovery
put(sfx, kit('mk-elec-typing'), T0('d1'), .2); put(sfx, kit('mk-s-swipe-zoom'), W('d1', 'guhit') - .4, .35)
put(sfx, real('woodhit'), W('d2', 'brugada') - .02, .7); put(sfx, kit('mk-s-bass-hit'), W('d2', 'brugada') - .02, .45)
# the heart slows, the current scrambles, the alarm
ng = W('d3', 'nagugulo'); monitor(T0('d3'), ng - .1, 48, .14); put(sfx, real('heartfx')[:int(4 * SR)], T0('d3'), .45)
put(sfx, kit('mk-glitch-static'), ng - .1, .35); put(sfx, kit('mk-tech-alert'), ng, .35); put(sfx, kit('mk-tech-alert'), T0('d4') + .8, .3)
put(sfx, kit('mk-intense-hum')[:int(4.4 * SR)], T0('d4'), .25)
put(sfx, real('breath'), T0('d5') + .2, .45); put(sfx, kit('mk-suspense-hit'), W('d5', 'huminto') - .05, .4)
# the family wall
for k in range(2): put(sfx, kit('mk-staple'), W('e1', 'namamana') + k * .5, .2)
put(sfx, kit('mk-heartbeat'), W('e2', 'dugo') - .4, .6); put(sfx, kit('mk-reverse-impact'), W('e2', 'dugo') - .6, .25)
# what to do
monitor(T0('f1') + .2, T0('f2') - .2, 68, .14); put(sfx, kit('mk-scifi-confirm'), W('f1', 'ecg') - .05, .3)
for w_ in ('alak', 'busog', 'lagnat'): put(sfx, kit('mk-click-error'), W('f2', w_) - .1, .3)
put(sfx, real('switch'), T0('f3') - .1, .55); put(sfx, kit('mk-power-up'), W('f3', 'device') - .2, .25)
# the ending: the alarm again, and this time he wakes
alarm(T0('z1') - .3, W('z1', 'gumising') + .3, .16); put(sfx, kit('mk-success'), W('z1', 'gumising') + .1, .2)
# scene cuts
for lid in ('h4', 'a1', 'a2', 'a3', 'b1', 'b3', 'c1', 'd1', 'd3', 'd5', 'e1', 'f1', 'f2', 'f3', 'z1'): put(sfx, kit('mk-s-sweep-short'), T0(lid) - .25, .18)

def dip(t0, t1, depth, ramp=.25):
    a, b = int(t0 * SR), int(t1 * SR); r = int(ramp * SR); m = np.ones(N)
    m[max(0, a):max(0, b)] = 1 - depth
    if a - r > 0: m[a - r:a] = np.linspace(1, 1 - depth, r)
    if b + r < N: m[b:b + r] = np.linspace(1 - depth, 1, r)
    return m
bed *= .6 * dip(ng - .2, E('d4') + .3, .85, .15) * dip(W('a2', 'tahimik') - .2, E('a2') + .3, .8, .15)
sfx *= 1 - .45 * duck

mix = voice + bed + sfx
pk = np.abs(mix).max(); mix = mix / max(pk, 1e-9) * .89
st = np.stack([mix, mix], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
import wave
with wave.open(os.path.join(HERE, 'out', 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())
print('mix', round(DUR, 2), 's, peak before norm', round(pk, 2))
