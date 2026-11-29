-- Ranked fase 3: banco de Ranked avanzado (content/ranked-bank/). Palabras C1, dichos y expresiones de
-- nativos (IDIOM) y frases de esos niveles que NO están en las lecciones. Sólo las lee el servidor de
-- partidas, y sólo para Ranked (mezcla de niveles del rango, shared/wordRush.ts). Aprender, repasos y
-- amistosos no cambian.
--
-- Cada fila trae su nivel (no depende de una unidad del curso) y la traducción a cada idioma de apoyo
-- de los cursos de ese idioma (`translations`: {"es": …, "pt": …, "it": …, "fr": …} para inglés).
-- La carga de filas va aparte (20270118120100_ranked_bank_data.sql, generado por
-- scripts/build-ranked-bank-sql.ts). Reversión: supabase/rollback/20270118120000_ranked_bank.down.sql.

-- ---------- 1. Palabras y dichos ----------
create table if not exists public.ranked_bank_words (
  -- `<idioma>.rb.<nivel>.<slug>`: estable, sale del contenido.
  id text primary key check (id ~ '^[a-z]{2}\.rb\.[a-z0-9.-]+$'),
  language_code text not null references public.languages (code),
  level text not null check (level in ('B1', 'B2', 'C1', 'IDIOM')),
  text text not null check (btrim(text) <> ''),
  translations jsonb not null check (
    jsonb_typeof(translations) = 'object' and translations <> '{}'::jsonb
  ),
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (language_code, text)
);

create index if not exists ranked_bank_words_language_idx
  on public.ranked_bank_words (language_code) where is_published;

-- ---------- 2. Frases para ordenar ----------
create table if not exists public.ranked_bank_sentences (
  id text primary key check (id ~ '^[a-z]{2}\.rb\.[a-z0-9.-]+$'),
  language_code text not null references public.languages (code),
  level text not null check (level in ('B1', 'B2', 'C1', 'IDIOM')),
  -- Fichas en el orden correcto: 3–8 (Sentence Rush desde Oro).
  tokens text[] not null check (
    cardinality(tokens) between 3 and 8 and array_position(tokens, null) is null
  ),
  answer text not null check (btrim(answer) <> ''),
  accepted_answers text[] not null default '{}' check (array_position(accepted_answers, null) is null),
  translations jsonb not null check (
    jsonb_typeof(translations) = 'object' and translations <> '{}'::jsonb
  ),
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists ranked_bank_sentences_language_idx
  on public.ranked_bank_sentences (language_code) where is_published;

drop trigger if exists ranked_bank_words_updated_at on public.ranked_bank_words;
create trigger ranked_bank_words_updated_at before update on public.ranked_bank_words
  for each row execute function public.set_updated_at();
drop trigger if exists ranked_bank_sentences_updated_at on public.ranked_bank_sentences;
create trigger ranked_bank_sentences_updated_at before update on public.ranked_bank_sentences
  for each row execute function public.set_updated_at();

-- ---------- 3. Acceso: sólo el servidor ----------
alter table public.ranked_bank_words enable row level security;
alter table public.ranked_bank_sentences enable row level security;
-- Sin políticas: anon y authenticated no ven ninguna fila aunque tuvieran privilegios.
revoke all on public.ranked_bank_words from public, anon, authenticated;
revoke all on public.ranked_bank_sentences from public, anon, authenticated;
-- El servidor sólo lee (la carga la hace una migración, como dueño de las tablas).
revoke all on public.ranked_bank_words from service_role;
revoke all on public.ranked_bank_sentences from service_role;
grant select on public.ranked_bank_words to service_role;
grant select on public.ranked_bank_sentences to service_role;

comment on table public.ranked_bank_words is
  'Ranked avanzado (fase 3): palabras C1 y dichos fuera de las lecciones. Sólo service_role lee.';
comment on table public.ranked_bank_sentences is
  'Ranked avanzado (fase 3): frases C1 y con dichos para ordenar. Sólo service_role lee.';
