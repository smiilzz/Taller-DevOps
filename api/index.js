const express = require('express');
const app = express();
const port = 8000;

app.get('/', (req, res) => {
  res.json({ message: 'API en Node.js funcionando correctamente para el taller' });
});

app.listen(port, () => {
  console.log(`API escuchando en el puerto ${port}`);
});