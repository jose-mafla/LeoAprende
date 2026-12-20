(function () {
    'use strict';

    const cuentos = [
        {
            id: 'nube-dormilona',
            titulo: 'Leo y la nube dormilona',
            emoji: '🦁☁️',
            nivel: 'Fácil',
            tiempo: '1 min',
            resumen: 'Una mañanita, una nube perezosa tapa el sol sobre el árbol de lectura de Leo.',
            parrafos: [
                'Una mañana de sol, Leo abrió su libro favorito debajo del gran árbol del parque. Pero de pronto, una sombra fresca cubrió las páginas.',
                'Miró hacia arriba y vio una nube gordita y dormilona que roncaba despacito frente al sol. —¡Buenos días, nubecita! —saludó Leo con una sonrisa.',
                'La nube bostezó y le dijo que aún tenía sueño. Entonces Leo y tres pajaritos le cantaron una canción suave y alegre.',
                'Al escuchar la música, la nube se estiró contenta, se movió hacia un lado y dejó pasar la luz dorada para que todos leyeran juntos.'
            ],
            palabras: [
                { palabra: 'Perezosa', significado: 'Que tiene muchas ganas de seguir descansando.' },
                { palabra: 'Sombra', significado: 'Zona fresquita donde no llega directamente la luz del sol.' }
            ],
            preguntas: [
                { texto: '¿Dónde le gustaba leer a Leo?', opciones: ['Debajo del gran árbol del parque', 'En el fondo del mar', 'Arriba de un cohete'], correcta: 0 },
                { texto: '¿Qué hizo la nube al escuchar la canción?', opciones: ['Se escondió en una caja', 'Se puso triste y lloró', 'Se movió feliz y dejó pasar el sol'], correcta: 2 },
                { texto: '¿Quiénes ayudaron a Leo a cantar?', opciones: ['Tres pajaritos', 'Cinco elefantes', 'Dos tortugas'], correcta: 0 }
            ]
        },
        {
            id: 'patito-sombrero',
            titulo: 'El patito y su sombrero de hoja',
            emoji: '🦆🍃',
            nivel: 'Fácil',
            tiempo: '2 min',
            resumen: 'Tito inventa un sombrero verde y vive una pequeña aventura en la laguna.',
            parrafos: [
                'Tito era un patito curioso que encontró una hoja verde enorme junto a la orilla. Como tenía forma redonda, se la puso como sombrero.',
                '—¡Qué elegante te ves! —dijeron los peces al verlo pasar. Tito nadó muy orgulloso por toda la laguna.',
                'De repente, un viento travieso sopló fuerte y se llevó el sombrero volando hasta unas flores amarillas.',
                'Una rana amable dio un gran salto, lo atrapó con cuidado y se lo devolvió. Tito le dio las gracias y ambos compartieron una siesta al sol.'
            ],
            palabras: [
                { palabra: 'Elegante', significado: 'Que se ve muy bien arreglado y bonito.' },
                { palabra: 'Orilla', significado: 'El borde de tierra junto al agua de un río o laguna.' }
            ],
            preguntas: [
                { texto: '¿De qué estaba hecho el sombrero de Tito?', opciones: ['De papel azul', 'De una hoja verde enorme', 'De algodón blanco'], correcta: 1 },
                { texto: '¿Quién se llevó el sombrero volando?', opciones: ['Un viento travieso', 'Una mariposa', 'Un tren'], correcta: 0 },
                { texto: '¿Quién ayudó a recuperar el sombrero?', opciones: ['Un león', 'Un gato', 'Una rana amable'], correcta: 2 }
            ]
        },
        {
            id: 'semilla-paciente',
            titulo: 'La semilla que no tenía prisa',
            emoji: '🌱🌻',
            nivel: 'Medio',
            tiempo: '2 min',
            resumen: 'Una pequeña semilla aprende que crecer despacio también tiene grandes sorpresas.',
            parrafos: [
                'En un jardín muy bonito vivía una semilla pequeñita. Cada mañana miraba a las margaritas, que ya tenían tallos altos y pétalos blancos.',
                '—¿Por qué yo sigo tan chiquita? —preguntó con voz tímida. La lluvia tibia cayó sobre la tierra y le susurró un secreto.',
                '—Primero tus raíces crecen fuertes bajo la tierra, aunque nadie las vea. Ten paciencia, tu momento ya viene.',
                'Semanas después, la semilla asomó su cabeza y se convirtió en un girasol brillante que saludaba al sol cada mañana.'
            ],
            palabras: [
                { palabra: 'Raíces', significado: 'Las paticas de la planta que crecen bajo la tierra y toman agua.' },
                { palabra: 'Paciencia', significado: 'Saber esperar con calma y sin rendirse.' }
            ],
            preguntas: [
                { texto: '¿Cómo se sentía la semilla al principio?', opciones: ['Impaciente por seguir chiquita', 'Muy enojada con las abejas', 'Con miedo de la lluvia'], correcta: 0 },
                { texto: '¿Qué le explicó la lluvia tibia?', opciones: ['Que no debía beber agua', 'Que primero crecen fuertes las raíces', 'Que debía volar'], correcta: 1 },
                { texto: '¿En qué se convirtió la semilla?', opciones: ['En una piedra', 'En un pino', 'En un girasol brillante'], correcta: 2 }
            ]
        },
        {
            id: 'fiesta-vocales',
            titulo: 'La fiesta de las vocales',
            emoji: '🎉🍎',
            nivel: 'Fácil',
            tiempo: '2 min',
            resumen: 'Las cinco vocales organizan un pícnic llevando cosas que empiezan con su sonido.',
            parrafos: [
                'Un domingo soleado, las cinco vocales hicieron una fiesta en el pasto verde. Cada una prometió llevar algo que empezara con su letra.',
                'La A llegó cantando con agua fresca y un anillo de papel brillante. La E llevó unas empanadas calientitas para compartir.',
                'La I regaló invitaciones de colores, la O trajo un osito muy suave para abrazar y la U puso uvas dulces sobre el mantel.',
                'Juntas jugaron a formar palabras divertidas y comprendieron que unidas pueden llenar de música cualquier cuento.'
            ],
            palabras: [
                { palabra: 'Vocales', significado: 'Las cinco letras cantoras: A, E, I, O, U.' },
                { palabra: 'Mantel', significado: 'Tela bonita que ponemos en la mesa o el pasto para comer.' }
            ],
            preguntas: [
                { texto: '¿Qué llevaron la A y la E?', opciones: ['Agua y empanadas', 'Uvas y osito', 'Sillas y zapatos'], correcta: 0 },
                { texto: '¿Qué llevó la letra U a la fiesta?', opciones: ['Un balón', 'Uvas dulces', 'Un reloj'], correcta: 1 },
                { texto: '¿Qué descubrieron las vocales al final?', opciones: ['Que no les gustaba el parque', 'Que debían dormir siempre', 'Que unidas forman palabras y cuentos'], correcta: 2 }
            ]
        },
        {
            id: 'estrella-lectora',
            titulo: 'La estrella que bajó a leer',
            emoji: '⭐📚',
            nivel: 'Medio',
            tiempo: '3 min',
            resumen: 'Una estrellita curiosa se acerca a la ventana para escuchar un cuento antes de dormir.',
            parrafos: [
                'En lo alto del cielo vivía una estrella muy curiosa llamada Luz. Desde allá veía cada noche una ventana cálida donde una niña leía un libro.',
                'Una noche, Luz se deslizó por un rayo de luna y se sentó calladita en el borde de la ventana para escuchar mejor.',
                'La niña leyó sobre dragones amigables, barcos de papel y bosques llenos de luciérnagas. Cada palabra nueva hacía que la estrella brillara un poquito más.',
                'Al terminar el cuento, la niña cerró su libro y sonrió al cielo. Luz regresó feliz a su lugar, sabiendo que los libros también iluminan la noche.'
            ],
            palabras: [
                { palabra: 'Curiosa', significado: 'Que tiene muchas ganas de aprender y descubrir cosas nuevas.' },
                { palabra: 'Luciérnagas', significado: 'Bichitos mágicos que encienden su propia luz en la oscuridad.' }
            ],
            preguntas: [
                { texto: '¿Por qué bajó la estrella Luz hacia la ventana?', opciones: ['Para escuchar el cuento que leía la niña', 'Porque perdió su zapato', 'Para apagar el sol'], correcta: 0 },
                { texto: '¿Qué le pasaba a Luz con cada palabra nueva?', opciones: ['Se quedaba dormida', 'Brillaba un poquito más', 'Se volvía invisible'], correcta: 1 },
                { texto: '¿Cómo se llamaba la estrella del cuento?', opciones: ['Nube', 'Luna', 'Luz'], correcta: 2 }
            ]
        }
    ];

    const KEY_STORAGE = 'leoNivel3Progreso';
    const TAMANOS_VALIDOS = [16, 18, 20, 22, 24, 26, 28, 30];
    const guardado = window.LeoApp.leerJSON(KEY_STORAGE, []);
    const leidos = Array.isArray(guardado) ? guardado : [];

    const estadoCuentos = document.getElementById('estado-cuentos');
    const barraN3 = document.getElementById('barra-n3');
    const vistaBiblioteca = document.getElementById('vista-biblioteca');
    const vistaLector = document.getElementById('vista-lector');
    const rejillaCuentos = document.getElementById('rejilla-cuentos');
    const lectorEmoji = document.getElementById('lector-emoji');
    const lectorTitulo = document.getElementById('lector-titulo');
    const lectorMeta = document.getElementById('lector-meta');
    const lectorTexto = document.getElementById('lector-texto');
    const listaMagicas = document.getElementById('lista-magicas');
    const contenedorPreguntas = document.getElementById('contenedor-preguntas');
    const cuentoFeedback = document.getElementById('cuento-feedback');
    const btnLeer = document.getElementById('btn-leer-cuento');
    const btnDetener = document.getElementById('btn-detener-lectura');
    const btnMarcar = document.getElementById('btn-marcar-leido');

    let filtroActual = 'todos';
    let idxCuentoActual = 0;
    let tamanoFuente = 20;
    let respuestasAcertadas = new Set();
    let lecturaToken = 0;

    function aplicarClaseTamano() {
        TAMANOS_VALIDOS.forEach(t => lectorTexto.classList.remove(`tam-${t}`));
        lectorTexto.classList.add(`tam-${tamanoFuente}`);
    }

    function guardarLeidos() {
        window.LeoApp.guardarJSON(KEY_STORAGE, leidos);
        actualizarBarra();
    }

    function actualizarBarra() {
        estadoCuentos.textContent = `📚 ${leidos.length} / ${cuentos.length} cuentos leídos`;
        barraN3.style.width = `${Math.round((leidos.length / cuentos.length) * 100)}%`;
    }

    function detenerLectura() {
        lecturaToken++;
        window.LeoApp.detenerVoz();
        document.querySelectorAll('#lector-texto p').forEach(p => p.classList.remove('leyendo'));
        btnLeer.classList.remove('oculto');
        btnDetener.classList.add('oculto');
    }

    function leerEnVozAlta() {
        if (!('speechSynthesis' in window)) return;
        detenerLectura();
        const miToken = lecturaToken;
        const parrafos = Array.from(document.querySelectorAll('#lector-texto p'));
        if (!parrafos.length) return;

        btnLeer.classList.add('oculto');
        btnDetener.classList.remove('oculto');
        const vozEs = window.LeoApp.obtenerVozEspanol();

        let idx = 0;
        function leerSiguiente() {
            if (miToken !== lecturaToken || idx >= parrafos.length) {
                if (miToken === lecturaToken) detenerLectura();
                return;
            }
            parrafos.forEach(p => p.classList.remove('leyendo'));
            parrafos[idx].classList.add('leyendo');

            const utter = new SpeechSynthesisUtterance(parrafos[idx].textContent);
            utter.lang = 'es-ES';
            utter.rate = 0.9;
            if (vozEs) utter.voice = vozEs;
            utter.onend = () => {
                if (miToken !== lecturaToken) return;
                idx++;
                leerSiguiente();
            };
            utter.onerror = () => {
                if (miToken === lecturaToken) detenerLectura();
            };
            window.speechSynthesis.speak(utter);
        }
        leerSiguiente();
    }

    function renderBiblioteca() {
        rejillaCuentos.innerHTML = '';
        const visibles = filtroActual === 'todos'
            ? cuentos
            : cuentos.filter(c => c.nivel === filtroActual);

        visibles.forEach(c => {
            const card = document.createElement('button');
            card.type = 'button';
            card.className = 'tarjeta-cuento';

            const portada = document.createElement('div');
            portada.className = 'cuento-portada';
            portada.textContent = c.emoji;

            if (leidos.includes(c.id)) {
                const badge = document.createElement('span');
                badge.className = 'insignia-leido';
                badge.textContent = '✓ Leído';
                portada.appendChild(badge);
            }

            const cuerpo = document.createElement('div');
            cuerpo.className = 'cuento-cuerpo';

            const tags = document.createElement('div');
            tags.className = 'cuento-etiquetas';
            tags.textContent = `${c.nivel} • ${c.tiempo}`;

            const h3 = document.createElement('h3');
            h3.textContent = c.titulo;

            const p = document.createElement('p');
            p.textContent = c.resumen;

            cuerpo.appendChild(tags);
            cuerpo.appendChild(h3);
            cuerpo.appendChild(p);
            card.appendChild(portada);
            card.appendChild(cuerpo);

            card.addEventListener('click', () => abrirCuento(cuentos.findIndex(item => item.id === c.id)));
            rejillaCuentos.appendChild(card);
        });
    }

    function marcarActualComoLeido(mostrarMensaje) {
        const c = cuentos[idxCuentoActual];
        if (!leidos.includes(c.id)) {
            leidos.push(c.id);
            guardarLeidos();
        }
        btnMarcar.textContent = '⭐ ¡Cuento completado!';
        btnMarcar.disabled = true;
        if (mostrarMensaje) {
            cuentoFeedback.textContent = `🎉 ¡Felicidades! Terminaste "${c.titulo}". ¡Sigue leyendo así!`;
            cuentoFeedback.className = 'mensaje-feedback fb-ok';
        }
    }

    function abrirCuento(indice) {
        detenerLectura();
        idxCuentoActual = (indice + cuentos.length) % cuentos.length;
        const c = cuentos[idxCuentoActual];
        respuestasAcertadas = new Set();

        lectorEmoji.textContent = c.emoji;
        lectorTitulo.textContent = c.titulo;
        lectorMeta.textContent = `${c.nivel} • Lectura de ${c.tiempo}`;

        lectorTexto.innerHTML = '';
        aplicarClaseTamano();
        c.parrafos.forEach(texto => {
            const p = document.createElement('p');
            p.textContent = texto;
            lectorTexto.appendChild(p);
        });

        listaMagicas.innerHTML = '';
        c.palabras.forEach(item => {
            const li = document.createElement('li');
            const strong = document.createElement('strong');
            strong.textContent = `${item.palabra}: `;
            li.appendChild(strong);
            li.appendChild(document.createTextNode(item.significado));
            listaMagicas.appendChild(li);
        });

        contenedorPreguntas.innerHTML = '';
        c.preguntas.forEach((preg, pIdx) => {
            const box = document.createElement('div');
            box.className = 'pregunta-item';
            const tituloP = document.createElement('p');
            tituloP.textContent = `${pIdx + 1}. ${preg.texto}`;
            box.appendChild(tituloP);

            const opsWrap = document.createElement('div');
            opsWrap.className = 'opciones-pregunta';

            preg.opciones.forEach((opTexto, oIdx) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'btn-respuesta';
                btn.textContent = opTexto;
                btn.addEventListener('click', () => {
                    if (respuestasAcertadas.has(pIdx)) return;
                    if (oIdx === preg.correcta) {
                        btn.classList.add('correcta');
                        respuestasAcertadas.add(pIdx);
                        opsWrap.querySelectorAll('button').forEach(b => { b.disabled = true; });
                        if (respuestasAcertadas.size === c.preguntas.length) {
                            marcarActualComoLeido(true);
                        } else {
                            cuentoFeedback.textContent = '✅ ¡Muy buena comprensión! Continúa con las demás preguntas.';
                            cuentoFeedback.className = 'mensaje-feedback fb-ok';
                        }
                    } else {
                        btn.classList.add('incorrecta');
                        btn.disabled = true;
                        cuentoFeedback.textContent = '😊 Revisa el cuento otra vez y prueba otra opción.';
                        cuentoFeedback.className = 'mensaje-feedback fb-mal';
                    }
                });
                opsWrap.appendChild(btn);
            });

            box.appendChild(opsWrap);
            contenedorPreguntas.appendChild(box);
        });

        const yaLeido = leidos.includes(c.id);
        btnMarcar.textContent = yaLeido ? '⭐ ¡Cuento completado!' : '✅ Marcar como leído';
        btnMarcar.disabled = yaLeido;
        cuentoFeedback.textContent = '';
        cuentoFeedback.className = 'mensaje-feedback';

        vistaBiblioteca.classList.add('oculto');
        vistaLector.classList.remove('oculto');
        window.LeoApp.irArribaSuave();
    }

    document.getElementById('btn-volver-biblioteca').addEventListener('click', () => {
        detenerLectura();
        vistaLector.classList.add('oculto');
        vistaBiblioteca.classList.remove('oculto');
        renderBiblioteca();
    });

    btnLeer.addEventListener('click', leerEnVozAlta);
    btnDetener.addEventListener('click', detenerLectura);

    document.getElementById('btn-letra-mas').addEventListener('click', () => {
        tamanoFuente = Math.min(30, tamanoFuente + 2);
        aplicarClaseTamano();
    });
    document.getElementById('btn-letra-menos').addEventListener('click', () => {
        tamanoFuente = Math.max(16, tamanoFuente - 2);
        aplicarClaseTamano();
    });

    document.getElementById('btn-modo-papel').addEventListener('click', function () {
        const activo = vistaLector.classList.toggle('modo-crema');
        this.textContent = activo ? '☀️ Fondo blanco' : '🌙 Papel cálido';
    });

    btnMarcar.addEventListener('click', () => marcarActualComoLeido(true));
    document.getElementById('btn-cuento-ant').addEventListener('click', () => abrirCuento(idxCuentoActual - 1));
    document.getElementById('btn-cuento-sig').addEventListener('click', () => abrirCuento(idxCuentoActual + 1));

    document.querySelectorAll('[data-nivel-cuento]').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('[data-nivel-cuento]').forEach(b => b.classList.remove('activo'));
            btn.classList.add('activo');
            filtroActual = btn.dataset.nivelCuento;
            renderBiblioteca();
        });
    });

    window.addEventListener('beforeunload', detenerLectura);

    actualizarBarra();
    renderBiblioteca();
})();
