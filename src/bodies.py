"""Sculpt every body and pack it into docs/art: one small file per character.

Usage: python3 bodies.py [letters]       (needs gcc and numpy, takes under a minute)
"""
import atexit, shutil, os, json, subprocess, sys, tempfile, zlib
from pathlib import Path
from multiprocessing import Pool
import numpy as np

HERE = Path(__file__).parent
ART = HERE.parent / 'docs' / 'art'
WHO = {  # letter: (name, cell size of the sculpture, triangles near / middle / far)
    'h': ('god', .0112, (165000, 40000, 9000)), 'b': ('blade', .0095, (27000, 10500, 3000)), 'a': ('archer', .0095, (27000, 10500, 3000)), 'g': ('guard', .0095, (31000, 10500, 3000)),
    'm': ('witch', .0095, (27000, 10500, 3000)), 'f': ('dancer', .0095, (27000, 10500, 3000)), 's': ('shade', .0095, (27000, 10500, 3000)), 'k': ('knight', .0092, (36000, 10500, 3000)),
    'p': ('priest', .0095, (27000, 10500, 3000)), 'j': ('spearmaid', .0095, (27000, 10500, 3000)), 'w': ('king', .0095, (80000, 23000, 4600)), 'r': ('beast', .0200, (34000, 10500, 3000)),
    't': ('bull', .0190, (30000, 10500, 3000)), 'n': ('goatman', .0140, (20000, 10500, 3000)), 'y': ('shaman', .0140, (20000, 10500, 3000)),
    # people of the city
    'c': ('halberd', .0095, (27000, 10500, 3000)), 'x': ('crossbow', .0095, (27000, 10500, 3000)), 'v': ('sergeant', .0095, (29000, 10500, 3000)), 
    # those who make a god's life hard
    'l': ('hunter', .0095, (28000, 10500, 3000)), 'i': ('pike', .0095, (28000, 10500, 3000)), 'e': ('exorcist', .0095, (28000, 10500, 3000)),
    'd': ('greatsword', .0092, (36000, 10500, 3000)), 'o': ('bulwark', .0092, (36000, 10500, 3000)),
    # the late ones: the keeper, the thrower of the disc, the drummer
    'q': ('keeper', .0095, (29000, 10500, 3000)), 'u': ('thrower', .0095, (29000, 10500, 3000)), 'z': ('drummer', .0095, (34000, 10500, 3000)),
    # the alchemist, the bearer of the standard, the queen of the elves
    '0': ('alchemist', .0095, (30000, 10500, 3000)), '6': ('bearer', .0095, (31000, 10500, 3000)), '7': ('queen', .0092, (70000, 23000, 4600)),
    # the masters
    '1': ('giant', .0110, (80000, 23000, 4600)), '2': ('inquisitor', .0088, (70000, 23000, 4600)), '3': ('monarch', .0092, (80000, 23000, 4600)),
    '8': ('shadow', .0112, (165000, 40000, 9000)),
    '4': ('warlord', .0092, (75000, 23000, 4600)), '5': ('druid', .0092, (80000, 23000, 4600)),
    # the same elves, taken by the forest
    'B': ('wild_blade', .0140, (21000, 10500, 3000)), 'A': ('wild_archer', .0140, (21000, 10500, 3000)), 'G': ('wild_guard', .0150, (24000, 10500, 3000)),
    'F': ('wild_dancer', .0140, (21000, 10500, 3000)), 'S': ('wild_shade', .0140, (20000, 10500, 3000)), 'K': ('wild_knight', .0150, (22000, 10500, 3000))}
# bodies whose fine work is carved once and kept as a picture (skin): light shapes, one sheet for all three
SKINNED = {'8': (2048, (46000, 17000, 7000)), 'h': (2048, (46000, 17000, 7500)),
           **{k: (1024, (7400, 2900, 1200, 640)) for k in 'bagsmfpjcxvlieqzu06'}, **{k: (1024, (8400, 3200, 1350, 700)) for k in 'kdo'},
           **{k: (1536, (16600, 5800, 2000, 900)) for k in 'w1273 45'.replace(' ', '')}}
VX = np.dtype([('p', '<f4', 3), ('n', 'i1', 3), ('c', 'u1', 3), ('m', 'u1'), ('b', 'u1'), ('b2', 'u1'), ('w', 'u1'), ('_', 'u1', 2)])
SPAN = 2.6

tmp = Path(tempfile.mkdtemp())
ME = os.getpid()
atexit.register(lambda: os.getpid() == ME and shutil.rmtree(tmp, ignore_errors=True))  # the drafts weigh gigabytes
subprocess.run(['gcc', '-O3', '-march=native', '-ffast-math', '-o', tmp / 'sculpt', HERE / 'sculpt.c', '-lm'], check=True)
subprocess.run(['g++', '-O3', '-march=native', '-o', tmp / 'decimate', HERE / 'decimate.cpp'], check=True)
for n in ('unwrap', 'skin'):
    subprocess.run(['g++', '-O3', '-march=native', '-ffast-math', '-fopenmp', '-o', tmp / n, HERE / (n + '.cpp')], check=True)
ART.mkdir(parents=True, exist_ok=True)
split = lambda a: np.concatenate([(a.astype(np.uint16) & 255).astype(np.uint8), (a.astype(np.uint16) >> 8).astype(np.uint8)]).tobytes()
delta = lambda a: np.diff(a.astype(np.int32), prepend=0)
only = sys.argv[1] if len(sys.argv) > 1 else None  # one letter: rebuild a single body
out, total = (json.loads((ART / 'art.json').read_text()) if only else {}), 0
def spread(a, have):
    """colours run out past the edges of every patch, so that no seam shows from afar"""
    import cv2
    out, m = a.copy(), have.astype(np.float32)
    lv = [(a * m[..., None], m)]
    while min(lv[-1][0].shape[:2]) > 4:
        x, w = lv[-1]
        x2, w2 = [cv2.resize(q, None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA) for q in (x, w)]
        k = np.where(w2 > 0, 1 / np.maximum(w2, 1e-9), 0)
        x2 = x2.reshape(*w2.shape, -1)
        lv.append((x2 * k[..., None], (w2 > 0).astype(np.float32)))
    f = lv[-1][0]
    for x, w in lv[-2::-1]:
        f = cv2.resize(f, (w.shape[1], w.shape[0]), interpolation=cv2.INTER_LINEAR).reshape(*w.shape, -1)
        f = np.where(w[..., None] > 0, x, f)
    return f


FAR = {}


def lodfile(path):
    raw = Path(path).read_bytes()
    nv, ni = (int(x) for x in np.frombuffer(raw, '<i4', 2))
    e = 8 + nv * VX.itemsize
    return np.frombuffer(raw, VX, nv, 8), np.frombuffer(raw, '<i4', ni, e), np.frombuffer(raw, '<i4', ni // 3, e + ni * 4)


def putlod(path, v, ix, lab):
    Path(path).write_bytes(np.array([len(v), len(ix)], '<i4').tobytes() + v.tobytes() + ix.astype('<i4').tobytes() + lab.astype('<i4').tobytes())


def far(q, run, j, goals):
    """the two shapes seen from afar are thinned freely and get patches of their own on the same sheet:
    bound to the patches of the near one they could never become light"""
    v, ix, lab = lodfile(q('.a.0'))
    # carved anew with a blunt knife: a little fat covers slits and the gaps between plates, so there is one whole body and not a heap of shells
    k = q('').name
    run(tmp / 'sculpt', k, q('_far'), '.0200', FAT='.0065')
    w = json.loads(q('_far.json').read_text())
    r = {int(b): x for b, x in w['bones'].items()}
    for i, (on, s0, n) in enumerate(w.get('caps', [])):
        r[21 + i] = [s0, n]
    q('_far.ranges').write_text(''.join(f'{b} {s0} {n}\n' for b, (s0, n) in r.items()))
    run(tmp / 'decimate', q('_far.msh'), w['nv'], w['ni'], q('_far.ranges'), q('.f'), goals[2], goals[3] + (240 if k in '06' else 120 if k == '2' else 0), NOCOL='1', AFAR='1', KEEP={'0': '2.8', '6': '1.6', '2': '2.6'}.get(k, '1'))
    all_ = [(v, ix, lab), lodfile(q('.f.0')), lodfile(q('.f.1'))]
    base = np.cumsum([0] + [len(a[0]) for a in all_])
    putlod(q('.m'), np.concatenate([a[0] for a in all_]), np.concatenate([a[1] + b for a, b in zip(all_, base)]), np.concatenate([a[2] for a in all_]))
    n = np.cumsum([len(a[2]) for a in all_])
    FAR[q('').name] = (n[0], n[1])


def skin(k, name, cell, j):
    """one light shape, its unfolded skin, the pictures, and two lighter shapes that wear the same skin"""
    from PIL import Image
    size, goals = SKINNED[k]
    q = lambda s: tmp / f'{k}{s}'
    run = lambda *a, **e: subprocess.run([str(x) for x in a], check=True, env={**os.environ, **({'JOIN': '1', 'GIANT': '1'} if k == '1' else {}), **e})  # one skin over all the bones of the giant
    run(tmp / 'decimate', q('.msh'), j['nv'], j['ni'], q('.ranges'), q('.a'), goals[0], NOCOL='1')
    foe = k not in 'h89'
    if foe:
        far(q, run, j, goals)
    run(tmp / 'unwrap', q('.m') if foe else q('.a.0'), q('u'), size, *(['foe', *FAR[k]] if foe else []))
    ps = [subprocess.Popen([tmp / 'sculpt', k, tmp / f'{k}_bake', str(cell), q('u.pts'), q(f'u.o{i}'), str(i), '2'], stderr=subprocess.DEVNULL) for i in (0, 1)]
    assert not any(p.wait() for p in ps)
    q('u.bones').write_text('\n'.join(' '.join(map(str, r)) for r in j['bind']))
    run(tmp / 'skin', q('u'), size, q('u.o0'), q('u.o1'), **({'FOE': str(ord(k) * .377 % 1), 'STUB': {'c': '.22', 'i': '.35'}.get(k, '1')} if foe else {'LORD': '1'} if k == 'h' else {}))
    have = np.fromfile(q('u.cell'), '<i4').reshape(size, size) >= 0
    f = lambda s, c: spread(np.fromfile(q('u' + s), '<f4').reshape(size, size, c), have)
    import io, struct
    parts = []

    def pic(a, q_):
        b = io.BytesIO()
        Image.fromarray(np.clip(np.round(a * 255), 0, 255).astype(np.uint8)).save(b, 'webp', quality=q_, method=6)
        parts.append(b.getvalue())
    pic(np.sqrt(np.clip(f('.rgb', 3), 0, 1)), 92 if size > 2000 else 88)
    pic(f('.gls', 1)[..., 0], 82 if foe else 70)
    # relief is told from the plane of its own patch: two numbers are enough
    n, pat = np.fromfile(q('u.nrm'), '<f4').reshape(size, size, 3), np.fromfile(q('u.pat'), '<i4').reshape(size, size)
    ax = np.fromfile(q('u.axis'), 'i1').reshape(-1, 4)[:, :3].astype(np.float32)
    ax /= np.linalg.norm(ax, axis=1, keepdims=True)
    side = np.where(np.abs(ax[:, 1:2]) < .9, [[0, 1, 0]], [[1, 0, 0]]).astype(np.float32)
    U = np.cross(side, ax)
    U /= np.linalg.norm(U, axis=1, keepdims=True)
    W = np.cross(ax, U)
    t = np.stack([(n * B[pat]).sum(2) for B in (U, W, ax)], 2) * have[..., None]
    low = (t[..., 2] < .05) & have  # what leans over the edge of its patch is laid flat
    l = np.maximum(np.hypot(t[..., 0], t[..., 1]), 1e-6)
    for i in (0, 1):
        t[..., i] = np.where(low, t[..., i] / l * .998, t[..., i])
    t = spread(t[..., :2], have)
    pic(t[..., 0] * .5 + .5, 84 if size > 2000 else 80)
    pic(t[..., 1] * .5 + .5, 84 if size > 2000 else 80)
    if k == 'h':  # where the fire shows through
        pic(f('.emi', 1)[..., 0], 80)
    (ART / f'{name}.skn').write_bytes(struct.pack('<4I', *map(len, parts[:4])) + b''.join(parts))
    raw = q('.a.0').read_bytes()
    nv, ni = (int(x) for x in np.frombuffer(raw, '<i4', 2))
    v = raw[8:8 + nv * VX.itemsize]
    ix, lab = raw[8 + nv * VX.itemsize:][:ni * 4], np.frombuffer(raw, '<i4', ni // 3, 8 + nv * VX.itemsize + ni * 4)
    q('.b').write_bytes(v + ix)
    cut = [0, *(np.flatnonzero(np.diff(lab)) + 1), len(lab)]
    q('.branges').write_text(''.join(f'{lab[a]} {a * 3} {(b - a) * 3}\n' for a, b in zip(cut, cut[1:])))
    run(tmp / 'decimate', q('.b'), nv, ni, q('.branges'), q('.d'), ni // 3, *(goals[1:2] if foe else goals[1:]), NOCOL='1', CHARTS=q('u.uv'))
    if foe:
        uv, at = np.fromfile(q('u.uv'), np.dtype([('c', '<i4'), ('u', '<f4', (3, 2))])), ni // 3
        for i in (0, 1):
            fa = lodfile(q(f'.f.{i}'))
            putlod(q(f'.d.{i + 2}'), *fa)
            t = uv[at:at + len(fa[2])]
            at += len(fa[2])
            o = np.zeros(len(t) * 3, np.dtype([('u', '<f4', 2), ('c', '<i4')]))
            o['u'], o['c'] = t['u'].reshape(-1, 2), np.repeat(t['c'], 3)
            o.tofile(q(f'.d.{i + 2}.uv'))
    return goals


def one(k):
    name, cell, goals = WHO[k]
    d = {}
    blob = b''
    subprocess.run([tmp / 'sculpt', k, tmp / k, str(cell)], check=True, stderr=subprocess.DEVNULL)
    j = json.loads((tmp / (k + '.json')).read_text())
    src = {int(b): r for b, r in j['bones'].items()}
    if 'fist' in j:
        src[20] = j['fist']
    for i, (on, s, n) in enumerate(j.get('caps', [])):
        src[21 + i] = [s, n]
    (tmp / (k + '.ranges')).write_text(''.join(f'{b} {s} {n}\n' for b, (s, n) in src.items()))
    if k in SKINNED:
        goals = skin(k, name, cell, j)
    else:
        subprocess.run([tmp / 'decimate', tmp / (k + '.msh'), str(j['nv']), str(j['ni']), tmp / (k + '.ranges'), tmp / (k + '.d'), *map(str, goals)], check=True)
    for lod in range(len(goals)):
        raw = (tmp / f'{k}.d.{lod}').read_bytes()
        nv, ni = np.frombuffer(raw, '<i4', 2)
        v = np.frombuffer(raw, VX, nv, 8)
        if k in SKINNED:  # these colours are only seen for the moment before the skin arrives
            v = v.copy()
            v['c'] = v['c'] & 0xfc | 2
        ix = np.frombuffer(raw, '<i4', ni, 8 + nv * VX.itemsize)
        lab = np.frombuffer(raw, '<i4', ni // 3, 8 + nv * VX.itemsize + ni * 4)
        if k == '1':  # his skin is one piece: where a triangle of one bone holds on to a point of the next, it gets its own copy that names its bone first. Alive nothing is seen, a cut limb takes no skin along
            own = np.repeat(lab, 3)
            need = (v['b'][ix] != own) & (v['b2'][ix] == own) & (v['m'][ix] != 13)
            u_, back_ = np.unique(ix[need].astype(np.int64) * 64 + own[need], return_inverse=True)
            c = v[u_ // 64].copy()
            c['b'], c['b2'], c['w'] = u_ % 64, c['b'].copy(), 255 - c['w'].astype(np.int32)
            ix = ix.copy()
            ix[need] = nv + back_
            v = np.concatenate([v, c])
            nv = len(v)
        src_ = ix
        if k in SKINNED:  # a point on a seam lies on the sheet in two places: it becomes two points
            uv = np.fromfile(tmp / f'{k}.d.{lod}.uv', '<f4').reshape(-1, 3)
            pt = np.fromfile(tmp / f'{k}.d.{lod}.uv', '<i4').reshape(-1, 3)[:, 2]
            uv = np.clip(np.round(uv[:, :2] * 65535), 0, 65535).astype(np.int64)
            axis = np.fromfile(tmp / f'{k}u.axis', 'i1').reshape(-1, 4)
            key, first_, ix = np.unique(ix.astype(np.int64) << 32 | uv[:, 0] << 16 | uv[:, 1], return_index=True, return_inverse=True)
            v, uv, nv = v[src_[first_]], uv[first_], len(key)
            axis = axis[pt[first_]]
        # points in the order the triangles meet them: neighbours pack better and draw faster
        order = np.argsort(lab, kind='stable')
        ix = ix.reshape(-1, 3)[order].reshape(-1)
        lab = lab[order]
        seen, first = np.unique(ix, return_index=True)
        perm = seen[np.argsort(first)]
        back = np.empty(nv, np.int64)
        back[perm] = np.arange(len(perm))
        v, ix, nv = v[perm], back[ix], len(perm)
        if k in SKINNED:
            uv, axis = uv[perm], axis[perm]
        rng = {int(b): [int(np.argmax(lab == b)) * 3, int((lab == b).sum()) * 3] for b in np.unique(lab)}
        assert np.abs(v['p']).max() < SPAN, (name, np.abs(v['p']).max())
        p = np.round(v['p'] / SPAN * 32767).astype(np.int32)
        blob += b''.join(split(delta(p[:, i])) for i in range(3))
        blob += b''.join(v['n'][:, i].tobytes() for i in range(3)) + b''.join(v['c'][:, i].tobytes() for i in range(3)) + b''.join(v[q].tobytes() for q in ('m', 'b', 'b2', 'w'))
        if k in SKINNED:
            blob += b''.join(split(delta(uv[:, i])) for i in range(2)) + b''.join(axis[:, i].tobytes() for i in range(3))
        e = (delta(ix) & 0xffffff).astype(np.uint32)
        blob += b''.join(((e >> s) & 255).astype(np.uint8).tobytes() for s in (0, 8, 16))
        if lod == 0:
            d = {q: j[q] for q in ('cloth', 'hip', 'sh', 'head', 'chest', 'len', 'cap', 'bind')}
            d['lod'] = []
            if k in SKINNED:
                d['skin'] = [name + '.skn', (ART / f'{name}.skn').stat().st_size]
        d['lod'].append(dict(nv=int(nv), ni=int(ni), r=rng))
    z = zlib.compressobj(9, zlib.DEFLATED, -15, 9)
    data = z.compress(blob) + z.flush()
    (ART / (name + '.bin')).write_bytes(data)
    d.update(file=name + '.bin', bytes=len(data), raw=len(blob))
    print(f"{name:8} " + ' '.join(f"{l['ni'] // 3}/{l['nv']}" for l in d['lod']) + f" {len(data) / 1024:.0f} КБ, картинка {d['skin'][1] / 1024 if 'skin' in d else 0:.0f}", flush=True)
    return k, d, len(data)


with Pool(2) as pool:
    for k, d, n in pool.imap_unordered(one, [k for k in WHO if not only or k in only], 1):
        out[k] = d
        total += n
out = {k: out[k] for k in WHO if k in out}
(ART / 'art.json').write_text(json.dumps(out, separators=(',', ':')))
for f in [*ART.glob('*.bin'), *ART.glob('*.skn')]:
    if f.name not in {'fx.bin', 'mus.bin'} | {n + e for n, *_ in WHO.values() for e in ('.bin', '.skn')}:
        f.unlink()
print('всего', round(total / 1e6, 2), 'МБ')
