// Feedback de prueba para los pedidos 1 a 120 de SQL Server.
// Ejecutar: mongosh "mongodb://localhost:27017/resttec" feedback_datos_prueba.js
db.feedback.createIndex({ num_pedido: 1 }, { unique: true })

const comentarios = [
  'No fue lo que esperaba.',
  'Puede mejorar.',
  'Estuvo bien.',
  'Muy rico, llegó a tiempo.',
  'Excelente, lo pediría otra vez.',
]

for (let i = 1; i <= 120; i += 2) {
  const estrellas = 5 - ((i * 7) % 11) % 4
  const cliente = String(1 + ((i % 17) % 12)).padStart(4, '0')
  db.feedback.updateOne(
    { num_pedido: i },
    {
      $set: {
        num_pedido: i,
        cedula_cliente: `1-1001-${cliente}`,
        fecha_hora: new Date(Date.now() - (1 + (i % 30)) * 86400000),
        estrellas,
        comentario: comentarios[estrellas - 1],
      },
    },
    { upsert: true },
  )
}

print(`Documentos de feedback: ${db.feedback.countDocuments()}`)
