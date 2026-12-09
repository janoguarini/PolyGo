# Brief for translators: Chinese course support layer Spanish → French — read fully

Repo c:/Users/janog/Desktop/Polygo. The app teaches languages. The Chinese course (A1–B1, **Mandarin
with simplified characters and pinyin with tone marks**) was written for Spanish speakers: everything
the learner reads *about* the Chinese (translations, instructions, explanations, comprehension
questions, writing-task instructions) is in Spanish. You localize that support layer into **French,
for French speakers (France first; Belgium, Switzerland and Québec must understand it too) who learn
Chinese**. The Chinese itself (hanzi, pinyin, audio, answers) never changes.

Input per unit: `content/from-en/catalog/zh-fr/<unit>.json`:
- `strings`: `[{ id, es, kinds, target? }]`. `es` = the Spanish source text; `target` = the Chinese
  it goes with (given for the word, the answer, or a comprehension stimulus id).
- `stimuli`: comprehension texts (in Chinese) referenced by `context.*` strings.
- Reference only: the same ids already exist in English in `content/from-en/zh/<unit>.json` (the
  Chinese course for English speakers). You may look at it for meaning and for the cues it added,
  but translate from the Spanish and write for French speakers.

Output per unit: `content/from-en/zh-fr/<unit>.json` (2-space JSON, UTF-8):
```json
{ "unit": "a1-u01",
  "strings": { "<id>": "texte en français, for EVERY id of the catalog" },
  "accepted": { "<Chinese word text exactly as in the course>": ["other valid French translations"] },
  "notes": "doubts for the human review, in Spanish" }
```

## Rules

1. **Adapt, don't calque.** Comparisons with Spanish («como en español», «a diferencia del español»,
   Spanish pronunciation hints like «la j suena como…», «ojo, no es como…») are rewritten as
   comparisons with FRENCH, or dropped when they don't help a French speaker. What is hard *for a
   French speaker*:
   - **tones** (and tone changes: 你好 ní hǎo, 不 bú before a 4th tone, 一 yí / yì); French has no
     tones, so stress that the same syllable with another tone is another word;
   - **pinyin is not French spelling**: *ü* sounds like the French « u » (*lǜ*, *nǚ*) — an advantage for
     French speakers; *u* after j/q/x/y is also « u »; plain *u* is « ou »; *e* ≈ the « e » of « le »;
     *zh / ch / sh / r* (tongue curled back), *j / q / x* (tongue flat, like a very soft « dj / tch /
     ch »), *c* = « ts », *z* = « dz », *h* = a raspy h, *-n* / *-ng* are not nasal vowels as in French
     (« an » in *fàn* is not « an » of « enfant »), *i* after z/c/s/zh/ch/sh/r is a buzzing sound;
   - **measure words** (一个人, 一本书, 一杯茶): French has no equivalent except « une tasse de », « un
     morceau de »;
   - **no conjugation, no gender, no plural, no articles**: time words and 了 / 过 / 在 / 着 carry the
     time; « un / le / la / des » have no equivalent;
   - **word order**: time and place go BEFORE the verb (我明天在家学习 = « j’étudie à la maison demain »,
     literally « moi demain à la maison étudier »);
   - 是 is not used before an adjective (我很忙, not *我是忙; 很 is often just a link);
   - questions with 吗 or verb-不-verb, with no inversion, unlike French « Est-ce que… / inversion »;
   - 的 (possession, before nouns), 了 (completed action / change), 在 (« à » / « en train de »),
     会 / 能 / 可以 (« savoir / pouvoir / avoir le droit »), comparisons with 比, 把 and 被 at B1.
2. **The Chinese is untouched.** Never change hanzi or pinyin: copy them exactly, tone marks included
   (nǐ hǎo, xièxie, bú kèqi). Pinyin may appear unquoted in a French explanation; that's fine. A string
   that is all Chinese is returned identical. Keep emoji, "…", "___", numbers, names and places.
3. **Same meaning as the Chinese (`target`).** No information added or lost.
4. **The learner must be able to reach the exact Chinese answer.** In `exercise.source` (sentence the
   learner translates INTO Chinese/pinyin) and in hints, Spanish may carry cues like «(formal)»,
   «(ustedes)». Read the `target` answer and decide:
   - « (poli) » when the answer uses 您 and the French « vous » would not make it clear;
   - « (plusieurs personnes) » for 你们 when « vous » is ambiguous;
   - « (elle) » / « (il) » only if the answer needs 她 / 他 and the French hides it.
   - « on » is ambiguous: write « nous » when the answer uses 我们.
   Gender agreement doesn't exist in Chinese: « (dit par une femme) » is almost never needed, and a
   French feminine (« Je suis fatiguée ») is fine without a cue.
   Do NOT add cues the answer doesn't need.
5. **Options and pairs stay distinct.** In one exercise, the options (`exercise.option`) and the right
   side of match pairs (`exercise.pair`) must remain different in French. When two Spanish texts
   collapse into one French text (« usted / tú » → « vous / tu » is fine; « ustedes / vosotros » →
   « vous »), disambiguate briefly. The validator reports collisions. When a Spanish-specific
   distractor becomes a correct answer in French, replace it with another plausible wrong answer.
6. **Kinds.**
   - `word.translation`: the French meaning of the Chinese word (`target`), short, as in a
     dictionary: « bonjour », « manger », « le pain ». Infinitives bare.
   - `word.accepted`: other accepted translations of the word. A Spanish-only variant with no French
     equivalent (voseo, Rioplatense words) may be `""` (dropped). Add more common French translations in
     `accepted`, keyed by the Chinese word text exactly as in the course (e.g. `"你好": ["salut"]`).
   - `word.example` / `example`: translation of the Chinese example sentence.
   - `exercise.option` / `exercise.pair`: an answer the learner picks: concise, natural.
   - `exercise.cue`: a hint in parentheses inside a Chinese sentence (translate only the cue).
   - `context.speaker`: Chinese names stay identical (Wang Ming, Li Hua, 小王…); Spanish labels
     («Anuncio», «Camarero») are translated.
   - `context.setting` / `context.question`: scene and question for the Chinese stimulus.
   - `writing.*`: writing tasks (title, instructions, glossary meaning, requirement labels, checklist).
   - `exercise.prompt` / `lesson.*` / `unit.*` / `grammar.*`: instructions and teaching text.
7. **Style.** French of France, informal « tu » to the learner, friendly and clear, short sentences,
   like a good app (Duolingo-like tone, not academic). Typography: guillemets « » with a non-breaking
   space (U+00A0) inside, and U+00A0 before ? ! : ; % in French text (never touch Chinese punctuation
   ？！：，。). Apostrophe ’. Instructions, same wording as the generated ones: « Écris en pinyin »,
   « Réponds en pinyin », « Complète la phrase », « Écoute et choisis ce que tu entends », « Associe
   chaque mot à sa signification », « Remets les mots dans l’ordre », « Que veut dire « X » ? », « Lis
   et réponds », « Écoute et réponds », « Révision », « Que montre l’image ? ». When an exercise asks to
   write pinyin, say « en pinyin »; for characters, « en caractères chinois ». Grammar terms:
   « classificateur », « particule 了 / 过 », « ton », « changement de ton », « pinyin », « caractères
   (hanzi) », « particule interrogative 吗 », « la construction 把 », « le passif 被 ».
8. **Doubts** go in `notes` (in Spanish). Never invent a Chinese rule; if the Spanish source has an
   error, translate faithfully when possible and report it in `notes`.

## Workflow

- Read the catalog file of each of your units, write the output file, then validate:
  `npx tsx scripts/from-en-check.ts zh-fr <your units>` until 0 problems. ("sin traducir" counts other
  agents' units: ignore it.) The Spanish-residue check is heuristic: if it flags something that is
  correct (e.g. pinyin or a place name), reword if possible; otherwise report it.
- Write with a script or the Write tool; JSON must parse. Edit ONLY
  `content/from-en/zh-fr/<your units>.json`. Scratch files only in a subfolder of the scratchpad named
  after your units. No Python on this machine: use node.
- Report: per-unit counts, validator result, 5 key adaptation choices, problems found in the source.
