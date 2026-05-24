// Inserción de usuarios

db.usuarios.insertMany([
  {
    _id: ObjectId("6829f100a1b2c3d4e5f60001"),
    nombre: "Cliente",
    apellido: "Uno",
    email: "cliente1@email.com",
    telefono: "1122334455",
    rol: "cliente",
    direccion: {
      calle: "Av. Principal",
      numero: 1200,
      ciudad: "Buenos Aires"
    },
    activo: true,
    deletedAt: null,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId("6829f100a1b2c3d4e5f60002"),
    nombre: "Cliente",
    apellido: "Dos",
    email: "cliente2@email.com",
    telefono: "1199887766",
    rol: "cliente",
    direccion: {
      calle: "Belgrano",
      numero: 850,
      ciudad: "Buenos Aires"
    },
    activo: true,
    deletedAt: null,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId("6829f100a1b2c3d4e5f60003"),
    nombre: "Admin",
    apellido: "Sistema",
    email: "admin@gastronomia.com",
    telefono: "1100000000",
    rol: "administrador",
    direccion: null,
    activo: true,
    deletedAt: null,
    createdAt: new Date(),
    updatedAt: new Date()
  }
])
