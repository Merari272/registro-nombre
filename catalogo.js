// Archivo: catalogo.js
// Proyecto: Tienda de Libros
// Para qué sirve: Muestra el catálogo de libros disponibles, con su título, autor, precio e imagen para que el usuario pueda elegir.
// Integrantes: Merari Martinez -
const datosAlumno = document.getElementById("datosAlumno");
const formularioPerfil = document.getElementById("formularioCompletarPerfil");
const controlAlumno = sessionStorage.getItem("usuarioActual");
let semestreActual = "1";
let usuariosGuardados;
let alumnoActual;

try {
  usuariosGuardados = JSON.parse(localStorage.getItem("usuarios") || "[]");
} catch {
  datosAlumno.textContent = "No se pudieron cargar los datos del alumno.";
}

if (Array.isArray(usuariosGuardados)) {
  alumnoActual = usuariosGuardados.find(usuario => usuario.control === controlAlumno);
  if (alumnoActual) {
    const semestreRegistrado = String(alumnoActual.semestre || "");
    if (["1", "2", "3"].includes(semestreRegistrado)) {
      semestreActual = semestreRegistrado;
    }

    document.getElementById("perfilSemestre").value = alumnoActual.semestre || "";
    document.getElementById("perfilEspecialidad").value = alumnoActual.especialidad || "";
    formularioPerfil.hidden = Boolean(
      alumnoActual.semestre && alumnoActual.especialidad
    );
    mostrarDatosAlumno();

    formularioPerfil.addEventListener("submit", evento => {
      evento.preventDefault();
      alumnoActual.semestre = document.getElementById("perfilSemestre").value;
      alumnoActual.especialidad = document.getElementById("perfilEspecialidad").value;

      try {
        localStorage.setItem("usuarios", JSON.stringify(usuariosGuardados));
      } catch {
        alert("No se pudieron guardar los datos. Inténtalo de nuevo.");
        return;
      }

      semestreActual = alumnoActual.semestre;
      formularioPerfil.hidden = true;
      mostrarDatosAlumno();
      filtrarLibros();
    });
  } else {
    datosAlumno.textContent = "No se encontraron los datos del alumno.";
  }
} else if (!datosAlumno.textContent) {
  datosAlumno.textContent = "No se encontraron los datos del alumno.";
}

function mostrarDatosAlumno() {
  datosAlumno.replaceChildren();
  const nombreCompleto = [
    alumnoActual.nombre,
    alumnoActual.apellidoP,
    alumnoActual.apellidoM
  ].filter(Boolean).join(" ");
  const especialidades = {
    "1": "Programación",
    "2": "Ventas",
    "3": "Alimentos y bebidas",
    "4": "Robótica"
  };
  const semestreRegistrado = String(alumnoActual.semestre || "");
  const datos = [
    ["Nombre", nombreCompleto || "No disponible"],
    ["Semestre", semestreRegistrado ? `${semestreRegistrado}°` : "No registrado"],
    ["Especialidad", especialidades[alumnoActual.especialidad] || alumnoActual.especialidad || "No registrada"]
  ];

  datos.forEach(([etiqueta, valor]) => {
    const linea = document.createElement("p");
    const nombreDato = document.createElement("strong");
    nombreDato.textContent = `${etiqueta}: `;
    linea.append(nombreDato, document.createTextNode(valor));
    datosAlumno.appendChild(linea);
  });
}

function filtrarLibros() {
  let hayLibros = false;

  document.querySelectorAll(".producto").forEach(libro => {
    const perteneceAlSemestre = libro.dataset.semestre.split(",").includes(semestreActual);
    libro.hidden = !perteneceAlSemestre;
    hayLibros = hayLibros || perteneceAlSemestre;
  });

  const mensaje = document.getElementById("mensajeSemestre");
  mensaje.textContent = "Todavía no hay libros agregados para este semestre.";
  mensaje.hidden = hayLibros;
}

filtrarLibros();
