/**
 * Lecciones cortas en B1 y B2: migración que parte cada lección escrita de B1 en 2 lecciones y de B2
 * en 3 (content/path.ts, `shortLessons`/`splitLesson`), en los 13 cursos-nivel publicados.
 *
 *   npm run content:short -- supabase/migrations/<archivo>.sql ops/short-lessons/rollback.sql
 *
 * Por qué: los textos de B1/B2 son largos; una lección de 9–10 ejercicios tardaba ~3 min en B1 y
 * ~5,5 min en B2 (contra ~1,8 min en A1). Mejor más lecciones cortas.
 *
 * Qué hace (y qué no):
 * - La parte 1 conserva el id de la lección (y con él el progreso, las sesiones y las tareas de
 *   escritura); las siguientes son lecciones nuevas `<lección>-p2`, `-p3`, con el mismo objetivo y
 *   cierre, sin introducción (la explicación va en la parte 1).
 * - Los ejercicios NO se recrean: se mueven de lección (UPDATE de lesson_id) con su mismo id, ítem,
 *   versión y posición; así siguen valiendo Ranked, el historial de intentos y el repaso espaciado.
 * - Títulos: «Título · 1/2», «Título · 2/2», sobre el título que tiene hoy la base.
 * - Posiciones de todas las lecciones de las unidades afectadas, renumeradas según el camino nuevo.
 * - Quien ya terminó una lección recibe las partes nuevas con el mismo progreso (sin huecos en el
 *   mapa ni desbloqueos rotos).
 * - Repasos, escucha, palabras y repaso final: sin cambios.
 * - Aborta con un mensaje si la base no coincide con lo esperado (ids, cantidades) o si ya se aplicó.
 *
 * Los caminos de content/ siguen describiendo la carga original (sus migraciones se reconstruyen en
 * los tests); el corte vive sólo en esta migración.
 */
import { writeFileSync } from 'node:fs';

import type { PathUnit } from '../content';
import { B1_PATH } from '../content/b1';
import { B2_PATH } from '../content/b2';
import { enSrcCourse } from '../content/en-src/course';
import { EN_SOURCES } from '../content/en-src/localize';
import { ES_B1_PATH } from '../content/es-course';
import { FR_B1_PATH } from '../content/fr-course';
import { IT_B1_PATH } from '../content/it-course';
import { lessonExerciseId, shortLessons } from '../content/path';
import { PT_B1_PATH } from '../content/pt-course';
import { ZH_B1_PATH } from '../content/zh-course';

/** Partes por lección escrita según el nivel. */
export const SHORT_LESSON_PARTS = { B1: 2, B2: 3 } as const;

/** Los caminos B1/B2 cargados en producción (13 cursos-nivel). */
export function shortLessonPaths(): PathUnit[] {
  const enSrc = EN_SOURCES.flatMap((s) =>
    enSrcCourse(s).path.filter((p) => p.level === 'B1' || p.level === 'B2'),
  );
  return [
    ...B1_PATH,
    ...B2_PATH,
    ...ES_B1_PATH,
    ...FR_B1_PATH,
    ...IT_B1_PATH,
    ...PT_B1_PATH,
    ...ZH_B1_PATH,
    ...enSrc,
  ];
}

export interface ShortLessonsPlan {
  /** Lecciones nuevas: parte `part` de `total` de la lección `base`, con `n` ejercicios. */
  parts: { id: string; base: string; part: number; total: number; n: number }[];
  /** Lecciones partidas: id, ejercicios hoy (entera) y los que le quedan (parte 1), y partes. */
  bases: { id: string; before: number; after: number; total: number }[];
  /** Ejercicios que cambian de lección. */
  moves: { exercise: string; lesson: string; base: string }[];
  /** Posición final de cada lección de las unidades afectadas (y la de hoy, para deshacer). */
  positions: { id: string; position: number; before: number | null }[];
}

export function shortLessonsPlan(paths: readonly PathUnit[] = shortLessonPaths()): ShortLessonsPlan {
  const plan: ShortLessonsPlan = { parts: [], bases: [], moves: [], positions: [] };
  for (const p of paths) {
    const parts = SHORT_LESSON_PARTS[p.level as keyof typeof SHORT_LESSON_PARTS];
    if (!parts) throw new Error(`${p.language} ${p.level}: nivel sin lecciones cortas`);
    const before = new Map(p.lessons.map((l) => [l.id, l]));
    const after = shortLessons(p.lessons, parts);
    for (const l of after) {
      plan.positions.push({ id: l.id, position: l.position, before: before.get(l.id)?.position ?? null });
      const base = l.exerciseBase;
      if (!base) continue;
      const original = before.get(base);
      if (!original) throw new Error(`${l.id}: sin lección original ${base}`);
      const total = after.filter((x) => x.exerciseBase === base).length;
      if (l.id === base) {
        plan.bases.push({ id: base, before: original.exercises.length, after: l.exercises.length, total });
        continue;
      }
      const part = Number(/-p(\d)$/.exec(l.id)?.[1]);
      plan.parts.push({ id: l.id, base, part, total, n: l.exercises.length });
      l.exercises.forEach((_, i) =>
        plan.moves.push({ exercise: lessonExerciseId(l, i), lesson: l.id, base }),
      );
    }
  }
  return plan;
}

const q = (s: string) => {
  if (!/^[a-z0-9-]+$/.test(s)) throw new Error(`id inesperado: ${s}`);
  return `'${s}'`;
};

function values(rows: string[]) {
  return rows.join(',\n    ');
}

/** Tamaño de cada parte de cada lección partida, en orden (parte 1 primero). */
export function partSizes(plan: ShortLessonsPlan): { id: string; sizes: number[] }[] {
  return plan.bases.map((b) => ({
    id: b.id,
    sizes: [
      b.after,
      ...plan.parts
        .filter((p) => p.base === b.id)
        .sort((x, y) => x.part - y.part)
        .map((p) => p.n),
    ],
  }));
}

/**
 * La migración lleva sólo la lista compacta (lección → tamaños de sus partes); los ejercicios que se
 * mueven (`<lección>-eNN` consecutivos, ver lessonExerciseId) y las posiciones nuevas se calculan en
 * SQL con las mismas reglas que `shortLessons`. La prueba en PGlite compara el resultado con el plan
 * completo, ejercicio por ejercicio y posición por posición.
 */
export function shortLessonsSql(plan: ShortLessonsPlan = shortLessonsPlan()) {
  const sizes = partSizes(plan);
  const lessonsInUnits = plan.positions.length - plan.parts.length;
  const sql = `-- =====================================================================
-- Lecciones cortas en B1 y B2: cada lección escrita se parte en 2 (B1) o 3 (B2) lecciones seguidas.
-- Generada por scripts/build-short-lessons-sql.ts. NO editar a mano.
-- ${plan.bases.length} lecciones partidas · ${plan.parts.length} lecciones nuevas · ${plan.moves.length} ejercicios movidos (mismo id) · ${plan.positions.length} lecciones en las unidades afectadas
-- Los ejercicios no se recrean: cambian de lección con su id, ítem, versión y posición.
-- Quien ya completó una lección recibe sus partes nuevas con el mismo progreso.
-- Aborta si la base no coincide o si ya se aplicó. Deshacer: ops/short-lessons/rollback.sql
-- ESTADO: APLICADA en producción 2026-12-05 (apply_migration short_lessons_b1_b2).
-- =====================================================================

do $short_lessons$
declare
  v_bad text;
  v_n int;
begin
  -- Lección partida → ejercicios de cada parte, en orden.
  create temp table _sl_bases (id text primary key, sizes int[] not null) on commit drop;
  insert into _sl_bases values
    ${values(sizes.map((s) => `(${q(s.id)}, '{${s.sizes.join(',')}}')`))};

  create temp table _sl_parts on commit drop as
  select b.id || '-p' || k as id, b.id as base, k as part, cardinality(b.sizes) as total,
         b.sizes[k] as n,
         (select sum(x)::int from unnest(b.sizes[1:k - 1]) x) as "offset"
  from _sl_bases b, generate_series(2, cardinality(b.sizes)) k;

  create temp table _sl_moves on commit drop as
  select p.base || '-e' || lpad((p."offset" + i)::text, 2, '0') as exercise, p.id as lesson, p.base
  from _sl_parts p, generate_series(1, p.n) i;

  -- ---------- Controles previos ----------
  select count(*) into v_n from _sl_parts;
  if v_n <> ${plan.parts.length} then raise exception 'short_lessons: % partes (se esperaban ${plan.parts.length})', v_n; end if;
  select count(*) into v_n from _sl_moves;
  if v_n <> ${plan.moves.length} then raise exception 'short_lessons: % movimientos (se esperaban ${plan.moves.length})', v_n; end if;

  select string_agg(p.id, ', ') into v_bad from _sl_parts p join public.lessons l on l.id = p.id;
  if v_bad is not null then
    raise exception 'short_lessons: ya aplicada (existen %)', left(v_bad, 300);
  end if;

  select string_agg(b.id, ', ') into v_bad from _sl_bases b
  where not exists (select 1 from public.lessons l where l.id = b.id)
     or (select count(*) from public.exercises e where e.lesson_id = b.id)
        <> (select sum(x) from unnest(b.sizes) x);
  if v_bad is not null then
    raise exception 'short_lessons: lección inexistente o con otra cantidad de ejercicios: %', left(v_bad, 300);
  end if;

  select string_agg(m.exercise, ', ') into v_bad from _sl_moves m
  where not exists (select 1 from public.exercises e where e.id = m.exercise and e.lesson_id = m.base);
  if v_bad is not null then
    raise exception 'short_lessons: ejercicios que no están en su lección: %', left(v_bad, 300);
  end if;

  create temp table _sl_units on commit drop as
  select distinct l.unit_id from public.lessons l join _sl_bases b on b.id = l.id;

  select count(*) into v_n from public.lessons l where l.unit_id in (select unit_id from _sl_units);
  if v_n <> ${lessonsInUnits} then
    raise exception 'short_lessons: % lecciones en las unidades afectadas (se esperaban ${lessonsInUnits})', v_n;
  end if;

  -- Posiciones de hoy: 1..N sin huecos en cada unidad (el cálculo de las nuevas lo supone).
  select string_agg(unit_id, ', ') into v_bad from (
    select l.unit_id from public.lessons l where l.unit_id in (select unit_id from _sl_units)
    group by l.unit_id having max(l.position) <> count(*) or min(l.position) <> 1) x;
  if v_bad is not null then
    raise exception 'short_lessons: unidades con posiciones salteadas: %', left(v_bad, 300);
  end if;

  -- ---------- Posiciones nuevas ----------
  -- Cada lección baja tantos lugares como partes nuevas haya antes que ella en su unidad; la parte k
  -- va k - 1 lugares después de su original.
  create temp table _sl_pos on commit drop as
  select l.id, l.unit_id,
         l.position + coalesce((
           select sum(cardinality(b.sizes) - 1)::int
           from _sl_bases b join public.lessons lb on lb.id = b.id
           where lb.unit_id = l.unit_id and lb.position < l.position), 0) as position
  from public.lessons l where l.unit_id in (select unit_id from _sl_units);
  insert into _sl_pos
  select p.id, s.unit_id, s.position + p.part - 1 from _sl_parts p join _sl_pos s on s.id = p.base;

  -- ---------- Cambios ----------
  -- 1. Correr las posiciones fuera del rango final (UNIQUE unit_id, position; position es smallint).
  update public.lessons l set position = l.position + 10000
  where l.unit_id in (select unit_id from _sl_units);

  -- 2. Partes nuevas: misma unidad, objetivo, publicación y cierre que la original; sin introducción.
  insert into public.lessons (id, unit_id, position, title_es, objective_es, is_published, intro, takeaways)
  select p.id, b.unit_id, s.position, b.title_es || ' · ' || p.part || '/' || p.total,
         b.objective_es, b.is_published, null, b.takeaways
  from _sl_parts p
  join public.lessons b on b.id = p.base
  join _sl_pos s on s.id = p.id;

  -- 3. La original pasa a ser la parte 1.
  update public.lessons l set title_es = l.title_es || ' · 1/' || cardinality(b.sizes)
  from _sl_bases b where b.id = l.id;

  -- 4. Posiciones finales.
  update public.lessons l set position = s.position from _sl_pos s where s.id = l.id;

  -- 5. Ejercicios a su parte (mismo id y posición).
  update public.exercises e set lesson_id = m.lesson from _sl_moves m where m.exercise = e.id;

  -- 6. Progreso: quien completó la lección entera tiene completas sus partes.
  insert into public.user_lesson_progress
    (user_id, lesson_id, times_completed, best_accuracy, last_accuracy, first_completed_at, last_completed_at)
  select u.user_id, p.id, u.times_completed, u.best_accuracy, u.last_accuracy, u.first_completed_at, u.last_completed_at
  from _sl_parts p
  join public.user_lesson_progress u on u.lesson_id = p.base
  on conflict do nothing;

  -- ---------- Controles posteriores ----------
  select string_agg(b.id, ', ') into v_bad from _sl_bases b
  where (select count(*) from public.exercises e where e.lesson_id = b.id) <> b.sizes[1];
  if v_bad is not null then
    raise exception 'short_lessons: parte 1 con cantidad inesperada: %', left(v_bad, 300);
  end if;

  select string_agg(p.id, ', ') into v_bad from _sl_parts p
  where (select count(*) from public.exercises e where e.lesson_id = p.id) <> p.n;
  if v_bad is not null then
    raise exception 'short_lessons: parte con cantidad inesperada: %', left(v_bad, 300);
  end if;

  select string_agg(unit_id, ', ') into v_bad from (
    select l.unit_id from public.lessons l where l.unit_id in (select unit_id from _sl_units)
    group by l.unit_id having max(l.position) <> count(*) or min(l.position) <> 1) x;
  if v_bad is not null then
    raise exception 'short_lessons: posiciones finales con huecos: %', left(v_bad, 300);
  end if;

  raise notice 'short_lessons: % lecciones partidas, % nuevas, % ejercicios movidos',
    (select count(*) from _sl_bases), (select count(*) from _sl_parts), (select count(*) from _sl_moves);
end
$short_lessons$;
`;

  const rollback = `-- =====================================================================
-- DESHACER lecciones cortas B1/B2 (generado por scripts/build-short-lessons-sql.ts).
-- Devuelve los ejercicios a su lección original, pasa las sesiones de las partes a la original,
-- borra las partes (y su progreso), quita « · 1/n» de los títulos y renumera las posiciones (las
-- originales eran 1..N sin huecos, en el mismo orden).
-- =====================================================================

do $short_lessons_rollback$
declare
  v_n int;
begin
  create temp table _slr_bases (id text primary key) on commit drop;
  insert into _slr_bases values
    ${values(plan.bases.map((b) => `(${q(b.id)})`))};

  create temp table _slr_parts on commit drop as
  select l.id, regexp_replace(l.id, '-p[23]$', '') as base, l.unit_id
  from public.lessons l
  where l.id ~ '-p[23]$' and regexp_replace(l.id, '-p[23]$', '') in (select id from _slr_bases);

  update public.exercises e set lesson_id = p.base from _slr_parts p where e.lesson_id = p.id;
  update public.learning_sessions s set lesson_id = p.base from _slr_parts p where s.lesson_id = p.id;
  delete from public.user_lesson_progress u using _slr_parts p where u.lesson_id = p.id;
  delete from public.lessons l using _slr_parts p where l.id = p.id;

  update public.lessons l set title_es = regexp_replace(l.title_es, ' · 1/[23]$', '')
  where l.id in (select id from _slr_bases);

  create temp table _slr_pos on commit drop as
  select l.id, (row_number() over (partition by l.unit_id order by l.position))::int as position
  from public.lessons l
  where l.unit_id in (select l2.unit_id from public.lessons l2 join _slr_bases b on b.id = l2.id);

  update public.lessons l set position = l.position + 10000 where l.id in (select id from _slr_pos);
  update public.lessons l set position = s.position from _slr_pos s where s.id = l.id;

  select count(*) into v_n from public.lessons where position >= 10000;
  if v_n > 0 then
    raise exception 'short_lessons_rollback: % lecciones sin posición', v_n;
  end if;
end
$short_lessons_rollback$;
`;
  return { sql, rollback };
}

if (require.main === module) {
  const [out, rollbackOut] = process.argv.slice(2);
  if (!out || !rollbackOut) {
    console.error('Uso: npm run content:short -- <migración.sql> <rollback.sql>');
    process.exit(1);
  }
  const plan = shortLessonsPlan();
  const { sql, rollback } = shortLessonsSql(plan);
  writeFileSync(out, sql, 'utf8');
  writeFileSync(rollbackOut, rollback, 'utf8');
  console.log(
    `${out}: ${plan.bases.length} lecciones partidas · ${plan.parts.length} nuevas · ${plan.moves.length} ejercicios movidos`,
  );
}
