import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { ARCADE, availableKinds, sentencePool } from '../../shared/arcade';
import { COURSES, isCourseSelectable } from '../../shared/courses';
import { languageConfig } from '../../shared/languages';
import { RATING_CONFIG, getRank } from '../../shared/ranking';
import { rushLabel, rushPool } from '../../shared/wordRush';
import { trialContent } from '../../src/features/onboarding/trial/content';
import { SOURCES } from '../placement/select';
import { TRIAL_BANKS } from '../trial-bank/banks.generated';
import { DE_JA_PICTURES } from '../trial-bank/deJaPictures';
import { renderTrialBanks } from '../trial-bank/render';
import { TRIAL_SIZE, fitsButton } from '../trial-bank/select';

/**
 * Banco de la partida de prueba del registro: está al día, alcanza para una partida entera en cada curso
 * y no trae nada por encima de A1. Las 200 partidas por curso, en trialMatches1–4.test.ts.
 */

const RATING = RATING_CONFIG.initialRating;
const available = COURSES.filter((c) => isCourseSelectable(c));

it('banks.generated.ts está al día (npm run content:trial)', () => {
  const file = readFileSync(join(__dirname, '../trial-bank/banks.generated.ts'), 'utf8');
  expect(file.replace(/\r\n/g, '\n')).toBe(renderTrialBanks());
});

it('ningún texto se corta en los botones del iPhone más chico (francés y alemán son los largos)', () => {
  for (const bank of Object.values(TRIAL_BANKS)) {
    for (const [text, , , ...translations] of bank.words) {
      for (const shown of [text, ...translations.map(rushLabel)]) {
        expect({ shown, fits: fitsButton(shown) }).toEqual({ shown, fits: true });
      }
    }
  }
});

it('cubre los 35 cursos disponibles, con el rating de quien nunca jugó', () => {
  expect(available).toHaveLength(35);
  expect(getRank(RATING).label).toBe('Bronce III');
  for (const c of available) expect(TRIAL_BANKS[c.target]!.sources).toContain(c.source);
});

it.each(['de', 'ja'])('%s: las imágenes que ya tenía, sin frases', (target) => {
  const bank = TRIAL_BANKS[target]!;
  expect(bank.sentences).toHaveLength(0);
  const names = bank.words.filter((w) => w[2]).map((w) => w[0]);
  expect(names.sort()).toEqual(DE_JA_PICTURES.map((r) => r[target === 'de' ? 1 : 2]).sort());
});

describe.each(available.map((c) => [c.code, c] as const))('%s', (_, course) => {
  const content = trialContent(course);
  const ranked = languageConfig(course.target).ranked;
  const pool = rushPool(content.words, RATING);
  const sentences = sentencePool(content.sentences, course.target, RATING);

  it('palabras, imágenes y frases suficientes, todas de A1 y del curso', () => {
    // Las mismas funciones que Ranked no descartan nada: todo lo que pesa se usa.
    expect(pool).toHaveLength(content.words.length);
    expect(sentences).toHaveLength(content.sentences.length);
    expect(content.words.length).toBeGreaterThanOrEqual(100);
    expect(content.words.filter((w) => w.picture).length).toBeGreaterThanOrEqual(
      ranked ? TRIAL_SIZE.pictures : DE_JA_PICTURES.length,
    );
    expect(content.sentences).toHaveLength(ranked ? TRIAL_SIZE.sentences : 0);
    const kinds = availableKinds(pool, sentences, ARCADE, { pictures: true });
    expect([...kinds].sort()).toEqual(
      ['audio', 'connect', 'picture', 'swipe', ...(ranked ? ['sentence'] : [])].sort(),
    );

    const canonical = COURSES.find((c) => c.target === course.target && c.isDefault)!;
    const a1 = new Map(
      SOURCES[canonical.code]!.path.filter((u) => u.level === 'A1').flatMap((u) =>
        u.unit.words.map((w) => [w.text, u.unit.position] as const),
      ),
    );
    for (const w of content.words) {
      expect(w.level).toBe('A1');
      expect(w.translationEs).toBeTruthy();
      if (content.supportCourse) expect(w.support![content.supportCourse]).toBeTruthy();
      // Del A1 del curso o, sin unidad, un objeto con imagen.
      if (w.unitId) expect(a1.has(w.text)).toBe(true);
      else expect(w.picture).toBeTruthy();
    }
    for (const s of content.sentences) {
      expect(s.unitId).toMatch(/^a1-u\d\d$/);
      if (content.supportCourse) expect(s.support![content.supportCourse]).toBeTruthy();
    }
  });
});
