import type { CourseDef } from '@shared/courses';
import type { RushWord } from '@shared/wordRush';

import { PICTURE_OBJECTS } from '../../../../content/ranked-bank/pictures';

/**
 * Palabras de la partida de prueba del tutorial. Viajan con la app: la partida corre en el teléfono y
 * tiene que andar aunque el banco del curso todavía no haya bajado. Son los objetos con imagen de Ranked
 * (content/ranked-bank/pictures.ts), que ya están en los idiomas de origen de todos los cursos.
 */

/**
 * Los más fáciles. La prueba es la misma para todos los niveles: sólo tiene que entenderse el juego. Alemán y japonés no están en la lista de Ranked: van acá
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

/**
 * Quien empieza de cero juega sólo con estas cuatro, y las ve antes de jugar (TrialMatchScreen): no puede
 * saber ninguna. Cortas, muy distintas entre sí y con una imagen que no deja dudas.
 */
export const BEGINNER_WORDS: readonly string[] = ['dog', 'cat', 'house', 'sun'];

const COLUMN: Record<string, number> = { en: 2, es: 3, pt: 4, it: 5, fr: 6, zh: 7 };
const EASY_COLUMN: Record<string, number> = { de: 1, ja: 2 };

export function trialWords(
  course: Pick<CourseDef, 'target' | 'source'>,
  beginner: boolean,
): RushWord[] {
  const source = COLUMN[course.source]!;
  const target = COLUMN[course.target];
  const ids = beginner ? BEGINNER_WORDS : EASY.map(([en]) => en);
  return ids.map((id): RushWord => {
    const row = PICTURE_OBJECTS.find((r) => r[2] === id)!;
    const easy = EASY.find(([en]) => en === id)!;
    const text = target !== undefined ? row[target]! : easy[EASY_COLUMN[course.target]!]!;
    return {
      id,
      // La primera alternativa es la que se muestra en el idioma que se aprende.
      text: text.split(' / ')[0]!,
      translationEs: row[source]!,
      picture: row[0],
      level: row[1],
    };
  });
}
