const usersService = require('../services/users.service');

async function getAll (req, res) {
  const users = usersService.getAll();
  res.json(users);
}

async function getById (req, res) {
  const id = Number(req.params.id);
  const user = usersService.getById(id);
  if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });
  res.json(user);
}

async function create (req, res) {
  const { name, email, password } = req.body || {};
  const result = usersService.create({ name, email, password });
  if (result.error) return res.status(result.status).json({ message: result.error });
  res.status(201).json(result.data);
}

async function update (req, res) {
  const id = Number(req.params.id);
  const { name, email, password } = req.body || {};
  const result = usersService.update(id, { name, email, password });
  if (result.error) return res.status(result.status).json({ message: result.error });
  res.json(result.data);
}

async function remove (req, res) {
  const id = Number(req.params.id);
  const ok = usersService.remove(id);
  if (!ok) return res.status(404).json({ message: 'Usuario no encontrado' });
  res.status(204).send();
}

module.exports = { getAll, getById, create, update, remove };