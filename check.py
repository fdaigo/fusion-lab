from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import unquote, urlsplit

class Page(HTMLParser):
    def __init__(self, content):
        super().__init__()
        self.links, self.ids, self.headings = [], set(), 0
        self.feed(content)

    def handle_starttag(self, tag, fields):
        attrs = dict(fields)
        if tag == 'h1':
            self.headings += 1
        if 'id' in attrs:
            assert attrs['id'] not in self.ids, ('duplicate id', attrs['id'])
            self.ids.add(attrs['id'])
        self.links.extend(attrs[k] for k in ('href', 'src') if k in attrs)

root = Path(__file__).resolve().parent / 'preview'
pages = {file.resolve(): Page(file.read_text()) for file in root.rglob('*.html')}
for file, page in pages.items():
    assert page.headings == 1, file
    for link in page.links:
        url = urlsplit(link)
        if url.scheme or url.netloc:
            continue
        target = (file.parent / unquote(url.path)).resolve() if url.path else file
        target = target / 'index.html' if target.is_dir() else target
        assert target.is_file(), (file, link)
        if url.fragment:
            assert unquote(url.fragment) in pages[target].ids, (file, link)
for key in ('sun', 'magnet', 'future'):
    assert (root/'assets'/f'{key}.pdf').read_bytes().startswith(b'%PDF-')
    assert (root/'assets'/f'{key}.md').is_file()
print(f'{len(pages)}ページのリンク、出典アンカー、見出しと教材を確認')
