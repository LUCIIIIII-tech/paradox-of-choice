# Records Short 005 at normal speaking speed. Guy narrates. Lines with a fixed time land exactly on the countdown.
# Each line is split into phrases with a natural pause, and timeline.json keeps exact word timings.
import asyncio, json, re, subprocess, wave
import edge_tts
import numpy as np

V = {'N': ('en-US-GuyNeural', -6, 6), 'NICO': ('en-US-AnaNeural', 14, 8), 'SIS': ('en-GB-MaisieNeural', 6, 8), 'BEANS': ('en-US-MichelleNeural', -24, 34)}
# (speaker, text, fixed start time or None)
L = [('N', "What if you had 60 seconds before Roblox died forever?", .06),
     ('N', "Every game just got the same message!", None),
     ('NICO', "Wait. ALL of Roblox?!", None),
     ('N', "You can only save one thing!", None),
     ('N', "Fifty!", 10.0),
     ('N', "Your million Robux chest is across the map!", None),
     ('NICO', "It's mine! I'm coming!", None),
     ('N', "The obby crumbles behind you!", None),
     ('N', "The tycoon blows up!", None),
     ('N', "Forty!", 20.0),
     ('N', "The sky starts deleting!", None),
     ('N', "Whole servers fall into nothing!", None),
     ('NICO', "Sorry! Coming through!", None),
     ('N', "You are so close!", None),
     ('N', "Jump!", 28.15),
     ('N', "Thirty!", 30.0),
     ('N', "Twenty?!", 30.72),
     ('NICO', "Hey! Who took ten seconds?!", None),
     ('SIS', "I sold them. For five Robux.", None),
     ('N', "The chest!", None),
     ('NICO', "Rich forever!", None),
     ('BEANS', "I never had a friend.", None),
     ('N', "Ten!", 40.0),
     ('N', "A noob! Alone on the last block!", None),
     ('N', "Robux or the noob?!", None),
     ('NICO', "I'm gonna regret this!", None),
     ('N', "Three!", 47.0),
     ('N', "Two!", 48.0),
     ('N', "One!", 49.0),
     ('N', "Zero.", 50.0),
     ('N', "It was just an update!", 50.95),
     ('N', "Save your stuff? Deleted! Save a friend? You keep everything!", None),
     ('BEANS', "So, can I have half?", None),
     ('N', "What would you save?", None),
     ('N', "Next update in 60 seconds!", None)]
COUNT = {'Fifty!', 'Forty!', 'Thirty!', 'Twenty?!', 'Ten!', 'Three!', 'Two!', 'One!'}


def phrases(t):
    return [p.strip() for p in re.findall(r"[^.!?]+[.!?]+", t)] or [t]


async def synth(p, who, n, line):
    v, r, h = V[who]
    if line in COUNT:
        r, h = r + 12, h + 8
    elif line == 'Zero.':
        r, h = r - 6, h - 14
    elif who == 'N' and '!' in p:
        h += 4
    elif who == 'NICO' and '!' in p:
        h += 6
    c = edge_tts.Communicate(p, v, rate=f'{r:+d}%', pitch=f'{h:+d}Hz', boundary='WordBoundary')
    w = []
    with open(n, 'wb') as f:
        async for ch in c.stream():
            if ch['type'] == 'audio':
                f.write(ch['data'])
            elif ch['type'] == 'WordBoundary':
                w.append([ch['text'], ch['offset'] / 1e7, (ch['offset'] + ch['duration']) / 1e7])
    return w


async def main():
    T, pos = [], 0.0
    for i, (who, t, at) in enumerate(L):
        if at is not None:
            if pos > at + .01:
                print(f'  LATE line {i} by {pos - at:.2f}s')
            pos = max(pos, at)
        else:
            pos += .1
        start, words, cuts = pos, [], []
        for k, p in enumerate(phrases(t)):
            n = f'voice/p{i:02d}_{k}.mp3'
            w = await synth(p, who, n, t)
            a = max(0, w[0][1] - .02)
            b = w[-1][2] + .06
            cuts.append((n, a, b))
            words += [[x, round(pos + y - a, 3), round(pos + z - a, 3)] for x, y, z in w]
            pos += (b - a) + .1
        pos -= .1
        parts = []
        for k, (n, a, b) in enumerate(cuts):
            raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', n, '-af', 'aresample=48000:resampler=soxr:precision=28', '-f', 'f32le', '-ac', '1', '-'], stdout=subprocess.PIPE, check=True).stdout
            x = np.frombuffer(raw, '<f4')
            parts.append(x[int(a * 48000):int(b * 48000)])
            if k < len(cuts) - 1:
                parts.append(np.zeros(int(.1 * 48000), '<f4'))
        y = np.concatenate(parts)
        with wave.open(f'voice/{i:02d}.wav', 'wb') as o:
            o.setnchannels(1)
            o.setsampwidth(2)
            o.setframerate(48000)
            o.writeframes((np.clip(y, -1, 1) * 32767).astype('<i2').tobytes())
        T.append(dict(i=i, who=who, text=t, start=round(start, 3), end=round(pos, 3), words=words))
    json.dump(T, open('timeline.json', 'w'), indent=0)
    for l in T:
        print(l['i'], l['who'], l['start'], l['end'], ' '.join(f"{k}:{x[0]}" for k, x in enumerate(l['words'])))
    for who in V:
        ls = [l for l in T if l['who'] == who and l['text'] not in COUNT and l['text'] != 'Zero.']
        n, s = sum(len(l['words']) for l in ls), sum(l['end'] - l['start'] for l in ls)
        print(who, n, 'words', round(s, 1), 's', round(n / s * 60), 'wpm')
    print('total words', sum(len(l['words']) for l in T), 'end', T[-1]['end'])


asyncio.run(main())
