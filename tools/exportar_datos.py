"""Genera content/datos.js a partir de los JSON de /content.

Ese archivo es solo un respaldo: permite ver el sitio abriendo index.html
directamente (sin servidor) y mantiene el contenido visible si un JSON falla.
La fuente de verdad siempre son los archivos /content/*.json que edita el
panel de administración (Decap CMS).

Uso:  python tools/exportar_datos.py
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"
ARCHIVOS = [
    "sitio",
    "inicio",
    "nosotros",
    "presentaciones",
    "integrantes",
    "galeria",
    "contacto",
]


def main():
    datos = {}
    for nombre in ARCHIVOS:
        ruta = CONTENT / f"{nombre}.json"
        with ruta.open(encoding="utf-8") as f:
            datos[nombre] = json.load(f)
        print(f"  leído {ruta.relative_to(ROOT)}")

    salida = CONTENT / "datos.js"
    contenido = (
        "/* Archivo generado por tools/exportar_datos.py — no editar a mano. */\n"
        "/* Respaldo local del contenido; la fuente de verdad es content/*.json */\n"
        "window.PAUSERNAS_DATOS = "
        + json.dumps(datos, ensure_ascii=False, separators=(",", ":"))
        + ";\n"
    )
    salida.write_text(contenido, encoding="utf-8")
    print(f"  escrito {salida.relative_to(ROOT)} ({salida.stat().st_size / 1024:.1f} KB)")


if __name__ == "__main__":
    main()
