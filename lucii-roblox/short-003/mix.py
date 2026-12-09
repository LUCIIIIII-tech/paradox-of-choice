# Clean 48 kHz stereo mix for Short 003. Real recorded SFX, each used once, placed by hand against the picture.
# The music bed runs loud from first frame to last and never drops out, so no moment goes dead.
import json, os, subprocess, sys, wave
import numpy as np

R = 48000
KIT = os.path.expanduser('~/.claude/skills/ai-update-styles/kit')
TL = json.load(open('timeline.json'))
END = round(TL[-1]['end'] + .35, 2)
N = int(R * END)
MUSIC, MUSIC_AT = sys.argv[1] if len(sys.argv) > 1 else 'daredevil.mp3', float(sys.argv[2]) if len(sys.argv) > 2 else 50.0


def w(i, k):
    return TL[i]['words'][k][1]


def L(i):
    return TL[i]['start']




def load(path, ch=2):
    out = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-af', 'aresample=48000:resampler=soxr:precision=28', '-f', 'f32le', '-ac', str(ch), '-'], stdout=subprocess.PIPE, check=True).stdout
    return np.frombuffer(out, '<f4').reshape(-1, ch).astype(np.float64)


def voice(i):
    f = ('highpass=f=85,equalizer=f=220:t=q:w=1:g=-1.5,equalizer=f=3200:t=q:w=1.2:g=2.2,equalizer=f=6800:t=q:w=2:g=-2,'
         'highshelf=f=9000:g=2.5,acompressor=threshold=-20dB:ratio=2.6:attack=8:release=120:makeup=2,aresample=48000:resampler=soxr:precision=28')
    out = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'voice/{i:02d}.mp3', '-af', f, '-f', 'f32le', '-ac', '1', '-'], stdout=subprocess.PIPE, check=True).stdout
    return np.frombuffer(out, '<f4').astype(np.float64)



V = np.zeros(N)
speech = np.zeros(N)
for l in TL:
    x = voice(l['i'])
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
m = m[start:start + N]
if len(m) < N:
    m = np.tile(m, (int(N / len(m)) + 2, 1))[:N]
m = m / max(1e-6, np.sqrt(np.mean(m ** 2))) * .125
t = np.arange(N) / R
g = 1 - .4 * env
a, b = L(17) - .1, L(18) - .02
z = np.clip((t - a) / .2, 0, 1) * np.clip((b - t) / .02, 0, 1)
g *= 1 - .4 * z
M = m * g[:, None]

T = w
S = np.zeros((N, 2))
WALL = T(1, 3) - .02
# (time, sound, volume, pan, longest length in seconds)
CUES = [
    (.02, 'intro-impact', .58, 0, 1.2), (.1, 'sparkle-sweep', .3, .3, .8), (.45, 'hard-pop', .28, -.4, .2), (T(0, 6) - .1, 'tr-fast', .42, .4, .4), (T(0, 6), 'big-impact', .52, 0, 1), (T(0, 9), 'success', .4, 0, .7), (T(0, 10), 'bubble-pop', .3, -.4, .2),
    (T(0, 11) - .05, 'glitch-small', .36, 0, .3), (T(0, 11), 'suspense-hit', .48, 0, .8), (T(0, 15), 'zoom-impact', .36, 0, .4),
    (L(1) - .14, 'scifi-zoom', .3, 0, .3), (L(1) + .3, 'rocket-rumble', .3, 0, .9), (WALL - .3, 'jet-whoosh', .4, 0, .34), (WALL, 'metal-explosion', .62, 0, 1.2), (WALL + .02, 'rocks', .46, 0, 1), (WALL + .05, 'glass-hit', .4, .3, .5), (WALL + .3, 'plank-drop', .34, -.4, .4), (WALL + .5, 'bass-hit', .36, 0, .5),
    (L(2) - .16, 'spin-whoosh', .38, .3, .4), (L(2) + .05, 'open-impact', .4, 0, .8), (T(2, 2), 'sparkle-poof', .3, .3, .6), (T(2, 3) - .08, 'swipe-zoom', .32, 0, .3), (T(2, 3), 'gear-turn', .3, 0, 1), (T(2, 7), 'logo-impact', .42, 0, .8),
    (L(3) - .12, 'tr-swoosh', .34, -.5, .3), (L(4) - .1, 'lens-af', .36, 0, .3), (L(4), 'charge-hum', .24, 0, 1), (T(4, 4) - .02, 'metal-lock', .46, 0, .4), (T(4, 4), 'bass-pulse', .5, 0, .6),
    (L(5) - .2, 'paper-slide', .4, 0, .4), (L(5) + .02, 'scifi-confirm', .34, 0, .3), (L(5) + .3, 'msg-pop', .3, -.4, .15), (L(5) + .5, 'bubble-click', .3, .4, .15), (L(5) + .7, 'scifi-click', .3, -.2, .15), (L(5) + .9, 'mouse-click', .32, .3, .15), (L(5) + 1.1, 'hard-pop-x', 0, 0, 0), (L(5) + 1.3, 'click-error', .26, 0, .2),
    (T(6, 2) - .2, 'rocket-whoosh', .38, 0, .4), (T(6, 2), 'electro-hit', .46, 0, .7), (T(6, 3), 'light-sweep', .28, .3, .7), (T(6, 4) - .1, 'tr-windy', .34, -.4, .3), (T(6, 4), 'fire-swoosh', .38, 0, .5), (T(6, 6) - .1, 'tr-tunnel', .36, 0, .3), (T(6, 6), 'thunder', .4, 0, .9), (T(6, 7), 'meteor', .4, .3, .7), (T(6, 8), 'space-impact', .5, 0, .8),
    (L(7) - .14, 'sweep-pass', .34, .4, .4), (L(7) + .3, 'static-powerup', .3, 0, .7), (T(7, 2), 'wind-storm', .26, 0, 1.2), (T(7, 5), 'power-bass', .44, 0, .6), (T(7, 6), 'phone-typing', .24, .3, .7),
    (L(8) - .14, 'tape-rewind', .34, 0, .3), (L(8) + .46, 'metal-hammer', .48, 0, .4), (L(8) + .48, 'pop-whoosh', .34, .3, .3), (T(8, 3), 'plasma-up', .34, 0, .4), (T(8, 7), 'lens-shutter', .34, 0, .3),
    (L(9) - .14, 'sweep-short', .36, 0, .3), (L(9) + .05, 'metal-plate', .4, 0, .4), (T(9, 5), 'typing', .22, .3, .7),
    (L(10) - .16, 'tr-vacuum', .36, 0, .3), (L(10) + .4, 'synth-riser', .26, 0, .9), (T(10, 5), 'staple', .5, 0, .3), (T(10, 5) + .02, 'reverse-impact', .44, 0, .5), (T(10, 6) - .12, 'tr-cine-fast', .38, .5, .4), (T(10, 6) + .1, 'machine-on', .28, -.4, .9), (T(10, 9), 'sword-metal', .26, .3, .3), (T(10, 10), 'power-up', .34, 0, .5),
    (L(11) - .16, 'mystery-drum', .46, 0, .8), (L(11), 'heartbeat', .4, 0, 1.2), (T(11, 3) - .1, 'stutter-riser', .32, 0, 1.5), (T(11, 6), 'tech-alert', .36, 0, .5), (T(11, 6) + .07, 'scifi-expand', .2, 0, .3), (T(11, 8), 'buzz-glitch', .3, 0, .4),
    (L(12) - .14, 'air-woosh', .34, 0, .4), (L(12) + .38, 'teleport', .44, 0, .4), (L(12) + .4, 'water-spell', .3, 0, .8), (L(12) + .42, 'sparkle-whoosh', .34, 0, .7),
    (L(13) - .12, 'autofocus', .32, 0, .3), (T(13, 1), 'blow', .3, 0, .3), (T(13, 3), 'energy-flow', .22, 0, .7),
    (L(14) - .18, 'wind-swoosh', .38, 0, .4), (L(14), 'trailer-whoosh-impact', .54, 0, .9), (L(14) + .02, 'camera-classic', .3, 0, .3), (T(14, 1), 'spell-whoosh', .3, 0, .6),
    (T(15, 3) - .14, 'paper-flick', .42, 0, .3), (T(15, 3) + .1, 'fast-paging', .34, 0, 1), (T(15, 5), 'page-turn', .36, 0, .3), (T(15, 7), 'pencil', .3, 0, .4), (L(16) + .1, 'shutter-hard', .46, 0, .2), (L(16) + .12, 'bomb-drop', .4, 0, .4), (L(16) + .14, 'tape', .28, 0, .3),
    (L(17) - .1, 'drama-riser', .34, 0, 1.6), (L(17) + .2, 'intense-hum', .3, 0, 1.3), (L(17) + 1, 'slow-typing', .2, 0, .5),
    (L(18) - .04, 'shockwave', .58, 0, 1), (L(18), 'lightning', .34, 0, .8), (T(18, 1), 'sparkle-x', 0, 0, 0), (T(18, 3), 'shutter', .3, 0, .2), (T(18, 5), 'brass-hum', .3, 0, .9),
    (L(19) - .16, 'tr-x', 0, 0, 0), (L(19), 'storm-wind', .24, 0, 1.6), (L(19) + .1, 'space-whizz', .3, .4, .6), (L(19) + .6, 'swirl', .3, -.4, .9), (L(19) + 1.2, 'metal-woosh', .32, 0, .5),
    (L(20) - .16, 'static-whoosh', .3, 0, .4), (L(20) + .2, 'bass-rumble', .34, 0, 1), (T(20, 6), 'glass-metal', .28, 0, .3),
    (L(21) - .2, 'sweep-x', 0, 0, 0), (L(21) - .14, 'shutter-long', .34, 0, .3), (T(21, 1), 'elec-typing', .34, 0, .3), (T(21, 6), 'shutter-digital', .3, 0, .2),
    (L(22) - .2, 'trailer-riser', .3, 0, 1.3), (L(22), 'text-glitch', .3, 0, .3), (END - .3, 'tr-x2', 0, 0, 0),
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
S *= (1 - .25 * env)[:, None]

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
