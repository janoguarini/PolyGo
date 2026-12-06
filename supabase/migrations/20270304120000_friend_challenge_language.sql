-- Cambiar el idioma de un código de desafío sin cambiar el código. En la espera de «Crear código» el
-- anfitrión elige idioma y dificultad; la dificultad viaja al servidor de partidas (challenge:host) y
-- el idioma queda en friend_challenges.language_code, que el servidor lee cuando entra el amigo
-- (battle_server_challenge_join). Antes, cambiar el idioma obligaba a crear un código nuevo.
--
-- Sólo el anfitrión, sólo códigos (no desafíos dirigidos a un amigo: ese ya recibió la invitación con
-- un idioma) y sólo mientras nadie entró y el código sigue vigente. Mismo control de idioma que al
-- crearlo (friendly_language_or_default: uno con Ranked y contenido disponible).
--
-- Rollback: supabase/rollback/20270304120000_friend_challenge_language.down.sql (DROP de la función;
-- las builds que la llaman muestran el error y dejan el idioma como estaba).

create function public.set_friend_challenge_language(p_code text, p_language text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  c public.friend_challenges;
  v_language text;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  select * into c from public.friend_challenges
  where code = upper(trim(p_code)) and host_id = uid
  for update;
  if c.code is null or c.invitee_id is not null then
    raise exception 'challenge_not_found' using errcode = 'P0002';
  end if;
  if c.battle_id is not null then
    raise exception 'challenge_taken' using errcode = '22023';
  end if;
  if c.cancelled or c.declined or c.expires_at < now() then
    raise exception 'challenge_expired' using errcode = '22023';
  end if;
  v_language := public.friendly_language_or_default(p_language, null);
  update public.friend_challenges set language_code = v_language where code = c.code;
  return jsonb_build_object('code', c.code, 'language_code', v_language);
end;
$$;

revoke all on function public.set_friend_challenge_language(text, text) from public, anon;
grant execute on function public.set_friend_challenge_language(text, text) to authenticated, service_role;
