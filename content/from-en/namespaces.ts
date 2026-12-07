import { languageConfig, type LanguageConfig } from '../../shared/languages';

/**
 * Cursos para angloparlantes (docs/FROM_EN.md): el francés, italiano, portugués, chino, alemán y
 * japonés de siempre con la capa de apoyo en inglés. Cada curso tiene su espacio de ids (destino + «e»):
 * unidades fre-a1-u01, palabras fre-bonjour, ítems fre.ex.…; la base asigna el curso por el prefijo.
 *
 * Sin dependencias de content/: lo importan content/path.ts y content/builders.ts.
 */

export const FROM_EN_NAMESPACES = {
  fr: 'fre',
  it: 'ite',
  pt: 'pte',
  zh: 'zhe',
  de: 'dee',
  ja: 'jae',
} as const;

export type FromEnTarget = keyof typeof FROM_EN_NAMESPACES;
export type FromEnNamespace = (typeof FROM_EN_NAMESPACES)[FromEnTarget];

/** Nombre del idioma de destino en inglés (consignas generadas: «Translate into French»). */
const TARGET_NAMES: Record<FromEnTarget, string> = {
  fr: 'French',
  it: 'Italian',
  pt: 'Portuguese',
  zh: 'Chinese',
  de: 'German',
  ja: 'Japanese',
};

export const isFromEnTarget = (code: string): code is FromEnTarget => code in FROM_EN_NAMESPACES;

/** fre → fr; cualquier otra cosa → undefined. */
export function fromEnTargetOf(namespace: string): FromEnTarget | undefined {
  return (Object.keys(FROM_EN_NAMESPACES) as FromEnTarget[]).find(
    (t) => FROM_EN_NAMESPACES[t] === namespace,
  );
}

/**
 * Configuración del idioma con el que se generan repasos y consignas: para un espacio de ids «desde
 * inglés», la del idioma de destino con apoyo en inglés (como el curso de español); si no, la de
 * siempre (languageConfig).
 */
export function contentLanguage(language: string): LanguageConfig {
  const target = fromEnTargetOf(language);
  if (!target) return languageConfig(language);
  return { ...languageConfig(target), support: { code: 'en', targetName: TARGET_NAMES[target] } };
}
