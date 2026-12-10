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
 * Cursos localizados a un idioma de apoyo que no es el inglés, con el mismo mecanismo (docs/FROM_EN.md
 * §6): el español de siempre (apoyo en inglés) y el italiano (apoyo en español), con la capa de apoyo en
 * francés.
 */
export const OTHER_LOCALIZED = {
  'es-fr': { target: 'es', namespace: 'esf', support: 'fr', targetName: 'espagnol' },
  // Italiano para francófonos: el italiano desde español (apoyo en español) con el apoyo en francés.
  'it-fr': { target: 'it', namespace: 'itf', support: 'fr', targetName: 'italien' },
  // Portugués de Brasil para francófonos: el portugués desde español con el apoyo en francés.
  'pt-fr': { target: 'pt', namespace: 'ptf', support: 'fr', targetName: 'portugais' },
  // Chino mandarín para francófonos: el chino desde español con el apoyo en francés.
  'zh-fr': { target: 'zh', namespace: 'zhf', support: 'fr', targetName: 'chinois' },
  // Japonés para francófonos: el japonés desde español con el apoyo en francés. Como ja-from-en, sin
  // curso en shared/courses.ts (el japonés sigue oculto).
  'ja-fr': { target: 'ja', namespace: 'jaf', support: 'fr', targetName: 'japonais' },
  // Alemán para francófonos: el alemán desde español con el apoyo en francés. Como de-from-en, sin
  // curso en shared/courses.ts (el alemán sigue oculto).
  'de-fr': { target: 'de', namespace: 'def', support: 'fr', targetName: 'allemand' },
  // Español para lusófonos (portugués de Brasil): el español de siempre (apoyo en inglés) con el
  // apoyo en portugués.
  'es-pt': { target: 'es', namespace: 'esp', support: 'pt', targetName: 'espanhol' },
  // Francés para lusófonos: el francés desde español (apoyo en español) con el apoyo en portugués.
  'fr-pt': { target: 'fr', namespace: 'frp', support: 'pt', targetName: 'francês' },
  // Italiano para lusófonos: el italiano desde español (apoyo en español) con el apoyo en portugués.
  'it-pt': { target: 'it', namespace: 'itp', support: 'pt', targetName: 'italiano' },
  'zh-pt': { target: 'zh', namespace: 'zhp', support: 'pt', targetName: 'chinês' },
  'de-pt': { target: 'de', namespace: 'dep', support: 'pt', targetName: 'alemão' },
  'ja-pt': { target: 'ja', namespace: 'jpt', support: 'pt', targetName: 'japonês' },
  // Español para italohablantes: el español de siempre (apoyo en inglés) con el apoyo en italiano.
  'es-it': { target: 'es', namespace: 'esi', support: 'it', targetName: 'spagnolo' },
  // Francés para italohablantes: el francés desde español (apoyo en español) con el apoyo en italiano.
  'fr-it': { target: 'fr', namespace: 'fri', support: 'it', targetName: 'francese' },
  // Japonés para italohablantes: el curso desde español con el apoyo en italiano.
  'ja-it': { target: 'ja', namespace: 'jai', support: 'it', targetName: 'giapponese' },
  // Alemán para italohablantes: el curso desde español con el apoyo en italiano.
  'de-it': { target: 'de', namespace: 'dei', support: 'it', targetName: 'tedesco' },
  // Chino para italohablantes: el curso desde español con el apoyo en italiano.
  'zh-it': { target: 'zh', namespace: 'zhi', support: 'it', targetName: 'cinese' },
  // Portugués de Brasil para italohablantes: el curso desde español con el apoyo en italiano.
  'pt-it': { target: 'pt', namespace: 'pti', support: 'it', targetName: 'portoghese' },
} as const;

type OtherKey = keyof typeof OTHER_LOCALIZED;

/** Clave de un curso localizado: el destino (fr, it…: desde inglés) o destino-apoyo (es-fr). */
export type CourseKey = FromEnTarget | OtherKey;

export interface CourseSpec {
  key: CourseKey;
  /** Idioma que se enseña: language_code de lo cargado y prefijo de los ids del curso de origen. */
  target: string;
  /** Espacio de ids del curso (fre, esf…). */
  namespace: string;
  /** Idioma de la capa de apoyo localizada. */
  support: 'en' | 'fr' | 'pt' | 'it';
  /** fr-from-en, es-from-fr. */
  code: string;
}

export const COURSE_KEYS: readonly CourseKey[] = [
  ...(Object.keys(FROM_EN_NAMESPACES) as FromEnTarget[]),
  ...(Object.keys(OTHER_LOCALIZED) as OtherKey[]),
];

export const isCourseKey = (key: string): key is CourseKey =>
  (COURSE_KEYS as readonly string[]).includes(key);

export function courseSpec(key: CourseKey): CourseSpec {
  if (key in OTHER_LOCALIZED) {
    const o = OTHER_LOCALIZED[key as OtherKey];
    return {
      key,
      target: o.target,
      namespace: o.namespace,
      support: o.support,
      code: `${o.target}-from-${o.support}`,
    };
  }
  const t = key as FromEnTarget;
  return { key, target: t, namespace: FROM_EN_NAMESPACES[t], support: 'en', code: `${t}-from-en` };
}

/**
 * Configuración del idioma con el que se generan repasos y consignas: para un espacio de ids «desde
 * inglés», la del idioma de destino con apoyo en inglés (como el curso de español); para esf, la del
 * español con apoyo en francés; si no, la de siempre (languageConfig).
 */
export function contentLanguage(language: string): LanguageConfig {
  const other = Object.values(OTHER_LOCALIZED).find((o) => o.namespace === language);
  if (other)
    return {
      ...languageConfig(other.target),
      support: { code: other.support, targetName: other.targetName },
    };
  const target = fromEnTargetOf(language);
  if (!target) return languageConfig(language);
  return { ...languageConfig(target), support: { code: 'en', targetName: TARGET_NAMES[target] } };
}
