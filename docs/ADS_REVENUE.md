# Ingresos de anuncios → RevenueCat

## Flujo

1. `src/features/ads/index.ts` crea los lugares: `interstitial_results`, `rewarded_energy`, `rewarded_skin`.
2. `fullscreen.ts` maneja cada lugar: precarga, muestra y, después de mostrar, retira ese anuncio y crea uno nuevo.
   El anuncio retirado se destruye a los 30 s (`RETIRE_DELAY_MS`) para no perder un PAID tardío.
3. `googleAds.ts` → `wrapFullscreen` (único envoltorio, para todos los formatos):
   - `trackWithRevenueCat` → `RevenueCatAdMob.trackAd` (adaptador oficial `react-native-purchases-admob`).
     El adaptador escucha el PAID de AdMob y llama a `Purchases.adTracker.trackAdRevenue` con
     `revenueMicros` = `valueMicros` exactos (entero), `currency` y `precision`. También manda
     cargado, mostrado (IMPRESSION) y abierto (CLICKED). **No llamar a `trackAdRevenue` a mano: contaría doble.**
   - `observeRevenue` → el testigo: evento `ad_paid` en PostHog y un log `ads: PAID …` sólo en desarrollo.
   - `show` → `RevenueCatAdMob.showAndTrack`.
4. Sólo con sesión iniciada (`purchaserSignedIn`), así nada queda a nombre de otra cuenta.

## Requisitos fuera del código

- **AdMob → Configuración → Cuenta → Controles de la cuenta → «Ingresos a nivel de impresión»: activado.**
  Google lo pone como requisito para el evento PAID. Sin esto, RevenueCat cuenta impresiones pero $0.
- **RevenueCat → app de iOS → configurar anuncios / AdMob** (hoy figura «not set up for ads»). El código ya
  es el mismo para iOS y Android. En AdMob la app de iOS tiene que estar publicada y aprobada para servir anuncios reales.

## Cómo verificar

- PostHog, evento `ad_paid`:
  - Si no aparece ninguno, AdMob no manda el ingreso (revisar el interruptor de arriba).
  - Si aparece con `value_micros` > 0 y `revenuecat: true`, pero RevenueCat sigue en $0, el problema es de RevenueCat.
- Los anuncios de prueba dan `value_micros` 0 y `precision` 0 (UNKNOWN): es normal.
  Los house ads y las campañas propias de AdMob también dan $0.
- Development build: en la consola de Metro aparece `ads: PAID <placement> (<formato>) valueMicros=… value=… USD precision=…`.
