# Narrator: every line through edge-tts, then one timeline of word onsets -> timing.json + voice.wav
import asyncio, json, os, re, subprocess, sys, time
import numpy as np, soundfile as sf
import edge_tts

H = os.path.dirname(os.path.abspath(__file__))
V = f'{H}/voices'; os.makedirs(V, exist_ok=True)
VOICE, RATE = 'en-US-AndrewNeural', '-4%'
SR = 48000
# id, chapter, text on screen, [spoken text], gap after (s)
L = [
 ('h1','intro',"If your dog ever wakes you up at three in the morning and drops your car keys on your bed, do not drive.","If your dog ever wakes you up at three in the morning, and drops your car keys on your bed, do not drive.",.5),
 ('h2','intro',"Don't turn on the hallway light."),
 ('h3','intro',"Don't hang the keys back on the hook."),
 ('h4','intro',"And whatever you do, do not get in the car.",None,.8),
 ('h5','intro',"I'm not talking about a dog that wants a walk."),
 ('h6','intro',"I'm talking about a dog that is completely silent."),
 ('h7','intro',"Its tail isn't moving."),
 ('h8','intro',"It's sitting by your bed, keys at your feet, staring at the front door.",None,.5),
 ('h9','intro',"Not at you.",None,.45),
 ('h10','intro',"At the door.",None,.8),
 ('h11','intro',"If it's still staring by the time you count to ten, you need to follow these seven rules.",None,1.0),
 ('r1a','rule1',"Rule number one.",None,.9),
 ('r1b','rule1',"Do not turn on any lights."),
 ('r1c','rule1',"I know you'll want to see.",None,.4),
 ('r1d','rule1',"Don't.",None,.6),
 ('r1e','rule1',"Your dog brought you the keys in the dark for a reason."),
 ('r1f','rule1',"Something outside is watching for a lit window.",None,.5),
 ('r1g','rule1',"Right now, your house looks asleep.",None,.4),
 ('r1h','rule1',"Keep it that way.",None,1.0),
 ('r2a','rule2',"Rule number two.",None,.9),
 ('r2b','rule2',"Pick up the keys, but don't let them make a sound."),
 ('r2c','rule2',"Close your whole hand around them.",None,.5),
 ('r2d','rule2',"Dogs hear things we can't, and whatever is outside hears what dogs hear.",None,.5),
 ('r2e','rule2',"If the keys jingle, your dog will flatten its ears.",None,.5),
 ('r2f','rule2',"That means something heard it, and answered.",None,1.1),
 ('r3a','rule3',"Rule number three.",None,.9),
 ('r3b','rule3',"Follow your dog, not the hallway."),
 ('r3c','rule3',"Your dog will stand up and walk."),
 ('r3d','rule3',"It won't go to the front door."),
 ('r3e','rule3',"It will go somewhere strange.",None,.4),
 ('r3f','rule3',"The laundry room.",None,.3),
 ('r3g','rule3',"The back bedroom.",None,.3),
 ('r3h','rule3',"The bathroom.",None,.4),
 ('r3i','rule3',"Follow it.",None,.4),
 ('r3j','rule3',"Every step it takes is a floorboard that doesn't creak.",None,.4),
 ('r3k','rule3',"If your dog stops, you stop.",None,1.2),
 ('s1','lights',"The headlights in the driveway.",None,1.0),
 ('s2','lights',"Somewhere around now, you'll see light through the blinds.",None,.4),
 ('s3','lights',"Headlights.",None,.5),
 ('s4','lights',"They're coming from your own driveway.",None,.4),
 ('s5','lights',"Your car is parked exactly where you left it.",None,.35),
 ('s6','lights',"The engine is off.",None,.35),
 ('s7','lights',"The keys are in your hand.",None,.6),
 ('s8','lights',"But the headlights are on.",None,1.2),
 ('r4a','rule4',"Rule number four.",None,.9),
 ('r4b','rule4',"Do not look at your car."),
 ('r4c','rule4',"It will flash its lights twice, like it's unlocking.",None,.35),
 ('r4d','rule4',"Like it's ready for you.",None,.6),
 ('r4e','rule4',"The people who looked say the driver's seat wasn't empty.",None,.7),
 ('r4f','rule4',"Keep your eyes on your dog.",None,1.1),
 ('r5a','rule5',"Rule number five.",None,.9),
 ('r5b','rule5',"If your phone shows a doorbell notification, do not open it.",None,.5),
 ('r5c','rule5',"Motion detected at Front Door.",None,.45),
 ('r5d','rule5',"Then a second one.",None,.45),
 ('r5e','rule5',"Someone is at your door.",None,.5),
 ('r5f','rule5',"The thumbnail will be dark.",None,.5),
 ('r5g','rule5',"If you open it, the camera will show you, standing on your porch, holding your keys.",None,.7),
 ('r5h','rule5',"You are not on your porch.",None,.5),
 ('r5i','rule5',"Not yet.",None,1.2),
 ('r6a','rule6',"Rule number six.",None,.9),
 ('r6b','rule6',"Hide the keys where your dog shows you."),
 ('r6c','rule6',"Eventually, your dog will sit and stare at one spot.",None,.4),
 ('r6d','rule6',"A drawer.",None,.3),
 ('r6e','rule6',"A shoe.",None,.3),
 ('r6f','rule6',"The gap under the dryer.",None,.45),
 ('r6g','rule6',"Put the keys there.",None,.4),
 ('r6h','rule6',"Then lie down on the floor next to your dog and stay there.",None,.5),
 ('r6i','rule6',"Your dog will not fall asleep until it's safe.",None,1.3),
 ('r7a','rule7',"Rule number seven.",None,.9),
 ('r7b','rule7',"In the morning, do not drive to work."),
 ('r7c','rule7',"When the sun comes up, everything will look normal.",None,.4),
 ('r7d','rule7',"Your car will be locked.",None,.3),
 ('r7e','rule7',"The headlights will be off.",None,.4),
 ('r7f','rule7',"Take the bus.",None,.25),
 ('r7g','rule7',"Call a ride.",None,.25),
 ('r7h','rule7',"Walk.",None,.5),
 ('r7i','rule7',"Because when you finally check the dashboard, it will show forty-three more miles than last night.",None,2.2),
 ('v1','reveal',"What the doorbell camera showed.",None,1.0),
 ('v2','reveal',"Cam one, front door.",None,.5),
 ('v3','reveal',"Three-oh-seven AM.","Three oh seven, A M.",.45),
 ('v4','reveal',"Your car pulls out of the driveway with its headlights off.",None,.7),
 ('v5','reveal',"Four-fifty-two AM.","Four fifty two, A M.",.45),
 ('v6','reveal',"It pulls back in.",None,.5),
 ('v7','reveal',"The driver's door opens.",None,.6),
 ('v8','reveal',"Someone walks up to your front door, holding a set of keys that look exactly like yours.",None,.6),
 ('v9','reveal',"And tries them in the lock.",None,1.1),
 ('v10','reveal',"They don't fit.",None,1.6),
 ('v11','reveal',"Because your dog hid the real ones.",None,1.2),
 ('o1','reveal',"So if your dog ever brings you your car keys at 3AM… thank it.","So if your dog ever brings you your car keys at three A M... thank it.",.55),
 ('o2','reveal',"Then don't drive.",None,.6),
]
L = [(l + (None, .32))[:5] if len(l) < 5 else l for l in L]
L = [(a, b, c, d, .32 if e is None else e) for a, b, c, d, e in L]


async def one(id_, say):
    mp3, js = f'{V}/{id_}.mp3', f'{V}/{id_}.json'
    if os.path.exists(mp3) and os.path.exists(js) and os.path.getsize(mp3) > 1000 and json.load(open(js)).get('say') == say + RATE:
        return
    for k in range(14):
        try:
            c = edge_tts.Communicate(say, VOICE, rate=(RATE if k < 3 else ('-3%', '-5%', '-2%', '-6%', '-4%')[k % 5]), boundary='WordBoundary')
            w, buf = [], b''
            async for ch in c.stream():
                if ch['type'] == 'audio': buf += ch['data']
                elif ch['type'] == 'WordBoundary': w.append([ch['text'], ch['offset'] / 1e7, (ch['offset'] + ch['duration']) / 1e7])
            if len(buf) > 1000:
                open(mp3, 'wb').write(buf); json.dump({'say': say + RATE, 'w': w}, open(js, 'w')); return
        except Exception as e:
            print('retry', id_, str(e)[:60])
        time.sleep(2 + k * 1.5)
    raise SystemExit('failed ' + id_)


async def main():
    for a, b, c, d, e in L:
        await one(a, d or c)
asyncio.run(main())

START = 2.3                     # opening card first
t = START
lines, words, chapters = [], [], {}
out = []
for id_, ch, text, say, gap in L:
    wav = f'{V}/{id_}.wav'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{V}/{id_}.mp3', '-ar', str(SR), '-ac', '1', wav], check=True)
    x, _ = sf.read(wav)
    hop = int(.005 * SR); n = len(x) // hop
    db = 20 * np.log10(np.sqrt((x[:n * hop].reshape(n, hop) ** 2).mean(1)) + 1e-6)
    v = np.where(db > -42)[0]
    a0, a1 = v[0] * .005, min(len(x) / SR, v[-1] * .005 + .08)
    seg = x[int(a0 * SR):int(a1 * SR)]
    dur = len(seg) / SR
    b = json.load(open(f'{V}/{id_}.json'))['w']
    toks = text.split()
    onsets = []
    for i, tok in enumerate(toks):
        k = i * len(b) / len(toks)
        j = int(k)
        o = b[min(j, len(b) - 1)][1] + .03
        ii = int(b[min(j, len(b) - 1)][1] / .005)
        if ii < n and db[max(ii - 4, 0):ii + 2].max() < -55:         # a word after silence: real onset
            m = np.argmax(db[ii:ii + 60] > -38)
            o = (ii + m) * .005
        onsets.append(max(0, o - a0))
    if ch not in chapters: chapters[ch] = round(t, 2)
    lines.append({'id': id_, 'ch': ch, 'text': text, 't': round(t, 3), 'dur': round(dur, 3), 'w0': len(words)})
    for tok, o in zip(toks, onsets):
        words.append({'text': tok, 't': round(t + o, 3), 'id': id_})
    out.append((t, seg))
    t += dur + gap
END = t + 3.4                   # end card
buf = np.zeros(int((END + 1) * SR))
for s, seg in out:
    i = int(s * SR); buf[i:i + len(seg)] += seg
buf = buf[:int(END * SR)]
sf.write(f'{H}/voice.wav', buf, SR)
json.dump({'dur': round(END, 2), 'lines': lines, 'words': words, 'chapters': chapters}, open(f'{H}/timing.json', 'w'), indent=0)
tot = sum(len(l['text'].split()) for l in lines)
print('lines', len(lines), 'words', tot, 'dur', round(END, 1), 'wpm', round(tot / (t - START) * 60))
print(chapters)
