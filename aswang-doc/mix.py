"""Sound for ASWANG, the documentary -> out/mix.wav (48 kHz stereo).
Voices at their timeline positions; a low documentary bed that ducks under every line; real recorded SFX on the picture's beats
(stamps, pins, paper, heartbeats, breathing, crickets at night). The tiktik clicks are synthesized; the wings are a real flutter slowed down.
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
def _monitor(t0, t1, bpm, gain):                    # ECG monitor: one clean beep per beat
    t = t0
    while t < t1: put(sfx, tone(1000, .09, rel=.05), t, gain); t += 60 / bpm

sfx = np.zeros(N)
def slow(y, f): return np.interp(np.arange(0, len(y), 1 / f), np.arange(len(y)), y)       # pitch + time down by f
def tik(t, a): n = int(.035 * SR); tt = np.arange(n) / SR; put(sfx, np.sin(2 * np.pi * 2300 * tt) * np.exp(-tt / .006) * a, t, 1)
NIGHT = [(0, T0('h3')), (T0('h4'), W('h5', 'sarili')), (T0('d3'), T0('d5')), (T0('e1'), DUR)]
for a, b in NIGHT: sfx += bed_layer('nightforest', [(a - .2, 0), (a + .2, .5), (b - .2, .5), (b, 0)])
sfx += bed_layer('crickets', [(T0('c1') - .2, 0), (T0('c1') + .3, .18), (T0('d1') - .3, .18), (T0('d1'), 0)])
sfx += bed_layer('fire', [(0, .12), (T0('h3') - .2, .12), (T0('h3'), 0), (T0('h4'), 0), (T0('h4') + .3, .12), (W('h5', 'sarili'), 0), (T0('e1'), 0), (T0('e1') + .3, .14), (DUR, .14)])
# hook: an owl, a low hit on frame 1, the snap to the neck, a heartbeat that stops
put(sfx, real('owl')[int(2 * SR):int(6 * SR)], 0.0, .45); put(sfx, kit('mk-suspense-hit'), 0.0, .5)
put(sfx, kit('mk-s-zoom-impact'), W('h1', 'dalawang') - .08, .5); put(sfx, kit('mk-heartbeat'), W('h1', 'leeg') - .2, .5); put(sfx, kit('mk-reverse-impact'), W('h2', 'dugo') - .6, .3)
# camp: footsteps of men leaving, wings overhead
put(sfx, real('leaves')[:int(4 * SR)], W('h3', 'tumakas') - .2, .4); put(sfx, slow(real('wings'), 1.6), W('h3', 'aswang') - .5, .7); put(sfx, real('whispers'), W('h3', 'aswang') - .1, .25)
# the shadow: wings, then it flickers into men; the stamps
put(sfx, slow(real('wings'), 1.8), T0('h4'), .6); put(sfx, kit('mk-glitch-static'), W('h4', 'pumatay') - .1, .3)
put(sfx, real('woodhit'), W('h4', 'hindi') - .02, .6); put(sfx, real('woodhit'), W('h5', 'tao') - .02, .8); put(sfx, kit('mk-s-bass-hit'), W('h5', 'tao') - .02, .5)
put(sfx, kit('mk-plank-drop'), W('h5', 'sarili') + .1, .55); put(sfx, real('woodhit'), W('h5', 'libro') + .1, .45); put(sfx, kit('mk-s-swipe-zoom'), T0('h6') + .15, .3)
# 1589: quill and paper
put(sfx, real('paper'), T0('a1'), .4); put(sfx, kit('mk-pencil'), W('a1', 'plasencia'), .45); put(sfx, kit('mk-pencil'), W('a1', 'plasencia') + 1.5, .35); put(sfx, kit('mk-pencil'), W('a2', 'osuang') - .2, .5)
put(sfx, kit('mk-s-sweep-short'), T0('a3') - .25, .2); put(sfx, kit('mk-paper-flick'), W('a3', 'tagalog') - .1, .4); put(sfx, kit('mk-pencil'), W('a3', 'tagalog') + .3, .4); put(sfx, kit('mk-swirl'), W('a3', 'kabisayaan') - .2, .25)
# forms: cards pinned; the tiktik, louder far away, softer as it nears
for w_, lid in [('manananggal', 'b1'), ('tiktik', 'b2'), ('babae', 'b3')]: put(sfx, kit('mk-paper-flick'), W(lid, w_) - .2, .45); put(sfx, kit('mk-staple'), W(lid, w_), .25)
put(sfx, slow(real('wings'), 1.5), W('b1', 'humihiwalay') - .2, .5)
for k in range(8): tik(W('b2', 'tiktik') + .3 + k * .32, .5 * (1 - k / 9))
put(sfx, kit('mk-suspense-hit'), W('b3', 'halimaw') - .05, .4)
# the nipa hut: the cradle, a heartbeat, the stamp
put(sfx, real('heartslow')[:int(5 * SR)], T0('c2'), .3); put(sfx, real('woodhit'), W('c3', 'halimaw') - .02, .6)
# the Huk, Lansdale, the rumor
put(sfx, kit('mk-s-sweep-short'), T0('d1') - .25, .2)
for i in range(5): put(sfx, kit('mk-staple'), W('d2', 'huk') - .2 + i * .15, .18)
put(sfx, kit('mk-camera-classic'), W('d2', 'lansdale') - .2, .35); put(sfx, real('whispers'), W('d3', 'tsismis') - .3, .5); put(sfx, real('howl'), W('d3', 'burol') + .2, .3)
# the ambush retold
put(sfx, real('leaves')[int(5 * SR):int(9 * SR)], T0('d4'), .5); put(sfx, kit('mk-s-zoom-impact'), W('d4', 'leeg') - .08, .5); put(sfx, kit('mk-heartbeat'), W('d4', 'inubos') - .3, .5); put(sfx, kit('mk-suspense-hit'), W('d4', 'daan') - .05, .4)
put(sfx, real('leaves')[:int(3 * SR)], W('d5', 'umalis') - .2, .35); put(sfx, kit('mk-plank-drop'), W('d5', '1972') - .3, .5)
# the lesson and the end
put(sfx, slow(real('wings'), 1.8), T0('e1'), .45); put(sfx, real('leaves')[:int(2 * SR)], W('e1', 'gumana') - .4, .35); put(sfx, real('woodhit'), W('e2', 'sandata') - .2, .7); put(sfx, kit('mk-s-bass-hit'), W('e2', 'sandata') - .2, .5)
put(sfx, real('owl')[int(10 * SR):int(14 * SR)], T0('z1') + .3, .4)
for i in range(4): put(sfx, kit('mk-s-msg-pop'), T0('z1') + 1.2 + i * .35, .25)
for lid in ('h3', 'h4', 'a1', 'a3', 'b1', 'c1', 'd3', 'd4', 'e1', 'z1'): put(sfx, kit('mk-s-sweep-short'), T0(lid) - .25, .16)

def dip(t0, t1, depth, ramp=.25):
    a, b = int(t0 * SR), int(t1 * SR); r = int(ramp * SR); m = np.ones(N)
    m[max(0, a):max(0, b)] = 1 - depth
    if a - r > 0: m[a - r:a] = np.linspace(1, 1 - depth, r)
    if b + r < N: m[b:b + r] = np.linspace(1 - depth, 1, r)
    return m
bed *= .6 * dip(W('h4', 'pumatay') - .3, W('h5', 'tao') + .6, .8, .15) * dip(W('d4', 'huling') - .2, E('d4') + .2, .6, .2)
sfx *= 1 - .45 * duck

mix = voice + bed + sfx
pk = np.abs(mix).max(); mix = mix / max(pk, 1e-9) * .89
st = np.stack([mix, mix], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
import wave
with wave.open(os.path.join(HERE, 'out', 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())
print('mix', round(DUR, 2), 's, peak before norm', round(pk, 2))
