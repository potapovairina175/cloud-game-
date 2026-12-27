"""Forged iron, stone and the four signs of the gifts, lit once and kept as small pictures: docs/ui.iron.webp, ui.slab.webp, ui.sign.webp"""
import cv2, numpy as np
from pathlib import Path
OUT = Path(__file__).parent.parent.parent / 'docs'; R = np.random.default_rng(4)
def noise(n, c, wrap=True):
    g = R.random((c, c)).astype('f4'); g = np.pad(g, 3, mode='wrap'); k = n / c; m = cv2.resize(g, None, fx=k, fy=k, interpolation=cv2.INTER_CUBIC); o = int(round(3 * k)); return m[o:o + n, o:o + n]
def lit(h, col, gloss=.5, l=(-.45, -.62, .64)):
    gx = cv2.Sobel(h, cv2.CV_32F, 1, 0, scale=.125); gy = cv2.Sobel(h, cv2.CV_32F, 0, 1, scale=.125); n = np.dstack([-gx, -gy, np.ones_like(h)]); n /= np.linalg.norm(n, axis=2, keepdims=True); L = np.array(l) / np.linalg.norm(l); d = np.clip((n * L).sum(2), 0, 1); H = L + (0, 0, 1); H /= np.linalg.norm(H); s = np.clip((n * H).sum(2), 0, 1) ** 26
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
