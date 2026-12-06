
/*
    Array de categorías del catálogo.

    Cada categoría tiene:
    - id: valor interno usado por JavaScript para filtrar.
    - nombre: texto visible para el usuario.
    - subcategorias: array con las subcategorías asociadas.
*/
const categorias = [

    {
        id: "verduras_hortalizas",
        nombre: "Verduras y Hortalizas",
        subcategorias: [

            {id: "hojas_verdes", nombre: "Hojas Verdes"},
            {id: "lechugas", nombre: "Lechugas"},
            {id: "tuberculos_raices", nombre: "Tubérculos y Raíces"},
            {id: "bulbos", nombre: "Bulbos"},
            {id: "cruciferas", nombre: "Crucíferas"},
            {id: "hortalizas_fruto", nombre: "Hortalizas de fruto"},
            {id: "zapallos", nombre: "Zapallos" },
            {id: "legumbres_frescas", nombre: "Legumbres Frescas"},
            {id: "hongos_frescos", nombre: "Hongos Frescos"},
            {id: "brotes", nombre: "Brotes"},
            {id: "verduras_especiales", nombre: "Verduras Especiales"},
            {id: "preparados", nombre: "Preparados"}

        ]
    },

    {
        id: "hierbas_frescas",
        nombre: "Hierbas Frescas",
        subcategorias: [

            {id: "aromaticas_frescas", nombre: "Aromáticas Frescas"},
            {id: "plantines", nombre: "Plantines"}

        ]
    },

    {
        id: "frutas",
        nombre: "Frutas",
        subcategorias: [

            {id:"citricos", nombre: "Cítricos"},
            {id:"frutas_carozo", nombre: "Frutas de Carozo"},
            {id:"frutos_rojos", nombre: "Frutos Rojos"},
            {id:"tropicales", nombre: "Tropicales"},
            {id:"manzanas", nombre: "Manzanas"},
            {id:"peras", nombre: "Peras"},
            {id:"melones_sandias", nombre: "Melones y Sandías"},
            {id:"uvas", nombre: "Uvas"},
            {id:"frutas_exoticas", nombre: "Frutas Exóticas"}

        ]
    },

    {
        id: "especias_condimentos",
        nombre: "Especias y Condimentos",
        subcategorias: [

            {id: "especias_molidas", nombre: "Especias Molidas"},
            {id: "hierbas_secas", nombre: "Hierbas Secas"},
            {id: "condimentos", nombre: "Condimentos"},
            {id: "aji_picantes", nombre: "Ajíes Picantes"}

        ]
    },

    {
        id: "almacen",
        nombre: "Almacén",
        subcategorias: [

            {id: "aceites", nombre: "Aceites"},
            {id: "salsas", nombre: "Salsas"},
            {id: "azucares", nombre: "Azúcares"},
            {id: "reposteria", nombre: "Repostería"},
            {id: "almidones_feculas", nombre: "Almidones y Féculas"},
            {id: "otros_insumos_secos", nombre: "Otros Insumos Secos"}

        ]
    },

    {
        id: "congelados",
        nombre: "Frutas y Verduras Congeladas",
        subcategorias: [

            {id: "frutas_congeladas", nombre: "Frutas Congeladas"},
            {id: "frutos_rojos_congelados", nombre: "Frutos Rojos Congelados"},
            {id: "verduras_congeladas", nombre: "Verduras Congeladas"},
            {id: "mix_congelados", nombre: "Mix Congelados"},
            {id: "jugos_pulpas_congeladas", nombre: "Jugos y Pulpas Congeladas"}

        ]
    },

    {
        id: "bultos_cerrados",
        nombre: "Bultos Cerrados",
        subcategorias: [

            {id: "cajones", nombre: "Cajones"},
            {id: "bolsas", nombre: "Bolsas"},
            {id: "packs", nombre: "Packs"},
            {id: "atados", nombre: "Atados"},
            {id: "cajitas", nombre: "Cajitas"}

        ]
    },

    {
        id: "frutos_secos_deshidratados",
        nombre: "Frutos Secos y Deshidratados",
        subcategorias: [

            {id: "frutos_secos", nombre: "Frutos Secos"},
            {id: "frutas_deshidratadas", nombre: "Frutas Deshidratadas"},
            {id: "semillas", nombre: "Semillas"},
            {id: "mixes", nombre: "Mixes"},
            {id: "otros_deshidratados", nombre: "Otros Deshidratados"}

        ]
    },

    {
        id: "huevos",
        nombre: "Huevos",
        subcategorias: [

            {id: "huevos_blancos", nombre: "Huevos Blancos"},
            {id: "huevos_castanios", nombre: "Huevos Castaños"},
            {id: "huevos_chacra", nombre: "Huevos de Chacra"},
            {id: "huevos_codorniz", nombre: "Huevos de Codorniz"}

        ]
    }
];

/*
    Array principal de productos.

    Cada producto tiene:
    - id: identificador único.
    - nombre: nombre visible del producto.
    - precio: precio unitario.
    - imagen: ruta de la imagen.
    - categoria: debe coincidir con el id de una categoría.
    - subcategoria: debe coincidir con el id de una subcategoría.
    - descripcion: texto breve del producto.
    - unidad: kg, unidad, atado, pack, maple, etc.
    - oferta: true o false para saber si aparece como oferta.
*/
const productos = [

    {

        id: 1,
        nombre: "Lechuga Repollada",
        precio: 3300,
        imagen: "img/productos/verduras/lechuga_repollada.png",
        categoria: "verduras_hortalizas",
        subcategoria: "lechugas",
        descripcion: "Lechuga Repollada fresca, venta por peso.",
        unidad: "kg",
        oferta: false

    },

    {

        id: 2,
        nombre: "Acelga",
        precio: 2900,
        imagen: "img/productos/verduras/acelga.png",
        categoria: "verduras_hortalizas",
        subcategoria: "hojas_verdes",
        descripcion: "Acelga fresca, venta por peso.",
        unidad: "kg",
        oferta: true

    },

    {

        id: 3,
        nombre: "Papa Blanca",
        precio: 2350,
        imagen: "img/productos/verduras/papa_blanca.png",
        categoria: "verduras_hortalizas",
        subcategoria: "tuberculos_raices",
        descripcion: "Papa Blanca seleccionada, venta por peso.",
        unidad: "kg",
        oferta: false

    },

    {

        id: 4,
        nombre: "Cebolla",
        precio: 1250,
        imagen: "img/productos/verduras/cebolla.png",
        categoria: "verduras_hortalizas",
        subcategoria: "bulbos",
        descripcion: "Cebolla seca seleccionada, venta por peso.",
        unidad: "kg",
        oferta: true

    },

    {

        id: 5,
        nombre: "Perejil",
        precio: 450,
        imagen: "img/productos/hierbas_frescas/perejil.png",
        categoria: "hierbas_frescas",
        subcategoria: "aromaticas_frescas",
        descripcion: "Perejil fresco por atado de 100gr.",
        unidad: "atado",
        oferta: false

    },

    {

        id: 6,
        nombre: "Banana Ecuador",
        precio: 2850,
        imagen: "img/productos/frutas/banana_ecuador.png",
        categoria: "frutas",
        subcategoria: "tropicales",
        descripcion: "Banana Ecuatoriana seleccionada, venta por peso.",
        unidad: "kg",
        oferta: false

    },

    {

        id: 7,
        nombre: "Manzana Roja Red Delicious",
        precio: 4500,
        imagen: "img/productos/frutas/manzana_red_delicious.png",
        categoria: "frutas",
        subcategoria: "manzanas",
        descripcion: "Manzana Roja Red Delicious seleccionada, venta por peso.",
        unidad: "kg",
        oferta: false

    },

    {

        id: 8,
        nombre: "Naranja de Jugo",
        precio: 2450,
        imagen: "img/productos/frutas/naranja_jugo.png",
        categoria: "frutas",
        subcategoria: "citricos",
        descripcion: "Naranja para jugo dulce, venta por peso.",
        unidad: "kg",
        oferta: true

    },

    {

        id: 9,
        nombre: "Ají Molido Común",
        precio: 1200,
        imagen: "img/productos/condimentos/aji_molido.png",
        categoria: "especias_condimentos",
        subcategoria: "aji_picantes",
        descripcion: "Ají molido picante común, venta por 100gr.",
        unidad: "unidad",
        oferta: false

    },

    {

        id: 10,
        nombre: "Orégano",
        precio: 900,
        imagen: "img/productos/condimentos/oregano.png",
        categoria: "especias_condimentos",
        subcategoria: "hierbas_secas",
        descripcion: "Orégano seco en paquete",
        unidad: "unidad",
        oferta: false

    },
    
    {

        id: 11,
        nombre: "Aceite de Oliva 900cc",
        precio: 9900,
        imagen: "img/productos/almacen/aceite_oliva.png",
        categoria: "almacen",
        subcategoria: "aceites",
        descripcion: "Aceite de Oliva en botella de 900cc.",
        unidad: "unidad",
        oferta: false

    },
    
    {

        id: 12,
        nombre: "Salsa de Tomate 1000cc",
        precio: 2900,
        imagen: "img/productos/almacen/salsa_tomate_1000.png",
        categoria: "almacen",
        subcategoria: "salsas",
        descripcion: "Salsa de Tomate en botella de 1000cc.",
        unidad: "unidad",
        oferta: false

    },
    
    {

        id: 13,
        nombre: "Mix de Frutos Rojos Congelados",
        precio: 15000,
        imagen: "img/productos/congelados/mix_frutos_rojos_congelados.png",
        categoria: "congelados",
        subcategoria: "frutos_rojos_congelados",
        descripcion: "Mix de Frutos Rojos Congelados en bolsa de 1kg",
        unidad: "unidad",
        oferta: false

    },
    
    {

        id: 14,
        nombre: "Mix de Verduras Congeladas",
        precio: 11000,
        imagen: "img/productos/congelados/mix_verduras_congeladas.png",
        categoria: "congelados",
        subcategoria: "mix_congelados",
        descripcion: "Mix de Verduras Congeladas en bolsa de 500gr",
        unidad: "unidad",
        oferta: false

    },
    
    {

        id: 15,
        nombre: "Nueces Peladas",
        precio: 45000,
        imagen: "img/productos/frutos_secos/nueces_peladas.png",
        categoria: "frutos_secos_deshidratados",
        subcategoria: "frutos_secos",
        descripcion: "Nueces Peladas mariposa, venta por peso",
        unidad: "kg",
        oferta: false

    },
    
    {

        id: 16,
        nombre: "Almendras",
        precio: 55000,
        imagen: "img/productos/frutos_secos/almendras.png",
        categoria: "frutos_secos_deshidratados",
        subcategoria: "frutos_secos",
        descripcion: "Almendras enteras, venta por peso",
        unidad: "kg",
        oferta: false

    },
    
    {

        id: 17,
        nombre: "Huevo Blanco Mediano 12 unidades",
        precio: 4500,
        imagen: "img/productos/huevos/huevo_blanco_mediano_12u.png",
        categoria: "huevos",
        subcategoria: "huevos_blancos",
        descripcion: "Docena de Huevos Blancos Medianos en cajita.",
        unidad: "pack",
        oferta: false

    },
    
    {

        id: 18,
        nombre: "Maple de Huevos Castaños Medianos",
        precio: 8500,
        imagen: "img/productos/huevos/maple_huevo_castanio_mediano.png",
        categoria: "huevos",
        subcategoria: "huevos_castanios",
        descripcion: "Maple de 30unds de Huevos Castaños Medianos.",
        unidad: "maple",
        oferta: false

    },
    
    {

        id: 19,
        nombre: "Bolsa de Papa Blanca",
        precio: 25000,
        imagen: "img/productos/bultos_cerrados/bolsa_papa_blanca.png",
        categoria: "bultos_cerrados",
        subcategoria: "bolsas",
        descripcion: "Bolsa de Papa Blanca x 15kg (aprox).",
        unidad: "bolsa",
        oferta: false

    },
    
    {

        id: 20,
        nombre: "Cajón de Tomate Redondo",
        precio: 50000,
        imagen: "img/productos/bultos_cerrados/cajon_tomate_redondo.png",
        categoria: "bultos_cerrados",
        subcategoria: "cajones",
        descripcion: "Cajón de Tomate Redondo x 18kg (aprox).",
        unidad: "cajón",
        oferta: true

    }
];