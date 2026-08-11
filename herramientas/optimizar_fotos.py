"""
Optimizador de fotos para "Flores para mi Ale".

Que hace
--------
Por cada foto original genera dos versiones mas livianas:

    Recuerdos/IMG_1234.jpg   (original, NUNCA se toca ni se borra)
      -> Recuerdos/web/IMG_1234.jpg      max 1600px  -> se ve al abrir la foto
      -> Recuerdos/thumbs/IMG_1234.jpg   max  600px  -> se ve en el collage

La pagina carga primero las miniaturas (rapidisimo, incluso con datos moviles)
y solo baja la version grande cuando Ale toca una foto.

Como se usa
-----------
    python herramientas/optimizar_fotos.py

Cada vez que agregues fotos nuevas a "Recuerdos" o a "momentos graciosos",
volve a correrlo. Las que ya estaban procesadas se saltan solas.

Para rehacer todo desde cero:
    python herramientas/optimizar_fotos.py --forzar
"""

import sys
from pathlib import Path

from PIL import Image, ImageOps

# Carpetas que se revisan (relativas a la raiz del proyecto)
CARPETAS = ["Recuerdos", "momentos graciosos"]

# Extensiones que contamos como foto
EXTENSIONES = {".jpg", ".jpeg", ".png", ".webp", ".bmp", ".heic"}

# Tamano maximo (lado mas largo) y calidad de cada version
PERFILES = {
    "web": {"lado": 1600, "calidad": 82},
    "thumbs": {"lado": 600, "calidad": 78},
}

RAIZ = Path(__file__).resolve().parent.parent


def kb(ruta: Path) -> float:
    return ruta.stat().st_size / 1024


def procesar_foto(origen: Path, carpeta_base: Path, forzar: bool) -> dict:
    """Genera las versiones web/ y thumbs/ de una foto. Devuelve stats."""
    stats = {"origen_kb": kb(origen), "generadas": 0, "salidas_kb": 0.0}

    for perfil, cfg in PERFILES.items():
        destino_dir = carpeta_base / perfil
        destino_dir.mkdir(parents=True, exist_ok=True)
        # Todo sale como .jpg para que pese menos y sea universal
        destino = destino_dir / (origen.stem + ".jpg")

        # Si ya existe y es mas nueva que el original, no la rehacemos
        if destino.exists() and not forzar:
            if destino.stat().st_mtime >= origen.stat().st_mtime:
                stats["salidas_kb"] += kb(destino)
                continue

        with Image.open(origen) as img:
            # Los celulares guardan la rotacion en el EXIF en vez de rotar los
            # pixeles. Sin esto, las fotos verticales salen acostadas.
            img = ImageOps.exif_transpose(img)

            # JPEG no soporta transparencia: aplanamos sobre blanco
            if img.mode in ("RGBA", "LA", "P"):
                img = img.convert("RGBA")
                fondo = Image.new("RGB", img.size, (255, 255, 255))
                fondo.paste(img, mask=img.split()[-1])
                img = fondo
            elif img.mode != "RGB":
                img = img.convert("RGB")

            img.thumbnail((cfg["lado"], cfg["lado"]), Image.LANCZOS)
            img.save(destino, "JPEG", quality=cfg["calidad"], optimize=True, progressive=True)

        stats["generadas"] += 1
        stats["salidas_kb"] += kb(destino)

    return stats


def main() -> int:
    forzar = "--forzar" in sys.argv

    total_original = 0.0
    total_nuevo = 0.0
    total_fotos = 0
    total_generadas = 0

    for nombre in CARPETAS:
        carpeta = RAIZ / nombre
        if not carpeta.is_dir():
            print(f"  (se salta '{nombre}': la carpeta no existe)")
            continue

        # Solo el primer nivel: no queremos releer web/ ni thumbs/
        fotos = sorted(
            f for f in carpeta.iterdir()
            if f.is_file() and f.suffix.lower() in EXTENSIONES
        )

        if not fotos:
            print(f"  (se salta '{nombre}': esta vacia)")
            continue

        print(f"\n{nombre}/  ->  {len(fotos)} foto(s)")
        for foto in fotos:
            try:
                s = procesar_foto(foto, carpeta, forzar)
            except Exception as e:  # una foto corrupta no debe frenar el resto
                print(f"   x  {foto.name}: {e}")
                continue

            total_fotos += 1
            total_original += s["origen_kb"]
            total_nuevo += s["salidas_kb"]
            total_generadas += s["generadas"]

            marca = "+" if s["generadas"] else "="
            print(f"   {marca}  {foto.name:<34} {s['origen_kb']:>8.0f} KB -> {s['salidas_kb']:>7.0f} KB")

    print("\n" + "-" * 62)
    if total_fotos:
        ahorro = 100 * (1 - total_nuevo / total_original) if total_original else 0
        print(f"  {total_fotos} foto(s) | {total_generadas} version(es) nuevas")
        print(f"  Originales: {total_original/1024:.1f} MB   ->   Para la web: {total_nuevo/1024:.1f} MB")
        print(f"  La pagina carga {ahorro:.0f}% mas liviano.")
        print("\n  Tus fotos originales siguen intactas en su carpeta.")
    else:
        print("  No se encontro ninguna foto para optimizar.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
