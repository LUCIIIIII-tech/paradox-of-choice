# Narrator via edge-tts (free, online): en-US voice, one MP3 + word boundaries per line.
import asyncio, json, os, sys
import edge_tts

H = os.path.dirname(os.path.abspath(__file__))
TEXT = "If your dog ever wakes you up at three in the morning, and drops your car keys on your bed, do not drive."
VOICE, RATE, PITCH = (sys.argv[1:] + ['en-US-AndrewNeural', '+6%', '+0Hz'][len(sys.argv) - 1:])[:3]


async def main():
    os.makedirs(f'{H}/out/v2', exist_ok=True)
    c = edge_tts.Communicate(TEXT, VOICE, rate=RATE, pitch=PITCH, boundary='WordBoundary')
    words, n = [], 0
    with open(f'{H}/out/v2/h1.mp3', 'wb') as f:
        async for ch in c.stream():
            if ch['type'] == 'audio':
                f.write(ch['data']); n += len(ch['data'])
            elif ch['type'] == 'WordBoundary':
                words.append([ch['text'], ch['offset'] / 1e7, (ch['offset'] + ch['duration']) / 1e7])
    json.dump(words, open(f'{H}/out/v2/bounds.json', 'w'))
    print(VOICE, n, 'bytes', len(words), 'words')
    print(words[-12:])


asyncio.run(main())
