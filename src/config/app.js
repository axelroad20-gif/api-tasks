const express = require('express');
const tasksRoutes = require('../routes/tasks.routes');
const { notFound, errorHandler } = require('../middlewares/error.middleware');

const app = express();

app.use(express.json());

// Rutas
app.use('/tasks', tasksRoutes);

// Middlewares de error (al final siempre)
app.use(notFound);
app.use(errorHandler);

module.exports = app;