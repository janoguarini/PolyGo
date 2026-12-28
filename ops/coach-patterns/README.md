# coach-patterns: qué hay en producción y cómo volver atrás

**Producción = la versión con `start`** (versión 10 de Supabase), desplegada el 2026-12-28 20:56 UTC desde el
commit d54fd55 (`supabase/functions/coach-patterns/`). Descargada después del deploy: idéntica.

```text
e3eeb04e2d6fbed228cbd95d8af230f4329a5c1f0ec00ba9a5698948b77e6078  index.ts
f5a10a3736d65c24332d1a60d4e8980fb66fceaa70ce5430f9fecd7a1ba5343d  patterns.generated.js
```

Necesita la migración 20270420120000_coach_results (aplicada el 2026-12-28 20:42 UTC). Para las apps 1.0.0 y
1.0.1 responde igual que la v8.

**Anterior = `v8/`**, guardada byte a byte (`v8/SHA256SUMS`): `index.ts` del commit 44ac664 y
`patterns.generated.js` del af784dc. El 2026-12-28 20:55 UTC se volvió a desplegar tal cual con los pasos de
abajo (versión 9 de Supabase) y quedó idéntica: la vuelta atrás está probada.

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
