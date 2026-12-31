-- =====================================================================
-- Ninguna lección publicada con menos de 5 ejercicios, en ningún curso.
--
-- ESTADO: APLICADA en producción el 2026-12-31 (historial 350). Va después de 20270222120000_short_lessons_b1_b2 y de las cargas de
-- cursos con lecciones partidas. Rollback: supabase/rollback/20270506120000_lessons_min_five.down.sql.
--
--   * El corte de B1/B2 dejó partes de 3 y 4. Se rearma cada lección escrita que tenga alguna parte
--     de menos de 5: dos partes de 5 si suma 10 y el corte no separa una historia de sus preguntas
--     (payload.stimulus.id); si no, una sola lección de 8 a 10. Las que ya cumplen no se tocan.
--   * Los ejercicios no se recrean ni se editan: cambian de lección con su mismo id y posición.
--   * Las partes que sobran quedan despublicadas y vacías, no se borran: conservan su progreso y sus
--     sesiones, y permiten volver atrás. Van al final de su unidad.
--   * Quien completó la parte 1 tiene completa la lección rearmada: nadie queda trabado.
--   * Aplicarla otra vez no cambia nada.
-- =====================================================================

do $lessons_min_five$
declare
  v_bad text;
begin
  create temp table _m5_lessons on commit drop as
  select l.id, regexp_replace(l.id, '-p[0-9]+$', '') as base, l.unit_id, l.position, count(e.id)::int as n
  from public.lessons l left join public.exercises e on e.lesson_id = l.id
  where l.is_published group by l.id;
  create index on _m5_lessons (base);
  analyze _m5_lessons;

  create temp table _m5_bases on commit drop as
  select base as id, min(unit_id) as unit_id, sum(n)::int as total, false as two
  from _m5_lessons group by base having min(n) < 5;
  alter table _m5_bases add primary key (id);
  analyze _m5_bases;

  -- Los ejercicios de cada una, en el orden en que se hacen.
  create temp table _m5_ex on commit drop as
  select e.id, b.id as base, e.payload -> 'stimulus' ->> 'id' as story,
         (row_number() over (partition by b.id order by l.position, e.position, e.id))::int as i
  from _m5_bases b join _m5_lessons l on l.base = b.id join public.exercises e on e.lesson_id = l.id;
  alter table _m5_ex add primary key (base, i);
  analyze _m5_ex;

  select string_agg(id, ', ') into v_bad from _m5_bases b
  where b.total not between 5 and 10 or not exists (select 1 from _m5_lessons l where l.id = b.id);
  if v_bad is not null then
    raise exception 'lessons_min_five: lecciones que no se pueden rearmar: %', left(v_bad, 300);
  end if;

  update _m5_bases b set two = true
  where b.total = 10 and exists (select 1 from _m5_lessons l where l.id = b.id || '-p2')
    and not exists (select 1 from _m5_ex x join _m5_ex y on y.base = x.base and y.i = 6
                    where x.base = b.id and x.i = 5 and x.story = y.story);

  -- 1. Ejercicios a su lección (mismo id y posición).
  update public.exercises e set lesson_id = x.base || case when b.two and x.i > 5 then '-p2' else '' end
  from _m5_ex x join _m5_bases b on b.id = x.base
  where e.id = x.id and e.lesson_id <> x.base || case when b.two and x.i > 5 then '-p2' else '' end;

  -- 2. Las partes que quedaron vacías, fuera.
  update public.lessons l set is_published = false
  from _m5_lessons m join _m5_bases b on b.id = m.base
  where l.id = m.id and l.id <> b.id and not (b.two and l.id = b.id || '-p2');

  -- 3. Títulos: sin « · 1/3», o con las partes que son.
  update public.lessons l
  set title_es = regexp_replace(l.title_es, ' · [0-9]+/[0-9]+$', '')
                 || case when not b.two then '' when l.id = b.id then ' · 1/2' else ' · 2/2' end
  from _m5_bases b where l.id = b.id or (b.two and l.id = b.id || '-p2');

  -- 4. Posiciones 1..N sin huecos en lo publicado; lo despublicado, después (UNIQUE unit_id, position).
  create temp table _m5_pos on commit drop as
  select l.id, row_number() over (partition by l.unit_id order by l.is_published desc, l.position) as position
  from public.lessons l where l.unit_id in (select unit_id from _m5_bases);
  alter table _m5_pos add primary key (id);
  analyze _m5_pos;
  update public.lessons l set position = l.position + 10000 from _m5_pos p where p.id = l.id;
  update public.lessons l set position = p.position from _m5_pos p where p.id = l.id;

  select string_agg(l.id, ', ') into v_bad from public.lessons l
  join public.curriculum_units u on u.id = l.unit_id
  where l.is_published and u.is_published
    and (select count(*) from public.exercises e where e.lesson_id = l.id and e.is_published) < 5;
  if v_bad is not null then
    raise exception 'lessons_min_five: quedan lecciones cortas: %', left(v_bad, 300);
  end if;
end
$lessons_min_five$;
