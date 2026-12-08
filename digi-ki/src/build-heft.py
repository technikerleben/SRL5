"""Druckt src/fobi02-heft.html als A5-PDF (Chromium) und trägt die Seitenzahlen ins Inhaltsverzeichnis ein.
Aufruf aus dem Ordner digi-ki:  python3 src/build-heft.py
Braucht: playwright (chromium), pypdf"""
import pathlib, re, io
from playwright.sync_api import sync_playwright
from pypdf import PdfReader

here = pathlib.Path(__file__).resolve().parent
src = here / "fobi02-heft.html"
out = here.parent / "fobi02-heft.pdf"

# Woran die Startseite eines Abschnitts im PDF-Text zu erkennen ist (klein, ohne Leerzeichen,
# weil die Sperrschrift den Text in einzelne Buchstaben zerlegt)
MARKEN = {
    "kurz": "eskommtaufsrisikoan",
    "grund": "deraiactisteineverordnung",
    **{f"k{n}": f"kapitel{n}von7" for n in range(1, 8)},
    "anhang": "zumnachschlagen",
}

def drucken(pg):
    pg.goto(src.as_uri()); pg.wait_for_timeout(500)
    pg.evaluate("document.fonts.ready")
    return pg.pdf(prefer_css_page_size=True, print_background=True)

with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page()
    pdf = drucken(pg)
    texte = [re.sub(r"\s+", "", s.extract_text() or "").lower() for s in PdfReader(io.BytesIO(pdf)).pages]
    seiten = {}
    for key, rx in MARKEN.items():
        for i, t in enumerate(texte[3:], start=4):
            if rx in t:
                seiten[key] = i; break
    fehlt = set(MARKEN) - set(seiten)
    if fehlt: raise SystemExit("Nicht gefunden: " + ", ".join(sorted(fehlt)))
    pg.evaluate("s=>document.querySelectorAll('.toc .p[data-to]').forEach(e=>e.textContent=s[e.dataset.to])", seiten)
    pdf = pg.pdf(prefer_css_page_size=True, print_background=True)
    b.close()

out.write_bytes(pdf)
r = PdfReader(io.BytesIO(pdf))
print(f"{out.name}: {len(r.pages)} Seiten, {len(pdf)/1e6:.1f} MB · Inhalt:", seiten)
