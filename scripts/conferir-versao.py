#!/usr/bin/env python3
"""Confere se todas as marcas de versão em site/ batem com o arquivo VERSION.

Roda na automação antes de publicar, para não subir um site com versão misturada
(o que faria o navegador usar CSS/JS antigos do cache).
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
version = (ROOT / "VERSION").read_text().strip()
pattern = re.compile(r"\?v=(v\d+)|Sorocaba Moto Peças (v\d+)")

bad = []
found = 0
for f in sorted(SITE.rglob("*")):
    if not f.is_file() or f.suffix not in {".html", ".js", ".css"}:
        continue
    for m in pattern.finditer(f.read_text(encoding="utf-8")):
        found += 1
        v = m.group(1) or m.group(2)
        if v != version:
            bad.append(f"{f.relative_to(ROOT)}: {v}")

if bad:
    print(f"Versão esperada {version}, mas encontrei outra em:")
    print("\n".join(bad[:50]))
    sys.exit(1)
if not found:
    sys.exit("Nenhuma marca de versão encontrada em site/.")
print(f"OK: {found} marcas de versão, todas {version}.")
