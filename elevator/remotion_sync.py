"""Copy this reel's engine build into the Remotion project and write its grade track.
Run after `cat ... > main.js` (and after mix.py for the audio): python remotion_sync.py
"""
import json, os, shutil

HERE = os.path.dirname(os.path.abspath(__file__))
RC = os.path.join(HERE, '..', '..', 'remotion-composer')
DST = os.path.join(RC, 'public', 'dp', 'elevator')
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

# the grade: red alarm, cold x-ray, sodium-night, the dark car (blue), green for what to do, warm for the open door
G = {
    'alarm': dict(tint='#ff2a2a', tintA=.28, contrast=1.16, saturate=1.1, bright=.98),
    'xray':  dict(tint='#4aa0ff', tintA=.3, contrast=1.12, saturate=.85, bright=1.0),
    'night': dict(tint='#c08040', tintA=.18, contrast=1.08, saturate=.95, bright=1.02),
    'dark':  dict(tint='#3a5aa0', tintA=.26, contrast=1.14, saturate=.85, bright=1.0),
    'hope':  dict(tint='#3ae07a', tintA=.16, contrast=1.08, saturate=1.05, bright=1.04),
    'warm':  dict(tint='#ffd8a0', tintA=.22, contrast=1.04, saturate=1.05, bright=1.06),
}
keys = [(0, 'alarm'), (word('h1', 'labindalawang'), 'xray'), (T0['h2'], 'dark'), (T0['b1'], 'night'), (word('b3', 'kalabog'), 'alarm'), (T0['b4'], 'dark'), (T0['x1'], 'xray'), (T0['x2'], 'night'), (T0['x3'], 'dark'), (word('x4', 'kapag'), 'xray'), (T0['x5'], 'alarm'), (T0['s1'], 'hope'), (T0['s3'], 'dark'), (word('r1', 'bumukas'), 'warm'), (T0['c2'], 'alarm'), (T0['z1'], 'night')]
grades = [dict(at=round(t, 3), **G[n]) for t, n in keys]
leaks = [round(x, 3) for x in (word('b3', 'kalabog'), T0['s1'], word('r1', 'bumukas'))]
props = dict(dir='dp/elevator', grades=grades, leaks=leaks)
if has_audio:
    props['audio'] = 'mix.wav'
open(os.path.join(RC, 'src', 'elevator-grade.ts'), 'w', encoding='utf-8').write(
    '// written by paradox-of-choice/elevator/remotion_sync.py from the reel timeline\n'
    'import type { DarkPsycheProps } from "./DarkPsyche";\n'
    f'export const elevatorProps: DarkPsycheProps = {json.dumps(props, indent=1)};\n')
print('synced', DST, 'audio' if has_audio else 'no audio')
