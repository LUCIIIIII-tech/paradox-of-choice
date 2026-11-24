#!/bin/sh
# re-render the parts the session restart killed, then concat + mux (same steps as build.sh)
cd "$(dirname "$0")"; NAME=highblood
D=$(python -c "import json;print(round(json.load(open('timeline.json'))['dur'] + 1.6, 3))")
for i in 0 1 3; do a=$(python -c "print(round($i*$D/4,3))"); b=$(python -c "print(round(($i+1)*$D/4,3))"); node render.mjs --from $a --to $b --out out/part$i.mp4 & done; wait
printf "file 'part0.mp4'\nfile 'part1.mp4'\nfile 'part2.mp4'\nfile 'part3.mp4'\n" > out/parts.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i out/parts.txt -c copy out/video.mp4
ffmpeg -y -loglevel error -i out/video.mp4 -i out/mix.wav -c:v copy -af "alimiter=limit=0.84:level=false,loudnorm=I=-14:TP=-1.5:LRA=11" -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart $NAME.mp4
ffmpeg -y -loglevel error -ss 1.0 -i $NAME.mp4 -frames:v 1 -q:v 2 poster.jpg
echo "done: $NAME.mp4"
