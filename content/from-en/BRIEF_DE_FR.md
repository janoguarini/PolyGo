# Brief for translators: German course support layer Spanish → French — read fully

Repo c:/Users/janog/Desktop/Polygo. The app teaches languages. The German course (A1–B1, **standard
German of Germany**: du for friends, Sie for formal) was written for Spanish speakers: everything the
learner reads *about* the German (translations, instructions, explanations, comprehension questions,
writing-task instructions) is in Spanish. You localize that support layer into **French, for French
speakers (France first; Belgium, Switzerland and Québec must understand it too) who learn German**.
The German itself (words, sentences, audio, answers) never changes.

Input per unit: `content/from-en/catalog/de-fr/<unit>.json`:
- `strings`: `[{ id, es, kinds, target? }]`. `es` = the Spanish source text; `target` = the German it
  goes with (given for the word, the answer, or a comprehension stimulus id).
- `stimuli`: comprehension texts (in German) referenced by `context.*` strings.
- Reference only: the same ids already exist in English in `content/from-en/de/<unit>.json` (the
  German course for English speakers). You may look at it for meaning and for the cues it added, but
  translate from the Spanish and write for French speakers.

Output per unit: `content/from-en/de-fr/<unit>.json` (2-space JSON, UTF-8):
```json
{ "unit": "a1-u01",
  "strings": { "<id>": "texte en français, for EVERY id of the catalog" },
  "accepted": { "<German word text exactly as in the course>": ["other valid French translations"] },
  "notes": "doubts for the human review, in Spanish" }
```

## Rules

1. **Adapt, don't calque.** Comparisons with Spanish («como en español», «a diferencia del español»,
   Spanish pronunciation hints like «la j suena como la y», «la v suena como f») are rewritten as
   comparisons with FRENCH, or dropped when they don't help a French speaker. What is hard *for a
   French speaker*:
   - **three genders** (der / die / das; French has two, and they often differ: le soleil → die Sonne,
     la lune → der Mond, la fille → das Mädchen) and the plurals;
   - **the four cases** (Nominativ, Akkusativ, Dativ, Genitiv) and how they change articles and
     adjective endings; French has none outside the pronouns (il / le / lui);
   - **word order**: the verb in second position (V2: « Heute gehe ich… », never *« Heute ich
     gehe »), the verb at the END in subordinate clauses (weil, dass, wenn) and the infinitive /
     participle at the end with modal verbs and the Perfekt; separable verbs (ich stehe um 7 Uhr auf);
   - **haben vs sein in the Perfekt**: close to French avoir / être, but not always the same (ich bin
     geschwommen ≈ « j’ai nagé »); point it out where the source discusses it;
   - **du / ihr / Sie** vs French « tu / vous »: Sie is like the polite « vous », ihr is the plural
     « vous » among friends;
   - two-way prepositions (in den Park / im Park), Konjunktiv II (ich würde, ich hätte ≈ French
     conditional), noun capitalization;
   - **pronunciation**: *u* = « ou », *ü* = the French « u » and *ö* ≈ « eu » (an advantage for French
     speakers!), *ch* (ich / ach) does not exist in French, *h* is breathed (not silent), *w* = « v »,
     *v* = « f », *z* = « ts », *ei* = « aï », *ie* = « i », *eu / äu* = « oï », *s* before a vowel =
     « z », *sch* = « ch », *st / sp* at the start = « cht / chp », final *-er* ≈ « a », all letters
     are pronounced (no silent final consonants as in French).
   - What is EASY and worth saying: many words shared with French or known from it (Restaurant,
     Hotel, Information, Bus, Familie, Musik, Kaffee, Adresse), and French borrowings in German
     (Portemonnaie, Friseur, Büro, Cousin, Trottoir in Switzerland).
   - False friends with French: also ≠ « aussi » (= « donc »), Chef = « patron » (not a cook), bald ≠
     « chauve » (= « bientôt »), fast ≠ « rapide » (= « presque »), Rente = « retraite », Gymnasium =
     « lycée », Rock = « jupe », Not ≠ « note » (= « détresse / urgence »), Note = « note (scolaire) »,
     spenden = « faire un don », kurz = « court », Kurs = « cours ».
2. **The German is untouched.** Never change German words or sentences: copy them exactly (umlauts, ß,
   capitalized nouns). German may appear unquoted in a French explanation; that's fine. A string that
   is all German is returned identical. Keep emoji, "…", "___", numbers, names and places. German
   quotes „…“ inside the German stay as they are.
3. **Same meaning as the German (`target`).** No information added or lost.
4. **The learner must be able to reach the exact German answer.** In `exercise.source` (sentence the
   learner translates INTO German) and in hints, Spanish may carry cues like «(informal)», «(formal)»,
   «(ustedes)». Read the `target` answer and decide:
   - « (tu) » / « (poli) » when French « vous » would not show whether the answer uses du or Sie;
   - « (plusieurs amis) » or « (vous, entre amis) » for ihr when « vous » is ambiguous;
   - French already shows gender for Studentin / Lehrerin / Ärztin (« étudiante », « professeure »):
     no cue needed; add « (une femme) » only where the French hides it (« médecin »);
   - « on » is ambiguous: write « nous » when the answer uses wir (unless the answer uses man);
   - « (avec haben) » / « (avec sein) » only if the French could reasonably lead to either.
   Do NOT add cues the answer doesn't need.
5. **Options and pairs stay distinct.** In one exercise, the options (`exercise.option`) and the right
   side of match pairs (`exercise.pair`) must remain different in French. When two Spanish texts
   collapse into one French text (« ustedes / vosotros » → « vous »), disambiguate briefly. The
   validator reports collisions. When a Spanish-specific distractor becomes a correct answer in French,
   replace it with another plausible wrong answer.
6. **Kinds.**
   - `word.translation`: the French meaning of the German word (`target`), short, as in a dictionary:
     « bonjour », « manger », « la maison » (with the French article when the German is a noun).
     Infinitives bare.
   - `word.accepted`: other accepted translations of the word. A Spanish-only variant with no French
     equivalent (voseo, Rioplatense words) may be `""` (dropped). Add more common French translations in
     `accepted`, keyed by the German word text exactly as in the course (e.g. `"Hallo": ["salut"]`).
   - `word.example` / `example`: translation of the German example sentence.
   - `exercise.option` / `exercise.pair`: an answer the learner picks: concise, natural.
   - `exercise.cue`: a hint in parentheses inside a German sentence (translate only the cue).
   - `context.speaker`: German names stay identical (Anna, Herr Müller…); Spanish labels («Anuncio»,
     «Camarero») are translated. Names written with a Spanish accent (María, Sofía, Martín) keep it.
   - `context.setting` / `context.question`: scene and question for the German stimulus.
   - `writing.*`: writing tasks (title, instructions, glossary meaning, requirement labels, checklist).
   - `exercise.prompt` / `lesson.*` / `unit.*` / `grammar.*`: instructions and teaching text.
7. **Style.** French of France, informal « tu » to the learner, friendly and clear, short sentences,
   like a good app (Duolingo-like tone, not academic). Typography: guillemets « » with a non-breaking
   space (U+00A0) inside, and U+00A0 before ? ! : ; % in French text (never inside German). Apostrophe ’
   in French. Instructions, same wording as the generated ones: « Traduis en allemand », « Réponds en
   allemand », « Complète la phrase », « Écoute et choisis ce que tu entends », « Associe chaque mot à
   sa signification », « Remets les mots dans l’ordre », « Que veut dire « X » ? », « Lis et
   réponds », « Écoute et réponds », « Révision », « Que montre l’image ? ». Grammar terms: « cas
   (nominatif, accusatif, datif, génitif) », « genre (masculin, féminin, neutre) », « Perfekt (passé
   composé) », « Präteritum (prétérit) », « verbes à particule séparable », « verbes de modalité »,
   « verbe en deuxième position », « verbe à la fin », « subjonctif II (Konjunktiv II) »,
   « prépositions mixtes ».
8. **Doubts** go in `notes` (in Spanish). Never invent a German rule; if the Spanish source has an
   error, translate faithfully when possible and report it in `notes`. Known source issues (from the
   English localization): «Hallo, wie geht's?» (A1 U1), «Me alegra mucho» without sehr (A2 U11), the
   missing comma in «Ich weiß nicht wo…» (B1 U5). Follow what the English localization did if unsure.

## Workflow

- Read the catalog file of each of your units, write the output file, then validate:
  `npx tsx scripts/from-en-check.ts de-fr <your units>` until 0 problems. ("sin traducir" counts other
  agents' units: ignore it.) The Spanish-residue check is heuristic: if it flags something that is
  correct (e.g. a name), reword if possible; otherwise report it.
- Write with a script or the Write tool; JSON must parse. Edit ONLY
  `content/from-en/de-fr/<your units>.json`. Scratch files only in a subfolder of the scratchpad named
  after your units. No Python on this machine: use node.
- Report: per-unit counts, validator result, 5 key adaptation choices, problems found in the source.
