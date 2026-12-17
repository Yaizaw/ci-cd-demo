// Capa de datos en memoria con array semilla y funciones de acceso.
// Las rutas usan estas funciones y nunca manipulan el array directamente.

let users = [
  { id: 1, name: 'Alice', email: 'alice@example.com' },
  { id: 2, name: 'Bob', email: 'bob@example.com' },
  { id: 3, name: 'Charlie', email: 'charlie@example.com' },
];

// Devuelve todos los usuarios.
function getUsers() {
  return users;
}

// Devuelve un usuario por id o undefined si no existe (id no numérico incluido).
function getUserById(id) {
  const parsed = Number(id);
  if (Number.isNaN(parsed) || !Number.isInteger(parsed)) {
    return undefined;
  }
  return users.find((user) => user.id === parsed);
}

// Crea un usuario. Devuelve null si falta name o email.
function addUser({ name, email }) {
  if (!name || !email) {
    return null;
  }
  const maxId = users.reduce((max, user) => Math.max(max, user.id), 0);
  const user = { id: maxId + 1, name, email };
  users.push(user);
  return user;
}

// Elimina un usuario por id. Devuelve el usuario eliminado o null.
function removeUser(id) {
  const parsed = Number(id);
  if (Number.isNaN(parsed) || !Number.isInteger(parsed)) {
    return null;
  }
  const index = users.findIndex((user) => user.id === parsed);
  if (index === -1) {
    return null;
  }
  return users.splice(index, 1)[0];
}

module.exports = { getUsers, getUserById, addUser, removeUser };
