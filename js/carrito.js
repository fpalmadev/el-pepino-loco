// Recupera el carrito guardado en localStorage.
// Si no hay nada guardado, arranca con un array vacío.
let carrito = obtenerCarritoGuardado();

// Elementos HTML de la página carrito.html.
const contenedorCarrito = document.querySelector("#contenedor_carrito");
const totalCarrito = document.querySelector("#total_carrito");
const btnVaciarCarrito = document.querySelector("#btn_vaciar_carrito");
const btnConfirmarPedido = document.querySelector("#btn_confirmar_pedido");
const mensajeCarrito = document.querySelector("#mensaje_carrito");

// Si existe el contenedor, estamos en carrito.html y mostramos el carrito.
if (contenedorCarrito !== null) {
    mostrarCarrito();
}

// Si existe el botón de vaciar carrito, le agregamos el evento click.
if (btnVaciarCarrito !== null) {
    btnVaciarCarrito.addEventListener("click", vaciarCarrito);
}

// Si existe el botón de confirmar pedido, validamos antes de avanzar.
if (btnConfirmarPedido !== null) {
    btnConfirmarPedido.addEventListener("click", validarPasoAConfirmacion);
}

/*
    Obtiene el carrito guardado en localStorage.

    localStorage guarda datos como texto.
    JSON.parse convierte ese texto
    nuevamente en un array.
*/
function obtenerCarritoGuardado() {

    const carritoGuardado = localStorage.getItem("carrito");

    let carritoObtenido = [];

    if (carritoGuardado !== null) {
        carritoObtenido = JSON.parse(carritoGuardado);
    }

    return carritoObtenido;    
}

/*
    Guarda el carrito actual en localStorage.

    Además actualiza el contador y el resumen
    del carrito en el header.
*/
function guardarCarrito() {

    localStorage.setItem("carrito", JSON.stringify(carrito));

    if (typeof actualizarHeaderCarrito === "function") {
        actualizarHeaderCarrito();
    }

    if (typeof mostrarResumenPedido === "function") {
        mostrarResumenPedido();
    }

}

/*
    Agrega un producto al carrito.

    Recibe el id del producto y una cantidad elegida.
    Si no recibe cantidad, usa el paso básico del producto:
    - 0.250 para productos por kg.
    - 1 para productos por unidad.
    Busca ese producto dentro del array productos.
    Si ya existe en el carrito, aumenta su cantidad.
    Si no existe, lo agrega.
*/
function agregarAlCarrito(idProducto, cantidadElegida) {

    const productoBuscado = productos.find(producto => producto.id === idProducto);

    if (productoBuscado !== undefined) {    

        const pasoProducto = obtenerPasoCantidad(productoBuscado);

        let cantidadParaAgregar = cantidadElegida;

        if (cantidadParaAgregar === undefined) {
            cantidadParaAgregar = pasoProducto;
        }

        const productoEnCarrito = carrito.find(producto => producto.id === idProducto);
        
        if (productoEnCarrito !== undefined) {

            productoEnCarrito.cantidad = redondearCantidad(productoEnCarrito.cantidad + cantidadParaAgregar);

        } else {

            const productoParaCarrito = {
                id: productoBuscado.id,
                nombre: productoBuscado.nombre,
                precio: productoBuscado.precio,
                unidad: productoBuscado.unidad,
                oferta: productoBuscado.oferta,
                cantidad: cantidadParaAgregar
            };

            carrito.push(productoParaCarrito);

        }

        guardarCarrito();
    
    }
}

/*
    Muestra el carrito en pantalla.

    Limpia el contenedor.
    Si está vacío, muestra un mensaje.
    Si tiene productos, crea una tarjeta por cada producto.
*/
function mostrarCarrito() {

    if (contenedorCarrito === null) {
        return;
    }

    contenedorCarrito.textContent = "";

    if (carrito.length === 0) {

        const mensaje = document.createElement("p");
        mensaje.textContent = "El carrito está vacío.";

        contenedorCarrito.appendChild(mensaje);

    } else {

        carrito.forEach(producto => {

            const itemCarrito = document.createElement("article");
            itemCarrito.classList.add("item_carrito");

            const nombre = document.createElement("h3");
            nombre.textContent = producto.nombre;

            const precio = document.createElement("p");
            precio.textContent = "Precio: " + formatearPrecio(producto.precio) + " / " + producto.unidad;

            const cantidad = document.createElement("p");
            cantidad.textContent = "Cantidad: " + formatearCantidad(producto.cantidad, producto.unidad);

            const subtotal = document.createElement("p");
            subtotal.textContent = "Subtotal: " + formatearPrecio(producto.precio * producto.cantidad);

            /*
                Crea los botones de acción del producto:
                restar, sumar y eliminar.
            */
            const contenedorBotones = crearBotonesProductoCarrito(producto, "botones_carrito");

            itemCarrito.appendChild(nombre);

            if (producto.oferta === true) {

                itemCarrito.appendChild(crearEtiquetaOferta());

            }

            itemCarrito.appendChild(precio);
            itemCarrito.appendChild(cantidad);
            itemCarrito.appendChild(subtotal);
            itemCarrito.appendChild(contenedorBotones);

            contenedorCarrito.appendChild(itemCarrito);

        });
    }

    mostrarTotal();
}

/*
    Muestra el total general del carrito en pantalla.
*/
function mostrarTotal() {
    
    const total = calcularTotalCarrito();

    if (totalCarrito !== null) {
        totalCarrito.textContent = formatearPrecio(total);
    }
}

/*
    Calcula el total general del carrito.

    Se reutiliza en carrito.html y también en formulario.js
    para validar el monto mínimo de envío.
*/
function calcularTotalCarrito() {

    let total = 0;

    carrito.forEach(producto => {
        total = total + producto.precio * producto.cantidad;
    });

    return total;
}

/*
    Devuelve el paso de cantidad según la unidad del producto.

    Si el producto se vende por kg, suma o resta de a 0.250.
    Si se vende por unidad, pack, atado, maple, bolsa, etc.,
    suma o resta de a 1.
*/
function obtenerPasoCantidad(producto) {

    let paso = 1;

    if (producto.unidad === "kg") {
        paso = 0.250;
    }

    return paso;
}

/*
    Redondea cantidades.
*/
function redondearCantidad(cantidad) {

    return Number(cantidad.toFixed(3));
}

/*
    Da formato a la cantidad para mostrarla en pantalla.

    Si es por kg, muestra 0.250 kg, 0.500 kg, etc.
    Si no es por kg, muestra cantidad normal.
*/
function formatearCantidad(cantidad, unidad) {

    let cantidadFormateada = "";

    if (unidad === "kg") {
        cantidadFormateada = cantidad.toFixed(3) + " kg";
    } else {
        cantidadFormateada = cantidad + " " + unidad;
    }

    return cantidadFormateada;
}

/*
    Da formato simple a los precios.

    Redondea el valor final para evitar decimales largos
    en subtotales de productos pesables.
*/
function formatearPrecio(precio) {

    return "$" + Math.round(precio);
}

/*
    Crea la etiqueta visual para productos en oferta.

    Se reutiliza en tarjetas, carrito,
    resumen del header y resumen del pedido.
*/
function crearEtiquetaOferta() {

    const etiquetaOferta = document.createElement("p");
    etiquetaOferta.classList.add("etiqueta_oferta");
    etiquetaOferta.textContent = "Producto en oferta";

    return etiquetaOferta;

}

/*
    Crea un botón simple para acciones del carrito.

    Recibe el texto visible y la función
    que debe ejecutarse al hacer click.
*/
function crearBotonCarrito(texto, accion) {

    const boton = document.createElement("button");
    boton.type = "button";
    boton.textContent = texto;

    boton.addEventListener("click", accion);

    return boton;

}

/*
    Crea el grupo de botones de un producto del carrito.

    Recibe el producto y la clase CSS del contenedor,
    porque se usa tanto en carrito.html como en el header.
*/
function crearBotonesProductoCarrito(producto, claseContenedor) {

    const contenedorBotones = document.createElement("div");
    contenedorBotones.classList.add(claseContenedor);

    const btnRestar = crearBotonCarrito("-", function() {
        disminuirCantidad(producto.id);
    });

    const btnSumar = crearBotonCarrito("+", function() {
        aumentarCantidad(producto.id);
    });

    const btnEliminar = crearBotonCarrito("Eliminar", function() {
        eliminarProducto(producto.id);
    });

    contenedorBotones.appendChild(btnRestar);
    contenedorBotones.appendChild(btnSumar);
    contenedorBotones.appendChild(btnEliminar);

    return contenedorBotones;

}

/*
    Aumenta la cantidad de un producto.

    Si es por kg, aumenta 0.250.
    Si no es por kg, aumenta 1.    
*/
function aumentarCantidad(idProducto) {

    const productoEnCarrito = carrito.find(producto => producto.id === idProducto);

    if (productoEnCarrito !== undefined) {

        const pasoProducto = obtenerPasoCantidad(productoEnCarrito);

        productoEnCarrito.cantidad = redondearCantidad(productoEnCarrito.cantidad + pasoProducto);

        guardarCarrito();
        mostrarCarrito();
    }
}

/*
    Disminuye la cantidad de un producto.
    
    Si llega a 0, elimina el producto del carrito.
*/
function disminuirCantidad(idProducto) {

    const productoEnCarrito = carrito.find(producto => producto.id === idProducto);

    if (productoEnCarrito !== undefined) {

        const pasoProducto = obtenerPasoCantidad(productoEnCarrito);

        if (productoEnCarrito.cantidad > pasoProducto) {

            productoEnCarrito.cantidad = redondearCantidad(productoEnCarrito.cantidad - pasoProducto);

            guardarCarrito();
            mostrarCarrito();

        } else {

            eliminarProducto(idProducto);
        }
    }
}

/*
    Elimina un producto completo del carrito.
*/
function eliminarProducto(idProducto) {

    carrito = carrito.filter(producto => producto.id !== idProducto);

    guardarCarrito();
    mostrarCarrito();
}

/*
    Vacía el carrito.

    Limpia el array.
    Guarda el array vacío en localStorage.
    Actualiza la pantalla.
*/
function vaciarCarrito() {

    carrito = [];

    guardarCarrito();
    mostrarCarrito();

}

/*
    Valida que el carrito no esté vacío antes de pasar
    a la página confirmar_pedido.html.
*/
function validarPasoAConfirmacion(event) {

    if (carrito.length === 0) {

        event.preventDefault();

        if (mensajeCarrito !== null) {
            mensajeCarrito.textContent = "No podés confirmar un pedido con el carrito vacío.";
        }

    }

}