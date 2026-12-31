/**
 * Mazo de Ranked: el contenido del curso más el banco propio de Ranked (content/ranked-bank: objetos con
 * imagen y niveles avanzados). Lo usan el servidor de partidas (server/src/server.ts) y el banco de la
 * partida de prueba del registro (content/trial-bank), así las dos arman lo mismo.
 *
 * Función pura: sin base ni reloj.
 */
import type { ArcadeSentence } from './arcade';
import type { RushWord } from './wordRush';

/** El banco de Ranked de un idioma, como lo lee el servidor (ranked_bank_words / ranked_bank_sentences). */
export interface RankedBankContent {
  words: readonly {
    id: string;
    level: string;
    text: string;
    translations: Readonly<Record<string, string>>;
    /** Sólo los objetos con imagen (microjuego «Imagen»). */
    emoji?: string | null;
  }[];
  sentences: readonly {
    id: string;
    level: string;
    tokens: string[];
    answer: string;
    acceptedAnswers: string[];
    translations: Readonly<Record<string, string>>;
  }[];
}

const key = (text: string) => text.trim().toLowerCase();

/**
 * Suma el banco al contenido del curso canónico, con la consigna en su idioma de apoyo (`source`) y la de
 * cada curso de otro asiento (`foreign`) en `support`. La mezcla del rango decide cuánto sale (rushPool /
 * sentencePool): en Bronce sólo entran los objetos A1.
 */
export function withRankedBank(
  course: { words: readonly RushWord[]; sentences: readonly ArcadeSentence[] },
  bank: RankedBankContent,
  source: string,
  foreign: readonly { code: string; sourceLanguage: string }[] = [],
): { words: RushWord[]; sentences: ArcadeSentence[] } {
  const supportOf = (tr: Readonly<Record<string, string>>) => {
    const entries = foreign.flatMap((c) =>
      tr[c.sourceLanguage] ? [[c.code, tr[c.sourceLanguage]!] as const] : [],
    );
    return entries.length ? { support: Object.fromEntries(entries) } : {};
  };
  const known = new Set(course.words.map((w) => key(w.text)));
  // Objetos con imagen (microjuego «Imagen»): si la palabra ya está en el curso («apple»), esa misma
  // palabra lleva la imagen; si no, entra la del banco. La imagen pregunta por el texto en el idioma que
  // se aprende, que es el mismo en los dos casos.
  const pictureOf = new Map(
    bank.words.filter((w) => w.emoji).map((w) => [key(w.text), w.emoji!] as const),
  );
  return {
    words: [
      ...course.words.map((w) => {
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
    ],
    sentences: [
      ...course.sentences,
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
    ],
  };
}
