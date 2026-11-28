# PolyGo — Informe de rendimiento y escalabilidad (2026-11-28)

## Contexto

PolyGo es una app de idiomas en Expo SDK 58 / React Native 0.88 con TypeScript, y Supabase como backend (Postgres 17, plan Pro, instancia **Micro**: `max_connections` 60, 2 vCPU compartidas). La partida competitiva corre en un servidor Node con socket.io en Railway, con **una sola réplica** y el estado de la partida en memoria. Hoy hay **3 usuarios** (cuentas propias); el lanzamiento está pendiente.

Se pidió una auditoría para preparar la app para escalar. La auditoría leyó producción sin escribir en ella: `pg_stat_statements`, catálogos y `EXPLAIN ANALYZE` de funciones STABLE dentro de transacciones `read only`. Después se implementaron los arreglos y se aplicaron en producción **dos**, con autorización.

Leyenda: **[M]** medido · **[E]** estimado.

## Qué está en producción

### 1. Migración `20270114120000_perf_safe_time_zone` (aplicada 2026-11-28 16:45 UTC)

**Problema [M].** `public.safe_time_zone(text)` validaba la zona horaria del cliente con `pg_catalog.pg_timezone_names`. Esa vista lee los 598 archivos de zonas en cada llamada: **257 ms por llamada** (`EXPLAIN ANALYZE`). La usan 21 RPC (misiones, resumen de aprendizaje, rachas, recompensas, repasos, envío de lecciones), algunas dos veces. En `pg_stat_statements` esas RPC tenían una media de 217–368 ms y picos de 4 s, con 3 usuarios. Las 5 RPC que carga la pantalla de inicio sumaban 765 ms de CPU de base. Con la instancia Micro eso daba un techo de unas 2–3 aperturas del inicio por segundo [E].

**Arreglo.** Se creó la tabla `public.time_zone_names(name text primary key)`, cargada desde `pg_timezone_names` (598 filas). La función busca primero en la tabla y, si no encuentra el nombre, cae al chequeo original. El resultado es idéntico para cualquier entrada; solo cambia el costo del camino feliz. La tabla tiene RLS con una política de `select` para `anon` y `authenticated`, y se revocaron los permisos de escritura.

**Cómo se aplicó:**
1. Se verificó el backup físico de Supabase del día (COMPLETED, 13:12 UTC).
2. Se guardó la definición previa de la función (md5 `734fd2e5…`).
3. El archivo se envolvió en `begin/commit`, con una guardia que aborta si el md5 de la función cambió, si la tabla ya existe o si la versión ya está registrada. Se registró en `supabase_migrations.schema_migrations`; el historial pasó de 170 a 171.
4. Ensayo previo en PGlite (Postgres en WASM) sobre una base con todas las migraciones menos esta. El md5 local coincidía con el de producción. Una reaplicación aborta.

**Validación local.** Prueba de equivalencia nueva-contra-vieja: las 598 zonas, más `null`, `''`, mayúsculas cambiadas, `UTC+3`, `+03` e intento de inyección. Diferencias: 0. Permisos: la API no puede escribir la tabla.

**Resultado en producción [M]:**

| | Antes | Después |
|---|---:|---:|
| `safe_time_zone` por llamada | 257 ms | **1,1 ms** |
| `get_daily_missions` | 217–368 ms de media (stats) | 6,4 ms |
| `get_learning_summary` | ídem | 21,8 ms |
| `get_friend_daily_missions` | ídem | 7,6 ms |
| `get_welcome_rewards` | ídem | 3,2 ms |
| `get_streak_repair` | ídem | 3,6 ms |
| **Inicio (5 RPC por separado, como las llama la app)** | ~765 ms | **≈43 ms** |

**Anomalía sin explicar.** Las 5 RPC juntas en un solo `SELECT` midieron 202 ms y 449 ms en dos corridas seguidas, aunque por separado suman unos 43 ms. La hipótesis es la CPU compartida de la instancia Micro, pero **no está confirmada**. La app las llama por separado, por HTTP. Hay que verificarlo con `pg_stat_statements` cuando haya tráfico real.

**Rollback:** `supabase/rollback/20270114120000_perf_safe_time_zone.down.sql` restaura la función original y borra la tabla. No se ejecutó.

### 2. Servidor de partidas: commit `ecd9bd2` sobre `d476178` (en línea 2026-11-28 16:49 UTC)

Se desplegó con un push a la rama `deploy/battle-server`, que tiene auto-deploy en Railway. El commit lleva solo cambios de `server/` y `shared/protocol.ts`. La confirmación del deploy es que `/health` ahora trae el campo nuevo `"draining": false`.

- **Resultado recuperable al reconectar.** Si un jugador estaba desconectado cuando terminó la partida (por ejemplo, al pasar de Wi-Fi a datos), `battle:finish` iba a un socket muerto. Al volver, `battle:sync` devolvía `null` y la app mostraba «cancelada» aunque el ELO ya se había movido en la base. Ahora el servidor guarda el último resultado de cada jugador durante 3 minutos (Map con tope de 20.000 entradas) y lo devuelve en `battle:sync` como campo opcional `finished`. Se entrega una sola vez. Los clientes viejos lo ignoran.
- **Drenaje en deploys.** Antes, ante SIGTERM, el servidor hacía `io.close()` y cortaba todas las partidas en vivo; con auto-deploy, eso pasaba en cada push. Ahora, ante la primera señal:
  - deja de aceptar `queue:join`, `challenge:host` y `challenge:join` (responde `server_error`);
  - `/health` responde 503;
  - espera a que terminen las partidas en curso, hasta 120 s (`BATTLE_DRAIN_MAX_MS`);
  - recién ahí cierra. Una segunda señal cierra en el acto.
- **Liquidación robusta.** El cliente de Supabase del servidor ahora tiene timeout de 10 s por llamada (`AbortSignal.timeout`): antes, una llamada colgada dejaba la partida sin liquidar y sin liberar. `settleBattle` reintenta los errores pasajeros hasta 4 veces, con backoff exponencial y jitter: red, sin código SQL, 5xx, `40001`, `40P01`, `53xxx`, `57014`, `08xxx`. No reintenta errores de negocio ni de datos (`22`, `23`, `42`, `P0`, `PGRST1xx–3xx`). Repetir es seguro: `settle_battle` bloquea la fila y devuelve `duplicate` si ya estaba cerrada.
- **Memoria.** Se puso tope a `lastBotIdentity`, que crecía sin límite.
- **Tests.** 181/181, corridos en un worktree sobre la base exacta de producción (`d476178`). Las pruebas nuevas cubren reintentos, errores de negocio, tope de reintentos, recuperación del resultado y drenaje.
- **Rollback.** Redesplegar `d476178`.

## Hecho pero NO desplegado: cliente (necesita build de la app; sin commit)

1. **Contenido que se volvía a bajar.** Tras cada lección, cofre o misión se invalidaba todo el prefijo de React Query `['learning']`. Con observadores activos, eso volvía a descargar el banco de palabras completo: inglés `words.select('*')`, 4.244 filas, **2,26 MB de JSON [M]**. También el currículo completo. Ahora se invalida solo el progreso, con un predicado que excluye `curriculum` y `pool`. Se verificó que esas dos dependen del curso y de la ruta asignada, nunca de lecciones completadas. Cambiar de curso o de idioma sigue invalidando todo.
2. **Lecciones que se perdían sin red.** Antes, si la app se cerraba sin red al terminar una lección, la lección se perdía: solo había 3 reintentos en memoria. Ahora hay una bandeja persistente (SecureStore en fragmentos), con estas reglas:
   - se guarda antes de enviar y se borra al confirmar;
   - se reenvía al abrir la app o al volver a primer plano, con un retraso de 3 min para no competir con el envío en vivo;
   - solo para la misma cuenta;
   - descarta los rechazos definitivos;
   - tope de 20 entradas y de 7 días.

   El servidor ya era idempotente por `session_id`.
3. **Red.**
   - `fetch` con timeout: 20 s para API y RPC, 30 s para Edge Functions (que ya traen su propio tope de ≤20 s), 120 s para Storage. Respeta la cancelación de React Query.
   - Reintentos de consultas con backoff exponencial y jitter.
   - No reintenta errores permanentes (mismas clases SQL que el servidor).
4. **Polling.**
   - Latido de presencia de 10 s a 30 s. La ventana «en línea» es de 2 min, y las invitaciones con la app abierta llegan por push, que fuerza un ping.
   - La pestaña Amigos solo recarga con la pestaña a la vista y la app activa.
   - Los widgets no bajan datos donde no hay widgets (web, Expo Go).
5. **Ranked.** La app aplica el `finished` de `battle:sync` solo si coincide con el `battleId` en curso.

**Tests del cliente.** `tsc` y `expo lint` sin errores; jest: 171 suites, 7.805/7.805. Pruebas nuevas: red (7) y bandeja de lecciones (9).

## Capacidad del servidor de partidas: prueba de carga local [M]

Se usó el código de producción en un proceso hijo, con una base en memoria y 40 ms de latencia simulada por llamada. N clientes socket.io reales hacen el flujo completo: cola, rival, listos, una respuesta cada 0,8–1,6 s y resultado. Las partidas duran 20 s. Los clientes corren en la misma PC que el servidor, así que **la cota es conservadora**.

| Concurrentes | Terminadas | Ack p50 / p95 / p99 | CPU media / máx. | RAM |
|---:|---:|---|---|---:|
| 100 | 100 % | 0,8 / 1,5 / 2,1 ms | 9 % / 45 % | 93 MB |
| 1.000 | 100 % | 1,2 / 4,8 / 15 ms | 27 % / 69 % | 147 MB |
| 5.000 | 100 % | 4,2 / 45 / 91 ms | 78 % / 134 % | 406 MB |
| 10.000 | **86 %** | 51 / 652 / 1.008 ms | **99 %** | 673 MB |

**Degrada entre 5.000 y 10.000 jugadores simultáneos por proceso.** Pasar de ahí requiere varias réplicas con adaptador Redis y afinidad por partida.

Tráfico por jugador en una partida de 20 s: 11,4 KB de bajada y 1,7 KB de subida [M]. El protocolo ya mandaba diferencias, no fotos completas.

## Consumo de datos móviles [E]

Usuario típico: 5 lecciones, 1 repaso, 3 partidas y 20 min de app por día.
- Antes: unos 3–4 MB por día.
- Con los cambios del cliente: unos 1–1,3 MB por día.

La mitad de lo que queda es el arranque en frío: banco y currículo se guardan solo en memoria.

## Pendiente o decisiones abiertas

- **Railway.** Configurar el tiempo de drenaje en ≥130 s; el nombre exacto del ajuste no está verificado. Mantener 1 réplica.
- **Prueba de humo.** Falta una Ranked real después del deploy.
- **Build de la app.** Falta, y también QA en iPhone: terminar una lección en modo avión, cerrar la app y volver con red.
- **Próximas optimizaciones propuestas:**
  - persistir en disco las consultas de contenido;
  - `onlineManager` con NetInfo o `expo-network`;
  - analizar `learning_submit_graded`, que tarda 230–730 ms [M];
  - `FlatList` en clasificación e historial;
  - `expo-image` en lugar de 1,9 MB de imágenes en base64 dentro del bundle JS;
  - sacar las invitaciones del latido de presencia (Realtime broadcast).
- **Tests de base previos que fallan.** 13 archivos de PGlite fallan igual sin esta migración: fixtures que chocan con contenido ya publicado, comparaciones contra contenido viejo y falta de memoria de PGlite. Uno de ellos importa: `supabase/functions/learning-session/core.generated.js` está desactualizado respecto de `shared/languages.ts` (inglés A1–A2 en el paquete; A1–B2 en `shared`). Hay que confirmar con qué se generó la Edge Function desplegada.
- **Índices.** No se agregaron ni se borraron. 134 claves foráneas sin índice apuntan a tablas de referencia chicas y no se justifican. Los 75 índices «sin usar» no se tocan: con 3 usuarios la estadística no vale. No hay índices duplicados. Ninguna política RLS evalúa `auth.uid()` por fila.

## Preguntas para revisar

1. ¿Hay una mejor explicación para que las 5 RPC juntas en un `SELECT` tarden 200–450 ms cuando por separado suman unos 43 ms? Son funciones STABLE/SECURITY DEFINER escritas en SQL y plpgsql.
2. ¿El criterio de errores transitorios y permanentes (por clase SQLSTATE y errores sin código) es correcto para supabase-js y PostgREST?
3. ¿Hay un riesgo en mantener el fallback a `pg_timezone_names` (una entrada inválida sigue costando unos 257 ms, posible amplificación de CPU) frente a devolver 'UTC' directamente cuando el nombre no está en la tabla?
4. ¿El drenaje de hasta 120 s es razonable para Railway, o conviene un solapamiento de deploys?
