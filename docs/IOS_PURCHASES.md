# Compras en iOS (PolyGo Plus) — flujo, diagnóstico y prueba en sandbox

Escrito tras el rechazo 2.1(b) de la versión 1.0.0 (8), del 18/12/2026.

## Flujo

1. Inicio de sesión → `PurchasesBootstrap` → `identifyPurchaser(user.id)`:
   - la primera vez, `Purchases.configure({ apiKey: appl_…, appUserID })`;
   - después, `Purchases.logIn(id)`.
2. Pantalla de Plus (`src/app/plus.tsx`) → `getPlusOffer()`:
   - `Purchases.getOfferings()`, offering `current`;
   - paquetes `$rc_monthly`, `$rc_annual` y `$rc_lifetime` (Sin publicidad);
   - precios de StoreKit, nunca fijos en el código.
3. «Suscribirme» → `purchase(plan, 'plus')`:
   - espera a que el SDK termine de cambiar de cuenta (`purchaserReady`);
   - `Purchases.purchasePackage(pkg)` abre la hoja de StoreKit, y RevenueCat valida la transacción.
4. Con la compra validada: `plus-store` (`action: 'sync'`) consulta a RevenueCat con la clave secreta y escribe `user_entitlements`. El webhook de RevenueCat hace lo mismo.
5. La app vuelve a leer `get_energy` / `get_entitlements`. Plus se activa sólo si el servidor lo confirma.

Si StoreKit ya cobró pero el servidor no responde, el resultado es «confirmando», nunca «error». `confirmPlusSoon` reintenta y el webhook lo completa.

## Resultados y dónde mirar

| Resultado       | Causa                                                                                     | Evento en PostHog                                           |
| --------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| `cancelled`     | La persona cerró la hoja de pago                                                          | `store_purchase_error` (cancelled=true)                     |
| `store_problem` | StoreKit rechazó la compra (código 2 de RevenueCat, p. ej. «Unable to Complete Request»)  | `store_purchase_error` con `code`, `underlying` y `message` |
| `offline`       | Sin red (códigos 10 y 35)                                                                 | `store_purchase_error`                                      |
| `not_allowed`   | Compras restringidas en el dispositivo (código 3)                                         | `store_purchase_error`                                      |
| `pending`       | Pago pendiente de aprobación (código 20)                                                  | `store_purchase_error`                                      |
| `error`         | SDK sin cuenta (`sdk_not_ready`), paquete sin cargar (`package_not_loaded`) u otro código | `store_purchase_error`                                      |
| `confirming`    | Cobro hecho; el servidor todavía no confirmó                                              | `store_sync_failed` si `plus-store` falló                   |
| `success`       | Cobro hecho y confirmado por el servidor                                                  | `purchase_completed`                                        |

Además:

- `store_offer_loaded`: qué productos entregó la tienda (offering y lista de ids).
- `store_offer_error`: error al leer los planes.
- `store_sdk_error`: fallo al configurar el SDK o al cambiar de cuenta.

## Rechazo 1.0.0 (8): evidencia

- PostHog, 18/12 21:50:29 UTC, iOS 1.0.0, producto `polygo_plus_annual`: `code 2 / STORE_PROBLEM / «Unable to Complete Request» / «There was a problem with the App Store.»`.
- Ese día no hubo ninguna llamada a `plus-store` ni del webhook: StoreKit rechazó la compra antes de que llegara a RevenueCat o al servidor.
- La lista de planes había cargado bien, así que la clave pública y el offering responden.

## Lista de verificación (manual, antes de reenviar)

App Store Connect:

- [ ] Business → **Paid Apps Agreement = Active**, con banco y datos fiscales completos.
- [ ] Bundle ID `com.polygoidiomas.app` y capacidad In-App Purchase activa.
- [ ] Grupo de suscripción con localización (nombre visible) y en estado aprobado o listo.
- [ ] `polygo_plus_monthly` y `polygo_plus_annual`:
  - precio en todos los países;
  - localización completa;
  - **captura de revisión real** (no la provisoria);
  - nota de revisión;
  - estado **Ready to Submit**, no «Missing Metadata», «Developer Action Needed» ni «Rejected».
- [ ] Después de un rechazo, Apple suele pasar las suscripciones a «Developer Action Needed» o «Rejected». Hay que corregirlas y **volver a adjuntarlas** a la versión.
- [ ] Versión 1.0.0 → sección «In-App Purchases and Subscriptions»: **adjuntar** las dos suscripciones, `polygo_remove_ads` y los packs de Polys que se vendan.
- [ ] Disponibilidad: las suscripciones se venden en los mismos países que la app.

RevenueCat:

- [ ] La app iOS usa el bundle `com.polygoidiomas.app`.
- [ ] La clave pública `appl_…` de esa app es la que está en EAS (`EXPO_PUBLIC_REVENUECAT_IOS_KEY`, entorno production).
- [ ] **In-App Purchase Key (.p8)** cargada y válida (StoreKit 2 la necesita para validar).
- [ ] App Store Connect API key cargada (opcional; trae precios y estados).
- [ ] Productos importados con los ids exactos de App Store Connect.
- [ ] Offering `current` con `$rc_monthly` → `polygo_plus_monthly`, `$rc_annual` → `polygo_plus_annual` y `$rc_lifetime` → `polygo_remove_ads`.
- [ ] Entitlement `polygo_pro` en los dos planes y `ad_free` en `polygo_remove_ads`.
- [ ] Webhook apuntando a `plus-store`.

## Prueba en sandbox (iPhone físico, build de TestFlight o de producción)

Preparación:

- Ajustes → App Store → **Cuenta de sandbox**: iniciar sesión con un tester de sandbox nuevo (App Store Connect → Usuarios y acceso → Sandbox).
- Usar uno de otro país, como el revisor.

| #   | Caso                    | Qué hacer                                                                              | Resultado esperado                                                                                                                            |
| --- | ----------------------- | -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Mensual                 | Plus → Mensual → Suscribirme → confirmar                                               | Festejo de Plus; en RevenueCat, cliente = id de la cuenta con `polygo_pro` activo; en `user_entitlements`, fila `plus` con `source app_store` |
| 2   | Anual                   | Lo mismo con Anual (cuenta nueva o tras vencer)                                        | Lo mismo con `polygo_plus_annual`                                                                                                             |
| 3   | Éxito                   | Ver 1 y 2                                                                              | Coach ilimitado y energía ∞ sin reiniciar la app                                                                                              |
| 4   | Cancelación             | Cerrar la hoja de pago                                                                 | «Compra cancelada. No se te cobró nada.» y el botón vuelve a funcionar                                                                        |
| 5   | Restaurar               | Borrar la app, reinstalar, entrar con la misma cuenta → Restaurar                      | «Compras restauradas» y Plus activo                                                                                                           |
| 6   | Ya activa               | Abrir Plus con la suscripción vigente                                                  | Tarjeta «Tu suscripción» con la fecha de renovación; sin botón de compra                                                                      |
| 7   | Vencida                 | Esperar el vencimiento acelerado de sandbox (mensual = 5 min) y cancelar la renovación | Aviso de vencida y los planes otra vez                                                                                                        |
| 8   | Productos que no cargan | Modo avión antes de abrir Plus                                                         | «No pudimos conectar con la tienda…» + Reintentar                                                                                             |
| 9   | Red cortada             | Modo avión justo después de confirmar el pago                                          | «Pago recibido… confirmando» y Plus aparece al volver la red                                                                                  |
| 10  | Refresco del derecho    | Tras 1 o 2, mirar el Coach y la energía                                                | Activos sin salir de la pantalla                                                                                                              |
| 11  | Reinicio                | Cerrar la app por completo y abrirla                                                   | Plus sigue activo                                                                                                                             |
| 12  | Toques repetidos        | Tocar «Suscribirme» varias veces rápido                                                | Una sola hoja de pago y un solo cobro (el botón queda deshabilitado mientras procesa)                                                         |

Si algún caso falla, mirar en PostHog `store_purchase_error` de esa hora y anotar el `code` y el `underlying`.
