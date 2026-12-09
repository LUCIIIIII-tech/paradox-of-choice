"""Build the HyperFrames project in hf/ from timeline.json: scenes from scenes/*.html, captions from the word times,
voices + music + SFX in index.html. Usage: python gen.py   (then run the carve, check, snapshot, render in hf/)
Scene templates may use:
  {{DUR}}                 the scene's length in seconds
  {{CUE:<line>:<n>}}      when word n (0-based) of that line starts, in seconds from the scene start
  {{LINE:<line>}}         when that line starts / {{END:<line>}} when it ends (scene time)
  {{PERSON:<json>}}       a kit.person(**json) SVG group
  {{FACEJS}}              the face()/blink()/tears()/breathe() helpers"""
import os, re, json, shutil
from kit import person, FACE_JS
from room import room, SHARED_DEFS, DUST_JS
FACE_JS = FACE_JS + DUST_JS

HERE = os.path.dirname(os.path.abspath(__file__))
HF = os.path.join(HERE, 'hf')
KIT = 'C:/Users/Luciiii/.claude/skills/ai-update-styles/kit'
FAKE = bool(os.environ.get('FAKE'))
TL = json.load(open(os.path.join(HERE, 'timeline_fake.json' if FAKE else 'timeline.json'), encoding='utf-8'))
LINES = {l['id']: l for l in TL['lines']}
ORDER = ['hook', 'audition', 'family', 'cams', 'blanket', 'edit', 'hospital', 'exit', 'fade', 'counter', 'cta']
TAIL = 1.6                                        # hold after the last word
END = round(TL['dur'] + TAIL, 3)

# ---- scene spans: a scene starts a little before its first line and runs to the next scene
first = {}
for l in TL['lines']:
    first.setdefault(l['shot'], l['t0'])
starts = [0.0 if s == 'hook' else round(first[s] - .3, 3) for s in ORDER]
spans = [(s, starts[i], (starts[i + 1] if i + 1 < len(ORDER) else END)) for i, s in enumerate(ORDER)]

os.makedirs(os.path.join(HF, 'compositions'), exist_ok=True)
for d in ('vo', 'sfx', 'music'):
    os.makedirs(os.path.join(HF, 'assets', d), exist_ok=True)


GRAIN = ("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'>"
         "<filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/>"
         "<feColorMatrix values='0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .55 0'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>")
FX = (f'<div class="fx-vig"></div><div class="fx-grain" style="background-image:url(&quot;{GRAIN}&quot;)"></div>'
      '<style>.fx-vig{position:absolute;inset:0;pointer-events:none;z-index:40;'
      'background:radial-gradient(ellipse 75% 60% at 50% 45%,rgba(0,0,0,0) 45%,rgba(0,0,0,.62) 100%)}'
      '.fx-grain{position:absolute;inset:-40px;pointer-events:none;z-index:41;opacity:.13;mix-blend-mode:overlay}</style>')
FXJS = """
  (function(){ const g = document.querySelectorAll('.fx-grain'); const n = Math.floor(DUR_S * 12);
    const k = []; for (let i = 0; i < n; i++) { const h = Math.sin(i * 12.9898) * 43758.5453; const r = h - Math.floor(h);
      k.push({ x: Math.round((r - .5) * 60), y: Math.round(((r * 7.3) % 1 - .5) * 60), duration: 1 / 12, ease: 'steps(1)' }); }
    if (g.length && k.length) tl.fromTo(g, { x: 0, y: 0 }, { keyframes: k }, 0); })();
"""


def expand(src, t0, dur):
    src = src.replace('{{DUR}}', f'{dur:.3f}').replace('{{FACEJS}}', FACE_JS).replace('{{FX}}', FX).replace('{{FXJS}}', FXJS.replace('DUR_S', f'{dur:.3f}'))
    src = re.sub(r'\{\{CUE:(\w+):(\d+)\}\}', lambda m: f"{LINES[m[1]]['words'][int(m[2])][1] - t0:.3f}", src)
    src = re.sub(r'\{\{LINE:(\w+)\}\}', lambda m: f"{LINES[m[1]]['t0'] - t0:.3f}", src)
    src = re.sub(r'\{\{END:(\w+)\}\}', lambda m: f"{LINES[m[1]]['t1'] - t0:.3f}", src)
    src = re.sub(r'\{\{PERSON:(\{.*?\})\}\}', lambda m: person(**json.loads(m[1])), src)
    src = re.sub(r'\{\{ROOM:(\{.*?\})\}\}', lambda m: room(**json.loads(m[1])), src)
    return src


hosts = []
for i, (shot, a, b) in enumerate(spans):
    tpl = open(os.path.join(HERE, 'scenes', shot + '.html'), encoding='utf-8').read()
    open(os.path.join(HF, 'compositions', shot + '.html'), 'w', encoding='utf-8').write(expand(tpl, a, b - a))
    hosts.append(f'      <div id="{shot}" data-composition-id="{shot}" data-composition-src="compositions/{shot}.html" '
                 f'data-start="{a:.3f}" data-duration="{b - a:.3f}" data-track-index="1" data-track-kind="graphics" '
                 f'data-width="1080" data-height="1920"></div>')

# ---- captions: 1-3 words a group, broken at sentence ends; keywords coloured
RED = {'panget', 'una.', 'pangalawa.', 'pangatlo.', 'pang-apat.', 'bashers', 'ipinalabas.', 'bawal', 'edit.', 'lahat.', 'papasok', 'hiwalay', 'totoo.'}
groups = []
for l in TL['lines']:
    keys = {k.lower() for k in l.get('key', [])}
    cur = []
    for w, s, e in l['words']:
        cur.append((w, s, e))
        if len(cur) == 3 or w[-1] in '.?!,' or (len(cur) == 2 and len(''.join(x[0] for x in cur)) > 13):
            groups.append((cur, keys, l['voice'])); cur = []
    if cur: groups.append((cur, keys, l['voice']))
caps = []
for gi, (ws, keys, who) in enumerate(groups):
    s = ws[0][1]; nxt = groups[gi + 1][0][0][1] if gi + 1 < len(groups) else END
    e = min(nxt, ws[-1][2] + .45)
    spans_html = []
    for wi, (w, ws_, _) in enumerate(ws):
        k = w.lower()
        cls = 'red' if k in RED else ('gold' if k in keys else '')
        spans_html.append(f'<span class="w {cls}" id="cw-{gi}-{wi}">{w.upper()}</span>')
    quote = ' q' if who != 'narrator' else ''
    caps.append((gi, s, e, ''.join(spans_html), [w[1] - s for w in ws], quote))
cap_html = '\n'.join(f'    <div id="cg-{gi}" class="cap clip{q}" data-start="{s:.3f}" data-duration="{e - s:.3f}" data-track-index="1">{h}</div>'
                     for gi, s, e, h, _, q in caps)
cap_js = '\n'.join(f'    pop("#cg-{gi}", [{",".join(f"{o:.3f}" for o in offs)}], {s:.3f});' for gi, s, e, h, offs, q in caps)
captions = open(os.path.join(HERE, 'scenes', '_captions.html'), encoding='utf-8').read() \
    .replace('{{CAPS}}', cap_html).replace('{{CAPJS}}', cap_js)
open(os.path.join(HF, 'compositions', 'captions.html'), 'w', encoding='utf-8').write(captions)

# ---- audio: every line where its wav starts, music bed, SFX at cues
aud = []
for l in ([] if FAKE else TL['lines']):
    shutil.copy(os.path.join(HERE, 'voices', l['id'] + '.wav'), os.path.join(HF, 'assets', 'vo', l['id'] + '.wav'))
    aud.append(f'      <audio id="vo-{l["id"]}" class="clip" src="assets/vo/{l["id"]}.wav" data-start="{max(l["wav0"], 0):.3f}" '
               f'data-track-index="2" data-duration="{l["t1"] - max(l["wav0"], 0) + .3:.3f}" data-volume="1"></audio>')
shutil.copy(f'{KIT}/music/fallen.mp3', os.path.join(HF, 'assets', 'music', 'bed.mp3'))
aud.append(f'      <audio id="music-bed" class="clip" src="assets/music/bed.mp3" data-start="0" data-duration="{END:.3f}" '
           f'data-track-index="3" data-volume="0.32" data-fade-in="1.5" data-fade-out="2.5"></audio>')

W = lambda lid, n: LINES[lid]['words'][n][1]
S = lambda shot: dict((x[0], x[1]) for x in spans)[shot]
SFX = [  # (file, time, volume)
    ('mk-heartbeat', 0.0, .55), ('mk-lens-af', .25, .7), ('mk-tech-alert', 1.1, .35),
    *[('mk-staple', S('audition') + .5 + k * .42, .55) for k in range(5)],
    ('mk-success', W('s2', 3), .45), ('mk-sparkle-poof', S('family') + .2, .4),
    ('mk-suspense-hit', W('s3', 0), .55),
    ('mk-suspense-hit', W('r1', 0), .6), *[('mk-scifi-click', S('cams') + 1.0 + k * .16, .35) for k in range(8)],
    ('mk-heartbeat', S('blanket'), .4),
    ('mk-suspense-hit', W('r2', 0), .6), ('mk-tape-rewind', W('s7', 0) - .3, .45),
    *[('mk-glitch-small', W('s7', 4) + k * .22, .4) for k in range(4)],
    ('mk-suspense-hit', W('r3', 0), .6), ('mk-heartbeat', S('hospital') + 1.5, .5),
    ('mk-suspense-hit', W('r4', 0), .6), *[('mk-camera-classic', S('exit') + .3 + k * .33, .4) for k in range(5)],
    *[('mk-msg-pop', W('s10', 5) + k * .17, .35) for k in range(9)],
    ('mk-page-turn', S('fade') + .4, .5), ('mk-page-turn', S('fade') + 1.2, .45), ('mk-page-turn', S('fade') + 2.0, .4),
    ('mk-bubble-click', S('counter') + .3, .35),
    ('mk-reverse-impact', S('cta') - .6, .5), ('mk-heartbeat', S('cta') + .4, .5), ('mk-lens-af', S('cta') + .5, .6),
]
for i, (f, t, v) in enumerate(SFX):
    shutil.copy(f'{KIT}/sfx/{f}.wav', os.path.join(HF, 'assets', 'sfx', f + '.wav'))
    import wave
    with wave.open(f'{KIT}/sfx/{f}.wav') as wf: sd = min(wf.getnframes() / wf.getframerate(), END - max(t, 0))
    aud.append(f'      <audio id="sfx-{i}" class="clip" src="assets/sfx/{f}.wav" data-start="{max(t, 0):.3f}" data-duration="{sd:.3f}" '
               f'data-track-index="{10 + i}" data-volume="{v}" data-fade-out="0.4"></audio>')

index = f'''<!doctype html>
<html lang="tl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      * {{ margin: 0; padding: 0; box-sizing: border-box; }}
      html, body {{ width: 1080px; height: 1920px; overflow: hidden; background: #07080e; }}
      #root {{ position: relative; width: 100%; height: 100%; }}
      #root > div[data-composition-src] {{ z-index: 1; }}
      #root > #captions {{ z-index: 5; }}
    </style>
  </head>
  <body>
    {SHARED_DEFS}
    <div id="root" data-composition-id="main" data-start="0" data-duration="{END:.3f}" data-fps="24" data-width="1080" data-height="1920">
{chr(10).join(hosts)}
      <div id="captions" data-composition-id="captions" data-composition-src="compositions/captions.html"
        data-start="0" data-duration="{END:.3f}" data-track-index="9" data-track-kind="captions" data-width="1080" data-height="1920"></div>
{chr(10).join(aud)}
    </div>
    <script>
      window.__timelines = window.__timelines || {{}};
      window.__timelines["main"] = gsap.timeline({{ paused: true }});
    </script>
  </body>
</html>
'''
open(os.path.join(HF, 'index.html'), 'w', encoding='utf-8').write(index)
for f in ('hyperframes.json', 'package.json', 'meta.json'):
    if not os.path.exists(os.path.join(HF, f)):
        shutil.copy(os.path.join(HERE, 'hf_seed', f), os.path.join(HF, f))
print('scenes', [(s, round(a, 2), round(b - a, 2)) for s, a, b in spans], 'end', END, 'captions', len(caps), 'sfx', len(SFX))
