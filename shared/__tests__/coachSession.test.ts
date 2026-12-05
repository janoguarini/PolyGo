import { buildDiagnostic, diagnosticLevel, diagnosticPatterns } from '../coachDiagnostic';
import {
  classifyError,
  describePattern,
  summarizePatterns,
  type CoachPattern,
} from '../coachPatterns';
import {
  buildCoachSession,
  coachCheckAnswer as checkAnswer,
  coachProgress,
  COACH_MIN_PATTERN_SESSION,
  COACH_PATTERN_SESSION,
  rankedExercises,
  RANKED_IN_SESSION,
  type RankedMistake,
} from '../coachSession';
import { coachText } from '../coachText';
import { checkAnswer as lessonCheck } from '../answers';
import type { UserAnswer } from '../exercises';
import { expectPlayable, rightAnswer } from './fixtures/coachPlayable';
import { REAL_EN_ERRORS } from './fixtures/errorPatternsReal';

const EN_ES = { target: 'en', source: 'es' };

/** Los patrones que daría coach-patterns con los errores reales de producción. */
function realPatterns(): CoachPattern[] {
  return summarizePatterns(REAL_EN_ERRORS.map((r) => classifyError(r.input))).map((s) => {
    const copy = describePattern(s, EN_ES);
    return { ...s, title: copy.title, explain: copy.explain, pair: s.pair ?? null };
  });
}

describe('sesión con los errores reales', () => {
  const patterns = realPatterns();
  const plan = buildCoachSession(patterns, 'seed-1', { course: EN_ES });

  it('12 ejercicios de los 3 patrones principales, empezando por su error real', () => {
    expect(plan.exercises).toHaveLength(COACH_PATTERN_SESSION);
    expect(plan.patterns.map((p) => p.pattern)).toEqual([
      'en.perfect_participle',
      'en.too',
      'en.perfect_time',
    ]);
    // Su error real, en el mismo ejercicio donde se equivocó: la frase con hueco y lo que eligió.
    const first = plan.exercises[0]!;
    expect(first.prompt).toBe('Elige la correcta');
    expect(first.payload).toEqual({
      type: 'fill_blank',
      sentence: 'She has ___ three books.',
      translation: '',
      options: ['written', 'write'],
    });
    expect(first.answer).toBe('written');
    expect(plan.badges[first.id]).toEqual({ kind: 'error', label: '🎯 Antes elegiste «write»' });
    expect(plan.exercises.map((e) => e.position)).toEqual(
      Array.from({ length: 12 }, (_, i) => i + 1),
    );
    expect(new Set(plan.exercises.map((e) => e.id)).size).toBe(12);
  });

  it('cada ejercicio se puede responder bien y mal', () => {
    plan.exercises.forEach(expectPlayable);
  });

  it('cada ejercicio tiene patrón, etiqueta y la explicación de la regla', () => {
    for (const e of plan.exercises) {
      expect(plan.patternOf[e.id]).toBeDefined();
      expect(plan.badges[e.id]?.label).toBeTruthy();
      expect(e.explanation).toBeTruthy();
    }
  });

  it('es determinista por semilla', () => {
    expect(buildCoachSession(patterns, 'seed-1', { course: EN_ES })).toEqual(plan);
    expect(
      buildCoachSession(patterns, 'seed-2', { course: EN_ES }).exercises.map((e) => e.id),
    ).not.toEqual(
      plan.exercises.map((e) =>
        e.payload.type === 'fill_blank' ? e.payload.options.join() : e.id,
      ),
    );
  });

  it('los patrones sin banco usan lo propio: confusión, significado y ortografía', () => {
    const own = buildCoachSession(
      patterns.filter((p) =>
        ['confusion', 'vocab_meaning', 'spelling', 'sound_alike'].includes(p.pattern),
      ),
      's',
      { course: EN_ES },
    );
    expect(own.exercises.length).toBeGreaterThan(0);
    own.exercises.forEach(expectPlayable);
    const types = new Set(own.exercises.map((e) => e.type));
    expect(types).toEqual(
      new Set(['translation_choice', 'complete_word', 'fill_blank', 'translate_write']),
    );
  });

  it('sin patrones: sesión vacía (la app va al diagnóstico)', () => {
    expect(buildCoachSession([], 's', { course: EN_ES }).exercises).toEqual([]);
  });
});

describe('diagnóstico exprés', () => {
  it('nivel por CEFR', () => {
    expect(diagnosticLevel('A1')).toBe('basic');
    expect(diagnosticLevel(null)).toBe('basic');
    expect(diagnosticLevel('A2')).toBe('intermediate');
    expect(diagnosticLevel('b1')).toBe('intermediate');
  });

  it.each(['basic', 'intermediate'] as const)(
    '%s: 6 preguntas que se pueden responder bien y mal',
    (level) => {
      const plan = buildDiagnostic(EN_ES, level, 'seed')!;
      expect(plan.exercises).toHaveLength(6);
      plan.exercises.forEach(expectPlayable);
    },
  );

  it('todo bien: ningún patrón', () => {
    const plan = buildDiagnostic(EN_ES, 'intermediate', 'seed')!;
    const answers = plan.exercises.map((e) => ({
      exerciseId: e.id,
      correct: true,
      response: rightAnswer(e),
    }));
    expect(diagnosticPatterns(plan, answers)).toEqual([]);
  });

  it('lo que falla se vuelve patrón y arma la sesión sin repetir las preguntas', () => {
    const plan = buildDiagnostic(EN_ES, 'basic', 'seed')!;
    const answers = plan.exercises.map((e, i) => {
      if (i === 1)
        return {
          exerciseId: e.id,
          correct: false,
          response: { kind: 'option', value: 'play' } as UserAnswer,
        };
      if (i === 5)
        return {
          exerciseId: e.id,
          correct: false,
          response: { kind: 'text', value: 'mi brother is tall' } as UserAnswer,
        };
      return { exerciseId: e.id, correct: true, response: rightAnswer(e) };
    });
    const found = diagnosticPatterns(plan, answers);
    expect(found.map((p) => p.pattern).sort()).toEqual(['en.l1_leak', 'en.third_person_s']);
    expect(found.find((p) => p.pattern === 'en.third_person_s')!.title).toBe(
      'Se te escapa la -s: «play» en lugar de «plays»',
    );

    const session = buildCoachSession(found, 'seed', { course: EN_ES, exclude: plan.sentences });
    expect(session.exercises.length).toBe(COACH_PATTERN_SESSION);
    // La pregunta que falló vuelve UNA vez como «Tu error real»; los duelos del banco no la repiten.
    const sentences = session.exercises.map((e) =>
      e.payload.type === 'fill_blank' ? e.payload.sentence : '',
    );
    expect(sentences.filter((x) => x === 'She ___ tennis on Sundays.')).toHaveLength(1);
    const again = session.exercises.find(
      (e) => e.payload.type === 'fill_blank' && e.payload.sentence === 'She ___ tennis on Sundays.',
    )!;
    expect(session.badges[again.id]?.kind).toBe('error');
    session.exercises.forEach(expectPlayable);
  });

  it('el título de present perfect + «ago» tiene sentido si eligió el verbo', () => {
    const plan = buildDiagnostic(EN_ES, 'intermediate', 'seed')!;
    const e = plan.exercises[2]!;
    const [p] = diagnosticPatterns(plan, [
      { exerciseId: e.id, correct: false, response: { kind: 'option', value: 'have gone' } },
    ]);
    expect(p!.title).toBe('Mezclas el present perfect con un tiempo terminado');
  });
});

describe('antes / después', () => {
  it('cuenta sólo el primer intento de cada patrón', () => {
    const plan = buildCoachSession(realPatterns(), 'seed-1', { course: EN_ES });
    const top = plan.patterns[0]!;
    const ids = plan.exercises.filter((e) => plan.patternOf[e.id] === top.key).map((e) => e.id);
    const attempts = [
      ...ids.map((id, i) => ({ exerciseId: id, correct: i !== 0, firstTry: true })),
      { exerciseId: ids[0]!, correct: true, firstTry: false },
    ];
    const [first] = coachProgress(plan, attempts);
    expect(first).toMatchObject({
      key: top.key,
      before: 4,
      right: ids.length - 1,
      total: ids.length,
      accuracy: Math.round(((ids.length - 1) / ids.length) * 100),
      improved: true,
    });
  });
});

describe('«Corrige tu error» con su contexto real', () => {
  const plan = buildCoachSession(realPatterns(), 'seed-1', { course: EN_ES, size: 40 });
  const fixOf = (type: string) =>
    plan.exercises.find((e) => e.id.includes('-fix-') && e.type === type)!;
  const text = (value: string) => ({ kind: 'text', value }) as const;

  it('traducción: la frase en español original y lo que escribió en la etiqueta', () => {
    const leak = realPatterns().filter((p) => p.pattern === 'en.l1_leak');
    const own = buildCoachSession(leak, 'seed-1', { course: EN_ES });
    const fix = own.exercises.find((e) => e.id.includes('-fix-') && e.type === 'translate_write')!;
    expect(fix.payload).toEqual({ type: 'translate_write', source: 'Mi nombre es Ana.' });
    expect(fix.prompt).toBe('Escríbelo bien en inglés');
    expect(own.badges[fix.id]?.label).toBe('🎯 Antes: «mi name is ama»');
    expect(checkAnswer(fix, text('mi name is ama')).correct).toBe(false);
    expect(checkAnswer(fix, text('my name is ana')).correct).toBe(true);
    expect(checkAnswer(fix, text("My name's Ana.")).correct).toBe(true);
    // Un tipeo: la lección lo perdona con aviso, el Coach no (es lo que se está corrigiendo).
    expect(lessonCheck(fix, text('My nmae is Ana'))).toMatchObject({ correct: true, typo: true });
    expect(checkAnswer(fix, text('My nmae is Ana')).correct).toBe(false);
  });

  it('pregunta abierta: la pregunta original y lo que respondió', () => {
    const fix = fixOf('short_answer');
    expect(fix.payload).toEqual({
      type: 'short_answer',
      question: 'Hi, I am Tom. Nice to meet you.',
      translation: 'Antes respondiste: «nice to meet you»',
    });
    expect(checkAnswer(fix, text('nice to meet you')).correct).toBe(false);
    expect(checkAnswer(fix, text('Nice to meet you too')).correct).toBe(true);
    expect(checkAnswer(fix, text('You too!')).correct).toBe(true);
  });

  it('sin contexto (errores guardados antes) no se arma «Corrige tu error»', () => {
    const bare = realPatterns().map((p) => ({
      ...p,
      examples: p.examples.map(({ context: _context, ...rest }) => rest),
    }));
    const session = buildCoachSession(bare, 's', { course: EN_ES, size: 40 });
    expect(session.exercises.some((e) => e.id.includes('-fix-'))).toBe(false);
  });
});

describe('sesión mínima', () => {
  const patterns = realPatterns();
  const only = (...names: string[]) => patterns.filter((p) => names.includes(p.pattern));

  it('un solo patrón con banco (2 o 3 errores) ya alcanza para una sesión completa', () => {
    const one = only('en.perfect_participle');
    expect(one).toHaveLength(1);
    expect(buildCoachSession(one, 's', { course: EN_ES }).exercises.length).toBeGreaterThanOrEqual(
      COACH_MIN_PATTERN_SESSION,
    );
  });

  it('pocos errores sin banco (significado, ortografía) dan una sesión corta: va el diagnóstico', () => {
    const few = only('vocab_meaning', 'spelling');
    expect(few.length).toBeGreaterThan(0);
    expect(buildCoachSession(few, 's', { course: EN_ES }).exercises.length).toBeLessThan(
      COACH_MIN_PATTERN_SESSION,
    );
  });
});

describe('errores de Ranked en la sesión', () => {
  const ranked: RankedMistake[] = [
    { id: 1, kind: 'swipe', prompt: 'house', expected: 'casa', given: 'perro', opponent: 'Fede' },
    { id: 2, kind: 'audio', prompt: 'dog', expected: 'perro', given: 'gato', opponent: 'Fede' },
    { id: 3, kind: 'picture', prompt: '🍎', expected: 'apple', given: 'pear', opponent: 'Kiko' },
    {
      id: 4,
      kind: 'sentence',
      prompt: 'Tengo hambre',
      expected: 'I am hungry',
      given: 'hungry I am',
      opponent: null,
    },
    // Swipe rechazado: sin la propuesta, las opciones salen de las otras traducciones.
    { id: 5, kind: 'connect', prompt: 'red', expected: 'rojo', given: null, opponent: 'Ana' },
    { id: 6, kind: 'swipe', prompt: 'cat', expected: 'gato', given: null, opponent: 'Ana' },
  ];

  it('van primero (hasta 4), con su etiqueta, y la sesión sigue siendo de 12', () => {
    const plan = buildCoachSession(realPatterns(), 'seed-r', { course: EN_ES, ranked });
    expect(plan.exercises).toHaveLength(COACH_PATTERN_SESSION);
    const first = plan.exercises.slice(0, RANKED_IN_SESSION);
    expect(first.map((e) => plan.rankedOf[e.id])).toEqual([1, 2, 3, 4]);
    expect(first.map((e) => e.type)).toEqual([
      'translation_choice',
      'listen_choice',
      'image_choice',
      'order_words',
    ]);
    expect(plan.badges[first[0]!.id]).toEqual({
      kind: 'ranked',
      label: '⚔️ Fallada en Ranked vs. Fede',
    });
    expect(plan.badges[first[3]!.id]!.label).toBe('⚔️ Fallada en Ranked');
    expect(first[0]!.prompt).toBe('¿Qué significa «house»?');
    expect(first[0]!.answer).toBe('casa');
    // Lo que eligió en la partida es una de las opciones.
    expect((first[0]!.payload as { options: string[] }).options).toContain('perro');
    expect(first[3]!.payload).toMatchObject({ type: 'order_words', translation: 'Tengo hambre' });
    expect(first[3]!.answer).toBe('I am hungry');
    // Después, los patrones de siempre.
    expect(plan.badges[plan.exercises[RANKED_IN_SESSION]!.id]!.kind).not.toBe('ranked');
    expect(plan.exercises.map((e) => e.position)).toEqual(
      Array.from({ length: 12 }, (_, i) => i + 1),
    );
    plan.exercises.forEach(expectPlayable);
  });

  it('un error sin dos opciones posibles no se arma', () => {
    const solo = rankedExercises(
      [{ id: 9, kind: 'swipe', prompt: 'cat', expected: 'gato', given: null, opponent: null }],
      's',
      coachText('es'),
    );
    expect(solo).toEqual([]);
  });

  it('resultados: una fila de Ranked primero, con el primer intento', () => {
    const plan = buildCoachSession(realPatterns(), 'seed-r', { course: EN_ES, ranked });
    const ids = plan.exercises.slice(0, 4).map((e) => e.id);
    const progress = coachProgress(plan, [
      { exerciseId: ids[0]!, correct: true, firstTry: true },
      { exerciseId: ids[1]!, correct: false, firstTry: true },
      { exerciseId: ids[1]!, correct: true, firstTry: false },
      { exerciseId: ids[2]!, correct: true, firstTry: true },
      { exerciseId: ids[3]!, correct: true, firstTry: true },
    ]);
    expect(progress[0]).toMatchObject({
      key: 'ranked',
      title: 'Tus errores de Ranked',
      before: 4,
      right: 3,
      total: 4,
      accuracy: 75,
      improved: false,
    });
    expect(progress.slice(1).map((p) => p.key)).toEqual(plan.patterns.map((p) => p.key));
  });

  it('sin errores de Ranked, la sesión es la de siempre', () => {
    const a = buildCoachSession(realPatterns(), 'seed-1', { course: EN_ES });
    const b = buildCoachSession(realPatterns(), 'seed-1', { course: EN_ES, ranked: [] });
    expect(b.exercises).toEqual(a.exercises);
    expect(b.rankedOf).toEqual({});
    expect(coachProgress(b, []).map((p) => p.key)).toEqual(b.patterns.map((p) => p.key));
  });
});
