#!/usr/bin/env python3
"""Copy the shared header and footer into every page.

Edit partials/header.html or partials/footer.html, then run:

    python3 tools/sync_partials.py

Each page marks where the partials go with:

    <!-- @header --> ... <!-- /@header -->
    <!-- @footer --> ... <!-- /@footer -->

The current page's nav link gets aria-current="page" automatically.
"""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent.parent
PARTIALS = {name: (ROOT / "partials" / f"{name}.html").read_text().strip() for name in ("header", "footer")}


def mark_current(html: str, page: str) -> str:
    # Highlight the link to this page (and its dropdown parent, if any).
    link = f'<a href="{page}">'
    if link not in html:
        return html
    html = html.replace(link, f'<a href="{page}" aria-current="page">')
    # If the link lives inside a dropdown, flag the dropdown too.
    pattern = re.compile(r'<li class="has-sub">((?:(?!<li class="has-sub">|</ul>).)*?aria-current="page")', re.S)
    return pattern.sub(lambda m: '<li class="has-sub is-current">' + m.group(1), html, count=1)


def sync(path: Path) -> bool:
    text = path.read_text()
    original = text
    for name, body in PARTIALS.items():
        block = mark_current(body, path.name) if name == "header" else body
        text = re.sub(
            rf"<!-- @{name} -->.*?<!-- /@{name} -->",
            lambda _: f"<!-- @{name} -->\n{block}\n<!-- /@{name} -->",
            text,
            flags=re.S,
        )
    if text != original:
        path.write_text(text)
        return True
    return False


if __name__ == "__main__":
    for page in sorted(ROOT.glob("*.html")):
        print(("updated  " if sync(page) else "unchanged ") + page.name)
