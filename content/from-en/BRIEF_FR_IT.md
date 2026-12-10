# Brief for translators: French course support layer Spanish → Italian — read fully

Repo c:/Users/janog/Desktop/Polygo. The app teaches languages. The French course (A1–B1, French of
France) was written for Spanish speakers: everything the learner reads *about* the French
(translations, instructions, explanations, comprehension questions, writing-task instructions) is in
Spanish. You localize that support layer into **Italian (standard Italian of Italy), for Italians who
learn French**. The French itself (words, sentences, audio, answers) never changes.

Input per unit: `content/from-en/catalog/fr-it/<unit>.json`:
- `strings`: `[{ id, es, kinds, target? }]`. `es` = the Spanish source text; `target` = the French it
  goes with (given for the word, the answer, or a comprehension stimulus id).
- `stimuli`: comprehension texts (in French) referenced by `context.*` strings.
- Reference only: the same ids already exist in English in `content/from-en/fr/<unit>.json` and in
  Brazilian Portuguese in `content/from-en/fr-pt/<unit>.json`. You may look at them for meaning and
  for the cues they added, but translate from the Spanish and write for Italians.

Output per unit: `content/from-en/fr-it/<unit>.json` (2-space JSON, UTF-8):
```json
{ "unit": "a1-u01",
  "strings": { "<id>": "testo in italiano, for EVERY id of the catalog" },
  "accepted": { "<French word text exactly as in the course>": ["other valid Italian translations"] },
  "notes": "doubts for the human review, in Spanish" }
```

## Rules

1. **Adapt, don't calque.** Comparisons with Spanish («como en español», «a diferencia del español»,
   «ojo, no es como…») are rewritten as comparisons with ITALIAN, or dropped when they don't help an
   Italian. French and Italian are very close: say briefly what works like Italian (« come in
   italiano »): gender and articles, **the partitive** (*du pain* = « del pane », *de la salade* =
   « dell’insalata »), *en* ≈ « ne » (« j’en veux » = « ne voglio »), *y* ≈ « ci » (« j’y vais » =
   « ci vado »), **passé composé with *être* for movement and pronominal verbs, with agreement**
   (*elle est allée* = « è andata »), passé composé ≈ passato prossimo, imparfait ≈ imperfetto, the
   conditional, the subjunctive after « il faut que » (« bisogna che »), pronominal verbs, *il y a* =
   « c’è / ci sono ». Focus on what is hard *for an Italian*:
   - **subject pronouns are mandatory** (*je parle*, never just *parle*); negation has two parts
     (*ne… pas*, *ne… jamais*, *ne… plus*), in speech the *ne* often disappears;
   - **tu / vous**: tu = « tu »; *vous* = « Lei » to ONE person (formal, but French uses the 2nd
     person plural, not the 3rd singular like Italian) and « voi » to several people. *on* = « si » /
     « noi » (very common in spoken French: *on y va* = « andiamo ») and *nous* = « noi »;
   - *pas de* after negation (*pas de pain*, where Italian says « non c’è pane / niente pane »);
     contractions *au/aux/du/des*;
   - *être* vs *avoir* in the passé composé does NOT always match Italian: *j’ai été* (« sono
     stato »), *j’ai vécu*, *il a plu*, *ça a coûté*, *j’ai couru* — French uses *avoir* where Italian
     uses « essere » with *être*, *vivre*, *coûter*, *plaire*, impersonal verbs; and the agreement with
     *avoir* only happens when the object comes before;
   - « c’est » vs « il est »; questions with *est-ce que* and inversion; *ce que / ce qui*;
   - **pronunciation**: silent final consonants and silent *-e*, *-ent* of verbs silent (*ils
     parlent*), liaison (*les amis*), *u* (lips rounded like « u », tongue like « i »; ≠ *ou* =
     « u »), *eu/œu*, the French guttural *r* (not the rolled Italian r), nasal vowels (*an/en*, *on*,
     *in*, *un*) which Italian doesn't have, *ch* = « sc » of « scena », *j* / *g* before e/i = the
     sound of « garage » (not « gi » of « gelato »), *gn* = « gn » (same), *oi* = « ua », *ou* =
     « u », *au/eau* = « o », *é* closed / *è* open, *qu* = « k » (*qui* = « chi »), stress always on
     the last syllable, double consonants are NOT doubled when pronounced;
   - gender that differs from Italian (check each word): *la mer* (il mare), *la dent* (il dente),
     *la fleur* (il fiore), *la couleur* (il colore), *le lait* (il latte, same), *le sel* (il sale,
     same), *la valeur* (il valore), *l’équipe* f (la squadra, same), *le sourire* (il sorriso),
     *la chaleur* (il calore), *le lit* (il letto), *le choix*, *la fin* (la fine, same)…;
   - **false friends for an Italian**: *attendre* = aspettare, *entendre* = sentire (≠ « intendere »),
     *salir* = sporcare (salire = *monter*), *quitter* = lasciare / uscire da, *fermer* = chiudere
     (fermare = *arrêter*), *rester* = restare / stare, *tirer* = tirare (same), *robe* = vestito /
     abito (da donna), *bureau* = ufficio / scrivania, *magasin* = negozio (magazzino = *entrepôt*),
     *garçon* = ragazzo (and cameriere), *cave* = cantina, *sale* = sporco (sale = *sel*), *large* =
     largo (same), *long* = lungo, *ancien* = antico / ex-, *propre* = pulito / proprio, *brave* =
     coraggioso (bravo = *doué / sage*), *chambre* = camera da letto (≠ *caméra*), *tasse* = tazza
     (tassa = *impôt*), *costume* = abito da uomo (costume = *maillot de bain* / *coutume*), *journal*
     = giornale, *confiture* = marmellata, *camion* = camion (same), *la place* = piazza / posto,
     *rentrer* = tornare a casa, *éventuellement* = forse, *la note* = il voto (at school) / il conto
     — check meaning in context.
2. **The French is untouched.** French words and sentences inside a string stay exactly as they are
   (same accents, apostrophes, spaces, guillemets or *asterisks* around them). A string that is all
   French is returned identical. Keep emoji, "…", "___", numbers, names and places.
3. **Same meaning as the French (`target`).** No information added or lost.
4. **The learner must be able to reach the exact French answer.** In `exercise.source` (sentence the
   learner translates INTO French) and in hints, Spanish may carry cues like «(informal)», «(formal)»,
   «(lo dice una mujer)». Read the `target` answer and decide:
   - keep a cue only when Italian does not already show it. « Sono stanca. » already says a woman:
     drop that cue.
   - **you**: when the answer uses *tu*, write « tu » (no cue needed); when it uses *vous* to one
     person, write « Lei » (capital L; add « (formale) » only if the sentence would otherwise be
     ambiguous); when it uses *vous* to several, write « voi ».
   - **we**: when the answer uses *on*, keep it natural (« andiamo », « si mangia bene ») and add
     « (con on) » only if the learner could not otherwise guess it; when it uses *nous*, write « noi ».
   - **subject pronoun dropped in Italian**: the French needs it; the Italian verb form already tells
     the person (« Parlo francese » → *Je parle français*). Add « (lei) / (lui) » only when the
     person is ambiguous (« Parla francese » could be *il*, *elle* or *vous*).
   Do NOT add cues the answer doesn't need.
5. **Options and pairs stay distinct.** In one exercise, the options (`exercise.option`) and the right
   side of match pairs (`exercise.pair`) must remain different in Italian. When two Spanish texts
   collapse into one Italian text, disambiguate briefly (« tu » / « Lei »). The validator reports
   collisions.
6. **Kinds.**
   - `word.translation`: the Italian meaning of the French word (`target`), short, as in a
     dictionary: « ciao », « mangiare », « il pane ». Infinitives bare.
   - `word.accepted`: other accepted translations of the word. A Spanish-only variant with no
     separate Italian equivalent may be `""` (dropped). Add more common Italian translations in
     `accepted`, keyed by the French word text (e.g. `"salut": ["ciao", "salve"]`).
   - `word.example` / `example`: translation of the French example sentence.
   - `exercise.option` / `exercise.pair`: an answer the learner picks: concise, natural.
   - `exercise.cue`: a hint in parentheses inside a French sentence (translate only the cue).
   - `context.speaker`: names stay identical; Spanish labels («Anuncio», «Camarero») are translated.
   - `context.setting` / `context.question`: scene and question for the French stimulus.
   - `writing.*`: writing tasks (title, instructions, glossary meaning, requirement labels, checklist).
   - `exercise.prompt` / `lesson.*` / `unit.*` / `grammar.*`: instructions and teaching text.
   - Notes inside French examples like «(lo dice una mujer)» are handled by code: if one appears in a
     catalog string, translate it as « (detto da una donna) ».
7. **Style.** Standard Italian, « tu » to the learner, friendly and clear, short sentences, like a
   good app (Duolingo-like tone, not academic). Typography: curly quotes “ ” around Italian
   quotations; leave French guillemets and apostrophes as they are; Italian apostrophe ’ is fine.
   Instructions, the same wording as the generated ones: « Traduci in francese », « Completa la
   frase », « Ascolta e scegli quello che senti », « Abbina ogni parola al suo significato », « Metti
   le parole in ordine », « Scrivi la parola completa », « Che cosa significa “X”? », « Rispondi in
   francese », « Leggi e rispondi », « Ascolta e rispondi », « Ripasso », « Che cosa mostra
   l’immagine? ». Grammar terms: « presente », « passé composé (passato prossimo) », « imparfait
   (imperfetto) », « futuro », « condizionale », « congiuntivo », « partitivo », « verbi
   pronominali », « pronomi complemento diretto/indiretto », « accordo ».
8. **Doubts** go in `notes` (in Spanish). Never invent a French rule; if the Spanish source has an
   error, translate faithfully when possible and report it in `notes`.

## Workflow

- Read the catalog file of each of your units, write the output file, then validate:
  `npx tsx scripts/from-en-check.ts fr-it <your units>` until 0 problems. ("sin traducir" counts other
  agents' units: ignore it.) The Spanish-residue check is heuristic and weak (Spanish and Italian
  share many words): re-read your text for Spanish words left untranslated (*pero*, *muy*, *también*,
  *ahora*, *cuando*, *palabra*, *oración*, *y*, *el*, *los*, *hay*…).
- Write with a script or the Write tool; JSON must parse. Edit ONLY
  `content/from-en/fr-it/<your units>.json`. Scratch files only in a subfolder of the scratchpad named
  `fr-it-<your units>`. No Python on this machine: use node.
- Report: per-unit counts, validator result, 5 key adaptation choices, problems found in the source.
