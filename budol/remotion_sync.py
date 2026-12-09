"""Copy this reel's engine build into the Remotion project and write its grade track.
Run after `cat ... > main.js` (and after mix.py for the audio): python remotion_sync.py
"""
import json, os, shutil

HERE = os.path.dirname(os.path.abspath(__file__))
RC = os.path.join(HERE, '..', '..', 'remotion-composer')
DST = os.path.join(RC, 'public', 'dp', 'akyat')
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

# the grade: red alarm for the grab and the money leaving, sodium night for the street and jeep, cold for the screens, green for what to do
G = {
    'alarm': dict(tint='#ff2a2a', tintA=.28, contrast=1.16, saturate=1.1, bright=.98),
    'cold':  dict(tint='#4aa0ff', tintA=.24, contrast=1.12, saturate=.9, bright=1.0),
    'night': dict(tint='#c08040', tintA=.18, contrast=1.08, saturate=.95, bright=1.02),
    'hope':  dict(tint='#3ae07a', tintA=.14, contrast=1.08, saturate=1.05, bright=1.04),
    'warm':  dict(tint='#ffd8a0', tintA=.2, contrast=1.04, saturate=1.05, bright=1.06),
}
keys = [(0, 'cold'), (T0['h2'], 'warm'), (T0['b1'], 'night'), (T0['b2'], 'cold'), (T0['b3'], 'night'), (T0['x1'], 'night'), (word('x1', 'pinaputok'), 'alarm'), (T0['c1'], 'warm'), (T0['r1'], 'hope'), (T0['c2'], 'night'), (T0['z1'], 'warm')]
grades = [dict(at=round(t, 3), **G[n]) for t, n in keys]
leaks = [round(x, 3) for x in (T0['h2'], T0['c1'], T0['r1'])]
props = dict(dir='dp/akyat', grades=grades, leaks=leaks)
if has_audio:
    props['audio'] = 'mix.wav'
open(os.path.join(RC, 'src', 'akyat-grade.ts'), 'w', encoding='utf-8').write(
    '// written by paradox-of-choice/akyat/remotion_sync.py from the reel timeline\n'
    'import type { DarkPsycheProps } from "./DarkPsyche";\n'
    f'export const akyatProps: DarkPsycheProps = {json.dumps(props, indent=1)};\n')
print('synced', DST, 'audio' if has_audio else 'no audio')
