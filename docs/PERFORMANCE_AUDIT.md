# Auditoría de rendimiento, escalabilidad y datos móviles — 2026-11-28

Rama `i18n/neutral-spanish` (base 80131bf). Producción **solo se leyó**: catálogos, `pg_stat_statements` y
`EXPLAIN ANALYZE` de funciones STABLE en transacciones `read only`. No se aplicó nada, no hubo deploys
ni builds.

**Leyenda:** **[M]** medido · **[E]** estimado (con su supuesto) · **[C]** verificado en el código.

---

## 0. Resumen

| # | Problema | Gravedad | Estado |
|---|---|---|---|
| 1 | `safe_time_zone()` cuesta **257 ms por llamada** [M]; está en 21 RPC (misiones, resumen, rachas, repasos, envío de lecciones). Abrir el inicio gasta **765 ms de CPU de base** [M] con un solo usuario | **Crítico**: con esto la base Micro se satura con unas pocas aperturas de app por segundo | Migración preparada y probada (sin aplicar) |
| 2 | Cada lección, cofre o misión volvía a bajar **el banco de palabras entero** (inglés: 4.244 palabras, **2,26 MB de JSON** [M]) y todo el currículo | Crítico (datos y batería) | Corregido en el cliente |
| 3 | Si la app se cerraba sin red al terminar una lección, **la lección se perdía** (XP, racha, progreso) | Crítico (confianza) | Corregido en el cliente: bandeja persistente con reenvío |
| 4 | En Ranked, quien terminaba desconectado veía **«cancelada» con el ELO ya movido** | Alto | Corregido (servidor + cliente, compatible con apps viejas) |
| 5 | **Cada deploy en Railway cortaba todas las partidas en vivo** (con el auto-deploy prendido, cada push) | Alto | Corregido: drenaje ordenado ante SIGTERM |
| 6 | La liquidación de la partida cancelaba ante el primer error de red, y una llamada colgada a la base la dejaba trabada | Alto | Corregido: timeout de 10 s + reintentos con backoff |
| 7 | Las llamadas a Supabase desde la app no tenían timeout: con señal débil, «Cargando…» para siempre | Alto | Corregido: 20 s en API, 30 s en funciones, 120 s en Storage |
| 8 | Latido de presencia cada 10 s (360 RPC por hora por usuario) | Medio-alto | Corregido: 30 s, sin cambio visible |
| 9 | La pestaña Amigos recargaba cada 30 s aunque no estuviera a la vista | Medio | Corregido |
| 10 | Reintentos sin jitter, y también ante errores que nunca se arreglan solos | Medio | Corregido |

---

## A. Base de datos

### Estado actual [M]

- Postgres 17, plan **Pro**, instancia **Micro**: `max_connections = 60`, `shared_buffers = 224 MB`.
- Datos: 157 MB, 122 tablas, 295 índices, 46 políticas RLS, **3 usuarios**.
- Extensiones: no están instalados **PostGIS** ni **pg_cron** (el pedido los menciona, pero no hay datos geoespaciales ni tareas programadas en la base; el barrido de partidas lo hace el servidor).
- Lo más grande es el contenido (`exercises` 26 MB, `exercise_item_versions` 25 MB). Las tablas de usuarios son mínimas.

### Consultas que más tiempo consumen (`pg_stat_statements`)

| Consulta | Llamadas | Media | Máximo |
|---|---:|---:|---:|
| RPC con `p_time_zone` (`get_daily_missions`, `get_friend_daily_missions`, `get_learning_summary`…) | 190–269 c/u | **217–368 ms** | 4,1 s |
| `SELECT name FROM pg_timezone_names` | 111 | **218 ms** | 1,7 s |
| `ping_presence()` | 2.496 | 10,6 ms | 1,0 s |
| `cancel_stale_battles` (barrido cada 5 min) | 3.054 | 9,8 ms | — |
| `get_energy()` | 532 | 17,7 ms | — |

Causa raíz: `safe_time_zone()` validaba la zona con `pg_timezone_names`, una vista que Postgres arma en cada
llamada leyendo los 598 archivos de zonas horarias.
- `EXPLAIN ANALYZE select safe_time_zone('America/Argentina/Buenos_Aires')`: **257,5 ms**.
- Las 5 RPC del inicio juntas: **764,6 ms**.

### Migración preparada: `20270114120000_perf_safe_time_zone`

- **Qué hace:** copia los 598 nombres en `public.time_zone_names` (clave primaria). La función busca ahí primero; si no encuentra el nombre, cae en el chequeo original. Así, **el resultado es idéntico para cualquier entrada**. La tabla es de solo lectura para la API (RLS con política `select`, sin permisos de escritura).
- **Prueba de equivalencia** (`supabase/tests/safeTimeZone.test.mjs`, 4/4): las 598 zonas y 9 entradas inválidas (`null`, `''`, mayúsculas cambiadas, `UTC+3`, inyección SQL…) devuelven lo mismo que la versión vieja. La copia está completa y la API no puede escribirla.
- **Antes y después** en PGlite, con todas las migraciones [M]:

| | Original | Nueva | Mejora |
|---|---:|---:|---:|
| `safe_time_zone` por llamada | 23,4 ms | 0,68 ms | ×34 |
| Las 5 RPC del inicio | 172,7 ms | **10,0 ms** | ×17 |

  Script: `tools/perf/home-rpcs-bench.mjs`. En producción el costo original es 11 veces mayor (257 ms frente a 23 ms en PGlite), así que el ahorro real debería ser igual o mayor. **Estimación [E]:** de 765 ms a unos 15–45 ms. Hay que confirmarlo con el mismo `EXPLAIN` después de aplicar.
- **Impacto en escrituras y almacenamiento:** ninguno en escrituras; unos 50 KB de tabla.
- **Rollback:** `supabase/rollback/20270114120000_perf_safe_time_zone.down.sql`.
- **Mantenimiento:** después de actualizar Postgres, opcionalmente `insert … from pg_timezone_names on conflict do nothing`. No es obligatorio: las zonas nuevas siguen funcionando por el camino lento.

### Índices

- **Duplicados:** ninguno [M].
- **Claves foráneas sin índice:** 134, según el asesor. Casi todas apuntan a tablas de referencia chicas (`level`, `language_code`, `dimension`, versiones de algoritmo). Un índice ahí solo acelera borrar la fila padre, cosa que casi no ocurre, y encarece cada inserción en tablas calientes como `user_srs_state` (16 particiones). **No se agregan.** Las de `user_srs_state.concept_id` y `user_concept_state.concept_id` conviene revisarlas si algún día se borran conceptos en masa.
- **75 índices «sin usar»:** con 3 usuarios la estadística no es representativa. **No borrar** (ver memoria del 2026-11-18). Revisar con tráfico real, a los 30 días del lanzamiento.
- No hace falta ningún índice nuevo: las consultas calientes ya usan índices (`idx_scan` ≫ `seq_scan` en las tablas grandes). Los `seq_scan` altos (`profiles`, `courses`, `curriculum_units`) son tablas de pocas filas, donde recorrerlas entera es lo óptimo.

### RLS [M]

- Ninguna política evalúa `auth.uid()` por fila: todas usan `(select auth.uid())`. Ya estaba corregido.
- Las 16 particiones `user_srs_state_p*` no tienen RLS, pero `anon` y `authenticated` **no tienen ningún permiso** sobre ellas (se accede solo por funciones). No es un riesgo.
- Las políticas de contenido (`curriculum_visible_unit_ids()`) dependen del curso y de la ruta. Son `STABLE SECURITY DEFINER` y se evalúan una vez por consulta, no por fila.

### Pendiente en la base, sin implementar porque requiere decisiones

1. Que `get_leaderboard` devuelva `frame_id`, para ahorrar el segundo viaje de la clasificación.
2. Una RPC que traiga perfil + ajustes + rating juntos (hoy son 3 consultas, 2 en cascada, y se repiten en 33 pantallas).
3. Que `ping_presence` deje de ser el canal de invitaciones (un broadcast de Realtime en `user:<id>`), y luego estirar el latido a 60 s.

---

## B. Rendimiento

### Backend (servidor de partidas, Railway) [C]

- **Protocolo:** ya es incremental. La foto completa (`BattleSnapshot`, 1–2 KB) solo viaja al empezar, al reconectar y en `battle:sync`; durante el juego van `battle:score` (unos 150 B) y un desafío por vez. Solo WebSocket, sin polling. **No conviene comprimir** (`perMessageDeflate`): los mensajes pesan menos de 1 KB y comprimir cuesta memoria por cada conexión.
- **Resultado e idempotencia:** `settle_battle` bloquea la fila y devuelve `duplicate` si se repite. El ELO usa control optimista (`stale_rating`, con reintento).
- **Arreglado:**
  - recuperación del resultado al reconectar;
  - drenaje ordenado ante SIGTERM;
  - timeout de base de 10 s;
  - reintentos ante errores pasajeros;
  - tope a `lastBotIdentity`, que antes crecía sin límite.
- **Pendiente (medio):**
  - darle unos 5 s de gracia a una caída durante la confirmación o la cuenta regresiva (hoy cancela en el acto);
  - bajar `pingInterval` y `pingTimeout` a 5 s (detecta caídas en unos 10 s en vez de 18);
  - lanzar en paralelo las lecturas de `getPlayer`;
  - verificar el JWT localmente con JWKS, en vez de una llamada HTTP por conexión;
  - `maxHttpBufferSize` de 16 KB.
- **Arquitectura:** todo el estado vive en memoria, así que **Railway tiene que correr exactamente 1 réplica**. Escalar a varias requiere un adaptador Redis y afinidad por partida, pero no hace falta hasta superar unos 5.000 jugadores simultáneos (ver E).

### Frontend [C]

- **Sin virtualizar:** la clasificación (100 filas con avatar), el historial, amigos, logros y tienda son `ScrollView` + `.map`. Conviene `FlatList` con `getItemLayout` en la clasificación y el historial. Pendiente.
- **1,9 MB de imágenes en base64 dentro del bundle JS** (`imageData.generated.ts`). Se puso para resolver que no aparecían en el iPhone, pero alarga el arranque y ocupa memoria de Hermes. La alternativa es `expo-image` con `require()` y `cachePolicy="memory-disk"`. Requiere una dependencia nativa y QA en dispositivo, así que no se cambió.
- **Fotos de perfil:** RN `Image`, sin caché de disco controlada. Con `expo-image` (mismo paso de arriba) se arregla.
- **Error boundary:** existe en la raíz. Falta reportar a PostHog (`captureException`) y un handler global.
- **Fugas:** no se encontraron listeners sin `remove()` ni temporizadores sin limpiar. Solo el intervalo de Amigos, ya corregido.

---

## C. Consumo de datos

### Medido o calculado

| Ítem | Antes | Después |
|---|---|---|
| Banco de palabras, inglés (`words.select('*')`) | 2,26 MB de JSON [M], aprox. 0,3–0,5 MB comprimido [E: gzip de JSON repetitivo 15–20 %] **después de cada lección, cofre y misión** | Una vez por sesión de app (`staleTime` 30 min) |
| Latido de presencia | 360 por hora × unos 1,5 KB [E] = **unos 540 KB por hora** | 120 por hora = **unos 180 KB por hora** |
| Amigos en segundo plano | 120 recargas por hora sin mirarla | 0 |
| Partida Ranked, protocolo v2 (20 s, unas 16 respuestas) | 11,4 KB de bajada + 1,7 KB de subida por jugador [M, prueba de carga] | igual (ya era eficiente) |
| Partida Ranked de 60 s | unos 35–40 KB por jugador [E: ×3 de lo medido] | igual |

### Presupuesto por acción [E]

Estimación sobre lo leído en el código. Falta medirlo en un dispositivo.

| Acción | API | Imágenes | Tiempo real | Total estimado |
|---|---|---|---|---|
| Abrir la app en frío | 0,5–0,8 MB (banco + palabras + currículo + perfil) | 0, todas en el bundle | — | **0,5–0,8 MB** |
| Iniciar sesión | < 10 KB | — | — | < 0,01 MB |
| Abrir el inicio (en caliente) | 20–40 KB (5 RPC + perfil) | — | — | 0,03 MB |
| Abrir un curso | 30–80 KB (currículo, si no estaba en caché) | — | — | 0,05 MB |
| Completar una lección | 20–60 KB (contenido + envío + refresco). **Antes: +0,3–0,5 MB por el banco** | audio TTS: unos 10–30 KB por frase nueva, después en caché | — | **0,05 MB** (antes 0,4–0,6) |
| Sesión de repaso | 30–80 KB | TTS en caché | — | 0,05–0,1 MB |
| Buscar partida | < 5 KB (`queue:status` 1/s) | — | — | < 0,01 MB |
| Partida completa de 60 s | — | — | 35–40 KB | **0,04 MB** |
| Clasificación | 15–30 KB (100 filas) | avatares remotos: 0–500 KB la primera vez | — | 0,02–0,5 MB |
| Abrir un perfil | 5–15 KB | foto: 20–60 KB la primera vez | — | 0,02–0,08 MB |
| Amigos | 5–20 KB | fotos | — | 0,02–0,1 MB |

**Por usuario y día [E]** (5 lecciones, 1 repaso, 3 partidas, 20 min con la app abierta, clasificación una vez):
**antes, unos 3–4 MB; después, unos 1–1,3 MB.** La mitad de lo que queda es el arranque en frío. El
siguiente salto es persistir en disco el banco y el currículo (`PersistQueryClientProvider`), que
bajaría el arranque a unos 50 KB.

### Cómo medirlo de verdad

En un dispositivo, abrir la app con Proxyman o Charles (iOS) o el Network Inspector de Android Studio.
Hacer cada acción de la tabla por separado, anotar los bytes totales y separarlos por host:
`*.supabase.co/rest` (API), `/storage` (imágenes y TTS) y el host del servidor de partidas (tiempo real).

---

## D. Implementaciones

| Cambio | Archivos |
|---|---|
| Migración de zona horaria + rollback + prueba | `supabase/migrations/20270114120000_perf_safe_time_zone.sql`, `supabase/rollback/…down.sql`, `supabase/tests/safeTimeZone.test.mjs` |
| No volver a bajar contenido estático tras progresar | `src/features/learning/invalidate.ts` (nuevo), `learning/hooks.ts`, `missions/api.ts`, `polys/api.ts`, `welcomeRewards/api.ts`. Cambiar de curso o de idioma sigue invalidando todo |
| Widgets: no bajar datos donde no hay widgets (web, Expo Go) | `src/features/widgets/useWidgetSync.ts` |
| Bandeja persistente de lecciones + reenvío | `src/features/learning/lessonOutbox.ts`, `useLessonOutboxReplay.ts` (nuevos), `learning/hooks.ts`, `src/app/(tabs)/_layout.tsx` |
| Timeout de red, reintentos con jitter, sin reintentar errores permanentes | `src/lib/network.ts` (nuevo), `src/lib/supabase.ts`, `src/lib/queryClient.ts` |
| Latido de presencia de 10 s → 30 s | `shared/friendChallenges.ts` |
| Amigos: recarga solo con la pestaña a la vista | `src/app/(tabs)/friends.tsx` |
| Ranked: resultado recuperable al reconectar | `shared/protocol.ts`, `server/src/server.ts`, `src/features/battle/useBattleSession.ts` |
| Ranked: liquidación resistente | `server/src/settlement.ts`, `server/src/supabaseStore.ts` |
| Ranked: drenaje en deploys | `server/src/server.ts`, `server/src/index.ts` |
| Prueba de carga del servidor de partidas | `server/loadtest/{server,run}.ts`, script `npm --prefix server run loadtest -- <N>` |

### Pruebas ejecutadas [M]

- `tsc --noEmit` (app y scripts) y `expo lint`: sin errores. `server`: `tsc` sin errores.
- **jest:** 171 suites, **7.805/7.805**. Incluye las nuevas: `network.test.ts` (7) y `lessonOutbox.test.ts` (9).
- **Servidor:** **181/181**. Incluye las nuevas: 4 de liquidación, recuperación del resultado y drenaje.
- **Base (PGlite):** `safeTimeZone` 4/4. `missions`, `polys`, `review`, `friends` y `srs2` pasan. `energy` falla 6/6 **también sin la migración nueva**: su fixture choca con el curso pt A2 publicado (`curriculum_units_course_code_level_position_key`). Es un fallo previo, a arreglar aparte.

---

## E. Capacidad

### Servidor de partidas: medido en local [M]

Mismo código de producción, base en memoria con 40 ms de latencia por llamada. Partidas de 20 s y
jugadores que responden cada 0,8–1,6 s. Los clientes simulados corren en la misma PC y compiten por la
CPU, así que **los números son una cota conservadora**.

| Concurrentes | Partidas terminadas | Ack p50 / p95 / p99 | Respuestas/s | CPU del servidor (media / máx.) | RAM | Fallas reales |
|---:|---:|---|---:|---|---:|---|
| 100 | 100/100 | 0,8 / 1,5 / 2,1 ms | 70 | 9 % / 45 % | 93 MB | 0 |
| 500 | 500/500 | 0,9 / 2,4 / 5,2 ms | 345 | 20 % / 72 % | 122 MB | 0 |
| 1.000 | 1.000/1.000 | 1,2 / 4,8 / 15 ms | 614 | 27 % / 69 % | 147 MB | 0 |
| 5.000 | 5.000/5.000 | 4,2 / 45 / 91 ms | 2.520 | 78 % / 134 % | 406 MB | 0 |
| 10.000 | **8.646/10.000** | 51 / 652 / **1.008 ms** | 3.480 | **99 %** / 145 % | 673 MB | 13,5 % de conexiones fallidas |

En las cinco corridas aparecen errores `not_in_battle`: respuestas que el simulador manda en el mismo
milisegundo en que vence el reloj. Es un efecto del simulador, no una falla del servidor.

**Punto de degradación: entre 5.000 y 10.000 jugadores simultáneos por proceso.** Node usa un solo
núcleo; pasar de ahí exige varias réplicas con Redis.

### Base de datos: estimado [E], sin prueba de carga

No se generó carga sobre producción. Para medirla hace falta un proyecto de staging, que hoy no existe,
y tu autorización.

- **Hoy:** abrir el inicio cuesta unos 0,77 s de CPU de base. La instancia Micro tiene 2 vCPU compartidas, así que se satura con **unas 2–3 aperturas del inicio por segundo**, o sea unos 150 usuarios abriendo la app en el mismo minuto. **Es el cuello de botella número uno y hay que resolverlo antes del lanzamiento.**
- **Con la migración:** unos 15–45 ms por apertura, del orden de **40–100 por segundo** en Micro. Después del arreglo, lo siguiente que pesa:
  1. `ping_presence`: con 1.000 usuarios en la app, unas 33 por segundo × 10 ms;
  2. las 60 conexiones de la base. PostgREST y Supavisor reutilizan conexiones, así que el límite efectivo es la CPU, no la cantidad de conexiones;
  3. el envío de lecciones (`learning_submit_graded`, de 230 a 730 ms de media [M], **a analizar aparte**).
- **Picos de notificaciones:** los push salen desde la función `notify-battle-invite`, una por invitación. No hay envíos masivos que puedan agotar las conexiones.

---

## Costos [E]

Los precios son los publicados por Supabase y Railway que conozco a la fecha. **Verificalos en
supabase.com/pricing y railway.com/pricing antes de decidir.** Supuestos: 1,2 MB de API por usuario
y día después de los arreglos, 30 días por mes y 1 réplica del servidor de partidas.

| DAU | Egress por mes | Instancia de base necesaria [E] | Supabase por mes [E] | Railway por mes [E] |
|---:|---:|---|---|---|
| 1.000 | unos 36 GB (incluidos 250 GB) | Micro, con la migración | US$25 (Pro; el crédito de cómputo cubre Micro) | US$5–10 |
| 10.000 | unos 360 GB (+110 GB) | Small o Medium | US$25 + cómputo (unos US$15–60) + egress extra (unos US$10) = **unos US$50–95** | US$10–20 |
| 50.000 | unos 1,8 TB | Large | unos US$25 + 110 + 140 = **unos US$275** | US$20–40 (1 réplica todavía alcanza si el pico simultáneo es menor a 5.000) |
| 100.000 | unos 3,6 TB | XL + optimizaciones pendientes | unos US$25 + 210 + 300 = **unos US$535** | US$40–80 + Redis si el pico pasa los 5.000 simultáneos |

**Lo que más baja el costo:** persistir el contenido en el dispositivo (reduce el egress a la mitad).
Después, sacar el latido de presencia y usar `expo-image` con caché de disco para los avatares.

---

## F. Plan de trabajo

**Crítico (antes del lanzamiento)**
1. **Aplicar la migración `20270114120000_perf_safe_time_zone`.** Requiere tu autorización y un backup verificable primero; la memoria del proyecto registra que el backup **no está verificado**. Después, confirmar con `EXPLAIN ANALYZE` de las 5 RPC.
2. **Desplegar el servidor de partidas** con drenaje y recuperación del resultado. En Railway, configurar el tiempo de drenaje en **≥130 s** (el servidor drena hasta 120 s; variable `BATTLE_DRAIN_MAX_MS`). **Confirmar en la documentación de Railway** el nombre exacto de ese ajuste: no lo verifiqué. Mantener **1 réplica**.
3. **Build de la app** con los cambios del cliente, y QA en iPhone: terminar una lección en modo avión, cerrar la app y volver con red.

**Importante**
4. Persistir en disco las consultas de contenido (currículo, banco, lecciones).
5. NetInfo/`expo-network` en `onlineManager` de React Query, para pausar sin red en vez de fallar.
6. Analizar `learning_submit_graded` (de 230 a 730 ms).
7. Arreglar el fixture de `energy.test.mjs`.

**Mejoras secundarias**
8. `FlatList` en la clasificación y el historial.
9. `expo-image` en lugar de base64 en el bundle.
10. Las optimizaciones pendientes del servidor (sección B).
11. `captureException` de PostHog en el error boundary.
12. Que `get_leaderboard` devuelva el marco.
13. La RPC de perfil completo.
14. Recortar columnas de `words` (requiere cambiar el tipo `WordRow`).
