const db = require('../data/db');
const usersService = require('./users.service');

function getAll () {
  const { posts } = db.read();
  return posts;
}

function getById (id) {
  const { posts } = db.read();
  return posts.find(p => p.id === id) || null;
}

function create ({ userId, title, content }) {
  if (!userId || !title || !content) {
    return { status: 400, error: 'userId, title y content son obligatorios' };
  }
  const user = usersService.getById(Number(userId));
  if (!user) return { status: 404, error: 'Usuario no encontrado' };

  const data = db.read();
  const newPost = {
    id: db.nextId(data.posts),
    userId: Number(userId),
    title: String(title),
    content: String(content)
  };
  data.posts.push(newPost);
  db.write(data);
  return { data: newPost };
}

function update (id, { title, content }) {
  const data = db.read();
  const idx = data.posts.findIndex(p => p.id === id);
  if (idx === -1) return { status: 404, error: 'Post no encontrado' };

  if (!title && !content) return { status: 400, error: 'Nada para actualizar' };

  if (title) data.posts[idx].title = String(title);
  if (content) data.posts[idx].content = String(content);
  db.write(data);
  return { data: data.posts[idx] };
}

function remove (id) {
  const data = db.read();
  const before = data.posts.length;
  data.posts = data.posts.filter(p => p.id !== id);
  const changed = data.posts.length !== before;
  if (changed) db.write(data);
  return changed;
}

module.exports = { getAll, getById, create, update, remove };