// "OFW: Hindi na siya kilala ng anak niya" (DARK PSYCHE): the cast in the locked human style (toon.js rick(), o.real). All characters are fictional.
const RAMY = { real: true, outfit: 'polo', top: '#d8c9a8', pants: '#2c3040', legs: 'long', hairStyle: 'short', hair: '#1a120e', feet: 'shoes', skinTone: 'morena' };
const RAMO = { real: true, outfit: 'polo', top: '#5d7a9a', pants: '#3a3a44', legs: 'long', hairStyle: 'short', hair: '#4a4540', feet: 'shoes', skinTone: 'kayumanggi' };
const LIZA = { real: true, fem: true, outfit: 'daster', top: '#b86a8a', hairStyle: 'bun', hair: '#2b1d18', feet: 'shoes', skinTone: 'morena' };
const BEAK = { real: true, fem: true, kid: true, outfit: 'pjkid', top: '#f2a8c0', hairStyle: 'long', hair: '#1c120e', feet: 'shoes', skinTone: 'morena' };
const BEA = { real: true, fem: true, outfit: 'school', skirt: 'knee', skirtCol: '#26335a', hairStyle: 'long', hair: '#1c120e', feet: 'shoes', skinTone: 'morena' };
export const CAST = {
  ram_y:    { o: RAMY, opts: { expr: 'lungkot', R: 'hold', propR: 'maleta', L: 'wave' }, label: 'Ramon (34) paalis' },
  ram_saudi:{ o: { ...RAMO, top: '#8a7a60' }, opts: { pose: 'sit', expr: 'pagod', R: 'holdUp', propR: 'photo', L: 'lap' }, label: 'Ramon sa Saudi' },
  ram_home: { o: RAMO, opts: { expr: 'ngiti', R: 'reach', L: 'reach' }, label: 'Ramon (46) pauwi' },
  ram_sad:  { o: { ...RAMO, hairStyle: 'shorttear' }, opts: { pose: 'sit', expr: 'lungkot', L: 'lap', R: 'lap', headTilt: 6 }, label: 'Ramon mag-isa' },
  liza:     { o: LIZA, opts: { expr: 'lungkot', L: 'hang', R: 'hip' }, label: 'Nanay Liza' },
  bea_kid:  { o: BEAK, opts: { expr: 'smile', R: 'holdUp', propR: 'papel' }, label: 'Bea (6) drawing' },
  bea_hide: { o: BEA, opts: { expr: 'takot', L: 'hang', R: 'hold', headTilt: -6 }, label: 'Bea (14) nagtatago' },
  bea_find: { o: { ...BEA, hairStyle: 'longtear' }, opts: { expr: 'lungkot', R: 'holdUp', propR: 'drawings', L: 'mouth' }, label: 'Bea (14) nakita' },
  bea_hug:  { o: { ...BEA, hairStyle: 'longtear' }, opts: { expr: 'luha', L: 'reach', R: 'reach' }, label: 'Bea "salamat po"' },
};
export const CAST_O = { ramY: RAMY, ramO: RAMO, liza: LIZA, beaK: BEAK, bea: BEA };
