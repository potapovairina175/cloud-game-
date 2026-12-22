"""Turn rendered frames (*.raw) into docs/art: one small file per movement.

A file is raw deflate of two planes: palette index, then packed normal (4 + 4 bits).
Sprites are stored turned on their side, they compress better that way.
Palettes live in palettes.json and stay fixed, so changing one movement changes one file.
Usage: python3 atlas.py [folder with raw files]
"""
import json, os, sys, zlib
from pathlib import Path
import numpy as np
from PIL import Image

HERE = Path(__file__).parent
ART = HERE.parent / 'docs' / 'art'
RAW = Path(sys.argv[1]) if len(sys.argv) > 1 else HERE
W, H, OX, OY = 552, 456, 276, 344
PALN = ((2, 64), (4, 56), (1, 48), (3, 10))   # material class, colours
AW, MAXROWS = 2048, 4000

# part file -> list of (animation, frames kept)
R=range
# part file -> list of (animation, frames kept)
HERO=[('h0',[('idle',R(6))]),('h1',[('walk',R(0,20,2))]),('h2',[('side',R(0,16,2))]),('h3',[('slash',[0,2,3,4,6,7,8,9,10,11,12,13,15,16])]),('h4',[('smash',[0,2,3,4,6,7,8,9,10,11,12,13,15,16])]),('h5',[('hurt',[0,2]),('die',[3,5,6,7,8,9,11])]),('h6',[('dash',R(5))]),('h7',[('run',R(16))]),('h8',[('back',R(14))]),('h9',[('parry',R(7))]),('h10',[('leap',R(16))]),('h11',[('exec',R(13))])]
B=[('b0',[('idle',[0,2,4])]),('b1',[('walk',R(0,16,2))]),('b2',[('atk',R(16))]),('b3',[('hurt',R(3))]),('b4',[('die',R(10))]),('b5',[('hop',R(5))]),('b6','gib')]
A=[('a0',[('idle',[0,2,4])]),('a1',[('walk',R(0,16,2))]),('a2',[('atk',R(14))]),('a3',[('hurt',R(3))]),('a4',[('die',R(10))]),('a6','gib')]
G=[('g0',[('idle',R(4))]),('g1',[('walk',R(10))]),('g2',[('atk',R(11))]),('g3',[('block',[0,1]),('hurt',[2,3])]),('g4',[('die',R(8))]),('g6','gib')]
M=[('m0',[('idle',R(4))]),('m1',[('walk',R(4))]),('m2',[('atk',R(9))]),('m3',[('hurt',R(2))]),('m6','gib')]
BEAST=[('r0',[('idle',R(4))]),('r1',[('walk',R(12))]),('r2',[('atk',R(13))]),('r5',[('sweep',R(11))]),('r3',[('hurt',R(2))]),('r4',[('die',R(8))]),('r6','gib')]

CH = dict(h=(HERO, 8, 8, 92/1.22), b=(B, 8, 5, 82), a=(A, 8, 5, 82), g=(G, 5, 5, 78), m=(M, 5, 5, 78), r=(BEAST, 5, 5, 96/1.5))


def crops(part, keep):
    f = RAW / (part + '.raw')
    n = os.path.getsize(f) // (W * H * 7)
    assert max(keep) < n, (part, max(keep), n)
    m = np.memmap(f, np.uint8, 'r', shape=(n, W * H * 7))
    for i in keep:
        c = np.asarray(m[i, :W * H * 4]).reshape(H, W, 4)
        k = np.asarray(m[i, W * H * 4:]).reshape(H, W, 3)
        s = c[..., 3] > 0
        ys, xs = np.where(s.any(1))[0], np.where(s.any(0))[0]
        a, b, w, h = xs[0], ys[0], xs[-1] + 1 - xs[0], ys[-1] + 1 - ys[0]
        yield c[b:b+h, a:a+w].copy(), k[b:b+h, a:a+w].copy(), int(a) - OX, OY - int(b)


def make_palette(sprites):
    pal = [[0, 0, 0, 0]]
    for k, cnt in PALN:
        px = np.concatenate([c[n[..., 2] // 50 == k][:, :3][::1 if k == 3 else 6] for c, n, *_ in sprites[::5]])
        px = px if len(px) else np.zeros((256, 3), np.uint8)
        px = np.concatenate([px] * (1 + 20000 // max(1, len(px))))
        px = px[:len(px) // 256 * 256].reshape(-1, 256, 3)
        q = np.array(Image.fromarray(px).quantize(cnt, Image.MEDIANCUT, kmeans=3).getpalette()).reshape(-1, 3)[:cnt]
        pal += [[*map(int, v), k] for v in q]
    return pal


def make_lut(pal):
    p = np.array(pal)
    g = np.stack(np.meshgrid(*[np.arange(64) * 4 + 2] * 3, indexing='ij'), -1).reshape(-1, 3).astype(np.float32)
    lut = {}
    for k, _ in PALN:
        ids = np.where(p[:, 3] == k)[0]
        q, d = p[ids, :3].astype(np.float32), np.empty(len(g), np.uint8)
        for s in range(0, len(g), 16384):
            d[s:s+16384] = ids[((g[s:s+16384, None] - q[None]) ** 2 * np.float32([.35, .5, .15])).sum(-1).argmin(1)]
        lut[k] = d
    return lut


def encode(c, n, lut):
    f, m, ci = n[..., 2] // 50, c[..., 3] > 0, c.astype(int) >> 2
    ix, o = ci[..., 0] * 4096 + ci[..., 1] * 64 + ci[..., 2], np.zeros(m.shape, np.uint8)
    for k in lut:
        o = np.where(m & (f == k), lut[k][ix], o)
    q = lambda v: np.where(m & (f != 3), np.minimum(15, (v.astype(int) + 8) // 16), 0)
    return o.astype(np.uint8).T, (q(n[..., 0]) * 16 + q(n[..., 1])).astype(np.uint8).T


def pack(sp):
    x = y = h = 0
    pos = {}
    for i in sorted(range(len(sp)), key=lambda i: -sp[i][0].shape[0]):
        r, c = sp[i][0].shape
        if x + c + 1 > AW:
            x, y, h = 0, y + h, 0
        pos[i] = (x, y)
        h = max(h, r + 1)
        x += c + 1
    rows = y + h
    assert rows <= MAXROWS, rows
    A = np.zeros((2, rows, AW), np.uint8)
    for i, (x, y) in pos.items():
        r, c = sp[i][0].shape
        A[0, y:y+r, x:x+c], A[1, y:y+r, x:x+c] = sp[i]
    return A, pos, rows


def main():
    ART.mkdir(parents=True, exist_ok=True)
    pf = HERE / 'palettes.json'
    pals = json.loads(pf.read_text()) if pf.exists() else {}
    out, total, made = {}, 0, set()
    for K, (parts, src, nd, ppm) in CH.items():
        an, n, gb, jobs = {}, 0, 0, []
        for part, spec in parts:
            if spec == 'gib':
                gb = n * nd
                jobs.append((part, [p * (10 + src) + k for p in range(9) for k in range(10 + nd)]))
                continue
            keep = []
            for name, fr in spec:
                an[name] = [n, len(fr)]
                n += len(fr)
                keep += [i * src + d for i in fr for d in range(nd)]
            jobs.append((part, keep))
        if K not in pals:
            pals[K] = make_palette([s for part, keep in jobs for s in crops(part, keep)])
        lut, fr, files = make_lut(pals[K]), [], []
        for g, (part, keep) in enumerate(jobs):
            raw = list(crops(part, keep))
            A, pos, rows = pack([encode(c, k, lut) for c, k, *_ in raw])
            z = zlib.compressobj(9, zlib.DEFLATED, -15, 9)
            data = z.compress(A.tobytes()) + z.flush()
            (ART / (part + '.bin')).write_bytes(data)
            made.add(part + '.bin')
            files.append([part + '.bin', AW, rows, len(data)])
            total += len(data)
            for i, (c, _, ox, oy) in enumerate(raw):
                x, y = pos[i]
                fr.append([y, x, c.shape[1], c.shape[0], ox, oy, g])
        out[K] = dict(ppm=round(ppm, 3), nd=nd, gb=gb, an=an, pal=pals[K], files=files, f=fr)
        print(K, len(fr), 'спрайтов', round(sum(f[3] for f in files) / 1e6, 2), 'МБ')
    pf.write_text(json.dumps(pals, separators=(',', ':')))
    (ART / 'art.json').write_text(json.dumps(out, separators=(',', ':')))
    for f in ART.glob('*.bin'):
        if f.name not in made:
            f.unlink()
    print('всего', round(total / 1e6, 2), 'МБ,', len(made), 'файлов')


main()
