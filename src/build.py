"""Put engine.js into page.html and write docs/index.html."""
from pathlib import Path
src = Path(__file__).parent
page = (src / 'page.html').read_text(encoding='utf-8')
engine = (src / 'engine.js').read_text(encoding='utf-8')
(src.parent / 'docs' / 'index.html').write_text(page.replace('/*ENGINE*/', engine), encoding='utf-8')
print('docs/index.html готов')
