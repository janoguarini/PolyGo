-- Vuelta atrás de 20270517120000_app_feedback. Borra los mensajes guardados: copiarlos antes si hacen falta.
-- La app sigue andando sin estas funciones: abre el correo con el mensaje ya escrito.

drop function if exists public.admin_feedback_done(bigint, boolean);
drop function if exists public.admin_feedback(boolean);
drop function if exists public.send_app_feedback(text, text, text, text, text);
drop table if exists public.app_feedback;
