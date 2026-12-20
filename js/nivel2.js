(function () {
    'use strict';

    const bancoPalabras = [
        { palabra: 'SOL', emoji: '☀️', pista: 'Brilla en el cielo de día y nos da luz y calor.' },
        { palabra: 'OSO', emoji: '🐻', pista: 'Es peludito, abrazable y le encanta la miel.' },
        { palabra: 'PAN', emoji: '🍞', pista: 'Es suavecito y delicioso en el desayuno.' },
        { palabra: 'MAR', emoji: '🌊', pista: 'Tiene agua salada y olas para jugar.' },
        { palabra: 'PEZ', emoji: '🐟', pista: 'Nada feliz en el agua y mueve sus aletas.' },
        { palabra: 'UVA', emoji: '🍇', pista: 'Fruta pequeñita y dulce que crece en racimo.' },
        { palabra: 'CASA', emoji: '🏠', pista: 'El lugar calentito donde vive tu familia.' },
        { palabra: 'GATO', emoji: '🐱', pista: 'Animalito que ronronea y dice miau.' },
        { palabra: 'LUNA', emoji: '🌙', pista: 'Nos acompaña en el cielo por la noche.' },
        { palabra: 'PATO', emoji: '🦆', pista: 'Nada en la laguna y dice cuac, cuac.' },
        { palabra: 'FLOR', emoji: '🌸', pista: 'Crece en el jardín y huele muy rico.' },
        { palabra: 'RANA', emoji: '🐸', pista: 'Salta muy alto junto al agua y es verde.' },
        { palabra: 'VACA', emoji: '🐮', pista: 'Vive en la granja, nos da leche y dice muuu.' },
        { palabra: 'NUBE', emoji: '☁️', pista: 'Parece algodón blanco flotando en el cielo.' },
        { palabra: 'PERRO', emoji: '🐶', pista: 'Mueve la cola feliz y es el mejor amigo.' },
        { palabra: 'LIBRO', emoji: '📖', pista: 'Guarda cuentos mágicos llenos de palabras.' },
        { palabra: 'QUESO', emoji: '🧀', pista: 'Se hace con leche y les encanta a los ratones.' },
        { palabra: 'GLOBO', emoji: '🎈', pista: 'Se llena de aire y alegra las fiestas.' }
    ];

    const KEY_STORAGE = 'leoNivel2Progreso';
    const guardado = window.LeoApp.leerJSON(KEY_STORAGE, null);
    const estado = {
        completadas: guardado && Array.isArray(guardado.completadas) ? guardado.completadas : [],
        estrellas: guardado ? Number(guardado.estrellas) || 0 : 0
    };

    const estadoPalabras = document.getElementById('estado-palabras');
    const estadoEstrellas = document.getElementById('estado-estrellas-n2');
    const barraN2 = document.getElementById('barra-n2');
    const contadorEl = document.getElementById('palabra-contador');
    const largoEl = document.getElementById('palabra-largo');
    const badgeHecha = document.getElementById('palabra-badge-hecha');
    const emojiEl = document.getElementById('palabra-emoji');
    const pistaEl = document.getElementById('palabra-pista');
    const ranurasEl = document.getElementById('ranuras-palabra');
    const tecladoEl = document.getElementById('teclado-fichas');
    const inputEl = document.getElementById('entrada-palabra');
    const feedbackEl = document.getElementById('palabra-feedback');

    let listaActiva = [...bancoPalabras];
    let indice = 0;
    let fichasDisponibles = [];
    let seleccion = [];
    let verificadaOk = false;
    let erroresPos = [];

    function guardar() {
        window.LeoApp.guardarJSON(KEY_STORAGE, estado);
        actualizarProgresoGlobal();
    }

    function actualizarProgresoGlobal() {
        const total = bancoPalabras.length;
        const hechas = estado.completadas.length;
        estadoPalabras.textContent = `✍️ ${hechas} / ${total} palabras`;
        estadoEstrellas.textContent = `⭐ ${estado.estrellas} estrellas`;
        barraN2.style.width = `${Math.round((hechas / total) * 100)}%`;
    }

    function generarFichas(palabra) {
        const letras = palabra.split('');
        if (palabra.length >= 4) {
            const extras = ['A', 'E', 'O', 'M', 'S', 'L', 'T', 'N', 'P'];
            const candidata = extras.find(l => !letras.includes(l));
            if (candidata) letras.push(candidata);
        }
        return window.LeoApp.mezclarArreglo(letras);
    }

    function cargarPalabra(nuevoIndice) {
        indice = (nuevoIndice + listaActiva.length) % listaActiva.length;
        const actual = listaActiva[indice];

        fichasDisponibles = generarFichas(actual.palabra);
        seleccion = [];
        verificadaOk = false;
        erroresPos = [];

        contadorEl.textContent = `Palabra ${indice + 1} de ${listaActiva.length}`;
        largoEl.textContent = `${actual.palabra.length} letras`;
        badgeHecha.classList.toggle('oculto', !estado.completadas.includes(actual.palabra));
        emojiEl.textContent = actual.emoji;
        pistaEl.textContent = actual.pista;
        inputEl.maxLength = actual.palabra.length;
        inputEl.value = '';
        feedbackEl.textContent = '';
        feedbackEl.className = 'mensaje-feedback';

        renderJuego();
    }

    function sincronizarInput() {
        inputEl.value = seleccion.map(s => s.letra).join('');
    }

    function renderJuego() {
        const actual = listaActiva[indice];
        const usados = new Set(seleccion.map(s => s.fichaIdx).filter(i => i !== null));

        ranurasEl.innerHTML = '';
        for (let i = 0; i < actual.palabra.length; i++) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'ranura';
            const item = seleccion[i];
            if (item) {
                btn.textContent = item.letra;
                btn.classList.add('llena');
                btn.title = 'Toca para quitar esta letra';
            }
            if (verificadaOk) {
                btn.classList.add('ok-ranura');
            } else if (erroresPos.includes(i)) {
                btn.classList.add('error-ranura');
            }
            btn.addEventListener('click', () => {
                if (verificadaOk || !seleccion[i]) return;
                seleccion.splice(i, 1);
                erroresPos = [];
                sincronizarInput();
                renderJuego();
            });
            ranurasEl.appendChild(btn);
        }

        tecladoEl.innerHTML = '';
        fichasDisponibles.forEach((letra, fIdx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'ficha-tecla';
            btn.textContent = letra;
            btn.disabled = verificadaOk || usados.has(fIdx) || seleccion.length >= actual.palabra.length;
            btn.addEventListener('click', () => {
                if (seleccion.length >= actual.palabra.length || verificadaOk) return;
                seleccion.push({ letra, fichaIdx: fIdx });
                erroresPos = [];
                sincronizarInput();
                renderJuego();
            });
            tecladoEl.appendChild(btn);
        });
    }

    function comprobarPalabra() {
        const actual = listaActiva[indice];
        const escrita = seleccion.map(s => s.letra).join('');

        if (escrita.length < actual.palabra.length) {
            feedbackEl.textContent = `✍️ Aún faltan ${actual.palabra.length - escrita.length} letra(s). ¡Tú puedes!`;
            feedbackEl.className = 'mensaje-feedback fb-mal';
            return;
        }

        if (escrita === actual.palabra) {
            verificadaOk = true;
            erroresPos = [];
            if (!estado.completadas.includes(actual.palabra)) {
                estado.completadas.push(actual.palabra);
                estado.estrellas += 1;
                guardar();
            }
            badgeHecha.classList.remove('oculto');
            feedbackEl.textContent = `🎉 ¡Excelente! Escribiste ${actual.palabra} perfectamente.`;
            feedbackEl.className = 'mensaje-feedback fb-ok';
            window.LeoApp.hablarTexto(`¡Excelente! Escribiste ${actual.palabra}.`, 0.85);
            renderJuego();
        } else {
            erroresPos = [];
            for (let i = 0; i < actual.palabra.length; i++) {
                if (escrita[i] !== actual.palabra[i]) erroresPos.push(i);
            }
            feedbackEl.textContent = '😊 ¡Buen intento! Revisa las casillas en rojo o usa el botón Pista.';
            feedbackEl.className = 'mensaje-feedback fb-mal';
            window.LeoApp.hablarTexto(`Casi. Escucha bien la palabra: ${actual.palabra}.`, 0.85);
            renderJuego();
        }
    }

    inputEl.addEventListener('input', () => {
        if (verificadaOk) {
            sincronizarInput();
            return;
        }
        const actual = listaActiva[indice];
        const limpio = inputEl.value
            .toUpperCase()
            .replace(/[^A-ZÑ]/g, '')
            .slice(0, actual.palabra.length);

        inputEl.value = limpio;
        erroresPos = [];
        seleccion = [];
        const usados = new Set();

        for (const ch of limpio) {
            const fIdx = fichasDisponibles.findIndex((f, i) => f === ch && !usados.has(i));
            if (fIdx !== -1) {
                usados.add(fIdx);
                seleccion.push({ letra: ch, fichaIdx: fIdx });
            } else {
                seleccion.push({ letra: ch, fichaIdx: null });
            }
        }
        renderJuego();
    });

    inputEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            if (verificadaOk) {
                cargarPalabra(indice + 1);
            } else {
                comprobarPalabra();
            }
        }
    });

    document.getElementById('btn-comprobar').addEventListener('click', comprobarPalabra);

    document.getElementById('btn-escuchar-palabra').addEventListener('click', () => {
        window.LeoApp.hablarTexto(listaActiva[indice].palabra.toLowerCase(), 0.85);
    });

    document.getElementById('btn-borrar').addEventListener('click', () => {
        if (verificadaOk || seleccion.length === 0) return;
        seleccion.pop();
        erroresPos = [];
        sincronizarInput();
        renderJuego();
    });

    document.getElementById('btn-limpiar').addEventListener('click', () => {
        if (verificadaOk) return;
        seleccion = [];
        erroresPos = [];
        feedbackEl.textContent = '';
        feedbackEl.className = 'mensaje-feedback';
        sincronizarInput();
        renderJuego();
    });

    document.getElementById('btn-pista').addEventListener('click', () => {
        if (verificadaOk) return;
        const actual = listaActiva[indice];

        let prefijoOk = 0;
        while (prefijoOk < seleccion.length && seleccion[prefijoOk].letra === actual.palabra[prefijoOk]) {
            prefijoOk++;
        }
        if (prefijoOk >= actual.palabra.length) return;

        seleccion = seleccion.slice(0, prefijoOk);
        const usados = new Set(seleccion.map(s => s.fichaIdx).filter(i => i !== null));
        const letraNecesaria = actual.palabra[prefijoOk];
        const fIdx = fichasDisponibles.findIndex((f, i) => f === letraNecesaria && !usados.has(i));

        seleccion.push({ letra: letraNecesaria, fichaIdx: fIdx !== -1 ? fIdx : null });
        erroresPos = [];
        sincronizarInput();
        feedbackEl.textContent = `💡 Pista: la letra #${prefijoOk + 1} es la "${letraNecesaria}".`;
        feedbackEl.className = 'mensaje-feedback fb-ok';
        renderJuego();
    });

    document.getElementById('btn-palabra-ant').addEventListener('click', () => cargarPalabra(indice - 1));
    document.getElementById('btn-palabra-sig').addEventListener('click', () => cargarPalabra(indice + 1));

    document.querySelectorAll('[data-filtro]').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('[data-filtro]').forEach(b => b.classList.remove('activo'));
            btn.classList.add('activo');
            const filtro = btn.dataset.filtro;
            listaActiva = filtro === 'todas'
                ? [...bancoPalabras]
                : bancoPalabras.filter(p => p.palabra.length === Number(filtro));
            cargarPalabra(0);
        });
    });

    actualizarProgresoGlobal();
    cargarPalabra(0);
})();
