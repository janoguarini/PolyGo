# Alerta de racha en la pantalla de bloqueo (iOS)

**Estado (2026-12-31):** la app (parte A) y el servidor que la arranca con la app cerrada (parte B) están en el
repositorio. La migración de la parte B está aplicada en producción (2027-01-01), con el interruptor en `on`. Falta verla llegar a un iPhone real.

Independiente del widget «Racha» de la pantalla de inicio (no se tocó) y de la lógica de rachas: todo
sale del resumen del servidor (`get_learning_summary`) que ya usa la app.

## Dos piezas

|               | Widget de bloqueo «Salva tu racha»                                                 | Live Activity «Salva tu racha»                                        |
| ------------- | ---------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Qué es        | Widget WidgetKit (`accessoryRectangular`, `accessoryInline`)                       | Banner de ActivityKit (como el de Duolingo) + Dynamic Island          |
| Color         | **Monocromo**: iOS dibuja los widgets de bloqueo en modo _vibrant_ (desatura todo) | **A color**: las 4 ilustraciones del zorro triste                     |
| Cómo aparece  | El usuario lo agrega una vez (ver abajo)                                           | La app la arranca; con la app cerrada, el servidor por push (parte B) |
| Cuándo alerta | Siempre presente; alerta en las últimas 2 h si el día sigue pendiente              | Sólo en las últimas 2 h, con el día pendiente                         |
| Archivos      | `src/widgets/PolygoStreakAlert.ios.tsx`                                            | `src/widgets/StreakAlertActivity.ios.tsx`                             |

Reglas, textos (5 idiomas) y contenido, compartidos con el servidor: `shared/streakAlert.ts`.
Línea de tiempo y plan de la app: `src/features/widgets/streakAlert.ts` (tests: `__tests__/streakAlert.test.ts`).
Sincronización: `streakAlertSync.ts` + `useStreakAlertSync.ts` (montado en `src/app/(tabs)/_layout.tsx`).
El teléfono en el servidor: `streakAlertDevice.ts`. Imágenes: `assets/widgets/lock/sad-{hourglass,please,panic,raincloud}.png`
(1086 × 362, a sangre: iOS redondea el banner).

## Reglas

- **Alerta:** desde las 22:00 locales hasta la medianoche, si la racha **se corta de verdad** esa noche: hay
  racha (`streak_days > 0`), falta la lección (`active_today = false`) y ningún protector cubre el día
  (`freeze_pending + 1 > streak_freezes`). Es `atRisk`; en la base, `streak_alerts_due`. Sin racha queda
  discreto («Empieza tu racha hoy»).
- **Cronómetro:** `Text timerInterval` de SwiftUI, de las 22 h a la medianoche real. Lo avanza el
  sistema cada segundo **sin recargar el widget** (no consume el presupuesto de WidgetKit).
- **Al completar la lección:** la app invalida el resumen; con `active_today = true` el widget vuelve a
  discreto («Hoy ya sumaste ✓») y la Live Activity se cierra al instante.
- **Rotación:** una ilustración por día local, en orden (`foxOfDay`), estable todo el día aunque se
  recargue. El mensaje también rota por día (`messageOfDay`, desfasado de la imagen).
- **Sin abrir la app:** el widget recibe una línea de tiempo de 3 días (ahora, 22 h, medianoche, 22 h
  del día siguiente…) con lo que respondería el servidor sin actividad nueva, como el widget de inicio.

## Cómo se agrega

- **Widget:** mantener presionada la pantalla de bloqueo → _Personalizar_ → _Pantalla de bloqueo_ →
  tocar la zona de widgets → _PolyGo_ → _Salva tu racha_. La app no puede agregarlo sola (iOS no lo
  permite).
- **Live Activity:** no se agrega: aparece sola. El usuario puede desactivarla en Ajustes → PolyGo →
  Actividades en vivo.

## Límites de iOS

- Widgets: iOS decide cuándo recarga (presupuesto diario, típicamente decenas de recargas). Por eso
  todo va en la línea de tiempo programada y el contador es el temporizador nativo.
- Widgets de bloqueo: monocromos (vibrant). No hay forma de mostrarlos a color.
- Live Activities: sólo se pueden arrancar con la app en primer plano, salvo por push-to-start (iOS
  17.2+). Duran como máximo 8 h activas; quedan _stale_ a la medianoche (`staleDate`) y muestran
  «¡Mañana hay revancha!» hasta que la app o el servidor las cierren.
- Si el usuario las desactivó en Ajustes, `start` falla en silencio y queda sólo el widget.

## Parte B — el servidor

La Live Activity también sale con la app cerrada (iOS 17.2+). Migración
`supabase/pending/20270510120000_streak_lock_alert.sql`, envío en `shared/streakAlertPush.ts` y
`shared/apns.ts`, dentro de `push-worker` (docs/PUSH.md).

**A quién.** Entre las 22:00 y las 22:45 del reloj del teléfono, con la regla de arriba. La racha sale de
`streak_state()`, la misma función que usa `get_learning_summary`. Respeta los recordatorios de PolyGo, no el
permiso de notificaciones: iOS maneja las Actividades en vivo aparte, y si están apagadas no entrega token.

**Una por teléfono y por noche.** La clave de `streak_alert_nights` es (teléfono, noche). La toma quien la vaya a
mostrar: el servidor (`push_claim_streak_alerts`) o la app (`claim_streak_alert`). Si Apple no contesta a
tiempo no se repite, porque pudo haber llegado.

**Registro.** `register_streak_alert_device`: token push-to-start, zona horaria, entorno de Apple y las URIs de
las 4 imágenes. Responde si el aviso está prendido para esa cuenta: con eso la app sabe si le toca
el aviso de último momento. Al apagar los recordatorios o cerrar sesión, `forget_streak_alert_device`.

**Token de cierre.** Con una actividad en curso la app guarda su token (`save_streak_alert_activity`). Va sin
sesión, con el identificador del teléfono, porque iOS puede despertar la app con el iPhone bloqueado y ahí el
llavero no se lee.

**Cuándo se cierra.** Lección en ese iPhone: al instante. En otro dispositivo o a la medianoche: en la vuelta
siguiente del servidor, si tiene el token de cierre. Sin él, `stale-date` la pasa a «¡Mañana hay revancha!» y
se saca al abrir la app.

**El envío.** Directo a Apple, porque Expo no cubre Live Activities. Sin `sound`; vence un minuto antes de la
medianoche. El contenido es el de expo-widgets:

```json
{
  "aps": {
    "timestamp": 1811898060,
    "event": "start",
    "content-state": { "name": "StreakAlert", "props": "<JSON de StreakAlertActivityProps>" },
    "attributes-type": "LiveActivityAttributes",
    "attributes": { "url": "polygo://" },
    "input-push-token": 1,
    "stale-date": 1811905200,
    "alert": { "title": "¡Tu zorro te necesita!", "body": "12 días" }
  }
}
```

| Apple contesta             | Qué se hace                                                                    |
| -------------------------- | ------------------------------------------------------------------------------ |
| 200                        | Contado como `delivered` en `push_sends` (`streak_alert` o `streak_alert_end`) |
| 410, `BadDeviceToken`      | Se borra el teléfono; se vuelve a registrar al abrir la app                    |
| Sin red, 429, 5xx          | Se reintenta en la vuelta siguiente, hasta las 22:45                           |
| Clave, topic o entorno mal | A `push_problems` (🚨 en Salud técnica), sin reintentar                        |

**Secretos de la función:** `APNS_KEY` (el archivo .p8), `APNS_KEY_ID` y `APNS_TEAM_ID`. Si falta alguno no se
manda nada y queda anotado `ApnsNotConfigured`.

**Interruptor:** `streak_lock_alert` en `feature_switches` (`off`, `testers` u `on`). En `off` no se consulta ni
se manda nada.

**Pruebas:** `supabase/tests/streakLockAlert.test.mjs`, `shared/__tests__/apns.test.ts` y
`src/features/widgets/__tests__/streakAlertSync.test.ts`.

**Para salir a producción**, en orden: esta migración, los tres secretos, desplegar `push-worker`, la tarea
programada (`20270430120100_push_schedule.sql`), `testers` y `on`. Vuelta atrás: el interruptor en `off`; después,
`supabase/rollback/20270510120000_streak_lock_alert.down.sql`.

## Build

La primera vez requirió una build nueva de iOS (extensión de widgets y permiso de Actividades en vivo). La
parte B es sólo JavaScript y servidor. Android no cambia (`"android": null`).
