cd out/stills; ls t*.jpg | sort -t t -k2 -g | awk '{print "file \x27"$0"\x27"}' > list.txt; n=$(wc -l < list.txt); c=${1:-5}; r=$(( (n + c - 1) / c ))
ffmpeg -y -v error -f concat -safe 0 -i list.txt -vf "scale=360:-1,tile=${c}x${r}" -frames:v 1 ../sheet.jpg
