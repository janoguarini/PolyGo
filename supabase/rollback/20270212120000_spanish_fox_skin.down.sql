-- Deshace 20270212120000_spanish_fox_skin: la regla vuelve a 5 idiomas y la skin deja de estar
-- disponible (no se borra: quien ya la ganó la conserva, como el catálogo retirado).

update public.cosmetic_items set is_available = false where id = 'skin-spanish';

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
      jsonb_build_object('item', 'skin-portuguese', 'language', 'pt', 'level', 'A2')),
    'unitsPerLevel', 12);
$$;

-- level_course_progress vuelve a pedir TODAS las unidades del nivel (20270121120000_catalog_rewards).
create or replace function public.level_course_progress(p_user uuid, p_language text, p_level text, p_min_units integer)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce((
    select jsonb_build_object('done', c.done, 'total', c.total,
                              'complete', c.done = c.total and c.total >= p_min_units)
    from (
      select pu.course, count(*)::int as total, (count(*) filter (where pu.complete))::int as done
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
    order by (c.done = c.total and c.total >= p_min_units) desc, c.done desc, c.total, c.course
    limit 1),
    jsonb_build_object('done', 0, 'total', p_min_units, 'complete', false));
$$;
