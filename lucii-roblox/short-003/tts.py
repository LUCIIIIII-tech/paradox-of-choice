# Records every line, then writes timeline.json with exact start times and word timings.
import asyncio, json, edge_tts
N = ('en-US-BrianNeural', '+24%', '+4Hz')
G = ('en-GB-SoniaNeural', '+4%', '-8Hz')
B = ('en-US-ChristopherNeural', '+8%', '-16Hz')
L = [(N, "What if the CEO of Roblox gave you a billion Robux before you found out why?", .08),
     (N, "A gold limo crashes through your wall.", .1),
     (B, "A billion Robux. Spend it all in 24 hours.", .15),
     (N, "And if you don't?", .1),
     (B, "You lose your account. Forever.", .1),
     (N, "Hour one. You buy every hat in the game.", .2),
     (N, "Hour six. A castle. A dragon. A bigger dragon.", .1),
     (N, "Hour twelve. Suddenly you have four thousand best friends.", .1),
     (N, "Subscribe, and you're friend four thousand and one.", .1),
     (N, "Hour twenty. You still have 900 million left.", .1),
     (N, "So you buy the whole server. Everybody gets a gold car.", .1),
     (N, "One minute left. One Robux left. Nothing costs one.", .15),
     (N, "Then a tiny stand appears.", .1),
     (G, "One cookie. One Robux.", .1),
     (N, "Zero! You did it!", .15),
     (N, "Then you read the receipt. Every hat. Every dragon.", .1),
     (N, "Sold by the same seller.", .15),
     (N, "The CEO takes off the mask.", .2),
     (G, "Oh, sweetie. I made this game.", .25),
     (G, "And every Robux came back to me.", .1),
     (N, "All you have left is a cookie.", .1),
     (N, "Comment rich if you'd take the deal.", .3),
     (G, "Same time tomorrow?", .15)]
WHO = {id(N): 'N', id(G): 'G', id(B): 'B'}


async def one(i, v, t):
    c = edge_tts.Communicate(t, v[0], rate=v[1], pitch=v[2], boundary='WordBoundary')
    w = []
    with open(f'voice/{i:02d}.mp3', 'wb') as f:
        async for ch in c.stream():
            if ch['type'] == 'audio':
                f.write(ch['data'])
            elif ch['type'] == 'WordBoundary':
                w.append([ch['text'], ch['offset'] / 1e7, (ch['offset'] + ch['duration']) / 1e7])
    return w


async def main():
    T, pos = [], 0.0
    for i, (v, t, g) in enumerate(L):
        w = await one(i, v, t)
        pos += g
        end = w[-1][2]
        T.append(dict(i=i, who=WHO[id(v)], text=t, start=round(pos, 3), end=round(pos + end, 3), words=[[a, round(pos + b, 3), round(pos + c, 3)] for a, b, c in w]))
        pos += end + .03
    json.dump(T, open('timeline.json', 'w'), indent=0)
    for l in T:
        print(l['i'], l['who'], l['start'], l['end'], ' '.join(f"{k}:{x[0]}" for k, x in enumerate(l['words'])))


asyncio.run(main())
