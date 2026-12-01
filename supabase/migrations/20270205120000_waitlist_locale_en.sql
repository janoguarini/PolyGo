-- Lista de espera: también desde la web en inglés (/en/, angloparlantes que aprenden español).
-- La Edge Function waitlist-join acepta 'en' (validate.ts, WAITLIST_LOCALES).
--
-- Rollback (sólo si no hay filas con locale 'en'):
--   alter table public.waitlist_signups drop constraint waitlist_signups_locale;
--   alter table public.waitlist_signups add constraint waitlist_signups_locale
--     check (locale in ('es', 'pt-BR', 'it', 'fr'));

alter table public.waitlist_signups drop constraint waitlist_signups_locale;
alter table public.waitlist_signups add constraint waitlist_signups_locale
  check (locale in ('es', 'pt-BR', 'it', 'fr', 'en'));
