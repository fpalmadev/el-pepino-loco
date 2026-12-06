
// Monto mínimo requerido para pedidos con envío a domicilio.
const MONTO_MINIMO_ENVIO = 50000;

// Costo fijo del envío a domicilio.
const COSTO_ENVIO = 3500;

// Número del local WhatsApp.
const NUMERO_WHATSAPP = "5492996355279";

// Feriados cargados manualmente.
// Se pueden ampliar según el año correspondiente.
const feriados = [
    "2026-01-01",
    "2026-03-24",
    "2026-04-02",
    "2026-05-01",
    "2026-05-25",
    "2026-06-20",
    "2026-07-09",
    "2026-12-25"
];

// Elementos principales del formulario.
const formularioPedido = document.querySelector("#formulario_pedido");

const nombre = document.querySelector("#nombre");
const telefono = document.querySelector("#telefono");
const modalidad = document.querySelector("#modalidad");
const direccion = document.querySelector("#direccion");
const campoDireccion = direccion !== null ? direccion.parentElement : null;
const fecha = document.querySelector("#fecha");
const fechasDisponibles = document.querySelector("#fechas_disponibles");
const horario = document.querySelector("#horario");
const pago = document.querySelector("#pago");
const observaciones = document.querySelector("#observaciones");
const aceptaCondiciones = document.querySelector("#acepta_condiciones");


// Elemento que muestra mensaje al usuario.
const mensajeFormulario = document.querySelector("#mensaje_formulario");

// Elementos del resumen del pedido.
const contenedorResumenPedido = document.querySelector("#contenedor_resumen_pedido");
const subtotalResumenPedido = document.querySelector("#subtotal_resumen_pedido");
const envioResumenPedido = document.querySelector("#envio_resumen_pedido");
const totalResumenPedido = document.querySelector("#total_resumen_pedido");
// Caja blanca que contiene el resumen del pedido.
const cajaResumenPedido = document.querySelector(".caja_resumen_pedido");

// Elementos donde se muestran errores por campo.
const errorNombre = document.querySelector("#error_nombre");
const errorTelefono = document.querySelector("#error_telefono");
const errorModalidad = document.querySelector("#error_modalidad");
const errorDireccion = document.querySelector("#error_direccion");
const errorFecha = document.querySelector("#error_fecha");
const errorHorario = document.querySelector("#error_horario");
const errorPago = document.querySelector("#error_pago");
const errorCondiciones = document.querySelector("#error_condiciones");

// Lista de campos obligatorios comunes del formulario.
const camposObligatorios = [
    {
        input: nombre,
        error: errorNombre,
        mensaje: "Debés ingresar nombre y apellido."
    },
    {
        input: telefono,
        error: errorTelefono,
        mensaje: "Debés ingresar un teléfono."
    },
    {
        input: modalidad,
        error: errorModalidad,
        mensaje: "Debés seleccionar una modalidad de entrega."
    },
    {
        input: fecha,
        error: errorFecha,
        mensaje: "Debés seleccionar una fecha."
    },
    {
        input: horario,
        error: errorHorario,
        mensaje: "Debés seleccionar un horario."
    },
    {
        input: pago,
        error: errorPago,
        mensaje: "Debés seleccionar un medio de pago."
    }
];

// Si existe el formulario, se escucha el evento submit.
if (formularioPedido !== null) {
    formularioPedido.addEventListener("submit", validarPedido);
}

// Si existe el resumen del pedido, lo mostramos al cargar la página.
if (contenedorResumenPedido !== null) {
    mostrarResumenPedido();
}

// Al cargar la página, se define si la dirección debe verse o no.
if (campoDireccion !== null) {
    actualizarCampoDireccion();
}

// Cuando cambia la modalidad, se actualiza dirección y resumen.
if (modalidad !== null) {
    modalidad.addEventListener("change", manejarCambioModalidad);
}

// Configura el calendario con un rango de fechas permitido.
if (fecha !== null) {
    configurarCalendarioFechasPermitidas();
}

// Ajusta la altura del resumen al cargar la página.
if (formularioPedido !== null && cajaResumenPedido !== null) {
    ajustarAlturaResumenPedido();
    window.addEventListener("resize", ajustarAlturaResumenPedido);
}

/*
    Ajusta la altura del resumen del pedido
    para que coincida con la altura real del formulario.
*/
function ajustarAlturaResumenPedido() {

    if (formularioPedido !== null && cajaResumenPedido !== null) {

        const alturaFormulario = formularioPedido.offsetHeight;

        cajaResumenPedido.style.height = alturaFormulario + "px";

    }

}

/*
    Valida todos los datos antes de enviar el pedido.
    Validaciones separadas en funciones más chicas.    
*/
function validarPedido(event) {

    event.preventDefault();

    limpiarMensajes();

    const camposValidos = validarCamposObligatorios();
    const carritoValido = validarCarritoConProductos();
    const direccionValida = validarDireccionEnvio();
    const montoValido = validarMontoMinimoEnvio();
    const fechaValida = validarFechaPedido();
    const condicionesValidas = validarAceptaCondiciones();

    ajustarAlturaResumenPedido();

    const formularioValido = camposValidos &&
                             carritoValido &&
                             direccionValida &&
                             montoValido &&
                             fechaValida &&
                             condicionesValidas;

    if (formularioValido) {
        enviarPedidoPorWhatsApp();
    }
}

/*
    Valida los campos obligatorios comunes.

    Recorre el array camposObligatorios.
    Si un campo está vacío, muestra su mensaje de error
    y marca el formulario como inválido.
*/
function validarCamposObligatorios() {

    let camposValidos = true;

    camposObligatorios.forEach(campo => {

        if (campoVacio(campo.input.value)) {
            campo.error.textContent = campo.mensaje;
            marcarCampoInvalido(campo.input);
            camposValidos = false;
        }

    });

    return camposValidos;
}

/*
    Valida que el carrito tenga productos.
*/
function validarCarritoConProductos() {

    let carritoValido = true;

    if (carrito.length === 0) {
        mensajeFormulario.textContent = "No podés enviar un pedido con el carrito vacío.";
        carritoValido = false;
    }

    return carritoValido;
}

/*
    Valida la dirección solo cuando la modalidad es envío.
*/
function validarDireccionEnvio() {

    let direccionValida = true;

    if (modalidad.value === "envio" && campoVacio(direccion.value)) {
        errorDireccion.textContent = "Para envío a domicilio debés ingresar una dirección.";
        marcarCampoInvalido(direccion);
        direccionValida = false;
    }

    return direccionValida;
}

/*
    Maneja los cambios en la modalidad de entrega.

    Si el usuario elige envío, muestra el campo dirección.
    Si elige retiro o no eligió nada, oculta y limpia la dirección.
    También actualiza el resumen del pedido.
*/
function manejarCambioModalidad() {

    actualizarCampoDireccion();
    mostrarResumenPedido();
}

/*
    Muestra u oculta el campo dirección según la modalidad.

    La dirección solo se pide cuando la modalidad
    es envío a domicilio.
*/
function actualizarCampoDireccion() {

    if (campoDireccion === null) {
        return;
    }

    if (modalidad.value === "envio") {

        campoDireccion.classList.remove("oculto");

    } else {

        direccion.value = "";
        errorDireccion.textContent = "";
        limpiarCampoInvalido(direccion);
        campoDireccion.classList.add("oculto");

    }

}

/*
    Valida el monto mínimo solo cuando la modalidad es envío.
*/
function validarMontoMinimoEnvio() {

    let montoValido = true;

    if (carrito.length > 0 &&
        modalidad.value === "envio" &&
        calcularTotalCarrito() < MONTO_MINIMO_ENVIO) {

        mensajeFormulario.textContent = "Para envío a domicilio el pedido mínimo es de $" + MONTO_MINIMO_ENVIO + ".";
        montoValido = false;
    }

    return montoValido;
}

/*
    Verifica si un campo está vacío.
*/
function campoVacio(valor) {

    return valor.trim() === "";
}

/*
    Marca visualmente un campo con error.
*/
function marcarCampoInvalido(campo) {

    campo.classList.add("campo_invalido");

}

/*
    Limpia la marca visual de error de un campo.
*/
function limpiarCampoInvalido(campo) {

    campo.classList.remove("campo_invalido");

}

/*
    Limpia todos los mensajes de error del formulario.
*/
function limpiarMensajes() {

    mensajeFormulario.textContent = "";

    errorNombre.textContent = "";
    errorTelefono.textContent = "";
    errorModalidad.textContent = "";
    errorDireccion.textContent = "";
    errorFecha.textContent = "";
    errorHorario.textContent = "";
    errorPago.textContent = "";
    errorCondiciones.textContent = "";

    limpiarCampoInvalido(nombre);
    limpiarCampoInvalido(telefono);
    limpiarCampoInvalido(modalidad);
    limpiarCampoInvalido(direccion);
    limpiarCampoInvalido(fecha);
    limpiarCampoInvalido(horario);
    limpiarCampoInvalido(pago);
    limpiarCampoInvalido(aceptaCondiciones);

}

/*
    Verifica si una fecha es día hábil.

    - Lunes a sábado son hábiles.
    - Domingo no es hábil.
    - Los feriados cargados en el array tampoco son hábiles.
*/
function esDiaHabil(fechaEvaluada) {

    const diaSemana = fechaEvaluada.getDay();

    const anio = fechaEvaluada.getFullYear();
    const mes = String(fechaEvaluada.getMonth() + 1).padStart(2, "0");
    const dia = String(fechaEvaluada.getDate()).padStart(2, "0");

    const fechaFormateada = anio + "-" + mes + "-" + dia;

    let diaHabil = true;

    if (diaSemana === 0) {
        diaHabil = false;
    }

    if (feriados.includes(fechaFormateada)) {
        diaHabil = false;
    }

    return diaHabil;
}

/*
    Genera los próximos 5 días hábiles.

    Empieza a contar desde mañana.
    No incluye domingos ni feriados.
*/
function obtenerProximosDiasHabiles() {

    const diasHabiles = [];

    const fechaActual = new Date();
    fechaActual.setHours(0, 0, 0, 0);

    const fechaEvaluada = new Date(fechaActual);
    fechaEvaluada.setDate(fechaEvaluada.getDate() + 1);

    while (diasHabiles.length < 5) {

        if (esDiaHabil(fechaEvaluada)) {

            const anio = fechaEvaluada.getFullYear();
            const mes = String(fechaEvaluada.getMonth() + 1).padStart(2, "0");
            const dia = String(fechaEvaluada.getDate()).padStart(2, "0");

            const fechaFormateada = anio + "-" + mes + "-" + dia;

            diasHabiles.push(fechaFormateada);

        }

        fechaEvaluada.setDate(fechaEvaluada.getDate() + 1);

    }

    return diasHabiles;
}

/*
    Verifica si la fecha ingresada pertenece
    a los próximos 5 días hábiles permitidos.
*/
function fechaPermitida(fechaIngresada) {

    const diasPermitidos = obtenerProximosDiasHabiles();

    return diasPermitidos.includes(fechaIngresada);
}

/*
    Valida que la fecha elegida esté dentro
    de los próximos 5 días hábiles permitidos.
*/
function validarFechaPedido() {

    let fechaValida = true;

    if (!campoVacio(fecha.value) && !fechaPermitida(fecha.value)) {
        errorFecha.textContent = "La fecha debe estar dentro de los próximos 5 días hábiles.";
        marcarCampoInvalido(fecha);
        fechaValida = false;
    }

    return fechaValida;
}

/*
    Valida que el usuario acepte las condiciones.
*/
function validarAceptaCondiciones() {

    let condicionesValidas = true;

    if (!aceptaCondiciones.checked) {
        errorCondiciones.textContent = "Debés aceptar que el pedido será confirmado por WhatsApp.";
        marcarCampoInvalido(aceptaCondiciones);
        condicionesValidas = false;
    }

    return condicionesValidas;
}

/*
    Configura el input type="date".

    Define una fecha mínima y una fecha máxima según
    los próximos 5 días hábiles permitidos.
    Además muestra al usuario cuáles son las fechas válidas.
*/
function configurarCalendarioFechasPermitidas() {

    const diasPermitidos = obtenerProximosDiasHabiles();

    if (diasPermitidos.length > 0) {
        fecha.min = diasPermitidos[0];
        fecha.max = diasPermitidos[diasPermitidos.length - 1];
    }

    fecha.addEventListener("change", validarFechaSeleccionada);

    mostrarFechasDisponibles(diasPermitidos);
}

/*
    Valida la fecha apenas el usuario la selecciona.

    Si el usuario elige una fecha no permitida,
    por ejemplo domingo o feriado dentro del rango,
    se muestra un error y se limpia el campo.
*/
function validarFechaSeleccionada() {

    errorFecha.textContent = "";
    fecha.classList.remove("campo_invalido");

    if (!campoVacio(fecha.value) && !fechaPermitida(fecha.value)) {

        errorFecha.textContent = "Esa fecha no está disponible. Elegí una de las fechas válidas.";
        fecha.classList.add("campo_invalido");
        fecha.value = "";

    }

}

/*
    Muestra debajo del calendario cuáles son
    las fechas válidas para retirar o recibir el pedido.
*/
function mostrarFechasDisponibles(diasPermitidos) {

    if (fechasDisponibles !== null) {

        const fechasFormateadas = diasPermitidos.map(dia => {
            return formatearFechaParaMostrar(dia);
        });

        fechasDisponibles.textContent = "Fechas disponibles: " + fechasFormateadas.join(" - ");

    }
}

/*
    Convierte una fecha de formato YYYY-MM-DD
    a formato DD/MM/YYYY para mostrarla al usuario.
*/
function formatearFechaParaMostrar(fechaTexto) {

    const partes = fechaTexto.split("-");

    const anio = partes[0];
    const mes = partes[1];
    const dia = partes[2];

    return dia + "/" + mes + "/" + anio;

}

/*
    Crea un item visual para el resumen del pedido.

    Recibe un producto del carrito y devuelve
    un article listo para agregar al contenedor.
*/
function crearItemResumenPedido(producto) {

    const itemResumen = document.createElement("article");
    itemResumen.classList.add("item_resumen_pedido");

    const nombreProducto = document.createElement("h3");
    nombreProducto.textContent = producto.nombre;

    const cantidadProducto = document.createElement("p");
    cantidadProducto.textContent = "Cantidad: " + formatearCantidad(producto.cantidad, producto.unidad);

    const precioProducto = document.createElement("p");
    precioProducto.textContent = "Precio: " + formatearPrecio(producto.precio) + " / " + producto.unidad;

    const subtotalProducto = document.createElement("p");
    subtotalProducto.textContent = "Subtotal: " + formatearPrecio(producto.precio * producto.cantidad);

    itemResumen.appendChild(nombreProducto);

    if (producto.oferta === true) {
        itemResumen.appendChild(crearEtiquetaOferta());
    }

    itemResumen.appendChild(cantidadProducto);
    itemResumen.appendChild(precioProducto);
    itemResumen.appendChild(subtotalProducto);

    return itemResumen;

}

/*
    Muestra el resumen del pedido en confirmar_pedido.html.

    Usa el array carrito para crear una lista de productos
    con cantidad, precio y subtotal.
*/
function mostrarResumenPedido() {

    if (contenedorResumenPedido === null) {
        return;
    }

    contenedorResumenPedido.textContent = "";

    if (carrito.length === 0) {

        const mensaje = document.createElement("p");
        mensaje.textContent = "Todavía no hay productos en el carrito.";

        const linkCatalogo = document.createElement("a");
        linkCatalogo.href = "catalogo.html";
        linkCatalogo.classList.add("link_volver_catalogo");
        linkCatalogo.textContent = "Volver al catálogo";

        contenedorResumenPedido.appendChild(mensaje);
        contenedorResumenPedido.appendChild(linkCatalogo);

    } else {

        carrito.forEach(producto => {

            const itemResumen = crearItemResumenPedido(producto);

            contenedorResumenPedido.appendChild(itemResumen);

        });

    }

    mostrarTotalesResumenPedido();
    ajustarAlturaResumenPedido();
}

/*
    Muestra subtotal, costo de envío y total final
    dentro del resumen del pedido.
*/
function mostrarTotalesResumenPedido() {

    const subtotalProductos = calcularTotalCarrito();

    let costoEnvio = 0;

    if (carrito.length > 0 && modalidad.value === "envio") {
        costoEnvio = COSTO_ENVIO;
    }

    const totalFinal = subtotalProductos + costoEnvio;

    if (subtotalResumenPedido !== null) {
        subtotalResumenPedido.textContent = formatearPrecio(subtotalProductos);
    }

    if (envioResumenPedido !== null) {
        envioResumenPedido.textContent = formatearPrecio(costoEnvio);
    }

    if (totalResumenPedido !== null) {
        totalResumenPedido.textContent = formatearPrecio(totalFinal);
    }
}

/*
    Envía el pedido por WhatsApp.

    Primero arma el mensaje.
    Luego lo codifica para usarlo dentro de una URL.
    Finalmente abre WhatsApp en una nueva pestaña.
*/
function enviarPedidoPorWhatsApp() {

    const mensaje = armarMensajePedido();
    const mensajeCodificado = encodeURIComponent(mensaje);

    const urlWhatsApp = "https://wa.me/" + NUMERO_WHATSAPP + "?text=" + mensajeCodificado;

    window.open(urlWhatsApp, "_blank");
}

/*
    Arma el mensaje completo del pedido para WhatsApp.

    Usa saltos de línea, separadores y formato simple
    para que el pedido llegue más claro y ordenado.
*/
function armarMensajePedido() {

    let mensaje = "";

    mensaje = mensaje + "────────────────────\n";
    mensaje = mensaje + "*PEDIDO - EL PEPINO LOCO*\n";
    mensaje = mensaje + "────────────────────\n";

    mensaje = mensaje + "*DATOS DEL CLIENTE*\n\n";
    mensaje = mensaje + "Nombre : " + nombre.value.trim() + "\n";
    mensaje = mensaje + "Teléfono : " + telefono.value.trim() + "\n";
    mensaje = mensaje + "Modalidad : " + obtenerTextoModalidad() + "\n";

    if (modalidad.value === "envio") {
        mensaje = mensaje + "Dirección : " + direccion.value.trim() + "\n";
    }

    mensaje = mensaje + "Fecha : " + formatearFechaParaMostrar(fecha.value) + "\n";
    mensaje = mensaje + "Horario : " + horario.value + "\n";
    mensaje = mensaje + "Medio de pago : " + obtenerTextoPago() + "\n";

    mensaje = mensaje + "────────────────────\n";
    mensaje = mensaje + "*PRODUCTOS DEL PEDIDO*\n";
    mensaje = mensaje + "────────────────────\n";

    carrito.forEach(producto => {

        const subtotal = producto.precio * producto.cantidad;

        mensaje = mensaje + "• *" + producto.nombre + "*\n";
        mensaje = mensaje + "  Cantidad : " + formatearCantidad(producto.cantidad, producto.unidad) + "\n";
        mensaje = mensaje + "  Precio unitario : " + formatearPrecio(producto.precio) + "\n";
        mensaje = mensaje + "  Subtotal : " + formatearPrecio(subtotal) + "\n\n";

    });

    mensaje = mensaje + "────────────────────\n";
    mensaje = mensaje + "*• Subtotal productos: " + formatearPrecio(calcularTotalCarrito()) + "*\n";

    if (modalidad.value === "envio") {
        mensaje = mensaje + " Costo de envío : " + formatearPrecio(calcularCostoEnvio()) + "\n\n";
    } else {
        mensaje = mensaje + " Costo de envío : No aplica\n\n";
    }

    mensaje = mensaje + "*• TOTAL FINAL : " + formatearPrecio(calcularTotalFinalPedido()) + "*\n";
    
    if (!campoVacio(observaciones.value)) {
        mensaje = mensaje + "\n*• OBSERVACIONES :*\n";
        mensaje = mensaje + observaciones.value.trim() + "\n";
    }

    mensaje = mensaje + "\n Pedido generado desde la web.";

    return mensaje;
}

/*
    Devuelve el texto visible de la modalidad seleccionada.
*/
function obtenerTextoModalidad() {

    let textoModalidad = "";

    if (modalidad.value === "retiro") {
        textoModalidad = "Retiro en local";
    } else if (modalidad.value === "envio") {
        textoModalidad = "Envío a domicilio";
    }

    return textoModalidad;
}

/*
    Devuelve el texto visible del medio de pago seleccionado.
*/
function obtenerTextoPago() {

    let textoPago = "";

    if (pago.value === "efectivo") {
        textoPago = "Efectivo";
    } else if (pago.value === "transferencia") {
        textoPago = "Transferencia";
    } else if (pago.value === "mercado_pago") {
        textoPago = "Mercado Pago";
    }

    return textoPago;
}

/*
    Calcula el costo de envío.

    Si la modalidad es envío a domicilio, devuelve el costo fijo.
    Si la modalidad es retiro en local, devuelve 0.
*/
function calcularCostoEnvio() {

    let costoEnvio = 0;

    if (modalidad.value === "envio") {
        costoEnvio = COSTO_ENVIO;
    }

    return costoEnvio;
}

/*
    Calcula el total final del pedido.

    Suma el total de productos más el costo de envío,
    si corresponde.
*/
function calcularTotalFinalPedido() {

    return calcularTotalCarrito() + calcularCostoEnvio();

}