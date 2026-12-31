/**
 * Objetos con imagen de Ranked (content/ranked-bank/pictures.ts): los emojis se ven en todos los
 * teléfonos que piden el microjuego, cada idioma tiene objetos de sobra en cada nivel y la mezcla del
 * rango hace que Bronce vea lo más clásico y los rangos altos, lo difícil.
 */
import { createChallengeStream } from '../../shared/arcade';
import { RUSH_MIN_LEVEL_ITEMS, levelMixFor, rushPool, type RushWord } from '../../shared/wordRush';
import { RANKED_BANK_LANGUAGES, RANKED_BANK_SOURCES, rankedBankWords } from '../ranked-bank';
import { PICTURE_OBJECTS } from '../ranked-bank/pictures';
import { rankedPicturesRollbackSql, rankedPicturesSql } from '../ranked-bank/sql';

/**
 * Bloques de Unicode con emojis de la versión 12.0 de Emoji o posterior (no están en Android 9). La
 * lista completa por versión está en https://unicode.org/Public/emoji/latest/emoji-test.txt; se
 * comprobó contra ella (todos los objetos son de Emoji 11.0 o anterior). Esto evita que un emoji nuevo
 * se cuele después.
 */
const EMOJI_12_PLUS: readonly [number, number][] = [
  [0x1fa70, 0x1faff],
  [0x1f7e0, 0x1f7f0],
  [0x1f6d5, 0x1f6d7],
  [0x1f6dc, 0x1f6df],
  [0x1f6fa, 0x1f6fc],
  [0x1f90c, 0x1f90f],
  [0x1f93f, 0x1f93f],
  [0x1f971, 0x1f972],
  [0x1f977, 0x1f978],
  [0x1f979, 0x1f979],
  [0x1f97b, 0x1f97b],
  [0x1f9a3, 0x1f9a4],
  [0x1f9a5, 0x1f9af],
  [0x1f9ba, 0x1f9bf],
  [0x1f9c3, 0x1f9cf],
  [0x1f9cc, 0x1f9cc],
  [0x1f9ff, 0x1f9ff],
];

/** Emojis que sin FE0F se ven como símbolo de texto (blanco y negro) en vez de a color. */
const TEXT_DEFAULT =
  /^[☀-➿⌀-⏿←-⇿⬀-⯿]|^\u{1f5fa}|^\u{1f6cf}|^\u{1f6cb}|^\u{1f56f}|^\u{1f3cd}|^\u{1f327}|^\u{1f58a}|^\u{1f5a8}|^\u{1f336}|^\u{1f321}|^\u{1f58c}|^\u{1f577}|^\u{1f3dd}|^\u{1f32a}|^\u{1f441}|^\u{1f6e9}/u;

describe('objetos con imagen', () => {
  it('cada emoji es uno solo, completo y de Emoji 11.0 o anterior', () => {
    for (const [emoji, , en] of PICTURE_OBJECTS) {
      const points = [...emoji].map((c) => c.codePointAt(0)!);
      const base = points.filter((p) => p !== 0xfe0f);
      expect({ en, count: base.length }).toEqual({ en, count: 1 });
      expect(/\p{Extended_Pictographic}/u.test(emoji)).toBe(true);
      const late = EMOJI_12_PLUS.some(([a, b]) => base[0]! >= a && base[0]! <= b);
      expect({ en, late }).toEqual({ en, late: false });
      // Los que por defecto son de texto tienen que llevar FE0F (si no, salen en blanco y negro).
      if (TEXT_DEFAULT.test(emoji) && !/\p{Emoji_Presentation}/u.test(emoji)) {
        expect({ en, fe0f: points.includes(0xfe0f) }).toEqual({ en, fe0f: true });
      }
    }
  });

  it('no hay dos objetos con el mismo emoji ni el mismo nombre en un idioma', () => {
    const emojis = PICTURE_OBJECTS.map(([e]) => e);
    expect(new Set(emojis).size).toBe(emojis.length);
    for (const col of [2, 3, 4, 5, 6, 7, 8, 9] as const) {
      const names = PICTURE_OBJECTS.map((row) => row[col].split(' / ')[0]!.trim().toLowerCase());
      expect(names.filter((n, i) => names.indexOf(n) !== i)).toEqual([]);
    }
  });

  it.each(RANKED_BANK_LANGUAGES.map((l) => [l]))(
    '%s: objetos de sobra en cada nivel, con traducción de apoyo',
    (language) => {
      const pictures = rankedBankWords(language).filter((w) => w.emoji);
      for (const level of ['A1', 'A2', 'B1', 'B2']) {
        expect(pictures.filter((w) => w.level === level).length).toBeGreaterThanOrEqual(40);
      }
      for (const w of pictures) {
        for (const source of RANKED_BANK_SOURCES[language]) {
          expect(w.translations[source]?.trim()).toBeTruthy();
        }
      }
    },
  );

  it.each(RANKED_BANK_LANGUAGES.map((l) => [l]))(
    '%s: Bronce ve sólo A1; Diamante, sólo lo difícil',
    (language) => {
      const source = RANKED_BANK_SOURCES[language][0]!;
      const words: RushWord[] = rankedBankWords(language).map((w) => ({
        id: w.id,
        text: w.text,
        translationEs: w.translations[source]!,
        level: w.level,
        unitId: null,
        ...(w.emoji ? { picture: w.emoji } : {}),
      }));
      const levelOf = new Map(words.map((w) => [w.id, w.level]));
      const pictureLevels = (rating: number) => {
        const pool = rushPool(words, rating);
        let seed = rating;
        const random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
        const stream = createChallengeStream(pool, [], random, undefined, {
          levelMix: levelMixFor(pool, (w) => w.level, RUSH_MIN_LEVEL_ITEMS.words, rating),
          pictures: true,
        });
        stream.ensure(200);
        const seen = stream.challenges.flatMap((c) =>
          c.kind === 'picture' ? [levelOf.get(c.wordId)!] : [],
        );
        expect(seen.length).toBeGreaterThan(20);
        return new Set(seen);
      };
      expect([...pictureLevels(200)]).toEqual(['A1']); // Bronce
      const diamond = pictureLevels(2_300);
      expect(diamond.has('A1')).toBe(false);
      expect(diamond.has('A2')).toBe(false);
    },
  );

  it('el SQL carga cada objeto con su emoji y la reversión los borra', () => {
    const sql = rankedPicturesSql();
    expect(sql).toContain(`'en.rb.pic.apple', 'en', 'A1', 'apple'`);
    expect(sql).toContain(`'🍎', true)`);
    expect(sql).toContain('emoji = excluded.emoji');
    expect(rankedPicturesRollbackSql()).toContain(
      `delete from public.ranked_bank_words where id like '%.rb.pic.%'`,
    );
  });
});
