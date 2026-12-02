/**
 * Lo que tiene que cumplir CADA curso del Coach por patrones (corre sobre todos los kits
 * registrados, así un curso nuevo queda cubierto solo).
 */
import { buildDiagnostic, diagnosticPatterns } from '../coachDiagnostic';
import { kitCourses, type DrillSet } from '../coachKits';
import { coachKit, PATTERN_COURSES, type CoachPattern } from '../coachPatterns';
import { buildCoachSession } from '../coachSession';
import { COACH_TEXT, coachText, type CoachText } from '../coachText';
import { hasPatternCopy } from '../errorPatternCatalog';
import type { PatternSummary } from '../errorPatterns';
import { expectPlayable, rightAnswer, wrongAnswer } from './fixtures/coachPlayable';

const courses = kitCourses().map((key) => {
  const [target, source] = key.split('<') as [string, string];
  return { key, target, source };
});

/** Español neutro: nada de voseo ni regionalismos. */
const VOSEO =
  /(?<!\p{L})(acá|vos|plata|chicos|tenés|querés|podés|sabés|sos|decís|mirá|fijate)(?!\p{L})/iu;

/** Un patrón tal como llegaría del servidor, sin ejemplos (sólo el banco). */
const bankPattern = (pattern: string): CoachPattern => ({
  key: pattern,
  pattern,
  count: 2,
  title: 't',
  explain: 'e',
  pair: null,
  examples: [],
});

it('en<es sigue siendo un curso con patrones', () => {
  expect(PATTERN_COURSES).toContain('en<es');
});

describe.each(courses)('$key', (course) => {
  const kit = coachKit(course)!;
  const drills = Object.entries(kit.drills) as [string, DrillSet][];
  const probePatterns = (['basic', 'intermediate'] as const).flatMap((level) =>
    kit.probes[level].flatMap((p) => (p.kind === 'choice' ? [p.pattern] : [])),
  );

  it('tiene reglas propias y se muestra', () => {
    expect(PATTERN_COURSES).toContain(course.key);
  });

  it('los textos del Coach existen en el idioma de la persona', () => {
    expect(COACH_TEXT[course.source]).toBeDefined();
  });

  it('cada patrón del banco y del diagnóstico tiene título, explicación y etiqueta corta', () => {
    for (const pattern of new Set([...drills.map(([k]) => k), ...probePatterns])) {
      expect([pattern, hasPatternCopy(pattern, course)]).toEqual([pattern, true]);
      expect([pattern, Boolean(kit.short[pattern])]).toEqual([pattern, true]);
    }
  });

  it.each(drills)(
    '%s: duelos con hueco, la respuesta entre las opciones y nada repetido',
    (_, set) => {
      expect(set.duels.length).toBeGreaterThanOrEqual(4);
      for (const duel of set.duels) {
        expect(duel.sentence).toMatch(/_{3}/);
        expect(duel.options).toContain(duel.answer);
        expect(new Set(duel.options).size).toBe(duel.options.length);
        expect(duel.options.length).toBeGreaterThanOrEqual(2);
        expect(duel.help.length).toBeGreaterThan(0);
      }
      expect(new Set(set.duels.map((x) => x.sentence)).size).toBe(set.duels.length);
    },
  );

  it.each(drills)('%s: sólo con el banco ya arma una sesión jugable', (pattern) => {
    const plan = buildCoachSession([bankPattern(pattern)], 'seed', { course, size: 40 });
    expect(plan.exercises.length).toBeGreaterThanOrEqual(4);
    plan.exercises.forEach(expectPlayable);
  });

  it.each(['basic', 'intermediate'] as const)(
    'diagnóstico %s: 6 preguntas jugables; fallarlas da patrones con texto propio',
    (level) => {
      const plan = buildDiagnostic(course, level, 'seed')!;
      expect(plan.exercises).toHaveLength(6);
      plan.exercises.forEach(expectPlayable);
      const fallback = coachText(course.source).fallbackTitle;
      const found = diagnosticPatterns(
        plan,
        plan.exercises.map((e) => ({ exerciseId: e.id, correct: false, response: wrongAnswer(e) })),
        10,
      );
      expect(found.length).toBeGreaterThan(0);
      for (const p of found) expect(p.title).not.toBe(fallback);
      // Y todo bien: ningún patrón.
      expect(
        diagnosticPatterns(
          plan,
          plan.exercises.map((e) => ({
            exerciseId: e.id,
            correct: true,
            response: rightAnswer(e),
          })),
        ),
      ).toEqual([]);
    },
  );

  if (course.source === 'es') {
    it('la ayuda en español es neutra (sin voseo ni regionalismos)', () => {
      const help = [
        ...drills.flatMap(([, s]) => [
          ...s.duels.map((x) => x.help),
          ...s.builds.map((x) => x.help),
        ]),
        ...(['basic', 'intermediate'] as const).flatMap((l) =>
          kit.probes[l].map((p) => (p.kind === 'choice' ? p.help : p.source)),
        ),
      ].join(' ');
      expect(help).not.toMatch(VOSEO);
    });
  }

  if (course.target === 'es') {
    it('las frases en español son neutras (sin voseo ni regionalismos)', () => {
      const spanish = [
        ...drills.flatMap(([, s]) => [
          ...s.duels.flatMap((x) => [x.sentence, ...x.options]),
          ...s.builds.map((x) => x.sentence),
        ]),
        ...(['basic', 'intermediate'] as const).flatMap((l) =>
          kit.probes[l].flatMap((p) =>
            p.kind === 'choice' ? [p.sentence, p.answer, ...p.wrong] : [p.answer, ...p.accepted],
          ),
        ),
      ].join(' ');
      expect(spanish).not.toMatch(VOSEO);
    });

    it('las frases para armar no llevan ¿ ni ¡ (quedarían pegados a una ficha)', () => {
      for (const [, s] of drills) for (const b of s.builds) expect(b.sentence).not.toMatch(/[¿¡]/);
    });
  }
});

describe('textos fijos por idioma', () => {
  const summary: PatternSummary = {
    key: 'k',
    pattern: 'confusion',
    count: 1,
    score: 1,
    pair: ['a', 'b'],
    examples: [{ given: 'a', expected: 'b', givenText: 'x a', expectedText: 'x b' }],
  };
  /** Todo lo que puede mostrar un idioma, ya armado. */
  const rendered = (t: CoachText): string[] => [
    t.q('x'),
    t.lang('en'),
    t.pick,
    t.build,
    t.spell,
    t.meaning('x'),
    t.answerIn('en'),
    t.writeFixIn('en'),
    t.writeIn('en'),
    t.youAnswered('x'),
    t.badgeError,
    t.badgeBefore('x'),
    t.badgeChose('x'),
    t.spellHint('x'),
    t.yourPattern,
    ...Object.values(t.short),
    ...Object.values(t.generic).flatMap((c) => Object.values(c(summary, 'en'))),
    t.fallbackTitle,
    t.times(1),
    t.times(3),
  ];

  it('los 5 idiomas tienen los mismos patrones genéricos', () => {
    const keys = Object.keys(COACH_TEXT.es!.generic).sort();
    for (const t of Object.values(COACH_TEXT)) expect(Object.keys(t.generic).sort()).toEqual(keys);
  });

  it('español neutro', () => {
    expect(rendered(COACH_TEXT.es!).join(' ')).not.toMatch(VOSEO);
  });

  it('francés: espacio fino antes de : ! ? y dentro de « »', () => {
    for (const s of rendered(COACH_TEXT.fr!)) {
      expect([s, /[^ ][?!:;»]/.test(s)]).toEqual([s, false]);
      expect([s, /«[^ ]/.test(s)]).toEqual([s, false]);
    }
  });

  it('nombra el idioma que se aprende', () => {
    expect(COACH_TEXT.es!.answerIn('it')).toBe('¿Qué responderías en italiano?');
    expect(COACH_TEXT.en!.writeFixIn('es')).toBe('Write it correctly in Spanish');
    expect(COACH_TEXT.it!.writeIn('en')).toBe('Scrivilo in inglese');
  });
});
