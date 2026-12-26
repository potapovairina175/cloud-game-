"""Sculpt every body and pack it into docs/art: one small file per character.

Usage: python3 bodies.py [letters]       (needs gcc and numpy, takes under a minute)
"""
import json, subprocess, sys, tempfile, zlib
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
    # the third brother
    '9': ('decay', .0112, (165000, 40000, 9000)),
    '4': ('warlord', .0092, (75000, 23000, 4600)), '5': ('druid', .0092, (80000, 23000, 4600)),
    # the same elves, taken by the forest
    'B': ('wild_blade', .0140, (21000, 10500, 3000)), 'A': ('wild_archer', .0140, (21000, 10500, 3000)), 'G': ('wild_guard', .0150, (24000, 10500, 3000)),
    'F': ('wild_dancer', .0140, (21000, 10500, 3000)), 'S': ('wild_shade', .0140, (20000, 10500, 3000)), 'K': ('wild_knight', .0150, (22000, 10500, 3000))}
VX = np.dtype([('p', '<f4', 3), ('n', 'i1', 3), ('c', 'u1', 3), ('m', 'u1'), ('b', 'u1'), ('b2', 'u1'), ('w', 'u1'), ('_', 'u1', 2)])
SPAN = 2.6

tmp = Path(tempfile.mkdtemp())
subprocess.run(['gcc', '-O3', '-march=native', '-ffast-math', '-o', tmp / 'sculpt', HERE / 'sculpt.c', '-lm'], check=True)
subprocess.run(['g++', '-O3', '-march=native', '-o', tmp / 'decimate', HERE / 'decimate.cpp'], check=True)
ART.mkdir(parents=True, exist_ok=True)
split = lambda a: np.concatenate([(a.astype(np.uint16) & 255).astype(np.uint8), (a.astype(np.uint16) >> 8).astype(np.uint8)]).tobytes()
delta = lambda a: np.diff(a.astype(np.int32), prepend=0)
only = sys.argv[1] if len(sys.argv) > 1 else None  # one letter: rebuild a single body
out, total = (json.loads((ART / 'art.json').read_text()) if only else {}), 0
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
    subprocess.run([tmp / 'decimate', tmp / (k + '.msh'), str(j['nv']), str(j['ni']), tmp / (k + '.ranges'), tmp / (k + '.d'), *map(str, goals)], check=True)
    for lod in range(len(goals)):
        raw = (tmp / f'{k}.d.{lod}').read_bytes()
        nv, ni = np.frombuffer(raw, '<i4', 2)
        v = np.frombuffer(raw, VX, nv, 8)
        ix = np.frombuffer(raw, '<i4', ni, 8 + nv * VX.itemsize)
        lab = np.frombuffer(raw, '<i4', ni // 3, 8 + nv * VX.itemsize + ni * 4)
        # points in the order the triangles meet them: neighbours pack better and draw faster
        order = np.argsort(lab, kind='stable')
        ix = ix.reshape(-1, 3)[order].reshape(-1)
        lab = lab[order]
        seen, first = np.unique(ix, return_index=True)
        perm = seen[np.argsort(first)]
        back = np.empty(nv, np.int64)
        back[perm] = np.arange(len(perm))
        v, ix, nv = v[perm], back[ix], len(perm)
        rng = {int(b): [int(np.argmax(lab == b)) * 3, int((lab == b).sum()) * 3] for b in np.unique(lab)}
        assert np.abs(v['p']).max() < SPAN, (name, np.abs(v['p']).max())
        p = np.round(v['p'] / SPAN * 32767).astype(np.int32)
        blob += b''.join(split(delta(p[:, i])) for i in range(3))
        blob += b''.join(v['n'][:, i].tobytes() for i in range(3)) + b''.join(v['c'][:, i].tobytes() for i in range(3)) + b''.join(v[q].tobytes() for q in ('m', 'b', 'b2', 'w'))
        e = (delta(ix) & 0xffffff).astype(np.uint32)
        blob += b''.join(((e >> s) & 255).astype(np.uint8).tobytes() for s in (0, 8, 16))
        if lod == 0:
            d = {q: j[q] for q in ('cloth', 'hip', 'sh', 'head', 'chest', 'len', 'cap', 'bind')}
            d['lod'] = []
        d['lod'].append(dict(nv=int(nv), ni=int(ni), r=rng))
    z = zlib.compressobj(9, zlib.DEFLATED, -15, 9)
    data = z.compress(blob) + z.flush()
    (ART / (name + '.bin')).write_bytes(data)
    d.update(file=name + '.bin', bytes=len(data), raw=len(blob))
    print(f"{name:8} {d['lod'][0]['nv']:6} точек, средняя {d['lod'][1]['nv']:5}, дальняя {d['lod'][2]['nv']:4}, {len(data) / 1024:.0f} КБ")
    return k, d, len(data)


with Pool(2) as pool:
    for k, d, n in pool.imap_unordered(one, [k for k in WHO if not only or k in only], 1):
        out[k] = d
        total += n
out = {k: out[k] for k in WHO if k in out}
(ART / 'art.json').write_text(json.dumps(out, separators=(',', ':')))
for f in ART.glob('*.bin'):
    if f.name not in {'fx.bin', 'mus.bin'} | {n + '.bin' for n, *_ in WHO.values()}:
        f.unlink()
print('всего', round(total / 1e6, 2), 'МБ')
