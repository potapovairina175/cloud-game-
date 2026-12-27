"""Forged iron, stone and the four signs of the gifts, lit once and kept as small pictures: docs/ui.iron.webp, ui.slab.webp, ui.sign.webp"""
import cv2, numpy as np
from pathlib import Path
OUT = Path(__file__).parent.parent.parent / 'docs'; R = np.random.default_rng(4)
def noise(n, c, wrap=True):
    g = R.random((c, c)).astype('f4'); g = np.pad(g, 3, mode='wrap'); k = n / c; m = cv2.resize(g, None, fx=k, fy=k, interpolation=cv2.INTER_CUBIC); o = int(round(3 * k)); return m[o:o + n, o:o + n]
def lit(h, col, gloss=.5, l=(-.45, -.62, .64)):
    h = h.astype('f4'); gx = cv2.Sobel(h, cv2.CV_32F, 1, 0, scale=.125); gy = cv2.Sobel(h, cv2.CV_32F, 0, 1, scale=.125); n = np.dstack([-gx, -gy, np.ones_like(h)]); n /= np.linalg.norm(n, axis=2, keepdims=True); L = np.array(l) / np.linalg.norm(l); d = np.clip((n * L).sum(2), 0, 1); H = L + (0, 0, 1); H /= np.linalg.norm(H); s = np.clip((n * H).sum(2), 0, 1) ** 26
    return col * (.30 + 1.05 * d[..., None]) + s[..., None] * gloss * np.array([.80, .86, .95])
def save(name, rgb, a=None, q=82):
    im = (np.clip(rgb, 0, 1) ** (1 / 1.7) * 255).astype('u1')[..., ::-1]; im = im if a is None else np.dstack([im, (np.clip(a, 0, 1) * 255).astype('u1')]); cv2.imwrite(str(OUT / name), im, [cv2.IMWRITE_WEBP_QUALITY, q]); print(name, (OUT / name).stat().st_size)
# ---- the slab
n = 256; b = noise(n, 4) * .45 + noise(n, 11) * .30 + noise(n, 37) * .25; f = noise(n, 128); h = b * 7 + f * 1.1; cr = np.abs(noise(n, 7) + .3 * (noise(n, 22) - .5) - .5); h -= 3.2 * np.exp(-(cr / .012) ** 2)
c = np.array([.0165, .0135, .0150]) * (.45 + 1.15 * b[..., None]) * (.75 + .5 * f[..., None]); c = c * (1 - .55 * np.exp(-(cr / .014) ** 2))[..., None]; save('ui.slab.webp', lit(h, c, .006), q=70)
# ---- the frame, nine pieces: bars of iron, plates on the corners held by nails
n = 288; y, x = np.mgrid[0:n, 0:n].astype('f4'); e = np.minimum(np.minimum(x, y), np.minimum(n - 1 - x, n - 1 - y)); cx, cy = np.minimum(x, n - 1 - x), np.minimum(y, n - 1 - y)
ham = noise(n, 20) * .6 + noise(n, 44) * .4; bar = np.clip(np.minimum(e - 9, 25 - e), 0, 6)
# a corner plate with a point towards the middle, edges chewed by the hammer
d = np.minimum(np.minimum(cx, cy) - 3, 66 - (cx + cy) + .55 * np.minimum(cx, cy)); d2 = 11 - np.abs(cx - cy) - np.clip(cx + cy - 62, 0, 99) * .42; pl = np.clip(np.maximum(np.minimum(d, 46 - np.maximum(cx, cy) * .55), np.where(cx + cy > 40, d2, -9)) + (ham - .5) * 5, 0, 6)
H = np.where(pl > 0, pl + 4.5, bar); A = np.clip(np.maximum(pl, bar) * 1.2, 0, 1); H = H + ham * 5.5
for px, py in ((17, 17),):
    r = np.hypot(cx - px, cy - py); H = np.where(r < 9.5, 14 + 9 * np.sqrt(np.clip(1 - (r / 9.5) ** 2, 0, 1)), H - 3.5 * np.exp(-((r - 11) / 2.2) ** 2))
for px, py in ((40, 14), (14, 40)):
    r = np.hypot(cx - px, cy - py); H = np.where((r < 5) & (pl > 0), 12 + 5 * np.sqrt(np.clip(1 - (r / 5) ** 2, 0, 1)), H)
rust = np.clip((noise(n, 13) * .6 + noise(n, 60) * .4 - .52) * 5, 0, 1); C = np.array([.075, .073, .080]) * (.55 + .9 * ham[..., None]); C = C * (1 - .75 * rust[..., None]) + np.array([.085, .034, .016]) * .75 * rust[..., None]
im = lit(H, C, .24); sh = np.exp(-np.clip(e - 25, 0, 99) / 7.) * .75 * (e > 24); save('ui.iron.webp', im * (A > 0)[..., None], np.maximum(A, sh * (A <= 0)), q=84)
# ---- the signs: sword, chalice, crossed daggers, skull
Z, ss = 160, 4; N = Z * ss
def sign(draw, metal, dark):
    m = np.zeros((N, N), 'u1'); P = lambda *q, v=255: cv2.fillPoly(m, [np.round(np.array(q) * N / 100).astype('i4')], v, cv2.LINE_AA); El = lambda x, y, a, b, v=255: cv2.ellipse(m, (int(x * N / 100), int(y * N / 100)), (int(a * N / 100), int(b * N / 100)), 0, 0, 360, v, -1, cv2.LINE_AA); draw(P, El)
    y, x = np.mgrid[0:N, 0:N].astype('f4') * 100 / N; r = np.hypot(x - 50, y - 50); t = np.arctan2(y - 50, x - 50); D = cv2.distanceTransform((m > 127).astype('u1'), cv2.DIST_L2, 5) / ss
    ring = np.clip(np.minimum(r - 41, 47.5 - r - .6 * np.sin(t * 9) * .4) * Z / 100, 0, 4); base = np.clip((44 - r) * 2, 0, 1); hm = cv2.resize(noise(160, 20), (N, N)) ; h = np.where(D > 0, 5 + np.minimum(D, 7.5) * 1.35, np.where(ring > 0, 3 + ring * 1.5, 0)) + hm * np.where(D > 0, 1.7, .7); h = cv2.GaussianBlur(h.astype('f4'), (0, 0), 1.6) * ss
    r2 = np.clip((cv2.resize(noise(160, 26), (N, N)) - .5) * 4, 0, 1)[..., None]; c = np.where((D > 0)[..., None], np.array(metal), np.where((ring > 0)[..., None], np.array([.070, .067, .072]), np.array(dark))) * (.6 + .8 * hm[..., None]); c = c * (1 - .45 * r2); ao = cv2.GaussianBlur((D > 0).astype('f4'), (0, 0), 12); c = c * (1 - .65 * ao * (D <= 0))[..., None]
    im = lit(h, c, .17); a = np.clip((47.5 - r) * 3, 0, 1); return cv2.resize(np.dstack([im, a]).astype('f4'), (Z, Z), interpolation=cv2.INTER_AREA)
def blade(P, x0, y0, x1, y1, w, gw=11):
    d = np.array([x1 - x0, y1 - y0], 'f4'); L = np.linalg.norm(d); d /= L; n_ = np.array([-d[1], d[0]]); o = np.array([x0, y0]); q = lambda t, s: tuple(o + d * t * L + n_ * s)
    P(q(0, 0), q(.13, w), q(.66, w * 1.1), q(.66, -w * 1.1), q(.13, -w)); P(q(.665, gw), q(.70, gw * 1.1), q(.735, gw * .5), q(.735, -gw * .5), q(.70, -gw * 1.1), q(.665, -gw), q(.69, 0)); P(q(.72, 1.9), q(.93, 1.9), q(.93, -1.9), q(.72, -1.9)); P(q(.91, 0), q(.955, 3.6), q(1, 0), q(.955, -3.6))
def s1(P, E): blade(P, 50, 10, 50, 91, 5.2, 15)
def s2(P, E): P((27, 24), (73, 24), (69, 45), (60, 54), (53.5, 58), (53.5, 73), (66, 80), (66, 84), (34, 84), (34, 80), (46.5, 73), (46.5, 58), (40, 54), (31, 45)); E(50, 65, 6, 3.6); P((50, 30), (55.5, 40), (54, 46), (50, 48.5), (46, 46), (44.5, 40), v=0)
def s3(P, E): blade(P, 20, 18, 78, 82, 4., 10); blade(P, 80, 18, 22, 82, 4., 10)
def s4(P, E): E(50, 42, 23, 22); P((33, 54), (67, 54), (63, 70), (37, 70)); P((39, 73), (61, 73), (58, 82), (42, 82)); E(41, 46, 6.8, 7.6, 0); E(59, 46, 6.8, 7.6, 0); P((50, 54), (54, 62), (46, 62), v=0); [P((x, 66), (x + 1.4, 66), (x + 1.4, 82), (x, 82), v=0) for x in (43, 49.3, 55.6)]
S = np.hstack([sign(s1, (.20, .165, .155), (.050, .006, .007)), sign(s2, (.30, .19, .080), (.024, .016, .009)), sign(s3, (.17, .21, .25), (.008, .014, .020)), sign(s4, (.34, .30, .22), (.022, .010, .024))]); save('ui.sign.webp', S[..., :3], S[..., 3], q=86)
# ---- the keys under the thumb: nine signs of steel, a ring that holds them, the knob of the stick
def key(draw, metal, accent):
    m = np.zeros((N, N), 'u1'); a = np.zeros((N, N), 'u1'); T_ = lambda q: np.round(np.array(q, 'f4') * N / 100 * 16).astype('i4')
    P = lambda q, r=0, v=255: cv2.fillPoly(a if r else m, [T_(q)], v, cv2.LINE_AA, 4)
    def limb(q, w0, w1, r=0, v=255):
        q = np.array(q, 'f4'); s = np.r_[0, np.cumsum(np.hypot(*np.diff(q, axis=0).T))]; t = np.linspace(0, s[-1], 60); x, y = np.interp(t, s, q[:, 0]), np.interp(t, s, q[:, 1]); k = np.ones(9) / 9; pad = lambda z: np.convolve(np.r_[np.full(4, z[0]), z, np.full(4, z[-1])], k, 'valid'); x, y = pad(x), pad(y)
        dx, dy = np.gradient(x), np.gradient(y); l = np.hypot(dx, dy) + 1e-6; w = np.linspace(w0, w1, 60) / 2; L = np.c_[x - dy / l * w, y + dx / l * w]; R_ = np.c_[x + dy / l * w, y - dx / l * w]; P(np.r_[L, R_[::-1]], r, v)
    draw(P, limb); D = cv2.distanceTransform((np.maximum(m, a) > 127).astype('u1'), cv2.DIST_L2, 5) / ss; hm = cv2.resize(noise(160, 20), (N, N)); h = cv2.GaussianBlur((np.minimum(D, 6.5) * 1.5 + hm * 1.6).astype('f4'), (0, 0), 1.5) * ss
    r2 = np.clip((cv2.resize(noise(160, 26), (N, N)) - .56) * 4, 0, 1)[..., None]; A_ = (a > 127)[..., None]; c = np.where(A_, np.array(accent), np.array(metal)) * (.65 + .7 * hm[..., None]); c = c * (1 - .35 * r2 * ~A_); im = lit(h, c, .26); al = np.maximum(m, a) / 255.; g = cv2.GaussianBlur(al.astype('f4'), (0, 0), 7) * .85
    out = np.dstack([im * al[..., None], np.maximum(al, g)]); return cv2.resize(out.astype('f4'), (Z, Z), interpolation=cv2.INTER_AREA)
def rot(q, d, c=(50, 50)):
    d = np.radians(d); q = np.array(q, 'f4') - c; return np.c_[q[:, 0] * np.cos(d) - q[:, 1] * np.sin(d), q[:, 0] * np.sin(d) + q[:, 1] * np.cos(d)] + c
def k1(P, L):
    q = lambda p: rot(p, 45); P(q([(50, -6), (58, 10), (56, 20), (60, 26), (57, 36), (60, 44), (58, 66), (42, 66), (40, 50), (43, 42), (40, 32), (43, 22), (42, 10)])); P(q([(30, 63), (36, 68), (50, 71), (64, 68), (70, 63), (69, 73), (58, 78), (42, 78), (31, 73)])); P(q([(46.5, 77), (53.5, 77), (53, 98), (47, 98)])); P(q([(50, 95), (57, 102), (50, 109), (43, 102)])); P(q([(48, 60), (50, 8), (52, 60)]), 1)
def k2(P, L):
    for x, r in ((6, 1), (31, 1), (57, 0)): P([(x, 20), (x + 14, 24), (x + 37, 50), (x + 14, 76), (x, 80), (x + 17, 50)], r)
def k3(P, L):
    t = np.radians(np.linspace(118, 408, 70)); w = np.interp(np.linspace(0, 1, 70), [0, .75, 1], [1.5, 11, 13]); o = np.c_[50 + 37 * np.cos(t), 50 + 37 * np.sin(t)]; i = np.c_[50 + (37 - w) * np.cos(t), 50 + (37 - w) * np.sin(t)]; P(np.r_[o, i[::-1]]); e = np.radians(408); P([(50 + 47 * np.cos(e), 50 + 47 * np.sin(e)), (50 + 14 * np.cos(e), 50 + 14 * np.sin(e)), (50 + 34 * np.cos(e + .72), 50 + 34 * np.sin(e + .72))]); P([(50, 33), (57, 50), (50, 67), (43, 50)], 1)
def drop(P, x, y, r): t = np.radians(np.linspace(-35, 215, 24)); P(np.r_[[(x, y - r * 2.5)], np.c_[x + r * np.cos(t), y + r * np.sin(t)]], 1)
def k4(P, L):
    P([(50, 2), (59, 18), (57, 60), (43, 60), (41, 18)]); P([(28, 57), (38, 61), (50, 63), (62, 61), (72, 57), (69, 68), (58, 72), (42, 72), (31, 68)]); P([(46.5, 71), (53.5, 71), (53, 90), (47, 90)]); P([(50, 87), (57, 93), (50, 99), (43, 93)]); P([(48, 56), (50, 14), (52, 56)], 1)
    for x, y, r in ((17, 62, 8), (25, 32, 6), (83, 62, 8), (75, 32, 6)): drop(P, x, y, r)
def k5(P, L):
    L([(50, 98), (50, 10)], 7, 6, 1); P([(50, 0), (57, 15), (43, 15)])
    for s in (1, -1): f = lambda q: [(50 + s * (x - 50), y) for x, y in q]; P(f([(53, 30), (68, 25), (74, 16), (75, 5), (90, 20), (95, 40), (90, 58), (80, 71), (76, 58), (68, 49), (53, 46)]))
def k6(P, L):
    for y, x, w in ((26, 4, 7), (50, 0, 8), (72, 8, 7)): L([(x, y + 3), (30, y - 2), (56, y * .5 + 25)], .5, w * 1.6, 1)
    t = np.radians(np.linspace(0, 360, 40)); P(np.c_[67 + 26 * np.cos(t), 45 + 28 * np.sin(t)]); P([(50, 62), (86, 60), (82, 80), (74, 86), (60, 86), (53, 78)]); P([(56, 42), (68, 48), (64, 57), (55, 54)], 0, 0); P([(90, 42), (79, 48), (82, 57), (90, 53)], 0, 0); P([(73, 56), (77, 65), (69, 65)], 0, 0); [P([(x, 72), (x + 1.8, 72), (x + 1.8, 88), (x, 88)], 0, 0) for x in (61, 68, 75)]
def claw(L, P, x, y, k, r=0):
    f = lambda *q: [(x + u * k, y + v * k) for u, v in q]; P(f((-9, 8), (-10, -4), (-4, -9), (5, -9), (10, -3), (8, 9), (4, 24), (-5, 24)), r)
    for q in (((-8, 2), (-20, -6), (-21, -20), (-13, -30)), ((-6, -6), (-11, -22), (-9, -36), (-3, -45)), ((0, -7), (0, -26), (3, -40), (9, -48)), ((6, -6), (11, -20), (14, -33), (20, -40)), ((8, 2), (20, -2), (27, -12), (27, -23))): L(f(*q), 7.5 * k, .6, r)
def k7(P, L):
    t = np.radians(np.linspace(0, 360, 40)); P(np.c_[50 + 47 * np.cos(t), 86 + 11 * np.sin(t)], 1); claw(L, P, 20, 64, .62); claw(L, P, 80, 64, .62); claw(L, P, 50, 60, .98)
def k8(P, L): claw(L, P, 48, 63, 1.24); P([(37, 90), (60, 90), (62, 100), (35, 100)], 1)
def k9(P, L):
    x = np.linspace(4, 96, 40); b = np.sqrt(np.clip(1 - ((x - 50) / 46) ** 2, 0, 1)); P(np.r_[np.c_[x, 50 - 40 * b], np.c_[x, 50 + 40 * b][::-1]]); x = np.linspace(12, 88, 40); b = np.sqrt(np.clip(1 - ((x - 50) / 38) ** 2, 0, 1)); P(np.r_[np.c_[x, 50 - 30 * b], np.c_[x, 50 + 30 * b][::-1]], 0, 0)
    for u in (22, 34, 45, 55, 66, 78): h_ = 30 * np.sqrt(1 - ((u - 50) / 38) ** 2); l_ = h_ * .82 + 2; P([(u - 5.5, 50 - h_ - 3), (u + 5.5, 50 - h_ - 3), (u + 1, 50 - h_ + l_)], 1); P([(u - 5 + 5, 50 + h_ + 3), (u + 5 + 5, 50 + h_ + 3), (u + 5, 50 + h_ - l_)], 1) if u < 78 else 0
steel, blood_, bone, dusk = (.47, .455, .45), (.34, .020, .018), (.54, .55, .61), (.115, .13, .30)
save('ui.keys.webp', *(lambda S: (S[..., :3], S[..., 3]))(np.hstack([key(f, steel, blood_) for f in (k1, k2, k3, k4)] + [key(f, bone, dusk) for f in (k5, k6, k7, k8)] + [key(k9, (.16, .035, .045), (.44, .42, .37))])), q=84)
n = 256; y, x = np.mgrid[0:n, 0:n].astype('f4'); r = np.hypot(x - 127.5, y - 127.5) / 127.5; t = np.arctan2(y - 127.5, x - 127.5); hm = noise(n, 20) * .6 + noise(n, 52) * .4; w = (hm - .5) * .02
o = np.clip(np.minimum(r - .885, .985 - r + w) * 95, 0, 5); i = np.clip(np.minimum(r - .745, .800 - r) * 95, 0, 3); H = o + i + hm * 4
for q in range(8): u = np.radians(q * 45 + 22.5); rr = np.hypot(x - 127.5 - np.cos(u) * .935 * 127.5, y - 127.5 - np.sin(u) * .935 * 127.5); H = np.where(rr < 5.2, 9 + 5 * np.sqrt(np.clip(1 - (rr / 5.2) ** 2, 0, 1)), H)
rust = np.clip((noise(n, 13) * .6 + noise(n, 60) * .4 - .54) * 5, 0, 1)[..., None]; C = np.array([.085, .083, .090]) * (.55 + .9 * hm[..., None]); C = C * (1 - .7 * rust) + np.array([.085, .034, .016]) * .7 * rust; a = np.clip(np.maximum(o, i) * .9, 0, 1); inn = np.clip((.745 - r) * 40, 0, 1) * np.clip((r - .30) / .45, 0, 1) ** 2 * .55
save('ui.ring.webp', lit(H, C, .22) * (a > 0)[..., None], np.maximum(a, inn), q=84)
n = 128; y, x = np.mgrid[0:n, 0:n].astype('f4'); r = np.hypot(x - 63.5, y - 63.5) / 63.5; hm = noise(n, 12) * .6 + noise(n, 32) * .4; H = 34 * np.sqrt(np.clip(1.02 - np.minimum(r, 1) ** 2, 0, 1)) + hm * 3.5 - 4 * np.exp(-((r - .78) / .05) ** 2); C = np.array([.080, .077, .082]) * (.55 + .9 * hm[..., None]); save('ui.nub.webp', lit(H, C, .22), np.clip((.985 - r) * 50, 0, 1), q=84)
