# Final-file check: transcript of the mix, and voice vs bed levels.
import numpy as np, soundfile as sf
from faster_whisper import WhisperModel

m = WhisperModel('base.en', device='cpu', compute_type='int8')
s, _ = m.transcribe(sf.read('out/final.wav', dtype='float32')[0], word_timestamps=True, language='en')
print('ASR:', ' '.join(x.text.strip() for x in s))
x, sr = sf.read('out/final.wav')
r = lambda a, b: round(20 * np.log10(np.sqrt((x[int(a * sr):int(b * sr)] ** 2).mean()) + 1e-9), 1)
print('bed 0.05-0.28:', r(.05, .28), '| voice 0.65-0.85:', r(.65, .85), '| gap 3.1-3.4:', r(3.1, 3.4), '| voice 4.2-4.5:', r(4.2, 4.5))
