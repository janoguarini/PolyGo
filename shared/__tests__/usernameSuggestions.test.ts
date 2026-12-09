import { USERNAME_REGEX, randomUsernames, suggestUsernames } from '../profile';

/** Azar fijo: los tests no dependen de Math.random. */
const fixed = () => 0.5;

describe('sugerencias de nombre de usuario', () => {
  it('propone variantes parecidas, válidas y distintas del nombre pedido', () => {
    const out = suggestUsernames('juan', fixed);
    expect(out.length).toBeGreaterThanOrEqual(6);
    expect(new Set(out).size).toBe(out.length);
    for (const s of out) {
      expect(s).toMatch(USERNAME_REGEX);
      expect(s).not.toBe('juan');
      expect(s).toContain('juan');
    }
    expect(out).toEqual(expect.arrayContaining(['juan_pro', 'the_juan', 'juan_fox']));
  });

  it('nunca pasa de 20 caracteres (recorta el nombre, no el agregado)', () => {
    const out = suggestUsernames('abcdefghijklmnopqrst', fixed);
    for (const s of out) expect(s.length).toBeLessThanOrEqual(20);
    expect(out).toContain('abcdefghijklmnop_pro');
  });

  it('normaliza tildes, mayúsculas y símbolos', () => {
    const out = suggestUsernames('  José-María! ', fixed);
    for (const s of out) expect(s).toMatch(USERNAME_REGEX);
    expect(out).toContain('josemaria_pro');
  });

  it('con un nombre muy corto igual arma sugerencias válidas', () => {
    for (const s of suggestUsernames('jo', fixed)) expect(s).toMatch(USERNAME_REGEX);
  });
});

describe('nombres al azar del registro', () => {
  it('devuelve los pedidos, válidos y sin repetir', () => {
    const out = randomUsernames(5);
    expect(out).toHaveLength(5);
    expect(new Set(out).size).toBe(5);
    for (const s of out) expect(s).toMatch(USERNAME_REGEX);
  });

  it('con un azar fijo no se cuelga: devuelve lo que pudo', () => {
    expect(randomUsernames(5, fixed)).toEqual(['wordfox5500']);
  });
});
