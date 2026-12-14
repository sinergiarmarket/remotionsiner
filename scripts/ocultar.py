"""Oculta zonas sensibles (marcas, productos, tiendas, personas) en capturas.

Uso: python3 scripts/ocultar.py <origen> <destino> x0,y0,x1,y1 [x0,y0,x1,y1 ...]
Las coordenadas están en píxeles de la imagen de origen. Cada zona se pixela
y se difumina para que el texto sea ilegible. Los originales no se suben al repo.
"""
import sys
from PIL import Image, ImageFilter

origen, destino, *zonas = sys.argv[1:]
im = Image.open(origen).convert("RGB")
for z in zonas:
    x0, y0, x1, y1 = map(int, z.split(","))
    caja = im.crop((x0, y0, x1, y1))
    w, h = caja.size
    pix = max(6, min(w, h) // 3)
    caja = caja.resize((max(1, w // pix), max(1, h // pix)), Image.BILINEAR).resize((w, h), Image.BILINEAR)
    caja = caja.filter(ImageFilter.GaussianBlur(max(4, pix // 2)))
    im.paste(caja, (x0, y0))
im.save(destino, quality=92)
