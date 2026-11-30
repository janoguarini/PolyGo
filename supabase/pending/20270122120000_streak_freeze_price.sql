-- =====================================================================
-- Protector de racha: 100 → 1.500 Polys (decisión del dueño, 2026-11-29: que sea algo valioso).
-- Espejo: shared/polys.ts (POLYS.prices.streakFreeze; polys.test.mjs compara ambos lados).
--
-- ESTADO: PREPARADA, NO APLICADA (supabase/pending: nada la aplica sola).
-- Sólo cambia prices.streakFreeze dentro de poly_config(); el resto de la configuración queda igual.
-- buy_streak_freeze() ya lee el precio de poly_config(): no hace falta tocarla. Lo ya comprado no
-- cambia (los protectores guardados siguen guardados).
-- Guardia: aborta si poly_config() no es la versión de 20261101025309_polys_shop (la que está en
-- producción al 2026-11-29), así no pisa un cambio que no conocemos.
-- Rollback: supabase/rollback/20270122120000_streak_freeze_price.down.sql
-- =====================================================================

do $guard$
begin
  if (public.poly_config() -> 'prices' ->> 'streakFreeze')::int not in (100, 1500)
     or (public.poly_config() - 'prices') <> jsonb_build_object(
    'welcome', 100,
    'mission', 5,
    'chest', jsonb_build_object('min', 10, 'max', 20, 'jackpot', 50, 'jackpotChance', 0.05),
    'weekly', jsonb_build_object('days', 5, 'bonus', 50),
    'lessonPerfect', 2,
    'unit', 20,
    'rankedWin', 3,
    'rankedWinsPerDay', 5,
    'rankReached', jsonb_build_object('silver', 50, 'gold', 75, 'platinum', 100, 'emerald', 150,
      'diamond', 200, 'master', 250, 'grandmaster', 300),
    'streakMilestones', jsonb_build_array(
      jsonb_build_object('days', 7, 'polys', 25),
      jsonb_build_object('days', 14, 'polys', 40),
      jsonb_build_object('days', 30, 'polys', 75),
      jsonb_build_object('days', 50, 'polys', 100),
      jsonb_build_object('days', 100, 'polys', 200),
      jsonb_build_object('days', 365, 'polys', 500)),
    'achievement', jsonb_build_object('perLevel', 10, 'max', 50),
    'streakRepair', jsonb_build_object('maxMissedDays', 3, 'minStreak', 3, 'price', 250,
      'bigStreak', 30, 'bigPrice', 400)) then
    raise exception 'guardia: poly_config() no es la versión esperada; revisar antes de aplicar';
  end if;
end
$guard$;

create or replace function public.poly_config()
returns jsonb
language sql
immutable
set search_path = ''
as $$
  select jsonb_build_object(
    'welcome', 100,
    'mission', 5,
    'chest', jsonb_build_object('min', 10, 'max', 20, 'jackpot', 50, 'jackpotChance', 0.05),
    'weekly', jsonb_build_object('days', 5, 'bonus', 50),
    'lessonPerfect', 2,
    'unit', 20,
    'rankedWin', 3,
    'rankedWinsPerDay', 5,
    'rankReached', jsonb_build_object('silver', 50, 'gold', 75, 'platinum', 100, 'emerald', 150,
      'diamond', 200, 'master', 250, 'grandmaster', 300),
    'streakMilestones', jsonb_build_array(
      jsonb_build_object('days', 7, 'polys', 25),
      jsonb_build_object('days', 14, 'polys', 40),
      jsonb_build_object('days', 30, 'polys', 75),
      jsonb_build_object('days', 50, 'polys', 100),
      jsonb_build_object('days', 100, 'polys', 200),
      jsonb_build_object('days', 365, 'polys', 500)),
    'achievement', jsonb_build_object('perLevel', 10, 'max', 50),
    'prices', jsonb_build_object('streakFreeze', 1500),
    'streakRepair', jsonb_build_object('maxMissedDays', 3, 'minStreak', 3, 'price', 250,
      'bigStreak', 30, 'bigPrice', 400));
$$;

revoke all on function public.poly_config() from public, anon;
grant execute on function public.poly_config() to authenticated;
