cat main_base.js art.js art2.js art3.js plate.js person2.js town.js trapo2.js ikaw.js street2.js props2.js horror.js docu.js docu2.js balon.js sinusukat.js tuta.js tuta2.js tuta3.js tuta4.js tuta5.js scenes.js tail.js > main.js
rm -f out/stills/*.jpg; mkdir -p out/stills; FAKE=1 timeout 400 node render.mjs --still "$1" 2>&1 | grep -v "^$" | tail -3
