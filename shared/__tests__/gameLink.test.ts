import { gameLink, parseGameCode } from '../gameLink';

describe('enlace de partida', () => {
  it('https a la página /jugar con el código en mayúsculas', () => {
    expect(gameLink('ab12cd')).toBe('https://polygoidiomas.com/jugar/?c=AB12CD');
  });

  it('acepta sólo códigos de 6 caracteres', () => {
    expect(parseGameCode('ab12cd')).toBe('AB12CD');
    expect(parseGameCode([' AB-12CD '])).toBe('AB12CD');
    expect(parseGameCode('ABC')).toBeNull();
    expect(parseGameCode(undefined)).toBeNull();
  });
});
