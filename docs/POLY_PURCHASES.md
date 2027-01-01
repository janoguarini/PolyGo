# Comprar Polys (dinero real)

**Estado (2026-11-29):** código en c4a6fda. Migración `20270120130000_poly_iap` **APLICADA en producción**
(historial 180). Secretos de RevenueCat cargados y `plus-store` v7 DESPLEGADA (2026-11-29). Productos
creados en App Store Connect y RevenueCat iOS; Google Play bloqueado (falta la cuenta de comercio).

## Cómo funciona

```
App (buy-polys.tsx) ── getProducts ──► RevenueCat ◄──► App Store / Google Play   (precio localizado)
App ── purchaseStoreProduct ──► hoja de pago nativa ──► la tienda cobra ──► RevenueCat valida el recibo
App ── plus-store {action:'sync'} ──► Edge Function ── GET /subscribers/{cuenta} (clave secreta) ──► RevenueCat
                                         └─► store_credit_poly_purchases(cuenta, compras) ──► poly_transactions + saldo
RevenueCat ── webhook ──► plus-store  (mismo camino: recuperación si la app no llegó a sincronizar)
```

1. La pantalla pide a la tienda los 5 productos y muestra **su** precio (`priceString`, localizado).
2. Tocar un pack sólo lo **elige** (cambia la vidriera y el botón). El botón «Comprar 1.150 Polys» abre la
   hoja de pago nativa; mientras tanto no se cambia de pack. Cancelar, pago pendiente, sin red o no permitido → mensaje,
   **nada se acredita**.
3. Si la tienda cobró, la app pide al servidor que sincronice (hasta 3 intentos). El servidor lee las
   compras en RevenueCat con su clave secreta y las acredita. Éxito sólo si el saldo del servidor subió
   lo del pack → festejo a pantalla completa con «+1.150», el saldo que devolvió el servidor y «Elegir en la
   Tienda». Lo que se acredita al volver a la pantalla (recuperación) se festeja igual.
4. Si el servidor no respondió: «Pago recibido, estamos acreditando…». La compra está a salvo en
   RevenueCat; la acredita el webhook o la próxima vez que se abra la tienda (`useFocusEffect`).

## La vidriera

- `shared/polyLooks.ts`: qué se muestra con cada pack (sólo ids; los precios salen de `COSMETICS`). Tres looks por
  pack en orden de preferencia: va el primero del que la persona no tiene nada; si ya tiene algo de los tres, el
  artículo más caro que le falta y alcanza con el pack. No cuenta su saldo. Si cambia un precio y un look deja de
  entrar en su pack, falla `polyLooks.test.ts`.
- «Recomendado» va en el de 1150 (`popular` en `polyPacks.ts`). «Rinde más» se calcula con los precios de la tienda
  y no va si falta alguno o hay empate.
- Medición (`polys_store_viewed`, `polys_pack_selected`, `polys_purchase_started`, `polys_purchase_result`): origen,
  artículo, producto, cuánto falta y resultado. Nunca montos de dinero.

## Con una meta

- Se llega con `?item=<id>` (Tienda y Personalizar, `CosmeticAction`) o `?goal=streak` (`StreakRepairCard`) cuando
  no alcanza. La ruta sólo dice cuál: el precio sale del catálogo y los días, de `get_streak_repair`
  (`store/goal.ts`). Se revisa al volver a la pantalla; si ya no tiene sentido, va la pantalla sin meta.
- Queda elegido el pack más chico que alcanza con su saldo, con «Te alcanza».
- Pagar **nunca** gasta los Polys. Después del festejo, «Estrenar …» o «Recuperar mi racha» usan `useBuyCosmetic` y
  `useRepairStreak`. Si falla, los Polys quedan en el saldo y se puede reintentar (`polys_goal_used` mide los dos).
- Lo que no alcanza se ve apagado con una capa oscura: el filtro de grises de React Native no anda en iPhone.

## Probar sin comprar

Configuración → herramientas internas → «Pantalla de Polys»: cinco casos con 140 Polys de ejemplo, los componentes
reales y todo simulado (`src/features/devPanel/PolysStorePreview.tsx`).

## Seguridad

- **La app nunca acredita** ni manda cantidades, precios o ids libres: `store_credit_poly_purchases` sólo
  la ejecuta `service_role` (la Edge Function). La cantidad la decide la base por producto
  (`poly_iap_packs()`, espejo de `shared/polyPacks.ts` con test).
- **Validación:** el servidor no usa lo que dice la app ni el cuerpo del webhook; pide el estado a la API
  de RevenueCat, que validó el recibo con Apple / Google. Sólo `app_store` y `play_store`.
- **Idempotencia:** una compra = una fila de `poly_transactions` (`reason 'iap'`, `ref 'rc:<id de
  transacción>'`) con **índice único global**: reintentos, webhooks duplicados o una compra transferida a
  otra cuenta al restaurar no pagan dos veces. Dos compras del mismo pack son dos transacciones: pagan
  las dos.
- **Atómico:** la función bloquea la billetera de la cuenta y registra + suma en la misma transacción.
- **Sin tablas nuevas**: el registro auditable es `poly_transactions` (cuenta, Polys, ref, fecha).
- Fuera de la economía diaria 50 / 50 / 50 (es dinero real): no cuenta en los topes.

## Archivos

| Archivo | Qué |
|---|---|
| `shared/polyPacks.ts` | Los 5 packs (fuente única) |
| `shared/storeEntitlements.ts` | `polyPurchasesFromRevenueCat` (puro; se empaqueta para la función) |
| `supabase/migrations/20270120130000_poly_iap.sql` | `poly_iap_packs()`, índice único, `store_credit_poly_purchases()` |
| `supabase/functions/plus-store/index.ts` (+ `store.generated.js`) | Acredita compras de Polys al sincronizar y en el webhook |
| `src/features/polys/buyPolys.ts` | Productos, compra, sincronización y resultados |
| `src/features/polys/buyPolysStrings.ts` | Textos (5 idiomas, español neutro) |
| `src/app/buy-polys.tsx` | La ruta: une la pantalla con la tienda, el servidor y lo que la persona tiene |
| `src/features/polys/store/` | La pantalla (`PolysStore`), vidriera, packs, botón y festejo |
| `shared/polyLooks.ts` | Qué se viste con cada pack |
| `assets/rewards/polys/` | Dibujos de los packs, la moneda y la llama |
| `src/app/_layout.tsx`, `src/app/shop.tsx` | Ruta; tocar el saldo en la Tienda abre «Comprar Polys» |
| `src/features/plus/purchases.ts` | `purchaserReady()` (esperar la configuración del SDK) |
| Pruebas | `shared/__tests__/polyPacks.test.ts`, `shared/__tests__/polyLooks.test.ts`, `src/features/polys/store/__tests__/`, `supabase/tests/polyIap.test.mjs` |

## Pasos manuales

### App Store Connect
1. Acuerdo de **Apps de pago** firmado y datos bancarios / fiscales completos (sin esto no hay compras).
2. App → **Monetización → Compras dentro de la app → +** → tipo **Consumible**, 5 veces:

   | ID del producto | Nombre de referencia | Precio base (USD) |
   |---|---|---|
   | `polygo_polys_200` | 200 Polys | 0.99 |
   | `polygo_polys_650` | 650 Polys | 2.99 |
   | `polygo_polys_1150` | 1.150 Polys | 4.99 |
   | `polygo_polys_2400` | 2.400 Polys | 9.99 |
   | `polygo_polys_5000` | 5.000 Polys | 19.99 |

3. En cada uno: precio (Apple calcula los demás países), localización (nombre y descripción visibles en la
   hoja de pago, al menos español e inglés), captura de pantalla para revisión (la pantalla «Comprar Polys»)
   y nota de revisión: «Moneda virtual para cosméticos del perfil; no se canjea por dinero».
4. Enviarlos a revisión **junto con la versión** de la app que trae la pantalla (la primera vez Apple los
   revisa con la build).
5. **Usuarios de prueba** (Sandbox): Usuarios y acceso → Sandbox → testers.

### Google Play Console
1. Cuenta de comerciante vinculada (Configuración → Perfil de pagos).
2. App → **Monetizar → Productos → Productos integrados en la aplicación → Crear producto**, 5 veces con los
   mismos IDs, nombre, descripción y precio base en USD (Play convierte por país). **Activar** cada uno.
3. Los productos sólo aparecen cuando hay una versión de la app con la biblioteca de Billing en algún
   track (pruebas internas alcanza).
4. **Testers de licencias**: Configuración → Pruebas de licencias → agregar cuentas (compras sin cargo).

### RevenueCat
1. **Product catalog → Products**: importar o crear los 5 productos en la app de iOS y en la de Android
   (mismos IDs). Son consumibles: **no** se asocian a ningún entitlement ni hace falta offering (la app
   los pide por ID).
2. **Integrations → Webhooks**: URL `https://<proyecto>.supabase.co/functions/v1/plus-store`, cabecera
   Authorization = el valor de `REVENUECAT_WEBHOOK_AUTH`. Debe incluir el evento
   `NON_RENEWING_PURCHASE` (por defecto se envían todos).
3. **API keys → Secret API key (v1)**: es `REVENUECAT_SECRET_API_KEY` para la función.

### Supabase (con autorización, en este orden)
1. ~~Secretos~~ **HECHO 2026-11-29** (cargados por el dueño en el panel) — secretos de la función `plus-store`:
   `REVENUECAT_SECRET_API_KEY` y `REVENUECAT_WEBHOOK_AUTH`. Sin ellos la función responde 503 y no toca nada.
2. ~~Aplicar la migración~~ **HECHO 2026-11-29:** `ops/poly-iap/apply-20270120130000.sql` (guardia + historial, 179 → 180),
   postchequeo 6/6 y humo con ROLLBACK (acredita 650 una vez, la repetida 0, producto falso y tienda
   `promotional` descartados). Ensayo: `node --import tsx ops/poly-iap/rehearse.mjs`.
3. ~~Desplegar `plus-store`~~ **HECHO 2026-11-29:** versión 7 (`--no-verify-jwt`). Humo: sin credenciales y con
   contraseña de webhook falsa → 401 (no 503: los secretos están). Rollback: redesplegar `ops/plus-store/v6/`
   (la versión 6, anterior a las compras de Polys).

## Para probar compras reales

1. Build de desarrollo o TestFlight / pruebas internas (Expo Go no puede comprar).
2. Productos creados y en estado «Listo para enviar» (Apple) / «Activo» (Google), y en RevenueCat.
3. Claves públicas de RevenueCat en la build (`EXPO_PUBLIC_REVENUECAT_IOS_KEY` / `_ANDROID_KEY`).
4. Pasos de Supabase hechos.
5. Probar con un tester Sandbox / de licencias: comprar, cancelar, comprar dos veces el mismo pack,
   cortar la red justo después de pagar (debe acreditarse al volver a la tienda o por webhook) y revisar
   en el panel Superadmin → Economía (`by_reason` → `iap`).

## Pendiente / límites

- **Reembolsos:** si Apple o Google devuelven el dinero, los Polys **no** se descuentan automáticamente
  (pueden haberse gastado). Se ve en RevenueCat; si hace falta, se puede agregar un descuento manual
  auditado más adelante.
- «Protectores y más» reemplaza a «Accesorios y más» de la referencia: PolyGo no tiene accesorios y la
  pantalla de pago no debe prometer algo que no existe.
- El texto usa español neutro («Consigue», «¿Qué puedes…?») por la regla del repo.
