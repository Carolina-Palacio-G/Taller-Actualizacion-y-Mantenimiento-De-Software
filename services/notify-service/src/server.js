const express = require('express');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 4002;
const DB_PATH = path.resolve(__dirname, '../db/notifications.json');

function ensureDb() {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify({ notifications: [] }, null, 2));
  }
}
function readDb() {
  ensureDb();
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
}
function writeDb(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}
function nextId(arr) {
  const max = arr.reduce((m, it) => Math.max(m, it.id || 0), 0);
  return max + 1;
}

const app = express();
app.use(express.json());

// Health
app.get('/health', (_req, res) => res.json({ status: 'ok' }));

// Notificar (simulado)
app.post('/notify', (req, res) => {
  const { to, subject, message } = req.body || {};
  if (!to || !subject || !message) {
    return res.status(400).json({ message: 'to, subject y message son obligatorios' });
  }

  const db = readDb();
  const notif = {
    id: nextId(db.notifications),
    to: String(to),
    subject: String(subject),
    message: String(message),
    at: new Date().toISOString()
  };
  db.notifications.push(notif);
  writeDb(db);

  // En producción podrías integrar un proveedor real (email/SMS). Aquí solo se guarda en archivo.
  res.status(202).json({ accepted: true, id: notif.id });
});

// 404
app.use((_req, res) => res.status(404).json({ message: 'No encontrado' }));

app.listen(PORT, () => {
  console.log(`📣 notify-service escuchando en http://localhost:${PORT}`);
});
