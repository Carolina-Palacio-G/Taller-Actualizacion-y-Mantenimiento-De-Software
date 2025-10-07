const fs = require('fs');
const path = require('path');

const RESOLVED_DB_PATH = process.env.DB_PATH
  ? (path.isAbsolute(process.env.DB_PATH) ? process.env.DB_PATH : path.resolve(process.cwd(), process.env.DB_PATH))
  : path.resolve(__dirname, '../../db/db.json');

function ensureFile () {
  const dir = path.dirname(RESOLVED_DB_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(RESOLVED_DB_PATH)) {
    const initial = { users: [], posts: [] };
    fs.writeFileSync(RESOLVED_DB_PATH, JSON.stringify(initial, null, 2));
  }
}

function read () {
  ensureFile();
  const raw = fs.readFileSync(RESOLVED_DB_PATH, 'utf-8');
  return JSON.parse(raw);
}

function write (data) {
  fs.writeFileSync(RESOLVED_DB_PATH, JSON.stringify(data, null, 2));
}

function nextId (arr) {
  const max = arr.reduce((m, item) => Math.max(m, item.id || 0), 0);
  return max + 1;
}

module.exports = { read, write, nextId, DB_PATH: RESOLVED_DB_PATH };
