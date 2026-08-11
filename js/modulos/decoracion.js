/*
    ===================================================================
    MODULO: CAPA DECORATIVA AMBIENTAL
    -------------------------------------------------------------------
    Genera la atmosfera del jardin: luciernagas que titilan, mariposas
    que cruzan la escena, un marco dorado de filigrana en las esquinas y
    una textura/viniteado calido. Todo con CSS/emoji, CERO recursos
    externos y de bajo consumo.

    El integrador llama a Decoracion.init() UNA vez al cargar.
    Respeta SIEMPRE las banderas de DATOS.decoracion:
        { mariposas, luciernagas, marcosDorados }
    Si una esta en false (o falsy), no se genera.

    Expone: window.Decoracion = { init }
    ===================================================================
*/
(function () {
    "use strict";

    var iniciado = false;   // idempotente: solo construye una vez

    // --- Lee las banderas de forma segura ---
    function flags() {
        var d = (window.DATOS && window.DATOS.decoracion) ? window.DATOS.decoracion : {};
        return {
            mariposas: !!d.mariposas,
            luciernagas: !!d.luciernagas,
            marcosDorados: !!d.marcosDorados
        };
    }

    // --- Numero aleatorio en [min, max) ---
    function rango(min, max) {
        return min + Math.random() * (max - min);
    }
    // --- Entero aleatorio en [min, max] ---
    function enteroRango(min, max) {
        return Math.floor(min + Math.random() * (max - min + 1));
    }
    // --- Devuelve +1 o -1 al azar ---
    function signo() {
        return Math.random() < 0.5 ? -1 : 1;
    }

    // ---------------------------------------------------------------
    //  LUCIERNAGAS
    //  Cantidad discreta y proporcional al ancho (entre 8 y 16).
    // ---------------------------------------------------------------
    function crearLuciernagas(capa) {
        var ancho = window.innerWidth || 360;
        var cantidad = Math.max(8, Math.min(16, Math.round(ancho / 90)));

        for (var i = 0; i < cantidad; i++) {
            var luci = document.createElement("span");
            luci.className = "deco-luci";
            luci.setAttribute("aria-hidden", "true");

            // Posicion base (evita pegarse a los bordes exactos)
            luci.style.left = rango(3, 97).toFixed(2) + "%";
            luci.style.top = rango(6, 92).toFixed(2) + "%";

            // Tamano, deriva, duracion y desfase
            var tam = rango(3, 6);
            luci.style.setProperty("--sz", tam.toFixed(1) + "px");
            luci.style.setProperty("--dx", (rango(24, 70) * signo()).toFixed(0) + "px");
            luci.style.setProperty("--dy", (rango(20, 60) * signo()).toFixed(0) + "px");
            luci.style.setProperty("--dur", rango(13, 24).toFixed(1) + "s");
            luci.style.setProperty("--tw", rango(2.6, 4.8).toFixed(2) + "s");
            luci.style.setProperty("--delay", (-rango(0, 12)).toFixed(2) + "s");

            capa.appendChild(luci);
        }
    }

    // ---------------------------------------------------------------
    //  MARIPOSAS
    //  Entre 2 y 4, cruzando a distintas alturas, ritmos y sentidos.
    // ---------------------------------------------------------------
    function crearMariposas(capa) {
        var cantidad = enteroRango(2, 4);

        for (var i = 0; i < cantidad; i++) {
            var mari = document.createElement("div");
            mari.className = "deco-mari";
            mari.setAttribute("aria-hidden", "true");

            // Altura de vuelo, elevacion del bamboleo, ritmo y desfase
            mari.style.setProperty("--top", rango(12, 74).toFixed(1) + "%");
            mari.style.setProperty("--sube", (rango(18, 46) * signo()).toFixed(0) + "px");
            mari.style.setProperty("--dur", rango(17, 27).toFixed(1) + "s");
            mari.style.setProperty("--delay", (-rango(0, 18)).toFixed(2) + "s");
            mari.style.setProperty("--fs", rango(18, 30).toFixed(0) + "px");
            // Posicion de reposo (solo se usa con prefers-reduced-motion)
            mari.style.setProperty("--rest", rango(15, 70).toFixed(0) + "vw");

            // Alterna sentido para un movimiento mas organico
            if (i % 2 === 1) {
                mari.classList.add("deco-mari-rev");
            }

            var ala = document.createElement("span");
            ala.className = "deco-mari-al";
            ala.textContent = "🦋";   // dibujada con emoji: recurso local
            mari.appendChild(ala);

            capa.appendChild(mari);
        }
    }

    // ---------------------------------------------------------------
    //  MARCO DORADO  (filigrana en las 4 esquinas)
    // ---------------------------------------------------------------
    function crearMarco() {
        var marco = document.createElement("div");
        marco.id = "deco-marco";
        marco.setAttribute("aria-hidden", "true");

        var esquinas = ["deco-esq-tl", "deco-esq-tr", "deco-esq-bl", "deco-esq-br"];
        for (var i = 0; i < esquinas.length; i++) {
            var esq = document.createElement("div");
            esq.className = "deco-esquina " + esquinas[i];

            var flor = document.createElement("span");
            flor.className = "deco-esq-flor";
            esq.appendChild(flor);

            marco.appendChild(esq);
        }
        return marco;
    }

    // ---------------------------------------------------------------
    //  INIT
    // ---------------------------------------------------------------
    function construir() {
        var f = flags();

        // --- Capa principal (luciernagas, mariposas, textura) ---
        // Se crea si hay al menos una particula o si hay textura que dar.
        // La textura/viniteado acompana siempre a esta capa cuando existe.
        if (f.luciernagas || f.mariposas) {
            var capa = document.createElement("div");
            capa.id = "deco-capa";
            capa.setAttribute("aria-hidden", "true");

            // Textura calida (grano + brillo inferior): apenas perceptible
            var calidez = document.createElement("div");
            calidez.className = "deco-calidez";
            capa.appendChild(calidez);

            var grano = document.createElement("div");
            grano.className = "deco-grano";
            capa.appendChild(grano);

            if (f.luciernagas) crearLuciernagas(capa);
            if (f.mariposas) crearMariposas(capa);

            document.body.appendChild(capa);
        }

        // --- Marco dorado (capa aparte, enmarca tambien las secciones) ---
        if (f.marcosDorados) {
            document.body.appendChild(crearMarco());
        }
    }

    function init() {
        if (iniciado) return;
        iniciado = true;

        if (!document.body) {
            // Por si se llama antes de tiempo: espera al DOM
            document.addEventListener("DOMContentLoaded", construir, { once: true });
        } else {
            construir();
        }
    }

    window.Decoracion = { init: init };
})();
