-- Vuelta atrás de 20270516120000_friend_cheers. Borra las felicitaciones guardadas.
-- Casi siempre alcanza con apagar: update public.feature_switches set mode = 'off' where key = 'friend_cheers';
-- La app 1.1.0 sigue andando sin estas funciones: muestra la actividad sin el botón Felicitar.

drop function if exists public.thank_friend_cheers(bigint);
drop function if exists public.get_received_cheers();
drop function if exists public.send_friend_cheer(uuid, text);
drop function if exists public.get_friend_feed();
drop function if exists public.friend_event_key(text, integer, integer, text, timestamptz);
drop table if exists public.friend_cheers;
delete from public.feature_switches where key = 'friend_cheers';
