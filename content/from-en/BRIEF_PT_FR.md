# Brief for translators: Brazilian Portuguese course support layer Spanish → French — read fully

Repo c:/Users/janog/Desktop/Polygo. The app teaches languages. The Portuguese course (A1–B1, **Brazilian
Portuguese**: você, ônibus, celular…) was written for Spanish speakers: everything the learner reads
*about* the Portuguese (translations, instructions, explanations, comprehension questions,
writing-task instructions) is in Spanish. You localize that support layer into **French, for French
speakers (France first; Belgium, Switzerland and Québec must understand it too) who learn Brazilian
Portuguese**. The Portuguese itself (words, sentences, audio, answers) never changes.

Input per unit: `content/from-en/catalog/pt-fr/<unit>.json`:
- `strings`: `[{ id, es, kinds, target? }]`. `es` = the Spanish source text; `target` = the Portuguese
  it goes with (given for the word, the answer, or a comprehension stimulus id).
- `stimuli`: comprehension texts (in Portuguese) referenced by `context.*` strings.
- Reference only: the same ids already exist in English in `content/from-en/pt/<unit>.json` (the
  Portuguese course for English speakers). You may look at it for meaning and for the cues it added,
  but translate from the Spanish and write for French speakers.

Output per unit: `content/from-en/pt-fr/<unit>.json` (2-space JSON, UTF-8):
```json
{ "unit": "a1-u01",
  "strings": { "<id>": "texte en français, for EVERY id of the catalog" },
  "accepted": { "<Portuguese word text exactly as in the course>": ["other valid French translations"] },
  "notes": "doubts for the human review, in Spanish" }
```

## Rules

1. **Adapt, don't calque.** Comparisons with Spanish («como en español», «a diferencia del español»,
   «ojo, no es como…», the Spanish false friends) are rewritten as comparisons with FRENCH, or dropped
   when they don't help a French speaker. Say briefly what works like French (gender and agreement,
   articles, nasal vowels exist in both, the imperfect ≈ imparfait, the conditional, the subjunctive
   after « il faut que », pronominal verbs, contractions like « du / au » ≈ *do / no*) and focus on what
   is hard *for a French speaker*:
   - **você** is the everyday « tu » in Brazil but takes the 3rd person verb (*você fala*); **vocês** =
     « vous » to several people; *o senhor / a senhora* = « vous » of politeness; *tu* is regional;
   - **a gente** = « on » (= nous, informal), with the 3rd person singular verb, like French « on »;
   - **ser vs estar** (French has one « être »), *ficar* (« se trouver », « devenir », « rester »);
   - the **pretérito perfeito** (*comi*) is used where French uses the passé composé for a finished
     past: « Hier j’ai mangé » → *Ontem eu comi*, never *tenho comido* (that means « j’ai mangé
     récemment / ces derniers temps »);
   - the **future subjunctive** (*quando eu chegar*, *se você quiser*) where French uses the future or
     the present; the **personal infinitive** (*para nós irmos*);
   - the subjunctive is used MORE than in French: *espero que*, *talvez* + subj.; *acho que* takes the
     indicative like « je pense que »;
   - contractions **no / na / do / da / pelo / num**, the possessive with article (*o meu carro*),
     object pronouns before the verb in Brazil (*me ajuda*), *lhe*;
   - pronunciation: nasal vowels (*ão*, *ãe*, *õe*, *-em* ≠ French « an/in »), final *-o* sounds « ou »,
     final *-e* sounds « i », *d/t* before i = « dj / tch » (*dia*, *tia*), *r* at the start = a raspy
     h, *lh* (≈ « lli »), *nh* = « gn » as in « montagne », *x* has several sounds, *s* between vowels =
     « z »;
   - gender that differs from French (check each word): *a viagem* (le voyage), *a ponte* (le pont),
     *o nariz* (le nez), *a árvore* (l’arbre), *o mar* (la mer), *a dor* vs « la douleur » (same,
     skip) — only flag real differences…;
   - false friends for a French speaker: *esquisito* = bizarre (≠ exquis), *pretender* = avoir
     l’intention de (≠ prétendre), *puxar* = tirer (≠ pousser = *empurrar*), *batom* = rouge à lèvres
     (≠ bâton), *salsa* = persil, *cadeira* = chaise, *apelido* = surnom (≠ appel), *propina* =
     pot-de-vin (≠ pourboire = *gorjeta*), *parentes* = proches (≠ parents = *pais*), *livraria* =
     librairie (same) vs *biblioteca*, *atualmente* = actuellement (same), *oficina* = garage,
     atelier (≠ office), *escritório* = bureau, *ficar* ≠ « ficher », *costume* = habitude (≠ costume),
     *data* = date, *grávida* = enceinte, *legal* = sympa / cool, *rato* = souris (≠ rat), *tirar* =
     enlever / prendre (une photo) — check meaning in context.
2. **The Portuguese is untouched.** Portuguese words and sentences inside a string stay exactly as they
   are (same accents, apostrophes, spaces, quotes or *asterisks* around them). A string that is all
   Portuguese is returned identical. Keep emoji, "…", "___", numbers, names and places.
3. **Same meaning as the Portuguese (`target`).** No information added or lost.
4. **The learner must be able to reach the exact Portuguese answer.** In `exercise.source` (sentence
   the learner translates INTO Portuguese) and in hints, Spanish may carry cues like «(informal)»,
   «(formal)», «(lo dice una mujer)». Read the `target` answer and decide:
   - keep a cue only when French does not already show it. « Je suis fatiguée. » already says a woman
     (*cansada*); « Merci » said by a woman needs « (dit par une femme) » when the answer is *obrigada*.
   - French « tu » ↔ *você*; « vous » is ambiguous: add « (plusieurs personnes) » when the answer uses
     *vocês* and « (poli) » when it uses *o senhor / a senhora*, unless the sentence makes it clear.
   - « on » ↔ *a gente* only when the answer uses *a gente*; otherwise « nous » for *nós*.
   Do NOT add cues the answer doesn't need.
5. **Options and pairs stay distinct.** In one exercise, the options (`exercise.option`) and the right
   side of match pairs (`exercise.pair`) must remain different in French. When two Spanish texts
   collapse into one French text, disambiguate briefly. The validator reports collisions. When a
   Spanish false-friend distractor becomes a CORRECT answer in French, replace it with a French trap.
6. **Kinds.**
   - `word.translation`: the French meaning of the Portuguese word (`target`), short, as in a
     dictionary: « bonjour », « manger », « le pain ». Infinitives bare.
   - `word.accepted`: other accepted translations of the word. A Spanish-only variant with no French
     equivalent (voseo, Rioplatense words) may be `""` (dropped). Add more common French translations in
     `accepted`, keyed by the Portuguese word text (e.g. `"oi": ["salut", "coucou"]`).
   - `word.example` / `example`: translation of the Portuguese example sentence.
   - `exercise.option` / `exercise.pair`: an answer the learner picks: concise, natural.
   - `exercise.cue`: a hint in parentheses inside a Portuguese sentence (translate only the cue).
   - `context.speaker`: names stay identical; Spanish labels («Anuncio», «Camarero») are translated.
   - `context.setting` / `context.question`: scene and question for the Portuguese stimulus.
   - `writing.*`: writing tasks (title, instructions, glossary meaning, requirement labels, checklist).
   - `exercise.prompt` / `lesson.*` / `unit.*` / `grammar.*`: instructions and teaching text.
7. **Style.** French of France, informal « tu » to the learner, friendly and clear, short sentences,
   like a good app (Duolingo-like tone, not academic). Typography: guillemets « » with a non-breaking
   space (U+00A0) inside, and U+00A0 before ? ! : ; %. Apostrophe ’ in French text (leave Portuguese
   as it is). Instructions, same wording as the generated ones: « Traduis en portugais », « Complète la
   phrase », « Écoute et choisis ce que tu entends », « Associe chaque mot à sa signification »,
   « Remets les mots dans l’ordre », « Écris le mot en entier », « Que veut dire « X » ? », « Réponds en
   portugais », « Lis et réponds », « Écoute et réponds », « Révision », « Que montre l’image ? ».
   Grammar terms: « présent », « pretérito perfeito (passé composé / passé simple) », « imparfait
   (imperfeito) », « futur », « conditionnel », « subjonctif », « subjonctif futur », « infinitif
   personnel », « contractions », « verbes pronominaux », « pronoms COD/COI », « accord ».
8. **Doubts** go in `notes` (in Spanish). Never invent a Portuguese rule; if the Spanish source has an
   error, translate faithfully when possible and report it in `notes`.

## Workflow

- Read the catalog file of each of your units, write the output file, then validate:
  `npx tsx scripts/from-en-check.ts pt-fr <your units>` until 0 problems. ("sin traducir" counts other
  agents' units: ignore it.) The Spanish-residue check is heuristic: if it flags something that is
  correct (e.g. a Portuguese word or a place name), reword if possible; otherwise report it.
- Write with a script or the Write tool; JSON must parse. Edit ONLY
  `content/from-en/pt-fr/<your units>.json`. Scratch files only in a subfolder of the scratchpad named
  after your units. No Python on this machine: use node.
- Report: per-unit counts, validator result, 5 key adaptation choices, problems found in the source.
