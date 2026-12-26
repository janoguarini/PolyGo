-- Reversión de la apertura de los seis cursos para lusófonos (pending/2027032{2..7}120200_publish_*_from_pt):
-- vuelven a ocultos. El contenido publicado y las consignas de Ranked en portugués quedan. Idempotente.
update public.courses set status = 'hidden'
 where code in ('es-from-pt', 'fr-from-pt', 'it-from-pt', 'zh-from-pt', 'de-from-pt', 'ja-from-pt');
