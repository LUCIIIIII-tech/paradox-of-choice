# Clean 48 kHz stereo mix for Short 002. Real recorded SFX, each used once, placed by hand against the picture.
# The music itself lags with the story: tape stop on "Nothing", beat repeats on Mom's stutter and the skipping legs.
import json, os, subprocess, sys, wave
import numpy as np

R = 48000
KIT = os.path.expanduser('~/.claude/skills/ai-update-styles/kit')
TL = json.load(open('timeline.json'))
END = round(TL[-1]['end'] + .4, 2)
N = int(R * END)
MUSIC, MUSIC_AT = sys.argv[1] if len(sys.argv) > 1 else 'techno-fest.mp3', float(sys.argv[2]) if len(sys.argv) > 2 else 20.0


def w(i, k):
    return TL[i]['words'][k][1]


def L(i):
    return TL[i]['start']


READY = w(6, 1)


def load(path, ch=2):
    out = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-af', 'aresample=48000:resampler=soxr:precision=28', '-f', 'f32le', '-ac', str(ch), '-'], stdout=subprocess.PIPE, check=True).stdout
    return np.frombuffer(out, '<f4').reshape(-1, ch).astype(np.float64)


def voice(i):
    f = ('highpass=f=85,equalizer=f=220:t=q:w=1:g=-1.5,equalizer=f=3200:t=q:w=1.2:g=2.2,equalizer=f=6800:t=q:w=2:g=-2,'
         'highshelf=f=9000:g=2.5,acompressor=threshold=-20dB:ratio=2.6:attack=8:release=120:makeup=2,aresample=48000:resampler=soxr:precision=28')
    out = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'voice/{i:02d}.mp3', '-af', f, '-f', 'f32le', '-ac', '1', '-'], stdout=subprocess.PIPE, check=True).stdout
    return np.frombuffer(out, '<f4').astype(np.float64)


def stutter(x, at, size=.18, n=3):
    a, s = int(at * R), int(size * R)
    piece = x[a:a + s].copy()
    f = int(.004 * R)
    piece[:f] *= np.linspace(0, 1, f)
    piece[-f:] *= np.linspace(1, 0, f)
    return np.concatenate([x[:a]] + [piece] * n + [x[a:]])


V = np.zeros(N)
speech = np.zeros(N)
for l in TL:
    x = voice(l['i'])
    if l['i'] == 6:
        x = stutter(x, READY - L(6) - .01)
    x = x / max(1e-6, np.sqrt(np.mean(x[np.abs(x) > .01] ** 2))) * .17
    i = int(l['start'] * R)
    n = min(len(x), N - i)
    V[i:i + n] += x[:n]
    speech[i:i + n] = 1

k = int(.1 * R)
env = np.convolve(speech, np.ones(k) / k, 'same')
env = np.convolve(np.clip(env * 3, 0, 1), np.ones(k) / k, 'same')

m = load(f'{KIT}/music/{MUSIC}')
start = int(MUSIC_AT * R)
m = m[start:start + N + R]
if len(m) < N + R:
    m = np.tile(m, (int((N + R) / len(m)) + 1, 1))[:N + R]
m = m / max(1e-6, np.sqrt(np.mean(m ** 2))) * .082


def tape_stop(x, at, dur):
    a, n = int(at * R), int(dur * R)
    rate = np.linspace(1, 0, n) ** 1.6
    pos = a + np.cumsum(rate)
    idx = np.arange(a + n)
    seg = np.stack([np.interp(pos, idx, x[:a + n, c]) for c in (0, 1)], 1)
    x[a:a + n] = seg


def repeat(x, a, b, size):
    """Beat repeat: hold a short slice of the track and loop it, like a skipping stream."""
    i0, i1, s = int(a * R), int(b * R), int(size * R)
    piece = x[i0:i0 + s].copy()
    f = int(.003 * R)
    piece[:f] *= np.linspace(0, 1, f)[:, None]
    piece[-f:] *= np.linspace(1, 0, f)[:, None]
    i = i0
    while i < i1:
        n = min(s, i1 - i)
        x[i:i + n] = piece[:n]
        i += s


tape_stop(m, L(3) - .42, .42)
repeat(m, READY, READY + .54, .09)
repeat(m, w(12, 7), L(13) - .1, .143)
repeat(m, w(9, 3), w(9, 3) + .76, .12)
m = m[:N]
t = np.arange(N) / R
g = 1 - .6 * env
GATES = ((L(3) - .01, w(4, 0) + .02, 0.0, .01, .01), (L(13) - .15, L(14) + .1, .42, .2, .1), (L(16), w(18, 0), .38, .1, .03), (w(18, 0), w(18, 5), .78, .02, .02), (L(21) + .1, L(22), .6, .1, .1))
for a, b, d, fi, fo in GATES:
    z = np.clip((t - a) / fi, 0, 1) * np.clip((b - t) / fo, 0, 1)
    g *= 1 - (1 - d) * z
g *= 1 + .35 * np.clip((t - w(18, 5)) / .02, 0, 1) * np.clip((L(21) - t) / .2, 0, 1)
g[-int(.05 * R):] *= np.linspace(1, .6, int(.05 * R))
M = m * g[:, None]

T = lambda i, k: w(i, k)
S = np.zeros((N, 2))
# (time, sound, volume, pan, longest length in seconds)
CUES = [
    # hook: slam, tear, burst, scream
    (.02, 'intro-impact', .56, 0, 1.2), (.03, 'text-glitch', .34, .2, .4), (.42, 'buzz-glitch', .24, -.4, .4), (.72, 'hard-pop', .26, .4, .2),
    (T(0, 4) - .08, 'big-impact', .5, 0, 1), (T(0, 4) - .06, 'glitch-static', .3, 0, .4), (T(0, 4) + .1, 'water-spell', .3, -.3, .7), (T(0, 6) - .12, 'spin-whoosh', .42, .3, .5),
    (T(0, 6) + .05, 'shockwave', .34, 0, .8), (T(0, 10), 'zoom-impact', .36, 0, .5),
    # level 999
    (L(1) - .16, 'tr-fast', .42, -.5, .5), (L(1) + .25, 'wind-swoosh', .3, .5, 1.2), (L(1) + .9, 'sparkle-sweep', .24, -.4, 1), (T(1, 5) - .18, 'rocket-whoosh', .36, 0, .6), (T(1, 5) - .02, 'logo-impact', .44, 0, 1),
    (T(1, 6), 'light-sweep', .24, .3, .8), (L(2) - .2, 'tr-swoosh', .34, .5, .4), (T(2, 2) - .34, 'sweep-short', .34, 0, .3), (T(2, 2) + .03, 'scifi-click', .5, 0, .3), (T(2, 2) + .05, 'mouse-click', .46, .1, .2),
    # the freeze
    (L(3) - .14, 'click-error', .36, 0, .5), (L(3) + .2, 'heartbeat', .34, 0, .7),
    (T(4, 0) - .02, 'electro-hit', .54, 0, .7), (T(4, 0), 'metal-woosh', .3, 0, .5), (T(4, 1) - .14, 'tr-vacuum', .36, 0, .4), (T(4, 1) + .02, 'jet-whoosh', .36, 0, 1.3), (T(4, 3), 'fast-paging', .32, -.3, 1), (T(4, 9) - .32, 'bomb-drop', .34, 0, .35),
    (T(4, 9) - .02, 'bass-hit', .62, 0, .8), (T(4, 9), 'rocks', .4, 0, .7), (T(4, 9) + .1, 'plank-drop', .32, .3, .4),
    # the lag climbs out
    (L(5) - .18, 'scifi-zoom', .28, 0, .4), (L(5) + .08, 'charge-hum', .28, 0, 1), (L(5) + .3, 'bubbles', .3, -.2, 1), (T(5, 3) - .1, 'tr-windy', .34, -.4, .4), (T(5, 3) + .02, 'suspense-hit', .46, 0, .9), (T(5, 3) + .1, 'swirl', .28, .4, .8),
    # mom
    (L(6) - .16, 'swipe-zoom', .3, .4, .4), (READY, 'bubble-click', .26, -.3, .15), (READY + .18, 'bubble-pop', .26, .3, .15), (READY + .36, 'msg-pop', .26, 0, .15),
    (L(7) - .1, 'lens-af', .34, 0, .3), (L(7) + .15, 'gear-turn', .24, .3, .9),
    # dog
    (L(8) - .14, 'sweep-pass', .3, -.5, .4), (L(8) + .05, 'slow-typing', .32, -.4, 1.1), (T(8, 7) - .1, 'tape-rewind', .42, .3, .32), (T(8, 7) + .12, 'pop-whoosh', .4, -.5, .3),
    (T(8, 8) - .05, 'reverse-impact', .3, .2, .3),
    # street
    (L(9) - .16, 'tr-cine-fast', .34, .4, .4), (L(9) + .08, 'machine-on', .26, -.5, .9), (T(9, 3), 'teleport', .46, -.5, .3), (T(9, 3) + .28, 'space-whizz', .36, .6, .24), (T(9, 3) + .52, 'scifi-confirm', .36, -.6, .22), (T(9, 3) + .76, 'plasma-up', .3, .2, .3),
    (T(9, 4) - .16, 'air-woosh', .32, 0, .4), (T(9, 7), 'lens-shutter', .36, 0, .3),
    # the climb to 999
    (L(10) - .12, 'stutter-riser', .3, 0, 1.6), (T(10, 5) - .05, 'tech-alert', .36, 0, .9), (T(10, 5) - .03, 'metal-lock', .4, 0, .4), (T(10, 6), 'scifi-expand', .28, .3, .6), (T(10, 7) - .08, 'static-whoosh', .3, 0, .4), (T(10, 7) + .1, 'energy-flow', .26, .3, 1),
    (T(10, 10), 'sparkle-poof', .3, .5, .6),
    # subscribe joke
    (L(11) - .18, 'paper-slide', .36, 0, .4), (T(11, 0) + .34, 'metal-hammer', .46, 0, .4), (T(11, 0) + .36, 'power-bass', .34, 0, .5), (T(11, 3), 'success', .3, 0, .5),
    # chase
    (L(12) - .14, 'tr-tunnel', .34, -.3, .5), (L(12) + .1, 'pencil', .22, 0, 1.2), (L(12) + .9, 'sword-armor', .2, .3, .4), (T(12, 7) - .1, 'wind-storm', .22, 0, .5),
    (T(12, 7), 'shutter', .42, -.3, .18), (T(12, 7) + .29, 'shutter-digital', .42, .3, .18), (T(12, 7) + .58, 'shutter-hard', .42, -.2, .18), (T(12, 7) + .87, 'shutter-nikon', .42, .2, .18), (T(12, 7) + 1.16, 'shutter-old', .42, 0, .18), (T(12, 7) + 1.45, 'shutter-vintage', .38, 0, .18),
    # kitchen door
    (L(13) - .1, 'glitch-small', .3, 0, .3), (L(13), 'trailer-riser', .3, 0, 1.8), (L(13) + .2, 'intense-hum', .24, 0, 1.4), (L(14) - .2, 'open-impact', .48, 0, .9), (L(14) - .12, 'sparkle-whoosh', .34, 0, .8),
    (T(14, 1), 'autofocus', .3, 0, .3), (T(14, 2) - .08, 'camera-classic', .3, 0, .3),
    # cookies
    (L(15) - .22, 'fire-swoosh', .36, -.5, .5), (L(15) + .06, 'rocket-rumble', .3, 0, 1.3), (T(15, 0), 'trailer-whoosh-impact', .4, 0, .9), (T(15, 3), 'typing', .2, .3, .8), (T(15, 4) - .14, 'rocket-landing', .24, 0, .4),
    (T(15, 4), 'staple', .4, -.4, .2), (T(15, 6) - .1, 'paper-flick', .4, .4, .2), (T(15, 7), 'tape', .36, -.3, .25), (T(15, 8) + .1, 'phone-typing', .3, .3, .5), (T(15, 9), 'glass-metal', .3, 0, .4),
    # the fix (L(16) - .1, 'spell-whoosh', .36, .3, .5), (L(16) + .2, 'mystery-drum', .4, 0, 1), (L(17) - .1, 'bass-rumble', .3, 0, .7), (T(17, 2) + .08, 'glass-hit', .5, 0, .35), (T(17, 2) + .1, 'sword-metal', .22, .3, .3),
    (T(18, 0), 'power-up', .28, -.3, .4), (T(18, 0) + .02, 'blow', .3, 0, .3), (T(18, 2), 'bass-pulse', .44, .3, .4), (T(18, 2) + .05, 'page-turn', .3, 0, .3),
    (T(18, 4), 'metal-plate', .4, -.3, .4), (T(18, 4) + .1, 'elec-typing', .2, .2, .4), (T(18, 5) - .08, 'synth-riser', .22, 0, .1), (T(18, 5), 'space-impact', .58, 0, 1.1), (T(18, 5) + .02, 'lightning', .24, 0, .9),
    # the world wakes up
    (L(19) - .2, 'brass-hum', .24, 0, .8), (L(19) - .08, 'storm-wind', .16, 0, .6), (L(19), 'static-powerup', .3, 0, .6), (T(19, 2) - .16, 'drama-riser', .22, 0, 1.2),
    (T(19, 9) + .02, 'meteor', .36, 0, .5),
    # win
    (L(20) - .1, 'metal-explosion', .5, 0, 1.1), (L(20), 'thunder', .22, 0, .9),
    # end
    (L(21) - .14, 'shutter-long', .28, 0, .4),
]
seen = set()
for at, name, vol, pan, mx in CUES:
    if vol <= 0:
        continue
    assert name not in seen, name
    seen.add(name)
    x = load(f'{KIT}/sfx/mk-{name}.wav')
    pk = np.max(np.abs(x))
    if pk > 0:
        x = x / pk
    i = int(at * R)
    n = min(len(x), N - i, int(mx * R))
    if n <= 0:
        continue
    x = x[:n].copy()
    f = min(int(.05 * R), n // 3)
    x[-f:] *= np.linspace(1, 0, f)[:, None]
    near = float(env[i:i + n].mean())
    v = vol * (1 - .35 * min(1, near))
    Lg, Rg = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    S[i:i + n, 0] += x[:, 0] * v * Lg * 1.414
    S[i:i + n, 1] += x[:, 1] * v * Rg * 1.414
S *= (1 - .32 * env)[:, None]

mix = M + S + V[:, None]
pk = np.max(np.abs(mix))
print('pre peak', round(float(pk), 3), 'cues', len(seen), 'end', END)
mix = mix / max(pk, 1e-6) * .7
tmp = 'mix_raw.wav'
o = wave.open(tmp, 'wb')
o.setnchannels(2)
o.setsampwidth(3)
o.setframerate(R)
b = (np.clip(mix, -1, 1) * 8388607).astype('<i4').view('u1').reshape(-1, 4)[:, :3].tobytes()
o.writeframes(b)
o.close()
subprocess.check_call(['ffmpeg', '-y', '-v', 'error', '-i', tmp, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=9:linear=false,aresample=48000:resampler=soxr:precision=28', '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s24le', 'mix.wav'])
print('done')
