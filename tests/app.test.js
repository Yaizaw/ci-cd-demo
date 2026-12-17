// Pruebas de integración de la API usando supertest contra la app exportada.
// El orden de los tests mantiene el estado module-level de la data consistente.
const request = require('supertest');
const app = require('../src/app');

describe('GET /health', () => {
  test('responde 200 con status ok y timestamp ISO', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(typeof res.body.timestamp).toBe('string');
    expect(Number.isNaN(Date.parse(res.body.timestamp))).toBe(false);
  });
});

describe('GET /users', () => {
  test('responde 200 con un array de 3 usuarios', async () => {
    const res = await request(app).get('/users');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body).toHaveLength(3);
  });
});

describe('GET /users/:id', () => {
  test('responde 200 con Alice para id 1', async () => {
    const res = await request(app).get('/users/1');
    expect(res.status).toBe(200);
    expect(res.body.name).toBe('Alice');
    expect(res.body.id).toBe(1);
  });

  test('responde 404 para id inexistente', async () => {
    const res = await request(app).get('/users/999');
    expect(res.status).toBe(404);
    expect(res.body.error).toBe('User not found');
  });

  test('responde 404 para id no numérico', async () => {
    const res = await request(app).get('/users/abc');
    expect(res.status).toBe(404);
    expect(res.body.error).toBe('User not found');
  });
});

describe('POST /users', () => {
  test('crea un usuario válido y responde 201 con id asignado', async () => {
    const res = await request(app)
      .post('/users')
      .send({ name: 'Dana', email: 'dana@example.com' });
    expect(res.status).toBe(201);
    expect(res.body.name).toBe('Dana');
    expect(res.body.email).toBe('dana@example.com');
    expect(typeof res.body.id).toBe('number');
  });

  test('responde 400 si falta name o email', async () => {
    const res = await request(app).post('/users').send({ name: 'SoloNombre' });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('name and email are required');
  });
});

describe('DELETE /users/:id', () => {
  test('elimina el usuario creado por POST y responde 200', async () => {
    // El usuario creado en el POST anterior tiene id 4 (máximo existente + 1).
    const res = await request(app).delete('/users/4');
    expect(res.status).toBe(200);
    expect(res.body.name).toBe('Dana');
  });

  test('deja la lista de vuelta en 3 usuarios', async () => {
    const res = await request(app).get('/users');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(3);
  });

  test('responde 404 al eliminar un id inexistente', async () => {
    const res = await request(app).delete('/users/999');
    expect(res.status).toBe(404);
    expect(res.body.error).toBe('User not found');
  });
});
