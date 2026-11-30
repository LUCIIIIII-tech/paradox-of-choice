#!/bin/sh
# Rebuild the reel (Yosi): sh build.sh
# The narrator is made here first (tts_vox.py -> voices/, timeline.json). This script: timeline -> sound -> frames
# (4 parallel chunks, the ../nanay engine) -> concat -> mux at -14 LUFS / -1.5 dBTP -> poster.
set -e
HERE=$(cd "$(dirname "$0")" && pwd); cd "$HERE"; mkdir -p out
NAME=pawikan
PY=${PY:-$(python3 -c 1 >/dev/null 2>&1 && echo python3 || echo python)}
$PY mix.py                                                                        # voices + ducked music + SFX -> out/mix.wav
cat main_base.js art.js art2.js art3.js plate.js person2.js town.js trapo2.js ikaw.js street2.js props2.js horror.js docu.js docu2.js balon.js sinusukat.js sunod*.js katok1.js by1.js ln0.js cg1.js cg2.js ys*.js narrator.js narvec.js narvec2.js am*.js nar3.js pk1.js crab.js pw*.js scenes.js tail.js > main.js      # engine + drawing kit + scenes
D=$($PY -c "import json;print(round(json.load(open('timeline.json'))['dur'] + 1.6, 3))")
for i in 0 1 2 3; do a=$($PY -c "print(round($i*$D/4,3))"); b=$($PY -c "print(round(($i+1)*$D/4,3))")
  node render.mjs --from $a --to $b --out out/part$i.mp4 & done; wait
printf "file 'part0.mp4'\nfile 'part1.mp4'\nfile 'part2.mp4'\nfile 'part3.mp4'\n" > out/parts.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i out/parts.txt -c copy out/video.mp4
ffmpeg -y -loglevel error -i out/video.mp4 -i out/mix.wav -c:v copy -af "alimiter=limit=0.84:level=false,loudnorm=I=-14:TP=-1.5:LRA=11" -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart $NAME.mp4
ffmpeg -y -loglevel error -ss 1.0 -i $NAME.mp4 -frames:v 1 -q:v 2 poster.jpg
echo "done: $HERE/$NAME.mp4"
