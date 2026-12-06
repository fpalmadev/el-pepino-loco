# El Pepino Loco

Sitio web de una verdulería y frutería desarrollado como proyecto de la Tecnicatura en Desarrollo Web de la Universidad Nacional del Comahue. Implementé el catálogo, los filtros, las ofertas, el carrito y el flujo de preparación de pedidos con HTML, CSS y JavaScript.

**Demo de portafolio:** los pedidos se simulan dentro del navegador. No se envían datos, no se procesan pagos y los precios y condiciones son ilustrativos.

**[Ver la demo en vivo](https://fpalmadev.github.io/el-pepino-loco/)**

## Funcionalidades

- Catálogo de productos con filtros por categoría y subcategoría.
- Sección de ofertas y tarjetas de productos generadas con JavaScript.
- Carrito para agregar, ajustar o quitar productos, con cantidades por unidad o en incrementos de 250 g.
- Persistencia del carrito en `localStorage` al recargar o cambiar de página.
- Resumen de pedido con modalidad de entrega, costo de envío y validaciones de formulario.
- Diseño adaptable a distintas pantallas.

## Recorrido sugerido

1. Entrá al catálogo y filtrá una categoría.
2. Agregá productos y cambiá sus cantidades desde el carrito.
3. Revisá las ofertas y el resumen del pedido. Completá el formulario con datos ficticios para ver la confirmación simulada.

## Tecnologías y decisiones

El proyecto utiliza HTML semántico, CSS propio y JavaScript sin framework ni dependencias de instalación. Los productos se definen en un arreglo de objetos; el catálogo, las ofertas y las tarjetas se construyen a partir de esos datos. El carrito se guarda en el navegador con `localStorage`.

## Cómo ejecutarlo

Cloná el repositorio y abrí `index.html` en un navegador. También podés servir la carpeta con un servidor estático local, por ejemplo con la extensión Live Server de VS Code.

## Alcance

Es un proyecto académico de frontend. No tiene base de datos, autenticación ni pasarela de pagos. El formulario no transmite ni guarda datos personales. El carrito permanece únicamente en el `localStorage` del navegador. Los productos, precios y condiciones de entrega son ilustrativos.

## Autor

[Franco Palma](https://github.com/fpalmadev) · Tecnicatura en Desarrollo Web, UNCo.
