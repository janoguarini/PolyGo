-- Ayudas que faltaban en ref_assists (2026-12-01).
--
-- BUG en producción: «Dilo en voz alta» (commit 62c67ab, ya en los builds de tienda) manda las ayudas
-- `spoken` y `speech_attempts`, que no estaban en ref_assists. El trigger
-- exercise_attempt_gradings_check rechazaba la respuesta («ayudas fuera de ref_assists»): 6 veces
-- entre el 30/11 y el 1/12, y la app quedaba en «No pudimos comprobar · Reintentar».
--
-- Nueva: `cant_listen` = «Ahora no puedo escuchar» (la frase o la transcripción se mostraron escritas
-- en vez del audio). Sirve para no contar esas respuestas como evidencia de comprensión auditiva.
--
-- Rollback: delete from public.ref_assists where id in ('spoken', 'speech_attempts', 'cant_listen');
--   (sólo si ninguna fila de exercise_attempt_gradings las usa).

insert into public.ref_assists (id, optional) values
  ('spoken', true), ('speech_attempts', true), ('cant_listen', true)
on conflict (id) do nothing;
