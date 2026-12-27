/**
 * Publicación de inglés A1 U13 «Letras y datos personales» y U14 «Precios y compras» (en-from-es), con
 * la ruta `en.a1.route.v3`: U1–U12 como siempre y U13 y U14 AL FINAL de A1.
 *
 * Uso: npx tsx scripts/build-a1-publish-sql.ts
 *      (escribe supabase/pending/<A1_PUBLISH> y supabase/rollback/<A1_PUBLISH sin .sql>.down.sql)
 *
 * Por qué una v3: la v2 (U13 después de U3, U14 después de U7) le pondría una unidad nueva en el medio a
 * quien ya pasó por ahí, y una ruta no se modifica (20261114120000_curriculum_routes.sql). En la v3 cada
 * unidad queda en su propia posición (13 y 14), así que cualquier build la dibuja bien: requisito de
 * cliente 0 (con 1, las altas con Google o Apple, que no declaran nivel de cliente, quedarían en la v1).
 *
 * El traslado: la asignación de una cuenta no se actualiza (guardia de la C.4). Acá se reemplaza la fila,
 * una única vez y en la misma transacción; como la v3 empieza con la v1 completa, nadie pierde ni cambia
 * nada de lo que ya tenía. El progreso no se toca.
 *
 * Publica todo lo cargado en esas dos unidades (lecciones escritas, «En contexto» y los ejercicios que
 * agregó el cierre de A1). Los ítems context_choice siguen en draft (D4), como en la publicación de A2.
 * Lo demás que está sin publicar en U1–U12 queda como está. Determinista.
 */
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { COMPREHENSION_OBJECTIVES, COMPREHENSION_PATH } from '../content/comprehension';
import { PLANNED_PATH } from '../content/planned';
import { PLANNED_OBJECTIVES } from '../content/planned-objectives';
import { SUPPLEMENT_PATH } from '../content/supplement';
import { contentDocument } from './content-document';
import { assertNoDelimiters } from './content-sql';

export const A1_PUBLISH = '20270409120000_publish_en_a1_u13_u14.sql';
export const A1_PUBLISH_DOWN = A1_PUBLISH.replace('.sql', '.down.sql');
export const A1_UNITS = ['a1-u13', 'a1-u14'];
export const ROUTE_V3 = [
  ...Array.from({ length: 12 }, (_, i) => `a1-u${String(i + 1).padStart(2, '0')}`),
  ...A1_UNITS,
];

export function a1PublishIds() {
  const docs = [
    contentDocument(PLANNED_PATH, { objectives: PLANNED_OBJECTIVES }),
    contentDocument(COMPREHENSION_PATH, { objectives: COMPREHENSION_OBJECTIVES }),
    contentDocument(SUPPLEMENT_PATH, { objectives: [] }),
  ];
  const uniq = (xs: string[]) => [...new Set(xs)].sort();
  const lessons = uniq(
    docs.flatMap((d) => d.lessons.filter((l) => A1_UNITS.includes(l.unit_id)).map((l) => l.id)),
  );
  const exercises = uniq(
    docs.flatMap((d) => d.exercises.filter((e) => lessons.includes(e.lesson_id)).map((e) => e.id)),
  );
  const words = uniq(
    docs.flatMap((d) => d.words.filter((w) => A1_UNITS.includes(w.unit_id)).map((w) => w.id)),
  );
  const types = new Map(docs.flatMap((d) => d.catalog.items.map((i) => [i.id, i.type] as const)));
  const all = uniq(
    docs.flatMap((d) =>
      d.catalog.placements.filter((p) => exercises.includes(p.exercise_id)).map((p) => p.item_id),
    ),
  );
  return {
    units: A1_UNITS,
    words,
    lessons,
    exercises,
    items: all.filter((i) => types.get(i) !== 'context_choice'),
    draft_items: all.filter((i) => types.get(i) === 'context_choice'),
  };
}

const list = (key: string) => `(select jsonb_array_elements_text(d -> '${key}'))`;

/** Pasa a `to` las cuentas de inglés A1 que están en `from`. */
const moveSql = (from: string, to: string) => `lock table public.user_curriculum_routes in share row exclusive mode;
select coalesce(jsonb_agg(to_jsonb(a)), '[]') into v_moved
from public.user_curriculum_routes a
where a.language_code = 'en' and a.level = 'A1' and a.route_id = '${from}';
delete from public.user_curriculum_routes a
where a.language_code = 'en' and a.level = 'A1' and a.route_id = '${from}';
insert into public.user_curriculum_routes (user_id, language_code, level, route_id, source, assigned_at)
select x.user_id, 'en', 'A1', '${to}', x.source, x.assigned_at
from jsonb_to_recordset(v_moved) as x(user_id uuid, source text, assigned_at timestamptz);`;

export function a1PublishSql() {
  const ids = a1PublishIds();
  const payload = JSON.stringify(ids);
  assertNoDelimiters(payload);
  const sql = `-- =====================================================================
-- Publicación de inglés A1 U13 y U14 (en-from-es) al final de A1, generada por
-- scripts/build-a1-publish-sql.ts (ahí está el porqué de cada paso). NO editar a mano: regenerar.
-- Requiere 20270408120000_en_a1_u14_fixes.sql (correcciones de U14).
--
--   1. Publica ${ids.units.length} unidades · ${ids.lessons.length} lecciones · ${ids.exercises.length} ejercicios · ${ids.words.length} palabras. Activa ${ids.items.length} ítems para
--      los repasos; los ${ids.draft_items.length} de comprensión siguen en draft (D4).
--   2. Crea y habilita la ruta en.a1.route.v3: U1–U12 y después U13 y U14. La v1 sigue de respaldo y la
--      v2 sigue apagada.
--   3. Pasa las cuentas de la v1 a la v3 (también las altas nuevas). No toca el progreso.
--
-- Todo o nada (un solo bloque) e idempotente. Marcha atrás: supabase/rollback/${A1_PUBLISH_DOWN}
-- ESTADO: escrita y probada en local (supabase/tests/a1Publish.test.mjs). APLICADA en producción el 2026-12-27.
-- =====================================================================

do $polygo_publish$
declare
  d constant jsonb := $ids$${payload}$ids$::jsonb;
  v_bad text;
  v_moved jsonb;
begin

-- 1. Lo que hay en U13 y U14 es exactamente lo esperado: ni falta ni sobra nada.
select string_agg(x, ', ') into v_bad from (
  select x from ${list('units')} t(x)
  where not exists (select 1 from public.curriculum_units u where u.id = x and u.language_code = 'en'
                    and u.level = 'A1' and u.course_code = 'en-from-es' and u.position in (13, 14))
  union all
  select x from ${list('words')} t(x)
  where not exists (select 1 from public.words w where w.id = x and w.unit_id in ${list('units')})
  union all
  select x from ${list('lessons')} t(x)
  where not exists (select 1 from public.lessons l where l.id = x and l.unit_id in ${list('units')})
  union all
  select x from ${list('exercises')} t(x)
  where not exists (select 1 from public.exercises e where e.id = x and e.lesson_id in ${list('lessons')})
) z;
if v_bad is not null then raise exception 'a1_publish: filas que faltan: %', v_bad; end if;

select string_agg(z.id, ', ') into v_bad from (
  select w.id from public.words w where w.unit_id in ${list('units')} and w.id not in ${list('words')}
  union all
  select l.id from public.lessons l where l.unit_id in ${list('units')} and l.id not in ${list('lessons')}
  union all
  select e.id from public.exercises e where e.lesson_id in ${list('lessons')} and e.id not in ${list('exercises')}
) z;
if v_bad is not null then raise exception 'a1_publish: filas inesperadas: %', v_bad; end if;

select string_agg(e.id, ', ') into v_bad
from public.exercises e join public.exercise_items i on i.id = e.item_id
where e.id in ${list('exercises')}
  and (i.type = 'context_choice') is distinct from (i.id in ${list('draft_items')});
if v_bad is not null then raise exception 'a1_publish: ítems con un tipo inesperado: %', v_bad; end if;

-- Las correcciones de U14 tienen que estar aplicadas antes de que alguien la vea.
if not exists (select 1 from public.exercises
               where id in ${list('exercises')} and 'The milk costs two dollars.' = any(accepted_answers)) then
  raise exception 'a1_publish: falta aplicar 20270408120000_en_a1_u14_fixes.sql';
end if;

-- 2. Publicación.
update public.curriculum_units set is_published = true where id in ${list('units')} and not is_published;
update public.words set is_published = true where id in ${list('words')} and not is_published;
update public.lessons set is_published = true where id in ${list('lessons')} and not is_published;
update public.exercises set is_published = true where id in ${list('exercises')} and not is_published;
update public.concepts set status = 'active' where id in ${list('words')} and status = 'draft';
update public.exercise_items set status = 'active' where id in ${list('items')} and status = 'draft';

-- 3. Ruta v3.
insert into public.curriculum_routes (id, language_code, level, version, fallback, enabled, description_es)
values ('en.a1.route.v3', 'en', 'A1', 3, false, false, 'Recorrido original (U1 a U12) y después U13 y U14.')
on conflict (id) do nothing;

insert into public.curriculum_route_units (route_id, unit_id, position)
select 'en.a1.route.v3', x.unit_id, x.position
from (values ${ROUTE_V3.map((u, i) => `('${u}', ${i + 1})`).join(', ')}) as x(unit_id, position)
where not exists (select 1 from public.curriculum_route_units where route_id = 'en.a1.route.v3');

insert into public.curriculum_route_client_requirements (route_id, min_curriculum_api)
select 'en.a1.route.v3', 0
where not exists (select 1 from public.curriculum_route_client_requirements where route_id = 'en.a1.route.v3');

-- Habilita la v3 (comprueba que esté lista) y la deja como la ruta de las altas nuevas.
perform public.curriculum_enable_route('en.a1.route.v3');

-- 4. Cuentas existentes: de la v1 a la v3.
${moveSql('en.a1.route.v1', 'en.a1.route.v3')}

-- 5. Comprobación final.
if (select string_agg(unit_id, ',' order by position) from public.curriculum_route_units
    where route_id = 'en.a1.route.v3') is distinct from '${ROUTE_V3.join(',')}'
   or exists (select 1 from public.user_curriculum_routes where route_id = 'en.a1.route.v1')
   or exists (select 1 from public.exercises where id in ${list('exercises')} and not is_published)
   or exists (select 1 from public.lessons where id in ${list('lessons')} and not is_published)
then
  raise exception 'a1_publish: el estado final no es el esperado';
end if;

end
$polygo_publish$;
`;

  const down = `-- Marcha atrás de ${A1_PUBLISH}, generada por scripts/build-a1-publish-sql.ts.
-- Las cuentas vuelven a la v1, la v3 queda apagada y U13 y U14 vuelven a estar sin publicar. No borra
-- progreso: si alguien ya hizo una de esas lecciones, queda guardado (se ve de nuevo al republicar).
-- Idempotente.
do $polygo_publish$
declare
  d constant jsonb := $ids$${payload}$ids$::jsonb;
  v_moved jsonb;
begin
update public.curriculum_route_enrollment set route_id = 'en.a1.route.v1'
where language_code = 'en' and level = 'A1' and route_id = 'en.a1.route.v3';

${moveSql('en.a1.route.v3', 'en.a1.route.v1')}

update public.curriculum_routes set enabled = false, enabled_at = null where id = 'en.a1.route.v3' and enabled;

update public.exercise_items set status = 'draft' where id in ${list('items')} and status = 'active';
update public.concepts set status = 'draft' where id in ${list('words')} and status = 'active';
update public.exercises set is_published = false where id in ${list('exercises')} and is_published;
update public.lessons set is_published = false where id in ${list('lessons')} and is_published;
update public.words set is_published = false where id in ${list('words')} and is_published;
update public.curriculum_units set is_published = false where id in ${list('units')} and is_published;
end
$polygo_publish$;
`;
  return { sql, down, ids };
}

if (process.argv[1]?.replaceAll('\\', '/').endsWith('scripts/build-a1-publish-sql.ts')) {
  const { sql, down, ids } = a1PublishSql();
  const root = join(__dirname, '..', 'supabase');
  writeFileSync(join(root, 'pending', A1_PUBLISH), sql, 'utf8');
  writeFileSync(join(root, 'rollback', A1_PUBLISH_DOWN), down, 'utf8');
  console.log(Object.entries(ids).map(([k, v]) => `${k}: ${v.length}`).join(' · '));
}
