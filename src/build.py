"""Build docs/: index.html from page.html + js/*.js, app.js, and the offline worker."""
import hashlib, json
from pathlib import Path

src = Path(__file__).parent
docs = src.parent / 'docs'
read = lambda n: (src / n).read_text(encoding='utf-8')
write = lambda n, t: (docs / n).write_text(t, encoding='utf-8')

write('app.js', read('app.js'))
digest = lambda f: hashlib.sha256(f.read_bytes()).hexdigest()[:12]
art = {'art/' + f.name: digest(f) for f in sorted((docs / 'art').iterdir())}
page = read('page.html').replace('/*FILES*/{}', json.dumps(art, separators=(',', ':')))
# the same address in the page and in the worker, so nothing is downloaded twice
page = page.replace('src="app.js"', f'src="app.js?h={digest(docs / "app.js")}"')
# Preserve the shipped order of the two modules numbered 36 on every filesystem.
def module_order(f):
    return int(f.name.split('-')[0]), f.name == '36-gorge.js', f.name

modules = sorted((src / 'js').glob('*.js'), key=module_order)
engine = '{\n' + ''.join(f.read_text(encoding='utf-8') + '\n' for f in modules) + '}'
write('index.html', page.replace('/*ENGINE*/', engine))

files = {f.name: digest(f) for f in sorted(docs.iterdir())
         if f.is_file() and f.name not in ('sw.js', '.nojekyll')}
files.update(art)
write('sw.js', read('sw.js').replace('/*FILES*/{}', json.dumps(files, indent=1)))
print('docs собрана,', len(files), 'файлов для игры без интернета')

# everything the page asks for must also travel to the site
import subprocess
lost = [p for p in files if subprocess.run(['git', 'check-ignore', '-q', str(docs / p)], cwd=src).returncode == 0]
assert not lost, 'git не берёт файлы: ' + ', '.join(lost)
