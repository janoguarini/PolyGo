/**
 * Migración de carga de un curso para angloparlantes (docs/FROM_EN.md): fr-from-en, A1–B1, sin
 * publicar.
 *
 * Uso: npx tsx scripts/build-from-en-sql.ts fr supabase/migrations/20270313120100_fr_from_en.sql
 *
 * Reutiliza la plantilla add-only (scripts/planned-units-sql.ts), como el inglés localizado
 * (scripts/build-en-src-sql.ts). El contenido se arma con el espacio de ids del curso (fre…) y se carga
 * con el language_code del destino: la base asigna el curso por el prefijo (requiere
 * 20270313120000_from_en_courses.sql).
 *
 * - Todo nace con is_published = false y los ítems en `draft`: nada cambia para nadie hasta publicar.
 * - B1 ya viene en lecciones cortas (2 partes): no hace falta la migración de lecciones cortas.
 * - Si una fila existe con otros datos, aborta. Determinista: dos corridas dan el mismo archivo.
 * - Se niega a escribir si falta una unidad o el validador encuentra problemas.
 */
import { writeFileSync } from 'node:fs';

import { fromEnCourse } from '../content/from-en/course';
import { courseSpec, type CourseKey } from '../content/from-en/namespaces';
import { FROM_EN_READY } from '../content/from-en/sources';
import { plannedUnitsSql } from './planned-units-sql';

/** Migración del curso que crea las filas de public.courses de cada clave. */
const OTHER_COURSE_MIGRATIONS: Partial<Record<CourseKey, string>> = {
  'es-fr': '20270314120000_es_from_fr_course.sql',
  'it-fr': '20270315120000_it_from_fr_course.sql',
  'pt-fr': '20270316120000_pt_from_fr_course.sql',
  'zh-fr': '20270317120000_zh_from_fr_course.sql',
  'ja-fr': '20270318120000_ja_from_fr_course.sql',
  'de-fr': '20270319120000_de_from_fr_course.sql',
  'es-pt': '20270322120000_es_from_pt_course.sql',
  'fr-pt': '20270323120000_fr_from_pt_course.sql',
  'it-pt': '20270324120000_it_from_pt_course.sql',
  'zh-pt': '20270325120000_zh_from_pt_course.sql',
  'de-pt': '20270326120000_de_from_pt_course.sql',
  'ja-pt': '20270327120000_ja_from_pt_course.sql',
  'es-it': '20270328120000_es_from_it_course.sql',
  'fr-it': '20270329120000_fr_from_it_course.sql',
  'ja-it': '20270402120000_ja_from_it_course.sql',
  'de-it': '20270401120000_de_from_it_course.sql',
  'zh-it': '20270331120000_zh_from_it_course.sql',
  'pt-it': '20270330120000_pt_from_it_course.sql',
};
export const COURSES_MIGRATION = (key: CourseKey) =>
  courseSpec(key).support === 'en'
    ? '20270313120000_from_en_courses.sql'
    : OTHER_COURSE_MIGRATIONS[key]!;

export function fromEnSql(key: CourseKey) {
  const course = fromEnCourse(key);
  const target = course.target;
  const { sql, document } = plannedUnitsSql(course.path, []);
  const start = sql.indexOf('do $polygo_content$');
  if (start < 0) throw new Error('plantilla inesperada: falta el bloque do');
  const ns = course.namespace;
  const body = sql
    .slice(start)
    .replaceAll(`"language_code":"${ns}"`, `"language_code":"${target}"`)
    .replaceAll("'planned_units: ", `'${ns}_load: `);
  if (body.includes(`"language_code":"${ns}"`))
    throw new Error('quedó un language_code del espacio de ids');
  const { units, words, lessons, exercises, catalog } = document;
  const header = `-- =====================================================================
-- ${course.code} (docs/FROM_EN.md): ${units.length} unidades (${units[0]?.id} … ${units.at(-1)?.id}),
-- generadas por scripts/build-from-en-sql.ts. NO editar a mano: editar content/from-en/${key}/*.json,
-- correr el validador (scripts/from-en-check.ts) y regenerar.
-- Requiere ${COURSES_MIGRATION(key)} (curso ${course.code}, prefijo ${ns}-).
-- Sin cambios de esquema. Sólo agrega; si algo ya cargado difiere, aborta. No publica nada.
-- B1 en lecciones cortas (2 partes por lección escrita).
-- ${units.length} unidades · ${lessons.length} lecciones · ${words.length} palabras · ${exercises.length} ejercicios (sin publicar)
-- Catálogo: ${catalog.concepts.length} conceptos · ${catalog.items.length} ítems (draft)
--
-- ESTADO: local. NO aplicada en producción.
-- =====================================================================

`;
  return { sql: header + body, course, document };
}

if (require.main === module) {
  const [target, out] = process.argv.slice(2);
  if (!FROM_EN_READY.includes(target as CourseKey) || !out) {
    console.error(
      `Uso: npx tsx scripts/build-from-en-sql.ts <${FROM_EN_READY.join('|')}> <archivo.sql>`,
    );
    process.exit(1);
  }
  const { sql, course } = fromEnSql(target as CourseKey);
  if (course.missing.length || course.problems.length) {
    for (const p of course.problems) console.error(`- ${p}`);
    console.error(`Faltan ${course.missing.length} unidades: ${course.missing.join(', ')}`);
    process.exit(1);
  }
  writeFileSync(out, sql);
  console.log(`${out}: ${sql.length} bytes`);
}
