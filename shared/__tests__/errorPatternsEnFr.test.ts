import {
  classifyError,
  coachKit,
  describePattern,
  summarizePatterns,
  type ErrorInput,
  type PatternSummary,
} from '../coachPatterns';
import { buildCoachSession } from '../coachSession';
import { FRENCH_LEAK } from '../errorPatternsEnFr';
import { englishCollisions } from './fixtures/englishCourseWords';
import { expectPlayable } from './fixtures/coachPlayable';

/**
 * Inglés para quien habla francés. Al 2026-12-02 no hay errores reales del curso en producción
 * (nadie inscripto): todos los casos son típicos, escritos a mano.
 */
const course = { target: 'en', source: 'fr' };
const NNBSP = ' ';
const en = (e: Omit<ErrorInput, 'target' | 'source' | 'accepted'> & { accepted?: string[] }) =>
  ({ ...course, accepted: [], ...e }) as ErrorInput;
const text = (value: string) => ({ kind: 'text', value }) as const;
const option = (value: string) => ({ kind: 'option', value }) as const;
const write = (expected: string, answer: string, accepted: string[] = []) =>
  classifyError(
    en({ type: 'translate_write', stimulus: 'x', expected, accepted, response: text(answer) }),
  );
const patterns = (expected: string, answer: string, accepted: string[] = []) =>
  write(expected, answer, accepted).tags.map((t) => t.pattern);
const pick = (sentence: string, expected: string, chosen: string) =>
  classifyError(
    en({
      type: 'fill_blank',
      stimulus: sentence,
      expected,
      options: [expected, chosen],
      response: option(chosen),
    }),
  ).tags.map((t) => t.pattern);
const title = (expected: string, answer: string) =>
  describePattern(summarizePatterns([write(expected, answer)])[0]!, course).title;
const fr = (s: string) => s.replace(/ ([?!:;»])/g, `${NNBSP}$1`).replace(/« /g, `«${NNBSP}`);

describe('inglés para francófonos (casos típicos)', () => {
  it('falsos amigos del francés', () => {
    expect(patterns('I currently live in Lyon.', 'i actually live in lyon')).toEqual([
      'en.false_friend',
    ]);
    expect(patterns('Wait for me at the corner.', 'wait for me at the coin')).toEqual([
      'en.false_friend',
    ]);
    expect(patterns('I have a meeting at ten.', 'i have a reunion at ten')).toEqual([
      'en.false_friend',
    ]);
    expect(pick('Good ___ with your exam!', 'luck', 'chance')).toEqual(['en.false_friend']);
    expect(title('I currently live in Lyon.', 'i actually live in lyon')).toBe(
      fr('Faux ami : « actually » ne veut pas dire « actuellement »'),
    );
    expect(title('Wait for me at the corner.', 'wait for me at the coin')).toBe(
      fr('Faux ami : en anglais, « coin », c’est autre chose'),
    );
  });

  it('el francés que se cuela', () => {
    expect(patterns('My brother is tall.', 'mon brother is tall')).toEqual(['en.l1_leak']);
    expect(patterns('I like bread and cheese.', 'i like bread et cheese')).toEqual(['en.l1_leak']);
    expect(patterns('I am very tired.', 'i am très tired')).toEqual(['en.l1_leak']);
    expect(pick('___, I am ready.', 'Yes', 'Oui')).toEqual(['en.l1_leak']);
    expect(title('My brother is tall.', 'mon brother is tall')).toBe(
      fr('Le français s’invite : « mon » au lieu de « my »'),
    );
    // Toda la frase en francés: otra frase, no un patrón.
    expect(write('My brother is tall.', 'mon frère est grand').ignored).toBe('off_target');
  });

  it('calcos del francés: deux fois, articles, moi aussi', () => {
    expect(patterns('I have been to England twice.', 'i have been to england two times')).toEqual([
      'en.twice',
    ]);
    expect(title('I have been to England twice.', 'i have been to england two times')).toBe(
      fr('Tu traduis « deux fois » mot à mot'),
    );
    expect(patterns('I am a teacher.', 'i am teacher')).toEqual(['en.article']);
    expect(patterns('I like music.', 'i like the music')).toEqual(['en.article']);
    expect(patterns('Nice to meet you too.', 'nice to meet you')).toEqual(['en.too']);
  });

  it('el núcleo del inglés funciona igual, con textos en francés', () => {
    expect(patterns('She plays tennis.', 'she play tennis')).toEqual(['en.third_person_s']);
    expect(pick('She has ___ to the supermarket.', 'gone', 'went')).toEqual([
      'en.perfect_participle',
    ]);
    expect(title('She plays tennis.', 'she play tennis')).toBe(
      fr('Tu oublies le -s : « play » au lieu de « plays »'),
    );
  });

  it('ninguna palabra «francesa» es también inglesa (todo el curso A1–B2)', () => {
    expect(englishCollisions(FRENCH_LEAK)).toEqual([]);
  });

  it('todos los textos del kit: espacio fino antes de : ! ? ; y dentro de « »', () => {
    const kit = coachKit(course)!;
    const summary = (pattern: string, g: string, e: string): PatternSummary => ({
      key: pattern,
      pattern,
      count: 2,
      score: 2,
      pair: [g, e],
      examples: [{ given: g, expected: e, givenText: g, expectedText: e }],
    });
    const texts = [
      ...Object.keys(kit.catalog).flatMap((p) =>
        [
          summary(p, 'coin', 'corner'),
          summary(p, 'actually', 'currently'),
          summary(p, '', 'a'),
        ].flatMap((s) => Object.values(describePattern(s, course))),
      ),
      ...Object.values(kit.short),
      ...Object.values(kit.drills).flatMap((d) => [
        ...d.duels.map((x) => x.help),
        ...d.builds.map((x) => x.help),
      ]),
      ...(['basic', 'intermediate'] as const).flatMap((l) =>
        kit.probes[l].map((p) => (p.kind === 'choice' ? p.help : p.source)),
      ),
    ];
    for (const s of texts) {
      expect([s, / [?!:;»]/.test(s), /« /.test(s)]).toEqual([s, false, false]);
      // Lo que no lleva espacio delante tampoco: «Bonjour!».
      expect([s, /[^\s —(][?!;»]/.test(s)]).toEqual([s, false]);
    }
  });
});

describe('sesión', () => {
  it('con los patrones del banco: jugable y en francés', () => {
    const errs = [
      en({
        type: 'translate_write',
        stimulus: 'Actuellement, j’habite à Lyon.',
        expected: 'I currently live in Lyon.',
        response: text('i actually live in lyon'),
      }),
      en({
        type: 'translate_write',
        stimulus: 'Mon frère est grand.',
        expected: 'My brother is tall.',
        response: text('mon brother is tall'),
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
    expect(plan.exercises.map((e) => e.prompt)).toContain('Écris-le correctement en anglais');
  });
});
