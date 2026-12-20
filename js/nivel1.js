(function () {
    'use strict';

    const abecedario = [
        { letra: 'A', minus: 'a', nombre: 'A', palabra: 'Abeja', emoji: '🐝', nota: 'Suena abierta y alegre, como al decir ¡aaa!' },
        { letra: 'B', minus: 'b', nombre: 'Be', palabra: 'Ballena', emoji: '🐋', nota: 'Junta los labios suavemente para decir Be.' },
        { letra: 'C', minus: 'c', nombre: 'Ce', palabra: 'Casa', emoji: '🏠', nota: 'Con a, o, u suena fuerte como en casa.' },
        { letra: 'D', minus: 'd', nombre: 'De', palabra: 'Delfín', emoji: '🐬', nota: 'La punta de la lengua toca tus dientes de arriba.' },
        { letra: 'E', minus: 'e', nombre: 'E', palabra: 'Elefante', emoji: '🐘', nota: 'Sonríe un poquito al decir E.' },
        { letra: 'F', minus: 'f', nombre: 'Efe', palabra: 'Flor', emoji: '🌸', nota: 'Sopla suavecito como un viento de flor.' },
        { letra: 'G', minus: 'g', nombre: 'Ge', palabra: 'Gato', emoji: '🐱', nota: 'En gato suena fuerte y divertida.' },
        { letra: 'H', minus: 'h', nombre: 'Hache', palabra: 'Helado', emoji: '🍦', nota: '¡Es mudita! No suena, pero adorna muchas palabras.' },
        { letra: 'I', minus: 'i', nombre: 'I', palabra: 'Iguana', emoji: '🦎', nota: 'Una sonrisa grande y un puntito encima.' },
        { letra: 'J', minus: 'j', nombre: 'Jota', palabra: 'Jirafa', emoji: '🦒', nota: 'Suena como una risita suave: ¡ja, je, ji!' },
        { letra: 'K', minus: 'k', nombre: 'Ka', palabra: 'Koala', emoji: '🐨', nota: 'Una letra especial para palabras como koala.' },
        { letra: 'L', minus: 'l', nombre: 'Ele', palabra: 'León', emoji: '🦁', nota: '¡La letra favorita de nuestro amigo Leo!' },
        { letra: 'M', minus: 'm', nombre: 'Eme', palabra: 'Manzana', emoji: '🍎', nota: 'Suena rico: ¡mmm, como manzana!' },
        { letra: 'N', minus: 'n', nombre: 'Ene', palabra: 'Nube', emoji: '☁️', nota: 'Suena dulce al inicio de nube y nido.' },
        { letra: 'Ñ', minus: 'ñ', nombre: 'Eñe', palabra: 'Ñandú', emoji: '🐦', nota: 'Lleva sombrerito. También la encuentras en piña 🍍 y niña 👧.' },
        { letra: 'O', minus: 'o', nombre: 'O', palabra: 'Oso', emoji: '🐻', nota: 'Redondita como una boca sorprendida: ¡ooo!' },
        { letra: 'P', minus: 'p', nombre: 'Pe', palabra: 'Patito', emoji: '🦆', nota: 'Explota suavecito con los labios: ¡pa, pe, pi!' },
        { letra: 'Q', minus: 'q', nombre: 'Cu', palabra: 'Queso', emoji: '🧀', nota: 'Siempre camina de la mano de la vocal u.' },
        { letra: 'R', minus: 'r', nombre: 'Erre', palabra: 'Rana', emoji: '🐸', nota: 'Vibra como un motorcito alegre: ¡rrr!' },
        { letra: 'S', minus: 's', nombre: 'Ese', palabra: 'Sol', emoji: '☀️', nota: 'Suena como el viento o una serpiente: ¡sss!' },
        { letra: 'T', minus: 't', nombre: 'Te', palabra: 'Tortuga', emoji: '🐢', nota: 'Un toque rápido detrás de los dientes.' },
        { letra: 'U', minus: 'u', nombre: 'U', palabra: 'Uvas', emoji: '🍇', nota: 'Pon tus labios como un besito para decir U.' },
        { letra: 'V', minus: 'v', nombre: 'Uve', palabra: 'Vaca', emoji: '🐮', nota: 'Dibuja un triángulo hacia abajo.' },
        { letra: 'W', minus: 'w', nombre: 'Doble uve', palabra: 'Wafle', emoji: '🧇', nota: 'Parece dos uves tomadas de la mano.' },
        { letra: 'X', minus: 'x', nombre: 'Equis', palabra: 'Xilófono', emoji: '🎵', nota: 'Dos líneas que se cruzan como un tesoro.' },
        { letra: 'Y', minus: 'y', nombre: 'Ye', palabra: 'Yoyo', emoji: '🪀', nota: 'Sube y baja muy alegre como un yoyo.' },
        { letra: 'Z', minus: 'z', nombre: 'Zeta', palabra: 'Zanahoria', emoji: '🥕', nota: '¡Es la última letra del abecedario!' }
    ];

    const KEY_STORAGE = 'leoNivel1Progreso';
    const guardado = window.LeoApp.leerJSON(KEY_STORAGE, null);
    const estado = {
        exploradas: guardado && Array.isArray(guardado.exploradas) ? guardado.exploradas : [],
        puntos: guardado ? Number(guardado.puntos) || 0 : 0
    };

    const estadoExploradas = document.getElementById('estado-exploradas');
    const estadoPuntos = document.getElementById('estado-puntos');
    const barraN1 = document.getElementById('barra-n1');
    const rejilla = document.getElementById('rejilla-abecedario');
    const visorMayus = document.getElementById('visor-mayus');
    const visorPareja = document.getElementById('visor-pareja');
    const visorEmoji = document.getElementById('visor-emoji');
    const visorPalabra = document.getElementById('visor-palabra');
    const visorNota = document.getElementById('visor-nota');

    let indiceActual = 0;
    let modoActual = 'explorar';

    function guardarProgreso() {
        window.LeoApp.guardarJSON(KEY_STORAGE, estado);
        actualizarEncabezadoProgreso();
    }

    function actualizarEncabezadoProgreso() {
        const cant = estado.exploradas.length;
        estadoExploradas.textContent = `🔤 ${cant} / ${abecedario.length} descubiertas`;
        estadoPuntos.textContent = `⭐ ${estado.puntos} estrellas`;
        barraN1.style.width = `${Math.round((cant / abecedario.length) * 100)}%`;
    }

    function renderRejilla() {
        rejilla.innerHTML = '';
        abecedario.forEach((item, idx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'ficha-letra';
            if (idx === indiceActual) btn.classList.add('activa');

            const vista = estado.exploradas.includes(item.letra);
            if (vista) {
                btn.classList.add('vista');
                const estrella = document.createElement('span');
                estrella.className = 'marca-vista';
                estrella.setAttribute('aria-hidden', 'true');
                estrella.textContent = '★';
                btn.appendChild(estrella);
            }

            const mayus = document.createElement('span');
            mayus.className = 'mayus';
            mayus.textContent = item.letra;

            const minus = document.createElement('span');
            minus.className = 'minus';
            minus.textContent = item.minus;

            btn.appendChild(mayus);
            btn.appendChild(minus);
            btn.addEventListener('click', () => seleccionarLetra(idx, true));
            rejilla.appendChild(btn);
        });
    }

    function seleccionarLetra(idx, pronunciar) {
        indiceActual = (idx + abecedario.length) % abecedario.length;
        const item = abecedario[indiceActual];

        visorMayus.textContent = item.letra;
        visorPareja.textContent = `Mayúscula ${item.letra} • minúscula ${item.minus}`;
        visorEmoji.textContent = item.emoji;

        visorPalabra.innerHTML = '';
        const marca = document.createElement('mark');
        marca.textContent = item.palabra.charAt(0);
        visorPalabra.appendChild(marca);
        visorPalabra.appendChild(document.createTextNode(item.palabra.slice(1)));

        visorNota.textContent = item.nota;

        if (!estado.exploradas.includes(item.letra)) {
            estado.exploradas.push(item.letra);
            guardarProgreso();
        }

        renderRejilla();

        if (pronunciar) {
            window.LeoApp.hablarTexto(`${item.nombre}. ${item.nombre} de ${item.palabra}.`, 0.88);
        }
    }

    document.getElementById('btn-hablar-letra').addEventListener('click', () => {
        const item = abecedario[indiceActual];
        window.LeoApp.hablarTexto(`${item.nombre}. ${item.nombre} de ${item.palabra}.`, 0.88);
    });
    document.getElementById('btn-anterior').addEventListener('click', () => seleccionarLetra(indiceActual - 1, true));
    document.getElementById('btn-siguiente').addEventListener('click', () => seleccionarLetra(indiceActual + 1, true));

    document.addEventListener('keydown', (e) => {
        if (modoActual !== 'explorar') return;
        if (e.ctrlKey || e.altKey || e.metaKey) return;
        if (document.activeElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
        const tecla = e.key.toUpperCase();
        const idx = abecedario.findIndex(item => item.letra === tecla);
        if (idx !== -1) seleccionarLetra(idx, true);
    });

    const tabExplorar = document.getElementById('tab-explorar');
    const tabJugar = document.getElementById('tab-jugar');
    const panelExplorar = document.getElementById('panel-explorar');
    const panelJugar = document.getElementById('panel-jugar');

    tabExplorar.addEventListener('click', () => {
        modoActual = 'explorar';
        tabExplorar.classList.add('activo');
        tabExplorar.setAttribute('aria-selected', 'true');
        tabJugar.classList.remove('activo');
        tabJugar.setAttribute('aria-selected', 'false');
        panelExplorar.classList.remove('oculto');
        panelJugar.classList.add('oculto');
        window.LeoApp.detenerVoz();
    });

    tabJugar.addEventListener('click', () => {
        modoActual = 'jugar';
        tabJugar.classList.add('activo');
        tabJugar.setAttribute('aria-selected', 'true');
        tabExplorar.classList.remove('activo');
        tabExplorar.setAttribute('aria-selected', 'false');
        panelJugar.classList.remove('oculto');
        panelExplorar.classList.add('oculto');
        nuevaPregunta();
    });

    const quizEmoji = document.getElementById('quiz-emoji');
    const quizPalabra = document.getElementById('quiz-palabra');
    const quizOpciones = document.getElementById('quiz-opciones');
    const quizFeedback = document.getElementById('quiz-feedback');
    const quizRacha = document.getElementById('quiz-racha');
    const btnSiguienteQuiz = document.getElementById('btn-siguiente-quiz');

    let objetivoActual = null;
    let racha = 0;
    let bloqueado = false;

    function nuevaPregunta() {
        bloqueado = false;
        btnSiguienteQuiz.classList.add('oculto');
        quizFeedback.textContent = '';
        quizFeedback.className = 'mensaje-feedback';

        objetivoActual = abecedario[Math.floor(Math.random() * abecedario.length)];
        quizEmoji.textContent = objetivoActual.emoji;
        quizPalabra.textContent = `_ ${objetivoActual.palabra.slice(1)}`;

        const opciones = [objetivoActual];
        while (opciones.length < 4) {
            const candidata = abecedario[Math.floor(Math.random() * abecedario.length)];
            if (!opciones.some(o => o.letra === candidata.letra)) {
                opciones.push(candidata);
            }
        }

        quizOpciones.innerHTML = '';
        window.LeoApp.mezclarArreglo(opciones).forEach(op => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'btn-opcion-letra';
            btn.textContent = `${op.letra} ${op.minus}`;
            btn.addEventListener('click', () => verificarRespuesta(op, btn));
            quizOpciones.appendChild(btn);
        });
    }

    function verificarRespuesta(opcion, boton) {
        if (bloqueado) return;

        if (opcion.letra === objetivoActual.letra) {
            bloqueado = true;
            boton.classList.add('correcta');
            racha += 1;
            estado.puntos += 1;
            if (!estado.exploradas.includes(objetivoActual.letra)) {
                estado.exploradas.push(objetivoActual.letra);
            }
            guardarProgreso();
            quizRacha.textContent = `🔥 Racha: ${racha}`;
            quizPalabra.textContent = objetivoActual.palabra;
            quizFeedback.textContent = `🎉 ¡Muy bien! ${objetivoActual.letra} de ${objetivoActual.palabra}. ¡Ganaste 1 estrella!`;
            quizFeedback.className = 'mensaje-feedback fb-ok';
            btnSiguienteQuiz.classList.remove('oculto');
            window.LeoApp.hablarTexto(`¡Muy bien! ${objetivoActual.nombre} de ${objetivoActual.palabra}.`, 0.88);
        } else {
            racha = 0;
            quizRacha.textContent = `🔥 Racha: ${racha}`;
            boton.classList.add('incorrecta');
            boton.disabled = true;
            quizFeedback.textContent = `😊 Casi. Esa es la letra ${opcion.letra}. ¡Intenta otra vez!`;
            quizFeedback.className = 'mensaje-feedback fb-mal';
            window.LeoApp.hablarTexto(`Esa es la ${opcion.nombre}. Intenta de nuevo.`, 0.88);
        }
    }

    document.getElementById('btn-escuchar-quiz').addEventListener('click', () => {
        if (!objetivoActual) return;
        window.LeoApp.hablarTexto(`¿Con qué letra empieza ${objetivoActual.palabra}?`, 0.88);
    });
    btnSiguienteQuiz.addEventListener('click', nuevaPregunta);

    actualizarEncabezadoProgreso();
    seleccionarLetra(0, false);
})();
