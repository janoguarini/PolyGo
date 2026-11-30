-- Perfiles siempre públicos. APLICADA en prod 2026-11-30 vía MCP (versión 20261130190318, historial 197).
--
-- Decisión de producto (2026-11-30): cualquiera puede ver cualquier perfil. Configuración ya no
-- ofrece «Público / Sólo amigos / Privado»; quedan «Mostrar mi país», «Mostrar cuando estoy en
-- línea» y «Avisarme cuando un amigo me desafía».
--
-- 1) Las cuentas que hubieran elegido amigos o privado pasan a público (al aplicarse: 0 filas; las 4
--    cuentas ya eran públicas).
-- 2) La columna sólo admite 'public': una versión vieja de la app no puede volver a ocultar el perfil.
--    Las funciones que leen profile_visibility siguen igual (todas ven 'public').
--
-- Rollback:
--   alter table public.user_settings drop constraint user_settings_profile_visibility_check;
--   alter table public.user_settings add constraint user_settings_profile_visibility_check
--     check (profile_visibility in ('public','friends','private'));
-- (las filas que pasaron a público no vuelven solas a su valor anterior).

update public.user_settings set profile_visibility = 'public' where profile_visibility <> 'public';

alter table public.user_settings drop constraint user_settings_profile_visibility_check;
alter table public.user_settings add constraint user_settings_profile_visibility_check
  check (profile_visibility = 'public');
