/*
    ===================================================================
    NAVEGACION.JS - El menú que conecta todas las pantallas
    ===================================================================
    Arma un botón flotante (arriba a la derecha) que abre un menú para
    ir a: Recuerdos, Nuestra Historia, Álbum, Momentos Graciosos, la
    Carta y la Música. Cada sección se abre encima del jardín y se
    vuelve con su botón "volver a las flores".

    Este archivo define window.Nav. Se carga ANTES que los módulos, así
    que las acciones se resuelven recién al tocar (cuando ya existen
    Historia.abrir, Album.abrir, etc.).
*/
(function () {
    'use strict';

    // Cada entrada del menú. La acción se ejecuta al tocar (los módulos
    // ya están cargados para ese momento). Se protege cada llamada por si
    // algún módulo no estuviera disponible.
    const ENTRADAS = [
        { key: 'mensajedia', emoji: '💛', label: 'Mensaje de hoy',
          accion: () => abrirModulo('MensajeDia') },
        { key: 'recuerdos', emoji: '❤', label: 'Recuerdos',
          accion: () => llamar('goToRecuerdos') },
        { key: 'historia', emoji: '🌟', label: 'Nuestra Historia',
          accion: () => abrirModulo('Historia') },
        { key: 'album', emoji: '📖', label: 'Nuestro Álbum',
          accion: () => abrirModulo('Album') },
        { key: 'momentos', emoji: '😂', label: 'Momentos Graciosos',
          accion: () => abrirModulo('Momentos') },
        { key: 'carta', emoji: '💌', label: 'La Carta',
          accion: () => llamar('openCarta') },
        { key: 'musica', emoji: '♫', label: 'Nuestra Música',
          accion: () => llamar('toggleMusic') },
    ];

    let fab = null;      // botón flotante
    let panel = null;    // panel del menú
    let menuAbierto = false;

    function llamar(nombreFn) {
        if (typeof window[nombreFn] === 'function') window[nombreFn]();
    }
    function abrirModulo(nombreObj) {
        const obj = window[nombreObj];
        if (obj && typeof obj.abrir === 'function') obj.abrir();
    }

    // Oculta cualquier sección nueva (las que usan la clase .pantalla)
    function cerrarSecciones() {
        document.querySelectorAll('.pantalla.visible').forEach(el => {
            el.classList.remove('visible');
        });
    }

    function construirMenu() {
        // Botón flotante
        fab = document.createElement('button');
        fab.id = 'nav-fab';
        fab.setAttribute('aria-label', 'Abrir menú');
        fab.setAttribute('aria-expanded', 'false');
        fab.innerHTML = '<span class="nav-fab-icono">✿</span>';
        fab.addEventListener('click', toggleMenu);

        // Panel con las opciones
        panel = document.createElement('nav');
        panel.id = 'nav-panel';
        panel.setAttribute('aria-label', 'Secciones');

        ENTRADAS.forEach(e => {
            const item = document.createElement('button');
            item.className = 'nav-item';
            item.type = 'button';
            item.innerHTML =
                '<span class="nav-item-emoji" aria-hidden="true">' + e.emoji + '</span>' +
                '<span class="nav-item-label"></span>';
            item.querySelector('.nav-item-label').textContent = e.label;
            item.addEventListener('click', () => {
                cerrarMenu();
                cerrarSecciones();
                try { e.accion(); } catch (err) { /* si un módulo falta, no romper */ }
            });
            panel.appendChild(item);
        });

        document.body.appendChild(panel);
        document.body.appendChild(fab);

        // Cerrar el menú al tocar fuera
        document.addEventListener('click', (ev) => {
            if (!menuAbierto) return;
            if (fab.contains(ev.target) || panel.contains(ev.target)) return;
            cerrarMenu();
        });
        document.addEventListener('keydown', (ev) => {
            if (ev.key === 'Escape' && menuAbierto) cerrarMenu();
        });
    }

    function abrirMenu() {
        if (!panel) return;
        menuAbierto = true;
        panel.classList.add('open');
        fab.classList.add('activo');
        fab.setAttribute('aria-expanded', 'true');
    }
    function cerrarMenu() {
        if (!panel) return;
        menuAbierto = false;
        panel.classList.remove('open');
        fab.classList.remove('activo');
        fab.setAttribute('aria-expanded', 'false');
    }
    function toggleMenu(ev) {
        if (ev) ev.stopPropagation();
        menuAbierto ? cerrarMenu() : abrirMenu();
    }

    // Muestra / oculta el botón flotante (la app lo muestra al llegar al jardín)
    function mostrarBoton() { if (fab) fab.classList.add('show'); }
    function ocultarBoton() { if (fab) { fab.classList.remove('show'); cerrarMenu(); } }

    // API pública
    window.Nav = {
        abrirMenu: abrirMenu,
        cerrarMenu: cerrarMenu,
        toggleMenu: toggleMenu,
        cerrar: function () { cerrarSecciones(); cerrarMenu(); },
        cerrarSecciones: cerrarSecciones,
        mostrarBoton: mostrarBoton,
        ocultarBoton: ocultarBoton,
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', construirMenu);
    } else {
        construirMenu();
    }
})();
