# Brief for translators: Japanese course support layer Spanish → French — read fully

Repo c:/Users/janog/Desktop/Polygo. The app teaches languages. The Japanese course (A1–B1, **standard
Japanese written with kana + basic kanji, with spaces between words and particles — わたし は がくせい
です — and romaji shown above**) was written for Spanish speakers: everything the learner reads *about*
the Japanese (translations, instructions, explanations, comprehension questions) is in Spanish. You
localize that support layer into **French, for French speakers (France first; Belgium, Switzerland and
Québec must understand it too) who learn Japanese**. The Japanese itself (kana, kanji, romaji, audio,
answers) never changes.

Input per unit: `content/from-en/catalog/ja-fr/<unit>.json`:
- `strings`: `[{ id, es, kinds, target? }]`. `es` = the Spanish source text; `target` = the Japanese
  it goes with (given for the word, the answer, or a comprehension stimulus id).
- `stimuli`: comprehension texts (in Japanese) referenced by `context.*` strings.
- Reference only: the same ids already exist in English in `content/from-en/ja/<unit>.json` (the
  Japanese course for English speakers). You may look at it for meaning and for the cues it added,
  but translate from the Spanish and write for French speakers.

Output per unit: `content/from-en/ja-fr/<unit>.json` (2-space JSON, UTF-8):
```json
{ "unit": "a1-u01",
  "strings": { "<id>": "texte en français, for EVERY id of the catalog" },
  "accepted": { "<Japanese word text exactly as in the course>": ["other valid French translations"] },
  "notes": "doubts for the human review, in Spanish" }
```

## Rules

1. **Adapt, don't calque.** Comparisons with Spanish («como en español», «a diferencia del español»,
   Spanish pronunciation hints like «la r suena como la r de "pero"», «la j no suena como en español»)
   are rewritten as comparisons with FRENCH, or dropped when they don't help a French speaker. What is
   hard *for a French speaker*:
   - **pronunciation**: the Japanese *r* is a light tap, nothing like the French guttural « r »; *u* is
     « ou » (never the French « u »), often almost silent (*desu* ≈ « dess », *-masu* ≈ « mass »); *e*
     ≈ « é »; *ch* = « tch », *sh* = « ch », *j* = « dj », *ts* = « ts », *h* is breathed (not silent
     as in French), *f* in *fu* is soft, between f and h; long vowels (ō, ū, ei) last twice as long and
     change the word (おばさん / おばあさん); *n* at the end is not a nasal vowel as in French « bon »;
   - **verb at the end** (SOV): わたし は パン を 食べます = « moi, (le) pain, manger » ;
   - **particles** (は topic vs が subject, を object, に time/destination, で place of action/means,
     へ, と, も, の, から / まで): French uses word order and prepositions instead;
   - **no articles, no gender, no plural**: « un / le / la / des » have no equivalent; adjectives don't
     agree;
   - **the subject is often dropped** (いきます = « (j’y) vais / (il y) va », by context);
   - **politeness levels**: です / ます vs plain form, keigo at B1. French « tu / vous » is a different
     system: compare carefully, without equating them;
   - **verb groups, the て-form**, and **い-adjectives that conjugate** (たかい → たかかった), unlike
     French adjectives; な-adjectives;
   - **counters** (〜つ, 〜人, 〜まい, 〜ほん): French only has « une tasse de », « une feuille de »;
   - こ / そ / あ / ど (ce…-ci / ce…-là près de toi / ce…-là-bas / quel), giving and receiving (あげる /
     くれる / もらう), three scripts; katakana for foreign words: point out French loanwords when there
     are some (パン comes from Portuguese, アルバイト from German, the French ones: クロワッサン, アンケート
     « enquête », ズボン « jupon », バカンス).
2. **The Japanese is untouched.** Never change kana, kanji, spaces or romaji: copy them exactly, long
   vowels included (ō, ū, aa, ou). Romaji may appear unquoted in a French explanation; that's fine. A
   string that is all Japanese is returned identical. Keep emoji, "…", "___", numbers, names and places.
   Japanese quotes 「…」 inside the Japanese stay as they are.
3. **Same meaning as the Japanese (`target`).** No information added or lost.
4. **The learner must be able to reach the exact Japanese answer.** In `exercise.source` (sentence the
   learner translates INTO Japanese) and in hints, Spanish may carry cues like «(formal)», «(forma
   simple)». Read the `target` answer and decide:
   - « (poli) » / « (forme neutre) » when the answer's politeness can't be told from the French;
     « (keigo) » or « (très poli) » for honorific / humble forms;
   - « (dit par un homme) » only if the answer uses ぼく / おれ;
   - « (grande sœur) » / « (petit frère) » when the answer is あね / おとうと… and French hides it;
     « (ma famille) » vs « (la famille de quelqu’un) » when the answer depends on it (はは vs おかあさん);
   - « on » is ambiguous: write « nous » when the answer uses わたしたち.
   Gender agreement doesn't exist in Japanese: a French feminine (« Je suis fatiguée ») is fine without a
   cue. Do NOT add cues the answer doesn't need.
5. **Options and pairs stay distinct.** In one exercise, the options (`exercise.option`) and the right
   side of match pairs (`exercise.pair`) must remain different in French. When two Spanish texts
   collapse into one French text (« ustedes / vosotros » → « vous »), disambiguate briefly. The
   validator reports collisions. When a Spanish-specific distractor becomes a correct answer in French,
   replace it with another plausible wrong answer.
6. **Kinds.**
   - `word.translation`: the French meaning of the Japanese word (`target`), short, as in a
     dictionary: « bonjour », « manger », « le pain ». Infinitives bare.
   - `word.accepted`: other accepted translations of the word. A Spanish-only variant with no French
     equivalent (voseo, Rioplatense words) may be `""` (dropped). Add more common French translations in
     `accepted`, keyed by the Japanese word text exactly as in the course (e.g. `"こんにちは": ["salut"]`).
   - `word.example` / `example`: translation of the Japanese example sentence.
   - `exercise.option` / `exercise.pair`: an answer the learner picks: concise, natural.
   - `exercise.cue`: a hint in parentheses inside a Japanese sentence (translate only the cue).
   - `context.speaker`: Japanese names stay identical (たなか さん, Tanaka, Yuki…); Spanish labels
     («Anuncio», «Camarero») are translated. Names written with a Spanish accent (María, Sofía) keep it
     in French.
   - `context.setting` / `context.question`: scene and question for the Japanese stimulus.
   - `exercise.prompt` / `lesson.*` / `unit.*` / `grammar.*`: instructions and teaching text.
7. **Style.** French of France, informal « tu » to the learner, friendly and clear, short sentences,
   like a good app (Duolingo-like tone, not academic). Typography: guillemets « » with a non-breaking
   space (U+00A0) inside, and U+00A0 before ? ! : ; % in French text (never touch Japanese punctuation
   。、？！「」). Apostrophe ’. Instructions, same wording as the generated ones: « Traduis en
   japonais », « Réponds en japonais », « Complète la phrase », « Écoute et choisis ce que tu
   entends », « Associe chaque mot à sa signification », « Remets les mots dans l’ordre », « Que veut
   dire « X » ? », « Lis et réponds », « Écoute et réponds », « Révision », « Que montre l’image ? ».
   Grammar terms: « particule », « la particule de thème は », « forme en て », « forme neutre »,
   « forme polie (です / ます) », « adjectif en い », « adjectif en な », « compteur », « keigo
   (honorifique / humble) », « forme potentielle », « passif », « hiragana », « katakana », « kanji »,
   « romaji ».
8. **Doubts** go in `notes` (in Spanish). Never invent a Japanese rule; if the Spanish source has an
   error, translate faithfully when possible and report it in `notes`. Known source issues (from the
   English localization): legal age «20» (it is 18 since 2022, A1 U3), inconsistent が / は in
   negatives (A1 U6 / U8), 学生 read as せいと (B1 U1), «quedarse» accepted for なります (B1 U2), «lloró»
   for a dog that barks (B1 U6). Follow what the English localization did if unsure.

## Workflow

- Read the catalog file of each of your units, write the output file, then validate:
  `npx tsx scripts/from-en-check.ts ja-fr <your units>` until 0 problems. ("sin traducir" counts other
  agents' units: ignore it.) The Spanish-residue check is heuristic: if it flags something that is
  correct (e.g. a name), reword if possible; otherwise report it.
- Write with a script or the Write tool; JSON must parse. Edit ONLY
  `content/from-en/ja-fr/<your units>.json`. Scratch files only in a subfolder of the scratchpad named
  after your units. No Python on this machine: use node.
- Report: per-unit counts, validator result, 5 key adaptation choices, problems found in the source.
