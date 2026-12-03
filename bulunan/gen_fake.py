import json, re
L = json.load(open('lines.json', encoding='utf-8')); t = 0; out = []
for l in L:
    t += l.get('gap', .2); t0 = t; ws = []
    for w in l['text'].split():
        d = .08 + .046 * len(w) + (.22 if re.search(r'[.,!?]$', w) else 0); ws.append([w, round(t, 3), round(t + d, 3)]); t += d
    out.append({'id': l['id'], 'shot': l['shot'], 'voice': 'narrator', 'key': l.get('key', []), 't0': round(t0, 3), 't1': round(t, 3), 'wav0': round(t0, 3), 'words': ws})
json.dump({'dur': round(t + 1, 2), 'lines': out}, open('timeline_fake.json', 'w', encoding='utf-8'), ensure_ascii=False)
print('fake dur', round(t + 1, 2)); [print(o['id'], o['t0']) for o in out]
