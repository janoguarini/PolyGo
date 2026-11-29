# Alerta de racha en la pantalla de bloqueo (iOS)

**Estado (2026-11-29):** parte A (app) hecha en local, sin commit y sin build. Parte B (servidor, push)
preparada a medias: migración en `supabase/pending/`, envío por APNs sin hacer. Nada en producción.

Independiente del widget «Racha» de la pantalla de inicio (no se tocó) y de la lógica de rachas: todo
sale del resumen del servidor (`get_learning_summary`) que ya usa la app.

## Dos piezas

| | Widget de bloqueo «Salva tu racha» | Live Activity «Salva tu racha» |
|---|---|---|
| Qué es | Widget WidgetKit (`accessoryRectangular`, `accessoryInline`) | Banner de ActivityKit (como el de Duolingo) + Dynamic Island |
| Color | **Monocromo**: iOS dibuja los widgets de bloqueo en modo *vibrant* (desatura todo) | **A color**: las 3 ilustraciones del zorro |
| Cómo aparece | El usuario lo agrega una vez (ver abajo) | La app la arranca; con la app cerrada, el servidor por push (parte B) |
| Cuándo alerta | Siempre presente; alerta en las últimas 2 h si el día sigue pendiente | Sólo en las últimas 2 h, con el día pendiente |
| Archivos | `src/widgets/PolygoStreakAlert.ios.tsx` | `src/widgets/StreakAlertActivity.ios.tsx` |

Lógica pura: `src/features/widgets/streakAlert.ts` (tests: `__tests__/streakAlert.test.ts`).
Sincronización: `streakAlertSync.ts` + `useStreakAlertSync.ts` (montado en `src/app/(tabs)/_layout.tsx`).
Textos (5 idiomas): `streakAlertStrings.ts`. Imágenes: `assets/widgets/lock/fox-{a,b,c}.png`, generadas
con `scripts/build-lock-widget-images.mjs` (esquinas transparentes, 1086 × 362).

## Reglas

- **Alerta:** faltan 2 h o menos para la medianoche local (zona del teléfono, la misma del resumen),
  el día está pendiente (`active_today = false`) y hay racha (`streak_days > 0`). Sin racha no hay nada
  que salvar: queda discreto («Empieza tu racha hoy»).
- **Cronómetro:** `Text timerInterval` de SwiftUI, de las 22 h a la medianoche real. Lo avanza el
  sistema cada segundo **sin recargar el widget** (no consume el presupuesto de WidgetKit).
- **Al completar la lección:** la app invalida el resumen; con `active_today = true` el widget vuelve a
  discreto («Hoy ya sumaste ✓») y la Live Activity se cierra al instante.
- **Rotación:** ilustración A → B → C → A por día local (`foxOfDay`), estable todo el día aunque se
  recargue. El mensaje también rota por día (`messageOfDay`, desfasado de la imagen).
- **Sin abrir la app:** el widget recibe una línea de tiempo de 3 días (ahora, 22 h, medianoche, 22 h
  del día siguiente…) con lo que respondería el servidor sin actividad nueva, como el widget de inicio.

## Cómo se agrega

- **Widget:** mantener presionada la pantalla de bloqueo → *Personalizar* → *Pantalla de bloqueo* →
  tocar la zona de widgets → *PolyGo* → *Salva tu racha*. La app no puede agregarlo sola (iOS no lo
  permite).
- **Live Activity:** no se agrega: aparece sola. El usuario puede desactivarla en Ajustes → PolyGo →
  Actividades en vivo.

## Límites de iOS

- Widgets: iOS decide cuándo recarga (presupuesto diario, típicamente decenas de recargas). Por eso
  todo va en la línea de tiempo programada y el contador es el temporizador nativo.
- Widgets de bloqueo: monocromos (vibrant). No hay forma de mostrarlos a color.
- Live Activities: sólo se pueden arrancar con la app en primer plano, salvo por push-to-start (iOS
  17.2+). Duran como máximo 8 h activas; quedan *stale* a la medianoche (`staleDate`) y muestran
  «¡Mañana hay revancha!» hasta que la app o el servidor las cierren.
- Si el usuario las desactivó en Ajustes, `start` falla en silencio y queda sólo el widget.

## Parte B — servidor (pendiente)

1. Migración `supabase/pending/20270120120000_live_activity_tokens.sql` (sin aplicar): tabla de tokens
   push-to-start y `register_live_activity_token()`. La app ya registra el token.
2. Falta: función programada (cada 15 min) que, para cada token cuya zona esté entre las 22:00 y 22:14,
   pregunte el resumen del usuario y, si el día sigue pendiente con racha, mande un push APNs
   `liveactivity` con `"event": "start"`, `"attributes-type": "LiveActivityAttributes"`,
   `"attributes": {"url": "polygo://"}` y `"content-state": {"name": "StreakAlert", "props": "<JSON>"}`
   (el formato de expo-widgets). Y a la medianoche, `"event": "end"`.
3. Requiere: clave APNs (.p8, Key ID, Team ID) como secretos de la función, y autorización para
   aplicar la migración y desplegar.

## Build

Requiere **build nueva de iOS**: el widget nuevo es una configuración de la extensión y la Live
Activity agrega la marca de push en Info.plist. No sale por actualización OTA. Android no cambia
(`"android": null`).
