# Brief for translators: German course support layer Spanish → Italian — read fully

Repo c:/Users/janog/Desktop/Polygo. The app teaches languages. The German course (A1–B1, **standard
German of Germany**: du for friends, Sie for formal) was written for Spanish speakers: everything the
learner reads *about* the German (translations, instructions, explanations, comprehension questions,
writing-task instructions) is in Spanish. You localize that support layer into **Italian (standard
Italian of Italy), for Italians who learn German**. The German itself (words, sentences, audio,
answers) never changes.

Input per unit: `content/from-en/catalog/de-it/<unit>.json`:
- `strings`: `[{ id, es, kinds, target? }]`. `es` = the Spanish source text; `target` = the German it
  goes with (given for the word, the answer, or a comprehension stimulus id).
- `stimuli`: comprehension texts (in German) referenced by `context.*` strings.
- Reference only: the same ids already exist in English in `content/from-en/de/<unit>.json`, in French
  in `content/from-en/de-fr/<unit>.json` and in Brazilian Portuguese in `content/from-en/de-pt/`. You
  may look at them for meaning and for the cues they added, but translate from the Spanish and write
  for Italians.

Output per unit: `content/from-en/de-it/<unit>.json` (2-space JSON, UTF-8):
```json
{ "unit": "a1-u01",
  "strings": { "<id>": "testo in italiano, for EVERY id of the catalog" },
  "accepted": { "<German word text exactly as in the course>": ["other valid Italian translations"] },
  "notes": "doubts for the human review, in Spanish" }
```

## Rules

1. **Adapt, don't calque.** Comparisons with Spanish («como en español», «a diferencia del español»,
   Spanish pronunciation hints like «la j suena como la y», «la v suena como f») are rewritten as
   comparisons with ITALIAN, or dropped when they don't help an Italian. What is hard *for an
   Italian*:
   - **three genders** (der / die / das; Italian has two, and they often differ: il sole → die
     Sonne, la luna → der Mond, la ragazza → das Mädchen) and the plurals;
   - **the four cases** (Nominativ, Akkusativ, Dativ, Genitiv) and how they change articles and
     adjective endings; Italian only has them in pronouns (lui / lo / gli);
   - **word order**: the verb in second position (V2: « Heute gehe ich… », never *« Heute ich
     gehe »), the verb at the END in subordinate clauses (weil, dass, wenn) and the infinitive /
     participle at the end with modal verbs and the Perfekt; separable verbs (ich stehe um 7 Uhr auf);
   - **Perfekt with haben or sein**: close to the Italian passato prossimo (« ho mangiato » = ich habe
     gegessen, « sono andato » = ich bin gegangen), and the auxiliary choice often matches (sein for
     movement and change of state) — say so, it's a real help — but not always (« ho viaggiato » =
     ich bin gereist; « sono stato » = ich bin gewesen; « è piaciuto » = es hat gefallen);
   - **du / ihr / Sie**: du = « tu », Sie = « Lei » (formal, capital S, but conjugated like sie =
     « loro », not like the 3rd singular as in Italian), ihr = « voi »;
   - **the subject is never dropped** (« Sono stanco » → Ich bin müde: the « ich » is required);
   - two-way prepositions (in den Park / im Park), Konjunktiv II (ich würde, ich hätte ≈ condizionale
     « andrei, avrei »), noun capitalization, kein vs nicht;
   - **pronunciation**: *ü* (lips rounded saying « i ») and *ö* (lips rounded saying « e ») don't exist
     in Italian; *ch* (ich / ach) doesn't exist either; *h* at the start is breathed (never silent like
     Italian « h »); *r* is usually guttural, final *-er* ≈ « a »; *w* = « v », *v* = « f », *z* = « z »
     of « pizza » (ts), *j* = « i » (ja = « ia »), *ei* = « ai », *ie* = « i », *eu / äu* = « oi »,
     *s* before a vowel = voiced « s » of « rosa », *sch* = « sc » of « scena », *st / sp* at the start
     = « sct / scp »; *ch* is never « k » as in « chiesa », *ge / gi* is never « ge » of « gelato » (hard
     g: geben, Gitarre); final *-b / -d / -g* sound like p / t / k;
     long vs short vowels matter (double consonants mark a short vowel, they aren't held longer).
   - What is EASY and worth saying: words shared through Latin or English (Restaurant, Hotel, Musik,
     Familie, Information, Problem, Telefon, Bus), and the Perfekt that works like the passato
     prossimo.
   - False friends for an Italian: also = « quindi / allora » (not « anche »), Chef = « capo » (boss,
     not a cook), bald = « presto », fast = « quasi », Rente = « pensione », Gymnasium = « liceo »,
     Kurs = « corso », Note = « voto (a scuola) / nota », Tablett = « vassoio », Tante = « zia », Rock
     = « gonna », Gift = « veleno », Brief = « lettera », Rat = « consiglio », Kollege = « collega »,
     sensibel = « sensibile (emotivamente) », Kantine = « mensa », Konkurrenz = « concorrenza », Rezept = « ricetta ».
2. **The German is untouched.** Never change German words or sentences: copy them exactly (umlauts, ß,
   capitalized nouns). German may appear unquoted in an Italian explanation; that's fine. A string
   that is all German is returned identical. Keep emoji, "…", "___", numbers, names and places. German
   quotes „…“ inside the German stay as they are.
3. **Same meaning as the German (`target`).** No information added or lost.
4. **The learner must be able to reach the exact German answer.** In `exercise.source` (sentence the
   learner translates INTO German) and in hints, Spanish may carry cues like «(informal)», «(formal)»,
   «(ustedes)». Read the `target` answer and decide:
   - when the answer uses **du**, write « tu » (no cue); when it uses **Sie** (formal), write « Lei »
     (capital L, no cue); when it uses **ihr**, write « voi »; plural formal Sie = « Loro » or « voi
     (formale) ».
   - **subject pronoun dropped in Italian**: the German always has it. If the Italian verb hides the
     person (« È stanco » could be er or Sie), add « (lui) » / « (lei) ». A sentence-initial « Lei »
     that means *she* (sie) needs « (lei, una donna) » or a rewording, so it is not read as the formal
     « Lei » (Sie).
   - Italian already shows gender for Studentin / Lehrerin / Ärztin (« la studentessa »); add « (una
     donna) » only where Italian hides it.
   Do NOT add cues the answer doesn't need.
5. **Options and pairs stay distinct.** In one exercise, the options (`exercise.option`) and the right
   side of match pairs (`exercise.pair`) must remain different in Italian. When two Spanish texts
   collapse into one Italian text, disambiguate briefly. The validator reports collisions. When a
   Spanish-specific distractor becomes a correct answer in Italian, replace it with another plausible
   wrong answer.
6. **Kinds.**
   - `word.translation`: the Italian meaning of the German word (`target`), short, as in a
     dictionary: « ciao », « mangiare », « la casa » (with the Italian article when the German is a
     noun). Infinitives bare.
   - `word.accepted`: other accepted translations of the word. A Spanish-only variant with no separate
     Italian equivalent (voseo, Rioplatense words) may be `""` (dropped). Add more common Italian
     translations in `accepted`, keyed by the German word text exactly as in the course (e.g.
     `"Hallo": ["salve"]`).
   - `word.example` / `example`: translation of the German example sentence.
   - `exercise.option` / `exercise.pair`: an answer the learner picks: concise, natural.
   - `exercise.cue`: a hint in parentheses inside a German sentence (translate only the cue).
   - `context.speaker`: German names stay identical (Anna, Herr Müller…); Spanish labels («Anuncio»,
     «Camarero») are translated. Names written with a Spanish accent (María, Sofía, Martín) keep it.
   - `context.setting` / `context.question`: scene and question for the German stimulus.
   - `writing.*`: writing tasks (title, instructions, glossary meaning, requirement labels, checklist).
   - `exercise.prompt` / `lesson.*` / `unit.*` / `grammar.*`: instructions and teaching text.
   - Notes inside German examples like «(lo dice una mujer)» → « (detto da una donna) ».
7. **Style.** Standard Italian, « tu » to the learner, friendly and clear, short sentences, like a good
   app (Duolingo-like tone, not academic). Typography: curly quotes “ ” around Italian quotations,
   apostrophe ’; leave German quotes „…“ as they are. Instructions, same wording as the generated
   ones: « Traduci in tedesco », « Rispondi in tedesco », « Completa la frase », « Ascolta e scegli
   quello che senti », « Abbina ogni parola al suo significato », « Metti le parole in ordine »,
   « Scrivi la parola completa », « Che cosa significa “X”? », « Leggi e rispondi », « Ascolta e
   rispondi », « Ripasso », « Che cosa mostra l’immagine? ». Grammar terms: « casi (nominativo,
   accusativo, dativo, genitivo) », « genere (maschile, femminile, neutro) », « Perfekt (≈ passato
   prossimo) », « Präteritum », « verbi separabili », « verbi modali », « verbo in seconda posizione »,
   « verbo alla fine », « Konjunktiv II (≈ condizionale) », « preposizioni con due casi ».
8. **Doubts** go in `notes` (in Spanish). Never invent a German rule; if the Spanish source has an
   error, translate faithfully when possible and report it in `notes`.

## Workflow

- Read the catalog file of each of your units, write the output file, then validate:
  `npx tsx scripts/from-en-check.ts de-it <your units>` until 0 problems. ("sin traducir" counts other
  agents' units: ignore it.) The Spanish-residue check is heuristic and weak (Spanish and Italian share
  many words): re-read your text for Spanish words left untranslated (*pero*, *muy*, *también*,
  *ahora*, *cuando*, *palabra*, *oración*, *y*, *el*, *los*, *hay*…).
- Write with a script or the Write tool; JSON must parse. Edit ONLY
  `content/from-en/de-it/<your units>.json`. Scratch files only in a subfolder of the scratchpad
  (C:/Users/janog/AppData/Local/Temp/claude/s/381259023873/scratchpad) named `de-it-<your units>`. No
  Python on this machine: use node.
- Report: per-unit counts, validator result, 5 key adaptation choices, problems found in the source.
