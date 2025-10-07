const db = require('../data/db');
const { isValidEmail } = require('./validators');

function getAll () {
  const { users } = db.read();
  return users;
}

function getById (id) {
  const { users } = db.read();
  return users.find(u => u.id === id) || null;
}

function create ({ name, email, password }) {
  if (!name || !email || !password) {
    return { status: 400, error: 'name, email y password son obligatorios' };
  }
  if (!isValidEmail(email)) return { status: 400, error: 'Email inválido' };

  const data = db.read();
  const emailTaken = data.users.some(u => u.email.toLowerCase() === String(email).toLowerCase());
  if (emailTaken) return { status: 409, error: 'El email ya está en uso' };

  const newUser = {
    id: db.nextId(data.users),
    name: String(name),
    email: String(email),
    password: String(password) // Nota: solo para el ejercicio; en producción, usar hash
  };
  data.users.push(newUser);
  db.write(data);
  return { data: newUser };
}

function update (id, { name, email, password }) {
  const data = db.read();
  const idx = data.users.findIndex(u => u.id === id);
  if (idx === -1) return { status: 404, error: 'Usuario no encontrado' };

  if (!name && !email && !password) return { status: 400, error: 'Nada para actualizar' };

  if (email && !isValidEmail(email)) return { status: 400, error: 'Email inválido' };

  if (email) {
    const emailTaken = data.users.some(u => u.email.toLowerCase() === String(email).toLowerCase() && u.id !== id);
    if (emailTaken) return { status: 409, error: 'El email ya está en uso' };
    data.users[idx].email = String(email);
  }
  if (name) data.users[idx].name = String(name);
  if (password) data.users[idx].password = String(password);
  db.write(data);
  return { data: data.users[idx] };
}

function remove (id) {
  const data = db.read();
  const before = data.users.length;
  data.users = data.users.filter(u => u.id !== id);
  const changed = data.users.length !== before;
  if (changed) db.write(data);
  return changed;
}

module.exports = { getAll, getById, create, update, remove };