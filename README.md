# Flores para mi Ale 🌻

Este es un regalo web hecho con amor para **Alejandra**: un jardín de recuerdos,
cartas, canciones y momentos que crece cada día.

**Enlace público (para compartir con Ale):**
👉 https://sebillasxd2.github.io/Flowers_for_Ale/

Con solo abrir ese link desde cualquier celular o computadora, se ve la página completa.

---

## 📖 Índice

1. [Cómo cambiar el contenido](#-cómo-cambiar-el-contenido)
2. [Agregar fotos](#-agregar-fotos)
3. [Regenerar los iconos](#-regenerar-los-iconos)
4. [Generar el código QR](#-generar-el-código-qr)
5. [Publicar en internet gratis (GitHub Pages)](#-publicar-en-internet-gratis-github-pages)
6. [Instalar como app en el celular (PWA)](#-instalar-como-app-en-el-celular-pwa)
7. [Modo aniversario](#-modo-aniversario)
8. [Requisitos para las herramientas](#-requisitos-para-las-herramientas)
9. [Notas](#-notas)

---

## ✏️ Cómo cambiar el contenido

**TODO el contenido editable vive en un solo archivo: `js/datos.js`.**

No hace falta saber programar. Abrí ese archivo con cualquier editor de texto
(el Bloc de notas sirve), cambiá lo que quieras entre comillas, y guardá.
Respetá siempre las comillas `"` y las comas `,` al final de cada línea.

> 💡 Consejo: cambiá el texto que está **entre comillas**, nunca los nombres de
> la izquierda (como `titulo` o `fecha`).

### Agregar una foto a "Recuerdos"

Buscá la sección `recuerdos` y agregá un bloque nuevo:

```js
recuerdos: [
  {
    archivo: "IMG_20260214_001211.jpg",
    caption: "Nuestra primera cita ❤️",
    thumb: "Recuerdos/thumbs/IMG_20260214_001211.jpg",
    src:   "Recuerdos/web/IMG_20260214_001211.jpg"
  },
  // ...las demás fotos...
]
```

(Las rutas `thumb` y `src` las crea sola la herramienta de fotos; ver
[Agregar fotos](#-agregar-fotos) más abajo.)

### Agregar un hito a la historia

Buscá la sección `historia` y agregá un momento en la línea de tiempo:

```js
historia: [
  {
    fecha: "2025-08-08",
    icono: "🌻",
    titulo: "El día que nos hicimos novios",
    texto: "Le dije que sí y el mundo se puso dorado.",
    foto: null
  }
]
```

Si querés que el hito tenga foto, poné el nombre en `foto` (ej. `foto: "mi_foto.jpg"`)
y agregá también `thumb` y `src` como en el ejemplo de Recuerdos.

### Agregar una canción a la playlist

Poné el archivo `.mp3` dentro de la carpeta `Songs/` y sumá un bloque:

```js
playlist: [
  {
    titulo: "A Dónde Vamos",
    artista: "Morat",
    archivo: "Morat - A Dónde Vamos (Video Oficial) (1).mp3",
    src: "Songs/Morat - A Dónde Vamos (Video Oficial) (1).mp3"
  }
]
```

El `src` es siempre `Songs/` seguido del nombre exacto del archivo (con espacios
y acentos incluidos, tal cual se llama).

### Agregar un momento gracioso

Buscá `momentosGraciosos`. Pueden ser solo texto (lo más común):

```js
momentosGraciosos: [
  {
    archivo: null,
    emoji: "😂",
    texto: "La vez que te reíste tanto que te dio hipo."
  }
]
```

Si querés que tenga foto, poné el nombre del archivo en `archivo`
(ej. `archivo: "risa.jpg"`), guardá la imagen en la carpeta `momentos graciosos/`,
corré la herramienta de fotos y agregá `thumb` y `src`.

### Cambiar la carta

Buscá la sección `carta`:

```js
carta: {
  saludo: "Mi amor Ale,",
  cuerpo: "Gracias por cada día a tu lado...",
  firma: "Con todo mi corazón,<br>Sebastián"
}
```

En `firma` podés usar `<br>` para hacer un salto de línea.

### Cambiar las fechas

Buscá la sección `pareja`:

```js
pareja: {
  nombreElla: "Alejandra",
  nombreEl: "Sebastián",
  fechaConocidos: "2025-08-01",   // el día que se CONOCIERON
  fechaNoviazgo:  "2025-08-08"    // el día que se hicieron NOVIOS
}
```

Las fechas van en formato **AÑO-MES-DÍA**.

---

## 📸 Agregar fotos

1. Copiá las fotos nuevas dentro de la carpeta **`Recuerdos/`**
   (o dentro de **`momentos graciosos/`** si son para esa sección).
2. Abrí una terminal en la carpeta del proyecto y corré:

   ```
   python herramientas/optimizar_fotos.py
   ```

Esto crea automáticamente **versiones livianas** de cada foto (una mediana en
`Recuerdos/web/` y una miniatura en `Recuerdos/thumbs/`) para que la página cargue
rapidísimo, incluso con datos móviles.

**Tus fotos originales NUNCA se tocan ni se borran.** Las que ya estaban procesadas
se saltan solas, así que podés correrlo las veces que quieras.

Después, acordate de sumar cada foto nueva en `js/datos.js` (ver ejemplos arriba).

---

## 🎨 Regenerar los iconos

Si cambiaste el diseño o querés volver a generar los iconos de la app y la imagen
que se ve al compartir el link, corré:

```
python herramientas/generar_iconos.py
```

Genera el favicon, los iconos de la app (PWA) y la `og-image.png`
(la tarjeta que aparece al compartir el enlace por WhatsApp).

---

## 🔳 Generar el código QR

Para crear un QR bonito (dorado y rosa) que lleve directo al sitio:

```
python generar_qr.py
```

Necesita el paquete **`qrcode`** instalado (ver [Requisitos](#-requisitos-para-las-herramientas)).
Genera el archivo **`qr_flores.png`** en la carpeta del proyecto, listo para imprimir
o mandar. Al escanearlo, se abre la web.

---

## 🌐 Publicar en internet gratis (GitHub Pages)

La web ya está publicada, pero si alguna vez necesitás volver a activarla:

1. Entrá al repositorio en GitHub.
2. Andá a **Settings** (Configuración).
3. En el menú de la izquierda, tocá **Pages**.
4. En **Branch**, elegí **`main`** y la carpeta **`/(root)`**.
5. Tocá **Save** (Guardar).
6. Esperá uno o dos minutos: GitHub te muestra el link público arriba.

Cada vez que subas cambios al repositorio, la web se actualiza sola.

---

## 📱 Instalar como app en el celular (PWA)

Se puede "instalar" la página como si fuera una app:

1. Abrí el link https://sebillasxd2.github.io/Flowers_for_Ale/ en el navegador del celular.
2. Tocá el menú del navegador (los tres puntos ⋮ o el ícono de compartir).
3. Elegí **"Agregar a pantalla de inicio"**.

Queda con su propio ícono y, una vez abierta la primera vez,
**funciona incluso sin internet**.

---

## 💛 Modo aniversario

La web tiene un detalle especial escondido:

- El **día 8 de cada mes** aparece un mensaje especial (es el día que se hicieron novios).
- El **8 de agosto** es el aniversario grande, con la sorpresa más linda.

¿Querés verlo cualquier otro día para probarlo? Agregá esto al final del link:

- `?aniversario=1` → muestra el mensaje del día especial.
  Ejemplo: `https://sebillasxd2.github.io/Flowers_for_Ale/?aniversario=1`
- `?aniversario=grande` → muestra el aniversario grande (el del 8 de agosto).
  Ejemplo: `https://sebillasxd2.github.io/Flowers_for_Ale/?aniversario=grande`

---

## 🧰 Requisitos para las herramientas

Las herramientas de Python (fotos, iconos y QR) necesitan:

- **Python 3** instalado.
- Los paquetes **Pillow** y **qrcode**. Se instalan una sola vez con:

  ```
  pip install pillow qrcode
  ```

(La web para Ale no necesita nada de esto: se abre sola desde el link.
Python solo hace falta para las tareas de mantenimiento.)

---

## 📝 Notas

- El archivo **`flores_alejandra.html`** es una **versión vieja** que quedó
  **archivada a propósito**. No es la web actual; se conserva solo como recuerdo.
- La web de verdad se arma con `index.html` + los archivos de `js/` y `css/`.
- Todo el contenido editable está en `js/datos.js`.

Hecho con mucho cariño. 🌻💛🌸
