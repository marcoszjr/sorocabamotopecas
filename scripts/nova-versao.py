#!/usr/bin/env python3
"""Sobe a versão do site (v1 -> v2) e registra a mudança no CHANGELOG.

Uso:
    python3 scripts/nova-versao.py "Descrição curta da mudança"

Atualiza, dentro de site/:
  - <meta name="generator" content="Sorocaba Moto Peças vNN">
  - endereços dos arquivos com versão (styles.css?v=vNN, app.js?v=vNN ...)
  - cabeçalhos "Sorocaba Moto Peças vNN · AAAA-MM-DD" de app.js e styles.css
e também VERSION e CHANGELOG.md.
"""
import datetime
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
TEXT = {".html", ".js", ".css", ".xml", ".txt"}


def main():
    if len(sys.argv) < 2 or not sys.argv[1].strip():
        sys.exit('Informe a descrição: python3 scripts/nova-versao.py "o que mudou"')
    desc = sys.argv[1].strip()
    old = (ROOT / "VERSION").read_text().strip()
    m = re.fullmatch(r"v(\d+)", old)
    if not m:
        sys.exit(f"VERSION inválido: {old!r}")
    new = f"v{int(m.group(1)) + 1}"
    today = datetime.date.today().isoformat()

    changed = 0
    for f in SITE.rglob("*"):
        if not f.is_file() or f.suffix not in TEXT:
            continue
        t = f.read_text(encoding="utf-8")
        n = t.replace(f"?v={old}", f"?v={new}")
        n = n.replace(f'content="Sorocaba Moto Peças {old}"', f'content="Sorocaba Moto Peças {new}"')
        n = re.sub(rf"Sorocaba Moto Peças {old} · \d{{4}}-\d{{2}}-\d{{2}}", f"Sorocaba Moto Peças {new} · {today}", n)
        if n != t:
            f.write_text(n, encoding="utf-8")
            changed += 1

    (ROOT / "VERSION").write_text(new + "\n")
    cl = ROOT / "CHANGELOG.md"
    lines = cl.read_text(encoding="utf-8").splitlines()
    d = datetime.date.today().strftime("%d/%m/%Y")
    row = f"| {new} | {d} | {desc} |"
    # insere logo abaixo do cabeçalho da tabela (linha |---|)
    idx = next(i for i, l in enumerate(lines) if l.startswith("|---"))
    lines.insert(idx + 1, row)
    cl.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"{old} -> {new} ({changed} arquivos atualizados)")


if __name__ == "__main__":
    main()
