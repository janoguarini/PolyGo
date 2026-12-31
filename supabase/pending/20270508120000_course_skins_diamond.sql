-- =====================================================================
-- Avatares de idioma: se ganan llegando a Diamante en el Ranked de ese idioma.
--
-- ESTADO: APLICADA en producción el 2026-12-31 (historial 352). Rollback: supabase/rollback/20270508120000_course_skins_diamond.down.sql.
--
--   * La app nueva llama sync_cosmetic_rewards(p_course_by_rank => true): la regla es el mejor rating
--     (peak_rating) en el idioma del avatar, desde el piso de Diamante (season_tier_floor).
--   * Las apps 1.0.x la llaman sin parámetros y siguen igual: 12 unidades, que es lo que dicen sus textos.
--   * Lo ganado no se pierde nunca (user_cosmetics no se toca). Los marcos de racha no cambian.
--   * Espejo: shared/cosmeticRewards.ts (COURSE_SKIN_TIER).
-- =====================================================================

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
    'unitsPerLevel', 12,
    'courseTier', 'diamond');
$function$;

-- Un parámetro nuevo es otra firma: se reemplaza la función (dos versiones a la vez serían ambiguas).
drop function public.sync_cosmetic_rewards();
CREATE OR REPLACE FUNCTION public.sync_cosmetic_rewards(p_course_by_rank boolean DEFAULT false)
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
  rank_goal integer := public.season_tier_floor(rules ->> 'courseTier');
  course_ratings jsonb := '{}'::jsonb;
  peak integer;
  earned boolean;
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
    if p_course_by_rank then
      -- El mejor rating alcanzado en ESE idioma: bajar después no la quita.
      select coalesce(max(pr.peak_rating), 0) into peak from public.player_ratings pr
      where pr.user_id = uid and pr.language_code = r ->> 'language';
      course_ratings := course_ratings || jsonb_build_object(r ->> 'item', peak);
      earned := peak >= rank_goal;
    else
      lvl := public.level_course_progress(uid, r ->> 'language', r ->> 'level', min_units);
      course_units := course_units || jsonb_build_object(r ->> 'item', (lvl ->> 'done')::int);
      course_totals := course_totals || jsonb_build_object(r ->> 'item', greatest((lvl ->> 'total')::int, min_units));
      earned := (lvl ->> 'complete')::boolean;
    end if;
    if earned then
      insert into public.user_cosmetics (user_id, item_id, source)
      values (uid, r ->> 'item', 'course') on conflict do nothing;
      if found then granted := granted || to_jsonb(r ->> 'item'); end if;
    end if;
  end loop;
  return jsonb_build_object(
    'granted', granted,
    'progress', jsonb_build_object('best_streak', best) || case when p_course_by_rank
      then jsonb_build_object('course_ratings', course_ratings)
      else jsonb_build_object('course_units', course_units, 'course_totals', course_totals) end);
end;
$function$;
revoke all on function public.sync_cosmetic_rewards(boolean) from public, anon;
grant execute on function public.sync_cosmetic_rewards(boolean) to authenticated, service_role;
