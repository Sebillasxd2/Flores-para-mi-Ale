/*
    ===================================================================
    MODULO: MOMENTOS GRACIOSOS   ->  window.Momentos = { abrir }
    ===================================================================
    Pantalla completa (patron .pantalla) con un mosaico jugueton de
    tarjetas tipo nota/polaroid. Cada tarjeta tiene una leve rotacion
    distinta y aparece de forma escalonada.

    Lee DATOS.momentosGraciosos: [{ archivo:null|"x.jpg", emoji, texto, thumb?, src? }]
      - archivo == null  -> tarjeta de SOLO TEXTO (emoji grande + texto)
      - archivo presente -> tarjeta con FOTO (thumb, loading lazy); al tocarla
                            abre openLightbox(src, texto)

    Reglas cumplidas: solo escribe sus archivos, prefijo .mom-, textContent,
    cero recursos externos, mobile-first, tactil, lazy, accesibilidad basica.
*/
(function () {
    'use strict';

    var ID = 'momentos-screen';
    var construido = false;
    var overlay = null;

    // Lee los datos de forma resiliente (window.DATOS o el global compartido).
    function getDatos() {
        var d = null;
        if (typeof window !== 'undefined' && window.DATOS) {
            d = window.DATOS;
        } else if (typeof DATOS !== 'undefined') {
            d = DATOS;
        }
        if (d && Array.isArray(d.momentosGraciosos)) {
            return d.momentosGraciosos;
        }
        return [];
    }

    // Rotacion suave y "aleatoria" pero estable por indice, para que se vea
    // divertido sin marear. Alterna el signo para un vaiven agradable.
    function rotacionPara(i) {
        var magnitudes = [3.2, 1.8, 4.1, 2.4, 3.6, 1.4, 4.5, 2.9];
        var mag = magnitudes[i % magnitudes.length];
        var signo = (i % 2 === 0) ? -1 : 1;
        return (mag * signo).toFixed(2);
    }

    // Codifica una ruta con espacios/acentos (la carpeta es "momentos graciosos").
    function rutaSegura(p) {
        try { return encodeURI(p); } catch (e) { return p; }
    }

    function crearConfeti(cont) {
        // Confeti sutil y decorativo (aria-hidden). Pocas piezas para no pesar.
        var colores = ['#FFD700', '#FF69B4', '#FFEC8B', '#FFB6C1', '#FF1493'];
        var capa = document.createElement('div');
        capa.className = 'mom-confeti';
        capa.setAttribute('aria-hidden', 'true');
        for (var i = 0; i < 14; i++) {
            var trozo = document.createElement('span');
            trozo.className = 'mom-confeti-pieza';
            trozo.style.left = (Math.random() * 100) + '%';
            trozo.style.background = colores[i % colores.length];
            trozo.style.animationDelay = (Math.random() * 6).toFixed(2) + 's';
            trozo.style.animationDuration = (5 + Math.random() * 5).toFixed(2) + 's';
            var s = (5 + Math.random() * 5).toFixed(1);
            trozo.style.width = s + 'px';
            trozo.style.height = s + 'px';
            capa.appendChild(trozo);
        }
        cont.appendChild(capa);
    }

    function crearTarjetaTexto(m, i) {
        var card = document.createElement('div');
        card.className = 'mom-card mom-card-texto';
        card.style.setProperty('--rot', rotacionPara(i) + 'deg');
        card.style.setProperty('--delay', (0.08 * i) + 's');

        var emoji = document.createElement('div');
        emoji.className = 'mom-emoji';
        emoji.setAttribute('aria-hidden', 'true');
        emoji.textContent = m.emoji || '😄';
        card.appendChild(emoji);

        var texto = document.createElement('p');
        texto.className = 'mom-texto';
        texto.textContent = m.texto || '';
        card.appendChild(texto);

        return card;
    }

    function crearTarjetaFoto(m, i) {
        // Boton para que sea accesible con teclado y tactil por defecto.
        var card = document.createElement('button');
        card.type = 'button';
        card.className = 'mom-card mom-card-foto';
        card.style.setProperty('--rot', rotacionPara(i) + 'deg');
        card.style.setProperty('--delay', (0.08 * i) + 's');

        var descripcion = m.texto || 'Momento gracioso';
        card.setAttribute('aria-label', 'Ampliar foto: ' + descripcion);

        var marco = document.createElement('div');
        marco.className = 'mom-foto-marco';

        var img = document.createElement('img');
        img.className = 'mom-foto';
        img.loading = 'lazy';
        img.decoding = 'async';
        img.alt = descripcion;
        img.src = rutaSegura(m.thumb);
        marco.appendChild(img);
        card.appendChild(marco);

        if (m.emoji) {
            var badge = document.createElement('span');
            badge.className = 'mom-emoji-badge';
            badge.setAttribute('aria-hidden', 'true');
            badge.textContent = m.emoji;
            card.appendChild(badge);
        }

        var texto = document.createElement('p');
        texto.className = 'mom-texto';
        texto.textContent = descripcion;
        card.appendChild(texto);

        var fuente = m.src ? rutaSegura(m.src) : rutaSegura(m.thumb);
        card.addEventListener('click', function () {
            if (typeof window !== 'undefined' && typeof window.openLightbox === 'function') {
                window.openLightbox(fuente, descripcion);
            } else if (typeof openLightbox === 'function') {
                openLightbox(fuente, descripcion);
            }
        });

        return card;
    }

    function construir() {
        overlay = document.createElement('div');
        overlay.className = 'pantalla';
        overlay.id = ID;

        // --- Cabecera (patron compartido) ---
        var header = document.createElement('div');
        header.className = 'pantalla-header';

        var titulo = document.createElement('h2');
        titulo.className = 'pantalla-titulo';
        titulo.textContent = 'Momentos Graciosos';
        header.appendChild(titulo);

        var sub = document.createElement('p');
        sub.className = 'pantalla-sub';
        sub.textContent = 'Las veces que no paramos de reír';
        header.appendChild(sub);

        crearConfeti(header);
        overlay.appendChild(header);

        // --- Grilla de tarjetas ---
        var grid = document.createElement('div');
        grid.className = 'mom-grid';

        var lista = getDatos();
        if (!lista.length) {
            var vacio = document.createElement('p');
            vacio.className = 'mom-vacio';
            vacio.textContent = 'Pronto llenaremos esto de risas... 💛';
            grid.appendChild(vacio);
        } else {
            lista.forEach(function (m, i) {
                var card = (m && m.archivo && m.thumb)
                    ? crearTarjetaFoto(m, i)
                    : crearTarjetaTexto(m, i);
                grid.appendChild(card);
            });
        }
        overlay.appendChild(grid);

        // --- Boton volver (patron compartido) ---
        var volver = document.createElement('button');
        volver.type = 'button';
        volver.className = 'pantalla-volver';
        volver.textContent = '✿ Volver a las flores';
        volver.setAttribute('aria-label', 'Volver a las flores');
        volver.addEventListener('click', function () {
            if (typeof window !== 'undefined' && window.Nav && typeof window.Nav.cerrar === 'function') {
                window.Nav.cerrar();
            } else if (typeof Nav !== 'undefined' && Nav.cerrar) {
                Nav.cerrar();
            }
        });
        overlay.appendChild(volver);

        document.body.appendChild(overlay);
        construido = true;
    }

    function abrir() {
        if (!construido) {
            construir();
        }
        overlay.classList.add('visible');
        overlay.scrollTop = 0;
    }

    window.Momentos = { abrir: abrir };
})();
