"""The workshop: iron, oak, bone, flesh, throats and strings, worked out from how they really ring."""
import numpy as np
from scipy.signal import butter, sosfilt, sosfiltfilt, fftconvolve
SR = 44100
R = np.random.default_rng(7)
u = lambda a, b: a + (b - a) * R.random()
N = lambda t: int(t * SR)
T = lambda n: np.arange(n) / SR
buf = lambda t: np.zeros(N(t))


def add(b, x, t0=0., g=1.):
    i = int(t0 * SR); n = min(len(x), len(b) - i)
    if n > 0 and i >= 0: b[i:i + n] += x[:n] * g
    return b


def filt(x, lo=None, hi=None, order=2):
    if lo and hi: s = butter(order, [lo, min(hi, SR * .49)], 'band', fs=SR, output='sos')
    elif lo: s = butter(order, lo, 'high', fs=SR, output='sos')
    else: s = butter(order, min(hi, SR * .49), 'low', fs=SR, output='sos')
    return sosfilt(s, x)


def paint(dur, fn, win=1024, hop=256):
    """noise with any picture of loudness over time and pitch: fn(t column, f row) -> level"""
    n = N(dur); m = n // hop + 5; w = np.hanning(win)
    x = R.standard_normal(m * hop + win * 2); f = np.fft.rfftfreq(win, 1 / SR)[None, :]
    k = np.arange(m)[:, None]; ix = k * hop + np.arange(win)[None, :]
    A = fn((k * hop - win / 2) / SR, np.maximum(f, 20.))
    Y = np.fft.irfft(np.fft.rfft(x[ix] * w, axis=1) * A, win, axis=1) * w
    y = np.zeros(m * hop + win); np.add.at(y, ix, Y)
    return y[win // 2:win // 2 + n] / 6.


bell = lambda f, c, oct_: np.exp(-.5 * (np.log2(f / c) / oct_) ** 2)
hill = lambda t, c, w: np.exp(-((t - c) / w) ** 2)
gate = lambda t: (t >= 0) * 1.


def ring(dur, fr, am, de, hit=.0003, noise=0.):
    """a struck thing: every way it can shake, each dying at its own speed; hit: how long the blow touches it"""
    n = N(dur); t = T(n); y = np.zeros(n)
    for f, a, d in zip(fr, am, de):
        if f > SR * .46 or a <= 0: continue
        k = min(n, int(d * 9 * SR) + 64); tt = t[:k]
        y[:k] += a * np.exp(-tt / d) * np.sin(2 * np.pi * f * tt + u(0, 6.28))
    m = max(3, int(hit * SR)); p = np.sin(np.pi * (np.arange(m) + .5) / m) ** 2; p /= p.sum()
    y = fftconvolve(y, p)[:n]
    k = min(n, 24); y[:k] *= np.linspace(0, 1, k)
    return y


def plate(f0, n=70, a=1., b=.62, top=11000, d0=6., d1=.0022, tilt=.75):
    """a sheet of iron or a board: its many crowded voices; d0, d1: how fast it goes dead, low and high"""
    L = sorted(((i / a) ** 2 + (j / b) ** 2) for i in range(1, 26) for j in range(1, 26)); L = np.array(L) / L[0]
    f = f0 * L[:n] * (1 + R.normal(0, .025, len(L[:n]))); f = f[f < top]
    x, y = u(.15, .45), u(.15, .45); q = np.arange(len(f))
    am = np.abs(np.sin(q * 1.7 * x * 3 + 1) * np.sin(q * 2.3 * y * 3 + 2)) ** .7 * (f / f0) ** -tilt * R.uniform(.5, 1.3, len(f))
    return f, am, 1 / (d0 + d1 * f + 1.2e-7 * f * f)


def blade(f0, n=9, d=.5, tilt=.45):
    """a long bar, free at both ends"""
    k = np.array([3.0112, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23][:n]) ** 2; f = f0 * k / k[0]
    f = np.concatenate([f, f * 1.018 + 7]); a = np.concatenate([R.uniform(.6, 1, n), R.uniform(.2, .6, n)]) * (f / f0) ** -tilt
    return f, a, d / (1 + f / 2600)


def body(b, t0, lo=62, hi=210, d=.05, g=1., n=9, touch=.005):
    """something heavy and soft: low, dead, never a pure tone"""
    f = np.sort(np.exp(R.uniform(np.log(lo), np.log(hi), n))); x = ring(d * 8, f, R.uniform(.5, 1, n) * (f / lo) ** -.1, d * R.uniform(.6, 1.3, n) * (f / lo) ** -.45, touch)
    e = paint(d * 5, lambda t, f: gate(t + .01) * np.exp(-np.maximum(t, 0) / (d * .6)) * bell(f, (lo * hi) ** .5 * 1.7, 1.)) * 1.6
    m = max(np.abs(x).max(), 1e-9); add(b, x / m, t0, g); add(b, e / max(np.abs(e).max(), 1e-9), t0, g * .85); return b


def snap(b, t0, g=1., f=(700, 3600), d=.005, n=6, noise=.6):
    """one dry crack of bone or wood"""
    fr = np.exp(R.uniform(np.log(f[0]), np.log(f[1]), n)); x = ring(d * 9 + .01, fr, R.uniform(.3, 1, n) * (fr / f[0]) ** -.4, d * R.uniform(.5, 1.4, n), .00015)
    add(b, x / max(np.abs(x).max(), 1e-9), t0, g); k = N(.004); e = R.standard_normal(k) * np.exp(-np.arange(k) / (k * .22)); return add(b, filt(e, f[0], min(9000, f[1] * 2)), t0, g * noise)


def cracks(b, t0, span, n, g=1., f=(650, 3400), d=.0045, p=1.8):
    n = max(3, round(n * .82)); d = d * 1.15
    for i in range(n): snap(b, t0 + R.random() ** p * span, g * u(.2, 1) ** 1.6, f, d * u(.6, 1.5), 5)
    return b


def slap(d, c, wide=.8):
    """one soft wet blow: a smooth swell of low noise. Smooth is the word: anything grainy here turns to sand"""
    n = N(d); x = filt(R.standard_normal(n + 900), c * 2 ** -wide, c * 2 ** wide)[900:]; q = np.linspace(0, 1, n); x *= np.sin(np.pi * q ** .45) ** 1.6; return x / max(np.abs(x).max(), 1e-9)


def flesh(b, t0, dur, g=1., lo=280, hi=1500, rate=90):
    """meat and cloth give way: a rough, broad rip made of many short tears; no note in it, or it sounds like water"""
    n = N(dur); r = np.cumsum(R.uniform(.3, 1.8, n) * np.interp(np.arange(n), [0, n], [rate * 2.2, rate * .9]) / SR); k = np.exp(-(r % 1) * 3.5) * np.interp(np.floor(r) % 97, np.arange(97), R.uniform(.25, 1, 97))
    k2 = max(2, int(dur * 9)); [add(b, slap(u(.03, .06), u(lo * 1.6, hi)), t0 + dur * .7 * (q / k2) * u(.8, 1.2), g * .28 * (1 - q / k2)) for q in range(k2)]; x = filt(R.standard_normal(n), lo * 1.4, min(8000, hi * 3.), 1) * (.35 + k) * np.exp(-np.linspace(0, 4.2, n)) * np.clip(np.arange(n) / 60, 0, 1); return add(b, x / max(np.abs(x).max(), 1e-9), t0, g * .80)


def drops(b, t0, span, n, g=1.):
    return b  # too many of them sounded like falling glass
    for i in range(n):
        k = N(u(.008, .03)); c = u(500, 2600); e = filt(R.standard_normal(k + 200), c * .7, c * 1.5)[200:] * np.exp(-np.arange(k) / (k * .25)); add(b, e / max(np.abs(e).max(), 1e-9), t0 + R.random() ** 1.4 * span, g * u(.15, 1) ** 1.8)
    return b


def rubble(b, t0, span, n, g=1., f=(300, 2600)):
    """stones: each falls, hops twice and lies still"""
    for i in range(n):
        s = t0 + R.random() ** 1.7 * span; q = u(.12, 1) ** 1.7; dt = u(.05, .13)
        for h in range(3):
            snap(b, s, g * q * .5 ** h, (f[0] * (1.6 - q * .6), f[1]), .006 * (1 + q), 5, .8); s += dt; dt *= .55
    return b


def rattle(b, t0, span, n, g=1., f0=(900, 2600), d=.02, p=1.6):
    """straps and links of mail: short dry clicks; a clear note would be glass"""
    for i in range(n):
        k = N(.022); e = R.standard_normal(k) * np.exp(-np.arange(k) / SR / u(.0015, .005)); x = filt(e, f0[0], min(12000, f0[1] * 3), 1); add(b, x / max(np.abs(x).max(), 1e-9), t0 + R.random() ** p * span, g * u(.1, 1) ** 1.8)
    return b


def crisp(x, g=.5, lo=2350, hi=12500, p=1.55):
    """what the ear knows a near blow by: the bright grain of the first instant, which dies before the rest"""
    n = len(x); m = filt(x, 300, 3000, 1); k = N(.0025); e = np.sqrt(np.convolve(m * m, np.ones(k) / k, 'full')[:n]); e = (e / max(e.max(), 1e-9)) ** p
    z = filt(R.standard_normal(n + 400), lo, hi, 1)[400:] * e; return x / max(np.abs(x).max(), 1e-9) + z / max(np.abs(z).max(), 1e-9) * g


def air(dur, c, w, f0, f1, g=1., wide=.85, low=.6, p=2.2):
    """a thing that cuts the air: the note follows its speed, and turbulence makes it breathe"""
    m = int(dur * 60) + 2; z = np.interp(np.arange(N(dur) + 9999) / SR, np.arange(m * 3) / 60, R.uniform(.72, 1.15, m * 3))
    x = paint(dur, lambda t, f: (lambda v: v ** p * (bell(f, f0 + (f1 - f0) * v, wide) + low * v * bell(f, f0 * .55, .7)))(np.exp(-np.abs((t - c) / np.where(t < c, w, w * .72)) ** 1.9)))
    x = x * filt(z, None, 40, 1)[:len(x)]; return x / max(np.abs(x).max(), 1e-9) * g


# ---------------------------------------------------------------- throats
VOW = dict(a=(730, 1180, 2550, 3400, 4300), A=(960, 1460, 2850, 3700, 4500), o=(480, 860, 2450, 3300, 4200), u=(330, 700, 2300, 3200, 4100), e=(520, 1720, 2500, 3500, 4300), O=(600, 980, 2500, 3350, 4200), h=(560, 1350, 2500, 3500, 4400), m=(250, 900, 2200, 3000, 4000))
BW = (90, 110, 150, 220, 300)


def throat(dur, f0, env, path, size=1., breath=.12, rough=.25, sub=0., press=.5, jit=.012, wide=1.):
    """pulses of a real voice box pushed through a mouth that moves. f0, env, breath, rough, sub: functions of 0..1"""
    fn = lambda v: v if callable(v) else (lambda x, v=v: np.full_like(x, v, dtype=float))
    f0, env, breath, rough, sub = map(fn, (f0, env, breath, rough, sub)); n = N(dur); x = np.linspace(0, 1, n)
    wob = np.interp(x, np.linspace(0, 1, int(dur * 22) + 3), R.normal(0, jit * 1.4, int(dur * 22) + 3)); F = f0(x) * (1 + wob); src = np.zeros(n + 4000); i = 0.; k = 0; RO, SU = rough(x), sub(x); walk = 0.
    while i < n - 1:
        j = int(i); per = SR / max(20., F[j]) * (1 + R.normal(0, jit)); walk = .82 * walk + R.normal(0, .55); a = 1 - RO[j] * min(1, abs(walk)) - (SU[j] if k & 1 else 0)
        op = int(per * (.62 - .22 * press)); q = np.arange(op) / op; g = np.where(q < .68, .5 - .5 * np.cos(np.pi * q / .68), np.cos(np.pi / 2 * (q - .68) / .32)); d = np.diff(g, prepend=0) * op / 40
        fr = i - j; src[j:j + op] += (d * (1 - fr) + np.roll(d, 1) * fr) * a; i += per; k += 1
    src = src[:n]; nz = filt(R.standard_normal(n), 300, 9000); pu = np.maximum(0, np.sin(2 * np.pi * np.cumsum(F) / SR)); src = src / (np.abs(src).max() + 1e-9) + nz * breath(x) * (.45 + .55 * pu) * .8
    win, hop = 1024, 256; m = n // hop + 5; w = np.hanning(win); s = np.concatenate([np.zeros(win // 2), src, np.zeros(win * 2 + hop * 6)]); f = np.fft.rfftfreq(win, 1 / SR); y = np.zeros(m * hop + win); P = [np.array(VOW[c]) * size for c in path]
    for q in range(m):
        p = min(max(q * hop / n, 0), 1) * (len(P) - 1); a = min(int(p), len(P) - 2) if len(P) > 1 else 0; c = P[a] if len(P) == 1 else P[a] + (P[a + 1] - P[a]) * (p - a)
        H = np.ones(len(f), complex); z = 1j * f
        for fk, bk in zip(c, BW): bk = bk * wide; H = H * (fk * fk + bk * bk / 4) / ((z + bk / 2) ** 2 + fk * fk)
        H = H * (f / 200) / (1 + (f / 200)) / (1 + (f / 5200) ** 2); y[q * hop:q * hop + win] += np.fft.irfft(np.fft.rfft(s[q * hop:q * hop + win] * w) * H, win) * w
    y = y[win // 2:win // 2 + n] * env(x); return y / max(np.abs(y).max(), 1e-9)


def choir(dur, f, path='oao', men=9, a=.35, r=.5, breath=.10, size=.94):
    y = buf(dur)
    for i in range(men):
        v, ph, d, cents = u(4.6, 5.8), u(0, 6), u(0, .09), R.normal(0, 7)
        y += np.roll(throat(dur, lambda x: f * 2 ** ((cents + 16 * np.sin(2 * np.pi * v * x * dur + ph) * np.clip(x * dur * 1.6, 0, 1) - 60 * np.exp(-x * dur * 18)) / 1200), lambda x: np.clip(x * dur / a, 0, 1) ** 1.3 * np.clip((1 - x) * dur / r, 0, 1) ** 1.2, path, size * u(.95, 1.06), breath, .05, 0, .35, .004), int(d * SR)) * u(.6, 1)
    return y


# ---------------------------------------------------------------- strings and brass
def wood(x, n=46, lo=95, hi=5200, seed=3, wet=.75):
    """the box of a string instrument: many small resonances of its own"""
    g = np.random.default_rng(seed); f = np.exp(np.linspace(np.log(lo), np.log(hi), n)) * (1 + g.normal(0, .05, n)); k = N(.12); t = T(k); h = np.zeros(k)
    for q in f: h += g.uniform(.3, 1) * np.exp(-t * np.pi * q / g.uniform(9, 24)) * np.sin(2 * np.pi * q * t + g.uniform(0, 6)) * (q / lo) ** .55
    h /= np.sqrt((h ** 2).sum()); return x * (1 - wet) + (lambda w: w * np.sqrt((x ** 2).mean() / max((w ** 2).mean(), 1e-12)))(fftconvolve(x, h)[:len(x)]) * wet


def bowed(dur, f, env, players=6, vib=5.4, depth=9, cents=8, bright=1., spread=.012, seed=3, scratch=.05, late=.25):
    n = N(dur); t = T(n); y = np.zeros(n)
    for i in range(players):
        c, v, ph, d = R.normal(0, cents), vib * u(.92, 1.08), u(0, 6), u(0, spread) if players > 1 else 0
        slow = np.interp(t, np.linspace(0, dur, int(dur * 9) + 3), R.normal(0, 2.4, int(dur * 9) + 3)); f_ = f * 2 ** ((c + slow + depth * np.sin(2 * np.pi * v * t + ph) * np.clip((t - late) * 3, 0, 1) - 28 * np.exp(-t * 34)) / 1200); ph_ = 2 * np.pi * np.cumsum(f_) / SR + u(0, 6)
        K = int(min(60, 9500 / f)); e = env(np.maximum(0, t - d)); z = np.zeros(n)
        for k in range(1, K + 1): z += np.sin(k * ph_ + .3 * k) / k * (1 / (1 + (k * f / (3400 * bright)) ** 2)) * np.maximum(1e-4, e) ** (1 + .012 * k)
        gr = filt(R.standard_normal(n), 1200, 6500) * scratch * (e ** .7 * .5 + 1.2 * np.exp(-np.maximum(0, t - d) * 40) * (t > d)); y += (z + gr) * u(.7, 1)
    return wood(y, seed=seed)


def brass(dur, f, env, players=4, cents=6, bright=1., blat=1., seed=5):
    """the louder it is blown, the more of its upper voices wake"""
    n = N(dur); t = T(n); y = np.zeros(n)
    for i in range(players):
        c, d = R.normal(0, cents), u(0, .022); e = env(np.maximum(0, t - d)) * (1 + .05 * np.interp(t, np.linspace(0, dur, int(dur * 14) + 3), R.normal(0, 1, int(dur * 14) + 3)))
        slow = np.interp(t, np.linspace(0, dur, int(dur * 7) + 3), R.normal(0, 3, int(dur * 7) + 3)); f_ = f * 2 ** ((c + slow - 70 * np.exp(-np.maximum(0, t - d) * 26)) / 1200); ph = 2 * np.pi * np.cumsum(f_) / SR + u(0, 6); z = np.zeros(n)
        for k in range(1, int(min(44, 7500 / f)) + 1): z += np.cos(k * ph) * np.maximum(1e-4, e) ** (1 + .11 * blat * (k - 1) ** .9) * bell(k * f, 420 * bright, 1.5)
        y += z + filt(R.standard_normal(n), 400, 2600) * .015 * e
    return y


def pluck(dur, f, bright=.5, keep=.997, seed=9):
    n = N(dur); per = SR / f - .5; L = int(per); fr = per - L; ex = filt(R.standard_normal(L + 64), None, 900 + 5200 * bright)[64:]; p = int(L * .17); ex = ex - np.roll(ex, p); d = np.zeros(L + 2); d[:L] = ex; y = np.zeros(n); y[:L] = ex
    a = keep * (1 - fr) * .5; b = keep * .5; c = keep * fr * .5  # the string damps itself a little at every pass
    from scipy.signal import lfilter
    A = np.zeros(L + 3); A[0] = 1; A[L] = -a; A[L + 1] = -b; A[L + 2] = -c; x = np.zeros(n); x[:L] = ex; return wood(lfilter([1.], A, x), seed=seed, wet=.6)


def skin(dur, f, d=.4, g=1., touch=.004, bend=.05, slap=.25, seed=None):
    """a drum: the skin gives way under the blow and sinks back, the belly answers"""
    r = np.array([1, 1.594, 2.136, 2.296, 2.653, 2.918, 3.156, 3.501, 3.6, 4.06, 4.15, 4.6]) * (1 + R.normal(0, .012, 12)); n = N(dur); t = T(n); y = np.zeros(n)
    for i, q in enumerate(r):
        dd = d / (1 + 1.5 * i ** .8); ph = 2 * np.pi * np.cumsum(f * q * (1 + bend * np.exp(-t * 16))) / SR; y += np.sin(ph + u(0, .6)) * np.exp(-t / dd) * u(.55, 1) / (1 + .42 * i)
    m = int(touch * SR); p = np.sin(np.pi * (np.arange(m) + .5) / m) ** 2; y = fftconvolve(y, p / p.sum())[:n]
    k = N(.05); s = filt(R.standard_normal(k), 180, 1500) * np.exp(-np.arange(k) / SR * 95); return add(y / np.abs(y).max(), s / np.abs(s).max(), .001, slap) * g


# ---------------------------------------------------------------- the place and the finish
def hall(rt=1.6, dark=3000, near=(.011, .019, .027, .041, .058), seed=1):
    g = np.random.default_rng(seed); n = N(rt * 1.1); t = T(n); y = np.zeros(n)
    for lo, hi, k in ((60, 250, 1.15), (250, 900, 1.), (900, 2600, .78), (2600, 7000, .45)): y += filt(g.standard_normal(n), lo, hi) * np.exp(-6.9 * t / (rt * k)) * (1 if hi <= dark else dark / hi)
    y *= np.clip(t / .03, 0, 1); y /= np.sqrt((y ** 2).sum())
    for e in near: y[int(e * SR)] += g.choice([-1, 1]) * .32 * np.exp(-e * 12)
    return y


HALLS = {}; DRY = [0]
def room(x, wet=.2, rt=1.4, tail=0., dark=3000):
    if DRY[0]: return x
    k = (rt, dark); HALLS.setdefault(k, hall(rt, dark)); y = np.concatenate([x, np.zeros(N(tail))]); w = fftconvolve(y, HALLS[k])[:len(y)]; return y + w * wet


def done(x, drive=1., peak=.94, fade=.03, lo=28, shelf=.62, air_=0.):
    """soft ceiling, no direct current, clean ends"""
    x = filt(x, lo); x = x - shelf * filt(x, None, 150, 1) + (.78 * filt(x, 2200, None, 1) if shelf > .5 else 0); e = np.convolve(x * x, np.ones(441) / 441, 'same'); k = np.nonzero(e > e.max() * 1.6e-5)[0]; x = x[:min(len(x), k[-1] + 900)]; x = x / max(np.abs(x).max(), 1e-9); x = np.tanh(x * drive * 1.0) if drive > 1 else x; x = x / np.abs(x).max() * peak; n = min(len(x), N(fade)); x[-n:] *= np.linspace(1, 0, n) ** 1.5; k = 32; x[:k] *= np.linspace(0, 1, k); return x


def loud(x, win=.06):
    """how loud it seems at its loudest: the ear forgives the deep"""
    y = filt(x, 110, 9000, 1); k = N(win); e = np.convolve(y * y, np.ones(k) / k, 'full'); return np.sqrt(e.max())
