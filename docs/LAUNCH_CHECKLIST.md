# Checklist de lanzamiento

Estado al 2026-10-29 (Fase 6). ✅ hecho y verificado · ⬜ pendiente. "Vos" = requiere tu cuenta, tu
dispositivo o una decisión de producto; el resto está en el repo.

## 1. Bloqueantes de tienda

| | Ítem | Quién | Dónde / cómo |
| --- | --- | --- | --- |
| ✅ | Borrado de cuenta dentro de la app (Apple 5.1.1(v), Google Play) | — | Perfil → Ajustes → Eliminar cuenta · Edge Function `delete-account` (borra también la foto de perfil de Storage) |
| ✅ | Fotos de perfil subidas por usuarios (Apple 1.2): reportar fotos | — | Perfil de otro jugador → "Reportar foto" (motivo obligatorio, anónimo, hasta 20 por día). Con 3 reportantes distintos la foto se oculta sola. Revisión manual: ver "Moderación de fotos" abajo |
| ✅ | Apple 1.2 también pide poder bloquear a un usuario abusivo y un contacto publicado | — | Perfil de otro jugador → Bloquear (no se cruzan en ranked, no entra a tus desafíos, no aparece en la clasificación); Ajustes → Usuarios bloqueados para desbloquear. Contacto: polygocontacto@gmail.com (ponerlo también como email de soporte en las fichas) |
| ✅ | URL web para pedir el borrado sin la app (Google Play la exige) | — | https://polygoidiomas.com/borrar-cuenta. Cargarla en Play Console → Seguridad de los datos |
| ✅ | Política de privacidad publicada en una URL | — | https://polygoidiomas.com/privacidad (actualizada 2026-11-26: analítica, publicidad, compras). Ya cargada en `eas.json` como `EXPO_PUBLIC_PRIVACY_POLICY_URL`. Términos: https://polygoidiomas.com/terminos · Soporte: https://polygoidiomas.com/soporte · app-ads.txt en la raíz. Falta ponerla en ambas tiendas y, antes del lanzamiento, que la revise alguien con conocimiento legal |
| ✅ | Currículo A1 completo: 12 unidades, 60 lecciones, 244 palabras, 457 ejercicios | — | Cargado y verificado por checksum contra Supabase |
| ⬜ | Revisión editorial humana del contenido A1 (`review_status = 'draft'`) | Vos | Ver LEARNING_CURRICULUM.md |
| ✅ | Bundle ID / package definitivos: `com.polygoidioma.app` | Vos | `app.json`; cambiarlo después de publicar no es posible |
| ⬜ | Ícono, splash y capturas definitivas | Vos | `assets/`; capturas para la ficha de cada tienda |
| ⬜ | **Iniciar sesión con Apple** (Apple 4.8): la app ofrece "Continuar con Google", así que App Store exige también un login con Apple (o equivalente que no comparta datos) | Vos | Código listo (2026-11-18, sólo iOS): `expo-apple-authentication` + `signInWithIdToken` con nonce (`src/features/auth/apple.ts`). Falta: habilitar Apple en Supabase → Auth → Providers con Client IDs `com.polygoidioma.app` (y `host.exp.Exponent` para Expo Go), capacidad Sign in with Apple en el App ID (EAS la sincroniza al compilar), Development Build nueva y prueba en un iPhone real |
| ⬜ | Google OAuth en modo Testing | Vos | Mientras siga en Testing sólo entran los usuarios de prueba cargados en Google Cloud. Publicar la app OAuth (verificación de Google) antes del lanzamiento |

## 2. Cuentas y builds

| | Ítem | Quién | Cómo |
| --- | --- | --- | --- |
| ⬜ | Vincular el proyecto a EAS | Vos | `npx eas-cli@latest login` + `npx eas-cli@latest init` |
| ⬜ | Cuenta de Apple Developer (paga) y de Google Play Console | Vos | Necesarias para builds de dispositivo iOS y para publicar |
| ✅ | Perfiles de build (`development`, `development-simulator`, `preview`, `production`) con versión remota y `autoIncrement` | — | `eas.json` |
| ⬜ | Build de producción | Vos | `npx eas-cli@latest build --profile production --platform all` |
| ⬜ | Subir a las tiendas | Vos | `npx eas-cli@latest submit --platform ios|android` (TestFlight / prueba interna primero) |
| ⬜ | Push (desafíos de amigos) en Android: credenciales FCM V1 en EAS | Vos | Proyecto `polygo-1de63` creado y `google-services.json` en app.json (2026-12-23). Falta la clave de la cuenta de servicio (FCM V1), en la cuenta de Expo `lichigap` → `npx eas-cli@latest credentials` → Android → Google Service Account Key for Push Notifications. Sin esto Expo no entrega push a Android |
| ⬜ | Push en iOS: clave APNs | Vos | La genera EAS al hacer la primera build de iOS (responder que sí a configurar push). Requiere la cuenta paga de Apple |
| ⬜ | Versión `1.0.0` en `app.json` al publicar (hoy `0.1.0`) | Vos | El número de build lo maneja EAS (`appVersionSource: remote`) |

## 3. Configuración de producción

| | Ítem | Estado |
| --- | --- | --- |
| ✅ | iOS: `usesNonExemptEncryption: false` (sólo HTTPS estándar; evita la pregunta de exportación en cada build) | `app.json` |
| ✅ | Android: permisos mínimos. Sólo `INTERNET` y `VIBRATE`; bloqueados `SYSTEM_ALERT_WINDOW` y almacenamiento externo | Verificado en el manifest generado |
| ✅ | Pantalla de error global (Expo Router `ErrorBoundary`) en vez de pantalla en blanco | `src/app/_layout.tsx` |
| ⬜ | Supabase Redirect URLs: dejar sólo `polygo://auth-callback` (sacar las `exp://`) | Vos, en el dashboard |
| ⬜ | SMTP propio en Supabase Auth (el incluido tiene límites muy bajos) | Vos |
| ⬜ | Protección de contraseñas filtradas (HaveIBeenPwned) | Vos: decidir; puede requerir plan Pro |
| ⬜ | CAPTCHA en registro si aparece abuso (no hay confirmación de email) | Vos, si hace falta |
| ⬜ | Servidor de partidas desplegado con HTTPS (`wss://`) y `EXPO_PUBLIC_BATTLE_SERVER_URL` apuntando ahí | Vos: elegir hosting (DEPLOYMENT.md) |
| ✅ | Parche `react-native` 0.88.1 (expo-doctor 20/20) | 2026-10-30 |

## 4. Calidad

| | Ítem | Estado |
| --- | --- | --- |
| ✅ | CI en GitHub Actions: typecheck, lint, Jest, SQL + RLS y servidor en cada push y PR | `.github/workflows/ci.yml` |
| ✅ | Contraste WCAG AA de todos los colores de texto (test automático) | `src/design-system/__tests__/contrast.test.ts`. Corregidos: placeholders (2,1:1 → 3,5:1) y feedback de respuestas en batalla (2,5:1 → 5,5:1) |
| ✅ | Elementos tocables con rol y etiqueta para lectores de pantalla; zonas táctiles ≥ 44 pt | Auditoría de todos los `Pressable` |
| ✅ | Texto escalable (Dynamic Type / tamaño de fuente del sistema) hasta 1,6× | `Text` (`maxFontSizeMultiplier`) |
| ✅ | Advisors de Supabase: sin avisos nuevos (los 4 `SECURITY DEFINER` son intencionales y están documentados en SECURITY.md) | 2026-10-29 |
| ✅ | `npm audit`: servidor 0 vulnerabilidades. App: el único aviso alto es `zod@3` dentro de `@expo/cli` (herramienta de build, no viaja en la app); `audit fix --force` bajaría Expo a SDK 51, así que se acepta | 2026-10-29 |
| ⬜ | Pasada manual en dispositivos reales (iPhone y Android): registro → onboarding → lección → repaso → ranked → widgets → editar perfil → eliminar cuenta | Vos. Guion en la sección 6 |
| ⬜ | Pasada con VoiceOver (iOS) y TalkBack (Android) por los flujos principales | Vos |
| ⬜ | Monitoreo de errores en producción (p. ej. Sentry) | Decisión pendiente: requiere cuenta; hoy sólo hay logs del servidor |

## 5. Fichas de tienda

> Revisado el 2026-11-27 contra el código (src/lib/analytics.ts, src/lib/metaEvents.ts, app.config.ts,
> src/features/ads/config.ts, SpeakAnswer.tsx). Lo anterior («sin seguimiento, sin publicidad, sin
> analítica») quedó viejo: hoy hay PostHog, el SDK de Meta con ATT y AdMob (apagado en release).
> Vale para **todos los idiomas** de las fichas. Si cambia un SDK, se revisa esto y la política.

### Apple → Privacidad de la app

**Datos usados para rastrearte (tracking):**
- **Identificadores → ID del dispositivo** (IDFA): SDK de Meta, para medir qué anuncios trajeron la
  instalación. Sólo si la persona acepta el aviso ATT (si lo rechaza, no se usa).

**Datos vinculados a ti:**

| Categoría (Apple) | Dato | Uso declarado |
| --- | --- | --- |
| Información de contacto → Email | Cuenta (Supabase Auth; o Apple / Google) | Funcionalidad de la app |
| Identificadores → ID de usuario | Id interno, nombre de usuario | Funcionalidad; Analítica (PostHog usa sólo el id interno) |
| Contenido del usuario → Fotos | Foto de perfil, si la sube | Funcionalidad |
| Contenido del usuario → Otro contenido | Progreso, respuestas, partidas, amigos | Funcionalidad |
| Compras → Historial de compras | PolyGo Plus / Sin publicidad (RevenueCat) | Funcionalidad; Analítica (evento de compra a Meta y PostHog) |
| Uso → Interacción con el producto | Pantallas, lecciones, partidas (PostHog); registro, primera lección y compra (Meta) | Analítica; Publicidad de terceros (Meta, medición) |
| Diagnóstico → Otros datos de diagnóstico | Versión de la app, modelo y sistema del dispositivo (PostHog) | Analítica |

**No se recopila:** ubicación, contactos, historial de navegación, datos financieros (la tarjeta la
maneja Apple), salud. **Audio:** el micrófono sólo se usa en los ejercicios de pronunciación; el
reconocimiento lo hace el sistema (Apple) y PolyGo no guarda ni envía la grabación → no se declara
como dato recopilado por la app. **Publicidad (AdMob):** el SDK está en la app pero en las builds de
tienda no se inicia (`ADS_MODE = 'off'`). El día que se encienda: agregar «ID del dispositivo» y
«Datos de publicidad» con uso «Publicidad de terceros», y revisar el consentimiento (UMP/ATT).

### Google Play → Seguridad de los datos

| Tipo de dato | ¿Se recopila? / ¿se comparte? | Para qué | ¿Opcional? |
| --- | --- | --- | --- |
| Información personal → Dirección de email | Recopilado | Funcionalidad, gestión de la cuenta | No |
| Información personal → ID de usuario | Recopilado | Funcionalidad, analítica | No |
| Fotos y videos → Fotos | Recopilado | Funcionalidad (foto de perfil) | Sí |
| Información financiera → Historial de compras | Recopilado | Funcionalidad, analítica | Sí |
| Actividad en la app → Interacciones | Recopilado; **compartido** con Meta (medición de anuncios) | Analítica, publicidad o marketing | Sí (Ajustes → Compartir datos de uso) |
| Información y rendimiento de la app → Diagnóstico | Recopilado | Analítica | Sí |
| Identificadores de dispositivo u otros → ID de publicidad | Recopilado; **compartido** con Meta | Publicidad o marketing (atribución) | Sí |
| Audio → Grabaciones de voz | No (lo procesa el reconocimiento del sistema; PolyGo no lo guarda) | — | — |

- Datos cifrados en tránsito: **sí** (HTTPS). Borrado de datos: **sí**, en la app (Ajustes → Eliminar
  cuenta) y en https://polygoidiomas.com/borrar-cuenta.
- **Declaración de ID de publicidad** (Play Console → Contenido de la app): **sí, usa el ID de
  publicidad** (SDK de Meta; y AdMob cuando se encienda). El permiso `AD_ID` lo agregan esos SDK.

### Otros

- **Clasificación por edad:** sin contenido sensible; interacción entre usuarios limitada (nombre de
  usuario, avatar y foto de perfil visibles en clasificación, perfiles y partidas, sin chat; las fotos
  se pueden reportar).
- **Categoría:** Educación.
- **Política de privacidad:** https://polygoidiomas.com/privacidad (la misma para todos los idiomas;
  hay versiones traducidas del sitio).

## 6. Guion de prueba manual

1. Registro con un email nuevo → onboarding → llega a Inicio.
2. Lección 1 completa: logros "Primer paso" (y "Impecable" si es perfecta); se desbloquea la lección 2; la racha aparece en Inicio.
3. Repaso de palabras vencidas (o forzar con una palabra recién estudiada al día siguiente).
4. Ranked con dos cuentas en dos dispositivos: buscar, confirmar, jugar, resultado con ELO; cortar el Wi-Fi de uno 5 s (vuelve a la partida) y 20 s (pierde por abandono). Práctica sin ELO.
5. Widgets: agregar «Palabra» y «Pregunta rápida», responder una ronda completa, cerrar sesión (los widgets pasan a «Abrí Polygo»).
6. Perfil: editar nombre/avatar, cambiar privacidad, ver logros e historial, abrir el perfil de otro jugador.
7. Eliminar cuenta: el botón sólo se habilita con el usuario exacto; después vuelve a la bienvenida y no se puede iniciar sesión con esa cuenta.
8. Modo avión en Inicio y en una lección: mensajes de "sin conexión", sin pantallas en blanco.

## Moderación de fotos

Los reportes quedan en `public.avatar_reports` (sólo visible desde el dashboard). Para revisarlos, en el SQL Editor:

```sql
select r.reported_id, p.username, r.avatar_path, count(*) as reportes,
       array_agg(distinct r.reason) as motivos, max(r.created_at) as ultimo
from public.avatar_reports r join public.profiles p on p.id = r.reported_id
where r.reviewed_at is null
group by r.reported_id, p.username, r.avatar_path
order by reportes desc, ultimo desc;
```

- La foto está en Storage → bucket `avatars` → carpeta del `reported_id` → `avatar.jpg`.
- Si es inapropiada: `update public.profiles set avatar_path = null where id = '<reported_id>';` y borrar el archivo desde Storage (con 3 reportes ya se ocultó sola, pero el archivo sigue ahí hasta que lo borres o el usuario suba otra).
- Marcar los reportes como revisados: `update public.avatar_reports set reviewed_at = now() where reported_id = '<reported_id>' and reviewed_at is null;`

- [ ] Servidor de partidas (Railway): soportar las preguntas para escribir (desde Oro) y las palabras por rango antes de migrar el ranked (ver RANKING_SYSTEM.md).
