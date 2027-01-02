# Sistema de rangos y ELO

Fuente de verdad: [`shared/ranking.ts`](../shared/ranking.ts). Tests: `shared/__tests__/ranking.test.ts`.
Si cambiás un valor, actualizá este documento y los `CHECK` de la base de datos que correspondan (piso de rating).

## Parámetros

| Parámetro      | Valor                                                                                                 |
| -------------- | ----------------------------------------------------------------------------------------------------- |
| Rating inicial | 100, oculto: el jugador está **sin posicionar** hasta su primera victoria                             |
| Piso de rating | 100 (también `CHECK (rating >= 100)` en SQL)                                                          |
| K base         | 32, multiplicado por el rango del jugador (ver «Escalera v2»)                                         |
| Sin posicionar | 0 victorias: perder o empatar no mueve el rating; la primera victoria lo posiciona (~115, Bronce III) |
| Redondeo       | `Math.round` sobre el delta                                                                           |

## Fórmula

```
Expected_A = 1 / (1 + 10^((R_B − R_A) / 400))
Sorpresa  = S_A − Expected_A
M_rango    = winMultiplier del rango de A si Sorpresa > 0 · lossMultiplier si < 0 · 1 si = 0
Delta_A    = round(K × multiplicador_repetición × M_rango × Sorpresa)
R_A'       = max(100, R_A + Delta_A)
S = 1 victoria · 0.5 empate · 0 derrota
```

El rango que cuenta es el de **antes** de la partida. Entre rangos distintos ya no es de suma cero: abajo entra rating al sistema (se gana más de lo que se pierde) y arriba sale, que es lo que hace que cada rango cueste más que el anterior. Si uno está sin posicionar y pierde, no pierde rating aunque el rival gane: es intencional para que nadie arranque frustrado.

En la base: `ranked_rating_after()` (RPC viejas sin servidor), con los multiplicadores de `public.rank_tiers()`. El servidor de partidas (`server/src/settlement.ts`) aplica la misma fórmula con `computeRatingChange`, incluido "sin posicionar" (`isPlaced`); `settle_battle` guarda lo que calcula el servidor. Un test (`supabase/tests/rankedLadderV2.test.mjs`) compara las dos implementaciones en ~3.500 casos.

## Escalera v2 (2026-11-28): ganar menos y perder más al subir

| Rango        | Desde | Ancho | Victoria pareja | Derrota pareja | % de victorias para no bajar |
| ------------ | ----- | ----- | --------------- | -------------- | ---------------------------- |
| Bronce       | 0     | 300¹  | +26 (×1,6)      | −8 (×0,5)      | 24 %                         |
| Plata        | 400   | 300   | +21 (×1,3)      | −12 (×0,75)    | 37 %                         |
| Oro          | 700   | 300   | +18 (×1,1)      | −15 (×0,95)    | 46 %                         |
| Platino      | 1000  | 600   | +16 (×1)        | −17 (×1,05)    | 51 %                         |
| Esmeralda    | 1600  | 600   | +14 (×0,9)      | −22 (×1,4)     | 61 %                         |
| Diamante     | 2200  | 600   | +12 (×0,75)     | −30 (×1,9)     | 72 %                         |
| Maestro      | 2800  | 600   | +9 (×0,55)      | −35 (×2,2)     | 80 %                         |
| Gran Maestro | 3400  | —     | +7 (×0,45)      | −36 (×2,25)    | 83 %                         |

¹ Desde el piso de 100.

Partidas que hacen falta para pasar cada rango según el % de victorias (esperanza, sin rachas):

| Rango     | 78 % | 72 %  | 65 % | 55 % | 35 % |
| --------- | ---- | ----- | ---- | ---- | ---- |
| Bronce    | 16   | 19    | 22   | 29   | 80   |
| Plata     | 22   | 26    | 32   | 50   | baja |
| Oro       | 29   | 36    | 49   | 106  | baja |
| Platino   | 68   | 88    | 133  | 484  | baja |
| Esmeralda | 95   | 146   | 395  | baja | baja |
| Diamante  | 225  | 4.687 | baja | baja | baja |
| Maestro   | baja | baja  | baja | baja | baja |

## Modo de juego: Word Rush

Ranked tiene **un único modo, Word Rush**: una partida de **60 s** que mezcla cuatro formatos (Swipe Battle, Connect Battle, Sentence Rush y Audio Blitz). El servidor decide qué formato viene (rotación ponderada en `shared/arcade.ts`, `KIND_ROTATION`), la secuencia es la misma para los dos jugadores y la partida termina sólo por el reloj. Puntos, combo y Frenesí: `arcadeScore` (diseño en [RANKED_ARCADE.md](RANKED_ARCADE.md); «Arcade» es el nombre interno del motor, nunca un modo visible).

El rating se calcula igual que siempre: sólo importa quién ganó (más puntos) con la fórmula de arriba. El protocolo y la transición desde el formato clásico de 75 s están en [BATTLE_PROTOCOL.md](BATTLE_PROTOCOL.md).

## Anti-farming: rival repetido

Partidas ranked contra **la misma cuenta** en las últimas 24 h (contando la actual):

| Partida nº | Multiplicador de K                            |
| ---------- | --------------------------------------------- |
| 1–2        | 1                                             |
| 3–4        | 0.5                                           |
| 5+         | 0 (no mueve rating; sí queda en el historial) |

## Partidas contra bots: calibración y sin ELO

Con el servidor de partidas (`server/`), Ranked siempre se puede jugar:

- **Bot a los 3 s:** si en `BOT_CONFIG.afterMs` (3 s, temporizador exacto por jugador desde que entró a la cola) no aparece una persona compatible, el servidor arma la partida contra un bot. Una persona que llega antes del plazo tiene prioridad, y nadie queda en dos partidas (ver BATTLE_PROTOCOL, «Cola»).
- **Rating del bot:** el del jugador ± 40 (`pickBot`). Su habilidad sale de `botSkill(rating)`, una curva continua sin saltos entre rangos.
- **Calibración:** las primeras **3** partidas contra bots de cada usuario **en cada idioma** mueven el ELO, contra el rating asignado al bot. Ayudan a ubicar al jugador nuevo. Tope: `BOT_CALIBRATION.ratedGames` en `shared/bots.ts`, espejo SQL `public.bot_calibration_limit()` (un test compara).
- **Lo cuenta la base**, no la app: `start_bot_battle_v2` bloquea el rating del jugador y cuenta las partidas ranked contra bots no canceladas de ese idioma (`bot_calibration_used`), **incluidas las del flujo viejo sin servidor y las abandonadas**. Una partida cancelada antes de empezar no consume cupo; reintentar el inicio con el mismo id no consume dos veces.
- **Después del cupo:** el bot sigue entrando a los 3 s, pero la partida es **sin ELO** (`rating: 'unrated'`, `is_ranked = false`). Se guarda con su resultado (historial, identificada como partida contra bot), pero `settle_battle` no cambia el rating, las partidas jugadas ni los logros. La app la muestra como «Word Rush · sin ELO» y no muestra ningún cambio de ELO.
- Contra una persona no se consume cupo.

**Cómo juega el bot** (`shared/arcadeBot.ts`): forma del día, dificultad por formato (Swipe le resulta más fácil que Sentence Rush), rachas, errores que suelen tardar más, demora de feedback entre desafíos y nunca más rápido que lo que el servidor acepta de una persona. Las rachas están centradas en su precisión base: en promedio acierta lo de su rating (±2,5 puntos, verificado por simulación), así que el ELO contra el bot mide lo mismo que antes.

**Rival a tu altura y vara por rango** (`shared/botPacing.ts`): con historial, el bot apunta a la mediana de tus últimas 10 partidas × el factor del rango, entre el piso y el tope del rango, con variación entre partidas.

- Piso (`tierFloorScore`): sólo en Oro, 5.500 puntos. Sin historial, en Oro el bot apunta al piso.
- Tope (`tierCapScore`, provisorio): Platino 12.500 · Esmeralda 13.500 · Diamante 15.000 · Maestro 16.000 · GM 18.000 puntos. El bot apunta a tu puntaje habitual o al tope, lo que sea menor: nunca pide superarte y, si jugás mejor que tu rango, ganás más de la mitad. Sin tope, todos ganarían la mitad y nadie pasaría de Platino.
- Sin el piso, el bot se adaptaba a cualquiera: si un A1 llegaba a Oro y su puntaje caía con el contenido difícil, el bot bajaba con él y volvía a dejarlo ganar. Con el piso, quien no tiene el nivel no se sostiene.
- Factor por rango (2026-12-28): Bronce 0,65 · Plata 0,70 · Oro 0,85 · Platino en adelante 1. En la tercera partida el factor es como mucho 0,45 y en la cuarta 0,55.
- Simulación (`server/test/botPacing.test.ts`, motor real): con la variación real de las personas se gana ~86 % en Bronce y ~88 % en Plata. Desde Platino, quien hace 10.000 puntos gana ~55 % en todos los rangos; quien hace 20.000, ~94 % en Platino, ~90 % Esmeralda, ~87 % Diamante, ~83 % Maestro y ~76 % GM. Un jugador débil (≈ 3.500 puntos) gana ~95 % en Bronce y ~1 % en Oro.
- Recalibrar los topes con el puntaje mediano real por rango apenas haya datos.

Las builds anteriores (formato clásico, protocolo 2) también reciben el bot a los 3 s y la partida sin ELO fuera del cupo; la oferta «Practicar contra un bot» que tenían tras 30 s ya no llega a mostrarse. Sin servidor (flujo viejo, hasta revocar sus RPC: ver DEPLOYMENT.md), las partidas contra bots siguen moviendo el ELO sin cupo.

## Tiers y divisiones

| Tier         | Rating mínimo | Divisiones (III → II → I)          |
| ------------ | ------------- | ---------------------------------- |
| Bronce       | 0             | III < 200 · II 200–299 · I 300–399 |
| Plata        | 400           | III 400 · II 500 · I 600           |
| Oro          | 700           | III 700 · II 800 · I 900           |
| Platino      | 1000          | III 1000 · II 1200 · I 1400        |
| Esmeralda    | 1600          | III 1600 · II 1800 · I 2000        |
| Diamante     | 2200          | III 2200 · II 2400 · I 2600        |
| Maestro      | 2800          | sin divisiones                     |
| Gran Maestro | 3400          | sin divisiones                     |

Son números redondos desde la 1.1.0 (migración `20270520120000_rank_round_numbers`, **pendiente**): antes Oro empezaba en 750, Platino en 1150, Diamante en 2100, Maestro en 2650 y Gran Maestro en 3250. Cambiar los mínimos no es subir de rango: la base mira lo anterior al cambio con los números de antes (`rank_tiers_changed_at()`), así que no aparecen subidas viejas en la actividad de amigos ni salen avisos. La curva de habilidad del bot (`BOT_CONFIG.skillCurve`, `public.bot_skill`) tiene sus propios puntos y no sigue a los rangos.

Un usuario nuevo se muestra **"Sin posicionar"** (sin número de ELO, fuera de la clasificación) hasta ganar una partida; entonces entra en **Bronce III**. El logro "Escalador" (rango máximo) también cuenta recién al posicionarse.

## Reglas de liquidación (implementadas en Fase 4: `server/src/settlement.ts` + `settle_battle`)

- El rating lo calcula **sólo el servidor de partidas**; el cliente no tiene privilegios de escritura sobre `player_ratings` ni `rating_history` (testeado con RLS). El cliente sólo envía qué opción eligió o qué escribió: corrección, tiempo y puntos los decide el servidor. **Salvedad:** mientras el flujo viejo sin servidor siga habilitado, sus RPC (`finish_bot_match`, `finish_human_match`) aceptan el puntaje que informa el teléfono.
- "Sin posicionar" también en el servidor: `battle_settlement_context_v2` devuelve las victorias y la liquidación usa `placed`.
- `rating_history` tiene `UNIQUE (user_id, battle_id)`: una partida no puede liquidarse dos veces para un jugador (testeado).
- Partidas canceladas: no generan filas en `rating_history`.
- Abandono: se liquida como derrota del que abandona (ver BATTLE_PROTOCOL).
- Temporadas: el historial nunca se borra; `season_id` agrupa filas por temporada.

## Rango ≠ nivel de idioma

El rating mide desempeño en Word Rush. El progreso lingüístico (lecciones, palabras dominadas, habilidades) se mide en tablas separadas (Fase 2/3) y nunca se deriva del ELO.

## Palabras según el rango

**Fase 2 de la escalera (2026-11-29): en Ranked el contenido lo decide el RANGO, no lo desbloqueado en Aprender.** Un Oro ve mayormente A2/B1 aunque no haya llegado a esas unidades: así el rango mide cuánto sabés y un A1 no se sostiene arriba. Entra sólo contenido **publicado** del curso principal del idioma (nada sin publicar ni de rutas no habilitadas). Los amistosos y la práctica siguen con el filtro de unidades de las fases C.7/C.8 (`rush_common_unit_ids`).

Mezcla de niveles por rango (`RANKED_LEVEL_MIX` en `shared/wordRush.ts`; espejo SQL sin pesos: `public.rush_levels`, migración pendiente `20270117120000_ranked_level_mix`):

| Rango        | Mezcla                          | Frases     | Distractores       |
| ------------ | ------------------------------- | ---------- | ------------------ |
| Bronce       | A1 100 %                        | 3–6 fichas | cualquiera         |
| Plata        | A1 60 % · A2 40 %               | 3–6        | cualquiera         |
| Oro          | A1 10 % · A2 50 % · B1 40 %     | hasta 8    | mismo nivel/unidad |
| Platino      | A2 20 % · B1 50 % · B2 30 %     | hasta 8    | mismo nivel/unidad |
| Esmeralda    | B1 35 % · B2 50 % · C1 15 %     | hasta 8    | mismo nivel/unidad |
| Diamante     | B2 45 % · C1 40 % · dichos 15 % | hasta 8    | mismo nivel/unidad |
| Maestro      | B2 25 % · C1 55 % · dichos 20 % | hasta 8    | mismo nivel/unidad |
| Gran Maestro | B2 15 % · C1 55 % · dichos 30 % | hasta 8    | mismo nivel/unidad |

- **Pesos de verdad:** cada palabra o frase sale de un nivel elegido con esos pesos (`leveledDeck` en `shared/arcade.ts`), aunque haya muchas más palabras A1. Con un solo nivel (Bronce) es el mazo de siempre, sin pesos.
- **Niveles que el idioma no tiene:** el peso pasa al nivel más cercano **de abajo** que sí tenga (`rushLevelMix`); nunca hacia arriba (un Bronce jamás recibe algo más difícil). Un nivel cuenta si tiene al menos 24 palabras / 8 frases (`RUSH_MIN_LEVEL_ITEMS`). Hoy: inglés llega a B2, español a B1, francés/italiano/portugués/chino a A2. **C1 y dichos todavía no existen en ningún idioma (fase 3):** hasta entonces, de Esmeralda arriba el contenido es el más alto que tenga cada idioma.
- **Fase 3 — banco de Ranked avanzado (`content/ranked-bank/`, tablas `ranked_bank_words` / `ranked_bank_sentences`, migraciones pendientes `20270118120000` + `20270118120100`):** C1 y dichos fuera de las lecciones, con la traducción a cada idioma de apoyo (inglés: es, pt, it, fr; cada asiento lee la suya). Sólo Ranked lo usa (el servidor lo suma al contenido del curso; la mezcla del rango decide cuánto sale: en Bronce u Oro no aparece). Si el banco no se puede leer, se juega con el contenido de los cursos (`ranked_bank_unavailable`). **Inglés (2026-11-29):** 400 palabras C1 (200 sustantivos; 200 verbos, adjetivos, adverbios y phrasal verbs), 200 dichos y expresiones, 100 frases C1 y 60 frases con dichos. **Los seis idiomas (2026-11-29):** inglés C1 400 · dichos 200 · frases 160; español B2 250 · C1 247 · refranes 200 · frases 278 (B1–C1 y con refranes); francés B1 200 · B2 200 · C1 193 · dichos 150 · frases 220; italiano B1 200 · B2 200 · C1 191 · dichos 150 · frases 220; portugués B1 200 · B2 200 · C1 186 · dichos 150 · frases 220; chino B1 200 · B2 200 · C1 200 · chengyu y frases hechas 150 · frases 220 (≈ HSK 4–6). Traducciones: inglés → es/pt/it/fr; español → en; francés, italiano, portugués y chino → es. Con esto los seis idiomas tienen contenido para cada rango (antes francés/italiano/portugués/chino llegaban a A2). Controles: `content/ranked-bank/checks.ts` (duplicados, nada que ya esté en los cursos, 4 traducciones, sin explicaciones gramaticales, frases de 3–8 fichas que forman la respuesta, conectores con órdenes alternativos). SQL: `node --import tsx scripts/build-ranked-bank-sql.ts`. Revisión nativa pendiente, como el resto del contenido nuevo.
- **Distractores parecidos desde Oro:** las «mentiras» de Swipe y las opciones de Audio salen primero de la misma unidad, después del mismo nivel que la respuesta (`closeDistractors`).
- **Frases más largas desde Oro:** hasta 8 fichas (`sentenceTokensFor`): casi la mitad de las frases A2–B2 tienen 7–8 y antes quedaban afuera.

En partidas entre personas y desafíos manda el rating más bajo de los dos. Contra bots, tu rating (el servidor no cuenta al bot). Las traducciones se muestran sin las aclaraciones entre paréntesis (`rushLabel` / `public.rush_label`). En Word Rush tampoco entran las palabras cuya traducción es una explicación gramatical («auxiliar…», «partícula…»), y una «mentira» de Swipe o un distractor nunca comparte un significado con la respuesta (`translationKeys`).

## Formato clásico (75 s): escribir la respuesta desde Oro

Esto rige sólo para el formato clásico de 75 s: los desafíos con amigos y las builds anteriores con el protocolo 2 hasta el corte (BATTLE_PROTOCOL). Word Rush no tiene preguntas para escribir.

Desde Oro (700) una de cada tres preguntas (la 3.ª, 6.ª, 9.ª…) no tiene opciones: se muestra la palabra en español y hay que escribirla en inglés (`WRITING`, `withWriting` en `shared/wordRush.ts`; espejo SQL `public.rush_writing` y la marca `write` en `public.rush_questions`). Se corrige como en las lecciones (`checkWritten`: sin importar mayúsculas, espacios ni contracciones; un error de tipeo se tolera desde 8 letras). En esas preguntas el bonus de velocidad tiene el doble de margen y el bot tarda el doble (`start_bot_match` / `settle_bot_match`). Al fallar se muestra cómo se escribía.

En chino no hay preguntas para escribir (`writingEnabled`, espejo `public.rush_writing_for`). El servidor de partidas las manda desde el protocolo 2 (`battle:answer` con `text`) y las corrige él. La migración `20261104150000_ranked_server_authority` corrige el flujo viejo: `settle_bot_match` usaba `rush_writing` sin idioma y en chino desde Oro le daba al bot más bonus de velocidad que el que mostraba la app.
