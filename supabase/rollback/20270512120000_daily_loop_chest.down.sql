-- Vuelta atrás de 20270512120000_daily_loop_chest. Los Polys ya entregados se conservan, y con ellos sus
-- movimientos: volver a aplicar no paga dos veces. Si alguien abrió un cofre, el motivo 'daily_loop' queda
-- admitido; si no, la base queda igual que antes. La app muestra el círculo sin cofre.
do $rollback$
declare
  v_def text;
begin
  if not exists (select 1 from public.poly_transactions where reason = 'daily_loop') then
    select pg_get_constraintdef(c.oid) into v_def from pg_constraint c
     where c.conname = 'poly_transactions_reason_check' and c.conrelid = 'public.poly_transactions'::regclass;
    alter table public.poly_transactions drop constraint poly_transactions_reason_check;
    execute 'alter table public.poly_transactions add constraint poly_transactions_reason_check '
      || replace(v_def, ',daily_loop', '');
  end if;
end;
$rollback$;

drop function if exists public.open_daily_loop_chest(text, text);
drop function if exists public.get_daily_loop_chest(text, text);
drop function if exists public.daily_loop_complete(text, date);
drop function if exists public.daily_loop_config();
