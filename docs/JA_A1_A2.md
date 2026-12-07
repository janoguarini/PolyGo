# Japonés A1 y A2

Estado (2026-12-07): **28 unidades escritas y validadas (A1 U1–U16, A2 U1–U12; `npx tsx scripts/ja-check.ts` → 0 problemas).** 280 lecciones, 456 palabras, 2.741 ejercicios, 2.154 ítems. **Carga APLICADA en producción 2026-12-07** (psql, historial 239; idioma y curso ocultos, nada publicado), **Zorro Japonés APLICADO** (historial 240) y **2.712 audios ja-JP generados y subidos**. Publicación en `supabase/pending/20270310120100_publish_ja_a1_a2.sql`, para aplicar con la build que habilite el japonés. Teclado japonés en la app (romaji → kanji, hiragana o katakana; `src/features/learning/japaneseIme.ts`). Dudas para revisión nativa: en `review.notes` de cada unidad.
Pedido del dueño: sumar el japonés para hispanohablantes para una versión futura de la app, sin
mostrarlo en las builds que ya están en las tiendas (como el alemán, [DE_A1_A2.md](DE_A1_A2.md)).

Enfoque: el del alemán y el del chino ([ZH_A1_A2.md](ZH_A1_A2.md)). PolyGo enseña, no certifica: el MCER
es una guía de nivel (JLPT N5 / parte de N4 como referencia orientativa, sin copiar listas ni exámenes).
Variante: **japonés estándar (de Tokio), registro cortés (です / ます)**; la forma plana se enseña en A2.
Consignas, traducciones y explicaciones en **español neutro con tú** ([ES_NEUTRAL_GUIDE.md](ES_NEUTRAL_GUIDE.md)):
_celular_, _autobús_, _auto_, nunca voseo.

## 1. Por qué no se ve en la app actual

- `ja` está en **`hidden`** en `shared/languages.ts` (sin curso en `shared/courses.ts`, sin Ranked,
  `levels: []`). Las builds publicadas no conocen `ja`.
- Para habilitarlo en una build futura, ver §6.

## 2. Cómo se escribe el japonés (decisiones)

- **Escritura real**: hiragana, katakana para palabras extranjeras y nombres extranjeros, y **kanji sólo
  en las palabras del vocabulario que ya lo traen** (日本, 学生, 先生, 本, 水, 食べます, 飲みます, 行きます,
  来ます, 見ます, 時, 分, 円, 大きい, 小さい, 一…十, 百, 千, 富士山, 着ます, 歯, 風邪). Todo lo demás en kana.
  Una palabra se escribe siempre igual (la del vocabulario).
- **Espacios entre palabras (わかちがき, como los libros para chicos japoneses)**: cada palabra y cada
  partícula van separadas: `わたし は 学生 です。`, `えき まで あるいて 行きました か？`,
  `いっしょに 行きません か？`, `そう です ね。`. Las partículas (は が を に へ で と も の か ね よ
  から まで より ので) **siempre** sueltas, también las del final. Las conjugaciones van pegadas a su
  palabra (`食べました`, `たかかった`, `まがって`). `て います` y `て ください` van separados:
  `よんで います`, `まって ください`. Así la app pone el romaji encima de cada palabra, los de ordenar se
  arman solos y el validador cuenta palabras. La voz lee la frase sin espacios (`ttsSpeechText`).
- **Signos japoneses** en el japonés: `。` `、` `？` `！` y comillas `「」`. Sin letras latinas.
- **Números**: cifras arábigas pegadas al contador, como se escribe en horizontal: `3時`, `20さい`,
  `500円`, `4にん`. Sin separador de miles (`1000円`). Cada número + contador que aparece lleva su
  lectura en `readings` de la unidad (`'3時': 'sanji'`, `'4時': 'yoji'`, `'1ぷん'`…), con los cambios de
  sonido reales (いっさい, はっさい, じゅっさい, さんびゃく, はっぴゃく, さんぜん, よにん, いっぷん).
  Los números sueltos del vocabulario (一, 二…) se escriben en kanji.
- **Romaji encima** (como el pinyin del chino): Hepburn con vocales largas marcadas (`ō`, `ū`, `ā`, `ī`,
  `ē`: Tōkyō, kōhī, otōsan), partículas como suenan (`wa`, `e`, `o`), `n'` antes de vocal (kin'yōbi). Lo
  calcula `shared/japanese.ts` (`jaReading`) con el diccionario del curso (`content/ja-course.ts`): las
  palabras del vocabulario y sus formas derivadas traen su romaji; el kana suelto se convierte solo;
  lo que tiene kanji o números y no sale del vocabulario se declara en `readings`.
- **Lo que escribe el alumno**: japonés, romaji o kana (corrector 1.3.0, `japanese`, sólo en contenido
  `ja`): `watashi wa gakusei desu` = `watasi ha gakusei desu` = `わたしはがくせいです` = `わたし は 学生 です`.
  Se comparan sin espacios, sin largas (`tōkyō` = `toukyou` = `tokyo`), Kunrei = Hepburn y
  `wo / ha / he` = `o / wa / e`. Un error de una letra en romaji desde 8 letras es tipeo. A cada respuesta
  escrita se le suma su romaji como aceptada (`withRomaji`). Las respuestas escritas del contenido
  **se escriben en japonés**, nunca en romaji.

## 3. Cómo se escribe una unidad (convenciones)

- Archivos: `content/ja/a1/unitNN-<tema>.ts` y `content/ja/a2/unitNN-<tema>.ts`, exportan
  `JA_A1_U01`… / `JA_A2_U01`… (`JaUnitDef`: `names`, `support`, `readings`, `unit`).
- Atajos en `content/ja/helpers.ts`: `ex`, `w(id, texto, romaji, traducción, ejemploJa, ejemploEs, tags,
  extra)`, `dialogue`, `reading`, `question`, `JA_A1_RATE` (0.85) / `JA_A2_RATE` (0.9). Modelo de forma de
  una unidad: `content/de/a1/unit01-hallo.ts` (alemán).
- **Palabras**: las del programa (§4), con el id, texto, romaji y etiquetas de los archivos provisorios.
  Si tienen kanji, su escritura en kana va en `acceptedTexts`. Verbos en forma ます con su grupo
  (`verb-godan`, `verb-ichidan`, `verb-irregular`); adjetivos `i-adjective` / `na-adjective`;
  partículas `particle`; expresiones fijas `expression`.
- **Formas derivadas que no hay que declarar** (`content/ja-forms.ts`): de un verbo, ます / ました / ません /
  ませんでした / ましょう / たい (たく, たかった, たくない, たくなかった) / ながら / て / た / ない / なかった /
  diccionario / たら / たり / ないで; de un adjetivo -i, かった / くない / くなかった / く / くて / ければ / さ
  (いい → よかった…); de un -na, な / に / で; de です, でした / でしょう / だ / だった. Lo demás
  (potencial, volitiva, irregulares sueltos, palabras de apoyo) va en `support` (máximo 90 por unidad;
  con kanji o números, también en `readings`).
- Ids: ejercicios con el marcador `'ja.ex.new'` (lo reemplaza `npm run content:ids`); estímulos
  `ja.stim.a1-u5-<nombre>`.
- Validador: `npx tsx scripts/ja-check.ts "ja A1 U5"`. Reglas en `content/ja-checks.ts`: 5 lecciones de
  6–10 ejercicios, introducción con 2 ejemplos, 2 cierres, al menos una escucha, los dos últimos de
  producción (`translate_write` / `short_answer`, con la respuesta en japonés), 14–20 palabras, todo el
  japonés con palabras ya enseñadas y con romaji.
- Cada unidad: 2–4 estímulos (`dialogue` / `reading`) con 2 preguntas `question` cada uno; audio 0.75–0.9.
- Sin `complete_word` (no hay ortografía letra por letra) ni `imageChoice` con palabras sin emoji claro.
- `review: { status: 'draft', notes: '… Sin revisión nativa …' }`.
- **Nombres**: apellidos japoneses en kanji con su lectura en `readings` (田中 Tanaka, 鈴木 Suzuki,
  佐藤 Satō, 山田 Yamada, 山本 Yamamoto, 中村 Nakamura); nombres de pila en hiragana (けんた, さくら, ゆい,
  はると, あやか, ひろし); hispanohablantes en katakana (マリア, カルロス, アナ, ルイス, ソフィア, ディエゴ).
  Siempre con さん suelto: `田中 さん`.

**Diferencias con el español para trabajar a propósito:** el verbo va al final; las partículas marcan la
función (は tema / が sujeto / を objeto); no hay artículos ni plural; el sujeto se omite cuando se
entiende; は se escribe «ha» y se lee «wa» (へ «e», を «o»); adjetivos -i que se conjugan como verbos
(たかかった, no ~~たかいでした~~); dos verbos «hay» (あります cosas, います seres vivos); niveles de cortesía
(familia propia ちち / ajena おとうさん; さん nunca con el nombre propio); contadores que cambian el número
(よじ, いっぷん, ひとり / ふたり); el «sí» japonés confirma la frase («¿No vas? — はい» = «no voy»). Cultura:
いただきます / ごちそうさま, sacarse los zapatos en casa, おみやげ al volver de viaje, las estaciones al revés
que en Sudamérica (diciembre = invierno), 富士山, おまつり, じんじゃ y おてら, no dar propina.

## 4. Programa

Cada palabra va como `texto (romaji)`. **Una unidad sólo puede usar las palabras de las unidades
anteriores, las suyas y su apoyo.** Los ids, traducciones y etiquetas están en los archivos provisorios
de cada unidad.

### A1

| 1 | Saludos y presentaciones (はじめまして) | X は Y です (は se lee wa); さん; saludos según la hora; hiragana y romaji | こんにちは (konnichiwa), おはよう ございます (ohayō gozaimasu), こんばんは (konbanwa), さようなら (sayōnara), ありがとう ございます (arigatō gozaimasu), すみません (sumimasen), はい (hai), いいえ (iie), わたし (watashi), なまえ (namae), はじめまして (hajimemashite), よろしく おねがいします (yoroshiku onegaishimasu), さん (san), です (desu), じゃあ また (jā mata), おやすみなさい (oyasuminasai), は (wa) |
| 2 | Países, idiomas y profesiones (どこから？) | X は Y じゃ ありません; か (pregunta); も; から (origen); 〜人 y 〜語; katakana de países | 日本 (Nihon), 日本人 (Nihonjin), 日本語 (Nihongo), スペイン語 (Supeingo), メキシコ (Mekishiko), アルゼンチン (Aruzenchin), どこ (doko), から (kara), 学生 (gakusei), 先生 (sensei), かいしゃいん (kaishain), なん (nan), か (ka), も (mo), じゃ ありません (ja arimasen), そう (sō) |
| 3 | Números y edad (なんさい？) | Números del 0 al 1000; 〜さい (edad) y sus cambios (いっさい, はっさい, じゅっさい); なんさい / おいくつ | 一 (ichi), 二 (ni), 三 (san), 四 (yon), 五 (go), 六 (roku), 七 (nana), 八 (hachi), 九 (kyū), 十 (jū), 百 (hyaku), 千 (sen), ゼロ (zero), なんさい (nansai), さい (sai), おいくつ (oikutsu) |
| 4 | Objetos y demostrativos (これは なんですか) | これ / それ / あれ; この / その / あの + sustantivo; の (posesivo); だれの | これ (kore), それ (sore), あれ (are), この (kono), その (sono), あの (ano), 本 (hon), ペン (pen), かばん (kaban), かさ (kasa), とけい (tokei), けいたい (keitai), だれ (dare), の (no), ノート (nōto), めがね (megane) |
| 5 | La familia (かぞく) | います (personas y animales) con が; mi familia (ちち, はは) y la de otros (おとうさん, おかあさん); と; ひとり, ふたり, 〜にん | かぞく (kazoku), ちち (chichi), はは (haha), おとうさん (otōsan), おかあさん (okāsan), あに (ani), あね (ane), おとうと (otōto), いもうと (imōto), きょうだい (kyōdai), こども (kodomo), ともだち (tomodachi), います (imasu), なんにん (nannin), ひとり (hitori), ふたり (futari), と (to), が (ga) |
| 6 | Comida y bebida (たべもの) | Verbos en ます / ません; を (objeto); おいしい; いただきます y ごちそうさまでした | 食べます (tabemasu), 飲みます (nomimasu), 水 (mizu), おちゃ (ocha), コーヒー (kōhī), ごはん (gohan), パン (pan), すし (sushi), ラーメン (rāmen), やさい (yasai), くだもの (kudamono), にく (niku), さかな (sakana), を (o), おいしい (oishii), いただきます (itadakimasu), ごちそうさま でした (gochisōsama deshita) |
| 7 | Rutina y la hora (まいにち) | Hora con 時 y 分 (y sus lecturas: よじ, くじ, いっぷん); に (hora); ごろ; はん; します | おきます (okimasu), ねます (nemasu), はたらきます (hatarakimasu), します (shimasu), べんきょう (benkyō), 時 (ji), 分 (fun), いま (ima), なんじ (nanji), あさ (asa), ひる (hiru), よる (yoru), まいにち (mainichi), に (ni), ごろ (goro), はん (han) |
| 8 | Lugares: hay y está (どこに ありますか) | あります (cosas) e います (seres vivos); X に Y が あります; うえ, した, なか, となり; ここ / そこ / あそこ | あります (arimasu), いえ (ie), へや (heya), つくえ (tsukue), いす (isu), うえ (ue), した (shita), なか (naka), となり (tonari), えき (eki), がっこう (gakkō), コンビニ (konbini), ねこ (neko), いぬ (inu), ここ (koko), そこ (soko), あそこ (asoko) |
| 9 | Ir, venir y el transporte (どこへ 行きますか) | 行きます / 来ます / かえります con へ o に; で (medio de transporte); el pasado ました / ませんでした; きのう, きょう, あした; から〜まで | 行きます (ikimasu), 来ます (kimasu), かえります (kaerimasu), でんしゃ (densha), バス (basu), くるま (kuruma), じてんしゃ (jitensha), ひこうき (hikōki), あるいて (aruite), へ (e), で (de), まで (made), きょう (kyō), あした (ashita), きのう (kinō), しごと (shigoto), せんしゅう (senshū) |
| 10 | De compras (いくらですか) | いくら ですか; 〜円 (y los cientos y miles: さんびゃく, はっせん); これを ください; adjetivos -i delante del sustantivo; colores | いくら (ikura), 円 (en), たかい (takai), やすい (yasui), ください (kudasai), みせ (mise), くつ (kutsu), シャツ (shatsu), ぼうし (bōshi), 大きい (ōkii), 小さい (chiisai), あかい (akai), あおい (aoi), しろい (shiroi), くろい (kuroi), いらっしゃいませ (irasshaimase) |
| 11 | Cómo es: describir (どんな まち？) | Adjetivos -i y -na (きれいな まち); negativo くない / じゃ ありません; とても y あまり〜ない; でも | あたらしい (atarashii), ふるい (furui), きれい (kirei), しずか (shizuka), にぎやか (nigiyaka), ゆうめい (yūmei), いい (ii), わるい (warui), おもしろい (omoshiroi), むずかしい (muzukashii), やさしい (yasashii), とても (totemo), あまり (amari), まち (machi), でも (demo), ひと (hito) |
| 12 | Gustos y habilidades (なにが すきですか) | X が すき / きらい / じょうず / へた です; できます; どんな; よく y ちょっと; 見ます y ききます | すき (suki), きらい (kirai), じょうず (jōzu), へた (heta), できます (dekimasu), スポーツ (supōtsu), おんがく (ongaku), えいが (eiga), うた (uta), サッカー (sakkā), どんな (donna), よく (yoku), ちょっと (chotto), ゲーム (gēmu), りょうり (ryōri), 見ます (mimasu), ききます (kikimasu) |
| 13 | Días de la semana y planes (いっしょに 行きませんか) | Días de la semana; 〜ませんか (invitar) y 〜ましょう; いっしょに; ね y よ al final | げつようび (getsuyōbi), かようび (kayōbi), すいようび (suiyōbi), もくようび (mokuyōbi), きんようび (kin'yōbi), どようび (doyōbi), にちようび (nichiyōbi), なんようび (nan'yōbi), しゅうまつ (shūmatsu), いっしょに (isshoni), たんじょうび (tanjōbi), パーティー (pātī), ね (ne), よ (yo), ひま (hima), いそがしい (isogashii) |
| 14 | El clima y las estaciones (いい てんき ですね) | Pasado de adjetivos (あつかった, しずかでした); estaciones (son al revés que en Sudamérica); ふります; でしょう | はる (haru), なつ (natsu), あき (aki), ふゆ (fuyu), てんき (tenki), あめ (ame), ゆき (yuki), はれ (hare), くもり (kumori), あつい (atsui), さむい (samui), あたたかい (atatakai), すずしい (suzushii), かぜ (kaze), きせつ (kisetsu), ふります (furimasu) |
| 15 | Direcciones en la ciudad (えきは どこですか) | Forma て + ください (まがって ください); みぎ / ひだり / まっすぐ; まえ / うしろ; ちかく; どうやって | みぎ (migi), ひだり (hidari), まっすぐ (massugu), まがります (magarimasu), ちかく (chikaku), とおい (tōi), びょういん (byōin), ぎんこう (ginkō), ゆうびんきょく (yūbinkyoku), こうえん (kōen), レストラン (resutoran), かど (kado), しんごう (shingō), どうやって (dōyatte), まえ (mae), うしろ (ushiro) |
| 16 | Lo que hice: un viaje (りょこうは どうでしたか) | Pasado de verbos, adjetivos y です (どうでしたか, たのしかったです); とります, かいます, あいます; で (lugar de la acción) | りょこう (ryokō), うみ (umi), やま (yama), しゃしん (shashin), とります (torimasu), かいます (kaimasu), あいます (aimasu), たのしい (tanoshii), どう (dō), おみやげ (omiyage), ホテル (hoteru), おんせん (onsen), あそびます (asobimasu), およぎます (oyogimasu), つかれます (tsukaremasu) |

### A2

| 1 | ¿Qué estás haciendo? (いま なにを していますか) | Forma て de los tres grupos; て います (acción en curso); て ください (pedir); もう いちど, ゆっくり | よみます (yomimasu), かきます (kakimasu), はなします (hanashimasu), まちます (machimasu), つかいます (tsukaimasu), あけます (akemasu), しめます (shimemasu), おしえます (oshiemasu), てつだいます (tetsudaimasu), でんわ (denwa), メール (mēru), しんぶん (shinbun), てがみ (tegami), まど (mado), ドア (doa), もう いちど (mō ichido), ゆっくり (yukkuri) |
| 2 | Permisos y reglas (ここで しゃしんを とっても いいですか) | て も いい です か (pedir permiso); て は いけません (prohibición); だめ; carteles y reglas de lugares | すいます (suimasu), はいります (hairimasu), すわります (suwarimasu), たちます (tachimasu), とめます (tomemasu), たばこ (tabako), だめ (dame), びじゅつかん (bijutsukan), としょかん (toshokan), じしょ (jisho), こえ (koe), でんき (denki), つけます (tsukemasu), けします (keshimasu), いけません (ikemasen), ちゅうしゃじょう (chūshajō) |
| 3 | Mis pasatiempos (しゅみは なんですか) | Forma de diccionario y forma ない; しゅみ は 〜こと です; 〜のが すき; ときどき, いつも, ぜんぜん〜ない | しゅみ (shumi), こと (koto), つくります (tsukurimasu), うたいます (utaimasu), おどります (odorimasu), ひきます (hikimasu), ギター (gitā), ピアノ (piano), え (e), まんが (manga), アニメ (anime), はしります (hashirimasu), ときどき (tokidoki), いつも (itsumo), ぜんぜん (zenzen), ほんや (hon'ya) |
| 4 | Experiencias (ふじさんに のぼった ことが ありますか) | た こと が あります (experiencia); 〜たり 〜たり します; まだ y もう; はじめて; 〜かい (veces) | のぼります (noborimasu), 富士山 (Fujisan), きもの (kimono), おまつり (omatsuri), じんじゃ (jinja), おてら (otera), はじめて (hajimete), まだ (mada), もう (mō), かい (kai), なんかい (nankai), しろ (shiro), けしき (keshiki), ふね (fune), のります (norimasu), どうぶつえん (dōbutsuen) |
| 5 | Comparar (どちらが すきですか) | A は B より 〜; A と B と どちらが 〜; A の ほうが 〜; 〜の なかで 〜が いちばん; おなじ / ちがいます | より (yori), ほう (hō), いちばん (ichiban), どちら (dochira), どれ (dore), おなじ (onaji), ちがいます (chigaimasu), ながい (nagai), みじかい (mijikai), おもい (omoi), かるい (karui), はやい (hayai), おそい (osoi), ひろい (hiroi), せまい (semai), ずっと (zutto) |
| 6 | Cómo es una persona (かみが ながい ひと) | X は Y が adjetivo (かみが ながい); て います para estados (めがねを かけて います); verbos de ponerse ropa | かみ (kami), め (me), せ (se), かお (kao), あたま (atama), て (te), あし (ashi), 着ます (kimasu), はきます (hakimasu), かけます (kakemasu), かぶります (kaburimasu), スカート (sukāto), ズボン (zubon), セーター (sētā), わかい (wakai), やせます (yasemasu) |
| 7 | Salud (どうしましたか) | た ほうが いい です (consejo); ない で ください; 〜が いたい; どう しましたか; おだいじに | びょうき (byōki), 風邪 (kaze), くすり (kusuri), ねつ (netsu), いたい (itai), おなか (onaka), のど (nodo), 歯 (ha), からだ (karada), げんき (genki), だいじょうぶ (daijōbu), いしゃ (isha), やすみます (yasumimasu), おだいじに (odaijini), せき (seki), むり (muri) |
| 8 | En el restaurante (ごちゅうもんは？) | Contar cosas con ひとつ, ふたつ, みっつ; 〜に します (elegir); 〜を おねがいします; べつべつに | メニュー (menyū), ちゅうもん (chūmon), ひとつ (hitotsu), ふたつ (futatsu), みっつ (mittsu), てんいん (ten'in), おかいけい (okaikei), カード (kādo), げんきん (genkin), からい (karai), あまい (amai), ジュース (jūsu), ビール (bīru), デザート (dezāto), ていしょく (teishoku), はし (hashi), べつべつ (betsubetsu) |
| 9 | Planes y deseos (なつやすみに なにを しますか) | 〜たい (querer hacer); つもり; よてい; forma diccionario + つもり; と おもいます; らいしゅう, らいねん | つもり (tsumori), よてい (yotei), なつやすみ (natsuyasumi), らいねん (rainen), らいしゅう (raishū), こんど (kondo), ほしい (hoshii), おもいます (omoimasu), りゅうがく (ryūgaku), しけん (shiken), うけます (ukemasu), ならいます (naraimasu), けっこん (kekkon), はじめます (hajimemasu), やめます (yamemasu), いつか (itsuka) |
| 10 | Razones y opiniones (どうしてですか) | ので y から (causa); どうして / なぜ; forma plana + と おもいます; たぶん, きっと; べんり / ふべん | ので (node), どうして (dōshite), なぜ (naze), たぶん (tabun), きっと (kitto), ほんとう (hontō), いけん (iken), さんせい (sansei), はんたい (hantai), だから (dakara), べんり (benri), ふべん (fuben), あんぜん (anzen), きけん (kiken), ひつよう (hitsuyō), わかります (wakarimasu) |
| 11 | Regalos y favores (プレゼントを もらいました) | あげます / もらいます / くれます; て あげます, て もらいます, て くれます; かします / かります / かえします | あげます (agemasu), もらいます (moraimasu), くれます (kuremasu), プレゼント (purezento), はな (hana), おかし (okashi), ケーキ (kēki), かします (kashimasu), かります (karimasu), かえします (kaeshimasu), おくります (okurimasu), うれしい (ureshii), おれい (orei), クリスマス (kurisumasu), おめでとう (omedetō), だれか (dareka) |
| 12 | Si y cuando (あめが ふったら) | 〜たら (si, cuando); 〜とき; forma diccionario + まえに; た + あとで; もし; すぐ | とき (toki), あと (ato), もし (moshi), じかん (jikan), つきます (tsukimasu), でます (demasu), おわります (owarimasu), はじまります (hajimarimasu), わすれます (wasuremasu), おぼえます (oboemasu), しんぱい (shinpai), ちこく (chikoku), まにあいます (maniaimasu), すぐ (sugu), ようい (yōi), れんらく (renraku) |

## 5. Integración (HECHA 2026-12-07)

- Registro, `content:ids`, pruebas (`content/__tests__/ja.test.ts`, `supabase/tests/jaContent.test.mjs` 9/9).
- Carga sin publicar aplicada en producción (historial 239) y Zorro Japonés (historial 240); publicación en
  `supabase/pending/`.
- Audios ja-JP (`ja-JP-Chirp3-HD-Kore` / `Puck`): 2.712 subidos. Si cambia el texto de una unidad, volver a
  correr `npm run tts -- --generate --lang=ja` y `--upload --lang=ja` (incremental).
- **Teclado japonés** (`src/features/learning/japaneseIme.ts`, barra `PinyinCandidateBar` con `japanese`): se
  escribe en romaji con el teclado normal y arriba salen las opciones: la palabra del banco (kanji o
  katakana), el hiragana y el katakana de lo escrito, palabras que empiezan así y lo que usa sólo el
  principio (食べました = 食 + べました: el kanji de cada palabra se indexa con su lectura). Nombres y
  lugares con kanji salen de `jaExtraReadings.generated.ts` (`npm run content:ja-ime` al cambiar las
  unidades; el test avisa). El test comprueba que cada palabra de las respuestas escritas se arma con la
  barra (salvo número + contador, que vale en hiragana o romaji).
- Sin tareas de escritura en esta etapa (la escritura guiada por patrones todavía no separa japonés).

## 6. Para habilitarlo en una build futura

- `shared/languages.ts`: `status: 'available'`, `levels: ['A1', 'A2']`; `'ja'` en el `ORDER` de
  `shared/courses.ts`; filas `available` en `public.languages` / `public.courses`; aplicar la publicación.
- ~~Romaji encima en la app~~ HECHO 2026-12-07 (`src/features/learning/jaReadings.ts` + `TargetText`; botón «Romaji» para ocultarlo, cuenta como ayuda `reading_visible` igual que el pinyin).
  Diccionario: banco de palabras + `jaExtraReadings.generated.ts`; las formas conjugadas se leen por
  partes (kanji con la lectura de su palabra + kana). El test `jaReadings.test.ts` compara cada palabra
  del curso con el romaji del contenido.
- Desplegar learning-session con el corrector 1.3.0 (`ops/learning-session/v11` regenerada).
- Banco de nivelación, Coach (patrones ja-es), Word Rush / Ranked: después.
