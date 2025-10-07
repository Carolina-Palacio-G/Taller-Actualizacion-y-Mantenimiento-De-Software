const request = require('supertest');
const { resetDb } = require('../testUtils');
const app = require('../../src/app');

describe('API /api/posts', () => {
  beforeEach(() => resetDb());

  test('Crear post con userId válido → 201', async () => {
    const u = await request(app).post('/api/users').send({ name: 'A', email: 'a@mail.com', password: '1' }).expect(201);
    expect(u.body.id).toBe(1);

    const p = await request(app)
      .post('/api/posts')
      .send({ userId: 1, title: 'Hola', content: 'Texto' })
      .expect(201);

    expect(p.body).toMatchObject({ id: 1, userId: 1, title: 'Hola', content: 'Texto' });
  });

  test('Crear post con userId inexistente → 404', async () => {
    const res = await request(app)
      .post('/api/posts')
      .send({ userId: 999, title: 'X', content: 'Y' })
      .expect(404);
    expect(res.body.message).toMatch(/Usuario no encontrado/i);
  });

  test('Crear post con campos faltantes → 400', async () => {
    const res = await request(app)
      .post('/api/posts')
      .send({ title: 'Sin userId' })
      .expect(400);
    expect(res.body.message).toMatch(/obligatorios/i);
  });
});