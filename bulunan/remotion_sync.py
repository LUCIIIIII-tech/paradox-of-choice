"""Copy this reel's engine build into the Remotion project and write its grade track.
Run after `cat ... > main.js` (and after mix.py for the audio): python remotion_sync.py
"""
import json, os, shutil

HERE = os.path.dirname(os.path.abspath(__file__))
RC = os.path.join(HERE, '..', '..', 'remotion-composer')
DST = os.path.join(RC, 'public', 'dp', 'bulunan')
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

# the grade: red panic, cold x-ray, teal night, green for what to do, a warm first breath
G = {
    'blood': dict(tint='#ff2a2a', tintA=.3, contrast=1.16, saturate=1.1, bright=.98),
    'xray':  dict(tint='#4aa0ff', tintA=.3, contrast=1.12, saturate=.85, bright=1.0),
    'night': dict(tint='#2a6a6a', tintA=.24, contrast=1.08, saturate=.9, bright=1.02),
    'hope':  dict(tint='#3ae07a', tintA=.18, contrast=1.08, saturate=1.05, bright=1.04),
    'breath': dict(tint='#ffd8a0', tintA=.22, contrast=1.04, saturate=1.05, bright=1.06),
}
keys = [(0, 'blood'), (T0['h2'], 'xray'), (T0['b1'], 'night'), (word('b3', 'maling'), 'blood'), (T0['x1'], 'xray'), (T0['x2'], 'blood'), (T0['s1'], 'hope'), (word('r1', 'lumabas'), 'breath'), (T0['s4'], 'hope'), (T0['c2'], 'night')]
grades = [dict(at=round(t, 3), **G[n]) for t, n in keys]
leaks = [round(x, 3) for x in (word('b3', 'maling'), T0['s1'], word('r1', 'lumabas'))]
props = dict(dir='dp/bulunan', grades=grades, leaks=leaks)
if has_audio:
    props['audio'] = 'mix.wav'
open(os.path.join(RC, 'src', 'bulunan-grade.ts'), 'w', encoding='utf-8').write(
    '// written by paradox-of-choice/salamin/remotion_sync.py from the reel timeline\n'
    'import type { DarkPsycheProps } from "./DarkPsyche";\n'
    f'export const bulunanProps: DarkPsycheProps = {json.dumps(props, indent=1)};\n')
print('synced', DST, 'audio' if has_audio else 'no audio')
