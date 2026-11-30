/**
 * Migración del portugués de Brasil B1 U1–U12 (docs/PT_B1.md, content/pt-course.ts → PT_B1_PATH), sin publicar.
 *
 * Uso: npm run content:pt-b1 -- supabase/migrations/20270129120000_pt_b1.sql
 *
 * Reutiliza la plantilla add-only de la fase C.3 (scripts/planned-units-sql.ts) sin cambiarla, como
 * el A1/A2 del portugués y el B1 del inglés. No cambia el esquema: el CHECK de curriculum_units.level ya
 * admite B1 (20261122120000_b1_en.sql) y `ref_levels` ya lo tiene.
 *
 * - Unidades, palabras, lecciones y ejercicios nacen con is_published = false: nada cambia para nadie
 *   hasta publicarlas con la migración aparte (scripts/build-pt-b1-publish-sql.ts).
 * - Ítems en `draft`: ninguna ruta de repasos los toma.
 * - Lo ya cargado no cambia; si una fila existe con otros datos,
 *   aborta.
 *
 * Antes de escribir exige el registro de ids y el contenido válido (content/pt-checks.ts).
 * Determinista: dos corridas dan el mismo archivo.
 */
import { writeFileSync } from 'node:fs';

import { registryCatalog } from '../content/comprehension';
import { PT_B1_PATH } from '../content/pt-course';
import { ptProblems, ptWritingProblems } from '../content/pt-checks';
import { assertIdsLock } from './ids-lock-file';
import { plannedUnitsSql } from './planned-units-sql';

export const PT_B1_MIGRATION = '20270129120000_pt_b1.sql';

export function ptB1Sql() {
  const { sql, document } = plannedUnitsSql(PT_B1_PATH, []);
  const body = sql.slice(sql.indexOf('do $polygo_content$'));
  if (body === sql) throw new Error('plantilla inesperada: falta el bloque do');
  const { units, words, lessons, exercises, catalog, versions, optionSets } = document;
  const header = `-- =====================================================================
-- Portugués de Brasil B1 (docs/PT_B1.md): unidades nuevas ${units.map((u) => u.id).join(', ')},
-- generadas por scripts/build-pt-b1-sql.ts. NO editar a mano: editar content/pt/b1/*.ts,
-- correr npm test y regenerar.
-- Requiere 20261113120000_context_comprehension.sql (tipo context_choice) y 20261122120000_b1_en.sql
-- (CHECK de nivel con B1). Sólo enlaza palabras propias del B1. No depende de las cargas de otros idiomas.
-- Sin cambios de esquema. Contenido: sólo agrega; lo ya cargado no cambia; si difiere, aborta. No publica nada.
-- ${units.length} unidades (sin publicar) · ${lessons.length} lecciones (sin publicar) · ${words.length} palabras (sin publicar) · ${exercises.length} ejercicios (sin publicar)
-- Catálogo: ${catalog.concepts.length} conceptos (draft) · ${catalog.items.length} ítems (draft) · ${catalog.item_concepts.length} conceptos de ítems · ${catalog.placements.length} ubicaciones
-- Versiones: ${versions.versions.length} · Conjuntos de opciones: ${optionSets.option_sets.length}
--
-- ESTADO: generada en local (docs/PT_B1.md). NO aplicada en producción.
-- =====================================================================

`;
  return { sql: header + body.replaceAll("'planned_units: ", "'pt_b1_load: "), document };
}

if (require.main === module) {
  const out = process.argv[2];
  if (!out) {
    console.error(`Uso: npm run content:pt-b1 -- supabase/migrations/${PT_B1_MIGRATION}`);
    process.exit(1);
  }
  assertIdsLock(registryCatalog());
  const problems = [...ptProblems(), ...ptWritingProblems()];
  if (problems.length) {
    console.error(
      `El portugués (con el B1) no es válido:\n${problems.map((p) => `- ${p}`).join('\n')}`,
    );
    process.exit(1);
  }
  const { sql, document } = ptB1Sql();
  writeFileSync(out, sql, 'utf8');
  console.log(
    `${out}: ${document.units.length} unidades · ${document.lessons.length} lecciones · ${document.words.length} palabras · ${document.exercises.length} ejercicios · ${document.catalog.items.length} ítems (draft)`,
  );
}
