# Records every line, then writes timeline.json with exact start times and word timings.
# Mom's line gets a real audio stutter on "ready", so her voice lags with the story.
import asyncio, json, subprocess, edge_tts
N = ('en-US-BrianNeural', '+18%', '+4Hz')
G = ('en-GB-SoniaNeural', '-4%', '-8Hz')
M = ('en-US-JennyNeural', '+10%', '+2Hz')
L = [(N, "What if your lag escaped Roblox before you found out why?", .08),
     (N, "You're one jump from beating level 999.", .12),
     (N, "You press jump.", .1),
     (N, "Nothing.", .3),
     (N, "Lag. You fall all the way back to level one.", .3),
     (N, "Then the lag climbs out of your screen.", .15),
     (M, "Dinner's ready!", .15),
     (N, "Your mom is buffering.", .1),
     (N, "Your dog runs for the door and rubberbands back.", .1),
     (N, "Outside, the bus teleports. The birds just stop.", .12),
     (N, "And your ping keeps climbing. At 999, you disconnect from real life.", .12),
     (N, "Subscribe, and it drops by one.", .12),
     (N, "You chase the lag through the house. Your own legs start skipping frames.", .15),
     (N, "It all leads to one thing in the kitchen.", .12),
     (G, "Oh, sweetie. I never clear my cookies.", .3),
     (N, "Ten billion browser cookies. Every one is eating your internet.", .15),
     (N, "Everyone knows the fix.", .12),
     (N, "Clear the cookies.", .1),
     (N, "Nine hundred. Five hundred. Fifty. One.", .25),
     (N, "One ping. Back to the last jump. You press jump.", .3),
     (N, "You win!", .25),
     (N, "Comment lag if it ever robbed you.", .5),
     (G, "Who wants more cookies?", .2)]
WHO = {id(N): 'N', id(G): 'G', id(M): 'M'}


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
        extra = .54 if v is M else 0
        T.append(dict(i=i, who=WHO[id(v)], text=t, start=round(pos, 3), end=round(pos + end + extra, 3), words=[[a, round(pos + b, 3), round(pos + c, 3)] for a, b, c in w]))
        pos += end + extra + .03
    json.dump(T, open('timeline.json', 'w'), indent=0)
    for l in T:
        print(l['i'], l['who'], l['start'], l['end'], l['text'][:60])


asyncio.run(main())
