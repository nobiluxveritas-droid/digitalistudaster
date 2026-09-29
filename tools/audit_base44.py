#!/usr/bin/env python3
"""Inventory the exported Base44 application without executing its code."""
import argparse
import re
from collections import Counter
from pathlib import Path

parser = argparse.ArgumentParser()
parser.add_argument("source", type=Path, help="Extracted Base44 ZIP directory")
args = parser.parse_args()
src = args.source.resolve()
app = (src / "src/App.jsx").read_text(encoding="utf-8")
imports = dict(re.findall(r"import\s+(\w+)\s+from\s+['\"](\./pages/[^'\"]+)['\"]", app))
routes = re.findall(r'<Route\s+path="([^"]+)"\s+element=\{<([A-Za-z]\w*)', app)
duplicates = {path: count for path, count in Counter(p for p, _ in routes).items() if count > 1}
functions = sorted(p.stem for p in (src / "base44/functions").glob("*/entry.ts"))
entities = sorted(p.stem for p in (src / "base44/entities").glob("*.jsonc"))
all_code = list((src / "src").rglob("*.jsx")) + list((src / "src").rglob("*.js"))
urls = set()
for path in all_code:
    urls.update(re.findall(r'https?://[^\s\'"`<>]+', path.read_text(encoding="utf-8")))
image_urls = sorted(u for u in urls if "images.unsplash.com" in u or re.search(r"\.(?:png|jpe?g|webp|svg)(?:\?|$)", u))

out = Path(__file__).resolve().parents[1] / "MIGRATION-INVENTORY.md"
lines = [
    "# Digitális TudásTér – Base44 export leltár",
    "",
    "Forrás: a 2026-09-29-én letöltött Base44 ZIP. Ez forráskódleltár, nem működési teszt.",
    "",
    f"- Exportált fájlok: **{sum(1 for p in src.rglob('*') if p.is_file())}**",
    f"- Kifejezett React útvonalak: **{len(routes)}** (a `/admin` alútvonalak és a dinamikus `/tudastar/:slug` külön kezelendők)",
    f"- Oldalmodulok a `src/pages` alatt: **{sum(1 for p in (src/'src/pages').rglob('*.jsx'))}**",
    f"- Base44 szerverfüggvények: **{len(functions)}**; entitások: **{len(entities)}**",
    f"- Forrásban hivatkozott külső képek: **{len(image_urls)}** egyedi URL (a ZIP nem tartalmaz helyi képállományokat)",
    "",
    "## Útvonalak",
    "",
    "| Útvonal | Forráskomponens | Migrációs jelleg |",
    "|---|---|---|",
]
for route, component in routes:
    category = ("külön funkció és jogosultság" if route.startswith(("/admin", "/analytics", "/portal", "/checkout"))
                else "dinamikus tartalom" if ":" in route
                else "űrlap és adatkezelés" if any(x in route for x in ("kerdoiv", "felmero", "urlap", "arajanlat"))
                else "Elementor oldal + működés vizsgálata")
    lines.append(f"| `{route}` | `{imports.get(component, component)}` | {category} |")
lines += ["", "## Ütközések és pótlások", ""]
if duplicates:
    lines += [f"- Dupla útvonal: `{route}` ({count} deklaráció). A React router sorrendje alapján ellenőrizni kell, melyik tartalom él." for route, count in duplicates.items()]
lines += [
    "- A ZIP React/Vite alkalmazás, közvetlenül nem WordPress téma vagy Elementor sablon.",
    "- A képek külső URL-ekről töltődnek; a végleges változathoz médiatárba kell őket importálni és ellenőrizni a felhasználási jogot.",
    "- A Base44 SDK, hitelesítés, adatentitások és szerverfüggvények WordPress oldali megvalósítást igényelnek.",
    "- A fizetés, regisztráció, admin és űrlapok átvitele külön funkcionális és adatvédelmi ellenőrzést igényel.",
    "",
    "## Base44 szerverfüggvények",
    "",
    *[f"- `{name}`" for name in functions],
    "",
    "## Base44 entitások",
    "",
    *[f"- `{name}`" for name in entities],
    "",
    "## Külső képek",
    "",
    *[f"- {url}" for url in image_urls],
    "",
]
out.write_text("\n".join(lines), encoding="utf-8")
print(f"{out}: {len(routes)} routes, {len(functions)} functions, {len(image_urls)} image URLs")
