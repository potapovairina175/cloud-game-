"""Build docs/: index.html from page.html + engine.js, app.js, and the offline worker."""
import hashlib, json, re
from pathlib import Path

src = Path(__file__).parent
docs = src.parent / 'docs'
read = lambda n: (src / n).read_text(encoding='utf-8')
write = lambda n, t: (docs / n).write_text(t, encoding='utf-8')

write('app.js', read('app.js'))
digest = lambda f: hashlib.sha256(f.read_bytes()).hexdigest()[:12]
page = read('page.html')
# the same address in the page and in the worker, so nothing is downloaded twice
for name in re.findall(r'<script src="([\w.]+)">', page):
    page = page.replace(f'src="{name}"', f'src="{name}?h={digest(docs / name)}"')
write('index.html', page.replace('/*ENGINE*/', read('engine.js')))
files = {f.name: digest(f)
         for f in sorted(docs.iterdir()) if f.is_file() and f.name not in ('sw.js', '.nojekyll')}
write('sw.js', read('sw.js').replace('/*FILES*/{}', json.dumps(files, indent=1)))
print('docs собрана,', len(files), 'файлов для игры без интернета')
