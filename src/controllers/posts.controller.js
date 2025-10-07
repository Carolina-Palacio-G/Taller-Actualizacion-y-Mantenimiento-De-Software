const postsService = require('../services/posts.service');

async function getAll (req, res) {
  const posts = postsService.getAll();
  res.json(posts);
}

async function getById (req, res) {
  const id = Number(req.params.id);
  const post = postsService.getById(id);
  if (!post) return res.status(404).json({ message: 'Post no encontrado' });
  res.json(post);
}

async function create (req, res) {
  const { userId, title, content } = req.body || {};
  const result = postsService.create({ userId, title, content });
  if (result.error) return res.status(result.status).json({ message: result.error });
  res.status(201).json(result.data);
}

async function update (req, res) {
  const id = Number(req.params.id);
  const { title, content } = req.body || {};
  const result = postsService.update(id, { title, content });
  if (result.error) return res.status(result.status).json({ message: result.error });
  res.json(result.data);
}

async function remove (req, res) {
  const id = Number(req.params.id);
  const ok = postsService.remove(id);
  if (!ok) return res.status(404).json({ message: 'Post no encontrado' });
  res.status(204).send();
}

module.exports = { getAll, getById, create, update, remove };