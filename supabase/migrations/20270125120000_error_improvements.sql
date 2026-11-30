-- Historial de errores mejorados (Coach: «3 errores mejorados este mes»).
--
-- Un error es una palabra que el alumno falló alguna vez (incorrect_count > 0). Cuenta como mejorado
-- cuando pasa los tres controles del repaso espaciado (1, 3 y 7 días) y llega a la etapa de dominio:
-- apply_word_result pone entonces mastered_at. Pero mastered_at se BORRA si la vuelve a fallar, así
-- que no sirve como historial. Esta tabla guarda cada mejora con su fecha y no se borra nunca (salvo
-- al borrar la cuenta o la palabra): una palabra que mejora, se cae y vuelve a mejorar suma dos filas.
--
-- - Lo anota un trigger AFTER UPDATE OF mastered_at en user_word_progress (null → fecha, con errores):
--   no toca apply_word_result ni ninguna función existente.
-- - El cliente sólo lee sus filas (RLS); nadie escribe desde la app.
-- - Carga inicial: las palabras con errores que hoy están mejoradas (mastered_at no nulo), con esa fecha.
--
-- Rollback: drop trigger user_word_progress_error_improvement on public.user_word_progress;
--           drop function public.log_error_improvement(); drop table public.error_improvements;

create table if not exists public.error_improvements (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  word_id text not null references public.words (id) on delete cascade,
  language_code text not null,
  -- Errores acumulados en la palabra cuando mejoró (para mostrar «la fallaste 3 veces»).
  mistakes integer not null check (mistakes > 0),
  improved_at timestamptz not null default now()
);

create index if not exists error_improvements_user_lang_idx
  on public.error_improvements (user_id, language_code, improved_at desc);

alter table public.error_improvements enable row level security;
revoke all on public.error_improvements from anon, authenticated;
grant select on public.error_improvements to authenticated;
drop policy if exists "error improvements readable by owner" on public.error_improvements;
create policy "error improvements readable by owner" on public.error_improvements
  for select to authenticated using (user_id = (select auth.uid()));

create or replace function public.log_error_improvement()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.mastered_at is not null and old.mastered_at is null and new.incorrect_count > 0 then
    insert into public.error_improvements (user_id, word_id, language_code, mistakes, improved_at)
    select new.user_id, new.word_id, w.language_code, new.incorrect_count, new.mastered_at
    from public.words w
    where w.id = new.word_id;
  end if;
  return null;
end;
$$;
revoke all on function public.log_error_improvement() from public, anon, authenticated;

drop trigger if exists user_word_progress_error_improvement on public.user_word_progress;
create trigger user_word_progress_error_improvement
  after update of mastered_at on public.user_word_progress
  for each row execute function public.log_error_improvement();

-- Carga inicial: lo que ya está mejorado hoy (sin duplicar si se vuelve a correr).
insert into public.error_improvements (user_id, word_id, language_code, mistakes, improved_at)
select p.user_id, p.word_id, w.language_code, p.incorrect_count, p.mastered_at
from public.user_word_progress p
join public.words w on w.id = p.word_id
where p.incorrect_count > 0
  and p.mastered_at is not null
  and not exists (
    select 1 from public.error_improvements e
    where e.user_id = p.user_id and e.word_id = p.word_id and e.improved_at = p.mastered_at
  );
