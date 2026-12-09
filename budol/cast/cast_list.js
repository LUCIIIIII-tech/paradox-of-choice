// "Paano pag na-budol ka?" (DARK PSYCHE): the cast, drawn in the locked Ricks human style (toon.js rick()). All characters are fictional.
const ROSA = { real: true, fem: true, outfit: 'dress', top: '#5a7ac0', hairStyle: 'bun', hair: '#c9c4ba', wrinkles: true, glasses: true, pants: '#3a3842', legs: 'long', sleeve: 'short', feet: 'tsinelas', shoes: '#c9577a', skinTone: 'kayumanggi' };
const BABAE = { real: true, fem: true, outfit: 'tee', top: '#e0904a', hairStyle: 'long', hair: '#3a221a', lip: '#b8404a', pants: '#2a3a5a', legs: 'long', sleeve: 'short', feet: 'tsinelas', shoes: '#e9e4da', skinTone: 'light' };
const LALAKI = { real: true, outfit: 'tee', top: '#4a4a5a', jacket: '#2a2e3a', hat: 'cap', hatCol: '#7a2a2a', hairStyle: 'short', hair: '#1e1714', moustache: '#1e1714', pants: '#2a2a30', legs: 'long', sleeve: 'long', feet: 'sneaker', shoes: '#e9e4da', skinTone: 'kayumanggi' };
const MIA = { real: true, fem: true, outfit: 'tee', top: '#2ea07a', hairStyle: 'pigtails', hair: '#2b211c', pants: '#3a3a5a', legs: 'long', sleeve: 'short', feet: 'tsinelas', shoes: '#f1c84a', skinTone: 'kayumanggi' };
const ARIEL = { real: true, outfit: 'sando', top: '#ecebe4', hairStyle: 'short', hair: '#1e1714', stubble: true, pants: '#3a4a3a', legs: 'long', sleeve: 'short', feet: 'tsinelas', shoes: '#2a6a8a', skinTone: 'kayumanggi' };
export const SNCADD = { rosa: ROSA, babae: BABAE, lalaki: LALAKI, mia: MIA, ariel: ARIEL };
export const CAST = {
  rosa:   { o: ROSA, opts: { expr: 'smile' }, label: 'Aling Rosa (lola)' },
  rosa2:  { o: ROSA, opts: { expr: 'sleepy', L: 'hang', R: 'hang' }, label: 'Rosa (tulala)' },
  rosa3:  { o: ROSA, opts: { expr: 'shock', L: 'mouth' }, label: 'Rosa (papel lang)' },
  babae:  { o: BABAE, opts: { expr: 'smile', R: 'point' }, label: 'Ang babae' },
  lalaki: { o: LALAKI, opts: { expr: 'smirk', R: 'holdUp', propR: 'phone' }, label: 'Ang lalaki' },
  mia:    { o: MIA, opts: { expr: 'nervous', R: 'holdUp', propR: 'phone' }, label: 'Mia (apo)' },
  ariel:  { o: ARIEL, opts: { expr: 'think' }, label: 'Ariel (anak)' },
};
