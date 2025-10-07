const request = require('supertest');
const { resetDb } = require('../testUtils');
const app = require('../../src/app');

describe('API /api/users', () => {
  beforeEach(() => resetDb());

  test('POST /api/users → 201 Created', async () => {
    const res = await request(app)
      .post('/api/users')
      .send({ name: 'Bob', email: 'bob@mail.com', password: 'secret' })
      .expect(201);

    expect(res.body).toHaveProperty('id', 1);
    expect(res.body).toHaveProperty('email', 'bob@mail.com');
  });

  test('POST /api/users con email duplicado → 409', async () => {
    await request(app).post('/api/users').send({ name: 'Bob', email: 'bob@mail.com', password: 'x' });
    const res = await request(app)
      .post('/api/users')
      .send({ name: 'Otro', email: 'bob@mail.com', password: 'y' })
      .expect(409);
    expect(res.body.message).toMatch(/ya está en uso/i);
  });

  test('POST /api/users con campos faltantes → 400', async () => {
    const res = await request(app)
      .post('/api/users')
      .send({ name: 'Bob' })
      .expect(400);
    expect(res.body.message).toMatch(/obligatorios/i);
  });
});
