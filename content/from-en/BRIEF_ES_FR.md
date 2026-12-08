# Brief for translators: Spanish course support layer English → French — read fully

Repo c:/Users/janog/Desktop/Polygo. The app teaches languages. The Spanish course (A1–B1, neutral Latin
American Spanish) was written for English speakers: everything the learner reads *about* the Spanish
(translations, instructions, explanations, comprehension questions, writing-task instructions) is in
English. You localize that support layer into **French, for French speakers (France first; Belgium,
Switzerland and Québec must understand it too) who learn Spanish**. The Spanish itself (words,
sentences, audio, answers) never changes.

Input per unit: `content/from-en/catalog/es-fr/<unit>.json`:
- `strings`: `[{ id, es, kinds, target? }]`. **Careful: the field is called `es` but here it holds the
  ENGLISH source text.** `target` = the Spanish it goes with (given for the word, the answer, or a
  comprehension stimulus id).
- `stimuli`: comprehension texts (in Spanish) referenced by `context.*` strings.

Output per unit: `content/from-en/es-fr/<unit>.json` (2-space JSON, UTF-8):
```json
{ "unit": "a1-u01",
  "strings": { "<id>": "texte en français, for EVERY id of the catalog" },
  "accepted": { "<Spanish word text exactly as in the course>": ["other valid French translations"] },
  "notes": "doubts for the human review, in Spanish" }
```

## Rules

1. **Adapt, don't calque.** Comparisons with English ("unlike English", "English has one 'you'",
   "like the English -ing") are rewritten as comparisons with FRENCH, or dropped when they don't help
   a French speaker. Many things that are hard for an English speaker are easy for a French speaker
   (gender, tu/vous, reflexive verbs, the imperfect, the subjunctive exists): say so briefly and focus
   on what is hard *for a French speaker*:
   - ser vs estar (French has one « être »); hay vs está(n) (« il y a » vs « se trouver »);
   - pretérito indefinido (hablé) where French uses the passé composé for a finished past: « Hier
     j’ai mangé » → *Ayer comí*, not *he comido* (in Latin America the pretérito perfecto is rare);
     indefinido vs imperfecto (like passé composé vs imparfait);
   - the subjunctive is used MORE than in French: *cuando llegues* (« quand tu arriveras »), *ojalá*,
     *para que*, *aunque* + subj.; *si* + imperfect subjunctive (*si tuviera*) where French uses the
     imparfait;
   - por vs para (French « pour » covers both); the personal *a* (*veo a Juan*);
   - *gustar* (« plaire »: *me gusta* = « ça me plaît »); double negation (*no veo nada*);
   - **usted / ustedes**: usted = « vous » to ONE person (formal); ustedes = « vous » to SEVERAL people,
     formal or informal (in Latin America there is no vosotros);
   - subject pronouns are usually dropped (*hablo* = « je parle »);
   - gender that differs from French: *el mar* (la mer), *la leche* (le lait), *la nariz* (le nez),
     *el color* (la couleur), *el dolor* (la douleur), *la sal* (le sel), *la sangre* (le sang),
     *el equipo*, *el viaje*, *la costumbre* (la coutume)…;
   - pronunciation: every letter is pronounced, *u* = « ou », *e* = « é », *j* and *g* (before e/i) =
     a raspy h, *ll*/*y* = « y », *rr* rolled, *z* and *c* (before e/i) = « s » in Latin America,
     *h* silent, *ñ* = « gn », no nasal vowels (*bien* is not « bien » in French), the stress and the
     written accent (*papá* ≠ *papa*);
   - false friends: *embarazada* ≠ embarrassée (= enceinte), *constipado* ≠ constipé (= enrhumé),
     *largo* ≠ large (= long), *éxito* = succès / *suceso* = événement, *quitar* = enlever (quitter =
     *irse de*, *dejar*), *salir* = sortir, *ropa* = vêtements (robe = *vestido*), *carta* = lettre /
     menu, *discutir* = se disputer, *rato* = moment, *firma* = signature, *sordo* = sourd but *zurdo*
     = gaucher, *burro* = âne, *exprimir* = presser (un citron), *propina* = pourboire, *subir* =
     monter, *contestar* = répondre, *pegar* = coller / frapper, *molestar* = déranger, *colorado* =
     rouge, *despertar* = réveiller…
2. **The Spanish is untouched.** Spanish words and sentences inside a string stay exactly as they are
   (same accents, ¿ ¡, ñ, spaces, *asterisks* or quotes around them). A string that is all Spanish is
   returned identical. Keep emoji, "…", "___", numbers, names and places.
3. **Same meaning as the Spanish (`target`).** No information added or lost.
4. **The learner must be able to reach the exact Spanish answer.** In `exercise.source` (sentence the
   learner translates INTO Spanish) and in hints, the English has cues in parentheses like
   "(informal)", "(formal)", "(said by a woman)", "(you all)". Read the `target` answer and decide:
   - keep a cue only when French does not already show it. « Tu es fatigué ? » already says informal;
     « Je suis fatiguée. » already says a woman: drop those cues.
   - « vous » is ambiguous: add « (une personne) » when the answer uses usted and « (plusieurs
     personnes) » when it uses ustedes, unless the sentence already makes it clear.
   - « on » is ambiguous: write what the Spanish says (nosotros → « nous », impersonal *se* → « on »).
   Do NOT add cues the answer doesn't need.
5. **Options and pairs stay distinct.** In one exercise, the options (`exercise.option`) and the right
   side of match pairs (`exercise.pair`) must remain different from each other in French. When two
   English texts collapse into one French text, disambiguate briefly: « vous (une personne) » /
   « vous (plusieurs) ». The validator reports collisions.
6. **Kinds.**
   - `word.translation`: the French meaning of the Spanish word (`target`), short, as in a
     dictionary: « bonjour », « manger », « le pain ». Infinitives bare (« manger », not « to eat »).
     Nouns with the French article when the English had "the".
   - `word.accepted`: other accepted translations of the word. An English-only variant with no French
     equivalent may be `""` (dropped). Add more common French translations in `accepted`, keyed by
     the Spanish word text (e.g. `"hola": ["salut"]`).
   - `word.example` / `example`: translation of the Spanish example sentence.
   - `exercise.option` / `exercise.pair`: an answer the learner picks: concise, natural.
   - `exercise.cue`: a hint in parentheses inside a Spanish sentence ("Yo ___ (to be) estudiante" →
     translate only the cue: « être »).
   - `context.speaker`: names stay identical; labels ("Announcement", "Waiter") are translated.
   - `context.setting` / `context.question`: scene and question for the Spanish stimulus.
   - `writing.*`: writing tasks (title, instructions, glossary meaning, requirement labels, checklist).
   - `exercise.prompt` / `lesson.*` / `unit.*` / `grammar.*`: instructions and teaching text.
7. **Style.** French of France, informal « tu » to the learner, friendly and clear, short sentences,
   like a good app (Duolingo-like tone, not academic). Typography: guillemets « » with a non-breaking
   space (U+00A0) inside, and U+00A0 before ? ! : ; %. Apostrophe ’. Instructions, the same wording as
   the generated ones: « Traduis en espagnol », « Complète la phrase », « Écoute et choisis ce que tu
   entends », « Associe chaque mot à sa signification », « Remets les mots dans l’ordre », « Écris le mot
   en entier », « Que veut dire « X » ? », « Réponds en espagnol », « Lis et réponds », « Écoute et
   réponds », « Révision », « Que montre l’image ? ». Grammar terms: « présent », « passé simple
   espagnol (pretérito indefinido) », « imparfait (pretérito imperfecto) », « subjonctif »,
   « conditionnel », « futur proche (ir a + infinitif) », « verbes pronominaux », « pronoms COD/COI »,
   « accord ».
8. **Doubts** go in `notes` (in Spanish). Never invent a Spanish rule; if the English source has an
   error, translate faithfully when possible and report it in `notes`.

## Workflow

- Read the catalog file of each of your units, write the output file, then validate:
  `npx tsx scripts/from-en-check.ts es-fr <your units>` until 0 problems. ("sin traducir" counts other
  agents' units: ignore it.) The English-residue check is heuristic: if it flags something that is
  correct (e.g. a Spanish word), reword if possible; otherwise report it.
- Write with a script or the Write tool; JSON must parse. Edit ONLY
  `content/from-en/es-fr/<your units>.json`. Scratch files only in a subfolder of the scratchpad named
  after your units. No Python on this machine: use node.
- Report: per-unit counts, validator result, 5 key adaptation choices, problems found in the source.
