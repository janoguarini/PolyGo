-- Reversión de la apertura de los seis cursos para italohablantes (pending/*_publish_*_from_it): vuelven a
-- ocultos. El contenido publicado y las consignas de Ranked en italiano quedan. Idempotente.
update public.courses set status = 'hidden'
 where code in ('es-from-it', 'fr-from-it', 'pt-from-it', 'zh-from-it', 'de-from-it', 'ja-from-it');
