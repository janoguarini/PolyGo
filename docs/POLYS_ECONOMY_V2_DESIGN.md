# Polys v2: economía 50 / 50 / 50 — diseño técnico

**Estado:** D1–D5 aprobadas el 2026-11-29, con un cambio: **el cofre del día sigue dando Polys** (10–20,
5 % de 50) por fuera de los presupuestos. Lo que ve el usuario es sólo 50 / 50 / 50 y el total sobre 150; el
cofre y los hitos pueden sumar más en un día, pero es interno y no se muestra como tal.
Etapas 1–3 hechas; migraciones APLICADAS en producción el 2026-11-29 con el interruptor apagado (ops/polys-v2/README.md): `supabase/migrations/20270119120000_polys_economy_v2.sql`, rollback en
`supabase/rollback/20270119120000_polys_economy_v2.down.sql`, valores en `shared/polysDaily.ts`, pruebas en
`supabase/tests/polysV2.test.mjs`. Falta: build y encender (pasos 5 y 6).

**Principio:** Ranked y lecciones valen lo mismo por separado (50 cada uno). Las misiones (50) premian
combinar. Tope diario de actividad repetible: 150.

---

## 0. Decisiones que necesito de vos antes de implementar

| # | Decisión | Mi recomendación |
|---|---|---|
| D1 | ¿El 150 incluye los **hitos únicos** (unidad terminada, rango de temporada, racha 7/14/30…, logros, compartir, invitaciones, calendario de bienvenida)? | **No.** El 150 es el tope de lo que se gana *todos los días*. Los hitos pasan una sola vez en la vida (o por temporada), se muestran aparte como «Premios especiales» y no se tocan. Si los metemos en el 150, un día que desbloqueás un logro ganarías *menos* por jugar, lo cual se siente como castigo. Si querés el 150 literal, alternativa en §5.4. |
| D2 | **Cofre del día** (10–20 Polys, 5 % de 50) y **bonus semanal** (50 por 5 cofres). | **Aprobado con cambio:** el cofre sigue igual que hoy (con Polys, fuera de los presupuestos, sin mostrarse en el contador del día). El bonus semanal pasa a dar **1 protector de racha** en vez de 50 Polys (si ya tenés 2, nada). |
| D3 | **Misiones diarias de Amigos** (10 + 10 + 15 = 35 Polys/día, hoy fuera de todo tope). | Siguen existiendo como progreso social, **sin Polys**. Si compartieran el presupuesto de misiones, se comerían los 50 y la combinada dejaría de importar. Opcional: sumar «Jugá un amistoso con un amigo» como plantilla de la misión competitiva. |
| D4 | ¿Los **repasos** pagan dentro del presupuesto de lecciones? | **Sí, 5 por repaso, máx. 2 por día**, dentro de los 50. Sin esto, quien terminó su curso (o sólo repasa) no puede ganar nada en la categoría «aprender». Las lecciones repetidas siguen sin pagar. |
| D5 | **Bonus por victoria** en Ranked. | **Sí: 5 por partida válida + 1 si ganás**, tope 50 en Polys (no en partidas). Ganando llegás en ~9 partidas, perdiendo en 10: nadie queda afuera de los 50. |

---

## 1. Auditoría del sistema actual

### 1.1 Piezas

| Pieza | Dónde | Qué hace |
|---|---|---|
| `poly_wallets` | `20261031193836_polys_economy` | Saldo (`check balance >= 0`), `initialized`. La app sólo lee (RLS + `revoke`). |
| `poly_transactions` | mismo | Registro: un movimiento por fila, **único `(user_id, reason, ref)`** → nada se acredita dos veces. `amount = 0` marca «ya contado». |
| `poly_credit` / `poly_debit` | mismo | Únicas funciones que mueven saldo. Sin `execute` para la app. `poly_debit` es un `update … where balance >= x` (atómico). |
| `poly_config()` ↔ `shared/polys.ts` | mismo | Valores espejados; `supabase/tests/polys.test.mjs` compara ambos. |
| `poly_earnings(user, tz)` | mismo + `share_rewards` | **Deriva** lo ganado de lo que la base ya guarda (no del cliente). |
| `sync_polys(tz)` | mismo, editada por `player_xp`, `welcome_polys_after_tutorial` | Bloquea la billetera (`for update`), acredita lo que falte. La app la llama al abrir y tras cada lección/partida (`src/features/polys/api.ts`). |
| Misiones diarias | `20261031014123_daily_missions_streak_freeze` | 3 por día, deterministas por `md5(user:fecha)`: (lecciones \| minutos), (aciertos \| perfecta), (jugar ranked \| ganar ranked). Progreso derivado (`mission_progress`). |
| Cofre | `claim_mission_reward` | Con las 3 misiones, 1 vez por día (`user_mission_rewards`). |
| Misiones de Amigos | `20261104120000_friend_daily_missions` | 3 fijas, cobro manual, `reason 'friend_challenge'`. |
| XP | `20261222120200_player_xp` | Ledger aparte (`xp_events`) con **columna `day` y topes diarios** — el patrón que reutilizo para los presupuestos. |
| Partidas | `server/src/settlement.ts` → `settle_battle` | El servidor de partidas decide resultado y ELO; un bot fuera del cupo de calibración queda `is_ranked = false`. |
| Lecciones | `submit_learning_session` / `learning-session` | Sesión registrada **sólo** si el servidor la planificó y corrigió; `local_date` la calcula la base. |
| Energía | `shared/energy.ts` | Gratis: máx. 5, +1 cada 3 h; sólo completar una lección gasta. Plus: ilimitada. |

### 1.2 Lo que se gana hoy

| Fuente | Monto | Tope | Tipo |
|---|---|---|---|
| Misión diaria | 5 | 3/día | diaria |
| Cofre | 10–20 (5 %: 50) | 1/día | diaria |
| Bonus semanal | 50 | 1/semana | semanal |
| Misiones de Amigos | 10 / 10 / 15 | 1 c/u por día | diaria |
| Victoria ranked | 3 | 5/día | diaria |
| Lección 3★ por primera vez | 2 | **sin tope diario** | por lección |
| Unidad terminada | 20 | **sin tope diario** | por unidad |
| Rango de temporada | 50 … 300 (suma hasta GM: 1.125) | 1 por rango y temporada | hito |
| Racha 7…365 | 25 … 500 | 1 en la vida | hito |
| Logro nivel N | min(10·N, 50) | 1 por nivel | hito |
| Compartir logro | 20 | 1 por logro | hito |
| Invitaciones | 750 (5 amigos) + días de Plus | 1 por hito | hito |
| Bienvenida | 100 + calendario 7 días (200 + skin/marco) | 1 en la vida | onboarding |

Gastos: protector 100 (máx. 2), recuperar racha 250/400, 38 cosméticos por Polys que suman **29.150**.
Reservados sin uso: `season`, `iap`. **No existe** ninguna función de compensación ni de admin que acredite Polys.

### 1.3 Hallazgos

1. **Desbalance que justifica el cambio.** Un jugador sólo-Ranked hoy saca ~30/día (15 victorias + 5 misión + 10 Amigos); uno sólo-lecciones depende de lecciones perfectas (2) y unidades (20). Nada está equilibrado ni hay un tope global.
2. **No hay tope global ni por categoría** en la base; cada fuente tiene su propio límite (o ninguno).
3. **Zona horaria por llamada.** `sync_polys`, misiones y victorias usan la zona que manda la app en cada llamada (`safe_time_zone`). Las victorias ranked se cuentan con `ended_at` en la zona *actual*, el XP con UTC: la misma partida puede caer en días distintos según el sistema.
4. **Las victorias ranked no excluyen nada más que la derrota**: una victoria por abandono instantáneo del rival paga igual. El ELO ya amortigua rivales repetidos (`matchesAgainstOpponentInWindow`), las Polys no.
5. **Lo bueno, que se mantiene:** idempotencia por `(reason, ref)`, la app no puede escribir, todo se deriva de datos del servidor, bloqueo por usuario en `sync_polys`.
6. **Plus no tiene hoy ningún multiplicador de Polys** (verificado). Su única ventaja relevante es la energía ilimitada: como el tope de lecciones recompensadas (5) es igual a la energía máxima gratis (5), **Plus no gana más Polys**. Correcto para tu punto 8.

---

## 2. Diseño final

```
           Lecciones 50        Ranked 50          Misiones 50
           ───────────         ─────────          ───────────
  10 × lección nueva     5 × partida válida   A aprender   10
   5 × repaso (máx 2)   +1 si ganaste         B competir   10
                                              C combinada  30
           └────────────── tope global 150 / día ──────────────┘
  Fuera del tope (una vez en la vida/temporada): hitos (D1)
```

- Un solo registro (`poly_transactions`) y una sola billetera: **no hay sistema paralelo**.
- Cada acreditación diaria pasa por **una** función nueva, `poly_award`, que aplica presupuesto de la fuente y global en la misma transacción.
- Plus: mismos topes. Sin multiplicadores.
- Nada bloquea jugar ni aprender: al llegar al tope se sigue igual, sólo no se acreditan Polys de esa categoría.

---

## 3. Reglas exactas

### 3.1 Día económico

- Lecciones y repasos: el día es `learning_sessions.local_date`, que la base fija al registrar la sesión.
- Ranked: la fecha de `ended_at` en la zona (validada con `safe_time_zone`) de la sincronización que la acredita.
- En los dos casos el día queda **fijo en el registro** (`poly_transactions.day`) al acreditarse y no se recalcula nunca. (No hizo falta guardar una zona por usuario.)
- Reinicio: medianoche local. La UI muestra cuánto falta.
- Por qué basta: con zonas entre UTC−12 y UTC+14, en cualquier instante sólo hay 2 fechas posibles. Cambiar la zona del teléfono puede adelantar a lo sumo un día, y después esos días ya están gastados: el exceso máximo posible es acotado (≈1 día en la vida de la cuenta) y no se puede repetir. Si querés cero, se suma la regla del calendario de bienvenida (20 h entre días nuevos).

### 3.2 Lecciones (`bucket = 'lessons'`, tope 50)

| Evento | Monto | Clave | Condición |
|---|---|---|---|
| Lección nueva | 10 | `reason 'lesson'`, `ref = lesson_id` | La **primera** `learning_sessions` `kind = 'lesson'` de esa lección para el usuario (misma lógica que `lesson_first` del XP). Registrada por el servidor ⇒ realmente completada. |
| Repaso (D4) | 5 | `reason 'review'`, `ref = session_id` | `kind = 'review'` registrada por el servidor, máx. 2 pagos por día. |

- Repetir una lección: 0 (la clave es la lección, no la sesión).
- La 6.ª lección nueva del día se marca como contada con 0 y **no paga después** (si no, el tope diario se esquiva acumulando).
- No se agrega piso de precisión (no toco el sistema de lecciones); se mide (§9) y se decide con datos.

### 3.3 Ranked (`bucket = 'ranked'`, tope 50)

Partida **válida** para Polys (todo lo decide la base con lo que escribió el servidor de partidas):

1. `battles.is_ranked` (excluye práctica, amistosos y bots fuera del cupo, que ya quedan no ranked).
2. `status in ('completed', 'forfeited')`, `ended_at` no nulo, `result` no nulo.
3. El jugador **no abandonó** (`forfeited = false`). Quien abandona no cobra.
4. El jugador **jugó**: `total_answers >= 3`.
5. La partida duró ≥ 20 s (`ended_at − started_at`). Una victoria porque el rival se fue al toque no paga.
6. Contra el **mismo rival humano**: máx. 3 partidas pagas por día. Bots del cupo: cuentan normal (no se pueden arreglar).

Monto: **5 por partida válida, +1 si ganaste**, `reason 'ranked_match'`, `ref = battle_id`. Si queda 3 de presupuesto y la partida vale 6, se acreditan 3 (y se guarda `requested = 6`).
El ELO, el emparejamiento y la liquidación no cambian: esto sólo lee `battles` y `battle_players`.

### 3.4 Misiones (`bucket = 'missions'`, tope 50) — ver §4

Se acreditan solas en `sync_polys` al cumplirse (como hoy), `reason 'mission'`, `ref = fecha:plantilla`.

### 3.5 Tratamiento de lo que ya existe

| Recompensa | Propuesta | Impacto |
|---|---|---|
| `mission` (5 c/u) | Reemplazada por A/B/C (10/10/30). | Más Polys por misión, ahora con tope. |
| `chest` | Sin cambios: 10–20 (5 %: 50), fuera de los presupuestos, no se muestra en el contador. | Ninguno. |
| `weekly` | D2: 1 protector en vez de 50. | −50/semana en Polys. |
| `friend_challenge` | D3: sin Polys. **Revertido 2026-12-05** (migración `20270227120000_friend_missions_pay`, hist 229): vuelven a pagar 10 / 10 / 15 al reclamar, fuera de los presupuestos (como el cofre). | +35/día máx., fuera del 150. |
| `lesson_perfect` (2) | Absorbida por «lección nueva» (10). Deja de acreditarse. | + para todos los que aprenden. |
| `ranked_win` (3, máx. 5) | Reemplazada por `ranked_match`. | Sólo-Ranked pasa de ~15 a 50. |
| `unit`, `rank`, `streak`, `achievement`, `share`, `referral`, `welcome`, `welcome_week` | Sin cambios, fuera del tope (D1). | Ninguno. |
| `shop_*`, `streak_repair` | Sin cambios. | Ninguno. |
| `iap`, `season`, futura compensación | Fuera del tope por definición (dinero real / soporte). Una compensación futura sería una función de admin con auditoría en `admin.audit_log`. | — |

**Saldos existentes:** no se tocan. Nada se recalcula ni se quita. El historial queda como está.

---

## 4. Misiones y rotación diaria

Cada día, 3 misiones, una por ranura, elegidas en forma **determinista** por `md5(user_id:día)` (igual que hoy: nadie puede «re-tirar»):

| Ranura | Recompensa | Plantillas |
|---|---|---|
| A · Aprender | 10 | Completá 2 lecciones · Completá 3 lecciones · Terminá 1 lección sin errores · Hacé 1 repaso · Estudiá 10 minutos |
| B · Competir | 10 | Jugá 2 partidas Ranked · Jugá 3 partidas Ranked · Ganá 1 partida Ranked · (opcional D3) 1 amistoso con un amigo |
| C · Combinada | 30 | 2 lecciones + 2 Ranked · 3 lecciones + 3 Ranked · 2 lecciones + 3 Ranked · 3 lecciones + 2 Ranked · 1 lección sin errores + 2 Ranked |

Reglas:

- **Progreso compartido**: el progreso no se «gasta»; cada misión cuenta lo que ya hiciste hoy (`mission_progress` deriva de los datos). Una lección suma a A y a C a la vez.
- **Sin repetir para dos misiones**: el generador garantiza que C **domina** a A y B cuando miden lo mismo (si A pide *n* lecciones, C pide ≥ *n*; idem Ranked). Completar C deja hechas A y B en la mayoría de los días.
- Para misiones cuentan **todas** las lecciones (también repetidas) y las partidas Ranked válidas (§3.3, mismas reglas): quien terminó el curso puede seguir cumpliéndolas.
- La combinada siempre vale 30 de 50 (60 % del presupuesto de misiones).
- 10 + 10 + 30 = 50: el presupuesto nunca se excede por diseño, y además lo valida `poly_award`.

---

## 5. Ejemplos por perfil (por día)

| Perfil | Actividad | Lecciones | Ranked | Misiones | Total |
|---|---|---:|---:|---:|---:|
| 1 · Sólo lecciones (máx.) | 5 lecciones nuevas | 50 | 0 | A 10 | **60** |
| 1 · Sólo lecciones (típico) | 3 lecciones | 30 | 0 | A 10* | 40 |
| 2 · Sólo Ranked (máx.) | 10 partidas, 5 victorias | 50 (55 → tope) | | B 10 | **60** |
| 2 · Sólo Ranked (típico) | 3 partidas, 1 victoria | 0 | 16 | B 10* | 26 |
| 3 · Combina (máx.) | 5 lecciones + 10 partidas | 50 | 50 | 50 | **150** |
| 3 · Combina (típico) | 3 lecciones + 3 partidas, 1 victoria | 30 | 16 | 50 | 96 |

\* si la plantilla del día es alcanzable con esa actividad.

Lectura: sólo-lecciones y sólo-Ranked son **simétricos (60 / 60)**. Combinar poco (≈20 min) rinde más que exprimir un solo modo — ése es el incentivo pedido, sin que ningún modo sea «inferior».

Nota honesta: los Polys son iguales, el **tiempo** no. 10 partidas Arcade de 60 s ≈ 15 min; 5 lecciones ≈ 20–25 min. Si con datos se ve que Ranked rinde mucho más por minuto, se ajusta a 4 + 1 por victoria con tope 50.

**Comparación con hoy:** el sólo-Ranked pasa de ~30 a 60; el que combina, de ~90–110 (con Amigos, cofre y lecciones sin tope) a 150 como máximo y ~96 en un día típico.

### 5.4 Si querés el 150 literal (alternativa a D1)

Los hitos cuentan contra el global y se recortan; lo que no entra se marca como pagado con 0 (si no, se volvería a pagar). Desventaja grande: el día que subís de rango o cumplís racha de 30 perdés esas Polys. No lo recomiendo.

### 5.5 Sostenibilidad

- Catálogo completo: 29.150 Polys. Al máximo (150/día) son ~195 días; a un ritmo realista (60–100) entre 10 y 16 meses. Razonable para un catálogo de 38 ítems que va a crecer.
- Sumideros actuales chicos (protector 100, máx. 2; racha 250/400). Si el saldo mediano crece sin parar (§9), la palanca es **precios y nuevos ítems**, no bajar las ganancias.
- Objetivo: gastado / generado entre 0,6 y 0,9 por semana.

---

## 6. Cambios de base de datos y RPC

Una migración nueva, más su rollback en `supabase/rollback/`. **Sin `DROP`** de nada existente.

### 6.1 Tablas

```sql
-- Registro: a qué presupuesto y a qué día cuenta cada ganancia (null = fuera del tope / histórico).
alter table public.poly_transactions
  add column bucket text check (bucket in ('lessons', 'ranked', 'missions')),
  add column day date,
  add column requested integer,                       -- monto antes de recortar
  add constraint poly_transactions_bucket_day check ((bucket is null) = (day is null));
-- + 'lesson', 'review', 'ranked_match' en poly_transactions_reason_check (bloque que conserva los motivos existentes, como share_rewards)
create index poly_transactions_user_day_idx on public.poly_transactions (user_id, day) where bucket is not null;

-- Contador del día: O(1), y los CHECK hacen imposible pasarse aunque haya un bug.
create table public.poly_daily_earnings (
  user_id uuid not null references public.profiles (id) on delete cascade,
  day date not null,
  lessons  integer not null default 0 check (lessons  between 0 and 50),
  ranked   integer not null default 0 check (ranked   between 0 and 50),
  missions integer not null default 0 check (missions between 0 and 50),
  check (lessons + ranked + missions <= 150),
  primary key (user_id, day)
);  -- RLS: select del dueño; sin escritura para la app

-- Interruptor (una fila). null = v2 apagada; aplicar la migración no cambia nada para nadie.
create table public.poly_economy_settings (id boolean primary key default true check (id),
  v2_from timestamptz, updated_at timestamptz not null default now());
```

Encender: `update public.poly_economy_settings set v2_from = '<instante>'`. Apagar (rollback inmediato,
sin DDL): `set v2_from = null`. Lo anterior a `v2_from` no paga con las reglas nuevas.

### 6.2 Funciones

| Función | Cambio |
|---|---|
| `poly_config()` + `shared/polys.ts` | Bloque `daily`: topes, montos, reglas de validez Ranked, plantillas. El test espejo se extiende. |
| `poly_award(user, bucket, amount, reason, ref, day)` **nueva, interna** | Con la billetera ya bloqueada: `insert … on conflict do nothing` en el registro (idempotencia) → upsert + `for update` de `poly_daily_earnings` → `granted = least(amount, 50 − fuente, 150 − total)` → guarda `amount = granted`, `requested = amount` → suma al saldo. Si `granted = 0` la fila queda igual (evento contado). |
| `poly_credit` | Rechaza los motivos con presupuesto (`lesson`, `review`, `ranked_match`, `mission`): obliga a pasar por `poly_award`. |
| `poly_earnings` | Nuevas ramas `lesson`, `review`, `ranked_match`, `mission` v2 (devuelve también `bucket` y `day`, con ventana de 7 días y `>= economy_v2_from`). Se quitan `lesson_perfect`, `ranked_win` y `mission` v1. El resto, igual. |
| `sync_polys(tz)` | Misma firma. Actualiza `economy_tz`; acredita en orden cronológico con `poly_award` o `poly_credit`; agrega `daily` a la respuesta (las apps viejas lo ignoran). |
| `daily_missions_for` / `mission_progress` / `get_daily_missions` | Plantillas A/B/C; misiones con varias metas (`goals: [{metric, target, progress}]`); métrica `ranked_valid` con las reglas de §3.3. Misma firma. |
| `get_poly_daily(tz)` **nueva** | `{active, day, resets_at, lessons: {earned, cap}, ranked, missions, total: {earned, cap: 150}, mission_list: [...]}` para la UI; con v2 apagada `{active: false}`. Sólo los tres presupuestos: el cofre y los hitos no aparecen. |
| `claim_mission_reward` | Misma firma; el cofre paga igual que hoy. Con v2, el semanal da protector (`weekly_freeze: true`, `weekly_bonus: 0`). Sigue registrando `user_mission_rewards` (el XP del desafío diario no cambia). |
| `claim_friend_daily_mission` | D3: misma firma, `polys = 0`, sigue marcando la misión como cumplida (hoy lo hace vía `poly_transactions`: pasa a una fila con `amount 0`). |
| `admin_economy_*` (etapa 3) | Lecturas agregadas para el panel Superadmin, con la guardia existente. |

**Puesta en marcha sin ráfaga:** al activarse, `economy_v2_from = now()` por billetera en su primer `sync_polys` v2. Lo anterior no paga con las reglas nuevas (mismo criterio que «sin premios retroactivos» de la etapa 1).

**No se modifica:** ELO, `settle_battle`, servidor de partidas, `submit_learning_session`, energía, XP, tienda.

### 6.3 Cliente

**Etapa 2 hecha (2026-11-29, local):** `DailyEarningsCard` («Polys de hoy») en Misiones y en la Tienda
(se abre tocando el saldo), con los datos que devuelve `sync_polys` en `daily`; misiones A/B/C con
progreso por meta; cofre con «protector semanal»; aviso flotante con «Máximo de X de hoy» al llegar al
tope; misiones de Amigos sin «+0»; textos en los 5 idiomas de interfaz (es neutro, en, pt-BR, it, fr).
Con la v2 apagada nada de esto aparece y todo se ve como hoy. Lo que sigue es la propuesta original:

- `shared/polys.ts`, `shared/missions.ts` (+ textos en `locales/` para los 6 idiomas de interfaz).
- Tarjeta nueva «Polys de hoy» (Inicio/Aprender) con las tres barras y `Total 90 / 150`.
- `DailyRewardCard`: misiones A/B/C con progreso por meta.
- Resultado de Ranked y fin de lección: «+6 Polys · Ranked 36/50» o «Ya ganaste tus 50 Polys de Ranked de hoy — podés seguir jugando».
- `PolysToast`: mensaje de tope alcanzado.
- Apps ya instaladas: según mis notas todavía no hay build pública en tiendas; aun así todas las firmas se conservan y las respuestas sólo agregan campos. Hay que verificar cómo la app vieja dibuja un id de misión desconocido (`missionTitle`) antes del corte.

---

## 7. Riesgos de seguridad y explotación

| Riesgo | Mitigación |
|---|---|
| Solicitudes simultáneas (doble toque, dos dispositivos) | `sync_polys` bloquea la fila de la billetera; `poly_award` además bloquea la fila del día. Los `CHECK` de `poly_daily_earnings` hacen fallar la transacción entera antes que pasarse. |
| Reintentos / doble acreditación | Único `(user_id, reason, ref)`; `ref` = lección, sesión, partida o fecha:plantilla. |
| Cambio de zona horaria | Día fijado en el registro; exceso acotado (§3.1). Opcional: regla de 20 h. |
| Acumular para esquivar el tope | Lo que no entra se marca contado con 0; ventana de 7 días; nada anterior a la activación. |
| Partidas arregladas / dejarse ganar | Abandonar no paga; victoria por abandono temprano no paga (≥ 20 s y ≥ 3 respuestas propias); máx. 3 pagas por día contra el mismo rival; el bonus por ganar es +1, no vale la pena arreglar. |
| Multicuenta | Cada cuenta tiene sus topes y las Polys **no se transfieren** (no hay regalos ni intercambio): granjear en otra cuenta no beneficia a la principal. Las invitaciones ya tienen su antiabuso. |
| Farmear bots | Sólo bots del cupo de calibración (los decide el servidor) y el tope de 50. |
| Lecciones apuradas | Sólo la primera vez por lección, sólo sesiones corregidas por el servidor, energía (gratis). Se mide la precisión de las lecciones pagas. |
| Modificar monedas desde la app | Sin cambios: tablas sin escritura para `authenticated`, funciones internas sin `execute`, la app nunca manda montos. |
| Ganancias fuera del tope por error de código | `poly_credit` rechaza los motivos con presupuesto; test que recorre todas las funciones que llaman a `poly_credit`. |
| Auditoría | Cada movimiento con `reason`, `ref`, `bucket`, `day`, `requested`, `amount`, `created_at`. Se puede reconstruir el saldo (`sum(amount)`) y por qué se recortó algo. |

---

## 8. Plan de pruebas

Todo local (mismo esquema de `supabase/tests/*.test.mjs` y ensayo con `psql -f` sobre una base local), nunca en producción.

1. **Espejo de configuración**: `shared/polys.ts` ↔ `poly_config()` (topes, montos, plantillas).
2. **Topes**: 6 lecciones nuevas → 50 y la 6.ª con 0; 11 partidas → 50; recorte parcial (`requested 6`, `amount 3`); global 150 con las tres al máximo.
3. **Idempotencia**: `sync_polys` repetido 10 veces = mismo saldo; misma partida/lección no paga dos veces; lección repetida = 0.
4. **Concurrencia**: dos conexiones llamando `sync_polys` a la vez con eventos pendientes → nunca > 50 por fuente (con `pg_sleep` dentro de la transacción para forzar el cruce).
5. **Zona horaria**: alternar UTC−12/UTC+14 entre llamadas → exceso total ≤ cota calculada; día fijado no cambia al cambiar la zona.
6. **Validez Ranked**: matriz abandono propio / del rival temprano y tardío / < 3 respuestas / bot del cupo / bot fuera del cupo / amistoso / práctica / 4.ª partida contra el mismo rival.
7. **Misiones**: rotación determinista; C domina a A y B en todas las combinaciones de plantillas (test exhaustivo sobre las 5 × 4 × 5); progreso compartido; repetidas cuentan para misiones y no para lecciones.
8. **Compatibilidad**: firmas y formas de respuesta de `sync_polys`, `get_daily_missions`, `claim_mission_reward`, `claim_friend_daily_mission`; hitos siguen pagando igual; saldos previos intactos; sin ráfaga en la activación.
9. **Plus**: cuenta Plus con 20 lecciones → 50.
10. **Permisos**: `authenticated` no puede ejecutar `poly_award`/`poly_credit` ni escribir tablas.
11. **Cliente**: jest de las tarjetas y textos; `npx expo lint` y `npx tsc --noEmit`.
12. **QA en iPhone** (con tu build): toasts, tarjeta «Polys de hoy», tope alcanzado, cambio de día.

---

## 9. Métricas

**Etapa 3 hecha (2026-11-29, local):** `public.admin_economy(from, to, filters)` en
`supabase/migrations/20270119120100_polys_economy_metrics.sql` (guardia de superadmin, sin cuentas internas,
pruebas en `supabase/tests/polysEconomyMetrics.test.mjs`) y la sección **Economía** del panel
(`admin/src/pages/Economy.tsx`). PostHog: `polys_earned` (lo acreditado por categoría y lo acumulado del
día, sin refs) y `daily_cap_reached` (`bucket`, `day_total`), sólo con la v2 encendida
(`src/features/polys/analytics.ts`). El «día» de las métricas con presupuesto es el día económico del
usuario; fuera de presupuesto y gastos van por fecha de Buenos Aires, como el resto del panel.

Excluyendo `admin.internal_accounts`, por día económico. Todo sale del registro (no hace falta tabla de fotos):

| Métrica | Cálculo |
|---|---|
| Polys por usuario activo y día | `sum(amount) filter (bucket is not null)` / usuarios con actividad ese día (`learning_sessions` ∪ `battles`), y la mediana. |
| % que llega a cada tope | `poly_daily_earnings` con `lessons = 50` (idem ranked, missions, total = 150) / usuarios activos. |
| % que usa ambos modos | usuarios con lección/repaso **y** Ranked válida el mismo día / activos (por actividad, no por Polys). |
| % de combinadas cumplidas | filas `mission` con `ref` de la ranura C / activos. |
| Gastado vs. generado | `sum(-amount) where amount < 0` / `sum(amount) where amount > 0`, por semana y por motivo. |
| Saldo | saldo acumulado por usuario al cierre de cada día (suma corrida del registro): mediana, p90, p99. |
| Ranked por minuto vs. lecciones por minuto | Polys / (duración de sesiones o partidas) por fuente: valida la nota de §5. |

Además, eventos de PostHog (ya integrado): `polys_earned {bucket, amount, requested}` y `daily_cap_reached {bucket}`. Se muestran en el panel Superadmin (`admin_economy_*`).

Antes de activar, conviene correr 3 consultas de **sólo lectura** en producción para la línea de base (Polys por usuario y día de las últimas 4 semanas, por motivo; saldo mediano; gastado/generado). Necesitan tu autorización.

---

## 10. Plan por etapas

| Etapa | Qué | Toca producción |
|---|---|---|
| 0 | Aprobás D1–D5 y este diseño. | No |
| 1 | Migración + rollback + `shared/` + pruebas SQL locales (§8.1–10). | No |
| 2 | Cliente: tarjeta «Polys de hoy», misiones A/B/C, toasts, textos en 6 idiomas; lint, tsc, jest. | No |
| 3 | Métricas: `admin_economy_*` y eventos PostHog. | No |
| 4 | Paquete de aplicación: prechequeo, migración con la economía v2 **apagada** (`sync_polys` se comporta como hoy hasta la fecha de activación), build, activación a medianoche, postchequeo, rollback probado. | Sí — **sólo con tu autorización explícita en cada paso** |
| 5 | Dos semanas de medición; ajuste de montos o precios con datos. | Según lo que decidas |
