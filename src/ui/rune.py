"""The letters of the game: cut with a broad pen held aslant, as scribes did it. Every letter is a few strokes; the pen makes thick and thin by itself.
Writes docs/rune.woff (headings) and docs/book.woff (text: Lora, cut down to the letters that are used)."""
import math, sys
from pathlib import Path
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont
OUT = Path(__file__).parent.parent.parent / 'docs'
def S(x, a=0, b=7, foot=1, head=1): return ([(x - .5, b - .62)] if head else []) + [(x, b), (x, a)] + ([(x + .5, a + .62)] if foot else [])
bowl = lambda x, w=2.8, t=4.: [(x, t), (x + w - .9, t), (x + w, t - .9), (x + w, .95), (x + w - 1., 0), (x, 0)]
O = lambda x=0: [(x + 2.0, 7), (x + .8, 6.0), (x + .8, 1.0), (x + 2.2, 0), (x + 3.6, 1.0), (x + 3.6, 6.0), (x + 2.4, 7), (x + 1.9, 6.95)]
dot = lambda x, y: [(x, y), (x + .28, y + .30)]
E_ = [S(.8, .5, 7, 0), [(.8, 7), (2.9, 7), (3.4, 6.0)], [(.8, 3.7), (2.9, 3.7)], [(.8, .6), (1.5, 0), (2.7, 0), (3.5, 1.)]]
I_ = [S(.8), S(3.7), [(.8, 1.0), (3.7, 6.0)]]
C_ = [[(3.5, 5.7), (2.7, 7), (1.9, 7), (.8, 6), (.8, 1), (2, 0), (2.8, 0), (3.6, 1.2)]]
SH = [S(.8), S(2.9), S(5.0), [(.8, 0), (5., 0)]]
G = {'А': [S(3.7), [(3.7, 7), (2.9, 6.6), (.5, .1)], [(1.5, 2.5), (3.7, 2.5)]], 'Б': [S(.8, foot=0), [(.8, 7), (3.2, 7), (3.7, 6.)], bowl(.8)],
 'В': [S(.8, foot=0), [(.8, 7), (2.6, 7), (3.4, 6.2), (3.4, 4.7), (2.6, 3.9), (.8, 3.9)], [(2.6, 3.9), (3.7, 3.), (3.7, .9), (2.7, 0), (.8, 0)]], 'Г': [S(.8), [(.8, 7), (3.1, 7), (3.6, 5.8)]],
 'Д': [[(1.0, .1), (1.7, 5.4), (2.5, 7), (3.7, 7)], S(3.7, foot=0), [(.1, -1.2), (.2, 0), (4.4, 0), (4.5, -1.2)]], 'Е': E_, 'Ё': E_ + [dot(1.2, 8.4), dot(2.7, 8.4)],
 'Ж': [S(2.8), [(.5, 6.6), (1., 7), (1.1, 5.2), (2.8, 3.6)], [(2.8, 3.6), (1.1, 2.2), (.6, .2)], [(5.1, 6.9), (4.5, 5.2), (2.8, 3.6)], [(2.8, 3.6), (4.5, 2.2), (5.2, .2)]],
 'З': [[(.5, 5.8), (1.2, 7), (2.6, 7), (3.3, 6.1), (3.3, 4.7), (2.5, 3.8), (1.4, 3.8)], [(2.5, 3.8), (3.6, 2.9), (3.6, 1.), (2.5, 0), (1.3, 0), (.4, 1.1)]], 'И': I_, 'Й': I_ + [[(1.4, 9.0), (2.2, 8.3), (3.2, 9.1)]],
 'К': [S(.8), [(3.7, 6.9), (3.1, 5.2), (.8, 3.6)], [(1.6, 4.1), (3.0, 2.6), (3.6, 0), (4.1, .6)]], 'Л': [S(3.7), [(3.7, 7), (2.3, 7), (1.6, 5.6), (1.3, 1.3), (.4, 0)]], 'М': [S(.8), S(5.0), [(.8, 7), (2.9, 3.0), (5.0, 7)]],
 'Н': [S(.8), S(3.7), [(.8, 3.6), (3.7, 3.6)]], 'О': [O()], 'П': [S(.8), S(3.7), [(.8, 7), (3.7, 7)]], 'Р': [S(.8), [(.8, 7), (2.7, 7), (3.7, 6.1), (3.7, 3.9), (2.6, 2.9), (.8, 2.9)]], 'С': C_,
 'Т': [S(2.3, head=0), [(.2, 5.8), (.6, 7), (4.0, 7), (4.5, 5.8)]], 'У': [[(.2, 6.4), (.7, 7), (.8, 4.3), (1.7, 3.3), (3.6, 3.5)], [(3.2, 6.4), (3.7, 7), (3.7, 1.2), (2.6, 0), (1.2, 0), (.5, .8)]],
 'Ф': [S(2.7, -.4, 7.6), [(2.7, 6.2), (1.4, 6.2), (.6, 5.3), (.6, 2.6), (1.4, 1.6), (4.0, 1.6), (4.8, 2.6), (4.8, 5.3), (4.0, 6.2), (2.7, 6.2)]], 'Х': [[(.2, 6.4), (.8, 7), (3.5, 0), (4.1, .6)], [(3.8, 6.9), (.5, .1)], [(1.2, 3.6), (3.1, 3.6)]],
 'Ц': [S(.8, foot=0), S(3.6, foot=0), [(.8, 0), (4.3, 0), (4.4, -1.2)]], 'Ч': [[(.2, 6.4), (.7, 7), (.7, 4.4), (1.6, 3.3), (3.7, 3.6)], S(3.7)], 'Ш': SH, 'Щ': SH[:2] + [S(5., foot=0), [(.8, 0), (5.7, 0), (5.8, -1.2)]],
 'Ъ': [[(0, 5.9), (.4, 7), (1.7, 7)], S(1.7, foot=0, head=0), bowl(1.7)], 'Ы': [S(.8, foot=0), bowl(.8, 2.4), S(5.1)], 'Ь': [S(.8, foot=0), bowl(.8)],
 'Э': [[(.5, 5.7), (1.3, 7), (2.4, 7), (3.6, 6), (3.6, 1), (2.4, 0), (1.4, 0), (.5, 1.2)], [(1.5, 3.6), (3.6, 3.6)]], 'Ю': [S(.8), [(.8, 3.6), (2.6, 3.6)], O(1.9)], 'Я': [S(3.7), [(3.7, 7), (1.8, 7), (.8, 6.1), (.8, 4.4), (1.7, 3.4), (3.7, 3.4)], [(2.1, 3.4), (1.4, 1.5), (.5, .1)]],
 '0': [O()], '1': [[(.6, 5.6), (2., 7), (2., 0), (2.5, .6)]], '2': [[(.6, 5.6), (1.4, 7), (2.6, 7), (3.5, 6), (3.5, 4.6), (.6, .6)], [(.5, 0), (3.2, 0), (3.8, 1.)]], '4': [[(2.6, 7), (.4, 2.2), (4.2, 2.2)], [(3.1, 4.4), (3.1, 0), (3.6, .6)]],
 '5': [[(3.5, 7), (1.0, 7), (.9, 4.1), (2.6, 4.2), (3.6, 3.3), (3.6, 1.), (2.5, 0), (1.3, 0), (.5, 1.)]], '6': [[(3.4, 6.3), (2.6, 7), (1.9, 7), (.8, 5.8), (.8, 1.), (2., 0), (2.6, 0), (3.6, 1.), (3.6, 3.), (2.7, 3.9), (.8, 3.6)]], '7': [[(.5, 5.9), (.9, 7), (3.7, 7), (1.6, 0)]],
 '8': [[(2.1, 3.7), (.9, 4.7), (.9, 6.1), (1.9, 7), (2.6, 7), (3.4, 6.1), (3.4, 4.7), (.8, 2.7), (.8, 1.), (1.8, 0), (2.7, 0), (3.6, 1.), (3.6, 2.7), (2.1, 3.7)]], '9': [[(3.6, 3.4), (1.7, 3.1), (.8, 4.), (.8, 6.), (1.8, 7), (2.5, 7), (3.6, 6.), (3.6, 1.2), (2.5, 0), (1.6, 0), (.9, .7)]],
 'G': C_ + [[(2.4, 3.4), (3.7, 3.4), (3.7, .9)]], 'I': [S(.8)], '-': [[(.4, 3.4), (2.6, 3.4)]], '.': [dot(.6, 0)], ',': [[(.7, .4), (.5, -.9)]], '!': [[(.8, 7), (.8, 2.4)], dot(.7, 0)], '?': [[(.5, 5.7), (1.2, 7), (2.5, 7), (3.3, 6.1), (3.3, 4.8), (1.8, 3.4), (1.8, 2.3)], dot(1.7, 0)], ':': [dot(.6, .3), dot(.6, 4.)]}
G['3'] = G['З']
U, W, TH, AN = 100, 1.10, .20, math.radians(38)
NIB = [(sx * W / 2 * math.cos(AN) - sy * TH / 2 * math.sin(AN), sx * W / 2 * math.sin(AN) + sy * TH / 2 * math.cos(AN)) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
def hull(P):
    P = sorted(set((round(x, 4), round(y, 4)) for x, y in P)); c = lambda o, a, b: (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
    def half(Q):
        r = []
        for p in Q:
            while len(r) > 1 and c(r[-2], r[-1], p) <= 0: r.pop()
            r.append(p)
        return r[:-1]
    return half(P) + half(P[::-1])
def glyph(st, k):
    pen = TTGlyphPen(None); m = 0
    for s in st:
        for a, b in zip(s, s[1:]):
            h = hull([(p[0] + n[0], p[1] + n[1]) for p in (a, b) for n in NIB])[::-1]; m = max(m, max(x for x, _ in h)); q = [(round((x + .28) * U * k), round(y * U * k)) for x, y in h]; pen.moveTo(q[0]); [pen.lineTo(p) for p in q[1:]]; pen.closePath()
    return pen.glyph(), round((m + .52) * U * k)
names, cmap, gl, mt = ['.notdef', 'space'], {32: 'space'}, {}, {}
e = TTGlyphPen(None).glyph(); gl['.notdef'] = gl['space'] = e; mt['.notdef'] = mt['space'] = (300, 0)
for c, st in G.items():
    for low in ((0, 1) if c.isalpha() and c.lower() != c else (0,)):
        n = f'g{ord(c):04x}{low}'; g, w = glyph(st, .76 if low else 1.); names.append(n); gl[n] = g; mt[n] = (w, 0); cmap[ord(c.lower() if low else c)] = n
fb = FontBuilder(1000, isTTF=True); fb.setupGlyphOrder(names); fb.setupCharacterMap(cmap); fb.setupGlyf(gl); fb.setupHorizontalMetrics({n: (mt[n][0], getattr(fb.font['glyf'][n], 'xMin', 0)) for n in names}); fb.setupHorizontalHeader(ascent=960, descent=-200)
fb.setupNameTable(dict(familyName='Rune', styleName='Regular')); fb.setupOS2(sTypoAscender=960, sTypoDescender=-200, usWinAscent=1000, usWinDescent=220); fb.setupPost(); f = fb.font; f.flavor = 'woff'; f.save(OUT / 'rune.woff')
from fontTools import subset
from fontTools.varLib.instancer import instantiateVariableFont
src = '/usr/share/fonts/truetype/google-fonts/Lora-Variable.ttf'
if Path(src).exists():
    f = instantiateVariableFont(TTFont(src), dict(wght=560)); o = subset.Options(layout_features=['kern', 'liga', 'lnum'], hinting=False); s = subset.Subsetter(o); s.populate(unicodes=[*range(32, 127), *range(0x400, 0x460), 0xab, 0xbb, 0x2013, 0x2014, 0x2026, 0xd7, 0x2212, 0x2039, 0x203a, 0x201c, 0x201d, 0x201e]); s.subset(f); f.flavor = 'woff'; f.save(OUT / 'book.woff')
print((OUT / 'rune.woff').stat().st_size, (OUT / 'book.woff').stat().st_size)
