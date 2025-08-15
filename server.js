const express = require('express');
const { PrismaClient } = require('@prisma/client');
const app = express();
const prisma = new PrismaClient();

app.use(express.json());

// Obtener todos los instrumentos
app.get('/instrumentos', async (req, res) => {
  const instrumentos = await prisma.instrumento.findMany();
  res.json(instrumentos);
});

// Crear un instrumento nuevo
app.post('/instrumentos', async (req, res) => {
  const { nombre, descripcion, precio } = req.body;
  const nuevo = await prisma.instrumento.create({
    data: { nombre, descripcion, precio: parseFloat(precio) }
  });
  res.json(nuevo);
});

app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});
