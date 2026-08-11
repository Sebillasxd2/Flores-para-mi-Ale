/*
    ===================================================================
    MODULO: MODO ANIVERSARIO
    -------------------------------------------------------------------
    El dia 8 de cada mes se enciende un "modo dia especial": un cartelito
    tierno arriba + brillo extra en el titulo y el contador. El 8 de
    AGOSTO (el aniversario del noviazgo) se activa ademas el "aniversario
    grande": mensaje mas grande y una lluvia de corazones, petalos y
    confeti dorado-rosa.

    La app base llama a la funcion GLOBAL revisarModoAniversario() (sin
    objeto), por eso la definimos en window. Ademas exponemos
    window.Aniversario = { revisar }.

    PREVIEW (para probarlo cualquier dia):
      ?aniversario=1      -> fuerza el modo dia especial
      ?aniversario=grande -> fuerza el aniversario grande

    Todo el contenido y las fechas se leen de window.DATOS. Cero recursos
    externos: los efectos son CSS + emoji.
    ===================================================================
*/
(function () {
    "use strict";

    // --- Referencias que sobreviven entre llamadas (idempotencia) ---
    var bannerWrap = null;   // contenedor del cartelito
    var bannerMsg = null;    // span con el texto
    var celebracion = null;  // contenedor de la lluvia (solo grande)
    var celebracionArmada = false;
    var cerradoManual = false; // si el usuario ya cerro el cartelito

    // -----------------------------------------------------------------
    //  Utilidades de fecha
    // -----------------------------------------------------------------
    // Parseo "YYYY-MM-DD" en hora LOCAL (evita el desfase de zona horaria
    // que sufre new Date("2025-08-08")).
    function parseFecha(iso) {
        var m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(iso || "");
        if (!m) return null;
        return new Date(
            parseInt(m[1], 10),
            parseInt(m[2], 10) - 1,
            parseInt(m[3], 10)
        );
    }

    // Cantidad de MESES completos entre dos fechas (desde <= hasta).
    function mesesEntre(desde, hasta) {
        if (!desde || !hasta) return 0;
        var meses =
            (hasta.getFullYear() - desde.getFullYear()) * 12 +
            (hasta.getMonth() - desde.getMonth());
        // Si aun no llegamos al dia del mes, ese mes no esta completo.
        if (hasta.getDate() < desde.getDate()) meses--;
        return Math.max(0, meses);
    }

    // -----------------------------------------------------------------
    //  Mensajes tiernos (se arman con los meses/anios reales)
    // -----------------------------------------------------------------
    function mensajeDiaEspecial(meses) {
        if (meses <= 0) return "Hoy es un dia muy especial 💛";
        if (meses === 1) return "Hoy cumplimos nuestro primer mes juntos 💛";
        return "Hoy cumplimos " + meses + " meses juntos 💛";
    }

    function mensajeGrande(meses) {
        var base = "¡Feliz aniversario, mi amor! 🌻💛 ";
        var anios = Math.floor(meses / 12);
        var resto = meses % 12;

        if (anios >= 1) {
            var parte = anios === 1 ? "1 año" : anios + " años";
            if (resto > 0) {
                parte += " y " + (resto === 1 ? "1 mes" : resto + " meses");
            }
            return base + "Cumplimos " + parte + " juntos";
        }
        if (meses >= 1) {
            return base + "Cumplimos " +
                (meses === 1 ? "nuestro primer mes" : meses + " meses") +
                " juntos";
        }
        return base + "Empezamos nuestra historia juntos";
    }

    // -----------------------------------------------------------------
    //  Lectura de la URL para el modo PREVIEW
    // -----------------------------------------------------------------
    function leerPreview() {
        var busca = "";
        try { busca = window.location.search || ""; } catch (e) { busca = ""; }
        var m = /[?&]aniversario=([^&]+)/.exec(busca);
        if (!m) return null;
        var val = decodeURIComponent(m[1]).toLowerCase();
        if (val === "grande") return "grande";
        // cualquier otro valor (1, si, true, dia...) fuerza el dia especial
        return "dia";
    }

    // -----------------------------------------------------------------
    //  Construccion del cartelito (banner)
    // -----------------------------------------------------------------
    function construirBanner() {
        if (bannerWrap) return;

        bannerWrap = document.createElement("div");
        bannerWrap.className = "aniv-banner-wrap";
        bannerWrap.setAttribute("role", "status");
        bannerWrap.setAttribute("aria-live", "polite");

        var pill = document.createElement("div");
        pill.className = "aniv-banner";

        var deco = document.createElement("span");
        deco.className = "aniv-banner-deco";
        deco.setAttribute("aria-hidden", "true");
        deco.textContent = "✧"; // estrellita
        pill.appendChild(deco);

        bannerMsg = document.createElement("span");
        bannerMsg.className = "aniv-banner-msg";
        pill.appendChild(bannerMsg);

        var cerrar = document.createElement("button");
        cerrar.type = "button";
        cerrar.className = "aniv-cerrar";
        cerrar.setAttribute("aria-label", "Cerrar aviso");
        cerrar.textContent = "×"; // ×
        cerrar.addEventListener("click", function () {
            cerradoManual = true;
            ocultarBanner();
        });
        pill.appendChild(cerrar);

        bannerWrap.appendChild(pill);
        document.body.appendChild(bannerWrap);
    }

    function mostrarBanner(texto, esGrande) {
        if (cerradoManual) return; // respetamos que el usuario lo cerro
        construirBanner();
        bannerMsg.textContent = texto;                 // textContent: seguro con acentos
        var pill = bannerWrap.firstChild;
        if (pill) {
            pill.classList.toggle("aniv-banner--grande", !!esGrande);
        }
        bannerWrap.classList.remove("aniv-oculto");
    }

    function ocultarBanner() {
        if (bannerWrap) bannerWrap.classList.add("aniv-oculto");
    }

    // -----------------------------------------------------------------
    //  Lluvia de corazones / petalos / confeti (solo aniversario grande)
    // -----------------------------------------------------------------
    function construirCelebracion() {
        if (celebracionArmada) {
            if (celebracion) celebracion.classList.remove("aniv-oculto");
            return;
        }
        celebracionArmada = true;

        celebracion = document.createElement("div");
        celebracion.className = "aniv-celebracion";
        celebracion.setAttribute("aria-hidden", "true");

        // Si el usuario prefiere menos movimiento, no generamos la lluvia.
        var sinMovimiento = false;
        try {
            sinMovimiento = window.matchMedia &&
                window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        } catch (e) { sinMovimiento = false; }

        if (!sinMovimiento) {
            var emojis = ["💛", "💗", "🌻", "🌸", "💛", "✨"];
            var TOTAL = 46;
            for (var i = 0; i < TOTAL; i++) {
                var pieza = document.createElement("span");
                // 1 de cada 3 es confeti (rectangulo CSS), el resto emoji.
                var esConfeti = (i % 3 === 0);
                pieza.className = esConfeti
                    ? "aniv-pieza aniv-confeti"
                    : "aniv-pieza aniv-emoji";

                if (!esConfeti) {
                    pieza.textContent = emojis[i % emojis.length];
                }

                var izq = Math.round(Math.random() * 100);          // %
                var deriva = Math.round((Math.random() * 2 - 1) * 90); // px
                var giro = Math.round((Math.random() * 2 - 1) * 540);  // deg
                var dur = (5 + Math.random() * 6).toFixed(2);          // s
                var retraso = (Math.random() * 6).toFixed(2);         // s
                var tam = (0.9 + Math.random() * 1.3).toFixed(2);     // em / factor

                pieza.style.left = izq + "%";
                pieza.style.setProperty("--aniv-x", deriva + "px");
                pieza.style.setProperty("--aniv-r", giro + "deg");
                pieza.style.animationDuration = dur + "s";
                pieza.style.animationDelay = retraso + "s";
                if (esConfeti) {
                    pieza.style.transform = "scale(" + tam + ")";
                    // dorado / rosa alternado
                    pieza.classList.add(i % 2 === 0 ? "aniv-confeti--oro" : "aniv-confeti--rosa");
                } else {
                    pieza.style.fontSize = tam + "em";
                }
                celebracion.appendChild(pieza);
            }
        }

        document.body.appendChild(celebracion);
    }

    function ocultarCelebracion() {
        if (celebracion) celebracion.classList.add("aniv-oculto");
    }

    // -----------------------------------------------------------------
    //  Funcion principal (la llama la app base y el preview)
    // -----------------------------------------------------------------
    function revisar() {
        if (!document.body) return;

        var datos = (window.DATOS && DATOS.aniversario) ? DATOS.aniversario : {};
        var diaEspecial = parseInt(datos.diaEspecial, 10);
        var mesAniversario = parseInt(datos.mesAniversario, 10);
        if (!(diaEspecial >= 1 && diaEspecial <= 31)) diaEspecial = 8;
        if (!(mesAniversario >= 1 && mesAniversario <= 12)) mesAniversario = 8;

        var isoNoviazgo = (window.DATOS && DATOS.pareja && DATOS.pareja.fechaNoviazgo)
            ? DATOS.pareja.fechaNoviazgo
            : "2025-08-08";
        var noviazgo = parseFecha(isoNoviazgo) || parseFecha("2025-08-08");

        var hoy = new Date();
        var preview = leerPreview(); // null | "dia" | "grande"

        var esDiaReal = (hoy.getDate() === diaEspecial);
        var esGrandeReal = esDiaReal && (hoy.getMonth() === (mesAniversario - 1));

        var modoDia = esDiaReal || preview === "dia" || preview === "grande";
        var modoGrande = esGrandeReal || preview === "grande";

        var body = document.body;

        // --- Ningun modo activo: dejamos todo limpio y salimos ---
        if (!modoDia) {
            body.classList.remove("es-dia-especial", "es-aniversario-grande");
            ocultarBanner();
            ocultarCelebracion();
            return;
        }

        // --- Modo dia especial ---
        var meses = mesesEntre(noviazgo, hoy);
        body.classList.add("es-dia-especial");

        if (modoGrande) {
            body.classList.add("es-aniversario-grande");
            mostrarBanner(mensajeGrande(meses), true);
            construirCelebracion();
        } else {
            body.classList.remove("es-aniversario-grande");
            mostrarBanner(mensajeDiaEspecial(meses), false);
            ocultarCelebracion();
        }
    }

    // API global esperada por la app base + objeto del modulo.
    window.revisarModoAniversario = revisar;
    window.Aniversario = { revisar: revisar };

    // Si venimos con un parametro de PREVIEW, corremos una vez cuando el
    // DOM este listo (la app base igual lo llama al entrar al jardin; la
    // funcion es idempotente, no pasa nada si corre dos veces).
    function autoPreview() {
        if (leerPreview()) {
            try { revisar(); } catch (e) { /* nunca romper la app base */ }
        }
    }
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", autoPreview);
    } else {
        autoPreview();
    }
})();
