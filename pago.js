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
    alert("Your cart is empty.");
    return;
  }

  document.getElementById("tituloPago").textContent = "Choose a payment method";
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
      efectivo: "Cash",
      transferencia: "Bank transfer",
      tarjeta: "Card"
    };
    const instrucciones = {
      efectivo: "Pay in cash when picking up your order. Leave us a phone number to arrange delivery.",
      transferencia: "Enter the account holder name and the folio or reference. Do not write bank passwords or codes.",
      tarjeta: "Enter your card details. The bookstore must verify the payment."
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
    efectivo: "Cash",
    transferencia: "Bank transfer",
    tarjeta: "Card"
  };
  const estadosPago = {
    efectivo: "Payment pending when picking up the books.",
    transferencia: "Transfer pending review by the bookstore.",
    tarjeta: "Card payment was not processed on this site; the bookstore must confirm it."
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
  document.getElementById("fechaTicket").textContent = new Date().toLocaleString("en-US");
  document.getElementById("metodoTicket").textContent = nombresMetodos[metodo];
  document.getElementById("detalleClienteTicket").textContent = datosCliente[metodo];
  document.getElementById("datosClienteTicket").hidden = !datosCliente[metodo];
  document.getElementById("totalTicket").textContent = `$${total}`;
  document.getElementById("estadoPagoTicket").textContent = estadosPago[metodo];
  document.getElementById("tituloPago").textContent = "Order receipt";
  opcionesPago.hidden = true;
  detallePago.hidden = true;
  ticketCompra.hidden = false;
}

formularioPago.addEventListener("submit", event => {
  event.preventDefault();
  if (metodoPagoSeleccionado === "tarjeta") {
    const numeroTarjeta = document.getElementById("numTarjeta").value.replace(/\s/g, "");
    if (numeroTarjeta.length !== 16) {
      alert("Enter a 16-digit card number.");
      return;
    }
  }

  const carrito = obtenerCarrito();
  if (carrito.length === 0) {
    alert("Your cart is empty.");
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
