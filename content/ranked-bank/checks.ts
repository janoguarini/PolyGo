/**
 * Controles del banco de Ranked avanzado: lo que haría fallar o empeorar una partida. Los usan
 * content/__tests__/rankedBank.test.ts y scripts/build-ranked-bank-sql.ts (no escribe el SQL si hay
 * problemas).
 */
import { verdictForText } from '../../shared/answers';
import { isDescriptiveTranslation } from '../../shared/arcade';
import { hasKana, jaFold, jaTokenReading, jaTokens } from '../../shared/japanese';
import { HAN, languageConfig } from '../../shared/languages';
import { A2_EXPANSION_PATH } from '../a2-expansion';
import { B1_PATH } from '../b1';
import { B2_PATH } from '../b2';
import { DE_B1_PATH, DE_PATH } from '../de-course';
import { ES_B1_PATH, ES_PATH } from '../es-course';
import { FR_PATH } from '../fr-course';
import { CURRICULUM_PATH, type PathUnit } from '../index';
import { IT_PATH } from '../it-course';
import { JA_B1_PATH, JA_PATH, jaReadings } from '../ja-course';
import { PT_PATH } from '../pt-course';
import { ZH_PATH } from '../zh-course';
import { PLANNED_PATH } from '../planned';
import { SUPPLEMENT_PATH } from '../supplement';
import {
  RANKED_BANK_SOURCES,
  jaBankReadings,
  rankedBankSentences,
  rankedBankWords,
  type RankedBankLanguage,
} from './index';

/** Fichas permitidas en una frase del banco (Sentence Rush desde Oro: hasta 8). */
export const BANK_SENTENCE_TOKENS = { min: 3, max: 8 } as const;
/** Palabras como máximo en un texto o traducción de palabra/dicho. */
const MAX_WORD_WORDS = 7;
/**
 * Palabras como máximo en una traducción: 6 para C1; 9 para dichos (el equivalente real de un refrán es
 * una frase hecha completa: «no hay mal que por bien no venga»).
 */
const MAX_TRANSLATION_WORDS: Record<string, number> = { C1: 6, IDIOM: 9 };

/** Conectores que hacen reordenable una frase (mismas listas que REORDERABLE en shared/arcade.ts). */
const CONNECTORS: Record<RankedBankLanguage, readonly string[]> = {
  en: ['and', 'or', 'but'],
  es: ['y', 'e', 'o', 'u', 'pero'],
  fr: ['et', 'ou', 'mais'],
  it: ['e', 'ed', 'o', 'ma'],
  pt: ['e', 'ou', 'mas'],
  zh: ['和', '跟', '或者', '还是', '但是', '可是'],
  de: ['und', 'oder', 'aber'],
  ja: ['と', 'や'],
};

/** Mismo corte en fichas que content/builders.ts (tokensOf), también para los órdenes alternativos. */
const tilesOf = (s: string) =>
  s
    .replace(/[.!?。！？]+$/, '')
    .replace(/[,，]/g, '')
    .split(/\s+/)
    .filter(Boolean);

const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ');
const wordCount = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
/** Sin ¿ ¡: al cambiar el orden, el signo pasa a otra ficha y la corrección no lo mira. */
const sortedTokens = (tokens: readonly string[]) =>
  [...tokens]
    .map((t) => norm(t.replace(/[¿¡]/g, '')))
    .sort()
    .join('|');

/** Textos de las palabras de los cursos de ese idioma (todos los niveles y cursos cargados). */
export function courseWordTexts(language: RankedBankLanguage): Set<string> {
  const paths: readonly PathUnit[] = [
    ...CURRICULUM_PATH,
    ...ES_PATH,
    ...ES_B1_PATH,
    ...FR_PATH,
    ...IT_PATH,
    ...PT_PATH,
    ...ZH_PATH,
    ...DE_PATH,
    ...DE_B1_PATH,
    ...JA_PATH,
    ...JA_B1_PATH,
    ...A2_EXPANSION_PATH,
    ...B1_PATH,
    ...B2_PATH,
    ...PLANNED_PATH,
    ...SUPPLEMENT_PATH,
  ];
  const texts = new Set<string>();
  for (const u of paths) {
    const unit = u as unknown as {
      language?: string;
      unit?: { language?: string; words?: { text: string }[] };
    };
    const lang = unit.unit?.language ?? unit.language;
    if (lang && lang !== language) continue;
    for (const w of unit.unit?.words ?? []) texts.add(norm(w.text));
  }
  return texts;
}

function translationProblems(
  where: string,
  translations: Record<string, string>,
  sources: readonly string[],
) {
  const problems: string[] = [];
  for (const source of sources) {
    const t = translations[source] ?? '';
    if (!t.trim()) problems.push(`${where}: falta la traducción ${source}`);
    if (/[()]/.test(t)) problems.push(`${where} (${source}): sin paréntesis («${t}»)`);
    if (isDescriptiveTranslation(t))
      problems.push(`${where} (${source}): explicación gramatical en vez de significado («${t}»)`);
    if ((t.match(/ \/ /g) ?? []).length > 1)
      problems.push(`${where} (${source}): a lo sumo una alternativa («${t}»)`);
  }
  return problems;
}

/**
 * Romaji del japonés: una lectura por palabra, y cada palabra se lee siempre igual (acá y en el curso): la app busca la lectura por palabra, sin ver la frase.
 */
function jaReadingProblems(): string[] {
  const problems: string[] = [];
  const course = jaReadings();
  const known = new Map<string, string>();
  for (const [text, romaji] of jaBankReadings()) {
    const tokens = jaTokens(text);
    const parts = romaji.trim().split(/\s+/);
    if (tokens.length !== parts.length) {
      problems.push(
        `«${text}»: ${tokens.length} palabras y ${parts.length} lecturas («${romaji}»)`,
      );
      continue;
    }
    if (hasKana(romaji) || HAN.test(romaji)) problems.push(`«${text}»: romaji con japonés`);
    tokens.forEach((t, i) => {
      const reading = parts[i]!;
      const kana = HAN.test(t) ? undefined : (jaTokenReading(t, () => null) ?? undefined);
      const other = course.get(t) ?? known.get(t) ?? kana;
      if (other && jaFold(other) !== jaFold(reading))
        problems.push(`«${text}»: ${t} se lee «${reading}» acá y «${other}» en otro lado`);
      known.set(t, reading);
    });
  }
  return problems;
}

/** Problemas del banco de un idioma; vacío = listo. */
export function rankedBankProblems(language: RankedBankLanguage): string[] {
  const sources = RANKED_BANK_SOURCES[language];
  const problems: string[] = language === 'ja' ? jaReadingProblems() : [];
  const words = rankedBankWords(language);
  const sentences = rankedBankSentences(language);
  const course = courseWordTexts(language);

  const ids = new Set<string>();
  for (const item of [...words, ...sentences]) {
    if (ids.has(item.id)) problems.push(`id repetido: ${item.id}`);
    ids.add(item.id);
    if (!/^[a-z]{2}\.rb\.[a-z0-9.-]+$/.test(item.id)) problems.push(`id inválido: ${item.id}`);
  }

  const texts = new Map<string, string>();
  const spanish = new Map<string, string>();
  for (const w of words) {
    const where = `${w.id} «${w.text}»`;
    const key = norm(w.text);
    if (texts.has(key)) problems.push(`${where}: repetida (también ${texts.get(key)})`);
    texts.set(key, w.id);
    // Los objetos con imagen sí pueden ser palabras de los cursos (manzana, perro): es la idea.
    if (course.has(key) && !w.emoji) problems.push(`${where}: ya está en los cursos`);
    if (wordCount(w.text) > MAX_WORD_WORDS)
      problems.push(`${where}: más de ${MAX_WORD_WORDS} palabras`);
    if (/[.!?。！？]$/.test(w.text.trim())) problems.push(`${where}: sin puntuación final`);
    problems.push(...translationProblems(where, w.translations, sources));
    for (const source of sources) {
      if (wordCount(w.translations[source] ?? '') > (MAX_TRANSLATION_WORDS[w.level] ?? 6))
        problems.push(`${where} (${source}): traducción demasiado larga`);
    }
    // Dos palabras del mismo nivel con la misma traducción serían dos opciones correctas.
    const es = `${w.level}|${norm(w.translations[sources[0]!] ?? '')}`;
    if (spanish.has(es))
      problems.push(`${where}: misma traducción (${sources[0]}) que ${spanish.get(es)}`);
    spanish.set(es, w.id);
  }

  const shapes = new Map<string, string>();
  for (const s of sentences) {
    const where = `${s.id} «${s.answer}»`;
    const n = s.tokens.length;
    if (n < BANK_SENTENCE_TOKENS.min || n > BANK_SENTENCE_TOKENS.max)
      problems.push(
        `${where}: ${n} fichas (permitido ${BANK_SENTENCE_TOKENS.min}–${BANK_SENTENCE_TOKENS.max})`,
      );
    const han = languageConfig(language).script === 'han';
    // Mayúscula inicial (después de ¿ ¡), salvo en chino y japonés.
    if (
      languageConfig(language).script === 'latin' &&
      !/^\p{Lu}/u.test(s.answer.replace(/^[¿¡“"«]+/, ''))
    )
      problems.push(`${where}: mayúscula inicial`);
    if (!/[.!?。！？]$/.test(s.answer)) problems.push(`${where}: puntuación final`);
    if (!verdictForText(s.tokens.join(' '), [s.answer], false).correct)
      problems.push(`${where}: las fichas no forman la respuesta`);
    for (const alt of s.acceptedAnswers) {
      // En chino la variante guardada va sin espacios: se controla que use los mismos caracteres.
      const same = han
        ? [...alt.replace(/[。！？，\s]/g, '')].sort().join('') ===
          [...s.tokens.join('')].sort().join('')
        : sortedTokens(tilesOf(alt)) === sortedTokens(s.tokens);
      if (!same) problems.push(`${where}: el orden alternativo «${alt}» no usa las mismas fichas`);
    }
    const connectors = new Set(CONNECTORS[language]);
    if (s.tokens.some((t) => connectors.has(t.toLowerCase())) && s.acceptedAnswers.length === 0)
      problems.push(`${where}: conector sin órdenes alternativos (no saldría en Sentence Rush)`);
    const shape = s.tokens.map(norm).join(' ');
    if (shapes.has(shape)) problems.push(`${where}: mismas fichas que ${shapes.get(shape)}`);
    shapes.set(shape, s.id);
    problems.push(...translationProblems(where, s.translations, sources));
  }
  return problems;
}
