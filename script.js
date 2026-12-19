"use strict";

/* ==================================
   ELEMENTOS PRINCIPALES
================================== */

const $ = id => document.getElementById(id);

const audio = $("melodia");

const reducir = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

audio.volume = 0.6;


/* ==================================
   MÚSICA DE FONDO
================================== */

async function controlarMusica() {

    if (!audio.paused) {

        audio.pause();
        return;

    }

    try {

        await audio.play();

    } catch (error) {

    console.error(error);

    alert(
        "No se pudo reproducir la canción.\n\n" +
        "Archivo: " + audio.getAttribute("src") +
        "\nError: " + error.message
    );

}

}

$("musica").onclick = controlarMusica;

$("vals").onclick = controlarMusica;

audio.onplay = audio.onpause = () => {

    $("musica").textContent = audio.paused
        ? "♫ Música"
        : "Ⅱ Pausar";

    $("vals").textContent = audio.paused
        ? "♫ Escuchar el vals"
        : "Ⅱ Pausar";

};


/* ==================================
   ABRIR CARTA
================================== */

function leerCarta() {

    $("carta").showModal();

    $("carta").scrollTop = 0;

}

$("abrir").onclick = () => {

    $("abrir").disabled = true;

    $("abrir").classList.add("abriendo");

    setTimeout(

        leerCarta,

        reducir.matches ? 0 : 500

    );

};

$("carta").onclose = () => {

    $("abrir").disabled = false;

    $("abrir").classList.remove("abriendo");

};

$("cerrar").onclick = () => {

    $("carta").close();

};

$("releer").onclick = leerCarta;


/* ==================================
   TRANSICIÓN A LA NOCHE
================================== */

$("continuar").onclick = () => {

    $("carta").close();

    $("portada").hidden = true;

    $("mapa").hidden = false;

    document.body.classList.add("noche");

    window.scrollTo(0, 0);

};


/* ==================================
   MENSAJES SECRETOS
================================== */

const secretos = [

    [

        "Todo lo que hiciste",

        "A mí me tomó un segundo leer " +
        "«Sobresaliente». A ti te tomó años " +
        "llegar hasta esa palabra. Ojalá pudiera " +
        "darte un abrazo por cada día que le dedicaste."

    ],

    [

        "Esa palabra tuya",

        "Nunca pensé que mi nombre pudiera sonar " +
        "tan bonito hasta que te escuché decir " +
        "«mi Rubencito». Desde entonces, " +
        "mi parte favorita es el «mi»."

    ],

    [

        "Aquí estoy",

        "El día que te toque pasar al frente, " +
        "búscame entre la gente. Me vas a reconocer " +
        "por la sonrisa y por lo mal que disimulo " +
        "cuando estoy a punto de llorar."

    ],

    [

        "Mi parte favorita",

        "Me emociona oírte decir «lo logré». " +
        "Pero también me encanta cuando me cuentas " +
        "lo que quieres hacer después. Podría " +
        "escucharte hacer planes toda la vida."

    ],

    [

        "Otra vez tú",

        "Si algún día dudas de ti, vuelve a este " +
        "cielo. Quiero que recuerdes a la mujer " +
        "que pudo con todo esto. Sigue siendo la " +
        "misma que está leyendo estas palabras."

    ]

];


/* ==================================
   CREAR PARTÍCULAS
================================== */

function crearChispa(x, y) {

    const chispa = document.createElement("span");

    chispa.className = "chispa";

    chispa.textContent = "✦";

    chispa.style.left = x + "px";

    chispa.style.top = y + "px";

    chispa.setAttribute(
        "aria-hidden",
        "true"
    );

    document.body.appendChild(chispa);

    return chispa;

}


/* ==================================
   ESTRELLAS DE FONDO
================================== */

if (!reducir.matches) {

    for (let i = 0; i < 35; i++) {

        const estrella = crearChispa(

            Math.random() * window.innerWidth,

            Math.random() * window.innerHeight

        );

        estrella.style.fontSize =
            (Math.random() * 12 + 8) + "px";

        estrella.animate(

            [

                {
                    opacity: 0.1,
                    transform: "scale(0.6)"
                },

                {
                    opacity: 0.9,
                    transform: "scale(1.2)"
                },

                {
                    opacity: 0.1,
                    transform: "scale(0.6)"
                }

            ],

            {

                duration: 2500 + Math.random() * 3000,

                delay: -i * 350,

                iterations: Infinity

            }

        );

    }

}


/* ==================================
   FUEGOS ARTIFICIALES
================================== */

function celebrar(x, y, radio) {

    if (reducir.matches) {
        return;
    }

    const colores = [

        "#fff1b7",
        "#ffb3d0",
        "#ffffff",
        "#ffcd82",
        "#ff9eb8"

    ];

    for (let i = 0; i < 36; i++) {

        const chispa = crearChispa(x, y);

        const angulo = i * Math.PI / 18;

        const distancia = radio *
            (0.5 + Math.random() * 0.5);

        const dx = distancia * Math.cos(angulo);

        const dy = distancia * Math.sin(angulo);

        chispa.style.color =
            colores[i % colores.length];

        const animacion = chispa.animate(

            [

                {

                    opacity: 1,

                    transform: "scale(0.6)"

                },

                {

                    opacity: 0,

                    transform:
                        `translate(${dx}px, ${dy}px)
                         scale(0.2)`

                }

            ],

            {

                duration: 1100,

                easing: "ease-out"

            }

        );

        animacion.onfinish = () => {

            chispa.remove();

        };

    }

}


/* ==================================
   ESTRELLAS INTERACTIVAS
================================== */

const leidas = new Set();

secretos.forEach(([titulo, texto], i) => {

    const estrella = document.createElement("button");

    estrella.textContent = "✦";

    estrella.setAttribute(

        "aria-label",

        "Estrella " + (i + 1)

    );

    estrella.onclick = () => {

        leidas.add(i);

        estrella.classList.add("vista");

        estrella.textContent = titulo[0];

        $("titulo").textContent = titulo;

        $("nota").textContent = texto;

        const posicion =
            estrella.getBoundingClientRect();

        celebrar(

            posicion.left + posicion.width / 2,

            posicion.top + posicion.height / 2,

            60

        );

        if (!reducir.matches) {

            $("mensaje").animate(

                [

                    {
                        opacity: 0,
                        transform: "translateY(15px)"
                    },

                    {
                        opacity: 1,
                        transform: "translateY(0)"
                    }

                ],

                {

                    duration: 500,

                    easing: "ease-out"

                }

            );

        }

        const faltantes = secretos.length - leidas.size;

        if (faltantes > 0) {

            $("guia").textContent =
                faltantes === 1

                ? "Queda una estrella por descubrir."

                : "Quedan " + faltantes +
                  " estrellas por descubrir.";

        }

        if (leidas.size === secretos.length) {

            $("guia").textContent =
                "Ahora lee las letras de izquierda " +
                "a derecha. ♡";

            $("pedir").hidden = false;

        }

    };

    $("luces").appendChild(estrella);

});


/* ==================================
   DESEO FINAL
================================== */

$("pedir").onclick = () => {

    $("mapa").hidden = true;

    $("final").hidden = false;

    window.scrollTo(0, 0);

    const posiciones = [0.2, 0.8, 0.5];

    posiciones.forEach((x, i) => {

        setTimeout(() => {

            celebrar(

                window.innerWidth * x,

                window.innerHeight * 0.23,

                130

            );

        }, 400 + i * 650);

    });

};


/* ==================================
   CONSTELACIÓN DE CORAZÓN
================================== */

const coordenadas = [

    [90, 97],
    [54, 72],
    [33, 44],
    [41, 21],
    [68, 14],
    [90, 33],
    [112, 14],
    [139, 21],
    [147, 44],
    [126, 72]

];

coordenadas.forEach(([x, y]) => {

    const punto = document.createElementNS(

        "http://www.w3.org/2000/svg",

        "circle"

    );

    punto.setAttribute("cx", x);

    punto.setAttribute("cy", y);

    punto.setAttribute("r", "2.8");

    punto.setAttribute("fill", "#fff4ce");

    punto.setAttribute("stroke", "none");

    $("corazon").appendChild(punto);

});


/* ==================================
   REGALO ESPECIAL
================================== */

$("regalo").onclick = () => {

    $("baile").showModal();

    $("baile").scrollTop = 0;

};

$("cerrarBaile").onclick = () => {

    $("baile").close();

};


/* ==================================
   CERRAR AL TOCAR FUERA DE LA CARTA
================================== */

[$("carta"), $("baile")].forEach(ventana => {

    ventana.addEventListener("click", evento => {

        if (evento.target === ventana) {

            ventana.close();

        }

    });

});


/* ==================================
   VOLVER AL INICIO
================================== */

$("volver").onclick = () => {

    window.location.reload();

};