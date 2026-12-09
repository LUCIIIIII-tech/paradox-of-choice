# Trim the narrator, write film-time word onsets. edge-tts gives engine word boundaries; they run a little early.
import json, os
import numpy as np, soundfile as sf

H = os.path.dirname(os.path.abspath(__file__))
x, sr = sf.read(f'{H}/out/v2/h1.wav')
b = json.load(open(f'{H}/out/v2/bounds.json'))
TEXT = "If your dog ever wakes you up at three in the morning, and drops your car keys on your bed, do not drive."
toks = TEXT.split()
assert len(toks) == len(b), (len(toks), len(b))

hop = int(.005 * sr); n = len(x) // hop
db = 20 * np.log10(np.sqrt((x[:n * hop].reshape(n, hop) ** 2).mean(1)) + 1e-6)
lead = np.where(db > -45)[0][0] * .005           # first voiced moment
START, DUR = 0.06, 5.2
off = START - lead
words = []
for tok, (w, a, e) in zip(toks, b):
    t = a + .03
    i = int(a / .005)
    if db[max(i - 4, 0):i + 2].max() < -60:      # word after silence: take the true onset
        t = (i + int(np.argmax(db[i:i + 60] > -40))) * .005
    words.append({'w': w, 'text': tok, 't': round(t + off, 3)})
seg_ = x[int(lead * sr):].copy()
sf.write(f'{H}/out/voice.wav', seg_, sr)
json.dump({'dur': DUR, 'start': START, 'words': words}, open(f'{H}/timing.json', 'w'), indent=1)
print('voice ends', round(len(seg_) / sr + START, 2))
print(' '.join(f"{q['text']}={q['t']}" for q in words))
