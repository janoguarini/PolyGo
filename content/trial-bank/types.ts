/**
 * Banco de la partida de prueba del registro (content/trial-bank/select.ts). Compacto porque viaja con la
 * app: por idioma que se aprende, cada texto va una sola vez y al lado sus traducciones, una por idioma
 * de origen en el orden de `sources` (el primero, el del curso canónico, el que usa Ranked).
 */
export interface TrialBank {
  /** Idiomas de origen de los cursos: columnas de las traducciones. */
  sources: readonly string[];
  /** [texto, unidad de A1 (0 = objeto con imagen que no es del curso), imagen o '', ...traducciones]. */
  words: readonly (readonly [
    text: string,
    unit: number,
    picture: string,
    ...translations: string[],
  ])[];
  /** [bloques separados por «|», respuesta, otros órdenes correctos, unidad de A1, ...traducciones]. */
  sentences: readonly (readonly [
    tokens: string,
    answer: string,
    accepted: readonly string[],
    unit: number,
    ...translations: string[],
  ])[];
  /** Chino y japonés: pinyin o romaji de lo que se muestra, para que se vea también sin red. */
  readings?: Readonly<Record<string, string>>;
}
