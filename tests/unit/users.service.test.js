const { resetDb } = require('../testUtils');
const usersService = require('../../src/services/users.service');

describe('users.service', () => {
  beforeEach(() => resetDb());

  test('crea usuario OK', () => {
    const res = usersService.create({ name: 'Alice', email: 'alice@mail.com', password: '123' });
    expect(res.data).toBeDefined();
    expect(res.data.id).toBe(1);
    expect(res.data.email).toBe('alice@mail.com');
  });

  test('falla por campos obligatorios', () => {
    const res = usersService.create({ name: 'X', email: '', password: '' });
    expect(res.status).toBe(400);
    expect(res.error).toMatch(/obligatorios/i);
  });

  test('falla por email inválido', () => {
    const res = usersService.create({ name: 'X', email: 'bad', password: '1' });
    expect(res.status).toBe(400);
    expect(res.error).toMatch(/Email inválido/i);
  });

  test('falla por email duplicado', () => {
    usersService.create({ name: 'A', email: 'dup@mail.com', password: '1' });
    const res = usersService.create({ name: 'B', email: 'dup@mail.com', password: '2' });
    expect(res.status).toBe(409);
    expect(res.error).toMatch(/ya está en uso/i);
  });
});