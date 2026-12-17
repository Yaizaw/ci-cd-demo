// Rutas de usuarios delegando en la capa de datos.
const express = require('express');
const {
  getUsers,
  getUserById,
  addUser,
  removeUser,
} = require('../data');

const router = express.Router();

// Lista completa de usuarios.
router.get('/', (req, res) => {
  res.json(getUsers());
});

// Usuario por id (id no numérico o inexistente => 404).
router.get('/:id', (req, res) => {
  const user = getUserById(req.params.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  return res.json(user);
});

// Creación de usuario con validación básica del body.
router.post('/', (req, res) => {
  const { name, email } = req.body || {};
  if (!name || !email) {
    return res.status(400).json({ error: 'name and email are required' });
  }
  const user = addUser({ name, email });
  if (!user) {
    return res.status(400).json({ error: 'name and email are required' });
  }
  return res.status(201).json(user);
});

// Eliminación de usuario por id.
router.delete('/:id', (req, res) => {
  const removed = removeUser(req.params.id);
  if (!removed) {
    return res.status(404).json({ error: 'User not found' });
  }
  return res.json(removed);
});

module.exports = router;
