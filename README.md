# TPI MongoDB - Gestión Gastronómica

Repositorio para el Trabajo Práctico Integrador de modelo NoSQL con MongoDB Atlas.

## Dominio

Sistema de gestión gastronómica para pedidos, productos y venta por peso.

## Colecciones

- `usuarios`
- `categorias`
- `productos`
- `pedidos`

## Estructura del repositorio

```txt
tpi_mongodb_gestion_gastronomica/
├── schemas/
│   ├── usuarios.schema.json
│   ├── categorias.schema.json
│   ├── productos.schema.json
│   └── pedidos.schema.json
├── scripts/
│   ├── 01_crear_db_y_colecciones.js
│   ├── 02_insertar_usuarios.js
│   ├── 03_insertar_categorias.js
│   ├── 04_insertar_productos.js
│   ├── 05_insertar_pedidos.js
│   └── 06_baja_logica.js
├── conclusion.md
└── README.md
```

## Orden de ejecución

Ejecutar los scripts en este orden:

1. `01_crear_db_y_colecciones.js`
2. `02_insertar_usuarios.js`
3. `03_insertar_categorias.js`
4. `04_insertar_productos.js`
5. `05_insertar_pedidos.js`

El archivo `06_baja_logica.js` se incluye como ejemplo de actualización para baja lógica.

Aplicación de scripts en MongoDB

Los scripts de creación de colecciones, inserción de documentos y baja lógica fueron ejecutados utilizando MongoDB Compass mediante la consola MongoDB Shell (mongosh), conectada al cluster Cloud desplegado en MongoDB Atlas.

Las operaciones insertMany, updateOne y createCollection fueron utilizadas para realizar la carga inicial de datos y las pruebas correspondientes del sistema.

## Decisiones técnicas

El modelo combina Linking y Embedding:

- Linking entre `productos.categoriaId` y `categorias._id`.
- Linking entre `pedidos.usuarioId` y `usuarios._id`.
- Linking + Embedding entre `pedidos.items.productoId` y `productos._id`.

En los pedidos se almacena una copia histórica parcial del producto para conservar el precio, nombre y cantidad al momento de la compra.
