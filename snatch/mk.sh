# build main.js: the engine, the toon renderer wrapped in its own scope (TOON.rick), the snatch art, the scenes, the post
{ echo "const TOON = (() => {"; sed 's/^export //' cast/toon.js; echo "return { rick };"; echo "})();"; } > toon_wrap.js
cat main_base.js art.js art2.js art3.js plate.js person2.js town.js trapo2.js ikaw.js street2.js props2.js horror.js docu.js docu2.js balon.js sinusukat.js sunod*.js katok1.js by1.js ln0.js cg1.js cg2.js ys*.js narrator.js narvec.js narvec2.js am*.js nar3.js pk1.js toon_wrap.js sn1.js scenes.js tail.js | grep -v "^const S = {}; let CAPY = 9000" > main.js
