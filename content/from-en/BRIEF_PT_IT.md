# Brief for translators: Brazilian Portuguese course support layer Spanish → Italian — read fully

Repo c:/Users/janog/Desktop/Polygo. The app teaches languages. The Portuguese course (A1–B1, **Brazilian
Portuguese**: você, ônibus, celular…) was written for Spanish speakers: everything the learner reads
*about* the Portuguese (translations, instructions, explanations, comprehension questions,
writing-task instructions) is in Spanish. You localize that support layer into **Italian (standard
Italian of Italy), for Italians who learn Brazilian Portuguese**. The Portuguese itself (words,
sentences, audio, answers) never changes.

Input per unit: `content/from-en/catalog/pt-it/<unit>.json`:
- `strings`: `[{ id, es, kinds, target? }]`. `es` = the Spanish source text; `target` = the Portuguese
  it goes with (given for the word, the answer, or a comprehension stimulus id).
- `stimuli`: comprehension texts (in Portuguese) referenced by `context.*` strings.
- Reference only: the same ids already exist in English in `content/from-en/pt/<unit>.json` and in
  French in `content/from-en/pt-fr/<unit>.json`. You may look at them for meaning and for the cues
  they added, but translate from the Spanish and write for Italians.

Output per unit: `content/from-en/pt-it/<unit>.json` (2-space JSON, UTF-8):
```json
{ "unit": "a1-u01",
  "strings": { "<id>": "testo in italiano, for EVERY id of the catalog" },
  "accepted": { "<Portuguese word text exactly as in the course>": ["other valid Italian translations"] },
  "notes": "doubts for the human review, in Spanish" }
```

## Rules

1. **Adapt, don't calque.** Comparisons with Spanish («como en español», «a diferencia del español»,
   «ojo, no es como…», the Spanish false friends) are rewritten as comparisons with ITALIAN, or dropped
   when they don't help an Italian. Say briefly what works like Italian (« come in italiano »): gender
   and agreement, the possessive with article (*o meu carro* = « la mia macchina »), contractions
   (*no/na/do/da* ≈ « nel/nella/del/della »), the imperfect ≈ imperfetto, the conditional, the
   subjunctive after *espero que* / *é preciso que*, pronominal verbs, subject pronouns that can be
   dropped. Focus on what is hard *for an Italian*:
   - **você** is the everyday « tu » in Brazil but takes the 3rd person verb (*você fala*), like the
     Italian « Lei » form but informal; **vocês** = « voi » with the 3rd person plural verb (*vocês
     falam*); *o senhor / a senhora* = « Lei » (formal); *tu* is regional;
   - **a gente** = « noi » (informal, very common) with the 3rd person singular verb (*a gente vai* =
     « andiamo »); *nós* = « noi »;
   - **ser vs estar** (Italian has one « essere »), *ficar* (« stare, restare, diventare, trovarsi »);
   - the **pretérito perfeito** (*comi*, *fui*) is the everyday past where Italian uses the passato
     prossimo: « Ieri ho mangiato » → *Ontem eu comi*, never *tenho comido* (that means « ultimamente ho
     mangiato »). Compound tenses use **ter**, never « essere », and the participle never agrees;
   - the **future subjunctive** (*quando eu chegar*, *se você quiser*) where Italian uses the future or
     the present; the **personal infinitive** (*para nós irmos*);
   - *acho que* takes the indicative while Italian « credo che » takes the congiuntivo;
   - object pronouns before the verb in Brazil (*me ajuda*, *te amo*), *lhe*, *ele/ela* used as object
     in speech (*vi ele*);
   - pronunciation: nasal vowels (*ão*, *ãe*, *õe*, *-em*, *-im*, *-um*), which Italian doesn't have;
     final *-o* sounds « u », final *-e* sounds « i »; *d/t* before i = « gi / ci » (*dia* ≈ « gia »,
     *tia* ≈ « cia »); *r* at the start and *rr* = a raspy h (never the rolled Italian r); *lh* =
     « gli » of « figlio »; *nh* = « gn » of « gnocchi »; *ch* = « sc » of « scena »; *j* and *g*
     before e/i = the sound of « garage » (not « gi » of « gelato »); *s* between vowels = « s » of
     « rosa »; *x* has several sounds; *ç* = « s »; double consonants are not pronounced double; *ou*
     = « o »;
   - gender that differs from Italian (check each word): *a viagem* (il viaggio), *a ponte* (il ponte),
     *o leite* (il latte, same), *a árvore* (l’albero), *o sangue*, *a cor* (il colore), *a dor* (il
     dolore), *o nariz* (il naso, same), *a origem*, *o mel* (il miele, same) — only flag real
     differences;
   - **false friends for an Italian**: *esquisito* = strano (≠ squisito = *delicioso*), *salsa* =
     prezzemolo, *cadeira* = sedia, *apelido* = soprannome, *propina* = tangente (mancia = *gorjeta*),
     *parentes* = parenti (genitori = *pais*), *pais* = genitori (also « paesi » with accent: *país*),
     *oficina* = officina (same), *escritório* = ufficio, *costume* = abitudine (≠ costume da bagno =
     *maiô / sunga*), *data* = data (same), *grávida* = incinta, *legal* = forte / figo, *rato* =
     topo, *tirar* = togliere / scattare (una foto) (≠ tirare = *puxar*), *puxar* = tirare, *largo* =
     largo, *comprido* = lungo, *esperar* = aspettare / sperare, *acordar* = svegliarsi (≠ accordare),
     *ficar* ≠ « ficcare », *morar* = abitare, *botar* = mettere, *pegar* = prendere, *brincar* =
     giocare (bambini) / scherzare, *jogar* = giocare (sport) / buttare, *polvo* = polpo, *calar* =
     tacere (≠ calare), *fechar* = chiudere, *borracha* = gomma, *salada*, *talho*… — check meaning in
     context.
2. **The Portuguese is untouched.** Portuguese words and sentences inside a string stay exactly as they
   are (same accents, apostrophes, spaces, quotes or *asterisks* around them). A string that is all
   Portuguese is returned identical. Keep emoji, "…", "___", numbers, names and places.
3. **Same meaning as the Portuguese (`target`).** No information added or lost.
4. **The learner must be able to reach the exact Portuguese answer.** In `exercise.source` (sentence
   the learner translates INTO Portuguese) and in hints, Spanish may carry cues like «(informal)»,
   «(formal)», «(lo dice una mujer)». Read the `target` answer and decide:
   - keep a cue only when Italian does not already show it. « Sono stanca. » already says a woman
     (*cansada*); « Grazie » said by a woman needs « (detto da una donna) » when the answer is
     *obrigada*.
   - Italian « tu » ↔ *você*; « voi » ↔ *vocês*; « Lei » (capital L) ↔ *o senhor / a senhora*.
   - « noi »: add « (con a gente) » only when the answer uses *a gente* and the learner could not
     otherwise guess it; *nós* needs no cue.
   - **subject pronoun dropped in Italian**: if the answer has *ele* / *ela* / *você* and the Italian
     verb is ambiguous (« Parla portoghese »), add « (lui) / (lei) / (tu) ».
   Do NOT add cues the answer doesn't need.
5. **Options and pairs stay distinct.** In one exercise, the options (`exercise.option`) and the right
   side of match pairs (`exercise.pair`) must remain different in Italian. When two Spanish texts
   collapse into one Italian text, disambiguate briefly. The validator reports collisions. When a
   Spanish false-friend distractor becomes a CORRECT answer in Italian, replace it with an Italian trap.
6. **Kinds.**
   - `word.translation`: the Italian meaning of the Portuguese word (`target`), short, as in a
     dictionary: « ciao », « mangiare », « il pane ». Infinitives bare.
   - `word.accepted`: other accepted translations of the word. A Spanish-only variant with no
     separate Italian equivalent (voseo, Rioplatense words) may be `""` (dropped). Add more common
     Italian translations in `accepted`, keyed by the Portuguese word text (e.g. `"oi": ["ciao",
     "salve"]`).
   - `word.example` / `example`: translation of the Portuguese example sentence.
   - `exercise.option` / `exercise.pair`: an answer the learner picks: concise, natural.
   - `exercise.cue`: a hint in parentheses inside a Portuguese sentence (translate only the cue).
   - `context.speaker`: names stay identical; Spanish labels («Anuncio», «Camarero») are translated.
   - `context.setting` / `context.question`: scene and question for the Portuguese stimulus.
   - `writing.*`: writing tasks (title, instructions, glossary meaning, requirement labels, checklist).
   - `exercise.prompt` / `lesson.*` / `unit.*` / `grammar.*`: instructions and teaching text.
   - Notes inside examples like «(lo dice una mujer)» → « (detto da una donna) ».
7. **Style.** Standard Italian, « tu » to the learner, friendly and clear, short sentences, like a good
   app (Duolingo-like tone, not academic). Typography: curly quotes “ ” around Italian quotations,
   apostrophe ’ in Italian text (leave Portuguese as it is). Instructions, the same wording as the
   generated ones: « Traduci in portoghese », « Completa la frase », « Ascolta e scegli quello che
   senti », « Abbina ogni parola al suo significato », « Metti le parole in ordine », « Scrivi la
   parola completa », « Che cosa significa “X”? », « Rispondi in portoghese », « Leggi e rispondi »,
   « Ascolta e rispondi », « Ripasso », « Che cosa mostra l’immagine? ». Grammar terms: « presente »,
   « pretérito perfeito (passato prossimo / remoto) », « imperfeito (imperfetto) », « futuro »,
   « condizionale », « congiuntivo », « congiuntivo futuro », « infinito personale », « preposizioni
   articolate », « verbi pronominali », « pronomi complemento », « accordo ».
8. **Doubts** go in `notes` (in Spanish). Never invent a Portuguese rule; if the Spanish source has an
   error, translate faithfully when possible and report it in `notes`.

## Workflow

- Read the catalog file of each of your units, write the output file, then validate:
  `npx tsx scripts/from-en-check.ts pt-it <your units>` until 0 problems. ("sin traducir" counts other
  agents' units: ignore it.) The Spanish-residue check is heuristic and weak (Spanish, Portuguese and
  Italian share many words): re-read your text for Spanish words left untranslated (*pero*, *muy*,
  *también*, *ahora*, *cuando*, *palabra*, *oración*, *y*, *el*, *los*, *hay*…).
- Write with a script or the Write tool; JSON must parse. Edit ONLY
  `content/from-en/pt-it/<your units>.json`. Scratch files only in a subfolder of the scratchpad named
  `pt-it-<your units>`. No Python on this machine: use node.
- Report: per-unit counts, validator result, 5 key adaptation choices, problems found in the source.
