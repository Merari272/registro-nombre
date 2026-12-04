// Archivo: login.js
// Proyecto: Tienda de Libros
// Para qué sirve: Revisa que el correo y la contraseña sean correctos para iniciar sesión y permite el acceso a la tienda.
// Integrantes: Merari Martinez -
const formulario = document.getElementById("loginForm");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();
    const control = document.getElementById("control").value.trim();
    const password = document.getElementById("password").value;
    const usuarios = JSON.parse(
        localStorage.getItem("usuarios") || "[]"
    );
    const usuarioEncontrado = usuarios.find(usuario =>
        usuario.control === control &&
        usuario.password === password
    );
    if (usuarioEncontrado) {
        alert("¡Bienvenido, " + usuarioEncontrado.nombre + "!");
        sessionStorage.setItem(
            "usuarioActual",
            usuarioEncontrado.control
        );
        window.location.href = "inicio.html";
    } else {
        alert("Número de control o contraseña incorrectos.");
    }
});