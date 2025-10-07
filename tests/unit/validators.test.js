const { isValidEmail } = require('../../src/services/validators');

describe('validators.isValidEmail', () => {
  test('valida emails correctos', () => {
    expect(isValidEmail('a@b.com')).toBe(true);
    expect(isValidEmail('USER+tag@mail.co')).toBe(true);
  });

  test('rechaza emails inválidos', () => {
    expect(isValidEmail('abc')).toBe(false);
    expect(isValidEmail('a@b')).toBe(false);
    expect(isValidEmail('a@.com')).toBe(false);
  });
});