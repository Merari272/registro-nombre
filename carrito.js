// Archivo: carrito.js
// Proyecto: Tienda de Libros
// Para qué sirve: Controla el carrito de compras. Agrega libros, los elimina, calcula el total y guarda lo que el usuario eligió.
// Integrantes: Merari Martinez -
function obtenerCarrito() {
  try {
    const carrito = JSON.parse(localStorage.getItem("carrito") || "[]");
    return Array.isArray(carrito) ? carrito : [];
  } catch {
    return [];
  }
}

function agregarAlCarrito(id, nombre, precio) {
  const carrito = obtenerCarrito();
  const producto = carrito.find(item => item.id === id);

  if (producto) {
    producto.cantidad++;
    const boton = [...document.querySelectorAll(".agregar")]
      .find(elemento => elemento.dataset.id === id);
    if (boton) {
      producto.imagen = boton.dataset.imagen;
    }
  } else {
    const boton = [...document.querySelectorAll(".agregar")]
      .find(elemento => elemento.dataset.id === id);
    carrito.push({
      id,
      nombre,
      precio,
      cantidad: 1,
      imagen: boton ? boton.dataset.imagen : ""
    });
  }

  localStorage.setItem("carrito", JSON.stringify(carrito));
  mostrarCarrito();
}

function mostrarCarrito() {
  const carrito = obtenerCarrito();
  const lista = document.getElementById("listaCarrito");
  const totalElemento = document.getElementById("total");
  let total = 0;

  lista.replaceChildren();

  carrito.forEach(producto => {
    const linea = document.createElement("div");
    linea.className = "item-carrito";
    if (producto.imagen) {
      const imagen = document.createElement("img");
      imagen.src = producto.imagen;
      imagen.alt = producto.nombre;
      linea.appendChild(imagen);
    }
    const detalle = document.createElement("p");
    const subtotal = producto.precio * producto.cantidad;
    detalle.textContent = `${producto.nombre} x${producto.cantidad} = $${subtotal}`;
    detalle.className = "detalle-carrito";
    linea.appendChild(detalle);

    const eliminar = document.createElement("button");
    eliminar.type = "button";
    eliminar.className = "boton-eliminar";
    eliminar.textContent = "Eliminar";
    eliminar.addEventListener("click", () => {
      const carritoActualizado = obtenerCarrito()
        .filter(item => item.id !== producto.id);
      localStorage.setItem("carrito", JSON.stringify(carritoActualizado));
      mostrarCarrito();
    });
    linea.appendChild(eliminar);
    lista.appendChild(linea);
    total += subtotal;
  });

  totalElemento.textContent = `Total: $${total}`;
}

document.querySelectorAll(".agregar").forEach(boton => {
  boton.addEventListener("click", () => {
    agregarAlCarrito(
      boton.dataset.id,
      boton.dataset.nombre,
      Number(boton.dataset.precio)
    );
  });
});

document.getElementById("vaciarCarrito").addEventListener("click", () => {
  localStorage.removeItem("carrito");
  mostrarCarrito();
});

mostrarCarrito();