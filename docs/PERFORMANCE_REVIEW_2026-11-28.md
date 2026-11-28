# PolyGo: revisión de los puntos abiertos del informe de rendimiento (2026-11-28, segunda parte)

Continúa [PERFORMANCE_REPORT_2026-11-28.md](PERFORMANCE_REPORT_2026-11-28.md).

Esta revisión **no tocó producción**: no se aplicaron migraciones, no hubo deploys ni builds y no se cambiaron variables de Railway. En producción solo se hicieron lecturas, en transacciones `read only`.

**Leyenda:** [M] medido · [E] estimado.

## 1. Las cinco RPC del inicio: explicación reproducible [M]

Se midieron en producción, dentro de **una misma sesión de Postgres**, en 6 rondas. Cada ronda llama las 5 RPC por separado y después en un solo `SELECT`.

| Ronda | Suma de las 5 por separado | Las 5 en un SELECT |
|---|---:|---:|
| R1 (sesión recién abierta) | **490 ms** (`get_daily_missions` 177, `get_learning_summary` 252, `get_friend_daily_missions` 43, `get_welcome_rewards` 11, `get_streak_repair` 6) | 19,8 ms |
| R2–R6 | 15,6–19,4 ms | 16,0–19,0 ms |

**Causa.** No es el `SELECT` combinado, ni contención, ni planes malos. Es el **costo de la primera ejecución en una sesión nueva**: compilar el plpgsql de toda la cadena de funciones y cargar catálogos, políticas y planes en el backend.

**Por qué el informe anterior vio 202–449 ms.** El MCP abre un backend nuevo en cada llamada (edad de la conexión medida: 348 ms). Todas esas mediciones eran, entonces, de sesión fría. Con la sesión caliente, combinadas o por separado cuestan lo mismo: **16–19 ms**.

**Qué significa para la app.** PostgREST mantiene conexiones largas (se vio una de 15 días, otra de 215 s) y las reutiliza; en régimen normal se paga el camino caliente. El costo frío (~0,5 s) vuelve cada vez que PostgREST abre una conexión: cuando crece el pool en un pico, o cuando recicla una conexión inactiva. **Riesgo:** un pico repentino abre varias conexiones a la vez y cada una paga ~0,5 s de CPU una vez. No hace falta cambiar nada ahora.

**Si aparece en `pg_stat_statements` con tráfico real**, las opciones son, en este orden:
- achicar la cadena de funciones de `get_learning_summary` y `get_daily_missions`, que son las de mayor costo frío;
- precalentar las conexiones nuevas;
- subir la instancia, que también acelera la compilación.

## 2. Política de reintentos: unificada en `shared/retryPolicy.ts`

La usan la app (React Query y la bandeja de lecciones) y el servidor de partidas (liquidación). Antes cada uno tenía su propia lista y había diferencias entre ambas.

| Clase | Códigos | Qué se hace |
|---|---|---|
| `transient` | red (fetch sin código), timeout propio (`RequestTimeoutError`, `TimeoutError`), **PGRST000–003** (PostgREST sin conexión, pool agotado o caché de esquema), PGRSTX00, 08xxx, 40001, 40P01, 55P03, 57P01–57P03 | se reintenta hasta el máximo, con backoff exponencial y jitter |
| `overload` | **57014** (statement_timeout), **53300** (demasiadas conexiones), 53200 (sin memoria) | **un solo** reintento, con espera de al menos 4 s (2–4 s con jitter): reintentar enseguida empeora la saturación |
| `cancelled` | `AbortError` (la pantalla se desmontó o React Query canceló), **distinto del timeout** | nunca se reintenta. En la bandeja de lecciones el envío se conserva |
| `permanent` | 22, 23, 28 (autenticación), 42, P0, 0A, 53100, 53400, PGRST1xx/2xx/3xx, **cualquier código desconocido** | nunca se reintenta |

**Cambios respecto del informe anterior:**
- Los 53xxx y 57014 ya no se reintentan como un error transitorio más.
- 28xxx y los códigos desconocidos pasan a no reintentarse.
- Se distingue la cancelación del timeout.

**Presupuesto de tiempo:**
- Servidor (`settleBattle`): además del tope de 4 intentos, **20 s en total** (`SETTLE_RETRY_BUDGET_MS`).
- App: el tope sale del máximo de intentos (consultas 2, envío de lección 3) por el timeout de 20 s más las esperas, que tienen tope. La bandeja de lecciones hace una pasada por cada vuelta al primer plano y corta en el primer error transitorio.

**Pruebas:**
- `shared/__tests__/retryPolicy.test.ts`: 41 códigos y casos, sobrecarga, cancelación, jitter y presupuesto.
- Servidor: sobrecarga con un único reintento, presupuesto de tiempo, PGRST003, AbortError frente a TimeoutError.
- `network.test.ts` y `lessonOutbox.test.ts`, adaptadas.

## 3. `safe_time_zone` sin camino lento: migración preparada, NO aplicada

**Contrato de la función original** (`20261029021909`), demostrado en local: devuelve el nombre si coincide **exactamente** con una zona de `pg_timezone_names`; en cualquier otro caso devuelve `'UTC'` (null, cadena vacía, mayúsculas distintas, `UTC+3`, basura). Por lo tanto, devolver `'UTC'` cuando el nombre no está en la tabla es equivalente, **siempre que la tabla coincida exactamente con `pg_timezone_names`**.

**Riesgo detectado al diseñarlo.** Si una actualización de tzdata **quitara** una zona y la tabla la conservara, la función devolvería un nombre que Postgres ya no acepta, y `AT TIME ZONE` daría error. Por eso la resincronización va en los dos sentidos.

**`20270115120000_safe_time_zone_fast_invalid.sql`:**
- `public.refresh_time_zone_names()` → `(added, removed)`: agrega las zonas nuevas y quita las eliminadas. Es idempotente, `SECURITY DEFINER` y solo puede ejecutarla `service_role`.
- La migración resincroniza primero, **aborta si la tabla no coincide** con `pg_timezone_names` y recién después cambia la búsqueda.
- `safe_time_zone`: busca en la tabla y, si no encuentra el nombre, devuelve `'UTC'`. Nunca toca `pg_timezone_names`.
- Rollback: `supabase/rollback/20270115120000_safe_time_zone_fast_invalid.down.sql`.
- **Cuando se actualice Postgres:** `select * from public.refresh_time_zone_names();`.

**Resultados en PGlite [M] (`supabase/tests/safeTimeZone.test.mjs`, 7/7):**
- Equivalencia con la original en las 598 zonas y 24 entradas raras: null, `''`, `' '`, `utc`, `Utc`, espacios al final, `America/`, `/`, `UTC+3`, `+03`, `-03:00`, cadenas POSIX, cadenas de 1.000 y 10.000 caracteres, inyección SQL, tabulación, `%`, `_`, `../../etc/passwd`, salto de línea y emoji. Diferencias: **0**.
- Entrada inválida: **22,15 ms → 0,56 ms** (la válida, 0,97 ms). En producción la original tarda 257 ms, así que debería quedar en ~1 ms [E].
- La definición nueva no menciona `pg_timezone_names`.
- La resincronización corrige una zona eliminada y otra faltante, y la segunda corrida devuelve `(0, 0)`. `anon` y `authenticated` reciben "permission denied".

Se intentó medir en producción el costo actual de una entrada inválida con un bloque `DO` de solo lectura, pero esa ejecución fue rechazada.

## 4. Railway: documentación verificada y drenaje mejorado

**Según la documentación oficial** (docs.railway.com: reference/deployments, reference/variables, deployments/healthchecks):
- `RAILWAY_DEPLOYMENT_DRAINING_SECONDS`: tiempo entre SIGTERM y SIGKILL. **Por defecto es 0.** La documentación dice: "By default, it is given 0 seconds to gracefully shutdown before being forcefully stopped with a SIGKILL". **Conclusión: el drenaje desplegado hoy (ecd9bd2) no tiene efecto hasta configurar esta variable.**
- `RAILWAY_DEPLOYMENT_OVERLAP_SECONDS`: cuánto tiempo convive la instancia vieja después de que la nueva queda `Active`. Por defecto es 0.
- Orden de un redeploy: la instancia nueva pasa el healthcheck → queda `Active` y recibe el tráfico → **la vieja recibe SIGTERM**.
- **No documentado:** qué pasa con los WebSockets abiertos de la instancia vieja, si se pueden configurar desde el panel además de como variables, y si cambiar una variable dispara un redeploy.

**Cambio en el servidor (sin desplegar):** al recibir SIGTERM la instancia nueva ya está en línea. Por eso, quien **no está jugando** (en la cola, esperando a un amigo o mirando) se pasa a la nueva: se cierra solo el transporte. socket.io-client lo ve como "transport close", reconecta solo y la app vuelve a entrar a la cola o a anunciar el desafío, como ya hace en cualquier reconexión. Las partidas en curso siguen en la vieja hasta terminar.

**Pruebas (`server/test/drain.test.ts`, 2/2):**
- Partida en curso durante el drenaje: **termina con resultado**, y el drenaje espera a que termine.
- Jugadores en cola y jugadores mirando: el servidor les cierra el transporte y su cliente reconecta solo, y la cola de la instancia vieja queda vacía.
- Una reconexión que vuelve a caer en la vieja no puede armar partida (`server_error`), y `/health` responde 503.

**Configuración recomendada:**
- `RAILWAY_DEPLOYMENT_DRAINING_SECONDS=150`, con el drenaje interno en 120 s (`BATTLE_DRAIN_MAX_MS`).
- `RAILWAY_DEPLOYMENT_OVERLAP_SECONDS`: **dejarlo en 0.** El solapamiento no migra el estado en memoria, y como el SIGTERM ya llega con la nueva en línea, no suma nada útil.
- **Healthcheck en `/health`**, para que la nueva instancia no quede `Active` antes de escuchar.

**Riesgos que siguen sin resolverse:**
- Si un jugador **en partida** pierde la conexión durante el drenaje, al volver cae en la instancia nueva, que no tiene su partida. En la vieja, la gracia de 15 s vence y pierde por abandono, y el resultado guardado en `recentFinish` queda en la vieja. Solo lo resuelve el estado compartido (Redis).
- No está documentado si Railway mantiene los WebSockets abiertos de la instancia vieja durante los 150 s. Hay que verificarlo con una partida real durante un deploy.

**No se configuró nada en Railway:** no hay CLI ni acceso desde aquí, y cambiar variables puede redesplegar. Lo tiene que hacer el dueño desde el panel.

## 5. Continuación de optimizaciones

| Mejora | Estado | Detalle |
|---|---|---|
| Persistencia en disco del currículo y el banco de palabras | **Hecho** (`src/lib/queryDiskCache.ts`, `useQueryDiskCache.ts`) | Ver abajo |
| `onlineManager` | **Hecho** con `expo-network` ~58.0.6 (módulo de Expo; **requiere build nueva**) | Ver abajo |
| `learning_submit_graded` | **Diagnosticado, sin cambios** | Ver abajo |
| FlatList en clasificación e historial | **No corresponde todavía** | Ver abajo |
| `expo-image` en lugar de base64 | **Solo plan** | Ver abajo |
| Presencia y Realtime Broadcast | **Diseño** | Ver abajo |

**Persistencia en disco del currículo y el banco de palabras:**
- Un archivo por usuario, versionado, con antigüedad máxima de 7 días. Se lee de forma síncrona (`File.textSync`) en el primer render del layout de pestañas, antes de que monten las pantallas. Así React Query no sale a la red si los datos siguen frescos; si no, los muestra al instante y refresca en segundo plano.
- Las escrituras se agrupan cada 2 s. El archivo se borra al cerrar sesión.
- El `staleTime` del banco de palabras pasa de 30 min a 12 h (solo son distractores y palabras del widget). El del currículo queda en 10 min.
- **Ahorro [E]:** de 0,3–0,5 MB comprimidos por arranque en frío a 0 si el banco tiene menos de 12 h.
- Pruebas: 9.

**`onlineManager`:**
- Sin red, solo cuenta `isConnected === false`. No se usa `isInternetReachable` porque da falsos negativos.
- Sin red, las consultas se pausan y las mutaciones se reanudan solas al volver la conexión. Con una build vieja sin el módulo nativo, todo sigue como antes.
- Pruebas: 3.

**`learning_submit_graded`:**
- Su árbol de llamadas (consultado en el catálogo de producción) tiene **6 llamadas a `safe_time_zone`**, a 257 ms cada una antes de la migración. Eso explica los 230–730 ms medidos, y ya quedó resuelto con la migración aplicada.
- No se modifica sin una medición nueva con tráfico real.

**FlatList en clasificación e historial:**
- Las filas ya están memoizadas, la clasificación tiene un tope de 100 y el historial se pagina con "Cargar más".
- Para cambiarlo habría que rehacer `Screen` (ScrollView con cabecera, pie y "tirar para refrescar") en modo lista y hacer QA visual. Primero hay que medir el render en un Android de gama baja.

**`expo-image` en lugar de base64:**
- Las imágenes en base64 (1,9 MB en el bundle de JS) se pusieron para arreglar que las imágenes no aparecieran en el iPhone.
- El plan: `expo-image` con `require()` de los `.webp`, `cachePolicy="memory-disk"` y `Image.prefetch` al arrancar, y QA en el iPhone antes de quitar el base64.

**Presencia y Realtime Broadcast:**
- Hoy el latido es cada 30 s y las invitaciones también llegan por push.
- El diseño: un trigger en la tabla de invitaciones manda `realtime.send` al tema privado `user:<id>`, con una política de Realtime que solo deja suscribirse a uno mismo. La app se suscribe mientras está en primer plano. Después, el latido de presencia puede bajar a 60–120 s, y solo serviría para mostrar quién está en línea.
- Necesita una migración y autorización.

## 6. Pruebas

- **App:** `tsc` y `expo lint` sin errores. jest: ver la cifra final en el mensaje de entrega.
- **Servidor:** **185/185**, más el drenaje completo.
- **Base:** `safeTimeZone` 7/7.
- **Producción:** sin cambios. Lo único nuevo en el repo es la migración `20270115120000`, sin aplicar.

## Recomendaciones para escalar a varias réplicas

1. **Estado compartido**: el adaptador Redis de socket.io (`@socket.io/redis-adapter`) para los mensajes entre instancias, y **afinidad por partida**: la partida vive en una sola instancia, y las demás reenvían al socket o el balanceador enruta por `battleId`.
2. **Cola de emparejamiento en Redis** (sorted set por rating y tiempo de espera), con un solo emparejador por lease, para que dos instancias no emparejen al mismo jugador.
3. **`recentFinish` y el resultado en Redis** con TTL de 3 min: así una reconexión que cae en otra instancia recupera el resultado.
4. **Reanudación entre instancias**: guardar en Redis un resumen de la partida en curso, con `battleId`, dueño y deadline, para que la instancia nueva redirija al cliente, o, más simple, mantener la afinidad.
5. **Health y drenaje** iguales en cada instancia (ya existen). Con varias réplicas, el balanceador deja de mandar tráfico a la que responde 503.
6. **Cuándo hacerlo**: con una sola instancia se midió capacidad hasta ~5.000 jugadores simultáneos. Conviene empezar a escalar cuando el pico pase de ~2.500, para tener margen.
