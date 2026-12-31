# Ranked: microjuego «Imagen» (objetos con emoji)

Estado (2026-12-03): **migraciones aplicadas en producción** (historial 221 → 223: `ranked_pictures` y `ranked_pictures_data`) y **servidor 742f774 desplegado en Railway**. Falta la build de la app; cliente sin commit.

## Qué es

Quinto microjuego del Arcade de Ranked: se ve un emoji grande y se elige, entre cuatro opciones, cómo se
dice ese objeto en el idioma que se aprende. Las cuatro opciones son siempre objetos con imagen, así
que ninguna se descarta sola.

- **Lista:** `content/ranked-bank/pictures.ts`, con 238 objetos en los 8 idiomas (alemán y japonés: docs/RANKED_DE_JA.md; en, es, pt, it, fr,
  zh) y estos niveles: A1 48 · A2 56 · B1 77 · B2 57.
- **Dificultad por rango** (la mezcla de siempre, `RANKED_LEVEL_MIX`):
  - Bronce ve sólo A1: manzana, perro, auto.
  - Plata suma A2.
  - Oro suma B1. Desde Oro, además, las opciones son del mismo nivel que la respuesta.
  - De Platino en adelante entran los B2: erizo, brújula, llave inglesa.
- **Variedad:**
  - El objeto sale de un mazo propio que no se repite hasta agotarse.
  - Nunca salen dos «Imagen» seguidas.
  - La memoria de partidas recientes manda al final del mazo lo que el jugador ya vio.

## Emojis: que se vean bien en todos lados

- Todos son de la versión 11.0 de Emoji o anterior, y van completos (con FE0F cuando hace falta, si no
  se ven en blanco y negro). Se comprobó contra la tabla oficial de Unicode (`emoji-test.txt`). El test
  `content/__tests__/rankedPictures.test.ts` impide que se cuele uno más nuevo.
- La app sólo pide el microjuego en iOS y en Android 9 o posterior (`picturesSupported`). En Android 7–8
  faltan algunos emojis y se verían como un cuadradito: ahí la partida juega los otros cuatro formatos.
- El servidor sólo lo manda si **todos** los humanos de la partida lo pidieron. Las builds anteriores no
  lo piden, así que siguen igual.
- El emoji de las lecciones (`words.emoji`) no se usa: sólo la imagen curada del banco.

## Dónde vive

- **Banco de Ranked** (`ranked_bank_words`), con la nueva columna `emoji`. No toca lecciones, repasos ni
  la palabra del día.
- **Palabra que ya existía en el banco** con el mismo significado (es «nube», pt «morango», zh «钥匙»…):
  pasa a ser el objeto y conserva su id.
- **Palabra que ya existía con otro significado** (fr «avocat» = abogado): ese objeto no entra en ese
  idioma.
- **Palabra que ya está en el curso** («apple»): en la partida, esa palabra lleva la imagen.

## Para ponerlo en producción (cada paso con OK aparte)

Pasos 1 y 2 hechos el 2026-12-03. Rollback del servidor: redeploy de aeb13d1.

1. **Migraciones**, en este orden:
   - `supabase/pending/20270221120000_ranked_pictures.sql` (columna `emoji` y niveles A1/A2);
   - `supabase/pending/20270221120100_ranked_pictures_data.sql` (filas, con postcheck por idioma).

   Las dos están ensayadas en PGlite (`supabase/tests/rankedPictures.test.mjs`).

   Reversión: primero `rollback/20270221120100_ranked_pictures_data.down.sql`, después
   `rollback/20270221120000_ranked_pictures.down.sql`.

2. **Servidor de partidas** (Railway). Si la columna no existe, lee el banco sin imágenes, en vez de
   perderlo entero.
3. **Build de la app.** Hasta entonces nadie pide «Imagen» y todo sigue igual.

Regenerar las filas después de cambiar la lista:
`node --import tsx scripts/build-ranked-bank-sql.ts --pictures`.
