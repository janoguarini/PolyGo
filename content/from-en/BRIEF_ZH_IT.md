# Brief for translators: Chinese course support layer Spanish → Italian — read fully

Repo c:/Users/janog/Desktop/Polygo. The app teaches languages. The Chinese course (A1–B1, **Mandarin
with simplified characters and pinyin with tone marks**) was written for Spanish speakers: everything
the learner reads *about* the Chinese (translations, instructions, explanations, comprehension
questions, writing-task instructions) is in Spanish. You localize that support layer into **Italian
(standard Italian of Italy), for Italians who learn Chinese**. The Chinese itself (hanzi, pinyin, audio,
answers) never changes.

Input per unit: `content/from-en/catalog/zh-it/<unit>.json`:
- `strings`: `[{ id, es, kinds, target? }]`. `es` = the Spanish source text; `target` = the Chinese
  it goes with (given for the word, the answer, or a comprehension stimulus id).
- `stimuli`: comprehension texts (in Chinese) referenced by `context.*` strings.
- Reference only: the same ids already exist in English in `content/from-en/zh/<unit>.json`, in French
  in `content/from-en/zh-fr/<unit>.json` and in Brazilian Portuguese in `content/from-en/zh-pt/`. You
  may look at them for meaning and for the cues they added, but translate from the Spanish and write
  for Italians.

Output per unit: `content/from-en/zh-it/<unit>.json` (2-space JSON, UTF-8):
```json
{ "unit": "a1-u01",
  "strings": { "<id>": "testo in italiano, for EVERY id of the catalog" },
  "accepted": { "<Chinese word text exactly as in the course>": ["other valid Italian translations"] },
  "notes": "doubts for the human review, in Spanish" }
```

## Rules

1. **Adapt, don't calque.** Comparisons with Spanish («como en español», «a diferencia del español»,
   Spanish pronunciation hints like «la j suena como…», «ojo, no es como…») are rewritten as
   comparisons with ITALIAN, or dropped when they don't help an Italian. What is hard *for an
   Italian*:
   - **tones** (and tone changes: 你好 ní hǎo, 不 bú before a 4th tone, 一 yí / yì); Italian has no
     tones, so stress that the same syllable with another tone is another word;
   - **pinyin is not Italian spelling**: *x* ≈ a soft « sc » of « scena » with the tongue flat behind
     the lower teeth; *j* ≈ a soft « gi » of « giro » (never hard g); *q* ≈ the « ci » of « ciao » with
     a puff of air (never « qu »); *zh / ch / sh / r* with the tongue curled back; *c* = « z » of
     « pizza » (ts), never « k »; *z* = « z » of « zero » (dz); *h* = a raspy h (Italian has no
     aspirated h); *ü* = the French/Lombard « u » (lips rounded saying « i »); *u* after j/q/x/y is that
     same *ü*; *e* ≈ an unrounded, back vowel, never « è / é »; *-n* / *-ng* are not dropped (*fàn*,
     *máng*); final *-i* after z/c/s/zh/ch/sh/r is a buzzing sound, not « i »; *b / d / g* are
     unvoiced (like p / t / k without a puff), *p / t / k* have a strong puff of air; *ch* is never
     « k » as in « chiesa », *gu* is never « gu » of « guerra »; double consonants don't exist;
   - **measure words** (一个人, 一本书, 一杯茶): Italian only has a few (« una tazza di », « un pezzo
     di »);
   - **no conjugation, no gender, no plural, no articles**: time words and 了 / 过 / 在 / 着 carry the
     time; « il / la / un / una » have no equivalent;
   - **word order**: time and place go BEFORE the verb (我明天在家学习 = « domani studio a casa »,
     literally « io domani a casa studiare »);
   - 是 is not used before an adjective (我很忙, not *我是忙; 很 is often just a link) — careful: 是 is
     « essere », and Italians tend to put it everywhere;
   - **subject pronouns are always said** (我是学生, never just 是学生), while Italian drops them;
   - questions with 吗 or verb-不-verb, word order unchanged (as in Italian: « Sei cinese? »);
   - 的 (possession, before nouns: 我的书 = « il mio libro »), 了 (completed action / change), 在 (« a /
     in » / « stare + gerundio »: 我在吃饭 = « sto mangiando », same idea as Italian), 会 / 能 / 可以
     (« sapere / riuscire / potere »), comparisons with 比, 把 and 被 at B1.
2. **The Chinese is untouched.** Never change hanzi or pinyin: copy them exactly, tone marks included
   (nǐ hǎo, xièxie, bú kèqi). Pinyin may appear unquoted in an Italian explanation; that's fine. A
   string that is all Chinese is returned identical. Keep emoji, "…", "___", numbers, names and places.
3. **Same meaning as the Chinese (`target`).** No information added or lost.
4. **The learner must be able to reach the exact Chinese answer.** In `exercise.source` (sentence the
   learner translates INTO Chinese/pinyin) and in hints, Spanish may carry cues like «(formal)»,
   «(ustedes)». Read the `target` answer and decide:
   - « Lei » (capital L) when the answer uses 您 (no cue needed);
   - « voi » for 你们, « tu » for 你 (no cue needed);
   - **subject pronoun dropped in Italian**: the Chinese always has it. If the Italian verb hides the
     person (« È cinese » could be 他, 她 or 您), add « (lui) » / « (lei) »; a sentence-initial « Lei »
     that means *she* (她) needs « (lei, una donna) » or a rewording, so it is not read as the formal
     « Lei » (您).
   Gender agreement doesn't exist in Chinese: « (detto da una donna) » is almost never needed, and an
   Italian feminine (« Sono stanca ») is fine without a cue.
   Do NOT add cues the answer doesn't need.
5. **Options and pairs stay distinct.** In one exercise, the options (`exercise.option`) and the right
   side of match pairs (`exercise.pair`) must remain different in Italian. When two Spanish texts
   collapse into one Italian text, disambiguate briefly (« perché (domanda) » / « perché (risposta) »).
   The validator reports collisions. When a Spanish-specific distractor becomes a correct answer in
   Italian, replace it with another plausible wrong answer.
6. **Kinds.**
   - `word.translation`: the Italian meaning of the Chinese word (`target`), short, as in a
     dictionary: « ciao », « mangiare », « il pane ». Infinitives bare.
   - `word.accepted`: other accepted translations of the word. A Spanish-only variant with no
     separate Italian equivalent (voseo, Rioplatense words) may be `""` (dropped). Add more common
     Italian translations in `accepted`, keyed by the Chinese word text exactly as in the course (e.g.
     `"你好": ["salve"]`).
   - `word.example` / `example`: translation of the Chinese example sentence.
   - `exercise.option` / `exercise.pair`: an answer the learner picks: concise, natural.
   - `exercise.cue`: a hint in parentheses inside a Chinese sentence (translate only the cue).
   - `context.speaker`: Chinese names stay identical (Wang Ming, Li Hua, 小王…); Spanish labels
     («Anuncio», «Camarero») are translated.
   - `context.setting` / `context.question`: scene and question for the Chinese stimulus.
   - `writing.*`: writing tasks (title, instructions, glossary meaning, requirement labels, checklist).
   - `exercise.prompt` / `lesson.*` / `unit.*` / `grammar.*`: instructions and teaching text.
   - Notes inside Chinese examples like «(lo dice una mujer)» → « (detto da una donna) ».
7. **Style.** Standard Italian, « tu » to the learner, friendly and clear, short sentences, like a good
   app (Duolingo-like tone, not academic). Typography: curly quotes “ ” around Italian quotations,
   apostrophe ’; never touch Chinese punctuation (？！：，。). Instructions, same wording as the generated
   ones: « Scrivi in pinyin », « Rispondi in pinyin », « Completa la frase », « Ascolta e scegli quello
   che senti », « Abbina ogni parola al suo significato », « Metti le parole in ordine », « Scrivi la
   parola completa », « Che cosa significa “X”? », « Leggi e rispondi », « Ascolta e rispondi »,
   « Ripasso », « Che cosa mostra l’immagine? ». When an exercise asks to write pinyin, say « in
   pinyin »; for characters, « in caratteri cinesi ». Grammar terms: « classificatore », « particella
   了 / 过 », « tono », « cambio di tono », « pinyin », « caratteri (hanzi) », « particella interrogativa
   吗 », « la costruzione con 把 », « il passivo con 被 ».
8. **Doubts** go in `notes` (in Spanish). Never invent a Chinese rule; if the Spanish source has an
   error, translate faithfully when possible and report it in `notes`.

## Workflow

- Read the catalog file of each of your units, write the output file, then validate:
  `npx tsx scripts/from-en-check.ts zh-it <your units>` until 0 problems. ("sin traducir" counts other
  agents' units: ignore it.) The Spanish-residue check is heuristic and weak (Spanish and Italian share
  many words): re-read your text for Spanish words left untranslated (*pero*, *muy*, *también*,
  *ahora*, *cuando*, *palabra*, *oración*, *y*, *el*, *los*, *hay*…).
- Write with a script or the Write tool; JSON must parse. Edit ONLY
  `content/from-en/zh-it/<your units>.json`. Scratch files only in a subfolder of the scratchpad
  (C:/Users/janog/AppData/Local/Temp/claude/s/381259023873/scratchpad) named `zh-it-<your units>`. No
  Python on this machine: use node.
- Report: per-unit counts, validator result, 5 key adaptation choices, problems found in the source.
