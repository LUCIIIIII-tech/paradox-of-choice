// "Paano pag nakuryente ang kasama mo?" (DARK PSYCHE): the cast, drawn in the locked Ricks human style (toon.js rick()). All characters are fictional.
const LIZA = { real: true, fem: true, outfit: 'tee', top: '#e8607a', hairStyle: 'long', hair: '#2b211c', pants: '#3a4a6a', legs: 'long', sleeve: 'short', feet: 'tsinelas', shoes: '#f1c84a', skinTone: 'kayumanggi' };
const PAOLO = { real: true, outfit: 'tee', top: '#3a8ad0', hairStyle: 'short', hair: '#1e1714', pants: '#2a2a30', legs: 'long', sleeve: 'short', feet: 'tsinelas', shoes: '#2b2b30', skinTone: 'kayumanggi' };
const TESS = { real: true, fem: true, outfit: 'apron', top: '#8a5aa8', hairStyle: 'bun', hair: '#2b211c', wrinkles: true, pants: '#3a3842', legs: 'long', sleeve: 'short', feet: 'tsinelas', shoes: '#4f9a8a', skinTone: 'kayumanggi' };
export const CAST = {
  liza:   { o: LIZA, opts: { expr: 'smile' }, label: 'Liza (ate, 19)' },
  liza2:  { o: LIZA, opts: { expr: 'shock', L: 'up', R: 'hang' }, label: 'Liza (nakukuryente)' },
  paolo:  { o: PAOLO, opts: { expr: 'smile' }, label: 'Paolo (bunso, 16)' },
  paolo2: { o: PAOLO, opts: { expr: 'shock', R: 'point' }, label: 'Paolo (sasaklolo)' },
  tess:   { o: TESS, opts: { expr: 'nervous', R: 'holdUp', propR: 'phone' }, label: 'Nanay Tess' },
};
