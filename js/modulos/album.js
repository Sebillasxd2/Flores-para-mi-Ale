/*
    ===================================================================
    ALBUM.JS  ->  window.Album = { abrir }
    -------------------------------------------------------------------
    Modulo "Nuestro Album": un libro que se hojea pagina por pagina.
    - Portada (pagina 0) + una pagina por cada foto de DATOS.album.
    - Se pasan paginas con un giro 3D (rotateY sobre un contenedor con
      perspective), botones ‹ / ›, indicador "n / total", swipe tactil
      y teclas <- -> en desktop.
    - Al tocar la foto se abre en grande con openLightbox(src, titulo).
    Solo escribe/usa este archivo. No toca ningun otro archivo.
    ===================================================================
*/
(function () {
    'use strict';

    var SCREEN_ID = 'album-screen';
    var FLIP_MS = 340; // debe coincidir con la transicion CSS de .album-page

    var built = false;
    var flipping = false;
    var idx = 0;
    var pages = [];

    var overlay, viewport, pageEl, prevBtn, nextBtn, indEl;

    // -------- helpers --------
    function el(tag, cls) {
        var e = document.createElement(tag);
        if (cls) { e.className = cls; }
        return e;
    }

    function getAlbum() {
        return (window.DATOS && Array.isArray(window.DATOS.album)) ? window.DATOS.album : [];
    }

    function getPareja() {
        return (window.DATOS && window.DATOS.pareja) ? window.DATOS.pareja : {};
    }

    function buildPages() {
        pages = [];
        pages.push({ cover: true });
        getAlbum().forEach(function (a) { pages.push(a); });
    }

    // -------- construccion del overlay (una sola vez) --------
    function build() {
        buildPages();

        overlay = el('div', 'pantalla');
        overlay.id = SCREEN_ID;

        // Cabecera
        var header = el('div', 'pantalla-header');
        var titulo = el('h1', 'pantalla-titulo');
        titulo.textContent = 'Nuestro Álbum';
        var sub = el('p', 'pantalla-sub');
        sub.textContent = 'Un libro de nosotros, para hojear';
        header.appendChild(titulo);
        header.appendChild(sub);
        overlay.appendChild(header);

        // Libro
        viewport = el('div', 'album-viewport');
        var book = el('div', 'album-book');
        var spine = el('div', 'album-spine');
        pageEl = el('div', 'album-page');
        book.appendChild(spine);
        book.appendChild(pageEl);
        viewport.appendChild(book);
        overlay.appendChild(viewport);

        // Controles
        var controls = el('div', 'album-controls');

        prevBtn = el('button', 'album-nav album-prev');
        prevBtn.type = 'button';
        prevBtn.setAttribute('aria-label', 'Página anterior');
        prevBtn.textContent = '‹'; // ‹
        prevBtn.addEventListener('click', function () { go(-1); });

        indEl = el('div', 'album-ind');
        indEl.setAttribute('aria-live', 'polite');

        nextBtn = el('button', 'album-nav album-next');
        nextBtn.type = 'button';
        nextBtn.setAttribute('aria-label', 'Página siguiente');
        nextBtn.textContent = '›'; // ›
        nextBtn.addEventListener('click', function () { go(1); });

        controls.appendChild(prevBtn);
        controls.appendChild(indEl);
        controls.appendChild(nextBtn);
        overlay.appendChild(controls);

        // Volver
        var volver = el('button', 'pantalla-volver');
        volver.type = 'button';
        volver.setAttribute('onclick', 'Nav.cerrar()');
        volver.textContent = '✿ Volver a las flores'; // ✿
        overlay.appendChild(volver);

        document.body.appendChild(overlay);

        addSwipe();
        document.addEventListener('keydown', onKey);

        built = true;
    }

    // -------- pintar una pagina --------
    function renderPage(p) {
        pageEl.innerHTML = ''; // limpio (no hay texto de usuario aca, es seguro)

        if (p && p.cover) {
            var cover = el('div', 'album-cover');

            var ct = el('div', 'album-cover-titulo');
            ct.textContent = 'Nuestro Álbum';

            var flor = el('div', 'album-cover-flor');
            flor.textContent = '🌻';

            var nombres = el('div', 'album-cover-nombres');
            var pareja = getPareja();
            nombres.textContent = (pareja.nombreElla || 'Alejandra') + '  &  ' + (pareja.nombreEl || 'Sebastián');

            var hint = el('div', 'album-cover-hint');
            hint.textContent = 'Deslizá o tocá  ›  para hojear';

            cover.appendChild(ct);
            cover.appendChild(flor);
            cover.appendChild(nombres);
            cover.appendChild(hint);
            pageEl.appendChild(cover);
        } else {
            var fotoWrap = el('div', 'album-foto-wrap');
            var img = el('img', 'album-foto');
            var big = p.src || p.thumb || '';
            img.src = big;
            img.alt = p.titulo || 'Foto de nuestro álbum';
            img.loading = 'lazy';
            img.addEventListener('click', function () {
                if (typeof window.openLightbox === 'function') {
                    window.openLightbox(big, p.titulo || '');
                }
            });
            var lupa = el('span', 'album-foto-lupa');
            lupa.setAttribute('aria-hidden', 'true');
            lupa.textContent = '🔍';
            fotoWrap.appendChild(img);
            fotoWrap.appendChild(lupa);

            var cap = el('div', 'album-cap');
            var capT = el('h2', 'album-cap-titulo');
            capT.textContent = p.titulo || '';
            var capX = el('p', 'album-cap-texto');
            capX.textContent = p.texto || '';
            cap.appendChild(capT);
            cap.appendChild(capX);

            pageEl.appendChild(fotoWrap);
            pageEl.appendChild(cap);
        }

        updateControls();
    }

    function updateControls() {
        var total = pages.length;
        indEl.textContent = (idx + 1) + ' / ' + total;

        var first = idx <= 0;
        var last = idx >= total - 1;

        prevBtn.disabled = first;
        nextBtn.disabled = last;
        prevBtn.classList.toggle('album-oculto', first);
        nextBtn.classList.toggle('album-oculto', last);
    }

    // -------- pasar de pagina con giro 3D --------
    function go(dir) {
        if (flipping || !built) { return; }
        var target = idx + dir;
        if (target < 0 || target >= pages.length) { return; }

        flipping = true;

        // Fase 1: la pagina actual gira hasta ponerse de canto (invisible)
        pageEl.style.transform = 'rotateY(' + (dir > 0 ? '-92deg' : '92deg') + ')';
        pageEl.style.opacity = '0.08';

        window.setTimeout(function () {
            // Cambio el contenido mientras la pagina esta de canto
            idx = target;
            renderPage(pages[idx]);
            overlay.scrollTop = 0;

            // La nueva pagina aparece desde el lado opuesto, sin transicion
            pageEl.style.transition = 'none';
            pageEl.style.transform = 'rotateY(' + (dir > 0 ? '92deg' : '-92deg') + ')';
            void pageEl.offsetWidth; // forzar reflow

            // Fase 2: se asienta al frente con la transicion normal
            pageEl.style.transition = '';
            pageEl.style.transform = 'rotateY(0deg)';
            pageEl.style.opacity = '1';

            window.setTimeout(function () { flipping = false; }, FLIP_MS + 20);
        }, FLIP_MS);
    }

    // -------- swipe tactil --------
    function addSwipe() {
        var x0 = null, y0 = null;
        viewport.addEventListener('touchstart', function (e) {
            var t = e.changedTouches[0];
            x0 = t.clientX;
            y0 = t.clientY;
        }, { passive: true });
        viewport.addEventListener('touchend', function (e) {
            if (x0 === null) { return; }
            var t = e.changedTouches[0];
            var dx = t.clientX - x0;
            var dy = t.clientY - y0;
            x0 = null;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
                go(dx < 0 ? 1 : -1);
            }
        }, { passive: true });
    }

    // -------- teclado --------
    function onKey(e) {
        if (!built || !overlay.classList.contains('visible')) { return; }
        if (e.key === 'ArrowRight') { go(1); }
        else if (e.key === 'ArrowLeft') { go(-1); }
    }

    // -------- API publica --------
    function abrir() {
        if (!built) { build(); }
        idx = 0;
        flipping = false;
        renderPage(pages[idx]);
        pageEl.style.transition = 'none';
        pageEl.style.transform = 'rotateY(0deg)';
        pageEl.style.opacity = '1';
        void pageEl.offsetWidth;
        pageEl.style.transition = '';
        overlay.classList.add('visible');
        overlay.scrollTop = 0;
    }

    window.Album = { abrir: abrir };
})();
