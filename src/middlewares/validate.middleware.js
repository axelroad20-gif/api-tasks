// Valida que el body de POST tenga 'title' como string
const validateCreate = (req, res, next) => {
  const { title } = req.body;
  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({
      ok: false,
      error: 'El campo "title" es obligatorio y debe ser texto'
    });
  }
  next();
};

// Valida tipos en PUT/PATCH
const validateUpdate = (req, res, next) => {
  const { done, title } = req.body;

  if (title !== undefined && (typeof title !== 'string' || title.trim() === '')) {
    return res.status(400).json({
      ok: false,
      error: 'El campo "title" debe ser texto no vacío'
    });
  }

  if (done !== undefined && typeof done !== 'boolean') {
    return res.status(400).json({
      ok: false,
      error: 'El campo "done" debe ser booleano (true/false)'
    });
  }

  next();
};

module.exports = { validateCreate, validateUpdate };