/**
 * Migración del alemán A1 U1–U17 y A2 U1–U13 (docs/DE_A1_A2.md, content/de-course.ts),
 * sin publicar.
 *
 * Uso: npm run content:de -- supabase/migrations/20270306120000_de_a1_a2.sql
 *
 * Reutiliza la plantilla add-only de la fase C.3 (scripts/planned-units-sql.ts) sin cambiarla, como
 * la del francés. No cambia el esquema: el CHECK de curriculum_units.level ya admite A1 y A2, y
 * `ref_levels` ya los tiene.
 *
 * El alemán no existía en public.languages (las FK de language_code lo exigen): la migración agrega la
 * fila 'de' con content_status 'hidden' y ranked_available false, y el curso por defecto de-from-es con
 * status 'hidden' (el trigger curriculum_units_course_code exige un curso para cada unidad). Toda elección de curso, amistoso o
 * Ranked exige 'available', así que nadie puede elegirlo hasta habilitarlo aparte.
 *
 * - Unidades, palabras, lecciones y ejercicios nacen con is_published = false: nada cambia para nadie
 *   hasta publicarlas con la migración aparte (scripts/build-de-publish-sql.ts).
 * - Ítems en `draft`: ninguna ruta de repasos los toma.
 * - Lo ya cargado no cambia; si una fila existe con otros datos,
 *   aborta.
 *
 * Antes de escribir exige el registro de ids y el contenido válido (content/de-checks.ts).
 * Determinista: dos corridas dan el mismo archivo.
 */
import { writeFileSync } from 'node:fs';

import { registryCatalog } from '../content/comprehension';
import { DE_PATH } from '../content/de-course';
import { deProblems, deWritingProblems } from '../content/de-checks';
import { assertIdsLock } from './ids-lock-file';
import { plannedUnitsSql } from './planned-units-sql';

export const DE_MIGRATION = '20270306120000_de_a1_a2.sql';

const LANGUAGE_ROW = `insert into public.languages (code, name_es, is_target_available, content_status, ranked_available)
values ('de', 'Alemán', false, 'hidden', false)
on conflict (code) do nothing;

-- Curso por defecto del alemán (la base asigna cada unidad a un curso; sin éste, la carga aborta). Oculto.
insert into public.courses (code, target_language, source_language, is_default, position, status)
values ('de-from-es', 'de', 'es', true, 10, 'hidden')
on conflict (code) do nothing;

do $polygo_language$
begin
  if not exists (select 1 from public.languages where code = 'de' and content_status = 'hidden') then
    raise exception 'de_load: public.languages de no está oculto: no se carga encima de un alemán ya habilitado';
  end if;
  if not exists (select 1 from public.courses where code = 'de-from-es' and target_language = 'de'
                   and source_language = 'es' and is_default and status = 'hidden') then
    raise exception 'de_load: el curso de-from-es no está oculto o no es el esperado';
  end if;
end
$polygo_language$;

`;

export function deSql() {
  const { sql, document } = plannedUnitsSql(DE_PATH, []);
  const body = sql.slice(sql.indexOf('do $polygo_content$'));
  if (body === sql) throw new Error('plantilla inesperada: falta el bloque do');
  const { units, words, lessons, exercises, catalog, versions, optionSets } = document;
  const header = `-- =====================================================================
-- Alemán (docs/DE_A1_A2.md): unidades nuevas ${units.map((u) => u.id).join(', ')},
-- generadas por scripts/build-de-sql.ts. NO editar a mano: editar content/de/a1/*.ts y
-- content/de/a2/*.ts, correr npm test y regenerar.
-- Requiere 20261113120000_context_comprehension.sql (tipo context_choice). Sólo enlaza palabras propias (el alemán no tiene piloto).
-- No depende de las cargas de otros idiomas.
-- Agrega public.languages 'de' (hidden, sin Ranked, sin destino) y el curso de-from-es (hidden, por defecto);
-- si ya existen con otro estado, aborta.
-- Sin cambios de esquema. Contenido: sólo agrega; lo ya cargado no cambia; si difiere, aborta. No publica nada.
-- ${units.length} unidades (sin publicar) · ${lessons.length} lecciones (sin publicar) · ${words.length} palabras (sin publicar) · ${exercises.length} ejercicios (sin publicar)
-- Catálogo: ${catalog.concepts.length} conceptos (draft) · ${catalog.items.length} ítems (draft) · ${catalog.item_concepts.length} conceptos de ítems · ${catalog.placements.length} ubicaciones
-- Versiones: ${versions.versions.length} · Conjuntos de opciones: ${optionSets.option_sets.length}
--
-- ESTADO: escrita y probada en PGlite (supabase/tests/deContent.test.mjs). NO aplicada en producción.
-- =====================================================================

`;
  return {
    sql: header + LANGUAGE_ROW + body.replaceAll("'planned_units: ", "'de_load: "),
    document,
  };
}

if (require.main === module) {
  const out = process.argv[2];
  if (!out) {
    console.error(`Uso: npm run content:de -- supabase/migrations/${DE_MIGRATION}`);
    process.exit(1);
  }
  assertIdsLock(registryCatalog());
  const problems = [...deProblems(), ...deWritingProblems()];
  if (problems.length) {
    console.error(`El alemán no es válido:\n${problems.map((p) => `- ${p}`).join('\n')}`);
    process.exit(1);
  }
  const { sql, document } = deSql();
  writeFileSync(out, sql, 'utf8');
  console.log(
    `${out}: ${document.units.length} unidades · ${document.lessons.length} lecciones · ${document.words.length} palabras · ${document.exercises.length} ejercicios · ${document.catalog.items.length} ítems (draft)`,
  );
}
