// Archivo: registro.js
// Proyecto: Tienda de Libros
// Para qué sirve: Valida los datos del registro de un usuario nuevo y guarda su cuenta para que pueda iniciar sesión después.
// Integrantes: Merari Martinez -
const formularioRegistro = document.getElementById("registroForm");
formularioRegistro.addEventListener("submit", function(event) {
    event.preventDefault();
    const nombre = document.getElementById("nombre").value.trim();
    const apellidoP = document.getElementById("apellidoP").value.trim();
    const apellidoM = document.getElementById("apellidoM").value.trim();
    const control = document.getElementById("control").value.trim();
    const semestre = document.getElementById("semestre").value;
    const turno = document.getElementById("turno").value;
    const especialidad = document.getElementById("Especialidad").value;
    const password = document.getElementById("password").value;
    const confirmar = document.getElementById("confirmar").value;

    if (!semestre || !turno || !especialidad) {
        alert("Selecciona tu semestre, turno y especialidad.");
        return;
    }

    // Validar contraseñas
    if (password !== confirmar) {
        alert("Las contraseñas no coinciden.");
        return;
    }
    if (password.length < 8) {
        alert("La contraseña debe tener al menos 8 caracteres.");
        return;
        }
     // Obtener usuarios existentes
    const usuarios = JSON.parse(
        localStorage.getItem("usuarios") || "[]"
    );
    // Verificar duplicados
    const existe = usuarios.some(usuario =>
        usuario.control === control
    );
    if (existe) {
        alert("El número de control ya está registrado.");
        return;
    }
    // Crear nuevo usuario
    const nuevoUsuario = {
        nombre: nombre,
        apellidoP: apellidoP,
        apellidoM: apellidoM,
        control: control,
        semestre: semestre,
        turno: turno,
        especialidad: especialidad,
        password: password
    };
    usuarios.push(nuevoUsuario);
    // Guardar en localStorage
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    alert("¡Registro exitoso!");
    window.location.href = "login.html";
});