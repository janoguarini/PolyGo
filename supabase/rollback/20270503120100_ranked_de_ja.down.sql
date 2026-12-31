-- Reversión manual de 20270503120100_ranked_de_ja (no es una migración). Cierra Ranked en alemán y japonés.
-- No borra ratings, historial ni partidas: quien ya jugó conserva todo. La app 1.1.0 sigue ofreciendo
-- Ranked a quien ya tiene rating, así que hay que volver también el servidor de partidas.
begin;

update public.languages set ranked_available = false where code in ('de', 'ja');

create or replace function public.rush_writing_for(p_rating integer, p_language text)
returns boolean
language sql
immutable
set search_path = ''
as $$
  select public.rush_writing(p_rating) and coalesce(p_language, '') <> 'zh';
$$;

commit;
