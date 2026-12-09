# Clean 48 kHz stereo mix: real recorded SFX, ducked music, voice always on top. Every sound is used once.
import json, os, subprocess, tempfile
import numpy as np

R, END = 48000, 49.6
N = int(R * END)
KIT = os.path.expanduser('~/.claude/skills/ai-update-styles/kit')
TL = json.load(open('timeline.json'))


def load(path, ch=2):
    out = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-af', 'aresample=48000:resampler=soxr:precision=28', '-f', 'f32le', '-ac', str(ch), '-'], stdout=subprocess.PIPE, check=True).stdout
    return np.frombuffer(out, '<f4').reshape(-1, ch).astype(np.float64)


def voice(i):
    # Clean each line: no rumble, gentle presence and air, soft de-ess, then level control.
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

k = int(.12 * R)
env = np.convolve(speech, np.ones(k) / k, 'same')
env = np.convolve(np.clip(env * 3, 0, 1), np.ones(k) / k, 'same')

m = load(f'{KIT}/music/trap-electro.mp3')
start = int(8 * R)
m = m[start:start + N]
if len(m) < N:
    m = np.pad(m, ((0, N - len(m)), (0, 0)))
m = m / max(1e-6, np.sqrt(np.mean(m ** 2))) * .075
t = np.arange(N) / R
g = 1 - .62 * env
for a, b, d in ((36.95, 41.4, .22),):
    w = np.clip((t - a) / .25, 0, 1) * np.clip((b - t) / .3, 0, 1)
    g *= 1 - (1 - d) * w
g[-int(.05 * R):] *= np.linspace(1, .6, int(.05 * R))
M = m * g[:, None]

S = np.zeros((N, 2))
CUES = [
    (0.02, 'mk-intro-impact', .5, 0), (1.70, 'mk-glitch-small', .38, 0), (1.78, 'mk-hard-pop', .28, -.4), (2.2, 'mk-bubble-pop', .24, .4), (2.7, 'mk-bubble-click', .22, -.3),
    (3.5, 'mk-click-error', .28, .3), (4.05, 'mk-tr-fast', .42, -.6), (4.37, 'mk-spin-whoosh', .4, 0), (4.55, 'mk-big-impact', .5, 0), (4.6, 'mk-sparkle-poof', .3, 0),
    (6.3, 'mk-swipe-zoom', .36, 0), (7.95, 'mk-msg-pop', .32, .2), (8.75, 'mk-sparkle-whoosh', .4, 0), (9.04, 'mk-zoom-impact', .42, 0),
    (10.2, 'mk-shutter-hard', .3, 0), (10.42, 'mk-open-impact', .46, 0), (12.08, 'mk-tr-swoosh', .4, .4), (12.3, 'mk-jet-whoosh', .3, 0), (13.14, 'mk-wind-swoosh', .34, .6),
    (14.36, 'mk-lens-shutter', .3, 0), (14.98, 'mk-bass-hit', .5, 0), (15.02, 'mk-teleport', .36, 0), (15.25, 'mk-paper-slide', .36, 0), (15.42, 'mk-success', .34, 0),
    (16.78, 'mk-pop-whoosh', .3, -.4), (17.44, 'mk-shutter-digital', .28, 0), (17.68, 'mk-logo-impact', .46, 0), (19.36, 'mk-tr-windy', .38, -.4), (19.62, 'mk-sword-armor', .34, 0),
    (20.2, 'mk-sword-metal', .36, -.2), (20.56, 'mk-air-woosh', .34, .3), (21.27, 'mk-metal-plate', .55, 0), (21.3, 'mk-power-bass', .4, 0), (21.42, 'mk-space-whizz', .36, -.5),
    (22.0, 'mk-sparkle-sweep', .3, -.3), (22.34, 'mk-electro-hit', .46, 0), (23.42, 'mk-tr-cine-fast', .38, .4), (23.65, 'mk-rocket-rumble', .24, 0), (24.92, 'mk-reverse-impact', .3, 0),
    (25.0, 'mk-metal-woosh', .34, 0), (26.22, 'mk-swirl', .32, 0), (26.42, 'mk-light-sweep', .34, 0), (27.0, 'mk-energy-flow', .24, 0), (27.9, 'mk-tr-swoosh', 0, 0),
    (28.46, 'mk-plank-drop', .32, 0), (29.9, 'mk-tr-vacuum', .34, -.5), (31.1, 'mk-mouse-click', .46, .2), (31.12, 'mk-scifi-confirm', .28, 0), (31.42, 'mk-plasma-up', 0, 0),
    (31.42, 'mk-bubble-pop', 0, 0), (32.08, 'mk-shutter-long', .28, 0), (32.34, 'mk-suspense-hit', .48, 0), (33.26, 'mk-tr-tunnel', .36, 0), (33.5, 'mk-charge-hum', .28, 0),
    (34.56, 'mk-meteor', .32, 0), (34.87, 'mk-metal-explosion', .5, 0), (35.52, 'mk-click-error', 0, 0), (35.52, 'mk-scifi-click', .32, .4), (36.02, 'mk-power-up', .28, -.4),
    (36.8, 'mk-trailer-whoosh-impact', .32, 0), (37.1, 'mk-heartbeat', .38, 0), (38.3, 'mk-mystery-drum', .32, 0), (39.38, 'mk-metal-lock', .3, 0), (39.5, 'mk-space-impact', .48, 0),
    (40.42, 'mk-lens-af', .34, 0), (41.28, 'mk-text-glitch', .38, 0), (42.6, 'mk-paper-flick', .34, 0), (42.78, 'mk-machine-on', .3, 0), (43.56, 'mk-synth-riser', .24, 0),
    (44.6, 'mk-fire-swoosh', .34, -.4), (45.45, 'mk-phone-typing', .3, 0), (46.32, 'mk-scifi-expand', .3, 0), (47.12, 'mk-spell-whoosh', .34, 0), (47.9, 'mk-sparkle-whoosh', 0, 0),
    (48.5, 'mk-drama-riser', .26, 0), (49.24, 'mk-zoom-impact', 0, 0), (49.24, 'mk-water-spell', .36, 0),
]
seen = set()
for at, name, vol, pan in CUES:
    if vol <= 0:
        continue
    assert name not in seen, name
    seen.add(name)
    fn = name if name.endswith('.wav') else name + '.wav'
    x = load(f'{KIT}/sfx/{fn}')
    pk = np.max(np.abs(x))
    if pk > 0:
        x = x / pk
    i = int(at * R)
    n = min(len(x), N - i)
    if n <= 0:
        continue
    x = x[:n].copy()
    if len(x) > int(.05 * R):
        f = int(.04 * R)
        x[-f:] *= np.linspace(1, 0, f)[:, None]
    near = float(env[i:i + n].mean())
    v = vol * (1 - .45 * min(1, near))
    L, Rr = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    S[i:i + n, 0] += x[:, 0] * v * L * 1.414
    S[i:i + n, 1] += x[:, 1] * v * Rr * 1.414
S *= (1 - .4 * env)[:, None]

mix = M + S + V[:, None]
pk = np.max(np.abs(mix))
print('pre peak', round(float(pk), 3), 'cues', len(seen))
mix = mix / max(pk, 1e-6) * .7
tmp = 'mix_raw.wav'
import wave
w = wave.open(tmp, 'wb')
w.setnchannels(2)
w.setsampwidth(3)
w.setframerate(R)
d = np.clip(mix, -1, 1)
b = (d * 8388607).astype('<i4').view('u1').reshape(-1, 4)[:, :3].tobytes()
w.writeframes(b)
w.close()
subprocess.check_call(['ffmpeg', '-y', '-v', 'error', '-i', tmp, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=9:linear=false,aresample=48000:resampler=soxr:precision=28', '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s24le', 'mix.wav'])
print('done')
