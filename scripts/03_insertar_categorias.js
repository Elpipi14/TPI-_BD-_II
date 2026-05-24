// Inserción de categorías

db.categorias.insertMany([
  {
    _id: ObjectId("6829f100a1b2c3d4e5f60010"),
    nombre: "Comida por peso",
    descripcion: "Productos vendidos según el peso solicitado por el cliente.",
    activa: true,
    deletedAt: null,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId("6829f100a1b2c3d4e5f60011"),
    nombre: "Platos principales",
    descripcion: "Comidas elaboradas vendidas por unidad.",
    activa: true,
    deletedAt: null,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId("6829f100a1b2c3d4e5f60012"),
    nombre: "Bebidas",
    descripcion: "Bebidas frías disponibles para acompañar los pedidos.",
    activa: true,
    deletedAt: null,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId("6829f100a1b2c3d4e5f60013"),
    nombre: "Postres",
    descripcion: "Postres y productos dulces.",
    activa: true,
    deletedAt: null,
    createdAt: new Date(),
    updatedAt: new Date()
  }
])
