# Cursos para angloparlantes: francés, italiano, portugués, chino, alemán y japonés desde inglés

(Y con el mismo mecanismo, español, italiano y portugués para francófonos: §6.)

Estado (2026-12-07): **los seis cursos listos en local** (francés, portugués, italiano, chino, alemán y japonés) (traducidos, validados y con la carga
probada en PGlite). Nada aplicado en producción. Los cursos están **ocultos**: salen con la versión
nueva de la app, cuando el dueño lo decida.

Archivos del francés:
- Alta de cursos: `supabase/migrations/20270313120000_from_en_courses.sql` (fr-from-en, pt-from-en, it-from-en, zh-from-en, de-from-en y ja-from-en ocultos).
- Carga: `supabase/migrations/20270313120100_fr_from_en.sql` (9,9 MB: 42 unidades · 480 lecciones ·
  752 palabras · 4.198 ejercicios · 3.371 ítems, todo sin publicar). Se aplica por psql.
- Publicación: `supabase/pending/20270313120200_publish_fr_from_en.sql` (no se aplica hasta la versión nueva).
- Pruebas: `content/__tests__/fromEn.test.ts`, `supabase/tests/fromEnContent.test.mjs`.

Archivos del portugués: carga `supabase/migrations/20270313120300_pt_from_en.sql` (8,9 MB: 40 unidades ·
460 lecciones · 681 palabras · 3.867 ejercicios · 3.081 ítems) y publicación
`supabase/pending/20270313120400_publish_pt_from_en.sql`. Fuente: A1 U1–U12 del piloto (CURRICULUM_PATH)
más content/pt-course.ts. Las notas en español dentro de un ejemplo («(lo dice Pedro)») pasan a
«(said by Pedro)» (`targetNotes`; la voz no lee los paréntesis).

Archivos del italiano: carga `supabase/migrations/20270313120500_it_from_en.sql` (8,9 MB: 40 unidades ·
460 lecciones · 700 palabras · 3.827 ejercicios · 2.742 ítems activos y 293 en draft) y publicación
`supabase/pending/20270313120600_publish_it_from_en.sql`. Fuente: A1 U1–U12 del piloto más content/it-course.ts.
El validador ignora los nombres propios del texto italiano («Martín», «Lucía»). Errores de la fuente que
anotaron los traductores, en las `notes` de cada unidad (no corregidos en el curso desde español):
«la veo» aceptado para lo vedo y «lo llamo» para la chiamo (A2 U10), «novia/prometida» para fidanzato
(A2 U11), «me caí» para è caduto (A2 U5), «31 de junio» (A2 U9), «adesso non ci parliamo» que no está en
el texto (B1 U11), «En 2022» para Pompeya (B1 U1), nel/nella con habitaciones contra «in cucina» (A1 U6).

Archivos del chino: carga `supabase/migrations/20270313120700_zh_from_en.sql` (8,2 MB: 40 unidades ·
460 lecciones · 641 palabras · 3.824 ejercicios · 2.762 ítems activos y 192 en draft) y publicación
`supabase/pending/20270313120800_publish_zh_from_en.sql`. Fuente: A1 U1–U12 del piloto más content/zh-course.ts.
Hanzi y pinyin intactos; en chino el validador no marca vocales con tilde (son del pinyin). La consigna
generada «Write in pinyin» (content/builders.ts) coincide con la traducida: comparten ítem. Errores de la
fuente anotados en las `notes`: «tener que» aceptado para 应该 y «gripe» para 感冒 (A2 U5), «huracán»
para 台风 (B1 U10), «¿cuánto pagas?» con respuesta afirmativa y «muy grande» para 太大了 (A2 U8), el ejemplo
de 有空 usa 没有时间 (A2 U6), y en B1 U10 la explicación dice que en el discurso indirecto no cambian los
pronombres (sí cambian).

Archivos del alemán: carga `supabase/migrations/20270313120900_de_from_en.sql` (9,7 MB: 42 unidades ·
480 lecciones · 705 palabras · 4.199 ejercicios · 3.064 ítems activos y 301 en draft) y publicación
`supabase/pending/20270313121000_publish_de_from_en.sql`. Fuente: content/de-course.ts (sin piloto). Como el
alemán desde español, **de-from-en no está en shared/courses.ts**: el idioma entero sale con una versión
futura (content/__tests__/de.test.ts); se agregan juntos. Parejas generadas: si el inglés hace que dos
repasos elijan las mismas 4 palabras, se repite el orden de la primera vez (un conjunto = un ítem).
Errores de la fuente anotados en las `notes` y CORREGIDOS el 2026-12-09 en el alemán desde español
(§7, 20270320120000_de_content_fixes.sql, sin aplicar): «ella tiene» aceptado para er hat (A1 U4),
«¿Cómo está?» para Wie geht's? (A1 U1), «Me alegra mucho» sin sehr (A2 U11), falta la coma en «Ich
weiß nicht, wo…» (B1 U5), *sechs* «seks» (A1 U3).

Archivos del japonés: carga `supabase/migrations/20270313121100_ja_from_en.sql` (8,9 MB: 40 unidades ·
460 lecciones · 648 palabras · 3.938 ejercicios · 2.806 ítems activos y 267 en draft) y publicación
`supabase/pending/20270313121200_publish_ja_from_en.sql`. Fuente: JA_ALL_LEVELS (content/ja-course.ts), con el
romaji aceptado en las respuestas; los repasos usan withAuthoredCopies como el curso desde español. Sin
tareas de escritura. Como el alemán, **ja-from-en no está en shared/courses.ts** (ja.test.ts). Nombres con
tilde (María, Sofía) van sin tilde en inglés: en japonés están en katakana. Errores de la fuente en las
`notes`: mayoría de edad «20» (es 18 desde 2022, A1 U3), negativos con が/は inconsistentes (A1 U6/U8),
学生 por せいと (B1 U1), «quedarse» aceptado para なります (B1 U2), «lloró» para un perro que ladra (B1 U6).

Orden para aplicar (con autorización): 20270313120000 → 20270313120100 → 20270313120300 → 20270313120500 → 20270313120700 → 20270313120900 → 20270313121100 (psql, superan
el límite de la API). Las publicaciones, recién con la versión nueva de la app.

**Decisión del dueño (2026-12-07):** «poner todos los idiomas que están en español en el inglés», para
abrir la app a quienes hablan inglés y quieren aprender otro idioma. Orden: **piloto francés**
(sistema completo: traducción, validador, carga, pruebas); validado eso, los otros cinco en paralelo.
Toda escritura en producción, despliegue o build pide autorización aparte.

| Curso        | Prefijo | Niveles | Estado en la app |
| ------------ | ------- | ------- | ---------------- |
| `fr-from-en` | `fre`   | A1–B1   | oculto; listo en local |
| `it-from-en` | `ite`   | A1–B1   | oculto; listo en local |
| `pt-from-en` | `pte`   | A1–B1   | oculto; listo en local |
| `zh-from-en` | `zhe`   | A1–B1   | oculto; listo en local |
| `de-from-en` | `dee`   | A1–B1   | listo en local; sin curso en la app (el alemán sigue oculto) |
| `ja-from-en` | `jae`   | A1–B1   | listo en local; sin curso en la app (el japonés sigue oculto) |

## 1. Enfoque: localizar, no reescribir

Igual que el inglés para pt/it/fr (docs/EN_MULTI_SOURCE.md), pero al revés: el curso de siempre
(desde español) **queda igual en el idioma que se enseña** (palabras, oraciones, audios, respuestas) y
sólo se reescribe la capa de apoyo (traducciones, consignas, explicaciones, preguntas de comprensión,
tareas de escritura) **al inglés**. Los audios del bucket `tts` se reusan: cada clip se identifica por
su texto en el idioma que se enseña.

## 2. Piezas (content/from-en/)

- `namespaces.ts`: prefijos por curso y `contentLanguage(ns)`: con el prefijo, el generador de repasos
  (content/path.ts, content/builders.ts) usa la configuración del destino con apoyo en inglés
  («Translate into French», «Review 1»…). Los cursos de siempre no cambian.
- `sources.ts`: el curso desde español de cada idioma, unidad por unidad (`a1-u01` … `b1-u12`), y sus
  tareas de escritura. Hoy: francés (42 unidades: A1 17, A2 13, B1 12).
- `strings.ts` + `scripts/from-en-catalog.ts`: catálogo `content/from-en/catalog/<destino>/<unidad>.json`
  (mismo id por hash que el inglés localizado; la capa de apoyo la define `content/en-src/support.ts`).
  Francés: 7.898 textos, ~397 mil caracteres.
- Traducciones: `content/from-en/<destino>/<unidad>.json` (`strings`, `accepted`, `notes`), según
  `content/from-en/BRIEF.md`. Regla clave del inglés: cuando la respuesta depende de algo que el inglés
  no muestra (tu/vous, género de quien habla, plural), la consigna lleva una pista entre paréntesis.
- `localize.ts` + `scripts/from-en-check.ts`: validador (todo traducido, restos de español por idioma,
  opciones y pares distintos).
- `course.ts`: el curso como PathUnit con ids propios (fre-a1-u01, fre-bonjour, fre.ex.…), repasos
  regenerados en inglés y **B1 ya en lecciones cortas** (2 partes, como el B1 publicado).
- Carga y publicación: `scripts/build-from-en-sql.ts`, `scripts/build-from-en-publish-sql.ts`.
  Escritura para la app: `scripts/build-from-en-writing.ts` → `content/from-en/generated/`.

## 3. Base

`supabase/migrations/20270313120000_from_en_courses.sql`: `content_prefix_allowed` acepta los seis
prefijos y da de alta `fr-from-en` **oculto** (posición 12). Rollback en `supabase/rollback/`.

## 4. App

- Etiqueta del idioma de apoyo en las lecciones: sale del curso (`supportCode` en SessionLanguageProvider): «EM PORTUGUÊS» en inglés para brasileños, «IN ENGLISH» en francés para angloparlantes.

- `shared/courses.ts`: `fr-from-en` oculto; `courseLanguageConfig` da apoyo en inglés a un curso desde
  inglés, y `useStudyLanguage` lo usa (etiquetas «IN ENGLISH», consignas generadas en el teléfono).
- Para abrirlo: status `available` en shared/courses.ts (requiere build) y la publicación en la base.

## 5. Pendiente

- Ranked compartido (docs/RANKED_SHARED_POOL.md): traducciones al inglés del banco de Word Rush del
  francés (`word_rush_sentence_translations`, source_language `en`) y prueba del servidor con un
  asiento fr-from-en.
- Test de nivel (content/placement/select.ts) para `fr-from-en` al publicarlo.
- Revisión nativa de las notas de cada unidad.
- Visto de paso: las cargas de alemán B1 y japonés B1 (ocultas) no pasaron por las lecciones cortas.

## 6. Cursos para francófonos: español (es-from-fr), italiano (it-from-fr), portugués (pt-from-fr), chino (zh-from-fr), japonés (ja-from-fr) y alemán (de-from-fr)

Estado (2026-12-08): **listo en local**, oculto, nada aplicado en producción. Mismo mecanismo con
otro idioma de apoyo: el curso de español de siempre (apoyo en inglés) con la capa de apoyo en
**francés**.

- Clave `es-fr` en `content/from-en/namespaces.ts` (`OTHER_LOCALIZED`, `courseSpec`): destino `es`,
  espacio de ids `esf` (esf-a1-u01, esf-hola, esf.ex.…), apoyo `fr`. `contentLanguage('esf')` da el
  español con apoyo en francés; las consignas y títulos generados en francés están en
  `content/en-src/texts.ts` («Traduis en espagnol», «Révision 1»).
- Fuente: `ES_LEVELS` (A1 17, A2 12, B1 12) y las tareas de escritura del español.
- Catálogo `content/from-en/catalog/es-fr/` (7.649 textos; el campo `es` lleva el INGLÉS de origen) y
  traducciones `content/from-en/es-fr/`, según `content/from-en/BRIEF_ES_FR.md`. El validador busca
  restos de inglés (`ENGLISH` en localize.ts).
- Alta: `supabase/migrations/20270314120000_es_from_fr_course.sql` (prefijo esf, es-from-fr oculto,
  posición 18; requiere 20270313120000). Carga: `20270314120100_es_from_fr.sql` (9,8 MB: 41 unidades ·
  470 lecciones · 737 palabras · 4.091 ejercicios · 3.301 ítems, sin publicar). Publicación:
  `supabase/pending/20270314120200_publish_es_from_fr.sql`. Orden: 120000 → 120100.
- App: `es-from-fr` oculto en shared/courses.ts; `courseLanguageConfig` le da apoyo en francés;
  escritura en `content/from-en/generated/writing-es-fr.ts` (39 tareas).
- Pruebas: `content/__tests__/esFromFr.test.ts`, `supabase/tests/fromEnContent.test.mjs`.
- Pendiente al publicarlo: Ranked compartido (traducciones al francés del banco de Word Rush del
  español), test de nivel, y revisar lo que la app deduce del idioma `es` sin mirar el curso
  (`src/features/battle/strings.ts` supone apoyo en inglés para el español).
- Notas de los traductores para la revisión nativa: pisos (en parte de Latinoamérica el «primer
  piso» es la planta baja), comidas en Bélgica/Suiza/Québec (déjeuner/dîner/souper), cuadras =
  « rues » / « pâtés de maisons », algunas consignas con « (pretérito perfecto) » para que no se
  responda con el indefinido.

### Italiano para francófonos (it-from-fr)

Estado (2026-12-08): **listo en local**, oculto, nada aplicado en producción. El italiano de siempre
(desde español: el mismo origen que it-from-en) con la capa de apoyo traducida del **español** al
francés.

- Clave `it-fr`, espacio de ids `itf`; consignas generadas en francés («Traduis en italien»).
- Catálogo `content/from-en/catalog/it-fr/` (7.114 textos, mismos ids que el catálogo `it`) y
  traducciones `content/from-en/it-fr/`, según `content/from-en/BRIEF_IT_FR.md`. El validador busca
  restos de español; las notas «(lo dice …)» pasan a «(dit par …)».
- Alta: `supabase/migrations/20270315120000_it_from_fr_course.sql` (prefijo itf, posición 19; requiere
  20270314120000). Carga: `20270315120100_it_from_fr.sql` (8,9 MB: 40 unidades · 460 lecciones · 700
  palabras · 3.827 ejercicios · 3.049 ítems). Publicación: `supabase/pending/20270315120200_publish_it_from_fr.sql`.
- App: `it-from-fr` oculto; escritura en `content/from-en/generated/writing-it-fr.ts` (36 tareas).
- Pruebas: `content/__tests__/fromFr.test.ts` (todos los cursos para francófonos), `supabase/tests/fromEnContent.test.mjs`.
- Visto en el curso de italiano desde español (en producción, sin tocar): la tarea de escritura de A1 U6
  pide «nel / nella» con habitaciones mientras la lección enseña «in cucina»; en B1 U11 una explicación
  cita «adesso non ci parliamo» y el audio dice «non ci sentiamo più»; en B1 U10 una explicación
  confusa sobre el género de temporale / alluvione.
- Arreglado de paso en it-from-en (sin aplicar): el par de *buonanotte* decía «good evening» → «good night».

### Portugués de Brasil para francófonos (pt-from-fr)

Estado (2026-12-09): **listo en local**, oculto, nada aplicado en producción. El portugués de siempre
(desde español: el mismo origen que pt-from-en) con la capa de apoyo traducida del **español** al
francés.

- Clave `pt-fr`, espacio de ids `ptf`; consignas generadas en francés («Traduis en portugais»).
- Catálogo `content/from-en/catalog/pt-fr/` (7.144 textos) y traducciones `content/from-en/pt-fr/`,
  según `content/from-en/BRIEF_PT_FR.md`.
- Alta: `supabase/migrations/20270316120000_pt_from_fr_course.sql` (prefijo ptf, posición 20; requiere
  20270315120000). Carga: `20270316120100_pt_from_fr.sql` (9 MB: 40 unidades · 460 lecciones · 681
  palabras · 3.867 ejercicios · 3.078 ítems). Publicación: `supabase/pending/20270316120200_publish_pt_from_fr.sql`.
- App: `pt-from-fr` oculto; escritura en `content/from-en/generated/writing-pt-fr.ts` (35 tareas).
- Visto en el portugués desde español (en producción, sin tocar): en A2 U10 la opción incorrecta
  «apagar (la luz)» también es portugués correcto; en B1 U8 (e6cbed552a) la consigna dice «ustedes»
  pero la respuesta usa «a gente»; en A2 U5 «llegué» aceptado para *chegou* (3.ª persona); en A2 U1–U4
  tres textos que son a la vez opción incorrecta y traducción aceptada («pasar», «llevar», «acostumbro»).

### Chino para francófonos (zh-from-fr)

Estado (2026-12-09): **listo en local**, oculto, nada aplicado en producción. El chino de siempre
(desde español: el mismo origen que zh-from-en) con la capa de apoyo traducida del **español** al
francés.

- Clave `zh-fr`, espacio de ids `zhf`; consignas generadas en francés («Écris en pinyin»,
  «Réponds en pinyin»).
- Catálogo `content/from-en/catalog/zh-fr/` (5.951 textos) y traducciones `content/from-en/zh-fr/`,
  según `content/from-en/BRIEF_ZH_FR.md` (tonos, pinyin frente a la ortografía francesa,
  clasificadores, orden de palabras; « (poli) » para 您 y « (plusieurs personnes) » para 你们).
- Alta: `supabase/migrations/20270317120000_zh_from_fr_course.sql` (prefijo zhf, posición 21; requiere
  20270316120000). Carga: `20270317120100_zh_from_fr.sql` (8,3 MB: 40 unidades · 460 lecciones · 641
  palabras · 3.825 ejercicios · 2.969 ítems). Publicación: `supabase/pending/20270317120200_publish_zh_from_fr.sql`.
- App: `zh-from-fr` oculto; escritura en `content/from-en/generated/writing-zh-fr.ts` (37 tareas).
- Generador (content/from-en/course.ts): un repaso generado igual a un ejercicio escrito usa el
  escrito con sus respuestas aceptadas, como en japonés. En zh-fr «Chine» → Zhōngguó salía dos veces
  con distintas respuestas aceptadas; las demás cargas no cambian.
- Para la revisión nativa: pisos (三楼 = « troisième étage » literal; en Francia sería el 2e), 感冒
  traducido « grippe » (es más bien un resfrío), « TGV » para 高铁, 讨论 = « débattre » para no
  confundirlo con 吵架, y 过 / 已经 ambos con « déjà ».
- Visto en el chino desde español (en producción, sin tocar): en B1 U1 (dce7dabf86) el español dice
  «Zhao Jing cumple treinta años» y el chino 下个月就三十岁了 (el mes que viene); en B1 U12 un grupo de
  opciones (llamada al servicio al cliente) no tiene pregunta en el catálogo.

### Japonés para francófonos (ja-from-fr)

Estado (2026-12-09): **listo en local**, oculto, nada aplicado en producción. El japonés de siempre
(desde español: el mismo origen que ja-from-en, con el romaji aceptado) con la capa de apoyo traducida
del **español** al francés.

- Clave `ja-fr`, espacio de ids `jaf`; consignas generadas en francés («Traduis en japonais»,
  «Réponds en japonais»). Los repasos usan withAuthoredCopies como ja-from-en (`spec.target === 'ja'`).
- Catálogo `content/from-en/catalog/ja-fr/` (6.616 textos) y traducciones `content/from-en/ja-fr/`,
  según `content/from-en/BRIEF_JA_FR.md`.
- Alta: `supabase/migrations/20270318120000_ja_from_fr_course.sql` (prefijo jaf, posición 22; requiere
  20270317120000). Carga: `20270318120100_ja_from_fr.sql` (9 MB: 40 unidades · 460 lecciones · 648
  palabras · 3.938 ejercicios · 3.075 ítems). Publicación: `supabase/pending/20270318120200_publish_ja_from_fr.sql`.
- App: como ja-from-en, **sin curso en shared/courses.ts** (el japonés sigue oculto); sin tareas de escritura.
- Validador: los nombres que el español escribe con mayúscula a mitad de oración (María, Sofía) valen
  también al principio de una oración en francés.
- Para la revisión nativa: pisos (1かい = rez-de-chaussée en Francia), «sans doute» evitado para
  きっと, la potencial con « savoir » / « pouvoir », la pasiva con « se faire + infinitif ».
- Visto en el japonés desde español (en producción, sin tocar), además de lo ya anotado para
  ja-from-en: en A2 U1 la opción «Está escribiendo un correo» es distractor en una pregunta y respuesta
  en otra (en francés quedó neutra); en B1 U2 «quedarse» es a la vez opción incorrecta y respuesta
  aceptada de なります; en A2 U8 «はし を ください» y «メニュー を おねがいします» tienen la misma consigna;
  varias respuestas sin 「。」 final (A2 U3–U6).

### Alemán para francófonos (de-from-fr)

Estado (2026-12-09): **listo en local**, oculto, nada aplicado en producción. El alemán de siempre
(desde español: el mismo origen que de-from-en) con la capa de apoyo traducida del **español** al
francés.

- Clave `de-fr`, espacio de ids `def`; consignas generadas en francés («Traduis en allemand»,
  «Réponds en allemand»).
- Catálogo `content/from-en/catalog/de-fr/` (7.221 textos) y traducciones `content/from-en/de-fr/`,
  según `content/from-en/BRIEF_DE_FR.md` (géneros que no coinciden con el francés, casos, verbo en
  segunda posición / al final, haben / sein frente a avoir / être, faux amis).
- Alta: `supabase/migrations/20270319120000_de_from_fr_course.sql` (prefijo def, posición 23; requiere
  20270318120000). Carga: `20270319120100_de_from_fr.sql` (9,8 MB: 42 unidades · 480 lecciones · 705
  palabras · 4.199 ejercicios · 3.362 ítems). Publicación: `supabase/pending/20270319120200_publish_de_from_fr.sql`.
- App: como de-from-en, **sin curso en shared/courses.ts** (el alemán sigue oculto); escritura en
  `content/from-en/generated/writing-de-fr.ts` (15 tareas).
- Para la revisión nativa: Schloss / Burg = « château (palais) » / « château fort »; Konjunktiv I
  comparado con el condicional periodístico francés; « la mutuelle » para la obra social; «frei» no
  significa «gratis» (pero Eintritt frei sí: suavizado).
- Errores del alemán desde español: corregidos (§7). Revisados y sin error: B1 U9 ya acepta
  *um … zu* además de *damit*; en A2 U5 la respuesta «En la cocina.» sí está; la explicación de A2 U12
  es la de su ejercicio.

## 7. Correcciones del alemán desde español (2026-12-09)

`supabase/migrations/20270320120000_de_content_fixes.sql`, **sin aplicar**, generada con
`npm run content:neutral` (sólo textos: mismos ids, publicación y estado; versiones nuevas de 2 ítems).
Para eso el alemán A1–A2 y B1 entraron en TRANCHES (scripts/build-neutral-spanish-sql.ts) y la
migración en NEUTRAL_MIGRATIONS (scripts/neutral-patch.ts): las pruebas de las cargas ya aplicadas
(20270306120000, 20270309120000) comparan la carga + corrección con el generador.

- A1 U1: «¡Buenas noches, señora Weber! ¿Cómo está?» → «¿Qué tal?» (Wie geht's? es coloquial).
- A1 U3: *sechs* se dice «zeks» (s inicial sonora), no «seks».
- A1 U4: *er hat* ya no acepta «ella tiene».
- A2 U11: «Me alegra el regalo» (el alemán no tiene sehr).
- B1 U5: «Ich weiß nicht, wo mein Lebenslauf ist.» (coma y punto). **Audio nuevo** de esa frase
  (de, voz a): generar y subir con `--lang=de` antes de publicar el alemán.
- de-from-en y de-from-fr regenerados con las traducciones movidas a las claves nuevas.
- Validador (content/supplement-checks.ts): las fichas de ordenar van sin comas, así que una respuesta
  con coma ya no se toma por «fichas en orden».

## 7. Cursos para lusófonos: español (es-from-pt)

**2026-12-26: los seis cursos para lusófonos están abiertos** (`status: 'available'` en shared/courses.ts y en
producción). Se aplicaron las seis publicaciones, `20270322120300_word_rush_es_pt` y
`20270325120300_ranked_bank_zh_pt` (el banco entero: reemplaza a los de es, fr e it, que no se aplican).
Rollback: `supabase/rollback/20270322120200_publish_from_pt.down.sql`. Los ven las builds hechas desde ese
cambio. El corrector necesita la v13 de learning-session (ops/learning-session). Los estados «listo en
local, oculto» de abajo son históricos.

Estado (2026-12-09): **listo en local**, oculto, nada aplicado en producción. El curso de español de
siempre (apoyo en inglés) con la capa de apoyo en **portugués de Brasil**: mismo mecanismo que es-fr.

- Clave `es-pt` en `content/from-en/namespaces.ts` (`OTHER_LOCALIZED`): destino `es`, espacio de ids
  `esp`, apoyo `pt` (el tipo `support` admite `'pt'` en namespaces.ts y shared/languages.ts). Consignas
  y títulos generados en portugués (`content/en-src/texts.ts`: «Traduza para o espanhol», «Revisão 1»,
  los mismos textos que ept).
- Catálogo `content/from-en/catalog/es-pt/` (7.649 textos, idéntico al de es-fr) y traducciones
  `content/from-en/es-pt/`, según `content/from-en/BRIEF_ES_PT.md` (você = tú, o senhor = usted,
  vocês = ustedes; sin artículo antes del posesivo; el futuro del subjuntivo no existe; géneros
  distintos; falsos amigos). El validador busca restos de inglés (`ENGLISH_PT`: sin «for», que es
  portugués).
- Alta: `supabase/migrations/20270322120000_es_from_pt_course.sql` (prefijo esp, posición 24; requiere
  20270319120000). Carga: `20270322120100_es_from_pt.sql` (41 unidades · 470 lecciones · 737 palabras
  · 4.091 ejercicios, sin publicar). Publicación: `supabase/pending/20270322120200_publish_es_from_pt.sql`.
- Ranked: `content/ranked-bank/es/support-pt.ts` (974 textos) y `content/word-rush/es-support-pt.ts`
  (132 frases); cargas en `supabase/pending/20270322120300_word_rush_es_pt.sql` y
  `20270322120400_ranked_bank_es_pt.sql` (el banco entero; sólo cambian las filas del español).
- App: `es-from-pt` oculto en shared/courses.ts; `courseLanguageConfig` le da apoyo en portugués;
  escritura en `content/from-en/generated/writing-es-pt.ts` (39 tareas). Nivelación: `es-pt` en
  content/placement/select.ts (el banco se genera al dejar el curso visible).
- Para habilitarlo: aplicar alta + carga (ocultas), con la build que lo muestre publicar, aplicar las
  dos cargas de Ranked, poner `status: 'available'` en shared/courses.ts y regenerar la nivelación.
- Pruebas: `content/__tests__/fromPt.test.ts`, `supabase/tests/fromEnContent.test.mjs`.
- Notas para la revisión nativa (en `notes` de cada unidad): «once/doce» reescrito para
  brasileños (a1-u03), *la guitarra* = violão, «anécdota» = caso, *a lo mejor* = vai ver, *La testigo*
  (b1-u10 9d9ca9e3c6) debería aceptarse también, ejercicios con «(use he + particípio)».

### Francés para lusófonos (fr-from-pt)

Estado (2026-12-09): **listo en local**, oculto. El francés de siempre (desde español: el mismo origen
que fr-from-en) con la capa de apoyo traducida del **español** al portugués de Brasil.

- Clave `fr-pt`, espacio de ids `frp`; consignas generadas en portugués («Traduza para o francês»).
- Catálogo `content/from-en/catalog/fr-pt/` (7.898 textos, idéntico al de fr) y traducciones
  `content/from-en/fr-pt/`, según `content/from-en/BRIEF_FR_PT.md` (tu = você, vous = o senhor /
  vocês, on = a gente; partitivo, y/en, falsos amigos: attendre, entendre, rester, tirer…). El
  validador de restos del español es débil (el español y el portugués comparten muchas palabras).
- Alta: `supabase/migrations/20270323120000_fr_from_pt_course.sql` (prefijo frp, posición 25; requiere
  20270322120000). Carga: `20270323120100_fr_from_pt.sql` (42 unidades · 480 lecciones · 752 palabras ·
  4.198 ejercicios, sin publicar). Publicación: `supabase/pending/20270323120200_publish_fr_from_pt.sql`.
- Ranked: `content/ranked-bank/fr/support-pt.ts` (962 textos). `supabase/pending/20270323120300_ranked_bank_fr_pt.sql`
  es el banco entero (incluye también el portugués del español de 20270322120400). El Word Rush del
  francés no tiene frases propias: usa las de las lecciones.
- App: `fr-from-pt` oculto en shared/courses.ts (posición 25); escritura en
  `content/from-en/generated/writing-fr-pt.ts` (40 tareas).
- Visto en el francés desde español (en producción, sin tocar): A2 U6 (40d923776a) la respuesta dice
  «Ça te dit de aller au cinéma?» sin elisión (debería ser «d’aller»); A1 U11 «quiero» aceptado para
  *j’aime*; A1 U3/U4 «ella tiene» / «ella se llama» aceptados para *il a* / *il s’appelle*.

### Italiano para lusófonos (it-from-pt)

Estado (2026-12-09): **listo en local**, oculto. El italiano de siempre (desde español: el mismo origen
que it-from-en) con la capa de apoyo traducida del **español** al portugués de Brasil.

- Clave `it-pt`, espacio de ids `itp`; consignas generadas en portugués («Traduza para o italiano»).
- Catálogo `content/from-en/catalog/it-pt/` (7.114 textos, idéntico al de it) y traducciones
  `content/from-en/it-pt/`, según `content/from-en/BRIEF_IT_PT.md` (falsos amigos italiano–portugués,
  tu = você, Lei = o senhor / a senhora).
- Alta: `supabase/migrations/20270324120000_it_from_pt_course.sql` (prefijo itp, posición 26; requiere
  20270323120000). Carga: `20270324120100_it_from_pt.sql` (40 unidades · 460 lecciones · 700 palabras ·
  3.827 ejercicios, sin publicar). Publicación: `supabase/pending/20270324120200_publish_it_from_pt.sql`.
- Ranked: `content/ranked-bank/it/support-pt.ts` (959 textos). `supabase/pending/20270324120300_ranked_bank_it_pt.sql`
  es el banco entero (incluye el portugués del español y del francés).
- App: `it-from-pt` oculto en shared/courses.ts (posición 26); escritura en
  `content/from-en/generated/writing-it-pt.ts` (36 tareas).
- Visto en el italiano desde español (en producción, sin tocar): A2 U10 «la veo» / «lo llamo» aceptados
  con el género cambiado; B1 U11 la cita («non ci parliamo») no coincide con el estímulo; A1 U6
  nel/nella frente a «in cucina».

### Chino para lusófonos (zh-from-pt)

Estado (2026-12-10): **listo en local**, oculto. El chino de siempre (desde español: el mismo origen
que zh-from-en y zh-from-fr) con la capa de apoyo traducida del **español** al portugués de Brasil.

- Clave `zh-pt`, espacio de ids `zhp`; consignas generadas en portugués («Escreva em pinyin»,
  «Responda em pinyin»).
- Catálogo `content/from-en/catalog/zh-pt/` (5.951 textos, idéntico al de zh) y traducciones
  `content/from-en/zh-pt/`, según `content/from-en/BRIEF_ZH_PT.md` (pinyin comparado con la
  pronunciación brasileña, 您 = o senhor, 过 = «já», sin 是 antes de adjetivos).
- Alta: `supabase/migrations/20270325120000_zh_from_pt_course.sql` (prefijo zhp, posición 27; requiere
  20270324120000). Carga: `20270325120100_zh_from_pt.sql` (40 unidades · 460 lecciones · 641 palabras ·
  3.825 ejercicios, sin publicar). Publicación: `supabase/pending/20270325120200_publish_zh_from_pt.sql`.
- Ranked: `content/ranked-bank/zh/support-pt.ts` (1.203 textos, dichos con su equivalente brasileño).
  `supabase/pending/20270325120300_ranked_bank_zh_pt.sql` es el banco entero (incluye el portugués de
  es, fr e it).
- App: `zh-from-pt` oculto en shared/courses.ts (posición 27); escritura en
  `content/from-en/generated/writing-zh-pt.ts` (37 tareas).
- Para la revisión nativa: pisos (三楼 = «terceiro andar» literal; en Brasil sería el segundo), 感冒
  como «gripe» / «resfriado», ejemplos con argentinos (阿根廷人) donde a un brasileño le quedaría mejor
  巴西人, «em frente» aceptado para 一直 y para 前面.
- Visto en el chino desde español (en producción, sin tocar): A1 U13 y U14 tienen títulos con inglés
  en el campo chino («工作 Work and languages», «颜色 Colors and descriptions»); A2 U8 (8a2dae1924) el
  español pregunta «¿cuánto pagas?» y el chino afirma 你付八十块; A1 U3 (01bcd38124) el español omite
  «este año» aunque la respuesta lleva 今年.

### Alemán para lusófonos (de-from-pt)

Estado (2026-12-10): **listo en local**, oculto. El alemán de siempre (desde español: el mismo origen
que de-from-en y de-from-fr) con la capa de apoyo traducida del **español** al portugués de Brasil.

- Clave `de-pt`, espacio de ids `dep`; consignas generadas en portugués («Traduza para o alemão»,
  «Responda em alemão»).
- Catálogo `content/from-en/catalog/de-pt/` (7.220 textos) y traducciones `content/from-en/de-pt/`,
  según `content/from-en/BRIEF_DE_PT.md` (Perfekt frente al pretérito perfeito, du / Sie = você / o
  senhor, sujeto obligatorio, sin futuro do subjuntivo, falsos amigos: also, bald, Brief, Tablett…).
- Alta: `supabase/migrations/20270326120000_de_from_pt_course.sql` (prefijo dep, posición 28; requiere
  20270325120000). Carga: `20270326120100_de_from_pt.sql` (42 unidades · 480 lecciones · 705 palabras ·
  4.199 ejercicios, sin publicar). Publicación: `supabase/pending/20270326120200_publish_de_from_pt.sql`.
- Ranked: el alemán no tiene banco avanzado propio (como de-from-fr).
- App: `de-from-pt` oculto en shared/courses.ts (posición 28); escritura en
  `content/from-en/generated/writing-de-pt.ts` (15 tareas).
- Para la revisión nativa: Guten Tag = «boa tarde» (acepta «bom dia» y «olá»; en portugués no hay un
  saludo de todo el día); finde = «eu acho» y glaube = «eu acredito» (acepta «acho») para separar los
  pares; A2 U5 (a28420bcb7) «er» se refiere a der Schlüssel (« a chave »): «Eu sei que ela estava no
  carro (a chave)»; Schloss = «palácio», Burg = «castelo».
- Visto en el alemán desde español (en producción, sin tocar): B1 U10 (4428266ccd) el español dice
  «allí» y el alemán «hier». (B1 U4 «gastar» no es error: el mismo texto es distractor de *sparen* y
  traducción aceptada de *verbrauchen* en B1 U9, y el catálogo los junta en un id.)

### Japonés para lusófonos (ja-from-pt)

Estado (2026-12-10): **listo en local**, oculto. El japonés de siempre (desde español: el mismo origen
que ja-from-en y ja-from-fr, con el romaji aceptado) con la capa de apoyo traducida del **español** al
portugués de Brasil.

- Clave `ja-pt`, espacio de ids `jpt` (no «jap»); consignas generadas en portugués («Traduza para o
  japonês», «Responda em japonês»). Los repasos usan withAuthoredCopies como ja-from-en.
- Catálogo `content/from-en/catalog/ja-pt/` (6.616 textos) y traducciones `content/from-en/ja-pt/`,
  según `content/from-en/BRIEF_JA_PT.md` (pronunciación comparada con la brasileña, こ/そ/あ = este /
  esse / aquele, ね = «né?», palabras que el japonés tomó del portugués: パン, ボタン, カルタ, タバコ).
- Alta: `supabase/migrations/20270327120000_ja_from_pt_course.sql` (prefijo jpt, posición 29; requiere
  20270326120000). Carga: `20270327120100_ja_from_pt.sql` (40 unidades · 460 lecciones · 648 palabras ·
  3.938 ejercicios, sin publicar). Publicación: `supabase/pending/20270327120200_publish_ja_from_pt.sql`.
- Ranked: el japonés no tiene banco avanzado propio. App: `ja-from-pt` oculto en shared/courses.ts
  (posición 29); sin tareas de escritura (como ja-from-fr).
- Para la revisión nativa: pisos (1かい = «térreo»; 5かい = «o nosso 4º andar»), こんばんは = «boa noite
  (ao chegar)» y おやすみなさい = «durma bem» (ambos aceptan «boa noite»), «quedarse» de なります pasó
  a «permanecer» (el mismo texto es distractor y respuesta aceptada; «ficar» queda aceptada), いぬ に
  なかれました = «latiu».
- Visto en el japonés desde español (en producción, sin tocar), además de lo ya anotado: A2 U1
  (6feb921804) la opción correcta «La tarea de japonés en su casa.» no tiene verbo; varios diálogos
  hablan del español (スペイン語) y a un brasileño le quedaría mejor ポルトガル語; B1 U12 (a7a356679b)
  falta el 「？」 final.

## 8. Cursos para italohablantes: español (es-from-it)

**2026-12-26: los seis cursos para italohablantes están abiertos** (shared/courses.ts y producción): las seis
publicaciones, `20270328120300_word_rush_es_it` y `20270331120300_ranked_bank_zh_it` (el banco entero:
reemplaza a los de es, fr y pt, que no se aplican). Rollback:
`supabase/rollback/20270328120200_publish_from_it.down.sql`. Los estados «oculto» de abajo son históricos.

Estado (2026-12-10): **listo en local**, oculto, nada aplicado en producción. El curso de español de
siempre (apoyo en inglés) con la capa de apoyo en **italiano**: mismo mecanismo que es-fr y es-pt.

- Clave `es-it` en `content/from-en/namespaces.ts`: destino `es`, espacio de ids `esi`, apoyo `it` (el
  tipo `support` admite `'it'` en namespaces.ts y shared/languages.ts). Consignas en italiano
  (`content/en-src/texts.ts`: «Traduci in spagnolo», «Rispondi in spagnolo»; los títulos son los de eit,
  ahora `IT_PATH`). Restos de inglés: `ENGLISH_IT` (sin «in», que es italiano). Notas de quién habla:
  «(detto da un uomo / una donna)».
- Catálogo `content/from-en/catalog/es-it/` (7.649 textos, el de es-fr) y traducciones
  `content/from-en/es-it/`, según `content/from-en/BRIEF_ES_IT.md` (tu/Lei/voi = tú/usted/ustedes;
  ser/estar = «essere»; haber siempre en los compuestos y sin concordancia; *creo que* + indicativo;
  *cuando* + subjuntivo; falsos amigos: salir/salire, largo/lungo, todavía/tuttavia, burro…).
- Alta: `supabase/migrations/20270328120000_es_from_it_course.sql` (prefijo esi, posición 30; requiere
  20270327120000). Carga: `20270328120100_es_from_it.sql` (41 unidades · 470 lecciones · 737 palabras
  · 4.091 ejercicios, sin publicar). Publicación: `supabase/pending/20270328120200_publish_es_from_it.sql`.
- Ranked: `content/ranked-bank/es/support-it.ts` (974 textos) y `content/word-rush/es-support-it.ts`
  (132 frases); cargas en `supabase/pending/20270328120300_word_rush_es_it.sql` y
  `20270328120400_ranked_bank_es_it.sql` (el banco entero; sólo cambian las filas del español).
- App: `es-from-it` oculto en shared/courses.ts (`ITALIAN_NAMES`: `courseLanguageConfig` le da apoyo en
  italiano); escritura en `content/from-en/generated/writing-es-it.ts` (39 tareas); nivelación `es-it`.
- Pruebas: `content/__tests__/fromIt.test.ts`, `supabase/tests/fromEnContent.test.mjs`.
- Para la revisión nativa (en `notes` de cada unidad): colores sueltos en masculino aunque una pregunta
  hable de «la chiave» (a1-u05); profesiones femeninas en italiano «ingegnere/medico/avvocato» (a1-u13);
  *enfrente de* = «davanti a» («di fronte a» aceptada); *el título* = «la laurea»; ejercicios con
  «(usa ir a)», «(pretérito indefinido)» y «(pretérito perfecto)» donde el italiano llevaría a otro
  tiempo; «Studio spagnolo da due anni» (b1-u02) admite también *desde hace*.
- Visto en el catálogo (igual que es-fr y es-pt): a2-u11 4b6b011109 da «the girlfriend» como traducción
  aceptada de *el novio*.

### Francés para italohablantes (fr-from-it)

Estado (2026-12-10): **listo en local**, oculto. El francés de siempre (desde español, el mismo origen
que fr-from-en y fr-from-pt) con la capa de apoyo traducida del **español** al italiano.

- Clave `fr-it`, espacio de ids `fri`; consignas en italiano («Traduci in francese», «Rispondi in
  francese»); restos del español: signos, tildes que el italiano no usa y palabras como *qué*, *muy*,
  *también*.
- Catálogo `content/from-en/catalog/fr-it/` (7.898 textos) y traducciones `content/from-en/fr-it/`,
  según `content/from-en/BRIEF_FR_IT.md` (lo que funciona como el italiano: partitivo, *en* = «ne»,
  *y* = «ci», *être* + concordancia; lo difícil: pronombre sujeto obligatorio, *ne… pas*, *vous* =
  «Lei», *avoir* donde el italiano usa «essere» —*j’ai été*, *j’ai vécu*—, *je pense que* +
  indicativo, pronunciación, géneros y falsos amigos: *salir*, *fermer*, *tasse*, *magasin*…).
- Alta: `supabase/migrations/20270329120000_fr_from_it_course.sql` (prefijo fri, posición 31; requiere
  20270328120000). Carga: `20270329120100_fr_from_it.sql` (42 unidades · 480 lecciones · 752 palabras
  · 4.198 ejercicios, sin publicar). Publicación: `supabase/pending/20270329120200_publish_fr_from_it.sql`.
- Ranked: `content/ranked-bank/fr/support-it.ts` (962 textos); carga
  `supabase/pending/20270329120300_ranked_bank_fr_it.sql` (el banco entero, con el italiano del
  francés y del español: reemplaza a 20270328120400).
- App: `fr-from-it` oculto en shared/courses.ts (posición 31); escritura en
  `content/from-en/generated/writing-fr-it.ts` (40 tareas); nivelación `fr-it`.
- Para la revisión nativa: ciudades con nombre italiano (Lione, Parigi, Marsiglia); *la patronne* =
  «la titolare»; *le séjour* = «la permanenza» («il soggiorno» aceptada: el distractor «la sala» de
  a2-u02 también es correcto); participios femeninos aceptados en a2-u02; «(con venir de)» en b1-u02.
- Visto en el francés desde español (en producción, sin tocar): a2-u06 (40d923776a) «Ça te dit de
  aller au cinéma?» sin elisión (debería ser *d’aller*); a2-u12 (f1327ae3eb) la pista pide responder
  «de acuerdo con él o ella» a «Tu es d’accord avec moi?»; a2-u12 (b3c7c5d130) «dá» por «da».

### Portugués de Brasil para italohablantes (pt-from-it)

Estado (2026-12-10): **listo en local**, oculto. El portugués de Brasil de siempre (desde español, el
mismo origen que pt-from-en y pt-from-fr) con la capa de apoyo traducida del **español** al italiano.

- Clave `pt-it`, espacio de ids `pti`; consignas en italiano («Traduci in portoghese», «Rispondi in
  portoghese»); restos del español: signos y palabras que no son ni portuguesas ni italianas.
- Catálogo `content/from-en/catalog/pt-it/` (7.144 textos) y traducciones `content/from-en/pt-it/`,
  según `content/from-en/BRIEF_PT_IT.md` (você = «tu» con el verbo en 3.ª persona, como un «Lei»
  informal; *a gente* = «noi»; ser/estar; perfeito donde el italiano usa el passato prossimo;
  compuestos siempre con *ter*; futuro de subjuntivo; *acho que* + indicativo; falsos amigos:
  *esquisito*, *quarto*, *pais*, *salsa*, *propina*, *demitir*, *farei* = «farò»…).
- Alta: `supabase/migrations/20270330120000_pt_from_it_course.sql` (prefijo pti, posición 32; requiere
  20270329120000). Carga: `20270330120100_pt_from_it.sql` (40 unidades · 460 lecciones · 681 palabras
  · 3.866 ejercicios, sin publicar). Publicación: `supabase/pending/20270330120200_publish_pt_from_it.sql`.
- Ranked: `content/ranked-bank/pt/support-it.ts` (938 textos); carga
  `supabase/pending/20270330120300_ranked_bank_pt_it.sql` (el banco entero: reemplaza a 20270329120300).
- App: `pt-from-it` oculto en shared/courses.ts (posición 32); escritura en
  `content/from-en/generated/writing-pt-it.ts` (35 tareas); nivelación `pt-it`.
- Para la revisión nativa: *oi* = «ciao (per salutare)» y *tchau* = «ciao (per congedarsi)» (ambas
  aceptan «ciao»); *a chefe* = «la responsabile»; frases con «(lei)» o «(parlando di una donna)» donde
  «Lei» al inicio se leería formal; «(con a gente)» y «(perfeito composto)» donde hacen falta.
- Visto en el portugués desde español (en producción, sin tocar): unos 30 ejercicios de traducción
  dicen «Responde…» pero la respuesta es sólo la pregunta (a1-u06 4b0f7c38de y otros, listados en las
  `notes`); a1-u16 7c30a24516 «pasar» es distractor y a la vez respuesta aceptada de *passear*; a2-u04
  e3df42e7a7 «acostumbro» (presente) aceptado para *costumava*; a2-u01/a2-u02 nombran a «Márcio» y
  «Rodrigo» pero los textos no; b1-u08 e6cbed552a pide «ustedes» con «para a gente».

### Chino para italohablantes (zh-from-it)

Estado (2026-12-10): **listo en local**, oculto. El chino de siempre (desde español, el mismo origen
que zh-from-en, zh-from-fr y zh-from-pt) con la capa de apoyo traducida del **español** al italiano.

- Clave `zh-it`, espacio de ids `zhi`; consignas en italiano («Scrivi in pinyin», «Rispondi in
  pinyin»); restos del español: signos y palabras (el pinyin lleva tildes, así que no se buscan).
- Catálogo `content/from-en/catalog/zh-it/` (5.951 textos) y traducciones `content/from-en/zh-it/`,
  según `content/from-en/BRIEF_ZH_IT.md` (tonos; pinyin comparado con sonidos italianos: *x* ≈ «sc»,
  *q* ≈ «ci» con aire, *j* ≈ «gi», *c* = «z» de «pizza»; el pronombre sujeto siempre se dice; 是 no va
  delante de adjetivos; «Lei» al inicio se evita o lleva «(lei)» cuando es 她).
- Alta: `supabase/migrations/20270331120000_zh_from_it_course.sql` (prefijo zhi, posición 33; requiere
  20270330120000). Carga: `20270331120100_zh_from_it.sql` (40 unidades · 460 lecciones · 641 palabras
  · 3.825 ejercicios, sin publicar). Publicación: `supabase/pending/20270331120200_publish_zh_from_it.sql`.
- Ranked: `content/ranked-bank/zh/support-it.ts` (1.203 textos); carga
  `supabase/pending/20270331120300_ranked_bank_zh_it.sql` (el banco entero: reemplaza a 20270330120300).
- App: `zh-from-it` oculto en shared/courses.ts (posición 33); escritura en
  `content/from-en/generated/writing-zh-it.ts` (37 tareas); nivelación `zh-it`.
- Para la revisión nativa: pisos (三楼 = «terzo piano», pero en Italia la planta baja no se cuenta: se
  agregó una frase en a2-u04); 喂 = «pronto»; 碗 = «ciotola»; 为什么 / 因为 = «perché (domanda)» /
  «perché (risposta)»; Li Hua tratado como hombre.
- Visto en el chino desde español (en producción, sin tocar): a1-u03 01bcd38124 omite 今年; a2-u08
  8a2dae1924 la consigna es una pregunta y la respuesta la frase completa; a2-u12 24c339f2bd «但是 más
  fuerte que 可是» (es más bien registro); b1-u01 dce7dabf86 «cumple treinta» por 下个月就三十岁了;
  b1-u06 a78e3c058d atribuye a Wang Ming una frase de Anna; b1-u07 81816d716b «a la una» por 一点多.

### Alemán para italohablantes (de-from-it)

Estado (2026-12-10): **listo en local**, oculto. El alemán de siempre (desde español, el mismo origen
que de-from-en, de-from-fr y de-from-pt) con la capa de apoyo traducida del **español** al italiano.

- Clave `de-it`, espacio de ids `dei`; consignas en italiano («Traduci in tedesco», «Rispondi in
  tedesco»).
- Catálogo `content/from-en/catalog/de-it/` (7.220 textos) y traducciones `content/from-en/de-it/`,
  según `content/from-en/BRIEF_DE_IT.md` (Perfekt ≈ passato prossimo, con el auxiliar casi siempre
  igual; du / Sie / ihr = tu / Lei / voi; sujeto obligatorio; ob / wenn frente al «se» italiano;
  falsos amigos: also, Chef, Termin, bald, Brief, Rock…).
- Alta: `supabase/migrations/20270401120000_de_from_it_course.sql` (prefijo dei, posición 34; requiere
  20270331120000). Carga: `20270401120100_de_from_it.sql` (42 unidades · 480 lecciones · 705 palabras ·
  4.199 ejercicios, sin publicar). Publicación: `supabase/pending/20270401120200_publish_de_from_it.sql`.
- Ranked: el alemán no tiene banco avanzado propio (como de-from-fr y de-from-pt).
- App: `de-from-it` oculto en shared/courses.ts (posición 34); escritura en
  `content/from-en/generated/writing-de-it.ts` (15 tareas).
- Para la revisión nativa: hallo / tschüss = «ciao» / «ciao (quando te ne vai)»; ich werde / du wirst =
  «io … (futuro)» / «tu … (futuro)»; Schloss = «il palazzo» (acepta «il castello»), Burg = «il
  castello»; Brötchen = «il panino»; das Dorf = «il villaggio» (acepta «il paese»); je … desto =
  «quanto (più)» / «tanto (più)»; Pfandflasche = «bottiglia con vuoto a rendere».
- Visto en el alemán desde español (en producción, sin tocar): A1 U16 (82044730f9, 9d175dfea4) dice
  que las estaciones «van al revés» en el hemisferio norte (es el sur; corregido en la traducción, como
  en de-fr); A2 U9 a79673a3d9 «(Responde que el autobús.)» y el alemán sólo trae la pregunta; A2 U13
  el grupo de opciones de 85891c4cd7 no tiene context.question; B1 U9 59ffd47c4b «para ahorrar» lleva
  a um … zu y la respuesta es «damit ich Strom spare» (se agregó «(con damit)»).

### Japonés para italohablantes (ja-from-it)

Estado (2026-12-10): **listo en local**, oculto. El japonés de siempre (desde español, el mismo origen
que ja-from-en, ja-from-fr y ja-from-pt) con la capa de apoyo traducida del **español** al italiano.

- Clave `ja-it`, espacio de ids `jai`; consignas en italiano («Traduci in giapponese», «Rispondi in
  giapponese»); se acepta romaji en las respuestas, como en los otros cursos de japonés.
- Catálogo `content/from-en/catalog/ja-it/` (6.616 textos) y traducciones `content/from-en/ja-it/`,
  según `content/from-en/BRIEF_JA_IT.md` (vocales casi iguales a las italianas; romaji frente a la
  ortografía italiana: *chi* = «ci», *ji* = «gi», *shi* = «sci», *ki* = «chi»; consonantes dobles
  como las doppie; sujeto omitido como en italiano; こ / そ / あ con el toscano «questo / codesto /
  quello»).
- Alta: `supabase/migrations/20270402120000_ja_from_it_course.sql` (prefijo jai, posición 35; requiere
  20270401120000). Carga: `20270402120100_ja_from_it.sql` (40 unidades · 460 lecciones · 648 palabras ·
  3.938 ejercicios, sin publicar). Publicación: `supabase/pending/20270402120200_publish_ja_from_it.sql`.
- Ranked: el japonés no tiene banco avanzado propio. Sin tareas de escritura (como los otros japoneses).
- App: `ja-from-it` oculto en shared/courses.ts (posición 35); nivelación `ja-it`.
- Para la revisión nativa: それ = «codesto (vicino a te)» con pista «(vicino a te)» en las frases a
  traducir (el italiano corriente usa «quello» para それ y あれ); 日本人 / 日本語 = «giapponese
  (persona)» / «giapponese (lingua)»; pisos: 1かい = «piano terra», 2かい = «primo piano»; のぼります =
  «scalare (una montagna)» frente a のります «salire (su un mezzo)»; コンビニ = «minimarket» (acepta
  «konbini»); se quitó «influenza» como aceptada de 風邪 (es «raffreddore»).
- Visto en el japonés desde español (en producción, sin tocar), además de lo ya anotado en ja-from-pt:
  A2 U1 6feb921804 la opción correcta «La tarea de japonés en su casa.» no tiene verbo; A2 U5 el
  contexto dice «mochila» y el japonés かばん; varias frases sin «。» final (A2 U5–U8, B1 U12
  a7a356679b sin «？»); B1 U6 809880bf98 cita un título «どろぼう に ちゅうい！» que el estímulo no
  trae; B1 U1 4ca2c23c03 しょうがっこう の 学生 contra la regla de せいと.
