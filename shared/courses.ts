import { LANGUAGES, languageConfig, type LanguageConfig, type LanguageStatus } from './languages';

/**
 * Cursos (docs/MULTILINGUAL_ONBOARDING_PLAN.md §4.2, docs/EN_MULTI_SOURCE.md): un curso = idioma de
 * destino + idioma de origen. Espejo de public.courses (supabase/migrations/20261223120000_course_model.sql
 * y 20270108120000_courses_per_language.sql); supabase/tests/courses.test.mjs comprueba que coincidan
 * (sin los ocultos).
 *
 * - El idioma de origen pertenece al curso (no al usuario): es el de las consignas, traducciones y
 *   explicaciones del contenido.
 * - Un mismo idioma de destino puede tener varios cursos (inglés desde es, pt, it y fr); `isDefault`
 *   marca el que usan los caminos que sólo conocen el destino (profiles.target_language,
 *   set_target_language).
 * - Disponibilidad = `status` del curso ?? `status` del idioma (como
 *   coalesce(courses.status, languages.content_status) en la base). Niveles = `levels` del curso ??
 *   `levels` del idioma. Los cursos de siempre no los declaran: heredan los del idioma.
 */

export const SOURCE_LANGUAGES = ['es', 'en', 'pt', 'it', 'fr'] as const;
export type SourceLanguage = (typeof SOURCE_LANGUAGES)[number];

export interface CourseDef {
  /** `<destino>-from-<origen>`, igual que public.courses.code. */
  code: string;
  target: string;
  source: SourceLanguage;
  isDefault: boolean;
  position: number;
  /** public.courses.status; sin el campo, el del idioma de destino. */
  status?: LanguageStatus;
  /** Niveles publicados del curso; sin el campo, los del idioma de destino. */
  levels?: readonly string[];
}

export const courseCode = (target: string, source: SourceLanguage) => `${target}-from-${source}`;

/** Origen de un idioma de destino según su contenido (shared/languages.ts `support`). */
const sourceOfLanguage = (l: LanguageConfig): SourceLanguage => l.support?.code ?? 'es';

/** Orden de public.courses.position de los cursos por defecto. */
const ORDER = ['en', 'fr', 'it', 'pt', 'zh', 'es'];

const DEFAULT_COURSES: CourseDef[] = ORDER.map((target, i) => {
  const language = LANGUAGES.find((l) => l.code === target)!;
  const source = sourceOfLanguage(language);
  return { code: courseCode(target, source), target, source, isDefault: true, position: i + 1 };
});

/**
 * Inglés para hablantes de portugués, italiano y francés (docs/EN_MULTI_SOURCE.md; contenido con
 * prefijos ept / eit / efr). Publicados y abiertos en producción el 2026-11-27
 * (supabase/pending/20270111*_publish_en_from_*.sql, public.courses.status = 'available'). B2: cargas
 * 20270112120*_en_from_*_b2 + pending/20270112130*_publish_en_from_*_b2.
 */
const EXTRA_COURSES: CourseDef[] = [
  /**
   * Alemán y japonés para hispanohablantes: cursos por defecto de su idioma, pero después de los tres
   * de inglés (public.courses.position 10 y 11; 20270306120000_de_a1_a2.sql, 20270310120000_ja_a1_a2.sql).
   * Abiertos con supabase/pending/20270321120000_enable_de_ja.sql.
   */
  {
    code: 'de-from-es',
    target: 'de',
    source: 'es',
    isDefault: true,
    position: 10,
    status: 'available',
  },
  {
    code: 'ja-from-es',
    target: 'ja',
    source: 'es',
    isDefault: true,
    position: 11,
    status: 'available',
  },
  {
    code: 'en-from-pt',
    target: 'en',
    source: 'pt',
    isDefault: false,
    position: 7,
    status: 'available',
    levels: ['A1', 'A2', 'B1', 'B2'],
  },
  {
    code: 'en-from-it',
    target: 'en',
    source: 'it',
    isDefault: false,
    position: 8,
    status: 'available',
    levels: ['A1', 'A2', 'B1', 'B2'],
  },
  {
    code: 'en-from-fr',
    target: 'en',
    source: 'fr',
    isDefault: false,
    position: 9,
    status: 'available',
    levels: ['A1', 'A2', 'B1', 'B2'],
  },
  /**
   * Francés para angloparlantes (docs/FROM_EN.md; prefijo fre, 20270313120000_from_en_courses.sql):
   * el francés de siempre con el apoyo en inglés. Abierto con la versión 1.0.
   */
  {
    code: 'fr-from-en',
    target: 'fr',
    source: 'en',
    isDefault: false,
    position: 12,
    status: 'available',
    levels: ['A1', 'A2', 'B1'],
  },
  /** Portugués de Brasil para angloparlantes (docs/FROM_EN.md; prefijo pte). */
  {
    code: 'pt-from-en',
    target: 'pt',
    source: 'en',
    isDefault: false,
    position: 13,
    status: 'available',
    levels: ['A1', 'A2', 'B1'],
  },
  /** Italiano para angloparlantes (docs/FROM_EN.md; prefijo ite). */
  {
    code: 'it-from-en',
    target: 'it',
    source: 'en',
    isDefault: false,
    position: 14,
    status: 'available',
    levels: ['A1', 'A2', 'B1'],
  },
  {
    code: 'zh-from-en',
    target: 'zh',
    source: 'en',
    isDefault: false,
    position: 15,
    status: 'available',
    levels: ['A1', 'A2', 'B1'],
  },
  /** Alemán para angloparlantes (docs/FROM_EN.md; prefijo dee). */
  {
    code: 'de-from-en',
    target: 'de',
    source: 'en',
    isDefault: false,
    position: 16,
    status: 'available',
    levels: ['A1', 'A2', 'B1'],
  },
  /** Japonés para angloparlantes (docs/FROM_EN.md; prefijo jae). */
  {
    code: 'ja-from-en',
    target: 'ja',
    source: 'en',
    isDefault: false,
    position: 17,
    status: 'available',
    levels: ['A1', 'A2', 'B1'],
  },
  /**
   * Español para francófonos (docs/FROM_EN.md §6; prefijo esf, 20270314120000_es_from_fr_course.sql):
   * el español de siempre con el apoyo en francés. Abierto con la versión 1.0.
   */
  {
    code: 'es-from-fr',
    target: 'es',
    source: 'fr',
    isDefault: false,
    position: 18,
    status: 'available',
    levels: ['A1', 'A2', 'B1'],
  },
  /** Italiano para francófonos (docs/FROM_EN.md §6; prefijo itf). Abierto con la versión 1.0. */
  {
    code: 'it-from-fr',
    target: 'it',
    source: 'fr',
    isDefault: false,
    position: 19,
    status: 'available',
    levels: ['A1', 'A2', 'B1'],
  },
  /** Portugués de Brasil para francófonos (docs/FROM_EN.md §6; prefijo ptf). */
  {
    code: 'pt-from-fr',
    target: 'pt',
    source: 'fr',
    isDefault: false,
    position: 20,
    status: 'available',
    levels: ['A1', 'A2', 'B1'],
  },
  /** Chino mandarín para francófonos (docs/FROM_EN.md §6; prefijo zhf). */
  {
    code: 'zh-from-fr',
    target: 'zh',
    source: 'fr',
    isDefault: false,
    position: 21,
    status: 'available',
    levels: ['A1', 'A2', 'B1'],
  },
  /** Japonés para francófonos (docs/FROM_EN.md §6; prefijo jaf). */
  {
    code: 'ja-from-fr',
    target: 'ja',
    source: 'fr',
    isDefault: false,
    position: 22,
    status: 'available',
    levels: ['A1', 'A2', 'B1'],
  },
  /** Alemán para francófonos (docs/FROM_EN.md §6; prefijo def). */
  {
    code: 'de-from-fr',
    target: 'de',
    source: 'fr',
    isDefault: false,
    position: 23,
    status: 'available',
    levels: ['A1', 'A2', 'B1'],
  },
  /** Español para lusófonos (docs/FROM_EN.md §7; prefijo esp). Oculto hasta la próxima versión. */
  {
    code: 'es-from-pt',
    target: 'es',
    source: 'pt',
    isDefault: false,
    position: 24,
    status: 'hidden',
    levels: ['A1', 'A2', 'B1'],
  },
  /** Francés para lusófonos (docs/FROM_EN.md §7; prefijo frp). Oculto hasta la próxima versión. */
  {
    code: 'fr-from-pt',
    target: 'fr',
    source: 'pt',
    isDefault: false,
    position: 25,
    status: 'hidden',
    levels: ['A1', 'A2', 'B1'],
  },
  /** Italiano para lusófonos (docs/FROM_EN.md §7; prefijo itp). Oculto hasta la próxima versión. */
  {
    code: 'it-from-pt',
    target: 'it',
    source: 'pt',
    isDefault: false,
    position: 26,
    status: 'hidden',
    levels: ['A1', 'A2', 'B1'],
  },
  /** Chino mandarín para lusófonos (docs/FROM_EN.md §7; prefijo zhp). Oculto hasta la próxima versión. */
  {
    code: 'zh-from-pt',
    target: 'zh',
    source: 'pt',
    isDefault: false,
    position: 27,
    status: 'hidden',
    levels: ['A1', 'A2', 'B1'],
  },
  /** Alemán para lusófonos (docs/FROM_EN.md §7; prefijo dep). Oculto hasta la próxima versión. */
  {
    code: 'de-from-pt',
    target: 'de',
    source: 'pt',
    isDefault: false,
    position: 28,
    status: 'hidden',
    levels: ['A1', 'A2', 'B1'],
  },
  /** Japonés para lusófonos (docs/FROM_EN.md §7; prefijo jpt). Oculto hasta la próxima versión. */
  {
    code: 'ja-from-pt',
    target: 'ja',
    source: 'pt',
    isDefault: false,
    position: 29,
    status: 'hidden',
    levels: ['A1', 'A2', 'B1'],
  },
  /** Español para italohablantes (docs/FROM_EN.md §8; prefijo esi). Oculto hasta la próxima versión. */
  {
    code: 'es-from-it',
    target: 'es',
    source: 'it',
    isDefault: false,
    position: 30,
    status: 'hidden',
    levels: ['A1', 'A2', 'B1'],
  },
  /** Francés para italohablantes (docs/FROM_EN.md §8; prefijo fri). Oculto hasta la próxima versión. */
  {
    code: 'fr-from-it',
    target: 'fr',
    source: 'it',
    isDefault: false,
    position: 31,
    status: 'hidden',
    levels: ['A1', 'A2', 'B1'],
  },
  /** Portugués de Brasil para italohablantes (docs/FROM_EN.md §8; prefijo pti). Oculto hasta la próxima versión. */
  {
    code: 'pt-from-it',
    target: 'pt',
    source: 'it',
    isDefault: false,
    position: 32,
    status: 'hidden',
    levels: ['A1', 'A2', 'B1'],
  },
  /** Chino para italohablantes (docs/FROM_EN.md §8; prefijo zhi). Oculto hasta la próxima versión. */
  {
    code: 'zh-from-it',
    target: 'zh',
    source: 'it',
    isDefault: false,
    position: 33,
    status: 'hidden',
    levels: ['A1', 'A2', 'B1'],
  },
  /** Alemán para italohablantes (docs/FROM_EN.md §8; prefijo dei). Oculto hasta la próxima versión. */
  {
    code: 'de-from-it',
    target: 'de',
    source: 'it',
    isDefault: false,
    position: 34,
    status: 'hidden',
    levels: ['A1', 'A2', 'B1'],
  },
  /** Japonés para italohablantes (docs/FROM_EN.md §8; prefijo jai). Oculto hasta la próxima versión. */
  {
    code: 'ja-from-it',
    target: 'ja',
    source: 'it',
    isDefault: false,
    position: 35,
    status: 'hidden',
    levels: ['A1', 'A2', 'B1'],
  },
];

/** Todos los cursos, también los ocultos (para reconocer un curso activo o inscripto). */
// Ordenados por public.courses.position (alemán y japonés por defecto van en 10 y 11, después de los de inglés).
export const ALL_COURSES: readonly CourseDef[] = [...DEFAULT_COURSES, ...EXTRA_COURSES].sort(
  (a, b) => a.position - b.position,
);

/** Idioma de destino de un curso (con su configuración). */
export const courseLanguage = (course: CourseDef): LanguageConfig => languageConfig(course.target);

/** Nombre en inglés del idioma de destino (consignas de un curso con apoyo en inglés). */
const ENGLISH_NAMES: Record<string, string> = {
  fr: 'French',
  it: 'Italian',
  pt: 'Portuguese',
  zh: 'Chinese',
  de: 'German',
  ja: 'Japanese',
  es: 'Spanish',
};

/** Nombre en francés del idioma de destino (curso con apoyo en francés: es-from-fr). */
const FRENCH_NAMES: Record<string, string> = {
  es: 'espagnol',
  it: 'italien',
  pt: 'portugais',
  zh: 'chinois',
  de: 'allemand',
  ja: 'japonais',
};

/** Nombre en portugués del idioma de destino (curso con apoyo en portugués: es-from-pt). */
const PORTUGUESE_NAMES: Record<string, string> = {
  es: 'espanhol',
  fr: 'francês',
  it: 'italiano',
  zh: 'chinês',
  de: 'alemão',
  ja: 'japonês',
};

/** Nombre en italiano del idioma de destino (curso con apoyo en italiano: es-, fr-from-it). */
const ITALIAN_NAMES: Record<string, string> = {
  es: 'spagnolo',
  fr: 'francese',
  pt: 'portoghese',
  zh: 'cinese',
  de: 'tedesco',
  ja: 'giapponese',
};

/**
 * Configuración del idioma que se estudia en un curso: la del destino y, si el curso se enseña desde
 * el inglés sin que el idioma lo declare (fr-from-en, docs/FROM_EN.md), el apoyo en inglés; si se
 * enseña desde el francés un idioma que declara otro apoyo (es-from-fr), el apoyo en francés.
 */
export function courseLanguageConfig(course: CourseDef | undefined): LanguageConfig {
  const language = languageConfig(course?.target);
  if (course?.source === 'fr' && course.target in FRENCH_NAMES && language.support?.code !== 'fr')
    return {
      ...language,
      support: { code: 'fr', targetName: FRENCH_NAMES[language.code] ?? language.code },
    };
  if (course?.source === 'pt' && course.target in PORTUGUESE_NAMES && language.support?.code !== 'pt')
    return {
      ...language,
      support: { code: 'pt', targetName: PORTUGUESE_NAMES[language.code] ?? language.code },
    };
  if (course?.source === 'it' && course.target in ITALIAN_NAMES && language.support?.code !== 'it')
    return {
      ...language,
      support: { code: 'it', targetName: ITALIAN_NAMES[language.code] ?? language.code },
    };
  if (!course || course.source !== 'en' || language.support) return language;
  return {
    ...language,
    support: { code: 'en', targetName: ENGLISH_NAMES[language.code] ?? language.code },
  };
}

/** Disponibilidad del curso: la suya o, sin ella, la del idioma de destino. */
export const courseStatus = (course: CourseDef): LanguageStatus =>
  course.status ?? courseLanguage(course).status;

/** Niveles publicados del curso: los suyos o, sin ellos, los del idioma de destino. */
export const courseLevels = (course: CourseDef): readonly string[] =>
  course.levels ?? courseLanguage(course).levels;

/** Si el usuario puede elegirlo: disponible, o beta para los testers de contenido. */
export function isCourseSelectable(course: CourseDef, isTester = false): boolean {
  const status = courseStatus(course);
  return status === 'available' || (status === 'beta' && isTester);
}

/** Los cursos que la app conoce (sin los ocultos): el espejo de public.courses. */
export const COURSES: readonly CourseDef[] = ALL_COURSES.filter(
  (c) => courseStatus(c) !== 'hidden',
);

export function courseByCode(code: string | null | undefined): CourseDef | undefined {
  return ALL_COURSES.find((c) => c.code === code);
}

/** El curso por defecto de un idioma de destino (el de `profiles.target_language`). */
export function defaultCourseFor(target: string | null | undefined): CourseDef {
  const code = languageConfig(target).code;
  return ALL_COURSES.find((c) => c.target === code && c.isDefault) ?? ALL_COURSES[0]!;
}

/**
 * Cursos que se pueden elegir desde un idioma de origen: disponibles (o beta para testers) y con
 * niveles publicados. Ordenados por `position`. Nunca los ocultos ni los «Próximamente».
 */
export function selectableCoursesFor(source: SourceLanguage, isTester = false): CourseDef[] {
  return ALL_COURSES.filter(
    (c) => c.source === source && isCourseSelectable(c, isTester) && courseLevels(c).length > 0,
  ).sort((a, b) => a.position - b.position);
}

/**
 * Curso activo de un perfil: el guardado (aunque no sea el por defecto de su idioma, p. ej.
 * en-from-pt) si es del idioma del perfil; si no (migración sin aplicar, o la caché optimista cambió
 * el idioma antes que el curso), el por defecto del idioma.
 */
export function activeCourseOf(profile: {
  target_language: string;
  active_course_code?: string | null;
}): CourseDef {
  const saved = courseByCode(profile.active_course_code);
  return saved && saved.target === profile.target_language
    ? saved
    : defaultCourseFor(profile.target_language);
}
