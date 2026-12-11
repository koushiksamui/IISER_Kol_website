"""Assemble prototype pages from partials.

Django equivalent: {% include "partials/header.html" %} inside base.html.
Run: python build.py
"""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent
PARTIALS = ROOT / "partials"
pattern = re.compile(r"<!--\s*@include\s+([\w./-]+)\s*-->")

def include(match: re.Match) -> str:
    name = match.group(1)
    path = PARTIALS / name
    if path.suffix != ".html":
        path = path.with_suffix(".html")
    return path.read_text(encoding="utf-8")

for page in sorted((ROOT / "src").glob("*.html")):
    text = page.read_text(encoding="utf-8")
    built = pattern.sub(include, text)
    if "<!-- @include" in built:
        raise SystemExit(f"Unresolved include in {page.name}")
    (ROOT / page.name).write_text(built, encoding="utf-8")
    print(f"built {page.name}")
