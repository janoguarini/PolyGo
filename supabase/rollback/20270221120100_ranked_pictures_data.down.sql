-- Generado por scripts/build-ranked-bank-sql.ts --pictures desde content/ranked-bank/ — no editar a mano.
-- Reversión de 20270221120100_ranked_pictures_data.sql: borra los objetos nuevos y devuelve las filas
-- fusionadas a su versión del vocabulario avanzado (sin emoji).

delete from public.ranked_bank_words where id like '%.rb.pic.%';

insert into public.ranked_bank_words (id, language_code, level, text, translations, emoji, is_published) values
  ('es.rb.b2.nube', 'es', 'B2', 'nube', '{"en":"cloud"}'::jsonb, null, true)
on conflict (id) do update set level = excluded.level, text = excluded.text,
  translations = excluded.translations, emoji = excluded.emoji, is_published = true;

insert into public.ranked_bank_words (id, language_code, level, text, translations, emoji, is_published) values
  ('fr.rb.b1.usine', 'fr', 'B1', 'usine', '{"es":"fábrica"}'::jsonb, null, true)
on conflict (id) do update set level = excluded.level, text = excluded.text,
  translations = excluded.translations, emoji = excluded.emoji, is_published = true;

insert into public.ranked_bank_words (id, language_code, level, text, translations, emoji, is_published) values
  ('it.rb.b1.semaforo', 'it', 'B1', 'semaforo', '{"es":"semáforo"}'::jsonb, null, true),
  ('it.rb.b1.tastiera', 'it', 'B1', 'tastiera', '{"es":"teclado"}'::jsonb, null, true)
on conflict (id) do update set level = excluded.level, text = excluded.text,
  translations = excluded.translations, emoji = excluded.emoji, is_published = true;

insert into public.ranked_bank_words (id, language_code, level, text, translations, emoji, is_published) values
  ('pt.rb.b1.faca', 'pt', 'B1', 'faca', '{"es":"cuchillo"}'::jsonb, null, true),
  ('pt.rb.b1.vassoura', 'pt', 'B1', 'vassoura', '{"es":"escoba"}'::jsonb, null, true),
  ('pt.rb.b1.abacaxi', 'pt', 'B1', 'abacaxi', '{"es":"piña"}'::jsonb, null, true),
  ('pt.rb.b1.morango', 'pt', 'B1', 'morango', '{"es":"fresa"}'::jsonb, null, true),
  ('pt.rb.b1.cenoura', 'pt', 'B1', 'cenoura', '{"es":"zanahoria"}'::jsonb, null, true),
  ('pt.rb.b1.pipoca', 'pt', 'B1', 'pipoca', '{"es":"palomitas"}'::jsonb, null, true),
  ('pt.rb.b2.rato', 'pt', 'B2', 'rato', '{"es":"ratón"}'::jsonb, null, true),
  ('pt.rb.b2.coelho', 'pt', 'B2', 'coelho', '{"es":"conejo"}'::jsonb, null, true),
  ('pt.rb.b2.borboleta', 'pt', 'B2', 'borboleta', '{"es":"mariposa"}'::jsonb, null, true),
  ('pt.rb.b2.formiga', 'pt', 'B2', 'formiga', '{"es":"hormiga"}'::jsonb, null, true),
  ('pt.rb.b2.abelha', 'pt', 'B2', 'abelha', '{"es":"abeja"}'::jsonb, null, true),
  ('pt.rb.b2.cobra', 'pt', 'B2', 'cobra', '{"es":"serpiente"}'::jsonb, null, true),
  ('pt.rb.b2.tartaruga', 'pt', 'B2', 'tartaruga', '{"es":"tortuga"}'::jsonb, null, true),
  ('pt.rb.b2.golfinho', 'pt', 'B2', 'golfinho', '{"es":"delfín"}'::jsonb, null, true),
  ('pt.rb.b2.baleia', 'pt', 'B2', 'baleia', '{"es":"ballena"}'::jsonb, null, true),
  ('pt.rb.b2.coruja', 'pt', 'B2', 'coruja', '{"es":"búho"}'::jsonb, null, true),
  ('pt.rb.b2.tesoura', 'pt', 'B2', 'tesoura', '{"es":"tijeras"}'::jsonb, null, true),
  ('pt.rb.b2.linha', 'pt', 'B2', 'linha', '{"es":"hilo"}'::jsonb, null, true)
on conflict (id) do update set level = excluded.level, text = excluded.text,
  translations = excluded.translations, emoji = excluded.emoji, is_published = true;

insert into public.ranked_bank_words (id, language_code, level, text, translations, emoji, is_published) values
  ('zh.rb.b1.h7b18e7df', 'zh', 'B1', '沙发', '{"es":"sofá"}'::jsonb, null, true),
  ('zh.rb.b1.hbc6a9cbb', 'zh', 'B1', '钥匙', '{"es":"llave"}'::jsonb, null, true),
  ('zh.rb.b1.h1e08c8f1', 'zh', 'B1', '牙齿', '{"es":"diente"}'::jsonb, null, true),
  ('zh.rb.b2.h6a1b56c6', 'zh', 'B2', '工厂', '{"es":"fábrica"}'::jsonb, null, true),
  ('zh.rb.b2.h9e4466fa', 'zh', 'B2', '岛', '{"es":"isla"}'::jsonb, null, true)
on conflict (id) do update set level = excluded.level, text = excluded.text,
  translations = excluded.translations, emoji = excluded.emoji, is_published = true;
