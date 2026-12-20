(function (global) {
    'use strict';

    const VERSION = '2.0.0';

    function leerJSON(clave, valorPorDefecto) {
        try {
            const crudo = localStorage.getItem(clave);
            if (!crudo) return valorPorDefecto;
            const parsed = JSON.parse(crudo);
            return parsed !== null && parsed !== undefined ? parsed : valorPorDefecto;
        } catch (e) {
            return valorPorDefecto;
        }
    }

    function guardarJSON(clave, valor) {
        try {
            localStorage.setItem(clave, JSON.stringify(valor));
            return true;
        } catch (e) {
            return false;
        }
    }

    function eliminarClave(clave) {
        try {
            localStorage.removeItem(clave);
        } catch (e) {
            // Entorno sin almacenamiento disponible
        }
    }

    function obtenerVozEspanol() {
        if (!('speechSynthesis' in window)) return null;
        const voces = window.speechSynthesis.getVoices();
        return voces.find(v => v.lang === 'es-CO')
            || voces.find(v => v.lang.startsWith('es-'))
            || voces.find(v => v.lang === 'es')
            || null;
    }

    function detenerVoz() {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
        }
    }

    function hablarTexto(texto, rate) {
        if (!('speechSynthesis' in window)) return;
        detenerVoz();
        const mensaje = new SpeechSynthesisUtterance(texto);
        mensaje.lang = 'es-ES';
        mensaje.rate = typeof rate === 'number' ? rate : 0.88;
        const vozEs = obtenerVozEspanol();
        if (vozEs) mensaje.voice = vozEs;
        window.speechSynthesis.speak(mensaje);
    }

    function mezclarArreglo(lista) {
        const copia = [...lista];
        for (let i = copia.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copia[i], copia[j]] = [copia[j], copia[i]];
        }
        return copia;
    }

    function irArribaSuave() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function iniciarScrollSuave() {
        document.querySelectorAll('a[href^="#"]').forEach(function (enlace) {
            enlace.addEventListener('click', function (evento) {
                const href = enlace.getAttribute('href');
                if (!href || href === '#') return;
                const destino = document.querySelector(href);
                if (!destino) return;
                evento.preventDefault();
                destino.scrollIntoView({ behavior: 'smooth' });
                try {
                    history.pushState(null, '', href);
                } catch (e) {
                    // Compatible con file://
                }
            });
        });
    }

    function iniciarMenuResponsivo() {
        const menuToggle = document.getElementById('menu-toggle');
        const navegacion = document.getElementById('navegacion');
        if (!menuToggle || !navegacion) return;

        function cerrarMenu() {
            navegacion.classList.remove('activo');
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.textContent = '☰';
        }

        menuToggle.addEventListener('click', function () {
            const abierto = navegacion.classList.toggle('activo');
            menuToggle.setAttribute('aria-expanded', String(abierto));
            menuToggle.textContent = abierto ? '✕' : '☰';
        });

        navegacion.querySelectorAll('a').forEach(function (enlace) {
            enlace.addEventListener('click', function () {
                if (navegacion.classList.contains('activo')) cerrarMenu();
            });
        });

        window.addEventListener('resize', function () {
            if (window.innerWidth > 900 && navegacion.classList.contains('activo')) {
                cerrarMenu();
            }
        });
    }

    function mostrarVersion() {
        const el = document.getElementById('app-version');
        if (el) el.textContent = `• v${VERSION}`;
    }

    global.LeoApp = {
        VERSION,
        leerJSON,
        guardarJSON,
        eliminarClave,
        obtenerVozEspanol,
        detenerVoz,
        hablarTexto,
        mezclarArreglo,
        irArribaSuave
    };

    window.addEventListener('beforeunload', detenerVoz);
    iniciarScrollSuave();
    iniciarMenuResponsivo();
    mostrarVersion();
})(window);
