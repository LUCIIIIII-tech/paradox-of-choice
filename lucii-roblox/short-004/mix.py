# Clean 48 kHz stereo mix for Short 004. Real recorded SFX, each used once, placed by hand against the picture.
# The music bed runs loud from first frame to last and never drops out, so no moment goes dead.
import json, os, subprocess, sys, wave
import numpy as np

R = 48000
KIT = os.path.expanduser('~/.claude/skills/ai-update-styles/kit')
TL = json.load(open('timeline.json'))
END = round(TL[-1]['end'] + .3, 2)
N = int(R * END)
MUSIC, MUSIC_AT = sys.argv[1] if len(sys.argv) > 1 else 'techno-fest.mp3', float(sys.argv[2]) if len(sys.argv) > 2 else 40.0


def w(i, k):
    return TL[i]['words'][k][1]


def L(i):
    return TL[i]['start']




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
a, b = L(15), L(16) + .3
z = np.clip((t - a) / .1, 0, 1) * np.clip((b - t) / .03, 0, 1)
g *= 1 - .45 * z
M = m * g[:, None]

T = w
S = np.zeros((N, 2))
# (time, sound, volume, pan, longest length in seconds)
CUES = [
    (.02, 'intro-impact', .54, 0, 1), (.04, 'bubble-pop', .3, .3, .2), (T(0, 4) - .03, 'shutter-hard', .46, 0, .2), (T(0, 5), 'metal-hammer', .5, 0, .4), (T(0, 9), 'success', .3, 0, .4), (T(0, 11) - .05, 'text-glitch', .34, 0, .25), (T(0, 11), 'wind-storm', .22, 0, .7), (T(0, 14), 'zoom-impact', .4, 0, .4),
    (L(1) - .1, 'swipe-zoom', .36, -.3, .3), (L(1) + .05, 'logo-impact', .42, 0, .5), (L(2), 'mouse-click', .44, .2, .15), (L(2) + .1, 'typing', .22, .2, .35), (T(2, 1), 'click-error', .46, 0, .4), (T(2, 3) - .03, 'hard-pop', .3, 0, .15), (T(2, 6), 'bubble-click', .3, -.3, .15),
    (L(3) - .1, 'tr-swoosh', .34, .4, .3), (T(3, 1), 'lens-af', .28, 0, .2), (T(3, 4), 'scifi-confirm', .36, .4, .25), (T(3, 4) + .02, 'sparkle-poof', .3, .4, .4),
    (L(4) - .02, 'electro-hit', .56, 0, .6), (L(4), 'space-impact', .4, 0, .6),
    (L(5) - .05, 'sparkle-sweep', .3, 0, .6), (T(5, 4), 'open-impact', .42, 0, .6), (L(6) - .03, 'pop-whoosh', .32, -.3, .25), (L(6) + .2, 'msg-pop', .28, .4, .15), (L(6) + .5, 'water-spell', .22, -.3, .4), (L(6) + .9, 'bubbles', .26, .3, .5),
    (L(7) - .12, 'tr-fast', .4, .5, .3), (L(7) + .42, 'staple', .5, 0, .2), (L(7) + .44, 'bass-hit', .42, 0, .4),
    (L(8) - .05, 'paper-slide', .36, -.3, .3), (L(8) + .42, 'metal-lock', .46, 0, .3), (L(8) + .44, 'bass-pulse', .4, 0, .4),
    (L(9) - .12, 'tr-cine-fast', .38, .5, .3), (T(9, 3), 'big-impact', .56, 0, .8), (T(9, 3) + .02, 'trailer-whoosh-impact', .34, 0, .6), (T(9, 5), 'storm-wind', .2, 0, .9), (T(9, 8), 'sword-metal', .26, .4, .25), (T(9, 8) + .2, 'sword-armor', .26, -.4, .25),
    (L(10) + .23, 'plank-drop', .4, 0, .3), (L(10) + .25, 'power-bass', .4, 0, .4), (T(10, 3), 'scifi-click', .36, 0, .2),
    (L(11) - .14, 'tr-tunnel', .36, 0, .4), (L(11), 'gear-turn', .3, 0, .8), (L(11) + .3, 'buzz-glitch', .26, .3, .3), (L(11) + .8, 'heartbeat', .36, 0, .6),
    (L(12) - .05, 'suspense-hit', .5, 0, .7), (L(12) + .1, 'charge-hum', .24, 0, .8), (L(13) - .03, 'tr-windy', .34, -.4, .3), (L(13) + .2, 'elec-typing', .24, 0, .8), (T(13, 3), 'tech-alert', .36, 0, .6), (T(13, 3) + .02, 'metal-plate', .4, 0, .3),
    (L(14) - .05, 'fire-swoosh', .4, .3, .35), (L(14) + .3, 'air-woosh', .3, -.3, .3),
    (L(15) - .03, 'lens-shutter', .34, 0, .2), (L(15) + .4, 'intense-hum', .26, 0, 1.4), (T(15, 6) - .02, 'metal-explosion', .54, 0, .8), (T(15, 6), 'thunder', .3, 0, .7),
    (L(16) - .08, 'light-sweep', .4, 0, .5), (L(16) + .02, 'mystery-drum', .46, 0, .5),
    (L(17) - .1, 'tr-vacuum', .36, 0, .3), (L(17) + .68, 'glass-hit', .42, 0, .3), (L(17) + .7, 'reverse-impact', .4, 0, .4), (L(17) + .72, 'sparkle-whoosh', .34, 0, .5),
    (T(18, 1) - .03, 'static-whoosh', .3, 0, .3), (T(18, 1) + .1, 'plasma-up', .3, -.3, .4), (T(18, 3), 'power-up', .32, .3, .4), (T(18, 6), 'shockwave', .46, 0, .5), (T(18, 6) + .02, 'rocks', .24, 0, .3),
    (L(19) - .03, 'glitch-small', .3, 0, .25), (T(19, 2) + .01, 'metal-woosh', .4, 0, .4), (T(19, 4), 'phone-typing', .22, 0, .6), (T(19, 7), 'spell-whoosh', .3, 0, .4),
    (L(20) - .02, 'lightning', .4, 0, .7), (L(20), 'bomb-drop', .4, 0, .3), (L(20) + .02, 'shutter', .4, 0, .15), (L(20) + .4, 'rocket-whoosh', .34, .3, .6), (L(20) + .7, 'fast-paging', .34, -.3, .7),
    (L(21) - .1, 'wind-swoosh', .34, 0, .35), (L(21) + .05, 'energy-flow', .22, 0, .7),
    (L(22) - .02, 'shutter-digital', .3, 0, .15), (T(22, 2) + .01, 'tape', .3, 0, .2), (T(22, 3), 'glass-metal', .32, .3, .25),
    (L(23) - .1, 'sweep-short', .34, 0, .3), (T(23, 1), 'slow-typing', .32, 0, .3), (T(23, 4), 'autofocus', .26, 0, .2),
    (L(24) - .05, 'sweep-pass', .32, .4, .3), (L(24) + .1, 'pencil', .18, .4, .6), (T(24, 2), 'shutter-long', .44, 0, .25), (T(24, 3), 'drama-riser', .26, 0, .4), (T(24, 4) + .02, 'blow', .36, 0, .3),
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
