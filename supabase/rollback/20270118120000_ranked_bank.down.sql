-- Reversión de 20270118120000_ranked_bank (y de sus datos, 20270118120100_ranked_bank_data):
-- borra las dos tablas del banco de Ranked avanzado. El servidor de partidas sigue sin el banco
-- (registra ranked_bank_unavailable y juega con el contenido de los cursos).

drop table if exists public.ranked_bank_sentences;
drop table if exists public.ranked_bank_words;
