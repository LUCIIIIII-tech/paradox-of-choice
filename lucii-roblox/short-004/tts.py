# Records Short 004. Each line is split into phrases, and every phrase gets its own speed and pitch.
# Audio is cut tight to the words, and timeline.json keeps exact word timings.
import asyncio, json, re, subprocess, edge_tts
V = {'N': ('en-US-AndrewNeural', 40, 14), 'NICO': ('en-US-AnaNeural', 20, 8), 'SIS': ('en-GB-MaisieNeural', 14, 8), 'TOAST': ('en-US-EricNeural', 24, 10), 'HACK': ('en-US-ChristopherNeural', 4, -18)}
L = [('N', "What if your sister sold your Roblox account for 5 Robux before you found out why?", .06),
     ('N', "Day one!", .08),
     ('NICO', "Where's my account?! I was level 500!", .06),
     ('SIS', "I sold it. For five Robux.", .08),
     ('NICO', "FIVE?!", .06),
     ('N', "Now it belongs to ToastLord99!", .06),
     ('TOAST', "Thanks for the free pets, loser!", .08),
     ('N', "Day two! He sells it for a hundred!", .08),
     ('N', "Day three! A thousand!", .08),
     ('N', "Day four! A MILLION! The whole server is fighting over it!", .06),
     ('N', "Subscribe to bid one Robux!", .08),
     ('N', "Day five! You finally find the buyer!", .06),
     ('HACK', "It's mine now.", .08),
     ('N', "A hacker! With ten thousand stolen accounts!", .06),
     ('NICO', "Give it back!", .06),
     ('HACK', "Too late. Your account is gone. Forever.", .1),
     ('SIS', "Is it?", .1),
     ('N', "Every buyer pulls off a disguise!", .06),
     ('N', "ToastLord! The bidders! All of them! Your sister!", .06),
     ('SIS', "It was bait. He only steals expensive accounts.", .06),
     ('N', "BANNED! All ten thousand accounts go home!", .08),
     ('NICO', "You saved my account?!", .06),
     ('SIS', "Yep. That's five Robux.", .12),
     ('N', "Comment five if you'd pay her!", .1),
     ('SIS', "Also, I sold your bed.", .1)]
WHO = list(V)


def phrases(t):
    return [p.strip() for p in re.findall(r"[^.!?]+[.!?]+", t)] or [t]


async def synth(p, who, n):
    v, r, h = V[who]
    hot = who == 'N' and ('!' in p)
    caps = re.search(r"\b[A-Z]{3,}\b", p)
    r2, h2 = r + (6 if hot else 0), h + (14 if caps else 8 if hot else 0)
    c = edge_tts.Communicate(p, v, rate=f'{r2:+d}%', pitch=f'{h2:+d}Hz', boundary='WordBoundary')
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
    for i, (who, t, g) in enumerate(L):
        pos += g
        start, words, cuts = pos, [], []
        for k, p in enumerate(phrases(t)):
            n = f'voice/p{i:02d}_{k}.mp3'
            w = await synth(p, who, n)
            a = max(0, w[0][1] - .02)
            b = w[-1][2] + .07
            cuts.append((n, a, b))
            words += [[x, round(pos + y - a, 3), round(pos + z - a, 3)] for x, y, z in w]
            pos += (b - a) + .02
        lst = ''.join(f"file '{n.split('/')[1]}'\ninpoint {a:.3f}\noutpoint {b:.3f}\n" for n, a, b in cuts)
        open(f'voice/l{i:02d}.txt', 'w').write(lst)
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', f'voice/l{i:02d}.txt', '-ar', '48000', '-ac', '1', f'voice/{i:02d}.wav'], check=True)
        T.append(dict(i=i, who=who, text=t, start=round(start, 3), end=round(pos, 3), words=words))
    json.dump(T, open('timeline.json', 'w'), indent=0)
    for l in T:
        print(l['i'], l['who'], l['start'], l['end'], ' '.join(f"{k}:{x[0]}" for k, x in enumerate(l['words'])))


asyncio.run(main())
