/*
    ===================================================================
    PLAYLIST.JS  -  Reproductor de varias canciones (barra compacta)
    ===================================================================
    Reemplaza al viejo reproductor de una sola cancion. Lee las canciones
    desde DATOS.playlist. Expone:  window.Playlist = { toggle, siguiente,
    anterior, abrir }.

    - El boton del jardin (#music-btn) llama a toggleMusic() de la app base,
      que delega en Playlist.toggle(). Aca solo actualizamos su texto/clase.
    - El estado visual SIEMPRE refleja el estado real del audio: los iconos
      se actualizan desde los eventos 'play' y 'pause' del elemento Audio.
    - audio.play() devuelve una Promise: siempre la encadenamos con .catch()
      por si el navegador bloquea la reproduccion automatica.
*/
(function () {
    'use strict';

    // Lista de canciones (siempre desde DATOS). Nunca hardcodeamos contenido.
    var lista = (window.DATOS && Array.isArray(window.DATOS.playlist))
        ? window.DATOS.playlist
        : [];

    var audio = null;      // unico elemento Audio, reutilizado entre canciones
    var indice = 0;        // cancion actual
    var construida = false;

    // Referencias a nodos de la barra (se llenan en construir())
    var barra, tituloEl, artistaEl, hintEl, playBtn, prevBtn, nextBtn,
        progresoEl, rellenoEl;

    // ---------------------------------------------------------------
    //  Construccion de la barra (una sola vez)
    // ---------------------------------------------------------------
    function construir() {
        if (construida) return;
        construida = true;

        barra = document.createElement('div');
        barra.className = 'pl-bar';
        barra.id = 'pl-bar';
        barra.setAttribute('role', 'region');
        barra.setAttribute('aria-label', 'Reproductor de nuestra musica');

        // Estructura sin datos del usuario (los textos se ponen con textContent)
        barra.innerHTML =
            '<div class="pl-progress" id="pl-progress" role="slider" tabindex="0"' +
            ' aria-label="Progreso de la cancion" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">' +
            '<div class="pl-progress-fill" id="pl-progress-fill"></div>' +
            '</div>' +
            '<div class="pl-body">' +
            '<div class="pl-info">' +
            '<div class="pl-titulo" id="pl-titulo"></div>' +
            '<div class="pl-artista" id="pl-artista"></div>' +
            '<div class="pl-hint" id="pl-hint">Toc&aacute; para reproducir &#9834;</div>' +
            '</div>' +
            '<div class="pl-controls">' +
            '<button type="button" class="pl-btn pl-prev" aria-label="Cancion anterior">&#9198;</button>' +
            '<button type="button" class="pl-btn pl-play" id="pl-play" aria-label="Reproducir">&#9654;</button>' +
            '<button type="button" class="pl-btn pl-next" aria-label="Siguiente cancion">&#9197;</button>' +
            '</div>' +
            '<button type="button" class="pl-btn pl-close" aria-label="Cerrar reproductor">&#10005;</button>' +
            '</div>';

        document.body.appendChild(barra);

        tituloEl = barra.querySelector('#pl-titulo');
        artistaEl = barra.querySelector('#pl-artista');
        hintEl = barra.querySelector('#pl-hint');
        playBtn = barra.querySelector('.pl-play');
        prevBtn = barra.querySelector('.pl-prev');
        nextBtn = barra.querySelector('.pl-next');
        progresoEl = barra.querySelector('#pl-progress');
        rellenoEl = barra.querySelector('#pl-progress-fill');

        playBtn.addEventListener('click', botonPlay);
        prevBtn.addEventListener('click', anterior);
        nextBtn.addEventListener('click', siguiente);
        barra.querySelector('.pl-close').addEventListener('click', ocultar);
        progresoEl.addEventListener('click', buscar);

        if (!lista.length) {
            // Playlist vacia: mensaje y controles apagados, sin romper.
            tituloEl.textContent = 'Agregá canciones en datos.js';
            artistaEl.textContent = '';
            hintEl.style.display = 'none';
            prevBtn.disabled = true;
            playBtn.disabled = true;
            nextBtn.disabled = true;
        } else {
            cargarActual();
        }
    }

    // ---------------------------------------------------------------
    //  Audio: creacion perezosa + eventos que reflejan el estado real
    // ---------------------------------------------------------------
    function crearAudio() {
        audio = new Audio();
        audio.preload = 'metadata';
        audio.addEventListener('play', alReproducir);
        audio.addEventListener('pause', alPausar);
        audio.addEventListener('ended', alTerminar);
        audio.addEventListener('timeupdate', alAvanzar);
        audio.addEventListener('loadedmetadata', alAvanzar);
        audio.addEventListener('error', alErrorAudio);
    }

    function cargarActual() {
        var c = lista[indice];
        if (!c) return;
        if (tituloEl) tituloEl.textContent = c.titulo || 'Sin título';
        if (artistaEl) artistaEl.textContent = c.artista || '';
        if (!audio) crearAudio();
        // Nombres con espacios y acentos: siempre encodeURI para la ruta.
        audio.src = encodeURI(c.src || ('Songs/' + (c.archivo || '')));
        if (rellenoEl) rellenoEl.style.width = '0%';
        if (progresoEl) progresoEl.setAttribute('aria-valuenow', '0');
    }

    // ---------------------------------------------------------------
    //  Reproduccion (con .catch obligatorio)
    // ---------------------------------------------------------------
    function reproducir() {
        if (!lista.length) return;
        if (!audio) { cargarActual(); }
        if (!audio) return;
        var p = audio.play();
        if (p && typeof p.then === 'function') {
            p.then(function () {
                ocultarHint();          // sono: el evento 'play' pone los iconos
            }).catch(function () {
                // El navegador bloqueo el autoplay: quedamos en pausa y
                // mostramos una pista sutil. NO tocamos los iconos aca;
                // el elemento sigue en pausa, asi que 'pause' manda.
                mostrarHint();
            });
        }
    }

    function botonPlay() {
        if (!lista.length) return;
        if (audio && !audio.paused) {
            audio.pause();
        } else {
            reproducir();
        }
    }

    function irA(i, autoplay) {
        if (!lista.length) return;
        var n = lista.length;
        indice = ((i % n) + n) % n;   // envolver (loop) en ambos sentidos
        cargarActual();
        if (autoplay) reproducir();
    }

    function siguiente() {
        var sonaba = audio && !audio.paused;
        irA(indice + 1, sonaba);
    }

    function anterior() {
        var sonaba = audio && !audio.paused;
        irA(indice - 1, sonaba);
    }

    // ---------------------------------------------------------------
    //  Mostrar / ocultar la barra
    // ---------------------------------------------------------------
    function mostrarBarra() {
        construir();
        // rAF para que la transicion de entrada se dispare
        requestAnimationFrame(function () {
            barra.classList.add('pl-visible');
        });
    }

    function ocultar() {
        if (barra) barra.classList.remove('pl-visible');
        if (audio && !audio.paused) audio.pause();
    }

    // ---------------------------------------------------------------
    //  Eventos del audio -> estado visual (icono barra + boton jardin)
    // ---------------------------------------------------------------
    function alReproducir() {
        if (playBtn) {
            playBtn.innerHTML = '&#9208;';               // ⏸
            playBtn.setAttribute('aria-label', 'Pausar');
        }
        if (barra) barra.classList.add('pl-sonando');
        ocultarHint();
        syncBotonJardin(true);
    }

    function alPausar() {
        if (playBtn) {
            playBtn.innerHTML = '&#9654;';               // ▶
            playBtn.setAttribute('aria-label', 'Reproducir');
        }
        if (barra) barra.classList.remove('pl-sonando');
        syncBotonJardin(false);
    }

    function alTerminar() {
        // Al terminar, pasar a la siguiente; despues de la ultima, a la primera.
        irA(indice + 1, true);
    }

    function alAvanzar() {
        if (!audio || !rellenoEl) return;
        var d = audio.duration;
        var ratio = (d && isFinite(d) && d > 0) ? (audio.currentTime / d) : 0;
        var pct = Math.max(0, Math.min(100, ratio * 100));
        rellenoEl.style.width = pct + '%';
        if (progresoEl) progresoEl.setAttribute('aria-valuenow', String(Math.round(pct)));
    }

    function alErrorAudio() {
        // No pudo cargar (archivo faltante, etc.). Pista sutil, sin romper.
        if (hintEl) {
            hintEl.textContent = 'No se pudo cargar la canción ♪';
            hintEl.style.display = '';
            hintEl.classList.add('pl-hint-visible');
        }
    }

    // ---------------------------------------------------------------
    //  Pista sutil (autoplay bloqueado)
    // ---------------------------------------------------------------
    function mostrarHint() {
        if (!hintEl) return;
        hintEl.textContent = 'Tocá para reproducir ♪';
        hintEl.style.display = '';
        hintEl.classList.add('pl-hint-visible');
    }

    function ocultarHint() {
        if (!hintEl) return;
        hintEl.classList.remove('pl-hint-visible');
    }

    // ---------------------------------------------------------------
    //  Buscar dentro de la cancion (barra de progreso tactil)
    // ---------------------------------------------------------------
    function buscar(e) {
        if (!audio || !audio.duration || !isFinite(audio.duration)) return;
        var rect = progresoEl.getBoundingClientRect();
        var clientX = e.clientX;
        if (clientX == null && e.touches && e.touches[0]) clientX = e.touches[0].clientX;
        if (clientX == null) return;
        var ratio = (clientX - rect.left) / rect.width;
        ratio = Math.max(0, Math.min(1, ratio));
        audio.currentTime = ratio * audio.duration;
        alAvanzar();
    }

    // ---------------------------------------------------------------
    //  Sincronizar el boton del jardin (#music-btn) si existe
    // ---------------------------------------------------------------
    function syncBotonJardin(sonando) {
        var btn = document.getElementById('music-btn');
        if (!btn) return;
        if (sonando) {
            btn.innerHTML = '&#9835; Pausar Nuestra Música';
            btn.classList.add('playing');
        } else {
            btn.innerHTML = '&#9835; Reproducir Nuestra Música';
            btn.classList.remove('playing');
        }
    }

    // ---------------------------------------------------------------
    //  API publica
    // ---------------------------------------------------------------
    function toggle() {
        construir();
        if (!lista.length) {
            // Sin canciones: mostramos la barra con el mensaje y no rompemos.
            mostrarBarra();
            return;
        }
        var visible = barra.classList.contains('pl-visible');
        if (!visible) {
            mostrarBarra();
            reproducir();
        } else if (audio && !audio.paused) {
            audio.pause();
        } else {
            reproducir();
        }
    }

    function abrir() {
        // El menu puede llamar Playlist.abrir(): revela la barra y reproduce.
        construir();
        mostrarBarra();
        if (lista.length) reproducir();
    }

    window.Playlist = {
        toggle: toggle,
        siguiente: siguiente,
        anterior: anterior,
        abrir: abrir
    };
})();
