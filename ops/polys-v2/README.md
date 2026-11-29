# Etapa 4 — Economía de Polys v2 en producción

Paquete para aplicar `supabase/migrations/20270119120000_polys_economy_v2.sql` y
`supabase/migrations/20270119120100_polys_economy_metrics.sql` en producción, encender la economía y
volver atrás si hace falta. Diseño: `docs/POLYS_ECONOMY_V2_DESIGN.md`.

**Cada paso marcado 🔒 necesita autorización explícita del dueño en ese momento.** La aprobación de un
paso no vale para el siguiente.

## Archivos

| Archivo | Qué hace | Escribe en producción |
|---|---|---|
| `build.mjs` | Genera `apply-*.sql`, `rollback.sql` y `expected.json` desde las migraciones pendientes. Local. | No |
| `rehearse.mjs` | Ensayo completo en PGlite (todo el paquete, de punta a punta). Local. | No |
| `expected.json` | Huellas (md5) que tienen que tener en producción las 6 funciones que se reemplazan. | — |
| `precheck.sql` | Huellas, que lo nuevo no exista, historial, dependencias, foto de saldos y línea de base de 4 semanas. | **No** (sólo lectura) |
| `apply-20270119120000.sql` | Guardia + v2 + historial, en una transacción. Deja la v2 **apagada**. | Sí |
| `apply-20270119120100.sql` | Guardia + `admin_economy` + historial. | Sí |
| `postcheck.sql` | 18 comprobaciones + la misma foto de saldos. | **No** (sólo lectura) |
| `smoke.sql` | Prueba con janotester, apagada y encendida, dentro de una transacción con `ROLLBACK`. | No (se descarta) |
| `smoke-oneshot.sql` | Lo mismo en una sola sentencia (para el MCP): termina con un error a propósito con los resultados. | No (se deshace) |
| `activate.sql` | Enciende la v2 desde la próxima medianoche de Buenos Aires. | Sí (1 fila) |
| `deactivate.sql` | Apaga la v2 al instante (rollback sin DDL). | Sí (1 fila) |
| `rollback.sql` | Rollback completo: funciones al texto original, sin tablas/columnas nuevas, historial limpio. | Sí |

Prueba de concurrencia real (PostgreSQL 17 local, no producción):
`node --import tsx supabase/tests/pg17/polys-v2-concurrency.mjs` → **5/5** (2026-11-29).

Ensayo del paquete: `node --import tsx ops/polys-v2/rehearse.mjs` → prechequeo con huellas iguales,
postchequeo 18/18 con la foto igual, reaplicar aborta, humo 7/7, encender/apagar, rollback con las 6
funciones idénticas al original y saldos iguales (2026-11-29).

## Cómo se ejecuta

En el **SQL Editor de Supabase**, pegando cada archivo entero y ejecutándolo de una vez (cada archivo
que escribe es una sola transacción con guardia: si algo no coincide, aborta y no deja nada a medias).
**No** usar `supabase db push`, ni la integración de GitHub, ni mover los archivos a
`supabase/migrations/` antes del paso 4.

## Pasos

### 0. Antes de empezar
- Confirmar en el panel de Supabase (Database → Backups) que hay un backup reciente **completado**
  (según mis notas, el último no se pudo verificar con evidencia).
- Commit local del paquete y de las etapas 1–3 (sin push).

### 1. 🔒 Prechequeo (sólo lectura) — HECHO 2026-11-29: ver `precheck-2026-11-29.md`
Ejecutar `precheck.sql` y guardar el resultado. Tiene que dar:
- Punto 2: las 6 huellas **iguales** a `expected.json`. Si alguna difiere, **parar**: esa función fue
  cambiada fuera del repo; hay que leer su definición en producción, compararla y regenerar el paquete.
  (Si la versión de Postgres del punto 1 no es la 17 y difieren todas, puede ser sólo el formato: se
  revisa igual antes de seguir.)
- Punto 3: todo null / false. Punto 4: 19 motivos con `share`. Punto 5: ninguna versión 2027011912….
  Punto 6: todo true.
- Punto 8: es la línea de base de la economía actual (para comparar después).

### 2. 🔒 Aplicar (la v2 queda apagada) — HECHO 2026-11-29
Backup confirmado por el dueño. Aplicadas las dos (MCP `execute_sql`, cada archivo entero, sin errores).
Historial 176 → 178; `v2_from = null`; saldos sin cambios (3 billeteras, 10.271, 58 movimientos).

1. `apply-20270119120000.sql`
2. `apply-20270119120100.sql`

Nadie nota nada: con `v2_from = null` todo se comporta exactamente como antes (probado con las pruebas
existentes de Polys, misiones, tienda, tutorial, XP, invitaciones, compartir y panel).

### 3. 🔒 Postchequeo y humo — HECHO 2026-11-29
Postchequeo 18/18 y foto idéntica. Humo con `smoke-oneshot.sql` (una sola sentencia para el MCP; termina
con un error a propósito que deshace todo): 7/7 en true. Después: interruptor apagado, contador vacío,
0 filas con presupuesto, saldos iguales.

- `postcheck.sql`: las 18 filas en `true` y la foto de saldos **idéntica** a la del punto 7 del
  prechequeo.
- `smoke.sql`: todas las filas en `true` y al final `still_off = true`.

### 4. Repo (local, sin push)
- Mover las dos pendientes a `supabase/migrations/` y en el mismo commit:
  - `supabase/tests/shareRewards.test.mjs`: 19 → 22 motivos (dos aserciones).
  - `supabase/tests/adminPanel.test.mjs`: dejar sin condición la línea de `admin_economy` en `rpcs()`.
- Correr `npm run test:db`, `npx tsc --noEmit`, `npx expo lint` y `npx jest`.

### 5. 🔒 Build
Build de tienda con las etapas 2–3 (EAS). Como la v2 sigue apagada, el build se comporta como v1: se
puede distribuir antes de encender. Instalarlo en el iPhone de prueba.

### 6. 🔒 Encender
`activate.sql` (próxima medianoche de Buenos Aires; para otro instante, cambiar la expresión por un
literal). El día de la activación puede pagar una vez misiones v1 y v2 (tope chico, una sola vez).

QA en el iPhone, el día siguiente a encender:
- [ ] Misiones: Aprender, Competir y Combinada (borde dorado, dos metas con su progreso, +10 / +10 / +30).
- [ ] «Polys de hoy» en Misiones y en la Tienda (tocando el saldo): tres barras y total sobre 150.
- [ ] 5 lecciones nuevas → Lecciones 50/50 y el aviso «Máximo de Lecciones de hoy»; la 6.ª no suma.
- [ ] Repetir una lección no suma; 2 repasos suman 5 + 5; el 3.º no.
- [ ] Ranked: +6 al ganar, +5 al perder; abandonar no suma; a los 50 el aviso y se puede seguir jugando.
- [ ] Cofre: se abre con las 3 misiones y da Polys; el 5.º de la semana dice «Incluye un protector de racha».
- [ ] Amigos: los retos se marcan con tilde, sin «+0».
- [ ] En ningún lado se ve un total mayor a 150.
- [ ] Panel Superadmin → Economía: aparece el día con los números esperados.

### 7. Seguimiento (2 semanas)
Panel Superadmin → **Economía** a diario. Señales para apagar (`deactivate.sql`) y revisar:
errores de `sync_polys` en los logs de Supabase, misiones que no se acreditan, quejas de Polys
faltantes, o gastado/generado muy por debajo de 0,6 sostenido (inflación).

## Volver atrás

1. **Inmediato, sin DDL:** `deactivate.sql`. Desde la siguiente llamada todo es v1. Lo ya acreditado
   queda (no se quitan Polys).
2. **Completo:** `rollback.sql` (exige haber apagado antes). Devuelve las 6 funciones a su texto
   original, quita tablas, columnas, funciones nuevas y las dos filas del historial. Saldos e historial
   de movimientos intactos. Si ya se movieron las pendientes a `migrations/` (paso 4), revertir ese
   commit también.

## Regenerar el paquete

Si cambian las migraciones pendientes o el prechequeo muestra una huella distinta:
`node --import tsx ops/polys-v2/build.mjs` y después `node --import tsx ops/polys-v2/rehearse.mjs`.
