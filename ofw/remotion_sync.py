"""Copy this reel's engine build into the Remotion project and write its grade track.
Run after `cat ... > main.js` (and after mix.py for the audio): python remotion_sync.py
"""
import json, os, shutil

HERE = os.path.dirname(os.path.abspath(__file__))
RC = os.path.join(HERE, '..', '..', 'remotion-composer')
DST = os.path.join(RC, 'public', 'dp', 'ofw')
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

# the grade: cold blue for the airport and the night, warm faded sepia for the years away, soft morning gold for the ending
G = {
    'cold':  dict(tint='#4a78c0', tintA=.2, contrast=1.06, saturate=.82, bright=.98),
    'sepia': dict(tint='#c89050', tintA=.26, contrast=1.02, saturate=.7, bright=1.02),
    'dust':  dict(tint='#b08060', tintA=.16, contrast=1.04, saturate=.85, bright=1.0),
    'night': dict(tint='#3a4a90', tintA=.24, contrast=1.08, saturate=.75, bright=.96),
    'gold':  dict(tint='#ffd8a0', tintA=.2, contrast=1.03, saturate=.95, bright=1.05),
}
keys = [(0, 'cold'), (T0['b1'], 'sepia'), (T0['x1'], 'dust'), (T0['r1'], 'sepia'), (T0['r2'], 'night'), (T0['r3'], 'gold'), (T0['z1'] + 5, 'night')]
grades = [dict(at=round(t, 3), **G[n]) for t, n in keys]
leaks = [round(x, 3) for x in (T0['b1'], T0['r3'], T0['c2'])]
props = dict(dir='dp/ofw', grades=grades, leaks=leaks)
if has_audio:
    props['audio'] = 'mix.wav'
open(os.path.join(RC, 'src', 'ofw-grade.ts'), 'w', encoding='utf-8').write(
    '// written by paradox-of-choice/ofw/remotion_sync.py from the reel timeline\n'
    'import type { DarkPsycheProps } from "./DarkPsyche";\n'
    f'export const ofwProps: DarkPsycheProps = {json.dumps(props, indent=1)};\n')
print('synced', DST, 'audio' if has_audio else 'no audio')
