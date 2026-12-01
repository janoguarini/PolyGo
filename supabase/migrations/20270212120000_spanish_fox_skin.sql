-- Zorro Español + meta fija de 12 unidades para las skins de idioma.
--
-- Zorro Español: skin de idioma para los que aprenden español (curso es-from-en), como las de
-- francés/italiano/chino/portugués. Se gana con 12 unidades completas de Español A2 en un mismo curso.
-- Espejo: shared/cosmetics.ts y shared/cosmeticRewards.ts.
--
--  * cosmetic_items: skin-spanish en la posición 47 (libre; 42–46 son marcos/fondo de la colección 3).
--  * cosmetic_reward_rules(): suma la regla. sync_cosmetic_rewards la recorre sola, no cambia.

insert into public.cosmetic_items (id, kind, rarity, price, source, position, is_available) values
  ('skin-spanish', 'skin', 'exclusive', null, 'course', 47, true)
on conflict (id) do nothing;

create or replace function public.cosmetic_reward_rules()
returns jsonb
language sql
immutable
set search_path = ''
as $$
  select jsonb_build_object(
    'streak', jsonb_build_array(
      jsonb_build_object('item', 'frame_streak_30', 'days', 30),
      jsonb_build_object('item', 'frame_streak_100', 'days', 100),
      jsonb_build_object('item', 'frame_streak_365', 'days', 365)),
    'course', jsonb_build_array(
      jsonb_build_object('item', 'skin-french', 'language', 'fr', 'level', 'A2'),
      jsonb_build_object('item', 'skin-british', 'language', 'en', 'level', 'B2'),
      jsonb_build_object('item', 'skin-italian', 'language', 'it', 'level', 'A2'),
      jsonb_build_object('item', 'skin-chinese', 'language', 'zh', 'level', 'A2'),
      jsonb_build_object('item', 'skin-portuguese', 'language', 'pt', 'level', 'A2'),
      jsonb_build_object('item', 'skin-spanish', 'language', 'es', 'level', 'A2')),
    'unitsPerLevel', 12);
$$;

-- ---------- meta fija de 12 unidades ----------
-- Antes: hacían falta TODAS las unidades publicadas del nivel (Francés A2 tiene 13 → pedía 13, el resto
-- 12). Ahora la meta es la misma para todos: p_min_units (12) unidades completas del nivel en UN mismo
-- curso, cualesquiera. done se topa en la meta y total ES la meta, así la app muestra «x/12» siempre
-- (también las versiones ya publicadas, que muestran el total que manda el servidor).
create or replace function public.level_course_progress(p_user uuid, p_language text, p_level text, p_min_units integer)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce((
    select jsonb_build_object('done', least(c.done, p_min_units), 'total', p_min_units,
                              'complete', c.done >= p_min_units)
    from (
      select pu.course, (count(*) filter (where pu.complete))::int as done
      from (
        select u.course_code as course, u.id, bool_and(coalesce(p.times_completed, 0) > 0) as complete
        from public.curriculum_units u
        join public.lessons l on l.unit_id = u.id and l.is_published
        left join public.user_lesson_progress p on p.lesson_id = l.id and p.user_id = p_user
        where u.language_code = p_language and u.level = p_level and u.is_published
        group by u.course_code, u.id
      ) pu
      group by pu.course
    ) c
    order by c.done desc, c.course
    limit 1),
    jsonb_build_object('done', 0, 'total', p_min_units, 'complete', false));
$$;
