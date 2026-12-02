"""Update local resource URLs from file contents, without a build dependency."""
from pathlib import Path
import hashlib
import re


def refresh(root=None):
    root = Path(root) if root else Path(__file__).resolve().parents[1]
    entry = root / 'index.html'
    html = entry.read_text(encoding='utf-8')
    count = 0

    def update(match):
        nonlocal count
        attribute, path = match.group(1), match.group(2)
        file = root / path
        if not file.is_file():
            raise FileNotFoundError(f'Missing resource: {path}')
        digest = hashlib.sha256(file.read_bytes()).hexdigest()[:12]
        count += 1
        return f'{attribute}="{path}?h={digest}"'

    html = re.sub(r'\b(src|href)="((?:css|js|data|assets)/[^"?#]+)(?:\?[^"#]*)?"', update, html)
    entry.write_text(html, encoding='utf-8')
    print(f'Updated {count} resource content hashes.')


if __name__ == '__main__':
    refresh()
