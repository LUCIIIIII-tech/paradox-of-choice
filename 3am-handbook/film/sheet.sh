#!/bin/sh
# Contact sheets, one frame per shot: sh sheet.sh <name>
P=$(cd "$(dirname "$0")" && pwd -W); L=/c/Users/Luciiii/lemo-opuscar; PY=$L/.venv/Scripts/python.exe; N=${1:-c}
cd $L; node core/render/events.mjs "$P" > /dev/null
TS=$($PY -c "
import json;E=json.load(open('$P/events.json'));s=sorted(e['t'] for e in E['ev'] if e['type']=='shot')+[E['dur']]
print(' '.join(f'{(a+(b-a)*.62):.2f}' for a,b in zip(s,s[1:])))")
mkdir -p "$P/stills/$N"; node core/render/still.mjs "$P" $TS --out "$P/stills/$N" 2>&1 | tail -1 | cut -c1-200
cd "$P/stills/$N"; ls t_*.jpg | sed 's/t_//;s/.jpg//' | sort -n > ../list.txt
i=0; set --; for t in $(cat ../list.txt); do set -- "$@" "t_$t.jpg"; i=$((i+1)); if [ $((i%20)) = 0 ]; then $PY $L/core/render/sheet.py ../$N-$((i/20)).jpg "$@" --cols 4 --w 480 >/dev/null; set --; fi; done
[ $# -gt 0 ] && $PY $L/core/render/sheet.py ../$N-$((i/20+1)).jpg "$@" --cols 4 --w 480 >/dev/null
echo shots $i; ls ../$N-*.jpg
