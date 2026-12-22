"""Sculpt every body and pack it into docs/art: one small file per character.

Usage: python3 bodies.py [letters]       (needs gcc and numpy, takes under a minute)
"""
import json, subprocess, sys, tempfile, zlib
from pathlib import Path
import numpy as np

HERE = Path(__file__).parent
ART = HERE.parent / 'docs' / 'art'
WHO = {  # letter: (name, cell size near, cell size far)
    'h': ('god', .0112, .027), 'b': ('blade', .0150, .034), 'a': ('archer', .0150, .034), 'g': ('guard', .0160, .036),
    'm': ('witch', .0150, .034), 'f': ('dancer', .0150, .034), 's': ('shade', .0150, .034), 'k': ('knight', .0160, .036),
    'p': ('priest', .0150, .034), 'w': ('king', .0165, .036), 'r': ('beast', .0215, .045)}
VX = np.dtype([('p', '<f4', 3), ('n', 'i1', 3), ('c', 'u1', 3), ('m', 'u1'), ('b', 'u1'), ('b2', 'u1'), ('w', 'u1'), ('_', 'u1', 2)])
SPAN = 2.6

tmp = Path(tempfile.mkdtemp())
subprocess.run(['gcc', '-O3', '-march=native', '-ffast-math', '-o', tmp / 'sculpt', HERE / 'sculpt.c', '-lm'], check=True)
ART.mkdir(parents=True, exist_ok=True)
split = lambda a: np.concatenate([(a.astype(np.uint16) & 255).astype(np.uint8), (a.astype(np.uint16) >> 8).astype(np.uint8)]).tobytes()
delta = lambda a: np.diff(a.astype(np.int32), prepend=0)
only = sys.argv[1] if len(sys.argv) > 1 else None  # one letter: rebuild a single body
out, total = (json.loads((ART / 'art.json').read_text()) if only else {}), 0
for k, (name, near, far) in WHO.items():
    if only and k not in only:
        continue
    d = {}
    blob = b''
    for lod, h in enumerate((near, far)):
        subprocess.run([tmp / 'sculpt', k, tmp / k, str(h)], check=True, stderr=subprocess.DEVNULL)
        j = json.loads((tmp / (k + '.json')).read_text())
        raw = (tmp / (k + '.msh')).read_bytes()
        v = np.frombuffer(raw, VX, j['nv'])
        ix = np.frombuffer(raw, '<i4', j['ni'], j['nv'] * VX.itemsize)
        assert np.abs(v['p']).max() < SPAN, (name, np.abs(v['p']).max())
        p = np.round(v['p'] / SPAN * 32767).astype(np.int32)
        blob += b''.join(split(delta(p[:, i])) for i in range(3))
        blob += b''.join(v['n'][:, i].tobytes() for i in range(3)) + b''.join(v['c'][:, i].tobytes() for i in range(3)) + b''.join(v[q].tobytes() for q in ('m', 'b', 'b2', 'w'))
        e = (delta(ix) & 0xffffff).astype(np.uint32)
        blob += b''.join(((e >> s) & 255).astype(np.uint8).tobytes() for s in (0, 8, 16))
        rng = {int(b): r for b, r in j['bones'].items()}
        if 'fist' in j:
            rng[20] = j['fist']
        for i, (on, s, n) in enumerate(j.get('caps', [])):
            rng[21 + i] = [s, n]
        if lod == 0:
            d = {q: j[q] for q in ('cloth', 'hip', 'sh', 'head', 'chest', 'len', 'cap', 'bind')}
            d['lod'] = []
        d['lod'].append(dict(nv=j['nv'], ni=j['ni'], r=rng))
    z = zlib.compressobj(9, zlib.DEFLATED, -15, 9)
    data = z.compress(blob) + z.flush()
    (ART / (name + '.bin')).write_bytes(data)
    d.update(file=name + '.bin', bytes=len(data), raw=len(blob))
    out[k] = d
    total += len(data)
    print(f"{name:8} {d['lod'][0]['nv']:6} точек, дальняя {d['lod'][1]['nv']:5}, {len(data) / 1024:.0f} КБ")
(ART / 'art.json').write_text(json.dumps(out, separators=(',', ':')))
for f in ART.glob('*.bin'):
    if f.name not in {n + '.bin' for n, *_ in WHO.values()}:
        f.unlink()
print('всего', round(total / 1e6, 2), 'МБ')
