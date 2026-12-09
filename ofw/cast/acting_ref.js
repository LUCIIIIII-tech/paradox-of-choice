// "Parehong Bench" acting tracks, 24 fps, 2:00 = 2880 frames. Every character is redrawn EVERY frame.
// Layers: breathing (squash), blinks, eye darts (look), head sway, eased gestures {a,b,t} with overshoot,
// expression changes, talk flaps on syllable spans, decaying nods. Local frame f starts at 0 in each track.
import { CAST_O } from './cast_list.js';
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = (t) => { t = cl(t); return t * t * (3 - 2 * t); };
const back = (t, s = 1.2) => { t = cl(t) - 1; return t * t * ((s + 1) * t + s) + 1; };
const ramp = (f, a, b) => cl((f - a) / (b - a));
// gesture timeline: [[f, pose], ...] -> eased blend between consecutive keys (each move takes `dur` frames)
const pose = (f, keys, dur = 16) => { let cur = keys[0][1];
  for (let i = 1; i < keys.length; i++) { const [k, p] = keys[i]; if (f < k) break; const t = (f - k) / dur; if (t < 1) return { a: cur, b: p, t: cl(back(t)) }; cur = p; }
  return cur; };
const pick = (f, keys) => { let v = keys[0][1]; for (const [k, x] of keys) if (f >= k) v = x; return v; };
const blink = (f, seed, slow = 1) => { const per = Math.round((62 + (seed * 23) % 40) * slow), ph = (f + seed * 17) % per; return ph < 3 + (slow > 1 ? 1 : 0); };
const talk = (f, spans) => { for (const [a, b] of spans) if (f >= a && f < b) { const x = Math.abs(Math.sin((f - a) * 0.9) * Math.sin((f - a) * 0.37 + 1)); return x > 0.15 ? x : 0; } return 0; };
const nod = (f, f0, amp = 4, decay = 40) => (f > f0 ? amp * Math.sin((f - f0) * 0.42) * Math.exp(-(f - f0) / decay) : 0);
const life = (f, seed, slow = 1) => ({ blink: blink(f, seed, slow), squash: 0.006 * Math.sin((f + seed * 9) * 0.09 / slow), sway: 1.6 * Math.sin((f + seed * 5) * 0.045 / slow), dart: 0.25 * Math.sin((f + seed * 3) * 0.06) });
const O = CAST_O;
const tearO = (o) => ({ ...o, hairStyle: o.hairStyle === 'long' ? 'longtear' : 'buntear' });

// ---- one entry per acting track. shot = which shot it belongs to (driver places + times it).
export const ACTS = {
  // S1 present, dusk. Old Mia walks the baywalk toward the bench with one rose. Card travels in Blender.
  s1_mia: { shot: 1, pose: 'stand', frames: 288, at(f) { const L = life(f, 3, 1.4), ph = (f / 24 * 0.55) / (2 * 0.42);
      return { o: O.miaO, opts: { pose: 'stand', walk: ph % 1, expr: f < 200 ? 'lungkot' : 'sad', R: 'hold', propR: 'rosa', L: 'hang', blink: L.blink, squash: L.squash,
        headTilt: L.sway + 2 * Math.sin(ph * Math.PI * 2), look: L.dart + (f > 220 ? 0.8 * sm(ramp(f, 220, 250)) : 0) } }; } },
  // S2 present. Seated alone; settles, lays the rose on the empty seat, looks at it.
  s2_mia: { shot: 2, pose: 'sit', frames: 240, at(f) { const L = life(f, 3, 1.4);
      return { o: O.miaO, opts: { pose: 'sit', expr: pick(f, [[0, 'sad'], [150, 'lungkot']]), L: 'lap', R: pose(f, [[0, 'hold'], [80, 'reach'], [118, 'lap']], 22),
        propR: f < 100 ? 'rosa' : null, blink: L.blink, squash: L.squash + (f < 14 ? -0.015 * Math.sin(f / 14 * Math.PI) : 0),
        headTilt: L.sway + 5 * sm(ramp(f, 90, 120)), look: L.dart + 1.1 * sm(ramp(f, 70, 95)) } }; } },
  // S3 present, close on the empty seat; Mia at frame left, eyes fill with tears.
  s3_mia: { shot: 3, pose: 'sit', frames: 144, at(f) { const L = life(f, 3, 1.6);
      return { o: f < 70 ? O.miaO : tearO(O.miaO), opts: { pose: 'sit', expr: 'lungkot', L: 'lap', R: 'lap', blink: L.blink, squash: L.squash, headTilt: L.sway + 6, look: 1.2 } }; } },
  // S4a 1975 flashback, golden hour. Chatting, then the proposal.
  s4a_jun: { shot: 4, pose: 'sit', frames: 288, at(f) { const L = life(f, 2);
      return { o: O.junY, opts: { pose: 'sit', expr: pick(f, [[0, 'smile'], [40, 'laugh'], [70, 'smile'], [150, 'nervous']]), L: 'lap',
        R: pose(f, [[0, 'lap'], [150, 'hip'], [178, 'holdUp']], 18), propR: f >= 172 ? 'ringbox' : null, blink: L.blink, squash: L.squash,
        talk: talk(f, [[6, 36], [110, 140], [200, 226]]), headTilt: L.sway - 5 * sm(ramp(f, 160, 180)) + (f > 40 && f < 70 ? 2 * Math.sin(f * 0.8) : 0), look: -1 + L.dart } }; } },
  s4a_mia: { shot: 4, pose: 'sit', frames: 288, at(f) { const L = life(f, 7);
      return { o: O.miaY, opts: { pose: 'sit', expr: pick(f, [[0, 'smile'], [40, 'laugh'], [72, 'smile'], [200, 'shock']]), R: 'lap',
        L: pose(f, [[0, 'lap'], [200, 'mouth']], 9), blink: f >= 200 ? false : L.blink, talk: talk(f, [[44, 70], [76, 104]]),
        squash: L.squash + (f >= 200 && f < 208 ? -0.02 * Math.sin((f - 200) / 8 * Math.PI) : 0), headTilt: L.sway + 6 * sm(ramp(f, 200, 210)) + (f > 40 && f < 72 ? 2 * Math.sin(f * 0.9) : 0), look: 1 + L.dart } }; } },
  // S4b closer: she says yes through tears, nods, leans toward him; he laughs with relief.
  s4b_jun: { shot: 5, pose: 'sit', frames: 240, at(f) { const L = life(f, 2);
      return { o: O.junY, opts: { pose: 'sit', expr: pick(f, [[0, 'nervous'], [40, 'laugh'], [140, 'beam']]), L: 'lap', R: pose(f, [[0, 'holdUp'], [120, 'lap']], 20),
        propR: f < 130 ? 'ringbox' : null, blink: L.blink, squash: L.squash + (f > 40 && f < 70 ? 0.01 * Math.sin(f * 1.3) : 0), talk: talk(f, [[150, 176]]),
        headTilt: L.sway - 4 + nod(f, 40, 3, 30), look: -1.1 } }; } },
  s4b_mia: { shot: 5, pose: 'sit', frames: 240, at(f) { const L = life(f, 7);
      return { o: tearO(O.miaY), opts: { pose: 'sit', expr: pick(f, [[0, 'luha'], [150, 'beam']]), R: 'lap', L: pose(f, [[0, 'mouth'], [24, 'chin'], [140, 'lap']], 16),
        blink: L.blink, talk: talk(f, [[20, 34], [60, 74]]), squash: L.squash, headTilt: L.sway + nod(f, 30, 6, 45) + 9 * sm(ramp(f, 150, 190)), look: 1.1 } }; } },
  // S5 memory, pink sunset: fifty years on the same bench. Laughing; he gives her a rose; she leans on him.
  s5_jun: { shot: 6, pose: 'sit', frames: 480, at(f) { const L = life(f, 4, 1.3);
      return { o: O.junO, opts: { pose: 'sit', expr: pick(f, [[0, 'ngiti'], [60, 'laugh'], [110, 'ngiti']]), L: 'lap', R: pose(f, [[0, 'lap'], [200, 'holdUp'], [262, 'lap']], 22),
        propR: f >= 196 && f < 250 ? 'rosa' : null, blink: L.blink, talk: talk(f, [[20, 56], [150, 190], [300, 330]]),
        squash: L.squash + (f > 60 && f < 110 ? 0.008 * Math.sin(f * 1.1) : 0), headTilt: L.sway - 3 - 4 * sm(ramp(f, 330, 380)), look: -1 + L.dart } }; } },
  s5_mia: { shot: 6, pose: 'sit', frames: 480, at(f) { const L = life(f, 8, 1.3);
      return { o: O.miaO, opts: { pose: 'sit', expr: pick(f, [[0, 'ngiti'], [60, 'laugh'], [110, 'ngiti'], [215, 'smile'], [250, 'ngiti']]), R: pose(f, [[0, 'lap'], [232, 'hold']], 20), L: 'lap',
        propR: f >= 246 ? 'rosa' : null, blink: L.blink, talk: talk(f, [[70, 100], [262, 290]]),
        squash: L.squash + (f > 60 && f < 110 ? 0.008 * Math.sin(f * 1.2) : 0), headTilt: L.sway + 4 + 10 * sm(ramp(f, 320, 380)), look: 1 + L.dart } }; } },
  // S6 same framing, the memory ends: he fades away (alpha keyed in Blender), she notices the empty seat.
  s6_jun: { shot: 7, pose: 'sit', frames: 192, fade: [[0, 1], [50, 1], [150, 0]], at(f) { const L = life(f, 4, 1.3);
      return { o: O.junO, opts: { pose: 'sit', expr: 'ngiti', L: 'lap', R: 'lap', blink: L.blink, squash: L.squash, headTilt: L.sway - 7, look: -1 } }; } },
  s6_mia: { shot: 7, pose: 'sit', frames: 192, at(f) { const L = life(f, 8, 1.3);
      return { o: f < 150 ? O.miaO : tearO(O.miaO), opts: { pose: 'sit', expr: pick(f, [[0, 'ngiti'], [110, 'sad'], [150, 'lungkot']]), R: 'hold', propR: 'rosa', L: 'lap', blink: L.blink, squash: L.squash,
        headTilt: L.sway + 14 - 10 * sm(ramp(f, 100, 150)), look: 1 } }; } },
  // S7 present, closer. Alone; reaches to the empty seat, talks to him, wipes tears, smiles through them.
  s7_mia: { shot: 8, pose: 'sit', frames: 528, at(f) { const L = life(f, 3, 1.5);
      return { o: tearO(O.miaO), opts: { pose: 'sit', expr: pick(f, [[0, 'lungkot'], [300, 'sad'], [420, 'luha']]), L: pose(f, [[0, 'lap'], [330, 'chin'], [400, 'lap']], 20),
        R: pose(f, [[0, 'lap'], [90, 'reach'], [260, 'lap']], 26), blink: L.blink, squash: L.squash + (f > 300 && f < 340 ? 0.012 * Math.sin(f * 0.9) : 0),
        talk: talk(f, [[150, 200], [212, 250], [440, 470]]), headTilt: L.sway + 5 + nod(f, 450, 3, 40), look: f < 300 ? 1.1 : 0.4 + 0.6 * sm(ramp(f, 400, 440)) } }; } },
  // S8 night falls, final pull-back. A faint Jun sits beside her for a moment; she leans to him; he fades.
  s8_mia: { shot: 9, pose: 'sit', frames: 480, at(f) { const L = life(f, 3, 1.6);
      return { o: tearO(O.miaO), opts: { pose: 'sit', expr: pick(f, [[0, 'lungkot'], [120, 'ngiti']]), L: 'lap', R: 'lap', blink: L.blink, squash: L.squash,
        headTilt: L.sway + 4 + 9 * sm(ramp(f, 140, 200)) - 9 * sm(ramp(f, 360, 420)), look: 1 } }; } },
  s8_jun: { shot: 9, pose: 'sit', frames: 480, fade: [[0, 0], [70, 0], [140, 0.55], [330, 0.55], [400, 0]], at(f) { const L = life(f, 4, 1.6);
      return { o: O.junO, opts: { pose: 'sit', expr: 'ngiti', L: 'lap', R: 'lap', blink: L.blink, squash: L.squash, headTilt: L.sway - 6, look: -1 } }; } },
};
