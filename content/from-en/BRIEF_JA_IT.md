# Brief for translators: Japanese course support layer Spanish → Italian — read fully

Repo c:/Users/janog/Desktop/Polygo. The app teaches languages. The Japanese course (A1–B1, standard
Japanese in kana with some kanji; **romaji is accepted in answers**) was written for Spanish speakers:
everything the learner reads *about* the Japanese (translations, instructions, explanations,
comprehension questions) is in Spanish. You localize that support layer into **Italian (standard
Italian of Italy), for Italians who learn Japanese**. The Japanese itself (kana, kanji, romaji, audio,
answers) never changes.

Input per unit: `content/from-en/catalog/ja-it/<unit>.json`:
- `strings`: `[{ id, es, kinds, target? }]`. `es` = the Spanish source text; `target` = the Japanese
  it goes with (given for the word, the answer, or a comprehension stimulus id).
- `stimuli`: comprehension texts (in Japanese) referenced by `context.*` strings.
- Reference only: the same ids already exist in English in `content/from-en/ja/<unit>.json`, in French
  in `content/from-en/ja-fr/<unit>.json` and in Brazilian Portuguese in `content/from-en/ja-pt/`. You
  may look at them for meaning and for the cues they added, but translate from the Spanish and write
  for Italians.

Output per unit: `content/from-en/ja-it/<unit>.json` (2-space JSON, UTF-8):
```json
{ "unit": "a1-u01",
  "strings": { "<id>": "testo in italiano, for EVERY id of the catalog" },
  "accepted": { "<Japanese word text exactly as in the course>": ["other valid Italian translations"] },
  "notes": "doubts for the human review, in Spanish" }
```

## Rules

1. **Adapt, don't calque.** Comparisons with Spanish («como en español», «a diferencia del español»,
   Spanish pronunciation hints like «la r suena como la r de "pero"», «la j no suena como en español»)
   are rewritten as comparisons with ITALIAN, or dropped when they don't help an Italian. What is hard
   *for an Italian*:
   - **pronunciation**: Japanese vowels are very close to Italian ones (a, i, u, e, o, always clear),
     which makes this easy — say so; but *u* is often almost silent (*desu* ≈ « dess », *-masu* ≈
     « mass »); *r* is a single light tap like the « r » of « caro », never rolled; *ch* = « ci » of
     « ciao » (*chi* = « ci »), *j* = « gi » of « giro » (*ji* = « gi »), *sh* = « sc » of « scena »
     (*shi* = « sci »), *ts* = « z » of « pizza »; *ki / ke* = « chi / che », *gi / ge* = « ghi /
     ghe » (romaji is not Italian spelling: *ge* is never « ge » of « gelato », *ki* never « ci »);
     *h* is breathed (Italian h is silent); *f* in *fu* is soft, between f and h; *y* = the « i » of
     « ieri »; *z* = voiced « s » of « rosa » or « z » of « zero »; long vowels (ō, ū, ei) last twice as
     long and change the word (おばさん / おばあさん); double consonants (きって) are a short pause, like
     Italian doppie — say so, Italians are good at this!
   - **verb at the end** (SOV): わたし は パン を 食べます = « io, pane, mangiare »;
   - **particles** (は topic vs が subject, を object, に time/destination, で place of action/means,
     へ, と, も, の, から / まで): Italian uses word order and prepositions instead;
   - **no articles, no gender, no plural**: « il / la / un / una » have no equivalent; adjectives don't
     agree;
   - **the subject is often dropped** (いきます = « vado / va », by context) — like in Italian
     (« Vado al mercato »), which makes this one easy;
   - **politeness levels**: です / ます vs plain form, keigo at B1. Italian « tu / Lei » is a different
     system: compare carefully, without equating them;
   - **verb groups, the て-form**, and **い-adjectives that conjugate** (たかい → たかかった), unlike
     Italian adjectives; な-adjectives;
   - **counters** (〜つ, 〜人, 〜まい, 〜ほん): Italian only has « una tazza di », « un foglio di »;
   - こ / そ / あ / ど: three distances, like the Tuscan « questo / codesto / quello » (standard Italian
     mostly uses two: « questo / quello ») — say so lightly; giving and receiving (あげる / くれる /
     もらう), three scripts.
   - Loanwords from Portuguese (パン = pão, « pane ») are fine to mention as Latin cousins of Italian
     words; don't invent Italian loanwords. Well-known Italian words used in Japan (パスタ, ピザ,
     カプチーノ) may be pointed out where they appear.
2. **The Japanese is untouched.** Never change kana, kanji, spaces or romaji: copy them exactly, long
   vowels included (ō, ū, aa, ou). Romaji may appear unquoted in an Italian explanation; that's fine.
   A string that is all Japanese is returned identical. Keep emoji, "…", "___", numbers, names and
   places. Japanese quotes 「…」 inside the Japanese stay as they are.
3. **Same meaning as the Japanese (`target`).** No information added or lost.
4. **The learner must be able to reach the exact Japanese answer.** In `exercise.source` (sentence the
   learner translates INTO Japanese) and in hints, Spanish may carry cues like «(formal)», «(forma
   simple)». Read the `target` answer and decide:
   - « (formale) » / « (forma piana) » when the answer's politeness can't be told from the Italian;
     « (keigo) » or « (molto formale) » for honorific / humble forms;
   - « (detto da un uomo) » only if the answer uses ぼく / おれ;
   - « (sorella maggiore) » / « (fratello minore) » when the answer is あね / おとうと… and Italian
     hides it; « (la mia famiglia) » vs « (la famiglia di qualcuno) » when the answer depends on it
     (はは vs おかあさん);
   - a sentence-initial « Lei » that means *she* needs « (lei, una donna) » or a rewording, so it is
     not read as the formal « Lei ».
   Gender agreement doesn't exist in Japanese: an Italian feminine (« Sono stanca ») is fine without a
   cue. Do NOT add cues the answer doesn't need.
5. **Options and pairs stay distinct.** In one exercise, the options (`exercise.option`) and the right
   side of match pairs (`exercise.pair`) must remain different in Italian. When two Spanish texts
   collapse into one Italian text, disambiguate briefly. The validator reports collisions. When a
   Spanish-specific distractor becomes a correct answer in Italian, replace it with another plausible
   wrong answer.
6. **Kinds.**
   - `word.translation`: the Italian meaning of the Japanese word (`target`), short, as in a
     dictionary: « ciao », « mangiare », « il pane ». Infinitives bare.
   - `word.accepted`: other accepted translations of the word. A Spanish-only variant with no separate
     Italian equivalent (voseo, Rioplatense words) may be `""` (dropped). Add more common Italian
     translations in `accepted`, keyed by the Japanese word text exactly as in the course (e.g.
     `"こんにちは": ["salve"]`).
   - `word.example` / `example`: translation of the Japanese example sentence.
   - `exercise.option` / `exercise.pair`: an answer the learner picks: concise, natural.
   - `exercise.cue`: a hint in parentheses inside a Japanese sentence (translate only the cue).
   - `context.speaker`: Japanese names stay identical (たなか さん, Tanaka, Yuki…); Spanish labels
     («Anuncio», «Camarero») are translated. Names written with a Spanish accent (María, Sofía) keep it.
   - `context.setting` / `context.question`: scene and question for the Japanese stimulus.
   - `exercise.prompt` / `lesson.*` / `unit.*` / `grammar.*`: instructions and teaching text.
   - Notes inside Japanese examples like «(lo dice una mujer)» → « (detto da una donna) ».
7. **Style.** Standard Italian, « tu » to the learner, friendly and clear, short sentences, like a good
   app (Duolingo-like tone, not academic). Typography: curly quotes “ ” around Italian quotations,
   apostrophe ’; never touch Japanese punctuation (。、？！「」). Instructions, same wording as the
   generated ones: « Traduci in giapponese », « Rispondi in giapponese », « Completa la frase »,
   « Ascolta e scegli quello che senti », « Abbina ogni parola al suo significato », « Metti le parole
   in ordine », « Scrivi la parola completa », « Che cosa significa “X”? », « Leggi e rispondi »,
   « Ascolta e rispondi », « Ripasso », « Che cosa mostra l’immagine? ». Grammar terms: « particella »,
   « la particella del tema は », « forma in て », « forma piana », « forma cortese (です / ます) »,
   « aggettivo in い », « aggettivo in な », « classificatore », « keigo (onorifico / umile) »,
   « forma potenziale », « forma passiva », « hiragana », « katakana », « kanji », « romaji ».
8. **Doubts** go in `notes` (in Spanish). Never invent a Japanese rule; if the Spanish source has an
   error, translate faithfully when possible and report it in `notes`. Known source issues (from the
   English, French and Portuguese localizations): legal age «20» (it is 18 since 2022, A1 U3),
   inconsistent が / は in negatives (A1 U6 / U8), 学生 read as せいと (B1 U1), «quedarse» accepted for
   なります (B1 U2), «lloró» for a dog that barks (B1 U6), floors (in Japan 1かい is the ground floor,
   « piano terra » in Italy, where the 1st floor is the one above). Follow what the English
   localization did if unsure.

## Workflow

- Read the catalog file of each of your units, write the output file, then validate:
  `npx tsx scripts/from-en-check.ts ja-it <your units>` until 0 problems. ("sin traducir" counts other
  agents' units: ignore it.) The Spanish-residue check is heuristic and weak (Spanish and Italian share
  many words): re-read your text for Spanish words left untranslated (*pero*, *muy*, *también*,
  *ahora*, *cuando*, *palabra*, *oración*, *y*, *el*, *los*, *hay*…).
- Write with a script or the Write tool; JSON must parse. Edit ONLY
  `content/from-en/ja-it/<your units>.json`. Scratch files only in a subfolder of the scratchpad
  (C:/Users/janog/AppData/Local/Temp/claude/s/381259023873/scratchpad) named `ja-it-<your units>`. No
  Python on this machine: use node.
- Report: per-unit counts, validator result, 5 key adaptation choices, problems found in the source.
