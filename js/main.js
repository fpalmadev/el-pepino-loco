

/*
    Actualiza el contador y el resumen del carrito en el header.

    Usa directamente el array global carrito,
    que ya viene cargado desde carrito.js.
*/
function actualizarHeaderCarrito() {

    const contadorCarrito = document.querySelector("#contador_carrito");

    if (contadorCarrito !== null) {

        contadorCarrito.textContent = carrito.length;

        crearResumenCarritoHeader(carrito);

    }

}

/*
    Crea un item visual para el resumen del carrito del header.

    Recibe un producto del carrito y devuelve
    un article listo para agregar al desplegable.
*/
function crearItemResumenHeader(producto) {

    const subtotal = producto.precio * producto.cantidad;

    const itemResumen = document.createElement("article");
    itemResumen.classList.add("item_resumen_header");

    const datosProducto = document.createElement("div");
    datosProducto.classList.add("datos_item_resumen");

    const nombreProducto = document.createElement("p");
    nombreProducto.textContent = producto.nombre;

    const cantidadProducto = document.createElement("p");
    cantidadProducto.textContent = "Cantidad: " + formatearCantidad(producto.cantidad, producto.unidad);

    const subtotalProducto = document.createElement("p");
    subtotalProducto.textContent = "Subtotal: " + formatearPrecio(subtotal);

    datosProducto.appendChild(nombreProducto);

    if (producto.oferta === true) {
        datosProducto.appendChild(crearEtiquetaOferta());
    }

    datosProducto.appendChild(cantidadProducto);
    datosProducto.appendChild(subtotalProducto);

    /*
        Crea los botones de acción del producto
        dentro del resumen del header.
    */
    const botonesProducto = crearBotonesProductoCarrito(producto, "botones_item_resumen");

    itemResumen.appendChild(datosProducto);
    itemResumen.appendChild(botonesProducto);

    return itemResumen;

}

/*
    Crea el resumen desplegable del carrito.

    Muestra nombre, cantidad, subtotal, botones de acción y total.
*/
function crearResumenCarritoHeader(carritoActual) {

    const resumenCarritoHeader = document.querySelector("#resumen_carrito_header");

    if (resumenCarritoHeader !== null) {

        /*
            Guarda la posición actual del scroll
            antes de reconstruir el resumen.
        */
        const listaAnterior = resumenCarritoHeader.querySelector(".lista_resumen_header");

        let posicionScroll = 0;

        if (listaAnterior !== null) {
            posicionScroll = listaAnterior.scrollTop;
        }

        resumenCarritoHeader.textContent = "";

        const titulo = document.createElement("h3");
        titulo.textContent = "Resumen del carrito";

        resumenCarritoHeader.appendChild(titulo);

        if (carritoActual.length === 0) {

            const mensaje = document.createElement("p");
            mensaje.textContent = "El carrito está vacío.";

            resumenCarritoHeader.appendChild(mensaje);

        } else {

            let total = 0;

            // Contenedor scrolleable para los productos del resumen.
            const listaResumenHeader = document.createElement("div");
            listaResumenHeader.classList.add("lista_resumen_header");

            carritoActual.forEach(producto => {

                const subtotal = producto.precio * producto.cantidad;
                total = total + subtotal;

                const itemResumen = crearItemResumenHeader(producto);

                listaResumenHeader.appendChild(itemResumen);

            });

            resumenCarritoHeader.appendChild(listaResumenHeader);
            listaResumenHeader.scrollTop = posicionScroll;

            const totalResumen = document.createElement("p");
            totalResumen.classList.add("total_resumen_header");
            totalResumen.textContent = "Total: " + formatearPrecio(total);

            const btnVaciarResumen = document.createElement("button");
            btnVaciarResumen.type = "button";
            btnVaciarResumen.classList.add("btn_vaciar_resumen");
            btnVaciarResumen.textContent = "Vaciar carrito";

            btnVaciarResumen.addEventListener("click", function() {
                vaciarCarrito();
            });

            const linkCarrito = document.createElement("a");
            linkCarrito.href = "carrito.html";
            linkCarrito.classList.add("link_carrito_completo");
            linkCarrito.textContent = "Ver carrito completo";

            resumenCarritoHeader.appendChild(totalResumen);
            resumenCarritoHeader.appendChild(btnVaciarResumen);
            resumenCarritoHeader.appendChild(linkCarrito);

        }
    }
}


/*
    Abre o cierra el resumen desplegable cuando
    el usuario hace click en el enlace Carrito del header.
*/
function alternarResumenCarrito(event) {

    event.preventDefault();

    // Evita que el mismo click llegue al document.
    event.stopPropagation();

    const resumenCarritoHeader = document.querySelector("#resumen_carrito_header");

    if (resumenCarritoHeader !== null) {
        resumenCarritoHeader.classList.toggle("oculto");
    }

}

/*
    Cierra el resumen si el usuario hace click fuera
    del sector del carrito del header.
*/
function cerrarResumenAlHacerClickAfuera(event) {

    const itemCarritoHeader = document.querySelector(".item_carrito_header");
    const resumenCarritoHeader = document.querySelector("#resumen_carrito_header");

    if (itemCarritoHeader !== null && resumenCarritoHeader !== null) {

        if (!itemCarritoHeader.contains(event.target)) {
            resumenCarritoHeader.classList.add("oculto");
        }

    }

}

/*
    Configura los eventos del carrito del header.
*/
function configurarCarritoHeader() {

    const enlaceCarritoHeader = document.querySelector("#enlace_carrito_header");
    const resumenCarritoHeader = document.querySelector("#resumen_carrito_header");

    if (enlaceCarritoHeader !== null) {
        enlaceCarritoHeader.addEventListener("click", alternarResumenCarrito);
    }

    if (resumenCarritoHeader !== null) {
        resumenCarritoHeader.addEventListener("click", detenerCierreResumen);
    }

    document.addEventListener("click", cerrarResumenAlHacerClickAfuera);

    actualizarHeaderCarrito();
}

/*
    Evita que los clicks dentro del resumen del carrito
    lleguen hasta el document.

    Esto permite usar los botones +, -, Eliminar y Vaciar
    sin que el desplegable se cierre automáticamente.
*/
function detenerCierreResumen(event) {
    event.stopPropagation();
}

configurarCarritoHeader();