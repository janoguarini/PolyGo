import { TIERS } from '@shared/ranking';

import { INTERFACE_LANGUAGES } from '@/i18n';

import { storyContent, streakPhrase, type StoryAchievement } from '../story/content';
import { canDraw, ink, measure } from '../story/glyphs';
import { STORY_WIDTH, storyScene, wrap, type StoryLayer } from '../story/scene';

const STREAKS = [3, 7, 14, 30, 50, 100, 150, 200, 250, 300, 350, 365, 400, 450, 500, 550, 600, 650];
const LONG = [700, 730, 750, 1000, 1095, 3650];
const LANGUAGES = ['en', 'it', 'pt', 'zh', 'fr', 'es', 'de', 'ja'];

const achievements = (language: string): StoryAchievement[] => [
  ...[...STREAKS, ...LONG].map((days) => ({ kind: 'streak' as const, days, language })),
  { kind: 'win', language },
  ...TIERS.slice(1).map((t) => ({ kind: 'rank' as const, tier: t.id, language })),
];

/** La caja de un trazo sin girar (los puntos de control también cuentan: es un poco más grande). */
function box(d: string) {
  const n = d.match(/-?\d+(\.\d+)?/g)!.map(Number);
  const xs = n.filter((_, i) => i % 2 === 0);
  const ys = n.filter((_, i) => i % 2 === 1);
  return {
    left: Math.min(...xs),
    right: Math.max(...xs),
    top: Math.min(...ys),
    bottom: Math.max(...ys),
  };
}
/** Los textos: trazos sin girar y sin arcos (el cartel los tiene), salvo los adornos del fondo. */
const texts = (layers: StoryLayer[]) =>
  layers.filter(
    (l): l is Extract<StoryLayer, { type: 'path' }> =>
      l.type === 'path' && !l.transform && !/[aL]\d+ \d+ 0/.test(l.d) && l.d.includes('Q'),
  );

describe('historias de logros', () => {
  it.each(INTERFACE_LANGUAGES)('todo entra y queda fuera de lo que tapa Instagram (%s)', (ui) => {
    for (const language of LANGUAGES) {
      for (const a of achievements(language)) {
        const content = storyContent(a, ui, 'unnombremuylargo2027');
        for (const value of Object.values(content).flat()) {
          if (
            typeof value === 'string' &&
            value !== 'streak' &&
            value !== 'rank' &&
            value !== 'win'
          )
            expect(canDraw(value.replace(/\|/g, ' '), 'black')).toBe(true);
        }
        const drawn = texts(storyScene(content).layers);
        expect(drawn.length).toBeGreaterThan(4);
        for (const layer of drawn) {
          const b = box(layer.d);
          expect(b.left).toBeGreaterThanOrEqual(60);
          expect(b.right).toBeLessThanOrEqual(STORY_WIDTH - 60);
          expect(b.top).toBeGreaterThanOrEqual(250);
          expect(b.bottom).toBeLessThanOrEqual(1920 - 340);
        }
      }
    }
  });

  it('el @usuario se achica, nunca se corta; sin él, el lugar queda vacío', () => {
    const at = (username: string | null) =>
      storyScene(storyContent({ kind: 'win', language: 'en' }, 'es', username)).layers;
    const short = at('jano');
    const long = at('WWWWWWWWWWWWWWWWWWWW');
    expect(short).toHaveLength(long.length);
    expect(at(null)).toHaveLength(short.length - 1);
    const name = box((long[3] as Extract<StoryLayer, { type: 'path' }>).d);
    expect(name.right - name.left).toBeLessThanOrEqual(420);
    // Letras que Montserrat no tiene: las escribe el teléfono.
    expect(at('学生').some((l) => l.type === 'text' && l.text === '@学生')).toBe(true);
  });

  it('pasados los dos años: cada año su número y cada 50 días vuelven las frases de 400 a 700', () => {
    const phrases = { 400: 'a', 450: 'b', 500: 'c', 550: 'd', 600: 'e', 650: 'f', 700: 'g' };
    const at = (d: number) => streakPhrase(d, phrases, (n) => `${n} años`);
    expect([750, 800, 850, 900, 950, 1000, 1050, 1100].map(at).join('')).toBe('abcdefga');
    expect(at(1095)).toBe('3 años');
    expect(at(3650)).toBe('10 años');
  });

  it('no corta una oración a la mitad y respeta los cortes elegidos a mano', () => {
    expect(wrap('Perdí la cuenta. Mentira.', 58, 452, 3).rows).toEqual([
      'Perdí la cuenta.',
      'Mentira.',
    ]);
    expect(wrap('Hasta mi|almohada|me corrige.', 58, 452, 3).rows).toHaveLength(3);
  });

  it('cada racha lleva su fuego; de 50 en adelante, el del día 7', () => {
    const fire = (days: number) =>
      storyScene(storyContent({ kind: 'streak', days, language: 'en' }, 'es', null)).layers[0];
    expect([3, 7, 14, 30, 50, 365, 1000].map((d) => (fire(d) as { name: string }).name)).toEqual([
      'fire3',
      'fire7',
      'fire14',
      'fire30',
      'fire7',
      'fire7',
      'fire7',
    ]);
  });

  it('mide la tinta de verdad', () => {
    const h = ink('H');
    expect(h.bottom).toBeCloseTo(0, 2);
    expect(-h.top).toBeGreaterThan(0.65);
    expect(measure('HH')).toBeCloseTo(measure('H') * 2);
  });
});
