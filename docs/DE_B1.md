# Alemán B1 (alemán para hispanohablantes)

Estado (2026-12-07): **12 unidades escritas y validadas** (0 problemas en `scripts/de-check.ts`, escritura incluida; 600 ejercicios escritos, 960 ítems en `content/ids.lock.json`; `content/__tests__/de.test.ts`). Carga sin publicar `supabase/migrations/20270309120000_de_b1.sql` y publicación `supabase/pending/20270309120100_publish_de_b1.sql`, probadas en PGlite (`supabase/tests/deB1Content.test.mjs`, 8/8: juega las 120 lecciones). **Carga APLICADA en producción 2026-12-07** (psql, historial 238; oculta y sin publicar) y **audios generados y subidos** (1.010 nuevos). Sigue al A1 y al A2 ([DE_A1_A2.md](DE_A1_A2.md)), que ya están
cargados en producción sin publicar. Como todo el alemán, queda **oculto** hasta una versión futura de la
app (`shared/languages.ts`: `status: 'hidden'`). Enfoque: el del francés B1 ([FR_B1.md](FR_B1.md)).
PolyGo enseña, no certifica; el MCER (y el Goethe-Zertifikat B1) es una guía de nivel.

## 1. Reglas editoriales (no negociables)

- **Variante: alemán estándar de Alemania**, registro neutro. Lo coloquial (_nee_, _ne_ por _eine_, _'s_
  por _es_, _gucken_) se marca como tal en las explicaciones. Registro formal (_Sie_, _Sehr geehrte Damen
  und Herren_, _Mit freundlichen Grüßen_) en correos, reclamos y en el trabajo.
- **Idioma de apoyo: español neutro con tú** ([NEUTRAL_SPANISH.md](NEUTRAL_SPANISH.md)), como el A1/A2:
  títulos, objetivos, explicaciones, consignas, traducciones, preguntas de comprensión y tareas de
  escritura. Nada de voseo (vos, tenés, sos, mirá) ni de vosotros. Léxico latinoamericano general:
  computadora, celular, auto, apartamento, autobús, manejar, lindo, mesero, boleto.
- **Ortografía del alemán**: sustantivos con mayúscula, ß y diéresis siempre (el corrector acepta _ss_ /
  _ae_ al escribir, pero el contenido usa la forma correcta), comillas españolas «» en el texto en
  español, sin espacio antes de `?` y `!`.
- **Lugares germanohablantes variados**, con Alemania muy presente: Berlín, Hamburgo, Múnich, Colonia,
  Fráncfort, Leipzig, Dresde, Stuttgart, Friburgo, el lago de Constanza, la Selva Negra, el Rin; y Viena,
  Salzburgo, Zúrich, Berna, Basilea. Personajes ficticios con nombre de pila; ningún dato de contacto.
  Cifras en euros (francos suizos sólo en Suiza), sin inflación.
- **Nivel B1**: textos más largos y naturales que A2 (diálogos de 6–9 líneas, lecturas de 5–8
  oraciones), conectores, opinión y argumentación simple, registro formal en correos y reclamos. Audio a
  velocidad 0.95 (`DE_B1_RATE`; A2: 0.9).

## 2. Estructura (igual que el A1/A2 y que el francés B1)

- 12 unidades (`content/de/b1/unit01…12-*.ts`, exportan `DE_B1_U01`… y `DE_B1_U01_WRITING`…), 17
  palabras cada una (validador: 14–20). Se listan en `content/de/b1/index.ts`.
- 5 lecciones escritas por unidad + 5 repasos generados (`content/path.ts`) = 10 lecciones por unidad,
  ids `de-b1-u01-l01`…
- Cada lección: objetivo, introducción con explicación y 2 ejemplos, 2 cierres («Puedes…»),
  **8–10 ejercicios**, al menos un `listen_choice`, los dos últimos de producción (`translate_write` o
  `short_answer`).
- Cada unidad: **4–5 estímulos** (`dialogue` / `reading`) con **2–3 preguntas** `context_choice` cada uno
  (ids `de.stim.b1-uN-…`), gramática con 3 ejemplos, `review.status: 'draft'` y notas de revisión.
- **Escritura**: una tarea guiada por unidad (`de.b1.wt.…`, `kind: 'guided'`) al terminar la L5
  (`lesson: 'de-b1-uNN-l05'`), y tres libres al terminar el repaso final de U4, U8 y U12. Modelo de forma:
  `content/fr/b1/unit01-experiences.ts` (`FR_B1_U01_WRITING`).
- Vocabulario: todo el alemán usa lo enseñado antes (A1, A2 y las unidades B1 anteriores), las palabras
  ya introducidas en la unidad, los nombres declarados o el **apoyo** de la unidad (`support`, máximo 90
  formas: participios y formas irregulares nuevas, cognados, etc.). Lo comprueba `content/de-checks.ts`
  (`npx tsx scripts/de-check.ts "de B1 U5"`).

Camino propio, como el francés B1: `content/de-course.ts` → `DE_B1`, `DE_LEVELS` y `DE_B1_PATH`, fuera
de `DE_PATH` (la carga del A1/A2 no cambia).

## 3. Unidades

Formato de la tabla: palabras como texto alemán (sustantivos con artículo). Lo ya enseñado en A1/A2 (_weil,
dass, wenn, als (comparación), ich finde, meiner Meinung nach, deshalb, trotzdem, ich würde, du solltest,
ich war, ich hatte, ich konnte, die Erfahrung, die Bewerbung, die Lösung, das Problem_…) no se repite
como palabra: se usa libremente.

| #   | Unidad                         | Gramática principal                                                                                       | Palabras                                                                                                                                                                                                                  |
| --- | ------------------------------ | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Experiencias de vida           | Präteritum de verbos fuertes frecuentes en el relato escrito (ging, kam, sah, fand, blieb) frente al Perfekt oral; schon einmal / noch nie | das Erlebnis, schon einmal, noch nie, zum ersten Mal, mehrmals, ging, kam, sah, fand, blieb, erlebt, kennengelernt, unvergesslich, der Traum, sich erinnern, mutig, die Fremdsprache                                         |
| 2   | Tiempo libre y compromiso      | Infinitivo con zu (Ich versuche, … zu …; Es macht Spaß, … zu …), um … zu                                   | versuchen, anfangen, aufhören, gemeinsam, sich anmelden, um zu, der Verein, das Ehrenamt, die Ausstellung, die Mannschaft, wandern, sammeln, malen, sich interessieren, sich langweilen, die Veranstaltung, regelmäßig   |
| 3   | Anécdotas                      | Plusquamperfekt (hatte … gemacht, war … gegangen) con nachdem; bevor, während y als (temporal)             | nachdem, bevor, während, inzwischen, sofort, auf einmal, aus Versehen, peinlich, erschrocken, überrascht, die Überraschung, der Zufall, zufällig, sich verlaufen, verpasst, erzählen, die Geschichte                      |
| 4   | Sueños y planes                | Konjunktiv II (wäre, hätte, könnte, würde + infinitivo) para deseos y condiciones irreales: Wenn ich Zeit hätte, … | ich wäre, du wärst, ich hätte, ich könnte, der Wunsch, sich wünschen, die Zukunft, das Ziel, erreichen, vorhaben, irgendwann, eines Tages, unbedingt, sparen, auswandern, selbstständig, die Weltreise                  |
| 5   | El mundo del trabajo           | Oraciones de relativo (der, die, das; den, dem) y preguntas indirectas con ob / W-Wort                     | die Arbeitszeit, das Unternehmen, der Mitarbeiter, die Abteilung, die Besprechung, die Aufgabe, zuständig, erledigen, die Überstunden, die Teilzeit, die Vollzeit, der Lebenslauf, sich bewerben, kündigen, der Kunde, ob, der Vertrag |
| 6   | Viajes y cultura               | Genitivo (des, der) y preposiciones con genitivo (wegen, trotz, während); preguntas indirectas corteses (Können Sie mir sagen, wo …?) | wegen, trotz, die Sehenswürdigkeit, die Unterkunft, die Jugendherberge, die Führung, das Denkmal, die Altstadt, das Schloss, die Burg, die Gegend, die Landschaft, die Grenze, der Ausweis, umsteigen, die Verspätung, der Reiseführer |
| 7   | Salud y bienestar              | Voz pasiva en presente (wird untersucht, werden verschrieben), man sollte, je … desto                       | die Ernährung, sich ernähren, sich bewegen, die Bewegung, sich entspannen, der Schlaf, ausreichend, abnehmen, zunehmen, das Gewicht, die Praxis, die Krankenkasse, das Rezept, untersuchen, je, desto, die Gewohnheit      |
| 8   | Medios y tecnología            | Pasiva en pasado (wurde gemacht); verbos con preposición (warten auf, sich beschäftigen mit) y da(r)- / wo(r)- | die Sendung, die Werbung, die Zeitschrift, der Bildschirm, das Gerät, die Daten, speichern, löschen, hochladen, teilen, warten auf, sich beschäftigen, abhängig, darüber, worüber, wurde, erreichbar                    |
| 9   | Medio ambiente                 | Conectores dobles (sowohl … als auch, weder … noch, entweder … oder) y damit (finalidad)                    | die Umwelt, schützen, der Müll, trennen, verschwenden, verbrauchen, der Klimawandel, die Verpackung, nachhaltig, umweltfreundlich, die Luft, der Strom, die Pfandflasche, sowohl, weder, entweder, damit                  |
| 10  | Noticias y sociedad            | Estilo indirecto básico (er sagt, dass …; laut + dativo; reconocer sei / habe en las noticias); Präteritum en titulares | die Nachrichten, die Regierung, die Wahl, wählen, die Gesellschaft, die Bevölkerung, die Mehrheit, der Bürger, die Umfrage, das Ereignis, berichten, stattfinden, laut, angeblich, sei, die Schlagzeile, betreffen      |
| 11  | Opinar y discutir              | obwohl; einerseits … andererseits; zwar … aber; Konjunktiv II de cortesía en una discusión (Wäre es nicht besser, …?) | obwohl, einerseits, andererseits, zwar, der Vorteil, der Nachteil, der Grund, überzeugen, überzeugt, zustimmen, widersprechen, behaupten, eigentlich, dafür, dagegen, die Ansicht, sinnvoll                              |
| 12  | Reclamos y soluciones          | Carta formal (Sehr geehrte …, Mit freundlichen Grüßen); falls, sodass; sich beschweren über                  | Sehr geehrte Damen und Herren, Mit freundlichen Grüßen, sich beschweren, die Beschwerde, umtauschen, erstatten, die Lieferung, liefern, beschädigt, falls, sodass, enttäuscht, sich entschuldigen, der Ersatz, die Frist, die Quittung, unzufrieden |

Escritura libre: al terminar el repaso final de U4 («Mi vida dentro de diez años»), U8 («¿Podríamos vivir
sin el celular?») y U12 (correo formal de reclamo).

**Diferencias con el español para trabajar a propósito:** Präteritum escrito frente a Perfekt hablado (en
español no hay esa división por registro); verbo al final en subordinadas y de relativo; Konjunktiv II
(_wenn ich Zeit hätte_ = «si tuviera tiempo»: el alemán no usa el condicional en las dos partes como
algunos hablantes); la pasiva con _werden_ (mucho más frecuente que en español); genitivo; preposiciones
fijas que no coinciden (_warten auf_ «esperar», _sich interessieren für_ «interesarse por», _denken an_
«pensar en»). Falsos amigos: _eventuell_ = «posiblemente», _aktuell_ = «actual / de ahora», _die
Konkurrenz_ = «la competencia», _sensibel_ = «sensible (emocional)», _bekommen_ = «recibir».

## 4. Pendiente

- ~~Integración~~ HECHA 2026-12-07 (registro, catálogo, escritura en `content/writing.ts`, ids, tests, SQL).
- ~~Aplicar la carga y los audios~~ HECHO 2026-12-07.
- Habilitarlo en la app junto con el A1/A2 (`levels: ['A1', 'A2', 'B1']`).
- Revisión de hablantes nativos (dudas en el `review.notes` de cada unidad).
