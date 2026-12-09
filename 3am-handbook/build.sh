#!/bin/sh
# Rebuild the sample: sh build.sh  (voice -> timing -> events -> frames -> mix -> mux at -14 LUFS)
set -e
LIB=${LIB:-/c/Users/Luciiii/lemo-opuscar}
HERE=$(cd "$(dirname "$0")" && pwd)
export LIB PYTHONUTF8=1
PY="$LIB/.venv/Scripts/python.exe"; [ -x "$PY" ] || PY="$LIB/.venv/bin/python"
cd "$LIB"
"$PY" "$HERE/tts_edge.py" en-US-AndrewNeural +8% +0Hz
ffmpeg -y -loglevel error -i "$HERE/out/v2/h1.mp3" -ar 48000 -ac 1 "$HERE/out/v2/h1.wav"
"$PY" "$HERE/voice.py"
node core/render/events.mjs "$HERE"
node core/render/video.mjs "$HERE" --fps 30 --workers 4 --out "$HERE/out/video.mp4"
"$PY" "$HERE/mix.py"
sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/mix.wav" "$HERE/sample-5s-v5.mp4" 30 0
ffmpeg -y -loglevel error -ss 3.3 -i "$HERE/sample-5s-v5.mp4" -frames:v 1 -q:v 2 "$HERE/poster.jpg"
echo "done: $HERE/sample-5s-v5.mp4"
