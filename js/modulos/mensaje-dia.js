/*
    ===================================================================
    MENSAJE-DIA.JS  -  La razón para entrar todos los días
    ===================================================================
    Cada día muestra un mensaje distinto de DATOS.mensajesDelDia, en orden,
    y cambia solo a la medianoche (según la fecha del teléfono). Cuando se
    terminan, vuelve a empezar.

    - Al entrar al jardín, si es un día NUEVO (no entraste hoy todavía), la
      tarjeta aparece sola para saludar a Ale.
    - También se puede abrir cuando quiera desde el menú (💛 Mensaje de hoy).
    - Lleva la cuenta (en el propio teléfono, con localStorage) de cuántos
      días distintos entró, para el detalle "tu día número X".

    Expone: window.MensajeDia = { abrir, verSiEsNuevo }.
*/
(function () {
    'use strict';

    var LS_DIA = 'floresAle_ultimoDia';   // último día (YYYY-MM-DD) que entró
    var LS_VIS = 'floresAle_visitas';      // cuántos días distintos entró

    var construido = false;
    var overlay, msgEl, fechaEl, contadorEl;

    function lista() {
        return (window.DATOS && Array.isArray(window.DATOS.mensajesDelDia) && window.DATOS.mensajesDelDia.length)
            ? window.DATOS.mensajesDelDia
            : ['Te amo. 💛'];
    }

    // Clave estable del día de hoy (según la fecha local del dispositivo)
    function claveHoy() {
        var h = new Date();
        var mm = ('0' + (h.getMonth() + 1)).slice(-2);
        var dd = ('0' + h.getDate()).slice(-2);
        return h.getFullYear() + '-' + mm + '-' + dd;
    }

    // Índice determinista: el mismo mensaje durante todo el día, cambia mañana
    function indiceDeHoy(n) {
        var h = new Date();
        var dias = Math.floor(Date.UTC(h.getFullYear(), h.getMonth(), h.getDate()) / 86400000);
        return ((dias % n) + n) % n;
    }

    function fechaLinda() {
        try {
            return new Date().toLocaleDateString('es-ES', {
                weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
            });
        } catch (e) { return claveHoy(); }
    }

    function leerVisitas() {
        try { return parseInt(localStorage.getItem(LS_VIS) || '0', 10) || 0; }
        catch (e) { return 0; }
    }

    function construir() {
        if (construido) return;
        construido = true;

        overlay = document.createElement('div');
        overlay.id = 'mensajedia-screen';
        overlay.className = 'md-overlay';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-label', 'Mensaje de hoy');

        overlay.innerHTML =
            '<div class="md-card" role="document">' +
                '<button class="md-close" type="button" aria-label="Cerrar">&times;</button>' +
                '<div class="md-flor" aria-hidden="true">🌻</div>' +
                '<div class="md-titulo">Nuestro mensaje de hoy</div>' +
                '<div class="md-fecha" id="md-fecha"></div>' +
                '<div class="md-msg" id="md-msg"></div>' +
                '<div class="md-contador" id="md-contador"></div>' +
                '<button class="md-ok" type="button">💛 Gracias, mi amor</button>' +
            '</div>';

        document.body.appendChild(overlay);
        msgEl = overlay.querySelector('#md-msg');
        fechaEl = overlay.querySelector('#md-fecha');
        contadorEl = overlay.querySelector('#md-contador');

        overlay.querySelector('.md-close').addEventListener('click', cerrar);
        overlay.querySelector('.md-ok').addEventListener('click', cerrar);
        overlay.addEventListener('click', function (e) { if (e.target === overlay) cerrar(); });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && overlay.classList.contains('md-visible')) cerrar();
        });
    }

    function pintar() {
        var l = lista();
        if (msgEl) msgEl.textContent = l[indiceDeHoy(l.length)];
        if (fechaEl) fechaEl.textContent = fechaLinda();
        if (contadorEl) {
            var v = leerVisitas();
            contadorEl.textContent = (v > 1)
                ? ('Este es tu día número ' + v + ' viniendo a verme 💛')
                : '¡Bienvenida a nuestro rincón! 💛';
        }
    }

    function abrir() {
        construir();
        pintar();
        requestAnimationFrame(function () { overlay.classList.add('md-visible'); });
    }

    function cerrar() {
        if (overlay) overlay.classList.remove('md-visible');
    }

    // Se llama al entrar al jardín: si es un día nuevo, saluda solo.
    function verSiEsNuevo() {
        var hoy = claveHoy(), ultimo = null;
        try { ultimo = localStorage.getItem(LS_DIA); } catch (e) {}
        if (ultimo !== hoy) {
            try {
                localStorage.setItem(LS_DIA, hoy);
                localStorage.setItem(LS_VIS, String(leerVisitas() + 1));
            } catch (e) {}
            setTimeout(abrir, 2200);   // aparece suave, después de que carga el jardín
            return true;
        }
        return false;
    }

    window.MensajeDia = { abrir: abrir, verSiEsNuevo: verSiEsNuevo };
})();
