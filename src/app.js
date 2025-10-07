const express = require('express');
const cors = require('cors');
const postsRouter = require('./routes/posts.routes');
const usersRouter = require('./routes/users.routes');

const app = express();
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/posts', postsRouter);
app.use('/api/users', usersRouter);

// 404
app.use((req, res) => {
  res.status(404).json({ message: 'Recurso no encontrado' });
});

module.exports = app;