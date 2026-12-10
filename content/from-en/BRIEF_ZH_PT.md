# Brief for translators: Chinese course support layer Spanish → Brazilian Portuguese — read fully

Repo c:/Users/janog/Desktop/Polygo. The app teaches languages. The Chinese course (A1–B1, **Mandarin
with simplified characters and pinyin with tone marks**) was written for Spanish speakers: everything
the learner reads *about* the Chinese (translations, instructions, explanations, comprehension
questions, writing-task instructions) is in Spanish. You localize that support layer into **Brazilian
Portuguese, for Brazilians who learn Chinese**. The Chinese itself (hanzi, pinyin, audio, answers)
never changes.

Input per unit: `content/from-en/catalog/zh-pt/<unit>.json`:
- `strings`: `[{ id, es, kinds, target? }]`. `es` = the Spanish source text; `target` = the Chinese
  it goes with (given for the word, the answer, or a comprehension stimulus id).
- `stimuli`: comprehension texts (in Chinese) referenced by `context.*` strings.
- Reference only: the same ids already exist in English in `content/from-en/zh/<unit>.json` (the
  Chinese course for English speakers) and in French in `content/from-en/zh-fr/<unit>.json`. You may
  look at them for meaning and for the cues they added, but translate from the Spanish and write for
  Brazilians.

Output per unit: `content/from-en/zh-pt/<unit>.json` (2-space JSON, UTF-8):
```json
{ "unit": "a1-u01",
  "strings": { "<id>": "texto em português, for EVERY id of the catalog" },
  "accepted": { "<Chinese word text exactly as in the course>": ["other valid Portuguese translations"] },
  "notes": "doubts for the human review, in Spanish" }
```

## Rules

1. **Adapt, don't calque.** Comparisons with Spanish («como en español», «a diferencia del español»,
   Spanish pronunciation hints like «la j suena como…», «ojo, no es como…») are rewritten as
   comparisons with PORTUGUESE, or dropped when they don't help a Brazilian. What is hard *for a
   Brazilian*:
   - **tones** (and tone changes: 你好 ní hǎo, 不 bú before a 4th tone, 一 yí / yì); Portuguese has no
     tones, so stress that the same syllable with another tone is another word;
   - **pinyin is not Portuguese spelling**: *x* ≈ a soft « x / ch » of « xícara » but with the tongue
     flat (not like « táxi »); *j* ≈ a soft « dj » (as in Brazilian « dia »), *q* ≈ a soft, aspirated
     « tch » (as in Brazilian « tia »); *zh / ch / sh / r* with the tongue curled back; *c* = « ts »,
     *z* = « dz »; *h* = a raspy h (stronger than the carioca « r » of « rato », never silent); *ü* = the
     French « u » (lips rounded saying « i »), no Portuguese equivalent; *u* after j/q/x/y is that same
     *ü*; *e* ≈ an unrounded « â » (back of the mouth), never « é / ê »; *-n* / *-ng* are not Portuguese
     nasal vowels (*fàn* is not « fã »; the n is pronounced); final *-i* after z/c/s/zh/ch/sh/r is a
     buzzing sound, not « i »; *b / d / g* are unvoiced (like p / t / k without a puff), *p / t / k* have
     a strong puff of air;
   - **measure words** (一个人, 一本书, 一杯茶): Portuguese only has a few (« uma xícara de », « um pedaço
     de »);
   - **no conjugation, no gender, no plural, no articles**: time words and 了 / 过 / 在 / 着 carry the
     time; « o / a / um / uma » have no equivalent;
   - **word order**: time and place go BEFORE the verb (我明天在家学习 = « amanhã eu estudo em casa »,
     literally « eu amanhã em casa estudar »);
   - 是 is not used before an adjective (我很忙, not *我是忙; 很 is often just a link) — careful: 是 is
     « ser », and Brazilians tend to put it everywhere;
   - questions with 吗 or verb-不-verb, word order unchanged (like Portuguese: « Você é chinês? »);
   - 的 (possession, before nouns: 我的书 = « o meu livro »), 了 (completed action / change), 在 (« em » /
     « estar fazendo »: 我在吃饭 = « estou comendo »), 会 / 能 / 可以 (« saber / conseguir / poder »),
     comparisons with 比, 把 and 被 at B1.
2. **The Chinese is untouched.** Never change hanzi or pinyin: copy them exactly, tone marks included
   (nǐ hǎo, xièxie, bú kèqi). Pinyin may appear unquoted in a Portuguese explanation; that's fine. A
   string that is all Chinese is returned identical. Keep emoji, "…", "___", numbers, names and places.
3. **Same meaning as the Chinese (`target`).** No information added or lost.
4. **The learner must be able to reach the exact Chinese answer.** In `exercise.source` (sentence the
   learner translates INTO Chinese/pinyin) and in hints, Spanish may carry cues like «(formal)»,
   «(ustedes)». Read the `target` answer and decide:
   - « o senhor / a senhora » when the answer uses 您 (write it, no cue needed);
   - « vocês » for 你们 (no cue needed), « você » for 你;
   - « (ela) » / « (ele) » only if the answer needs 她 / 他 and the Portuguese hides it.
   - « a gente » is ambiguous: write « nós » when the answer uses 我们.
   Gender agreement doesn't exist in Chinese: « (dito por uma mulher) » is almost never needed, and a
   Portuguese feminine (« Estou cansada ») is fine without a cue.
   Do NOT add cues the answer doesn't need.
5. **Options and pairs stay distinct.** In one exercise, the options (`exercise.option`) and the right
   side of match pairs (`exercise.pair`) must remain different in Portuguese. When two Spanish texts
   collapse into one Portuguese text (« tú / usted » both → « você »), disambiguate briefly (« você » /
   « o senhor »). The validator reports collisions. When a Spanish-specific distractor becomes a
   correct answer in Portuguese, replace it with another plausible wrong answer.
6. **Kinds.**
   - `word.translation`: the Portuguese meaning of the Chinese word (`target`), short, as in a
     dictionary: « olá », « comer », « o pão ». Infinitives bare.
   - `word.accepted`: other accepted translations of the word. A Spanish-only variant with no
     Portuguese equivalent (voseo, Rioplatense words) may be `""` (dropped). Add more common Portuguese
     translations in `accepted`, keyed by the Chinese word text exactly as in the course (e.g.
     `"你好": ["oi"]`).
   - `word.example` / `example`: translation of the Chinese example sentence.
   - `exercise.option` / `exercise.pair`: an answer the learner picks: concise, natural.
   - `exercise.cue`: a hint in parentheses inside a Chinese sentence (translate only the cue).
   - `context.speaker`: Chinese names stay identical (Wang Ming, Li Hua, 小王…); Spanish labels
     («Anuncio», «Camarero») are translated.
   - `context.setting` / `context.question`: scene and question for the Chinese stimulus.
   - `writing.*`: writing tasks (title, instructions, glossary meaning, requirement labels, checklist).
   - `exercise.prompt` / `lesson.*` / `unit.*` / `grammar.*`: instructions and teaching text.
   - Notes inside Chinese examples like «(lo dice una mujer)» are handled by code: if one appears in a
     catalog string, translate it as « (dito por uma mulher) ».
7. **Style.** Brazilian Portuguese, « você » to the learner, friendly and clear, short sentences, like a
   good app (Duolingo-like tone, not academic). Typography: curly quotes “ ” around Portuguese
   quotations; never touch Chinese punctuation (？！：，。). Instructions, same wording as the generated
   ones: « Escreva em pinyin », « Responda em pinyin », « Complete a frase », « Ouça e escolha o que você
   ouve », « Una cada palavra ao seu significado », « Ordene as palavras », « Escreva a palavra
   completa », « O que significa “X”? », « Leia e responda », « Ouça e responda », « Revisão », « O que a
   imagem mostra? ». When an exercise asks to write pinyin, say « em pinyin »; for characters, « em
   caracteres chineses ». Grammar terms: « classificador », « partícula 了 / 过 », « tom », « mudança de
   tom », « pinyin », « caracteres (hanzi) », « partícula interrogativa 吗 », « a construção com 把 »,
   « a voz passiva com 被 ».
8. **Doubts** go in `notes` (in Spanish). Never invent a Chinese rule; if the Spanish source has an
   error, translate faithfully when possible and report it in `notes`.

## Workflow

- Read the catalog file of each of your units, write the output file, then validate:
  `npx tsx scripts/from-en-check.ts zh-pt <your units>` until 0 problems. ("sin traducir" counts other
  agents' units: ignore it.) The Spanish-residue check is heuristic and weak (Spanish and Portuguese
  share many words): re-read your text for Spanish words left untranslated (*pero*, *muy*, *también*,
  *ahora*, *cuando*, *palabra*, *oración*, *y*…).
- Write with a script or the Write tool; JSON must parse. Edit ONLY
  `content/from-en/zh-pt/<your units>.json`. Scratch files only in a subfolder of the scratchpad
  (C:/Users/janog/AppData/Local/Temp/claude/s/381259023873/scratchpad) named after your units. No
  Python on this machine: use node.
- Report: per-unit counts, validator result, 5 key adaptation choices, problems found in the source.
