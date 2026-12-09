# Subtitles, chapters, shorts cut list, and a word-for-word check of the captions against the script.
import json, os, re
H = os.path.dirname(os.path.abspath(__file__))
T = json.load(open(f'{H}/timing.json'))
L = {l['id']: l for l in T['lines']}
ts = lambda s: f'{int(s // 3600):02d}:{int(s % 3600 // 60):02d}:{int(s % 60):02d},{int(round(s % 1 * 1000)) % 1000:03d}'
ph = []
for l in T['lines']:
    ws = T['words'][l['w0']:l['w0'] + len(l['text'].split()) ]; cur = []
    for i, w in enumerate(ws):
        cur.append(w)
        if i == len(ws) - 1 or (re.search(r'[,.…?!]$', w['text']) and len(cur) >= 2) or len(cur) == 6:
            ph.append(cur); cur = []
with open(f'{H}/the-3am-handbook-001.srt', 'w', encoding='utf-8') as f:
    for i, p in enumerate(ph):
        a = p[0]['t']; b = ph[i + 1][0]['t'] if i + 1 < len(ph) else a + 2
        b = min(b, p[-1]['t'] + 1.05)
        f.write(f"{i + 1}\n{ts(a)} --> {ts(b)}\n{' '.join(w['text'] for w in p)}\n\n")
mm = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'
names = [('rule1', 'Rule 1: Do not turn on any lights'), ('rule2', 'Rule 2: Do not let the keys make a sound'), ('rule3', 'Rule 3: Follow your dog, not the hallway'), ('lights', 'The headlights in the driveway'), ('rule4', 'Rule 4: Do not look at your car'), ('rule5', 'Rule 5: Do not open the notification'), ('rule6', 'Rule 6: Hide the keys where your dog shows you'), ('rule7', 'Rule 7: Do not drive to work'), ('reveal', 'What the doorbell camera showed')]
with open(f'{H}/chapters.txt', 'w', encoding='utf-8') as f:
    f.write('0:00 Intro\n')
    for k, n in names: f.write(f"{mm(T['chapters'][k] - .3)} {n}\n")
print(open(f'{H}/chapters.txt').read())
# word for word: every caption word equals the script text
src = open(f'{H}/voice.py', encoding='utf-8').read()
g = {}; exec(src[src.index('L = ['):src.index('async def one')], g)
script = ' '.join(x[2] for x in g['L']).split()
cap = [w['text'] for w in T['words']]
print('script words', len(script), 'caption words', len(cap), 'identical', script == cap)
e = lambda i: L[i]['t'] + L[i]['dur']
cuts = {'short-1-hook-rule1': [(T['words'][L['h1']['w0']]['t'] - .1, e('h4') + .35), (L['r1a']['t'] - .28, e('r1h') + .7)],
        'short-2-rule4': [(L['s2']['t'] - .05, e('s8') + .3), (L['r4a']['t'] - .28, e('r4f') + .7)],
        'short-3-reveal': [(L['v2']['t'] - .1, L['v10']['t'] + 2.7), (L['v11']['t'] - .2, e('o2') + .6)]}
json.dump(cuts, open(f'{H}/shorts.json', 'w'), indent=1)
for k, v in cuts.items(): print(k, round(sum(b - a for a, b in v), 1), 's')
