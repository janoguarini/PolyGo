# Brief for translators: course support layer Spanish → English — read fully

Repo c:/Users/janog/Desktop/Polygo. The app teaches languages. The French course (A1–B1) was written for
Spanish speakers: everything the learner reads *about* the French (translations, instructions,
explanations, comprehension questions, writing-task instructions) is in Spanish. You localize that
support layer into **English, for English speakers (US first, UK too) who learn French**. The French
itself (words, sentences, audio, answers) never changes.

Input per unit: `content/from-en/catalog/<target>/<unit>.json`:
- `strings`: `[{ id, es, kinds, target? }]`. `es` = the Spanish text; `target` = the French it goes with
  (given for the word, the answer, or a comprehension stimulus id).
- `stimuli`: comprehension texts (in French) referenced by `context.*` strings.

Output per unit: `content/from-en/<target>/<unit>.json` (2-space JSON, UTF-8):
```json
{ "unit": "a1-u01",
  "strings": { "<id>": "English text, for EVERY id of the catalog" },
  "accepted": { "<French word text exactly as in the course>": ["other valid English translations"] },
  "notes": "doubts for the human review, in Spanish" }
```

## Rules

1. **Adapt, don't calque.** Rewrite comparisons with Spanish («como en español», tú/usted, ser/estar,
   género como en español, «ojo, no es como…») as comparisons with ENGLISH, or drop them when they
   don't help an English speaker. Explain what is hard *for an English speaker*: grammatical gender
   and agreement, tu vs vous (English has one "you"), the subjunctive, passé composé vs imparfait,
   être/avoir as auxiliaries, reflexive verbs, liaison, silent letters, false friends from English
   (actually ≠ actuellement, library ≠ librairie, eventually ≠ éventuellement, sensible ≠ sensible,
   attend ≠ attendre, college ≠ collège, deception ≠ déception, rest ≠ rester, journey ≠ journée,
   sympathetic ≠ sympathique, coin ≠ coin, pain ≠ pain, assist ≠ assister…).
2. **The French is untouched.** French words and sentences inside a string stay exactly as they are
   (same accents, apostrophes, spaces, «guillemets» or *asterisks* around them). A string that is all
   French is returned identical. Keep emoji, "…", "___", numbers, names and places.
3. **Same meaning as the French (`target`).** No information added or lost.
4. **The learner must be able to reach the exact French answer.** English loses information that
   Spanish carried. In `exercise.source` (sentence the learner translates INTO French), and in hints,
   add a short cue in parentheses whenever the French answer depends on something English does not
   show:
   - formality / number of "you": "Are you tired? (informal)", "(formal)", "(you all)";
   - gender of the speaker or of "you"/"they": "I'm tired. (said by a woman)", "they (women)";
   - anything else Spanish made explicit (e.g. "ellas"). Read the `target` answer to decide.
   Do NOT add cues that the Spanish didn't need and the answer doesn't need.
5. **Options and pairs stay distinct.** In one exercise, the options (`exercise.option`) and the right
   side of match pairs (`exercise.pair`) must remain different from each other in English. When two
   Spanish texts collapse into one English text ("tú" / "usted" → "you"), disambiguate: "you
   (informal)" / "you (formal)". The validator reports collisions.
6. **Kinds.**
   - `word.translation`: the English meaning of the French word (`target`), short, as in a
     dictionary: "hello", "to eat", "the bread". Infinitives with "to".
   - `word.accepted`: other accepted translations of the word. A Spanish-only variant with no English
     equivalent may be `""` (dropped). Add more common English translations in `accepted`, keyed by
     the French word text (e.g. `"salut": ["hi", "bye"]`).
   - `word.example` / `example`: translation of the French example sentence.
   - `exercise.option` / `exercise.pair`: an answer the learner picks: concise, natural.
   - `exercise.cue`: a hint in parentheses inside a French sentence ("Je ___ (ser) étudiant" →
     translate only the cue: "to be").
   - `context.speaker`: names stay identical; Spanish labels ("Anuncio", "Camarero") are translated.
   - `context.setting` / `context.question`: scene and question for the French stimulus.
   - `writing.*`: writing tasks (title, instructions, glossary meaning, requirement labels, checklist).
   - `exercise.prompt` / `lesson.*` / `unit.*` / `grammar.*`: instructions and teaching text.
7. **Style.** American English spelling, friendly, clear, second person "you", short sentences, like a
   good app (Duolingo-like tone, not academic). Imperatives for instructions: "Translate into French",
   "Complete the sentence", "Listen and choose what you hear", "Match each word with its meaning",
   "Put the words in order", "Write the whole word", "What does “X” mean?", "Answer in French",
   "Read and answer", "Listen and answer", "Review". Use “curly quotes” for English; leave French
   quoted as it was. Grammar terms: "passé composé", "imparfait", "subjunctive", "conditional",
   "future", "near future (aller + infinitive)", "reflexive verbs", "direct/indirect object
   pronouns", "agreement".
8. **Doubts** go in `notes` (in Spanish). Never invent a French rule; if the Spanish source has an error,
   translate faithfully when possible and report it in `notes`.

## Workflow

- Read the catalog file of each of your units, write the output file, then validate:
  `npx tsx scripts/from-en-check.ts fr <your units>` until 0 problems. ("sin traducir" counts other
  agents' units: ignore it.) The Spanish-residue check is heuristic: if it flags something that is
  correct (e.g. a French or English word), reword if possible; otherwise report it.
- Write with a script or the Write tool; JSON must parse. Edit ONLY `content/from-en/fr/<your units>.json`.
  Scratch files only in a subfolder of the scratchpad named after your units.
- Report: per-unit counts, validator result, 5 key adaptation choices, problems found in the source.

## Portuguese (pt) — Brazilian Portuguese course

The course teaches **Brazilian Portuguese** (você, ônibus, celular…). Everything above applies; replace
the French examples with these:
- What is hard for an English speaker: gender and agreement, ser vs estar (English has one "to be"),
  você/vocês vs tu (Brazil uses você with the 3rd person verb), contractions (no, na, do, da, pelo,
  num), the personal infinitive, the subjunctive (que eu fale, se eu falasse, quando eu falar),
  pretérito perfeito vs imperfeito, nasal vowels (ão, ãe, õe, -em), object pronoun placement (Brazilian
  "me ajuda" vs European "ajuda-me"), "a gente" = "we" (informal).
- False friends from English: pretender ≠ pretend, puxar ≠ push, parentes ≠ parents, livraria ≠
  library, atualmente ≠ actually, eventualmente ≠ eventually, realizar ≠ realize, assistir ≠ assist,
  esquisito ≠ exquisite, costume ≠ costume, fábrica ≠ fabric, data ≠ data, novela ≠ novel, educado ≠
  educated, injúria ≠ injury, sensível ≠ sensible, apontamento, collar…
- Cues in `exercise.source`: "(informal)" is rarely needed (você covers both), but add "(you all)"
  for vocês, "(said by a woman)" when the answer is obrigada/cansada/pronta…, "(a woman)" for
  professora/amiga, "(we, informal: a gente)" when the answer uses a gente, "(use estar)" only if
  the English could reasonably lead to the other verb.
- Grammar terms: "present tense", "preterite (pretérito perfeito)", "imperfect (imperfeito)",
  "subjunctive", "future subjunctive", "personal infinitive", "contractions".
- Validate with `npx tsx scripts/from-en-check.ts pt <your units>`. The French typography rules don't
  apply: use “curly quotes” in English.

## Italian (it) — standard Italian course

The course teaches **standard Italian** (tu for friends, Lei for formal). Everything above applies;
replace the French examples with these:
- What is hard for an English speaker: gender and agreement, articles (il/lo/la/i/gli/le, l'),
  articulated prepositions (del, nella, sul…), essere vs avere as auxiliaries in the passato prossimo
  (and agreement: sono andata), passato prossimo vs imperfetto, tu vs Lei (formal "you" uses the 3rd
  person, capital L), dropped subject pronouns, reflexive verbs, the subjunctive (penso che sia),
  the conditional, ci and ne, piacere ("mi piace" = it pleases me), double consonants (pala/palla,
  caro/carro), c/g before e/i.
- False friends from English: libreria ≠ library (biblioteca), attualmente ≠ actually (in realtà),
  eventualmente ≠ eventually (alla fine), parenti ≠ parents (genitori), camera ≠ camera, fattoria ≠
  factory (fabbrica), sensibile ≠ sensible, argomento ≠ argument, preservativo ≠ preservative,
  morbido ≠ morbid, pretendere ≠ pretend, educato ≠ educated, magazzino ≠ magazine, stampa ≠ stamp,
  confrontare ≠ confront, delusione ≠ delusion, annoiato ≠ annoyed, rumore ≠ rumor.
- Cues in `exercise.source`: "(informal)" / "(formal)" for tu vs Lei, "(you all)" for voi, "(said by
  a woman)" for sono stanca / sono andata / grazie mille, cara…, "(a woman)" for amica/professoressa,
  "(men or a mixed group)" for loro/sono andati when gender matters.
- Grammar terms: "present tense", "passato prossimo", "imperfetto", "future", "conditional",
  "subjunctive", "articulated prepositions", "reflexive verbs", "direct/indirect object pronouns".
- Validate with `npx tsx scripts/from-en-check.ts it <your units>`. The French typography rules don't
  apply: use “curly quotes” in English.

## Chinese (zh) — Mandarin, simplified characters + pinyin

The course teaches **Mandarin with simplified characters and pinyin with tone marks**. Everything
above applies; replace the French examples with these:
- Never change hanzi or pinyin: copy them exactly, tone marks included (nǐ hǎo, xièxie, bú kèqi).
  Pinyin may appear unquoted in an English explanation; that's fine.
- What is hard for an English speaker: tones (and tone sandhi: 你好 ní hǎo, 不 bú before a 4th tone,
  一 yí/yì), measure words (一个人, 一本书, 一杯茶), no verb conjugation or plurals (time words and 了 /
  过 / 在 / 着 carry the time instead), word order (time and place go BEFORE the verb: 我明天在家学习),
  是 is not used with adjectives (我很忙, not *我是忙; 很 is often just glue), questions with 吗 or
  verb-不-verb with no word-order change, 的 for possession and before nouns, 了 (completed action /
  change of state), 在 (at / -ing), 会/能/可以 (can), comparisons with 比, 把 and 被 at B1.
- Explanations that compared Chinese with Spanish now compare it with English: "like English, the
  verb doesn't change for 'he'", "unlike English, no 'is' before an adjective", "the question
  keeps statement word order, then add 吗", "English 'the' and 'a' have no equivalent".
- Cues in `exercise.source`: "(formal)" when the answer uses 您, "(you all)" for 你们, "(she)" or
  "(he)" only if the answer needs 她/他 and the English hides it. Gender agreement doesn't exist, so
  "(said by a woman)" is almost never needed.
- Names: keep the Chinese names as the course writes them (Wang Ming, Li Hua, 小王…). Argentine names
  and places may stay as cultural context.
- Writing in pinyin: when an exercise asks to write pinyin, say "in pinyin"; when it asks for
  characters, say "in Chinese characters".
- Grammar terms: "measure word (classifier)", "aspect particle 了 / 过", "tone", "tone change",
  "pinyin", "characters (hanzi)", "question particle 吗", "the 把 construction", "the passive 被".
- Validate with `npx tsx scripts/from-en-check.ts zh <your units>`. Use “curly quotes” in English.

## German (de) — standard German (Germany)

The course teaches **standard German** (du for friends, Sie for formal). Everything above applies;
replace the French examples with these:
- German words and sentences stay exactly as given (umlauts, ß, capitalized nouns).
- What is hard for an English speaker: three genders (der/die/das) and their plurals, the four cases
  (Nominativ, Akkusativ, Dativ, Genitiv) and how they change articles and adjective endings, verb
  second (V2) word order and the verb at the end of subordinate clauses (weil, dass, wenn) and with
  modal verbs / Perfekt, separable verbs (ich stehe um 7 Uhr auf), haben vs sein in the Perfekt, du vs
  Sie vs ihr, two-way prepositions (in den Park / im Park), the Konjunktiv II (ich würde, ich hätte),
  noun capitalization, ü/ö/ä and ch.
- What is EASY and worth saying: many cognates (Haus/house, Wasser/water, trinken/drink, Buch/book),
  word order in simple main clauses is close to English, the Perfekt looks like "have + past participle".
- False friends from English: bekommen ≠ become (= get), Gift ≠ gift (= poison), Chef ≠ chef (= boss),
  aktuell ≠ actual (= current), eventuell ≠ eventually (= maybe), also ≠ also (= so), bald ≠ bald (=
  soon), Handy = cell phone, Rat ≠ rat (= advice), sensibel ≠ sensible (= sensitive), spenden ≠ spend,
  wer ≠ where (= who), wo = where, will ≠ will (= want), Kind ≠ kind (= child), Brief ≠ brief (= letter),
  Mist, Fabrik ≠ fabric, Art ≠ art (= kind/type), arm ≠ arm (= poor; the arm is der Arm), Rente ≠ rent.
- Cues in `exercise.source`: "(informal)" for du, "(formal)" for Sie, "(you all)" for ihr, "(said by a
  woman)" when the answer is Studentin / Lehrerin / Ärztin…, "(a woman)" for die Freundin, "(she)"
  when English "it" would hide die/sie. Add "(use haben)" / "(use sein)" only if the English could
  reasonably lead to either.
- Grammar terms: "case (nominative, accusative, dative, genitive)", "gender (masculine, feminine,
  neuter)", "Perfekt (present perfect)", "Präteritum (simple past)", "separable verbs", "modal verbs",
  "word order: verb second / verb at the end", "Konjunktiv II", "two-way prepositions".
- Validate with `npx tsx scripts/from-en-check.ts de <your units>`. Use “curly quotes” in English;
  German quotes „…“ inside the German stay as they are.

## Japanese (ja) — standard Japanese, kana + basic kanji, with romaji

The course teaches **standard Japanese** written with spaces between words and particles (わたし は
がくせい です), with romaji shown above. Everything above applies; replace the French examples:
- Japanese text and romaji stay exactly as given (kana, kanji, spaces, long vowels: ō, ū, aa, ou).
  Romaji may appear unquoted in an English explanation; that's fine.
- What is hard for an English speaker: verb at the end (SOV), particles (は topic vs が subject, を
  object, に time/destination, で place of action/means, へ, と, も, の), no articles or plurals,
  the subject is often dropped, politeness levels (です/ます vs plain form, keigo at B1), verb groups
  and the て-form, い-adjectives vs な-adjectives (and that い-adjectives conjugate: たかい →
  たかかった), counters (〜つ, 〜人, 〜まい, 〜ほん), こ/そ/あ/ど (this / that / that over there /
  which), giving and receiving (あげる / くれる / もらう), three scripts.
- Explanations that compared Japanese with Spanish now compare it with English: "unlike English, the
  verb goes last", "no 'a' / 'the'", "no plural -s", "like English, adjectives come before the noun",
  "katakana is for foreign words: コーヒー = coffee". Point out English loanwords (テレビ, パン is
  Portuguese, アルバイト is German).
- Cues in `exercise.source`: "(polite)" / "(plain form)" when the answer's politeness can't be told
  from the English; "(formal)" for keigo; "(said by a man)" only if the answer uses ぼく; "(older
  sister)" / "(younger brother)" when the answer is あね / おとうと… and English "sister" hides it;
  "(my own family)" vs "(someone else's family)" when the answer depends on it (はは vs おかあさん).
- Grammar terms: "particle", "topic marker は", "て-form", "plain form", "polite form (です/ます)",
  "い-adjective", "な-adjective", "counter", "keigo (honorific/humble)", "potential form", "passive".
- Validate with `npx tsx scripts/from-en-check.ts ja <your units>`. Use “curly quotes” in English;
  Japanese 「…」 inside the Japanese stays as it is.
