import { ARCADE, contentIds, createChallengeStream, sentencePool } from '../../shared/arcade';
import { COURSES, isCourseSelectable } from '../../shared/courses';
import { RATING_CONFIG } from '../../shared/ranking';
import { rushPool } from '../../shared/wordRush';
import { trialContent } from '../../src/features/onboarding/trial/content';

/** Más desafíos de los que nadie llega a responder en 60 s (uno cada 1,3 s, con tableros de 4 parejas). */
const LONGEST_MATCH = 45;

/** Azar repetible (mulberry32). */
export function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Cursos disponibles, repartidos en `parts` grupos: cada uno es un archivo de prueba y corren a la vez. */
export const coursePart = (part: number, parts: number) =>
  COURSES.filter((c) => isCourseSelectable(c))
    .filter((_, i) => i % parts === part - 1)
    .map((c) => c.code);

/** Genera `count` partidas de prueba de un curso y devuelve lo que salió mal (vacío = todo bien). */
export function trialMatchProblems(courseCode: string, count: number): string[] {
  const course = COURSES.find((c) => c.code === courseCode)!;
  const content = trialContent(course);
  const rating = RATING_CONFIG.initialRating;
  const words = rushPool(content.words, rating);
  const sentences = sentencePool(content.sentences, course.target, rating);
  const text = new Map(words.map((w) => [w.id, w.text.toLowerCase()]));
  const problems: string[] = [];
  for (let seed = 1; seed <= count; seed++) {
    const { challenges } = createChallengeStream(
      words,
      sentences,
      seeded(seed),
      { ...ARCADE, challengeCount: LONGEST_MATCH, challengeBlock: 1 },
      { pictures: true, language: course.target, noRepeat: true },
    );
    const asked = contentIds(challenges);
    const prompts = [...asked.words.map((id) => text.get(id)!), ...asked.sentences];
    const repeated = prompts.filter((x, i) => prompts.indexOf(x) !== i);
    if (repeated.length) problems.push(`azar ${seed}: se repite ${repeated.join(', ')}`);
    for (const c of challenges) {
      const size = c.kind === 'connect' ? c.left.length : 'options' in c ? c.options.length : 4;
      if (size !== 4) problems.push(`azar ${seed}: ${c.kind} con ${size}`);
    }
  }
  return problems;
}
