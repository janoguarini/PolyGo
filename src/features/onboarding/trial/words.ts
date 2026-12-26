import type { CourseDef } from '@shared/courses';
import type { RushWord } from '@shared/wordRush';

import { PICTURE_OBJECTS, type PictureLevel } from '../../../../content/ranked-bank/pictures';

/**
 * Palabras de la partida de prueba del tutorial. Viajan con la app: la partida corre en el teléfono y
 * tiene que andar aunque el banco del curso todavía no haya bajado. Son los objetos con imagen de Ranked
 * (content/ranked-bank/pictures.ts), que ya están en los idiomas de origen de todos los cursos.
 */

/**
 * Los más fáciles, para quien empieza de cero. Alemán y japonés no están en la lista de Ranked: van acá
 * (en japonés, con kana, como el A1 del curso). [inglés, alemán, japonés]
 */
const EASY: readonly (readonly [en: string, de: string, ja: string])[] = [
  ['apple', 'Apfel', 'りんご'],
  ['bread', 'Brot', 'パン'],
  ['egg', 'Ei', 'たまご'],
  ['milk', 'Milch', 'ぎゅうにゅう'],
  ['coffee', 'Kaffee', 'コーヒー'],
  ['house', 'Haus', 'いえ'],
  ['bed', 'Bett', 'ベッド'],
  ['door', 'Tür', 'ドア'],
  ['key', 'Schlüssel', 'かぎ'],
  ['book', 'Buch', 'ほん'],
  ['car', 'Auto', 'くるま'],
  ['train', 'Zug', 'でんしゃ'],
  ['bicycle', 'Fahrrad', 'じてんしゃ'],
  ['dog', 'Hund', 'いぬ'],
  ['cat', 'Katze', 'ねこ'],
  ['horse', 'Pferd', 'うま'],
  ['fish', 'Fisch', 'さかな'],
  ['bird', 'Vogel', 'とり'],
  ['sun', 'Sonne', 'たいよう'],
  ['moon', 'Mond', 'つき'],
  ['star', 'Stern', 'ほし'],
  ['tree', 'Baum', 'き'],
  ['shoe', 'Schuh', 'くつ'],
];

/** Con pocas palabras se repiten durante el minuto: quien no sabe nada las aprende jugando. */
export const BEGINNER_WORDS = 12;

const COLUMN: Record<string, number> = { en: 2, es: 3, pt: 4, it: 5, fr: 6, zh: 7 };
const EASY_COLUMN: Record<string, number> = { de: 1, ja: 2 };
const RANKED_LEVELS: Record<string, PictureLevel> = { A2: 'A2', B1: 'B1', B2: 'B2', C1: 'B2' };

export function trialWords(
  course: Pick<CourseDef, 'target' | 'source'>,
  level: string,
  random: () => number = Math.random,
): RushWord[] {
  const source = COLUMN[course.source]!;
  const rankedLevel = RANKED_LEVELS[level];
  const target = COLUMN[course.target];
  // Alemán y japonés sólo tienen los fáciles, en cualquier nivel.
  const rows =
    rankedLevel && target !== undefined
      ? PICTURE_OBJECTS.filter((r) => r[1] === rankedLevel)
      : PICTURE_OBJECTS.filter((r) => EASY.some(([en]) => en === r[2]));
  const words = rows.map((row): RushWord => {
    const easy = EASY.find(([en]) => en === row[2]);
    const text = target !== undefined ? row[target]! : easy![EASY_COLUMN[course.target]!]!;
    return {
      id: row[2],
      // La primera alternativa es la que se muestra en el idioma que se aprende.
      text: text.split(' / ')[0]!,
      translationEs: row[source]!,
      picture: row[0],
      level: row[1],
    };
  });
  if (rankedLevel) return words;
  const pool = [...words];
  const picked: RushWord[] = [];
  while (picked.length < BEGINNER_WORDS && pool.length > 0) {
    picked.push(pool.splice(Math.floor(random() * pool.length), 1)[0]!);
  }
  return picked;
}
