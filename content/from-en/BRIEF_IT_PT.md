# Brief for translators: Italian course support layer Spanish → Brazilian Portuguese — read fully

Repo c:/Users/janog/Desktop/Polygo. The app teaches languages. The Italian course (A1–B1, standard
Italian) was written for Spanish speakers: everything the learner reads *about* the Italian
(translations, instructions, explanations, comprehension questions, writing-task instructions) is in
Spanish. You localize that support layer into **Brazilian Portuguese, for Brazilians who learn
Italian**. The Italian itself (words, sentences, audio, answers) never changes.

Input per unit: `content/from-en/catalog/it-pt/<unit>.json`:
- `strings`: `[{ id, es, kinds, target? }]`. `es` = the Spanish source text; `target` = the Italian it
  goes with (given for the word, the answer, or a comprehension stimulus id).
- `stimuli`: comprehension texts (in Italian) referenced by `context.*` strings.
- Reference only: the same ids already exist in English in `content/from-en/it/<unit>.json` (the
  Italian course for English speakers). You may look at it for meaning and for the cues it added, but
  translate from the Spanish and write for Brazilians.

Output per unit: `content/from-en/it-pt/<unit>.json` (2-space JSON, UTF-8):
```json
{ "unit": "a1-u01",
  "strings": { "<id>": "texto em português, for EVERY id of the catalog" },
  "accepted": { "<Italian word text exactly as in the course>": ["other valid Portuguese translations"] },
  "notes": "doubts for the human review, in Spanish" }
```

## Rules

1. **Adapt, don't calque.** Comparisons with Spanish («como en español», «a diferencia del español»,
   «ojo, no es como…») are rewritten as comparisons with PORTUGUESE, or dropped when they don't help a
   Brazilian. Italian is very close to Portuguese: say briefly what works like Portuguese («igual ao
   português»: gender and articles, **the possessive WITH the article** — *la mia casa* = « a minha
   casa » —, articulated prepositions like « no, na, do, da, pelo » — *nel, nella, del, della* —, the
   subject pronoun is usually dropped, the imperfetto, the conditional, the subjunctive after *penso
   che / spero che*, pronominal verbs, double negation *non… niente*) and focus on what is hard *for a
   Brazilian*:
   - **tu / Lei / voi**: tu = « você » (informal) but conjugated in the 2nd person (*tu parli*, not
     like « você fala »); **Lei** = « o senhor / a senhora » (formal, 3rd person, written with
     capital L); **voi** = « vocês ».
   - **passato prossimo** with *essere* or *avere* (*sono andato*, *ho mangiato*) where Portuguese uses
     the simple pretérito perfeito (« fui », « comi »): this is the main tense trap. Agreement with
     *essere* (*sono andata*). The passato remoto exists but is rare in speech.
   - the possessive takes NO article with singular family members (*mia madre*, *tuo fratello*), but
     does with the rest (*la mia casa*) and in the plural (*le mie sorelle*);
   - articles *il / lo / l' / la / i / gli / le* (*lo studente*, *gli amici*); plurals in *-i* / *-e*
     (*il libro → i libri*, *la casa → le case*);
   - *c'è / ci sono* = « tem / há »; *ci* and *ne* (« ci vado », « ne voglio due »), no equivalent in
     Portuguese; *piacere* like « agradar » (*mi piace* = « eu gosto »: the thing liked is the subject,
     no « de »);
   - the future subjunctive doesn't exist: « quando você chegar » → *quando arrivi / arriverai*, « se
     eu tiver tempo » → *se ho tempo*;
   - **pronunciation**: double consonants are pronounced long and change meaning (*pala / palla*,
     *caro / carro*, *nonno / nono*), *c / g* before e/i = « tch / dj » (*ciao*, *gelato*), *ch / gh* =
     k / g (*chiesa*, *spaghetti*), *gli* ≈ « lh », *gn* = « nh », *sc* + e/i = « x » (*pesce*), *z* =
     « ts / dz », no nasal vowels (*con*, *in*, *buon* are not nasal), final *-o* is « o » and final *-e*
     is « e » (never « u » / « i »), *r* tapped or rolled (never the guttural Brazilian « r »), *t / d*
     never « tch / dj » before *i* (*tipo*, *dire*);
   - gender that differs from Portuguese (check each word): *il latte* (o leite, same), *il fiore* (a
     flor), *il sale* (o sal, same), *il viaggio* / *il messaggio* / *il paesaggio* (« a viagem, a
     mensagem »), *il colore* (a cor), *il dolore* (a dor), *il ponte* (a ponte), *l'albero* m (a
     árvore), *la fronte*, *il sangue* (o sangue, same)…;
   - **false friends for a Brazilian**: *salire* = subir, *guardare* = olhar (guardar = *mettere via*),
     *burro* = manteiga, *caldo* = quente, *camera* = quarto, *stanza* = cômodo, *fermare* = parar,
     *squisito* = delicioso (« esquisito » = *strano*), *palestra* = academia (« palestra » =
     *conferenza*), *cattivo* = mau, *morbido* = macio, *tirare* = puxar (tirar = *togliere*),
     *ricordare* = lembrar (acordar = *svegliarsi*), *negozio* = loja, *ragazzo* = rapaz / menino /
     namorado, *fidanzato* = noivo / namorado, *prego* = de nada / por favor, *aceto* = vinagre,
     *macchina* = carro, *prendere* = pegar / tomar, *lavorare* = trabalhar, *stare* = estar / ficar
     — check meaning in context.
2. **The Italian is untouched.** Italian words and sentences inside a string stay exactly as they are
   (same accents, apostrophes, spaces, quotes or *asterisks* around them). A string that is all
   Italian is returned identical. Keep emoji, "…", "___", numbers, names and places.
3. **Same meaning as the Italian (`target`).** No information added or lost.
4. **The learner must be able to reach the exact Italian answer.** In `exercise.source` (sentence the
   learner translates INTO Italian) and in hints, Spanish may carry cues like «(informal)», «(formal)»,
   «(lo dice una mujer)». Read the `target` answer and decide:
   - keep a cue only when Portuguese does not already show it. « Estou cansada. » already says a
     woman: drop that cue.
   - **you**: when the answer uses *tu*, write « você » (no cue needed); when it uses *Lei*, write
     « o senhor / a senhora »; when it uses *voi*, write « vocês ».
   - **we**: *noi* = « nós »; impersonal *si* = « a gente » / « se ».
   Do NOT add cues the answer doesn't need.
5. **Options and pairs stay distinct.** In one exercise, the options (`exercise.option`) and the right
   side of match pairs (`exercise.pair`) must remain different in Portuguese. When two Spanish texts
   collapse into one Portuguese text, disambiguate briefly (« você » / « o senhor »). The validator
   reports collisions.
6. **Kinds.**
   - `word.translation`: the Portuguese meaning of the Italian word (`target`), short, as in a
     dictionary: « olá », « comer », « o pão ». Infinitives bare.
   - `word.accepted`: other accepted translations of the word. A Spanish-only variant with no
     Portuguese equivalent may be `""` (dropped). Add more common Portuguese translations in
     `accepted`, keyed by the Italian word text (e.g. `"ciao": ["oi", "tchau"]`).
   - `word.example` / `example`: translation of the Italian example sentence.
   - `exercise.option` / `exercise.pair`: an answer the learner picks: concise, natural.
   - `exercise.cue`: a hint in parentheses inside an Italian sentence (translate only the cue).
   - `context.speaker`: names stay identical; Spanish labels («Anuncio», «Camarero») are translated.
   - `context.setting` / `context.question`: scene and question for the Italian stimulus.
   - `writing.*`: writing tasks (title, instructions, glossary meaning, requirement labels, checklist).
   - `exercise.prompt` / `lesson.*` / `unit.*` / `grammar.*`: instructions and teaching text.
   - Notes inside Italian examples like «(lo dice una mujer)» are handled by code: if one appears in a
     catalog string, translate it as « (dito por uma mulher) ».
7. **Style.** Brazilian Portuguese, « você » to the learner, friendly and clear, short sentences, like a
   good app (Duolingo-like tone, not academic). Typography: curly quotes “ ” around Portuguese
   quotations; leave Italian apostrophes and quotes as they are. Instructions, the same wording as
   the generated ones: « Traduza para o italiano », « Complete a frase », « Ouça e escolha o que você
   ouve », « Una cada palavra ao seu significado », « Ordene as palavras », « Escreva a palavra
   completa », « O que significa “X”? », « Responda em italiano », « Leia e responda », « Ouça e
   responda », « Revisão », « O que a imagem mostra? ». Grammar terms: « presente », « passato prossimo (≈ pretérito perfeito) », « imperfetto (pretérito imperfeito) », « futuro », « condicional (futuro do
   pretérito) », « subjuntivo », « preposições articuladas », « verbos pronominais », « pronomes objeto direto/
   indireto », « concordância ».
8. **Doubts** go in `notes` (in Spanish). Never invent an Italian rule; if the Spanish source has an
   error, translate faithfully when possible and report it in `notes`.

## Workflow

- Read the catalog file of each of your units, write the output file, then validate:
  `npx tsx scripts/from-en-check.ts it-pt <your units>` until 0 problems. ("sin traducir" counts other
  agents' units: ignore it.) The Spanish-residue check is heuristic and weak (Spanish and Portuguese
  share many words): re-read your text for Spanish words left untranslated (*pero*, *muy*, *también*, *ahora*, *cuando*, *palabra*, *oración*…).
- Write with a script or the Write tool; JSON must parse. Edit ONLY
  `content/from-en/it-pt/<your units>.json`. Scratch files only in a subfolder of the scratchpad named
  after your units. No Python on this machine: use node.
- Report: per-unit counts, validator result, 5 key adaptation choices, problems found in the source.
