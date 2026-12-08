# Brief for translators: Italian course support layer Spanish → French — read fully

Repo c:/Users/janog/Desktop/Polygo. The app teaches languages. The Italian course (A1–B1, standard
Italian) was written for Spanish speakers: everything the learner reads *about* the Italian
(translations, instructions, explanations, comprehension questions, writing-task instructions) is in
Spanish. You localize that support layer into **French, for French speakers (France first; Belgium,
Switzerland and Québec must understand it too) who learn Italian**. The Italian itself (words,
sentences, audio, answers) never changes.

Input per unit: `content/from-en/catalog/it-fr/<unit>.json`:
- `strings`: `[{ id, es, kinds, target? }]`. `es` = the Spanish source text; `target` = the Italian it
  goes with (given for the word, the answer, or a comprehension stimulus id).
- `stimuli`: comprehension texts (in Italian) referenced by `context.*` strings.
- Reference only: the same ids already exist in English in `content/from-en/it/<unit>.json` (the
  Italian course for English speakers). You may look at it for meaning and for the cues it added,
  but translate from the Spanish and write for French speakers.

Output per unit: `content/from-en/it-fr/<unit>.json` (2-space JSON, UTF-8):
```json
{ "unit": "a1-u01",
  "strings": { "<id>": "texte en français, for EVERY id of the catalog" },
  "accepted": { "<Italian word text exactly as in the course>": ["other valid French translations"] },
  "notes": "doubts for the human review, in Spanish" }
```

## Rules

1. **Adapt, don't calque.** Comparisons with Spanish («como en español», «a diferencia del español»,
   ser/estar, «ojo, no es como…») are rewritten as comparisons with FRENCH, or dropped when they
   don't help a French speaker. Say briefly what works like French (gender, articles, tu vs « vous »
   of politeness, passato prossimo ≈ passé composé with essere/avere and agreement — *sono andata* =
   « je suis allée », imperfetto ≈ imparfait, the conditional, the subjunctive after « il faut que »,
   *ne* ≈ « en », *ci* ≈ « y », pronominal verbs) and focus on what is hard *for a French speaker*:
   - formal « you» is **Lei** (3rd person singular, « vous » to one person), and **voi** is « vous »
     to several people;
   - subject pronouns are dropped (*parlo* = « je parle »); no « ne… pas » pair: just *non*;
   - articles il/lo/la/l’/i/gli/le and articulated prepositions (del, nella, sul, dal…);
   - *stare* (stare bene, stare + gerund = « être en train de »), *c’è / ci sono* = « il y a »;
   - *piacere* (« mi piace » = « ça me plaît »); the possessive takes the article (*la mia casa*);
   - the passato remoto exists but everyday Italian uses the passato prossimo, like French;
   - the subjunctive is used MORE than in French: *penso che sia*, *credo che*, *spero che* (French
     « je pense que c’est » takes the indicative);
   - double consonants (*pala/palla*, *caro/carro*, *nonno/nono*), every vowel is pronounced, no
     nasal vowels, *u* = « ou », *e* is never silent, *c/g* before e/i (« tch » / « dj »), *ch/gh* =
     k / g, *gli* (≈ « lli »), *gn* as in « montagne », *sc* + e/i = « ch », stress on the second-to-last
     syllable mostly;
   - gender that differs from French (check each word): *il fiore* (la fleur), *il dente* (la dent),
     *il mare* (la mer), *il colore* (la couleur), *l’estate* (f; l’été m),
     *la primavera* (le printemps)…;
   - false friends for a French speaker: *salire* = monter (≠ salir), *guardare* = regarder (≠
     garder), *burro* = beurre, *caldo* = chaud, *camera* = chambre, *fermare* = arrêter (≠ fermer =
     *chiudere*), *subire* = subir, *morbido* = doux / moelleux, *stanza* = pièce, *dimenticare* =
     oublier, *lavorare* = travailler (≠ labourer), *ricordare* = se souvenir, *svegliarsi* = se
     réveiller, *cena* = dîner, *pranzo* = déjeuner, *fattoria* = ferme, *libreria* = librairie (and
     also bookshelf), *biblioteca* = bibliothèque, *macchina* = voiture, *cattivo* = méchant,
     *sopportare* = supporter (to stand) — check meaning in context.
2. **The Italian is untouched.** Italian words and sentences inside a string stay exactly as they are
   (same accents, apostrophes, spaces, quotes or *asterisks* around them). A string that is all Italian
   is returned identical. Keep emoji, "…", "___", numbers, names and places.
3. **Same meaning as the Italian (`target`).** No information added or lost.
4. **The learner must be able to reach the exact Italian answer.** In `exercise.source` (sentence the
   learner translates INTO Italian) and in hints, Spanish may carry cues like «(informal)»,
   «(formal)», «(lo dice una mujer)». Read the `target` answer and decide:
   - keep a cue only when French does not already show it. « Tu es fatigué ? » already says
     informal; « Je suis fatiguée. » already says a woman: drop those cues.
   - « vous » is ambiguous: add « (une personne) » when the answer uses Lei and « (plusieurs
     personnes) » when it uses voi, unless the sentence makes it clear.
   - « on » is ambiguous: write what the Italian says (noi → « nous »; impersonal *si* → « on »).
   Do NOT add cues the answer doesn't need.
5. **Options and pairs stay distinct.** In one exercise, the options (`exercise.option`) and the right
   side of match pairs (`exercise.pair`) must remain different in French. When two Spanish texts
   collapse into one French text, disambiguate briefly (« vous (une personne) » / « vous
   (plusieurs) »). The validator reports collisions.
6. **Kinds.**
   - `word.translation`: the French meaning of the Italian word (`target`), short, as in a
     dictionary: « bonjour », « manger », « le pain ». Infinitives bare.
   - `word.accepted`: other accepted translations of the word. A Spanish-only variant with no French
     equivalent may be `""` (dropped). Add more common French translations in `accepted`, keyed by
     the Italian word text (e.g. `"ciao": ["salut", "au revoir"]`).
   - `word.example` / `example`: translation of the Italian example sentence.
   - `exercise.option` / `exercise.pair`: an answer the learner picks: concise, natural.
   - `exercise.cue`: a hint in parentheses inside an Italian sentence (translate only the cue).
   - `context.speaker`: names stay identical; Spanish labels («Anuncio», «Camarero») are translated.
   - `context.setting` / `context.question`: scene and question for the Italian stimulus.
   - `writing.*`: writing tasks (title, instructions, glossary meaning, requirement labels, checklist).
   - `exercise.prompt` / `lesson.*` / `unit.*` / `grammar.*`: instructions and teaching text.
7. **Style.** French of France, informal « tu » to the learner, friendly and clear, short sentences,
   like a good app (Duolingo-like tone, not academic). Typography: guillemets « » with a non-breaking
   space (U+00A0) inside, and U+00A0 before ? ! : ; %. Apostrophe ’ in French text (leave Italian
   apostrophes as they are). Instructions, same wording as the generated ones: « Traduis en italien »,
   « Complète la phrase », « Écoute et choisis ce que tu entends », « Associe chaque mot à sa
   signification », « Remets les mots dans l’ordre », « Écris le mot en entier », « Que veut dire
   « X » ? », « Réponds en italien », « Lis et réponds », « Écoute et réponds », « Révision », « Que
   montre l’image ? ». Grammar terms: « présent », « passato prossimo (passé composé) », « imparfait
   (imperfetto) », « futur », « conditionnel », « subjonctif », « prépositions articulées », « verbes
   pronominaux », « pronoms COD/COI », « accord ».
8. **Doubts** go in `notes` (in Spanish). Never invent an Italian rule; if the Spanish source has an
   error, translate faithfully when possible and report it in `notes`.

## Workflow

- Read the catalog file of each of your units, write the output file, then validate:
  `npx tsx scripts/from-en-check.ts it-fr <your units>` until 0 problems. ("sin traducir" counts other
  agents' units: ignore it.) The Spanish-residue check is heuristic: if it flags something that is
  correct (e.g. an Italian word), reword if possible; otherwise report it.
- Write with a script or the Write tool; JSON must parse. Edit ONLY
  `content/from-en/it-fr/<your units>.json`. Scratch files only in a subfolder of the scratchpad named
  after your units. No Python on this machine: use node.
- Report: per-unit counts, validator result, 5 key adaptation choices, problems found in the source.
