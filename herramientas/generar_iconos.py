"""
Genera todos los iconos e imagenes de marca de la pagina:

    icons/favicon.ico            pestana del navegador
    icons/icon-192.png           icono PWA (instalar en el celular)
    icons/icon-512.png           icono PWA en alta resolucion
    icons/maskable-512.png       version "maskable" (Android recorta en circulo)
    icons/apple-touch-icon.png   icono cuando se agrega a pantalla de inicio en iPhone
    og-image.png                 la tarjeta que se ve al compartir el link por WhatsApp

Todo se dibuja con Pillow (no depende de internet ni de imagenes externas),
usando la paleta de la pagina: fondo morado oscuro + girasol dorado/rosa.

Uso:
    python herramientas/generar_iconos.py
"""

import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

RAIZ = Path(__file__).resolve().parent.parent
ICONS = RAIZ / "icons"
ICONS.mkdir(exist_ok=True)

# Paleta tomada directo del index.html
MORADO_OSCURO = (10, 0, 21)
MORADO_MEDIO = (26, 10, 46)
DORADO = (255, 215, 0)
DORADO_OSCURO = (218, 165, 32)
ROSA = (255, 105, 180)
CENTRO_MARRON = (139, 69, 19)
CENTRO_MARRON_OSC = (101, 67, 33)

FUENTE_SCRIPT = Path(r"C:\Windows\Fonts\KUNSTLER.TTF")
FUENTE_SUB = Path(r"C:\Windows\Fonts\segoeui.ttf")


def fondo_radial(size, color_centro, color_borde):
    """Crea un fondo con degradado radial (morado oscuro tipo la pagina)."""
    img = Image.new("RGB", (size, size), color_borde)
    px = img.load()
    cx, cy = size / 2, size / 2
    max_d = math.hypot(cx, cy)
    for y in range(size):
        for x in range(size):
            d = math.hypot(x - cx, y - cy) / max_d
            d = min(d, 1)
            r = int(color_centro[0] + (color_borde[0] - color_centro[0]) * d)
            g = int(color_centro[1] + (color_borde[1] - color_centro[1]) * d)
            b = int(color_centro[2] + (color_borde[2] - color_centro[2]) * d)
            px[x, y] = (r, g, b)
    return img


def dibujar_girasol(draw, cx, cy, radio, n_petalos=14, grosor_petalo=None):
    """Dibuja un girasol estilizado centrado en (cx, cy)."""
    if grosor_petalo is None:
        grosor_petalo = radio * 0.34

    # Petalos
    largo_petalo = radio * 0.95
    for i in range(n_petalos):
        ang = (2 * math.pi / n_petalos) * i
        px_ = cx + math.cos(ang) * largo_petalo * 0.55
        py_ = cy + math.sin(ang) * largo_petalo * 0.55
        color = DORADO if i % 2 == 0 else DORADO_OSCURO

        # Elipse rotada manualmente vía polígono aproximado
        puntos = []
        for t in range(0, 360, 20):
            tr = math.radians(t)
            ex = math.cos(tr) * largo_petalo * 0.5
            ey = math.sin(tr) * grosor_petalo * 0.5
            rx = ex * math.cos(ang) - ey * math.sin(ang)
            ry = ex * math.sin(ang) + ey * math.cos(ang)
            puntos.append((px_ + rx, py_ + ry))
        draw.polygon(puntos, fill=color)

    # Centro del girasol
    r_centro = radio * 0.52
    draw.ellipse(
        [cx - r_centro, cy - r_centro, cx + r_centro, cy + r_centro],
        fill=CENTRO_MARRON,
    )
    r_centro2 = radio * 0.4
    draw.ellipse(
        [cx - r_centro2, cy - r_centro2, cx + r_centro2, cy + r_centro2],
        fill=CENTRO_MARRON_OSC,
    )

    # Textura de semillitas
    n_semillas = 40
    for i in range(n_semillas):
        ang = i * 2.4
        dist = (i / n_semillas) ** 0.5 * r_centro2 * 0.92
        sx = cx + math.cos(ang) * dist
        sy = cy + math.sin(ang) * dist
        s = max(1, radio * 0.02)
        tono = 30 + int(20 * (i % 3))
        draw.ellipse([sx - s, sy - s, sx + s, sy + s], fill=(80 + tono, 50 + tono // 2, 20))


def con_resplandor(img_rgba, cx, cy, radio, blur):
    """Compone un halo dorado difuminado detras de (cx, cy) y lo devuelve."""
    W, H = img_rgba.size
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gr = radio * 1.6
    gd.ellipse([cx - gr, cy - gr, cx + gr, cy + gr], fill=(255, 215, 0, 90))
    glow = glow.filter(ImageFilter.GaussianBlur(blur))
    return Image.alpha_composite(img_rgba, glow)


def icono_app(size, maskable=False):
    """Icono cuadrado: girasol centrado sobre fondo morado radial."""
    img = fondo_radial(size, MORADO_MEDIO, MORADO_OSCURO).convert("RGBA")

    cx, cy = size / 2, size / 2
    # Maskable: el contenido debe caber en el circulo central (safe zone ~66%)
    radio = size * (0.30 if maskable else 0.36)

    img = con_resplandor(img, cx, cy, radio, blur=size * 0.04)
    draw = ImageDraw.Draw(img, "RGBA")
    dibujar_girasol(draw, cx, cy, radio)
    return img.convert("RGB")


def generar_favicon():
    tamanos = [16, 32, 48, 64]
    imgs = [icono_app(s) for s in tamanos]
    imgs[0].save(
        ICONS / "favicon.ico",
        format="ICO",
        sizes=[(s, s) for s in tamanos],
    )
    print(f"  ok  icons/favicon.ico  ({', '.join(str(s) for s in tamanos)}px)")


def generar_iconos_pwa():
    for size in (192, 512):
        img = icono_app(size)
        ruta = ICONS / f"icon-{size}.png"
        img.save(ruta, "PNG")
        print(f"  ok  icons/icon-{size}.png")

    maskable = icono_app(512, maskable=True)
    maskable.save(ICONS / "maskable-512.png", "PNG")
    print("  ok  icons/maskable-512.png")

    apple = icono_app(180)
    apple.save(ICONS / "apple-touch-icon.png", "PNG")
    print("  ok  icons/apple-touch-icon.png")


def texto_centrado(draw, texto, fuente, cx, y, fill, stroke_fill=None, stroke_width=0):
    bbox = draw.textbbox((0, 0), texto, font=fuente, stroke_width=stroke_width)
    w = bbox[2] - bbox[0]
    draw.text((cx - w / 2 - bbox[0], y), texto, font=fuente, fill=fill,
               stroke_fill=stroke_fill, stroke_width=stroke_width)


def generar_og_image():
    """Tarjeta 1200x630 para cuando se comparte el link (WhatsApp, etc.)."""
    W, H = 1200, 630
    img = fondo_radial(W, MORADO_MEDIO, MORADO_OSCURO)
    # Como fondo_radial asume cuadrado, la reescalamos al ancho real
    img = img.resize((W, H)).convert("RGBA")

    # Campo de girasoles abajo, estilo la pagina
    ground_y = H * 0.80
    ImageDraw.Draw(img).rectangle([0, ground_y, W, H], fill=(13, 59, 13))

    posiciones = [0.10, 0.22, 0.34, 0.50, 0.66, 0.78, 0.90]
    for i, xr in enumerate(posiciones):
        x = W * xr
        y = ground_y - 10
        radio = 42 if i % 2 == 0 else 34
        img = con_resplandor(img, x, y - 55, radio, blur=radio * 0.5)
        draw = ImageDraw.Draw(img, "RGBA")
        # tallo
        draw.line([(x, y + 20), (x, y - 40)], fill=(26, 110, 26), width=4)
        dibujar_girasol(draw, x, y - 55, radio, n_petalos=12)

    # Estrellitas
    import random
    rnd = random.Random(7)
    for _ in range(60):
        x = rnd.uniform(0, W)
        y = rnd.uniform(0, H * 0.55)
        s = rnd.uniform(0.6, 2.2)
        a = rnd.randint(60, 200)
        draw.ellipse([x - s, y - s, x + s, y + s], fill=(255, 255, 210, a))

    # Texto principal
    try:
        f_titulo = ImageFont.truetype(str(FUENTE_SCRIPT), 130)
        f_sub = ImageFont.truetype(str(FUENTE_SUB), 34)
    except OSError:
        f_titulo = ImageFont.load_default()
        f_sub = ImageFont.load_default()

    texto_centrado(draw, "Para Alejandra", f_titulo, W / 2, 140, fill=(255, 200, 60),
                    stroke_fill=(120, 40, 10, 120), stroke_width=2)
    texto_centrado(draw, "un jardin de recuerdos que crece cada dia", f_sub, W / 2, 300,
                    fill=(255, 214, 214))

    img = img.convert("RGB")
    ruta = RAIZ / "og-image.png"
    img.save(ruta, "PNG", optimize=True)
    print(f"  ok  og-image.png  ({kb(ruta):.0f} KB)")


def kb(ruta: Path) -> float:
    return ruta.stat().st_size / 1024


def main():
    print("Generando iconos y og-image...\n")
    generar_favicon()
    generar_iconos_pwa()
    generar_og_image()
    print("\nListo.")


if __name__ == "__main__":
    main()
