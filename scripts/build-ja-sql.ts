/**
 * Migración del japonés A1 U1–U16 y A2 U1–U12 (docs/JA_A1_A2.md, content/ja-course.ts),
 * sin publicar.
 *
 * Uso: npm run content:ja -- supabase/migrations/20270310120000_ja_a1_a2.sql
 *
 * Reutiliza la plantilla add-only de la fase C.3 (scripts/planned-units-sql.ts) sin cambiarla, como
 * la del alemán. No cambia el esquema: el CHECK de curriculum_units.level ya admite A1 y A2, y
 * `ref_levels` ya los tiene.
 *
 * El japonés no existía en public.languages (las FK de language_code lo exigen): la migración agrega la
 * fila 'ja' con content_status 'hidden' y ranked_available false, y el curso por defecto ja-from-es con
 * status 'hidden' (el trigger curriculum_units_course_code exige un curso para cada unidad). Toda elección de curso, amistoso o
 * Ranked exige 'available', así que nadie puede elegirlo hasta habilitarlo aparte.
 *
 * - Unidades, palabras, lecciones y ejercicios nacen con is_published = false: nada cambia para nadie
 *   hasta publicarlas con la migración aparte (scripts/build-ja-publish-sql.ts).
 * - Ítems en `draft`: ninguna ruta de repasos los toma.
 * - Lo ya cargado no cambia; si una fila existe con otros datos,
 *   aborta.
 *
 * Antes de escribir exige el registro de ids y el contenido válido (content/ja-checks.ts).
 * Determinista: dos corridas dan el mismo archivo.
 */
import { writeFileSync } from 'node:fs';

import { registryCatalog } from '../content/comprehension';
import { JA_PATH } from '../content/ja-course';
import { jaProblems } from '../content/ja-checks';
import { assertIdsLock } from './ids-lock-file';
import { plannedUnitsSql } from './planned-units-sql';

export const JA_MIGRATION = '20270310120000_ja_a1_a2.sql';

const LANGUAGE_ROW = `insert into public.languages (code, name_es, is_target_available, content_status, ranked_available)
values ('ja', 'Japonés', false, 'hidden', false)
on conflict (code) do nothing;

-- Curso por defecto del japonés (la base asigna cada unidad a un curso; sin éste, la carga aborta). Oculto.
insert into public.courses (code, target_language, source_language, is_default, position, status)
values ('ja-from-es', 'ja', 'es', true, 11, 'hidden')
on conflict (code) do nothing;

do $polygo_language$
begin
  if not exists (select 1 from public.languages where code = 'ja' and content_status = 'hidden') then
    raise exception 'ja_load: public.languages ja no está oculto: no se carga encima de un japonés ya habilitado';
  end if;
  if not exists (select 1 from public.courses where code = 'ja-from-es' and target_language = 'ja'
                   and source_language = 'es' and is_default and status = 'hidden') then
    raise exception 'ja_load: el curso ja-from-es no está oculto o no es el esperado';
  end if;
end
$polygo_language$;

`;

export function jaSql() {
  const { sql, document } = plannedUnitsSql(JA_PATH, []);
  const body = sql.slice(sql.indexOf('do $polygo_content$'));
  if (body === sql) throw new Error('plantilla inesperada: falta el bloque do');
  const { units, words, lessons, exercises, catalog, versions, optionSets } = document;
  const header = `-- =====================================================================
-- Japonés (docs/JA_A1_A2.md): unidades nuevas ${units.map((u) => u.id).join(', ')},
-- generadas por scripts/build-ja-sql.ts. NO editar a mano: editar content/ja/a1/*.ts y
-- content/ja/a2/*.ts, correr npm test y regenerar.
-- Requiere 20261113120000_context_comprehension.sql (tipo context_choice). Sólo enlaza palabras propias (el japonés no tiene piloto).
-- No depende de las cargas de otros idiomas.
-- Agrega public.languages 'ja' (hidden, sin Ranked, sin destino) y el curso ja-from-es (hidden, por defecto);
-- si ya existen con otro estado, aborta.
-- Sin cambios de esquema. Contenido: sólo agrega; lo ya cargado no cambia; si difiere, aborta. No publica nada.
-- ${units.length} unidades (sin publicar) · ${lessons.length} lecciones (sin publicar) · ${words.length} palabras (sin publicar) · ${exercises.length} ejercicios (sin publicar)
-- Catálogo: ${catalog.concepts.length} conceptos (draft) · ${catalog.items.length} ítems (draft) · ${catalog.item_concepts.length} conceptos de ítems · ${catalog.placements.length} ubicaciones
-- Versiones: ${versions.versions.length} · Conjuntos de opciones: ${optionSets.option_sets.length}
--
-- ESTADO: escrita y probada en PGlite (supabase/tests/jaContent.test.mjs). NO aplicada en producción.
-- =====================================================================

`;
  return {
    sql: header + LANGUAGE_ROW + body.replaceAll("'planned_units: ", "'ja_load: "),
    document,
  };
}

if (require.main === module) {
  const out = process.argv[2];
  if (!out) {
    console.error(`Uso: npm run content:ja -- supabase/migrations/${JA_MIGRATION}`);
    process.exit(1);
  }
  assertIdsLock(registryCatalog());
  const problems = jaProblems();
  if (problems.length) {
    console.error(`El japonés no es válido:\n${problems.map((p) => `- ${p}`).join('\n')}`);
    process.exit(1);
  }
  const { sql, document } = jaSql();
  writeFileSync(out, sql, 'utf8');
  console.log(
    `${out}: ${document.units.length} unidades · ${document.lessons.length} lecciones · ${document.words.length} palabras · ${document.exercises.length} ejercicios · ${document.catalog.items.length} ítems (draft)`,
  );
}
