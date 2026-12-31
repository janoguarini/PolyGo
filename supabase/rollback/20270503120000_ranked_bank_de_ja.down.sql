-- Reversión de 20270503120000_ranked_bank_de_ja.sql: borra el banco de alemán y japonés. Antes, la de
-- 20270503120100_ranked_de_ja.sql (cierra Ranked en esos idiomas).
delete from public.ranked_bank_words where language_code in ('de', 'ja');
delete from public.ranked_bank_sentences where language_code in ('de', 'ja');
