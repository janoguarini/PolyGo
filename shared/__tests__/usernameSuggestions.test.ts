import {
  cleanPlayerName,
  isValidPlayerName,
  randomUsernames,
  suggestUsernames,
  usernameSchema,
} from '../profile';

/** Azar fijo: los tests no dependen de Math.random. */
const fixed = () => 0.5;

describe('sugerencias de nombre de usuario', () => {
  it('propone variantes parecidas, válidas y distintas del nombre pedido', () => {
    const out = suggestUsernames('juan', fixed);
    expect(out.length).toBeGreaterThanOrEqual(6);
    expect(new Set(out).size).toBe(out.length);
    for (const s of out) {
      expect(isValidPlayerName(s)).toBe(true);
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

  it('respeta mayúsculas, tildes, espacios y símbolos', () => {
    const out = suggestUsernames('  José María! ', fixed);
    for (const s of out) expect(isValidPlayerName(s)).toBe(true);
    expect(out).toContain('José María!_pro');
  });

  it('no parte un emoji al recortar', () => {
    for (const s of suggestUsernames('🔥'.repeat(20), fixed)) {
      expect(isValidPlayerName(s)).toBe(true);
      expect(s).not.toMatch(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])/);
    }
  });

  it('con un nombre muy corto igual arma sugerencias válidas', () => {
    for (const s of suggestUsernames('j', fixed)) expect(isValidPlayerName(s)).toBe(true);
  });
});

describe('nombres al azar del registro', () => {
  it('devuelve los pedidos, válidos y sin repetir', () => {
    const out = randomUsernames(5);
    expect(out).toHaveLength(5);
    expect(new Set(out).size).toBe(5);
    for (const s of out) expect(isValidPlayerName(s)).toBe(true);
  });

  it('con un azar fijo no se cuelga: devuelve lo que pudo', () => {
    expect(randomUsernames(5, fixed)).toEqual(['PixelPuma550']);
  });
});

describe('reglas del nombre de jugador (iguales a clean_player_name en la base)', () => {
  it.each(['Jano', 'Jano G', 'Martín', 'Iñaki', '李明', 'Jano.10', 'Jano🔥', 'ab', '👨‍👩‍👧 fam'])(
    'acepta «%s» tal cual',
    (name) => expect(usernameSchema.parse(name)).toBe(name),
  );

  it.each(['', ' ', 'a', 'x'.repeat(21), '\u200B\u200B\u200B', '\u3164\u3164', '\u200D\uFE0F'])(
    'rechaza %j',
    (name) => expect(usernameSchema.safeParse(name).success).toBe(false),
  );

  it('saca espacios de más, invisibles y tildes apiladas', () => {
    expect(cleanPlayerName('  Jano \u00A0  G\n')).toBe('Jano G');
    expect(cleanPlayerName('Ja\u200Bno\u202E')).toBe('Jano');
    expect(cleanPlayerName('q' + '\u0301'.repeat(10))).toBe('q\u0301\u0301');
  });
});
