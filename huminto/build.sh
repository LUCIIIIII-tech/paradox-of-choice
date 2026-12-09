#!/bin/sh
# Rebuild the reel (Huminto ang Oras, a 4K painted what-if reel): sh build.sh
# (needs a python with voxcpm + faster-whisper as $VPY, node + Playwright's Chromium ($CHROME to pick one), ffmpeg, python3 + numpy)
# voices (VoxCPM2: narrator cloned from ../voice-tests/18_Vox_deep_narrator.mp3, Nanay from refs/lola_ref.wav, the nurse from refs/babae_ref.wav, the doctor and the buyer from two Tagalog men in ../voice-tests)
# -> timeline -> sound -> frames (4 parallel parts) -> concat -> mux at -14 LUFS / -1.5 dBTP (two-pass) -> under 100 MB -> small copy -> poster -> flash check
set -e
HERE=$(cd "$(dirname "$0")" && pwd); cd "$HERE"; mkdir -p out
NAME=huminto
VPY=${VPY:-$HOME/Downloads/paradox-of-choice-main/paradox-of-choice-main/.venv-vox/Scripts/python.exe}   # the venv with voxcpm + faster-whisper on this machine
PY=${PY:-$(python3 -c 1 >/dev/null 2>&1 && echo python3 || echo python)}
if [ -z "$SKIP_TTS" ]; then          # one voice job at a time; on a 7000 s timeout run it again, it only makes the missing lines
  until timeout 7000 "$VPY" tts_vox.py; do echo "voice job cut short, running again"; done
fi
[ -n "$SKIP_SCORE" ] || $PY score.py                                                        # sound design + voices -> out/mix.wav
cat main_base.js props.js people.js world.js portrait.js shots.js > main.js     # the page script = the engine + props + people + portraits + the shots
D=$($PY -c "import json;print(json.load(open('timeline.json'))['dur'])")
K=16                                                                                          # frames in 16 chunks, 4 at a time; a chunk that is already whole is kept, so a cut-short run resumes
if [ -z "$SKIP_RENDER" ]; then
  export D K PY
  for i in $(seq 0 $((K-1))); do echo $i; done | xargs -P 4 -I{} sh -c '
    f=out/chunk{}.mp4; ffprobe -v error "$f" >/dev/null 2>&1 && exit 0
    a=$($PY -c "print(round({}*$D/$K,3))"); b=$($PY -c "print(round(({}+1)*$D/$K,3))")
    node render.mjs --from $a --to $b --out out/tmp{}.mp4 && mv out/tmp{}.mp4 "$f"'
fi
: > out/parts.txt; for i in $(seq 0 $((K-1))); do echo "file 'chunk$i.mp4'" >> out/parts.txt; done
ffmpeg -y -loglevel error -f concat -safe 0 -i out/parts.txt -c copy out/video.mp4
# loudness: measure, then normalise to -14 LUFS with the true peak at -1.5 dBTP
M=$(ffmpeg -hide_banner -i out/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | $PY -c "import sys,json;t=sys.stdin.read();j=json.loads(t[t.rindex('{'):t.rindex('}') + 1]);print(f\"measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}\")")
ffmpeg -y -loglevel error -i out/mix.wav -af "loudnorm=I=-14:TP=-1.5:LRA=11:$M:linear=true,aresample=48000" -c:a pcm_s16le out/mix_norm.wav
ffmpeg -y -loglevel error -i out/video.mp4 -i out/mix_norm.wav -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart $NAME.mp4
SZ=$($PY -c "import os;print(os.path.getsize('$NAME.mp4'))")
if [ "$SZ" -ge 100000000 ]; then                                                                # over 100 MB: re-encode at crf 22
  ffmpeg -y -loglevel error -i $NAME.mp4 -c:v libx264 -preset slow -crf 22 -pix_fmt yuv420p -c:a copy -movflags +faststart out/re.mp4 && mv out/re.mp4 $NAME.mp4; fi
SZ=$($PY -c "import os;print(os.path.getsize('$NAME.mp4'))")
if [ "$SZ" -ge 100000000 ]; then                                                                # the grain still keeps it over: two-pass at 3.7 Mbps (about 88 MB for 3 min)
  ffmpeg -y -loglevel error -i out/video.mp4 -c:v libx264 -preset slow -b:v 7800k -pix_fmt yuv420p -pass 1 -passlogfile out/x264 -an -f null -
  ffmpeg -y -loglevel error -i out/video.mp4 -i out/mix_norm.wav -c:v libx264 -preset slow -b:v 7800k -maxrate 12000k -bufsize 16000k -pass 2 -passlogfile out/x264 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart $NAME.mp4; fi
ffmpeg -y -loglevel error -i $NAME.mp4 -vf scale=1080:1920 -c:v libx264 -preset slow -crf 28 -maxrate 1500k -bufsize 3000k -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart ${NAME}_small.mp4
ffmpeg -y -loglevel error -ss 1.0 -i $NAME.mp4 -frames:v 1 -q:v 2 poster.jpg
$PY flashcheck.py $NAME.mp4
ffmpeg -hide_banner -i $NAME.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
$PY hf/sync.py >/dev/null                                                                    # the HyperFrames finishing project (hf/) gets the new render
echo "done: $HERE/$NAME.mp4"
