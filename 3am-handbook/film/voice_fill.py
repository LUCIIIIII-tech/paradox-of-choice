# Fetch any missing narration lines: parallel, with a timeout, so one stalled request cannot hold the rest.
import asyncio, json, os, random
import edge_tts
H = os.path.dirname(os.path.abspath(__file__)); V = f'{H}/voices'
src = open(f'{H}/voice.py', encoding='utf-8').read()
g = {}; exec(src[src.index('L = ['):src.index('async def one')], g); L = g['L']
VOICE, RATE = 'en-US-AndrewNeural', '-4%'

async def fetch(id_, say):
    c = edge_tts.Communicate(say, VOICE, rate=RATE, boundary='WordBoundary')
    w, buf = [], b''
    async for ch in c.stream():
        if ch['type'] == 'audio': buf += ch['data']
        elif ch['type'] == 'WordBoundary': w.append([ch['text'], ch['offset'] / 1e7, (ch['offset'] + ch['duration']) / 1e7])
    if len(buf) < 1000: raise RuntimeError('short')
    open(f'{V}/{id_}.mp3', 'wb').write(buf); json.dump({'say': say + RATE, 'w': w}, open(f'{V}/{id_}.json', 'w'))

def missing():
    out = []
    for a, b, c, d, e in L:
        p, j = f'{V}/{a}.mp3', f'{V}/{a}.json'
        if not (os.path.exists(p) and os.path.exists(j) and os.path.getsize(p) > 1000): out.append((a, d or c))
    return out

async def main():
    sem = asyncio.Semaphore(4)
    async def one(a, s):
        async with sem:
            try:
                await asyncio.wait_for(fetch(a, s), 22); print('ok', a, flush=True)
            except Exception as e:
                print('miss', a, type(e).__name__, flush=True)
    for rnd in range(40):
        m = missing()
        if not m: break
        print('round', rnd, 'missing', len(m), flush=True)
        random.shuffle(m)
        await asyncio.gather(*[one(a, s) for a, s in m])
        if missing(): await asyncio.sleep(3)
    print('left', len(missing()), flush=True)
asyncio.run(main())
