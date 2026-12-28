# coach-patterns: versión de producción guardada

**Producción (verificado el 2026-12-28) = `v8/`**: versión 8 de Supabase, desplegada el 2026-12-02. Descargada con
`supabase functions download` y guardada byte a byte (`v8/SHA256SUMS`). `index.ts` es el del commit
44ac664 y `patterns.generated.js`, el del commit af784dc.

La versión nueva (acción `start`, commit d54fd55) está en `supabase/functions/coach-patterns/`, **sin
desplegar**.

## Volver a la v8

Funciona con la base migrada (20270420120000_coach_results): no hace falta deshacer la migración.

1. En una carpeta temporal, copiar `v8/index.ts` y `v8/patterns.generated.js` a
   `supabase/functions/coach-patterns/`.
2. Desde esa carpeta:
   `npx supabase functions deploy coach-patterns --use-api --no-verify-jwt --yes --project-ref wtymosvsymzoosxscnxi`
   (`--no-verify-jwt` es obligatorio: la función valida la cuenta ella misma.)
3. Descargarla de nuevo y comparar con `v8/SHA256SUMS`. Humo: OPTIONS 200, GET 405, POST sin cuenta 401.

Una app que ya use `start` no recibe sesión con la v8: si esa app está publicada, volver atrás la deja
sin Coach por patrones.

Si además hay que deshacer la migración, primero la función y después
`supabase/rollback/20270420120000_coach_results.down.sql` (borra los resultados por tema y por ejercicio;
conserva sesiones, pruebas gastadas y racha).
