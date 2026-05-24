// Inserción de productos

db.productos.insertMany([
  {
    _id: ObjectId("6829f100a1b2c3d4e5f60020"),
    nombre: "Comida por peso",
    descripcion: "Variedad de comidas caseras vendidas por kilogramo.",
    categoriaId: ObjectId("6829f100a1b2c3d4e5f60010"),
    tipoVenta: "peso",
    unidadMedida: "kg",
    precio: 8500,
    stock: 50,
    disponible: true,
    activo: true,
    deletedAt: null,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId("6829f100a1b2c3d4e5f60021"),
    nombre: "Milanesa con puré",
    descripcion: "Milanesa de carne acompañada con puré de papas.",
    categoriaId: ObjectId("6829f100a1b2c3d4e5f60011"),
    tipoVenta: "unidad",
    unidadMedida: "unidad",
    precio: 4500,
    stock: 20,
    disponible: true,
    activo: true,
    deletedAt: null,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId("6829f100a1b2c3d4e5f60022"),
    nombre: "Empanada de carne",
    descripcion: "Empanada casera de carne cortada a cuchillo.",
    categoriaId: ObjectId("6829f100a1b2c3d4e5f60011"),
    tipoVenta: "unidad",
    unidadMedida: "unidad",
    precio: 900,
    stock: 80,
    disponible: true,
    activo: true,
    deletedAt: null,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId("6829f100a1b2c3d4e5f60023"),
    nombre: "Gaseosa 500ml",
    descripcion: "Bebida gaseosa individual.",
    categoriaId: ObjectId("6829f100a1b2c3d4e5f60012"),
    tipoVenta: "unidad",
    unidadMedida: "unidad",
    precio: 1500,
    stock: 40,
    disponible: true,
    activo: true,
    deletedAt: null,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId("6829f100a1b2c3d4e5f60024"),
    nombre: "Flan casero",
    descripcion: "Postre individual de flan con dulce de leche.",
    categoriaId: ObjectId("6829f100a1b2c3d4e5f60013"),
    tipoVenta: "unidad",
    unidadMedida: "unidad",
    precio: 1800,
    stock: 15,
    disponible: true,
    activo: true,
    deletedAt: null,
    createdAt: new Date(),
    updatedAt: new Date()
  }
])
