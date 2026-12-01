import { parseChallengeCode } from '../challengeCode';

describe('parseChallengeCode', () => {
  it('el código tipeado, en mayúsculas y sin espacios', () => {
    expect(parseChallengeCode('abc234')).toBe('ABC234');
    expect(parseChallengeCode('ABC 23')).toBe('ABC23');
    expect(parseChallengeCode('')).toBe('');
  });

  it('el link del desafío', () => {
    expect(parseChallengeCode('polygo://challenge/xk7p2m')).toBe('XK7P2M');
  });

  it('el mensaje entero que se comparte', () => {
    const message =
      '¡Te desafío en PolyGo! 60 segundos de duelo en inglés, tú contra mí. Entra con el código HQ4RZT (Amigos → ¡Desafiar! → Tengo un código) o toca: https://polygoidiomas.com';
    expect(parseChallengeCode(message)).toBe('HQ4RZT');
  });

  it('el mensaje con link: manda el link', () => {
    expect(parseChallengeCode('Código WWWWWW o toca polygo://challenge/ABC234')).toBe('ABC234');
  });

  it('texto largo sin código reconocible: los primeros 6 caracteres', () => {
    expect(parseChallengeCode('hola que tal')).toBe('HOLAQU');
  });
});
