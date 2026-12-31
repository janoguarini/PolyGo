-- Vuelta atrás de 20270508120000_course_skins_diamond: 12 unidades para todos. La app nueva sigue andando (vuelve a
-- llamar sin parámetros) y lo ya ganado se conserva.

drop function if exists public.sync_cosmetic_rewards(boolean);
CREATE OR REPLACE FUNCTION public.sync_cosmetic_rewards()
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  uid uuid := auth.uid();
  rules jsonb := public.cosmetic_reward_rules();
  best integer;
  r jsonb;
  lvl jsonb;
  min_units integer := (rules ->> 'unitsPerLevel')::int;
  course_units jsonb := '{}'::jsonb;
  course_totals jsonb := '{}'::jsonb;
  granted jsonb := '[]'::jsonb;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  best := coalesce((public.achievement_metrics(uid) ->> 'best_streak_days')::int, 0);
  for r in select * from jsonb_array_elements(rules -> 'streak') loop
    if best >= (r ->> 'days')::int then
      insert into public.user_cosmetics (user_id, item_id, source)
      values (uid, r ->> 'item', 'streak') on conflict do nothing;
      if found then granted := granted || to_jsonb(r ->> 'item'); end if;
    end if;
  end loop;
  for r in select * from jsonb_array_elements(rules -> 'course') loop
    lvl := public.level_course_progress(uid, r ->> 'language', r ->> 'level', min_units);
    course_units := course_units || jsonb_build_object(r ->> 'item', (lvl ->> 'done')::int);
    course_totals := course_totals || jsonb_build_object(r ->> 'item', greatest((lvl ->> 'total')::int, min_units));
    if (lvl ->> 'complete')::boolean then
      insert into public.user_cosmetics (user_id, item_id, source)
      values (uid, r ->> 'item', 'course') on conflict do nothing;
      if found then granted := granted || to_jsonb(r ->> 'item'); end if;
    end if;
  end loop;
  return jsonb_build_object(
    'granted', granted,
    'progress', jsonb_build_object('best_streak', best, 'course_units', course_units, 'course_totals', course_totals));
end;
$function$;
revoke all on function public.sync_cosmetic_rewards() from public, anon;
grant execute on function public.sync_cosmetic_rewards() to authenticated, service_role;

CREATE OR REPLACE FUNCTION public.cosmetic_reward_rules()
 RETURNS jsonb
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO ''
AS $function$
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
      jsonb_build_object('item', 'skin-spanish', 'language', 'es', 'level', 'A2'),
      jsonb_build_object('item', 'skin-german', 'language', 'de', 'level', 'A2'),
      jsonb_build_object('item', 'skin-japanese', 'language', 'ja', 'level', 'A2')),
    'unitsPerLevel', 12);
$function$;
