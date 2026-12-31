import type { ArcadeSentence } from '../../shared/arcade';
import { COURSES } from '../../shared/courses';
import { withRankedBank, type RankedBankContent } from '../../shared/rankedPool';
import type { RushWord } from '../../shared/wordRush';
import { wordLevel } from '../../shared/wordRush';
import { rankedBankSentences, rankedBankWords } from '../ranked-bank';
import { PUBLISHED_PATHS, WORD_RUSH_LANGUAGES, unitIdOf, wordRushSentences } from '../word-rush';

/**
 * shared/rankedPool.ts salió de createBattle (server/src/server.ts) para que la partida de prueba arme lo
 * mismo. `before` es el código tal como estaba ahí: con el contenido real de cada idioma tienen que dar
 * exactamente lo mismo, en el mismo orden.
 */
function before(
  words: RushWord[],
  canonicalSentences: ArcadeSentence[],
  bank: RankedBankContent,
  source: string,
  foreign: readonly { code: string; sourceLanguage: string }[],
) {
  const supportOf = (tr: Readonly<Record<string, string>>) => {
    const entries = foreign.flatMap((c) =>
      tr[c.sourceLanguage] ? [[c.code, tr[c.sourceLanguage]!] as const] : [],
    );
    return entries.length ? { support: Object.fromEntries(entries) } : {};
  };
  const key = (text: string) => text.trim().toLowerCase();
  const known = new Set(words.map((w) => key(w.text)));
  const pictureOf = new Map(
    bank.words.filter((w) => w.emoji).map((w) => [key(w.text), w.emoji!] as const),
  );
  words = [
    ...words.map((w) => {
      const picture = pictureOf.get(key(w.text));
      return picture ? { ...w, picture } : w;
    }),
    ...bank.words
      .filter((w) => w.translations[source] && !known.has(key(w.text)))
      .map((w): RushWord => ({
        id: w.id,
        text: w.text,
        translationEs: w.translations[source]!,
        level: w.level,
        unitId: null,
        ...(w.emoji ? { picture: w.emoji } : {}),
        ...supportOf(w.translations),
      })),
  ];
  canonicalSentences = [
    ...canonicalSentences,
    ...bank.sentences
      .filter((x) => x.translations[source])
      .map((x): ArcadeSentence => ({
        id: x.id,
        tokens: x.tokens,
        answer: x.answer,
        acceptedAnswers: x.acceptedAnswers,
        translation: x.translations[source]!,
        unitId: null,
        level: x.level,
        ...supportOf(x.translations),
      })),
  ];
  return { words, sentences: canonicalSentences };
}

describe.each(WORD_RUSH_LANGUAGES)('%s', (language) => {
  const words = PUBLISHED_PATHS[language].flatMap((u) => {
    const unitId = unitIdOf(language, u.level, u.unit.position);
    return u.unit.words.map((w): RushWord => ({
      id: w.id,
      text: w.text,
      translationEs: w.translation,
      emoji: w.emoji ?? null,
      level: wordLevel(unitId),
      unitId,
    }));
  });
  const sentences = wordRushSentences(language);
  const bank = { words: rankedBankWords(language), sentences: rankedBankSentences(language) };
  const courses = COURSES.filter((c) => c.target === language);
  const canonical = courses.find((c) => c.isDefault)!;
  const foreign = courses
    .filter((c) => !c.isDefault)
    .map((c) => ({ code: c.code, sourceLanguage: c.source }));

  it.each([
    ['un solo curso', []],
    ['con los demás cursos', foreign],
  ])('%s: igual que en el servidor', (_, seats) => {
    const after = withRankedBank({ words, sentences }, bank, canonical.source, seats);
    expect(after).toEqual(before(words, sentences, bank, canonical.source, seats));
    // La prueba no es vacía: hay imágenes sobre palabras del curso o agregadas, y frases del banco.
    expect(after.words.filter((w) => w.picture).length).toBeGreaterThan(200);
    expect(after.words.length).toBeGreaterThan(words.length);
    expect(after.sentences.length).toBeGreaterThan(sentences.length);
  });
});
