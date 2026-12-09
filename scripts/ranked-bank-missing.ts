/**
 * Lista lo que falta traducir en un archivo content/ranked-bank/<idioma>/support-<apoyo>.ts, con el
 * contexto para traducir (nivel, tipo y la traducción al español o al inglés que ya existe), y los
 * problemas de esas traducciones según los controles del banco.
 *
 *   node --import tsx scripts/ranked-bank-missing.ts <idioma> <apoyo> [--problems]
 *
 * Salida: una línea JSON por elemento: {"kind":"word"|"sentence","level","text","es"?,"en"?}
 * Con --problems: sólo los problemas de los controles para ese apoyo (vacío = listo).
 */
import {
  RANKED_BANK_LANGUAGES,
  rankedBankSentences,
  rankedBankWords,
  type RankedBankLanguage,
} from '../content/ranked-bank';
import { rankedBankProblems } from '../content/ranked-bank/checks';

const [language, source] = process.argv.slice(2) as [RankedBankLanguage, string];
if (!RANKED_BANK_LANGUAGES.includes(language) || !source) {
  console.error(
    'Uso: node --import tsx scripts/ranked-bank-missing.ts <idioma> <apoyo> [--problems]',
  );
  process.exit(1);
}

if (process.argv.includes('--problems')) {
  const mine = rankedBankProblems(language).filter((p) =>
    new RegExp(`(falta la traducción ${source}$)|\\(${source}\\)`).test(p),
  );
  for (const p of mine) console.log(p);
  console.error(`${mine.length} problemas`);
} else {
  const items = [
    ...rankedBankWords(language).map((w) => ({ kind: 'word', ...w })),
    // La clave de una frase es su respuesta (en chino, sin espacios entre fichas).
    ...rankedBankSentences(language).map((s) => ({ kind: 'sentence', ...s, text: s.answer })),
  ].filter((x) => !(x.translations[source] ?? '').trim());
  for (const x of items) {
    const text = x.text;
    console.log(
      JSON.stringify({
        kind: x.kind,
        level: x.level,
        text,
        ...(x.translations.es ? { es: x.translations.es } : {}),
        ...(x.translations.en && source !== 'en' ? { en: x.translations.en } : {}),
      }),
    );
  }
  console.error(`${items.length} por traducir`);
}
