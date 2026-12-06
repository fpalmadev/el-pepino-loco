// Elemento donde se van a mostrar las tarjetas de productos.
const contenedorProductos = document.querySelector("#contenedor_productos");

// Elemento donde se van a crear los botones de categorías.
const contenedorFiltros = document.querySelector("#contenedor_filtros");

// Elemento donde se van a crear los botones de subcategorías.
const contenedorFiltrosSubcategorias = document.querySelector("#contenedor_filtros_subcategorias");

// Al cargar la página, primero creamos los filtros de categorías.
if (contenedorProductos !== null) {
    crearBotonesCategorias();
    // Después mostramos todos los productos.
    mostrarProductos(productos);
}

/*
    Crea los botones principales de categorías.

    Primero crea el botón "Todos".
    Después recorre el array categorias y crea un botón
    por cada categoría.
*/
function crearBotonesCategorias() {

    contenedorFiltros.textContent = "";

    const botonTodos = document.createElement("button");
    botonTodos.type = "button";
    botonTodos.textContent = "Todos";

    botonTodos.addEventListener("click", function() {
        mostrarProductos(productos);
        contenedorFiltrosSubcategorias.textContent = "";
    });

    contenedorFiltros.appendChild(botonTodos);

    categorias.forEach(categoria => {
        
        const botonCategoria = document.createElement("button");
        botonCategoria.type = "button";
        botonCategoria.textContent = categoria.nombre;

        botonCategoria.addEventListener("click", function() {

            const productosFiltrados = productos.filter(producto => {
                return producto.categoria === categoria.id;
            });

            mostrarProductos(productosFiltrados);
            crearBotonesSubcategorias(categoria);

        });

        contenedorFiltros.appendChild(botonCategoria);

    });
}

/*
    Crea los botones de subcategorías según la categoría elegida.

    Recibe una categoría completa.
    Recorre su array de subcategorías.
    Al hacer click, filtra por categoría y subcategoría.
*/
function crearBotonesSubcategorias(categoriaSeleccionada) {

    contenedorFiltrosSubcategorias.textContent = "";

    categoriaSeleccionada.subcategorias.forEach(subcategoria => {

        const botonSubcategoria = document.createElement("button");
        botonSubcategoria.type = "button";
        botonSubcategoria.textContent = subcategoria.nombre;

        botonSubcategoria.addEventListener("click", function() {

            const productosFiltrados = productos.filter(producto => {
                return producto.categoria === categoriaSeleccionada.id && producto.subcategoria === subcategoria.id;
            });

            mostrarProductos(productosFiltrados);

        });

        contenedorFiltrosSubcategorias.appendChild(botonSubcategoria);

    });
}

/*
    Muestra productos en pantalla.

    Recibe una lista de productos.
    Por cada producto llama a crearTarjetaProducto().
*/
function mostrarProductos(listaProductos) {

    contenedorProductos.textContent = "";

    if (listaProductos.length === 0) {

        const mensaje = document.createElement("p");
        mensaje.textContent = "No se encontraron productos.";

        contenedorProductos.appendChild(mensaje);

    } else {

        listaProductos.forEach(producto => {
            crearTarjetaProducto(producto, contenedorProductos);
        });

    }
}