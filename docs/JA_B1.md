# Japonés B1 (japonés para hispanohablantes)

Estado (2026-12-07): **12 unidades escritas y validadas** (0 problemas en `scripts/ja-check.ts`; 192 palabras, 597 ejercicios escritos, 1.197 en el camino, 940 ítems en `content/ids.lock.json`; `content/__tests__/ja.test.ts`). Carga sin publicar `supabase/migrations/20270312120000_ja_b1.sql` y publicación `supabase/pending/20270312120100_publish_ja_b1.sql`, probadas en PGlite (`supabase/tests/jaB1Content.test.mjs`, 8/8: juega las 120 lecciones). **Carga APLICADA en producción 2026-12-07** (psql, historial 241; oculta y sin publicar) y **1.307 audios generados y subidos**. Dudas para hablantes nativos: en `review.notes` de cada unidad.
Sigue al A1 y al A2 ([JA_A1_A2.md](JA_A1_A2.md)), que ya están cargados en producción sin publicar. Como
todo el japonés, queda **oculto** hasta una versión futura de la app (`shared/languages.ts`:
`status: 'hidden'`). Enfoque: el del alemán B1 ([DE_B1.md](DE_B1.md)). PolyGo enseña, no certifica; el
MCER (y el JLPT N4–N3) es una guía de nivel.

## 1. Reglas editoriales (no negociables)

- **Todo lo del A1/A2 sigue igual** ([JA_A1_A2.md](JA_A1_A2.md) §2–§3): japonés estándar escrito con
  ESPACIOS entre palabras y partículas (`わたし は 学生 です。`), kanji sólo en palabras del vocabulario (y
  nombres con su lectura), números en cifras pegados al contador con su lectura en `readings`, romaji
  Hepburn con macrones, partículas separadas (también か / ね / よ / し / のに al final), adjetivos -na
  pegados a な / に / で (`きれいな`).
- **Idioma de apoyo: español neutro con tú** ([NEUTRAL_SPANISH.md](NEUTRAL_SPANISH.md)): títulos,
  objetivos, explicaciones, consignas, traducciones y preguntas. Nada de voseo ni de vosotros. Léxico
  latinoamericano general: computadora, celular, auto, manejar, boleto.
- **Registro**: el B1 enseña a moverse entre estilos. です/ます por defecto; **estilo llano** (普通形) en
  diálogos entre amigos y familia desde la U1 (`食べた？ — うん、食べた。`); **keigo** básico en la U12. Cada
  diálogo usa un solo registro por hablante, coherente con la relación.
- **Lugares de Japón variados**: Tokio, Osaka, Kioto, Nara, Hiroshima, Sapporo, Fukuoka, Okinawa, Nagoya,
  Kamakura, Nikko, Hakone (en kanji, con su lectura en `readings`). Personajes ficticios: apellidos en
  kanji (田中, 鈴木, 佐藤, 山田, 山本, 中村, 小林, 高橋) y nombres de pila en hiragana (けんた, さくら, ゆい,
  はると, あやか, ひろし, みき, だいすけ); hispanohablantes en katakana. Sin datos de contacto. Precios en
  円, sin inflación.
- **Nivel B1**: textos más largos y naturales que A2 (diálogos de 6–9 líneas, lecturas de 5–8
  oraciones), conectores (それで, だから, でも, それに, ところが), opinión simple. Audio a velocidad 0.95
  (`JA_B1_RATE`; A2: 0.9).

## 2. Estructura

- 12 unidades (`content/ja/b1/unit01…12-*.ts`, exportan `JA_B1_U01`…, tipo `JaUnitDef`), 16 palabras cada
  una (validador: 14–20). Se listan en `content/ja/b1/index.ts`.
- 5 lecciones escritas por unidad + 5 repasos generados = 10 lecciones por unidad, ids `ja-b1-u01-l01`…
- Cada lección: objetivo, introducción con explicación y 2 ejemplos, 2 cierres («Puedes…»),
  **8–10 ejercicios**, al menos un `listen_choice`, los dos últimos de producción (`translate_write` o
  `short_answer`, con la respuesta en japonés).
- Cada unidad: **4–5 estímulos** (`dialogue` / `reading`, con `JA_B1_RATE`) con **2–3 preguntas**
  `question` cada uno (ids `ja.stim.b1-uN-…`), gramática con 3 ejemplos, `review.status: 'draft'` y notas
  de revisión con las dudas para un hablante nativo.
- Sin tareas de escritura (la escritura guiada todavía no separa japonés), como el A1/A2.
- **Formas del B1 que no hay que declarar** (`content/ja-forms.ts`, `jaB1WordForms`; sólo cuentan en el
  B1): de cada verbo enseñado (también los del A1/A2) — potencial (飲める, 食べられる, できる, 来られる) con
  る / ます / ました / ません / ない / なかった / た / て; volitiva (飲もう, 食べよう, しよう, 来よう); pasiva
  (飲まれる, 食べられる, される) y causativa (飲ませる, 食べさせる, させる) con las mismas terminaciones;
  condicional ば (飲めば, 食べれば, すれば, 来れば, あれば); なければ / なくて / なくても / なきゃ (飲まなければ);
  ても (飲んでも); la raíz sola (飲み: 飲みに 行きます) y raíz + そう (ふりそう). De cada adjetivo -i, raíz +
  そう (おいしそう, よさそう). Las del A1/A2 siguen valiendo (ます, た, て, ない, たら, たい, かった, くない…).
  Lo demás (やすい / にくい pegado, すぎる, ちゃう, honoríficos sueltos como おまち) va en `support` (máx. 90; con
  kanji o números, también en `readings`).
- Vocabulario: todo el japonés usa lo enseñado antes (A1, A2 y las unidades B1 anteriores), las palabras
  ya introducidas en la unidad, los nombres declarados o el apoyo de la unidad. Lo comprueba
  `content/ja-checks.ts` (`npx tsx scripts/ja-check.ts "ja B1 U5"`).

Camino propio, como el alemán B1: `content/ja-course.ts` → `JA_B1`, `JA_ALL_COURSE` y `JA_B1_PATH`,
fuera de `JA_PATH` (la carga del A1/A2 no cambia).

## 3. Unidades

Formato: palabras como `texto (romaji)`. Lo del A1/A2 (と おもいます, ので, から, たら, とき, たことが あります,
ほうが いい, つもり, もらいます…) no se repite: se usa libremente.

| #   | Unidad | Gramática principal | Palabras |
| --- | ------ | ------------------- | -------- |
| 1 | Recuerdos de la infancia (子どもの ころの 思い出) | Estilo llano en la conversación entre amigos (食べた？ — うん、食べた); 〜ころ; よく 〜た / 〜て いました (costumbre en el pasado); casual frente a です/ます | 思い出 (omoide), ころ (koro), むかし (mukashi), なつかしい (natsukashii), そだちます (sodachimasu), しょうがっこう (shōgakkō), ちゅうがっこう (chūgakkō), こうこう (kōkō), だいがく (daigaku), せいと (seito), いなか (inaka), うん (un), ううん (uun), なきます (nakimasu), ゆめ (yume), アルバム (arubamu) |
| 2 | Lo que ya puedo hacer (できるように なりました) | Forma potencial (話せる, 食べられる, 来られる, できる); 〜ように なりました (llegar a poder); 〜ように なりたい; potencial con が (日本語が 話せます) | なります (narimasu), よう (yō), うんてん (unten), めんきょ (menkyo), れんしゅう (renshū), ことば (kotoba), がいこくご (gaikokugo), かんじ (kanji), 自分 (jibun), じょうたつ (jōtatsu), つづけます (tsuzukemasu), あきらめます (akiramemasu), だんだん (dandan), すこしずつ (sukoshizutsu), ほとんど (hotondo), ぜんぶ (zenbu) |
| 3 | Propósitos y decisiones (あしたから はやおきしよう) | Forma volitiva (行こう, 食べよう, しよう); 〜(よ)う と おもって います (intención); 〜ことに しました (decidir); 〜ように して います (procurar) | ひっこします (hikkoshimasu), ちょきん (chokin), けんこう (kenkō), うんどう (undō), ダイエット (daietto), きめます (kimemasu), はやおき (hayaoki), ねぼう (nebō), しゅうかん (shūkan), まいあさ (maiasa), ジム (jimu), けいかく (keikaku), もくひょう (mokuhyō), がんばります (ganbarimasu), そろそろ (sorosoro), たてます (tatemasu) |
| 4 | En el trabajo (しりょうを ださなければ なりません) | 〜なければ なりません (obligación); 〜なくても いいです (no hace falta); 〜なきゃ (coloquial); 〜までに (plazo) | 会議 (kaigi), しりょう (shiryō), ざんぎょう (zangyō), じょうし (jōshi), どうりょう (dōryō), きゅうりょう (kyūryō), めんせつ (mensetsu), りれきしょ (rirekisho), しめきり (shimekiri), おきゃくさん (okyakusan), しゅっちょう (shutchō), だします (dashimasu), まもります (mamorimasu), ほうこく (hōkoku), いそぎます (isogimasu), かいしゃ (kaisha) |
| 5 | Viajar por Japón (しんかんせんで 行けば はやいです) | Condicional 〜ば (行けば, 食べれば, やすければ, しずかなら); 〜なら (si es así / en cuanto a); 〜ば よかった (arrepentimiento) | よやく (yoyaku), きっぷ (kippu), しんかんせん (shinkansen), のりかえます (norikaemasu), ちず (chizu), かんこう (kankō), あんない (annai), りょかん (ryokan), とまります (tomarimasu), ちかてつ (chikatetsu), にもつ (nimotsu), パスポート (pasupōto), くうこう (kūkō), なら (nara), ばしょ (basho), ホーム (hōmu) |
| 6 | Lo que me pasó (さいふを ぬすまれました) | Voz pasiva (しかられる, ほめられる, ぬすまれる, される); pasiva de molestia (あめに ふられました); に (agente) | しかります (shikarimasu), ほめます (homemasu), ぬすみます (nusumimasu), さいふ (saifu), けいさつ (keisatsu), どろぼう (dorobō), ふみます (fumimasu), こわします (kowashimasu), おこります (okorimasu), よびます (yobimasu), なくします (nakushimasu), じけん (jiken), こまります (komarimasu), ひどい (hidoi), めいわく (meiwaku), ちゅうい (chūi) |
| 7 | Padres e hijos (こどもに やさいを 食べさせます) | Forma causativa (食べさせる, 行かせる, させる): obligar y dejar hacer; 〜させて ください (pedir permiso); 〜させて もらいます | そだてます (sodatemasu), おや (oya), むすこ (musuko), むすめ (musume), じゆう (jiyū), かよいます (kayoimasu), じゅく (juku), ならいごと (naraigoto), しゅくだい (shukudai), あんしん (anshin), きびしい (kibishii), あまやかします (amayakashimasu), せわ (sewa), ゆるします (yurushimasu), やくそく (yakusoku), ルール (rūru) |
| 8 | Noticias e internet (ニュースに よると) | 〜そうです (dicen que, con forma llana); 〜に よると; 〜らしい; 〜ようです (parece); diferencia con 〜そう (aspecto) de la U1–U3 | ニュース (nyūsu), インターネット (intānetto), スマホ (sumaho), アプリ (apuri), ばんぐみ (bangumi), じょうほう (jōhō), けんさく (kensaku), がめん (gamen), こうこく (kōkoku), はやります (hayarimasu), らしい (rashii), よると (yoruto), どうが (dōga), きじ (kiji), しらべます (shirabemasu), しんじます (shinjimasu) |
| 9 | Cuidar el planeta (ちきゅうの ために) | 〜ために (finalidad) frente a 〜ように (para que); 〜ば 〜ほど (cuanto más… más); 〜ないように | かんきょう (kankyō), ゴミ (gomi), リサイクル (risaikuru), しぜん (shizen), へらします (herashimasu), ふえます (fuemasu), へります (herimasu), エネルギー (enerugī), ちきゅう (chikyū), もんだい (mondai), せつやく (setsuyaku), ふくろ (fukuro), すてます (sutemasu), わけます (wakemasu), ため (tame), ほど (hodo) |
| 10 | Sentimientos (わすれて しまいました) | 〜て しまいました (lamento, algo que se completó sin querer); 〜のに (queja, aunque); 〜かもしれません (quizás); adjetivos de emoción | きもち (kimochi), かなしい (kanashii), さびしい (sabishii), くやしい (kuyashii), はずかしい (hazukashii), こいびと (koibito), けんか (kenka), なかなおり (nakanaori), わかれます (wakaremasu), あやまります (ayamarimasu), しまいます (shimaimasu), のに (noni), かもしれません (kamoshiremasen), ほっと (hotto), なみだ (namida), こころ (kokoro) |
| 11 | Dar y defender una opinión (わたしは そう おもいません) | 〜に ついて (sobre); 〜し、〜し (varias razones); 〜はずです (debería, lo lógico); 〜べきです (deber moral); 〜と いう (citar) | りゆう (riyū), ただしい (tadashii), まちがえます (machigaemasu), はず (hazu), べき (beki), ちがい (chigai), いみ (imi), せつめい (setsumei), くらべます (kurabemasu), けっか (kekka), げんいん (gen'in), かんがえ (kangae), かんがえます (kangaemasu), ぎもん (gimon), じょうしき (jōshiki), し (shi) |
| 12 | Hablar con cortesía (しょうしょう おまちください) | Keigo básico: verbos honoríficos (いらっしゃいます, めしあがります, ごらんに なります, おっしゃいます) y humildes (まいります, もうします, いたします, おります, うかがいます); お〜ください | いらっしゃいます (irasshaimasu), めしあがります (meshiagarimasu), ごらん (goran), おっしゃいます (osshaimasu), まいります (mairimasu), もうします (mōshimasu), いたします (itashimasu), おります (orimasu), うかがいます (ukagaimasu), しつれい (shitsurei), けいご (keigo), かしこまりました (kashikomarimashita), しょうしょう (shōshō), ていねい (teinei), うけつけ (uketsuke), おきゃくさま (okyakusama) |

**Diferencias con el español para trabajar a propósito:** el estilo llano entre amigos frente a です/ます
(en español el registro va por tú / usted, no por la forma del verbo); la pasiva de molestia (あめに
ふられました «me llovió encima»), que el español no tiene; la causativa sirve para «obligar» y para «dejar»
(子どもに あそばせます); ために (mismo sujeto) frente a ように (otro sujeto o verbos no voluntarios); のに
lleva queja o sorpresa, no es un «aunque» neutro; て しまいました suma lamento a lo que pasó; はず (lo
esperable) frente a べき (deber moral); el keigo cambia el verbo según a quién se eleva o se rebaja
(いらっしゃいます para el otro, まいります para uno mismo). Cultura: 名刺 y saludos de trabajo, ざんぎょう,
じゅく, separar la basura por días, おもてなし en el ryokan, puntualidad del しんかんせん.

## 4. Pendiente

- ~~Escribir las 12 unidades~~ HECHO 2026-12-07 (4 agentes en paralelo sobre archivos provisorios).
- ~~Integración, carga y audios~~ HECHO 2026-12-07.
- Habilitarlo en la app junto con el A1/A2 (`levels: ['A1', 'A2', 'B1']`) y aplicar las dos publicaciones.
- Revisión de hablantes nativos (dudas en el `review.notes` de cada unidad).

Convención que surgió al escribir: よう / こと / ため van separadas de に como cualquier partícula
(`よめる よう に なりました`, `ひっこす こと に しました`, `ちきゅう の ため に`); に よると = に + よると; そう です
(oído) = そう + です.
