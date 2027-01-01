# Enlaces inteligentes y atribución de referidos

Todo lo que PolyGo comparte sale de un solo generador: `shared/smartLinks.ts`.

| Qué se comparte | Enlace | Dónde |
| --- | --- | --- |
| Invitación | `https://polygoidiomas.com/invitar/?ref=PG-XXXXXX` | Invitar amigos |
| Logro (rango, racha, nivel) | `/logro/?a=rank-gold&ref=PG-XXXXXX` | `ShareAchievement` (iOS; en Android sólo la imagen) |
| Victoria | `/victoria/?ref=PG-XXXXXX` | «Compartir victoria» en `BattleResult` |
| Desafío / sala | `/jugar/?c=HQ4RZT&ref=PG-XXXXXX` | `battle.tsx`, `party.tsx` |

`ref` es siempre el código de invitación (`profiles.public_code`). El contenido viaja en otros
parámetros (`a`, `c`): un id de contenido nunca reemplaza al código de invitación.

## Recorrido

1. **App instalada**: los Universal Links (iOS) y los App Links (Android) abren la app.
   `src/app/+native-intent.tsx` lee el enlace, guarda el código en SecureStore
   (`polygo.pendingInviteCode`, sobrevive a cerrar la app) y lleva a `/jugar` (partida) o a
   `/enlace` (un logro o una victoria abren el perfil de quien compartió; una invitación, el inicio;
   si el contenido no existe, se muestra un aviso amable).
2. **App no instalada**: se abre la página web (`website/src/enlace`, una por ruta).
   - En **Android** se intenta abrir la app una sola vez por visita (`intent://`). Si no está
     instalada, Chrome lleva a Google Play con `referrer=utm_source=polygo_share&…&ref=PG-…&k=…`.
     Al abrirse por primera vez, la app lee ese dato con `getInstallReferrerAsync` (de
     `expo-application`, una sola vez por instalación) y guarda el código.
   - En **iPhone** nunca se redirige sola. Muestra la tienda, «Abrir en PolyGo» y el código con un
     botón para copiarlo. Al tocar la tienda también se copia, y la página lo avisa.
   - Si no hay URL de la tienda, muestra «muy pronto» y un enlace al sitio. Nunca un enlace roto.
3. **Canje**: con el registro terminado, `ReferralBootstrap` (y `/enlace`) llaman a
   `processPendingReferral` → `claim_referral` (servidor). El rechazo del servidor es definitivo y
   el código se borra. Si falla la red, el código queda guardado y se reintenta. Dos llamadas
   simultáneas comparten el mismo pedido.

## Reglas (las aplica el servidor, `20261222120100_referrals`)

No se agregó ninguna migración; el sistema existente ya cubre las reglas:

- Una atribución por cuenta, para siempre (PK `referral_attributions.invitee_id`): no se puede
  cambiar de referente.
- No hay autorreferidos (`CHECK invitee_id <> referrer_id` y el error `self_referral`).
- Sólo se aceptan cuentas de 7 días o menos (`attribution_window_closed`), y el referente tiene que
  ser más antiguo que el invitado (`referral_not_eligible`). Por eso un usuario existente que abre un
  enlace no genera un referido.
- Abrir un enlace no da Polys. Los premios se entregan en `refresh_referrals`, cuando el invitado
  verificó el email, terminó el registro y completó su primera lección. Cada hito se paga una vez
  (PK `referral_rewards`) y con un bloqueo por referente.
- El primer amigo paga 100 Polys (hito 1) si `feature_switches.referral_first` alcanza a quien invitó
  (`supabase/pending/20270515120000_referral_first.sql`, en producción desde 2027-01-01, interruptor en off). `get_referral_status` lo
  devuelve en `first`, nunca dentro de `milestones`: las apps 1.0.x leen la insignia de cada hito, y
  uno sin insignia las rompe.
- Al canjear, quien invitó y quien llegó quedan amigos en la app, salvo bloqueo, rechazo previo o límite
  de amigos (`supabase/migrations/20270410120000_referral_friendship.sql`, en producción desde 2026-12-27).
- `claim_referral` sólo la ejecuta `authenticated`; `anon` no tiene permiso.

## La pantalla (`src/app/invite-friends.tsx`)

- `InviteView` dibuja todo con datos del servidor; el panel de prueba usa el mismo componente con
  amigos de ejemplo. Se entra con `inviteHref(origen, artículo?)`.
- **Por abrir**: un premio con `granted_at` de 30 días o menos que este teléfono no abrió
  (`polygo.invitePrizesOpened.<usuario>`). No depende de `just_granted`, porque casi siempre lo entrega
  la app de quien llegó. Ya está acreditado: abrir el cofre es sólo el festejo.
- **Después de ganar** (`afterWin.ts`): una tira en Ranked, como mucho una vez por día; con la X, no
  vuelve por 7 días.

## iOS: sin recuperación automática después de instalar

Apple no ofrece un equivalente al Install Referrer. Los Universal Links no sobreviven a la
instalación. Las alternativas (leer el portapapeles en el primer arranque, o hacer «fingerprinting»
por IP y modelo de teléfono) muestran un aviso de pegado del sistema o no son confiables, y el
fingerprinting choca con las reglas de privacidad de Apple. **No se implementó ninguna simulación.**
En iPhone, quien instala desde un enlace carga el código a mano en **Amigos → Agregar →
¿Te invitó alguien?**, en **Configuración → ¿Te invitó alguien?** (desaparece con el código usado o a los 7 días), o en el último paso del registro (opcional), durante los primeros 7 días. La página web le muestra el código y el botón
para copiarlo, y el mensaje compartido también lo incluye. Con el código copiado, la app
ofrece un botón para pegarlo (`PasteCodeButton`, `expo-clipboard`, desde la 1.1.0): en iPhone es el de Apple,
que no pide permiso, y nunca se lee el portapapeles sin que la persona toque. Si en el futuro hace falta
automatizarlo, la opción confiable es un proveedor de deferred deep linking (Branch, AppsFlyer,
Adjust).

## Configuración

| Qué | Dónde |
| --- | --- |
| Dominio | `EXPO_PUBLIC_APP_URL` (vacío = polygoidiomas.com). `app.config.ts` arma `associatedDomains` e `intentFilters` con él; un test verifica que coinciden con `shared/smartLinks.ts` y `website/site.config.json`. Cambiarlo exige un build nuevo. |
| URL de App Store | `EXPO_PUBLIC_IOS_APP_STORE_URL` al armar el sitio, o `appStoreUrl` en `website/site.config.json`. Hoy está vacía. |
| URL de Google Play | `EXPO_PUBLIC_ANDROID_PLAY_STORE_URL`, o `playStoreUrl` (hoy apunta a `com.polygoidioma.app`). |
| Huella de Android | `appLinks.androidSha256` en `site.config.json`. Sin ella no se genera `assetlinks.json` y Android abre la página en lugar de la app. |
| iOS | `appLinks.iosAppIds` = `XM57338W95.com.polygoidiomas.app` (Team ID + bundle de app.json). |

## Analítica (PostHog, `src/lib/analytics.ts`)

`smart_link_created` (kind, has_ref) · `smart_link_app_opened` · `referral_code_captured` (kind,
source: link | install_referrer) · `referral_validated` (kind, source, también `manual`) ·
`referral_rejected` (reason) · `referral_reward_credited` (milestone, cuando la app lo ve).

De la pantalla, sin nombres ni códigos: `invite_viewed` (source, counted, missing) · `invite_shared`
(sólo iPhone, cuando confirma que se mandó) · `invite_prize_viewed` y `invite_reward_opened` (prize) ·
`invite_nudge` (missing) · `invite_after_win` (action: shown | tapped | closed). `smart_link_created`
sale al tocar, antes de saber si se mandó.

La página web no tiene analítica propia. Los clics y las instalaciones se miden en la consola de
Play (utm del referrer) y en App Store Connect.
