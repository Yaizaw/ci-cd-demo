// App Express exportada para supertest; escucha solo al ejecutarse directamente.
const express = require('express');
const usersRouter = require('./routes/users');

const app = express();

app.use(express.json());

// Endpoint de salud usado por el HEALTHCHECK de Docker y el deploy simulado.
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/users', usersRouter);

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
  });
}

module.exports = app;
