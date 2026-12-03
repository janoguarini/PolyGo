-- Ranked: microjuego «Imagen» (shared/arcade.ts, kind 'picture'). Se ve un emoji y se elige cómo se dice
-- en el idioma que se aprende. Los objetos viven en el banco de Ranked (content/ranked-bank/pictures.ts):
-- sólo los lee el servidor de partidas y sólo en Ranked; Aprender, repasos y la palabra del día no
-- cambian.
--
-- 1. Columna emoji: la imagen del objeto (null = palabra sin imagen, como todo el banco hasta ahora).
-- 2. Niveles A1 y A2: los objetos van de A1 (Bronce: lo más clásico) a B2 (de Platino arriba).
-- La carga de filas va aparte (20270221120100_ranked_pictures_data.sql, generado por
-- scripts/build-ranked-bank-sql.ts --pictures). Reversión:
-- supabase/rollback/20270221120000_ranked_pictures.down.sql (después de la de los datos).

alter table public.ranked_bank_words
  add column if not exists emoji text
  check (emoji is null or (btrim(emoji) <> '' and char_length(emoji) <= 16));

alter table public.ranked_bank_words drop constraint if exists ranked_bank_words_level_check;
alter table public.ranked_bank_words add constraint ranked_bank_words_level_check
  check (level in ('A1', 'A2', 'B1', 'B2', 'C1', 'IDIOM'));

comment on column public.ranked_bank_words.emoji is
  'Microjuego «Imagen» de Ranked: emoji del objeto (Emoji 11.0 o anterior, completo). Null = sin imagen.';
