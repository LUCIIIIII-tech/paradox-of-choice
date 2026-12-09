# Hyper-energetic free voice demo: every phrase gets its own speed and pitch, gaps are cut tight,
# then it is compressed hard and sat on a loud music bed with real impact sounds.
import asyncio, os, subprocess, edge_tts
import numpy as np
R = 48000
KIT = os.path.expanduser('~/.claude/skills/ai-update-styles/kit')
NV = {'A': 'en-US-AndrewNeural', 'B': 'en-US-EricNeural', 'C': 'en-US-BrianNeural'}
HERO, BOSS = ('en-US-AnaNeural', '+22%', '+10Hz'), ('en-US-ChristopherNeural', '+6%', '-18Hz')
def script(n):
    v = NV[n]
    return [(v, 'What if', '+30%', '+12Hz', 'tr-fast'), (v, 'the floor', '+40%', '+18Hz', None), (v, 'DISAPPEARED?!', '+46%', '+30Hz', 'big-impact'),
            (v, 'You have', '+42%', '+14Hz', None), (v, 'SIXTY SECONDS!', '+46%', '+28Hz', 'tech-alert'), (HERO[0], 'No no no no NO!', HERO[1], HERO[2], 'spin-whoosh'),
            (v, 'RUN!', '+40%', '+34Hz', 'zoom-impact'), (BOSS[0], 'You cannot escape.', BOSS[1], BOSS[2], 'suspense-hit'), (v, 'Oh, this is BAD!', '+46%', '+26Hz', 'hard-pop')]
def load(p, ch=2):
    o = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-af', 'aresample=48000:resampler=soxr', '-f', 'f32le', '-ac', str(ch), '-'], stdout=subprocess.PIPE, check=True).stdout
    return np.frombuffer(o, '<f4').reshape(-1, ch).astype(np.float64)
async def make(n):
    parts = []
    for i, (v, t, r, p, s) in enumerate(script(n)):
        f = f'tmp{i}.mp3'
        await edge_tts.Communicate(t, v, rate=r, pitch=p).save(f)
        o = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-af', 'silenceremove=start_periods=1:start_threshold=-40dB,areverse,silenceremove=start_periods=1:start_threshold=-40dB,areverse,highpass=f=90,equalizer=f=3000:t=q:w=1.2:g=4,highshelf=f=8000:g=3,acompressor=threshold=-24dB:ratio=5:attack=4:release=70:makeup=6,aresample=48000:resampler=soxr', '-f', 'f32le', '-ac', '1', '-'], stdout=subprocess.PIPE, check=True).stdout
        x = np.frombuffer(o, '<f4').astype(np.float64)
        parts.append((x / max(1e-6, np.sqrt(np.mean(x ** 2))) * .2, s))
        os.remove(f)
    N = int(R * (sum(len(x) for x, _ in parts) / R + .07 * len(parts) + 1.2))
    V = np.zeros(N); S = np.zeros((N, 2)); pos = int(.25 * R)
    for x, s in parts:
        V[pos:pos + len(x)] += x
        if s:
            y = load(f'{KIT}/sfx/mk-{s}.wav'); y = y / np.max(np.abs(y)) * .38; y = y[:min(len(y), int(.7 * R), N - pos)]
            S[pos:pos + len(y)] += y
        pos += len(x) + int(.07 * R)
    m = load(f'{KIT}/music/daredevil.mp3')[50 * R:50 * R + N]
    m = m / np.sqrt(np.mean(m ** 2)) * .1
    mix = m + S + V[:, None]
    mix = mix / np.max(np.abs(mix)) * .7
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f64le', '-ar', '48000', '-ac', '2', '-i', '-', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=7', '-ar', '48000', '-b:a', '256k', f'hype-{n}.mp3'], input=mix.astype('<f8').tobytes(), check=True)
async def main():
    for n in 'ABC':
        await make(n)
asyncio.run(main())
