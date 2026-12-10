# Brief for translators: Spanish course support layer English → Italian — read fully

Repo c:/Users/janog/Desktop/Polygo. The app teaches languages. The Spanish course (A1–B1, neutral Latin
American Spanish) was written for English speakers: everything the learner reads *about* the Spanish
(translations, instructions, explanations, comprehension questions, writing-task instructions) is in
English. You localize that support layer into **standard Italian, for Italians who learn Spanish**
(Swiss Italian speakers must understand it too). The Spanish itself (words, sentences, audio,
answers) never changes.

Input per unit: `content/from-en/catalog/es-it/<unit>.json`:
- `strings`: `[{ id, es, kinds, target? }]`. **Careful: the field is called `es` but here it holds the
  ENGLISH source text.** `target` = the Spanish it goes with (given for the word, the answer, or a
  comprehension stimulus id).
- `stimuli`: comprehension texts (in Spanish) referenced by `context.*` strings.

Output per unit: `content/from-en/es-it/<unit>.json` (2-space JSON, UTF-8):
```json
{ "unit": "a1-u01",
  "strings": { "<id>": "testo in italiano, for EVERY id of the catalog" },
  "accepted": { "<Spanish word text exactly as in the course>": ["other valid Italian translations"] },
  "notes": "doubts for the human review, in Spanish" }
```

The French and Portuguese versions of the same course already exist (`content/from-en/es-fr/<unit>.json`
and `content/from-en/es-pt/<unit>.json`, same ids): you may look at them to see how a comparison with
English was adapted, but translate from the English, and adapt to what is hard **for an Italian**.

## Rules

1. **Adapt, don't calque.** Comparisons with English ("unlike English", "English has one 'you'",
   "like the English -ing") are rewritten as comparisons with ITALIAN, or dropped when they don't help.
   Spanish is very close to Italian: many things that are hard for an English speaker are easy for an
   Italian (gender, articles, reflexive verbs, the subjunctive, the imperfect, the conditional, double
   negation, dropped subject pronouns, *estar + gerundio* ≈ *stare + gerundio*). Say so briefly
   (« come in italiano ») and focus on what is hard *for an Italian*, where the closeness misleads:
   - **ser / estar** both « essere » (and *estar* ≈ « stare » only sometimes): the main difficulty.
   - **tú / usted / ustedes**: tú = « tu »; **usted = « Lei »** (formal, 3rd person, like Italian);
     **ustedes = « voi »** (formal or informal: in Latin America there is no vosotros, so ustedes is
     also the informal plural — unlike Italian « voi / Loro »).
   - **haber vs tener**: the compound past always uses *haber* (*he ido*, *ha llegado*: never « sono
     andato » with *ser*), and no agreement of the participle (*ella ha ido*, not *ida*). *Tener* =
     « avere » (possession). *Hay* = « c’è / ci sono ».
   - **pretérito indefinido vs perfecto**: in Latin America the simple past *fui, comí* is used where
     Italians say « sono andato, ho mangiato » (passato prossimo): the passato remoto in Italian is
     literary in the north, so stress that in Spanish it's the everyday past.
   - **No article before possessives**: « la mia casa » → *mi casa*; « il mio amico » → *mi amigo*.
   - **gustar** works like « piacere » (*me gusta el café* = « mi piace il caffè »): easy, say so.
   - **ir a + infinitivo** for the near future (*voy a comer* = « sto per / ho intenzione di
     mangiare », often just the future); the personal *a* (*veo a Juan*: no Italian equivalent);
     *muy* vs *mucho* (« molto » covers both: *muy bueno*, *mucho dinero*, *me gusta mucho*).
   - Articles: only *el / la / los / las / lo (neuter)*, no « lo / gli / l’ » forms: *el estudiante*
     (lo studente), *los amigos* (gli amici).
   - Plurals in *-s / -es* (*libro → libros*, *ciudad → ciudades*), not « -i / -e ».
   - **Gender that differs from Italian**: *la leche* (il latte), *la sal* (il sale), *la sangre* (il
     sangue), *la miel* (il miele), *la nariz* (il naso), *la costumbre* (il costume…), *el color* (il
     colore, same), *el árbol* (l’albero, same), *la flor* (il fiore), *el puente* (il ponte, same),
     *el viaje / el mensaje* (il viaggio / il messaggio, same), *la señal* (il segnale), *el dolor* (il
     dolore, same), *el mar* (il mare, same), *la leche*, *el equipo* (la squadra)…
   - Pronunciation: no double consonants (*cama*, *carro* has only *rr*; « tutto » → *todo*), *j* and
     *g* (before e/i) = a raspy h (never « g » of « gelato »), *ll* / *y* = « i » (or « sc » in
     Argentina), *z* and *c* (before e/i) = « s » in Latin America (never « z » of « pizza » or « ci » of
     « cena »), *ch* = « c » of « ciao » (never « k » as in Italian « chiesa »), *v* = *b*, *h* silent,
     *ñ* = « gn », *qu* = « k » (*queso* = « keso »), final *s* pronounced; stress marked with the
     acute (´).
   - **False friends** (falsos amigos): *burro* = asino (burro = *mantequilla*), *salir* = uscire
     (salire = *subir*), *largo* = lungo (largo = *ancho*), *subir* = salire, *guardar* = conservare /
     mettere via (guardare = *mirar*), *embarazada* = incinta, *exquisito* = squisito / delizioso,
     *oficina* = ufficio, *escritorio* = scrivania, *apellido* = cognome, *nombre* = nome, *caro* =
     caro (same), *camino* = strada (camino = *chimenea*), *topo* = talpa (topo = *ratón*), *rato* =
     momento, *salada* = salata (insalata = *ensalada*), *aceite* = olio, *vaso* = bicchiere, *copa* =
     calice, *taza* = tazza, *cena* = cena (same!), *tienda* = negozio (tenda = *cortina / carpa*),
     *carta* = lettera (carta = *papel*), *esposa* = moglie (sposa = *novia*), *novio / novia* =
     fidanzato / fidanzata, *pronto* = presto (pronto = *listo*), *todavía* = ancora, *luego* = dopo,
     *acordarse* = ricordarsi, *quitar* = togliere, *contestar* = rispondere, *competencia* =
     concorrenza / competizione, *éxito* = successo (uscita = *salida*), *suceso* = avvenimento…
2. **The Spanish is untouched.** Spanish words and sentences inside a string stay exactly as they are
   (same accents, ¿ ¡, ñ, spaces, *asterisks* or quotes around them). A string that is all Spanish is
   returned identical. Keep emoji, "…", "___", numbers, names and places.
3. **Same meaning as the Spanish (`target`).** No information added or lost.
4. **The learner must be able to reach the exact Spanish answer.** In `exercise.source` (sentence the
   learner translates INTO Spanish) and in hints, the English has cues in parentheses like
   "(informal)", "(formal)", "(said by a woman)", "(you all)". Read the `target` answer and decide:
   - keep a cue only when Italian does not already show it. « Sono stanca. » already says a woman:
     drop that cue.
   - **you**: when the answer uses *tú*, write « tu » (no cue needed); when it uses *usted*, write
     « Lei » (capital L; add « (formale) » only if the sentence hides it); when it uses *ustedes*,
     write « voi » (it's the only plural in Latin American Spanish).
   - Italian drops the subject like Spanish: add « lui » / « lei » only where the answer needs *él* /
     *ella* and the Italian hides it.
   Do NOT add cues the answer doesn't need.
5. **Options and pairs stay distinct.** In one exercise, the options (`exercise.option`) and the right
   side of match pairs (`exercise.pair`) must remain different from each other in Italian. When two
   English texts collapse into one Italian text, disambiguate briefly. The validator reports
   collisions. When an English-specific distractor becomes a correct answer in Italian, replace it
   with another plausible wrong answer.
6. **Kinds.**
   - `word.translation`: the Italian meaning of the Spanish word (`target`), short, as in a
     dictionary: « ciao », « mangiare », « il pane ». Infinitives bare. Nouns with the Italian article
     when the English had "the".
   - `word.accepted`: other accepted translations of the word. An English-only variant with no Italian
     equivalent may be `""` (dropped). Add more common Italian translations in `accepted`, keyed by the
     Spanish word text (e.g. `"hola": ["salve"]`).
   - `word.example` / `example`: translation of the Spanish example sentence.
   - `exercise.option` / `exercise.pair`: an answer the learner picks: concise, natural.
   - `exercise.cue`: a hint in parentheses inside a Spanish sentence ("Yo ___ (to be) estudiante" →
     translate only the cue: « essere »).
   - `context.speaker`: names stay identical; labels ("Announcement", "Waiter") are translated.
   - `context.setting` / `context.question`: scene and question for the Spanish stimulus.
   - `writing.*`: writing tasks (title, instructions, glossary meaning, requirement labels, checklist).
   - `exercise.prompt` / `lesson.*` / `unit.*` / `grammar.*`: instructions and teaching text.
7. **Style.** Standard Italian, informal « tu » to the learner, friendly and clear, short sentences,
   like a good app (Duolingo-like tone, not academic). Typography: curly quotes “ ” around words,
   apostrophe ’ in Italian text. Instructions, the same wording as the generated ones: « Traduci in
   spagnolo », « Rispondi in spagnolo », « Completa la frase », « Ascolta e scegli quello che senti »,
   « Abbina ogni parola al suo significato », « Metti le parole in ordine », « Scrivi la parola
   completa », « Che cosa significa “X”? », « Leggi e rispondi », « Ascolta e rispondi », « Ripasso »,
   « Che cosa mostra l’immagine? ». Grammar terms: « presente », « pretérito indefinido (≈ passato
   remoto, ma d’uso quotidiano) », « pretérito perfecto (≈ passato prossimo) », « imperfetto »,
   « congiuntivo », « condizionale », « futuro prossimo (ir a + infinito) », « verbi riflessivi »,
   « pronomi diretti / indiretti », « accordo ».
8. **Doubts** go in `notes` (in Spanish). Never invent a Spanish rule; if the English source has an
   error, translate faithfully when possible and report it in `notes`.

## Workflow

- Read the catalog file of each of your units, write the output file, then validate:
  `npx tsx scripts/from-en-check.ts es-it <your units>` until 0 problems. ("sin traducir" counts other
  agents' units: ignore it.) The English-residue check is heuristic: if it flags something that is
  correct (e.g. a Spanish word), reword if possible; otherwise report it.
- Write with a script or the Write tool; JSON must parse. Edit ONLY
  `content/from-en/es-it/<your units>.json`. Scratch files only in a subfolder of the scratchpad
  (C:/Users/janog/AppData/Local/Temp/claude/s/381259023873/scratchpad) named after your units. No
  Python on this machine: use node.
- Report: per-unit counts, validator result, 5 key adaptation choices, problems found in the source.
