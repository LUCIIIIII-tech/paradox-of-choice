# Five-second narrator samples for Short 005 at normal speaking speed.
# Each voice gets the rate that lands the hook near 3.5 seconds, so the voices can be compared fairly.
import asyncio, subprocess
import edge_tts
import numpy as np

R = 48000
VOICES = [('a-andrew', 'en-US-AndrewNeural', 10), ('b-guy', 'en-US-GuyNeural', 6), ('c-roger', 'en-US-RogerNeural', 6), ('d-christopher', 'en-US-ChristopherNeural', -6)]
HOOK, COUNT, RUN = 'What if you had 60 seconds before Roblox died forever?', 'Fifty-nine!', 'Run!'
WORDS = 13
TARGET = 3.5
CHAIN = ('highpass=f=85,equalizer=f=220:t=q:w=1:g=-1.5,equalizer=f=3000:t=q:w=1.2:g=3.5,equalizer=f=6800:t=q:w=2:g=-2,'
         'highshelf=f=9000:g=2.5,acompressor=threshold=-24dB:ratio=4:attack=5:release=80:makeup=5,'
         'loudnorm=I=-16:TP=-1.5:LRA=9:linear=false,aresample=48000:resampler=soxr:precision=28')


async def synth(text, voice, rate, pitch, path):
    c = edge_tts.Communicate(text, voice, rate=f'{rate:+d}%', pitch=f'{pitch:+d}Hz', boundary='WordBoundary')
    w = []
    with open(path, 'wb') as f:
        async for ch in c.stream():
            if ch['type'] == 'audio':
                f.write(ch['data'])
            elif ch['type'] == 'WordBoundary':
                w.append((ch['offset'] / 1e7, (ch['offset'] + ch['duration']) / 1e7))
    return w


def cut(path, w):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-af', 'aresample=48000:resampler=soxr:precision=28', '-f', 'f32le', '-ac', '1', '-'], stdout=subprocess.PIPE, check=True).stdout
    x = np.frombuffer(raw, '<f4')
    a, b = max(0, w[0][0] - .02), w[-1][1] + .07
    x = x[int(a * R):int(b * R)]
    # Word timings can run long on short shouts, so trim to where the sound really stops.
    on = np.flatnonzero(np.abs(x) > .03 * np.max(np.abs(x)))
    return x[max(0, on[0] - int(.02 * R)):on[-1] + int(.05 * R)]


async def main():
    for name, voice, pitch in VOICES:
        w = await synth(HOOK, voice, 0, pitch, 'tmp.mp3')
        rate = round((w[-1][1] - w[0][0]) / TARGET * 100 - 100)
        rate = max(-14, min(14, rate))
        hook = cut('tmp.mp3', await synth(HOOK, voice, rate, pitch, 'tmp.mp3'))
        count = cut('tmp.mp3', await synth(COUNT, voice, rate + 12, pitch + 8, 'tmp.mp3'))
        run = cut('tmp.mp3', await synth(RUN, voice, rate + 12, pitch + 16, 'tmp.mp3'))
        gap = lambda s: np.zeros(int(s * R), '<f4')
        x = np.concatenate([gap(.05), hook, gap(.14), count, gap(.1), run])
        speech = len(x) / R - .05
        x = np.concatenate([x, gap(max(.05, 5.0 - len(x) / R))])
        x.astype('<f4').tofile('tmp.raw')
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', 'tmp.raw', '-af', CHAIN, '-ar', str(R), '-ac', '2', '-b:a', '256k', f'{name}.mp3'], check=True)
        print(name, f'rate {rate:+d}%', f'pitch {pitch:+d}Hz', f'hook {len(hook) / R:.2f}s', f'speech {speech:.2f}s', f'{WORDS / speech * 60:.0f} wpm')


asyncio.run(main())
