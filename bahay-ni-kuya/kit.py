"""Character kit: round-head cartoon people as static SVG, with every face part named so GSAP can act them.
person(id, x, y, s, ...) -> an SVG <g> string. Feet sit at (x, y); s scales the whole body (s=1 is about 460 px tall).
Ids made: {id} (whole), {id}-body, {id}-arm-l, {id}-arm-r, {id}-head, {id}-eyes, {id}-brow-l, {id}-brow-r,
{id}-m-smile, {id}-m-flat, {id}-m-sad, {id}-m-open, {id}-m-forced, {id}-m-cry, {id}-tear-l, {id}-tear-r, {id}-blush.
FACE_JS defines face(tl, id, mood, t) for moods: happy, neutral, sad, cry, shock, forced, and blink(tl, id, t)."""

INK = '#0a0b12'
SKINS = {'tan': ('#c08a63', '#8d5d40', '#e2b08a'), 'light': ('#e0b48e', '#a97e5e', '#f6d4b4'), 'dark': ('#94603f', '#6a412a', '#b98260')}


def _pattern(pid, kind, base):
    if kind == 'dots':
        return (f'<pattern id="{pid}" width="22" height="22" patternUnits="userSpaceOnUse">'
                f'<rect width="22" height="22" fill="{base}"/><circle cx="6" cy="6" r="3.4" fill="#f2efe6" opacity=".85"/>'
                f'<circle cx="17" cy="17" r="3.4" fill="#f2efe6" opacity=".85"/></pattern>')
    if kind == 'stripes':
        return (f'<pattern id="{pid}" width="18" height="18" patternUnits="userSpaceOnUse">'
                f'<rect width="18" height="18" fill="{base}"/><rect y="11" width="18" height="5" fill="#000" opacity=".22"/></pattern>')
    if kind == 'plaid':
        return (f'<pattern id="{pid}" width="30" height="30" patternUnits="userSpaceOnUse">'
                f'<rect width="30" height="30" fill="{base}"/><rect x="0" y="12" width="30" height="6" fill="#000" opacity=".2"/>'
                f'<rect x="12" y="0" width="6" height="30" fill="#000" opacity=".2"/><rect x="0" y="26" width="30" height="2" fill="#fff" opacity=".18"/></pattern>')
    return f'<pattern id="{pid}" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="{base}"/></pattern>'


def _hair(kind, col):
    if kind == 'short':
        return (f'<path d="M -80 -372 C -84 -452 -20 -470 10 -462 C 60 -456 88 -424 80 -372 '
                f'C 70 -404 40 -420 6 -414 C -24 -420 -60 -404 -80 -372 Z" fill="{col}" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>')
    if kind == 'bun':   # Nanay: hair pulled back, a bun on top
        return (f'<circle cx="0" cy="-458" r="26" fill="{col}" stroke="{INK}" stroke-width="5"/>'
                f'<path d="M -81 -366 C -86 -448 -30 -462 0 -460 C 34 -462 86 -448 81 -366 '
                f'C 74 -410 30 -428 0 -424 C -30 -428 -74 -410 -81 -366 Z" fill="{col}" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>'
                f'<path d="M -40 -430 Q 0 -446 40 -430" stroke="#b9b6c4" stroke-width="3" fill="none" opacity=".7"/>')
    if kind == 'long':
        return (f'<path d="M -86 -300 C -98 -420 -50 -468 0 -466 C 50 -468 98 -420 86 -300 L 64 -300 '
                f'C 74 -380 50 -414 0 -416 C -50 -414 -74 -380 -64 -300 Z" fill="{col}" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>')
    if kind == 'cap':
        return (f'<path d="M -82 -390 C -80 -460 80 -460 82 -390 Z" fill="{col}" stroke="{INK}" stroke-width="5"/>'
                f'<path d="M 30 -392 L 120 -388 L 116 -376 L 30 -380 Z" fill="{col}" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>')
    return ''


def person(id, x, y, s=1.0, skin='tan', shirt='#3f6aa8', pattern='plain', hair='short', hair_col='#15141b',
           pants='#1d2234', flip=False, extra=''):
    sk, skd, skl = SKINS.get(skin, SKINS['tan'])
    pid = f'{id}-pat'
    fx = -1 if flip else 1
    arm = lambda side, sx: (
        f'<g id="{id}-arm-{side}">'
        f'<path d="M {sx*36} -284 Q {sx*58} -232 {sx*56} -176" stroke="{INK}" stroke-width="20" fill="none" stroke-linecap="round"/>'
        f'<path d="M {sx*36} -284 Q {sx*58} -232 {sx*56} -176" stroke="{sk}" stroke-width="12" fill="none" stroke-linecap="round"/>'
        f'<path d="M {sx*36+sx*-2} -284 Q {sx*55} -232 {sx*53} -178" stroke="{skd}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/></g>')
    return f'''<g id="{id}"><g transform="translate({x} {y}) scale({s*fx} {s})">
  <defs>{_pattern(pid, pattern, shirt)}
    <clipPath id="{id}-headclip"><circle cx="0" cy="-372" r="78"/></clipPath>
    <radialGradient id="{id}-hg" cx=".62" cy=".32" r=".78"><stop offset="0" stop-color="{skl}"/><stop offset=".45" stop-color="{sk}"/><stop offset="1" stop-color="{skd}"/></radialGradient>
    <linearGradient id="{id}-bg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".42"/><stop offset=".55" stop-color="#000" stop-opacity=".05"/><stop offset=".85" stop-color="#fff" stop-opacity=".10"/><stop offset="1" stop-color="#000" stop-opacity=".15"/></linearGradient>
    <linearGradient id="{id}-ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient></defs>
  <ellipse cx="0" cy="6" rx="96" ry="20" fill="#000" opacity=".55" filter="url(#f-soft)"/>
  <ellipse cx="0" cy="2" rx="52" ry="8" fill="#000" opacity=".55"/>
  <g id="{id}-legs">
    <path d="M -16 -150 L -20 -6 M 16 -150 L 20 -6" stroke="{INK}" stroke-width="13" stroke-linecap="round"/>
    <path d="M -16 -150 L -20 -6 M 16 -150 L 20 -6" stroke="{pants}" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="-26" cy="-4" rx="18" ry="9" fill="{INK}"/><ellipse cx="26" cy="-4" rx="18" ry="9" fill="{INK}"/>
  </g>
  {arm('l', -1)}
  <g id="{id}-body">
    <rect x="-46" y="-300" width="92" height="156" rx="34" fill="url(#{pid})" stroke="{INK}" stroke-width="5"/>
    <rect x="-46" y="-300" width="92" height="156" rx="34" fill="url(#{id}-bg)"/>
    <rect x="-46" y="-300" width="92" height="156" rx="34" fill="url(#{id}-ag)"/>
    <path d="M -30 -290 Q 0 -278 30 -290" stroke="#000" stroke-width="10" fill="none" opacity=".18" stroke-linecap="round"/>
    <path d="M 42 -276 Q 49 -222 43 -168" stroke="#d4e2ff" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/>
  </g>
  {arm('r', 1)}
  <rect x="-10" y="-308" width="20" height="16" fill="{skd}"/>
  <g id="{id}-head">
    <ellipse cx="0" cy="-300" rx="40" ry="10" fill="#000" opacity=".35" filter="url(#f-soft2)"/>
    <circle cx="0" cy="-372" r="78" fill="url(#{id}-hg)"/>
    <g clip-path="url(#{id}-headclip)"><circle cx="0" cy="-372" r="78" fill="none" stroke="#000" stroke-width="22" opacity=".16" filter="url(#f-soft2)"/>
      <ellipse cx="0" cy="-306" rx="70" ry="22" fill="{skd}" opacity=".45" filter="url(#f-soft2)"/></g>
    <circle cx="0" cy="-372" r="78" fill="none" stroke="{INK}" stroke-width="4.5"/>
    <path d="M 46 -428 Q 78 -396 72 -346" stroke="#dbe7ff" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round"/>
    <ellipse cx="30" cy="-414" rx="14" ry="8" fill="#fff" opacity=".22" transform="rotate(-30 30 -414)"/>
    <ellipse id="{id}-blush" cx="0" cy="-346" rx="60" ry="10" fill="#ff7a7a" opacity="0"/>
    {_hair(hair, hair_col)}
    <g id="{id}-eyes">
      <ellipse cx="-27" cy="-372" rx="10" ry="13" fill="{INK}"/><ellipse cx="27" cy="-372" rx="10" ry="13" fill="{INK}"/>
      <circle cx="-23" cy="-377" r="3.6" fill="#fff"/><circle cx="31" cy="-377" r="3.6" fill="#fff"/>
      <circle cx="-30" cy="-366" r="1.6" fill="#fff" opacity=".8"/><circle cx="24" cy="-366" r="1.6" fill="#fff" opacity=".8"/>
    </g>
    <path id="{id}-brow-l" d="M -42 -398 L -14 -400" stroke="{INK}" stroke-width="6" stroke-linecap="round"/>
    <path id="{id}-brow-r" d="M 14 -400 L 42 -398" stroke="{INK}" stroke-width="6" stroke-linecap="round"/>
    <path id="{id}-m-smile" d="M -22 -336 Q 0 -314 22 -336" stroke="{INK}" stroke-width="5" fill="none" stroke-linecap="round" opacity="0"/>
    <path id="{id}-m-flat" d="M -15 -328 L 15 -328" stroke="{INK}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path id="{id}-m-sad" d="M -19 -320 Q 0 -338 19 -320" stroke="{INK}" stroke-width="5" fill="none" stroke-linecap="round" opacity="0"/>
    <ellipse id="{id}-m-open" cx="0" cy="-324" rx="11" ry="15" fill="#3a0f14" stroke="{INK}" stroke-width="4" opacity="0"/>
    <path id="{id}-m-forced" d="M -30 -336 Q 0 -322 30 -336 Q 0 -310 -30 -336 Z" fill="#f4f1ea" stroke="{INK}" stroke-width="4" stroke-linejoin="round" opacity="0"/>
    <path id="{id}-m-cry" d="M -22 -316 Q 0 -342 22 -316 Q 0 -326 -22 -316 Z" fill="#3a0f14" stroke="{INK}" stroke-width="4" stroke-linejoin="round" opacity="0"/>
    <path id="{id}-tear-l" d="M -30 -356 Q -36 -342 -30 -336 Q -24 -342 -30 -356 Z" fill="#9fd4ff" stroke="#e8f6ff" stroke-width="1.5" opacity="0"/>
    <path id="{id}-tear-r" d="M 30 -356 Q 24 -342 30 -336 Q 36 -342 30 -356 Z" fill="#9fd4ff" stroke="#e8f6ff" stroke-width="1.5" opacity="0"/>
  </g>
  {extra}
</g></g>'''


FACE_JS = r'''
const MOUTHS = ['smile', 'flat', 'sad', 'open', 'forced', 'cry'];
const MOODS = {
  happy:   { m: 'smile',  bl: [0, -8, 0],    br: [0, -8, 0],   blush: .35 },
  neutral: { m: 'flat',   bl: [0, 0, 0],     br: [0, 0, 0],    blush: 0 },
  sad:     { m: 'sad',    bl: [0, -4, -16],  br: [0, -4, 16], blush: 0 },
  cry:     { m: 'cry',    bl: [0, -8, -22],  br: [0, -8, 22], blush: .25 },
  shock:   { m: 'open',   bl: [0, -16, 0],   br: [0, -16, 0],  blush: 0 },
  forced:  { m: 'forced', bl: [0, -4, -12],  br: [0, -4, 12], blush: 0 },
};
// set a mood at time t (a 0.18 s change); brows turn about their inner ends
function face(tl, id, mood, t, d = 0.18) {
  const M = MOODS[mood];
  MOUTHS.forEach(k => tl.to(`#${id}-m-${k}`, { opacity: k === M.m ? 1 : 0, duration: d * .6 }, t));
  tl.to(`#${id}-brow-l`, { y: M.bl[1], rotation: M.bl[2], svgOrigin: '-14 -400', duration: d, ease: 'power2.out' }, t);
  tl.to(`#${id}-brow-r`, { y: M.br[1], rotation: M.br[2], svgOrigin: '14 -400', duration: d, ease: 'power2.out' }, t);
  tl.to(`#${id}-blush`, { opacity: M.blush, duration: d }, t);
}
function blink(tl, id, t) {
  tl.to(`#${id}-eyes`, { scaleY: .1, svgOrigin: '0 -372', duration: .06 }, t);
  tl.to(`#${id}-eyes`, { scaleY: 1, svgOrigin: '0 -372', duration: .08 }, t + .07);
}
// tears roll down from t for n seconds, every 0.9 s
function tears(tl, id, t, n, side = 'lr') {
  for (let k = 0; k < Math.max(1, Math.floor(n / .9)); k++) {
    [...side].forEach((sd, j) => {
      const s = t + k * .9 + j * .35, sel = `#${id}-tear-${sd}`;
      tl.fromTo(sel, { y: 0, opacity: 0 }, { keyframes: [{ opacity: 1, duration: .1 }, { y: 70, opacity: 0, duration: .7, ease: 'power1.in' }] }, s);
    });
  }
}
// small idle breathing for the whole body (finite repeats)
function breathe(tl, id, dur, amt = .012) {
  const n = Math.max(1, Math.floor(dur / 2.4));
  tl.fromTo(`#${id}-body`, { scaleY: 1 }, { scaleY: 1 + amt, svgOrigin: '0 -144', duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: n * 2 - 1 }, 0);
}
'''
