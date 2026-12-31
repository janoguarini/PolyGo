-- Vuelta atrás de 20270505120000_star_chests. Los Polys ya entregados se conservan, y con ellos sus
-- movimientos en poly_transactions: volver a aplicar no paga dos veces. Si alguien abrió un cofre, el
-- motivo 'star_chest' queda admitido; si no, la base queda igual que antes.
-- Coleccionista vuelve a pagar Polys por sus niveles, también los que se hayan alcanzado mientras tanto.
do $rollback$
declare
  v_def text := pg_get_functiondef('public.poly_earnings(uuid, text)'::regprocedure);
begin
  if v_def ~ '\mstar_chests\M' then
    v_def := replace(v_def, 'select ach.id, ach.metric, row_number()', 'select ach.id, row_number()');
    v_def := replace(v_def, 'ua.user_id = p_user
  where not (a.metric = ''stars_earned'' and (select public.feature_on(''star_chests'', p_user)));',
      'ua.user_id = p_user;');
    if v_def ~ '\mstar_chests\M' then
      raise exception 'poly_earnings no tiene la forma esperada: revisar antes de volver atrás';
    end if;
    execute v_def;
  end if;

  if not exists (select 1 from public.poly_transactions where reason = 'star_chest') then
    select pg_get_constraintdef(c.oid) into v_def from pg_constraint c
     where c.conname = 'poly_transactions_reason_check' and c.conrelid = 'public.poly_transactions'::regclass;
    alter table public.poly_transactions drop constraint poly_transactions_reason_check;
    execute 'alter table public.poly_transactions add constraint poly_transactions_reason_check '
      || replace(v_def, ',star_chest', '');
  end if;
end;
$rollback$;

drop function if exists public.open_star_chest(integer);
drop function if exists public.get_star_chests();
drop function if exists public.star_chests_to(integer);
drop function if exists public.star_chest_config();
delete from public.feature_switches where key = 'star_chests';
