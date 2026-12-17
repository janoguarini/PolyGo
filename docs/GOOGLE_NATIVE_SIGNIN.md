# «Continuar con Google» sin navegador

Código: `src/features/auth/googleNative.ts` (el intento nativo) y `src/features/auth/api.ts` (el navegador
de respaldo). Plugin de iOS: `app.config.ts` (`googleIosUrlScheme`).

## Cómo funciona

1. Se toca «Continuar con Google».
2. En iOS y Android, la app abre la hoja de cuentas de Google. Google entrega un ID token y
   `supabase.auth.signInWithIdToken({ provider: 'google', token })` crea la sesión.
3. Si el inicio nativo no está disponible o falla por configuración, se abre el navegador como siempre
   (OAuth de Supabase). Pasa en estos casos:
   - una build vieja, sin el módulo;
   - faltan los IDs;
   - en iOS, la build no tiene el esquema de URL;
   - la SHA-1 está mal cargada (DEVELOPER_ERROR);
   - el teléfono no tiene Google Play Services;
   - Supabase rechaza el token.

   Tras un fallo de configuración no se reintenta hasta reabrir la app.
4. Si la persona cierra la hoja, es una cancelación: no se abre el navegador. Sin conexión se muestra el error.

La cuenta es la misma que con el navegador: Supabase la busca por el `sub` estable de Google. Las builds
viejas siguen usando el navegador; en Supabase no se saca nada, solo se agregan IDs.

## Estado (2026-12-17)

- **Proyecto de Google Cloud:** PolyGo (polygo-516220, número 926495540356).
- **El ID web viejo** (607823255731-…, el primero en Supabase, con su secreto) pertenece a un proyecto de otra cuenta de Google. Lo sigue usando el navegador y no se tocó.
- **IDs nuevos en polygo-516220:**
  - web nativo: 926495540356-4clfv18rtvrn8d51e58dlg9mds6f3qs9 (va en EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID);
  - iOS: 926495540356-4hp151edlj8nsfptik34j358nje3dsk0;
  - Android Play (SHA-1 6E:CE…): 926495540356-8ogrec122o30o56fjchl2vev772etcen;
  - Android subida (SHA-1 79:49…): 926495540356-ej1ke6ev3j328ila3b4ti379pidgpvri;
  - Android firma anterior (SHA-1 D8:D1…): 926495540356-lmp3sva90v7gt97q39idf491fdjmj7vd.
- **Supabase:** tiene los 6 IDs (el viejo primero) y Skip nonce checks prendido.
- **eas.json:** los dos IDs están en development, preview y production.
- **Pantalla de consentimiento:** en modo «Prueba» hasta cargar la página principal y la privacidad y publicarla. Mientras siga en Prueba, solo los usuarios de prueba entran por la vía nativa; el resto usa el navegador.

## Configuración (en este orden)

### 1. Google Cloud (el mismo proyecto del ID de cliente web que ya usa Supabase)

- **Pantalla de consentimiento de OAuth:** nombre de la app «PolyGo», logo y correo de soporte. Es lo que
  aparece en la hoja y en el mail de aviso.
- **ID de cliente Android** (tipo Android):
  - paquete `com.polygoidioma.app`;
  - SHA-1 de la **firma de apps de Google Play**: Play Console → la app → Integridad de la app → Firma
    de apps;
  - otro ID Android igual, con la SHA-1 de la **clave de subida**, para las builds internas o de EAS.
    El SHA-1 de EAS sale con `npx eas-cli@latest credentials -p android`.
  - Si falta la SHA-1 de Play, el inicio nativo falla en la versión de la tienda. En ese caso cae al
    navegador; el login no se rompe, pero no mejora.
- **ID de cliente iOS** (tipo iOS): bundle ID `com.polygoidiomas.app`.

### 2. Supabase → Authentication → Providers → Google

- En **Client IDs** (separados por coma, **el web primero**, sin borrar el que está):
  `WEB_ID,IOS_ID,ANDROID_PLAY_ID,ANDROID_UPLOAD_ID`.
- **Skip nonce check: encendido.** El SDK de iOS de Google pone un nonce que la app no conoce, y esta
  biblioteca no deja pasarlo. Sin esto, iOS cae siempre al navegador.
- Guardar. El inicio por navegador no cambia.

### 3. eas.json → `env` de los perfiles `preview` y `production`

```json
"EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID": "xxxx.apps.googleusercontent.com",
"EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID": "yyyy.apps.googleusercontent.com"
```

Son IDs públicos, no secretos. Con `EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID` presente al construir,
`app.config.ts` agrega el plugin con el esquema de URL de iOS. Sin esa variable, el build sale igual que
antes y usa el navegador.

### 4. Build nuevo

El cambio es nativo, así que no alcanza con una actualización por el aire. Si no se cargaron los IDs,
el build nuevo funciona igual que hoy: navegador.

## Prueba

- En Android, con la versión de la tienda (prueba interna de Play), probar con una cuenta que ya existe:
  tiene que entrar a la misma cuenta, con racha y Polys. Probar también con una cuenta nueva.
- En iOS, con TestFlight, lo mismo.
- Si se abre el navegador, el inicio nativo cayó al respaldo. En un build de desarrollo, la consola
  muestra `Google nativo no disponible, uso el navegador: <motivo>`.
