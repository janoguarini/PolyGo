# Avisos (push) personalizados

Dos avisos por día como máximo, programados en el teléfono (notificaciones locales, sin servidor).
Se recalculan cada vez que el usuario abre la app o termina una lección, un repaso o una partida.

| Aviso                     | Cuándo                                                                                                                                                                  | Qué dice                      |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| **Elegido** (`daily`)     | A la hora que elige el usuario (20:00 por defecto, activado de fábrica)                                                                                                 | Genérico, rotando             |
| **Inteligente** (`smart`) | 10 min antes de su **horario de oro** (la hora en que más practicó los últimos 21 días; sin datos, lejos del elegido). Entre 9 y 21 h, nunca a menos de 2 h del elegido | El mensaje más fuerte del día |
| **Racha** (`streak`)      | 21:00, sólo si ese día ningún aviso cae a la noche                                                                                                                      | Racha por perderse            |

Nunca llegan si ese día ya practicó. Máximo 2 por día (el de racha desplaza al inteligente si serían 3).
El permiso se ofrece después de la primera lección, repaso o partida, con una pantalla propia
(`PushOfferPrompt`); sólo «Sí» abre el permiso del sistema. «Ahora no» no lo gasta: se ofrece una vez
más, a los 3 días o más y tras otra práctica. Se desactivan en Ajustes.

Todos los pedidos de permiso (esa ventana, la pantalla de racha, su botón, la tarjeta de Amigos y los de la
prueba `permiso-al-registro`) preguntan a **una sola función**, `decidePushAsk` en
`src/features/push/ask.ts`: manda lo que diga el teléfono, nunca dos pedidos el mismo día y ninguno el día
que compartió un logro. El historial vive en un archivo de la instalación (`push/history.ts`), no en el
llavero: al reinstalar en iPhone se vuelve a poder ofrecer.

Código: `src/features/reminders/` (`smart.ts` lógica pura, `schedule.ts` el plan, `notifications.ts`
la programación, `smartContext.ts` los datos del usuario, `practiceLog.ts` el horario de oro).

## Tipos del aviso inteligente

(El aviso de repaso «se te están por olvidar» se sacó el 2026-11-26: no convencía.)

| Tipo         | Cuándo aplica                                                                                       | Abre     |
| ------------ | --------------------------------------------------------------------------------------------------- | -------- |
| `coach_item` | Hoy, la frase que ayer costó. Va antes que la racha, que ya tiene su aviso a las 21                 | Coach    |
| `streak`     | Hoy, racha ≥ 2 sin practicar                                                                        | Inicio   |
| `mission`    | Hoy, a 1–2 de completar una misión                                                                  | Misiones |
| `rank`       | Hoy o mañana, a ≤ 30 de ELO del siguiente rango («una victoria y subes» sólo si una pareja alcanza) | Ranked   |
| `chest`      | Hoy, misiones completas y cofre sin abrir                                                           | Misiones |
| `lesson`     | Hay próxima lección                                                                                 | Inicio   |
| `word`       | Hoy, palabra del día                                                                                | Repaso   |
| `comeback`   | Desde el 2.º día sin abrir la app                                                                   | Inicio   |

Cada tipo tiene dos textos (`variant` a/b) que se alternan por día: es la prueba A/B del copy.

## Medición en PostHog

- `push_due_on_reopen` {kind, type, variant} (antes `push_delivered`): avisos cuya hora ya pasó, contados
  **al volver a abrir la app**. Quien no vuelve no aparece: no usarlo para medir entregas ni como inicio
  de un embudo hacia «app abierta» (siempre da inflado).
- `push_prompt_shown` {times, source}, `push_prompt_accepted` {source, hour}, `push_prompt_dismissed`
  {source}: la pantalla propia. `source`: signup, streak_lost, rank_up, prompt o streak.
- `push_opened` {kind, type, variant}: al tocar el aviso. `push_practiced` {kind, type, variant}: practicó
  dentro de la hora de tocarlo.
- `push_permission` {result, source, hour}: respuesta al pedido de permiso.
- `push_opt_in` / `push_opt_out` {source}: el permiso cambió desde la última vez que se abrió la app.

**Tasa de apertura por tipo:** Insight → Trends → serie A `push_opened`, serie B `push_due_on_reopen`,
fórmula `A / B`, desglose por `type` (o por `variant` filtrando un tipo para comparar textos).
Sirve para comparar tipos entre sí, no como tasa real: sólo cuenta a quienes volvieron.

## Cambiar la prioridad sin build (lo que más tracciona, primero)

1. PostHog → Feature flags → New: key **`smart-push-priority`**, liberado al 100 %.
2. Payload (JSON), en orden de prioridad, por ejemplo:
   `["streak", "rank", "mission", "chest", "lesson", "word", "comeback"]`
3. Guardar. Los teléfonos lo leen al abrir la app y lo usan al reprogramar.

Tipos desconocidos se ignoran y los que falten se agregan al final en el orden por defecto; sin el
flag (o con un payload inválido) se usa la prioridad por defecto de la tabla.

## El calendario nuevo (prueba `avisos-nuevos`)

Con el flag en `test`, `src/features/reminders/plan.ts` reemplaza al plan de arriba; en `control` o sin flag
todo sigue igual. Textos en `planStrings.ts` (los 5 idiomas). Hasta 2 por día y, desde el segundo día sin
entrar, uno.

- **Turno del día**, a la hora que eligió; si no eligió, a la que suele practicar (3 días distintos o más);
  si no se sabe, a las 14. Entre las 9 y las 21.
- **Última llamada** a las 21, desde 1 día de racha. Quien eligió las 21 recibe una sola. Si un protector
  cubre el día, lo dice y sale sólo la primera noche.
- Quien se va: días 2 a 7, 10, 14, 21 y 30; después, silencio.
- Un aviso cuenta como ignorado recién una hora después de sonar, si en esa hora no lo tocó ni practicó.
- 5 ignorados seguidos (entrando igual a la app): una semana sin el del turno; la última llamada sigue
  (`pushTrack.ts`).
- **`ultimo-momento`** (sólo dentro de `avisos-nuevos`): en lugar de la de las 21, a las 23:20 en iPhone
  («muere en 40 minutos») o a las 22:50 en Android («a medianoche»: sin permiso de alarmas exactas puede
  llegar tarde). Dos noches ignoradas y vuelve a las 21. A quien tiene «Salva tu racha» del servidor no le toca
  ni cuenta como participante: recibe la de las 21 y el cartel de las 22.

El día del aviso «tu prueba termina» (2 días antes del cobro) es sólo suyo en los dos calendarios, haya sonado
o no. Mientras no se sabe si hay prueba (sin red, la tienda no contesta), el ya programado no se toca:
`useTrialState` separa «no hay» de «no se sabe» y `polygo.trial-push` recuerda la fecha.

## El permiso (prueba `permiso-al-registro`)

Al terminar el registro, «¿A qué hora vas a defender tu racha?» (12, 18 o 21). A quien no aceptó se le ofrece
otra vez al perder la racha y al subir de rango: desde el día siguiente y tres veces en total. La ventana de
siempre queda sólo para cuentas que nunca vieron un pedido. Pantallas en `src/features/push/components/`.

Las tres pruebas se prenden en PostHog recién al cerrar `avisos-en-racha`, `plus-sin-energia` y
`premio-manana`.

## Los que manda el servidor

Desafíos, salas, ventas y solicitudes de amistad salen por **un solo módulo**, `shared/pushSend.ts`
(`npm run functions:build` lo incrusta en cada función).

- **Registro del teléfono:** `src/features/push/registration.ts`, en la raíz de la app: al iniciar sesión, al
  volver, al cambiar el permiso y al cambiar el token. Reintenta a los 5, 30 y 120 s y no repite si nada
  cambió. Guarda también la zona horaria (`register_push_device`).
- **Cada envío** queda en `push_sends`. Un 200 de Expo no prueba que llegó: a los 15 minutos la función
  `push-worker` lee el recibo. `DeviceNotRegistered` da de baja ese teléfono.
- **Credenciales mal** (por ejemplo, falta la clave de Google, FCM V1, en Expo): queda en `push_problems` y se
  ve con 🚨 en Panel → Salud técnica.
- **Solicitud de amistad:** una sola vez por solicitud, respeta `notify_challenges` y los bloqueos, y entre las
  23 y las 8 de quien la recibe espera a las 9. Interruptor `friend_pushes` en `feature_switches`
  (`off`, `testers` u `on`; los probadores son los de `coach_testers`).
- **«Sofi y 2 más te felicitaron»** (`shared/friendCheerPush.ts`): el último de la fila. A las 19 de su zona, sólo
  un día en que ya practicó (ahí los avisos del teléfono no suenan) y sin otro aviso de amigos ese día. Uno cada
  7 días como mucho, por cambiar de rango o por 7, 30, 100 o 365 días de racha; un mes sin él tras dos ignorados.
  Interruptor `friend_cheer_push`. Migración 20270518120000_friend_cheer_push, aplicada en producción (2027-01-01) y prendida para todos.
- **Cada 15 minutos** `push_tick()` (pg_cron) mira si hay algo pendiente; sólo entonces llama a
  `push-worker` (pg_net). La dirección y la clave viven en la tabla `push_worker`, nunca en el repositorio.
- **«Salva tu racha»** en la pantalla de bloqueo del iPhone: `push-worker` la arranca a las 22 y la cierra. Va
  directo a Apple, sin sonido, con el interruptor `streak_lock_alert` (docs/STREAK_LOCK_ALERT.md).
- Los pasos de `push-worker` son independientes: si uno falla, los otros siguen.
