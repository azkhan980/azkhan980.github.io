#!/usr/bin/env python3
"""Pre-upload checker for the portfolio site. Standard library only.

Run from the repo root:   python3 tools/check_site.py
Also refresh sitemap.xml: python3 tools/check_site.py --sitemap

It checks the things that quietly break a static site: missing files,
dead #anchors, duplicate ids, images without alt text, third-party
resources (the CSP only allows this site's own files), broken JSON-LD
and missing SEO tags. Exit code is 1 if any error is found.
"""
import json
import re
import sys
from datetime import date
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://azkhan980.github.io/"
SKIP = ("http:", "https:", "mailto:", "tel:", "data:", "javascript:", "//")


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs, self.anchors, self.ids = [], [], []
        self.external, self.no_alt, self.meta = [], [], {}
        self.title, self._in_title = "", False
        self._in_ld, self.ld = False, []
        self.canonical = None

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get("id"):
            self.ids.append(a["id"])
        if tag == "title":
            self._in_title = True
        if tag == "script":
            if a.get("type") == "application/ld+json":
                self._in_ld = True
            if a.get("src"):
                self._ref(a["src"], True)
        if tag == "link":
            if a.get("rel") == "canonical":
                self.canonical = a.get("href")
            elif a.get("href"):
                self._ref(a["href"], True)
        if tag == "img":
            if a.get("alt") is None:
                self.no_alt.append(a.get("src", "?"))
            if a.get("src"):
                self._ref(a["src"], True)
        if tag == "a" and a.get("href"):
            href = a["href"]
            if href.startswith("#") and len(href) > 1:
                self.anchors.append(href[1:])
            else:
                self._ref(href, False)
        if tag == "meta":
            key = a.get("name") or a.get("property")
            if key:
                self.meta[key] = a.get("content", "")

    def _ref(self, url, loads):
        if url.startswith(SKIP):
            if loads and url.startswith(("http:", "https:", "//")):
                self.external.append(url)
            return
        self.refs.append(url)

    def handle_endtag(self, tag):
        if tag == "title":
            self._in_title = False
        if tag == "script":
            self._in_ld = False

    def handle_data(self, data):
        if self._in_title:
            self.title += data
        if self._in_ld:
            self.ld.append(data)


def main():
    errors, notes = [], []
    index = ROOT / "index.html"
    if not index.exists():
        sys.exit("index.html not found. Run this from the repo root.")
    p = Page()
    p.feed(index.read_text(encoding="utf-8"))

    for ref in sorted(set(p.refs)):
        path = urlparse(ref).path.lstrip("/")
        if path and not (ROOT / path).exists():
            errors.append(f"missing file: {ref}")
    for name in sorted(set(p.anchors)):
        if name not in p.ids:
            errors.append(f"dead anchor: #{name}")
    for i in sorted({i for i in p.ids if p.ids.count(i) > 1}):
        errors.append(f"duplicate id: {i}")
    for src in p.no_alt:
        errors.append(f"image without alt text: {src}")
    for url in sorted(set(p.external)):
        errors.append(f"third-party resource (blocked by the CSP): {url}")

    try:
        data = json.loads("".join(p.ld))
        if data.get("@type") != "Person":
            errors.append("JSON-LD is not a Person")
    except (ValueError, AttributeError):
        errors.append("JSON-LD is missing or not valid JSON")

    if not p.title.strip():
        errors.append("empty <title>")
    for key in ("description", "og:title", "og:description", "og:image"):
        if not p.meta.get(key):
            errors.append(f"missing meta tag: {key}")
    if p.canonical != SITE:
        errors.append(f"canonical should be {SITE}, found {p.canonical}")

    css = ROOT / "extras.css"
    if css.exists():
        for u in re.findall(r"url\(['\"]?([^)'\"]+)", css.read_text(encoding="utf-8")):
            if not u.startswith(SKIP) and not (ROOT / urlparse(u).path).exists():
                errors.append(f"extras.css points to a missing file: {u}")

    big = [f.name for f in ROOT.iterdir() if f.is_file() and f.stat().st_size > 400_000]
    for name in big:
        notes.append(f"large file (over 400 KB): {name}")

    if "--sitemap" in sys.argv:
        (ROOT / "sitemap.xml").write_text(
            '<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
            f"  <url><loc>{SITE}</loc><lastmod>{date.today()}</lastmod></url>\n"
            "</urlset>\n",
            encoding="utf-8",
        )
        notes.append(f"sitemap.xml refreshed ({date.today()})")

    for n in notes:
        print("note :", n)
    for e in errors:
        print("ERROR:", e)
    print(f"\n{len(errors)} error(s). "
          f"Checked {len(set(p.refs))} file links, {len(set(p.anchors))} anchors, "
          f"{len(p.ids)} ids.")
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
