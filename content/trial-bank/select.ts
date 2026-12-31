import { hasKana, kanaToRomaji } from '../../shared/japanese';
import { isDescriptiveTranslation, sentencePool, translationKeys } from '../../shared/arcade';
import type { ArcadeSentence } from '../../shared/arcade';
import { COURSES, defaultCourseFor, type CourseDef } from '../../shared/courses';
import { HAN, languageConfig } from '../../shared/languages';
import { withRankedBank } from '../../shared/rankedPool';
import { RATING_CONFIG } from '../../shared/ranking';
import { readingDictionary, segmentReadings } from '../../shared/readings';
import { rushLabel, rushPool, wordLevel, type RushWord } from '../../shared/wordRush';
import { withSentenceSupport, withWordSupport } from '../../server/src/sharedPool';
import type { PathUnit } from '../index';
import { lessonExerciseId } from '../path';
import { SOURCES } from '../placement/select';
import { rankedBankSentences, rankedBankWords, type RankedBankLanguage } from '../ranked-bank';
import { PICTURE_OBJECTS } from '../ranked-bank/pictures';
import { pathSentences, unitIdOf, wordRushSentences, type WordRushLanguage } from '../word-rush';
import { EN_WORD_RUSH_SUPPORT, type WordRushSupportLanguage } from '../word-rush/en-support';
import { ES_WORD_RUSH_SUPPORT_FR } from '../word-rush/es-support';
import { ES_WORD_RUSH_SUPPORT_IT } from '../word-rush/es-support-it';
import { ES_WORD_RUSH_SUPPORT_PT } from '../word-rush/es-support-pt';
import { DE_JA_PICTURES } from './deJaPictures';
import type { TrialBank } from './types';

/**
 * Banco de la partida de prueba del registro: una muestra fija de lo que sale en una Ranked con el rating
 * inicial (Bronce III). No se escribe contenido nuevo: se arma el mismo mazo que el servidor de partidas
 * (contenido publicado del curso canónico + banco de Ranked, con las traducciones de los demás cursos),
 * pasa por rushPool / sentencePool y de ahí se toman palabras y frases repartidas por todas las unidades.
 *
 * Alemán y japonés no tienen Ranked: palabras del A1 de sus lecciones y las imágenes de deJaPictures.ts,
 * sin frases (no está revisado qué otros órdenes son correctos).
 *
 * Determinista: scripts/build-trial-bank.ts lo vuelca en banks.generated.ts y
 * content/__tests__/trialBank.test.ts falla si ese archivo quedó viejo.
 */

/** Cuánto lleva cada idioma: en 60 s no se repite nada. */
export const TRIAL_SIZE = { pictures: 32, courseWords: 88, sentences: 40 } as const;

/**
 * Lo que entra en un botón de media pantalla en el iPhone más chico (dos líneas de letra de 18): lo más
 * largo se cortaría con «…», y es la primera partida.
 */
export const BUTTON_TEXT = { total: 28, word: 14 } as const;
export const fitsButton = (text: string) =>
  text.length <= BUTTON_TEXT.total &&
  text.split(/[\s-]+/).every((part) => part.length <= BUTTON_TEXT.word);

const RATING = RATING_CONFIG.initialRating;

const a1Of = (course: CourseDef) => SOURCES[course.code]!.path.filter((u) => u.level === 'A1');

const wordsOf = (path: readonly PathUnit[]): RushWord[] =>
  path.flatMap((u) => {
    const unitId = unitIdOf(u.language, u.level, u.unit.position);
    return u.unit.words.map((w) => ({
      id: w.id,
      text: w.text,
      translationEs: w.translation,
      level: wordLevel(unitId),
      unitId,
    }));
  });

/** Frases del curso canónico, con las variantes y el banco de Word Rush: lo que lee el servidor. */
function canonicalSentences(course: CourseDef, path: readonly PathUnit[]): ArcadeSentence[] {
  // Inglés: los ejercicios agregados después a unidades ya cargadas (con id propio) no están todos
  // publicados (content/placement/select.ts, declaredIdsPublished): quedan afuera.
  const unpublished = new Set(
    SOURCES[course.code]!.declaredIdsPublished
      ? []
      : path.flatMap((u) =>
          u.lessons.flatMap((l) =>
            l.exercises.flatMap((e, i) => (e.id ? [lessonExerciseId(l, i)] : [])),
          ),
        ),
  );
  return wordRushSentences(course.target as WordRushLanguage).filter((s) => !unpublished.has(s.id));
}

/** Consigna de una frase del banco de Word Rush en un curso que no es el canónico (inglés y español). */
function wordRushSupport(course: CourseDef, id: string): string | undefined {
  if (course.target === 'en')
    return EN_WORD_RUSH_SUPPORT.get(id)?.[course.source as WordRushSupportLanguage];
  const spanish: Record<string, ReadonlyMap<string, string>> = {
    fr: ES_WORD_RUSH_SUPPORT_FR,
    it: ES_WORD_RUSH_SUPPORT_IT,
    pt: ES_WORD_RUSH_SUPPORT_PT,
  };
  return course.target === 'es' ? spanish[course.source]?.get(id) : undefined;
}

/** `count` elementos repartidos parejo a lo largo de la lista (en su orden). */
export function spread<T>(items: readonly T[], count: number): T[] {
  if (items.length <= count) return [...items];
  return Array.from({ length: count }, (_, i) => items[Math.floor((i * items.length) / count)]!);
}

const ARTICLE =
  /^(?:(?:der|die|das|ein|eine|el|la|los|las|un|una|le|les|une|il|lo|i|gli|uno|o|os|as|um|uma|the|a|an)\s+|l['’]\s*)/;

const unitNumber = (unitId: string | null | undefined) =>
  Number(/-u(\d+)$/.exec(unitId ?? '')?.[1] ?? 0);

export function buildTrialBank(target: string): TrialBank {
  const canonical = defaultCourseFor(target);
  const foreign = COURSES.filter((c) => c.target === target && c.code !== canonical.code);
  const sources = [canonical.source, ...foreign.map((c) => c.source)];
  const config = languageConfig(target);
  const path = a1Of(canonical);

  let words = wordsOf(path);
  let sentences: ArcadeSentence[] = config.ranked ? canonicalSentences(canonical, path) : [];
  for (const c of foreign) {
    words = withWordSupport(words, c.code, wordsOf(a1Of(c))).words;
    const wordRush = sentences.flatMap((s) => {
      const translation = wordRushSupport(c, s.id);
      return translation ? [{ ...s, translation }] : [];
    });
    sentences = withSentenceSupport(sentences, c.code, [
      ...pathSentences(a1Of(c)),
      ...wordRush,
    ]).sentences;
  }
  const bank = config.ranked
    ? {
        words: rankedBankWords(target as RankedBankLanguage),
        sentences: rankedBankSentences(target as RankedBankLanguage),
      }
    : { words: deJaPictureWords(target as 'de' | 'ja', sources), sentences: [] };
  const all = withRankedBank(
    { words, sentences },
    bank,
    canonical.source,
    foreign.map((c) => ({ code: c.code, sourceLanguage: c.source })),
  );

  const translations = (canonicalText: string, support?: Readonly<Record<string, string>>) =>
    [canonicalText, ...foreign.map((c) => support?.[c.code] ?? '')].map((t) => t.trim());
  const complete = (list: readonly string[]) => list.every(Boolean);

  // Sólo palabras con traducción en todos los cursos y que Ranked no descarta (usableWords).
  const seen = new Set<string>();
  const pool = rushPool(all.words, RATING).filter((w) => {
    const list = translations(w.translationEs, w.support);
    const key = w.text.trim().toLowerCase();
    if (seen.has(key) || !complete(list)) return false;
    if (
      list.some((t) => !rushLabel(t) || isDescriptiveTranslation(t) || !translationKeys(t).length)
    )
      return false;
    if (![w.text, ...list.map(rushLabel)].every(fitsButton)) return false;
    seen.add(key);
    return true;
  });
  // La misma palabra con y sin artículo («le chien» en la lección, «chien» en la imagen) o en kanji y en
  // kana (本, ほん) sería preguntar dos veces lo mismo: queda la de la imagen.
  const romaji = new Map(
    path.flatMap((u) => u.unit.words.map((w) => [w.text, w.romanization] as const)),
  );
  const bare = (w: RushWord) =>
    target === 'ja'
      ? (romaji.get(w.text) ?? kanaToRomaji(w.text)).toLowerCase()
      : w.text.trim().toLowerCase().replace(ARTICLE, '');
  const allPictures = pool.filter((w) => w.picture);
  const pictures = new Set(spread(allPictures, TRIAL_SIZE.pictures));
  const named = new Set(allPictures.map(bare));
  const course = spread(
    pool.filter((w) => !w.picture && !named.has(bare(w))),
    TRIAL_SIZE.courseWords,
  );
  const chosen = new Set([...pictures, ...course]);

  const chosenSentences = spread(
    sentencePool(all.sentences, target, RATING).filter((s) =>
      complete(translations(s.translation, s.support)),
    ),
    TRIAL_SIZE.sentences,
  );

  const result: TrialBank = {
    sources,
    words: pool
      .filter((w) => chosen.has(w))
      .map((w) => [
        w.text,
        unitNumber(w.unitId),
        w.picture ?? '',
        ...translations(w.translationEs, w.support),
      ]),
    sentences: chosenSentences.map((s) => [
      s.tokens.join('|'),
      s.answer,
      s.acceptedAnswers,
      unitNumber(s.unitId),
      ...translations(s.translation, s.support),
    ]),
  };
  const readings = readingsOf(target, path, result);
  return Object.keys(readings).length ? { ...result, readings } : result;
}

/** Las imágenes de alemán y japonés, con las traducciones de la lista de objetos de Ranked. */
function deJaPictureWords(target: 'de' | 'ja', sources: readonly string[]) {
  const column: Record<string, 2 | 3 | 4 | 5 | 6 | 7> = {
    en: 2,
    es: 3,
    pt: 4,
    it: 5,
    fr: 6,
    zh: 7,
  };
  return DE_JA_PICTURES.map(([en, de, ja]) => {
    const row = PICTURE_OBJECTS.find((r) => r[2] === en);
    if (!row) throw new Error(`sin objeto con imagen: ${en}`);
    return {
      id: `${target}.pic.${en}`,
      level: row[1],
      text: target === 'de' ? de : ja,
      translations: Object.fromEntries(sources.map((s) => [s, row[column[s]!]])),
      emoji: row[0],
    };
  });
}

/** Lecturas de lo que el banco muestra: las del vocabulario del curso, como en las lecciones. */
function readingsOf(
  target: string,
  path: readonly PathUnit[],
  bank: Pick<TrialBank, 'words' | 'sentences'>,
): Record<string, string> {
  const vocabulary = path.flatMap((u) => u.unit.words);
  const used = new Map<string, string>();
  if (languageConfig(target).script === 'han') {
    const dict = readingDictionary(vocabulary);
    const texts = [
      ...bank.words.map((w) => w[0]),
      ...bank.sentences.flatMap((s) => s[0].split('|')),
    ];
    for (const s of texts.flatMap((t) => segmentReadings(t, dict)))
      if (s.reading) used.set(s.text, s.reading);
  } else if (languageConfig(target).script === 'ja') {
    const shown = new Set(bank.words.map((w) => w[0]));
    // El kana se lee solo (jaReadings.ts), salvo lo que se escribe distinto de como suena (こんにちは).
    for (const w of vocabulary)
      if (
        shown.has(w.text) &&
        w.romanization &&
        (HAN.test(w.text) || !hasKana(w.text) || kanaToRomaji(w.text) !== w.romanization)
      )
        used.set(w.text, w.romanization);
  }
  return Object.fromEntries([...used].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)));
}

/** Un banco por idioma que se aprende, para todos los cursos disponibles. */
export function buildTrialBanks(): Record<string, TrialBank> {
  const targets = [...new Set(COURSES.map((c) => c.target))];
  return Object.fromEntries(targets.map((t) => [t, buildTrialBank(t)]));
}
