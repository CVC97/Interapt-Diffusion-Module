"""Generate the module's drawn figures (opaque white background, so they read the same in dark mode).
Colour means quantity: the dye (methylene blue) has one tone everywhere, the same as the simulation's (DYE in
frontend/src/app/shared/diffusion-sim/diffusion-draw.ts); filter levels, fluxes and apparatus outlines are graphite;
the light is the lamp's yellow. Labelling figures use graphite only.
Usage: python3 tools/make_figures.py frontend/src/assets/images"""
import math, sys, os

OUT = sys.argv[1]
NAVY = 'rgb(21,50,104)'       # text
DYE = 'rgb(38,64,214)'        # methylene blue, as in the simulation
GRAPH = 'rgb(59,59,58)'       # graphite: outlines, levels, fluxes
GREY = 'rgb(135,135,134)'     # construction lines
PALE = 'rgb(236,238,242)'
GLASS = 'rgb(160,170,182)'
METAL = 'rgb(135,141,150)'
LIGHT = 'rgb(253,166,66)'     # the lamp's light
LIGHT_TEXT = 'rgb(176,96,10)'
FONT = 'font-family="Helvetica, Arial, sans-serif"'

COLOURS = {'navy': NAVY, 'graph': GRAPH, 'dye': DYE, 'light': LIGHT, 'grey': GREY}


def svg(w, h, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">\n'
            f'<defs>{markers()}</defs>\n'
            f'<rect width="{w}" height="{h}" fill="white"/>\n{body}\n</svg>\n')


def markers():
    out = ''
    for name, col in COLOURS.items():
        out += (f'<marker id="arr-{name}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" '
                f'orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="{col}"/></marker>')
    return out


def key_of(col):
    return next(k for k, c in COLOURS.items() if c == col)


def arrow(x1, y1, x2, y2, col, w=3, both=False):
    start = f' marker-start="url(#arr-{key_of(col)})"' if both else ''
    return (f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{col}" stroke-width="{w}" '
            f'stroke-linecap="round" marker-end="url(#arr-{key_of(col)})"{start}/>')


def line(x1, y1, x2, y2, col=GRAPH, w=2, dash=''):
    d = f' stroke-dasharray="{dash}"' if dash else ''
    return f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{col}" stroke-width="{w}"{d}/>'


def polyline(pts, col, w=2, dash='', fill='none'):
    d = f' stroke-dasharray="{dash}"' if dash else ''
    p = ' '.join(f'{x:.1f},{y:.1f}' for x, y in pts)
    return f'<polyline points="{p}" fill="{fill}" stroke="{col}" stroke-width="{w}"{d} stroke-linejoin="round" stroke-linecap="round"/>'


def rect(x, y, w, h, fill='none', stroke=GRAPH, sw=2, rx=0, opacity=1):
    return (f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{rx}" fill="{fill}" '
            f'fill-opacity="{opacity}" stroke="{stroke}" stroke-width="{sw}"/>')


def circle(cx, cy, r, fill='none', stroke=GRAPH, sw=2):
    return f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'


def text(x, y, s, col=NAVY, size=18, anchor='start', style='normal', weight='normal'):
    return (f'<text x="{x:.1f}" y="{y:.1f}" fill="{col}" font-size="{size}" font-style="{style}" font-weight="{weight}" '
            f'text-anchor="{anchor}" {FONT}>{s}</text>')


def sym(x, y, s, sub=None, col=NAVY, size=18, anchor='start'):
    """an italic symbol with an optional upright subscript"""
    t = s + (f'<tspan font-size="{size * 0.68:.0f}" font-style="normal" dy="{size * 0.25:.0f}">{sub}</tspan>' if sub else '')
    return text(x, y, t, col, size, anchor, style='italic')


def marker(x, y, n):
    """numbered marker for a labelling task"""
    return circle(x, y, 13, 'white', GRAPH, 2.2) + text(x, y + 6, str(n), GRAPH, 17, 'middle', weight='bold')


def write(name, content):
    path = os.path.join(OUT, name)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w') as f:
        f.write(content)
    print('wrote', path)


def conc(u, s):
    """c/c₀ for the layered liquids, s = √(4Dt) in mm"""
    if s == 0:
        return 1.0 if u < 0 else 0.0 if u > 0 else 0.5
    return 0.5 * (1 - math.erf(u / s))


def resistor(x, y, w=44, h=16):
    return rect(x - w / 2, y - h / 2, w, h, 'white', GRAPH, 2)


# ── Bild 8.3, redrawn: the setup ─────────────────────────────────────────────

def setup(numbered):
    W, H = 860, 400
    b = []
    beam_y = 150
    b.append(rect(190, 330, 650, 14, PALE, METAL, 1.5))                      # optical bench
    # the light: lamp → slit → lens → cuvette → grey filter → photoresistor
    b.append(f'<polygon points="726,{beam_y - 30} 640,{beam_y - 5} 640,{beam_y + 5} 726,{beam_y + 30}" fill="{LIGHT}" fill-opacity="0.45"/>')
    b.append(rect(224, beam_y - 4, 416, 8, LIGHT, 'none', 0, opacity=0.45))
    # Hg lamp and slit
    b.append(rect(752, 95, 76, 110, 'rgb(70,72,76)', GRAPH, 2, rx=6))
    b.append(text(790, 158, 'Hg', 'white', 20, 'middle', weight='bold'))
    b.append(line(790, 205, 790, 330, METAL, 6))
    b.append(rect(726, 98, 10, 46, GRAPH, GRAPH, 1))
    b.append(rect(726, 156, 10, 46, GRAPH, GRAPH, 1))
    b.append(line(731, 202, 731, 330, METAL, 4))
    # lens
    b.append(f'<path d="M640,{beam_y - 48} Q660,{beam_y} 640,{beam_y + 48} Q620,{beam_y} 640,{beam_y - 48} Z" '
             f'fill="rgb(220,235,245)" stroke="{GRAPH}" stroke-width="2"/>')
    b.append(line(640, beam_y + 48, 640, 330, METAL, 4))
    # cuvette on its height adjustment: dye layered on water
    cx, top, bot = 470, 60, 270
    surface, interface = top + 18, top + 70
    span = bot - 4 - surface
    b.append(f'<defs><linearGradient id="dye" x1="0" y1="0" x2="0" y2="1">'
             f'<stop offset="0" stop-color="{DYE}" stop-opacity="0.85"/>'
             f'<stop offset="{(interface - 12 - surface) / span:.3f}" stop-color="{DYE}" stop-opacity="0.85"/>'
             f'<stop offset="{(interface + 18 - surface) / span:.3f}" stop-color="{DYE}" stop-opacity="0"/>'
             f'<stop offset="1" stop-color="{DYE}" stop-opacity="0"/></linearGradient></defs>')
    b.append(rect(cx - 26, surface, 52, span, 'rgb(240,246,252)', 'none', 0))
    b.append(rect(cx - 26, surface, 52, span, 'url(#dye)', 'none', 0))
    b.append(rect(cx - 28, top, 56, bot - top, 'none', GLASS, 3))
    b.append(rect(cx - 30, bot, 60, 16, METAL, GRAPH, 1.5))
    b.append(rect(cx - 9, bot + 16, 18, 44, METAL, GRAPH, 1.5))
    b.append(rect(cx + 44, 175, 14, 150, 'white', GRAPH, 1.5))             # the height scale
    for i in range(16):
        y = 180 + i * 9.4
        b.append(line(cx + 44, y, cx + 44 + (9 if i % 5 == 0 else 5), y, GRAPH, 1))
    b.append(arrow(cx + 76, 216, cx + 76, 176, GRAPH, 2.5, both=True))
    # grey filter (in the beam for nulling) and the photoresistor
    b.append(rect(300, beam_y - 30, 10, 60, 'rgb(150,150,150)', GRAPH, 1.5))
    b.append(line(305, beam_y + 30, 305, 330, METAL, 4))
    b.append(rect(204, beam_y - 22, 20, 44, 'rgb(90,90,90)', GRAPH, 2, rx=4))
    b.append(line(214, beam_y + 22, 214, 330, METAL, 4))
    # the bridge as a box (its circuit is p4's figure)
    b.append(rect(24, 70, 150, 170, 'white', GRAPH, 2, rx=6))
    b.append(resistor(64, 110))
    b.append(text(64, 96, 'R', GRAPH, 14, 'middle', style='italic'))
    b.append(circle(110, 155, 16, 'white', GRAPH, 2))
    b.append(text(110, 160, 'A', GRAPH, 15, 'middle', weight='bold'))
    b.append(rect(54, 196, 90, 12, 'white', GRAPH, 2))
    b.append(text(99, 226, 'PO', GRAPH, 13, 'middle', style='italic'))
    b.append(line(174, 120, 204, 140, GRAPH, 1.5))
    b.append(line(174, 200, 204, 162, GRAPH, 1.5))

    if numbered:
        for x, y, n in [(640, 74, 1), (470, 34, 2), (560, 250, 3), (305, 96, 4), (214, 100, 5), (99, 48, 6)]:
            b.append(marker(x, y, n))
    else:
        b.append(text(790, 82, 'Hg-Lampe', NAVY, 17, 'middle'))
        b.append(text(731, 226, 'Spalt', NAVY, 15, 'middle'))
        b.append(text(640, 84, 'Linse L', NAVY, 17, 'middle'))
        b.append(text(470, 48, 'Küvette K', NAVY, 17, 'middle'))
        for i, s in enumerate(['Höhen-', 'verstellung', 'mit Skala']):
            b.append(text(cx + 94, 200 + 18 * i, s, NAVY, 15))
        b.append(text(305, 106, 'Graufilter', NAVY, 15, 'middle'))
        b.append(text(214, 208, 'Photo-', NAVY, 15, 'middle'))
        b.append(text(214, 226, 'widerstand PW', NAVY, 15, 'middle'))
        b.append(text(99, 58, 'Messbrücke W', NAVY, 17, 'middle'))
        b.append(text(560, 136, 'Lichtstreifen', LIGHT_TEXT, 15, 'middle'))
        b.append(text(cx - 36, interface - 18, 'Methylen-', NAVY, 14, 'end'))
        b.append(text(cx - 36, interface - 2, 'blau', NAVY, 14, 'end'))
        b.append(text(cx - 36, 236, 'Wasser', NAVY, 14, 'end'))
    b.append(text(24, 384, 'schematisch, nicht maßstäblich', GREY, 13))
    return svg(W, H, '\n'.join(b))


# ── the measuring programme: two cuvettes, two stopwatches ───────────────────

def timeline():
    W, H = 860, 310
    left, right = 120, 830
    tmax = 110
    X = lambda t: left + (right - left) * t / tmax
    b = []
    rows = {1: 110, 2: 200}
    b.append(text(left - 14, rows[1] + 6, 'Küvette 1', NAVY, 17, 'end', weight='bold'))
    b.append(text(left - 14, rows[2] + 6, 'Küvette 2', NAVY, 17, 'end', weight='bold'))
    ay = 268
    b.append(line(left, ay, right, ay, GRAPH, 1.5))
    for t in range(0, tmax + 1, 10):
        b.append(line(X(t), ay, X(t), ay + 7, GRAPH, 1.5))
        b.append(text(X(t), ay + 24, str(t), GRAPH, 13, 'middle'))
    b.append(text(right, ay - 10, 'Zeit auf Stoppuhr 1 / min (ungefähr)', GRAPH, 13, 'end'))
    FILL = 'rgb(214,222,248)'

    def bar(row, t1, t2, label):
        y = rows[row]
        return rect(X(t1), y - 16, X(t2) - X(t1), 32, FILL, GRAPH, 1.5, rx=4) + \
            text((X(t1) + X(t2)) / 2, y + 6, label, NAVY, 14, 'middle')

    def waiting(row, t1, t2):
        return line(X(t1), rows[row], X(t2), rows[row], GREY, 2, '6 5')

    def start(row, t, label, anchor='start'):
        y = rows[row]
        return (f'<polygon points="{X(t):.1f},{y - 20} {X(t) - 7:.1f},{y - 32} {X(t) + 7:.1f},{y - 32}" fill="{GRAPH}"/>'
                + text(X(t) - (8 if anchor == 'start' else 0), y - 40, label, GRAPH, 13, anchor))

    b.append(start(1, 0, 'Abgleich c₀/16, schichten, Stoppuhr 1 starten'))
    b.append(bar(1, 0, 30, 'Messung (1): c₀/16 verfolgen'))
    b.append(waiting(1, 30, 100))
    b.append(text(X(65), rows[1] - 8, 'beiseitegestellt, Stoppuhr 1 läuft weiter', GREY, 13, 'middle'))
    b.append(bar(1, 100, 108, '(4)'))
    b.append(text(X(104), rows[1] + 40, '≈ 100 min', GRAPH, 12, 'middle'))
    b.append(start(2, 35, 'Abgleich c₀/32, schichten, Stoppuhr 2 starten', 'middle'))
    b.append(bar(2, 35, 65, 'Messung (2): c₀/32 verfolgen'))
    b.append(waiting(2, 65, 75))
    b.append(bar(2, 75, 82, '(3)'))
    b.append(text(X(78.5), rows[2] + 40, '≈ 40 min auf Stoppuhr 2', GRAPH, 12, 'middle'))
    return svg(W, H, '\n'.join(b))


# ── Bild 8.2 a/b, redrawn on the lab's scale ─────────────────────────────────

def axes(b, left, top, w, h, xr, yr, xticks, yticks, xlabel, ylabel):
    fmt = lambda v: f'{v:g}'.replace('.', ',')
    X = lambda v: left + (v - xr[0]) / (xr[1] - xr[0]) * w
    Y = lambda v: top + h - (v - yr[0]) / (yr[1] - yr[0]) * h
    for v in xticks:
        b.append(line(X(v), top, X(v), top + h, 'rgb(228,230,234)', 1))
        b.append(text(X(v), top + h + 20, fmt(v), GRAPH, 13, 'middle'))
    for v in yticks:
        b.append(line(left, Y(v), left + w, Y(v), 'rgb(228,230,234)', 1))
        b.append(text(left - 8, Y(v) + 5, fmt(v), GRAPH, 13, 'end'))
    b.append(rect(left, top, w, h, 'none', GRAPH, 1.5))
    b.append(xlabel(left + w / 2, top + h + 44))
    b.append(ylabel(left - 50, top + h / 2))
    return X, Y


def rotated(x, y, inner):
    return f'<g transform="rotate(-90 {x:.1f} {y:.1f})">{inner}</g>'


def profiles():
    W, H = 620, 380
    b = []
    X, Y = axes(b, 74, 24, 516, 290, (-4, 4), (0, 1), range(-4, 5), [0, 0.25, 0.5, 0.75, 1],
                lambda x, y: sym(x - 30, y, 'u') + text(x - 18, y, ' / mm', NAVY, 15),
                lambda x, y: rotated(x, y, sym(x, y, 'c/c', '0', NAVY, 17, 'middle')))
    styles = [(0, '', 2.5), (1, '10 5', 2.8), (2, '2 6', 3.2)]
    for s, dash, w in styles:
        if s == 0:
            pts = [(X(-4), Y(1)), (X(0), Y(1)), (X(0), Y(0)), (X(4), Y(0))]
        else:
            pts = [(X(u), Y(conc(u, s))) for u in [i / 50 for i in range(-200, 201)]]
        b.append(polyline(pts, DYE, w, dash))
    lx, ly = 400, 56
    b.append(rect(lx - 12, ly - 22, 192, 92, 'white', 'rgb(228,230,234)', 1))
    for i, (s, dash, w) in enumerate(styles):
        y = ly + i * 26
        b.append(line(lx, y, lx + 40, y, DYE, w, dash))
        b.append(text(lx + 50, y + 5, f'√(4<tspan font-style="italic">Dt</tspan>) = {s} mm', NAVY, 14))
    return svg(W, H, '\n'.join(b))


def erf_plot():
    W, H = 620, 400
    b = []
    X, Y = axes(b, 74, 24, 516, 300, (0, 2), (0, 1), [i / 5 for i in range(11)], [i / 10 for i in range(11)],
                lambda x, y: sym(x, y, 'y', None, NAVY, 17, 'middle'),
                lambda x, y: rotated(x, y, text(x, y, 'erf(<tspan font-style="italic">y</tspan>)', NAVY, 16, 'middle')))
    for i in range(41):
        b.append(line(X(i / 20), 324, X(i / 20), 319, GRAPH, 1))
    b.append(polyline([(X(y), Y(math.erf(y))) for y in [i / 200 for i in range(401)]], GRAPH, 2.8))
    # only the worked example (c₀/4): erf(y) = 0,5 at y ≈ 0,48. Never c₀/16 or c₀/32 (spoiler rule 2).
    y4 = 0.4769
    b.append(polyline([(X(0), Y(0.5)), (X(y4), Y(0.5)), (X(y4), Y(0))], GREY, 1.8, '6 4'))
    b.append(circle(X(y4), Y(0.5), 5, 'white', GRAPH, 2.2))
    b.append(text(X(y4) + 12, Y(0.5) + 22, 'erf(<tspan font-style="italic">y</tspan>) = 0,5 bei <tspan font-style="italic">y</tspan> ≈ 0,48', NAVY, 14))
    return svg(W, H, '\n'.join(b))


def layer():
    """the balance of a thin layer between x and x + dx"""
    W, H = 620, 330
    b = []
    left, right = 150, 470
    y1, y2 = 120, 210
    b.append(f'<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">'
             f'<stop offset="0" stop-color="{DYE}" stop-opacity="0.8"/><stop offset="1" stop-color="{DYE}" stop-opacity="0.06"/>'
             f'</linearGradient></defs>')
    b.append(rect(left, 30, right - left, 270, 'url(#g)', 'none', 0))
    b.append(line(left, 30, left, 300, GLASS, 3))
    b.append(line(right, 30, right, 300, GLASS, 3))
    b.append(rect(left, y1, right - left, y2 - y1, 'white', GRAPH, 2, opacity=0.4))
    b.append(arrow(310, 58, 310, y1 - 4, GRAPH, 4.5))
    b.append(arrow(310, y2 - 2, 310, y2 + 46, GRAPH, 3))
    b.append(text(326, 96, '<tspan font-style="italic">j</tspan>(<tspan font-style="italic">x</tspan>)', 'white', 20, weight='bold'))
    b.append(text(326, y2 + 34, '<tspan font-style="italic">j</tspan>(<tspan font-style="italic">x</tspan> + d<tspan font-style="italic">x</tspan>)', NAVY, 20))
    b.append(text(right + 16, y1 + 5, 'x', NAVY, 18, style='italic'))
    b.append(text(right + 16, y2 + 5, 'x + dx', NAVY, 18, style='italic'))
    b.append(text(left - 14, (y1 + y2) / 2 - 6, 'dünne', NAVY, 15, 'end'))
    b.append(text(left - 14, (y1 + y2) / 2 + 14, 'Schicht', NAVY, 15, 'end'))
    b.append(arrow(570, 50, 570, 290, GRAPH, 2))
    b.append(text(582, 174, 'x', NAVY, 18, style='italic'))
    b.append(text(left + 10, 52, 'mehr Farbstoff', 'white', 14))
    b.append(text(left + 10, 290, 'weniger Farbstoff', NAVY, 14))
    return svg(W, H, '\n'.join(b))


# ── the bridge ───────────────────────────────────────────────────────────────

def bridge():
    W, H = 640, 400
    b = []
    L, Rx, top, bot = 120, 500, 110, 250
    mid = (L + Rx) / 2
    b.append(line(L, top, Rx, top, GRAPH, 2.2))
    b.append(line(L, top, L, bot, GRAPH, 2.2))
    b.append(line(Rx, top, Rx, bot, GRAPH, 2.2))
    b.append(resistor((L + mid) / 2, top, 70, 22))
    b.append(sym((L + mid) / 2, top - 22, 'R', None, NAVY, 20, 'middle'))
    px = (mid + Rx) / 2
    b.append(resistor(px, top, 70, 22))
    b.append(text(px - 4, top - 22, 'PW', NAVY, 18, 'end', weight='bold'))
    b.append(arrow(px + 64, top - 70, px + 14, top - 18, LIGHT, 3))
    b.append(arrow(px + 88, top - 58, px + 36, top - 12, LIGHT, 3))
    b.append(text(px + 70, top - 78, 'Licht', LIGHT_TEXT, 15))
    # the potentiometer and its wiper
    b.append(line(L, bot, Rx, bot, GRAPH, 2.2))
    b.append(rect(L + 50, bot - 11, Rx - L - 100, 22, 'white', GRAPH, 2.2))
    b.append(text(L + 40, bot + 40, 'PO', NAVY, 18, 'middle', weight='bold'))
    b.append(arrow(mid + 30, bot + 30, mid + 30, bot + 13, GRAPH, 2.2))
    # the ammeter between the midpoints
    b.append(line(mid, top, mid, 152, GRAPH, 2.2))
    b.append(circle(mid, 172, 20, 'white', GRAPH, 2.2))
    b.append(text(mid, 178, 'A', NAVY, 18, 'middle', weight='bold'))
    b.append(line(mid, 192, mid, 214, GRAPH, 2.2))
    b.append(line(mid, 214, mid + 30, 214, GRAPH, 2.2))
    b.append(line(mid + 30, 214, mid + 30, bot - 12, GRAPH, 2.2))
    b.append(line(mid + 30, bot + 30, mid + 30, bot + 40, GRAPH, 2.2))
    # supply
    b.append(line(L, bot, L, 334, GRAPH, 2.2))
    b.append(line(Rx, bot, Rx, 334, GRAPH, 2.2))
    b.append(line(L, 334, mid - 8, 334, GRAPH, 2.2))
    b.append(line(mid + 8, 334, Rx, 334, GRAPH, 2.2))
    b.append(line(mid - 8, 316, mid - 8, 352, GRAPH, 2.5))
    b.append(line(mid + 8, 322, mid + 8, 346, GRAPH, 5))
    b.append(text(mid, 380, '10 V', NAVY, 17, 'middle'))
    for x, y in [(L, top), (Rx, top), (L, bot), (Rx, bot), (mid, top)]:
        b.append(circle(x, y, 4, GRAPH, GRAPH, 1))
    return svg(W, H, '\n'.join(b))


if __name__ == '__main__':
    write('p1_setup/aufbau.svg', setup(False))
    write('p1_setup/aufbau_beschriften.svg', setup(True))
    write('p1_setup/zeitplan.svg', timeline())
    write('p3_fick/profile.svg', profiles())
    write('p3_fick/erf.svg', erf_plot())
    write('p3_fick/schicht.svg', layer())
    write('p4_bridge/bruecke.svg', bridge())
