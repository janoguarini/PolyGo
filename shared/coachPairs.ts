/**
 * Más frases para los temas de dos palabras («am» con «are», «goodbye» no es «sí»): no tienen un banco
 * escrito a mano porque cada persona confunde un par distinto. Salen de lo ya publicado en su curso
 * (coach_pair_phrases) y se quita una de las dos palabras.
 *
 * Regla para no corregir algo que está bien: la traducción, que se ve debajo, tiene que nombrar el
 * significado de la palabra correcta y no el de la otra. Si las dos significan lo mismo, no hay frases.
 */
import { duel, type DrillSet, type Duel } from './coachKits';
import { HAN } from './languages';

export interface PairPhrases {
  words: { text: string; meanings: string[] }[];
  phrases: { text: string; translation: string }[];
}

/** Temas que son un par de palabras. */
export const PAIR_PATTERNS: ReadonlySet<string> = new Set([
  'confusion',
  'sound_alike',
  'vocab_meaning',
]);

const plain = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[¿?¡!.,;:«»"“”]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/** «la madre» → madre: el curso guarda algunas palabras con su artículo; el error viene sin él. */
const bare = (s: string) =>
  s.replace(
    /^(?:(?:the|an?|to|el|la|los|las|una?|le|les|une|il|lo|gli|i|uno|os?|as?|um|uma)\s+|[ld]['’])(?=\S)/iu,
    '',
  );

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** La palabra entera dentro de la frase (en chino no hay espacios: tal cual). */
const wordIn = (word: string, flags = 'iu') =>
  HAN.test(word)
    ? new RegExp(escape(word), flags)
    : new RegExp(`(?<![\\p{L}'’])${escape(word)}(?![\\p{L}'’])`, flags);

/** «soy / estoy (con I)» → soy, estoy. */
const meaningsOf = (raw: readonly string[]) => [
  ...new Set(
    raw
      .flatMap((m) => m.replace(/\([^)]*\)/g, '').split(/[/,;]/))
      .map(plain)
      .filter(Boolean),
  ),
];

/** Las dos palabras del tema, primero la correcta. En un significado confundido, la otra es la que lo tiene. */
function sidesOf(pattern: string, pair: readonly [string, string], data: PairPhrases) {
  const words = data.words.map((w) => ({
    text: bare(w.text),
    meanings: meaningsOf(w.meanings).map(bare),
  }));
  const byText = (t: string) => {
    const same = words.filter((w) => plain(bare(w.text)) === plain(bare(t)));
    return same[0]
      ? { text: same[0].text, meanings: [...new Set(same.flatMap((w) => w.meanings))] }
      : null;
  };
  if (pattern === 'vocab_meaning') {
    const [word, chosen] = pair;
    const meaning = bare(meaningsOf([chosen])[0] ?? '');
    const other = words.find((w) => plain(w.text) !== plain(word) && w.meanings.includes(meaning));
    return [byText(word), other ? byText(other.text) : null] as const;
  }
  return [byText(pair[1]), byText(pair[0])] as const;
}

export function pairDrills(
  pattern: string,
  pair: readonly [string, string] | null,
  data: PairPhrases | null,
): DrillSet | null {
  if (!pair || !data || !PAIR_PATTERNS.has(pattern)) return null;
  const [right, wrong] = sidesOf(pattern, pair, data);
  if (!right || !wrong || right.meanings.some((m) => wrong.meanings.includes(m))) return null;

  const seen = new Set<string>();
  const make = (answer: typeof right, other: typeof right): Duel[] => {
    const says = (list: string[], translation: string) =>
      list.some((m) => wordIn(m).test(translation));
    return data.phrases.flatMap(({ text, translation }) => {
      const found = [...text.matchAll(wordIn(answer.text, 'giu'))];
      const help = plain(translation);
      if (
        found.length !== 1 ||
        text.includes('=') ||
        seen.has(plain(text)) ||
        plain(text) === plain(answer.text) ||
        wordIn(other.text).test(text) ||
        !says(answer.meanings, help) ||
        says(other.meanings, help)
      )
        return [];
      seen.add(plain(text));
      const [match] = found[0]!;
      // La otra, con la misma mayúscula: la forma no puede delatar la respuesta.
      const upper = match[0] !== match[0]!.toLowerCase();
      const trap = upper ? other.text[0]!.toUpperCase() + other.text.slice(1) : other.text;
      return [duel(text.replace(wordIn(answer.text), '___'), match, [trap], translation)];
    });
  };
  const [a, b] = [make(right, wrong), make(wrong, right)];
  const duels: Duel[] = [];
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if (a[i]) duels.push(a[i]!);
    if (b[i]) duels.push(b[i]!);
  }
  return duels.length > 0 ? { duels: duels.slice(0, 24), builds: [] } : null;
}
