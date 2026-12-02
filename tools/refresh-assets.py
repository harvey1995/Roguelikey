"""Regenerate bundled images after replacing backgrounds, portraits or emblem files.
Local file previews prefer these images; HTTP previews use them as error recovery.
No third-party dependencies. This script is not needed to run the Demo.
"""
from pathlib import Path
import base64
import hashlib
import json
import runpy

root = Path(__file__).resolve().parents[1]
files = sorted((root / 'assets' / 'portraits').glob('*.svg'))
files.append(root / 'assets' / 'icons' / 'emblem.svg')
files.extend(sorted((root / 'assets' / 'backgrounds').glob('*')))
assets = {}
hashes = {}
for path in files:
    key = path.relative_to(root / 'assets').as_posix()
    mime = {'.svg':'image/svg+xml','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp'}.get(path.suffix.lower())
    if not mime:
        continue
    raw = path.read_bytes()
    assets[key] = 'data:' + mime + ';base64,' + base64.b64encode(raw).decode('ascii')
    hashes[key] = hashlib.sha256(raw).hexdigest()[:12]
(root / 'data' / 'assets-inline.js').write_text(
    '/* Generated from the independent image files by tools/refresh-assets.py. */\n'
    + 'window.DEMO_INLINE_ASSETS = ' + json.dumps(assets, ensure_ascii=False, indent=2) + ';\n'
    + 'window.DEMO_ASSET_HASHES = ' + json.dumps(hashes, ensure_ascii=False, indent=2) + ';\n',
    encoding='utf-8'
)
print(f'Updated {len(assets)} local asset fallbacks.')
runpy.run_path(str(root / 'tools' / 'refresh-cache.py'), run_name='__main__')
