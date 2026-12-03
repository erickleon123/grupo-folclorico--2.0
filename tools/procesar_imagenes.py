"""Procesa las imágenes originales del grupo para la web.

- Recorta el logo (quita el fondo blanco y lo deja circular/transparente).
- Genera favicon, versión para el menú y para redes sociales.
- Genera recortes de la foto real del grupo (originales/foto-grupo.jpg) para usarlos
  como imágenes provisionales en el hero, nosotros, galería y OG image.

Uso:  python tools/procesar_imagenes.py
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "imagenes"
ORIGINALES = ROOT / "originales"

# ---------------------------------------------------------------- utilidades


def recortar(src: Image.Image, caja, ancho: int, calidad: int = 82) -> Image.Image:
    """Recorta con la caja dada (x1, y1, x2, y2) y escala al ancho indicado."""
    im = src.crop(caja)
    if ancho and im.width > ancho:
        alto = round(im.height * ancho / im.width)
        im = im.resize((ancho, alto), Image.LANCZOS)
    return im


def guardar_jpg(im: Image.Image, nombre: str, calidad: int = 82):
    destino = IMG / nombre
    im.convert("RGB").save(destino, "JPEG", quality=calidad, optimize=True, progressive=True)
    print(f"  {nombre:26s} {im.width}x{im.height}  {destino.stat().st_size/1024:.0f} KB")


def guardar_png(im: Image.Image, nombre: str):
    destino = IMG / nombre
    im.save(destino, "PNG", optimize=True)
    print(f"  {nombre:26s} {im.width}x{im.height}  {destino.stat().st_size/1024:.0f} KB")


# ----------------------------------------------------------------- logo

def procesar_logo():
    print("Logo:")
    # Se usa el emblema nuevo si existe; si no, el logo original del bloque.
    fuente = ORIGINALES / "logo-nuevo.jpg"
    if not fuente.exists():
        fuente = ORIGINALES / "logopausernas-logo.png"
    logo = Image.open(fuente).convert("RGBA")
    w, h = logo.size
    px = logo.load()

    # 1) Caja del contenido (todo lo que no sea blanco casi puro).
    minx, miny, maxx, maxy = w, h, 0, 0
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a > 10 and not (r > 245 and g > 245 and b > 245):
                if x < minx:
                    minx = x
                if x > maxx:
                    maxx = x
                if y < miny:
                    miny = y
                if y > maxy:
                    maxy = y

    cx, cy = (minx + maxx) / 2, (miny + maxy) / 2
    radio = min(maxx - minx, maxy - miny) / 2 - 1

    # 2) Máscara circular con borde suavizado (antialias x4).
    escala = 4
    mascara = Image.new("L", (w * escala, h * escala), 0)
    d = ImageDraw.Draw(mascara)
    d.ellipse(
        ((cx - radio) * escala, (cy - radio) * escala,
         (cx + radio) * escala, (cy + radio) * escala),
        fill=255,
    )
    mascara = mascara.resize((w, h), Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.6))
    logo.putalpha(mascara)

    recorte = (round(cx - radio), round(cy - radio), round(cx + radio), round(cy + radio))
    logo = logo.crop(recorte)

    guardar_png(logo.resize((320, 320), Image.LANCZOS), "logo.png")
    logo.resize((64, 64), Image.LANCZOS).save(IMG / "favicon.png", "PNG")
    logo.resize((32, 32), Image.LANCZOS).save(
        IMG / "favicon.ico", "ICO", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)]
    )
    print("  favicon.png / favicon.ico")


# ---------------------------------------------------------------- foto

def procesar_fotos():
    print("Fotos:")
    src = Image.open(ORIGINALES / "foto-grupo.jpg").convert("RGB")

    # Foto vertical para la tarjeta flotante del hero.
    guardar_jpg(recortar(src, (170, 30, 1040, 960), 760), "hero-foto.jpg", 84)

    # Foto apaisada para "Nosotros".
    guardar_jpg(recortar(src, (0, 95, 1280, 960), 1100), "nosotros.jpg", 82)

    # Galería: la foto completa + recortes de detalle (misma foto, otros encuadres).
    guardar_jpg(recortar(src, (0, 0, 1280, 960), 1200), "galeria-1.jpg", 84)      # grupo completo
    guardar_jpg(recortar(src, (180, 120, 640, 700), 620), "galeria-2.jpg", 84)    # máscara + bailarina
    guardar_jpg(recortar(src, (470, 400, 830, 790), 620), "galeria-3.jpg", 84)    # detalle vestuario
    guardar_jpg(recortar(src, (760, 140, 1080, 700), 560), "galeria-4.jpg", 84)   # máscara derecha
    guardar_jpg(recortar(src, (200, 240, 520, 700), 480), "galeria-5.jpg", 84)    # rostro de la máscara
    guardar_jpg(recortar(src, (620, 620, 1160, 960), 640), "galeria-6.jpg", 84)   # polleras y zapatos

    # Imagen para compartir en redes (1200x630).
    guardar_jpg(recortar(src, (0, 110, 1280, 830), 1200), "og-image.jpg", 84)


if __name__ == "__main__":
    print("Generando recursos de imagen…")
    procesar_logo()
    procesar_fotos()
    # Elimina los archivos de relleno (3 bytes) que venían en el proyecto.
    for basura in IMG.glob("*.jpg"):
        if basura.stat().st_size < 100:
            print(f"  eliminando archivo vacío {basura.name}")
            basura.unlink()
    print("Listo.")
