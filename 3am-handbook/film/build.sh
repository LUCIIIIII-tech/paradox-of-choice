#!/bin/sh
# Rebuild the film: sh build.sh  (voice -> mix -> frames -> master -> subtitles, chapters -> shorts)
set -e
LIB=${LIB:-/c/Users/Luciiii/lemo-opuscar}; export LIB PYTHONUTF8=1
HERE=$(cd "$(dirname "$0")" && pwd -W); PY="$LIB/.venv/Scripts/python.exe"
"$PY" "$HERE/voice_fill.py"; "$PY" "$HERE/voice.py"
cd "$LIB"
node core/render/events.mjs "$HERE"
"$PY" "$HERE/mix.py"
node core/render/video.mjs "$HERE" --fps 30 --workers 5 --out "$HERE/out/video.mp4"
sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/mix.wav" "$HERE/the-3am-handbook-001.mp4" 30 0
"$PY" "$HERE/finish.py"
sh "$HERE/shorts.sh"
