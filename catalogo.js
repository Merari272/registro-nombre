const datosAlumno = document.getElementById("datosAlumno");
const formularioPerfil = document.getElementById("formularioCompletarPerfil");
const controlAlumno = sessionStorage.getItem("usuarioActual");
let semestreActual = "1";
let usuariosGuardados;
let alumnoActual;

try {
  usuariosGuardados = JSON.parse(localStorage.getItem("usuarios") || "[]");
} catch {
  datosAlumno.textContent = "Student data could not be loaded.";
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
        alert("Data could not be saved. Please try again.");
        return;
      }

      semestreActual = alumnoActual.semestre;
      formularioPerfil.hidden = true;
      mostrarDatosAlumno();
      filtrarLibros();
    });
  } else {
    datosAlumno.textContent = "Student data not found.";
  }
} else if (!datosAlumno.textContent) {
  datosAlumno.textContent = "Student data not found.";
}

function mostrarDatosAlumno() {
  datosAlumno.replaceChildren();
  const nombreCompleto = [
    alumnoActual.nombre,
    alumnoActual.apellidoP,
    alumnoActual.apellidoM
  ].filter(Boolean).join(" ");
  const especialidades = {
    "1": "Programming",
    "2": "Sales",
    "3": "Food and beverages",
    "4": "Robotics"
  };
  const semestreRegistrado = String(alumnoActual.semestre || "");
  const datos = [
    ["Name", nombreCompleto || "Not available"],
    ["Semester", semestreRegistrado ? `${semestreRegistrado}°` : "Not registered"],
    ["Specialty", especialidades[alumnoActual.especialidad] || alumnoActual.especialidad || "Not registered"]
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
  mensaje.textContent = "There are no books added for this semester yet.";
  mensaje.hidden = hayLibros;
}

filtrarLibros();

filtrarLibros();
