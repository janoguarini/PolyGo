-- Vuelta atrás de 20270430120100_push_schedule: se apaga la tarea y no se llama a nadie. Las extensiones
-- quedan instaladas (no hacen nada solas).
select cron.unschedule(jobid) from cron.job where jobname = 'push-tick';
update public.push_worker set url = null;
