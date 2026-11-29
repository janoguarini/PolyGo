-- ENCENDER la economía de Polys v2 en producción (README, paso 6). Sólo con autorización explícita.
--
-- Por defecto, desde la próxima medianoche de Buenos Aires. Para otro instante, cambiar la expresión
-- de v2_from por un literal, p. ej. '2027-01-25 00:00:00-03'.
-- Lo hecho antes de ese instante no paga con las reglas nuevas.
begin;
do $guard$ begin
  if to_regclass('public.poly_economy_settings') is null then
    raise exception 'guardia: la v2 no está aplicada';
  end if;
  if (select v2_from from public.poly_economy_settings where id) is not null then
    raise exception 'guardia: ya tiene fecha de activación (usar deactivate.sql para cambiarla)';
  end if;
end $guard$;

update public.poly_economy_settings
set v2_from = (date_trunc('day', now() at time zone 'America/Argentina/Buenos_Aires') + interval '1 day')
              at time zone 'America/Argentina/Buenos_Aires',
    updated_at = now()
where id;

select v2_from, v2_from at time zone 'America/Argentina/Buenos_Aires' as v2_from_buenos_aires
from public.poly_economy_settings;
commit;
