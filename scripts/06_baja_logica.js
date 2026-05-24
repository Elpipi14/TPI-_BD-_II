// Ejemplos de baja lógica
// No se eliminan documentos físicamente.

db.productos.updateOne(
  { _id: ObjectId("6829f100a1b2c3d4e5f60020") },
  {
    $set: {
      activo: false,
      deletedAt: new Date(),
      updatedAt: new Date()
    }
  }
)

db.categorias.updateOne(
  { _id: ObjectId("6829f100a1b2c3d4e5f60010") },
  {
    $set: {
      activa: false,
      deletedAt: new Date(),
      updatedAt: new Date()
    }
  }
)
