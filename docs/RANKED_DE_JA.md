# Ranked en alemán y japonés

Estado (2026-12-31): **abierto en producción** (audios, banco, servidor 8d08074b y migración; historial 347). Falta la build 1.1.0. Con esto los ocho idiomas tienen Ranked.

## Qué se juega

Lo mismo que en los otros seis: los cinco microjuegos y la mezcla de niveles de cada rango.

- **Lecciones publicadas** (A1–B1): palabras y frases, con los otros órdenes correctos ya revisados
  (`content/order-variants.ts`).
- **Objetos con imagen**: los mismos 238 de los demás idiomas (`content/ranked-bank/pictures.ts`). En
  alemán, con artículo; en japonés, escritos como en el curso.
- **Banco avanzado** (`content/ranked-bank/de`, `content/ranked-bank/ja`): B2, C1 y dichos, con la
  traducción a los cinco idiomas de apoyo. Sin él, de Platino para arriba se repetirían unas 50 palabras.
- **Romaji** encima de todo lo que trae el banco (`npm run content:ja-ime`).
- En japonés, como en chino, nunca se pide escribir.

Controles: `npx tsx scripts/ranked-bank-check.ts de` (o `ja`). Pendiente: revisión de un hablante nativo.

## Compatibilidad

- **1.0.0 y 1.0.1**: su lista de idiomas dice que alemán y japonés no tienen Ranked. No cambian.
- **App nueva antes que la base**: sin el rating que crea la migración, la pestaña muestra «llega pronto»
  (`rankedOpen`, `src/features/battle/availability.ts`). Desafíos y salas en esos idiomas dan el aviso de
  «todavía no está disponible».

## Para ponerlo en producción (cada paso con OK aparte)

1. **Audios** de las palabras nuevas (SUBIDOS 2026-12-31, 1.670): `scripts/build-tts.ts` con `--lang=de,ja`. Sin ellos suena la voz del
   teléfono.
2. **Banco** (APLICADO 2026-12-31): `supabase/pending/20270503120000_ranked_bank_de_ja.sql`. Solo, no cambia nada a la vista.
3. **Servidor de partidas** (DESPLEGADO 2026-12-31, 8d08074b; volver atrás = 14b0304d): cambian `languages.ts`, `arcade.ts`, `wordRush.ts` y `homophones.ts` de `shared/`.
4. **Abrir** (APLICADO 2026-12-31): `supabase/pending/20270503120100_ranked_de_ja.sql` (`ranked_available` y rating inicial de
   quien ya estudia). Se niega a correr si falta el banco.
5. **Build** 1.1.0.

Prueba: `supabase/tests/rankedDeJa.test.mjs`. Reversión, en este orden: `rollback/20270503120100_…`,
`rollback/20270503120000_…`; los ratings no se borran.
