// Archivo: pago.js
// Proyecto: Tienda de Libros
// Para qué sirve: Controla el proceso de pago. Calcula el total final, valida los datos de pago y confirma la compra.
// Integrantes: Merari Martinez -
const modalPago = document.getElementById("modalPago");
const opcionesPago = document.getElementById("opcionesPago");
const detallePago = document.getElementById("detallePago");
const formularioPago = document.getElementById("formularioPago");
const ticketCompra = document.getElementById("ticketCompra");
let metodoPagoSeleccionado = "";

function limpiarFormularioPago() {
  formularioPago.reset();
  formularioPago.hidden = true;
  document.querySelectorAll(".campos-pago").forEach(campos => {
    campos.hidden = true;
    campos.disabled = true;
  });
  metodoPagoSeleccionado = "";
}

document.getElementById("comprarCarrito").addEventListener("click", () => {
  if (obtenerCarrito().length === 0) {
    alert("Tu carrito está vacío.");
    return;
  }

  document.getElementById("tituloPago").textContent = "Elige un método de pago";
  document.getElementById("totalPagar").textContent =
    document.getElementById("total").textContent;
  limpiarFormularioPago();
  ticketCompra.hidden = true;
  opcionesPago.hidden = false;
  detallePago.hidden = true;
  modalPago.hidden = false;
});

function cerrarModalPago() {
  modalPago.hidden = true;
  ticketCompra.hidden = true;
  limpiarFormularioPago();
  opcionesPago.hidden = false;
  detallePago.hidden = true;
}

document.getElementById("cerrarModal").addEventListener("click", cerrarModalPago);
document.getElementById("cerrarTicket").addEventListener("click", cerrarModalPago);

document.querySelectorAll(".metodo-pago").forEach(boton => {
  boton.addEventListener("click", () => {
    const metodo = boton.dataset.metodo;
    const nombres = {
      efectivo: "Efectivo",
      transferencia: "Transferencia",
      tarjeta: "Tarjeta"
    };
    const instrucciones = {
      efectivo: "Paga en efectivo al recoger tu pedido. Déjanos un teléfono para coordinar la entrega.",
      transferencia: "Ingresa el nombre del titular y el folio o referencia. No escribas claves ni contraseñas bancarias.",
      tarjeta: "Ingresa los datos de tu tarjeta. La librería debe verificar el pago."
    };

    metodoPagoSeleccionado = metodo;
    opcionesPago.hidden = true;
    detallePago.hidden = false;
    document.getElementById("tituloMetodo").textContent = nombres[metodo];
    document.getElementById("instruccionesPago").textContent = instrucciones[metodo];
    formularioPago.hidden = false;

    const camposActivos = `campos${metodo.charAt(0).toUpperCase()}${metodo.slice(1)}`;
    document.querySelectorAll(".campos-pago").forEach(campos => {
      const seleccionado = campos.id === camposActivos;
      campos.hidden = !seleccionado;
      campos.disabled = !seleccionado;
    });
  });
});

document.getElementById("volverMetodos").addEventListener("click", () => {
  limpiarFormularioPago();
  opcionesPago.hidden = false;
  detallePago.hidden = true;
});

function mostrarTicket(carrito, metodo) {
  const nombresMetodos = {
    efectivo: "Efectivo",
    transferencia: "Transferencia",
    tarjeta: "Tarjeta"
  };
  const estadosPago = {
    efectivo: "Pago pendiente al recoger los libros.",
    transferencia: "Transferencia pendiente de revisión por la librería.",
    tarjeta: "El pago con tarjeta no se procesó en este sitio; la librería debe confirmarlo."
  };
  const datosCliente = {
    efectivo: [
      document.getElementById("nombreEfectivo").value.trim(),
      document.getElementById("telefonoEfectivo").value.trim()
    ].filter(Boolean).join(" - "),
    transferencia: [
      document.getElementById("titularTransferencia").value.trim(),
      document.getElementById("referenciaTransferencia").value.trim()
    ].filter(Boolean).join(" - "),
    tarjeta: document.getElementById("nombreTarjeta").value.trim()
  };
  const folio = `LIB-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  const total = carrito.reduce(
    (suma, producto) => suma + Number(producto.precio) * Number(producto.cantidad),
    0
  );
  const listaLibros = document.getElementById("librosTicket");
  listaLibros.replaceChildren();

  carrito.forEach(producto => {
    const libro = document.createElement("li");
    const subtotal = Number(producto.precio) * Number(producto.cantidad);
    libro.textContent = `${producto.nombre} x${producto.cantidad} - $${subtotal}`;
    listaLibros.appendChild(libro);
  });

  document.getElementById("folioTicket").textContent = folio;
  document.getElementById("fechaTicket").textContent = new Date().toLocaleString("es-MX");
  document.getElementById("metodoTicket").textContent = nombresMetodos[metodo];
  document.getElementById("detalleClienteTicket").textContent = datosCliente[metodo];
  document.getElementById("datosClienteTicket").hidden = !datosCliente[metodo];
  document.getElementById("totalTicket").textContent = `$${total}`;
  document.getElementById("estadoPagoTicket").textContent = estadosPago[metodo];
  document.getElementById("tituloPago").textContent = "Comprobante de pedido";
  opcionesPago.hidden = true;
  detallePago.hidden = true;
  ticketCompra.hidden = false;
}

formularioPago.addEventListener("submit", event => {
  event.preventDefault();
  if (metodoPagoSeleccionado === "tarjeta") {
    const numeroTarjeta = document.getElementById("numTarjeta").value.replace(/\s/g, "");
    if (numeroTarjeta.length !== 16) {
      alert("Ingresa un número de tarjeta de 16 dígitos.");
      return;
    }
  }

  const carrito = obtenerCarrito();
  if (carrito.length === 0) {
    alert("Tu carrito está vacío.");
    cerrarModalPago();
    return;
  }

  mostrarTicket(carrito, metodoPagoSeleccionado);
  localStorage.removeItem("carrito");
  limpiarFormularioPago();
  mostrarCarrito();
});

modalPago.addEventListener("click", event => {
  if (event.target === modalPago) {
    cerrarModalPago();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !modalPago.hidden) {
    cerrarModalPago();
  }
});
