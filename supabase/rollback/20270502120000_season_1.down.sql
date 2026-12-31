-- Vuelve al nombre y la fecha que había en producción el 2026-12-31.
update public.seasons
   set name = 'Temporada Beta', ends_at = '2027-04-01T02:59:59Z'
 where status = 'active' and name = 'Temporada 1';
