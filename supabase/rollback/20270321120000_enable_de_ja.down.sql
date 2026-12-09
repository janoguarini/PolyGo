-- Reversión de pending/20270321120000_enable_de_ja.sql: el alemán y el japonés vuelven a ocultos (el
-- contenido publicado queda; las builds que los muestran dejan de poder elegirlos). Idempotente.
update public.languages set content_status = 'hidden' where code in ('de', 'ja');

update public.courses set status = 'hidden'
 where code in ('de-from-es', 'ja-from-es');
