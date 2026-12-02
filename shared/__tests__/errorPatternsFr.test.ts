import {
  classifyError,
  describePattern,
  summarizePatterns,
  type ErrorInput,
} from '../coachPatterns';
import { buildDiagnostic, diagnosticPatterns } from '../coachDiagnostic';
import { buildCoachSession } from '../coachSession';
import { expectPlayable } from './fixtures/coachPlayable';
import { REAL_FR_ERRORS as REAL } from './fixtures/errorPatternsRealFr';

/** Error de francés para hispanohablantes. */
const fr = (e: Omit<ErrorInput, 'target' | 'source' | 'accepted'> & { accepted?: string[] }) =>
  ({ target: 'fr', source: 'es', accepted: [], ...e }) as ErrorInput;
const text = (value: string) => ({ kind: 'text', value }) as const;
const option = (value: string) => ({ kind: 'option', value }) as const;
const patterns = (input: ErrorInput) => classifyError(input).tags.map((t) => t.pattern);
const write = (expected: string, answer: string, accepted: string[] = []) =>
  patterns(
    fr({ type: 'translate_write', stimulus: 'x', expected, accepted, response: text(answer) }),
  );
const pick = (sentence: string, expected: string, chosen: string) =>
  patterns(
    fr({
      type: 'fill_blank',
      stimulus: sentence,
      expected,
      options: [expected, chosen],
      response: option(chosen),
    }),
  );

describe('errores reales de francés', () => {
  it.each(REAL)('$name', ({ input, expect: want }) => {
    const c = classifyError(input);
    if (Array.isArray(want)) {
      expect(c.ignored).toBeUndefined();
      expect(c.tags.map((t) => t.pattern)).toEqual(want);
    } else {
      expect(c.ignored).toBe(want.ignored);
      expect(c.tags).toEqual([]);
    }
  });

  it('las expresiones confundidas, con lo que significa cada una', () => {
    const course = { target: 'fr', source: 'es' };
    const [first] = summarizePatterns(REAL.map((r) => classifyError(r.input)));
    const copy = describePattern(first!, course);
    expect(copy.title).toMatch(/^Confundes «/);
    expect(copy.explain).toMatch(/ es /);
  });
});

describe('reglas de francés (casos típicos de hispanohablantes)', () => {
  it('passé composé: auxiliar, participio y -é / -er', () => {
    expect(write('Je suis allé au cinéma.', "j'ai allé au cinéma")).toEqual(['fr.aux_choice']);
    expect(write("J'ai parlé avec ma sœur.", 'parlé avec ma sœur')).toEqual(['fr.aux_missing']);
    expect(write("J'ai fait mes devoirs.", "j'ai fais mes devoirs")).toEqual(['fr.participle']);
    expect(write("J'ai mangé une pomme.", "j'ai manger une pomme")).toEqual(['fr.e_er']);
    expect(write('Je vais manger.', 'je vais mangé')).toEqual(['fr.e_er']);
  });

  it('persona del verbo, también regulares con el sujeto delante', () => {
    expect(write('Tu es étudiant?', 'tu est étudiant')).toEqual(['fr.verb_person']);
    expect(write('Ils parlent français.', 'ils parle français')).toEqual(['fr.verb_person']);
    expect(write('Nous avons un chat.', 'nous ont un chat')).toEqual(['fr.verb_person']);
  });

  it('género, elisión y contracciones', () => {
    expect(write('La maison est grande.', 'le maison est grande')).toEqual(['fr.gender']);
    expect(write('Elle est petite.', 'elle est petit')).toEqual(['fr.gender']);
    expect(write("L'ami de Paul.", 'le ami de paul')).toEqual(['fr.elision']);
    expect(write("J'aime le chocolat.", 'je aime le chocolat')).toEqual(['fr.elision']);
    expect(write('Je vais au cinéma.', 'je vais à le cinéma')).toEqual(['fr.contraction']);
    expect(pick('Je vais ___ cinéma.', 'au', 'à le')).toEqual(['fr.contraction']);
    expect(write('Le livre du professeur.', 'le livre de le professeur')).toEqual([
      'fr.contraction',
    ]);
  });

  it('negación y español que se cuela', () => {
    expect(write('Je ne parle pas anglais.', 'je ne parle anglais')).toEqual(['fr.negation']);
    expect(write('Je ne parle pas anglais.', 'je no parle anglais')).toEqual([
      'fr.negation',
      'fr.spanish_leak',
    ]);
    expect(write('Paul et Marie sont amis.', 'paul y marie sont amis')).toEqual([
      'fr.spanish_leak',
    ]);
    expect(write("C'est très bon.", "c'est muy bon")).toEqual(['fr.spanish_leak']);
  });

  it('ortografía: el sonido escrito como en español y los acentos', () => {
    expect(write("C'est pour toi.", "c'est pur toi")).toEqual(['fr.spelling_sounds']);
    expect(write('Et toi?', 'et tua')).toEqual(['fr.spelling_sounds']);
    expect(write('Je parle espagnol.', 'je parle español')).toEqual(['fr.spelling_sounds']);
    expect(write('Où est la gare?', 'ou est la gare')).toEqual(['fr.accent']);
  });

  it('falsos amigos', () => {
    expect(write('Je ne comprends pas.', "je n'entends pas")).toContain('fr.false_friend');
    expect(write('Cette rue est longue.', 'cette rue est large')).toEqual(['fr.false_friend']);
    expect(write('Je sors de la maison.', 'je salis de la maison')).toEqual(['fr.false_friend']);
  });

  it('lo que no es un patrón no se inventa', () => {
    expect(write('Bonjour, madame.', 'bonjour madme')).toEqual(['spelling']);
    // Saludo correcto con otra palabra: la confusión es monsieur / madame, no el saludo.
    const c = classifyError(
      fr({
        type: 'translate_write',
        stimulus: 'x',
        expected: 'Bonjour, madame.',
        response: text('bonjour monsieur'),
      }),
    );
    expect(c.tags.map((t) => t.pair)).toEqual([['monsieur', 'madame']]);
    // «parles» por «parle» sin sujeto delante: no se afirma la persona.
    expect(write('Parle plus lentement.', 'parles plus lentement')).not.toContain('fr.verb_person');
  });
});

describe('sesión', () => {
  it('con los patrones del banco: jugable y nombrando el francés', () => {
    const course = { target: 'fr', source: 'es' };
    const errs = [
      fr({
        type: 'translate_write',
        stimulus: 'Fui al cine.',
        expected: 'Je suis allé au cinéma.',
        response: text("j'ai allé au cinéma"),
      }),
      fr({
        type: 'translate_write',
        stimulus: 'Eres estudiante.',
        expected: 'Tu es étudiant.',
        response: text('tu est étudiant'),
      }),
    ];
    const found = summarizePatterns(errs.map(classifyError)).map((s) => ({
      ...s,
      ...describePattern(s, course),
      pair: s.pair ?? null,
    }));
    const plan = buildCoachSession(found, 'seed', { course });
    expect(plan.exercises.length).toBeGreaterThanOrEqual(8);
    plan.exercises.forEach(expectPlayable);
    expect(plan.exercises.map((e) => e.prompt)).toContain('Escríbelo bien en francés');
  });
});

describe('diagnóstico', () => {
  it('el falso amigo se explica con la palabra española a la que se parece', () => {
    const plan = buildDiagnostic({ target: 'fr', source: 'es' }, 'intermediate', 's')!;
    const probe = plan.exercises.find(
      (e) => e.payload.type === 'fill_blank' && e.payload.options.includes('entends'),
    )!;
    const [p] = diagnosticPatterns(plan, [
      { exerciseId: probe.id, correct: false, response: { kind: 'option', value: 'entends' } },
    ]);
    expect(p!.title).toBe('Falso amigo: «entends» significa «oigo»');
    expect(p!.explain).toBe(
      'Se parece a «entiendo», pero no es lo mismo. Para decir «entiendo»: «comprends».',
    );
  });
});
