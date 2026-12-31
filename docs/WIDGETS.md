# Widgets nativos

> **Estado: implementado (Fase 5), sin probar todavía en un dispositivo.** Requiere una
> development build (EAS); en Expo Go los widgets no existen y la app funciona igual.

## Tecnología

[`expo-widgets`](https://docs.expo.dev/versions/v58.0.0/sdk/widgets/) (SDK 58) + Expo UI: los widgets se escriben en TypeScript con componentes SwiftUI (`@expo/ui/swift-ui`) en iOS y Jetpack Compose/Glance (`@expo/ui/jetpack-compose`) en Android. El config plugin genera la extensión de WidgetKit, el App Group (`group.com.polygoidioma.app`) y los `AppWidgetProvider` de Android. No hay código Swift ni Kotlin propio.

| Archivo | Qué es |
| --- | --- |
| `src/widgets/PolygoStreak.{ios,android}.tsx` | Layout del widget «Racha» |
| `src/widgets/PolygoWord.{ios,android}.tsx` | Layout del widget «Palabra» |
| `src/widgets/PolygoQuiz.{ios,android}.tsx` | Layout del widget «Pregunta rápida» |
| `src/widgets/*.d.ts` | Tipos de `@/widgets/PolygoWord` (Metro elige el archivo por plataforma) |
| `src/features/widgets/content.ts` | Contenido: orden de palabras, timeline, ronda de preguntas (lógica pura) |
| `src/features/widgets/sync.ts` | Publica el contenido en los widgets; no-op en Expo Go/web |
| `src/features/widgets/useWidgetSync.ts` | Sincroniza al cargar datos, al cambiar y al volver a primer plano |
| `src/features/widgets/streak.ts` | Racha: estado, fondo del día, proyección de medianoche (lógica pura) |
| `src/features/widgets/streakAssets.ts` | iOS: copia los fondos y la llama a la carpeta compartida (una vez por versión) |
| `plugins/withAndroidWidgetArt.js` | Android: zorro, llama y fondos redondeados como recursos nativos |
| `src/features/widgets/useStreakWidgetSync.ts` | Publica la racha con el mismo resumen que la pantalla de inicio |
| `assets/widgets/streak/` | 12 fondos JPEG 940×1041 (6 tristes, 6 felices) + llama PNG. Los 6 primeros salen de `scripts/build-streak-widget-images.ts`; los 6 nuevos vinieron listos y van tal cual |
| `app.json` → plugin `expo-widgets` | Nombres, tamaños, `initialLayout`, `enableAndroid` |

## Widgets

| Widget | iOS | Android | Contenido | Toque |
| --- | --- | --- | --- | --- |
| **Racha** (`PolygoStreak`) | pequeño, grande (fondo a sangre: `contentMarginsDisabled`) | 2×2, redimensionable | Días de racha y llama arriba: llama y número naranjas si hoy ya estudiaste, grises si no sobre una ilustración del zorro: 6 tristes si falta el día, 6 felices si está hecho | Abre la app (`polygo://`) |
| **Palabra** (`PolygoWord`) | pequeño, mediano y **pantalla de bloqueo** (rectangular: etiqueta + palabra + traducción; en línea: «hello · hola») | 3×2 (Android no tiene widgets de pantalla de bloqueo en teléfonos) | Palabra del día → tus palabras para repasar (vencidas y con más errores primero) → palabras nuevas publicadas. Palabra, IPA, traducción y ejemplo | iOS: abre Repaso (`polygo://practice`). Android: sin deep link (expo-widgets no lo expone) |
| **Pregunta rápida** (`PolygoQuiz`) | mediano, grande (botones: iOS 17+) | 4×3 | Ronda de 10 preguntas de 4 opciones (generador de Word Rush) con tus palabras estudiadas o, si tenés menos de 8, el currículo | Responder, ver la corrección, siguiente, resultado y «Otra ronda», **sin abrir la app** |

## Reglas del runtime de widgets

El componente marcado con `'widget'` se convierte en un string (plugin de Babel) y corre aislado en la extensión:

- Sólo componentes y modificadores de Expo UI; en Android, un subconjunto (ver la doc de expo-widgets).
- Nada de hooks, estado, async ni **constantes de módulo**: colores y helpers van dentro de la función.
- Todos los datos llegan como props JSON planas. Los botones devuelven las props nuevas (`onPress` en iOS, `onClick` en Android) y el runtime las guarda y redibuja.

`src/widgets/__tests__/layouts.test.ts` compila los layouts con el mismo plugin, los evalúa con componentes stub y simula toques: falla si un layout depende del módulo o si la ronda no avanza bien.

## Widget «Racha»

- **Fuente de verdad:** el resumen del servidor (`get_learning_summary` con la zona horaria del teléfono), el mismo que la pantalla de inicio. `active_today` decide feliz/triste; `streak_days` es el número. No hay otra lógica de rachas en la app ni en el widget.
- **Fondo del día:** determinista por usuario + fecha local + estado (`streakBackground`). Bloques de 6 días (uno por fondo) con orden mezclado por usuario: no cambia al refrescar, salen los seis y nunca se repite el de ayer.
- **Imágenes en Android:** recursos nativos (`polygo_widget_*`), no archivos copiados. En la versión de tienda, las imágenes de React Native son recursos sin ruta de archivo: copiarlas fallaba y el widget salía sin zorro. El fondo es una forma con esquinas propias (`cornerRadius` no funciona antes de Android 12) y el zorro va entero debajo del número, porque Android no informa el tamaño y recorta al centro. Rotan 4 figuras por estado, una por día (`STREAK_FIGURES` y `streakFigure` en `streak.ts`, misma regla que los fondos de iOS): los dos zorros de siempre y las 6 de `assets/widgets/streak-android`. El nombre viaja en las props (`figure`); si falta, sale el zorro de siempre. Una figura nueva necesita build de Android.
- **Imágenes en iOS:** dentro de la app (sin descargas). El widget sólo lee la carpeta compartida de expo-widgets (`widgetsDirectory`): se copian una vez (`streak-v1-*`); si se cambian las imágenes, subir `STREAK_ASSETS_VERSION`.
- **Cuándo se publica:** sólo si cambia usuario, día, número, estado, protectores o idioma (`streakSyncKey`). Terminar una lección invalida el resumen → feliz. Al volver a primer plano en otro día local, se relee el resumen una vez.
- **Cambio de día sin abrir la app:** iOS recibe una timeline con la medianoche siguiente y dos más, proyectando la respuesta del servidor sin actividad (`nextDayWithoutActivity`: hecho → sigue el número, pendiente; pendiente → se corta salvo que alcancen los protectores). Android recibe la misma agenda en las props y pasa a gris a medianoche con el redibujo cada ~30 min.
- **Cerrar sesión:** 0 días, sin fondo.

## Frecuencia de actualización

- **Dónde se ofrece cada uno** (tarjeta de Repaso, `WidgetsCard`): Racha en la pantalla de inicio (iOS y Android); Palabra en la **pantalla bloqueada en iOS** y en la de inicio en Android. La tarjeta muestra la Racha real (zorro feliz/triste, fuego naranja/gris), la Palabra donde va a estar, un botón con la guía corta por plataforma y, sin Plus, una sola línea que invita a Plus; con Plus, el selector **Variado / Ya estudiadas / Nuevas / Para repasar** (`WidgetContent`: `mixed`/`studied`/`new`/`review`; una preferencia guardada con el valor viejo `mistakes` vuelve a Variado).
- **Aviso en Inicio** (`StreakWidgetPrompt`): una sola vez por usuario y dispositivo, tras la 3.ª lección terminada, nunca sobre el tutorial y 1,5 s después de ver Inicio (si se abre otra pantalla, espera). «¡Protege tus N días de racha!» con el widget real y la guía de 2 pasos. Sin premio: expo-widgets no permite saber si el widget se agregó. Eventos: `widget_prompt_shown`, `widget_prompt_add`, `widget_prompt_dismissed`.
- **Palabra — cada cuánto cambia:** gratis, **una palabra por día** (hoy la palabra del día; se precargan 7 días, cambiando a medianoche). **PolyGo Plus, una por hora** (24 horas precargadas). Sin abrir la app en los dos casos; al abrirla se reprograma.
- **iOS:** la agenda es la timeline del sistema. iOS decide cuándo redibuja (puede demorar unos minutos); la misma timeline mueve la pantalla de bloqueo (sólo iOS).
- **Android:** expo-widgets no tiene timeline. La agenda viaja en las props (`schedule`, `withSchedule`) y `plugins/withWidgetUpdatePeriod.js` pone `updatePeriodMillis` = 30 min (mínimo de Android) en «Palabra» y «Racha»: en cada redibujo el layout muestra la última tarjeta cuyo horario ya llegó. El cambio llega con hasta ~30 min de diferencia. El plugin va ANTES de `expo-widgets` en app.json (los dangerous mods corren al revés); verificado con `expo prebuild`.
- **Pregunta rápida:** la ronda cambia una vez por día o cuando cambian tus palabras estudiadas; abrir la app no pisa una ronda a medias.

## Privacidad y seguridad

- El widget sólo guarda contenido de vocabulario en el App Group / almacenamiento del widget: nada de tokens, emails, rating ni la `service_role` key.
- Al cerrar sesión se reemplaza el contenido por la tarjeta «Abrí Polygo» (no quedan palabras de la cuenta anterior).
- Las respuestas del widget son práctica: no se envían al servidor, no tocan el repaso espaciado ni el ELO.

## Cómo probarlos

1. Una vez: `npx eas-cli@latest login` y `npx eas-cli@latest init` (vincula el proyecto a la cuenta `lichigap` y agrega `extra.eas.projectId` a `app.json`).
2. Android: `npx eas-cli@latest build --profile development --platform android`, instalar el APK desde el link de EAS.
3. iOS (dispositivo): requiere cuenta de Apple Developer paga; registrar el iPhone con `npx eas-cli@latest device:create` y luego `npx eas-cli@latest build --profile development --platform ios`. En simulador (sin cuenta paga, desde una Mac): perfil `development-simulator`.
4. `npx expo start` (modo development build) y abrir la build instalada. Para seguir usando Expo Go: `npx expo start --go`.
5. Abrir Repaso o Aprender con sesión iniciada (sincroniza) y agregar los widgets desde la pantalla de inicio.

## Fuera del MVP

- Live Activities (p. ej. partida ranked en curso).
- Sincronizar las respuestas del widget con el repaso espaciado (hoy son sólo práctica: Android no permite leer el estado del widget desde la app).
- Configuración por widget (App Intents / actividad de configuración). Hoy, con PolyGo Plus, se elige en Repaso qué muestra «Palabra» para todos los widgets del teléfono (ver `docs/PLUS.md`).
