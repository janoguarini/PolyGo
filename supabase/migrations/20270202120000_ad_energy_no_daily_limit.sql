-- Energía por video: sin límite diario (decisión del dueño, 2026-12-01: «si quiere ver videos, que
-- vea»). Sigue valiendo todo lo demás: sólo con la energía por debajo del máximo, 1 unidad por video,
-- nunca para Plus ni «Sin publicidad», y una transacción de Google cuenta una sola vez.
--
-- No se borra la lógica del límite de grant_ad_energy: queda un tope de seguridad de 1000 por día
-- UTC (nadie lo alcanza viendo videos; frena a un script que falsifique callbacks a admob-ssv, que
-- igual necesitarían la firma de Google). Espejo en shared/admobSsv.ts (AD_ENERGY.dailyLimit).
--
-- Las builds que muestran «Te quedan X hoy» leen get_ad_energy_status: van a mostrar un número alto
-- hasta la próxima build, que ya no lo muestra.
--
-- Rollback: volver a 3 →
--   create or replace function public.ad_energy_config() returns jsonb language sql immutable
--   set search_path = '' as $$ select jsonb_build_object('daily_limit', 3, 'units', 1) $$;

create or replace function public.ad_energy_config()
returns jsonb
language sql
immutable
set search_path = ''
as $$
  select jsonb_build_object('daily_limit', 1000, 'units', 1)
$$;
