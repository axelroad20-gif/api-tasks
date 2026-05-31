// 404 — Ruta no encontrada
const notFound = (req, res, next) => {
  res.status(404).json({
    ok: false,
    error: `Ruta no encontrada: ${req.method} ${req.originalUrl}`
  });
};

// 500 — Error handler general
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    ok: false,
    error: 'Error interno del servidor',
    message: err.message
  });
};

module.exports = { notFound, errorHandler };