# Alemán A1 y A2

Estado (2026-12-07): **30 unidades escritas y validadas; audios y carga sin publicar EN PRODUCCIÓN** (0 problemas en `scripts/de-check.ts`; 1500 ejercicios escritos con id, 2398 ítems en `content/ids.lock.json`; `content/__tests__/de.test.ts`). Audios de-DE subidos (2.193). Carga `20270306120000_de_a1_a2` aplicada en prod por psql el 2026-12-07 (historial 236): idioma `de` y curso `de-from-es` en `hidden`, todo sin publicar, ítems en draft. Falta el resto de §4. Pedido del dueño: sumar idiomas que salgan en una versión
futura de la app, sin mostrarlos en las builds que ya están en las tiendas. Nada aplicado en producción.

Enfoque: el del francés ([FR_A1_A2.md](FR_A1_A2.md)), que tampoco tenía piloto. PolyGo enseña, no
certifica: el MCER es una guía de nivel (Goethe A1/A2 como referencia orientativa, sin copiar listas ni
exámenes). Variante: **alemán estándar de Alemania**. Consignas, traducciones y explicaciones en
**español neutro con tú** ([ES_NEUTRAL_GUIDE.md](ES_NEUTRAL_GUIDE.md)): _celular_, _autobús_, _coche_,
nunca voseo.

## 1. Por qué no se ve en la app actual

- La lista de idiomas viaja dentro de la app (`shared/languages.ts`): las builds publicadas no conocen
  `de`, así que no lo muestran aunque el curso esté en la base.
- En el código nuevo, `de` está en **`hidden`** (sin curso en `shared/courses.ts`, sin Ranked, `levels: []`).
- Para habilitarlo en una build futura: `status: 'available'`, `levels: ['A1', 'A2']`, `'de'` en el
  `ORDER` de `shared/courses.ts`, filas en `public.languages` / `public.courses` y publicación (§6).

## 2. Cómo se escribe (convenciones)

- Archivos: `content/de/a1/unitNN-<tema>.ts` y `content/de/a2/unitNN-<tema>.ts`, exportan
  `DE_A1_U01`… / `DE_A2_U01`… (`DeUnitDef`), y se listan en `content/de/a1/index.ts` / `a2/index.ts`.
- Atajos en `content/de/helpers.ts`: `ex` (constructores de ejercicios), `w` (palabra), `dialogue`,
  `reading`, `question`, `DE_A1_RATE` (0.85) / `DE_A2_RATE` (0.9).
- **Modelo: `content/de/a1/unit01-hallo.ts`** (y para la forma de las lecciones, los del francés).
- Ids de ejercicio: se escribe el marcador `'de.ex.new'` y `npm run content:ids` lo reemplaza.
  Estímulos: `de.stim.a1-u5-<nombre>`. Palabras: `de-<texto-sin-tildes>` (`de-guten-morgen`,
  `de-die-kuche`; ß → ss, ä → a).
- **Sustantivos con artículo y mayúscula**: `der Tisch`, `die Tasche`, `das Buch`. La traducción lleva el
  artículo español (`la mesa`).
- Validador: `npx tsx scripts/de-check.ts "de A1 U5"` (una unidad) o sin argumento (todas). Reglas en
  `content/de-checks.ts`: 5 lecciones de 6–10 ejercicios, introducción con 2 ejemplos, 2 cierres, al
  menos una escucha (`listen_choice`), los dos últimos de producción (`translate_write` / `short_answer`),
  14–20 palabras, todo el alemán con vocabulario ya enseñado (unidades anteriores + su `support`, palabras
  ya introducidas en la unidad, `names`, `support` de la unidad). La flexión regular se acepta sola
  (`deLemmas`); las formas irregulares (`bin`, `ist`, `hat`, `fährst`, `gegangen`) se enseñan o van al
  `support`.
- Cada unidad: 2–4 estímulos (`dialogue` / `reading`) con 2 preguntas `question` cada uno.
- Sin cognados como palabras practicadas (das Hotel, das Internet, das Foto): van al `support`.
- `review: { status: 'draft', notes: '… Sin revisión nativa …' }`.

**Diferencias con el español para trabajar a propósito:** género distinto (_das Mädchen_, _die Sonne_,
_der Mond_), mayúscula de los sustantivos, du / Sie / ihr, verbo en segundo lugar (_Heute gehe ich…_) y al
final en subordinadas (_weil ich müde bin_), verbos separables (_ich stehe um sieben auf_), acusativo
(_einen Kaffee_), dativo (_mit dem Bus_), profesión sin artículo (_ich bin Lehrerin_), _kein_ frente a
_nicht_, falsos amigos (_bekommen_ = recibir, _Gift_ = veneno, _Rente_ = jubilación, _also_ = entonces,
_Kind_ / _Kid_), _haben_ para edad y hambre (_ich habe Hunger_) pero _sein_ para la edad (_ich bin 20 Jahre
alt_). Cultura: _Sie_ con desconocidos, puntualidad, _Brötchen_ al desayuno, _Feierabend_, _Pfand_,
_Weihnachtsmarkt_, el hemisferio norte (diciembre = invierno).

## 3. Programa

Cada palabra va como texto alemán; el id es `de-` + el texto en minúscula sin tildes ni artículo
cuando hace falta desambiguar. **Una unidad sólo puede usar las palabras de las unidades anteriores, las
suyas y su apoyo.**

### A1 (17 unidades)

| #   | Unidad                    | Gramática principal                                                              | Palabras                                                                                                                                                                                                  |
| --- | ------------------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Saludos y presentaciones  | du / Sie, Wie geht's?, ich heiße, pronunciación de ß, ei / ie                    | hallo, guten Morgen, guten Tag, guten Abend, tschüss, auf Wiedersehen, bis bald, danke, bitte, ja, nein, wie geht's?, gut, und dir?, und Ihnen?, ich heiße, wie heißt du?, freut mich, Herr, Frau         |
| 2   | Origen e idiomas          | sein (bin, bist, ist, sind), kommen aus, wohnen in, sprechen, nicht, preguntas W | ich bin, du bist, er ist, sie ist, wir sind, Sie sind, woher kommst du?, ich komme aus, Deutschland, Spanien, Argentinien, Deutsch, Spanisch, ich spreche, wo wohnst du?, ich wohne in, auch, nicht, aber |
| 3   | Números y edad            | 0–20 y decenas, -zehn, ich bin … Jahre alt, haben (habe, hast)                   | eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn, elf, zwölf, zwanzig, wie alt bist du?, Jahre alt, ich habe, du hast                                                                        |
| 4   | La familia                | mein / dein (meine), er hat / wir haben, plurales de familia                     | die Familie, die Mutter, der Vater, die Eltern, der Bruder, die Schwester, die Geschwister, der Sohn, die Tochter, das Kind, der Ehemann, die Ehefrau, die Oma, der Opa, mein, dein, verheiratet, er hat  |
| 5   | Objetos y colores         | der / die / das, ein / eine, kein, das ist, adjetivo predicativo sin terminación | das ist, was ist das?, das Buch, der Tisch, der Stuhl, die Tasche, das Handy, der Schlüssel, die Uhr, ein, kein, rot, blau, grün, gelb, schwarz, weiß, groß, klein                                        |
| 6   | La casa                   | es gibt + acusativo (einen), wo ist…?, im / in der (como fórmula)                | die Wohnung, das Haus, das Zimmer, die Küche, das Bad, das Schlafzimmer, das Bett, das Fenster, die Tür, der Garten, es gibt, hier, dort, schön, neu, alt, wo ist?                                        |
| 7   | Comer y beber             | ich möchte, acusativo (einen Kaffee), essen (isst), ich habe Hunger              | der Kaffee, der Tee, das Wasser, die Milch, das Brot, das Brötchen, der Käse, der Apfel, das Ei, der Saft, essen, trinken, ich möchte, der Hunger, der Durst, lecker, die Rechnung, zahlen, das Frühstück |
| 8   | Un día normal             | presente regular, verbos separables (aufstehen), verbo en segundo lugar          | aufstehen, frühstücken, arbeiten, lernen, kochen, schlafen, fernsehen, einkaufen, morgens, mittags, abends, dann, immer, oft, nie, zu Hause, die Arbeit, gehen                                            |
| 9   | La hora y los días        | Wie spät ist es?, um … Uhr, halb (halb drei = 2:30), am Montag                   | wie spät ist es?, um, halb, Viertel, die Stunde, Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag, heute, morgen, die Woche, das Wochenende, jetzt                                       |
| 10  | La ciudad                 | Wo ist…?, links / rechts / geradeaus, in der Nähe, Entschuldigung                | der Bahnhof, die Bank, der Supermarkt, die Apotheke, die Post, die Bäckerei, der Park, die Straße, die Haltestelle, das Museum, links, rechts, geradeaus, in der Nähe, weit, Entschuldigung               |
| 11  | Tiempo libre              | gern + verbo, können (kann, kannst), mögen (mag)                                 | gern, spielen, der Fußball, lesen, schwimmen, tanzen, singen, die Musik, das Kino, reisen, ich kann, du kannst, ich mag, die Freizeit, zusammen, sehr                                                     |
| 12  | Preguntas y compras       | wer / wann / wie viel, acusativo con nehmen, ropa                                | wer, wann, wie viel kostet das?, teuer, billig, kaufen, brauchen, die Hose, das Hemd, die Jacke, die Schuhe, das Kleid, der Pullover, die Größe, das Geschäft, ich nehme                                  |
| 13  | Profesiones y trabajo     | profesión sin artículo, femenino -in, ihr seid, Was bist du von Beruf?           | der Beruf, der Arzt, der Lehrer, der Ingenieur, der Verkäufer, der Koch, der Kellner, der Student, das Büro, das Krankenhaus, die Schule, die Firma, der Kollege, ihr seid, was bist du von Beruf?        |
| 14  | Cómo es, cómo está        | adjetivos con sein, sehr / ziemlich / ein bisschen, Haare y Augen (plural)       | müde, krank, gesund, glücklich, traurig, nett, lustig, jung, hübsch, die Haare, die Augen, lang, kurz, ein bisschen, ziemlich                                                                             |
| 15  | Fechas y cumpleaños       | ordinales (der erste, am dritten), im Januar, Wann hast du Geburtstag?           | der Monat, das Jahr, der Tag, das Datum, der Geburtstag, Januar, Februar, März, Mai, Juli, August, Oktober, Dezember, der erste, der dritte, alles Gute zum Geburtstag                                    |
| 16  | El clima y las estaciones | es regnet / es schneit, im Sommer, hemisferios                                   | das Wetter, wie ist das Wetter?, es regnet, es schneit, der Regen, die Sonne, der Wind, warm, kalt, heiß, bewölkt, der Frühling, der Sommer, der Herbst, der Winter                                       |
| 17  | Transporte y planes       | mit dem / mit der (dativo como fórmula), fahren (fährst), wollen, zu Fuß         | der Bus, der Zug, das Auto, das Fahrrad, die U-Bahn, das Flugzeug, mit, zu Fuß, fahren, du fährst, fliegen, ich will, du willst, der Flughafen, die Fahrkarte                                             |

### A2 (13 unidades)

| #   | Unidad                            | Gramática principal                                                                  | Palabras                                                                                                                                                                                                      |
| --- | --------------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | ¿Qué hiciste el fin de semana?    | Perfekt con haben (ge-…-t, ge-…-en), participio al final                             | gemacht, gespielt, gekauft, gearbeitet, gekocht, gegessen, getrunken, gesehen, gelesen, geschlafen, besucht, gestern, letzte, schon, noch nicht, die Party                                                    |
| 2   | Viajes                            | Perfekt con sein (movimiento y cambio), vor + tiempo (vor zwei Jahren)               | gefahren, gegangen, geflogen, gekommen, geblieben, angekommen, die Reise, der Urlaub, das Meer, der Berg, der Strand, der Koffer, das Ausland, besichtigen, vor                                               |
| 3   | Restaurante y hotel               | ich hätte gern, könnten Sie…? (cortesía), getrennt oder zusammen?                    | ich hätte gern, könnten Sie, die Speisekarte, bestellen, die Vorspeise, das Hauptgericht, der Nachtisch, das Trinkgeld, getrennt, stimmt so, reservieren, das Einzelzimmer, das Doppelzimmer, die Nacht, frei |
| 4   | Cuando era chico                  | Präteritum de sein / haben (war, hatte) y modales (konnte, musste, wollte)           | ich war, du warst, wir waren, ich hatte, ich konnte, ich musste, ich wollte, als Kind, früher, damals, das Spielzeug, der Spielplatz, das Dorf, die Stadt, der Hund, die Katze                                |
| 5   | ¿Qué pasó?                        | weil y dass (verbo al final), conectores del relato                                  | was ist passiert?, weil, dass, plötzlich, zuerst, danach, endlich, der Unfall, verloren, gefunden, vergessen, die Polizei, die Hilfe, leider, zum Glück                                                       |
| 6   | Invitaciones y planes             | Hast du Lust…?, werden (futuro), verbos separables en planes (abholen, mitbringen)   | hast du Lust?, die Einladung, einladen, die Feier, feiern, das Geschenk, ich werde, du wirst, vielleicht, natürlich, die Zeit, der Termin, schade, abholen, mitbringen                                        |
| 7   | Trabajo y estudios                | seit + presente (seit zwei Jahren), müssen, dürfen                                   | seit, ich muss, du musst, ich darf, die Bewerbung, das Vorstellungsgespräch, die Universität, studieren, die Prüfung, die Ausbildung, das Praktikum, der Chef, verdienen, das Gehalt, die Erfahrung           |
| 8   | Salud                             | mir tut … weh, imperativo (nimm, nehmen Sie), sollen                                 | der Kopf, der Bauch, der Hals, der Rücken, das Bein, der Arm, tut weh, die Schmerzen, die Erkältung, das Fieber, die Tablette, das Medikament, nimm, du sollst, gute Besserung                                |
| 9   | Comprar y comparar                | comparativo y superlativo (größer, am größten, besser, am besten), als / genauso wie | größer, kleiner, teurer, billiger, besser, am besten, lieber, am liebsten, mehr, weniger, als, genauso, günstig, das Angebot, die Qualität                                                                    |
| 10  | Tecnología y comunicación         | pronombres en acusativo y dativo (mich, dich, ihn; mir, ihm)                         | mich, dich, ihn, mir, ihm, schicken, anrufen, antworten, die Nachricht, die E-Mail, der Computer, herunterladen, das Passwort, funktionieren, kaputt                                                          |
| 11  | Rutina y relaciones               | verbos reflexivos (sich freuen, sich treffen), preposiciones de lugar                | sich freuen, sich treffen, sich verlieben, sich ärgern, sich ausruhen, uns, der Freund, der Nachbar, die Beziehung, heiraten, auf, unter, neben, zwischen, hinter                                             |
| 12  | Opiniones, problemas y soluciones | ich finde, dass…; meiner Meinung nach; deshalb, trotzdem; du solltest, ich würde     | ich finde, ich glaube, meiner Meinung nach, das stimmt, einverstanden, deshalb, trotzdem, außerdem, du solltest, ich würde, das Problem, die Lösung, wichtig, richtig, falsch                                 |
| 13  | Fiestas y cultura                 | wenn (condición y repetición), adjetivo delante del sustantivo (ein schönes Fest)    | Weihnachten, Ostern, Silvester, der Adventskalender, der Weihnachtsmarkt, das Fest, die Tradition, der Brauch, die Kerze, das Bier, schenken, typisch, berühmt, gemütlich, wenn                               |

## 4. Integración pendiente (cuando estén las 30 unidades)

- Registro: `DE_PATH` en `ITEM_REGISTRY_PATH` / catálogo (`content/comprehension.ts`), tareas de escritura
  (`content/de/writing.ts` → `content/writing.ts`), `npm run content:ids`.
- Pruebas: `content/__tests__/de.test.ts` y `supabase/tests/deContent.test.mjs` (como `fr`).
- ~~Carga~~ HECHA (2026-12-07, `supabase/migrations/20270306120000_de_a1_a2.sql`, probada en
  `supabase/tests/deContent.test.mjs`). Publicación lista en `supabase/pending/20270307120000_publish_de_a1_a2.sql`
  (aplicarla, moverla a migrations/ y pasar `languages.content_status` / `courses.status` a `available`
  recién con la build que habilite el alemán).
- HECHO 2026-12-07: audios (2.193, en prod), nombres del idioma en `src/i18n/languages.ts`, fondo de Aprender
  (`assets/languages/de.webp`, 720×1279) y Zorro Alemán (`assets/profile/avatars/german.webp`, `skin-german`,
  12 unidades de Alemán A2; migración `20270308120000_german_fox_skin.sql`; oculto en Personalizar mientras el
  idioma esté en `hidden`: `isHiddenCourseItem`).
- Falta: banco de nivelación (`content/placement`), tareas de escritura, Word Rush y banco de Ranked (cuando se
  habilite Ranked), Coach (patrones de error de-es).
- Corrector 1.3.0 HECHO 2026-12-07: `ss` = `ß` y `ae / oe / ue` = `ä / ö / ü` como correcta, sólo en contenido de
  alemán (`rulesForContent`); las diéresis que faltan siguen como tipeo. Servidor: `ops/learning-session/v11`
  lista SIN desplegar: desplegarla con la publicación (rollback v10). Fuera del alemán las claves siguen en
  1.2.0, así las builds publicadas no pierden la corrección instantánea.
- Web (polygoidiomas.com): sólo cuando salga la build.
