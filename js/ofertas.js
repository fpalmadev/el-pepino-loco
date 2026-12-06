
// Elemento donde se van a mostrar las tarjetas de productos en oferta.
const contenedorOfertas = document.querySelector("#contenedor_ofertas");

// Si estamos en ofertas.html, se cargan las ofertas.
if (contenedorOfertas !== null) {

    // Filtra solamente los productos que tienen oferta : true.
    const productosEnOferta = productos.filter(producto => producto.oferta === true) ;

    mostrarOfertas(productosEnOferta);
}

/*
    Muestra solamente productos en oferta.

    Reutiliza la misma tarjeta que usa el catálogo.
*/
function mostrarOfertas(listaProductos) {

    contenedorOfertas.textContent = "";

    if (listaProductos.length === 0) {

        const mensaje = document.createElement("p");
        mensaje.textContent = "No hay ofertas disponibles en este momento.";

        contenedorOfertas.appendChild(mensaje);

    } else {

        listaProductos.forEach(producto => {
            crearTarjetaProducto(producto, contenedorOfertas);
        });

    }
}