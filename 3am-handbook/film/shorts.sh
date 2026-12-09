#!/bin/sh
# Vertical Shorts: render each cut at 1080x1920, join, master.
set -e
HERE=$(cd "$(dirname "$0")" && pwd -W); LIB=/c/Users/Luciiii/lemo-opuscar; PY="$LIB/.venv/Scripts/python.exe"
cd "$LIB"
"$PY" -c "
import json
c=json.load(open('$HERE/shorts.json'))
for k,v in c.items():
    for i,(a,b) in enumerate(v): print(k,i,round(a,3),round(b,3))
" > "$HERE/out/cuts.txt"
while read name i a b; do
  node core/render/video.mjs "$HERE" --fps 30 --workers 4 --size 1080x1920 --q "v=1&t0=$a&t1=$b" --out "$HERE/out/$name-$i.mp4" 2>&1 | tail -1
  d=$("$PY" -c "print(round($b-$a,3))")
  ffmpeg -y -loglevel error -ss "$a" -t "$d" -i "$HERE/mix.wav" -af "afade=t=in:d=0.04,afade=t=out:st=$("$PY" -c "print(round($b-$a-0.08,3))"):d=0.08" "$HERE/out/$name-$i.wav"
done < "$HERE/out/cuts.txt"
for name in short-1-hook-rule1 short-2-rule4 short-3-reveal; do
  printf "file '%s'\nfile '%s'\n" "$HERE/out/$name-0.mp4" "$HERE/out/$name-1.mp4" > "$HERE/out/$name.txt"
  ffmpeg -y -loglevel error -f concat -safe 0 -i "$HERE/out/$name.txt" -c copy "$HERE/out/$name.v.mp4"
  ffmpeg -y -loglevel error -i "$HERE/out/$name-0.wav" -i "$HERE/out/$name-1.wav" -filter_complex "[0:a][1:a]concat=n=2:v=0:a=1" "$HERE/out/$name.wav"
  sh core/render/mux.sh "$HERE/out/$name.v.mp4" "$HERE/out/$name.wav" "$HERE/$name.mp4" 30 0 2>&1 | tail -3 | head -1
done
