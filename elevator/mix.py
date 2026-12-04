"""Sound for ELEVATOR (Ella stuck at 12 in a brownout) -> out/mix.wav (48 kHz stereo). Real Mixkit SFX (sfx_real/) + the kit, a room-tone/hum bed, the music bed ducked under the voice.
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

mus = load(f'{KIT}/music/echoes.mp3'); mus = np.tile(mus, N // len(mus) + 1)[:N]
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

def cut(name, d, fade=.15):
    y = real(name)[:int(d * SR)].copy(); f = min(len(y), int(fade * SR)); y[-f:] *= np.linspace(1, 0, f); return y
sfx = np.zeros(N)
ED = TL["dur"]; kb = W('b3', 'kalabog'); bo = W('b3', 'brownout')
# ---- the bed: room tone always; the car's fluorescent hum and the motor while it runs; the city outside; dead quiet but a heart in the dark ----
sfx += bed_layer('roomtone', [(0, .22), (ED, .22)])
sfx += bed_layer('lowhum', [(0, 0), (T0('b2') - .1, 0), (T0('b2'), .28), (kb, .28), (kb + .4, 0), (ED, 0)])
sfx += bed_layer('hum', [(0, 0), (T0('b2'), 0), (T0('b2') + .5, .3), (kb, .3), (kb + .3, 0), (ED, 0)])
sfx += bed_layer('citynight', [(0, 0), (T0('b1'), 0), (T0('b1') + .3, .3), (T0('b2'), .1), (T0('b2') + .5, 0), (T0('z1'), 0), (T0('z1') + .5, .3), (ED, .3)])
# ---- frame 0: the ding, the clunk of the car stopping, the alarm bell, a bass hit; the power dying; the drop through twelve floors ----
put(sfx, real('ding'), 0, .45); put(sfx, kit('mk-s-bass-hit'), .02, .55); put(sfx, cut('clunk', 2.5), .05, .5); put(sfx, cut('metalboom', 2), .05, .25); put(sfx, cut('alarmbell', 1.8), .1, .28)
put(sfx, real('powerfail'), W('h1', 'namatay') - .15, .6); put(sfx, kit('mk-glitch-small'), W('h1', 'namatay'), .3)
put(sfx, kit('mk-s-tr-swoosh'), W('h1', 'labindalawang') - .1, .45); put(sfx, kit('mk-big-impact'), W('h1', 'labindalawang') + 1.8, .4)
put(sfx, cut('creak', 4), T0('h2'), .75); put(sfx, kit('mk-suspense-hit'), W('h2', 'pero') - .02, .5); put(sfx, cut('heartmx', 3), W('h2', 'pero'), .35)
# ---- the story: the lobby ding and doors, the ride, 8%, the bang and the blackout, her breath in the dark ----
put(sfx, real('ding'), W('b1', 'alas') - .1, .5); put(sfx, real('dooropen'), W('b1', 'alas') + 1.0, .35)
put(sfx, real('ding'), T0('b2') + .2, .3); put(sfx, kit('mk-click-error'), W('b2', 'eight') - .05, .35)
put(sfx, real('ding'), T0('b3') + .3, .35); put(sfx, kit('mk-s-bass-hit'), kb - .02, .55); put(sfx, cut('clunk', 3), kb + .25, .55); put(sfx, cut('metalboom', 2.5), kb + .25, .3); put(sfx, real('powerfail'), kb + .3, .55)
put(sfx, kit('mk-s-bass-hit'), bo - .02, .55); put(sfx, kit('mk-glitch-small'), bo, .3)
put(sfx, cut('gasping', 5), T0('b4'), .55); put(sfx, cut('heartmx', E('b4') - T0('b4') + .5), T0('b4'), .45)
put(sfx, kit('mk-s-pop-whoosh'), T0('c1') + .1, .4); put(sfx, kit('mk-msg-pop'), T0('c1') + 1.2, .3); put(sfx, cut('creak', 3), T0('c1'), .3)
# ---- the facts: one rope holds (a shimmer), the brake sparks, the air, the gap, her hands on the doors, the drop ----
put(sfx, kit('mk-scifi-click'), W('x1', 'kable') - .05, .3); put(sfx, kit('mk-sparkle-whoosh'), W('x1', 'isa') - .1, .35)
put(sfx, cut('clunk', 1.2), W('x2', 'preno') - .05, .5); put(sfx, cut('sparks', 2.5), W('x2', 'preno'), .75)
put(sfx, cut('breathe', 4), T0('x3') + .2, .45); put(sfx, kit('mk-s-tr-swoosh'), W('x3', 'selyado') - .1, .25)
put(sfx, kit('mk-click-error'), W('x4', 'pinto'), .4); put(sfx, kit('mk-s-bass-hit'), W('x4', 'shaft') - .02, .6); put(sfx, kit('mk-s-tr-swoosh'), W('x4', 'kapag') - .1, .3)
put(sfx, real('slidedoor'), W('x5', 'pinilit'), .7); put(sfx, cut('strain', 3), W('x5', 'pinilit'), .45); put(sfx, real('slidedoor'), W('x5', 'kalahati') - .2, .6)
put(sfx, kit('mk-suspense-hit'), W('x5', 'ibaba') - .02, .55); put(sfx, cut('metalboom', 3), W('x5', 'ibaba'), .3)
# ---- what to do: the alarm bell, the 911 ringback, the guard's desk phone, the hatch, the flashlight, the doors, the bells ----
put(sfx, kit('mk-success'), T0('s1') + .05, .3); put(sfx, cut('alarmbell', 2.6), W('s1', 'alarm') + .2, .5); put(sfx, cut('alarmbell', 1.5), W('s1', 'matagal'), .35)
put(sfx, cut('dialtone', W('s2', 'guard') - T0('s2') - .2), T0('s2') + .1, .22)
for i in range(3): put(sfx, real('deskring'), W('s2', 'guard') + i * 1.1, .5)
put(sfx, cut('breathe', 5), T0('s3') + .3, .4); put(sfx, kit('mk-click-error'), W('s3', 'kisame'), .35)
put(sfx, real('switch'), W('r1', 'flashlight') - .3, .7); put(sfx, kit('mk-sparkle-whoosh'), W('r1', 'flashlight'), .25)
put(sfx, real('dooropen'), W('r1', 'bumukas') - .1, .7); put(sfx, real('bells'), W('r1', 'bumukas') + .5, .35); put(sfx, real('gaspm'), W('r1', 'tamang') - .2, .6)
put(sfx, real('ding'), T0('c2') + .1, .4); put(sfx, kit('mk-msg-pop'), W('c2', 'comment'), .35); put(sfx, kit('mk-msg-pop'), W('z1', 'isend'), .35)
put(sfx, kit('mk-s-bass-hit'), W('z1', 'dark') - .02, .6); put(sfx, kit('mk-suspense-hit'), W('z1', 'dark'), .35)
bed *= .75
sfx *= (1 - .5 * duck)
hk = np.zeros(N)
def cut_at(y, t):
    y = y[:int(t * SR)].copy(); f = int(.02 * SR); y[-f:] *= np.linspace(1, 0, f); return y
def land(name, peak, t, gain, cut=False):
    y = kit(name); y = cut_at(y, peak) if cut else y; put(hk, y, t - peak, gain)
land('mk-trailer-riser', 1.66, kb - .02, .3, cut=True)
land('mk-drama-riser', 2.03, T0('x4') - .02, .35, cut=True)
land('mk-stutter-riser', 2.67, T0('s1') - .02, .25, cut=True)
land('mk-trailer-whoosh-impact', 2.57, T0('z1'), .35)
sfx += hk * (1 - .5 * duck)

mix = voice * 1.8 + bed + sfx
for a in list(np.arange(0, 6, 1.0)) + [kb, T0('s1') + 2, W('s2', 'guard')]:
    i = int(a * SR); v = np.sqrt(((voice[i:i + SR] * 1.8) ** 2).mean() + 1e-12); r = np.sqrt(((bed + sfx)[i:i + SR] ** 2).mean() + 1e-12); print(f'{a:5.1f}s voice-rest {20 * np.log10(v / r):+5.1f} dB')
pk = np.abs(mix).max(); mix = mix / max(pk, 1e-9) * .89
st2 = np.stack([mix, mix], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
with wave.open(os.path.join(HERE, 'out', 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st2 * 32767).astype('<i2').tobytes())
print('mix', round(DUR, 2), 's, peak before norm', round(pk, 2))
