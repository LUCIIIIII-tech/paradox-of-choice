"""The old man's voice reference, made once with VoxCPM2 voice design (a written description instead of a clip to clone).
Writes ../voice-tests/refs/matanda_take<seed>.wav and matanda_ref.txt; the first take is copied to matanda_ref.wav.
Run with the VoxCPM venv python:  $VPY make_ref.py [seed ...]"""
import os, sys, time, shutil, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); REFS = os.path.join(HERE, '..', 'voice-tests', 'refs')
CONTROL = "A very old Filipino man, about seventy-five, slow and low, a dry raspy voice, tired and calm, speaking quietly and close"
TEXT = "Matagal na akong nandito, iho. Walang gumagalaw, walang tunog. Ikaw lang ang unang nakarinig sa akin."
seeds = [int(s) for s in sys.argv[1:]] or [11]
from voxcpm import VoxCPM
import torch
model = VoxCPM.from_pretrained("openbmb/VoxCPM2", load_denoiser=False)
open(os.path.join(REFS, 'matanda_ref.txt'), 'w', encoding='utf-8').write(TEXT + '\n')
for s in seeds:
    t0 = time.time(); torch.manual_seed(s)
    wav = model.generate(text=f"({CONTROL}){TEXT}", cfg_value=2.0, inference_timesteps=10)
    p = os.path.join(REFS, f'matanda_take{s}.wav'); sf.write(p, wav, model.tts_model.sample_rate)
    print('take', s, round(len(wav) / model.tts_model.sample_rate, 2), 's in', round(time.time() - t0), 's', flush=True)
shutil.copy(os.path.join(REFS, f'matanda_take{seeds[0]}.wav'), os.path.join(REFS, 'matanda_ref.wav'))
