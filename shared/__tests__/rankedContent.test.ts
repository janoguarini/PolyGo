/**
 * Ranked fase 2: el contenido lo decide el rango (mezcla de niveles CEFR), con distractores parecidos
 * y frases más largas desde Oro. Ver RANKED_LEVEL_MIX en shared/wordRush.ts.
 */
import { ARCADE, createChallengeStream, sentencePool, sentenceTokensFor } from '../arcade';
import { TIERS } from '../ranking';
import {
  RANKED_LEVEL_MIX,
  closeDistractors,
  rushLevelMix,
  rushPool,
  type RushWord,
} from '../wordRush';

const ALL = new Set(['A1', 'A2', 'B1', 'B2']);
const rating = (id: string) => Math.max(TIERS.find((t) => t.id === id)!.minRating, 150);
const round = (m: Map<string, number>) =>
  Object.fromEntries([...m].map(([k, v]) => [k, Math.round(v * 100) / 100]));

/** Generador con semilla (mulberry32). */
function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** `n` palabras de un nivel, en 3 unidades, sin traducciones repetidas. */
const words = (level: string, n: number): RushWord[] =>
  Array.from({ length: n }, (_, i) => ({
    id: `${level}-${i}`,
    text: `${level.toLowerCase()}word${i}`,
    translationEs: `${level.toLowerCase()}palabra${i}`,
    level,
    unitId: `${level.toLowerCase()}-u0${(i % 3) + 1}`,
  }));
const BANK = [...words('A1', 60), ...words('A2', 60), ...words('B1', 60), ...words('B2', 60)];

describe('mezcla de niveles por rango', () => {
  it('cada rango suma 1 y es más difícil que el anterior (nivel medio creciente)', () => {
    const order = ['A1', 'A2', 'B1', 'B2', 'C1', 'IDIOM'];
    let previous = -1;
    for (const tier of TIERS) {
      const mix = RANKED_LEVEL_MIX[tier.id];
      const total = Object.values(mix).reduce((a, b) => a + (b ?? 0), 0);
      expect(total).toBeCloseTo(1, 5);
      const mean = Object.entries(mix).reduce((s, [l, w]) => s + order.indexOf(l) * (w ?? 0), 0);
      expect(mean).toBeGreaterThan(previous);
      previous = mean;
    }
  });

  it('inglés (A1–B2): Oro es mayormente A2/B1; Platino B1/B2', () => {
    expect(round(rushLevelMix(rating('gold'), ALL))).toEqual({ A1: 0.1, A2: 0.5, B1: 0.4 });
    expect(round(rushLevelMix(rating('platinum'), ALL))).toEqual({ A2: 0.2, B1: 0.5, B2: 0.3 });
  });

  it('sin C1 ni dichos todavía: su peso baja al nivel más alto que hay (B2)', () => {
    expect(round(rushLevelMix(rating('grandmaster'), ALL))).toEqual({ B2: 1 });
    expect(round(rushLevelMix(rating('emerald'), ALL))).toEqual({ B1: 0.35, B2: 0.65 });
  });

  it('un idioma sólo con A1/A2 (francés): Oro pasa el B1 al A2', () => {
    const fr = new Set(['A1', 'A2']);
    expect(round(rushLevelMix(rating('gold'), fr))).toEqual({ A1: 0.1, A2: 0.9 });
    expect(round(rushLevelMix(rating('diamond'), fr))).toEqual({ A2: 1 });
  });

  it('nunca hacia arriba: un Bronce sin A1 no recibe A2', () => {
    expect(rushLevelMix(rating('bronze'), new Set(['A2', 'B1'])).size).toBe(0);
  });
});

describe('el mazo respeta los pesos', () => {
  it('Oro: ~10 % A1, ~50 % A2, ~40 % B1 aunque haya igual cantidad de cada nivel', () => {
    const r = rating('gold');
    const pool = rushPool(BANK, r);
    expect(new Set(pool.map((w) => w.level))).toEqual(new Set(['A1', 'A2', 'B1']));
    const counts = new Map<string, number>();
    const byId = new Map(pool.map((w) => [w.id, w]));
    for (let seed = 1; seed <= 40; seed++) {
      const stream = createChallengeStream(pool, [], seeded(seed), ARCADE, {
        levelMix: rushLevelMix(r, ALL),
      });
      stream.ensure(60);
      for (const c of stream.challenges) {
        if (c.kind !== 'swipe' && c.kind !== 'audio') continue;
        const level = byId.get(c.wordId)!.level!;
        counts.set(level, (counts.get(level) ?? 0) + 1);
      }
    }
    const total = [...counts.values()].reduce((a, b) => a + b, 0);
    const share = (l: string) => (counts.get(l) ?? 0) / total;
    expect(share('A1')).toBeGreaterThan(0.05);
    expect(share('A1')).toBeLessThan(0.16);
    expect(share('A2')).toBeGreaterThan(0.42);
    expect(share('A2')).toBeLessThan(0.58);
    expect(share('B1')).toBeGreaterThan(0.32);
    expect(share('B1')).toBeLessThan(0.48);
  });

  it('Bronce: sólo A1 y la misma secuencia de siempre (un solo nivel = mazo sin pesos)', () => {
    const pool = rushPool(BANK, 150);
    expect(pool.every((w) => w.level === 'A1')).toBe(true);
    const a = createChallengeStream(pool, [], seeded(3), ARCADE, {
      levelMix: rushLevelMix(150, ALL),
    });
    const b = createChallengeStream(pool, [], seeded(3), ARCADE);
    expect(a.challenges).toEqual(b.challenges);
  });
});

describe('distractores parecidos desde Oro', () => {
  it('closeDistractors se activa en Oro', () => {
    expect(closeDistractors(rating('silver'))).toBe(false);
    expect(closeDistractors(rating('gold'))).toBe(true);
  });

  it('las opciones de Audio y la «mentira» de Swipe salen del mismo nivel que la respuesta', () => {
    const r = rating('gold');
    const pool = rushPool(BANK, r);
    const byText = new Map(pool.map((w) => [w.translationEs, w]));
    const byId = new Map(pool.map((w) => [w.id, w]));
    const sameLevelShare = (close: boolean) => {
      let same = 0;
      let total = 0;
      for (let seed = 1; seed <= 30; seed++) {
        const stream = createChallengeStream(pool, [], seeded(seed), ARCADE, {
          levelMix: rushLevelMix(r, ALL),
          closeDistractors: close,
        });
        stream.ensure(60);
        for (const c of stream.challenges) {
          const level = 'wordId' in c ? byId.get(c.wordId)?.level : undefined;
          if (c.kind === 'audio') {
            for (const option of c.options) {
              if (option === c.options[c.correctOption]) continue;
              total++;
              if (byText.get(option)?.level === level) same++;
            }
          } else if (c.kind === 'swipe' && !c.truthful) {
            total++;
            if (byText.get(c.candidate)?.level === level) same++;
          }
        }
      }
      return same / total;
    };
    expect(sameLevelShare(true)).toBeGreaterThan(0.95);
    expect(sameLevelShare(false)).toBeLessThan(0.7);
  });
});

describe('frases según el rango', () => {
  it('hasta Plata 3–6 fichas; desde Oro hasta 8', () => {
    expect(sentenceTokensFor(rating('silver'))).toEqual({ min: 3, max: 6 });
    expect(sentenceTokensFor(rating('gold'))).toEqual({ min: 3, max: 8 });
  });

  it('una frase B1 de 8 fichas entra en Oro y no en Plata', () => {
    const tokens = ['I', 'would', 'have', 'called', 'you', 'if', 'I', 'knew'];
    const b1 = Array.from({ length: 10 }, (_, i) => ({
      id: `b1-${i}`,
      tokens: [...tokens.slice(0, 7), `knew${i}`],
      answer: [...tokens.slice(0, 7), `knew${i}`].join(' '),
      acceptedAnswers: [],
      translation: `te habría llamado ${i}`,
      unitId: 'b1-u02',
    }));
    expect(sentencePool(b1, 'en', rating('silver'))).toHaveLength(0);
    expect(sentencePool(b1, 'en', rating('gold'))).toHaveLength(10);
  });
});
