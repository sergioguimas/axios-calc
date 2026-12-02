"""Renderiza og-image.html em app/opengraph-image.png (1200x630).

Uso, na raiz do projeto:  python docs/design/og-image/render.py
"""
from pathlib import Path

from playwright.sync_api import sync_playwright

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parents[2]
SAIDA = RAIZ / "app" / "opengraph-image.png"

with sync_playwright() as p:
    navegador = p.chromium.launch()
    pagina = navegador.new_page(viewport={"width": 1200, "height": 630}, device_scale_factor=1)
    pagina.goto((AQUI / "og-image.html").as_uri())
    pagina.evaluate("document.fonts.ready")
    pagina.wait_for_load_state("networkidle")
    pagina.screenshot(path=str(SAIDA), clip={"x": 0, "y": 0, "width": 1200, "height": 630})
    navegador.close()

print(f"gerado: {SAIDA} ({SAIDA.stat().st_size // 1024} KB)")
