const fs = require('fs');
const path = require('path');

function resetDb (initial = { users: [], posts: [] }) {
  const dbPath = process.env.DB_PATH || path.resolve(process.cwd(), './db/test-db.json');
  fs.writeFileSync(dbPath, JSON.stringify(initial, null, 2));
}

module.exports = { resetDb };
