# Conclusión

El modelo de datos desarrollado permite representar de manera organizada el funcionamiento principal de un sistema gastronómico orientado a pedidos y venta por peso.

La utilización de MongoDB como base de datos NoSQL permite trabajar con documentos flexibles, facilitando la adaptación del sistema ante futuros cambios o nuevas funcionalidades. El diseño propuesto combina referencias entre colecciones y documentos embebidos, logrando un equilibrio entre integridad, rendimiento y conservación de información histórica.

El uso de Linking permite relacionar entidades independientes como usuarios, categorías y productos, evitando duplicación innecesaria de datos. Por otro lado, el uso de Embedding dentro de la colección `pedidos` permite conservar una copia histórica de los productos adquiridos, incluyendo nombre, cantidad, precio unitario y subtotal al momento de la compra.

Además, la implementación de baja lógica en todas las colecciones evita la eliminación física de documentos, permitiendo conservar trazabilidad y registros históricos dentro del sistema.

En conclusión, la solución propuesta cumple con los requerimientos del trabajo práctico integrador y deja una base preparada para futuras ampliaciones como delivery, promociones, medios de pago, reportes de ventas, gestión de sucursales o administración de empleados.
