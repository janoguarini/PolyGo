-- Reversión de 20270221120000_ranked_pictures. Antes, la de los datos
-- (20270221120100_ranked_pictures_data.down.sql): si quedan filas A1/A2, la restricción no se puede
-- volver a crear. Con el servidor que ya lee la columna emoji desplegado, desplegar antes el anterior.

alter table public.ranked_bank_words drop constraint if exists ranked_bank_words_level_check;
alter table public.ranked_bank_words add constraint ranked_bank_words_level_check
  check (level in ('B1', 'B2', 'C1', 'IDIOM'));

alter table public.ranked_bank_words drop column if exists emoji;
