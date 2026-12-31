-- =====================================================================
-- Ranked en alemán y japonés (docs/RANKED_DE_JA.md).
--
-- ESTADO: APLICADA en producción 2026-12-31 (historial 347). Fue después de 20270503120000_ranked_bank_de_ja.sql y del despliegue del servidor de
-- partidas que conoce los dos idiomas.
--
--   1. ranked_available = true en de y ja. El ELO ya es por idioma (player_ratings).
--   2. rush_writing_for: en japonés, como en chino, nunca se pide escribir (sólo afecta al modo viejo).
--   3. Rating inicial (100, sin posicionar) para quien ya estudia alemán o japonés. Los que lleguen
--      después lo reciben al elegir el curso, como en los demás idiomas.
--
-- No toca ratings existentes, historial, partidas ni progreso. Las apps 1.0.0 y 1.0.1 no cambian: leen de
-- su propia lista que estos idiomas no tienen Ranked. Idempotente.
-- Rollback: supabase/rollback/20270503120100_ranked_de_ja.down.sql.
-- =====================================================================

do $$
declare
  missing text;
begin
  select string_agg(l.code || ':' || v.lv, ', ') into missing
  from (values ('de'), ('ja')) as l (code)
  cross join (values ('A1'), ('A2'), ('B1')) as v (lv)
  where not exists (
    select 1 from public.curriculum_units u
    where u.language_code = l.code and u.level = v.lv and u.is_published
  );
  if missing is not null then
    raise exception 'ranked_de_ja: sin unidades publicadas en %', missing;
  end if;

  select string_agg(l.code, ', ') into missing
  from (values ('de'), ('ja')) as l (code)
  where (select count(*) from public.ranked_bank_words w
         where w.language_code = l.code and w.is_published and w.emoji is not null) < 200
     or (select count(*) from public.ranked_bank_words w
         where w.language_code = l.code and w.is_published and w.level in ('B2', 'C1', 'IDIOM')) < 400
     or (select count(*) from public.ranked_bank_sentences s
         where s.language_code = l.code and s.is_published) < 100;
  if missing is not null then
    raise exception 'ranked_de_ja: falta el banco de % (20270503120000_ranked_bank_de_ja)', missing;
  end if;

  if (select count(*) from public.languages
      where code in ('de', 'ja') and content_status = 'available') <> 2 then
    raise exception 'ranked_de_ja: alemán o japonés no están disponibles';
  end if;
end;
$$;

update public.languages set ranked_available = true
where code in ('de', 'ja') and not ranked_available;

create or replace function public.rush_writing_for(p_rating integer, p_language text)
returns boolean
language sql
immutable
set search_path = ''
as $$
  select public.rush_writing(p_rating) and coalesce(p_language, '') not in ('zh', 'ja');
$$;

with candidates as (
  select p.id as user_id, p.target_language as language_code
  from public.profiles p
  where p.target_language in ('de', 'ja') and p.onboarding_completed_at is not null
  union
  select uc.user_id, c.target_language
  from public.user_courses uc
  join public.courses c on c.code = uc.course_code
  join public.profiles p on p.id = uc.user_id
  where c.target_language in ('de', 'ja') and p.onboarding_completed_at is not null
),
created as (
  insert into public.player_ratings (user_id, language_code)
  select user_id, language_code from candidates
  on conflict do nothing
  returning user_id, language_code
)
insert into public.rating_history (user_id, language_code, season_id, reason, rating_before, rating_after)
select c.user_id, c.language_code, s.id, 'initial', 100, 100
from created c
left join public.seasons s on s.status = 'active';

do $$
begin
  if exists (select 1 from public.languages where code in ('de', 'ja') and not ranked_available) then
    raise exception 'ranked_de_ja: no quedó habilitado';
  end if;
  if exists (
    select 1 from public.profiles p
    where p.target_language in ('de', 'ja') and p.onboarding_completed_at is not null
      and not exists (select 1 from public.player_ratings r
                      where r.user_id = p.id and r.language_code = p.target_language)
  ) then
    raise exception 'ranked_de_ja: queda alguien sin rating inicial';
  end if;
end;
$$;
