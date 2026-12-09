# Clean 48 kHz stereo mix for Short 005. Real recorded SFX, each used once, placed by hand against the picture.
# The music runs loud from first frame to last. A real click ticks every second, the one sound allowed to repeat, because it is the clock.
import json, math, os, subprocess, sys, wave
import numpy as np

R = 48000
KIT = os.path.expanduser('~/.claude/skills/ai-update-styles/kit')
TL = json.load(open('timeline.json'))
END = round(TL[-1]['end'] + .3, 2)
N = int(R * END)
MUSIC, MUSIC_AT = sys.argv[1] if len(sys.argv) > 1 else 'infected-vibes.mp3', float(sys.argv[2]) if len(sys.argv) > 2 else 0.0


def w(i, k):
    return TL[i]['words'][k][1]


def L(i):
    return TL[i]['start']


def Z(i):
    return TL[i]['end']


DROP, ZERO = L(16), L(29)


def load(path, ch=2):
    out = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-af', 'aresample=48000:resampler=soxr:precision=28', '-f', 'f32le', '-ac', str(ch), '-'], stdout=subprocess.PIPE, check=True).stdout
    return np.frombuffer(out, '<f4').reshape(-1, ch).astype(np.float64)


def voice(i):
    f = ('highpass=f=85,equalizer=f=220:t=q:w=1:g=-1.5,equalizer=f=3000:t=q:w=1.2:g=3.5,equalizer=f=6800:t=q:w=2:g=-2,'
         'highshelf=f=9000:g=2.5,acompressor=threshold=-24dB:ratio=4:attack=5:release=80:makeup=5,aresample=48000:resampler=soxr:precision=28')
    out = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'voice/{i:02d}.wav', '-af', f, '-f', 'f32le', '-ac', '1', '-'], stdout=subprocess.PIPE, check=True).stdout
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
# Beans's sad beat drops the music back, and zero nearly stops it, for less than a second each.
a, b = L(21) - .05, L(22) - .02
g *= 1 - .5 * np.clip((t - a) / .08, 0, 1) * np.clip((b - t) / .03, 0, 1)
a, b = ZERO, L(30) - .05
g *= 1 - .82 * np.clip((t - a) / .03, 0, 1) * np.clip((b - t) / .03, 0, 1)
M = m * g[:, None]

T = w
S = np.zeros((N, 2))
# (time, sound, volume, pan, longest length in seconds)
CUES = [
    (.02, 'intro-impact', .54, 0, 1), (.04, 'tech-alert', .3, 0, .9), (w(0, 5) - .03, 'lightning', .34, 0, .6), (w(0, 7) - .03, 'text-glitch', .34, 0, .25), (w(0, 8), 'metal-hammer', .5, 0, .4),
    (L(1) - .05, 'tr-fast', .34, .3, .3), (L(1) + .12, 'bubble-pop', .3, -.4, .15), (L(1) + .36, 'hard-pop', .3, .4, .15), (L(1) + .6, 'msg-pop', .3, -.4, .15), (L(1) + .84, 'bubble-click', .3, .4, .15), (L(1) + 1.08, 'scifi-click', .3, -.4, .15), (L(1) + 1.32, 'click-error', .36, .4, .3),
    (L(2) - .05, 'zoom-impact', .32, 0, .3), (L(3) - .1, 'tr-swoosh', .34, -.4, .3), (T(3, 3), 'metal-lock', .36, 0, .3), (T(3, 4), 'staple', .5, 0, .2), (T(3, 4) + .02, 'bass-hit', .4, 0, .4),
    (L(4) - .02, 'electro-hit', .56, 0, .6), (L(4), 'space-impact', .36, 0, .5),
    (Z(4), 'swipe-zoom', .36, 0, .3), (L(5) + .15, 'paper-slide', .3, 0, .4), (L(5) + .5, 'pencil', .22, .2, 1.4), (T(5, 3), 'sparkle-sweep', .28, .3, .6),
    (L(6) - .1, 'tr-windy', .36, -.4, .3), (L(6) + .1, 'jet-whoosh', .24, 0, .9), (L(7) - .05, 'rocks', .36, 0, .5), (T(7, 2), 'plank-drop', .44, -.3, .3), (T(7, 2) + .34, 'metal-plate', .34, .3, .3), (T(7, 2) + .68, 'glass-metal', .3, -.3, .3),
    (T(8, 2) - .03, 'metal-explosion', .6, 0, 1), (T(8, 2), 'big-impact', .5, 0, .8), (T(8, 2) + .04, 'gear-turn', .24, .3, .7), (T(8, 2) + .2, 'bomb-drop', .34, -.3, .4),
    (L(9) - .02, 'logo-impact', .54, 0, .6), (L(9), 'power-bass', .4, 0, .5),
    (Z(9), 'static-whoosh', .34, 0, .3), (L(10) + .1, 'glitch-static', .3, 0, 1.2), (T(10, 3), 'buzz-glitch', .3, .3, .4),
    (L(11) - .1, 'tr-tunnel', .34, 0, .4), (L(11), 'meteor', .3, 0, 1.2), (L(11) + .3, 'rocket-rumble', .3, 0, 1.4), (T(11, 4), 'bass-rumble', .34, 0, .8),
    (L(12) - .05, 'tr-cine-fast', .36, .4, .3), (T(12, 0), 'sword-metal', .34, -.5, .25), (T(12, 1), 'sword-armor', .34, .5, .25), (T(12, 1) + .1, 'wind-swoosh', .3, 0, .4),
    (L(13) - .03, 'light-sweep', .34, 0, .5), (L(13) + .2, 'sparkle-whoosh', .28, .4, .6), (L(13) + .5, 'heartbeat', .34, 0, .8),
    (L(14) - .03, 'pop-whoosh', .36, 0, .25), (L(14) + .1, 'air-woosh', .34, -.3, .5), (L(14) + .5, 'trailer-riser', .34, 0, 1.3), (L(14) + .9, 'wind-storm', .22, 0, .9),
    (L(15) - .02, 'open-impact', .54, 0, .6), (L(15) + .02, 'suspense-hit', .4, 0, .5), (DROP - .02, 'shutter-old', .4, 0, .25), (DROP + .03, 'reverse-impact', .4, 0, .4), (DROP + .28, 'shockwave', .46, 0, .5),
    (L(18) - .1, 'spin-whoosh', .36, .3, .3), (T(18, 1), 'shutter-hard', .4, 0, .2), (T(18, 1) + .04, 'paper-flick', .34, .3, .25), (T(18, 4), 'success', .34, 0, .4), (T(18, 4) + .02, 'sparkle-poof', .3, 0, .4),
    (L(19) - .05, 'swirl', .34, 0, .3), (L(19) + .05, 'metal-woosh', .36, 0, .35), (L(19) + .2, 'power-up', .4, 0, .6), (L(19) + .22, 'fast-paging', .24, 0, .6), (L(20) + .02, 'energy-flow', .26, 0, .8), (L(20) + .3, 'static-powerup', .3, 0, .5),
    (L(21) - .05, 'glitch-small', .28, 0, .2), (L(21) + .1, 'brass-hum', .26, 0, 1.4),
    (L(22) - .02, 'trailer-whoosh-impact', .56, 0, .6), (L(22) + .02, 'bass-pulse', .42, 0, .5),
    (T(23, 1), 'scifi-confirm', .3, 0, .25), (T(23, 2), 'scifi-expand', .3, 0, .5), (L(24) - .05, 'shutter-digital', .34, 0, .15), (L(24), 'charge-hum', .28, 0, 1.3), (L(24) + .05, 'stutter-riser', .3, 0, 1.3),
    (L(25) - .02, 'tape', .3, 0, .2), (L(25) + .1, 'synth-riser', .3, 0, 1.2), (Z(25), 'tape-rewind', .34, 0, .3), (Z(25) + .05, 'space-whizz', .36, 0, .8),
    (L(26) - .02, 'mystery-drum', .5, 0, .5), (L(26) + .1, 'rocket-whoosh', .34, -.3, .7), (L(27) + .28, 'glass-hit', .44, 0, .3), (L(27) + .3, 'water-spell', .3, 0, .5), (L(28) - .02, 'teleport', .4, 0, .8), (L(28) + .4, 'plasma-up', .34, 0, .5),
    (ZERO - .01, 'scifi-zoom', .3, 0, .3), (ZERO + .02, 'machine-on', .24, 0, .4), (ZERO + .1, 'intense-hum', .2, 0, .75),
    (L(30) - .06, 'thunder', .34, 0, .6), (L(30) - .05, 'spell-whoosh', .42, 0, .5), (L(30) + .2, 'autofocus', .3, 0, .2), (L(30) + .6, 'shutter-nikon', .28, 0, .15),
    (L(31) - .02, 'lens-shutter', .3, 0, .2), (L(31) + .3, 'elec-typing', .24, 0, 1.0), (T(31, 3) + .01, 'drama-riser', .34, 0, .4),
    (T(31, 4) - .08, 'sweep-pass', .36, .4, .3), (T(31, 7) - .4, 'sweep-short', .32, 0, .3), (T(31, 7) - .02, 'rocket-landing', .5, 0, .9), (T(31, 7), 'lens-af', .3, 0, .2), (T(31, 7) + .05, 'storm-wind', .16, 0, .7),
    (L(32) - .03, 'camera-classic', .3, 0, .2), (T(32, 4), 'blow', .34, 0, .3), (L(33) - .05, 'page-turn', .34, 0, .3), (L(33) + .1, 'typing', .22, 0, .5), (L(33) + .5, 'slow-typing', .24, 0, .35),
    (L(34) - .1, 'phone-typing', .22, 0, .4), (T(34, 3) - .02, 'fire-swoosh', .4, 0, .35), (T(34, 3), 'mouse-click', .46, 0, .15), (T(34, 3) + .02, 'shutter-long', .34, 0, .25),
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

# The clock: one tick per real second, and twice as loud in the last ten.
tick = load(f'{KIT}/sfx/mk-shutter-vintage.wav')
tick = tick[:int(.07 * R)] / max(1e-6, np.max(np.abs(tick[:int(.07 * R)])))
tick[-int(.02 * R):] *= np.linspace(1, 0, int(.02 * R))[:, None]
sec = 1.0
while sec < ZERO:
    if not DROP - .1 < sec < DROP + .4:
        hot = sec >= 40
        i = int(sec * R)
        S[i:i + len(tick)] += tick * (.3 if hot else .15) * (1 - .3 * env[i])
    sec += 1.0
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
