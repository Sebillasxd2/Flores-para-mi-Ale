/*
    ===================================================================
    DATOS.JS - Todo el contenido editable de la pagina, en un solo lugar
    ===================================================================
    No necesitas tocar ningun otro archivo para actualizar textos,
    fechas, fotos o canciones. Edita los valores de aca abajo y guarda.

    Despues de agregar fotos nuevas, corre:
        python herramientas/optimizar_fotos.py
    para que se generen las versiones livianas automaticamente.
*/

const DATOS = {

    // ===============================================================
    //  LA PAREJA Y LA FECHA DE ANIVERSARIO
    // ===============================================================
    pareja: {
        nombreElla: "Alejandra",
        nombreEl: "Sebastián",
        // Dos fechas importantes, formato AAAA-MM-DD:
        //   fechaConocidos -> el día que se conocieron (1 de agosto).
        //                     El contador "días amándote" cuenta desde aquí.
        //   fechaNoviazgo  -> el día que se hicieron novios (8 de agosto).
        //                     El modo aniversario (el 8 de cada mes, y el
        //                     8 de agosto en grande) usa esta fecha.
        fechaConocidos: "2025-08-01",
        fechaNoviazgo: "2025-08-08",
    },

    // El dia 8 de cada mes se activa un modito especial (mensaje + brillo extra).
    // El 8 de AGOSTO es el aniversario grande: efectos mas fuertes y mensaje distinto.
    aniversario: {
        diaEspecial: 8,
        mesAniversario: 8, // agosto
    },

    // ===============================================================
    //  INTRO: mensajes que aparecen uno tras otro al tocar el boton
    // ===============================================================
    mensajesIntro: [
        "Hola Mi Amor",
        "Bienvenida a Tus Flores Amarillas",
        "Y Nuestro Lugar de Recuerdos",
        "Donde Primero Debes Recordar...",
        "Que Te Amo ❤",
    ],

    // ===============================================================
    //  MENSAJE PRINCIPAL SOBRE EL CAMPO DE GIRASOLES
    // ===============================================================
    tituloPrincipal: "Flores Amarillas",
    subtituloPrincipal: "para ti mi amor",
    mensajeAmor: "Cada flor representa lo mucho que te quiero... Te amo",

    // ===============================================================
    //  PROMESAS FLOTANTES (aparecen y suben mientras estas en el campo)
    // ===============================================================
    promesas: [
        "Te amaré por siempre",
        "Siempre juntos",
        "Casarnos",
        "Siempre lucharé por nuestro amor",
        "Te haré la más feliz",
        "Superaremos todo",
    ],

    // ===============================================================
    //  LA CARTA SECRETA (se abre tocando el girasol de la derecha)
    // ===============================================================
    carta: {
        saludo: "Hola Chiquitita,",
        cuerpo: `Esta es la primera carta que te escribo, la verdad me tardé mucho, pero aquí está, la verdad estoy muy feliz de haberte conocido, desde el primer día fuiste alguien que me movió muchas emociones, me enamoraste en todo sentido de la palabra, y no hay nada que me haga más feliz de tenerte en mi vida y poder generarte lo mismo a ti.

Desde que nos conocimos vivimos tantas cosas que ya no sé lo que es una vida sin ti, y lo único que quiero es vivir el resto junto a ti.

Disfruto de tus buenos días cada mañana, y de tus buenas noches antes de dormir.
Disfruto de tus llamadas imprevistas y mensajes extrañándome.
Disfruto de cada salida que tenemos y me duele cada despedida.
Disfruto ver tu sonrisa, tus enojos, tus celos, y todas tus emociones.
Disfruto cada comida que me preparas y cada cosa que me haces.
Disfruto la alegría que proyectas cada vez que te doy flores.
Disfruto cada vez que exclamas que soy tu marido, tu hombre.
Disfruto cada vez que hablamos de nuestro futuro y nuestra vida.
Disfruto cada encuentro apasionante que tenemos.
Y más que nada como dije en un inicio...

Disfruto tenerte en mi vida.

Y aunque el camino sea difícil, o los miedos nos dejen días duros, tú eres mi farolsito de luz que me deja ver un mañana mejor, me vuelve mejor hombre y me enseña cosas nuevas sobre mí y sobre la vida cada día.

Siempre te amaré Alejandra.`,
        firma: "Atentamente,<br>Sebastián &#10084;",
    },

    // ===============================================================
    //  RECUERDOS: collage de fotos (pantalla "Recuerdos")
    // ===============================================================
    // src   -> version grande, se ve al tocar la foto (carpeta Recuerdos/web/)
    // thumb -> version chica, se ve en el collage (carpeta Recuerdos/thumbs/)
    // Ambas se generan solas con: python herramientas/optimizar_fotos.py
    recuerdos: [
        { archivo: "20251231_231459.jpg", caption: "Fin de año juntos" },
        { archivo: "IMG_20260212_235614.jpg", caption: "Un momento especial" },
        { archivo: "IMG_20260214_001211.jpg", caption: "San Valentín" },
        { archivo: "IMG_20260214_180453.jpg", caption: "Ese día tan bonito" },
        { archivo: "IMG_20260216_195629.jpg", caption: "Siempre juntos" },
        { archivo: "IMG_20260221_184940.jpg", caption: "Aventuras contigo" },
        { archivo: "IMG_20260222_224549.jpg", caption: "Mi persona favorita" },
        { archivo: "20251002_165831.jpg", caption: "Nuestros paseos juntos" },
        { archivo: "IMG_20260213_001459.jpg", caption: "Noches tranquilas a tu lado" },
        { archivo: "IMG_20260213_153748.jpg", caption: "Antojos que saben mejor juntos" },
        { archivo: "IMG_20260213_170337.jpg", caption: "Un beso en el ascensor" },
        { archivo: "IMG_20260213_214850.jpg", caption: "Paseando de noche contigo" },
        { archivo: "IMG_20260213_220651.jpg", caption: "Noches que se sienten como en casa" },
        { archivo: "IMG_20260213_222130.jpg", caption: "Un beso bajo la noche" },
        { archivo: "IMG_20260213_230713.jpg", caption: "Nuestra mesa favorita" },
        { archivo: "IMG_20260213_231310.jpg", caption: "Nuestra cena de pollito" },
        { archivo: "IMG_20260214_001034.jpg", caption: "Abrazados frente al espejo" },
        { archivo: "IMG_20260214_112330.jpg", caption: "Nuestro reflejo favorito" },
        { archivo: "IMG_20260214_173752.jpg", caption: "Escondidos en nuestro lugar favorito" },
        { archivo: "IMG_20260214_180737.jpg", caption: "Enamorados en San Valentin" },
        { archivo: "IMG_20260215_161947.jpg", caption: "Complices hasta en el espejo" },
        { archivo: "IMG_20260215_164618.jpg", caption: "Siempre juntos, paso a paso" },
        { archivo: "IMG_20260217_125402.jpg", caption: "Abrazados sin ningun motivo" },
        { archivo: "IMG_20260221_184934.jpg", caption: "Flores y un beso para mi Ale" },
        { archivo: "IMG_20260221_230712.jpg", caption: "Mañanas contigo" },
        { archivo: "IMG_20260326_231200.jpg", caption: "Bailando en tu abrazo" },
        { archivo: "MVIMG_20260425_145649.jpg", caption: "Un almuerzo perfecto juntos" },
        { archivo: "MVIMG_20260530_092721.jpg", caption: "Aventura juntos en el bosque" },
        { archivo: "MVIMG_20260530_224147.jpg", caption: "Descansando en tu hombro" },
        { archivo: "IMG_20260531_012703.jpg", caption: "Abrazos que abrigan el alma" },
        { archivo: "IMG_20260610_194153.jpg", caption: "Entrenando juntos" },
        { archivo: "IMG_20260612_190220.jpg", caption: "Entrenando en equipo" },
        { archivo: "IMG_20260707_150027.jpg", caption: "Aventuras juntos, siempre" },
        { archivo: "MVIMG_20260710_205225.jpg", caption: "Tu sonrisa y la mía" },
        { archivo: "MVIMG_20260723_205210.jpg", caption: "Cine y palomitas juntos" },

    ],

    // ===============================================================
    //  NUESTRA HISTORIA: linea de tiempo
    // ===============================================================
    // Agrega un hito por cada momento importante. "foto" es opcional
    // (deja null si todavia no tienes una imagen para ese hito) y debe
    // ser el nombre de un archivo que ya este en Recuerdos/.
    historia: [
        {
            fecha: "2025-08-01",
            icono: "🌟",
            titulo: "El día que nos conocimos",
            texto: "El día en que todo empezó. Desde el primer momento supe que ibas a ser alguien importante en mi vida.",
            foto: null,
        },
        {
            fecha: "2025-08-08",
            icono: "🌻",
            titulo: "El día que nos hicimos novios",
            texto: "El día que decidimos vivir esto juntos. Desde ahí, todo lo lindo que nos pasó después.",
            foto: null,
        },
        {
            fecha: "2025-12-31",
            icono: "🎆",
            titulo: "Fin de año juntos",
            texto: "Cerrando el año de la mano, empezando el siguiente con la misma ilusión.",
            foto: "20251231_231459.jpg",
        },
        {
            fecha: "2026-02-14",
            icono: "💌",
            titulo: "San Valentín",
            texto: "Nuestro primer 14 de febrero. Uno de tantos que vienen.",
            foto: "IMG_20260214_001211.jpg",
        },
        {
            fecha: "2026-02-16",
            icono: "💛",
            titulo: "Siempre juntos",
            texto: "De esos días comunes que terminan siendo los que más se recuerdan.",
            foto: "IMG_20260216_195629.jpg",
        },
        {
            fecha: "2026-02-22",
            icono: "❤",
            titulo: "Mi persona favorita",
            texto: "Un recordatorio de que, entre todas las personas, siempre te elijo a ti.",
            foto: "IMG_20260222_224549.jpg",
        },
        // Agrega mas hitos aca abajo, copiando el formato de arriba.
        // { fecha: "2026-XX-XX", icono: "✨", titulo: "...", texto: "...", foto: null },
    ],

    // ===============================================================
    //  ALBUM: libro con paginas para pasar
    // ===============================================================
    // Cada pagina es una foto grande con un texto al lado. Podes usar
    // las mismas fotos de "Recuerdos" o escribir textos distintos.
    album: [
        {
            archivo: "20251231_231459.jpg",
            titulo: "Fin de año juntos",
            texto: "Empezamos un año nuevo de la mano, con ganas de vivir muchas cosas más juntos.",
        },
        {
            archivo: "IMG_20260212_235614.jpg",
            titulo: "Un momento especial",
            texto: "Uno de esos momentos que quedan guardados para siempre.",
        },
        {
            archivo: "IMG_20260214_001211.jpg",
            titulo: "San Valentín",
            texto: "Nuestro primer San Valentín juntos, y el primero de muchos.",
        },
        {
            archivo: "IMG_20260214_180453.jpg",
            titulo: "Ese día tan bonito",
            texto: "Un día que se sintió simple y perfecto al mismo tiempo.",
        },
        {
            archivo: "IMG_20260216_195629.jpg",
            titulo: "Siempre juntos",
            texto: "No importa el plan, siempre es mejor si lo hacemos juntos.",
        },
        {
            archivo: "IMG_20260221_184940.jpg",
            titulo: "Aventuras contigo",
            texto: "Cada salida contigo se convierte en una aventura que quiero repetir.",
        },
        {
            archivo: "IMG_20260222_224549.jpg",
            titulo: "Mi persona favorita",
            texto: "De todas las personas del mundo, sos la que elijo todos los días.",
        },
    ],

    // ===============================================================
    //  MOMENTOS GRACIOSOS
    // ===============================================================
    // Para agregar fotos o videos graciosos: ponelos en la carpeta
    // "momentos graciosos/" y corre optimizar_fotos.py. Despues agrega
    // aca la entrada con el nombre del archivo. Si "archivo" es null,
    // se muestra como una tarjeta de solo texto (sirve para chistes
    // internos sin foto).
    momentosGraciosos: [
        { archivo: null, emoji: "😂", texto: "Ejemplo: ese chiste interno que solo nosotros entendemos." },
        { archivo: null, emoji: "🤣", texto: "Ejemplo: la vez que nos reímos hasta llorar por una tontera." },
        { archivo: null, emoji: "😹", texto: "Reemplaza estos textos con nuestros momentos graciosos reales." },
    ],

    // ===============================================================
    //  PLAYLIST: nuestras canciones
    // ===============================================================
    // "archivo" es el nombre del mp3 dentro de la carpeta Songs/.
    // Para agregar una cancion nueva: copia el mp3 a Songs/ y agrega
    // una entrada aca con su nombre y artista.
    playlist: [
        {
            titulo: "A Dónde Vamos",
            artista: "Morat",
            archivo: "Morat - A Dónde Vamos (Video Oficial) (1).mp3",
        },
        // { titulo: "...", artista: "...", archivo: "nombre-del-archivo.mp3" },
    ],

    // ===============================================================
    //  MENSAJE DEL DÍA  (la razón para entrar todos los días)
    // ===============================================================
    // Cada día aparece uno distinto, en orden, y cambia solo a medianoche.
    // Cuando se terminan, vuelve a empezar. Agregá los que quieras: mientras
    // más escribas, más tarda en repetirse. Escribí como si se lo dijeras a
    // ella hoy; son tuyos, editalos y hacelos bien de ustedes.
    mensajesDelDia: [
        "Buenos días, mi amor. Que hoy te vaya lindo y te acuerdes de que alguien te ama muchísimo. 💛",
        "Si estás leyendo esto es porque volviste, y eso me hace feliz. Gracias por elegirme cada día.",
        "Te amo por cómo sos, no por lo que hacés. Aunque todo lo que hacés también me encanta.",
        "Hoy quiero recordarte que sos lo mejor que me pasó. Así de simple.",
        "Cierra los ojos un segundo. Ese abrazo que imaginaste, te lo debo cuando nos veamos.",
        "Me gusta pensar en el futuro, porque en todos los futuros que imagino, estás vos.",
        "Gracias por tu paciencia, por tu ternura, y por aguantarme en mis días raros.",
        "Sos mi lugar favorito, y ni siquiera sos un lugar.",
        "Aunque hoy no nos veamos, quiero que sepas que te pensé. Otra vez. Como siempre.",
        "Prometo seguir eligiéndote, en los días fáciles y en los difíciles.",
        "Me hacés mejor persona sin proponértelo. Eso es un poder que solo tenés vos.",
        "Si tuviera que volver a empezar, te elegiría de nuevo, cada vez.",
        "Tu sonrisa me arregla días enteros. Guardá una para hoy.",
        "Extraño hasta las cosas más chiquitas tuyas. Sobre todo esas.",
        "No sé qué hice para merecerte, pero pienso seguir haciéndolo.",
        "Hoy también estoy orgulloso de vos. De lo fuerte que sos.",
        "Sos mi paz en medio del ruido. Gracias por existir, chiquitita.",
        "Cada 'te amo' que te digo se queda corto, pero acá va uno más: te amo.",
        "Quiero envejecer contigo y seguir mirándote como te miro hoy.",
        "Me encanta que seas mía y saber que soy tuyo. Somos un buen equipo.",
        "Cuando pienso en 'hogar', pienso en vos.",
        "Hoy te mando un beso a la distancia. Después te lo doy en persona, con intereses.",
        "Sos la mejor decisión que tomé, y la sigo tomando todos los días.",
        "Gracias por hacer que lo cotidiano se sienta especial solo por estar con vos.",
        "Que nunca te falten flores amarillas ni motivos para sonreír. De los dos me encargo yo.",
        "Aunque el mundo esté apurado, con vos aprendí a disfrutar la calma.",
        "Te amo en presente, en pasado y en todos los tiempos que vengan.",
        "Sos mi persona. La de las buenas noticias y también la de los abrazos difíciles.",
        "Hoy quiero que te sientas amada, porque lo estás. Muchísimo.",
        "Nos falta mucho por vivir juntos, y no puedo esperar a vivirlo con vos.",
    ],

    // ===============================================================
    //  DECORACION: prender/apagar efectos visuales
    // ===============================================================
    decoracion: {
        mariposas: true,
        luciernagas: true,
        marcosDorados: true,
    },
};

// Rutas ya armadas para no repetir "Recuerdos/thumbs/" etc en cada modulo
DATOS.recuerdos.forEach(r => {
    r.thumb = `Recuerdos/thumbs/${r.archivo.replace(/\.[^.]+$/, ".jpg")}`;
    r.src = `Recuerdos/web/${r.archivo.replace(/\.[^.]+$/, ".jpg")}`;
});
DATOS.historia.forEach(h => {
    if (h.foto) {
        h.thumb = `Recuerdos/thumbs/${h.foto.replace(/\.[^.]+$/, ".jpg")}`;
        h.src = `Recuerdos/web/${h.foto.replace(/\.[^.]+$/, ".jpg")}`;
    }
});
DATOS.album.forEach(a => {
    a.thumb = `Recuerdos/thumbs/${a.archivo.replace(/\.[^.]+$/, ".jpg")}`;
    a.src = `Recuerdos/web/${a.archivo.replace(/\.[^.]+$/, ".jpg")}`;
});
DATOS.momentosGraciosos.forEach(m => {
    if (m.archivo) {
        m.thumb = `momentos graciosos/thumbs/${m.archivo.replace(/\.[^.]+$/, ".jpg")}`;
        m.src = `momentos graciosos/web/${m.archivo.replace(/\.[^.]+$/, ".jpg")}`;
    }
});
DATOS.playlist.forEach(p => {
    p.src = `Songs/${p.archivo}`;
});

// ===================================================================
//  IMPORTANTE: dejar DATOS disponible para todos los modulos.
//  "const DATOS" por si solo NO crea window.DATOS (asi funciona el
//  JavaScript), y los modulos (playlist, historia, album, etc.) leen
//  window.DATOS. Sin esta linea, esas secciones salen vacias.
// ===================================================================
window.DATOS = DATOS;
