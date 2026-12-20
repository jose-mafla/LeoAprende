(function () {
    'use strict';

    const KEY_USUARIOS = 'usuariosLeo';
    const KEY_ACTIVO = 'usuarioActivo';

    function obtenerUsuarios() {
        const lista = window.LeoApp.leerJSON(KEY_USUARIOS, []);
        return Array.isArray(lista) ? lista : [];
    }

    function obtenerSesionActiva() {
        return window.LeoApp.leerJSON(KEY_ACTIVO, null);
    }

    // 1. REGISTRO (registro.html)
    const formRegistro = document.getElementById('form-registro');
    const mensajeRegistro = document.getElementById('mensaje-registro');

    if (formRegistro && mensajeRegistro) {
        formRegistro.addEventListener('submit', function (evento) {
            evento.preventDefault();

            const acudiente = document.getElementById('acudiente').value.trim();
            const peque = document.getElementById('peque').value.trim();
            const nivel = document.getElementById('nivel').value;
            const correo = document.getElementById('correo').value.trim().toLowerCase();
            const clave = document.getElementById('clave').value;

            const usuarios = obtenerUsuarios();
            const yaExiste = usuarios.some(u => u.correo === correo);

            if (yaExiste) {
                mensajeRegistro.textContent = '⚠️ Este correo ya está registrado. Intenta iniciar sesión.';
                mensajeRegistro.className = 'mensaje-registro mensaje-error';
                return;
            }

            const nuevoUsuario = { acudiente, peque, nivel, correo, clave };
            usuarios.push(nuevoUsuario);
            window.LeoApp.guardarJSON(KEY_USUARIOS, usuarios);
            window.LeoApp.guardarJSON(KEY_ACTIVO, nuevoUsuario);

            mensajeRegistro.textContent = `✅ ¡Usuario registrado correctamente! Bienvenido/a ${peque}. Redirigiendo...`;
            mensajeRegistro.className = 'mensaje-registro mensaje-exito';
            formRegistro.reset();

            setTimeout(function () {
                window.location.href = 'index.html';
            }, 1500);
        });
    }

    // 2. INICIAR SESIÓN (login.html)
    const formLogin = document.getElementById('form-login');
    const mensajeLogin = document.getElementById('mensaje-login');

    if (formLogin && mensajeLogin) {
        formLogin.addEventListener('submit', function (evento) {
            evento.preventDefault();

            const correo = document.getElementById('login-correo').value.trim().toLowerCase();
            const clave = document.getElementById('login-clave').value;

            const usuarios = obtenerUsuarios();
            const usuarioEncontrado = usuarios.find(u => u.correo === correo && u.clave === clave);

            if (!usuarioEncontrado) {
                mensajeLogin.textContent = '⚠️ Correo o contraseña incorrectos, o el usuario no está registrado.';
                mensajeLogin.className = 'mensaje-registro mensaje-error';
                return;
            }

            window.LeoApp.guardarJSON(KEY_ACTIVO, usuarioEncontrado);
            mensajeLogin.textContent = `✅ ¡Hola, ${usuarioEncontrado.peque}! Iniciando sesión...`;
            mensajeLogin.className = 'mensaje-registro mensaje-exito';

            setTimeout(function () {
                window.location.href = 'index.html';
            }, 1200);
        });
    }

    // 3. ESTADO DE SESIÓN EN HEADER (index.html y niveles)
    const enlaceSesion = document.getElementById('enlace-sesion');
    const saludoUsuario = document.getElementById('saludo-usuario');
    const botonRegistro = document.getElementById('boton-registro');

    if (enlaceSesion) {
        const usuarioActivo = obtenerSesionActiva();

        if (usuarioActivo) {
            enlaceSesion.textContent = 'Cerrar Sesión';
            enlaceSesion.href = '#';

            enlaceSesion.addEventListener('click', function (evento) {
                evento.preventDefault();
                window.LeoApp.eliminarClave(KEY_ACTIVO);
                window.location.reload();
            });

            if (saludoUsuario) {
                saludoUsuario.textContent = `¡Hola, ${usuarioActivo.peque}! 🦁`;
                saludoUsuario.classList.remove('oculto');
            }

            if (botonRegistro) {
                botonRegistro.classList.add('oculto');
            }
        } else {
            if (saludoUsuario) saludoUsuario.classList.add('oculto');
            if (botonRegistro) botonRegistro.classList.remove('oculto');
        }
    }
})();
