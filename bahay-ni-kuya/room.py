"""Lit perspective rooms and shared SVG filters (soft shadows, glow, bloom, depth of field, surface texture).
room(id, ...) -> an SVG group {id}-room filling 1080x1920, with {id}-dust motes inside (animate them with dust() from DUST_JS).
SHARED_DEFS goes once in index.html; every scene's SVG references its filters by id."""
import math

SHARED_DEFS = '''<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <filter id="f-soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
  <filter id="f-soft2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
  <filter id="f-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22"/></filter>
  <filter id="f-bloom" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur in="SourceGraphic" stdDeviation="10" result="b"/>
    <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="f-dof" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3.2"/></filter>
  <filter id="f-dof2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="16"/></filter>
  <filter id="f-tex" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012 .9" numOctaves="3" seed="4"/>
    <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .5 0"/></filter>
  <filter id="f-tex2" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".6" numOctaves="2" seed="9"/>
    <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .35 0"/></filter>
  <linearGradient id="g-cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <linearGradient id="g-shaft" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
</defs></svg>'''


def _h(i, k=0):
    v = math.sin(i * 12.9898 + k * 78.233) * 43758.5453
    return v - math.floor(v)


def room(id, wall='#2b3152', side='#1b2038', floor='#3a2a20', ceil='#151829', light='#ffd59a', lamp=True,
         window=None, moon='#9fb4ff', boards=True, dust=24, lampx=540, warm=.55):
    """The floor line is at y=1180; the back wall spans x 170..910, y 330..1180. window: None | 'left' | 'right'."""
    L, R, T, B, yl = 170, 910, 330, 1180, 1447
    p = [f'<g id="{id}-room"><defs>',
         f'<radialGradient id="{id}-wl" cx=".5" cy=".05" r=".9"><stop offset="0" stop-color="{light}" stop-opacity="{warm}"/>'
         f'<stop offset=".6" stop-color="{light}" stop-opacity="{warm * .25:.3f}"/><stop offset="1" stop-color="{light}" stop-opacity="0"/></radialGradient>',
         f'<linearGradient id="{id}-sl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity=".1"/></linearGradient>',
         f'<linearGradient id="{id}-sr" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity=".1"/></linearGradient>',
         f'<linearGradient id="{id}-fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".10"/><stop offset=".35" stop-color="#000" stop-opacity=".05"/>'
         f'<stop offset="1" stop-color="#000" stop-opacity=".62"/></linearGradient>',
         '</defs>',
         f'<rect x="0" y="0" width="1080" height="1920" fill="{ceil}"/>',
         f'<rect x="{L}" y="{T}" width="{R - L}" height="{B - T}" fill="{wall}"/>',
         f'<rect x="{L}" y="{T}" width="{R - L}" height="{B - T}" filter="url(#f-tex)" opacity=".35"/>',
         f'<polygon points="0,0 {L},{T} {L},{B} 0,{yl}" fill="{side}"/><polygon points="0,0 {L},{T} {L},{B} 0,{yl}" fill="url(#{id}-sl)"/>',
         f'<polygon points="1080,0 {R},{T} {R},{B} 1080,{yl}" fill="{side}"/><polygon points="1080,0 {R},{T} {R},{B} 1080,{yl}" fill="url(#{id}-sr)"/>',
         f'<polygon points="0,0 1080,0 {R},{T} {L},{T}" fill="{ceil}"/>',
         f'<polygon points="{L},{B} {R},{B} 1380,1920 -300,1920" fill="{floor}"/>']
    if boards:
        for k in range(1, 12):
            xb = L + (R - L) * k / 12; xf = -300 + 1680 * k / 12
            p.append(f'<line x1="{xb:.1f}" y1="{B}" x2="{xf:.1f}" y2="1920" stroke="#000" stroke-width="{1.5 + 2.5 * abs(k - 6) / 6:.2f}" opacity=".28"/>')
        for k, y in enumerate([1215, 1270, 1350, 1470, 1640, 1880]):
            p.append(f'<line x1="-300" y1="{y}" x2="1380" y2="{y}" stroke="#000" stroke-width="{1 + k * .6:.1f}" opacity=".12"/>')
    p.append(f'<polygon points="{L},{B} {R},{B} 1380,1920 -300,1920" filter="url(#f-tex2)" opacity=".5"/>')
    p.append(f'<polygon points="{L},{B} {R},{B} 1380,1920 -300,1920" fill="url(#{id}-fg)"/>')
    p.append(f'<rect x="{L}" y="{B - 26}" width="{R - L}" height="26" fill="#000" opacity=".28"/>')
    p.append(f'<g filter="url(#f-soft)" opacity=".8"><line x1="{L}" y1="{T}" x2="{L}" y2="{B}" stroke="#000" stroke-width="30"/>'
             f'<line x1="{R}" y1="{T}" x2="{R}" y2="{B}" stroke="#000" stroke-width="30"/><line x1="{L}" y1="{T}" x2="{R}" y2="{T}" stroke="#000" stroke-width="30"/>'
             f'<line x1="{L}" y1="{B}" x2="{R}" y2="{B}" stroke="#000" stroke-width="22"/></g>')
    if window:
        if window == 'left':
            wp, sh, gx = '40,520 130,560 130,860 40,900', '40,520 130,560 760,1560 300,1920 -200,1920', 85
        else:
            wp, sh, gx = '1040,520 950,560 950,860 1040,900', '1040,520 950,560 320,1560 780,1920 1280,1920', 995
        p.append(f'<polygon points="{wp}" fill="{moon}" opacity=".85"/><polygon points="{wp}" fill="none" stroke="#05060b" stroke-width="10"/>')
        p.append(f'<circle cx="{gx}" cy="710" r="200" fill="{moon}" opacity=".35" filter="url(#f-glow)"/>')
        p.append(f'<polygon id="{id}-shaft" points="{sh}" fill="url(#g-shaft)" opacity=".22" filter="url(#f-dof2)" style="mix-blend-mode:screen"/>')
    if lamp:
        x = lampx
        p.append(f'<rect x="{L}" y="{T}" width="{R - L}" height="{B - T}" fill="url(#{id}-wl)"/>')
        p.append(f'<line x1="{x}" y1="0" x2="{x}" y2="{T + 30}" stroke="#05060b" stroke-width="4"/>')
        p.append(f'<path d="M {x - 60} {T + 70} Q {x} {T + 10} {x + 60} {T + 70} Z" fill="#11131c" stroke="#05060b" stroke-width="4"/>')
        p.append(f'<ellipse cx="{x}" cy="{T + 70}" rx="44" ry="10" fill="{light}" filter="url(#f-bloom)"/>')
        p.append(f'<polygon id="{id}-cone" points="{x - 50},{T + 72} {x + 50},{T + 72} {x + 420},1500 {x - 420},1500" fill="url(#g-cone)" opacity=".16" '
                 f'filter="url(#f-dof2)" style="mix-blend-mode:screen"/>')
        p.append(f'<ellipse cx="{x}" cy="1330" rx="460" ry="120" fill="{light}" opacity=".22" filter="url(#f-glow)" style="mix-blend-mode:screen"/>')
    if dust:
        p.append(f'<g id="{id}-dust" fill="#fff" style="mix-blend-mode:screen">')
        for i in range(dust):
            p.append(f'<circle cx="{200 + _h(i) * 680:.0f}" cy="{420 + _h(i, 1) * 900:.0f}" r="{.8 + _h(i, 2) * 2.6:.1f}" opacity="{.25 + _h(i, 3) * .5:.2f}"/>')
        p.append('</g>')
    p.append('</g>')
    return ''.join(p)


DUST_JS = r'''
function dust(tl, sel, D) {
  document.querySelectorAll(sel + ' circle').forEach((c, i) => {
    const h = (k) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
    tl.fromTo(c, { x: 0, y: 0 }, { x: (h(5) - .5) * 80, y: -40 - h(6) * 90, duration: D, ease: 'sine.inOut' }, 0);
  });
}
'''
