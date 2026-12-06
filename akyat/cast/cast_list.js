// "Paano pag may akyat-bahay habang tulog kayo?" (DARK PSYCHE): the cast, drawn in the locked Ricks human style (toon.js rick()). All characters are fictional.
const RAMON = { real: true, outfit: 'sando', top: '#ecebe4', bimpo: '#7aa6c8', hairStyle: 'short', hair: '#1e1714', moustache: '#1e1714', stubble: true, pants: '#3a4a3a', legs: 'long', sleeve: 'short', feet: 'tsinelas', shoes: '#2a6a8a', skinTone: 'kayumanggi' };
const LINDA = { real: true, fem: true, outfit: 'dress', top: '#c9577a', hairStyle: 'bun', hair: '#2b211c', pants: '#3a3842', legs: 'long', sleeve: 'short', feet: 'tsinelas', shoes: '#4f9a8a', skinTone: 'kayumanggi' };
const BEA = { real: true, fem: true, outfit: 'tee', top: '#f1c84a', hairStyle: 'long', hair: '#2b211c', pants: '#6a4a8a', legs: 'long', sleeve: 'short', feet: 'tsinelas', shoes: '#d9577a', skinTone: 'light' };
const AKYAT = { real: true, outfit: 'hood', top: '#2e3a30', hat: 'cap', hatCol: '#0e0f12', hairStyle: 'short', hair: '#1e1714', stubble: true, pants: '#1a1b22', legs: 'long', sleeve: 'long', feet: 'sneaker', shoes: '#14151a', skinTone: 'kayumanggi' };
const JUN = { real: true, outfit: 'tee', top: '#4a7ac8', hairStyle: 'short', hair: '#1e1714', pants: '#2a2a30', legs: 'long', sleeve: 'short', feet: 'tsinelas', shoes: '#2b2b30', skinTone: 'kayumanggi' };
const NENA = { real: true, fem: true, outfit: 'apron', top: '#d9577a', hairStyle: 'bun', hair: '#3a2a22', wrinkles: true, pants: '#3a3842', legs: 'long', sleeve: 'short', feet: 'tsinelas', shoes: '#4f9a8a', skinTone: 'kayumanggi' };
export const CAST = {
  ramon:  { o: RAMON, opts: { expr: 'sleepy' }, label: 'Mang Ramon (tatay)' },
  ramon2: { o: RAMON, opts: { expr: 'shock', L: 'up', R: 'holdUp', propR: 'phone' }, label: 'Ramon (nagising)' },
  linda:  { o: LINDA, opts: { expr: 'nervous', L: 'mouth' }, label: 'Aling Linda (nanay)' },
  bea:    { o: BEA, opts: { expr: 'sleepy', R: 'holdUp', propR: 'phone' }, label: 'Bea (anak, 15)' },
  akyat:  { o: AKYAT, opts: { expr: 'sly', R: 'holdUp', propR: 'phone' }, label: 'Ang akyat-bahay' },
  akyat2: { o: AKYAT, opts: { expr: 'angry', R: 'point' }, label: 'Akyat-bahay (armado)' },
  jun:    { o: JUN, opts: { expr: 'angry', L: 'point' }, label: 'Jun (humabol)' },
  nena:   { o: NENA, opts: { expr: 'smile', R: 'holdUp', propR: 'phone' }, label: 'Aling Nena (kapitbahay)' },
};
