import { DRILLS } from '../coachDrills';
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
} from '../coachSession';
import { checkAnswer as lessonCheck } from '../answers';
import type { Exercise, UserAnswer } from '../exercises';
import { REAL_EN_ERRORS } from './fixtures/errorPatternsReal';

/** Los patrones que daría coach-patterns con los errores reales de producción. */
function realPatterns(): CoachPattern[] {
  return summarizePatterns(REAL_EN_ERRORS.map((r) => classifyError(r.input))).map((s) => {
    const copy = describePattern(s);
    return { ...s, title: copy.title, explain: copy.explain, pair: s.pair ?? null };
  });
}

/** Respuesta correcta de un ejercicio armado por el Coach. */
function rightAnswer(e: Exercise): UserAnswer {
  switch (e.payload.type) {
    case 'fill_blank':
    case 'translation_choice':
      return { kind: 'option', value: e.answer };
    case 'order_words':
      return { kind: 'tokens', value: e.answer.replace(/[.,!?]/g, '').split(/\s+/) };
    default:
      return { kind: 'text', value: e.answer };
  }
}

/** Una respuesta equivocada (la otra opción, o lo que había escrito). */
function wrongAnswer(e: Exercise): UserAnswer {
  const p = e.payload;
  if (p.type === 'fill_blank' || p.type === 'translation_choice') {
    return { kind: 'option', value: p.options.find((o) => o !== e.answer)! };
  }
  if (p.type === 'order_words')
    return { kind: 'tokens', value: [...(rightAnswer(e).value as string[])].reverse() };
  if (p.type === 'translate_write') return { kind: 'text', value: p.source };
  return { kind: 'text', value: 'zzzz' };
}

/** Cada ejercicio se puede responder bien y mal con el corrector de la app. */
function expectPlayable(e: Exercise) {
  expect(checkAnswer(e, rightAnswer(e)).correct).toBe(true);
  expect(checkAnswer(e, wrongAnswer(e)).correct).toBe(false);
  const p = e.payload;
  if (p.type === 'fill_blank' || p.type === 'translation_choice') {
    expect(p.options).toContain(e.answer);
    expect(new Set(p.options).size).toBe(p.options.length);
  }
  if (p.type === 'order_words') {
    expect([...p.tokens].sort()).toEqual(
      e.answer
        .replace(/[.,!?]/g, '')
        .split(/\s+/)
        .sort(),
    );
  }
}

describe('banco de ejercicios', () => {
  const all = Object.entries(DRILLS);

  it.each(all)(
    '%s: cada duelo tiene hueco, la respuesta entre las opciones y nada repetido',
    (_, set) => {
      expect(set.duels.length).toBeGreaterThanOrEqual(4);
      for (const duel of set.duels) {
        expect(duel.sentence).toMatch(/_{3}/);
        expect(duel.options).toContain(duel.answer);
        expect(new Set(duel.options).size).toBe(duel.options.length);
        expect(duel.options.length).toBeGreaterThanOrEqual(2);
        expect(duel.es.length).toBeGreaterThan(0);
      }
      expect(new Set(set.duels.map((x) => x.sentence)).size).toBe(set.duels.length);
    },
  );

  it('la ayuda en español es neutra (sin voseo ni regionalismos)', () => {
    const text = all
      .flatMap(([, s]) => [...s.duels.map((x) => x.es), ...s.builds.map((x) => x.es)])
      .join(' ');
    expect(text).not.toMatch(/\b(acá|vos|plata|chicos|tenés|querés)\b/i);
  });
});

describe('sesión con los errores reales', () => {
  const patterns = realPatterns();
  const plan = buildCoachSession(patterns, 'seed-1');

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
    expect(buildCoachSession(patterns, 'seed-1')).toEqual(plan);
    expect(buildCoachSession(patterns, 'seed-2').exercises.map((e) => e.id)).not.toEqual(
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
    );
    expect(own.exercises.length).toBeGreaterThan(0);
    own.exercises.forEach(expectPlayable);
    const types = new Set(own.exercises.map((e) => e.type));
    expect(types).toEqual(
      new Set(['translation_choice', 'complete_word', 'fill_blank', 'translate_write']),
    );
  });

  it('sin patrones: sesión vacía (la app va al diagnóstico)', () => {
    expect(buildCoachSession([], 's').exercises).toEqual([]);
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
      const plan = buildDiagnostic(level, 'seed');
      expect(plan.exercises).toHaveLength(6);
      plan.exercises.forEach(expectPlayable);
    },
  );

  it('todo bien: ningún patrón', () => {
    const plan = buildDiagnostic('intermediate', 'seed');
    const answers = plan.exercises.map((e) => ({
      exerciseId: e.id,
      correct: true,
      response: rightAnswer(e),
    }));
    expect(diagnosticPatterns(plan, answers)).toEqual([]);
  });

  it('lo que falla se vuelve patrón y arma la sesión sin repetir las preguntas', () => {
    const plan = buildDiagnostic('basic', 'seed');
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
    expect(found.map((p) => p.pattern).sort()).toEqual(['en.spanish_leak', 'en.third_person_s']);
    expect(found.find((p) => p.pattern === 'en.third_person_s')!.title).toBe(
      'Se te escapa la -s: «play» en lugar de «plays»',
    );

    const session = buildCoachSession(found, 'seed', { exclude: plan.sentences });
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
    const plan = buildDiagnostic('intermediate', 'seed');
    const e = plan.exercises[2]!;
    const [p] = diagnosticPatterns(plan, [
      { exerciseId: e.id, correct: false, response: { kind: 'option', value: 'have gone' } },
    ]);
    expect(p!.title).toBe('Mezclas el present perfect con un tiempo terminado');
  });
});

describe('antes / después', () => {
  it('cuenta sólo el primer intento de cada patrón', () => {
    const plan = buildCoachSession(realPatterns(), 'seed-1');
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
  const plan = buildCoachSession(realPatterns(), 'seed-1', { size: 40 });
  const fixOf = (type: string) =>
    plan.exercises.find((e) => e.id.includes('-fix-') && e.type === type)!;
  const text = (value: string) => ({ kind: 'text', value }) as const;

  it('traducción: la frase en español original y lo que escribió en la etiqueta', () => {
    const leak = realPatterns().filter((p) => p.pattern === 'en.spanish_leak');
    const own = buildCoachSession(leak, 'seed-1');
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
    const session = buildCoachSession(bare, 's', { size: 40 });
    expect(session.exercises.some((e) => e.id.includes('-fix-'))).toBe(false);
  });
});

describe('sesión mínima', () => {
  const patterns = realPatterns();
  const only = (...names: string[]) => patterns.filter((p) => names.includes(p.pattern));

  it('un solo patrón con banco (2 o 3 errores) ya alcanza para una sesión completa', () => {
    const one = only('en.perfect_participle');
    expect(one).toHaveLength(1);
    expect(buildCoachSession(one, 's').exercises.length).toBeGreaterThanOrEqual(
      COACH_MIN_PATTERN_SESSION,
    );
  });

  it('pocos errores sin banco (significado, ortografía) dan una sesión corta: va el diagnóstico', () => {
    const few = only('vocab_meaning', 'spelling');
    expect(few.length).toBeGreaterThan(0);
    expect(buildCoachSession(few, 's').exercises.length).toBeLessThan(COACH_MIN_PATTERN_SESSION);
  });
});
