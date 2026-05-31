const fs = require('fs');
const path = require('path');

const DATA_PATH = path.join(__dirname, '../data/tasks.json');

// Helpers para leer y escribir el JSON
const readTasks = () => JSON.parse(fs.readFileSync(DATA_PATH, 'utf-8'));
const writeTasks = (tasks) => fs.writeFileSync(DATA_PATH, JSON.stringify(tasks, null, 2));

// GET /tasks — Listar todas
const getAll = (req, res) => {
  const tasks = readTasks();
  res.status(200).json({ ok: true, data: tasks });
};

// GET /tasks/:id — Obtener por id
const getById = (req, res) => {
  const tasks = readTasks();
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).json({ ok: false, error: 'Tarea no encontrada' });
  res.status(200).json({ ok: true, data: task });
};

// POST /tasks — Crear
const create = (req, res) => {
  const tasks = readTasks();
  const { title, description = '', done = false, priority = 'media' } = req.body;

  const newTask = {
    id: tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1,
    title,
    description,
    done,
    priority
  };

  tasks.push(newTask);
  writeTasks(tasks);
  res.status(201).json({ ok: true, data: newTask });
};

// PUT /tasks/:id — Actualizar completo
const update = (req, res) => {
  const tasks = readTasks();
  const index = tasks.findIndex(t => t.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ ok: false, error: 'Tarea no encontrada' });

  const { title, description, done, priority } = req.body;
  tasks[index] = { ...tasks[index], title, description, done, priority };
  writeTasks(tasks);
  res.status(200).json({ ok: true, data: tasks[index] });
};

// DELETE /tasks/:id — Eliminar
const remove = (req, res) => {
  const tasks = readTasks();
  const index = tasks.findIndex(t => t.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ ok: false, error: 'Tarea no encontrada' });

  tasks.splice(index, 1);
  writeTasks(tasks);
  res.status(204).send();
};

module.exports = { getAll, getById, create, update, remove };