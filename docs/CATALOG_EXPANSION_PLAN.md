# Expansión del catálogo — auditoría y propuesta

**Estado (2026-11-29):** auditoría y propuesta. No se cambió código, base ni producción.

## 1. Auditoría: lo que ya existe

| Pieza | Dónde | Estado |
|---|---|---|
| Catálogo | `shared/cosmetics.ts` ↔ `cosmetic_items` (test `shop.test.mjs` compara) | Skins, marcos y fondos; rarezas free/common/rare/epic/legendary/mythic/exclusive/limited; orígenes free/polys/plus/referral/event/rank/season/premium |
| Disponibilidad | `cosmetic_items.is_available` | **Sin arte = no se vende, no se equipa y la app lo muestra «No disponible».** Es la única razón por la que están apagados los 9 |
| Retirados | `is_retired` | Quien los tiene los conserva |
| Compra | `buy_cosmetic` | Sólo `source = 'polys'`, con precio, disponible y no retirado; descuenta con `poly_debit` (atómico, sin saldo negativo); una vez por ítem (PK `user_id, item_id`) |
| Equipar | `equip_cosmetic`, `cosmetic_unlocked`, trigger `profiles_guard_skin` | Valida en el servidor; skins en `profiles.avatar_id` (viajan a todas las pantallas y a Ranked sin cambios) |
| Plus | `has_plus`, `profiles.suspended_cosmetics` | Exclusivos Plus se equipan sólo con Plus activo; al vencer se suspenden (no se borran) y vuelven solos al renovar |
| Exclusivos no vendibles | `cosmetic_items_exclusive_check` | `exclusive` ⇔ origen plus/referral, y sólo `polys` tiene precio: **la base ya impide vender premios de invitación o Plus** |
| Invitaciones | `refresh_referrals`, `referral_attributions`, `referral_rewards`, `user_badges` | **Ya entrega** a los 5 amigos la skin Explorador Social y a los 10 la skin Leyenda del Equipo + marco Leyenda (más insignias y días de Plus). Invitación válida = email verificado + onboarding + 1 lección o repaso real; anti-abuso: no a uno mismo, sólo cuentas nuevas, referente más antiguo, una atribución por invitado, premios una sola vez (PK). Progreso visible en `invite-friends.tsx` |
| Insignias | `user_badges` (check: recruiter, ambassador, elite_inviter) | Hoy son chips de texto en el perfil |
| Rachas | `achievement_metrics().best_streak_days` (sale de `user_daily_activity` + protectores, escrita por el servidor) | Hitos 7/14/30/50/100/365 pagan Polys una vez |
| Temporadas | `seasons` (scheduled/active/finished), `rating_history` | Polys al **alcanzar** cada rango; **no hay cierre de temporada** que premie el resultado final |
| Nivel completado | lógica de `claim_share_reward` (12 unidades publicadas del idioma y nivel, todas sus lecciones hechas) | Reutilizable tal cual para skins por idioma |
| Estados en la app | `src/features/cosmetics/state.ts` | equipped / unlocked / buy / locked (plus, referral, event, rank, season, missing_art) |

**Conclusión:** la Fase 1 y la Fase 2 no necesitan lógica nueva: necesitan el **arte**. Al cargar cada imagen
y prender `is_available`, los 9 pasan solos a su estado real (comprable o recompensa), y quien ya ganó
los premios de invitación los puede equipar al instante (ya los tiene en su inventario).

## 2. Los 9 objetos

| Objeto | Tipo · rareza | Desbloqueo | Archivo que falta (mismo formato que los actuales) |
|---|---|---|---|
| Samurái | skin · épica | 850 Polys | `Zorro Samurai.png` — 384 × 384 (o más grande, cuadrado), fondo transparente |
| Guardián | skin · legendaria | 1.300 Polys | `Zorro Guardian.png` |
| Omega | skin · mítica | 2.000 Polys | `Zorro Omega.png` |
| Explorador Social | skin · exclusiva | 5 invitaciones (ya se entrega) | `Zorro Explorador Social.png` |
| Leyenda del Equipo | skin · exclusiva | 10 invitaciones (ya se entrega) | `Zorro Leyenda del Equipo.png` |
| Diamante | marco · legendario | 1.100 Polys (ver §6) | `Marco Diamante Tienda.png` — 512 × 468, centro transparente. **Distinto** del de rango |
| Leyenda | marco · exclusivo | 10 invitaciones (ya se entrega) | `Marco Leyenda.png` |
| Evento | marco · edición limitada | Evento | `Marco Evento.png` |
| Templo | fondo · legendario | 1.100 Polys (ver §6) | `Fondo Templo.png` — 1200 × 400 (3:1) |

Revisé la raíz del proyecto, Descargas, Escritorio, Imágenes y Documentos: **ninguna de las 9 existe.**
Las dos de Descargas sin asignar no se usan: el zorro dorado es de otro estilo (2D) y el morado es el ícono.

## 3. Assets para las expansiones (§4 del pedido)

| Objeto | Archivo |
|---|---|
| Insignia Reclutador | `Insignia Reclutador.png` — 256 × 256, fondo transparente |
| Insignia Embajador | `Insignia Embajador.png` |
| Insignia Invitador Élite | `Insignia Invitador Elite.png` |
| Marco racha 30 días | `Marco Racha 30.png` — 512 × 468, centro transparente |
| Marco racha 100 días | `Marco Racha 100.png` |
| Marco racha 365 días | `Marco Racha 365.png` |
| Skin Zorro Francés (Francés A2) | `Zorro Frances.png` — 384 × 384 |
| Skin Zorro Británico (Inglés B2) | `Zorro Britanico.png` |
| Skin Zorro Italiano (Italiano A2) | `Zorro Italiano.png` |
| Skin Zorro Chino (Chino A2) | `Zorro Chino.png` |
| Fondo Plus | `Fondo Plus Diamante.png` — 1200 × 400 |
| Temporada (primera) | `Marco Temporada 1.png` + `Insignia Temporada 1 Oro.png` / `… Diamante.png` / `… Gran Maestro.png` (según §5.C) |

## 4. Propuesta de migración (una, incremental, sin borrar nada)

Todo con el patrón de la casa: espejo en `shared/` + test que compara, funciones `security definer`
sin `execute` para la app salvo las de lectura, recompensas derivadas de datos del servidor e
idempotentes por clave primaria.

1. **Orígenes nuevos** en `cosmetic_items.source` y `user_cosmetics.source`: `streak`, `course`
   (`season` ya existe). Extender `cosmetic_items_exclusive_check` para que streak/course/season también
   sean «no vendibles» (hoy exclusive ⇔ plus/referral).
2. **Ítems nuevos** en `cosmetic_items` con `is_available = false` hasta tener el arte: 3 marcos de
   racha, 4 skins de idioma, fondo Plus, ítems de la temporada 1.
3. **Reglas de desbloqueo configurables** — `cosmetic_reward_rules()` (espejo de `shared/cosmeticRewards.ts`):
   `{item, kind: 'streak', days}` · `{item, kind: 'course', language, level}` · ampliar = agregar una fila,
   sin tocar la arquitectura.
4. **`sync_cosmetic_rewards()`** (la app la llama al abrir y al terminar una lección, como `sync_polys`):
   inserta en `user_cosmetics` lo que corresponda según `best_streak_days` (servidor) y niveles completos
   (misma consulta que `claim_share_reward`); `on conflict do nothing` ⇒ nunca dos veces. Devuelve lo nuevo
   para el aviso «¡Desbloqueaste…!». No toca los Polys de racha (siguen igual).
5. **Insignias**: ampliar el check de `user_badges.badge_id` y `source` (streak, season, course) sin
   cambiar las 3 actuales; el arte va en la app (`assets/profile/badges/`).
6. **Temporadas**: tabla `season_rewards (season_id, min_tier, item_id | badge_id)` y función
   `close_season(p_season)` sólo para el servidor/admin: marca la temporada `finished` y entrega a cada
   jugador lo de su **rango final** (último `rating_after` de la temporada en su mejor idioma), una vez
   (PK). Configurar una temporada nueva = insertar filas.
7. **Fondo Plus**: un ítem `source = 'plus'`, `rarity = 'exclusive'`: ya funciona con la lógica existente
   (sólo con Plus activo, suspendido al vencer, vuelve al renovar). No requiere código nuevo.
8. **Evento**: `frame_event` con `source = 'event'` ya existe; se agrega `event_windows (item_id, starts_at,
   ends_at)` y `claim_event_item()` que sólo entrega dentro de la ventana activa (prender/apagar = cargar o
   cerrar una ventana).

Cliente: estados «Próximamente» (hoy «No disponible»), «Recompensa de invitación», «Recompensa de racha»,
«Recompensa de idioma», «Recompensa de Ranked», «Exclusivo Plus», con el requisito y el progreso
(p. ej. «Racha 18 / 30»); insignias ilustradas en el perfil; aviso de desbloqueo; badge de rareza con
color por categoría (ya existe `RARITY_COLORS`).

## 5. Decisiones que necesito

- **A. Precios de Diamante y Templo:** hoy los legendarios a la venta cuestan 1.300–1.500 y los épicos hasta
  850. A 1.100 quedarían como los legendarios más baratos. Recomiendo **1.300** para los dos (mismo
  escalón que Guardián, Dragón y Rey). No toco los precios existentes.
- **B. Marcos de racha:** ¿rareza «exclusivo» (como invitaciones) o una nueva «logro»? Recomiendo exclusivo.
- **C. Temporada:** ¿premio por **rango final** (recomendado: premia mantener el nivel) o por el pico?
  ¿Desde qué rango? Propuesta: marco de temporada desde Oro, insignia distinta en Oro, Diamante y Gran Maestro.
- **D. Skins por idioma:** confirmar la lista inicial (Francés A2, Inglés B2, Italiano A2, Chino A2) y si
  también Portugués y Español.

## 6. Economía

- Ganancia gratis (economía v2 encendida): tope visible 150/día; realista 60–100/día + cofre (~17) +
  hitos ocasionales.
- Catálogo a la venta hoy: 20 ítems, 15.950 Polys. Con los 5 nuevos: 25 ítems, 22.300 (con 1.300 en
  Diamante y Templo: 22.700).
- Tiempo gratis por objeto (a 80/día): común ~2–3 días · raro ~5–6 · épico ~8–11 · legendario ~16–19 ·
  mítico ~25. Es sano: lo común se consigue rápido; míticos y legendarios son metas de 3–4 semanas.
- Comprar: el pack de 1.150 (US$ 4.99) cubre un épico; un legendario (1.300) pide 1.150 + 200 o el de
  2.400; un mítico (2.000), el de 2.400. Los packs encajan con los escalones.
- **Para no devaluar los Polys:** los premios gratis nuevos (racha, idioma, temporada, invitaciones) son
  **objetos exclusivos, no Polys**; no agregan moneda. Los aspiracionales que justifican pagar son míticos y
  legendarios rotativos (sugerencia: «destacado de la semana» con un legendario, ya previsto en POLYS.md).
- Medición: panel Superadmin → Economía (gastado/generado, saldo mediano) antes de tocar precios.

## 7. Pruebas a agregar

`shop.test.mjs` (catálogo ↔ shared con los ítems nuevos; exclusivos sin precio), test de
`sync_cosmetic_rewards` (racha con y sin protector, no duplica, no por seleccionar idioma), `close_season`
(rango final, una vez, nada a temporadas activas), evento fuera de ventana, fondo Plus con Plus vencido y
renovado; jest de estados y textos en 5 idiomas.

## 8. Requiere autorización

Aplicar la migración (§4) y prender `is_available` de cada objeto cuando llegue su arte. Ejecutar
`close_season` al terminar cada temporada.

---

## 9. Implementación local (2026-11-29)

Aprobado sólo en local. Nada aplicado en producción.

**Assets:** los 25 PNG del ZIP `PolyGo_catalogo_assets_generados.zip`, auditados (tamaño, alfa, centro de
marcos, márgenes) y limpiados con `scripts/clean-catalog-art.cjs` (sólo vuelve transparentes restos de la
hoja: títulos, rayas, pedazos del vecino y el damero gris del centro de los marcos; no redibuja). En
`assets/profile/{avatars,frames/cosmetic,frames/exclusive,badges,backgrounds}` como PNG (no había conversor
a WebP: ~6 MB en vez de ~2; convertir es opcional). Hueco de cada marco medido con
`scripts/measure-frame-hole.cjs`.

**Requieren corrección de arte (primera versión generada):**
- Marco Racha 100: un fragmento de texto («(c») pegado al brillo, arriba a la derecha.
- Insignias Temporada 1 (Oro, Diamante, Gran Maestro): algo borrosas (escaladas); el texto cortado de
  abajo se limpió.
- Todos los marcos: bordes internos algo irregulares por el recorte; conviene revisarlos en el teléfono
  con un avatar adentro.
- Skins, fondos e insignias de invitación: bien.

**Catálogo:** los 9 objetos activados; Diamante Tienda y Templo a 1.300; 10 nuevos (5 skins de idioma, 3
marcos de racha, marco Temporada 1, fondo Plus Diamante). Marco Diamante combina con Titán y Diamante.

**Base:** `supabase/pending/20270121120000_catalog_rewards.sql` (+ rollback). Pruebas:
`catalogRewards.test.mjs` 11/11; tienda, compatibilidad e invitaciones 42/42; jest 818/818 + 24 de
cosméticos. `profile.test.mjs` ya fallaba antes (contenido duplicado), igual con y sin esta migración.

**Notas:** en la base de pruebas sólo hay publicados los A1 (y el A2 de inglés); la prueba de idioma publica
Italiano A2 localmente. En producción, verificar en el prechequeo que los niveles de las reglas (fr/it/pt/zh
A2, en B2) tengan 12 unidades publicadas; si no, esas skins quedan como «Recompensa de idioma» sin poder
ganarse todavía.

**Para producción (con autorización):** prechequeo de solo lectura (constraints, temporada 1 = primera
temporada, niveles publicados) → aplicar la migración → build (assets nuevos) → al terminar la temporada,
`select public.close_season(<id>);` como servicio → para un evento, insertar una fila en `event_windows`.

### Prechequeo de producción (2026-11-29, solo lectura) y decisiones

Sin conflictos: restricciones iguales a las que reemplaza la migración, los 9 objetos existen apagados y
nadie los tiene, los 10 nuevos no existen, posiciones 60–75 libres, tablas y funciones nuevas inexistentes,
niveles de las reglas publicados (fr/it/pt/zh A2, en B2 en 4 cursos). Última migración en prod:
`20270119120100_polys_economy_metrics`.

- **Temporada 1 = Temporada Beta** (id 1; desde el 2026-12-31 se llama «Temporada 1» y termina el 2027-06-01 23:59:59 hora de Buenos Aires: `20270502120000_season_1`, aplicada): decidido (A). Al cerrarla con
  `close_season(1)` se entregan el marco y las insignias «TEMPORADA 1».
- **Regla de idioma por curso:** la skin pide TODAS las unidades publicadas del nivel en un mismo curso (y al
  menos 12). Mezclar cursos (inglés desde es/pt/it/fr) no suma, y Francés A2 pide sus 13.
  `level_course_progress()` reemplaza a `completed_level_units()`; `sync_cosmetic_rewards` devuelve también
  `course_totals` (la meta que muestra la app). Pruebas: catalogRewards 13/13.

### Aplicada en producción (2026-11-29)

`ops/catalog-c3/apply-20270121120000.sql` (guardia + migración + historial, una transacción) con `psql -f`.
Historial 178 → 179. Postchequeo `ops/catalog-c3/postcheck.sql` 14/14; humo de `sync_cosmetic_rewards`
dentro de una transacción con ROLLBACK (metas 13/12, nada entregado). Ensayo local:
`node --import tsx ops/catalog-c3/rehearse.mjs`. La migración pasó a `supabase/migrations/`.
Falta: build (assets nuevos) y, al terminar la Temporada Beta, `select public.close_season(1);` como servicio.
