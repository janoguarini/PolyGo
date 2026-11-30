-- País visible por defecto (perfil público y tarjeta del rival en Ranked).
--
-- Hasta ahora user_settings.show_region nacía en false y casi nadie lo cambió, así que el país no se
-- veía en ningún lado. Decisión de producto (2026-11-29): se muestra por defecto; quien no quiera lo
-- apaga en Configuración → Privacidad («Mostrar mi país»).
--
-- 1) Las cuentas nuevas nacen con el país visible.
-- 2) Las existentes pasan a visible una sola vez: el valor guardado era el de fábrica (no hay forma de
--    distinguir quién lo apagó a propósito; el interruptor sigue disponible para volver a ocultarlo).
--
-- Rollback: alter column ... set default false (la actualización de filas no se deshace sola).

alter table public.user_settings alter column show_region set default true;

update public.user_settings set show_region = true where show_region = false;
