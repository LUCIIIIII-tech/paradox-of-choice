"""Copy this reel's engine build into the Remotion project and write its grade track.
Run after `cat ... > main.js` (and after mix.py for the audio): python remotion_sync.py
"""
import json, os, shutil

HERE = os.path.dirname(os.path.abspath(__file__))
RC = os.path.join(HERE, '..', '..', 'remotion-composer')
DST = os.path.join(RC, 'public', 'dp', 'salamin')
os.makedirs(DST, exist_ok=True)
for f in ('index.html', 'main.js', 'timeline.json'):
    shutil.copy2(os.path.join(HERE, f), DST)
shutil.copytree(os.path.join(HERE, 'fonts'), os.path.join(DST, 'fonts'), dirs_exist_ok=True)
mix = os.path.join(HERE, 'out', 'mix.wav')
has_audio = os.path.exists(mix)
if has_audio:
    shutil.copy2(mix, DST)

TL = json.load(open(os.path.join(HERE, 'timeline.json'), encoding='utf-8'))
T0 = {l['id']: l['t0'] for l in TL['lines']}
def word(lid, w):
    for x in next(l for l in TL['lines'] if l['id'] == lid)['words']:
        if x[0].lower().strip('.,!?\'"').startswith(w):
            return x[1]
    return T0[lid]

# the grade follows the day, then goes cold for the psychology, then back to the dusk and a new dawn
G = {
    'fight':  dict(tint='#ff8a3a', tintA=.22, contrast=1.12, saturate=1.12, bright=1.0),
    'dawn':   dict(tint='#ff9a7a', tintA=.28, contrast=1.04, saturate=1.05, bright=1.02),
    'morning': dict(tint='#ffe6b0', tintA=.14, contrast=1.06, saturate=1.08, bright=1.04),
    'noon':   dict(tint='#fff6e0', tintA=.08, contrast=1.14, saturate=1.0, bright=1.06),
    'after':  dict(tint='#ffa040', tintA=.3, contrast=1.1, saturate=1.12, bright=1.0),
    'dusk':   dict(tint='#6a4aa0', tintA=.32, contrast=1.08, saturate=.92, bright=.96),
    'paper':  dict(tint='#ffd8a0', tintA=.12, contrast=1.04, saturate=.95, bright=1.02),
    'cold':   dict(tint='#3a6aa0', tintA=.34, contrast=1.16, saturate=.72, bright=.94),
}
keys = [(0, 'fight'), (T0['h2'], 'dawn'), (T0['b1'], 'morning'), (T0['b3'], 'noon'), (T0['b5'], 'noon'), (T0['b6'] - .5, 'after'), (T0['b6'] + .6, 'dusk'),
        (T0['s1'], 'paper'), (T0['p1'], 'cold'), (T0['p3'], 'dusk'), (T0['z1'], 'dawn')]
grades = [dict(at=round(t, 3), **G[n]) for t, n in keys]
leaks = [round(x, 3) for x in (T0['h2'], word('b6', 'pagbalik'), T0['s1'], T0['z1'])]
props = dict(dir='dp/salamin', grades=grades, leaks=leaks)
if has_audio:
    props['audio'] = 'mix.wav'
open(os.path.join(RC, 'src', 'salamin-grade.ts'), 'w', encoding='utf-8').write(
    '// written by paradox-of-choice/salamin/remotion_sync.py from the reel timeline\n'
    'import type { DarkPsycheProps } from "./DarkPsyche";\n'
    f'export const salaminProps: DarkPsycheProps = {json.dumps(props, indent=1)};\n')
print('synced', DST, 'audio' if has_audio else 'no audio')
