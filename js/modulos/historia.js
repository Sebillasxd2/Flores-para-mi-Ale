/*
    ===================================================================
    MODULO: NUESTRA HISTORIA (linea de tiempo)
    -------------------------------------------------------------------
    Pantalla completa (patron .pantalla) con una linea de tiempo
    vertical y luminosa. Lee window.DATOS.historia y arma un hito por
    cada momento importante. En desktop los hitos alternan izquierda /
    derecha; en celular se apilan a la derecha de la linea.

    Expone: window.Historia = { abrir }
    ===================================================================
*/
(function () {
    "use strict";

    var ID = "historia-screen";
    var overlay = null;      // el <div class="pantalla"> una vez construido
    var construido = false;  // bandera para no reconstruir
    var observer = null;

    // --- Formatea "YYYY-MM-DD" -> "1 de agosto de 2025" (es-ES) ---
    // Construimos la fecha con new Date(anio, mes-1, dia) para evitar el
    // desfase de zona horaria que sufre new Date("2025-08-01").
    function formatearFecha(iso) {
        var m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(iso || "");
        if (!m) return iso || "";
        var d = new Date(parseInt(m[1], 10), parseInt(m[2], 10) - 1, parseInt(m[3], 10));
        try {
            return d.toLocaleDateString("es-ES", {
                day: "numeric",
                month: "long",
                year: "numeric"
            });
        } catch (e) {
            return parseInt(m[3], 10) + "/" + parseInt(m[2], 10) + "/" + m[1];
        }
    }

    // --- Abre la foto grande usando la funcion global de la app base ---
    function ampliar(src, titulo) {
        if (typeof openLightbox === "function") {
            openLightbox(src, titulo || "");
        }
    }

    // --- Crea la tarjeta de un hito ---
    function crearHito(hito, indice) {
        var item = document.createElement("div");
        item.className = "hist-item " + (indice % 2 === 0 ? "hist-left" : "hist-right");

        // Nodo con el icono (emoji) sobre la linea
        var nodo = document.createElement("div");
        nodo.className = "hist-node";
        nodo.setAttribute("aria-hidden", "true");
        nodo.textContent = hito.icono || "✿"; // ✿ por defecto
        item.appendChild(nodo);

        // Tarjeta de vidrio
        var card = document.createElement("div");
        card.className = "hist-card";

        var fecha = document.createElement("div");
        fecha.className = "hist-fecha";
        fecha.textContent = formatearFecha(hito.fecha);
        card.appendChild(fecha);

        var titulo = document.createElement("h3");
        titulo.className = "hist-titulo";
        titulo.textContent = hito.titulo || "";
        card.appendChild(titulo);

        var texto = document.createElement("p");
        texto.className = "hist-texto";
        texto.textContent = hito.texto || "";
        card.appendChild(texto);

        // Foto opcional (solo si el hito tiene thumb/src)
        if (hito.thumb && hito.src) {
            var boton = document.createElement("button");
            boton.type = "button";
            boton.className = "hist-foto-btn";
            boton.setAttribute("aria-label", "Ver foto: " + (hito.titulo || "recuerdo"));

            var img = document.createElement("img");
            img.className = "hist-foto";
            img.src = hito.thumb;
            img.alt = hito.titulo || "Recuerdo";
            img.loading = "lazy";
            boton.appendChild(img);

            boton.addEventListener("click", (function (h) {
                return function () { ampliar(h.src, h.titulo); };
            })(hito));

            card.appendChild(boton);
        }

        item.appendChild(card);
        return item;
    }

    // --- Observa los hitos para animarlos al entrar en el viewport ---
    function activarObservador(items) {
        if (!("IntersectionObserver" in window)) {
            // Fallback: mostrarlos todos
            for (var i = 0; i < items.length; i++) {
                items[i].classList.add("hist-visible");
            }
            return;
        }

        observer = new IntersectionObserver(function (entradas) {
            var enLote = 0;
            entradas.forEach(function (entrada) {
                if (entrada.isIntersecting) {
                    var el = entrada.target;
                    // Escalona un poquito dentro de cada lote
                    el.style.transitionDelay = (enLote * 90) + "ms";
                    el.classList.add("hist-visible");
                    enLote++;
                    observer.unobserve(el);
                }
            });
        }, {
            root: null,
            rootMargin: "0px 0px -8% 0px",
            threshold: 0.12
        });

        for (var j = 0; j < items.length; j++) {
            observer.observe(items[j]);
        }
    }

    // --- Construye el overlay la primera vez ---
    function construir() {
        var datos = (window.DATOS && Array.isArray(DATOS.historia)) ? DATOS.historia : [];

        overlay = document.createElement("div");
        overlay.className = "pantalla";
        overlay.id = ID;

        // Cabecera (usa las clases compartidas, no las redefinimos)
        var header = document.createElement("div");
        header.className = "pantalla-header";

        var titulo = document.createElement("h1");
        titulo.className = "pantalla-titulo";
        titulo.textContent = "Nuestra Historia";
        header.appendChild(titulo);

        var sub = document.createElement("p");
        sub.className = "pantalla-sub";
        sub.textContent = "Cada momento que nos trajo hasta acá";
        header.appendChild(sub);

        overlay.appendChild(header);

        // Linea de tiempo
        var timeline = document.createElement("div");
        timeline.className = "hist-timeline";

        var items = [];
        if (datos.length === 0) {
            var vacio = document.createElement("p");
            vacio.className = "hist-vacio";
            vacio.textContent = "Pronto llenaremos esta historia de momentos juntos.";
            timeline.appendChild(vacio);
        } else {
            for (var i = 0; i < datos.length; i++) {
                var hito = crearHito(datos[i], i);
                timeline.appendChild(hito);
                items.push(hito);
            }
        }

        overlay.appendChild(timeline);

        // Boton volver (lo maneja el sistema de navegacion)
        var volver = document.createElement("button");
        volver.type = "button";
        volver.className = "pantalla-volver";
        volver.setAttribute("onclick", "Nav.cerrar()");
        volver.textContent = "✿ Volver a las flores";
        overlay.appendChild(volver);

        document.body.appendChild(overlay);
        construido = true;

        // Activar animaciones de entrada
        activarObservador(items);
    }

    // --- Muestra la pantalla ---
    function abrir() {
        if (!construido) {
            construir();
        }
        overlay.classList.add("visible");
        // Llevar el scroll arriba (la pantalla es el contenedor scrolleable)
        overlay.scrollTop = 0;
        if (typeof window.scrollTo === "function") {
            window.scrollTo(0, 0);
        }
    }

    window.Historia = { abrir: abrir };
})();
