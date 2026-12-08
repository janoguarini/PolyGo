/**
 * Idiomas que enseña Polygo (desde español). Una sola fuente para la app, el contenido (content/) y
 * los tests. La base replica `status` y `ranked` en public.languages (content_status,
 * ranked_available) y es la autoridad para elegir idioma (set_target_language).
 *
 * - available: visible para todos.
 * - beta: contenido en preparación; sólo lo ven los testers de contenido (public.content_testers).
 * - soon: se muestra como «Próximamente» y no se puede elegir.
 * - hidden: contenido cargado sin publicar; la app no lo muestra (igual que en public.languages).
 *   Existe para que el contenido use su configuración (voz fr-FR, «Traducí al francés»).
 */

export type LanguageStatus = 'available' | 'beta' | 'soon' | 'hidden';

export interface LanguageConfig {
  code: string;
  name: string;
  /** Para consignas: «Traducí al italiano», «Respondé en italiano». */
  inName: string;
  alName: string;
  flag: string;
  status: LanguageStatus;
  /** Si se puede jugar Ranked / Word Rush (hace falta un banco de palabras grande). */
  ranked: boolean;
  /** Locale de la voz sintetizada (expo-speech). */
  speechLocale: string;
  /**
   * 'han': caracteres chinos con pinyin encima; 'ja': japonés (kana y kanji, palabras separadas por
   * espacios) con romaji encima (shared/japanese.ts); el resto, alfabeto latino.
   */
  script: 'latin' | 'han' | 'ja';
  /** Variante enseñada, para la UI y la documentación. */
  variant: string;
  /** Niveles con contenido (content/index.ts COURSES): los que se pueden elegir al registrarse. */
  levels: readonly string[];
  /**
   * Idioma de apoyo del contenido: el de las traducciones, consignas, explicaciones y preguntas de
   * comprensión. Sin el campo, español (todos los cursos salvo el de español, que se enseña desde el
   * inglés). `targetName`: el idioma que se aprende, dicho en el idioma de apoyo («Spanish»).
   */
  support?: { code: 'en' | 'fr'; targetName: string };
}

export const LANGUAGES: readonly LanguageConfig[] = [
  {
    code: 'en',
    name: 'Inglés',
    inName: 'en inglés',
    alName: 'al inglés',
    flag: '🇺🇸',
    status: 'available',
    ranked: true,
    speechLocale: 'en-US',
    script: 'latin',
    variant: 'Inglés general americano',
    // A1, A2, B1 (20261122120000 + 20261123120000_publish_en_b1) y B2 (20261124120000 +
    // 20261125120000_publish_en_b2) publicados en producción.
    levels: ['A1', 'A2', 'B1', 'B2'],
  },
  {
    code: 'it',
    name: 'Italiano',
    inName: 'en italiano',
    alName: 'al italiano',
    flag: '🇮🇹',
    status: 'available',
    ranked: true,
    speechLocale: 'it-IT',
    script: 'latin',
    variant: 'Italiano estándar',
    // A1 U1–U16 y A2 U1–U12 publicados (docs/IT_A1_A2.md); B1 U1–U12 publicado el 2026-11-30 (docs/IT_B1.md).
    levels: ['A1', 'A2', 'B1'],
  },
  {
    code: 'pt',
    name: 'Portugués',
    inName: 'en portugués',
    alName: 'al portugués',
    flag: '🇧🇷',
    status: 'available',
    ranked: true,
    speechLocale: 'pt-BR',
    script: 'latin',
    variant: 'Portugués de Brasil',
    // A1 U1–U16 y A2 U1–U12 publicados (docs/PT_A1_A2.md); B1 U1–U12 publicado el 2026-11-30 (docs/PT_B1.md).
    levels: ['A1', 'A2', 'B1'],
  },
  {
    code: 'zh',
    name: 'Chino mandarín',
    inName: 'en chino',
    alName: 'al chino',
    flag: '🇨🇳',
    status: 'available',
    ranked: true,
    speechLocale: 'zh-CN',
    script: 'han',
    variant: 'Chino mandarín, caracteres simplificados y pinyin',
    // A1 U1–U16 y A2 U1–U12 publicados (docs/ZH_A1_A2.md); B1 U1–U12 publicado el 2026-11-30 (docs/ZH_B1.md).
    levels: ['A1', 'A2', 'B1'],
  },
  {
    // Francés A1 U1–U17 y A2 U1–U13 (docs/FR_A1_A2.md), para todos (docs/FR_A1_A2_INTEGRATION.md).
    // Ranked desde 20261226120000_ranked_all_courses (languages.ranked_available = true).
    code: 'fr',
    name: 'Francés',
    inName: 'en francés',
    alName: 'al francés',
    flag: '🇫🇷',
    status: 'available',
    ranked: true,
    speechLocale: 'fr-FR',
    script: 'latin',
    variant: 'Francés estándar de Francia',
    // B1 U1–U12 publicado el 2026-11-30 (docs/FR_B1.md).
    levels: ['A1', 'A2', 'B1'],
  },
  {
    // El contenido se enseña desde el inglés (support): curso es-from-en, A1 U1–U17 y A2 U1–U12
    // publicados (docs/ES_A1_A2.md). Disponible y con Ranked desde 20261226120000_ranked_all_courses;
    // se elige desde «Tus cursos» (grupo «desde inglés»), no en el onboarding en español.
    // Variante: español neutro de Latinoamérica, con tú y ustedes (docs/ES_NEUTRAL_GUIDE.md).
    code: 'es',
    name: 'Español',
    inName: 'en español',
    alName: 'al español',
    flag: '🇪🇸',
    status: 'available',
    ranked: true,
    speechLocale: 'es-MX',
    script: 'latin',
    variant: 'Español neutro de Latinoamérica (tú y ustedes)',
    // B1 (13 unidades) publicado en producción el 2026-11-27 (docs/ES_B1.md).
    levels: ['A1', 'A2', 'B1'],
    support: { code: 'en', targetName: 'Spanish' },
  },
  {
    // Alemán A1 U1–U17 y A2 U1–U13 en preparación (docs/DE_A1_A2.md), para una versión futura de
    // la app: oculto hasta que el curso esté completo, cargado y publicado. Sin curso en
    // shared/courses.ts ni Ranked todavía. Para habilitarlo: status 'available', levels ['A1', 'A2'],
    // 'de' en el ORDER de shared/courses.ts y la fila en public.languages / public.courses.
    code: 'de',
    name: 'Alemán',
    inName: 'en alemán',
    alName: 'al alemán',
    flag: '🇩🇪',
    status: 'hidden',
    ranked: false,
    speechLocale: 'de-DE',
    script: 'latin',
    variant: 'Alemán estándar de Alemania',
    levels: [],
  },
  {
    // Japonés A1 y A2 en preparación (docs/JA_A1_A2.md), para una versión futura de la app: oculto
    // hasta que el curso esté completo, cargado y publicado, como el alemán. Sin curso en
    // shared/courses.ts ni Ranked. Para habilitarlo: status 'available', levels ['A1', 'A2'], 'ja' en
    // el ORDER de shared/courses.ts, la fila en public.languages / public.courses y el romaji encima
    // en la app (docs/JA_A1_A2.md §6).
    code: 'ja',
    name: 'Japonés',
    inName: 'en japonés',
    alName: 'al japonés',
    flag: '🇯🇵',
    status: 'hidden',
    ranked: false,
    speechLocale: 'ja-JP',
    script: 'ja',
    variant: 'Japonés estándar (hiragana, katakana y kanji básicos, con romaji)',
    levels: [],
  },
];

export const DEFAULT_LANGUAGE = LANGUAGES[0]!;

/** Los que la app muestra (disponibles, beta y «Próximamente»): los ocultos no aparecen. */
export const VISIBLE_LANGUAGES = LANGUAGES.filter((l) => l.status !== 'hidden');

/** Configuración de un idioma; los códigos desconocidos caen en inglés (el único histórico). */
export function languageConfig(code: string | null | undefined): LanguageConfig {
  return LANGUAGES.find((l) => l.code === code) ?? DEFAULT_LANGUAGE;
}

/** Si el usuario puede elegirlo: los beta, sólo los testers de contenido. El resto se ve «Próximamente». */
export function isSelectable(language: LanguageConfig, isTester: boolean): boolean {
  return language.status === 'available' || (language.status === 'beta' && isTester);
}

/** Unidades previstas por nivel: sirve para mostrar «3 de 12 unidades» sin dar el nivel por completo. */
export const PLANNED_UNITS_PER_LEVEL = 12;

/** Caracteres chinos (bloques CJK unificados y extensión A). */
export const HAN = /[㐀-䶿一-鿿]/;
