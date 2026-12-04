const formulario = document.getElementById("registroForm");

formulario.addEventListener("submit", function(event) {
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

    if (password !== confirmar) {
        alert("Passwords do not match.");
        return;
    }

    const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");

    const usuarioExiste = usuarios.find(usuario => usuario.control === control);
    if (usuarioExiste) {
        alert("This control number is already registered.");
        return;
    }

    usuarios.push({
        nombre,
        apellidoP,
        apellidoM,
        control,
        semestre,
        turno,
        especialidad,
        password
    });

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    alert("Account created successfully. Now you can log in.");
    window.location.href = "login.html";
});
