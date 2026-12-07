import { LANGUAGES, languageConfig, VISIBLE_LANGUAGES } from '../../shared/languages';
import { ALL_COURSES } from '../../shared/courses';
import { TTS_VOICES } from '../../shared/tts';
import { isHiddenCourseItem, visibleCosmetics } from '../../shared/cosmetics';
import { isGermanContent } from '../../shared/answers';
import { ITEM_REGISTRY_PATH, registryCatalog } from '../comprehension';
import { COURSES, CURRICULUM_PATH } from '../index';
import { DE_COURSE, DE_PATH } from '../de-course';
import { deLemmas, deProblems, deWritingProblems } from '../de-checks';
import { AUTHORED_ID } from '../ids-lock';

/**
 * Alemán A1 U1–U17 y A2 U1–U13 (docs/DE_A1_A2.md). Oculto en la app hasta una versión futura.
 */

const a1 = DE_COURSE.find((l) => l.level === 'A1')!;
const a2 = DE_COURSE.find((l) => l.level === 'A2')!;
const exercises = DE_COURSE.flatMap((l) =>
  l.units.flatMap((u) => u.unit.lessons.flatMap((x) => x.exercises)),
);

describe('alemán A1 y A2 (content/de-course.ts)', () => {
  it('pasa todas las reglas', () => {
    expect(deProblems()).toEqual([]);
    expect(deWritingProblems()).toEqual([]);
  });

  it('el idioma existe pero está oculto: sin curso, sin Ranked y sin niveles', () => {
    const de = languageConfig('de');
    expect([de.code, de.status, de.ranked, de.speechLocale, [...de.levels]]).toEqual([
      'de',
      'hidden',
      false,
      'de-DE',
      [],
    ]);
    expect(LANGUAGES.map((l) => l.code)).toContain('de');
    expect(VISIBLE_LANGUAGES.map((l) => l.code)).not.toContain('de');
    expect(ALL_COURSES.some((c) => c.target === 'de')).toBe(false);
    expect(TTS_VOICES.de?.googleLocale).toBe('de-DE');
  });

  it('A1 es U1–U17 y A2 es U1–U13, fuera de COURSES y de CURRICULUM_PATH', () => {
    expect(a1.units.map((u) => u.unit.position)).toEqual(
      Array.from({ length: 17 }, (_, i) => i + 1),
    );
    expect(a2.units.map((u) => u.unit.position)).toEqual(
      Array.from({ length: 13 }, (_, i) => i + 1),
    );
    expect(COURSES.some((c) => c.language === 'de')).toBe(false);
    expect(CURRICULUM_PATH.some((p) => p.language === 'de')).toBe(false);
  });

  it('cada unidad tiene 10 lecciones en el camino (5 escritas y 5 repasos generados)', () => {
    expect(DE_PATH).toHaveLength(30);
    for (const p of DE_PATH) expect(p.lessons).toHaveLength(10);
  });

  it('todos los ejercicios escritos tienen su id definitivo y están en el registro', () => {
    for (const e of exercises) {
      expect(e.id).toMatch(AUTHORED_ID);
      if (!e.id) continue;
      expect(e.id.startsWith('de.ex.')).toBe(true);
    }
    expect(new Set(exercises.map((e) => e.id)).size).toBe(exercises.length);
    expect(ITEM_REGISTRY_PATH.filter((p) => p.language === 'de')).toHaveLength(30);
    const items = new Set(registryCatalog().items.map((i) => i.id));
    for (const e of exercises) expect(items.has(e.id ?? '')).toBe(true);
  });

  it('la flexión regular viene de la forma enseñada', () => {
    expect(deLemmas('wohnst')).toContain('wohnen');
    expect(deLemmas('fährst')).toContain('fahren');
    expect(deLemmas('brüder')).toContain('bruder');
    expect(deLemmas('ärztin')).toContain('arzt');
    expect(deLemmas('kleinen')).toContain('klein');
    expect(deLemmas('katze')).not.toContain('kind');
  });

  it('el Zorro Alemán no aparece en Personalizar mientras el alemán esté oculto (salvo a quien lo tenga)', () => {
    const ids = (owned: string[]) => visibleCosmetics('skin', new Set(owned)).map((c) => c.id);
    expect(ids([])).not.toContain('skin-german');
    expect(ids([])).toContain('skin-spanish');
    expect(ids(['skin-german'])).toContain('skin-german');
    expect(isHiddenCourseItem({ id: 'skin-french', source: 'course' })).toBe(false);
  });

  it('la ortografía alemana del corrector sólo reconoce ids de alemán', () => {
    expect(isGermanContent('de.ex.e19yrwfuhau9b0')).toBe(true);
    expect(isGermanContent('de-a1-u01-l01-e01')).toBe(true);
    expect(isGermanContent('fr.ex.o9jf6r7edsp958')).toBe(false);
    expect(isGermanContent('a1-u01-l01-e01')).toBe(false);
    expect(isGermanContent('desk')).toBe(false);
  });
});
