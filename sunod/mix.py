"""Sound for MAY SUMUSUNOD SA'YO -> out/mix.wav (48 kHz stereo).
Hook sound from frame 0: rain, two sets of footsteps on wet asphalt; hers stop, his stop a beat later.
Then the padlock, VHS static, ringback and 9-1-1 keypad tones (DTMF, generated: that is what a phone plays).
Usage: python mix.py"""
import os, json, subprocess, wave, numpy as np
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

mus = load(f'{KIT}/music/echoes.mp3')[:N]; mus = np.pad(mus, (0, N - len(mus)))
env = np.abs(voice); hop = 480
fr = np.array([env[i:i + hop].max() if i < N else 0 for i in range(0, N, hop)])
act = (fr > .02).astype(float); duck = np.zeros_like(act); gg = 0.0
for i, a in enumerate(act):
    gg = gg + (a - gg) * (.33 if a > gg else .022); duck[i] = gg
duck = np.repeat(duck, hop)[:N]
bed = mus * (0.30 - 0.20 * duck)
fade = np.ones(N); fi, fo = int(.8 * SR), int(2.5 * SR); fade[:fi] = np.linspace(0, 1, fi); fade[-fo:] = np.linspace(1, 0, fo); bed *= fade

REAL = os.path.join(HERE, 'sfx_real'); _rc = {}
def real(name):
    if name not in _rc: _rc[name] = load(os.path.join(REAL, name + '.mp3'))
    return _rc[name]
def kit(name): return load(f'{KIT}/sfx/{name}.wav')
def bed_layer(name, pts):
    y = real(name); y = np.tile(y, int(np.ceil(N / max(1, len(y)))) + 1)[:N]
    ts = np.array([p[0] for p in pts]) * SR; gs = np.array([p[1] for p in pts]); return y * np.interp(np.arange(N), ts, gs, left=0, right=0)

def tone(f1, f2, d, t, gain=.25):        # a phone tone: two sines, soft edges
    tt = np.arange(int(d * SR)) / SR; y = (np.sin(2 * np.pi * f1 * tt) + np.sin(2 * np.pi * f2 * tt)) * .5 * np.minimum(1, np.minimum(tt / .01, (d - tt) / .02)); put(sfx, y, t, gain)
def slow(y, f): return np.interp(np.arange(0, len(y), 1 / f), np.arange(len(y)), y)
def steps(t0, t1, gain, rate=1.0, pitch=1.0):   # footsteps looped from t0 to t1 with a 0.15 s fade at the end
    y = slow(real('steps'), pitch * rate) if (pitch * rate) != 1 else real('steps'); n = int((t1 - t0) * SR); y = np.tile(y, n // len(y) + 1)[:n]; fo = min(len(y), int(.15 * SR)); y[-fo:] *= np.linspace(1, 0, fo); put(sfx, y, t0, gain)

sfx = np.zeros(N)
sfx += bed_layer('rain', [(0, .3), (T0('h3') - .2, .3), (T0('h3') + .1, .08), (T0('h4') - .1, .08), (T0('h4') + .2, .26), (T0('r4'), .26), (T0('r4') + .3, .16), (DUR, .2)])
sfx += bed_layer('nightcity', [(0, .1), (DUR, .1)])
# hook: both of them walking; she stops, he stops a beat later
hw = W('h1', 'huwag'); steps(0, hw + .2, .55); steps(0.18, hw + .55, .5, 1.0, .82); put(sfx, real('heartslow')[:int(3.5 * SR)], .1, .35)
put(sfx, kit('mk-s-bass-hit'), hw + .5, .45)
# gate: keys, the key going in, the shackle pops
put(sfx, real('lock'), W('h2', 'nakita') - .1, .5); put(sfx, real('lock'), W('h2', 'babalik') + .2, .7); put(sfx, real('drumimpact'), W('h2', 'babalik') + .2, .45); put(sfx, real('dog'), W('h2', 'kasi') + .4, .18)
# 1981: VHS static, the tape, the red box
put(sfx, real('static'), T0('h3') - .15, .45); put(sfx, kit('mk-tape-rewind'), T0('h3') + .1, .25); put(sfx, real('rumble'), W('h3', 'sino') - .2, .35); put(sfx, kit('mk-s-bass-hit'), W('h3', 'aatakihin') - .05, .5)
# the walk at ankle height
steps(T0('h4'), T0('r1') - .2, .7, .85); put(sfx, kit('mk-s-bass-hit'), W('h4', 'lakad') - .1, .45); put(sfx, real('heartslow')[:int(2.5 * SR)], W('h4', 'sasabihin'), .3)
# the rules
steps(T0('r1'), T0('r2') - .1, .5); steps(W('r1', 'din') - .1, T0('r2') - .1, .45, 1, .82)
put(sfx, real('heartfast')[:int(3 * SR)], W('r2', 'lumingon') - .1, .4); put(sfx, kit('mk-s-bass-hit'), W('r2', 'mata') - .05, .4)
steps(T0('r3'), W('r3', 'tindahan') + .2, .45); put(sfx, real('switch'), W('r3', 'maliwanag') - .1, .35)
for k in range(2): tone(440, 480, 1.0, T0('r4') + .1 + k * 1.6, .12)                                                    # ringback
dt = {'9': (852, 1477), '1': (697, 1209)}; n9 = W('r5', '911')
for i, d in enumerate('911'): tone(*dt[d], .16, [n9 - .5, n9 - .1, n9 + .3][i], .22)
# the answer: the meek walk, then the sure one
ky = W('x1', 'kaya'); steps(T0('x1'), ky, .6, .85); steps(ky, E('x1') + .3, .7, 1.0); put(sfx, kit('mk-s-bass-hit'), ky - .05, .45)
# CTA
put(sfx, real('lock'), T0('z1') + .1, .4); put(sfx, kit('mk-msg-pop'), W('z1', 'isend'), .3); put(sfx, kit('mk-msg-pop'), W('z1', 'isend') + .8, .3)
for lid in ('h1', 'r1', 'r2', 'r3', 'r4', 'r5'): put(sfx, kit('mk-s-msg-pop'), T0(lid) + .1, .22)
for lid in ('h2', 'h3', 'h4', 'r1', 'r2', 'r3', 'r4', 'r5', 'x1', 'z1'): put(sfx, real('sweep')[:int(1.2 * SR)], T0(lid) - .3, .12)

def dip(t0, t1, depth, ramp=.25):
    a, b = int(t0 * SR), int(t1 * SR); r = int(ramp * SR); m = np.ones(N)
    m[max(0, a):max(0, b)] = 1 - depth
    if a - r > 0: m[a - r:a] = np.linspace(1, 1 - depth, r)
    if b + r < N: m[b:b + r] = np.linspace(1 - depth, 1, r)
    return m
bed *= .85 * dip(0, E('h1') + .3, .35, .3) * dip(W('h3', 'aatakihin') - .2, E('h3') + .3, .6, .15)
bed *= 1 + .3 * np.clip((np.arange(N) / SR - ky) / 1.5, 0, 1)      # music opens up once she walks sure
sfx *= 1 - .45 * duck

# hook layer: a hit on frame 0, a sub pulse that speeds up until "kaya", risers that slam into the key words
hk = np.zeros(N)
def cut_at(y, t):                         # riser cut right at its peak, so it slams into the hit
    y = y[:int(t * SR)].copy(); f = int(.02 * SR); y[-f:] *= np.linspace(1, 0, f); return y
def land(name, peak, t, gain, cut=False):  # place a sound so its peak lands at t
    y = kit(name); y = cut_at(y, peak) if cut else y; put(hk, y, t - peak, gain)
put(hk, kit('mk-mystery-drum'), 0, .6)
bt, beats = 0.0, []                       # lub-dub, 72 -> 96 bpm
while bt < ky - .2:
    beats.append(bt); bt += 60 / (72 + 24 * bt / ky)
tt = np.arange(int(.35 * SR)) / SR; thump = np.sin(2 * np.pi * (48 + 30 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 9)
for b in beats:
    put(hk, thump, b, .5); put(hk, thump, b + .22, .3)
land('mk-big-impact', 1.66, W('h2', 'babalik') + .02, .45)
put(hk, kit('mk-glitch-static'), T0('h3') - .1, .3)
land('mk-drama-riser', 2.03, W('h3', 'aatakihin') - .02, .5, cut=True); land('mk-mystery-drum', .07, W('h3', 'aatakihin'), .55)
land('mk-stutter-riser', 2.67, W('h4', 'lakad') - .02, .3, cut=True)
for lid in ('r1', 'r2', 'r3', 'r4', 'r5'):
    put(hk, kit('mk-s-tr-swoosh'), T0(lid) - .25, .3); land('mk-zoom-impact', .33, T0(lid), .3)
land('mk-trailer-riser', 1.66, ky - .02, .45, cut=True); land('mk-power-bass', .55, ky + .05, .4)
land('mk-trailer-whoosh-impact', 2.57, T0('z1'), .4)
# stop-down: the pause before "babalik" goes near silent, then the hit
sil = dip(W('h2', 'nakatira') + .42,W('h2', 'babalik') - .02, .85, .08)
bed *= sil; sfx *= sil
sfx += hk * (1 - .3 * duck)

mix = voice + bed + sfx
pk = np.abs(mix).max(); mix = mix / max(pk, 1e-9) * .89
st = np.stack([mix, mix], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
with wave.open(os.path.join(HERE, 'out', 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())
print('mix', round(DUR, 2), 's, peak before norm', round(pk, 2))
