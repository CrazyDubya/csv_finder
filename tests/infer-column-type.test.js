const { inferColumnType } = require('../utils.js');

describe('inferColumnType: only decimal numbers are numbers', () => {
  test('hex, binary and octal codes are strings (they get a filter dropdown)', () => {
    expect(inferColumnType(['0x1A', '0xFF'])).toBe('string');
    expect(inferColumnType(['0b11', '0o7'])).toBe('string');
  });

  test('whitespace-only values are not numbers', () => {
    expect(inferColumnType(['  ', '\t'])).toBe('string');
  });

  test('ordinary decimal numbers are still numbers', () => {
    expect(inferColumnType(['12', '007', '3.5', '-4', '+2', '.5', '1e3', '2.5E-2'])).toBe('number');
  });

  test('mixed numeric and text stays string; dates and empties unchanged', () => {
    expect(inferColumnType(['12', 'abc'])).toBe('string');
    expect(inferColumnType(['2024-01-31', '2024-02-01'])).toBe('date');
    expect(inferColumnType(['', ''])).toBe('string');
  });
});
