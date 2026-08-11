"""
Genera un QR code para las flores de Alejandra.
El QR apunta al sitio publicado en GitHub Pages.

Si algun dia cambias la direccion de la web, edita la variable URL
de abajo y volve a correr este script.
"""
import qrcode
from qrcode.image.styledpil import StyledPilImage
from qrcode.image.styles.colormasks import RadialGradiantColorMask

# =============================================
#  La web ya esta publicada gratis con GitHub Pages.
#  Esta es la direccion publica del regalo:
# =============================================
URL = "https://sebillasxd2.github.io/Flowers_for_Ale/"

# Donde se guarda el QR (ruta relativa, dentro de este mismo repo)
SALIDA = "qr_flores.png"

qr = qrcode.QRCode(
    version=1,
    error_correction=qrcode.constants.ERROR_CORRECT_H,
    box_size=12,
    border=2,
)
qr.add_data(URL)
qr.make(fit=True)

# QR con estilo (dorado/rosa sobre fondo oscuro)
img = qr.make_image(
    image_factory=StyledPilImage,
    color_mask=RadialGradiantColorMask(
        back_color=(26, 10, 46),       # Fondo oscuro
        center_color=(255, 215, 0),     # Centro dorado
        edge_color=(255, 105, 180),     # Bordes rosa
    )
)

img.save(SALIDA)
print(f"QR generado: {SALIDA}")
print(f"Apunta a: {URL}")
print()
print("COMO USARLO:")
print("1. Abri el archivo 'qr_flores.png' (quedo en la carpeta del proyecto).")
print("2. Imprimilo o mandaselo a Alejandra.")
print("3. Al escanearlo con la camara del celular, se abre el sitio en GitHub Pages.")
print()
print("Nota: si mas adelante cambias la direccion de la web,")
print("edita la variable URL de este script y volve a ejecutarlo.")
