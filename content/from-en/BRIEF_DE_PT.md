# Brief for translators: German course support layer Spanish → Brazilian Portuguese — read fully

Repo c:/Users/janog/Desktop/Polygo. The app teaches languages. The German course (A1–B1, **standard
German of Germany**: du for friends, Sie for formal) was written for Spanish speakers: everything the
learner reads *about* the German (translations, instructions, explanations, comprehension questions,
writing-task instructions) is in Spanish. You localize that support layer into **Brazilian
Portuguese, for Brazilians who learn German**. The German itself (words, sentences, audio, answers)
never changes.

Input per unit: `content/from-en/catalog/de-pt/<unit>.json`:
- `strings`: `[{ id, es, kinds, target? }]`. `es` = the Spanish source text; `target` = the German it
  goes with (given for the word, the answer, or a comprehension stimulus id).
- `stimuli`: comprehension texts (in German) referenced by `context.*` strings.
- Reference only: the same ids already exist in English in `content/from-en/de/<unit>.json` and in
  French in `content/from-en/de-fr/<unit>.json`. You may look at them for meaning and for the cues
  they added, but translate from the Spanish and write for Brazilians.

Output per unit: `content/from-en/de-pt/<unit>.json` (2-space JSON, UTF-8):
```json
{ "unit": "a1-u01",
  "strings": { "<id>": "texto em português, for EVERY id of the catalog" },
  "accepted": { "<German word text exactly as in the course>": ["other valid Portuguese translations"] },
  "notes": "doubts for the human review, in Spanish" }
```

## Rules

1. **Adapt, don't calque.** Comparisons with Spanish («como en español», «a diferencia del español»,
   Spanish pronunciation hints like «la j suena como la y», «la v suena como f») are rewritten as
   comparisons with PORTUGUESE, or dropped when they don't help a Brazilian. What is hard *for a
   Brazilian*:
   - **three genders** (der / die / das; Portuguese has two, and they often differ: o sol → die
     Sonne, a lua → der Mond, a menina → das Mädchen) and the plurals;
   - **the four cases** (Nominativ, Akkusativ, Dativ, Genitiv) and how they change articles and
     adjective endings; Portuguese only has them in pronouns (ele / o / lhe);
   - **word order**: the verb in second position (V2: « Heute gehe ich… », never *« Heute ich
     gehe »), the verb at the END in subordinate clauses (weil, dass, wenn) and the infinitive /
     participle at the end with modal verbs and the Perfekt; separable verbs (ich stehe um 7 Uhr auf);
   - **Perfekt with haben or sein** where Portuguese uses the simple pretérito perfeito (« eu comi » =
     ich habe gegessen, « eu fui » = ich bin gegangen): the Perfekt is THE spoken past tense; the
     auxiliary choice has no Portuguese equivalent (sein for movement and change of state);
   - **du / ihr / Sie**: du = « você » (informal, but 2nd person: du hast), Sie = « o senhor / a
     senhora » (formal, capital S, conjugated like sie = « eles »), ihr = « vocês » among friends;
   - **the subject is never dropped** (« Estou cansado » → Ich bin müde: the « ich » is required);
   - **no future subjunctive**: « quando eu chegar » → wenn ich ankomme, « se eu tiver tempo » →
     wenn ich Zeit habe;
   - two-way prepositions (in den Park / im Park), Konjunktiv II (ich würde, ich hätte ≈ futuro do
     pretérito « eu iria, eu teria »), noun capitalization, kein vs nicht;
   - **pronunciation**: *ü* (lips rounded saying « i ») and *ö* (lips rounded saying « ê ») don't
     exist in Portuguese; *ch* (ich / ach) doesn't exist either; *h* at the start is breathed, like the
     carioca « r » of « rato » but softer (never silent); *r* at the start is guttural (like many
     Brazilian accents), final *-er* ≈ « a »; *w* = « v », *v* = « f », *z* = « ts », *j* = « i » (ja
     = « iá »), *ei* = « ai », *ie* = « i », *eu / äu* = « ói », *s* before a vowel = « z », *sch* =
     « x » (of « xícara »), *st / sp* at the start = « xt / xp »; *t / d* before *i* are never « tch /
     dj » (Tisch, die); final *-e* is a short « â », never « i » (Name, bitte); no nasal vowels (*an*,
     *in* are not « ã », « ĩ »); final *-b / -d / -g* sound like p / t / k; long vs short vowels matter.
   - What is EASY and worth saying: words shared through Latin or English (Restaurant, Hotel, Musik,
     Familie, Information, Problem, Telefon, Bus), and the Perfekt with sein/haben is close to the
     Portuguese compound tenses in form (« tenho comido » looks like it, but the meaning is different:
     say so where the source compares tenses).
   - False friends for a Brazilian: also = « então / portanto » (not « também »), Chef = « chefe »
     (boss, not a cook), bald = « logo, em breve », fast = « quase », Rente = « aposentadoria »,
     Gymnasium = « ensino médio (escola) », Kurs = « curso », Not = « emergência / necessidade »,
     Note = « nota », Tablett = « bandeja », Tante = « tia », Rock = « saia », Gift = « veneno »,
     Brief = « carta », Rat = « conselho », Kollege = « colega de trabalho », sensibel =
     « sensível (emocionalmente) ».
2. **The German is untouched.** Never change German words or sentences: copy them exactly (umlauts, ß,
   capitalized nouns). German may appear unquoted in a Portuguese explanation; that's fine. A string
   that is all German is returned identical. Keep emoji, "…", "___", numbers, names and places. German
   quotes „…“ inside the German stay as they are.
3. **Same meaning as the German (`target`).** No information added or lost.
4. **The learner must be able to reach the exact German answer.** In `exercise.source` (sentence the
   learner translates INTO German) and in hints, Spanish may carry cues like «(informal)», «(formal)»,
   «(ustedes)». Read the `target` answer and decide:
   - when the answer uses **du**, write « você » (no cue); when it uses **Sie** (formal), write « o
     senhor / a senhora »; when it uses **ihr**, write « vocês » and add « (entre amigos) » only if
     the exercise could also lead to Sie; plural formal Sie = « os senhores ».
   - Portuguese already shows gender for Studentin / Lehrerin / Ärztin (« estudante » is ambiguous:
     « a estudante »); add « (uma mulher) » only where the Portuguese hides it.
   - « a gente » is ambiguous: write « nós » when the answer uses wir (unless the answer uses man).
   - Portuguese drops the subject: when the German answer has a pronoun the Portuguese hides (« Está
     chovendo » = Es regnet is fine; « Moro em Berlim » = Ich wohne… is fine), only add it if the
     person would otherwise be unclear (« Ele mora… » vs « Ela mora… »).
   Do NOT add cues the answer doesn't need.
5. **Options and pairs stay distinct.** In one exercise, the options (`exercise.option`) and the right
   side of match pairs (`exercise.pair`) must remain different in Portuguese. When two Spanish texts
   collapse into one Portuguese text (« tú / usted » both → « você »), disambiguate briefly (« você » /
   « o senhor »). The validator reports collisions. When a Spanish-specific distractor becomes a
   correct answer in Portuguese, replace it with another plausible wrong answer.
6. **Kinds.**
   - `word.translation`: the Portuguese meaning of the German word (`target`), short, as in a
     dictionary: « olá », « comer », « a casa » (with the Portuguese article when the German is a
     noun). Infinitives bare.
   - `word.accepted`: other accepted translations of the word. A Spanish-only variant with no
     Portuguese equivalent (voseo, Rioplatense words) may be `""` (dropped). Add more common Portuguese
     translations in `accepted`, keyed by the German word text exactly as in the course (e.g.
     `"Hallo": ["oi"]`).
   - `word.example` / `example`: translation of the German example sentence.
   - `exercise.option` / `exercise.pair`: an answer the learner picks: concise, natural.
   - `exercise.cue`: a hint in parentheses inside a German sentence (translate only the cue).
   - `context.speaker`: German names stay identical (Anna, Herr Müller…); Spanish labels («Anuncio»,
     «Camarero») are translated. Names written with a Spanish accent (María, Sofía, Martín) keep it.
   - `context.setting` / `context.question`: scene and question for the German stimulus.
   - `writing.*`: writing tasks (title, instructions, glossary meaning, requirement labels, checklist).
   - `exercise.prompt` / `lesson.*` / `unit.*` / `grammar.*`: instructions and teaching text.
   - Notes inside German examples like «(lo dice una mujer)» are handled by code: if one appears in a
     catalog string, translate it as « (dito por uma mulher) ».
7. **Style.** Brazilian Portuguese, « você » to the learner, friendly and clear, short sentences, like a
   good app (Duolingo-like tone, not academic). Typography: curly quotes “ ” around Portuguese
   quotations; leave German quotes „…“ as they are. Instructions, same wording as the generated ones:
   « Traduza para o alemão », « Responda em alemão », « Complete a frase », « Ouça e escolha o que você
   ouve », « Una cada palavra ao seu significado », « Ordene as palavras », « Escreva a palavra
   completa », « O que significa “X”? », « Leia e responda », « Ouça e responda », « Revisão », « O que
   a imagem mostra? ». Grammar terms: « casos (nominativo, acusativo, dativo, genitivo) », « gênero
   (masculino, feminino, neutro) », « Perfekt (≈ pretérito perfeito) », « Präteritum », « verbos
   separáveis », « verbos modais », « verbo na segunda posição », « verbo no final », « Konjunktiv II
   (≈ futuro do pretérito) », « preposições de dois casos ».
8. **Doubts** go in `notes` (in Spanish). Never invent a German rule; if the Spanish source has an
   error, translate faithfully when possible and report it in `notes`.

## Workflow

- Read the catalog file of each of your units, write the output file, then validate:
  `npx tsx scripts/from-en-check.ts de-pt <your units>` until 0 problems. ("sin traducir" counts other
  agents' units: ignore it.) The Spanish-residue check is heuristic and weak (Spanish and Portuguese
  share many words): re-read your text for Spanish words left untranslated (*pero*, *muy*, *también*,
  *ahora*, *cuando*, *palabra*, *oración*, *y*…).
- Write with a script or the Write tool; JSON must parse. Edit ONLY
  `content/from-en/de-pt/<your units>.json`. Scratch files only in a subfolder of the scratchpad
  (C:/Users/janog/AppData/Local/Temp/claude/s/381259023873/scratchpad) named after your units. No
  Python on this machine: use node.
- Report: per-unit counts, validator result, 5 key adaptation choices, problems found in the source.
