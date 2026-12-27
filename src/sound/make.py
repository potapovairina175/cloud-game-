"""Build every sound of the game and pack it into docs/art/fx.bin (the fight) and docs/art/mus.bin (the band).

Usage: python3 make.py [name ...]     (needs numpy, scipy and ffmpeg)
"""
import json, struct, subprocess, sys, zlib
from pathlib import Path
from lab import *
HERE = Path(__file__).parent; ART = HERE.parent.parent / 'docs' / 'art'; REF = json.loads((HERE / 'levels.json').read_text())
FX, MUS = {}, {}
def fx(k, n, like=None, db=0.): return lambda f: FX.__setitem__(k, (n, f, like or k, db))


# ---- steel in the air, steel in the body
@fx('swing', 4)
def _(): return done(air(.46, u(.12, .16), .075, 380, u(2300, 2900), 1, 1.05, .45))
@fx('heavy', 4)
def _(): return done(air(.78, .24, .12, 150, u(1000, 1250), 1, 1.05, .7) + .35 * air(.78, .25, .07, 600, 3600, 1, .9, .2))
@fx('hit', 5)
def _():
    b = buf(.55); body(b, 0, 72, 230, .042, 1.0, 9, .004); add(b, paint(.09, lambda t, f: gate(t) * np.exp(-np.maximum(t, 0) / .016) * bell(f, 1300, 1.3)), .001, 1.3); flesh(b, .012, .16, .42, 300, 1700, 130); cracks(b, .004, .035, 5, .34)
    f, a, d = blade(u(520, 640), 8, .07); add(b, ring(.3, f, a, d, .0004), 0, .10); return done(room(b, .10, .5), 1.7)
@fx('gore', 4)
def _():
    b = buf(1.0); body(b, 0, 52, 190, .075, 1.0, 10, .006); add(b, paint(.12, lambda t, f: gate(t) * np.exp(-np.maximum(t, 0) / .024) * bell(f, 720, 1.2)), .001, .9); cracks(b, .005, .13, 13, .5, (420, 2600), .006); flesh(b, .02, .40, .75, 240, 1300, 85); drops(b, .18, .6, 13, .22); return done(room(b, .10, .6), 1.8)
@fx('bones', 4)
def _():
    b = buf(.5); cracks(b, 0, .17, 17, .8, (520, 3000), .006); snap(b, .002, 1, (380, 2200), .010, 7); body(b, .002, 90, 260, .03, .55); return done(room(b, .12, .5), 1.4)
@fx('sever', 4)
def _():
    b = buf(1.15); f, a, d = blade(u(430, 500), 9, .16); add(b, ring(.8, f, a, d, .0003), 0, .20); add(b, air(.2, .02, .05, 500, 3000, 1, .7, .1), 0, .30); body(b, .022, 46, 180, .095, 1.15, 11, .006); add(b, paint(.14, lambda t, f: gate(t) * np.exp(-np.maximum(t, 0) / .026) * bell(f, 780, 1.25)), .022, 1.); cracks(b, .024, .10, 14, .62, (400, 2700), .007); flesh(b, .05, .46, .72, 220, 1250, 75); drops(b, .28, .7, 15, .2); return done(room(b, .13, .8), 1.9)
@fx('pierce', 5)
def _():
    b = buf(.6); f, a, d = blade(u(560, 700), 8, .10); add(b, ring(.4, f, a, d, .0004), 0, .16); add(b, paint(.10, lambda t, f: hill(t, .03, .025) * bell(f, 2600, .7)), 0, .30); body(b, .022, 66, 220, .05, 1.); cracks(b, .024, .04, 6, .4); flesh(b, .04, .22, .60, 280, 1500, 110); return done(room(b, .1, .5), 1.7)
@fx('tear', 5)
def _():
    b = buf(.62); n = N(.42); r = np.cumsum(np.interp(np.arange(n) / n, [0, 1], [150, 60]) * R.uniform(.3, 1.7, n) / SR); k = np.exp(-(r % 1) * 5) * np.interp(np.floor(r) % 40, np.arange(40), R.uniform(.15, 1, 40)); x = filt(R.standard_normal(n), 500, 4600) * k * np.exp(-np.linspace(0, 2.4, n)); add(b, x / np.abs(x).max(), 0, .8); flesh(b, .02, .36, .7, 260, 1300, 90); body(b, 0, 80, 220, .035, .4); return done(room(b, .08, .5), 1.3)


@fx('chew', 6, 'gore', -1.)
def _():
    """jaws shut on meat and bone, once"""
    b = buf(.6); body(b, 0, 85, 300, .04, .8, 10, .005); snap(b, .003, .9, (420, 2100), .014, 8, .35); cracks(b, .01, .13, 9, .75, (420, 2700), .007); flesh(b, .02, .30, .75, 300, 1500, 85); add(b, slap(.09, 560), .085, .4); return done(b, 1.6)


# ---- iron, oak, mail
def strike(f1, f2, d, dur=1.1, wet=.22):
    b = buf(dur)
    for i, (f0, g) in enumerate(((f1, 1.), (f2, .75))): f, a, dd = blade(f0, 10, d * u(.85, 1.2), .32); add(b, ring(dur - .02, f, a, dd, .00016), i * u(.0005, .002), g)
    f, a, dd = plate(u(310, 420), 60, 1, .7, 12000, 14, .006, .35); add(b, ring(.5, f, a, dd, .0002), 0, .45); e = N(.012); add(b, filt(R.standard_normal(e), 1800, 9000) * np.exp(-np.arange(e) / (e * .16)), 0, 1.5); body(b, 0, 110, 300, .028, .9); return done(room(b, wet, 1.2), 1.5)
@fx('clang', 5)
def _(): return strike(u(300, 360), u(395, 470), .16)
@fx('parry', 4)
def _():
    b = strike(u(236, 262), u(330, 362), .42, 2.0, .34); add(b, paint(.28, lambda t, f: hill(t, .05, .07) * bell(f, 3300, .5)), .01, .16); return done(b, 1.1)
@fx('plate', 5, 'clang', -2.)
def _():
    b = buf(.8); f, a, d = plate(u(150, 200), 110, 1, u(.55, .8), 7500, 26, .007, .55); x = ring(.45, f, a, d, .0009); add(b, x / np.abs(x).max(), 0, 1.); f, a, d = plate(u(290, 380), 70, 1, .7, 9000, 34, .009, .5); x = ring(.3, f, a, d, .0005); add(b, x / np.abs(x).max(), u(.004, .012), .5); body(b, .001, 66, 210, .05, .95); rattle(b, .02, .20, 9, .26); return done(room(b, .14, .7), 1.6)
@fx('oak', 5, 'clang', 0.)
def _():
    b = buf(.7); f, a, d = plate(u(112, 140), 60, 1, .8, 3600, 30, .055, .55); x = ring(.4, f, a, d, .0016); add(b, x / np.abs(x).max(), 0, 1.); body(b, 0, 80, 240, .045, .7); cracks(b, .002, .03, 4, .30, (500, 2200), .006); f, a, d = plate(u(420, 560), 26, 1, .6, 8000, 40, .012, .4); add(b, ring(.2, f, a, d, .0004), .001, .10); rattle(b, .03, .12, 4, .10); return done(room(b, .14, .7), 1.6)
@fx('split', 3, 'gore', -1.)
def _():
    b = buf(1.35); f, a, d = plate(105, 60, 1, .8, 3000, 24, .05, .5); x = ring(.5, f, a, d, .0016); add(b, x / np.abs(x).max(), 0, .9); body(b, 0, 60, 200, .07, .8); cracks(b, .0, .20, 30, 1., (320, 2600), .009); rubble(b, .28, .75, 12, .42, (240, 1500)); f, a, d = plate(520, 40, 1, .6, 9000, 14, .008, .4); add(b, ring(.5, f, a, d, .0004), u(.4, .5), .12); return done(room(b, .16, .8), 1.7)
@fx('dull', 3)
def _():
    b = buf(.4); body(b, 0, 80, 230, .045, 1, 8, .007); f, a, d = plate(150, 24, 1, .8, 1400, 34, .08, .8); x = ring(.2, f, a, d, .003); add(b, x / np.abs(x).max(), 0, .4); return done(room(b, .12, .5), 1.4)
@fx('tick', 4)
def _():
    b = buf(.2); snap(b, 0, 1, (900, 2600), .009, 6, .35); snap(b, .012, .4, (1200, 3200), .006, 5, .3); return done(room(b, .16, .4))
@fx('shing', 4)
def _():
    b = buf(1.0); f, a, d = blade(u(610, 700), 10, .30, .1); n = N(.34); e = filt(R.standard_normal(n), 1500, 9000) * np.sin(np.linspace(0, np.pi, n)) ** 1.4; h = ring(.6, f, a, d, .0002); x = fftconvolve(e, h)[:N(1.)]; add(b, x / np.abs(x).max(), 0, 1.); add(b, e / np.abs(e).max(), 0, .22); return done(room(b, .22, 1.2))
@fx('tink', 2)
def _():
    b = buf(.6); s = 0.; g = 1.; f0 = u(800, 1900); r = u(.5, .95)
    for k in range(5):
        f, a, d = plate(f0, 18, 1, r, 13000, 22, .006, .3); add(b, ring(.25, f, a, d, .0002), s, g); s += u(.05, .12) * .8 ** k; g *= .55
    return done(room(b, .22, .9))
@fx('chain', 3)
def _():
    b = buf(.95); rattle(b, 0, .62, 30, 1., (700, 1900), .022, 1.2); rattle(b, 0, .5, 14, .6, (420, 800), .03, 1.2); add(b, paint(.6, lambda t, f: np.exp(-np.maximum(t, 0) * 4) * bell(f, 3800, .7)), 0, .16); return done(room(b, .16, .8))
@fx('anvil', 3)
def _():
    b = buf(1.4); f, a, d = blade(u(268, 292), 10, .42, .25); add(b, ring(1.3, f, a, d, .0002), 0, 1); f, a, d = plate(210, 80, 1, .7, 9000, 10, .005, .4); add(b, ring(.8, f, a, d, .0003), 0, .5); body(b, 0, 90, 240, .03, 2.); return done(room(b, .3, 1.6), 1.4)
@fx('mail', 5, 'thud', 0.)
def _():
    b = buf(.85); body(b, 0, 52, 190, .07, 1., 10, .007); add(b, paint(.16, lambda t, f: gate(t) * np.exp(-np.maximum(t, 0) / .035) * bell(f, 420, 1.)), 0, .6); f, a, d = plate(u(170, 230), 60, 1, .65, 5000, 36, .012, .6); x = ring(.3, f, a, d, .0012); add(b, x / np.abs(x).max(), .004, .5); rattle(b, .01, .42, 22, .30, (800, 2400), .018); return done(room(b, .12, .7), 1.5)


# ---- earth and bodies
@fx('step', 5)
def _():
    b = buf(.36); body(b, 0, 64, 200, .030, 1., 8, .006); add(b, paint(.09, lambda t, f: gate(t) * np.exp(-np.maximum(t, 0) / .02) * bell(f, 620, 1.)), .002, .45)
    for i in range(14): snap(b, .004 + R.random() ** 1.5 * .15, .12 * u(.1, 1) ** 1.6, (1400, 5200), .0025, 4, 1.)
    return done(room(b, .14, .7), 1.2)
@fx('thud', 5)
def _():
    b = buf(.7); body(b, 0, 48, 180, .075, 1., 10, .009); add(b, paint(.22, lambda t, f: gate(t) * np.exp(-np.maximum(t, 0) / .05) * bell(f, 380, 1.1)), 0, .75); flesh(b, .02, .2, .18, 240, 900, 60); body(b, u(.09, .14), 60, 200, .05, .32); return done(room(b, .12, .7), 1.5)
@fx('slam', 4)
def _():
    b = buf(2.0); body(b, 0, 31, 120, .22, 1.2, 14, .008); body(b, .004, 70, 260, .09, .9, 10, .004); add(b, paint(.5, lambda t, f: gate(t) * (np.exp(-np.maximum(t, 0) / .035) * bell(f, 1100, 1.4) + .8 * np.exp(-np.maximum(t, 0) / .16) * bell(f, 210, 1.))), 0, 1.1); cracks(b, .003, .10, 16, .6, (260, 1800), .012); rubble(b, .08, 1.3, 60, .55, (170, 1900)); return done(room(b, .22, 1.5), 1.9)
@fx('spear', 5)
def _():
    b = buf(.85); body(b, 0, 60, 220, .06, .9); cracks(b, 0, .11, 13, .9, (340, 2300), .010); add(b, paint(.3, lambda t, f: hill(t, .06, .06) * bell(f, 900 * (1 + 5 * np.clip(t, 0, .3)), .6)), 0, .5); flesh(b, .03, .2, .35); rubble(b, .05, .5, 20, .4, (300, 2400)); return done(room(b, .14, .8), 1.5)
@fx('dash', 4)
def _():
    b = air(.72, .19, .12, 200, 1600, 1., 1.05, .6, 1.8); body(b, .015, 60, 180, .035, .55); m = N(.5); fl = np.maximum(0, np.sin(np.cumsum(R.uniform(.6, 1.4, m)) * 2 * np.pi * 21 / SR)) ** 2; e = filt(R.standard_normal(m), 260, 1900) * fl * np.sin(np.linspace(0, np.pi, m)); add(b, e / np.abs(e).max(), .06, .30); return done(room(b, .12, .7))
@fx('rise', 4)
def _():
    b = buf(1.3)
    for i in range(16):
        s = u(0, 1.05); body(b, s, 90, 260, .022, .4 * u(.3, 1), 6, .005)
    rattle(b, 0, 1.1, 14, .22, (900, 2400), .015, 1.); add(b, paint(1.25, lambda t, f: np.sin(np.pi * np.clip(t / 1.25, 0, 1)) * bell(f, 420, .9)), 0, .5); return done(room(b, .3, 1.2))


# ---- hurt, dying
@fx('hurt', 5)
def _():
    b = buf(.85); body(b, 0, 50, 180, .09, 1.1, 10, .006); flesh(b, .01, .24, .5, 260, 1300, 90); add(b, paint(.14, lambda t, f: gate(t) * np.exp(-np.maximum(t, 0) / .03) * bell(f, 640, 1.1)), 0, .7); body(b, .20, 42, 110, .07, .45, 6, .012); return done(room(b, .16, .8), 1.7)
def bright(v, g=2.4):
    """a frightened throat is tight: it rings high, where the ear is keenest"""
    v = v + g * filt(v, 1700, 6500, 1) + .10 * filt(R.standard_normal(len(v)), 2200, 8000, 1) * np.abs(v); return v / np.abs(v).max()
def wander(d, rate, sd):
    """a throat out of control: the pitch is thrown about, never in time"""
    k = int(d * rate) + 4; z = R.normal(0, sd, k); return lambda x: np.interp(x, np.linspace(0, 1, k), z)
def gasp(d, up=1):
    """air dragged in through a clenched throat"""
    x = paint(d, lambda t, f: np.sin(np.pi * np.clip(t / d, 0, 1)) ** .8 * (bell(f, 1000 + 500 * t / d, .35) + .8 * bell(f, 2300 + 600 * t / d, .3) + .4 * bell(f, 4200, .4))); k = N(d); g = 1 - .5 * (.5 + .5 * np.sin(2 * np.pi * np.cumsum(R.uniform(.5, 1.5, k) * 31) / SR)); return x[:k] * g[:len(x[:k])] / np.abs(x).max()
def yell(d, f0, lift, path, size=1.03, cut=.93, crack=0., rasp=.55, on=.018, ag=0.):
    """a scream, not a moan: the throat is thrown open at once, the note climbs and is held there by force, tears, and is cut off. No breath in it and no sinking at the end: sinking is what makes a moan"""
    w1, w2, w3 = wander(d, 9, .030 + .035 * ag), wander(d, 34, .030 + .022 * ag), wander(d, 26, .22 + .16 * ag); cr = u(.45, .75)
    f = lambda x: f0 * np.interp(x, [0, .05, .16, .34, cut, 1], [.72, .96, 1 + lift * .7, 1 + lift, 1 + lift * .82, 1 + lift * .55]) * (1 + w1(x) + w2(x) + (.035 + .030 * ag) * np.sin(2 * np.pi * u(6, 10) * x * d) * np.clip(x * 3 - .6, 0, 1)) * np.where((x > cr) & (x < cr + .10), 1 + crack, 1)
    e = lambda x: np.clip(x * d / on, 0, 1) * np.clip((1 - x) / (1 - cut), 0, 1) ** .7 * np.clip(1 - .5 * np.abs(w3(x)), .5, 1) * np.interp(x, [0, .12, .5, 1], [.86, 1, .97, .90])
    v = throat(d, f, e, path, size, .05, lambda x: .30 + .16 * ag + .30 * x, lambda x: .10 + .14 * ag * x + .20 * ((x > cr) & (x < cr + .16)), 1., .016, .85)
    n = len(v); t = T(n); x = t / d; F = f(np.linspace(0, 1, n)); ph = 2 * np.pi * np.cumsum(F) / SR; q = np.interp(t, np.arange(int(d * 90) + 4) / 90, R.normal(0, 1, int(d * 90) + 4))
    g = 1 - rasp * (.30 + .30 * np.clip(x * 2.2, 0, 1)) * (.5 + .5 * np.sin(ph / 2 + .9 * q)) - rasp * .22 * (.5 + .5 * np.sin(ph / 3 + 1.7 * q)); y = v * g  # false cords beat against the true ones: that is the rasp
    y = np.tanh(y / np.abs(y).max() * 3.2); y = filt(y, 330, None, 1); y = y + 1.7 * filt(y, 2200, 5200, 1); z = filt(R.standard_normal(n), 2400, 8500, 1); z /= np.abs(z).max(); y = y / np.abs(y).max() + .30 * z * np.abs(v); return y / np.abs(y).max()
def snatch(d=.05):
    """the throat shuts: what is left of the cry"""
    n = N(d); y = filt(R.standard_normal(n + 300), 500, 2600)[300:] * np.exp(-np.linspace(0, 5, n)); return y / np.abs(y).max()
def gurgle(d):
    """blood in the throat: what is left of the voice comes through it in bubbles"""
    n = N(d); f = u(105, 140); v = throat(d, lambda x: f * (1 - .25 * x), lambda x: np.clip(x / .06, 0, 1) * (1 - x) ** .8, 'Oo', .90, .5, .8, .4, .8, .05); r = np.cumsum(np.repeat(R.uniform(13, 34, n // 1200 + 2), 1200)[:n]) / SR; v = v * (.12 + .88 * (.5 + .5 * np.sin(2 * np.pi * r)) ** 2.2) + .22 * filt(R.standard_normal(n), 300, 1900) * np.abs(v); return v / np.abs(v).max()
def ends(v, g=.22, wet=0.):
    if wet: k = N(.035); v = v.copy(); v[-k:] *= np.linspace(1, .3, k); return np.concatenate([v, gurgle(u(.24, .42)) * wet, buf(.05)])
    b = np.concatenate([v, buf(.10)]); return add(b, snatch(u(.035, .07)), len(v) / SR - .012, g)
@fx('scream', 9)
def _(): k = R.integers(5); return done(ends(yell(u(.62, 1.10), (205, 230, 255, 280, 305)[k] * u(.95, 1.05), u(.10, .26), ['AAA', 'aAA', 'AAa', 'eAA', 'AaA'][R.integers(5)], u(.86, .94), u(.86, .95), u(-.26, .30) * (R.random() < .8), u(.62, .88), ag=u(.6, 1.)), wet=.42 * (R.random() < .55)), 1.3)
@fx('grunt', 7, 'scream', -1.)
def _():
    """a blow knocks one hard shout out of him"""
    return done(ends(yell(u(.17, .30), u(165, 230), u(.10, .24), ['aA', 'AO', 'eA', 'Aa'][R.integers(4)], u(.89, .96), u(.68, .80), 0, u(.55, .85), .010), .35), 1.4)
@fx('caught', 9, 'scream', 1.)
def _():
    """he is lifted by the throat, or feels the teeth: the longest scream there is; it climbs until the voice splits"""
    k = R.integers(4); f0 = (220, 245, 270, 300)[k] * u(.95, 1.05); s = u(.87, .94); v = yell(u(1.05, 1.50), f0, u(.24, .42), ['AAA', 'aAAA', 'AAAa', 'eAAA'][k], s, u(.90, .96), u(.18, .42) * (1 if R.random() < .5 else -1), u(.70, .92), ag=1.)
    if R.random() < .45: v = np.concatenate([v, buf(u(.05, .09)), .85 * yell(u(.34, .60), f0 * u(1.0, 1.15), .25, 'AA', s, .85, -.2, .9, ag=1.)])
    return done(ends(v, wet=.5 * (R.random() < .6)), 1.3)
@fx('fear', 12, 'scream', -2.)
def _():
    """those who still stand: shouts of alarm and short screams, never a sigh"""
    k = R.integers(3)
    if k == 0: v = yell(u(.24, .38), u(195, 260), u(.20, .36), ['eA', 'aA', 'oA'][R.integers(3)], u(.96, 1.04), .82, 0, .45, .012)
    elif k == 1: v = yell(u(.45, .75), u(235, 310), u(.10, .24), ['AA', 'aAA'][R.integers(2)], u(1., 1.08), .90, u(0, .25), .55)
    else: f = u(180, 235); v = np.concatenate([yell(u(.15, .20), f, .2, 'aA', 1., .75, 0, .5, .010), buf(u(.05, .09)), yell(u(.26, .42), f * u(1.1, 1.25), .3, 'AA', 1., .85, 0, .6, .010)])
    return done(ends(v, .15), 1.25)
@fx('heart', 3, 'heart', 4.)
def _():
    """two dull knocks from within the chest; the upper part is for the phone, which cannot give the deep"""
    b = buf(.72)
    for s, g in ((0, 1.), (.21, .68)): body(b, s, 46, 130, .06, g, 8, .012); body(b, s, 130, 380, .038, g * .85, 8, .007); add(b, slap(.05, 300), s, g * .30)
    return done(b, 2.4)
@fx('sip', 3)
def _():
    b = buf(.34); flesh(b, .02, .26, 1., 260, 1100, 60); return done(filt(b, None, 7000))


# ---- fire, glass, magic, strings
@fx('orb', 4)
def _():
    b = buf(1.25); f0 = u(300, 340); ex = R.standard_normal(N(1.25)) * np.sin(np.linspace(0, np.pi, N(1.25))) ** 1.2
    for q in (1, 1.498, 2.0, 2.76, 4.07, 5.4): h = ring(.5, [f0 * q, f0 * q * 1.006], [1, 1], [.10, .10], .0005); x = fftconvolve(ex, h)[:len(b)]; b += x / np.abs(x).max() / q ** .7
    b += .8 * paint(1.25, lambda t, f: np.sin(np.pi * np.clip(t / 1.25, 0, 1)) * bell(f, 1700, .9)); return done(room(b, .4, 1.6))
@fx('pop', 4)
def _():
    b = buf(1.1)
    for i in range(34):
        f, a, d = plate(u(1500, 4200), 12, 1, u(.4, .9), 15000, 30, .006, .15); x = ring(.16, f, a, d, .0001); add(b, x / np.abs(x).max(), R.random() ** 2.2 * .55, u(.08, 1) ** 1.7 * .7)
    e = N(.02); add(b, filt(R.standard_normal(e), 1200, 9000) * np.exp(-np.arange(e) / (e * .2)), 0, 1.); body(b, 0, 90, 260, .04, .6); add(b, paint(.8, lambda t, f: gate(t) * np.minimum(1, np.maximum(t, 0) / .04) * np.exp(-np.maximum(t, 0) / .20) * bell(f, 460, 1.1)), .02, .9); return done(room(b, .2, .9), 1.3)
@fx('bow', 5)
def _():
    b = buf(.6); snap(b, 0, .8, (300, 1500), .012, 7, .4); add(b, pluck(.4, u(92, 108), .5, .90), .001, .8); add(b, air(.42, .09, .07, 700, 2600, 1, .55, .1), .02, .55); body(b, 0, 110, 260, .02, .5); return done(room(b, .14, .7))
@fx('sizzle', 3)
def _():
    b = paint(2.2, lambda t, f: gate(t) * np.exp(-np.maximum(t, 0) * 1.7) * (bell(f, 4200, .9) + .5 * bell(f, 900, .8)))
    b *= filt(np.repeat(R.uniform(.3, 1.4, N(2.2) // 300 + 1), 300)[:len(b)], None, 90, 1); b /= np.abs(b).max()
    for i in range(60): snap(b, R.random() ** 1.7 * 1.8, u(.05, 1) ** 2 * .8, (1200, 5200), .002, 4, 1.)
    add(b, paint(.7, lambda t, f: gate(t) * np.exp(-np.maximum(t, 0) * 7) * bell(f, 240, .9)), 0, .8); return done(room(b, .12, .7))
@fx('omen', 3)
def _():
    b = buf(1.3); f, a, d = plate(u(96, 104), 120, 1, .93, 4200, 2.6, .005, .25); x = ring(1.25, f, a, d, .002); add(b, x / np.abs(x).max(), 0, 1); body(b, 0, 60, 170, .08, .7); return done(room(b, .3, 1.6), 1.6)
@fx('toll', 2)
def _():
    f0 = u(97, 103); q = np.array([.5, 1, 1.183, 1.506, 2., 2.514, 2.662, 3.011, 4.166, 5.433, 6.796, 8.215]); f = np.concatenate([f0 * q, f0 * q * 1.0035 + .3]); a = np.tile([.8, .7, .9, .4, 1., .3, .45, .5, .4, .3, .2, .14], 2); d = np.tile([2.6, 1.9, 1.7, 1., 1.3, .8, .7, .6, .45, .3, .22, .16], 2); b = ring(4.6, f, a, d, .0004); body(b, 0, 190, 700, .02, 1.5); return done(room(b, .3, 2.), 1.3)
@fx('horn', 2)
def _():
    e = lambda t: np.interp(t, [0, .10, .5, 1.9, 2.5, 3.], [0, .55, .8, 1., .55, 0]); f = 87.3; b = brass(3.1, f, e, 3, 9, .85, 1.1) + .8 * brass(3.1, f * 1.4983, lambda t: e(t - .02) * .8, 2, 9, .9, 1.); return done(room(np.concatenate([b, buf(.9)]), .55, 2.4, 0, 2200), 1.5, .94, .3)
@fx('choir', 2)
def _():
    b = sum(choir(4.2, 440 * 2 ** ((m - 69) / 12), 'uoAo', 6, .7, 1.4) for m in (45, 52, 57, 60)); return done(room(np.concatenate([b, buf(.9)]), .6, 2.4, 0, 2200), 1.2, .94, .4)
@fx('stab', 4)
def _():
    e = lambda t: np.clip(t / .012, 0, 1) * np.exp(-t / .16); b = buf(1.3)
    for f in (55, 110, 130.8, 164.8, 220): add(b, bowed(.7, f, e, 4, scratch=.09), 0, .6 / np.sqrt(f / 55))
    add(b, brass(.7, 110, e, 3), 0, .25 * np.abs(b).max() / 6); b /= np.abs(b).max(); add(b, skin(1., 62, .22), 0, .5); return done(room(b, .32, 1.6), 1.4)
@fx('drum', 4)
def _():
    b = buf(1.7)
    for i in range(4): add(b, skin(1.5, u(54, 58), .34, u(.6, 1), .005), u(0, .014))
    return done(room(b, .30, 1.7), 1.9)
@fx('tom', 4)
def _():
    b = buf(1.0)
    for i in range(3): add(b, skin(.9, u(92, 99), .19, u(.6, 1), .003, .04, .35), u(0, .012))
    return done(room(b, .26, 1.4), 1.6)


# ---- the god of horror: axe, hands, darkness
@fx('zclaw', 5)
def _(): return done(air(.82, u(.20, .24), .14, 125, u(760, 920), 1, 1.05, .9) + .35 * air(.82, .22, .08, 600, 3400, 1, .9, .15), 1.2)
@fx('zreap', 4)
def _():
    b = buf(1.15); body(b, 0, 40, 160, .12, 1.3, 12, .007); f, a, d = plate(u(120, 150), 60, 1, .6, 5000, 26, .012, .55); x = ring(.35, f, a, d, .001); add(b, x / np.abs(x).max(), 0, .35); add(b, paint(.18, lambda t, f: gate(t) * np.exp(-np.maximum(t, 0) / .03) * bell(f, 640, 1.3)), .001, 1.1); cracks(b, .003, .16, 20, .7, (300, 2200), .010); flesh(b, .03, .5, .8, 200, 1100, 65); drops(b, .3, .7, 12, .18); return done(room(b, .13, .8), 2.)
@fx('zstab', 5)
def _():
    b = buf(.62); body(b, 0, 62, 220, .05, 1.); add(b, paint(.09, lambda t, f: gate(t) * np.exp(-np.maximum(t, 0) / .014) * bell(f, 1100, 1.)), 0, .8); cracks(b, .003, .06, 9, .6, (420, 2600), .007); flesh(b, .03, .26, .65, 260, 1300, 95); return done(room(b, .1, .6), 1.7)
@fx('zcrush', 5)
def _():
    b = buf(1.1); body(b, 0, 38, 150, .12, 1.3, 12, .007); cracks(b, .002, .15, 22, .8, (280, 2000), .012); f, a, d = plate(u(150, 190), 60, 1, .65, 5000, 28, .012, .55); x = ring(.35, f, a, d, .001); add(b, x / np.abs(x).max(), .002, .45); add(b, paint(.2, lambda t, f: gate(t) * np.exp(-np.maximum(t, 0) / .035) * bell(f, 560, 1.2)), 0, 1.); flesh(b, .04, .4, .6, 200, 1000, 70); rubble(b, .1, .6, 16, .22); return done(room(b, .14, .9), 2.)
@fx('zdash', 4)
def _():
    b = air(1.0, .30, .22, 180, 1100, 1, 1.05, .6, 1.5); w = throat(.8, lambda x: 60 + 0 * x, lambda x: np.sin(np.pi * x) ** 1.5, 'uhu', .8, 1., 0, 0, .1); s = filt(R.standard_normal(N(.8)), 200, 5000) * np.sin(np.linspace(0, np.pi, N(.8))) ** 2; b += np.pad(.12 * s / np.abs(s).max() + .10 * w, (0, len(b) - len(s))); return done(room(b, .28, 1.5))
@fx('zomut', 3)
def _():
    b = buf(2.1); body(b, 0, 32, 130, .22, 1.2, 12, .012); add(b, paint(1.9, lambda t, f: np.sin(np.pi * np.clip(t / 1.9, 0, 1)) ** .8 * (bell(f, 130, .7) + .4 * bell(f, 520 * (1 + .4 * np.sin(t * 7)), .35))), 0, .9)
    for i in range(6): v = throat(u(.5, .9), 80, lambda x: np.sin(np.pi * x) ** 1.4, ['uOh', 'heo', 'oau'][i % 3], u(.85, 1.1), 1., 0, 0, .1); w = filt(R.standard_normal(len(v)), 400, 4200) * np.abs(v); add(b, w / np.abs(w).max(), u(.1, 1.1), .22)
    return done(room(b, .3, 1.8), 1.7)
@fx('zthorn', 4)
def _():
    b = buf(1.2); body(b, 0, 48, 170, .09, 1.)
    for i in range(10): s = .02 + i * .018 + u(0, .012); snap(b, s, u(.4, 1), (300, 1900), .014, 7, .6); add(b, paint(.09, lambda t, f: hill(t, .03, .025) * bell(f, u(900, 1900), .4)), s, .25)
    rubble(b, .06, .8, 24, .35, (260, 2000)); return done(room(b, .16, 1.), 1.6)
def lashy(dark):
    b = air(.8, .20, .12, 240 if dark else 320, 1500 if dark else 2200, 1, .8, .5); flesh(b, .06, .5, .5 if dark else .8, 220, 900 if dark else 1300, 55); body(b, .22, 70, 200, .03, .4); return done(room(b, .14, .8))
@fx('zrope', 4)
def _(): return lashy(1)
@fx('lash', 5, 'chain')
def _(): return lashy(0)
def whisper(dur, path, size, env, c=(250, 5200)):
    v = throat(dur, 70, env, path, size, 1.6, 0, 0, .05); return v
@fx('zsoul', 3)
def _():
    d = 1.3; n = N(d); x = np.linspace(0, 1, n); e = lambda x: x ** 1.5 * np.clip((1 - x) * 12, 0, 1); s = paint(d, lambda t, f: e(np.clip(t / d, 0, 1)) * (bell(f, 520 + 500 * t, .30) + .7 * bell(f, 1250 + 500 * t, .22) + .35 * bell(f, 2700, .3) + .5 * bell(f, 190, .6))); v = throat(d, lambda x: 88 * (1.15 - .3 * x), e, 'uoa', .82, .5, .4, .3, .3); return done(room(s / np.abs(s).max() + .45 * v, .4, 1.8), 1.3)
@fx('zbub', 4)
def _():
    b = buf(.95)
    for i in range(26):  # a blister closes: its note climbs, but the thick skin over it eats everything clear
        f, d, s = np.exp(u(np.log(85), np.log(330))), u(.03, .10), u(0, .62); k = N(d); t = T(k); q = np.sin(2 * np.pi * np.cumsum(f * (1 + .7 * (t / d) ** 2)) / SR) * np.exp(-t / d * 3.2) * np.clip(t / .004, 0, 1) + .5 * filt(R.standard_normal(k), f * 1.5, f * 5) * np.exp(-t / d * 5); add(b, q, s, u(.15, 1) ** 1.6 * (150 / f) ** .3)
    flesh(b, 0, .8, .7, 160, 700, 30); return done(room(filt(b, None, 4200), .1, .6), 1.4)
@fx('zbite', 5)
def _():
    b = buf(.95); body(b, 0, 55, 210, .06, 1.1); snap(b, 0, 1., (420, 1700), .016, 8, .6); snap(b, .006, .8, (380, 1500), .016, 8, .5); cracks(b, .02, .20, 22, .75, (380, 2500), .008); flesh(b, .05, .5, .8, 220, 1200, 70); drops(b, .3, .5, 8, .15); return done(room(b, .1, .6), 1.8)
@fx('zroar', 3)
def _():
    d = 2.2; e = lambda x: np.clip(x / .10, 0, 1) * np.where(x < .55, 1, np.exp(-np.maximum(0, x - .55) * 5)); y = buf(d)
    for k, g, p in ((1, 1, 'oAao'), (1.013, .8, 'OaAo'), (.5, .7, 'uoOu')): y += g * throat(d, lambda x: 66 * k * np.interp(x, [0, .15, .5, 1], [.85, 1.12, 1.02, .72]), e, p, .74, lambda x: .35 + .3 * x, .55, .35, .8, .035, 1.2)
    y += .5 * paint(d, lambda t, f: e(np.clip(t / d, 0, 1)) * (bell(f, 420, .5) + .5 * bell(f, 1100, .5))) ; return done(room(np.concatenate([y, buf(.4)]), .4, 2., 0, 2200), 2., .94, .2)
@fx('zhurt', 4)
def _():
    v = throat(.62, lambda x: 84 * np.interp(x, [0, .15, 1], [1.05, 1.2, .7]), lambda x: np.clip(x / .05, 0, 1) * (1 - x) ** 1.5, 'aOu', .78, .4, .5, .35, .7, .03, 1.15); b = np.concatenate([v * .8, buf(.25)]); body(b, 0, 48, 170, .08, 1.); flesh(b, .01, .2, .35); return done(room(b, .22, 1.1), 1.7)
@fx('zglass', 3)
def _():
    f0 = 587.33; q = np.array([1, 1.004, 2.32, 2.33, 4.25, 6.63, .5]); b = ring(2.4, f0 * q, [1, .8, .45, .3, .16, .07, .35], [.75, .7, .42, .4, .2, .12, .6], .003); return done(room(b, .35, 2.))
@fx('zvoice', 2)
def _(): return done(room(np.concatenate([choir(2.3, 73.42, 'uao', 6, .25, .9, .14, .9), buf(.6)]), .5, 2.2, 0, 2200), 1.2, .94, .3)
@fx('zsub', 2)
def _():
    b = skin(1.3, 47, .30, 1, .009, .06, .18); return done(room(b, .22, 1.5), 2.2)
@fx('zsuck', 3, 'zbub', -1.)
def _():
    """air dragged down a hole: it swells, climbs and is swallowed; many mouths breathe in at once"""
    d = 2.1; e = lambda t: np.clip(t / d, 0, 1); g = lambda x: np.sin(np.pi * np.clip(x, 0, 1) ** 1.35) ** 1.3
    b = paint(d, lambda t, f: g(e(t)) * (bell(f, 420 + 900 * e(t) ** 1.6, .50) + .55 * bell(f, 1150 + 1500 * e(t) ** 1.6, .38) + .16 * bell(f, 3600, .5))); b = b / np.abs(b).max()
    for i in range(3): v = gasp(u(.5, .8)); add(b, v * np.linspace(.4, 1, len(v)), u(.1, 1.15), .20)
    return done(room(b, .16, 1.0), 1.1)
@fx('groan', 3)
def _():
    n = N(1.9); r = np.cumsum(np.interp(np.arange(n) / n, np.linspace(0, 1, 9), R.uniform(22, 75, 9)) * R.uniform(.7, 1.3, n) / SR); ex = np.exp(-(r % 1) * 9) * np.interp(np.floor(r) % 60, np.arange(60), R.uniform(.3, 1, 60)); f, a, d = plate(190, 40, 1, .8, 2600, 30, .05, .4); x = fftconvolve(ex - ex.mean(), ring(.3, f, a, d, .0006))[:n] * np.sin(np.linspace(0, np.pi, n)) ** .7; return done(room(x, .2, 1.))


# ================================================================ the band: every note played once, in a stone hall
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def note(k, roots, n, db=0.): return lambda f: MUS.__setitem__(k, (roots, n, f, db))
@note('lon', (33, 38, 43, 48, 53), 1)
def _(m):
    e = lambda t: np.interp(t, [0, .10, .4, 1.9, 2.5], [0, .8, 1, .85, 0]); f = hz(m); return done(room(np.concatenate([bowed(2.5, f, e, 8, 5.2, 8, 8, .8, .03, 3, .05) + .4 * bowed(2.5, f * 2, e, 5, 5.5, 9, 8, .8, .03, 4, .05), buf(.5)]), .34, 1.9), 1.3, .94, .25)
@note('bra', (33, 38, 43, 48, 53, 58, 63), 1)
def _(m):
    e = lambda t: np.interp(t, [0, .035, .12, .5, 1.3, 2.], [0, 1, .78, .62, .55, 0]); f = hz(m); return done(room(np.concatenate([brass(2., f, e, 4, 6, 1., 1.15) + .5 * brass(2., f / 2, e, 2, 6, .7, .9), buf(.6)]), .38, 2.), 1.4, .94, .3)
@note('cho', (45, 50, 55, 60), 1)
def _(m): return done(room(np.concatenate([choir(3.0, hz(m), 'OAO', 10, .16, .7), buf(.6)]), .45, 2.2, 0, 2400), 1.2, .94, .35)
@note('hum', (45, 50, 55, 60), 1)
def _(m): return done(room(np.concatenate([choir(3.6, hz(m), 'uou', 9, .8, 1.3, .16), buf(.6)]), .5, 2.4, 0, 2000), 1., .94, .4)
@note('cel', (45, 50, 55, 60, 65), 1)
def _(m):
    e = lambda t: np.interp(t, [0, .07, .35, 1.3, 2.], [0, .75, 1, .8, 0]); return done(room(np.concatenate([bowed(2., hz(m), e, 2, 5.5, 13, 4, .85, .008, 11, .06, .22), buf(.5)]), .36, 2.), 1.3, .94, .25)
from scipy.special import jn_zeros, jv
MODES = [(m, z) for m in range(12) for z in jn_zeros(m, 6)]
def hide(dur, f, d=.5, hard=.5, at=.3, slack=.03, box=(), rough=.0):
    """a real war drum: a cowhide on a hoop. Every way a round skin can move, weighed by where the stick lands; the edge modes die in a blink, the belly of oak speaks after them. hard: 0 a padded beater, 1 a bare stick"""
    n = N(dur); t = T(n); y = np.zeros(n); j0 = 2.4048
    for m, z in MODES:
        q = f * (z / j0) ** (.94 if m else 1.) * (1 + R.normal(0, .010))
        if q > 5200: continue
        a = abs(jv(m, z * at)) * (1 if m else .8) / (1 + (q / (260 + 1500 * hard)) ** 1.5); dd = d / (1 + 1.1 * (z / j0 - 1) ** 1.15 + (q / 900) ** 1.3) * u(.8, 1.2); k = min(n, int(dd * 8 * SR) + 64); tt = t[:k]
        ph = 2 * np.pi * q * (tt + slack * .11 * (1 - np.exp(-tt / .055)) * hard); y[:k] += a * np.exp(-tt / dd) * (np.sin(ph) + (.5 * np.sin(ph * 1.012 + 1) if m else 0))
    c = max(4, int((.0075 - .006 * hard) * SR)); p = np.sin(np.pi * (np.arange(c) + .5) / c) ** 2; y = fftconvolve(y, p / p.sum())[:n]; y /= np.abs(y).max()
    k = N(.09); e = filt(R.standard_normal(k + 300), 250, 900 + 3600 * hard)[300:] * (np.exp(-np.arange(k) / SR / .0045) + .16 * np.exp(-np.arange(k) / SR / .022)); add(y, e / np.abs(e).max(), .0004, .30 + .45 * hard)
    for q, g, dq in box: add(y, ring(.3, [q * u(.97, 1.03)], [1], [dq], .002), .002, g)
    if rough: k = N(.12); e = filt(R.standard_normal(k), 900, 5200) * np.exp(-np.arange(k) / SR / .030); add(y, e / np.abs(e).max(), .003, rough)
    return y / np.abs(y).max()
YARD = {}
def yard(x, g=.5, tail=.55):
    """a walled yard: a few hard answers of stone and a short cold tail. It is what makes a drum large"""
    if not YARD:
        r = np.random.default_rng(5); n = N(1.3); t = T(n); h = filt(r.standard_normal(n), 120, 2600, 1) * np.exp(-t * 6.2) * np.clip((t - .03) / .06, 0, 1); h /= np.sqrt((h ** 2).sum()); YARD['t'] = h; k = np.zeros(N(.12))
        for s_, a_ in ((.013, .5), (.021, -.42), (.034, .36), (.047, -.30), (.066, .25), (.091, -.18)): k[int(s_ * SR)] = a_
        YARD['e'] = filt(k, None, 3200, 1)
    y = np.concatenate([x, buf(.35)]); return y + g * fftconvolve(y, YARD['e'])[:len(y)] + tail * g * fftconvolve(y, YARD['t'])[:len(y)] * .5
@note('tai', (0,), 7)
def _(m):
    """the great drum of the march, struck by two men who are never quite together"""
    y = hide(1.5, u(58, 63), .34, u(.45, .65), u(.22, .38), .05, ((168, .20, .05), (246, .12, .035))); b = add(np.zeros(len(y)), y); add(b, hide(1.4, u(66, 71), .26, u(.5, .7), u(.3, .45), .04), u(.004, .017), .55); return done(yard(b, .55), 1.9, .95, .2, 30, .40)
@note('tas', (0,), 4)
def _(m): return done(yard(hide(1.4, u(57, 62), .36, .12, u(.1, .3), .02, ((160, .15, .05),)), .5), 1.3, .94, .2, 30, .40)
@note('war', (0,), 7)
def _(m):
    """a field drum, slack and dry"""
    y = hide(.8, u(96, 108), .16, u(.65, .9), u(.3, .55), .05, ((310, .16, .025),), u(.0, .10)); b = add(np.zeros(len(y)), y); add(b, hide(.7, u(112, 124), .12, .8, u(.4, .6)), u(.003, .012), .45); return done(yard(b, .45), 1.6, .94, .12)
@note('sid', (0,), 6)
def _(m):
    """the thin rod on the other skin: a crack without a note"""
    y = hide(.4, u(215, 250), .05, 1., u(.6, .8), .02, ((620, .20, .012),), .34); return done(yard(y, .42), 1.4, .94, .08)
@note('stk', (0,), 7)
def _(m):
    """a stick on the oak hoop"""
    b = buf(.3); snap(b, 0, 1, (520, 1700), .010, 8, .35); add(b, hide(.25, 180, .03, .8, .7), .001, .35); return done(yard(b, .40), 1.3, .92, .06)
@note('gra', (0,), 3)
def _(m):
    """the drum of a siege engine: it is felt first"""
    y = hide(2.0, u(40, 43), .58, .30, .25, .05, ((96, .45, .10), (150, .22, .06))); return done(yard(y, .7, .9), 2.2, .95, .3, 26, .28)
@note('rol', (0,), 2)
def _(m):
    """a roll that climbs out of nothing"""
    b = buf(1.9); s = 0.; i = 0
    while s < 1.42: add(b, hide(.5, 100 if i & 1 else 108, .12, .55 + .3 * s / 1.42, u(.3, .5)), s + u(-.006, .006) if s > .01 else s, (.10 + .90 * (s / 1.42) ** 1.7) * u(.85, 1)); s += u(.062, .072); i += 1
    return done(yard(b, .45), 1.5, .94, .2)
@note('gur', (38, 43, 45), 1)
def _(m):
    """a wheel turning on gut: the root and the fifth, rough, without a tune"""
    e = lambda t: np.interp(t, [0, .5, 3.2, 4.4], [0, 1, .9, 0]); f = hz(m); return done(room(bowed(4.4, f, e, 2, 4, 0, 5, .75, .01, 21, .10) + .6 * bowed(4.4, f * 1.4983, e, 2, 4, 0, 5, .7, .01, 22, .08) + .35 * bowed(4.4, f * 2, e, 1, 4, 0, 4, .7, .01, 23, .08), .25, 1.6), 1.2, .94, .5)
@note('tam', (0,), 2)
def _(m):
    f, a, d = plate(66, 420, 1, .96, 9000, .9, .0011, -.05); n = N(3.6); t = T(n); x = ring(3.6, f, a, d, .004); hi = filt(x, 700) * np.clip(t / .22, 0, 1) * 2.4; lo = filt(x, None, 700) * .8; return done(room(lo + hi, .3, 2.4), 1.2, .94, .5)


WET = {'toll', 'horn', 'choir', 'zvoice', 'zglass', 'orb', 'zsoul', 'stab', 'drum', 'tom', 'omen'}
CRISP = dict(hit=.62, gore=.60, bones=.45, sever=.70, pierce=.65, tear=.30, clang=.45, parry=.40, plate=.70, oak=.50, split=.60, dull=.20, mail=.42, step=.38, thud=.34, slam=.50, spear=.55, hurt=.45, swing=.10, heavy=.12, dash=.14, zclaw=.12, zreap=.68, zstab=.65, zcrush=.62, zthorn=.55, zbite=.65, lash=.25, zrope=.15, bow=.35, anvil=.35, tick=.2, chew=.42, fear=.12, grunt=.16, zroar=.10, zhurt=.25, drum=.10, tom=.15)


def pack(name, L, sr=32000):
    """one file: a list, then every sound as mp3"""
    head, blob = [], b''
    for k, i, m, x in L:
        raw = np.concatenate([np.zeros(N(.03)), x]).astype('<f4').tobytes(); r = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-ar', str(sr), '-c:a', 'libmp3lame', '-q:a', '4', '-cutoff', str(min(sr // 2 - 500, 17000)), '-write_xing', '0', '-id3v2_version', '0', '-f', 'mp3', '-'], input=raw, capture_output=True, check=True).stdout
        o = int(np.argmax(np.abs(x) >= .004)) / SR * 1000; head.append([k, m, len(r), round(o, 1)]); blob += r
    h = json.dumps(head, separators=(',', ':')).encode(); h += b' ' * (-len(h) % 4); (ART / name).write_bytes(struct.pack('<I', len(h)) + h + blob); print(name, len(L), 'sounds', len(blob) // 1024, 'KB', round(sum(len(x) for *_, x in L) / SR), 's')


if __name__ == '__main__':
    from multiprocessing import Pool
    only = sys.argv[1:]
    def one(j):
        import lab
        k, i, m = j; lab.R = np.random.default_rng(zlib.crc32(f'{k}{i}{m}'.encode())); globals()['R'] = lab.R
        if m is None: lab.DRY[0] = k not in WET; n, f, like, db = FX[k]; x = f(); x = crisp(x, CRISP.get(k, .0)) if k in CRISP else x; lab.DRY[0] = 0; g = REF.get(like, .2) * 10 ** (db / 20) / loud(x)
        else: roots, n, f, db = MUS[k]; x = f(m); g = .23 * 10 ** (db / 20) / loud(x, .12)
        x = x * g; p = np.abs(x).max()
        if p > .97: x = np.tanh(x / .97 * 1.0) * .97 if p < 1.6 else np.tanh(x / p * 1.6) * .97
        return k, i, m or 0, x
    A = [(k, i, None) for k, v in FX.items() for i in range(v[0])]; B = [(k, i, m) for k, v in MUS.items() for m in v[0] for i in range(v[1])]
    if only: A = [a for a in A if a[0] in only]; B = [b for b in B if b[0] in only]
    with Pool(2) as p: a = p.map(one, A, 4); b = p.map(one, B, 2)
    np.savez_compressed('/tmp/snd.npz', **{f'{k}.{i}.{m}': x.astype('f4') for k, i, m, x in a + b})
    if not only: pack('fx.bin', a, 44100); pack('mus.bin', b)
