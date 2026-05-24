// Inserción de pedidos

db.pedidos.insertMany([
  {
    _id: ObjectId("6829f100a1b2c3d4e5f60030"),
    usuarioId: ObjectId("6829f100a1b2c3d4e5f60001"),
    items: [
      {
        productoId: ObjectId("6829f100a1b2c3d4e5f60020"),
        nombre: "Comida por peso",
        tipoVenta: "peso",
        cantidad: 0.750,
        unidad: "kg",
        precioUnitario: 8500,
        subtotal: 6375
      },
      {
        productoId: ObjectId("6829f100a1b2c3d4e5f60023"),
        nombre: "Gaseosa 500ml",
        tipoVenta: "unidad",
        cantidad: 1,
        unidad: "unidad",
        precioUnitario: 1500,
        subtotal: 1500
      }
    ],
    total: 7875,
    estado: "pendiente",
    metodoPago: "efectivo",
    activo: true,
    deletedAt: null,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId("6829f100a1b2c3d4e5f60031"),
    usuarioId: ObjectId("6829f100a1b2c3d4e5f60002"),
    items: [
      {
        productoId: ObjectId("6829f100a1b2c3d4e5f60021"),
        nombre: "Milanesa con puré",
        tipoVenta: "unidad",
        cantidad: 2,
        unidad: "unidad",
        precioUnitario: 4500,
        subtotal: 9000
      },
      {
        productoId: ObjectId("6829f100a1b2c3d4e5f60024"),
        nombre: "Flan casero",
        tipoVenta: "unidad",
        cantidad: 1,
        unidad: "unidad",
        precioUnitario: 1800,
        subtotal: 1800
      }
    ],
    total: 10800,
    estado: "en_preparacion",
    metodoPago: "transferencia",
    activo: true,
    deletedAt: null,
    createdAt: new Date(),
    updatedAt: new Date()
  }
])
