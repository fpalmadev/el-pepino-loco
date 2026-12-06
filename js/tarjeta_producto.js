
/*
    Crea una tarjeta de producto y la agrega al contenedor recibido.

    Esta función se reutiliza en:
    - catalogo.js
    - ofertas.js

    Evita repetir la misma lógica de tarjetas en varios archivos.
*/
function crearTarjetaProducto(producto, contenedor) {

    const tarjeta = document.createElement("article");
    tarjeta.classList.add("tarjeta_producto");

    const imagen = document.createElement("img");
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;
    imagen.loading = "lazy";
    imagen.decoding = "async";

    const nombre = document.createElement("h3");
    nombre.textContent = producto.nombre;

    const descripcion = document.createElement("p");
    descripcion.textContent = producto.descripcion;

    const precio = document.createElement("p");
    precio.textContent = formatearPrecio(producto.precio) + " / " + producto.unidad;

    // Cantidad inicial según la unidad del producto.
    let cantidadElegida = obtenerPasoCantidad(producto);

    const selectorCantidad = crearSelectorCantidad(producto, cantidadElegida, function(nuevaCantidad) {
        cantidadElegida = nuevaCantidad;
    });

    const botonAgregar = document.createElement("button");
    botonAgregar.type = "button";
    botonAgregar.classList.add("btn_agregar_carrito");
    botonAgregar.textContent = "Agregar al carrito";

    /*
        Agrega al carrito la cantidad seleccionada
        desde la tarjeta del producto.
    */
    botonAgregar.addEventListener("click", function() {
        agregarAlCarrito(producto.id, cantidadElegida);
    });

    tarjeta.appendChild(imagen);

    if (producto.oferta === true) {

        tarjeta.appendChild(crearEtiquetaOferta());

    }

    // Contenedor de acciones: cantidad + botón agregar.
    // Este bloque completo se va a ubicar al fondo de la tarjeta.
    const accionesProducto = document.createElement("div");
    accionesProducto.classList.add("acciones_producto");

    accionesProducto.appendChild(selectorCantidad);
    accionesProducto.appendChild(botonAgregar);

    tarjeta.appendChild(nombre);
    tarjeta.appendChild(descripcion);
    tarjeta.appendChild(precio);
    tarjeta.appendChild(accionesProducto);

    contenedor.appendChild(tarjeta);
}

/*
    Crea el selector de cantidad de cada tarjeta.

    Si el producto es por kg, suma y resta de a 0.250.
    Si no es por kg, suma y resta de a 1.
*/
function crearSelectorCantidad(producto, cantidadInicial, actualizarCantidad) {

    let cantidadElegida = cantidadInicial;

    const selectorCantidad = document.createElement("div");
    selectorCantidad.classList.add("selector_cantidad");

    const btnRestarCantidad = document.createElement("button");
    btnRestarCantidad.type = "button";
    btnRestarCantidad.textContent = "-";

    const cantidadSeleccionada = document.createElement("span");
    cantidadSeleccionada.textContent = formatearCantidad(cantidadElegida, producto.unidad);

    const btnSumarCantidad = document.createElement("button");
    btnSumarCantidad.type = "button";
    btnSumarCantidad.textContent = "+";

    /*
        Disminuye la cantidad seleccionada.
        No permite bajar de la cantidad mínima.
    */
    btnRestarCantidad.addEventListener("click", function() {

        const pasoProducto = obtenerPasoCantidad(producto);

        if (cantidadElegida > pasoProducto) {

            cantidadElegida = redondearCantidad(cantidadElegida - pasoProducto);
            cantidadSeleccionada.textContent = formatearCantidad(cantidadElegida, producto.unidad);

            actualizarCantidad(cantidadElegida);

        }

    });

    /*
        Aumenta la cantidad seleccionada.
    */
    btnSumarCantidad.addEventListener("click", function() {

        const pasoProducto = obtenerPasoCantidad(producto);

        cantidadElegida = redondearCantidad(cantidadElegida + pasoProducto);
        cantidadSeleccionada.textContent = formatearCantidad(cantidadElegida, producto.unidad);

        actualizarCantidad(cantidadElegida);

    });

    selectorCantidad.appendChild(btnRestarCantidad);
    selectorCantidad.appendChild(cantidadSeleccionada);
    selectorCantidad.appendChild(btnSumarCantidad);

    return selectorCantidad;
}