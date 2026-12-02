import {
  classifyError,
  describePattern,
  summarizePatterns,
  type ErrorInput,
} from '../coachPatterns';
import { buildCoachSession } from '../coachSession';
import { expectPlayable } from './fixtures/coachPlayable';
import { REAL_ES_ERRORS as REAL } from './fixtures/errorPatternsRealEs';

/** Error de español para angloparlantes. */
const es = (e: Omit<ErrorInput, 'target' | 'source' | 'accepted'> & { accepted?: string[] }) =>
  ({ target: 'es', source: 'en', accepted: [], ...e }) as ErrorInput;
const text = (value: string) => ({ kind: 'text', value }) as const;
const option = (value: string) => ({ kind: 'option', value }) as const;
const course = { target: 'es', source: 'en' };
const write = (expected: string, answer: string, accepted: string[] = []) =>
  classifyError(
    es({ type: 'translate_write', stimulus: 'x', expected, accepted, response: text(answer) }),
  );
const patterns = (expected: string, answer: string, accepted: string[] = []) =>
  write(expected, answer, accepted).tags.map((t) => t.pattern);
const pick = (sentence: string, expected: string, chosen: string) =>
  classifyError(
    es({
      type: 'fill_blank',
      stimulus: sentence,
      expected,
      options: [expected, chosen],
      response: option(chosen),
    }),
  ).tags.map((t) => t.pattern);
/** El título que vería la persona para un solo error. */
const title = (expected: string, answer: string) =>
  describePattern(summarizePatterns([write(expected, answer)])[0]!, course).title;

describe('errores reales de español', () => {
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

  it('«gracias» por «por favor»: qué significa cada una, en inglés', () => {
    const [first] = summarizePatterns(REAL.map((r) => classifyError(r.input)));
    expect(first!.pair).toEqual(['gracias', 'por favor']);
    expect(describePattern(first!, course)).toEqual({
      title: 'You mix up “gracias” and “por favor”',
      explain: '“gracias” means thank you; “por favor” means please.',
    });
  });
});

describe('reglas de español (casos típicos de angloparlantes)', () => {
  it('ser / estar', () => {
    expect(patterns('Mi hermana está cansada.', 'mi hermana es cansada')).toEqual(['es.ser_estar']);
    expect(patterns('Soy de México.', 'estoy de mexico')).toEqual(['es.ser_estar']);
    // «esta» sin tilde por «es»: lo que escribió es estar.
    expect(patterns('Mi padre es médico.', 'mi padre esta medico')).toEqual(['es.ser_estar']);
    expect(pick('Lima ___ en Perú.', 'está', 'es')).toEqual(['es.ser_estar']);
    expect(title('Mi hermana está cansada.', 'mi hermana es cansada')).toBe(
      'You use “es” instead of “está”',
    );
  });

  it('género: artículos y adjetivos con un artículo, muy o ser/estar delante', () => {
    expect(patterns('La casa es grande.', 'el casa es grande')).toEqual(['es.gender']);
    expect(patterns('La sopa está fría.', 'la sopa está frío')).toEqual(['es.gender']);
    expect(patterns('Mi hermana es muy alta.', 'mi hermana es muy alto')).toEqual(['es.gender']);
    expect(patterns('Ella es inglesa.', 'ella es inglés')).toEqual(['es.gender']);
    // Con yo / tú / usted el género depende de quién habla o escucha: las dos valen.
    expect(write('Estoy cansado.', 'estoy cansada').ignored).toBe('possibly_valid');
    expect(write('¿Usted es mexicano?', 'usted es mexicana').ignored).toBe('possibly_valid');
    expect(write('Encantado.', 'encantada').ignored).toBe('possibly_valid');
    expect(pick('Es ___ problema difícil.', 'un', 'una')).toEqual(['es.gender']);
  });

  it('persona del verbo: irregulares siempre, regulares sólo con el sujeto delante', () => {
    expect(patterns('Tú eres de Chile.', 'tú es de chile')).toEqual(['es.verb_person']);
    expect(patterns('Nosotros tenemos un perro.', 'nosotros tienen un perro')).toEqual([
      'es.verb_person',
    ]);
    expect(patterns('Yo hablo español.', 'yo habla español')).toEqual(['es.verb_person']);
    expect(patterns('Ella no trabaja hoy.', 'ella no trabajo hoy')).toEqual(['es.verb_person']);
    expect(title('Tú eres de Chile.', 'tú es de chile')).toBe(
      'Wrong verb form: “es” instead of “eres”',
    );
    // Sin sujeto delante, «habla» / «hablo» no se afirma (ni como persona ni como género).
    const noSubject = patterns('Ana habla inglés.', 'ana hablo inglés');
    expect(noSubject).not.toContain('es.verb_person');
    expect(noSubject).not.toContain('es.gender');
  });

  it('por / para y subjuntivo', () => {
    expect(patterns('Este regalo es para ti.', 'este regalo es por ti')).toEqual(['es.por_para']);
    expect(pick('Gracias ___ tu ayuda.', 'por', 'para')).toEqual(['es.por_para']);
    expect(patterns('Quiero que vengas a mi fiesta.', 'quiero que vienes a mi fiesta')).toEqual([
      'es.subjunctive',
    ]);
    expect(patterns('Espero que estés bien.', 'espero que estás bien')).toEqual(['es.subjunctive']);
    expect(patterns('Quiero que tú hables con Ana.', 'quiero que tú hablas con ana')).toEqual([
      'es.subjunctive',
    ]);
    expect(patterns('Ojalá haga sol mañana.', 'ojalá hace sol mañana')).toEqual(['es.subjunctive']);
    expect(patterns('Quiero que tú vengas.', 'quiero que tú venir')).toEqual(['es.subjunctive']);
    // Sin lo que pide subjuntivo, «hable» / «habla» no se afirma como subjuntivo.
    expect(patterns('Ella habla con Ana.', 'ella hable con ana')).not.toContain('es.subjunctive');
  });

  it('pretérito / imperfecto sólo con una marca fuerte y un verbo de acción', () => {
    expect(patterns('Ayer fui al cine.', 'ayer iba al cine')).toEqual(['es.past_aspect']);
    expect(patterns('Anoche comí una pizza.', 'anoche comía una pizza')).toEqual([
      'es.past_aspect',
    ]);
    expect(
      patterns(
        'De niño jugaba al fútbol todos los días.',
        'de niño jugué al fútbol todos los días',
      ),
    ).toEqual(['es.past_aspect']);
    // Sin marca, o con un verbo de estado, los dos tiempos pueden valer: no se afirma.
    expect(patterns('Comí una pizza.', 'comía una pizza')).not.toContain('es.past_aspect');
    expect(patterns('Ayer estuve cansado.', 'ayer estaba cansado')).not.toContain('es.past_aspect');
    expect(patterns('El año pasado viví en Lima.', 'el año pasado vivía en lima')).not.toContain(
      'es.past_aspect',
    );
  });

  it('gustar al revés y sin concordar', () => {
    expect(patterns('Me gusta el café.', 'yo gusto el café')).toEqual(['es.gustar']);
    expect(patterns('Me gustan los perros.', 'me gusta los perros')).toEqual(['es.gustar']);
    expect(patterns('A mí me gusta bailar.', 'yo gusto bailar')).toEqual(['es.gustar']);
    expect(title('Me gusta el café.', 'yo gusto el café')).toBe(
      '“Gustar” works backwards: “me gusta”, not “yo gusto”',
    );
  });

  it('artículos de menos y el «un» de más con una profesión', () => {
    expect(patterns('Me gusta el café.', 'me gusta café')).toEqual(['es.article']);
    expect(patterns('Mi padre es profesor.', 'mi padre es un profesor')).toEqual(['es.article']);
    expect(title('Mi padre es profesor.', 'mi padre es un profesor')).toBe('No “un” here');
    expect(title('Me gusta el café.', 'me gusta café')).toBe('You leave out “el”');
  });

  it('falsos amigos, también de varias palabras', () => {
    expect(patterns('Estoy avergonzada.', 'estoy embarazada')).toEqual(['es.false_friend']);
    expect(patterns('Estudio en la biblioteca.', 'estudio en la librería')).toEqual([
      'es.false_friend',
    ]);
    expect(patterns('En realidad, no tengo hambre.', 'actualmente no tengo hambre')).toEqual([
      'es.false_friend',
    ]);
    expect(patterns('¿Me puedes ayudar?', 'me puedes asistir')).toEqual(['es.false_friend']);
    expect(title('Estoy avergonzada.', 'estoy embarazada')).toBe(
      'False friend: “embarazada” means “pregnant”',
    );
    // Elegir el significado: «embarazada» → «embarrassed».
    const c = classifyError(
      es({
        type: 'translation_choice',
        stimulus: 'embarazada',
        expected: 'pregnant',
        options: ['pregnant', 'embarrassed'],
        response: option('embarrassed'),
      }),
    );
    expect(c.tags.map((t) => t.pattern)).toEqual(['es.false_friend']);
  });

  it('el inglés que se cuela', () => {
    expect(patterns('Ana y Luis son amigos.', 'ana and luis son amigos')).toEqual([
      'es.english_leak',
    ]);
    expect(patterns('La casa es muy grande.', 'la casa es very grande')).toEqual([
      'es.english_leak',
    ]);
    // Toda la frase en inglés: otra frase, no un patrón.
    expect(write('Mi casa es grande.', 'my house is big').ignored).toBe('off_target');
  });

  it('acentos: al elegir es el patrón; escrito, la app ya lo perdona y no se cuenta', () => {
    expect(pick('¿Dónde ___ tu hermano?', 'está', 'esta')).toEqual(['es.accent']);
    expect(pick('___ es mi amigo.', 'Él', 'El')).toEqual(['es.accent']);
    // Escrito con otro error: sólo el otro error.
    expect(patterns('Él está cansado.', 'el es cansado')).toEqual(['es.ser_estar']);
  });

  it('ortografía con hábitos del inglés', () => {
    expect(patterns('Necesito más información.', 'necesito más information')).toEqual([
      'es.spelling_english',
    ]);
    expect(patterns('Me gusta la fotografía.', 'me gusta la photografía')).toEqual([
      'es.spelling_english',
    ]);
    expect(
      patterns('Hoy es un día especial y hace frío.', 'hoy es un día special y hace frío'),
    ).toEqual(['es.spelling_english']);
  });

  it('español válido que la esperada no cubre: se descarta', () => {
    expect(write('Yo hablo español.', 'hablo español').ignored).toBe('possibly_valid');
    expect(write('Hablo español.', 'yo hablo español').ignored).toBe('possibly_valid');
    expect(write('Ayer fui al cine.', 'fui al cine ayer').ignored).toBe('possibly_valid');
  });

  it('lo que no es un patrón no se inventa', () => {
    // Un tipeo cualquiera: ortografía, no un patrón del español.
    expect(
      patterns('Tengo dos hermanos y una hermana.', 'tengo dos hermanos y una hremana'),
    ).toEqual(['spelling']);
    // «la» delante de un verbo es pronombre: «la llamo» / «la llama» no es género.
    expect(patterns('Yo la llamo mañana.', 'yo la llama mañana')).not.toContain('es.gender');
    // «niña» por «niño» con el artículo bien: otra palabra, no el género.
    expect(patterns('El niño come pan.', 'el niña come pan')).not.toContain('es.gender');
    // Otra forma del mismo verbo: confusión, no un tipeo.
    expect(patterns('Quiero comer.', 'quiero como')).toEqual(['confusion']);
    // Un estado en otro tiempo con «ayer»: los dos valen.
    expect(write('Ayer tuve fiebre.', 'ayer tenía fiebre').ignored).toBe('possibly_valid');
    expect(write('Ayer busqué mis llaves.', 'ayer buscaba mis llaves').tags[0]?.pattern).toBe(
      'es.past_aspect',
    );
  });
});

describe('sesión', () => {
  it('con los patrones del banco: jugable, en inglés y nombrando el español', () => {
    const errs = [
      es({
        type: 'translate_write',
        stimulus: 'My sister is tired.',
        expected: 'Mi hermana está cansada.',
        response: text('mi hermana es cansada'),
      }),
      es({
        type: 'translate_write',
        stimulus: 'I like coffee.',
        expected: 'Me gusta el café.',
        response: text('yo gusto el café'),
      }),
      ...REAL.map((r) => r.input),
    ];
    const found = summarizePatterns(errs.map(classifyError)).map((s) => ({
      ...s,
      ...describePattern(s, course),
      pair: s.pair ?? null,
    }));
    const plan = buildCoachSession(found, 'seed', { course });
    expect(plan.exercises.length).toBeGreaterThanOrEqual(8);
    plan.exercises.forEach(expectPlayable);
    const prompts = plan.exercises.map((e) => e.prompt);
    expect(prompts).toContain('Write it correctly in Spanish');
    expect(prompts).toContain('Choose the right one');
    // Etiquetas en inglés.
    expect(Object.values(plan.badges).map((b) => b.label)).toContain('⚔️ ser / estar');
  });
});
