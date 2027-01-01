-- La tarea de los avisos: cada 15 minutos la base mira si hay algo pendiente (recibos por leer, solicitudes
-- que esperan a la mañana) y sólo en ese caso llama a la función push-worker. Sin nada pendiente no llama.
--
-- Va aparte porque instala dos extensiones que producción no tiene (pg_cron y pg_net) y porque la dirección
-- de la función depende del proyecto. Antes de aplicarla, con la función ya desplegada:
--   update public.push_worker set url = 'https://<proyecto>.supabase.co/functions/v1/push-worker';
--
-- ESTADO: APLICADA en producción 2027-01-01 (historial 363), con push-worker desplegada.
-- Vuelta atrás: supabase/rollback/20270430120100_push_schedule.down.sql
create extension if not exists pg_cron;
create extension if not exists pg_net;

-- Con el mismo nombre se reemplaza: volver a aplicarla no deja dos tareas.
select cron.schedule('push-tick', '*/15 * * * *', 'select public.push_tick()');
