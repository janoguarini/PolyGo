/**
 * Banco de Ranked avanzado (fase 3 de la escalera, docs/RANKING_SYSTEM.md): palabras C1, dichos y
 * expresiones de nativos (IDIOM) y frases de esos niveles, que NO están en las lecciones. Sólo los usa
 * Ranked (el servidor de partidas los suma al contenido del curso según la mezcla de niveles del rango);
 * Aprender, repasos y amistosos no cambian.
 *
 * Cada elemento trae la traducción a cada idioma de apoyo de los cursos de ese idioma (para inglés:
 * es, pt, it, fr), así un brasileño que estudia inglés lee la consigna en portugués.
 */

/**
 * Niveles del banco. B1/B2 son para idiomas cuyos cursos todavía no llegan ahí (español no tiene B2);
 * C1 y los dichos (IDIOM) no están en ningún curso. A1–B2 también los usan los objetos con imagen
 * (pictures.ts), que sí pueden repetir palabras de los cursos.
 */
export type RankedBankLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'IDIOM';

/** Idiomas de apoyo del curso de español (sólo es-from-en). */
export const ES_BANK_SOURCES = ['en'] as const;

/**
 * Español: [español, inglés]. Español neutro latinoamericano (tú; sin voseo ni vosotros), dichos
 * panhispánicos (nada sólo de España). El inglés, la equivalencia más común (1–4 palabras; en los
 * dichos, el dicho equivalente en inglés si existe, si no el significado corto).
 */
export type EsBankWordRow = readonly [es: string, en: string];

/** Español: [frase en español, inglés, otros órdenes igual de correctos (opcional)]. */
export type EsBankSentenceRow = readonly [es: string, en: string, accepted?: readonly string[]];

/**
 * Francés, italiano, portugués y chino: un solo curso cada uno, desde español (fr-from-es, it-from-es,
 * pt-from-es, zh-from-es). Filas [texto, español] y [frase, español, otros órdenes (opcional)].
 * Español neutro (tú; sin voseo ni vosotros). Francés de Francia, portugués de Brasil, italiano
 * estándar, chino simplificado (las frases con las fichas separadas por espacios, como las lecciones;
 * la respuesta se compara sin espacios).
 */
export const FROM_ES_BANK_SOURCES = ['es'] as const;
export type FromEsBankWordRow = readonly [text: string, es: string];
export type FromEsBankSentenceRow = readonly [
  text: string,
  es: string,
  accepted?: readonly string[],
];

/** Idiomas de apoyo de los cursos de inglés, en orden fijo: es, pt, it, fr. */
export const EN_BANK_SOURCES = ['es', 'pt', 'it', 'fr'] as const;
export type EnBankSource = (typeof EN_BANK_SOURCES)[number];

/**
 * Palabra o expresión: [inglés, español, portugués (Brasil), italiano, francés].
 * - Inglés en minúscula (salvo nombres propios), sin punto final.
 * - Traducciones: la equivalencia más común, 1–4 palabras, a lo sumo una alternativa con « / »,
 *   nunca una explicación gramatical ni paréntesis. Español neutro (tú; sin voseo ni vosotros),
 *   portugués de Brasil, italiano estándar, francés de Francia (espacios normales: el generador pone el
 *   espacio fino antes de ? ! : ;).
 * - Dichos: la expresión equivalente del idioma si existe («romper el hielo», «pan comido»); si no, el
 *   significado corto.
 */
export type BankWordRow = readonly [en: string, es: string, pt: string, it: string, fr: string];

/**
 * Frase para ordenar: [inglés con mayúscula inicial y puntuación final, es, pt, it, fr, otros órdenes
 * igual de correctos con las mismas fichas (opcional)]. 3–8 fichas (palabras sin la puntuación final
 * ni comas). Un solo orden natural salvo que se listen los otros; sin «and / or / but» salvo con sus
 * órdenes alternativos.
 */
export type BankSentenceRow = readonly [
  en: string,
  es: string,
  pt: string,
  it: string,
  fr: string,
  accepted?: readonly string[],
];

/**
 * Traducciones a otro idioma de apoyo que no está en las columnas de las filas (cursos para
 * angloparlantes y francófonos: fr-from-en, it-from-fr…): texto exacto de la fila → traducción. Mismas
 * reglas que las columnas: la equivalencia más común (1–4 palabras en las palabras), a lo sumo una
 * alternativa con « / », sin paréntesis ni explicaciones; en los dichos, el dicho equivalente si existe.
 * Inglés de EE. UU.; francés de Francia con espacios normales (el generador pone el espacio fino).
 * Las frases se traducen enteras, con su puntuación final.
 */
export type BankSupport = Readonly<Record<string, string>>;

/**
 * Alemán y japonés: los cinco idiomas de apoyo de sus cursos vienen en las columnas, en este orden.
 * - Alemán: [alemán, es, en, fr, pt, it]. Sustantivos con artículo («die Umwelt»), como en el curso.
 * - Japonés: [japonés, romaji, es, en, fr, pt, it]. Escrito con espacios entre palabras y partículas
 *   (docs/JA_A1_A2.md §2) y el romaji Hepburn con los mismos espacios: una lectura por palabra.
 * Frases: lo mismo, con los otros órdenes igual de correctos al final (opcional).
 */
export const DE_JA_BANK_SOURCES = ['es', 'en', 'fr', 'pt', 'it'] as const;
export type DeBankWordRow = readonly [
  de: string,
  es: string,
  en: string,
  fr: string,
  pt: string,
  it: string,
];
export type DeBankSentenceRow = readonly [...DeBankWordRow, accepted?: readonly string[]];
export type JaBankWordRow = readonly [
  ja: string,
  romaji: string,
  es: string,
  en: string,
  fr: string,
  pt: string,
  it: string,
];
export type JaBankSentenceRow = readonly [...JaBankWordRow, accepted?: readonly string[]];
