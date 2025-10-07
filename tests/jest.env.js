const fs = require('fs');
const path = require('path');

const DB_TEST_PATH = path.resolve(process.cwd(), './db/test-db.json');
process.env.DB_PATH = DB_TEST_PATH;

// Asegura que el archivo de test exista antes de cargar módulos
const dir = path.dirname(DB_TEST_PATH);
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
if (!fs.existsSync(DB_TEST_PATH)) {
  fs.writeFileSync(DB_TEST_PATH, JSON.stringify({ users: [], posts: [] }, null, 2));
}
