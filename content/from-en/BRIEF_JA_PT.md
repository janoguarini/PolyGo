# Brief for translators: Japanese course support layer Spanish → Brazilian Portuguese — read fully

Repo c:/Users/janog/Desktop/Polygo. The app teaches languages. The Japanese course (A1–B1, standard
Japanese in kana with some kanji; **romaji is accepted in answers**) was written for Spanish speakers:
everything the learner reads *about* the Japanese (translations, instructions, explanations,
comprehension questions) is in Spanish. You localize that support layer into **Brazilian Portuguese,
for Brazilians who learn Japanese**. The Japanese itself (kana, kanji, romaji, audio, answers) never
changes.

Input per unit: `content/from-en/catalog/ja-pt/<unit>.json`:
- `strings`: `[{ id, es, kinds, target? }]`. `es` = the Spanish source text; `target` = the Japanese
  it goes with (given for the word, the answer, or a comprehension stimulus id).
- `stimuli`: comprehension texts (in Japanese) referenced by `context.*` strings.
- Reference only: the same ids already exist in English in `content/from-en/ja/<unit>.json` and in
  French in `content/from-en/ja-fr/<unit>.json`. You may look at them for meaning and for the cues
  they added, but translate from the Spanish and write for Brazilians.

Output per unit: `content/from-en/ja-pt/<unit>.json` (2-space JSON, UTF-8):
```json
{ "unit": "a1-u01",
  "strings": { "<id>": "texto em português, for EVERY id of the catalog" },
  "accepted": { "<Japanese word text exactly as in the course>": ["other valid Portuguese translations"] },
  "notes": "doubts for the human review, in Spanish" }
```

## Rules

1. **Adapt, don't calque.** Comparisons with Spanish («como en español», «a diferencia del español»,
   Spanish pronunciation hints like «la r suena como la r de "pero"», «la j no suena como en español»)
   are rewritten as comparisons with PORTUGUESE, or dropped when they don't help a Brazilian. What is
   hard *for a Brazilian*:
   - **pronunciation**: Japanese vowels are close to Portuguese ones but never reduced: final *-e* is
     « ê », never « i » (*mae*, *sake*); final *-o* is « ô », never « u »; *u* is often almost silent
     (*desu* ≈ « dés », *-masu* ≈ « mas »); *r* is a light tap like the « r » of « caro » (never the
     guttural « r » of « rato »); *t / d* before *i* / *e* are never « tch / dj » except where the
     romaji writes *chi* / *ji*; *ch* = « tch », *sh* = « x » (of « xícara »), *j* = « dj », *ts* =
     « ts », *h* is breathed like a soft « rr » of « carro »; *f* in *fu* is soft, between f and h;
     long vowels (ō, ū, ei) last twice as long and change the word (おばさん / おばあさん); final *n* is
     not a nasal vowel like « bom » or « pão »; double consonants (きって) have a short pause;
   - **verb at the end** (SOV): わたし は パン を 食べます = « eu, pão, comer »;
   - **particles** (は topic vs が subject, を object, に time/destination, で place of action/means,
     へ, と, も, の, から / まで): Portuguese uses word order and prepositions instead;
   - **no articles, no gender, no plural**: « o / a / um / uma » have no equivalent; adjectives don't
     agree;
   - **the subject is often dropped** (いきます = « vou / vai », by context) — like in Portuguese
     (« Vou ao mercado »), which makes this one easy;
   - **politeness levels**: です / ます vs plain form, keigo at B1. Portuguese « você / o senhor » is a
     different system: compare carefully, without equating them;
   - **verb groups, the て-form**, and **い-adjectives that conjugate** (たかい → たかかった), unlike
     Portuguese adjectives; な-adjectives;
   - **counters** (〜つ, 〜人, 〜まい, 〜ほん): Portuguese only has « uma xícara de », « uma folha de »;
   - こ / そ / あ / ど map nicely to Portuguese « este / esse / aquele / qual » (three distances, like
     Portuguese!) — say so; giving and receiving (あげる / くれる / もらう), three scripts.
   - **Words Japanese took from Portuguese** (worth pointing out when they appear, and only these
     well-established ones): パン (pão), ボタン (botão), カルタ (carta), タバコ (tabaco), カステラ
     (pão de Castela), イギリス (from « inglês »). Also note that Brazil has the largest Japanese
     community outside Japan (São Paulo, Liberdade): a light touch only, where the source talks about
     culture.
2. **The Japanese is untouched.** Never change kana, kanji, spaces or romaji: copy them exactly, long
   vowels included (ō, ū, aa, ou). Romaji may appear unquoted in a Portuguese explanation; that's fine.
   A string that is all Japanese is returned identical. Keep emoji, "…", "___", numbers, names and
   places. Japanese quotes 「…」 inside the Japanese stay as they are.
3. **Same meaning as the Japanese (`target`).** No information added or lost.
4. **The learner must be able to reach the exact Japanese answer.** In `exercise.source` (sentence the
   learner translates INTO Japanese) and in hints, Spanish may carry cues like «(formal)», «(forma
   simple)». Read the `target` answer and decide:
   - « (formal) » / « (forma simples) » when the answer's politeness can't be told from the
     Portuguese; « (keigo) » or « (muito formal) » for honorific / humble forms;
   - « (dito por um homem) » only if the answer uses ぼく / おれ;
   - « (irmã mais velha) » / « (irmão mais novo) » when the answer is あね / おとうと… and Portuguese
     hides it; « (minha família) » vs « (a família de alguém) » when the answer depends on it (はは vs
     おかあさん);
   - « a gente » is ambiguous: write « nós » when the answer uses わたしたち.
   Gender agreement doesn't exist in Japanese: a Portuguese feminine (« Estou cansada ») is fine without
   a cue. Do NOT add cues the answer doesn't need.
5. **Options and pairs stay distinct.** In one exercise, the options (`exercise.option`) and the right
   side of match pairs (`exercise.pair`) must remain different in Portuguese. When two Spanish texts
   collapse into one Portuguese text (« tú / usted » both → « você »), disambiguate briefly. The
   validator reports collisions. When a Spanish-specific distractor becomes a correct answer in
   Portuguese, replace it with another plausible wrong answer.
6. **Kinds.**
   - `word.translation`: the Portuguese meaning of the Japanese word (`target`), short, as in a
     dictionary: « olá », « comer », « o pão ». Infinitives bare.
   - `word.accepted`: other accepted translations of the word. A Spanish-only variant with no
     Portuguese equivalent (voseo, Rioplatense words) may be `""` (dropped). Add more common Portuguese
     translations in `accepted`, keyed by the Japanese word text exactly as in the course (e.g.
     `"こんにちは": ["oi"]`).
   - `word.example` / `example`: translation of the Japanese example sentence.
   - `exercise.option` / `exercise.pair`: an answer the learner picks: concise, natural.
   - `exercise.cue`: a hint in parentheses inside a Japanese sentence (translate only the cue).
   - `context.speaker`: Japanese names stay identical (たなか さん, Tanaka, Yuki…); Spanish labels
     («Anuncio», «Camarero») are translated. Names written with a Spanish accent (María, Sofía) keep it.
   - `context.setting` / `context.question`: scene and question for the Japanese stimulus.
   - `exercise.prompt` / `lesson.*` / `unit.*` / `grammar.*`: instructions and teaching text.
   - Notes inside Japanese examples like «(lo dice una mujer)» are handled by code: if one appears in a
     catalog string, translate it as « (dito por uma mulher) ».
7. **Style.** Brazilian Portuguese, « você » to the learner, friendly and clear, short sentences, like a
   good app (Duolingo-like tone, not academic). Typography: curly quotes “ ” around Portuguese
   quotations; never touch Japanese punctuation (。、？！「」). Instructions, same wording as the
   generated ones: « Traduza para o japonês », « Responda em japonês », « Complete a frase », « Ouça e
   escolha o que você ouve », « Una cada palavra ao seu significado », « Ordene as palavras », « Escreva
   a palavra completa », « O que significa “X”? », « Leia e responda », « Ouça e responda »,
   « Revisão », « O que a imagem mostra? ». Grammar terms: « partícula », « a partícula de tópico は »,
   « forma て », « forma simples », « forma polida (です / ます) », « adjetivo い », « adjetivo な »,
   « contador », « keigo (honorífico / humilde) », « forma potencial », « voz passiva », « hiragana »,
   « katakana », « kanji », « romaji ».
8. **Doubts** go in `notes` (in Spanish). Never invent a Japanese rule; if the Spanish source has an
   error, translate faithfully when possible and report it in `notes`. Known source issues (from the
   English and French localizations): legal age «20» (it is 18 since 2022, A1 U3), inconsistent が / は
   in negatives (A1 U6 / U8), 学生 read as せいと (B1 U1), «quedarse» accepted for なります (B1 U2),
   «lloró» for a dog that barks (B1 U6), floors (1かい = « térreo » in Brazil). Follow what the English
   localization did if unsure.

## Workflow

- Read the catalog file of each of your units, write the output file, then validate:
  `npx tsx scripts/from-en-check.ts ja-pt <your units>` until 0 problems. ("sin traducir" counts other
  agents' units: ignore it.) The Spanish-residue check is heuristic and weak (Spanish and Portuguese
  share many words): re-read your text for Spanish words left untranslated (*pero*, *muy*, *también*,
  *ahora*, *cuando*, *palabra*, *oración*, *y*…).
- Write with a script or the Write tool; JSON must parse. Edit ONLY
  `content/from-en/ja-pt/<your units>.json`. Scratch files only in a subfolder of the scratchpad
  (C:/Users/janog/AppData/Local/Temp/claude/s/381259023873/scratchpad) named after your units. No
  Python on this machine: use node.
- Report: per-unit counts, validator result, 5 key adaptation choices, problems found in the source.
