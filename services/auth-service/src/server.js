const express = require('express');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 4001;
const DB_PATH = path.resolve(__dirname, '../db/users.json');

function ensureDb() {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify({ users: [] }, null, 2));
  }
}
function readDb() {
  ensureDb();
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
}
function writeDb(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}
function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
}
function nextId(arr) {
  const max = arr.reduce((m, it) => Math.max(m, it.id || 0), 0);
  return max + 1;
}

const app = express();
app.use(express.json());

// Health
app.get('/health', (_req, res) => res.json({ status: 'ok' }));

// Registro
app.post('/auth/register', (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'name, email y password son obligatorios' });
  }
  if (!isValidEmail(email)) {
    return res.status(400).json({ message: 'Email inválido' });
  }
  const db = readDb();
  const exists = db.users.some(u => u.email.toLowerCase() === String(email).toLowerCase());
  if (exists) return res.status(409).json({ message: 'El email ya está en uso' });

  const user = { id: nextId(db.users), name: String(name), email: String(email), password: String(password) };
  db.users.push(user);
  writeDb(db);
  // Nota: en producción, hashear password (bcrypt). Aquí es plano por simplicidad.
  res.status(201).json({ id: user.id, name: user.name, email: user.email });
});

// Login
app.post('/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ message: 'email y password son obligatorios' });
  }
  const db = readDb();
  const user = db.users.find(u => u.email.toLowerCase() === String(email).toLowerCase());
  if (!user || user.password !== String(password)) {
    return res.status(401).json({ message: 'Credenciales inválidas' });
  }
  const token = `token-${user.id}-${Date.now()}`; // token “dummy”
  res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
});

// 404
app.use((_req, res) => res.status(404).json({ message: 'No encontrado' }));

app.listen(PORT, () => {
  console.log(`🔐 auth-service escuchando en http://localhost:${PORT}`);
});