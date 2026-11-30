# Estado de implementación

Última actualización: 2026-10-30 (racha visible y recordatorio diario)

## Fase actual

**Fase 6 — QA y preparación de lanzamiento: lo que se puede hacer desde el repo está hecho.** Borrado de cuenta en la app (Edge Function probada contra Supabase real), pantalla de error global, auditoría de accesibilidad con test de contraste (2 problemas corregidos), permisos mínimos en Android, CI en GitHub Actions, borrador de política de privacidad y [checklist de lanzamiento](LAUNCH_CHECKLIST.md). Lo pendiente necesita tus cuentas, tus dispositivos o decisiones de producto (ver la checklist).

**Fase 5 — Widgets nativos iOS y Android: implementada, sin probar en dispositivo.** Dos widgets con `expo-widgets` (Palabra y Pregunta rápida). Los layouts compilan con el empaquetador real de widgets para ambas plataformas y su lógica está testeada con un runtime simulado; el `prebuild` de Android genera bien los receivers. Falta: `eas init`, una development build y agregarlos en un teléfono. En Expo Go no aparecen (la app funciona igual).

**Fase 4 — Servidor de partidas, matchmaking, Word Rush y liquidación ELO: implementada.** Migración 0005 aplicada y verificada contra la base real (partida revertida). El servidor (`server/`) pasa sus tests con dos clientes Socket.IO reales, pero **todavía no corrió contra Supabase**: falta la secret key en `server/.env` y jugar una partida en dos dispositivos. Sin `EXPO_PUBLIC_BATTLE_SERVER_URL` la app sigue mostrando Ranked deshabilitado.

**Fase 3** — completa y desplegada; falta recorrerla en el teléfono.

**Fase 2** — completa y desplegada; falta recorrerla en el teléfono.

Fase 1 verificada en dispositivo (registro, onboarding, tabs).

## Backend

| Dato              | Valor                                               |
| ----------------- | --------------------------------------------------- |
| Proyecto Supabase | `PolyGo` · ref `wtymosvsymzoosxscnxi` · `us-west-2` |
| URL               | `https://wtymosvsymzoosxscnxi.supabase.co`          |
| Repositorio       | https://github.com/janoguarini/PolyGo               |

## Terminado

### Fase 1

- [x] Expo SDK 58 + TypeScript estricto, Expo Router con rutas protegidas, sistema de diseño, emblemas de rango.
- [x] Auth Supabase (registro sin confirmación de email por decisión de producto), onboarding, tabs, clasificación global, privacidad.
- [x] `shared/ranking.ts` (ELO, rangos, anti-farming). Migraciones 0001 y 0002 aplicadas.
- [x] Verificado en teléfono (Expo Go): registro → onboarding → tabs.

### Fase 2

- [x] `shared/exercises.ts`: 9 tipos de ejercicio y 5 habilidades.
- [x] `shared/answers.ts`: validador determinista (normalización, contracciones, tolerancia controlada a typos).
- [x] `shared/srs.ts` + SQL: repetición espaciada 1/3/7 días, dominio tras 3 repasos espaciados.
- [x] Contenido A1 unidades 1–3: 15 lecciones, 64 palabras con IPA y ejemplos, 119 ejercicios (`content/a1`, borrador sin revisión humana).
- [x] Generador de migración de contenido idempotente (`npm run content:sql`).
- [x] Migración 0003: currículo, sesiones idempotentes, intentos, progreso por lección y palabra, actividad diaria, racha, resumen, palabra del día, RLS.
- [x] Motor de lecciones: reproductor con repaso de errores, feedback con traducción/IPA/ejemplo/pronunciación (voz sintetizada), resultados con reintento de guardado.
- [x] Repaso espaciado de palabras vencidas con ejercicios generados de forma determinista.
- [x] Pantallas: Aprender (mapa de unidades), Lección, Repaso, Repaso (incluye el estado de cada palabra, antes en Vocabulario), Inicio (racha, objetivo diario, lección y palabra del día), Perfil (estadísticas educativas reales).

### Fase 3

- [x] Migración 0004: `battles` y `battle_players` (resultados, sólo backend; rival anonimizado al borrar cuenta), FK `rating_history.battle_id`, catálogo de 16 logros, `user_achievements`, RPCs `get_match_history`, `get_my_achievements`, `get_public_profile`; `submit_learning_session` evalúa logros y los devuelve.
- [x] Backfill de logros para usuarios existentes al aplicar la migración.
- [x] Perfil: botón Editar, gráfico de evolución de ELO (SVG, una serie, tocar para inspeccionar), últimas partidas, resumen de logros.
- [x] Pantallas nuevas: Historial de partidas (paginado), Logros (por categoría, con progreso), Perfil de jugador (desde la clasificación o el historial; respeta privacidad), Editar perfil (vista previa en vivo del encabezado; avatar o foto, marcos y fondos —probarlos y comprarlos ahí mismo—, nombre visible, país y objetivo diario).
- [x] Resultados de lección/repaso muestran los logros recién desbloqueados.
- [x] La visibilidad de perfil ya tiene efecto (`private`/`friends` sólo muestran nombre, avatar y rango).

### Fase 4

- [x] `shared/protocol.ts`: contrato tipado de eventos, constantes de Word Rush y matchmaking, máquina de estados (`canTransition`).
- [x] `shared/wordRush.ts`: generación de preguntas (sin distractores sinónimos), puntuación (100 + bonus ≤ 50, −50, piso 0) y resultado (abandono → puntaje → precisión → empate).
- [x] Migración 0005: `start_battle`, `battle_settlement_context`, `settle_battle` (transaccional, idempotente, control optimista de rating, logros), `cancel_battle`, `cancel_stale_battles`; sólo `service_role`.
- [x] Servidor `server/`: auth por token de Supabase, una conexión por usuario, cola con ventana ±100→±400, motor autoritativo con reloj del servidor, reconexión con 15 s de gracia, abandono, práctica sin ELO, liquidación con reintentos, limpieza de partidas huérfanas, rate limit, `/health`, Dockerfile.
- [x] App: pantalla `battle` (búsqueda, rival encontrado, cuenta atrás, partida con marcador y feedback, resultado con ELO/rango/logros, cancelaciones), cliente Socket.IO con token renovado en cada reconexión, estado en Zustand sobre reducer puro.
- [x] "Buscar partida" y "Practicar sin ELO" se habilitan con `EXPO_PUBLIC_BATTLE_SERVER_URL`; los logros competitivos dejan de decir "Disponible cuando abra Ranked".

### Fase 5

- [x] `expo-widgets` + `@expo/ui` + `expo-dev-client`; plugin en `app.json` (`enableAndroid`, `initialLayout` por plataforma); `eas.json` con perfiles development / development-simulator / preview / production.
- [x] Widget **Palabra**: palabra del día → palabras para repasar → nuevas; IPA, traducción y ejemplo; timeline horario de 12 h en iOS, snapshot en Android; deep link a Repaso en iOS.
- [x] Widget **Pregunta rápida**: ronda de 10 preguntas (generador de Word Rush) jugable desde la pantalla de inicio sin abrir la app; no pisa una ronda a medias; práctica sin efecto en SRS ni ELO.
- [x] Sincronización al cargar datos, al cambiar y al volver a primer plano; no-op en Expo Go/web; los widgets se vacían al cerrar sesión.
- [x] Repaso explica cómo agregar los widgets (o que hace falta una build si se usa Expo Go).

### Fase 6

- [x] Borrado de cuenta (App Store 5.1.1(v) y Google Play): Edge Function `delete-account` (valida el token, exige confirmación explícita, borra con la clave secreta) + pantalla con confirmación por nombre de usuario. E2E contra Supabase real: 401 sin token o con token inválido, 400 sin confirmación, 200 al borrar, 401 al reintentar; ningún dato residual.
- [x] `ErrorBoundary` global de Expo Router.
- [x] Accesibilidad: auditoría de todos los `Pressable` (rol, etiqueta, zona táctil), test de contraste WCAG AA de todos los tokens de texto; corregidos placeholders (2,1:1 → 3,5:1) y feedback de respuestas en batalla (2,5:1 → 5,5:1).
- [x] Producción: `usesNonExemptEncryption: false`; permisos Android reducidos a `INTERNET` y `VIBRATE` (verificado en el manifest generado).
- [x] Enlace opcional a la política de privacidad (`EXPO_PUBLIC_PRIVACY_POLICY_URL`) y borrador en PRIVACY_POLICY.md.
- [x] CI en GitHub Actions (`npm run check` en cada push y PR).
- [x] Advisors de Supabase y `npm audit` revisados (detalle en LAUNCH_CHECKLIST.md).
- [x] `react-native` 0.88.1 (expo-doctor 20/20).
- [x] Contenido A1 unidades 4–12 (45 lecciones, 180 palabras, 338 ejercicios) aplicado en Supabase; checksum md5 de palabras, lecciones, ejercicios y vínculos idéntico al local. Validación nueva contra traducciones ambiguas (corrigió _not_, _don't_, _doesn't_, _at_ y reemplazó _café_ por _museum_).

### Varios idiomas: etapa 1 y unidad piloto (2026-11-02)

- [x] Estándar de contenido (docs/CONTENT_STANDARD.md): `content/<idioma>/<nivel>/`, unidad con objetivo, gramática y revisión; lección con introducción y cierre. Inglés movido a `content/en/` con los mismos ids (checksum de lo existente idéntico).
- [x] Migración `20261102120000_multilanguage_content` (aditiva): `zh`, `languages.content_status` / `ranked_available`, columnas de unidad, lección y `words.romanization`, `content_testers`, `set_target_language`, `is_content_tester`.
- [x] Unidad piloto A1 U1 en italiano, portugués (Brasil) y chino; inglés U1 con introducciones, cierres y 7 ejercicios de producción agregados al final (`consolidate: false`). Migraciones `20261102120100…400_content_*_a1_unit_01`. **Borrador sin revisión nativa.**
- [x] App: cambio de idioma en Perfil (beta sólo para testers), introducción y «Qué aprendiste» en la lección, pinyin encima de los caracteres (botón «pīn»), voz por idioma, repaso y palabra del día por idioma, «Más unidades en camino», Ranked deshabilitado en idiomas sin banco de palabras. Francés fuera del selector; español «Próximamente».
- [ ] Aplicar las migraciones en Supabase (SQL editor) y probar en dispositivo.
- [x] Bloque 1 de A1 (2026-11-02): unidades 2–4 en italiano, portugués y chino (ser / nacionalidad, números y edad, familia) y estándar nuevo en inglés U2–4 (26 ejercicios agregados al final, nada cargado cambia). Migraciones `20261102130100…111`. **Borrador sin revisión nativa.**
- [x] Bloque 2 de A1 (2026-11-03): unidades 5–7 en italiano, portugués y chino (objetos y colores / clasificadores, la casa y dónde está algo, bar y comida). Migraciones `20261103120100…108`. **Borrador sin revisión nativa.**
- [x] Bloque 3 de A1 (2026-11-03): unidades 8–10 en italiano, portugués y chino (rutina con presente regular / tiempo antes del verbo, horas y días, la ciudad y direcciones / 去 y transporte). Migraciones `20261103130200…208`. **Borrador sin revisión nativa.**
- [x] Bloque 4 de A1 (2026-11-03): unidades 11–12 en italiano, portugués y chino (gustos con mi piace / gostar de / 喜欢, poder y querer / 会 y 能, 很 + adjetivo; preguntas y precios con quanto costa / quanto custa / 多少钱, 太…了, 怎么样, 呢). **A1 completo (12 unidades) en los tres idiomas.** Migraciones `20261103234000…005`. **Borrador sin revisión nativa.**
- [ ] Revisión nativa de las unidades 1–12 de cada idioma (el usuario decidió avanzar con los bloques 2 a 4 antes de revisar). Con A1 revisado se puede habilitar Ranked en ese idioma.
- [x] Ranked en todos los idiomas (2026-11-04): italiano, portugués y chino con Ranked (bots, partidas entre personas y desafíos usan las palabras de cada idioma). Clasificación con pestaña por idioma; la global es la suma del ELO de los idiomas en los que cada jugador está posicionado (`get_my_leaderboard_entry`). En chino no hay preguntas para escribir y la batalla muestra pinyin. Migración `20261104004214_ranked_all_languages`. El servidor de partidas en Railway todavía no lo contempla.
- [x] Italiano, portugués y chino disponibles para todos (2026-11-04, sin revisión nativa todavía): se eligen al registrarse (sólo A1, `LanguageConfig.levels`) y desde el perfil; `complete_onboarding` crea el rating del idioma elegido. Migración `20261104005655_languages_available`.

### Contenido A2 (2026-10-31)

- [x] 12 unidades A2 (`content/a2`, borrador sin revisión humana): pasado de to be, pasado regular e irregular, viajes, presente continuo, ropa y compras, comparativos, futuro, salud, trabajo, clima y presente perfecto. 60 lecciones escritas + consolidación = 120 lecciones, 241 palabras, 1047 ejercicios. Migraciones `20261031050101…12_content_a2_unit_NN`.
- [x] Pipeline multinivel: `content/index.ts` (`LEVELS`, `CURRICULUM_PATH`), `content:sql --level A2 --unit N`, tests de contenido y de base sobre ambos niveles.
- [x] App: selector A1/A2 en Aprender (arranca en `start_level`), desbloqueo por nivel igual que el servidor, A2 elegible en el onboarding. Contracciones del A2 en `shared/answers.ts`.

### Racha y recordatorio diario (2026-10-30)

- [x] Festejo al terminar la primera sesión del día (racha nueva o +1, semana con los días de la racha) y al cumplir el objetivo diario; aparece entre los resultados y lo que sigue, en lecciones y repasos guardados. Se calcula comparando el resumen de antes y después de la sesión (sin cambios en la base).
- [x] Racha en riesgo: sin banner en Aprender (alcanza con la llama apagada arriba a la derecha); a las 21:00 locales (3 horas antes de medianoche) llega una notificación local "Quedan 3 horas para tu racha" si hay racha y ese día no practicaste. Es independiente del recordatorio diario (sólo necesita permiso de notificaciones) y aclara si un protector la salvaría. Canal Android propio, importancia alta.
- [x] Recordatorio diario con `expo-notifications` (sólo local, `enableRemoteNotifications: false`): interruptor y horario en Perfil, oferta para activarlo desde el festejo. Se programan los próximos 7 días con fecha fija y se reprograman al abrir la app y al terminar cada sesión: si hoy ya practicaste no avisa hoy; el día en que la racha está en juego se omite si caería a las 21:00 o después, para no repetir el aviso de racha. Se cancelan al cerrar sesión. Agrega los permisos Android `POST_NOTIFICATIONS` y `RECEIVE_BOOT_COMPLETED`.
- [ ] Probar en dispositivo (requiere development build nueva por el módulo nativo).

### Generador de consolidación (2026-10-30)

- [x] Sin ejercicios triviales de cognados (hotel, hospital, banana, no, Argentina, México, sofa, bus), consigna de escritura sin texto descriptivo («hacer» en vez de «hacer / auxiliar de preguntas») y formas alternativas en inglés aceptadas (_a lot_/_much_, _store_, _flat_, _movie theater_, _handbag_).
- [x] Nueva migración diferencial (`npm run content:dump` / `content:diff`): 35 ejercicios, 1 palabra y 25 vínculos corregidos con `UPDATE`. Aplicada en Supabase; checksum md5 de palabras, ejercicios y vínculos (1845) idéntico al local.
- [x] Test de base: lo que dejan las migraciones es idéntico a `content/`, vínculos incluidos.

### Logros por estrellas (2026-10-30)

- [x] Métrica `stars_earned` (misma regla que la app; un test compara el SQL con `lessonStars`) y 4 logros nuevos: Toque de oro (25 lecciones doradas), Primeras estrellas (30 ★), Constelación (120 ★), Galaxia (300 ★). Catálogo de 20 logros.
- [x] Estrellas y lecciones doradas en el perfil público (respeta la visibilidad) y ★ en la clasificación de Ranked sólo para perfiles públicos (`get_public_stars`).
- [x] Aplicado en Supabase. El cambio de la restricción de métricas (`DROP CONSTRAINT`) se corrió a mano en el SQL Editor y se registró en el historial de migraciones.

### Logros por niveles, perfil nuevo y avatares (2026-10-30)

- [x] 13 familias de logros con niveles (76 niveles) definidas en `shared/achievements.ts`; la migración del catálogo se genera con `scripts/build-achievements-sql.ts` y un test compara la base con ese archivo. Métricas nuevas: días con objetivo cumplido, repasos, respuestas rápidas (< 2 s). El rango máximo cuenta recién después de la colocación. Se conservaron los ids de los logros existentes.
- [x] Perfil rediseñado (encabezado con avatar y rango, carrera, idiomas, estadísticas por período con `get_competitive_stats`, carrusel de logros) y pantalla de Ajustes (recordatorio, privacidad, mostrar país, cuenta). País (`profiles.region`) editable.
- [x] Avatares: tres zorros (ids heredados `bolt` violeta predeterminado, `crown` amarillo, `flame` rojo) y foto propia en el bucket público `avatars`, un archivo por usuario en su carpeta. Desde 2026-11-30 ya no se suben fotos nuevas (sin galería ni permiso de Fotos): sólo skins; quien ya tenía foto puede volver a ella o quitarla. La foto se ve en perfil, perfil público, clasificación y batallas. Borrar la cuenta borra la foto.
- [x] El `DROP CONSTRAINT` de métricas se corrió a mano en el SQL Editor y no figura en el historial remoto de migraciones (registrarlo a mano fue bloqueado).
- [ ] Probar en dispositivo (requiere development build nueva: image picker y manipulator son módulos nativos). Moderación de fotos: ver LAUNCH_CHECKLIST.md.

### Ranked con bots (2026-10-30)

- [x] Bots identificados con el distintivo BOT cuando no hay rival humano en 10 s; a tu nivel y con habilidad calibrada por simulación; cuentan para el ELO. Servidor (`Battle`, matchmaker, liquidación), migración `bot_battles` (aplicada) y app (rival encontrado, marcador, resultado e historial).
- [x] Servidor probado contra Supabase real (partida completa contra bot con usuario temporal).
- [x] **Ranked sin servidor** (decisión: no pagar hosting): la partida contra el bot corre en el teléfono y Supabase decide bot, guion, resultado y ELO (`start_bot_match` / `finish_bot_match`, migración `local_bot_matches`). Probado E2E contra Supabase real: el puntaje del bot recalculado coincide con el guion y el ELO con `shared/ranking.ts`. La práctica también es local.
- [x] **Ranked entre personas sin servidor (MVP para ~5 testers):** cola y emparejamiento en Supabase, preguntas generadas en la base, puntaje del rival en vivo por Supabase Realtime y liquidación de ambos al terminar (migración `human_matches`). Si en 10 s no hay nadie, bot. Probado E2E con dos usuarios temporales. **Antes del lanzamiento: pasar a `server/` en Railway** (el puntaje hoy lo informa el teléfono).
- [x] **Desafío a un amigo (sin servidor):** Ranked → "Desafiar a un amigo" crea un código de 6 caracteres (y link `polygo://challenge/<código>`) para compartir; el amigo entra con "Tengo un código" o el link y juegan la misma partida en vivo. Amistoso: no mueve ELO, partidas jugadas ni logros (migración `friend_challenges`). Usa Supabase aunque haya servidor de partidas. Probado E2E contra Supabase real.
- [x] **Misiones diarias y protector de racha:** 3 misiones por día (aprender: lecciones o minutos; precisión: aciertos o lección perfecta; ranked: jugar o ganar), elegidas por la base de forma determinista por usuario y fecha y con progreso calculado de lo ya guardado (`get_daily_missions`). Las 3 completas → `claim_mission_reward` da 1 protector (máximo 2). El protector se gasta solo al volver a estudiar si cubre los días faltantes (trigger `apply_streak_freezes`); esos días no suman a la racha pero no la cortan. Pantalla `/missions`, chip ✓ n/3 y ❄ en Inicio. Textos en `shared/missions.ts`. Probado E2E contra Supabase real. Los logros de racha ("En llamas") siguen contando sólo días estudiados.
- [x] **Bloquear usuario (Apple 1.2):** botón en el perfil de otro jugador (con confirmación); la cola ranked no empareja a quienes se bloquearon (en ningún sentido) y el bloqueado no puede entrar a los desafíos de quien lo bloqueó (ve "código no encontrado"); la app lo oculta de la clasificación y de su perfil. Ajustes → Usuarios bloqueados. Desbloquear no borra la fila (`active = false`). Migración `user_blocks`, probado E2E contra Supabase real.

## Pendiente (por fase)

- **Fase 2 (verificación manual):** recorrer una lección y un repaso en el teléfono.
- **Contenido:** revisión editorial humana de las 12 unidades.
- **Fase 3 (verificación manual):** recorrer perfil, editar perfil, logros y perfil de otro jugador en el teléfono.
- **Fase 4 (puesta en marcha):** completar `server/.env` con la secret key, levantar el servidor y jugar una partida ranked y una práctica en dos dispositivos. Después, elegir hosting (Fly.io/Railway/Render) con HTTPS.
- **Fase 5 (verificación manual):** `eas init`, development build Android (y iOS si hay cuenta de Apple Developer), agregar ambos widgets, responder una ronda, verificar el cambio horario en iOS y que se vacían al cerrar sesión.
- **Fase 6 (lo que requiere cuentas, dispositivos o decisiones):** ver [LAUNCH_CHECKLIST.md](LAUNCH_CHECKLIST.md): URL de la política de privacidad, URL web de borrado, cuentas de Apple/Google, builds de producción, prueba manual completa con VoiceOver/TalkBack, revisión editorial del contenido.

## Migraciones

| Migración                                                      | Local (PGlite)                         | Supabase     |
| -------------------------------------------------------------- | -------------------------------------- | ------------ |
| `20261029010416_core_profiles_ratings.sql`                     | ✅                                     | ✅ aplicada  |
| `20261029010511_advisor_fixes.sql`                             | ✅                                     | ✅ aplicada  |
| `20261029021909_curriculum.sql`                                | ✅                                     | ✅ aplicada  |
| `20261029022122_content_a1_unit_01.sql`                        | ✅                                     | ✅ aplicada  |
| `20261029022239_content_a1_unit_02.sql`                        | ✅                                     | ✅ aplicada  |
| `20261029134056_content_a1_unit_03.sql`                        | ✅ (reaplicación idempotente testeada) | ✅ aplicada  |
| `20261029140504_profile_history_achievements.sql`              | ✅                                     | ✅ aplicada  |
| `20261029144242_battle_settlement.sql`                         | ✅                                     | ✅ aplicada  |
| `20261030025417…030645_content_a1_unit_04…12.sql` (9 archivos) | ✅                                     | ✅ aplicadas |
| `20261030030654_content_a1_text_fixes.sql`                     | ✅                                     | ✅ aplicada  |

Al aplicar por MCP, Supabase registra la versión con la hora de aplicación: los archivos locales se renombran para coincidir.
Las migraciones no deben contener sentencias destructivas: el conector las rechaza sin poder pedir confirmación (ver SECURITY.md).

## Verificación en Supabase de la Fase 4 (2026-10-29)

Bloque con dos usuarios temporales que termina en excepción (rollback); conteos finales en 0.

| Prueba                                                 | Resultado                                                                                             |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| `start_battle` + `battle_settlement_context`           | ✅ ratings 1000/1000, 0 partidas, ventana 1                                                           |
| `settle_battle` victoria/derrota en colocación         | ✅ 1000 → 1024 / 976, 1 partida, 1 victoria, racha 1, 2 filas en `rating_history`, estado `completed` |
| Logros devueltos                                       | ✅ `first_win` para el ganador, ninguno para el perdedor                                              |
| Reliquidar                                             | ✅ `duplicate: true`                                                                                  |
| `authenticated` no puede ejecutar las funciones nuevas | ✅                                                                                                    |
| Datos residuales                                       | ✅ ninguno                                                                                            |
| Advisors                                               | ✅ sin avisos nuevos                                                                                  |

## Verificación en Supabase de la Fase 3 (2026-10-29)

Todo dentro de un bloque que termina en excepción (rollback); conteos finales en 0.

| Prueba                                                                       | Resultado                                                                                                            |
| ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| 16 logros cargados; backfill sin logros (el único usuario no tenía progreso) | ✅                                                                                                                   |
| Completar la lección `a1-u01-l01` perfecta como usuario autenticado          | ✅ devuelve `first_lesson` y `perfect_lesson`                                                                        |
| Reenviar la misma sesión                                                     | ✅ `duplicate: true`, `achievements_unlocked: []`                                                                    |
| Partida terminada con rival anonimizado → `get_match_history`                | ✅ resultado, puntajes, rating 1000 → 1024, rival `null`                                                             |
| `get_public_profile` del propio usuario                                      | ✅ 2 logros, 1 lección, racha récord 1                                                                               |
| Datos residuales                                                             | ✅ ninguno                                                                                                           |
| Advisors                                                                     | 2 `SECURITY DEFINER` nuevos intencionales (`get_match_history`, `get_public_profile`); índices sin uso (sin tráfico) |

## Verificación en Supabase de la Fase 2 (2026-10-29)

| Prueba                                                                       | Resultado                                                                                                                               |
| ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Conteos: 3 unidades, 15 lecciones, 64 palabras, 119 ejercicios, 194 vínculos | ✅                                                                                                                                      |
| Checksum md5 de palabras, lecciones, ejercicios y vínculos igual al local    | ✅ los 4 coinciden                                                                                                                      |
| Lección 2 bloqueada antes de completar la 1                                  | ✅ `lesson_locked`                                                                                                                      |
| Completar lección 1 real con todas correctas                                 | ✅ precisión 1.000                                                                                                                      |
| Reenviar la misma sesión                                                     | ✅ `duplicate: true`, sin doble conteo                                                                                                  |
| Lección 2 desbloqueada; 6 palabras en etapa 1; racha 1                       | ✅                                                                                                                                      |
| Repaso guardado con `p_lesson_id` vacío (bug corregido en el cliente)        | ✅                                                                                                                                      |
| Datos de prueba residuales                                                   | ✅ ninguno                                                                                                                              |
| Advisors                                                                     | 2 `SECURITY DEFINER` intencionales; protección de contraseñas filtradas desactivada (decisión pendiente); índices sin uso (sin tráfico) |

## Tests locales (2026-10-29)

| Suite                                                     | Comando                                                            | Resultado                                                                                                                                       |
| --------------------------------------------------------- | ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| TypeScript (app + scripts)                                | `npm run typecheck`                                                | ✅                                                                                                                                              |
| ESLint                                                    | `npm run lint`                                                     | ✅                                                                                                                                              |
| Jest                                                      | `npm test`                                                         | ✅ 321/321 (19 suites: + contraste WCAG y pantalla de borrado de cuenta)                                                                        |
| SQL + RLS (PGlite)                                        | `npm run test:db`                                                  | ✅ 49/49 (+ liquidación, idempotencia, stale rating, anti-farming, abandono, cuenta borrada, cancelación)                                       |
| Servidor de partidas                                      | `npm run test:server`                                              | ✅ typecheck + 33/33 (matchmaking, motor con reloj manual, liquidación con reintentos, integración con 2 clientes Socket.IO reales, rate limit) |
| Bundle Metro Android + iOS                                | `npx expo export -p android -p ios`                                | ✅                                                                                                                                              |
| Layouts de widgets (empaquetador de expo-widgets)         | `node node_modules/expo-widgets/scripts/build-layout-registry.mjs` | ✅ Android e iOS                                                                                                                                |
| `expo prebuild` Android                                   | `npx expo prebuild --no-install --platform android`                | ✅ 2 receivers + `appwidget-provider` (iOS no se puede generar en Windows: lo hace EAS)                                                         |
| CI (GitHub Actions)                                       | `.github/workflows/ci.yml`                                         | corre `npm run check` en cada push y PR                                                                                                         |
| Edge Function `delete-account` (E2E contra Supabase real) | script manual con usuario descartable                              | ✅ 401/401/400/200/401, sin datos residuales                                                                                                    |
| expo-doctor                                               | `npx expo-doctor`                                                  | ✅ 20/20                                                                                                                                        |

No ejecutado todavía: widgets en un dispositivo (requiere development build); lecciones, repasos y pantallas de la Fase 3 en el teléfono; el servidor de partidas contra Supabase real y una partida en dos dispositivos.

## Problemas conocidos

1. Tipos de base de datos generados desde Supabase; regenerarlos tras cada migración.
2. Contenido A1 y A2 sin revisión editorial humana (`review_status = 'draft'`).
3. En lecciones, la corrección la calcula el cliente (feedback inmediato); el servidor valida estructura, desbloqueo e idempotencia, no re-corrige. No afecta al ELO.
4. Mock propio de Reanimated en Jest; bundle IDs provisionales; SMTP por defecto de Supabase.
5. `friends` se trata como privado hasta que existan amigos.
6. El historial pagina por fecha de fin: dos partidas terminadas en el mismo microsegundo podrían saltearse entre páginas (despreciable).
7. Servidor de partidas de una sola instancia: cola y partidas en memoria; un reinicio cancela las partidas en curso (sin ELO).
8. El bonus de velocidad incluye la latencia de red de cada jugador.
9. Widgets: Android no tiene timeline ni deep link en expo-widgets (la palabra cambia al abrir la app); las respuestas del widget no se sincronizan con el repaso espaciado.
10. Con `expo-dev-client` instalado, Expo Go se usa con `npx expo start --go`.

## Próximos pasos exactos

Todo lo que falta está en [LAUNCH_CHECKLIST.md](LAUNCH_CHECKLIST.md). En orden:

1. `npx eas-cli@latest login` + `init` y una development build de Android; seguir el guion de prueba manual (checklist, sección 6), incluidos widgets y eliminar cuenta.
2. Servidor de partidas: `server/.env` con la secret key, levantarlo y jugar en dos dispositivos; después elegir hosting con HTTPS.
3. Publicar la política de privacidad (completar el borrador) y una URL de borrado de cuenta; cargar `EXPO_PUBLIC_PRIVACY_POLICY_URL`.
4. Decisiones: bundle ID definitivo, contraseñas filtradas, SMTP propio, monitoreo de errores.
5. Revisión editorial del contenido A1 y A2, build de producción y envío a TestFlight / prueba interna.

## Amigos (2026-11-01)

- [x] Pestaña **Amigos** en lugar de Vocabulario (el vocabulario pasó a Repaso: estadísticas, palabra del día, tus palabras con «Ver todas» y widgets).
- [x] Buscar jugadores por nombre de usuario (prefijo) o código `PG-XXXXXX`; solicitud → aceptar / rechazar; cancelar y sacar de amigos. Globito con las solicitudes pendientes en la pestaña.
- [x] Lista de amigos ordenada por ELO con racha de estudio; tu código para compartir; atajo a «Desafiar a un amigo».
- [x] Botón de amistad en el perfil de otro jugador; la visibilidad «Sólo amigos» ya se aplica.
- [x] Bloquear termina la amistad y oculta al jugador en la búsqueda. Migración `20261101034944_friends` (sin DELETE: rechazar/sacar cambian el estado).

## Amigos, segunda parte (2026-11-01)

Valores: `shared/friendChallenges.ts` (la base los replica en `friend_weekly_config()`, un test compara).

- [x] Pantalla rediseñada: encabezado con «+ Agregar», tarjeta «Desafiar a un amigo» con los amigos en línea (liga, ELO, Desafiar), actividad reciente, retos de la semana y lista completa con estado y racha.
- [x] **Agregar amigos** (`/add-friends`): búsqueda, solicitudes recibidas y enviadas, tu código, aviso después de cada acción. Rechazo silencioso: quien la mandó la ve pendiente 7 días.
- [x] **En línea**: latido `ping_presence` cada 10 s con la app en primer plano (`usePresence` en el layout de pestañas); en línea = latido en los últimos 2 min. Ajustes → «Mostrar cuando estoy en línea».
- [x] **Invitar a un amistoso**: `invite_friend_to_battle` crea un desafío dirigido (sólo ese amigo lo acepta, reusa la partida amistosa existente). Al amigo le llega con el latido: aviso arriba de las pestañas (Jugar / Ahora no) y «Aceptar» en su lista. Quien invita espera en `/battle`; si el amigo rechaza, lo ve. Un desafío abierto por vez.
- [x] **Actividad reciente** (`get_friend_activity`, 7 días): subidas de rango, 3+ victorias, 20+ palabras repasadas, 3+ lecciones en la semana, logros, hitos de racha y amistades nuevas. Todo derivado de tablas existentes; de un perfil privado sólo rango y amistad.
- [x] **Retos de la semana** (lunes a domingo, UTC): 3 partidas, 20 palabras repasadas, 1 amistoso con un amigo. Progreso real, premio en Polys (`claim_friend_challenge`, motivo `friend_challenge`) y qué amigos ya lo completaron.
- Migraciones: `20261101041401_friend_poly_reason`, `20261101041517_friends_social`, `20261101042815_friends_silent_decline` (aplicadas; checksum de funciones igual al local).
- Pendiente de probar en dos teléfonos: invitación en vivo y presencia. Sin notificaciones push: la invitación sólo llega con la app abierta.

## Push de desafíos (2026-11-01)

- [x] Cuando invitás a un amigo, le llega una notificación ("@vos te desafió ⚔️"); tocarla abre la partida, también con la app cerrada. Con la app abierta no se duplica: aparece el aviso de adentro.
- [x] Envío: Edge Function `notify-battle-invite` (verify_jwt false, valida la sesión) → `claim_battle_invite_push` decide destinatarios (invitación viva de quien llama, una sola vez, respeta Ajustes y bloqueos) → API de push de Expo. Tokens muertos (`DeviceNotRegistered`) se desactivan. Desplegada y probada sin sesión (401).
- [x] Tokens en `push_tokens` (máx. 5 teléfonos por cuenta; se dan de baja al cerrar sesión). Canal Android `friend-challenges` (importancia alta).
- [x] Permiso: tarjeta en Amigos (si tenés amigos) y Ajustes → «Avisarme cuando un amigo me desafía».
- Migración `20261101151020_push_battle_invites` (aplicada).
- Requiere **build nueva** (`enableRemoteNotifications: true` agrega el permiso de APNs) y credenciales FCM V1 en EAS para Android (ver LAUNCH_CHECKLIST). Sin probar en dispositivos.
